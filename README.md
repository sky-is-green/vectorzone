# VECTORZONE

**A browser-native vector tank game inspired by the classic Battlezone.**

[▶ Play the live build](https://sky-is-green.github.io/vectorzone/) · [Design documents](#design-documents) · [License](#license)

VECTORZONE is a fast, procedural tank-combat game built with **three.js** and
**TypeScript**. Every tank, tree, wall, explosion, and particle is generated at
runtime from code — the shipped game has no textures, models, fonts, or runtime
asset downloads.

- **Destructible block tanks.** Shoot a hole clean through a hull, detach
  chunks, collapse walls, and leave persistent rubble.
- **Three modes.** FFA deathmatch, a three-stage TDM base assault, and
  **CO-OP SURVIVAL** waves with a shared life pool and a following AI wingman.
- **Match mutators.** Endless clocks, one-life sudden death, capture-only TDM,
  kill races, hazard selectors, ground war, no abilities/rewards, AI pressure,
  and nine presets. Solo and host share one Match Setup screen.
- **Per-player multiplayer loadouts.** Each guest chooses an ability in the
  lobby and must do so before readying; hosts set the ruleset once.
- **Online FFA, TDM, and co-op survival.** Host a WebRTC room for 2–8 players from the
  game tab and share a short join code; peers connect across networks with no
  port forwarding.
- **Three maps.** FOREST's dense pines, BATTLEGROUND's open hazard field, and
  MAZE's braided indestructible corridors and twelve sealed spawn corridors.
- **A living arena.** Each non-maze match rolls a dominant hazard — volcano or
  ion storm — and adds meteor showers, lava, neutral mines, caltrops,
  collapsing structures, crush damage, and persistent debris.
- **Information-limited combat.** Radar contacts come from gunfire, proximity,
  scanners, and scan pings; AI and the player share the same visibility rules.
- **Environment-aware AI.** A 4 m A* navigation grid plus local path probes
  route around walls, trees, maze corridors, and base structures instead of
  ramming them.
- **TDM objective AI.** AI drives to the enemy's current capture stage, breaks
  the gate pylon when it blocks the route, and holds the circle until the stage
  falls.
- **A full kill-streak ladder.** Missile strike, supertank, player-flown
  bomber, and a once-per-match top-down artillery bombard.
- **Smooth at high refresh.** Fixed 60 Hz simulation with local render
  interpolation, multisampled post-processing, FXAA, and anti-aliased fat
  lines. Distance culling uses hysteresis and hides at the fog wall.
- **Synthesized soundscape.** Engine, treads, servos, weapons, explosions,
  abilities, rewards, TDM objectives, and arena ambience are generated at
  runtime with Web Audio. HRTF panning, air absorption, directional gunfire,
  shell flybys, Doppler missiles, and a synthesized arena reverb place the
  fight in space. No audio files.
- **Pure deterministic simulation.** Fixed 60 Hz, seeded RNG, command-driven,
  and covered by 385 tests.

## Project status

**Parked 2026-12-12.** The live build and automated gate are current. The
post-2026-12-05 feature set — hazards, co-op, mutators, lobby loadouts, and menu
polish — is implemented and green but not yet human-accepted. See
[`docs/learn/post-m8-2026-12-12.md`](docs/learn/post-m8-2026-12-12.md).

## Play

**Live:** **https://sky-is-green.github.io/vectorzone/**

No install. Keyboard and mouse in a current desktop browser. Choose **HOST
ONLINE** and share the join code, or enter a friend's code under **JOIN
ONLINE**.

## Multiplayer (host-started FFA / TDM / co-op)

### Online multiplayer (WebRTC)

The host starts the room from the game itself — no server setup, no port
forwarding:

1. Open the game, choose **HOST**, then mode and map, and continue to **Match
   Setup** to choose abilities, presets, mutators, AI pressure, and capacity.
   **CREATE LOBBY** starts the room.
2. The lobby shows a short **JOIN CODE** and a scannable QR. Each player
   chooses a loadout when abilities are enabled, then marks **READY**; when
   everyone is ready, a 3-second countdown starts.
3. A friend opens the game, chooses **JOIN**, enters the code (or scans the QR
   on a phone), and joins. The lobby shows the host's ruleset read-only.
4. The lobby shows the live `DIRECT`/`RELAY` path and RTT once connected.
5. The host can reopen **Match Setup** with **CHANGE RULES**; this restarts
   the lobby and clears ready state.
6. When the match ends, the host can **REMATCH**; guests reload back into the
   same room automatically.

The host tab runs the authoritative simulation. PeerJS provides the public
signaling handshake; once connected, commands and snapshots travel directly
over a WebRTC data channel. TDM assigns alternating teams and spawns each side
at its base. The host must keep the tab open and active.

This works across different home networks. STUN handles most NATs, with a
public TURN relay as a fallback. For VPNs and locked-down networks, run the
self-hosted coturn server in [`turn/`](turn/README.md), then enter its URL and
credentials under **TURN / RELAY (OPTIONAL)**. Those settings travel in the
join link/QR. Add `&relay=1` to both URLs to force the relay path for
diagnostics.

Guests automatically reconnect after a transient WebRTC/VPN drop and reclaim
their slot; the host only removes a silent guest after 30 seconds. Snapshots
go to guests at 30 Hz to keep relay/VPN links stable while the host simulates
at 60 Hz and renders at the display rate.

Phones/tablets use a landscape touch layout: two analog sticks, fire, deploy,
kill-streak reward buttons (**MISSILE / SUPER / BOMBER / ARTY**, greyed until
earned), a **VIEW**
toggle for third-person, and a fullscreen button (⛶). The game asks for landscape/fullscreen where the browser supports it;
portrait shows a rotate-to-landscape hint. The host tab must stay active; if
it is backgrounded, the game warns you on return.

### QR join

The host lobby renders a standard **PixelQR** code with a tank drawn inside it.
The QR points at the online join URL, so a phone camera opens the game with the
code already filled in. `COPY QR` copies the PNG (or downloads it when the
clipboard is unavailable), `COPY LINK` copies the join URL, and the code is
also shown for manual entry.

Multiplayer supports FFA, TDM, and co-op survival, with a pre-match lobby and
countdown. In co-op every human joins team green and shares the life pool; an
AI wingman spawns next to the lead player, follows them, and redeploys after a
short delay if destroyed. Remote tanks, shells, missiles, and the bomber are
interpolated between snapshots. The local tank is predicted from input and reconciled against host
snapshots, so driving and aiming stay responsive. Tank damage and structure
destruction are synced as grid deltas, and each human has a distinct colour,
name, radar contact, killfeed entry, and scoreboard row.

## Modes

| Mode | Rules |
|---|---|
| **FFA** | 3 lives, 10-minute clock. Score kills, blocks, missiles, and bombers; every 10,000 points grants an extra life. The map's rolled hazard (volcano or ion storm) runs the arena; meteors can strike either. |
| **TDM** | Two mirrored T-shaped base compounds with gates, staged turrets, drones, repair pads, and three capture stages. Single-player is you + 3 green AI allies vs 4 red AI enemies; multiplayer assigns human teams by slot and spawns each team at its base. Highest team score at 10 minutes, or a final base capture, wins. |
| **CO-OP SURVIVAL** | You and any online friends share one green team and 5 shared lives. An AI wingman spawns beside you, follows you, and redeploys after 8 seconds if destroyed. Escalating AI waves spawn on the arena edge; every third wave adds a supertank. Clear a wave, get a five-second breather, then face a larger one. |

Each FOREST or BATTLEGROUND match rolls **volcano** or **ion storm** from the
seed. Ion storms last 30 seconds, start at a 20% chance and add 20% for every
failed roll, blind radar/AI, hide the reticle, scramble the minimap, halve drive
and turret speed, and crash every missile and bomber in the air. Volcano
eruptions arrive in the final two minutes. Meteor showers are a secondary event:
a diagonal wave of small angled meteorites that leaves short-lived lava
splashes and occasional rock cover.

## Match setup & mutators

Choosing SOLO or HOST opens the shared **Match Setup** screen. Changing a rule
saves it for the next match; solo starts immediately when the world already
matches, while hosting navigates to a lobby with the ruleset attached.

| Group | Options |
|---|---|
| **Clock** | 5, 10, 20 minutes, or Endless |
| **Lives** | 1, 3, 5, or Unlimited (FFA/co-op) |
| **Objective** | Standard, capture-only TDM, or kill race |
| **Kill target** | 10, 25, or 50 kills |
| **Hazard** | Random, ion storm, volcano, or calm |
| **Meteors** | On, off, or frequent |
| **Air support** | Full or Ground War |
| **Abilities** | Enabled or disabled |
| **Rewards** | Enabled or disabled |
| **AI pressure** | Low, normal, or high |

Presets: **Standard**, **Endless**, **Sudden Death**, **Marathon**, **Team
Control**, **Score Race**, **Ground War**, **Bare Bones**, and **Hellfire**.

With abilities enabled in multiplayer, every human chooses their own loadout in
the lobby and must choose before **READY**. With **No Abilities**, the loadout
picker disappears from Match Setup and the lobby. Guests see the host's rules
read-only; only the host can reopen Match Setup via **CHANGE RULES**.

## Maps

| Map | Character |
|---|---|
| **FOREST** | Dense central pine grove with tight sightlines; TDM moves almost all trees into the middle and puts the hazard ring on the outskirts for risky flanks. |
| **BATTLEGROUND** | Open ground with no trees or random structures. FFA scatters neutral mines and caltrop fields across the arena; TDM keeps a central hazard set and adds only the fixed bases and gates. |
| **MAZE** | Braided 7x7 CQB maze with indestructible walls and no dead ends. Twelve sealed one-player spawn corridors, three per side, each feed a single maze entrance. TDM uses a nearby closed layout with two edge-disjoint routes: short sealed connectors join the maze entrances to the T-base gates, so the bases remain the only spawn rooms. |

FFA spawns at the arena perimeter. Hazard fields are kept clear of every spawn.

## AI demo + director mode

There is **no separate demo build or menu entry**. Open the normal game URL and
add **`?demo=1`** to the end:

```
https://sky-is-green.github.io/vectorzone/?demo=1
```

That immediately starts a five-minute FFA match with the AI driving your tank
and the free-flying director camera enabled. `?ai=1` is an alias.

Choose a mode or map by adding normal URL parameters:

```
https://sky-is-green.github.io/vectorzone/?demo=1&mode=ffa&map=forest&minutes=5
https://sky-is-green.github.io/vectorzone/?demo=1&mode=ffa&map=battleground&minutes=5
https://sky-is-green.github.io/vectorzone/?demo=1&mode=ffa&map=maze&minutes=5
https://sky-is-green.github.io/vectorzone/?demo=1&mode=tdm&map=forest&minutes=5
https://sky-is-green.github.io/vectorzone/?demo=1&mode=tdm&map=battleground&minutes=5
https://sky-is-green.github.io/vectorzone/?demo=1&mode=tdm&map=maze&minutes=5
https://sky-is-green.github.io/vectorzone/?demo=1&mode=coop&map=battleground&minutes=5
```

`mode` is `ffa`, `tdm`, or `coop`, `map` is `forest` (FOREST), `battleground`, or
`maze`, and `minutes` is 1–10. Add `seed=1234` for a different match. When
editing the URL by hand, the first parameter follows `?` and later parameters
follow `&`. The legacy `map=classic` slug still works as an alias for FOREST.

For a local dev server:

```
http://localhost:5173/?demo=1&mode=tdm&map=forest&minutes=5
```

The local tank is AI-controlled, so the match plays itself. Stop recording when
the results screen appears.

Director camera is enabled by default in demo mode:

- Click the scene to capture the mouse, then look with the mouse.
- `WASD` flies the camera along the view direction (look up/down to climb or dive); `Q`/`E` moves straight down/up; hold `Shift` for fast movement.
- `V` switches between free camera and first-person.
- `U` hides or restores the HUD/options UI.
- The free camera is a spectator view: the AI-driven local tank's reticle,
  range, status bars, and centered engine/weapon audio are detached. `V`
  first-person reattaches them to that tank.

All three controls are also available in **OPTIONS** from the start menu or the
`Esc` pause menu as `director cam`, `director 1P`, and `ui`.

## Controls

Every action below is rebindable in **OPTIONS → CONTROLS**. Click the key,
press the replacement (or `Esc` to cancel), and it saves immediately. Camera,
menu, and debug shortcuts stay reserved.

| Input | Action |
|---|---|
| `W` / `S` | Throttle forward / reverse |
| `A` / `D` | Rotate hull |
| `←` / `→` | Rotate turret (accelerated, with quick release) |
| `↑` / `↓` | Gun elevation (accelerated, with quick release) |
| `Space` | Fire |
| `E` | Deploy the selected ability |
| `B` / on-screen button | Self-destruct when DRIVE is at 0% |
| `1` | Missile strike (3-kill streak) |
| `2` | Supertank (5-kill streak) |
| `3` | Player bomber (7-kill streak) |
| `4` | Artillery bombard (9-kill streak, once per match) |
| `C` | Periscope / chase camera (chase follows turret yaw and gun elevation); bomber chase / under-belly camera |
| `Esc` | Pause / options menu. Single-player freezes the simulation; multiplayer keeps running. |
| `F` / `G` / `H` (TDM) | Command AI teammates: follow / capture point / defend base |
| OPTIONS → mouse aim | Optional mouse turret control; click the view to capture. Mouse slew is capped slower than keyboard aim. |
| OPTIONS → mouse sens | Mouse-aim sensitivity multiplier. |
| OPTIONS → start in chase | Start each match in third-person chase instead of the periscope. |
| OPTIONS → controls | Rebind movement, turret, fire, deploy, squad orders, and kill-streak keys. |
| OPTIONS → fullscreen | Enter or exit browser fullscreen. |
| OPTIONS → hard mode | AI uses closest-target attention, routes around hazards, manually shoots down incoming missiles with its cannon, earns and uses kill-streak rewards, and fires with tighter long-range lead and no aim spread. Supertanks use their point defense instead. Director mode always enables it. |
| OPTIONS → vol / sfx | Master and effects volume; set either to zero to mute. |
| Touch FOLLOW / CAPTURE / DEFEND (TDM) | Same squad orders on mobile |
| `Tab` (multiplayer) | Hold for the FFA scoreboard |
| Mouse wheel / `[` `]` | Zoom the minimap |
| `R` | Restart after the results screen |

In third person the reticle is projected from the predicted shell impact, so it
sits on the actual target instead of the screen centre; the range to that point
is shown at the reticle's lower right. Chase-view motion is damped so passing
cover does not make the reticle snap between ranges. Aim at the crescent moon
for a different reading.

Options live in the **OPTIONS** screen from the start menu or the `Esc` pause
menu; there is no persistent options bar. Mode, map, abilities, and match
mutators belong to the start flow / host setup only. Touch devices get a
**MENU** button in the control cluster.

## Abilities

| Ability | Effect |
|---|---|
| **Mine Layer** | Lays armed pressure mines behind the tank. Mines detonate on enemy contact and can be shot. |
| **Scanner Beacon** | A destructible relay that reveals enemies through cover to the whole team every 1.5 s within 90 m. Reusable on a 60 s cooldown. |
| **Shield Emitter** | A temporary 6 m energy fence that absorbs 6 shell hits and blocks tanks, while its owner can pass and shoot through. Reusable on a 40 s cooldown. |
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
  fat lines; post-processing adds bloom and CRT scanlines, with 8× MSAA and
  FXAA for edge stability.
- **Procedural audio.** Web Audio oscillators and filtered noise drive the
  engine, weapons, UI, and ambience; positional sounds use HRTF panning with
  distance air absorption, directional cones, and a synthesized reverb tail.
- **No runtime assets.** The shipped client is fully procedural; `npm run check`
  rejects binary runtime assets.
- **Stable culling.** Structures and tanks cull at the fog wall with hysteresis;
  cinematic director/artillery views keep the whole arena visible.

## Verification

| Check | Current |
|---|---|
| Tests | **385** |
| Client size | **275.0 KB gzipped total** (game 218.5 KB + WebRTC 29.5 KB + QR 22.8 KB + CSS 4.3 KB; budget 300 KB) |
| Sim purity | No DOM, Node, or three.js imports |
| Assets | Zero runtime assets |
| Human play-test | v1.0 accepted 2026-12-01; M6/M7 + regression accepted 2026-12-05. Post-12-05 hazards/co-op/mutator/lobby set is **unaccepted** (project parked 2026-12-12). |

## Design documents

| File | What it is |
|---|---|
| [`BUILD.md`](BUILD.md) | Build handbook: milestones, acceptance criteria, verification loop |
| [`PLAN.md`](PLAN.md) | Master blueprint: rendering, blocks, damage, AI, radar, and simulation |
| [`docs/ENVIRONMENTS.md`](docs/ENVIRONMENTS.md) | The living arena: volcano, destructible structures, and rubble |
| [`docs/AUDIO.md`](docs/AUDIO.md) | Soundscape scope: loops, event mapping, missing hooks, and mix rules |
| [`docs/AI.md`](docs/AI.md) | Enemy AI: personalities, fairness rules, bomber and spawn directors |
| [`docs/learn/post-m8-2026-12-12.md`](docs/learn/post-m8-2026-12-12.md) | Post-M8 additions, parked status, and pending human acceptance |
| [`docs/RADAR.md`](docs/RADAR.md) | Radar and awareness rules |
| [`docs/NEW-ERA.md`](docs/NEW-ERA.md) | Match rules, HUD, settings, and tech scorecard |
| [`docs/PLAYTEST.md`](docs/PLAYTEST.md) | Human feel-test protocol and closed items |
| [`CHANGELOG.md`](CHANGELOG.md) | Release history |

## License

VECTORZONE is released under the **MIT License**. See [`LICENSE`](LICENSE) and
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

Inspired by the classic **Battlezone**.
