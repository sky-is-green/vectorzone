/** Approved grounded loadout abilities. Gameplay implementations arrive after
 * the menu/selection layer; shared here so player UI and AI use one list. */
export const ABILITY_IDS = ['mines', 'scanner', 'shield', 'caltrops'] as const;
export type AbilityId = (typeof ABILITY_IDS)[number];

/** Abilities with an actual in-game deployment implementation. */
export const PLAYABLE_ABILITY_IDS: AbilityId[] = ['mines', 'caltrops', 'scanner', 'shield'];

export interface AbilitySpec {
  id: AbilityId;
  label: string;
  code: string;
  description: string;
}

export interface AbilityRuntime {
  id: AbilityId;
  charges: number;
  cooldownUntil: number;
}

export interface Mine {
  id: number;
  owner: number;
  x: number;
  z: number;
  armedTick: number;
  untilTick: number;
  armed: boolean;
}

export interface CaltropField {
  id: number;
  owner: number;
  x: number;
  z: number;
  radius: number;
  untilTick: number;
}

export const MINE_CHARGES = 3;
export const MINE_COOLDOWN_TICKS = 90;
export const MINE_ARM_TICKS = 60;
export const MINE_LIFE_TICKS = 3600;
export const MINE_TRIGGER_RADIUS = 1.6;
export const MINE_BLAST_RADIUS = 2.2;
export const MINE_BLAST_DAMAGE = 3;

export const CALTROPS_CHARGES = 2;
export const CALTROPS_COOLDOWN_TICKS = 120;
export const CALTROPS_RADIUS = 2.2;
export const CALTROPS_LIFE_TICKS = 1800;
export const CALTROPS_DAMAGE = 2;
export const CALTROPS_DAMAGE_BLOCKS = 5;
export const CALTROPS_SLOW = 0.97;

export const SCANNER_COOLDOWN_TICKS = 60 * 60;
export const SCANNER_LIFE_TICKS = 1800;
export const SCANNER_RADIUS = 90;
export const SCANNER_PING_TICKS = 90;

export const SHIELD_COOLDOWN_TICKS = 40 * 60;
export const SHIELD_HITS = 6;
export const SHIELD_LIFE_TICKS = 1200;
export const SHIELD_WIDTH = 6;
export const SHIELD_HEIGHT = 2.0;
export const SHIELD_DISTANCE = 5.5;

export function abilityUsesCharges(id: AbilityId): boolean {
  return id === 'mines' || id === 'caltrops';
}

export function abilityCharges(id: AbilityId): number {
  if (id === 'mines') return MINE_CHARGES;
  if (id === 'caltrops') return CALTROPS_CHARGES;
  return 0;
}

export function abilityCooldownTicks(id: AbilityId): number {
  if (id === 'mines') return MINE_COOLDOWN_TICKS;
  if (id === 'caltrops') return CALTROPS_COOLDOWN_TICKS;
  if (id === 'scanner') return SCANNER_COOLDOWN_TICKS;
  if (id === 'shield') return SHIELD_COOLDOWN_TICKS;
  return 0;
}

export function createAbilityRuntime(id: AbilityId): AbilityRuntime {
  return { id, charges: abilityCharges(id), cooldownUntil: 0 };
}


export const ABILITIES: AbilitySpec[] = [
  {
    id: 'mines',
    label: 'Mine Layer',
    code: 'MINE',
    description: 'Deploy limited pressure mines with an arming delay.',
  },
  {
    id: 'scanner',
    label: 'Scanner Beacon',
    code: 'SCAN',
    description: 'Deploy a destructible team scanner pulse that reveals enemies through cover.',
  },
  {
    id: 'shield',
    label: 'Shield Emitter',
    code: 'SHLD',
    description: 'Raise a small temporary shell barrier.',
  },
  {
    id: 'caltrops',
    label: 'Caltrops',
    code: 'CAL',
    description: 'Scatter ground hazards that slow and damage treads.',
  },
];
