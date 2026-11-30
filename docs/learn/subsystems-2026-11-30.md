# Functional subsystem damage — 2026-11-30

## Problem

Subsystem bars were cosmetic. Spawn stats were fixed, so destroying tread,
engine, or gun blocks changed only the bars; the tank still drove, turned,
reloaded, and traversed at full performance until all guns were gone.

## Consolidated HUD

Five bars became four functional systems:

| Bar | HP source | Effect |
|---|---|---|
| HULL | hull + turret armor | damage soak |
| CORE | reactor | 0 = destroyed |
| DRIVE | treads (dominant) + engine | speed, acceleration, turn rate |
| WEAPON | gun blocks | turret slew, reload; 0 = self-destruct |

`DRIVE = treadFrac * (0.8 + 0.2 * engineFrac)`. Treads are required for
movement; a healthy engine contributes the final 20%. No treads means DRIVE 0.

## Effectiveness

- Speed multiplier = DRIVE.
- Turn multiplier = DRIVE.
- Acceleration multiplier = `0.3 + 0.7 * DRIVE`.
- Turret slew multiplier = `0.4 + 0.6 * WEAPON`.
- Reload multiplier = `1 + 1.5 * (1 - WEAPON)`.

At 50% DRIVE the tank moves and turns at roughly half speed. At 0% it is
immobile. At 50% WEAPON the turret traverses at 70% and reloads at 1.75×.

Effectiveness is cached on each tank and invalidated on any block damage or
destruction, so the sim does not rescan every grid every tick.

## Hazards

- **Caltrops**: 2 HP to 5 distinct tread blocks every 0.5 s.
- **Lava**: 3 HP to up to 8 distinct hull/tread/engine blocks every 0.5 s.

Lava is deliberately the harsher version of the same multi-block model: more
blocks, higher damage, and it can reach the engine or core. Neither hazard
targets the turret.

## Verification

- Sim tests cover full/half DRIVE, engine loss, gun loss, movement/turn
  reduction, reload increase, multi-tread caltrop damage, and lava out-damaging
  caltrops.
- Browser: four bars render as HULL/CORE/DRIVE/WEAPON; half tread and gun HP
  showed DRIVE 50% and WEAPON 50%, and measured speed dropped from 5.68 m/s
  base to 2.32 m/s under load.
- Full gate: 221 tests; 163.1 KB gzipped.
- Live deployment `d9fe377` served `index-Bh5tZIru.js`: DRIVE and WEAPON both
  showed 50%, measured speed 2.32 m/s against a 5.68 m/s base, zero console
  errors.
