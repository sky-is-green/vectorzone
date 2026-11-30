import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, normaliseSettings } from './settings';

describe('settings migration', () => {
  it('defaults new loadout/dev fields for old stored settings', () => {
    const s = normaliseSettings({ palette: 2, map: 'ruins' });
    expect(s.palette).toBe(2);
    expect(s.map).toBe('ruins');
    expect(s.mode).toBe('ffa');
    expect(s.ability).toBe('mines');
    expect(s.devMode).toBe(false);
  });

  it('migrates legacy solo mode to ffa', () => {
    const s = normaliseSettings({ mode: 'solo' as never });
    expect(s.mode).toBe('ffa');
  });

  it('rejects unknown ability and mode values', () => {
    const s = normaliseSettings({ ability: 'nope' as never, mode: 'ctf' as never });
    expect(s.ability).toBe(DEFAULT_SETTINGS.ability);
    expect(s.mode).toBe('ffa');
  });

  it('falls back to a playable ability when stored choice is not implemented', () => {
    const s = normaliseSettings({ ability: 'shield' as never });
    expect(s.ability).toBe('mines');
  });

  it('keeps implemented caltrops and scanner loadouts', () => {
    expect(normaliseSettings({ ability: 'caltrops' }).ability).toBe('caltrops');
    expect(normaliseSettings({ ability: 'scanner' }).ability).toBe('scanner');
  });
});
