import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { makeStructure } from './structure';
import { createGrid, getCell, setCell } from './grid';
import { MATCH_TICKS } from './combat';
import type { TankCommand } from './tank';
import type { Shell } from './combat';

const N: TankCommand = { throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0, fire: false };

describe('ramming & shot-blocking (user direction 2026-11-25)', () => {
  it('a tank plows THROUGH a destructible wall, smashing blocks', () => {
    const w = createWorld(21);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    const s = makeStructure(700, 'wall', 0, 20);
    w.structures.push(s);
    const t = w.tanks[0];
    t.heading = 0;
    t.x = 1.2; // graze the right half; left half must survive
    for (let i = 0; i < 600; i++) stepWorld(w, [{ ...N, throttle: 1 }]);
    expect(t.z).toBeGreaterThan(22); // passed through, not stopped
    // the path it plowed is gone
    const cx = Math.floor((t.x - s.x) / 0.3 + s.grid.size.x / 2);
    expect(getCell(s.grid, Math.max(0, Math.min(9, cx)), 0, 0)).toBeNull();
    expect(getCell(s.grid, 0, 0, 0)).not.toBeNull(); // untouched half stands
  });

  it('classic trees are destructible too (no indestructible class)', () => {
    const w = createWorld(21);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    const tree = w.structures.find((s) => s.kind === 'pine' && s.x === 24 && s.z === 30)!;
    const t = w.tanks[0];
    t.x = 24;
    t.z = 10;
    t.heading = 0;
    for (let i = 0; i < 600; i++) stepWorld(w, [{ ...N, throttle: 1 }]);
    expect(t.z).toBeGreaterThan(31); // plowed through, not stopped
    expect(tree.grid.cells.filter((c) => c).length).toBe(0);
    // The largest part of the tree tumbles, then settles into a low obstacle.
    const debris = w.structures.find((s) => s.kind === 'debris');
    expect(debris).toBeDefined();
    expect(debris!.grid.cells.filter((c) => c).length).toBeGreaterThan(0);
  });

  it('fallen debris blocks a tank instead of vanishing', () => {
    const w = createWorld(36);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    const grid = createGrid({ x: 9, y: 2, z: 9 });
    for (let z = 0; z < 9; z++)
      for (let x = 0; x < 9; x++)
        for (let y = 0; y < 2; y++)
          setCell(grid, x, y, z, { type: 'hull', hp: 3 });
    w.structures.push({ id: 950, kind: 'debris', grid, x: 0, z: 20 });
    const t = w.tanks[0];
    t.x = 0;
    t.z = 8;
    t.heading = 0;
    for (let i = 0; i < 300; i++) stepWorld(w, [{ ...N, throttle: 1 }]);
    expect(t.z).toBeLessThan(19.5);
  });

  it('shells tunnel classic trees', () => {
    const w = createWorld(21);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    const tree = w.structures.find((s) => s.kind === 'pine' && s.x === 24 && s.z === 30)!;
    const before = tree.grid.cells.filter((c) => c).length;
    const sh: Shell = { id: 900, owner: -1, pos: [24, 0.5, 10], dir: [0, 0, 1], budget: 40, alive: true };
    w.shells.push(sh);
    for (let i = 0; i < 30; i++) stepWorld(w, [N]);
    expect(tree.grid.cells.filter((c) => c).length).toBeLessThan(before);
  });

  it('does not damage canopy while driving beneath it', () => {
    const w = createWorld(33);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    w.structures = [makeStructure(700, 'pine', 0, 15)];
    const tree = w.structures[0];
    const before = tree.grid.cells.filter((c) => c).length;
    const t = w.tanks[0];
    t.x = 2.5; // under the canopy edge, outside the 1.5m trunk
    t.z = 15;
    t.heading = 0;
    t.speed = 1;
    stepWorld(w, [{ ...N, throttle: 1 }]);
    expect(tree.grid.cells.filter((c) => c).length).toBe(before);
  });

  it('knocks contacted structure blocks loose as falling chunks', () => {
    const w = createWorld(34);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    w.structures = [makeStructure(701, 'pine', 0, 12)];
    const t = w.tanks[0];
    t.x = 0;
    t.z = 5;
    t.heading = 0;
    let sawChunk = false;
    for (let i = 0; i < 300; i++) {
      stepWorld(w, [{ ...N, throttle: 1 }]);
      sawChunk ||= w.chunks.length > 0;
    }
    expect(sawChunk).toBe(true);
  });

  it('detonates red ammo blocks when rammed', () => {
    const w = createWorld(35);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    w.structures = [makeStructure(702, 'depot', 0, 12)];
    const t = w.tanks[0];
    t.x = 0;
    t.z = 5;
    t.heading = 0;
    let exploded = false;
    for (let i = 0; i < 300; i++) {
      stepWorld(w, [{ ...N, throttle: 1 }]);
      exploded ||= w.events.some((e) => e.kind === 'explosion' && e.source === 'ammo');
    }
    expect(exploded).toBe(true);
  });

  it('match end freezes the world', () => {
    const w = createWorld(21);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    w.tick = MATCH_TICKS - 1;
    stepWorld(w, [N]);
    expect(w.phase).toBe('over');
    const frozen = w.tick;
    for (let i = 0; i < 60; i++) stepWorld(w, [{ ...N, throttle: 1 }]);
    expect(w.tick).toBe(frozen);
    expect(w.tanks[0].z).toBe(0);
  });
});