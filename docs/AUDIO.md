# VECTORZONE — Audio Scope

*M6 sound design and implementation inventory. Everything is synthesized at
runtime with the Web Audio API; the repo must remain free of audio files.*

> **Implementation status:** complete first-pass soundscape in
> `packages/client/src/audio.ts` — local engine/tread/servo, nearby enemy
> engines, drone rotors, missile motors with Doppler, bomber/volcano/storm
> ambience, gate hum, all current `SimEvent` mappings, abilities/rewards/TDM
> cues, shell flybys, material-aware impacts, and UI/lobby feedback.
>
> Spatial work includes HRTF panners, an 8–12 m near field, distance-based air
> absorption, directional cannon cones, a synthesized arena reverb send, and
> distance culling. See **Spatial experiments** below.

## Goals

- Give every simulation event and player action an audible response.
- Make the local tank feel mechanical: engine load, tracks, turret servo.
- Put danger cues ahead of decoration: incoming artillery, missile locks,
  bomber runs, collapsing structures.
- Use HRTF spatialization for world sounds and plain stereo for UI.
- Stay under a small voice budget so combat never becomes a wall of noise.
- Respect the existing `volMaster` and `volSfx` settings, with mute at zero.
- Start audio only after a user gesture, as required by browser autoplay policy.

## Signal chain

```
sources → per-sound filter/envelope → PannerNode (HRTF) ─┐
                                                         ├→ sfx bus → master
UI sources → StereoPanner/2D ────────────────────────────┘
master → DynamicsCompressor (limiter) → destination
```

- **Master/SFX buses** follow `volMaster` and `volSfx`.
- **World one-shots** are positional: distance attenuation + HRTF panning.
- **Local tank loops** are centered; nearby enemy loops are positional.
- **UI sounds** bypass position and are short, quiet, and mixed below combat.
- **Voice budget:** target ≤ 24 simultaneous one-shots and ≤ 10 loops.
  Lower-priority sounds are dropped or coalesced before they start.
- **Priority classes:** player warning > local weapon/hit > nearby combat >
  distant ambience > decoration.

## Continuous loops

These are driven from current client/sim state rather than one-shot events.

| ID | Source | Recipe | Priority |
|---|---|---|---|
| `engine.local` | Local tank speed/throttle/effectiveness | Two detuned saw/triangle oscillators through a lowpass; 35–95 Hz with speed and load; slight LFO rumble. | Critical |
| `tread.local` | Local speed + turn input | Filtered noise band, amplitude gated by speed; extra grit while turning. | High |
| `servo.turret` | Local turret input | Triangle/band-passed noise whine around 400–900 Hz with fast attack/release. | Medium |
| `servo.gun` | Local gun-pitch input | Lower, shorter servo whine around 250–500 Hz. | Low |
| `engine.enemy.*` | Nearest 3–4 enemy tanks within ~80 m | Same engine recipe, quieter, positional; pitch by their speed. | Medium |
| `drone.rotor.*` | Active drones within ~80 m | Sawtooth buzz around 180–300 Hz with amplitude modulation; positional. | Medium |
| `missile.engine.*` | Live missiles within ~120 m | Filtered noise/saw whoosh, pitch by speed; positional. | Medium |
| `bomber.engine` | Bomber alive / player piloting | Missile-style filtered saw/noise motor at a lower pitch and slower rate; positional and Doppler-aware. | High |
| `volcano.ambient` | Volcano proximity/state | Brown-noise lowpass rumble plus sub oscillator; louder during rumble/erupt. | Ambient |
| `storm.ambient` | Ion storm active | Low, muted rumble with sparse electric crackle; sits under the mix. | Ambient |
| `gate.hum` | Living base gate nearby | Quiet narrow-band hum; rises when hit. | Low |
| `repair.hum` | Repair pad occupancy | Soft pulsing tone while repairing. | Low |

## One-shot events

### Weapons and impacts

| ID | Trigger | Recipe | Notes |
|---|---|---|---|
| `cannon.fire.local` | `fire` owned by local tank | Noise crack + 70–120 Hz thump + short metallic ring. | Slightly brighter and louder than remote fire. |
| `cannon.fire.remote` | `fire` from another tank | Same recipe, distance-attenuated and panning-positioned. | Nearby AI fire must read clearly. |
| `cannon.fire.enemy` | Enemy fire near listener | Adds a short low rumble tail. | Helps locate off-screen attackers. |
| `shell.whizz` | Shell passes near listener | Short high-passed noise sweep. | Optional first pass; derive from shell positions. |
| `shell.impact.hard` | `shellImpact` on structure/tank | Sharp click + metallic ping + small noise tick. | Needs surface classification (see event gaps). |
| `shell.impact.ground` | `shellImpact` at ground | Dull thud + sand/dirt noise. | Default fallback. |
| `block.crunch` | `blockDestroyed` | Short granular noise burst; wood variant for pines, metal variant for structures/tanks. | Coalesce multiple block events in one frame. |
| `explosion.shell` | `explosion` source `shell`/`ammo` | Noise blast + 50→25 Hz sub drop. | Scale by radius and distance. |
| `explosion.ammo` | `explosion` source `ammo` | Sharper crack and longer chain tail. | Depot chain explosions should chain audibly. |
| `explosion.missile` | `explosion` source `missile`/`airburst` | Bright airburst crack plus debris tail. | Intercepts use a shorter tail. |
| `explosion.bomb` | `explosion` source `bomb` | Deep blast + long rumble. | |
| `explosion.artillery` | `explosion` source `artillery` | Heavy blast + falling debris tail. | |
| `explosion.mine` | `explosion` source `mine` | Short buried thump. | |
| `explosion.caltrops` | `explosion` source `caltrops` | Metallic scatter burst. | |
| `explosion.selfDestruct` | `explosion` source `selfDestruct` | Long overdriven blast with debris. | |
| `explosion.drone` | `explosion` source `drone` | Small electrical pop. | |
| `explosion.volcano` | `explosion` source `volcano`/`meteor` | Massive low-frequency rumble. | Duck ambience and distant combat. |
| `ricochet` | Hard impact with glancing angle | Short metallic chirp. | Optional; no current event field. |
| `ram.contact` | Tank/structure contact while moving | Low crunch + speed-scaled thud. | Needs a new event/hook. |

### Damage, death and feedback

| ID | Trigger | Recipe | Notes |
|---|---|---|---|
| `hit.player` | Local hull/turret takes damage | Short metallic thud, filtered by subsystem. | `tankHit` now comes from the sim once per shell/tank contact. |
| `hit.subsystem` | Core/drive/weapon damage | Distinct crack plus warning blip. | Voice warning only when critical. |
| `alarm.core` | Local core below threshold | Repeating two-tone alarm at low volume. | Do not stack with low-drive warning. |
| `alarm.drive` | Local drive disabled | Lower buzz alarm. | |
| `tank.kill` | `tankKilled` not local | Explosion + debris rattle. | |
| `player.death` | `tankKilled` id is local | Big explosion, then low descending tone. | Deathcam audio should fade rather than cut. |
| `player.kill.confirm` | Attribution event for local killer | Short positive blip. | Avoid per-block score sounds. |
| `respawn.ready` | Respawn timer expires | Two-note ready beep. | |
| `selfDestruct.armed` | `selfDestructArmed` | Alarm loop + accelerating beeps. | Local version louder; remote distant beep. |
| `selfDestruct.detonate` | self-destruct `tankKilled`/explosion | Long blast plus sub drop. | |
| `wreck.settle` | `chunkDetached` or rubble change | Wood/metal clatter and dust. | Coalesce; low priority. |

### Abilities

| ID | Trigger | Recipe | Notes |
|---|---|---|---|
| `mine.arm` | Mine becomes armed | Tiny servo click + arming beep. | Quiet, positional. |
| `mine.deploy` | Local ability deploy | Short mechanical clunk. | |
| `caltrops.deploy` | Local caltrops deploy | Metallic scatter. | |
| `caltrops.hit` | Tank takes caltrop damage | Tread crunch and tick. | |
| `scanner.deploy` | Scanner deployed | Rising two-tone chirp. | |
| `scanner.ping` | `scanPing` | Sonar-like ping with short delay tail. | Positional if map scanner; centered if local. |
| `shield.deploy` | Shield raised | Electrical hum swell and snap. | |
| `shield.hit` | Shield absorbs a shell | Bright energy impact. | Needs shield/fence event. |
| `shield.break` | Shield expires/destroys | Descending power-down. | |
| `repair.tick` | Repair pad heals | Soft welding tick. | Rate-limit to 4/s. |

### Kill-streak rewards

| ID | Trigger | Recipe | Notes |
|---|---|---|---|
| `reward.missile` | `powerupEarned` missile | Short ascending three-note sting. | |
| `reward.supertank` | `powerupEarned` supertank | Heavy low brass-like swell. | |
| `reward.bomber` | `powerupEarned` bomber | Radio chirp + engine start. | |
| `reward.artillery` | `powerupEarned` artillery | Command radio tone. | |
| `missile.launch` | Missile spawn / `powerupUsed` missile | Whoosh + motor ignition. | Positional. |
| `missile.lock` | `missileLock` targeting local | Repeating warning beep; faster as impact approaches. | Highest non-lethal priority. |
| `missile.lock.other` | Lock on another target | Quiet lock tick. | |
| `missile.intercept` | `kill` what missile / airburst | Sharp pop. | |
| `supertank.spawn` | `superSpawn` | Deep horn + heavy engine start. | |
| `supertank.morph` | Player supertank activation | Mechanical transformation + power-up swell. | |
| `bomber.inbound` | `bomberInbound` | Air-raid siren/radio warning. | |
| `bomber.bomb.drop` | `bombTelegraph` | Falling whistle. | Volume by distance. |
| `bomber.bomb.impact` | bomb explosion | Deep ground shock. | |
| `bomber.down` | bomber `kill`/explosion | Distant crash boom. | |
| `artillery.call` | `artilleryCalled` | Radio confirmation + distant siren. | |
| `artillery.incoming` | artillery telegraph | Falling shell whistle, staggered. | |
| `artillery.impact` | artillery explosion | Heavy blast. | |

### TDM and objective play

| ID | Trigger | Recipe | Notes |
|---|---|---|---|
| `turret.fire` | `fire` from stationary turret | Lower cannon crack. | Positional. |
| `turret.destroy` | turret tank killed | Metal collapse + small blast. | |
| `gate.hit` | Gate absorbs shell | Energy zap. | Needs gate impact event. |
| `gate.break` | Gate generator destroyed | Power-down + collapse. | |
| `drone.launch` | `droneLaunched` | Rising rotor whine. | |
| `drone.fire` | Drone shot | Short electrical zap. | |
| `drone.down` | `droneKilled` | Small pop and falling whine. | |
| `capture.start` | Capture progress begins | Soft rising pulse. | State-derived. |
| `capture.contested` | Both sides on point | Two-tone warning pulse. | State-derived. |
| `capture.stage` | `baseStageCaptured` | Objective stinger; team-colored/higher for local team. | |
| `capture.base` | `baseCaptured` | Full victory/defeat cadence. | |
| `ai.order` | `aiOrder` | Short acknowledgment chirp per order. | Local team only; one per command. |
| `match.end` | `matchEnd` | Win/lose cadence and ambience fade. | |

### Environment and sky

| ID | Trigger | Recipe | Notes |
|---|---|---|---|
| `volcano.rumble` | `volcanoRumble` | Low rolling noise, long envelope. | Directional from crater. |
| `volcano.erupt` | `volcanoErupt` | Huge blast + prolonged rumble. | Duck other audio. |
| `lava.bubble` | Lava pools nearby | Sparse bubbling ticks. | Low priority; random sparse. |
| `storm.start` | `ionStorm` | Muted low crackle and a short descending hum. | |
| `meteor.incoming` | `meteorInbound` | High descending whistle. | |
| `meteor.impact` | meteor explosion | Sharp blast plus rumble. | |
| `forest.ambient` | FOREST map | Very quiet filtered wind/noise bed. | Optional; no insect samples. |
| `arena.ambient` | All maps | Sub-bass room tone. | Keep extremely low. |

### UI and meta

| ID | Trigger | Recipe | Notes |
|---|---|---|---|
| `ui.click` | Button/card click | Short square blip. | |
| `ui.hover` | Interactive hover | Softer, quieter blip. | Desktop only; rate-limited. |
| `ui.select` | Mode/map/ability change | Two-tone selection. | |
| `ui.error` | Invalid code/action | Low buzz. | |
| `lobby.join` | Peer joins | Rising chirp. | |
| `lobby.leave` | Peer leaves/disconnects | Falling chirp. | |
| `lobby.ready` | Ready state toggles | Tick/tock. | |
| `lobby.countdown` | 3-2-1 | Three beeps; final higher. | |
| `match.start` | Countdown ends | Rising power-up swell. | |
| `settings.volume` | Volume slider | Quiet test tick. | Optional; may be annoying. |

## Event hook status (updated 2026-12-12)

Most one-shots now come from existing `SimEvent`s. Status:

1. **Block material (done):** `blockDestroyed` carries `material` —
   `metal` for tanks, `wood` for pines, `stone` for structures.
2. **Shell impact surface (done):** `shellImpact` carries `surface` —
   `tank`, `structure`, `fence`, or `ground`.
3. **Tank damage (done):** `tankHit` carries target id, attacker id, and impact
   position, emitted once per shell/tank contact. Blast damage uses the same
   event path with a source.
4. **Tank/structure contact (optional):** a dedicated speed-scaled ram/contact
   event is still not emitted; current ram audio derives from destruction
   events. This is optional polish, not an acceptance blocker.
5. **Ability/fence events (done/derived):** shield/gate hit and break derive
   from fence state plus `surface: 'fence'`. A repair tick event is still
   optional.
6. **Capture transitions (optional):** capture audio still polls `captures`;
   explicit `captureStarted`/`captureContested` events remain optional polish.

The M6 mix was accepted 2026-12-05. The remaining items above are optional
hooks, not unfinished acceptance work.

## Spatial experiments

The first spatial pass goes beyond simple left/right panning:

- **HRTF + near field.** World one-shots and loops use `PannerNode` with
  HRTF panning. Cannons use a 70°/165° cone so fire aimed away from the
  listener is duller; explosions stay omnidirectional.
- **Air absorption.** Sounds farther than ~14 m get a progressive lowpass
  (16 kHz down to ~600 Hz at the far edge). Distant fights are muffled while
  nearby threats stay sharp.
- **Synthesized arena reverb.** A 1.5 s stereo impulse is generated from
  decorrelated decaying noise and fed by sends from large blasts, gate breaks,
  and heavy impacts. It adds a shared outdoor tail without files.
- **Doppler.** Missile motor loops track radial velocity and shift pitch as
  they close or pass; shell motion is sampled per frame for flyby whooshes.
- **Shell flybys.** Each shell segment is tested against the listener; a
  high-passed sweep fires only when the closest approach is 3–16 m away.
- **Moving loops.** Up to four nearby enemy engines, three drones, and three
  missiles are spatialized at once; distant or dead sources are stopped and
  disconnected rather than merely muted.
- **Directional ambience.** Gate hum follows the nearest living gate, and the
  bomber engine tracks its flight path.

## Mix and performance rules

- Coalesce `blockDestroyed` bursts: at most one crunch per ~40 ms per world,
  with intensity accumulated from the number of blocks.
- Distance-cull one-shots below roughly 120 m, except huge explosions and
  volcano events, which can carry farther.
- Limit concurrent copies of the same sound; reuse a small synth voice pool.
- Duck ambient loops by ~6 dB while local alarms or large explosions play.
- Fade the overall mix down during deathcam and results, then restore on
  respawn/rematch.
- Suspend the AudioContext when the tab is hidden; resume on return after a
  user gesture if the browser requires it.
- No per-frame oscillator creation for loops; create loops once and modulate
  gain/frequency.

## Implementation phases

1. **Core:** `audio.ts`, unlock gesture, master/SFX buses, noise buffer,
   compressor, positional helper, local engine/tread/servo, cannon fire,
   shell impacts, explosions, UI click. **Done.**
2. **Combat feedback:** tank hits, block materials, death/kill, self-destruct,
   missile lock/launch, powerup rewards. **Done; material tags now come from
   the sim.**
3. **Objectives and hazards:** TDM gates/turrets/drones/captures, abilities,
   volcano/storm/lava/meteors. **Done, including gate hum and fence break.**
4. **Polish:** enemy engine/drone/missile loops, shell flybys, ducking, voice
   budget, final mix and volume defaults. **Done except final by-ear mix.**

## Acceptance

- Every `SimEvent` kind has at least one mapped sound, or an explicit silent
  exemption.
- Local engine pitch follows speed; turret/track loops stop cleanly.
- Positional sounds pan left/right and attenuate with distance.
- Master/SFX volume and mute persist across reloads.
- Audio starts only after a gesture and resumes correctly after tab switches.
- `npm run check` remains green, including zero-asset verification.
- Combat with many AI, drones and missiles never clips or exceeds the voice
  budget.
