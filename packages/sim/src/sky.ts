/**
 * Sky events (ENVIRONMENTS §3.3): ion storms blind radar/AI; meteor showers
 * sweep a diagonal line of small impacts across the arena. Sky events are
 * rolled per match: one dominant storm/volcano hazard plus secondary meteors.
 */
import type { World } from './world';

export const STORM_TICKS = 1800; // 30 s
export const STORM_CHECK_TICKS = 2700; // one roll every 45 s
export const STORM_BASE_CHANCE = 0.2;
export const METEOR_PERIOD = 18000; // 5 min between showers
export const METEOR_SHOWER_COUNT = 12;
export const METEOR_SHOWER_SPACING = 40; // 0.67 s between impacts
export const METEOR_FALL_TICKS = 90;

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

function startMeteorShower(w: World): void {
  const a = w.rng.next() * Math.PI * 2;
  const offset = (w.rng.next() - 0.5) * 120;
  const cx = Math.max(-150, Math.min(150, Math.cos(a) * offset));
  const cz = Math.max(-150, Math.min(150, -Math.sin(a) * offset));
  const half = 145;
  const dirX = Math.sin(a);
  const dirZ = Math.cos(a);
  w.meteorShower = {
    untilTick: w.tick + METEOR_SHOWER_COUNT * METEOR_SHOWER_SPACING + METEOR_FALL_TICKS + 120,
    nextSpawnTick: w.tick,
    spawned: 0,
    count: METEOR_SHOWER_COUNT,
    ax: clamp(cx - dirX * half, -190, 190),
    az: clamp(cz - dirZ * half, -190, 190),
    bx: clamp(cx + dirX * half, -190, 190),
    bz: clamp(cz + dirZ * half, -190, 190),
    // The streaks run across the sweep, so the shower reads as a moving wall.
    dirX: Math.cos(a),
    dirZ: -Math.sin(a),
  };
  w.nextMeteorTick = w.tick + (w.rules.meteors === 'frequent' ? 7000 : METEOR_PERIOD) +
    Math.floor(w.rng.next() * 6000);
  w.events.push({ kind: 'meteorInbound', pos: [cx, 0, cz] });
}

function spawnMeteor(w: World): void {
  const sh = w.meteorShower!;
  const t = sh.count > 1 ? sh.spawned / (sh.count - 1) : 0;
  const jitter = 30;
  const x = clamp(
    sh.ax + (sh.bx - sh.ax) * t + (w.rng.next() - 0.5) * jitter,
    -190, 190,
  );
  const z = clamp(
    sh.az + (sh.bz - sh.az) * t + (w.rng.next() - 0.5) * jitter,
    -190, 190,
  );
  const startX = clamp(x - sh.dirX * 75, -220, 220);
  const startZ = clamp(z - sh.dirZ * 75, -220, 220);
  w.telegraphs.push({
    x, z,
    impactTick: w.tick + METEOR_FALL_TICKS,
    radius: 4,
    kind: 'meteor',
    sx: startX,
    sy: 65,
    sz: startZ,
    startTick: w.tick,
  });
}

export function stepSky(w: World): void {
  const sky = w.sky;
  if (sky.storm && w.stormUntil <= w.tick && w.tick >= w.nextStormTick) {
    if (w.rng.next() < w.stormChance) {
      w.stormUntil = w.tick + STORM_TICKS;
      w.stormChance = STORM_BASE_CHANCE;
      w.nextStormTick = w.tick + STORM_TICKS + 3000 + Math.floor(w.rng.next() * 1800);
      w.events.push({ kind: 'ionStorm' });
    } else {
      w.stormChance = Math.min(1, Math.round((w.stormChance + STORM_BASE_CHANCE) * 100) / 100);
      w.nextStormTick = w.tick + STORM_CHECK_TICKS;
    }
  }
  if (!sky.meteors) return;
  if (!w.meteorShower) {
    if (w.tick < w.nextMeteorTick) return;
    startMeteorShower(w);
  }
  const sh = w.meteorShower!;
  if (sh.spawned < sh.count && w.tick >= sh.nextSpawnTick) {
    spawnMeteor(w);
    sh.spawned++;
    sh.nextSpawnTick = w.tick + METEOR_SHOWER_SPACING;
  }
  if (w.tick >= sh.untilTick) w.meteorShower = null;
}
