import { describe, expect, it } from 'vitest';
import type { AnomalySpec, OpticsTelemetry, ProjectedMarker } from '../../src/engine/OpticsScene';
import type { GameState } from '../../src/engine/StateStore';
import { SkyInstrumentView } from '../../src/ui/scenes/sky/SkyInstrumentView';
import type { SkyRefs } from '../../src/ui/scenes/shared/skyRefs';

// Daily pitch 2026-12-14-2 "rough-edges", option A: a target's name sits beside it, not on it.
function marker(id: string, x: number): ProjectedMarker {
  return {
    id, label: id, bandName: 'VISIBLE', wavelengthNm: 560, x, y: 0.4, inView: true, edgeAngleRad: 0,
    scaleClass: 'star_system', anomalyRole: 'baseline', isRequired: true, isDecoded: false, anomalyBleed: 0,
  } as ProjectedMarker;
}

/** jsdom normalises transforms; compare without spaces. */
const tf = (el: HTMLElement) => el.style.transform.replace(/\s+/g, '');

function setup(xs: Record<string, number>) {
  const view = new SkyInstrumentView({} as SkyRefs);
  const container = document.createElement('div');
  const specs = Object.keys(xs).map((id) => ({ id, label: id, bandName: 'VISIBLE' }) as AnomalySpec);
  view.initMarkers(container, specs, () => {});
  const t = {
    raDeg: 0, decDeg: 0, fovDeg: 60, zoomX: 1, zoomNorm: 0, zoomStage: 'WIDE SKY', focusedAnomaly: null,
    alignmentScore: 0, wavelengthMatch: 0, lockProgress: 0,
    markers: Object.entries(xs).map(([id, x]) => marker(id, x)),
  } as OpticsTelemetry;
  const state = { decodedMinigameTargets: [], scannedAnomalyIds: [] } as unknown as GameState;
  view.render(t, state, { width: 1000, height: 600 });
  return view;
}

describe('sky marker anchor', () => {
  it('puts the glyph centre on the target and the tag to its right', () => {
    const el = setup({ a: 0.3 }).markerEls.get('a')!;
    expect(tf(el)).toContain('translate3d(300px,240px,0px)');
    expect(tf(el)).toContain('translate(-15px,-50%)');
    expect(el.classList.contains('tag-left')).toBe(false);
  });

  it('flips the tag to the left near the right edge so it stays on screen', () => {
    const el = setup({ b: 0.8 }).markerEls.get('b')!;
    expect(tf(el)).toContain('translate(-100%,-50%)translate(15px)');
    expect(el.classList.contains('tag-left')).toBe(true);
  });

  it('never centres the whole label on the target', () => {
    const view = setup({ a: 0.3, b: 0.8 });
    for (const el of view.markerEls.values()) expect(tf(el)).not.toContain('translate(-50%,-50%)');
  });
});
