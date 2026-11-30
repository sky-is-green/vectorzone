/**
 * Environmental solid placements (PLAN §6, ENVIRONMENTS §4). User direction
 * 2026-11-30: cube/pyramid solids become battlefield trees. They are fully
 * destructible block assemblies and keep the same scatter positions.
 */
import { BLOCK_HP, createGrid, setCell, type BlockGrid } from './grid';

export type SolidKind = 'tree' | 'pine';

export interface SolidPlacement {
  kind: SolidKind;
  x: number;
  z: number;
}

const SIZE = 11;
const TRUNK = 5;

function fillDisc(g: BlockGrid, y: number, radius: number): void {
  const c = (SIZE - 1) / 2;
  for (let z = 0; z < SIZE; z++) {
    for (let x = 0; x < SIZE; x++) {
      const dx = x - c;
      const dz = z - c;
      if (dx * dx + dz * dz <= radius * radius) setCell(g, x, y, z, { type: 'hull', hp: BLOCK_HP.hull });
    }
  }
}

/** Broadleaf: 1.5 m trunk, wide layered crown, ~5.4 m tall. */
function treeGrid(): BlockGrid {
  const g = createGrid({ x: SIZE, y: 18, z: SIZE });
  const lo = (SIZE - TRUNK) / 2;
  for (let z = lo; z < lo + TRUNK; z++) {
    for (let x = lo; x < lo + TRUNK; x++) {
      for (let y = 0; y <= 11; y++) setCell(g, x, y, z, { type: 'hull', hp: BLOCK_HP.hull });
    }
  }
  const crown = [5, 5, 5, 5, 4, 4, 3, 3, 2, 1];
  crown.forEach((r, i) => fillDisc(g, 8 + i, r));
  g.rev = 1;
  return g;
}

/** Pine: 1.5 m trunk with a tall tapered conifer crown, ~7.2 m tall. */
function pineGrid(): BlockGrid {
  const g = createGrid({ x: SIZE, y: 24, z: SIZE });
  const lo = (SIZE - TRUNK) / 2;
  for (let z = lo; z < lo + TRUNK; z++) {
    for (let x = lo; x < lo + TRUNK; x++) {
      for (let y = 0; y <= 10; y++) setCell(g, x, y, z, { type: 'hull', hp: BLOCK_HP.hull });
    }
  }
  for (let y = 7; y < 24; y++) {
    const t = (y - 7) / 16;
    fillDisc(g, y, Math.max(1, Math.round(5 * (1 - t))));
  }
  g.rev = 1;
  return g;
}

export function solidGrid(kind: SolidKind): BlockGrid {
  return kind === 'tree' ? treeGrid() : pineGrid();
}

/** Same scatter as the old solid set, now large organic cover. */
export const SOLID_PLACEMENTS: SolidPlacement[] = [
  { kind: 'tree', x: 24, z: 30 },
  { kind: 'tree', x: -38, z: 12 },
  { kind: 'tree', x: 60, z: -45 },
  { kind: 'tree', x: -70, z: -60 },
  { kind: 'tree', x: 10, z: -90 },
  { kind: 'tree', x: 95, z: 70 },
  { kind: 'tree', x: -110, z: 85 },
  { kind: 'pine', x: -15, z: 55 },
  { kind: 'pine', x: 45, z: 80 },
  { kind: 'pine', x: -60, z: -20 },
  { kind: 'pine', x: 80, z: -10 },
  { kind: 'pine', x: -95, z: -105 },
  { kind: 'pine', x: 130, z: 20 },
];
