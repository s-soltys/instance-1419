import { bindSlice, type Binding, type Subscribable } from '../kit/bind';
import { shiftsData } from '../../content';
import type { GameState } from '../../engine/StateStore';

export interface SurveyDotsDeps {
  /** Specs of every sky target the optics scene knows about. */
  getAnomalySpecs(): ReadonlyArray<{ id: string; label: string }>;
  getUnlockedAnomalyIds(state: GameState): string[];
}

/** Required / optional survey pips for the current shift. */
export function bindSurveyDots(
  store: Subscribable<GameState>,
  container: HTMLElement | null,
  deps: SurveyDotsDeps
): Binding {
  return bindSlice(
    store,
    (s) => `${s.introStage}::${s.shift}::${s.scannedAnomalyIds.join('|')}::${s.decodedMinigameTargets.join('|')}`,
    (_sig, state) => {
      if (!container) return;
      const shiftDef = shiftsData.shifts.find((sh) => sh.shift === state.shift) ?? shiftsData.shifts[0];
      const reqSet = new Set(shiftDef?.requiredTargets ?? []);
      const optSet = new Set(shiftDef?.optionalTargets ?? []);
      const shiftTargetSet = new Set(shiftDef?.targetAnomalies ?? []);
      const unlockedSet = new Set(deps.getUnlockedAnomalyIds(state));
      container.innerHTML = deps
        .getAnomalySpecs()
        .filter((sp) => unlockedSet.has(sp.id) && (shiftTargetSet.size === 0 || shiftTargetSet.has(sp.id)))
        .map((sp) => {
          const dec = state.decodedMinigameTargets.includes(sp.id);
          const sc = state.scannedAnomalyIds.includes(sp.id);
          const roleCls = reqSet.has(sp.id) ? 'is-required' : optSet.has(sp.id) ? 'is-optional' : '';
          return `<i class="s-dot ${roleCls} ${dec ? 'decoded' : sc ? 'scanned' : ''}" title="${sp.label}"></i>`;
        })
        .join('');
    }
  );
}
