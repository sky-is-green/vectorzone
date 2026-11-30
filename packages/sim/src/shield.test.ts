import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { createEnemyTank, neutralCommand } from './tank';
import { createBrain } from './ai';
import { fenceAlive, fenceHitT } from './fence';
import {
  SHIELD_CHARGES,
  SHIELD_HEIGHT,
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
  it('raises a small fence behind the tank and spends its charge', () => {
    const w = quietWorld();
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    t.heading = 0;
    deploy(w);
    const f = w.fences.find((x) => x.owner === 0);
    expect(f).toBeTruthy();
    expect(f!.az).toBeCloseTo(-5.5);
    expect(f!.bz).toBeCloseTo(-5.5);
    expect(Math.abs(f!.ax - f!.bx)).toBeCloseTo(6);
    expect(f!.height).toBe(SHIELD_HEIGHT);
    expect(fenceAlive(w, f!)).toBe(true);
    expect(w.abilities.get(0)!.charges).toBe(SHIELD_CHARGES - 1);

    const posts = w.structures.filter((s) => s.kind === 'pylon' && s.untilTick !== undefined);
    expect(posts).toHaveLength(2);
    expect(posts.every((p) => p.untilTick === w.tick + SHIELD_LIFE_TICKS)).toBe(true);
  });

  it('blocks shells crossing the curtain but not above it', () => {
    const w = quietWorld();
    deploy(w);
    const f = w.fences.find((x) => x.owner === 0)!;
    expect(fenceHitT(f, [0, 1, -20], [0, 0, 1], 30)).toBeCloseTo(14.5);
    expect(fenceHitT(f, [0, 1, 0], [0, 0, -1], 30)).toBeCloseTo(5.5);
    expect(fenceHitT(f, [0, SHIELD_HEIGHT + 1, -20], [0, 0, 1], 30)).toBeNull();
  });

  it('drops when either emitter is destroyed', () => {
    const w = quietWorld();
    deploy(w);
    const f = w.fences.find((x) => x.owner === 0)!;
    const post = w.structures.find((s) => s.id === f.pylonA)!;
    post.grid.cells.fill(null);
    post.grid.rev++;
    expect(fenceAlive(w, f)).toBe(false);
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
