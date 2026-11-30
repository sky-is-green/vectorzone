import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, normaliseSettings } from './settings';

describe('settings migration', () => {
  it('defaults new loadout/dev fields for old stored settings', () => {
    const s = normaliseSettings({ palette: 2, map: 'ruins' });
    expect(s.palette).toBe(2);
    expect(s.map).toBe('ruins');
    expect(s.mode).toBe('solo');
    expect(s.ability).toBe('mines');
    expect(s.devMode).toBe(false);
  });

  it('rejects unknown ability and mode values', () => {
    const s = normaliseSettings({ ability: 'nope' as never, mode: 'ctf' as never });
    expect(s.ability).toBe(DEFAULT_SETTINGS.ability);
    expect(s.mode).toBe('solo');
  });
});
