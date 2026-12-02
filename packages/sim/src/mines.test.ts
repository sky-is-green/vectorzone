import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { createTank, neutralCommand } from './tank';
import {
  MINE_ARM_TICKS,
  MINE_CHARGES,
  MINE_LIFE_TICKS,
  MINE_COOLDOWN_TICKS,
  SCANNER_CHARGES,
  SHIELD_CHARGES,
  createAbilityRuntime,
} from './abilities';

function quietWorld() {
  const w = createWorld(7);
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

describe('mine layer', () => {
  it('lays a mine behind the tank and spends a charge', () => {
    const w = quietWorld();
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    t.heading = 0;
    deploy(w);
    expect(w.mines).toHaveLength(1);
    expect(w.mines[0].owner).toBe(0);
    expect(w.mines[0].x).toBeCloseTo(0);
    expect(w.mines[0].z).toBeCloseTo(-2.6);
    expect(w.mines[0].armed).toBe(false);
    expect(w.abilities.get(0)!.charges).toBe(MINE_CHARGES - 1);
  });

  it('lays a mine on battleground despite the neutral mine fields', () => {
    const w = createWorld(7, 'battleground');
    w.nextSpawnTick = 1e9;
    w.nextSuperTick = 1e9;
    w.nextMissileTick = 1e9;
    w.nextBomberTick = 1e9;
    expect(w.mines.filter((m) => m.owner === -1).length).toBeGreaterThan(12);
    deploy(w);
    expect(w.mines.filter((m) => m.owner === 0)).toHaveLength(1);
  });

  it('cannot lay two mines on consecutive ticks (cooldown)', () => {
    const w = quietWorld();
    deploy(w);
    deploy(w);
    expect(w.mines).toHaveLength(1);
    for (let i = 0; i < MINE_COOLDOWN_TICKS; i++) stepWorld(w, [neutralCommand()]);
    deploy(w);
    expect(w.mines).toHaveLength(2);
  });

  it('arms after the delay and ignores its owner standing on it', () => {
    const w = quietWorld();
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    t.heading = 0;
    deploy(w);
    const mine = w.mines[0];
    for (let i = 0; i < MINE_ARM_TICKS + 5; i++) stepWorld(w, [neutralCommand()]);
    expect(mine.armed).toBe(true);
    expect(w.mines).toHaveLength(1); // owner never triggers it
  });

  it('detonates when an enemy tank enters the trigger radius', () => {
    const w = quietWorld();
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    t.heading = 0;
    deploy(w);
    const mine = w.mines[0];
    for (let i = 0; i < MINE_ARM_TICKS + 2; i++) stepWorld(w, [neutralCommand()]);
    const enemy = createTank(1, mine.x, mine.z, 0);
    enemy.spawnTick = w.tick - 200;
    w.tanks.push(enemy);
    stepWorld(w, [neutralCommand(), neutralCommand()]);
    expect(w.mines).toHaveLength(0);
    expect(w.events.some((e) => e.kind === 'explosion' && e.source === 'mine')).toBe(true);
  });

  it('expires after its lifetime', () => {
    const w = quietWorld();
    deploy(w);
    for (let i = 0; i < MINE_LIFE_TICKS + 2; i++) stepWorld(w, [neutralCommand()]);
    expect(w.mines).toHaveLength(0);
  });

  it('gives light AI tanks a playable ability loadout', () => {
    const w = createWorld(11);
    w.nextSpawnTick = 1;
    w.nextSuperTick = 1e9;
    w.nextMissileTick = 1e9;
    w.nextBomberTick = 1e9;
    for (let i = 0; i < 6; i++) stepWorld(w, [neutralCommand()]);
    const lights = w.tanks.filter((t) => t.id !== 0 && w.brains.get(t.id)?.kind === 'slow');
    expect(lights.length).toBeGreaterThan(0);
    for (const t of lights) {
      const ability = w.abilities.get(t.id);
      expect(['mines', 'scanner', 'shield']).toContain(ability?.id);
      expect(ability?.charges).toBe(
        ability?.id === 'scanner' ? SCANNER_CHARGES : ability?.id === 'shield' ? SHIELD_CHARGES : MINE_CHARGES,
      );
    }
  });

  it('lets an engaged AI tank lay a mine without player input', () => {
    const w = quietWorld();
    w.nextSpawnTick = 1;
    stepWorld(w, [neutralCommand()]);
    const ai = w.tanks.find((t) => t.id !== 0)!;
    const brain = w.brains.get(ai.id)!;
    w.abilities.set(ai.id, createAbilityRuntime('mines'));
    w.nextSpawnTick = 1e9;
    w.tanks[0].x = ai.x;
    w.tanks[0].z = ai.z + 20;
    brain.mode = 'engage';
    brain.targetId = 0;
    ai.cooldown = 1e9;
    let laid = false;
    for (let i = 0; i < 1800 && !laid; i++) {
      stepWorld(w, [neutralCommand()]);
      laid = w.mines.some((m) => m.owner === ai.id);
    }
    expect(laid).toBe(true);
  });
});
