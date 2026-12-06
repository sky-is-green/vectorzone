import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { createTank, neutralCommand } from './tank';
import { makeStructure, radarDishActive } from './structure';
import { setCell } from './grid';
import {
  SCANNER_COOLDOWN_TICKS,
  SCANNER_LIFE_TICKS,
  createAbilityRuntime,
} from './abilities';

function quietWorld() {
  const w = createWorld(21, 'classic', 'scanner');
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

describe('scanner beacon', () => {
  it('deploys a destructible beacon behind the tank and starts its cooldown', () => {
    const w = quietWorld();
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    t.heading = 0;
    deploy(w);
    const beacon = w.structures.find((s) => s.kind === 'beacon');
    expect(beacon).toBeTruthy();
    expect(beacon!.owner).toBe(0);
    expect(beacon!.x).toBeCloseTo(0);
    expect(beacon!.z).toBeCloseTo(-4.2);
    expect(beacon!.grid.cells.some((c) => c)).toBe(true);
    expect(beacon!.untilTick).toBe(w.tick + SCANNER_LIFE_TICKS);
    const runtime = w.abilities.get(0)!;
    expect(runtime.charges).toBe(0);
    expect(runtime.cooldownUntil).toBe(w.tick + SCANNER_COOLDOWN_TICKS);
  });

  it('can redeploy after its one-minute cooldown', () => {
    const w = quietWorld();
    deploy(w);
    for (let i = 0; i < SCANNER_COOLDOWN_TICKS; i++) stepWorld(w, [neutralCommand()]);
    deploy(w);
    expect(w.structures.filter((s) => s.kind === 'beacon' && s.grid.cells.some(Boolean))).toHaveLength(1);
  });

  it('reveals a hidden enemy in radius to its owner on the ping tick', () => {
    const w = quietWorld();
    deploy(w);
    // Tower blocks line of sight between the player and the enemy.
    w.structures.push(makeStructure(500, 'tower', 0, 20));
    const enemy = createTank(1, 0, 35, 0);
    enemy.spawnTick = w.tick - 300;
    w.tanks.push(enemy);

    for (let i = 0; i < 88; i++) stepWorld(w, [neutralCommand()]);
    expect(w.awareness.get(0)?.has(1) ?? false).toBe(false);

    stepWorld(w, [neutralCommand()]); // tick 90: beacon ping
    expect(w.events.some((e) => e.kind === 'scanPing' && e.owner === 0)).toBe(true);
    expect(w.awareness.get(0)?.has(1)).toBe(true);
  });

  it('does not reveal beyond its radius', () => {
    const w = quietWorld();
    deploy(w);
    w.structures.push(makeStructure(501, 'tower', 0, 20));
    const enemy = createTank(1, 0, 100, 0); // 104.2 m from the beacon
    enemy.spawnTick = w.tick - 300;
    w.tanks.push(enemy);
    for (let i = 0; i < 90; i++) stepWorld(w, [neutralCommand()]);
    expect(w.awareness.get(0)?.has(1) ?? false).toBe(false);
  });

  it('shares the TDM scan with living teammates', () => {
    const w = quietWorld();
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    t.heading = 0;
    deploy(w);
    w.mode = 'tdm';
    w.structures.push(makeStructure(502, 'tower', 0, 20));
    const ally = createTank(2, -10, 0, 0, 0);
    const enemy = createTank(3, 30, 0, 0, 1);
    ally.spawnTick = w.tick - 300;
    enemy.spawnTick = w.tick - 300;
    w.tanks.push(ally, enemy);
    for (let i = 0; i < 90; i++) stepWorld(w, [neutralCommand()]);
    expect(w.awareness.get(ally.id)?.has(enemy.id)).toBe(true);
  });

  it('expires by clearing its grid', () => {
    const w = quietWorld();
    deploy(w);
    const beacon = w.structures.find((s) => s.kind === 'beacon')!;
    for (let i = 0; i < SCANNER_LIFE_TICKS + 2; i++) stepWorld(w, [neutralCommand()]);
    expect(beacon.grid.cells.some((c) => c)).toBe(false);
  });

  it('goes offline when the dish is severed from its pedestal', () => {
    const w = quietWorld();
    const scan = w.structures.find((s) => s.kind === 'scan')!;
    const g = scan.grid;
    const from = Math.floor(g.size.y * 0.5);
    for (let y = from; y < g.size.y; y++) {
      for (let z = 0; z < g.size.z; z++) {
        for (let x = 0; x < g.size.x; x++) setCell(g, x, y, z, null);
      }
    }
    g.rev++;
    expect(radarDishActive(scan)).toBe(false);
    let pings = 0;
    for (let i = 0; i < 1200; i++) {
      stepWorld(w, [neutralCommand()]);
      pings += w.events.filter((e) => e.kind === 'scanPing' && e.owner === undefined).length;
    }
    expect(pings).toBe(0);
  });

  it('destroying the map radar dish degrades local AI gunnery', () => {
    const w = quietWorld();
    const scan = w.structures.find((s) => s.kind === 'scan')!;
    w.pendingExplosions.push({
      pos: [scan.x, scan.grid.size.y * 0.5, scan.z],
      radius: 30,
      damage: 999,
      source: 'ammo',
    });
    stepWorld(w, [neutralCommand()]);
    expect(scan.grid.cells.some(Boolean)).toBe(false);
    expect(w.scanOutages).toHaveLength(1);
    expect(w.scanOutages[0].untilTick).toBeGreaterThan(w.tick);
    expect(w.events.some((e) => e.kind === 'radarDown')).toBe(true);
  });

  it('lets an advancing AI tank deploy a scanner before contact', () => {
    const w = quietWorld();
    w.nextSpawnTick = 1;
    stepWorld(w, [neutralCommand()]);
    const ai = w.tanks.find((t) => t.id !== 0)!;
    w.tanks = [ai];
    const brain = w.brains.get(ai.id)!;
    w.abilities.set(ai.id, createAbilityRuntime('scanner'));
    w.nextSpawnTick = 1e9;
    brain.mode = 'patrol';
    brain.targetId = null;
    w.awareness.clear();
    ai.cooldown = 1e9;
    let deployed = false;
    for (let i = 0; i < 1800 && !deployed; i++) {
      stepWorld(w, [neutralCommand()]);
      deployed = w.structures.some((s) => s.kind === 'beacon' && s.owner === ai.id);
    }
    expect(deployed).toBe(true);
  });
});
