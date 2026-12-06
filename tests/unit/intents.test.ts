// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import type { StateStore } from '../../src/engine/StateStore';
import { createPlaytestConsole } from '../../src/ui/dev/playtestConsole';
import {
  createKeyboardAdapter,
  InputAdapterSlot,
  IntentDispatcher,
  keyToIntent,
  type Intent,
} from '../../src/ui/input';
import type { MinigameHostView } from '../../src/ui/views/MinigameHostView';
import { activateFocusedChoice, moveChoiceFocus, selectChoiceAt } from '../../src/ui/views/DialogueFeedView';

function key(k: string, extra: Partial<KeyboardEventInit> = {}): KeyboardEvent {
  return new KeyboardEvent('keydown', { key: k, cancelable: true, ...extra });
}

describe('keyToIntent', () => {
  it('maps the bound keys', () => {
    expect(keyToIntent(key('Escape'))).toEqual({ type: 'back' });
    expect(keyToIntent(key('Enter'))).toEqual({ type: 'confirm' });
    expect(keyToIntent(key(' '))).toEqual({ type: 'advance' });
    expect(keyToIntent(key('ArrowUp'))).toEqual({ type: 'choice.move', delta: -1 });
    expect(keyToIntent(key('ArrowDown'))).toEqual({ type: 'choice.move', delta: 1 });
    expect(keyToIntent(key('3'))).toEqual({ type: 'choice.select', index: 2 });
    expect(keyToIntent(key('F8'))).toEqual({ type: 'feedback.capture' });
    expect(keyToIntent(key('F', { altKey: true, shiftKey: true }))).toEqual({ type: 'feedback.capture' });
  });

  it('ignores unbound keys', () => {
    expect(keyToIntent(key('7'))).toBeNull();
    expect(keyToIntent(key('0'))).toBeNull();
    expect(keyToIntent(key('a'))).toBeNull();
  });
});

describe('IntentDispatcher', () => {
  it('routes to the handler and notifies listeners', () => {
    const seen: Array<[Intent, boolean]> = [];
    const d = new IntentDispatcher((i) => i.type === 'codex.toggle');
    const off = d.onDispatch((i, handled) => seen.push([i, handled]));
    expect(d.dispatch({ type: 'codex.toggle' })).toBe(true);
    expect(d.dispatch({ type: 'back' })).toBe(false);
    off();
    d.dispatch({ type: 'confirm' });
    expect(seen).toEqual([
      [{ type: 'codex.toggle' }, true],
      [{ type: 'back' }, false],
    ]);
  });
});

describe('keyboard adapter in the input slot', () => {
  it('dispatches intents and preventDefaults handled ones except back', () => {
    const target = new EventTarget();
    const handler = vi.fn(() => true);
    const slot = new InputAdapterSlot(handler);
    slot.add(createKeyboardAdapter({ target: target as unknown as Window }));

    const enter = key('Enter');
    target.dispatchEvent(enter);
    expect(handler).toHaveBeenLastCalledWith({ type: 'confirm' });
    expect(enter.defaultPrevented).toBe(true);

    const esc = key('Escape');
    target.dispatchEvent(esc);
    expect(handler).toHaveBeenLastCalledWith({ type: 'back' });
    expect(esc.defaultPrevented).toBe(false);

    slot.remove('keyboard');
    target.dispatchEvent(key('Enter'));
    expect(handler).toHaveBeenCalledTimes(2);
  });

  it('lets ignore and capture pre-empt everything but feedback capture', () => {
    const target = new EventTarget();
    const handler = vi.fn(() => true);
    const slot = new InputAdapterSlot(handler);
    let ignoring = false;
    slot.add(
      createKeyboardAdapter({
        target: target as unknown as Window,
        ignore: () => ignoring,
        capture: (e) => e.key === ' ',
      })
    );
    target.dispatchEvent(key(' '));
    expect(handler).not.toHaveBeenCalled();
    const f8 = key('F8');
    target.dispatchEvent(f8);
    expect(handler).toHaveBeenLastCalledWith({ type: 'feedback.capture' });
    expect(f8.defaultPrevented).toBe(true);
    ignoring = true;
    target.dispatchEvent(key('F8'));
    expect(handler).toHaveBeenCalledTimes(1);
  });
});

describe('dialogue choice primitives', () => {
  function choices(): { el: HTMLElement; clicks: number[] } {
    const el = document.createElement('div');
    const clicks: number[] = [];
    for (let i = 0; i < 3; i++) {
      const b = document.createElement('button');
      b.className = 'choice-line';
      b.addEventListener('click', () => clicks.push(i));
      el.appendChild(b);
    }
    document.body.appendChild(el);
    return { el, clicks };
  }

  it('selects, moves focus with wrap, and activates the focused choice', () => {
    const { el, clicks } = choices();
    expect(selectChoiceAt(el, 1)).toBe(true);
    expect(selectChoiceAt(el, 5)).toBe(false);
    expect(activateFocusedChoice(el)).toBe(false);
    expect(moveChoiceFocus(el, -1)).toBe(true); // nothing focused: wraps to the last
    expect(activateFocusedChoice(el)).toBe(true);
    expect(clicks).toEqual([1, 2]);
  });

  it('refuses a locked list', () => {
    const { el, clicks } = choices();
    el.classList.add('is-locked');
    expect(selectChoiceAt(el, 0)).toBe(false);
    expect(moveChoiceFocus(el, 1)).toBe(false);
    expect(clicks).toEqual([]);
  });
});

describe('playtest console dispatch', () => {
  it('forwards intents to the game dispatcher', () => {
    const store = { getState: () => ({ decodedMinigameTargets: [], decodedGrades: {}, prunedPersonas: [] }) };
    const host = { getActiveDevHandle: () => null };
    const sent: Intent[] = [];
    const api = createPlaytestConsole({
      store: store as unknown as StateStore,
      minigameHost: host as unknown as MinigameHostView,
      dispatch: (i) => {
        sent.push(i);
        return i.type === 'codex.toggle';
      },
    });
    expect(api.dispatch({ type: 'codex.toggle' }).ok).toBe(true);
    expect(api.dispatch({ type: 'back' }).ok).toBe(false);
    expect(sent).toEqual([{ type: 'codex.toggle' }, { type: 'back' }]);
    expect(api.help()).toContain('dispatch(intent)');
  });
});
