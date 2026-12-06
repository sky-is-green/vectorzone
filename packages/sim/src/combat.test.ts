import { describe, expect, it } from 'vitest';
import { getCell, countType, setCell } from './grid';
import { createWorld, stepWorld, hashWorld } from './world';
import { createEnemyTank, hullToWorld, type TankCommand } from './tank';
import { makeStructure } from './structure';
import { RUBBLE_CAP, SELF_DESTRUCT_TICKS, SHELL_BUDGET } from './combat';
import type { Shell } from './combat';
import type { V3 } from './raycast';

const cmd = (over: Partial<TankCommand> = {}): TankCommand => ({
  throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0, fire: false, ...over,
});

function shell(pos: V3, dir: V3, budget = SHELL_BUDGET): Shell {
  return { id: 900, owner: -1, pos, dir, budget, alive: true };
}

describe('penetration & blow-through', () => {
  it('a budgeted side shot tunnels CLEAN through the hull', () => {
    const w = createWorld(1);
    const t = w.tanks[0];
    // ray along +X at deck height, mid-length: enters at x=0, exits x=7
    w.shells.push(shell([-3, 0.45, 0], [1, 0, 0], 40));
    const evs: string[] = [];
    for (let i = 0; i < 6; i++) {
      stepWorld(w); // shell crosses 2 m per tick
      evs.push(...w.events.map((e) => e.kind));
    }
    for (let x = 0; x < t.hull.size.x; x++) {
      expect(getCell(t.hull, x, 1, 5)).toBeNull();
    }
    // and out the other side: the ray path is empty end to end
    expect(evs.some((k) => k === 'blockDestroyed')).toBe(true);
  });

  it('an under-budget shot stops inside (crater, not tunnel)', () => {
    const w = createWorld(1);
    const t = w.tanks[0];
    w.shells.push(shell([-3, 0.45, 0], [1, 0, 0], 4)); // 2 cells of hull
    for (let i = 0; i < 6; i++) stepWorld(w);
    expect(getCell(t.hull, 0, 1, 5)).toBeNull();
    expect(getCell(t.hull, 1, 1, 5)).toBeNull();
    expect(getCell(t.hull, 3, 1, 5)).not.toBeNull();
  });

  it('splash chips neighbours of destroyed cells', () => {
    const w = createWorld(1);
    const t = w.tanks[0];
    const before = getCell(t.hull, 0, 0, 5)!.hp;
    w.shells.push(shell([-3, 0.45, 0], [1, 0, 0], 4));
    for (let i = 0; i < 6; i++) stepWorld(w);
    const after = getCell(t.hull, 0, 0, 5);
    expect(after === null || after.hp < before).toBe(true);
  });
});

describe('kill attribution', () => {
  it('drops the turret and arms self-destruct when its hull ring is severed', () => {
    const w = createWorld(1);
    const t = w.tanks[0];
    const g = t.hull;
    const top = g.size.y - 1;
    const cx = (g.size.x - 1) / 2;
    const cz = (g.size.z - 1) / 2;
    for (let z = Math.floor(cz - 2); z <= Math.ceil(cz + 2); z++) {
      for (let x = Math.floor(cx - 2); x <= Math.ceil(cx + 2); x++) {
        setCell(g, x, top, z, null);
      }
    }
    g.rev++;
    stepWorld(w);
    expect(t.selfDestructTick).not.toBeNull();
    expect(t.turret.cells.some(Boolean)).toBe(false);
    expect(w.chunks.length).toBeGreaterThan(0);
    expect(w.events.some((e) => e.kind === 'selfDestructArmed' && e.id === t.id)).toBe(true);
  });

  it('credits the turret destroyer when gun loss forces self-destruct', () => {
    const w = createWorld(1);
    const player = w.tanks[0];
    const victim = createEnemyTank(2, 'slow', 150, 150, 0, 1);
    victim.spawnTick = -1000;
    w.tanks = [player, victim];
    player.x = 0;
    player.z = 0;
    victim.x = 150;
    victim.z = 150;
    victim.turret.cells.fill(null);
    victim.turret.rev++;
    w.lastHitBy.set(victim.id, player.id);
    w.lastHitSource.set(victim.id, 'shell');
    const startScore = w.score;
    let killedBy: number | null | undefined;
    for (let i = 0; i < SELF_DESTRUCT_TICKS + 2; i++) {
      stepWorld(w);
      for (const e of w.events) {
        if (e.kind === 'tankKilled' && e.id === victim.id) killedBy = e.by;
      }
    }
    expect(victim.alive).toBe(false);
    expect(killedBy).toBe(player.id);
    expect(w.playerStreak).toBe(1);
    expect(w.score).toBeGreaterThan(startScore);
  });
});

describe('audio surface tags', () => {
  it('tags tank blocks as metal and structural blocks as stone', () => {
    const w = createWorld(1);
    w.shells.push(shell([-3, 0.45, 0], [1, 0, 0], 40));
    const tankBlocks: { material?: string }[] = [];
    for (let i = 0; i < 6; i++) {
      stepWorld(w);
      for (const e of w.events) if (e.kind === 'blockDestroyed') tankBlocks.push(e);
    }
    expect(tankBlocks.length).toBeGreaterThan(0);
    expect(tankBlocks.every((e) => e.material === 'metal')).toBe(true);

    const wallWorld = createWorld(1);
    const wall = makeStructure(600, 'wall', 0, 40);
    wallWorld.structures.push(wall);
    wallWorld.shells.push(shell([-4, 0.45, 40], [1, 0, 0], 24));
    const wallBlocks: { material?: string }[] = [];
    for (let i = 0; i < 4; i++) {
      stepWorld(wallWorld);
      for (const e of wallWorld.events) if (e.kind === 'blockDestroyed') wallBlocks.push(e);
    }
    expect(wallBlocks.length).toBeGreaterThan(0);
    expect(wallBlocks.every((e) => e.material === 'stone')).toBe(true);
    expect(wallWorld.events.some((e) => e.kind === 'tankHit')).toBe(false);
  });

  it('emits one tankHit event per shell that strikes a tank', () => {
    const w = createWorld(1);
    w.tanks = [w.tanks[0]];
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    w.shells.push(shell([-3, 0.45, 0], [1, 0, 0], 40));
    const hits: { id: number }[] = [];
    for (let i = 0; i < 6; i++) {
      stepWorld(w);
      for (const e of w.events) if (e.kind === 'tankHit') hits.push(e);
    }
    expect(hits).toHaveLength(1);
    expect(hits[0].id).toBe(w.tanks[0].id);
  });
});

describe('structural integrity', () => {
  it('shooting out a whole course drops the unsupported floor above', () => {
    const w = createWorld(1);
    const s = makeStructure(500, 'wall', 0, 40);
    w.structures.push(s);
    // horizontal ray removes the entire middle course; the top course loses
    // all ground connection and falls. (A vertical cut would NOT fall: both
    // halves still stand on their own bases — ground anchors hold them.)
    w.shells.push(shell([-4, 0.45, 40], [1, 0, 0], 24));
    for (let i = 0; i < 4; i++) stepWorld(w);
    expect(w.chunks.length).toBeGreaterThan(0);
    expect(getCell(s.grid, 0, 2, 0)).toBeNull(); // top course fell
    expect(getCell(s.grid, 9, 2, 0)).toBeNull();
    expect(getCell(s.grid, 0, 0, 0)).not.toBeNull(); // base still stands
  });

  it('a tank survives one core hit and dies only when both cores are gone', () => {
    const w = createWorld(1);
    const t = w.tanks[0];
    const coreCell = (): V3 | null => {
      for (let z = 0; z < t.hull.size.z; z++)
        for (let y = 0; y < t.hull.size.y; y++)
          for (let x = 0; x < t.hull.size.x; x++)
            if (getCell(t.hull, x, y, z)?.type === 'core') {
              return [
                (x - t.hull.size.x / 2 + 0.5) * 0.3,
                (y + 0.5) * 0.3,
                (z - t.hull.size.z / 2 + 0.5) * 0.3,
              ];
            }
      return null;
    };
    const first = coreCell();
    expect(first).not.toBeNull();
    const above1 = hullToWorld(t, [first![0], 4, first![2]]);
    w.shells.push(shell(above1, [0, -1, 0], 40));
    for (let i = 0; i < 4; i++) stepWorld(w);
    expect(t.alive).toBe(true);

    const second = coreCell();
    expect(second).not.toBeNull();
    const above2 = hullToWorld(t, [second![0], 4, second![2]]);
    w.shells.push(shell(above2, [0, -1, 0], 40));
    const evs: string[] = [];
    for (let i = 0; i < 4; i++) {
      stepWorld(w);
      evs.push(...w.events.map((e) => e.kind));
    }
    expect(t.alive).toBe(false);
    expect(evs.some((k) => k === 'tankKilled')).toBe(true);
    expect(w.chunks.length).toBeGreaterThan(0);
  });
});

describe('chain explosions', () => {
  it('one ammo cell detonates the whole depot', () => {
    const w = createWorld(1);
    const depot = w.structures.find((s) => s.kind === 'depot')!;
    const ammoBefore = countType(depot.grid, 'ammo');
    expect(ammoBefore).toBeGreaterThan(2);
    // hit an ammo cell: depot at (15,-55), ammo world x=14.85/15.15, z=-55.15/-54.85
    w.shells.push(shell([14.85, 0.15, -55.15], [0, 1, 0], 40));
    stepWorld(w);
    const explosions = w.events.filter((e) => e.kind === 'explosion');
    expect(explosions.length).toBeGreaterThanOrEqual(2);
    expect(countType(depot.grid, 'ammo')).toBe(0);
  });
});

describe('rubble', () => {
  it('cap enforced: oldest crumbles first', () => {
    const w = createWorld(1);
    for (let i = 0; i < RUBBLE_CAP + 50; i++) {
      w.rubble.push({ x: i, z: 0, type: 'hull', born: i });
    }
    stepWorld(w);
    expect(w.rubble.length).toBe(RUBBLE_CAP);
    expect(w.rubble[0].born).toBe(50);
  });

  it('settled chunks become rubble cover', () => {
    const w = createWorld(1);
    const s = makeStructure(501, 'wall', 0, 40);
    w.structures.push(s);
    w.shells.push(shell([-4, 0.45, 40], [1, 0, 0], 24));
    for (let i = 0; i < 4; i++) stepWorld(w);
    expect(w.chunks.length).toBeGreaterThan(0);
    for (let i = 0; i < 90; i++) stepWorld(w); // past settle tick
    expect(w.chunks.length).toBe(0);
    expect(w.rubble.length).toBeGreaterThan(0);
  });

  it('tall collapsing cover telegraphs a crush ring under its mass', () => {
    const w = createWorld(1);
    w.structures.push(makeStructure(510, 'pine', 0, 60));
    w.pendingExplosions.push({ pos: [0, 0.3, 60], radius: 3.5, damage: 999, source: 'ammo' });
    stepWorld(w);
    expect(w.chunks.some((ch) => ch.cells.length >= 8 && ch.pos[1] >= 4)).toBe(true);
    expect(w.telegraphs.some((t) => t.kind === 'crush')).toBe(true);
  });

  it('a crush landing damages and kills what is beneath it', () => {
    const w = createWorld(1);
    w.nextSpawnTick = 1e9;
    w.nextBomberTick = 1e9;
    const t = w.tanks[0];
    t.x = 0;
    t.z = 0;
    w.telegraphs.push({ x: 0, z: 0, impactTick: w.tick + 1, radius: 3, kind: 'crush' });
    stepWorld(w);
    expect(w.events.some((e) => e.kind === 'explosion' && e.source === 'crush')).toBe(true);
    expect(w.events.some((e) => e.kind === 'tankKilled' && e.id === t.id && e.source === 'crush')).toBe(true);
  });
});

describe('firing & determinism with combat', () => {
  it('space fires on cooldown and the shell travels', () => {
    const w = createWorld(1);
    w.nextSpawnTick = 1e9; // isolate: no director spawns/AI shells
    w.nextBomberTick = 1e9;
    stepWorld(w, [cmd({ fire: true })]);
    expect(w.shells.length).toBe(1);
    expect(w.events.some((e) => e.kind === 'fire')).toBe(true);
    stepWorld(w, [cmd({ fire: true })]); // cooldown active
    expect(w.shells.length).toBe(1);
    for (let i = 0; i < 120; i++) stepWorld(w, [cmd()]);
    expect(w.shells.length).toBe(0); // left the arena
  });

  it('same seed + same combat script → identical hash', () => {
    const script = [cmd({ fire: true }), cmd({ turn: 1, fire: true }), cmd({ turretYaw: 1 })];
    const run = () => {
      const w = createWorld(77);
      for (let i = 0; i < 900; i++) stepWorld(w, [script[i % script.length]]);
      return hashWorld(w);
    };
    expect(run()).toBe(run());
  });
});