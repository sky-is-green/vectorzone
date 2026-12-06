/**
 * Arena presets. FOREST is the tree map, BATTLEGROUND is the open hazard map,
 * and MAZE is a fixed indestructible corridor layout for pathfinding and duels.
 */
import { SOLID_PLACEMENTS } from './arena';
import { MAZE_LAYOUT, MAZE_TDM_LAYOUT } from './maze-layout';
import type { StructureKind } from './structure';
import type { Fence } from './fence';

export type MapId = 'classic' | 'battleground' | 'maze';

export interface Placement {
  kind: StructureKind;
  x: number;
  z: number;
  indestructible?: boolean;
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

/** Rolled once per match: the dominant environmental hazard plus sky life. */
export type HazardKind = 'storm' | 'volcano' | 'calm';

export interface MapDef {
  id: MapId;
  label: string;
  placements: Placement[];
  /** Optional TDM layout; MAZE uses a closed version with two base entrances. */
  tdmPlacements?: Placement[];
  fences: Fence[];
  /** `roll` picks storm or volcano from the seed; `calm` disables both. */
  hazard: 'roll' | 'calm';
  /** Fixed FFA spawn list; falls back to the shared perimeter spawns. */
  spawns?: MapSpawn[];
}

const solids = (): Placement[] =>
  SOLID_PLACEMENTS.map((p) => ({ kind: p.kind, x: p.x, z: p.z }));

const fence = (id: number, ax: number, az: number, bx: number, bz: number, pa: number, pb: number): Fence =>
  ({ id, ax, az, bx, bz, pylonA: pa, pylonB: pb, height: 2.4 });

const MAZE_PITCH = 18;
const MAZE_TDM_PITCH = 30;
const MAZE_N = MAZE_LAYOUT.n;
export const MAZE_HALF = (MAZE_N * MAZE_PITCH) / 2;
export const MAZE_TDM_HALF = (MAZE_N * MAZE_TDM_PITCH) / 2;
const CELL = (i: number, pitch = MAZE_PITCH): number => (i - (MAZE_N - 1) / 2) * pitch;
const EDGE = (i: number, pitch = MAZE_PITCH): number => (i + 0.5 - (MAZE_N - 1) / 2) * pitch;

type MazeWallKind = 'mazeWallX' | 'mazeWallZ' | 'mazeWallX30' | 'mazeWallZ30';

type MazeSide = 'w' | 'e' | 'n' | 's';

interface MazeEntry {
  side: MazeSide;
  index: number;
}

/** Three entrances per side, ordered so 1v1 starts diagonally opposite. The
 * full set covers eight humans plus the four FFA AI tanks. */
const MAZE_ENTRIES: MazeEntry[] = [
  { side: 'w', index: 5 },
  { side: 'e', index: 1 },
  { side: 'w', index: 1 },
  { side: 'e', index: 5 },
  { side: 's', index: 5 },
  { side: 'n', index: 1 },
  { side: 's', index: 1 },
  { side: 'n', index: 5 },
  { side: 'w', index: 3 },
  { side: 'e', index: 3 },
  { side: 's', index: 3 },
  { side: 'n', index: 3 },
];

const MAZE_TDM_ENTRIES: MazeEntry[] = [
  { side: 'w', index: 3 },
  { side: 'e', index: 3 },
];

const entryCell = (entry: MazeEntry): { c: number; r: number } => {
  const last = MAZE_LAYOUT.n - 1;
  if (entry.side === 'w') return { c: 0, r: entry.index };
  if (entry.side === 'e') return { c: last, r: entry.index };
  if (entry.side === 's') return { c: entry.index, r: 0 };
  return { c: entry.index, r: last };
};

const entrySpawn = (entry: MazeEntry): MapSpawn => {
  const outer = MAZE_HALF + 12;
  const along = CELL(entry.index);
  if (entry.side === 'w') return { x: -outer, z: along, heading: Math.PI / 2 };
  if (entry.side === 'e') return { x: outer, z: along, heading: -Math.PI / 2 };
  if (entry.side === 's') return { x: along, z: -outer, heading: 0 };
  return { x: along, z: outer, heading: Math.PI };
};

export const MAZE_SPAWNS: MapSpawn[] = MAZE_ENTRIES.map(entrySpawn);

/** Braided 7x7 maze. FFA has twelve one-player spawn corridors; TDM closes
 * everything except the two entrances aligned with the mirrored bases. */
const mazePlacements = (mode: 'ffa' | 'tdm'): Placement[] => {
  const out: Placement[] = [];
  const wall = (kind: MazeWallKind, x: number, z: number): void => {
    out.push({ kind, x, z, indestructible: true });
  };
  const layout = mode === 'ffa' ? MAZE_LAYOUT : MAZE_TDM_LAYOUT;
  const n = layout.n;
  const pitch = mode === 'ffa' ? MAZE_PITCH : MAZE_TDM_PITCH;
  const half = mode === 'ffa' ? MAZE_HALF : MAZE_TDM_HALF;
  const wallX: MazeWallKind = mode === 'ffa' ? 'mazeWallX' : 'mazeWallX30';
  const wallZ: MazeWallKind = mode === 'ffa' ? 'mazeWallZ' : 'mazeWallZ30';
  const cellAt = (i: number): number => CELL(i, pitch);
  const edge = (i: number): number => EDGE(i, pitch);
  const entries = mode === 'ffa' ? MAZE_ENTRIES : MAZE_TDM_ENTRIES;
  const entryKeys = new Set(entries.map((e) => {
    const { c, r } = entryCell(e);
    return `${c},${r}`;
  }));
  const entrance = (c: number, r: number): boolean => entryKeys.has(`${c},${r}`);

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const cell = layout.cells[r * n + c];
      // Internal walls: only east and north so each boundary is emitted once.
      if (c < n - 1 && !cell.e) wall(wallZ, edge(c), cellAt(r));
      if (r < n - 1 && !cell.n) wall(wallX, cellAt(c), edge(r));
      // Outer boundary, except this mode's entrances.
      if (c === 0 && !cell.w && !entrance(c, r)) wall(wallZ, -half, cellAt(r));
      if (c === n - 1 && !cell.e && !entrance(c, r)) wall(wallZ, half, cellAt(r));
      if (r === 0 && !cell.s && !entrance(c, r)) wall(wallX, cellAt(c), -half);
      if (r === n - 1 && !cell.n && !entrance(c, r)) wall(wallX, cellAt(c), half);
    }
  }

  // FFA gets a sealed one-player corridor per entrance. TDM uses the bases
  // already outside the west/east entrances.
  if (mode === 'ffa') {
    for (const entry of MAZE_ENTRIES) {
      const { c, r } = entryCell(entry);
      if (entry.side === 'w' || entry.side === 'e') {
        const sign = entry.side === 'w' ? -1 : 1;
        const z = cellAt(r);
        wall(wallX, sign * (half + 9), z - 9);
        wall(wallX, sign * (half + 9), z + 9);
        wall(wallZ, sign * (half + 18), z);
      } else {
        const sign = entry.side === 's' ? -1 : 1;
        const x = cellAt(c);
        wall(wallZ, x - 9, sign * (half + 9));
        wall(wallZ, x + 9, sign * (half + 9));
        wall(wallX, x, sign * (half + 18));
      }
    }
  } else {
    // TDM sits close to the T-base gates: one 30 m module per side joins the
    // maze entrance directly to the existing stem walls.
    for (const side of [-1, 1]) {
      wall(wallX, side * (half + 15), -12);
      wall(wallX, side * (half + 15), 12);
    }
  }
  return out;
};

const forestTdmPines = (): Placement[] => {
  const out: Placement[] = [];
  // Dense central grove: this is the cover-rich fighting lane.
  for (let x = -60; x <= 60; x += 30) {
    for (let z = -60; z <= 60; z += 30) {
      if (x === 0 && z === 0) continue; // small central clearing
      out.push({ kind: 'pine', x, z });
    }
  }
  // Minimal outskirt trees; the outer ring is mostly hazard country.
  for (const x of [-150, 150]) {
    for (const z of [-150, 150]) out.push({ kind: 'pine', x, z });
  }
  return out;
};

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
    tdmPlacements: forestTdmPines(),
    fences: [fence(300, -6, 70, 6, 70, 106, 107)],
    hazard: 'roll',
  },
  battleground: {
    id: 'battleground',
    label: 'BATTLEGROUND',
    // No trees and no random structures: the map is an open hazard field.
    placements: [],
    fences: [],
    hazard: 'roll',
  },
  maze: {
    id: 'maze',
    label: 'MAZE',
    placements: mazePlacements('ffa'),
    tdmPlacements: mazePlacements('tdm'),
    fences: [],
    hazard: 'calm',
    spawns: MAZE_SPAWNS,
  },
};

export const MAP_IDS: MapId[] = ['classic', 'battleground', 'maze'];
