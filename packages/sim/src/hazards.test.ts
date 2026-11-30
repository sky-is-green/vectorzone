import { describe, expect, it } from 'vitest';
import { createWorld, stepWorld } from './world';
import { neutralCommand } from './tank';
import { CALTROPS_DAMAGE_BLOCKS } from './abilities';
import { LAVA_DAMAGE_BLOCKS } from './combat';

function quietWorld(ability: 'mines' | 'caltrops' = 'mines') {
  const w = createWorld(9, 'classic', ability);
  w.nextSpawnTick = 1e9;
  w.nextSuperTick = 1e9;
  w.nextMissileTick = 1e9;
  w.nextBomberTick = 1e9;
  return w;
}

function hullHp(w: ReturnType<typeof createWorld>): number {
  let hp = 0;
  for (const c of w.tanks[0].hull.cells) if (c) hp += c.hp;
  return hp;
}

describe('ground hazard damage', () => {
  it('lava hits more blocks and total HP than caltrops', () => {
    expect(LAVA_DAMAGE_BLOCKS).toBeGreaterThan(CALTROPS_DAMAGE_BLOCKS);

    const lava = quietWorld();
    lava.tanks[0].x = 0;
    lava.tanks[0].z = 0;
    const lavaBefore = hullHp(lava);
    lava.lavaPools.push({ x: 0, z: 0, radius: 7, markerRadius: 7, untilTick: lava.tick + 1000 });
    for (let i = 0; i < 30; i++) stepWorld(lava, [neutralCommand()]);
    const lavaLoss = lavaBefore - hullHp(lava);

    const cal = quietWorld('caltrops');
    const deploy = neutralCommand();
    deploy.deployPressed = true;
    stepWorld(cal, [deploy]);
    const field = cal.caltrops[0];
    const calBefore = hullHp(cal);
    for (let i = 0; i < 30; i++) {
      cal.tanks[0].x = field.x;
      cal.tanks[0].z = field.z;
      stepWorld(cal, [neutralCommand()]);
    }
    const calLoss = calBefore - hullHp(cal);

    expect(calLoss).toBeGreaterThanOrEqual(8);
    expect(lavaLoss).toBeGreaterThan(calLoss);
  });
});
