import { BLOCK_SIZE } from './grid';
import type { World } from './world';

export interface SpawnPoint {
  x: number;
  z: number;
  heading: number;
}

/** Deterministic spawn point inside a team base, avoiding geometry and tanks. */
export function baseSpawnPoint(w: World, team: number): SpawnPoint {
  const base = w.bases.find((b) => b.team === team) ?? w.bases[0];
  if (!base) return { x: 0, z: 0, heading: 0 };
  const front = base.stages[0];
  const heading = front ? Math.atan2(front.x - base.spawnX, front.z - base.spawnZ) : 0;
  for (let attempt = 0; attempt < 30; attempt++) {
    const a = w.rng.next() * Math.PI * 2;
    const r = 1 + w.rng.next() * 6;
    const x = Math.max(-190, Math.min(190, base.spawnX + Math.sin(a) * r));
    const z = Math.max(-190, Math.min(190, base.spawnZ + Math.cos(a) * r));
    let clear = true;
    for (const s of w.structures) {
      if (!s.grid.cells.some((c) => c)) continue;
      const hx = (s.grid.size.x * BLOCK_SIZE) / 2 + 2.5;
      const hz = (s.grid.size.z * BLOCK_SIZE) / 2 + 2.5;
      if (Math.abs(x - s.x) < hx && Math.abs(z - s.z) < hz) {
        clear = false;
        break;
      }
    }
    if (!clear) continue;
    if (w.tanks.some((t) => t.alive && Math.hypot(t.x - x, t.z - z) < 4)) continue;
    return { x, z, heading };
  }
  return { x: base.spawnX, z: base.spawnZ, heading };
}

/** FFA entry points on the arena perimeter, deliberately away from hazards. */
export const FFA_SPAWNS = [
  { x: -170, z: 0 },
  { x: 170, z: 0 },
  { x: 0, z: -170 },
  { x: 0, z: 170 },
  { x: -120, z: -120 },
  { x: 120, z: -120 },
  { x: -120, z: 120 },
  { x: 120, z: 120 },
] as const;

/** Pick a clear edge spawn, farthest from living tanks when possible. */
export function ffaSpawnPoint(w: World): SpawnPoint {
  let best: SpawnPoint | null = null;
  let bestScore = -Infinity;
  for (const p of FFA_SPAWNS) {
    let clear = true;
    for (const s of w.structures) {
      if (!s.grid.cells.some((c) => c)) continue;
      const hx = (s.grid.size.x * BLOCK_SIZE) / 2 + 3;
      const hz = (s.grid.size.z * BLOCK_SIZE) / 2 + 3;
      if (Math.abs(p.x - s.x) < hx && Math.abs(p.z - s.z) < hz) {
        clear = false;
        break;
      }
    }
    if (!clear) continue;
    for (const m of w.mines) {
      if (Math.hypot(p.x - m.x, p.z - m.z) < 7) { clear = false; break; }
    }
    if (!clear) continue;
    for (const c of w.caltrops) {
      if (Math.hypot(p.x - c.x, p.z - c.z) < c.radius + 2) { clear = false; break; }
    }
    if (!clear) continue;
    let score = Infinity;
    for (const t of w.tanks) {
      if (!t.alive) continue;
      score = Math.min(score, Math.hypot(t.x - p.x, t.z - p.z));
    }
    if (score > bestScore) {
      bestScore = score;
      best = { x: p.x, z: p.z, heading: Math.atan2(-p.x, -p.z) };
    }
  }
  return best ?? {
    x: FFA_SPAWNS[0].x,
    z: FFA_SPAWNS[0].z,
    heading: Math.atan2(-FFA_SPAWNS[0].x, -FFA_SPAWNS[0].z),
  };
}
