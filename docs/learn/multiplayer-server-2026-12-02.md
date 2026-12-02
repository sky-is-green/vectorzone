# Multiplayer FFA server — 2026-12-02

## What landed

### Node room server

`packages/server` is now a real `ws` server, not a placeholder:

- Runs the shared `@vectorzone/sim` `Room` at 60 Hz.
- 60 Hz snapshots for the first playable (interpolation comes later).
- WebSocket join/input/leave handshake, protocol version **5**.
- Room codes, 2–8 human slots, shared seed/map/ability.
- Command sanitising and stale-sequence rejection stay in `Room`.
- Snapshot aggregation keeps every sim event between broadcasts.
- `GET /health` lists active rooms.
- Temporary ping heartbeat for dead sockets.
- Default port **8788** (`PORT` overrides).

### Browser client

`packages/client/src/mp.ts`:

- Connects to `?mp=ws://host:8788&room=...&players=...&seed=...&map=...`.
- Sends the local `TankCommand` every rendered frame so one-frame fire/deploy
  edges survive.
- Folds snapshots into the local visual world; it never steps the simulation.
- Synchronises tanks, shells, missiles, mines, caltrops, fences, drones,
  telegraphs, lava pools, and the bomber.
- Rebuilds a visual tank on respawn/kind changes.
- Runs client-side awareness from snapshot tanks/events for radar and threats.

`main.ts` gains a local-player id:

- Camera, HUD, ability/mine/shield ownership, missile locks, threat bearing,
  killfeed, and respawn prompts use `localTankId`, not tank 0.
- Snapshot tank status feeds the HUD bars.
- Snapshot player state feeds score/lives/streak/powerup tokens.
- Single-player behavior is unchanged when no `mp` query parameter is present.

## Local play

```bash
npm run dev:server   # ws://localhost:8788
npm run dev          # client at :5173
```

Two tabs, same room/seed/map:

```text
http://localhost:5173/?mp=ws://localhost:8788&room=LOBBY&players=2&seed=42&map=battleground&name=ALPHA
http://localhost:5173/?mp=ws://localhost:8788&room=LOBBY&players=2&seed=42&map=battleground&name=BRAVO
```

## Player identity and damage sync

- Every human gets a stable colour from `PLAYER_COLORS`, carried in
  `PlayerInfo`/`PlayerSnapshot`.
- The local hull uses its own colour; remote human hulls use theirs.
- Radar contacts use the remote player's colour, and the killfeed resolves
  killer/victim names from the snapshot roster.
- `Room` keeps a per-grid cache and emits `gridDeltas` for tank hulls, turrets,
  and structures. New or replaced grids arrive as a full reset; otherwise only
  changed cells are sent.
- The client applies deltas directly to the visual world and bumps `grid.rev`
  so meshes rebuild exactly like single-player.
- Snapshot application blends `previous` into `latest` with a frame-time alpha.
  Tanks, shells, missiles, and the bomber interpolate; the local tank always
  takes the latest values so aiming and driving stay responsive.
- Player snapshots carry ability id, charges, and cooldown, so the local ability
  readout no longer falls back to stale client-only state.
- Projectiles stay at the muzzle for their spawn tick, so the first snapshot
  shows a shell leaving the barrel instead of already downrange.
- Local fire particles use the predicted muzzle and local-owned shell tracers
  get the prediction offset.
- Missiles carry pitch (`dirY`), so the attack-phase turn is visible.
- Static mine/caltrop lists are sent only when their set changes; average
  snapshot payload dropped from ~11.6 KB to ~1.4 KB.
- Commands are sent at most 60 Hz with one-shot edges latched between packets.
- Ion-storm and volcano states are part of the snapshot.
- Holding `Tab` opens an FFA scoreboard built from the snapshot roster.
- Player mines now cap on owned mines, not neutral map mines, so the default
  BATTLEGROUND FFA map can deploy its mine ability.

## Lobby and countdown

- `Room` still owns the simulation; the server holds the pre-match lobby state.
- Joining broadcasts a `lobby` message with the roster, capacity, and optional
  countdown deadline.
- When the room fills, the server sets a 3-second deadline and broadcasts the
  countdown. Clients update the remaining time each frame from the deadline.
- The simulation does not step until the countdown ends; the server then sends
  `started` and begins broadcasting snapshots.
- A leave during the countdown cancels it and the lobby returns to waiting.
- Clients joining an already-running room receive `started` immediately.

## Local prediction

- Each render frame advances a predicted local tank with `stepTank` at the fixed
  60 Hz step, using the same command the client sends to the host.
- On a new snapshot, the predicted hull/turret is compared with the host state.
  Small RTT-sized differences are ignored; larger differences are blended back
  over several ticks, and only a major disagreement snaps.
- Prediction is disabled while the local tank is dead, aiming artillery, or
  piloting a bomber, so those authored camera/movement states stay
  authoritative.
- The local player's artillery aim/watch state and player-controlled bomber
  ownership/aim now travel in the snapshot, enabling the correct camera and
  input mode in multiplayer.

## Reconnect and late join

- Sockets retry every 1.8 s after an unexpected close; a fatal protocol
  mismatch stops the retry loop.
- Rejoining the same room/name reuses a free human slot. The server sends
  `started` and a full-grid snapshot so the client can rebuild tank/structure
  damage instead of waiting for deltas it missed.
- If every client left and the room was deleted, the retry creates a fresh
  room and shows the lobby/countdown again.
- The overlay shows `CONNECTION LOST` / `RECONNECTING…` while the socket is
  down, then returns to play when the full snapshot arrives.

## Verification

- Two-tab run: both clients reported the same two human tanks, same positions
  (within a snapshot tick), 2 live shells, 98 neutral BATTLEGROUND mines, and
  no console errors.
- Each tab's camera followed its own tank (`ALPHA` west, `BRAVO` east).
- Input drove both tanks and fired visible shells on both clients.
- Lobby run: one client waited at `WAITING FOR 1 PLAYER`; the second triggered a
  3-second countdown, then both clients entered the match on opposite edges.
- **308 tests**, full `npm run check` green, **208.3 KB gzipped total**.

## Current limits

- FFA only; no multiplayer TDM.
- Start-menu multiplayer join form. The room waits in a lobby and starts a
  3-second countdown when every slot is filled. No ready-up or manual start.
- Remote interpolation smooths tanks, shells, missiles, and the bomber between
  snapshot arrivals. The local tank is predicted from the current command each
  fixed tick and reconciled against host snapshots when the error exceeds a
  normal RTT-sized gap.
- Tank/structure grid damage is synced with per-cell deltas (including full
  resets for spawned or replaced grids).
- Ability charges and cooldowns sync for every player; deployed mines,
  caltrops, shields, scanners, and telegraphs already render from snapshots.
  Scoreboard tokens show powerup ownership. Local artillery aiming and
  player-controlled bomber state are synced, but another player's artillery
  aiming overlay is not rendered.
- Local/LAN only; no public server or WebRTC/PixelQR join flow yet.
- The browser retries dropped sockets and rejoins the same room. A late joiner
  gets a full-grid snapshot, so existing damage and structures are restored.

## Next

1. Room discovery and public server deployment (join form is in).
2. TDM multiplayer.
3. Tune prediction for higher-latency links and collision cases.
