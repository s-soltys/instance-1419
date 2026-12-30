import type { StageId } from './types';

export type StudioTransitionId =
  | 'sleep_dive'
  | 'memory_crossing'
  | 'prune_wake'
  | 'optical_entry'
  | 'robed_veil_parting'
  | 'foil_prism_fold';

export interface StudioTransitionMeta {
  id: StudioTransitionId;
  badge: string;
  label: string;
  shortDesc: string;
  durationMs: number;
}

export const STUDIO_TRANSITIONS: readonly StudioTransitionMeta[] = [
  { id: 'sleep_dive', badge: '01 · IRIS', label: 'Sleep Dive (Sky Optics → 3D Dream Hub)', shortDesc: 'Zeiss golden-indigo optical aperture seals sky optics and dilates into active 3D dream.', durationMs: 3400 },
  { id: 'memory_crossing', badge: '02 · CAUSTIC', label: 'Memory Crossing (3D Dream → Wiped-Impasto)', shortDesc: 'Golden water-ripple caustics dissolve 3D dream into wiped-impasto portrait.', durationMs: 3600 },
  { id: 'prune_wake', badge: '03 · PRUNE', label: 'Prune Wake (Mirror 90% → 28% → Cryo Coda)', shortDesc: 'Frost-cyan warmth drain 90→28%, white waking doorway flash, quiet cryo settle.', durationMs: 4600 },
  { id: 'optical_entry', badge: '04 · BLADES', label: 'Optical Lock Entry (Sky Optics → 3D Cosmos)', shortDesc: '12 machined brass diaphragm blades lock shut with rim glint and snap open to 3D cosmos.', durationMs: 3200 },
  { id: 'robed_veil_parting', badge: '05 · VIGIL', label: 'Robed Vigil Drift (Sky Optics → Robed Dream Hub)', shortDesc: 'Faceless hooded silhouette veils rise from velvet mist and part smoothly into the dream sea.', durationMs: 3800 },
  { id: 'foil_prism_fold', badge: '06 · FOIL', label: 'Dimensional Foil Fold (3D Dream → Cryo Coda)', shortDesc: 'Prismatic horizontal crease flattens the dream into a silver Zeiss telemetry plate.', durationMs: 3600 },
];

export interface StudioTransitionCallbacks {
  switchStage: (stageId: StageId, opts?: { warmthPct?: number; autoGlide?: boolean; triggerPulse?: boolean }) => void;
  onLogFeedback?: (transitionTitle: string, transitionSummary: string) => void;
  onStateChange?: (activeId: StudioTransitionId | null) => void;
}

const STYLE_ID = 'i1419-trans-lab-css';
const TAU = Math.PI * 2;
const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (t: number): number => { const x = clamp01(t); return x * x * (3 - 2 * x); };
const easeInOut = (t: number): number => { const x = clamp01(t); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };

const CSS = [
  '.vs-trans-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:9050;pointer-events:none}.vs-trans-caption[hidden],.vs-trans-panel[hidden],.vs-trans-canvas[hidden]{display:none!important}',
  '.vs-trans-panel{position:fixed;top:50px;left:50%;transform:translateX(-50%);z-index:9100;width:min(620px,calc(100vw - 24px));background:rgba(7,12,22,.92);backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.44);border-radius:10px;box-shadow:0 18px 50px rgba(0,0,0,.72),inset 0 1px 0 rgba(255,232,190,.12);color:#f3eadc;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;overflow:hidden}',
  '.vs-trans-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(239,189,124,.18);font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:#efbd7c;text-transform:uppercase}.vs-trans-list{display:flex;flex-direction:column;gap:6px;padding:10px}',
  '.vs-trans-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 11px;border-radius:7px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);transition:border-color .16s,background .16s}.vs-trans-row:hover,.vs-trans-row.is-active{border-color:rgba(239,189,124,.45);background:rgba(239,189,124,.07)}',
  '.vs-trans-info{min-width:0;flex:1}.vs-trans-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#f7f0e4}.vs-trans-badge{padding:2px 6px;border-radius:4px;background:rgba(239,189,124,.14);border:1px solid rgba(239,189,124,.32);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;white-space:nowrap}',
  '.vs-trans-desc{margin:3px 0 0;font-size:11.5px;line-height:1.35;color:rgba(232,223,210,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vs-trans-acts{display:flex;align-items:center;gap:6px;flex-shrink:0}',
  '.vs-trans-btn{appearance:none;border:1px solid rgba(239,189,124,.34);background:rgba(239,189,124,.1);color:#f6e8d0;border-radius:5px;padding:5px 9px;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;white-space:nowrap;transition:background .14s,border-color .14s}.vs-trans-btn:hover{background:rgba(239,189,124,.22);border-color:rgba(239,189,124,.7)}.vs-trans-btn.is-ghost{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4}.vs-trans-btn.is-ghost:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.35)}',
  '.vs-trans-caption{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:9150;display:flex;align-items:center;gap:10px;padding:7px 10px 9px 14px;border-radius:999px;background:rgba(7,12,22,.9);backdrop-filter:blur(14px);border:1px solid rgba(239,189,124,.44);box-shadow:0 12px 34px rgba(0,0,0,.68);color:#f4eadb;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em;overflow:hidden}.vs-trans-dot{width:7px;height:7px;border-radius:50%;background:#efbd7c;box-shadow:0 0 10px rgba(239,189,124,.85);flex-shrink:0}.vs-trans-bar{position:absolute;left:0;bottom:0;height:2px;background:linear-gradient(90deg,rgba(128,176,245,.8),#efbd7c);width:0}',
].join('');

export class StudioTransitionLab {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private readonly panel: HTMLElement;
  private readonly caption: HTMLElement;
  private readonly captionText: HTMLElement;
  private readonly progressBar: HTMLElement;
  private readonly rowEls = new Map<StudioTransitionId, HTMLElement>();
  private activeId: StudioTransitionId | null = null;
  private lastId: StudioTransitionId | null = null;
  private startMs = 0;
  private rafId = 0;
  private hideTimer = 0;
  private stepMask = 0;
  private reducedMotion = false;
  private disposed = false;
  private vw = 1;
  private vh = 1;
  private readonly onResize = (): void => this.resizeCanvas();
  private readonly onKeyDown = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') { if (this.activeId) this.stop(); else if (!this.panel.hidden) this.closeMenu(); }
  };

  constructor(private readonly host: HTMLElement, private readonly cb: StudioTransitionCallbacks) {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    }
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'vs-trans-canvas'; this.canvas.hidden = true;
    this.ctx = this.canvas.getContext('2d');
    this.panel = document.createElement('section');
    this.panel.className = 'vs-trans-panel'; this.panel.hidden = true;
    this.panel.setAttribute('aria-label', 'Cinematic Transition Seam Previewer');
    this.panel.innerHTML = '<div class="vs-trans-head"><span>✦ Cinematic Transition Seams</span><button type="button" class="vs-trans-btn is-ghost" data-close>✕</button></div><div class="vs-trans-list"></div>';
    this.panel.querySelector<HTMLButtonElement>('[data-close]')!.onclick = () => this.closeMenu();
    const list = this.panel.querySelector('.vs-trans-list')!;
    for (const meta of STUDIO_TRANSITIONS) {
      const row = document.createElement('div');
      row.className = 'vs-trans-row';
      row.innerHTML = `<div class="vs-trans-info"><div class="vs-trans-title"><span class="vs-trans-badge">${meta.badge}</span><span>${meta.label}</span></div><p class="vs-trans-desc">${meta.shortDesc}</p></div><div class="vs-trans-acts"><button type="button" class="vs-trans-btn" data-play>▶ Play</button><button type="button" class="vs-trans-btn is-ghost" data-fb>📝 Feedback</button></div>`;
      row.querySelector<HTMLButtonElement>('[data-play]')!.onclick = () => this.play(meta.id);
      row.querySelector<HTMLButtonElement>('[data-fb]')!.onclick = () => this.cb.onLogFeedback?.(meta.label, `${meta.badge} (${(meta.durationMs / 1000).toFixed(1)}s) — ${meta.shortDesc}`);
      this.rowEls.set(meta.id, row); list.appendChild(row);
    }
    this.caption = document.createElement('div');
    this.caption.className = 'vs-trans-caption'; this.caption.hidden = true;
    this.caption.innerHTML = '<span class="vs-trans-dot"></span><span data-label></span><button type="button" class="vs-trans-btn" data-replay>↻ Replay</button><button type="button" class="vs-trans-btn is-ghost" data-stop>✕ Stop</button><i class="vs-trans-bar" data-bar></i>';
    this.captionText = this.caption.querySelector('[data-label]')!;
    this.progressBar = this.caption.querySelector<HTMLElement>('[data-bar]')!;
    this.caption.querySelector<HTMLButtonElement>('[data-replay]')!.onclick = () => { if (this.lastId) this.play(this.lastId); };
    this.caption.querySelector<HTMLButtonElement>('[data-stop]')!.onclick = () => this.stop();
    this.host.append(this.canvas, this.panel, this.caption);
    window.addEventListener('resize', this.onResize); window.addEventListener('keydown', this.onKeyDown);
    this.resizeCanvas();
  }

  openMenu(): void { if (!this.disposed) this.panel.hidden = false; }
  closeMenu(): void { if (!this.disposed) this.panel.hidden = true; }
  toggleMenu(): void { if (!this.disposed) this.panel.hidden = !this.panel.hidden; }
  isMenuOpen(): boolean { return !this.disposed && !this.panel.hidden; }
  isPlaying(): boolean { return !this.disposed && this.activeId !== null; }

  play(id: StudioTransitionId): void {
    if (this.disposed || !STUDIO_TRANSITIONS.some((m) => m.id === id)) return;
    this.cancelTimers();
    this.panel.hidden = true;
    this.activeId = id;
    this.lastId = id;
    this.stepMask = 0;
    this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    for (const [k, el] of this.rowEls) el.classList.toggle('is-active', k === id);
    this.resizeCanvas();
    this.canvas.hidden = false;
    this.caption.hidden = false;
    this.startMs = performance.now();
    if (id === 'sleep_dive' || id === 'optical_entry' || id === 'robed_veil_parting') this.cb.switchStage('sky_optics', { autoGlide: false });
    else if (id === 'memory_crossing' || id === 'foil_prism_fold') this.cb.switchStage('dream_hub', { autoGlide: true, triggerPulse: true });
    else this.cb.switchStage('dream_walk_mirror', { warmthPct: 90, autoGlide: true });
    this.cb.onStateChange?.(id);
    this.tick(this.startMs);
  }

  stop(): void {
    if (this.disposed) return;
    this.cancelTimers();
    const wasActive = this.activeId !== null;
    this.activeId = null;
    for (const el of this.rowEls.values()) el.classList.remove('is-active');
    this.ctx?.clearRect(0, 0, this.vw, this.vh);
    this.canvas.hidden = true;
    this.caption.hidden = true;
    if (wasActive) this.cb.onStateChange?.(null);
  }

  dispose(): void {
    if (this.disposed) return;
    this.stop();
    this.disposed = true;
    window.removeEventListener('resize', this.onResize); window.removeEventListener('keydown', this.onKeyDown);
    this.canvas.remove(); this.panel.remove(); this.caption.remove();
    if (!document.querySelector('.vs-trans-panel')) document.getElementById(STYLE_ID)?.remove();
  }

  private cancelTimers(): void {
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = 0; }
    if (this.hideTimer) { window.clearTimeout(this.hideTimer); this.hideTimer = 0; }
  }

  resize(): void {
    if (!this.disposed) this.resizeCanvas();
  }

  private resizeCanvas(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.vw = Math.max(1, this.host.clientWidth || window.innerWidth);
    this.vh = Math.max(1, this.host.clientHeight || window.innerHeight);
    this.canvas.width = Math.round(this.vw * dpr);
    this.canvas.height = Math.round(this.vh * dpr);
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private once(bit: number, fn: () => void): void { if (!(this.stepMask & bit)) { this.stepMask |= bit; fn(); } }

  private tick(now: number): void {
    const id = this.activeId;
    if (!id || this.disposed) return;
    const meta = STUDIO_TRANSITIONS.find((m) => m.id === id)!;
    const t = clamp01((now - this.startMs) / meta.durationMs);
    this.progressBar.style.width = `${(t * 100).toFixed(1)}%`;
    this.updateMilestones(id, t);
    this.renderFrame(id, t);
    if (t >= 1) {
      this.rafId = 0;
      this.activeId = null;
      for (const el of this.rowEls.values()) el.classList.remove('is-active');
      this.ctx?.clearRect(0, 0, this.vw, this.vh);
      this.canvas.hidden = true;
      this.captionText.textContent = `COMPLETE · ${meta.label.toUpperCase()}`;
      this.cb.onStateChange?.(null);
      this.hideTimer = window.setTimeout(() => { this.caption.hidden = true; this.hideTimer = 0; }, 2800);
      return;
    }
    this.rafId = requestAnimationFrame((ts) => this.tick(ts));
  }

  private updateMilestones(id: StudioTransitionId, t: number): void {
    if (id === 'sleep_dive') {
      this.captionText.textContent = t < 0.48 ? 'TRANSITION · SKY OPTICS → ZEISS IRIS SEAL' : 'TRANSITION · SKY OPTICS → 3D DREAM HUB';
      if (t >= 0.48) this.once(1, () => this.cb.switchStage('dream_hub', { autoGlide: true, triggerPulse: true }));
    } else if (id === 'memory_crossing') {
      this.captionText.textContent = t < 0.48 ? 'TRANSITION · 3D DREAM → GOLDEN CAUSTIC RIPPLE' : 'TRANSITION · 3D DREAM → WIPED-IMPASTO PORTRAIT';
      if (t >= 0.48) this.once(1, () => this.cb.switchStage('dialogue_dream'));
    } else if (id === 'prune_wake') {
      for (const [at, bit, w] of [[0.13, 1, 72], [0.25, 2, 54], [0.37, 4, 36], [0.48, 8, 28]] as const) if (t >= at) this.once(bit, () => this.cb.switchStage('dream_walk_mirror', { warmthPct: w, autoGlide: true }));
      if (t >= 0.72) this.once(16, () => this.cb.switchStage('hibernation_instruments', { warmthPct: 28 }));
      this.captionText.textContent = t < 0.54 ? 'TRANSITION · MIRROR 90% → COOLING TO 28%' : t < 0.76 ? 'TRANSITION · WAKING WHITE DOORWAY' : 'TRANSITION · SETTLING ON CRYO CODA';
    } else if (id === 'robed_veil_parting') {
      this.captionText.textContent = t < 0.5 ? 'TRANSITION · ROBED SILHOUETTE VEIL RISING' : 'TRANSITION · VEILS PARTING INTO 3D DREAM HUB';
      if (t >= 0.5) this.once(1, () => this.cb.switchStage('dream_hub', { warmthPct: 86, autoGlide: true, triggerPulse: true }));
    } else if (id === 'foil_prism_fold') {
      this.captionText.textContent = t < 0.52 ? 'TRANSITION · DIMENSIONAL FOIL HORIZON CREASE' : 'TRANSITION · FLATTENED INTO CRYO CODA';
      if (t >= 0.52) this.once(1, () => this.cb.switchStage('hibernation_instruments', { warmthPct: 36 }));
    } else {
      this.captionText.textContent = t < 0.49 ? 'TRANSITION · SKY OPTICS → 12-BLADE BRASS IRIS' : 'TRANSITION · 12-BLADE IRIS → 3D COSMOS';
      if (t >= 0.49) this.once(1, () => this.cb.switchStage('title', { triggerPulse: true }));
    }
  }

  private renderFrame(id: StudioTransitionId, t: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const w = this.vw, h = this.vh, cx = w * 0.5, cy = h * 0.5, maxR = Math.hypot(cx, cy) * 1.14;
    ctx.clearRect(0, 0, w, h);
    if (this.reducedMotion) {
      const a = id === 'prune_wake' ? (t < 0.72 ? smooth((t - 0.36) / 0.36) : 1 - smooth((t - 0.72) / 0.28)) : Math.sin(t * Math.PI);
      ctx.fillStyle = id === 'prune_wake' ? `rgba(225,244,255,${(a * 0.96).toFixed(3)})` : id === 'memory_crossing' ? `rgba(186,136,72,${(a * 0.94).toFixed(3)})` : `rgba(8,12,24,${(a * 0.98).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
      return;
    }
    if (id === 'sleep_dive') {
      const open = t < 0.45 ? 1 - easeInOut(t / 0.45) : t < 0.54 ? 0 : easeInOut((t - 0.54) / 0.46), r = Math.max(0.5, open * maxR);
      const g = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, Math.max(r + 160, maxR));
      g.addColorStop(0, 'rgba(18,26,52,0.96)'); g.addColorStop(0.5, 'rgba(8,11,24,0.985)'); g.addColorStop(1, '#04060d');
      ctx.fillStyle = g; ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.arc(cx, cy, r, 0, TAU); ctx.fill('evenodd');
      const rimA = 0.25 + 0.65 * Math.sin(t * Math.PI);
      ctx.strokeStyle = `rgba(96,138,236,${(rimA * 0.55).toFixed(3)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, r + 3, 0, TAU); ctx.stroke();
      ctx.strokeStyle = `rgba(240,192,122,${rimA.toFixed(3)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.9); ctx.strokeStyle = `rgba(239,189,124,${(rimA * 0.5 * clamp01(r / 28)).toFixed(3)})`; ctx.lineWidth = 1;
      for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, len = i % 3 === 0 ? 18 : 11; ctx.beginPath(); ctx.moveTo(Math.cos(a) * (r + 5), Math.sin(a) * (r + 5)); ctx.lineTo(Math.cos(a) * (r + len), Math.sin(a) * (r + len)); ctx.stroke(); }
      ctx.restore();
    } else if (id === 'memory_crossing') {
      const veil = Math.pow(Math.sin(t * Math.PI), 0.72), bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, maxR);
      bg.addColorStop(0, `rgba(248,205,134,${(veil * 0.94).toFixed(3)})`); bg.addColorStop(0.55, `rgba(148,94,40,${(veil * 0.95).toFixed(3)})`); bg.addColorStop(1, `rgba(16,11,8,${(veil * 0.97).toFixed(3)})`);
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 7; i++) {
        const p = t * 1.48 - i * 0.11; if (p <= 0 || p >= 1.15) continue;
        const rr = p * maxR * 0.96, alpha = Math.sin(clamp01(p / 1.15) * Math.PI) * 0.52;
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) { const a = (s / 48) * TAU, dr = Math.sin(a * 6 + t * 5 + i) * 7 + Math.cos(a * 11 - t * 3.5) * 3.5; const x = cx + Math.cos(a) * (rr + dr), y = cy + Math.sin(a) * (rr + dr); if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
        ctx.strokeStyle = `rgba(255,224,158,${alpha.toFixed(3)})`; ctx.lineWidth = 1.6 + (1 - p) * 2.5; ctx.stroke();
      }
      ctx.restore();
    } else if (id === 'prune_wake') {
      const cool = smooth(t / 0.54) * (1 - smooth((t - 0.72) / 0.28));
      if (cool > 0.01) {
        const pulse = 0.5 + 0.5 * Math.sin(t * Math.PI * 10), vg = ctx.createRadialGradient(cx, cy, maxR * 0.22, cx, cy, maxR);
        vg.addColorStop(0, 'rgba(120,214,240,0)'); vg.addColorStop(0.62, `rgba(110,204,234,${(cool * (0.24 + 0.14 * pulse)).toFixed(3)})`); vg.addColorStop(1, `rgba(10,32,48,${(cool * 0.78).toFixed(3)})`);
        ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
      }
      if (t >= 0.52 && t <= 0.76) {
        const d = smooth((t - 0.52) / 0.2), dw = w * (0.03 + 0.99 * d * d), dh = h * (0.56 + 0.48 * d);
        ctx.save(); ctx.shadowColor = '#d8f4ff'; ctx.shadowBlur = 42 * (1 - d * 0.4); ctx.fillStyle = `rgba(246,251,255,${(0.35 + 0.65 * d).toFixed(3)})`; ctx.fillRect(cx - dw * 0.5, cy - dh * 0.5, dw, dh); ctx.restore();
      } else if (t > 0.76) {
        ctx.fillStyle = `rgba(235,248,255,${(1 - easeInOut((t - 0.76) / 0.24)).toFixed(3)})`; ctx.fillRect(0, 0, w, h);
      }
    } else {
      const close = t < 0.43 ? easeInOut(t / 0.43) : t < 0.55 ? 1 : 1 - easeInOut((t - 0.55) / 0.45);
      const ap = (1 - close) * maxR * 1.04, overlap = ap * Math.tan(Math.PI / 12) + 2;
      for (let i = 0; i < 12; i++) {
        ctx.save(); ctx.translate(cx, cy); ctx.rotate((i / 12) * TAU + close * 0.42);
        const grad = ctx.createLinearGradient(ap, 0, ap + maxR * 0.55, maxR * 0.25);
        grad.addColorStop(0, '#5a4424'); grad.addColorStop(0.14, '#241e16'); grad.addColorStop(1, '#0b0d14');
        ctx.fillStyle = grad; ctx.beginPath(); ctx.moveTo(ap, -overlap); ctx.lineTo(ap, maxR * 1.4); ctx.lineTo(maxR * 1.6, maxR * 1.15); ctx.lineTo(maxR * 1.6, -maxR * 0.45); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = `rgba(242,198,124,${(0.32 + 0.52 * close).toFixed(3)})`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(ap, -overlap); ctx.lineTo(ap, maxR * 1.4); ctx.stroke();
        ctx.restore();
      }
      if (close > 0.88) {
        const glint = Math.sin(clamp01((t - 0.42) / 0.14) * Math.PI), sg = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.35);
        sg.addColorStop(0, `rgba(255,228,168,${(glint * 0.55).toFixed(3)})`); sg.addColorStop(1, 'rgba(255,228,168,0)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, cy, maxR * 0.35, 0, TAU); ctx.fill();
      }
    }
    if (id === 'robed_veil_parting') {
      ctx.clearRect(0, 0, w, h);
      const veil = Math.pow(Math.sin(t * Math.PI), 0.78);
      const part = t < 0.48 ? 0 : easeInOut((t - 0.48) / 0.52);
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, `rgba(6,8,18,${(veil * 0.94).toFixed(3)})`);
      bg.addColorStop(0.65, `rgba(18,12,24,${(veil * 0.96).toFixed(3)})`);
      bg.addColorStop(1, `rgba(42,24,18,${(veil * 0.92).toFixed(3)})`);
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      for (const side of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
          const sx = cx + side * (w * (0.06 + k * 0.11) + part * w * (0.58 + k * 0.08));
          const sy = h * (0.28 + k * 0.05) + (1 - veil) * 44;
          const rw = Math.min(w, h) * (0.14 - k * 0.018);
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.bezierCurveTo(sx + rw * 0.45, sy + h * 0.05, sx + rw * 0.95, sy + h * 0.25, sx + rw * 1.15, h + 12);
          ctx.lineTo(sx - rw * 1.15, h + 12);
          ctx.bezierCurveTo(sx - rw * 0.95, sy + h * 0.25, sx - rw * 0.45, sy + h * 0.05, sx, sy);
          ctx.closePath();
          const rg = ctx.createLinearGradient(sx, sy, sx, h);
          rg.addColorStop(0, `rgba(10,10,18,${(veil * 0.95).toFixed(3)})`);
          rg.addColorStop(0.75, `rgba(18,14,22,${(veil * 0.85).toFixed(3)})`);
          rg.addColorStop(1, 'rgba(24,16,22,0)');
          ctx.fillStyle = rg; ctx.fill();
          ctx.strokeStyle = `rgba(244,190,118,${(veil * (0.52 - k * 0.12)).toFixed(3)})`;
          ctx.lineWidth = 1.6; ctx.stroke();
          ctx.restore();
        }
      }
    } else if (id === 'foil_prism_fold') {
      ctx.clearRect(0, 0, w, h);
      const fold = t < 0.5 ? easeInOut(t / 0.5) : 1 - easeInOut((t - 0.5) / 0.5);
      const bandH = Math.max(2, h * (1 - fold * 0.96));
      const topH = (h - bandH) * 0.5;
      ctx.fillStyle = `rgba(5,9,18,${(0.96 * Math.pow(fold, 0.45)).toFixed(3)})`;
      ctx.fillRect(0, 0, w, topH);
      ctx.fillRect(0, h - topH, w, topH);
      const seamY = [topH, h - topH];
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (const y of seamY) {
        const g = ctx.createLinearGradient(0, y - 14, 0, y + 14);
        g.addColorStop(0, 'rgba(110,210,255,0)');
        g.addColorStop(0.45, `rgba(128,220,255,${(fold * 0.72).toFixed(3)})`);
        g.addColorStop(0.55, `rgba(248,196,120,${(fold * 0.85).toFixed(3)})`);
        g.addColorStop(1, 'rgba(248,196,120,0)');
        ctx.fillStyle = g; ctx.fillRect(0, y - 14, w, 28);
      }
      ctx.restore();
    }
  }
}
