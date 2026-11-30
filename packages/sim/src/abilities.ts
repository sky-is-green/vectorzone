/** Approved grounded loadout abilities. Gameplay implementations arrive after
 * the menu/selection layer; shared here so player UI and AI use one list. */
export const ABILITY_IDS = ['mines', 'scanner', 'shield', 'caltrops'] as const;
export type AbilityId = (typeof ABILITY_IDS)[number];

/** Abilities with an actual in-game deployment implementation. */
export const PLAYABLE_ABILITY_IDS: AbilityId[] = ['mines'];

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

export const MINE_CHARGES = 3;
export const MINE_COOLDOWN_TICKS = 90;
export const MINE_ARM_TICKS = 60;
export const MINE_LIFE_TICKS = 3600;
export const MINE_TRIGGER_RADIUS = 1.6;
export const MINE_BLAST_RADIUS = 2.2;
export const MINE_BLAST_DAMAGE = 3;

export function createAbilityRuntime(id: AbilityId): AbilityRuntime {
  return { id, charges: id === 'mines' ? MINE_CHARGES : 0, cooldownUntil: 0 };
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
    description: 'Deploy a destructible local scanner pulse.',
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
