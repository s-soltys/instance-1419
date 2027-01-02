import { drawInstrumentFrame } from '../../../engine/minigames/render/instrumentFrames';
import type { MinigameLayoutShellId } from './minigameViewCatalog';
import { drawExtendedLayoutOverlay } from './minigameLayoutOverlays';

export interface LayoutShellTelemetry {
  code: string;
  title: string;
  subtitle: string;
  principle: string;
  group?: 'wave_spectrum' | 'gravity_orbits' | 'deep_sky_optics' | 'horizon_survey';
  warmth: number;
  clarity: number;
  stageIndex: number;
  stageCount: number;
  stageProgress: number;
}


/**
 * Wraps any live playable Instance-1419 minigame in one of the 7 kept visual & layout shells:
 * L0 Full-Bleed Zeiss · L2 Brass Ocular · L3 Darkroom Plate Grid · L5 Telemetry Arc ·
 * L12 Polar Radar · L13 Synesthesia Ring · L14 Monolith Basalt Aperture.
 */
export class MinigameLayoutShell {
  private shell: MinigameLayoutShellId = 'fullbleed';
  private readonly overlayEl: HTMLElement;
  private readonly overlayCanvas: HTMLCanvasElement;
  private readonly overlayCtx: CanvasRenderingContext2D;
  private readonly onResizeBound: () => void;

  private telemetry: LayoutShellTelemetry = {
    code: 'WAV-01',
    title: 'Carina Wave Tuner',
    subtitle: 'Harmonic Waveform Shaping',
    principle: '',
    warmth: 85,
    clarity: 0.72,
    stageIndex: 1,
    stageCount: 3,
    stageProgress: 0.25,
  };
  private rafId = 0;
  private elapsed = 0;
  private lastMs = 0;
  private active = true;
  private disposed = false;

  constructor(private readonly stageFrame: HTMLElement) {
    this.overlayEl = document.createElement('div');
    this.overlayEl.className = 'mgs-shell-overlay';
    this.overlayCanvas = document.createElement('canvas');
    Object.assign(this.overlayCanvas.style, { width: '100%', height: '100%', display: 'block' });
    this.overlayEl.appendChild(this.overlayCanvas);
    this.overlayCtx = this.overlayCanvas.getContext('2d')!;
    this.stageFrame.appendChild(this.overlayEl);

    this.onResizeBound = () => this.resize();
    window.addEventListener('resize', this.onResizeBound);

    this.resize();
    this.lastMs = performance.now();
    this.loop(this.lastMs);
  }

  setShell(shell: MinigameLayoutShellId): void {
    this.shell = shell;
    this.stageFrame.dataset.layoutShell = shell;
    this.resize();
    window.dispatchEvent(new Event('resize'));
  }

  getShell(): MinigameLayoutShellId {
    return this.shell;
  }

  setActive(active: boolean): void {
    this.active = active;
  }

  updateTelemetry(next: Partial<LayoutShellTelemetry>): void {
    this.telemetry = { ...this.telemetry, ...next };
  }

  resize(): void {
    const w = Math.max(1, this.stageFrame.clientWidth || 1280);
    const h = Math.max(1, this.stageFrame.clientHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.overlayCanvas.width = Math.round(w * dpr);
    this.overlayCanvas.height = Math.round(h * dpr);
  }

  private loop = (nowMs: number): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.06, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    if (!this.active) return;
    this.elapsed += dt;

    if (this.shell !== 'fullbleed') {
      this.drawFrameOverlay();
    }
  };

  private drawFrameOverlay(): void {
    const c = this.overlayCtx;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.overlayCanvas.width / dpr;
    const h = this.overlayCanvas.height / dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    const warm = Math.max(0, Math.min(1, (this.telemetry.warmth - 18) / 72));
    const accent = warm > 0.38 ? '#f4bd78' : '#94e4ff';
    const subtle = warm > 0.38 ? 'rgba(244, 189, 120, 0.34)' : 'rgba(148, 228, 255, 0.34)';
    const prog = Math.max(0.05, Math.min(1, this.telemetry.stageProgress));

    if (this.shell === 'brass_ocular' || this.shell === 'blueprint_plate') {
      drawInstrumentFrame(c, w, h, this.shell, warm, prog, this.telemetry.code);
    } else if (this.shell !== 'fullbleed') {
      drawExtendedLayoutOverlay(c, {
        shell: this.shell, w, h, elapsed: this.elapsed, warm, accent, subtle, prog,
        code: this.telemetry.code, title: this.telemetry.title, warmth: this.telemetry.warmth,
        stageIndex: this.telemetry.stageIndex, stageCount: this.telemetry.stageCount, sourceCanvas: null,
      });
    }
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResizeBound);
    this.overlayEl.remove();
  }
}
