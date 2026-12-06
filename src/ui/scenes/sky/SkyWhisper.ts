import { characters } from '../../../content';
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
  private timer: number | null = null;

  constructor(private readonly refs: SkyWhisperRefs) {}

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
      this.timer = window.setTimeout(() => {
        this.timer = null;
        this.hide();
      }, autoHideMs);
    }
  }

  /** Run `fn` after `delayMs` on the whisper's timer, replacing whatever it held. */
  schedule(delayMs: number, fn: () => void): void {
    this.clearTimer();
    this.timer = window.setTimeout(() => {
      this.timer = null;
      fn();
    }, delayMs);
  }

  hide(): void {
    this.clearTimer();
    this.refs.box?.classList.add('hidden');
  }

  clearTimer(): void {
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }
}
