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
import type { BlockType } from '../grid';
import type { StructureKind } from '../structure';
import type { MatchRules } from '../rules';

export const PROTOCOL_VERSION = 7;

/** Stable room seed: everyone who joins the same code gets the same world. */
export function roomSeed(code: string): number {
  const text = code.toUpperCase();
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) || 42;
}

export const PLAYER_COLORS = [
  0x39ff6b, 0x35e0ff, 0xffaa33, 0xff6bd6,
  0x9d7bff, 0xffe36b, 0x6bffb0, 0xff7b6b,
] as const;

export interface PlayerInfo {
  id: number;
  name: string;
  /** Per-player edge/radar hue, distinct in FFA. */
  color: number;
  /** FFA keeps everyone on team 0; hostility is by tank id. */
  team: number;
  /** Chosen lobby loadout; null when abilities are disabled or not chosen. */
  ability: AbilityId | null;
}

export interface LobbyState {
  players: PlayerInfo[];
  capacity: number;
  /** Wall-clock epoch ms when the countdown ends, or null while waiting. */
  countdownEndsAt: number | null;
  mode: 'ffa' | 'tdm' | 'coop';
  map: MapId;
  rules: MatchRules;
  /** Player ids that are ready. */
  ready: number[];
  hostId: number;
}

export interface RoomConfig {
  seed: number;
  map: MapId;
  ability: AbilityId;
  mode: 'ffa' | 'tdm' | 'coop';
  /** Mutators; omitted fields use the standard rules. */
  rules?: MatchRules;
  /** Number of human slots created when the room starts (2–8). */
  playerCount: number;
}

export type TankKind = 'player' | 'slow' | 'super' | 'turret';

export interface TankStatus {
  hull: number;
  core: number;
  drive: number;
  weapon: number;
}

export interface TankSnapshot {
  id: number;
  human: boolean;
  kind: TankKind;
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
  status: TankStatus;
}

export interface PlayerSnapshot {
  id: number;
  name: string;
  color: number;
  team: number;
  score: number;
  lives: number;
  streak: number;
  kills: number;
  deaths: number;
  respawnTick: number;
  powerups: { missile: boolean; supertank: boolean; bomber: boolean; artillery: boolean };
  ability: { id: AbilityId; charges: number; cooldownUntil: number } | null;
  /** Local artillery aiming state; only the owning player uses it. */
  artilleryAim: { x: number; z: number } | null;
  artilleryWatchUntil: number;
  threat: { tick: number; from: number } | null;
  lastHitSource: string | null;
}

export interface MissileSnapshot {
  id: number;
  x: number;
  y: number;
  z: number;
  dirX: number;
  dirY: number;
  dirZ: number;
  targetId: number | null;
  targetKind: 'tank' | 'bomber';
  owner?: number;
  scale: number;
  mode: 'cruise' | 'attack';
}

export interface ShellSnapshot {
  id: number;
  owner: number;
  x: number;
  y: number;
  z: number;
  dirX: number;
  dirY: number;
  dirZ: number;
}

export interface MineSnapshot {
  id: number;
  owner: number;
  x: number;
  z: number;
  armed: boolean;
  untilTick: number;
}

export interface CaltropSnapshot {
  id: number;
  owner: number;
  x: number;
  z: number;
  radius: number;
  untilTick: number;
}

export interface FenceSnapshot {
  id: number;
  owner?: number;
  ax: number;
  az: number;
  bx: number;
  bz: number;
  height: number;
  kind?: 'shield' | 'gate';
  charges?: number;
  untilTick?: number;
  passTeam?: number;
}

export interface DroneSnapshot {
  id: number;
  team: number;
  x: number;
  y: number;
  z: number;
  dirX: number;
  dirZ: number;
  active: boolean;
  alive: boolean;
}

export interface TelegraphSnapshot {
  x: number;
  z: number;
  impactTick: number;
  radius: number;
  kind: 'bomb' | 'volcano' | 'meteor' | 'artillery' | 'crush';
  ownerId?: number;
  sx?: number;
  sy?: number;
  sz?: number;
  startTick?: number;
}

export interface LavaSnapshot {
  x: number;
  z: number;
  radius: number;
  markerRadius: number;
  untilTick: number;
}

export interface BomberSnapshot {
  id: number;
  x: number;
  y: number;
  z: number;
  dirX: number;
  dirZ: number;
  alive: boolean;
  owner: number | null;
  playerControlled: boolean;
  runUntilTick: number;
  aimX: number | null;
  aimZ: number | null;
}

export interface GridCellSnapshot {
  type: BlockType;
  hp: number;
}

export interface GridCellChange {
  index: number;
  remove?: boolean;
  type?: BlockType;
  hp?: number;
}

export interface GridDelta {
  kind: 'tank' | 'structure';
  id: number;
  part?: 'hull' | 'turret';
  changes?: GridCellChange[];
  reset?: { size: [number, number, number]; cells: (GridCellSnapshot | null)[] };
  structure?: { kind: StructureKind; x: number; z: number };
}

export interface CaptureSnapshot {
  baseTeam: number;
  stage: number;
  progress: number;
  attackers: number;
  defenders: number;
}

export interface Snapshot {
  tick: number;
  phase: 'play' | 'over';
  players: PlayerSnapshot[];
  tanks: TankSnapshot[];
  missiles: MissileSnapshot[];
  shells: ShellSnapshot[];
  /** Omitted when unchanged since the previous snapshot. */
  mines?: MineSnapshot[];
  caltrops?: CaltropSnapshot[];
  fences: FenceSnapshot[];
  drones: DroneSnapshot[];
  telegraphs: TelegraphSnapshot[];
  lavaPools: LavaSnapshot[];
  bomber: BomberSnapshot | null;
  gridDeltas: GridDelta[];
  captures: CaptureSnapshot[];
  stormUntil: number;
  volcanoState: 'dormant' | 'rumble' | 'erupt' | 'cooldown';
  wave: number;
  waveState: 'preparing' | 'active' | 'cleared';
  teamScores: [number, number];
  matchWinner: number | null;
  /** Highest command sequence applied for each player this snapshot. */
  acked: Record<number, number>;
  events: SimEvent[];
}

export type ClientMessage =
  | { type: 'join'; version: number; name: string; token?: string }
  | { type: 'input'; seq: number; command: TankCommand }
  | { type: 'ping' }
  | { type: 'ability'; ability: AbilityId | null }
  | { type: 'ready'; ready: boolean }
  | { type: 'leave' };

export type ServerMessage =
  | { type: 'welcome'; protocol: number; playerId: number; config: RoomConfig; players: PlayerInfo[] }
  | { type: 'playerJoined'; player: PlayerInfo }
  | { type: 'playerLeft'; playerId: number }
  | { type: 'lobby'; lobby: LobbyState }
  | { type: 'started'; tick: number }
  | { type: 'rematch' }
  | { type: 'rehost'; mode: 'ffa' | 'tdm' | 'coop'; map: MapId; ability: AbilityId; players: number; rules: MatchRules }
  | { type: 'snapshot'; snapshot: Snapshot }
  | { type: 'matchEnd'; winner: number | null }
  | { type: 'error'; message: string };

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
  const rawDir = input.aimDir;
  let aimDir: [number, number, number] | undefined;
  if (rawDir && rawDir.every((v) => Number.isFinite(v))) {
    const len = Math.hypot(rawDir[0], rawDir[1], rawDir[2]);
    if (len > 1e-4) aimDir = [rawDir[0] / len, rawDir[1] / len, rawDir[2] / len];
  }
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
    aiOrder: input.aiOrder === 'follow' || input.aiOrder === 'capture' || input.aiOrder === 'defend'
      ? input.aiOrder
      : undefined,
    aimDir,
  };
}
