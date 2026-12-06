import { createRng, type Rng } from './rng';
import { BLOCK_SIZE, BLOCK_HP, countType, getCell, setCell, type BlockGrid, type BlockType } from './grid';
import {
  createTank,
  createEnemyTank,
  createBaseTurret,
  hullToWorld,
  neutralCommand,
  stepTank,
  turretForward,
  turretToWorld,
  worldToHull,
  worldToTurret,
  type Tank,
  type TankCommand,
  type AiOrder,
} from './tank';
import { anchorCells, detachDisconnected, makeStructure, radarDishActive, type Structure } from './structure';
import { raycastGrid, type V3 } from './raycast';
import {
  ARTILLERY_BLAST_RADIUS,
  ARTILLERY_SALVO,
  ARTILLERY_SPREAD,
  ARTILLERY_STAGGER_TICKS,
  ARTILLERY_TELEGRAPH_TICKS,
  CHUNK_SETTLE_TICKS,
  CHUNK_CELL_CAP,
  EXPLOSION_DAMAGE,
  EXPLOSION_RADIUS,
  LAVA_DAMAGE,
  LAVA_DAMAGE_BLOCKS,
  PEN_COST,
  RUBBLE_CAP,
  SHELL_BUDGET,
  SHELL_COOLDOWN,
  SHELL_SPEED,
  SPLASH_DAMAGE,
  SELF_DESTRUCT_TICKS,
  SELF_DESTRUCT_RADIUS,
  SELF_DESTRUCT_DAMAGE,
  respawnDelayTicks,
  type Shell,
  type SimEvent,
  type Blast,
} from './combat';
import { hasLos, recordIncomingFire, stepAwareness, targetable, type Known } from './awareness';
import { FFA_SPAWNS, baseSpawnPoint, ffaSpawnPoint } from './spawn';
import { thinkBrain, createBrain, AI_KNOBS, type AiBrain } from './ai';
import { tankEffectiveness, weaponReloadMul } from './systems';
import { BOMBER_PERIOD, SCORE_VALUES, spawnMissile, stepDirector, type Bomber, type DefenseShot, type Missile, type Telegraph } from './director';
import { createVolcano, stepVolcano, type LavaPool, type Volcano } from './volcano';
import {
  emptyPowerups,
  POWERUP_THRESHOLDS,
  type PowerupId,
  type PowerupTokens,
} from './powerups';
import {
  createAbilityRuntime,
  CALTROPS_COOLDOWN_TICKS,
  CALTROPS_DAMAGE,
  CALTROPS_DAMAGE_BLOCKS,
  CALTROPS_LIFE_TICKS,
  CALTROPS_RADIUS,
  CALTROPS_SLOW,
  SCANNER_COOLDOWN_TICKS,
  SCANNER_LIFE_TICKS,
  SHIELD_COOLDOWN_TICKS,
  SHIELD_DISTANCE,
  SHIELD_HEIGHT,
  SHIELD_HITS,
  SHIELD_LIFE_TICKS,
  SHIELD_WIDTH,
  MINE_ARM_TICKS,
  MINE_BLAST_DAMAGE,
  MINE_BLAST_RADIUS,
  MINE_COOLDOWN_TICKS,
  MINE_LIFE_TICKS,
  MINE_TRIGGER_RADIUS,
  abilityUsesCharges,
  type AbilityId,
  type AbilityRuntime,
  type CaltropField,
  type Mine,
} from './abilities';
import { fenceAlive, fenceHitT, fencePush, type Fence } from './fence';
import { MAPS, type HazardKind, type MapId, type MapSpawn, type SkyProfile } from './maps';
import { stepSky } from './sky';
import { MATCH_TICKS } from './combat';
import { normaliseRules, encodeRules, type MatchRules } from './rules';

export interface RubbleCell {
  x: number;
  z: number;
  type: BlockType;
  born: number;
}

export interface Chunk {
  id: number;
  pos: V3;
  vel: V3;
  angle: number;
  spin: number;
  settleTick: number;
  cells: { off: V3; type: BlockType }[];
}

export interface BaseZone {
  team: number;
  /** Front-stage capture circle, kept for HUD/base compatibility. */
  x: number;
  z: number;
  radius: number;
  /** Front to final capture stages, attacked in order. */
  stages: CaptureStage[];
  /** Spawn pad, behind the final stage and outside every capture circle. */
  spawnX: number;
  spawnZ: number;
  repairX: number;
  repairZ: number;
  repairRadius: number;
}

export interface CaptureStage {
  x: number;
  z: number;
  radius: number;
  turrets: number;
  drones: number;
}

export interface CaptureState {
  baseTeam: number;
  /** Index of the next stage that must be captured. */
  stage: number;
  /** Enemy capture progress for the current stage, 0..1. */
  progress: number;
  attackers: number;
  defenders: number;
}

export interface Drone {
  id: number;
  team: number;
  baseTeam: number;
  stage: number;
  x: number;
  y: number;
  z: number;
  dirX: number;
  dirZ: number;
  hp: number;
  alive: boolean;
  active: boolean;
  cooldown: number;
  angle: number;
  orbitDir: number;
  targetId: number | null;
}

export interface DroneShot {
  id: number;
  droneId: number;
  team: number;
  pos: V3;
  dir: V3;
  speed: number;
  life: number;
}

const WEST_STAGES: CaptureStage[] = [
  { x: -140, z: 0, radius: 8, turrets: 2, drones: 0 },
  { x: -160, z: 0, radius: 8, turrets: 4, drones: 2 },
  { x: -184, z: -18, radius: 8, turrets: 4, drones: 4 },
];
const EAST_STAGES: CaptureStage[] = WEST_STAGES.map((s) => ({ ...s, x: -s.x }));

export const TDM_BASES: BaseZone[] = [
  {
    team: 0, x: WEST_STAGES[0].x, z: 0, radius: WEST_STAGES[0].radius,
    stages: WEST_STAGES,
    spawnX: -186, spawnZ: 20, repairX: -186, repairZ: 28, repairRadius: 3.5,
  },
  {
    team: 1, x: EAST_STAGES[0].x, z: 0, radius: EAST_STAGES[0].radius,
    stages: EAST_STAGES,
    spawnX: 186, spawnZ: 20, repairX: 186, repairZ: 28, repairRadius: 3.5,
  },
];

/** Per-human state that must survive tank respawns and supertank swaps. */
export interface PlayerState {
  tankId: number;
  human: boolean;
  score: number;
  lives: number;
  streak: number;
  powerups: PowerupTokens;
  respawnTick: number;
  nextLifeAt: number;
  kills: number;
  deaths: number;
  artilleryAim: { x: number; z: number } | null;
  artilleryWatchUntil: number;
}

export interface World {
  readonly seed: number;
  readonly mapId: MapId;
  /** Match length in ticks; 10 minutes by default. */
  readonly matchTicks: number;
  /** FFA spawn candidates, map-specific when defined. */
  readonly spawns: MapSpawn[];
  /** Last squad order issued by a human on each TDM team. */
  teamOrders: Map<number, { order: AiOrder; sourceId: number; tick: number }>;
  mode: 'ffa' | 'tdm' | 'coop';
  /** Match mutators; fixed for the whole match. */
  rules: MatchRules;
  /** Co-op survival wave (1-based) and its intermission/active state. */
  wave: number;
  waveState: 'preparing' | 'active' | 'cleared';
  nextWaveTick: number;
  tick: number;
  rng: Rng;
  arenaHalf: number;
  /** FFA edge spawns; enabled by the client and always on BATTLEGROUND. */
  ffaEdgeSpawns: boolean;
  tanks: Tank[];
  /** Human player records, keyed by stable human tank id (0..N-1). */
  players: Map<number, PlayerState>;
  /** Hard-mode AI kill-streak state, keyed by mobile AI tank id. */
  aiRewards: Map<number, { streak: number; powerups: PowerupTokens }>;
  /** True when the world hosts more than one human (multiplayer FFA rules). */
  multiplayer: boolean;
  /** Hard mode: closest-target attention, hazard avoidance, missile defense,
   * and no deliberate aim error (option or director showcase). */
  hardMode: boolean;
  bases: BaseZone[];
  structures: Structure[];
  shells: Shell[];
  chunks: Chunk[];
  rubble: RubbleCell[];
  rubbleRev: number;
  events: SimEvent[];
  pendingExplosions: Blast[];
  nextId: number;
  // M5: awareness, AI, director, solo loop
  awareness: Map<number, Map<number, Known>>;
  brains: Map<number, AiBrain>;
  threats: Map<number, { tick: number; from: number }>;
  /** Observed incoming fire only: target -> attacker -> last near-miss/hit tick. */
  incomingFire: Map<number, Map<number, number>>;
  missiles: Missile[];
  defenseShots: DefenseShot[];
  mines: Mine[];
  caltrops: CaltropField[];
  drones: Drone[];
  droneShots: DroneShot[];
  abilities: Map<number, AbilityRuntime>;
  bomber: Bomber | null;
  bomberAim: { x: number; z: number } | null;
  bomberCommand: TankCommand | null;
  /** Non-null while the player is placing the once-per-match artillery salvo. */
  artilleryAim: { x: number; z: number } | null;
  /** The match-wide artillery use has been committed (earned and spent). */
  artilleryUsed: boolean;
  /** Keep the tactical camera (and the hull) until the last shell lands. */
  artilleryWatchUntil: number;
  telegraphs: Telegraph[];
  fences: Fence[];
  /** Dominant hazard rolled for this match (calm for fixed mazes). */
  hazard: HazardKind;
  sky: SkyProfile;
  nextStormTick: number;
  nextMeteorTick: number;
  volcano: Volcano;
  lavaPools: LavaPool[];
  stormUntil: number;
  /** Probability of the next ion-storm roll; rises each time it fails. */
  stormChance: number;
  /** Active meteor shower sweeping a diagonal line across the arena. */
  meteorShower: {
    untilTick: number;
    nextSpawnTick: number;
    spawned: number;
    count: number;
    ax: number;
    az: number;
    bx: number;
    bz: number;
    dirX: number;
    dirZ: number;
  } | null;
  /** Co-op only: the AI wingman that follows the human. */
  coopWingmanId: number | null;
  coopWingmanRespawnTick: number;
  /** Local AI aim outage left by a destroyed map radar dish. */
  scanOutages: { x: number; z: number; untilTick: number; radius: number }[];
  score: number;
  lives: number;
  teamScores: [number, number];
  /** AI losses per team; drives the incremental respawn delay (capped at 5). */
  aiDeaths: [number, number];
  /** Earliest tick each team may receive its next AI replacement. */
  aiRespawnTick: [number, number];
  playerStreak: number;
  powerups: PowerupTokens;
  captures: CaptureState[];
  matchWinner: number | null;
  phase: 'play' | 'over';
  nextSpawnTick: number;
  nextSuperTick: number;
  nextMissileTick: number;
  nextBomberVolleyTick: number;
  nextSuperVolleyTick: number;
  nextBomberTick: number;
  respawnTick: number;
  nextLifeAt: number;
  lastHitBy: Map<number, number | null>;
  lastHitSource: Map<number, 'shell' | Blast['source']>;
}

export const TICK_RATE = 60;
export const TICK_DT = 1 / TICK_RATE;
export const CAPTURE_SECONDS = 30;
export const REPAIR_BLOCKS = 4;

function structureBlocked(w: World, x: number, z: number, margin = 3): boolean {
  for (const s of w.structures) {
    if (!s.grid.cells.some((c) => c)) continue;
    const hx = (s.grid.size.x * BLOCK_SIZE) / 2 + margin;
    const hz = (s.grid.size.z * BLOCK_SIZE) / 2 + margin;
    if (Math.abs(x - s.x) < hx && Math.abs(z - s.z) < hz) return true;
  }
  return false;
}

function setupTdmBases(w: World): void {
  const GATE_CHARGES = 300;
  for (const base of w.bases) {
    const side = base.team === 0 ? -1 : 1;
    const frontDir = -side;
    const stages = base.stages;
    const front = stages[0];
    const final = stages[stages.length - 1];

    // Capture zones are defined first in TDM_BASES. The clean T outline is
    // built around them from 12 m modules, so every corner meets flush and
    // neither base can clip a capture circle through a wall.
    const stemHalfZ = 12;
    const crossHalfZ = 36;
    const crossBackX = final.x + side * 12;
    const crossFrontX = final.x - side * 12;

    // Crossbar back.
    for (let z = -30; z <= 30; z += 12) {
      w.structures.push(makeStructure(w.nextId++, 'baseWallZ', crossBackX, z));
    }
    // Crossbar ends.
    for (const z of [-crossHalfZ, crossHalfZ]) {
      for (const offset of [6, 18]) {
        w.structures.push(makeStructure(
          w.nextId++, 'baseWallX', crossBackX + frontDir * offset, z,
        ));
      }
    }
    // Crossbar front, split around the stem opening (|z| < 12).
    for (const z of [-30, -18, 18, 30]) {
      w.structures.push(makeStructure(w.nextId++, 'baseWallZ', crossFrontX, z));
    }
    // Stem side walls, flush with the crossbar front posts.
    for (const z of [-stemHalfZ, stemHalfZ]) {
      for (const offset of [6, 18, 30, 42]) {
        w.structures.push(makeStructure(
          w.nextId++, 'baseWallX', crossFrontX + frontDir * offset, z,
        ));
      }
    }

    // Entrance gate: a long-lived energy curtain between two generators at
    // the front of the stem. The defending team can pass and shoot through;
    // attackers must destroy a generator or chew through the gate.
    const gateX = front.x - side * 16;
    const ga = makeStructure(w.nextId++, 'pylon', gateX, -stemHalfZ);
    const gb = makeStructure(w.nextId++, 'pylon', gateX, stemHalfZ);
    w.structures.push(ga, gb);
    w.fences.push({
      id: w.nextId++,
      ax: gateX,
      az: -stemHalfZ,
      bx: gateX,
      bz: stemHalfZ,
      pylonA: ga.id,
      pylonB: gb.id,
      height: 3,
      kind: 'gate',
      charges: GATE_CHARGES,
      passTeam: base.team,
    });

    const placeTurret = (stageIndex: number, x: number, z: number): void => {
      const id = w.nextId++;
      const turret = createBaseTurret(id, base.team, x, z, frontDir * Math.PI / 2);
      turret.defenseStage = stageIndex;
      turret.defenseBaseTeam = base.team;
      turret.dormant = stageIndex > 0;
      w.tanks.push(turret);
      const brain = createBrain('turret');
      brain.nextThink = (id * 7) % AI_KNOBS.turret.thinkTicks;
      w.brains.set(id, brain);
    };

    // Fixed mirrored guard patterns: two on the front stage, then a square
    // of four around both the mid and final capture circles.
    const stageOffsets: { x: number; z: number }[][] = [
      [
        { x: front.x + side * 2, z: -9.5 },
        { x: front.x + side * 2, z: 9.5 },
      ],
      [
        { x: stages[1].x + side * 7, z: -7 },
        { x: stages[1].x + side * 7, z: 7 },
        { x: stages[1].x - side * 7, z: -7 },
        { x: stages[1].x - side * 7, z: 7 },
      ],
      [
        { x: final.x + side * 7, z: final.z - 7 },
        { x: final.x + side * 7, z: final.z + 7 },
        { x: final.x - side * 7, z: final.z - 7 },
        { x: final.x - side * 7, z: final.z + 7 },
      ],
    ];
    for (let si = 0; si < stageOffsets.length; si++) {
      for (const p of stageOffsets[si]) placeTurret(si, p.x, p.z);
    }

    // Drones wait low behind the stage and rise from the ground when armed.
    for (let si = 0; si < stages.length; si++) {
      const stage = stages[si];
      if (stage.drones <= 0) continue;
      const launchX = stage.x + side * 9.5;
      const launchZ = stage.z;
      for (let n = 0; n < stage.drones; n++) {
        const a = ((n + 0.5) / Math.max(1, stage.drones)) * Math.PI * 2;
        w.drones.push({
          id: w.nextId++,
          team: base.team,
          baseTeam: base.team,
          stage: si,
          x: launchX + side * Math.sin(a) * 0.7,
          y: 1.2,
          z: launchZ + Math.cos(a) * 0.7,
          dirX: side * Math.sin(a),
          dirZ: Math.cos(a),
          hp: 3,
          alive: true,
          active: false,
          cooldown: 0,
          angle: a * side,
          orbitDir: n % 2 === 0 ? 1 : -1,
          targetId: null,
        });
      }
    }
  }
}

const FOREST_MINE_FIELDS = [
  { x: -30, z: 0 },
  { x: 30, z: 0 },
  { x: 0, z: 58 },
] as const;

const FOREST_CALTROP_FIELDS = [
  { x: -52, z: 30 },
  { x: 52, z: 30 },
  { x: 0, z: -46 },
] as const;

const FOREST_FFA_MINE_FIELDS = [
  // Dense central lanes.
  { x: -40, z: 0 },
  { x: 40, z: 0 },
  { x: 0, z: 40 },
  { x: 0, z: -40 },
  // Mid ring.
  { x: -70, z: 0 },
  { x: 70, z: 0 },
  { x: 0, z: 70 },
  { x: 0, z: -70 },
  // Outer ring, still clear of edge spawns.
  { x: -100, z: 0 },
  { x: 100, z: 0 },
  { x: 0, z: 100 },
  { x: 0, z: -100 },
  { x: -130, z: 0 },
  { x: 130, z: 0 },
  { x: 0, z: 130 },
  { x: 0, z: -130 },
  // Diagonal fields.
  { x: -80, z: -80 },
  { x: 80, z: 80 },
  { x: -80, z: 80 },
  { x: 80, z: -80 },
] as const;

const FOREST_FFA_CALTROP_FIELDS = [
  { x: -90, z: 0 },
  { x: 90, z: 0 },
  { x: 25, z: 90 },
  { x: -25, z: -90 },
  { x: -25, z: 25 },
  { x: 25, z: -25 },
  { x: -55, z: 55 },
  { x: 55, z: -55 },
  { x: -55, z: -55 },
  { x: 55, z: 55 },
] as const;

// Forest TDM: dense central tree cover, hazardous outer ring. A player can
// mine-clear the edge for a flank, but will not find cover there.
const FOREST_TDM_MINE_FIELDS = [
  { x: 0, z: 150 },
  { x: 0, z: -150 },
  { x: 120, z: 130 },
  { x: -120, z: 130 },
  { x: 120, z: -130 },
  { x: -120, z: -130 },
  { x: 160, z: 80 },
  { x: -160, z: 80 },
  { x: 160, z: -80 },
  { x: -160, z: -80 },
] as const;

const FOREST_TDM_CALTROP_FIELDS = [
  { x: 80, z: 150 },
  { x: -80, z: 150 },
  { x: 80, z: -150 },
  { x: -80, z: -150 },
  { x: 150, z: 150 },
  { x: -150, z: 150 },
  { x: 150, z: -150 },
  { x: -150, z: -150 },
] as const;

// BATTLEGROUND is deliberately hazard-dense: no trees, more mine and caltrop
// fields spread across the open centre.
const BATTLEGROUND_MINE_FIELDS = [
  // Dense central ring around the FFA spawn (but not on it).
  { x: 0, z: 20 },
  { x: 20, z: 0 },
  { x: 0, z: -20 },
  { x: -20, z: 0 },
  { x: 14, z: 14 },
  { x: -14, z: 14 },
  { x: 14, z: -14 },
  { x: -14, z: -14 },
  // Mid-ring fields.
  { x: 0, z: 50 },
  { x: 50, z: 0 },
  { x: 0, z: -50 },
  { x: -50, z: 0 },
] as const;

const BATTLEGROUND_CALTROP_FIELDS = [
  // Central belt.
  { x: 0, z: 32 },
  { x: 32, z: 0 },
  { x: 0, z: -32 },
  { x: -32, z: 0 },
  { x: 24, z: 24 },
  { x: -24, z: 24 },
  { x: 24, z: -24 },
  { x: -24, z: -24 },
  // North/south gates of the hazard field.
  { x: 0, z: 72 },
  { x: 0, z: -72 },
] as const;

const BATTLEGROUND_FFA_MINE_FIELDS = [
  ...BATTLEGROUND_MINE_FIELDS,
  // Outer ring: cover the rest of the arena while leaving the edge spawns clear.
  { x: -100, z: 0 },
  { x: 100, z: 0 },
  { x: 0, z: 100 },
  { x: 0, z: -100 },
  { x: -75, z: -75 },
  { x: 75, z: -75 },
  { x: -75, z: 75 },
  { x: 75, z: 75 },
] as const;

const BATTLEGROUND_FFA_CALTROP_FIELDS = [
  ...BATTLEGROUND_CALTROP_FIELDS,
  { x: -130, z: 0 },
  { x: 130, z: 0 },
  { x: 0, z: 130 },
  { x: 0, z: -130 },
] as const;

/** Neutral mine clusters and permanent caltrop zones. */
function addNeutralHazards(w: World, map: MapId, mode: 'ffa' | 'tdm' | 'coop'): void {
  const battleground = map === 'battleground';
  const ffaBattleground = battleground && mode !== 'tdm';
  const ffaForest = !battleground && mode !== 'tdm';
  const tdmForest = map === 'classic' && mode === 'tdm';
  const mineFields = ffaBattleground
    ? BATTLEGROUND_FFA_MINE_FIELDS
    : battleground ? BATTLEGROUND_MINE_FIELDS
      : tdmForest ? FOREST_TDM_MINE_FIELDS
        : ffaForest ? FOREST_FFA_MINE_FIELDS : FOREST_MINE_FIELDS;
  const caltropFields = ffaBattleground
    ? BATTLEGROUND_FFA_CALTROP_FIELDS
    : battleground ? BATTLEGROUND_CALTROP_FIELDS
      : tdmForest ? FOREST_TDM_CALTROP_FIELDS
        : ffaForest ? FOREST_FFA_CALTROP_FIELDS : FOREST_CALTROP_FIELDS;
  const minesPerField = battleground ? 5 : 4;
  const clearOfSpawn = (x: number, z: number, pad: number): boolean =>
    mode === 'tdm' || FFA_SPAWNS.every((p) => Math.hypot(x - p.x, z - p.z) > pad);
  for (const field of mineFields) {
    if (!clearOfSpawn(field.x, field.z, 30)) continue;
    for (let n = 0; n < minesPerField; n++) {
      const a = (n / minesPerField) * Math.PI * 2;
      w.mines.push({
        id: w.nextId++,
        owner: -1,
        x: field.x + Math.sin(a) * 2.2,
        z: field.z + Math.cos(a) * 2.2,
        armedTick: 0,
        untilTick: MATCH_TICKS + 600,
        armed: true,
      });
    }
  }
  for (const field of caltropFields) {
    if (!clearOfSpawn(field.x, field.z, 28)) continue;
    w.caltrops.push({
      id: w.nextId++,
      owner: -1,
      x: field.x,
      z: field.z,
      radius: battleground ? 4.5 : 4,
      untilTick: MATCH_TICKS + 600,
    });
  }
}

function addDenseForest(w: World): void {
  const bases = w.bases;
  for (let n = 0; n < 28; n++) {
    for (let attempt = 0; attempt < 40; attempt++) {
      const x = (w.rng.next() * 2 - 1) * 185;
      const z = (w.rng.next() * 2 - 1) * 185;
      if (Math.abs(x) < 18 && Math.abs(z) < 18) continue;
      if (bases.some((b) => {
        const lo = Math.min(b.spawnX, b.stages[b.stages.length - 1].x) - 8;
        const hi = Math.max(b.spawnX, b.stages[0].x) + 8;
        return x > lo && x < hi && Math.abs(z) < 44;
      })) continue;
      if (w.tanks.some((t) => t.alive && Math.hypot(t.x - x, t.z - z) < 12)) continue;
      if (structureBlocked(w, x, z, 3)) continue;
      w.structures.push(makeStructure(w.nextId++, 'pine', x, z));
      break;
    }
  }
}

/** Deterministic per-match hazard roll. A separate stream keeps the main RNG
 * sequence stable while still varying the map's dominant environmental mood. */
function rollHazard(seed: number, map: MapId): HazardKind {
  let h = seed >>> 0;
  for (let i = 0; i < map.length; i++) {
    h = Math.imul(h ^ map.charCodeAt(i), 0x01000193) >>> 0;
  }
  return createRng((h ^ 0x9e3779b9) >>> 0).next() < 0.5 ? 'storm' : 'volcano';
}

export function createWorld(
  seed: number,
  map: MapId = 'classic',
  playerAbility: AbilityId = 'mines',
  mode: 'ffa' | 'tdm' | 'coop' = 'ffa',
  options: {
    denseForest?: boolean;
    ffaEdgeSpawns?: boolean;
    humanCount?: number;
    matchTicks?: number;
    /** Pin the match hazard (tests/replays); omit to use the map's roll. */
    hazard?: HazardKind;
    /** Match mutators; omitted fields fall back to the standard rules. */
    rules?: Partial<MatchRules>;
  } = {},
): World {
  const def = MAPS[map];
  const rules = normaliseRules(options.rules);
  if (mode === 'coop' && rules.objective !== 'standard') rules.objective = 'standard';
  if (mode === 'ffa' && rules.objective === 'capture') rules.objective = 'standard';
  const matchTicks = Math.max(0, Math.floor(
    options.matchTicks ?? (rules.clockMinutes > 0 ? rules.clockMinutes * 60 * TICK_RATE : 0),
  ));
  const hazard: HazardKind = options.hazard ??
    (rules.hazard !== 'random' ? rules.hazard : (def.hazard === 'roll' ? rollHazard(seed, map) : 'calm'));
  const sky: SkyProfile = {
    storm: hazard === 'storm',
    volcano: hazard === 'volcano',
    meteors: rules.meteors !== 'off' && hazard !== 'calm',
  };
  const mapSpawns: MapSpawn[] = def.spawns ?? FFA_SPAWNS.map((p) => ({
    x: p.x,
    z: p.z,
    heading: Math.atan2(-p.x, -p.z),
  }));
  const humanCount = Math.max(1, Math.min(mapSpawns.length, Math.floor(options.humanCount ?? 1)));
  const multiplayer = humanCount > 1;
  const forestTdm = mode === 'tdm' && map === 'classic';
  const ffaEdgeSpawns = mode === 'coop' || (mode === 'ffa' &&
    (map === 'battleground' || map === 'maze' || options.ffaEdgeSpawns === true || multiplayer));
  // Forest TDM keeps only trees from the map; fixed bases and neutral mines
  // are added separately. MAZE TDM uses its closed two-entrance layout so the
  // bases remain the only outside spawn rooms.
  const modePlacements = mode === 'tdm' && def.tdmPlacements ? def.tdmPlacements : def.placements;
  const placements = forestTdm ? modePlacements.filter((p) => p.kind === 'pine') : modePlacements;
  const bases = mode === 'tdm' ? TDM_BASES.map((b) => ({ ...b })) : [];
  const start = bases[0];
  const ffaStart = mapSpawns[0];
  const spawnX = start ? start.spawnX : ffaEdgeSpawns ? ffaStart.x : 0;
  const spawnZ = start ? start.spawnZ : ffaEdgeSpawns ? ffaStart.z : 0;
  const heading = start
    ? Math.atan2(start.stages[0].x - start.spawnX, start.stages[0].z - start.spawnZ)
    : ffaEdgeSpawns ? ffaStart.heading : 0;
  const w: World = {
    seed,
    mapId: map,
    matchTicks,
    spawns: mapSpawns,
    teamOrders: new Map(),
    mode,
    rules,
    wave: 0,
    waveState: 'preparing',
    nextWaveTick: 0,
    tick: 0,
    rng: createRng(seed),
    arenaHalf: 200,
    ffaEdgeSpawns,
    tanks: Array.from({ length: humanCount }, (_, i) => {
      if (mode === 'tdm') {
        if (humanCount === 1) return createTank(0, spawnX, spawnZ, heading, 0, true);
        const team = i % 2;
        const base = bases[team];
        const slot = Math.floor(i / 2);
        const x = Math.max(-195, Math.min(195, base.spawnX + (team === 0 ? -1 : 1) * slot * 5));
        const z = base.spawnZ + (slot === 0 ? 0 : (slot % 2 === 0 ? 1 : -1) * Math.ceil(slot / 2) * 5);
        return createTank(i, x, z, team === 0 ? Math.PI / 2 : -Math.PI / 2, team, true);
      }
      if (i === 0) return createTank(0, spawnX, spawnZ, heading, 0, true);
      const spawn = mapSpawns[i];
      return createTank(i, spawn.x, spawn.z, spawn.heading, 0, true);
    }),
    players: new Map<number, PlayerState>(),
    aiRewards: new Map(),
    multiplayer,
    hardMode: false,
    bases,
    // fresh grids per world: module-level layouts must never be shared/mutated.
    // Map placements keep their fixed 100+ ids (fences reference pylons by id),
    // so runtime ids must start above them or dense-forest pines collide.
    structures: placements.map((p, i) => makeStructure(100 + i, p.kind, p.x, p.z, undefined, p.indestructible)),
    shells: [],
    chunks: [],
    rubble: [],
    rubbleRev: 0,
    events: [],
    pendingExplosions: [],
    nextId: 100 + Math.max(def.placements.length, def.tdmPlacements?.length ?? 0),
    awareness: new Map(),
    brains: new Map(),
    threats: new Map(),
    incomingFire: new Map(),
    missiles: [],
    defenseShots: [],
    mines: [],
    caltrops: [],
    drones: [],
    droneShots: [],
    abilities: new Map(
      rules.abilities
        ? Array.from({ length: humanCount }, (_, i) => [i, createAbilityRuntime(playerAbility)])
        : [],
    ),
    bomber: null,
    bomberAim: null,
    bomberCommand: null,
    artilleryAim: null,
    artilleryUsed: false,
    artilleryWatchUntil: 0,
    telegraphs: [],
    fences: forestTdm ? [] : def.fences.map((f) => ({ ...f })),
    hazard,
    sky,
    nextStormTick: sky.storm ? 3600 : 1e9,
    nextMeteorTick: sky.meteors ? (rules.meteors === 'frequent' ? 3000 : 6000) : 1e9,
    volcano: createVolcano(matchTicks),
    lavaPools: [],
    stormUntil: 0,
    stormChance: sky.storm ? 0.2 : 0,
    meteorShower: null,
    coopWingmanId: null,
    coopWingmanRespawnTick: 0,
    scanOutages: [],
    score: 0,
    lives: rules.lives,
    teamScores: [0, 0],
    aiDeaths: [0, 0],
    aiRespawnTick: [0, 0],
    playerStreak: 0,
    powerups: emptyPowerups(),
    captures: bases.map((b) => ({ baseTeam: b.team, stage: 0, progress: 0, attackers: 0, defenders: 0 })),
    matchWinner: null,
    phase: 'play',
    nextSpawnTick: mode === 'ffa' ? 120 : 1e9,
    nextSuperTick: mode === 'ffa' ? 9000 : 1e9,
    nextMissileTick: mode === 'ffa' ? 1800 : 1e9,
    nextBomberVolleyTick: 1e9,
    nextSuperVolleyTick: 1e9,
    nextBomberTick: mode === 'ffa' ? BOMBER_PERIOD : 1e9,
    respawnTick: 0,
    nextLifeAt: 10000,
    lastHitBy: new Map(),
    lastHitSource: new Map(),
  };
  for (const tank of w.tanks) {
    if (!tank.human) continue;
    w.players.set(tank.id, {
      tankId: tank.id,
      human: true,
      score: 0,
      lives: rules.lives,
      streak: 0,
      powerups: tank.id === 0 ? w.powerups : emptyPowerups(),
      respawnTick: 0,
      nextLifeAt: 10000,
      kills: 0,
      deaths: 0,
      artilleryAim: null,
      artilleryWatchUntil: 0,
    });
  }
  if (mode === 'tdm') setupTdmBases(w);
  if (options.denseForest && map === 'classic') addDenseForest(w);
  if (map !== 'maze' && (forestTdm || map === 'battleground' || (mode !== 'tdm' && ffaEdgeSpawns))) addNeutralHazards(w, map, mode);
  return w;
}

// --- player helpers --------------------------------------------------------
// Player 0 keeps the legacy world fields as the authoritative solo mirror so
// the v1 client and tests stay compatible; other humans live only in `players`.

export function playerState(w: World, tankId: number): PlayerState | undefined {
  return w.players.get(tankId);
}

export function humanTanks(w: World): Tank[] {
  return w.tanks.filter((t) => t.human === true);
}

export function isHumanTank(t: Tank | undefined): boolean {
  return t?.human === true;
}

export function isHumanId(w: World, id: number | null | undefined): boolean {
  if (id === null || id === undefined) return false;
  return w.tanks.find((t) => t.id === id)?.human === true;
}

/** FFA: every tank is hostile to every other. TDM: teams decide. */
export function isHostile(w: World, a: Tank, b: Tank): boolean {
  return w.mode === 'ffa' ? a.id !== b.id : a.team !== b.team;
}

/** A human whose ground tank is hidden while they fly the player bomber. */
export function isPilotingBomber(w: World, t: Tank): boolean {
  return t.human === true && w.bomber?.playerControlled === true && w.bomber.owner === t.id;
}

function playerPowerups(w: World, tankId: number): PowerupTokens | undefined {
  if (tankId === 0) return w.powerups;
  return w.players.get(tankId)?.powerups ?? w.aiRewards.get(tankId)?.powerups;
}

function playerStreak(w: World, tankId: number): number {
  if (tankId === 0) return w.playerStreak;
  return w.players.get(tankId)?.streak ?? w.aiRewards.get(tankId)?.streak ?? 0;
}

function setPlayerStreak(w: World, tankId: number, value: number): void {
  const p = w.players.get(tankId);
  if (p) p.streak = value;
  const r = w.aiRewards.get(tankId);
  if (r) r.streak = value;
  if (tankId === 0) w.playerStreak = value;
}

function aiRewards(w: World, tankId: number): { streak: number; powerups: PowerupTokens } {
  let r = w.aiRewards.get(tankId);
  if (!r) {
    r = { streak: 0, powerups: emptyPowerups() };
    w.aiRewards.set(tankId, r);
  }
  return r;
}

function playerScore(w: World, tankId: number): number {
  if (tankId === 0) return w.score;
  return w.players.get(tankId)?.score ?? 0;
}

function addPlayerScore(w: World, tankId: number, value: number): void {
  const p = w.players.get(tankId);
  if (p) p.score += value;
  if (tankId === 0) w.score += value;
}

function playerLives(w: World, tankId: number): number {
  if (tankId === 0) return w.lives;
  return w.players.get(tankId)?.lives ?? 0;
}

function setPlayerLives(w: World, tankId: number, value: number): void {
  const p = w.players.get(tankId);
  if (p) p.lives = value;
  if (tankId === 0) w.lives = value;
}

function playerRespawnTick(w: World, tankId: number): number {
  if (tankId === 0) return w.respawnTick;
  return w.players.get(tankId)?.respawnTick ?? 0;
}

function setPlayerRespawnTick(w: World, tankId: number, value: number): void {
  const p = w.players.get(tankId);
  if (p) p.respawnTick = value;
  if (tankId === 0) w.respawnTick = value;
}

function playerNextLifeAt(w: World, tankId: number): number {
  if (tankId === 0) return w.nextLifeAt;
  return w.players.get(tankId)?.nextLifeAt ?? 10000;
}

function setPlayerNextLifeAt(w: World, tankId: number, value: number): void {
  const p = w.players.get(tankId);
  if (p) p.nextLifeAt = value;
  if (tankId === 0) w.nextLifeAt = value;
}

function playerArtilleryAim(w: World, tankId: number): { x: number; z: number } | null {
  if (tankId === 0) return w.artilleryAim;
  return w.players.get(tankId)?.artilleryAim ?? null;
}

function setPlayerArtilleryAim(w: World, tankId: number, aim: { x: number; z: number } | null): void {
  const p = w.players.get(tankId);
  if (p) p.artilleryAim = aim;
  if (tankId === 0) w.artilleryAim = aim;
}

function playerArtilleryWatch(w: World, tankId: number): number {
  if (tankId === 0) return w.artilleryWatchUntil;
  return w.players.get(tankId)?.artilleryWatchUntil ?? 0;
}

function setPlayerArtilleryWatch(w: World, tankId: number, value: number): void {
  const p = w.players.get(tankId);
  if (p) p.artilleryWatchUntil = value;
  if (tankId === 0) w.artilleryWatchUntil = value;
}

// --- grid contexts: every damageable grid with its world placement ---------

interface GridCtx {
  g: BlockGrid;
  tank?: Tank;
  part?: 'hull' | 'turret';
  structure?: Structure;
  /** Conservative world-space bounding sphere for cheap shell/blast culling. */
  bounds?: { cx: number; cy: number; cz: number; r: number };
}

function setCtxBounds(
  ctx: GridCtx,
  g: BlockGrid,
  tank?: Tank,
  part?: 'hull' | 'turret',
  structure?: Structure,
): void {
  const b = ctx.bounds!;
  b.r = Math.hypot(
    (g.size.x * BLOCK_SIZE) / 2,
    (g.size.y * BLOCK_SIZE) / 2,
    (g.size.z * BLOCK_SIZE) / 2,
  ) + BLOCK_SIZE / 2;
  b.cy = (g.size.y * BLOCK_SIZE) / 2;
  if (structure) {
    b.cx = structure.x; b.cz = structure.z;
  } else if (part === 'turret' && tank) {
    const c = turretToWorld(tank, [0, 0, 0]);
    b.cx = c[0]; b.cy = c[1]; b.cz = c[2];
  } else {
    b.cx = tank!.x; b.cz = tank!.z;
  }
}

const ctxCache = new WeakMap<World, { tick: number; structureCount: number; ctxs: GridCtx[] }>();

function gridCtxs(w: World): GridCtx[] {
  const cached = ctxCache.get(w);
  if (cached && cached.tick === w.tick && cached.structureCount === w.structures.length) {
    return cached.ctxs;
  }
  // Reuse the previous tick's context objects: shell and blast passes both
  // need the same list, and allocating ~100 contexts twice per tick was pure
  // GC pressure.
  const out = cached?.ctxs ?? [];
  let n = 0;
  const take = (
    g: BlockGrid,
    tank?: Tank,
    part?: 'hull' | 'turret',
    structure?: Structure,
  ): void => {
    let ctx = out[n];
    if (!ctx) {
      ctx = { g, bounds: { cx: 0, cy: 0, cz: 0, r: 0 } };
      out[n] = ctx;
    }
    ctx.g = g;
    ctx.tank = tank;
    ctx.part = part;
    ctx.structure = structure;
    setCtxBounds(ctx, g, tank, part, structure);
    n++;
  };
  for (const s of w.structures) take(s.grid, undefined, undefined, s);
  for (const t of w.tanks) {
    if (!t.alive) continue;
    take(t.hull, t, 'hull');
    take(t.turret, t, 'turret');
  }
  out.length = n;
  ctxCache.set(w, { tick: w.tick, structureCount: w.structures.length, ctxs: out });
  return out;
}

/** Closest-point test for a shell's movement segment against a bounding sphere. */
function segmentHitsSphere(
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  s: { cx: number; cy: number; cz: number; r: number },
): boolean {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const fx = ax - s.cx;
  const fy = ay - s.cy;
  const fz = az - s.cz;
  const dd = dx * dx + dy * dy + dz * dz;
  let t = dd > 1e-9 ? -(fx * dx + fy * dy + fz * dz) / dd : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const px = fx + dx * t;
  const py = fy + dy * t;
  const pz = fz + dz * t;
  return px * px + py * py + pz * pz <= s.r * s.r;
}

function cellLocal(g: BlockGrid, c: V3): V3 {
  return [
    (c[0] - g.size.x / 2 + 0.5) * BLOCK_SIZE,
    (c[1] + 0.5) * BLOCK_SIZE,
    (c[2] - g.size.z / 2 + 0.5) * BLOCK_SIZE,
  ];
}

function cellWorld(ctx: GridCtx, c: V3): V3 {
  const l = cellLocal(ctx.g, c);
  if (ctx.structure) return [ctx.structure.x + l[0], l[1], ctx.structure.z + l[2]];
  if (ctx.part === 'turret') return turretToWorld(ctx.tank!, l);
  return hullToWorld(ctx.tank!, l);
}

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s];
const dist = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

type Damaged = Map<BlockGrid, GridCtx>;

function cellMaterial(ctx: GridCtx): 'metal' | 'wood' | 'stone' {
  if (ctx.tank) return 'metal';
  return ctx.structure?.kind === 'pine' ? 'wood' : 'stone';
}

function cellSurface(ctx: GridCtx): 'tank' | 'structure' | 'ground' {
  if (ctx.tank) return 'tank';
  return ctx.structure ? 'structure' : 'ground';
}

function destroyCell(w: World, ctx: GridCtx, c: V3, damaged: Damaged, by: number | null, source: 'shell' | Blast['source'] = 'shell'): void {
  const b = getCell(ctx.g, c[0], c[1], c[2]);
  if (!b) return;
  if (ctx.structure && by !== null) ctx.structure.lastHitBy = by;
  const wp = cellWorld(ctx, c);
  setCell(ctx.g, c[0], c[1], c[2], null);
  damaged.set(ctx.g, ctx);
  if (ctx.tank) {
    w.lastHitSource.set(ctx.tank.id, source);
    if (by !== null) {
      w.threats.set(ctx.tank.id, { tick: w.tick, from: by });
      w.lastHitBy.set(ctx.tank.id, by);
      recordIncomingFire(w, ctx.tank.id, by);
    } else {
      w.lastHitBy.set(ctx.tank.id, null);
    }
  }
  w.events.push({ kind: 'blockDestroyed', pos: wp, by, material: cellMaterial(ctx) });
  if (b.type === 'ammo') {
    w.pendingExplosions.push({ pos: wp, radius: EXPLOSION_RADIUS, damage: EXPLOSION_DAMAGE, source: 'ammo', by });
  }
  for (const n of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]] as V3[]) {
    const nc: V3 = [c[0] + n[0], c[1] + n[1], c[2] + n[2]];
    const nb = getCell(ctx.g, nc[0], nc[1], nc[2]);
    if (!nb) continue;
    nb.hp -= SPLASH_DAMAGE * (ctx.tank?.stats.damageTakenMul ?? 1);
    if (ctx.tank) ctx.tank.systems = undefined;
    if (nb.hp <= 0) destroyCell(w, ctx, nc, damaged, by, source);
  }
}

function damageCell(w: World, ctx: GridCtx, c: V3, dmg: number, damaged: Damaged, by: number | null, source: 'shell' | Blast['source'] = 'shell'): void {
  if (ctx.structure?.indestructible) return;
  if (ctx.tank && isPilotingBomber(w, ctx.tank)) return;
  const b = getCell(ctx.g, c[0], c[1], c[2]);
  if (!b) return;
  if (ctx.structure && by !== null) ctx.structure.lastHitBy = by;
  b.hp -= dmg * (ctx.tank?.stats.damageTakenMul ?? 1);
  if (ctx.tank) ctx.tank.systems = undefined;
  if (ctx.tank) {
    w.lastHitSource.set(ctx.tank.id, source);
    if (by !== null) {
      w.threats.set(ctx.tank.id, { tick: w.tick, from: by });
      w.lastHitBy.set(ctx.tank.id, by);
      recordIncomingFire(w, ctx.tank.id, by);
    } else {
      w.lastHitBy.set(ctx.tank.id, null);
    }
  }
  if (b.hp <= 0) destroyCell(w, ctx, c, damaged, by, source);
}

// --- shells ----------------------------------------------------------------

function segmentPointHit(
  ax: number, az: number, bx: number, bz: number,
  px: number, pz: number, radius: number,
): boolean {
  const dx = bx - ax;
  const dz = bz - az;
  const l2 = dx * dx + dz * dz;
  const u = l2 > 1e-9
    ? Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2))
    : 1;
  const cx = ax + dx * u;
  const cz = az + dz * u;
  return Math.hypot(px - cx, pz - cz) <= radius;
}

function stepShells(w: World, damaged: Damaged): void {
  const step = SHELL_SPEED * TICK_DT;
  const ctxs = gridCtxs(w);
  for (const sh of w.shells) {
    if (!sh.alive) continue;
    // Leave the muzzle on the spawn tick so the first snapshot shows the
    // projectile at the barrel (important for remote clients).
    if (sh.spawnedTick === w.tick) continue;
    // Energy fences block shells while alive. A deployed shield lets its
    // owner shoot through; a base gate lets the defending team shoot out.
    let tF = Infinity;
    let hitFence: Fence | null = null;
    for (const f of w.fences) {
      if (!fenceAlive(w, f)) continue;
      if (f.owner === sh.owner) continue;
      if (f.passTeam !== undefined) {
        const ownerTank = w.tanks.find((t) => t.id === sh.owner);
        if (ownerTank?.team === f.passTeam) continue;
      }
      const t = fenceHitT(f, sh.pos, sh.dir, step);
      if (t !== null && t < tF) {
        tF = t;
        hitFence = f;
      }
    }
    // Shooting a mine or caltrop field detonates it.
    const endX = sh.pos[0] + sh.dir[0] * step;
    const endZ = sh.pos[2] + sh.dir[2] * step;
    let hazardHit = false;
    if (sh.pos[1] < 1.5) {
      for (let i = 0; i < w.mines.length; i++) {
        const mine = w.mines[i];
        if (!segmentPointHit(sh.pos[0], sh.pos[2], endX, endZ, mine.x, mine.z, 0.85)) continue;
        w.mines.splice(i, 1);
        w.pendingExplosions.push({
          pos: [mine.x, 0.4, mine.z],
          radius: MINE_BLAST_RADIUS,
          damage: MINE_BLAST_DAMAGE,
          source: 'mine',
          by: mine.owner < 0 ? null : mine.owner,
        });
        sh.alive = false;
        w.events.push({ kind: 'shellImpact', pos: [mine.x, 0.4, mine.z], surface: 'ground' });
        hazardHit = true;
        break;
      }
    }
    if (!hazardHit && sh.pos[1] < 0.9) {
      for (let i = 0; i < w.caltrops.length; i++) {
        const field = w.caltrops[i];
        if (!segmentPointHit(sh.pos[0], sh.pos[2], endX, endZ, field.x, field.z, field.radius)) continue;
        w.caltrops.splice(i, 1);
        w.pendingExplosions.push({
          pos: [field.x, 0.4, field.z],
          radius: 3,
          damage: 6,
          source: 'caltrops',
          by: field.owner < 0 ? null : field.owner,
        });
        sh.alive = false;
        w.events.push({ kind: 'shellImpact', pos: [field.x, 0.4, field.z], surface: 'ground' });
        hazardHit = true;
        break;
      }
    }
    if (hazardHit) continue;

    const cands: { t: number; ctx: GridCtx; cell: V3 }[] = [];
    const endY = sh.pos[1] + sh.dir[1] * step;
    for (const ctx of ctxs) {
      if (ctx.tank && ctx.tank.id === sh.owner) continue;
      if (ctx.bounds && !segmentHitsSphere(
        sh.pos[0], sh.pos[1], sh.pos[2], endX, endY, endZ, ctx.bounds,
      )) continue;
      let lo: V3;
      let ld: V3;
      if (ctx.structure) {
        lo = [sh.pos[0] - ctx.structure.x, sh.pos[1], sh.pos[2] - ctx.structure.z];
        ld = sh.dir;
      } else {
        const to = ctx.part === 'turret' ? worldToTurret : worldToHull;
        lo = to(ctx.tank!, sh.pos);
        ld = sub(to(ctx.tank!, add(sh.pos, sh.dir)), lo);
      }
      for (const h of raycastGrid(ctx.g, lo, ld, step)) cands.push({ t: h.t, ctx, cell: h.cell });
    }
    cands.sort((a, b) => a.t - b.t);
    if (!sh.hitTanks) sh.hitTanks = [];
    // A gate pylon physically sits on the fence line. If the nearest shell hit
    // is the pylon itself, let that hit resolve first instead of having the
    // energy curtain absorb point-blank shots aimed at its own generator.
    const fenceFirst = tF !== Infinity && hitFence && (!cands.length || tF <= cands[0].t);
    if (fenceFirst && hitFence) {
      sh.pos = add(sh.pos, mul(sh.dir, tF));
      sh.alive = false;
      if (hitFence.charges !== undefined) hitFence.charges--;
      w.events.push({ kind: 'shellImpact', pos: [...sh.pos], surface: 'fence' });
      continue;
    }
    for (const cand of cands) {
      if (!sh.alive) break;
      if (hitFence && fenceAlive(w, hitFence) && cand.t >= tF) break;
      const b = getCell(cand.ctx.g, cand.cell[0], cand.cell[1], cand.cell[2]);
      if (!b) continue; // already destroyed earlier along this segment
      const wp = cellWorld(cand.ctx, cand.cell);
      if (cand.ctx.tank) {
        w.lastHitBy.set(cand.ctx.tank.id, sh.owner);
        w.lastHitSource.set(cand.ctx.tank.id, 'shell');
        if (!sh.hitTanks.includes(cand.ctx.tank.id)) {
          sh.hitTanks.push(cand.ctx.tank.id);
          w.events.push({ kind: 'tankHit', id: cand.ctx.tank.id, pos: wp, by: sh.owner });
        }
      }
      if (cand.ctx.structure?.indestructible) {
        // Maze walls stop fire cold instead of leaking blocks through the
        // normal penetration path.
        sh.alive = false;
        w.events.push({ kind: 'shellImpact', pos: wp, surface: 'structure' });
        break;
      }
      const cost = PEN_COST[b.type];
      if (sh.budget < cost) {
        damageCell(w, cand.ctx, cand.cell, 1, damaged, sh.owner);
        sh.alive = false;
        w.events.push({ kind: 'shellImpact', pos: wp, surface: cellSurface(cand.ctx) });
        break;
      }
      sh.budget -= cost;
      // paying the penetration cost destroys the entered cell — blow-through
      destroyCell(w, cand.ctx, cand.cell, damaged, sh.owner);
    }
    if (!sh.alive) continue;
    if (tF !== Infinity && hitFence && fenceAlive(w, hitFence) && tF < step) {
      sh.pos = add(sh.pos, mul(sh.dir, tF));
      sh.alive = false;
      if (hitFence.charges !== undefined) hitFence.charges--;
      w.events.push({ kind: 'shellImpact', pos: [...sh.pos], surface: 'fence' });
      continue;
    }
    sh.pos = add(sh.pos, mul(sh.dir, step));
    if (sh.pos[1] < 0) {
      sh.alive = false;
      w.events.push({ kind: 'shellImpact', pos: [sh.pos[0], 0, sh.pos[2]], surface: 'ground' });
    } else if (Math.abs(sh.pos[0]) > w.arenaHalf || Math.abs(sh.pos[2]) > w.arenaHalf) {
      sh.alive = false;
    }
  }
  let write = 0;
  for (const s of w.shells) if (s.alive) w.shells[write++] = s;
  w.shells.length = write;
}

function stepExplosions(w: World, damaged: Damaged): void {
  const ctxs = gridCtxs(w);
  while (w.pendingExplosions.length) {
    const blast = w.pendingExplosions.shift()!;
    w.events.push({
      kind: 'explosion',
      pos: blast.pos,
      radius: blast.radius,
      damage: blast.damage,
      source: blast.source,
    });
    for (const ctx of ctxs) {
      if (ctx.tank && !ctx.tank.alive) continue;
      if (ctx.bounds) {
        const b = ctx.bounds;
        if (Math.hypot(blast.pos[0] - b.cx, blast.pos[1] - b.cy, blast.pos[2] - b.cz) > blast.radius + b.r) {
          continue;
        }
      }
      for (let z = 0; z < ctx.g.size.z; z++) {
        for (let y = 0; y < ctx.g.size.y; y++) {
          for (let x = 0; x < ctx.g.size.x; x++) {
            if (!getCell(ctx.g, x, y, z)) continue;
            const c: V3 = [x, y, z];
            if (dist(cellWorld(ctx, c), blast.pos) <= blast.radius) {
              damageCell(w, ctx, c, blast.damage, damaged, blast.by ?? null, blast.source);
            }
          }
        }
      }
    }
  }
}

// --- structural integrity, chunks, rubble ----------------------------------

function spawnChunk(w: World, ctx: GridCtx, cells: V3[], types: BlockType[]): void {
  if (!cells.length) return;
  const wps = cells.map((c) => cellWorld(ctx, c));
  const cen: V3 = [0, 0, 0];
  for (const p of wps) {
    cen[0] += p[0] / wps.length;
    cen[1] += p[1] / wps.length;
    cen[2] += p[2] / wps.length;
  }
  const chunk: Chunk = {
    id: w.nextId++,
    pos: cen,
    vel: [(w.rng.next() - 0.5) * 3, 2 + w.rng.next() * 2, (w.rng.next() - 0.5) * 3],
    angle: 0,
    spin: (w.rng.next() - 0.5) * 6,
    settleTick: w.tick + CHUNK_SETTLE_TICKS,
    cells: cells.map((_c, i) => ({ off: sub(wps[i], cen), type: types[i] ?? 'hull' })),
  };
  w.chunks.push(chunk);
  w.events.push({ kind: 'chunkDetached', id: chunk.id, pos: [...cen], material: cellMaterial(ctx) });
  // Heavy pieces from a collapsing structure telegraph their landing: anything
  // under the ring takes crush damage, credited to the structure's last attacker.
  if (ctx.structure && cells.length >= 8 && cen[1] >= 4) {
    const radius = Math.min(5, 1.2 + Math.sqrt(cells.length) * 0.5);
    w.telegraphs.push({
      x: cen[0], z: cen[2], impactTick: chunk.settleTick, radius, kind: 'crush',
      ownerId: ctx.structure.lastHitBy ?? undefined,
    });
  }
}

function stepIntegrity(w: World, damaged: Damaged): void {
  const processed = new Set<BlockGrid>();
  const ctxs = gridCtxs(w);
  for (const [g, ctx] of damaged) {
    if (ctx.tank) ctx.tank.systems = undefined;
    if (processed.has(g)) continue;
    processed.add(g);
    const kind = ctx.structure ? 'structure' : ctx.part!;
    const types: BlockType[] = [];
    const anchors = anchorCells(g, kind);
    if (anchors.length === 0) {
      const cells = detachDisconnected(g, [], types, CHUNK_CELL_CAP);
      spawnChunk(w, ctx, cells, types);
      if (ctx.tank && ctx.part === 'hull') {
        ctx.tank.alive = false;
        const by = w.lastHitBy.get(ctx.tank.id) ?? null;
        w.events.push({ kind: 'tankKilled', id: ctx.tank.id, pos: [ctx.tank.x, 1, ctx.tank.z], by, cause: 'core', source: w.lastHitSource.get(ctx.tank.id) ?? 'shell' });
        creditKill(w, ctx.tank, by);
        if (ctx.tank.human) markPlayerDeath(w, ctx.tank);
        else {
          resetAiRewards(w, ctx.tank.id);
          noteAiDeath(w, ctx.tank);
        }
        const tctx = ctxs.find((c) => c.tank === ctx.tank && c.part === 'turret');
        if (tctx && !processed.has(tctx.g)) {
          processed.add(tctx.g);
          const ttypes: BlockType[] = [];
          const tcells = detachDisconnected(tctx.g, [], ttypes, CHUNK_CELL_CAP);
          spawnChunk(w, tctx, tcells, ttypes);
        }
      }
    } else {
      const det = detachDisconnected(g, anchors, types, CHUNK_CELL_CAP);
      if (det.length) spawnChunk(w, ctx, det, types);
    }
    // Map radar dish: once the dish/feed is severed, local AI gunnery degrades
    // even if the pedestal base still stands.
    if (ctx.structure?.kind === 'scan' && ctx.structure.downAt === undefined &&
        !radarDishActive(ctx.structure)) {
      ctx.structure.downAt = w.tick;
      w.scanOutages.push({ x: ctx.structure.x, z: ctx.structure.z, untilTick: w.tick + 900, radius: 80 });
      w.events.push({ kind: 'radarDown', pos: [ctx.structure.x, 1.2, ctx.structure.z], by: null });
    }
  }
}

/** Turret ring: the top hull deck under the basket must still exist. */
function turretMounted(t: Tank): boolean {
  if (t.stationary) return true;
  const g = t.hull;
  const top = g.size.y - 1;
  const cx = (g.size.x - 1) / 2;
  const cz = (g.size.z - 1) / 2;
  for (let z = Math.floor(cz - 2); z <= Math.ceil(cz + 2); z++) {
    for (let x = Math.floor(cx - 2); x <= Math.ceil(cx + 2); x++) {
      if (getCell(g, x, top, z)) return true;
    }
  }
  return false;
}

function stepSelfDestruct(w: World, damaged: Damaged): void {
  for (const t of w.tanks) {
    if (!t.alive) continue;
    if (t.selfDestructTick === null) {
      // Gun loss or a severed turret ring auto-arms. A drive-zero manual arming
      // is already counted below even if the gun survived.
      if (countType(t.turret, 'gun') > 0 && turretMounted(t)) continue;
      t.selfDestructBy = w.lastHitBy.get(t.id) ?? null;
      t.selfDestructTick = w.tick + SELF_DESTRUCT_TICKS;
      // The turret is physically gone now: drop its blocks as a tumbling chunk
      // instead of leaving a floating gun for the countdown.
      if (t.turret.cells.some(Boolean)) {
        const ctx: GridCtx = { g: t.turret, tank: t, part: 'turret' };
        const types: BlockType[] = [];
        const cells = detachDisconnected(t.turret, [], types, CHUNK_CELL_CAP);
        spawnChunk(w, ctx, cells, types);
        damaged.set(t.turret, ctx);
      }
      w.events.push({ kind: 'selfDestructArmed', id: t.id, pos: [t.x, 1, t.z], seconds: 10 });
      continue;
    }
    if (w.tick < t.selfDestructTick) continue;
    w.pendingExplosions.push({
      pos: [t.x, 0.6, t.z],
      radius: SELF_DESTRUCT_RADIUS,
      damage: SELF_DESTRUCT_DAMAGE,
      source: 'selfDestruct',
    });
    for (const [g, part] of [[t.hull, 'hull'], [t.turret, 'turret']] as const) {
      const ctx: GridCtx = { g, tank: t, part };
      const types: BlockType[] = [];
      const cells = detachDisconnected(g, [], types, CHUNK_CELL_CAP);
      spawnChunk(w, ctx, cells, types);
      damaged.set(g, ctx);
    }
    t.alive = false;
    const by = t.selfDestructBy ?? null;
    w.events.push({ kind: 'tankKilled', id: t.id, pos: [t.x, 1, t.z], by, cause: 'selfDestruct', source: 'selfDestruct' });
    creditKill(w, t, by);
    if (t.human) markPlayerDeath(w, t);
    else {
      resetAiRewards(w, t.id);
      noteAiDeath(w, t);
    }
  }
}

function stepChunks(w: World): void {
  let write = 0;
  let settledAny = false;
  for (let i = 0; i < w.chunks.length; i++) {
    const ch = w.chunks[i];
    ch.vel[1] -= 9.8 * TICK_DT;
    ch.pos = add(ch.pos, mul(ch.vel, TICK_DT));
    ch.angle += ch.spin * TICK_DT;
    if (ch.pos[1] > 0.2 && w.tick < ch.settleTick) {
      w.chunks[write++] = ch;
      continue;
    }
    settledAny = true;
    for (const cell of ch.cells) {
      w.rubble.push({
        x: ch.pos[0] + cell.off[0],
        z: ch.pos[2] + cell.off[2],
        type: cell.type,
        born: w.tick,
      });
    }
  }
  if (!settledAny) return;
  w.chunks.length = write;
  while (w.rubble.length > RUBBLE_CAP) w.rubble.shift();
  w.rubbleRev++;
  w.events.push({ kind: 'rubbleChanged' });
}

function deployMine(w: World, t: Tank): void {
  const ability = w.abilities.get(t.id);
  if (!ability || ability.id !== 'mines') return;
  if (ability.charges <= 0 || w.tick < ability.cooldownUntil) return;
  // Neutral map mines are scenery hazards; they must not consume player slots.
  if (w.mines.filter((m) => m.owner >= 0).length >= 12) return;
  ability.charges--;
  ability.cooldownUntil = w.tick + MINE_COOLDOWN_TICKS;
  const back = 2.6;
  w.mines.push({
    id: w.nextId++,
    owner: t.id,
    x: Math.max(-190, Math.min(190, t.x - Math.sin(t.heading) * back)),
    z: Math.max(-190, Math.min(190, t.z - Math.cos(t.heading) * back)),
    armedTick: w.tick + MINE_ARM_TICKS,
    untilTick: w.tick + MINE_LIFE_TICKS,
    armed: false,
  });
}

/** AI tanks use abilities with a purpose instead of a flat random roll. */
function stepAiAbilities(w: World): void {
  if (!w.rules.abilities) return;
  if (w.tick % 60 !== 0) return;
  for (const t of w.tanks) {
    if (t.human || !t.alive) continue;
    const ability = w.abilities.get(t.id);
    if (!ability || (abilityUsesCharges(ability.id) && ability.charges <= 0) || w.tick < ability.cooldownUntil) continue;
    if (ability.id !== 'mines' && ability.id !== 'caltrops' && ability.id !== 'scanner' && ability.id !== 'shield') continue;
    const brain = w.brains.get(t.id);
    if (!brain) continue;

    // Scanner is information, so use it before contact or while searching,
    // never in the middle of a confirmed close-range brawl.
    if (ability.id === 'scanner') {
      const live = w.structures.some(
        (s) => s.kind === 'beacon' && s.owner === t.id && radarDishActive(s),
      );
      if (live || (brain.mode === 'engage' && brain.debug.los)) continue;
      if (w.tick % 600 !== 0) continue;
      deployScanner(w, t);
      continue;
    }

    if (brain.targetId === null) continue;
    const target = w.tanks.find((x) => x.id === brain.targetId);
    if (!target || !target.alive) continue;
    const d = Math.hypot(target.x - t.x, target.z - t.z);
    if (d < 8 || d > 55) continue;
    const threat = w.threats.get(t.id);
    const underFire = threat !== undefined && w.tick - threat.tick < 120;

    if (ability.id === 'shield') {
      // Prefer a shield when trading fire, but still use it in a close engage.
      if (!underFire && brain.mode !== 'engage') continue;
      deployShield(w, t);
    } else if (ability.id === 'caltrops') {
      if (d > 35 || (brain.mode !== 'engage' && brain.mode !== 'reposition' && !underFire)) continue;
      deployCaltrops(w, t);
    } else {
      if (d > 38 || (brain.mode !== 'engage' && brain.mode !== 'reposition' && !underFire)) continue;
      deployMine(w, t);
    }
  }
}

function stepAiRewards(w: World): void {
  if (!w.hardMode || w.tick % 30 !== 0) return;
  const ids = w.tanks
    .filter((t) => t.alive && t.human !== true && !t.stationary && w.aiRewards.has(t.id))
    .map((t) => t.id);
  for (const id of ids) {
    const t = w.tanks.find((x) => x.id === id);
    if (!t?.alive) continue;
    const rewards = w.aiRewards.get(id);
    if (!rewards) continue;
    if (rewards.powerups.supertank) {
      usePowerup(w, t, 'supertank');
      continue;
    }
    if (rewards.powerups.bomber) {
      usePowerup(w, t, 'bomber');
      continue;
    }
    if (rewards.powerups.missile) {
      usePowerup(w, t, 'missile');
      continue;
    }
    if (rewards.powerups.artillery) usePowerup(w, t, 'artillery');
  }
}

function deployCaltrops(w: World, t: Tank): void {
  const ability = w.abilities.get(t.id);
  if (!ability || ability.id !== 'caltrops') return;
  if (ability.charges <= 0 || w.tick < ability.cooldownUntil) return;
  if (w.caltrops.length >= 10) return;
  ability.charges--;
  ability.cooldownUntil = w.tick + CALTROPS_COOLDOWN_TICKS;
  const back = 4.2;
  w.caltrops.push({
    id: w.nextId++,
    owner: t.id,
    x: Math.max(-190, Math.min(190, t.x - Math.sin(t.heading) * back)),
    z: Math.max(-190, Math.min(190, t.z - Math.cos(t.heading) * back)),
    radius: CALTROPS_RADIUS,
    untilTick: w.tick + CALTROPS_LIFE_TICKS,
  });
}

function deployScanner(w: World, t: Tank): void {
  const ability = w.abilities.get(t.id);
  if (!ability || ability.id !== 'scanner') return;
  if (w.tick < ability.cooldownUntil) return;
  const live = w.structures.filter(
    (s) => s.kind === 'beacon' && s.owner === t.id && radarDishActive(s),
  ).length;
  if (live >= 2) return;
  ability.cooldownUntil = w.tick + SCANNER_COOLDOWN_TICKS;
  const back = 4.2;
  const x = Math.max(-190, Math.min(190, t.x - Math.sin(t.heading) * back));
  const z = Math.max(-190, Math.min(190, t.z - Math.cos(t.heading) * back));
  const beacon = makeStructure(w.nextId++, 'beacon', x, z, t.id);
  beacon.untilTick = w.tick + SCANNER_LIFE_TICKS;
  w.structures.push(beacon);
  // immediate local ping for HUD feedback; the periodic scan is in awareness
  w.events.push({ kind: 'scanPing', owner: t.id, pos: [x, 0.5, z] });
}

/** A temporary energy wall in front of the user, absorbing three enemy shells. */
function deployShield(w: World, t: Tank): void {
  const ability = w.abilities.get(t.id);
  if (!ability || ability.id !== 'shield') return;
  if (w.tick < ability.cooldownUntil) return;
  ability.cooldownUntil = w.tick + SHIELD_COOLDOWN_TICKS;
  const h = t.heading;
  const cx = Math.max(-190, Math.min(190, t.x + Math.sin(h) * SHIELD_DISTANCE));
  const cz = Math.max(-190, Math.min(190, t.z + Math.cos(h) * SHIELD_DISTANCE));
  const half = SHIELD_WIDTH / 2;
  const px = Math.cos(h) * half;
  const pz = -Math.sin(h) * half;
  const ax = Math.max(-190, Math.min(190, cx + px));
  const az = Math.max(-190, Math.min(190, cz + pz));
  const bx = Math.max(-190, Math.min(190, cx - px));
  const bz = Math.max(-190, Math.min(190, cz - pz));
  w.fences.push({
    id: w.nextId++,
    ax,
    az,
    bx,
    bz,
    pylonA: 0,
    pylonB: 0,
    height: SHIELD_HEIGHT,
    owner: t.id,
    kind: 'shield',
    charges: SHIELD_HITS,
    untilTick: w.tick + SHIELD_LIFE_TICKS,
  });
}

function grantPowerup(w: World, tankId: number, id: PowerupId): void {
  if (!w.rules.rewards) return;
  const powerups = playerPowerups(w, tankId);
  if (!powerups || powerups[id]) return;
  const streak = playerStreak(w, tankId);
  if (streak !== POWERUP_THRESHOLDS[id]) return;
  // The final reward is a single shared call per match: once claimed, no
  // later kill streak can earn another.
  if (id === 'artillery' && w.artilleryUsed) return;
  powerups[id] = true;
  w.events.push({ kind: 'powerupEarned', powerup: id, streak, owner: tankId });
}

/** Credit a human kill: streak, reward thresholds, kill counter. */
function awardHumanKill(w: World, tankId: number): void {
  const p = w.players.get(tankId);
  if (!p) return;
  p.kills++;
  setPlayerStreak(w, tankId, playerStreak(w, tankId) + 1);
  grantPowerup(w, tankId, 'missile');
  grantPowerup(w, tankId, 'supertank');
  grantPowerup(w, tankId, 'bomber');
  grantPowerup(w, tankId, 'artillery');
}

/** Credit a hard-mode AI kill: streak, rewards, but no human score/lives. */
function awardAiKill(w: World, tankId: number): void {
  if (!w.hardMode) return;
  aiRewards(w, tankId);
  setPlayerStreak(w, tankId, playerStreak(w, tankId) + 1);
  grantPowerup(w, tankId, 'missile');
  grantPowerup(w, tankId, 'supertank');
  grantPowerup(w, tankId, 'bomber');
  grantPowerup(w, tankId, 'artillery');
}

function resetAiRewards(w: World, tankId: number): void {
  w.aiRewards.delete(tankId);
}

/** Shared kill attribution for direct and forced (turret-loss) kills. */
function creditKill(w: World, victim: Tank, by: number | null): void {
  const killer = by === null ? undefined : w.tanks.find((x) => x.id === by);
  if (!killer || !isHostile(w, killer, victim)) return;
  if (w.mode === 'tdm') w.teamScores[killer.team] += 1;
  if (by !== null && isHumanId(w, by)) {
    awardHumanKill(w, by);
    if (!victim.human) {
      const brain = w.brains.get(victim.id);
      addPlayerScore(w, by, brain?.kind === 'super' ? SCORE_VALUES.super : SCORE_VALUES.slow);
    }
  } else if (w.hardMode && killer.human !== true && !killer.stationary) {
    awardAiKill(w, killer.id);
  }
}

function noteAiDeath(w: World, t: Tank): void {
  if (t.team < 0 || t.team > 1 || t.stationary) return;
  if (w.brains.get(t.id)?.kind !== 'slow') return;
  w.aiDeaths[t.team]++;
  w.aiRespawnTick[t.team] = Math.max(
    w.aiRespawnTick[t.team],
    w.tick + respawnDelayTicks(w.aiDeaths[t.team]),
  );
}

/** Clear a dead human's streak/aim and schedule respawn (or end solo FFA). */
function markPlayerDeath(w: World, t: Tank): void {
  const p = w.players.get(t.id);
  if (!p) return;
  p.deaths++;
  setPlayerStreak(w, t.id, 0);
  setPlayerArtilleryAim(w, t.id, null);
  setPlayerArtilleryWatch(w, t.id, 0);
  if (w.mode === 'coop') {
    if (w.rules.lives === 0) {
      setPlayerRespawnTick(w, t.id, w.tick + respawnDelayTicks(p.deaths));
      return;
    }
    // Shared co-op life pool: every human death spends one team life.
    w.lives = Math.max(0, w.lives - 1);
    for (const ally of w.players.values()) ally.lives = w.lives;
    if (w.lives <= 0) {
      w.phase = 'over';
      w.matchWinner = 1;
    } else {
      setPlayerRespawnTick(w, t.id, w.tick + respawnDelayTicks(p.deaths));
    }
    return;
  }
  if (w.mode === 'tdm' || w.multiplayer) {
    setPlayerRespawnTick(w, t.id, w.tick + respawnDelayTicks(p.deaths));
    return;
  }
  if (w.rules.lives === 0) {
    setPlayerRespawnTick(w, t.id, w.tick + respawnDelayTicks(p.deaths));
    return;
  }
  const lives = playerLives(w, t.id) - 1;
  setPlayerLives(w, t.id, lives);
  if (lives <= 0) w.phase = 'over';
  else setPlayerRespawnTick(w, t.id, w.tick + respawnDelayTicks(p.deaths));
}

/** Consume an earned reward. Returns false when nothing was available. */
function usePowerup(w: World, t: Tank, id: PowerupId): boolean {
  if (!w.rules.rewards) return false;
  if (w.rules.air === 'ground' && (id === 'missile' || id === 'bomber')) return false;
  if (w.stormUntil > w.tick && (id === 'missile' || id === 'bomber' || id === 'artillery')) return false;
  const powerups = playerPowerups(w, t.id);
  if (!powerups || !powerups[id] || !t.alive) return false;
  const enemies = w.tanks.filter(
    (x) => x.alive && x.id !== t.id && (w.mode === 'ffa' || x.team !== t.team),
  );
  const nearest = enemies.reduce<Tank | null>((best, x) => {
    if (!best) return x;
    return Math.hypot(x.x - t.x, x.z - t.z) < Math.hypot(best.x - t.x, best.z - t.z) ? x : best;
  }, null);

  if (id === 'artillery') {
    if (w.artilleryUsed) return false;
    if (t.human === true) {
      if (playerArtilleryAim(w, t.id)) return false;
      w.artilleryUsed = true;
      powerups.artillery = false;
      setPlayerArtilleryAim(w, t.id, { x: t.x, z: t.z });
      w.events.push({ kind: 'powerupUsed', powerup: 'artillery', owner: t.id });
      return true;
    }
    if (!nearest) return false;
    w.artilleryUsed = true;
    powerups.artillery = false;
    callArtillery(w, t.id, nearest.x, nearest.z);
    w.events.push({ kind: 'powerupUsed', powerup: 'artillery', owner: t.id });
    return true;
  }

  if (id === 'missile') {
    if (!nearest) return false;
    spawnMissile(w, {
      target: { kind: 'tank', id: nearest.id, weight: 1, pos: [nearest.x, 1, nearest.z] },
      owner: t.id,
    });
  } else if (id === 'supertank') {
    const isHuman = t.human === true;
    const superTank = createEnemyTank(t.id, 'super', t.x, t.z, t.heading, t.team, isHuman);
    superTank.turretYaw = t.turretYaw;
    superTank.gunPitch = t.gunPitch;
    superTank.speed = t.speed;
    superTank.cooldown = t.cooldown;
    superTank.spawnTick = t.spawnTick;
    superTank.selfDestructTick = t.selfDestructTick;
    superTank.selfDestructBy = t.selfDestructBy ?? null;
    const at = w.tanks.findIndex((x) => x.id === t.id);
    if (at >= 0) w.tanks[at] = superTank;
    if (!isHuman) {
      const brain = w.brains.get(t.id);
      if (brain) brain.kind = 'super';
    }
    if (w.rules.abilities) {
      w.abilities.set(t.id, createAbilityRuntime(w.abilities.get(t.id)?.id ?? 'mines'));
    }
  } else {
    if (w.bomber) return false;
    const heading = nearest ? Math.atan2(nearest.x - t.x, nearest.z - t.z) : t.heading;
    const sx = Math.max(-190, Math.min(190, t.x - Math.sin(heading) * 165));
    const sz = Math.max(-190, Math.min(190, t.z - Math.cos(heading) * 165));
    const playerControlled = t.human === true;
    w.bomber = {
      id: w.nextId++,
      pos: [sx, 22, sz],
      dir: [Math.sin(heading), 0, Math.cos(heading)],
      speed: 30,
      hp: 4,
      alive: true,
      nextBomb: w.tick + 30,
      targetId: nearest?.id ?? t.id,
      owner: t.id,
      playerControlled,
      runUntilTick: playerControlled ? w.tick + 1500 : undefined,
    };
  }
  powerups[id] = false;
  w.events.push({ kind: 'powerupUsed', powerup: id, owner: t.id });
  return true;
}

/** Queue the once-per-match salvo: four volcano-style shells in a ring. */
function callArtillery(w: World, ownerId: number, x: number, z: number): void {
  const edge = w.arenaHalf - (ARTILLERY_SPREAD + ARTILLERY_BLAST_RADIUS);
  const cx = Math.max(-edge, Math.min(edge, x));
  const cz = Math.max(-edge, Math.min(edge, z));
  for (let i = 0; i < ARTILLERY_SALVO; i++) {
    const a = (i / ARTILLERY_SALVO) * Math.PI * 2;
    const sx = cx + Math.sin(a) * ARTILLERY_SPREAD;
    const sz = cz + Math.cos(a) * ARTILLERY_SPREAD;
    w.telegraphs.push({
      x: sx,
      z: sz,
      impactTick: w.tick + ARTILLERY_TELEGRAPH_TICKS + i * ARTILLERY_STAGGER_TICKS,
      radius: ARTILLERY_BLAST_RADIUS,
      kind: 'artillery',
      ownerId,
    });
    w.events.push({ kind: 'bombTelegraph', pos: [sx, 0, sz] });
  }
  setPlayerArtilleryWatch(
    w,
    ownerId,
    w.tick + ARTILLERY_TELEGRAPH_TICKS + ARTILLERY_STAGGER_TICKS * (ARTILLERY_SALVO - 1) + 30,
  );
  w.events.push({ kind: 'artilleryCalled', pos: [cx, 0, cz], owner: ownerId });
}

/** Caltrops are indiscriminate: they slow every tank inside and chew treads. */
function stepCaltrops(w: World, damaged: Damaged): void {
  if (!w.caltrops.length) return;
  const damageTick = w.tick % 30 === 0;
  for (const f of w.caltrops) {
    if (w.tick >= f.untilTick) continue;
    const owner = w.tanks.find((x) => x.id === f.owner);
    for (const t of w.tanks) {
      if (!t.alive || Math.hypot(t.x - f.x, t.z - f.z) > f.radius) continue;
      if (w.mode !== 'ffa' && owner && t.team === owner.team) continue;
      t.speed *= CALTROPS_SLOW;
      if (!damageTick) continue;
      const treads: V3[] = [];
      for (let z = 0; z < t.hull.size.z; z++)
        for (let y = 0; y < t.hull.size.y; y++)
          for (let x = 0; x < t.hull.size.x; x++)
            if (getCell(t.hull, x, y, z)?.type === 'tread') treads.push([x, y, z]);
      if (!treads.length) continue;
      for (let n = 0; n < CALTROPS_DAMAGE_BLOCKS && treads.length; n++) {
        const c = treads.splice(Math.floor(w.rng.next() * treads.length), 1)[0];
        damageCell(w, { g: t.hull, tank: t, part: 'hull' }, c, CALTROPS_DAMAGE, damaged, f.owner < 0 ? null : f.owner, 'caltrops');
      }
    }
  }
  let write = 0;
  for (const f of w.caltrops) if (w.tick < f.untilTick) w.caltrops[write++] = f;
  w.caltrops.length = write;
}

function stepMines(w: World): void {
  let write = 0;
  for (const mine of w.mines) {
    if (w.tick >= mine.untilTick) continue;
    if (!mine.armed && w.tick >= mine.armedTick) mine.armed = true;
    let triggered = false;
    if (mine.armed) {
      const owner = w.tanks.find((x) => x.id === mine.owner);
      for (const t of w.tanks) {
        if (!t.alive || t.id === mine.owner || !targetable(w, t)) continue;
        if (w.mode !== 'ffa' && owner && t.team === owner.team) continue;
        if (Math.hypot(t.x - mine.x, t.z - mine.z) <= MINE_TRIGGER_RADIUS) {
          triggered = true;
          break;
        }
      }
    }
    if (triggered) {
      w.pendingExplosions.push({
        pos: [mine.x, 0.4, mine.z],
        radius: MINE_BLAST_RADIUS,
        damage: MINE_BLAST_DAMAGE,
        source: 'mine',
        by: mine.owner < 0 ? null : mine.owner,
      });
    } else {
      w.mines[write++] = mine;
    }
  }
  w.mines.length = write;
}

function repairTank(t: Tank): void {
  let repaired = 0;
  // First bring every surviving block back to full HP.
  for (const g of [t.hull, t.turret]) {
    for (const b of g.cells) {
      if (repaired >= REPAIR_BLOCKS) break;
      if (!b) continue;
      const max = BLOCK_HP[b.type];
      if (b.hp >= max) continue;
      b.hp = Math.min(max, b.hp + 1);
      repaired++;
    }
  }
  // Then rebuild destroyed cells from the undamaged blueprint. This is what
  // lets the pad restore treads/guns/hull that were completely blown away,
  // instead of stopping once the intact core is at 100%.
  if (repaired < REPAIR_BLOCKS) {
    const grids = [
      [t.hull, t.hullBlueprint],
      [t.turret, t.turretBlueprint],
    ] as const;
    for (const [g, blueprint] of grids) {
      for (let i = 0; i < g.cells.length && repaired < REPAIR_BLOCKS; i++) {
        if (g.cells[i]) continue;
        const src = blueprint.cells[i];
        if (!src) continue;
        g.cells[i] = { type: src.type, hp: src.hp };
        g.rev++;
        repaired++;
      }
    }
  }
  if (repaired) t.systems = undefined;
}

/** Capture circles and team repair pads; TDM only. */
function stepTdmObjectives(w: World): void {
  if (w.tick % 30 === 0) {
    for (const base of w.bases) {
      for (const t of w.tanks) {
        if (!t.alive || t.team !== base.team) continue;
        if (isPilotingBomber(w, t)) continue;
        if (Math.hypot(t.x - base.repairX, t.z - base.repairZ) > base.repairRadius) continue;
        repairTank(t);
      }
    }
  }
  for (const base of w.bases) {
    const state = w.captures.find((c) => c.baseTeam === base.team);
    if (!state || state.stage >= base.stages.length) continue;
    const stage = base.stages[state.stage];
    let attackers = 0;
    let defenders = 0;
    for (const t of w.tanks) {
      if (!t.alive) continue;
      if (isPilotingBomber(w, t)) continue;
      if (Math.hypot(t.x - stage.x, t.z - stage.z) > stage.radius) continue;
      if (t.team === base.team) defenders++;
      else attackers++;
    }
    state.attackers = attackers;
    state.defenders = defenders;
    if (attackers > 0 && defenders === 0) {
      state.progress += (TICK_DT / CAPTURE_SECONDS) * (1 + 0.7 * (attackers - 1));
    } else if (defenders > 0) {
      state.progress -= TICK_DT / (CAPTURE_SECONDS * 2);
    }
    state.progress = Math.max(0, Math.min(1, state.progress));
    if (state.progress >= 1) {
      const winner = attackers > 0 ? (base.team === 0 ? 1 : 0) : null;
      if (winner !== null) {
        state.stage += 1;
        state.progress = 0;
        w.events.push({
          kind: 'baseStageCaptured',
          team: winner,
          baseTeam: base.team,
          stage: state.stage,
          stages: base.stages.length,
        });
        if (state.stage >= base.stages.length) {
          w.matchWinner = winner;
          w.phase = 'over';
          w.events.push({ kind: 'baseCaptured', team: winner, baseTeam: base.team });
        }
      } else {
        state.progress = 0;
      }
    }
  }
}

function stepDrones(w: World, damaged: Damaged): void {
  // Drone projectiles.
  const shots = w.droneShots;
  let write = 0;
  for (let si = 0; si < shots.length; si++) {
    const shot = shots[si];
    shot.life -= 1;
    shot.pos[0] += shot.dir[0] * shot.speed / 60;
    shot.pos[1] += shot.dir[1] * shot.speed / 60;
    shot.pos[2] += shot.dir[2] * shot.speed / 60;
    if (shot.life <= 0) continue;
    let hit = false;
    for (const t of w.tanks) {
      if (!t.alive || t.team === shot.team) continue;
      if (isPilotingBomber(w, t)) continue;
      if (Math.hypot(t.x - shot.pos[0], 1 - shot.pos[1], t.z - shot.pos[2]) > 1.8) continue;
      const ctx: GridCtx = { g: t.hull, tank: t, part: 'hull' };
      const cells: V3[] = [];
      for (let z = 0; z < t.hull.size.z; z++)
        for (let y = 0; y < t.hull.size.y; y++)
          for (let x = 0; x < t.hull.size.x; x++)
            if (getCell(t.hull, x, y, z)) cells.push([x, y, z]);
      if (cells.length) {
        const c = cells[Math.floor(w.rng.next() * cells.length)];
        damageCell(w, ctx, c, 2, damaged, null, 'drone');
      }
      w.events.push({ kind: 'explosion', pos: [...shot.pos], radius: 0.5, damage: 0, source: 'airburst' });
      hit = true;
      break;
    }
    if (!hit) shots[write++] = shot;
  }
  shots.length = write;

  // Shells shoot drones down.
  for (const d of w.drones) {
    if (!d.alive) continue;
    for (const sh of w.shells) {
      if (!sh.alive) continue;
      if (Math.hypot(sh.pos[0] - d.x, sh.pos[1] - d.y, sh.pos[2] - d.z) > 2.4) continue;
      sh.alive = false;
      d.hp -= 1;
      if (d.hp <= 0) {
        d.alive = false;
        const killer = w.tanks.find((t) => t.id === sh.owner);
        if (killer && killer.team !== d.team) w.teamScores[killer.team] += 1;
        if (sh.owner !== undefined && killer && killer.team !== d.team) {
          if (isHumanId(w, sh.owner)) awardHumanKill(w, sh.owner);
          else if (w.hardMode && killer.human !== true && !killer.stationary) awardAiKill(w, sh.owner);
        }
        w.events.push({ kind: 'droneKilled', id: d.id, team: d.team, by: sh.owner, pos: [d.x, d.y, d.z] });
        w.events.push({ kind: 'explosion', pos: [d.x, d.y, d.z], radius: 2, damage: 0, source: 'airburst' });
      }
      break;
    }
  }

  for (const d of w.drones) {
    if (!d.alive) continue;
    const base = w.bases.find((b) => b.team === d.baseTeam);
    const cap = w.captures.find((c) => c.baseTeam === d.baseTeam);
    if (!base || !cap) continue;
    if (!d.active) {
      if (cap.stage < d.stage) continue;
      const stage = base.stages[d.stage];
      if (!stage) continue;
      // Once a stage has fallen, its drones launch against any attacker still
      // inside the base area. Requiring an enemy to stand exactly on the stage
      // circle meant drones never woke after the player pushed on.
      const enemyInBase = w.tanks.some(
        (t) => t.alive && t.team !== d.baseTeam &&
          !isPilotingBomber(w, t) &&
          Math.hypot(t.x - base.x, t.z - base.z) <= 62,
      );
      if (!enemyInBase) continue;
      d.active = true;
      d.cooldown = w.tick + 30;
      w.events.push({ kind: 'droneLaunched', id: d.id, team: d.team, pos: [d.x, d.y, d.z] });
    }

    // Drones use the same visible-only targeting rule as base turrets, but
    // with a short 25 m envelope.
    let target: Tank | null = null;
    let best = 25;
    for (const t of w.tanks) {
      if (!t.alive || t.team === d.baseTeam || !targetable(w, t)) continue;
      if (isPilotingBomber(w, t)) continue;
      const dist = Math.hypot(t.x - d.x, t.z - d.z);
      if (dist >= best) continue;
      if (!hasLos(w, [d.x, d.y, d.z], [t.x, 1.2, t.z])) continue;
      best = dist;
      target = t;
    }
    d.targetId = target?.id ?? null;
    d.angle += d.orbitDir * 0.45 / 60;
    const stage = base.stages[Math.min(d.stage, base.stages.length - 1)];
    const orbitCenter = target ?? stage;
    const orbitR = target ? 26 : 16;
    const wantX = orbitCenter.x + Math.sin(d.angle) * orbitR;
    const wantZ = orbitCenter.z + Math.cos(d.angle) * orbitR;
    const dx = wantX - d.x;
    const dz = wantZ - d.z;
    const len = Math.hypot(dx, dz);
    const move = Math.min(len, 14 / 60);
    if (len > 1e-6) {
      d.dirX = dx / len;
      d.dirZ = dz / len;
      d.x += d.dirX * move;
      d.z += d.dirZ * move;
    }
    d.x = Math.max(-190, Math.min(190, d.x));
    d.z = Math.max(-190, Math.min(190, d.z));
    d.y += ((target ? 9 : 8) - d.y) * 0.05;

    if (target && w.tick >= d.cooldown && best <= 25) {
      const l = Math.hypot(target.x - d.x, 1.2 - d.y, target.z - d.z) || 1;
      w.droneShots.push({
        id: w.nextId++,
        droneId: d.id,
        team: d.team,
        pos: [d.x, d.y, d.z],
        dir: [(target.x - d.x) / l, (1.2 - d.y) / l, (target.z - d.z) / l],
        speed: 60,
        life: 90,
      });
      d.cooldown = w.tick + 90 + Math.floor(w.rng.next() * 60);
    }
  }
  let writeDrone = 0;
  for (const d of w.drones) if (d.alive) w.drones[writeDrone++] = d;
  w.drones.length = writeDrone;
}

function isBaseWall(s: Structure): boolean {
  return s.kind === 'baseWallX' || s.kind === 'baseWallZ';
}

function tankCollisionRadius(t: Tank): number {
  return Math.max(t.hull.size.x, t.hull.size.z) * BLOCK_SIZE * 0.45;
}

/** Ground tanks block each other; stationary emplacements push mobile tanks out. */
function separateTanks(w: World): void {
  for (let i = 0; i < w.tanks.length; i++) {
    const a = w.tanks[i];
    if (!a.alive) continue;
    for (let j = i + 1; j < w.tanks.length; j++) {
      const b = w.tanks[j];
      if (!b.alive) continue;
      if (a.stationary && b.stationary) continue;
      const ra = tankCollisionRadius(a);
      const rb = tankCollisionRadius(b);
      const min = ra + rb;
      let dx = b.x - a.x;
      let dz = b.z - a.z;
      let d = Math.hypot(dx, dz);
      if (d >= min) continue;
      if (d < 1e-5) {
        const angle = ((a.id * 37 + b.id * 91) % 360) * (Math.PI / 180);
        dx = Math.sin(angle);
        dz = Math.cos(angle);
        d = 1;
      }
      const nx = dx / d;
      const nz = dz / d;
      const overlap = min - d;
      const aShare = a.stationary ? 0 : b.stationary ? 1 : 0.5;
      const bShare = b.stationary ? 0 : a.stationary ? 1 : 0.5;
      a.x = Math.max(-w.arenaHalf + 1.5, Math.min(w.arenaHalf - 1.5, a.x - nx * overlap * aShare));
      a.z = Math.max(-w.arenaHalf + 1.5, Math.min(w.arenaHalf - 1.5, a.z - nz * overlap * aShare));
      b.x = Math.max(-w.arenaHalf + 1.5, Math.min(w.arenaHalf - 1.5, b.x + nx * overlap * bShare));
      b.z = Math.max(-w.arenaHalf + 1.5, Math.min(w.arenaHalf - 1.5, b.z + nz * overlap * bShare));
    }
  }
}

/** Solid T-base walls: tanks are pushed out, but shells still destroy blocks. */
function pushOutOfBaseWalls(w: World, t: Tank): void {
  // Treat the tank as a bounding circle and each solid wall block as an AABB.
  // Resolving against the deepest overlap and iterating converges cleanly even
  // when the tank wedges into a corner; it never flings the tank through a wall.
  const halfX = (t.hull.size.x * BLOCK_SIZE) / 2;
  const halfZ = (t.hull.size.z * BLOCK_SIZE) / 2;
  const radius = Math.hypot(halfX, halfZ) * 0.9;
  const cellHalf = BLOCK_SIZE / 2;
  const tankTop = t.hull.size.y * BLOCK_SIZE;
  const dirX = Math.sin(t.heading);
  const dirZ = Math.cos(t.heading);

  for (let iter = 0; iter < 6; iter++) {
    let bestDepth = 0;
    let bestNx = 0;
    let bestNz = 0;
    for (const s of w.structures) {
      if ((!isBaseWall(s) && !s.indestructible) || !s.grid.cells.some((c) => c)) continue;
      const sx = (s.grid.size.x * BLOCK_SIZE) / 2;
      const sz = (s.grid.size.z * BLOCK_SIZE) / 2;
      if (t.x < s.x - sx - radius || t.x > s.x + sx + radius) continue;
      if (t.z < s.z - sz - radius || t.z > s.z + sz + radius) continue;
      const x0 = Math.max(0, Math.floor((t.x - radius - s.x) / BLOCK_SIZE + s.grid.size.x / 2));
      const x1 = Math.min(s.grid.size.x - 1, Math.floor((t.x + radius - s.x) / BLOCK_SIZE + s.grid.size.x / 2));
      const z0 = Math.max(0, Math.floor((t.z - radius - s.z) / BLOCK_SIZE + s.grid.size.z / 2));
      const z1 = Math.min(s.grid.size.z - 1, Math.floor((t.z + radius - s.z) / BLOCK_SIZE + s.grid.size.z / 2));
      for (let z = z0; z <= z1; z++) {
        for (let x = x0; x <= x1; x++) {
          let solid = false;
          for (let y = 0; y < s.grid.size.y && y * BLOCK_SIZE < tankTop; y++) {
            if (getCell(s.grid, x, y, z)) { solid = true; break; }
          }
          if (!solid) continue;
          const bx = s.x + (x - s.grid.size.x / 2 + 0.5) * BLOCK_SIZE;
          const bz = s.z + (z - s.grid.size.z / 2 + 0.5) * BLOCK_SIZE;
          const nearestX = Math.max(bx - cellHalf, Math.min(t.x, bx + cellHalf));
          const nearestZ = Math.max(bz - cellHalf, Math.min(t.z, bz + cellHalf));
          const dx = t.x - nearestX;
          const dz = t.z - nearestZ;
          const d = Math.hypot(dx, dz);
          if (d >= radius) continue;
          let nx: number;
          let nz: number;
          let depth: number;
          if (d > 1e-6) {
            nx = dx / d;
            nz = dz / d;
            depth = radius - d;
          } else {
            // Centre is inside the block: eject along the shallowest face.
            const px = cellHalf + radius - Math.abs(t.x - bx);
            const pz = cellHalf + radius - Math.abs(t.z - bz);
            if (px < pz) {
              nx = t.x >= bx ? 1 : -1;
              nz = 0;
              depth = px;
            } else {
              nx = 0;
              nz = t.z >= bz ? 1 : -1;
              depth = pz;
            }
          }
          if (depth > bestDepth) {
            bestDepth = depth;
            bestNx = nx;
            bestNz = nz;
          }
        }
      }
    }
    if (bestDepth <= 0) break;
    t.x += bestNx * bestDepth;
    t.z += bestNz * bestDepth;
    // Only a near-perpendicular hit bleeds speed. Glancing hits keep their
    // momentum: the push-out already cancels the into-wall part of the motion,
    // so the tank slides along the wall instead of sticking to it.
    const into = dirX * bestNx + dirZ * bestNz;
    if (into < -0.995) t.speed *= 0.5;
  }
}

// --- the tick ---------------------------------------------------------------

export function stepWorld(w: World, commands: TankCommand[] = []): void {
  w.events.length = 0;
  if (w.phase === 'over') return; // match finished: world freezes for the results screen
  w.tick += 1;
  const damaged: Damaged = new Map();

  if (w.mode === 'tdm') {
    for (const t of w.tanks) {
      if (!t.human || !t.alive) continue;
      const order = commands[t.id]?.aiOrder;
      if (!order) continue;
      w.teamOrders.set(t.team, { order, sourceId: t.id, tick: w.tick });
      w.events.push({ kind: 'aiOrder', team: t.team, order, by: t.id });
    }
  }

  // Respawn each human after their own deathcam window. TDM auto-respawns;
  // FFA waits for a fresh fire press, as in single-player.
  if (w.phase === 'play') {
    for (let i = 0; i < w.tanks.length; i++) {
      const t = w.tanks[i];
      if (!t.human || t.alive) continue;
      const respawnTick = playerRespawnTick(w, t.id);
      if (respawnTick <= 0 || w.tick < respawnTick) continue;
      const cmd = commands[t.id];
      if (w.mode === 'ffa' && !cmd?.firePressed) continue;
      let x: number;
      let z: number;
      let heading: number;
      if (w.mode === 'tdm') {
        const spawn = baseSpawnPoint(w, t.team);
        x = spawn.x;
        z = spawn.z;
        heading = spawn.heading;
      } else if (w.ffaEdgeSpawns) {
        const spawn = ffaSpawnPoint(w);
        x = spawn.x;
        z = spawn.z;
        heading = spawn.heading;
      } else {
        const a = w.rng.next() * Math.PI * 2;
        x = Math.sin(a) * 120;
        z = Math.cos(a) * 120;
        heading = w.rng.next() * Math.PI * 2;
      }
      const fresh = createTank(t.id, x, z, heading, t.team, true);
      fresh.spawnTick = w.tick;
      w.tanks[i] = fresh;
      if (w.rules.abilities) {
        w.abilities.set(t.id, createAbilityRuntime(w.abilities.get(t.id)?.id ?? 'mines'));
      }
      setPlayerRespawnTick(w, t.id, 0);
    }
  }

  if (w.mode === 'tdm') {
    for (const t of w.tanks) {
      if (!t.stationary || t.defenseBaseTeam === undefined) continue;
      const cap = w.captures.find((c) => c.baseTeam === t.defenseBaseTeam);
      if (t.dormant && (!cap || cap.stage >= (t.defenseStage ?? 0))) {
        t.dormant = false;
        t.warmupUntil = w.tick + 90;
      }
    }
  }
  // Per-human rewards and tactical artillery. A player piloting a bomber or
  // placing artillery cannot spend another reward that tick.
  for (const t of w.tanks) {
    if (!t.human || !t.alive) continue;
    const cmd = commands[t.id];
    const piloting = w.bomber?.playerControlled === true && w.bomber.owner === t.id;
    const busy = playerArtilleryAim(w, t.id) !== null || w.tick < playerArtilleryWatch(w, t.id);
    if (cmd?.powerup && !piloting && !busy) usePowerup(w, t, cmd.powerup);
  }
  for (const t of w.tanks) {
    if (!t.human) continue;
    const aim = playerArtilleryAim(w, t.id);
    if (!aim) continue;
    const cmd = commands[t.id] ?? neutralCommand();
    if (w.stormUntil > w.tick) {
      setPlayerArtilleryAim(w, t.id, null);
      continue;
    }
    if (!t.alive || cmd.artilleryCancel) {
      setPlayerArtilleryAim(w, t.id, null);
      continue;
    }
    if (cmd.artilleryAim) {
      const edge = w.arenaHalf - (ARTILLERY_SPREAD + ARTILLERY_BLAST_RADIUS);
      aim.x = Math.max(-edge, Math.min(edge, cmd.artilleryAim.x));
      aim.z = Math.max(-edge, Math.min(edge, cmd.artilleryAim.z));
    }
    if (cmd.artilleryFire) {
      callArtillery(w, t.id, aim.x, aim.z);
      setPlayerArtilleryAim(w, t.id, null);
    }
  }
  const bomberOwner = w.bomber?.playerControlled === true ? w.bomber.owner : undefined;
  w.bomberCommand = bomberOwner !== undefined ? (commands[bomberOwner] ?? neutralCommand()) : null;

  const storming = w.stormUntil > w.tick;
  for (let i = 0; i < w.tanks.length; i++) {
    const t = w.tanks[i];
    if (!t.alive || t.dormant || (t.warmupUntil !== undefined && w.tick < t.warmupUntil)) continue;
    const brain = w.brains.get(t.id);
    const piloting = w.bomber?.playerControlled === true && w.bomber.owner === t.id;
    const busy = playerArtilleryAim(w, t.id) !== null || w.tick < playerArtilleryWatch(w, t.id);
    let cmd = t.human
      ? (piloting || busy ? neutralCommand() : (commands[t.id] ?? neutralCommand()))
      : brain ? thinkBrain(w, brain, t) : neutralCommand();
    if (storming) {
      // Ion interference: drive and turret servos run at roughly half rate.
      cmd = {
        ...cmd,
        throttle: cmd.throttle * 0.45,
        turn: cmd.turn * 0.5,
        turretYaw: cmd.turretYaw * 0.4,
        gunPitch: cmd.gunPitch * 0.4,
      };
    }
    if (t.human && cmd.selfDestruct && t.selfDestructTick === null && tankEffectiveness(t).drive <= 0) {
      t.selfDestructTick = w.tick + SELF_DESTRUCT_TICKS;
      w.events.push({ kind: 'selfDestructArmed', id: t.id, pos: [t.x, 1, t.z], seconds: 10 });
    }
    if (w.rules.abilities && cmd.deployPressed) {
      const ability = w.abilities.get(t.id);
      if (ability?.id === 'caltrops') deployCaltrops(w, t);
      else if (ability?.id === 'scanner') deployScanner(w, t);
      else if (ability?.id === 'shield') deployShield(w, t);
      else deployMine(w, t);
    }
    stepTank(t, cmd, TICK_DT, w.arenaHalf);
    t.cooldown = Math.max(0, t.cooldown - TICK_DT);
    if (cmd.fire && t.cooldown === 0 && anchorCells(t.turret, 'turret').length > 0) {
      const dir = cmd.aimDir ?? turretForward(t);
      const muzzle = turretToWorld(t, [0, BLOCK_SIZE, (t.turret.size.z / 2) * BLOCK_SIZE + 0.15]);
      w.shells.push({ id: w.nextId++, owner: t.id, pos: muzzle, dir, budget: SHELL_BUDGET, alive: true, spawnedTick: w.tick });
      const brainK = w.brains.get(t.id)?.kind;
      const cd = brainK ? AI_KNOBS[brainK].cooldown : null;
      const reload = weaponReloadMul(tankEffectiveness(t).weapon);
      t.cooldown = (cd ? cd[0] + w.rng.next() * (cd[1] - cd[0]) : SHELL_COOLDOWN) * reload * t.stats.fireRateMul;
      w.events.push({ kind: 'fire', pos: muzzle, dir, owner: t.id });
    }
  }

  stepShells(w, damaged);
  stepDirector(w);
  stepVolcano(w);
  stepSky(w);
  if (w.scanOutages.length && w.tick % 60 === 0) {
    w.scanOutages = w.scanOutages.filter((o) => o.untilTick > w.tick);
  }
  stepAiAbilities(w);
  stepAiRewards(w);
  stepMines(w);
  // scan towers ping everyone onto every radar while they stand
  if (w.tick % 600 === 0) {
    for (const s of w.structures) {
      if (s.kind === 'scan' && radarDishActive(s)) {
        w.events.push({ kind: 'scanPing', pos: [s.x, 0.5, s.z] });
        break;
      }
    }
  }
  stepExplosions(w, damaged);
  separateTanks(w);
  // T-base walls are solid to tanks; shell fire still opens holes.
  for (const t of w.tanks) {
    if (t.alive) pushOutOfBaseWalls(w, t);
  }
  // ramming: only blocks overlapping the tank's rotated hull footprint and
  // vertical body are knocked loose. Contacted pieces become falling chunks;
  // unsupported pieces above them detach through the normal integrity pass.
  for (const t of w.tanks) {
    if (!t.alive || Math.abs(t.speed) < 0.5) continue;
    const halfX = (t.hull.size.x * BLOCK_SIZE) / 2;
    const halfZ = (t.hull.size.z * BLOCK_SIZE) / 2;
    const reach = Math.hypot(halfX, halfZ) + BLOCK_SIZE;
    const tankTop = t.hull.size.y * BLOCK_SIZE;
    for (const s of w.structures) {
      if (isBaseWall(s) || s.indestructible) continue;
      const hx = (s.grid.size.x * BLOCK_SIZE) / 2 + reach;
      const hz = (s.grid.size.z * BLOCK_SIZE) / 2 + reach;
      if (Math.abs(t.x - s.x) > hx || Math.abs(t.z - s.z) > hz) continue;
      const lx = t.x - s.x;
      const lz = t.z - s.z;
      const x0 = Math.max(0, Math.floor((lx - reach) / BLOCK_SIZE + s.grid.size.x / 2));
      const x1 = Math.min(s.grid.size.x - 1, Math.ceil((lx + reach) / BLOCK_SIZE + s.grid.size.x / 2));
      const z0 = Math.max(0, Math.floor((lz - reach) / BLOCK_SIZE + s.grid.size.z / 2));
      const z1 = Math.min(s.grid.size.z - 1, Math.ceil((lz + reach) / BLOCK_SIZE + s.grid.size.z / 2));
      const touched: V3[] = [];
      for (let z = z0; z <= z1; z++) {
        for (let x = x0; x <= x1; x++) {
          for (let y = 0; y < s.grid.size.y; y++) {
            if (y * BLOCK_SIZE >= tankTop) break;
            if (!getCell(s.grid, x, y, z)) continue;
            const wx = s.x + (x - s.grid.size.x / 2 + 0.5) * BLOCK_SIZE;
            const wz = s.z + (z - s.grid.size.z / 2 + 0.5) * BLOCK_SIZE;
            const lp = worldToHull(t, [wx, 0, wz]);
            if (Math.abs(lp[0]) <= halfX + BLOCK_SIZE * 0.5 &&
                Math.abs(lp[2]) <= halfZ + BLOCK_SIZE * 0.5) {
              touched.push([x, y, z]);
            }
          }
        }
      }
      if (!touched.length) continue;
      const ctx: GridCtx = { g: s.grid, structure: s };
      const types: BlockType[] = [];
      const chunks: V3[] = [];
      for (const c of touched) {
        const b = getCell(s.grid, c[0], c[1], c[2]);
        if (b?.type === 'ammo') {
          w.pendingExplosions.push({
            pos: cellWorld(ctx, c),
            radius: EXPLOSION_RADIUS,
            damage: EXPLOSION_DAMAGE,
            source: 'ammo',
            by: t.id,
          });
        } else {
          chunks.push(c);
          types.push(b?.type ?? 'hull');
        }
        setCell(s.grid, c[0], c[1], c[2], null);
      }
      damaged.set(s.grid, ctx);
      spawnChunk(w, ctx, chunks, types);
      t.speed *= 0.85; // plowing through costs momentum, not a stop
    }
    // Energy fences hard-stop tanks, except a deployed shield owner and a
    // base gate's defending team.
    for (const f of w.fences) {
      if (!fenceAlive(w, f)) continue;
      if (f.owner === t.id) continue;
      if (f.passTeam !== undefined && t.team === f.passTeam) continue;
      const push = fencePush(f, t.x, t.z, (t.hull.size.z * BLOCK_SIZE) / 2);
      if (push) {
        t.x += push.x;
        t.z += push.z;
        t.speed *= 0.5;
      }
    }
  }
  // lava pools burn tanks standing in them (1 hp / 0.5 s)
  if (w.tick % 30 === 0) {
    for (const pool of w.lavaPools) {
      if (w.tick >= pool.untilTick) continue;
      for (const t of w.tanks) {
        if (!t.alive || Math.hypot(t.x - pool.x, t.z - pool.z) > pool.radius) continue;
        const occupied: V3[] = [];
        for (let z = 0; z < t.hull.size.z; z++)
          for (let y = 0; y < t.hull.size.y; y++)
            for (let x = 0; x < t.hull.size.x; x++)
              if (getCell(t.hull, x, y, z)) occupied.push([x, y, z]);
        if (occupied.length) {
          for (let n = 0; n < LAVA_DAMAGE_BLOCKS && occupied.length; n++) {
            const c = occupied.splice(Math.floor(w.rng.next() * occupied.length), 1)[0];
            damageCell(w, { g: t.hull, tank: t, part: 'hull' }, c, LAVA_DAMAGE, damaged, null, 'volcano');
          }
        }
      }
    }
    let write = 0;
    for (const p of w.lavaPools) if (w.tick < p.untilTick) w.lavaPools[write++] = p;
    w.lavaPools.length = write;
  }
  stepCaltrops(w, damaged);
  stepDrones(w, damaged);
  stepIntegrity(w, damaged);
  stepSelfDestruct(w, damaged);
  stepChunks(w);
  stepAwareness(w);
  if (w.mode === 'tdm') stepTdmObjectives(w);

  // scoring from events (player kills/credits only)
  for (const ev of w.events) {
    if (ev.kind === 'blockDestroyed' && ev.by !== null && isHumanId(w, ev.by)) {
      addPlayerScore(w, ev.by, SCORE_VALUES.block);
    } else if (ev.kind === 'kill' && ev.by !== null && isHumanId(w, ev.by)) {
      addPlayerScore(w, ev.by, ev.what === 'bomber' ? SCORE_VALUES.bomber : SCORE_VALUES.missile);
    }
  }
  for (const t of w.tanks) {
    if (!t.human || w.rules.lives === 0) continue;
    while (playerScore(w, t.id) >= playerNextLifeAt(w, t.id)) {
      if (w.mode === 'coop') {
        w.lives++;
        for (const ally of w.players.values()) ally.lives = w.lives;
      } else {
        const p = w.players.get(t.id);
        if (p) p.lives++;
        if (t.id === 0) w.lives++;
      }
      setPlayerNextLifeAt(w, t.id, playerNextLifeAt(w, t.id) + 10000);
    }
  }
  while (w.rubble.length > RUBBLE_CAP) {
    w.rubble.shift();
    w.rubbleRev++;
  }
  if (w.phase === 'play' && w.rules.objective === 'score') {
    if (w.mode === 'tdm') {
      const winner = w.teamScores[0] >= w.rules.killTarget ? 0
        : w.teamScores[1] >= w.rules.killTarget ? 1 : null;
      if (winner !== null) {
        w.matchWinner = winner;
        w.phase = 'over';
        w.events.push({ kind: 'matchEnd' });
      }
    } else {
      for (const p of w.players.values()) {
        if (p.kills < w.rules.killTarget) continue;
        w.matchWinner = p.tankId;
        w.phase = 'over';
        w.events.push({ kind: 'matchEnd' });
        break;
      }
    }
  }
  if (w.phase === 'play' && w.rules.objective === 'standard' && w.matchTicks > 0 &&
      w.tick >= w.matchTicks) {
    w.phase = 'over';
    w.events.push({ kind: 'matchEnd' });
  }
}

/** Stable hash of world state — the determinism gate compares these. */
export function hashWorld(w: World): string {
  const parts: string[] = [`${w.seed}|${w.mode}|${encodeRules(w.rules)}|${w.wave}:${w.waveState}|${w.multiplayer ? 1 : 0}|${w.hardMode ? 1 : 0}|${w.tick}|${w.rng.state()}|${w.score}|${w.lives}|${w.teamScores[0]}:${w.teamScores[1]}|${w.aiDeaths[0]}:${w.aiDeaths[1]}|${w.aiRespawnTick[0]}:${w.aiRespawnTick[1]}|${w.playerStreak}|${w.powerups.missile ? 1 : 0}${w.powerups.supertank ? 1 : 0}${w.powerups.bomber ? 1 : 0}${w.powerups.artillery ? 1 : 0}|${w.artilleryUsed ? 1 : 0}|${w.artilleryAim ? `${w.artilleryAim.x.toFixed(3)},${w.artilleryAim.z.toFixed(3)}` : '-'}|${w.artilleryWatchUntil}|${w.matchWinner ?? -1}|${w.captures.map((c) => `${c.baseTeam}:${c.stage}:${c.progress.toFixed(4)}`).join(',')}|${w.drones.filter((d) => d.active && d.alive).length}|${w.droneShots.length}|${w.phase}`];
  for (const t of w.tanks) {
    parts.push(
      [t.id, t.team, t.human ? 1 : 0, t.x, t.z, t.heading, t.speed, t.turretYaw, t.gunPitch, t.hull.rev, t.turret.rev, t.alive ? 1 : 0, t.selfDestructTick ?? -1, t.selfDestructBy ?? -1]
        .map((n) => n.toFixed(6))
        .join(','),
    );
  }
  for (const [id, p] of [...w.players.entries()].sort((a, b) => a[0] - b[0])) {
    const pu = `${p.powerups.missile ? 1 : 0}${p.powerups.supertank ? 1 : 0}${p.powerups.bomber ? 1 : 0}${p.powerups.artillery ? 1 : 0}`;
    const aim = p.artilleryAim ? `${p.artilleryAim.x.toFixed(3)},${p.artilleryAim.z.toFixed(3)}` : '-';
    parts.push(`p${id}:${p.score}:${p.lives}:${p.streak}:${p.kills}:${p.deaths}:${p.respawnTick}:${p.nextLifeAt}:${pu}:${aim}:${p.artilleryWatchUntil}`);
  }
  for (const [id, r] of [...w.aiRewards.entries()].sort((a, b) => a[0] - b[0])) {
    const pu = `${r.powerups.missile ? 1 : 0}${r.powerups.supertank ? 1 : 0}${r.powerups.bomber ? 1 : 0}${r.powerups.artillery ? 1 : 0}`;
    parts.push(`ai${id}:${r.streak}:${pu}`);
  }
  for (const s of w.structures) parts.push(`${s.id}:${s.grid.rev}`);
  for (const [oid, m] of [...w.awareness.entries()].sort((a, b) => a[0] - b[0])) {
    for (const [tid, k] of [...m.entries()].sort((a, b) => a[0] - b[0])) {
      parts.push(`a${oid}:${tid}:${k.tick}:${k.source}`);
    }
  }
  for (const [id, b] of [...w.brains.entries()].sort((a, b) => a[0] - b[0])) {
    parts.push(`b${id}:${b.mode}:${b.targetId}:${b.shotsAtContact}:${b.playerTracker ? 1 : 0}`);
  }
  parts.push(
    `rub${w.rubble.length}:${w.rubbleRev}`,
    `chk${w.chunks.length}`,
    `shl${w.shells.length}`,
    `mis${w.missiles.length}`,
    `dfs${w.defenseShots.length}`,
    `bmb${w.bomber ? 1 : 0}`,
    `mine${w.mines.map((m) => `${m.id}:${m.x.toFixed(3)}:${m.z.toFixed(3)}:${m.armed ? 1 : 0}`).join(',')}`,
    `cal${w.caltrops.map((c) => `${c.id}:${c.x.toFixed(3)}:${c.z.toFixed(3)}`).join(',')}`,
    `abil${[...w.abilities.entries()].sort((a, b) => a[0] - b[0]).map(([id, a]) => `${id}:${a.id}:${a.charges}:${a.cooldownUntil}`).join(',')}`,
    `tel${w.telegraphs.length}`,
    `vol${w.volcano.state}`,
    `lava${w.lavaPools.length}`,
    `sky${w.stormChance.toFixed(3)}:${w.meteorShower ? w.meteorShower.spawned : -1}:${w.coopWingmanId ?? -1}:${w.coopWingmanRespawnTick}`,
    `radar${w.scanOutages.filter((o) => o.untilTick > w.tick).map((o) => `${o.x.toFixed(3)}:${o.z.toFixed(3)}:${o.untilTick}`).join(',')}`,
    `fen${w.fences.filter((f) => fenceAlive(w, f)).length}`,
    `threat${[...w.threats.entries()].sort((a, b) => a[0] - b[0]).map(([id, v]) => `${id}:${v.tick}:${v.from}`).join(',')}`,
    `incoming${[...w.incomingFire.entries()].sort((a, b) => a[0] - b[0]).map(([id, attackers]) => `${id}:${[...attackers.entries()].sort((a, b) => a[0] - b[0]).map(([from, tick]) => `${from}.${tick}`).join(',')}`).join(',')}`,
    `spawn${w.nextSpawnTick}:${w.nextSuperTick}:${w.nextMissileTick}:${w.nextBomberVolleyTick}:${w.nextSuperVolleyTick}`,
  );
  for (const m of w.missiles) {
    parts.push(`m${m.id}:${m.pos.map((n) => n.toFixed(3))}:${m.dir.map((n) => n.toFixed(3))}:${m.targetKind}:${m.targetId}:${m.mode}:${m.acquireRange}:${m.scale}:${m.tracking ? 1 : 0}:${m.age}:${m.maxAge}:${m.interceptTick ?? -1}:${m.interceptorId ?? -1}:${m.defenseShotsFired}:${m.nextDefenseShotTick}:${m.lastDefenseTick}`);
  }
  for (const shot of w.defenseShots) {
    parts.push(`d${shot.id}:${shot.pos.map((n) => n.toFixed(3))}:${shot.dir.map((n) => n.toFixed(3))}:${shot.ownerId}:${shot.missileId}:${shot.canHit ? 1 : 0}:${shot.life.toFixed(3)}`);
  }
  if (w.bomber) parts.push(`b${w.bomber.id}:${w.bomber.pos.map((n) => n.toFixed(3))}:${w.bomber.targetId}`);
  const s = parts.join(';');
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}