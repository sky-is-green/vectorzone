import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { MAPS, MAP_IDS } from './maps';
import { STORM_TICKS } from './sky';
import { fenceAlive } from './fence';
import { FFA_SPAWNS } from './spawn';
import type { TankCommand } from './tank';

const N: TankCommand = { throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0, fire: false };

describe('arena presets', () => {
  it('both maps build with valid fence pylon references', () => {
    for (const id of MAP_IDS) {
      const w = createWorld(5, id);
      for (const f of w.fences) {
        expect(w.structures.some((s) => s.id === f.pylonA)).toBe(true);
        expect(w.structures.some((s) => s.id === f.pylonB)).toBe(true);
        expect(fenceAlive(w, f)).toBe(true);
      }
    }
  });

  it('stays inside the draw-call budget', () => {
    for (const id of MAP_IDS) {
      const n = createWorld(5, id).structures.length;
      // Maze walls are static single-chunk bodies; the larger CQB layout is
      // still bounded to one merged mesh plus one fat-line body per wall.
      expect(n * 2 + 14).toBeLessThan(id === 'maze' ? 200 : 100);
    }
  });

  it('never overlaps neutral minefields with caltrop zones', () => {
    const worlds = [
      createWorld(9, 'battleground'),
      createWorld(9, 'battleground', 'mines', 'tdm'),
      createWorld(10, 'classic', 'mines', 'ffa', { ffaEdgeSpawns: true }),
      createWorld(10, 'classic', 'mines', 'tdm'),
    ];
    for (const w of worlds) {
      const mines = w.mines.filter((m) => m.owner < 0);
      const caltrops = w.caltrops.filter((c) => c.owner < 0);
      for (const c of caltrops) {
        for (const m of mines) {
          expect(Math.hypot(c.x - m.x, c.z - m.z)).toBeGreaterThan(c.radius + 2.7);
        }
      }
      for (let i = 0; i < caltrops.length; i++) {
        for (let j = i + 1; j < caltrops.length; j++) {
          const a = caltrops[i];
          const b = caltrops[j];
          expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeGreaterThan(a.radius + b.radius);
        }
      }
    }
  });

  it('FFA spawns at the arena edge with scattered neutral hazards', () => {
    const forest = createWorld(10, 'classic', 'mines', 'ffa', { ffaEdgeSpawns: true });
    expect(Math.hypot(forest.tanks[0].x, forest.tanks[0].z)).toBeGreaterThan(150);
    expect(forest.mines.filter((m) => m.owner < 0).length).toBeGreaterThanOrEqual(80);
    expect(forest.caltrops.filter((c) => c.owner < 0)).toHaveLength(10);
    for (const p of FFA_SPAWNS) {
      expect(forest.mines.every((m) => Math.hypot(m.x - p.x, m.z - p.z) > 30)).toBe(true);
      expect(forest.caltrops.every((c) => Math.hypot(c.x - p.x, c.z - p.z) > 28)).toBe(true);
    }
  });

  it('only FOREST has trees; BATTLEGROUND is hazard-dense', () => {
    expect(MAPS.classic.label).toBe('FOREST');
    expect(MAPS.battleground.label).toBe('BATTLEGROUND');
    expect(MAPS.battleground.placements.every((p) => p.kind !== 'pine')).toBe(true);
    const w = createWorld(9, 'battleground');
    expect(w.structures.filter((s) => s.kind === 'pine')).toHaveLength(0);
    expect(w.structures).toHaveLength(0);
    expect(Math.hypot(w.tanks[0].x, w.tanks[0].z)).toBeGreaterThan(150);
    expect(w.mines.filter((m) => m.owner < 0).length).toBeGreaterThanOrEqual(100);
    expect(w.caltrops.filter((c) => c.owner < 0)).toHaveLength(14);
    for (const p of FFA_SPAWNS) {
      expect(w.mines.every((m) => Math.hypot(m.x - p.x, m.z - p.z) > 30)).toBe(true);
      expect(w.caltrops.every((c) => Math.hypot(c.x - p.x, c.z - p.z) > 28)).toBe(true);
    }
  });
});

describe('forest TDM cover and hazard ring', () => {
  it('puts dense cover in the centre and hazards on the outskirts', () => {
    const w = createWorld(12, 'classic', 'mines', 'tdm');
    const pines = w.structures.filter((s) => s.kind === 'pine');
    const central = pines.filter((s) => Math.hypot(s.x, s.z) < 90);
    const outskirts = pines.filter((s) => Math.hypot(s.x, s.z) > 120);
    expect(central.length).toBeGreaterThan(15);
    expect(outskirts.length).toBeLessThanOrEqual(4);
    const neutralMines = w.mines.filter((m) => m.owner < 0);
    const neutralCaltrops = w.caltrops.filter((c) => c.owner < 0);
    expect(neutralMines.length).toBeGreaterThan(30);
    expect(neutralCaltrops.length).toBeGreaterThan(5);
    expect(neutralMines.every((m) => Math.hypot(m.x, m.z) > 90)).toBe(true);
    expect(neutralCaltrops.every((c) => Math.hypot(c.x, c.z) > 90)).toBe(true);
  });
});

describe('sky events', () => {
  it('rolls one dominant hazard on hazard maps and stays calm in the maze', () => {
    const seen = new Set<string>();
    for (const seed of [1, 2, 3, 4, 5, 6, 7, 8]) {
      const w = createWorld(seed, 'battleground');
      seen.add(w.hazard);
      expect(w.sky.storm).toBe(w.hazard === 'storm');
      expect(w.sky.volcano).toBe(w.hazard === 'volcano');
      expect(w.sky.meteors).toBe(true);
    }
    expect(seen.has('storm')).toBe(true);
    expect(seen.has('volcano')).toBe(true);

    const maze = createWorld(6, 'maze');
    expect(maze.hazard).toBe('calm');
    expect(maze.sky).toEqual({ storm: false, meteors: false, volcano: false });
  });

  it('pins a hazard deterministically for replays and tests', () => {
    expect(createWorld(42, 'classic').hazard).toBe(createWorld(42, 'classic').hazard);
    const storm = createWorld(42, 'classic', 'mines', 'ffa', { hazard: 'storm' });
    expect(storm.sky).toEqual({ storm: true, meteors: true, volcano: false });
    const volcano = createWorld(42, 'classic', 'mines', 'ffa', { hazard: 'volcano' });
    expect(volcano.sky).toEqual({ storm: false, meteors: true, volcano: true });
  });

  it('a storm map actually storms, slows hardware, and grounds air support', () => {
    const w = createWorld(6, 'battleground', 'mines', 'ffa', { hazard: 'storm' });
    w.nextSpawnTick = 1e9;
    w.nextSuperTick = 1e9;
    w.nextMissileTick = 1e9;
    w.nextBomberTick = 1e9;
    w.nextMeteorTick = 1e9;
    w.stormChance = 1;
    w.nextStormTick = 1;
    let sawStorm = false;
    for (let i = 0; i < 20; i++) {
      stepWorld(w, [N]);
      sawStorm ||= w.events.some((e) => e.kind === 'ionStorm');
    }
    expect(sawStorm).toBe(true);
    expect(w.stormUntil - w.tick).toBeGreaterThan(STORM_TICKS - 20);
    const t = w.tanks[0];
    const x = t.x;
    stepWorld(w, [{ ...N, throttle: 1 }]);
    // Half-rate drive: a full throttle still barely moves under interference.
    expect(Math.hypot(t.x - x, t.z - t.z)).toBeLessThan(0.2);
  });
});
