import { describe, expect, it } from 'vitest';
import { createTank, getCell, setCell } from '@vectorzone/sim';
import { tankSystems } from './status';

describe('tank system HP', () => {
  it('starts full with four functional bars', () => {
    const tank = createTank(0, 0, 0, 0);
    expect(tankSystems(tank)).toEqual({ hull: 1, core: 1, drive: 1, weapon: 1 });
  });

  it('reflects partial tread damage in DRIVE immediately', () => {
    const tank = createTank(0, 0, 0, 0);
    for (let z = 0; z < tank.hull.size.z; z++) {
      for (let y = 0; y < tank.hull.size.y; y++) {
        for (let x = 0; x < tank.hull.size.x; x++) {
          const b = getCell(tank.hull, x, y, z);
          if (b?.type === 'tread') {
            b.hp -= 1;
            expect(tankSystems(tank).drive).toBeLessThan(1);
            return;
          }
        }
      }
    }
    throw new Error('no tread block found');
  });

  it('drops the hull bar on direct armor damage', () => {
    const tank = createTank(0, 0, 0, 0);
    for (let z = 0; z < tank.hull.size.z; z++) {
      for (let y = 0; y < tank.hull.size.y; y++) {
        for (let x = 0; x < tank.hull.size.x; x++) {
          const b = getCell(tank.hull, x, y, z);
          if (b?.type === 'hull') {
            b.hp -= 2;
            expect(tankSystems(tank).hull).toBeLessThan(1);
            return;
          }
        }
      }
    }
    throw new Error('no hull block found');
  });

  it('drops WEAPON as gun blocks are destroyed', () => {
    const tank = createTank(0, 0, 0, 0);
    for (let z = 0; z < tank.turret.size.z; z++) {
      for (let y = 0; y < tank.turret.size.y; y++) {
        for (let x = 0; x < tank.turret.size.x; x++) {
          if (getCell(tank.turret, x, y, z)?.type === 'gun') {
            setCell(tank.turret, x, y, z, null);
            expect(tankSystems(tank).weapon).toBeLessThan(1);
            return;
          }
        }
      }
    }
    throw new Error('no gun block found');
  });

  it('drops DRIVE when the engine is destroyed', () => {
    const tank = createTank(0, 0, 0, 0);
    let found = 0;
    for (let z = 0; z < tank.hull.size.z; z++) {
      for (let y = 0; y < tank.hull.size.y; y++) {
        for (let x = 0; x < tank.hull.size.x; x++) {
          if (getCell(tank.hull, x, y, z)?.type === 'engine') {
            setCell(tank.hull, x, y, z, null);
            found++;
          }
        }
      }
    }
    expect(found).toBeGreaterThan(0);
    expect(tankSystems(tank).drive).toBeCloseTo(0.8, 2);
  });
});
