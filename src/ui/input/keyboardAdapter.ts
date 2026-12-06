import type { InputAdapter } from './InputAdapter';
import type { Intent } from './intents';

/** Pure key → intent mapping. Returns null for keys the game does not bind. */
export function keyToIntent(e: Pick<KeyboardEvent, 'key' | 'altKey' | 'shiftKey'>): Intent | null {
  if (e.key === 'F8' || (e.altKey && e.shiftKey && e.key.toLowerCase() === 'f')) {
    return { type: 'feedback.capture' };
  }
  if (e.key === 'Escape') return { type: 'back' };
  if (e.key === 'Enter') return { type: 'confirm' };
  if (e.key === ' ') return { type: 'advance' };
  if ((e.key === 's' || e.key === 'S') && !e.altKey) return { type: 'dialogue.skipRead' };
  if (e.key === 'ArrowDown') return { type: 'choice.move', delta: 1 };
  if (e.key === 'ArrowUp') return { type: 'choice.move', delta: -1 };
  const num = Number(e.key);
  if (Number.isInteger(num) && num >= 1 && num <= 6) return { type: 'choice.select', index: num - 1 };
  return null;
}

export interface KeyboardAdapterOptions {
  /** Drop the event entirely (a modal owns the keyboard, or focus is in a form field). */
  ignore?: (e: KeyboardEvent) => boolean;
  /**
   * Let a full-screen surface consume raw key events first (cinematics with hold-to-skip,
   * the sleep ritual). Runs after `feedback.capture`, which always wins.
   */
  capture?: (e: KeyboardEvent) => boolean;
  /** Raw keyup, for surfaces that track held keys. */
  onKeyUp?: (e: KeyboardEvent) => void;
  target?: Pick<Window, 'addEventListener' | 'removeEventListener'>;
}

export function isFormField(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement
  );
}

export function createKeyboardAdapter(options: KeyboardAdapterOptions = {}): InputAdapter {
  const target = options.target ?? window;
  return {
    id: 'keyboard',
    attach(dispatch) {
      const onKeyDown = (e: KeyboardEvent) => {
        if (options.ignore?.(e)) return;
        const intent = keyToIntent(e);
        if (intent?.type === 'feedback.capture') {
          e.preventDefault();
          dispatch(intent);
          return;
        }
        if (options.capture?.(e)) return;
        if (!intent) return;
        if (dispatch(intent) && intent.type !== 'back') e.preventDefault();
      };
      const onKeyUp = (e: KeyboardEvent) => options.onKeyUp?.(e);
      target.addEventListener('keydown', onKeyDown as EventListener);
      target.addEventListener('keyup', onKeyUp as EventListener);
      return () => {
        target.removeEventListener('keydown', onKeyDown as EventListener);
        target.removeEventListener('keyup', onKeyUp as EventListener);
      };
    },
  };
}
