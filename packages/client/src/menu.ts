import { MAPS, MAP_IDS, encodeRules } from '@vectorzone/sim';
import { keyLabel, type Settings } from './settings';
import { createMatchSetup, type MatchSetupState, type SetupMode } from './matchSetup';

type Intent = 'solo' | 'host' | 'join';

function nameField(value: string): { label: HTMLLabelElement; input: HTMLInputElement } {
  const label = document.createElement('label');
  const span = document.createElement('span');
  span.textContent = 'NAME';
  const input = document.createElement('input');
  input.type = 'text';
  input.maxLength = 24;
  input.value = value;
  input.placeholder = 'PILOT';
  input.spellcheck = false;
  label.append(span, input);
  return { label, input };
}

function turnFields(): { box: HTMLDetailsElement; params: (url: URL) => void } {
  let savedTurn = '';
  let savedTurnUser = '';
  let savedTurnPass = '';
  try {
    savedTurn = localStorage.getItem('vectorzone-turn') || '';
    savedTurnUser = localStorage.getItem('vectorzone-turn-user') || '';
    savedTurnPass = localStorage.getItem('vectorzone-turn-pass') || '';
  } catch {
    /* private mode */
  }
  const box = document.createElement('details');
  box.className = 'mp-turn';
  const summary = document.createElement('summary');
  summary.textContent = 'TURN / RELAY (OPTIONAL)';
  const row = document.createElement('div');
  row.className = 'mp-row';
  row.style.gridTemplateColumns = '1.4fr 0.8fr 0.8fr';
  const add = (text: string, value: string, placeholder: string, target: HTMLElement): HTMLInputElement => {
    const label = document.createElement('label');
    const span = document.createElement('span');
    span.textContent = text;
    const input = document.createElement('input');
    input.type = text === 'PASS' ? 'password' : 'text';
    input.value = value;
    input.placeholder = placeholder;
    input.spellcheck = false;
    label.append(span, input);
    target.append(label);
    return input;
  };
  const urlInput = add('TURN URL', savedTurn, 'turns:turn.example.com:5349?transport=tcp', row);
  const userInput = add('USER', savedTurnUser, 'vz', row);
  const passInput = add('PASS', savedTurnPass, 'secret', row);
  const note = document.createElement('p');
  note.className = 'mp-note';
  note.textContent = 'Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.';
  box.append(summary, row, note);
  return {
    box,
    params: (url: URL) => {
      const turn = urlInput.value.trim();
      const user = userInput.value.trim();
      const pass = passInput.value;
      if (!turn || !user || !pass) return;
      url.searchParams.set('turn', turn);
      url.searchParams.set('turnUser', user);
      url.searchParams.set('turnPass', pass);
      try {
        localStorage.setItem('vectorzone-turn', turn);
        localStorage.setItem('vectorzone-turn-user', user);
        localStorage.setItem('vectorzone-turn-pass', pass);
      } catch {
        /* private mode */
      }
    },
  };
}

function saveName(name: string): string {
  const clean = name.trim().slice(0, 24) || 'PILOT';
  try {
    localStorage.setItem('vectorzone-mp-name', clean);
  } catch {
    /* private mode */
  }
  return clean;
}

export function createStartMenu(
  settings: Settings,
  onChange: (s: Settings) => void,
  onStart: () => void,
  onOptions: () => void,
): HTMLElement {
  const root = document.createElement('div');
  root.id = 'start-menu';
  const panel = document.createElement('div');
  panel.className = 'menu-panel';
  root.append(panel);

  let intent: Intent = 'solo';
  let capacity = 2;
  let screen: 'lobby' | 'setup' = 'lobby';
  let savedName = 'PILOT';
  try {
    savedName = localStorage.getItem('vectorzone-mp-name') || savedName;
  } catch {
    /* private mode */
  }
  let playerName = savedName;

  const syncSettings = (): void => onChange(settings);

  const buildLobby = (): HTMLElement => {
    const wrap = document.createElement('div');
    const title = document.createElement('h1');
    title.textContent = 'VECTORZONE';
    const sub = document.createElement('p');
    sub.className = 'menu-sub';
    sub.textContent = 'V1.0 · SOLO, HOST, OR JOIN';
    wrap.append(title, sub);

    const intents = document.createElement('div');
    intents.className = 'mode-row intent-row';
    const intentButtons = new Map<Intent, HTMLButtonElement>();
    for (const [id, label] of [['solo', 'SOLO'], ['host', 'HOST'], ['join', 'JOIN']] as [Intent, string][]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'mode-card';
      b.textContent = label;
      b.onclick = () => {
        intent = id;
        screen = 'lobby';
        render();
      };
      intentButtons.set(id, b);
      intents.append(b);
    }
    wrap.append(intents);

    if (intent === 'join') {
      const joinBlock = document.createElement('div');
      joinBlock.className = 'join-block';
      const codeLabel = document.createElement('label');
      const codeSpan = document.createElement('span');
      codeSpan.textContent = 'JOIN CODE';
      const code = document.createElement('input');
      code.type = 'text';
      code.maxLength = 8;
      code.placeholder = 'ABCDE';
      code.spellcheck = false;
      codeLabel.append(codeSpan, code);
      const name = nameField(playerName);
      joinBlock.append(codeLabel, name.label);

      const turn = turnFields();
      const join = document.createElement('button');
      join.type = 'button';
      join.className = 'primary wide';
      join.textContent = 'JOIN ONLINE';
      join.onclick = () => {
        const clean = code.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
        if (clean.length < 4) {
          code.focus();
          return;
        }
        playerName = saveName(name.input.value);
        const url = new URL(window.location.href);
        url.search = '';
        url.searchParams.set('webrtc', 'join');
        url.searchParams.set('code', clean);
        url.searchParams.set('name', playerName);
        url.searchParams.set('players', String(capacity));
        url.searchParams.set('mode', settings.mode);
        url.searchParams.set('map', settings.map);
        url.searchParams.set('ability', settings.ability);
        url.searchParams.set('rules', encodeRules(settings.rules));
        turn.params(url);
        window.location.assign(url.toString());
      };
      joinBlock.append(join, turn.box);
      wrap.append(joinBlock);
    } else {
      const modes = document.createElement('div');
      modes.className = 'mode-row';
      const modeButtons = new Map<SetupMode, HTMLButtonElement>();
      for (const [id, label] of [
        ['ffa', 'FFA'], ['tdm', 'TDM'], ['coop', 'CO-OP SURVIVAL'],
      ] as [SetupMode, string][]) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mode-card';
        b.textContent = label;
        b.onclick = () => {
          settings.mode = id;
          if (id === 'coop' && settings.rules.lives === 3) settings.rules.lives = 5;
          if (id === 'coop' && settings.rules.objective !== 'standard') {
            settings.rules.objective = 'standard';
          }
          if (id !== 'tdm' && settings.rules.objective === 'capture') {
            settings.rules.objective = 'standard';
          }
          syncSettings();
          render();
        };
        modeButtons.set(id, b);
        modes.append(b);
      }
      for (const [id, b] of modeButtons) b.classList.toggle('active', settings.mode === id);
      wrap.append(modes);

      const maps = document.createElement('div');
      maps.className = 'mode-row map-row';
      for (const id of MAP_IDS) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mode-card';
        b.textContent = MAPS[id].label;
        b.classList.toggle('active', settings.map === id);
        b.onclick = () => {
          settings.map = id;
          syncSettings();
          render();
        };
        maps.append(b);
      }
      wrap.append(maps);

      const next = document.createElement('button');
      next.type = 'button';
      next.className = 'primary wide';
      next.textContent = 'NEXT: MATCH SETUP';
      next.onclick = () => {
        screen = 'setup';
        render();
      };
      wrap.append(next);
    }

    const hint = document.createElement('p');
    hint.className = 'menu-hint';
    hint.textContent = `${keyLabel(settings.bindings.forward)}${keyLabel(settings.bindings.left)}${keyLabel(settings.bindings.back)}${keyLabel(settings.bindings.right)} DRIVE · ${keyLabel(settings.bindings.pitchUp)}${keyLabel(settings.bindings.pitchDown)}${keyLabel(settings.bindings.turretLeft)}${keyLabel(settings.bindings.turretRight)} AIM · ${keyLabel(settings.bindings.fire)} FIRE · ${keyLabel(settings.bindings.deploy)} DEPLOY`;
    wrap.append(hint);

    const footer = document.createElement('div');
    footer.className = 'menu-footer';
    const meta = document.createElement('span');
    meta.textContent = intent === 'join'
      ? 'ONLINE MULTIPLAYER · WEBRTC'
      : `MODE: ${settings.mode === 'coop' ? 'CO-OP SURVIVAL' : settings.mode.toUpperCase()} · MAP: ${MAPS[settings.map].label}`;
    const options = document.createElement('button');
    options.type = 'button';
    options.textContent = 'OPTIONS';
    options.onclick = onOptions;
    footer.append(meta, options);
    wrap.append(footer);
    return wrap;
  };

  const buildSetup = (): HTMLElement => {
    const state: MatchSetupState = {
      mode: settings.mode,
      map: settings.map,
      ability: settings.ability,
      rules: { ...settings.rules },
      capacity,
      name: playerName,
    };
    const turn = intent === 'host' ? turnFields() : null;
    return createMatchSetup(state, {
      host: intent === 'host',
      launchLabel: intent === 'host' ? 'CREATE LOBBY' : 'START MATCH',
      onBack: () => {
        screen = 'lobby';
        render();
      },
      onOptions,
      extra: turn?.box,
      onChange: () => {
        settings.mode = state.mode;
        settings.map = state.map;
        settings.ability = state.ability;
        settings.rules = state.rules;
        capacity = state.capacity;
        playerName = state.name;
        syncSettings();
      },
      onLaunch: () => {
        settings.mode = state.mode;
        settings.map = state.map;
        settings.ability = state.ability;
        settings.rules = state.rules;
        capacity = state.capacity;
        playerName = state.name;
        syncSettings();
        if (intent === 'solo') {
          onStart();
          return;
        }
        const name = saveName(state.name);
        const url = new URL(window.location.href);
        url.search = '';
        url.searchParams.set('webrtc', 'host');
        const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let code = '';
        for (let i = 0; i < 5; i++) code += alphabet[Math.floor(Math.random() * alphabet.length)];
        url.searchParams.set('code', code);
        url.searchParams.set('name', name);
        url.searchParams.set('players', String(state.capacity));
        url.searchParams.set('mode', state.mode);
        url.searchParams.set('map', state.map);
        url.searchParams.set('ability', state.ability);
        url.searchParams.set('rules', encodeRules(state.rules));
        turn?.params(url);
        window.location.assign(url.toString());
      },
    });
  };

  function render(): void {
    panel.replaceChildren();
    if (screen === 'setup' && intent !== 'join') {
      panel.append(buildSetup());
    } else {
      panel.append(buildLobby());
    }
  }

  // Keep the selected intent styling in sync after a re-render.
  const observer = new MutationObserver(() => {
    const buttons = panel.querySelectorAll<HTMLButtonElement>('.intent-row .mode-card');
    const ids: Intent[] = ['solo', 'host', 'join'];
    buttons.forEach((b, i) => b.classList.toggle('active', ids[i] === intent));
  });
  observer.observe(panel, { childList: true, subtree: true });

  render();
  return root;
}
