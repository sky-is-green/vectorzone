import { tankEffectiveness, typeHp, type Tank } from '@vectorzone/sim';

export interface TankSystems {
  hull: number;
  core: number;
  drive: number;
  weapon: number;
}

function fraction(current: number, max: number): number {
  return max <= 0 ? 0 : Math.max(0, Math.min(1, current / max));
}

/** Current HP fraction per functional tank system, against this tank's max HP. */
export function tankSystems(tank: Tank): TankSystems {
  const eff = tankEffectiveness(tank);
  return {
    hull: fraction(
      typeHp(tank.hull, 'hull') + typeHp(tank.turret, 'hull'),
      tank.maxHp.hull,
    ),
    core: fraction(typeHp(tank.hull, 'core'), tank.maxHp.core),
    drive: eff.drive,
    weapon: eff.weapon,
  };
}
