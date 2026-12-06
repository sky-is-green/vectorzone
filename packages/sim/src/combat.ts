/**
 * Combat data (PLAN §5.2, BUILD M3): one tunable file. A shell carries a
 * penetration budget; entering a block costs budget by type. Enough budget
 * on a side hit = a tunnel clean through — blow-through.
 */
import type { BlockType } from './grid';
import type { V3 } from './raycast';
import type { AiOrder } from './tank';

export const SHELL_SPEED = 120; // m/s
export const SHELL_COOLDOWN = 0.9; // s
export const SHELL_BUDGET = 6; // penetration units
export const SPLASH_DAMAGE = 1; // hp to 6-neighbours of a destroyed cell
export const EXPLOSION_RADIUS = 2.5; // m
export const EXPLOSION_DAMAGE = 3;
export const RUBBLE_CAP = 400;
export const CHUNK_SETTLE_TICKS = 72; // 1.2 s of tumble before settling
/** Visual debris safety cap per chunk. Large pines are ~2,100 cells; this
 * leaves the intact severed canopy to tumble as one recognizable tree body
 * while still guarding against pathological grids. */
export const CHUNK_CELL_CAP = 4096;
export const MATCH_TICKS = 36000; // 10 minutes
export const VOLCANO_FINAL_TICKS = 7200; // erupts only in the final 2 minutes
export const BOMB_DROP_TICKS = 45; // bomber denies its flight path

export const PEN_COST: Record<BlockType, number> = {
  hull: 2,
  tread: 2,
  gun: 1.5,
  engine: 2,
  core: 3,
  ammo: 1,
  scanner: 5, // reinforced: a standard shell can only breach one course
};

export interface Shell {
  id: number;
  owner: number;
  pos: V3;
  dir: V3;
  budget: number;
  alive: boolean;
  /** Tick the shell was fired; it stays at the muzzle for that tick. */
  spawnedTick?: number;
  /** Tanks already struck by this shell, so audio fires once per contact. */
  hitTanks?: number[];
}

export interface Blast {
  pos: V3;
  radius: number;
  damage: number;
  source: 'ammo' | 'missile' | 'bomb' | 'volcano' | 'meteor' | 'artillery' | 'selfDestruct' | 'mine' | 'caltrops' | 'drone' | 'crush';
  by?: number | null;
}

export const VOLCANO_BLAST_RADIUS = 7;
export const VOLCANO_BLAST_DAMAGE = 6;
/** Final kill-streak: one match-wide four-shot bombardment (no lava). */
export const ARTILLERY_SALVO = 4;
export const ARTILLERY_SPREAD = 9; // salvo points sit this far from the chosen centre
export const ARTILLERY_BLAST_RADIUS = 6.5;
export const ARTILLERY_BLAST_DAMAGE = 7;
export const ARTILLERY_TELEGRAPH_TICKS = 100; // 1.67 s from call to first shell
export const ARTILLERY_STAGGER_TICKS = 12; // shells walk around the ring
export const LAVA_RADIUS = 6;
export const LAVA_TICKS = 2400; // 40 s
export const LAVA_DAMAGE = 3;
export const LAVA_DAMAGE_BLOCKS = 8;
export const SELF_DESTRUCT_TICKS = 600; // 10 s
export const SELF_DESTRUCT_RADIUS = 8;
export const SELF_DESTRUCT_DAMAGE = 8;
export const RESPAWN_TICKS = 180; // 3 s deathcam / spectator window
/** Each death adds one second to the next respawn, capped at five deaths. */
export const RESPAWN_DEATH_PENALTY_TICKS = 60;
export const RESPAWN_DEATH_PENALTY_CAP = 5;

/** 3 s base + 1 s per death, capped at +5 s (8 s total). */
export function respawnDelayTicks(deaths: number): number {
  const penalty = Math.max(0, Math.min(deaths, RESPAWN_DEATH_PENALTY_CAP));
  return RESPAWN_TICKS + penalty * RESPAWN_DEATH_PENALTY_TICKS;
}

export type SimEvent =
  | { kind: 'fire'; pos: V3; dir: V3; owner: number }
  | { kind: 'defenseFire'; pos: V3; dir: V3; owner: number; missileId: number; shotNumber: number; canHit: boolean }
  | { kind: 'defenseVolley'; defenderId: number; count: number; pos: V3 }
  | { kind: 'shellImpact'; pos: V3; surface?: 'tank' | 'structure' | 'fence' | 'ground' }
  | { kind: 'tankHit'; id: number; pos: V3; by: number | null }
  | { kind: 'blockDestroyed'; pos: V3; by: number | null; material?: 'metal' | 'wood' | 'stone' }
  | { kind: 'explosion'; pos: V3; radius: number; damage: number; source: Blast['source'] | 'airburst' }
  | { kind: 'chunkDetached'; id: number; pos?: V3; material?: 'metal' | 'wood' | 'stone' }
  | { kind: 'tankKilled'; id: number; pos: V3; by: number | null; cause?: 'core' | 'selfDestruct'; source?: 'shell' | Blast['source'] }
  | { kind: 'selfDestructArmed'; id: number; pos: V3; seconds: number }
  | { kind: 'kill'; id: number; what: 'missile' | 'bomber'; by: number | null }
  | { kind: 'scanPing'; owner?: number; pos?: V3 }
  | { kind: 'radarDown'; pos: V3; by: number | null }
  | { kind: 'bomberInbound'; pos: V3 }
  | { kind: 'superSpawn'; pos: V3 }
  | { kind: 'volcanoRumble' }
  | { kind: 'volcanoErupt' }
  | { kind: 'ionStorm' }
  | { kind: 'waveStart'; wave: number; enemies: number }
  | { kind: 'waveCleared'; wave: number }
  | { kind: 'coopWingman'; pos: V3 }
  | { kind: 'meteorInbound'; pos: V3 }
  | { kind: 'missileLock'; id: number; pos: V3; targetId?: number }
  | { kind: 'matchEnd' }
  | { kind: 'bombTelegraph'; pos: V3 }
  | { kind: 'powerupEarned'; powerup: 'missile' | 'supertank' | 'bomber' | 'artillery'; streak: number; owner?: number }
  | { kind: 'powerupUsed'; powerup: 'missile' | 'supertank' | 'bomber' | 'artillery'; owner?: number }
  | { kind: 'artilleryCalled'; pos: V3; owner?: number }
  | { kind: 'baseCaptured'; team: number; baseTeam: number }
  | { kind: 'baseStageCaptured'; team: number; baseTeam: number; stage: number; stages: number }
  | { kind: 'droneLaunched'; id: number; team: number; pos: V3 }
  | { kind: 'droneKilled'; id: number; team: number; by: number | null; pos: V3 }
  | { kind: 'aiOrder'; team: number; order: AiOrder; by: number }
  | { kind: 'rubbleChanged' };