# T-shaped TDM bases, drones, repair, and staged capture — 2026-12-01

## T base layout

Each base is a T-shaped compound at the map end.

- Capture zones are placed first, inside the wall outline:
  - **Stem**: x `±140` (stage 1, 2 turrets) and `±160` (stage 2, 4 turrets + 2
    drones), both `z = 0`, radius 8.
  - **Crossbar**: the back of the T runs from x `±172` to `±196` with
    `|z| ≤ 36`. The **final capture zone** is at `(±184, -18)`, radius 8, fully
    inside the back wall. The **spawn pad** is at `(±186, +20)` and the repair
    pad at `(±186, +28)`, at the opposite end of the crossbar.
- The clean T outline uses 12 m × 0.9 m × 3.6 m modules laid **flush**, 22
  modules per base: six on the back, four on each crossbar end/front pair, and
  four on each stem side. Every corner and T-junction meets without random
  overlap.
- Walls are **three cells thick** and twelve layers high, solid to tanks and
  shell-destructible. Wall collision treats the tank as a bounding circle
  against each surviving block, resolves the deepest overlap first, and
  iterates. Glancing hits slide; head-on hits stop without jitter or ejection.
- Guards use fixed mirrored patterns around each capture circle: 2 / 4 / 4.
  The mid and final stages each use the same square of four turrets at
  `(±7, ±7)` around the capture point. Base turrets fire only within **50 m**
  of themselves.
- Offline guards render in a **darker team colour**. When their stage opens
  they flash between the normal and dark colour for 90 ticks (1.5 s) and cannot
  rotate or fire during that warning window.
- Turrets now have a wide 5×3×5 emplacement and a 5×2×9 gun with a long forward
  barrel.
- Each stem entrance has an energy **gate** spanning `±12` m between two
  destructible pylon generators. The defending team passes and shoots through;
  attackers are blocked. The gate absorbs up to **300 shells**, but destroying
  either generator drops it immediately.
- There are **no random interior buildings** in either base; the fixed turrets
  are the only interior objects.
- Drones wait at low altitude behind each drone-bearing stage and rise from the
  ground when activated. They only acquire/fire at visible targets within
  **25 m**, matching the turrets' visibility rule.
- Forest TDM keeps **only pines** from the map data: no random walls, depots,
  scanners, bunkers, towers, or map energy fences. Fixed base structures and
  gates are added separately.
- Three neutral four-mine fields sit in the middle at `(-30, 0)`, `(30, 0)`, and
  `(0, 58)`. They have `owner = -1`, trigger for either team, and credit no
  killer. Mines detonate when shot.
- Three permanent neutral caltrop zones sit at `(-52, 30)`, `(52, 30)`, and
  `(0, -46)`; they affect both teams and also detonate when shot.
- Both bases are exact mirrors; a sim test compares every base wall, turret,
  generator, and drone by mirrored coordinates.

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
  launch/reposition/fire, 25 m drone targeting, 50 m turret range, repair of
  damaged and destroyed blocks, staged capture, final capture, solid-wall tank
  blocking, wall sliding without ejection, shell destruction, gate enemy pass/
  generator destruction, exact base mirroring, dense-forest determinism, and
  base-generation determinism.
- Browser: T base with 44 large 3.6 m walls, 20 turrets, 12 drones, 46 pines,
  115–170 draw calls, zero console errors. Head-on impact stops cleanly; a
  glancing approach slides along the wall.
- Full gate: 273 tests; 173.5 KB gzipped.
- Live deployment `4a84285` served `index-DgpogmBt.js`: 12 neutral mines and 3
  permanent neutral caltrop zones at start; a shot mine was removed, confirming
  shoot-detonation. Zero console errors.
- Earlier deployment `235801f` served `index-D-65vF80.js`: Forest TDM map data
  contained only pines, fences were both gates, and 12 neutral mines were
  present mid-map.
- Earlier deployment `2c612d1` served `index-oKcuBBjt.js`: 16 dormant guards
  initially dark; opening stage 2 set the next guard to `dormant=false` with
  `warmupUntil` 84 ticks ahead.

- Earlier deployment `8f499d8` served `index-B2docWW_.js`: 20 turrets, mirrored
  base structures (29 per side excluding map pines), mirrored turret stages,
  final capture at `(-184, -18, r8)`.
- Earlier deployment `d1b6622` served `index-DMH2y0-R.js`: a destroyed tread
  and turret block both reappeared at blueprint HP after 2.5 s on the repair
  pad.
- Earlier deployment `c3829c4` served `index-p4dissu5.js`: 12-layer (3.6 m)
  walls, 3 stages, 20 turrets, 12 drones, 46 pines, 117 draw calls, 165 FPS.
  Head-on impact stopped at the wall face with a 0.26 m maximum single-tick
  correction; a glancing approach slid along the wall.
