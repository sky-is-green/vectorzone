import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { MAPS, MAP_IDS } from './maps';
import { fenceAlive } from './fence';
import type { TankCommand } from './tank';

const N: TankCommand = { throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0, fire: false };

describe('arena presets', () => {
  it('both maps build with valid fence pylon references', () => {
    for (const id of MAP_IDS) {
      const w = createWorld(5, id);
      expect(w.structures.length).toBeGreaterThan(0);
      for (const f of w.fences) {
        expect(w.structures.some((s) => s.id === f.pylonA)).toBe(true);
        expect(w.structures.some((s) => s.id === f.pylonB)).toBe(true);
        expect(fenceAlive(w, f)).toBe(true);
      }
    }
  });

  it('stays inside the draw-call budget', () => {
    for (const id of MAP_IDS) {
      const n = createWorld(5, id).structures.length;
      expect(n * 2 + 14).toBeLessThan(100);
    }
  });

  it('only FOREST has trees; BATTLEGROUND is hazard-dense', () => {
    expect(MAPS.classic.label).toBe('FOREST');
    expect(MAPS.battleground.label).toBe('BATTLEGROUND');
    expect(MAPS.battleground.placements.every((p) => p.kind !== 'pine')).toBe(true);
    const w = createWorld(9, 'battleground');
    expect(w.structures.filter((s) => s.kind === 'pine')).toHaveLength(0);
    expect(w.mines.filter((m) => m.owner < 0).length).toBeGreaterThanOrEqual(35);
    expect(w.caltrops.filter((c) => c.owner < 0)).toHaveLength(6);
  });
});

describe('sky events', () => {
  it('neither current map storms', () => {
    for (const id of MAP_IDS) {
      const w = createWorld(6, id);
      w.nextSpawnTick = 1e9;
      w.nextSuperTick = 1e9;
      w.nextMissileTick = 1e9;
      w.nextBomberTick = 1e9;
      for (let i = 0; i < 16000; i++) stepWorld(w, [N]);
      expect(w.stormUntil).toBe(0);
    }
  });
});
