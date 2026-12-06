/**
 * Destructible structures (ENVIRONMENTS §4): same block grids as tanks.
 * Structural integrity = flood-fill from anchors; disconnected cells detach
 * as tumbling chunks. Anchors: hull = core, turret = gun, structure = base.
 */
import { BLOCK_HP, createGrid, getCell, parseLayout, setCell, type BlockGrid, type BlockType } from './grid';
import { solidGrid, type SolidKind } from './arena';
import type { V3 } from './raycast';

export type StructureKind =
  | 'mazeWallX'
  | 'mazeWallZ'
  | 'mazeWallX30'
  | 'mazeWallZ30'
  | 'wall' | 'baseWallX' | 'baseWallZ'
  | 'bunker' | 'tower' | 'depot' | 'rocks' | 'scan' | 'beacon' | 'pylon'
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
  /** Tick a map radar dish went down (one-shot AI outage trigger). */
  downAt?: number;
  /** Last attacker to damage this structure; collapse crush credit. */
  lastHitBy?: number | null;
}

const WALL: string[][] = [
  ['HHHHHHHHHH'],
  ['HHHHHHHHHH'],
  ['HHHHHHHHHH'],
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

const PYLON: string[][] = [
  ['H'],
  ['H'],
  ['H'],
  ['G'],
];

/**
 * Radar dish: a vertical circular plate with a raised rim and feed, mounted on
 * a pedestal. `size` 9 is the map scan dish, 5 is the deployable player radar.
 * The plate faces +Z so it reads clearly from the usual approach side.
 */
function radarDishGrid(size: 9 | 5): BlockGrid {
  const large = size === 9;
  const height = large ? 11 : 6;
  const g = createGrid({ x: size, y: height, z: 3 });
  const c = (size - 1) / 2;
  const put = (x: number, y: number, z: number): void => {
    setCell(g, x, y, z, { type: 'scanner', hp: BLOCK_HP.scanner });
  };

  // Base and pedestal.
  for (let z = 0; z < 3; z++) {
    for (let x = c - 1; x <= c + 1; x++) put(x, 0, z);
  }
  const pedTop = large ? 4 : 2;
  for (let y = 1; y <= pedTop; y++) put(c, y, 1);

  // Vertical dish plate at z=1, raised rim at z=2, central feed.
  const dishY = large ? 7 : 3;
  const radius = large ? 3.6 : 2.0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - c;
      const dy = y - dishY;
      const r = Math.hypot(dx, dy);
      if (r > radius) continue;
      put(x, y, 1);
      if (r > radius - 1.2) put(x, y, 2);
    }
  }
  put(c, dishY, 2);

  g.rev = 1;
  return g;
}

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
    case 'baseWallX': return parseLayout(BASE_WALL_X);
    case 'baseWallZ': return parseLayout(BASE_WALL_Z);
    case 'bunker': return parseLayout(BUNKER);
    case 'tower': return parseLayout(TOWER);
    case 'depot': return parseLayout(DEPOT);
    case 'rocks': return parseLayout(ROCKS);
    case 'scan': return radarDishGrid(9);
    case 'beacon': return radarDishGrid(5);
    case 'pylon': return parseLayout(PYLON);
    case 'pine': return solidGrid('pine');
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

/** A radar dish is online only while its upper plate/feed survives. A severed
 * dish leaves a harmless pedestal, so scan pings and the blue glow stop. */
export function radarDishActive(s: Structure): boolean {
  if (s.kind !== 'scan' && s.kind !== 'beacon') return true;
  const g = s.grid;
  const from = Math.floor(g.size.y * 0.5);
  for (let z = 0; z < g.size.z; z++) {
    for (let y = from; y < g.size.y; y++) {
      for (let x = 0; x < g.size.x; x++) {
        if (getCell(g, x, y, z)) return true;
      }
    }
  }
  return false;
}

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