import { describe, expect, it } from 'vitest';
import {
  ABILITIES,
  ABILITY_IDS,
  CALTROPS_CHARGES,
  MINE_CHARGES,
  PLAYABLE_ABILITY_IDS,
  SCANNER_COOLDOWN_TICKS,
  SHIELD_COOLDOWN_TICKS,
  abilityCooldownTicks,
  abilityUsesCharges,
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

  it('gives limited abilities charges and cooldown abilities a recharge', () => {
    expect(createAbilityRuntime('mines').charges).toBe(MINE_CHARGES);
    expect(createAbilityRuntime('caltrops').charges).toBe(CALTROPS_CHARGES);
    expect(abilityUsesCharges('mines')).toBe(true);
    expect(abilityUsesCharges('caltrops')).toBe(true);

    expect(abilityUsesCharges('scanner')).toBe(false);
    expect(abilityUsesCharges('shield')).toBe(false);
    expect(createAbilityRuntime('scanner').charges).toBe(0);
    expect(createAbilityRuntime('shield').charges).toBe(0);
    expect(abilityCooldownTicks('scanner')).toBe(SCANNER_COOLDOWN_TICKS);
    expect(abilityCooldownTicks('shield')).toBe(SHIELD_COOLDOWN_TICKS);
    expect(SCANNER_COOLDOWN_TICKS).toBe(60 * 60);
    expect(SHIELD_COOLDOWN_TICKS).toBe(40 * 60);
  });
});
