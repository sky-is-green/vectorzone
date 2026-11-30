import { describe, expect, it } from 'vitest';
import { createTank, getCell, setCell } from '@vectorzone/sim';
import { tankSystems } from './status';

describe('tank system HP', () => {
  it('starts full and reflects partial block damage immediately', () => {
    const tank = createTank(0, 0, 0, 0);
    const reference = createTank(-1, 0, 0, 0);
    expect(tankSystems(tank, reference)).toEqual({ hull: 1, core: 1, tread: 1, gun: 1, engine: 1 });

    for (let z = 0; z < tank.hull.size.z; z++) {
      for (let y = 0; y < tank.hull.size.y; y++) {
        for (let x = 0; x < tank.hull.size.x; x++) {
          const b = getCell(tank.hull, x, y, z);
          if (b?.type === 'tread') {
            b.hp -= 1;
            expect(tankSystems(tank, reference).tread).toBeLessThan(1);
            return;
          }
        }
      }
    }
    throw new Error('no tread block found');
  });

  it('drops the hull bar on direct armor damage', () => {
    const tank = createTank(0, 0, 0, 0);
    const reference = createTank(-1, 0, 0, 0);
    for (let z = 0; z < tank.hull.size.z; z++) {
      for (let y = 0; y < tank.hull.size.y; y++) {
        for (let x = 0; x < tank.hull.size.x; x++) {
          const b = getCell(tank.hull, x, y, z);
          if (b?.type === 'hull') {
            b.hp -= 2;
            expect(tankSystems(tank, reference).hull).toBeLessThan(1);
            return;
          }
        }
      }
    }
    throw new Error('no hull block found');
  });

  it('drops subsystem fractions as blocks are destroyed', () => {
    const tank = createTank(0, 0, 0, 0);
    const reference = createTank(-1, 0, 0, 0);
    for (let z = 0; z < tank.turret.size.z; z++) {
      for (let y = 0; y < tank.turret.size.y; y++) {
        for (let x = 0; x < tank.turret.size.x; x++) {
          if (getCell(tank.turret, x, y, z)?.type === 'gun') {
            setCell(tank.turret, x, y, z, null);
            expect(tankSystems(tank, reference).gun).toBeLessThan(1);
            return;
          }
        }
      }
    }
    throw new Error('no gun block found');
  });
});
