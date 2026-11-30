import { describe, expect, it } from 'vitest';
import {
  ABILITIES,
  ABILITY_IDS,
  CALTROPS_CHARGES,
  MINE_CHARGES,
  PLAYABLE_ABILITY_IDS,
  SCANNER_CHARGES,
  SHIELD_CHARGES,
  createAbilityRuntime,
} from './abilities';

describe('approved grounded abilities', () => {
  it('exposes the four selected loadout options', () => {
    expect(ABILITY_IDS).toEqual(['mines', 'scanner', 'shield', 'caltrops']);
    expect(ABILITIES.map((a) => a.id)).toEqual(ABILITY_IDS);
    for (const a of ABILITIES) {
      expect(a.label.length).toBeGreaterThan(0);
      expect(a.description.length).toBeGreaterThan(20);
    }
  });

  it('marks only implemented abilities as playable', () => {
    expect(PLAYABLE_ABILITY_IDS).toEqual(['mines', 'caltrops', 'scanner', 'shield']);
  });

  it('gives every implemented ability charges', () => {
    expect(createAbilityRuntime('mines').charges).toBe(MINE_CHARGES);
    expect(createAbilityRuntime('caltrops').charges).toBe(CALTROPS_CHARGES);
    expect(createAbilityRuntime('scanner').charges).toBe(SCANNER_CHARGES);
    expect(createAbilityRuntime('shield').charges).toBe(SHIELD_CHARGES);
  });
});
