# VECTORZONE — The Living Arena

*Environment design: visibly active world, reactive matter, zero assets.*
*Companion to `PLAN.md` §6. Everything here obeys the same rules: blocks, lines, events, host-authoritative sim.*

---

## 1. Design goals

1. **The arena is a combatant.** It erupts, collapses, chain-explodes, and denies ground. Players route around the world's moods, not just around each other.
2. **Visible life everywhere.** Even when nothing is being shot, something is always moving: smoke, blinking beacons, rotating dishes, shimmering fences, drifting dust.
3. **Everything reactive is made of the same stuff.** Structures use the exact block-grid system as tanks (PLAN §5). One damage model, one structural-integrity rule, one debris system.
4. **Every hazard telegraphs.** No damage without ≥1.5 s of warning (ground ring + audio cue). The world is dangerous but never unfair.
5. **Zero assets.** All spectacle is line particles, animated line geometry, and shader time — nothing loaded, nothing textured.

---

## 2. The three layers

| Layer | Contents | Interactive? |
|---|---|---|
| **Horizon** (spectacle) | mountain ring, crescent moon, volcano, meteors, ion storms | Mostly visual; volcano & meteors occasionally reach into the arena |
| **Arena** (matter) | ground grid, solids, structures, props, fences, rubble, scorch marks | Fully reactive — this is the gameplay layer |
| **Ambient** (dust) | drifting line motes, impact sparks, ash, smoke wisps | Pure particles, pooled |

The horizon sits far outside the play bounds. Mountain silhouettes use one black occluding wall mesh plus a glowing ridge line, so distant emitters truly sit behind the terrain; the rest is cheap line work with fog disabled where needed.

---

## 3. The horizon: visibly active

### 3.1 Volcano — the centerpiece (state machine)

**Timing (user direction 2026-11-25): matches last 10 minutes; the volcano is
dormant for the whole match except the FINAL TWO MINUTES**, then cycles
rumble → erupt → cooldown until the clock runs out. The climax rearranges the
arena while players fight for the finish.

A seeded cycle, identical on every client because it lives in the sim:

```
DORMANT ──► RUMBLE ──► ERUPT ──► COOLDOWN ──► DORMANT
 60–120s     8–12s      6–10s      ~20s
```

- **DORMANT**: thin smoke wisps (rising line particles), occasional ember flicker at the crater. The mountain glows faintly at its peak.
- **RUMBLE** (telegraph): low synthesized rumble, micro screen-shake, crater glow brightens to orange, smoke thickens. Players *know* it's coming.
- **ERUPT**: a dense, wide steam/ash plume with embers and a hot crater. **10–16
  real sim projectiles** arc across the arena during a 10 s sustained eruption:
  - Each target gets a **fading-in ground ring ~2 s before impact** (the universal hazard telegraph).
  - Impact: **7 m blast radius / 6 damage**, then a **6–8 m lava pool lasting
    40 s** (3 damage to up to 8 random hull/tread/engine blocks every 0.5 s) with one bright ring and translucent fill at the exact 7 m impact radius; 35% of impacts also deposit fresh rock cover.
    The battlefield literally rearranges itself and stays deadly.
- **COOLDOWN**: fading glow, drifting ash across the arena, embers dying out.

**Palette rule:** the world is green; **orange/red is reserved for hazards** (lava, explosions, warning rings). Instant readability, and it echoes the original's red HUD band.

### 3.2 Mountain ring & moon

- Procedural line-strip mountains, static silhouette, subtle parallax as you drive.
- Crescent moon, faithful to 1980, over a static procedural star field. No satellite: a single moving dot did not read clearly at normal camera angles.

### 3.3 Environmental hazard profile (seeded per match)

- **One dominant hazard rolls from the match seed** on FOREST and BATTLEGROUND: **volcano** or **ion storm**. MAZE stays calm.
- **Ion storm**: aurora bands, horizon flicker, 30-second radar/AI blackout, HUD static and a persistent flashing banner, no reticle, scrambled minimap, and halved drive/turret response. It rolls at 20% on each 45-second check and adds 20% per failure; after firing it resets and waits ~1 minute. Missiles and bombers in flight crash immediately, and airborne rewards cannot launch.
- **Meteor shower** (secondary): a 12-projectile wave sweeps diagonally across the arena in ~8 seconds. Each angled meteorite has its own ground ring, small blast, short-lived lava splash, and occasional rock-cover deposit.
- Volcano keeps its final-two-minute eruption cycle on volcano maps. The two major hazards never share a match.

### 3.4 Ambient distant AA fire

- Purely visual client-side volleys of 2–3 tracers launch from ground level
  behind the 620 m mountain ring every 0.7–1.8 s, fly upward for about one
  second, then produce distant skybursts throughout the match.
- New volleys are biased into the player's current view; steep trajectories
  explode above the ridge rather than in front of the mountains.
- Longer tracer streaks and short radial flash strokes keep the action readable
  from the normal ground camera. Skybursts intentionally have no circular ring
  or horizontal flash bar.
- They never damage tanks, create radar contacts, or shake the camera, and use
  the existing particle pool only—no extra meshes, materials, or sim state.
- AA stops launching as soon as the match enters `over`; already-rendered
  particles fade out normally.

---

## 4. Arena objects: the taxonomy

| Class | Examples | Behavior |
|---|---|---|
| **Battlefield trees** (destructible) | pines | Thick trunk, tall layered canopy; provide sight/cover but shred under fire or ramming. |
| **Destructible structures** | walls, bunkers, buildings, towers | Tank-style block grids. Chip, tunnel, collapse. |
| **Explosive sites** | fuel depots, ammo dumps | Clusters of `ammo` blocks → chain reactions. |
| **Reactive props** | scan towers, radar dishes, beacons | Idle animation + a gameplay effect when destroyed. |
| **Energy fences** | pylons + glowing line curtain | Blocks shells and tanks until a pylon dies. |
| **Rubble & scorch** | settled debris, impact rings | The battlefield remembers the fight. |

### 4.1 Destructible structures

Same block grid, same types where sensible (`hull`, `ammo`, `core`-like anchor cells), same penetration/blow-through, same flood-fill structural integrity:

- **Walls / barricades** (1–2 blocks tall): chip away to open firing lanes. Sustained fire erodes cover in real time.
- **Ramming (user direction 2026-11-30)**: destructible structures do NOT stop a
  tank. Only blocks inside the tank's rotated footprint at body height are
  knocked loose; they become **falling chunks** rather than exploding. Any
  unsupported canopy/upper section then detaches through normal structural
  integrity. Overhead brush is not damaged without contact, and momentum costs
  15% per contact tick. This applies to all structures, including trees.
- **Bunkers & buildings**: hollow interiors — blow through a wall and see the room inside; fight through rooms.
- **Towers**: tall, top-heavy. Lose base blocks → **floor-by-floor collapse**. Falling chunks deal **crush damage** to anything beneath (telegraphed by a ground ring under the falling mass). A tower falling on a tank is a kill credit to whoever shot the base.
- **Tank turrets**: losing the gun or the top-deck ring under the basket physically drops the turret as a tumbling chunk and arms the 10 s self-destruct; the killer is credited.
- **Explosive sites**: one `ammo` cell detonating damages neighbors, which detonate… **chain reactions** are the showcase moment. Ramming or shooting an ammo cell detonates it; depot placement becomes a map-design lever: risky cover near a depot is cover that can delete you.

### 4.2 Reactive props (destruction with consequences)

- **Scan tower**: a large **blue** vertical radar dish on a pedestal, built from reinforced scanner blocks (hp 6 / penetration cost 5). It pings enemies onto the team radar every 10 s while its upper dish survives.
- **Radar dish severed**: losing the upper plate/feed cuts the dish offline even if the pedestal remains. Its blue lines fade like an inactive turret, scan pings stop, and the last block falling registers a **local AI gunnery outage** for 15 s within 80 m.
- **Deployed scanner**: the player-built radar is the same dish shape at 5×5, so the map tower and the ability read as one family.
- **Explosive depots**: rendered **red** so their chain-reaction role is visible before the first shot.

### 4.3 Energy fences

Two pylons with a shimmering line curtain between them (vertex-wiggle in the shader — a second tiny GLSL moment after the CRT pass). Blocks movement and shells. Destroy **either pylon** and that segment dies with a satisfying discharge burst. Fences let maps have "doors" that open by shooting — routing decisions under fire.

### 4.4 Rubble & scorch — the persistent battlefield

- Detached clusters above a size threshold **settle as rubble**: low, destructible cover cells merged into one arena-wide geometry. The map you finish is not the map you started.
- Rubble is capped (e.g. 400 cells/arena); oldest rubble crumbles to dust when the cap is hit. Small debris stays pure particles.
- Impacts leave **scorch rings** — fading line decals on the ground, pooled (~30), ~20 s fade. No textures, no terrain deformation: the ground stays a flat plane, faithful and cheap.

---

## 5. The ambient event system

One sim system schedules everything:

- **Seeded RNG** → identical events on host and all clients; no net traffic beyond normal snapshots.
- **Phase machine** per event: `idle → telegraph → active → cooldown`. The telegraph phase is mandatory for anything that deals damage.
- **At most one major event** (eruption / meteor / storm) active at a time; idle animations (smoke, dishes, beacons, fence shimmer, dust) run always and cost ~nothing.
- **Hazard profile** rolls once from the match seed: volcano or ion storm (plus secondary meteors) on hazard maps; MAZE stays calm. Co-op, FFA, and TDM all use the same roll.
- Events emit sim events (`eruptionStart`, `bombImpact`, `collapse`, `fenceDown`, `scanPing`…) → renderer spawns particles, audio synth fires, HUD reacts. Same event bus as combat.

**Balance rules:**

1. Hazard damage is area-denial, not spam: 10–16 telegraphed projectiles per
   eruption, eruptions roughly a minute apart in the final two minutes.
2. Every damaging hazard shows the ground ring ≥1.5 s ahead, plus audio.
3. Environment kills are neutral (no score awarded) — the zone is a third faction.
4. Fresh rock/rubble from events is destructible like everything else: the world's gifts can be taken away again.

---

## 6. Arena presets (maps are data)

| Map | Character | Event profile |
|---|---|---|
| **FOREST** | Crafted pine battlefield; TDM concentrates trees in the centre and hazards on the outer ring | Rolls volcano or ion storm; meteors secondary |
| **BATTLEGROUND** | No trees; open lanes, hard cover, dense neutral mine/caltrop fields | Rolls volcano or ion storm; meteors secondary |
| **MAZE** | Braided 7x7 indestructible CQB maze; no dead ends. FFA has twelve sealed spawn corridors; TDM is closed except two short connector runs into the T-base gates | None |

The 2026-12-01 two-map pool gained MAZE as a pathfinding and close-quarters arena.

Match Setup can override the rolled profile: force volcano/storm/calm, turn meteors off or to frequent, and select Ground War or no abilities/rewards. The default remains one dominant hazard plus secondary meteors.

Arenas are JSON-ish layouts (object placements + block grids + event profile), so multiplayer maps, a future editor, and community sharing are trivial.

---

## 7. Performance budget (environment share)

- **Line hierarchy** (`Line2` / `LineSegmentsGeometry`, real pixel widths): floor
  1 px (thinnest), tanks 2.4 px (thickest), structures 1.4 px, aircraft 1.8 px,
  missiles 2.6 px plus a camera-facing vector marker, rubble 1 px, horizon
  1.1–1.2 px, trajectory 0.9 px. Independent block
  edges must use `LineSegmentsGeometry`; `LineGeometry` connects them into a
  polyline and creates spurious diagonal lines.
- Global line-particle pool: **1,024 segments**, shared by smoke, sparks, ash,
  embers, debris. Lava rings are one pooled thick-line mesh, not per-frame particles.
- ≤ ~24 block structures per arena, each merged to **2 draw calls** (faces + edges); rubble merged arena-wide into 1–2 more.
- Horizon: one black mountain-wall mesh, one glowing ridge line-strip, and one
  volcano emitter. Sky events reuse the particle pool.
- Scorch decals: pooled, ≤ 30. Idle animations: a handful of rotating/blinking objects + one shader time uniform.
- Geometry rebuilds only on damage/collapse — never per frame.

---

## 8. Milestone integration

| Milestone | Environment work |
|---|---|
| M2 | Ground grid, mountains, moon, battlefield trees, fog, **dormant volcano with smoke** |
| M3 | Destructible structures, blow-through, rubble settling, scorch rings, **fuel-depot chain explosions** |
| M4 | Hazard palette (orange/red), bloom tuned for lava, fence shimmer shader |
| M5 | **Full volcano state machine + telegraphed bombs**, scan tower ↔ AI/radar interplay, event scheduler |
| M7 | Events are host-authoritative by construction (they live in the shared sim) |
| M8 | Meteor shower, ion storm, per-map profiles, balance & perf pass |

---

## 9. Locked choices (2026-11-25)

1. **Hazard lethality**: hazards damage tanks — volcano bombs, lava pools, tower crush — always telegraphed ≥1.5 s ahead. The arena is a third faction. ✔
2. **Rubble persistence**: big debris settles into lasting destructible cover, capped (~400 cells/arena, oldest crumbles at the cap). The battlefield evolves during the fight. ✔