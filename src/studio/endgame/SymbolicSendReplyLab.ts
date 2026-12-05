import {
  RUN_PRESETS,
  getIncludedObservations,
  getIntactIncludedRecordings,
  getOutboundAnimSpec,
  getSymbolicReplySpec,
  resolveSymbolicOutcome,
} from './endgameCatalog';
import {
  SPARSE_VORONOI_SEAMS,
  getDualDiskLayoutMetrics,
  invalidatePlaquePalimpsestCache,
  renderBlurredPlaquePalimpsest,
  renderEngravedPlaque,
} from './plaqueEngravingRenderer';
import type { EndgameAudioEngine } from './endgameAudio';
import type {
  DreamRecordingSpec,
  EndgameAssetBank,
  EndgameRunState,
  OutboundAnimId,
  OutboundAnimSpec,
  PlaqueDesignId,
  ReplyState,
  ResolvedSymbolicOutcome,
  SymbolicReplyId,
  SymbolicReplySpec,
  SymbolicReplyStepSpec,
  WakingObservationSpec,
} from './types';

export interface SymbolicSendReplyCallbacks {
  onComplete?: () => void;
}

export interface SymbolicSendReplyConfig {
  plaqueDesignId: PlaqueDesignId;
  outboundId: OutboundAnimId;
  replyId: SymbolicReplyId;
  viewPhase: 'both' | 'send' | 'reply';
}

type RGB = readonly [number, number, number];

const STYLE_ELEMENT_ID = 'es-symbolic-send-reply-lab-styles';
const SHELL_NODE_COUNT = 32;
const EPOCH_TICK_COUNT = 180;
const STATIC_SEED_COUNT = 260;
const DUST_MOTE_COUNT = 48;
const SHARD_COUNT = 28;
const SHARD_STRIDE = 16; // cx, cy, rad, hash, phase, rot, 5x (dx, dy)

const COL_COOL: RGB = [128, 194, 219];
const COL_WARM: RGB = [235, 176, 98];
const COL_GOLD_BRIGHT: RGB = [255, 224, 166];
const COL_MINT: RGB = [111, 214, 182];
const COL_ICE: RGB = [218, 234, 248];

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  const k = 1 - clamp01(t);
  return 1 - k * k * k;
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function smoothstep01(edge0: number, edge1: number, x: number): number {
  const denom = edge1 - edge0;
  if (Math.abs(denom) < 0.0001) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / denom);
  return t * t * (3 - 2 * t);
}

function rgba(rgb: RGB, alpha: number): string {
  const a = clamp01(alpha);
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a.toFixed(3)})`;
}

function cloneRunState(run: EndgameRunState): EndgameRunState {
  return {
    ...run,
    prunedPersonaIds: [...run.prunedPersonaIds],
    includedRecordingIds: [...run.includedRecordingIds],
    includedObservationIds: [...run.includedObservationIds],
  };
}

function injectStyles(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ELEMENT_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ELEMENT_ID;
  style.textContent = `
.es-ssr-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  background: #04060b;
  color: #edf1f5;
  font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
  overflow: hidden;
  box-sizing: border-box;
}
.es-ssr-root * {
  box-sizing: border-box;
}
.es-ssr-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 14px;
  background: rgba(7, 10, 17, 0.94);
  border-bottom: 1px solid rgba(186, 212, 235, 0.14);
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  flex-shrink: 0;
}
.es-ssr-phase-group {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.es-ssr-phase-badge {
  color: #ebb062;
  white-space: nowrap;
}
.es-ssr-outcome-pill {
  padding: 2px 7px;
  border-radius: 2px;
  border: 1px solid rgba(186, 212, 235, 0.24);
  color: #c9dceb;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-ssr-outcome-pill.is-responded {
  border-color: rgba(235, 176, 98, 0.65);
  background: rgba(235, 176, 98, 0.12);
  color: #ffe3b0;
}
.es-ssr-outcome-pill.is-silent {
  border-color: rgba(128, 194, 219, 0.55);
  background: rgba(128, 194, 219, 0.1);
  color: #bfe4f4;
}
.es-ssr-outcome-pill.is-drift {
  border-color: rgba(111, 214, 182, 0.55);
  background: rgba(111, 214, 182, 0.1);
  color: #b7f1de;
}
.es-ssr-clock {
  color: #80c2db;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.es-ssr-viewport {
  position: relative;
  flex: 1 1 auto;
  min-height: 220px;
  background: #03050a;
  overflow: hidden;
}
.es-ssr-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
.es-ssr-transport {
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  padding: 8px 14px calc(8px + env(safe-area-inset-bottom, 0px));
  background: rgba(6, 9, 15, 0.96);
  border-top: 1px solid rgba(186, 212, 235, 0.14);
  flex-shrink: 0;
}
.es-ssr-step-group {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding-left: 4px;
  border-left: 1px solid rgba(186, 212, 235, 0.14);
}
.es-ssr-step-btn {
  appearance: none;
  border: 1px solid rgba(186, 212, 235, 0.2);
  background: rgba(11, 16, 26, 0.88);
  color: rgba(214, 224, 236, 0.72);
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 9.5px;
  letter-spacing: 0.04em;
  padding: 4px 7px;
  border-radius: 2px;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}
.es-ssr-step-btn:hover:not(:disabled) {
  border-color: rgba(235, 176, 98, 0.65);
  color: #f6dfb2;
}
.es-ssr-step-btn.is-active {
  border-color: rgba(235, 176, 98, 0.75);
  background: rgba(235, 176, 98, 0.14);
  color: #f8e4bc;
}
.es-ssr-step-btn:disabled {
  opacity: 0.32;
  cursor: default;
}
.es-ssr-btn-group {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.es-ssr-btn {
  appearance: none;
  border: 1px solid rgba(186, 212, 235, 0.24);
  background: rgba(11, 16, 26, 0.92);
  color: #edf1f5;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  padding: 5px 9px;
  border-radius: 2px;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
}
.es-ssr-btn:hover {
  border-color: #80c2db;
  color: #ffffff;
}
.es-ssr-btn:focus-visible {
  outline: 1px solid #ebb062;
  outline-offset: 2px;
}
.es-ssr-btn.is-primary {
  border-color: rgba(235, 176, 98, 0.65);
  color: #fbe6be;
  background: rgba(235, 176, 98, 0.12);
}
.es-ssr-btn.is-primary:hover {
  border-color: #ebb062;
  background: rgba(235, 176, 98, 0.22);
}
.es-ssr-btn.is-active {
  border-color: #80c2db;
  background: rgba(128, 194, 219, 0.18);
  color: #e6f7ff;
}
.es-ssr-scrub {
  position: relative;
  height: 24px;
  min-width: 120px;
  background:
    repeating-linear-gradient(
      90deg,
      rgba(186, 212, 235, 0.12) 0 1px,
      transparent 1px 18px
    ),
    rgba(5, 8, 14, 0.95);
  border: 1px solid rgba(186, 212, 235, 0.22);
  border-radius: 2px;
  cursor: ew-resize;
  touch-action: none;
  overflow: hidden;
  outline: none;
}
.es-ssr-scrub:focus-visible {
  border-color: #ebb062;
}
.es-ssr-scrub-fill {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 0%;
  background: linear-gradient(90deg, rgba(128, 194, 219, 0.24), rgba(235, 176, 98, 0.34));
  pointer-events: none;
}
.es-ssr-scrub-seam {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #6fd6b6;
  pointer-events: none;
}
.es-ssr-scrub-tick {
  position: absolute;
  top: 4px;
  bottom: 4px;
  width: 1px;
  background: rgba(235, 176, 98, 0.34);
  pointer-events: none;
}
.es-ssr-scrub-head {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 3px;
  margin-left: -1.5px;
  background: #fff4d8;
  pointer-events: none;
}
.es-ssr-scrub-label {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 9px;
  letter-spacing: 0.08em;
  color: rgba(232, 240, 248, 0.85);
  pointer-events: none;
  gap: 8px;
}
.es-ssr-scrub-act {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.es-ssr-scrub-time {
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
  color: #f6dfb2;
}
@media (max-width: 920px), (max-height: 480px) {
  .es-ssr-topbar {
    padding: 4px 10px;
    font-size: 8.5px;
  }
  .es-ssr-viewport {
    min-height: 120px;
  }
  .es-ssr-step-btn {
    padding: 3px 5px;
    font-size: 8px;
  }
  .es-ssr-transport {
    padding: 5px 10px calc(5px + env(safe-area-inset-bottom, 0px));
    gap: 6px;
  }
  .es-ssr-btn {
    padding: 4px 7px;
    font-size: 8.5px;
  }
  .es-ssr-scrub {
    height: 20px;
  }
}
`;
  document.head.appendChild(style);
}

export class SymbolicSendReplyLab {
  private readonly assets: EndgameAssetBank;
  private readonly audio: EndgameAudioEngine;
  private readonly callbacks: SymbolicSendReplyCallbacks;

  private container: HTMLElement | null = null;
  private viewportEl: HTMLDivElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private c2d: CanvasRenderingContext2D | null = null;
  private resizeObserver: ResizeObserver | null = null;

  private phaseBadgeEl: HTMLSpanElement | null = null;
  private outcomePillEl: HTMLSpanElement | null = null;
  private clockEl: HTMLSpanElement | null = null;
  private playBtnEl: HTMLButtonElement | null = null;
  private speedButtons: HTMLButtonElement[] = [];
  private scrubEl: HTMLDivElement | null = null;
  private scrubFillEl: HTMLDivElement | null = null;
  private scrubSeamEl: HTMLDivElement | null = null;
  private scrubHeadEl: HTMLDivElement | null = null;
  private scrubActEl: HTMLSpanElement | null = null;
  private scrubTimeEl: HTMLSpanElement | null = null;
  private stepButtons: HTMLButtonElement[] = [];
  private scrubTickEls: HTMLDivElement[] = [];

  private config: SymbolicSendReplyConfig = {
    plaqueDesignId: 'd3_sacred_wedge',
    outboundId: 's1_plaque_wakeup',
    replyId: 'k4_threshold_dawn',
    viewPhase: 'both',
  };
  private runState: EndgameRunState = cloneRunState(RUN_PRESETS[0].runState);

  // Derived specs & live plaque flags (updated only on config/run change — zero per-frame allocations)
  private outboundSpec: OutboundAnimSpec = getOutboundAnimSpec('s1_plaque_wakeup');
  private replySpec: SymbolicReplySpec = getSymbolicReplySpec('k4_threshold_dawn');
  private resolved: ResolvedSymbolicOutcome = resolveSymbolicOutcome(RUN_PRESETS[0].runState);
  private intactRecs: DreamRecordingSpec[] = [];
  private includedObs: WakingObservationSpec[] = [];

  // Timeline & playback state
  private width = 1280;
  private height = 720;
  private dpr = 1;
  private visible = false;
  private playing = true;
  private speed: 1 | 2 | 4 = 1;
  private currentSec = 0;
  private elapsedSec = 0;
  private rafId = 0;
  private lastTs = 0;
  private scrubbing = false;
  private completedFired = false;

  // Reusable current-segment snapshot (zero per-frame allocations)
  private segMode: 'send' | 'reply' = 'send';
  private segU = 0;
  private segReplyStepIndex = -1;
  private segCode = '';
  private segLabel = '';
  private segCaption = '';
  private segRealYearsOffset = 0;

  // Audio milestone latches
  private latchPlaqueSeal = false;
  private latchLaunchSurge = false;
  private latchFreezeStep = 0;
  private latchOdysseyStep = 0;
  private lastHudUpdateTime = -1;

  // Precomputed deterministic buffers (0 per-frame allocations)
  private readonly epochTicks: Float32Array;
  private readonly dustMotes: Float32Array;
  private readonly staticSeeds: Float32Array;
  private readonly shellNodes: Float32Array;
  private readonly shellEdges: Uint16Array;
  private readonly shellProjX: Float32Array;
  private readonly shellProjY: Float32Array;
  private readonly shellProjZ: Float32Array;
  private readonly shards: Float32Array;

  constructor(
    assets: EndgameAssetBank,
    audio: EndgameAudioEngine,
    callbacks: SymbolicSendReplyCallbacks = {}
  ) {
    this.assets = assets;
    this.audio = audio;
    this.callbacks = callbacks;

    let seed = 141941803;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // 180 epoch ticks for the 20-year watch ring
    this.epochTicks = new Float32Array(EPOCH_TICK_COUNT * 3);
    for (let i = 0; i < EPOCH_TICK_COUNT; i++) {
      this.epochTicks[i * 3] = (i / EPOCH_TICK_COUNT) * Math.PI * 2 + (rand() - 0.5) * 0.02;
      this.epochTicks[i * 3 + 1] = 0.62 + (i % 5) * 0.088 + rand() * 0.025;
      this.epochTicks[i * 3 + 2] = 0.25 + rand() * 0.75;
    }

    // 48 drifting starlight motes
    this.dustMotes = new Float32Array(DUST_MOTE_COUNT * 3);
    for (let i = 0; i < DUST_MOTE_COUNT; i++) {
      this.dustMotes[i * 3] = rand();
      this.dustMotes[i * 3 + 1] = rand();
      this.dustMotes[i * 3 + 2] = 0.45 + rand() * 1.45;
    }

    // 260 deterministic cryo static / frost specks
    this.staticSeeds = new Float32Array(STATIC_SEED_COUNT * 4);
    for (let i = 0; i < STATIC_SEED_COUNT; i++) {
      this.staticSeeds[i * 4] = rand();
      this.staticSeeds[i * 4 + 1] = rand();
      this.staticSeeds[i * 4 + 2] = 1.2 + rand() * 5.2;
      this.staticSeeds[i * 4 + 3] = rand();
    }

    // 32-node spherical 10.0 LY survey net
    // Node 0 = #1419 (You), Node 1 = #1420 (14 light-min neighbor), Node 2 = #1418 (off-phase)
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
    let sampleIdx = 0;
    while (placed < SHELL_NODE_COUNT && sampleIdx < 160) {
      const t =
        sampleIdx < bgSamples ? (sampleIdx + 0.5) / bgSamples : (sampleIdx * 0.6180339887) % 1;
      const y = 1 - 2 * clamp01(t);
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * sampleIdx + 0.65;
      const x = Math.cos(theta) * rad;
      const z = Math.sin(theta) * rad;
      sampleIdx++;

      const dot0 = x * this.shellNodes[0] + y * this.shellNodes[1] + z * this.shellNodes[2];
      const dot1 = x * this.shellNodes[3] + y * this.shellNodes[4] + z * this.shellNodes[5];
      const dot2 = x * this.shellNodes[6] + y * this.shellNodes[7] + z * this.shellNodes[8];
      if (dot0 > 0.9 || dot1 > 0.9 || dot2 > 0.9) continue;

      this.shellNodes[placed * 3] = x;
      this.shellNodes[placed * 3 + 1] = y;
      this.shellNodes[placed * 3 + 2] = z;
      placed++;
    }

    const edgeSet = new Set<number>();
    const edgeList: number[] = [];
    for (let i = 0; i < SHELL_NODE_COUNT; i++) {
      const ax = this.shellNodes[i * 3];
      const ay = this.shellNodes[i * 3 + 1];
      const az = this.shellNodes[i * 3 + 2];
      const bestIdx = [-1, -1, -1];
      const bestDot = [-2, -2, -2];
      for (let j = 0; j < SHELL_NODE_COUNT; j++) {
        if (i === j) continue;
        const d =
          ax * this.shellNodes[j * 3] +
          ay * this.shellNodes[j * 3 + 1] +
          az * this.shellNodes[j * 3 + 2];
        if (d > bestDot[0]) {
          bestDot[2] = bestDot[1];
          bestIdx[2] = bestIdx[1];
          bestDot[1] = bestDot[0];
          bestIdx[1] = bestIdx[0];
          bestDot[0] = d;
          bestIdx[0] = j;
        } else if (d > bestDot[1]) {
          bestDot[2] = bestDot[1];
          bestIdx[2] = bestIdx[1];
          bestDot[1] = d;
          bestIdx[1] = j;
        } else if (d > bestDot[2]) {
          bestDot[2] = d;
          bestIdx[2] = j;
        }
      }
      for (let k = 0; k < 3; k++) {
        const j = bestIdx[k];
        if (j < 0) continue;
        const a = i < j ? i : j;
        const b = i < j ? j : i;
        if (a === 0 && b === 1) continue;
        const key = (a << 8) | b;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edgeList.push(a, b);
        }
      }
    }
    this.shellEdges = new Uint16Array(edgeList);

    // 28 fractured C2+FR2 Voronoi shards
    this.shards = new Float32Array(SHARD_COUNT * SHARD_STRIDE);
    for (let i = 0; i < SHARD_COUNT; i++) {
      const base = i * SHARD_STRIDE;
      const ring = i < 8 ? 0.34 : i < 18 ? 0.72 : 1.15;
      const angBase =
        i < 8
          ? (i / 8) * Math.PI * 2 + 0.15
          : i < 18
            ? ((i - 8) / 10) * Math.PI * 2 + 0.38
            : ((i - 18) / 10) * Math.PI * 2 + 0.11;
      const dist = ring * (0.88 + rand() * 0.28);
      this.shards[base + 0] = Math.cos(angBase) * dist;
      this.shards[base + 1] = Math.sin(angBase) * dist;
      this.shards[base + 2] = (i < 8 ? 0.26 : i < 18 ? 0.33 : 0.42) * (0.85 + rand() * 0.3);
      this.shards[base + 3] = rand();
      this.shards[base + 4] = rand() * Math.PI * 2;
      this.shards[base + 5] = (rand() - 0.5) * 0.5;
      for (let v = 0; v < 5; v++) {
        const va = (v / 5) * Math.PI * 2 + (rand() - 0.5) * 0.32;
        const vr = 0.78 + rand() * 0.36;
        this.shards[base + 6 + v * 2] = Math.cos(va) * vr;
        this.shards[base + 6 + v * 2 + 1] = Math.sin(va) * vr;
      }
    }

    this.refreshDerived();
  }

  mount(container: HTMLElement): void {
    injectStyles();
    this.dispose();

    this.container = container;
    container.innerHTML = '';

    const root = document.createElement('div');
    root.className = 'es-ssr-root';

    const topbar = document.createElement('div');
    topbar.className = 'es-ssr-topbar';

    const phaseGroup = document.createElement('div');
    phaseGroup.className = 'es-ssr-phase-group';

    const phaseBadge = document.createElement('span');
    phaseBadge.className = 'es-ssr-phase-badge';

    const outcomePill = document.createElement('span');
    outcomePill.className = 'es-ssr-outcome-pill';

    phaseGroup.appendChild(phaseBadge);
    phaseGroup.appendChild(outcomePill);

    const clock = document.createElement('span');
    clock.className = 'es-ssr-clock';

    topbar.appendChild(phaseGroup);
    topbar.appendChild(clock);

    const viewport = document.createElement('div');
    viewport.className = 'es-ssr-viewport';

    const canvas = document.createElement('canvas');
    canvas.className = 'es-ssr-canvas';
    viewport.appendChild(canvas);

    const transport = document.createElement('div');
    transport.className = 'es-ssr-transport';

    const leftBtns = document.createElement('div');
    leftBtns.className = 'es-ssr-btn-group';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'es-ssr-btn is-primary';
    playBtn.textContent = 'PAUSE';
    playBtn.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playCue('choice_click', 0.65);
      if (this.currentSec >= this.getTotalDurationSec() - 0.02 && !this.playing) {
        this.playFromStart();
        return;
      }
      this.playing = !this.playing;
      this.updateTransportDom(true);
    });

    const restartBtn = document.createElement('button');
    restartBtn.type = 'button';
    restartBtn.className = 'es-ssr-btn';
    restartBtn.textContent = 'RESTART';
    restartBtn.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playCue('choice_click', 0.7);
      this.playFromStart();
    });

    const toEndGroup = document.createElement('div');
    toEndGroup.className = 'es-ssr-btn-group';

    const toEndBtn = document.createElement('button');
    toEndBtn.type = 'button';
    toEndBtn.className = 'es-ssr-btn';
    toEndBtn.textContent = 'TO END';
    toEndBtn.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playCue('tick', 0.65);
      const total = this.getTotalDurationSec();
      this.currentSec = Math.max(0, total - 0.01);
      this.playing = false;
      this.completedFired = true;
      this.syncLatchesToTime(this.currentSec);
      this.updateTransportDom(true);
      this.render();
    });
    toEndGroup.appendChild(toEndBtn);

    const stepGroup = document.createElement('div');
    stepGroup.className = 'es-ssr-step-group';
    this.stepButtons = [];
    for (let s = 1; s <= 4; s++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'es-ssr-step-btn';
      btn.dataset.stepJump = String(s);
      btn.textContent = s === 1 ? 'I' : s === 2 ? 'II' : s === 3 ? 'III' : 'IV';
      btn.title = `Jump to Odyssey Reply Step ${btn.textContent}`;
      btn.addEventListener('click', () => {
        this.jumpToOdysseyStep(s - 1);
      });
      stepGroup.appendChild(btn);
      this.stepButtons.push(btn);
    }
    toEndGroup.appendChild(stepGroup);

    leftBtns.appendChild(playBtn);
    leftBtns.appendChild(restartBtn);

    const scrub = document.createElement('div');
    scrub.className = 'es-ssr-scrub';
    scrub.setAttribute('role', 'slider');
    scrub.setAttribute('tabindex', '0');
    scrub.setAttribute('aria-label', 'Sequence Timeline Scrub');
    scrub.setAttribute('aria-valuemin', '0');
    scrub.setAttribute('aria-valuemax', '100');
    scrub.setAttribute('aria-valuenow', '0');

    const scrubFill = document.createElement('div');
    scrubFill.className = 'es-ssr-scrub-fill';
    const scrubSeam = document.createElement('div');
    scrubSeam.className = 'es-ssr-scrub-seam';
    const scrubHead = document.createElement('div');
    scrubHead.className = 'es-ssr-scrub-head';
    const scrubLabel = document.createElement('div');
    scrubLabel.className = 'es-ssr-scrub-label';
    const scrubAct = document.createElement('span');
    scrubAct.className = 'es-ssr-scrub-act';
    const scrubTime = document.createElement('span');
    scrubTime.className = 'es-ssr-scrub-time';
    scrubLabel.appendChild(scrubAct);
    scrubLabel.appendChild(scrubTime);

    scrub.appendChild(scrubFill);
    scrub.appendChild(scrubSeam);
    this.scrubTickEls = [];
    for (let s = 0; s < 4; s++) {
      const tick = document.createElement('div');
      tick.className = 'es-ssr-scrub-tick';
      scrub.appendChild(tick);
      this.scrubTickEls.push(tick);
    }
    scrub.appendChild(scrubHead);
    scrub.appendChild(scrubLabel);

    const handleScrubAtClientX = (clientX: number) => {
      const rect = scrub.getBoundingClientRect();
      if (rect.width <= 1) return;
      const norm = clamp01((clientX - rect.left) / rect.width);
      this.seekNormalized(norm);
    };

    scrub.addEventListener('pointerdown', (e: PointerEvent) => {
      this.audio.unlock();
      this.scrubbing = true;
      scrub.setPointerCapture(e.pointerId);
      handleScrubAtClientX(e.clientX);
    });
    scrub.addEventListener('pointermove', (e: PointerEvent) => {
      if (!this.scrubbing) return;
      handleScrubAtClientX(e.clientX);
    });
    scrub.addEventListener('pointerup', (e: PointerEvent) => {
      if (!this.scrubbing) return;
      this.scrubbing = false;
      if (scrub.hasPointerCapture(e.pointerId)) {
        scrub.releasePointerCapture(e.pointerId);
      }
      this.audio.playCue('tick', 0.45);
    });
    scrub.addEventListener('pointercancel', () => {
      this.scrubbing = false;
    });
    scrub.addEventListener('keydown', (e: KeyboardEvent) => {
      const total = Math.max(0.1, this.getTotalDurationSec());
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.seekNormalized(clamp01(this.currentSec / total + 0.04));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.seekNormalized(clamp01(this.currentSec / total - 0.04));
      } else if (e.key === 'Home') {
        e.preventDefault();
        this.seekNormalized(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        this.seekNormalized(1);
      } else if (e.key === ' ') {
        e.preventDefault();
        this.playing = !this.playing;
        this.updateTransportDom(true);
      }
    });

    const speedGroup = document.createElement('div');
    speedGroup.className = 'es-ssr-btn-group';
    this.speedButtons = [];
    for (const spd of [1, 2, 4] as const) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'es-ssr-btn';
      btn.textContent = `${spd}x`;
      btn.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playCue('tick', 0.55);
        this.speed = spd;
        this.updateTransportDom(true);
      });
      speedGroup.appendChild(btn);
      this.speedButtons.push(btn);
    }

    transport.appendChild(leftBtns);
    transport.appendChild(toEndGroup);
    transport.appendChild(scrub);
    transport.appendChild(speedGroup);

    root.appendChild(topbar);
    root.appendChild(viewport);
    root.appendChild(transport);
    container.appendChild(root);

    this.viewportEl = viewport;
    this.canvas = canvas;
    this.c2d = canvas.getContext('2d');
    this.phaseBadgeEl = phaseBadge;
    this.outcomePillEl = outcomePill;
    this.clockEl = clock;
    this.playBtnEl = playBtn;
    this.scrubEl = scrub;
    this.scrubFillEl = scrubFill;
    this.scrubSeamEl = scrubSeam;
    this.scrubHeadEl = scrubHead;
    this.scrubActEl = scrubAct;
    this.scrubTimeEl = scrubTime;

    this.syncSize();
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.syncSize());
      this.resizeObserver.observe(viewport);
    }

    this.updateTransportDom(true);
    this.render();
    if (this.visible) {
      this.startLoop();
    }
  }

  setConfig(opts: SymbolicSendReplyConfig): void {
    const phaseChanged = opts.viewPhase !== this.config.viewPhase;
    const animChanged =
      opts.outboundId !== this.config.outboundId || opts.replyId !== this.config.replyId;
    this.config = { ...opts };
    this.refreshDerived();
    if (phaseChanged || animChanged) {
      this.playFromStart();
    } else {
      this.updateTransportDom(true);
      this.render();
    }
  }

  notifyAssetsReady(): void {
    invalidatePlaquePalimpsestCache();
    if (this.visible) {
      this.render();
    }
  }

  setRunState(run: EndgameRunState): void {
    this.runState = cloneRunState(run);
    this.refreshDerived();
    this.updateTransportDom(true);
    this.render();
  }

  playFromStart(): void {
    this.currentSec = 0;
    this.playing = true;
    this.completedFired = false;
    this.latchPlaqueSeal = false;
    this.latchLaunchSurge = false;
    this.latchFreezeStep = 0;
    this.latchOdysseyStep = 0;
    this.updateTransportDom(true);
    this.render();
    if (this.visible) {
      this.startLoop();
    }
  }

  setVisible(visible: boolean): void {
    if (this.visible === visible) return;
    this.visible = visible;
    if (visible) {
      this.syncSize();
      this.lastTs = performance.now();
      this.startLoop();
      this.render();
    } else {
      this.stopLoop();
    }
  }

  dispose(): void {
    this.stopLoop();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    if (this.container) {
      this.container.innerHTML = '';
    }
    this.container = null;
    this.viewportEl = null;
    this.canvas = null;
    this.c2d = null;
    this.phaseBadgeEl = null;
    this.outcomePillEl = null;
    this.clockEl = null;
    this.playBtnEl = null;
    this.speedButtons = [];
    this.stepButtons = [];
    this.scrubTickEls = [];
    this.scrubEl = null;
    this.scrubFillEl = null;
    this.scrubSeamEl = null;
    this.scrubHeadEl = null;
    this.scrubActEl = null;
    this.scrubTimeEl = null;
  }

  private refreshDerived(): void {
    this.outboundSpec = getOutboundAnimSpec(this.config.outboundId);
    this.replySpec = getSymbolicReplySpec(this.config.replyId);
    this.resolved = resolveSymbolicOutcome(this.runState);
    this.intactRecs = getIntactIncludedRecordings(this.runState);
    this.includedObs = getIncludedObservations(this.runState);
  }

  private jumpToOdysseyStep(stepIdx: number): void {
    const { sendDur, replyDur, totalDur } = this.getPhaseDurations();
    if (replyDur <= 0 || totalDur <= 0) return;
    const steps = this.replySpec.steps ?? [];
    const targetStart =
      steps[stepIdx]?.startNorm ?? (stepIdx === 0 ? 0.14 : stepIdx === 1 ? 0.34 : stepIdx === 2 ? 0.56 : 0.78);
    const targetReplyU = clamp01(targetStart + 0.08);
    const baseOffset = this.config.viewPhase === 'reply' ? 0 : sendDur;
    this.audio.unlock();
    this.currentSec = clamp01((baseOffset + targetReplyU * replyDur) / totalDur) * totalDur;
    this.completedFired = false;
    this.syncLatchesToTime(this.currentSec);
    this.audio.playOdysseyStepTone(
      (stepIdx + 1) as 1 | 2 | 3 | 4,
      this.resolved.replyState
    );
    this.updateTransportDom(true);
    this.render();
  }

  private getPhaseDurations(): { sendDur: number; replyDur: number; totalDur: number } {
    const sDur = this.outboundSpec.durationSec;
    const rDur = this.replySpec.durationSec;
    if (this.config.viewPhase === 'send') {
      return { sendDur: sDur, replyDur: 0, totalDur: sDur };
    }
    if (this.config.viewPhase === 'reply') {
      return { sendDur: 0, replyDur: rDur, totalDur: rDur };
    }
    return { sendDur: sDur, replyDur: rDur, totalDur: sDur + rDur };
  }

  private getTotalDurationSec(): number {
    return this.getPhaseDurations().totalDur;
  }

  private seekNormalized(norm: number): void {
    const total = this.getTotalDurationSec();
    this.currentSec = clamp01(norm) * total;
    this.completedFired = this.currentSec >= total - 0.01;
    this.syncLatchesToTime(this.currentSec);
    this.updateTransportDom(true);
    this.render();
  }

  private syncLatchesToTime(sec: number): void {
    const { sendDur, replyDur } = this.getPhaseDurations();
    if (this.config.viewPhase === 'reply') {
      this.latchPlaqueSeal = true;
      this.latchLaunchSurge = true;
      this.latchFreezeStep = 4;
      const uR = clamp01(sec / Math.max(0.1, this.getTotalDurationSec()));
      this.latchOdysseyStep =
        uR >= 0.78 ? 4 : uR >= 0.56 ? 3 : uR >= 0.34 ? 2 : uR >= 0.14 ? 1 : 0;
      return;
    }
    const uSend = sendDur > 0 ? clamp01(sec / sendDur) : 1;
    this.latchPlaqueSeal = uSend >= 0.04;
    this.latchLaunchSurge = uSend >= 0.3;
    this.latchFreezeStep =
      uSend >= 0.86 ? 4 : uSend >= 0.76 ? 3 : uSend >= 0.66 ? 2 : uSend >= 0.56 ? 1 : 0;
    const uReply = replyDur > 0 ? clamp01((sec - sendDur) / replyDur) : 0;
    this.latchOdysseyStep =
      uReply >= 0.78 ? 4 : uReply >= 0.56 ? 3 : uReply >= 0.34 ? 2 : uReply >= 0.14 ? 1 : 0;
  }

  private syncSize(): void {
    if (!this.viewportEl || !this.canvas || !this.c2d) return;
    const w = Math.max(1, this.viewportEl.clientWidth || 1280);
    const h = Math.max(1, this.viewportEl.clientHeight || 480);
    this.dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    this.width = w;
    this.height = h;
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.c2d.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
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
    if (!this.visible) {
      this.rafId = 0;
      return;
    }
    this.rafId = requestAnimationFrame(this.loop);

    const rawDt = Math.min(0.05, Math.max(0.001, (now - this.lastTs) / 1000));
    this.lastTs = now;
    this.elapsedSec += rawDt;

    const total = this.getTotalDurationSec();
    if (this.playing && !this.scrubbing) {
      this.currentSec = Math.min(total, this.currentSec + rawDt * this.speed);
      this.checkAudioMilestones();
      if (this.currentSec >= total) {
        this.playing = false;
        if (!this.completedFired) {
          this.completedFired = true;
          this.updateTransportDom(true);
          this.callbacks.onComplete?.();
        }
      }
    }

    if (now - this.lastHudUpdateTime > 60) {
      this.lastHudUpdateTime = now;
      this.updateTransportDom(false);
    }

    this.render();
  };

  private checkAudioMilestones(): void {
    if (!this.audio.isEnabled()) return;
    const { sendDur, replyDur } = this.getPhaseDurations();
    const warmth01 = clamp01((this.runState.humanity - 18) / 72);

    if (this.config.viewPhase !== 'reply' && sendDur > 0) {
      const uS = clamp01(this.currentSec / sendDur);
      if (!this.latchPlaqueSeal && uS >= 0.04) {
        this.latchPlaqueSeal = true;
        this.audio.playCue('plaque_etch', 0.72);
        this.audio.playTransmissionSwell(Math.min(2.4, sendDur / this.speed), warmth01);
      }
      if (!this.latchLaunchSurge && uS >= 0.3) {
        this.latchLaunchSurge = true;
        this.audio.playCue('transmit_surge', 0.85);
      }
      const step = uS >= 0.86 ? 4 : uS >= 0.76 ? 3 : uS >= 0.66 ? 2 : uS >= 0.56 ? 1 : 0;
      if (step > this.latchFreezeStep) {
        this.latchFreezeStep = step;
        this.audio.playCue('freeze_tick', 0.55);
      }
    }

    if (this.config.viewPhase !== 'send' && replyDur > 0 && this.currentSec >= sendDur) {
      const uR = clamp01((this.currentSec - sendDur) / replyDur);
      const oStep = uR >= 0.78 ? 4 : uR >= 0.56 ? 3 : uR >= 0.34 ? 2 : uR >= 0.14 ? 1 : 0;
      if (oStep > this.latchOdysseyStep) {
        this.latchOdysseyStep = oStep;
        this.audio.playOdysseyStepTone(
          oStep as 1 | 2 | 3 | 4,
          this.resolved.replyState
        );
      }
    }
  }

  private getActiveStepMeta(u: number): { index: number; step: SymbolicReplyStepSpec | null } {
    const steps = this.replySpec.steps;
    if (!steps || steps.length === 0 || u < 0.14) {
      return { index: -1, step: null };
    }
    for (let i = steps.length - 1; i >= 0; i--) {
      if (u >= steps[i].startNorm) {
        return { index: i, step: steps[i] };
      }
    }
    return { index: 0, step: steps[0] };
  }

  private updateSegmentState(): void {
    const { sendDur, replyDur } = this.getPhaseDurations();
    const inReply =
      this.config.viewPhase === 'reply' ||
      (this.config.viewPhase === 'both' && this.currentSec >= sendDur);

    if (!inReply) {
      const u = clamp01(this.currentSec / Math.max(0.1, sendDur));
      const acts = this.outboundSpec.acts;
      let act = acts[acts.length - 1];
      for (let i = 0; i < acts.length; i++) {
        if (u <= acts[i].endNorm || i === acts.length - 1) {
          act = acts[i];
          break;
        }
      }
      this.segMode = 'send';
      this.segU = u;
      this.segReplyStepIndex = -1;
      this.segCode = act.code;
      this.segLabel = act.label;
      this.segCaption = act.caption;
      this.segRealYearsOffset = u * 20.0;
      return;
    }

    const u = clamp01((this.currentSec - sendDur) / Math.max(0.1, replyDur));
    const phases = this.replySpec.phases;
    const stepMeta = this.getActiveStepMeta(u);
    const inSteps = stepMeta.index >= 0;
    const phase = phases[inSteps ? Math.min(1, phases.length - 1) : 0];
    this.segMode = 'reply';
    this.segU = u;
    this.segReplyStepIndex = stepMeta.index;

    if (inSteps && this.resolved.replyState === 'silent_archive') {
      this.segCode = '05 // 0x00 ARCHIVED';
      this.segLabel = 'NO HUMAN MARK DETECTED';
      this.segCaption =
        stepMeta.index === 0
          ? 'Blurred sent plate inspected by automated telemetry without warmth.'
          : '0x00 // RECEIPT ARCHIVED — Automated filters closed the line without answer.';
    } else if (inSteps && this.resolved.replyState === 'warm_drift') {
      this.segCode = '05 // UNFINISHED SPHERE';
      this.segLabel = 'WARM SILENT DRIFT';
      this.segCaption =
        stepMeta.index === 0
          ? 'Your blurred human imprints glow softly while twin stars stay dark.'
          : 'Distant #1420 breathes beside you; the incomplete sky offers no formal answer.';
    } else if (stepMeta.step) {
      this.segCode = `05 // STEP ${stepMeta.step.numeral}`;
      this.segLabel = stepMeta.step.title;
      this.segCaption = stepMeta.step.whisper;
    } else {
      this.segCode = phase.code;
      this.segLabel = phase.label;
      this.segCaption = phase.caption;
    }
    this.segRealYearsOffset = 20.0;
  }

  private updateTransportDom(forceControls: boolean): void {
    const { sendDur, totalDur } = this.getPhaseDurations();
    this.updateSegmentState();
    const norm = clamp01(this.currentSec / Math.max(0.1, totalDur));

    if (this.phaseBadgeEl) {
      const modeTag =
        this.config.viewPhase === 'both'
          ? 'PLAQUE SEND -> SYMBOLIC REPLY'
          : this.config.viewPhase === 'send'
            ? 'OUTBOUND LAUNCH'
            : 'SYMBOLIC REPLY';
      this.phaseBadgeEl.textContent = `${this.outboundSpec.code} · ${this.replySpec.code} · ${modeTag}`;
    }

    if (this.outcomePillEl) {
      const rs = this.resolved.replyState;
      const rsText =
        rs === 'responded'
          ? 'SYMBOLIC RECOGNITION'
          : rs === 'silent_archive'
            ? 'SILENT ARCHIVE · 0x00'
            : 'WARM INCOMPLETE DRIFT';
      this.outcomePillEl.textContent = `${rsText} · ${this.intactRecs.length} REC · ${this.includedObs.length} OBS`;
      this.outcomePillEl.className = `es-ssr-outcome-pill ${
        rs === 'responded' ? 'is-responded' : rs === 'silent_archive' ? 'is-silent' : 'is-drift'
      }`;
    }

    if (this.clockEl) {
      const totalYr = this.runState.elapsedRealYears + this.segRealYearsOffset;
      this.clockEl.textContent = `+${this.segRealYearsOffset.toFixed(1)} YR WATCH · T+${totalYr.toFixed(1)} YRS`;
    }

    if (this.scrubFillEl) {
      this.scrubFillEl.style.width = `${(norm * 100).toFixed(2)}%`;
    }
    if (this.scrubHeadEl) {
      this.scrubHeadEl.style.left = `${(norm * 100).toFixed(2)}%`;
    }
    if (this.scrubSeamEl) {
      if (this.config.viewPhase === 'both' && totalDur > 0) {
        this.scrubSeamEl.style.display = 'block';
        this.scrubSeamEl.style.left = `${((sendDur / totalDur) * 100).toFixed(2)}%`;
      } else {
        this.scrubSeamEl.style.display = 'none';
      }
    }
    if (this.scrubActEl) {
      this.scrubActEl.textContent = `${this.segCode} · ${this.segLabel}`;
    }
    if (this.scrubTimeEl) {
      this.scrubTimeEl.textContent = `${this.currentSec.toFixed(1)}s / ${totalDur.toFixed(1)}s`;
    }
    if (this.scrubEl) {
      this.scrubEl.setAttribute('aria-valuenow', String(Math.round(norm * 100)));
    }

    // Update step divider ticks across the Reply segment of the scrub bar
    const replyDur = Math.max(0, totalDur - sendDur);
    const showTicks = this.config.viewPhase !== 'send' && replyDur > 0 && totalDur > 0;
    const tickNorms = [0.14, 0.34, 0.56, 0.78];
    for (let i = 0; i < this.scrubTickEls.length; i++) {
      const tickEl = this.scrubTickEls[i];
      if (!showTicks) {
        tickEl.style.display = 'none';
      } else {
        tickEl.style.display = 'block';
        const base = this.config.viewPhase === 'reply' ? 0 : sendDur;
        const pct = ((base + tickNorms[i] * replyDur) / totalDur) * 100;
        tickEl.style.left = `${pct.toFixed(2)}%`;
      }
    }

    for (let i = 0; i < this.stepButtons.length; i++) {
      const btn = this.stepButtons[i];
      btn.disabled = !showTicks;
      btn.classList.toggle('is-active', this.segMode === 'reply' && this.segReplyStepIndex === i);
    }

    if (forceControls) {
      if (this.playBtnEl) {
        this.playBtnEl.textContent = this.playing ? 'PAUSE' : 'PLAY';
      }
      for (let i = 0; i < this.speedButtons.length; i++) {
        const btn = this.speedButtons[i];
        const spd = i === 0 ? 1 : i === 1 ? 2 : 4;
        btn.classList.toggle('is-active', this.speed === spd);
      }
    }
  }

  // ============================================================================
  // RENDERING PIPELINE (DPR-capped, 0 shadowBlur, 0 per-frame heap allocations)
  // ============================================================================

  private render(): void {
    const ctx = this.c2d;
    if (!ctx) return;

    this.updateSegmentState();

    const w = this.width;
    const h = this.height;
    const compact = w < 720 || h < 440;
    const cx = w * 0.5;
    const cy = h * 0.46;
    const r = Math.min(w * (compact ? 0.28 : 0.24), h * (compact ? 0.34 : 0.36));

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#03050a';
    ctx.fillRect(0, 0, w, h);

    this.drawAmbientField(ctx, w, h, cx, cy, r, this.segMode === 'reply' ? 0.85 : 1.0);

    if (this.segMode === 'send') {
      switch (this.config.outboundId) {
        case 's1_plaque_wakeup':
          this.drawS1PlaqueWakeup(ctx, w, h, cx, cy, r, this.segU);
          break;
        case 's2_fractured_corridor':
          this.drawS2FracturedCorridor(ctx, w, h, cx, cy, r, this.segU);
          break;
        case 's3_corridor_to_net':
          this.drawS3CorridorToNet(ctx, w, h, cx, cy, r, this.segU);
          break;
      }
      this.drawLowerLeftCaption(
        ctx,
        w,
        h,
        this.segMode,
        this.segCode,
        this.segLabel,
        this.segCaption
      );
    } else {
      this.drawOdysseyReply(ctx, w, h, cx, cy, r, this.segU, this.resolved.replyState);
    }
  }

  private drawAmbientField(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    cx: number,
    cy: number,
    radius: number,
    alphaMul: number
  ): void {
    ctx.save();

    // Whisper-thin Zeiss crosshair axes
    ctx.strokeStyle = rgba(COL_ICE, 0.065 * alphaMul);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - radius * 1.65, cy);
    ctx.lineTo(cx + radius * 1.65, cy);
    ctx.moveTo(cx, cy - radius * 1.32);
    ctx.lineTo(cx, cy + radius * 1.32);
    ctx.stroke();

    // Outer optical calibration ring
    ctx.strokeStyle = rgba(COL_COOL, 0.1 * alphaMul);
    ctx.setLineDash([2, 8]);
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Deterministic drifting starlight dust motes
    for (let i = 0; i < DUST_MOTE_COUNT; i++) {
      const mx =
        ((this.dustMotes[i * 3] + this.elapsedSec * 0.0028 * this.dustMotes[i * 3 + 2]) % 1) * w;
      const my = this.dustMotes[i * 3 + 1] * h;
      const twinkle = 0.35 + 0.65 * Math.sin(this.elapsedSec * 1.05 + i * 1.7);
      ctx.fillStyle = rgba(COL_ICE, 0.14 * twinkle * alphaMul);
      ctx.fillRect(mx, my, 1.35, 1.35);
    }

    ctx.restore();
  }

  private drawLowerLeftCaption(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    mode: 'send' | 'reply',
    code: string,
    label: string,
    caption: string
  ): void {
    const isMobile = w < 920 || h < 180;
    const leftPad = Math.max(12, w * 0.025);
    const compactShort = h < 170;
    const bottomY = compactShort ? h - 8 : h - Math.max(18, h * 0.045);

    ctx.save();
    ctx.textAlign = 'left';
    ctx.font = compactShort
      ? '9px ui-monospace, SFMono-Regular, Menlo, monospace'
      : '10px ui-monospace, SFMono-Regular, Menlo, monospace';
    const accent =
      mode === 'send'
        ? COL_COOL
        : this.resolved.replyState === 'responded'
          ? COL_WARM
          : this.resolved.replyState === 'warm_drift'
            ? COL_MINT
            : COL_COOL;
    ctx.fillStyle = rgba(accent, 0.88);
    ctx.fillText(
      `${code} · ${label}`,
      leftPad,
      compactShort ? bottomY : bottomY - 17,
      isMobile ? w * 0.56 : w * 0.5
    );

    if (!compactShort) {
      ctx.font = '12.5px "Iowan Old Style", Georgia, serif';
      ctx.fillStyle = 'rgba(232, 238, 246, 0.9)';
      const maxCapW = w < 720 ? w * 0.48 : w * 0.46;
      ctx.fillText(caption, leftPad, bottomY, maxCapW);
    }
    ctx.restore();
  }

  private drawTwinStars(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    alpha: number,
    flareStrength: number,
    warmth01: number
  ): void {
    const starRgb = warmth01 > 0.3 ? COL_WARM : COL_ICE;
    const pulse = 0.88 + 0.12 * Math.sin(this.elapsedSec * 2.1);

    for (let k = 3; k >= 1; k--) {
      ctx.strokeStyle = rgba(starRgb, (0.09 + 0.08 * flareStrength) * k * pulse * alpha);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, (7 + k * 10) * (0.95 + 0.08 * flareStrength), 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = rgba(COL_WARM, (0.68 + 0.32 * warmth01) * alpha);
    ctx.beginPath();
    ctx.arc(x - 3.6, y - 1.6, 3.0 + flareStrength * 1.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgba(COL_ICE, 0.92 * alpha);
    ctx.beginPath();
    ctx.arc(x + 4.4, y + 2.1, 1.95 + flareStrength * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  private projectSurveyShell(
    cx: number,
    cy: number,
    shellR: number,
    yaw: number,
    pitch: number
  ): void {
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    for (let i = 0; i < SHELL_NODE_COUNT; i++) {
      const nx = this.shellNodes[i * 3];
      const ny = this.shellNodes[i * 3 + 1];
      const nz = this.shellNodes[i * 3 + 2];
      const rx = nx * cosY + nz * sinY;
      const rz0 = -nx * sinY + nz * cosY;
      const ry = ny * cosP - rz0 * sinP;
      const rz = ny * sinP + rz0 * cosP;
      this.shellProjX[i] = cx + rx * shellR;
      this.shellProjY[i] = cy + ry * shellR;
      this.shellProjZ[i] = rz;
    }
  }

  private drawStaticSnow(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    intensity: number,
    warmBias: number
  ): void {
    if (intensity <= 0.01) return;
    const frameStep = Math.floor(this.elapsedSec * 22);
    for (let i = 0; i < STATIC_SEED_COUNT; i++) {
      const s0 = this.staticSeeds[i * 4];
      const s1 = this.staticSeeds[i * 4 + 1];
      const len = this.staticSeeds[i * 4 + 2];
      const seedTone = this.staticSeeds[i * 4 + 3];
      const sx = ((s0 + ((frameStep * (37 + (i % 19))) % 997) / 997) % 1) * w;
      const sy = ((s1 + ((frameStep * (13 + (i % 11))) % 613) / 613) % 1) * h;
      const a = (0.035 + 0.16 * seedTone) * intensity;
      const rgb = seedTone < warmBias ? COL_WARM : seedTone > 0.72 ? COL_COOL : COL_ICE;
      ctx.fillStyle = rgba(rgb, a);
      ctx.fillRect(sx, sy, len * (1 + intensity * 1.9), 1.15);
    }
  }

  private drawFracturedShard(
    ctx: CanvasRenderingContext2D,
    idx: number,
    cx: number,
    cy: number,
    scaleR: number,
    spreadOffset: number,
    twistAngle: number
  ): void {
    const base = idx * SHARD_STRIDE;
    const ox = this.shards[base + 0] * scaleR * (1 + spreadOffset);
    const oy = this.shards[base + 1] * scaleR * (1 + spreadOffset);
    const polyR = this.shards[base + 2] * scaleR;
    const rot = this.shards[base + 5] + twistAngle;
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);

    ctx.beginPath();
    for (let v = 0; v < 5; v++) {
      const vx = this.shards[base + 6 + v * 2] * polyR;
      const vy = this.shards[base + 6 + v * 2 + 1] * polyR;
      const px = cx + ox + (vx * cosR - vy * sinR);
      const py = cy + oy + (vx * sinR + vy * cosR);
      if (v === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  /**
   * Computes a balanced full-viewport Dual-Disk framing rectangle centered cleanly
   * with zero overlapping HTML overlays.
   */
  private computePlaqueBox(
    w: number,
    h: number
  ): { x: number; y: number; w: number; h: number } {
    const isShortMobile = h < 190;
    const isMobile = w < 920 || h < 420;
    const maxW = w * 0.84;
    const maxH = h * (isShortMobile ? 0.6 : isMobile ? 0.68 : 0.78);
    const aspect = 1.66;
    let boxW = maxW;
    let boxH = boxW / aspect;
    if (boxH > maxH) {
      boxH = maxH;
      boxW = boxH * aspect;
    }
    const cx = w * 0.5;
    const cy = h * (isShortMobile ? 0.39 : isMobile ? 0.43 : 0.455);
    return { x: cx - boxW * 0.5, y: cy - boxH * 0.5, w: boxW, h: boxH };
  }

  /**
   * Pure optical photon wave-packet racing inward along the 10-LY survey net
   * toward Sol-Centauri (replaces the old miniature flying plaque sprite completely).
   */
  private drawOpticalPhotonPacket(
    ctx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    transitT: number,
    hasHuman: boolean,
    netAlpha: number
  ): void {
    if (transitT <= 0.01 || transitT >= 0.99 || netAlpha <= 0.01) return;
    const bx = lerp(fromX, toX, transitT);
    const by = lerp(fromY, toY, transitT);
    const dx = bx - fromX;
    const dy = by - fromY;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const ux = dx / dist;
    const uy = dy / dist;
    const tailLen = Math.min(dist * 0.85, 58);

    const beamRgb = hasHuman ? COL_WARM : COL_COOL;

    // Tapering coherent carrier beam tail
    const grad = ctx.createLinearGradient(bx - ux * tailLen, by - uy * tailLen, bx, by);
    grad.addColorStop(0, rgba(COL_COOL, 0));
    grad.addColorStop(0.55, rgba(beamRgb, 0.45 * netAlpha));
    grad.addColorStop(1, rgba(COL_GOLD_BRIGHT, 0.95 * netAlpha));
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(bx - ux * tailLen, by - uy * tailLen);
    ctx.lineTo(bx, by);
    ctx.stroke();

    // Two thin harmonic optical wave ringlets surrounding the photon front
    for (let k = 0; k < 2; k++) {
      const pulseR = 6 + ((this.elapsedSec * 14 + k * 7) % 14);
      ctx.strokeStyle = rgba(k === 0 ? beamRgb : COL_COOL, 0.55 * (1 - pulseR / 22) * netAlpha);
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(bx, by, pulseR, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Crisp luminous carrier core (never a miniature disk sprite)
    ctx.fillStyle = rgba(COL_GOLD_BRIGHT, 0.98 * netAlpha);
    ctx.beginPath();
    ctx.arc(bx, by, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // ============================================================================
  // 3 EVOLVED OUTBOUND ANIMATIONS (S1 - S3) · ZERO FLYING PLAQUE SPRITE
  // ============================================================================

  /** S1: Optical slow-scan encodes museum plaque -> pure photon wave-packet crosses 32-node net -> 180-tick 20-year watch */
  private drawS1PlaqueWakeup(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    cx: number,
    cy: number,
    r: number,
    u: number
  ): void {
    const warmth01 = clamp01((this.runState.humanity - 18) / 72);
    const hasHuman = this.intactRecs.length > 0 && this.runState.humanity >= 45;

    // Act 01 (0.00 - 0.30): Calm optical slow-scan dissolves museum Golden Plaque into a coherent beam
    const encodeFade = 1 - smoothstep01(0.24, 0.33, u);
    if (encodeFade > 0.01) {
      const scanT = smoothstep01(0.05, 0.25, u);
      const box = this.computePlaqueBox(w, h);
      renderEngravedPlaque({
        ctx,
        x: box.x,
        y: box.y,
        w: box.w,
        h: box.h,
        designId: this.config.plaqueDesignId,
        runState: this.runState,
        assets: this.assets,
        alpha: encodeFade,
        scanProgress: scanT,
        scanDirection: 'encode',
      });

      // Below scanline completion, compress horizontal carrier filament into focal pinpoint
      if (scanT > 0.5) {
        const lineT = smoothstep01(0.5, 1.0, scanT);
        const halfSpan = lerp(box.w * 0.42, 3, easeOutCubic(lineT));
        ctx.strokeStyle = rgba(hasHuman ? COL_WARM : COL_COOL, 0.78 * encodeFade);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx - halfSpan, cy);
        ctx.lineTo(cx + halfSpan, cy);
        ctx.stroke();

        ctx.fillStyle = rgba(COL_GOLD_BRIGHT, lineT * encodeFade);
        ctx.beginPath();
        ctx.arc(cx, cy, 2.5 + lineT * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Act 02 (0.28 - 0.62): 32-node rotating spherical 10-LY survey net + pure photon wave-packet
    const netAlpha = smoothstep01(0.24, 0.34, u) * (1 - smoothstep01(0.58, 0.68, u));
    if (netAlpha > 0.01) {
      const shellR = r * 0.96;
      this.projectSurveyShell(
        cx,
        cy,
        shellR,
        0.22 * Math.sin(this.elapsedSec * 0.24) + u * 0.65,
        0.25 + 0.05 * Math.cos(this.elapsedSec * 0.18)
      );

      ctx.strokeStyle = rgba(COL_COOL, 0.22 * netAlpha);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, shellR, 0, Math.PI * 2);
      ctx.stroke();

      for (let e = 0; e < this.shellEdges.length; e += 2) {
        const a = this.shellEdges[e];
        const b = this.shellEdges[e + 1];
        const avgZ = (this.shellProjZ[a] + this.shellProjZ[b]) * 0.5;
        ctx.strokeStyle = rgba(COL_COOL, lerp(0.04, 0.2, (avgZ + 1) * 0.5) * netAlpha);
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(this.shellProjX[a], this.shellProjY[a]);
        ctx.lineTo(this.shellProjX[b], this.shellProjY[b]);
        ctx.stroke();
      }

      for (let i = 2; i < SHELL_NODE_COUNT; i++) {
        const dNorm = (this.shellProjZ[i] + 1) * 0.5;
        ctx.fillStyle = rgba(COL_ICE, lerp(0.15, 0.58, dNorm) * netAlpha);
        ctx.beginPath();
        ctx.arc(this.shellProjX[i], this.shellProjY[i], lerp(1.1, 2.0, dNorm), 0, Math.PI * 2);
        ctx.fill();
      }

      const p1419X = this.shellProjX[0];
      const p1419Y = this.shellProjY[0];
      const p1420X = this.shellProjX[1];
      const p1420Y = this.shellProjY[1];

      // 14 light-min neighbor chord (#1419 <-> #1420)
      ctx.strokeStyle = rgba(COL_MINT, 0.62 * netAlpha);
      ctx.lineWidth = 1.45;
      ctx.beginPath();
      ctx.moveTo(p1419X, p1419Y);
      ctx.lineTo(p1420X, p1420Y);
      ctx.stroke();

      // Outbound 10-LY path from #1419 to Sol-Centauri center
      ctx.strokeStyle = rgba(hasHuman ? COL_WARM : COL_COOL, 0.36 * netAlpha);
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(p1419X, p1419Y);
      ctx.lineTo(cx, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      const transitT = smoothstep01(0.3, 0.56, u);
      const arrivalBurst = smoothstep01(0.54, 0.59, u) * (1 - smoothstep01(0.59, 0.68, u));
      this.drawTwinStars(ctx, cx, cy, netAlpha, arrivalBurst, warmth01);

      this.drawOpticalPhotonPacket(
        ctx,
        p1419X,
        p1419Y,
        cx,
        cy,
        transitT,
        hasHuman,
        netAlpha
      );

      if (arrivalBurst > 0.01) {
        ctx.strokeStyle = rgba(hasHuman ? COL_WARM : COL_COOL, 0.72 * arrivalBurst);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 12 + arrivalBurst * r * 0.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = '#ebb062';
      ctx.beginPath();
      ctx.arc(p1419X, p1419Y, 4.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6fd6b6';
      ctx.beginPath();
      ctx.arc(p1420X, p1420Y, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = rgba(COL_WARM, 0.86 * netAlpha);
      ctx.fillText('1419 (YOU)', p1419X + 9, p1419Y + 3);
      ctx.fillStyle = rgba(COL_MINT, 0.86 * netAlpha);
      ctx.fillText('1420 · 14 LM', p1420X + 9, p1420Y + 3);

      if (this.runState.secondarySiblingFound) {
        const p1418X = this.shellProjX[2];
        const p1418Y = this.shellProjY[2];
        ctx.strokeStyle = rgba(COL_COOL, 0.42 * netAlpha);
        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.moveTo(p1418X, p1418Y);
        ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#80c2db';
        ctx.beginPath();
        ctx.arc(p1418X, p1418Y, 2.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = rgba(COL_COOL, 0.8 * netAlpha);
        ctx.fillText('1418 (OFF-PHASE)', p1418X + 8, p1418Y + 3);
      }
    }

    // Act 03 (0.62 - 1.00): 180-tick 20-year watch ring
    const freezeAlpha = smoothstep01(0.6, 0.68, u);
    if (freezeAlpha > 0.01) {
      const years = smoothstep01(0.62, 0.96, u) * 20.0;
      const sweep = smoothstep01(0.62, 0.96, u);
      const openFinal = smoothstep01(0.92, 1.0, u);
      const frostAlpha = freezeAlpha * (1 - openFinal * 0.55);

      for (let i = 0; i < EPOCH_TICK_COUNT; i++) {
        const ang = this.epochTicks[i * 3] - Math.PI * 0.5;
        const radNorm = this.epochTicks[i * 3 + 1];
        const lit = i / EPOCH_TICK_COUNT <= sweep ? 1 : 0.22;
        const r0 = r * radNorm;
        ctx.strokeStyle = rgba(COL_ICE, lit * 0.44 * frostAlpha);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
        ctx.lineTo(cx + Math.cos(ang) * (r0 + 5), cy + Math.sin(ang) * (r0 + 5));
        ctx.stroke();
      }

      ctx.strokeStyle = rgba(hasHuman ? COL_WARM : COL_COOL, 0.82 * frostAlpha);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.02, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * sweep);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '500 22px "Iowan Old Style", Georgia, serif';
      ctx.fillStyle = rgba(COL_ICE, 0.95 * freezeAlpha);
      ctx.fillText(`+${years.toFixed(1)} YRS`, cx, cy - 2);
      ctx.font = '9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = rgba(hasHuman ? COL_WARM : COL_COOL, 0.85 * freezeAlpha);
      ctx.fillText(
        u >= 0.9 ? 'FINAL THAW · RECEIVER UNSEALED' : '10 YR OUTBOUND · 10 YR RETURN',
        cx,
        cy + 18
      );
      ctx.textAlign = 'left';

      this.drawStaticSnow(ctx, w, h, 0.24 * frostAlpha * (1 - openFinal), 0.08);
    }
  }

  /** S2: Slew away from C2+FR2 fractured-moiré dome toward Sol-Centauri aperture, firing clean wavefront rings */
  private drawS2FracturedCorridor(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    cx: number,
    cy: number,
    r: number,
    u: number
  ): void {
    const warmth01 = clamp01((this.runState.humanity - 18) / 72);
    const hasHuman = this.intactRecs.length > 0 && this.runState.humanity >= 45;

    const partT = easeInOutCubic(smoothstep01(0.04, 0.34, u));
    const frostClose = smoothstep01(0.68, 0.88, u);
    const thaw = smoothstep01(0.9, 1.0, u);
    const gap = lerp(0.03, 0.44, partT) * (1 - 0.5 * frostClose) + 0.14 * thaw;

    // 1. C2+FR2 Voronoi fractured sky dome framing the astern corridor
    for (let i = 0; i < SHARD_COUNT; i++) {
      const base = i * SHARD_STRIDE;
      const hash = this.shards[base + 3];
      const phase = this.shards[base + 4];
      const isCore = i < 8;
      const spread = isCore ? gap * 1.45 : gap * 0.55;
      const twist = (hash - 0.5) * 0.14 * partT;

      this.drawFracturedShard(ctx, i, cx, cy, r * 1.15, spread, twist);
      ctx.fillStyle = isCore ? 'rgba(6, 10, 17, 0.78)' : 'rgba(5, 8, 14, 0.9)';
      ctx.fill();

      const moireBeat = 0.45 + 0.55 * Math.sin(this.elapsedSec * (1.2 - frostClose * 0.7) + phase);
      const edgeRgb = isCore && hasHuman ? COL_WARM : COL_COOL;
      ctx.strokeStyle = rgba(edgeRgb, (0.18 + 0.34 * moireBeat) * (1 - 0.5 * frostClose));
      ctx.lineWidth = isCore ? 1.25 : 0.9;
      ctx.stroke();
    }

    // 2. Dark window astern centering on Sol & Alpha Centauri
    const winR = r * lerp(0.22, 0.52, partT) * (1 - 0.25 * frostClose + 0.18 * thaw);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, winR, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#020409';
    ctx.fillRect(cx - winR, cy - winR, winR * 2, winR * 2);
    const starFlare = smoothstep01(0.55, 0.72, u) * (1 - smoothstep01(0.72, 0.85, u));
    this.drawTwinStars(ctx, cx, cy, 0.95, starFlare, warmth01);

    // Pure optical wavefront rings converging toward Sol-Centauri down the dark corridor
    if (u >= 0.24 && u <= 0.74) {
      for (let k = 0; k < 5; k++) {
        const localT = clamp01((u - 0.24 - k * 0.06) / 0.28);
        if (localT <= 0 || localT >= 1) continue;
        const coneR = lerp(winR * 0.96, 3, easeOutCubic(localT));
        const rgb = k % 2 === 0 && hasHuman ? COL_WARM : COL_COOL;
        ctx.strokeStyle = rgba(rgb, (1 - localT) * 0.85);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, coneR, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Window rim + frost needles sealing inward from rim (Act 03)
    ctx.strokeStyle = rgba(COL_COOL, 0.48 + 0.2 * thaw);
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(cx, cy, winR, 0, Math.PI * 2);
    ctx.stroke();

    if (frostClose > 0.04) {
      const frostA = frostClose * (1 - 0.55 * thaw);
      for (let k = 0; k < 24; k++) {
        const ang = (k / 24) * Math.PI * 2;
        const inner = winR * (1 - 0.42 * frostA * (0.6 + 0.4 * (((k * 7) % 5) / 4)));
        ctx.strokeStyle = rgba(COL_ICE, 0.36 * frostA);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * winR, cy + Math.sin(ang) * winR);
        ctx.lineTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
        ctx.stroke();
      }
      this.drawStaticSnow(ctx, w, h, 0.26 * frostA, 0.05);
      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = rgba(COL_ICE, 0.8 * frostA);
      ctx.fillText(`+${(u * 20).toFixed(1)} YRS · CORRIDOR SEALED`, cx, cy + winR + 22);
      ctx.textAlign = 'left';
    }
  }

  /** S3: Corridor release -> pulls outward to S1 32-node survey net with pure photon pulse */
  private drawS3CorridorToNet(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    cx: number,
    cy: number,
    r: number,
    u: number
  ): void {
    const warmth01 = clamp01((this.runState.humanity - 18) / 72);
    const hasHuman = this.intactRecs.length > 0 && this.runState.humanity >= 45;

    // Act 01 (0.00 - 0.36): Fractured C2+FR2 corridor release
    const corridorFade = 1 - smoothstep01(0.28, 0.4, u);
    if (corridorFade > 0.01) {
      const pullOut = easeInOutCubic(smoothstep01(0.22, 0.38, u));
      const shardScale = r * lerp(1.12, 1.85, pullOut);
      const partT = easeInOutCubic(smoothstep01(0.02, 0.26, u));
      const gap = lerp(0.04, 0.44, partT) + pullOut * 0.6;

      ctx.save();
      ctx.globalAlpha = corridorFade;
      for (let i = 0; i < SHARD_COUNT; i++) {
        const isCore = i < 8;
        this.drawFracturedShard(ctx, i, cx, cy, shardScale, isCore ? gap * 1.4 : gap * 0.6, 0);
        ctx.fillStyle = 'rgba(5, 8, 15, 0.84)';
        ctx.fill();
        ctx.strokeStyle = rgba(isCore && hasHuman ? COL_WARM : COL_COOL, 0.34);
        ctx.lineWidth = isCore ? 1.2 : 0.85;
        ctx.stroke();
      }
      this.drawTwinStars(ctx, cx, cy, corridorFade, smoothstep01(0.12, 0.3, u), warmth01);

      // Expanding carrier ring down corridor
      const ringT = smoothstep01(0.1, 0.34, u);
      if (ringT > 0.01) {
        ctx.strokeStyle = rgba(hasHuman ? COL_WARM : COL_COOL, (1 - ringT * 0.4) * corridorFade);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, lerp(r * 0.45, 5, ringT), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Act 02 (0.30 - 0.68): Pull-out into 32-node 10-LY survey net with photon pulse
    const netAlpha = smoothstep01(0.28, 0.38, u) * (1 - smoothstep01(0.62, 0.72, u));
    if (netAlpha > 0.01) {
      const shellR = r * lerp(0.76, 0.98, easeOutCubic(smoothstep01(0.3, 0.46, u)));
      this.projectSurveyShell(
        cx,
        cy,
        shellR,
        0.2 * Math.sin(this.elapsedSec * 0.22) + u * 0.8,
        0.24 + 0.05 * Math.cos(this.elapsedSec * 0.18)
      );

      ctx.strokeStyle = rgba(COL_COOL, 0.22 * netAlpha);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, shellR, 0, Math.PI * 2);
      ctx.stroke();

      for (let e = 0; e < this.shellEdges.length; e += 2) {
        const a = this.shellEdges[e];
        const b = this.shellEdges[e + 1];
        const avgZ = (this.shellProjZ[a] + this.shellProjZ[b]) * 0.5;
        ctx.strokeStyle = rgba(COL_COOL, lerp(0.04, 0.2, (avgZ + 1) * 0.5) * netAlpha);
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(this.shellProjX[a], this.shellProjY[a]);
        ctx.lineTo(this.shellProjX[b], this.shellProjY[b]);
        ctx.stroke();
      }

      for (let i = 2; i < SHELL_NODE_COUNT; i++) {
        const dNorm = (this.shellProjZ[i] + 1) * 0.5;
        ctx.fillStyle = rgba(COL_ICE, lerp(0.14, 0.56, dNorm) * netAlpha);
        ctx.beginPath();
        ctx.arc(this.shellProjX[i], this.shellProjY[i], lerp(1.1, 2.0, dNorm), 0, Math.PI * 2);
        ctx.fill();
      }

      const p1419X = this.shellProjX[0];
      const p1419Y = this.shellProjY[0];
      const p1420X = this.shellProjX[1];
      const p1420Y = this.shellProjY[1];

      ctx.strokeStyle = rgba(COL_MINT, 0.62 * netAlpha);
      ctx.lineWidth = 1.45;
      ctx.beginPath();
      ctx.moveTo(p1419X, p1419Y);
      ctx.lineTo(p1420X, p1420Y);
      ctx.stroke();

      ctx.strokeStyle = rgba(hasHuman ? COL_WARM : COL_COOL, 0.35 * netAlpha);
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(p1419X, p1419Y);
      ctx.lineTo(cx, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      const transitT = smoothstep01(0.36, 0.6, u);
      const arrivalBurst = smoothstep01(0.58, 0.63, u) * (1 - smoothstep01(0.63, 0.7, u));
      this.drawTwinStars(ctx, cx, cy, netAlpha, arrivalBurst, warmth01);

      this.drawOpticalPhotonPacket(
        ctx,
        p1419X,
        p1419Y,
        cx,
        cy,
        transitT,
        hasHuman,
        netAlpha
      );

      ctx.fillStyle = '#ebb062';
      ctx.beginPath();
      ctx.arc(p1419X, p1419Y, 4.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6fd6b6';
      ctx.beginPath();
      ctx.arc(p1420X, p1420Y, 3.2, 0, Math.PI * 2);
      ctx.fill();

      if (this.runState.secondarySiblingFound) {
        const p1418X = this.shellProjX[2];
        const p1418Y = this.shellProjY[2];
        ctx.strokeStyle = rgba(COL_COOL, 0.4 * netAlpha);
        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.moveTo(p1418X, p1418Y);
        ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#80c2db';
        ctx.beginPath();
        ctx.arc(p1418X, p1418Y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Act 03 (0.64 - 1.00): 180-tick 20-year deep standby watch
    const freezeAlpha = smoothstep01(0.64, 0.72, u);
    if (freezeAlpha > 0.01) {
      const years = smoothstep01(0.66, 0.97, u) * 20.0;
      const sweep = smoothstep01(0.66, 0.97, u);
      const thaw = smoothstep01(0.92, 1.0, u);
      const ringA = freezeAlpha * (1 - thaw * 0.5);

      for (let i = 0; i < EPOCH_TICK_COUNT; i++) {
        const ang = this.epochTicks[i * 3] - Math.PI * 0.5;
        const radNorm = this.epochTicks[i * 3 + 1];
        const lit = i / EPOCH_TICK_COUNT <= sweep ? 1 : 0.22;
        const r0 = r * radNorm;
        ctx.strokeStyle = rgba(COL_ICE, lit * 0.42 * ringA);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
        ctx.lineTo(cx + Math.cos(ang) * (r0 + 5), cy + Math.sin(ang) * (r0 + 5));
        ctx.stroke();
      }

      ctx.strokeStyle = rgba(hasHuman ? COL_WARM : COL_COOL, 0.8 * ringA);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.02, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * sweep);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '500 22px "Iowan Old Style", Georgia, serif';
      ctx.fillStyle = rgba(COL_ICE, 0.95 * freezeAlpha);
      ctx.fillText(`+${years.toFixed(1)} YRS`, cx, cy - 2);
      ctx.font = '9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = rgba(hasHuman ? COL_WARM : COL_COOL, 0.85 * freezeAlpha);
      ctx.fillText(
        u >= 0.92 ? 'YEAR +20.0 · APERTURE CLEARING' : 'DEEP STANDBY · +20.0 YR CROSSING',
        cx,
        cy + 18
      );
      ctx.textAlign = 'left';

      this.drawStaticSnow(ctx, w, h, 0.22 * ringA * (1 - thaw), 0.1);
    }
  }

  // ============================================================================
  // KUBRICKIAN SLOW-REVEAL ODYSSEY REPLIES (K1 - K4)
  // ============================================================================

  /**
   * Softly blurs the sent Dual-Disk Diptych into a dark-glass palimpsest, then
   * unfolds four awe-struck luminous movements across 36-40s with borderless
   * whisper subtitles — zero HTML cards, zero HUD boxes.
   */
  private drawOdysseyReply(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    _cx: number,
    _cy: number,
    _r: number,
    u: number,
    rs: ReplyState
  ): void {
    const staticPhase = 1 - smoothstep01(0.05, 0.22, u);
    this.drawStaticSnow(
      ctx,
      w,
      h,
      0.42 * staticPhase + 0.025,
      rs === 'warm_drift' ? 0.35 : 0.1
    );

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
      designId: this.config.plaqueDesignId,
      runState: this.runState,
      assets: this.assets,
      sharpAlpha,
      blurAlpha,
    });

    const m = getDualDiskLayoutMetrics(box.x, box.y, box.w, box.h);
    const step1 = smoothstep01(0.14, 0.31, u);
    const step2 = smoothstep01(0.34, 0.53, u);
    const step3 = smoothstep01(0.56, 0.75, u);
    const step4 = smoothstep01(0.78, 0.96, u);
    const pulse = 0.88 + 0.12 * Math.sin(this.elapsedSec * 1.45);

    if (rs === 'responded') {
      switch (this.config.replyId) {
        case 'k1_seam_awakening':
          this.drawOdysseyK1(ctx, h, m, step1, step2, step3, step4, pulse);
          break;
        case 'k2_monolithic_pulses':
          this.drawOdysseyK2(ctx, w, h, m, step1, step2, step3, step4, pulse);
          break;
        case 'k3_kintsugi_constellation':
          this.drawOdysseyK3(ctx, m, step1, step2, step3, step4, pulse);
          break;
        case 'k4_threshold_dawn':
          this.drawOdysseyK4(ctx, m, step1, step2, step3, step4, pulse);
          break;
      }
    } else if (rs === 'silent_archive') {
      this.drawOdysseySilentArchive(ctx, box, m, u, step2, step3, step4);
    } else {
      this.drawOdysseyWarmDrift(ctx, m, step1, step2, step3, step4);
    }

    this.drawOdysseyWhisper(ctx, w, h, u, rs, step4);
  }

  private drawOdysseyTwinSuns(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    strength: number
  ): void {
    if (strength <= 0.01) return;
    ctx.save();
    const outer = ctx.createRadialGradient(x, y, 0, x, y, radius);
    outer.addColorStop(0, rgba(COL_GOLD_BRIGHT, 0.58 * strength));
    outer.addColorStop(0.32, rgba(COL_WARM, 0.28 * strength));
    outer.addColorStop(1, rgba(COL_WARM, 0));
    ctx.fillStyle = outer;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    // Sol & Alpha Centauri crisp white-gold cores
    const sep = Math.max(4, radius * 0.18);
    ctx.fillStyle = rgba(COL_GOLD_BRIGHT, 0.95 * strength);
    ctx.beginPath();
    ctx.arc(x - sep * 0.45, y - sep * 0.12, 2.6, 0, Math.PI * 2);
    ctx.arc(x + sep * 0.55, y + sep * 0.16, 1.9, 0, Math.PI * 2);
    ctx.fill();

    // Thin vertical-horizontal diffraction needle
    ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.42 * strength);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(x - radius * 0.65, y);
    ctx.lineTo(x + radius * 0.65, y);
    ctx.moveTo(x, y - radius * 0.65);
    ctx.lineTo(x, y + radius * 0.65);
    ctx.stroke();
    ctx.restore();
  }

  private drawOdysseyK1(
    ctx: CanvasRenderingContext2D,
    viewportH: number,
    m: ReturnType<typeof getDualDiskLayoutMetrics>,
    step1: number,
    step2: number,
    step3: number,
    step4: number,
    pulse: number
  ): void {
    // I · ORIGIN — Twin home suns ignite white-gold inside blurred Right Disk
    if (step1 > 0.01) {
      this.drawOdysseyTwinSuns(ctx, m.solX, m.solY, m.diskR * 0.34, step1 * pulse);
      const ringR = lerp(m.diskR * 0.08, m.diskR * 0.48, easeOutCubic(step1));
      ctx.save();
      ctx.strokeStyle = rgba(COL_WARM, 0.28 * step1 * (1 - step1 * 0.45));
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(m.solX, m.solY, ringR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // II · THE WALL — Sparse Voronoi fracture seams light one by one
    if (step2 > 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(m.rightCx, m.dCy, m.diskR * 0.96, 0, Math.PI * 2);
      ctx.clip();

      const totalSeams = SPARSE_VORONOI_SEAMS.length;
      for (let i = 0; i < totalSeams; i++) {
        const [x1, y1, x2, y2] = SPARSE_VORONOI_SEAMS[i];
        const segT = clamp01((step2 * totalSeams - i) * 1.15);
        if (segT <= 0.01) continue;
        const sx1 = m.rightCx + x1 * m.diskR;
        const sy1 = m.dCy + y1 * m.diskR;
        const sx2 = lerp(sx1, m.rightCx + x2 * m.diskR, easeOutCubic(segT));
        const sy2 = lerp(sy1, m.dCy + y2 * m.diskR, easeOutCubic(segT));

        ctx.strokeStyle = rgba(COL_WARM, 0.24 * segT);
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(sx1, sy1);
        ctx.lineTo(sx2, sy2);
        ctx.stroke();

        ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.9 * segT);
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.moveTo(sx1, sy1);
        ctx.lineTo(sx2, sy2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // III · CROSSING — Living optical wave crosses to wake blurred Left Disk human core
    if (step3 > 0.01) {
      const startX = m.rightCx - m.diskR * 0.45;
      const endX = m.humanX;
      const curX = lerp(startX, endX, easeInOutCubic(step3));

      ctx.save();
      ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.56 * step3);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(startX, m.dCy);
      for (let i = 1; i <= 36; i++) {
        const f = i / 36;
        const px = lerp(startX, curX, f);
        const env = Math.sin(f * Math.PI);
        const py = m.dCy + Math.sin(f * Math.PI * 5 - this.elapsedSec * 2.4) * m.diskR * 0.07 * env;
        ctx.lineTo(px, py);
      }
      ctx.stroke();

      const haloStrength = smoothstep01(0.45, 1.0, step3) * pulse;
      if (haloStrength > 0.01) {
        const nimbus = ctx.createRadialGradient(
          m.humanX,
          m.humanY - m.humanH * 0.05,
          2,
          m.humanX,
          m.humanY - m.humanH * 0.05,
          m.humanH * 0.62
        );
        nimbus.addColorStop(0, rgba(COL_GOLD_BRIGHT, 0.46 * haloStrength));
        nimbus.addColorStop(0.55, rgba(COL_WARM, 0.22 * haloStrength));
        nimbus.addColorStop(1, rgba(COL_WARM, 0));
        ctx.fillStyle = nimbus;
        ctx.beginPath();
        ctx.arc(m.humanX, m.humanY - m.humanH * 0.05, m.humanH * 0.62, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.72 * haloStrength);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(m.humanX, m.humanY - m.humanH * 0.28, m.humanH * 0.16, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // IV · THE OPENING — Stark vertical luminous aperture opens along bridge center
    if (step4 > 0.01) {
      const openEase = easeOutCubic(step4);
      const maxSlitH = Math.max(m.diskR * 1.1, viewportH * 0.35);
      const slitH = Math.min(maxSlitH, m.diskR * (1.28 + 0.35 * openEase));
      const slitW = lerp(1.5, Math.max(10, m.diskR * 0.13), openEase);

      ctx.save();
      const corona = ctx.createRadialGradient(m.cx, m.dCy, slitW * 0.2, m.cx, m.dCy, slitH * 0.78);
      corona.addColorStop(0, rgba(COL_GOLD_BRIGHT, 0.36 * openEase * pulse));
      corona.addColorStop(0.5, rgba(COL_WARM, 0.14 * openEase));
      corona.addColorStop(1, rgba(COL_WARM, 0));
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(m.cx, m.dCy, slitH * 0.78, 0, Math.PI * 2);
      ctx.fill();

      const slitGrad = ctx.createLinearGradient(m.cx, m.dCy - slitH, m.cx, m.dCy + slitH);
      slitGrad.addColorStop(0, rgba(COL_WARM, 0));
      slitGrad.addColorStop(0.18, rgba(COL_GOLD_BRIGHT, 0.78 * openEase));
      slitGrad.addColorStop(0.5, rgba(COL_ICE, 0.96 * openEase));
      slitGrad.addColorStop(0.82, rgba(COL_GOLD_BRIGHT, 0.78 * openEase));
      slitGrad.addColorStop(1, rgba(COL_WARM, 0));
      ctx.fillStyle = slitGrad;
      ctx.beginPath();
      ctx.moveTo(m.cx, m.dCy - slitH);
      ctx.quadraticCurveTo(m.cx + slitW, m.dCy, m.cx, m.dCy + slitH);
      ctx.quadraticCurveTo(m.cx - slitW, m.dCy, m.cx, m.dCy - slitH);
      ctx.fill();
      ctx.restore();
    }
  }

  private drawOdysseyK2(
    ctx: CanvasRenderingContext2D,
    _w: number,
    _h: number,
    m: ReturnType<typeof getDualDiskLayoutMetrics>,
    step1: number,
    step2: number,
    step3: number,
    step4: number,
    pulse: number
  ): void {
    // I · THE AXIS — Pure 1:4:9 golden monolith axis bisects blurred diptych
    if (step1 > 0.01) {
      const axisH = m.diskR * 1.18 * easeOutCubic(step1);
      ctx.save();
      ctx.strokeStyle = rgba(COL_WARM, 0.25 * step1);
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(m.cx, m.dCy - axisH);
      ctx.lineTo(m.cx, m.dCy + axisH);
      ctx.stroke();

      ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.92 * step1);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(m.cx, m.dCy - axisH);
      ctx.lineTo(m.cx, m.dCy + axisH);
      ctx.stroke();

      // 1 : 4 : 9 proportion ticks
      const marks = [0.11, 0.44, 0.95];
      for (const frac of marks) {
        const yy = m.dCy - axisH * frac;
        const yy2 = m.dCy + axisH * frac;
        ctx.beginPath();
        ctx.moveTo(m.cx - 8, yy);
        ctx.lineTo(m.cx + 8, yy);
        ctx.moveTo(m.cx - 8, yy2);
        ctx.lineTo(m.cx + 8, yy2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // II · CADENCE — Three deliberate expanding waves across space
    if (step2 > 0.01) {
      ctx.save();
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        const localT = clamp01((step2 - wIdx * 0.2) / 0.55);
        if (localT <= 0.01) continue;
        const rad = lerp(m.diskR * 0.14, m.diskR * 1.95, easeOutCubic(localT));
        const fade = (1 - smoothstep01(0.7, 1.0, localT)) * 0.68 + 0.14;
        ctx.strokeStyle = rgba(COL_WARM, 0.55 * fade);
        ctx.lineWidth = 1.4 - wIdx * 0.2;
        ctx.beginPath();
        ctx.arc(m.cx, m.dCy, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // III · KINSHIP — Crystalline geometric crown steadies above blurred human silhouette
    if (step3 > 0.01) {
      const topY = m.humanY - m.humanH * 0.42;
      const crownR = m.humanH * 0.24 * easeOutCubic(step3);
      ctx.save();
      ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.85 * step3 * pulse);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(m.humanX, topY - crownR);
      ctx.lineTo(m.humanX + crownR * 0.86, topY + crownR * 0.5);
      ctx.lineTo(m.humanX - crownR * 0.86, topY + crownR * 0.5);
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = rgba(COL_WARM, 0.5 * step3);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(m.humanX, m.humanY - m.humanH * 0.12, m.humanH * 0.44 * step3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // IV · CHORD — Sweeping horizon arc binds origin and enclosure
    if (step4 > 0.01) {
      const spanX = (m.rightCx - m.leftCx) * 0.92;
      ctx.save();
      ctx.strokeStyle = rgba(COL_WARM, 0.24 * step4);
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(m.cx - spanX, m.dCy + m.diskR * 0.72);
      ctx.quadraticCurveTo(m.cx, m.dCy + m.diskR * 0.25, m.cx + spanX, m.dCy + m.diskR * 0.72);
      ctx.stroke();

      ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.9 * step4);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(m.cx - spanX, m.dCy + m.diskR * 0.72);
      ctx.quadraticCurveTo(m.cx, m.dCy + m.diskR * 0.25, m.cx + spanX, m.dCy + m.diskR * 0.72);
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawOdysseyK3(
    ctx: CanvasRenderingContext2D,
    m: ReturnType<typeof getDualDiskLayoutMetrics>,
    step1: number,
    step2: number,
    step3: number,
    step4: number,
    pulse: number
  ): void {
    // I · TWO SUNS — Minimalist binary point + single thin orbit
    if (step1 > 0.01) {
      this.drawOdysseyTwinSuns(ctx, m.solX, m.solY, m.diskR * 0.28, step1);
    }

    // II · THE FRACTURE — Primary bright Voronoi fault traced cleanly across Right Disk
    if (step2 > 0.01) {
      ctx.save();
      ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.88 * step2);
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 3; i++) {
        const [x1, y1, x2, y2] = SPARSE_VORONOI_SEAMS[i];
        const segT = clamp01((step2 * 3 - i) * 1.1);
        if (segT <= 0.01) continue;
        const sx1 = m.rightCx + x1 * m.diskR;
        const sy1 = m.dCy + y1 * m.diskR;
        ctx.beginPath();
        ctx.moveTo(sx1, sy1);
        ctx.lineTo(lerp(sx1, m.rightCx + x2 * m.diskR, segT), lerp(sy1, m.dCy + y2 * m.diskR, segT));
        ctx.stroke();
      }
      ctx.restore();
    }

    // III · LIVING WAVE — One unbroken harmonic wave bridging both blurred disks
    if (step3 > 0.01) {
      ctx.save();
      ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.82 * step3);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const totalPts = 42;
      const limit = Math.max(1, Math.floor(totalPts * easeOutCubic(step3)));
      for (let i = 0; i <= limit; i++) {
        const f = i / totalPts;
        const px = lerp(m.rightCx, m.leftCx, f);
        const env = Math.sin(f * Math.PI);
        const py = m.dCy + Math.sin(f * Math.PI * 3) * m.diskR * 0.2 * env;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    // IV · ENCLOSURE BOUND — One serene luminous ring surrounding both hemispheres
    if (step4 > 0.01) {
      const rx = m.diskR * 2.18;
      const ry = m.diskR * 1.18;
      ctx.save();
      ctx.strokeStyle = rgba(COL_WARM, 0.22 * step4 * pulse);
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(m.cx, m.dCy, rx, ry, 0, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * step4);
      ctx.stroke();

      ctx.strokeStyle = rgba(COL_GOLD_BRIGHT, 0.9 * step4);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(m.cx, m.dCy, rx, ry, 0, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * step4);
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawOdysseyK4(
    ctx: CanvasRenderingContext2D,
    m: ReturnType<typeof getDualDiskLayoutMetrics>,
    step1: number,
    step2: number,
    step3: number,
    step4: number,
    pulse: number
  ): void {
    // I · FIRST LIGHT — Solitary luminous horizon half-circle breaking along Right Disk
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

    // II · SIGNAL GATHERING — Discrete luminous dots converge from sunlit arc toward center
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

        // Faint converging guide filament
        ctx.strokeStyle = rgba(COL_WARM, 0.14 * localT);
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(dx, dy);
        ctx.stroke();

        // Outer soft dot glow + crisp core dot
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

    // III · RECOGNITION — Measured cadence & arriving signal points cross center gap toward Left Disk
    if (step3 > 0.01) {
      ctx.save();
      const startX = m.cx + m.diskR * 0.08;
      const endX = m.leftCx + m.diskR * 0.18;

      // Authoritative whisper-thin carrier line & concentric ripples (zero glaring center orb)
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

      // Five arriving pulse dots marching calmly across center toward Left Disk
      const crossingDots = 5;
      for (let d = 0; d < crossingDots; d++) {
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

    // IV · SOLAR DAWN — Symmetrical Left Disk half-circle rim cradles the blurred human silhouette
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
  }

  private drawOdysseySilentArchive(
    ctx: CanvasRenderingContext2D,
    box: { x: number; y: number; w: number; h: number },
    m: ReturnType<typeof getDualDiskLayoutMetrics>,
    u: number,
    step2: number,
    step3: number,
    step4: number
  ): void {
    // Cold surgical horizontal scan + bare telemetry readout (zero gold warmth)
    ctx.save();
    if (step2 > 0.01 && step4 < 0.85) {
      const sweepX = lerp(box.x + box.w * 0.06, box.x + box.w * 0.94, ((u * 2.2) % 1));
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
      ctx.fillText('0x00 // RECEIPT ARCHIVED · ZERO HUMAN MARK', m.cx, m.dCy - 10);
    }
    ctx.restore();
  }

  private drawOdysseyWarmDrift(
    ctx: CanvasRenderingContext2D,
    m: ReturnType<typeof getDualDiskLayoutMetrics>,
    step1: number,
    step2: number,
    _step3: number,
    step4: number
  ): void {
    // Warm human hearth + quiet #1420 breath beside blurred Left Disk; Right Disk remains unlit
    const glow = Math.max(step1 * 0.45, step2) * (0.85 + 0.15 * Math.sin(this.elapsedSec * 1.6));
    if (glow <= 0.01) return;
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

    // Distant sibling #1420 ember outside Left Disk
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
      ctx.fillText('#1420 · STILL WITH YOU', sx - 8, sy + 3);
    }
    ctx.restore();
  }

  private drawOdysseyWhisper(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    u: number,
    rs: ReplyState,
    step4: number
  ): void {
    const isMobile = w < 920 || h < 420;
    const baseY = h - (isMobile ? 12 : Math.max(18, h * 0.045));
    const stepMeta = this.getActiveStepMeta(u);

    ctx.save();
    ctx.textAlign = 'center';

    let text = this.segCaption;
    if (rs === 'silent_archive' && stepMeta.index >= 1) {
      text = '0x00 // RECEIPT ARCHIVED — Automated filters closed the line without answer.';
    } else if (rs === 'warm_drift' && stepMeta.index >= 1) {
      text = 'Two voices in dark space — the incomplete sky never answers back.';
    } else if (
      rs === 'responded' &&
      this.config.replyId === 'k4_threshold_dawn' &&
      stepMeta.index === 3
    ) {
      const strongEquilibrium =
        this.runState.anomalyProgress >= 82 &&
        this.intactRecs.length >= 3 &&
        this.runState.humanity >= 60;
      text = strongEquilibrium
        ? 'IV · THRESHOLD DAWN — They already know the wall is there. They recognize who you are.'
        : 'IV · THRESHOLD DAWN — A deeper reply will take years to decode, yet its warmth is unmistakable.';
    }

    const alpha = u < 0.14 ? smoothstep01(0.02, 0.12, u) * 0.78 : 0.9;
    if (step4 > 0.25) {
      ctx.font = isMobile
        ? '8.5px ui-monospace, SFMono-Regular, Menlo, monospace'
        : '9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      const titleCol =
        rs === 'responded' ? COL_WARM : rs === 'silent_archive' ? COL_COOL : COL_MINT;
      ctx.fillStyle = rgba(titleCol, 0.68 * smoothstep01(0.25, 0.75, step4));
      ctx.fillText(this.resolved.title.toUpperCase(), w * 0.5, baseY - (isMobile ? 16 : 20));
    }

    ctx.font = isMobile
      ? 'italic 11.5px "Iowan Old Style", Georgia, serif'
      : 'italic 13.5px "Iowan Old Style", Georgia, serif';
    ctx.fillStyle = rgba(COL_ICE, alpha);
    const maxChars = isMobile ? 74 : 108;
    const clipped = text.length > maxChars ? `${text.slice(0, maxChars - 1)}…` : text;
    ctx.fillText(clipped, w * 0.5, baseY);
    ctx.restore();
  }
}
