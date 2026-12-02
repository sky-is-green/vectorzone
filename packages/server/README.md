# @vectorzone/server

Authoritative FFA room server. It runs the shared `@vectorzone/sim` at 60 Hz,
accepts command packets over WebSocket, and broadcasts snapshots.

## Run

```bash
npm run dev:server
# or, from this package:
PORT=8788 npm run dev
```

The default port is **8788**; set `PORT` if it is already in use.

## Play locally

Start the client dev server in another terminal:

```bash
npm run dev
```

Open the same room in two tabs:

```text
http://localhost:5173/?mp=ws://localhost:8788&room=LOBBY&players=2&seed=42&map=battleground&name=ALPHA
http://localhost:5173/?mp=ws://localhost:8788&room=LOBBY&players=2&seed=42&map=battleground&name=BRAVO
```

Both tabs must use the same `room`, `players`, `seed`, `map`, and `ability`
values. The first client creates the room; later clients join its free slots.

### Query parameters

| Param | Default | Meaning |
|---|---|---|
| `mp` | — | WebSocket server URL; `1` means `ws://localhost:8788` |
| `room` | `LOBBY` | Room code |
| `players` | `2` | Human slots, 2–8 |
| `seed` | `42` | Shared world seed |
| `map` | `classic` | `classic` (FOREST) or `battleground` |
| `ability` | `mines` | `mines`, `scanner`, `shield`, or `caltrops` |
| `name` | random | Player name, up to 24 characters |

## Protocol

- WebSocket, JSON, protocol version **5**.
- Client → server: `join`, `input` (`seq` + `TankCommand`), `leave`.
- Server → client: `welcome`, `playerJoined`, `playerLeft`, `lobby`, `started`,
  `snapshot`, `matchEnd`, `error`.
- The server owns the only simulation. Clients never send positions or damage.
- Snapshots include tanks, shells, missiles, mines, caltrops, fences, drones,
  telegraphs, lava pools, storm/volcano state, the bomber, scores, and sim
  events. Static mine/caltrop lists are omitted when unchanged.
- Commands are clamped and one-shot edges are consumed server-side.
- A client joining a running room receives `started` plus a full-grid snapshot,
  so late joins and reconnects rebuild the current battlefield.
- Guests must open the host's join link (`/j/:room`) or paste it into the menu;
  a bare room code does not carry the host address.
- The browser client retries a dropped socket every 1.8 s and rejoins the same
  room/name; the lobby returns if the room has to be recreated.

`GET /host` creates a new room code and redirects to the client as the host.
`GET /j/:room` redirects a guest to the client with the matching
`mp`/room/config parameters. `GET /health` lists active rooms and the LAN
origins the server can advertise for joins. With a built client present (`npm run build`), `GET
/` and `/assets/*` serve the game itself, so one URL covers load + join.

Environment:

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `8788` | WebSocket + HTTP port |
| `HOST` | `0.0.0.0` | Bind address |
| `PUBLIC_URL` | detected LAN IPv4 | Origin advertised by `/health` and QR joins |
| `CLIENT_DIR` | `packages/client/dist` | Static build to serve |

## Current limits

- FFA only; TDM multiplayer is not implemented.
- The start menu has a MULTIPLAYER FFA join form. A room waits in a lobby and
  starts a 3-second countdown once every slot is filled; there is no ready-up
  or host kick/start control.
- Remote tanks, shells, missiles, and the bomber are interpolated between
  snapshots. The local tank is predicted from input and reconciled when host
  snapshots disagree.
- Grid damage deltas keep tank holes and destroyed structures in sync; shell
  impacts that only chip a block still resolve on the host first.
- FFA players get distinct hull colours, radar contacts, names, and killfeed
  entries.
- Ability charges/cooldowns, deployed hazards, grid damage, player identity,
  the local artillery aiming camera, and player-controlled bomber state are
  synced. Powerup ownership appears on the scoreboard; another player's
  artillery aiming overlay is not rendered.
- This Node server is the LAN/self-host fallback. Browser-host WebRTC rooms
  live in the client and work across networks via PeerJS signaling + STUN;
  no port forwarding is needed for the WebRTC path.
