# HUD layout: alerts, capture bars, kill feed, radar — 2026-12-01

## Problems

- Transient alerts used a fixed `top: 96px`, directly on top of TDM capture
  rows that begin just under the radar.
- The kill feed was drawn bottom-right, sharing space with the streak, powerup,
  and ability readouts.
- The radar lived inside the full-width red top band, which made it visually
  boxed in and kept it small (R = 38).

## Changes

- **Radar**: radius increased from 38 to **58**. The top band fill and divider
  are gone, so the radar now floats at the top centre (`RADAR_TOP = 12`).
- **Capture bars**: start at `CAPTURE_TOP = 146`, below the larger radar.
- **Alerts**: the DOM alert stack is repositioned every draw to
  `CAPTURE_TOP + activeCaptures * 24 + 8`. With two active captures that is
  `146 + 48 + 8 = 202px`; with no captures it sits at `154px`, just below the
  radar. Alerts therefore always clear both the radar and capture rows.
- **Kill feed**: moved from the bottom right to top right (`KILLFEED_TOP = 62`),
  right-aligned, four fading rows. It clears the options button, timer, and
  radar.
- **Bottom right**: remains reserved for streak, powerup tokens, and the
  grounded ability readout, with no kill-feed overlap.
- **Debug stats** (`#stats`, only shown with dev mode): moved from the
  top-left, where it crossed the radar/timer, to bottom-left above the HULL
  bars (`bottom: 92px`). At 700 px height it occupies y 591–608, clear of the
  HULL row at y 622.

## Verification

- Browser layout probe: two capture bars (`BASE UNDER ATTACK` and `ENEMY
  BASE`), three alerts, and three kill-feed rows showed no overlaps. Alerts
  measured `top = 202px` with both captures active.
- Dev-mode probe: stats at y 591–608 at 700 px height, clear of HULL at y 622.
- Live deployment `0a01817` served `index-bv7dFVUY.js` /
  `index-Bp0wdmc3.css`: player-fired missile had owner 0 and rendered green;
  enemy markers are red-only; the shooter bearing measured `-π/2` for an
  attacker at +X; zero console errors.
- 264 tests; 172.7 KB gzipped.

## Minimap zoom and damage direction (follow-up)

- Radar range steps are **200 / 140 / 90 / 50 / 30 m**. The mouse wheel zooms
  (up = closer) and `[` / `]` zoom out/in. The selected range is shown as
  `RADAR 200M` under the timer and persisted in localStorage.
- The incoming-damage bearing now lasts **4 s** (was 2.5 s), with a single
  amber arrow backed by black for contrast; it stays at full strength for the
  first 55% and then fades.
- It points at the **last shooter**, taken from the sim's `threats` attacker
  record, not at the impact position. Impact-only screen flashes were removed,
  so the radar/minimap bearing is the single damage-direction indicator.

Verified wheel sequence: `200 → 140 → 90 → 140 → 200`. With an attacker at +X
and an impact at +Z, the bearing measured `-π/2` (toward the shooter), not `0`
(toward the impact). 264 tests; 172.7 KB gzipped.

### Crosshair damage chevron + radar icon scale

- The same attacker bearing now also draws a small amber chevron **27 px from
  the crosshair**, with a black underlay. It uses the radar arrow's angle,
  progress, and fade, so the player can read damage direction without looking
  up at the minimap. It is only drawn while alive and outside the bomber run.
- Radar icons were enlarged roughly 1.4×:
  tank contacts 4.5 → 6 (super 6 → 8.5), gun lines 8 → 11, base squares 6 → 8,
  mines 3 → 5, caltrops 4 → 6, scanner diamonds 4 → 6, missiles 3.5/5 → 5/7,
  bomber 6 → 8, player marker 6 → 8, and the player turret tick 11 → 14.

### Radar colour ownership

- Enemy markers are red-only now: contacts, bases, missiles, and the enemy
  bomber all use red shades. The orange non-targeted missile arrow was removed,
  and the enemy palette no longer contains orange-red variants.
- Player-owned radar marks use the world green: the turret tick, mines,
  caltrops, shield-wall lines, own missiles, and the player bomber.
- Missile ownership is passed from the sim to the HUD so a player-fired missile
  is green even when it is not targeting the player.
