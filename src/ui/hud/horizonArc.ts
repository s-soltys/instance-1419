import { bindSlice, type Binding, type Subscribable } from '../kit/bind';
import { uiCopy } from '../../content';
import type { GameState } from '../../engine/StateStore';
import { clamp } from '../../shared/math';

const ARC_CIRCUMFERENCE = 53.41;

/** Horizon-proof arc ring: dash offset tracks anomaly progress. */
export function bindHorizonArc(
  store: Subscribable<GameState>,
  refs: { hud: HTMLElement | null; fill: SVGCircleElement | null }
): Binding {
  return bindSlice(
    store,
    (s) => s.anomalyProgress,
    (progress) => {
      if (refs.fill) {
        const dash = (ARC_CIRCUMFERENCE * (1 - clamp(progress, 0, 100) / 100)).toFixed(2);
        refs.fill.setAttribute('stroke-dashoffset', dash);
      }
      if (refs.hud) {
        refs.hud.title = uiCopy.hud.horizonProofTitle.replace('{pct}', String(progress));
      }
    }
  );
}
