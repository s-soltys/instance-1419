// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { renderBearingIndex } from '../../src/ui/scenes/sky/bearingIndex';
import { anomalies } from '../../src/content';
import { createInitialState } from '../../src/engine/gameState';
import type { AnomalySpec } from '../../src/engine/OpticsScene';

const specs = anomalies as unknown as AnomalySpec[];

function render(patch: Record<string, unknown>) {
  const nav = document.createElement('nav');
  const state = { ...createInitialState(), introStage: 'complete', ...patch } as never;
  renderBearingIndex(nav, specs, state, new Map(), { onHover: () => {}, onSelect: () => {} });
  const open = [...nav.querySelectorAll<HTMLElement>('.bearing-link:not(.is-prior)')].map((b) => b.dataset.bearingId);
  const prior = [...nav.querySelectorAll<HTMLElement>('.bearing-link.is-prior')].map((b) => b.dataset.bearingId);
  return { open, prior };
}

describe('Shift 2 survey card', () => {
  const shift1Required = ['sol_centauri_bearing', 'fraunhofer_prism_knot', 'cluster_j1419_a'];

  it('archives a skipped (expired) Shift 1 optional target instead of listing it as open', () => {
    const { open, prior } = render({
      shift: 2,
      decodedMinigameTargets: shift1Required,
      scannedAnomalyIds: shift1Required,
      expiredOptionalTargets: ['carina_rift_nebula'],
    });
    expect(open).toEqual(['dust_polarized_veil', 'deep_exposure_window', 'fomalhaut_glare_well', 'kepler_transit_arc']);
    expect(prior).toContain('carina_rift_nebula');
    expect(prior).toEqual(expect.arrayContaining(shift1Required));
  });

  it('keeps an unfinished, unexpired earlier target open, after this shift\'s targets', () => {
    const { open } = render({ shift: 2, decodedMinigameTargets: ['sol_centauri_bearing'] });
    expect(open.slice(0, 4)).toEqual(['dust_polarized_veil', 'deep_exposure_window', 'fomalhaut_glare_well', 'kepler_transit_arc']);
    expect(open).toContain('cluster_j1419_a');
  });
});
