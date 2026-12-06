import type { Intent } from './intents';

/**
 * A device that produces intents. The keyboard adapter is the first; a gamepad / Steam Deck
 * adapter plugs into the same slot later (Phase 6) without touching any handler.
 */
export interface InputAdapter {
  readonly id: string;
  /** Start listening. `dispatch` returns true when the intent was consumed. Returns a detach function. */
  attach(dispatch: (intent: Intent) => boolean): () => void;
}

/** Holds the attached adapters so they can be swapped or torn down together. */
export class InputAdapterSlot {
  private readonly detachers = new Map<string, () => void>();

  constructor(private readonly dispatch: (intent: Intent) => boolean) {}

  add(adapter: InputAdapter): void {
    this.remove(adapter.id);
    this.detachers.set(adapter.id, adapter.attach(this.dispatch));
  }

  remove(id: string): void {
    this.detachers.get(id)?.();
    this.detachers.delete(id);
  }

  has(id: string): boolean {
    return this.detachers.has(id);
  }

  clear(): void {
    for (const id of [...this.detachers.keys()]) this.remove(id);
  }
}
