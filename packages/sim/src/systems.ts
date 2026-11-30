/**
 * Live subsystem effectiveness. The tank's spawn stats are fixed; these
 * helpers turn current block HP into the multipliers used by movement and
 * weapon handling, so partial subsystem damage has a real cost.
 */
import type { BlockGrid, BlockType } from './grid';
import type { Tank } from './tank';

export interface TankSystemsMax {
  hull: number;
  core: number;
  tread: number;
  gun: number;
  engine: number;
}

export interface TankEffectiveness {
  /** 0..1 mobility power; treads dominate, engine can remove up to 20%. */
  drive: number;
  /** 0..1 gun health, used for turret slew and reload. */
  weapon: number;
}

export function typeHp(grid: BlockGrid, type: BlockType): number {
  let hp = 0;
  for (const c of grid.cells) if (c && c.type === type) hp += c.hp;
  return hp;
}

/** Max HP for each subsystem, captured from an undamaged tank layout. */
export function systemsMax(hull: BlockGrid, turret: BlockGrid): TankSystemsMax {
  return {
    hull: typeHp(hull, 'hull') + typeHp(turret, 'hull'),
    core: typeHp(hull, 'core'),
    tread: typeHp(hull, 'tread'),
    gun: typeHp(turret, 'gun'),
    engine: typeHp(hull, 'engine'),
  };
}

function fraction(current: number, max: number): number {
  return max <= 0 ? 0 : Math.max(0, Math.min(1, current / max));
}

export function tankEffectiveness(t: Tank): TankEffectiveness {
  if (t.systems) return t.systems;
  const tread = fraction(typeHp(t.hull, 'tread'), t.maxHp.tread);
  const engine = fraction(typeHp(t.hull, 'engine'), t.maxHp.engine);
  const gun = fraction(typeHp(t.turret, 'gun'), t.maxHp.gun);
  t.systems = {
    // No treads means no drive, even with a healthy engine.
    drive: Math.max(0, Math.min(1, tread * (0.8 + 0.2 * engine))),
    weapon: Math.max(0, Math.min(1, gun)),
  };
  return t.systems;
}

export function driveSpeedMul(drive: number): number {
  return Math.max(0, Math.min(1, drive));
}

export function driveTurnMul(drive: number): number {
  return Math.max(0, Math.min(1, drive));
}

export function driveAccelMul(drive: number): number {
  return 0.3 + 0.7 * Math.max(0, Math.min(1, drive));
}

export function weaponSlewMul(weapon: number): number {
  return 0.4 + 0.6 * Math.max(0, Math.min(1, weapon));
}

export function weaponReloadMul(weapon: number): number {
  return 1 + 1.5 * (1 - Math.max(0, Math.min(1, weapon)));
}
