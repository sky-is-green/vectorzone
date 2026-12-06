/**
 * Match rules / mutators. Pure data shared by the start menu, the host lobby,
 * the authoritative room, and the sim. Defaults reproduce the standard game.
 */
export type MatchObjective = 'standard' | 'score' | 'capture';
export type HazardRule = 'random' | 'storm' | 'volcano' | 'calm';
export type MeteorRule = 'off' | 'on' | 'frequent';
export type AirRule = 'full' | 'ground';
export type AiPressure = 'low' | 'normal' | 'high';

export interface MatchRules {
  /** 0 = no match clock. */
  clockMinutes: number;
  /** 0 = unlimited lives. */
  lives: number;
  objective: MatchObjective;
  /** First-to-kills target when objective is "score". */
  killTarget: number;
  hazard: HazardRule;
  meteors: MeteorRule;
  air: AirRule;
  abilities: boolean;
  rewards: boolean;
  ai: AiPressure;
}

export const DEFAULT_RULES: MatchRules = {
  clockMinutes: 10,
  lives: 3,
  objective: 'standard',
  killTarget: 25,
  hazard: 'random',
  meteors: 'on',
  air: 'full',
  abilities: true,
  rewards: true,
  ai: 'normal',
};

export interface RulePreset {
  id: string;
  label: string;
  description: string;
  rules: Partial<MatchRules>;
}

export const RULE_PRESETS: RulePreset[] = [
  {
    id: 'standard',
    label: 'STANDARD',
    description: 'The current 10-minute match with all systems online.',
    rules: { ...DEFAULT_RULES },
  },
  {
    id: 'endless',
    label: 'ENDLESS',
    description: 'No timer. Survive until lives run out.',
    rules: { clockMinutes: 0, objective: 'standard' },
  },
  {
    id: 'sudden-death',
    label: 'SUDDEN DEATH',
    description: 'One life, no timer, last tank standing.',
    rules: { clockMinutes: 0, lives: 1, objective: 'standard' },
  },
  {
    id: 'marathon',
    label: 'MARATHON',
    description: 'No timer, five lives, long-form battle.',
    rules: { clockMinutes: 0, lives: 5, objective: 'standard' },
  },
  {
    id: 'team-control',
    label: 'TEAM CONTROL',
    description: 'TDM without a clock; capture the enemy base to win.',
    rules: { clockMinutes: 0, objective: 'capture' },
  },
  {
    id: 'score-race',
    label: 'SCORE RACE',
    description: 'No timer; first to the kill target wins.',
    rules: { clockMinutes: 0, objective: 'score', killTarget: 25 },
  },
  {
    id: 'ground-war',
    label: 'GROUND WAR',
    description: 'No missiles or bombers; tanks and artillery only.',
    rules: { air: 'ground' },
  },
  {
    id: 'bare-bones',
    label: 'BARE BONES',
    description: 'No abilities and no kill-streak rewards.',
    rules: { abilities: false, rewards: false },
  },
  {
    id: 'hellfire',
    label: 'HELLFIRE',
    description: 'Volcano, frequent meteors, and no air support.',
    rules: { hazard: 'volcano', meteors: 'frequent', air: 'ground' },
  },
];

const CLOCKS = [0, 5, 10, 20];
const LIVES = [0, 1, 3, 5, 10];
const OBJECTIVES: MatchObjective[] = ['standard', 'score', 'capture'];
const HAZARDS: HazardRule[] = ['random', 'storm', 'volcano', 'calm'];
const METEORS: MeteorRule[] = ['off', 'on', 'frequent'];
const AIR: AirRule[] = ['full', 'ground'];
const PRESSURE: AiPressure[] = ['low', 'normal', 'high'];

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

export function normaliseRules(input: Partial<MatchRules> | null | undefined): MatchRules {
  const r: MatchRules = { ...DEFAULT_RULES, ...(input ?? {}) };
  if (!CLOCKS.includes(r.clockMinutes)) r.clockMinutes = DEFAULT_RULES.clockMinutes;
  if (!LIVES.includes(r.lives)) r.lives = DEFAULT_RULES.lives;
  if (!OBJECTIVES.includes(r.objective)) r.objective = DEFAULT_RULES.objective;
  if (!Number.isFinite(r.killTarget)) r.killTarget = DEFAULT_RULES.killTarget;
  r.killTarget = Math.round(clamp(r.killTarget, 5, 100));
  if (!HAZARDS.includes(r.hazard)) r.hazard = DEFAULT_RULES.hazard;
  if (!METEORS.includes(r.meteors)) r.meteors = DEFAULT_RULES.meteors;
  if (!AIR.includes(r.air)) r.air = DEFAULT_RULES.air;
  if (typeof r.abilities !== 'boolean') r.abilities = DEFAULT_RULES.abilities;
  if (typeof r.rewards !== 'boolean') r.rewards = DEFAULT_RULES.rewards;
  if (!PRESSURE.includes(r.ai)) r.ai = DEFAULT_RULES.ai;
  return r;
}

export function encodeRules(rules: MatchRules): string {
  const r = normaliseRules(rules);
  return [
    'v1',
    r.clockMinutes,
    r.lives,
    r.objective,
    r.killTarget,
    r.hazard,
    r.meteors,
    r.air,
    r.abilities ? 1 : 0,
    r.rewards ? 1 : 0,
    r.ai,
  ].join('|');
}

export function decodeRules(text: string | null | undefined): MatchRules {
  if (!text) return { ...DEFAULT_RULES };
  const p = text.split('|');
  if (p[0] !== 'v1') return { ...DEFAULT_RULES };
  return normaliseRules({
    clockMinutes: Number(p[1]),
    lives: Number(p[2]),
    objective: p[3] as MatchObjective,
    killTarget: Number(p[4]),
    hazard: p[5] as HazardRule,
    meteors: p[6] as MeteorRule,
    air: p[7] as AirRule,
    abilities: p[8] === '1',
    rewards: p[9] === '1',
    ai: p[10] as AiPressure,
  });
}

/** Human-readable chips for menus and the lobby. */
export function rulesChips(rules: MatchRules): string[] {
  const r = normaliseRules(rules);
  const out: string[] = [];
  out.push(r.clockMinutes > 0 ? `${r.clockMinutes} MIN` : 'ENDLESS');
  out.push(r.lives > 0 ? `${r.lives} LIVES` : 'UNLIMITED LIVES');
  if (r.objective === 'capture') out.push('CAPTURE ONLY');
  else if (r.objective === 'score') out.push(`FIRST TO ${r.killTarget}`);
  if (r.hazard !== 'random') out.push(r.hazard.toUpperCase());
  if (r.meteors === 'off') out.push('NO METEORS');
  else if (r.meteors === 'frequent') out.push('METEOR STORM');
  if (r.air === 'ground') out.push('GROUND WAR');
  if (!r.abilities) out.push('NO ABILITIES');
  if (!r.rewards) out.push('NO REWARDS');
  if (r.ai !== 'normal') out.push(`${r.ai.toUpperCase()} AI`);
  return out;
}
