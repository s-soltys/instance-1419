import { beforeEach, describe, expect, it } from 'vitest';
import {
  EFFECT_REVIEW_GROUPS,
  buildEffectsReviewCatalog,
} from '../../src/studio/review/effectsCatalog';
import {
  clearAllEffectsReview,
  exportEffectsReviewJson,
  exportEffectsReviewMarkdown,
  getReviewStats,
  importEffectsReviewJson,
  loadEffectsReview,
  setEffectReview,
} from '../../src/studio/review/effectsReviewStore';

describe('Effects Review Studio catalog & persistence store', () => {
  const items = buildEffectsReviewCatalog();

  beforeEach(() => {
    window.localStorage.clear();
  });

  it('groups every effect into 10 non-empty usage groups with unique IDs', () => {
    expect(EFFECT_REVIEW_GROUPS).toHaveLength(10);
    const ids = new Set<string>();
    for (const item of items) {
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);
    }

    const byGroup = (id: string) => items.filter((x) => x.groupId === id);
    for (const g of EFFECT_REVIEW_GROUPS) {
      expect(byGroup(g.id).length, `group ${g.id}`).toBeGreaterThan(0);
    }

    expect(byGroup('title_cosmos')).toHaveLength(9); // 4 subjects + 5 alternate spectral bands
    expect(byGroup('waking_channels')).toHaveLength(11); // 6 phases + 2 overseer overlays + 3 sibling overlays
    expect(byGroup('sky_reticles')).toHaveLength(1);
    expect(byGroup('dream_portraits')).toHaveLength(3);
    expect(byGroup('dream_worlds')).toHaveLength(17);
    expect(byGroup('dream_shaders')).toHaveLength(19);
    expect(byGroup('dream_phenomena')).toHaveLength(2);
    expect(byGroup('dream_lenses')).toHaveLength(12);
    expect(byGroup('transitions_cryo')).toHaveLength(3); // 2 transitions + 1 cryo eyepiece
    expect(byGroup('minigame_fx')).toHaveLength(20); // 7 GPU lenses + 7 shells + 1 backdrop + 5 2D plates
    expect(items).toHaveLength(97);
    expect(items.some((x) => /robed|vigil/i.test(`${x.id} ${x.title} ${x.summary}`))).toBe(false);
  });

  it('saves, updates, toggle-clears verdicts, and computes per-group stats', () => {
    let store = loadEffectsReview();
    const first = items.find((x) => x.groupId === 'title_cosmos')!;
    const second = items.find((x) => x.groupId === 'dream_shaders')!;
    const third = items.find((x) => x.groupId === 'dream_worlds')!;
    const fourth = items.find((x) => x.groupId === 'minigame_fx')!;

    store = setEffectReview(store, first, { verdict: 'love', note: 'Keep for main title' });
    store = setEffectReview(store, second, { verdict: 'tweak', tags: ['Too Strong'], note: 'Dial down saturation' });
    store = setEffectReview(store, third, { verdict: 'approve' });
    store = setEffectReview(store, fourth, { verdict: 'reject' });

    const stats = getReviewStats(items, store);
    expect(stats.reviewed).toBe(4);
    expect(stats.love).toBe(1);
    expect(stats.approve).toBe(1);
    expect(stats.tweak).toBe(1);
    expect(stats.reject).toBe(1);
    expect(stats.byGroup.dream_shaders.tweak).toBe(1);

    // Reload from localStorage
    const reloaded = loadEffectsReview();
    expect(reloaded.entries[second.id]?.tags).toEqual(['Too Strong']);
    expect(reloaded.entries[second.id]?.note).toBe('Dial down saturation');

    // Clear verdict while preserving note
    store = setEffectReview(reloaded, second, { verdict: null });
    expect(store.entries[second.id]?.verdict).toBeUndefined();
    expect(store.entries[second.id]?.note).toBe('Dial down saturation');

    // Clearing everything removes the entry completely
    store = setEffectReview(store, second, { tags: [], note: '' });
    expect(store.entries[second.id]).toBeUndefined();

    const cleared = clearAllEffectsReview();
    expect(Object.keys(cleared.entries)).toHaveLength(0);
  });

  it('exports grouped Markdown report and round-trips JSON safely', () => {
    let store = loadEffectsReview();
    const cosmos = items.find((x) => x.groupId === 'title_cosmos')!;
    const shader = items.find((x) => x.groupId === 'dream_shaders')!;
    const world = items.find((x) => x.groupId === 'dream_worlds')!;
    const mg = items.find((x) => x.groupId === 'minigame_fx')!;

    store = setEffectReview(store, cosmos, { verdict: 'love', note: 'Iconic opener' });
    store = setEffectReview(store, shader, { verdict: 'tweak', tags: ['More Restrained'], note: 'Subtle edges' });
    store = setEffectReview(store, world, { verdict: 'approve' });
    store = setEffectReview(store, mg, { verdict: 'reject' });

    const md = exportEffectsReviewMarkdown(EFFECT_REVIEW_GROUPS, items, store);
    expect(md).toContain('## 1 · Title & Opening Cosmos');
    expect(md).toContain('### ★ Love');
    expect(md).toContain('Iconic opener');
    expect(md).toContain('### ~ Tweak');
    expect(md).toContain('*[More Restrained]*');
    expect(md).toContain('### ✓ Approved');
    expect(md).toContain('### ✕ Rejected (1)');

    const json = exportEffectsReviewJson(store);
    clearAllEffectsReview();
    const bad = importEffectsReviewJson('{not-valid-json', loadEffectsReview());
    expect(bad.ok).toBe(false);

    const good = importEffectsReviewJson(json, loadEffectsReview());
    expect(good.ok).toBe(true);
    expect(good.importedCount).toBe(4);
    expect(loadEffectsReview().entries[cosmos.id]?.verdict).toBe('love');
  });
});
