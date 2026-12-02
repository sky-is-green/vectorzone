/**
 * Authoritative FFA room server. Runs the shared @vectorzone/sim at 60 Hz,
 * accepts command packets from WebSocket clients, and broadcasts snapshots.
 *
 * Run: npm run dev -w packages/server
 * Client: http://localhost:5173/?mp=ws://localhost:8788&players=2&name=ALPHA
 */
import { createServer } from 'node:http';
import { WebSocket, WebSocketServer } from 'ws';
import {
  ABILITY_IDS,
  PROTOCOL_VERSION,
  Room,
  roomSeed,
  TICK_DT,
  type AbilityId,
  type ClientMessage,
  type LobbyState,
  type MapId,
  type ServerMessage,
  type SimEvent,
  type Snapshot,
} from '@vectorzone/sim';

const PORT = Number(process.env.PORT ?? 8788);
const HOST = process.env.HOST ?? '0.0.0.0';
const SNAPSHOT_EVERY = 1; // 60 Hz snapshots for the first playable; interpolate later
const MAX_MESSAGE = 16 * 1024;

interface Client {
  socket: WebSocket;
  playerId: number;
  name: string;
  alive: boolean;
}

interface Session {
  code: string;
  room: Room;
  clients: Set<Client>;
  pendingEvents: SimEvent[];
  lastSnapshot: Snapshot | null;
  acc: number;
  last: number;
  frame: number;
  started: number;
  startedAt: number | null;
  countdownEndsAt: number | null;
}

const sessions = new Map<string, Session>();

function cleanCode(raw: string | null): string {
  return (raw ?? 'LOBBY').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12) || 'LOBBY';
}

function parsePlayers(raw: string | null): number {
  const n = Number(raw ?? 2);
  return Number.isFinite(n) ? Math.max(2, Math.min(8, Math.floor(n))) : 2;
}

function parseMap(raw: string | null): MapId {
  return raw === 'battleground' ? 'battleground' : 'classic';
}

function parseAbility(raw: string | null): AbilityId {
  return raw && (ABILITY_IDS as readonly string[]).includes(raw) ? (raw as AbilityId) : 'mines';
}

function send(socket: WebSocket, message: ServerMessage): void {
  if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(message));
}

function broadcast(session: Session, message: ServerMessage, except?: Client): void {
  const payload = JSON.stringify(message);
  for (const client of session.clients) {
    if (client === except) continue;
    if (client.socket.readyState === WebSocket.OPEN) client.socket.send(payload);
  }
}

function createSession(code: string, players: number, map: MapId, ability: AbilityId, seed: number): Session {
  const room = new Room({ seed, map, ability, playerCount: players });
  const session: Session = {
    code,
    room,
    clients: new Set(),
    pendingEvents: [],
    lastSnapshot: null,
    acc: 0,
    last: performance.now(),
    frame: 0,
    started: Date.now(),
    startedAt: null,
    countdownEndsAt: null,
  };
  sessions.set(code, session);
  console.log(`[room ${code}] created (${players}p, ${map}, seed ${seed})`);
  return session;
}

const START_DELAY_MS = 3000;

function lobbyState(session: Session): LobbyState {
  return {
    players: session.room.listPlayers(),
    capacity: session.room.config.playerCount,
    countdownEndsAt: session.countdownEndsAt,
  };
}

function broadcastLobby(session: Session): void {
  broadcast(session, { type: 'lobby', lobby: lobbyState(session) });
}

function closeSession(session: Session): void {
  if (sessions.get(session.code) === session) sessions.delete(session.code);
  console.log(`[room ${session.code}] closed`);
}

function joinRoom(
  code: string,
  query: URLSearchParams,
  socket: WebSocket,
  name: string,
): { session: Session; client: Client } | { error: string } {
  let session = sessions.get(code);
  if (!session) {
    const seedRaw = Number(query.get('seed'));
    const seed = Number.isFinite(seedRaw) && seedRaw !== 0
      ? Math.abs(Math.floor(seedRaw)) >>> 0
      : roomSeed(code);
    session = createSession(
      code,
      parsePlayers(query.get('players')),
      parseMap(query.get('map')),
      parseAbility(query.get('ability')),
      seed,
    );
  }
  const info = session.room.join(name);
  if (!info) return { error: 'ROOM FULL' };
  const client: Client = { socket, playerId: info.id, name: info.name, alive: true };
  session.clients.add(client);
  if (session.startedAt === null && session.room.isFull && session.countdownEndsAt === null) {
    session.countdownEndsAt = Date.now() + START_DELAY_MS;
  }
  send(socket, {
    type: 'welcome',
    protocol: PROTOCOL_VERSION,
    playerId: info.id,
    config: session.room.config,
    players: session.room.listPlayers(),
  });
  broadcast(session, { type: 'playerJoined', player: info }, client);
  broadcastLobby(session);
  if (session.startedAt !== null) {
    send(socket, { type: 'started', tick: session.room.world.tick });
    // The joining client skipped earlier grid deltas; resend every grid.
    send(socket, { type: 'snapshot', snapshot: session.room.snapshot(true) });
  }
  console.log(`[room ${code}] ${info.name} joined as player ${info.id} (${session.room.playerCount}/${session.room.config.playerCount})`);
  return { session, client };
}

const http = createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }
  if (req.method === 'GET' && req.url?.startsWith('/health')) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      ok: true,
      rooms: [...sessions.values()].map((s) => ({
        code: s.code,
        players: s.room.playerCount,
        capacity: s.room.config.playerCount,
        started: s.startedAt !== null,
        tick: s.room.world.tick,
      })),
    }));
    return;
  }
  if (req.method === 'GET' && (req.url === '/' || req.url?.startsWith('/?'))) {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('VECTORZONE authoritative server\n');
    return;
  }
  res.writeHead(404);
  res.end('not found');
});

const wss = new WebSocketServer({ server: http, maxPayload: MAX_MESSAGE });

wss.on('connection', (socket, req) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
  const code = cleanCode(url.searchParams.get('room'));
  let client: Client | null = null;
  let session: Session | null = null;
  let joined = false;
  const joinTimer = setTimeout(() => {
    if (!joined) {
      send(socket, { type: 'error', message: 'JOIN TIMEOUT' });
      socket.close(4002, 'join timeout');
    }
  }, 5000);

  socket.on('message', (data) => {
    let msg: ClientMessage;
    try {
      msg = JSON.parse(data.toString()) as ClientMessage;
    } catch {
      send(socket, { type: 'error', message: 'BAD MESSAGE' });
      return;
    }
    if (!joined) {
      if (msg.type !== 'join') {
        send(socket, { type: 'error', message: 'JOIN FIRST' });
        return;
      }
      if (msg.version !== PROTOCOL_VERSION) {
        send(socket, { type: 'error', message: `PROTOCOL ${PROTOCOL_VERSION} REQUIRED` });
        socket.close(4001, 'protocol mismatch');
        return;
      }
      const name = String(msg.name ?? '').trim().slice(0, 24) || 'PLAYER';
      const result = joinRoom(code, url.searchParams, socket, name);
      if ('error' in result) {
        send(socket, { type: 'error', message: result.error });
        socket.close(4003, result.error);
        return;
      }
      session = result.session;
      client = result.client;
      joined = true;
      clearTimeout(joinTimer);
      return;
    }
    if (!session || !client) return;
    if (msg.type === 'input') {
      if (typeof msg.seq !== 'number' || !msg.command) return;
      session.room.setCommand(client.playerId, msg.seq, msg.command);
      return;
    }
    if (msg.type === 'leave') {
      socket.close(1000, 'leave');
    }
  });

  socket.on('close', () => {
    clearTimeout(joinTimer);
    if (!session || !client) return;
    session.clients.delete(client);
    session.room.leave(client.playerId);
    if (session.startedAt === null) session.countdownEndsAt = null;
    broadcast(session, { type: 'playerLeft', playerId: client.playerId });
    if (session.startedAt === null) broadcastLobby(session);
    console.log(`[room ${session.code}] ${client.name} left`);
    if (session.clients.size === 0) closeSession(session);
  });

  socket.on('error', (err) => {
    console.warn('[socket]', err.message);
  });
});

let last = performance.now();
setInterval(() => {
  const now = performance.now();
  const dt = Math.min(0.25, (now - last) / 1000);
  last = now;
  for (const session of [...sessions.values()]) {
    if (session.clients.size === 0) continue;
    if (session.startedAt === null) {
      if (session.countdownEndsAt === null) continue;
      if (Date.now() < session.countdownEndsAt) continue;
      session.startedAt = Date.now();
      session.acc = 0;
      broadcast(session, { type: 'started', tick: session.room.world.tick });
      console.log(`[room ${session.code}] started`);
    }
    session.acc += dt;
    let steps = 0;
    while (session.acc >= TICK_DT && steps < 5) {
      const snap = session.room.step();
      session.pendingEvents.push(...snap.events);
      session.lastSnapshot = snap;
      session.acc -= TICK_DT;
      session.frame++;
      steps++;
    }
    if (steps === 0 || !session.lastSnapshot) continue;
    if (session.frame % SNAPSHOT_EVERY !== 0) continue;
    const snapshot: Snapshot = {
      ...session.lastSnapshot,
      events: session.pendingEvents,
    };
    session.pendingEvents = [];
    broadcast(session, { type: 'snapshot', snapshot });
  }
}, 1000 / 60);

// Keep idle sockets alive and drop dead ones.
setInterval(() => {
  for (const session of sessions.values()) {
    for (const client of session.clients) {
      if (client.socket.readyState === WebSocket.OPEN) client.socket.ping();
    }
  }
}, 30000);

http.listen(PORT, HOST, () => {
  console.log(`VECTORZONE server listening on ws://${HOST}:${PORT}`);
  console.log(`client: http://localhost:5173/?mp=ws://localhost:${PORT}&players=2&name=ALPHA`);
});
