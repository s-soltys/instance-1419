import { characters } from '../../../content';
import type { TimerApi } from '../../../engine/time/Sequencer';
import { formatInlineHighlights } from '../../views/DialogueFeedView';

export interface SkyWhisperRefs {
  box: HTMLElement | null;
  voice: HTMLElement | null;
  line: HTMLElement | null;
}

/**
 * The psyche whisper over the sky view. One timer serves both a delayed show and the auto-hide,
 * so showing any whisper cancels a pending one (same as before the split).
 */
export class SkyWhisper {
  constructor(
    private readonly refs: SkyWhisperRefs,
    private readonly timers: TimerApi
  ) {}

  /** Show `lineText` in `voiceId`'s voice; hide it after `autoHideMs` unless null. */
  show(voiceId: string, lineText: string, autoHideMs: number | null): void {
    const { box, voice, line } = this.refs;
    if (!box || !voice || !line) return;
    this.clearTimer();

    const charMeta = characters[voiceId];
    voice.textContent = charMeta?.displayName ?? voiceId.replace(/^psyche_/, '').toUpperCase();
    box.dataset.psycheVoice = voiceId;
    line.innerHTML = formatInlineHighlights(lineText);
    box.classList.remove('hidden');

    if (autoHideMs !== null && autoHideMs > 0) {
      this.timers.after('whisper', autoHideMs, () => this.hide());
    }
  }

  /** Run `fn` after `delayMs` on the whisper's timer, replacing whatever it held. */
  schedule(delayMs: number, fn: () => void): void {
    this.timers.after('whisper', delayMs, fn);
  }

  hide(): void {
    this.clearTimer();
    this.refs.box?.classList.add('hidden');
  }

  clearTimer(): void {
    this.timers.cancel('whisper');
  }
}
