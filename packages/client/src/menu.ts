import { ABILITIES, MAPS, type AbilityId } from '@vectorzone/sim';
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
  sub.textContent = 'SELECT MODE AND LOADOUT';
  panel.append(title, sub);

  const modes = document.createElement('div');
  modes.className = 'mode-row';
  const solo = document.createElement('button');
  solo.type = 'button';
  solo.className = 'mode-card active';
  solo.textContent = 'SOLO';
  const tdm = document.createElement('button');
  tdm.type = 'button';
  tdm.className = 'mode-card';
  tdm.disabled = true;
  tdm.textContent = 'TDM — LOCKED';
  modes.append(solo, tdm);
  panel.append(modes);

  const grid = document.createElement('div');
  grid.className = 'ability-grid';
  const cards = new Map<AbilityId, HTMLButtonElement>();
  for (const a of ABILITIES) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'ability-card';
    const code = document.createElement('strong');
    code.textContent = a.code;
    const label = document.createElement('span');
    label.textContent = a.label;
    const desc = document.createElement('small');
    desc.textContent = a.description;
    card.append(code, label, desc);
    card.onclick = () => {
      settings.ability = a.id;
      onChange(settings);
      for (const [id, el] of cards) el.classList.toggle('selected', id === a.id);
    };
    cards.set(a.id, card);
    grid.append(card);
  }
  panel.append(grid);

  const footer = document.createElement('div');
  footer.className = 'menu-footer';
  const meta = document.createElement('span');
  meta.textContent = `MAP: ${MAPS[settings.map].label}`;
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
