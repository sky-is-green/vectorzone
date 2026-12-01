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
- The base is built from large 12 m × 0.9 m × 1.2 m wall pieces, **three cells
  thick** and four layers high. They are solid to tanks, so tanks are pushed out
  and cannot ram through them. Shells can still destroy wall blocks, opening
  holes and eventually passages.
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

- The repair pad restores existing damaged blocks at 4 blocks per 0.5 s.
- Stage drones stay hidden until attackers reach their active stage, then launch,
  orbit/reposition, and fire. They have 3 HP and can be shot down; player drone
  kills award team score and kill streak.

## Performance work

- Extra pine count reduced from 40 to 28 (46 total on FOREST), still dense.
- Structure bodies beyond 200 m are culled; distant tank bodies beyond 220 m are
  culled.
- T walls use large 12 m merged structures instead of many short segments.
- Result: the base-spawn probe dropped from ~391 to **164 draw calls** at
  ~140 FPS in the desktop browser probe.

## Verification

- Sim tests: 10 turrets per base, 6 drones per base, staged dormancy, drone
  launch/reposition/fire, repair, staged capture, final capture, solid-wall tank
  blocking + shell destruction, dense-forest determinism, and base-generation
  determinism.
- Browser: T base with 44 large walls, 20 turrets, 12 drones, 46 pines, 164 draw
  calls, zero console errors.
- Full gate: 257 tests; 170.3 KB gzipped.
