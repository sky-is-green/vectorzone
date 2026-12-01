# Frame pipeline measurement and the enemy-base slowdown — 2026-12-01

## Symptom

Driving from the starting base to the enemy base slowed down significantly,
while the starting base stayed smooth. The game is a single WebGL/three.js main
thread, so “one core” was expected; the question was what that core was doing.

## Instrumentation

The client now keeps a 4000-frame ring (`window.__vz.perf`) with one sample per
frame:

| Field | Meaning |
|---|---|
| `total` | full frame callback |
| `sim` | summed `stepWorld` time |
| `sync` | scene sync, effects, structure/drone/mine updates, camera |
| `render` | post/composer submit |
| `trace` | line-of-fire `traceShot` |
| `hud` | HUD construction + canvas draw |
| `calls`, `tris` | renderer draw calls and triangles |
| `structs`, `visibleStructs` | structures in the world / inside the 200 m cull |
| `tanks`, `shells`, `drones` | active counts |
| `x`, `z`, `tick` | player position and sim tick |

`window.__vz.rebuildLog` records the last 300 geometry rebuilds with a label,
grid size, and rebuild duration. `window.__vz.perf.reset()` clears the ring.

## Root cause: duplicate structure ids

The dense forest added pines with `w.nextId++`, but `nextId` started at 1 while
the map's fixed placements already owned ids **100–125**. That produced **15
duplicate id pairs**, for example:

- `id 100`: classic wall at `(-20, -35)` + dense pine at `(31.4, -144)`
- `id 125`: classic pine at `(-140, 120)` + base pylon at `(189.9, 20.4)`

The client keys structure bodies by id (`structureBodies: Map<number, Body>`).
Both structures therefore fed the same body every frame. Their `grid.rev`
values differed, so `refreshBody` rebuilt the body on every frame, alternating
between a 17×40×17 pine and a 1×4×1 pylon.

Measured at the enemy base before the fix:

- `sync` **7.8–10.4 ms per frame**
- frame mean **9.2–11.9 ms** (about 90 FPS)
- **1,014 geometry rebuilds in 6 s**
- CPU profile: `buildEntityGeometry` self time **4.73 s of 6.1 s (77%)**
- once the pylon's rev changed, `pine#125` and `pylon#125` alternated rebuilds
  forever

This was also a correctness bug: the duplicate body had one structure's
position and the other structure's geometry.

### Fix

- Runtime ids now start at `100 + def.placements.length`, above every fixed map
  id, so dense pines, base structures, turrets, walls, and drones never collide.
- `Body` also stores its grid identity; `refreshBody` only skips when both the
  grid and its rev match. This guards against future id collisions.
- A sim test asserts every structure id is unique in both FFA and TDM with the
  dense forest.

After the id fix, `sync` dropped to **0.04–0.2 ms** at every position.

## Secondary hotspot: raycasts

With geometry thrash gone, the profile showed `raycastGrid` as the main active
cost (multiple entries totaling ~1.3 s of 10 s, and a few ~31 ms sim frames).

`hasLos` and `traceShot` raycast **every structure** in the world. The DDA:

- ran its 1024-iteration loop even when the ray missed the grid entirely
- collected every hit when callers only needed the first blocking cell

### Fix

- A slab/AABB test rejects non-intersecting grids before stepping.
- The DDA stops at the grid's exit point instead of the global max range.
- `firstOnly` returns on the first occupied cell; LOS, aim trace, and missile
  structure hits use it.
- Edge dedup in `buildEntityGeometry` now packs integer grid corners instead of
  `toFixed(4)` strings.
- `detachDisconnected` uses an integer `Uint8Array` flood fill instead of a
  `Set<string>` of `"x,y,z"` keys.

The sim test suite itself dropped from **3.9 s to 1.2 s**.

## Final traversal profile

Continuous probe from the green spawn to the red base (`x = -190 → +190`,
`z = 0`), 2,962 frames:

| Metric | Result |
|---|---|
| Mean total | **0.80 ms** |
| p95 / p99 | **1.0 / 2.0 ms** |
| Worst frame | 39.7 ms |
| Frames over 8 ms | **3 / 2,962 (0.1%)** |
| Sim average by bucket | 0.04–0.24 ms |
| Sync average by bucket | 0.04–0.12 ms |
| Render submit | 0.45–0.60 ms |
| Trace | 0.04–0.09 ms |
| HUD | 0.09–0.13 ms |
| Draw calls | 140–228 |
| Triangles | 0.78–1.67 M |

A stationary 30 s combat probe at the midpoint produced **zero frames over
8 ms**, mean **0.79 ms**, p99 **1.4 ms**.

Remaining hitches are isolated (three in the 18 s traversal, 22–40 ms), not a
sustained slowdown. They line up with heavy forest/base damage during combat.

## Chunked structure geometry (follow-up)

Large structures — anything whose longest axis is at least 24 cells, which means
the pines and the 12 m base walls — are now split in half along that axis. Each
half is its own mesh + fat-line body with an occupancy signature. On a grid rev
change the client hashes each half's occupied cells and rebuilds **only the half
that changed**. Empty halves are hidden and stop drawing.

Measured rebuild time:

| Structure | Full rebuild | Chunked rebuild |
|---|---|---|
| Pine (17×40×17) | 2.2 ms | **0.7–0.9 ms** |
| Base wall Z (3×12×40) | 2.3 ms | **0.5–1.1 ms** |
| Base wall X (40×12×3) | 1.0 ms | **0.5 ms** |

Cost at fixed positions (chunked build, CPU callback only — the browser window
lost focus during this run, so rAF FPS was throttled and is not comparable):

| Position | Draw calls | Triangles | Frame callback |
|---|---|---|---|
| Green spawn | 190 | 0.73 M | 1.00 ms |
| Midfield | 383 | 1.76 M | 1.53 ms |
| Red base | 210 | 1.01 M | 1.52 ms |

That is roughly **+50 draw calls at a base and +120 at midfield**, with about
+1% triangles from seam edges. The trade is deliberate: half-cost rebuilds and
no full-grid hitch when a wall or pine is hit, at the cost of more small draw
calls. Human F31 should confirm the draw-call increase does not hurt feel.

## Verification

- 275 tests; 174.0 KB gzipped.
- No duplicate structure ids in FFA or TDM with dense forest.
- Browser traversal and stationary probes above; zero console errors.
- Browser chunk probe: a pine hit rebuilt one 17×20×17 half in 0.7–0.9 ms;
  wall halves rebuilt in 0.5–1.1 ms.
- Live deployment `a3c1b74` served `index-vJrlMCfM.js`: 107 structures, **0
  duplicate ids**, **191 / 384 / 204 draw calls** at green spawn, midfield, and
  red base, with a 0.9 ms pine-half rebuild. Zero console errors.
- FPS in this final automated run was not meaningful: the browser window lost
  focus (`document.hasFocus() === false`) and rAF was throttled to ~30 Hz.
  Callback timings and draw-call/rebuild metrics above are unaffected.
- Pre-chunking deployment `83b2a0c` served `index-DTXJ33xa.js`: 0.73 ms mean /
  142 calls at spawn, 1.09 ms / 262 calls at midfield, 1.11 ms / 159 calls at
  the red base.
- Desktop GPU for these numbers: AMD Radeon RX 7900 XT via ANGLE/radeonsi,
  1000×700–1936×1217 canvas, 165 Hz vsync.
