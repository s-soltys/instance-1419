import { shiftsData } from '../../content';
import {
  evolveSiblingH,
} from '../rules/economy';
import type { GameState } from '../gameState';
import type { StoreCore } from './storeCore';

/** Siblings, story flags, storylets and codex progress. StateStore exposes these through its facade. */
export class StoryActions {
  private readonly core: StoreCore;

  constructor(core: StoreCore) {
    this.core = core;
  }

  private get state(): GameState {
    return this.core.getState();
  }

  private update(partial: Partial<GameState>): void {
    this.core.update(partial);
  }




  evolvePrimarySiblingH(shift: number): number {
    const def = shiftsData.shifts.find((sh) => sh.shift === shift) ?? shiftsData.shifts[0];
    return evolveSiblingH(this.state.primarySiblingH, this.state.humanity, def);
  }


  setStoryFlag(name: string, value = true): void {
    if (!name || this.state.storyFlags[name] === value) return;
    this.update({
      storyFlags: {
        ...this.state.storyFlags,
        [name]: value,
      },
    });
  }


  markSecondarySiblingFound(): void {
    if (this.state.secondarySiblingFound && this.state.storyFlags.secondary_sibling_found) return;
    this.update({
      secondarySiblingFound: true,
      storyFlags: {
        ...this.state.storyFlags,
        secondary_sibling_found: true,
      },
    });
  }


  adjustPrimarySiblingH(delta: number): void {
    this.update({
      primarySiblingH: Math.max(5, Math.min(95, this.state.primarySiblingH + delta)),
    });
  }


  markStoryletDone(id: string): void {
    if (this.state.completedStorylets.includes(id)) return;
    this.update({
      completedStorylets: [...this.state.completedStorylets, id],
    });
  }


  unlockCodexKey(key: string): boolean {
    if (!key || this.state.codexUnlocks.includes(key)) return false;
    this.update({
      codexUnlocks: [...this.state.codexUnlocks, key],
    });
    return true;
  }


  markCodexEntrySeen(entryId: string, stageCount: number): void {
    const prev = this.state.codexSeenStages[entryId] ?? 0;
    if (stageCount <= prev) return;
    this.update({
      codexSeenStages: {
        ...this.state.codexSeenStages,
        [entryId]: stageCount,
      },
    });
  }
}
