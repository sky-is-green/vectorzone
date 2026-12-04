import { describe, expect, it } from 'vitest';
import {
  createWorld,
  hashWorld,
  humanTanks,
  isHostile,
  playerState,
  stepWorld,
} from './world';
import { createEnemyTank, neutralCommand, type TankCommand } from './tank';
import { missileTargets } from './director';
import { respawnDelayTicks } from './combat';

const N: TankCommand = { ...neutralCommand() };

function quietWorld(seed = 91) {
  const w = createWorld(seed, 'battleground', 'mines', 'ffa', { humanCount: 2 });
  w.nextSpawnTick = 1e9;
  w.nextSuperTick = 1e9;
  w.nextMissileTick = 1e9;
  w.nextBomberTick = 1e9;
  w.nextBomberVolleyTick = 1e9;
  w.nextSuperVolleyTick = 1e9;
  w.nextStormTick = 1e9;
  w.nextMeteorTick = 1e9;
  return w;
}

describe('multiplayer FFA foundation', () => {
  it('creates independent human tanks with per-player state', () => {
    const w = quietWorld();
    expect(w.multiplayer).toBe(true);
    expect(w.players.size).toBe(2);
    expect(w.abilities.size).toBeGreaterThanOrEqual(2);
    const humans = humanTanks(w);
    expect(humans.map((t) => t.id)).toEqual([0, 1]);
    expect(humans.every((t) => t.human)).toBe(true);
    expect(Math.hypot(humans[0].x - humans[1].x, humans[0].z - humans[1].z)).toBeGreaterThan(100);
    for (const t of humans) {
      expect(Math.hypot(t.x, t.z)).toBeGreaterThan(150);
      expect(playerState(w, t.id)!.tankId).toBe(t.id);
    }
  });

  it('routes commands independently to each human tank', () => {
    const w = quietWorld();
    const a = w.tanks.find((t) => t.id === 0)!;
    const b = w.tanks.find((t) => t.id === 1)!;
    const a0 = { x: a.x, z: a.z, heading: a.heading };
    const b0 = { x: b.x, z: b.z, heading: b.heading };
    for (let i = 0; i < 60; i++) {
      stepWorld(w, [
        { ...N, throttle: 1 },
        { ...N, throttle: 1, turn: 1 },
      ]);
    }
    const a1 = w.tanks.find((t) => t.id === 0)!;
    const b1 = w.tanks.find((t) => t.id === 1)!;
    expect(Math.hypot(a1.x - a0.x, a1.z - a0.z)).toBeGreaterThan(0.5);
    expect(Math.hypot(b1.x - b0.x, b1.z - b0.z)).toBeGreaterThan(0.5);
    expect(a1.heading).toBeCloseTo(a0.heading, 3);
    expect(Math.abs(b1.heading - b0.heading)).toBeGreaterThan(0.05);
  });

  it('credits kills, streaks, and rewards to the correct human', () => {
    const w = quietWorld();
    const victim = createEnemyTank(500, 'slow', 0, 0, 0, 1);
    victim.spawnTick = -1000;
    w.tanks.push(victim);
    playerState(w, 1)!.streak = 2;
    w.pendingExplosions.push({
      pos: [victim.x, 1, victim.z],
      radius: 1,
      damage: 100,
      source: 'missile',
      by: 1,
    });
    stepWorld(w, [N, N]);

    const p0 = playerState(w, 0)!;
    const p1 = playerState(w, 1)!;
    expect(victim.alive).toBe(false);
    expect(p1.streak).toBe(3);
    expect(p1.kills).toBe(1);
    expect(p1.powerups.missile).toBe(true);
    expect(p0.streak).toBe(0);
    expect(p0.powerups.missile).toBe(false);
    expect(w.powerups.missile).toBe(false);
  });

  it('respawns each human independently on their own fire press', () => {
    const w = quietWorld();
    const p0 = playerState(w, 0)!;
    w.playerStreak = 2;
    const b = w.tanks.find((t) => t.id === 1)!;
    w.pendingExplosions.push({
      pos: [b.x, 1, b.z],
      radius: 1,
      damage: 100,
      source: 'missile',
      by: 0,
    });
    stepWorld(w, [N, N]);
    expect(w.tanks.find((t) => t.id === 1)!.alive).toBe(false);
    expect(w.playerStreak).toBe(3);
    expect(w.powerups.missile).toBe(true);
    expect(playerState(w, 1)!.streak).toBe(0);
    expect(playerState(w, 1)!.respawnTick).toBeGreaterThan(w.tick);
    expect(playerState(w, 1)!.lives).toBe(3);

    for (let i = 0; i < respawnDelayTicks(1) + 10; i++) stepWorld(w, [N, N]);
    expect(w.tanks.find((t) => t.id === 1)!.alive).toBe(false);

    stepWorld(w, [N, { ...N, firePressed: true }]);
    const fresh = w.tanks.find((t) => t.id === 1)!;
    expect(fresh.alive).toBe(true);
    expect(fresh.id).toBe(1);
    expect(fresh.human).toBe(true);
    expect(playerState(w, 1)!.respawnTick).toBe(0);
    expect(p0.respawnTick).toBe(0);
  });

  it('targets every human in the missile pool', () => {
    const w = quietWorld();
    const targets = missileTargets(w);
    const humans = targets.filter((t) => t.kind === 'tank' && (t.id === 0 || t.id === 1));
    expect(humans).toHaveLength(2);
    expect(humans[0].weight).toBe(humans[1].weight);
  });

  it('keeps artillery aiming and the salvo per player', () => {
    const w = quietWorld();
    const p1 = playerState(w, 1)!;
    p1.powerups.artillery = true;
    stepWorld(w, [N, { ...N, powerup: 'artillery' }]);
    expect(p1.artilleryAim).toEqual({ x: w.tanks.find((t) => t.id === 1)!.x, z: w.tanks.find((t) => t.id === 1)!.z });
    expect(w.artilleryAim).toBeNull();
    expect(w.artilleryUsed).toBe(true);

    const held = w.tanks.find((t) => t.id === 1)!;
    const startX = held.x;
    for (let i = 0; i < 20; i++) stepWorld(w, [N, { ...N, throttle: 1 }]);
    expect(held.x).toBeCloseTo(startX, 6);

    stepWorld(w, [N, { ...N, artilleryAim: { x: 10, z: -10 }, artilleryFire: true }]);
    const shots = w.telegraphs.filter((t) => t.kind === 'artillery');
    expect(shots).toHaveLength(4);
    expect(shots.every((t) => t.ownerId === 1)).toBe(true);
    expect(p1.artilleryAim).toBeNull();
    expect(p1.artilleryWatchUntil).toBeGreaterThan(w.tick);
    expect(w.artilleryWatchUntil).toBe(0);
    expect(w.artilleryAim).toBeNull();
  });

  it('treats all other tanks as hostile in FFA and is deterministic', () => {
    const run = () => {
      const w = quietWorld(131);
      const a = w.tanks.find((t) => t.id === 0)!;
      const b = w.tanks.find((t) => t.id === 1)!;
      expect(isHostile(w, a, b)).toBe(true);
      for (let i = 0; i < 90; i++) {
        stepWorld(w, [
          { ...N, throttle: i % 20 < 10 ? 1 : -0.3, turn: 0.4 },
          { ...N, throttle: 0.7, turn: i % 15 < 7 ? -1 : 1, firePressed: i === 40 },
        ]);
      }
      return hashWorld(w);
    };
    expect(run()).toBe(run());
  });
});
