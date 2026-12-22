import { createKeyboardAdapter, isFormField, type InputAdapterSlot, type Intent } from '../input';
import type { ShellParts } from './composeShell';

/** Buttons and keys become intents here; nothing else listens for raw input (decision D4). */
export function bindShellEvents(p: ShellParts, adapters: InputAdapterSlot): void {
  const unlock = () => p.audio.unlock();
  window.addEventListener('pointerdown', unlock, { once: true });
  window.addEventListener('keydown', unlock, { once: true });

  p.root.querySelectorAll<HTMLElement>('.etched-action, .title-primary-cta').forEach((el) => {
    el.addEventListener('mouseenter', () => p.audio.playHoverTick());
  });

  const send = (intent: Intent) => () => {
    p.intents.dispatch(intent);
  };
  p.bootView.bindActions({
    onAdvancePrologue: send({ type: 'prologue.advance' }),
    onChoosePrologue: (index) => p.intents.dispatch({ type: 'prologue.choose', index }),
    onPrimaryAction: send({ type: 'title.primary' }),
    onConfirmNewRun: send({ type: 'run.new' }),
    onOpenSettings: send({ type: 'settings.open' }),
    onSelectShift: (shift) => p.intents.dispatch({ type: 'run.startFromShift', shift }),
  });

  const clickIntents: Array<[string, Intent]> = [
    ['#btn-settings', { type: 'settings.toggle' }],
    ['#btn-zoom-in', { type: 'sky.zoom', direction: 'in' }],
    ['#btn-zoom-out', { type: 'sky.zoom', direction: 'out' }],
    ['#btn-enter-inspect', { type: 'sky.inspectFocused' }],
    ['#btn-hold-auto-dive', { type: 'sky.holdAutoDive' }],
    ['#btn-archive-codex-hint', { type: 'codex.openArchiveHint' }],
    ['#btn-codex', { type: 'codex.toggle' }],
    ['#btn-future-close', { type: 'future.close' }],
    ['#btn-open-comms', { type: 'comms.open' }],
    ['#btn-comms-close', { type: 'comms.close' }],
    ['#btn-toast-open', { type: 'toast.open' }],
    ['#btn-toast-dismiss', { type: 'toast.dismiss' }],
    ['#btn-enter-dream', { type: 'dream.enter' }],
    ['#mg-btn-guide', { type: 'instrument.closeGuide' }],
  ];
  for (const [selector, intent] of clickIntents) {
    p.root.querySelector(selector)?.addEventListener('click', send(intent));
  }

  p.root.querySelector('#minigame-mount')?.addEventListener('pointerdown', send({ type: 'instrument.dismissBrief' }));
  p.root.querySelector('#reticle-brief')?.addEventListener('click', (e) => {
    if ((e.target as HTMLElement | null)?.closest('#btn-hold-auto-dive')) return;
    p.intents.dispatch({ type: 'instrument.dismissBrief' });
  });

  p.root.querySelector('#sky-psyche-whisper')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('.dialogue-target-link');
    if (!btn) return;
    e.stopPropagation();
    const targetId = btn.dataset.targetLink;
    if (targetId) p.intents.dispatch({ type: 'sky.focusTarget', targetId });
  });

  adapters.add(
    createKeyboardAdapter({
      ignore: (e) => Boolean(p.feedbackOverlay?.isOpen()) || isFormField(e.target),
      capture: (e) => {
        if (e.key === 'Escape' && (p.settingsView.isOpen() || p.codexView.isOpen())) {
          // Closing a modal resumes the instrument before its window listener runs.
          e.stopImmediatePropagation();
          p.intents.dispatch({ type: 'back' });
          return true;
        }
        return p.endgameCinema.handleKeyDown(e) ||
          p.hibernationInterlude.handleKeyDown(e) || p.dreamRitual.isActive();
      },
      onKeyUp: (e) => {
        p.endgameCinema.handleKeyUp(e);
      },
    })
  );
}
