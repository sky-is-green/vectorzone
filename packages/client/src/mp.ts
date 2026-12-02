/**
 * Browser side of the FFA room protocol. The server is authoritative; this
 * module only sends commands, receives snapshots, and folds each snapshot into
 * the local visual World. It never steps the simulation.
 */
import {
  PROTOCOL_VERSION,
  createBaseTurret,
  createBrain,
  createEnemyTank,
  createTank,
  stepAwareness,
  type Bomber,
  type BlockType,
  type CaltropField,
  type ClientMessage,
  type Drone,
  type Fence,
  type GridDelta,
  type LavaPool,
  type LobbyState,
  type Mine,
  type Shell,
  type Missile,
  type ServerMessage,
  type Snapshot,
  type Tank,
  type TankCommand,
  type TankStatus,
  type Telegraph,
  type World,
} from '@vectorzone/sim';

export interface MpOptions {
  server: string;
  room: string;
  name: string;
  players: number;
  map: 'classic' | 'battleground';
  ability: 'mines' | 'scanner' | 'shield' | 'caltrops';
  seed: number;
}

export interface MpConsumed {
  snapshot: Snapshot;
  previous: Snapshot | null;
  /** Blend factor between `previous` and `snapshot` at render time. */
  alpha: number;
  events: Snapshot['events'];
}

export interface ApplySnapshotOptions {
  previous?: Snapshot | null;
  alpha?: number;
  /** The locally controlled tank always uses the newest snapshot. */
  localTankId?: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
function lerpAngle(a: number, b: number, t: number): number {
  const delta = Math.atan2(Math.sin(b - a), Math.cos(b - a));
  return a + delta * t;
}

function visualTank(s: Snapshot['tanks'][number]): Tank {
  let tank: Tank;
  if (s.kind === 'turret') {
    tank = createBaseTurret(s.id, s.team, s.x, s.z, s.heading);
    tank.dormant = false;
  } else if (s.kind === 'player') {
    tank = createTank(s.id, s.x, s.z, s.heading, s.team, true);
  } else {
    tank = createEnemyTank(s.id, s.kind, s.x, s.z, s.heading, s.team, s.human);
  }
  tank.spawnTick = -1000;
  return tank;
}

function resetGrid(grid: { size: { x: number; y: number; z: number }; cells: ({ type: BlockType; hp: number } | null)[]; rev: number }, d: GridDelta): void {
  if (!d.reset) return;
  grid.size.x = d.reset.size[0];
  grid.size.y = d.reset.size[1];
  grid.size.z = d.reset.size[2];
  grid.cells = d.reset.cells.map((c) => (c ? { type: c.type, hp: c.hp } : null));
  grid.rev++;
}

function applyGridDelta(world: World, d: GridDelta): void {
  if (d.kind === 'tank') {
    const tank = world.tanks.find((t) => t.id === d.id);
    if (!tank) return;
    const grid = d.part === 'turret' ? tank.turret : tank.hull;
    if (d.reset) {
      resetGrid(grid, d);
      return;
    }
    for (const c of d.changes ?? []) {
      grid.cells[c.index] = c.remove
        ? null
        : c.type
          ? { type: c.type, hp: c.hp ?? 1 }
          : grid.cells[c.index];
    }
    grid.rev++;
    return;
  }

  let structure = world.structures.find((s) => s.id === d.id);
  if (!structure && d.structure && d.reset) {
    const grid = { size: { x: 1, y: 1, z: 1 }, cells: [], rev: 0 };
    resetGrid(grid, d);
    structure = { id: d.id, kind: d.structure.kind, x: d.structure.x, z: d.structure.z, grid };
    world.structures.push(structure);
    return;
  }
  if (!structure) return;
  if (d.reset) {
    resetGrid(structure.grid, d);
    return;
  }
  for (const c of d.changes ?? []) {
    structure.grid.cells[c.index] = c.remove
      ? null
      : c.type
        ? { type: c.type, hp: c.hp ?? 1 }
        : structure.grid.cells[c.index];
  }
  structure.grid.rev++;
}

/** Fold a host snapshot into the local visual world. */
export function applySnapshot(
  world: World,
  snap: Snapshot,
  options: ApplySnapshotOptions = {},
): Map<number, TankStatus> {
  const previous = options.previous ?? null;
  const alpha = options.alpha ?? 1;
  const localTankId = options.localTankId;
  const previousTanks = previous ? new Map(previous.tanks.map((t) => [t.id, t])) : null;
  world.tick = snap.tick;
  world.phase = snap.phase;
  world.teamScores = [snap.teamScores[0], snap.teamScores[1]];
  world.matchWinner = snap.matchWinner;
  world.stormUntil = snap.stormUntil;
  world.volcano.state = snap.volcanoState;

  const kinds = new Map<number, string>();
  const seen = new Set<number>();
  for (const s of snap.tanks) {
    seen.add(s.id);
    kinds.set(s.id, s.kind);
    let tank = world.tanks.find((t) => t.id === s.id);
    const previousKind = tank ? (tank as Tank & { mpKind?: string }).mpKind : undefined;
    const respawned = tank !== undefined && !tank.alive && s.alive;
    if (!tank || previousKind !== s.kind || respawned) {
      tank = visualTank(s);
      (tank as Tank & { mpKind?: string }).mpKind = s.kind;
      if (!s.human && s.kind !== 'player') world.brains.set(s.id, createBrain(s.kind));
      const at = world.tanks.findIndex((t) => t.id === s.id);
      if (at >= 0) world.tanks[at] = tank;
      else world.tanks.push(tank);
    }
    const from = previousTanks?.get(s.id);
    const blend = from && from.alive && s.alive && s.id !== localTankId ? alpha : 1;
    tank.x = from ? lerp(from.x, s.x, blend) : s.x;
    tank.z = from ? lerp(from.z, s.z, blend) : s.z;
    tank.heading = from ? lerpAngle(from.heading, s.heading, blend) : s.heading;
    tank.speed = s.speed;
    tank.turretYaw = from ? lerpAngle(from.turretYaw, s.turretYaw, blend) : s.turretYaw;
    tank.gunPitch = from ? lerp(from.gunPitch, s.gunPitch, blend) : s.gunPitch;
    tank.alive = s.alive;
  }
  world.tanks = world.tanks.filter((t) => seen.has(t.id));

  const previousMissiles = previous ? new Map(previous.missiles.map((m) => [m.id, m])) : null;
  world.missiles = snap.missiles.map((m): Missile => {
    const from = previousMissiles?.get(m.id);
    const x = from ? lerp(from.x, m.x, alpha) : m.x;
    const y = from ? lerp(from.y, m.y, alpha) : m.y;
    const z = from ? lerp(from.z, m.z, alpha) : m.z;
    return {
    id: m.id,
    pos: [x, y, z],
    dir: [m.dirX, m.dirY, m.dirZ],
    speed: 0,
    age: 0,
    maxAge: 1e9,
    alive: true,
    targetKind: m.targetKind,
    targetId: m.targetId,
    owner: m.owner,
    mode: m.mode,
    acquireRange: 0,
    scale: m.scale,
    tracking: false,
    turnRate: 0,
    interceptTick: null,
    interceptorId: null,
    defenseShotsFired: 0,
    nextDefenseShotTick: 0,
    lastDefenseTick: 0,
    };
  });

  const previousShells = previous ? new Map(previous.shells.map((sh) => [sh.id, sh])) : null;
  world.shells = snap.shells.map((sh): Shell => {
    const from = previousShells?.get(sh.id);
    return {
      id: sh.id,
      owner: sh.owner,
      pos: from
        ? [lerp(from.x, sh.x, alpha), lerp(from.y, sh.y, alpha), lerp(from.z, sh.z, alpha)]
        : [sh.x, sh.y, sh.z],
      dir: [sh.dirX, sh.dirY, sh.dirZ],
      budget: 1,
      alive: true,
    };
  });
  if (snap.mines) {
    world.mines = snap.mines.map((m): Mine => ({
      id: m.id, owner: m.owner, x: m.x, z: m.z,
      armedTick: 0, untilTick: m.untilTick, armed: m.armed,
    }));
  }
  if (snap.caltrops) {
    world.caltrops = snap.caltrops.map((c): CaltropField => ({
      id: c.id, owner: c.owner, x: c.x, z: c.z, radius: c.radius, untilTick: c.untilTick,
    }));
  }
  world.fences = snap.fences.map((f): Fence => ({
    id: f.id, owner: f.owner, ax: f.ax, az: f.az, bx: f.bx, bz: f.bz,
    pylonA: 0, pylonB: 0, height: f.height, kind: f.kind, charges: f.charges,
    untilTick: f.untilTick, passTeam: f.passTeam,
  }));
  world.drones = snap.drones.map((d): Drone => ({
    id: d.id, team: d.team, baseTeam: d.team, stage: 0,
    x: d.x, y: d.y, z: d.z, dirX: d.dirX, dirZ: d.dirZ,
    hp: 1, alive: d.alive, active: d.active, cooldown: 0,
    angle: 0, orbitDir: 1, targetId: null,
  }));
  world.telegraphs = snap.telegraphs.map((t): Telegraph => ({
    x: t.x, z: t.z, impactTick: t.impactTick, radius: t.radius, kind: t.kind,
    ownerId: t.ownerId, sx: t.sx, sy: t.sy, sz: t.sz, startTick: t.startTick,
  }));
  world.lavaPools = snap.lavaPools.map((p): LavaPool => ({
    x: p.x, z: p.z, radius: p.radius, markerRadius: p.markerRadius, untilTick: p.untilTick,
  }));
  const previousBomber = previous?.bomber ?? null;
  world.bomber = snap.bomber
    ? ({
        id: snap.bomber.id,
        pos: previousBomber?.id === snap.bomber.id
          ? [
              lerp(previousBomber.x, snap.bomber.x, alpha),
              lerp(previousBomber.y, snap.bomber.y, alpha),
              lerp(previousBomber.z, snap.bomber.z, alpha),
            ]
          : [snap.bomber.x, snap.bomber.y, snap.bomber.z],
        dir: [snap.bomber.dirX, 0, snap.bomber.dirZ],
        speed: 0,
        hp: 1,
        alive: snap.bomber.alive,
        nextBomb: 1e9,
        targetId: 0,
        owner: snap.bomber.owner ?? undefined,
        playerControlled: snap.bomber.playerControlled,
        runUntilTick: snap.bomber.runUntilTick,
      } satisfies Bomber)
    : null;
  world.bomberAim = snap.bomber && snap.bomber.aimX !== null && snap.bomber.aimZ !== null
    ? { x: snap.bomber.aimX, z: snap.bomber.aimZ }
    : null;

  for (const p of snap.players) {
    if (p.ability) world.abilities.set(p.id, { ...p.ability });
    else world.abilities.delete(p.id);
  }

  for (const d of snap.gridDeltas) applyGridDelta(world, d);

  // Snapshot events drive gunfire reveals, particles, killfeeds, and threats.
  world.events = snap.events;
  stepAwareness(world);
  for (const p of snap.players) {
    if (p.threat) world.threats.set(p.id, { tick: p.threat.tick, from: p.threat.from });
    else world.threats.delete(p.id);
    if (p.lastHitSource) {
      world.lastHitSource.set(p.id, p.lastHitSource as Parameters<typeof world.lastHitSource.set>[1]);
    } else {
      world.lastHitSource.delete(p.id);
    }
  }

  return new Map(snap.tanks.map((t) => [t.id, t.status]));
}

export abstract class MpSession {
  connected = false;
  playerId = 0;
  started = false;
  lobby: LobbyState | null = null;
  private latest: Snapshot | null = null;
  private previous: Snapshot | null = null;
  private latestAt = 0;
  private intervalMs = 1000 / 60;
  private events: Snapshot['events'] = [];
  private seq = 0;
  private lastSentAt = 0;
  private pendingCommand: TankCommand | null = null;
  onWelcome: ((playerId: number) => void) | null = null;
  onLobby: ((lobby: LobbyState) => void) | null = null;
  onStarted: (() => void) | null = null;
  onClose: ((willRetry: boolean) => void) | null = null;
  onError: ((message: string) => void) | null = null;

  protected abstract sendRaw(data: string): void;
  protected abstract closeRaw(): void;

  protected resetSession(): void {
    this.connected = false;
    this.started = false;
    this.lobby = null;
    this.latest = null;
    this.previous = null;
    this.events = [];
    this.pendingCommand = null;
    this.lastSentAt = 0;
  }

  protected receiveSnapshot(snapshot: Snapshot): void {
    const now = performance.now();
    if (this.latest) {
      const tickDelta = snapshot.tick - this.latest.tick;
      if (tickDelta > 0) {
        // Server ticks are the stable clock; receive-time jitter should not
        // change remote playback speed.
        this.intervalMs = Math.max(8, Math.min(200, (tickDelta * 1000) / 60));
      }
      this.previous = this.latest;
    }
    this.latest = snapshot;
    this.latestAt = now;
    this.events.push(...snapshot.events);
  }

  protected handleMessage(msg: ServerMessage): void {
    if (msg.type === 'welcome') {
      if (msg.protocol !== PROTOCOL_VERSION) {
        this.onError?.('PROTOCOL MISMATCH');
        this.closeRaw();
        return;
      }
      this.connected = true;
      this.playerId = msg.playerId;
      this.onWelcome?.(msg.playerId);
    } else if (msg.type === 'lobby') {
      this.lobby = msg.lobby;
      this.onLobby?.(msg.lobby);
    } else if (msg.type === 'started') {
      this.started = true;
      this.onStarted?.();
    } else if (msg.type === 'snapshot') {
      this.receiveSnapshot(msg.snapshot);
    } else if (msg.type === 'error') {
      this.onError?.(msg.message);
    }
  }

  /** Consume the newest snapshot and all events collected since the last pull. */
  consume(): MpConsumed | null {
    if (!this.latest) return null;
    const snapshot = this.latest;
    const events = this.events;
    const alpha = this.previous
      ? Math.max(0, Math.min(1, (performance.now() - this.latestAt) / this.intervalMs))
      : 1;
    // Keep `previous`/`latest` for the next frame so the blend can advance
    // between snapshot arrivals; events are delivered exactly once.
    this.events = [];
    return { snapshot, previous: this.previous, alpha, events };
  }

  sendCommand(command: TankCommand): void {
    if (!this.connected) return;
    const pending = this.pendingCommand;
    const merged: TankCommand = {
      ...command,
      // One-shot edges must survive the 60 Hz send throttle. Continuous fields
      // take the newest frame; edges stay latched until the next packet.
      firePressed: command.firePressed || pending?.firePressed === true,
      deployPressed: command.deployPressed || pending?.deployPressed === true,
      selfDestruct: command.selfDestruct || pending?.selfDestruct === true,
      artilleryFire: command.artilleryFire || pending?.artilleryFire === true,
      artilleryCancel: command.artilleryCancel || pending?.artilleryCancel === true,
      powerup: command.powerup ?? pending?.powerup,
    };
    this.pendingCommand = merged;
    const now = performance.now();
    if (now - this.lastSentAt < 1000 / 60) return;
    this.lastSentAt = now;
    this.pendingCommand = null;
    this.seq++;
    this.sendRaw(JSON.stringify({ type: 'input', seq: this.seq, command: merged }));
  }
}

export class MpClient extends MpSession {
  readonly options: MpOptions;
  readonly url: string;
  private ws: WebSocket | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private fatal = false;

  constructor(options: MpOptions) {
    super();
    this.options = options;
    const url = new URL(options.server);
    url.searchParams.set('room', options.room);
    url.searchParams.set('players', String(options.players));
    url.searchParams.set('map', options.map);
    url.searchParams.set('ability', options.ability);
    url.searchParams.set('seed', String(options.seed));
    this.url = url.toString();
    this.connect();
  }

  private connect(): void {
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.resetSession();
    const ws = new WebSocket(this.url);
    this.ws = ws;
    ws.addEventListener('open', () => {
      if (this.ws !== ws) return;
      const join: ClientMessage = { type: 'join', version: PROTOCOL_VERSION, name: this.options.name };
      ws.send(JSON.stringify(join));
    });
    ws.addEventListener('message', (ev) => {
      if (this.ws !== ws) return;
      let msg: ServerMessage;
      try {
        msg = JSON.parse(String(ev.data)) as ServerMessage;
      } catch {
        return;
      }
      this.handleMessage(msg);
    });
    ws.addEventListener('close', () => {
      if (this.ws !== ws) return;
      this.connected = false;
      this.onClose?.(!this.fatal);
      if (!this.fatal) {
        this.reconnectTimer = setTimeout(() => {
          this.reconnectTimer = null;
          this.connect();
        }, 1800);
      }
    });
    ws.addEventListener('error', () => {
      if (this.ws !== ws) return;
      this.onError?.('CONNECTION FAILED');
    });
  }

  protected sendRaw(data: string): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) this.ws.send(data);
  }

  protected closeRaw(): void {
    this.fatal = true;
    this.ws?.close();
  }
}
