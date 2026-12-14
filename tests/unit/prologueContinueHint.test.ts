import { describe, expect, it } from 'vitest';
import { uiCopy } from '../../src/content';
import { BootView } from '../../src/ui/views/BootView';

// Daily pitch 2026-12-15 "continue-hint": the wake wording belongs to the wake-up screen only.
describe('prologue continue hint', () => {
  function mount(): { root: HTMLElement; view: BootView } {
    const root = document.createElement('div');
    root.innerHTML = `
      <div id="prologue-breath-panel"><span id="prologue-breath-hint"></span></div>
      <div id="prologue-choices"></div>`;
    return { root, view: new BootView(root) };
  }

  it('keeps the wake hint on the standby screen', () => {
    const { root, view } = mount();
    view.populate();
    expect(root.querySelector('#prologue-breath-hint')?.textContent).toBe(uiCopy.prologue.advanceHint);
  });

  it('uses a neutral hint on the Continue bar once awake', () => {
    const { root, view } = mount();
    view.renderPrologueControls({ continueLabel: 'Continue' });
    const hint = root.querySelector('#btn-prologue-continue .prologue-key-hint')?.textContent ?? '';
    expect(hint).toBe(uiCopy.prologue.continueHint);
    expect(hint).not.toMatch(/WAKE/i);
  });
});
