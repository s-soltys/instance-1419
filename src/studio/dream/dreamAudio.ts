import type { MemoryFlashSpec, RitualFrameTelemetry } from './types';

export type DreamAudioHintKind = 'hover' | 'ripple' | 'wipe' | 'lock' | 'flash' | 'overseer_ping';

export class DreamAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private warmGain: GainNode | null = null;
  private warmFilter: BiquadFilterNode | null = null;
  private spaceGain: GainNode | null = null;
  private spaceFilter: BiquadFilterNode | null = null;
  private overseerGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private initialized = false;
  private disposed = false;
  private lastHintTime: Partial<Record<DreamAudioHintKind, number>> = {};

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(next: boolean): void {
    this.enabled = next;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(next ? 0.24 : 0.0001, now, 0.08);
    }
    if (next) {
      this.unlock();
    }
  }

  unlock(): void {
    if (this.disposed || !this.enabled) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {
          // ignore autoplay rejections prior to gesture
        });
      }
      if (!this.initialized && this.ctx) {
        this.buildBeds(this.ctx);
        this.initialized = true;
      }
    } catch {
      // gracefully no-op in restricted environments
    }
  }

  private buildBeds(ctx: AudioContext): void {
    const master = ctx.createGain();
    master.gain.value = this.enabled ? 0.24 : 0.0001;
    master.connect(ctx.destination);
    this.masterGain = master;

    // Generate soft pink-ish noise buffer (2s looping)
    const length = Math.floor(ctx.sampleRate * 2);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.018) * 0.45;
    }
    this.noiseBuffer = buffer;

    // 1. Cold deep-space observatory sub-bed
    const spaceFilter = ctx.createBiquadFilter();
    spaceFilter.type = 'lowpass';
    spaceFilter.frequency.value = 220;
    const spaceGain = ctx.createGain();
    spaceGain.gain.value = 0.12;
    spaceFilter.connect(spaceGain);
    spaceGain.connect(master);

    const spaceFreqs = [55.0, 82.41, 110.2];
    for (let i = 0; i < spaceFreqs.length; i++) {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.value = spaceFreqs[i];
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.36 : 0.14;
      osc.connect(g);
      g.connect(spaceFilter);
      osc.start();
    }

    // Quiet interstellar air floor
    const spaceNoise = ctx.createBufferSource();
    spaceNoise.buffer = buffer;
    spaceNoise.loop = true;
    const spaceBand = ctx.createBiquadFilter();
    spaceBand.type = 'bandpass';
    spaceBand.frequency.value = 1850;
    spaceBand.Q.value = 0.7;
    const spaceNoiseGain = ctx.createGain();
    spaceNoiseGain.gain.value = 0.035;
    spaceNoise.connect(spaceBand);
    spaceBand.connect(spaceNoiseGain);
    spaceNoiseGain.connect(spaceGain);
    spaceNoise.start();

    this.spaceFilter = spaceFilter;
    this.spaceGain = spaceGain;

    // 2. Warm felt-harmonium dream bed (A2 + E3 + B3 + C#4 soft voicings)
    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.value = 540;
    warmFilter.Q.value = 0.9;
    const warmGain = ctx.createGain();
    warmGain.gain.value = 0.18;
    warmFilter.connect(warmGain);
    warmGain.connect(master);

    const warmFreqs = [110.0, 164.81, 246.94, 277.18];
    const warmAmps = [0.24, 0.2, 0.12, 0.09];
    for (let i = 0; i < warmFreqs.length; i++) {
      const osc = ctx.createOscillator();
      osc.type = i < 2 ? 'triangle' : 'sine';
      osc.frequency.value = warmFreqs[i];
      const g = ctx.createGain();
      g.gain.value = warmAmps[i];
      osc.connect(g);
      g.connect(warmFilter);
      osc.start();
    }

    // Subtle slow breathing LFO on warm filter cutoff
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.14;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 65;
    lfo.connect(lfoGain);
    lfoGain.connect(warmFilter.frequency);
    lfo.start();

    this.warmFilter = warmFilter;
    this.warmGain = warmGain;

    // 3. Clinical Overseer crystal carrier (silent until intrusion)
    const overseerGain = ctx.createGain();
    overseerGain.gain.value = 0.0001;
    overseerGain.connect(master);

    for (const freq of [440, 881.2]) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = freq < 500 ? 0.16 : 0.06;
      osc.connect(g);
      g.connect(overseerGain);
      osc.start();
    }
    this.overseerGain = overseerGain;
  }

  updateRitualTelemetry(telemetry: RitualFrameTelemetry, humanity: number, anomalyBleed: number): void {
    if (!this.ctx || !this.initialized || this.disposed) return;
    const now = this.ctx.currentTime;
    const hNorm = Math.max(0, Math.min(1, humanity / 100));
    const bleed = Math.max(0, Math.min(1, anomalyBleed / 100));
    const warmth = Math.max(0, Math.min(1, telemetry.audioWarmth));
    const tension = Math.max(0, Math.min(1, telemetry.audioTension));
    const sub = Math.max(0, Math.min(1, telemetry.audioSubmersion));

    if (this.warmGain && this.warmFilter) {
      const targetWarmGain = 0.03 + warmth * (0.12 + hNorm * 0.15);
      const targetWarmCutoff = Math.max(180, (240 + hNorm * 620) * (1 - sub * 0.55));
      this.warmGain.gain.setTargetAtTime(targetWarmGain, now, 0.18);
      this.warmFilter.frequency.setTargetAtTime(targetWarmCutoff, now, 0.18);
    }

    if (this.spaceGain && this.spaceFilter) {
      const targetSpaceGain = 0.04 + (1 - warmth) * 0.18 + bleed * 0.05;
      const targetSpaceCutoff = 160 + (1 - sub) * 260 + bleed * 180;
      this.spaceGain.gain.setTargetAtTime(targetSpaceGain, now, 0.18);
      this.spaceFilter.frequency.setTargetAtTime(targetSpaceCutoff, now, 0.18);
    }

    if (this.overseerGain) {
      const targetTension = Math.max(0.0001, tension * 0.12 + bleed * 0.025);
      this.overseerGain.gain.setTargetAtTime(targetTension, now, 0.16);
    }
  }

  updateWorldAmbience(humanity: number, anomalyBleed: number, overseerIntensity: number): void {
    if (!this.ctx || !this.initialized || this.disposed) return;
    const now = this.ctx.currentTime;
    const hNorm = Math.max(0, Math.min(1, humanity / 100));
    const bleed = Math.max(0, Math.min(1, anomalyBleed / 100));
    const ov = Math.max(0, Math.min(1, overseerIntensity));

    if (this.warmGain && this.warmFilter) {
      const targetWarmGain = (0.08 + hNorm * 0.18) * (1 - ov * 0.72);
      const targetWarmCutoff = 220 + hNorm * 680 * (1 - ov * 0.5);
      this.warmGain.gain.setTargetAtTime(Math.max(0.015, targetWarmGain), now, 0.15);
      this.warmFilter.frequency.setTargetAtTime(targetWarmCutoff, now, 0.15);
    }

    if (this.spaceGain && this.spaceFilter) {
      const targetSpaceGain = 0.04 + (1 - hNorm) * 0.1 + bleed * 0.08 + ov * 0.07;
      this.spaceGain.gain.setTargetAtTime(targetSpaceGain, now, 0.15);
      this.spaceFilter.frequency.setTargetAtTime(200 + bleed * 340 + ov * 240, now, 0.15);
    }

    if (this.overseerGain) {
      this.overseerGain.gain.setTargetAtTime(Math.max(0.0001, ov * 0.17 + bleed * 0.02), now, 0.12);
    }
  }

  playHint(kind: DreamAudioHintKind, intensity = 0.7): void {
    if (!this.enabled || this.disposed) return;
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ctx.state !== 'running') return;

    const nowMs = performance.now();
    const minCooldownMs = kind === 'wipe' ? 110 : kind === 'hover' ? 140 : kind === 'ripple' ? 95 : 180;
    const prev = this.lastHintTime[kind] ?? 0;
    if (nowMs - prev < minCooldownMs) return;
    this.lastHintTime[kind] = nowMs;

    const ctx = this.ctx;
    const t = ctx.currentTime;
    const amp = Math.max(0.1, Math.min(1, intensity));

    if (kind === 'hover') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528 + Math.random() * 60, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055 * amp, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.15);
      return;
    }

    if (kind === 'ripple') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(280 + Math.random() * 80, t);
      osc.frequency.exponentialRampToValueAtTime(490 + Math.random() * 90, t + 0.2);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.075 * amp, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.3);
      return;
    }

    if (kind === 'wipe' && this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(920 + Math.random() * 380, t);
      bp.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.09 * amp, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      src.start(t, Math.random() * 1.2, 0.16);
      return;
    }

    if (kind === 'lock') {
      for (const [idx, freq] of [293.66, 440.0].entries()) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        const start = t + idx * 0.075;
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.09 * amp, start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.52);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(start);
        osc.stop(start + 0.55);
      }
      return;
    }

    if (kind === 'overseer_ping') {
      for (const [idx, freq] of [1318.5, 987.77].entries()) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        const start = t + idx * 0.095;
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.09 * amp, start + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(start);
        osc.stop(start + 0.16);
      }
      return;
    }

    // 'flash': wistful nostalgic warm chord swell
    for (const [idx, freq] of [220.0, 329.63, 493.88].entries()) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime((0.08 - idx * 0.016) * amp, t + 0.09);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 1.2);
    }
  }

  playMemoryFlashCue(cue: MemoryFlashSpec['audioCue']): void {
    if (!this.enabled || this.disposed) return;
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ctx.state !== 'running') return;

    const ctx = this.ctx;
    const t = ctx.currentTime;

    if (cue === 'clinic_chime') {
      for (const [idx, freq] of [783.99, 659.25].entries()) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        const start = t + idx * 0.19;
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.095, start + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.72);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(start);
        osc.stop(start + 0.75);
      }
      return;
    }

    if (cue === 'radiator_tick') {
      for (const offset of [0, 0.16, 0.37]) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1680 - offset * 280, t + offset);
        osc.frequency.exponentialRampToValueAtTime(420, t + offset + 0.045);
        g.gain.setValueAtTime(0.0001, t + offset);
        g.gain.linearRampToValueAtTime(0.09, t + offset + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.06);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(t + offset);
        osc.stop(t + offset + 0.07);
      }
      return;
    }

    if (cue === 'kettle_hum') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, t);
      osc.frequency.linearRampToValueAtTime(475, t + 0.85);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.065, t + 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.05);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 1.1);
      return;
    }

    if ((cue === 'rain_gutter' || cue === 'train_glass' || cue === 'archive_static') && this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = cue === 'train_glass' ? 'lowpass' : 'bandpass';
      filter.frequency.setValueAtTime(cue === 'train_glass' ? 185 : cue === 'rain_gutter' ? 1550 : 2100, t);
      filter.Q.value = cue === 'train_glass' ? 0.8 : 1.4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(cue === 'train_glass' ? 0.16 : 0.11, t + 0.18);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
      src.connect(filter);
      filter.connect(g);
      g.connect(this.masterGain);
      src.start(t, 0, 1.2);
    }

    this.playHint('flash', 0.65);
  }

  dispose(): void {
    this.disposed = true;
    if (this.ctx) {
      void this.ctx.close().catch(() => {
        // ignore close errors
      });
      this.ctx = null;
    }
    this.masterGain = null;
    this.warmGain = null;
    this.warmFilter = null;
    this.spaceGain = null;
    this.spaceFilter = null;
    this.overseerGain = null;
    this.initialized = false;
  }
}
