import { describe, expect, it } from 'vitest';
import { missileLockLabel, missileLockPulse } from './hud';

describe('persistent missile lock indicator', () => {
  it('labels single and multiple locks', () => {
    expect(missileLockLabel(1)).toBe('MISSILE LOCK');
    expect(missileLockLabel(3)).toBe('MISSILE LOCK ×3');
  });

  it('flashes continuously without turning fully off', () => {
    const samples = Array.from({ length: 120 }, (_, i) => missileLockPulse(i * 20));
    expect(Math.min(...samples)).toBeGreaterThanOrEqual(0.35);
    expect(Math.max(...samples)).toBeLessThanOrEqual(1);
    expect(Math.max(...samples) - Math.min(...samples)).toBeGreaterThan(0.6);
  });
});
