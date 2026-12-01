# TDM base assault, repair, drones, and capture — 2026-12-01

## Expanded bases

Each team base is now a deep three-stage assault at the map end:

| Stage | Centre | Guards | Drones |
|---|---|---|---|
| 1 front | ±140 | 2 turrets | 0 |
| 2 mid | ±160 | 4 turrets | 2 |
| 3 final | ±180 | 4 turrets | 4 |

- Spawn pads are behind the final stage at ±195, away from every capture
  circle.
- Repair pads sit at ±190 between the spawn and the outer wall.
- Bases are surrounded by long destructible walls with an open front and a
  spawn gap.
- Interior small buildings are procedurally scattered outside the stage
  circles, the central spawn corridor, and the guards.
- Guard turrets are placed procedurally around their stage. Stages 2/3 stay
  dormant until the preceding stage is captured.
- Stage drones stay hidden/dormant until attackers enter their active stage,
  then launch, orbit/reposition, and fire at enemies. Drones are destructible
  and player drone kills count toward team score and kill streaks.
- The FOREST map gets an additional deterministic dense pine field outside the
  bases and spawn area.

## Capture

- Stages are captured in order. Only the current stage accepts progress.
- One attacker takes about 30 s. Additional attackers scale the rate
  (`1 + 0.7 × (attackers − 1)`), so a full team is much faster.
- Defenders inside the current stage contest it and decay progress.
- Captured stages stay captured; the attack moves to the next stage.
- Capturing the final stage wins the match immediately. The normal 10-minute
  score win still applies if no final capture happens.
- HUD shows `BASE UNDER ATTACK` / `ENEMY BASE`, the current stage (`STAGE n/3`),
  and the progress bar.

## Repair

- Friendly tanks on their repair pad repair up to four existing damaged blocks
  per 0.5 s. Destroyed blocks are not rebuilt.
- The HUD shows `REPAIR AREA` while a tank is on its pad.
- The subsystem effectiveness cache is invalidated as blocks recover.

## Drone behaviour

- Dormant until the owning base's current stage reaches the drone's stage and
  an attacker enters that stage's area.
- Once launched, drones orbit their target or stage, reposition continuously,
  and fire projectiles that damage blocks.
- Shells shoot drones down; each drone has 3 HP. Drone kills award team score
  and player streak/credits.

## Verification

- Sim tests: staged walls/turrets (10 per base), repair, 1-vs-many capture,
  contest/decay, final capture win, guard firing, drone launch/reposition/fire,
  dormant deeper drones, dense-forest determinism, and TDM base-generation
  determinism.
- Browser: 20 turrets, 12 drones, 61 walls, three rings, spawn 55 m from the
  front capture, drones visibly repositioning, capture HUD, zero console errors.
- Renderer: ~391 draw calls at 163 FPS in the current desktop probe.
- Full gate: 256 tests; 169.8 KB gzipped.
- Live deployment `ca15d2a` served `index-pfKNgD4c.js`: 3 stages, 20 turrets,
  12 drones, 61 walls, 58 pines, spawn 55 m from the front capture. Zero console
  errors.
