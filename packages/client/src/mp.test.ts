import { describe, expect, it } from 'vitest';
import {
  Room,
  createWorld,
  type GridCellSnapshot,
  type RoomConfig,
} from '@vectorzone/sim';
import { applySnapshot } from './mp';

function cellEq(
  a: { type: string; hp: number } | null,
  b: GridCellSnapshot | null,
): boolean {
  if (!a || !b) return a === b;
  return a.type === b.type && a.hp === b.hp;
}

describe('multiplayer snapshot application', () => {
  it('interpolates remote tanks and keeps the local tank current', () => {
    const config: RoomConfig = {
      seed: 42,
      map: 'battleground',
      ability: 'mines',
      mode: 'ffa',
      playerCount: 2,
    };
    const room = new Room(config);
    room.join('ALPHA');
    room.join('BRAVO');
    const previous = room.step();
    const next = JSON.parse(JSON.stringify(previous)) as typeof previous;
    for (const tank of next.tanks) tank.x += 10;

    const visual = createWorld(config.seed, config.map, config.ability, 'ffa', {
      humanCount: 2,
      ffaEdgeSpawns: true,
    });
    applySnapshot(visual, next, { previous, alpha: 0.5, localTankId: 0 });

    const localFrom = previous.tanks.find((t) => t.id === 0)!;
    const localNext = next.tanks.find((t) => t.id === 0)!;
    const remoteFrom = previous.tanks.find((t) => t.id === 1)!;
    const localTank = visual.tanks.find((t) => t.id === 0)!;
    const remoteTank = visual.tanks.find((t) => t.id === 1)!;
    expect(localTank.x).toBeCloseTo(localNext.x, 5);
    expect(localTank.x).not.toBeCloseTo(localFrom.x + 5, 5);
    expect(remoteTank.x).toBeCloseTo(remoteFrom.x + 5, 5);
  });

  it('rebuilds a human supertank with the super chassis', () => {
    const config: RoomConfig = {
      seed: 42,
      map: 'battleground',
      ability: 'mines',
      mode: 'ffa',
      playerCount: 2,
    };
    const room = new Room(config);
    room.join('ALPHA');
    room.join('BRAVO');
    const snap = room.step();
    snap.tanks[0].kind = 'super';
    const visual = createWorld(config.seed, config.map, config.ability, 'ffa', {
      humanCount: 2,
      ffaEdgeSpawns: true,
    });
    applySnapshot(visual, snap);
    const tank = visual.tanks.find((t) => t.id === 0)!;
    expect(tank.human).toBe(true);
    expect(tank.variant).toBe('super');
    expect(tank.pointDefense).toBe(true);
  });

  it('applies TDM capture progress from snapshots', () => {
    const config: RoomConfig = {
      seed: 7,
      map: 'battleground',
      ability: 'mines',
      mode: 'tdm',
      playerCount: 2,
    };
    const room = new Room(config);
    room.join('A');
    room.join('B');
    const snap = room.step();
    snap.captures[0].stage = 2;
    snap.captures[0].progress = 0.75;
    snap.captures[0].attackers = 1;
    const visual = createWorld(config.seed, config.map, config.ability, 'tdm', {
      humanCount: 2,
      ffaEdgeSpawns: false,
    });
    applySnapshot(visual, snap);
    expect(visual.captures[0]).toMatchObject({ stage: 2, progress: 0.75, attackers: 1 });
    expect(visual.teamScores).toEqual(snap.teamScores);
  });

  it('keeps the missile pitch when it leaves cruise', () => {
    const config: RoomConfig = {
      seed: 42,
      map: 'battleground',
      ability: 'mines',
      mode: 'ffa',
      playerCount: 2,
    };
    const room = new Room(config);
    room.join('ALPHA');
    room.join('BRAVO');
    const snap = room.step();
    snap.missiles = [{
      id: 7, x: 1, y: 20, z: 2, dirX: 0, dirY: -0.45, dirZ: 0.89,
      targetId: 1, targetKind: 'tank', owner: 0, scale: 1, mode: 'attack',
    }];
    const visual = createWorld(config.seed, config.map, config.ability, 'ffa', {
      humanCount: 2,
      ffaEdgeSpawns: true,
    });
    applySnapshot(visual, snap);
    expect(visual.missiles[0].dir).toEqual([0, -0.45, 0.89]);
  });

  it('applies player-controlled bomber ownership and aim', () => {
    const config: RoomConfig = {
      seed: 42,
      map: 'battleground',
      ability: 'mines',
      mode: 'ffa',
      playerCount: 2,
    };
    const room = new Room(config);
    room.join('ALPHA');
    room.join('BRAVO');
    const snap = room.step();
    snap.bomber = {
      id: 9, x: 1, y: 24, z: 2, dirX: 0, dirZ: 1, alive: true,
      owner: 0, playerControlled: true, runUntilTick: 555, aimX: 4, aimZ: 6,
    };
    const visual = createWorld(config.seed, config.map, config.ability, 'ffa', {
      humanCount: 2,
      ffaEdgeSpawns: true,
    });
    applySnapshot(visual, snap);
    expect(visual.bomber).toMatchObject({
      owner: 0,
      playerControlled: true,
      runUntilTick: 555,
    });
    expect(visual.bomberAim).toEqual({ x: 4, z: 6 });
  });

  it('applies the authoritative ability state for each player', () => {
    const config: RoomConfig = {
      seed: 42,
      map: 'battleground',
      ability: 'mines',
      mode: 'ffa',
      playerCount: 2,
    };
    const room = new Room(config);
    room.join('ALPHA');
    room.join('BRAVO');
    const snap = room.step();
    snap.players[0].ability = { id: 'mines', charges: 1, cooldownUntil: 42 };
    const visual = createWorld(config.seed, config.map, config.ability, 'ffa', {
      humanCount: 2,
      ffaEdgeSpawns: true,
    });
    applySnapshot(visual, snap);
    expect(visual.abilities.get(0)).toEqual({ id: 'mines', charges: 1, cooldownUntil: 42 });
  });

  it('rebuilds a late joiner from a full-grid snapshot', () => {
    const config: RoomConfig = {
      seed: 7,
      map: 'classic',
      ability: 'mines',
      mode: 'ffa',
      playerCount: 2,
    };
    const room = new Room(config);
    room.join('ALPHA');
    room.join('BRAVO');
    room.step();
    const target = room.world.tanks.find((t) => t.id === 1)!;
    const pine = room.world.structures.find((s) => s.kind === 'pine')!;
    room.world.pendingExplosions.push({
      pos: [target.x, 1, target.z],
      radius: 1,
      damage: 100,
      source: 'missile',
      by: 0,
    });
    room.world.pendingExplosions.push({
      pos: [pine.x, 0.5, pine.z],
      radius: 7,
      damage: 100,
      source: 'volcano',
    });
    room.step();

    const visual = createWorld(config.seed, config.map, config.ability, 'ffa', {
      humanCount: 2,
      ffaEdgeSpawns: true,
    });
    applySnapshot(visual, room.snapshot(true));

    for (const hostTank of room.world.tanks) {
      const clientTank = visual.tanks.find((t) => t.id === hostTank.id)!;
      expect(clientTank.hull.cells.length).toBe(hostTank.hull.cells.length);
      for (let i = 0; i < hostTank.hull.cells.length; i++) {
        expect(cellEq(clientTank.hull.cells[i], hostTank.hull.cells[i] ?? null)).toBe(true);
      }
    }
    for (const hostStruct of room.world.structures) {
      const clientStruct = visual.structures.find((s) => s.id === hostStruct.id)!;
      expect(clientStruct.grid.cells.length).toBe(hostStruct.grid.cells.length);
      for (let i = 0; i < hostStruct.grid.cells.length; i++) {
        expect(cellEq(clientStruct.grid.cells[i], hostStruct.grid.cells[i] ?? null)).toBe(true);
      }
    }
  });

  it('applies structure damage deltas so client holes match the host', () => {
    const config: RoomConfig = {
      seed: 7,
      map: 'classic',
      ability: 'mines',
      mode: 'ffa',
      playerCount: 2,
    };
    const room = new Room(config);
    room.join('ALPHA');
    room.join('BRAVO');
    let snap = room.step();
    const visual = createWorld(config.seed, config.map, config.ability, 'ffa', {
      humanCount: 2,
      ffaEdgeSpawns: true,
    });
    applySnapshot(visual, snap);

    const pine = room.world.structures.find((s) => s.kind === 'pine')!;
    room.world.pendingExplosions.push({
      pos: [pine.x, 0.5, pine.z],
      radius: 7,
      damage: 100,
      source: 'volcano',
    });
    snap = room.step();
    expect(snap.gridDeltas.some((d) => d.kind === 'structure' && d.id === pine.id)).toBe(true);
    applySnapshot(visual, snap);

    const hostPine = room.world.structures.find((s) => s.id === pine.id)!;
    const clientPine = visual.structures.find((s) => s.id === pine.id)!;
    expect(clientPine.grid.cells.length).toBe(hostPine.grid.cells.length);
    for (let i = 0; i < hostPine.grid.cells.length; i++) {
      expect(cellEq(clientPine.grid.cells[i], hostPine.grid.cells[i] ?? null)).toBe(true);
    }
  });

  it('applies grid damage deltas so client holes match the host', () => {
    const config: RoomConfig = {
      seed: 42,
      map: 'battleground',
      ability: 'mines',
      mode: 'ffa',
      playerCount: 2,
    };
    const room = new Room(config);
    room.join('ALPHA');
    room.join('BRAVO');
    let snap = room.step();

    const visual = createWorld(config.seed, config.map, config.ability, 'ffa', {
      humanCount: 2,
      ffaEdgeSpawns: true,
    });
    applySnapshot(visual, snap);

    const target = room.world.tanks.find((t) => t.id === 1)!;
    room.world.pendingExplosions.push({
      pos: [target.x, 1, target.z],
      radius: 1,
      damage: 100,
      source: 'missile',
      by: 0,
    });
    snap = room.step();
    expect(snap.gridDeltas.length).toBeGreaterThan(0);
    applySnapshot(visual, snap);

    const hostTank = room.world.tanks.find((t) => t.id === 1)!;
    const clientTank = visual.tanks.find((t) => t.id === 1)!;
    expect(clientTank.hull.cells.length).toBe(hostTank.hull.cells.length);
    expect(clientTank.turret.cells.length).toBe(hostTank.turret.cells.length);
    for (let i = 0; i < hostTank.hull.cells.length; i++) {
      expect(cellEq(clientTank.hull.cells[i], hostTank.hull.cells[i] ?? null)).toBe(true);
    }
    for (let i = 0; i < hostTank.turret.cells.length; i++) {
      expect(cellEq(clientTank.turret.cells[i], hostTank.turret.cells[i] ?? null)).toBe(true);
    }
  });
});
