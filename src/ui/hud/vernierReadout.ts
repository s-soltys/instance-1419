import { bindSlice, type Binding, type Subscribable } from '../kit/bind';
import type { GameState } from '../../engine/StateStore';

export const MIN_WAVE = 200;
export const MAX_WAVE = 1800;

export function wavelengthBandName(nm: number): string {
  if (nm < 420) return 'UV / X-RAY';
  if (nm < 760) return 'VISIBLE';
  if (nm < 1360) return 'NEAR-IR';
  return 'MID-IR';
}

/** Vernier needle, band label and ARIA value for the wavelength dock. */
export function bindVernierReadout(
  store: Subscribable<GameState>,
  refs: { needle: HTMLElement | null; label: HTMLElement | null; track: HTMLElement | null }
): Binding {
  return bindSlice(
    store,
    (s) => s.wavelengthNm,
    (nm) => {
      const ratio = (nm - MIN_WAVE) / (MAX_WAVE - MIN_WAVE);
      if (refs.needle) refs.needle.style.left = `${(ratio * 100).toFixed(2)}%`;
      if (refs.label) refs.label.textContent = `${wavelengthBandName(nm)} · ${nm} nm`;
      if (refs.track) refs.track.setAttribute('aria-valuenow', String(nm));
    }
  );
}
