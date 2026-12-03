import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { makeStructure, type Structure } from './structure';
import { BLOCK_SIZE } from './grid';
import { MAZE_LAYOUT, MAZE_TDM_LAYOUT } from './maze-layout';
import { createEnemyTank, type TankCommand } from './tank';
import { createBrain } from './ai';
import { MAZE_HALF, MAZE_TDM_HALF, MAZE_SPAWNS } from './maps';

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

function mazeDistance(
  layout: typeof MAZE_LAYOUT,
  from: [number, number],
  to: [number, number],
): number {
  const { n, cells } = layout;
  const seen = new Int16Array(n * n).fill(-1);
  const queue: number[] = [from[1] * n + from[0]];
  seen[queue[0]] = 0;
  const goal = to[1] * n + to[0];
  for (let head = 0; head < queue.length; head++) {
    const at = queue[head];
    if (at === goal) return seen[at];
    const c = at % n;
    const r = Math.floor(at / n);
    const cell = cells[at];
    for (const [open, nc, nr] of [
      [cell.n, c, r + 1],
      [cell.e, c + 1, r],
      [cell.s, c, r - 1],
      [cell.w, c - 1, r],
    ] as const) {
      if (!open || nc < 0 || nr < 0 || nc >= n || nr >= n) continue;
      const ni = nr * n + nc;
      if (seen[ni] >= 0) continue;
      seen[ni] = seen[at] + 1;
      queue.push(ni);
    }
  }
  return -1;
}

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

function mazeEdges(layout: typeof MAZE_LAYOUT): [number, number][] {
  const out: [number, number][] = [];
  const { n, cells } = layout;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const at = r * n + c;
      if (cells[at].e && c + 1 < n) out.push([at, at + 1]);
      if (cells[at].n && r + 1 < n) out.push([at, at + n]);
    }
  }
  return out;
}

/** Unit-capacity augmenting paths: count edge-disjoint entrance routes. */
function mazeMaxFlow(layout: typeof MAZE_LAYOUT, from: number, to: number): number {
  const { n } = layout;
  const cap = new Map<string, number>();
  const adj = Array.from({ length: n * n }, () => [] as number[]);
  for (const [a, b] of mazeEdges(layout)) {
    cap.set(`${a}:${b}`, 1);
    cap.set(`${b}:${a}`, 1);
    adj[a].push(b);
    adj[b].push(a);
  }
  let flow = 0;
  for (;;) {
    const prev = new Int16Array(n * n).fill(-1);
    const queue = [from];
    prev[from] = from;
    for (let head = 0; head < queue.length && prev[to] < 0; head++) {
      const at = queue[head];
      for (const nb of adj[at]) {
        if (prev[nb] >= 0 || (cap.get(`${at}:${nb}`) ?? 0) <= 0) continue;
        prev[nb] = at;
        queue.push(nb);
      }
    }
    if (prev[to] < 0) return flow;
    for (let at = to; at !== from; at = prev[at]) {
      const p = prev[at];
      cap.set(`${p}:${at}`, (cap.get(`${p}:${at}`) ?? 1) - 1);
      cap.set(`${at}:${p}`, (cap.get(`${at}:${p}`) ?? 0) + 1);
    }
    flow++;
  }
}

describe('MAZE map', () => {
  it('builds a fixed set of indestructible corridor walls', () => {
    const w = createWorld(3, 'maze');
    const maze = w.structures.filter((s) => s.kind.startsWith('maze'));
    expect(maze.length).toBeGreaterThan(20);
    expect(maze.every((s) => s.indestructible === true)).toBe(true);
    expect(w.structures).toHaveLength(maze.length);
  });

  it('is a braided maze with no dead ends', () => {
    for (const cell of MAZE_LAYOUT.cells) {
      const exits = Number(cell.n) + Number(cell.e) + Number(cell.s) + Number(cell.w);
      expect(exits).toBeGreaterThanOrEqual(2);
    }
  });

  it('gives TDM a closed, long two-entrance route with no dead ends', () => {
    for (const cell of MAZE_TDM_LAYOUT.cells) {
      const exits = Number(cell.n) + Number(cell.e) + Number(cell.s) + Number(cell.w);
      expect(exits).toBeGreaterThanOrEqual(2);
    }
    expect(mazeDistance(MAZE_TDM_LAYOUT, [0, 3], [MAZE_TDM_LAYOUT.n - 1, 3])).toBeGreaterThanOrEqual(20);
  });

  it('offers two real TDM routes and keeps the centre off the shortest line', () => {
    const n = MAZE_TDM_LAYOUT.n;
    const from = 3 * n;
    const to = 3 * n + n - 1;
    expect(mazeMaxFlow(MAZE_TDM_LAYOUT, from, to)).toBeGreaterThanOrEqual(2);
    const center = 3 * n + 3;
    const cell = MAZE_TDM_LAYOUT.cells[center];
    const degree = Number(cell.n) + Number(cell.e) + Number(cell.s) + Number(cell.w);
    expect(degree).toBeLessThanOrEqual(2);
  });

  it('has three openings per side and one entrance per spawn', () => {
    const w = createWorld(3, 'maze');
    const side = (x: number, z: number, kind: 'mazeWallX' | 'mazeWallZ'): Structure[] =>
      w.structures.filter((s) => s.kind === kind && Math.abs(s.x - x) < 0.1 && Math.abs(s.z - z) < 0.1);
    for (const sideName of ['w', 'e', 'n', 's'] as const) {
      const walls = w.structures.filter((s) => {
        if (sideName === 'w') return s.kind === 'mazeWallZ' && Math.abs(s.x + MAZE_HALF) < 0.1;
        if (sideName === 'e') return s.kind === 'mazeWallZ' && Math.abs(s.x - MAZE_HALF) < 0.1;
        if (sideName === 's') return s.kind === 'mazeWallX' && Math.abs(s.z + MAZE_HALF) < 0.1;
        return s.kind === 'mazeWallX' && Math.abs(s.z - MAZE_HALF) < 0.1;
      });
      expect(walls).toHaveLength(MAZE_LAYOUT.n - 3);
    }
    for (const p of w.spawns) {
      const onWest = p.x < -MAZE_HALF;
      const onEast = p.x > MAZE_HALF;
      const onSouth = p.z < -MAZE_HALF;
      if (onWest || onEast) {
        const x = onWest ? -MAZE_HALF : MAZE_HALF;
        expect(side(x, p.z, 'mazeWallZ'), `west/east opening ${p.z}`).toHaveLength(0);
      } else {
        const z = onSouth ? -MAZE_HALF : MAZE_HALF;
        expect(side(p.x, z, 'mazeWallX'), `north/south opening ${p.x}`).toHaveLength(0);
      }
    }
  });

  it('gives every player their own sealed spawn corridor', () => {
    const w = createWorld(3, 'maze');
    for (let i = 0; i < w.spawns.length; i++) {
      const p = w.spawns[i];
      expect(Math.abs(p.x) > MAZE_HALF || Math.abs(p.z) > MAZE_HALF, `spawn ${p.x},${p.z}`).toBe(true);
      expect(blocked(w, p.x, p.z, 2.5), `spawn ${p.x},${p.z}`).toBe(false);
      expect(walkable(w, p, { x: 0, z: 0 }), `path from ${p.x},${p.z}`).toBe(true);
      for (let j = 0; j < i; j++) {
        const q = w.spawns[j];
        expect(Math.hypot(p.x - q.x, p.z - q.z), `spawn pair ${i}/${j}`).toBeGreaterThan(30);
      }
    }
    for (const p of w.spawns) {
      const back = p.x < -MAZE_HALF
        ? { kind: 'mazeWallZ' as const, x: -MAZE_HALF - 18, z: p.z }
        : p.x > MAZE_HALF
          ? { kind: 'mazeWallZ' as const, x: MAZE_HALF + 18, z: p.z }
          : p.z < -MAZE_HALF
            ? { kind: 'mazeWallX' as const, x: p.x, z: -MAZE_HALF - 18 }
            : { kind: 'mazeWallX' as const, x: p.x, z: MAZE_HALF + 18 };
      const found = w.structures.some(
        (s) => s.kind === back.kind && Math.abs(s.x - back.x) < 0.1 && Math.abs(s.z - back.z) < 0.1,
      );
      expect(found, `back wall for ${p.x},${p.z}`).toBe(true);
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

  it('connects the west and east entry corridors through the maze', () => {
    const w = createWorld(3, 'maze');
    for (const p of w.spawns.slice(1)) {
      expect(walkable(w, w.spawns[0], p), `spawn ${p.x},${p.z}`).toBe(true);
    }
  });

  it('closes the maze in TDM and keeps the T-bases as the only spawn rooms', () => {
    const w = createWorld(4, 'maze', 'mines', 'tdm', { humanCount: 4 });
    const maze = w.structures.filter((s) => s.kind.startsWith('maze'));
    expect(maze.length).toBeGreaterThan(20);
    // Outside the perimeter there are only the four short TDM connector runs.
    const outside = maze.filter((s) => Math.max(Math.abs(s.x), Math.abs(s.z)) > MAZE_TDM_HALF + 0.1);
    expect(outside).toHaveLength(4);
    for (const m of outside) {
      expect(m.kind).toBe('mazeWallX30');
      expect(Math.abs(Math.abs(m.z) - 12)).toBeLessThan(0.1);
      expect(Math.abs(m.x)).toBeLessThanOrEqual(MAZE_TDM_HALF + 30.1);
    }
    const west = maze.filter((s) => s.kind === 'mazeWallZ30' && Math.abs(s.x + MAZE_TDM_HALF) < 0.1);
    const east = maze.filter((s) => s.kind === 'mazeWallZ30' && Math.abs(s.x - MAZE_TDM_HALF) < 0.1);
    const south = maze.filter((s) => s.kind === 'mazeWallX30' && Math.abs(s.z + MAZE_TDM_HALF) < 0.1);
    const north = maze.filter((s) => s.kind === 'mazeWallX30' && Math.abs(s.z - MAZE_TDM_HALF) < 0.1);
    expect(west).toHaveLength(MAZE_LAYOUT.n - 1);
    expect(east).toHaveLength(MAZE_LAYOUT.n - 1);
    expect(south).toHaveLength(MAZE_LAYOUT.n);
    expect(north).toHaveLength(MAZE_LAYOUT.n);
    expect(west.some((s) => Math.abs(s.z) < 0.1)).toBe(false);
    expect(east.some((s) => Math.abs(s.z) < 0.1)).toBe(false);
    expect(w.bases).toHaveLength(2);
    const a = w.bases.find((b) => b.team === 0)!;
    const b = w.bases.find((b) => b.team === 1)!;
    expect(w.tanks.filter((t) => t.human).map((t) => t.team).sort()).toEqual([0, 0, 1, 1]);
    expect(walkable(w, { x: a.spawnX, z: a.spawnZ }, { x: b.spawnX, z: b.spawnZ })).toBe(true);
  });

  it('TDM bases, capture circles and maze walls do not overlap', () => {
    const w = createWorld(4, 'maze', 'mines', 'tdm', { humanCount: 4 });
    const maze = w.structures.filter((s) => s.kind.startsWith('maze'));
    const base = w.structures.filter((s) => s.kind.startsWith('base'));
    expect(maze.length).toBeGreaterThan(20);
    expect(base.length).toBeGreaterThan(0);
    const connector = (m: Structure): boolean =>
      m.kind === 'mazeWallX30' && Math.abs(Math.abs(m.z) - 12) < 0.1 && Math.abs(m.x) > MAZE_TDM_HALF + 0.1;
    for (const m of maze) {
      expect(m.indestructible).toBe(true);
      // Connector runs deliberately meet the existing T-base stem walls.
      if (!connector(m)) {
        for (const b of base) expect(overlaps(m, b), `maze/base ${m.id}/${b.id}`).toBe(false);
      }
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

  it('pathfinds from the west T-base through the TDM maze', () => {
    const w = createWorld(12, 'maze', 'mines', 'tdm', { humanCount: 1 });
    const base = w.bases.find((b) => b.team === 0)!;
    const ai = createEnemyTank(1, 'super', base.spawnX, base.spawnZ, 0, 0);
    const target = createEnemyTank(2, 'slow', 0, 0, 0, 1);
    ai.spawnTick = -1000;
    target.spawnTick = -1000;
    w.tick = 10;
    w.tanks = [ai, target];
    w.brains.clear();
    w.brains.set(1, createBrain('super'));
    w.players.clear();
    w.awareness.clear();
    w.awareness.set(1, new Map([[2, {
      x: 0, z: 0, heading: 0, turretYaw: 0, tick: w.tick, source: 'ping',
    }]]));
    w.nextSpawnTick = 1e9;
    w.nextSuperTick = 1e9;
    w.nextMissileTick = 1e9;
    w.nextBomberTick = 1e9;
    w.nextStormTick = 1e9;
    w.nextMeteorTick = 1e9;
    let closest = Infinity;
    let enteredMaze = false;
    for (let i = 0; i < 8000; i++) {
      stepWorld(w, []);
      closest = Math.min(closest, Math.hypot(ai.x, ai.z));
      if (Math.abs(ai.x) <= MAZE_TDM_HALF && Math.abs(ai.z) <= MAZE_TDM_HALF) enteredMaze = true;
    }
    expect(enteredMaze).toBe(true);
    expect(closest).toBeLessThan(60);
  }, 15000);

  it('chases a minimap ping from a sealed spawn corridor into the maze', () => {
    const w = createWorld(11, 'maze');
    const ai = createEnemyTank(1, 'super', MAZE_SPAWNS[0].x, MAZE_SPAWNS[0].z, MAZE_SPAWNS[0].heading);
    const target = createEnemyTank(2, 'slow', 0, 0, 0);
    ai.spawnTick = -1000;
    target.spawnTick = -1000;
    w.tanks = [ai, target];
    w.brains.clear();
    w.brains.set(1, createBrain('super'));
    w.players.clear();
    w.awareness.clear();
    w.awareness.set(1, new Map([[2, {
      x: 0, z: 0, heading: 0, turretYaw: 0, tick: w.tick, source: 'ping',
    }]]));
    w.nextSpawnTick = 1e9;
    w.nextSuperTick = 1e9;
    w.nextMissileTick = 1e9;
    w.nextBomberTick = 1e9;
    w.nextStormTick = 1e9;
    w.nextMeteorTick = 1e9;
    let closest = Infinity;
    for (let i = 0; i < 6000; i++) {
      stepWorld(w, []);
      closest = Math.min(closest, Math.hypot(ai.x, ai.z));
    }
    expect(closest).toBeLessThan(50);
  });
});
