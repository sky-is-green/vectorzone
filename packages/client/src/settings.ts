/**
 * Settings (NEW-ERA A4): persisted to localStorage, applied live.
 * A small vector-styled DOM panel; the full settings page arrives in M8.
 */
import { ABILITY_IDS, MAP_IDS, PLAYABLE_ABILITY_IDS, type AbilityId, type MapId } from '@vectorzone/sim';

export type GameMode = 'ffa' | 'tdm';

export interface Settings {
  palette: number;
  bloom: number;
  crt: number;
  wireframe: boolean;
  safe: boolean;
  shake: boolean;
  fov: number;
  res: number;
  map: MapId;
  mode: GameMode;
  ability: AbilityId;
  devMode: boolean;
  director: boolean;
  directorFirstPerson: boolean;
  showUi: boolean;
  /** Start each match in third-person chase instead of the gun scope. */
  startChase: boolean;
  mouseAim: boolean;
  /** Mouse-aim sensitivity multiplier. */
  mouseSens: number;
  /** Hard mode: closest-target attention, hazard avoidance, missile defense,
   * and no deliberate aim spread. */
  hardMode: boolean;
  volMaster: number;
  volSfx: number;
}

export const DEFAULT_SETTINGS: Settings = {
  palette: 0,
  bloom: 0.9,
  crt: 0.6,
  wireframe: false,
  safe: false,
  shake: true,
  fov: 60,
  res: 1,
  map: 'classic',
  mode: 'ffa',
  ability: 'mines',
  devMode: false,
  director: false,
  directorFirstPerson: false,
  showUi: true,
  startChase: false,
  mouseAim: false,
  mouseSens: 1,
  hardMode: false,
  volMaster: 0.8,
  volSfx: 0.8,
};

const KEY = 'vectorzone-settings';

export function normaliseSettings(raw: Partial<Settings> | null): Settings {
  const s: Settings = { ...DEFAULT_SETTINGS, ...(raw ?? {}) };
  if (!ABILITY_IDS.includes(s.ability)) s.ability = DEFAULT_SETTINGS.ability;
  // Selected loadouts whose gameplay is not implemented yet fall back to a
  // playable ability instead of silently doing nothing in match.
  if (!PLAYABLE_ABILITY_IDS.includes(s.ability)) s.ability = DEFAULT_SETTINGS.ability;
  if (!MAP_IDS.includes(s.map)) s.map = DEFAULT_SETTINGS.map;
  if ((s.mode as string) === 'solo') s.mode = 'ffa';
  if (s.mode !== 'ffa' && s.mode !== 'tdm') s.mode = 'ffa';
  if (!Number.isFinite(s.mouseSens)) s.mouseSens = DEFAULT_SETTINGS.mouseSens;
  s.mouseSens = Math.max(0.4, Math.min(2, s.mouseSens));
  if (typeof s.startChase !== 'boolean') s.startChase = DEFAULT_SETTINGS.startChase;
  if (typeof s.hardMode !== 'boolean') {
    s.hardMode = (raw as { accurateAi?: unknown } | null)?.accurateAi === true;
  }
  return s;
}

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return normaliseSettings(JSON.parse(raw) as Partial<Settings>);
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(s: Settings): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* private mode etc. — settings just won't persist */
  }
}

export function buildPanel(
  s: Settings,
  paletteLabels: string[],
  onChange: (s: Settings) => void,
  showDirector = false,
): HTMLElement {
  const el = document.createElement('div');
  el.id = 'panel';
  const commit = () => {
    saveSettings(s);
    onChange(s);
  };
  const row = (label: string, control: HTMLElement) => {
    const r = document.createElement('label');
    r.className = 'row';
    const span = document.createElement('span');
    span.textContent = label;
    r.append(span, control);
    el.append(r);
  };

  const pal = document.createElement('button');
  const palText = () => {
    pal.textContent = paletteLabels[s.palette % paletteLabels.length];
  };
  palText();
  pal.onclick = () => {
    s.palette = (s.palette + 1) % paletteLabels.length;
    palText();
    commit();
  };
  row('phosphor', pal);

  const wire = document.createElement('input');
  wire.type = 'checkbox';
  wire.checked = s.wireframe;
  wire.onchange = () => {
    s.wireframe = wire.checked;
    commit();
  };
  row('wireframe', wire);

  const safe = document.createElement('input');
  safe.type = 'checkbox';
  safe.checked = s.safe;
  safe.onchange = () => {
    s.safe = safe.checked;
    commit();
  };
  row('safe mode', safe);

  const bloom = document.createElement('input');
  bloom.type = 'range';
  bloom.min = '0';
  bloom.max = '2';
  bloom.step = '0.1';
  bloom.value = String(s.bloom);
  bloom.oninput = () => {
    s.bloom = Number(bloom.value);
    commit();
  };
  row('bloom', bloom);

  const crt = document.createElement('input');
  crt.type = 'range';
  crt.min = '0';
  crt.max = '1';
  crt.step = '0.1';
  crt.value = String(s.crt);
  crt.oninput = () => {
    s.crt = Number(crt.value);
    commit();
  };
  row('crt', crt);

  const shake = document.createElement('input');
  shake.type = 'checkbox';
  shake.checked = s.shake;
  shake.onchange = () => {
    s.shake = shake.checked;
    commit();
  };
  row('shake', shake);

  const fov = document.createElement('input');
  fov.type = 'range';
  fov.min = '50';
  fov.max = '90';
  fov.step = '5';
  fov.value = String(s.fov);
  fov.oninput = () => {
    s.fov = Number(fov.value);
    commit();
  };
  row('fov', fov);

  const res = document.createElement('input');
  res.type = 'range';
  res.min = '0.5';
  res.max = '1';
  res.step = '0.25';
  res.value = String(s.res);
  res.oninput = () => {
    s.res = Number(res.value);
    commit();
  };
  row('res', res);

  const fullscreen = document.createElement('button');
  fullscreen.type = 'button';
  fullscreen.id = 'setting-fullscreen';
  const syncFullscreen = (): void => {
    fullscreen.textContent = document.fullscreenElement ? 'EXIT' : 'ENTER';
  };
  if (typeof document.documentElement.requestFullscreen !== 'function') {
    fullscreen.textContent = 'N/A';
    fullscreen.disabled = true;
  } else {
    fullscreen.onclick = () => {
      if (document.fullscreenElement) {
        void document.exitFullscreen?.();
        return;
      }
      void document.documentElement.requestFullscreen?.({ navigationUI: 'hide' })
        .catch(() => { /* unsupported */ });
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    syncFullscreen();
  }
  row('fullscreen', fullscreen);

  const dev = document.createElement('input');
  dev.type = 'checkbox';
  dev.checked = s.devMode;
  dev.onchange = () => {
    s.devMode = dev.checked;
    commit();
  };
  row('dev mode', dev);

  if (showDirector) {
    const director = document.createElement('input');
    director.type = 'checkbox';
    director.id = 'setting-director';
    director.checked = s.director;
    director.onchange = () => {
      s.director = director.checked;
      commit();
    };
    row('director cam', director);

    const firstPerson = document.createElement('input');
    firstPerson.type = 'checkbox';
    firstPerson.id = 'setting-director-first';
    firstPerson.checked = s.directorFirstPerson;
    firstPerson.onchange = () => {
      s.directorFirstPerson = firstPerson.checked;
      commit();
    };
    row('director 1P', firstPerson);
  }

  const ui = document.createElement('input');
  ui.type = 'checkbox';
  ui.id = 'setting-ui';
  ui.checked = s.showUi;
  ui.onchange = () => {
    s.showUi = ui.checked;
    commit();
  };
  row('ui', ui);

  const mouseAim = document.createElement('input');
  mouseAim.type = 'checkbox';
  mouseAim.id = 'setting-mouse-aim';
  mouseAim.checked = s.mouseAim;
  const sens = document.createElement('input');
  sens.type = 'range';
  sens.min = '0.4';
  sens.max = '2';
  sens.step = '0.1';
  sens.value = String(s.mouseSens);
  sens.disabled = !s.mouseAim;
  sens.oninput = () => {
    s.mouseSens = Number(sens.value);
    commit();
  };
  mouseAim.onchange = () => {
    s.mouseAim = mouseAim.checked;
    sens.disabled = !s.mouseAim;
    commit();
  };
  row('mouse aim (slower)', mouseAim);
  row('mouse sens', sens);

  const startChase = document.createElement('input');
  startChase.type = 'checkbox';
  startChase.id = 'setting-start-chase';
  startChase.checked = s.startChase;
  startChase.onchange = () => {
    s.startChase = startChase.checked;
    commit();
  };
  row('start in chase', startChase);

  const hardMode = document.createElement('input');
  hardMode.type = 'checkbox';
  hardMode.id = 'setting-hard-mode';
  hardMode.checked = s.hardMode;
  hardMode.onchange = () => {
    s.hardMode = hardMode.checked;
    commit();
  };
  row('hard mode', hardMode);

  const vm = document.createElement('input');
  vm.type = 'range';
  vm.min = '0';
  vm.max = '1';
  vm.step = '0.1';
  vm.value = String(s.volMaster);
  vm.oninput = () => {
    s.volMaster = Number(vm.value);
    commit();
  };
  row('vol', vm);

  const vs = document.createElement('input');
  vs.type = 'range';
  vs.min = '0';
  vs.max = '1';
  vs.step = '0.1';
  vs.value = String(s.volSfx);
  vs.oninput = () => {
    s.volSfx = Number(vs.value);
    commit();
  };
  row('sfx', vs);

  return el;
}