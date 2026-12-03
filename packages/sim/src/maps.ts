/**
 * Arena presets. FOREST is the tree map, BATTLEGROUND is the open hazard map,
 * and MAZE is a fixed indestructible corridor layout for pathfinding and duels.
 */
import { SOLID_PLACEMENTS } from './arena';
import type { StructureKind } from './structure';
import type { Fence } from './fence';

export type MapId = 'classic' | 'battleground' | 'maze';

export interface Placement {
  kind: StructureKind;
  x: number;
  z: number;
  indestructible?: boolean;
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
}

const solids = (): Placement[] =>
  SOLID_PLACEMENTS.map((p) => ({ kind: p.kind, x: p.x, z: p.z }));

const fence = (id: number, ax: number, az: number, bx: number, bz: number, pa: number, pb: number): Fence =>
  ({ id, ax, az, bx, bz, pylonA: pa, pylonB: pb, height: 2.4 });

const mazePlacements = (): Placement[] => {
  const out: Placement[] = [];
  const wall = (kind: 'mazeWallX' | 'mazeWallZ', x: number, z: number): void => {
    out.push({ kind, x, z, indestructible: true });
  };
  // Four staggered long walls per axis leave a coarse, connected maze. The
  // outer modules stop short of the eight FFA edge spawns.
  const vertical: [number, number[]][] = [
    [-120, [-140, -60, 60, 140]],
    [-40, [-108, -36, 36, 108]],
    [40, [-140, -60, 60, 140]],
    [120, [-96, -36, 36, 96]],
  ];
  for (const [x, zs] of vertical) for (const z of zs) wall('mazeWallZ', x, z);
  const horizontal: [number, number[]][] = [
    [-120, [-96, 0, 96]],
    [-40, [-60, 60]],
    [40, [-60, 60]],
    [120, [-96, 0, 96]],
  ];
  for (const [z, xs] of horizontal) for (const x of xs) wall('mazeWallX', x, z);
  // Staggered centre block: no straight lane across the arena, but every
  // corridor stays wide enough for two tanks to pass.
  wall('mazeWallX', 0, 0);
  wall('mazeWallZ', -30, 18);
  wall('mazeWallZ', 30, -18);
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
  },
};

export const MAP_IDS: MapId[] = ['classic', 'battleground', 'maze'];
