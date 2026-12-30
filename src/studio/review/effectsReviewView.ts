import {
  EFFECT_REVIEW_GROUPS,
  MINIGAME_SAMPLES,
  REFERENCE_BIOMES,
  type EffectGroupId,
  type EffectReviewItem,
} from './effectsCatalog';
import {
  EFFECT_QUICK_TAGS,
  getReviewStats,
  type EffectVerdict,
  type EffectsReviewStore,
} from './effectsReviewStore';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';

export type ReviewFilterMode = 'all' | 'todo' | 'keep' | 'tweak' | 'reject';

export const VERDICT_BUTTONS: ReadonlyArray<{ id: EffectVerdict; key: string; label: string }> = [
  { id: 'love', key: '1', label: '★ Love' },
  { id: 'approve', key: '2', label: '✓ Approve' },
  { id: 'tweak', key: '3', label: '~ Tweak' },
  { id: 'reject', key: '4', label: '✕ Reject' },
];

const FILTER_PILLS: ReadonlyArray<{ id: ReviewFilterMode; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'todo', label: 'Todo' },
  { id: 'keep', label: '★/✓' },
  { id: 'tweak', label: '~ Tweak' },
  { id: 'reject', label: '✕' },
];

const VERDICT_ICON: Record<EffectVerdict, string> = {
  love: '★',
  approve: '✓',
  tweak: '~',
  reject: '✕',
};

export function escapeHtml(s: string): string {
  return s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));
}

export function escapeAttr(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}

export function matchesReviewFilter(
  item: EffectReviewItem,
  store: EffectsReviewStore,
  filter: ReviewFilterMode
): boolean {
  const v = store.entries[item.id]?.verdict;
  if (filter === 'all') return true;
  if (filter === 'todo') return !v;
  if (filter === 'keep') return v === 'love' || v === 'approve';
  if (filter === 'tweak') return v === 'tweak';
  return v === 'reject';
}

export function renderSidebarHtml(params: {
  items: readonly EffectReviewItem[];
  store: EffectsReviewStore;
  filter: ReviewFilterMode;
  activeGroupId: EffectGroupId;
  activeItemId: string;
  copyToast: string;
}): string {
  const { items, store, filter, activeGroupId, activeItemId, copyToast } = params;
  const stats = getReviewStats(items, store);
  const pct = stats.total > 0 ? Math.round((stats.reviewed / stats.total) * 100) : 0;

  const groupsHtml = EFFECT_REVIEW_GROUPS.map((g) => {
    const gs = stats.byGroup[g.id] ?? { love: 0, approve: 0, tweak: 0, reject: 0, reviewed: 0, total: 0 };
    const isOpen = g.id === activeGroupId;
    const gItems = items.filter((it) => it.groupId === g.id && matchesReviewFilter(it, store, filter));
    return `
      <div class="er-group ${isOpen ? 'is-open' : ''}">
        <button type="button" class="er-group-head" data-er-group="${g.id}" aria-expanded="${isOpen}">
          <span class="er-group-title">${escapeHtml(g.title)}</span>
          <span class="er-group-count">${gs.reviewed}/${gs.total}</span>
        </button>
        ${isOpen ? `
          <div class="er-group-items">
            ${gItems.length === 0
              ? `<div class="er-empty">No items match this filter.</div>`
              : gItems.map((it) => {
                  const v = store.entries[it.id]?.verdict;
                  const active = it.id === activeItemId;
                  const dot = v ? `<span class="er-dot is-${v}">${VERDICT_ICON[v]}</span>` : '<span class="er-dot"></span>';
                  const sub = it.subgroup ? `<span class="er-sub-pill">${escapeHtml(it.subgroup)}</span>` : '';
                  return `<button type="button" class="er-item ${active ? 'is-active' : ''}" data-er-item="${escapeAttr(it.id)}">${dot}<span class="er-item-name">${escapeHtml(it.title)}</span>${sub}</button>`;
                }).join('')}
          </div>
        ` : ''}
      </div>`;
  }).join('');

  return `
    <header class="er-sb-head">
      <div class="er-sb-eyebrow">INSTANCE-1419</div>
      <h1 class="er-sb-title">Effects Review</h1>
      <div class="er-progress-row">
        <span>${stats.reviewed} / ${stats.total} reviewed</span>
        <span class="er-progress-mini">★${stats.love} ✓${stats.approve} ~${stats.tweak} ✕${stats.reject}</span>
      </div>
      <div class="er-progress-track"><i style="width:${pct}%"></i></div>
      <div class="er-filters" role="group" aria-label="Filter items">
        ${FILTER_PILLS.map((p) => `<button type="button" class="er-pill ${filter === p.id ? 'is-active' : ''}" data-er-filter="${p.id}">${p.label}</button>`).join('')}
      </div>
    </header>
    <nav class="er-group-list" aria-label="Effects by game usage">${groupsHtml}</nav>
    <footer class="er-sb-foot">
      <button type="button" class="er-btn is-primary" data-er-copy>${escapeHtml(copyToast || '📋 Copy Report')}</button>
      <div class="er-sb-foot-row">
        <button type="button" class="er-btn" data-er-dl-md>↓ .md</button>
        <button type="button" class="er-btn" data-er-dl-json>↓ JSON</button>
        <button type="button" class="er-btn" data-er-import>↑ Import</button>
      </div>
      <a class="er-foot-link" href="?visualstudio=1">Visual Studio ↗</a>
    </footer>`;
}

export function renderStageStripControlsHtml(params: {
  item: EffectReviewItem;
  warmthPct: number;
  splitCompare: boolean;
  filterIntensity: number;
  refBiome: DreamBiomeId;
  autoGlide: boolean;
  robedFigures: boolean;
  mgSampleId: string;
}): string[] {
  const { item, warmthPct, splitCompare, filterIntensity, refBiome, autoGlide, robedFigures, mgSampleId } = params;
  const k = item.preview.kind;
  const controls: string[] = [];

  if (k === 'portrait_overlay' || k === 'dream_world' || k === 'dream_shader' || k === 'dream_phenomenon' || k === 'dream_lens') {
    controls.push(
      `<button type="button" class="er-strip-btn ${warmthPct >= 60 ? 'is-active' : ''}" data-s-warm="90">Warm 90%</button>` +
      `<button type="button" class="er-strip-btn ${warmthPct < 60 ? 'is-active' : ''}" data-s-warm="28">Cold 28%</button>`
    );
  }
  if (k === 'dream_shader') {
    const pct = Math.round(filterIntensity * 100);
    controls.push(
      `<button type="button" class="er-strip-btn ${splitCompare ? 'is-active' : ''}" data-s-split>Split Before/After</button>`,
      `<label class="er-strip-slider"><span>Intensity</span><input type="range" min="0" max="100" value="${pct}" data-s-intensity /><em>${pct}%</em></label>`
    );
  }
  if (k === 'dream_shader' || k === 'dream_phenomenon' || k === 'dream_lens') {
    controls.push(
      `<select class="er-strip-select" data-s-biome aria-label="Reference dream world">${REFERENCE_BIOMES.map(
        (b) => `<option value="${b.id}" ${b.id === refBiome ? 'selected' : ''}>Ref: ${escapeHtml(b.label)}</option>`
      ).join('')}</select>`
    );
  }
  if (k === 'dream_world' || k === 'dream_shader' || k === 'dream_phenomenon' || k === 'dream_lens') {
    controls.push(
      `<button type="button" class="er-strip-btn ${autoGlide ? 'is-active' : ''}" data-s-glide>Auto-Glide</button>`,
      `<button type="button" class="er-strip-btn ${robedFigures ? 'is-active' : ''}" data-s-robed>Robed Figures</button>`
    );
  }
  if (k === 'transition' || k === 'overseer_phase' || k === 'cosmic') {
    controls.push(`<button type="button" class="er-strip-btn is-gold" data-s-replay>↻ Replay [R]</button>`);
  }
  if (k === 'mg_lens' || k === 'mg_backdrop' || k === 'mg_shell') {
    controls.push(
      `<select class="er-strip-select" data-s-mg aria-label="Sample minigame">${MINIGAME_SAMPLES.map(
        (m) => `<option value="${m.id}" ${m.id === mgSampleId ? 'selected' : ''}>Sample: ${escapeHtml(m.label)}</option>`
      ).join('')}</select>`
    );
  }
  return controls;
}

export function renderDockHtml(params: {
  item: EffectReviewItem;
  store: EffectsReviewStore;
  autoNext: boolean;
  tagsOpen: boolean;
}): string {
  const { item, store, autoNext, tagsOpen } = params;
  const group = EFFECT_REVIEW_GROUPS.find((g) => g.id === item.groupId)!;
  const entry = store.entries[item.id];
  const activeTags = new Set(entry?.tags ?? []);
  const swatch =
    item.preview.kind === 'dream_shader' && item.preview.swatch
      ? `<span class="er-swatch" style="background:linear-gradient(135deg,${item.preview.swatch[0]},${item.preview.swatch[1]})"></span>`
      : '';

  return `
    <div class="er-dock-top">
      <div class="er-dock-info">
        <div class="er-dock-badges">
          <span class="er-group-badge">${escapeHtml(group.shortTitle)}</span>
          ${item.subgroup ? `<span class="er-sub-badge">${escapeHtml(item.subgroup)}</span>` : ''}
          <span class="er-usage-hint">${escapeHtml(item.usageHint)}</span>
        </div>
        <div class="er-dock-title-row">
          ${swatch}
          <h2 class="er-dock-title">${escapeHtml(item.title)}</h2>
          <span class="er-dock-summary">${escapeHtml(item.summary)}</span>
        </div>
      </div>
      <div class="er-dock-nav">
        <button type="button" class="er-btn" data-er-prev title="Previous (←)">← Prev</button>
        <button type="button" class="er-btn is-gold" data-er-next title="Next (→)">Next →</button>
        <label class="er-autonext"><input type="checkbox" data-er-autonext ${autoNext ? 'checked' : ''} /> Auto-next</label>
      </div>
    </div>
    <div class="er-dock-actions">
      <div class="er-verdicts" role="group" aria-label="Decision for ${escapeAttr(item.title)}">
        ${VERDICT_BUTTONS.map(
          (b) => `<button type="button" class="er-vbtn is-${b.id}" data-er-v="${b.id}" aria-pressed="${entry?.verdict === b.id}"><span>${b.label}</span><kbd>${b.key}</kbd></button>`
        ).join('')}
      </div>
      <input class="er-note-input" type="text" data-er-note value="${escapeAttr(entry?.note ?? '')}" placeholder="Add tweak instructions or notes… (auto-saved)" />
      <button type="button" class="er-btn ${tagsOpen || activeTags.size > 0 ? 'is-active' : ''}" data-er-toggle-tags>${tagsOpen ? '▾ Tags' : `+ Quick Tags${activeTags.size ? ` (${activeTags.size})` : ''}`}</button>
    </div>
    <div class="er-tags-row" ${tagsOpen ? '' : 'hidden'}>
      ${EFFECT_QUICK_TAGS.map(
        (t) => `<button type="button" class="er-tag-btn" data-er-tag="${escapeAttr(t)}" aria-pressed="${activeTags.has(t)}">${escapeHtml(t)}</button>`
      ).join('')}
    </div>`;
}
