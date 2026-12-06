import { describe, expect, it } from 'vitest';
import { Room } from './room';
import { PLAYER_COLORS, PROTOCOL_VERSION, roomSeed, sanitizeCommand } from './protocol';
import { createEnemyTank, type TankCommand } from '../tank';

const N: TankCommand = {
  throttle: 0,
  turn: 0,
  turretYaw: 0,
  gunPitch: 0,
  fire: false,
};

function room(seed = 7) {
  return new Room({
    seed,
    map: 'battleground',
    ability: 'mines',
    mode: 'ffa',
    playerCount: 2,
  });
}

describe('FFA room scaffold', () => {
  it('derives a stable seed from the room code', () => {
    expect(roomSeed('LOBBY')).toBe(roomSeed('lobby'));
    expect(roomSeed('LOBBY')).not.toBe(roomSeed('ARENA'));
  });

  it('fills stable human slots and reports the lobby', () => {
    const r = room();
    expect(PROTOCOL_VERSION).toBe(7);
    expect(r.playerCount).toBe(0);
    const a = r.join('ALPHA');
    const b = r.join('BRAVO');
    expect(a).toMatchObject({ id: 0, name: 'ALPHA', team: 0 });
    expect(b).toMatchObject({ id: 1, name: 'BRAVO', team: 0 });
    expect(a!.color).toBe(PLAYER_COLORS[0]);
    expect(b!.color).toBe(PLAYER_COLORS[1]);
    expect(r.listPlayers().map((p) => p.id)).toEqual([0, 1]);
    expect(r.isFull).toBe(true);
    expect(r.join('CHARLIE')).toBeNull();
    expect(r.world.tanks.filter((t) => t.human)).toHaveLength(2);
  });

  it('requires each guest to choose a lobby loadout when abilities are on', () => {
    const r = room();
    const a = r.join('ALPHA')!;
    const b = r.join('BRAVO')!;
    expect(a.ability).toBe('mines');
    expect(b.ability).toBeNull();
    expect(r.allLoadoutsChosen()).toBe(false);
    expect(r.selectAbility(1, 'scanner')).toBe(true);
    expect(r.allLoadoutsChosen()).toBe(true);
    expect(r.world.abilities.get(1)?.id).toBe('scanner');
    expect(r.selectAbility(1, null)).toBe(true);
    expect(r.allLoadoutsChosen()).toBe(false);
    expect(r.world.abilities.has(1)).toBe(false);
  });

  it('hides loadouts entirely when the no-abilities rule is set', () => {
    const r = new Room({
      seed: 7,
      map: 'battleground',
      ability: 'mines',
      mode: 'ffa',
      playerCount: 2,
      rules: {
        clockMinutes: 10, lives: 3, objective: 'standard', killTarget: 25,
        hazard: 'random', meteors: 'on', air: 'full', abilities: false,
        rewards: true, ai: 'normal',
      },
    });
    const a = r.join('ALPHA')!;
    const b = r.join('BRAVO')!;
    expect(a.ability).toBeNull();
    expect(b.ability).toBeNull();
    expect(r.allLoadoutsChosen()).toBe(true);
    expect(r.world.abilities.size).toBe(0);
  });

  it('builds a multi-human TDM room with alternating teams', () => {
    const r = new Room({
      seed: 7,
      map: 'battleground',
      ability: 'mines',
      mode: 'tdm',
      playerCount: 4,
    });
    for (const name of ['A', 'B', 'C', 'D']) r.join(name);
    const snap = r.snapshot();
    expect(snap.players.map((p) => p.team)).toEqual([0, 1, 0, 1]);
    const humans = snap.tanks.filter((t) => t.human);
    expect(humans.map((t) => t.team)).toEqual([0, 1, 0, 1]);
    expect(snap.captures).toHaveLength(2);
    expect(snap.teamScores).toEqual([0, 0]);
  });

  it('advances TDM captures and ends the match for the attacking team', () => {
    const r = new Room({
      seed: 7,
      map: 'battleground',
      ability: 'mines',
      mode: 'tdm',
      playerCount: 2,
    });
    r.join('A');
    r.join('B');
    const attacker = r.world.tanks.find((t) => t.id === 0)!;
    const defender = r.world.tanks.find((t) => t.id === 1)!;
    const state = r.world.captures.find((c) => c.baseTeam === 1)!;
    for (let stage = 0; stage < 3; stage++) {
      const point = r.world.bases.find((b) => b.team === 1)!.stages[stage];
      attacker.x = point.x;
      attacker.z = point.z;
      defender.x = 0;
      defender.z = 0;
      state.stage = stage;
      state.progress = 1;
      r.step();
      expect(r.world.captures.find((c) => c.baseTeam === 1)!.stage).toBe(stage + 1);
    }
    expect(r.world.matchWinner).toBe(0);
    expect(r.snapshot().phase).toBe('over');
  });

  it('clamps commands and ignores stale sequences', () => {
    const r = room();
    r.join('A');
    r.join('B');
    expect(r.setCommand(0, 5, {
      ...N,
      throttle: 99,
      turn: -42,
      gunPitch: Number.NaN,
      powerup: 'nope' as never,
    })).toBe(true);
    expect(r.setCommand(0, 4, { ...N, throttle: -1 })).toBe(false);
    expect(r.setCommand(0, 5, { ...N, throttle: -1 })).toBe(false);
    expect(r.setCommand(9, 1, N)).toBe(false);

    const clean = sanitizeCommand({
      ...N,
      throttle: 99,
      turn: -42,
      gunPitch: Number.NaN,
      powerup: 'nope' as never,
      fire: 1 as never,
    });
    expect(clean.throttle).toBe(1);
    expect(clean.turn).toBe(-1);
    expect(clean.gunPitch).toBe(0);
    expect(clean.powerup).toBeUndefined();
    expect(clean.fire).toBe(false);
  });

  it('holds held input between packets and consumes one-shot edges', () => {
    const r = room();
    r.join('A');
    r.join('B');
    const a = r.world.tanks.find((t) => t.id === 0)!;
    const start = { x: a.x, z: a.z };
    r.setCommand(0, 1, { ...N, throttle: 1 });
    const first = r.step();
    for (let i = 0; i < 59; i++) r.step();
    const after = r.world.tanks.find((t) => t.id === 0)!;
    expect(Math.hypot(after.x - start.x, after.z - start.z)).toBeGreaterThan(0.8);
    expect(first.acked[0]).toBe(1);
    expect(first.tick).toBe(1);

    // A one-shot press is consumed once: the field is false in the next step.
    r.setCommand(0, 2, { ...N, fire: true, firePressed: true, powerup: 'missile' });
    r.step();
    const stored = r.snapshot();
    expect(stored.players.find((p) => p.id === 0)!.powerups.missile).toBe(false);
  });

  it('drives two humans independently and reports both in snapshots', () => {
    const r = room();
    r.join('A');
    r.join('B');
    const a = r.world.tanks.find((t) => t.id === 0)!;
    const b = r.world.tanks.find((t) => t.id === 1)!;
    const a0 = { x: a.x, z: a.z };
    const b0 = { x: b.x, z: b.z };
    r.setCommand(0, 1, { ...N, throttle: 1 });
    r.setCommand(1, 1, { ...N, throttle: 1, turn: 1 });
    for (let i = 0; i < 60; i++) r.step();
    const snap = r.snapshot(true);
    const sa = snap.tanks.find((t) => t.id === 0)!;
    const sb = snap.tanks.find((t) => t.id === 1)!;
    expect(Math.hypot(sa.x - a0.x, sa.z - a0.z)).toBeGreaterThan(0.5);
    expect(Math.hypot(sb.x - b0.x, sb.z - b0.z)).toBeGreaterThan(0.5);
    expect(snap.players.map((p) => p.id)).toEqual([0, 1]);
    expect(snap.acked).toEqual({ 0: 1, 1: 1 });
    expect(Array.isArray(snap.events)).toBe(true);
    expect(snap.tanks.find((t) => t.id === 0)!.kind).toBe('player');
    expect(snap.tanks.find((t) => t.id === 0)!.status.hull).toBe(1);
    expect(Array.isArray(snap.shells)).toBe(true);
    expect(Array.isArray(snap.mines)).toBe(true);
    expect(Array.isArray(snap.caltrops)).toBe(true);
    expect(Array.isArray(snap.fences)).toBe(true);
    expect(Array.isArray(snap.drones)).toBe(true);
    expect(Array.isArray(snap.telegraphs)).toBe(true);
    expect(Array.isArray(snap.lavaPools)).toBe(true);
    const p0 = snap.players.find((p) => p.id === 0)!;
    expect(p0.ability).toMatchObject({ id: 'mines', charges: 3, cooldownUntil: 0 });
    expect(p0.artilleryAim).toBeNull();
    expect(p0.artilleryWatchUntil).toBe(0);
  });

  it('keeps a human supertank labelled as super', () => {
    const r = room();
    r.join('A');
    r.join('B');
    const at = r.world.tanks.findIndex((t) => t.id === 0);
    const normal = r.world.tanks[at];
    r.world.tanks[at] = createEnemyTank(0, 'super', normal.x, normal.z, normal.heading, 0, true);
    const tank = r.snapshot().tanks.find((t) => t.id === 0)!;
    expect(tank.human).toBe(true);
    expect(tank.kind).toBe('super');
  });

  it('fires along the client-predicted aim direction', () => {
    const r = room();
    r.join('A');
    r.join('B');
    r.setCommand(0, 1, { ...N, fire: true, aimDir: [0, 0, 1] });
    const shell = r.step().shells.find((s) => s.owner === 0)!;
    expect(shell.dirX).toBeCloseTo(0, 5);
    expect(shell.dirY).toBeCloseTo(0, 5);
    expect(shell.dirZ).toBeCloseTo(1, 5);
  });

  it('leaves a freshly fired shell at the muzzle for one tick', () => {
    const r = room();
    r.join('A');
    r.join('B');
    const tank = r.world.tanks.find((t) => t.id === 0)!;
    r.setCommand(0, 1, { ...N, fire: true });
    const first = r.step();
    const firstShell = first.shells.find((s) => s.owner === 0)!;
    const startDist = Math.hypot(firstShell.x - tank.x, firstShell.z - tank.z);
    expect(startDist).toBeGreaterThan(0.5);
    expect(startDist).toBeLessThan(3);
    const start = [firstShell.x, firstShell.y, firstShell.z];
    const second = r.step();
    const moved = second.shells.find((s) => s.id === firstShell.id)!;
    expect(Math.hypot(moved.x - start[0], moved.y - start[1], moved.z - start[2])).toBeGreaterThan(1);
  });

  it('sends static mines and caltrops only when they change', () => {
    const r = room();
    r.join('A');
    r.join('B');
    const first = r.step();
    expect(first.mines?.length).toBeGreaterThan(0);
    expect(first.caltrops?.length).toBeGreaterThan(0);
    const second = r.step();
    expect(second.mines).toBeUndefined();
    expect(second.caltrops).toBeUndefined();

    r.setCommand(0, 1, { ...N, deployPressed: true });
    const third = r.step();
    expect(third.mines?.length).toBe((first.mines?.length ?? 0) + 1);
  });

  it('can resend full grids to a late joiner', () => {
    const r = room();
    r.join('A');
    r.join('B');
    r.step();
    const target = r.world.tanks.find((t) => t.id === 1)!;
    r.world.pendingExplosions.push({
      pos: [target.x, 1, target.z],
      radius: 1,
      damage: 100,
      source: 'missile',
      by: 0,
    });
    r.step();
    const full = r.snapshot(true);
    const tankDeltas = full.gridDeltas.filter((d) => d.kind === 'tank');
    expect(tankDeltas.length).toBe(r.world.tanks.length * 2);
    expect(tankDeltas.every((d) => d.reset !== undefined)).toBe(true);
    expect(full.gridDeltas.filter((d) => d.kind === 'structure').every((d) => d.reset !== undefined)).toBe(true);
  });

  it('serialises local artillery aim and player-controlled bomber state', () => {
    const r = room();
    r.join('A');
    r.join('B');
    const player = r.world.players.get(1)!;
    player.artilleryAim = { x: 12, z: -8 };
    player.artilleryWatchUntil = 300;
    r.world.threats.set(1, { tick: 7, from: 0 });
    r.world.lastHitSource.set(1, 'shell');
    r.world.bomber = {
      id: 99,
      pos: [1, 24, 2],
      dir: [0, 0, 1],
      speed: 20,
      hp: 1,
      alive: true,
      nextBomb: 0,
      targetId: 0,
      owner: 0,
      playerControlled: true,
      runUntilTick: 555,
    };
    r.world.bomberAim = { x: 4, z: 6 };
    const snap = r.snapshot();
    expect(snap.players.find((p) => p.id === 1)).toMatchObject({
      artilleryAim: { x: 12, z: -8 },
      artilleryWatchUntil: 300,
      threat: { tick: 7, from: 0 },
      lastHitSource: 'shell',
    });
    expect(snap.bomber).toMatchObject({
      owner: 0,
      playerControlled: true,
      runUntilTick: 555,
      aimX: 4,
      aimZ: 6,
    });
  });
});
