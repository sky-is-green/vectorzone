/**
 * Awareness (RADAR.md, AI.md §3): ONE information model shared by the player
 * radar and every AI. Gunfire reveal (~3 s), 30 m proximity, line-of-sight +
 * 5 s decaying memory, scan-tower pings, storm blindness, 2 s spawn grace.
 * If a player can't know it, neither can the AI.
 */
import { raycastGrid, type V3 } from './raycast';
import { worldToHull, worldToTurret, type Tank } from './tank';
import { SCANNER_PING_TICKS, SCANNER_RADIUS } from './abilities';
import type { World } from './world';

export const PROXIMITY = 30;
export const SIGHT_RANGE = 150;
export const MEMORY_TICKS = 300; // 5 s
export const GUNFIRE_TICKS = 180; // 3 s
export const PING_TICKS = 180;
export const GRACE_TICKS = 120; // 2 s

export type ContactSource = 'gunfire' | 'proximity' | 'los' | 'ping';

export interface Known {
  x: number;
  z: number;
  heading: number;
  turretYaw: number;
  tick: number;
  source: ContactSource;
}

export function targetable(w: World, t: Tank): boolean {
  const piloting = t.human === true && w.bomber?.playerControlled === true && w.bomber.owner === t.id;
  return t.alive && w.tick - t.spawnTick >= GRACE_TICKS && !piloting;
}

/** Remember an observed shot near/hitting a target, per attacker. */
export function recordIncomingFire(w: World, targetId: number, attackerId: number): void {
  let attackers = w.incomingFire.get(targetId);
  if (!attackers) {
    attackers = new Map();
    w.incomingFire.set(targetId, attackers);
  }
  attackers.set(attackerId, w.tick);
}

export function recentAttackers(w: World, targetId: number, ttl = GUNFIRE_TICKS): number[] {
  const attackers = w.incomingFire.get(targetId);
  if (!attackers) return [];
  return [...attackers.entries()]
    .filter(([, tick]) => w.tick - tick <= ttl)
    .map(([id]) => id);
}

export function hasLos(w: World, from: V3, to: V3): boolean {
  const d: V3 = [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
  const len = Math.hypot(d[0], d[1], d[2]);
  if (len < 1e-6) return true;
  const dn: V3 = [d[0] / len, d[1] / len, d[2] / len];
  for (const s of w.structures) {
    if (s.grid.cells.every((c) => !c)) continue;
    const lo: V3 = [from[0] - s.x, from[1], from[2] - s.z];
    if (raycastGrid(s.grid, lo, dn, len, true).length) return false;
  }
  return true;
}

/**
 * Line-of-fire prediction: where a straight shell from `from` along `dir`
 * lands first (grid / obstacle / ground / max range). Drives the aim sight.
 */
export function traceShot(
  w: World,
  from: V3,
  dir: V3,
  maxT: number,
  skipTank: number,
): { pos: V3; hit: 'grid' | 'ground' | 'max' } {
  let bestT = maxT;
  let hit: 'grid' | 'ground' | 'max' = 'max';
  if (dir[1] < -1e-6) {
    const t = -from[1] / dir[1];
    if (t >= 0 && t < bestT) {
      bestT = t;
      hit = 'ground';
    }
  }
  for (const s of w.structures) {
    if (s.grid.cells.every((c) => !c)) continue;
    const lo: V3 = [from[0] - s.x, from[1], from[2] - s.z];
    const hits = raycastGrid(s.grid, lo, dir, bestT, true);
    if (hits.length && hits[0].t < bestT) {
      bestT = hits[0].t;
      hit = 'grid';
    }
  }
  for (const t of w.tanks) {
    if (!t.alive || t.id === skipTank) continue;
    for (const part of ['hull', 'turret'] as const) {
      const g = part === 'hull' ? t.hull : t.turret;
      const to = part === 'hull' ? worldToHull : worldToTurret;
      const lo = to(t, from);
      const ld = sub3(to(t, [from[0] + dir[0], from[1] + dir[1], from[2] + dir[2]]), lo);
      const hits = raycastGrid(g, lo, ld, bestT, true);
      if (hits.length && hits[0].t < bestT) {
        bestT = hits[0].t;
        hit = 'grid';
      }
    }
  }
  return { pos: [from[0] + dir[0] * bestT, from[1] + dir[1] * bestT, from[2] + dir[2] * bestT], hit };
}

const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

function refresh(w: World, observer: Tank, t: Tank, source: ContactSource): void {
  let m = w.awareness.get(observer.id);
  if (!m) {
    m = new Map();
    w.awareness.set(observer.id, m);
  }
  m.set(t.id, { x: t.x, z: t.z, heading: t.heading, turretYaw: t.turretYaw, tick: w.tick, source });
}

export function stepAwareness(w: World): void {
  // deployed beacons and shield emitters expire by clearing their grid; the
  // structure record stays so the client can rebuild its body as empty.
  for (const s of w.structures) {
    if (s.untilTick === undefined || w.tick < s.untilTick) continue;
    if (!s.grid.cells.some(Boolean)) continue;
    s.grid.cells.fill(null);
    s.grid.rev++;
  }
  for (const [targetId, attackers] of w.incomingFire) {
    for (const [attackerId, tick] of attackers) {
      if (w.tick - tick > GUNFIRE_TICKS) attackers.delete(attackerId);
    }
    if (!attackers.size) w.incomingFire.delete(targetId);
  }
  const observers = w.tanks.filter((t) => t.alive);
  const hostile = (a: Tank, b: Tank): boolean =>
    w.mode === 'ffa' ? a.id !== b.id : a.team !== b.team;
  const fullScan = w.tick % 6 === 0; // 10 Hz LOS; proximity/gunfire remain per-tick
  for (const o of observers) {
    let m = w.awareness.get(o.id);
    if (!m) {
      m = new Map();
      w.awareness.set(o.id, m);
    }
    for (const [id, k] of m) {
      const ttl = k.source === 'gunfire' || k.source === 'ping' ? GUNFIRE_TICKS : MEMORY_TICKS;
      if (w.tick - k.tick > ttl) m.delete(id);
    }
    if (w.stormUntil > w.tick) continue; // blinded: memory decays, nothing new
    for (const t of w.tanks) {
      if (t.id === o.id || !hostile(o, t) || !targetable(w, t)) continue;
      const d = Math.hypot(t.x - o.x, t.z - o.z);
      if (d <= PROXIMITY) {
        refresh(w, o, t, 'proximity');
      } else if (fullScan && d <= SIGHT_RANGE && hasLos(w, [o.x, 1.2, o.z], [t.x, 1.2, t.z])) {
        refresh(w, o, t, 'los');
      }
    }
  }
  // gunfire reveals the shooter to everyone; scan pings reveal everyone
  for (const ev of w.events) {
    if (ev.kind === 'fire') {
      const shooter = w.tanks.find((t) => t.id === ev.owner);
      if (!shooter || !targetable(w, shooter)) continue;
      for (const o of observers) {
        if (o.id === shooter.id || !hostile(o, shooter)) continue;
        refresh(w, o, shooter, 'gunfire');
        // Did this shot pass close enough to threaten the observer?
        const to: V3 = [o.x - ev.pos[0], 1.2 - ev.pos[1], o.z - ev.pos[2]];
        const along = Math.max(0, Math.min(120, to[0] * ev.dir[0] + to[1] * ev.dir[1] + to[2] * ev.dir[2]));
        const miss = Math.hypot(
          to[0] - ev.dir[0] * along,
          to[1] - ev.dir[1] * along,
          to[2] - ev.dir[2] * along,
        );
        if (miss < 3.5) {
          w.threats.set(o.id, { tick: w.tick, from: shooter.id });
          recordIncomingFire(w, o.id, shooter.id);
        }
      }
    } else if (ev.kind === 'scanPing' && ev.owner === undefined) {
      for (const o of observers) {
        for (const t of w.tanks) {
          if (t.id !== o.id && hostile(o, t) && targetable(w, t)) refresh(w, o, t, 'ping');
        }
      }
    }
  }

  // Deployed scanner beacons reveal through cover. In TDM the whole deploying
  // team shares the sweep; in FFA only the owner gets the private pulse.
  if (w.tick % SCANNER_PING_TICKS === 0) {
    for (const b of w.structures) {
      if (b.kind !== 'beacon' || b.owner === undefined || !b.grid.cells.some(Boolean)) continue;
      const owner = w.tanks.find((t) => t.id === b.owner && t.alive);
      if (!owner) continue;
      const allies = w.mode === 'tdm' || w.mode === 'coop'
        ? w.tanks.filter((a) => a.alive && a.team === owner.team)
        : [owner];
      for (const t of w.tanks) {
        if (!targetable(w, t)) continue;
        if (Math.hypot(t.x - b.x, t.z - b.z) > SCANNER_RADIUS) continue;
        for (const ally of allies) {
          if (ally.id === t.id || !hostile(ally, t)) continue;
          refresh(w, ally, t, 'ping');
        }
      }
      w.events.push({ kind: 'scanPing', owner: b.owner, pos: [b.x, 0.5, b.z] });
    }
  }
}