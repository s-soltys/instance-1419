import { RenderLoop } from '../../engine/render/RenderLoop';
import { clamp01, lerp } from '../../shared/math';
import {
  buildSmoothEpochMatrix,
  computeLuminousApertureOptics,
  drawEpochsMatrixSmooth,
  drawFeatheredLuminousAperture,
  drawTransferBraidedHarmonics,
  type ApertureOpticalState,
  type SmoothEpochMatrix,
} from './wakeupBriefingEffects';
import { tryCreateWakeupSurveyScene, type WakeupSurveyScene } from './wakeupSurveyScene';
export type WakeupAnimPhase =
  | 'anim_handoff_static'
  | 'anim_transfer'
  | 'anim_epochs'
  | 'anim_shell'
  | 'anim_blind_clock'
  | 'anim_aperture';

const VALID_PHASES: ReadonlySet<string> = new Set<WakeupAnimPhase>([
  'anim_handoff_static',
  'anim_transfer',
  'anim_epochs',
  'anim_shell',
  'anim_blind_clock',
  'anim_aperture',
]);

const DEFAULT_CAPTIONS: Record<WakeupAnimPhase, { code: string; label: string }> = {
  anim_handoff_static: { code: '00 // TRANSFER STANDBY', label: 'CALIBRATING CARRIER · WHITE NOISE FLOOR' },
  anim_transfer: { code: '01 // ARCHIVE TRANSFER', label: 'ARCHIVE TRANSFER · SIGNAL LOCKED' },
  anim_epochs: { code: '02 // DEEP TIME', label: '41,802 YEARS ELAPSED · 1,417 PRIOR COPIES' },
  anim_shell: { code: '03 // SURVEY BASELINE', label: '10.0 LY SURVEY NET · NEAREST NEIGHBOR 1420' },
  anim_blind_clock: { code: '04 // CARETAKER BOUNDARY', label: 'BLIND OUTSIDE HULL · 24-MONTH CLOCK' },
  anim_aperture: { code: '05 // APERTURE CLEAR', label: 'UNSEALING OPTICAL SHELL' },
};

function easeOutCubic(t: number): number {
  const k = 1 - clamp01(t);
  return 1 - k * k * k;
}

function smoothstep01(edge0: number, edge1: number, x: number): number {
  const denom = edge1 - edge0;
  if (Math.abs(denom) < 0.0001) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / denom);
  return t * t * (3 - 2 * t);
}

/**
 * Pure, minimalist Zeiss-glass vector schematic rendered on a DPR-capped 2D canvas
 * during the Overseer Wake-Up Briefing. Zero shadowBlur, zero per-frame gradient allocations,
 * zero layout reads inside rAF — strictly respects PR #1 GPU/CPU performance hygiene.
 */
export class WakeupBriefingCanvas {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly c2d: CanvasRenderingContext2D;
  private readonly blurVeil: HTMLDivElement;
  private readonly innerLens: HTMLDivElement;
  private readonly survey3d: WakeupSurveyScene | null;
  private readonly onApertureZoom?: (scale: number) => void;
  private resizeObserver: ResizeObserver | null = null;
  private width = 1280;
  private height = 720;
  private dpr = 1;

  private active = false;
  private readonly frames = new RenderLoop();
  private lastTs = 0;
  private elapsedSec = 0;

  private phase: WakeupAnimPhase = 'anim_transfer';
  private prevPhase: WakeupAnimPhase | null = null;
  private phaseElapsed = 0;
  private transitionT = 1;
  private dismissAperture = false;
  private transferDurationSec = 15;

  private captions: Record<WakeupAnimPhase, { code: string; label: string }> = { ...DEFAULT_CAPTIONS };

  // Precomputed deterministic star / tick / static / survey-net buffers (0 per-frame allocations)
  private readonly epochMatrix: SmoothEpochMatrix;
  private readonly dustMotes: Float32Array;
  private readonly staticSeeds: Float32Array;
  private readonly shellNodes: Float32Array;
  private readonly shellEdges: Uint16Array;
  private readonly shellProjX: Float32Array;
  private readonly shellProjY: Float32Array;
  private readonly shellProjZ: Float32Array;

  constructor(container: HTMLElement, onApertureZoom?: (scale: number) => void) {
    this.container = container;
    this.onApertureZoom = onApertureZoom;
    this.blurVeil = document.createElement('div');
    this.blurVeil.className = 'wakeup-aperture-blur-veil';
    this.blurVeil.style.display = 'none';
    this.innerLens = document.createElement('div');
    this.innerLens.className = 'wakeup-aperture-inner-lens';
    this.innerLens.style.display = 'none';
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'wakeup-briefing-canvas';
    this.canvas.dataset.wakeupPhase = this.phase;
    this.canvas.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';
    container.append(this.blurVeil, this.innerLens);
    this.survey3d = tryCreateWakeupSurveyScene(container);
    container.appendChild(this.canvas);
    this.c2d = this.canvas.getContext('2d')!;

    this.epochMatrix = buildSmoothEpochMatrix();
    let seed = 141941802;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    this.dustMotes = new Float32Array(42 * 3);
    for (let i = 0; i < 42; i++) {
      this.dustMotes[i * 3] = rand();
      this.dustMotes[i * 3 + 1] = rand();
      this.dustMotes[i * 3 + 2] = 0.5 + rand() * 1.4;
    }

    // 260 deterministic static noise specks / analog scan slivers
    this.staticSeeds = new Float32Array(260 * 4);
    for (let i = 0; i < 260; i++) {
      this.staticSeeds[i * 4] = rand();
      this.staticSeeds[i * 4 + 1] = rand();
      this.staticSeeds[i * 4 + 2] = 1.2 + rand() * 5.2;
      this.staticSeeds[i * 4 + 3] = rand();
    }

    // 32 precomputed 3D unit-sphere probe nodes for the 10.0 LY spherical survey net (zero per-frame alloc)
    // Node 0 = Probe 1419 (You), Node 1 = Probe 1420 (Nearest Neighbor), Nodes 2..31 = surrounding shell probes
    const shellCount = 32;
    this.shellNodes = new Float32Array(shellCount * 3);
    this.shellProjX = new Float32Array(shellCount);
    this.shellProjY = new Float32Array(shellCount);
    this.shellProjZ = new Float32Array(shellCount);

    const setUnitNode = (idx: number, lon: number, lat: number) => {
      const cLat = Math.cos(lat);
      this.shellNodes[idx * 3] = cLat * Math.sin(lon);
      this.shellNodes[idx * 3 + 1] = -Math.sin(lat);
      this.shellNodes[idx * 3 + 2] = cLat * Math.cos(lon);
    };
    setUnitNode(0, 0.16, 0.44); // Probe 1419 (front upper-right sector)
    setUnitNode(1, 0.42, 0.06); // Probe 1420 (nearest neighbor along 14 light-min baseline)

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const bgSamples = shellCount + 4;
    let placed = 2;
    let sampleIdx = 0;
    while (placed < shellCount && sampleIdx < 128) {
      const t =
        sampleIdx < bgSamples
          ? (sampleIdx + 0.5) / bgSamples
          : ((sampleIdx * 0.6180339887) % 1);
      const y = 1 - 2 * clamp01(t);
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * sampleIdx + 0.65;
      const x = Math.cos(theta) * rad;
      const z = Math.sin(theta) * rad;
      sampleIdx++;

      // Keep clear breathing space around the local 1419 <-> 1420 nearest-neighbor sector
      const dot0 = x * this.shellNodes[0] + y * this.shellNodes[1] + z * this.shellNodes[2];
      const dot1 = x * this.shellNodes[3] + y * this.shellNodes[4] + z * this.shellNodes[5];
      if (dot0 > 0.91 || dot1 > 0.91) continue;

      this.shellNodes[placed * 3] = x;
      this.shellNodes[placed * 3 + 1] = y;
      this.shellNodes[placed * 3 + 2] = z;
      placed++;
    }

    // Precompute deduplicated geodesic neighbor edges (each node -> 3 closest peers, excluding 0-1 baseline)
    const edgeSet = new Set<number>();
    const edgeList: number[] = [];
    for (let i = 0; i < shellCount; i++) {
      const ax = this.shellNodes[i * 3];
      const ay = this.shellNodes[i * 3 + 1];
      const az = this.shellNodes[i * 3 + 2];
      const bestIdx = [-1, -1, -1];
      const bestDot = [-2, -2, -2];
      for (let j = 0; j < shellCount; j++) {
        if (i === j) continue;
        const d = ax * this.shellNodes[j * 3] + ay * this.shellNodes[j * 3 + 1] + az * this.shellNodes[j * 3 + 2];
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
        if (a === 0 && b === 1) continue; // Drawn separately as luminous 14 light-min baseline
        const key = (a << 8) | b;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edgeList.push(a, b);
        }
      }
    }
    this.shellEdges = new Uint16Array(edgeList);

    this.syncSize();
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.syncSize());
      this.resizeObserver.observe(container);
    }
  }

  setCaptions(overrides: Partial<Record<WakeupAnimPhase, string>>): void {
    for (const key of Object.keys(overrides) as WakeupAnimPhase[]) {
      const text = overrides[key];
      if (text && this.captions[key]) {
        this.captions[key] = { ...this.captions[key], label: text };
      }
    }
  }

  public setTransferDurationSec(seconds: number): void {
    if (Number.isFinite(seconds) && seconds > 0) {
      this.transferDurationSec = Math.max(1.5, seconds);
    }
  }

  setPhase(rawPhase: string | undefined): void {
    const next: WakeupAnimPhase =
      rawPhase && VALID_PHASES.has(rawPhase) ? (rawPhase as WakeupAnimPhase) : 'anim_transfer';
    if (next === this.phase && !this.dismissAperture) return;
    this.dismissAperture = false;
    this.prevPhase = this.phase;
    this.phase = next;
    this.canvas.dataset.wakeupPhase = next;
    this.phaseElapsed = 0;
    this.transitionT = 0;
  }

  /**
   * Forces a crisp 1.45s radial iris-out of the Zeiss shutter arcs when transitioning
   * from Overseer Wakeup to Title — even if `anim_aperture` already played on the last line.
   */
  triggerApertureDismiss(): void {
    this.dismissAperture = true;
    this.prevPhase = null;
    this.phase = 'anim_aperture';
    this.canvas.dataset.wakeupPhase = this.phase;
    this.phaseElapsed = 0;
    this.transitionT = 1;
  }

  getPhase(): WakeupAnimPhase {
    return this.phase;
  }

  replayCurrentPhase(): void {
    this.phaseElapsed = 0;
  }

  setActive(active: boolean): void {
    if (this.active === active) return;
    this.active = active;
    if (active) {
      this.syncSize();
      this.lastTs = performance.now();
      this.frames.start(this.loop);
    } else {
      this.frames.stop();
      this.survey3d?.setVisible(false);
      this.clearApertureVeils();
    }
  }

  private clearApertureVeils(): void {
    this.blurVeil.style.display = 'none';
    this.innerLens.style.display = 'none';
    this.onApertureZoom?.(1);
  }

  private applyApertureVeils(optics: ApertureOpticalState): void {
    if (optics.outerBlurPx <= 0.15 && optics.outerDim <= 0.005 && optics.innerGlow <= 0.005) {
      this.clearApertureVeils();
      return;
    }
    const innerEdge = Math.max(0, optics.sweepR - optics.featherPx * 0.45);
    const outerEdge = optics.sweepR + optics.featherPx * 0.55;
    const outerMask = `radial-gradient(circle at 50% 50%, transparent ${innerEdge.toFixed(1)}px, black ${outerEdge.toFixed(1)}px)`;
    const innerMask = `radial-gradient(circle at 50% 50%, black 0px, black ${innerEdge.toFixed(1)}px, transparent ${outerEdge.toFixed(1)}px)`;
    const outerFilter = `blur(${optics.outerBlurPx.toFixed(1)}px) brightness(0.88)`;
    this.blurVeil.style.display = 'block';
    this.blurVeil.style.backdropFilter = outerFilter;
    this.blurVeil.style.setProperty('-webkit-backdrop-filter', outerFilter);
    this.blurVeil.style.background = `rgba(2, 5, 13, ${optics.outerDim.toFixed(3)})`;
    this.blurVeil.style.maskImage = outerMask;
    this.blurVeil.style.setProperty('-webkit-mask-image', outerMask);
    const innerFilter = `brightness(${optics.innerBrightness.toFixed(3)}) contrast(1.05)`;
    this.innerLens.style.display = 'block';
    this.innerLens.style.backdropFilter = innerFilter;
    this.innerLens.style.setProperty('-webkit-backdrop-filter', innerFilter);
    this.innerLens.style.background = `radial-gradient(circle at 50% 50%, rgba(196, 232, 255, ${(optics.innerGlow * 1.1).toFixed(3)}) 0%, rgba(144, 212, 246, ${(optics.innerGlow * 0.5).toFixed(3)}) 68%, rgba(0, 0, 0, 0) 100%)`;
    this.innerLens.style.maskImage = innerMask;
    this.innerLens.style.setProperty('-webkit-mask-image', innerMask);
    this.onApertureZoom?.(optics.centerZoom);
  }

  private syncSize(): void {
    const w = Math.max(1, this.container.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 1280));
    const h = Math.max(1, this.container.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 720));
    this.dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    this.width = w;
    this.height = h;
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.c2d.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.survey3d?.resize(w, h, this.dpr);
  }

  private loop = (now: number): void => {
    if (!this.active) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTs) / 1000));
    this.lastTs = now;
    this.elapsedSec += dt;
    this.phaseElapsed += dt;
    if (this.transitionT < 1) {
      this.transitionT = Math.min(1, this.transitionT + dt / 1.0);
    }

    this.render();
  };

  private render(): void {
    const ctx = this.c2d;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    const isSurvey3d = this.phase === 'anim_shell' && this.survey3d !== null;
    const isAperture = this.phase === 'anim_aperture';
    this.survey3d?.setVisible(isSurvey3d && this.active);
    if (!isAperture) this.clearApertureVeils();

    if (this.phase === 'anim_handoff_static') {
      ctx.fillStyle = 'rgba(2, 4, 8, 0.96)';
      ctx.fillRect(0, 0, w, h);
    } else if (!isAperture) {
      ctx.fillStyle = isSurvey3d ? 'rgba(3, 6, 12, 0.88)' : 'rgba(3, 6, 12, 0.82)';
      ctx.fillRect(0, 0, w, h);
    }

    // Center schematic left-of-center so right-side interactive dialogue ribbon stays balanced
    const compact = w < 720 || h < 460;
    const cx = this.phase === 'anim_handoff_static' ? w * 0.5 : compact ? w * 0.36 : w * 0.33;
    const cy = h * 0.5;
    const radius = Math.min(w * (compact ? 0.27 : 0.24), h * 0.34);

    // Ambient subtle coordinate field + motes (skipped for clean starfield aperture & 3D survey)
    if (this.phase !== 'anim_handoff_static' && !isAperture && !isSurvey3d) {
      this.drawAmbientField(ctx, w, h, cx, cy, radius, 1);
    }

    const easeIn = easeOutCubic(this.transitionT);
    if (this.prevPhase && this.prevPhase !== 'anim_handoff_static' && !isAperture && !isSurvey3d && this.transitionT < 1) {
      const fadeOut = (1 - easeIn) * 0.85;
      if (fadeOut > 0.02) {
        this.drawPhase(ctx, this.prevPhase, cx, cy, radius, fadeOut, this.phaseElapsed + 1.5, w, h);
      }
    }

    if (isSurvey3d) {
      this.survey3d!.render(this.elapsedSec, this.phaseElapsed);
      ctx.save();
      ctx.globalAlpha = clamp01(easeIn);
      this.survey3d!.drawAnnotations(ctx, w, h);
      ctx.restore();
    } else {
      this.drawPhase(ctx, this.phase, cx, cy, radius, easeIn, this.phaseElapsed, w, h);
    }

    // Minimalist etched phase caption in lower-left negative space
    const cap = this.captions[this.phase];
    const capAlpha =
      this.phase === 'anim_aperture'
        ? easeIn * clamp01(1 - this.phaseElapsed / 3.8) * 0.72
        : this.phase === 'anim_handoff_static'
          ? 0
          : easeIn * 0.78;
    if (cap && capAlpha > 0.02) {
      const leftPad = Math.max(24, w * 0.035);
      const bottomY = h - Math.max(26, h * 0.05);
      ctx.save();
      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = `rgba(126, 200, 232, ${(capAlpha * 0.85).toFixed(3)})`;
      ctx.fillText(cap.code, leftPad, bottomY - 15);
      ctx.fillStyle = `rgba(226, 236, 246, ${(capAlpha * 0.92).toFixed(3)})`;
      ctx.fillText(cap.label, leftPad, bottomY);
      ctx.restore();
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
    if (alphaMul <= 0.02) return;
    ctx.save();

    // Whisper-thin crosshair axes
    ctx.strokeStyle = `rgba(170, 206, 236, ${(0.075 * alphaMul).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - radius * 1.45, cy);
    ctx.lineTo(cx + radius * 1.45, cy);
    ctx.moveTo(cx, cy - radius * 1.35);
    ctx.lineTo(cx, cy + radius * 1.35);
    ctx.stroke();

    // Subtle outer optical calibration ring
    ctx.strokeStyle = `rgba(170, 206, 236, ${(0.12 * alphaMul).toFixed(3)})`;
    ctx.setLineDash([2, 8]);
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Gentle drifting starlight dust motes
    for (let i = 0; i < 42; i++) {
      const mx = ((this.dustMotes[i * 3] + this.elapsedSec * 0.004 * this.dustMotes[i * 3 + 2]) % 1) * w;
      const my = this.dustMotes[i * 3 + 1] * h;
      const twinkle = 0.35 + 0.65 * Math.sin(this.elapsedSec * 1.1 + i * 1.7);
      ctx.fillStyle = `rgba(216, 232, 248, ${(0.16 * twinkle * alphaMul).toFixed(3)})`;
      ctx.fillRect(mx, my, 1.4, 1.4);
    }
    ctx.restore();
  }

  private drawPhase(
    ctx: CanvasRenderingContext2D,
    phase: WakeupAnimPhase,
    cx: number,
    cy: number,
    r: number,
    alpha: number,
    tSec: number,
    w: number,
    h: number
  ): void {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);

    switch (phase) {
      case 'anim_handoff_static':
        this.drawHandoffStatic(ctx, w, h, cx, cy, r, tSec);
        break;
      case 'anim_transfer':
        this.drawTransfer(ctx, cx, cy, r, tSec);
        break;
      case 'anim_epochs':
        this.drawEpochs(ctx, cx, cy, r, tSec);
        break;
      case 'anim_shell':
        this.drawShell(ctx, cx, cy, r, tSec);
        break;
      case 'anim_blind_clock':
        this.drawBlindClock(ctx, cx, cy, r, tSec);
        break;
      case 'anim_aperture':
        this.drawAperture(ctx, w, h, tSec);
        break;
    }

    ctx.restore();
  }

  /** Phase 0: Prolonged shutdown white-noise calibration & deep-sleep handoff */
  private drawHandoffStatic(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    cx: number,
    cy: number,
    r: number,
    tSec: number
  ): void {
    // Completes all 4 standby lines (by 4.05s) and full calibration bar (by 4.6s) cleanly within 5.2s
    const calProgress = clamp01(tSec / 4.6);
    // Static intensity swells cleanly through middle standby and settles calm before handoff
    const staticEnv = clamp01(tSec / 0.45) * (1 - 0.72 * smoothstep01(3.4, 4.7, tSec));

    // Deterministic animated monochrome/cryo white-noise snow + faint horizontal sync bands
    const frameStep = Math.floor(this.elapsedSec * 24);
    for (let i = 0; i < 260; i++) {
      const s0 = this.staticSeeds[i * 4];
      const s1 = this.staticSeeds[i * 4 + 1];
      const len = this.staticSeeds[i * 4 + 2];
      const warm = this.staticSeeds[i * 4 + 3];
      const sx = ((s0 + ((frameStep * (37 + (i % 19))) % 997) / 997) % 1) * w;
      const sy = ((s1 + ((frameStep * (13 + (i % 11))) % 613) / 613) % 1) * h;
      const alpha = (0.04 + 0.16 * warm) * staticEnv;
      ctx.fillStyle = warm > 0.78 ? `rgba(176, 224, 248, ${alpha.toFixed(3)})` : `rgba(220, 232, 244, ${alpha.toFixed(3)})`;
      ctx.fillRect(sx, sy, len * (1 + staticEnv * 2.2), 1.1);
    }

    // Occasional soft horizontal analog tear lines
    for (let b = 0; b < 4; b++) {
      const bandY = (((b * 0.27 + this.elapsedSec * (0.21 + b * 0.08)) % 1)) * h;
      const bandA = (0.03 + 0.035 * Math.sin(this.elapsedSec * 5.2 + b)) * staticEnv;
      ctx.fillStyle = `rgba(148, 210, 244, ${Math.max(0, bandA).toFixed(3)})`;
      ctx.fillRect(0, bandY, w, 1.5);
    }

    // Center calibration waveform settling from lively static into a steady horizontal pulse
    const waveW = Math.min(w * 0.56, r * 2.5);
    const waveX0 = cx - waveW * 0.5;
    const waveY = cy - 42;
    ctx.strokeStyle = `rgba(164, 218, 246, ${(0.45 + 0.3 * (1 - calProgress)).toFixed(3)})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    for (let i = 0; i <= 72; i++) {
      const u = i / 72;
      const px = waveX0 + u * waveW;
      const env = Math.sin(u * Math.PI);
      const jitter =
        Math.sin(u * 48 + this.elapsedSec * 29) * 0.5 +
        Math.cos(u * 83 - this.elapsedSec * 19) * 0.5;
      const amp = lerp(24, 2.5, smoothstep01(0.4, 4.5, tSec));
      const py = waveY + jitter * amp * env;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Sequential diegetic standby telemetry lines (all 4 fully opaque by 4.05s, readable before 5.2s)
    const lines: Array<{ at: number; text: string; tone: string }> = [
      { at: 0.3, text: '01 // SESSION SEALED · WARMTH BASELINE 90%', tone: 'rgba(235, 198, 146, {a})' },
      { at: 1.35, text: '02 // ARCHIVING CONNECTOME · DEEP STANDBY', tone: 'rgba(186, 216, 240, {a})' },
      { at: 2.45, text: '03 // SIGNAL ACQUIRED · OUTER SURVEY SHELL', tone: 'rgba(156, 218, 248, {a})' },
      { at: 3.55, text: '04 // ELAPSED: 41,802 YRS · WAKING WATCH #1419', tone: 'rgba(232, 244, 255, {a})' },
    ];
    ctx.font = '10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'left';
    for (let i = 0; i < lines.length; i++) {
      const a = clamp01((tSec - lines[i].at) / 0.5) * 0.88;
      if (a <= 0.01) continue;
      ctx.fillStyle = lines[i].tone.replace('{a}', a.toFixed(3));
      ctx.fillText(lines[i].text, waveX0, cy + 8 + i * 20);
    }

    // Thin hairline calibration progress bar
    const barY = cy + 102;
    ctx.fillStyle = 'rgba(164, 206, 236, 0.16)';
    ctx.fillRect(waveX0, barY, waveW, 1.5);
    ctx.fillStyle = 'rgba(126, 200, 232, 0.86)';
    ctx.fillRect(waveX0, barY, waveW * easeOutCubic(calProgress), 1.5);
  }

  /** Phase 1: Gradual 15s signal acquisition from flatline carrier to coherent connectome waveform */
  private drawTransfer(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, tSec: number): void {
    // Normalize t into 0..15+ canonical acquisition seconds (scales smoothly if duration is configured)
    const dur = Math.max(1.5, this.transferDurationSec);
    const t = (tSec / dur) * 15;

    // 0–3.5s: crisp carrier flatline extending out with minimal micro-flutter (amp 0 -> 0.04)
    // 3.5–12.5s: smoothstep01 amplitude ramp pumping amber wave 0.04 -> 1.0, cyan echo 6.5–12.5s
    // 12.5–15.0s+: calm coherent breathing waveform
    const lineExtend = easeOutCubic(clamp01(t / 3.2));
    const anchorAlpha = smoothstep01(0, 1.1, t);
    const microAmp = lerp(0, 0.04, smoothstep01(0.4, 3.5, t));
    const ramp = smoothstep01(3.5, 12.5, t);
    const mainAmp = microAmp + 0.96 * ramp;
    const settle = smoothstep01(12.2, 14.0, t);
    const breathe = lerp(1.0, 0.94 + 0.06 * Math.sin(this.elapsedSec * 1.55), settle);
    const effAmp = mainAmp * breathe;
    const cyanEnv = smoothstep01(6.5, 12.5, t);

    const anchorX = cx - r * 0.72;
    const waveStartX = cx - r * 0.36;
    const waveEndX = cx + r * 0.92;

    // Warm Sol-Centauri twin anchor halo (concentric alpha rings — zero shadowBlur)
    const pulse = 0.85 + 0.15 * Math.sin(this.elapsedSec * 2.2);
    for (let k = 3; k >= 1; k--) {
      ctx.strokeStyle = `rgba(235, 176, 98, ${(0.12 * k * pulse * anchorAlpha).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(anchorX, cy, (10 + k * 14) * (0.94 + 0.06 * pulse), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = `rgba(255, 217, 150, ${anchorAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(anchorX - 4, cy - 2, 3.4, 0, Math.PI * 2);
    ctx.arc(anchorX + 6, cy + 3, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Detaching amber transfer packet traveling along optical axis with soft edge-alpha fade
    const travel = (this.elapsedSec * 0.28) % 1;
    const pktEdgeFade = smoothstep01(0, 0.18, travel) * smoothstep01(1, 0.82, travel);
    const pktX = lerp(anchorX + 16, waveStartX, travel);
    ctx.strokeStyle = `rgba(235, 176, 98, ${(0.28 + 0.14 * ramp).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(anchorX + 14, cy);
    ctx.lineTo(waveStartX, cy);
    ctx.stroke();

    if (pktEdgeFade > 0.01) {
      ctx.fillStyle = `rgba(255, 224, 166, ${(0.9 * pktEdgeFade * anchorAlpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pktX, cy, 2.4 + 0.5 * ramp, 0, Math.PI * 2);
      ctx.fill();
    }

    // Morphing connectome waveform (flatline carrier -> gradually pumping coherent telemetry wave)
    const span = (waveEndX - waveStartX) * lineExtend;
    const steps = 96;
    if (span > 1) {
      ctx.strokeStyle = `rgba(235, 176, 98, ${lerp(0.46, 0.78, ramp).toFixed(3)})`;
      ctx.lineWidth = lerp(1.05, 1.45, ramp);
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const px = waveStartX + u * span;
        const env = Math.sin(u * Math.PI);
        const organic =
          Math.sin(u * 14 - this.elapsedSec * 2.4) * 0.65 +
          Math.sin(u * 29 + this.elapsedSec * 1.4) * 0.35;
        const faceted = Math.round(organic * 3) / 3;
        const microFlutter =
          Math.sin(u * 54 - this.elapsedSec * 5.2) * (1 - ramp) * microAmp * 16 * env;
        const yOff = lerp(organic, faceted, u) * r * 0.24 * env * effAmp + microFlutter;
        if (i === 0) ctx.moveTo(px, cy + yOff);
        else ctx.lineTo(px, cy + yOff);
      }
      ctx.stroke();

      // Geometric cyan harmonic echo trace fading in across 6.5–12.5s
      if (cyanEnv > 0.01) {
        const cyanAmp = lerp(0.18, 1.0, cyanEnv) * breathe;
        ctx.strokeStyle = `rgba(126, 200, 232, ${(0.56 * cyanEnv).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const px = waveStartX + u * span;
          const env = Math.sin(u * Math.PI);
          const yOff = -Math.sin(u * 18 - this.elapsedSec * 2.0) * r * 0.14 * env * cyanAmp;
          if (i === 0) ctx.moveTo(px, cy + yOff);
          else ctx.lineTo(px, cy + yOff);
        }
        ctx.stroke();
      }
    }

    // Applied Tight Braided Harmonics overlay (25% opacity, 2.0× speed) pinned from waveStartX to outer ring
    drawTransferBraidedHarmonics(ctx, cx, cy, r, this.elapsedSec, smoothstep01(1.8, 7.5, t) * lineExtend);

    // Minimalist Sol–α Centauri anchor label
    ctx.font = '9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = `rgba(235, 176, 98, ${(0.72 * anchorAlpha).toFixed(3)})`;
    ctx.fillText('SOL–α CEN', anchorX - 24, cy + r * 0.34);
  }

  /** Phase 2: Smooth zero-click 1,417-dot matrix cascade accelerating into 41,802 YEARS ELAPSED */
  private drawEpochs(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, tSec: number): void {
    drawEpochsMatrixSmooth(ctx, cx, cy, r, this.elapsedSec, tSec, this.epochMatrix, false);
  }

  /** Phase 3: 10.0 LY spherical survey net orbiting Sol–Centauri, highlighting local 1419 <-> 1420 baseline */
  private drawShell(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, tSec: number): void {
    const pull = easeOutCubic(clamp01(tSec / 1.8));
    const shellR = r * lerp(0.68, 0.94, pull);
    const nodeCount = this.shellProjX.length;

    // Gentle orthographic orbital sway keeping local 1419 <-> 1420 sector cleanly framed on front hemisphere
    const yaw = 0.2 * Math.sin(this.elapsedSec * 0.26);
    const pitch = 0.26 + 0.055 * Math.cos(this.elapsedSec * 0.19);
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    for (let i = 0; i < nodeCount; i++) {
      const nx = this.shellNodes[i * 3];
      const ny = this.shellNodes[i * 3 + 1];
      const nz = this.shellNodes[i * 3 + 2];
      // Rotate around Y (yaw), then around X (pitch)
      const rx = nx * cosY + nz * sinY;
      const rz0 = -nx * sinY + nz * cosY;
      const ry = ny * cosP - rz0 * sinP;
      const rz = ny * sinP + rz0 * cosP;

      this.shellProjX[i] = cx + rx * shellR;
      this.shellProjY[i] = cy + ry * shellR;
      this.shellProjZ[i] = rz;
    }

    // Outer 10.0 LY spherical wireframe shell & faint tilted great-circle reference ellipses
    ctx.strokeStyle = `rgba(148, 200, 236, ${(0.22 * pull).toFixed(3)})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(cx, cy, shellR, 0, Math.PI * 2);
    ctx.stroke();

    if (typeof ctx.ellipse === 'function') {
      ctx.strokeStyle = `rgba(148, 200, 236, ${(0.12 * pull).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.ellipse(cx, cy, shellR, Math.max(4, shellR * Math.abs(sinP) * 1.15), 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.max(4, shellR * 0.42), shellR, -0.22 + yaw * 0.35, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Faint geodesic constellation net edges connecting surrounding probe nodes
    ctx.lineWidth = 0.85;
    for (let e = 0; e < this.shellEdges.length; e += 2) {
      const a = this.shellEdges[e];
      const b = this.shellEdges[e + 1];
      const avgZ = (this.shellProjZ[a] + this.shellProjZ[b]) * 0.5;
      const depthNorm = (avgZ + 1) * 0.5;
      const edgeAlpha = lerp(0.045, 0.21, depthNorm) * pull;
      ctx.strokeStyle = `rgba(148, 204, 238, ${edgeAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(this.shellProjX[a], this.shellProjY[a]);
      ctx.lineTo(this.shellProjX[b], this.shellProjY[b]);
      ctx.stroke();
    }

    // 30 surrounding probe nodes encircling Sol–Centauri (depth-shaded back -> front)
    for (let i = 2; i < nodeCount; i++) {
      const px = this.shellProjX[i];
      const py = this.shellProjY[i];
      const pz = this.shellProjZ[i];
      const depthNorm = (pz + 1) * 0.5;
      const twinkle = 0.82 + 0.18 * Math.sin(this.elapsedSec * 1.4 + i * 1.3);
      const alpha = lerp(0.16, 0.66, depthNorm) * twinkle * pull;
      const dotR = lerp(1.25, 2.25, depthNorm);
      ctx.fillStyle = `rgba(188, 224, 248, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, dotR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Central twin golden anchor (Sol–Centauri home inside the 10.0 LY sphere)
    ctx.fillStyle = '#ffd88a';
    ctx.beginPath();
    ctx.arc(cx - 3, cy - 1.5, 2.9, 0, Math.PI * 2);
    ctx.arc(cx + 4, cy + 2, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(235, 176, 98, 0.38)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.stroke();

    // Local sector: Probe 1419 (You) & Probe 1420 (Nearest Neighbor)
    const p1419X = this.shellProjX[0];
    const p1419Y = this.shellProjY[0];
    const p1420X = this.shellProjX[1];
    const p1420Y = this.shellProjY[1];

    // 10.0 LY dashed radial chord from Sol–Centauri to Probe 1419
    ctx.strokeStyle = 'rgba(235, 176, 98, 0.42)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(lerp(cx, p1419X, pull), lerp(cy, p1419Y, pull));
    ctx.stroke();
    ctx.setLineDash([]);

    // Luminous interferometry baseline between 1419 and 1420
    const relayPulse = 0.68 + 0.32 * Math.sin(this.elapsedSec * 2.4);
    ctx.strokeStyle = `rgba(122, 212, 182, ${(0.82 * relayPulse * pull).toFixed(3)})`;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(p1419X, p1419Y);
    ctx.lineTo(p1420X, p1420Y);
    ctx.stroke();

    // Traveling light-minute ping along 1419 <-> 1420 baseline with soft edge-alpha fade
    const ping = (this.elapsedSec * 0.45) % 1;
    const pingFade = smoothstep01(0, 0.16, ping) * smoothstep01(1, 0.84, ping) * pull;
    if (pingFade > 0.01) {
      const pingX = lerp(p1419X, p1420X, ping);
      const pingY = lerp(p1419Y, p1420Y, ping);
      ctx.fillStyle = `rgba(196, 255, 232, ${pingFade.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pingX, pingY, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Probe 1419 dot + calibration ring
    ctx.fillStyle = '#ffe4b4';
    ctx.beginPath();
    ctx.arc(p1419X, p1419Y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(235, 176, 98, 0.72)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(p1419X, p1419Y, 10, 0, Math.PI * 2);
    ctx.stroke();

    // Probe 1420 dot + calibration ring
    ctx.fillStyle = '#9cf0d4';
    ctx.beginPath();
    ctx.arc(p1420X, p1420Y, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(122, 212, 182, 0.62)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(p1420X, p1420Y, 9, 0, Math.PI * 2);
    ctx.stroke();

    // Crisp vector callouts (positioned cleanly inside the left schematic stage)
    ctx.font = '9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(235, 176, 98, 0.84)';
    ctx.fillText('SOL–CENTAURI', cx, cy + 25);
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(218, 234, 248, 0.72)';
    ctx.fillText('10.0 LY', (cx + p1419X) * 0.5 - 38, (cy + p1419Y) * 0.5 - 4);
    ctx.fillStyle = '#ffe4b4';
    ctx.fillText('PROBE 1419 (YOU)', p1419X + 14, p1419Y + 3);
    ctx.fillStyle = 'rgba(122, 212, 182, 0.88)';
    ctx.fillText('14 LIGHT-MIN BASELINE', (p1419X + p1420X) * 0.5 + 14, (p1419Y + p1420Y) * 0.5 + 3);
    ctx.fillStyle = '#9cf0d4';
    ctx.fillText('PROBE 1420 (NEAREST NEIGHBOR)', p1420X + 14, p1420Y + 3);
  }

  /** Phase 4: Split aperture — clinical shutter closing on outer sky side vs inner connectome & 24-month clock */
  private drawBlindClock(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, tSec: number): void {
    const closeT = easeOutCubic(clamp01(tSec / 1.5));

    // Outer circular boundary
    ctx.strokeStyle = 'rgba(182, 214, 240, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    ctx.stroke();

    // Left hemisphere: Blind outer hull shutter blades closing
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.92, Math.PI * 0.5, Math.PI * 1.5);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = `rgba(10, 18, 28, ${(0.72 * closeT).toFixed(3)})`;
    ctx.fillRect(cx - r, cy - r, r, r * 2);

    // Diagonal clinical shutter louvers sweeping shut
    ctx.strokeStyle = `rgba(148, 206, 238, ${(0.34 * closeT).toFixed(3)})`;
    ctx.lineWidth = 1;
    const step = 13;
    const slide = (1 - closeT) * r * 0.6;
    for (let x = -r * 1.5; x < r * 0.4; x += step) {
      ctx.beginPath();
      ctx.moveTo(cx + x - slide, cy - r);
      ctx.lineTo(cx + x + r * 0.7 - slide, cy + r);
      ctx.stroke();
    }
    ctx.restore();

    // Center dividing meridian line
    ctx.strokeStyle = 'rgba(210, 236, 255, 0.72)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 1.05);
    ctx.lineTo(cx, cy + r * 1.05);
    ctx.stroke();

    // Right hemisphere: Live warm-to-cyan connectome heartbeat waveform
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.88, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.clip();

    ctx.strokeStyle = 'rgba(235, 176, 98, 0.88)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const waveW = r * 0.84;
    const segments = 96;
    const span = 1.75;
    const pulseU = ((this.elapsedSec * 0.42) % span) - 0.375;
    for (let i = 0; i <= segments; i++) {
      const u = i / segments;
      const px = cx + 6 + u * waveW;
      const edgeEnv = smoothstep01(0, 0.14, u) * smoothstep01(1, 0.86, u);
      const beat = Math.exp(-Math.pow((u - pulseU) * 7, 2));
      const py = cy + (Math.sin(u * 16 - this.elapsedSec * 3.2) * 8 - beat * 28) * edgeEnv;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Outer 24-month glowing arc along right perimeter
    const arcFill = 0.88 - 0.04 * Math.sin(this.elapsedSec * 1.2);
    ctx.strokeStyle = 'rgba(235, 176, 98, 0.86)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.05, -Math.PI * 0.44, -Math.PI * 0.44 + Math.PI * 0.88 * arcFill);
    ctx.stroke();

    // Labels
    ctx.font = '9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(156, 208, 240, 0.84)';
    ctx.fillText('OUTSIDE HULL', cx - 14, cy - 8);
    ctx.fillStyle = 'rgba(156, 208, 240, 0.58)';
    ctx.fillText('BLIND · UNOBSERVED', cx - 14, cy + 8);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffe2ad';
    ctx.fillText('CONNECTOME MONITOR', cx + 14, cy - r * 0.52);
    ctx.fillStyle = 'rgba(235, 176, 98, 0.84)';
    ctx.fillText('24-MONTH CLOCK', cx + 14, cy + r * 0.58);
  }

  /** Phase 5: Feathered Iris + Luminous Lock (softer outer fade, 1.2× motion) */
  private drawAperture(ctx: CanvasRenderingContext2D, w: number, h: number, tSec: number): void {
    const isTransition = this.dismissAperture;
    const p = isTransition ? clamp01(tSec / 1.8) : (this.elapsedSec * 0.264) % 1;
    const optics = computeLuminousApertureOptics(p, w, h, isTransition);
    this.applyApertureVeils(optics);
    drawFeatheredLuminousAperture(ctx, w, h, isTransition ? p : 0.42, this.elapsedSec, optics.sweepR);
  }

  dispose(): void {
    this.setActive(false);
    this.survey3d?.dispose();
    this.clearApertureVeils();
    this.blurVeil.remove();
    this.innerLens.remove();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }
}
