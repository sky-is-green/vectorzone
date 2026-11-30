import { describe, expect, it } from 'vitest';
import { createTank, neutralCommand, stepTank, type Tank } from './tank';
import { getCell, setCell } from './grid';
import { tankEffectiveness, weaponReloadMul, weaponSlewMul } from './systems';
import { createWorld, stepWorld } from './world';
import { SHELL_COOLDOWN } from './combat';

function halfTreads(t: Tank): void {
  for (let z = 0; z < t.hull.size.z; z++)
    for (let y = 0; y < t.hull.size.y; y++)
      for (let x = 0; x < t.hull.size.x; x++) {
        const b = getCell(t.hull, x, y, z);
        if (b?.type === 'tread') b.hp = 1;
      }
}

describe('subsystem effectiveness', () => {
  it('starts at full drive and weapon', () => {
    const t = createTank(0, 0, 0, 0);
    expect(tankEffectiveness(t)).toEqual({ drive: 1, weapon: 1 });
  });

  it('halves drive when half the tread HP is gone', () => {
    const t = createTank(0, 0, 0, 0);
    halfTreads(t);
    expect(tankEffectiveness(t).drive).toBeCloseTo(0.5, 2);
  });

  it('drops drive to 80% when the engine is destroyed but treads are intact', () => {
    const t = createTank(0, 0, 0, 0);
    for (let z = 0; z < t.hull.size.z; z++)
      for (let y = 0; y < t.hull.size.y; y++)
        for (let x = 0; x < t.hull.size.x; x++)
          if (getCell(t.hull, x, y, z)?.type === 'engine') setCell(t.hull, x, y, z, null);
    expect(tankEffectiveness(t).drive).toBeCloseTo(0.8, 2);
  });

  it('slows damaged tanks and makes them turn less sharply', () => {
    const healthy = createTank(0, 0, 0, 0);
    const damaged = createTank(1, 0, 0, 0);
    halfTreads(damaged);
    const cruise = { ...neutralCommand(), throttle: 1 };
    for (let i = 0; i < 240; i++) {
      stepTank(healthy, cruise, 1 / 60, 200);
      stepTank(damaged, cruise, 1 / 60, 200);
    }
    expect(damaged.speed).toBeLessThan(healthy.speed * 0.6);
    expect(damaged.z).toBeLessThan(healthy.z * 0.6);

    const healthyTurn = createTank(2, 0, 0, 0);
    const damagedTurn = createTank(3, 0, 0, 0);
    halfTreads(damagedTurn);
    const steer = { ...neutralCommand(), turn: 1 };
    for (let i = 0; i < 60; i++) {
      stepTank(healthyTurn, steer, 1 / 60, 200);
      stepTank(damagedTurn, steer, 1 / 60, 200);
    }
    expect(damagedTurn.heading).toBeLessThan(healthyTurn.heading * 0.6);
  });

  it('slows turret slew and lengthens reload with damaged guns', () => {
    expect(weaponSlewMul(0.5)).toBeCloseTo(0.7, 2);
    expect(weaponReloadMul(0.5)).toBeCloseTo(1.75, 2);

    const healthy = createTank(0, 0, 0, 0);
    const damaged = createTank(1, 0, 0, 0);
    for (let z = 0; z < damaged.turret.size.z; z++)
      for (let y = 0; y < damaged.turret.size.y; y++)
        for (let x = 0; x < damaged.turret.size.x; x++) {
          const b = getCell(damaged.turret, x, y, z);
          if (b?.type === 'gun') b.hp = 1;
        }
    const aim = { ...neutralCommand(), turretYaw: 1 };
    for (let i = 0; i < 60; i++) {
      stepTank(healthy, aim, 1 / 60, 200);
      stepTank(damaged, aim, 1 / 60, 200);
    }
    expect(damaged.turretYaw).toBeLessThan(healthy.turretYaw * 0.8);

    const w = createWorld(3);
    w.nextSpawnTick = 1e9;
    w.nextSuperTick = 1e9;
    w.nextMissileTick = 1e9;
    w.nextBomberTick = 1e9;
    for (let z = 0; z < w.tanks[0].turret.size.z; z++)
      for (let y = 0; y < w.tanks[0].turret.size.y; y++)
        for (let x = 0; x < w.tanks[0].turret.size.x; x++) {
          const b = getCell(w.tanks[0].turret, x, y, z);
          if (b?.type === 'gun') b.hp = 1;
        }
    stepWorld(w, [{ ...neutralCommand(), fire: true }]);
    expect(w.tanks[0].cooldown).toBeGreaterThan(SHELL_COOLDOWN);
  });
});
