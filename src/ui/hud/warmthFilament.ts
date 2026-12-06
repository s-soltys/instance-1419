import { bindSlice, type Binding, type Subscribable } from '../kit/bind';
import { uiCopy } from '../../content';
import type { GameState } from '../../engine/StateStore';
import { resolveWarmthBand } from '../../engine/warmthBand';

export interface WarmthFilamentRefs {
  pill: HTMLElement | null;
  fill: HTMLElement | null;
  qualifier: HTMLElement | null;
}

/** Subtle ambient warmth filament in the top HUD (never shows a numeric %). */
export function bindWarmthFilament(store: Subscribable<GameState>, refs: WarmthFilamentRefs): Binding {
  return bindSlice(
    store,
    (s) => s.humanity,
    (humanity) => {
      const warmthBand = resolveWarmthBand(humanity);
      const band = warmthBand === 'warm' ? 'high' : warmthBand === 'mid' ? 'mid' : 'low';
      if (refs.pill) {
        refs.pill.dataset.band = band;
        refs.pill.title =
          band === 'high' ? uiCopy.warmth.tooltipWarm : band === 'mid' ? uiCopy.warmth.tooltipMid : uiCopy.warmth.tooltipCold;
      }
      if (refs.fill) {
        refs.fill.style.width = `${Math.max(6, Math.min(100, humanity))}%`;
        refs.fill.style.background = band === 'high' ? '#ebb062' : band === 'mid' ? '#a8b7c6' : '#7ec8e8';
      }
      if (refs.qualifier) {
        refs.qualifier.textContent =
          band === 'high'
            ? uiCopy.warmth.qualifierWarm
            : band === 'mid'
              ? uiCopy.warmth.qualifierMid
              : uiCopy.warmth.qualifierCold;
      }
    }
  );
}
