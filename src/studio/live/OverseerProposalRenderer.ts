import { buildSmoothEpochMatrix, type SmoothEpochMatrix } from '../../ui/views/wakeupBriefingEffects';
import type { OverseerProposalId } from './overseerProposals';
import { drawEpochsBreathProposal } from './overseerCanvasProposals';
export class OverseerProposalRenderer {
  private readonly host: HTMLElement;
  private readonly c2dCanvas = document.createElement('canvas');
  private readonly c2d: CanvasRenderingContext2D;
  private readonly epochMatrix: SmoothEpochMatrix;
  private proposal: OverseerProposalId = 'original';
  private active = false;
  private disposed = false;
  private rafId = 0;
  private lastMs = 0;
  private elapsed = 0;
  private epochRunStartMs = 0;
  private timeScale = 1;

  private width = 1280;
  private height = 720;
  private dpr = 1;
  private readonly onResizeBound = () => this.resize();

  constructor(host: HTMLElement) {
    this.host = host;
    Object.assign(this.c2dCanvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      display: 'block',
      pointerEvents: 'none',
    });
    this.c2d = this.c2dCanvas.getContext('2d')!;
    this.host.append(this.c2dCanvas);
    this.epochMatrix = buildSmoothEpochMatrix();
    window.addEventListener('resize', this.onResizeBound);
    this.resize();
  }

  setProposal(id: OverseerProposalId): void {
    const changed = this.proposal !== id;
    this.proposal = id;
    if (changed) {
      this.epochRunStartMs = performance.now();
    }
    this.setActive(id !== 'original');
  }

  setTimeScale(scale: number): void {
    this.timeScale = Number.isFinite(scale) ? Math.max(0.1, Math.min(2.5, scale)) : 1;
  }

  replayEpochs(): void {
    this.epochRunStartMs = performance.now();
  }

  setActive(active: boolean): void {
    if (this.disposed || this.active === active) return;
    this.active = active;
    if (active) {
      this.resize();
      this.lastMs = performance.now();
      if (this.epochRunStartMs === 0) this.epochRunStartMs = this.lastMs;
      this.rafId = requestAnimationFrame(this.loop);
    } else {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
      this.c2d.clearRect(0, 0, this.width, this.height);
    }
  }

  resize(): void {
    if (this.disposed) return;
    const w = Math.max(1, this.host.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.host.clientHeight || window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.dpr = dpr;
    this.c2dCanvas.width = Math.round(w * dpr);
    this.c2dCanvas.height = Math.round(h * dpr);
  }

  private loop = (nowMs: number): void => {
    if (!this.active || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    this.elapsed += dt * this.timeScale;

    const ctx = this.c2d;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    if (this.proposal === 'epochs_matrix_breath') {
      const runAgeSec = Math.max(0, ((nowMs - this.epochRunStartMs) / 1000) * this.timeScale);
      drawEpochsBreathProposal(ctx, this.width, this.height, this.elapsed, runAgeSec, this.epochMatrix);
    }
  };

  dispose(): void {
    if (this.disposed) return;
    this.setActive(false);
    this.disposed = true;
    window.removeEventListener('resize', this.onResizeBound);
    this.c2dCanvas.remove();
  }
}
