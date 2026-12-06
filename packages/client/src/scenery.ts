/**
 * M2 scenery: ground grid, mountain horizon, crescent moon, dormant volcano,
 * and the merged indestructible solids. Horizon materials ignore fog so the
 * silhouette stays crisp while the arena floor fades (ENVIRONMENTS §2).
 */
import * as THREE from 'three';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { BLOCK_SIZE, createGrid, setCell, type BlockType, type RubbleCell } from '@vectorzone/sim';
import { buildEntityGeometry } from './geometry';
import { makeFatLinesFromPositions, makeLineMaterial } from './fatlines';

const DIM = 0x1d7a3a;
const TAU = Math.PI * 2;

/** Crescent moon anchor, shared with the aiming easter egg. */
export const MOON_CX = -350;
export const MOON_CY = 210;
export const MOON_CZ = -520;
export const MOON_R = 14;

export interface Scenery {
  crater: THREE.Vector3;
  mountainMat: LineMaterial;
  mountainFaceMat: THREE.MeshBasicMaterial;
  volcanoMat: LineMaterial;
  volcanoFaceMat: THREE.MeshBasicMaterial;
  moonMat: LineMaterial;
  starMat: LineMaterial;
  setSky: (top: number, horizon: number) => void;
  groundMat: THREE.MeshBasicMaterial;
  makeGrid: (center: number, grid: number) => THREE.GridHelper;
}

export function buildScenery(scene: THREE.Scene): Scenery {
  // arena floor: 5 m cells, fog-faded (rebuilt on palette change)
  const makeGrid = (center: number, grid: number) => new THREE.GridHelper(400, 80, center, grid);

  // A dark neutral sky dome gives every black vector face something to sit
  // against. Vertex colours keep it inside the normal MeshBasic pipeline so
  // palette changes and output colour-space conversion stay consistent.
  const skyGeo = new THREE.SphereGeometry(900, 32, 16);
  skyGeo.setAttribute('color', new THREE.Float32BufferAttribute(
    new Float32Array(skyGeo.attributes.position.count * 3),
    3,
  ));
  const skyMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.renderOrder = -100;
  sky.frustumCulled = false;
  scene.add(sky);
  const setSky = (top: number, horizon: number): void => {
    const pos = skyGeo.attributes.position;
    const attr = skyGeo.attributes.color as THREE.BufferAttribute;
    const topColor = new THREE.Color(top);
    const horizonColor = new THREE.Color(horizon);
    const out = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const h = Math.max(0, Math.min(1, pos.getY(i) / 900));
      out.copy(horizonColor).lerp(topColor, Math.pow(h, 0.55));
      attr.setXYZ(i, out.r, out.g, out.b);
    }
    attr.needsUpdate = true;
  };
  setSky(0x030705, 0x0b1710);

  // Ground fill: not a lit surface, just a neutral plateau between the grid
  // and the horizon so black hulls and walls are not floating in a void.
  const groundMat = new THREE.MeshBasicMaterial({ color: 0x090e0a });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.06;
  ground.renderOrder = -90;
  scene.add(ground);

  // mountain ring: seeded-looking silhouette from layered sines
  const pts: number[] = [];
  const N = 256;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU;
    const h =
      14 +
      22 * Math.abs(Math.sin(a * 3.1)) +
      12 * Math.abs(Math.sin(a * 7.3 + 1.7)) +
      6 * Math.sin(a * 13.7);
    pts.push(Math.sin(a) * 620, h, Math.cos(a) * 620);
  }
  const mgeo = new THREE.BufferGeometry();
  mgeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const mseg: number[] = [];
  for (let i = 0; i < N; i++) {
    const a = i * 3;
    const b = ((i + 1) % N) * 3;
    mseg.push(pts[a], pts[a + 1], pts[a + 2], pts[b], pts[b + 1], pts[b + 2]);
  }
  const mountainMat = makeLineMaterial(DIM, 1.1, { fog: false });
  scene.add(makeFatLinesFromPositions(mseg, mountainMat));

  // Solid inner-facing mountain wall. A neutral dark face rather than pure
  // black separates the ridge from both the sky and the arena floor.
  const mountainFaces: number[] = [];
  for (let i = 0; i < N; i++) {
    const a = i * 3;
    const b = ((i + 1) % N) * 3;
    mountainFaces.push(
      pts[a], -2, pts[a + 2],
      pts[b], -2, pts[b + 2],
      pts[b], pts[b + 1], pts[b + 2],
      pts[a], -2, pts[a + 2],
      pts[b], pts[b + 1], pts[b + 2],
      pts[a], pts[a + 1], pts[a + 2],
    );
  }
  const mountainFaceGeo = new THREE.BufferGeometry();
  mountainFaceGeo.setAttribute('position', new THREE.Float32BufferAttribute(mountainFaces, 3));
  const mountainFaceMat = new THREE.MeshBasicMaterial({
    color: 0x101a13,
    side: THREE.DoubleSide,
    fog: false,
  });
  const mountainWall = new THREE.Mesh(mountainFaceGeo, mountainFaceMat);
  scene.add(mountainWall);

  // volcano: wireframe cone with a crater notch, on the horizon
  const a0 = 0.9;
  const vx = Math.sin(a0) * 620;
  const vz = Math.cos(a0) * 620;
  const rings: [number, number][] = [[0, 95], [22, 64], [44, 40], [64, 24], [76, 15]];
  const S = 10;
  const seg: number[] = [];
  for (const [h, r] of rings) {
    for (let i = 0; i < S; i++) {
      const a = (i / S) * TAU;
      const b = ((i + 1) / S) * TAU;
      seg.push(vx + Math.sin(a) * r, h, vz + Math.cos(a) * r, vx + Math.sin(b) * r, h, vz + Math.cos(b) * r);
    }
  }
  const volcanoFaces: number[] = [];
  for (let k = 0; k < rings.length - 1; k++) {
    const [h1, r1] = rings[k];
    const [h2, r2] = rings[k + 1];
    for (let i = 0; i < S; i++) {
      const a = (i / S) * TAU;
      const b = ((i + 1) / S) * TAU;
      const p1 = [vx + Math.sin(a) * r1, h1, vz + Math.cos(a) * r1];
      const p2 = [vx + Math.sin(b) * r1, h1, vz + Math.cos(b) * r1];
      const p3 = [vx + Math.sin(b) * r2, h2, vz + Math.cos(b) * r2];
      const p4 = [vx + Math.sin(a) * r2, h2, vz + Math.cos(a) * r2];
      volcanoFaces.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
    }
  }
  for (let i = 0; i < S; i++) {
    const a = (i / S) * TAU;
    for (let k = 0; k < rings.length - 1; k++) {
      const [h1, r1] = rings[k];
      const [h2, r2] = rings[k + 1];
      seg.push(vx + Math.sin(a) * r1, h1, vz + Math.cos(a) * r1, vx + Math.sin(a) * r2, h2, vz + Math.cos(a) * r2);
    }
  }
  const volcanoFaceGeo = new THREE.BufferGeometry();
  volcanoFaceGeo.setAttribute('position', new THREE.Float32BufferAttribute(volcanoFaces, 3));
  const volcanoFaceMat = new THREE.MeshBasicMaterial({
    color: 0x160f0b,
    side: THREE.DoubleSide,
    fog: false,
  });
  scene.add(new THREE.Mesh(volcanoFaceGeo, volcanoFaceMat));
  const volcanoMat = makeLineMaterial(DIM, 1.2, { fog: false });
  scene.add(makeFatLinesFromPositions(seg, volcanoMat));
  const crater = new THREE.Vector3(vx, 78, vz);

  // crescent moon: outer arc + offset inner arc, closed
  const mp: number[] = [];
  const cx = MOON_CX, cy = MOON_CY, cz = MOON_CZ, R = MOON_R;
  for (let i = 0; i <= 40; i++) {
    const t = Math.PI * 0.25 + (i / 40) * Math.PI * 1.5;
    mp.push(cx + Math.cos(t) * R, cy + Math.sin(t) * R, cz);
  }
  for (let i = 40; i >= 0; i--) {
    const t = Math.PI * 0.25 + (i / 40) * Math.PI * 1.5;
    mp.push(cx + 6 + Math.cos(t) * R * 0.92, cy + Math.sin(t) * R * 0.92, cz);
  }
  const moonSeg: number[] = [];
  for (let i = 0; i < mp.length / 3 - 1; i++) {
    const a = i * 3;
    const b = a + 3;
    moonSeg.push(mp[a], mp[a + 1], mp[a + 2], mp[b], mp[b + 1], mp[b + 2]);
  }
  const moonMat = makeLineMaterial(0x9fffc0, 1.2, { fog: false });
  scene.add(makeFatLinesFromPositions(moonSeg, moonMat));

  // Static star field: tiny fixed line ticks on the upper dome. No texture,
  // no per-frame work, and it keeps the sky from reading as an empty void.
  const starSeg: number[] = [];
  let starSeed = 0x5eed1234;
  const starRandom = (): number => {
    starSeed = (starSeed * 1664525 + 1013904223) >>> 0;
    return starSeed / 0x100000000;
  };
  for (let i = 0; i < 720; i++) {
    const y = 40 + starRandom() * 760;
    const radius = Math.sqrt(840 * 840 - y * y);
    const a = starRandom() * TAU;
    const x = Math.sin(a) * radius;
    const z = Math.cos(a) * radius;
    const len = 1.2 + starRandom() * 2.4;
    const dx = (starRandom() - 0.5) * len;
    const dy = (starRandom() - 0.5) * len;
    const dz = (starRandom() - 0.5) * len;
    starSeg.push(x - dx, y - dy, z - dz, x + dx, y + dy, z + dz);
  }
  const starMat = makeLineMaterial(0x9fffc0, 1.1, {
    transparent: true,
    opacity: 0.6,
    fog: false,
  });
  const stars = makeFatLinesFromPositions(starSeg, starMat);
  stars.renderOrder = -99;
  scene.add(stars);

  return {
    crater,
    mountainMat,
    mountainFaceMat,
    volcanoMat,
    volcanoFaceMat,
    moonMat,
    starMat,
    setSky,
    groundMat,
    makeGrid,
  };
}

/** Settled rubble: one merged face+edge pair, rebuilt only when rubble changes. */
export function buildRubbleGeometry(rubble: RubbleCell[]): {
  faces: THREE.BufferGeometry;
  edges: THREE.BufferGeometry;
} {
  const fp: number[] = [];
  const ep: number[] = [];
  const bs = BLOCK_SIZE;
  for (const r of rubble) {
    const x0 = r.x - bs / 2, x1 = r.x + bs / 2;
    const y0 = 0, y1 = bs;
    const z0 = r.z - bs / 2, z1 = r.z + bs / 2;
    const c = [
      [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
      [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1],
    ];
    const quads = [
      [4, 5, 6, 7], // top
      [0, 1, 5, 4],
      [2, 3, 7, 6],
      [1, 2, 6, 5],
      [0, 3, 7, 4],
    ];
    for (const q of quads) {
      for (const i of [0, 1, 2, 0, 2, 3]) fp.push(...c[q[i]]);
    }
    // Top square + four vertical posts: rubble sits on the ground, so the
    // bottom face and its edges are never visible. This is 8 segments per
    // cell instead of 24, which matters when a big explosion settles at once.
    for (let i = 0; i < 4; i++) ep.push(...c[4 + i], ...c[4 + ((i + 1) % 4)]);
    for (let i = 0; i < 4; i++) ep.push(...c[i], ...c[4 + i]);
  }
  const faces = new THREE.BufferGeometry();
  faces.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3));
  const edges = new THREE.BufferGeometry();
  edges.setAttribute('position', new THREE.Float32BufferAttribute(ep, 3));
  return { faces, edges };
}

/** A tumbling chunk: cube edges per cell, offsets from the chunk centroid. */
export function buildChunkGeometry(cells: { off: [number, number, number]; type?: BlockType }[]): THREE.BufferGeometry {
  const h = BLOCK_SIZE / 2;
  // Large severed bodies (a full pine crown) are rendered as one silhouette
  // instead of 12 edges per voxel. The shape stays recognizable, but the
  // line count drops enough to avoid a geometry hitch when the tree detaches.
  if (cells.length > 96) {
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    const idx: [number, number, number][] = [];
    for (const { off } of cells) {
      const ix = Math.round(off[0] / BLOCK_SIZE);
      const iy = Math.round(off[1] / BLOCK_SIZE);
      const iz = Math.round(off[2] / BLOCK_SIZE);
      idx.push([ix, iy, iz]);
      minX = Math.min(minX, ix); maxX = Math.max(maxX, ix);
      minY = Math.min(minY, iy); maxY = Math.max(maxY, iy);
      minZ = Math.min(minZ, iz); maxZ = Math.max(maxZ, iz);
    }
    const g = createGrid({ x: maxX - minX + 1, y: maxY - minY + 1, z: maxZ - minZ + 1 });
    for (let i = 0; i < cells.length; i++) {
      const [ix, iy, iz] = idx[i];
      setCell(g, ix - minX, iy - minY, iz - minZ, { type: cells[i].type ?? 'hull', hp: 1 });
    }
    const geo = buildEntityGeometry(g, 'silhouette', true);
    geo.faces.dispose();
    // buildEntityGeometry centres cells on the grid; shift back to the chunk
    // centroid frame used by the falling body.
    geo.edges.translate(
      (minX - 0.5 + g.size.x / 2) * BLOCK_SIZE,
      (minY - 0.5) * BLOCK_SIZE,
      (minZ - 0.5 + g.size.z / 2) * BLOCK_SIZE,
    );
    return geo.edges;
  }
  const ep: number[] = [];
  for (const { off } of cells) {
    const [cx, cy, cz] = off;
    const c = [
      [cx - h, cy - h, cz - h], [cx + h, cy - h, cz - h], [cx + h, cy - h, cz + h], [cx - h, cy - h, cz + h],
      [cx - h, cy + h, cz - h], [cx + h, cy + h, cz - h], [cx + h, cy + h, cz + h], [cx - h, cy + h, cz + h],
    ];
    const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    for (const [a, b] of E) ep.push(...c[a], ...c[b]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(ep, 3));
  return g;
}