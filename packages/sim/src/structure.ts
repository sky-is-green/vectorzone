/**
 * Destructible structures (ENVIRONMENTS §4): same block grids as tanks.
 * Structural integrity = flood-fill from anchors; disconnected cells detach
 * as tumbling chunks. Anchors: hull = core, turret = gun, structure = base.
 */
import { getCell, parseLayout, setCell, type BlockGrid } from './grid';
import { SOLID_PLACEMENTS, solidGrid, type SolidKind } from './arena';
import type { V3 } from './raycast';

export type StructureKind = 'wall' | 'wallZ' | 'wallLong' | 'wallZLong' | 'baseWallX' | 'baseWallZ' | 'bunker' | 'tower' | 'depot' | 'rocks' | 'scan' | 'beacon' | 'pylon' | SolidKind;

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

export function structureGrid(kind: StructureKind): BlockGrid {
  switch (kind) {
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
  }
}

export function makeStructure(
  id: number,
  kind: StructureKind,
  x: number,
  z: number,
  owner?: number,
): Structure {
  return { id, kind, grid: structureGrid(kind), x, z, owner };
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

/** Remove and return occupied cells not connected to any anchor. */
export function detachDisconnected(g: BlockGrid, anchors: V3[]): V3[] {
  if (anchors.length === 0) {
    const all: V3[] = [];
    for (let z = 0; z < g.size.z; z++)
      for (let y = 0; y < g.size.y; y++)
        for (let x = 0; x < g.size.x; x++)
          if (getCell(g, x, y, z)) all.push([x, y, z]);
    for (const c of all) setCell(g, c[0], c[1], c[2], null);
    return all;
  }
  const seen = new Set<string>();
  const stack: V3[] = [...anchors];
  for (const a of anchors) seen.add(a.join(','));
  while (stack.length) {
    const c = stack.pop()!;
    for (const n of NEIGHBOURS) {
      const nx = c[0] + n[0], ny = c[1] + n[1], nz = c[2] + n[2];
      const key = `${nx},${ny},${nz}`;
      if (seen.has(key) || !getCell(g, nx, ny, nz)) continue;
      seen.add(key);
      stack.push([nx, ny, nz]);
    }
  }
  const detached: V3[] = [];
  for (let z = 0; z < g.size.z; z++) {
    for (let y = 0; y < g.size.y; y++) {
      for (let x = 0; x < g.size.x; x++) {
        if (getCell(g, x, y, z) && !seen.has(`${x},${y},${z}`)) detached.push([x, y, z]);
      }
    }
  }
  for (const c of detached) setCell(g, c[0], c[1], c[2], null);
  return detached;
}