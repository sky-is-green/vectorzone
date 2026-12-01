/** Kill-streak rewards, usable in both FFA and TDM. */
export type PowerupId = 'missile' | 'supertank' | 'bomber' | 'artillery';

export interface PowerupTokens {
  missile: boolean;
  supertank: boolean;
  bomber: boolean;
  artillery: boolean;
}

export const POWERUP_THRESHOLDS: Record<PowerupId, number> = {
  missile: 3,
  supertank: 5,
  bomber: 7,
  artillery: 9,
};

export const POWERUP_LABELS: Record<PowerupId, string> = {
  missile: 'MISSILE STRIKE',
  supertank: 'SUPERTANK',
  bomber: 'BOMBER RUN',
  artillery: 'ARTILLERY BOMBARD',
};

export const POWERUP_KEYS: Record<PowerupId, string> = {
  missile: '1',
  supertank: '2',
  bomber: '3',
  artillery: '4',
};

export function emptyPowerups(): PowerupTokens {
  return { missile: false, supertank: false, bomber: false, artillery: false };
}
