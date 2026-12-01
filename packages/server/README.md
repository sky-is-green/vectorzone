# @vectorzone/server

Authoritative multiplayer room server for VECTORZONE (in progress).

The shared simulation and room scaffold already live in `@vectorzone/sim`:

- `packages/sim/src/net/protocol.ts` — versioned room config, snapshots, client
  and server messages, command sanitisation.
- `packages/sim/src/net/room.ts` — host-authoritative FFA room: 2–8 human
  slots, one latest command per player, stale-sequence rejection, held input,
  and a 60 Hz `step()` that returns a snapshot.

Planned server work:

1. Node `ws` transport with room create/join and short room codes.
2. Lobby, player names/colours, start/leave handling.
3. Snapshot broadcast at 15–20 Hz; command intake at 20–30 Hz.
4. Later: interpolation, local-tank prediction, TDM, reconnect, and
   WebRTC/PixelQR joins.

See [`docs/learn/multiplayer-2026-12-01.md`](../../docs/learn/multiplayer-2026-12-01.md).
