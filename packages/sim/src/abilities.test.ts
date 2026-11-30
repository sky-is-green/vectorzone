import { describe, expect, it } from 'vitest';
import { ABILITIES, ABILITY_IDS } from './abilities';

describe('approved grounded abilities', () => {
  it('exposes the four selected loadout options', () => {
    expect(ABILITY_IDS).toEqual(['mines', 'scanner', 'shield', 'caltrops']);
    expect(ABILITIES.map((a) => a.id)).toEqual(ABILITY_IDS);
    for (const a of ABILITIES) {
      expect(a.label.length).toBeGreaterThan(0);
      expect(a.description.length).toBeGreaterThan(20);
    }
  });
});
