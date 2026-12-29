/**
 * Playable 3-Pass Optical Resonance Challenge + optional procedural Web Audio harmonic synth
 * for Choices B, C (3D WebGL2 concepts) and Choice D (2D Scientific Lab plates).
 * Lets the Creative Director actually *feel* tuning a 3D or 2D concept like a real instrument!
 */
export interface ChallengeStateSnapshot {
  active: boolean;
  passIndex: number;
  passCount: number;
  holdProgress: number;
  completed: boolean;
  audioOn: boolean;
}

export class MinigameConceptChallenge {
  private active = false;
  private passIndex = 1;
  private readonly passCount = 3;
  private holdSec = 0;
  private completed = false;
  private audioOn = false;
  private offsetA = 0;
  private offsetB = 0;

  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscMain: OscillatorNode | null = null;
  private oscHarm: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;

  constructor(private readonly onStateChange: (snap: ChallengeStateSnapshot) => void) {}

  isActive(): boolean {
    return this.active;
  }

  isAudioEnabled(): boolean {
    return this.audioOn;
  }

  start(): void {
    this.active = true;
    this.passIndex = 1;
    this.holdSec = 0;
    this.completed = false;
    this.rollPassOffsets(1);
    this.emit();
  }

  stop(): void {
    this.active = false;
    this.holdSec = 0;
    this.completed = false;
    this.offsetA = 0;
    this.offsetB = 0;
    this.silenceAudio();
    this.emit();
  }

  toggleAudio(): boolean {
    this.audioOn = !this.audioOn;
    if (this.audioOn) {
      this.ensureAudio();
      if (this.ctx?.state === 'suspended') void this.ctx.resume();
    } else {
      this.silenceAudio();
    }
    this.emit();
    return this.audioOn;
  }

  /** Applies subtle pass-specific dial offset during active Playable Challenge so each pass feels distinct. */
  mapDialInputs(tune01: number, tuneB01: number): [number, number] {
    if (!this.active || this.completed) return [tune01, tuneB01];
    const wrap = (v: number) => ((v % 1) + 1) % 1;
    return [wrap(tune01 + this.offsetA), wrap(tuneB01 + this.offsetB)];
  }

  /** Feeds frame lock01 (0..1) and dtSec into hold-to-lock progression & live Web Audio resonance. */
  tick(lock01: number, dtSec: number): void {
    if (this.audioOn && this.ctx && this.oscMain && this.oscHarm && this.filter && this.masterGain) {
      const now = this.ctx.currentTime;
      const baseHz = 146.83 + this.passIndex * 22; // D3-family warm harmonic
      const detune = (1 - lock01) * 18;
      this.oscMain.frequency.setTargetAtTime(baseHz, now, 0.08);
      this.oscHarm.frequency.setTargetAtTime(baseHz * 1.5 + detune, now, 0.08);
      this.filter.frequency.setTargetAtTime(340 + lock01 * 1250, now, 0.09);
      this.masterGain.gain.setTargetAtTime(0.028 + lock01 * 0.036, now, 0.1);
    }

    if (!this.active || this.completed) return;
    if (lock01 >= 0.88) {
      this.holdSec = Math.min(0.65, this.holdSec + dtSec);
      if (this.holdSec >= 0.65) {
        this.playLockChime(this.passIndex === this.passCount);
        if (this.passIndex >= this.passCount) {
          this.completed = true;
        } else {
          this.passIndex += 1;
          this.holdSec = 0;
          this.rollPassOffsets(this.passIndex);
        }
      }
      this.emit();
    } else if (this.holdSec > 0) {
      this.holdSec = Math.max(0, this.holdSec - dtSec * 1.4);
      this.emit();
    }
  }

  getSnapshot(): ChallengeStateSnapshot {
    return {
      active: this.active,
      passIndex: this.passIndex,
      passCount: this.passCount,
      holdProgress: Math.max(0, Math.min(1, this.holdSec / 0.65)),
      completed: this.completed,
      audioOn: this.audioOn,
    };
  }

  private rollPassOffsets(pass: number): void {
    const presets: Array<[number, number]> = [
      [0.14, -0.11],
      [-0.21, 0.18],
      [0.27, 0.22],
    ];
    const [oa, ob] = presets[(pass - 1) % presets.length];
    this.offsetA = oa;
    this.offsetB = ob;
  }

  private emit(): void {
    this.onStateChange(this.getSnapshot());
  }

  private ensureAudio(): void {
    if (this.ctx || typeof window === 'undefined') return;
    const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    const ctx = new AudioCtor();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;
    filter.Q.value = 2.4;

    const master = ctx.createGain();
    master.gain.value = 0.0001;

    const o1 = ctx.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = 146.83;

    const o2 = ctx.createOscillator();
    o2.type = 'triangle';
    o2.frequency.value = 220;
    const o2Gain = ctx.createGain();
    o2Gain.gain.value = 0.35;

    o1.connect(filter);
    o2.connect(o2Gain);
    o2Gain.connect(filter);
    filter.connect(master);
    master.connect(ctx.destination);
    o1.start();
    o2.start();

    this.ctx = ctx;
    this.filter = filter;
    this.masterGain = master;
    this.oscMain = o1;
    this.oscHarm = o2;
  }

  private playLockChime(finalPass: boolean): void {
    if (!this.audioOn || !this.ctx || !this.filter) return;
    const now = this.ctx.currentTime;
    const notes = finalPass ? [293.66, 440, 554.37, 739.99] : [293.66, 440, 587.33];
    notes.forEach((hz, i) => {
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hz, now + i * 0.05);
      g.gain.setValueAtTime(0.0001, now + i * 0.05);
      g.gain.linearRampToValueAtTime(0.06 / (i + 1), now + i * 0.05 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.9);
      osc.connect(g);
      g.connect(this.filter!);
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.95);
    });
  }

  private silenceAudio(): void {
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.12);
    }
  }

  dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.oscMain = null;
    this.oscHarm = null;
    this.filter = null;
  }
}
