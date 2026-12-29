export interface SkyOpticsGameplayCallbacks {
  onLockComplete?: (anomalyTitle: string, count: number, total: number) => void;
  onActiveChange?: (active: boolean) => void;
}

type BandId = 'visible' | 'nir' | 'radio';
type RGB = readonly [number, number, number];
interface BandSpec { id: BandId; label: string; key: '1' | '2' | '3'; rgb: RGB; }
interface AnomalySpec {
  title: string; band: BandId; bandLabel: string; glyph: 'seam' | 'carrier' | 'horizon';
  cx: number; cy: number; ax: number; ay: number; fx: number; fy: number; ph: number;
}

const STYLE_ID = 'i1419-sky-game-css';
const TAU = Math.PI * 2;
const LOCK_SEC = 1.1;
const MINT: RGB = [139, 233, 192];
const MONO = '600 10px ui-monospace,SFMono-Regular,Menlo,monospace';
const BANDS: readonly BandSpec[] = [
  { id: 'visible', label: 'Visible', key: '1', rgb: [240, 196, 130] },
  { id: 'nir', label: 'Near-IR', key: '2', rgb: [255, 162, 114] },
  { id: 'radio', label: '1420 MHz', key: '3', rgb: [126, 232, 255] },
];
const ANOMALIES: readonly AnomalySpec[] = [
  { title: 'LNS-04 · Cluster J1419-A Straight Seam', band: 'nir', bandLabel: 'Near-IR 1420 nm', glyph: 'seam', cx: 0.64, cy: 0.36, ax: 0.11, ay: 0.08, fx: 0.31, fy: 0.23, ph: 0.5 },
  { title: 'SIG-1420 · Sibling Probe Carrier Echo', band: 'radio', bandLabel: 'Radio 1420 MHz', glyph: 'carrier', cx: 0.34, cy: 0.42, ax: 0.09, ay: 0.09, fx: 0.27, fy: 0.37, ph: 1.9 },
  { title: 'HRZ-93 · 93-Bly Boundary Parity Break', band: 'visible', bandLabel: 'Optical Deep-Field', glyph: 'horizon', cx: 0.56, cy: 0.52, ax: 0.12, ay: 0.08, fx: 0.22, fy: 0.33, ph: 3.1 },
];
const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v);
const rgba = (c: RGB, a: number): string => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a.toFixed(3)})`;
const CSS =
  '.vs-sky-game-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:410;pointer-events:none}.vs-sky-game-canvas[hidden],.vs-sky-game-hud[hidden]{display:none!important}' +
  '.vs-sky-game-hud{position:fixed;left:18px;bottom:76px;z-index:420;width:min(368px,calc(100vw - 36px));padding:10px 12px;pointer-events:auto;background:rgba(6,11,20,.88);backdrop-filter:blur(12px);border:1px solid rgba(239,189,124,.42);border-radius:6px;box-shadow:0 14px 38px rgba(0,0,0,.68),inset 0 1px 0 rgba(255,236,200,.1);color:#f3ebde;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif}' +
  '.vs-sg-row{display:flex;align-items:center;justify-content:space-between;gap:6px}.vs-sg-kicker{font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;color:#efbd7c;text-transform:uppercase}.vs-sg-pill{font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;padding:3px 6px;border-radius:3px;border:1px solid rgba(239,189,124,.32);background:rgba(239,189,124,.1);color:#f6e6cb}.vs-sg-pill.is-done{border-color:rgba(139,233,192,.55);background:rgba(139,233,192,.14);color:#8be9c0}' +
  '.vs-sg-title{margin:6px 0 2px;font:600 12px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;color:#fff7e8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vs-sg-meta{display:flex;justify-content:space-between;gap:8px;font:500 10px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;color:rgba(202,220,238,.78)}.vs-sg-snr.is-high{color:#8be9c0}.vs-sg-snr.is-low{color:#efbd7c}' +
  '.vs-sg-bands{display:flex;align-items:center;gap:5px;margin-top:8px;flex-wrap:wrap}.vs-sg-btn{appearance:none;border:1px solid rgba(186,216,246,.24);background:rgba(14,23,38,.86);color:#d7e7f8;border-radius:4px;padding:4px 7px;font:600 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;transition:border-color .14s,background .14s,color .14s}.vs-sg-btn:hover{border-color:rgba(239,189,124,.65);color:#fff6e6}.vs-sg-btn.is-active{border-color:rgba(239,189,124,.82);background:rgba(239,189,124,.18);color:#fff5e2}.vs-sg-btn.is-match{border-color:rgba(139,233,192,.85);background:rgba(139,233,192,.16);color:#a7f5d2}.vs-sg-btn.is-icon{padding:3px 6px}.vs-sg-btn.is-replay{margin-left:auto;border-color:rgba(139,233,192,.55);background:rgba(139,233,192,.14);color:#b7f7d8}' +
  '.vs-sg-meter{height:3px;margin-top:8px;background:rgba(182,218,254,.15);border-radius:2px;overflow:hidden}.vs-sg-meter i{display:block;height:100%;width:0;background:linear-gradient(90deg,#efbd7c,#8be9c0);transition:width .08s linear}.vs-sg-cue{margin:6px 0 0;font:500 10.5px/1.35 -apple-system,BlinkMacSystemFont,Inter,sans-serif;color:#bfd4e8}';

export class SkyOpticsGameplayLab {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private readonly hudEl: HTMLElement;
  private readonly ui: Record<'count' | 'title' | 'req' | 'snr' | 'bar' | 'cue' | 'audio' | 'replay', HTMLElement>;
  private readonly bandBtns = new Map<BandId, HTMLButtonElement>();
  private readonly navKeys = new Set<string>();
  private audioCtx: AudioContext | null = null;
  private st = { active: false, disposed: false, reduced: false, warmth: 90, band: 'visible' as BandId, idx: 0, lock: 0, snr: 0, audioOn: true, pingCd: 0, t: 0, lastMs: 0, raf: 0, flash: 0 };
  private view = { w: 1280, h: 720, rx: 640, ry: 360, tx: 800, ty: 260 };
  private hold = { ptr: false, space: false };
  private burst = { x: 0, y: 0, t: 1, tag: '' };

  constructor(host: HTMLElement, private readonly cb?: SkyOpticsGameplayCallbacks) {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    }
    this.canvas = document.createElement('canvas'); this.canvas.className = 'vs-sky-game-canvas'; this.canvas.hidden = true;
    this.ctx = this.canvas.getContext('2d');
    this.hudEl = document.createElement('aside'); this.hudEl.className = 'vs-sky-game-hud'; this.hudEl.hidden = true;
    this.hudEl.setAttribute('aria-label', 'Deep-Sky Optical Anomaly Hunt');
    const bandsHtml = BANDS.map((b) => `<button type="button" class="vs-sg-btn" data-band="${b.id}">[${b.key}] ${b.label}</button>`).join('');
    this.hudEl.innerHTML =
      '<div class="vs-sg-row"><span class="vs-sg-kicker">◎ Deep-Sky Anomaly Hunt</span><div class="vs-sg-row"><span class="vs-sg-pill" data-count>0/3</span><button type="button" class="vs-sg-btn is-icon" data-audio title="Toggle harmonic audio">🔊</button><button type="button" class="vs-sg-btn is-icon" data-close title="Hide anomaly hunt">✕</button></div></div>' +
      '<div class="vs-sg-title" data-title></div><div class="vs-sg-meta"><span data-req></span><span class="vs-sg-snr" data-snr>SNR 0%</span></div>' +
      `<div class="vs-sg-bands">${bandsHtml}<button type="button" class="vs-sg-btn is-replay" data-replay hidden>↻ Replay Hunt</button></div>` +
      '<div class="vs-sg-meter"><i data-bar></i></div><p class="vs-sg-cue" data-cue></p>';
    host.append(this.canvas, this.hudEl);

    const q = <T extends HTMLElement>(s: string): T => this.hudEl.querySelector<T>(s)!;
    this.ui = { count: q('[data-count]'), title: q('[data-title]'), req: q('[data-req]'), snr: q('[data-snr]'), bar: q('[data-bar]'), cue: q('[data-cue]'), audio: q('[data-audio]'), replay: q('[data-replay]') };
    for (const b of BANDS) { const btn = q<HTMLButtonElement>(`[data-band="${b.id}"]`); btn.onclick = () => this.setBand(b.id, true); this.bandBtns.set(b.id, btn); }
    this.ui.audio.onclick = () => { this.st.audioOn = !this.st.audioOn; this.ui.audio.textContent = this.st.audioOn ? '🔊' : '🔇'; if (this.st.audioOn) this.tone(660, 0.06, 0.035); };
    this.ui.replay.onclick = () => this.resetHunt(true);
    q<HTMLButtonElement>('[data-close]').onclick = () => this.setActive(false);
    this.bindEvents(true); this.resize();
    this.view.rx = this.view.w * 0.5; this.view.ry = this.view.h * 0.5; this.syncHud();
  }

  isActive(): boolean { return this.st.active; }
  toggle(): boolean { this.setActive(!this.st.active); return this.st.active; }
  setWarmth(warmthPct: number): void { this.st.warmth = clamp(warmthPct, 0, 100); this.hudEl.style.borderColor = rgba(this.goldRgb(), 0.44); }

  setActive(active: boolean): void {
    const s = this.st;
    if (s.disposed || s.active === active) return;
    s.active = active; this.canvas.hidden = !active; this.hudEl.hidden = !active; this.clearInputs();
    if (active) {
      s.reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
      this.resize(); if (s.idx >= ANOMALIES.length) this.resetHunt(false);
      s.lastMs = performance.now(); this.syncHud();
      cancelAnimationFrame(s.raf); s.raf = requestAnimationFrame(this.loop);
    } else cancelAnimationFrame(s.raf);
    this.cb?.onActiveChange?.(active);
  }

  dispose(): void {
    const s = this.st; if (s.disposed) return;
    s.disposed = true; s.active = false;
    cancelAnimationFrame(s.raf); this.bindEvents(false);
    if (this.audioCtx) { this.audioCtx.close().catch(() => {}); this.audioCtx = null; }
    this.canvas.remove(); this.hudEl.remove();
  }

  private goldRgb(): RGB { const w = this.st.warmth / 100; return [142 + 97 * w, 208 - 19 * w, 240 - 116 * w]; }

  private bindEvents(on: boolean): void {
    const fn = on ? window.addEventListener.bind(window) : window.removeEventListener.bind(window);
    fn('resize', this.onResize); fn('pointermove', this.onPointerMove); fn('pointerdown', this.onPointerDown);
    fn('pointerup', this.onPointerUp); fn('pointercancel', this.onPointerUp);
    fn('keydown', this.onKeyDown, true); fn('keyup', this.onKeyUp, true); fn('blur', this.clearInputs);
  }

  private resetHunt(withAudio: boolean): void {
    Object.assign(this.st, { idx: 0, lock: 0, snr: 0, band: 'visible' as BandId, flash: 0 });
    this.burst.t = 1; if (withAudio) this.tone(520, 0.08, 0.035); this.syncHud();
  }

  private setBand(id: BandId, withAudio: boolean): void {
    if (this.st.band === id) return;
    this.st.band = id; if (withAudio) this.tone(ANOMALIES[this.st.idx]?.band === id ? 820 : 540, 0.055, 0.03); this.syncHud();
  }

  private resize(): void {
    const dpr = Math.min(2, window.devicePixelRatio || 1); const v = this.view;
    v.w = Math.max(1, window.innerWidth); v.h = Math.max(1, window.innerHeight);
    this.canvas.width = Math.round(v.w * dpr); this.canvas.height = Math.round(v.h * dpr);
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    v.rx = clamp(v.rx, 24, v.w - 24); v.ry = clamp(v.ry, 24, v.h - 24);
  }

  private readonly onResize = (): void => { if (!this.st.disposed) this.resize(); };
  private readonly onPointerMove = (e: PointerEvent): void => { if (this.st.active) { this.view.rx = e.clientX; this.view.ry = e.clientY; } };
  private readonly onPointerUp = (): void => { this.hold.ptr = false; };
  private readonly clearInputs = (): void => { this.hold.ptr = false; this.hold.space = false; this.navKeys.clear(); };
  private readonly onPointerDown = (e: PointerEvent): void => {
    if (!this.st.active || e.button !== 0 || (e.target as Element | null)?.closest('.vs-sky-game-hud,.vs-dock,.vs-drawer,button,input,select,a')) return;
    this.view.rx = e.clientX; this.view.ry = e.clientY; this.hold.ptr = true; this.unlockAudio();
  };
  private readonly onKeyDown = (e: KeyboardEvent): void => {
    if (!this.st.active || e.ctrlKey || e.metaKey || e.altKey || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.key === '1' || e.key === '2' || e.key === '3') { e.preventDefault(); e.stopImmediatePropagation(); this.unlockAudio(); this.setBand(BANDS[Number(e.key) - 1].id, true); }
    else if (e.code === 'Space') { e.preventDefault(); e.stopImmediatePropagation(); this.hold.space = true; this.unlockAudio(); }
    else if (e.key.startsWith('Arrow')) { e.preventDefault(); this.navKeys.add(e.key); }
  };
  private readonly onKeyUp = (e: KeyboardEvent): void => { if (e.code === 'Space') this.hold.space = false; this.navKeys.delete(e.key); };

  private unlockAudio(): void {
    if (!this.st.audioOn || this.st.disposed) return;
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!this.audioCtx && Ctor) this.audioCtx = new Ctor();
      if (this.audioCtx?.state === 'suspended') this.audioCtx.resume().catch(() => {});
    } catch { /* ignore */ }
  }

  private tone(freq: number, durS: number, peak: number, delayS = 0): void {
    if (!this.st.audioOn || this.st.disposed) return;
    this.unlockAudio(); const ac = this.audioCtx; if (!ac || ac.state !== 'running') return;
    try {
      const now = ac.currentTime + delayS; const osc = ac.createOscillator(); const g = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(peak, now + 0.014); g.gain.exponentialRampToValueAtTime(0.0001, now + durS);
      osc.connect(g); g.connect(ac.destination); osc.start(now); osc.stop(now + durS + 0.02);
    } catch { /* ignore */ }
  }

  private readonly loop = (nowMs: number): void => {
    const s = this.st; const v = this.view; if (s.disposed || !s.active) return;
    s.raf = requestAnimationFrame(this.loop);
    const dt = clamp((nowMs - s.lastMs) / 1000, 0.001, 0.08);
    s.lastMs = nowMs; s.t += dt; s.pingCd = Math.max(0, s.pingCd - dt);
    if (this.burst.t < 1) this.burst.t = Math.min(1, this.burst.t + dt / (s.reduced ? 0.5 : 0.95));
    if (s.flash > 0) s.flash = Math.max(0, s.flash - dt * 0.65);

    const step = 360 * dt;
    v.rx = clamp(v.rx + ((this.navKeys.has('ArrowRight') ? 1 : 0) - (this.navKeys.has('ArrowLeft') ? 1 : 0)) * step, 20, v.w - 20);
    v.ry = clamp(v.ry + ((this.navKeys.has('ArrowDown') ? 1 : 0) - (this.navKeys.has('ArrowUp') ? 1 : 0)) * step, 20, v.h - 20);

    const cur = ANOMALIES[s.idx];
    if (cur) {
      const t = s.reduced ? 0 : s.t;
      v.tx = clamp((cur.cx + Math.sin(t * cur.fx + cur.ph) * cur.ax) * v.w, 72, v.w - 72);
      v.ty = clamp((cur.cy + Math.cos(t * cur.fy + cur.ph * 1.4) * cur.ay) * v.h, 72, v.h - 132);
      const minD = Math.min(v.w, v.h); const dist = Math.hypot(v.tx - v.rx, v.ty - v.ry); const match = s.band === cur.band;
      s.snr = clamp(clamp(1 - dist / (minD * 0.34), 0, 1) * (match ? 1 : 0.36) + (match ? 0.08 : 0.02), 0, 1);
      if ((this.hold.ptr || this.hold.space) && dist <= Math.max(84, minD * 0.14)) {
        s.lock = clamp(s.lock + dt * ((match ? 1 : 0.42) / LOCK_SEC), 0, 1);
        if (s.pingCd <= 0) { this.tone(360 + s.lock * 300, 0.12, match ? 0.042 : 0.024); s.pingCd = match ? 0.17 : 0.28; }
        if (s.lock >= 1) this.completeAnomaly(cur);
      } else s.lock = Math.max(0, s.lock - dt * 1.45);
    } else { s.snr = 1; s.lock = 1; }
    this.syncHud(); this.render();
  };

  private completeAnomaly(done: AnomalySpec): void {
    const s = this.st; this.burst = { x: this.view.tx, y: this.view.ty, t: 0, tag: done.title.split('·')[0].trim() };
    s.idx += 1; s.lock = 0;
    if (s.idx >= ANOMALIES.length) { s.flash = 1; [528, 660, 792, 1056].forEach((f, i) => this.tone(f, 0.48, 0.055, i * 0.075)); }
    else { this.tone(528, 0.42, 0.06); this.tone(792, 0.48, 0.045, 0.04); }
    this.cb?.onLockComplete?.(done.title, s.idx, ANOMALIES.length);
  }

  private syncHud(): void {
    const s = this.st; const cur = ANOMALIES[s.idx]; const done = !cur; const u = this.ui;
    u.count.textContent = done ? '3/3 COMPLETE' : `${s.idx}/${ANOMALIES.length}`;
    u.count.classList.toggle('is-done', done); u.replay.hidden = !done;
    for (const b of BANDS) {
      const btn = this.bandBtns.get(b.id)!; const sel = s.band === b.id;
      btn.classList.toggle('is-active', sel); btn.classList.toggle('is-match', sel && Boolean(cur && cur.band === b.id));
    }
    if (done) {
      u.title.textContent = '3/3 ANOMALIES LOGGED · SURVEY COMPLETE'; u.req.textContent = 'ALL BANDS VERIFIED';
      u.snr.textContent = 'SNR 100%'; u.snr.className = 'vs-sg-snr is-high'; u.bar.style.width = '100%';
      u.cue.textContent = 'Optical survey sealed. Click Replay Hunt to run another sweep.'; return;
    }
    const match = s.band === cur.band; const snrPct = Math.round(s.snr * 100);
    const inR = Math.hypot(this.view.tx - this.view.rx, this.view.ty - this.view.ry) <= Math.max(84, Math.min(this.view.w, this.view.h) * 0.14);
    u.title.textContent = cur.title; u.req.textContent = `Band: ${cur.bandLabel}`;
    u.snr.textContent = `SNR ${snrPct}%`; u.snr.className = `vs-sg-snr ${match && snrPct >= 55 ? 'is-high' : 'is-low'}`;
    u.bar.style.width = `${Math.round(s.lock * 100)}%`;
    u.cue.textContent = s.lock > 0.03 ? `Integrating Zeiss lock ${Math.round(s.lock * 100)}%${match ? ' · Optimal band' : ` · Tune ${cur.bandLabel} for full SNR`}`
      : inR ? (match ? 'Target in aperture · Hold Click or [Space] to lock.' : `Near target · Tune ${cur.bandLabel} then hold Click / [Space].`)
        : `Follow gold bearing chevron · Tune ${cur.bandLabel} ([1]/[2]/[3]).`;
  }

  private render(): void {
    const ctx = this.ctx; if (!ctx) return;
    const s = this.st; const v = this.view; ctx.clearRect(0, 0, v.w, v.h);
    const gold = this.goldRgb(); const bandRgb = (BANDS.find((b) => b.id === s.band) ?? BANDS[0]).rgb;
    const arc = (x: number, y: number, r: number, a0 = 0, a1 = TAU): void => { ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); };
    const cur = ANOMALIES[s.idx];
    if (cur) {
      const dist = Math.hypot(v.tx - v.rx, v.ty - v.ry); const match = s.band === cur.band;
      const rev = clamp((s.snr - 0.14) / 0.72, 0, 1);
      if (rev > 0.02) {
        ctx.save(); ctx.translate(v.tx, v.ty);
        const r = (18 + rev * 14) * (s.reduced ? 1 : 1 + Math.sin(s.t * 3.2) * 0.07);
        ctx.strokeStyle = rgba(match ? MINT : bandRgb, rev * (match ? 0.85 : 0.48)); ctx.lineWidth = 1.25;
        if (cur.glyph === 'seam') {
          arc(0, 0, r * 0.78, 0.25, Math.PI - 0.25); arc(0, 0, r * 0.78, Math.PI + 0.25, TAU - 0.25);
          ctx.beginPath(); ctx.moveTo(-r * 1.15, 0); ctx.lineTo(r * 1.15, 0); ctx.stroke();
        } else if (cur.glyph === 'carrier') { arc(0, 0, r * 0.62, -0.9, 0.9); arc(0, 0, r * 0.96, Math.PI - 0.9, Math.PI + 0.9); }
        else { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU - Math.PI / 6; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.stroke(); }
        ctx.restore();
      }
      const lk = s.lock; const baseR = 36 - lk * 4; const gap = 9 - lk * 3;
      ctx.save(); ctx.translate(v.rx, v.ry);
      ctx.strokeStyle = rgba(lk > 0.02 ? MINT : gold, 0.52 + lk * 0.35); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(0, 0, baseR, 0, TAU);
      for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; const l = i % 6 ? 3 : 6; ctx.moveTo(Math.cos(a) * (baseR - l), Math.sin(a) * (baseR - l)); ctx.lineTo(Math.cos(a) * baseR, Math.sin(a) * baseR); }
      ctx.moveTo(-22, 0); ctx.lineTo(-gap, 0); ctx.moveTo(gap, 0); ctx.lineTo(22, 0); ctx.moveTo(0, -22); ctx.lineTo(0, -gap); ctx.moveTo(0, gap); ctx.lineTo(0, 22); ctx.stroke();
      ctx.save(); ctx.strokeStyle = rgba(match ? MINT : bandRgb, 0.8); ctx.lineWidth = 1.8;
      if (!match) ctx.setLineDash([3, 4]);
      arc(0, 0, baseR + 7, Math.PI * 0.65, Math.PI * 0.65 + s.snr * Math.PI * 0.7); ctx.restore();
      if (dist > 30) {
        const cr = baseR + 18; ctx.save(); ctx.rotate(Math.atan2(v.ty - v.ry, v.tx - v.rx));
        ctx.strokeStyle = rgba(gold, 0.92); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cr + 8, 0); ctx.lineTo(cr - 3, -5.5); ctx.moveTo(cr + 8, 0); ctx.lineTo(cr - 3, 5.5); ctx.stroke();
        ctx.strokeStyle = rgba(gold, 0.45); ctx.lineWidth = 1; arc(0, 0, cr - 2, -0.32, 0.32); ctx.restore();
      }
      if (lk > 0.01) {
        const irisR = baseR + 12 + lk * 14; const rot = s.reduced ? 0 : s.t * 1.4;
        ctx.strokeStyle = rgba(MINT, 0.95); ctx.lineWidth = 2.4; arc(0, 0, baseR + 3, -Math.PI / 2, -Math.PI / 2 + lk * TAU);
        ctx.strokeStyle = rgba(gold, 0.55 + lk * 0.35); ctx.lineWidth = 1.1;
        for (let i = 0; i < 3; i++) { const a = rot + (i / 3) * TAU; arc(0, 0, irisR, a, a + 1.15); }
        ctx.fillStyle = rgba(MINT, 0.95); ctx.font = MONO; ctx.textAlign = 'center'; ctx.fillText(`LOCK ${Math.round(lk * 100)}%`, 0, baseR + 28);
      }
      ctx.restore();
    } else {
      const cx = v.w * 0.5; const cy = v.h * 0.44; const r = 72 + (s.reduced ? 0 : Math.sin(s.t * 1.4) * 3) + s.flash * 28;
      ctx.save(); ctx.strokeStyle = rgba(MINT, 0.68 + s.flash * 0.25); ctx.lineWidth = 1.4; arc(cx, cy, r);
      ctx.strokeStyle = rgba(gold, 0.48); arc(cx, cy, r + 10, -Math.PI * 0.75, Math.PI * 0.25);
      ctx.fillStyle = rgba([255, 247, 232], 0.95); ctx.font = MONO; ctx.textAlign = 'center'; ctx.fillText('3/3 ANOMALIES LOGGED · SURVEY COMPLETE', cx, cy + r + 28); ctx.restore();
    }
    if (this.burst.t < 1) {
      const p = 1 - Math.pow(1 - this.burst.t, 3); const a = 1 - this.burst.t;
      ctx.save(); ctx.translate(this.burst.x, this.burst.y);
      ctx.strokeStyle = rgba(MINT, a * 0.92); ctx.lineWidth = 1.8; arc(0, 0, 20 + p * 86);
      ctx.strokeStyle = rgba(gold, a * 0.72); ctx.lineWidth = 1; arc(0, 0, 12 + p * 50);
      ctx.fillStyle = rgba(MINT, a * 0.95); ctx.font = MONO; ctx.textAlign = 'center'; ctx.fillText(`✓ ${this.burst.tag} LOCKED`, 0, -24 - p * 18); ctx.restore();
    }
  }
}
