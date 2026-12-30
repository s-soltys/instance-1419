import './effectsReview.css';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import {
  EFFECT_REVIEW_GROUPS,
  buildEffectsReviewCatalog,
  type EffectGroupId,
  type EffectReviewItem,
} from './effectsCatalog';
import {
  exportEffectsReviewJson,
  exportEffectsReviewMarkdown,
  getReviewStats,
  importEffectsReviewJson,
  loadEffectsReview,
  setEffectReview,
  type EffectVerdict,
  type EffectsReviewStore,
} from './effectsReviewStore';
import { EffectsStageHost } from './EffectsStageHost';
import {
  escapeHtml,
  matchesReviewFilter,
  renderDockHtml,
  renderSidebarHtml,
  renderStageStripControlsHtml,
  type ReviewFilterMode,
} from './effectsReviewView';

export class EffectsReviewApp {
  private readonly items: readonly EffectReviewItem[] = buildEffectsReviewCatalog();
  private store: EffectsReviewStore = loadEffectsReview();
  private filter: ReviewFilterMode = 'all';
  private activeGroupId: EffectGroupId = 'title_cosmos';
  private activeItemId = '';
  private autoNext = true;
  private tagsOpen = false;
  private sidebarHidden = false;
  private warmthPct = 90;
  private filterIntensity = 0.85;
  private splitCompare = false;
  private refBiome: DreamBiomeId = 'twilight_mist';
  private robedFigures = true;
  private autoGlide = true;
  private mgSampleId = 'parallax_depth';
  private copyToast = '';
  private copyTimer: number | null = null;

  private readonly root: HTMLDivElement;
  private readonly sidebarEl: HTMLElement;
  private readonly stageStripEl: HTMLElement;
  private readonly stageMetaEl: HTMLElement;
  private readonly dockEl: HTMLElement;
  private readonly importInput: HTMLInputElement;
  private readonly stageHost: EffectsStageHost;
  private readonly onKeyBound = (e: KeyboardEvent) => this.handleKeyDown(e);

  constructor(container: HTMLElement) {
    this.activeItemId = this.items[0]?.id ?? '';
    this.activeGroupId = this.items[0]?.groupId ?? 'title_cosmos';

    this.root = document.createElement('div');
    this.root.className = 'er-root';
    this.root.innerHTML = `
      <aside class="er-sidebar" aria-label="Effect usage groups"></aside>
      <main class="er-main">
        <div class="er-stage" id="er-stage">
          <div class="er-stage-strip" aria-label="Preview options"></div>
          <div class="er-stage-meta"></div>
        </div>
        <section class="er-review-dock" aria-label="Review decision bar"></section>
      </main>
      <input type="file" accept="application/json,.json" hidden data-er-import-file />
    `;
    container.innerHTML = '';
    container.appendChild(this.root);

    this.sidebarEl = this.root.querySelector('.er-sidebar')!;
    this.stageStripEl = this.root.querySelector('.er-stage-strip')!;
    this.stageMetaEl = this.root.querySelector('.er-stage-meta')!;
    this.dockEl = this.root.querySelector('.er-review-dock')!;
    this.importInput = this.root.querySelector('[data-er-import-file]')!;

    const stageEl = this.root.querySelector<HTMLElement>('#er-stage')!;
    this.stageHost = new EffectsStageHost(stageEl, {
      warmthPct: this.warmthPct,
      filterIntensity: this.filterIntensity,
      splitCompare: this.splitCompare,
      refBiome: this.refBiome,
      robedFigures: this.robedFigures,
      autoGlide: this.autoGlide,
      mgSampleId: this.mgSampleId,
    });

    this.importInput.onchange = () => void this.handleImportFile();
    window.addEventListener('keydown', this.onKeyBound);
    this.exposeApi();
    this.renderAll(true);
  }

  private getActiveItem(): EffectReviewItem {
    return this.items.find((x) => x.id === this.activeItemId) ?? this.items[0];
  }

  private visibleItems(): EffectReviewItem[] {
    return this.items.filter((it) => matchesReviewFilter(it, this.store, this.filter));
  }

  selectGroup(groupId: EffectGroupId): void {
    this.activeGroupId = groupId;
    const inGroup = this.items.filter((it) => it.groupId === groupId);
    const firstMatch = inGroup.find((it) => matchesReviewFilter(it, this.store, this.filter)) ?? inGroup[0];
    if (firstMatch) {
      this.activeItemId = firstMatch.id;
      this.renderAll(true);
    } else {
      this.renderSidebar();
    }
  }

  selectItem(itemId: string): void {
    const found = this.items.find((it) => it.id === itemId);
    if (!found) return;
    this.activeItemId = found.id;
    this.activeGroupId = found.groupId;
    this.renderAll(true);
  }

  private step(delta: number): void {
    const list = this.visibleItems();
    const pool = list.length > 0 ? list : [...this.items];
    const idx = pool.findIndex((it) => it.id === this.activeItemId);
    const nextIdx = idx < 0 ? 0 : (idx + delta + pool.length) % pool.length;
    this.selectItem(pool[nextIdx].id);
  }

  private applyVerdict(verdict: EffectVerdict): void {
    const item = this.getActiveItem();
    const cur = this.store.entries[item.id]?.verdict;
    const next = cur === verdict ? null : verdict;
    this.store = setEffectReview(this.store, item, { verdict: next });

    if (next === 'tweak') {
      this.renderAll(false);
      this.dockEl.querySelector<HTMLInputElement>('[data-er-note]')?.focus();
      return;
    }
    if (next && this.autoNext) {
      const pool = this.visibleItems();
      if (pool.length > 0) {
        const idx = pool.findIndex((it) => it.id === item.id);
        const target = idx >= 0 ? pool[(idx + 1) % pool.length] : pool[0];
        if (target && target.id !== item.id) {
          this.selectItem(target.id);
          return;
        }
      }
    }
    this.renderAll(false);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (
      e.target instanceof HTMLInputElement ||
      e.target instanceof HTMLTextAreaElement ||
      e.target instanceof HTMLSelectElement ||
      e.metaKey || e.ctrlKey || e.altKey
    ) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); this.step(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); this.step(1); }
    else if (e.key === '1') { e.preventDefault(); this.applyVerdict('love'); }
    else if (e.key === '2') { e.preventDefault(); this.applyVerdict('approve'); }
    else if (e.key === '3') { e.preventDefault(); this.applyVerdict('tweak'); }
    else if (e.key === '4') { e.preventDefault(); this.applyVerdict('reject'); }
    else if (e.key.toLowerCase() === 'r') { e.preventDefault(); this.stageHost.replay(); }
  }

  private renderAll(showStage: boolean): void {
    this.root.classList.toggle('is-sidebar-hidden', this.sidebarHidden);
    const item = this.getActiveItem();
    this.renderSidebar();
    this.renderStageOverlay(item);
    this.renderDock(item);
    if (showStage) this.stageHost.showItem(item);
  }

  private renderSidebar(): void {
    this.sidebarEl.innerHTML = renderSidebarHtml({
      items: this.items,
      store: this.store,
      filter: this.filter,
      activeGroupId: this.activeGroupId,
      activeItemId: this.activeItemId,
      copyToast: this.copyToast,
    });
    this.sidebarEl.querySelectorAll<HTMLButtonElement>('[data-er-group]').forEach((btn) => {
      btn.onclick = () => this.selectGroup(btn.dataset.erGroup as EffectGroupId);
    });
    this.sidebarEl.querySelectorAll<HTMLButtonElement>('[data-er-item]').forEach((btn) => {
      btn.onclick = () => this.selectItem(btn.dataset.erItem!);
    });
    this.sidebarEl.querySelectorAll<HTMLButtonElement>('[data-er-filter]').forEach((btn) => {
      btn.onclick = () => {
        this.filter = btn.dataset.erFilter as ReviewFilterMode;
        const activeMatches = this.items.some((it) => it.groupId === this.activeGroupId && matchesReviewFilter(it, this.store, this.filter));
        if (!activeMatches) {
          const first = this.items.find((it) => matchesReviewFilter(it, this.store, this.filter));
          if (first) this.activeGroupId = first.groupId;
        }
        this.renderSidebar();
      };
    });
    this.sidebarEl.querySelector<HTMLButtonElement>('[data-er-copy]')!.onclick = () => void this.copyReport();
    this.sidebarEl.querySelector<HTMLButtonElement>('[data-er-dl-md]')!.onclick = () =>
      this.downloadFile('instance-1419-effects-review.md', exportEffectsReviewMarkdown(EFFECT_REVIEW_GROUPS, this.items, this.store), 'text/markdown;charset=utf-8');
    this.sidebarEl.querySelector<HTMLButtonElement>('[data-er-dl-json]')!.onclick = () =>
      this.downloadFile('instance-1419-effects-review.json', exportEffectsReviewJson(this.store), 'application/json');
    this.sidebarEl.querySelector<HTMLButtonElement>('[data-er-import]')!.onclick = () => this.importInput.click();
    this.sidebarEl.querySelector('.er-item.is-active')?.scrollIntoView({ block: 'nearest' });
  }

  private renderStageOverlay(item: EffectReviewItem): void {
    const controls = renderStageStripControlsHtml({
      item,
      warmthPct: this.warmthPct,
      splitCompare: this.splitCompare,
      filterIntensity: this.filterIntensity,
      refBiome: this.refBiome,
      autoGlide: this.autoGlide,
      robedFigures: this.robedFigures,
      mgSampleId: this.mgSampleId,
    });
    this.stageStripEl.hidden = controls.length === 0;
    this.stageStripEl.innerHTML = controls.join('');

    this.stageStripEl.querySelectorAll<HTMLButtonElement>('[data-s-warm]').forEach((b) => {
      b.onclick = () => {
        this.warmthPct = Number(b.dataset.sWarm);
        this.stageHost.setWarmth(this.warmthPct);
        this.renderStageOverlay(item);
      };
    });
    this.stageStripEl.querySelector<HTMLButtonElement>('[data-s-split]')?.addEventListener('click', () => {
      this.splitCompare = !this.splitCompare;
      this.stageHost.setSplitCompare(this.splitCompare);
      this.renderStageOverlay(item);
    });
    this.stageStripEl.querySelector<HTMLInputElement>('[data-s-intensity]')?.addEventListener('input', (e) => {
      const val = Number((e.target as HTMLInputElement).value);
      this.filterIntensity = val / 100;
      this.stageHost.setFilterIntensity(this.filterIntensity);
      const em = this.stageStripEl.querySelector('.er-strip-slider em');
      if (em) em.textContent = `${val}%`;
    });
    this.stageStripEl.querySelector<HTMLSelectElement>('[data-s-biome]')?.addEventListener('change', (e) => {
      this.refBiome = (e.target as HTMLSelectElement).value as DreamBiomeId;
      this.stageHost.setReferenceBiome(this.refBiome);
    });
    this.stageStripEl.querySelector<HTMLButtonElement>('[data-s-glide]')?.addEventListener('click', () => {
      this.autoGlide = !this.autoGlide;
      this.stageHost.setAutoGlide(this.autoGlide);
      this.renderStageOverlay(item);
    });
    this.stageStripEl.querySelector<HTMLButtonElement>('[data-s-robed]')?.addEventListener('click', () => {
      this.robedFigures = !this.robedFigures;
      this.stageHost.setRobedFigures(this.robedFigures);
      this.renderStageOverlay(item);
    });
    this.stageStripEl.querySelector<HTMLButtonElement>('[data-s-replay]')?.addEventListener('click', () => this.stageHost.replay());
    this.stageStripEl.querySelector<HTMLSelectElement>('[data-s-mg]')?.addEventListener('change', (e) => {
      this.mgSampleId = (e.target as HTMLSelectElement).value;
      this.stageHost.setMinigameSample(this.mgSampleId);
    });

    const group = EFFECT_REVIEW_GROUPS.find((g) => g.id === item.groupId)!;
    const gItems = this.items.filter((x) => x.groupId === item.groupId);
    const gIdx = gItems.findIndex((x) => x.id === item.id) + 1;
    this.stageMetaEl.innerHTML = `<span class="er-meta-pill">${escapeHtml(group.shortTitle)} · ${gIdx}/${gItems.length}</span><button type="button" class="er-strip-btn" data-er-toggle-sb>${this.sidebarHidden ? 'Show List' : 'Hide Sidebar'}</button>`;
    this.stageMetaEl.querySelector<HTMLButtonElement>('[data-er-toggle-sb]')!.onclick = () => {
      this.sidebarHidden = !this.sidebarHidden;
      this.root.classList.toggle('is-sidebar-hidden', this.sidebarHidden);
      this.renderStageOverlay(item);
      window.dispatchEvent(new Event('resize'));
    };
  }

  private renderDock(item: EffectReviewItem): void {
    this.dockEl.innerHTML = renderDockHtml({ item, store: this.store, autoNext: this.autoNext, tagsOpen: this.tagsOpen });
    this.dockEl.querySelector<HTMLButtonElement>('[data-er-prev]')!.onclick = () => this.step(-1);
    this.dockEl.querySelector<HTMLButtonElement>('[data-er-next]')!.onclick = () => this.step(1);
    this.dockEl.querySelector<HTMLInputElement>('[data-er-autonext]')!.onchange = (e) => {
      this.autoNext = (e.target as HTMLInputElement).checked;
    };
    this.dockEl.querySelectorAll<HTMLButtonElement>('[data-er-v]').forEach((btn) => {
      btn.onclick = () => this.applyVerdict(btn.dataset.erV as EffectVerdict);
    });
    this.dockEl.querySelector<HTMLInputElement>('[data-er-note]')!.oninput = (e) => {
      this.store = setEffectReview(this.store, item, { note: (e.target as HTMLInputElement).value });
      this.renderSidebar();
    };
    this.dockEl.querySelector<HTMLButtonElement>('[data-er-toggle-tags]')!.onclick = () => {
      this.tagsOpen = !this.tagsOpen;
      this.renderDock(item);
    };
    this.dockEl.querySelectorAll<HTMLButtonElement>('[data-er-tag]').forEach((btn) => {
      btn.onclick = () => {
        const tag = btn.dataset.erTag!;
        const set = new Set(this.store.entries[item.id]?.tags ?? []);
        if (set.has(tag)) set.delete(tag); else set.add(tag);
        this.store = setEffectReview(this.store, item, { tags: Array.from(set) });
        this.renderSidebar();
        this.renderDock(item);
      };
    });
  }

  private flashToast(msg: string, ms = 1800): void {
    this.copyToast = msg;
    this.renderSidebar();
    if (this.copyTimer !== null) window.clearTimeout(this.copyTimer);
    this.copyTimer = window.setTimeout(() => { this.copyToast = ''; this.renderSidebar(); }, ms);
  }

  private async copyReport(): Promise<void> {
    const md = exportEffectsReviewMarkdown(EFFECT_REVIEW_GROUPS, this.items, this.store);
    try { await navigator.clipboard.writeText(md); this.flashToast('✓ Copied'); }
    catch { this.flashToast('Download .md'); }
  }

  private downloadFile(name: string, content: string, type: string): void {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const a = document.createElement('a');
    a.href = url; a.download = name; a.click();
    URL.revokeObjectURL(url);
  }

  private async handleImportFile(): Promise<void> {
    const file = this.importInput.files?.[0];
    if (!file) return;
    const res = importEffectsReviewJson(await file.text(), this.store);
    this.store = res.store;
    this.importInput.value = '';
    this.renderAll(false);
    this.flashToast(res.ok ? `✓ Imported ${res.importedCount}` : 'Invalid JSON', 2200);
  }

  private exposeApi(): void {
    (window as unknown as Record<string, unknown>).__i1419Review = {
      selectGroup: (id: EffectGroupId) => this.selectGroup(id),
      selectItem: (id: string) => this.selectItem(id),
      getState: () => ({
        groupId: this.activeGroupId,
        itemId: this.activeItemId,
        totalItems: this.items.length,
        groups: EFFECT_REVIEW_GROUPS.map((g) => ({
          id: g.id,
          count: this.items.filter((it) => it.groupId === g.id).length,
        })),
        stats: getReviewStats(this.items, this.store),
      }),
      exportMarkdown: () => exportEffectsReviewMarkdown(EFFECT_REVIEW_GROUPS, this.items, this.store),
    };
  }

  dispose(): void {
    if (this.copyTimer !== null) window.clearTimeout(this.copyTimer);
    window.removeEventListener('keydown', this.onKeyBound);
    this.stageHost.dispose();
    delete (window as unknown as Record<string, unknown>).__i1419Review;
    this.root.remove();
  }
}

export function mountEffectsReview(container: HTMLElement): EffectsReviewApp {
  return new EffectsReviewApp(container);
}
