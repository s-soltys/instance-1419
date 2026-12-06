import { bindSlice, type Binding, type Subscribable } from '../kit/bind';
import type { GameState } from '../../engine/StateStore';

/** Mirrors mode / intro stage / sleep-explained onto `.stage` data attributes for CSS. */
export function bindStageFlags(store: Subscribable<GameState>, stage: HTMLElement | null): Binding {
  return bindSlice(
    store,
    (s) => {
      const sleepExplained =
        s.shift > 1 || s.introStage === 'complete' || Boolean(s.storyFlags?.shift1_sleep_explained);
      return `${s.mode}|${s.introStage}|${sleepExplained ? '1' : '0'}`;
    },
    (_sig, s) => {
      if (!stage) return;
      const sleepExplained =
        s.shift > 1 || s.introStage === 'complete' || Boolean(s.storyFlags?.shift1_sleep_explained);
      if (stage.dataset.mode !== s.mode) stage.dataset.mode = s.mode;
      if (stage.dataset.introStage !== s.introStage) stage.dataset.introStage = s.introStage;
      const flag = sleepExplained ? '1' : '0';
      if (stage.dataset.sleepExplained !== flag) stage.dataset.sleepExplained = flag;
    }
  );
}
