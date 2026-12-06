import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { spawnMissile } from './director';
import { STORM_TICKS } from './sky';
import type { TankCommand } from './tank';

const N: TankCommand = { throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0, fire: false };

function skyWorld(seed = 6) {
  const w = createWorld(seed, 'battleground', 'mines', 'ffa', { hazard: 'storm' });
  w.nextSpawnTick = 1e9;
  w.nextSuperTick = 1e9;
  w.nextMissileTick = 1e9;
  w.nextBomberTick = 1e9;
  w.nextMeteorTick = 1e9;
  return w;
}

describe('ion storms', () => {
  it('rolls a rising chance and lasts thirty seconds when it fires', () => {
    const w = skyWorld();
    w.nextStormTick = 1;
    w.stormChance = 0;
    stepWorld(w, [N]);
    expect(w.stormUntil).toBe(0);
    expect(w.stormChance).toBeCloseTo(0.2);

    w.nextStormTick = w.tick + 1;
    w.stormChance = 1;
    stepWorld(w, [N]);
    expect(w.events.some((e) => e.kind === 'ionStorm')).toBe(true);
    expect(w.stormUntil - w.tick).toBeGreaterThan(STORM_TICKS - 2);
  });

  it('grounds missiles and crashes a deployed bomber', () => {
    const w = skyWorld();
    spawnMissile(w);
    expect(w.missiles.length).toBeGreaterThan(0);
    w.bomber = {
      id: 900,
      pos: [0, 20, 0],
      dir: [0, 0, 1],
      speed: 20,
      hp: 3,
      alive: true,
      nextBomb: w.tick,
      targetId: 0,
    };
    w.stormUntil = w.tick + 600;
    stepWorld(w, [N]);
    expect(w.missiles.length).toBe(0);
    expect(w.bomber).toBeNull();
    expect(w.events.some((e) => e.kind === 'explosion' && e.source === 'missile')).toBe(true);
    expect(w.events.some((e) => e.kind === 'explosion' && e.source === 'bomb')).toBe(true);
  });

  it('blocks airborne kill-streak rewards during the storm', () => {
    const w = skyWorld();
    w.stormUntil = w.tick + 600;
    for (const id of ['missile', 'bomber', 'artillery'] as const) {
      w.powerups[id] = true;
      stepWorld(w, [{ ...N, powerup: id }]);
      expect(w.powerups[id]).toBe(true);
      expect(w.missiles).toHaveLength(0);
      expect(w.bomber).toBeNull();
    }
  });
});

describe('meteor showers', () => {
  it('sweeps a diagonal volley of angled meteorites with small lava splashes', () => {
    const w = skyWorld();
    w.sky.storm = false;
    w.nextMeteorTick = 1;
    stepWorld(w, [N]);
    expect(w.meteorShower).not.toBeNull();
    const first = w.telegraphs.find((t) => t.kind === 'meteor');
    expect(first).toBeTruthy();
    expect(first!.sx).not.toBeUndefined();
    let seen = 0;
    for (let i = 0; i < 140; i++) {
      stepWorld(w, [N]);
      seen = Math.max(seen, w.telegraphs.filter((t) => t.kind === 'meteor').length);
    }
    expect(seen).toBeGreaterThan(1);
    expect(w.lavaPools.length).toBeGreaterThan(0);
  });
});
