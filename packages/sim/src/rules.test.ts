import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { spawnMissile } from './director';
import { decodeRules, encodeRules, normaliseRules, DEFAULT_RULES } from './rules';
import type { TankCommand } from './tank';

const N: TankCommand = { throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0, fire: false };

function quiet(rules: Parameters<typeof createWorld>[4] = {}) {
  const w = createWorld(7, 'battleground', 'mines', 'ffa', rules);
  w.nextSpawnTick = 1e9;
  w.nextSuperTick = 1e9;
  w.nextMissileTick = 1e9;
  w.nextBomberTick = 1e9;
  w.nextMeteorTick = 1e9;
  return w;
}

describe('match rules', () => {
  it('round-trips through the URL codec', () => {
    const rules = normaliseRules({
      clockMinutes: 0, lives: 1, objective: 'score', killTarget: 50,
      hazard: 'storm', meteors: 'frequent', air: 'ground', abilities: false,
      rewards: false, ai: 'high',
    });
    expect(decodeRules(encodeRules(rules))).toEqual(rules);
    expect(decodeRules('garbage')).toEqual(DEFAULT_RULES);
  });

  it('endless clock does not expire on the standard timer', () => {
    const w = quiet({ rules: { clockMinutes: 0 } });
    expect(w.matchTicks).toBe(0);
    for (let i = 0; i < 2000; i++) stepWorld(w, [N]);
    expect(w.phase).toBe('play');
  });

  it('infinite lives survive a fatal hull hit', () => {
    const w = quiet({ rules: { lives: 0, clockMinutes: 0 } });
    const t = w.tanks[0];
    w.pendingExplosions.push({
      pos: [t.x, 0.5, t.z], radius: 30, damage: 999, source: 'ammo',
    });
    stepWorld(w, [N]);
    expect(t.alive).toBe(false);
    expect(w.phase).toBe('play');
  });

  it('no abilities removes loadouts and deployment', () => {
    const w = quiet({ rules: { abilities: false } });
    expect(w.abilities.size).toBe(0);
    const mines = w.mines.length;
    const caltrops = w.caltrops.length;
    stepWorld(w, [{ ...N, deployPressed: true }]);
    expect(w.mines).toHaveLength(mines);
    expect(w.caltrops).toHaveLength(caltrops);
  });

  it('ground war blocks missile and bomber rewards', () => {
    const w = quiet({ rules: { air: 'ground' } });
    spawnMissile(w);
    expect(w.missiles).toHaveLength(0);
    w.powerups.bomber = true;
    w.playerStreak = 7;
    stepWorld(w, [{ ...N, powerup: 'bomber' }]);
    expect(w.bomber).toBeNull();
    expect(w.powerups.bomber).toBe(true);
  });

  it('no rewards leaves earned tokens unspent', () => {
    const w = quiet({ rules: { rewards: false } });
    w.powerups.missile = true;
    w.playerStreak = 3;
    stepWorld(w, [{ ...N, powerup: 'missile' }]);
    expect(w.powerups.missile).toBe(true);
    expect(w.missiles).toHaveLength(0);
  });

  it('kill-race objective ends TDM at the target', () => {
    const w = createWorld(7, 'battleground', 'mines', 'tdm', {
      rules: { objective: 'score', clockMinutes: 0, killTarget: 5 },
    });
    w.teamScores[0] = 5;
    stepWorld(w, [N]);
    expect(w.phase).toBe('over');
    expect(w.matchWinner).toBe(0);
  });
});
