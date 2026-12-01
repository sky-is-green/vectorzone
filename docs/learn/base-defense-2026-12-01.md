# T-shaped TDM bases, drones, repair, and staged capture — 2026-12-01

## T base layout

Each base is a T-shaped compound at the map end.

- **Stem**: two capture stages along the middle (`z = 0`) at x `±140` (stage 1,
  2 turrets) and `±160` (stage 2, 4 turrets + 2 drones).
- **Crossbar**: the back of the T at x `±190`. The **final capture zone** is at
  `(±190, -18)` with 4 turrets + 4 drones. The **spawn pad** is at
  `(±190, +20)`, at the opposite end of the crossbar. The repair pad is at
  `(±190, +27)`, beside the spawn.
- The crossbar connects to the stem through a wide front opening. The spawn and
  final capture are on opposite ends of the crossbar.
- The base is built from large 12 m × 0.9 m × 3.6 m wall pieces, **three cells
  thick** and twelve layers high, so they tower over a tank and block sightlines.
  They are solid to tanks and cannot be rammed through. Shells can still destroy
  wall blocks, opening holes and eventually passages.
- Wall collision treats the tank as a bounding circle against each surviving
  block, resolves the deepest overlap first, and iterates. Glancing hits slide
  along a wall; head-on hits stop without jitter, penetration, or ejection.
- Guards are procedurally placed around each stage. Stages 2/3 are dormant until
  the preceding stage is captured.
- Interior buildings are procedurally scattered through the stem and crossbar,
  avoiding capture circles, the spawn/repair area, and guards.

## Capture

- Stage 1 → stage 2 → final, in order.
- One attacker advances slowly; multiple attackers scale the rate. Defenders on
  the point contest and decay progress.
- Captured stages stay captured. The final stage capture wins the match
  immediately; otherwise the 10-minute team score decides.
- HUD shows `BASE UNDER ATTACK` / `ENEMY BASE`, `STAGE n/3`, and progress.

## Repair and drones

- The repair pad performs 4 operations per 0.5 s. It first heals surviving
  damaged blocks, then rebuilds destroyed cells from the tank's undamaged
  blueprint at full HP. A tank with blown-off treads, gun, or hull therefore
  reaches 100% in all four subsystem bars, not just CORE.
- Stage drones stay hidden until attackers reach their active stage, then launch,
  orbit/reposition, and fire. They have 3 HP and can be shot down; player drone
  kills award team score and kill streak.

## Performance work

- Extra pine count reduced from 40 to 28 (46 total on FOREST), still dense.
- Structure bodies beyond 200 m are culled; distant tank bodies beyond 220 m are
  culled.
- T walls use large 12 m merged structures instead of many short segments; only
  exterior faces are emitted, so extra wall height adds few triangles.
- Result: the base-spawn probe dropped from ~391 to **164 draw calls** at
  ~140 FPS; at 12 layers it stays around **115–170 draw calls** and 140–165 FPS.

## Verification

- Sim tests: 10 turrets per base, 6 drones per base, staged dormancy, drone
  launch/reposition/fire, repair of damaged and destroyed blocks, staged
  capture, final capture, solid-wall tank
  blocking, wall sliding without ejection, shell destruction, dense-forest
  determinism, and base-generation determinism.
- Browser: T base with 44 large 3.6 m walls, 20 turrets, 12 drones, 46 pines,
  115–170 draw calls, zero console errors. Head-on impact stops cleanly; a
  glancing approach slides along the wall.
- Full gate: 263 tests; 172.6 KB gzipped.
- Live deployment `d1b6622` served `index-DMH2y0-R.js`: a destroyed tread and
  turret block both reappeared at blueprint HP after 2.5 s on the repair pad.
  Zero console errors.
- Earlier deployment `c3829c4` served `index-p4dissu5.js`: 12-layer (3.6 m)
  walls, 3 stages, 20 turrets, 12 drones, 46 pines, 117 draw calls, 165 FPS.
  Head-on impact stopped at the wall face with a 0.26 m maximum single-tick
  correction; a glancing approach slid along the wall.
