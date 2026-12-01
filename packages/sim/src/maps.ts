/**
 * Arena presets. FOREST is the tree map; BATTLEGROUND is the open hazard map.
 */
import { SOLID_PLACEMENTS } from './arena';
import type { StructureKind } from './structure';
import type { Fence } from './fence';

export type MapId = 'classic' | 'battleground';

export interface Placement {
  kind: StructureKind;
  x: number;
  z: number;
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
    // No trees, only hard cover around the hazard field.
    placements: [
      { kind: 'bunker', x: -60, z: -60 },
      { kind: 'bunker', x: 60, z: -60 },
      { kind: 'bunker', x: -60, z: 60 },
      { kind: 'bunker', x: 60, z: 60 },
      { kind: 'wall', x: -32, z: 0 },
      { kind: 'wall', x: 32, z: 0 },
      { kind: 'wallZ', x: 0, z: -32 },
      { kind: 'wallZ', x: 0, z: 32 },
      { kind: 'tower', x: 0, z: -92 },
      { kind: 'tower', x: 0, z: 92 },
      { kind: 'rocks', x: -98, z: 0 },
      { kind: 'rocks', x: 98, z: 0 },
    ],
    fences: [],
    sky: { storm: false, meteors: false, volcano: true },
  },
};

export const MAP_IDS: MapId[] = ['classic', 'battleground'];
