import { describe, expect, it } from 'vitest';
// @ts-expect-error -- plain .mjs script without types
import { scan } from '../../scripts/engine-prose-scan.mjs';
import baseline from '../../scripts/engine-prose-baseline.json';
import { uiCopy } from '../../src/content';
import { fillCopy } from '../../src/engine/minigames/core/instrumentCopy';

// Instrument instructions must live in ui_copy.json, where the prose lint and critics can see them
// (daily pitch 2026-12-15, instrument-words). Existing inline text is a ratchet: it may only shrink.
describe('engine instrument prose', () => {
  it('never adds sentence-like literals to src/engine/minigames', () => {
    const now = scan() as Record<string, number>;
    const allowed = baseline.files as Record<string, number>;
    const grown = Object.entries(now).filter(([f, n]) => n > (allowed[f] ?? 0));
    expect(grown, 'move new instrument text to ui_copy.json instruments').toEqual([]);
  });

  it('fills every placeholder the instrument copy uses', () => {
    const vars = { n: 3, done: 1, style: 'bright lines', orScroll: '', target: 'M57', sector: 'A', tag: 'B', variant: 'C', period: 33, found: 1, total: 4, stage: 2, max: 3, planes: 3, pct: 40, orKeys: '', days: 30, deg: 90 };
    for (const [id, copy] of Object.entries(uiCopy.instruments)) {
      for (const [key, text] of Object.entries(copy)) {
        expect(fillCopy(text, vars), `${id}.${key}`).not.toMatch(/\{\w+\}/);
      }
    }
  });

  it('keeps the Shift 1 and 2 instrument instructions free of lab jargon', () => {
    const jargon = /lyot|airy|\biwa\b|servo|kepler|epoch|photometr|R⊕|malus|stokes|faraday|sigma|snr\b|sub-frame|f-stop|synchrotron|asterism|astrometr|doppler|heterodyne|fraunhofer|tangential|piston|H%|\bz\s*=/i;
    for (const id of ['constellation_recall', 'lens_focus', 'spectral_prism', 'pulsar_echo', 'polarization_filter', 'exposure_stacker', 'coronagraph_mask', 'exoplanet_transit'] as const) {
      for (const [key, text] of Object.entries(uiCopy.instruments[id])) {
        expect(text, `${id}.${key}`).not.toMatch(jargon);
      }
    }
    for (const [key, text] of Object.entries(uiCopy.instrumentHints.spectralPrism)) {
      expect(text, `instrumentHints.spectralPrism.${key}`).not.toMatch(jargon);
    }
  });
});
