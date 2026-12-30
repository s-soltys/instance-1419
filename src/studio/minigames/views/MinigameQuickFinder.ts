import { VISUAL_THEME_PACKS, type VisualThemePackId } from '../../visual/VisualThemePacks';
import { MINIGAME_3D_BACKDROPS, type Minigame3DBackdropId } from './mg3dStageBackdrop';
import { GAMEPLAY_MODES, type GameplayModeId } from './MinigameGameplayLab';
import {
  MINIGAME_LAYOUT_SHELLS, MINIGAME_OPTICAL_GRADES, MINIGAME_VIEW_CATALOG,
  type MinigameLayoutShellId, type MinigameOpticalGradeId, type MinigameViewCatalogEntry,
} from './minigameViewCatalog';

export interface MinigameQuickFinderCallbacks {
  onSelectMinigame: (id: string) => void;
  onApplyPack: (packId: VisualThemePackId) => void;
  onSelectGrade: (grade: MinigameOpticalGradeId) => void;
  onSelectShell: (shell: MinigameLayoutShellId) => void;
  onSelectBackdrop: (backdrop: Minigame3DBackdropId) => void;
  onSelectGameplay: (mode: GameplayModeId) => void;
}

type CategoryId = 'all' | 'variants' | 'instruments' | 'lenses' | 'shells' | 'backdrops' | 'gameplay';

interface QuickItem {
  cat: Exclude<CategoryId, 'all'>; kind: string; badge: string; title: string; sub: string;
  swatch?: readonly [string, string]; normBadge: string; normTitle: string; normMeta: string;
  priority: number; run: () => void;
}

const STYLE_ID = 'i1419-mg-quick-finder-css';
const MAX_RESULTS = 40;
const CATEGORIES: ReadonlyArray<readonly [CategoryId, string]> = [
  ['all', 'All'], ['variants', 'Variants'], ['instruments', 'Instruments'], ['lenses', 'Optical Lenses'],
  ['shells', 'Layout Shells'], ['backdrops', '3D Backdrops'], ['gameplay', 'Gameplay'],
];
const GROUP_LABEL: Record<MinigameViewCatalogEntry['group'], string> = { wave_spectrum: 'Wave & Spectrum', gravity_orbits: 'Gravity & Orbits', deep_sky_optics: 'Deep-Sky Optics', horizon_survey: 'Horizon Survey' };

const CSS = [
  '.mg-qf-bg[hidden]{display:none!important}.mg-qf-bg{position:fixed;inset:0;z-index:9425;display:flex;align-items:flex-start;justify-content:center;padding:min(9vh,76px) 16px 24px;background:rgba(3,6,13,.76);backdrop-filter:blur(10px);font-family:-apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif;color:#f3eadc}',
  '.mg-qf-box{width:min(740px,100%);max-height:min(78vh,660px);display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(11,17,30,.97),rgba(6,10,19,.98));border:1px solid rgba(239,189,124,.46);border-radius:10px;box-shadow:0 28px 80px rgba(0,0,0,.82),inset 0 1px 0 rgba(255,232,190,.12);overflow:hidden}',
  '.mg-qf-top{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(239,189,124,.2);background:rgba(14,22,38,.78)}.mg-qf-icon{color:#efbd7c;font:600 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;padding:4px 6px;border-radius:4px;border:1px solid rgba(239,189,124,.34);background:rgba(239,189,124,.1);flex-shrink:0}.mg-qf-input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:#fbf5ea;font:400 15px/1.3 -apple-system,BlinkMacSystemFont,Inter,sans-serif;caret-color:#efbd7c}.mg-qf-input::placeholder{color:rgba(218,210,196,.46)}',
  '.mg-qf-count{font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;color:rgba(239,189,124,.88);white-space:nowrap;flex-shrink:0}.mg-qf-x{appearance:none;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4;border-radius:5px;padding:4px 8px;font:600 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer}.mg-qf-x:hover{border-color:rgba(239,189,124,.55);color:#fff7e8}',
  '.mg-qf-cats{display:flex;align-items:center;gap:6px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.07);overflow-x:auto;scrollbar-width:none;flex-shrink:0}.mg-qf-chip{appearance:none;border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.035);color:rgba(232,223,210,.76);border-radius:999px;padding:5px 10px;font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;cursor:pointer;white-space:nowrap;transition:border-color .14s,background .14s,color .14s}.mg-qf-chip:hover{border-color:rgba(239,189,124,.45);color:#fbf5ea}.mg-qf-chip.is-on{background:rgba(239,189,124,.2);border-color:rgba(239,189,124,.78);color:#fcecd2}',
  '.mg-qf-list{flex:1;min-height:120px;overflow-y:auto;padding:8px;display:flex;flex-direction:column;gap:4px}.mg-qf-row{display:flex;align-items:center;gap:10px;width:100%;text-align:left;appearance:none;padding:8px 10px;border-radius:7px;border:1px solid transparent;background:rgba(255,255,255,.02);color:inherit;cursor:pointer;transition:background .1s,border-color .1s}.mg-qf-row:hover,.mg-qf-row.is-sel{background:rgba(239,189,124,.12);border-color:rgba(239,189,124,.56)}',
  '.mg-qf-badge{flex-shrink:0;min-width:58px;text-align:center;padding:3px 6px;border-radius:4px;background:rgba(239,189,124,.13);border:1px solid rgba(239,189,124,.32);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.05em}.mg-qf-sw{display:inline-flex;align-items:center;gap:2px;flex-shrink:0}.mg-qf-sw i{width:8px;height:8px;border-radius:50%;border:1px solid rgba(255,255,255,.32);display:block}.mg-qf-main{min-width:0;flex:1}.mg-qf-t{font:600 12.5px/1.25 -apple-system,BlinkMacSystemFont,Inter,sans-serif;color:#faf3e7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mg-qf-s{margin-top:2px;font:400 11.5px/1.3 -apple-system,BlinkMacSystemFont,Inter,sans-serif;color:rgba(222,216,204,.66);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '.mg-qf-kind{flex-shrink:0;padding:2px 6px;border-radius:4px;background:rgba(136,196,240,.11);border:1px solid rgba(136,196,240,.24);color:#9fd2f6;font:600 9px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em}.mg-qf-ret{flex-shrink:0;color:#efbd7c;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;opacity:0}.mg-qf-row.is-sel .mg-qf-ret{opacity:.95}.mg-qf-empty{padding:34px 16px;text-align:center;color:rgba(222,216,204,.62);font-size:12.5px}.mg-qf-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 12px;border-top:1px solid rgba(239,189,124,.16);background:rgba(5,9,17,.9);color:rgba(218,210,196,.58);font:500 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.05em}',
].join('');

const norm = (s: string): string =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/×/g, 'x').replace(/[^a-z0-9]+/g, ' ').trim();
const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wordHit = (h: string, t: string): boolean => h.startsWith(t) || h.includes(` ${t}`);

function buildCatalogItems(cb: MinigameQuickFinderCallbacks): QuickItem[] {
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
  for (const p of VISUAL_THEME_PACKS) add('variants', 'VARIANT', p.badge, p.name, p.minigamePack.summary, `${p.id} ${p.shortName} ${p.tagline} ${p.inspiration} ${p.dreamBiome} ${p.dreamFilter} ${p.minigamePack.sampleId} ${p.minigamePack.shell} ${p.minigamePack.grade} ${p.minigamePack.alchemyB ?? ''} ${p.minigamePack.backdrop} ${p.minigamePack.gameplayMode} pack variant`, 9, () => cb.onApplyPack(p.id), p.swatch);
  for (const m of MINIGAME_VIEW_CATALOG) add('instruments', 'INSTR', m.code, m.title, `${GROUP_LABEL[m.group]} · ${m.choices[2].name} / ${m.choices[3].name}`, `${m.id} ${m.group} instrument minigame ${m.choices.map((c) => `${c.name} ${c.summary}`).join(' ')}`, 8, () => cb.onSelectMinigame(m.id));
  MINIGAME_OPTICAL_GRADES.forEach((g, i) => add('lenses', 'LENS', `G${String(i + 1).padStart(2, '0')}`, g.label.replace(/^✦\s*/, ''), g.shortDesc, `${g.id} ${g.label} grade lens shader optical post glsl`, 7, () => cb.onSelectGrade(g.id)));
  for (const s of MINIGAME_LAYOUT_SHELLS) add('shells', 'SHELL', s.badge, s.label, s.shortDesc, `${s.id} shell layout bezel frame hud`, 7, () => cb.onSelectShell(s.id));
  MINIGAME_3D_BACKDROPS.forEach((b, i) => add('backdrops', 'STAGE', `B${String(i + 1).padStart(2, '0')}`, b.label, `3D Ambient Stage Enclosure · ${b.id.replace(/_/g, ' ')}`, `${b.id} ${b.label} backdrop stage enclosure 3d ambient`, 6, () => cb.onSelectBackdrop(b.id)));
  for (const gm of GAMEPLAY_MODES) add('gameplay', 'MODE', gm.badge, gm.label, gm.shortDesc, `${gm.id} ${gm.badge} gameplay mode loop lab playable`, 8, () => cb.onSelectGameplay(gm.id));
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

export class MinigameQuickFinder {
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

  constructor(cb: MinigameQuickFinderCallbacks) {
    this.items = buildCatalogItems(cb);
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    }
    this.el = document.createElement('div');
    this.el.className = 'mg-qf-bg'; this.el.hidden = true;
    this.el.setAttribute('role', 'dialog'); this.el.setAttribute('aria-label', 'Minigame Studio Quick Explorer');
    this.el.innerHTML = `<div class="mg-qf-box"><div class="mg-qf-top"><span class="mg-qf-icon">⌘K</span><input class="mg-qf-input" type="search" spellcheck="false" autocomplete="off" placeholder="Jump anywhere… pulsar, prism, robed, dune, escher, jade, astrolabe, surge, V9, L16"><span class="mg-qf-count" data-count></span><button type="button" class="mg-qf-x" data-close>ESC</button></div><div class="mg-qf-cats" data-cats></div><div class="mg-qf-list" data-list></div><div class="mg-qf-foot"><span>↑↓ navigate · ↵ jump · esc close · ⌘K toggle</span><span>${this.items.length} indexed minigame items</span></div></div>`;
    this.input = this.el.querySelector('.mg-qf-input')!;
    this.countEl = this.el.querySelector('[data-count]')!;
    this.catsEl = this.el.querySelector('[data-cats]')!;
    this.listEl = this.el.querySelector('[data-list]')!;
    this.el.addEventListener('click', (e) => { if (e.target === this.el) this.hide(); });
    this.el.querySelector<HTMLButtonElement>('[data-close]')!.onclick = () => this.hide();
    this.input.addEventListener('input', () => { this.sel = 0; this.render(); });
    for (const [id, label] of CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = `mg-qf-chip${id === 'all' ? ' is-on' : ''}`;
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
    if (!document.querySelector('.mg-qf-bg')) document.getElementById(STYLE_ID)?.remove();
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
      this.listEl.innerHTML = `<div class="mg-qf-empty">No minigame items match "${esc(this.input.value.trim())}" — try <b>pulsar</b>, <b>prism</b>, <b>robed</b>, <b>escher</b>, <b>jade</b>, <b>astrolabe</b>, <b>surge</b>, <b>V9</b>.</div>`;
      return;
    }
    this.listEl.innerHTML = this.visible.map((it, i) => {
      const sw = it.swatch ? `<span class="mg-qf-sw"><i style="background:${esc(it.swatch[0])}"></i><i style="background:${esc(it.swatch[1])}"></i></span>` : '';
      return `<button type="button" class="mg-qf-row${i === this.sel ? ' is-sel' : ''}" data-idx="${i}"><span class="mg-qf-badge">${esc(it.badge)}</span>${sw}<span class="mg-qf-main"><div class="mg-qf-t">${esc(it.title)}</div><div class="mg-qf-s">${esc(it.sub)}</div></span><span class="mg-qf-kind">${esc(it.kind)}</span><span class="mg-qf-ret">↵</span></button>`;
    }).join('');
  }
}
