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

## Verification

- Two-tab run: both clients reported the same two human tanks, same positions
  (within a snapshot tick), 2 live shells, 98 neutral BATTLEGROUND mines, and
  no console errors.
- Each tab's camera followed its own tank (`ALPHA` west, `BRAVO` east).
- Input drove both tanks and fired visible shells on both clients.
- **292 tests**, full `npm run check` green, **179.8 KB gzipped**.

## Current limits

- FFA only; no multiplayer TDM.
- Start-menu multiplayer join form; no countdown/ready-up, and the room starts on first join.
- No prediction or interpolation yet.
- Block-level damage and structure destruction are not synced; HUD status and
  death/kill events are authoritative.
- Powerups, abilities, artillery camera, and scanner beacons are only partly
  represented remotely.
- Local/LAN only; no public server or WebRTC/PixelQR join flow yet.

## Next

1. Room discovery and server deployment (join form is in).
2. Snapshot interpolation and local-tank prediction.
3. Grid/damage deltas so holes and destroyed structures match.
4. Per-player colours and names in FFA.
5. TDM multiplayer and reconnect.
