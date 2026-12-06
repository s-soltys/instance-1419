import type { Intent } from './intents';

/** Runs an intent. Returns true when something consumed it (adapters then preventDefault). */
export type IntentHandler = (intent: Intent) => boolean;

export type IntentListener = (intent: Intent, handled: boolean) => void;

/**
 * Single entry point for player intents. One handler owns the game's response; listeners only
 * observe (telemetry, tests, the dev overlay). The handler is swappable so the shell can route
 * to whichever scene is active once scenes own their intents.
 */
export class IntentDispatcher {
  private readonly listeners = new Set<IntentListener>();

  constructor(private handler: IntentHandler) {}

  dispatch(intent: Intent): boolean {
    const handled = this.handler(intent);
    for (const listener of this.listeners) listener(intent, handled);
    return handled;
  }

  setHandler(handler: IntentHandler): void {
    this.handler = handler;
  }

  /** Observe every dispatched intent. Returns an unsubscribe function. */
  onDispatch(listener: IntentListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}
