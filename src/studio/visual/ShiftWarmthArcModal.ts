import { VISUAL_THEME_PACKS, type VisualThemePackId } from './VisualThemePacks';

export interface ShiftArcMilestone {
  shift: string;
  warmthPct: number;
  label: string;
  tone: string;
  swatch: string;
}

export const SHIFT_ARC_MILESTONES: readonly ShiftArcMilestone[] = [
  { shift: 'Shift 1', warmthPct: 90, label: 'Warm Memory', tone: 'Candle amber, intact kitchen & steam', swatch: '#f0b35e' },
  { shift: 'Shift 2', warmthPct: 72, label: 'First Prune', tone: 'Twilight brass, first room released', swatch: '#c79464' },
  { shift: 'Shift 3', warmthPct: 54, label: 'Cooling Glass', tone: 'Muted sepia-slate, contours sharpen', swatch: '#8e9fb2' },
  { shift: 'Shift 4', warmthPct: 36, label: 'Frost & Ash', tone: 'Ice-cobalt shadow, mirror dissolves', swatch: '#5a96d6' },
  { shift: 'Shift 5–6', warmthPct: 18, label: 'Cryo Restraint', tone: 'Glacial silver-indigo, final watch', swatch: '#9bbde8' },
] as const;

export interface ShiftWarmthArcCallbacks {
  getWarmthPct: () => number;
  onSetWarmthPct: (pct: number, animateMs?: number) => void;
  onApplyPack?: (packId: VisualThemePackId) => void;
  onTriggerColdPulse?: () => void;
  onSetMirrorPruned?: (pruned: boolean) => void;
  onVisibilityChange?: (open: boolean) => void;
}

const CSS_ID = 'i1419-shift-arc-css';
const STEP_INTERVAL_MS = 2400;
const CLICK_ANIMATE_MS = 650;
const PLAY_START_ANIMATE_MS = 450;
const PLAY_STEP_ANIMATE_MS = 1800;
const MIRROR_PRUNE_THRESHOLD = 36;

const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

function nearestMilestoneIndex(warmthPct: number): number {
  let best = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < SHIFT_ARC_MILESTONES.length; i += 1) {
    const diff = Math.abs(SHIFT_ARC_MILESTONES[i].warmthPct - warmthPct);
    if (diff < bestDiff) { bestDiff = diff; best = i; }
  }
  return best;
}

function ensureStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(CSS_ID)) return;
  const style = document.createElement('style');
  style.id = CSS_ID;
  style.textContent = `
    .sa-ribbon{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9340;width:min(980px,calc(100vw - 32px));padding:11px 14px 13px;background:linear-gradient(180deg,rgba(8,13,24,.76),rgba(4,8,16,.84));backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.34);border-radius:10px;box-shadow:0 20px 58px rgba(0,0,0,.64),inset 0 1px 0 rgba(255,244,224,.08);color:#e8f1fa;font-family:system-ui,-apple-system,sans-serif;pointer-events:auto;box-sizing:border-box}
    .sa-ribbon *,.sa-ribbon *::before,.sa-ribbon *::after{box-sizing:border-box}
    .sa-ribbon[hidden]{display:none!important}
    .sa-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:9px}
    .sa-title-wrap{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap}
    .sa-title{font:700 10.5px/1.25 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.13em;color:#efbd7c;text-transform:uppercase}
    .sa-live{padding:2px 7px;border-radius:999px;font:600 10px ui-monospace,monospace;letter-spacing:.08em;background:rgba(240,179,94,.14);color:#f5d093;border:1px solid rgba(240,179,94,.34)}
    .sa-live.is-cold{background:rgba(107,158,212,.18);color:#b7dbf8;border-color:rgba(130,192,255,.45)}
    .sa-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
    .sa-select,.sa-btn{height:28px;padding:0 10px;border-radius:5px;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;color:#e8f1fa;background:rgba(14,22,38,.78);border:1px solid rgba(182,218,254,.24);cursor:pointer;transition:border-color .16s,background .16s,color .16s}
    .sa-select{max-width:210px;padding-right:22px}
    .sa-select:hover,.sa-btn:hover{border-color:rgba(239,189,124,.62);background:rgba(22,33,54,.92)}
    .sa-btn.is-play{border-color:rgba(239,189,124,.52);color:#fff2d8;background:linear-gradient(180deg,rgba(239,189,124,.22),rgba(199,148,100,.14))}
    .sa-btn.is-play:hover{border-color:#efbd7c;background:linear-gradient(180deg,rgba(239,189,124,.32),rgba(199,148,100,.22))}
    .sa-btn.is-stop{border-color:rgba(130,192,255,.68);color:#d7eeff;background:linear-gradient(180deg,rgba(90,150,214,.32),rgba(58,104,162,.24))}
    .sa-track{position:relative;height:14px;margin:2px 0 8px}
    .sa-line{position:absolute;left:10%;right:10%;top:50%;height:2px;transform:translateY(-50%);border-radius:999px;background:linear-gradient(90deg,#f0b35e 0%,#c79464 25%,#8e9fb2 50%,#5a96d6 75%,#9bbde8 100%);box-shadow:0 0 12px rgba(240,179,94,.42),0 0 16px rgba(107,158,212,.4)}
    .sa-fill{position:absolute;left:0;top:-1px;height:4px;width:0;border-radius:999px;background:linear-gradient(90deg,rgba(240,179,94,.95),rgba(155,189,232,.98));box-shadow:0 0 14px rgba(130,192,255,.78);transition:width .55s cubic-bezier(.22,1,.36,1)}
    .sa-nodes{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);align-items:center;pointer-events:none}
    .sa-node{justify-self:center;width:9px;height:9px;border-radius:50%;border:1.5px solid rgba(255,255,255,.78);background:var(--sw);box-shadow:0 0 10px var(--sw);opacity:.55;transition:transform .24s ease,opacity .24s ease,box-shadow .24s ease}
    .sa-node.is-passed{opacity:.88}
    .sa-node.is-active{opacity:1;transform:scale(1.42);box-shadow:0 0 0 3px rgba(255,255,255,.18),0 0 14px var(--sw)}
    .sa-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
    .sa-card{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:8px 10px;text-align:left;background:rgba(7,12,22,.62);border:1px solid rgba(182,218,254,.17);border-radius:7px;color:#e8f1fa;cursor:pointer;transition:border-color .18s,background .18s,transform .18s,box-shadow .18s,opacity .18s}
    .sa-card:hover{transform:translateY(-1px);border-color:var(--sw);background:rgba(14,22,38,.82)}
    .sa-card.is-passed{opacity:.76}
    .sa-card.is-active{opacity:1;border-color:var(--sw);background:rgba(14,23,40,.9);box-shadow:0 0 0 1px var(--sw),0 8px 22px rgba(0,0,0,.44),inset 0 0 20px rgba(155,189,232,.1)}
    .sa-ribbon.is-playing .sa-card.is-active{animation:saPulse 1.2s ease-in-out infinite}
    .sa-card-top{display:flex;align-items:center;gap:6px;width:100%;font:700 10.5px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;color:var(--sw)}
    .sa-dot{width:8px;height:8px;border-radius:50%;flex:0 0 auto;background:var(--sw);box-shadow:0 0 8px var(--sw)}
    .sa-label{font:400 13.5px/1.2 Georgia,serif;color:#fff7e8}
    .sa-tone{font:400 10.5px/1.35 system-ui,-apple-system,sans-serif;color:#b4c7dc}
    @keyframes saPulse{0%,100%{box-shadow:0 0 0 1px var(--sw),0 8px 22px rgba(0,0,0,.44)}50%{box-shadow:0 0 0 2px var(--sw),0 0 20px rgba(130,192,255,.35)}}
    @media (max-width:760px){.sa-cards{grid-template-columns:repeat(5,minmax(148px,1fr));overflow-x:auto;padding-bottom:2px}}
  `;
  document.head.appendChild(style);
}

/**
 * Interactive 2-Hour Permanent Pruning Arc (90% -> 72% -> 54% -> 36% -> 18% Max Warmth)
 * Audition Strip inside ?visualstudio=1. Renders as a non-blocking transparent glass
 * ribbon so the Director watches the live 3D WebGL stage cool in real time.
 */
export class ShiftWarmthArcModal {
  private readonly el: HTMLElement;
  private readonly liveEl: HTMLElement;
  private readonly fillEl: HTMLElement;
  private readonly playBtn: HTMLButtonElement;
  private readonly packSelect: HTMLSelectElement;
  private readonly nodeEls: HTMLElement[];
  private readonly cardEls: HTMLButtonElement[];
  private open = false;
  private playing = false;
  private activeIndex = 0;
  private timers: number[] = [];

  private readonly onKeyBound = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && this.open) this.hide();
  };

  constructor(private readonly cb: ShiftWarmthArcCallbacks) {
    ensureStyles();
    this.el = document.createElement('aside');
    this.el.className = 'sa-ribbon';
    this.el.hidden = true;
    this.el.setAttribute('role', 'region');
    this.el.setAttribute('aria-label', '2-Hour Permanent Pruning Arc');
    this.el.innerHTML = this.buildMarkup();
    document.body.appendChild(this.el);

    this.liveEl = this.el.querySelector<HTMLElement>('[data-sa-live]')!;
    this.fillEl = this.el.querySelector<HTMLElement>('[data-sa-fill]')!;
    this.playBtn = this.el.querySelector<HTMLButtonElement>('[data-sa-play]')!;
    this.packSelect = this.el.querySelector<HTMLSelectElement>('[data-sa-pack]')!;
    this.nodeEls = Array.from(this.el.querySelectorAll<HTMLElement>('[data-sa-node]'));
    this.cardEls = Array.from(this.el.querySelectorAll<HTMLButtonElement>('[data-sa-idx]'));

    this.bindEvents();
    window.addEventListener('keydown', this.onKeyBound);
  }

  isOpen(): boolean { return this.open; }
  isPlaying(): boolean { return this.playing; }

  show(): void {
    this.open = true;
    this.el.hidden = false;
    if (!this.playing) {
      const current = this.cb.getWarmthPct();
      this.activeIndex = nearestMilestoneIndex(current);
      this.syncUi(current);
    } else {
      this.syncUi();
    }
    this.cb.onVisibilityChange?.(true);
  }

  hide(): void {
    this.stopPlayback();
    this.open = false;
    this.el.hidden = true;
    this.cb.onVisibilityChange?.(false);
  }

  toggle(): void {
    if (this.open) this.hide(); else this.show();
  }

  stopPlayback(): void {
    for (const id of this.timers) window.clearTimeout(id);
    this.timers = [];
    if (!this.playing) return;
    this.playing = false;
    this.syncUi();
  }

  dispose(): void {
    this.stopPlayback();
    this.open = false;
    window.removeEventListener('keydown', this.onKeyBound);
    this.el.remove();
  }

  private buildMarkup(): string {
    const packs = VISUAL_THEME_PACKS.map(
      (p) => `<option value="${esc(p.id)}">${esc(p.badge)} · ${esc(p.name)}</option>`,
    ).join('');
    const nodes = SHIFT_ARC_MILESTONES.map(
      (m, i) => `<span class="sa-node" data-sa-node="${i}" style="--sw:${m.swatch}"></span>`,
    ).join('');
    const cards = SHIFT_ARC_MILESTONES.map(
      (m, i) => `<button type="button" class="sa-card" data-sa-idx="${i}" style="--sw:${m.swatch}">
        <span class="sa-card-top"><span class="sa-dot"></span>${esc(m.shift)} · ${m.warmthPct}%</span>
        <strong class="sa-label">${esc(m.label)}</strong>
        <span class="sa-tone">${esc(m.tone)}</span>
      </button>`,
    ).join('');
    return `
      <header class="sa-head">
        <div class="sa-title-wrap">
          <span class="sa-title">⧖ 2-HOUR PERMANENT PRUNING ARC (90% → 72% → 54% → 36% → 18% MAX WARMTH)</span>
          <span class="sa-live" data-sa-live>MAX 90%</span>
        </div>
        <div class="sa-controls">
          <select class="sa-select" data-sa-pack aria-label="Theme variant pack">
            <option value="">Keep Current Scene</option>${packs}
          </select>
          <button type="button" class="sa-btn is-play" data-sa-play>▶ Play 12s Cooling Arc</button>
          <button type="button" class="sa-btn" data-sa-close>✕ Close (Esc)</button>
        </div>
      </header>
      <div class="sa-track" aria-hidden="true">
        <div class="sa-line"><div class="sa-fill" data-sa-fill></div></div>
        <div class="sa-nodes">${nodes}</div>
      </div>
      <div class="sa-cards">${cards}</div>`;
  }

  private bindEvents(): void {
    this.el.querySelector<HTMLButtonElement>('[data-sa-close]')!.onclick = () => this.hide();
    this.playBtn.onclick = () => {
      if (this.playing) this.stopPlayback(); else this.startPlayback();
    };
    this.packSelect.onchange = () => {
      const val = this.packSelect.value;
      if (!val) return;
      this.cb.onApplyPack?.(val as VisualThemePackId);
      if (this.playing) {
        this.applyMilestone(this.activeIndex, PLAY_START_ANIMATE_MS, false);
      } else {
        const current = this.cb.getWarmthPct();
        this.activeIndex = nearestMilestoneIndex(current);
        this.syncUi(current);
      }
    };
    this.cardEls.forEach((btn, idx) => { btn.onclick = () => this.selectMilestone(idx); });
  }

  private selectMilestone(index: number): void {
    this.stopPlayback();
    const m = SHIFT_ARC_MILESTONES[index];
    if (!m) return;
    this.applyMilestone(index, CLICK_ANIMATE_MS, m.warmthPct < this.cb.getWarmthPct());
  }

  private startPlayback(): void {
    this.stopPlayback();
    this.playing = true;
    this.applyMilestone(0, PLAY_START_ANIMATE_MS, false);
    for (let i = 1; i < SHIFT_ARC_MILESTONES.length; i += 1) {
      this.timers.push(window.setTimeout(() => {
        if (this.playing) this.applyMilestone(i, PLAY_STEP_ANIMATE_MS, true);
      }, i * STEP_INTERVAL_MS));
    }
    this.timers.push(window.setTimeout(() => this.stopPlayback(), SHIFT_ARC_MILESTONES.length * STEP_INTERVAL_MS));
  }

  private applyMilestone(index: number, animateMs: number, triggerPulse: boolean): void {
    const m = SHIFT_ARC_MILESTONES[index];
    if (!m) return;
    this.activeIndex = index;
    this.cb.onSetWarmthPct(m.warmthPct, animateMs);
    this.cb.onSetMirrorPruned?.(m.warmthPct <= MIRROR_PRUNE_THRESHOLD);
    if (triggerPulse) this.cb.onTriggerColdPulse?.();
    this.syncUi(m.warmthPct);
  }

  private syncUi(displayWarmth?: number): void {
    const active = SHIFT_ARC_MILESTONES[this.activeIndex] ?? SHIFT_ARC_MILESTONES[0];
    const shownPct = Math.round(displayWarmth ?? active.warmthPct);
    this.fillEl.style.width = `${(this.activeIndex / (SHIFT_ARC_MILESTONES.length - 1)) * 100}%`;
    this.el.classList.toggle('is-playing', this.playing);
    this.liveEl.textContent = this.playing ? `COOLING · ${shownPct}%` : `MAX ${shownPct}%`;
    this.liveEl.classList.toggle('is-cold', shownPct <= MIRROR_PRUNE_THRESHOLD);
    this.playBtn.textContent = this.playing ? '❚❚ Stop' : '▶ Play 12s Cooling Arc';
    this.playBtn.classList.toggle('is-stop', this.playing);
    this.playBtn.classList.toggle('is-play', !this.playing);
    this.cardEls.forEach((card, i) => {
      card.classList.toggle('is-active', i === this.activeIndex);
      card.classList.toggle('is-passed', i < this.activeIndex);
      card.setAttribute('aria-pressed', String(i === this.activeIndex));
    });
    this.nodeEls.forEach((node, i) => {
      node.classList.toggle('is-active', i === this.activeIndex);
      node.classList.toggle('is-passed', i < this.activeIndex);
    });
  }
}
