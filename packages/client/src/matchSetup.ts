import {
  ABILITIES,
  MAPS,
  MAP_IDS,
  PLAYABLE_ABILITY_IDS,
  DEFAULT_RULES,
  RULE_PRESETS,
  normaliseRules,
  rulesChips,
  type AbilityId,
  type AiPressure,
  type AirRule,
  type HazardRule,
  type MapId,
  type MatchObjective,
  type MatchRules,
  type MeteorRule,
} from '@vectorzone/sim';

export type SetupMode = 'ffa' | 'tdm' | 'coop';

export interface MatchSetupState {
  mode: SetupMode;
  map: MapId;
  ability: AbilityId;
  rules: MatchRules;
  capacity: number;
  name: string;
}

export interface MatchSetupOptions {
  host: boolean;
  title?: string;
  launchLabel: string;
  showName?: boolean;
  onBack: () => void;
  onLaunch: () => void;
  onOptions?: () => void;
  onChange: () => void;
  extra?: HTMLElement;
  minCapacity?: number;
}

const MODE_LABEL: Record<SetupMode, string> = {
  ffa: 'FFA',
  tdm: 'TDM',
  coop: 'CO-OP SURVIVAL',
};

const OBJECTIVE_LABEL: Record<MatchObjective, string> = {
  standard: 'STANDARD',
  capture: 'CAPTURE ONLY',
  score: 'KILL RACE',
};

export function createMatchSetup(state: MatchSetupState, opts: MatchSetupOptions): HTMLElement {
  const root = document.createElement('div');
  root.className = 'setup-panel';

  const head = document.createElement('div');
  head.className = 'setup-head';
  const title = document.createElement('h2');
  title.textContent = opts.title ?? 'MATCH SETUP';
  const chips = document.createElement('p');
  chips.className = 'setup-chips';
  head.append(title, chips);
  root.append(head);

  const section = (label: string): HTMLElement => {
    const row = document.createElement('div');
    row.className = 'setup-row';
    const span = document.createElement('span');
    span.className = 'setup-label';
    span.textContent = label;
    const body = document.createElement('div');
    body.className = 'setup-options';
    row.append(span, body);
    root.append(row);
    return body;
  };

  const group = <T extends string | number>(
    body: HTMLElement,
    values: [T, string][],
    get: () => T,
    set: (v: T) => void,
  ): (() => void) => {
    const buttons = new Map<T, HTMLButtonElement>();
    for (const [value, label] of values) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'setup-chip';
      b.textContent = label;
      b.onclick = () => {
        set(value);
        opts.onChange();
        refresh();
      };
      buttons.set(value, b);
      body.append(b);
    }
    const sync = (): void => {
      for (const [value, b] of buttons) b.classList.toggle('active', value === get());
    };
    return sync;
  };

  const modeBody = section('MODE');
  const modeSync = group(modeBody, [
    ['ffa', 'FFA'], ['tdm', 'TDM'], ['coop', 'CO-OP SURVIVAL'],
  ], () => state.mode, (v) => { state.mode = v; normalizeForMode(); });

  const mapBody = section('MAP');
  const mapSync = group(
    mapBody,
    MAP_IDS.map((id) => [id, MAPS[id].label] as [MapId, string]),
    () => state.map,
    (v) => { state.map = v; },
  );

  const abilityHead = document.createElement('div');
  abilityHead.className = 'setup-section';
  abilityHead.textContent = 'LOADOUT';
  root.append(abilityHead);
  const abilityGrid = document.createElement('div');
  abilityGrid.className = 'ability-grid';
  const abilityCards = new Map<AbilityId, HTMLButtonElement>();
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
      state.ability = a.id;
      opts.onChange();
      refresh();
    };
    abilityCards.set(a.id, card);
    abilityGrid.append(card);
  }
  const noAbilities = document.createElement('p');
  noAbilities.className = 'setup-disabled';
  noAbilities.textContent = 'ABILITIES DISABLED FOR THIS MATCH';
  root.append(abilityGrid, noAbilities);

  const presetHead = document.createElement('div');
  presetHead.className = 'setup-section';
  presetHead.textContent = 'PRESET';
  root.append(presetHead);
  const presetGrid = document.createElement('div');
  presetGrid.className = 'preset-grid';
  const presetButtons = new Map<string, HTMLButtonElement>();
  for (const preset of RULE_PRESETS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'preset-card';
    b.title = preset.description;
    b.textContent = preset.label;
    b.onclick = () => {
      state.rules = normaliseRules({ ...DEFAULT_RULES, ...preset.rules });
      normalizeForMode();
      opts.onChange();
      refresh();
    };
    presetButtons.set(preset.id, b);
    presetGrid.append(b);
  }
  root.append(presetGrid);

  const clockSync = group(section('CLOCK'), [
    [5, '5 MIN'], [10, '10 MIN'], [20, '20 MIN'], [0, 'ENDLESS'],
  ], () => state.rules.clockMinutes, (v) => { state.rules.clockMinutes = v; });

  const livesBody = section('LIVES');
  const livesSync = group(livesBody, [
    [1, '1'], [3, '3'], [5, '5'], [0, 'UNLIMITED'],
  ], () => state.rules.lives, (v) => { state.rules.lives = v; });

  const objectiveBody = section('OBJECTIVE');
  const OBJECTIVES: [MatchObjective, string][] = [
    ['standard', OBJECTIVE_LABEL.standard],
    ['capture', OBJECTIVE_LABEL.capture],
    ['score', OBJECTIVE_LABEL.score],
  ];
  const objectiveButtons = new Map<MatchObjective, HTMLButtonElement>();
  for (const [value, label] of OBJECTIVES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'setup-chip';
    b.textContent = label;
    b.onclick = () => {
      state.rules.objective = value;
      if (value !== 'standard') state.rules.clockMinutes = 0;
      opts.onChange();
      refresh();
    };
    objectiveButtons.set(value, b);
    objectiveBody.append(b);
  }

  const targetBody = section('KILL TARGET');
  const targetSync = group(targetBody, [
    [10, '10'], [25, '25'], [50, '50'],
  ], () => state.rules.killTarget, (v) => { state.rules.killTarget = v; });

  const hazardSync = group(section('HAZARD'), [
    ['random', 'RANDOM'], ['storm', 'ION STORM'], ['volcano', 'VOLCANO'], ['calm', 'CALM'],
  ], () => state.rules.hazard as HazardRule, (v) => { state.rules.hazard = v; });

  const meteorSync = group(section('METEORS'), [
    ['on', 'ON'], ['off', 'OFF'], ['frequent', 'FREQUENT'],
  ], () => state.rules.meteors as MeteorRule, (v) => { state.rules.meteors = v; });

  const airSync = group(section('AIR SUPPORT'), [
    ['full', 'FULL'], ['ground', 'GROUND WAR'],
  ], () => state.rules.air as AirRule, (v) => { state.rules.air = v; });

  const abilityRuleBody = section('ABILITIES');
  const abilityRuleSync = group(abilityRuleBody, [
    [1, 'ENABLED'], [0, 'DISABLED'],
  ], () => (state.rules.abilities ? 1 : 0), (v) => { state.rules.abilities = v === 1; });

  const rewardSync = group(section('REWARDS'), [
    [1, 'ENABLED'], [0, 'DISABLED'],
  ], () => (state.rules.rewards ? 1 : 0), (v) => { state.rules.rewards = v === 1; });

  const aiSync = group(section('AI PRESSURE'), [
    ['low', 'LOW'], ['normal', 'NORMAL'], ['high', 'HIGH'],
  ], () => state.rules.ai as AiPressure, (v) => { state.rules.ai = v; });

  if (opts.host) {
    const capacityBody = section('PLAYER CAPACITY');
    const minCapacity = Math.max(2, opts.minCapacity ?? 2);
    state.capacity = Math.max(minCapacity, state.capacity);
    const select = document.createElement('select');
    for (let n = minCapacity; n <= 8; n++) {
      const option = document.createElement('option');
      option.value = String(n);
      option.textContent = String(n);
      select.append(option);
    }
    select.value = String(state.capacity);
    select.onchange = () => {
      state.capacity = Number(select.value);
      opts.onChange();
    };
    capacityBody.append(select);

    if (opts.showName !== false) {
      const nameBody = section('NAME');
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 24;
      input.value = state.name;
      input.placeholder = 'PILOT';
      input.oninput = () => { state.name = input.value; opts.onChange(); };
      nameBody.append(input);
    }
  }

  const footer = document.createElement('div');
  footer.className = 'setup-footer';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'BACK';
  back.onclick = opts.onBack;
  const launch = document.createElement('button');
  launch.type = 'button';
  launch.className = 'primary';
  launch.textContent = opts.launchLabel;
  launch.onclick = opts.onLaunch;
  const actions = document.createElement('div');
  actions.className = 'setup-actions';
  if (opts.onOptions) {
    const options = document.createElement('button');
    options.type = 'button';
    options.textContent = 'OPTIONS';
    options.onclick = opts.onOptions;
    actions.append(options);
  }
  actions.append(back, launch);
  footer.append(actions);
  root.append(footer);
  if (opts.extra) root.insertBefore(opts.extra, footer);

  function normalizeForMode(): void {
    if (state.mode !== 'tdm' && state.rules.objective === 'capture') {
      state.rules.objective = 'standard';
    }
    if (state.mode === 'coop' && state.rules.objective !== 'standard') {
      state.rules.objective = 'standard';
    }
    if (state.mode === 'coop' && state.rules.lives === 3) {
      state.rules.lives = 5;
    }
  }

  function refresh(): void {
    modeSync();
    mapSync();
    clockSync();
    livesSync();
    targetSync();
    hazardSync();
    meteorSync();
    airSync();
    abilityRuleSync();
    rewardSync();
    aiSync();
    for (const [id, card] of abilityCards) {
      card.classList.toggle('selected', id === state.ability);
    }
    abilityGrid.hidden = !state.rules.abilities;
    abilityHead.hidden = !state.rules.abilities;
    noAbilities.hidden = state.rules.abilities;

    const objectiveVisible = state.rules.objective;
    for (const [value, b] of objectiveButtons) {
      const compatible = value === 'standard'
        || (value === 'capture' && state.mode === 'tdm')
        || (value === 'score' && state.mode !== 'coop');
      b.hidden = !compatible;
      b.classList.toggle('active', value === objectiveVisible);
    }
    targetBody.parentElement!.hidden = state.rules.objective !== 'score';
    livesBody.parentElement!.hidden = state.mode === 'tdm';
    for (const [id, b] of presetButtons) {
      b.hidden = (id === 'team-control' && state.mode !== 'tdm')
        || (id === 'score-race' && state.mode === 'coop');
    }

    chips.textContent = [
      MODE_LABEL[state.mode],
      MAPS[state.map].label,
      ...rulesChips(state.rules),
    ].join(' · ');
  }

  normalizeForMode();
  refresh();
  return root;
}
