/** Approved grounded loadout abilities. Gameplay implementations arrive after
 * the menu/selection layer; shared here so player UI and AI use one list. */
export const ABILITY_IDS = ['mines', 'scanner', 'shield', 'caltrops'] as const;
export type AbilityId = (typeof ABILITY_IDS)[number];

export interface AbilitySpec {
  id: AbilityId;
  label: string;
  code: string;
  description: string;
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
