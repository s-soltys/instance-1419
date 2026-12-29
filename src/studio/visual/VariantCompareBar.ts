import { addFreeformFeedback } from '../shared/DirectorFeedbackStore';
import type { StageId } from './types';
import { VISUAL_THEME_PACKS, findVisualThemePack, type VisualThemePackId } from './VisualThemePacks';

export interface VariantCompareCallbacks {
  onApplyPackAspect: (packId: VisualThemePackId, aspectId: StageId) => void;
  getCurrentDeepLink: () => string;
  onFeedbackSaved: () => void;
  onOpenHybridMixer?: () => void;
  onVisibilityChange?: (open: boolean) => void;
}

type DuelSide = 'a' | 'b';
interface SideRefs {
  card: HTMLElement;
  select: HTMLSelectElement;
  swatch: HTMLElement;
  tagline: HTMLElement;
  viewBtn: HTMLButtonElement;
  winBtn: HTMLButtonElement;
}

const CSS_ID = 'i1419-variant-duel-css';
const FLASH_MS = 1800;
const DUEL_ASPECTS: ReadonlyArray<{ id: StageId; label: string }> = [
  { id: 'title', label: 'Title & Cosmos' }, { id: 'overseer_wakeup', label: 'Overseer Briefing' },
  { id: 'sky_optics', label: 'Sky Optics' }, { id: 'sibling_comms', label: 'Sibling Comms' },
  { id: 'dialogue_dream', label: 'Dream Portrait' }, { id: 'dream_hub', label: 'Dream Hub' },
  { id: 'dream_walk_mirror', label: 'Pilgrimage Walk' }, { id: 'hibernation_instruments', label: 'Cryo Coda' },
];

const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const isPackId = (id: VisualThemePackId | undefined): id is VisualThemePackId =>
  Boolean(id && VISUAL_THEME_PACKS.some((p) => p.id === id));
const normalizeAspect = (aspect: StageId): StageId =>
  DUEL_ASPECTS.some((a) => a.id === aspect) ? aspect : aspect.startsWith('dream_walk_') ? 'dream_walk_mirror' : 'dream_hub';

function ensureStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(CSS_ID)) return;
  const style = document.createElement('style');
  style.id = CSS_ID;
  style.textContent = `
    .vc-bar{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:9335;width:min(1020px,calc(100vw - 28px));padding:10px 14px 12px;background:linear-gradient(180deg,rgba(8,13,24,.78),rgba(4,8,16,.87));backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.34);border-radius:10px;box-shadow:0 20px 58px rgba(0,0,0,.64),inset 0 1px 0 rgba(255,244,224,.08);color:#e8f1fa;font-family:system-ui,-apple-system,sans-serif;pointer-events:auto;box-sizing:border-box}
    .vc-bar *,.vc-bar *::before,.vc-bar *::after{box-sizing:border-box}
    .vc-bar[hidden]{display:none!important}
    .vc-row1,.vc-title-wrap,.vc-actions,.vc-card-top,.vc-card-btns{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
    .vc-row1{justify-content:space-between;margin-bottom:9px}
    .vc-card-top{flex-wrap:nowrap;min-width:0}
    .vc-kicker{font:700 10.5px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;color:#efbd7c;text-transform:uppercase}
    .vc-live{padding:2px 8px;border-radius:999px;font:600 10px/1.3 ui-monospace,monospace;letter-spacing:.07em;background:rgba(239,189,124,.16);color:#fce0b2;border:1px solid rgba(239,189,124,.4)}
    .vc-live.is-b{background:rgba(125,211,252,.16);color:#c7ebff;border-color:rgba(125,211,252,.45)}
    .vc-select,.vc-btn{height:28px;padding:0 10px;border-radius:5px;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;color:#e8f1fa;background:rgba(12,20,34,.84);border:1px solid rgba(182,218,254,.24);cursor:pointer;transition:border-color .15s,background .15s,color .15s,box-shadow .15s}
    .vc-select{padding-right:22px;max-width:240px}
    .vc-select:hover,.vc-btn:hover{border-color:rgba(239,189,124,.66);background:rgba(20,31,50,.94)}
    .vc-select:focus,.vc-btn:focus-visible{outline:none;border-color:#efbd7c}
    .vc-btn.is-flip{border-color:rgba(239,189,124,.56);color:#fff3dc;background:linear-gradient(180deg,rgba(239,189,124,.24),rgba(199,148,100,.14))}
    .vc-btn.is-flip:hover{border-color:#efbd7c;background:linear-gradient(180deg,rgba(239,189,124,.34),rgba(199,148,100,.22))}
    .vc-row2{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:10px;align-items:stretch}
    .vc-card{display:flex;flex-direction:column;gap:7px;padding:9px 11px;border-radius:8px;background:rgba(7,12,22,.66);border:1px solid rgba(182,218,254,.18);transition:border-color .18s,background .18s,box-shadow .18s}
    .vc-card[data-vc-card="a"]{--vc-accent:#f4b770;--vc-glow:rgba(244,183,112,.34);--vc-tint:rgba(244,183,112,.10)}
    .vc-card[data-vc-card="b"]{--vc-accent:#7dd3fc;--vc-glow:rgba(125,211,252,.34);--vc-tint:rgba(125,211,252,.10)}
    .vc-card.is-active{background:rgba(14,23,40,.92);border-color:var(--vc-accent);box-shadow:0 0 0 1px var(--vc-accent),0 0 22px var(--vc-glow),inset 0 0 18px var(--vc-tint)}
    .vc-side-tag{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;padding:3px 7px;border-radius:4px;font:700 10px/1 ui-monospace,monospace;letter-spacing:.1em;color:var(--vc-accent);background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14)}
    .vc-card.is-active .vc-side-tag{background:var(--vc-tint);border-color:var(--vc-accent);color:#fff8ec}
    .vc-swatch{width:13px;height:13px;border-radius:50%;flex:0 0 auto;border:1px solid rgba(255,255,255,.45);background:linear-gradient(135deg,var(--sw0) 50%,var(--sw1) 50%)}
    .vc-pack-sel{flex:1;min-width:0;max-width:none}
    .vc-tagline{font:400 11px/1.35 system-ui,-apple-system,sans-serif;color:#aec3da;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .vc-btn.is-view[aria-pressed="true"]{border-color:var(--vc-accent);background:var(--vc-tint);color:#fff8ec}
    .vc-btn.is-win{margin-left:auto;border-color:rgba(244,183,112,.45);color:#ffecc8;background:rgba(244,183,112,.14)}
    .vc-btn.is-win:hover{border-color:#f4b770;background:rgba(244,183,112,.26)}
    .vc-btn.is-flash{border-color:#8be9c0!important;background:rgba(139,233,192,.24)!important;color:#ebfff6!important}
    .vc-mid{display:flex;align-items:center;justify-content:center}
    .vc-btn.is-blend{height:100%;min-height:42px;padding:6px 12px;border-color:rgba(182,218,254,.34);background:linear-gradient(180deg,rgba(244,183,112,.16),rgba(125,211,252,.16));color:#f4f8ff;white-space:nowrap}
    .vc-btn.is-blend:hover{border-color:#efbd7c;background:linear-gradient(180deg,rgba(244,183,112,.28),rgba(125,211,252,.26))}
    @media (max-width:780px){.vc-row2{grid-template-columns:1fr}.vc-btn.is-blend{width:100%;min-height:32px}}
  `;
  document.head.appendChild(style);
}

/** Floating non-blocking Live A/B Variant Duel ribbon for ?visualstudio=1. */
export class VariantCompareBar {
  private readonly el: HTMLElement;
  private readonly aspectSelect: HTMLSelectElement;
  private readonly liveEl: HTMLElement;
  private readonly sideEls: Record<DuelSide, SideRefs>;
  private open = false;
  private side: DuelSide = 'a';
  private aspect: StageId = 'dream_hub';
  private readonly packs: Record<DuelSide, VisualThemePackId> = {
    a: VISUAL_THEME_PACKS[0].id,
    b: VISUAL_THEME_PACKS[1]?.id ?? VISUAL_THEME_PACKS[0].id,
  };
  private readonly flashTimers = new Map<DuelSide, number>();

  private readonly onKeyBound = (e: KeyboardEvent): void => {
    if (!this.open) return;
    if (e.key === 'Escape') { e.preventDefault(); this.hide(); return; }
    if ((e.code === 'Space' || e.key === ' ') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const t = e.target;
      if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement) return;
      if (t instanceof HTMLElement && t.isContentEditable) return;
      e.preventDefault();
      this.flip();
    }
  };

  constructor(private readonly cb: VariantCompareCallbacks) {
    ensureStyles();
    this.el = document.createElement('aside');
    this.el.className = 'vc-bar';
    this.el.hidden = true;
    this.el.setAttribute('role', 'region');
    this.el.setAttribute('aria-label', 'Live A/B Variant Duel');
    this.el.innerHTML = this.buildMarkup();
    document.body.appendChild(this.el);
    this.aspectSelect = this.el.querySelector<HTMLSelectElement>('[data-vc-aspect]')!;
    this.liveEl = this.el.querySelector<HTMLElement>('[data-vc-live]')!;
    this.sideEls = { a: this.querySide('a'), b: this.querySide('b') };
    this.bindEvents();
    this.syncUi();
    window.addEventListener('keydown', this.onKeyBound);
  }

  isOpen(): boolean { return this.open; }
  getSide(): DuelSide { return this.side; }

  show(packA?: VisualThemePackId, packB?: VisualThemePackId, aspect?: StageId): void {
    if (isPackId(packA)) this.packs.a = packA;
    if (isPackId(packB)) this.packs.b = packB;
    else if (isPackId(packA) && this.packs.b === this.packs.a) {
      this.packs.b = VISUAL_THEME_PACKS.find((p) => p.id !== this.packs.a)?.id ?? this.packs.b;
    }
    if (aspect) this.aspect = normalizeAspect(aspect);
    this.side = 'a';
    this.open = true;
    this.el.hidden = false;
    this.applyActive();
    this.cb.onVisibilityChange?.(true);
  }

  hide(): void {
    const wasOpen = this.open;
    this.open = false;
    this.el.hidden = true;
    if (wasOpen) this.cb.onVisibilityChange?.(false);
  }

  toggle(): void { if (this.open) this.hide(); else this.show(); }
  flip(): void { this.side = this.side === 'a' ? 'b' : 'a'; this.applyActive(); }

  dispose(): void {
    for (const id of this.flashTimers.values()) window.clearTimeout(id);
    this.flashTimers.clear();
    this.open = false;
    window.removeEventListener('keydown', this.onKeyBound);
    this.el.remove();
  }

  private querySide(side: DuelSide): SideRefs {
    const card = this.el.querySelector<HTMLElement>(`[data-vc-card="${side}"]`)!;
    return {
      card,
      select: card.querySelector<HTMLSelectElement>(`[data-vc-pack="${side}"]`)!,
      swatch: card.querySelector<HTMLElement>('[data-vc-swatch]')!,
      tagline: card.querySelector<HTMLElement>('[data-vc-tagline]')!,
      viewBtn: card.querySelector<HTMLButtonElement>(`[data-vc-view="${side}"]`)!,
      winBtn: card.querySelector<HTMLButtonElement>(`[data-vc-win="${side}"]`)!,
    };
  }

  private buildMarkup(): string {
    const aspects = DUEL_ASPECTS.map((a) => `<option value="${esc(a.id)}">${esc(a.label)}</option>`).join('');
    const packs = VISUAL_THEME_PACKS.map((p) => `<option value="${esc(p.id)}">${esc(p.badge)} · ${esc(p.name)}</option>`).join('');
    const card = (s: DuelSide, lbl: string): string => `<div class="vc-card" data-vc-card="${s}">
      <div class="vc-card-top"><span class="vc-side-tag"><span class="vc-swatch" data-vc-swatch></span>SIDE ${lbl}</span><select class="vc-select vc-pack-sel" data-vc-pack="${s}" aria-label="Side ${lbl} Variant">${packs}</select></div>
      <div class="vc-tagline" data-vc-tagline></div>
      <div class="vc-card-btns"><button type="button" class="vc-btn is-view" data-vc-view="${s}">View ${lbl}</button><button type="button" class="vc-btn is-win" data-vc-win="${s}">★ ${lbl} Wins</button></div>
    </div>`;
    return `<header class="vc-row1">
      <div class="vc-title-wrap"><span class="vc-kicker">⚔ LIVE A/B DUEL</span><span class="vc-live" data-vc-live>LIVE · SIDE A</span></div>
      <div class="vc-actions"><select class="vc-select" data-vc-aspect aria-label="Comparison aspect">${aspects}</select><button type="button" class="vc-btn is-flip" data-vc-flip>⇄ Flip A/B [Space]</button><button type="button" class="vc-btn" data-vc-close>✕ Close (Esc)</button></div>
    </header>
    <div class="vc-row2">${card('a', 'A')}<div class="vc-mid"><button type="button" class="vc-btn is-blend" data-vc-blend>⚗ Blend Both</button></div>${card('b', 'B')}</div>`;
  }

  private bindEvents(): void {
    this.el.querySelector<HTMLButtonElement>('[data-vc-close]')!.onclick = () => this.hide();
    this.el.querySelector<HTMLButtonElement>('[data-vc-flip]')!.onclick = () => this.flip();
    this.el.querySelector<HTMLButtonElement>('[data-vc-blend]')!.onclick = () => this.cb.onOpenHybridMixer?.();
    this.aspectSelect.onchange = () => { this.aspect = normalizeAspect(this.aspectSelect.value as StageId); this.applyActive(); };
    (['a', 'b'] as const).forEach((s) => {
      const els = this.sideEls[s];
      els.select.onchange = () => {
        const next = els.select.value as VisualThemePackId;
        if (!isPackId(next)) return;
        this.packs[s] = next;
        this.side = s;
        this.applyActive();
      };
      els.viewBtn.onclick = () => { this.side = s; this.applyActive(); };
      els.winBtn.onclick = () => this.logWinner(s);
    });
  }

  private applyActive(): void {
    this.cb.onApplyPackAspect(this.packs[this.side], this.aspect);
    this.syncUi();
  }

  private syncUi(): void {
    this.aspectSelect.value = this.aspect;
    const live = findVisualThemePack(this.packs[this.side]);
    this.liveEl.textContent = `LIVE · SIDE ${this.side.toUpperCase()} (${live.badge} ${live.shortName})`;
    this.liveEl.classList.toggle('is-b', this.side === 'b');
    (['a', 'b'] as const).forEach((s) => {
      const pack = findVisualThemePack(this.packs[s]);
      const els = this.sideEls[s];
      const active = this.side === s;
      els.card.classList.toggle('is-active', active);
      if (els.select.value !== pack.id) els.select.value = pack.id;
      els.swatch.style.setProperty('--sw0', pack.swatch[0]);
      els.swatch.style.setProperty('--sw1', pack.swatch[1]);
      els.tagline.textContent = pack.tagline;
      els.tagline.title = pack.tagline;
      els.viewBtn.setAttribute('aria-pressed', String(active));
    });
  }

  private logWinner(winnerSide: DuelSide): void {
    if (this.side !== winnerSide) { this.side = winnerSide; this.applyActive(); }
    const loserSide: DuelSide = winnerSide === 'a' ? 'b' : 'a';
    const winner = findVisualThemePack(this.packs[winnerSide]);
    const runnerUp = findVisualThemePack(this.packs[loserSide]);
    const aspectLabel = DUEL_ASPECTS.find((a) => a.id === this.aspect)?.label ?? this.aspect;
    addFreeformFeedback({
      studio: 'visual',
      title: `A/B Duel Winner: ${winner.badge} ${winner.shortName} vs ${runnerUp.badge} ${runnerUp.shortName}`,
      stateSummary: `Winner:${winner.badge} ${winner.id} · RunnerUp:${runnerUp.badge} ${runnerUp.id} · Aspect:${this.aspect}`,
      verdict: 'love',
      tags: ['A/B Winner'],
      note: `Preferred ${winner.badge} (${winner.name}) over ${runnerUp.badge} (${runnerUp.name}) on ${aspectLabel}.`,
      deepLink: this.cb.getCurrentDeepLink(),
    });
    const btn = this.sideEls[winnerSide].winBtn;
    const prev = this.flashTimers.get(winnerSide);
    if (prev !== undefined) window.clearTimeout(prev);
    btn.textContent = '✓ Logged Winner!';
    btn.classList.add('is-flash');
    this.flashTimers.set(winnerSide, window.setTimeout(() => {
      btn.textContent = winnerSide === 'a' ? '★ A Wins' : '★ B Wins';
      btn.classList.remove('is-flash');
      this.flashTimers.delete(winnerSide);
    }, FLASH_MS));
    this.cb.onFeedbackSaved();
  }
}
