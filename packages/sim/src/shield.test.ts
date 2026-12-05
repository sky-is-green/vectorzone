import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { createEnemyTank, neutralCommand } from './tank';
import { createBrain } from './ai';
import { fenceAlive, fenceHitT } from './fence';
import {
  SHIELD_COOLDOWN_TICKS,
  SHIELD_HEIGHT,
  SHIELD_HITS,
  SHIELD_LIFE_TICKS,
  createAbilityRuntime,
} from './abilities';

function quietWorld() {
  const w = createWorld(31, 'classic', 'shield');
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

describe('shield emitter', () => {
  it('raises a six-hit shield in front of the tank and starts its cooldown', () => {
    const w = quietWorld();
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    t.heading = 0;
    deploy(w);
    const f = w.fences.find((x) => x.owner === 0);
    expect(f).toBeTruthy();
    expect(f!.az).toBeCloseTo(5.5);
    expect(f!.bz).toBeCloseTo(5.5);
    expect(Math.abs(f!.ax - f!.bx)).toBeCloseTo(6);
    expect(f!.height).toBe(SHIELD_HEIGHT);
    expect(f!.kind).toBe('shield');
    expect(f!.charges).toBe(SHIELD_HITS);
    expect(fenceAlive(w, f!)).toBe(true);
    const runtime = w.abilities.get(0)!;
    expect(runtime.charges).toBe(0);
    expect(runtime.cooldownUntil).toBe(w.tick + SHIELD_COOLDOWN_TICKS);
  });

  it('can raise another shield after its forty-second cooldown', () => {
    const w = quietWorld();
    deploy(w);
    for (let i = 0; i < SHIELD_COOLDOWN_TICKS + 1; i++) stepWorld(w, [neutralCommand()]);
    deploy(w);
    expect(w.fences.filter((f) => f.owner === 0 && fenceAlive(w, f))).toHaveLength(1);
  });

  it('only blocks shots above the curtain outside its plane', () => {
    const w = quietWorld();
    deploy(w);
    const f = w.fences.find((x) => x.owner === 0)!;
    expect(fenceHitT(f, [0, 1, -20], [0, 0, 1], 40)).toBeCloseTo(25.5);
    expect(fenceHitT(f, [0, 1, 20], [0, 0, -1], 40)).toBeCloseTo(14.5);
    expect(fenceHitT(f, [0, SHIELD_HEIGHT + 1, -20], [0, 0, 1], 40)).toBeNull();
  });

  it('lets its owner pass and shoot through, but absorbs every shield hit', () => {
    const w = quietWorld();
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    t.heading = 0;
    deploy(w);
    const f = w.fences.find((x) => x.owner === 0)!;

    // Owner shell passes through.
    w.shells.push({ id: 900, owner: 0, pos: [0, 1, 0.5], dir: [0, 0, 1], budget: 40, alive: true });
    for (let i = 0; i < 12; i++) stepWorld(w, [neutralCommand()]);
    expect(f.charges).toBe(SHIELD_HITS);

    for (let hit = 1; hit <= SHIELD_HITS; hit++) {
      w.shells.push({ id: 910 + hit, owner: 1, pos: [0, 1, 20], dir: [0, 0, -1], budget: 40, alive: true });
      for (let i = 0; i < 30 && f.charges === SHIELD_HITS - hit + 1; i++) {
        stepWorld(w, [neutralCommand()]);
      }
      expect(f.charges).toBe(SHIELD_HITS - hit);
    }
    expect(fenceAlive(w, f)).toBe(false);
  });

  it('lets its owner drive through the curtain', () => {
    const w = quietWorld();
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    t.heading = 0;
    deploy(w);
    for (let i = 0; i < 240; i++) stepWorld(w, [{ ...neutralCommand(), throttle: 1 }]);
    expect(t.z).toBeGreaterThan(6);
  });

  it('expires after its lifetime', () => {
    const w = quietWorld();
    deploy(w);
    const f = w.fences.find((x) => x.owner === 0)!;
    for (let i = 0; i < SHIELD_LIFE_TICKS + 2; i++) stepWorld(w, [neutralCommand()]);
    expect(fenceAlive(w, f)).toBe(false);
  });

  it('lets an engaged AI tank deploy a shield without player input', () => {
    const w = quietWorld();
    const ai = createEnemyTank(1, 'slow', 20, 0, Math.PI);
    ai.spawnTick = w.tick - 300;
    ai.cooldown = 1e9;
    w.tanks.push(ai);
    w.brains.set(1, createBrain('slow'));
    w.abilities.set(1, createAbilityRuntime('shield'));
    const brain = w.brains.get(1)!;
    brain.mode = 'engage';
    brain.targetId = 0;
    w.tanks[0].x = 0;
    w.tanks[0].z = 0;
    let raised = false;
    for (let i = 0; i < 1800 && !raised; i++) {
      stepWorld(w, [neutralCommand()]);
      raised = w.fences.some((f) => f.owner === 1);
    }
    expect(raised).toBe(true);
  });
});
