# Mine Layer — first grounded ability — 2026-11-30

## Player loop

- `E` (gamepad X/Square) drops a mine 2.6 m behind the hull.
- Three charges per life, 1.5 s between drops, 12 mines maximum on the field.
- The mine blinks dim green while arming for 1 s, then turns steady amber.
- It detonates when an enemy tank enters 1.6 m; the owner can drive over it.
- Mines expire after 60 s. The HUD shows `MINE ×N` with `RECHARGING`, `[E]`,
  or `EMPTY`.
- Light AI tanks receive the same three charges and occasionally drop a mine
  while engaging or repositioning 10–45 m from a target.

## Simulation

- `World.mines` and `World.abilities` are deterministic state and are included
  in `hashWorld`.
- `TankCommand.deployPressed` is the only player input; AI uses the same
  `deployMine` path.
- Blast: 2.2 m radius, 3 damage, source `mine`. That is intentionally lethal to
  light tank blocks at the impact point but smaller than an ammo-cell chain.
- Mine explosions use the normal blast/attribution path, so kills, killfeed,
  deathcam, and scoring work without special cases.
- Mines are consumed on trigger, expire on schedule, and never trigger on the
  owner.

## Rendering

- Each mine is a small glowing bipyramid: dim green while arming, amber when
  armed, blinking during arming.
- The mine body is rebuilt once and repositioned each frame; removed mines
  dispose their geometry.

## Locked abilities (at this milestone)

At the time Mine Layer shipped, Scanner Beacon, Shield Emitter, and Caltrops
were visible in the menu but disabled (`·LOCK`) and could not be selected. They
were unlocked in later ability passes.

## Verification

- Sim tests: deploy, cooldown, arming, owner immunity, enemy trigger, expiry,
  AI charges, and AI deployment.
- Browser: menu shows one selectable card and three locked cards; `E` spent a
  charge, armed the mine, an enemy entering the ring produced an `explosion`
  with source `mine`, and the tank was destroyed.
- Full gate: 203 tests; 162.1 KB gzipped.
- Live deployment `beb79ec` served `index-BelPmYUD.js`: one playable card
  (Mine Layer), three locked cards, FFA, `MAP: FOREST`; pressing `E` deployed a
  mine, it armed, and charges dropped 3 → 2. Zero console errors.

## Shootable mines

- A shell crossing a mine at low altitude detonates it immediately and is
  consumed.
- Neutral minefields in Forest TDM use `owner = -1` and credit no killer.
