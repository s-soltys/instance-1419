// @vitest-environment jsdom
import { beforeAll, expect, it } from 'vitest';
import { installJsdomCanvasAndObservers } from '../integration/domTestHelpers';
import { instrumentStudies, MINIGAME_VIEW_CATALOG } from '../../src/studio/minigames/views/minigameViewCatalog';

beforeAll(installJsdomCanvasAndObservers);

type Point = [number, number];
const atlas: Point[] = [[-103, 51], [-72, -52], [30, -101], [86, 37], [9, 20]];
const solutions: Record<string, Point[]> = {
  wave_shaper: [[572, 250]],
  light_dispersion: [[728, 279]],
  spectral_prism: [[810, 349]],
  polarization_filter: [[203, 191], [500, 320], [797, 280]],
  lens_focus: [[626, 292]],
  gravity_slingshot: [[250, 150]],
  exoplanet_transit: [[300, 361]],
  binary_mass_scale: [[595, 150], [825, 355]],
  einstein_cross: [[199, 302]],
  constellation_recall: atlas.map(([u, v]) =>
    [723 + u * Math.cos(1.21) - v * Math.sin(1.21), 250 + u * Math.sin(1.21) + v * Math.cos(1.21)]),
  blink_spotter: [[649, 184]],
  radio_triangulation: [[458, 165]],
  coronagraph_mask: [[600, 278], [768, 250]],
  cepheid_ladder: [[625, 350]],
  horizon_seam_stitcher: [[210, 135], [636, 345], [367, 217], [793, 263], [237, 343], [663, 137]],
  multiband_loupe: [[624, 345]],
  parallax_depth: [[306, 293], [724, 293]],
};

it.each(MINIGAME_VIEW_CATALOG)('$code has a playable study with a reachable lock', ({ id }) => {
  const study = instrumentStudies[id];
  const c = document.createElement('canvas').getContext('2d')!;
  const state = {};
  const frame = (x: number, y: number, down: boolean, t = 0, dt = 0) =>
    study.draw({ c, x, y, down, t, dt, state });
  expect(frame(300, 200, false)).toBeLessThan(1);
  let score = 0;
  if (id === 'exposure_stacker') {
    for (let i = 1; i <= 105; i++) {
      const t = i / 20;
      score = frame(305 + 115 * Math.sin(t * .54), 243 + 84 * Math.sin(t * .83 + .6), true, t, .05);
    }
  } else if (id === 'michelson_fringe') {
    for (let i = 0; i < 39; i++) score = frame(500, 200, true, i / 20, .05);
  } else if (id === 'pulsar_echo') {
    for (let beat = 1; beat <= 4; beat++) {
      frame(500, 200, true, beat * 1.65);
      score = frame(500, 200, false, beat * 1.65);
    }
  } else {
    for (const [x, y] of solutions[id]) {
      frame(x, y, true);
      score = frame(x, y, false);
    }
  }
  expect(score).toBeCloseTo(1, 3);
});
