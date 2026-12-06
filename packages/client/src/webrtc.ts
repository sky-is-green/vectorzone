/**
 * Browser-hosted WebRTC rooms. The host tab owns the Room and simulation;
 * guests connect through PeerJS signaling and then exchange protocol messages
 * over a data channel.
 */
import Peer, { type DataConnection } from 'peerjs';
import {
  PROTOCOL_VERSION,
  Room,
  type ClientMessage,
  type LobbyState,
  type MapId,
  type ServerMessage,
  type Snapshot,
  type AbilityId,
  type MatchRules,
  encodeRules,
} from '@vectorzone/sim';
import { MpSession, type MpNetInfo } from './mp';

export interface WebRtcOptions {
  code: string;
  name: string;
  players: number;
  map: MapId;
  ability: AbilityId;
  mode: 'ffa' | 'tdm' | 'coop';
  rules: MatchRules;
  seed: number;
  /** Force TURN relay; useful for VPN/NAT diagnostics. */
  relayOnly?: boolean;
  /** Self-hosted TURN; when present, the public dev relay is not fetched. */
  turn?: { urls: string[]; username: string; credential: string };
  /** Stable per-tab identity so a reconnect can reclaim the same slot. */
  token?: string;
}

const STUN: RTCIceServer = { urls: 'stun:stun.l.google.com:19302' };
let turnCache: { servers: RTCIceServer[]; until: number } | null = null;

/**
 * STUN for direct paths, plus a short-lived public TURN credential for
 * restrictive/VPN networks. The relay sees DTLS metadata, not game payloads.
 * This public TURN service is a development fallback, not an SLA.
 */
async function iceServers(custom?: WebRtcOptions['turn']): Promise<RTCIceServer[]> {
  if (custom && custom.urls.length && custom.username && custom.credential) {
    return [STUN, {
      urls: custom.urls,
      username: custom.username,
      credential: custom.credential,
    }];
  }
  const now = Date.now();
  if (turnCache && now < turnCache.until) return [STUN, ...turnCache.servers];
  try {
    const user = `vz${Math.floor(Math.random() * 1e9).toString(36)}`;
    const response = await fetch(`https://turn.elixir-webrtc.org/?service=turn&username=${user}`, {
      method: 'POST',
    });
    if (!response.ok) return [STUN];
    const data = await response.json() as {
      uris?: string[];
      username?: string;
      password?: string;
      ttl?: number;
    };
    if (!Array.isArray(data.uris) || !data.username || !data.password) return [STUN];
    const servers: RTCIceServer[] = [{
      urls: data.uris,
      username: data.username,
      credential: data.password,
    }];
    const ttl = Math.max(60, Number(data.ttl) || 600);
    turnCache = { servers, until: now + (ttl - 60) * 1000 };
    return [STUN, ...servers];
  } catch {
    return [STUN];
  }
}

async function peerConfig(options: WebRtcOptions): Promise<RTCConfiguration> {
  return {
    iceServers: await iceServers(options.turn),
    ...(options.relayOnly ? { iceTransportPolicy: 'relay' } : {}),
  };
}

function hostId(code: string): string {
  return `vz${code.toUpperCase()}`;
}

function decodeData(data: unknown): string | null {
  if (typeof data === 'string') return data;
  if (data instanceof ArrayBuffer) return new TextDecoder().decode(data);
  if (ArrayBuffer.isView(data)) {
    return new TextDecoder().decode(new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
  }
  return null;
}

async function iceInfo(pc: RTCPeerConnection | null): Promise<MpNetInfo | null> {
  if (!pc) return null;
  try {
    const stats = await pc.getStats();
    let pair: any = null;
    let pairId = '';
    stats.forEach((r) => {
      if (r.type === 'transport' && typeof r.selectedCandidatePairId === 'string') {
        pairId = r.selectedCandidatePairId;
      }
    });
    stats.forEach((r) => {
      if (r.type !== 'candidate-pair') return;
      if (r.id === pairId || r.nominated === true || r.state === 'succeeded') {
        pair = r;
      }
    });
    if (!pair) return null;
    const localId = typeof pair.localCandidateId === 'string' ? pair.localCandidateId : '';
    const remoteId = typeof pair.remoteCandidateId === 'string' ? pair.remoteCandidateId : '';
    const local = localId ? stats.get(localId) : null;
    const remote = remoteId ? stats.get(remoteId) : null;
    const relay = local?.candidateType === 'relay' || remote?.candidateType === 'relay';
    const rtt = typeof pair.currentRoundTripTime === 'number'
      ? Math.round(pair.currentRoundTripTime * 1000)
      : null;
    return { rttMs: rtt, relay };
  } catch {
    return null;
  }
}

function peerError(err: unknown): string {
  const e = err as { type?: string; message?: string };
  if (e?.type === 'peer-unavailable') return 'HOST NOT FOUND';
  if (e?.type === 'unavailable-id') return 'JOIN CODE IN USE';
  if (e?.type === 'network') return 'SIGNALING SERVER UNREACHABLE';
  if (e?.type === 'negotiation-failed') return 'WEBRTC FAILED — VPN/NAT MAY BLOCK THE CONNECTION';
  if (e?.type === 'connection-closed') return 'HOST DISCONNECTED';
  return e?.message ?? e?.type ?? 'WEBRTC ERROR';
}

interface Guest {
  conn: DataConnection;
  playerId: number | null;
  lastSeen: number;
  token?: string;
  retired?: boolean;
}

export class HostSession extends MpSession {
  readonly options: WebRtcOptions;
  private readonly room: Room;
  private peer: Peer | null = null;
  private readonly guests = new Map<string, Guest>();
  private hostRetries = 0;
  private rematchSent = false;
  private ready = new Set<number>();
  private timer: ReturnType<typeof setInterval> | null = null;
  private countdownEndsAt: number | null = null;
  private acc = 0;
  private last = performance.now();
  private snapshotTick = 0;
  private pendingEvents: Snapshot['events'] = [];

  constructor(options: WebRtcOptions) {
    super();
    this.options = options;
    this.room = new Room({
      seed: options.seed,
      map: options.map,
      ability: options.ability,
      mode: options.mode,
      rules: options.rules,
      playerCount: options.players,
    });
    this.room.join(options.name);
    this.playerId = 0;
    this.connected = true;
    this.lobby = this.lobbyState();

    queueMicrotask(() => {
      this.onWelcome?.(0);
      if (this.lobby) this.onLobby?.(this.lobby);
    });

    void this.createPeer();
    this.timer = setInterval(() => this.tick(), 1000 / 60);
  }

  private async createPeer(): Promise<void> {
    const config = await peerConfig(this.options);
    const peer = new Peer(hostId(this.options.code), { config });
    this.peer = peer;
    peer.on('open', () => { this.hostRetries = 0; });
    peer.on('connection', (conn) => this.accept(conn));
    peer.on('error', (err) => {
      const type = (err as { type?: string })?.type;
      if (type === 'unavailable-id' && this.hostRetries < 10) {
        this.hostRetries++;
        peer.destroy();
        setTimeout(() => { void this.createPeer(); }, 1000);
        return;
      }
      this.onError?.(peerError(err));
    });
    peer.on('disconnected', () => {
      // Signaling can drop while data channels stay alive; reconnect quietly.
      try { peer.reconnect(); } catch { /* ignore */ }
    });
  }

  rematch(): void {
    if (this.rematchSent) return;
    this.rematchSent = true;
    this.broadcast({ type: 'rematch' });
    setTimeout(() => window.location.reload(), 300);
  }

  rehost(settings: {
    mode: 'ffa' | 'tdm' | 'coop';
    map: MapId;
    ability: AbilityId;
    players: number;
    rules: MatchRules;
  }): void {
    if (this.started) return;
    this.broadcast({ type: 'rehost', ...settings });
    setTimeout(() => {
      const url = new URL(window.location.href);
      url.searchParams.set('webrtc', 'host');
      url.searchParams.set('code', this.options.code);
      url.searchParams.set('name', this.options.name);
      url.searchParams.set('players', String(settings.players));
      url.searchParams.set('mode', settings.mode);
      url.searchParams.set('map', settings.map);
      url.searchParams.set('ability', settings.ability);
      url.searchParams.set('rules', encodeRules(settings.rules));
      window.location.assign(url.toString());
    }, 300);
  }

  private lobbyState(): LobbyState {
    return {
      players: this.room.listPlayers(),
      capacity: this.room.config.playerCount,
      countdownEndsAt: this.countdownEndsAt,
      mode: this.room.config.mode,
      map: this.room.config.map,
      rules: this.room.rules,
      ready: [...this.ready].sort((a, b) => a - b),
      hostId: 0,
    };
  }

  private emitLobby(): void {
    this.lobby = this.lobbyState();
    this.onLobby?.(this.lobby);
    this.broadcast({ type: 'lobby', lobby: this.lobby });
  }

  private accept(conn: DataConnection): void {
    const guest: Guest = { conn, playerId: null, lastSeen: performance.now() };
    this.guests.set(conn.peer, guest);
    conn.on('data', (data) => this.onData(guest, data));
    conn.on('close', () => this.onGuestLeft(guest));
    conn.on('error', () => this.onGuestLeft(guest));
  }

  private onData(guest: Guest, data: unknown): void {
    const text = decodeData(data);
    if (!text) return;
    guest.lastSeen = performance.now();
    let msg: ClientMessage;
    try {
      msg = JSON.parse(text) as ClientMessage;
    } catch {
      return;
    }
    if (msg.type === 'ping') return;
    if (guest.playerId === null) {
      if (msg.type !== 'join') {
        this.send(guest.conn, { type: 'error', message: 'JOIN FIRST' });
        return;
      }
      if (msg.version !== PROTOCOL_VERSION) {
        this.send(guest.conn, { type: 'error', message: `PROTOCOL ${PROTOCOL_VERSION} REQUIRED` });
        guest.conn.close();
        return;
      }
      const token = typeof msg.token === 'string' ? msg.token.slice(0, 80) : '';
      if (token) {
        for (const [peer, existing] of [...this.guests.entries()]) {
          if (existing === guest || existing.token !== token) continue;
          existing.retired = true;
          existing.conn.close();
          this.guests.delete(peer);
          if (existing.playerId !== null) this.room.leave(existing.playerId);
        }
      }
      const info = this.room.join(String(msg.name ?? 'PLAYER'));
      if (!info) {
        this.send(guest.conn, { type: 'error', message: 'ROOM FULL' });
        guest.conn.close();
        return;
      }
      guest.playerId = info.id;
      guest.token = token;
      this.ready.delete(info.id);
      this.send(guest.conn, {
        type: 'welcome',
        protocol: PROTOCOL_VERSION,
        playerId: info.id,
        config: this.room.config,
        players: this.room.listPlayers(),
      });
      this.broadcast({ type: 'playerJoined', player: info }, guest.conn);
      this.maybeCountdown();
      this.emitLobby();
      if (this.started) {
        this.send(guest.conn, { type: 'started', tick: this.room.world.tick });
        this.send(guest.conn, { type: 'snapshot', snapshot: this.room.snapshot(true) });
      }
      return;
    }
    if (msg.type === 'input' && typeof msg.seq === 'number' && msg.command) {
      this.room.setCommand(guest.playerId, msg.seq, msg.command);
    } else if (msg.type === 'ability') {
      this.room.selectAbility(guest.playerId, msg.ability);
      this.ready.delete(guest.playerId);
      this.maybeCountdown();
      this.emitLobby();
    } else if (msg.type === 'ready') {
      const info = this.room.listPlayers().find((p) => p.id === guest.playerId);
      if (msg.ready && this.room.rules.abilities && !info?.ability) return;
      if (msg.ready) this.ready.add(guest.playerId);
      else this.ready.delete(guest.playerId);
      this.maybeCountdown();
      this.emitLobby();
    } else if (msg.type === 'leave') {
      guest.conn.close();
    }
  }

  private onGuestLeft(guest: Guest): void {
    if (guest.retired) return;
    if (!this.guests.delete(guest.conn.peer)) return;
    if (guest.playerId !== null) {
      this.ready.delete(guest.playerId);
      this.room.leave(guest.playerId);
      this.broadcast({ type: 'playerLeft', playerId: guest.playerId });
      if (!this.started) {
        this.countdownEndsAt = null;
        this.maybeCountdown();
        this.emitLobby();
      }
    }
  }

  private maybeCountdown(): void {
    if (this.started) return;
    const players = this.room.listPlayers();
    const ready = players.length >= 2 &&
      this.room.allLoadoutsChosen() &&
      players.every((p) => this.ready.has(p.id));
    if (!ready) {
      this.countdownEndsAt = null;
      return;
    }
    if (this.countdownEndsAt === null) this.countdownEndsAt = Date.now() + 3000;
  }

  setReady(ready: boolean): void {
    const host = this.room.listPlayers().find((p) => p.id === 0);
    if (ready && this.room.rules.abilities && !host?.ability) return;
    if (ready) this.ready.add(0);
    else this.ready.delete(0);
    this.maybeCountdown();
    this.emitLobby();
  }

  selectAbility(ability: AbilityId | null): void {
    if (this.started) return;
    this.room.selectAbility(0, ability);
    this.ready.delete(0);
    this.maybeCountdown();
    this.emitLobby();
  }

  private send(conn: DataConnection, msg: ServerMessage): void {
    if (conn.open) conn.send(JSON.stringify(msg));
  }

  private broadcast(msg: ServerMessage, except?: DataConnection): void {
    const payload = JSON.stringify(msg);
    for (const guest of this.guests.values()) {
      if (guest.conn === except) continue;
      if (guest.conn.open) guest.conn.send(payload);
    }
  }

  private sweepGuests(): void {
    const now = performance.now();
    for (const guest of [...this.guests.values()]) {
      if (now - guest.lastSeen > 30000) {
        guest.conn.close();
        this.onGuestLeft(guest);
      }
    }
  }

  private tick(): void {
    const now = performance.now();
    const dt = Math.min(0.25, (now - this.last) / 1000);
    this.last = now;
    this.sweepGuests();
    if (!this.started) {
      if (this.countdownEndsAt !== null && Date.now() >= this.countdownEndsAt) {
        this.started = true;
        this.countdownEndsAt = null;
        this.acc = 0;
        this.snapshotTick = 0;
        this.pendingEvents = [];
        this.lobby = this.lobbyState();
        this.broadcast({ type: 'started', tick: this.room.world.tick });
        this.onStarted?.();
      }
      return;
    }
    this.acc += dt;
    let steps = 0;
    while (this.acc >= 1 / 60 && steps < 5) {
      const snap = this.room.step();
      this.receiveSnapshot(snap);
      this.pendingEvents.push(...snap.events);
      this.snapshotTick++;
      // 30 Hz to guests keeps VPN/TURN links stable; the host still simulates
      // and renders at 60 Hz.
      if (this.snapshotTick % 2 === 0) {
        this.broadcast({
          type: 'snapshot',
          snapshot: { ...snap, events: this.pendingEvents },
        });
        this.pendingEvents = [];
      }
      this.acc -= 1 / 60;
      steps++;
    }
  }

  connectionInfo(): Promise<MpNetInfo | null> {
    const guest = [...this.guests.values()].find((g) => g.conn.peerConnection);
    return iceInfo(guest?.conn.peerConnection ?? null);
  }

  protected sendRaw(data: string): void {
    let msg: ClientMessage;
    try {
      msg = JSON.parse(data) as ClientMessage;
    } catch {
      return;
    }
    if (msg.type === 'input' && typeof msg.seq === 'number' && msg.command) {
      this.room.setCommand(this.playerId, msg.seq, msg.command);
    }
  }

  protected closeRaw(): void {
    if (this.timer !== null) clearInterval(this.timer);
    this.timer = null;
    this.connected = false;
    this.peer?.destroy();
  }
}

export class PeerClient extends MpSession {
  readonly options: WebRtcOptions;
  private peer: Peer | null = null;
  private conn: DataConnection | null = null;
  private lastSnapshotAt = 0;
  private watchdog: ReturnType<typeof setInterval> | null = null;
  private heartbeat: ReturnType<typeof setInterval> | null = null;
  private dead = false;
  private retries = 0;
  private connectTimer: ReturnType<typeof setTimeout> | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(options: WebRtcOptions) {
    super();
    this.options = options;
    void this.connect();
    this.heartbeat = setInterval(() => {
      if (this.connected) this.sendRaw(JSON.stringify({ type: 'ping' }));
    }, 2000);
    this.watchdog = setInterval(() => {
      if (this.dead || !this.started || !this.connected) return;
      if (performance.now() - this.lastSnapshotAt > 10000) {
        this.retry('CONNECTION STALLED — RECONNECTING…');
      }
    }, 1000);
  }

  protected handleMessage(msg: ServerMessage): void {
    if (msg.type === 'snapshot') this.lastSnapshotAt = performance.now();
    if (msg.type === 'welcome') {
      this.retries = 0;
      this.dead = false;
      if (this.connectTimer !== null) clearTimeout(this.connectTimer);
      this.connectTimer = null;
    }
    super.handleMessage(msg);
  }

  private async connect(): Promise<void> {
    this.resetSession();
    if (this.connectTimer !== null) clearTimeout(this.connectTimer);
    const config = await peerConfig(this.options);
    this.connectTimer = setTimeout(() => {
      if (this.connected) return;
      this.retry('CONNECTION TIMED OUT — RECONNECTING…');
    }, 15000);
    const peer = new Peer({ config });
    this.peer = peer;
    peer.on('open', () => {
      const conn = peer.connect(hostId(this.options.code), { reliable: true });
      this.conn = conn;
      conn.on('open', () => {
        const join: ClientMessage = {
          type: 'join',
          version: PROTOCOL_VERSION,
          name: this.options.name,
          token: this.options.token,
        };
        conn.send(JSON.stringify(join));
      });
      conn.on('data', (data) => {
        const text = decodeData(data);
        if (!text) return;
        let msg: ServerMessage;
        try {
          msg = JSON.parse(text) as ServerMessage;
        } catch {
          return;
        }
        this.handleMessage(msg);
      });
      conn.on('close', () => {
        this.retry('CONNECTION LOST — RECONNECTING…');
      });
      conn.on('error', (err) => {
        const type = (err as { type?: string })?.type;
        if (type === 'negotiation-failed') this.retry('WEBRTC FAILED — RECONNECTING…');
        else this.onError?.(peerError(err));
      });
    });
    peer.on('error', (err) => {
      if (this.peer !== peer) return;
      const type = (err as { type?: string })?.type;
      if (type === 'peer-unavailable') {
        this.retry('WAITING FOR HOST…');
        return;
      }
      if (type === 'network' || type === 'socket-error' || type === 'socket-closed') {
        this.retry('SIGNALING LOST — RECONNECTING…');
        return;
      }
      this.onError?.(peerError(err));
    });
  }

  private retry(message: string): void {
    if (this.dead || this.reconnectTimer !== null) return;
    if (this.retries >= 12) {
      this.dead = true;
      this.connected = false;
      this.onError?.('HOST DISCONNECTED');
      return;
    }
    this.retries++;
    this.connected = false;
    this.onError?.(`${message} (${this.retries}/12)`);
    if (this.connectTimer !== null) clearTimeout(this.connectTimer);
    this.connectTimer = null;
    this.conn?.close();
    this.conn = null;
    this.peer?.destroy();
    this.peer = null;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      void this.connect();
    }, 1200);
  }

  setReady(ready: boolean): void {
    this.sendRaw(JSON.stringify({ type: 'ready', ready }));
  }

  selectAbility(ability: AbilityId | null): void {
    this.sendRaw(JSON.stringify({ type: 'ability', ability }));
  }

  connectionInfo(): Promise<MpNetInfo | null> {
    return iceInfo(this.conn?.peerConnection ?? null);
  }

  protected sendRaw(data: string): void {
    if (this.conn?.open) this.conn.send(data);
  }

  protected closeRaw(): void {
    if (this.watchdog !== null) clearInterval(this.watchdog);
    if (this.heartbeat !== null) clearInterval(this.heartbeat);
    if (this.connectTimer !== null) clearTimeout(this.connectTimer);
    if (this.reconnectTimer !== null) clearTimeout(this.reconnectTimer);
    this.watchdog = null;
    this.heartbeat = null;
    this.connectTimer = null;
    this.reconnectTimer = null;
    this.conn?.close();
    this.peer?.destroy();
    this.connected = false;
  }
}
