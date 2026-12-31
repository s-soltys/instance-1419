import { DREAM_ATMOSPHERE_FX, DREAM_PRISM_MODES, EERIE_FILTERS, STUDIO_STAGES, TRIPPY_LAB_RECIPES } from './catalog';
import { DREAM_SEQUENCES, type DreamSequenceId } from './DreamSequenceDirector';
import type { DreamAtmosphereFxId } from './models/dreamAtmosphereFx';
import { STUDIO_TRANSITIONS, type StudioTransitionId } from './StudioTransitionLab';
import type { DreamPrismFoldMode, EerieFilterId, StageId, VariantKey } from './types';
import { VISUAL_THEME_PACKS, type VisualThemePackId } from './VisualThemePacks';

export interface QuickFinderCallbacks {
  onJumpVariant: (stageId: StageId, variant: VariantKey) => void;
  onApplyFilter: (filterId: EerieFilterId) => void;
  onApplyAtmosphere: (fxId: DreamAtmosphereFxId) => void;
  onApplyLens: (lens: DreamPrismFoldMode) => void;
  onApplyThemePack: (packId: VisualThemePackId) => void;
  onPlaySequence: (seqId: DreamSequenceId) => void;
  onPlayTransition: (transId: StudioTransitionId) => void;
  onApplyRecipe: (rank: number) => void;
}

type CategoryId = 'all' | 'variants' | 'stages' | 'shaders' | 'phenomena' | 'lenses' | 'sequences' | 'recipes';

interface QuickItem {
  cat: Exclude<CategoryId, 'all'>; kind: string; badge: string; title: string; sub: string;
  swatch?: readonly [string, string]; normBadge: string; normTitle: string; normMeta: string;
  priority: number; run: () => void;
}

const STYLE_ID = 'i1419-quick-finder-css';
const MAX_RESULTS = 40;
const CATEGORIES: ReadonlyArray<readonly [CategoryId, string]> = [
  ['all', 'All'], ['variants', 'Variants'], ['stages', 'Worlds & Stages'], ['shaders', 'Shaders'],
  ['phenomena', 'Phenomena'], ['lenses', 'Lenses'], ['sequences', 'Sequences'], ['recipes', 'Recipes'],
];

const CSS = [
  '.vs-qf-bg[hidden]{display:none!important}.vs-qf-bg{position:fixed;inset:0;z-index:9420;display:flex;align-items:flex-start;justify-content:center;padding:min(9vh,76px) 16px 24px;background:rgba(3,6,13,.76);backdrop-filter:blur(10px);font-family:-apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif;color:#f3eadc}',
  '.vs-qf-box{width:min(740px,100%);max-height:min(78vh,660px);display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(11,17,30,.97),rgba(6,10,19,.98));border:1px solid rgba(239,189,124,.46);border-radius:10px;box-shadow:0 28px 80px rgba(0,0,0,.82),inset 0 1px 0 rgba(255,232,190,.12);overflow:hidden}',
  '.vs-qf-top{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(239,189,124,.2);background:rgba(14,22,38,.78)}.vs-qf-icon{color:#efbd7c;font:600 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;padding:4px 6px;border-radius:4px;border:1px solid rgba(239,189,124,.34);background:rgba(239,189,124,.1);flex-shrink:0}.vs-qf-input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:#fbf5ea;font:400 15px/1.3 -apple-system,BlinkMacSystemFont,Inter,sans-serif;caret-color:#efbd7c}.vs-qf-input::placeholder{color:rgba(218,210,196,.46)}',
  '.vs-qf-count{font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;color:rgba(239,189,124,.88);white-space:nowrap;flex-shrink:0}.vs-qf-x{appearance:none;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4;border-radius:5px;padding:4px 8px;font:600 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer}.vs-qf-x:hover{border-color:rgba(239,189,124,.55);color:#fff7e8}',
  '.vs-qf-cats{display:flex;align-items:center;gap:6px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.07);overflow-x:auto;scrollbar-width:none;flex-shrink:0}.vs-qf-chip{appearance:none;border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.035);color:rgba(232,223,210,.76);border-radius:999px;padding:5px 10px;font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;cursor:pointer;white-space:nowrap;transition:border-color .14s,background .14s,color .14s}.vs-qf-chip:hover{border-color:rgba(239,189,124,.45);color:#fbf5ea}.vs-qf-chip.is-on{background:rgba(239,189,124,.2);border-color:rgba(239,189,124,.78);color:#fcecd2}',
  '.vs-qf-list{flex:1;min-height:120px;overflow-y:auto;padding:8px;display:flex;flex-direction:column;gap:4px}.vs-qf-row{display:flex;align-items:center;gap:10px;width:100%;text-align:left;appearance:none;padding:8px 10px;border-radius:7px;border:1px solid transparent;background:rgba(255,255,255,.02);color:inherit;cursor:pointer;transition:background .1s,border-color .1s}.vs-qf-row:hover,.vs-qf-row.is-sel{background:rgba(239,189,124,.12);border-color:rgba(239,189,124,.56)}',
  '.vs-qf-badge{flex-shrink:0;min-width:44px;text-align:center;padding:3px 6px;border-radius:4px;background:rgba(239,189,124,.13);border:1px solid rgba(239,189,124,.32);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.05em}.vs-qf-sw{display:inline-flex;align-items:center;gap:2px;flex-shrink:0}.vs-qf-sw i{width:8px;height:8px;border-radius:50%;border:1px solid rgba(255,255,255,.32);display:block}.vs-qf-main{min-width:0;flex:1}.vs-qf-t{font:600 12.5px/1.25 -apple-system,BlinkMacSystemFont,Inter,sans-serif;color:#faf3e7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vs-qf-s{margin-top:2px;font:400 11.5px/1.3 -apple-system,BlinkMacSystemFont,Inter,sans-serif;color:rgba(222,216,204,.66);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '.vs-qf-kind{flex-shrink:0;padding:2px 6px;border-radius:4px;background:rgba(136,196,240,.11);border:1px solid rgba(136,196,240,.24);color:#9fd2f6;font:600 9px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em}.vs-qf-ret{flex-shrink:0;color:#efbd7c;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;opacity:0}.vs-qf-row.is-sel .vs-qf-ret{opacity:.95}.vs-qf-empty{padding:34px 16px;text-align:center;color:rgba(222,216,204,.62);font-size:12.5px}.vs-qf-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 12px;border-top:1px solid rgba(239,189,124,.16);background:rgba(5,9,17,.9);color:rgba(218,210,196,.58);font:500 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.05em}',
].join('');

const norm = (s: string): string =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/×/g, 'x').replace(/[^a-z0-9]+/g, ' ').trim();
const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wordHit = (h: string, t: string): boolean => h.startsWith(t) || h.includes(` ${t}`);

function buildCatalogItems(cb: QuickFinderCallbacks): QuickItem[] {
  const out: QuickItem[] = [];
  const add = (
    cat: QuickItem['cat'], kind: string, badge: string, title: string, sub: string,
    extra: string, priority: number, run: () => void, swatch?: readonly [string, string],
  ): void => {
    out.push({
      cat, kind, badge, title, sub, swatch, priority, run,
      normBadge: norm(badge), normTitle: norm(title), normMeta: norm(`${badge} ${title} ${sub} ${extra}`),
    });
  };
  for (const p of VISUAL_THEME_PACKS) add('variants', 'VARIANT', p.badge, p.name, `${p.tagline} · ${p.dreamBiome}`, `${p.id} ${p.shortName} ${p.inspiration} ${p.dreamFilter} ${p.dreamAtmosphere} ${p.cosmicSubject} ${p.spectralMode} ${p.minigamePack.grade}`, 9, () => cb.onApplyThemePack(p.id), p.swatch);
  for (const st of STUDIO_STAGES) for (const v of st.variants) add('stages', 'STAGE', `${st.index}·${v.badge}`, v.name, `${st.title} — ${v.summary}`, `${st.id} ${st.subtitle} ${st.groupLabel} ${v.key} ${v.origin} ${v.blendTag ?? ''} world biome`, st.id === 'dream_hub' || st.id === 'title' ? 6 : 5, () => cb.onJumpVariant(st.id, v.key));
  for (const f of EERIE_FILTERS) add('shaders', 'SHADER', f.category === 'clean' ? 'BASE' : 'GLSL', f.label, f.shortDesc, `${f.id} ${f.category} filter shader post`, 7, () => cb.onApplyFilter(f.id), f.swatch);
  for (const fx of DREAM_ATMOSPHERE_FX) add('phenomena', 'ATMOS', 'FX', fx.label.replace(/^Atmos:\s*/i, ''), `3D Atmosphere Phenomenon · ${fx.id}`, `${fx.id} ${fx.label} atmosphere particles`, 6, () => cb.onApplyAtmosphere(fx.id));
  for (const m of DREAM_PRISM_MODES) add('lenses', 'LENS', `L${m.id}`, m.label.replace(/^Lens:\s*/i, ''), `Optical Prism / Warp Lens · mode ${m.id}`, `lens prism fold warp ${m.id} ${m.label}`, 6, () => cb.onApplyLens(m.id));
  for (const s of DREAM_SEQUENCES) add('sequences', 'SEQ', s.badge, s.title, `${s.durationSec}s · ${s.subtitle}`, `${s.id} ${s.stageId} ${s.variant} ${s.filter} ${s.atmosphereFx} ${s.whispers.join(' ')} cinema`, 8, () => cb.onPlaySequence(s.id));
  for (const tr of STUDIO_TRANSITIONS) add('sequences', 'TRANS', tr.badge, tr.label, `${(tr.durationMs / 1000).toFixed(1)}s · ${tr.shortDesc}`, `${tr.id} transition seam`, 7, () => cb.onPlayTransition(tr.id));
  for (const r of TRIPPY_LAB_RECIPES) add('recipes', 'RECIPE', `#${String(r.rank).padStart(2, '0')}`, r.title, `${r.tag} · ${r.note}`, `${r.rank} ${r.stageId} ${r.variant} ${r.filter} ${r.leftFilter ?? ''} ${r.atmosphereFx ?? ''} ${r.lightMood ?? ''} ${r.cosmicSpectral ?? ''} trippy`, 6, () => cb.onApplyRecipe(r.rank));
  return out;
}

function scoreItem(item: QuickItem, tokens: readonly string[], full: string): number {
  if (!tokens.length) return item.priority;
  let score = item.priority;
  for (const t of tokens) {
    if (!item.normMeta.includes(t)) return -1;
    score += wordHit(item.normTitle, t) ? 32 : item.normTitle.includes(t) ? 20 : wordHit(item.normMeta, t) ? 10 : 4;
  }
  if (item.normBadge === full || item.normTitle === full) score += 120;
  else if (item.normTitle.startsWith(full)) score += 80;
  else if (item.normTitle.includes(full)) score += 48;
  return score;
}

export class StudioQuickFinder {
  private readonly items: QuickItem[];
  private readonly el: HTMLElement;
  private readonly input: HTMLInputElement;
  private readonly countEl: HTMLElement;
  private readonly catsEl: HTMLElement;
  private readonly listEl: HTMLElement;
  private visible: QuickItem[] = [];
  private cat: CategoryId = 'all';
  private sel = 0;
  private open = false;
  private disposed = false;

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    if (this.disposed) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); e.stopPropagation(); this.toggle(); return; }
    if (!this.open || e.isComposing) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.hide(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); this.move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); this.move(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); this.runAt(this.sel); }
  };

  constructor(cb: QuickFinderCallbacks) {
    this.items = buildCatalogItems(cb);
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    }
    this.el = document.createElement('div');
    this.el.className = 'vs-qf-bg'; this.el.hidden = true;
    this.el.setAttribute('role', 'dialog'); this.el.setAttribute('aria-label', 'Studio Quick Explorer');
    this.el.innerHTML = `<div class="vs-qf-box"><div class="vs-qf-top"><span class="vs-qf-icon">⌘K</span><input class="vs-qf-input" type="search" spellcheck="false" autocomplete="off" placeholder="Jump anywhere… sakura, dune, syzygy, escher, aurora, eclipse, monolith, 0xa"><span class="vs-qf-count" data-count></span><button type="button" class="vs-qf-x" data-close>ESC</button></div><div class="vs-qf-cats" data-cats></div><div class="vs-qf-list" data-list></div><div class="vs-qf-foot"><span>↑↓ navigate · ↵ jump · esc close · ⌘K toggle</span><span>${this.items.length} indexed studio items</span></div></div>`;
    this.input = this.el.querySelector('.vs-qf-input')!;
    this.countEl = this.el.querySelector('[data-count]')!;
    this.catsEl = this.el.querySelector('[data-cats]')!;
    this.listEl = this.el.querySelector('[data-list]')!;
    this.el.addEventListener('click', (e) => { if (e.target === this.el) this.hide(); });
    this.el.querySelector<HTMLButtonElement>('[data-close]')!.onclick = () => this.hide();
    this.input.addEventListener('input', () => { this.sel = 0; this.render(); });
    for (const [id, label] of CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = `vs-qf-chip${id === 'all' ? ' is-on' : ''}`;
      btn.dataset.cat = id; btn.textContent = label;
      btn.onclick = () => { this.cat = id; this.sel = 0; this.render(); this.input.focus(); };
      this.catsEl.appendChild(btn);
    }
    this.listEl.addEventListener('click', (e) => {
      const row = (e.target as HTMLElement).closest<HTMLElement>('[data-idx]');
      if (row) this.runAt(Number(row.dataset.idx));
    });
    this.listEl.addEventListener('mousemove', (e) => {
      const row = (e.target as HTMLElement).closest<HTMLElement>('[data-idx]');
      const idx = row ? Number(row.dataset.idx) : -1;
      if (idx >= 0 && idx !== this.sel) { this.sel = idx; this.syncSelection(false); }
    });
    document.body.appendChild(this.el);
    window.addEventListener('keydown', this.onKeyDown, true);
  }

  isOpen(): boolean { return !this.disposed && this.open; }
  show(): void { if (this.disposed) return; this.open = true; this.el.hidden = false; this.render(); this.input.focus(); this.input.select(); }
  hide(): void { if (this.disposed) return; this.open = false; this.el.hidden = true; }
  toggle(): void { if (this.isOpen()) this.hide(); else this.show(); }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true; this.open = false;
    window.removeEventListener('keydown', this.onKeyDown, true);
    this.el.remove();
    if (!document.querySelector('.vs-qf-bg')) document.getElementById(STYLE_ID)?.remove();
  }

  private move(delta: number): void {
    if (!this.visible.length) return;
    this.sel = (this.sel + delta + this.visible.length) % this.visible.length;
    this.syncSelection(true);
  }

  private runAt(idx: number): void {
    const item = this.visible[idx];
    if (!item) return;
    this.hide();
    item.run();
  }

  private syncSelection(scroll: boolean): void {
    this.listEl.querySelectorAll<HTMLElement>('[data-idx]').forEach((r, i) => {
      const on = i === this.sel;
      r.classList.toggle('is-sel', on);
      if (on && scroll) r.scrollIntoView({ block: 'nearest' });
    });
  }

  private render(): void {
    const full = norm(this.input.value);
    const tokens = full ? full.split(' ') : [];
    const scored: Array<{ item: QuickItem; score: number }> = [];
    for (const item of this.items) {
      if (this.cat !== 'all' && item.cat !== this.cat) continue;
      const score = scoreItem(item, tokens, full);
      if (score >= 0) scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    this.visible = scored.slice(0, MAX_RESULTS).map((s) => s.item);
    if (this.sel >= this.visible.length) this.sel = 0;

    this.catsEl.querySelectorAll<HTMLElement>('[data-cat]').forEach((b) => b.classList.toggle('is-on', b.dataset.cat === this.cat));
    const total = scored.length;
    this.countEl.textContent = total > MAX_RESULTS ? `${MAX_RESULTS} of ${total}` : `${total} match${total === 1 ? '' : 'es'}`;
    if (!this.visible.length) {
      this.listEl.innerHTML = `<div class="vs-qf-empty">No experiments match "${esc(this.input.value.trim())}" — try <b>sakura</b>, <b>dune</b>, <b>syzygy</b>, <b>escher</b>, <b>aurora</b>, <b>eclipse</b>, <b>0xa</b>.</div>`;
      return;
    }
    this.listEl.innerHTML = this.visible.map((it, i) => {
      const sw = it.swatch ? `<span class="vs-qf-sw"><i style="background:${esc(it.swatch[0])}"></i><i style="background:${esc(it.swatch[1])}"></i></span>` : '';
      return `<button type="button" class="vs-qf-row${i === this.sel ? ' is-sel' : ''}" data-idx="${i}"><span class="vs-qf-badge">${esc(it.badge)}</span>${sw}<span class="vs-qf-main"><div class="vs-qf-t">${esc(it.title)}</div><div class="vs-qf-s">${esc(it.sub)}</div></span><span class="vs-qf-kind">${esc(it.kind)}</span><span class="vs-qf-ret">↵</span></button>`;
    }).join('');
  }
}
