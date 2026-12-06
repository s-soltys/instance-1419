import { bindSlice, type Binding, type Subscribable } from '../kit/bind';
import type { GameState } from '../../engine/StateStore';

const DRIFT_FLAG_THRESHOLD = 35;

/** Shows the drift flag once chaos drift is elevated. */
export function bindDriftFlag(store: Subscribable<GameState>, flag: HTMLElement | null): Binding {
  return bindSlice(
    store,
    (s) => s.chaosDrift >= DRIFT_FLAG_THRESHOLD,
    (elevated) => flag?.classList.toggle('hidden', !elevated)
  );
}
