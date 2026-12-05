import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { createEnemyTank, neutralCommand } from './tank';
import { createBrain } from './ai';
import { emptyPowerups, POWERUP_THRESHOLDS } from './powerups';
import {
  ARTILLERY_BLAST_RADIUS,
  ARTILLERY_SALVO,
  ARTILLERY_SPREAD,
} from './combat';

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

function killBy(
  w: ReturnType<typeof createWorld>,
  victim: ReturnType<typeof createEnemyTank>,
  by: number,
): void {
  w.pendingExplosions.push({
    pos: [victim.x, 1, victim.z],
    radius: 1,
    damage: 100,
    source: 'missile',
    by,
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
    expect(POWERUP_THRESHOLDS).toEqual({ missile: 3, supertank: 5, bomber: 7, artillery: 9 });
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
    expect(tg!.startTick).toBeDefined();
    expect(tg!.sy).toBeGreaterThan(10);
    expect(tg!.sx).toBeDefined();
    expect(tg!.sz).toBeDefined();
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

  it('earns one match-wide artillery at 9 kills', () => {
    const w = tdmWorld();
    const reds = w.tanks.filter((t) => t.alive && t.team === 1);
    w.playerStreak = 8;
    kill(w, reds[0]);
    expect(w.playerStreak).toBe(9);
    expect(w.powerups.artillery).toBe(true);

    stepWorld(w, [{ ...neutralCommand(), powerup: 'artillery' }]);
    expect(w.artilleryUsed).toBe(true);
    expect(w.artilleryAim).toEqual({ x: w.tanks[0].x, z: w.tanks[0].z });
    expect(w.powerups.artillery).toBe(false);

    // Neither another activation nor a second 9-streak can grant it again.
    stepWorld(w, [{ ...neutralCommand(), powerup: 'artillery', artilleryCancel: true }]);
    w.playerStreak = 8;
    kill(w, reds[1]);
    expect(w.playerStreak).toBe(9);
    expect(w.powerups.artillery).toBe(false);
  });

  it('bombards the chosen area with four shells and leaves no lava', () => {
    const w = tdmWorld();
    w.powerups.artillery = true;
    stepWorld(w, [{ ...neutralCommand(), powerup: 'artillery' }]);
    const tx = 30;
    const tz = -20;
    stepWorld(w, [{
      ...neutralCommand(),
      artilleryAim: { x: tx, z: tz },
      artilleryFire: true,
    }]);
    const shots = w.telegraphs.filter((t) => t.kind === 'artillery');
    expect(shots).toHaveLength(ARTILLERY_SALVO);
    for (const shot of shots) {
      expect(Math.hypot(shot.x - tx, shot.z - tz)).toBeCloseTo(ARTILLERY_SPREAD, 6);
      expect(shot.radius).toBe(ARTILLERY_BLAST_RADIUS);
      expect(shot.ownerId).toBe(0);
    }
    expect(new Set(shots.map((shot) => shot.impactTick)).size).toBe(ARTILLERY_SALVO);
    expect(w.artilleryAim).toBeNull();
    expect(w.artilleryWatchUntil).toBeGreaterThan(w.tick);
    expect(w.events.some((e) => e.kind === 'artilleryCalled')).toBe(true);

    // The tactical view holds (and the hull stays frozen) through the salvo.
    const heldX = w.tanks[0].x;
    const heldZ = w.tanks[0].z;
    for (let i = 0; i < 30; i++) {
      stepWorld(w, [{ ...neutralCommand(), throttle: 1, turn: 1 }]);
    }
    expect(w.tanks[0].x).toBeCloseTo(heldX, 6);
    expect(w.tanks[0].z).toBeCloseTo(heldZ, 6);

    let blasts = 0;
    for (let i = 0; i < 240; i++) {
      stepWorld(w, [neutralCommand()]);
      blasts += w.events.filter((e) => e.kind === 'explosion' && e.source === 'artillery').length;
    }
    expect(blasts).toBeGreaterThanOrEqual(ARTILLERY_SALVO);
    expect(w.telegraphs.filter((t) => t.kind === 'artillery')).toHaveLength(0);
    expect(w.lavaPools).toHaveLength(0);
  });

  it('freezes the hull while aiming and cancels without firing', () => {
    const w = tdmWorld();
    w.powerups.artillery = true;
    stepWorld(w, [{ ...neutralCommand(), powerup: 'artillery' }]);
    const startX = w.tanks[0].x;
    const startZ = w.tanks[0].z;
    for (let i = 0; i < 30; i++) {
      stepWorld(w, [{ ...neutralCommand(), throttle: 1, turn: 1 }]);
    }
    expect(w.tanks[0].x).toBeCloseTo(startX, 6);
    expect(w.tanks[0].z).toBeCloseTo(startZ, 6);
    stepWorld(w, [{ ...neutralCommand(), artilleryCancel: true }]);
    expect(w.artilleryAim).toBeNull();
    expect(w.telegraphs.filter((t) => t.kind === 'artillery')).toHaveLength(0);
    expect(w.artilleryUsed).toBe(true);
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

  function hardAi(w: ReturnType<typeof createWorld>) {
    w.hardMode = true;
    const ai = createEnemyTank(90, 'slow', 120, 0, 0, 1);
    ai.spawnTick = -1000;
    w.tanks.push(ai);
    w.brains.set(90, createBrain('slow'));
    return ai;
  }

  it('lets hard-mode AI earn and auto-fire a missile reward', () => {
    const w = ffaWorld();
    hardAi(w);
    const victim = createEnemyTank(91, 'slow', 140, 0, 0, 1);
    victim.spawnTick = -1000;
    w.tanks.push(victim);
    w.aiRewards.set(90, { streak: 2, powerups: emptyPowerups() });
    killBy(w, victim, 90);
    expect(w.aiRewards.get(90)?.streak).toBe(3);
    expect(w.aiRewards.get(90)?.powerups.missile).toBe(true);
    for (let i = 0; i < 30; i++) stepWorld(w, [neutralCommand()]);
    expect(w.missiles.some((m) => m.owner === 90)).toBe(true);
  });

  it('lets hard-mode AI use a supertank reward', () => {
    const w = ffaWorld();
    hardAi(w);
    w.aiRewards.set(90, { streak: 5, powerups: { ...emptyPowerups(), supertank: true } });
    for (let i = 0; i < 30; i++) stepWorld(w, [neutralCommand()]);
    const tank = w.tanks.find((t) => t.id === 90)!;
    expect(tank.variant).toBe('super');
    expect(tank.human).not.toBe(true);
    expect(tank.pointDefense).toBe(true);
    expect(w.brains.get(90)?.kind).toBe('super');
  });

  it('lets hard-mode AI call its bomber and artillery rewards', () => {
    const bomberWorld = ffaWorld();
    hardAi(bomberWorld);
    bomberWorld.aiRewards.set(90, { streak: 7, powerups: { ...emptyPowerups(), bomber: true } });
    for (let i = 0; i < 30; i++) stepWorld(bomberWorld, [neutralCommand()]);
    expect(bomberWorld.bomber?.owner).toBe(90);
    expect(bomberWorld.bomber?.playerControlled).toBe(false);

    const artilleryWorld = ffaWorld();
    hardAi(artilleryWorld);
    artilleryWorld.aiRewards.set(90, { streak: 9, powerups: { ...emptyPowerups(), artillery: true } });
    for (let i = 0; i < 30; i++) stepWorld(artilleryWorld, [neutralCommand()]);
    expect(artilleryWorld.artilleryUsed).toBe(true);
    expect(artilleryWorld.telegraphs.some((t) => t.ownerId === 90)).toBe(true);
  });
});
