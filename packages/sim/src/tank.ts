/**
 * Tanks: hand-authored block layouts + fixed-tick kinematics (PLAN §5, §7).
 * The turret is an independently rotating sub-grid; the camera rides it.
 * Forward is local +Z; heading/turretYaw are positive-left (CCW from above).
 */
import {
  BLOCK_MASS,
  BLOCK_SIZE,
  countBlocks,
  countType,
  parseLayout,
  type BlockGrid,
} from './grid';
import {
  driveAccelMul,
  driveSpeedMul,
  driveTurnMul,
  systemsMax,
  tankEffectiveness,
  weaponSlewMul,
  type TankEffectiveness,
  type TankSystemsMax,
} from './systems';
import type { V3 } from './raycast';

export type AiOrder = 'follow' | 'capture' | 'defend';

export interface TankCommand {
  throttle: number; // [-1, 1]
  turn: number; // [-1, 1] hull yaw rate
  turretYaw: number; // [-1, 1] turret slew rate
  gunPitch: number; // [-1, 1] elevation rate
  fire: boolean;
  /** True only on the tick/frame the fire button was newly pressed. */
  firePressed?: boolean;
  /** Grounded ability deploy input (held). */
  deploy?: boolean;
  /** True only on the tick/frame deploy was newly pressed. */
  deployPressed?: boolean;
  /** One-shot player request to arm self-destruct when immobilised. */
  selfDestruct?: boolean;
  /** One-shot kill-streak reward request from the player. */
  powerup?: import('./powerups').PowerupId;
  /** Artillery targeting: absolute world point under the tactical cursor. */
  artilleryAim?: { x: number; z: number };
  /** One-shot confirm of the artillery salvo. */
  artilleryFire?: boolean;
  /** One-shot cancel that forfeits the called bombardment. */
  artilleryCancel?: boolean;
  /** One-shot order to this player's AI teammates in TDM. */
  aiOrder?: AiOrder;
  /** Client-predicted turret direction at fire time (host-authoritative use). */
  aimDir?: V3;
}

export const neutralCommand = (): TankCommand => ({
  throttle: 0,
  turn: 0,
  turretYaw: 0,
  gunPitch: 0,
  fire: false,
  firePressed: false,
  deploy: false,
  deployPressed: false,
});

export interface TankStats {
  mass: number;
  topSpeed: number; // m/s
  accel: number; // m/s^2
  turnRate: number; // rad/s
  turretSlew: number; // rad/s
  fireRateMul: number; // reload multiplier; <1 = faster firing
  damageTakenMul: number; // incoming damage multiplier; <1 = tougher
}

export interface Tank {
  id: number;
  /** TDM team: 0 = green/allies, 1 = red/enemies. FFA leaves the player 0 and AI 1. */
  team: number;
  hull: BlockGrid;
  turret: BlockGrid;
  /** Undamaged copies used by the TDM repair pad to rebuild destroyed cells. */
  hullBlueprint: BlockGrid;
  turretBlueprint: BlockGrid;
  x: number;
  z: number;
  heading: number;
  speed: number;
  turretYaw: number; // relative to hull
  gunPitch: number; // radians, + = up
  stats: TankStats;
  /** Undamaged subsystem HP, used to turn current HP into effectiveness. */
  maxHp: TankSystemsMax;
  /** Cached live effectiveness; invalidated whenever a block takes damage. */
  systems?: TankEffectiveness;
  /** True for static base defenses (turrets) that are not director team members. */
  stationary?: boolean;
  /** Base-defense guards stay dormant until their capture stage is reached. */
  dormant?: boolean;
  /** Warning window after waking; the guard flashes and cannot fire until then. */
  warmupUntil?: number;
  defenseStage?: number;
  defenseBaseTeam?: number;
  /** Turret mount point in hull-local metres. */
  turretPivot: { x: number; y: number; z: number };
  alive: boolean;
  cooldown: number; // s until next shot
  spawnTick: number; // for spawn grace
  selfDestructTick: number | null; // armed when all gun blocks are gone
  /** Attacker who destroyed the turret and forced the self-destruct. */
  selfDestructBy?: number | null;
  /** Supertanks (AI or the player's reward) carry missile point defense. */
  pointDefense?: boolean;
  /** True when a human player controls this tank (local or remote). */
  human?: boolean;
  /** Base chassis variant; human supertank rewards keep `human` true. */
  variant?: 'player' | 'slow' | 'super';
}

/**
 * Light A3 — Low Wedge (rework 2026-12-04). Same compact 11×3×10 silhouette,
 * but the two core cells are buried in the lower hull on a diagonal and
 * roofed by deck armour. The old deck-mounted core pair could be destroyed by
 * a single flat shot through the front.
 */
export const PLAYER_HULL_LAYERS: string[][] = [
  // y = 0: track pods only — open space under the hull
  Array(10).fill('TT.......TT'),
  // y = 1: lower hull, rear engine, buried diagonal core pair
  [
    'TTHHEEEHHTT', 'TTHHHHHHHHT', 'TTHHHHHHHHT', 'TTHHHCHHHHT', 'TTHHHHCHHHT',
    'TTHHHHHHHHT', 'TTHHHHHHHHT', 'TTHHHHHHHHT', 'TT.HHHHH.TT', 'TT..HHH..TT',
  ],
  // y = 2: raised deck, twin rear exhausts, roof armour over both core cells
  [
    '....E.E....', '.TTEEEEETT.', '.TTHHHHHTT.', '.TTHHHHHTT.', '.TTHHHHHTT.',
    '.TTHHHHHTT.', '.TT.HHH.TT.', '.TT..H..TT.', '...........', '...........',
  ],
];

/** Light A2 turret: compact angular basket, mantlet, and long barrel. */
export const PLAYER_TURRET_LAYERS: string[][] = [
  ['.HHH.', 'HHHHH', 'HHGHH', '.GGG.', '.GGG.', '.GGG.'],
  ['.....', '.HHH.', '.HHH.', '..G..', '..G..', '..G..'],
];

export const GUN_PITCH_MIN = -0.09; // ~ -5°
export const GUN_PITCH_MAX = 1.05; // ~ +60° (anti-air: the bomber must be shootable)
const GUN_PITCH_RATE = 1.4; // rad/s

const clamp = (v: number, lo: number, hi: number): number =>
  v < lo ? lo : v > hi ? hi : v;

/** Layout = stats (PLAN §5.1): mass → speed/accel, tread count → turn rate. */
export function computeStats(hull: BlockGrid, turret: BlockGrid): TankStats {
  let mass = 0;
  for (const g of [hull, turret]) {
    for (const c of g.cells) if (c) mass += BLOCK_MASS[c.type];
  }
  const topSpeed = 90 / Math.sqrt(mass);
  const treads = countType(hull, 'tread');
  return {
    mass,
    topSpeed,
    accel: topSpeed / 2.5,
    turnRate: 1.8 * clamp(treads / 72, 0.5, 1.5),
    turretSlew: 2.2,
    fireRateMul: 1,
    damageTakenMul: 1,
  };
}

export function createTank(
  id: number,
  x: number,
  z: number,
  heading: number,
  team = 0,
  human = id === 0,
): Tank {
  const hull = parseLayout(PLAYER_HULL_LAYERS);
  const turret = parseLayout(PLAYER_TURRET_LAYERS);
  return {
    id,
    team,
    hull,
    turret,
    hullBlueprint: parseLayout(PLAYER_HULL_LAYERS),
    turretBlueprint: parseLayout(PLAYER_TURRET_LAYERS),
    x,
    z,
    heading,
    speed: 0,
    turretYaw: 0,
    gunPitch: 0,
    stats: computeStats(hull, turret),
    maxHp: systemsMax(hull, turret),
    turretPivot: { x: 0, y: hull.size.y * BLOCK_SIZE, z: 0.3 },
    alive: true,
    cooldown: 0,
    spawnTick: 0,
    selfDestructTick: null,
    selfDestructBy: null,
    pointDefense: false,
    human,
    variant: 'player',
  };
}

/** Light tanks use the chosen Light A3 silhouette with slower tuning. */
const SLOW_HULL: string[][] = PLAYER_HULL_LAYERS;
const SLOW_TURRET: string[][] = PLAYER_TURRET_LAYERS;

/** Super C2 — Siege Wedge (chosen 2026-11-26): 13×3×14 heavy hull. */
const SUPER_HULL: string[][] = [
  Array(14).fill('TT.........TT'),
  [
    'TTHHEEEEEHHTT', 'TTHHHHHHHHHTT', 'TTHHHHHHHHHTT', 'TTHHHHHHHHHTT', 'TTHHHHHHHHHTT',
    'TTHHHHHHHHHTT', 'TTHHHHHHHHHTT', 'TTHHHHHHHHHTT', 'TTHHHHHHHHHTT', 'TTHHHHHHHHHTT',
    'TTHHHHHHHHHTT', 'TT.HHHHHHH.TT', 'TT..HHHHH..TT', 'TT...HHH...TT',
  ],
  [
    '.............', '.TTHHHHHHHTT.', '.TTHHHHHHHTT.', '.TTHHHHHHHTT.', '.TTHHHHHHHTT.',
    '.TTHHHCHHHTT.', '.TTHHHCHHHTT.', '.TTHHHHHHHTT.', '.TTHHHHHHHTT.', '.TTHHHHHHHTT.',
    '.TT.HHHHH.TT.', '.TT..HHH..TT.', '.TT...H...TT.', '.............',
  ],
];

const SUPER_TURRET: string[][] = [
  ['.HHHH.', 'HHHHHH', 'HHGGHH', '.HGGH.', '.GGGG.', '.GGGG.', '.GGGG.', '.GGGG.', '.GGGG.'],
  ['......', '.HHHH.', '.HGGH.', '..GG..', '..GG..', '..GG..', '..GG..', '..GG..', '..GG..'],
];

export function createEnemyTank(
  id: number,
  kind: 'slow' | 'super',
  x: number,
  z: number,
  heading: number,
  team = 1,
  human = false,
): Tank {
  const hullLayout = kind === 'slow' ? SLOW_HULL : SUPER_HULL;
  const turretLayout = kind === 'slow' ? SLOW_TURRET : SUPER_TURRET;
  const hull = parseLayout(hullLayout);
  const turret = parseLayout(turretLayout);
  const stats = computeStats(hull, turret);
  const isSuper = kind === 'super';
  const mul = isSuper ? 1.8 : 1;
  stats.topSpeed *= mul;
  stats.accel = stats.topSpeed / (isSuper ? 1.8 : 2.5);
  stats.turretSlew = isSuper ? 2.8 : 1.4;
  if (isSuper) {
    // The reward should be unmistakable: quicker hull, faster reload, and a
    // much thicker armour multiplier on top of the bigger siege-wedge hull.
    stats.turnRate *= 1.12;
    stats.fireRateMul = 0.5;
    stats.damageTakenMul = 0.5;
  }
  return {
    id,
    team,
    hull,
    turret,
    hullBlueprint: parseLayout(hullLayout),
    turretBlueprint: parseLayout(turretLayout),
    x,
    z,
    heading,
    speed: 0,
    turretYaw: 0,
    gunPitch: 0,
    stats,
    maxHp: systemsMax(hull, turret),
    turretPivot: { x: 0, y: hull.size.y * BLOCK_SIZE, z: 0.3 },
    alive: true,
    cooldown: 0,
    spawnTick: 0,
    selfDestructTick: null,
    selfDestructBy: null,
    pointDefense: isSuper,
    human,
    variant: kind,
  };
}

// --- frame transforms (grid-local metres <-> world) -------------------------
// hull local: x/z centred, y from 0. heading positive-left, forward +Z.

export function hullToWorld(t: Tank, l: V3): V3 {
  const c = Math.cos(t.heading);
  const s = Math.sin(t.heading);
  return [t.x + l[0] * c + l[2] * s, l[1], t.z - l[0] * s + l[2] * c];
}

export function worldToHull(t: Tank, p: V3): V3 {
  const c = Math.cos(t.heading);
  const s = Math.sin(t.heading);
  const dx = p[0] - t.x;
  const dz = p[2] - t.z;
  return [dx * c - dz * s, p[1], dx * s + dz * c];
}

/** turret local -> world: Rx(-pitch), Ry(turretYaw), +pivot, Ry(heading), +pos */
export function turretToWorld(t: Tank, l: V3): V3 {
  const cp = Math.cos(t.gunPitch);
  const sp = Math.sin(t.gunPitch);
  const y1 = l[1] * cp + l[2] * sp;
  const z1 = -l[1] * sp + l[2] * cp;
  const cy = Math.cos(t.turretYaw);
  const sy = Math.sin(t.turretYaw);
  const x2 = l[0] * cy + z1 * sy;
  const z2 = -l[0] * sy + z1 * cy;
  return hullToWorld(t, [x2 + t.turretPivot.x, y1 + t.turretPivot.y, z2 + t.turretPivot.z]);
}

export function worldToTurret(t: Tank, p: V3): V3 {
  const h = worldToHull(t, p);
  const lx = h[0] - t.turretPivot.x;
  const ly = h[1] - t.turretPivot.y;
  const lz = h[2] - t.turretPivot.z;
  const cy = Math.cos(t.turretYaw);
  const sy = Math.sin(t.turretYaw);
  const x1 = lx * cy - lz * sy;
  const z1 = lx * sy + lz * cy;
  const cp = Math.cos(t.gunPitch);
  const sp = Math.sin(t.gunPitch);
  return [x1, ly * cp - z1 * sp, ly * sp + z1 * cp];
}

/** World-space gun axis (matches the rigid camera mount). */
export function turretForward(t: Tank): V3 {
  const yaw = t.heading + t.turretYaw;
  const cp = Math.cos(t.gunPitch);
  return [cp * Math.sin(yaw), Math.sin(t.gunPitch), cp * Math.cos(yaw)];
}

/** One fixed tick of tank kinematics. Pure data in, pure data out. */
export function stepTank(
  t: Tank,
  cmd: TankCommand,
  dt: number,
  arenaHalf: number,
): void {
  const eff = tankEffectiveness(t);
  const target = clamp(cmd.throttle, -1, 1) * t.stats.topSpeed * driveSpeedMul(eff.drive);
  const maxDv = t.stats.accel * driveAccelMul(eff.drive) * dt;
  t.speed += clamp(target - t.speed, -maxDv, maxDv);

  t.heading += clamp(cmd.turn, -1, 1) * t.stats.turnRate * driveTurnMul(eff.drive) * dt;
  t.x += Math.sin(t.heading) * t.speed * dt;
  t.z += Math.cos(t.heading) * t.speed * dt;

  // arena bounds
  const lim = arenaHalf - 1.5;
  t.x = clamp(t.x, -lim, lim);
  t.z = clamp(t.z, -lim, lim);

  t.turretYaw += clamp(cmd.turretYaw, -1, 1) * t.stats.turretSlew * weaponSlewMul(eff.weapon) * dt;
  t.gunPitch = clamp(
    t.gunPitch + clamp(cmd.gunPitch, -1, 1) * GUN_PITCH_RATE * dt,
    GUN_PITCH_MIN,
    GUN_PITCH_MAX,
  );
  // cmd.fire is captured but inert until M3.
}

/** Static base turret: a wide fortified emplacement with a long gun barrel. */
const BASE_TURRET_HULL: string[][] = [
  ['.HHH.', 'HHHHH', 'HHCHH', 'HHHHH', '.HHH.'],
  ['HHHHH', 'HHHHH', 'HHHHH', 'HHHHH', 'HHHHH'],
  ['.HHH.', 'HHHHH', 'HHHHH', 'HHHHH', '.HHH.'],
];
const BASE_TURRET_GUN: string[][] = [
  [
    '..G..', '.GGG.', 'GGGGG', '.GGG.', '..G..',
    '..G..', '..G..', '..G..', '..G..',
  ],
  [
    '.....', '..G..', '..G..', '..G..', '..G..',
    '..G..', '..G..', '..G..', '.....',
  ],
];

export function createBaseTurret(id: number, team: number, x: number, z: number, heading: number): Tank {
  const hull = parseLayout(BASE_TURRET_HULL);
  const turret = parseLayout(BASE_TURRET_GUN);
  return {
    id,
    team,
    hull,
    turret,
    hullBlueprint: parseLayout(BASE_TURRET_HULL),
    turretBlueprint: parseLayout(BASE_TURRET_GUN),
    x,
    z,
    heading,
    speed: 0,
    turretYaw: 0,
    gunPitch: 0,
    stats: {
      mass: 1, topSpeed: 0, accel: 0, turnRate: 0, turretSlew: 1.6,
      fireRateMul: 1, damageTakenMul: 1,
    },
    maxHp: systemsMax(hull, turret),
    turretPivot: { x: 0, y: hull.size.y * BLOCK_SIZE, z: 0 },
    alive: true,
    cooldown: 0,
    spawnTick: -1000,
    selfDestructTick: null,
    selfDestructBy: null,
    stationary: true,
  };
}

export { countBlocks };