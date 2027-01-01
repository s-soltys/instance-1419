interface AuraMote {
  x: number;
  phase: number;
  speed: number;
  size: number;
}

/**
 * Pure UI leaf rendering the Living Watercolor Aura + drifting warm/cool motes
 * over the Intake Assistant portrait (zero smoke/steam ellipses, zero studio imports).
 */
export class IntakeAuraOverlay {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private readonly motes: AuraMote[];
  private readonly resizeObserver: ResizeObserver | null = null;
  private readonly onResizeBound = () => this.resize();

  private active = false;
  private disposed = false;
  private warmth01 = 1.0;
  private width = 1280;
  private height = 720;
  private dpr = 1;
  private rafId = 0;
  private lastMs = 0;
  private elapsed = 0;

  constructor(private readonly container: HTMLElement) {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'intake-aura-canvas';
    this.canvas.setAttribute('aria-hidden', 'true');
    Object.assign(this.canvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      display: 'none',
      pointerEvents: 'none',
      zIndex: '3',
    });
    this.container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');

    let seed = 14197;
    const rand = () => {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    this.motes = Array.from({ length: 84 }, () => ({
      x: rand(),
      phase: rand(),
      speed: 0.45 + rand() * 0.65,
      size: 0.7 + Math.pow(rand(), 3) * 1.9,
    }));

    window.addEventListener('resize', this.onResizeBound);
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.container);
    }
    this.resize();
  }

  setActive(active: boolean): void {
    if (this.disposed || this.active === active) return;
    this.active = active;
    this.canvas.style.display = active ? 'block' : 'none';
    if (active && this.ctx) {
      this.resize();
      this.lastMs = performance.now();
      this.rafId = requestAnimationFrame(this.loop);
    } else {
      cancelAnimationFrame(this.rafId);
      this.ctx?.clearRect(0, 0, this.width, this.height);
    }
  }

  setWarmth(humanityPct: number): void {
    this.warmth01 = Math.max(0, Math.min(1, humanityPct / 100));
  }

  private resize(): void {
    if (this.disposed) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
  }

  private readonly loop = (nowMs: number): void => {
    if (!this.active || this.disposed || !this.ctx) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.08, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    this.elapsed += dt;

    const c = this.ctx;
    const w = this.width;
    const h = this.height;
    const densityScale = 0.62;
    const warmFactor = this.warmth01;

    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    // Living watercolor halo (no rising smoke/steam ellipses)
    const breathe = 0.5 + 0.5 * Math.sin(this.elapsed * 0.85);
    const glowA = (0.065 + breathe * 0.04) * (0.7 + 0.3 * densityScale);
    const gx = w * 0.34;
    const gy = h * 0.48;
    const grad = c.createRadialGradient(gx, gy, h * 0.08, gx, gy, h * 0.56);
    grad.addColorStop(
      0,
      warmFactor > 0.45
        ? `rgba(244, 186, 112, ${glowA.toFixed(3)})`
        : `rgba(136, 198, 232, ${glowA.toFixed(3)})`,
    );
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    c.save();
    c.globalCompositeOperation = 'screen';
    c.fillStyle = grad;
    c.fillRect(0, 0, w * 0.72, h);
    c.restore();

    // Subtle rising dust motes over portrait side
    c.save();
    c.globalCompositeOperation = 'lighter';
    c.fillStyle = warmFactor > 0.45 ? '#ffd089' : '#a8d6f0';
    const moteLimit = Math.max(24, Math.floor(this.motes.length * (0.45 + 0.55 * densityScale)));
    for (let idx = 0; idx < moteLimit; idx++) {
      const m = this.motes[idx];
      const p = (m.phase + this.elapsed * m.speed * 0.052) % 1;
      const x = m.x * w * 0.64 + Math.sin(p * 7 + m.phase * 18) * 14;
      const y = (1 - p) * h * 0.96;
      const edgeFade = 1 - Math.max(0, (x / w - 0.5) / 0.16);
      c.globalAlpha = Math.sin(p * Math.PI) * 0.32 * densityScale * Math.max(0, edgeFade);
      c.fillRect(x, y, m.size, m.size);
    }
    c.restore();
  };

  dispose(): void {
    this.disposed = true;
    this.active = false;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResizeBound);
    this.resizeObserver?.disconnect();
    this.canvas.remove();
  }
}
