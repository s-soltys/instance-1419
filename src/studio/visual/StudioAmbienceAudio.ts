import type { EerieFilterId } from './types';

/**
 * Optional procedural Web Audio D-Lydian space-dream soundscape for ?visualstudio=1.
 * Muted by default (respects autoplay policy); softly blooms when toggled via dock.
 * Zero external asset dependencies; responds smoothly to stage mood, active psychedelic
 * filter, Warmth H%, and interactive studio cues (Memory Pulse, Prune Dissolve, Aperture).
 */
export class StudioAmbienceAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private dreamVoiceGain: GainNode | null = null;
  private shimmerVoiceGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBins: Uint8Array<ArrayBuffer> | null = null;
  private smoothedEnergy = 0;
  private enabled = false;
  private isDreamMode = false;
  private warmth01 = 0.9;
  private filterId: EerieFilterId = 'oneiric_mikoshi';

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

  setFilter(filterId: EerieFilterId): void {
    this.filterId = filterId;
    if (this.enabled) this.applyMix();
  }

  /** Smoothed real-time 0..1 spectral energy from the procedural soundscape for acoustic-visual synesthesia. */
  getAudioEnergy(): number {
    if (!this.enabled || !this.analyser || !this.freqBins) {
      this.smoothedEnergy *= 0.88;
      return this.smoothedEnergy;
    }
    this.analyser.getByteFrequencyData(this.freqBins);
    let sum = 0;
    const n = Math.min(18, this.freqBins.length);
    for (let i = 0; i < n; i++) sum += this.freqBins[i];
    const raw = Math.min(1, sum / (n * 115));
    this.smoothedEnergy += (raw - this.smoothedEnergy) * 0.22;
    return this.smoothedEnergy;
  }

  /** Resonant D-Lydian harmonic swell triggered by ✦ Memory Pulse (silent if ambience muted). */
  playMemoryPulse(warmthPct: number): void {
    if (!this.enabled || !this.ctx || !this.filter) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const h = Math.max(0, Math.min(1, warmthPct / 100));
    const freqs = h > 0.45 ? [293.66, 440.0, 554.37, 739.99] : [293.66, 392.0, 523.25, 659.25];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f * 0.994, now);
      osc.frequency.exponentialRampToValueAtTime(f, now + 0.25);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.055 / (idx + 1), now + 0.08 + idx * 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.4 + idx * 0.25);
      osc.connect(g);
      g.connect(this.filter!);
      osc.start(now);
      osc.stop(now + 3.0);
    });
  }

  /** Descending crystalline glass sigh triggered by ✂ Prune (-18% H) ritual. */
  playPruneDissolve(nextWarmthPct: number): void {
    if (!this.enabled || !this.ctx || !this.filter) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const base = 369.99 + (nextWarmthPct / 100) * 70;
    [base, base * 0.749, base * 0.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.14);
      osc.frequency.exponentialRampToValueAtTime(f * 0.89, now + 2.1 + idx * 0.14);
      g.gain.setValueAtTime(0.0001, now + idx * 0.14);
      g.gain.linearRampToValueAtTime(0.055, now + 0.22 + idx * 0.14);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.4 + idx * 0.14);
      osc.connect(g);
      g.connect(this.filter!);
      osc.start(now + idx * 0.14);
      osc.stop(now + 2.8 + idx * 0.14);
    });
  }

  /** Subtle mechanical Zeiss iris whir + soft detent click on Overseer Aperture Unseal. */
  playOpticalAperture(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const bp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(164, now + 0.9);
    osc.frequency.exponentialRampToValueAtTime(118, now + 1.45);
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(360, now);
    bp.Q.value = 3.2;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.045, now + 0.22);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);
    osc.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.65);
  }

  /** Deep gravitational sub-swell + rising relativistic overtone for ✦ Relativistic Flare. */
  playRelativisticFlare(): void {
    if (!this.enabled || !this.ctx || !this.filter) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const sub = ctx.createOscillator();
    const subG = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(55, now);
    sub.frequency.exponentialRampToValueAtTime(110, now + 2.8);
    sub.frequency.exponentialRampToValueAtTime(62, now + 4.0);
    subG.gain.setValueAtTime(0.0001, now);
    subG.gain.linearRampToValueAtTime(0.09, now + 2.4);
    subG.gain.exponentialRampToValueAtTime(0.0001, now + 4.1);
    sub.connect(subG);
    subG.connect(this.filter);
    sub.start(now);
    sub.stop(now + 4.2);

    const ring = ctx.createOscillator();
    const ringG = ctx.createGain();
    ring.type = 'triangle';
    ring.frequency.setValueAtTime(329.63, now + 2.1);
    ring.frequency.exponentialRampToValueAtTime(587.33, now + 3.2);
    ringG.gain.setValueAtTime(0.0001, now + 2.1);
    ringG.gain.linearRampToValueAtTime(0.045, now + 2.9);
    ringG.gain.exponentialRampToValueAtTime(0.0001, now + 4.1);
    ring.connect(ringG);
    ringG.connect(this.filter);
    ring.start(now + 2.1);
    ring.stop(now + 4.2);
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
    fbL.gain.value = 0.36;
    fbR.gain.value = 0.36;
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
    this.wetGain = wetGain;
    merger.connect(wetGain);
    wetGain.connect(master);
    if (typeof ctx.createAnalyser === 'function') {
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      master.connect(analyser);
      analyser.connect(ctx.destination);
      this.analyser = analyser;
      this.freqBins = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    } else {
      master.connect(ctx.destination);
    }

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

    for (const [freq, level] of [
      [185.0, 0.14],
      [277.18, 0.09],
      [440.0, 0.055],
    ] as const) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.value = level;
      osc.connect(g);
      g.connect(dreamBus);
      osc.start();
    }

    // High crystalline overtone halo modulated by psychedelic filter mood (E5 + G#5)
    const shimmerBus = ctx.createGain();
    shimmerBus.gain.value = 0.0;
    shimmerBus.connect(filter);
    this.shimmerVoiceGain = shimmerBus;

    for (const [freq, level] of [
      [659.25, 0.028],
      [830.61, 0.018],
    ] as const) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.value = level;
      osc.connect(g);
      g.connect(shimmerBus);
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
    this.lfo = lfo;
    this.lfoGain = lfoG;
  }

  private applyMix(): void {
    if (
      !this.ctx ||
      !this.masterGain ||
      !this.filter ||
      !this.dreamVoiceGain ||
      !this.shimmerVoiceGain ||
      !this.lfo ||
      !this.lfoGain ||
      !this.wetGain
    ) {
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.16, now, 0.65);

    // Filter-responsive timbre coloration inside 3D Dream Walks
    let cutBias = 0;
    let qVal = 0.85;
    let lfoHz = 0.09;
    let shimmerAmt = 0.0;
    let wetAmt = 0.38;
    if (this.isDreamMode) {
      if (this.filterId === 'oneiric_mikoshi') {
        cutBias = 140;
        qVal = 1.5;
        lfoHz = 0.12;
        shimmerAmt = 0.65;
        wetAmt = 0.48;
      } else if (this.filterId === 'impasto_reverie') {
        cutBias = -140;
        qVal = 0.7;
        lfoHz = 0.07;
        shimmerAmt = 0.15;
        wetAmt = 0.34;
      } else if (this.filterId === 'opaline_mirage') {
        cutBias = 280;
        qVal = 1.8;
        lfoHz = 0.14;
        shimmerAmt = 1.0;
        wetAmt = 0.52;
      } else if (this.filterId === 'lucid_palimpsest') {
        cutBias = 60;
        qVal = 1.2;
        lfoHz = 0.17;
        shimmerAmt = 0.5;
        wetAmt = 0.56;
      } else if (this.filterId === 'velvet_phosphene') {
        cutBias = -60;
        qVal = 1.9;
        lfoHz = 0.08;
        shimmerAmt = 0.42;
        wetAmt = 0.46;
      } else if (this.filterId === 'shimmer_refraction') {
        cutBias = 320;
        qVal = 2.2;
        lfoHz = 0.19;
        shimmerAmt = 0.95;
        wetAmt = 0.58;
      } else if (this.filterId === 'kintsugi_cyanotype') {
        cutBias = 80;
        qVal = 1.6;
        lfoHz = 0.06;
        shimmerAmt = 0.72;
        wetAmt = 0.44;
      } else if (this.filterId === 'abyssal_stargate') {
        cutBias = 190;
        qVal = 2.5;
        lfoHz = 0.15;
        shimmerAmt = 0.88;
        wetAmt = 0.62;
      } else if (this.filterId === 'melting_solarium') {
        cutBias = -80;
        qVal = 1.4;
        lfoHz = 0.13;
        shimmerAmt = 0.55;
        wetAmt = 0.52;
      } else if (this.filterId === 'bioluminescent_sumie') {
        cutBias = -110;
        qVal = 1.15;
        lfoHz = 0.065;
        shimmerAmt = 0.48;
        wetAmt = 0.58;
      } else if (this.filterId === 'stained_glass_caustics') {
        cutBias = 240;
        qVal = 1.9;
        lfoHz = 0.10;
        shimmerAmt = 0.92;
        wetAmt = 0.60;
      } else if (this.filterId === 'aerochrome_kirlian') {
        cutBias = 210;
        qVal = 2.3;
        lfoHz = 0.16;
        shimmerAmt = 0.82;
        wetAmt = 0.54;
      } else if (this.filterId === 'solar_risograph') {
        cutBias = -95;
        qVal = 1.05;
        lfoHz = 0.085;
        shimmerAmt = 0.34;
        wetAmt = 0.36;
      } else if (this.filterId === 'liquid_mercury') {
        cutBias = 290;
        qVal = 2.4;
        lfoHz = 0.11;
        shimmerAmt = 0.96;
        wetAmt = 0.62;
      } else if (this.filterId === 'ukiyoe_woodblock') {
        cutBias = -125;
        qVal = 0.95;
        lfoHz = 0.06;
        shimmerAmt = 0.24;
        wetAmt = 0.40;
      } else if (this.filterId === 'klimt_mosaic') {
        cutBias = 230;
        qVal = 2.0;
        lfoHz = 0.105;
        shimmerAmt = 0.94;
        wetAmt = 0.56;
      } else if (this.filterId === 'copperplate_etching') {
        cutBias = -150;
        qVal = 0.85;
        lfoHz = 0.055;
        shimmerAmt = 0.18;
        wetAmt = 0.34;
      } else if (this.filterId === 'turner_stormlight') {
        cutBias = 110;
        qVal = 1.65;
        lfoHz = 0.14;
        shimmerAmt = 0.78;
        wetAmt = 0.62;
      } else if (this.filterId === 'batik_silk') {
        cutBias = 40;
        qVal = 1.5;
        lfoHz = 0.095;
        shimmerAmt = 0.64;
        wetAmt = 0.50;
      } else if (this.filterId === 'thermal_aurora') {
        cutBias = 260;
        qVal = 2.6;
        lfoHz = 0.17;
        shimmerAmt = 0.96;
        wetAmt = 0.64;
      } else if (this.filterId === 'chagall_gouache') {
        cutBias = -45;
        qVal = 1.25;
        lfoHz = 0.085;
        shimmerAmt = 0.56;
        wetAmt = 0.54;
      } else if (this.filterId === 'prismatic_soapfilm') {
        cutBias = 310;
        qVal = 2.85;
        lfoHz = 0.19;
        shimmerAmt = 1.0;
        wetAmt = 0.66;
      } else if (this.filterId === 'ebru_marbling') {
        cutBias = 90;
        qVal = 1.8;
        lfoHz = 0.125;
        shimmerAmt = 0.74;
        wetAmt = 0.56;
      } else if (this.filterId === 'crystalline_borealis') {
        cutBias = 340;
        qVal = 3.0;
        lfoHz = 0.15;
        shimmerAmt = 1.0;
        wetAmt = 0.68;
      } else if (this.filterId === 'redon_pastel_velour') {
        cutBias = -140;
        qVal = 1.35;
        lfoHz = 0.08;
        shimmerAmt = 0.58;
        wetAmt = 0.62;
      } else if (this.filterId === 'cloisonne_enamel') {
        cutBias = 250; qVal = 2.65; lfoHz = 0.14; shimmerAmt = 0.94; wetAmt = 0.60;
      } else if (this.filterId === 'sophon_sky_circuit' || this.filterId === 'dimensional_foil_fold') {
        cutBias = 380; qVal = 3.2; lfoHz = 0.16; shimmerAmt = 1.0; wetAmt = 0.64;
      } else if (this.filterId === 'dune_spice_mirage') {
        cutBias = -180; qVal = 1.5; lfoHz = 0.07; shimmerAmt = 0.62; wetAmt = 0.54;
      } else if (this.filterId === 'solaris_liquid_prism' || this.filterId === 'shimmer_refraction_bloom') {
        cutBias = 190; qVal = 2.4; lfoHz = 0.11; shimmerAmt = 0.96; wetAmt = 0.70;
      } else if (this.filterId === 'arrival_ink_wash') {
        cutBias = -210; qVal = 1.3; lfoHz = 0.06; shimmerAmt = 0.45; wetAmt = 0.72;
      } else if (this.filterId === 'gargantua_doppler_warp') {
        cutBias = -120; qVal = 2.8; lfoHz = 0.09; shimmerAmt = 0.84; wetAmt = 0.76;
      }
    }

    const baseCut = this.isDreamMode ? 740 + cutBias : 420;
    const warmCut = Math.max(220, baseCut + this.warmth01 * (this.isDreamMode ? 420 : 180));
    this.filter.frequency.setTargetAtTime(warmCut, now, 0.7);
    this.filter.Q.setTargetAtTime(qVal, now, 0.7);
    this.lfo.frequency.setTargetAtTime(lfoHz, now, 0.7);
    this.lfoGain.gain.setTargetAtTime(this.isDreamMode ? 210 : 100, now, 0.7);
    this.dreamVoiceGain.gain.setTargetAtTime(this.isDreamMode ? 0.85 : 0.18, now, 0.9);
    this.shimmerVoiceGain.gain.setTargetAtTime(this.isDreamMode ? shimmerAmt : 0.0, now, 0.9);
    this.wetGain.gain.setTargetAtTime(wetAmt, now, 0.8);
  }

  dispose(): void {
    this.enabled = false;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.filter = null;
    this.lfo = null;
    this.lfoGain = null;
    this.dreamVoiceGain = null;
    this.shimmerVoiceGain = null;
    this.wetGain = null;
    this.analyser = null;
    this.freqBins = null;
    this.smoothedEnergy = 0;
  }
}
