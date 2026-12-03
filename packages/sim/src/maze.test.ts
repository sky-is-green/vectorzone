import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { makeStructure, type Structure } from './structure';
import { BLOCK_SIZE } from './grid';
import { FFA_SPAWNS } from './spawn';
import { createEnemyTank, type TankCommand } from './tank';
import { createBrain } from './ai';

const N: TankCommand = { throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0, fire: false };

function halfExtents(s: Structure): { x: number; z: number } {
  return {
    x: (s.grid.size.x * BLOCK_SIZE) / 2,
    z: (s.grid.size.z * BLOCK_SIZE) / 2,
  };
}

function overlaps(a: Structure, b: Structure): boolean {
  const ax = halfExtents(a);
  const bx = halfExtents(b);
  return Math.abs(a.x - b.x) < ax.x + bx.x && Math.abs(a.z - b.z) < ax.z + bx.z;
}

function blocked(world: ReturnType<typeof createWorld>, x: number, z: number, margin: number): boolean {
  for (const s of world.structures) {
    if (!s.grid.cells.some((c) => c)) continue;
    const h = halfExtents(s);
    if (Math.abs(x - s.x) < h.x + margin && Math.abs(z - s.z) < h.z + margin) return true;
  }
  return false;
}

const liveCells = (s: Structure): number => s.grid.cells.filter((c) => c).length;

/** Coarse walkability check: can a tank-sized point cross the layout? */
function walkable(world: ReturnType<typeof createWorld>, from: { x: number; z: number }, to: { x: number; z: number }): boolean {
  const step = 2;
  const min = -190;
  const size = Math.ceil(380 / step);
  const free = (x: number, z: number): boolean => !blocked(world, x, z, 2.5);
  const index = (x: number, z: number): number =>
    Math.floor((z - min) / step) * size + Math.floor((x - min) / step);
  const point = (i: number): { x: number; z: number } => ({
    x: min + ((i % size) + 0.5) * step,
    z: min + (Math.floor(i / size) + 0.5) * step,
  });
  const start = index(from.x, from.z);
  const goal = index(to.x, to.z);
  if (start === goal) return true;
  const sp = point(start);
  const gp = point(goal);
  if (!free(sp.x, sp.z) || !free(gp.x, gp.z)) return false;
  const seen = new Uint8Array(size * size);
  const queue: number[] = [start];
  seen[start] = 1;
  for (let head = 0; head < queue.length; head++) {
    const at = queue[head];
    if (at === goal) return true;
    const p = point(at);
    for (const [dx, dz] of [[step, 0], [-step, 0], [0, step], [0, -step]] as const) {
      const nx = p.x + dx;
      const nz = p.z + dz;
      if (nx < min || nz < min || nx > 190 || nz > 190) continue;
      const ni = index(nx, nz);
      if (seen[ni] || !free(nx, nz)) continue;
      seen[ni] = 1;
      queue.push(ni);
    }
  }
  return false;
}

describe('MAZE map', () => {
  it('builds a fixed set of indestructible corridor walls', () => {
    const w = createWorld(3, 'maze');
    const maze = w.structures.filter((s) => s.kind.startsWith('maze'));
    expect(maze.length).toBeGreaterThan(20);
    expect(maze.every((s) => s.indestructible === true)).toBe(true);
    expect(w.structures).toHaveLength(maze.length);
  });

  it('keeps all eight FFA edge spawns clear', () => {
    const w = createWorld(3, 'maze');
    for (const p of FFA_SPAWNS) {
      expect(blocked(w, p.x, p.z, 2.5), `spawn ${p.x},${p.z}`).toBe(false);
    }
  });

  it('shells cannot chip maze walls', () => {
    const w = createWorld(3, 'battleground');
    w.nextSpawnTick = 1e9;
    w.nextMissileTick = 1e9;
    w.nextBomberTick = 1e9;
    const wall = makeStructure(700, 'mazeWallX', 0, 12, undefined, true);
    w.structures = [wall];
    const before = liveCells(wall);
    w.shells.push({ id: 900, owner: -1, pos: [0, 1.2, 0], dir: [0, 0, 1], budget: 8, alive: true });
    for (let i = 0; i < 30; i++) stepWorld(w, [N]);
    expect(liveCells(wall)).toBe(before);
  });

  it('tanks cannot ram maze walls down or drive through them', () => {
    const w = createWorld(3, 'battleground');
    w.nextSpawnTick = 1e9;
    w.nextMissileTick = 1e9;
    w.nextBomberTick = 1e9;
    const wall = makeStructure(700, 'mazeWallX', 0, 30, undefined, true);
    w.structures = [wall];
    const tank = w.tanks[0];
    tank.x = 0;
    tank.z = 20;
    tank.heading = 0;
    const before = liveCells(wall);
    for (let i = 0; i < 240; i++) stepWorld(w, [{ ...N, throttle: 1 }]);
    expect(liveCells(wall)).toBe(before);
    expect(tank.z).toBeLessThan(30);
  });

  it('keeps every FFA spawn connected through the corridors', () => {
    const w = createWorld(3, 'maze');
    for (const p of FFA_SPAWNS.slice(1)) {
      expect(walkable(w, FFA_SPAWNS[0], p), `spawn ${p.x},${p.z}`).toBe(true);
    }
  });

  it('TDM bases, capture circles and maze walls do not overlap', () => {
    const w = createWorld(4, 'maze', 'mines', 'tdm', { humanCount: 4 });
    const maze = w.structures.filter((s) => s.kind.startsWith('maze'));
    const base = w.structures.filter((s) => s.kind.startsWith('base'));
    expect(maze.length).toBeGreaterThan(20);
    expect(base.length).toBeGreaterThan(0);
    for (const m of maze) {
      expect(m.indestructible).toBe(true);
      for (const b of base) expect(overlaps(m, b), `maze/base ${m.id}/${b.id}`).toBe(false);
      for (const zone of w.bases) {
        for (const stage of zone.stages) {
          const h = halfExtents(m);
          const dx = Math.max(0, Math.abs(stage.x - m.x) - h.x);
          const dz = Math.max(0, Math.abs(stage.z - m.z) - h.z);
          expect(Math.hypot(dx, dz)).toBeGreaterThan(stage.radius + 2);
        }
        expect(blocked(w, zone.spawnX, zone.spawnZ, 2.5)).toBe(false);
      }
    }
    const west = w.bases.find((b) => b.team === 0)!;
    const east = w.bases.find((b) => b.team === 1)!;
    expect(walkable(w, { x: west.spawnX, z: west.spawnZ }, { x: east.spawnX, z: east.spawnZ })).toBe(true);
  });
});

describe('AI pathfinding', () => {
  it('routes around a long indestructible wall to reach its patrol goal', () => {
    const w = createWorld(7, 'battleground');
    w.tanks = [createEnemyTank(1, 'super', -40, 0, Math.PI / 2)];
    w.brains.set(1, createBrain('super'));
    w.awareness.clear();
    w.mines = [];
    w.caltrops = [];
    w.structures = [makeStructure(700, 'mazeWallX', 0, 0, undefined, true)];
    w.nextSpawnTick = 1e9;
    w.nextSuperTick = 1e9;
    w.nextMissileTick = 1e9;
    w.nextBomberTick = 1e9;
    w.nextStormTick = 1e9;
    w.nextMeteorTick = 1e9;
    const wall = w.structures[0];
    const before = liveCells(wall);
    const brain = w.brains.get(1)!;
    brain.mode = 'patrol';
    brain.patrolGoal = { x: 40, z: 0 };
    brain.nextThink = 0;
    const tank = w.tanks[0];
    for (let i = 0; i < 1400; i++) stepWorld(w, []);
    expect(tank.x).toBeGreaterThan(25);
    expect(liveCells(wall)).toBe(before);
  });
});
