/**
 * Enemy AI (AI.md): PATROL -> INVESTIGATE -> ENGAGE -> PATROL.
 * Brains consume the shared awareness model and emit TankCommand.
 * No contact = patrol. Contact without LOS = investigate, never fire.
 * Visual confirmation = engage. Dead/expired target = repeat.
 */
import { hasLos, recentAttackers, SIGHT_RANGE, targetable, type Known } from './awareness';
import { CALTROPS_RADIUS, MINE_BLAST_RADIUS } from './abilities';
import { fenceAlive } from './fence';
import { SHELL_SPEED } from './combat';
import { BLOCK_SIZE, countType, getCell } from './grid';
import { type Tank, type TankCommand } from './tank';
import type { World } from './world';
import type { V3 } from './raycast';

export type AiKind = 'slow' | 'super' | 'turret';
export type AiMode = 'patrol' | 'investigate' | 'engage' | 'reposition';

export interface AiKnobs {
  speedMul: number;
  slew: number; // rad/s turret
  thinkTicks: number;
  err: number; // rad base aim cone
  cooldown: [number, number]; // s
  range: [number, number]; // preferred band, m
  turretShotChance: number; // deliberate rare turret aim vs normal hull aim
}

export const AI_KNOBS: Record<AiKind, AiKnobs> = {
  slow: {
    speedMul: 0.9, slew: 1.4, thinkTicks: 24, err: 0.105,
    cooldown: [0.9, 1.2], range: [60, 100], turretShotChance: 0.1,
  },
  super: {
    speedMul: 1.2, slew: 2.094, thinkTicks: 15, err: 0.035,
    cooldown: [0.6, 0.9], range: [40, 80], turretShotChance: 0.15,
  },
  turret: {
    speedMul: 0, slew: 1.6, thinkTicks: 15, err: 0.03,
    cooldown: [0.9, 1.3], range: [0, 50], turretShotChance: 0.2,
  },
};

export interface AiBrain {
  kind: AiKind;
  mode: AiMode;
  targetId: number | null;
  /** Director-designated hunter: prefers the player when known. */
  playerTracker: boolean;
  aim: { x: number; z: number; y: number } | null;
  aimY: number;
  patrolGoal: { x: number; z: number } | null;
  investigateGoal: { x: number; z: number } | null;
  searchCenter: { x: number; z: number } | null;
  searchUntilTick: number;
  coverGoal: { x: number; z: number } | null;
  coverStructureId: number | null;
  nextCoverSeekTick: number;
  orbitAngle: number | null;
  orbitDirection: 1 | -1;
  nextOrbitTick: number;
  fleeGoal: { x: number; z: number } | null;
  nextFleeSeekTick: number;
  avoidGoal: { x: number; z: number } | null;
  reposition: { x: number; z: number } | null;
  /** TDM capture-point objective; ignored outside team play. */
  objective: AiObjective | null;
  /** Cached A* waypoints for the current destination. */
  path: Point[];
  pathGoal: Point | null;
  pathTick: number;
  nextThink: number;
  lastTargetSwitchTick: number;
  stuckTicks: number;
  lastThrottle: number;
  lastShotTick: number;
  shotsAtContact: number;
  lastX: number;
  lastZ: number;
  debug: { intent: V3 | null; los: boolean; err: number; evading: boolean; outnumbered: boolean; leash: boolean };
}

export interface AiObjective {
  x: number;
  z: number;
  /** Stop and hold once inside this radius. */
  holdRadius: number;
  /** Live gate pylon to shoot before the capture point is reachable. */
  siegeId: number | null;
  aim: { x: number; z: number; y: number } | null;
}

export function createBrain(kind: AiKind, playerTracker = false): AiBrain {
  return {
    kind,
    mode: 'patrol',
    targetId: null,
    playerTracker,
    aim: null,
    aimY: 0.45,
    patrolGoal: null,
    investigateGoal: null,
    searchCenter: null,
    searchUntilTick: 0,
    coverGoal: null,
    coverStructureId: null,
    nextCoverSeekTick: 0,
    orbitAngle: null,
    orbitDirection: 1,
    nextOrbitTick: 0,
    fleeGoal: null,
    nextFleeSeekTick: 0,
    avoidGoal: null,
    reposition: null,
    objective: null,
    path: [],
    pathGoal: null,
    pathTick: -9999,
    nextThink: 0,
    lastTargetSwitchTick: -9999,
    stuckTicks: 0,
    lastThrottle: 0,
    lastShotTick: -9999,
    shotsAtContact: 0,
    lastX: 0,
    lastZ: 0,
    debug: { intent: null, los: false, err: 0, evading: false, outnumbered: false, leash: false },
  };
}

const clamp = (v: number, lo: number, hi: number): number =>
  v < lo ? lo : v > hi ? hi : v;
const angTo = (from: { x: number; z: number }, to: { x: number; z: number }): number =>
  Math.atan2(to.x - from.x, to.z - from.z);
const wrap = (a: number): number => {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
};
const dist2 = (a: { x: number; z: number }, b: { x: number; z: number }): number =>
  Math.hypot(a.x - b.x, a.z - b.z);

/** Stable per-tank approach lane so allies do not drive nose-to-tail. */
const aiLane = (t: Tank): number => ((t.id * 37) % 9) - 4; // -4..4

const NAV_RADIUS = 2.4;
const NAV_BUCKET = 24;
const NAV_BUCKETS = Math.ceil((190 * 2) / NAV_BUCKET);

type NavStructure = World['structures'][number];

/** Live structures are needed by several per-tick movement probes. Filtering
 * every structure's whole cell grid on each call was the dominant AI cost, so
 * cache the result for the duration of one tick. */
const liveCache = new WeakMap<World, { tick: number; list: NavStructure[] }>();

/** Drop empty structures once per tick instead of rechecking every sample. */
function liveStructures(w: World): NavStructure[] {
  const cached = liveCache.get(w);
  if (cached && cached.tick === w.tick) return cached.list;
  const list = w.structures.filter((s) => s.grid.cells.some((c) => c));
  liveCache.set(w, { tick: w.tick, list });
  return list;
}

/** Coarse spatial buckets for point-vs-structure tests. Cached per tick. */
const bucketCache = new WeakMap<World, { tick: number; buckets: NavStructure[][] }>();

function structureBuckets(w: World): NavStructure[][] {
  const cached = bucketCache.get(w);
  if (cached && cached.tick === w.tick) return cached.buckets;
  const buckets: NavStructure[][] = Array.from({ length: NAV_BUCKETS * NAV_BUCKETS }, () => []);
  for (const s of liveStructures(w)) {
    const hx = (s.grid.size.x * BLOCK_SIZE) / 2 + NAV_RADIUS;
    const hz = (s.grid.size.z * BLOCK_SIZE) / 2 + NAV_RADIUS;
    const x0 = clamp(Math.floor((s.x - hx + 190) / NAV_BUCKET), 0, NAV_BUCKETS - 1);
    const x1 = clamp(Math.floor((s.x + hx + 190) / NAV_BUCKET), 0, NAV_BUCKETS - 1);
    const z0 = clamp(Math.floor((s.z - hz + 190) / NAV_BUCKET), 0, NAV_BUCKETS - 1);
    const z1 = clamp(Math.floor((s.z + hz + 190) / NAV_BUCKET), 0, NAV_BUCKETS - 1);
    for (let z = z0; z <= z1; z++)
      for (let x = x0; x <= x1; x++) buckets[z * NAV_BUCKETS + x].push(s);
  }
  bucketCache.set(w, { tick: w.tick, buckets });
  return buckets;
}

/** Is a tank-sized point inside a live structure or outside the arena? */
function blockedBy(
  w: World,
  structures: NavStructure[],
  x: number,
  z: number,
  radius: number,
): boolean {
  if (Math.abs(x) > w.arenaHalf - radius || Math.abs(z) > w.arenaHalf - radius) return true;
  // The spatial index is built for the one radius all movement probes use.
  const candidates = radius === NAV_RADIUS
    ? structureBuckets(w)[
      clamp(Math.floor((z + 190) / NAV_BUCKET), 0, NAV_BUCKETS - 1) * NAV_BUCKETS +
      clamp(Math.floor((x + 190) / NAV_BUCKET), 0, NAV_BUCKETS - 1)
    ]
    : structures;
  for (const s of candidates) {
    const hx = (s.grid.size.x * BLOCK_SIZE) / 2 + radius;
    const hz = (s.grid.size.z * BLOCK_SIZE) / 2 + radius;
    if (Math.abs(x - s.x) < hx && Math.abs(z - s.z) < hz) return true;
  }
  return false;
}

function blockedAt(w: World, x: number, z: number, radius = NAV_RADIUS): boolean {
  return blockedBy(w, liveStructures(w), x, z, radius) || hazardBlockedAt(w, x, z, radius);
}

interface HardHazard {
  x: number;
  z: number;
  radius: number;
}

const hazardCache = new WeakMap<World, { tick: number; list: HardHazard[] }>();

/** Hazard circles hard-mode AI plans around: mines, caltrops, lava, incoming fire. */
function hardHazards(w: World): HardHazard[] {
  const cached = hazardCache.get(w);
  if (cached && cached.tick === w.tick) return cached.list;
  const list: HardHazard[] = [];
  if (w.hardMode) {
    for (const m of w.mines) {
      if (w.tick < m.untilTick) list.push({ x: m.x, z: m.z, radius: MINE_BLAST_RADIUS + 0.8 });
    }
    for (const c of w.caltrops) {
      if (w.tick < c.untilTick) list.push({ x: c.x, z: c.z, radius: CALTROPS_RADIUS + 0.6 });
    }
    for (const p of w.lavaPools) {
      if (w.tick < p.untilTick) list.push({ x: p.x, z: p.z, radius: p.radius + 0.6 });
    }
    for (const tg of w.telegraphs) {
      if (w.tick < tg.impactTick) list.push({ x: tg.x, z: tg.z, radius: tg.radius + 0.8 });
    }
  }
  hazardCache.set(w, { tick: w.tick, list });
  return list;
}

function hazardBlockedAt(w: World, x: number, z: number, radius = NAV_RADIUS): boolean {
  if (!w.hardMode) return false;
  for (const h of hardHazards(w)) {
    const rr = h.radius + radius;
    const dx = x - h.x;
    const dz = z - h.z;
    if (dx * dx + dz * dz < rr * rr) return true;
  }
  return false;
}

/** Sample the straight route; used so AI does not drive through cover. */
function pathClear(
  w: World,
  from: Point,
  to: Point,
  radius = NAV_RADIUS,
  structures = liveStructures(w),
): boolean {
  const d = dist2(from, to);
  const steps = Math.max(1, Math.ceil(d / 2));
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = from.x + (to.x - from.x) * t;
    const z = from.z + (to.z - from.z) * t;
    if (blockedBy(w, structures, x, z, radius) || hazardBlockedAt(w, x, z, radius)) {
      return false;
    }
  }
  return true;
}

/** Offset a waypoint sideways by this tank's lane, when the offset is clear. */
function lanePoint(w: World, t: Tank, from: Point, to: Point): Point {
  const dx = to.x - from.x;
  const dz = to.z - from.z;
  const len = Math.hypot(dx, dz);
  if (len < 1e-3) return to;
  const lane = aiLane(t) * 1.1;
  const p = {
    x: to.x + (-dz / len) * lane,
    z: to.z + (dx / len) * lane,
  };
  return pathClear(w, from, p) ? p : to;
}

/** Nudge the nose away from an allied tank directly ahead. */
function allyAvoid(w: World, t: Tank): number {
  let steer = 0;
  for (const o of w.tanks) {
    if (o.id === t.id || !o.alive || o.team !== t.team) continue;
    const dx = o.x - t.x;
    const dz = o.z - t.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.1 || d > 7) continue;
    const rel = wrap(Math.atan2(dx, dz) - t.heading);
    if (Math.abs(rel) >= 0.8) continue;
    steer += rel > 0 ? -0.35 : 0.35;
  }
  return clamp(steer, -0.5, 0.5);
}

/** Choose a near-clear heading when the direct path is blocked. */
function steerToward(w: World, t: Tank, goal: Point, throttle: number, cmd: TankCommand): void {
  const desired = angTo(t, goal);
  const structures = liveStructures(w);
  if (pathClear(w, t, goal, NAV_RADIUS, structures)) {
    const dh = wrap(desired + allyAvoid(w, t) - t.heading);
    cmd.turn = Math.abs(dh) < 0.025 ? 0 : clamp(dh * 1.6, -1, 1);
    cmd.throttle = Math.abs(dh) > 1.1 ? Math.min(throttle, 0.2) : throttle;
    return;
  }
  let best: { angle: number; score: number } | null = null;
  const offsets = [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.4, -1.4, 1.75, -1.75, 2.1, -2.1];
  for (const offset of offsets) {
    const angle = desired + offset;
    const probe = {
      x: t.x + Math.sin(angle) * 7,
      z: t.z + Math.cos(angle) * 7,
    };
    if (blockedBy(w, structures, probe.x, probe.z, NAV_RADIUS) || !pathClear(w, t, probe, NAV_RADIUS, structures)) continue;
    const score = Math.abs(offset) * 1.4 - Math.cos(wrap(angle - desired)) * 0.5;
    if (!best || score < best.score) best = { angle, score };
  }
  if (!best) {
    const dh = wrap(desired + Math.PI - t.heading);
    cmd.turn = clamp(dh * 1.6, -1, 1);
    cmd.throttle = -0.35;
    return;
  }
  const dh = wrap(best.angle - t.heading);
  cmd.turn = Math.abs(dh) < 0.025 ? 0 : clamp(dh * 1.6, -1, 1);
  cmd.throttle = Math.abs(dh) > 1.1 ? Math.min(throttle * 0.7, 0.2) : throttle * 0.75;
}

interface TargetCandidate {
  id: number;
  k: Known;
  target: Tank;
  visual: boolean;
  distance: number;
}

/** Pick a target with stickiness. Visible threats outrank hidden memories. */
function pickTarget(w: World, t: Tank, brain: AiBrain): TargetCandidate | null {
  const m = w.awareness.get(t.id);
  if (!m) return null;
  const candidates: TargetCandidate[] = [];
  for (const [id, k] of m) {
    const target = w.tanks.find((x) => x.id === id);
    if (!target || !targetable(w, target)) continue;
    const visual =
      dist2(t, target) <= SIGHT_RANGE &&
      hasLos(w, [t.x, 1.2, t.z], [target.x, 1.2, target.z]);
    const distance = visual ? dist2(t, target) : dist2(t, k);
    if (brain.kind === 'turret' && distance > AI_KNOBS.turret.range[1]) continue;
    candidates.push({ id, k, target, visual, distance });
  }

  const current = candidates.find((c) => c.id === brain.targetId);
  const visible = candidates.filter((c) => c.visual);

  if (w.hardMode) {
    // Hard mode spends attention on the closest visible threat. A 4 m grace
    // band keeps two nearby targets from causing constant aim resets, while
    // hidden memories are still investigated when nothing is visible.
    if (visible.length) {
      let closest = visible[0];
      for (const c of visible) if (c.distance < closest.distance) closest = c;
      if (current?.visual && current.distance <= closest.distance + 4) return current;
      return closest;
    }
    if (!candidates.length) return null;
    let closest = candidates[0];
    for (const c of candidates) if (c.distance < closest.distance) closest = c;
    return closest;
  }

  // Retaliation matters only when it does not abandon a visible threat for a
  // hidden memory. With no visible target, investigate the attacker normally.
  const threat = w.threats.get(t.id);
  if (threat && w.tick - threat.tick < 360) {
    const attacker = candidates.find((c) => c.id === threat.from);
    if (attacker && (attacker.visual || !visible.length)) return attacker;
  }

  // Pressure comes from observed shots, never from another brain's private
  // target choice. Prefer the closest visible attacker and apply hysteresis so
  // two enemies orbiting at similar ranges do not cause target flicker.
  const attackerIds = new Set(recentAttackers(w, t.id));
  if (attackerIds.size > 1) {
    brain.debug.outnumbered = true;
    const attackers = candidates.filter((c) => attackerIds.has(c.id));
    const visibleAttackers = attackers.filter((c) => c.visual);
    if (current?.visual && !visibleAttackers.length) return current;
    if (current?.visual && visibleAttackers.some((c) => c.id === current.id)) {
      const closest = [...visibleAttackers].sort((a, b) => a.distance - b.distance)[0];
      const settled = w.tick - brain.lastTargetSwitchTick < 60;
      if (!closest || settled || closest.distance + 12 >= current.distance) return current;
      return closest;
    }
    const closest = [...(visibleAttackers.length ? visibleAttackers : attackers)]
      .sort((a, b) => a.distance - b.distance)[0];
    if (closest) return closest;
  }
  brain.debug.outnumbered = false;

  const isHuman = (id: number): boolean => w.tanks.find((x) => x.id === id)?.human === true;
  if (brain.playerTracker) {
    const player = candidates.find((c) => isHuman(c.id));
    if (player) return player;
  }
  if (current && w.tick - brain.lastTargetSwitchTick < 180) return current;
  const ffa = candidates.filter((c) => !isHuman(c.id)).sort((a, b) => b.k.tick - a.k.tick);
  return ffa[0] ?? candidates.sort((a, b) => b.k.tick - a.k.tick)[0] ?? null;
}

const NAV_CELL = 4;
const NAV_MIN = -190;
const NAV_SIZE = Math.ceil((190 - NAV_MIN) / NAV_CELL);
const navCache = new WeakMap<World, { tick: number; blocked: Uint8Array }>();

function navGrid(w: World): Uint8Array {
  const cached = navCache.get(w);
  if (cached && w.tick - cached.tick < 60) return cached.blocked;
  const blocked = new Uint8Array(NAV_SIZE * NAV_SIZE);
  const structures = liveStructures(w);
  // Rasterise each structure's expanded AABB instead of testing every nav cell
  // against every structure. The arena has hundreds of wall modules; the old
  // cross-product was millions of checks several times per second.
  const lim = w.arenaHalf - NAV_RADIUS;
  for (let z = 0; z < NAV_SIZE; z++) {
    const cz = NAV_MIN + (z + 0.5) * NAV_CELL;
    const outZ = Math.abs(cz) > lim;
    for (let x = 0; x < NAV_SIZE; x++) {
      const cx = NAV_MIN + (x + 0.5) * NAV_CELL;
      if (outZ || Math.abs(cx) > lim) blocked[z * NAV_SIZE + x] = 1;
    }
  }
  for (const s of structures) {
    const hx = (s.grid.size.x * BLOCK_SIZE) / 2 + NAV_RADIUS;
    const hz = (s.grid.size.z * BLOCK_SIZE) / 2 + NAV_RADIUS;
    const x0 = clamp(Math.floor((s.x - hx - NAV_MIN) / NAV_CELL), 0, NAV_SIZE - 1);
    const x1 = clamp(Math.floor((s.x + hx - NAV_MIN) / NAV_CELL), 0, NAV_SIZE - 1);
    const z0 = clamp(Math.floor((s.z - hz - NAV_MIN) / NAV_CELL), 0, NAV_SIZE - 1);
    const z1 = clamp(Math.floor((s.z + hz - NAV_MIN) / NAV_CELL), 0, NAV_SIZE - 1);
    for (let z = z0; z <= z1; z++) {
      const cz = NAV_MIN + (z + 0.5) * NAV_CELL;
      if (Math.abs(cz - s.z) >= hz) continue;
      for (let x = x0; x <= x1; x++) {
        const cx = NAV_MIN + (x + 0.5) * NAV_CELL;
        if (Math.abs(cx - s.x) < hx) blocked[z * NAV_SIZE + x] = 1;
      }
    }
  }
  if (w.hardMode) {
    for (const h of hardHazards(w)) {
      const r = h.radius + NAV_RADIUS;
      const x0 = clamp(Math.floor((h.x - r - NAV_MIN) / NAV_CELL), 0, NAV_SIZE - 1);
      const x1 = clamp(Math.floor((h.x + r - NAV_MIN) / NAV_CELL), 0, NAV_SIZE - 1);
      const z0 = clamp(Math.floor((h.z - r - NAV_MIN) / NAV_CELL), 0, NAV_SIZE - 1);
      const z1 = clamp(Math.floor((h.z + r - NAV_MIN) / NAV_CELL), 0, NAV_SIZE - 1);
      for (let z = z0; z <= z1; z++) {
        const cz = NAV_MIN + (z + 0.5) * NAV_CELL;
        for (let x = x0; x <= x1; x++) {
          const cx = NAV_MIN + (x + 0.5) * NAV_CELL;
          const dx = cx - h.x;
          const dz = cz - h.z;
          if (dx * dx + dz * dz < r * r) blocked[z * NAV_SIZE + x] = 1;
        }
      }
    }
  }
  navCache.set(w, { tick: w.tick, blocked });
  return blocked;
}

function cellIndex(x: number, z: number): number {
  const cx = clamp(Math.floor((x - NAV_MIN) / NAV_CELL), 0, NAV_SIZE - 1);
  const cz = clamp(Math.floor((z - NAV_MIN) / NAV_CELL), 0, NAV_SIZE - 1);
  return cz * NAV_SIZE + cx;
}

function nearestFree(blocked: Uint8Array, index: number): number | null {
  if (!blocked[index]) return index;
  const cx = index % NAV_SIZE;
  const cz = Math.floor(index / NAV_SIZE);
  for (let r = 1; r <= 6; r++) {
    for (let dz = -r; dz <= r; dz++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
        const x = cx + dx;
        const z = cz + dz;
        if (x < 0 || z < 0 || x >= NAV_SIZE || z >= NAV_SIZE) continue;
        const i = z * NAV_SIZE + x;
        if (!blocked[i]) return i;
      }
    }
  }
  return null;
}

/** Basic 8-way A* over a 4 m navigation grid. */
// Scratch buffers: pathing runs many times per second, and reallocating five
// ~9k-element arrays per query produced noticeable GC churn.
const pathG = new Float32Array(NAV_SIZE * NAV_SIZE);
const pathF = new Float32Array(NAV_SIZE * NAV_SIZE);
const pathParent = new Int32Array(NAV_SIZE * NAV_SIZE);
const pathClosed = new Uint8Array(NAV_SIZE * NAV_SIZE);
let pathOpen: number[] = [];

function findPath(w: World, from: Point, to: Point): Point[] {
  const blocked = navGrid(w);
  const start = nearestFree(blocked, cellIndex(from.x, from.z));
  const goal = nearestFree(blocked, cellIndex(to.x, to.z));
  if (start === null || goal === null) return [];
  if (start === goal) return [to];

  const g = pathG.fill(Infinity);
  const f = pathF.fill(Infinity);
  const parent = pathParent.fill(-1);
  const closed = pathClosed.fill(0);
  const open = pathOpen;
  open.length = 0;
  const gx = goal % NAV_SIZE;
  const gz = Math.floor(goal / NAV_SIZE);
  const heuristic = (i: number): number => {
    const dx = Math.abs((i % NAV_SIZE) - gx);
    const dz = Math.abs(Math.floor(i / NAV_SIZE) - gz);
    return Math.max(dx, dz) + 0.4142 * Math.min(dx, dz);
  };
  const push = (i: number): void => {
    open.push(i);
    let at = open.length - 1;
    while (at > 0) {
      const p = (at - 1) >> 1;
      if (f[open[p]] <= f[open[at]]) break;
      [open[p], open[at]] = [open[at], open[p]];
      at = p;
    }
  };
  const pop = (): number => {
    const top = open[0];
    const last = open.pop()!;
    if (open.length) {
      open[0] = last;
      let at = 0;
      for (;;) {
        const l = at * 2 + 1;
        const r = l + 1;
        let best = at;
        if (l < open.length && f[open[l]] < f[open[best]]) best = l;
        if (r < open.length && f[open[r]] < f[open[best]]) best = r;
        if (best === at) break;
        [open[at], open[best]] = [open[best], open[at]];
        at = best;
      }
    }
    return top;
  };

  g[start] = 0;
  f[start] = heuristic(start);
  push(start);
  let visited = 0;
  while (open.length && visited++ < 18000) {
    const current = pop();
    if (closed[current]) continue;
    closed[current] = 1;
    if (current === goal) {
      const cells: number[] = [];
      for (let at = current; at !== -1; at = parent[at]) cells.push(at);
      cells.reverse();
      const points = cells.map((i) => ({
        x: NAV_MIN + ((i % NAV_SIZE) + 0.5) * NAV_CELL,
        z: NAV_MIN + (Math.floor(i / NAV_SIZE) + 0.5) * NAV_CELL,
      }));
      // Pull the path taut so the AI does not zig-zag through grid corners.
      const out: Point[] = [];
      let i = 0;
      while (i < points.length - 1) {
        let next = i + 1;
        const limit = Math.min(points.length - 1, i + 12);
        for (let j = limit; j > i; j--) {
          if (pathClear(w, points[i], points[j])) {
            next = j;
            break;
          }
        }
        out.push(points[next]);
        i = next;
      }
      return out;
    }
    const cx = current % NAV_SIZE;
    const cz = Math.floor(current / NAV_SIZE);
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dz === 0) continue;
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 0 || nz < 0 || nx >= NAV_SIZE || nz >= NAV_SIZE) continue;
        const ni = nz * NAV_SIZE + nx;
        if (blocked[ni] || closed[ni]) continue;
        if (dx !== 0 && dz !== 0 && (blocked[cz * NAV_SIZE + nx] || blocked[nz * NAV_SIZE + cx])) continue;
        const cost = dx !== 0 && dz !== 0 ? 1.4142 : 1;
        if (g[current] + cost >= g[ni]) continue;
        parent[ni] = current;
        g[ni] = g[current] + cost;
        f[ni] = g[ni] + heuristic(ni);
        push(ni);
      }
    }
  }
  return [];
}

function followPath(
  w: World,
  t: Tank,
  brain: AiBrain,
  goal: Point,
  throttle: number,
  cmd: TankCommand,
): void {
  // While a cached route is fresh, skip the full direct-line sample every
  // tick. The route is still short-cut as soon as it expires.
  if ((!brain.path.length || w.tick - brain.pathTick > 15) && pathClear(w, t, goal)) {
    brain.path = [];
    brain.pathGoal = null;
    steerToward(w, t, goal, throttle, cmd);
    return;
  }
  const changed = !brain.pathGoal || dist2(brain.pathGoal, goal) > 4;
  if (changed || w.tick - brain.pathTick > 120) {
    brain.path = findPath(w, t, goal);
    brain.pathGoal = { x: goal.x, z: goal.z };
    brain.pathTick = w.tick;
  }
  while (brain.path.length && dist2(t, brain.path[0]) < 2.5) brain.path.shift();
  steerToward(w, t, lanePoint(w, t, t, brain.path[0] ?? goal), throttle, cmd);
}

function newPatrolGoal(w: World, t: Tank): { x: number; z: number } {
  let goal = { x: t.x, z: t.z };
  for (let i = 0; i < 12; i++) {
    const a = w.rng.next() * Math.PI * 2;
    const r = 45 + w.rng.next() * 65;
    goal = { x: clamp(t.x + Math.sin(a) * r, -190, 190), z: clamp(t.z + Math.cos(a) * r, -190, 190) };
    if (!blockedAt(w, goal.x, goal.z) && pathClear(w, t, goal)) break;
  }
  return goal;
}

function newInvestigateGoal(w: World, center: { x: number; z: number }): { x: number; z: number } {
  let goal = { x: center.x, z: center.z };
  for (let i = 0; i < 5; i++) {
    const a = w.rng.next() * Math.PI * 2;
    const r = 18 + w.rng.next() * 22;
    goal = { x: clamp(center.x + Math.sin(a) * r, -190, 190), z: clamp(center.z + Math.cos(a) * r, -190, 190) };
    if (!blockedAt(w, goal.x, goal.z)) break;
  }
  return goal;
}

interface CoverGoal {
  x: number;
  z: number;
  structureId: number;
}

type Point = { x: number; z: number };

/** Lightweight perimeter samples; long walls get points along their faces. */
function coverPoints(s: World['structures'][number]): Point[] {
  // A pine's canopy is enormous, but the hull-height cover is its 1.5 m
  // trunk. Stay near the trunk instead of orbiting the canopy edge.
  const tree = s.kind === 'pine';
  const hx = (tree ? 1.5 : (s.grid.size.x * BLOCK_SIZE)) / 2 + (tree ? 2.2 : 2.2);
  const hz = (tree ? 1.5 : (s.grid.size.z * BLOCK_SIZE)) / 2 + (tree ? 2.2 : 2.2);
  const nx = clamp(Math.ceil((s.grid.size.x * BLOCK_SIZE) / 4), 2, 4);
  const nz = clamp(Math.ceil((s.grid.size.z * BLOCK_SIZE) / 4), 2, 4);
  const out: Point[] = [];
  for (let i = 0; i <= nx; i++) {
    const x = -hx + (2 * hx * i) / nx;
    out.push({ x: s.x + x, z: s.z - hz }, { x: s.x + x, z: s.z + hz });
  }
  for (let i = 1; i < nz; i++) {
    const z = -hz + (2 * hz * i) / nz;
    out.push({ x: s.x - hx, z: s.z + z }, { x: s.x + hx, z: s.z + z });
  }
  return out.map((p) => ({ x: clamp(p.x, -190, 190), z: clamp(p.z, -190, 190) }));
}

/** Keep candidate points out of other structures' hull footprints. */
function pointOccupied(w: World, p: Point, ignoreId: number): boolean {
  return w.structures.some((s) => {
    if (s.id === ignoreId || !s.grid.cells.some((c) => c)) return false;
    const hx = (s.grid.size.x * BLOCK_SIZE) / 2 + 1.7;
    const hz = (s.grid.size.z * BLOCK_SIZE) / 2 + 1.7;
    return Math.abs(p.x - s.x) < hx && Math.abs(p.z - s.z) < hz;
  });
}

/** True when cover interrupts a shot aimed at the candidate tank's hull. */
function protectedFrom(w: World, p: Point, enemy: Point): boolean {
  return !hasLos(w, [enemy.x, 1.2, enemy.z], [p.x, 0.45, p.z]);
}

/** Is another living ally already using this structure as its cover? */
function coverClaimed(w: World, t: Tank, id: number): boolean {
  for (const [oid, b] of w.brains) {
    if (oid === t.id || b.coverStructureId !== id) continue;
    const other = w.tanks.find((x) => x.id === oid);
    if (!other?.alive) continue;
    if (w.mode === 'ffa' || other.team === t.team) return true;
  }
  return false;
}

/**
 * Find a firing position beside nearby cover. The candidate must preserve a
 * firing line to the target while cover interrupts at least one attacker's
 * line to the tank hull. Searches are throttled/cached by the caller.
 */
function findCoverGoal(
  w: World,
  t: Tank,
  target: Tank,
  range: [number, number],
  enemies: Point[],
): CoverGoal | null {
  const mid = (range[0] + range[1]) / 2;
  const threats = enemies.length ? enemies : [target];
  let best: CoverGoal | null = null;
  let bestScore = Infinity;
  for (const s of w.structures) {
    if (!s.grid.cells.some((c) => c) || dist2(t, s) > 55 || coverClaimed(w, t, s.id)) continue;
    for (const candidate of coverPoints(s)) {
      const fromAi = dist2(t, candidate);
      const fromTarget = dist2(target, candidate);
      if (fromAi > 45 || fromTarget < range[0] - 15 || fromTarget > range[1] + 15) continue;
      if (pointOccupied(w, candidate, s.id)) continue;
      if (!hasLos(w, [candidate.x, 1.2, candidate.z], [target.x, 0.45, target.z])) continue;
      if (!protectedFrom(w, candidate, target)) continue;
      const protectedCount = threats.filter((e) => protectedFrom(w, candidate, e)).length;
      const score = fromAi + Math.abs(fromTarget - mid) * 0.7 - protectedCount * 4;
      if (score < bestScore) {
        bestScore = score;
        best = { x: candidate.x, z: candidate.z, structureId: s.id };
      }
    }
  }
  return best;
}

function chooseAimY(w: World, brain: AiBrain, targetId: number): void {
  const K = AI_KNOBS[brain.kind];
  const chance = K.turretShotChance * (w.tanks.find((t) => t.id === targetId)?.human ? 0.5 : 1);
  brain.aimY = w.rng.next() < chance ? 1.2 : 0.45 + w.rng.next() * 0.12;
}

/** Long enough to cross a maze after the ping memory itself has faded. */
function searchWindow(w: World, t: Tank, p: Point): number {
  if (w.mapId !== 'maze') return 480;
  return Math.min(5000, Math.max(900, Math.ceil(dist2(t, p) * 24)));
}

function pylonAim(pylon: World['structures'][number]): { x: number; z: number; y: number } {
  const { x: sx, y: sy, z: sz } = pylon.grid.size;
  for (let y = 0; y < sy; y++) {
    for (let z = 0; z < sz; z++) {
      for (let x = 0; x < sx; x++) {
        if (!getCell(pylon.grid, x, y, z)) continue;
        return {
          x: pylon.x + (x - sx / 2 + 0.5) * BLOCK_SIZE,
          z: pylon.z + (z - sz / 2 + 0.5) * BLOCK_SIZE,
          y: (y + 0.5) * BLOCK_SIZE,
        };
      }
    }
  }
  return { x: pylon.x, z: pylon.z, y: 1.2 };
}

/** TDM's primary AI goal: take the enemy's current capture stage. If the
 * defending gate still stands, break its nearest pylon first. */
function tdmObjective(w: World, t: Tank): AiObjective | null {
  if (w.mode !== 'tdm' || t.team < 0 || t.team > 1) return null;
  const order = w.teamOrders.get(t.team);
  if (order?.order === 'follow') {
    const leader = w.tanks.find((x) => x.id === order.sourceId && x.alive);
    if (leader) {
      const lane = aiLane(t) * 1.4;
      const back = 9;
      return {
        x: clamp(leader.x - Math.sin(leader.heading) * back + Math.cos(leader.heading) * lane, -190, 190),
        z: clamp(leader.z - Math.cos(leader.heading) * back - Math.sin(leader.heading) * lane, -190, 190),
        holdRadius: 4,
        siegeId: null,
        aim: null,
      };
    }
  }
  if (order?.order === 'defend') {
    const own = w.bases.find((b) => b.team === t.team);
    const state = own ? w.captures.find((c) => c.baseTeam === own.team) : undefined;
    if (own && state && state.stage < own.stages.length) {
      const stage = own.stages[state.stage];
      return {
        x: stage.x,
        z: stage.z + aiLane(t) * 0.8,
        holdRadius: 5,
        siegeId: null,
        aim: null,
      };
    }
  }
  const enemy = w.bases.find((b) => b.team !== t.team);
  if (!enemy) return null;
  const state = w.captures.find((c) => c.baseTeam === enemy.team);
  if (!state || state.stage >= enemy.stages.length) return null;
  const stage = enemy.stages[state.stage];
  const gate = w.fences.find((f) => f.kind === 'gate' && f.passTeam === enemy.team);
  if (gate && fenceAlive(w, gate)) {
    const pylons = [gate.pylonA, gate.pylonB]
      .map((id) => w.structures.find((s) => s.id === id))
      .filter((s): s is World['structures'][number] => !!s && s.grid.cells.some(Boolean));
    if (pylons.length) {
      const pylon = pylons.sort((a, b) => dist2(t, a) - dist2(t, b))[0];
      const dx = -pylon.x;
      const dz = -pylon.z;
      const len = Math.hypot(dx, dz) || 1;
      const standoff = 12;
      return {
        x: pylon.x + (dx / len) * standoff,
        z: pylon.z + (dz / len) * standoff,
        holdRadius: 2.5,
        siegeId: pylon.id,
        aim: pylonAim(pylon),
      };
    }
  }
  const lane = aiLane(t) * 1.2;
  return {
    x: stage.x,
    z: stage.z + lane,
    holdRadius: Math.max(2.5, stage.radius * 0.6),
    siegeId: null,
    aim: null,
  };
}

function easeAim(brain: AiBrain, x: number, z: number, y: number, blend: number): void {
  brain.aim = {
    x: brain.aim ? brain.aim.x + (x - brain.aim.x) * blend : x,
    z: brain.aim ? brain.aim.z + (z - brain.aim.z) * blend : z,
    y,
  };
}

export function thinkBrain(w: World, brain: AiBrain, t: Tank): TankCommand {
  const cmd: TankCommand = { throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0, fire: false };
  if (w.tick < brain.nextThink) return execute(w, brain, t, cmd);
  brain.nextThink = w.tick + (w.hardMode
    ? Math.max(4, Math.round(AI_KNOBS[brain.kind].thinkTicks * 0.4))
    : AI_KNOBS[brain.kind].thinkTicks);

  // Stuck detection is measured over the whole perception interval, not every
  // tick. It only counts when the previous command actually asked for motion.
  const moved = dist2(t, { x: brain.lastX, z: brain.lastZ });
  brain.stuckTicks = brain.lastThrottle > 0.25 && moved < 0.2
    ? brain.stuckTicks + AI_KNOBS[brain.kind].thinkTicks
    : 0;
  brain.lastX = t.x;
  brain.lastZ = t.z;
  if (brain.stuckTicks > 180) {
    brain.stuckTicks = 0;
    const a = w.rng.next() * Math.PI * 2;
    let escape = {
      x: clamp(t.x + Math.sin(a) * 30, -190, 190),
      z: clamp(t.z + Math.cos(a) * 30, -190, 190),
    };
    for (let i = 0; i < 12 && (pointOccupied(w, escape, -1) || !pathClear(w, t, escape)); i++) {
      const aa = w.rng.next() * Math.PI * 2;
      escape = {
        x: clamp(t.x + Math.sin(aa) * 30, -190, 190),
        z: clamp(t.z + Math.cos(aa) * 30, -190, 190),
      };
    }
    if (brain.mode === 'engage') {
      // Keep engage mode so a stuck tank can still shoot while backing out.
      brain.avoidGoal = escape;
    } else {
      brain.mode = 'reposition';
      brain.reposition = escape;
    }
  }

  brain.objective = brain.kind === 'turret' ? null : tdmObjective(w, t);
  const coopWingman = w.mode === 'coop' && !t.human && t.team === 0 &&
    t.id === w.coopWingmanId;
  if (coopWingman) {
    const leader = w.tanks.find((x) => x.human && x.alive) ?? w.tanks.find((x) => x.human);
    if (leader) {
      const lane = aiLane(t) * 0.8;
      brain.objective = {
        x: clamp(leader.x - Math.sin(leader.heading) * 8 + Math.cos(leader.heading) * lane, -190, 190),
        z: clamp(leader.z - Math.cos(leader.heading) * 8 - Math.sin(leader.heading) * lane, -190, 190),
        holdRadius: 4,
        siegeId: null,
        aim: null,
      };
    }
  }

  // A dead target is cleared immediately; the loop repeats from patrol or
  // another known contact instead of staring at a wreck.
  const previous = w.tanks.find((x) => x.id === brain.targetId);
  if (brain.targetId !== null && (!previous || !previous.alive)) {
    brain.targetId = null;
    brain.aim = null;
    brain.mode = 'patrol';
    brain.patrolGoal = null;
    brain.investigateGoal = null;
    brain.searchCenter = null;
    brain.searchUntilTick = 0;
    brain.coverGoal = null;
    brain.coverStructureId = null;
    brain.orbitAngle = null;
    brain.fleeGoal = null;
    brain.shotsAtContact = 0;
  }

  const found = pickTarget(w, t, brain);
  if (!found) {
    // A fading ping must not erase the last-known route immediately. Keep
    // driving the investigate goal until its search window closes.
    if (brain.mode === 'investigate' && brain.investigateGoal && w.tick <= brain.searchUntilTick) {
      brain.targetId = null;
      brain.aim = null;
      brain.debug.los = false;
      brain.debug.intent = [brain.investigateGoal.x, 0.8, brain.investigateGoal.z];
      return execute(w, brain, t, cmd);
    }
    brain.targetId = null;
    brain.aim = null;
    brain.mode = 'patrol';
    brain.investigateGoal = null;
    brain.searchCenter = null;
    brain.searchUntilTick = 0;
    brain.coverGoal = null;
    brain.coverStructureId = null;
    brain.orbitAngle = null;
    brain.fleeGoal = null;
    if (!brain.patrolGoal || dist2(t, brain.patrolGoal) < 8) brain.patrolGoal = newPatrolGoal(w, t);
    brain.debug.intent = [brain.patrolGoal.x, 0.8, brain.patrolGoal.z];
    brain.debug.los = false;
    return execute(w, brain, t, cmd);
  }

  const switched = brain.targetId !== found.id;
  if (switched) {
    brain.lastTargetSwitchTick = w.tick;
    brain.shotsAtContact = 0;
    brain.coverGoal = null;
    brain.coverStructureId = null;
    brain.orbitAngle = null;
    brain.fleeGoal = null;
  }
  brain.targetId = found.id;
  const target = found.target;
  const contact = found.k;
  const visual = found.visual;
  brain.debug.los = visual;

  if (visual) {
    brain.mode = 'engage';
    brain.investigateGoal = null;
    brain.searchCenter = null;
    brain.searchUntilTick = 0;
    brain.reposition = null;
    if (switched || brain.shotsAtContact === 0 || brain.shotsAtContact % 8 === 0) {
      chooseAimY(w, brain, target.id);
    }
    // Lead visible motion imperfectly. This assumes the target keeps its
    // current heading for one shell flight time, so turning still beats it.
    // Hard mode uses the full intercept lead; the default intentionally
    // under-leads so a sharp turn can throw the shot.
    const flight = dist2(t, target) / SHELL_SPEED;
    const lead = flight * (w.hardMode ? 1 : brain.kind === 'super' ? 0.85 : 0.65);
    const aimX = target.x + Math.sin(target.heading) * target.speed * lead;
    const aimZ = target.z + Math.cos(target.heading) * target.speed * lead;
    easeAim(brain, aimX, aimZ, brain.aimY, brain.aim ? (w.hardMode ? 1 : 0.35) : 1);
    brain.debug.intent = [aimX, aimZ, brain.aimY];
    return execute(w, brain, t, cmd);
  }

  // Information without visual confirmation: investigate the last-known
  // position. Never fire from ping/gunfire/memory alone.
  brain.coverGoal = null;
  brain.coverStructureId = null;
  brain.orbitAngle = null;
  brain.fleeGoal = null;
  if (brain.mode !== 'investigate' && brain.mode !== 'reposition') {
    brain.mode = 'investigate';
    brain.searchCenter = { x: contact.x, z: contact.z };
    brain.searchUntilTick = w.tick + searchWindow(w, t, contact);
    brain.investigateGoal = { x: contact.x, z: contact.z };
    brain.reposition = null;
  } else {
    brain.searchCenter = { x: contact.x, z: contact.z };
    brain.searchUntilTick = Math.max(brain.searchUntilTick, w.tick + searchWindow(w, t, contact));
    if (!brain.investigateGoal || dist2(t, brain.investigateGoal) < 6) {
      brain.investigateGoal = newInvestigateGoal(w, brain.searchCenter);
    }
  }
  if (w.tick > brain.searchUntilTick) {
    brain.mode = 'patrol';
    brain.targetId = null;
    brain.aim = null;
    brain.investigateGoal = null;
    brain.searchCenter = null;
    brain.patrolGoal = newPatrolGoal(w, t);
    brain.debug.intent = [brain.patrolGoal.x, 0.8, brain.patrolGoal.z];
    return execute(w, brain, t, cmd);
  }
  easeAim(brain, brain.investigateGoal.x, brain.investigateGoal.z, 0.8, brain.aim ? 0.25 : 1);
  brain.debug.intent = [brain.investigateGoal.x, 0.8, brain.investigateGoal.z];
  return execute(w, brain, t, cmd);
}

function observedAttackerPoints(w: World, t: Tank): Point[] {
  const known = w.awareness.get(t.id);
  if (!known) return [];
  return recentAttackers(w, t.id)
    .map((id) => known.get(id))
    .filter((k): k is Known => !!k)
    .map((k) => ({ x: k.x, z: k.z }));
}

function hardMissileThreat(w: World, t: Tank): World['missiles'][number] | null {
  if (!w.hardMode) return null;
  const muzzleY = t.turretPivot.y + BLOCK_SIZE;
  let best: World['missiles'][number] | null = null;
  let bestTti = Infinity;
  for (const m of w.missiles) {
    if (!m.alive || m.targetKind !== 'tank' || m.targetId !== t.id) continue;
    const d = Math.hypot(m.pos[0] - t.x, m.pos[1] - muzzleY, m.pos[2] - t.z);
    if (d > 95) continue;
    const tti = d / Math.max(8, m.speed);
    if (tti > 3.2 || tti >= bestTti) continue;
    best = m;
    bestTti = tti;
  }
  return best;
}

/** Iterative shell-intercept point for a missile's current velocity. */
function missileInterceptPoint(t: Tank, m: World['missiles'][number]): { x: number; y: number; z: number } {
  const muzzleY = t.turretPivot.y + BLOCK_SIZE;
  let px = m.pos[0];
  let py = m.pos[1];
  let pz = m.pos[2];
  for (let i = 0; i < 3; i++) {
    const flight = Math.hypot(px - t.x, py - muzzleY, pz - t.z) / SHELL_SPEED;
    px = m.pos[0] + m.dir[0] * m.speed * flight;
    py = m.pos[1] + m.dir[1] * m.speed * flight;
    pz = m.pos[2] + m.dir[2] * m.speed * flight;
  }
  return { x: px, y: py, z: pz };
}

function execute(w: World, brain: AiBrain, t: Tank, cmd: TankCommand): TankCommand {
  const out = executeInner(w, brain, t, cmd);
  brain.lastThrottle = out.throttle;
  return out;
}

function executeInner(w: World, brain: AiBrain, t: Tank, cmd: TankCommand): TankCommand {
  const K = AI_KNOBS[brain.kind];
  brain.debug.leash = false;
  const target = w.tanks.find((x) => x.id === brain.targetId);
  if (brain.mode === 'engage' && (!target || !target.alive)) {
    brain.mode = 'patrol';
    brain.targetId = null;
    brain.aim = null;
    brain.patrolGoal = null;
  }
  const siegeAim = brain.objective && brain.objective.siegeId !== null ? brain.objective.aim : null;
  const siege = brain.mode === 'patrol' && !!brain.objective && brain.objective.siegeId !== null;

  const turretDead = countType(t.turret, 'gun') === 0;
  const attackers = observedAttackerPoints(w, t);
  const outnumbered = attackers.length > 1;
  const threat = w.threats.get(t.id);
  const underFire = threat !== undefined && w.tick - threat.tick < 90;
  brain.debug.outnumbered = outnumbered;
  brain.debug.evading = underFire;
  let goal: Point | null = null;
  let throttle = 0;

  // Squad orders persist through contact. "Follow me" and "defend" leash the
  // hull back toward its commander/base even while the turret keeps firing;
  // the capture order still uses normal tactical combat until the fight ends.
  const coopFollow = w.mode === 'coop' && !t.human && t.team === 0 &&
    t.id === w.coopWingmanId;
  const order = w.mode === 'tdm' ? w.teamOrders.get(t.team)?.order : undefined;
  const leash = coopFollow
    ? brain.objective
    : (order === 'follow' || order === 'defend') && brain.mode === 'engage'
      ? brain.objective
      : null;
  const leashActive = !!leash &&
    dist2(t, leash) > (coopFollow ? 10 : order === 'follow' ? 20 : 18);
  brain.debug.leash = leashActive;

  if (turretDead) {
    // doomed tank charges its last known target/contact instead of wandering
    goal = brain.aim ?? brain.investigateGoal ?? brain.patrolGoal;
    throttle = 1;
  } else if (brain.avoidGoal) {
    goal = brain.avoidGoal;
    throttle = 0.8;
    if (dist2(t, goal) < 3) brain.avoidGoal = null;
  } else if (leashActive && leash) {
    brain.fleeGoal = null;
    brain.coverGoal = null;
    brain.coverStructureId = null;
    goal = leash;
    throttle = 0.95;
  } else if (outnumbered) {
    // Reverse out of pressure instead of turning the weak rear toward the
    // attackers. The turret keeps working while the hull backs away.
    brain.fleeGoal = null;
    goal = null;
    cmd.throttle = -0.8;
    if (target) {
      const face = wrap(angTo(t, target) - t.heading);
      cmd.turn = Math.abs(face) > 1.2 ? clamp(face * 0.8, -0.35, 0.35) : 0;
    }
    brain.coverGoal = null;
    brain.coverStructureId = null;
  } else if (brain.mode === 'patrol' && brain.objective) {
    brain.fleeGoal = null;
    const d = dist2(t, brain.objective);
    goal = d <= brain.objective.holdRadius ? null : brain.objective;
    throttle = 0.7;
    if (brain.objective.siegeId !== null && brain.objective.aim) {
      brain.aim = brain.objective.aim;
      brain.aimY = brain.objective.aim.y;
    }
  } else if (brain.mode === 'patrol') {
    brain.fleeGoal = null;
    if (!brain.patrolGoal || dist2(t, brain.patrolGoal) < 8) brain.patrolGoal = newPatrolGoal(w, t);
    goal = brain.patrolGoal;
    throttle = 0.85;
  } else if (brain.mode === 'investigate') {
    brain.fleeGoal = null;
    goal = brain.investigateGoal;
    throttle = 0.95;
  } else if (brain.mode === 'reposition') {
    brain.fleeGoal = null;
    goal = brain.reposition;
    throttle = 0.75;
    if (goal && dist2(t, goal) < 6) {
      brain.reposition = null;
      brain.mode = brain.targetId ? 'investigate' : 'patrol';
    }
  } else if (brain.mode === 'engage' && target) {
    brain.fleeGoal = null;
    const d = dist2(t, target);

    // Tactical combat: use cover, close or open the range, or orbit. The
    // capture objective only takes over again after the fight is resolved.
    const coverGone =
      brain.coverStructureId !== null &&
      !w.structures.some((s) => s.id === brain.coverStructureId && s.grid.cells.some((c) => c));
    if (coverGone || w.tick >= brain.nextCoverSeekTick) {
      const cover = findCoverGoal(w, t, target, K.range, attackers);
      brain.coverGoal = cover ? { x: cover.x, z: cover.z } : null;
      brain.coverStructureId = cover?.structureId ?? null;
      brain.nextCoverSeekTick = w.tick + (underFire ? 45 : 90);
    }

    if (underFire && d < K.range[1] + 20 &&
        (!brain.coverGoal || dist2(t, brain.coverGoal) > 18)) {
      // With no nearby cover, back straight out of the firing line; never turn
      // the rear toward the shooter just to retreat. If cover is close, use it.
      goal = null;
      cmd.throttle = -0.8;
      cmd.turn = 0;
    } else if (d < K.range[0]) {
      // too close: restore the band by reversing, nose still on the target
      brain.coverGoal = null;
      goal = null;
      cmd.throttle = -0.65;
      cmd.turn = 0;
    } else if (brain.coverGoal && dist2(t, brain.coverGoal) < 3) {
      goal = brain.coverGoal;
      throttle = 0;
    } else if (brain.coverGoal) {
      goal = brain.coverGoal;
      throttle = 0.55;
    } else if (d > K.range[1]) {
      // close distance to tighten the shot
      brain.coverGoal = null;
      goal = target;
      throttle = 0.95;
    } else if (brain.coverGoal) {
      // fire from beside cover, with LOS already verified by the search
      goal = brain.coverGoal;
      throttle = 0.45;
    } else {
      // no cover nearby: smooth circle at the preferred range
      if (brain.orbitAngle === null) brain.orbitAngle = angTo(target, t);
      if (w.tick >= brain.nextOrbitTick) {
        brain.orbitAngle += brain.orbitDirection * 0.16;
        brain.nextOrbitTick = w.tick + 30;
      }
      const radius = (K.range[0] + K.range[1]) / 2;
      goal = {
        x: clamp(target.x + Math.sin(brain.orbitAngle) * radius, -190, 190),
        z: clamp(target.z + Math.cos(brain.orbitAngle) * radius, -190, 190),
      };
      throttle = underFire ? 0.5 : 0.35;
    }
  }

  if (goal) {
    followPath(w, t, brain, goal, throttle, cmd);
  }

  if (turretDead) return cmd;

  if (w.hardMode && t.pointDefense !== true) {
    const threat = hardMissileThreat(w, t);
    if (threat) {
      // Stop the hull so the turret can settle on the intercept solution.
      cmd.throttle = 0;
      cmd.turn = 0;
      const aim = missileInterceptPoint(t, threat);
      const wantYaw = wrap(angTo(t, aim) - t.heading);
      const dYaw = wrap(wantYaw - t.turretYaw);
      cmd.turretYaw = Math.abs(dYaw) < 0.004 ? 0 : clamp(dYaw * 3, -1, 1);
      const d = Math.hypot(aim.x - t.x, aim.z - t.z);
      const muzzleY = t.turretPivot.y + BLOCK_SIZE;
      const wantPitch = Math.atan2(aim.y - muzzleY, d);
      const pitchErr = wantPitch - t.gunPitch;
      cmd.gunPitch = clamp(pitchErr * 3, -1, 1);
      brain.debug.intent = [aim.x, aim.y, aim.z];
      brain.debug.los = true;
      if (Math.abs(dYaw) < 0.012 && Math.abs(pitchErr) < 0.005 && t.cooldown === 0) {
        cmd.fire = true;
      }
      return cmd;
    }
  }

  if (brain.mode === 'patrol') {
    // slow scan while moving; deterministic, no target required
    cmd.turretYaw = Math.sin(w.tick * 0.01 + t.id) * 0.35;
    if (!siege) return cmd;
  }

  if (brain.aim) {
    const wantYaw = wrap(angTo(t, brain.aim) - t.heading);
    const dYaw = wrap(wantYaw - t.turretYaw);
    cmd.turretYaw = Math.abs(dYaw) < (w.hardMode ? 0.004 : 0.015) ? 0 : clamp(dYaw * 3, -1, 1);
    const d = Math.hypot(brain.aim.x - t.x, brain.aim.z - t.z);
    const muzzleY = t.turretPivot.y + BLOCK_SIZE;
    const wantPitch = Math.atan2(brain.aim.y - muzzleY, d);
    const pitchErr = wantPitch - t.gunPitch;
    cmd.gunPitch = clamp(pitchErr * 3, -1, 1);

    // Fire ONLY with current visual confirmation, alignment, range and cooldown.
    // Base turrets are deliberately short-ranged (50 m); mobile AI can still
    // take a slightly longer speculative shot. Recheck LOS at the shot itself:
    // the think-tick flag can be up to 24 ticks stale, long enough for a target
    // to slip behind cover after the AI last saw it.
    const fireRange = K.range[1] + (brain.kind === 'turret' ? 0 : 40);
    const freshLos = !!target && brain.debug.los &&
      hasLos(w, [t.x, 1.2, t.z], [target.x, 1.2, target.z]);
    let siegeVisible = false;
    if (siege && siegeAim) {
      const dx = t.x - siegeAim.x;
      const dz = t.z - siegeAim.z;
      const len = Math.hypot(dx, dz) || 1;
      const front: V3 = [
        siegeAim.x + (dx / len) * 1.2,
        siegeAim.y,
        siegeAim.z + (dz / len) * 1.2,
      ];
      siegeVisible = hasLos(w, [t.x, 1.2, t.z], front);
    }
    const aligned = w.hardMode
      ? Math.abs(dYaw) < 0.012 && Math.abs(pitchErr) < 0.005
      : Math.abs(dYaw) < 0.1;
    if ((freshLos || siegeVisible) && aligned && d < fireRange && t.cooldown === 0) {
      const widening = 1 + d / 100 + (target ? target.speed * Math.abs(Math.sin(target.heading - angTo(t, target))) / 10 : 0);
      const ranging = brain.shotsAtContact === 0 ? 2 : 1;
      // A stationary gate pylon is a deliberate siege target, not a snapshot.
      // Showcase/demo worlds are not playing against a human, so they fire
      // with no deliberate aim cone.
      const outage = w.scanOutages.find((o) =>
        o.untilTick > w.tick && Math.hypot(t.x - o.x, t.z - o.z) < o.radius);
      const interference = (outage ? 0.12 : 0) + (w.stormUntil > w.tick ? 0.2 : 0);
      const err = w.hardMode
        ? interference
        : (siege ? K.err * 0.2 : K.err * widening * ranging) + interference;
      brain.debug.err = err;
      if (err > 0) t.turretYaw += (w.rng.next() - 0.5) * 2 * err;
      cmd.fire = true;
      brain.shotsAtContact++;
      brain.lastShotTick = w.tick;
    }
  }
  return cmd;
}
