/**
 * Procedural Web Audio soundscape. No files: every noise and tone is built
 * from oscillators, filtered noise and envelopes at runtime.
 *
 * The sim emits SimEvents; this module turns them into short spatial sounds
 * and maintains a small set of continuous loops for the local tank, nearby
 * engines, the bomber, and the arena ambience.
 */
import type { SimEvent, Tank, TankCommand, World } from '@vectorzone/sim';

type Vec3 = [number, number, number];

export interface AudioListener {
  x: number; y: number; z: number;
  fx: number; fy: number; fz: number;
  ux: number; uy: number; uz: number;
}

export interface AudioFrame {
  active: boolean;
  local: Tank;
  command: TankCommand;
  world: World;
  listener: AudioListener;
}

export type UiSound =
  | 'click' | 'hover' | 'select' | 'error' | 'ready'
  | 'countdown' | 'start' | 'win' | 'lose';

interface EngineLoop {
  a: OscillatorNode;
  b: OscillatorNode;
  filter: BiquadFilterNode;
  gain: GainNode;
  panner?: PannerNode;
}

interface NoiseLoop {
  source: AudioBufferSourceNode;
  filter: BiquadFilterNode;
  gain: GainNode;
  panner?: PannerNode;
}

interface ServoLoop {
  osc: OscillatorNode;
  filter: BiquadFilterNode;
  gain: GainNode;
}

const clamp = (v: number, lo: number, hi: number): number =>
  v < lo ? lo : v > hi ? hi : v;

const distance = (a: { x: number; z: number }, b: { x: number; z: number }): number =>
  Math.hypot(a.x - b.x, a.z - b.z);

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private sfx: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private masterValue: number;
  private sfxValue: number;
  private hidden = false;

  private localEngine: EngineLoop | null = null;
  private localTread: NoiseLoop | null = null;
  private localServo: ServoLoop | null = null;
  private localRepair: ServoLoop | null = null;
  private volcano: NoiseLoop | null = null;
  private storm: NoiseLoop | null = null;
  private bomber: EngineLoop | null = null;

  private enemyEngines = new Map<number, EngineLoop>();
  private lastAt = new Map<string, number>();
  private blockBurst = 0;

  constructor(master: number, sfx: number) {
    this.masterValue = clamp(master, 0, 1);
    this.sfxValue = clamp(sfx, 0, 1);
  }

  get started(): boolean {
    return this.ctx !== null;
  }

  /** Must be called from a user gesture before any sound can start. */
  unlock(): void {
    if (this.ctx) {
      if (this.hidden) return;
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    const Ctor = window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    let ctx: AudioContext;
    try {
      ctx = new Ctor({ latencyHint: 'interactive' });
    } catch {
      return;
    }
    this.ctx = ctx;
    const master = ctx.createGain();
    const sfx = ctx.createGain();
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.knee.value = 8;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.25;
    master.connect(limiter);
    limiter.connect(ctx.destination);
    sfx.connect(master);
    this.master = master;
    this.sfx = sfx;
    const length = Math.floor(ctx.sampleRate * 2);
    const noise = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = noise;
    this.applyVolumes();
    this.buildContinuousLoops();
    if (ctx.state === 'suspended') void ctx.resume();
  }

  setVolumes(master: number, sfx: number): void {
    this.masterValue = clamp(master, 0, 1);
    this.sfxValue = clamp(sfx, 0, 1);
    this.applyVolumes();
  }

  setHidden(hidden: boolean): void {
    this.hidden = hidden;
    if (!this.ctx) return;
    if (hidden) {
      if (this.ctx.state === 'running') void this.ctx.suspend();
    } else if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private applyVolumes(): void {
    if (!this.ctx || !this.master || !this.sfx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.masterValue, t, 0.04);
    this.sfx.gain.setTargetAtTime(this.sfxValue, t, 0.04);
  }

  private now(): number {
    return this.ctx?.currentTime ?? 0;
  }

  private can(key: string, ms: number): boolean {
    const t = this.now() * 1000;
    const last = this.lastAt.get(key) ?? -Infinity;
    if (t - last < ms) return false;
    this.lastAt.set(key, t);
    return true;
  }

  private panner(pos: Vec3, ref = 12, max = 260, model: PanningModelType = 'HRTF'): PannerNode {
    const ctx = this.ctx!;
    const p = ctx.createPanner();
    p.panningModel = model;
    p.distanceModel = 'inverse';
    p.refDistance = ref;
    p.maxDistance = max;
    p.rolloffFactor = 1.25;
    if (typeof p.positionX !== 'undefined') {
      p.positionX.value = pos[0];
      p.positionY.value = pos[1];
      p.positionZ.value = pos[2];
    } else {
      p.setPosition(pos[0], pos[1], pos[2]);
    }
    return p;
  }

  private connectOut(
    node: AudioNode,
    pos?: Vec3,
    ref = 12,
    max = 260,
    model: PanningModelType = 'HRTF',
  ): PannerNode | null {
    if (!this.ctx || !this.sfx) return null;
    if (!pos) {
      node.connect(this.sfx);
      return null;
    }
    const p = this.panner(pos, ref, max, model);
    node.connect(p);
    p.connect(this.sfx);
    return p;
  }

  private tone(
    freq: number,
    dur: number,
    peak: number,
    opts: {
      type?: OscillatorType;
      endFreq?: number;
      attack?: number;
      pos?: Vec3;
      ref?: number;
      max?: number;
      filter?: { type: BiquadFilterType; freq: number; q?: number };
    } = {},
  ): void {
    const ctx = this.ctx;
    if (!ctx || peak <= 0 || this.hidden) return;
    const t = ctx.currentTime;
    const attack = Math.max(0.004, opts.attack ?? 0.008);
    const o = ctx.createOscillator();
    o.type = opts.type ?? 'sine';
    o.frequency.setValueAtTime(Math.max(20, freq), t);
    if (opts.endFreq !== undefined) {
      o.frequency.exponentialRampToValueAtTime(Math.max(20, opts.endFreq), t + dur);
    }
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let out: AudioNode = g;
    o.connect(g);
    if (opts.filter) {
      const f = ctx.createBiquadFilter();
      f.type = opts.filter.type;
      f.frequency.value = opts.filter.freq;
      f.Q.value = opts.filter.q ?? 0.7;
      g.connect(f);
      out = f;
    }
    const panner = this.connectOut(out, opts.pos, opts.ref ?? 12, opts.max ?? 260);
    o.start(t);
    o.stop(t + dur + 0.03);
    o.onended = () => {
      try {
        o.disconnect();
        g.disconnect();
        out.disconnect();
        panner?.disconnect();
      } catch { /* already gone */ }
    };
  }

  private noiseBurst(
    dur: number,
    peak: number,
    opts: {
      type?: BiquadFilterType;
      freq: number;
      endFreq?: number;
      q?: number;
      pos?: Vec3;
      ref?: number;
      max?: number;
      model?: PanningModelType;
    },
  ): void {
    const ctx = this.ctx;
    const buffer = this.noiseBuffer;
    if (!ctx || !buffer || peak <= 0 || this.hidden) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = opts.type ?? 'lowpass';
    f.frequency.setValueAtTime(Math.max(40, opts.freq), t);
    if (opts.endFreq !== undefined) {
      f.frequency.exponentialRampToValueAtTime(Math.max(40, opts.endFreq), t + dur);
    }
    f.Q.value = opts.q ?? 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g);
    const panner = this.connectOut(g, opts.pos, opts.ref ?? 12, opts.max ?? 260, opts.model ?? 'HRTF');
    src.start(t);
    src.stop(t + dur + 0.03);
    src.onended = () => {
      try {
        src.disconnect();
        f.disconnect();
        g.disconnect();
        panner?.disconnect();
      } catch { /* already gone */ }
    };
  }

  private buildContinuousLoops(): void {
    const ctx = this.ctx;
    if (!ctx || !this.sfx || !this.noiseBuffer) return;    this.localEngine = this.createEngineLoop();
    this.localTread = this.createNoiseLoop('bandpass', 700, 0.8, 0);
    this.localServo = this.createServoLoop();
    this.localRepair = this.createServoLoop(160);
    this.volcano = this.createNoiseLoop('lowpass', 95, 0.7, 0);
    this.storm = this.createNoiseLoop('highpass', 1300, 0.9, 0);
    this.setLoopGain(this.localEngine, 0);
    this.setLoopGain(this.localTread, 0);
    this.setLoopGain(this.localServo, 0);
    this.setLoopGain(this.localRepair, 0);
    this.setLoopGain(this.volcano, 0);
    this.setLoopGain(this.storm, 0);
  }

  private createEngineLoop(pos?: Vec3): EngineLoop {
    const ctx = this.ctx!;
    const a = ctx.createOscillator();
    a.type = 'sawtooth';
    a.frequency.value = 52;
    const b = ctx.createOscillator();
    b.type = 'triangle';
    b.frequency.value = 79;
    b.detune.value = 9;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    filter.Q.value = 0.9;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    a.connect(filter);
    b.connect(filter);
    filter.connect(gain);
    let panner: PannerNode | undefined;
    if (pos) {
      panner = this.panner(pos, 9, 110, 'HRTF');
      gain.connect(panner);
      panner.connect(this.sfx!);
    } else {
      gain.connect(this.sfx!);
    }
    a.start();
    b.start();
    return { a, b, filter, gain, panner };
  }

  private createNoiseLoop(type: BiquadFilterType, freq: number, q: number, initial: number): NoiseLoop {
    const ctx = this.ctx!;
    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuffer;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = initial;
    source.connect(filter).connect(gain);
    gain.connect(this.sfx!);
    source.start();
    return { source, filter, gain };
  }

  private createServoLoop(base = 420): ServoLoop {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = base;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = base;
    filter.Q.value = 3;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    osc.connect(filter).connect(gain).connect(this.sfx!);
    osc.start();
    return { osc, filter, gain };
  }

  private setLoopGain(loop: { gain: GainNode } | null, value: number): void {
    if (!this.ctx || !loop) return;
    loop.gain.gain.setTargetAtTime(value, this.ctx.currentTime, 0.06);
  }

  private killEngine(loop: EngineLoop): void {
    try {
      loop.a.stop();
      loop.b.stop();
      loop.a.disconnect();
      loop.b.disconnect();
      loop.filter.disconnect();
      loop.gain.disconnect();
      loop.panner?.disconnect();
    } catch { /* already gone */ }
  }

  private updateListener(l: AudioListener): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const listener = ctx.listener;
    if (typeof listener.positionX !== 'undefined') {
      const t = ctx.currentTime;
      listener.positionX.setTargetAtTime(l.x, t, 0.01);
      listener.positionY.setTargetAtTime(l.y, t, 0.01);
      listener.positionZ.setTargetAtTime(l.z, t, 0.01);
      listener.forwardX.setTargetAtTime(l.fx, t, 0.01);
      listener.forwardY.setTargetAtTime(l.fy, t, 0.01);
      listener.forwardZ.setTargetAtTime(l.fz, t, 0.01);
      listener.upX.setTargetAtTime(l.ux, t, 0.01);
      listener.upY.setTargetAtTime(l.uy, t, 0.01);
      listener.upZ.setTargetAtTime(l.uz, t, 0.01);
    } else {
      listener.setPosition(l.x, l.y, l.z);
      listener.setOrientation(l.fx, l.fy, l.fz, l.ux, l.uy, l.uz);
    }
  }

  update(_dt: number, frame: AudioFrame): void {
    if (!this.ctx) return;
    this.updateListener(frame.listener);
    const { active, local, command, world } = frame;
    const now = this.ctx.currentTime;
    const speedRatio = clamp(Math.abs(local.speed) / Math.max(8, local.stats.topSpeed), 0, 1);
    const alive = active && local.alive && world.bomber?.playerControlled !== true;

    if (this.localEngine) {
      const load = clamp(Math.abs(command.throttle), 0, 1);
      const freq = 34 + speedRatio * 52 + load * 6;
      this.localEngine.a.frequency.setTargetAtTime(freq, now, 0.08);
      this.localEngine.b.frequency.setTargetAtTime(freq * 1.5 + 2, now, 0.08);
      this.localEngine.filter.frequency.setTargetAtTime(180 + speedRatio * 520 + load * 220, now, 0.08);
      this.setLoopGain(this.localEngine, alive ? 0.018 + speedRatio * 0.03 + load * 0.01 : 0);
    }
    if (this.localTread) {
      const move = clamp(Math.abs(local.speed) / Math.max(8, local.stats.topSpeed), 0, 1);
      const steer = clamp(Math.abs(command.turn), 0, 1);
      this.localTread.filter.frequency.setTargetAtTime(420 + move * 720, now, 0.08);
      this.setLoopGain(this.localTread, alive ? move * 0.018 + steer * 0.012 : 0);
    }
    if (this.localServo) {
      const turn = clamp(Math.abs(command.turretYaw), 0, 1);
      const pitch = clamp(Math.abs(command.gunPitch), 0, 1);
      this.localServo.osc.frequency.setTargetAtTime(430 + turn * 280 + pitch * 90, now, 0.04);
      this.localServo.filter.frequency.setTargetAtTime(500 + turn * 380, now, 0.04);
      this.setLoopGain(this.localServo, alive ? turn * 0.012 + pitch * 0.007 : 0);
    }
    if (this.localRepair) {
      const base = world.bases.find((b) => b.team === local.team);
      const repairing = world.mode === 'tdm' && alive && !!base &&
        Math.hypot(local.x - base.repairX, local.z - base.repairZ) <= base.repairRadius;
      this.setLoopGain(this.localRepair, repairing ? 0.012 : 0);
      if (repairing) this.localRepair.osc.frequency.setTargetAtTime(155, now, 0.2);
    }

    // Nearby engines. Keep the nearest four mobile tanks to preserve spatial
    // awareness without turning a full TDM fight into a wall of oscillators.
    const selected: { id: number; tank: Tank; dist: number }[] = [];
    if (active) {
      for (const t of world.tanks) {
        if (!t.alive || t.stationary || t.id === local.id) continue;
        const d = distance(t, local);
        if (d > 110) continue;
        if (selected.length < 4) {
          selected.push({ id: t.id, tank: t, dist: d });
        } else {
          let worst = 0;
          for (let i = 1; i < selected.length; i++) if (selected[i].dist > selected[worst].dist) worst = i;
          if (d < selected[worst].dist) selected[worst] = { id: t.id, tank: t, dist: d };
        }
      }
    }
    for (const [id, loop] of this.enemyEngines) {
      if (!selected.some((s) => s.id === id)) {
        this.killEngine(loop);
        this.enemyEngines.delete(id);
      }
    }
    for (const s of selected) {
      let loop = this.enemyEngines.get(s.id);
      if (!loop) {
        loop = this.createEngineLoop([s.tank.x, 0.8, s.tank.z]);
        this.enemyEngines.set(s.id, loop);
      }
      if (loop.panner) {
        if (typeof loop.panner.positionX !== 'undefined') {
          loop.panner.positionX.setTargetAtTime(s.tank.x, now, 0.03);
          loop.panner.positionY.setTargetAtTime(0.8, now, 0.03);
          loop.panner.positionZ.setTargetAtTime(s.tank.z, now, 0.03);
        } else {
          loop.panner.setPosition(s.tank.x, 0.8, s.tank.z);
        }
      }
      const ratio = clamp(Math.abs(s.tank.speed) / Math.max(8, s.tank.stats.topSpeed), 0, 1);
      loop.a.frequency.setTargetAtTime(36 + ratio * 50, now, 0.1);
      loop.b.frequency.setTargetAtTime(60 + ratio * 72, now, 0.1);
      loop.filter.frequency.setTargetAtTime(220 + ratio * 380, now, 0.1);
      this.setLoopGain(loop, 0.022 + ratio * 0.02);
    }

    if (world.bomber?.alive && active) {
      if (!this.bomber) this.bomber = this.createEngineLoop([world.bomber.pos[0], world.bomber.pos[1], world.bomber.pos[2]]);
      if (this.bomber.panner) {
        if (typeof this.bomber.panner.positionX !== 'undefined') {
          this.bomber.panner.positionX.setTargetAtTime(world.bomber.pos[0], now, 0.03);
          this.bomber.panner.positionY.setTargetAtTime(world.bomber.pos[1], now, 0.03);
          this.bomber.panner.positionZ.setTargetAtTime(world.bomber.pos[2], now, 0.03);
        } else {
          this.bomber.panner.setPosition(world.bomber.pos[0], world.bomber.pos[1], world.bomber.pos[2]);
        }
      }
      this.bomber.a.frequency.setTargetAtTime(48, now, 0.1);
      this.bomber.b.frequency.setTargetAtTime(72, now, 0.1);
      this.bomber.filter.frequency.setTargetAtTime(500, now, 0.1);
      this.setLoopGain(this.bomber, 0.045);
    } else if (this.bomber) {
      this.setLoopGain(this.bomber, 0);
    }

    if (this.volcano) {
      const state = world.volcano.state;
      const gain = state === 'erupt' ? 0.055 : state === 'rumble' ? 0.03 : state === 'cooldown' ? 0.012 : 0.006;
      this.setLoopGain(this.volcano, active ? gain : 0);
    }
    if (this.storm) {
      this.setLoopGain(this.storm, active && world.stormUntil > world.tick ? 0.022 : 0);
    }
  }

  event(ev: SimEvent, localTankId: number, localTeam: number, winner: number | null): void {
    if (!this.ctx) return;
    switch (ev.kind) {
      case 'fire':
        this.cannon(ev.pos, ev.owner === localTankId);
        break;
      case 'defenseFire':
        this.tone(1150, 0.045, 0.035, { type: 'square', endFreq: 720, pos: ev.pos });
        break;
      case 'defenseVolley':
        this.beepSequence([880, 1040, 1280], 0.035, 0.025);
        break;
      case 'shellImpact':
        this.impact(ev.pos);
        break;
      case 'blockDestroyed':
        this.blockBurst++;
        this.crunch(ev.pos);
        break;
      case 'explosion':
        this.explosion(ev.pos, ev.source, ev.radius);
        break;
      case 'tankKilled':
        this.explosion(ev.pos, 'tank', 5);
        if (ev.id === localTankId) this.deathTone();
        break;
      case 'selfDestructArmed':
        if (ev.id === localTankId) this.warningBeeps(3);
        else this.tone(620, 0.12, 0.03, { type: 'square', pos: ev.pos });
        break;
      case 'kill':
        this.noiseBurst(0.12, 0.08, { freq: 1800, endFreq: 500, type: 'bandpass' });
        break;
      case 'scanPing':
        this.ping(ev.pos, ev.owner === undefined || ev.owner === localTankId);
        break;
      case 'bomberInbound':
        this.siren(ev.pos);
        break;
      case 'superSpawn':
        this.superHorn(ev.pos);
        break;
      case 'volcanoRumble':
        this.noiseBurst(2.2, 0.05, { freq: 70, type: 'lowpass', max: 800 });
        this.tone(33, 2.4, 0.035, { endFreq: 24, type: 'sine' });
        break;
      case 'volcanoErupt':
        this.explosion([0, 3, 0], 'volcano', 30);
        this.noiseBurst(3.5, 0.08, { freq: 55, type: 'lowpass', max: 1000 });
        break;
      case 'ionStorm':
        this.stormBurst();
        break;
      case 'meteorInbound':
        this.tone(1400, 0.7, 0.045, { endFreq: 280, type: 'sine', pos: ev.pos, max: 400 });
        break;
      case 'missileLock':
        if (ev.targetId === localTankId) this.warningBeeps(2);
        else this.tone(980, 0.08, 0.018, { type: 'square', pos: ev.pos });
        break;
      case 'matchEnd':
        if (winner === localTeam) this.cadence([392, 523, 659, 784], 0.16, 0.09);
        else if (winner === null) this.cadence([330, 294, 247], 0.18, 0.07);
        else this.cadence([330, 277, 220], 0.18, 0.07);
        break;
      case 'bombTelegraph':
        this.tone(900, 0.6, 0.03, { endFreq: 220, type: 'sine', pos: ev.pos, max: 350 });
        break;
      case 'powerupEarned': {
        const notes = ev.powerup === 'artillery' ? [440, 554, 659, 880]
          : ev.powerup === 'supertank' ? [220, 330, 440]
            : ev.powerup === 'bomber' ? [330, 392, 494]
              : [392, 523, 659];
        this.cadence(notes, 0.09, ev.owner === localTankId ? 0.07 : 0.03);
        break;
      }
      case 'powerupUsed':
        if (ev.powerup === 'missile') this.missileLaunch([0, 1, 0]);
        else if (ev.powerup === 'supertank') this.superHorn([0, 1, 0]);
        else if (ev.powerup === 'bomber') this.siren([0, 10, 0]);
        break;
      case 'artilleryCalled':
        this.siren(ev.pos);
        break;
      case 'baseCaptured':
        this.cadence(ev.team === localTeam ? [392, 523, 659, 784] : [330, 277, 220], 0.18, 0.08);
        break;
      case 'baseStageCaptured':
        this.cadence(ev.team === localTeam ? [392, 523, 659] : [330, 294, 247], 0.12, 0.06);
        break;
      case 'droneLaunched':
        this.tone(260, 0.18, 0.035, { type: 'sawtooth', endFreq: 520, pos: ev.pos });
        break;
      case 'droneKilled':
        this.noiseBurst(0.12, 0.07, { type: 'bandpass', freq: 1400, endFreq: 500, pos: ev.pos });
        break;
      case 'aiOrder':
        if (ev.team === localTeam) this.beepSequence(ev.order === 'defend' ? [330, 330] : [520, 660], 0.06, 0.03);
        break;
      case 'chunkDetached':
      case 'rubbleChanged':
        break;
    }
  }

  ui(sound: UiSound): void {
    if (!this.ctx) return;
    switch (sound) {
      case 'click':
        this.tone(760, 0.045, 0.025, { type: 'square' });
        break;
      case 'hover':
        this.tone(1040, 0.025, 0.012, { type: 'sine' });
        break;
      case 'select':
        this.beepSequence([620, 880], 0.04, 0.025);
        break;
      case 'error':
        this.beepSequence([220, 196], 0.09, 0.04);
        break;
      case 'ready':
        this.beepSequence([520, 660], 0.05, 0.025);
        break;
      case 'countdown':
        this.tone(660, 0.08, 0.03, { type: 'square' });
        break;
      case 'start':
        this.cadence([392, 523, 659], 0.1, 0.05);
        break;
      case 'win':
        this.cadence([392, 523, 659, 784], 0.16, 0.08);
        break;
      case 'lose':
        this.cadence([330, 277, 220], 0.18, 0.07);
        break;
    }
  }

  private cannon(pos: Vec3, local: boolean): void {
    this.noiseBurst(0.13, local ? 0.22 : 0.09, {
      type: 'lowpass', freq: 2400, endFreq: 500, pos: local ? undefined : pos, ref: 18,
    });
    this.tone(local ? 92 : 80, 0.18, local ? 0.18 : 0.07, {
      type: 'sine', endFreq: 42, pos: local ? undefined : pos, ref: 18,
    });
    this.noiseBurst(0.035, local ? 0.06 : 0.025, {
      type: 'highpass', freq: 1800, pos: local ? undefined : pos, ref: 18,
    });
  }

  private impact(pos: Vec3): void {
    if (!this.can('impact', 22)) return;
    this.noiseBurst(0.07, 0.06, { type: 'bandpass', freq: 1100, endFreq: 380, pos });
    this.tone(170, 0.06, 0.025, { endFreq: 90, pos });
  }

  private crunch(pos: Vec3): void {
    if (!this.can('crunch', 38)) return;
    const intensity = Math.min(0.12, 0.025 + this.blockBurst * 0.004);
    this.blockBurst = 0;
    this.noiseBurst(0.09, intensity, { type: 'lowpass', freq: 900, endFreq: 240, pos, model: 'equalpower' });
  }

  private explosion(pos: Vec3, source: string, radius: number): void {
    const heavy = source === 'volcano' || source === 'meteor' || source === 'artillery' || source === 'bomb';
    const close = source === 'airburst' || source === 'drone' || source === 'caltrops';
    const dur = heavy ? 1.1 : close ? 0.22 : 0.55;
    const peak = clamp((heavy ? 0.16 : close ? 0.07 : 0.11) + radius * 0.004, 0.05, 0.22);
    this.noiseBurst(dur, peak, {
      type: 'lowpass', freq: heavy ? 480 : 1500, endFreq: heavy ? 60 : 180,
      pos, ref: heavy ? 22 : 14, max: heavy ? 500 : 280,
    });
    this.tone(heavy ? 46 : 72, dur * 0.9, peak * 0.7, {
      type: 'sine', endFreq: 22, pos, ref: heavy ? 22 : 14, max: heavy ? 500 : 280,
    });
    if (source === 'ammo' || source === 'volcano') {
      this.noiseBurst(dur * 1.2, peak * 0.45, { type: 'lowpass', freq: 300, endFreq: 80, pos });
    }
  }

  private missileLaunch(pos: Vec3): void {
    this.noiseBurst(0.45, 0.055, { type: 'bandpass', freq: 900, endFreq: 240, pos, max: 400 });
    this.tone(160, 0.5, 0.035, { type: 'sawtooth', endFreq: 70, pos, max: 400 });
  }

  private siren(pos?: Vec3): void {
    void pos;
    this.cadence([440, 660, 440, 660], 0.18, 0.05);
  }

  private superHorn(pos?: Vec3): void {
    this.tone(70, 0.7, 0.07, { type: 'sawtooth', endFreq: 52, pos, filter: { type: 'lowpass', freq: 300 } });
    this.tone(105, 0.7, 0.045, { type: 'triangle', endFreq: 78, pos });
  }

  private ping(pos: Vec3 | undefined, local: boolean): void {
    this.tone(local ? 980 : 760, 0.12, local ? 0.04 : 0.025, {
      type: 'sine', endFreq: 560, pos: local ? undefined : pos,
    });
  }

  private warningBeeps(count: number): void {
    const notes = Array.from({ length: count }, (_, i) => (i % 2 ? 760 : 620));
    this.beepSequence(notes, 0.08, 0.035);
  }

  private beepSequence(notes: number[], step: number, peak: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const start = ctx.currentTime;
    notes.forEach((freq, i) => {
      // tone() schedules from currentTime, so schedule via short-lived offset
      // oscillators directly here.
      const t = start + i * step;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'square';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + step * 0.8);
      o.connect(g).connect(this.sfx!);
      o.start(t);
      o.stop(t + step);
      o.onended = () => {
        try { o.disconnect(); g.disconnect(); } catch { /* already gone */ }
      };
    });
  }

  private cadence(notes: number[], step: number, peak: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const start = ctx.currentTime;
    notes.forEach((freq, i) => {
      const t = start + i * step;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = i === notes.length - 1 ? 'sine' : 'triangle';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + step * 1.6);
      o.connect(g).connect(this.sfx!);
      o.start(t);
      o.stop(t + step * 1.8);
      o.onended = () => {
        try { o.disconnect(); g.disconnect(); } catch { /* already gone */ }
      };
    });
  }

  private deathTone(): void {
    this.cadence([196, 147, 98], 0.22, 0.07);
    this.noiseBurst(0.7, 0.08, { type: 'lowpass', freq: 260, endFreq: 60 });
  }

  private stormBurst(): void {
    this.noiseBurst(0.8, 0.035, { type: 'highpass', freq: 1500, endFreq: 700 });
    this.tone(180, 0.6, 0.025, { type: 'sawtooth', endFreq: 90 });
  }
}

export function createAudio(master: number, sfx: number): AudioEngine {
  return new AudioEngine(master, sfx);
}
