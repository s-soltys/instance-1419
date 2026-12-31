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

const TAU = Math.PI * 2;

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

    if (this.shell === 'brass_ocular') {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = Math.min(w, h) * 0.42;

      c.save();
      c.fillStyle = 'rgba(2, 4, 9, 0.72)';
      c.beginPath();
      c.rect(0, 0, w, h);
      c.arc(cx, cy, r * 1.03, 0, TAU, true);
      c.fill('evenodd');

      c.translate(cx, cy);
      c.strokeStyle = subtle;
      c.lineWidth = 1.4;
      c.beginPath();
      c.arc(0, 0, r, 0, TAU);
      c.stroke();
      c.beginPath();
      c.arc(0, 0, r * 1.075, 0, TAU);
      c.stroke();

      for (let i = 0; i < 180; i++) {
        const a = (i / 180) * TAU;
        const major = i % 15 === 0;
        const mid = i % 5 === 0;
        const len = major ? 13 : mid ? 7.5 : 3.5;
        c.strokeStyle = major ? accent : subtle;
        c.lineWidth = major ? 1.4 : 0.8;
        c.beginPath();
        c.moveTo(Math.cos(a) * (r * 1.005), Math.sin(a) * (r * 1.005));
        c.lineTo(Math.cos(a) * (r * 1.005 + len), Math.sin(a) * (r * 1.005 + len));
        c.stroke();
      }

      c.strokeStyle = accent;
      c.lineWidth = 3.2;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(0, 0, r * 1.075, -Math.PI / 2, -Math.PI / 2 + TAU * prog);
      c.stroke();
      c.restore();
    } else if (this.shell === 'blueprint_plate') {
      const pad = 26;
      c.save();
      c.strokeStyle = subtle;
      c.lineWidth = 1;
      c.strokeRect(pad, pad + 38, w - pad * 2, h - pad * 2 - 58);

      const top = pad + 38;
      const bot = h - pad - 20;
      const left = pad;
      const right = w - pad;
      for (let i = 0; i <= 32; i++) {
        const x = left + ((right - left) * i) / 32;
        const tick = i % 4 === 0 ? 9 : 4;
        c.strokeStyle = i % 4 === 0 ? accent : subtle;
        c.beginPath();
        c.moveTo(x, top);
        c.lineTo(x, top + tick);
        c.moveTo(x, bot);
        c.lineTo(x, bot - tick);
        c.stroke();
      }
      for (let j = 0; j <= 16; j++) {
        const y = top + ((bot - top) * j) / 16;
        const tick = j % 4 === 0 ? 9 : 4;
        c.strokeStyle = j % 4 === 0 ? accent : subtle;
        c.beginPath();
        c.moveTo(left, y);
        c.lineTo(left + tick, y);
        c.moveTo(right, y);
        c.lineTo(right - tick, y);
        c.stroke();
      }
      c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      c.fillStyle = accent;
      c.fillText(`PLATE ${this.telemetry.code} · PALOMAR ASTROMETRIC GRID · EPOCH +41,802 YR`, left + 10, bot - 8);
      c.restore();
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
