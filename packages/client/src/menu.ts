import { ABILITIES, MAP_IDS, MAPS, PLAYABLE_ABILITY_IDS, type AbilityId } from '@vectorzone/sim';
import { keyLabel, type Settings } from './settings';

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

  const title = document.createElement('h1');
  title.textContent = 'VECTORZONE';
  const sub = document.createElement('p');
  sub.className = 'menu-sub';
  sub.textContent = 'V1.0 · SELECT MODE, MAP AND LOADOUT';
  panel.append(title, sub);

  const modes = document.createElement('div');
  modes.className = 'mode-row';
  const ffa = document.createElement('button');
  ffa.type = 'button';
  ffa.className = 'mode-card';
  ffa.textContent = 'FFA';
  const tdm = document.createElement('button');
  tdm.type = 'button';
  tdm.className = 'mode-card';
  tdm.textContent = 'TDM';
  const coop = document.createElement('button');
  coop.type = 'button';
  coop.className = 'mode-card';
  coop.textContent = 'CO-OP SURVIVAL';
  const syncModes = () => {
    ffa.classList.toggle('active', settings.mode === 'ffa');
    tdm.classList.toggle('active', settings.mode === 'tdm');
    coop.classList.toggle('active', settings.mode === 'coop');
  };
  ffa.onclick = () => {
    if (settings.mode === 'ffa') return;
    settings.mode = 'ffa';
    onChange(settings);
    syncModes();
  };
  tdm.onclick = () => {
    if (settings.mode === 'tdm') return;
    settings.mode = 'tdm';
    onChange(settings);
    syncModes();
  };
  coop.onclick = () => {
    if (settings.mode === 'coop') return;
    settings.mode = 'coop';
    onChange(settings);
    syncModes();
  };
  syncModes();
  modes.append(ffa, tdm, coop);
  panel.append(modes);

  const maps = document.createElement('div');
  maps.className = 'mode-row map-row';
  const mapButtons = new Map<string, HTMLButtonElement>();
  const syncMaps = () => {
    for (const [id, el] of mapButtons) el.classList.toggle('active', settings.map === id);
  };
  for (const id of MAP_IDS) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'mode-card';
    card.textContent = MAPS[id].label;
    card.onclick = () => {
      if (settings.map === id) return;
      settings.map = id;
      onChange(settings);
      syncMaps();
    };
    mapButtons.set(id, card);
    maps.append(card);
  }
  syncMaps();
  panel.append(maps);

  const grid = document.createElement('div');
  grid.className = 'ability-grid';
  const cards = new Map<AbilityId, HTMLButtonElement>();
  for (const a of ABILITIES) {
    const playable = PLAYABLE_ABILITY_IDS.includes(a.id);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'ability-card';
    card.disabled = !playable;
    const code = document.createElement('strong');
    code.textContent = playable ? a.code : `${a.code}·LOCK`;
    const label = document.createElement('span');
    label.textContent = a.label;
    const desc = document.createElement('small');
    desc.textContent = playable ? a.description : `${a.description} Coming soon.`;
    card.append(code, label, desc);
    card.onclick = () => {
      if (!playable) return;
      settings.ability = a.id;
      onChange(settings);
      for (const [id, el] of cards) el.classList.toggle('selected', id === a.id);
    };
    cards.set(a.id, card);
    grid.append(card);
  }
  panel.append(grid);

  const online = document.createElement('div');
  online.className = 'mp-block';
  const onlineHead = document.createElement('div');
  onlineHead.className = 'mp-head';
  onlineHead.textContent = 'ONLINE MULTIPLAYER · WEBRTC';
  const onlineRow = document.createElement('div');
  onlineRow.className = 'mp-row';
  onlineRow.style.gridTemplateColumns = '1fr 1fr 0.7fr';

  const field = (labelText: string, value: string, placeholder: string, target = onlineRow) => {
    const label = document.createElement('label');
    const span = document.createElement('span');
    span.textContent = labelText;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = value;
    input.placeholder = placeholder;
    input.spellcheck = false;
    label.append(span, input);
    target.append(label);
    return input;
  };

  let savedName = 'PILOT';
  try {
    savedName = localStorage.getItem('vectorzone-mp-name') || savedName;
  } catch {
    /* private mode */
  }

  const onlineCodeInput = field('JOIN CODE', '', 'ABCDE');
  onlineCodeInput.maxLength = 8;
  const nameInput = field('NAME', savedName, 'PILOT');
  const playersLabel = document.createElement('label');
  const playersSpan = document.createElement('span');
  playersSpan.textContent = 'PLAYERS';
  const playersSelect = document.createElement('select');
  for (let n = 2; n <= 8; n++) {
    const option = document.createElement('option');
    option.value = String(n);
    option.textContent = String(n);
    playersSelect.append(option);
  }
  playersSelect.value = '2';
  playersLabel.append(playersSpan, playersSelect);
  onlineRow.append(playersLabel);

  const settingsRow = document.createElement('div');
  settingsRow.className = 'mp-row';
  settingsRow.style.gridTemplateColumns = '0.8fr 1.1fr 1.1fr';
  const selectField = (labelText: string, values: [string, string][], value: string) => {
    const label = document.createElement('label');
    const span = document.createElement('span');
    span.textContent = labelText;
    const select = document.createElement('select');
    for (const [v, text] of values) {
      const option = document.createElement('option');
      option.value = v;
      option.textContent = text;
      select.append(option);
    }
    select.value = value;
    label.append(span, select);
    settingsRow.append(label);
    return select;
  };
  const modeSelect = selectField('MODE', [['ffa', 'FFA'], ['tdm', 'TDM'], ['coop', 'CO-OP SURVIVAL']], 'ffa');
  const mapSelect = selectField('MAP', [['battleground', 'BATTLEGROUND'], ['classic', 'FOREST'], ['maze', 'MAZE']], 'battleground');
  const abilitySelect = selectField(
    'ABILITY',
    [['mines', 'MINES'], ['caltrops', 'CALTROPS'], ['scanner', 'SCANNER'], ['shield', 'SHIELD']],
    'mines',
  );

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

  const turnBox = document.createElement('details');
  turnBox.className = 'mp-turn';
  const turnSummary = document.createElement('summary');
  turnSummary.textContent = 'TURN / RELAY (OPTIONAL)';
  const turnRow = document.createElement('div');
  turnRow.className = 'mp-row';
  turnRow.style.gridTemplateColumns = '1.4fr 0.8fr 0.8fr';
  const turnUrlInput = field('TURN URL', savedTurn, 'turns:turn.example.com:5349?transport=tcp', turnRow);
  const turnUserInput = field('USER', savedTurnUser, 'vz', turnRow);
  const turnPassInput = field('PASS', savedTurnPass, 'secret', turnRow);
  const turnNote = document.createElement('p');
  turnNote.className = 'mp-note';
  turnNote.textContent = 'Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.';
  turnBox.append(turnSummary, turnRow, turnNote);

  const onlineActions = document.createElement('div');
  onlineActions.className = 'mp-actions';
  const onlineHost = document.createElement('button');
  onlineHost.type = 'button';
  onlineHost.className = 'mp-join';
  onlineHost.textContent = 'HOST ONLINE';
  const onlineJoin = document.createElement('button');
  onlineJoin.type = 'button';
  onlineJoin.className = 'mp-join';
  onlineJoin.textContent = 'JOIN ONLINE';
  const onlineName = () => nameInput.value.trim().slice(0, 24) || 'PILOT';
  const onlineUrl = (mode: 'host' | 'join', code: string): string => {
    const name = onlineName();
    try {
      localStorage.setItem('vectorzone-mp-name', name);
    } catch {
      /* private mode */
    }
    const url = new URL(window.location.href);
    url.search = '';
    url.searchParams.set('webrtc', mode);
    url.searchParams.set('code', code);
    url.searchParams.set('name', name);
    url.searchParams.set('players', playersSelect.value);
    url.searchParams.set('mode', modeSelect.value);
    url.searchParams.set('map', mapSelect.value);
    url.searchParams.set('ability', abilitySelect.value);
    const turn = turnUrlInput.value.trim();
    const turnUser = turnUserInput.value.trim();
    const turnPass = turnPassInput.value;
    if (turn && turnUser && turnPass) {
      url.searchParams.set('turn', turn);
      url.searchParams.set('turnUser', turnUser);
      url.searchParams.set('turnPass', turnPass);
      try {
        localStorage.setItem('vectorzone-turn', turn);
        localStorage.setItem('vectorzone-turn-user', turnUser);
        localStorage.setItem('vectorzone-turn-pass', turnPass);
      } catch {
        /* private mode */
      }
    }
    return url.toString();
  };
  onlineHost.onclick = () => {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 5; i++) code += alphabet[Math.floor(Math.random() * alphabet.length)];
    window.location.assign(onlineUrl('host', code));
  };
  onlineJoin.onclick = () => {
    const code = onlineCodeInput.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    if (code.length < 4) {
      onlineCodeInput.focus();
      return;
    }
    window.location.assign(onlineUrl('join', code));
  };
  onlineActions.append(onlineHost, onlineJoin);
  const onlineNote = document.createElement('p');
  onlineNote.className = 'mp-note';
  onlineNote.textContent = 'Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.';
  online.append(onlineHead, onlineRow, settingsRow, onlineActions, onlineNote, turnBox);
  panel.append(online);

  const hint = document.createElement('p');
  hint.className = 'menu-hint';
  hint.textContent = `${keyLabel(settings.bindings.forward)}${keyLabel(settings.bindings.left)}${keyLabel(settings.bindings.back)}${keyLabel(settings.bindings.right)} DRIVE · ${keyLabel(settings.bindings.pitchUp)}${keyLabel(settings.bindings.pitchDown)}${keyLabel(settings.bindings.turretLeft)}${keyLabel(settings.bindings.turretRight)} AIM · ${keyLabel(settings.bindings.fire)} FIRE · ${keyLabel(settings.bindings.deploy)} DEPLOY`;
  panel.append(hint);

  const footer = document.createElement('div');
  footer.className = 'menu-footer';
  const meta = document.createElement('span');
  meta.textContent = `MODE: ${settings.mode === 'coop' ? 'CO-OP SURVIVAL' : settings.mode.toUpperCase()} · MAP: ${MAPS[settings.map].label}`;
  const start = document.createElement('button');
  start.type = 'button';
  start.id = 'start-match';
  start.textContent = 'START MATCH';
  start.onclick = onStart;
  const options = document.createElement('button');
  options.type = 'button';
  options.id = 'menu-options';
  options.textContent = 'OPTIONS';
  options.onclick = onOptions;
  const actions = document.createElement('div');
  actions.className = 'menu-actions';
  actions.append(options, start);
  footer.append(meta, actions);
  panel.append(footer);

  for (const [id, el] of cards) el.classList.toggle('selected', id === settings.ability);
  return root;
}
