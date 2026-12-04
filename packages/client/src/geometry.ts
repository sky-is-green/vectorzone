/**
 * Merged entity geometry (PLAN §4.2, invariant I10).
 * One face geometry (black, depth-writing) + one edge geometry (glowing)
 * per rigid body. Interior faces/edges are culled: a face is emitted only
 * where the neighbouring cell is empty — so when damage removes a block,
 * the newly exposed interior surfaces appear on rebuild (blow-through).
 */
import * as THREE from 'three';
import { BLOCK_SIZE, getCell, type BlockGrid } from '@vectorzone/sim';

export interface EntityGeometry {
  faces: THREE.BufferGeometry;
  edges: THREE.BufferGeometry;
}

// Quads per face direction, in cell units (corner order irrelevant: DoubleSide).
const FACE_DIRS: { d: [number, number, number]; corners: [number, number, number][] }[] = [
  { d: [1, 0, 0], corners: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]] },
  { d: [-1, 0, 0], corners: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]] },
  { d: [0, 1, 0], corners: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]] },
  { d: [0, -1, 0], corners: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]] },
  { d: [0, 0, 1], corners: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]] },
  { d: [0, 0, -1], corners: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]] },
];

export interface CellBounds {
  x0: number; y0: number; z0: number;
  x1: number; y1: number; z1: number; // inclusive
}

/** `cells` draws every block seam (tanks). `silhouette` drops coplanar seams,
 * leaving only outer contour edges — much cheaper for large wall modules. */
export type EdgeStyle = 'cells' | 'silhouette';

/** Build geometry for one axis-aligned chunk of a larger grid. */
export function buildEntityGeometryRange(
  g: BlockGrid,
  b: CellBounds,
  edgeStyle: EdgeStyle = 'cells',
  edgesOnly = false,
): EntityGeometry {
  const facePos: number[] = [];
  const edgeMap = new Map<number, number[]>();
  const bs = BLOCK_SIZE;
  const mx = (u: number) => (u - g.size.x / 2) * bs;
  const my = (u: number) => u * bs;
  const mz = (u: number) => (u - g.size.z / 2) * bs;

  const point = (c: [number, number, number], x: number, y: number, z: number): number[] => [
    mx(x + c[0]),
    my(y + c[1]),
    mz(z + c[2]),
  ];

  // Edge endpoints sit on integer grid corners, so pack them into integers.
  // This avoids the per-edge toFixed/string churn that dominated rebuilds of
  // large pines and 12-layer base walls.
  const PACK = 128;
  const PAIR = PACK * PACK * PACK;
  const cornerKey = (x: number, y: number, z: number): number =>
    (x * PACK + y) * PACK + z;

  for (let z = b.z0; z <= b.z1; z++) {
    for (let y = b.y0; y <= b.y1; y++) {
      for (let x = b.x0; x <= b.x1; x++) {
        if (!getCell(g, x, y, z)) continue;
        for (const { d, corners } of FACE_DIRS) {
          if (getCell(g, x + d[0], y + d[1], z + d[2])) continue; // interior: culled
          const p = corners.map((c) => point(c, x, y, z));
          // two triangles per exposed face
          if (!edgesOnly) {
            for (const i of [0, 1, 2, 0, 2, 3]) facePos.push(...p[i]);
          }
          // four edges, deduped across adjacent faces
          for (let i = 0; i < 4; i++) {
            const ca = corners[i];
            const cb = corners[(i + 1) % 4];
            if (edgeStyle === 'silhouette') {
              // The edge runs along one axis. Across the other in-plane axis,
              // a neighbouring exposed face with the same normal makes this a
              // flat seam: skip it and keep only the true silhouette.
              const axis = ca[0] !== cb[0] ? 0 : ca[1] !== cb[1] ? 1 : 2;
              const normalAxis = d[0] !== 0 ? 0 : d[1] !== 0 ? 1 : 2;
              const planeAxis = 3 - axis - normalAxis;
              const off: [number, number, number] = [0, 0, 0];
              off[planeAxis] = ca[planeAxis] === 1 ? 1 : -1;
              const nb = getCell(g, x + off[0], y + off[1], z + off[2]);
              if (nb && !getCell(g, x + off[0] + d[0], y + off[1] + d[1], z + off[2] + d[2])) {
                continue;
              }
            }
            const ax = x + ca[0];
            const ay = y + ca[1];
            const az = z + ca[2];
            const bx = x + cb[0];
            const by = y + cb[1];
            const bz = z + cb[2];
            const ka = cornerKey(ax, ay, az);
            const kb = cornerKey(bx, by, bz);
            const key = ka < kb ? ka * PAIR + kb : kb * PAIR + ka;
            if (edgeMap.has(key)) continue;
            edgeMap.set(key, [
              mx(ax), my(ay), mz(az),
              mx(bx), my(by), mz(bz),
            ]);
          }
        }
      }
    }
  }

  const faces = new THREE.BufferGeometry();
  faces.setAttribute('position', new THREE.Float32BufferAttribute(facePos, 3));
  const edgePos: number[] = [];
  for (const seg of edgeMap.values()) edgePos.push(...seg);
  const edges = new THREE.BufferGeometry();
  edges.setAttribute('position', new THREE.Float32BufferAttribute(edgePos, 3));
  return { faces, edges };
}

export function buildEntityGeometry(
  g: BlockGrid,
  edgeStyle: EdgeStyle = 'cells',
  edgesOnly = false,
): EntityGeometry {
  return buildEntityGeometryRange(g, {
    x0: 0, y0: 0, z0: 0,
    x1: g.size.x - 1, y1: g.size.y - 1, z1: g.size.z - 1,
  }, edgeStyle, edgesOnly);
}