/**
 * Browser side of the FFA room protocol. The server is authoritative; this
 * module only sends commands, receives snapshots, and folds each snapshot into
 * the local visual World. It never steps the simulation.
 */
import {
  PROTOCOL_VERSION,
  createBaseTurret,
  createBrain,
  createEnemyTank,
  createTank,
  stepAwareness,
  type Bomber,
  type BlockType,
  type CaltropField,
  type ClientMessage,
  type Drone,
  type Fence,
  type GridDelta,
  type LavaPool,
  type Mine,
  type Shell,
  type Missile,
  type ServerMessage,
  type Snapshot,
  type Tank,
  type TankCommand,
  type TankStatus,
  type Telegraph,
  type World,
} from '@vectorzone/sim';

export interface MpOptions {
  server: string;
  room: string;
  name: string;
  players: number;
  map: 'classic' | 'battleground';
  ability: 'mines' | 'scanner' | 'shield' | 'caltrops';
  seed: number;
}

export interface MpConsumed {
  snapshot: Snapshot;
  events: Snapshot['events'];
}

function visualTank(s: Snapshot['tanks'][number]): Tank {
  let tank: Tank;
  if (s.kind === 'turret') {
    tank = createBaseTurret(s.id, s.team, s.x, s.z, s.heading);
    tank.dormant = false;
  } else if (s.kind === 'player') {
    tank = createTank(s.id, s.x, s.z, s.heading, s.team, true);
  } else {
    tank = createEnemyTank(s.id, s.kind, s.x, s.z, s.heading, s.team);
  }
  tank.spawnTick = -1000;
  return tank;
}

function resetGrid(grid: { size: { x: number; y: number; z: number }; cells: ({ type: BlockType; hp: number } | null)[]; rev: number }, d: GridDelta): void {
  if (!d.reset) return;
  grid.size.x = d.reset.size[0];
  grid.size.y = d.reset.size[1];
  grid.size.z = d.reset.size[2];
  grid.cells = d.reset.cells.map((c) => (c ? { type: c.type, hp: c.hp } : null));
  grid.rev++;
}

function applyGridDelta(world: World, d: GridDelta): void {
  if (d.kind === 'tank') {
    const tank = world.tanks.find((t) => t.id === d.id);
    if (!tank) return;
    const grid = d.part === 'turret' ? tank.turret : tank.hull;
    if (d.reset) {
      resetGrid(grid, d);
      return;
    }
    for (const c of d.changes ?? []) {
      grid.cells[c.index] = c.remove
        ? null
        : c.type
          ? { type: c.type, hp: c.hp ?? 1 }
          : grid.cells[c.index];
    }
    grid.rev++;
    return;
  }

  let structure = world.structures.find((s) => s.id === d.id);
  if (!structure && d.structure && d.reset) {
    const grid = { size: { x: 1, y: 1, z: 1 }, cells: [], rev: 0 };
    resetGrid(grid, d);
    structure = { id: d.id, kind: d.structure.kind, x: d.structure.x, z: d.structure.z, grid };
    world.structures.push(structure);
    return;
  }
  if (!structure) return;
  if (d.reset) {
    resetGrid(structure.grid, d);
    return;
  }
  for (const c of d.changes ?? []) {
    structure.grid.cells[c.index] = c.remove
      ? null
      : c.type
        ? { type: c.type, hp: c.hp ?? 1 }
        : structure.grid.cells[c.index];
  }
  structure.grid.rev++;
}

/** Fold a host snapshot into the local visual world. */
export function applySnapshot(world: World, snap: Snapshot): Map<number, TankStatus> {
  world.tick = snap.tick;
  world.phase = snap.phase;
  world.teamScores = [snap.teamScores[0], snap.teamScores[1]];
  world.matchWinner = snap.matchWinner;

  const kinds = new Map<number, string>();
  const seen = new Set<number>();
  for (const s of snap.tanks) {
    seen.add(s.id);
    kinds.set(s.id, s.kind);
    let tank = world.tanks.find((t) => t.id === s.id);
    const previousKind = tank ? (tank as Tank & { mpKind?: string }).mpKind : undefined;
    const respawned = tank !== undefined && !tank.alive && s.alive;
    if (!tank || previousKind !== s.kind || respawned) {
      tank = visualTank(s);
      (tank as Tank & { mpKind?: string }).mpKind = s.kind;
      if (!s.human && s.kind !== 'player') world.brains.set(s.id, createBrain(s.kind));
      const at = world.tanks.findIndex((t) => t.id === s.id);
      if (at >= 0) world.tanks[at] = tank;
      else world.tanks.push(tank);
    }
    tank.x = s.x;
    tank.z = s.z;
    tank.heading = s.heading;
    tank.speed = s.speed;
    tank.turretYaw = s.turretYaw;
    tank.gunPitch = s.gunPitch;
    tank.alive = s.alive;
  }
  world.tanks = world.tanks.filter((t) => seen.has(t.id));

  world.missiles = snap.missiles.map((m): Missile => ({
    id: m.id,
    pos: [m.x, m.y, m.z],
    dir: [m.dirX, 0, m.dirZ],
    speed: 0,
    age: 0,
    maxAge: 1e9,
    alive: true,
    targetKind: m.targetKind,
    targetId: m.targetId,
    owner: m.owner,
    mode: m.mode,
    acquireRange: 0,
    scale: m.scale,
    tracking: false,
    turnRate: 0,
    interceptTick: null,
    interceptorId: null,
    defenseShotsFired: 0,
    nextDefenseShotTick: 0,
    lastDefenseTick: 0,
  }));

  world.shells = snap.shells.map((sh): Shell => ({
    id: sh.id, owner: sh.owner, pos: [sh.x, sh.y, sh.z], dir: [sh.dirX, sh.dirY, sh.dirZ],
    budget: 1, alive: true,
  }));
  world.mines = snap.mines.map((m): Mine => ({
    id: m.id, owner: m.owner, x: m.x, z: m.z,
    armedTick: 0, untilTick: m.untilTick, armed: m.armed,
  }));
  world.caltrops = snap.caltrops.map((c): CaltropField => ({
    id: c.id, owner: c.owner, x: c.x, z: c.z, radius: c.radius, untilTick: c.untilTick,
  }));
  world.fences = snap.fences.map((f): Fence => ({
    id: f.id, owner: f.owner, ax: f.ax, az: f.az, bx: f.bx, bz: f.bz,
    pylonA: 0, pylonB: 0, height: f.height, kind: f.kind, charges: f.charges,
    untilTick: f.untilTick, passTeam: f.passTeam,
  }));
  world.drones = snap.drones.map((d): Drone => ({
    id: d.id, team: d.team, baseTeam: d.team, stage: 0,
    x: d.x, y: d.y, z: d.z, dirX: d.dirX, dirZ: d.dirZ,
    hp: 1, alive: d.alive, active: d.active, cooldown: 0,
    angle: 0, orbitDir: 1, targetId: null,
  }));
  world.telegraphs = snap.telegraphs.map((t): Telegraph => ({
    x: t.x, z: t.z, impactTick: t.impactTick, radius: t.radius, kind: t.kind,
    ownerId: t.ownerId, sx: t.sx, sy: t.sy, sz: t.sz, startTick: t.startTick,
  }));
  world.lavaPools = snap.lavaPools.map((p): LavaPool => ({
    x: p.x, z: p.z, radius: p.radius, markerRadius: p.markerRadius, untilTick: p.untilTick,
  }));
  world.bomber = snap.bomber
    ? ({
        id: snap.bomber.id,
        pos: [snap.bomber.x, snap.bomber.y, snap.bomber.z],
        dir: [snap.bomber.dirX, 0, snap.bomber.dirZ],
        speed: 0,
        hp: 1,
        alive: snap.bomber.alive,
        nextBomb: 1e9,
        targetId: 0,
      } satisfies Bomber)
    : null;

  for (const d of snap.gridDeltas) applyGridDelta(world, d);

  // Snapshot events drive gunfire reveals, particles, killfeeds, and threats.
  world.events = snap.events;
  stepAwareness(world);

  return new Map(snap.tanks.map((t) => [t.id, t.status]));
}

export class MpClient {
  readonly options: MpOptions;
  readonly url: string;
  connected = false;
  playerId = 0;
  private ws: WebSocket | null = null;
  private latest: Snapshot | null = null;
  private events: Snapshot['events'] = [];
  private seq = 0;
  onWelcome: ((playerId: number) => void) | null = null;
  onError: ((message: string) => void) | null = null;

  constructor(options: MpOptions) {
    this.options = options;
    const url = new URL(options.server);
    url.searchParams.set('room', options.room);
    url.searchParams.set('players', String(options.players));
    url.searchParams.set('map', options.map);
    url.searchParams.set('ability', options.ability);
    url.searchParams.set('seed', String(options.seed));
    this.url = url.toString();
    this.connect();
  }

  private connect(): void {
    const ws = new WebSocket(this.url);
    this.ws = ws;
    ws.addEventListener('open', () => {
      const join: ClientMessage = { type: 'join', version: PROTOCOL_VERSION, name: this.options.name };
      ws.send(JSON.stringify(join));
    });
    ws.addEventListener('message', (ev) => {
      let msg: ServerMessage;
      try {
        msg = JSON.parse(String(ev.data)) as ServerMessage;
      } catch {
        return;
      }
      if (msg.type === 'welcome') {
        if (msg.protocol !== PROTOCOL_VERSION) {
          this.onError?.('PROTOCOL MISMATCH');
          ws.close();
          return;
        }
        this.connected = true;
        this.playerId = msg.playerId;
        this.onWelcome?.(msg.playerId);
      } else if (msg.type === 'snapshot') {
        this.latest = msg.snapshot;
        this.events.push(...msg.snapshot.events);
      } else if (msg.type === 'error') {
        this.onError?.(msg.message);
      }
    });
    ws.addEventListener('close', () => {
      this.connected = false;
    });
    ws.addEventListener('error', () => {
      this.onError?.('CONNECTION FAILED');
    });
  }

  /** Consume the newest snapshot and all events collected since the last pull. */
  consume(): MpConsumed | null {
    if (!this.latest) return null;
    const snapshot = this.latest;
    const events = this.events;
    this.latest = null;
    this.events = [];
    return { snapshot, events };
  }

  sendCommand(command: TankCommand): void {
    if (!this.connected || !this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    // Send every rendered frame. At 60 Hz this preserves one-frame fire/deploy
    // edges; the server only keeps the latest command per player.
    this.seq++;
    this.ws.send(JSON.stringify({ type: 'input', seq: this.seq, command }));
  }
}
