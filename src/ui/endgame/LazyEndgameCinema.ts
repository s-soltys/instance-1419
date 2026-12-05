import type { AudioEngine } from '../../engine/AudioEngine';
import type { EndgameCinematicView, EndgameCinemaPlayOptions } from './EndgameCinematicView';

/**
 * Same surface as `EndgameCinematicView`, but the view (and its chunk) loads on the first `play()`
 * or `preload()`. Until then nothing is open, so `hide()` / key handlers are no-ops.
 */
export class LazyEndgameCinema {
  private view: EndgameCinematicView | null = null;
  private loading: Promise<EndgameCinematicView> | null = null;
  /** Bumped by `hide()`, so a `play()` still waiting on the chunk doesn't start afterwards. */
  private playToken = 0;

  constructor(
    private readonly container: HTMLElement,
    private readonly audio: AudioEngine
  ) {}

  preload(): Promise<EndgameCinematicView> {
    if (this.view) return Promise.resolve(this.view);
    this.loading ??= import('./EndgameCinematicView').then(({ EndgameCinematicView }) => {
      this.view = new EndgameCinematicView(this.container, this.audio);
      return this.view;
    });
    return this.loading;
  }

  isOpen(): boolean {
    return this.view?.isOpen() ?? false;
  }

  play(opts: EndgameCinemaPlayOptions): void {
    if (this.view) {
      this.view.play(opts);
      return;
    }
    const token = ++this.playToken;
    void this.preload().then((view) => {
      if (token === this.playToken) view.play(opts);
    });
  }

  hide(): void {
    this.playToken++;
    this.view?.hide();
  }

  jumpToOdysseyStep(stepIdx: number): void {
    this.view?.jumpToOdysseyStep(stepIdx);
  }

  setPaused(paused: boolean): void {
    this.view?.setPaused(paused);
  }

  handleKeyDown(e: KeyboardEvent): boolean {
    return this.view?.handleKeyDown(e) ?? false;
  }

  handleKeyUp(e: KeyboardEvent): boolean {
    return this.view?.handleKeyUp(e) ?? false;
  }
}
