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
  const enemy = w.bases.find((b) => b.team !== team);
  const heading = enemy ? Math.atan2(enemy.x - base.x, enemy.z - base.z) : 0;
  for (let attempt = 0; attempt < 30; attempt++) {
    const a = w.rng.next() * Math.PI * 2;
    const r = base.radius * (0.15 + w.rng.next() * 0.65);
    const x = Math.max(-190, Math.min(190, base.x + Math.sin(a) * r));
    const z = Math.max(-190, Math.min(190, base.z + Math.cos(a) * r));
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
  return { x: base.x, z: base.z, heading };
}
