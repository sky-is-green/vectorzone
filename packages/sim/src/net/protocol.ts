/**
 * Wire protocol for the FFA multiplayer scaffold. Pure data: the browser
 * client and the Node room server share these types. The host is always
 * authoritative; clients only send commands.
 */
import type { TankCommand } from '../tank';
import type { SimEvent } from '../combat';
import type { MapId } from '../maps';
import type { AbilityId } from '../abilities';
import type { PowerupId } from '../powerups';

export const PROTOCOL_VERSION = 1;

export interface PlayerInfo {
  id: number;
  name: string;
  /** FFA keeps everyone on team 0; hostility is by tank id. */
  team: number;
}

export interface RoomConfig {
  seed: number;
  map: MapId;
  ability: AbilityId;
  /** Number of human slots created when the room starts (2–8). */
  playerCount: number;
}

export interface TankSnapshot {
  id: number;
  human: boolean;
  team: number;
  x: number;
  z: number;
  heading: number;
  speed: number;
  turretYaw: number;
  gunPitch: number;
  alive: boolean;
  /** Grid revisions let a client know when its block visuals need a resync. */
  hullRev: number;
  turretRev: number;
}

export interface PlayerSnapshot {
  id: number;
  score: number;
  lives: number;
  streak: number;
  kills: number;
  deaths: number;
  respawnTick: number;
  powerups: { missile: boolean; supertank: boolean; bomber: boolean; artillery: boolean };
}

export interface MissileSnapshot {
  id: number;
  x: number;
  y: number;
  z: number;
  dirX: number;
  dirZ: number;
  targetId: number | null;
  targetKind: 'tank' | 'bomber';
  owner?: number;
  scale: number;
  mode: 'cruise' | 'attack';
}

export interface Snapshot {
  tick: number;
  phase: 'play' | 'over';
  players: PlayerSnapshot[];
  tanks: TankSnapshot[];
  missiles: MissileSnapshot[];
  teamScores: [number, number];
  matchWinner: number | null;
  /** Highest command sequence applied for each player this snapshot. */
  acked: Record<number, number>;
  events: SimEvent[];
}

export type ClientMessage =
  | { type: 'join'; version: number; name: string }
  | { type: 'input'; seq: number; command: TankCommand }
  | { type: 'leave' };

export type ServerMessage =
  | { type: 'welcome'; protocol: number; playerId: number; config: RoomConfig; players: PlayerInfo[] }
  | { type: 'playerJoined'; player: PlayerInfo }
  | { type: 'playerLeft'; playerId: number }
  | { type: 'snapshot'; snapshot: Snapshot }
  | { type: 'matchEnd'; winner: number | null };

const POWERUPS: readonly PowerupId[] = ['missile', 'supertank', 'bomber', 'artillery'];

function axis(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  return Math.max(-1, Math.min(1, value));
}

function flag(value: unknown): boolean {
  return value === true;
}

/** Never trust a client command: clamp axes, booleans, and reward ids. */
export function sanitizeCommand(input: TankCommand): TankCommand {
  const powerup = POWERUPS.includes(input.powerup as PowerupId)
    ? (input.powerup as PowerupId)
    : undefined;
  const aim = input.artilleryAim;
  const artilleryAim = aim &&
    Number.isFinite(aim.x) &&
    Number.isFinite(aim.z)
    ? { x: aim.x, z: aim.z }
    : undefined;
  return {
    throttle: axis(input.throttle),
    turn: axis(input.turn),
    turretYaw: axis(input.turretYaw),
    gunPitch: axis(input.gunPitch),
    fire: flag(input.fire),
    firePressed: flag(input.firePressed),
    deploy: flag(input.deploy),
    deployPressed: flag(input.deployPressed),
    selfDestruct: flag(input.selfDestruct),
    powerup,
    artilleryAim,
    artilleryFire: flag(input.artilleryFire),
    artilleryCancel: flag(input.artilleryCancel),
  };
}
