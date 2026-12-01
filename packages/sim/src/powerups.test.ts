import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { createEnemyTank, neutralCommand } from './tank';
import { POWERUP_THRESHOLDS } from './powerups';

function tdmWorld() {
  const w = createWorld(61, 'classic', 'mines', 'tdm');
  w.nextSpawnTick = 1e9;
  stepWorld(w, [neutralCommand()]);
  w.nextSpawnTick = 1e9;
  return w;
}

function ffaWorld() {
  const w = createWorld(61, 'classic', 'mines', 'ffa');
  w.nextSpawnTick = 1e9;
  w.nextSuperTick = 1e9;
  w.nextMissileTick = 1e9;
  w.nextBomberTick = 1e9;
  const enemy = createEnemyTank(1, 'slow', 12, 0, 0, 1);
  enemy.spawnTick = -300;
  w.tanks.push(enemy);
  return w;
}

function kill(w: ReturnType<typeof createWorld>, victim: ReturnType<typeof createEnemyTank>): void {
  w.pendingExplosions.push({
    pos: [victim.x, 1, victim.z],
    radius: 1,
    damage: 100,
    source: 'missile',
    by: 0,
  });
  stepWorld(w, [neutralCommand()]);
}

describe('kill-streak powerups', () => {
  it('earns missile, supertank, and bomber tokens at 3/5/7 kills', () => {
    const w = tdmWorld();
    const reds = w.tanks.filter((t) => t.alive && t.team === 1);
    w.playerStreak = 2;
    kill(w, reds[0]);
    expect(w.playerStreak).toBe(3);
    expect(w.powerups.missile).toBe(true);
    expect(w.events.some((e) => e.kind === 'powerupEarned' && e.powerup === 'missile')).toBe(true);

    w.playerStreak = 4;
    kill(w, reds[1]);
    expect(w.playerStreak).toBe(5);
    expect(w.powerups.supertank).toBe(true);

    w.playerStreak = 6;
    kill(w, reds[2]);
    expect(w.playerStreak).toBe(7);
    expect(w.powerups.bomber).toBe(true);
    expect(POWERUP_THRESHOLDS).toEqual({ missile: 3, supertank: 5, bomber: 7 });
  });

  it('earns rewards in FFA too', () => {
    const w = ffaWorld();
    const enemy = w.tanks.find((t) => t.team === 1)!;
    w.playerStreak = 2;
    kill(w, enemy);
    expect(w.powerups.missile).toBe(true);
  });

  it('fires a player-owned missile at the nearest enemy', () => {
    const w = ffaWorld();
    w.powerups.missile = true;
    const enemy = w.tanks.find((t) => t.team === 1)!;
    stepWorld(w, [{ ...neutralCommand(), powerup: 'missile' }]);
    expect(w.powerups.missile).toBe(false);
    const missile = w.missiles.find((m) => m.owner === 0);
    expect(missile).toBeTruthy();
    expect(missile!.targetId).toBe(enemy.id);
    expect(w.events.some((e) => e.kind === 'powerupUsed' && e.powerup === 'missile')).toBe(true);
  });

  it('does not spend a missile token with no target', () => {
    const w = createWorld(62, 'classic', 'mines', 'ffa');
    w.powerups.missile = true;
    stepWorld(w, [{ ...neutralCommand(), powerup: 'missile' }]);
    expect(w.powerups.missile).toBe(true);
    expect(w.missiles).toHaveLength(0);
  });

  it('swaps the player into a supertank for that life', () => {
    const w = ffaWorld();
    w.powerups.supertank = true;
    const lightWidth = w.tanks[0].hull.size.x;
    stepWorld(w, [{ ...neutralCommand(), powerup: 'supertank' }]);
    expect(w.powerups.supertank).toBe(false);
    expect(w.tanks[0].hull.size.x).toBeGreaterThan(lightWidth);
    expect(w.tanks[0].team).toBe(0);
    expect(w.tanks[0].maxHp.core).toBeGreaterThan(0);
    expect(w.abilities.get(0)?.charges).toBeGreaterThan(0);
  });

  it('starts a player-controlled bomber run and returns control afterward', () => {
    const w = tdmWorld();
    w.powerups.bomber = true;
    stepWorld(w, [{ ...neutralCommand(), powerup: 'bomber' }]);
    expect(w.powerups.bomber).toBe(false);
    expect(w.bomber?.playerControlled).toBe(true);
    expect(w.bomber?.owner).toBe(0);
    expect(w.bomberAim).toBeTruthy();

    const b = w.bomber!;
    b.nextBomb = w.tick;
    const startX = b.pos[0];
    stepWorld(w, [{ ...neutralCommand(), throttle: 1, fire: true }]);
    expect(w.bomber?.pos[0]).not.toBe(startX);
    const tg = w.telegraphs.find((t) => t.ownerId === 0);
    expect(tg).toBeTruthy();
    expect(tg!.x).toBeCloseTo(w.bomberAim!.x);
    expect(tg!.z).toBeCloseTo(w.bomberAim!.z);
    expect(Math.hypot(w.bomberAim!.x - w.bomber!.pos[0], w.bomberAim!.z - w.bomber!.pos[2]))
      .toBeCloseTo(w.bomber!.speed * 1.5, 1);

    // The player's ground tank is safe while piloting.
    const player = w.tanks[0];
    const hullBefore = player.hull.cells.filter(Boolean).length;
    w.pendingExplosions.push({
      pos: [player.x, 1, player.z],
      radius: 2,
      damage: 100,
      source: 'missile',
      by: 1,
    });
    stepWorld(w, [neutralCommand()]);
    expect(player.alive).toBe(true);
    expect(player.hull.cells.filter(Boolean).length).toBe(hullBefore);

    w.bomber!.runUntilTick = w.tick;
    stepWorld(w, [neutralCommand()]);
    expect(w.bomber).toBeNull();
  });

  it('slows the player bomber below cruise when holding S', () => {
    const w = tdmWorld();
    w.powerups.bomber = true;
    stepWorld(w, [{ ...neutralCommand(), powerup: 'bomber' }]);
    const b = w.bomber!;
    expect(b.playerControlled).toBe(true);
    for (let i = 0; i < 60; i++) stepWorld(w, [{ ...neutralCommand(), throttle: -1 }]);
    expect(b.speed).toBeLessThan(10);
    expect(b.speed).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < 50; i++) stepWorld(w, [{ ...neutralCommand(), throttle: 1 }]);
    expect(b.speed).toBeGreaterThan(30);
  });

  it('keeps earned tokens through death', () => {
    const w = tdmWorld();
    w.powerups.missile = true;
    w.playerStreak = 4;
    const red = w.tanks.find((t) => t.alive && t.team === 1)!;
    w.pendingExplosions.push({
      pos: [w.tanks[0].x, 1, w.tanks[0].z],
      radius: 1,
      damage: 100,
      source: 'missile',
      by: red.id,
    });
    stepWorld(w, [neutralCommand()]);
    expect(w.tanks[0].alive).toBe(false);
    expect(w.playerStreak).toBe(0);
    expect(w.powerups.missile).toBe(true);
  });
});
