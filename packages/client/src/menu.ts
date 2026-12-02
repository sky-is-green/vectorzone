import { ABILITIES, MAP_IDS, MAPS, PLAYABLE_ABILITY_IDS, type AbilityId } from '@vectorzone/sim';
import type { Settings } from './settings';

export function createStartMenu(
  settings: Settings,
  onChange: (s: Settings) => void,
  onStart: () => void,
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
  const syncModes = () => {
    ffa.classList.toggle('active', settings.mode === 'ffa');
    tdm.classList.toggle('active', settings.mode === 'tdm');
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
  syncModes();
  modes.append(ffa, tdm);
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
  onlineHead.textContent = 'ONLINE FFA · WEBRTC · 2 PLAYERS';
  const onlineCodeRow = document.createElement('div');
  onlineCodeRow.className = 'mp-link-row';
  const onlineCodeLabel = document.createElement('label');
  const onlineCodeSpan = document.createElement('span');
  onlineCodeSpan.textContent = 'JOIN CODE';
  const onlineCodeInput = document.createElement('input');
  onlineCodeInput.type = 'text';
  onlineCodeInput.placeholder = 'ABCDE';
  onlineCodeInput.spellcheck = false;
  onlineCodeInput.maxLength = 8;
  onlineCodeLabel.append(onlineCodeSpan, onlineCodeInput);
  onlineCodeRow.append(onlineCodeLabel);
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
    const url = new URL(window.location.href);
    url.search = '';
    url.searchParams.set('webrtc', mode);
    url.searchParams.set('code', code);
    url.searchParams.set('name', onlineName());
    url.searchParams.set('players', '2');
    url.searchParams.set('map', 'battleground');
    url.searchParams.set('ability', 'mines');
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
  online.append(onlineHead, onlineCodeRow, onlineActions, onlineNote);
  panel.append(online);

  const mp = document.createElement('div');
  mp.className = 'mp-block';
  const mpHead = document.createElement('div');
  mpHead.className = 'mp-head';
  mpHead.textContent = 'LAN / SELF-HOST FFA · 2 PLAYERS';
  const mpRow = document.createElement('div');
  mpRow.className = 'mp-row';

  const field = (labelText: string, value: string, placeholder: string) => {
    const label = document.createElement('label');
    const span = document.createElement('span');
    span.textContent = labelText;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = value;
    input.placeholder = placeholder;
    input.spellcheck = false;
    label.append(span, input);
    mpRow.append(label);
    return input;
  };

  const defaultServer = location.port === '8788'
    ? `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}`
    : 'ws://localhost:8788';
  let savedName = 'PILOT';
  let savedServer = defaultServer;
  let savedRoom = 'LOBBY';
  try {
    savedName = localStorage.getItem('vectorzone-mp-name') || savedName;
    savedServer = localStorage.getItem('vectorzone-mp-server') || savedServer;
    savedRoom = localStorage.getItem('vectorzone-mp-room') || savedRoom;
  } catch {
    /* private mode */
  }
  // When the game itself served this page, the LAN address is the server.
  if (location.port === '8788') savedServer = defaultServer;

  const linkRow = document.createElement('div');
  linkRow.className = 'mp-link-row';
  const linkLabel = document.createElement('label');
  const linkSpan = document.createElement('span');
  linkSpan.textContent = 'JOIN LINK / CODE';
  const linkInput = document.createElement('input');
  linkInput.type = 'text';
  linkInput.placeholder = 'http://192.168.1.2:8788/j/LOBBY';
  linkInput.spellcheck = false;
  linkLabel.append(linkSpan, linkInput);
  linkRow.append(linkLabel);

  const serverInput = field('SERVER', savedServer, 'ws://localhost:8788');
  const roomInput = field('ROOM', savedRoom, 'LOBBY');
  const nameInput = field('NAME', savedName, 'PILOT');

  const actions = document.createElement('div');
  actions.className = 'mp-actions';

  const host = document.createElement('button');
  host.type = 'button';
  host.className = 'mp-join';
  host.textContent = 'HOST FFA';
  host.onclick = () => {
    const base = location.port === '8788' ? location.origin : 'http://localhost:8788';
    window.location.assign(`${base}/host`);
  };

  const join = document.createElement('button');
  join.type = 'button';
  join.className = 'mp-join';
  join.textContent = 'JOIN FFA';
  join.onclick = () => {
    const pasted = linkInput.value.trim();
    if (/^https?:\/\//i.test(pasted)) {
      window.location.assign(pasted);
      return;
    }
    let server = (/^wss?:\/\//i.test(pasted) ? pasted : serverInput.value.trim()) || defaultServer;
    if (server.startsWith('https://')) server = server.replace('https://', 'wss://');
    else if (server.startsWith('http://')) server = server.replace('http://', 'ws://');
    else if (!/^wss?:\/\//.test(server)) server = `ws://${server}`;
    const room = (roomInput.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12)) || 'LOBBY';
    const name = nameInput.value.trim().slice(0, 24) || 'PILOT';
    try {
      localStorage.setItem('vectorzone-mp-server', server);
      localStorage.setItem('vectorzone-mp-room', room);
      localStorage.setItem('vectorzone-mp-name', name);
    } catch {
      /* private mode */
    }
    const url = new URL(window.location.href);
    url.search = '';
    url.searchParams.set('mp', server);
    url.searchParams.set('room', room);
    url.searchParams.set('players', '2');
    url.searchParams.set('map', 'battleground');
    url.searchParams.set('name', name);
    window.location.assign(url.toString());
  };
  actions.append(host, join);

  const mpNote = document.createElement('p');
  mpNote.className = 'mp-note';
  mpNote.textContent = 'Share the JOIN LINK. The room code alone does not include the host address.';
  mp.append(mpHead, linkRow, mpRow, actions, mpNote);
  panel.append(mp);

  const hint = document.createElement('p');
  hint.className = 'menu-hint';
  hint.textContent = 'WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY';
  panel.append(hint);

  const footer = document.createElement('div');
  footer.className = 'menu-footer';
  const meta = document.createElement('span');
  meta.textContent = `MODE: ${settings.mode.toUpperCase()} · MAP: ${MAPS[settings.map].label}`;
  const start = document.createElement('button');
  start.type = 'button';
  start.id = 'start-match';
  start.textContent = 'START MATCH';
  start.onclick = onStart;
  footer.append(meta, start);
  panel.append(footer);

  for (const [id, el] of cards) el.classList.toggle('selected', id === settings.ability);
  return root;
}
