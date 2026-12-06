import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import type { TankCommand } from './tank';

const N: TankCommand = { throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0, fire: false };

describe('co-op survival waves', () => {
  it('starts with one human team and a friendly AI wingman', () => {
    const w = createWorld(42, 'battleground', 'mines', 'coop');
    expect(w.mode).toBe('coop');
    expect(w.lives).toBe(5);
    expect(w.tanks[0].team).toBe(0);
    for (let i = 0; i < 160; i++) stepWorld(w, [N]);
    expect(w.tanks.some((t) => !t.human && t.alive && t.team === 0)).toBe(true);
  });

  it('spawns wave one, clears it, then opens the next wave', () => {
    const w = createWorld(42, 'battleground', 'mines', 'coop');
    for (let i = 0; i < 160; i++) stepWorld(w, [N]);
    expect(w.wave).toBe(1);
    expect(w.waveState).toBe('active');
    const enemies = w.tanks.filter((t) => !t.human && t.team === 1);
    expect(enemies.length).toBeGreaterThanOrEqual(3);
    for (const t of enemies) t.alive = false;
    stepWorld(w, [N]);
    expect(w.waveState).toBe('cleared');
    expect(w.events.some((e) => e.kind === 'waveCleared' && e.wave === 1)).toBe(true);
    let sawWaveTwo = false;
    for (let i = 0; i < 320; i++) {
      stepWorld(w, [N]);
      sawWaveTwo ||= w.events.some((e) => e.kind === 'waveStart' && e.wave === 2);
    }
    expect(w.wave).toBe(2);
    expect(sawWaveTwo).toBe(true);
  });

  it('every third wave adds a supertank', () => {
    const w = createWorld(42, 'battleground', 'mines', 'coop');
    w.tick = 10;
    w.wave = 2;
    w.waveState = 'cleared';
    w.nextWaveTick = w.tick + 1;
    stepWorld(w, [N]);
    expect(w.wave).toBe(3);
    expect(w.tanks.some((t) => t.alive && w.brains.get(t.id)?.kind === 'super' && t.team === 1)).toBe(true);
  });
});
