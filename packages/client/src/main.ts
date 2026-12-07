/**
 * M1 — Block tank.
 * A hand-authored block-grid tank in the solid-vector look (black faces +
 * glowing edges), driven by WASD / arrows, camera riding the turret.
 * See docs/learn/m1.md for the concepts.
 */
import * as THREE from 'three';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import {
  makeFatLines,
  makeFatLinesFromPositions,
  makeLineMaterial,
  setLineResolution,
  updateFatLines,
  updateFatLinesFromArray,
} from './fatlines';
import {
  ABILITIES,
  ARTILLERY_BLAST_RADIUS,
  ARTILLERY_SPREAD,
  BLOCK_SIZE,
  createAbilityRuntime,
  createBrain,
  createWorld,
  neutralCommand,
  radarDishActive,
  stepTank,
  stepWorld,
  thinkBrain,
  TICK_DT,
  TICK_RATE,
  traceShot,
  turretForward,
  turretToWorld,
  fenceAlive,
  GUN_PITCH_MIN,
  GUN_PITCH_MAX,
  abilityCooldownTicks,
  abilityUsesCharges,
  PLAYABLE_ABILITY_IDS,
  roomSeed,
  SHELL_COOLDOWN,
  decodeRules,
  encodeRules,
  rulesChips,
  type LobbyState,
  type AbilityId,
  type MapId,
  type MatchRules,
  type PlayerSnapshot,
  type Tank,
  type TankSnapshot,
  type SimEvent,
  type TankCommand,
  type TankStatus,
  type World,
} from '@vectorzone/sim';
import { AmbientAa } from './aa';
import { createAudio } from './audio';
import { buildEntityGeometry, buildEntityGeometryRange, type CellBounds, type EdgeStyle } from './geometry';
import { createHud } from './hud';
import { bindInput, consumeOneShots, readCommand, requestSelfDestruct, setBindings, setTouchAxes, setTouchButton } from './input';
import { PALETTES } from './palette';
import { ParticlePool } from './particles';
import { createPost } from './post';
import { buildChunkGeometry, buildRubbleGeometry, buildScenery, MOON_CX, MOON_CY, MOON_CZ, MOON_R } from './scenery';
import { buildPanel, loadSettings, saveSettings, type Settings } from './settings';
import { createStartMenu } from './menu';
import { createMatchSetup, type MatchSetupState } from './matchSetup';
import { applySnapshot, MpSession, type MpNetInfo } from './mp';
import { DEFAULT_RADAR_RANGE, RADAR_RANGES, THREAT_DISPLAY_MS, pulseProgress, radarBearing, radarViewHeading, zoomRadarRange } from './radar';
import { tankSystems } from './status';
import { livingSpectators, nextSpectatorId, spectatorLabel } from './spectator';
import { explosionShake, impactShake } from './feedback';
import { beginDeathCam, killedByLabel, updateDeathCam, type DeathCamState } from './deathcam';
import './style.css';

const PHOSPHOR = 0x39ff6b;

// --- renderer / scene / camera -------------------------------------------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
// composer renders many passes per frame; accumulate stats across all of them
renderer.info.autoReset = false;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
scene.fog = new THREE.Fog(0x000000, 60, 260); // floor fades; horizon ignores fog
const sceneFog = scene.fog as THREE.Fog;

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  2000,
);
const audioForward = new THREE.Vector3();
const audioUp = new THREE.Vector3();
const aimProject = new THREE.Vector3();
const aimSmooth = {
  x: 0.5,
  y: 0.5,
  distance: 0,
  hit: false,
  moon: false,
  active: false,
  missFrames: 0,
  moonFrames: 0,
};

/** True when the gun ray passes through the crescent moon's screen disc. */
function aimHitsMoon(muzzle: [number, number, number], dir: [number, number, number]): boolean {
  const dx = MOON_CX - muzzle[0];
  const dy = MOON_CY - muzzle[1];
  const dz = MOON_CZ - muzzle[2];
  const t = dx * dir[0] + dy * dir[1] + dz * dir[2];
  if (t <= 0) return false;
  const px = muzzle[0] + dir[0] * t - MOON_CX;
  const py = muzzle[1] + dir[1] * t - MOON_CY;
  const pz = muzzle[2] + dir[2] * t - MOON_CZ;
  const r = MOON_R + 5;
  return px * px + py * py + pz * pz <= r * r;
}
const stats = document.getElementById('stats')!;

// --- materials: the whole game is unlit -----------------------------------
const faceMat = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });
const edgeMat = makeLineMaterial(PHOSPHOR, 2.7); // tanks: thickest
const teamAllyMat = makeLineMaterial(0x39ff6b, 2.7);
const teamEnemyMat = makeLineMaterial(0xff4433, 2.7);
const turretAllyDimMat = makeLineMaterial(0x176b34, 2.4);
const turretEnemyDimMat = makeLineMaterial(0x7a1a16, 2.4);
const objectEdgeMat = makeLineMaterial(PHOSPHOR, 1.6); // structures: middle
const effectEdgeMat = makeLineMaterial(PHOSPHOR, 2.0); // aircraft
const missileEdgeMat = makeLineMaterial(0xffaa33, 2.8, { fog: false });
const missileCoreMat = new THREE.MeshBasicMaterial({ color: 0xff6b2b, fog: false, depthWrite: false });
const depotEdgeMat = makeLineMaterial(0xff4433, 2.0);
const scanEdgeMat = makeLineMaterial(0x35e0ff, 2.0);
const scanDimMat = makeLineMaterial(0x1d5a6a, 1.4, { transparent: true, opacity: 0.55 });

// --- sim + tank visuals ----------------------------------------------------
const settings = loadSettings();
const audio = createAudio(settings.volMaster, settings.volSfx);
const params = new URLSearchParams(window.location.search);
let perfSampling = params.get('perf') === '1';
const demoMode = params.get('demo') === '1' || params.get('ai') === '1';
const demoMinutes = Math.max(1, Math.min(10, Number(params.get('minutes') ?? 5) || 5));
const demoMatchTicks = Math.round(demoMinutes * 60 * TICK_RATE);
const demoSeed = params.get('seed')
  ? Math.abs(Math.floor(Number(params.get('seed')) || 0)) >>> 0
  : 0xb477e2;
/** `forest` is the public slug for the internally-named `classic` map; the old
 * `classic` slug remains supported so existing links do not break. */
const parseMapParam = (value: string | null): MapId =>
  value === 'maze' ? 'maze' : value === 'battleground' ? 'battleground' : 'classic';
const demoMap: MapId = parseMapParam(params.get('map'));
const urlRules = params.get('rules');
if (urlRules) settings.rules = decodeRules(urlRules);
const demoModeName: 'ffa' | 'tdm' | 'coop' = params.get('mode') === 'tdm' ? 'tdm' : params.get('mode') === 'coop' ? 'coop' : 'ffa';
if (demoMode) {
  settings.map = demoMap;
  settings.mode = demoModeName;
  settings.ability = 'mines';
  settings.director = true;
  settings.directorFirstPerson = false;
}
const webrtcMode = params.get('webrtc');
const webrtcCode = (params.get('code') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
const mpEnabled = !demoMode && (webrtcMode === 'host' || webrtcMode === 'join') && webrtcCode.length >= 4;
const mpRoom = webrtcCode || 'LOBBY';
const mpMode: 'ffa' | 'tdm' | 'coop' = params.get('mode') === 'tdm' ? 'tdm' : params.get('mode') === 'coop' ? 'coop' : 'ffa';
const mpPlayers = Math.max(2, Math.min(8, Number(params.get('players') ?? 2) || 2));
const mpMap: MapId = parseMapParam(params.get('map'));
const mpAbilityParam = params.get('ability');
const mpAbility: AbilityId =
  mpAbilityParam === 'scanner' || mpAbilityParam === 'shield' || mpAbilityParam === 'caltrops'
    ? mpAbilityParam
    : 'mines';
const mpRules: MatchRules = decodeRules(params.get('rules'));
const turnUrls = (params.get('turn') ?? '').split(',').map((u) => u.trim()).filter(Boolean);
const turnUser = params.get('turnUser') ?? '';
const turnPass = params.get('turnPass') ?? '';
const mpTurn = turnUrls.length && turnUser && turnPass
  ? { urls: turnUrls, username: turnUser, credential: turnPass }
  : undefined;
const mpSeed = params.get('seed')
  ? Math.abs(Math.floor(Number(params.get('seed')) || 0)) >>> 0
  : roomSeed(webrtcCode || mpRoom);
const soloSeed = params.get('seed')
  ? Math.abs(Math.floor(Number(params.get('seed')) || 0)) >>> 0
  : Math.floor(Math.random() * 0xffffffff) >>> 0;
const mpName = (params.get('name') || `PILOT ${Math.floor(Math.random() * 900 + 100)}`).slice(0, 24);
const mpToken = (() => {
  try {
    const key = 'vectorzone-peer-token';
    let token = sessionStorage.getItem(key);
    if (!token) {
      token = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      sessionStorage.setItem(key, token);
    }
    return token;
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
})();
const world = mpEnabled
  ? createWorld(mpSeed, mpMap, mpAbility, mpMode, {
      humanCount: mpPlayers,
      ffaEdgeSpawns: mpMode !== 'tdm',
      rules: mpRules,
    })
  : demoMode
    ? createWorld(demoSeed, settings.map, settings.ability, settings.mode, {
        humanCount: 1,
        ffaEdgeSpawns: true,
        matchTicks: demoMatchTicks,
        rules: settings.rules,
      })
    : createWorld(soloSeed, settings.map, settings.ability, settings.mode, {
        denseForest: settings.map === 'classic',
        ffaEdgeSpawns: true,
        rules: settings.rules,
      });
if (demoMode && settings.mode === 'ffa') {
  world.lives = 999;
  const player = world.players.get(0);
  if (player) player.lives = 999;
}
const demoBrain = demoMode ? createBrain('slow') : null;
let tank = world.tanks[0];
let localTankId = 0;
let mp: MpSession | null = null;
let mpLocalPlayer: PlayerSnapshot | null = null;
let mpLobby: LobbyState | null = null;
let mpLobbyStatus: HTMLElement | null = null;
let mpKnownPlayers: Set<number> | null = null;
let mpKnownReady = new Set<number>();
let mpCountdownSecond = -1;
let mpScoreboard: HTMLElement | null = null;
let mpScoreboardVisible = false;
let mpPlayerMap = new Map<number, PlayerSnapshot>();

interface MpPrediction {
  x: number;
  z: number;
  heading: number;
  speed: number;
  turretYaw: number;
  gunPitch: number;
}
let mpPrediction: MpPrediction | null = null;
let mpPredictionAcc = 0;
let mpPredictionTick = -1;
let mpAuthTank: TankSnapshot | null = null;
let mpReconnecting = false;
const mpShellOffsets = new Map<number, [number, number, number]>();

function turretMuzzle(t: Tank): [number, number, number] {
  return turretToWorld(t, [0, BLOCK_SIZE, (t.turret.size.z / 2) * BLOCK_SIZE + 0.15]);
}

function localMuzzleOffset(): [number, number, number] | null {
  if (!mpAuthTank) return null;
  const predicted = turretMuzzle(tank);
  const authTank = { ...tank, ...mpAuthTank } as Tank;
  const authoritative = turretMuzzle(authTank);
  return [
    predicted[0] - authoritative[0],
    predicted[1] - authoritative[1],
    predicted[2] - authoritative[2],
  ];
}
let mpQrKey = '';
let mpQrDataUrl: string | null = null;
let mpQrUrl = '';
let mpQrPendingKey = '';
let mpQrImg: HTMLImageElement | null = null;
let mpQrNote: HTMLElement | null = null;
let mpQrLinkInput: HTMLInputElement | null = null;
let mpNetInfo: MpNetInfo | null = null;
let mpNetAt = 0;
let hostWasHidden = false;

function resetMpPrediction(t: TankSnapshot): void {
  mpPrediction = {
    x: t.x,
    z: t.z,
    heading: t.heading,
    speed: t.speed,
    turretYaw: t.turretYaw,
    gunPitch: t.gunPitch,
  };
  mpPredictionAcc = 0;
}

function angleDelta(a: number, b: number): number {
  return Math.atan2(Math.sin(a - b), Math.cos(a - b));
}

// --- local render interpolation -------------------------------------------
// The simulation runs at 60 Hz while the renderer can run at 120-165 Hz.
// Snapshotting the previous visual transform before each step lets the render
// pass blend between ticks instead of showing the same position for 2-3 frames.
interface MotionPrev {
  _px?: number;
  _py?: number;
  _pz?: number;
  _ph?: number;
  _pt?: number;
  _pg?: number;
  _pa?: number;
}

let localInterpAlpha = 1;
const playerView = { x: 0, z: 0, heading: 0, turretYaw: 0, gunPitch: 0 };
const scratchView = { x: 0, z: 0, heading: 0, turretYaw: 0, gunPitch: 0 };
const spectatorView = { x: 0, z: 0, heading: 0, turretYaw: 0, gunPitch: 0 };
const scratchPos = { x: 0, y: 0, z: 0 };

const motion = (o: object): MotionPrev => o as MotionPrev;
const localLerp = (a: number, b: number): number => a + (b - a) * localInterpAlpha;
const localLerpAngle = (a: number, b: number): number =>
  a + angleDelta(b, a) * localInterpAlpha;

function snapshotLocalMotion(w: World): void {
  for (const t of w.tanks) {
    if (!t.alive) continue;
    const m = motion(t);
    m._px = t.x; m._pz = t.z; m._ph = t.heading; m._pt = t.turretYaw; m._pg = t.gunPitch;
  }
  for (const sh of w.shells) {
    const m = motion(sh);
    m._px = sh.pos[0]; m._py = sh.pos[1]; m._pz = sh.pos[2];
  }
  for (const sh of w.defenseShots) {
    const m = motion(sh);
    m._px = sh.pos[0]; m._py = sh.pos[1]; m._pz = sh.pos[2];
  }
  for (const msl of w.missiles) {
    const m = motion(msl);
    m._px = msl.pos[0]; m._py = msl.pos[1]; m._pz = msl.pos[2];
  }
  if (w.bomber) {
    const m = motion(w.bomber);
    m._px = w.bomber.pos[0]; m._py = w.bomber.pos[1]; m._pz = w.bomber.pos[2];
  }
  for (const d of w.drones) {
    const m = motion(d);
    m._px = d.x; m._py = d.y; m._pz = d.z;
  }
  for (const ch of w.chunks) {
    const m = motion(ch);
    m._px = ch.pos[0]; m._py = ch.pos[1]; m._pz = ch.pos[2]; m._pa = ch.angle;
  }
}

function fillTankView(t: Tank, out: typeof playerView): void {
  const m = motion(t);
  if (mp || m._px === undefined || localInterpAlpha >= 1) {
    out.x = t.x; out.z = t.z; out.heading = t.heading;
    out.turretYaw = t.turretYaw; out.gunPitch = t.gunPitch;
    return;
  }
  out.x = localLerp(m._px, t.x);
  out.z = localLerp(m._pz!, t.z);
  out.heading = localLerpAngle(m._ph!, t.heading);
  out.turretYaw = localLerpAngle(m._pt!, t.turretYaw);
  out.gunPitch = localLerp(m._pg!, t.gunPitch);
}

function fillMotionPos(
  o: { pos: [number, number, number] },
  out: { x: number; y: number; z: number },
): void {
  const m = motion(o);
  if (mp || m._px === undefined || localInterpAlpha >= 1) {
    out.x = o.pos[0]; out.y = o.pos[1]; out.z = o.pos[2];
    return;
  }
  out.x = localLerp(m._px, o.pos[0]);
  out.y = localLerp(m._py!, o.pos[1]);
  out.z = localLerp(m._pz!, o.pos[2]);
}

function reconcileMpPrediction(pred: MpPrediction, auth: TankSnapshot): void {
  if (!auth.alive) {
    resetMpPrediction(auth);
    return;
  }
  const dx = auth.x - pred.x;
  const dz = auth.z - pred.z;
  const dist = Math.hypot(dx, dz);
  const dh = angleDelta(auth.heading, pred.heading);
  const dturret = angleDelta(auth.turretYaw, pred.turretYaw);
  const dgun = auth.gunPitch - pred.gunPitch;
  if (dist > 5 || Math.abs(dh) > 1.2) {
    resetMpPrediction(auth);
    return;
  }
  // Normal prediction error is roughly speed × RTT. Only pull back when the
  // host disagrees by more than a tick's worth, which keeps LAN driving smooth.
  if (dist > 0.6 || Math.abs(dh) > 0.3) {
    pred.x += dx * 0.35;
    pred.z += dz * 0.35;
    pred.heading += dh * 0.35;
    pred.speed += (auth.speed - pred.speed) * 0.35;
  }
  if (Math.abs(dturret) > 0.25) pred.turretYaw += dturret * 0.35;
  if (Math.abs(dgun) > 0.15) pred.gunPitch += dgun * 0.35;
}

function updateLobbyStatus(): void {
  if (!mpLobbyStatus) return;
  if (mpReconnecting) {
    mpLobbyStatus.textContent = 'RECONNECTING…';
    mpCountdownSecond = -1;
    return;
  }
  if (!mpLobby) {
    mpLobbyStatus.textContent = 'CONNECTING…';
    mpCountdownSecond = -1;
    return;
  }
  if (mpLobby.countdownEndsAt) {
    const left = Math.max(0, mpLobby.countdownEndsAt - Date.now());
    const second = Math.ceil(left / 1000);
    if (second > 0 && second <= 3 && second !== mpCountdownSecond) {
      mpCountdownSecond = second;
      audio.ui('countdown');
    }
    mpLobbyStatus.textContent = left > 0
      ? `STARTING IN ${(left / 1000).toFixed(1)}S`
      : 'STARTING…';
    return;
  }
  mpCountdownSecond = -1;
  const connected = mpLobby.players.length;
  if (connected < 2) {
    mpLobbyStatus.textContent = 'WAITING FOR PLAYERS';
    return;
  }
  const ready = mpLobby.ready.length;
  mpLobbyStatus.textContent = ready < connected
    ? `${ready} / ${connected} READY`
    : 'READY';
}
async function updateLobbyQr(): Promise<void> {
  const key = `webrtc|${webrtcCode}|${mpPlayers}|${mpMap}|${mpAbility}|${encodeRules(mpRules)}`;
  if (mpQrKey === key && mpQrDataUrl) {
    if (mpQrImg) {
      mpQrImg.src = mpQrDataUrl;
      mpQrImg.alt = `JOIN ${webrtcCode}`;
      mpQrImg.classList.remove('mp-qr-loading');
    }
    if (mpQrLinkInput) mpQrLinkInput.value = mpQrUrl;
    return;
  }
  if (mpQrPendingKey === key) return;
  mpQrPendingKey = key;
  if (mpQrImg) {
    mpQrImg.classList.add('mp-qr-loading');
    mpQrImg.alt = 'BUILDING QR…';
  }
  try {
    const url = new URL(window.location.href);
    url.search = '';
    url.searchParams.set('webrtc', 'join');
    url.searchParams.set('code', webrtcCode);
    url.searchParams.set('players', String(mpPlayers));
    url.searchParams.set('mode', mpMode);
    url.searchParams.set('map', mpMap);
    url.searchParams.set('ability', mpAbility);
    url.searchParams.set('rules', encodeRules(mpRules));
    for (const key of ['turn', 'turnUser', 'turnPass', 'relay']) {
      const value = params.get(key);
      if (value) url.searchParams.set(key, value);
    }
    mpQrUrl = url.toString();
    if (mpQrLinkInput) mpQrLinkInput.value = mpQrUrl;
    const { renderJoinQr } = await import('./qr');
    const data = renderJoinQr(mpQrUrl);
    if (mpQrPendingKey !== key) return;
    mpQrKey = key;
    mpQrDataUrl = data;
    if (mpQrImg) {
      mpQrImg.src = data;
      mpQrImg.alt = `JOIN ${webrtcCode}`;
      mpQrImg.classList.remove('mp-qr-loading');
    }
    if (mpQrNote) mpQrNote.textContent = `SCAN TO JOIN · ${webrtcCode}`;
  } catch {
    if (mpQrNote) mpQrNote.textContent = 'QR UNAVAILABLE';
    if (mpQrImg) {
      mpQrImg.classList.remove('mp-qr-loading');
      mpQrImg.alt = 'QR UNAVAILABLE';
    }
  } finally {
    if (mpQrPendingKey === key) mpQrPendingKey = '';
  }
}

async function copyQrImage(): Promise<void> {
  if (!mpQrDataUrl) return;
  try {
    if (navigator.clipboard?.write && typeof ClipboardItem !== 'undefined') {
      const blob = await (await fetch(mpQrDataUrl)).blob();
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      if (mpQrNote) mpQrNote.textContent = 'QR IMAGE COPIED';
      return;
    }
  } catch {
    /* fall through to download */
  }
  const link = document.createElement('a');
  link.href = mpQrDataUrl;
  link.download = `vectorzone-${mpRoom}.png`;
  link.click();
  if (mpQrNote) mpQrNote.textContent = 'QR IMAGE DOWNLOADED';
}

async function copyJoinLink(): Promise<void> {
  if (!mpQrUrl) return;
  try {
    await navigator.clipboard.writeText(mpQrUrl);
    if (mpQrNote) mpQrNote.textContent = 'JOIN LINK COPIED';
  } catch {
    if (mpQrNote) mpQrNote.textContent = mpQrUrl;
  }
}

function renderScoreboard(): void {
  if (!mpScoreboard) return;
  const players = [...mpPlayerMap.values()]
    .sort((a, b) => b.score - a.score || b.kills - a.kills || a.id - b.id);
  mpScoreboard.replaceChildren();
  const title = document.createElement('h2');
  title.textContent = `FFA ROOM ${mpRoom}`;
  const head = document.createElement('div');
  head.className = 'mp-score-head';
  head.textContent = 'PLAYER · SCORE · K / D · STREAK · PWR';
  const list = document.createElement('ol');
  list.className = 'mp-score-list';
  for (const p of players) {
    const row = document.createElement('li');
    const swatch = document.createElement('i');
    swatch.style.background = `#${p.color.toString(16).padStart(6, '0')}`;
    const name = document.createElement('span');
    name.className = 'mp-score-name';
    name.textContent = p.id === localTankId ? `${p.name} (YOU)` : p.name;
    const score = document.createElement('span');
    score.textContent = String(p.score).padStart(6, '0');
    const kd = document.createElement('span');
    kd.textContent = `${p.kills} / ${p.deaths}`;
    const streak = document.createElement('span');
    streak.textContent = p.streak > 0 ? `x${p.streak}` : '—';
    const tokens = document.createElement('span');
    tokens.className = 'mp-score-tokens';
    const marks = [
      p.powerups.missile && 'M',
      p.powerups.supertank && 'S',
      p.powerups.bomber && 'B',
      p.powerups.artillery && 'A',
    ].filter(Boolean).join('');
    tokens.textContent = marks || '—';
    row.append(swatch, name, score, kd, streak, tokens);
    list.append(row);
  }
  mpScoreboard.append(title, head, list);
}
let mpStatus = new Map<number, TankStatus>();
let spectatedId: number | null = null;
let lastKillerId: number | null = null;
let deathCam: DeathCamState | null = null;
let deathLabel: string | null = null;

interface Body {
  group: THREE.Group;
  mesh: THREE.Mesh;
  lines: LineSegments2;
  rev: number;
  grid: typeof tank.hull;
  edgeStyle: EdgeStyle;
}

function makeBody(
  grid: typeof tank.hull,
  lineMat: LineMaterial = edgeMat,
  edgeStyle: EdgeStyle = 'silhouette',
): Body {
  const geo = buildEntityGeometry(grid, edgeStyle);
  const mesh = new THREE.Mesh(geo.faces, faceMat);
  const lines = makeFatLines(geo.edges, lineMat);
  const group = new THREE.Group();
  group.add(mesh, lines);
  return { group, mesh, lines, rev: grid.rev, grid, edgeStyle };
}

interface RebuildRecord {
  label: string;
  size: [number, number, number];
  ms: number;
  t: number;
}
const rebuildLog: RebuildRecord[] = [];
/** Milliseconds of visual-geometry rebuilding allowed in the current frame.
 * Damage can dirty many bodies at once; spreading the rebuilds prevents a
 * single detonation from turning into a 10 ms frame. */
let rebuildBudget = Infinity;
function refreshBody(body: Body, grid: typeof tank.hull, label = ''): void {
  // Rebuild only on mutation. The grid identity check also protects against
  // an id collision feeding a different structure into the same body.
  if (body.rev === grid.rev && body.grid === grid) return;
  if (rebuildBudget <= 0) return;
  const start = performance.now();
  const geo = buildEntityGeometry(grid, body.edgeStyle);
  body.mesh.geometry.dispose();
  body.lines.geometry.dispose();
  body.mesh.geometry = geo.faces;
  updateFatLines(body.lines, geo.edges);
  body.rev = grid.rev;
  body.grid = grid;
  rebuilds++;
  rebuildBudget -= performance.now() - start;
  if (perfSampling) {
    rebuildLog.push({
      label,
      size: [grid.size.x, grid.size.y, grid.size.z],
      ms: performance.now() - start,
      t: start,
    });
    if (rebuildLog.length > 300) rebuildLog.shift();
  }
}

// --- chunked structure bodies ----------------------------------------------
// Large trees and 12-layer base walls are split in half along their longest
// axis. Damage then rebuilds only the half whose block occupancy changed,
// instead of regenerating the whole grid. Empty halves stop drawing entirely.
interface ChunkView {
  group: THREE.Group;
  mesh: THREE.Mesh;
  lines: LineSegments2;
  bounds: CellBounds;
  sig: number;
  edgeStyle: EdgeStyle;
}
interface StructureBody {
  group: THREE.Group;
  chunks: ChunkView[];
  rev: number;
  grid: typeof tank.hull;
  /** Hysteresis state: once visible, stay visible a little farther away. */
  shown?: boolean;
}

function structureChunks(size: { x: number; y: number; z: number }): CellBounds[] {
  const full: CellBounds = {
    x0: 0, y0: 0, z0: 0,
    x1: size.x - 1, y1: size.y - 1, z1: size.z - 1,
  };
  const longest = Math.max(size.x, size.y, size.z);
  if (longest < 24) return [full];
  const mid = Math.floor(longest / 2);
  const a = { ...full };
  const b = { ...full };
  if (size.x === longest) {
    a.x1 = mid - 1;
    b.x0 = mid;
  } else if (size.y === longest) {
    a.y1 = mid - 1;
    b.y0 = mid;
  } else {
    a.z1 = mid - 1;
    b.z0 = mid;
  }
  return [a, b];
}

function chunkStats(
  g: typeof tank.hull,
  b: CellBounds,
): { sig: number; hasCells: boolean } {
  let h = 2166136261;
  let hasCells = false;
  const sx = g.size.x;
  const sy = g.size.y;
  for (let z = b.z0; z <= b.z1; z++) {
    for (let y = b.y0; y <= b.y1; y++) {
      const row = y * sx + z * sx * sy;
      for (let x = b.x0; x <= b.x1; x++) {
        const i = row + x;
        if (g.cells[i]) {
          hasCells = true;
          h = Math.imul(h ^ (i + 1), 16777619);
        }
      }
    }
  }
  return { sig: h | 0, hasCells };
}

function makeChunkView(
  grid: typeof tank.hull,
  bounds: CellBounds,
  lineMat: LineMaterial,
  edgeStyle: EdgeStyle,
): ChunkView {
  const geo = buildEntityGeometryRange(grid, bounds, edgeStyle);
  const mesh = new THREE.Mesh(geo.faces, faceMat);
  const lines = makeFatLines(geo.edges, lineMat);
  const group = new THREE.Group();
  group.add(mesh, lines);
  const st = chunkStats(grid, bounds);
  group.visible = st.hasCells;
  return { group, mesh, lines, bounds, sig: st.sig, edgeStyle };
}

function makeStructureBody(
  grid: typeof tank.hull,
  lineMat: LineMaterial,
  singleChunk = false,
  edgeStyle: EdgeStyle = 'cells',
): StructureBody {
  const group = new THREE.Group();
  const full: CellBounds = {
    x0: 0, y0: 0, z0: 0,
    x1: grid.size.x - 1, y1: grid.size.y - 1, z1: grid.size.z - 1,
  };
  const chunks = (singleChunk ? [full] : structureChunks(grid.size)).map((bounds) => {
    const c = makeChunkView(grid, bounds, lineMat, edgeStyle);
    group.add(c.group);
    return c;
  });
  return { group, chunks, rev: grid.rev, grid };
}

function logChunkRebuild(label: string, bounds: CellBounds, start: number): void {
  rebuilds++;
  if (!perfSampling) return;
  rebuildLog.push({
    label,
    size: [
      bounds.x1 - bounds.x0 + 1,
      bounds.y1 - bounds.y0 + 1,
      bounds.z1 - bounds.z0 + 1,
    ],
    ms: performance.now() - start,
    t: start,
  });
  if (rebuildLog.length > 300) rebuildLog.shift();
}

function rebuildChunk(
  c: ChunkView,
  grid: typeof tank.hull,
  label: string,
): void {
  if (rebuildBudget <= 0) return;
  const start = performance.now();
  const geo = buildEntityGeometryRange(grid, c.bounds, c.edgeStyle);
  c.mesh.geometry.dispose();
  c.lines.geometry.dispose();
  c.mesh.geometry = geo.faces;
  updateFatLines(c.lines, geo.edges);
  rebuildBudget -= performance.now() - start;
  logChunkRebuild(label, c.bounds, start);
}

function refreshStructureBody(
  body: StructureBody,
  grid: typeof tank.hull,
  label: string,
): void {
  if (body.rev === grid.rev && body.grid === grid) return;
  for (const c of body.chunks) {
    if (rebuildBudget <= 0) return;
    const st = chunkStats(grid, c.bounds);
    c.group.visible = st.hasCells;
    if (st.sig === c.sig) continue;
    rebuildChunk(c, grid, label);
    c.sig = st.sig;
  }
  body.rev = grid.rev;
  body.grid = grid;
}

const playerEdgeMat = world.mode !== 'ffa' ? teamAllyMat : edgeMat;
const hull = makeBody(tank.hull, playerEdgeMat);
const turret = makeBody(tank.turret, playerEdgeMat);
const mpPlayerMats = new Map<number, LineMaterial>();
function mpPlayerMat(color: number): LineMaterial {
  let mat = mpPlayerMats.get(color);
  if (!mat) {
    mat = makeLineMaterial(color, 2.4);
    mpPlayerMats.set(color, mat);
  }
  return mat;
}
turret.group.position.set(tank.turretPivot.x, tank.turretPivot.y, tank.turretPivot.z);
// real turret order: yaw about the vertical, THEN pitch about the traversed
// horizontal axis. Default XYZ Euler order couples them wrongly (F1).
turret.group.rotation.order = 'YXZ';
hull.group.add(turret.group);
scene.add(hull.group);

// --- M3: structures, rubble, chunks -----------------------------------------
let rebuilds = 0;
const structureBodies = new Map<number, StructureBody>();
const structureMat = (kind: string): LineMaterial =>
  kind === 'depot' ? depotEdgeMat
    : kind === 'scan' || kind === 'beacon' ? scanEdgeMat
      : objectEdgeMat;
/** Trees join the silhouette pass; rock clusters keep their block seams for
 * readable facets. Built walls only need their outline, which cuts their line
 * count by roughly an order of magnitude. */
const structureEdgeStyle = (kind: string): EdgeStyle =>
  kind === 'rocks' ? 'cells' : 'silhouette';
for (const s of world.structures) {
  // Indestructible maze walls never rebuild, so keep each wall in one chunk.
  const b = makeStructureBody(s.grid, structureMat(s.kind), s.indestructible === true, structureEdgeStyle(s.kind));
  b.group.position.set(s.x, 0, s.z);
  scene.add(b.group);
  structureBodies.set(s.id, b);
}
const rubbleMat = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });
const rubbleEdgeMat = makeLineMaterial(0x1d7a3a, 1.2);
let rubbleMesh = new THREE.Mesh(new THREE.BufferGeometry(), rubbleMat);
let rubbleLines = makeFatLinesFromPositions(new Float32Array(6), rubbleEdgeMat);
// empty initial geometry has a NaN bounding sphere; never cull these
rubbleMesh.frustumCulled = false;
rubbleLines.frustumCulled = false;
scene.add(rubbleMesh, rubbleLines);
let rubbleRev = -1;
let rubbleRebuildAt = 0;
const chunkGroups = new Map<number, LineSegments2>();
const mineArmingMat = makeLineMaterial(0x39ff6b, 1.4, { transparent: true, opacity: 0.4 });
const mineArmedMat = makeLineMaterial(0xffaa33, 2.0);
const MINE_GEOMETRY = (() => {
  const pos: number[] = [];
  const apex = [0, 0.8, 0];
  const ring = [[0.62, 0.1, 0], [0, 0.1, 0.62], [-0.62, 0.1, 0], [0, 0.1, -0.62]];
  for (const p of ring) pos.push(apex[0], apex[1], apex[2], p[0], p[1], p[2]);
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % ring.length];
    pos.push(a[0], a[1], a[2], b[0], b[1], b[2]);
  }
  return new Float32Array(pos);
})();
const mineGroups = new Map<number, { lines: LineSegments2; armed: boolean }>();
const fenceGroups = new Map<number, LineSegments2>();
const fenceMat = makeLineMaterial(0x39ff6b, 1.2, { transparent: true, opacity: 0.6 });
const gateMat = makeLineMaterial(0x35e0ff, 1.5, { transparent: true, opacity: 0.55 });
const lavaMat = makeLineMaterial(0xff3b2f, 3.6, { transparent: true, opacity: 0.8 });
const lavaFillMat = new THREE.MeshBasicMaterial({
  color: 0xff3b2f,
  transparent: true,
  opacity: 0.12,
  side: THREE.DoubleSide,
  depthWrite: false,
  fog: false,
});
const lavaLines = makeFatLinesFromPositions(new Float32Array(6), lavaMat);
const lavaFill = new THREE.Mesh(new THREE.BufferGeometry(), lavaFillMat);
lavaFill.frustumCulled = false;
scene.add(lavaLines, lavaFill);
let lavaKey = '';
let emberAcc = 0;

// caltrops: amber spike field, rebuilt only when the deployed set changes.
const caltropMat = makeLineMaterial(0xffb84d, 2.0, { transparent: true, opacity: 0.85, fog: false });
const caltropFillMat = new THREE.MeshBasicMaterial({
  color: 0xffb84d,
  transparent: true,
  opacity: 0.02,
  side: THREE.DoubleSide,
  depthWrite: false,
  fog: false,
});
const caltropLines = makeFatLinesFromPositions(new Float32Array(6), caltropMat);
const caltropFill = new THREE.Mesh(new THREE.BufferGeometry(), caltropFillMat);
caltropFill.frustumCulled = false;
scene.add(caltropLines, caltropFill);
let caltropKey = '';
const caltropNoise = (n: number): number => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

// TDM base pads: green friendly, red enemy, with a tall locator beam.
const baseAllyMat = makeLineMaterial(0x39ff6b, 2.2, { transparent: true, opacity: 0.5, fog: false });
const baseEnemyMat = makeLineMaterial(0xff4433, 2.2, { transparent: true, opacity: 0.5, fog: false });
const repairAllyMat = makeLineMaterial(0x39ff6b, 1.6, { transparent: true, opacity: 0.3, fog: false });
const repairEnemyMat = makeLineMaterial(0xff4433, 1.6, { transparent: true, opacity: 0.3, fog: false });
for (const b of world.bases) {
  const pos: number[] = [];
  for (const stage of b.stages) {
    const r = stage.radius;
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const c = ((i + 1) / 48) * Math.PI * 2;
      pos.push(
        stage.x + Math.sin(a) * r, 0.08, stage.z + Math.cos(a) * r,
        stage.x + Math.sin(c) * r, 0.08, stage.z + Math.cos(c) * r,
      );
    }
  }
  const final = b.stages[b.stages.length - 1];
  pos.push(final.x, 0.08, final.z, final.x, 12, final.z);
  pos.push(final.x - 1, 12, final.z, final.x + 1, 12, final.z);
  pos.push(final.x, 12, final.z - 1, final.x, 12, final.z + 1);
  scene.add(makeFatLinesFromPositions(new Float32Array(pos), b.team === 0 ? baseAllyMat : baseEnemyMat));

  const repair: number[] = [];
  const rr = b.repairRadius;
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    const c = ((i + 1) / 32) * Math.PI * 2;
    repair.push(
      b.repairX + Math.sin(a) * rr, 0.07, b.repairZ + Math.cos(a) * rr,
      b.repairX + Math.sin(c) * rr, 0.07, b.repairZ + Math.cos(c) * rr,
    );
  }
  repair.push(
    b.repairX - 1.4, 0.09, b.repairZ, b.repairX + 1.4, 0.09, b.repairZ,
    b.repairX, 0.09, b.repairZ - 1.4, b.repairX, 0.09, b.repairZ + 1.4,
  );
  scene.add(makeFatLinesFromPositions(new Float32Array(repair), b.team === 0 ? repairAllyMat : repairEnemyMat));
}

// M8: screen shake + ion-storm aurora
let shakeAmp = 0;
const auroraPos = new Float32Array(3 * 24 * 6);
const auroraMat = makeLineMaterial(0x35e0ff, 1.1, { transparent: true, opacity: 0.5, fog: false });
const aurora = makeFatLinesFromPositions(auroraPos, auroraMat);
aurora.visible = false;
scene.add(aurora);
let meteorAcc = 0;

// --- M5: enemy tanks, missiles, bomber, telegraphs, AI debug overlay --------
interface EnemyBody {
  hull: Body;
  turret: Body;
  turretMats?: { active: LineMaterial; dim: LineMaterial };
  /** Hysteresis state: once visible, stay visible a little farther away. */
  shown?: boolean;
}
const enemyBodies = new Map<number, EnemyBody>();
const missileGroups = new Map<number, LineSegments2>();
const droneGroups = new Map<number, LineSegments2>();
const DRONE_GEOMETRY = new Float32Array([
  -1.4, 0, 0, 1.4, 0, 0,
  0, 0, -1.4, 0, 0, 1.4,
  -1.4, 0, 0.8, 0, 0.5, 1.4,
  1.4, 0, 0.8, 0, 0.5, 1.4,
  0, 0, 0, 0, 1, 0,
]);
let bomberGroup: LineSegments2 | null = null;
// Player bomber impact marker: ring + cross at the exact predicted landing point.
const BOMBSIGHT_GEOMETRY = (() => {
  const pos: number[] = [];
  const r = 2;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const b = ((i + 1) / 24) * Math.PI * 2;
    pos.push(
      Math.sin(a) * r, 0, Math.cos(a) * r,
      Math.sin(b) * r, 0, Math.cos(b) * r,
    );
  }
  pos.push(-2.8, 0, 0, 2.8, 0, 0, 0, 0, -2.8, 0, 0, 2.8);
  return new Float32Array(pos);
})();
const bomberSightMat = makeLineMaterial(0xff4433, 2.4, { transparent: true, opacity: 0.9, fog: false });
const bomberSight = makeFatLinesFromPositions(BOMBSIGHT_GEOMETRY, bomberSightMat);
bomberSight.visible = false;
scene.add(bomberSight);
const BOMB_GEOMETRY = new Float32Array([
  -0.35, 0.15, 0, 0.35, 0.15, 0,
  0, 0.15, -0.35, 0, 0.15, 0.35,
  0, 0.55, 0, 0, -0.85, 0,
]);
const bombMat = makeLineMaterial(0xffaa33, 2.2, { fog: false });
const bombGroups = new Map<string, LineSegments2>();
const METEOR_STREAK_GEOMETRY = new Float32Array([0, 0, 0, 0, 0, -1]);
const meteorMat = makeLineMaterial(0xffb347, 3.2, { fog: false });
const meteorGroups = new Map<string, LineSegments2>();

// --- final kill-streak: top-down artillery target reticle -------------------
const ARTILLERY_ZONE_RADIUS = ARTILLERY_SPREAD + ARTILLERY_BLAST_RADIUS;
const ARTILLERY_CAM_HEIGHT = 340;
const ARTILLERY_RETICLE_GEOMETRY = (() => {
  const pos: number[] = [];
  const ring = (cx: number, cz: number, r: number, segs: number) => {
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const b = ((i + 1) / segs) * Math.PI * 2;
      pos.push(
        cx + Math.sin(a) * r, 0, cz + Math.cos(a) * r,
        cx + Math.sin(b) * r, 0, cz + Math.cos(b) * r,
      );
    }
  };
  ring(0, 0, ARTILLERY_ZONE_RADIUS, 48);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    ring(Math.sin(a) * ARTILLERY_SPREAD, Math.cos(a) * ARTILLERY_SPREAD, ARTILLERY_BLAST_RADIUS, 20);
  }
  pos.push(-3, 0, 0, 3, 0, 0, 0, 0, -3, 0, 0, 3);
  return new Float32Array(pos);
})();
const artillerySightMat = makeLineMaterial(0xffaa33, 2.2, { transparent: true, opacity: 0.9, fog: false });
const artillerySight = makeFatLinesFromPositions(ARTILLERY_RETICLE_GEOMETRY, artillerySightMat);
artillerySight.visible = false;
scene.add(artillerySight);

// Tactical pointer: only the artillery view consumes it, so ordinary clicks
// on menus never queue a strike.
const pointer = { x: 0, y: 0, has: false, click: false, cancel: false };
renderer.domElement.addEventListener('pointermove', (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  pointer.has = true;
});
renderer.domElement.addEventListener('pointerdown', (e) => {
  if (e.button === 0) pointer.click = true;
});
window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape') pointer.cancel = true;
});
let artilleryCamActive = false;
const artilleryRay = new THREE.Raycaster();
const artilleryNdc = new THREE.Vector2();
const artilleryGround = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const artilleryHit = new THREE.Vector3();
let debugAi = false;
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyX') debugAi = !debugAi;
});
const debugPos = new Float32Array(4096);
const debugLines = makeFatLinesFromPositions(
  new Float32Array(6),
  makeLineMaterial(0xff4433, 1.0, { transparent: true, opacity: 0.7 }),
);
debugLines.visible = false;
scene.add(debugLines);

// line-of-fire: predicted trajectory + impact tick (user direction 2026-11-25)
const trajMat = makeLineMaterial(0x1d7a3a, 0.9, { transparent: true, opacity: 0.5 });
const trajPos = new Float32Array(18);
const trajLines = makeFatLinesFromPositions(trajPos, trajMat);
scene.add(trajLines);

const hud = createHud();
hud.selfDestructButton.addEventListener('click', requestSelfDestruct);
let lastBombBlip = -1e9;
const scanPulses: { x: number; z: number; born: number }[] = [];
let matchReported = false;
const killfeed: { text: string; born: number }[] = [];
// incoming-damage bearing is driven by the sim's last-attacker record, not by
// where a shell happened to land.
const THREAT_TICKS = Math.ceil((THREAT_DISPLAY_MS / 1000) * 60);

/** Direction to the last thing that actually shot the player, from the sim's
 * attacker record. Impact position is deliberately not used. */
function playerThreatBearing(): { angle: number; progress: number } | null {
  if (!tank.alive) return null;
  const threat = world.threats.get(localTankId);
  if (!threat || threat.from === localTankId) return null;
  const age = world.tick - threat.tick;
  if (age < 0 || age > THREAT_TICKS) return null;
  const source = world.lastHitSource.get(localTankId);
  if (source !== 'shell' && source !== 'missile' && source !== 'bomb') return null;
  const attacker = world.tanks.find((t) => t.id === threat.from);
  const known = world.awareness.get(localTankId)?.get(threat.from);
  const ax = attacker?.x ?? known?.x;
  const az = attacker?.z ?? known?.z;
  if (ax === undefined || az === undefined) return null;
  return {
    angle: radarBearing(ax - tank.x, az - tank.z, radarViewHeading(tank.heading, tank.turretYaw)),
    progress: age / THREAT_TICKS,
  };
}

// local leaderboard + results screen (5g)
const SCORES_KEY = 'vectorzone-scores';
interface ScoreRow { score: number; date: string }
function loadScores(): ScoreRow[] {
  try {
    return JSON.parse(localStorage.getItem(SCORES_KEY) ?? '[]') as ScoreRow[];
  } catch {
    return [];
  }
}
function showGameOver(): void {
  const P = PALETTES[settings.palette % PALETTES.length];
  const el = document.createElement('div');
  el.id = 'gameover';
  if (mp && world.mode === 'tdm') {
    const green = world.teamScores[0];
    const red = world.teamScores[1];
    const captured = world.matchWinner !== null;
    const winner = captured ? world.matchWinner! : green > red ? 0 : red > green ? 1 : -1;
    el.style.color = winner === 1 ? '#ff4433' : '#39ff6b';
    const title = document.createElement('h1');
    title.textContent = captured
      ? `${winner === 0 ? 'GREEN' : 'RED'} CAPTURED ${winner === 0 ? 'RED' : 'GREEN'} BASE`
      : winner === 0 ? 'GREEN TEAM WINS' : winner === 1 ? 'RED TEAM WINS' : 'DRAW';
    const final = document.createElement('p');
    final.className = 'final';
    final.textContent = `GREEN ${green} · RED ${red}`;
    el.append(title, final);
    if (webrtcMode === 'host') {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'REMATCH';
      button.onclick = () => mp?.rematch();
      el.append(button);
    } else {
      const wait = document.createElement('p');
      wait.className = 'hint';
      wait.textContent = 'WAITING FOR HOST TO REMATCH';
      el.append(wait);
    }
    document.body.append(el);
    return;
  }
  if (mp) {
    const rows = [...mpPlayerMap.values()].sort((a, b) => b.score - a.score || b.kills - a.kills || a.id - b.id);
    const title = document.createElement('h1');
    title.textContent = 'MATCH COMPLETE';
    el.append(title);
    const table = document.createElement('table');
    const head = document.createElement('tr');
    for (const label of ['PLAYER', 'SCORE', 'K / D', 'STREAK']) {
      const th = document.createElement('th');
      th.textContent = label;
      head.append(th);
    }
    table.append(head);
    for (const row of rows) {
      const tr = document.createElement('tr');
      if (row.id === localTankId) tr.className = 'me';
      const name = document.createElement('td');
      name.textContent = row.id === localTankId ? `${row.name} (YOU)` : row.name;
      const score = document.createElement('td');
      score.textContent = String(row.score).padStart(6, '0');
      const kd = document.createElement('td');
      kd.textContent = `${row.kills} / ${row.deaths}`;
      const streak = document.createElement('td');
      streak.textContent = row.streak > 0 ? `x${row.streak}` : '—';
      tr.append(name, score, kd, streak);
      table.append(tr);
    }
    el.append(table);
    if (webrtcMode === 'host') {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'REMATCH';
      button.onclick = () => mp?.rematch();
      el.append(button);
    } else {
      const wait = document.createElement('p');
      wait.className = 'hint';
      wait.textContent = 'WAITING FOR HOST TO REMATCH';
      el.append(wait);
    }
    document.body.append(el);
    return;
  }
  if (world.mode === 'tdm') {
    const g = world.teamScores[0];
    const r = world.teamScores[1];
    const captured = world.matchWinner !== null && world.rules.objective === 'capture';
    const winner = world.matchWinner !== null ? world.matchWinner : g > r ? 0 : r > g ? 1 : -1;
    el.style.color = winner === 1 ? '#ff4433' : '#39ff6b';
    const title = captured
      ? `${winner === 0 ? 'GREEN' : 'RED'} CAPTURED ${winner === 0 ? 'RED' : 'GREEN'} BASE`
      : world.rules.objective === 'score'
        ? `${winner === 0 ? 'GREEN' : winner === 1 ? 'RED' : 'NOBODY'} WINS THE KILL RACE`
        : winner === 0 ? 'GREEN TEAM WINS' : winner === 1 ? 'RED TEAM WINS' : 'DRAW';
    el.innerHTML =
      `<h1>${title}</h1>` +
      `<p class="final"><span style="color:#39ff6b">GREEN ${g}</span> · <span style="color:#ff4433">RED ${r}</span></p>` +
      `<p class="hint">PRESS R TO RESTART</p>`;
    document.body.append(el);
    return;
  }
  const rows = loadScores();
  rows.push({ score: world.score, date: new Date().toISOString().slice(0, 10) });
  rows.sort((a, b) => b.score - a.score);
  const top = rows.slice(0, 5);
  try {
    localStorage.setItem(SCORES_KEY, JSON.stringify(top));
  } catch { /* private mode */ }
  el.style.color = P.hud;
  const wiped = world.rules.lives > 0 && world.lives <= 0;
  const title = world.mode === 'coop'
    ? (wiped ? `OVERRUN AT WAVE ${world.wave}` : `SURVIVED TO WAVE ${world.wave}`)
    : wiped ? 'GAME OVER' : 'MATCH COMPLETE';
  el.innerHTML =
    `<h1>${title}</h1>` +
    `<p class="final">SCORE ${String(world.score).padStart(6, '0')}</p>` +
    `<table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>` +
    top.map((r, i) => `<tr${r.score === world.score && r.date === new Date().toISOString().slice(0, 10) ? ' class="me"' : ''}><td>${i + 1}</td><td>${String(r.score).padStart(6, '0')}</td><td>${r.date}</td></tr>`).join('') +
    `</table>` +
    `<p class="hint">PRESS R TO RESTART</p>`;
  document.body.append(el);
}
window.addEventListener('keydown', (e) => {
  if (e.code !== 'KeyR' || world.phase !== 'over') return;
  if (mp) {
    if (webrtcMode === 'host') mp.rematch();
  } else {
    location.reload();
  }
});

function missileGeometry(): THREE.BufferGeometry {
  // local +Z: long body, pointed nose, swept fins, exhaust
  const p = [
    0, 0, 2.2, 0, 0, -1.6,
    0, 0, 2.2, -0.45, 0, 1.2,
    0, 0, 2.2, 0.45, 0, 1.2,
    0, 0, 2.2, 0, 0.45, 1.2,
    0, 0, 2.2, 0, -0.45, 1.2,
    -0.45, 0, 1.2, -0.9, 0, 0.2,
    0.45, 0, 1.2, 0.9, 0, 0.2,
    0, 0.45, 1.2, 0, 0.9, 0.2,
    0, -0.45, 1.2, 0, -0.9, 0.2,
    -0.9, 0, 0.2, -0.9, 0, -0.7,
    0.9, 0, 0.2, 0.9, 0, -0.7,
    0, 0.9, 0.2, 0, 0.9, -0.7,
    0, -0.9, 0.2, 0, -0.9, -0.7,
    0, 0, -1.6, 0, 0, -2.6,
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  return g;
}

// A small solid core keeps the missile readable when its wireframe is viewed
// exactly nose-on and collapses toward a single pixel.
const missileCoreGeo = new THREE.ConeGeometry(0.28, 1.4, 4);
missileCoreGeo.rotateX(Math.PI / 2);

function missileMarkerTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d')!;
  x.clearRect(0, 0, 64, 64);
  x.strokeStyle = '#ffaa33';
  x.lineWidth = 5;
  x.beginPath();
  x.moveTo(32, 5);
  x.lineTo(59, 32);
  x.lineTo(32, 59);
  x.lineTo(5, 32);
  x.closePath();
  x.stroke();
  x.fillStyle = '#fff3c4';
  x.fillRect(27, 27, 10, 10);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const missileMarkerMat = new THREE.SpriteMaterial({
  map: missileMarkerTexture(),
  transparent: true,
  fog: false,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});

function bomberGeometry(): THREE.BufferGeometry {
  // a basic aeroplane, not a saucer (user direction 2026-11-25):
  // fuselage, straight wings, tailplane, fin
  const p = [
    0, 0, -2.4, 0, 0, 2.4, // fuselage
    0, 0.25, 1.5, 0, 0.25, 2.1, // nose tick
    -3.2, 0, 0.2, 3.2, 0, 0.2, // main wing
    -3.2, 0, 0.2, -3.2, 0.3, 0.0, // wingtip fences
    3.2, 0, 0.2, 3.2, 0.3, 0.0,
    -1.2, 0, -2.1, 1.2, 0, -2.1, // tailplane
    0, 0, -2.2, 0, 0.9, -2.3, // fin
    0, 0.9, -2.3, 0, 0.5, -1.7,
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  return g;
}

// Rigid gun mount (F1 fix): the camera is the turret transform composed with
// a fixed local offset — exactly as if parented to the gun. It swings with
// yaw AND pitch, so aim and view can never disagree.
const GUN_EYE = new THREE.Vector3(0, tank.turret.size.y * BLOCK_SIZE + 0.25, -0.9);
// three cameras look down their -Z; our gun points +Z, hence the half-turn.
const Q_HALF_TURN = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);

bindInput();

// Audio starts only after a user gesture. UI clicks use the same gesture to
// unlock the context and play the first blip.
window.addEventListener('pointerdown', () => audio.unlock(), { passive: true });
window.addEventListener('keydown', () => audio.unlock());
document.addEventListener('click', (e) => {
  const el = e.target instanceof Element ? e.target.closest('button') : null;
  if (el) audio.ui('click');
});
document.addEventListener('pointerover', (e) => {
  const el = e.target instanceof Element ? e.target.closest('button') : null;
  if (el && !(el as HTMLButtonElement).disabled) audio.ui('hover');
}, { passive: true });
document.addEventListener('change', (e) => {
  if (e.target instanceof HTMLSelectElement) audio.ui('select');
});
document.addEventListener('visibilitychange', () => audio.setHidden(document.hidden));

// --- touch controls (phones/tablets) -------------------------------------
const touchRoot = document.createElement('div');
touchRoot.id = 'touch-controls';
touchRoot.hidden = true;
const touchEnabled = params.get('touch') === '1'
  || window.matchMedia('(pointer: coarse)').matches
  || navigator.maxTouchPoints > 0;
const touchPowerButtons: HTMLButtonElement[] = [];
let touchDeployButton: HTMLButtonElement | null = null;

const makeStick = (kind: 'drive' | 'aim'): HTMLDivElement => {
  const base = document.createElement('div');
  base.className = `touch-stick touch-${kind}`;
  const knob = document.createElement('div');
  knob.className = 'touch-knob';
  base.append(knob);
  let active = false;
  let pointerId = -1;
  const update = (e: PointerEvent): void => {
    const rect = base.getBoundingClientRect();
    const radius = Math.max(1, rect.width / 2);
    let dx = (e.clientX - (rect.left + radius)) / radius;
    let dy = (e.clientY - (rect.top + radius)) / radius;
    const len = Math.hypot(dx, dy);
    if (len > 1) {
      dx /= len;
      dy /= len;
    }
    const dead = 0.12;
    dx = Math.abs(dx) < dead ? 0 : dx;
    dy = Math.abs(dy) < dead ? 0 : dy;
    knob.style.transform = `translate(${dx * radius * 0.55}px, ${dy * radius * 0.55}px)`;
    if (kind === 'drive') setTouchAxes({ throttle: -dy, turn: -dx });
    else setTouchAxes({ turretYaw: -dx, gunPitch: -dy });
  };
  const reset = (): void => {
    active = false;
    pointerId = -1;
    knob.style.transform = 'translate(0, 0)';
    if (kind === 'drive') setTouchAxes({ throttle: 0, turn: 0 });
    else setTouchAxes({ turretYaw: 0, gunPitch: 0 });
  };
  base.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    active = true;
    pointerId = e.pointerId;
    try { base.setPointerCapture(e.pointerId); } catch { /* synthetic/lost pointer */ }
    update(e);
  });
  base.addEventListener('pointermove', (e) => {
    if (!active || e.pointerId !== pointerId) return;
    e.preventDefault();
    update(e);
  });
  const release = (e: PointerEvent): void => {
    if (e.pointerId !== pointerId) return;
    e.preventDefault();
    reset();
  };
  base.addEventListener('pointerup', release);
  base.addEventListener('pointercancel', release);
  base.addEventListener('lostpointercapture', release);
  return base;
};

const makeTouchButton = (
  label: string,
  className: string,
  onDown: () => void,
  onUp: () => void,
): HTMLButtonElement => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.className = className;
  button.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    try { button.setPointerCapture(e.pointerId); } catch { /* synthetic/lost pointer */ }
    onDown();
  });
  const release = (e: PointerEvent): void => {
    e.preventDefault();
    e.stopPropagation();
    onUp();
  };
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
  return button;
};

const makeKeyButton = (label: string, code: string, className = ''): HTMLButtonElement =>
  makeTouchButton(
    label,
    className,
    () => window.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true })),
    () => window.dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true })),
  );

if (touchEnabled) {
  document.body.classList.add('touch');
  const drive = makeStick('drive');
  const aim = makeStick('aim');

  const powerups = document.createElement('div');
  powerups.className = 'touch-powerups';
  const powerLabels = ['MISSILE', 'SUPER', 'BOMBER', 'ARTY'];
  for (let i = 1; i <= 4; i++) {
    const button = makeKeyButton(powerLabels[i - 1], `Digit${i}`, 'touch-power');
    button.title = `${i}: ${powerLabels[i - 1]}`;
    touchPowerButtons.push(button);
    powerups.append(button);
  }
  const driveCluster = document.createElement('div');
  driveCluster.className = 'touch-cluster';
  driveCluster.append(powerups, drive);

  const fire = makeTouchButton(
    'FIRE',
    'touch-fire',
    () => setTouchButton('fire', true),
    () => setTouchButton('fire', false),
  );
  const deploy = makeTouchButton(
    'DEPLOY',
    'touch-deploy',
    () => setTouchButton('deploy', true),
    () => setTouchButton('deploy', false),
  );
  touchDeployButton = deploy;
  const view = makeKeyButton('VIEW', 'KeyC', 'touch-view');
  const actionRow = document.createElement('div');
  actionRow.className = 'touch-action-row';
  actionRow.append(deploy, view);

  const menu = document.createElement('button');
  menu.type = 'button';
  menu.className = 'touch-menu';
  menu.textContent = 'MENU';
  menu.title = 'Pause / options';
  menu.onclick = () => openPauseMenu('pause');

  const fullscreen = document.createElement('button');
  fullscreen.type = 'button';
  fullscreen.className = 'touch-fullscreen';
  fullscreen.textContent = '⛶';
  fullscreen.title = 'Fullscreen';
  if (typeof document.documentElement.requestFullscreen !== 'function') {
    fullscreen.textContent = 'HOME';
    fullscreen.title = 'Add to Home Screen for fullscreen';
    fullscreen.onclick = () => hud.alert('ADD TO HOME SCREEN FOR FULLSCREEN');
  } else {
    fullscreen.onclick = () => {
      if (document.fullscreenElement) {
        void document.exitFullscreen?.();
        return;
      }
      const root = document.documentElement;
      void root.requestFullscreen?.({ navigationUI: 'hide' }).then(() => {
        void screen.orientation?.lock?.('landscape').catch(() => { /* unsupported */ });
      }).catch(() => { /* unsupported */ });
    };
  }
  const topRow = document.createElement('div');
  topRow.className = 'touch-top-row';
  topRow.append(menu, fullscreen);

  const orders = document.createElement('div');
  orders.className = 'touch-orders';
  orders.hidden = world.mode !== 'tdm';
  orders.append(
    makeKeyButton('FOLLOW', 'KeyF', 'touch-order'),
    makeKeyButton('CAPTURE', 'KeyG', 'touch-order'),
    makeKeyButton('DEFEND', 'KeyH', 'touch-order'),
  );

  const aimCluster = document.createElement('div');
  aimCluster.className = 'touch-cluster';
  aimCluster.append(topRow, actionRow, fire, aim);
  touchRoot.append(driveCluster, orders, aimCluster);
  document.body.append(touchRoot);
  const rotateHint = document.createElement('div');
  rotateHint.id = 'rotate-hint';
  rotateHint.textContent = 'ROTATE TO LANDSCAPE';
  document.body.append(rotateHint);
}

// --- M2: arena scenery, solids, pooled smoke --------------------------------
const scen = buildScenery(scene);
let grid = scen.makeGrid(PALETTES[0].gridCenter, PALETTES[0].grid);
scene.add(grid);
const smoke = new ParticlePool(1024, false);
scene.add(smoke.object);
let smokeAcc = 0;

// --- M4: post chain, palettes, settings -------------------------------------
const post = createPost(renderer, scene, camera);
const tint = {
  tracer: [0.6, 1, 0.7] as number[],
  spark: [0.2, 0.9, 0.4] as number[],
  hazard: [1, 0.35, 0.1] as number[],
  scorch: [0.45, 0.22, 0.08] as number[],
  smoke: [0.1, 0.35, 0.16] as number[],
};
const aa = new AmbientAa();

let activeMap = settings.map;
let activeMode = settings.mode;
let activeAbility = settings.ability;
let chase = settings.startChase;
let chasePreference = settings.startChase;
let gameStarted = false;
let playerSquadOrder: 'follow' | 'capture' | 'defend' | null = null;

function applySettings(s: Settings): void {
  setBindings(s.bindings);
  if (s.map !== activeMap) {
    saveSettings(s);
    if (gameStarted) {
      activeMap = s.map;
      location.reload();
    }
    return;
  }
  if (s.mode !== activeMode) {
    saveSettings(s);
    if (gameStarted) {
      activeMode = s.mode;
      location.reload();
    }
    return;
  }
  if (s.ability !== activeAbility) {
    activeAbility = s.ability;
    if (!gameStarted && s.rules.abilities && PLAYABLE_ABILITY_IDS.includes(s.ability)) {
      world.abilities.set(0, createAbilityRuntime(s.ability));
    }
    saveSettings(s);
    return;
  }
  const P = PALETTES[s.palette % PALETTES.length];
  if (s.startChase !== chasePreference) {
    chasePreference = s.startChase;
    chase = s.startChase;
  }
  world.hardMode = s.hardMode || (demoMode && s.director);
  audio.setVolumes(s.volMaster, s.volSfx);
  camera.fov = s.fov;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2) * s.res);
  renderer.setSize(window.innerWidth, window.innerHeight);
  post.resize(window.innerWidth, window.innerHeight);
  const lineRes = renderer.getDrawingBufferSize(new THREE.Vector2());
  setLineResolution(lineRes.x, lineRes.y, renderer.getPixelRatio());
  edgeMat.color.setHex(P.world);
  objectEdgeMat.color.setHex(P.world);
  effectEdgeMat.color.setHex(P.world);
  rubbleEdgeMat.color.setHex(P.rubble);
  trajMat.color.setHex(P.dim);
  scen.mountainMat.color.setHex(P.dim);
  scen.volcanoMat.color.setHex(P.dim);
  scen.moonMat.color.setHex(P.moon);
  scen.starMat.color.setHex(P.moon);
  scen.setSky(P.skyTop, P.skyHorizon);
  scen.groundMat.color.setHex(P.ground);
  scen.mountainFaceMat.color.setHex(P.mountain);
  scen.volcanoFaceMat.color.setHex(P.volcano);
  sceneFog.color.setHex(P.skyHorizon);
  (scene.background as THREE.Color).setHex(P.skyTop);
  scene.remove(grid);
  grid.geometry.dispose();
  (grid.material as THREE.Material).dispose();
  grid = scen.makeGrid(P.gridCenter, P.grid);
  scene.add(grid);
  const c = new THREE.Color(P.world);
  tint.tracer = [c.r * 0.7 + 0.2, c.g * 0.7 + 0.2, c.b * 0.7 + 0.2];
  tint.spark = [c.r * 0.4, c.g * 0.9, c.b * 0.5];
  tint.hazard = P.hazard;
  tint.scorch = [P.hazard[0] * 0.45, P.hazard[1] * 0.45, P.hazard[2] * 0.45];
  const d = new THREE.Color(P.dim);
  tint.smoke = [d.r * 0.6, d.g * 0.6, d.b * 0.6];
  stats.style.color = P.hud;
  stats.style.textShadow = `0 0 6px ${P.hud}99`;
  document.getElementById('alerts')!.style.color = P.hud;
  post.bloom.strength = s.bloom;
  const u = post.crt.uniforms;
  u.uScan.value = 0.22 * s.crt;
  u.uVignette.value = 0.6 * s.crt;
  u.uBarrel.value = 0.06 * s.crt;
  u.uPersist.value = s.safe ? 0 : 0.3 * s.crt;
  u.uRoll.value = s.safe ? 0 : 0.08 * s.crt;
  u.uSafe.value = s.safe ? 1 : 0;
  faceMat.visible = !s.wireframe;
  rubbleMat.visible = !s.wireframe;
  if (!s.mouseAim && !(demoMode && s.director && !s.directorFirstPerson) && document.pointerLockElement) document.exitPointerLock();
  stats.style.display = s.showUi && s.devMode ? '' : 'none';
  debugAi = s.devMode;
  perfSampling = s.devMode || params.get('perf') === '1';
  applyUiVisibility();
  saveSettings(s);
}
const pauseMenu = document.createElement('div');
pauseMenu.id = 'pause-menu';
pauseMenu.hidden = true;
const pausePanel = document.createElement('div');
pausePanel.className = 'pause-panel';
const pauseTitle = document.createElement('h2');
const pauseSub = document.createElement('p');
pauseSub.className = 'pause-sub';
const pauseSettings = buildPanel(settings, PALETTES.map((p) => p.label), applySettings, demoMode);
const pauseActions = document.createElement('div');
pauseActions.className = 'pause-actions';
const resumeMatch = document.createElement('button');
resumeMatch.type = 'button';
resumeMatch.textContent = 'RESUME';
const leaveMatch = document.createElement('button');
leaveMatch.type = 'button';
leaveMatch.textContent = 'MAIN MENU';
const closeOptions = document.createElement('button');
closeOptions.type = 'button';
closeOptions.textContent = 'BACK';
pauseActions.append(resumeMatch, leaveMatch, closeOptions);
pausePanel.append(pauseTitle, pauseSub, pauseSettings, pauseActions);
pauseMenu.append(pausePanel);
document.body.append(pauseMenu);

let pauseMenuOpen = false;
let pauseMenuMode: 'pause' | 'options' = 'pause';
let pauseOpenedAt = 0;

function syncPauseMenu(): void {
  const inPlay = gameStarted && world.phase === 'play';
  const fromStart = pauseMenuMode === 'options';
  pauseTitle.textContent = fromStart ? 'OPTIONS' : (mp ? 'MENU' : 'PAUSED');
  pauseSub.textContent = fromStart
    ? 'SETTINGS'
    : mp ? 'MULTIPLAYER · GAME CONTINUES' : 'SIMULATION PAUSED';
  resumeMatch.hidden = fromStart || !inPlay;
  leaveMatch.hidden = fromStart || !inPlay;
  closeOptions.hidden = !fromStart;
}

function openPauseMenu(mode: 'pause' | 'options' = 'pause'): void {
  if (mode === 'pause' && (!gameStarted || world.phase !== 'play')) return;
  pauseMenuMode = mode;
  pauseMenuOpen = true;
  pauseOpenedAt = performance.now();
  pauseMenu.hidden = false;
  syncPauseMenu();
  window.dispatchEvent(new Event('blur'));
  consumeOneShots();
  pointer.cancel = true;
  if (document.pointerLockElement) document.exitPointerLock();
  if (!mp) {
    accumulator = 0;
    last = performance.now();
  }
}

function closePauseMenu(): void {
  if (!pauseMenuOpen) return;
  pauseMenuOpen = false;
  pauseMenu.hidden = true;
  consumeOneShots();
  window.dispatchEvent(new Event('blur'));
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  accumulator = 0;
  last = performance.now();
}

resumeMatch.onclick = closePauseMenu;
closeOptions.onclick = closePauseMenu;
leaveMatch.onclick = () => {
  const url = new URL(window.location.href);
  url.search = '';
  window.location.assign(url.toString());
};

let pointerWasLocked = false;
document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === renderer.domElement;
  if (locked) {
    pointerWasLocked = true;
    return;
  }
  if (!pointerWasLocked) return;
  pointerWasLocked = false;
  if (gameStarted && world.phase === 'play' && !pauseMenuOpen) openPauseMenu('pause');
});

window.addEventListener('keydown', (e) => {
  if (e.code !== 'Escape') return;
  if (document.pointerLockElement === renderer.domElement) {
    document.exitPointerLock();
    return;
  }
  if (world.artilleryAim !== null) {
    pointer.cancel = true;
    return;
  }
  if (!gameStarted) {
    if (pauseMenuOpen) closePauseMenu();
    return;
  }
  if (world.phase !== 'play') return;
  if (pauseMenuOpen) {
    // The same Escape that exited pointer lock may arrive just after the
    // pointerlockchange handler opened the menu; do not immediately close it.
    if (performance.now() - pauseOpenedAt > 250) closePauseMenu();
    return;
  }
  e.preventDefault();
  openPauseMenu('pause');
});
applySettings(settings);

// camera modes: periscope (rigid gun mount) / chase. C toggles.
// During a bomber run C switches between chase and under-belly bombsight.
let underBomber = false;

// Director camera: no-clip free flight for promo recording.
const directorCam = {
  active: false,
  pos: new THREE.Vector3(),
  yaw: 0,
  pitch: 0,
  keys: new Set<string>(),
  dragging: false,
};
const DIRECTOR_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'ShiftLeft', 'ShiftRight']);

// Optional mouse turret aiming. The command rate is capped below the full
// keyboard/button rate; the mouse sets a target and the turret slews to it.
let mouseAimYaw = 0;
let mouseAimPitch = 0;
let mouseAimReady = false;
const MOUSE_AIM_SENS = 0.0022;
const MOUSE_AIM_RATE = 0.6;

function initDirectorCamera(): void {
  directorCam.active = true;
  directorCam.pos.copy(camera.position);
  const e = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ');
  directorCam.yaw = e.y;
  directorCam.pitch = e.x;
}

function updateDirectorCamera(dt: number): void {
  if (pauseMenuOpen) return;
  if (!directorCam.active) initDirectorCamera();
  const speed = (directorCam.keys.has('ShiftLeft') || directorCam.keys.has('ShiftRight') ? 70 : 22) * dt;
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(directorCam.pitch, directorCam.yaw, 0, 'YXZ'));
  // Fly along the actual view direction, including pitch. The old code
  // flattened Y, which made W/S glide along the floor no matter where the
  // director was looking.
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(q).normalize();
  const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), directorCam.yaw);
  if (directorCam.keys.has('KeyW')) directorCam.pos.addScaledVector(forward, speed);
  if (directorCam.keys.has('KeyS')) directorCam.pos.addScaledVector(forward, -speed);
  if (directorCam.keys.has('KeyD')) directorCam.pos.addScaledVector(right, speed);
  if (directorCam.keys.has('KeyA')) directorCam.pos.addScaledVector(right, -speed);
  if (directorCam.keys.has('KeyE')) directorCam.pos.y += speed;
  if (directorCam.keys.has('KeyQ')) directorCam.pos.y -= speed;
  camera.position.copy(directorCam.pos);
  camera.quaternion.copy(q);
}

/**
 * Third-person chase: orbit behind the turret yaw and look along the gun
 * elevation, so the crosshair and the visible aim agree in both axes.
 */
function placeTurretChaseCamera(view: typeof playerView): void {
  const yaw = view.heading + view.turretYaw;
  const cp = Math.cos(view.gunPitch);
  camera.position.set(
    view.x - Math.sin(yaw) * 12.5,
    3.8,
    view.z - Math.cos(yaw) * 12.5,
  );
  camera.lookAt(
    camera.position.x + Math.sin(yaw) * cp,
    camera.position.y + Math.sin(view.gunPitch),
    camera.position.z + Math.cos(yaw) * cp,
  );
}

function applyUiVisibility(): void {
  const directorFree = demoMode && settings.director &&
    (!settings.directorFirstPerson || !tank.alive);
  const show = settings.showUi;
  if (hud.canvas) hud.canvas.style.display = show ? '' : 'none';
  const alerts = document.getElementById('alerts');
  if (alerts) alerts.style.display = show ? '' : 'none';
  if (hud.selfDestructButton) hud.selfDestructButton.style.display = show ? '' : 'none';
  if (typeof touchRoot !== 'undefined') touchRoot.hidden = !show || !gameStarted || world.phase === 'over' || directorFree || pauseMenuOpen;
  stats.style.display = show && settings.devMode ? '' : 'none';
}

function syncDirectorCheckboxes(): void {
  const d = document.getElementById('setting-director') as HTMLInputElement | null;
  const f = document.getElementById('setting-director-first') as HTMLInputElement | null;
  const u = document.getElementById('setting-ui') as HTMLInputElement | null;
  if (d) d.checked = settings.director;
  if (f) f.checked = settings.directorFirstPerson;
  if (u) u.checked = settings.showUi;
}

function toggleUi(): void {
  settings.showUi = !settings.showUi;
  saveSettings(settings);
  syncDirectorCheckboxes();
  applyUiVisibility();
}

function toggleDirectorFirstPerson(): void {
  if (!demoMode || !settings.director) return;
  settings.directorFirstPerson = !settings.directorFirstPerson;
  saveSettings(settings);
  syncDirectorCheckboxes();
  if (settings.directorFirstPerson && document.pointerLockElement) document.exitPointerLock();
}

function isTypingTarget(e: KeyboardEvent): boolean {
  const t = e.target as HTMLElement | null;
  const tag = t?.tagName;
  return tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA';
}

window.addEventListener('keydown', (e) => {
  if (isTypingTarget(e)) return;
  if (e.code === 'KeyU') {
    toggleUi();
    return;
  }
  if (e.code === 'KeyV') {
    toggleDirectorFirstPerson();
    return;
  }
  if (demoMode && settings.director && !settings.directorFirstPerson && DIRECTOR_KEYS.has(e.code)) {
    directorCam.keys.add(e.code);
    e.preventDefault();
  }
});
window.addEventListener('keyup', (e) => {
  directorCam.keys.delete(e.code);
});
window.addEventListener('blur', () => directorCam.keys.clear());

renderer.domElement.addEventListener('click', () => {
  if (demoMode) {
    if (!settings.director || settings.directorFirstPerson) return;
    void renderer.domElement.requestPointerLock?.();
    return;
  }
  if (!settings.mouseAim || !gameStarted || world.artilleryAim !== null || world.bomber?.playerControlled) return;
  void renderer.domElement.requestPointerLock?.();
});
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement === renderer.domElement) {
    mouseAimYaw = tank.heading + tank.turretYaw;
    mouseAimPitch = tank.gunPitch;
    mouseAimReady = true;
  }
});
document.addEventListener('mousemove', (e) => {
  if (!settings.mouseAim || demoMode) return;
  if (document.pointerLockElement !== renderer.domElement) return;
  mouseAimYaw -= e.movementX * MOUSE_AIM_SENS * settings.mouseSens;
  mouseAimPitch = Math.max(GUN_PITCH_MIN, Math.min(GUN_PITCH_MAX, mouseAimPitch - e.movementY * MOUSE_AIM_SENS * settings.mouseSens));
});
renderer.domElement.addEventListener('pointerdown', (e) => {
  if (!demoMode || !settings.director || settings.directorFirstPerson) return;
  directorCam.dragging = true;
  try { renderer.domElement.setPointerCapture(e.pointerId); } catch { /* synthetic/lost pointer */ }
});
window.addEventListener('pointerup', () => { directorCam.dragging = false; });
renderer.domElement.addEventListener('pointermove', (e) => {
  if (!demoMode || !settings.director || settings.directorFirstPerson || !directorCam.dragging) return;
  if (document.pointerLockElement === renderer.domElement) return;
  const sens = 0.0025;
  directorCam.yaw -= e.movementX * sens;
  directorCam.pitch = Math.max(-1.5, Math.min(1.5, directorCam.pitch - e.movementY * sens));
});
document.addEventListener('mousemove', (e) => {
  if (!demoMode || !settings.director || settings.directorFirstPerson) return;
  if (document.pointerLockElement !== renderer.domElement) return;
  const sens = 0.0022;
  directorCam.yaw -= e.movementX * sens;
  directorCam.pitch = Math.max(-1.5, Math.min(1.5, directorCam.pitch - e.movementY * sens));
});

// minimap zoom: wheel or [ / ], persisted for the session.
const RADAR_STORAGE_KEY = 'vectorzone-radar-range';
let radarRange: number = DEFAULT_RADAR_RANGE;
try {
  const stored = Number(localStorage.getItem(RADAR_STORAGE_KEY));
  if (RADAR_RANGES.some((r) => r === stored)) radarRange = stored;
} catch {
  // storage unavailable: keep the default range
}
function setRadarRange(zoomIn: boolean): void {
  const next = zoomRadarRange(radarRange, zoomIn);
  if (next === radarRange) return;
  radarRange = next;
  try {
    localStorage.setItem(RADAR_STORAGE_KEY, String(radarRange));
  } catch {
    // storage unavailable: session-only zoom
  }
}
window.addEventListener('wheel', (e) => {
  if (!gameStarted || e.ctrlKey || e.metaKey || e.deltaY === 0) return;
  e.preventDefault();
  setRadarRange(e.deltaY < 0);
}, { passive: false });
window.addEventListener('keydown', (e) => {
  if (!gameStarted) return;
  if (e.code === 'BracketLeft') setRadarRange(false);
  else if (e.code === 'BracketRight') setRadarRange(true);
});

window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyC') {
    if (world.bomber?.playerControlled) underBomber = !underBomber;
    else chase = !chase;
  }
  if (!tank.alive && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
    spectatedId = nextSpectatorId(
      livingSpectators(world.tanks, localTankId),
      spectatedId,
      e.code === 'ArrowRight' ? 1 : -1,
    );
  }
});

// scorch rings: 16 fading tangent dashes in the shared pool (client-only)
function scorch(x: number, z: number, radius: number): void {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    smoke.spawn(
      x + Math.sin(a) * radius, 0.02, z + Math.cos(a) * radius,
      0, 0, 0,
      20, tint.scorch[0], tint.scorch[1], tint.scorch[2], 0.5,
      Math.cos(a), 0, -Math.sin(a),
    );
  }
}

// dev/test hook (used by the browser verification probes).
// debug.cam overrides the camera rig for screenshots; null = normal rig.
const debug: { cam: { p: [number, number, number]; l: [number, number, number] } | null } = {
  cam: null,
};

// --- frame pipeline samples -------------------------------------------------
// Heap-light ring of the last ~20 s of frames. Used to attribute slowdowns to
// sim, scene sync, post/render submit, the line-of-fire trace, or the HUD.
interface FrameSample {
  t: number;
  total: number;
  sim: number;
  sync: number;
  render: number;
  trace: number;
  hud: number;
  calls: number;
  tris: number;
  structs: number;
  visibleStructs: number;
  tanks: number;
  shells: number;
  drones: number;
  x: number;
  z: number;
  tick: number;
}
const PERF_LIMIT = 4000;
const perfSamples: FrameSample[] = [];
function recordSample(s: FrameSample): void {
  perfSamples.push(s);
  if (perfSamples.length > PERF_LIMIT) perfSamples.shift();
}
const perf = {
  samples: perfSamples,
  limit: PERF_LIMIT,
  reset: () => { perfSamples.length = 0; },
};
(window as unknown as Record<string, unknown>).__vz = {
  world,
  renderer,
  debug,
  perf,
  hud,
  audio,
  get radarRange() {
    return radarRange;
  },
  get threatBearing() {
    return playerThreatBearing();
  },
  get killfeed() {
    return killfeed;
  },
  get mpShellOffsets() {
    return mpShellOffsets;
  },
  get mpPrediction() {
    return mpPrediction;
  },
  get mpAuthTank() {
    return mpAuthTank;
  },
  get chase() {
    return chase;
  },
  get aimReticle() {
    return aimSmooth.active ? { ...aimSmooth } : null;
  },
  get mpSession() {
    return mp;
  },
  get mpPlayers() {
    return mpPlayerMap;
  },
  get enemyBodies() {
    return enemyBodies;
  },
  get rebuildLog() {
    return rebuildLog;
  },
  aa,
  camera,
  turretObj: turret.group,
  // synchronous sim stepping for deterministic browser probes (wall-time
  // probes are unreliable: background tabs throttle rAF and the dt clamp
  // rightly refuses to fast-forward)
  step: (commands: TankCommand[], ticks: number) => {
    for (let i = 0; i < ticks; i++) stepWorld(world, commands);
  },
  get rebuilds() {
    return rebuilds;
  },
  get spectatorId() {
    return spectatedId;
  },
  get deathStage() {
    return deathCam?.stage ?? null;
  },
  get deathLabel() {
    return deathLabel;
  },
  post,
  scene,
  command: readCommand,
  // numeric visual verification: render scene (or post chain) into a small
  // target and return lit-pixel count + mean color + row variance
  sample: (usePost: boolean) => {
    const N = 96;
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    const cx = Math.floor(size.x / 2 - N / 2);
    const cy = Math.floor(size.y / 2 - N / 2);
    if (usePost) {
      post.composer.renderToScreen = false;
      post.composer.render();
      const buf = new Uint8Array(N * N * 4);
      renderer.readRenderTargetPixels(post.composer.readBuffer, cx, cy, N, N, buf);
      post.composer.renderToScreen = true;
      return statsOf(buf, N);
    }
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.UnsignedByteType });
    renderer.setRenderTarget(rt);
    renderer.render(scene, camera);
    const buf = new Uint8Array(N * N * 4);
    renderer.readRenderTargetPixels(rt, cx, cy, N, N, buf);
    renderer.setRenderTarget(null);
    rt.dispose();
    return statsOf(buf, N);
  },
};

function statsOf(buf: Uint8Array, n: number): { lit: number; mean: number[]; rowVar: number } {
  let lit = 0;
  const mean = [0, 0, 0];
  const rows: number[] = new Array(n).fill(0);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4;
      const l = buf[i] + buf[i + 1] + buf[i + 2];
      rows[y] += l;
      if (l > 60) {
        lit++;
        mean[0] += buf[i];
        mean[1] += buf[i + 1];
        mean[2] += buf[i + 2];
      }
    }
  }
  if (lit) {
    mean[0] /= lit;
    mean[1] /= lit;
    mean[2] /= lit;
  }
  const rm = rows.reduce((a, b) => a + b, 0) / n;
  const rowVar = rows.reduce((a, b) => a + (b - rm) * (b - rm), 0) / n;
  return { lit, mean: mean.map((v) => Math.round(v)), rowVar: Math.round(rowVar) };
}

// --- fixed-timestep loop ----------------------------------------------------
let accumulator = 0;
let last = performance.now();
let frames = 0;
let fpsWindow = 0;
let fps = 0;

const startMatch = (): void => {
  const rulesDirty = encodeRules(world.rules) !== encodeRules(settings.rules);
  if (world.mapId !== settings.map || world.mode !== settings.mode || rulesDirty) {
    saveSettings(settings);
    const url = new URL(window.location.href);
    url.searchParams.set('autostart', '1');
    window.location.assign(url.toString());
    return;
  }
  audio.unlock();
  audio.ui('start');
  closePauseMenu();
  gameStarted = true;
  consumeOneShots();
  accumulator = 0;
  last = performance.now();
  document.getElementById('start-menu')?.remove();
};
const startMenu = createStartMenu(settings, applySettings, startMatch, () => openPauseMenu('options'));
if (demoMode) {
  gameStarted = true;
  consumeOneShots();
  accumulator = 0;
  last = performance.now();
  startMenu.remove();
} else if (!mpEnabled) {
  if (params.get('autostart') === '1') startMatch();
  else document.body.append(startMenu);
} else {
  const overlay = document.createElement('div');
  overlay.id = 'mp-connect';
  overlay.style.cssText = [
    'position:fixed', 'inset:0', 'z-index:20', 'display:flex', 'align-items:center',
    'justify-content:center', 'background:rgba(0,0,0,0.82)', 'color:#39ff6b',
    'font:bold 15px monospace', 'letter-spacing:2px', 'text-align:center', 'padding:24px',
    'text-shadow:0 0 10px rgba(57,255,107,0.55)',
  ].join(';');
  document.body.append(overlay);

  mpScoreboard = document.createElement('div');
  mpScoreboard.id = 'mp-scoreboard';
  mpScoreboard.hidden = true;
  document.body.append(mpScoreboard);

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Tab') {
      e.preventDefault();
      mpScoreboardVisible = true;
      if (mpScoreboard) mpScoreboard.hidden = !gameStarted;
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Tab') {
      e.preventDefault();
      mpScoreboardVisible = false;
      if (mpScoreboard) mpScoreboard.hidden = true;
    }
  });
  window.addEventListener('blur', () => {
    mpScoreboardVisible = false;
    if (mpScoreboard) mpScoreboard.hidden = true;
  });

  const renderLobby = (lobby: LobbyState | null, note = ''): void => {
    mpLobby = lobby;
    overlay.replaceChildren();
    const panel = document.createElement('div');
    panel.className = 'mp-lobby';
    const title = document.createElement('h2');
    title.textContent = `ROOM ${mpRoom}`;
    const sub = document.createElement('p');
    sub.className = 'mp-lobby-sub';
    const mode = lobby?.mode ?? mpMode;
    const map = lobby?.map ?? mpMap;
    const rules = lobby?.rules ?? mpRules;
    const capacity = lobby?.capacity ?? mpPlayers;
    sub.textContent = `${capacity} PLAYER ${mode === 'coop' ? 'CO-OP SURVIVAL' : mode.toUpperCase()} · ${map.toUpperCase()}`;
    const ruleLine = document.createElement('p');
    ruleLine.className = 'mp-lobby-rules';
    ruleLine.textContent = rulesChips(rules).join(' · ');
    panel.append(title, sub, ruleLine);
    const list = document.createElement('ul');
    list.className = 'mp-lobby-list';
    if (lobby?.players.length) {
      for (const player of lobby.players) {
        const item = document.createElement('li');
        const swatch = document.createElement('i');
        swatch.style.background = `#${player.color.toString(16).padStart(6, '0')}`;
        const name = document.createElement('span');
        name.textContent = player.id === localTankId ? `${player.name} (YOU)` : player.name;
        item.append(swatch, name);
        if (rules.abilities) {
          const ability = document.createElement('select');
          ability.className = 'mp-lobby-ability';
          const none = document.createElement('option');
          none.value = '';
          none.textContent = 'CHOOSE LOADOUT';
          ability.append(none);
          for (const a of ABILITIES) {
            if (!PLAYABLE_ABILITY_IDS.includes(a.id)) continue;
            const option = document.createElement('option');
            option.value = a.id;
            option.textContent = a.label.toUpperCase();
            ability.append(option);
          }
          ability.value = player.ability ?? '';
          ability.disabled = player.id !== localTankId;
          ability.onchange = () => {
            mp?.selectAbility(ability.value ? ability.value as AbilityId : null);
          };
          item.append(ability);
        } else {
          const none = document.createElement('span');
          none.className = 'mp-no-ability';
          none.textContent = 'NO ABILITY';
          item.append(none);
        }
        const ready = document.createElement('span');
        ready.className = 'mp-ready-mark';
        ready.textContent = lobby.ready.includes(player.id) ? 'READY' : '—';
        item.append(ready);
        list.append(item);
      }
    } else {
      const item = document.createElement('li');
      item.textContent = note || 'WAITING FOR PLAYERS';
      list.append(item);
    }
    const status = document.createElement('p');
    status.className = 'mp-lobby-status';
    status.textContent = 'CONNECTING…';
    mpLobbyStatus = status;

    const readyBox = document.createElement('div');
    readyBox.className = 'mp-lobby-ready';
    if (lobby && lobby.players.some((p) => p.id === localTankId)) {
      const isReady = lobby.ready.includes(localTankId);
      const me = lobby.players.find((p) => p.id === localTankId);
      const needsLoadout = rules.abilities && !me?.ability;
      const readyButton = document.createElement('button');
      readyButton.type = 'button';
      readyButton.textContent = needsLoadout
        ? 'CHOOSE LOADOUT'
        : isReady ? 'CANCEL READY' : 'READY';
      readyButton.disabled = needsLoadout;
      readyButton.onclick = () => mp?.setReady(!isReady);
      readyBox.append(readyButton);
    }

    const makeQrBox = (): HTMLDivElement => {
      const qrBox = document.createElement('div');
      qrBox.className = 'mp-lobby-qr';
      const img = document.createElement('img');
      img.width = 190;
      img.height = 190;
      img.alt = 'BUILDING QR…';
      img.className = 'mp-qr-loading';
      mpQrImg = img;
      const qrNote = document.createElement('p');
      qrNote.className = 'mp-qr-note';
      qrNote.textContent = 'SCAN TO JOIN';
      mpQrNote = qrNote;
      const linkInput = document.createElement('input');
      linkInput.type = 'text';
      linkInput.readOnly = true;
      linkInput.className = 'mp-qr-link';
      linkInput.placeholder = 'BUILDING JOIN LINK…';
      linkInput.value = mpQrUrl;
      mpQrLinkInput = linkInput;
      const actions = document.createElement('div');
      actions.className = 'mp-qr-actions';
      const copyImage = document.createElement('button');
      copyImage.type = 'button';
      copyImage.textContent = 'COPY QR';
      copyImage.onclick = () => { void copyQrImage(); };
      const copyLink = document.createElement('button');
      copyLink.type = 'button';
      copyLink.textContent = 'COPY LINK';
      copyLink.onclick = () => { void copyJoinLink(); };
      actions.append(copyImage, copyLink);
      qrBox.append(img, qrNote, linkInput, actions);
      return qrBox;
    };

    if (webrtcMode === 'host') {
      const settingsBox = document.createElement('div');
      settingsBox.className = 'mp-host-settings';
      const settingsTitle = document.createElement('p');
      settingsTitle.className = 'mp-qr-note';
      settingsTitle.textContent = 'HOST RULES';
      const changeRules = document.createElement('button');
      changeRules.type = 'button';
      changeRules.textContent = 'CHANGE RULES';
      changeRules.onclick = () => {
        const current = mp?.lobby ?? lobby;
        const host = current?.players.find((p) => p.id === 0);
        const state: MatchSetupState = {
          mode: current?.mode ?? mpMode,
          map: current?.map ?? mpMap,
          ability: host?.ability ?? mpAbility,
          rules: { ...(current?.rules ?? mpRules) },
          capacity: current?.capacity ?? mpPlayers,
          name: mpName,
        };
        const wrap = document.createElement('div');
        wrap.className = 'mp-rules-overlay';
        wrap.append(createMatchSetup(state, {
          host: true,
          showName: false,
          title: 'HOST RULES',
          launchLabel: 'APPLY & RESTART LOBBY',
          minCapacity: Math.max(2, current?.players.length ?? 2),
          onBack: () => wrap.remove(),
          onLaunch: () => {
            wrap.remove();
            mp?.rehost({
              mode: state.mode,
              map: state.map,
              ability: state.ability,
              players: state.capacity,
              rules: state.rules,
            });
          },
          onChange: () => { /* applied with the restart */ },
        }));
        document.body.append(wrap);
      };
      const settingsNote = document.createElement('p');
      settingsNote.className = 'mp-qr-note';
      settingsNote.textContent = 'Changing rules restarts the lobby and clears ready state.';
      settingsBox.append(settingsTitle, changeRules, settingsNote);

      const codeBox = document.createElement('div');
      codeBox.className = 'mp-lobby-code';
      const codeLabel = document.createElement('p');
      codeLabel.className = 'mp-qr-note';
      codeLabel.textContent = 'SHARE THIS CODE · KEEP THIS TAB ACTIVE';
      const codeInput = document.createElement('input');
      codeInput.type = 'text';
      codeInput.readOnly = true;
      codeInput.className = 'mp-online-code';
      codeInput.value = webrtcCode;
      const codeButton = document.createElement('button');
      codeButton.type = 'button';
      codeButton.textContent = 'COPY CODE';
      codeButton.onclick = () => {
        void navigator.clipboard.writeText(webrtcCode).then(() => {
          codeLabel.textContent = 'JOIN CODE COPIED';
        }).catch(() => {
          codeInput.select();
        });
      };
      codeBox.append(codeLabel, codeInput, codeButton);
      panel.append(list, settingsBox, readyBox, codeBox, makeQrBox(), status);
      void updateLobbyQr();
    } else {
      panel.append(list, readyBox, status);
    }
    overlay.append(panel);
    updateLobbyStatus();
  };

  renderLobby(null, `CONNECTING TO ${mpRoom}…`);

  const wireMp = (session: MpSession): void => {
    mp = session;
    session.onWelcome = (id) => {
      mpReconnecting = false;
      localTankId = id;
      tank = world.tanks.find((t) => t.id === id) ?? world.tanks[0];
      renderLobby(mp?.lobby ?? null, 'CONNECTED');
    };
    session.onLobby = (lobby) => {
      if (
        webrtcMode === 'join'
        && (lobby.mode !== mpMode || lobby.map !== mpMap
          || lobby.capacity !== mpPlayers
          || encodeRules(lobby.rules) !== encodeRules(mpRules))
      ) {
        const url = new URL(window.location.href);
        url.searchParams.set('players', String(lobby.capacity));
        url.searchParams.set('mode', lobby.mode);
        url.searchParams.set('map', lobby.map);
        url.searchParams.set('ability', mpAbility);
        url.searchParams.set('rules', encodeRules(lobby.rules));
        setTimeout(() => window.location.assign(url.toString()), 120);
        return;
      }
      const ids = new Set(lobby.players.map((p) => p.id));
      if (mpKnownPlayers) {
        for (const id of ids) if (!mpKnownPlayers.has(id)) audio.ui('join');
        for (const id of mpKnownPlayers) if (!ids.has(id)) audio.ui('leave');
      }
      mpKnownPlayers = ids;
      const ready = new Set(lobby.ready);
      for (const id of ready) if (!mpKnownReady.has(id)) audio.ui('ready');
      mpKnownReady = ready;
      renderLobby(lobby);
    };
    session.onStarted = () => {
      mpLobby = null;
      mpLobbyStatus = null;
      closePauseMenu();
      audio.unlock();
      audio.ui('start');
      gameStarted = true;
      consumeOneShots();
      accumulator = 0;
      last = performance.now();
      overlay.remove();
    };
    session.onRematch = () => {
      setTimeout(() => window.location.reload(), 300);
    };
    session.onRehost = (settings) => {
      const url = new URL(window.location.href);
      url.searchParams.set('players', String(settings.players));
      url.searchParams.set('mode', settings.mode);
      url.searchParams.set('map', settings.map);
      url.searchParams.set('ability', settings.ability);
      url.searchParams.set('rules', encodeRules(settings.rules));
      window.location.assign(url.toString());
    };
    session.onError = (message) => {
      closePauseMenu();
      if (!overlay.isConnected) document.body.append(overlay);
      overlay.replaceChildren();
      const error = document.createElement('div');
      error.className = 'mp-lobby';
      error.textContent = `MULTIPLAYER ERROR: ${message}`;
      overlay.append(error);
    };
    session.onClose = (willRetry) => {
      closePauseMenu();
      if (!willRetry) return;
      mpReconnecting = true;
      mpPrediction = null;
      gameStarted = false;
      if (!overlay.isConnected) document.body.append(overlay);
      renderLobby(null, 'CONNECTION LOST');
      if (mpLobbyStatus) mpLobbyStatus.textContent = 'RECONNECTING…';
    };
  };

  {
    overlay.replaceChildren();
    const wait = document.createElement('div');
    wait.className = 'mp-lobby';
    wait.textContent = webrtcMode === 'host' ? 'STARTING ONLINE ROOM…' : `CONNECTING TO ${webrtcCode}…`;
    overlay.append(wait);
    void import('./webrtc').then(({ HostSession, PeerClient }) => {
      const options = {
        code: webrtcCode,
        name: mpName,
        players: mpPlayers,
        map: mpMap,
        ability: mpAbility,
        mode: mpMode,
        rules: mpRules,
        seed: mpSeed,
        relayOnly: params.get('relay') === '1',
        turn: mpTurn,
        token: mpToken,
      };
      wireMp(webrtcMode === 'host' ? new HostSession(options) : new PeerClient(options));
    }).catch(() => {
      overlay.replaceChildren();
      const error = document.createElement('div');
      error.className = 'mp-lobby';
      error.textContent = 'ONLINE MULTIPLAYER UNAVAILABLE';
      overlay.append(error);
    });
  }
}

function frame(now: number): void {
  requestAnimationFrame(frame);
  const frameStart = performance.now();
  const dt = Math.min((now - last) / 1000, 0.25);
  last = now;
  accumulator += dt;
  // Free director camera: detach HUD/audio from the AI-driven local tank so
  // the camera behaves as an independent spectator instead of a player view.
  const directorFree = demoMode && settings.director &&
    (!settings.directorFirstPerson || !tank.alive);
  const localAttached = !directorFree;
  const simPaused = pauseMenuOpen && !mp && gameStarted && world.phase === 'play';
  if ((!demoMode || !settings.director) && directorCam.active) {
    directorCam.active = false;
    directorCam.keys.clear();
  }
  let cmd = readCommand(dt);
  if (demoMode) {
    const order = cmd.aiOrder;
    const demo = world.tanks.find((t) => t.id === localTankId);
    if (demo?.alive && demoBrain) cmd = thinkBrain(world, demoBrain, demo);
    else cmd = { ...neutralCommand(), firePressed: true };
    if (order) cmd.aiOrder = order;
  }
  if (pauseMenuOpen) cmd = neutralCommand();
  if (!tank.alive) mouseAimReady = false;
  if (settings.mouseAim && !demoMode && gameStarted && tank.alive &&
      !world.artilleryAim && !world.bomber?.playerControlled &&
      document.pointerLockElement === renderer.domElement) {
    if (!mouseAimReady) {
      mouseAimYaw = tank.heading + tank.turretYaw;
      mouseAimPitch = tank.gunPitch;
      mouseAimReady = true;
    }
    const yawErr = angleDelta(mouseAimYaw, tank.heading + tank.turretYaw);
    const pitchErr = mouseAimPitch - tank.gunPitch;
    cmd.turretYaw = Math.max(-MOUSE_AIM_RATE, Math.min(MOUSE_AIM_RATE, yawErr * 2.6));
    cmd.gunPitch = Math.max(-MOUSE_AIM_RATE, Math.min(MOUSE_AIM_RATE, pitchErr * 2.6));
  }
  if (document.pointerLockElement === renderer.domElement &&
      (world.artilleryAim !== null || world.bomber?.playerControlled || world.phase === 'over')) {
    document.exitPointerLock();
  }
  if (webrtcMode === 'host' && gameStarted) {
    if (document.hidden) hostWasHidden = true;
    else if (hostWasHidden) {
      hostWasHidden = false;
      hud.alert('HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED');
    }
  }
  if (touchRoot) touchRoot.hidden = !settings.showUi || !gameStarted || world.phase === 'over' || directorFree || pauseMenuOpen;
  if (touchEnabled) {
    const pu = mp ? mpLocalPlayer?.powerups : world.powerups;
    if (pu) {
      const ready = [pu.missile, pu.supertank, pu.bomber, pu.artillery];
      touchPowerButtons.forEach((button, i) => {
        button.disabled = !ready[i];
        button.classList.toggle('ready', ready[i]);
      });
    }
    const runtime = world.abilities.get(localTankId);
    if (touchDeployButton) {
      if (!runtime) {
        touchDeployButton.textContent = 'DEPLOY';
      } else if (runtime.cooldownUntil > world.tick) {
        touchDeployButton.textContent = `DEPLOY ${Math.ceil((runtime.cooldownUntil - world.tick) / 60)}s`;
      } else if (abilityUsesCharges(runtime.id)) {
        touchDeployButton.textContent = `DEPLOY ${runtime.charges}`;
      } else {
        touchDeployButton.textContent = 'DEPLOY';
      }
    }
  }
  if (mp && !gameStarted) updateLobbyStatus();
  if (mp && mpScoreboard && mpScoreboardVisible && gameStarted) {
    mpScoreboard.hidden = false;
    renderScoreboard();
  }
  // The tactical view owns the cursor; project it onto the ground plane.
  if (gameStarted && world.artilleryAim && artilleryCamActive) {
    artilleryNdc.set(pointer.x, pointer.y);
    artilleryRay.setFromCamera(artilleryNdc, camera);
    if (artilleryRay.ray.intersectPlane(artilleryGround, artilleryHit)) {
      cmd.artilleryAim = { x: artilleryHit.x, z: artilleryHit.z };
    }
    if (pointer.click) cmd.artilleryFire = true;
    if (pointer.cancel) cmd.artilleryCancel = true;
  }
  const evQueue: SimEvent[] = [];
  let simMs = 0;
  let stepped = 0;
  if (mp) {
    if (gameStarted) {
      const consumed = mp.consume();
      if (consumed) {
        mpStatus = applySnapshot(world, consumed.snapshot, {
          previous: consumed.previous,
          alpha: consumed.alpha,
          localTankId,
        });
        mpPlayerMap = new Map(consumed.snapshot.players.map((p) => [p.id, p]));
        mpLocalPlayer = mpPlayerMap.get(localTankId) ?? null;
        const localColor = mpLocalPlayer?.color;
        if (world.mode !== 'ffa') {
          playerEdgeMat.color.setHex(tank.team === 0 ? 0x39ff6b : 0xff4433);
        } else if (localColor !== undefined) {
          playerEdgeMat.color.setHex(localColor);
        }
        world.artilleryAim = mpLocalPlayer?.artilleryAim ?? null;
        world.artilleryWatchUntil = mpLocalPlayer?.artilleryWatchUntil ?? 0;

        const auth = consumed.snapshot.tanks.find((t) => t.id === localTankId);
        mpAuthTank = auth ?? null;
        const busy = world.artilleryAim !== null || world.tick < world.artilleryWatchUntil;
        if (!auth || !auth.alive || busy || world.bomber?.playerControlled === true) {
          mpPrediction = null;
        } else {
          if (!mpPrediction) resetMpPrediction(auth);
          else if (consumed.snapshot.tick !== mpPredictionTick) reconcileMpPrediction(mpPrediction, auth);
          mpPredictionTick = consumed.snapshot.tick;

          if (mpPrediction) {
            mpPredictionAcc = Math.min(mpPredictionAcc + dt, TICK_DT * 4);
            while (mpPredictionAcc >= TICK_DT) {
              const predicted = { ...tank, ...mpPrediction } as typeof tank;
              stepTank(predicted, cmd, TICK_DT, world.arenaHalf);
              mpPrediction.x = predicted.x;
              mpPrediction.z = predicted.z;
              mpPrediction.heading = predicted.heading;
              mpPrediction.speed = predicted.speed;
              mpPrediction.turretYaw = predicted.turretYaw;
              mpPrediction.gunPitch = predicted.gunPitch;
              mpPredictionAcc -= TICK_DT;
            }
            tank.x = mpPrediction.x;
            tank.z = mpPrediction.z;
            tank.heading = mpPrediction.heading;
            tank.speed = mpPrediction.speed;
            tank.turretYaw = mpPrediction.turretYaw;
            tank.gunPitch = mpPrediction.gunPitch;
          }
        }

        const liveShells = new Set(world.shells.map((sh) => sh.id));
        for (const id of mpShellOffsets.keys()) {
          if (!liveShells.has(id)) mpShellOffsets.delete(id);
        }
        for (const sh of world.shells) {
          if (sh.owner === localTankId && !mpShellOffsets.has(sh.id)) {
            const offset = localMuzzleOffset();
            if (offset) mpShellOffsets.set(sh.id, offset);
          }
        }
        evQueue.push(...consumed.events);
        stepped = 1;
      }
    }
    if (gameStarted && mp.connected) {
      // The host fires from the server turret; send the predicted muzzle
      // direction so the shot leaves along the local crosshair.
      cmd.aimDir = turretForward(tank);
      mp.sendCommand(cmd);
      consumeOneShots(cmd);
    }
    if (gameStarted && performance.now() - mpNetAt > 2000) {
      mpNetAt = performance.now();
      void mp.connectionInfo().then((info) => { mpNetInfo = info; });
    }
    accumulator = 0;
  } else if (gameStarted && world.phase !== 'over' && !simPaused) {
    // Render interpolation puts the camera one tick behind the authoritative
    // turret. Fire along the direction the player actually sees so shots and
    // the crosshair stay aligned.
    if (!demoMode && world.tick > 0) {
      const yaw = playerView.heading + playerView.turretYaw;
      const cp = Math.cos(playerView.gunPitch);
      cmd.aimDir = [cp * Math.sin(yaw), Math.sin(playerView.gunPitch), cp * Math.cos(yaw)];
    }
    while (accumulator >= TICK_DT) {
      const t = performance.now();
      if (!mp) snapshotLocalMotion(world);
      stepWorld(world, [cmd]);
      consumeOneShots(cmd);
      simMs += performance.now() - t;
      evQueue.push(...world.events);
      accumulator -= TICK_DT;
      stepped++;
    }
    if (!mp) localInterpAlpha = Math.max(0, Math.min(1, accumulator / TICK_DT));
  } else {
    accumulator = 0;
    localInterpAlpha = 1;
  }
  // Keep a queued click until a sim tick can consume it: render frames run
  // faster than 60 Hz, and most frames step no ticks at all.
  if (stepped > 0 || world.artilleryAim === null) {
    pointer.click = false;
    pointer.cancel = false;
  }
  const syncStart = performance.now();
  rebuildBudget = 4;
  tank = world.tanks.find((t) => t.id === localTankId) ?? world.tanks[0];
  fillTankView(tank, playerView);
  if (tank.alive) {
    deathCam = null;
    deathLabel = null;
  }

  refreshBody(hull, tank.hull, 'player-hull');
  refreshBody(turret, tank.turret, 'player-turret');

  // volcano steam/ash: subtle when dormant, a column during rumble, a thick
  // eruption plume with embers when active
  const vs = world.volcano.state;
  const smokeRate = vs === 'erupt' ? 50 : vs === 'rumble' ? 18 : vs === 'cooldown' ? 10 : 3;
  smokeAcc += dt;
  while (smokeAcc >= 1 / smokeRate) {
    smokeAcc -= 1 / smokeRate;
    const erupting = vs === 'erupt';
    const spread = erupting ? 45 : vs === 'rumble' ? 28 : 12;
    const ember = erupting && Math.random() < 0.4;
    smoke.spawn(
      scen.crater.x + (Math.random() - 0.5) * spread,
      scen.crater.y + (Math.random() - 0.5) * 8,
      scen.crater.z + (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * (erupting ? 12 : 4) + (erupting ? 6 : 0),
      (erupting ? 16 : 6) + Math.random() * (erupting ? 14 : 5),
      (Math.random() - 0.5) * (erupting ? 12 : 4),
      (erupting ? 10 : 5) + Math.random() * (erupting ? 8 : 4),
      ember ? tint.hazard[0] : tint.smoke[0] * 1.4,
      ember ? tint.hazard[1] : tint.smoke[1] * 1.4,
      ember ? tint.hazard[2] : tint.smoke[2] * 1.4,
      (erupting ? 12 : vs === 'rumble' ? 6 : 2.5) + Math.random() * (erupting ? 18 : 5),
    );
  }
  scen.volcanoMat.color.setHex(
    vs === 'erupt' ? 0xff6b2b : vs === 'rumble' ? 0x8a4a20 : PALETTES[settings.palette % PALETTES.length].dim,
  );
  if (gameStarted && world.phase === 'play') {
    for (const event of aa.update(dt, Math.random, radarViewHeading(tank.heading, tank.turretYaw))) {
    if (event.kind === 'tracer') {
      smoke.spawn(
        event.pos[0], event.pos[1], event.pos[2],
        event.dir[0] * 80, event.dir[1] * 80, event.dir[2] * 80,
        0.18, tint.tracer[0], tint.tracer[1], tint.tracer[2], 7,
      );
    } else {
      // Distant skyburst: short radial strokes and sparks, no ring or horizon bar.
      for (let i = 0; i < 10; i++) {
        const a = Math.random() * Math.PI * 2;
        const y = (Math.random() - 0.5) * 2;
        const l = Math.hypot(Math.sin(a), y, Math.cos(a)) || 1;
        smoke.spawn(
          event.pos[0], event.pos[1], event.pos[2],
          0, 0, 0,
          0.28, 1, 0.9, 0.55, 3 + Math.random() * 2,
          Math.sin(a) / l, y / l, Math.cos(a) / l,
        );
      }
      for (let i = 0; i < 24; i++) {
        const a = Math.random() * Math.PI * 2;
        const y = (Math.random() - 0.5) * 2;
        const speed = 12 + Math.random() * 10;
        smoke.spawn(
          event.pos[0], event.pos[1], event.pos[2],
          Math.sin(a) * speed, y * speed, Math.cos(a) * speed,
          1 + Math.random() * 0.6,
          tint.hazard[0], tint.hazard[1], tint.hazard[2],
          1.5 + Math.random() * 1.5,
        );
      }
    }
    }
  } else {
    aa.clear();
  }
  smoke.update(dt);

  // Cull around what the camera is actually looking from. During a player
  // bomber run the ground tank stays behind, so using its position hid the
  // enemy base and tanks the bomber was flying toward.
  const bomberFocus = world.bomber?.playerControlled ? world.bomber : null;
  const viewX = bomberFocus ? bomberFocus.pos[0] : playerView.x;
  const viewZ = bomberFocus ? bomberFocus.pos[2] : playerView.z;
  // Keep the cull boundary at/behind the normal fog wall so objects fade fully
  // into the horizon before they disappear. Cinematic views intentionally see
  // the whole arena, so they use a wider static boundary instead.
  const cinematic = (demoMode && settings.director) ||
    world.artilleryAim !== null || world.tick < world.artilleryWatchUntil;
  const wideCull = cinematic ? Infinity : 260;
  const structureCull = bomberFocus ? 300 : wideCull;
  const tankCull = bomberFocus ? 320 : wideCull;
  const structureExit = structureCull + (cinematic ? 0 : 28);
  const tankExit = tankCull + (cinematic ? 0 : 32);

  // --- M3 sync: structures, rubble, chunks, dead tank ------------------------
  hull.group.visible = tank.alive && !world.bomber?.playerControlled;
  let visibleStructs = 0;
  for (const s of world.structures) {
    let b = structureBodies.get(s.id);
    if (!b) {
      // eruption rock clusters arrive mid-match: create their body on first sight
      b = makeStructureBody(s.grid, structureMat(s.kind), s.indestructible === true, structureEdgeStyle(s.kind));
      b.group.position.set(s.x, 0, s.z);
      scene.add(b.group);
      structureBodies.set(s.id, b);
    }
    refreshStructureBody(b, s.grid, `${s.kind}#${s.id}`);
    if (s.kind === 'scan' || s.kind === 'beacon') {
      const mat = radarDishActive(s) ? scanEdgeMat : scanDimMat;
      for (const chunk of b.chunks) {
        if (chunk.lines.material !== mat) chunk.lines.material = mat;
      }
    }
    const sdist = Math.hypot(s.x - viewX, s.z - viewZ);
    const shown = b.shown ?? false;
    b.shown = shown ? sdist < structureExit : sdist < structureCull;
    b.group.visible = b.shown;
    if (b.group.visible) visibleStructs++;
  }
  if (world.rubbleRev !== rubbleRev && now >= rubbleRebuildAt) {
    rubbleRev = world.rubbleRev;
    rubbleRebuildAt = now + 120;
    const g = buildRubbleGeometry(world.rubble);
    rubbleMesh.geometry.dispose();
    rubbleLines.geometry.dispose();
    rubbleMesh.geometry = g.faces;
    updateFatLines(rubbleLines, g.edges);
    rebuilds++;
  }
  for (const ch of world.chunks) {
    let g = chunkGroups.get(ch.id);
    if (!g) {
      g = makeFatLines(buildChunkGeometry(ch.cells), rubbleEdgeMat);
      chunkGroups.set(ch.id, g);
      scene.add(g);
    }
    const cm = motion(ch);
    if (!mp && cm._px !== undefined && localInterpAlpha < 1) {
      scratchPos.x = localLerp(cm._px, ch.pos[0]);
      scratchPos.y = localLerp(cm._py!, ch.pos[1]);
      scratchPos.z = localLerp(cm._pz!, ch.pos[2]);
      g.position.set(scratchPos.x, scratchPos.y, scratchPos.z);
      g.rotation.set(localLerp(cm._pa!, ch.angle) * 0.7, localLerp(cm._pa!, ch.angle), 0);
    } else {
      g.position.set(ch.pos[0], ch.pos[1], ch.pos[2]);
      g.rotation.set(ch.angle * 0.7, ch.angle, 0);
    }
  }
  for (const [id, g] of chunkGroups) {
    if (!world.chunks.some((c) => c.id === id)) {
      scene.remove(g);
      g.geometry.dispose();
      chunkGroups.delete(id);
    }
  }

  // deployed mines: dim while arming, amber once armed and blinking briefly
  for (const m of world.mines) {
    let g = mineGroups.get(m.id);
    if (!g) {
      const lines = makeFatLinesFromPositions(MINE_GEOMETRY, m.armed ? mineArmedMat : mineArmingMat);
      scene.add(lines);
      g = { lines, armed: m.armed };
      mineGroups.set(m.id, g);
    }
    if (g.armed !== m.armed) {
      g.armed = m.armed;
      g.lines.material = m.armed ? mineArmedMat : mineArmingMat;
    }
    g.lines.position.set(m.x, 0, m.z);
    g.lines.visible = m.armed || Math.floor(world.tick / 8) % 2 === 0;
  }
  for (const [id, g] of mineGroups) {
    if (!world.mines.some((m) => m.id === id)) {
      scene.remove(g.lines);
      g.lines.geometry.dispose();
      mineGroups.delete(id);
    }
  }

  // shell tracers: bright streaks in the shared pool. Local-owned shells get
  // the prediction offset so the streak leaves the rendered muzzle, not the
  // host's older position.
  for (const sh of world.shells) {
    const off = mpShellOffsets.get(sh.id);
    const ox = off?.[0] ?? 0;
    const oy = off?.[1] ?? 0;
    const oz = off?.[2] ?? 0;
    fillMotionPos(sh, scratchPos);
    smoke.spawn(
      scratchPos.x + ox, scratchPos.y + oy, scratchPos.z + oz,
      sh.dir[0] * 60, sh.dir[1] * 60, sh.dir[2] * 60,
      0.06, tint.tracer[0], tint.tracer[1], tint.tracer[2], 2.5,
    );
  }
  for (const shot of world.droneShots) {
    smoke.spawn(
      shot.pos[0], shot.pos[1], shot.pos[2],
      shot.dir[0] * 45, shot.dir[1] * 45, shot.dir[2] * 45,
      0.06, tint.hazard[0], tint.hazard[1], tint.hazard[2], 2,
    );
  }

  // --- M5 sync: enemies, missiles, bomber, telegraph rings ------------------
  for (const t of world.tanks) {
    if (t.id === localTankId) continue;
    let eb = enemyBodies.get(t.id);
    if (!eb) {
      if (t.stationary) {
        const active = makeLineMaterial(t.team === 0 ? 0x39ff6b : 0xff4433, 2.4);
        const dim = t.team === 0 ? turretAllyDimMat : turretEnemyDimMat;
        const initial = t.dormant ? dim : active;
        eb = {
          hull: makeBody(t.hull, initial),
          turret: makeBody(t.turret, initial),
          turretMats: { active, dim },
        };
      } else {
        const playerColor = mp && t.human ? mpPlayerMap.get(t.id)?.color : undefined;
        const bodyMat = mp
          ? (playerColor !== undefined ? mpPlayerMat(playerColor) : teamEnemyMat)
          : (world.mode !== 'ffa' ? (t.team === 0 ? teamAllyMat : teamEnemyMat) : edgeMat);
        eb = { hull: makeBody(t.hull, bodyMat), turret: makeBody(t.turret, bodyMat) };
      }
      eb.turret.group.position.set(t.turretPivot.x, t.turretPivot.y, t.turretPivot.z);
      eb.turret.group.rotation.order = 'YXZ';
      eb.hull.group.add(eb.turret.group);
      scene.add(eb.hull.group);
      enemyBodies.set(t.id, eb);
    }
    refreshBody(eb.hull, t.hull, `tank${t.id}-hull`);
    refreshBody(eb.turret, t.turret, `tank${t.id}-turret`);
    if (!eb.turretMats) {
      // Bodies may be created before the first snapshot roster arrives, so
      // recolour them once the per-player colour is known.
      const playerColor = mp && t.human ? mpPlayerMap.get(t.id)?.color : undefined;
      const desired = world.mode !== 'ffa' && !mp
        ? (t.team === tank.team ? teamAllyMat : teamEnemyMat)
        : mp
          ? (playerColor !== undefined ? mpPlayerMat(playerColor) : teamEnemyMat)
          : edgeMat;
      if (eb.hull.lines.material !== desired) {
        eb.hull.lines.material = desired;
        eb.turret.lines.material = desired;
      }
    }
    if (eb.turretMats) {
      const warming = !t.dormant && t.warmupUntil !== undefined && world.tick < t.warmupUntil;
      const flashOn = Math.floor(world.tick / 5) % 2 === 0;
      const mat = t.dormant || (warming && !flashOn) ? eb.turretMats.dim : eb.turretMats.active;
      if (eb.hull.lines.material !== mat) {
        eb.hull.lines.material = mat;
        eb.turret.lines.material = mat;
      }
    }
    fillTankView(t, scratchView);
    const tdist = Math.hypot(scratchView.x - viewX, scratchView.z - viewZ);
    const shown = eb.shown ?? false;
    eb.shown = t.alive && (shown ? tdist < tankExit : tdist < tankCull);
    eb.hull.group.visible = eb.shown;
    eb.hull.group.position.set(scratchView.x, 0, scratchView.z);
    eb.hull.group.rotation.y = scratchView.heading;
    eb.turret.group.rotation.y = scratchView.turretYaw;
    eb.turret.group.rotation.x = -scratchView.gunPitch;
  }
  for (const [id, eb] of enemyBodies) {
    if (!world.tanks.some((t) => t.id === id)) {
      scene.remove(eb.hull.group);
      enemyBodies.delete(id);
    }
  }
  for (const m of world.missiles) {
    let g = missileGroups.get(m.id);
    if (!g) {
      g = makeFatLines(missileGeometry(), missileEdgeMat);
      const core = new THREE.Mesh(missileCoreGeo, missileCoreMat);
      core.position.z = 0.25;
      g.add(core);
      const marker = new THREE.Sprite(missileMarkerMat);
      marker.scale.set(1.6, 1.6, 1.6);
      g.add(marker);
      missileGroups.set(m.id, g);
      scene.add(g);
    }
    fillMotionPos(m, scratchPos);
    g.position.set(scratchPos.x, scratchPos.y, scratchPos.z);
    g.scale.setScalar(m.scale);
    const dir = new THREE.Vector3(m.dir[0], m.dir[1], m.dir[2]).normalize();
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    // Fog-free exhaust trail: remains visible when the body aligns with the
    // horizon or is viewed end-on.
    for (let i = 0; i < 2; i++) {
      const back = (2.2 + i * 0.8) * m.scale;
      smoke.spawn(
        scratchPos.x - dir.x * back, scratchPos.y - dir.y * back, scratchPos.z - dir.z * back,
        -dir.x * 2 + (Math.random() - 0.5), (Math.random() - 0.5), -dir.z * 2 + (Math.random() - 0.5),
        0.45 + i * 0.15, tint.hazard[0], tint.hazard[1], tint.hazard[2], 1.3 * m.scale,
        dir.x, dir.y, dir.z,
      );
    }
  }
  for (const [id, g] of missileGroups) {
    if (!world.missiles.some((m) => m.id === id)) {
      scene.remove(g);
      g.geometry.dispose();
      missileGroups.delete(id);
    }
  }
  for (const shot of world.defenseShots) {
    // Same tracer rendering as tank shells, only thinner. No muzzle particles.
    fillMotionPos(shot, scratchPos);
    smoke.spawn(
      scratchPos.x, scratchPos.y, scratchPos.z,
      shot.dir[0] * 60, shot.dir[1] * 60, shot.dir[2] * 60,
      0.06, tint.tracer[0], tint.tracer[1], tint.tracer[2], 1.3,
    );
  }
  if (world.bomber) {
    if (!bomberGroup) {
      bomberGroup = makeFatLines(bomberGeometry(), effectEdgeMat);
      scene.add(bomberGroup);
    }
    fillMotionPos(world.bomber, scratchPos);
    bomberGroup.position.set(scratchPos.x, scratchPos.y, scratchPos.z);
    bomberGroup.rotation.y = Math.atan2(world.bomber.dir[0], world.bomber.dir[2]);
  } else if (bomberGroup) {
    scene.remove(bomberGroup);
    bomberGroup.geometry.dispose();
    bomberGroup = null;
  }
  if (world.bomber?.playerControlled && world.bomberAim) {
    bomberSight.visible = true;
    bomberSight.position.set(world.bomberAim.x, 0.1, world.bomberAim.z);
    bomberSight.rotation.y = Math.atan2(world.bomber.dir[0], world.bomber.dir[2]);
  } else {
    bomberSight.visible = false;
  }
  if (world.artilleryAim) {
    artillerySight.visible = true;
    artillerySight.position.set(world.artilleryAim.x, 0.15, world.artilleryAim.z);
    artillerySight.rotation.y = now / 4000;
    (artillerySightMat as LineMaterial).opacity = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(now / 160));
  } else {
    artillerySight.visible = false;
  }

  // Base-defense drones.
  for (const d of world.drones) {
    if (!d.active || !d.alive) continue;
    let g = droneGroups.get(d.id);
    if (!g) {
      g = makeFatLinesFromPositions(DRONE_GEOMETRY, d.team === 0 ? teamAllyMat : teamEnemyMat);
      scene.add(g);
      droneGroups.set(d.id, g);
    }
    const dm = motion(d);
    if (!mp && dm._px !== undefined && localInterpAlpha < 1) {
      scratchPos.x = localLerp(dm._px, d.x);
      scratchPos.y = localLerp(dm._py!, d.y);
      scratchPos.z = localLerp(dm._pz!, d.z);
    } else {
      scratchPos.x = d.x; scratchPos.y = d.y; scratchPos.z = d.z;
    }
    g.position.set(scratchPos.x, scratchPos.y + Math.sin(now / 180 + d.id) * 0.25, scratchPos.z);
    g.rotation.y = Math.atan2(d.dirX, d.dirZ);
  }
  for (const [id, g] of droneGroups) {
    const d = world.drones.find((x) => x.id === id);
    if (d && d.active && d.alive) continue;
    scene.remove(g);
    g.geometry.dispose();
    droneGroups.delete(id);
  }
  // telegraph rings pulse while a bomb is inbound (>= 1.5 s warning)
  const bombs = new Set<string>();
  const meteors = new Set<string>();
  const meteorDir = new THREE.Vector3();
  const meteorAxis = new THREE.Vector3(0, 0, 1);
  for (const tg of world.telegraphs) {
    const pulse = 0.5 + 0.5 * Math.sin(now / 90);
    const ringSegments = tg.kind === 'volcano' ? 32 : tg.kind === 'artillery' ? 24 : 16;
    for (let i = 0; i < ringSegments; i++) {
      const a = (i / ringSegments) * Math.PI * 2;
      smoke.spawn(
        tg.x + Math.sin(a) * tg.radius, 0.05, tg.z + Math.cos(a) * tg.radius,
        0, 0, 0,
        0.12, tint.hazard[0] * pulse, tint.hazard[1] * pulse, tint.hazard[2] * pulse, tg.kind === 'volcano' ? 1.2 : tg.kind === 'artillery' ? 0.9 : 0.5,
        Math.cos(a), 0, -Math.sin(a),
      );
    }
    // visible falling projectile: volcanic bombs arc down from high above
    if (tg.kind === 'meteor' && tg.sx !== undefined && tg.sz !== undefined) {
      const startTick = tg.startTick ?? tg.impactTick - 90;
      const span = Math.max(1, tg.impactTick - startTick);
      const k = Math.max(0, Math.min(1, (world.tick - startTick) / span));
      const sy = tg.sy ?? 65;
      const dx = tg.x - tg.sx;
      const dy = 1 - sy;
      const dz = tg.z - tg.sz;
      const hx = tg.sx + dx * k;
      const hy = sy + dy * k * k;
      const hz = tg.sz + dz * k;
      const key = `${tg.impactTick}:${tg.x.toFixed(2)}:${tg.z.toFixed(2)}`;
      meteors.add(key);
      let g = meteorGroups.get(key);
      if (!g) {
        g = makeFatLinesFromPositions(METEOR_STREAK_GEOMETRY, meteorMat);
        scene.add(g);
        meteorGroups.set(key, g);
      }
      g.position.set(hx, hy, hz);
      g.quaternion.setFromUnitVectors(meteorAxis, meteorDir.set(dx, dy, dz).normalize());
      g.scale.set(1, 1, 9);
      for (let j = 0; j < 14; j++) {
        const kk = Math.max(0, k - j * 0.032);
        const x = tg.sx + dx * kk;
        const y = sy + dy * kk * kk;
        const z = tg.sz + dz * kk;
        smoke.spawn(
          x, y, z,
          dx * 0.05, dy * 0.05, dz * 0.05,
          0.46, tint.hazard[0], tint.hazard[1], tint.hazard[2], j === 0 ? 3.4 : 2.2,
        );
      }
    } else if (tg.kind === 'volcano' || tg.kind === 'artillery') {
      const remain = Math.max(0, tg.impactTick - world.tick);
      const fall = 1 - remain / 90;
      const y = 85 * (1 - fall) * (1 - fall) + 1;
      for (let j = 0; j < 7; j++) {
        smoke.spawn(
          tg.x + Math.sin(j * 0.7 + now / 200) * 0.5,
          y + j * 1.4,
          tg.z + Math.cos(j * 0.7 + now / 200) * 0.5,
          -1.5, -22, -1.5,
          0.25, tint.hazard[0], tint.hazard[1], tint.hazard[2], 2.2,
        );
      }
    }
    // Bomber ordnance: a visible tumbling bomb falling from the aircraft to
    // the telegraphed impact point, with a short amber trail.
    if (tg.kind === 'bomb') {
      const key = `${tg.impactTick}:${tg.x.toFixed(2)}:${tg.z.toFixed(2)}`;
      bombs.add(key);
      let g = bombGroups.get(key);
      if (!g) {
        g = makeFatLinesFromPositions(BOMB_GEOMETRY, bombMat);
        scene.add(g);
        bombGroups.set(key, g);
      }
      const startTick = tg.startTick ?? tg.impactTick - 90;
      const span = Math.max(1, tg.impactTick - startTick);
      const k = Math.max(0, Math.min(1, (world.tick - startTick) / span));
      const sx = tg.sx ?? tg.x;
      const sy = tg.sy ?? 22;
      const sz = tg.sz ?? tg.z;
      const x = sx + (tg.x - sx) * k;
      const z = sz + (tg.z - sz) * k;
      const y = sy * (1 - k * k) + 0.25;
      g.position.set(x, y, z);
      g.rotation.set(now / 90 + tg.x, now / 140 + tg.z, now / 110);
      smoke.spawn(
        x, y + 0.15, z,
        0, -3, 0,
        0.12, tint.hazard[0], tint.hazard[1], tint.hazard[2], 0.7,
      );
    }
  }
  for (const [key, g] of bombGroups) {
    if (bombs.has(key)) continue;
    scene.remove(g);
    g.geometry.dispose();
    bombGroups.delete(key);
  }
  for (const [key, g] of meteorGroups) {
    if (meteors.has(key)) continue;
    scene.remove(g);
    g.geometry.dispose();
    meteorGroups.delete(key);
  }
  // energy fence curtains: shimmering vertical dashes between live pylons
  for (const f of world.fences) {
    const alive = fenceAlive(world, f);
    let g = fenceGroups.get(f.id);
    if (alive && !g) {
      const p: number[] = [];
      const len = Math.hypot(f.bx - f.ax, f.bz - f.az);
      const n = Math.max(2, Math.floor(len / 0.6));
      for (let i = 0; i <= n; i++) {
        const u = i / n;
        const x = f.ax + (f.bx - f.ax) * u;
        const z = f.az + (f.bz - f.az) * u;
        p.push(x, 0, z, x, f.height, z);
      }
      p.push(f.ax, f.height, f.az, f.bx, f.height, f.bz);
      p.push(f.ax, 0.05, f.az, f.bx, 0.05, f.bz);
      g = makeFatLinesFromPositions(p, f.kind === 'gate' ? gateMat : fenceMat);
      fenceGroups.set(f.id, g);
      scene.add(g);
    } else if (!alive && g) {
      scene.remove(g);
      g.geometry.dispose();
      fenceGroups.delete(f.id);
    }
  }
  const fencePulse = 0.45 + 0.25 * Math.sin(now / 180);
  fenceMat.opacity = fencePulse;
  gateMat.opacity = fencePulse;

  // M8 sky: aurora bands during ion storms
  const storming = world.stormUntil > world.tick;
  aurora.visible = storming;
  if (storming) {
    let n = 0;
    for (let band = 0; band < 3; band++) {
      for (let i = 0; i < 24; i++) {
        const a0 = (i / 24) * Math.PI * 2;
        const a1 = ((i + 1) / 24) * Math.PI * 2;
        const y0 = 130 + band * 18 + Math.sin(a0 * 3 + now / 400 + band) * 10;
        const y1 = 130 + band * 18 + Math.sin(a1 * 3 + now / 400 + band) * 10;
        auroraPos[n++] = Math.sin(a0) * 520; auroraPos[n++] = y0; auroraPos[n++] = Math.cos(a0) * 520;
        auroraPos[n++] = Math.sin(a1) * 520; auroraPos[n++] = y1; auroraPos[n++] = Math.cos(a1) * 520;
      }
    }
    updateFatLinesFromArray(aurora, auroraPos);
    auroraMat.opacity = 0.3 + 0.25 * Math.sin(now / 300);
  }
  if (world.sky.meteors) {
    meteorAcc += dt;
    while (meteorAcc > 0.35) {
      meteorAcc -= 0.35;
      const a = Math.random() * Math.PI * 2;
      smoke.spawn(
        Math.sin(a) * 400, 150 + Math.random() * 60, Math.cos(a) * 400,
        -Math.sin(a) * 60 - 20, -35, -Math.cos(a) * 60,
        1.2, tint.tracer[0], tint.tracer[1], tint.tracer[2], 6,
      );
    }
  }
  shakeAmp *= Math.exp(-dt * 6);

  // lava pools: one persistent flashing-red hazard-ring mesh (rebuilt only
  // when pools change), plus sparse rising embers. The marker remains for the
  // full pool lifetime instead of disappearing with the incoming telegraph.
  const key = world.lavaPools.map((p) => `${p.x.toFixed(1)},${p.z.toFixed(1)},${p.markerRadius.toFixed(1)},${p.untilTick}`).join('|');
  if (key !== lavaKey) {
    lavaKey = key;
    const pos: number[] = [];
    const fill: number[] = [];
    for (const pool of world.lavaPools) {
      const r = pool.markerRadius;
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        const b = ((i + 1) / 32) * Math.PI * 2;
        pos.push(
          pool.x + Math.sin(a) * r, 0.07, pool.z + Math.cos(a) * r,
          pool.x + Math.sin(b) * r, 0.07, pool.z + Math.cos(b) * r,
        );
        fill.push(
          pool.x, 0.03, pool.z,
          pool.x + Math.sin(a) * r, 0.03, pool.z + Math.cos(a) * r,
          pool.x + Math.sin(b) * r, 0.03, pool.z + Math.cos(b) * r,
        );
      }
    }
    updateFatLinesFromArray(lavaLines, pos.length ? pos : new Float32Array(6));
    lavaLines.visible = world.lavaPools.length > 0;
    lavaFill.geometry.dispose();
    lavaFill.geometry = new THREE.BufferGeometry();
    lavaFill.geometry.setAttribute('position', new THREE.Float32BufferAttribute(fill, 3));
    lavaFill.visible = fill.length > 0;
  }
  lavaMat.opacity = 0.65 + 0.35 * (0.5 + 0.5 * Math.sin(now / 180));
  lavaFillMat.opacity = 0.1 + 0.06 * (0.5 + 0.5 * Math.sin(now / 180));
  emberAcc += dt;
  while (emberAcc > 0.12 && world.lavaPools.length) {
    emberAcc -= 0.12;
    const pool = world.lavaPools[Math.floor(Math.random() * world.lavaPools.length)];
    smoke.spawn(
      pool.x + (Math.random() - 0.5) * pool.radius,
      0.1,
      pool.z + (Math.random() - 0.5) * pool.radius,
      (Math.random() - 0.5) * 1.5, 3 + Math.random() * 4, (Math.random() - 0.5) * 1.5,
      0.8, tint.hazard[0], tint.hazard[1], tint.hazard[2], 0.7,
    );
  }
  // caltrop fields: amber hazard ring + scattered spikes, rebuilt only when the
  // deployed set changes. Unlike lava, the visual is a flat, low spike carpet.
  const calKey = world.caltrops.map((c) => `${c.id}:${c.x.toFixed(1)}:${c.z.toFixed(1)}`).join('|');
  if (calKey !== caltropKey) {
    caltropKey = calKey;
    const pos: number[] = [];
    const fill: number[] = [];
    for (const f of world.caltrops) {
      const r = f.radius;
      // dashed boundary so the field reads as a deployed hazard, not lava
      for (let i = 0; i < 16; i += 2) {
        const a = (i / 16) * Math.PI * 2;
        const b = ((i + 1) / 16) * Math.PI * 2;
        pos.push(
          f.x + Math.sin(a) * r, 0.09, f.z + Math.cos(a) * r,
          f.x + Math.sin(b) * r, 0.09, f.z + Math.cos(b) * r,
        );
      }
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const b = ((i + 1) / 16) * Math.PI * 2;
        fill.push(
          f.x, 0.03, f.z,
          f.x + Math.sin(a) * r, 0.03, f.z + Math.cos(a) * r,
          f.x + Math.sin(b) * r, 0.03, f.z + Math.cos(b) * r,
        );
      }
      for (let i = 0; i < 24; i++) {
        const a = caltropNoise(f.id * 31 + i) * Math.PI * 2;
        const rr = Math.sqrt(caltropNoise(f.id * 57 + i + 7)) * r * 0.82;
        const sx = f.x + Math.sin(a) * rr;
        const sz = f.z + Math.cos(a) * rr;
        // A three-axis spike jack, not just a circle marker.
        pos.push(
          sx - 0.26, 0.16, sz, sx + 0.26, 0.16, sz,
          sx, 0.16, sz - 0.26, sx, 0.16, sz + 0.26,
          sx, 0.02, sz, sx, 0.46, sz,
          sx - 0.2, 0.04, sz, sx + 0.2, 0.34, sz,
          sx + 0.2, 0.04, sz, sx - 0.2, 0.34, sz,
          sx, 0.04, sz - 0.2, sx, 0.34, sz + 0.2,
          sx, 0.04, sz + 0.2, sx, 0.34, sz - 0.2,
        );
      }
    }
    updateFatLinesFromArray(caltropLines, pos.length ? pos : new Float32Array(6));
    caltropLines.visible = world.caltrops.length > 0;
    caltropFill.geometry.dispose();
    caltropFill.geometry = new THREE.BufferGeometry();
    caltropFill.geometry.setAttribute('position', new THREE.Float32BufferAttribute(fill, 3));
    caltropFill.visible = fill.length > 0;
  }
  caltropMat.opacity = 0.8 + 0.2 * (0.5 + 0.5 * Math.sin(now / 220));
  caltropFillMat.opacity = 0.04 + 0.03 * (0.5 + 0.5 * Math.sin(now / 220));

  // AI debug overlay: intent, LOS, aim cone (X toggles)
  debugLines.visible = debugAi;
  if (debugAi) {
    let n = 0;
    const push = (...v: number[]) => {
      for (const x of v) debugPos[n++] = x;
    };
    for (const t of world.tanks) {
      const b = world.brains.get(t.id);
      if (!b || !t.alive) continue;
      if (b.debug.intent) {
        push(t.x, 1.4, t.z, b.debug.intent[0], 1.4, b.debug.intent[2]);
      }
      if (b.aim) {
        const yaw = t.heading + t.turretYaw;
        const e = b.debug.err || 0.05;
        for (const s of [-1, 1]) {
          push(
            t.x, 1.4, t.z,
            t.x + Math.sin(yaw + e * s) * 20, 1.4, t.z + Math.cos(yaw + e * s) * 20,
          );
        }
      }
    }
    updateFatLinesFromArray(debugLines, debugPos.subarray(0, n));
  }

  // combat events → particles & scorch rings
  for (const ev of evQueue) {
    audio.event(ev, localTankId, tank.team, world.matchWinner, localAttached);
    if (ev.kind === 'superSpawn') hud.alert('SUPERTANK INBOUND');
    else if (ev.kind === 'bomberInbound') hud.alert('BOMBER RUN');
    else if (ev.kind === 'waveStart') hud.alert(`WAVE ${ev.wave} — ${ev.enemies} HOSTILES`);
    else if (ev.kind === 'waveCleared') hud.alert(`WAVE ${ev.wave} CLEARED`);
    else if (ev.kind === 'volcanoRumble') hud.alert('VOLCANO RUMBLING — ERUPTION IMMINENT');
    else if (ev.kind === 'volcanoErupt') hud.alert('ERUPTION');
    else if (ev.kind === 'matchEnd') hud.alert('MATCH COMPLETE');
    else if (ev.kind === 'kill' && ev.what === 'bomber') hud.alert('BOMBER DOWN');
    else if (ev.kind === 'scanPing') {
      if (ev.owner === undefined) {
        hud.alert('SCAN PING');
        if (ev.pos) scanPulses.push({ x: ev.pos[0], z: ev.pos[2], born: now });
      } else if (ev.owner === localTankId && ev.pos) {
        scanPulses.push({ x: ev.pos[0], z: ev.pos[2], born: now });
      }
    }
    else if (ev.kind === 'powerupEarned' && ev.owner === localTankId) {
      const label = ev.powerup === 'missile' ? 'MISSILE STRIKE [1]'
        : ev.powerup === 'supertank' ? 'SUPERTANK [2]'
          : ev.powerup === 'bomber' ? 'BOMBER RUN [3]' : 'ARTILLERY BOMBARD [4]';
      hud.alert(`${label} READY`);
    }
    else if (ev.kind === 'powerupUsed' && ev.powerup !== 'artillery' && ev.owner === localTankId) {
      // Artillery already shows its aiming banner on the HUD.
      const label = ev.powerup === 'missile' ? 'MISSILE AWAY'
        : ev.powerup === 'supertank' ? 'SUPERTANK ONLINE' : 'BOMBER RUN STARTED';
      hud.alert(label);
    }
    else if (ev.kind === 'baseCaptured') {
      hud.alert(`${ev.team === 0 ? 'GREEN' : 'RED'} CAPTURED THE ${ev.baseTeam === 0 ? 'GREEN' : 'RED'} BASE`);
    }
    else if (ev.kind === 'baseStageCaptured') {
      hud.alert(`${ev.team === 0 ? 'GREEN' : 'RED'} TOOK ${ev.baseTeam === 0 ? 'GREEN' : 'RED'} BASE STAGE ${ev.stage}/${ev.stages}`);
    }
    else if (ev.kind === 'droneLaunched') {
      hud.alert(ev.team === 1 ? 'ENEMY BASE DRONES DEPLOYED' : 'DEFENSE DRONES DEPLOYED');
    }
    else if (ev.kind === 'aiOrder' && ev.team === tank.team) {
      playerSquadOrder = ev.order;
      hud.alert(ev.order === 'follow' ? 'SQUAD: FOLLOW ME'
        : ev.order === 'capture' ? 'SQUAD: CAPTURE THE POINT' : 'SQUAD: DEFEND THE BASE');
    }
    else if (ev.kind === 'ionStorm') hud.alert('ION STORM — RADAR DOWN');
    else if (ev.kind === 'radarDown') hud.alert('RADAR DISH DESTROYED — ENEMY AIM DEGRADED');
    else if (ev.kind === 'coopWingman') hud.alert('WINGMAN DEPLOYED');
    else if (ev.kind === 'meteorInbound') hud.alert('METEOR SHOWER INBOUND');
    else if (ev.kind === 'missileLock') { /* persistent HUD lock is state-driven */ }
    else if (ev.kind === 'selfDestructArmed' && ev.id === localTankId) hud.alert('SELF-DESTRUCT ARMED — 10s');
    else if (ev.kind === 'bombTelegraph') lastBombBlip = now;
    else if (ev.kind === 'artilleryCalled') hud.alert('ARTILLERY INBOUND — 4 SHELLS');
    if (ev.kind === 'fire' && ev.owner === localTankId) shakeAmp = Math.min(0.35, shakeAmp + 0.035);
    if (ev.kind === 'explosion') {
      const d = Math.hypot(ev.pos[0] - tank.x, ev.pos[2] - tank.z);
      shakeAmp = Math.min(1, shakeAmp + explosionShake(d, ev.radius, ev.source));
    }
    if (ev.kind === 'tankKilled' && ev.id === localTankId) shakeAmp = Math.min(0.8, shakeAmp + 0.3);
    // killfeed
    if (ev.kind === 'tankKilled') {
      if (ev.id === localTankId) {
        lastKillerId = ev.by;
        deathCam = beginDeathCam(now, ev.pos, ev.by, world.bomber?.id ?? null);
        deathLabel = `KILLED BY: ${killedByLabel({
          by: ev.by,
          cause: ev.cause,
          source: ev.source,
          killerKind: ev.by === null ? undefined : world.brains.get(ev.by)?.kind,
        })}`;
        spectatedId = null;
        const killerName = ev.by !== null ? mpPlayerMap.get(ev.by)?.name : null;
        killfeed.push({ text: ev.cause === 'selfDestruct' ? 'YOU SELF-DESTRUCTED' : ev.by === null ? 'THE ZONE KILLED YOU' : killerName ? `${killerName} KILLED YOU` : 'ENEMY KILLED YOU', born: now });
      } else if (ev.by === localTankId) {
        const victimName = mpPlayerMap.get(ev.id)?.name;
        killfeed.push({ text: victimName ? `YOU KILLED ${victimName}` : `YOU KILLED ${world.brains.get(ev.id)?.kind === 'super' ? 'SUPERTANK' : 'TANK'}`, born: now });
      } else if (ev.cause === 'selfDestruct') {
        killfeed.push({ text: 'ENEMY SELF-DESTRUCTED', born: now });
      } else if (mp) {
        const killerName = ev.by !== null ? mpPlayerMap.get(ev.by)?.name : null;
        const victimName = mpPlayerMap.get(ev.id)?.name;
        if (killerName) killfeed.push({ text: `${killerName} KILLED ${victimName ?? 'TANK'}`, born: now });
        else if (victimName) killfeed.push({ text: `${victimName} DESTROYED`, born: now });
      }
    } else if (ev.kind === 'kill' && ev.by === localTankId) {
      killfeed.push({ text: ev.what === 'bomber' ? 'YOU DOWNED BOMBER' : 'YOU DOWNED MISSILE', born: now });
    }
    if (ev.kind === 'blockDestroyed' && ev.by !== localTankId && Math.hypot(ev.pos[0] - tank.x, ev.pos[2] - tank.z) < 4) {
      shakeAmp = Math.min(0.5, shakeAmp + impactShake(Math.hypot(ev.pos[0] - tank.x, ev.pos[2] - tank.z)));
    }
    if (ev.kind === 'fire') {
      const muzzle = ev.owner === localTankId ? turretMuzzle(tank) : null;
      const fx = muzzle?.[0] ?? ev.pos[0];
      const fy = muzzle?.[1] ?? ev.pos[1];
      const fz = muzzle?.[2] ?? ev.pos[2];
      for (let i = 0; i < 8; i++) {
        smoke.spawn(
          fx, fy, fz,
          ev.dir[0] * 12 + (Math.random() - 0.5) * 6,
          ev.dir[1] * 12 + (Math.random() - 0.5) * 6,
          ev.dir[2] * 12 + (Math.random() - 0.5) * 6,
          0.15, tint.tracer[0], tint.tracer[1], tint.tracer[2], 0.6,
        );
      }
    } else if (ev.kind === 'blockDestroyed') {
      for (let i = 0; i < 6; i++) {
        smoke.spawn(
          ev.pos[0], ev.pos[1], ev.pos[2],
          (Math.random() - 0.5) * 8, Math.random() * 6, (Math.random() - 0.5) * 8,
          0.4, tint.spark[0], tint.spark[1], tint.spark[2], 0.4,
        );
      }
    } else if (ev.kind === 'shellImpact') {
      scorch(ev.pos[0], ev.pos[2], 1.2);
      for (let i = 0; i < 10; i++) {
        smoke.spawn(
          ev.pos[0], ev.pos[1] + 0.1, ev.pos[2],
          (Math.random() - 0.5) * 7, Math.random() * 5, (Math.random() - 0.5) * 7,
          0.35, tint.spark[0], tint.spark[1], tint.spark[2], 0.4,
        );
      }
    } else if (ev.kind === 'explosion') {
      if (ev.pos[1] < 5) scorch(ev.pos[0], ev.pos[2], ev.radius);
      for (let i = 0; i < 40; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 4 + Math.random() * 8;
        smoke.spawn(
          ev.pos[0], ev.pos[1] + 0.2, ev.pos[2],
          Math.sin(a) * s, Math.random() * 9, Math.cos(a) * s,
          0.7, tint.hazard[0], tint.hazard[1], tint.hazard[2], 0.8,
        );
      }
    } else if (ev.kind === 'tankKilled') {
      scorch(ev.pos[0], ev.pos[2], 2.5);
      for (let i = 0; i < 60; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 3 + Math.random() * 10;
        smoke.spawn(
          ev.pos[0], ev.pos[1], ev.pos[2],
          Math.sin(a) * s, Math.random() * 12, Math.cos(a) * s,
          1, tint.hazard[0], tint.hazard[1], tint.hazard[2], 0.9,
        );
      }
    }
  }

  const spectators = tank.alive || mp ? [] : livingSpectators(world.tanks, localTankId);
  if (!tank.alive && deathCam) {
    const previousStage = deathCam.stage;
    const killerId = deathCam.killerId;
    const killerAvailable = killerId !== null && (
      (world.bomber?.alive === true && world.bomber.id === killerId) ||
      spectators.some((t) => t.id === killerId)
    );
    deathCam = updateDeathCam(deathCam, now, killerAvailable);
    if (previousStage === 'explosion' && deathCam.stage === 'killer' && !deathCam.focusPos) {
      deathCam = {
        ...deathCam,
        focusPos: [camera.position.x, camera.position.y, camera.position.z],
      };
    }
  }
  const canSpectate = !deathCam || deathCam.stage === 'spectator';
  if (tank.alive) {
    spectatedId = null;
  } else if (canSpectate && spectators.length) {
    if (spectatedId === null) {
      spectatedId = spectators.find((t) => t.id === lastKillerId)?.id ?? spectators[0].id;
    } else if (!spectators.some((t) => t.id === spectatedId)) {
      spectatedId = spectators[0].id;
    }
  }
  const spectatedTank = canSpectate ? spectators.find((t) => t.id === spectatedId) ?? null : null;
  if (world.phase === 'over' && !matchReported && canSpectate) {
    matchReported = true;
    showGameOver();
  }

  // sync transforms from sim state
  hull.group.position.set(playerView.x, 0, playerView.z);
  hull.group.rotation.y = playerView.heading;
  turret.group.position.set(tank.turretPivot.x, tank.turretPivot.y, tank.turretPivot.z);
  turret.group.rotation.y = playerView.turretYaw;
  turret.group.rotation.x = -playerView.gunPitch; // +pitch = barrel up

  // The tactical artillery view looks straight down from above the arena, so
  // the normal fog wall would swallow the whole map: push it out while aiming.
  const artilleryView = world.artilleryAim !== null || world.tick < world.artilleryWatchUntil;
  sceneFog.near = artilleryView ? 300 : 60;
  sceneFog.far = artilleryView ? 900 : 260;
  artilleryCamActive = false;

  // camera = rigid gun mount (see GUN_EYE above); debug override stays world-space
  if (demoMode && settings.director && (!settings.directorFirstPerson || !tank.alive)) {
    updateDirectorCamera(dt);
    sceneFog.near = 300;
    sceneFog.far = 1200;
  } else if (demoMode && settings.director && settings.directorFirstPerson) {
    GUN_EYE.set(0, tank.turret.size.y * BLOCK_SIZE + 0.25, -0.9);
    turret.group.updateWorldMatrix(true, false);
    camera.position.copy(GUN_EYE).applyMatrix4(turret.group.matrixWorld);
    camera.quaternion
      .setFromRotationMatrix(turret.group.matrixWorld)
      .multiply(Q_HALF_TURN);
  } else if (debug.cam) {
    camera.position.set(...debug.cam.p);
    camera.lookAt(...debug.cam.l);
  } else if (artilleryView) {
    // Fixed overhead view: the whole arena stays selectable.
    artilleryCamActive = true;
    camera.position.set(0, ARTILLERY_CAM_HEIGHT, 0.01);
    camera.lookAt(0, 0, 0);
  } else if (!mp && deathCam?.stage === 'explosion') {
    const age = (now - deathCam.startedAt) / 1000;
    const a = age * 0.25;
    camera.position.set(
      deathCam.pos[0] + Math.sin(a) * 7,
      deathCam.pos[1] + 3.5,
      deathCam.pos[2] + Math.cos(a) * 7,
    );
    camera.lookAt(deathCam.pos[0], deathCam.pos[1], deathCam.pos[2]);
  } else if (!mp && deathCam?.stage === 'killer') {
    if (deathCam.focusPos) camera.position.set(...deathCam.focusPos);
    const killerId = deathCam.killerId;
    const killerBomber = world.bomber?.alive && world.bomber.id === killerId ? world.bomber : null;
    const killerTank = world.tanks.find((t) => t.alive && t.id === killerId);
    if (killerBomber) {
      // Keep the death-camera position; only swing focus to the killer.
      camera.lookAt(killerBomber.pos[0], killerBomber.pos[1], killerBomber.pos[2]);
    } else if (killerTank) {
      fillTankView(killerTank, scratchView);
      camera.lookAt(scratchView.x, 1.2, scratchView.z);
    } else {
      camera.lookAt(deathCam.pos[0], deathCam.pos[1], deathCam.pos[2]);
    }
  } else if (!tank.alive && spectatedTank) {
    // spectator chase cam: watch the selected living tank, behind its turret
    fillTankView(spectatedTank, spectatorView);
    placeTurretChaseCamera(spectatorView);
  } else if (!tank.alive) {
    // no living targets: hold on the wreck
    camera.position.set(playerView.x + 6, 4, playerView.z + 6);
    camera.lookAt(playerView.x, 1, playerView.z);
  } else if (world.bomber?.playerControlled) {
    const b = world.bomber;
    fillMotionPos(b, scratchPos);
    if (underBomber && world.bomberAim) {
      camera.position.set(scratchPos.x - b.dir[0] * 1.5, scratchPos.y - 4, scratchPos.z - b.dir[2] * 1.5);
      camera.lookAt(world.bomberAim.x, 0.3, world.bomberAim.z);
    } else {
      camera.position.set(scratchPos.x - b.dir[0] * 18, scratchPos.y + 6, scratchPos.z - b.dir[2] * 18);
      camera.lookAt(scratchPos.x + b.dir[0] * 20, scratchPos.y - 2, scratchPos.z + b.dir[2] * 20);
    }
  } else if (chase) {
    placeTurretChaseCamera(playerView);
  } else {
    GUN_EYE.set(0, tank.turret.size.y * BLOCK_SIZE + 0.25, -0.9);
    turret.group.updateWorldMatrix(true, false);
    camera.position.copy(GUN_EYE).applyMatrix4(turret.group.matrixWorld);
    camera.quaternion
      .setFromRotationMatrix(turret.group.matrixWorld)
      .multiply(Q_HALF_TURN);
  }
  if (settings.shake && !simPaused && !(demoMode && settings.director && !settings.directorFirstPerson) && shakeAmp > 0.001 && deathCam?.stage !== 'killer') {
    camera.position.x += (Math.random() - 0.5) * shakeAmp;
    camera.position.y += (Math.random() - 0.5) * shakeAmp;
    camera.position.z += (Math.random() - 0.5) * shakeAmp;
  }

  camera.getWorldDirection(audioForward);
  audioUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
  audio.update(dt, {
    active: gameStarted && world.phase === 'play' && !simPaused,
    localAttached,
    local: tank,
    command: cmd,
    world,
    listener: {
      x: camera.position.x, y: camera.position.y, z: camera.position.z,
      fx: audioForward.x, fy: audioForward.y, fz: audioForward.z,
      ux: audioUp.x, uy: audioUp.y, uz: audioUp.z,
    },
  });

  const syncMs = performance.now() - syncStart;
  renderer.info.reset();
  const renderStart = performance.now();
  post.render(now / 1000);
  const renderMs = performance.now() - renderStart;
  const drawCalls = renderer.info.render.calls;
  const drawTris = renderer.info.render.triangles;

  // line-of-fire sight: muzzle → predicted first impact
  let aimPoint: {
    x: number; y: number; distance: number; hit: boolean; moon: boolean;
  } | null = null;
  const traceStart = performance.now();
  if (tank.alive && !directorFree) {
    const dir = turretForward(tank);
    const muzzle = turretToWorld(tank, [0, BLOCK_SIZE, (tank.turret.size.z / 2) * BLOCK_SIZE + 0.15]);
    const tr = traceShot(world, muzzle, dir, 400, 0);
    trajPos[0] = muzzle[0]; trajPos[1] = muzzle[1]; trajPos[2] = muzzle[2];
    trajPos[3] = tr.pos[0]; trajPos[4] = tr.pos[1]; trajPos[5] = tr.pos[2];
    // impact cross
    const s = 0.5;
    trajPos[6] = tr.pos[0] - s; trajPos[7] = tr.pos[1]; trajPos[8] = tr.pos[2];
    trajPos[9] = tr.pos[0] + s; trajPos[10] = tr.pos[1]; trajPos[11] = tr.pos[2];
    trajPos[12] = tr.pos[0]; trajPos[13] = tr.pos[1]; trajPos[14] = tr.pos[2] - s;
    trajPos[15] = tr.pos[0]; trajPos[16] = tr.pos[1]; trajPos[17] = tr.pos[2] + s;
    updateFatLinesFromArray(trajLines, trajPos);
    trajLines.visible = true;

    // Third person views the gun from behind and above, so screen center is
    // parallel to — not on — the shell path. Project the real first impact to
    // place the reticle and its range readout on the actual target.
    if (!artilleryView && !world.bomber?.playerControlled) {
      camera.updateMatrixWorld();
      aimProject.set(tr.pos[0], tr.pos[1], tr.pos[2]).project(camera);
      if (aimProject.z > -1 && aimProject.z < 1) {
        aimPoint = {
          x: aimProject.x * 0.5 + 0.5,
          y: 0.5 - aimProject.y * 0.5,
          distance: Math.hypot(tr.pos[0] - muzzle[0], tr.pos[1] - muzzle[1], tr.pos[2] - muzzle[2]),
          hit: tr.hit !== 'max',
          moon: tr.hit === 'max' && aimHitsMoon(muzzle, dir),
        };
      }
    }
  } else {
    trajLines.visible = false;
  }

  // Damp the projected reticle so nearby branches, walls and passing targets
  // do not make it snap between ranges every frame. Chase views need more
  // damping than the periscope because their parallax amplifies distance
  // changes.
  if (aimPoint) {
    if (!aimSmooth.active) {
      aimSmooth.x = aimPoint.x;
      aimSmooth.y = aimPoint.y;
      aimSmooth.distance = aimPoint.distance;
      aimSmooth.hit = aimPoint.hit;
      aimSmooth.moon = aimPoint.moon;
      aimSmooth.missFrames = 0;
      aimSmooth.moonFrames = 0;
      aimSmooth.active = true;
    } else {
      const kp = 1 - Math.exp(-dt / (chase ? 0.11 : 0.04));
      const kd = 1 - Math.exp(-dt / (chase ? 0.3 : 0.12));
      aimSmooth.x += (aimPoint.x - aimSmooth.x) * kp;
      aimSmooth.y += (aimPoint.y - aimSmooth.y) * kp;
      aimSmooth.distance += (aimPoint.distance - aimSmooth.distance) * kd;
      if (aimPoint.hit) {
        aimSmooth.hit = true;
        aimSmooth.missFrames = 0;
      } else if (++aimSmooth.missFrames > (chase ? 6 : 2)) {
        aimSmooth.hit = false;
      }
      if (aimPoint.moon) {
        aimSmooth.moon = true;
        aimSmooth.moonFrames = 6;
      } else if (aimSmooth.moonFrames > 0) {
        aimSmooth.moonFrames--;
      } else {
        aimSmooth.moon = false;
      }
    }
    aimPoint = {
      x: aimSmooth.x,
      y: aimSmooth.y,
      distance: aimSmooth.distance,
      hit: aimSmooth.hit,
      moon: aimSmooth.moon,
    };
  } else {
    aimSmooth.active = false;
  }
  const traceMs = performance.now() - traceStart;

  // HUD: band + radar + reticle + alerts
  const hudStart = performance.now();
  const superIds = new Set<number>();
  const tankHeadings = new Map<number, number>();
  const tankTurrets = new Map<number, number>();
  for (const t of world.tanks) {
    fillTankView(t, scratchView);
    tankHeadings.set(t.id, scratchView.heading);
    tankTurrets.set(t.id, scratchView.turretYaw);
    const b = world.brains.get(t.id);
    if (b?.kind === 'super' || t.variant === 'super') superIds.add(t.id);
  }
  const scanners = world.structures
    .filter((s) => (s.kind === 'scan' || (s.kind === 'beacon' && s.owner === localTankId)) && radarDishActive(s))
    .map((s) => ({ x: s.x, z: s.z }));
  while (scanPulses.length && now - scanPulses[0].born >= 1200) scanPulses.shift();
  const scanRings = scanPulses
    .map((p) => ({ x: p.x, z: p.z, progress: pulseProgress(now, p.born) }))
    .filter((p): p is { x: number; z: number; progress: number } => p.progress !== null);
  const runtime = world.abilities.get(localTankId);
  const ownBase = world.bases.find((b) => b.team === tank.team);
  const repairing = world.mode === 'tdm' && tank.alive && ownBase !== undefined &&
    Math.hypot(tank.x - ownBase.repairX, tank.z - ownBase.repairZ) <= ownBase.repairRadius;
  const abilityRemaining = runtime ? Math.max(0, runtime.cooldownUntil - world.tick) : 0;
  const abilityCooldown = runtime ? Math.max(1, abilityCooldownTicks(runtime.id)) : 1;
  const abilityLimited = runtime ? abilityUsesCharges(runtime.id) : false;
  const allies = world.mode !== 'ffa'
    ? world.tanks
        .filter((t) => t.id !== localTankId && t.alive && t.team === tank.team)
        .map((t) => {
          fillTankView(t, scratchView);
          return {
            id: t.id,
            x: scratchView.x,
            z: scratchView.z,
            heading: scratchView.heading,
            turretYaw: scratchView.turretYaw,
            super: world.brains.get(t.id)?.kind === 'super',
          };
        })
    : [];
  const spec = runtime ? ABILITIES.find((a) => a.id === runtime.id) : undefined;
  const ability = runtime && spec && PLAYABLE_ABILITY_IDS.includes(runtime.id)
    ? {
        code: spec.code,
        charges: abilityLimited ? runtime.charges : null,
        cooldownFrac: abilityRemaining <= 0 ? 1 : 1 - abilityRemaining / abilityCooldown,
        cooldownSeconds: Math.ceil(abilityRemaining / 60),
      }
    : null;
  hud.draw({
    tick: world.tick,
    heading: playerView.heading,
    turretYaw: playerView.turretYaw,
    x: playerView.x,
    z: playerView.z,
    radarRange,
    known: world.awareness.get(localTankId),
    contactColors: mp
      ? new Map([...mpPlayerMap.values()]
        .filter((p) => p.id !== localTankId)
        .map((p) => [p.id, world.mode !== 'ffa'
          ? (p.team === tank.team ? 0x39ff6b : 0xff4433)
          : p.color]))
      : new Map(),
    tankHeadings,
    tankTurrets,
    missiles: world.missiles.map((m) => ({
      id: m.id,
      x: m.pos[0],
      z: m.pos[2],
      heading: Math.atan2(m.dir[0], m.dir[2]),
      targeted: m.targetId === localTankId,
      scale: m.scale,
      mode: m.mode,
      owner: m.owner,
      owned: m.owner === localTankId,
    })),
    missileLocks: world.missiles.filter((m) => m.alive && m.targetId === localTankId).length,
    pointDefense: tank.pointDefense === true,
    scanners,
    scanPulses: scanRings,
    bomber: world.bomber ? {
      x: world.bomber.pos[0],
      z: world.bomber.pos[2],
      heading: Math.atan2(world.bomber.dir[0], world.bomber.dir[2]),
    } : null,
    bomberBlip: world.bomber?.playerControlled === true || now - lastBombBlip < 3000,
    superIds,
    storm: world.stormUntil > world.tick,
    stormSeconds: Math.max(0, (world.stormUntil - world.tick) / 60),
    hazard: world.hazard,
    score: mp ? (mpLocalPlayer?.score ?? 0) : world.score,
    lives: mp ? (mpLocalPlayer?.lives ?? 0) : world.lives,
    mode: world.mode,
    rules: world.rules,
    wave: world.wave,
    waveState: world.waveState,
    team: tank.team,
    teamScores: world.teamScores,
    allies,
    bases: world.bases.flatMap((b) =>
      b.stages.map((s) => ({ team: b.team, x: s.x, z: s.z, radius: s.radius })),
    ),
    captures: world.captures,
    squadOrder: playerSquadOrder,
    repairing,
    cooldownFrac: 1 - Math.min(1, tank.cooldown / (SHELL_COOLDOWN * tank.stats.fireRateMul)),
    secondsLeft: world.matchTicks > 0
      ? Math.max(0, (world.matchTicks - world.tick) / 60)
      : Math.max(0, world.tick / 60),
    palette: PALETTES[settings.palette % PALETTES.length],
    alive: tank.alive,
    status: mpStatus.get(localTankId) ?? tankSystems(tank),
    killfeed,
    threatBearing: playerThreatBearing(),
    elevation: playerView.gunPitch,
    aim: aimPoint,
    directorFree,
    selfDestructSeconds: mp ? null : (tank.selfDestructTick === null ? null : Math.max(0, (tank.selfDestructTick - world.tick) / 60)),
    spectator: !mp && spectatedTank ? {
      label: spectatorLabel(spectatedTank, world.brains.get(spectatedTank.id)?.kind),
      secondsLeft: Math.max(0, (world.respawnTick - world.tick) / 60),
    } : null,
    deathcam: !mp && deathCam && deathCam.stage !== 'spectator' ? deathLabel : null,
    respawnReady: mp
      ? !tank.alive && mpLocalPlayer !== null && mpLocalPlayer.respawnTick > 0 && world.tick >= mpLocalPlayer.respawnTick
      : canSpectate && !tank.alive && world.respawnTick > 0 && world.tick >= world.respawnTick,
    ability,
    mineBlips: world.mines.filter((m) => m.owner === localTankId).map((m) => ({ x: m.x, z: m.z, armed: m.armed })),
    caltropBlips: world.caltrops.filter((c) => c.owner === localTankId).map((c) => ({ x: c.x, z: c.z })),
    shieldLines: world.fences
      .filter((f) => f.owner === localTankId && fenceAlive(world, f))
      .map((f) => ({ ax: f.ax, az: f.az, bx: f.bx, bz: f.bz })),
    streak: mp ? (mpLocalPlayer?.streak ?? 0) : world.playerStreak,
    powerups: mp ? (mpLocalPlayer?.powerups ?? { missile: false, supertank: false, bomber: false, artillery: false }) : world.powerups,
    artilleryAim: world.artilleryAim !== null,
    bomberRun: world.bomber?.playerControlled === true,
    bomberSecondsLeft: world.bomber?.playerControlled === true
      ? Math.max(0, ((world.bomber.runUntilTick ?? world.tick) - world.tick) / 60)
      : null,
    now,
    mobile: touchEnabled,
  });
  const hudMs = performance.now() - hudStart;

  if (perfSampling) {
    recordSample({
      t: now,
      total: performance.now() - frameStart,
      sim: simMs,
      sync: syncMs,
      render: renderMs,
      trace: traceMs,
      hud: hudMs,
      calls: drawCalls,
      tris: drawTris,
      structs: world.structures.length,
      visibleStructs,
      tanks: world.tanks.length,
      shells: world.shells.length,
      drones: world.drones.filter((d) => d.alive && d.active).length,
      x: playerView.x,
      z: playerView.z,
      tick: world.tick,
    });
  }

  frames++;
  fpsWindow += dt;
  if (fpsWindow >= 0.5) {
    fps = Math.round(frames / fpsWindow);
    frames = 0;
    fpsWindow = 0;
  }
  if (settings.devMode) {
    const net = mpNetInfo
      ? ` · ${mpNetInfo.relay ? 'RELAY' : 'DIRECT'}${mpNetInfo.rttMs !== null ? ` ${mpNetInfo.rttMs}ms` : ''}`
      : '';
    stats.textContent = `FPS ${fps} · calls ${renderer.info.render.calls} · tick ${world.tick} · v ${tank.speed.toFixed(1)} m/s · aa ${aa.activeCount} · ${settings.mode}/${settings.ability} · ${chase ? 'chase' : 'scope'} [C]${net}`;
  }
}
requestAnimationFrame(frame);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  post.resize(window.innerWidth, window.innerHeight);
  const lineRes = renderer.getDrawingBufferSize(new THREE.Vector2());
  setLineResolution(lineRes.x, lineRes.y, renderer.getPixelRatio());
});