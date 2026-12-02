# VECTORZONE

**A browser-native vector tank game inspired by the classic Battlezone.**

[▶ Play the live build](https://sky-is-green.github.io/vectorzone/) · [Design documents](#design-documents) · [License](#license)

VECTORZONE is a fast, procedural tank-combat game built with **three.js** and
**TypeScript**. Every tank, tree, wall, explosion, and particle is generated at
runtime from code — the shipped game has no textures, models, fonts, or runtime
asset downloads.

- **Destructible block tanks.** Shoot a hole clean through a hull, detach
  chunks, collapse walls, and leave persistent rubble cover.
- **Two modes.** FFA deathmatch and a three-stage TDM base assault.
- **Online FFA.** Host a WebRTC room from the game tab and share a short join
  code; peers connect across networks with no port forwarding.
- **Two maps.** FOREST's dense pines and BATTLEGROUND's open, hazard-heavy
  arena.
- **A living arena.** Volcano, lava, neutral mines, caltrops, collapsing
  structures, and persistent debris.
- **Information-limited combat.** Radar contacts come from gunfire, proximity,
  scanners, and scan pings; AI and the player share the same visibility rules.
- **A full kill-streak ladder.** Missile strike, supertank, player-flown
  bomber, and a once-per-match top-down artillery bombard.
- **Pure deterministic simulation.** Fixed 60 Hz, seeded RNG, command-driven,
  and covered by 308 tests.

## Play

**Live:** **https://sky-is-green.github.io/vectorzone/**

No install. Keyboard and mouse in a current desktop browser. Choose **HOST
ONLINE** and share the join code, or enter a friend's code under **JOIN
ONLINE**.

## Media

60 fps captures, no HUD.

### TDM base assault

https://github.com/user-attachments/assets/bb4b2bd7-719f-421d-9c2b-0adaed554473

### Volcano eruption

https://github.com/user-attachments/assets/bb5e22f5-856c-402f-9fe7-85789ecec75a

### Bomber run

https://github.com/user-attachments/assets/ea008cba-17b1-40ef-938e-6905887079c5

The original H.264 files are also in [`docs/media/`](docs/media/).

## Multiplayer (host-started FFA)

### Online FFA (WebRTC)

The host starts the room from the game itself — no server setup, no port
forwarding:

1. Open the game and click **HOST ONLINE** in the start menu.
2. The lobby shows a short **JOIN CODE**.
3. A friend opens the game, enters that code under **JOIN ONLINE**, and joins.

The host tab runs the authoritative simulation. PeerJS provides the public
signaling handshake; once connected, commands and snapshots travel directly
over a WebRTC data channel. The host must keep the tab open.

This works across different home networks. Some strict/symmetric NATs still
need a TURN relay, which is not bundled; the LAN/self-host mode is the fallback.

### LAN / self-host FFA

The host can instead run the authoritative Node server on their own machine:

```bash
npm run serve   # builds the client, then serves game + WebSocket on :8788
```

Then open the printed host URL:

```text
http://192.168.1.2:8788/host
```

This creates a room and opens the lobby. Share the **JOIN LINK** shown in the
lobby (or its QR) — for example:

```text
http://192.168.1.2:8788/j/7KQ2M
```

Guests can open that link directly, scan the QR with a phone, or paste it into
the **JOIN LINK / CODE** field in the start menu. A room code alone is not
enough: it does not contain the host's address.

The 3-second countdown starts when the room fills. The host runs the only
simulation; guests send commands and render snapshots. The seed comes from the
room code.

Advanced/manual joins still work with URL parameters:

```text
http://192.168.1.2:8788/?mp=ws://192.168.1.2:8788&room=LOBBY&players=2&map=battleground&name=ALPHA
```

### Hot-reload development

```bash
npm run dev:server   # terminal 1
npm run dev          # terminal 2
```

The dev server still defaults to `ws://localhost:8788`; a remote device must
use the host's LAN link instead.

### QR joins

The lobby shows a **PixelQR** code with a tank drawn inside it. Point a phone
camera at it; the phone opens the join URL, loads the client from the same
server, and joins the room. `COPY QR` copies the PNG (or downloads it when the
clipboard is unavailable), `COPY LINK` copies the join URL, and the join link
is also shown as selectable text.

The QR is a standard code, so any phone camera or QR reader works. Both devices
must be on the same network and able to reach port 8788. For internet joins,
forward the port and set `PUBLIC_URL` to the host's public origin; otherwise
use the WebRTC online mode above.

This is an early scaffold: FFA only, with a pre-match lobby and countdown.
Remote tanks, shells, missiles, and the bomber are interpolated between
snapshots. The local tank is predicted from input and reconciled against host
snapshots, so driving and aiming stay responsive. Tank damage and structure
destruction are synced as grid deltas, and each human has a distinct colour,
name, radar contact, killfeed entry, and scoreboard row. See
[`packages/server/README.md`](packages/server/README.md) for the protocol and
current limits.

## Modes

| Mode | Rules |
|---|---|
| **FFA** | 3 lives, 10-minute clock. Score kills, blocks, missiles, and bombers; every 10,000 points grants an extra life. The volcano erupts in the final two minutes. |
| **TDM** | You + 3 green AI allies vs 4 red AI enemies. Two mirrored T-shaped base compounds with gates, staged turrets, drones, repair pads, and three capture stages. Highest team score at 10 minutes, or a final base capture, wins. |

## Maps

| Map | Character |
|---|---|
| **FOREST** | Dense pines, tight sightlines, base walls, and forest cover. |
| **BATTLEGROUND** | Open ground with no trees or random structures. FFA scatters neutral mines and caltrop fields across the arena; TDM keeps a central hazard set and adds only the fixed bases and gates. |

FFA spawns at the arena perimeter. Hazard fields are kept clear of every spawn.

## Controls

| Input | Action |
|---|---|
| `W` / `S` | Throttle forward / reverse |
| `A` / `D` | Rotate hull |
| `←` / `→` | Rotate turret |
| `↑` / `↓` | Gun elevation |
| `Space` | Fire |
| `E` | Deploy the selected ability |
| `B` / on-screen button | Self-destruct when DRIVE is at 0% |
| `1` | Missile strike (3-kill streak) |
| `2` | Supertank (5-kill streak) |
| `3` | Player bomber (7-kill streak) |
| `4` | Artillery bombard (9-kill streak, once per match) |
| `C` | Periscope / chase camera; bomber chase / under-belly camera |
| `Tab` (multiplayer) | Hold for the FFA scoreboard |
| Mouse wheel / `[` `]` | Zoom the minimap |
| `R` | Restart after the results screen |

## Abilities

| Ability | Effect |
|---|---|
| **Mine Layer** | Lays armed pressure mines behind the tank. Mines detonate on enemy contact and can be shot. |
| **Scanner Beacon** | A destructible beacon that reveals enemies through cover every 2 s inside its radius. |
| **Shield Emitter** | A temporary 6 m energy fence that blocks shells and tanks, while its owner can pass and shoot through. |
| **Caltrops** | A temporary hazard field that slows tanks and chews treads. |

## Kill-streak rewards

| Streak | Reward |
|---|---|
| 3 | **Missile Strike** — a player-owned homing missile at the nearest enemy |
| 5 | **Supertank** — a faster, tougher siege tank with missile point defense |
| 7 | **Bomber Run** — fly a bomber with chase/under-belly cameras and a live bombsight |
| 9 | **Artillery Bombard** — once per match, select an area from a top-down view and call a four-shell salvo |

Tokens persist through death until used. The artillery call is limited to once
per match.

## Getting started

Requirements: **Node.js 20.19+ or 22.12+** (Vite 7's supported range) and npm.

```bash
git clone https://github.com/sky-is-green/vectorzone.git
cd vectorzone
npm install
npm run dev
```

Open **http://localhost:5173**.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server with hot reload |
| `npm test` | Run the Vitest suite |
| `npm run test:watch` | Watch mode |
| `npm run typecheck` | Type-check the sim and client |
| `npm run check` | Full gate: pure-sim check, type-check, zero-asset check, tests, build, size |
| `npm run build` | Production client build |
| `npm run size` | Report gzipped bundle size against the 300 KB budget |

## Project layout

```
packages/
  sim/      Pure TypeScript simulation: world, tanks, damage, AI, modes, net
  client/   three.js renderer, HUD, input, effects, and start menu
  server/   Host-authoritative WebSocket room server
docs/       Design and learning documents
scripts/    Verification gates: sim purity, zero assets, bundle size
concepts/   Tank concept art (SVG)
```

The simulation has no DOM, Node, or three.js imports. The client renders it,
and the tests execute it headlessly.

## Architecture

- **Fixed timestep.** The sim advances in 60 Hz ticks from `TankCommand`s.
- **Seeded and deterministic.** Every random choice comes from the sim RNG;
  `hashWorld` proves two runs with the same seed and command stream match.
- **Command-driven.** The player and AI produce the same command shape.
- **Procedural rendering.** Block grids become unlit vector faces and glowing
  fat lines; post-processing adds bloom, CRT scanlines, and phosphor palettes.
- **No runtime assets.** The shipped client is fully procedural; `npm run check`
  rejects binary runtime assets. README captures live in `docs/media/`.

## Verification

| Check | Current |
|---|---|
| Tests | **308** |
| Client size | **184.6 KB gzipped + 27.6 KB WebRTC + 22.8 KB QR chunks** (237.2 KB total, budget 300 KB) |
| Sim purity | No DOM, Node, or three.js imports |
| Assets | Zero runtime assets (README captures are documentation only) |
| Human play-test | v1.0 accepted end-to-end; see [`docs/learn/playtest-2026-12-01.md`](docs/learn/playtest-2026-12-01.md) |

## Design documents

| File | What it is |
|---|---|
| [`BUILD.md`](BUILD.md) | Build handbook: milestones, acceptance criteria, verification loop |
| [`PLAN.md`](PLAN.md) | Master blueprint: rendering, blocks, damage, AI, radar, and simulation |
| [`docs/ENVIRONMENTS.md`](docs/ENVIRONMENTS.md) | The living arena: volcano, destructible structures, and rubble |
| [`docs/AI.md`](docs/AI.md) | Enemy AI: personalities, fairness rules, bomber and spawn directors |
| [`docs/RADAR.md`](docs/RADAR.md) | Radar and awareness rules |
| [`docs/NEW-ERA.md`](docs/NEW-ERA.md) | Match rules, HUD, settings, and tech scorecard |
| [`docs/PLAYTEST.md`](docs/PLAYTEST.md) | Human feel-test protocol and closed items |
| [`CHANGELOG.md`](CHANGELOG.md) | Release history |

## License

VECTORZONE is released under the **MIT License**. See [`LICENSE`](LICENSE) and
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

Inspired by the classic **Battlezone**.
