import { defaultHintLadder, HintCoach } from '../../../engine/minigames/core/hintCoach';
import type { HudHeartbeatSnapshot, IMinigame, InstrumentHint } from '../../../engine/minigames/types';

const TICK_MS = 250;

export interface InstrumentHintSource {
  /** The live instrument, or null when none is up. */
  activeMinigame: () => IMinigame | null;
  /** Briefing hold or modal pause: stalled time does not accumulate. */
  isHeld: () => boolean;
  isTouch: () => boolean;
  onHintShown?: (minigameId: string, stage: number, hint: InstrumentHint, stalledSec: number) => void;
}

/**
 * Renders the hint coach's current rung under the instrument cue line. Heartbeats are
 * signature-diffed (they stop when nothing changes, which is exactly when a player is stuck), so
 * stalled time is measured on its own timer from the last heartbeat seen.
 */
export class InstrumentHintView {
  private coach: HintCoach | null = null;
  private lastHud: HudHeartbeatSnapshot | null = null;
  private timer: number | null = null;
  private shownText = '';

  constructor(
    private readonly el: HTMLElement | null,
    private readonly source: InstrumentHintSource
  ) {}

  /** Start coaching the instrument that just mounted. */
  start(mg: IMinigame): void {
    this.stop();
    const guideLadder = defaultHintLadder(mg.getFieldGuide?.(), this.source.isTouch());
    this.coach = new HintCoach((stage) => {
      const own = mg.getHints?.(stage);
      return own && own.length > 0 ? own : guideLadder;
    });
    this.timer = window.setInterval(() => this.tick(), TICK_MS);
  }

  onHeartbeat(hud: HudHeartbeatSnapshot): void {
    this.lastHud = hud;
  }

  stop(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    this.coach = null;
    this.lastHud = null;
    this.render('');
  }

  private tick(): void {
    const coach = this.coach;
    const hud = this.lastHud;
    const mg = this.source.activeMinigame();
    if (!coach || !mg) return;
    if (!hud || this.source.isHeld()) {
      coach.pause();
      return;
    }
    const { hint, changed } = coach.observe(hud.stageIndex, hud.stageProgress, performance.now() / 1000);
    if (changed && hint) this.source.onHintShown?.(mg.id, hud.stageIndex, hint, coach.getStalledSec());
    this.render(hint?.text ?? '');
  }

  private render(text: string): void {
    if (!this.el || text === this.shownText) return;
    this.shownText = text;
    this.el.textContent = text;
    this.el.classList.toggle('hidden', text.length === 0);
    if (text) {
      this.el.classList.remove('is-prompt-morph');
      void this.el.offsetWidth;
      this.el.classList.add('is-prompt-morph');
    }
  }
}
