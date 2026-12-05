import { endgame as endgameData } from '../../content';
import type { AudioEngine } from '../../engine/AudioEngine';
import type { EndingId, GameState } from '../../engine/StateStore';
import {
  type DualDiskMetrics,
  type PlaqueOutcomeEvaluation,
  type PlaqueRuntimeModel,
  buildPlaqueModelFromState,
  ensureRuntimeContourImage,
  evaluatePlaqueOutcome,
  getDualDiskLayoutMetrics,
  invalidateRuntimePalimpsestCache,
  renderBlurredPlaquePalimpsest,
  renderLockedHybridPlaque,
} from './plaqueRuntimeRenderer';

export interface EndgameCinemaPlayOptions {
  state: GameState;
  endingId?: EndingId;
  phase?: 'both' | 'reply';
  showDevControls?: boolean;
  onComplete: () => void;
}

type RGB = readonly [number, number, number];

const SHELL_NODE_COUNT = 32;
const EPOCH_TICK_COUNT = 180;
const STATIC_SEED_COUNT = 240;
const DUST_MOTE_COUNT = 48;

const COL_COOL: RGB = [128, 194, 219];
const COL_WARM: RGB = [235, 176, 98];
const COL_GOLD_BRIGHT: RGB = [255, 224, 166];
const COL_MINT: RGB = [111, 214, 182];
const COL_ICE: RGB = [218, 234, 248];

const SEND_DURATION_SEC = 18;
const REPLY_DURATION_SEC = 40;

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep01(e0: number, e1: number, x: number): number {
  const t = clamp01((x - e0) / Math.max(1e-5, e1 - e0));
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t: number): number {
  const k = 1 - clamp01(t);
  return 1 - k * k * k;
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function rgba(rgb: RGB, a: number): string {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${clamp01(a).toFixed(3)})`;
}

/**
 * Full-screen borderless Shift 6 Finale Cinema:
 * - Phase A (`S1`, 18s): Optical slow-scan of the player's sealed Dual-Disk Plaque,
 *   32-node rotating spherical survey net with photon packet, and 20-year watch freeze.
 * - Phase B (`K4` Threshold Dawn, 40s): Blurred Dual-Disk palimpsest backdrop beneath
 *   four Kubrickian luminous movements (right half-circle, converging signal dots,
 *   measured cadence across center, matching left solar dawn arc) — zero HTML coda boxes.
 */
export class EndgameCinematicView {
  private readonly el: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly c2d: CanvasRenderingContext2D | null;
  private readonly continueBtn: HTMLButtonElement;
  private readonly skipBtn: HTMLButtonElement;
  private readonly hintEl: HTMLElement;
  private readonly devBar: HTMLElement;
  private readonly devStatusEl: HTMLElement;
  private readonly devPauseBtn: HTMLButtonElement;
  private readonly stepButtons: HTMLButtonElement[] = [];
  private readonly speedButtons: HTMLButtonElement[] = [];

  private openState = false;
  private activeOpts: EndgameCinemaPlayOptions | null = null;
  private model: PlaqueRuntimeModel | null = null;
  private evalResult: PlaqueOutcomeEvaluation = {
    replyState: 'responded',
    strongEquilibrium: true,
    balanceRatio: 0.5,
    humanCount: 3,
    proofCount: 4,
  };

  private phaseMode: 'both' | 'reply' = 'both';
  private playing = true;
  private speed = 1;
  private spaceFastForward = false;
  private currentSec = 0;
  private elapsedSec = 0;
  private lastTs = 0;
  private rafId = 0;
  private completedTriggered = false;
  private skipVisible = false;
  private width = 1280;
  private height = 720;

  private latchPlaqueSeal = false;
  private latchLaunchSurge = false;
  private latchFreezeStep = 0;
  private latchOdysseyStep = 0;
  private resizeObserver: ResizeObserver | null = null;

  private readonly epochTicks: Float32Array;
  private readonly dustMotes: Float32Array;
  private readonly staticSeeds: Float32Array;
  private readonly shellNodes: Float32Array;
  private readonly shellEdges: Uint16Array;
  private readonly shellProjX: Float32Array;
  private readonly shellProjY: Float32Array;
  private readonly shellProjZ: Float32Array;

  constructor(
    container: HTMLElement,
    private readonly audio: AudioEngine
  ) {
    this.el = document.createElement('section');
    this.el.id = 'endgame-cinema-overlay';
    this.el.className = 'endgame-cinema-overlay hidden';
    this.el.setAttribute('aria-label', 'Outbound Carrier & Threshold Dawn');

    this.el.innerHTML = `
      <canvas class="endgame-cinema-canvas"></canvas>
      <div class="endgame-cinema-dev is-hidden" id="ec-dev-bar">
        <button type="button" class="ec-dev-btn" id="ec-btn-pause">PAUSE</button>
        <button type="button" class="ec-dev-btn" id="ec-btn-phase">REPLY ONLY</button>
        <span class="ec-dev-sep"></span>
        <button type="button" class="ec-dev-btn" data-ec-step="1">I</button>
        <button type="button" class="ec-dev-btn" data-ec-step="2">II</button>
        <button type="button" class="ec-dev-btn" data-ec-step="3">III</button>
        <button type="button" class="ec-dev-btn" data-ec-step="4">IV</button>
        <span class="ec-dev-sep"></span>
        <button type="button" class="ec-dev-btn is-active" data-ec-spd="1">1X</button>
        <button type="button" class="ec-dev-btn" data-ec-spd="2">2X</button>
        <button type="button" class="ec-dev-btn" data-ec-spd="4">4X</button>
        <span class="ec-dev-status" id="ec-dev-status">0.0s</span>
      </div>
      <div class="endgame-cinema-controls">
        <span class="ec-hint" id="ec-hint">HOLD [SPACE] · 4X SPEED</span>
        <button type="button" class="ec-btn is-hidden" id="ec-btn-skip">SKIP TO SUMMARY ▸</button>
        <button type="button" class="ec-btn is-amber is-hidden" id="ec-btn-continue">CONTINUE TO WATCH CONCLUSION ▸</button>
      </div>
    `;
    container.appendChild(this.el);

    this.canvas = this.el.querySelector<HTMLCanvasElement>('.endgame-cinema-canvas')!;
    this.c2d = this.canvas.getContext?.('2d') ?? null;
    this.continueBtn = this.el.querySelector<HTMLButtonElement>('#ec-btn-continue')!;
    this.skipBtn = this.el.querySelector<HTMLButtonElement>('#ec-btn-skip')!;
    this.hintEl = this.el.querySelector<HTMLElement>('#ec-hint')!;
    this.devBar = this.el.querySelector<HTMLElement>('#ec-dev-bar')!;
    this.devStatusEl = this.el.querySelector<HTMLElement>('#ec-dev-status')!;
    this.devPauseBtn = this.el.querySelector<HTMLButtonElement>('#ec-btn-pause')!;

    this.el.querySelectorAll<HTMLButtonElement>('[data-ec-step]').forEach((b) => {
      this.stepButtons.push(b);
      b.addEventListener('click', () => {
        const sIdx = Number(b.dataset.ecStep || '1') - 1;
        this.jumpToOdysseyStep(sIdx);
      });
    });
    this.el.querySelectorAll<HTMLButtonElement>('[data-ec-spd]').forEach((b) => {
      this.speedButtons.push(b);
      b.addEventListener('click', () => {
        this.speed = Number(b.dataset.ecSpd || '1');
        this.syncDevBar();
      });
    });

    this.devPauseBtn.addEventListener('click', () => {
      this.playing = !this.playing;
      this.syncDevBar();
    });
    this.el.querySelector('#ec-btn-phase')?.addEventListener('click', () => {
      this.phaseMode = this.phaseMode === 'both' ? 'reply' : 'both';
      this.currentSec = 0;
      this.syncLatchesToTime(0);
      this.syncDevBar();
      this.render();
    });

    const finishNow = () => {
      if (!this.openState) return;
      const cb = this.activeOpts?.onComplete;
      this.hide();
      cb?.();
    };
    this.skipBtn.addEventListener('click', finishNow);
    this.continueBtn.addEventListener('click', finishNow);

    // Deterministic geometry buffers (zero per-frame allocations)
    let seed = 141941803;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    this.epochTicks = new Float32Array(EPOCH_TICK_COUNT * 3);
    for (let i = 0; i < EPOCH_TICK_COUNT; i++) {
      this.epochTicks[i * 3] = (i / EPOCH_TICK_COUNT) * Math.PI * 2 + (rand() - 0.5) * 0.02;
      this.epochTicks[i * 3 + 1] = 0.62 + (i % 5) * 0.088 + rand() * 0.025;
      this.epochTicks[i * 3 + 2] = 0.25 + rand() * 0.75;
    }

    this.dustMotes = new Float32Array(DUST_MOTE_COUNT * 3);
    for (let i = 0; i < DUST_MOTE_COUNT; i++) {
      this.dustMotes[i * 3] = rand();
      this.dustMotes[i * 3 + 1] = rand();
      this.dustMotes[i * 3 + 2] = 0.45 + rand() * 1.45;
    }

    this.staticSeeds = new Float32Array(STATIC_SEED_COUNT * 4);
    for (let i = 0; i < STATIC_SEED_COUNT; i++) {
      this.staticSeeds[i * 4] = rand();
      this.staticSeeds[i * 4 + 1] = rand();
      this.staticSeeds[i * 4 + 2] = 1.2 + rand() * 5.2;
      this.staticSeeds[i * 4 + 3] = rand();
    }

    this.shellNodes = new Float32Array(SHELL_NODE_COUNT * 3);
    this.shellProjX = new Float32Array(SHELL_NODE_COUNT);
    this.shellProjY = new Float32Array(SHELL_NODE_COUNT);
    this.shellProjZ = new Float32Array(SHELL_NODE_COUNT);

    const setUnitNode = (idx: number, lon: number, lat: number) => {
      const cLat = Math.cos(lat);
      this.shellNodes[idx * 3] = cLat * Math.sin(lon);
      this.shellNodes[idx * 3 + 1] = -Math.sin(lat);
      this.shellNodes[idx * 3 + 2] = cLat * Math.cos(lon);
    };
    setUnitNode(0, 0.16, 0.44);
    setUnitNode(1, 0.42, 0.06);
    setUnitNode(2, -1.92, -0.34);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const bgSamples = SHELL_NODE_COUNT + 6;
    let placed = 3;
    let sIdx = 0;
    while (placed < SHELL_NODE_COUNT && sIdx < 160) {
      const t = (sIdx + 0.5) / bgSamples;
      const y = 1 - 2 * clamp01(t);
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * sIdx + 0.65;
      const x = Math.cos(theta) * rad;
      const z = Math.sin(theta) * rad;
      sIdx++;
      const dot0 = x * this.shellNodes[0] + y * this.shellNodes[1] + z * this.shellNodes[2];
      const dot1 = x * this.shellNodes[3] + y * this.shellNodes[4] + z * this.shellNodes[5];
      if (dot0 > 0.94 || dot1 > 0.94) continue;
      this.shellNodes[placed * 3] = x;
      this.shellNodes[placed * 3 + 1] = y;
      this.shellNodes[placed * 3 + 2] = z;
      placed++;
    }

    const edgeList: number[] = [];
    for (let i = 0; i < SHELL_NODE_COUNT; i++) {
      let best1 = -1;
      let best2 = -1;
      let dot1 = -2;
      let dot2 = -2;
      for (let j = 0; j < SHELL_NODE_COUNT; j++) {
        if (i === j) continue;
        const d =
          this.shellNodes[i * 3] * this.shellNodes[j * 3] +
          this.shellNodes[i * 3 + 1] * this.shellNodes[j * 3 + 1] +
          this.shellNodes[i * 3 + 2] * this.shellNodes[j * 3 + 2];
        if (d > dot1) {
          dot2 = dot1;
          best2 = best1;
          dot1 = d;
          best1 = j;
        } else if (d > dot2) {
          dot2 = d;
          best2 = j;
        }
      }
      if (best1 > i) edgeList.push(i, best1);
      if (best2 > i) edgeList.push(i, best2);
    }
    this.shellEdges = new Uint16Array(edgeList);

    ensureRuntimeContourImage(() => {
      if (this.openState) this.render();
    });
  }

  isOpen(): boolean {
    return this.openState;
  }

  play(opts: EndgameCinemaPlayOptions): void {
    this.activeOpts = opts;
    this.phaseMode = opts.phase ?? 'both';
    this.model = buildPlaqueModelFromState(opts.state);
    this.evalResult = evaluatePlaqueOutcome(this.model);

    if (opts.endingId === 'ending_cold_complete') {
      this.evalResult.replyState = 'silent_archive';
    } else if (opts.endingId === 'ending_whole_incomplete') {
      this.evalResult.replyState = 'warm_drift';
    } else if (opts.endingId === 'ending_sweet_spot') {
      this.evalResult.replyState = 'responded';
    }

    invalidateRuntimePalimpsestCache();
    this.openState = true;
    this.playing = true;
    this.speed = 1;
    this.spaceFastForward = false;
    this.currentSec = 0;
    this.elapsedSec = 0;
    this.completedTriggered = false;
    this.skipVisible = false;
    this.latchPlaqueSeal = false;
    this.latchLaunchSurge = false;
    this.latchFreezeStep = 0;
    this.latchOdysseyStep = 0;

    this.continueBtn.classList.add('is-hidden');
    this.skipBtn.classList.add('is-hidden');
    this.hintEl.classList.remove('is-hidden');
    this.devBar.classList.toggle('is-hidden', !opts.showDevControls);
    this.syncDevBar();

    this.el.classList.remove('hidden');
    this.syncSize();
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver?.disconnect();
      this.resizeObserver = new ResizeObserver(() => this.syncSize());
      this.resizeObserver.observe(this.el);
    }
    this.render();
    this.startLoop();
  }

  hide(): void {
    if (!this.openState) return;
    this.openState = false;
    this.stopLoop();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.el.classList.add('hidden');
  }

  jumpToOdysseyStep(stepIdx: number): void {
    if (!this.openState) return;
    const sendDur = this.phaseMode === 'both' ? SEND_DURATION_SEC : 0;
    const starts = [0.14, 0.34, 0.56, 0.78];
    const uReply = clamp01((starts[Math.max(0, Math.min(3, stepIdx))] ?? 0.78) + 0.08);
    this.currentSec = sendDur + uReply * REPLY_DURATION_SEC;
    this.syncLatchesToTime(this.currentSec);
    this.audio.playOdysseyStepTone(
      (Math.max(0, Math.min(3, stepIdx)) + 1) as 1 | 2 | 3 | 4,
      this.evalResult.replyState
    );
    this.syncDevBar();
    this.render();
  }

  setPaused(paused: boolean): void {
    this.playing = !paused;
    this.syncDevBar();
  }

  handleKeyDown(e: KeyboardEvent): boolean {
    if (!this.openState) return false;
    if (e.key === ' ') {
      e.preventDefault();
      if (this.completedTriggered) {
        const cb = this.activeOpts?.onComplete;
        this.hide();
        cb?.();
      } else {
        this.spaceFastForward = true;
        this.hintEl.textContent = 'FAST-FORWARD · 4X SPEED';
      }
      return true;
    }
    if (e.key === 'Escape' && this.skipVisible) {
      e.preventDefault();
      const cb = this.activeOpts?.onComplete;
      this.hide();
      cb?.();
      return true;
    }
    return false;
  }

  handleKeyUp(e: KeyboardEvent): boolean {
    if (!this.openState) return false;
    if (e.key === ' ') {
      this.spaceFastForward = false;
      this.hintEl.textContent = 'HOLD [SPACE] · 4X SPEED';
      return true;
    }
    return false;
  }

  private getTotalDurationSec(): number {
    return (this.phaseMode === 'both' ? SEND_DURATION_SEC : 0) + REPLY_DURATION_SEC;
  }

  private syncLatchesToTime(sec: number): void {
    const sendDur = this.phaseMode === 'both' ? SEND_DURATION_SEC : 0;
    if (this.phaseMode === 'reply') {
      this.latchPlaqueSeal = true;
      this.latchLaunchSurge = true;
      this.latchFreezeStep = 4;
      const uR = clamp01(sec / REPLY_DURATION_SEC);
      this.latchOdysseyStep =
        uR >= 0.78 ? 4 : uR >= 0.56 ? 3 : uR >= 0.34 ? 2 : uR >= 0.14 ? 1 : 0;
      return;
    }
    const uSend = clamp01(sec / SEND_DURATION_SEC);
    this.latchPlaqueSeal = uSend >= 0.04;
    this.latchLaunchSurge = uSend >= 0.3;
    this.latchFreezeStep =
      uSend >= 0.86 ? 4 : uSend >= 0.76 ? 3 : uSend >= 0.66 ? 2 : uSend >= 0.56 ? 1 : 0;
    const uReply = sec >= sendDur ? clamp01((sec - sendDur) / REPLY_DURATION_SEC) : 0;
    this.latchOdysseyStep =
      uReply >= 0.78 ? 4 : uReply >= 0.56 ? 3 : uReply >= 0.34 ? 2 : uReply >= 0.14 ? 1 : 0;
  }

  private checkAudioMilestones(): void {
    const sendDur = this.phaseMode === 'both' ? SEND_DURATION_SEC : 0;
    const warmth01 = clamp01(((this.model?.humanity ?? 72) - 18) / 72);
    const mult = this.spaceFastForward ? 4 : this.speed;

    if (this.phaseMode === 'both' && this.currentSec < SEND_DURATION_SEC) {
      const uS = clamp01(this.currentSec / SEND_DURATION_SEC);
      if (!this.latchPlaqueSeal && uS >= 0.04) {
        this.latchPlaqueSeal = true;
        this.audio.playCue('plaque_etch');
        this.audio.playTransmissionSwell(Math.min(2.4, SEND_DURATION_SEC / mult), warmth01);
      }
      if (!this.latchLaunchSurge && uS >= 0.3) {
        this.latchLaunchSurge = true;
        this.audio.playCue('transmit_surge');
      }
      const step = uS >= 0.86 ? 4 : uS >= 0.76 ? 3 : uS >= 0.66 ? 2 : uS >= 0.56 ? 1 : 0;
      if (step > this.latchFreezeStep) {
        this.latchFreezeStep = step;
        this.audio.playCue('freeze_tick');
      }
    }

    if (this.currentSec >= sendDur) {
      const uR = clamp01((this.currentSec - sendDur) / REPLY_DURATION_SEC);
      const oStep = uR >= 0.78 ? 4 : uR >= 0.56 ? 3 : uR >= 0.34 ? 2 : uR >= 0.14 ? 1 : 0;
      if (oStep > this.latchOdysseyStep) {
        this.latchOdysseyStep = oStep;
        this.audio.playOdysseyStepTone(
          oStep as 1 | 2 | 3 | 4,
          this.evalResult.replyState
        );
      }
    }
  }

  private syncSize(): void {
    const w = Math.max(320, this.el.clientWidth || 1280);
    const h = Math.max(200, this.el.clientHeight || 720);
    const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    this.width = w;
    this.height = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.c2d?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private startLoop(): void {
    if (this.rafId || typeof requestAnimationFrame === 'undefined') return;
    this.lastTs = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private stopLoop(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private loop = (now: number): void => {
    if (!this.openState) {
      this.rafId = 0;
      return;
    }
    this.rafId = requestAnimationFrame(this.loop);

    const rawDt = Math.min(0.05, Math.max(0.001, (now - this.lastTs) / 1000));
    this.lastTs = now;
    this.elapsedSec += rawDt;

    if (!this.skipVisible && this.elapsedSec >= 3.0) {
      this.skipVisible = true;
      this.skipBtn.classList.remove('is-hidden');
    }

    const total = this.getTotalDurationSec();
    const mult = this.spaceFastForward ? 4 : this.speed;
    if (this.playing) {
      this.currentSec = Math.min(total, this.currentSec + rawDt * mult);
      this.checkAudioMilestones();
      if (this.currentSec >= total && !this.completedTriggered) {
        this.completedTriggered = true;
        this.playing = false;
        this.skipBtn.classList.add('is-hidden');
        this.hintEl.classList.add('is-hidden');
        this.continueBtn.classList.remove('is-hidden');
        this.syncDevBar();
      }
    }

    this.syncDevBar();
    this.render();
  };

  private syncDevBar(): void {
    if (!this.activeOpts?.showDevControls) return;
    const total = this.getTotalDurationSec();
    this.devPauseBtn.textContent = this.playing ? 'PAUSE' : 'PLAY';
    this.devStatusEl.textContent = `${this.currentSec.toFixed(1)}s / ${total.toFixed(1)}s`;
    const sendDur = this.phaseMode === 'both' ? SEND_DURATION_SEC : 0;
    const uR = this.currentSec >= sendDur ? clamp01((this.currentSec - sendDur) / REPLY_DURATION_SEC) : 0;
    const activeStep = uR >= 0.78 ? 3 : uR >= 0.56 ? 2 : uR >= 0.34 ? 1 : uR >= 0.14 ? 0 : -1;
    this.stepButtons.forEach((b, idx) => b.classList.toggle('is-active', idx === activeStep));
    this.speedButtons.forEach((b) =>
      b.classList.toggle('is-active', Number(b.dataset.ecSpd || '1') === this.speed)
    );
  }

  private render(): void {
    const ctx = this.c2d;
    if (!ctx || !this.model) return;
    const w = this.width;
    const h = this.height;
    const compact = w < 720 || h < 440;
    const cx = w * 0.5;
    const cy = h * 0.46;
    const r = Math.min(w * (compact ? 0.28 : 0.24), h * (compact ? 0.34 : 0.36));

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#03050a';
    ctx.fillRect(0, 0, w, h);

    this.drawAmbientField(ctx, w, h, cx, cy, r);

    const sendDur = this.phaseMode === 'both' ? SEND_DURATION_SEC : 0;
    if (this.phaseMode === 'both' && this.currentSec < SEND_DURATION_SEC) {
      const u = clamp01(this.currentSec / SEND_DURATION_SEC);
      this.drawS1PlaqueWakeup(ctx, w, h, cx, cy, r, u);
    } else {
      const u = clamp01((this.currentSec - sendDur) / REPLY_DURATION_SEC);
      this.drawK4OdysseyReply(ctx, w, h, u);
    }
  }

  private drawAmbientField(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    cx: number,
    cy: number,
    r: number
  ): void {
    ctx.save();
    ctx.strokeStyle = rgba(COL_ICE, 0.055);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - r * 1.65, cy);
    ctx.lineTo(cx + r * 1.65, cy);
    ctx.moveTo(cx, cy - r * 1.3);
    ctx.lineTo(cx, cy + r * 1.3);
    ctx.stroke();

    for (let i = 0; i < DUST_MOTE_COUNT; i++) {
      const mx =
        ((this.dustMotes[i * 3] + this.elapsedSec * 0.0028 * this.dustMotes[i * 3 + 2]) % 1) * w;
      const my = this.dustMotes[i * 3 + 1] * h;
      const tw = 0.35 + 0.65 * Math.sin(this.elapsedSec * 1.05 + i * 1.7);
      ctx.fillStyle = rgba(COL_ICE, 0.14 * tw);
      ctx.fillRect(mx, my, 1.35, 1.35);
    }
    ctx.restore();
  }

  private drawStaticSnow(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    alpha: number,
    warmShare: number
  ): void {
    if (alpha <= 0.01) return;
    ctx.save();
    for (let i = 0; i < STATIC_SEED_COUNT; i++) {
      const sx = this.staticSeeds[i * 4] * w;
      const sy = this.staticSeeds[i * 4 + 1] * h;
      const bw = this.staticSeeds[i * 4 + 2];
      const gate = this.staticSeeds[i * 4 + 3];
      const flick = Math.sin(this.elapsedSec * 14.0 + gate * 42.0);
      if (flick < -0.15) continue;
      const rgb = gate < warmShare ? COL_WARM : COL_ICE;
      ctx.fillStyle = rgba(rgb, (0.14 + flick * 0.16) * alpha);
      ctx.fillRect(sx, sy, bw, 1.25);
    }
    ctx.restore();
  }

  private computePlaqueBox(w: number, h: number): { x: number; y: number; w: number; h: number } {
    const isShortMobile = h < 340;
    const isMobile = w < 920 || h < 420;
    const maxW = w * 0.84;
    const maxH = h * (isShortMobile ? 0.66 : isMobile ? 0.72 : 0.78);
    const aspect = 1.66;
    let boxW = maxW;
    let boxH = boxW / aspect;
    if (boxH > maxH) {
      boxH = maxH;
      boxW = boxH * aspect;
    }
    const cx = w * 0.5;
    const cy = h * (isMobile ? 0.43 : 0.455);
    return { x: cx - boxW * 0.5, y: cy - boxH * 0.5, w: boxW, h: boxH };
  }

  private drawS1PlaqueWakeup(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    cx: number,
    cy: number,
    r: number,
    u: number
  ): void {
    if (!this.model) return;
    const hasHuman = this.evalResult.humanCount > 0 && this.model.humanity >= 45;

    // Act 01: Slow-scan encodes player's sealed Dual-Disk Plaque into optical beam
    const encodeFade = 1 - smoothstep01(0.24, 0.33, u);
    if (encodeFade > 0.01) {
      const scanT = smoothstep01(0.05, 0.25, u);
      const box = this.computePlaqueBox(w, h);
      renderLockedHybridPlaque({
        ctx,
        x: box.x,
        y: box.y,
        w: box.w,
        h: box.h,
        model: this.model,
        alpha: encodeFade,
        scanProgress: scanT,
        scanDirection: 'encode',
      });
    }

    // Act 02: 32-node rotating spherical survey net + pure photon wave packet
    const netAlpha = smoothstep01(0.24, 0.34, u) * (1 - smoothstep01(0.58, 0.68, u));
    if (netAlpha > 0.01) {
      const rotYaw = lerp(-0.18, 0.42, easeInOutCubic(smoothstep01(0.26, 0.64, u)));
      const cosY = Math.cos(rotYaw);
      const sinY = Math.sin(rotYaw);
      const cosX = Math.cos(0.28);
      const sinX = Math.sin(0.28);
      const netR = r * 0.96;

      for (let i = 0; i < SHELL_NODE_COUNT; i++) {
        const nx = this.shellNodes[i * 3];
        const ny = this.shellNodes[i * 3 + 1];
        const nz = this.shellNodes[i * 3 + 2];
        const rx = nx * cosY + nz * sinY;
        const rz0 = -nx * sinY + nz * cosY;
        const ry = ny * cosX - rz0 * sinX;
        const rz = ny * sinX + rz0 * cosX;
        this.shellProjX[i] = cx + rx * netR;
        this.shellProjY[i] = cy + ry * netR;
        this.shellProjZ[i] = rz;
      }

      ctx.save();
      ctx.strokeStyle = rgba(COL_ICE, 0.16 * netAlpha);
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      for (let e = 0; e < this.shellEdges.length; e += 2) {
        const a = this.shellEdges[e];
        const b = this.shellEdges[e + 1];
        ctx.moveTo(this.shellProjX[a], this.shellProjY[a]);
        ctx.lineTo(this.shellProjX[b], this.shellProjY[b]);
      }
      ctx.stroke();

      for (let i = 0; i < SHELL_NODE_COUNT; i++) {
        const front = smoothstep01(-0.85, 0.75, this.shellProjZ[i]);
        ctx.fillStyle = rgba(
          i === 0 ? COL_GOLD_BRIGHT : i === 1 ? COL_MINT : COL_ICE,
          (i < 2 ? 0.9 : 0.22 + front * 0.5) * netAlpha
        );
        ctx.beginPath();
        ctx.arc(this.shellProjX[i], this.shellProjY[i], i < 2 ? 3.2 : 1.7 + front * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      const transitT = smoothstep01(0.32, 0.6, u);
      const fx = this.shellProjX[0];
      const fy = this.shellProjY[0];
      const bx = lerp(fx, cx, transitT);
      const by = lerp(fy, cy, transitT);
      ctx.strokeStyle = rgba(hasHuman ? COL_WARM : COL_COOL, 0.65 * netAlpha);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(bx, by);
      ctx.stroke();
      ctx.fillStyle = rgba(COL_GOLD_BRIGHT, 0.95 * netAlpha);
      ctx.beginPath();
      ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Act 03: 180-tick 20-year watch freeze
    const freezeAlpha = smoothstep01(0.56, 0.68, u) * (1 - smoothstep01(0.92, 1.0, u));
    if (freezeAlpha > 0.01) {
      const fProg = smoothstep01(0.58, 0.96, u);
      const years = Math.min(20, Math.floor(fProg * 20.4));
      ctx.save();
      for (let i = 0; i < EPOCH_TICK_COUNT; i++) {
        const ang = this.epochTicks[i * 3];
        const rMul = this.epochTicks[i * 3 + 1];
        const lit = i / EPOCH_TICK_COUNT <= fProg;
        ctx.strokeStyle = rgba(lit ? (hasHuman ? COL_WARM : COL_COOL) : COL_ICE, (lit ? 0.55 : 0.09) * freezeAlpha);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r * rMul, cy + Math.sin(ang) * r * rMul);
        ctx.lineTo(cx + Math.cos(ang) * r * (rMul + 0.04), cy + Math.sin(ang) * r * (rMul + 0.04));
        ctx.stroke();
      }
      ctx.textAlign = 'center';
      ctx.font = '500 22px "Iowan Old Style", Georgia, serif';
      ctx.fillStyle = rgba(COL_ICE, 0.94 * freezeAlpha);
      ctx.fillText(`+${years.toFixed(1)} YRS`, cx, cy - 2);
      ctx.font = '9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = rgba(hasHuman ? COL_WARM : COL_COOL, 0.85 * freezeAlpha);
      ctx.fillText('DEEP STANDBY · +20.0 YR CROSSING', cx, cy + 18);
      ctx.restore();
      this.drawStaticSnow(ctx, w, h, 0.2 * freezeAlpha, 0.12);
    }

    // Subtly label active Send Act along bottom center
    const actIdx = u < 0.28 ? 0 : u < 0.62 ? 1 : 2;
    const act = endgameData.outboundActs[actIdx] ?? endgameData.outboundActs[0];
    this.drawCenteredWhisper(ctx, w, h, `${act.label} — ${act.caption}`, 0.82);
  }

  private drawK4OdysseyReply(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    u: number
  ): void {
    if (!this.model) return;
    const rs = this.evalResult.replyState;
    const staticPhase = 1 - smoothstep01(0.05, 0.22, u);
    this.drawStaticSnow(ctx, w, h, 0.4 * staticPhase + 0.025, rs === 'warm_drift' ? 0.35 : 0.1);

    const box = this.computePlaqueBox(w, h);
    const sharpAlpha = smoothstep01(0.01, 0.07, u) * (1 - smoothstep01(0.07, 0.2, u));
    const targetBlur = rs === 'silent_archive' ? 0.2 : rs === 'warm_drift' ? 0.28 : 0.27;
    const blurAlpha = targetBlur * smoothstep01(0.04, 0.19, u);

    renderBlurredPlaquePalimpsest({
      ctx,
      x: box.x,
      y: box.y,
      w: box.w,
      h: box.h,
      model: this.model,
      sharpAlpha,
      blurAlpha,
    });

    const m: DualDiskMetrics = getDualDiskLayoutMetrics(box.x, box.y, box.w, box.h);
    const step1 = smoothstep01(0.14, 0.31, u);
    const step2 = smoothstep01(0.34, 0.53, u);
    const step3 = smoothstep01(0.56, 0.75, u);
    const step4 = smoothstep01(0.78, 0.96, u);
    const pulse = 0.88 + 0.12 * Math.sin(this.elapsedSec * 1.45);

    if (rs === 'responded') {
      // I · FIRST LIGHT — Solitary horizon crescent along Right Disk
      if (step1 > 0.01) {
        ctx.save();
        ctx.strokeStyle = rgba(COL_WARM, 0.24 * step1 * pulse);
        ctx.lineWidth = 7.5;
        ctx.beginPath();
        ctx.arc(m.rightCx, m.dCy, m.diskR * 0.99, Math.PI * 0.05, Math.PI * (0.05 + 0.72 * step1));
        ctx.stroke();

        ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.92 * step1);
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.arc(m.rightCx, m.dCy, m.diskR * 0.99, Math.PI * 0.05, Math.PI * (0.05 + 0.72 * step1));
        ctx.stroke();
        ctx.restore();
      }

      // II · SIGNAL GATHERING — Converging signal dots draw inward toward center
      if (step2 > 0.01) {
        ctx.save();
        const dotCount = 10;
        const anchorX = m.cx + m.diskR * 0.06;
        const anchorY = m.dCy;
        for (let i = 0; i < dotCount; i++) {
          const localT = clamp01((step2 * 1.45 - i * 0.065) * 1.25);
          if (localT <= 0.01) continue;
          const arcAngle = Math.PI * (0.1 + (i / (dotCount - 1)) * 0.62);
          const startX = m.rightCx + Math.cos(arcAngle) * m.diskR * 0.96;
          const startY = m.dCy + Math.sin(arcAngle) * m.diskR * 0.96;
          const easeT = easeOutCubic(localT);
          const rowSpread = ((i - (dotCount - 1) * 0.5) / dotCount) * m.diskR * 0.42;
          const targetX = anchorX + (i % 3) * m.diskR * 0.08;
          const targetY = anchorY + rowSpread;
          const dx = lerp(startX, targetX, easeT);
          const dy = lerp(startY, targetY, easeT);

          ctx.strokeStyle = rgba(COL_WARM, 0.14 * localT);
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(dx, dy);
          ctx.stroke();

          ctx.fillStyle = rgba(COL_WARM, 0.24 * localT);
          ctx.beginPath();
          ctx.arc(dx, dy, 4.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = rgba(COL_GOLD_BRIGHT, 0.92 * localT * pulse);
          ctx.beginPath();
          ctx.arc(dx, dy, 1.75, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // III · RECOGNITION — Arriving pulse dots & thin ripples cross center (zero center orb)
      if (step3 > 0.01) {
        ctx.save();
        const startX = m.cx + m.diskR * 0.08;
        const endX = m.leftCx + m.diskR * 0.18;
        const tipX = lerp(startX, endX, easeInOutCubic(step3));

        ctx.strokeStyle = rgba(COL_WARM, 0.34 * step3);
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(startX, m.dCy);
        ctx.lineTo(tipX, m.dCy);
        ctx.stroke();

        for (let wIdx = 0; wIdx < 3; wIdx++) {
          const ringT = clamp01((step3 - wIdx * 0.18) * 1.45);
          if (ringT <= 0.01) continue;
          const arcR = lerp(m.diskR * 0.16, m.diskR * 0.74, easeOutCubic(ringT));
          ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.42 * ringT * (1 - ringT * 0.45));
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(m.cx + m.diskR * 0.1, m.dCy, arcR, Math.PI * 0.78, Math.PI * 1.22);
          ctx.stroke();
        }

        for (let d = 0; d < 5; d++) {
          const dt = clamp01((step3 * 1.35 - d * 0.12) * 1.3);
          if (dt <= 0.01) continue;
          const px = lerp(startX, endX, easeOutCubic(dt));
          const py = m.dCy + (d - 2) * (m.diskR * 0.065) * (1 - dt * 0.55);
          ctx.fillStyle = rgba(COL_WARM, 0.28 * dt);
          ctx.beginPath();
          ctx.arc(px, py, 4.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = rgba(COL_GOLD_BRIGHT, 0.94 * dt * pulse);
          ctx.beginPath();
          ctx.arc(px, py, 1.85, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // IV · THRESHOLD DAWN — Matching Left Disk solar rim cradling blurred human contour
      if (step4 > 0.01) {
        ctx.save();
        const dawnGrad = ctx.createRadialGradient(
          m.humanX,
          m.humanY + m.humanH * 0.15,
          2,
          m.humanX,
          m.humanY,
          m.diskR * 0.92
        );
        dawnGrad.addColorStop(0, rgba(COL_GOLD_BRIGHT, 0.42 * step4 * pulse));
        dawnGrad.addColorStop(0.55, rgba(COL_WARM, 0.18 * step4));
        dawnGrad.addColorStop(1, rgba(COL_WARM, 0));
        ctx.fillStyle = dawnGrad;
        ctx.beginPath();
        ctx.arc(m.leftCx, m.dCy, m.diskR * 0.95, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = rgba(COL_WARM, 0.24 * step4 * pulse);
        ctx.lineWidth = 7.0;
        ctx.beginPath();
        ctx.arc(m.leftCx, m.dCy, m.diskR * 0.96, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();

        ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.9 * step4);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(m.leftCx, m.dCy, m.diskR * 0.96, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        ctx.restore();
      }
    } else if (rs === 'silent_archive') {
      ctx.save();
      if (step2 > 0.01 && step4 < 0.85) {
        const sweepX = lerp(box.x + box.w * 0.06, box.x + box.w * 0.94, (u * 2.2) % 1);
        ctx.strokeStyle = rgba(COL_COOL, 0.45 * step2 * (1 - step4 * 0.65));
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sweepX, m.dCy - m.diskR * 0.85);
        ctx.lineTo(sweepX, m.dCy + m.diskR * 0.85);
        ctx.stroke();
      }
      if (step3 > 0.01) {
        ctx.strokeStyle = rgba(COL_COOL, 0.6 * step3);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(m.cx - 18, m.dCy);
        ctx.lineTo(m.cx + 18, m.dCy);
        ctx.moveTo(m.cx, m.dCy - 18);
        ctx.lineTo(m.cx, m.dCy + 18);
        ctx.stroke();
      }
      if (step4 > 0.01) {
        ctx.textAlign = 'center';
        ctx.font = '10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = rgba(COL_COOL, 0.86 * step4);
        ctx.fillText(endgameData.odysseySteps.silentArchive.headline, m.cx, m.dCy - 10);
      }
      ctx.restore();
    } else {
      const glow = Math.max(step1 * 0.45, step2) * (0.85 + 0.15 * Math.sin(this.elapsedSec * 1.6));
      if (glow > 0.01) {
        ctx.save();
        const hearth = ctx.createRadialGradient(
          m.humanX,
          m.humanY,
          2,
          m.humanX,
          m.humanY,
          m.diskR * 0.72
        );
        hearth.addColorStop(0, rgba(COL_MINT, 0.28 * glow));
        hearth.addColorStop(0.5, rgba(COL_WARM, 0.2 * glow));
        hearth.addColorStop(1, rgba(COL_WARM, 0));
        ctx.fillStyle = hearth;
        ctx.beginPath();
        ctx.arc(m.humanX, m.humanY, m.diskR * 0.72, 0, Math.PI * 2);
        ctx.fill();
        if (step4 > 0.01) {
          const sx = m.leftCx - m.diskR * 1.15;
          const sy = m.dCy - m.diskR * 0.14;
          ctx.fillStyle = rgba(COL_MINT, 0.88 * step4);
          ctx.beginPath();
          ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.textAlign = 'right';
          ctx.font = '9px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = rgba(COL_MINT, 0.72 * step4);
          ctx.fillText(endgameData.odysseySteps.warmDrift.siblingTag, sx - 8, sy + 3);
        }
        ctx.restore();
      }
    }

    // Borderless centered whisper
    const stepIdx = u >= 0.78 ? 3 : u >= 0.56 ? 2 : u >= 0.34 ? 1 : u >= 0.14 ? 0 : -1;
    let whisper = 'Twenty years later, an incoming carrier catches the blurred plate.';
    if (rs === 'silent_archive' && stepIdx >= 1) {
      whisper = endgameData.odysseySteps.silentArchive.whisper;
    } else if (rs === 'warm_drift' && stepIdx >= 1) {
      whisper = endgameData.odysseySteps.warmDrift.whisper;
    } else if (stepIdx >= 0) {
      const sSpec = endgameData.odysseySteps.responded[stepIdx];
      whisper =
        stepIdx === 3
          ? this.evalResult.strongEquilibrium
            ? sSpec.strongWhisper ?? ''
            : sSpec.partialWhisper ?? ''
          : sSpec.whisper ?? '';
    }
    this.drawCenteredWhisper(ctx, w, h, whisper, u < 0.14 ? 0.78 : 0.92);
  }

  private drawCenteredWhisper(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    text: string,
    alpha: number
  ): void {
    const isMobile = w < 920 || h < 420;
    const baseY = h - (isMobile ? 42 : Math.max(48, h * 0.075));
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = isMobile
      ? 'italic 11.5px "Iowan Old Style", Georgia, serif'
      : 'italic 14px "Iowan Old Style", Georgia, serif';
    ctx.fillStyle = rgba(COL_ICE, alpha);
    const maxChars = isMobile ? 76 : 112;
    const clipped = text.length > maxChars ? `${text.slice(0, maxChars - 1)}…` : text;
    ctx.fillText(clipped, w * 0.5, baseY);
    ctx.restore();
  }
}
