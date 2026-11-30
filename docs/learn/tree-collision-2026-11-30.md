# Tree collision and falling chunks — 2026-11-30

## Bugs

1. Ramming scanned every block in a structure's full horizontal footprint,
   ignoring the tank's vertical body. A tank under a canopy could destroy blocks
   several metres above it.
2. The circular reach approximation could touch blocks outside the tank's
   rotated hull.
3. Missiles had no structure collision and flew through trees/buildings.
4. Ramming called the generic damage path, which could splash-destroy adjacent
   blocks and spawn spark/explosion-style feedback instead of physically
   knocking pieces loose.

## Fixes

- Ramming now:
  - broad-phases with the tank's circumscribed hull radius;
  - checks each block in the tank's rotated hull-local X/Z footprint;
  - ignores every layer at or above the hull top;
  - removes only contacted blocks, converts them to a falling chunk, and lets
    the integrity pass detach unsupported sections above.
- No splash damage or block-destruction explosion path is used for ram contact.
- Missiles raycast against every structure grid and detonate at the first hit.

## Verification

- Under-canopy no-contact test: tree remains at 1894 cells.
- Ramming test: contacted tree becomes falling chunks and eventually clears.
- Missile test: missile impacts a tree and reduces its cells.
- Browser: under-canopy drive changed 1894 → 1894; ram produced chunks and
  cleared tree; missile impacted environment. Zero console errors.
- Live deployment `2d81aee` served `index-B7csvy9e.js` with 13 pines and zero
  console errors.
