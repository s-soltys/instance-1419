import type { DreamRecordingSoundCue } from './types';

export type EndgameAudioCue =
  | 'tick'
  | 'choice_click'
  | 'plaque_etch'
  | 'frontier_pulse'
  | 'transmit_surge'
  | 'freeze_tick'
  | 'reply_bloom'
  | 'reply_flatline'
  | 'reply_drift';

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export class EndgameAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private subGain: GainNode | null = null;
  private subFilter: BiquadFilterNode | null = null;
  private shimmerGain: GainNode | null = null;
  private shimmerFilter: BiquadFilterNode | null = null;
  private warmGain: GainNode | null = null;
  private warmFilter: BiquadFilterNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private initialized = false;
  private disposed = false;
  private lastCueTime: Partial<Record<string, number>> = {};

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
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      if (!this.initialized && this.ctx) {
        this.buildBeds(this.ctx);
        this.initialized = true;
      }
    } catch {
      // ignore restricted audio contexts
    }
  }

  private buildBeds(ctx: AudioContext): void {
    const master = ctx.createGain();
    master.gain.value = this.enabled ? 0.24 : 0.0001;
    master.connect(ctx.destination);
    this.masterGain = master;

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

    const subFilter = ctx.createBiquadFilter();
    subFilter.type = 'lowpass';
    subFilter.frequency.value = 180;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.085;
    subFilter.connect(subGain);
    subGain.connect(master);

    for (const [idx, freq] of [48.99, 73.42, 97.99].entries()) {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.34 : 0.12;
      osc.connect(g);
      g.connect(subFilter);
      osc.start();
    }

    const airSrc = ctx.createBufferSource();
    airSrc.buffer = buffer;
    airSrc.loop = true;
    const airBand = ctx.createBiquadFilter();
    airBand.type = 'bandpass';
    airBand.frequency.value = 1650;
    airBand.Q.value = 0.7;
    const airGain = ctx.createGain();
    airGain.gain.value = 0.028;
    airSrc.connect(airBand);
    airBand.connect(airGain);
    airGain.connect(subGain);
    airSrc.start();

    this.subFilter = subFilter;
    this.subGain = subGain;

    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.value = 520;
    const warmGain = ctx.createGain();
    warmGain.gain.value = 0.001;
    warmFilter.connect(warmGain);
    warmGain.connect(master);

    for (const freq of [146.83, 220.0, 293.66, 369.99]) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = 0.15;
      osc.connect(g);
      g.connect(warmFilter);
      osc.start();
    }
    this.warmFilter = warmFilter;
    this.warmGain = warmGain;

    const shimmerFilter = ctx.createBiquadFilter();
    shimmerFilter.type = 'bandpass';
    shimmerFilter.frequency.value = 880;
    shimmerFilter.Q.value = 2.6;
    const shimmerGain = ctx.createGain();
    shimmerGain.gain.value = 0.001;
    shimmerFilter.connect(shimmerGain);
    shimmerGain.connect(master);

    for (const [idx, freq] of [440, 661.2, 880].entries()) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = idx === 1 ? 0.08 : 0.12;
      osc.connect(g);
      g.connect(shimmerFilter);
      osc.start();
    }
    this.shimmerFilter = shimmerFilter;
    this.shimmerGain = shimmerGain;
  }

  setAnomalyAmbience(shiftNorm: number, waveNorm: number, humanityNorm: number): void {
    if (!this.ctx || !this.initialized || this.disposed) return;
    const now = this.ctx.currentTime;
    const s = clamp01(shiftNorm);
    const w = clamp01(waveNorm);
    const h = clamp01(humanityNorm);

    if (this.subGain && this.subFilter) {
      this.subGain.gain.setTargetAtTime(0.06 + 0.05 * s, now, 0.25);
      this.subFilter.frequency.setTargetAtTime(140 + 180 * w, now, 0.25);
    }
    if (this.warmGain && this.warmFilter) {
      this.warmGain.gain.setTargetAtTime(0.015 + 0.06 * h, now, 0.3);
      this.warmFilter.frequency.setTargetAtTime(360 + 480 * h, now, 0.3);
    }
    if (this.shimmerGain && this.shimmerFilter) {
      this.shimmerGain.gain.setTargetAtTime(0.008 + 0.05 * s * (0.4 + 0.6 * w), now, 0.28);
      this.shimmerFilter.frequency.setTargetAtTime(520 + 680 * w, now, 0.28);
    }
  }

  playCue(cue: EndgameAudioCue, intensity = 0.7): void {
    if (!this.enabled || this.disposed) return;
    this.unlock();
    if (!this.ctx || !this.masterGain) return;

    const nowMs = performance.now();
    const minInterval = cue === 'tick' ? 90 : 120;
    if (nowMs - (this.lastCueTime[cue] ?? 0) < minInterval) return;
    this.lastCueTime[cue] = nowMs;

    const ctx = this.ctx;
    const master = this.masterGain;
    const t = ctx.currentTime;
    const amp = clamp01(intensity);

    switch (cue) {
      case 'tick':
        this.playTone(ctx, master, t, 840, 760, 0.04, 0.08 * amp, 'sine');
        break;
      case 'choice_click':
        this.playTone(ctx, master, t, 520, 680, 0.06, 0.1 * amp, 'triangle');
        break;
      case 'plaque_etch':
        this.playTone(ctx, master, t, 660, 880, 0.14, 0.11 * amp, 'sine');
        this.playTone(ctx, master, t + 0.06, 990, 990, 0.18, 0.07 * amp, 'sine');
        break;
      case 'frontier_pulse':
        this.playTone(ctx, master, t, 220, 260, 0.36, 0.09 * amp, 'sine');
        this.playTone(ctx, master, t + 0.04, 523.25, 493.88, 0.42, 0.05 * amp, 'sine');
        break;
      case 'transmit_surge':
        this.playTone(ctx, master, t, 146.83, 293.66, 0.9, 0.14 * amp, 'sine');
        this.playTone(ctx, master, t + 0.14, 440, 587.33, 1.0, 0.09 * amp, 'triangle');
        break;
      case 'freeze_tick':
        this.playTone(ctx, master, t, 1320, 1280, 0.03, 0.04 * amp, 'sine');
        break;
      case 'reply_bloom':
        this.playTone(ctx, master, t, 293.66, 293.66, 1.2, 0.12 * amp, 'sine');
        this.playTone(ctx, master, t + 0.22, 440, 440, 1.1, 0.09 * amp, 'sine');
        this.playTone(ctx, master, t + 0.46, 587.33, 587.33, 1.1, 0.08 * amp, 'sine');
        break;
      case 'reply_flatline':
        this.playTone(ctx, master, t, 880, 880, 0.08, 0.11 * amp, 'sine');
        this.playTone(ctx, master, t + 0.14, 440, 440, 0.12, 0.08 * amp, 'sine');
        break;
      case 'reply_drift':
        this.playTone(ctx, master, t, 246.94, 220, 0.95, 0.09 * amp, 'sine');
        this.playTone(ctx, master, t + 0.18, 329.63, 293.66, 0.9, 0.06 * amp, 'sine');
        break;
    }
  }

  playDreamRecordingPreview(soundCue: DreamRecordingSoundCue): void {
    if (!this.enabled || this.disposed) return;
    this.unlock();
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;
    const master = this.masterGain;
    const t = ctx.currentTime;

    if (soundCue === 'rec_rain_mug') {
      // Soft rain hiss + warm domestic triad
      this.playNoiseBurst(ctx, master, t, 0.85, 1900, 0.045);
      this.playTone(ctx, master, t + 0.05, 293.66, 293.66, 0.9, 0.09, 'sine');
      this.playTone(ctx, master, t + 0.14, 369.99, 369.99, 0.85, 0.07, 'sine');
    } else if (soundCue === 'rec_mirror_watch') {
      // Crisp wristwatch double-ticks + bright early-20s fifth
      for (let i = 0; i < 4; i++) {
        this.playTone(ctx, master, t + i * 0.22, 1680, 1420, 0.025, 0.06, 'triangle');
      }
      this.playTone(ctx, master, t + 0.08, 329.63, 329.63, 0.75, 0.08, 'sine');
    } else if (soundCue === 'rec_radiator_glasses') {
      // Cast-iron radiator metallic clicks + gentle low bedside chord
      this.playTone(ctx, master, t, 920, 480, 0.04, 0.08, 'square');
      this.playTone(ctx, master, t + 0.34, 860, 460, 0.04, 0.06, 'square');
      this.playTone(ctx, master, t + 0.05, 196.0, 196.0, 1.0, 0.09, 'sine');
      this.playTone(ctx, master, t + 0.18, 246.94, 246.94, 0.9, 0.06, 'sine');
    } else {
      // Distant tram bell + golden sunlit chord
      this.playTone(ctx, master, t, 1046.5, 1046.5, 0.45, 0.07, 'sine');
      this.playTone(ctx, master, t + 0.12, 1318.5, 1318.5, 0.55, 0.06, 'sine');
      this.playTone(ctx, master, t + 0.2, 349.23, 349.23, 0.8, 0.07, 'sine');
    }
  }

  playTransmissionSwell(durationSec: number, warmth01: number): void {
    if (!this.enabled || this.disposed) return;
    this.unlock();
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const dur = Math.max(0.8, Math.min(2.4, durationSec));
    const w = clamp01(warmth01);
    this.playTone(ctx, this.masterGain, t, 220, 440, dur, 0.09, 'sine');
    if (w >= 0.3) {
      this.playTone(ctx, this.masterGain, t + 0.12, 293.66, 369.99, dur * 0.9, 0.08 * w, 'sine');
    }
  }

  /**
   * Slow-attack, long-decay Kubrickian harmonic interval triggered once per step (I-IV)
   * across a 36-40s slow-reveal transmission.
   */
  playOdysseyStepTone(
    stepNum: 1 | 2 | 3 | 4,
    replyState: 'responded' | 'silent_archive' | 'warm_drift'
  ): void {
    if (!this.enabled || this.disposed) return;
    this.unlock();
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;
    const master = this.masterGain;
    const t = ctx.currentTime;

    if (replyState === 'silent_archive') {
      if (stepNum === 1) {
        this.playSlowBell(ctx, master, t, 880, 0.05, 0.9, 0.06);
      }
      return;
    }

    if (replyState === 'warm_drift') {
      if (stepNum === 3) {
        this.playSlowBell(ctx, master, t, 246.94, 0.42, 2.8, 0.075);
        this.playSlowBell(ctx, master, t + 0.25, 196.0, 0.48, 3.0, 0.065);
      }
      return;
    }

    // Responded: solemn ascending cathedral/crystalline intervals across I -> IV
    const pairs: Record<1 | 2 | 3 | 4, [number, number, number]> = {
      1: [146.83, 293.66, 440.0], // D3 + D4 + A4
      2: [164.81, 329.63, 493.88], // E3 + E4 + B4
      3: [196.0, 392.0, 587.33], // G3 + G4 + D5
      4: [220.0, 440.0, 659.25], // A3 + A4 + E5
    };
    const [bass, mid, over] = pairs[stepNum];
    this.playSlowBell(ctx, master, t, bass, 0.42, 3.4, 0.075);
    this.playSlowBell(ctx, master, t + 0.14, mid, 0.38, 3.2, 0.06);
    this.playSlowBell(ctx, master, t + 0.34, over, 0.46, 3.5, 0.042);
  }

  private playSlowBell(
    ctx: AudioContext,
    dest: AudioNode,
    startTime: number,
    freq: number,
    attackSec: number,
    decaySec: number,
    peakGain: number
  ): void {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(peakGain, startTime + Math.max(0.03, attackSec));
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.2, attackSec + decaySec));
    osc.connect(g);
    g.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + attackSec + decaySec + 0.05);
  }

  private playTone(
    ctx: AudioContext,
    dest: AudioNode,
    startTime: number,
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    peakGain: number,
    type: OscillatorType
  ): void {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, startTime);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), startTime + durationSec);
    }
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, peakGain), startTime + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);
    osc.connect(g);
    g.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.02);
  }

  private playNoiseBurst(
    ctx: AudioContext,
    dest: AudioNode,
    startTime: number,
    durationSec: number,
    centerHz: number,
    peakGain: number
  ): void {
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = centerHz;
    filter.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(peakGain, startTime + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);
    src.connect(filter);
    filter.connect(g);
    g.connect(dest);
    src.start(startTime);
    src.stop(startTime + durationSec + 0.03);
  }

  dispose(): void {
    this.disposed = true;
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.initialized = false;
  }
}
