/**
 * Procedural Web Audio soundscape. No files: every noise and tone is built
 * from oscillators, filtered noise and envelopes at runtime.
 *
 * The sim emits SimEvents; this module turns them into short spatial sounds
 * and maintains a small set of continuous loops for the local tank, nearby
 * engines, the bomber, and the arena ambience.
 */
import { fenceAlive, type SimEvent, type Tank, type TankCommand, type World } from '@vectorzone/sim';

type Vec3 = [number, number, number];

export interface AudioListener {
  x: number; y: number; z: number;
  fx: number; fy: number; fz: number;
  ux: number; uy: number; uz: number;
}

export interface AudioFrame {
  active: boolean;
  /** Camera is attached to the local tank; false for a free director camera. */
  localAttached: boolean;
  local: Tank;
  command: TankCommand;
  world: World;
  listener: AudioListener;
}

export type UiSound =
  | 'click' | 'hover' | 'select' | 'error' | 'ready'
  | 'countdown' | 'start' | 'win' | 'lose' | 'join' | 'leave';

interface EngineLoop {
  a: OscillatorNode;
  b: OscillatorNode;
  filter: BiquadFilterNode;
  gain: GainNode;
  panner?: PannerNode;
}

interface RotorLoop {
  osc: OscillatorNode;
  lfo: OscillatorNode;
  lfoGain: GainNode;
  filter: BiquadFilterNode;
  gain: GainNode;
  panner: PannerNode;
}

interface MissileLoop {
  noise: AudioBufferSourceNode;
  osc: OscillatorNode;
  noiseFilter: BiquadFilterNode;
  oscFilter: BiquadFilterNode;
  gain: GainNode;
  panner: PannerNode;
  prevDist: number;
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

interface RouteOpts {
  pos?: Vec3;
  ref?: number;
  max?: number;
  model?: PanningModelType;
  air?: boolean;
  coneDir?: Vec3;
  reverb?: number;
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
  private reverbSend: GainNode | null = null;
  private masterValue: number;
  private sfxValue: number;
  private hidden = false;
  private listener: AudioListener | null = null;

  private localEngine: EngineLoop | null = null;
  private localTread: NoiseLoop | null = null;
  private localServo: ServoLoop | null = null;
  private localRepair: ServoLoop | null = null;
  private volcano: NoiseLoop | null = null;
  private storm: NoiseLoop | null = null;
  private bomber: MissileLoop | null = null;
  private gateHum: NoiseLoop | null = null;

  private enemyEngines = new Map<number, EngineLoop>();
  private droneLoops = new Map<number, RotorLoop>();
  private missileLoops = new Map<number, MissileLoop>();
  private lastAt = new Map<string, number>();
  private blockPending = { n: 0, x: 0, y: 0, z: 0, wood: 0, metal: 0, stone: 0 };
  private chunkPending = { n: 0, x: 0, y: 0, z: 0, wood: 0, metal: 0, stone: 0 };
  private shellPrev = new Map<number, Vec3>();
  private flybyDone = new Set<number>();
  private liveFences = new Map<number, boolean>();
  private fencesSeeded = false;
  private selfDestructBeep = 0;
  private hoverAt = 0;
  private duckUntil = 0;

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
    this.buildReverb(ctx);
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

  private buildReverb(ctx: AudioContext): void {
    if (!this.master) return;
    const seconds = 1.5;
    const length = Math.floor(ctx.sampleRate * seconds);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let tail = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        // Slightly correlated noise plus a long exponential decay reads as a
        // broad outdoor slap rather than a small room.
        const white = Math.random() * 2 - 1;
        tail = tail * 0.55 + white * 0.45;
        data[i] = tail * Math.pow(1 - t, 2.6) * (ch === 0 ? 0.92 : 1);
      }
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    const send = ctx.createGain();
    send.gain.value = 1;
    send.connect(convolver);
    convolver.connect(wet);
    wet.connect(this.master);
    this.reverbSend = send;
  }

  private distanceTo(pos: Vec3): number {
    const l = this.listener;
    if (!l) return 0;
    return Math.hypot(pos[0] - l.x, pos[1] - l.y, pos[2] - l.z);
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

  /**
   * Route a finished synth voice to the SFX bus. Positional voices gain air
   * absorption (distance darkens them), an HRTF panner, an optional directional
   * cone, and a synthesized arena reverb send.
   */
  private route(node: AudioNode, opts: RouteOpts = {}): AudioNode[] {
    const ctx = this.ctx;
    const sfx = this.sfx;
    if (!ctx || !sfx) return [];
    const extras: AudioNode[] = [];
    let tail: AudioNode = node;
    let spatialTail: AudioNode = node;

    if (opts.pos) {
      if (opts.air !== false) {
        const d = this.distanceTo(opts.pos);
        if (d > 14) {
          const air = ctx.createBiquadFilter();
          air.type = 'lowpass';
          air.frequency.value = clamp(17000 * Math.exp(-d / 85), 600, 17000);
          air.Q.value = 0.4;
          tail.connect(air);
          tail = air;
          extras.push(air);
        }
      }
      const p = this.panner(opts.pos, opts.ref ?? 12, opts.max ?? 260, opts.model ?? 'HRTF');
      if (opts.coneDir) {
        const d = opts.coneDir;
        if (typeof p.orientationX !== 'undefined') {
          p.orientationX.value = d[0];
          p.orientationY.value = d[1];
          p.orientationZ.value = d[2];
        } else {
          p.setOrientation(d[0], d[1], d[2]);
        }
        p.coneInnerAngle = 70;
        p.coneOuterAngle = 165;
        p.coneOuterGain = 0.3;
      }
      tail.connect(p);
      p.connect(sfx);
      spatialTail = p;
      extras.push(p);
    } else {
      tail.connect(sfx);
    }

    if (opts.reverb && this.reverbSend) {
      const send = ctx.createGain();
      send.gain.value = opts.reverb;
      spatialTail.connect(send);
      send.connect(this.reverbSend);
      extras.push(send);
    }
    return extras;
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
      air?: boolean;
      cone?: Vec3;
      reverb?: number;
      filter?: { type: BiquadFilterType; freq: number; q?: number };
    } = {},
  ): void {
    const ctx = this.ctx;
    if (!ctx || peak <= 0 || this.hidden) return;
    if (opts.pos && this.distanceTo(opts.pos) > (opts.max ?? 260) * 1.1) return;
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
    const extras = this.route(out, {
      pos: opts.pos,
      ref: opts.ref ?? 12,
      max: opts.max ?? 260,
      air: opts.air,
      coneDir: opts.cone,
      reverb: opts.reverb,
    });
    o.start(t);
    o.stop(t + dur + 0.03);
    o.onended = () => {
      try {
        o.disconnect();
        g.disconnect();
        out.disconnect();
        for (const extra of extras) extra.disconnect();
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
      air?: boolean;
      cone?: Vec3;
      reverb?: number;
    },
  ): void {
    const ctx = this.ctx;
    const buffer = this.noiseBuffer;
    if (!ctx || !buffer || peak <= 0 || this.hidden) return;
    if (opts.pos && this.distanceTo(opts.pos) > (opts.max ?? 260) * 1.1) return;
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
    const extras = this.route(g, {
      pos: opts.pos,
      ref: opts.ref ?? 12,
      max: opts.max ?? 260,
      model: opts.model ?? 'HRTF',
      air: opts.air,
      coneDir: opts.cone,
      reverb: opts.reverb,
    });
    src.start(t);
    src.stop(t + dur + 0.03);
    src.onended = () => {
      try {
        src.disconnect();
        f.disconnect();
        g.disconnect();
        for (const extra of extras) extra.disconnect();
      } catch { /* already gone */ }
    };
  }

  private buildContinuousLoops(): void {
    const ctx = this.ctx;
    if (!ctx || !this.sfx || !this.noiseBuffer) return;
    this.localEngine = this.createEngineLoop();
    this.localTread = this.createNoiseLoop('bandpass', 700, 0.8, 0);
    this.localServo = this.createServoLoop();
    this.localRepair = this.createServoLoop(160);
    this.volcano = this.createNoiseLoop('lowpass', 95, 0.7, 0);
    this.storm = this.createNoiseLoop('highpass', 1300, 0.9, 0);
    this.gateHum = this.createNoiseLoop('bandpass', 105, 12, 0, [0, 1.2, 0]);
    this.setLoopGain(this.localEngine, 0);
    this.setLoopGain(this.localTread, 0);
    this.setLoopGain(this.localServo, 0);
    this.setLoopGain(this.localRepair, 0);
    this.setLoopGain(this.volcano, 0);
    this.setLoopGain(this.storm, 0);
    this.setLoopGain(this.gateHum, 0);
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

  private createNoiseLoop(
    type: BiquadFilterType,
    freq: number,
    q: number,
    initial: number,
    pos?: Vec3,
  ): NoiseLoop {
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
    let panner: PannerNode | undefined;
    if (pos) {
      panner = this.panner(pos, 10, 100);
      gain.connect(panner);
      panner.connect(this.sfx!);
    } else {
      gain.connect(this.sfx!);
    }
    source.start();
    return { source, filter, gain, panner };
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

  private createRotorLoop(pos: Vec3): RotorLoop {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = 185;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 760;
    filter.Q.value = 1.7;
    const mod = ctx.createGain();
    mod.gain.value = 0.5;
    const lfo = ctx.createOscillator();
    lfo.type = 'square';
    lfo.frequency.value = 21;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.46;
    lfo.connect(lfoGain);
    lfoGain.connect(mod.gain);
    osc.connect(filter);
    filter.connect(mod);
    const gain = ctx.createGain();
    gain.gain.value = 0;
    mod.connect(gain);
    const panner = this.panner(pos, 7, 150);
    gain.connect(panner);
    panner.connect(this.sfx!);
    osc.start();
    lfo.start();
    return { osc, lfo, lfoGain, filter, gain, panner };
  }

  private killRotor(loop: RotorLoop): void {
    try {
      loop.osc.stop();
      loop.lfo.stop();
      loop.osc.disconnect();
      loop.lfo.disconnect();
      loop.lfoGain.disconnect();
      loop.filter.disconnect();
      loop.gain.disconnect();
      loop.panner.disconnect();
    } catch { /* already gone */ }
  }

  private createMissileLoop(pos: Vec3): MissileLoop {
    const ctx = this.ctx!;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 1100;
    noiseFilter.Q.value = 0.9;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = 120;
    const oscFilter = ctx.createBiquadFilter();
    oscFilter.type = 'lowpass';
    oscFilter.frequency.value = 520;
    oscFilter.Q.value = 1.1;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    noise.connect(noiseFilter).connect(gain);
    osc.connect(oscFilter).connect(gain);
    const panner = this.panner(pos, 14, 220);
    gain.connect(panner);
    panner.connect(this.sfx!);
    noise.start();
    osc.start();
    return { noise, osc, noiseFilter, oscFilter, gain, panner, prevDist: 0 };
  }

  private killMissile(loop: MissileLoop): void {
    try {
      loop.noise.stop();
      loop.osc.stop();
      loop.noise.disconnect();
      loop.osc.disconnect();
      loop.noiseFilter.disconnect();
      loop.oscFilter.disconnect();
      loop.gain.disconnect();
      loop.panner.disconnect();
    } catch { /* already gone */ }
  }

  private setPannerPos(p: PannerNode, pos: Vec3, smooth = 0.03): void {
    const t = this.now();
    if (typeof p.positionX !== 'undefined') {
      p.positionX.setTargetAtTime(pos[0], t, smooth);
      p.positionY.setTargetAtTime(pos[1], t, smooth);
      p.positionZ.setTargetAtTime(pos[2], t, smooth);
    } else {
      p.setPosition(pos[0], pos[1], pos[2]);
    }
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
    this.listener = l;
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

  update(dt: number, frame: AudioFrame): void {
    if (!this.ctx) return;
    this.updateListener(frame.listener);
    const { active, localAttached, local, command, world } = frame;
    const now = this.ctx.currentTime;
    const speedRatio = clamp(Math.abs(local.speed) / Math.max(8, local.stats.topSpeed), 0, 1);
    const alive = active && localAttached && local.alive && world.bomber?.playerControlled !== true;

    this.flushBlocks();
    this.flushChunks();
    this.updateFences(world);
    this.updateShellFlybys(dt, world, active);

    if (localAttached && active && local.selfDestructTick !== null && local.selfDestructTick !== undefined) {
      const seconds = Math.max(0, Math.ceil((local.selfDestructTick - world.tick) / 60));
      if (seconds > 0 && seconds !== this.selfDestructBeep) {
        this.selfDestructBeep = seconds;
        this.tone(520 + (10 - Math.min(10, seconds)) * 38, 0.09, 0.03, { type: 'square' });
      }
    } else {
      this.selfDestructBeep = 0;
    }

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
      if (repairing) {
        this.localRepair.osc.frequency.setTargetAtTime(155, now, 0.2);
        if (this.can('repair', 240)) {
          const pos: Vec3 = [base.repairX, 0.3, base.repairZ];
          this.noiseBurst(0.06, 0.022, {
            type: 'highpass', freq: 2600, endFreq: 1200, pos, ref: 4, max: 30, air: false,
          });
          this.tone(980, 0.05, 0.012, { type: 'sine', endFreq: 1320, pos, ref: 4, max: 30, air: false });
        }
      }
    }

    // Nearby engines. Keep the nearest four mobile tanks to preserve spatial
    // awareness without turning a full TDM fight into a wall of oscillators.
    const selected: { id: number; tank: Tank; dist: number }[] = [];
    if (active) {
      for (const t of world.tanks) {
        if (!t.alive || t.stationary || (localAttached && t.id === local.id)) continue;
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

    this.updateDrones(active, world);
    this.updateMissiles(active, dt, world);
    this.updateGateHum(active, world);

    if (world.bomber?.alive && active) {
      const b = world.bomber;
      if (!this.bomber) {
        this.bomber = this.createMissileLoop([b.pos[0], b.pos[1], b.pos[2]]);
      }
      this.setPannerPos(this.bomber.panner, b.pos);
      // Same motor recipe as a missile, but lower and heavier so the aircraft
      // reads as a larger, slower engine overhead.
      const speed = Math.abs(b.speed);
      this.bomber.osc.frequency.setTargetAtTime(60 + speed * 0.85, now, 0.1);
      this.bomber.oscFilter.frequency.setTargetAtTime(380, now, 0.1);
      this.bomber.osc.detune.setTargetAtTime(0, now, 0.1);
      this.bomber.noiseFilter.frequency.setTargetAtTime(700 + speed * 5, now, 0.1);
      this.bomber.noise.playbackRate.setTargetAtTime(clamp(0.55 + speed / 110, 0.55, 1.4), now, 0.1);
      this.setLoopGain(this.bomber, b.playerControlled ? 0.02 : 0.038);
    } else if (this.bomber) {
      this.setLoopGain(this.bomber, 0);
    }

    if (this.volcano) {
      const state = world.volcano.state;
      const duck = now < this.duckUntil ? 0.45 : 1;
      const gain = state === 'erupt' ? 0.055 : state === 'rumble' ? 0.03 : state === 'cooldown' ? 0.012 : 0.006;
      this.setLoopGain(this.volcano, active ? gain * duck : 0);
    }
    if (this.storm) {
      const duck = now < this.duckUntil ? 0.45 : 1;
      this.setLoopGain(this.storm, active && world.stormUntil > world.tick ? 0.022 * duck : 0);
    }
  }

  private updateDrones(active: boolean, world: World): void {
    const l = this.listener;
    if (!l) return;
    const now = this.now();
    const chosen: { id: number; x: number; y: number; z: number; dist: number }[] = [];
    if (active) {
      for (const d of world.drones) {
        if (!d.alive || !d.active) continue;
        const dist = Math.hypot(d.x - l.x, d.y - l.y, d.z - l.z);
        if (dist > 130) continue;
        if (chosen.length < 3) {
          chosen.push({ id: d.id, x: d.x, y: d.y, z: d.z, dist });
        } else {
          let worst = 0;
          for (let i = 1; i < chosen.length; i++) if (chosen[i].dist > chosen[worst].dist) worst = i;
          if (dist < chosen[worst].dist) chosen[worst] = { id: d.id, x: d.x, y: d.y, z: d.z, dist };
        }
      }
    }
    for (const [id, loop] of this.droneLoops) {
      if (!chosen.some((c) => c.id === id)) {
        this.killRotor(loop);
        this.droneLoops.delete(id);
      }
    }
    for (const c of chosen) {
      let loop = this.droneLoops.get(c.id);
      if (!loop) {
        loop = this.createRotorLoop([c.x, c.y, c.z]);
        this.droneLoops.set(c.id, loop);
      }
      this.setPannerPos(loop.panner, [c.x, c.y, c.z]);
      loop.osc.frequency.setTargetAtTime(168 + (c.id % 6) * 7, now, 0.1);
      loop.filter.frequency.setTargetAtTime(700 + 80 / (1 + c.dist * 0.02), now, 0.1);
      this.setLoopGain(loop, 0.013);
    }
  }

  private updateMissiles(active: boolean, dt: number, world: World): void {
    const l = this.listener;
    if (!l) return;
    const now = this.now();
    const chosen: { id: number; x: number; y: number; z: number; speed: number; dist: number }[] = [];
    if (active) {
      for (const m of world.missiles) {
        if (!m.alive) continue;
        const dist = Math.hypot(m.pos[0] - l.x, m.pos[1] - l.y, m.pos[2] - l.z);
        if (dist > 170) continue;
        if (chosen.length < 3) {
          chosen.push({ id: m.id, x: m.pos[0], y: m.pos[1], z: m.pos[2], speed: m.speed, dist });
        } else {
          let worst = 0;
          for (let i = 1; i < chosen.length; i++) if (chosen[i].dist > chosen[worst].dist) worst = i;
          if (dist < chosen[worst].dist) {
            chosen[worst] = { id: m.id, x: m.pos[0], y: m.pos[1], z: m.pos[2], speed: m.speed, dist };
          }
        }
      }
    }
    for (const [id, loop] of this.missileLoops) {
      if (!chosen.some((c) => c.id === id)) {
        this.killMissile(loop);
        this.missileLoops.delete(id);
      }
    }
    for (const c of chosen) {
      let loop = this.missileLoops.get(c.id);
      if (!loop) {
        loop = this.createMissileLoop([c.x, c.y, c.z]);
        loop.prevDist = c.dist;
        this.missileLoops.set(c.id, loop);
      }
      this.setPannerPos(loop.panner, [c.x, c.y, c.z]);
      // Radial velocity gives a cheap Doppler cue: closing missiles rise in
      // pitch, outbound ones fall away.
      const radial = (c.dist - loop.prevDist) / Math.max(dt, 1 / 240);
      loop.prevDist = c.dist;
      const detune = clamp(-radial * 4.5, -480, 620);
      loop.osc.detune.setTargetAtTime(detune, now, 0.05);
      loop.osc.frequency.setTargetAtTime(92 + c.speed * 1.1, now, 0.08);
      loop.noise.playbackRate.setTargetAtTime(clamp(0.65 + c.speed / 80, 0.65, 1.7), now, 0.08);
      loop.noiseFilter.frequency.setTargetAtTime(900 + c.speed * 7, now, 0.08);
      this.setLoopGain(loop, 0.03);
    }
  }

  private updateGateHum(active: boolean, world: World): void {
    const hum = this.gateHum;
    if (!hum?.panner) return;
    const l = this.listener;
    if (!l || !active) {
      this.setLoopGain(hum, 0);
      return;
    }
    let best: { x: number; z: number; dist: number } | null = null;
    for (const f of world.fences) {
      if (f.kind === 'shield' || !fenceAlive(world, f)) continue;
      const x = (f.ax + f.bx) / 2;
      const z = (f.az + f.bz) / 2;
      const dist = Math.hypot(x - l.x, z - l.z);
      if (!best || dist < best.dist) best = { x, z, dist };
    }
    if (!best || best.dist > 90) {
      this.setLoopGain(hum, 0);
      return;
    }
    this.setPannerPos(hum.panner, [best.x, 1.2, best.z]);
    hum.filter.frequency.setTargetAtTime(96 + (1 - best.dist / 90) * 26, this.now(), 0.12);
    this.setLoopGain(hum, this.now() < this.duckUntil ? 0.009 : 0.02);
  }

  private updateFences(world: World): void {
    const seen = new Set<number>();
    for (const f of world.fences) {
      seen.add(f.id);
      const alive = fenceAlive(world, f);
      const prev = this.liveFences.get(f.id);
      this.liveFences.set(f.id, alive);
      if (!this.fencesSeeded) continue;
      const pos: Vec3 = [(f.ax + f.bx) / 2, 1.2, (f.az + f.bz) / 2];
      if (prev === true && !alive) this.fenceBreak(pos, f.kind === 'shield');
      else if (prev === undefined && alive && f.kind === 'shield') this.shieldDeploy(pos);
    }
    for (const id of this.liveFences.keys()) if (!seen.has(id)) this.liveFences.delete(id);
    this.fencesSeeded = true;
  }

  private updateShellFlybys(dt: number, world: World, active: boolean): void {
    void dt;
    const l = this.listener;
    const seen = new Set<number>();
    for (const sh of world.shells) {
      seen.add(sh.id);
      const prev = this.shellPrev.get(sh.id);
      this.shellPrev.set(sh.id, [sh.pos[0], sh.pos[1], sh.pos[2]]);
      if (!l || !active || !prev || this.flybyDone.has(sh.id)) continue;
      const abx = sh.pos[0] - prev[0];
      const aby = sh.pos[1] - prev[1];
      const abz = sh.pos[2] - prev[2];
      const length2 = abx * abx + aby * aby + abz * abz;
      if (length2 < 0.01) continue;
      const t = clamp(
        ((l.x - prev[0]) * abx + (l.y - prev[1]) * aby + (l.z - prev[2]) * abz) / length2,
        0,
        1,
      );
      const px = prev[0] + abx * t;
      const py = prev[1] + aby * t;
      const pz = prev[2] + abz * t;
      const d = Math.hypot(px - l.x, py - l.y, pz - l.z);
      if (d > 3 && d < 16) {
        this.flybyDone.add(sh.id);
        this.shellWhizz([px, py, pz], d);
      }
    }
    for (const id of this.shellPrev.keys()) if (!seen.has(id)) this.shellPrev.delete(id);
    for (const id of this.flybyDone) if (!seen.has(id)) this.flybyDone.delete(id);
  }

  private flushBlocks(): void {
    const p = this.blockPending;
    if (p.n === 0 || !this.can('crunch', 40)) return;
    const total = p.n;
    const pos: Vec3 = [p.x / total, p.y / total, p.z / total];
    const intensity = Math.min(0.15, 0.022 + total * 0.006);
    const wood = p.wood / total;
    const stone = p.stone / total;
    const metal = p.metal / total;
    if (wood > 0.2) {
      this.noiseBurst(0.11, intensity * (0.65 + wood * 0.35), {
        type: 'bandpass', freq: 1050, endFreq: 260, q: 1.1, pos,
      });
      this.tone(128, 0.1, intensity * 0.35, { type: 'triangle', endFreq: 82, pos });
    }
    if (stone > 0.2) {
      this.noiseBurst(0.1, intensity * (0.75 + stone * 0.25), {
        type: 'lowpass', freq: 680, endFreq: 150, pos,
      });
    }
    if (metal > 0.2) {
      this.noiseBurst(0.08, intensity * (0.55 + metal * 0.3), {
        type: 'highpass', freq: 2200, endFreq: 650, pos,
      });
      this.tone(760 + metal * 260, 0.13, intensity * 0.42, {
        type: 'sine', endFreq: 430, pos, reverb: 0.12,
      });
    }
    p.n = 0;
    p.x = 0;
    p.y = 0;
    p.z = 0;
    p.wood = 0;
    p.metal = 0;
    p.stone = 0;
  }

  private flushChunks(): void {
    const p = this.chunkPending;
    if (p.n === 0 || !this.can('chunk', 110)) return;
    const total = p.n;
    const pos: Vec3 = [p.x / total, p.y / total, p.z / total];
    const intensity = Math.min(0.13, 0.02 + total * 0.009);
    const wood = p.wood / total;
    const stone = p.stone / total;
    const metal = p.metal / total;
    if (wood > 0.2) {
      this.noiseBurst(0.35, intensity, {
        type: 'bandpass', freq: 620, endFreq: 150, q: 0.8, pos, reverb: 0.2,
      });
      this.tone(112, 0.28, intensity * 0.4, { type: 'triangle', endFreq: 64, pos });
    }
    if (stone > 0.2) {
      this.noiseBurst(0.3, intensity * 0.9, {
        type: 'lowpass', freq: 420, endFreq: 90, pos, reverb: 0.28,
      });
    }
    if (metal > 0.2) {
      this.noiseBurst(0.24, intensity * 0.8, {
        type: 'bandpass', freq: 1700, endFreq: 480, q: 1, pos, reverb: 0.2,
      });
      this.tone(640, 0.3, intensity * 0.35, { type: 'sine', endFreq: 260, pos });
    }
    p.n = 0;
    p.x = 0;
    p.y = 0;
    p.z = 0;
    p.wood = 0;
    p.metal = 0;
    p.stone = 0;
  }

  private shellWhizz(pos: Vec3, dist: number): void {
    const near = clamp(1 - dist / 16, 0, 1);
    this.noiseBurst(0.12, 0.025 + near * 0.07, {
      type: 'highpass', freq: 2800, endFreq: 650, pos, ref: 2.5, max: 50, air: false,
    });
    this.tone(1750, 0.11, 0.012 + near * 0.02, {
      type: 'sine', endFreq: 880, pos, ref: 2.5, max: 50, air: false,
    });
  }

  private fenceBreak(pos: Vec3, shield: boolean): void {
    this.noiseBurst(0.32, shield ? 0.07 : 0.09, {
      type: 'bandpass', freq: 1700, endFreq: 220, q: 0.9, pos, reverb: 0.28,
    });
    this.tone(shield ? 280 : 150, 0.42, shield ? 0.055 : 0.07, {
      type: 'sawtooth', endFreq: 42, pos, filter: { type: 'lowpass', freq: 700 },
    });
    if (!shield) {
      this.noiseBurst(0.8, 0.06, { type: 'lowpass', freq: 320, endFreq: 60, pos, reverb: 0.35 });
    }
  }

  private shieldDeploy(pos: Vec3): void {
    this.tone(130, 0.38, 0.045, { type: 'sawtooth', endFreq: 560, pos });
    this.noiseBurst(0.35, 0.035, { type: 'bandpass', freq: 500, endFreq: 2400, q: 0.7, pos });
  }

  event(
    ev: SimEvent,
    localTankId: number,
    localTeam: number,
    winner: number | null,
    localAttached = true,
  ): void {
    if (!this.ctx) return;
    switch (ev.kind) {
      case 'fire':
        this.cannon(ev.pos, localAttached && ev.owner === localTankId, ev.dir);
        break;
      case 'defenseFire':
        this.tone(1150, 0.045, 0.035, { type: 'square', endFreq: 720, pos: ev.pos });
        break;
      case 'defenseVolley':
        this.beepSequence([880, 1040, 1280], 0.035, 0.025);
        break;
      case 'shellImpact':
        this.impact(ev.pos, ev.surface);
        break;
      case 'tankHit':
        this.tankHit(ev.pos, localAttached && ev.id === localTankId);
        break;
      case 'blockDestroyed': {
        const p = this.blockPending;
        p.n++;
        p.x += ev.pos[0];
        p.y += ev.pos[1];
        p.z += ev.pos[2];
        if (ev.material === 'wood') p.wood++;
        else if (ev.material === 'stone') p.stone++;
        else p.metal++;
        break;
      }
      case 'explosion':
        this.explosion(ev.pos, ev.source, ev.radius);
        break;
      case 'tankKilled':
        this.explosion(ev.pos, 'tank', 5);
        if (localAttached && ev.id === localTankId) this.deathTone();
        break;
      case 'selfDestructArmed':
        if (localAttached && ev.id === localTankId) this.warningBeeps(3);
        else this.tone(620, 0.12, 0.03, { type: 'square', pos: ev.pos });
        break;
      case 'kill':
        if (ev.what === 'missile') {
          this.noiseBurst(0.16, 0.07, { type: 'highpass', freq: 2600, endFreq: 700, reverb: 0.2 });
          this.tone(150, 0.2, 0.05, { type: 'sine', endFreq: 48 });
        } else {
          this.noiseBurst(0.5, 0.08, { type: 'lowpass', freq: 900, endFreq: 120, reverb: 0.4 });
          this.tone(70, 0.55, 0.05, { type: 'sine', endFreq: 30 });
        }
        break;
      case 'scanPing':
        this.ping(ev.pos, ev.owner === undefined || (localAttached && ev.owner === localTankId));
        break;
      case 'bomberInbound':
        this.siren(ev.pos);
        break;
      case 'superSpawn':
        this.superHorn(ev.pos);
        break;
      case 'volcanoRumble':
        this.noiseBurst(2.2, 0.05, { freq: 70, type: 'lowpass', max: 800, reverb: 0.5 });
        this.tone(33, 2.4, 0.035, { endFreq: 24, type: 'sine', reverb: 0.4 });
        break;
      case 'volcanoErupt':
        this.explosion([0, 3, 0], 'volcano', 30);
        this.noiseBurst(3.5, 0.08, { freq: 55, type: 'lowpass', max: 1000, reverb: 0.7 });
        break;
      case 'waveStart':
        this.cadence([262, 330, 392, 523], 0.14, 0.08);
        break;
      case 'waveCleared':
        this.cadence([523, 659, 784], 0.12, 0.07);
        break;
      case 'ionStorm':
        this.stormBurst();
        break;
      case 'radarDown':
        this.tone(320, 0.16, 0.05, { type: 'square', endFreq: 90, pos: ev.pos, max: 260, reverb: 0.2 });
        this.tone(120, 0.4, 0.04, { type: 'sawtooth', endFreq: 48, pos: ev.pos, max: 260 });
        break;
      case 'meteorInbound':
        this.tone(1400, 0.7, 0.045, { endFreq: 280, type: 'sine', pos: ev.pos, max: 400, reverb: 0.25 });
        break;
      case 'missileLock':
        if (localAttached && ev.targetId === localTankId) this.warningBeeps(2);
        else this.tone(980, 0.08, 0.018, { type: 'square', pos: ev.pos });
        break;
      case 'matchEnd':
        if (winner === localTeam) this.cadence([392, 523, 659, 784], 0.16, 0.09);
        else if (winner === null) this.cadence([330, 294, 247], 0.18, 0.07);
        else this.cadence([330, 277, 220], 0.18, 0.07);
        break;
      case 'bombTelegraph':
        this.tone(900, 0.6, 0.03, { endFreq: 220, type: 'sine', pos: ev.pos, max: 350, reverb: 0.15 });
        break;
      case 'powerupEarned': {
        const notes = ev.powerup === 'artillery' ? [440, 554, 659, 880]
          : ev.powerup === 'supertank' ? [220, 330, 440]
            : ev.powerup === 'bomber' ? [330, 392, 494]
              : [392, 523, 659];
        this.cadence(notes, 0.09, localAttached && ev.owner === localTankId ? 0.07 : 0.03);
        break;
      }
      case 'powerupUsed':
        if (ev.owner === undefined || (localAttached && ev.owner === localTankId)) {
          if (ev.powerup === 'missile') this.missileLaunch([0, 1, 0]);
          else if (ev.powerup === 'supertank') this.superHorn([0, 1, 0]);
          else if (ev.powerup === 'bomber') this.siren([0, 10, 0]);
        }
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
        this.noiseBurst(0.25, 0.025, { type: 'bandpass', freq: 900, endFreq: 1800, pos: ev.pos });
        break;
      case 'droneKilled':
        this.noiseBurst(0.12, 0.07, { type: 'bandpass', freq: 1400, endFreq: 500, pos: ev.pos });
        this.tone(180, 0.22, 0.025, { type: 'sawtooth', endFreq: 60, pos: ev.pos });
        break;
      case 'aiOrder':
        if (ev.team === localTeam) this.beepSequence(ev.order === 'defend' ? [330, 330] : [520, 660], 0.06, 0.03);
        break;
      case 'chunkDetached': {
        if (!ev.pos) break;
        const p = this.chunkPending;
        p.n++;
        p.x += ev.pos[0];
        p.y += ev.pos[1];
        p.z += ev.pos[2];
        if (ev.material === 'wood') p.wood++;
        else if (ev.material === 'stone') p.stone++;
        else p.metal++;
        break;
      }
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
      case 'hover': {
        const t = this.now() * 1000;
        if (t - this.hoverAt < 55) return;
        this.hoverAt = t;
        this.tone(1040, 0.025, 0.012, { type: 'sine' });
        break;
      }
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
      case 'join':
        this.beepSequence([440, 528, 660], 0.045, 0.024);
        break;
      case 'leave':
        this.beepSequence([440, 370, 294], 0.055, 0.02);
        break;
    }
  }

  private cannon(pos: Vec3, local: boolean, dir?: Vec3): void {
    const at = local ? undefined : pos;
    const cone = local ? undefined : dir;
    this.noiseBurst(0.13, local ? 0.22 : 0.09, {
      type: 'lowpass', freq: 2400, endFreq: 500, pos: at, ref: 18,
      cone, reverb: local ? 0.12 : 0.22,
    });
    this.tone(local ? 92 : 80, 0.18, local ? 0.18 : 0.07, {
      type: 'sine', endFreq: 42, pos: at, ref: 18, cone,
    });
    this.noiseBurst(0.035, local ? 0.06 : 0.025, {
      type: 'highpass', freq: 1800, pos: at, ref: 18, cone,
    });
  }

  private impact(pos: Vec3, surface?: 'tank' | 'structure' | 'fence' | 'ground'): void {
    if (!this.can('impact', 22)) return;
    if (surface === 'fence') {
      this.noiseBurst(0.1, 0.06, { type: 'highpass', freq: 3200, endFreq: 900, pos, reverb: 0.15 });
      this.tone(1450, 0.12, 0.03, { type: 'sawtooth', endFreq: 420, pos });
      return;
    }
    if (surface === 'tank') {
      // The dedicated tankHit event carries the destructive layer. Keep this
      // as a short debris tick so the two do not turn into a double ping.
      this.noiseBurst(0.06, 0.03, { type: 'bandpass', freq: 900, endFreq: 260, pos });
      return;
    }
    if (surface === 'structure') {
      this.noiseBurst(0.09, 0.07, { type: 'lowpass', freq: 900, endFreq: 220, pos });
      this.tone(220, 0.08, 0.03, { endFreq: 90, pos });
      return;
    }
    this.noiseBurst(0.08, 0.05, { type: 'lowpass', freq: 1100, endFreq: 260, pos });
    this.tone(150, 0.07, 0.02, { endFreq: 70, pos });
  }

  private tankHit(pos: Vec3, local: boolean): void {
    if (!this.can('tankHit', 55)) return;
    const peak = local ? 0.16 : 0.13;
    this.noiseBurst(0.22, peak, {
      type: 'bandpass', freq: 1900, endFreq: 260, q: 0.9, pos, reverb: 0.22,
    });
    this.tone(local ? 72 : 82, 0.28, peak * 0.9, {
      type: 'sine', endFreq: 32, pos, reverb: 0.18,
    });
    this.tone(430, 0.36, peak * 0.42, {
      type: 'triangle', endFreq: 130, pos,
      filter: { type: 'lowpass', freq: 1500 }, reverb: 0.15,
    });
    this.noiseBurst(0.1, peak * 0.65, {
      type: 'highpass', freq: 2800, endFreq: 900, pos,
    });
    this.noiseBurst(0.35, peak * 0.5, {
      type: 'lowpass', freq: 320, endFreq: 55, pos, reverb: 0.25,
    });
    if (local) {
      this.tone(65, 0.5, 0.05, { type: 'sawtooth', endFreq: 30, pos, reverb: 0.2 });
    }
  }

  private explosion(pos: Vec3, source: string, radius: number): void {
    const heavy = source === 'volcano' || source === 'meteor' || source === 'artillery'
      || source === 'bomb' || source === 'selfDestruct' || source === 'crush';
    const close = source === 'airburst' || source === 'drone' || source === 'caltrops';
    const buried = source === 'mine';
    const metal = source === 'caltrops' || source === 'drone';
    if (heavy) this.duckUntil = Math.max(this.duckUntil, this.now() + 1.2);
    const dur = heavy ? 1.1 : close ? 0.22 : 0.55;
    const peak = clamp((heavy ? 0.16 : close ? 0.07 : 0.11) + radius * 0.004, 0.05, 0.22);
    this.noiseBurst(dur, peak, {
      type: heavy ? 'lowpass' : metal ? 'highpass' : 'lowpass',
      freq: heavy ? 480 : buried ? 600 : metal ? 2600 : 1500,
      endFreq: heavy ? 60 : buried ? 90 : metal ? 700 : 180,
      pos, ref: heavy ? 22 : 14, max: heavy ? 500 : 280,
      reverb: heavy ? 0.5 : buried ? 0.12 : 0.2,
    });
    this.tone(heavy ? 46 : buried ? 55 : 72, dur * 0.9, peak * 0.7, {
      type: 'sine', endFreq: 22, pos, ref: heavy ? 22 : 14, max: heavy ? 500 : 280,
      reverb: heavy ? 0.4 : 0,
    });
    if (source === 'ammo' || source === 'volcano') {
      this.noiseBurst(dur * 1.2, peak * 0.45, { type: 'lowpass', freq: 300, endFreq: 80, pos, reverb: 0.35 });
    }
    if (metal) {
      this.noiseBurst(0.18, peak * 0.25, { type: 'bandpass', freq: 2200, endFreq: 700, pos });
    }
  }

  private missileLaunch(pos: Vec3): void {
    this.noiseBurst(0.45, 0.055, { type: 'bandpass', freq: 900, endFreq: 240, pos, max: 400, reverb: 0.2 });
    this.tone(160, 0.5, 0.035, { type: 'sawtooth', endFreq: 70, pos, max: 400 });
  }

  private siren(pos?: Vec3): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const start = ctx.currentTime;
    for (let i = 0; i < 4; i++) {
      const t = start + i * 0.18;
      const o = ctx.createOscillator();
      o.type = 'square';
      o.frequency.value = i % 2 ? 660 : 440;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.045, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g);
      const extras = this.route(g, { pos, ref: 10, max: 300 });
      o.start(t);
      o.stop(t + 0.17);
      o.onended = () => {
        try {
          o.disconnect();
          g.disconnect();
          for (const extra of extras) extra.disconnect();
        } catch { /* already gone */ }
      };
    }
  }

  private superHorn(pos?: Vec3): void {
    this.tone(70, 0.7, 0.07, {
      type: 'sawtooth', endFreq: 52, pos, filter: { type: 'lowpass', freq: 300 }, reverb: 0.25,
    });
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
