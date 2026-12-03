import { describe, expect, it } from 'vitest';
import { createWorld, hashWorld, stepWorld } from './world';
import { createEnemyTank, neutralCommand, type TankCommand } from './tank';

/**
 * The determinism gate (BUILD.md §3.1): same seed + same command stream →
 * bit-identical state. This is what keeps prediction/reconciliation honest.
 */
const cmd = (over: Partial<TankCommand> = {}): TankCommand => ({
  ...neutralCommand(),
  ...over,
});

function run(seed: number, commands: TankCommand[], ticks: number) {
  const w = createWorld(seed);
  for (let i = 0; i < ticks; i++) stepWorld(w, [commands[i % commands.length]]);
  return w;
}

describe('world determinism', () => {
  it('same seed + same commands → identical hash', { timeout: 20000 }, () => {
    const script = [cmd({ throttle: 1 }), cmd({ turn: 1, turretYaw: -1 }), cmd({ gunPitch: 1 })];
    const a = run(0xc0ffee, script, 3000);
    const b = run(0xc0ffee, script, 3000);
    expect(hashWorld(a)).toBe(hashWorld(b));
    expect(a.tick).toBe(3000);
  });

  it('different commands → different hashes', () => {
    const a = run(1, [cmd({ throttle: 1 })], 600);
    const b = run(1, [cmd({ throttle: -1 })], 600);
    expect(hashWorld(a)).not.toBe(hashWorld(b));
  });

  it('different seeds → different hashes (rng state is part of the hash)', () => {
    const a = run(1, [cmd()], 100);
    const b = run(2, [cmd()], 100);
    expect(hashWorld(a)).not.toBe(hashWorld(b));
  });

  it('tick count advances exactly once per step', () => {
    const w = createWorld(42);
    expect(w.tick).toBe(0);
    stepWorld(w);
    stepWorld(w);
    expect(w.tick).toBe(2);
  });

  it('generates a deterministic dense forest', () => {
    const a = createWorld(7, 'classic', 'mines', 'ffa', { denseForest: true });
    const b = createWorld(7, 'classic', 'mines', 'ffa', { denseForest: true });
    expect(a.structures.filter((s) => s.kind === 'pine').length).toBeGreaterThan(30);
    expect(hashWorld(a)).toBe(hashWorld(b));
    expect(a.structures.some((s) => Math.hypot(s.x - a.tanks[0].x, s.z - a.tanks[0].z) < 12)).toBe(false);
  });

  it('generates deterministic TDM base defenses', () => {
    const a = createWorld(8, 'classic', 'mines', 'tdm');
    const b = createWorld(8, 'classic', 'mines', 'tdm');
    expect(hashWorld(a)).toBe(hashWorld(b));
    expect(a.tanks.filter((t) => t.stationary)).toHaveLength(20);
    expect(a.drones).toHaveLength(12);
    expect(a.structures.filter((s) => s.kind.toLowerCase().includes('wall')).length).toBeGreaterThan(40);
  });

  it('keeps every structure id unique with dense forest and TDM bases', () => {
    for (const mode of ['ffa', 'tdm'] as const) {
      const w = createWorld(9, 'classic', 'mines', mode, { denseForest: true });
      const ids = w.structures.map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(Math.max(...ids)).toBeLessThan(w.nextId);
    }
  });
});

describe('tank collision', () => {
  it('separates overlapping tanks instead of letting them occupy the same space', () => {
    const w = createWorld(5);
    w.nextSpawnTick = 1e9;
    const a = w.tanks[0];
    a.x = 0;
    a.z = 0;
    const b = createEnemyTank(2, 'slow', 0, 2, 0);
    b.spawnTick = -1000;
    w.tanks.push(b);
    for (let i = 0; i < 10; i++) stepWorld(w, [{ ...neutralCommand() }]);
    expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeGreaterThan(2.5);
  });
});
