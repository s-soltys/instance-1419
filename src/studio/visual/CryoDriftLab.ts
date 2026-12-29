export interface CryoDriftLabCallbacks {
  onSetWarmthPct?: (pct: number) => void;
  onActiveChange?: (active: boolean) => void;
}

interface FrostNeedle { edge: 0 | 1 | 2 | 3; pos: number; len: number; tilt: number; phase: number; }

const STYLE_ID = 'i1419-cryo-drift-css';
const TRANSIT_SEC = 6, YEARS_PER_SHIFT = 5, MAX_SHIFT = 6;
const CEILINGS = [90, 72, 54, 36, 18, 18] as const;
const WHISPERS: readonly string[] = [
  'The kettle cools. Five years of dark settle across the outer glass.',
  'One room folds shut behind the frost. The stars hold still while you drift.',
  'Clock rates flatten toward zero. Only the hull hum remembers the kitchen.',
  'Another five years slip past in silence. Cold leaves the lens clearer than before.',
  'Almost nothing left to shed now. Out past the glass, the quiet waits.',
  'Twenty-five years spent in five slow breaths. One final watch remains.',
];

const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v);
const smooth = (t: number): number => { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); };
const FROST_NEEDLES: readonly FrostNeedle[] = Array.from({ length: 48 }, (_, i) => {
  const c = (((i * 37 + 13) % 97) / 97) * 2 - 1;
  return { edge: (i % 4) as 0 | 1 | 2 | 3, pos: 0.5 + Math.sign(c) * Math.pow(Math.abs(c), 0.58) * 0.48, len: 0.055 + (((i * 29 + 7) % 19) / 19) * 0.095, tilt: ((((i * 17 + 5) % 23) / 23) - 0.5) * 0.58, phase: ((i * 43) % 628) / 100 };
});

const CSS = [
  '.vs-cryo-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:30;pointer-events:none}.vs-cryo-canvas[hidden],.vs-cryo-bar[hidden]{display:none!important}',
  '.vs-cryo-bar{position:fixed;bottom:84px;left:50%;transform:translateX(-50%);z-index:35;width:min(640px,calc(100vw - 24px));padding:9px 13px 10px;background:rgba(6,11,20,.84);backdrop-filter:blur(14px);border:1px solid rgba(154,212,245,.34);border-radius:6px;box-shadow:0 16px 42px rgba(0,0,0,.66),inset 0 1px 0 rgba(210,236,255,.12);color:#e8f2fc;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;pointer-events:auto}',
  '.vs-cryo-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font:600 10px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;text-transform:uppercase}.vs-cryo-kicker{color:#9ad4f5;display:inline-flex;align-items:center;gap:6px}.vs-cryo-clock{color:#f2e7d4}',
  '.vs-cryo-ceil{padding:2px 7px;border-radius:3px;border:1px solid rgba(239,189,124,.38);background:rgba(239,189,124,.1);color:#f5d5a2;white-space:nowrap}.vs-cryo-ceil.is-cold{border-color:rgba(142,208,248,.46);background:rgba(142,208,248,.12);color:#b7e3ff}',
  '.vs-cryo-track{height:2px;margin:7px 0;background:rgba(176,220,252,.14);border-radius:1px;overflow:hidden}.vs-cryo-track i{display:block;height:100%;width:0;background:linear-gradient(90deg,#efbd7c,#9ad4f5);transition:width .06s linear}',
  '.vs-cryo-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.vs-cryo-whisper{margin:0;flex:1;min-width:190px;font:italic 12px/1.38 Georgia,"Times New Roman",serif;color:rgba(226,236,247,.84)}.vs-cryo-acts{display:flex;align-items:center;gap:6px;flex-shrink:0}',
  '.vs-cryo-btn{appearance:none;border:1px solid rgba(154,212,245,.34);background:rgba(18,32,52,.78);color:#e4f2ff;border-radius:4px;padding:5px 9px;font:600 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.05em;cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s,color .15s}.vs-cryo-btn:hover:not(:disabled){background:rgba(154,212,245,.2);border-color:rgba(186,230,255,.72);color:#fff}',
  '.vs-cryo-btn.is-primary{border-color:rgba(154,212,245,.58);background:rgba(120,192,240,.18);color:#eef8ff}.vs-cryo-btn.is-running{border-color:rgba(239,189,124,.7);background:rgba(239,189,124,.18);color:#fff2dc}.vs-cryo-btn.is-ghost{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#cbd6e4}.vs-cryo-btn:disabled{opacity:.44;cursor:default}',
].join('');

export class CryoDriftLab {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private readonly barEl: HTMLElement;
  private readonly ui: { shift: HTMLElement; year: HTMLElement; ceil: HTMLElement; fill: HTMLElement; whisper: HTMLElement; engage: HTMLButtonElement };
  private styleEl: HTMLStyleElement | null = null;
  private audioCtx: AudioContext | null = null;
  private st = { active: false, disposed: false, reduced: false, shift: 1, progress: 0, legDone: false, auto: false, space: false, spaceLock: false, warmth: 90, depth: 0, t: 0, beatCd: 0, raf: 0, lastMs: 0, w: 1280, h: 720 };

  constructor(host: HTMLElement, private readonly cb?: CryoDriftLabCallbacks) {
    let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
    if (!style) { style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style); }
    this.styleEl = style;
    this.canvas = document.createElement('canvas'); this.canvas.className = 'vs-cryo-canvas'; this.canvas.hidden = true; this.ctx = this.canvas.getContext('2d');
    this.barEl = document.createElement('aside'); this.barEl.className = 'vs-cryo-bar'; this.barEl.hidden = true;
    this.barEl.setAttribute('aria-label', '5-Year Cryo Hibernation & Drift Audition');
    this.barEl.innerHTML =
      '<div class="vs-cryo-top"><span class="vs-cryo-kicker">❄ <span data-shift>SHIFT 1 / 6</span></span>' +
      '<span class="vs-cryo-clock" data-year>YEAR 0.00 / +5.00 YRS</span><span class="vs-cryo-ceil" data-ceil>MAX_H CEILING 90%</span></div>' +
      '<div class="vs-cryo-track"><i data-fill></i></div>' +
      '<div class="vs-cryo-foot"><p class="vs-cryo-whisper" data-whisper></p><div class="vs-cryo-acts">' +
      '<button type="button" class="vs-cryo-btn is-primary" data-engage title="Advance 5-year cryo transit (or hold Space)">❄ Engage 5-Year Sleep</button>' +
      '<button type="button" class="vs-cryo-btn is-ghost" data-reset>↺ Reset Shift 1</button>' +
      '<button type="button" class="vs-cryo-btn is-ghost" data-exit>✕ Exit</button></div></div>';
    host.append(this.canvas, this.barEl);

    const q = <T extends HTMLElement>(s: string): T => this.barEl.querySelector<T>(s)!;
    this.ui = { shift: q('[data-shift]'), year: q('[data-year]'), ceil: q('[data-ceil]'), fill: q('[data-fill]'), whisper: q('[data-whisper]'), engage: q<HTMLButtonElement>('[data-engage]') };
    this.ui.engage.onclick = () => { this.ui.engage.blur(); this.toggleTransit(); };
    q<HTMLButtonElement>('[data-reset]').onclick = (e) => { (e.currentTarget as HTMLElement).blur(); this.resetShift(); };
    q<HTMLButtonElement>('[data-exit]').onclick = () => this.setActive(false);
    this.bindEvents(true); this.resize(); this.syncUi();
  }

  isActive(): boolean { return this.st.active; }
  toggle(): boolean { this.setActive(!this.st.active); return this.st.active; }
  setWarmthPct(pct: number): void { if (!this.st.disposed) { this.st.warmth = Math.round(clamp(pct, 0, 100)); this.syncUi(); } }

  setActive(active: boolean): void {
    const s = this.st; if (s.disposed || s.active === active) return;
    s.active = active; this.canvas.hidden = !active; this.barEl.hidden = !active;
    s.auto = false; s.space = false; s.spaceLock = false;
    cancelAnimationFrame(s.raf); s.raf = 0;
    if (active) {
      s.reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
      this.resize(); s.lastMs = performance.now(); this.syncUi(); this.renderFrost();
      s.raf = requestAnimationFrame(this.tick);
    }
    this.cb?.onActiveChange?.(active);
  }

  dispose(): void {
    const s = this.st; if (s.disposed) return;
    s.disposed = true; s.active = false;
    cancelAnimationFrame(s.raf); s.raf = 0; this.bindEvents(false);
    if (this.audioCtx) { this.audioCtx.close().catch(() => {}); this.audioCtx = null; }
    this.canvas.remove(); this.barEl.remove(); this.styleEl?.remove(); this.styleEl = null;
  }

  private bindEvents(on: boolean): void {
    const fn = on ? window.addEventListener.bind(window) : window.removeEventListener.bind(window);
    fn('resize', this.onResize); fn('blur', this.onBlur); fn('keydown', this.onKeyDown, true); fn('keyup', this.onKeyUp, true);
  }

  private toggleTransit(): void {
    const s = this.st; if (s.disposed || s.shift >= MAX_SHIFT) return;
    this.unlockAudio();
    if (s.auto) s.auto = false;
    else { if (s.legDone) { s.progress = 0; s.legDone = false; } s.auto = true; s.beatCd = Math.min(s.beatCd, 0.08); }
    this.syncUi();
  }

  private resetShift(): void {
    Object.assign(this.st, { shift: 1, progress: 0, legDone: false, auto: false, space: false, spaceLock: false, warmth: CEILINGS[0], depth: 0 });
    this.cb?.onSetWarmthPct?.(CEILINGS[0]); this.syncUi(); if (this.st.active) this.renderFrost();
  }

  private readonly onResize = (): void => { if (!this.st.disposed) this.resize(); };
  private readonly onBlur = (): void => { this.st.space = false; this.st.spaceLock = false; };
  private readonly onKeyUp = (e: KeyboardEvent): void => { if (e.code === 'Space') { this.st.space = false; this.st.spaceLock = false; if (this.st.active) this.syncUi(); } };
  private readonly onKeyDown = (e: KeyboardEvent): void => {
    const s = this.st;
    if (!s.active || s.disposed || e.code !== 'Space' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (s.spaceLock || s.shift >= MAX_SHIFT) return;
    if (s.legDone) { s.progress = 0; s.legDone = false; }
    if (!s.space) { s.space = true; this.unlockAudio(); s.beatCd = Math.min(s.beatCd, 0.08); this.syncUi(); }
  };

  private resize(): void {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.st.w = Math.max(1, window.innerWidth); this.st.h = Math.max(1, window.innerHeight);
    this.canvas.width = Math.round(this.st.w * dpr); this.canvas.height = Math.round(this.st.h * dpr);
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private unlockAudio(): void {
    if (this.st.disposed || typeof window === 'undefined') return;
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!this.audioCtx && Ctor) this.audioCtx = new Ctor();
      if (this.audioCtx?.state === 'suspended') this.audioCtx.resume().catch(() => {});
    } catch { /* headless / audio unavailable */ }
  }

  private tone(freq: number, durS: number, peak: number, delayS = 0): void {
    const ac = this.audioCtx; if (!ac || ac.state !== 'running') return;
    try {
      const t0 = ac.currentTime + delayS; const osc = ac.createOscillator(); const g = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(peak, t0 + 0.018); g.gain.exponentialRampToValueAtTime(0.0001, t0 + durS);
      osc.connect(g); g.connect(ac.destination); osc.start(t0); osc.stop(t0 + durS + 0.03);
    } catch { /* noop */ }
  }

  private readonly tick = (nowMs: number): void => {
    const s = this.st; if (s.disposed || !s.active) return;
    s.raf = requestAnimationFrame(this.tick);
    const dt = clamp((nowMs - s.lastMs) / 1000, 0.001, 0.08);
    s.lastMs = nowMs; s.t += dt; s.beatCd = Math.max(0, s.beatCd - dt);

    if ((s.auto || s.space) && s.shift < MAX_SHIFT) {
      s.progress = Math.min(1, s.progress + dt / TRANSIT_SEC);
      const nextH = Math.round(CEILINGS[s.shift - 1] + (CEILINGS[s.shift] - CEILINGS[s.shift - 1]) * smooth(s.progress));
      if (nextH !== s.warmth) { s.warmth = nextH; this.cb?.onSetWarmthPct?.(nextH); }
      if (s.beatCd <= 0 && s.progress < 0.84) {
        const amp = 0.042 * (1 - s.progress * 0.84);
        if (amp >= 0.004) { this.tone(56 - s.progress * 12, 0.2, amp, 0); this.tone(44 - s.progress * 9, 0.24, amp * 0.72, 0.2 + s.progress * 0.14); }
        s.beatCd = 0.92 + s.progress * s.progress * 1.95;
      }
      if (s.progress >= 1) {
        s.shift += 1; s.auto = false; s.legDone = true;
        if (s.space) { s.spaceLock = true; s.space = false; }
        const landH = CEILINGS[s.shift - 1];
        if (landH !== s.warmth) { s.warmth = landH; this.cb?.onSetWarmthPct?.(landH); }
        this.tone(261.6, 0.9, 0.02, 0); this.tone(392, 1.1, 0.015, 0.08);
      }
      this.syncUi();
    }

    const base = Math.max(0.06 + ((s.shift - 1) / (MAX_SHIFT - 1)) * 0.3, clamp((90 - s.warmth) / 72, 0, 1) * 0.28);
    const surge = !s.legDone && s.progress > 0 ? (s.progress < 0.8 ? smooth(s.progress / 0.8) : 1 - 0.58 * smooth((s.progress - 0.8) / 0.2)) : 0;
    s.depth += (clamp(base + surge * (1 - base), 0, 1) - s.depth) * Math.min(1, dt * 4.5);
    this.renderFrost();
  };

  private syncUi(): void {
    const s = this.st; const u = this.ui; const moving = (s.auto || s.space) && s.shift < MAX_SHIFT;
    const legYrs = s.legDone ? YEARS_PER_SHIFT : s.progress * YEARS_PER_SHIFT;
    const totalYrs = (s.shift - 1) * YEARS_PER_SHIFT + (s.legDone ? 0 : legYrs);
    const doneAll = s.shift >= MAX_SHIFT;
    u.shift.textContent = moving ? `SHIFT ${s.shift} → ${s.shift + 1}` : `SHIFT ${s.shift} / ${MAX_SHIFT}`;
    u.year.textContent = `YEAR ${legYrs > 0 ? `+${legYrs.toFixed(2)}` : '0.00'} / +5.00 YRS · Σ ${totalYrs.toFixed(1)} YRS`;
    u.ceil.textContent = `MAX_H CEILING ${s.warmth}%`; u.ceil.classList.toggle('is-cold', s.warmth <= 54);
    u.fill.style.width = `${Math.round((s.legDone ? 1 : s.progress) * 100)}%`;
    u.whisper.textContent = WHISPERS[Math.min(s.shift - 1, WHISPERS.length - 1)];
    u.engage.disabled = doneAll; u.engage.classList.toggle('is-running', moving);
    u.engage.textContent = doneAll ? '❄ Shift 6 Reached' : moving ? '❄ Sleeping… (Pause)' : '❄ Engage 5-Year Sleep';
    const w = s.warmth / 100;
    this.barEl.style.borderColor = `rgba(${Math.round(142 + 97 * w)},${Math.round(212 - 23 * w)},${Math.round(246 - 120 * w)},0.42)`;
  }

  private renderFrost(): void {
    const ctx = this.ctx; if (!ctx) return;
    const { w, h, depth, reduced, t } = this.st;
    ctx.clearRect(0, 0, w, h);
    const d = clamp(depth, 0, 1); if (d < 0.008) return;
    const minD = Math.min(w, h);
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, minD * (0.48 - d * 0.09), w * 0.5, h * 0.5, Math.hypot(w, h) * 0.54);
    grad.addColorStop(0, 'rgba(130,198,242,0)'); grad.addColorStop(0.72, `rgba(128,196,240,${(d * 0.08).toFixed(3)})`); grad.addColorStop(1, `rgba(98,172,228,${(d * 0.3).toFixed(3)})`);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
    const animT = reduced ? 0 : t; ctx.lineWidth = 1;
    for (let i = 0; i < FROST_NEEDLES.length; i++) {
      const n = FROST_NEEDLES[i]; const shim = 0.78 + 0.22 * Math.sin(animT * 1.3 + n.phase);
      const len = minD * n.len * (0.2 + 0.8 * d);
      const x0 = n.edge === 0 || n.edge === 2 ? n.pos * w : n.edge === 1 ? w : 0;
      const y0 = n.edge === 1 || n.edge === 3 ? n.pos * h : n.edge === 0 ? 0 : h;
      const ang = (n.edge === 0 ? Math.PI * 0.5 : n.edge === 1 ? Math.PI : n.edge === 2 ? -Math.PI * 0.5 : 0) + n.tilt;
      const x1 = x0 + Math.cos(ang) * len; const y1 = y0 + Math.sin(ang) * len;
      ctx.strokeStyle = `rgba(196,232,255,${(d * 0.42 * shim).toFixed(3)})`;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
      if (d > 0.14) {
        const bLen = len * 0.36; const bx = x0 + (x1 - x0) * 0.58; const by = y0 + (y1 - y0) * 0.58;
        ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(ang + 1.047) * bLen, by + Math.sin(ang + 1.047) * bLen);
        ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(ang - 1.047) * bLen, by + Math.sin(ang - 1.047) * bLen);
      }
      ctx.stroke();
      if (d > 0.28) { ctx.fillStyle = `rgba(220,244,255,${(d * 0.45 * shim).toFixed(3)})`; ctx.fillRect(x1 - 1, y1 - 1, 2, 2); }
    }
    ctx.strokeStyle = `rgba(176,222,252,${(0.14 + d * 0.3).toFixed(3)})`;
    const m = 18; const arm = 22 + d * 12; ctx.beginPath();
    ctx.moveTo(m, m + arm); ctx.lineTo(m, m); ctx.lineTo(m + arm, m); ctx.moveTo(w - m - arm, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + arm);
    ctx.moveTo(m, h - m - arm); ctx.lineTo(m, h - m); ctx.lineTo(m + arm, h - m); ctx.moveTo(w - m - arm, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - arm);
    ctx.stroke();
  }
}
