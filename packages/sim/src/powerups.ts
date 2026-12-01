/** Kill-streak rewards, usable in both FFA and TDM. */
export type PowerupId = 'missile' | 'supertank' | 'bomber';

export interface PowerupTokens {
  missile: boolean;
  supertank: boolean;
  bomber: boolean;
}

export const POWERUP_THRESHOLDS: Record<PowerupId, number> = {
  missile: 3,
  supertank: 5,
  bomber: 7,
};

export const POWERUP_LABELS: Record<PowerupId, string> = {
  missile: 'MISSILE STRIKE',
  supertank: 'SUPERTANK',
  bomber: 'BOMBER RUN',
};

export const POWERUP_KEYS: Record<PowerupId, string> = {
  missile: '1',
  supertank: '2',
  bomber: '3',
};

export function emptyPowerups(): PowerupTokens {
  return { missile: false, supertank: false, bomber: false };
}
