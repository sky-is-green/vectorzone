import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { createEnemyTank, neutralCommand } from './tank';
import { createBrain } from './ai';
import { getCell } from './grid';
import {
  CALTROPS_CHARGES,
  CALTROPS_COOLDOWN_TICKS,
  CALTROPS_LIFE_TICKS,
  MINE_CHARGES,
} from './abilities';

function quietWorld() {
  const w = createWorld(7, 'classic', 'caltrops');
  w.nextSpawnTick = 1e9;
  w.nextSuperTick = 1e9;
  w.nextMissileTick = 1e9;
  w.nextBomberTick = 1e9;
  return w;
}

function deploy(w: ReturnType<typeof createWorld>): void {
  const cmd = neutralCommand();
  cmd.deployPressed = true;
  stepWorld(w, [cmd]);
}

function treadHp(w: ReturnType<typeof createWorld>): number {
  const hull = w.tanks[0].hull;
  let hp = 0;
  for (let z = 0; z < hull.size.z; z++)
    for (let y = 0; y < hull.size.y; y++)
      for (let x = 0; x < hull.size.x; x++) {
        const b = getCell(hull, x, y, z);
        if (b?.type === 'tread') hp += b.hp;
      }
  return hp;
}

describe('caltrops', () => {
  it('scatters a field behind the tank and spends a charge', () => {
    const w = quietWorld();
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    t.heading = 0;
    deploy(w);
    expect(w.caltrops).toHaveLength(1);
    expect(w.caltrops[0].owner).toBe(0);
    expect(w.caltrops[0].x).toBeCloseTo(0);
    expect(w.caltrops[0].z).toBeCloseTo(-4.2);
    expect(w.abilities.get(0)!.charges).toBe(CALTROPS_CHARGES - 1);
  });

  it('honours its cooldown', () => {
    const w = quietWorld();
    deploy(w);
    deploy(w);
    expect(w.caltrops).toHaveLength(1);
    for (let i = 0; i < CALTROPS_COOLDOWN_TICKS; i++) stepWorld(w, [neutralCommand()]);
    deploy(w);
    expect(w.caltrops).toHaveLength(2);
    expect(w.abilities.get(0)!.charges).toBe(0);
  });

  it('slows tanks inside the field', () => {
    const slowedWorld = quietWorld();
    deploy(slowedWorld);
    const field = slowedWorld.caltrops[0];
    const slowed = slowedWorld.tanks[0];
    slowed.speed = 6;
    for (let i = 0; i < 20; i++) {
      slowed.x = field.x;
      slowed.z = field.z;
      stepWorld(slowedWorld, [{ ...neutralCommand(), throttle: 1 }]);
    }

    const controlWorld = quietWorld();
    const control = controlWorld.tanks[0];
    control.speed = 6;
    for (let i = 0; i < 20; i++) {
      control.x = 0;
      control.z = 0;
      stepWorld(controlWorld, [{ ...neutralCommand(), throttle: 1 }]);
    }

    expect(slowed.speed).toBeLessThan(control.speed * 0.85);
  });

  it('damages several tread blocks per tick while a tank sits in the field', () => {
    const w = quietWorld();
    deploy(w);
    const field = w.caltrops[0];
    const t = w.tanks[0];
    const before = treadHp(w);
    for (let i = 0; i < 31; i++) {
      t.x = field.x;
      t.z = field.z;
      stepWorld(w, [neutralCommand()]);
    }
    // five blocks at 2 HP each on the first damage tick
    expect(treadHp(w)).toBeLessThanOrEqual(before - 8);
  });

  it('affects the owner, unlike mines', () => {
    const w = quietWorld();
    deploy(w);
    const field = w.caltrops[0];
    const t = w.tanks[0];
    t.x = field.x;
    t.z = field.z;
    const before = treadHp(w);
    for (let i = 0; i < 31; i++) {
      t.x = field.x;
      t.z = field.z;
      stepWorld(w, [neutralCommand()]);
    }
    expect(treadHp(w)).toBeLessThan(before);
  });

  it('expires after its lifetime', () => {
    const w = quietWorld();
    deploy(w);
    for (let i = 0; i < CALTROPS_LIFE_TICKS + 2; i++) stepWorld(w, [neutralCommand()]);
    expect(w.caltrops).toHaveLength(0);
  });

  it('gives the supertank AI caltrops', () => {
    const w = quietWorld();
    w.nextSuperTick = 1;
    stepWorld(w, [neutralCommand()]);
    const superTank = w.tanks.find((t) => t.id !== 0 && w.brains.get(t.id)?.kind === 'super');
    expect(superTank).toBeTruthy();
    expect(w.abilities.get(superTank!.id)?.id).toBe('caltrops');
    expect(w.abilities.get(superTank!.id)?.charges).toBe(CALTROPS_CHARGES);
  });

  it('lets an engaged AI tank drop caltrops without player input', () => {
    const w = quietWorld();
    const ai = createEnemyTank(1, 'super', 20, 0, Math.PI);
    ai.spawnTick = w.tick - 300;
    ai.cooldown = 1e9;
    w.tanks.push(ai);
    w.brains.set(1, createBrain('super'));
    w.abilities.set(1, { id: 'caltrops', charges: CALTROPS_CHARGES, cooldownUntil: 0 });
    const brain = w.brains.get(1)!;
    brain.mode = 'engage';
    brain.targetId = 0;
    w.tanks[0].x = 0;
    w.tanks[0].z = 0;
    let laid = false;
    for (let i = 0; i < 1800 && !laid; i++) {
      stepWorld(w, [neutralCommand()]);
      laid = w.caltrops.some((c) => c.owner === 1);
    }
    expect(laid).toBe(true);
  });

  it('keeps the mine loadout available and separate', () => {
    const w = createWorld(7, 'classic', 'mines');
    expect(w.abilities.get(0)?.id).toBe('mines');
    expect(w.abilities.get(0)?.charges).toBe(MINE_CHARGES);
  });
});
