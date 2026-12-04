/**
 * Destructible structures (ENVIRONMENTS §4): same block grids as tanks.
 * Structural integrity = flood-fill from anchors; disconnected cells detach
 * as tumbling chunks. Anchors: hull = core, turret = gun, structure = base.
 */
import { createGrid, getCell, parseLayout, setCell, type BlockGrid, type BlockType } from './grid';
import { SOLID_PLACEMENTS, solidGrid, type SolidKind } from './arena';
import type { V3 } from './raycast';

export type StructureKind =
  | 'mazeWallX'
  | 'mazeWallZ'
  | 'mazeWallX30'
  | 'mazeWallZ30'
  | 'wall' | 'wallZ' | 'wallLong' | 'wallZLong' | 'baseWallX' | 'baseWallZ'
  | 'bunker' | 'tower' | 'depot' | 'rocks' | 'scan' | 'beacon' | 'pylon'
  | 'debris'
  | SolidKind;

export interface Structure {
  id: number;
  kind: StructureKind;
  grid: BlockGrid;
  x: number;
  z: number;
  /** Deployed ability owner, when applicable. */
  owner?: number;
  /** Tick at which a deployed structure is removed. */
  untilTick?: number;
  /** Map maze walls: never lose cells or get rammed over. */
  indestructible?: boolean;
}

const WALL: string[][] = [
  ['HHHHHHHHHH'],
  ['HHHHHHHHHH'],
  ['HHHHHHHHHH'],
];

const WALL_Z: string[][] = [
  ['H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
  ['H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
  ['H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
];

const WALL_LONG: string[][] = [
  ['HHHHHHHHHHHHHHHHHHHH'],
  ['HHHHHHHHHHHHHHHHHHHH'],
  ['HHHHHHHHHHHHHHHHHHHH'],
];

const WALL_Z_LONG: string[][] = [
  Array(20).fill('H'),
  Array(20).fill('H'),
  Array(20).fill('H'),
];

// Large T-base walls: 12 m long, 0.9 m thick, 3.6 m high. Three cells thick
// forces attackers to shoot through several layers; the height stops tanks and
// blocks sightlines.
const BASE_WALL_X: string[][] = Array.from({ length: 12 }, () => [
  'H'.repeat(40), 'H'.repeat(40), 'H'.repeat(40),
]);
const BASE_WALL_Z: string[][] = Array.from({ length: 12 }, () =>
  Array(40).fill('HHH'),
);

const BUNKER: string[][] = [
  ['HHHHHH', 'H....H', 'H....H', 'H....H', 'H....H', 'HHHHHH'],
  ['HHHHHH', 'H....H', 'H....H', 'H....H', 'H....H', 'HHHHHH'],
  ['HHHHHH', 'HHHHHH', 'HHHHHH', 'HHHHHH', 'HHHHHH', 'HHHHHH'],
];

const TOWER: string[][] = [
  ['HHH', 'HHH', 'HHH'],
  ['HHH', 'HHH', 'HHH'],
  ['HHH', 'HHH', 'HHH'],
  ['HHH', 'HHH', 'HHH'],
  ['HHH', 'HHH', 'HHH'],
  ['HHH', 'HHH', 'HHH'],
  ['HHH', 'HHH', 'HHH'],
  ['HHH', 'HHH', 'HHH'],
];

const DEPOT: string[][] = [
  ['HHHH', 'HAAH', 'HAAH', 'HHHH'],
  ['HHHH', 'HAAH', 'HAAH', 'HHHH'],
];

const ROCKS: string[][] = [
  ['HH.', 'HHH', '.HH'],
  ['HH.', '.H.', '...'],
];

const SCAN: string[][] = [
  ['SSSSSSS', 'SSSSSSS', 'SSSSSSS', 'SSSSSSS', 'SSSSSSS', 'SSSSSSS', 'SSSSSSS'],
  ['SSSSSSS', 'SSSSSSS', 'SSSSSSS', 'SSSSSSS', 'SSSSSSS', 'SSSSSSS', 'SSSSSSS'],
  ['..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..'],
  ['..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..'],
  ['..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..'],
  ['..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..'],
  ['..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..', '..SSS..'],
  ['GGGGGGG', 'GGGGGGG', 'GGGGGGG', 'GGGGGGG', 'GGGGGGG', 'GGGGGGG', 'GGGGGGG'],
  ['..GGG..', '..GGG..', '..GGG..', '..GGG..', '..GGG..', '..GGG..', '..GGG..'],
  ['...G...', '...G...', '...G...', '...G...', '...G...', '...G...', '...G...'],
  ['...G...', '...G...', '...G...', '...G...', '...G...', '...G...', '...G...'],
];

const PYLON: string[][] = [
  ['H'],
  ['H'],
  ['H'],
  ['G'],
];

/** Deployed scanner beacon: a compact destructible mast, not the map tower. */
const BEACON: string[][] = [
  ['SSS', 'SSS', 'SSS'],
  ['.S.', 'SSS', '.S.'],
  ['...', '.S.', '...'],
  ['...', '.S.', '...'],
  ['...', '.S.', '...'],
  ['...', '.G.', '...'],
];

// Maze modules: 18 m (FFA) and 30 m (TDM), 0.9 m thick, 3.6 m high.
// They are indestructible.
const MAZE_WALL_X: string[][] = Array.from({ length: 12 }, () => [
  'H'.repeat(60), 'H'.repeat(60), 'H'.repeat(60),
]);
const MAZE_WALL_Z: string[][] = Array.from({ length: 12 }, () =>
  Array(60).fill('HHH'),
);
const MAZE_WALL_X30: string[][] = Array.from({ length: 12 }, () => [
  'H'.repeat(100), 'H'.repeat(100), 'H'.repeat(100),
]);
const MAZE_WALL_Z30: string[][] = Array.from({ length: 12 }, () =>
  Array(100).fill('HHH'),
);

export function structureGrid(kind: StructureKind): BlockGrid {
  switch (kind) {
    case 'mazeWallX': return parseLayout(MAZE_WALL_X);
    case 'mazeWallZ': return parseLayout(MAZE_WALL_Z);
    case 'mazeWallX30': return parseLayout(MAZE_WALL_X30);
    case 'mazeWallZ30': return parseLayout(MAZE_WALL_Z30);
    case 'wall': return parseLayout(WALL);
    case 'wallZ': return parseLayout(WALL_Z);
    case 'wallLong': return parseLayout(WALL_LONG);
    case 'wallZLong': return parseLayout(WALL_Z_LONG);
    case 'baseWallX': return parseLayout(BASE_WALL_X);
    case 'baseWallZ': return parseLayout(BASE_WALL_Z);
    case 'bunker': return parseLayout(BUNKER);
    case 'tower': return parseLayout(TOWER);
    case 'depot': return parseLayout(DEPOT);
    case 'rocks': return parseLayout(ROCKS);
    case 'scan': return parseLayout(SCAN);
    case 'beacon': return parseLayout(BEACON);
    case 'pylon': return parseLayout(PYLON);
    case 'pine': return solidGrid('pine');
    case 'debris': return createGrid({ x: 3, y: 1, z: 3 });
  }
}

export function makeStructure(
  id: number,
  kind: StructureKind,
  x: number,
  z: number,
  owner?: number,
  indestructible = false,
): Structure {
  return { id, kind, grid: structureGrid(kind), x, z, owner, indestructible };
}

/** Classic additions for M3: cover that erodes, a depot that chains. */
export const CLASSIC_STRUCTURES: Structure[] = [
  makeStructure(100, 'wall', -20, -35),
  makeStructure(101, 'wall', 35, 55),
  makeStructure(102, 'bunker', -55, 40),
  makeStructure(103, 'tower', 70, -70),
  makeStructure(104, 'depot', 15, -55),
  makeStructure(105, 'scan', -40, -80),
  makeStructure(106, 'pylon', -6, 70),
  makeStructure(107, 'pylon', 6, 70),
  // battlefield trees — destructible like everything else
  ...SOLID_PLACEMENTS.map((p, i) => makeStructure(200 + i, p.kind, p.x, p.z)),
];

export type AnchorKind = 'hull' | 'turret' | 'structure';

export function anchorCells(g: BlockGrid, kind: AnchorKind): V3[] {
  const out: V3[] = [];
  for (let z = 0; z < g.size.z; z++) {
    for (let y = 0; y < g.size.y; y++) {
      for (let x = 0; x < g.size.x; x++) {
        const b = getCell(g, x, y, z);
        if (!b) continue;
        const ok =
          kind === 'hull' ? b.type === 'core' : kind === 'turret' ? b.type === 'gun' : y === 0;
        if (ok) out.push([x, y, z]);
      }
    }
  }
  return out;
}

const NEIGHBOURS: V3[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

/** Remove and return occupied cells not connected to any anchor. When
 * `types` is provided, matching block types are appended alongside the cell
 * coordinates so callers never need to snapshot the whole grid into a map. */
export function detachDisconnected(
  g: BlockGrid,
  anchors: V3[],
  types?: BlockType[],
  maxCells = Infinity,
): V3[] {
  if (anchors.length === 0) {
    const all: V3[] = [];
    for (let z = 0; z < g.size.z; z++)
      for (let y = 0; y < g.size.y; y++)
        for (let x = 0; x < g.size.x; x++) {
          const b = getCell(g, x, y, z);
          if (!b) continue;
          if (all.length < maxCells) {
            all.push([x, y, z]);
            if (types) types.push(b.type);
          }
          setCell(g, x, y, z, null);
        }
    return all;
  }
  // Integer flood fill: large pines are 17x40x17, so string-keyed sets made
  // this a multi-millisecond hitch whenever a tree took damage.
  const sx = g.size.x;
  const sy = g.size.y;
  const sz = g.size.z;
  const seen = new Uint8Array(sx * sy * sz);
  const idx = (x: number, y: number, z: number): number => x + y * sx + z * sx * sy;
  const stack: number[] = [];
  for (const a of anchors) {
    const x = a[0];
    const y = a[1];
    const z = a[2];
    if (x < 0 || y < 0 || z < 0 || x >= sx || y >= sy || z >= sz) continue;
    const i = idx(x, y, z);
    if (seen[i]) continue;
    seen[i] = 1;
    stack.push(i);
  }
  while (stack.length) {
    const i = stack.pop()!;
    const x = i % sx;
    const y = Math.floor(i / sx) % sy;
    const z = Math.floor(i / (sx * sy));
    for (const n of NEIGHBOURS) {
      const nx = x + n[0];
      const ny = y + n[1];
      const nz = z + n[2];
      if (nx < 0 || ny < 0 || nz < 0 || nx >= sx || ny >= sy || nz >= sz) continue;
      const ni = idx(nx, ny, nz);
      if (seen[ni] || !g.cells[ni]) continue;
      seen[ni] = 1;
      stack.push(ni);
    }
  }
  const detached: V3[] = [];
  for (let z = 0; z < sz; z++) {
    for (let y = 0; y < sy; y++) {
      for (let x = 0; x < sx; x++) {
        const i = idx(x, y, z);
        if (!g.cells[i] || seen[i]) continue;
        if (detached.length < maxCells) {
          detached.push([x, y, z]);
          if (types) types.push(g.cells[i]!.type);
        }
        setCell(g, x, y, z, null);
      }
    }
  }
  return detached;
}