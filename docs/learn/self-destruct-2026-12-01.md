# Immobilised self-destruct button — 2026-12-01

## Player loop

- When **DRIVE reaches 0%**, a red `SELF-DESTRUCT [B]` button appears at the
  bottom centre and flashes until the player dies.
- Click/tap the button or press **B** to arm the 10-second self-destruct.
- Once armed, the button text becomes `SELF-DESTRUCT Ns` and keeps flashing.
- The button is hidden while drive is above 0, during a player bomber run, and
  after death.
- The old centred countdown remains for non-immobilised self-destruct (for
  example, losing all gun blocks).

## Simulation

- `TankCommand.selfDestruct` is a one-shot request from either the button or B.
- `stepWorld` only accepts it for the player alive, with `selfDestructTick` unset
  and `tankEffectiveness(t).drive <= 0`.
- It sets the existing 10 s timer and emits `selfDestructArmed`; the normal
  self-destruct blast, death, respawn, and killfeed paths are unchanged.
- Fixed: the expiry pass previously skipped any tank that still had gun blocks,
  so a drive-zero manual countdown never detonated. Gun count now only gates
  automatic arming; an already-armed timer always explodes on schedule.

## Verification

- Sim test: a request at full drive is ignored; after removing all tread blocks
  the same request arms the timer, and stepping the countdown destroys the tank
  even with all 13 gun blocks intact.
- Browser: button was `display:none` at full drive, became `block` at zero
  drive, `SELF-DESTRUCT [B]` changed to `SELF-DESTRUCT 10s` after clicking, and
  `selfDestructTick` was set. Zero console errors.
- Full gate: 275 tests; 174.0 KB gzipped.
- Live deployment `57412ed` served `index-BUtCGthG.js`: drive-zero self-destruct
  ran to expiry, the tank died, and respawn was scheduled. Zero console errors.
- Live deployment `72ed09f` served `index-Pqt_eGVu.js`: button `display:none`
  at full drive, `block` at 0% drive, click set `selfDestructTick = 642` and the
  label became `SELF-DESTRUCT 10s`. Zero console errors.
