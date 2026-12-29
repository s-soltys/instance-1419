/**
 * Playable Gameplay Modes & Feel Prototyper for Minigame Studio (?minigamestudio=1).
 * 4 interactive loops (Free, 3-Pass, Chaotic Drift Pursuit, Syzygy Pulse Gate) + Zeiss Canvas2D HUD + Web Audio synth.
 */
export type GameplayModeId = 'free' | 'three_pass' | 'drift_pursuit' | 'pulse_rhythm';
export type PulseCaptureResult = 'perfect' | 'good' | 'miss' | 'ignored';
export type GameplayGrade = 'S' | 'A' | 'B' | '-';

export interface GameplayModeMeta { id: GameplayModeId; badge: string; label: string; shortDesc: string; }

export const GAMEPLAY_MODES: readonly GameplayModeMeta[] = [
  { id: 'free', badge: 'FREE', label: 'Free Inspect', shortDesc: 'Zero pressure — dial freely, inspect optics & shaders.' },
  { id: 'three_pass', badge: '3-PASS', label: '3-Pass Optical Lock', shortDesc: '3-stage calibration: hold resonance ≥86% for 0.65s per pass.' },
  { id: 'drift_pursuit', badge: 'DRIFT', label: '⚡ Chaotic Drift Pursuit', shortDesc: 'Track a quasi-periodic Lissajous signal to integrate stability 0→100%.' },
  { id: 'pulse_rhythm', badge: 'PULSE', label: '🎯 Syzygy Pulse Gate', shortDesc: 'Align ≥72% resonance & capture 4 inward pulses inside the golden aperture.' },
];

export interface GameplayLabSnapshot {
  mode: GameplayModeId; active: boolean; passIndex: number; passCount: number; progress01: number;
  pulsePhase01: number; pulseWindowOpen: boolean; combo: number; score: number; grade: GameplayGrade;
  completed: boolean; audioOn: boolean; burst01: number; statusLine: string;
  driftVx: number; driftVy: number; driftSpeed01: number; lastLock01: number;
}

interface LabRunState extends Omit<GameplayLabSnapshot, 'progress01' | 'pulseWindowOpen' | 'audioOn'> {
  holdSec: number; stability01: number; driftTime: number; driftA: number; driftB: number;
  midMilestone: boolean; trackSec: number; lockSum: number; captures: number;
  capturedCycle: boolean; cuePlayed: boolean; perfects: number; misses: number;
}

interface SynthNodes { ctx: AudioContext; master: GainNode; o1: OscillatorNode; o2: OscillatorNode; filter: BiquadFilterNode; }

const TAU = Math.PI * 2;
const PASS_HOLD = 0.65, PASS_LOCK = 0.86, PULSE_PERIOD = 2.4, PULSE_MIN = 0.78, PULSE_MAX = 0.96, PULSE_LOCK = 0.72;
const PASS_OFFSETS: ReadonlyArray<readonly [number, number]> = [[0.14, -0.11], [-0.21, 0.18], [0.27, 0.22]];
const PULSE_OFFSETS: ReadonlyArray<readonly [number, number]> = [[0, 0], [0.09, -0.07], [-0.08, 0.1], [0.11, 0.08]];
const PASS_CHORDS: readonly number[][] = [[293.66, 440, 587.33], [329.63, 493.88, 659.25], [293.66, 440, 554.37, 739.99]];
const PULSE_CHORDS: readonly number[][] = [
  [293.66, 440, 587.33], [329.63, 493.88, 659.25], [369.99, 554.37, 739.99], [293.66, 440, 554.37, 739.99, 880],
];
const clamp01 = (v: number): number => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0);
const wrap01 = (v: number): number => (Number.isFinite(v) ? ((v % 1) + 1) % 1 : 0);

const START_STATUS: Record<GameplayModeId, string> = {
  free: 'FREE INSPECT · DIAL FREELY & EXPLORE OPTICS',
  three_pass: 'PASS 1/3 · HOLD ≥86% RESONANCE FOR 0.65s',
  drift_pursuit: 'DRIFT PURSUIT · TRACK MOVING SIGNAL TO 100%',
  pulse_rhythm: 'SYZYGY PULSE · ALIGN ≥72% & HIT [SPACE] IN GOLDEN RING',
};

function makeRunState(mode: GameplayModeId): LabRunState {
  return {
    mode, active: mode !== 'free', passIndex: 1,
    passCount: mode === 'three_pass' ? 3 : mode === 'pulse_rhythm' ? 4 : mode === 'drift_pursuit' ? 1 : 0,
    holdSec: 0, stability01: 0, driftTime: 0, driftA: 0, driftB: 0, driftVx: 0, driftVy: 0,
    driftSpeed01: 0, midMilestone: false, trackSec: 0, lockSum: 0, pulsePhase01: 0, captures: 0,
    capturedCycle: false, cuePlayed: false, perfects: 0, misses: 0, combo: 0, score: 0,
    grade: mode === 'free' ? '-' : 'A', completed: false, burst01: 0, lastLock01: 0, statusLine: START_STATUS[mode],
  };
}

export class MinigameGameplayLab {
  private s: LabRunState = makeRunState('free');
  private audioOn = false;
  private synth: SynthNodes | null = null;

  private readonly onStateChange?: (snap: GameplayLabSnapshot) => void;

  constructor(onStateChange?: (snap: GameplayLabSnapshot) => void) { this.onStateChange = onStateChange; this.updateDriftOrbit(0); }

  getMode(): GameplayModeId { return this.s.mode; }
  isActive(): boolean { return this.s.active; }
  isAudioEnabled(): boolean { return this.audioOn; }
  stop(): void { this.startMode('free'); }

  startMode(mode: GameplayModeId): void {
    this.s = makeRunState(mode); this.updateDriftOrbit(0);
    if (!this.s.active && !this.audioOn) this.silenceAudio();
    this.emit();
  }

  toggleAudio(): boolean {
    this.audioOn = !this.audioOn;
    if (this.audioOn) { this.ensureAudio(); if (this.synth?.ctx.state === 'suspended') void this.synth.ctx.resume(); }
    else this.silenceAudio();
    this.emit(); return this.audioOn;
  }

  mapDialInputs(tuneA: number, tuneB: number): [number, number] {
    const s = this.s;
    if (!s.active || s.completed || s.mode === 'free') return [clamp01(tuneA), clamp01(tuneB)];
    if (s.mode === 'three_pass') {
      const [oa, ob] = PASS_OFFSETS[(s.passIndex - 1) % PASS_OFFSETS.length];
      return [wrap01(tuneA + oa), wrap01(tuneB + ob)];
    }
    if (s.mode === 'drift_pursuit') return [wrap01(tuneA - s.driftA), wrap01(tuneB - s.driftB)];
    const [pa, pb] = PULSE_OFFSETS[s.captures % PULSE_OFFSETS.length];
    return [wrap01(tuneA + pa), wrap01(tuneB + pb)];
  }

  triggerPulseCapture(): PulseCaptureResult {
    const s = this.s;
    if (s.mode !== 'pulse_rhythm' || !s.active || s.completed || s.capturedCycle) return 'ignored';
    const inWin = s.pulsePhase01 >= PULSE_MIN && s.pulsePhase01 <= PULSE_MAX;
    if (inWin && s.lastLock01 >= PULSE_LOCK) {
      const perfect = Math.abs(s.pulsePhase01 - 0.87) <= 0.045 && s.lastLock01 >= 0.82;
      s.capturedCycle = true; s.captures += 1; s.passIndex = Math.min(4, s.captures + 1);
      s.combo = Math.min(4, s.combo + 1); if (perfect) s.perfects += 1;
      s.score += (perfect ? 300 : 200) * s.combo; s.burst01 = 1;
      s.grade = s.misses === 0 && s.perfects >= 2 ? 'S' : s.misses <= 1 ? 'A' : 'B';
      this.playChime(PULSE_CHORDS[Math.min(3, s.combo - 1)], 0.062, s.captures >= 4 ? 1.05 : 0.72);
      if (s.captures >= 4) { s.completed = true; s.passIndex = 4; s.statusLine = `SYZYGY COMPLETE · ${s.score} PTS · GRADE ${s.grade}`; }
      else s.statusLine = `${perfect ? 'PERFECT' : 'GOOD'} CAPTURE ×${s.combo} · ${s.captures}/4 LOCKED`;
      this.emit(); return perfect ? 'perfect' : 'good';
    }
    s.combo = 0; s.misses += 1; s.grade = s.misses <= 1 ? 'A' : 'B';
    s.statusLine = !inWin ? 'MISS · WAIT FOR GOLDEN APERTURE WINDOW' : 'MISS · RAISE RESONANCE ≥72% FIRST';
    this.playChime([138.59, 123.47], 0.04, 0.22); this.emit(); return 'miss';
  }

  tick(lock01: number, dtSec: number): void {
    const s = this.s, dt = Number.isFinite(dtSec) && dtSec > 0 ? dtSec : 0, lock = clamp01(lock01), prevBurst = s.burst01;
    s.lastLock01 = lock;
    if (s.burst01 > 0) s.burst01 = Math.max(0, s.burst01 - dt * 1.85);
    this.updateAudio(lock);
    if (!s.active || s.completed) { if (prevBurst > 0) this.emit(); return; }
    if (s.mode === 'three_pass') this.tickThreePass(lock, dt);
    else if (s.mode === 'drift_pursuit') this.tickDriftPursuit(lock, dt);
    else if (s.mode === 'pulse_rhythm') this.tickPulseRhythm(lock, dt);
    this.emit();
  }

  getSnapshot(): GameplayLabSnapshot {
    const s = this.s;
    const progress01 = s.completed ? 1 : s.mode === 'three_pass' ? clamp01(s.holdSec / PASS_HOLD)
      : s.mode === 'drift_pursuit' ? clamp01(s.stability01) : s.mode === 'pulse_rhythm' ? clamp01(s.captures / 4) : 0;
    const pulseWindowOpen = s.mode === 'pulse_rhythm' && s.active && !s.completed &&
      !s.capturedCycle && s.pulsePhase01 >= PULSE_MIN && s.pulsePhase01 <= PULSE_MAX;
    return {
      mode: s.mode, active: s.active, passIndex: s.passIndex, passCount: s.passCount, progress01,
      pulsePhase01: s.pulsePhase01, pulseWindowOpen, combo: s.combo, score: s.score, grade: s.grade,
      completed: s.completed, audioOn: this.audioOn, burst01: s.burst01, statusLine: s.statusLine,
      driftVx: s.driftVx, driftVy: s.driftVy, driftSpeed01: s.driftSpeed01, lastLock01: s.lastLock01,
    };
  }

  dispose(): void {
    this.stop(); this.audioOn = false; this.silenceAudio();
    if (this.synth) { void this.synth.ctx.close(); this.synth = null; }
  }

  private tickThreePass(lock: number, dt: number): void {
    const s = this.s;
    s.trackSec += dt; s.lockSum += lock * dt;
    if (lock >= PASS_LOCK) {
      s.holdSec = Math.min(PASS_HOLD, s.holdSec + dt);
      s.statusLine = `PASS ${s.passIndex}/3 · LOCKING ${Math.round((s.holdSec / PASS_HOLD) * 100)}%`;
      if (s.holdSec >= PASS_HOLD) {
        s.burst01 = 1; s.combo += 1; s.score += 300 + s.passIndex * 125;
        this.playChime(PASS_CHORDS[Math.min(2, s.passIndex - 1)], 0.06, s.passIndex === 3 ? 1.0 : 0.78);
        if (s.passIndex >= 3) {
          s.completed = true;
          const avg = s.lockSum / Math.max(0.001, s.trackSec);
          s.grade = avg >= 0.85 ? 'S' : avg >= 0.7 ? 'A' : 'B';
          s.statusLine = `3-PASS CALIBRATED · ${s.score} PTS · GRADE ${s.grade}`;
        } else { s.passIndex += 1; s.holdSec = 0; s.statusLine = `PASS ${s.passIndex}/3 · RE-ACQUIRE ≥86% RESONANCE`; }
      }
    } else if (s.holdSec > 0) {
      s.holdSec = Math.max(0, s.holdSec - dt * 1.35);
      s.statusLine = `PASS ${s.passIndex}/3 · HOLD ≥86% (${Math.round(lock * 100)}%)`;
    }
  }

  private tickDriftPursuit(lock: number, dt: number): void {
    const s = this.s;
    s.driftTime += dt; this.updateDriftOrbit(s.driftTime); s.trackSec += dt; s.lockSum += lock * dt;
    if (lock >= 0.72) {
      s.stability01 = Math.min(1, s.stability01 + (0.16 + ((lock - 0.72) / 0.28) * 0.22) * dt);
      s.score += Math.round(lock * 90 * dt);
    } else s.stability01 = Math.max(0, s.stability01 - (lock >= 0.54 ? 0.06 : 0.17) * dt);
    const avg = s.lockSum / Math.max(0.001, s.trackSec);
    s.grade = avg >= 0.84 ? 'S' : avg >= 0.68 ? 'A' : 'B';
    if (!s.midMilestone && s.stability01 >= 0.5) { s.midMilestone = true; s.burst01 = 0.6; this.playChime([329.63, 440, 554.37], 0.045, 0.55); }
    if (s.stability01 >= 1) {
      s.completed = true; s.burst01 = 1; s.score += s.grade === 'S' ? 900 : s.grade === 'A' ? 650 : 450;
      this.playChime(PASS_CHORDS[2], 0.065, 1.0); s.statusLine = `STABILITY LOCKED · ${s.score} PTS · GRADE ${s.grade}`;
    } else s.statusLine = `DRIFT ${Math.round(s.stability01 * 100)}% · ${lock < 0.54 ? 'SIGNAL COLLAPSE!' : `VEL ${Math.round(s.driftSpeed01 * 100)}%`} · GRADE ${s.grade}`;
  }

  private tickPulseRhythm(lock: number, dt: number): void {
    const s = this.s, next = s.pulsePhase01 + dt / PULSE_PERIOD;
    if (next >= 1) { s.pulsePhase01 = next % 1; s.capturedCycle = false; s.cuePlayed = false; }
    else s.pulsePhase01 = next;
    const inWin = !s.capturedCycle && s.pulsePhase01 >= PULSE_MIN && s.pulsePhase01 <= PULSE_MAX;
    if (inWin && !s.cuePlayed) { s.cuePlayed = true; this.playChime([880], 0.018, 0.09); }
    s.statusLine = inWin && lock >= PULSE_LOCK
      ? `PRESS [SPACE] NOW · CAPTURE ${s.captures + 1}/4 · ×${Math.max(1, s.combo)}`
      : lock < PULSE_LOCK ? `SYZYGY ${s.captures}/4 · RAISE RESONANCE ≥72% (${Math.round(lock * 100)}%)`
      : `SYZYGY ${s.captures}/4 · TRACK INWARD PULSE · ×${Math.max(1, s.combo)}`;
  }

  private updateDriftOrbit(t: number): void {
    const s = this.s;
    s.driftA = 0.16 * Math.sin(t * 0.53) + 0.08 * Math.cos(t * 1.17 + 0.6);
    s.driftB = 0.15 * Math.cos(t * 0.41 + 0.3) + 0.07 * Math.sin(t * 0.97);
    s.driftVx = 0.16 * 0.53 * Math.cos(t * 0.53) - 0.08 * 1.17 * Math.sin(t * 1.17 + 0.6);
    s.driftVy = -0.15 * 0.41 * Math.sin(t * 0.41 + 0.3) + 0.07 * 0.97 * Math.cos(t * 0.97);
    s.driftSpeed01 = clamp01(Math.hypot(s.driftVx, s.driftVy) / 0.22);
  }

  private emit(): void { this.onStateChange?.(this.getSnapshot()); }

  private ensureAudio(): void {
    if (this.synth || typeof window === 'undefined') return;
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor(), filter = ctx.createBiquadFilter(), master = ctx.createGain();
    filter.type = 'lowpass'; filter.frequency.value = 520; filter.Q.value = 2.4; master.gain.value = 0.0001;
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), o2g = ctx.createGain();
    o1.type = 'sine'; o1.frequency.value = 146.83; o2.type = 'triangle'; o2.frequency.value = 220; o2g.gain.value = 0.35;
    o1.connect(filter); o2.connect(o2g); o2g.connect(filter); filter.connect(master); master.connect(ctx.destination);
    o1.start(); o2.start();
    this.synth = { ctx, master, o1, o2, filter };
  }

  private updateAudio(lock: number): void {
    if (!this.audioOn || !this.synth) return;
    const s = this.s, { ctx, master, o1, o2, filter } = this.synth, now = ctx.currentTime;
    const base = 146.83 + (s.mode === 'pulse_rhythm' ? s.combo * 16 : s.passIndex * 20) + (s.mode === 'drift_pursuit' ? s.driftSpeed01 * 18 : 0);
    const winBoost = s.mode === 'pulse_rhythm' && s.pulsePhase01 >= PULSE_MIN && s.pulsePhase01 <= PULSE_MAX ? 280 : 0;
    o1.frequency.setTargetAtTime(base, now, 0.08);
    o2.frequency.setTargetAtTime(base * 1.5 + (1 - lock) * 18, now, 0.08);
    filter.frequency.setTargetAtTime(340 + lock * 1240 + winBoost, now, 0.09);
    master.gain.setTargetAtTime(0.026 + lock * 0.036, now, 0.1);
  }

  private playChime(notes: number[], vol: number, dur: number): void {
    if (!this.audioOn || !this.synth) return;
    const { ctx, filter } = this.synth, now = ctx.currentTime;
    notes.forEach((hz, i) => {
      const t0 = now + i * 0.045, osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(hz, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol / (i + 1), t0 + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(filter); osc.start(t0); osc.stop(t0 + dur + 0.04);
    });
  }

  private silenceAudio(): void {
    if (!this.synth) return;
    const { ctx, master } = this.synth, now = ctx.currentTime;
    master.gain.cancelScheduledValues(now); master.gain.setTargetAtTime(0.0001, now, 0.12);
  }
}

/** Lightweight Zeiss-glass Canvas2D HUD overlay for active Gameplay Lab modes & lock bursts. */
export function drawGameplayLabOverlay(
  ctx: CanvasRenderingContext2D, w: number, h: number, snap: GameplayLabSnapshot, warmth01: number
): void {
  if (!snap.active && snap.burst01 <= 0.01) return;
  const warm = clamp01((warmth01 - 0.18) / 0.72), mint = '#8be9c0';
  const gold = warm > 0.38 ? '#f4bd78' : '#8ee2ff', rgb = warm > 0.38 ? '244, 189, 120' : '142, 226, 255';
  const cx = w * 0.5, cy = h * 0.49, baseR = Math.min(w, h) * 0.34;
  const arc = (x: number, y: number, r: number, col: string, lw: number, a0 = 0, a1 = TAU) => {
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke();
  };
  ctx.save();
  ctx.textAlign = 'center';
  if (snap.mode === 'drift_pursuit' && snap.active) {
    const arcR = baseR * 0.94, a0 = Math.PI * 0.78, span = Math.PI * 1.44;
    ctx.lineCap = 'round';
    arc(cx, cy, arcR, `rgba(${rgb}, 0.22)`, 5, a0, a0 + span);
    arc(cx, cy, arcR, snap.lastLock01 >= 0.72 ? mint : snap.lastLock01 < 0.54 ? '#ff7c7c' : gold, 5.5, a0, a0 + span * snap.progress01);
    ctx.font = '600 10.5px ui-monospace, monospace'; ctx.fillStyle = gold;
    ctx.fillText(`STABILITY ${Math.round(snap.progress01 * 100)}% · GRADE ${snap.grade}`, cx, cy + arcR + 18);
    const vx = w - 84, vy = h - 144, cr = 34, ang = Math.atan2(snap.driftVy, snap.driftVx);
    const len = 8 + snap.driftSpeed01 * (cr - 11), tx = vx + Math.cos(ang) * len, ty = vy + Math.sin(ang) * len;
    ctx.fillStyle = 'rgba(4, 9, 17, 0.72)'; ctx.beginPath(); ctx.arc(vx, vy, cr, 0, TAU); ctx.fill();
    arc(vx, vy, cr, `rgba(${rgb}, 0.45)`, 1.2);
    ctx.strokeStyle = `rgba(${rgb}, 0.22)`; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(vx - cr + 6, vy); ctx.lineTo(vx + cr - 6, vy); ctx.moveTo(vx, vy - cr + 6); ctx.lineTo(vx, vy + cr - 6); ctx.stroke();
    ctx.strokeStyle = mint; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.fillStyle = mint; ctx.beginPath(); ctx.arc(tx, ty, 3, 0, TAU); ctx.fill();
    ctx.fillStyle = `rgba(${rgb}, 0.85)`; ctx.font = '600 9px ui-monospace, monospace';
    ctx.fillText(`DRIFT ${Math.round(snap.driftSpeed01 * 100)}%`, vx, vy + cr + 13);
  } else if (snap.mode === 'pulse_rhythm' && snap.active) {
    const apR = baseR * 0.56, winHot = snap.pulseWindowOpen && snap.lastLock01 >= PULSE_LOCK;
    arc(cx, cy, apR, winHot ? 'rgba(139, 233, 192, 0.22)' : `rgba(${rgb}, 0.14)`, baseR * 0.16);
    arc(cx, cy, apR, winHot ? mint : gold, winHot ? 2.4 : 1.4);
    if (!snap.completed) {
      const pR = Math.max(8, baseR * (1.38 - snap.pulsePhase01 * 0.94));
      arc(cx, cy, pR, snap.pulseWindowOpen ? mint : `rgba(${rgb}, ${(0.35 + snap.pulsePhase01 * 0.6).toFixed(2)})`, snap.pulseWindowOpen ? 3.2 : 2);
    }
    ctx.font = '700 11px ui-monospace, monospace'; ctx.fillStyle = snap.combo >= 3 ? mint : gold;
    const caps = Math.round(snap.progress01 * 4);
    ctx.fillText(`SYZYGY ${caps}/4 · ×${Math.max(1, snap.combo)} · ${snap.score} PTS`, cx, cy - apR - 22);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i < caps ? mint : `rgba(${rgb}, 0.25)`;
      ctx.beginPath(); ctx.arc(cx + (i - 1.5) * 14, cy - apR - 11, 3.2, 0, TAU); ctx.fill();
    }
    if (snap.pulseWindowOpen) {
      const pw = 168, ph = 24, px = cx - pw * 0.5, py = cy + apR + 14;
      ctx.fillStyle = winHot ? 'rgba(12, 34, 28, 0.88)' : 'rgba(28, 18, 10, 0.84)'; ctx.fillRect(px, py, pw, ph);
      ctx.strokeStyle = winHot ? mint : gold; ctx.lineWidth = 1.4; ctx.strokeRect(px, py, pw, ph);
      ctx.fillStyle = winHot ? mint : gold;
      ctx.fillText(winHot ? 'PRESS SPACE · CAPTURE' : 'ALIGN ≥72% · WINDOW OPEN', cx, py + 15.5);
    }
  } else if (snap.mode === 'three_pass' && snap.active) {
    arc(cx, cy, baseR * 0.86, `rgba(${rgb}, 0.2)`, 3);
    arc(cx, cy, baseR * 0.86, snap.lastLock01 >= PASS_LOCK ? mint : gold, 3.5, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * snap.progress01);
    ctx.font = '600 10.5px ui-monospace, monospace'; ctx.fillStyle = gold;
    ctx.fillText(snap.completed ? `3-PASS LOCKED · GRADE ${snap.grade}` : `PASS ${snap.passIndex}/${snap.passCount} · ${Math.round(snap.progress01 * 100)}%`, cx, cy + baseR * 0.86 + 18);
  }
  if (snap.burst01 > 0.01) {
    const r = baseR * (0.58 + (1 - snap.burst01) * 0.82);
    arc(cx, cy, r, `rgba(${rgb}, ${(snap.burst01 * 0.92).toFixed(2)})`, 1.5 + snap.burst01 * 3.5);
    arc(cx, cy, r * 0.9, `rgba(255, 240, 210, ${(snap.burst01 * 0.55).toFixed(2)})`, 1);
  }
  ctx.restore();
}
