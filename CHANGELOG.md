# Changelog

All notable changes to VECTORZONE are recorded here.

## [Unreleased] — multiplayer foundation

### Added

- Multi-human FFA simulation: stable human slots, per-player score, lives,
  streaks, respawns, powerups, and artillery.
- `createWorld(..., { humanCount })` for 2–8 edge-spawned human tanks.
- Versioned multiplayer protocol and host-authoritative `Room` with command
  sanitisation, stale-sequence rejection, held input, and snapshot/ack data.
- AI, missiles, bombers, and spawn placement now target every human.

## [1.0.0] — 2026-12-01

The single-player release, human-accepted end-to-end.

### Added

- FFA and TDM modes on FOREST and BATTLEGROUND.
- Destructible block tanks, structural collapse, chain explosions, and rubble.
- Information-limited radar, awareness, AI hunters, supertanks, bombers,
  missiles, base turrets, drones, gates, and shields.
- Four grounded abilities: mines, scanner beacon, shield emitter, caltrops.
- Neutral hazards, volcano, lava, ion storms, meteors, repair pads, and
  self-destruct.
- Kill-streak rewards: missile strike (3), supertank (5), bomber run (7), and
  the once-per-match artillery bombard (9).
- Start menu with mode, map, and loadout selection; persisted settings;
  phosphor palettes, bloom/CRT, and accessibility options.
- Pure deterministic simulation with a fixed 60 Hz tick, seeded RNG, and
  `hashWorld` determinism checks.

### Verification

- 280 tests, 175.7 KB gzipped client, full `npm run check` green.
- Human play-test protocol closed; see
  [`docs/learn/playtest-2026-12-01.md`](docs/learn/playtest-2026-12-01.md).

### Known limitations

- No audio.
- Multiplayer is not yet playable; only the simulation and room/protocol
  foundation are implemented.

[Unreleased]: https://github.com/sky-is-green/vectorzone/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/sky-is-green/vectorzone/releases/tag/v1.0.0
