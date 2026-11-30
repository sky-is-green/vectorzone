/**
 * Environmental solid placements (PLAN §6, ENVIRONMENTS §4). User direction
 * 2026-11-30: replace the abstract cube/pyramid solids with battlefield trees.
 * They remain fully destructible block assemblies and keep the same footprints.
 */
import { parseLayout, type BlockGrid } from './grid';

export type SolidKind = 'tree' | 'pine';

export interface SolidPlacement {
  kind: SolidKind;
  x: number;
  z: number;
}

/** Broadleaf tree: narrow trunk, wide layered canopy. */
const TREE_LAYERS: string[][] = [
  ['.....', '.....', '..H..', '.....', '.....'],
  ['.....', '.....', '..H..', '.....', '.....'],
  ['.....', '.....', '..H..', '.....', '.....'],
  ['.....', '.....', '..H..', '.....', '.....'],
  ['.....', '.....', '..H..', '.....', '.....'],
  ['.....', '.HHH.', 'HHHHH', '.HHH.', '.....'],
  ['HHHHH', 'HHHHH', 'HHHHH', 'HHHHH', 'HHHHH'],
  ['.HHH.', 'HHHHH', 'HHHHH', 'HHHHH', '.HHH.'],
  ['.....', '.HHH.', '.HHH.', '.HHH.', '.....'],
  ['.....', '.....', '..H..', '.....', '.....'],
];

/** Conifer: narrower stepped crown around a taller trunk. */
const PINE_LAYERS: string[][] = [
  ['.....', '.....', '..H..', '.....', '.....'],
  ['.....', '.....', '..H..', '.....', '.....'],
  ['.....', '.....', '..H..', '.....', '.....'],
  ['.....', '.....', '..H..', '.....', '.....'],
  ['.....', '..H..', '.HHH.', '..H..', '.....'],
  ['.....', '.HHH.', 'HHHHH', '.HHH.', '.....'],
  ['.....', '..H..', '.HHH.', '..H..', '.....'],
  ['.....', '.....', '..H..', '.....', '.....'],
  ['.....', '.....', '..H..', '.....', '.....'],
];

export function solidGrid(kind: SolidKind): BlockGrid {
  return parseLayout(kind === 'tree' ? TREE_LAYERS : PINE_LAYERS);
}

/** Same scatter as the old solid set, now organic cover. */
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
