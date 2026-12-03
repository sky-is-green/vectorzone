/**
 * Arena presets. FOREST is the tree map, BATTLEGROUND is the open hazard map,
 * and MAZE is a fixed indestructible corridor layout for pathfinding and duels.
 */
import { SOLID_PLACEMENTS } from './arena';
import { MAZE_LAYOUT } from './maze-layout';
import type { StructureKind } from './structure';
import type { Fence } from './fence';

export type MapId = 'classic' | 'battleground' | 'maze';

export interface Placement {
  kind: StructureKind;
  x: number;
  z: number;
  indestructible?: boolean;
  /** MAZE spawn corridor walls are omitted in TDM, where bases own the outside. */
  ffaSpawnOnly?: boolean;
}

export interface MapSpawn {
  x: number;
  z: number;
  heading: number;
}

export interface SkyProfile {
  storm: boolean;
  meteors: boolean;
  volcano: boolean;
}

export interface MapDef {
  id: MapId;
  label: string;
  placements: Placement[];
  fences: Fence[];
  sky: SkyProfile;
  /** Fixed FFA spawn list; falls back to the shared perimeter spawns. */
  spawns?: MapSpawn[];
}

const solids = (): Placement[] =>
  SOLID_PLACEMENTS.map((p) => ({ kind: p.kind, x: p.x, z: p.z }));

const fence = (id: number, ax: number, az: number, bx: number, bz: number, pa: number, pb: number): Fence =>
  ({ id, ax, az, bx, bz, pylonA: pa, pylonB: pb, height: 2.4 });

const MAZE_PITCH = 18;
export const MAZE_HALF = (MAZE_LAYOUT.n * MAZE_PITCH) / 2;
const MAZE_MID = Math.floor(MAZE_LAYOUT.n / 2);
const CELL = (i: number): number => (i - (MAZE_LAYOUT.n - 1) / 2) * MAZE_PITCH;
const EDGE = (i: number): number => (i + 0.5 - (MAZE_LAYOUT.n - 1) / 2) * MAZE_PITCH;

/** Braided 7x7 maze with sealed west/east spawn corridors. */
const mazePlacements = (): Placement[] => {
  const out: Placement[] = [];
  const wall = (kind: 'mazeWallX' | 'mazeWallZ', x: number, z: number, ffaSpawnOnly = false): void => {
    out.push({ kind, x, z, indestructible: true, ffaSpawnOnly });
  };
  const n = MAZE_LAYOUT.n;

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const cell = MAZE_LAYOUT.cells[r * n + c];
      // Internal walls: only east and north so each boundary is emitted once.
      if (c < n - 1 && !cell.e) wall('mazeWallZ', EDGE(c), CELL(r));
      if (r < n - 1 && !cell.n) wall('mazeWallX', CELL(c), EDGE(r));
      // Outer boundary, with one opening at the middle west and east cells.
      if (c === 0 && r !== MAZE_MID && !cell.w) wall('mazeWallZ', -MAZE_HALF, CELL(r));
      if (c === n - 1 && r !== MAZE_MID && !cell.e) wall('mazeWallZ', MAZE_HALF, CELL(r));
      if (r === 0 && !cell.s) wall('mazeWallX', CELL(c), -MAZE_HALF);
      if (r === n - 1 && !cell.n) wall('mazeWallX', CELL(c), MAZE_HALF);
    }
  }

  // Sealed spawn corridors, 24 m wide, joined to the two maze entrances. In
  // TDM the mirrored bases replace these outside rooms.
  for (const side of [-1, 1]) {
    for (const offset of [9, 27]) {
      wall('mazeWallX', side * (MAZE_HALF + offset), -9, true);
      wall('mazeWallX', side * (MAZE_HALF + offset), 9, true);
    }
    wall('mazeWallZ', side * (MAZE_HALF + 36), 0, true);
  }
  return out;
};

export const MAZE_SPAWNS: MapSpawn[] = [
  { x: -93, z: 0, heading: Math.PI / 2 },
  { x: 93, z: 0, heading: -Math.PI / 2 },
  { x: -93, z: -4, heading: Math.PI / 2 },
  { x: 93, z: -4, heading: -Math.PI / 2 },
  { x: -93, z: 4, heading: Math.PI / 2 },
  { x: 93, z: 4, heading: -Math.PI / 2 },
  { x: -87, z: 0, heading: Math.PI / 2 },
  { x: 87, z: 0, heading: -Math.PI / 2 },
];

export const MAPS: Record<MapId, MapDef> = {
  classic: {
    id: 'classic',
    label: 'FOREST',
    placements: [
      { kind: 'wall', x: -20, z: -35 },
      { kind: 'wall', x: 35, z: 55 },
      { kind: 'bunker', x: -55, z: 40 },
      { kind: 'tower', x: 70, z: -70 },
      { kind: 'depot', x: 15, z: -55 },
      { kind: 'scan', x: -40, z: -80 },
      { kind: 'pylon', x: -6, z: 70 },
      { kind: 'pylon', x: 6, z: 70 },
      ...solids(),
      { kind: 'pine', x: -130, z: 20 },
      { kind: 'pine', x: 130, z: -60 },
      { kind: 'pine', x: -20, z: 125 },
      { kind: 'pine', x: 110, z: 125 },
      { kind: 'pine', x: -140, z: 120 },
    ],
    fences: [fence(300, -6, 70, 6, 70, 106, 107)],
    sky: { storm: false, meteors: false, volcano: true },
  },
  battleground: {
    id: 'battleground',
    label: 'BATTLEGROUND',
    // No trees and no random structures: the map is an open hazard field.
    placements: [],
    fences: [],
    sky: { storm: false, meteors: false, volcano: true },
  },
  maze: {
    id: 'maze',
    label: 'MAZE',
    placements: mazePlacements(),
    fences: [],
    sky: { storm: false, meteors: false, volcano: false },
    spawns: MAZE_SPAWNS,
  },
};

export const MAP_IDS: MapId[] = ['classic', 'battleground', 'maze'];
