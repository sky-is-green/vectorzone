# Persistent missile-lock HUD — 2026-11-30

## Problem

`missileLock` was a one-shot alert appended to the generic alert queue, which
removed it after 4.2 s even while the missile remained alive.

## Change

- Lock warning is now derived every frame from
  `world.missiles.filter(alive && targetId === 0)`.
- A persistent low-center HUD box flashes continuously while the count is above
  zero and disappears on the frame the last lock is destroyed.
- Multiple simultaneous locks display `MISSILE LOCK ×N`.
- The old transient `MISSILE LOCK` alert was removed; the sim event remains for
  future audio/net hooks.

## Verification

- Pure HUD tests cover single/multiple labels and continuous pulse range.
- Browser: injected lock produced a visible flashing box; it remained for more
  than 4.2 s and disappeared immediately when the missile was removed.
- Zero console errors. Full gate: 182 tests; 158.8 KB gzipped.
- Live deployment `faae0e0` built successfully; cache-busted URL served
  `index-B5dwXEOZ.js`. The lock indicator was present after 4.6 s with the
  missile alive and cleared to zero pixels after destruction.
