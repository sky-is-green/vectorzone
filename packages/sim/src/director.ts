/**
 * Spawn director (AI.md §6) + airborne missiles + targeted bomber.
 * Four respawning light tanks, one director-designated player hunter, FFA
 * between the rest, an occasional supertank, and missiles that fly above
 * the arena with limited-turn guidance. Bomber every 2 min in every mode.
 */
import { AI_KNOBS, createBrain } from './ai';
import { createAbilityRuntime } from './abilities';
import { createEnemyTank, neutralCommand, turretToWorld, type Tank } from './tank';
import { baseSpawnPoint, ffaSpawnPoint } from './spawn';
import { ARTILLERY_BLAST_DAMAGE, BOMB_DROP_TICKS, VOLCANO_BLAST_DAMAGE } from './combat';
import { bombAftermath } from './volcano';
import { BLOCK_SIZE } from './grid';
import type { World } from './world';
import { raycastGrid, type V3 } from './raycast';

export const TDM_ALLIES = 3;
export const TDM_ENEMIES = 4;

export type MissileTargetKind = 'tank' | 'bomber';

export interface Missile {
  id: number;
  pos: V3;
  dir: V3;
  speed: number;
  age: number;
  maxAge: number;
  alive: boolean;
  targetKind: MissileTargetKind;
  targetId: number | null;
  owner?: number;
  mode: 'cruise' | 'attack';
  acquireRange: number;
  scale: number;
  tracking: boolean;
  turnRate: number; // rad/s, deliberately low so tanks can escape
  interceptTick: number | null;
  interceptorId: number | null;
  defenseShotsFired: number;
  nextDefenseShotTick: number;
  lastDefenseTick: number;
}

export interface DefenseShot {
  id: number;
  ownerId: number;
  missileId: number;
  pos: V3;
  dir: V3;
  speed: number;
  life: number;
  canHit: boolean;
}

export interface Bomber {
  id: number;
  pos: V3;
  dir: V3;
  speed: number;
  hp: number;
  alive: boolean;
  nextBomb: number;
  targetId: number;
  /** Player-owned bomber run. */
  owner?: number;
  playerControlled?: boolean;
  runUntilTick?: number;
}

export interface Telegraph {
  x: number;
  z: number;
  impactTick: number;
  radius: number;
  kind: 'bomb' | 'volcano' | 'meteor' | 'artillery' | 'crush';
  ownerId?: number;
  /** Drop origin for visible falling bombs. */
  sx?: number;
  sy?: number;
  sz?: number;
  startTick?: number;
}

export const SCORE_VALUES = { slow: 100, missile: 250, super: 500, bomber: 1000, block: 5 };
export const BOMBER_PERIOD = 7200; // 2 min
export const TELEGRAPH_TICKS = 90; // 1.5 s
export const LIGHT_TANK_COUNT = 4;
export const MISSILE_MIN_TICKS = 1200;
export const MISSILE_MAX_TICKS = 3000;
export const MISSILE_BOUNDARY = 280;
export const DEFENSE_SHOT_SPEED = 240;
export const DEFENSE_SHOT_LIFE = 0.45;
const SIM_DT = 1 / 60;
const MISSILE_WEIGHTS = { player: 2, light: 1, super: 6, bomber: 5 } as const;

const clamp = (v: number, lo: number, hi: number): number =>
  v < lo ? lo : v > hi ? hi : v;
const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

/** Rotate a unit direction toward another by at most maxTurn radians. */
function turnDir(cur: V3, want: V3, maxTurn: number): V3 {
  const dot = clamp(cur[0] * want[0] + cur[1] * want[1] + cur[2] * want[2], -1, 1);
  const angle = Math.acos(dot);
  if (angle <= maxTurn || angle < 1e-6) return want;
  const f = maxTurn / angle;
  return norm([
    cur[0] + (want[0] - cur[0]) * f,
    cur[1] + (want[1] - cur[1]) * f,
    cur[2] + (want[2] - cur[2]) * f,
  ]);
}

/** Pick a living human, deterministic under the seeded RNG. */
function pickHuman(w: World): Tank | undefined {
  const humans = w.tanks.filter((t) => t.human && t.alive);
  if (humans.length <= 1) return humans[0] ?? w.tanks.find((t) => t.human);
  return humans[Math.floor(w.rng.next() * humans.length)];
}

function spawnPoint(w: World, player: Tank): { x: number; z: number } {
  for (let attempt = 0; attempt < 24; attempt++) {
    const a = w.rng.next() * Math.PI * 2;
    const r = 100 + w.rng.next() * 40;
    const x = clamp(player.x + Math.sin(a) * r, -190, 190);
    const z = clamp(player.z + Math.cos(a) * r, -190, 190);
    let clear = true;
    for (const s of w.structures) {
      if (!s.grid.cells.some((c) => c)) continue;
      const hx = (s.grid.size.x * BLOCK_SIZE) / 2 + 5;
      const hz = (s.grid.size.z * BLOCK_SIZE) / 2 + 5;
      if (Math.abs(x - s.x) < hx && Math.abs(z - s.z) < hz) {
        clear = false;
        break;
      }
    }
    if (clear && w.tanks.every((t) => !t.alive || Math.hypot(t.x - x, t.z - z) > 14)) {
      return { x, z };
    }
  }
  const a = w.rng.next() * Math.PI * 2;
  return { x: Math.sin(a) * 170, z: Math.cos(a) * 170 };
}

function spawnTank(
  w: World,
  kind: 'slow' | 'super',
  team = 1,
  spawn?: { x: number; z: number; heading: number },
): void {
  const anchor = pickHuman(w) ?? w.tanks[0];
  let p: { x: number; z: number; heading: number };
  if (spawn) {
    p = spawn;
  } else if (w.mode === 'tdm') {
    p = baseSpawnPoint(w, team);
  } else if (w.ffaEdgeSpawns) {
    p = ffaSpawnPoint(w);
  } else {
    const s = spawnPoint(w, anchor);
    p = { ...s, heading: Math.atan2(anchor.x - s.x, anchor.z - s.z) };
  }
  const heading = p.heading ?? Math.atan2(anchor.x - p.x, anchor.z - p.z);
  const t = createEnemyTank(w.nextId++, kind, p.x, p.z, heading, team);
  t.spawnTick = w.tick;
  w.tanks.push(t);
  const brain = createBrain(kind);
  // Stagger think phases so seven AI do not all run A* on the same tick.
  brain.nextThink = (t.id * 13) % AI_KNOBS[kind].thinkTicks;
  w.brains.set(t.id, brain);
  if (w.rules.abilities) {
    if (kind === 'slow') {
      const lightAbility = (['scanner', 'mines', 'shield'] as const)[(t.id - 1) % 3];
      w.abilities.set(t.id, createAbilityRuntime(lightAbility));
    } else if (kind === 'super') {
      w.abilities.set(t.id, createAbilityRuntime('caltrops'));
    }
  }
  if (kind === 'super') {
    w.events.push({ kind: 'superSpawn', pos: [p.x, 1, p.z] });
    w.nextSuperVolleyTick = w.tick + 480;
  }
}

/** Exactly one living AI is the player hunter; everyone else is FFA. */
function ensureTracker(w: World): void {
  const living = w.tanks.filter((t) => !t.human && t.alive && w.brains.has(t.id));
  if (!living.length) return;
  const current = living.filter((t) => w.brains.get(t.id)!.playerTracker);
  if (current.length === 1) return;
  for (const t of living) w.brains.get(t.id)!.playerTracker = false;
  const preferred = living.find((t) => w.brains.get(t.id)!.kind === 'slow') ?? living[0];
  w.brains.get(preferred.id)!.playerTracker = true;
}

export interface MissileTarget {
  kind: MissileTargetKind;
  id: number;
  weight: number;
  pos: V3;
}

/** Weighted, living target pool. Special targets are threats, not the only targets. */
export function missileTargets(w: World): MissileTarget[] {
  const out: MissileTarget[] = [];
  for (const t of w.tanks) {
    if (!t.alive) continue;
    const kind = w.brains.get(t.id)?.kind;
    out.push({
      kind: 'tank',
      id: t.id,
      weight: t.human ? MISSILE_WEIGHTS.player : kind === 'super' ? MISSILE_WEIGHTS.super : MISSILE_WEIGHTS.light,
      pos: [t.x, 1, t.z],
    });
  }
  if (w.bomber?.alive) {
    out.push({ kind: 'bomber', id: w.bomber.id, weight: MISSILE_WEIGHTS.bomber, pos: [...w.bomber.pos] });
  }
  return out;
}

function weightedMissileTarget(w: World, targets: MissileTarget[]): MissileTarget {
  const total = targets.reduce((sum, t) => sum + t.weight, 0);
  let roll = w.rng.next() * total;
  for (const t of targets) {
    roll -= t.weight;
    if (roll <= 0) return t;
  }
  return targets[targets.length - 1];
}

interface MissileSpawnOptions {
  target?: MissileTarget;
  owner?: number;
  small?: boolean;
  speed?: [number, number];
  standOff?: [number, number];
}

export function spawnMissile(w: World, options: MissileSpawnOptions = {}): void {
  if (w.rules.air === 'ground') return;
  if (w.stormUntil > w.tick) return;
  const targets = missileTargets(w);
  if (!targets.length && !options.target) return;
  const humans = targets.filter(
    (t) => t.kind === 'tank' && w.tanks.find((x) => x.id === t.id)?.human === true,
  );
  const player = humans.length
    ? humans[Math.floor(w.rng.next() * humans.length)]
    : undefined;
  // Preserve frequent human pressure; the weighted pool raises bomber/super
  // odds without letting spectacle replace the main threat.
  const target = options.target ?? (player && w.rng.next() < 0.55
    ? player
    : weightedMissileTarget(w, targets));
  const a = w.rng.next() * Math.PI * 2;
  const altitude = options.small ? 20 + w.rng.next() * 4 : 18 + w.rng.next() * 6;
  const launchRadius = options.standOff
    ? options.standOff[0] + w.rng.next() * (options.standOff[1] - options.standOff[0])
    : 205;
  const center = options.standOff ? { x: target.pos[0], z: target.pos[2] } : { x: 0, z: 0 };
  const pos: V3 = [
    clamp(center.x + Math.sin(a) * launchRadius, -250, 250),
    altitude,
    clamp(center.z + Math.cos(a) * launchRadius, -250, 250),
  ];
  const tracking = options.small ? true : w.rng.next() < 0.6;
  const speedRange = options.speed ?? [14, 18];
  const speed = speedRange[0] + w.rng.next() * (speedRange[1] - speedRange[0]);
  const distance = Math.hypot(target.pos[0] - pos[0], target.pos[1] - pos[1], target.pos[2] - pos[2]);
  const maxAge = clamp(
    Math.ceil((distance / speed) * 60 * 1.6) + 240,
    MISSILE_MIN_TICKS,
    MISSILE_MAX_TICKS,
  );
  const id = w.nextId++;
  w.missiles.push({
    id,
    pos,
    // Cruise starts horizontal and high. Terminal guidance only begins after
    // horizontal acquisition range is reached.
    dir: norm([target.pos[0] - pos[0], 0, target.pos[2] - pos[2]]),
    speed,
    age: 0,
    maxAge,
    alive: true,
    targetKind: target.kind,
    targetId: target.id,
    owner: options.owner,
    mode: 'cruise',
    acquireRange: options.small ? 70 : 80,
    scale: options.small ? 0.62 : 1,
    tracking,
    turnRate: tracking ? 0.45 : 0.25,
    interceptTick: null,
    interceptorId: null,
    defenseShotsFired: 0,
    nextDefenseShotTick: 0,
    lastDefenseTick: -9999,
  });
  if (target.kind === 'tank' && w.tanks.find((t) => t.id === target.id)?.human) {
    w.events.push({ kind: 'missileLock', id, pos, targetId: target.id });
  }
}

function spawnDefenseVolley(w: World, target: MissileTarget): void {
  const plane = target.kind === 'bomber';
  const count = plane ? 3 + Math.floor(w.rng.next() * 3) : 3 + Math.floor(w.rng.next() * 2);
  for (let i = 0; i < count; i++) {
    spawnMissile(w, { target, small: true, speed: [24, 30], standOff: [90, 140] });
  }
  const delay = plane
    ? 540 + Math.floor(w.rng.next() * 300)
    : 720 + Math.floor(w.rng.next() * 360);
  if (plane) w.nextBomberVolleyTick = w.tick + delay;
  else w.nextSuperVolleyTick = w.tick + delay;
  w.events.push({ kind: 'defenseVolley', defenderId: target.id, count, pos: [...target.pos] });
}

function livingAi(w: World, team: number): number {
  return w.tanks.filter(
    (t) => t.alive && !t.human && !t.stationary && w.brains.has(t.id) && t.team === team,
  ).length;
}

function tdmCounts(w: World): [number, number] {
  if (w.rules.ai === 'low') return [2, 3];
  if (w.rules.ai === 'high') return [4, 5];
  return [TDM_ALLIES, TDM_ENEMIES];
}

function stepTdmDirector(w: World): void {
  if (w.phase !== 'play') return;
  const [allies, enemies] = tdmCounts(w);
  if (w.tick === 1) {
    for (let i = 0; i < allies; i++) spawnTank(w, 'slow', 0);
    for (let i = 0; i < enemies; i++) spawnTank(w, 'slow', 1);
    w.nextSpawnTick = w.tick + 90;
    return;
  }
  if (w.tick < w.nextSpawnTick) return;
  let spawned = false;
  if (livingAi(w, 0) < allies && w.tick >= w.aiRespawnTick[0]) {
    spawnTank(w, 'slow', 0);
    w.aiRespawnTick[0] = w.tick + 90;
    spawned = true;
  }
  if (livingAi(w, 1) < enemies && w.tick >= w.aiRespawnTick[1]) {
    spawnTank(w, 'slow', 1);
    w.aiRespawnTick[1] = w.tick + 90;
    spawned = true;
  }
  if (spawned) w.nextSpawnTick = w.tick + 90;
}

export const COOP_WAVE_PREP_TICKS = 150; // 2.5 s before wave one
export const COOP_WAVE_CLEAR_TICKS = 300; // 5 s breather after a wipe

function coopWaveSize(w: World, wave: number): number {
  const humans = Math.max(1, w.players.size);
  const base = 3 + Math.floor((humans - 1) / 2) +
    (w.rules.ai === 'low' ? -1 : w.rules.ai === 'high' ? 1 : 0);
  return Math.max(2, Math.min(10, base + Math.floor((wave - 1) * 0.7)));
}

/** Spawn the co-op wingman just behind and beside the lead human. */
function spawnCoopWingman(w: World): void {
  const leader = w.tanks.find((t) => t.human && t.alive) ?? w.tanks.find((t) => t.human) ?? w.tanks[0];
  if (!leader) return;
  const side = leader.heading + Math.PI / 2;
  const back = leader.heading + Math.PI;
  const x = Math.max(-190, Math.min(190, leader.x + Math.sin(side) * 5 + Math.sin(back) * 4));
  const z = Math.max(-190, Math.min(190, leader.z + Math.cos(side) * 5 + Math.cos(back) * 4));
  spawnTank(w, 'slow', 0, { x, z, heading: leader.heading });
  const ally = w.tanks[w.tanks.length - 1];
  w.coopWingmanId = ally.id;
  w.coopWingmanRespawnTick = w.tick + 480;
  w.events.push({ kind: 'coopWingman', pos: [x, 1, z] });
}

/** Co-op survival: escalating waves of team-1 AI against the human team. */
function stepCoopDirector(w: World): void {
  if (w.phase !== 'play') return;
  if (w.tick === 1) {
    w.wave = 0;
    w.waveState = 'preparing';
    w.nextWaveTick = w.tick + COOP_WAVE_PREP_TICKS;
    if (w.players.size === 1) spawnCoopWingman(w);
    return;
  }
  const wingmanAlive = w.coopWingmanId !== null &&
    w.tanks.some((t) => t.id === w.coopWingmanId && t.alive);
  if (w.players.size === 1 && !wingmanAlive && w.tick >= w.coopWingmanRespawnTick) {
    spawnCoopWingman(w);
  }
  if (w.tick < w.nextWaveTick) return;
  if (w.waveState === 'active') {
    const enemies = w.tanks.some((t) => t.alive && !t.human && t.team === 1);
    if (enemies) return;
    w.waveState = 'cleared';
    w.nextWaveTick = w.tick + COOP_WAVE_CLEAR_TICKS;
    w.events.push({ kind: 'waveCleared', wave: w.wave });
    return;
  }
  if (w.waveState === 'cleared') w.wave++;
  else w.wave = 1;
  const size = coopWaveSize(w, w.wave);
  const superWave = w.wave % 3 === 0;
  for (let i = 0; i < size; i++) spawnTank(w, 'slow', 1);
  if (superWave) spawnTank(w, 'super', 1);
  w.waveState = 'active';
  w.events.push({ kind: 'waveStart', wave: w.wave, enemies: size + (superWave ? 1 : 0) });
}

/** Ion storms fry anything airborne: missiles drop, the bomber crashes. */
function crashAirDuringStorm(w: World): void {
  if (w.stormUntil <= w.tick) return;
  for (const m of w.missiles) {
    if (!m.alive) continue;
    m.alive = false;
    w.pendingExplosions.push({
      pos: [m.pos[0], 0.5, m.pos[2]],
      radius: 3,
      damage: 3,
      source: 'missile',
      by: m.owner ?? null,
    });
  }
  w.defenseShots.length = 0;
  const b = w.bomber;
  if (b?.alive) {
    w.pendingExplosions.push({
      pos: [b.pos[0], 0.5, b.pos[2]],
      radius: 4,
      damage: 4,
      source: 'bomb',
    });
    w.events.push({ kind: 'kill', id: b.id, what: 'bomber', by: null });
    b.alive = false;
    w.bomber = null;
    w.bomberAim = null;
    w.bomberCommand = null;
  }
}

export function stepDirector(w: World): void {
  crashAirDuringStorm(w);
  if (w.mode === 'coop') {
    stepCoopDirector(w);
    stepMissiles(w);
    stepDefenseShots(w);
    stepBomber(w);
    stepTelegraphs(w);
    return;
  }
  if (w.mode === 'tdm') {
    stepTdmDirector(w);
    stepMissiles(w);
    stepDefenseShots(w);
    stepBomber(w);
    stepTelegraphs(w);
    return;
  }
  if (w.phase === 'play') {
    // maintain the pressure-appropriate light-tank count; stagger replacements
    const lightTarget = w.rules.ai === 'low' ? 2 : w.rules.ai === 'high' ? 6 : LIGHT_TANK_COUNT;
    let lights = w.tanks.filter((t) => t.alive && w.brains.get(t.id)?.kind === 'slow').length;
    while (lights < lightTarget && w.tick >= w.nextSpawnTick && w.tick >= w.aiRespawnTick[1]) {
      spawnTank(w, 'slow');
      lights++;
      w.nextSpawnTick = w.tick + 90;
    }
    // one occasional supertank hunter
    const superAlive = w.tanks.some((t) => t.alive && w.brains.get(t.id)?.kind === 'super');
    if (!superAlive && w.tick >= w.nextSuperTick) {
      spawnTank(w, 'super');
      w.nextSuperTick = w.tick + 7200 + Math.floor(w.rng.next() * 3600); // 2-3 min
    }
    ensureTracker(w);
    // Normal player-pressure missiles keep their own three-active cap; small
    // point-defense volleys do not consume those slots.
    const normalMissiles = w.missiles.filter((m) => m.alive && m.scale >= 1).length;
    if (w.tick >= w.nextMissileTick && w.stormUntil <= w.tick && normalMissiles < 3 && w.missiles.length < 12) {
      spawnMissile(w);
      w.nextMissileTick = w.tick + 1500 + Math.floor(w.rng.next() * 1800); // 25–55 s
    }
    if (!w.bomber && w.rules.air !== 'ground' && w.stormUntil <= w.tick && w.tick >= w.nextBomberTick) {
      const target = pickHuman(w) ?? w.tanks.find((t) => t.alive) ?? w.tanks[0];
      const dx = target.x;
      const dz = target.z;
      const l = Math.hypot(dx, dz);
      const a = l < 1e-6 ? w.rng.next() * Math.PI * 2 : Math.atan2(dx, dz);
      const dir: V3 = [Math.sin(a), 0, Math.cos(a)];
      // spawn on the arena edge on a line THROUGH the target tank
      const sx = target.x - dir[0] * 205;
      const sz = target.z - dir[2] * 205;
      w.bomber = {
        id: w.nextId++,
        pos: [sx, 15, sz],
        dir,
        speed: 8,
        hp: 3,
        alive: true,
        nextBomb: w.tick + 60,
        targetId: target.id,
      };
      w.nextBomberTick = w.tick + BOMBER_PERIOD;
      w.nextBomberVolleyTick = w.tick + 360;
      w.events.push({ kind: 'bomberInbound', pos: [sx, 15, sz] });
    }
    const bomberTarget: MissileTarget | null = w.bomber?.alive
      ? { kind: 'bomber', id: w.bomber.id, weight: 0, pos: [...w.bomber.pos] }
      : null;
    if (bomberTarget) {
      if (w.nextBomberVolleyTick >= 1e9) w.nextBomberVolleyTick = w.tick + 360;
      if (w.tick >= w.nextBomberVolleyTick) {
        if (w.missiles.length < 10) spawnDefenseVolley(w, bomberTarget);
        else w.nextBomberVolleyTick = w.tick + 120;
      }
    }
    const superTarget = w.tanks.find((t) => t.alive && w.brains.get(t.id)?.kind === 'super');
    if (superTarget) {
      if (w.nextSuperVolleyTick >= 1e9) w.nextSuperVolleyTick = w.tick + 480;
      if (w.tick >= w.nextSuperVolleyTick) {
        const target: MissileTarget = {
          kind: 'tank', id: superTarget.id, weight: 0, pos: [superTarget.x, 1, superTarget.z],
        };
        if (w.missiles.length < 10) spawnDefenseVolley(w, target);
        else w.nextSuperVolleyTick = w.tick + 120;
      }
    }
  }
  stepMissiles(w);
  stepDefenseShots(w);
  stepBomber(w);
  stepTelegraphs(w);
}

function missileTargetPos(w: World, m: Missile): V3 | null {
  if (m.targetKind === 'bomber') {
    const b = w.bomber;
    return b?.alive && b.id === m.targetId ? [...b.pos] : null;
  }
  const t = w.tanks.find((x) => x.id === m.targetId);
  return t?.alive ? [t.x, 1, t.z] : null;
}

function segmentDistance(p: V3, a: V3, b: V3): number {
  const ab: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const l2 = ab[0] * ab[0] + ab[1] * ab[1] + ab[2] * ab[2];
  if (l2 < 1e-9) return Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]);
  const u = clamp(
    ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1] + (p[2] - a[2]) * ab[2]) / l2,
    0,
    1,
  );
  return Math.hypot(p[0] - a[0] - ab[0] * u, p[1] - a[1] - ab[1] * u, p[2] - a[2] - ab[2] * u);
}

function defenseOrigin(w: World, ownerId: number): V3 | null {
  const b = w.bomber;
  if (b?.alive && b.id === ownerId) return [b.pos[0], b.pos[1] - 0.2, b.pos[2]];
  const t = w.tanks.find((x) => x.id === ownerId && x.alive);
  if (!t) return null;
  return turretToWorld(t, [0, BLOCK_SIZE, (t.turret.size.z / 2) * BLOCK_SIZE + 0.15]);
}

function acquireDefense(w: World, m: Missile): void {
  if (m.interceptTick !== null || m.targetId === null) return;
  if (m.targetKind === 'bomber') {
    const b = w.bomber;
    if (b?.alive && b.id === m.targetId && Math.hypot(
      b.pos[0] - m.pos[0], b.pos[1] - m.pos[1], b.pos[2] - m.pos[2],
    ) < (m.scale < 1 ? 32 : 26)) {
      m.interceptorId = b.id;
      m.interceptTick = w.tick + 48;
      m.defenseShotsFired = 0;
      m.nextDefenseShotTick = w.tick;
      m.lastDefenseTick = -9999;
    }
    return;
  }
  const target = w.tanks.find((t) => t.id === m.targetId && t.alive);
  if (!target || target.pointDefense !== true) return;
  if (Math.hypot(target.x - m.pos[0], 1 - m.pos[1], target.z - m.pos[2]) < (m.scale < 1 ? 26 : 18)) {
    m.interceptorId = target.id;
    m.interceptTick = w.tick + 48;
    m.defenseShotsFired = 0;
    m.nextDefenseShotTick = w.tick;
    m.lastDefenseTick = -9999;
  }
}

function fireDefenseShot(w: World, m: Missile, origin: V3): void {
  const distance = Math.hypot(m.pos[0] - origin[0], m.pos[1] - origin[1], m.pos[2] - origin[2]);
  const flight = distance / DEFENSE_SHOT_SPEED;
  const lead: V3 = [
    m.pos[0] + m.dir[0] * flight,
    m.pos[1] + m.dir[1] * flight,
    m.pos[2] + m.dir[2] * flight,
  ];
  const shotNumber = m.defenseShotsFired + 1;
  const canHit = shotNumber >= 4;
  if (!canHit) {
    // Visible tracer correction: three deliberately wide rounds walk onto the
    // target. They cannot damage or intercept anything.
    const side = norm([m.dir[2], 0, -m.dir[0]]);
    const miss = 4 - shotNumber;
    lead[0] += side[0] * miss * 0.9;
    lead[1] += miss * 0.35;
    lead[2] += side[2] * miss * 0.9;
  }
  const dir = norm([lead[0] - origin[0], lead[1] - origin[1], lead[2] - origin[2]]);
  w.defenseShots.push({
    id: w.nextId++,
    ownerId: m.interceptorId!,
    missileId: m.id,
    pos: [...origin],
    dir,
    speed: DEFENSE_SHOT_SPEED,
    life: DEFENSE_SHOT_LIFE,
    canHit,
  });
  w.events.push({
    kind: 'defenseFire',
    pos: origin,
    dir,
    owner: m.interceptorId!,
    missileId: m.id,
    shotNumber,
    canHit,
  });
  m.defenseShotsFired = shotNumber;
  m.nextDefenseShotTick = w.tick + 4;
  m.lastDefenseTick = w.tick;
}

function stepDefense(w: World, m: Missile): void {
  acquireDefense(w, m);
  if (m.interceptTick === null || m.interceptorId === null) return;
  const origin = defenseOrigin(w, m.interceptorId);
  if (!origin) {
    m.interceptTick = null;
    m.interceptorId = null;
    return;
  }
  if (m.defenseShotsFired < 4 && w.tick >= m.nextDefenseShotTick) {
    fireDefenseShot(w, m, origin);
    return;
  }
  if (w.tick >= m.interceptTick) {
    // Fallback only: the corrected fourth tracer normally intercepts first.
    m.alive = false;
    w.events.push({ kind: 'kill', id: m.id, what: 'missile', by: m.interceptorId });
    w.events.push({ kind: 'explosion', pos: [...m.pos], radius: 1.5, damage: 0, source: 'airburst' });
  }
}

function stepDefenseShots(w: World): void {
  for (const shot of w.defenseShots) {
    if (shot.life <= 0) continue;
    shot.life -= SIM_DT;
    const prev: V3 = [...shot.pos];
    shot.pos[0] += shot.dir[0] * shot.speed * SIM_DT;
    shot.pos[1] += shot.dir[1] * shot.speed * SIM_DT;
    shot.pos[2] += shot.dir[2] * shot.speed * SIM_DT;
    if (!shot.canHit) continue;
    const target = w.missiles.find((m) => m.id === shot.missileId && m.alive);
    if (target && segmentDistance(target.pos, prev, shot.pos) < 2.2) {
      target.alive = false;
      shot.life = 0;
      w.events.push({ kind: 'kill', id: target.id, what: 'missile', by: shot.ownerId });
      w.events.push({ kind: 'explosion', pos: [...target.pos], radius: 1.5, damage: 0, source: 'airburst' });
    }
  }
  w.defenseShots = w.defenseShots.filter((s) => s.life > 0);
  w.missiles = w.missiles.filter((m) => m.alive);
}

function missileStructureHit(w: World, prev: V3, pos: V3): V3 | null {
  const d: V3 = [pos[0] - prev[0], pos[1] - prev[1], pos[2] - prev[2]];
  const len = Math.hypot(d[0], d[1], d[2]);
  if (len < 1e-6) return null;
  const dir: V3 = [d[0] / len, d[1] / len, d[2] / len];
  let best = len;
  let hit: V3 | null = null;
  for (const s of w.structures) {
    if (!s.grid.cells.some((c) => c)) continue;
    const lo: V3 = [prev[0] - s.x, prev[1], prev[2] - s.z];
    const hits = raycastGrid(s.grid, lo, dir, best, true);
    if (hits.length && hits[0].t < best) {
      best = hits[0].t;
      hit = [prev[0] + dir[0] * best, prev[1] + dir[1] * best, prev[2] + dir[2] * best];
    }
  }
  return hit;
}

function stepMissiles(w: World): void {
  for (const m of w.missiles) {
    if (!m.alive) continue;
    m.age++;
    stepDefense(w, m);
    if (!m.alive) continue;
    const targetPos = missileTargetPos(w, m);
    if (targetPos) {
      const horizontal = Math.hypot(targetPos[0] - m.pos[0], targetPos[2] - m.pos[2]);
      if (m.mode === 'cruise') {
        if (horizontal <= m.acquireRange) {
          m.mode = 'attack';
        } else {
          // Cruise stays high and only makes gentle horizontal corrections.
          const cruise = norm([targetPos[0] - m.pos[0], 0, targetPos[2] - m.pos[2]]);
          m.dir = turnDir(m.dir, cruise, (m.tracking ? 0.16 : 0.08) / 60);
        }
      }
      if (m.mode === 'attack') {
        const want = norm([targetPos[0] - m.pos[0], targetPos[1] - m.pos[1], targetPos[2] - m.pos[2]]);
        m.dir = turnDir(m.dir, want, m.turnRate / 60);
      }
    }
    const prev: V3 = [...m.pos];
    m.pos[0] += m.dir[0] * m.speed / 60;
    m.pos[1] += m.dir[1] * m.speed / 60;
    m.pos[2] += m.dir[2] * m.speed / 60;
    // shot down? full 3-D proximity
    for (const sh of w.shells) {
      if (Math.hypot(sh.pos[0] - m.pos[0], sh.pos[1] - m.pos[1], sh.pos[2] - m.pos[2]) < 1.8 * m.scale) {
        m.alive = false;
        sh.alive = false;
        w.events.push({ kind: 'kill', id: m.id, what: 'missile', by: sh.owner });
        w.events.push({ kind: 'explosion', pos: [...m.pos], radius: 1.5, damage: 2, source: 'airburst' });
        break;
      }
    }
    if (!m.alive) continue;

    const structHit = missileStructureHit(w, prev, m.pos);
    if (structHit) {
      m.alive = false;
      w.pendingExplosions.push({
        pos: [structHit[0], Math.max(0.5, structHit[1]), structHit[2]],
        radius: 3,
        damage: 4,
        source: 'missile',
        by: m.owner ?? null,
      });
      continue;
    }

    // Full 3-D swept collision: a descending missile can hit while its centre
    // is still above the old 3 m cutoff.
    let hitTank = false;
    for (const t of w.tanks) {
      if (t.alive && segmentDistance([t.x, 1, t.z], prev, m.pos) < 2.4 * m.scale) {
        hitTank = true;
        break;
      }
    }
    if (hitTank) {
      m.alive = false;
      w.pendingExplosions.push({
        pos: [m.pos[0], 0.5, m.pos[2]],
        radius: 3,
        damage: 4,
        source: 'missile',
        by: m.owner ?? null,
      });
      continue;
    }
    const b = w.bomber;
    if (b?.alive && segmentDistance(b.pos, prev, m.pos) < 2.8 * m.scale) {
      m.alive = false;
      b.alive = false;
      w.events.push({ kind: 'kill', id: b.id, what: 'bomber', by: null });
      w.events.push({ kind: 'explosion', pos: [...b.pos], radius: 3, damage: 0, source: 'airburst' });
      continue;
    }
    if (m.pos[1] <= 0.35) {
      m.alive = false;
      w.pendingExplosions.push({
        pos: [m.pos[0], 0.5, m.pos[2]],
        radius: 3,
        damage: 4,
        source: 'missile',
        by: m.owner ?? null,
      });
    } else if (
      m.age > m.maxAge ||
      Math.abs(m.pos[0]) > MISSILE_BOUNDARY ||
      Math.abs(m.pos[2]) > MISSILE_BOUNDARY
    ) {
      m.alive = false;
    }
  }
  w.missiles = w.missiles.filter((m) => m.alive);
}

function stepBomber(w: World): void {
  const b = w.bomber;
  if (!b || !b.alive) {
    if (b && !b.alive) w.bomber = null;
    w.bomberAim = null;
    return;
  }
  const drop = (tx: number, tz: number) => {
    w.telegraphs.push({
      x: tx,
      z: tz,
      impactTick: w.tick + TELEGRAPH_TICKS,
      radius: 2,
      kind: 'bomb',
      ownerId: b.owner ?? b.id,
      sx: b.pos[0],
      sy: b.pos[1],
      sz: b.pos[2],
      startTick: w.tick,
    });
    w.events.push({ kind: 'bombTelegraph', pos: [tx, 0, tz] });
    b.nextBomb = w.tick + BOMB_DROP_TICKS;
  };

  if (b.playerControlled) {
    const cmd = w.bomberCommand ?? neutralCommand();
    const a = Math.atan2(b.dir[0], b.dir[2]) + clamp(cmd.turn, -1, 1) * 1.0 / 60;
    b.dir = [Math.sin(a), 0, Math.cos(a)];
    // W = 42 m/s, neutral = 20 m/s, S = 6 m/s. Smooth the change so the
    // airbrake reads as deceleration rather than an instant speed snap.
    const targetSpeed = Math.max(6, 20 + 22 * clamp(cmd.throttle, -1, 1));
    b.speed += Math.max(-0.7, Math.min(0.6, targetSpeed - b.speed));
    b.pos[0] += b.dir[0] * b.speed / 60;
    b.pos[2] += b.dir[2] * b.speed / 60;
    // Fixed 1.5 s fall time: the marker and the bomb use the same lead.
    const lead = b.speed * (TELEGRAPH_TICKS / 60);
    w.bomberAim = {
      x: b.pos[0] + b.dir[0] * lead,
      z: b.pos[2] + b.dir[2] * lead,
    };
    if (cmd.fire && w.tick >= b.nextBomb) drop(w.bomberAim.x, w.bomberAim.z);
  } else {
    w.bomberAim = null;
    const target = w.tanks.find((t) => t.id === b.targetId && t.alive) ?? w.tanks.find((t) => t.alive) ?? w.tanks[0];
    if (target.alive) {
      const want: V3 = [target.x - b.pos[0], 0, target.z - b.pos[2]];
      const l = Math.hypot(want[0], want[2]) || 1;
      // very minor corrections: ~0.15 rad/s max, so a moving tank can evade
      b.dir = turnDir(b.dir, [want[0] / l, 0, want[2] / l], 0.0025);
    }
    b.pos[0] += b.dir[0] * b.speed / 60;
    b.pos[2] += b.dir[2] * b.speed / 60;
    if (w.tick >= b.nextBomb) {
      let tx = b.pos[0];
      let tz = b.pos[2];
      for (const t of w.tanks) {
        if (!t.alive) continue;
        if (Math.hypot(t.x - b.pos[0], t.z - b.pos[2]) < 4) {
          tx = t.x;
          tz = t.z;
          break;
        }
      }
      drop(tx, tz);
    }
  }
  // generous airframe hitbox: wings are the target, not the 1-pixel fuselage
  for (const sh of w.shells) {
    if (
      sh.pos[1] > 10 &&
      Math.abs(sh.pos[1] - b.pos[1]) < 3.5 &&
      Math.hypot(sh.pos[0] - b.pos[0], sh.pos[2] - b.pos[2]) < 5.5
    ) {
      b.hp--;
      sh.alive = false;
      if (b.hp <= 0) {
        b.alive = false;
        w.events.push({ kind: 'kill', id: b.id, what: 'bomber', by: sh.owner });
        w.events.push({ kind: 'explosion', pos: [b.pos[0], b.pos[1], b.pos[2]], radius: 3, damage: 0, source: 'airburst' });
      }
      break;
    }
  }
  if (b.playerControlled && b.runUntilTick !== undefined && w.tick >= b.runUntilTick) b.alive = false;
  if (Math.abs(b.pos[0]) > 220 || Math.abs(b.pos[2]) > 220) b.alive = false;
  if (!b.alive) {
    w.bomber = null;
    w.bomberAim = null;
  }
}

function stepTelegraphs(w: World): void {
  const due = w.telegraphs.filter((t) => w.tick >= t.impactTick);
  if (!due.length) return;
  w.telegraphs = w.telegraphs.filter((t) => w.tick < t.impactTick);
  for (const t of due) {
    if (t.kind === 'crush') {
      // A collapsing structure's mass lands on whatever is beneath it.
      w.pendingExplosions.push({
        pos: [t.x, 0.5, t.z],
        radius: t.radius,
        damage: 5,
        source: 'crush',
        by: t.ownerId ?? null,
      });
      continue;
    }
    const volcano = t.kind === 'volcano';
    const meteor = t.kind === 'meteor';
    const artillery = t.kind === 'artillery';
    w.pendingExplosions.push({
      pos: [t.x, 0.5, t.z],
      radius: volcano || artillery ? t.radius : meteor ? 4 : t.radius,
      damage: volcano ? VOLCANO_BLAST_DAMAGE : artillery ? ARTILLERY_BLAST_DAMAGE : meteor ? 5 : 3,
      source: volcano ? 'volcano' : artillery ? 'artillery' : meteor ? 'meteor' : 'bomb',
      by: t.ownerId ?? null,
    });
    // Volcano and meteor keep their signature aftermath; artillery is a
    // pure bombardment and leaves no lava or rock cover behind.
    if (t.kind === 'volcano' || t.kind === 'meteor') bombAftermath(w, t.x, t.z, t.kind);
  }
}
