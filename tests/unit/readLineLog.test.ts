import { afterEach, describe, expect, it, vi } from 'vitest';
import { ReadLineLog } from '../../src/engine/ReadLineLog';
import { keyToIntent } from '../../src/ui/input';

function memoryStorage() {
  const data = new Map<string, unknown>();
  return {
    data,
    loadState: <T>(key: string) => (data.has(key) ? (data.get(key) as T) : null),
    saveState: <T>(key: string, value: T) => {
      data.set(key, value);
      return true;
    },
  };
}

describe('ReadLineLog', () => {
  afterEach(() => vi.useRealTimers());

  it('remembers read lines across instances once flushed', () => {
    vi.useFakeTimers();
    const storage = memoryStorage();
    const log = new ReadLineLog(storage);
    log.markRead('pro_ast_open_1');
    log.markRead(undefined);
    expect(log.has('pro_ast_open_1')).toBe(true);
    expect(log.has(undefined)).toBe(false);
    vi.advanceTimersByTime(2000);
    expect(new ReadLineLog(storage).has('pro_ast_open_1')).toBe(true);
  });

  it('maps S to the skip-read intent', () => {
    expect(keyToIntent({ key: 's', altKey: false, shiftKey: false })).toEqual({ type: 'dialogue.skipRead' });
    expect(keyToIntent({ key: 'S', altKey: false, shiftKey: true })).toEqual({ type: 'dialogue.skipRead' });
  });
});
