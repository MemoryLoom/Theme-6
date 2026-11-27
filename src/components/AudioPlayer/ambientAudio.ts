/**
 * Background music engine.
 * - With a configured file: loops it through an <audio> element with smooth volume fades.
 * - Without one: plays a soft, generated tanpura drone (Pa · Sa · Sa · low Sa) so the experience still has sound.
 * Never starts without a user gesture.
 */
type Mode = 'file' | 'drone';

export class AmbientAudio {
  private mode: Mode;
  private el?: HTMLAudioElement;
  private ctx?: AudioContext;
  private master?: GainNode;
  private bus?: AudioNode;
  private timer?: number;
  private nextTime = 0;
  private step = 0;
  private fadeRaf = 0;
  private targetVolume: number;
  playing = false;
  muted = false;

  constructor(src: string | null, volume: number) {
    this.mode = src ? 'file' : 'drone';
    this.targetVolume = volume;
    if (src) {
      this.el = new Audio(src);
      this.el.loop = true;
      this.el.preload = 'none';
      this.el.volume = 0;
    }
  }

  async play() {
    if (this.playing) return;
    this.playing = true;
    if (this.mode === 'file' && this.el) {
      try {
        await this.el.play();
      } catch {
        this.playing = false;
        return;
      }
    } else {
      this.ensureContext();
      await this.ctx!.resume();
      this.nextTime = this.ctx!.currentTime + 0.1;
      this.schedule();
    }
    this.fadeTo(this.muted ? 0 : this.targetVolume, 2400);
  }

  pause() {
    if (!this.playing) return;
    this.playing = false;
    this.fadeTo(0, 900, () => {
      if (this.playing) return;
      if (this.el) this.el.pause();
      if (this.timer) window.clearTimeout(this.timer);
      this.ctx?.suspend();
    });
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.playing) this.fadeTo(muted ? 0 : this.targetVolume, 700);
  }

  destroy() {
    this.playing = false;
    cancelAnimationFrame(this.fadeRaf);
    if (this.timer) window.clearTimeout(this.timer);
    this.el?.pause();
    this.ctx?.close();
  }

  // ── internals ──────────────────────────────────────────────

  private get volume() {
    return this.mode === 'file' ? this.el!.volume : this.master?.gain.value ?? 0;
  }

  private set volume(v: number) {
    const clamped = Math.max(0, Math.min(1, v));
    if (this.mode === 'file' && this.el) this.el.volume = clamped;
    else if (this.master && this.ctx) this.master.gain.setValueAtTime(clamped * 0.55, this.ctx.currentTime);
  }

  private fadeTo(target: number, ms: number, done?: () => void) {
    cancelAnimationFrame(this.fadeRaf);
    const from = this.mode === 'file' ? this.volume : this.volume / 0.55;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      this.volume = from + (target - from) * eased;
      if (t < 1) this.fadeRaf = requestAnimationFrame(tick);
      else done?.();
    };
    this.fadeRaf = requestAnimationFrame(tick);
  }

  private ensureContext() {
    if (this.ctx) return;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const master = ctx.createGain();
    master.gain.value = 0;

    // Warm low-pass + generated hall reverb
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 2400;
    tone.Q.value = 0.4;

    const reverb = ctx.createConvolver();
    const len = ctx.sampleRate * 3.2;
    const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = impulse.getChannelData(c);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    reverb.buffer = impulse;
    const wet = ctx.createGain();
    wet.gain.value = 0.45;
    const dry = ctx.createGain();
    dry.gain.value = 0.75;

    tone.connect(dry).connect(master);
    tone.connect(reverb).connect(wet).connect(master);
    master.connect(ctx.destination);

    this.ctx = ctx;
    this.master = master;
    this.bus = tone;
  }

  /** Lookahead scheduler for the tanpura cycle. */
  private schedule = () => {
    if (!this.ctx || !this.playing) return;
    const SA = 138.59; // C#3
    const cycle = [SA * 0.75, SA * 2, SA * 2, SA]; // Pa (low), Sa', Sa', Sa
    const gaps = [1.25, 1.25, 1.25, 1.9];
    while (this.nextTime < this.ctx.currentTime + 1.5) {
      this.pluck(cycle[this.step % 4], this.nextTime);
      this.nextTime += gaps[this.step % 4];
      this.step++;
    }
    this.timer = window.setTimeout(this.schedule, 400);
  };

  private pluck(freq: number, at: number) {
    const ctx = this.ctx!;
    const bus = this.bus!;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(0.16, at + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, at + 5.5);
    env.connect(bus);

    // Rich harmonic series with a slowly opening filter gives the "jawari" shimmer.
    const shimmer = ctx.createBiquadFilter();
    shimmer.type = 'bandpass';
    shimmer.Q.value = 1.2;
    shimmer.frequency.setValueAtTime(freq * 3, at);
    shimmer.frequency.exponentialRampToValueAtTime(freq * 9, at + 3.5);
    const shimmerGain = ctx.createGain();
    shimmerGain.gain.value = 0.5;
    shimmer.connect(shimmerGain).connect(env);

    for (let h = 1; h <= 10; h++) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq * h * (1 + (Math.random() - 0.5) * 0.0015);
      g.gain.value = 0.9 / Math.pow(h, 1.15);
      osc.connect(g);
      g.connect(env);
      if (h > 2) g.connect(shimmer);
      osc.start(at);
      osc.stop(at + 5.6);
    }
  }
}
