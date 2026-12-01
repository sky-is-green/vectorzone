# TDM base defense, repair, and capture — 2026-12-01

## Layout

- Each team base is at an end of the map (`x = ±160`).
- The **capture circle** is the existing base ring: radius 10 at the base centre.
- The **spawn pad** is outside the capture circle, behind the outer wall
  (`x = ±187`), so respawns never start on the point.
- A **repair pad** sits between the spawn pad and the outer wall (radius 4.5).
- A U-shaped wall protects the back and sides, with a 6 m spawn gap and open
  front. Walls are destructible block structures (`wall` / `wallZ`).
- Two stationary, destructible turret tanks guard the front corners of each
  base. Turret kills count as normal tank kills; the turrets do not respawn.

## Repair

- Every 0.5 s, each friendly tank standing on its repair pad repairs up to four
  existing damaged blocks by 1 HP.
- Destroyed blocks are not rebuilt; surviving armour, treads, engine, and gun
  blocks recover. The HUD shows `REPAIR AREA` while inside.
- Repairing invalidates the subsystem effectiveness cache immediately.

## Capture

- The circular base area is the capture point.
- Enemies inside advance capture; the defending team inside contests and slowly
  decays progress.
- One attacker takes roughly 30 s. Multiple attackers scale the rate
  (`1 + 0.7 × (attackers − 1)`), so a full team is much faster.
- Reaching 100% captures the base and ends the match immediately with the
  attacking team as winner. The normal 10-minute score win still applies if no
  base is captured.
- The HUD shows `BASE UNDER ATTACK`, `ENEMY BASE`, and contested states with a
  progress bar.
- The player's ground tank is ignored while piloting a bomber.

## Spawns

- Player and AI respawn at the team spawn pad outside the capture circle.
- The initial player spawn is the green spawn pad, facing the enemy base.
- The director's 3/4 AI team counts exclude stationary turrets.

## Verification

- Sim tests: wall/turret presence, repair healing, one-vs-many capture rate,
  defender contest/decay, capture completion and winner, turret fire, and
  spawn separation.
- Browser: walls, turrets, repair ring, `BASE UNDER ATTACK 45%` capture bar,
  spawn 27 m from the capture circle, zero console errors.
- Full gate: 252 tests; 167.8 KB gzipped.
- Live deployment `807c45c` served `index-zLO1a2_a.js`: 42 walls, 4 stationary
  turrets, spawn 27 m from the capture ring and 6 m from the repair pad. Zero
  console errors.
