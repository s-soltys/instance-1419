/**
 * Optional procedural Web Audio D-Lydian space-dream ambience for ?visualstudio=1.
 * Muted by default (respects autoplay policy); softly blooms when toggled via dock.
 * Zero external asset dependencies; responds smoothly to stage mood & Warmth H%.
 */
export class StudioAmbienceAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private lfoGain: GainNode | null = null;
  private dreamVoiceGain: GainNode | null = null;
  private enabled = false;
  private isDreamMode = false;
  private warmth01 = 0.9;

  isEnabled(): boolean {
    return this.enabled;
  }

  toggle(): boolean {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  setEnabled(next: boolean): void {
    if (this.enabled === next) return;
    this.enabled = next;
    if (next) {
      this.ensureGraph();
      if (this.ctx?.state === 'suspended') {
        void this.ctx.resume();
      }
      this.applyMix();
    } else if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.35);
    }
  }

  setMood(isDream: boolean, humanityPct: number): void {
    this.isDreamMode = isDream;
    this.warmth01 = Math.max(0, Math.min(1, humanityPct / 100));
    if (this.enabled) this.applyMix();
  }

  private ensureGraph(): void {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    this.masterGain = master;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;
    filter.Q.value = 0.85;
    this.filter = filter;

    // Gentle stereo feedback echo halo for cathedral/space depth
    const delayL = ctx.createDelay(1.0);
    const delayR = ctx.createDelay(1.0);
    delayL.delayTime.value = 0.31;
    delayR.delayTime.value = 0.47;
    const fbL = ctx.createGain();
    const fbR = ctx.createGain();
    fbL.gain.value = 0.34;
    fbR.gain.value = 0.34;
    const merger = ctx.createChannelMerger(2);

    filter.connect(master);
    filter.connect(delayL);
    filter.connect(delayR);
    delayL.connect(fbL);
    fbL.connect(delayR);
    delayR.connect(fbR);
    fbR.connect(delayL);
    delayL.connect(merger, 0, 0);
    delayR.connect(merger, 0, 1);

    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.38;
    merger.connect(wetGain);
    wetGain.connect(master);
    master.connect(ctx.destination);

    // Core deep warm foundation drone (D2 + A2 + E3, slight detuning)
    const coreNotes: Array<[number, OscillatorType, number]> = [
      [73.42, 'sine', 0.28],
      [73.54, 'triangle', 0.11],
      [110.0, 'sine', 0.2],
      [164.81, 'sine', 0.12],
    ];
    for (const [freq, type, level] of coreNotes) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.value = level;
      osc.connect(g);
      g.connect(filter);
      osc.start();
    }

    // Dream-stage Lydian shimmer layer (F#3 + C#4 + A4)
    const dreamBus = ctx.createGain();
    dreamBus.gain.value = 0.0;
    dreamBus.connect(filter);
    this.dreamVoiceGain = dreamBus;

    const dreamNotes: Array<[number, number]> = [
      [185.0, 0.14],
      [277.18, 0.09],
      [440.0, 0.055],
    ];
    for (const [freq, level] of dreamNotes) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.value = level;
      osc.connect(g);
      g.connect(dreamBus);
      osc.start();
    }

    // Slow breathing LFO gently sweeping the lowpass cutoff
    const lfo = ctx.createOscillator();
    const lfoG = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.09;
    lfoG.gain.value = 140;
    lfo.connect(lfoG);
    lfoG.connect(filter.frequency);
    lfo.start();
    this.lfoGain = lfoG;
  }

  private applyMix(): void {
    if (!this.ctx || !this.masterGain || !this.filter || !this.dreamVoiceGain || !this.lfoGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.16, now, 0.65);

    const baseCut = this.isDreamMode ? 760 : 420;
    const warmCut = baseCut + this.warmth01 * (this.isDreamMode ? 420 : 180);
    this.filter.frequency.setTargetAtTime(warmCut, now, 0.7);
    this.lfoGain.gain.setTargetAtTime(this.isDreamMode ? 210 : 100, now, 0.7);
    this.dreamVoiceGain.gain.setTargetAtTime(this.isDreamMode ? 0.85 : 0.18, now, 0.9);
  }

  dispose(): void {
    this.enabled = false;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.filter = null;
    this.lfoGain = null;
    this.dreamVoiceGain = null;
  }
}
