import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, normaliseSettings } from './settings';

describe('settings migration', () => {
  it('defaults new loadout/dev fields for old stored settings', () => {
    const s = normaliseSettings({ palette: 2, map: 'battleground' });
    expect(s.palette).toBe(2);
    expect(s.map).toBe('battleground');
    expect(s.mode).toBe('ffa');
    expect(s.ability).toBe('mines');
    expect(s.devMode).toBe(false);
    expect(s.director).toBe(false);
    expect(s.directorFirstPerson).toBe(false);
    expect(s.showUi).toBe(true);
    expect(s.mouseAim).toBe(false);
  });

  it('migrates legacy solo mode to ffa', () => {
    const s = normaliseSettings({ mode: 'solo' as never });
    expect(s.mode).toBe('ffa');
  });

  it('rejects unknown ability, mode, and map values', () => {
    const s = normaliseSettings({ ability: 'nope' as never, mode: 'ctf' as never, map: 'ruins' as never });
    expect(s.ability).toBe(DEFAULT_SETTINGS.ability);
    expect(s.mode).toBe('ffa');
    expect(s.map).toBe(DEFAULT_SETTINGS.map);
  });

  it('keeps every implemented loadout', () => {
    expect(normaliseSettings({ ability: 'caltrops' }).ability).toBe('caltrops');
    expect(normaliseSettings({ ability: 'scanner' }).ability).toBe('scanner');
    expect(normaliseSettings({ ability: 'shield' }).ability).toBe('shield');
  });

  it('keeps TDM mode', () => {
    expect(normaliseSettings({ mode: 'tdm' }).mode).toBe('tdm');
  });

  it('migrates missing bindings and keeps custom keys', () => {
    const old = normaliseSettings({ palette: 1 });
    expect(old.bindings.forward).toBe('KeyW');
    expect(old.bindings.fire).toBe('Space');
    expect(old.rules).toEqual(DEFAULT_SETTINGS.rules);
    const custom = normaliseSettings({
      bindings: { forward: 'KeyI', fire: 'Enter' } as never,
    });
    expect(custom.bindings.forward).toBe('KeyI');
    expect(custom.bindings.fire).toBe('Enter');
    expect(custom.bindings.deploy).toBe(DEFAULT_SETTINGS.bindings.deploy);
  });
});
