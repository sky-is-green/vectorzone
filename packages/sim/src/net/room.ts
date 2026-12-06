/**
 * Host-authoritative FFA room scaffold. A room owns one deterministic World,
 * accepts one latest command per human slot, steps the sim, and emits
 * snapshots. It has no transport: the browser host drives `step()` at 60 Hz
 * and broadcasts the returned snapshot.
 */
import { createWorld, stepWorld, type World } from '../world';
import type { BlockGrid } from '../grid';
import { neutralCommand, type TankCommand } from '../tank';
import { tankEffectiveness, typeHp } from '../systems';
import { fenceAlive } from '../fence';
import { createAbilityRuntime, ABILITY_IDS, type AbilityId } from '../abilities';
import { normaliseRules } from '../rules';
import {
  PLAYER_COLORS,
  sanitizeCommand,
  type PlayerInfo,
  type PlayerSnapshot,
  type RoomConfig,
  type GridDelta,
  type GridCellSnapshot,
  type Snapshot,
} from './protocol';

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 8;

export class Room {
  readonly config: RoomConfig;
  readonly rules: ReturnType<typeof normaliseRules>;
  readonly world: World;
  private readonly players = new Map<number, PlayerInfo>();
  private readonly latest = new Map<number, TankCommand>();
  private readonly lastSeq = new Map<number, number>();
  private readonly gridCache = new Map<string, { grid: BlockGrid; cells: (GridCellSnapshot | null)[] }>();
  private readonly initialStructures: Set<number>;
  private lastMines = '';
  private lastCaltrops = '';

  constructor(config: RoomConfig) {
    if (config.playerCount < MIN_PLAYERS || config.playerCount > MAX_PLAYERS) {
      throw new Error(`playerCount must be ${MIN_PLAYERS}..${MAX_PLAYERS}`);
    }
    this.rules = normaliseRules(config.rules);
    this.config = { ...config, rules: this.rules };
    this.world = createWorld(config.seed, config.map, config.ability, config.mode, {
      humanCount: config.playerCount,
      ffaEdgeSpawns: config.mode !== 'tdm',
      rules: this.rules,
    });
    this.initialStructures = new Set(this.world.structures.map((s) => s.id));
  }

  get playerCount(): number {
    return this.players.size;
  }

  get isFull(): boolean {
    return this.players.size >= this.config.playerCount;
  }

  listPlayers(): PlayerInfo[] {
    return [...this.players.values()].sort((a, b) => a.id - b.id);
  }

  /** Claim the lowest free human slot. Player id equals its stable tank id. */
  join(name: string): PlayerInfo | null {
    let id = -1;
    for (let i = 0; i < this.config.playerCount; i++) {
      if (!this.players.has(i)) {
        id = i;
        break;
      }
    }
    if (id < 0) return null;
    const clean = name.trim().slice(0, 24) || `PLAYER ${id + 1}`;
    const team = this.config.mode === 'tdm' ? id % 2 : 0;
    const ability = this.rules.abilities && id === 0 ? this.config.ability : null;
    const info: PlayerInfo = {
      id, name: clean, color: PLAYER_COLORS[id % PLAYER_COLORS.length], team, ability,
    };
    if (ability === null) this.world.abilities.delete(id);
    this.players.set(id, info);
    return info;
  }

  /** Set a player's lobby loadout. Guests choose their own when enabled. */
  selectAbility(playerId: number, ability: AbilityId | null): boolean {
    const info = this.players.get(playerId);
    if (!info) return false;
    if (!this.rules.abilities || ability === null || !ABILITY_IDS.includes(ability)) {
      info.ability = null;
      this.world.abilities.delete(playerId);
      return this.rules.abilities ? ability === null : true;
    }
    info.ability = ability;
    this.world.abilities.set(playerId, createAbilityRuntime(ability));
    return true;
  }

  /** Every seated human has a loadout when abilities are enabled. */
  allLoadoutsChosen(): boolean {
    if (!this.rules.abilities) return true;
    return this.listPlayers().every((p) => p.ability !== null);
  }

  leave(playerId: number): void {
    this.players.delete(playerId);
    this.world.abilities.delete(playerId);
    this.latest.delete(playerId);
    this.lastSeq.delete(playerId);
  }

  /**
   * Queue a client command. Older/duplicate sequences are ignored so a
   * reordered packet cannot rewind input.
   */
  setCommand(playerId: number, seq: number, command: TankCommand): boolean {
    if (!this.players.has(playerId)) return false;
    if (!Number.isInteger(seq) || seq <= (this.lastSeq.get(playerId) ?? 0)) return false;
    this.lastSeq.set(playerId, seq);
    this.latest.set(playerId, sanitizeCommand(command));
    return true;
  }

  /** Advance exactly one 60 Hz tick and return the broadcast snapshot.
   * Held inputs persist between packets; one-shot edges are consumed here. */
  step(): Snapshot {
    const commands: TankCommand[] = [];
    for (const [tankId, command] of this.latest) {
      commands[tankId] = command;
      this.latest.set(tankId, {
        ...command,
        firePressed: false,
        deployPressed: false,
        selfDestruct: false,
        powerup: undefined,
        artilleryFire: false,
        artilleryCancel: false,
      });
    }
    stepWorld(this.world, commands);
    return this.snapshot();
  }

  private gridCells(grid: BlockGrid): (GridCellSnapshot | null)[] {
    return grid.cells.map((c) => (c ? { type: c.type, hp: c.hp } : null));
  }

  private gridDelta(
    key: string,
    kind: 'tank' | 'structure',
    id: number,
    grid: BlockGrid,
    part?: 'hull' | 'turret',
    structure?: { kind: import('../structure').StructureKind; x: number; z: number },
    forceFull = false,
  ): GridDelta | null {
    const cells = this.gridCells(grid);
    const cached = this.gridCache.get(key);
    if (forceFull) {
      this.gridCache.set(key, { grid, cells });
      return {
        kind, id, part, structure,
        reset: { size: [grid.size.x, grid.size.y, grid.size.z], cells },
      };
    }
    if (!cached) {
      this.gridCache.set(key, { grid, cells });
      if (kind === 'structure' && !this.initialStructures.has(id) && structure) {
        return {
          kind, id, structure,
          reset: { size: [grid.size.x, grid.size.y, grid.size.z], cells },
        };
      }
      return null;
    }
    if (cached.grid !== grid) {
      this.gridCache.set(key, { grid, cells });
      return {
        kind, id, part, structure,
        reset: { size: [grid.size.x, grid.size.y, grid.size.z], cells },
      };
    }
    const changes = [];
    for (let i = 0; i < cells.length; i++) {
      const before = cached.cells[i] ?? null;
      const after = cells[i] ?? null;
      if (!before && !after) continue;
      if (before && after && before.type === after.type && before.hp === after.hp) continue;
      changes.push({
        index: i,
        remove: after === null ? true : undefined,
        type: after?.type,
        hp: after?.hp,
      });
    }
    this.gridCache.set(key, { grid, cells });
    return changes.length ? { kind, id, part, changes } : null;
  }

  private gridDeltas(forceFull = false): GridDelta[] {
    const out: GridDelta[] = [];
    for (const t of this.world.tanks) {
      const hull = this.gridDelta(`t:${t.id}:hull`, 'tank', t.id, t.hull, 'hull', undefined, forceFull);
      if (hull) out.push(hull);
      const turret = this.gridDelta(`t:${t.id}:turret`, 'tank', t.id, t.turret, 'turret', undefined, forceFull);
      if (turret) out.push(turret);
    }
    for (const s of this.world.structures) {
      const delta = this.gridDelta(`s:${s.id}`, 'structure', s.id, s.grid, undefined, {
        kind: s.kind, x: s.x, z: s.z,
      }, forceFull);
      if (delta) out.push(delta);
    }
    return out;
  }

  private mineSignature(): string {
    return this.world.mines
      .map((m) => `${m.id}:${m.owner}:${m.armed ? 1 : 0}:${m.untilTick}:${m.x.toFixed(2)}:${m.z.toFixed(2)}`)
      .join('|');
  }

  private caltropSignature(): string {
    return this.world.caltrops
      .map((c) => `${c.id}:${c.owner}:${c.untilTick}:${c.x.toFixed(2)}:${c.z.toFixed(2)}`)
      .join('|');
  }

  /** Force full state so a late joiner can rebuild the current match. */
  snapshot(full = false): Snapshot {
    const w = this.world;
    // Player 0's legacy solo fields are authoritative for v1 code paths;
    // mirror them into the player record before serialising.
    const p0 = w.players.get(0);
    if (p0) {
      p0.score = w.score;
      p0.lives = w.lives;
      p0.streak = w.playerStreak;
      p0.respawnTick = w.respawnTick;
      p0.powerups = w.powerups;
      p0.artilleryAim = w.artilleryAim;
      p0.artilleryWatchUntil = w.artilleryWatchUntil;
    }

    const players: PlayerSnapshot[] = [];
    for (const info of this.listPlayers()) {
      const p = w.players.get(info.id);
      if (!p) continue;
      players.push({
        id: info.id,
        name: info.name,
        color: info.color,
        team: info.team,
        score: p.score,
        lives: p.lives,
        streak: p.streak,
        kills: p.kills,
        deaths: p.deaths,
        respawnTick: p.respawnTick,
        powerups: { ...p.powerups },
        ability: (() => {
          const ability = w.abilities.get(info.id);
          return ability
            ? { id: ability.id, charges: ability.charges, cooldownUntil: ability.cooldownUntil }
            : null;
        })(),
        artilleryAim: p.artilleryAim ? { x: p.artilleryAim.x, z: p.artilleryAim.z } : null,
        artilleryWatchUntil: p.artilleryWatchUntil,
        threat: (() => {
          const threat = w.threats.get(info.id);
          return threat ? { tick: threat.tick, from: threat.from } : null;
        })(),
        lastHitSource: w.lastHitSource.get(info.id) ?? null,
      });
    }

    const acked: Record<number, number> = {};
    for (const info of this.listPlayers()) acked[info.id] = this.lastSeq.get(info.id) ?? 0;

    const mineSig = this.mineSignature();
    const caltropSig = this.caltropSignature();
    const includeMines = full || mineSig !== this.lastMines;
    const includeCaltrops = full || caltropSig !== this.lastCaltrops;
    this.lastMines = mineSig;
    this.lastCaltrops = caltropSig;

    return {
      tick: w.tick,
      phase: w.phase,
      players,
      tanks: w.tanks.filter((t) => !t.human || this.players.has(t.id)).map((t) => {
        const eff = tankEffectiveness(t);
        const frac = (v: number, max: number) => (max <= 0 ? 0 : Math.max(0, Math.min(1, v / max)));
        const kind = t.human
          ? (t.variant === 'super' ? 'super' : 'player')
          : t.stationary
            ? 'turret'
            : (w.brains.get(t.id)?.kind ?? 'slow');
        return {
        id: t.id,
        human: t.human === true,
        kind: kind as 'player' | 'slow' | 'super' | 'turret',
        team: t.team,
        x: t.x,
        z: t.z,
        heading: t.heading,
        speed: t.speed,
        turretYaw: t.turretYaw,
        gunPitch: t.gunPitch,
        alive: t.alive,
        hullRev: t.hull.rev,
        turretRev: t.turret.rev,
        status: {
          hull: frac(typeHp(t.hull, 'hull') + typeHp(t.turret, 'hull'), t.maxHp.hull),
          core: frac(typeHp(t.hull, 'core'), t.maxHp.core),
          drive: eff.drive,
          weapon: eff.weapon,
        },
        };
      }),
      missiles: w.missiles.map((m) => ({
        id: m.id,
        x: m.pos[0],
        y: m.pos[1],
        z: m.pos[2],
        dirX: m.dir[0],
        dirY: m.dir[1],
        dirZ: m.dir[2],
        targetId: m.targetId,
        targetKind: m.targetKind,
        owner: m.owner,
        scale: m.scale,
        mode: m.mode,
      })),
      shells: w.shells.map((sh) => ({
        id: sh.id, owner: sh.owner, x: sh.pos[0], y: sh.pos[1], z: sh.pos[2],
        dirX: sh.dir[0], dirY: sh.dir[1], dirZ: sh.dir[2],
      })),
      mines: includeMines ? w.mines.map((m) => ({
        id: m.id, owner: m.owner, x: m.x, z: m.z, armed: m.armed, untilTick: m.untilTick,
      })) : undefined,
      caltrops: includeCaltrops ? w.caltrops.map((c) => ({
        id: c.id, owner: c.owner, x: c.x, z: c.z, radius: c.radius, untilTick: c.untilTick,
      })) : undefined,
      fences: w.fences.filter((f) => fenceAlive(w, f)).map((f) => ({
        id: f.id, owner: f.owner, ax: f.ax, az: f.az, bx: f.bx, bz: f.bz,
        height: f.height, kind: f.kind, charges: f.charges, untilTick: f.untilTick,
        passTeam: f.passTeam,
      })),
      drones: w.drones.map((d) => ({
        id: d.id, team: d.team, x: d.x, y: d.y, z: d.z, dirX: d.dirX, dirZ: d.dirZ,
        active: d.active, alive: d.alive,
      })),
      telegraphs: w.telegraphs.map((t) => ({
        x: t.x, z: t.z, impactTick: t.impactTick, radius: t.radius, kind: t.kind,
        ownerId: t.ownerId, sx: t.sx, sy: t.sy, sz: t.sz, startTick: t.startTick,
      })),
      lavaPools: w.lavaPools.map((p) => ({
        x: p.x, z: p.z, radius: p.radius, markerRadius: p.markerRadius, untilTick: p.untilTick,
      })),
      gridDeltas: this.gridDeltas(full),
      captures: w.captures.map((c) => ({
        baseTeam: c.baseTeam,
        stage: c.stage,
        progress: c.progress,
        attackers: c.attackers,
        defenders: c.defenders,
      })),
      stormUntil: w.stormUntil,
      volcanoState: w.volcano.state,
      wave: w.wave,
      waveState: w.waveState,
      bomber: w.bomber
        ? {
            id: w.bomber.id, x: w.bomber.pos[0], y: w.bomber.pos[1], z: w.bomber.pos[2],
            dirX: w.bomber.dir[0], dirZ: w.bomber.dir[2], alive: w.bomber.alive,
            owner: w.bomber.owner ?? null,
            playerControlled: w.bomber.playerControlled === true,
            runUntilTick: w.bomber.runUntilTick ?? 0,
            aimX: w.bomberAim?.x ?? null,
            aimZ: w.bomberAim?.z ?? null,
          }
        : null,
      teamScores: [w.teamScores[0], w.teamScores[1]],
      matchWinner: w.matchWinner,
      acked,
      events: w.events.slice(),
    };
  }

  /** Convenience for hosts that do not have a client command for a slot. */
  static neutral(): TankCommand {
    return neutralCommand();
  }
}
