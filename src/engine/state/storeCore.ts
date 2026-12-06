import type { GameState, StatusShiftEvent } from '../gameState';
import type { StoryActions } from './storyActions';

/** What a state slice needs from the store: read, write (normalized), and status-shift events. */
export interface StoreCore {
  getState(): GameState;
  update(partial: Partial<GameState>): void;
  commit(next: GameState): void;
  emitStatusShift(event: StatusShiftEvent): void;
  flushSave(): void;
  /** Cross-slice calls go through the owning slice. */
  readonly story: StoryActions;
}
