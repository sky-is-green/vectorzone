# Multiplayer FFA foundation — 2026-12-01

Starting point: tag **v1.0.0** (single-player release).

## What landed

### Multi-human sim

- `World` now carries `players: Map<number, PlayerState>` and a `multiplayer`
  flag. Human tank ids are stable **0..N-1**; AI ids stay in the 100+ range.
- `Tank.human` marks human-controlled tanks (local or remote).
- `createWorld(..., { humanCount })` creates 2–8 human tanks for FFA at edge
  spawns. More than one human forces edge spawns and clears hazards around
  every spawn.
- `stepWorld` routes `commands[tankId]` to each human tank. AI tanks continue
  to use their brains.
- Per-player state survives respawns and supertank swaps:
  score, lives, streak, powerups, respawn tick, kills/deaths, next extra life,
  artillery aim/watch.
- Each human respawns independently: TDM auto-respawn, FFA waits for that
  player's fresh fire press. Multiplayer FFA does not end the match on one
  player's death.
- Kill credit, block score, drone/missile score, and powerup thresholds are
  awarded to the correct human. The final artillery call remains once per
  match globally.
- Artillery aim, salvo ownership, and the tactical watch window are per player.
- The bomber routes its command from its owner and hides/invulns only that
  owner's ground tank.
- Director/AI treat every human as a player: missile weights, hunter target,
  bomber target, spawn anchor, and FFA target sorting no longer assume tank 0.

### Room + protocol scaffold

- `packages/sim/src/net/protocol.ts` — versioned `RoomConfig`, `PlayerInfo`,
  snapshots, client/server messages, and `sanitizeCommand` (axis clamp,
  boolean coercion, reward-id allowlist, finite artillery aim).
- `packages/sim/src/net/room.ts` — host-authoritative FFA room:
  - 2–8 human slots, stable ids equal to tank ids.
  - one latest command per player; held input persists between packets.
  - one-shot edges (`firePressed`, `deployPressed`, `selfDestruct`, powerup,
    artillery fire/cancel) are consumed on the next tick.
  - stale/duplicate command sequences are rejected.
  - `step()` advances exactly one 60 Hz tick and returns a snapshot with tanks,
    players, missiles, scores, acked sequences, and sim events.
- Pure sim gate still passes: the room has no DOM/Node dependency.

## Verification

- **291 tests**, full `npm run check` green.
- **176.4 KB gzipped** client (budget 300 KB).
- Deployed alongside v1.0.0 (`index-BFOhNlR4.js`, Pages commit `e282935`).
- New tests cover:
  - two independent human tanks and per-player state,
  - independent command routing and respawn,
  - correct kill/streak/reward attribution,
  - all humans in the missile target pool,
  - per-player artillery aim, salvo ownership, and freeze,
  - deterministic two-human worlds,
  - room slot filling, command sanitisation, stale sequence rejection,
    held-input persistence, and snapshot acking.

## Next

1. Node `ws` room server + `BroadcastChannel` transport for same-browser tests.
2. Client lobby (create/join FFA room, player names/colors) and snapshot
   application to a local visual world.
3. Interpolation and local-tank prediction.
4. TDM multiplayer, reconnect, WebRTC/PixelQR joins.
