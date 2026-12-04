import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld, TDM_BASES } from './world';
import { createTank, createEnemyTank, neutralCommand } from './tank';
import { MATCH_TICKS, RESPAWN_TICKS, SELF_DESTRUCT_TICKS, respawnDelayTicks } from './combat';
import { getCell } from './grid';
import { fenceAlive } from './fence';
import { createBrain, thinkBrain } from './ai';

function tdmWorld(ability: 'mines' | 'caltrops' | 'scanner' | 'shield' = 'mines') {
  const w = createWorld(41, 'classic', ability, 'tdm');
  w.nextSpawnTick = 1e9;
  return w;
}

function cleanTdmWorld(ability: 'mines' | 'caltrops' | 'scanner' | 'shield' = 'mines') {
  const w = tdmWorld(ability);
  stepWorld(w, [neutralCommand()]); // initial team spawn happens at tick 1
  w.tanks = [w.tanks[0]];
  w.brains.clear();
  w.nextSpawnTick = 1e9;
  return w;
}

function treadHp(t: ReturnType<typeof createTank>): number {
  let hp = 0;
  for (let z = 0; z < t.hull.size.z; z++)
    for (let y = 0; y < t.hull.size.y; y++)
      for (let x = 0; x < t.hull.size.x; x++) {
        const b = getCell(t.hull, x, y, z);
        if (b?.type === 'tread') hp += b.hp;
      }
  return hp;
}

describe('TDM teams and bases', () => {
  it('starts the player on the green base with two team scores', () => {
    const w = tdmWorld();
    expect(w.mode).toBe('tdm');
    expect(w.bases).toHaveLength(2);
    expect(w.tanks[0].team).toBe(0);
    expect(Math.hypot(w.tanks[0].x - TDM_BASES[0].spawnX, w.tanks[0].z - TDM_BASES[0].spawnZ)).toBeLessThan(5);
    expect(Math.hypot(w.tanks[0].x - TDM_BASES[0].x, w.tanks[0].z - TDM_BASES[0].z)).toBeGreaterThan(TDM_BASES[0].radius);
    expect(w.teamScores).toEqual([0, 0]);
    expect(w.nextSuperTick).toBe(1e9);
  });

  it('spawns three green AI allies and four red AI enemies at their bases', () => {
    const w = tdmWorld();
    stepWorld(w, [neutralCommand()]);
    const allies = w.tanks.filter((t) => t.id !== 0 && t.alive && !t.stationary && t.team === 0);
    const enemies = w.tanks.filter((t) => t.alive && !t.stationary && t.team === 1);
    expect(allies).toHaveLength(3);
    expect(enemies).toHaveLength(4);
    for (const a of allies) {
      expect(Math.hypot(a.x - TDM_BASES[0].spawnX, a.z - TDM_BASES[0].spawnZ)).toBeLessThan(8);
    }
    for (const e of enemies) {
      expect(Math.hypot(e.x - TDM_BASES[1].spawnX, e.z - TDM_BASES[1].spawnZ)).toBeLessThan(8);
    }
  });

  it('keeps allies off each other’s awareness', () => {
    const w = tdmWorld();
    stepWorld(w, [neutralCommand()]);
    for (let i = 0; i < 10; i++) stepWorld(w, [neutralCommand()]);
    const allies = w.tanks.filter((t) => t.id !== 0 && t.alive && !t.stationary && t.team === 0);
    const playerKnown = w.awareness.get(0) ?? new Map();
    for (const a of allies) {
      expect(playerKnown.has(a.id)).toBe(false);
      const known = w.awareness.get(a.id) ?? new Map();
      expect(known.has(0)).toBe(false);
      for (const b of allies) if (b.id !== a.id) expect(known.has(b.id)).toBe(false);
    }
  });

  it('records the shooter when the player takes damage', () => {
    const w = cleanTdmWorld();
    const red = createEnemyTank(90, 'slow', 40, 0, 0, 1);
    red.spawnTick = w.tick - 300;
    w.tanks.push(red);
    const player = w.tanks[0];
    w.pendingExplosions.push({
      pos: [player.x, 1, player.z],
      radius: 2,
      damage: 2,
      source: 'missile',
      by: red.id,
    });
    stepWorld(w, [neutralCommand()]);
    expect(w.threats.get(0)?.from).toBe(red.id);
    expect(w.lastHitSource.get(0)).toBe('missile');
  });

  it('awards team score and player streak for a green kill', () => {
    const w = tdmWorld();
    stepWorld(w, [neutralCommand()]);
    const red = w.tanks.find((t) => t.alive && !t.stationary && t.team === 1)!;
    w.pendingExplosions.push({
      pos: [red.x, 1, red.z],
      radius: 1,
      damage: 100,
      source: 'missile',
      by: 0,
    });
    stepWorld(w, [neutralCommand()]);
    expect(red.alive).toBe(false);
    expect(w.teamScores[0]).toBeGreaterThanOrEqual(1);
    expect(w.playerStreak).toBe(1);
  });

  it('auto-respawns the player at the green base after death', () => {
    const w = tdmWorld();
    stepWorld(w, [neutralCommand()]);
    const red = w.tanks.find((t) => t.alive && !t.stationary && t.team === 1)!;
    w.pendingExplosions.push({
      pos: [w.tanks[0].x, 1, w.tanks[0].z],
      radius: 1,
      damage: 100,
      source: 'missile',
      by: red.id,
    });
    stepWorld(w, [neutralCommand()]);
    expect(w.tanks[0].alive).toBe(false);
    expect(w.lives).toBe(3);
    expect(w.respawnTick).toBeGreaterThan(0);
    expect(w.respawnTick - w.tick).toBeGreaterThanOrEqual(respawnDelayTicks(1));
    expect(w.teamScores[1]).toBeGreaterThanOrEqual(1);
    for (let i = 0; i < respawnDelayTicks(1) + 2; i++) stepWorld(w, [neutralCommand()]);
    const player = w.tanks[0];
    expect(player.alive).toBe(true);
    expect(player.team).toBe(0);
    expect(Math.hypot(player.x - TDM_BASES[0].spawnX, player.z - TDM_BASES[0].spawnZ)).toBeLessThan(8);
  });

  it('replaces a dead red AI at its base', () => {
    const w = tdmWorld();
    stepWorld(w, [neutralCommand()]);
    const red = w.tanks.find((t) => t.alive && !t.stationary && t.team === 1)!;
    const beforeIds = new Set(w.tanks.map((t) => t.id));
    w.pendingExplosions.push({
      pos: [red.x, 1, red.z],
      radius: 1,
      damage: 100,
      source: 'missile',
      by: 0,
    });
    stepWorld(w, [neutralCommand()]);
    expect(w.tanks.filter((t) => t.alive && !t.stationary && t.team === 1)).toHaveLength(3);
    // The first death adds a second on top of the 3 s base delay.
    for (let i = 0; i < RESPAWN_TICKS; i++) stepWorld(w, [neutralCommand()]);
    expect(w.tanks.filter((t) => t.alive && !t.stationary && t.team === 1)).toHaveLength(3);
    for (let i = 0; i < respawnDelayTicks(1) - RESPAWN_TICKS + 10; i++) stepWorld(w, [neutralCommand()]);
    const reds = w.tanks.filter((t) => t.alive && !t.stationary && t.team === 1);
    expect(reds).toHaveLength(4);
    const replacement = reds.find((t) => !beforeIds.has(t.id));
    expect(replacement).toBeDefined();
    expect(Math.hypot(replacement!.x - TDM_BASES[1].spawnX, replacement!.z - TDM_BASES[1].spawnZ)).toBeLessThan(8);
  });

  it('does not let caltrops damage teammates', () => {
    const w = cleanTdmWorld('caltrops');
    const deploy = neutralCommand();
    deploy.deployPressed = true;
    stepWorld(w, [deploy]);
    const field = w.caltrops.find((c) => c.owner === 0)!;
    const ally = createTank(50, field.x, field.z, 0, 0);
    ally.spawnTick = w.tick - 300;
    w.tanks.push(ally);
    const before = treadHp(ally);
    for (let i = 0; i < 31; i++) {
      ally.x = field.x;
      ally.z = field.z;
      stepWorld(w, [neutralCommand()]);
    }
    expect(treadHp(ally)).toBe(before);
  });

  it('arms player self-destruct only when the drive is at zero', () => {
    const w = cleanTdmWorld();
    const t = w.tanks[0];
    stepWorld(w, [{ ...neutralCommand(), selfDestruct: true }]);
    expect(t.selfDestructTick).toBeNull();

    for (const cell of t.hull.cells) {
      if (cell?.type === 'tread') cell.hp = 0;
    }
    for (let i = 0; i < t.hull.cells.length; i++) {
      if (t.hull.cells[i]?.type === 'tread') t.hull.cells[i] = null;
    }
    t.hull.rev++;
    t.systems = undefined;
    stepWorld(w, [{ ...neutralCommand(), selfDestruct: true }]);
    expect(t.selfDestructTick).not.toBeNull();
    expect(w.events.some((e) => e.kind === 'selfDestructArmed' && e.id === 0)).toBe(true);
    for (let i = 0; i < SELF_DESTRUCT_TICKS; i++) stepWorld(w, [neutralCommand()]);
    expect(t.alive).toBe(false);
    expect(w.events.some((e) => e.kind === 'tankKilled' && e.cause === 'selfDestruct')).toBe(true);
  });

  it('ends on the ten-minute timer with team scores intact', () => {
    const w = cleanTdmWorld();
    w.teamScores = [7, 4];
    w.tick = MATCH_TICKS - 1;
    stepWorld(w, [neutralCommand()]);
    expect(w.phase).toBe('over');
    expect(w.teamScores).toEqual([7, 4]);
  });

  it('keeps only trees and neutral minefields on Forest TDM', () => {
    const w = tdmWorld();
    expect(w.structures.filter((s) => s.id < 128).every((s) => s.kind === 'pine')).toBe(true);
    expect(w.fences.every((f) => f.kind === 'gate')).toBe(true);
    const neutral = w.mines.filter((m) => m.owner < 0);
    expect(neutral.length).toBeGreaterThanOrEqual(32);
    const neutralCal = w.caltrops.filter((c) => c.owner < 0);
    expect(neutralCal).toHaveLength(8);
    expect(neutralCal.every((c) => c.radius === 4)).toBe(true);
    for (const mine of neutral) expect(Math.hypot(mine.x, mine.z)).toBeGreaterThan(90);
    for (const cal of neutralCal) expect(Math.hypot(cal.x, cal.z)).toBeGreaterThan(90);
  });

  it('lets either team trigger a neutral mine', () => {
    const w = cleanTdmWorld();
    const mine = w.mines.find((m) => m.owner < 0)!;
    const player = w.tanks[0];
    player.x = mine.x;
    player.z = mine.z;
    player.spawnTick = w.tick - 300;
    let exploded = false;
    for (let i = 0; i < 8 && !exploded; i++) {
      stepWorld(w, [neutralCommand()]);
      exploded = w.events.some((e) => e.kind === 'explosion' && e.source === 'mine');
    }
    expect(exploded).toBe(true);
    expect(w.mines.some((m) => m.id === mine.id)).toBe(false);

    const w2 = cleanTdmWorld();
    const mine2 = w2.mines.filter((m) => m.owner < 0)[1];
    const red = createEnemyTank(102, 'slow', mine2.x, mine2.z, 0, 1);
    red.spawnTick = w2.tick - 300;
    w2.tanks.push(red);
    let redExploded = false;
    for (let i = 0; i < 8 && !redExploded; i++) {
      stepWorld(w2, [neutralCommand()]);
      redExploded = w2.events.some((e) => e.kind === 'explosion' && e.source === 'mine');
    }
    expect(redExploded).toBe(true);
  });

  it('detonates neutral mines and caltrops when shot', () => {
    const w = cleanTdmWorld();
    const mine = w.mines.find((m) => m.owner < 0)!;
    w.shells.push({
      id: 960, owner: 0, pos: [mine.x - 6, 0.5, mine.z], dir: [1, 0, 0],
      budget: 40, alive: true,
    });
    let mineExploded = false;
    for (let i = 0; i < 12 && !mineExploded; i++) {
      stepWorld(w, [neutralCommand()]);
      mineExploded = w.events.some((e) => e.kind === 'explosion' && e.source === 'mine');
    }
    expect(mineExploded).toBe(true);
    expect(w.mines.some((m) => m.id === mine.id)).toBe(false);

    const cal = w.caltrops.find((c) => c.owner < 0)!;
    w.shells.push({
      id: 961, owner: 0, pos: [cal.x - 6, 0.5, cal.z], dir: [1, 0, 0],
      budget: 40, alive: true,
    });
    let calExploded = false;
    for (let i = 0; i < 12 && !calExploded; i++) {
      stepWorld(w, [neutralCommand()]);
      calExploded = w.events.some((e) => e.kind === 'explosion' && e.source === 'caltrops');
    }
    expect(calExploded).toBe(true);
    expect(w.caltrops.some((c) => c.id === cal.id)).toBe(false);
  });

  it('adds destructible walls and staged base turrets', () => {
    const w = tdmWorld();
    expect(w.structures.some((s) => s.kind === 'baseWallX' || s.kind === 'baseWallZ')).toBe(true);
    expect(w.structures.filter((s) => s.kind === 'pylon' && s.id >= 128)).toHaveLength(4);
    expect(w.structures.filter((s) => s.id >= 128 && !s.kind.startsWith('baseWall') && s.kind !== 'pylon')).toHaveLength(0);
    const turrets = w.tanks.filter((t) => t.stationary);
    expect(turrets).toHaveLength(20);
    expect(turrets.every((t) => t.stats.topSpeed === 0)).toBe(true);
    expect(turrets.filter((t) => t.team === 0)).toHaveLength(10);
    expect(turrets.filter((t) => t.team === 1)).toHaveLength(10);
    expect(turrets.filter((t) => t.dormant).length).toBeGreaterThan(0);
    expect(w.drones.filter((d) => d.team === 0)).toHaveLength(6);
    expect(w.drones.filter((d) => d.team === 1)).toHaveLength(6);
  });

  it('repairs damaged blocks on the friendly repair pad', () => {
    const w = cleanTdmWorld();
    const t = w.tanks[0];
    t.x = TDM_BASES[0].repairX;
    t.z = TDM_BASES[0].repairZ;
    let damaged: { hp: number } | null = null;
    for (const c of t.hull.cells) {
      if (c && c.type === 'hull') {
        c.hp = 1;
        damaged = c;
        break;
      }
    }
    expect(damaged).toBeTruthy();
    const before = damaged!.hp;
    for (let i = 0; i < 31; i++) stepWorld(w, [neutralCommand()]);
    expect(damaged!.hp).toBeGreaterThan(before);
  });

  it('rebuilds destroyed blocks until the tank is complete', () => {
    const w = cleanTdmWorld();
    const t = w.tanks[0];
    t.x = TDM_BASES[0].repairX;
    t.z = TDM_BASES[0].repairZ;
    const hullIndex = t.hull.cells.findIndex((c) => c !== null);
    const turretIndex = t.turret.cells.findIndex((c) => c !== null);
    expect(hullIndex).toBeGreaterThanOrEqual(0);
    expect(turretIndex).toBeGreaterThanOrEqual(0);
    t.hull.cells[hullIndex] = null;
    t.hull.rev++;
    t.turret.cells[turretIndex] = null;
    t.turret.rev++;

    for (let i = 0; i < 180; i++) stepWorld(w, [neutralCommand()]);

    expect(t.hull.cells[hullIndex]).toEqual(t.hullBlueprint.cells[hullIndex]);
    expect(t.turret.cells[turretIndex]).toEqual(t.turretBlueprint.cells[turretIndex]);
  });

  it('advances capture slowly with one attacker and faster with several', () => {
    const one = cleanTdmWorld();
    const base = TDM_BASES[0];
    const a = createEnemyTank(90, 'slow', base.x, base.z, 0, 1);
    a.spawnTick = one.tick - 300;
    one.tanks.push(a);
    for (let i = 0; i < 60; i++) stepWorld(one, [neutralCommand()]);
    const p1 = one.captures.find((c) => c.baseTeam === 0)!.progress;
    expect(p1).toBeGreaterThan(0);

    const many = cleanTdmWorld();
    for (let i = 0; i < 3; i++) {
      const e = createEnemyTank(91 + i, 'slow', base.x, base.z, 0, 1);
      e.spawnTick = many.tick - 300;
      many.tanks.push(e);
    }
    for (let i = 0; i < 60; i++) stepWorld(many, [neutralCommand()]);
    const p3 = many.captures.find((c) => c.baseTeam === 0)!.progress;
    expect(p3).toBeGreaterThan(p1 * 2);
  });

  it('stops capture while a defender is on the point', () => {
    const w = cleanTdmWorld();
    const base = TDM_BASES[0];
    const a = createEnemyTank(95, 'slow', base.x, base.z, 0, 1);
    a.spawnTick = w.tick - 300;
    w.tanks.push(a);
    for (let i = 0; i < 60; i++) stepWorld(w, [neutralCommand()]);
    const before = w.captures.find((c) => c.baseTeam === 0)!.progress;
    const defender = createTank(96, base.x, base.z, 0, 0);
    defender.spawnTick = w.tick - 300;
    w.tanks.push(defender);
    for (let i = 0; i < 60; i++) stepWorld(w, [neutralCommand()]);
    const after = w.captures.find((c) => c.baseTeam === 0)!.progress;
    expect(after).toBeLessThan(before);
  });

  it('captures the enemy base when the final stage completes', () => {
    const w = cleanTdmWorld();
    const base = TDM_BASES[0];
    const final = base.stages[base.stages.length - 1];
    const a = createEnemyTank(97, 'slow', final.x, final.z, 0, 1);
    a.spawnTick = w.tick - 300;
    w.tanks.push(a);
    const state = w.captures.find((c) => c.baseTeam === 0)!;
    state.stage = base.stages.length - 1;
    state.progress = 0.9999;
    stepWorld(w, [neutralCommand()]);
    expect(w.phase).toBe('over');
    expect(w.matchWinner).toBe(1);
    expect(w.events.some((e) => e.kind === 'baseCaptured' && e.team === 1)).toBe(true);
  });

  it('base gate blocks attackers and drops when a generator dies', () => {
    const w = cleanTdmWorld();
    const gate = w.fences.find((f) => f.kind === 'gate' && f.passTeam === 1)!;
    expect(gate).toBeTruthy();
    const t = w.tanks[0];
    t.x = 110;
    t.z = 0;
    t.heading = Math.PI / 2;
    t.speed = 0;
    for (let i = 0; i < 240; i++) stepWorld(w, [{ ...neutralCommand(), throttle: 1 }]);
    expect(t.x).toBeLessThan(124);

    const before = gate.charges!;
    w.shells.push({ id: 950, owner: 0, pos: [110, 1, 0], dir: [1, 0, 0], budget: 40, alive: true });
    for (let i = 0; i < 30 && gate.charges === before; i++) stepWorld(w, [neutralCommand()]);
    expect(gate.charges).toBe(before - 1);

    const pylon = w.structures.find((s) => s.id === gate.pylonA)!;
    pylon.grid.cells.fill(null);
    pylon.grid.rev++;
    expect(fenceAlive(w, gate)).toBe(false);
    t.x = 110;
    t.z = 0;
    t.heading = Math.PI / 2;
    t.speed = 0;
    for (let i = 0; i < 240; i++) stepWorld(w, [{ ...neutralCommand(), throttle: 1 }]);
    expect(t.x).toBeGreaterThan(124);
  });

  it('drones only engage targets within 25 m', () => {
    const w = cleanTdmWorld();
    const drone = w.drones.find((d) => d.team === 0 && d.stage === 1)!;
    drone.active = true;
    drone.x = 0;
    drone.z = 0;
    drone.y = 8;
    drone.cooldown = 0;
    const far = createEnemyTank(101, 'slow', 40, 0, 0, 1);
    far.spawnTick = w.tick - 300;
    w.tanks.push(far);
    for (let i = 0; i < 60; i++) stepWorld(w, [neutralCommand()]);
    expect(w.droneShots).toHaveLength(0);

    far.x = 20;
    far.z = 0;
    drone.x = 0;
    drone.z = 0;
    drone.y = 8;
    drone.cooldown = 0;
    for (let i = 0; i < 20 && w.droneShots.length === 0; i++) stepWorld(w, [neutralCommand()]);
    expect(w.droneShots.length).toBeGreaterThan(0);
  });

  it('warms up newly online turrets before they fire', () => {
    const w = tdmWorld();
    stepWorld(w, [neutralCommand()]);
    const turret = w.tanks.find((t) =>
      t.stationary && t.team === 0 && t.dormant && t.defenseStage === 1
    )!;
    expect(turret).toBeTruthy();
    const state = w.captures.find((c) => c.baseTeam === 0)!;
    state.stage = 1;
    w.tanks = [w.tanks[0], turret];
    for (const id of [...w.brains.keys()]) {
      if (!w.tanks.some((t) => t.id === id)) w.brains.delete(id);
    }
    const target = createEnemyTank(97, 'slow', turret.x + 20, turret.z, 0, 1);
    target.spawnTick = w.tick - 300;
    w.tanks.push(target);
    stepWorld(w, [neutralCommand()]);
    expect(turret.dormant).toBe(false);
    expect(turret.warmupUntil).toBeGreaterThan(w.tick);
    let fired = false;
    for (let i = 0; i < 60 && !fired; i++) {
      stepWorld(w, [neutralCommand()]);
      fired = w.events.some((e) => e.kind === 'fire' && e.owner === turret.id);
    }
    expect(fired).toBe(false);
    for (let i = 0; i < 180 && !fired; i++) {
      stepWorld(w, [neutralCommand()]);
      fired = w.events.some((e) => e.kind === 'fire' && e.owner === turret.id);
    }
    expect(fired).toBe(true);
  });

  it('base turrets do not fire beyond 50 m', () => {
    const far = tdmWorld();
    stepWorld(far, [neutralCommand()]);
    const farTurret = far.tanks.find((t) => t.stationary && t.team === 0 && !t.dormant)!;
    far.tanks = [far.tanks[0], farTurret];
    for (const id of [...far.brains.keys()]) {
      if (!far.tanks.some((t) => t.id === id)) far.brains.delete(id);
    }
    const farTarget = createEnemyTank(98, 'slow', farTurret.x + 60, farTurret.z, 0, 1);
    farTarget.spawnTick = far.tick - 300;
    far.tanks.push(farTarget);
    for (let i = 0; i < 300; i++) stepWorld(far, [neutralCommand()]);
    expect(far.events.some((e) => e.kind === 'fire' && e.owner === farTurret.id)).toBe(false);

    const near = tdmWorld();
    stepWorld(near, [neutralCommand()]);
    const nearTurret = near.tanks.find((t) => t.stationary && t.team === 0 && !t.dormant)!;
    near.tanks = [near.tanks[0], nearTurret];
    for (const id of [...near.brains.keys()]) {
      if (!near.tanks.some((t) => t.id === id)) near.brains.delete(id);
    }
    const nearTarget = createEnemyTank(99, 'slow', nearTurret.x + 40, nearTurret.z, 0, 1);
    nearTarget.spawnTick = near.tick - 300;
    near.tanks.push(nearTarget);
    let fired = false;
    for (let i = 0; i < 300 && !fired; i++) {
      stepWorld(near, [neutralCommand()]);
      fired = near.events.some((e) => e.kind === 'fire' && e.owner === nearTurret.id);
    }
    expect(fired).toBe(true);
  });

  it('mirrors the two base layouts exactly', () => {
    const w = createWorld(8, 'classic', 'mines', 'tdm');
    const baseStructures = w.structures.filter((s) => s.id >= 128);
    const west = baseStructures.filter((s) => s.x < 0);
    const east = baseStructures.filter((s) => s.x > 0);
    expect(west).toHaveLength(east.length);
    for (const s of west) {
      expect(east.some((o) =>
        o.kind === s.kind &&
        Math.abs(o.x + s.x) < 0.01 &&
        Math.abs(o.z - s.z) < 0.01
      )).toBe(true);
    }
    const turrets = w.tanks.filter((t) => t.stationary);
    for (const t of turrets.filter((x) => x.team === 0)) {
      expect(turrets.some((o) =>
        o.team === 1 &&
        o.defenseStage === t.defenseStage &&
        o.dormant === t.dormant &&
        Math.abs(o.x + t.x) < 0.01 &&
        Math.abs(o.z - t.z) < 0.01
      )).toBe(true);
    }
    for (const d of w.drones.filter((x) => x.team === 0)) {
      expect(w.drones.some((o) =>
        o.team === 1 &&
        o.stage === d.stage &&
        Math.abs(o.x + d.x) < 0.01 &&
        Math.abs(o.z - d.z) < 0.01
      )).toBe(true);
    }
  });

  it('base turrets shoot enemies in range', () => {
    const w = tdmWorld();
    stepWorld(w, [neutralCommand()]);
    const turret = w.tanks.find((t) => t.stationary && t.team === 0 && !t.dormant)!;
    w.tanks = w.tanks.filter((t) => t.id === 0 || t.stationary);
    for (const id of [...w.brains.keys()]) {
      if (!w.tanks.some((t) => t.id === id)) w.brains.delete(id);
    }
    const target = createEnemyTank(98, 'slow', turret.x + 20, turret.z, 0, 1);
    target.spawnTick = w.tick - 300;
    w.tanks.push(target);
    let fired = false;
    for (let i = 0; i < 300 && !fired; i++) {
      stepWorld(w, [neutralCommand()]);
      fired = w.events.some((e) => e.kind === 'fire' && e.owner === turret.id);
    }
    expect(fired).toBe(true);
  });

  it('launches stage drones when attackers reach their point', () => {
    const w = cleanTdmWorld();
    const base = TDM_BASES[0];
    const stage = base.stages[1];
    const state = w.captures.find((c) => c.baseTeam === 0)!;
    state.stage = 1;
    const a = createEnemyTank(99, 'slow', stage.x, stage.z, 0, 1);
    a.spawnTick = w.tick - 300;
    w.tanks.push(a);
    let launched = false;
    let fired = false;
    for (let i = 0; i < 240 && !launched; i++) {
      stepWorld(w, [neutralCommand()]);
      launched = w.drones.some((d) => d.team === 0 && d.active);
      fired ||= w.droneShots.length > 0;
    }
    expect(launched).toBe(true);
    for (let i = 0; i < 120 && !fired; i++) {
      stepWorld(w, [neutralCommand()]);
      fired = w.droneShots.length > 0;
    }
    expect(w.drones.filter((d) => d.team === 0 && d.active).length).toBeGreaterThanOrEqual(2);
    expect(fired).toBe(true);
  });

  it('launches final-stage drones once attackers push off the second point', () => {
    const w = cleanTdmWorld();
    const base = TDM_BASES[0];
    const state = w.captures.find((c) => c.baseTeam === 0)!;
    state.stage = 2;
    // Enemy is inside the base area but no longer standing on the drone's
    // own stage circle: the old proximity rule would leave it dormant.
    const a = createEnemyTank(102, 'slow', base.x - 24, base.z, 0, 1);
    a.spawnTick = w.tick - 300;
    w.tanks.push(a);
    let launched = false;
    for (let i = 0; i < 120 && !launched; i++) {
      stepWorld(w, [neutralCommand()]);
      launched = w.drones.some((d) => d.team === 0 && d.stage === 2 && d.active);
    }
    expect(launched).toBe(true);
  });

  it('launches drones from their low ground position', () => {
    const w = cleanTdmWorld();
    const base = TDM_BASES[0];
    const stage = base.stages[1];
    const drone = w.drones.find((d) => d.team === 0 && d.stage === 1)!;
    const launchX = stage.x - 9.5;
    expect(Math.hypot(drone.x - launchX, drone.z - stage.z)).toBeLessThan(0.75);
    expect(drone.y).toBeLessThan(2);
    const state = w.captures.find((c) => c.baseTeam === 0)!;
    state.stage = 1;
    const attacker = createEnemyTank(100, 'slow', stage.x, stage.z, 0, 1);
    attacker.spawnTick = w.tick - 300;
    w.tanks.push(attacker);
    const startY = drone.y;
    for (let i = 0; i < 120 && !drone.active; i++) stepWorld(w, [neutralCommand()]);
    expect(drone.active).toBe(true);
    for (let i = 0; i < 30; i++) stepWorld(w, [neutralCommand()]);
    expect(drone.y).toBeGreaterThan(startY + 1);
  });

  it('keeps deeper-stage drones dormant until their stage opens', () => {
    const w = cleanTdmWorld();
    const base = TDM_BASES[0];
    const stage = base.stages[2];
    const a = createEnemyTank(100, 'slow', stage.x, stage.z, 0, 1);
    a.spawnTick = w.tick - 300;
    w.tanks.push(a);
    for (let i = 0; i < 120; i++) stepWorld(w, [neutralCommand()]);
    expect(w.drones.some((d) => d.stage === 2 && d.active)).toBe(false);
  });

  it('blocks tanks at base walls but lets shells open them', () => {
    const w = cleanTdmWorld();
    const wall = w.structures.find((s) => s.kind === 'baseWallZ')!;
    const t = w.tanks[0];
    t.x = wall.x + 6;
    t.z = wall.z;
    t.heading = -Math.PI / 2;
    t.speed = 0;
    const before = wall.grid.cells.filter(Boolean).length;
    for (let i = 0; i < 120; i++) stepWorld(w, [{ ...neutralCommand(), throttle: 1 }]);
    expect(t.x).toBeGreaterThan(wall.x - 2);
    expect(wall.grid.cells.filter(Boolean).length).toBe(before);

    const z = Math.floor(wall.grid.size.z / 2);
    const wx = wall.x + (1 - wall.grid.size.x / 2 + 0.5) * 0.3;
    const wz = wall.z + (z - wall.grid.size.z / 2 + 0.5) * 0.3;
    w.shells.push({
      id: 999,
      owner: 0,
      pos: [wx + 3, 0.45, wz],
      dir: [-1, 0, 0],
      budget: 6,
      alive: true,
    });
    for (let i = 0; i < 4; i++) stepWorld(w, [neutralCommand()]);
    expect(wall.grid.cells.filter(Boolean).length).toBeLessThan(before);
  });

  it('slides along base walls without sticking or ejecting the tank', () => {
    const w = cleanTdmWorld();
    const wall = w.structures.find((s) => s.kind === 'baseWallZ')!;
    const t = w.tanks[0];
    t.x = wall.x + 2.5;
    t.z = wall.z + 6;
    t.heading = -Math.PI / 2 - 0.6;
    t.speed = 0;
    const startZ = t.z;
    let prevX = t.x;
    let prevZ = t.z;
    let maxStep = 0;
    for (let i = 0; i < 180; i++) {
      stepWorld(w, [{ ...neutralCommand(), throttle: 1 }]);
      maxStep = Math.max(maxStep, Math.hypot(t.x - prevX, t.z - prevZ));
      prevX = t.x;
      prevZ = t.z;
    }
    // Glancing contact should carry the tank along the wall...
    expect(t.z).toBeLessThan(startZ - 0.2);
    // ...without penetrating it or snapping a large distance in one tick.
    expect(t.x).toBeGreaterThan(wall.x - 1);
    expect(maxStep).toBeLessThan(1);
  });
});


describe('AI capture objectives', () => {
  function objectiveWorld(x = 100, z = 0) {
    const w = cleanTdmWorld();
    const ai = createEnemyTank(90, 'super', x, z, Math.PI / 2, 0);
    ai.spawnTick = w.tick - 300;
    w.tanks = [ai];
    w.brains.clear();
    w.brains.set(ai.id, createBrain('super'));
    w.players.clear();
    w.awareness.clear();
    w.drones = [];
    return { w, ai };
  }

  it('drives to the enemy capture stage and starts capturing', () => {
    const { w, ai } = objectiveWorld();
    const gate = w.fences.find((f) => f.kind === 'gate' && f.passTeam === 1)!;
    gate.charges = 0;
    const enemyBase = w.bases.find((b) => b.team === 1)!;
    const state = w.captures.find((c) => c.baseTeam === 1)!;
    for (let i = 0; i < 3600; i++) stepWorld(w, [neutralCommand()]);
    expect(state.stage).toBeGreaterThanOrEqual(1);
    expect(Math.hypot(ai.x - enemyBase.x, ai.z - enemyBase.z)).toBeLessThan(60);
  });

  it('shoots down the enemy gate pylon blocking the route', () => {
    const { w } = objectiveWorld();
    const gate = w.fences.find((f) => f.kind === 'gate' && f.passTeam === 1)!;
    const pylon = w.structures.find((s) => s.id === gate.pylonA)!;
    const before = pylon.grid.cells.filter(Boolean).length;
    for (let i = 0; i < 3600 && fenceAlive(w, gate); i++) stepWorld(w, [neutralCommand()]);
    expect(fenceAlive(w, gate)).toBe(false);
    expect(pylon.grid.cells.filter(Boolean).length).toBeLessThan(before);
  });
});


describe('AI squad orders', () => {
  it('records a human squad order and announces it', () => {
    const w = cleanTdmWorld();
    stepWorld(w, [{ ...neutralCommand(), aiOrder: 'defend' }]);
    expect(w.teamOrders.get(0)?.order).toBe('defend');
    expect(w.events.some((e) => e.kind === 'aiOrder' && e.team === 0 && e.order === 'defend')).toBe(true);
  });

  it('sends a defending AI to its own base', () => {
    const w = cleanTdmWorld();
    const base = w.bases.find((b) => b.team === 0)!;
    const ai = createEnemyTank(90, 'slow', 0, 0, 0, 0);
    ai.spawnTick = w.tick - 300;
    w.tanks = [ai];
    w.brains.clear();
    w.brains.set(ai.id, createBrain('slow'));
    w.awareness.clear();
    w.teamOrders.set(0, { order: 'defend', sourceId: 0, tick: w.tick });
    thinkBrain(w, w.brains.get(ai.id)!, ai);
    expect(w.brains.get(ai.id)!.objective).not.toBeNull();
    expect(Math.hypot(w.brains.get(ai.id)!.objective!.x - base.x, w.brains.get(ai.id)!.objective!.z - base.z)).toBeLessThan(20);
  });

  it('sends a following AI toward its commander', () => {
    const w = cleanTdmWorld();
    const leader = w.tanks[0];
    leader.x = 50;
    leader.z = 0;
    leader.heading = 0;
    const ai = createEnemyTank(90, 'slow', 0, 0, 0, 0);
    ai.spawnTick = w.tick - 300;
    w.tanks = [leader, ai];
    w.brains.clear();
    w.brains.set(ai.id, createBrain('slow'));
    w.awareness.clear();
    w.teamOrders.set(0, { order: 'follow', sourceId: leader.id, tick: w.tick });
    thinkBrain(w, w.brains.get(ai.id)!, ai);
    expect(w.brains.get(ai.id)!.objective).not.toBeNull();
    expect(Math.hypot(w.brains.get(ai.id)!.objective!.x - leader.x, w.brains.get(ai.id)!.objective!.z - leader.z)).toBeLessThan(15);
  });

  it('keeps following its commander while an enemy is visible', () => {
    const w = cleanTdmWorld();
    const leader = w.tanks[0];
    leader.x = 0;
    leader.z = 0;
    const ai = createEnemyTank(90, 'slow', 80, -20, 0, 0);
    ai.spawnTick = w.tick - 300;
    const enemy = createEnemyTank(91, 'slow', 85, -20, 0, 1);
    enemy.spawnTick = w.tick - 300;
    w.tanks.push(ai, enemy);
    w.brains.clear();
    w.brains.set(ai.id, createBrain('slow'));
    w.awareness.clear();
    w.teamOrders.set(0, { order: 'follow', sourceId: leader.id, tick: w.tick });
    const before = Math.hypot(ai.x - leader.x, ai.z - leader.z);
    let leashed = false;
    for (let i = 0; i < 180; i++) {
      stepWorld(w, [neutralCommand()]);
      leashed ||= w.brains.get(ai.id)!.debug.leash;
    }
    expect(leashed).toBe(true);
    expect(Math.hypot(ai.x - leader.x, ai.z - leader.z)).toBeLessThan(before - 4);
  });

  it('sends a defending AI home even while it can see an enemy', () => {
    const w = cleanTdmWorld();
    const base = w.bases.find((b) => b.team === 0)!;
    const ai = createEnemyTank(90, 'slow', 80, 0, 0, 0);
    ai.spawnTick = w.tick - 300;
    const enemy = createEnemyTank(91, 'slow', 86, 0, 0, 1);
    enemy.spawnTick = w.tick - 300;
    w.tanks.push(ai, enemy);
    w.brains.clear();
    w.brains.set(ai.id, createBrain('slow'));
    w.awareness.clear();
    w.teamOrders.set(0, { order: 'defend', sourceId: 0, tick: w.tick });
    const before = Math.hypot(ai.x - base.x, ai.z - base.z);
    let leashed = false;
    for (let i = 0; i < 180; i++) {
      stepWorld(w, [neutralCommand()]);
      leashed ||= w.brains.get(ai.id)!.debug.leash;
    }
    expect(leashed).toBe(true);
    expect(Math.hypot(ai.x - base.x, ai.z - base.z)).toBeLessThan(before - 4);
  });
});
