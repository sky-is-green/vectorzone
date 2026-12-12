# Changelog

All notable changes to VECTORZONE are recorded here.

## [Unreleased] — match setup, mutators, lobby loadouts

### Added

- Two-stage start flow: pick SOLO/HOST/JOIN and mode/map, then open the shared
  Match Setup screen for abilities, presets, mutators, AI pressure, and host
  capacity/name.
- Match mutators: clock (5/10/20/endless), lives (1/3/5/unlimited), objective
  (standard/capture/kill race), kill target, hazard selector, meteor frequency,
  ground war, abilities, rewards, and AI pressure.
- Presets: Standard, Endless, Sudden Death, Marathon, Team Control, Score Race,
  Ground War, Bare Bones, and Hellfire.
- Per-player multiplayer loadouts: joiner selects an ability in the lobby and
  must choose one before READY when abilities are enabled. Host rules are
  read-only for guests; host can reopen Match Setup with CHANGE RULES.
- No-Abilities hides the loadout picker in Match Setup and the ability column
  in the lobby.
- Rules travel in join links/QR codes and protocol snapshots/lobby state.
- Vector-themed scrollbars, selects, inputs, focus rings, and lobby buttons;
  setup section headings and footers centered.
- Fixed cached QR images staying dimmed after a lobby re-render.

### Changed

- Protocol v7 adds lobby rules, per-player ability selection, and ability
  rehost data.
- HUD clock switches to elapsed `T+` in endless modes, and unlimited lives show
  `∞`.

### Recorded

- Post-M8 documentation refreshed on 2026-12-12. Project parked with the
  post-2026-12-05 feature set implemented and automated-green but awaiting
  human acceptance (PLAYTEST F56–F64).

## [Unreleased] — hazards, co-op, rebinding

### Added

- Seeded per-match hazard roll: FOREST/BATTLEGROUND choose volcano or ion
  storm; meteors are a secondary event. MAZE stays calm.
- Ion storms now roll at 20% with +20% per failure, last 30 seconds, flash a
  persistent HUD warning, hide the reticle, scramble the minimap, halve drive
  and turret response, and add a heavy aim penalty even in hard mode.
- Airborne units are disabled during a storm: missiles crash into the ground,
  deployed bombers crash, and missile/bomber/artillery rewards cannot launch.
- Co-op survival mode: shared five-life pool, an AI wingman that spawns beside
  the player, follows them, and redeploys after 8 seconds, plus escalating
  edge-spawned waves, a supertank every third wave, and online co-op.
- Rebindable controls in OPTIONS → CONTROLS, persisted with the rest of the
  settings. Powerup labels/keys now feed the rebinding screen.
- Static procedural star field replacing the unused satellite idea.
- Map scan tower and deployed scanner redrawn as radar dishes. A severed dish
  fades offline and stops pinging; its loss leaves a 15 s local AI outage.
- Meteor showers now sweep a diagonal wave of 12 smaller angled meteorites with
  ground rings, short lava splashes, and occasional rock cover.
- Falling heavy chunks telegraph a ground ring and deal crush damage, credited
  to the structure's last attacker.
- Turret loss now drops the turret as a chunk immediately and arms the 10 s
  self-destruct, whether the gun or the hull ring is destroyed.
- Crush, wave start/clear, radar-down, and wingman events with HUD/audio
  feedback.

### Changed

- Single-player seeds are randomised per page load unless `?seed=` is given.
- Protocol v6 adds wave state to snapshots.
- Removed dead `CLASSIC_STRUCTURES`, `CLASSIC_FENCES`, and unused wall shapes.

## [Unreleased] — online multiplayer FFA

### Accepted

- M6 soundscape and M7 browser-hosted multiplayer were human-accepted
  2026-12-05, including a mobile + VPN multiplayer session. See
  `docs/learn/playtest-2026-12-05.md`.

### Added

- Procedural Web Audio soundscape: local engine/tread/servo loops, nearby
  enemy engines, drone rotors, missile motors, bomber/volcano/storm ambience,
  gate hum, weapons, explosions, abilities, rewards, TDM cues, and UI/lobby
  feedback. No audio files.
- Spatial audio pass: HRTF panning, distance air absorption, directional
  cannon cones, shell flybys, Doppler missile pitch, and a synthesized arena
  reverb tail.
- Material-aware `blockDestroyed` events (`metal`/`wood`/`stone`) and
  `shellImpact` surfaces (`tank`/`structure`/`fence`/`ground`) for differentiated
  impact and destruction sounds.
- Protocol v5 snapshots for tanks, shells, missiles, mines, caltrops, fences,
  drones, telegraphs, lava pools, storm state, volcano state, and the bomber.
- Browser multiplayer client with per-player camera/HUD, command upload, and
  snapshot-driven visual world.
- Start-menu MULTIPLAYER FFA join form with room-derived seeds.
- Per-player colours and names in FFA, including radar contacts and killfeed.
- Grid damage deltas for tank hulls, turrets, and structures, so multiplayer
  holes and destroyed cover match the host.
- Snapshot interpolation for remote tanks, shells, missiles, and the bomber,
  while the local tank stays on the newest snapshot.
- Pre-match lobby roster and a 3-second countdown once the room fills.
- Multiplayer scoreboard (hold `Tab`) with score, kills/deaths, and streak.
- Ability charges and cooldowns synced from the host into the local HUD.
- Local-tank input prediction with snapshot reconciliation.
- Local artillery aiming camera and player-controlled bomber state in
  multiplayer, including bomber aim and ownership.
- Powerup ownership tokens on the multiplayer scoreboard.
- Full-grid snapshots for late joins, restoring damage and destroyed
  structures immediately.
- PixelQR lobby join codes with a tank drawn inside a standard, phone-readable
  QR, plus copy-image/copy-link actions.
- Browser-hosted WebRTC FFA: host starts a room from the menu, guests join with
  a short code, PeerJS handles signaling, and the host tab runs the shared sim.
- Lazy-loaded WebRTC transport (~28 KB gz) and online host/join menu controls.
- Public TURN fallback via short-lived Elixir WebRTC credentials, plus `relay=1` diagnostics.
- VPN/drop resilience: stable reconnect tokens, automatic guest retry, 30 s host sweep, and 30 Hz guest snapshots.
- Self-hosted coturn runner and optional TURN URL/credentials in the host/join flow.
- Landscape mobile pass: fullscreen, dual analog sticks, fire/deploy/powerup
  buttons that stay disabled until the reward is earned,
  buttons, third-person `VIEW`, safe-area layout, and rotate-to-landscape hint.
- Multiplayer TDM with alternating teams, base spawns, capture snapshots, and team HUD.
- Environment-aware AI steering: path probes, cover approach around obstacles,
  and clear stuck escapes for walls, trees, and base structures.
- Forest TDM rebalanced: almost all pines form a dense central grove, while
  neutral mines and caltrops sit on the outer ring, making flanks cover-poor.
- TDM squad orders: `F` follow, `G` attack, `H` defend; the human on each team
  commands its AI teammates. Mobile gets FOLLOW / ATTACK / DEFEND buttons between
  the sticks.
- Optional mouse turret aiming (`OPTIONS → mouse aim`), with a capped slew rate
  below the keyboard/button maximum so it cannot out-turn button users.
- Arrow-key turret and gun control now accelerate and decelerate instead of
  snapping to full rate, making fine aim easier.
- TDM AI now treats capture points as its primary objective: attack the current
  enemy stage, destroy the blocking gate pylon, hold the circle, then advance.
  Long-range contacts no longer stop the advance, and gate sieges take priority.
- AI-vs-AI demo mode (`?demo=1`) with 5-minute matches, optional map/mode/seed,
  auto-start, and an AI-driven local tank for recording.
- Director camera for demo recording: no-clip WASD/mouse flight, Q/E vertical,
  Shift boost, `V` for first-person, and `U` for UI on/off. All are also in
  OPTIONS.
- AI rechecks line of sight at the shot, so a target slipping behind cover
  between perception ticks cannot be shot through the wall.
- AI combat returns to tactical cover, range-closing, and orbiting instead of
  advancing blind while firing; objective movement resumes after the fight.
- AI approach lanes and local ally separation break up convoys after the base.
- AI reserves cover structures so allies spread across different cover instead of
  stacking on the same wall.
- Under fire, AI reverses out of the line instead of turning its weak rear
  toward the shooter; close-range backoff also reverses.
- Light AI now matches player hull speed; turret slew and reload are close to
  player values.
- Trees offer cover points around their actual trunk instead of the canopy
  edge, and AI uses nearby cover instead of reversing away from it.
- Tanks now collide with each other; stationary emplacements push mobile tanks
  out instead of letting them overlap.
- Scanner reworked into a team-wide 90 m through-cover sweep; AI uses it before
  contact rather than during a confirmed brawl. Mines, caltrops, and shields now
  deploy on tactical conditions instead of a flat random roll.
- New MAZE map: braided 7x7 indestructible CQB maze with no dead ends, twelve
  sealed one-player spawn corridors, three entrances per side, and A* navigation
  for AI chases. TDM closes the extra entrances and uses the mirrored T-bases as
  the only spawn rooms, joined to the maze by short sealed connector corridors.
  TDM uses 30 m maze modules so the maze sits close to the base gates. Its seed
  gives the two base entrances two edge-disjoint routes, a 22-step shortest line
  that avoids the centre, and no four-way rooms, so reaching the middle does not
  reveal the enemy base.
- Lobby ready-up and countdown, host settings for mode/map/ability/capacity, and rehost.
- Host capacity selector (2–8 players), touch controls for phones/tablets,
  `DIRECT`/`RELAY` + RTT diagnostics, host-tab background warning, multiplayer
  results table, and host rematch/rejoin flow.
- Network sync fixes: missile pitch in attack mode, shells visible at the muzzle on
  their spawn tick, local projectile/fire effects anchored to the predicted
  muzzle, storm/volcano state in snapshots, 60 Hz command throttle, and static
  mine/caltrop lists sent only when they change.

### Fixed

- Player mine deployment is capped by owned mines, so neutral BATTLEGROUND mine
  fields no longer block the mine ability.
- Third-person and spectator chase cameras now orbit behind the turret and
  follow both yaw and gun elevation, so the view tracks the aim in both axes.
- Demo director free camera now acts as a true spectator: the AI-driven local
  tank's reticle/range, status HUD, and centered engine/weapon audio are
  detached. `V` first-person reattaches them.
- New `OPTIONS → hard mode` (formerly accurate AI) uses closest-target
  attention, routes around mines/caltrops/lava/incoming-fire zones, and lets
  normal AI shoot down incoming missiles with its own cannon instead of free
  point defense. Supertanks keep using their point-defense tracers. Hard AI
  earns and uses kill-streak rewards, and fires with tighter long-range lead,
  full intercept lead, and no aim spread. Director mode enables hard mode
  automatically.
- Turret-loss self-destruct now credits the tank that destroyed the turret with
  the kill, killfeed entry, score, streak, and TDM team score.
- In-game options moved out of the always-visible top-right panel into a
  proper pause/options menu. `Esc` pauses single-player and opens the same
  menu in multiplayer without pausing. The start menu has an `OPTIONS` button,
  and touch devices get a `MENU` button in the control cluster.
- Removed the redundant mode, map, and loadout controls from the options
  panel; those remain on the start menu where they belong. Director-only
  controls now appear only in demo mode.
- Added fullscreen, mouse-sensitivity, and start-in-chase options.
- Scanner Beacon and Shield Emitter now use cooldowns instead of one-shot
  charges: scanner 60 s, shield 40 s. The shield absorbs six enemy shells, and
  the HUD shows recharge seconds.
- The reticle is now projected from the predicted shell impact, keeping it on
  the actual target in third person, with a live range readout at its lower
  right. Chase-view motion is damped so passing cover does not make it snap
  between ranges.
- Easter egg: aiming at the crescent moon reports the Earth–Moon distance
  (384,400 km).
- Bomber motor now uses the missile-style filtered saw/noise recipe at a lower
  pitch and slower rate.
- New `tankHit` sim event fires once per shell/tank contact; tank impacts now
  add a heavy metallic crack, low thud, debris tick, and reverb tail instead of
  a small ping.

### Changed

- Visible falling bomber bombs with a drop origin and trail.


## [1.0.0] — 2026-12-01

The single-player release, human-accepted end-to-end.

### Added

- FFA and TDM modes on FOREST and BATTLEGROUND.
- Destructible block tanks, structural collapse, and rubble.
- Information-limited radar, awareness, AI hunters, supertanks, bombers,
  missiles, base turrets, drones, gates, and shields.
- Four grounded abilities: mines, scanner beacon, shield emitter, caltrops.
- Neutral hazards, volcano, lava, repair pads, and self-destruct.
- Kill-streak rewards: missile strike (3), supertank (5), bomber run (7), and
  the once-per-match artillery bombard (9).
- Start menu with mode, map, and loadout selection; persisted settings;
  phosphor palettes and bloom/CRT.
- Pure deterministic simulation with a fixed 60 Hz tick, seeded RNG, and
  `hashWorld` determinism checks.

### Verification

- 280 tests, 175.7 KB gzipped client, full `npm run check` green.
- Human play-test protocol closed; see
  [`docs/learn/playtest-2026-12-01.md`](docs/learn/playtest-2026-12-01.md).

### Known limitations

- No audio.

[1.0.0]: https://github.com/sky-is-green/vectorzone/releases/tag/v1.0.0
