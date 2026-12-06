/**
 * Selector bindings: the UI's one way to react to game state.
 *
 * `bindSlice` subscribes to a store, derives a slice with `select`, and calls `render`
 * only when that slice changes (by `equals`, default `Object.is`). Slices that are
 * arrays or objects should select a string signature, or pass a custom `equals`.
 */
export interface Subscribable<S> {
  subscribe(listener: (state: S) => void): () => void;
  getState(): S;
}

export interface Binding {
  /** Stop listening. */
  dispose(): void;
  /** Re-render from the current state even if the slice did not change. */
  refresh(): void;
}

const UNSET = Symbol('unset');

export function bindSlice<S, T>(
  store: Subscribable<S>,
  select: (state: S) => T,
  render: (slice: T, state: S) => void,
  equals: (a: T, b: T) => boolean = Object.is
): Binding {
  let last: T | typeof UNSET = UNSET;
  const run = (state: S, force: boolean): void => {
    const next = select(state);
    if (!force && last !== UNSET && equals(last, next)) return;
    last = next;
    render(next, state);
  };
  const unsubscribe = store.subscribe((state) => run(state, false));
  return {
    dispose: unsubscribe,
    refresh: () => run(store.getState(), true),
  };
}

/** Group several bindings so a view can dispose or refresh them together. */
export function combineBindings(bindings: Binding[]): Binding {
  return {
    dispose: () => bindings.forEach((b) => b.dispose()),
    refresh: () => bindings.forEach((b) => b.refresh()),
  };
}
