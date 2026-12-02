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
- **Two maps.** FOREST's dense pines and BATTLEGROUND's open, hazard-heavy
  arena.
- **A living arena.** Volcano, lava, neutral mines, caltrops, collapsing
  structures, and persistent debris.
- **Information-limited combat.** Radar contacts come from gunfire, proximity,
  scanners, and scan pings; AI and the player share the same visibility rules.
- **A full kill-streak ladder.** Missile strike, supertank, player-flown
  bomber, and a once-per-match top-down artillery bombard.
- **Pure deterministic simulation.** Fixed 60 Hz, seeded RNG, command-driven,
  and covered by 291 tests.

## Play

**Live:** **https://sky-is-green.github.io/vectorzone/**

No install. Keyboard and mouse in a current desktop browser.

## Media

60 fps captures, no HUD.

### TDM base assault

https://github.com/user-attachments/assets/bb4b2bd7-719f-421d-9c2b-0adaed554473

### Volcano eruption

https://github.com/user-attachments/assets/bb5e22f5-856c-402f-9fe7-85789ecec75a

### Bomber run

https://github.com/user-attachments/assets/ea008cba-17b1-40ef-938e-6905887079c5

The original H.264 files are also in [`docs/media/`](docs/media/).

## Multiplayer (local FFA)

A host-authoritative FFA server is now playable on localhost/LAN:

```bash
npm run dev:server   # terminal 1
npm run dev          # terminal 2
```

In the start menu, use the **MULTIPLAYER FFA** block: server
`ws://localhost:8788`, the same room code, and a name. The first player creates
the room; the second joins the free slot. A 3-second countdown starts when the
room fills, then the match begins. The seed is derived from the room code, so
both clients build the same arena without sharing a seed.

Advanced/manual joins still work with URL parameters:

```text
http://localhost:5173/?mp=ws://localhost:8788&room=LOBBY&players=2&map=battleground&name=ALPHA
http://localhost:5173/?mp=ws://localhost:8788&room=LOBBY&players=2&map=battleground&name=BRAVO
```

The server runs the only simulation; clients send commands and render
snapshots.

### QR joins (same LAN)

Build the client and start the combined game server:

```bash
npm run serve   # builds the client, then serves it with the game on :8788
```

Open the printed LAN URL (or `http://localhost:8788/`) on the host. The lobby
shows a **PixelQR** code with a tank drawn inside it. Point a phone camera at
it; the phone opens the join URL, loads the client from the same server, and
joins the room. `COPY QR` copies the PNG (or downloads it when the clipboard
is unavailable), and `COPY LINK` copies the join URL.

The QR is a standard code, so any phone camera or QR reader works. Both devices
must be on the same network and able to reach port 8788. Use `PUBLIC_URL` to
override the advertised address when port-forwarding or serving behind a
proxy.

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
| Tests | **303** |
| Client size | **182.5 KB gzipped + 22.8 KB QR chunk** (budget 300 KB) |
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
