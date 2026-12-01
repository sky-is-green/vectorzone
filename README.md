# VECTORZONE

**A browser-native vector tank game inspired by the classic Battlezone.**

[▶ Play the live build](https://sky-is-green.github.io/vectorzone/) · [Design documents](#design-documents) · [License](#license)

VECTORZONE is a fast, procedural tank-combat game built with **three.js** and
**TypeScript**. Every tank, tree, wall, explosion, and particle is generated at
runtime from code — there are no textures, models, fonts, audio files, or
downloads beyond the client bundle.

- **Destructible block tanks.** Shoot a hole clean through a hull, detach
  chunks, collapse walls, chain-explode ammo, and drive over the rubble.
- **Two modes.** FFA survival and a three-stage TDM base assault.
- **Two maps.** FOREST's dense pines and BATTLEGROUND's open, hazard-heavy
  arena.
- **A living arena.** Volcano, lava, ion storms, meteors, neutral mines,
  caltrops, collapsing structures, and persistent debris.
- **Information-limited combat.** Radar only shows what fires or comes within
  30 m; AI and the player share the same visibility rules.
- **A full kill-streak ladder.** Missile strike, supertank, player-flown
  bomber, and a once-per-match top-down artillery bombard.
- **Pure deterministic simulation.** Fixed 60 Hz, seeded RNG, command-driven,
  and covered by 291 tests.

## Play

**Live:** **https://sky-is-green.github.io/vectorzone/**

No install. Works in current desktop browsers with WebGL2. Gamepad support is
included.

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
| Mouse wheel / `[` `]` | Zoom the minimap |
| `X` | AI debug overlay |
| `R` | Restart after the results screen |
| Gamepad | Left stick drive, right stick aim, A/RT fire, X/Square deploy |

## Abilities

| Ability | Effect |
|---|---|
| **Mine Layer** | Lays armed pressure mines behind the tank. Mines detonate on enemy contact and can be shot. |
| **Scanner Beacon** | A destructible beacon that reveals enemies through cover every 2 s inside its radius. |
| **Shield Emitter** | A temporary 6 m energy fence that blocks shells and tanks, while its owner can pass and shoot through. |
| **Caltrops** | A persistent hazard field that slows tanks and chews treads. |

## Kill-streak rewards

| Streak | Reward |
|---|---|
| 3 | **Missile Strike** — a player-owned homing missile at the nearest enemy |
| 5 | **Supertank** — a faster, tougher siege tank with missile point defense |
| 7 | **Bomber Run** — fly a bomber with chase/under-belly cameras and a live bombsight |
| 9 | **Artillery Bombard** — once per match, select an area from a top-down view and call a four-shell salvo |

Tokens persist through death until used. The artillery call is match-wide: only
one player gets it.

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
  sim/      Pure TypeScript simulation: world, tanks, damage, AI, modes, net protocol
  client/   three.js renderer, HUD, input, audio-less effects, start menu
  server/   Authoritative multiplayer room server (in progress)
docs/       Design and learning documents
scripts/    Verification gates: sim purity, zero assets, bundle size
concepts/   Tank concept art (SVG)
```

The simulation has no DOM, Node, or three.js imports. The client renders it;
the browser host, a future Node server, and the tests all run the same code.

## Architecture

- **Fixed timestep.** The sim advances in 60 Hz ticks from `TankCommand`s.
  Rendering interpolates between states.
- **Seeded and deterministic.** Every random choice comes from the sim RNG;
  `hashWorld` proves two runs with the same seed and command stream match.
- **Command-driven.** The player, AI, and future network clients all produce
  the same command shape. That is the seam multiplayer builds on.
- **Procedural rendering.** Block grids become unlit vector faces and glowing
  fat lines; post-processing adds bloom, CRT scanlines, and phosphor palettes.
- **No runtime assets.** `npm run check` rejects image, audio, font, and model
  files; the SVG concept art is not shipped.

## Multiplayer status

**v1.0 is single-player.** The multiplayer foundation has started:

- Multi-human FFA simulation with per-player score, streaks, respawns,
  powerups, and artillery.
- A versioned host-authoritative protocol and FFA `Room` with command
  sanitisation, stale-sequence rejection, held input, and snapshot/ack data.

Not yet implemented: network transport, lobby/join flow, client snapshot
application, interpolation, prediction, and multiplayer TDM. See
[`docs/learn/multiplayer-2026-12-01.md`](docs/learn/multiplayer-2026-12-01.md).

## Verification

| Check | Current |
|---|---|
| Tests | **291** |
| Client size | **176.4 KB gzipped** (budget 300 KB) |
| Sim purity | No DOM, Node, or three.js imports |
| Assets | Zero binary assets |
| Human play-test | v1.0 accepted end-to-end; see [`docs/learn/playtest-2026-12-01.md`](docs/learn/playtest-2026-12-01.md) |

## Design documents

| File | What it is |
|---|---|
| [`BUILD.md`](BUILD.md) | Build handbook: milestones, acceptance criteria, verification loop |
| [`PLAN.md`](PLAN.md) | Master blueprint: rendering, blocks, damage, AI, radar, simulation, multiplayer |
| [`docs/ENVIRONMENTS.md`](docs/ENVIRONMENTS.md) | The living arena: volcano, destructible structures, rubble, presets |
| [`docs/AI.md`](docs/AI.md) | Enemy AI: personalities, fairness rules, bomber and spawn directors |
| [`docs/RADAR.md`](docs/RADAR.md) | Radar and awareness rules |
| [`docs/NEW-ERA.md`](docs/NEW-ERA.md) | Match rules, HUD, settings, tech scorecard, PixelQR notes |
| [`docs/PLAYTEST.md`](docs/PLAYTEST.md) | Human feel-test protocol and closed items |
| [`CHANGELOG.md`](CHANGELOG.md) | Release history |

## License

VECTORZONE is released under the **MIT License**. See [`LICENSE`](LICENSE) and
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

Inspired by the classic **Battlezone**.
