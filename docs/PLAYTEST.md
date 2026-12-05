# VECTORZONE — Human Play-Test Protocol

*Feel is a gate, and only humans can pass it.*

> **Human acceptance: 2026-12-05.** The original v1.0.0 pass was
> 2026-12-01. On 2026-12-05 the player accepted the M6 soundscape, the
> post-2026-12-01 regression pass, and a mobile multiplayer session over VPN.
> See `docs/learn/playtest-2026-12-05.md`.

## Audio (M6) — accepted 2026-12-05

- [x] First click on the menu produces a quiet blip, not silence or a loud pop.
- [x] Engine pitch rises and falls with speed; treads go quiet when stopped.
- [x] Turret/gun servos track input without clicks or zipper noise.
- [x] Local cannon is punchy; remote cannon clearly tells left/right and range.
- [x] A shell passing within ~10 m gives a readable flyby whoosh.
- [x] Distant explosions are muffled and reverberant; nearby hits are sharp.
- [x] Wood, stone, and metal destruction sound distinct.
- [x] Tree canopy collapse has a weighty wood crack, not a tiny tick.
- [x] Missile approach rises in pitch and pans as it passes.
- [x] The bomber motor reads like a larger, lower-pitched missile.
- [x] A shell hitting a tank sounds destructive, not like a small ping.
- [x] Drone rotors are locatable by ear before the drone is visible.
- [x] Gate hum is audible near a base gate and stops when it drops.
- [x] Shield raise, shield/gate hits, and shield break are distinguishable.
- [x] Lobby join/leave/ready and the 3-2-1 countdown are present but quiet.
- [x] `vol` and `sfx` sliders work; zero is silent; settings survive reload.
- [x] Tab away suspends audio; returning resumes without a restart.
- [x] A 4v4 TDM fight with drones/missiles never clips or turns to mush.
- [x] Overall mix: weapons/warnings above engine, ambience below both.

## Why this exists

After M1 (2026-11-25), automated browser probes confirmed every control mechanic
(values, independence, clamps, draw calls, zero errors) — but a human found the
**turret controls "acted strangely"** in actual use. Scripted probes verify
*mechanics*; they cannot verify *feel*. This protocol closes that gap.

## When

After **M1, M3, M5, M7, M8**, and after any change to controls, camera, or combat
tuning. A milestone with an un-run play-test is not fully done (BUILD.md §3).

## Setup

- `npm run dev` → http://localhost:5173
- Controls: **WASD** hull · **←/→** turret yaw · **↑/↓** gun elevation · **space** fire · **E** deploy ability (Mine Layer available)
- ~10 minutes of free play per session, then the checklist below.
- Record results in `docs/learn/playtest-YYYY-MM-DD.md`: per item **pass / feel-issue / bug**, with quotes from the player. Feel issues get hypotheses, not guessed fixes.

## Checklist

### Controls & feel (from M1)
- [x] Turret aim direction and speed feel correct (←/→ slew, ↑/↓ elevation).
- [x] **Hull-turn coupling**: turret yaw is hull-*relative*, so turning the hull drags the aim. Does that feel wrong while driving + aiming? (Candidate fix: world-locked turret that compensates heading.)
- [x] Whole-turret pitch (the ring tilts with the barrel) — acceptable, or barrel-only pitch needed?
- [x] Simultaneous keys (W + A + ← + space): any dropped inputs (keyboard ghosting)?
- [x] Camera: height/offset behind the turret, motion comfort, view obstruction.
- [x] Tank weight: accel, top speed, turn rate feel right.

### Destruction feel (from M3)
- [x] Blow-through holes read clearly from both sides.
- [x] Debris/collapse feel satisfying, not noisy; rubble reads as cover.
- [x] Chain explosions legible.

### AI & radar feel (from M5)
- [x] AI feels like a fallible opponent, never an aimbot; misses look believable.
- [x] Under fire from two visible enemies, AI keeps one target, flees purposefully, and still shoots when aligned.
- [x] Cover use looks intentional: AI moves to protected hull positions, not merely next to arbitrary objects.
- [x] Moving targets are led imperfectly; sharp turns still throw off AI aim.
- [x] Missile radar arrows agree with their movement direction after hull turns.
- [x] Missiles remain visible at the horizon and do not vanish early on far-side approaches.
- [x] Bomber/supertank point defense reads as purposeful machine-gun bursts, not random tracers.
- [x] Distant AA tracers and skybursts add atmosphere without distracting from close combat.
- [x] Hazard telegraphs (rings, rumble) give enough warning in practice.
- [x] Radar readable at a glance; 30 m ring and blip decay understood without explanation.
- [x] Bomber pass: threat lane and information trap both legible.

### Multiplayer feel (from M7)
- [x] Own tank: no perceptible input lag; remote tanks interpolate smoothly with no rubber-banding.
- [x] Join flow (codes / QR) understandable without instructions; mobile + VPN session accepted 2026-12-05.
- [x] Host lobby, ready countdown, rehost, and mobile touch controls usable in a real networked match.

### Overall (M8)
- [x] A 10-minute session is fun; palette/HUD readable; audio levels comfortable.

## Feel items (all closed 2026-12-01, extended 2026-12-05)

| ID | Opened | Milestone | Observation | Hypotheses | Status |
|---|---|---|---|---|---|
| F1 | 2026-11-25 | M1 | Turret controls "acted strangely" in human use (mechanics probes all passed) | **Root cause found by user:** camera was an analytic approximation of the turret, not attached to the gun — look-direction diverged from the barrel axis under combined yaw+pitch, and the eye didn't swing with elevation. Secondary: default XYZ Euler order coupled turret yaw/pitch wrongly. **Fix:** rigid gun mount (camera = turret world transform ∘ fixed local offset) + turret rotation order `YXZ`. Verified: camera/barrel axis dot = 1 at rest, combined yaw+pitch, and after hull turns; eye swings with pitch. **Human re-confirm 2026-11-25: "much better, turret mechanics are complete."** | **CLOSED** |
| F2 | 2026-11-25 | M3 | Destruction feel unverified by human; tuning question: muzzle (1.2 m) overflies low cover (0.6–0.9 m) on flat shots — is aiming down at low structures intuitive? | Play-test: hole readability from both sides, debris/collapse satisfaction, chain legibility, low-cover aiming feel | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F3 | 2026-11-25 | M4 | Phosphor look (bloom glow, CRT scanlines/ghosting, palettes) verified numerically only — desktop window was hidden so no screenshots; needs human eyes | View each palette + wireframe + safe mode; confirm glow reads as phosphor, not smear; CRT comfortable | **CLOSED** — user: "looks good" |
| F4 | 2026-11-25 | M5 | 5e/5f visuals (status readout, killfeed, fence curtains, scan tower) verified by tests/numeric probes only — window hidden | View fence shimmer + drop, status squares under damage, and killfeed in play; confirm readability in all palettes | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F5 | 2026-11-26 | Polish | Four-AI FFA pressure, supertank cadence, airborne missile locks, deadly final-minute volcano, aircraft ease-of-hit, shake timing, and Line2 hierarchy need human feel confirmation | Play a full 10-minute match; confirm pressure is fun not overwhelming, missiles dodgeable, volcano deadly/fair, plane hittable, no distant shake | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F6 | 2026-11-26 | Regressions | Missile lifetime, turret/hull camera-basis inversion, LineGeometry connector artefacts, enemy blip colour, turret tracking, and the cosmetic radar sweep were user-reported and code-fixed; needs play confirmation | Verify A/ArrowLeft turn the rendered hull/gun screen-left, minimap also moves left, missiles hit, no odd block lines | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F7 | 2026-11-26 | AI behavior | Hysteresis/target stickiness, hull-first aim, rare turret shots, and 10s turret-loss self-destruct need human feel confirmation | Watch AI at range boundaries, confirm hull hits dominate, destroy a turret and verify countdown/charge/blast | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F9 | 2026-11-26 | AI loop | User reported wobble/stopping/no investigation; replaced with PATROL→INVESTIGATE→ENGAGE loop. Needs human confirmation | Watch no-info patrol, ping investigation behind cover, visual-only fire, target reset | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F10 | 2026-11-26 | Damage feedback | AI retaliation targeting and player radar damage-bearing need human confirmation | Get hit from a known direction; verify rim arrow and AI turns on attacker | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F11 | 2026-11-26 | AI decision model | Corrected private-target leakage, hidden-target switching, fake cover, unthrottled searches, and missing aim lead; automated checks pass but combat feel is unverified | Fight two AI at once; confirm stable closest-visible target, purposeful cover flee, no permanent fleeing, believable lead/misses | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F12 | 2026-11-27 | Missiles | Fixed radar heading/position mismatch, far-target expiry, 3-D miss window, and horizon invisibility; added weighted bomber/super targeting and point-defense bursts | Turn while tracking a missile; verify arrow direction, horizon readability, no early vanish, and spectacular bomber/super defense | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F13 | 2026-11-27 | Missile cruise + radar view | Radar follows turret/camera; missiles use cruise/attack. Defense timers are independent/self-healing with stand-off launches; point defense now uses three wide tracer corrections then a ballistic fourth shot | Look directly at scanner/targets while traversing turret; watch locked missiles cruise then dive; confirm plane/super volleys appear promptly and visible tracers walk onto missiles without muzzle flare | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F14 | 2026-11-27 | Ambient sky | Distant AA launches behind the 620 m mountains, flies upward ~1 s, and bursts with radial strokes/sparks only; stats show active AA count | Confirm launches appear behind the ridge, no horizontal explosion bar or circle remains, and `aa N` is nonzero in the live build | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F8 | 2026-11-26 | Spectator | Added persistent KILLED BY label, wreck-first death camera, stationary focus shift to a living killer, then spectator; bomber/missile/environment attribution is distinct | Die to bomber, missile, and tank; confirm label stays through deathcam, camera position does not jump to killer, then lower-center spectator controls work | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F15 | 2026-11-27 | Match end | Ambient AA previously continued after game over; updates now stop and active shells clear | Finish a match; confirm no new AA tracers/bursts appear after results | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F16 | 2026-11-27 | Lava markers | Incoming volcano ring disappeared at impact while the pool ring was too subtle; pool rings are now persistent flashing-red markers | Let volcanic bombs land; confirm the red marker remains and pulses for the full 40 s lava lifetime | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F17 | 2026-11-30 | Missile lock HUD | One-shot lock alert expired after 4.2 s; now a persistent flashing indicator remains while any live missile targets the player and clears immediately when the last is destroyed | Acquire one and multiple locks; confirm the warning never fades while locked and disappears on destruction | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F18 | 2026-11-30 | Tree collision | Fixed overhead canopy damage without contact, switched ramming to rotated-hull contact + falling chunks, and added missile/environment collision | Drive beneath a canopy without touching the trunk; ram a tree and watch pieces fall; fire missiles into trees/buildings and confirm detonation | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F19 | 2026-11-30 | HP bars | Status squares showed block counts and ignored partial HP; bars now use actual block HP. Consolidated to HULL/CORE/DRIVE/WEAPON with live effectiveness | Take direct and indirect damage; confirm HULL/CORE move immediately, DRIVE reflects tread/engine loss, and WEAPON reflects gun damage | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F20 | 2026-11-30 | Explosive rams | Ramming ammo cells previously removed them as inert chunks; contacted ammo now detonates and chains | Ram a red depot cell; confirm immediate blast and chain reaction | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F21 | 2026-11-30 | Menu/loadout | Pre-match menu, persisted loadout, FFA active / TDM locked, FOREST default map, collapsible top-right options, and persisted dev overlays are implemented; all four abilities are now playable | Confirm menu pauses match, loadout survives reload, TDM is clearly locked, map shows FOREST, options/dev toggle cleanly | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F22 | 2026-11-30 | Mine layer | Mines deploy behind the tank with E, arm after 1 s, ignore their owner, expire after 60 s, and detonate on enemy contact; light AI tanks also lay mines | Lay three mines, back over one without detonating, watch an AI cross one, and confirm the amber mine marker is visible and fair | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F23 | 2026-11-30 | Caltrops | Caltrops deploy behind the tank with E, create a visible amber zone for 30 s, slow any tank inside, and damage 5 random tread blocks for 2 HP every 0.5 s; supertank AI carries them | Deploy caltrops, drive through them and confirm the slow and lasting DRIVE loss, then watch a supertank use them; confirm the zone is visible and fair | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F24 | 2026-11-30 | Subsystem damage | Subsystem HP was cosmetic; DRIVE now drives speed/acceleration/turn, WEAPON drives turret slew/reload, and lava is the harsher multi-block version of caltrop damage | Damage treads to 50% and confirm speed roughly halves; damage guns and confirm slower slew/reload; compare lava vs caltrop damage on DRIVE | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F25 | 2026-11-30 | Scanner beacon | One-charge destructible beacon deploys behind the tank, reveals enemies within 45 m to its owner through cover every 2 s, and shows a cyan radar diamond/pulse; light AI tanks alternate mines and scanners | Deploy a scanner, hide an enemy behind cover inside the radius, confirm they appear on radar, then shoot the beacon and confirm it stops scanning | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F26 | 2026-11-30 | Shield emitter | One-charge temporary 6 m energy fence deploys behind the tank for 20 s, blocks shells and tanks, and drops when either emitter is destroyed; light AI tanks now cycle mines, scanners, and shields | Deploy a shield, confirm it blocks incoming shells and pushes the tank, destroy an emitter to drop it, and confirm it expires cleanly | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F27 | 2026-12-01 | TDM core | Added two-base team deathmatch: player + 3 green AI allies vs 4 red AI enemies, team-aware awareness/colors, team scores, base respawns, and 10-minute winner screen | Switch to TDM, confirm allies green/enemies red and bases visible, score a kill for GREEN, die and auto-respawn at the green base, then confirm the 10-minute result | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F28 | 2026-12-01 | Powerups | Kill streaks earn missile (3), supertank (5), and player-flown bomber (7) tokens in FFA and TDM; tokens persist through death until used. Bomber has C-selected chase/under-belly cameras and a live exact impact marker | Earn each reward, use 1/2/3, confirm the missile credits kills, supertank swaps and survives with a CORE bar, and the bomber cameras/steering/bomb marker feel right before returning to the tank | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F29 | 2026-12-01 | Base assault | T-shaped bases: zones 1/2 along the stem, final capture and spawn at opposite ends of the back crossbar; 2/4/4 staged turrets, 0/2/4 drones, repair pad, and large 3.6 m three-cell-thick walls that block tanks but can be shelled open | Attack through the T: confirm the tall walls block sightlines and cannot be driven through, glancing hits slide rather than jitter/eject, shells open holes, guards activate in order, drones launch/fire, repair works, and final capture wins | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F30 | 2026-12-01 | Forest performance | Dense pines/base walls caused a visible regression; pines reduced to 46 total, structures culled past 200 m, tank bodies past 220 m, and wall pieces enlarged. Duplicate structure ids were later found rebuilding a pine+pylon body every frame; ids are now unique, `__vz.perf` samples the pipeline, and large pines/walls rebuild in half-grid chunks | Compare base and open-field frame rate; confirm draw calls stay acceptable with chunking, trees still feel dense, and culling is not distracting | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F31 | 2026-12-01 | Traversal frame pacing | Full-base traversal measured 0.80 ms mean / 1.0 ms p95 / 2.0 ms p99 in automation after the id and raycast fixes; pines and 12 m walls now rebuild in half-grid chunks (0.5–1.1 ms instead of 1.0–2.3 ms), adding ~50–120 draw calls | Drive from the green spawn to the red base and back at speed; confirm the sustained slowdown is gone, and note whether chunking’s extra draw calls or the remaining damage hitches are visible | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F32 | 2026-12-01 | HUD layout | Radar enlarged to R 58 and the top band removed; capture rows start below it, transient alerts track below the capture stack, and the kill feed moved to the top right | In TDM trigger captures, alerts, kill feed, streak/powerups, and the ability readout; confirm nothing overlaps at 1080p and in a small window, and that the floating radar reads clearly | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F33 | 2026-12-01 | Radar zoom + damage direction | Minimap steps 200/140/90/50/30 m with mouse wheel or `[` / `]`; radar range label; the single incoming-damage bearing lasts 4 s and points at the last shooter, with a matching chevron 27 px from the crosshair; radar icons enlarged ~1.4× | Zoom fully in and out in TDM and confirm contact spacing/labels; take hits from several directions and confirm both the crosshair chevron and radar arrow point at the firing tank/turret and remain readable for their full duration | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F34 | 2026-12-01 | Radar colours | Enemy contacts/bases/missiles are red-only; the player turret tick, mines, caltrops, shield walls, and player missiles are green; missile ownership is passed to the HUD | In TDM and FFA, confirm no orange enemy blips, the gun tick reads as green, own deployables read as friendly, and enemy/player missiles are distinguishable at all zoom levels | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F35 | 2026-12-01 | Supertank feel | Supertank now runs 7.8 m/s with 4.3 m/s² acceleration, 3.0 rad/s hull turn, 2.8 rad/s turret slew, 0.45 s reload, and 0.5× incoming damage on a 603-point hull | Use the 5-kill token; confirm it visibly outruns and out-turns a light tank, fires roughly twice as fast, and absorbs several light-tank shots before subsystems fail. Judge whether the AI supertank is also fair | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F36 | 2026-12-01 | Repair pad | The pad now heals surviving blocks first, then rebuilds destroyed blocks from the tank blueprint at full HP, 4 operations per 0.5 s | Blow holes in hull, treads, and turret/gun, park on the pad, and confirm HULL/CORE/DRIVE/WEAPON all reach 100% and the missing blocks visibly return in reasonable time | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F37 | 2026-12-01 | Bomber visibility | Culling now follows the player bomber while airborne (structures 260 m, tanks 300 m) instead of the parked ground tank | Fly the bomber toward and past the enemy base and confirm walls, buildings, turrets, and enemy tanks stay rendered as the bomber outruns the parked tank; check both chase and under-belly cameras | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F38 | 2026-12-01 | Bomber throttle + timer | Player bomber airspeed is 42 m/s at W, 20 neutral, 6 at S, smoothly changed; `CONTROL Ns` counts down from 25 s and turns red below 5 s | Fly the bomber, hold S and confirm it visibly slows and the bomb lead shortens; hold W and confirm acceleration; watch the control timer reach zero and return to the tank | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F39 | 2026-12-01 | Base turrets | Turrets have a wide 5×3×5 base and long-barrel 5×2×9 gun; base turrets only fire within 50 m of themselves; mid and final stages use the same square of four turrets | Inspect the new turret silhouette up close and from the air; approach a base and confirm turrets do not open fire until roughly 50 m, then verify they track and shoot normally inside that range and the final four form a square | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F40 | 2026-12-01 | Base layout symmetry | Capture zones are placed first inside a clean modular T outline; both bases are exact mirrors with no random interior buildings, and wall corners meet flush | Compare green and red bases from above and on foot; confirm the final capture circle is fully inside, no stray buildings remain, no wall segments protrude messily at corners/T-junctions, and both layouts match | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F41 | 2026-12-01 | Drone targeting | Drones wait low behind their stage and rise when triggered; they acquire/fire only at visible targets within 25 m, matching turret visibility rules | Trigger a drone stage and approach from beyond 25 m: confirm no shots until inside 25 m, that walls block their line of fire, and that they still reposition/orbit normally | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F42 | 2026-12-01 | Shield emitter | Shield spawns 5.5 m in front, is 6 m × 2 m, absorbs 3 enemy shells, and lets its owner and owner shells pass through | Deploy the shield, drive through it, shoot through it, and take three enemy hits; confirm it drops on the third and has no emitter posts | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F43 | 2026-12-01 | Base gate | Each base stem entrance has a gate between two destructible generators; defenders pass, attackers are blocked, and the gate absorbs 300 shells | Approach an enemy base: confirm the gate blocks tanks and shells, defenders can pass, shooting a generator drops the gate immediately, and the gate's own huge shell budget is a slower alternative | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F44 | 2026-12-01 | Offline turret warning | Dormant turrets render in a darker team colour; when a stage opens they flash between normal/dark for 1.5 s before coming fully online | Look at a dormant base, capture the next stage, and confirm the guards flash a warning and do not fire until the flash ends; compare offline, warning, and active colours | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F45 | 2026-12-01 | Forest TDM cleanup + neutral mines | Forest TDM keeps only pines from map data; three neutral four-mine fields sit mid-map and trigger for either team | Confirm no random depots/scanners/shields/bunkers appear in TDM, then drive a green and a red tank into separate neutral mine clusters and verify both detonate | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F46 | 2026-12-01 | Shootable hazards + caltrop prop | Mines and caltrop fields detonate when shot; Forest TDM has three permanent neutral caltrop zones; caltrops render as 3-axis spike jacks instead of an orange circle | Shoot a neutral mine and a neutral caltrop field and confirm both blast/clear; drive both teams through the permanent caltrop zones; inspect the spike-jack prop up close and from the air | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F47 | 2026-12-01 | Self-destruct button | When DRIVE hits 0%, a flashing `SELF-DESTRUCT [B]` button appears bottom-centre; clicking it or pressing B arms the 10 s blast, and it stays visible until death | Destroy the drive (treads) and confirm the button appears only at 0% drive, flashes, responds to click and B, counts down, and disappears on death; verify it does not show at partial drive | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F48 | 2026-12-01 | Map pool + FFA hazard spread | FOREST/BATTLEGROUND only; both FFA maps use edge spawns with hazards kept 30 m clear. BATTLEGROUND FFA: 100 mines + 14 caltrop zones; FOREST FFA: 80 mines + 10 caltrop zones (slightly lighter for trees) | Play both FFA maps and TDM; confirm hazards span the arena without covering edge spawns, TDM stays central, and FOREST performance remains acceptable | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F50 | 2026-12-01 | Hazard separation | Neutral mine clusters and caltrop zones are now disjoint on every map/mode; caltrop zones also never overlap each other | Scan the FFA/TDM hazard fields and confirm no mine cluster sits inside or touching a caltrop zone, so each hazard covers distinct ground | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F51 | 2026-12-01 | Artillery bombard (final killstreak) | At 9 kills the player earns a once-per-match artillery call. `4` opens a fixed top-down arena view; the cursor places a reticle with four shell circles; click fires a staggered four-shell salvo (no lava) and the tactical view holds until the last impact. Esc forfeits it | Reach a 9-kill streak in FFA and TDM, confirm the top-down view is readable, cursor aiming feels precise across the whole arena, the four-shell spread is powerful but fair, the hull freeze/watch window feels tense rather than helpless, and no second player can call it | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F52 | 2026-12-01 | Player supertank point defense | The player's supertank reward now uses the same missile point defense as AI supers: three wide tracer corrections, then a guaranteed fourth-shot intercept inside the close-range acquisition window | Take the supertank reward, bait or lock a missile, and confirm the tracer burst and intercept read as clearly as the AI version and actually protect the player | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F49 | 2026-12-01 | Start-menu map selector | FOREST and BATTLEGROUND are selectable directly from the start menu, with the active map highlighted and saved before reloading | From the menu, switch maps without opening OPTIONS; confirm the highlight/footer update, the chosen map loads, and the selection persists | **CLOSED** — human end-to-end playthrough 2026-12-01; no issue reported |
| F53 | 2026-12-05 | M6 sound | Full procedural/spatial mix plus the bomber/tank-hit pass needed human ears | Listen on headphones across menu, driving, combat, objectives, and a busy TDM fight | **CLOSED** — player: “The audio is fine.” Accepted 2026-12-05 |
| F54 | 2026-12-05 | Post-12-01 regression pass | Render interpolation, culling/edge smoothing, tree chunks, director flight, chase camera, and dynamic reticle landed after the last human pass | Drive, aim, destroy trees, use the director camera, and switch first/third person | **CLOSED** — player confirmed the regression pass was fixed; no issue reported |
| F55 | 2026-12-05 | M7 multiplayer | Real-device networked play was only smoke-tested on one machine before | Join a multiplayer game from a mobile device over a VPN; use the lobby and play | **CLOSED** — player completed a mobile + VPN multiplayer session; no issue reported |

## Rule

Feel issues are logged with hypotheses and resolved **after human confirmation**.
The implementing agent does not "fix" feel by guesswork, and does not mark a
feel gate passed on automated evidence alone.