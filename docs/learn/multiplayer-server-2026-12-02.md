# Multiplayer FFA server — 2026-12-02

## What landed

### Node room server

`packages/server` is now a real `ws` server, not a placeholder:

- Runs the shared `@vectorzone/sim` `Room` at 60 Hz.
- 60 Hz snapshots for the first playable (interpolation comes later).
- WebSocket join/input/leave handshake, protocol version **2**.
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

## Verification

- Two-tab run: both clients reported the same two human tanks, same positions
  (within a snapshot tick), 2 live shells, 98 neutral BATTLEGROUND mines, and
  no console errors.
- Each tab's camera followed its own tank (`ALPHA` west, `BRAVO` east).
- Input drove both tanks and fired visible shells on both clients.
- **295 tests**, full `npm run check` green, **180.8 KB gzipped**.

## Current limits

- FFA only; no multiplayer TDM.
- Start-menu multiplayer join form; no countdown/ready-up, and the room starts on first join.
- Remote interpolation smooths tanks, shells, missiles, and the bomber between
  snapshot arrivals; the local tank uses the newest snapshot. No local
  movement prediction yet.
- Tank/structure grid damage is synced with per-cell deltas (including full
  resets for spawned or replaced grids).
- Powerups, abilities, artillery camera, and scanner beacons are only partly
  represented remotely.
- Local/LAN only; no public server or WebRTC/PixelQR join flow yet.

## Next

1. Room discovery and server deployment (join form is in).
2. Local-tank prediction for higher-latency links.
3. TDM multiplayer and reconnect.
