import type { BlockGrid, Tank } from '@vectorzone/sim';

export interface TankSystems {
  hull: number;
  core: number;
  tread: number;
  gun: number;
  engine: number;
}

function sumHp(grid: BlockGrid, types: string[]): number {
  let hp = 0;
  for (const c of grid.cells) {
    if (c && types.includes(c.type)) hp += c.hp;
  }
  return hp;
}

function fraction(current: number, max: number): number {
  return max <= 0 ? 0 : Math.max(0, Math.min(1, current / max));
}

/** Current HP fraction per tank subsystem, against an undamaged reference tank. */
export function tankSystems(tank: Tank, reference: Tank): TankSystems {
  const hullHp = sumHp(tank.hull, ['hull']) + sumHp(tank.turret, ['hull']);
  const hullMax = sumHp(reference.hull, ['hull']) + sumHp(reference.turret, ['hull']);
  return {
    hull: fraction(hullHp, hullMax),
    core: fraction(sumHp(tank.hull, ['core']), sumHp(reference.hull, ['core'])),
    tread: fraction(sumHp(tank.hull, ['tread']), sumHp(reference.hull, ['tread'])),
    gun: fraction(sumHp(tank.turret, ['gun']), sumHp(reference.turret, ['gun'])),
    engine: fraction(sumHp(tank.hull, ['engine']), sumHp(reference.hull, ['engine'])),
  };
}
