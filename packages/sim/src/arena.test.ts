import { describe, expect, it } from 'vitest';
import { SOLID_PLACEMENTS, solidGrid } from './arena';
import { CLASSIC_STRUCTURES } from './structure';
import { createWorld, stepWorld } from './world';
import type { TankCommand } from './tank';

const N: TankCommand = { throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0, fire: false };

describe('arena solids (all destructible, user direction 2026-11-25)', () => {
  it('classic layout places broadleaf and pine trees as structures', () => {
    expect(SOLID_PLACEMENTS.length).toBeGreaterThan(8);
    const trees = CLASSIC_STRUCTURES.filter((s) => s.kind === 'tree');
    const pines = CLASSIC_STRUCTURES.filter((s) => s.kind === 'pine');
    expect(trees.length).toBe(7);
    expect(pines.length).toBe(6);
    for (const s of [...trees, ...pines]) {
      expect(s.grid.cells.some((c) => c)).toBe(true);
      expect(Math.abs(s.x)).toBeLessThan(190);
      expect(Math.abs(s.z)).toBeLessThan(190);
    }
  });

  it('tree grids are larger than tanks with thick trunks', () => {
    const tree = solidGrid('tree');
    const pine = solidGrid('pine');
    expect(tree.size).toMatchObject({ x: 17, y: 30, z: 17 });
    expect(pine.size).toMatchObject({ x: 17, y: 40, z: 17 });
    for (const g of [tree, pine]) {
      for (let z = 5; z <= 10; z++) {
        for (let x = 5; x <= 10; x++) expect(g.cells[x + z * g.size.x * g.size.y]).toBeTruthy();
      }
    }
    expect(tree.cells.filter((c) => c).length).toBeGreaterThan(1000);
    expect(pine.cells.filter((c) => c).length).toBeGreaterThan(1000);
  });

  it('a tank plows through a classic tree, smashing it', () => {
    const w = createWorld(31);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    const tree = w.structures.find((s) => s.kind === 'tree' && s.x === 24 && s.z === 30)!;
    const before = tree.grid.cells.filter((c) => c).length;
    const t = w.tanks[0];
    t.x = 24;
    t.z = 20;
    t.heading = 0;
    for (let i = 0; i < 600; i++) stepWorld(w, [{ ...N, throttle: 1 }]);
    expect(t.z).toBeGreaterThan(31); // passed through
    expect(tree.grid.cells.filter((c) => c).length).toBeLessThan(before);
  });

  it('shells tunnel a classic pine', () => {
    const w = createWorld(31);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    const pine = w.structures.find((s) => s.kind === 'pine' && s.x === -15 && s.z === 55)!;
    const before = pine.grid.cells.filter((c) => c).length;
    w.shells.push({ id: 900, owner: -1, pos: [-15, 0.45, 45], dir: [0, 0, 1], budget: 40, alive: true });
    for (let i = 0; i < 20; i++) stepWorld(w, [N]);
    expect(pine.grid.cells.filter((c) => c).length).toBeLessThan(before);
  });
});