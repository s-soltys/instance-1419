// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { bindSlice, combineBindings } from '../../src/ui/kit/bind';
import { StateStore } from '../../src/engine/StateStore';
import { bindDriftFlag } from '../../src/ui/hud/driftFlag';
import { bindVernierReadout, wavelengthBandName } from '../../src/ui/hud/vernierReadout';
import { bindWarmthFilament } from '../../src/ui/hud/warmthFilament';

function tinyStore<S>(initial: S) {
  let state = initial;
  const listeners = new Set<(s: S) => void>();
  return {
    getState: () => state,
    subscribe(l: (s: S) => void) {
      listeners.add(l);
      l(state);
      return () => listeners.delete(l);
    },
    set(next: S) {
      state = next;
      listeners.forEach((l) => l(state));
    },
  };
}

describe('bindSlice', () => {
  it('renders on subscribe, then only when the slice changes', () => {
    const store = tinyStore({ a: 1, b: 1 });
    const render = vi.fn();
    bindSlice(store, (s) => s.a, render);
    expect(render).toHaveBeenCalledTimes(1);
    store.set({ a: 1, b: 2 });
    expect(render).toHaveBeenCalledTimes(1);
    store.set({ a: 2, b: 2 });
    expect(render).toHaveBeenCalledTimes(2);
    expect(render).toHaveBeenLastCalledWith(2, { a: 2, b: 2 });
  });

  it('refresh forces a render and dispose stops updates', () => {
    const store = tinyStore({ a: 1 });
    const render = vi.fn();
    const binding = combineBindings([bindSlice(store, (s) => s.a, render)]);
    binding.refresh();
    expect(render).toHaveBeenCalledTimes(2);
    binding.dispose();
    store.set({ a: 5 });
    expect(render).toHaveBeenCalledTimes(2);
  });
});

describe('HUD bindings', () => {
  it('warmth filament follows humanity without numbers', () => {
    const store = new StateStore();
    const pill = document.createElement('div');
    const fill = document.createElement('div');
    const qualifier = document.createElement('span');
    bindWarmthFilament(store, { pill, fill, qualifier });
    expect(pill.dataset.band).toBeTruthy();
    store.devPatch({ humanity: 20 });
    expect(pill.dataset.band).toBe('low');
    expect(fill.style.width).toBe('20%');
    expect(qualifier.textContent).not.toMatch(/\d/);
  });

  it('drift flag shows at elevated drift', () => {
    const store = new StateStore();
    const flag = document.createElement('div');
    flag.classList.add('hidden');
    bindDriftFlag(store, flag);
    store.devPatch({ chaosDrift: 10 });
    expect(flag.classList.contains('hidden')).toBe(true);
    store.devPatch({ chaosDrift: 40 });
    expect(flag.classList.contains('hidden')).toBe(false);
  });

  it('vernier readout labels the band', () => {
    const store = new StateStore();
    const label = document.createElement('span');
    bindVernierReadout(store, { needle: null, label, track: null });
    store.devPatch({ wavelengthNm: 500 });
    expect(label.textContent).toBe(`${wavelengthBandName(500)} · 500 nm`);
    expect(wavelengthBandName(1500)).toBe('MID-IR');
  });
});
