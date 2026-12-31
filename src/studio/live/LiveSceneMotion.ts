import type { DreamCanvas } from '../../engine/DreamCanvas';
import type { CosmicStageRenderer } from '../visual/renderers/CosmicStageRenderer';
import type { LiveSectionId } from './liveGameDetector';
import type { LiveTuneConfig, OpeningAnimation } from './liveGameLooks';

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

export class LiveSceneMotion {
  private key = '';
  private frame = 0;
  private running: Animation[] = [];

  constructor(private readonly root: HTMLElement, private readonly dream: DreamCanvas) {}

  sync(
    section: LiveSectionId,
    cfg: LiveTuneConfig,
    cosmic: CosmicStageRenderer | null,
    cosmicHost: HTMLElement | null,
    replay = false,
  ): void {
    const key = section === 'opening' ? `opening:${cfg.openingAnimation}:${cfg.wakeDurationSec}`
      : section === 'title' ? ['title', cfg.titleSubject, cfg.titleAnimation].join(':') : '';
    if (!replay && key === this.key) return;
    const sameScene = this.key.startsWith(section + ':');
    this.key = key;
    this.dispose();
    cosmic?.resetOpeningAnimation();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (section === 'opening' && cfg.openingAnimation !== 'original') this.dream.setOpeningPreview(1);
      return;
    }
    if (section === 'opening') {
      if (cfg.openingAnimation === 'original') {
        if ((replay || sameScene) && !this.root.querySelector('#prologue-breath-panel.is-waking')) this.dream.setDrowsyPeek(true);
      } else {
        this.playWake(cfg.openingAnimation, cfg.wakeDurationSec);
      }
    } else if (section === 'title') {
      this.playTitle(cfg.titleAnimation, cosmic, cosmicHost, replay || sameScene);
    }
  }

  private playWake(mode: Exclude<OpeningAnimation, 'original'>, durationSec: number): void {
    const dur = Math.max(1.2, durationSec);
    const scale = dur / 3.2;
    const start = performance.now();
    const update = (now: number) => {
      const elapsed = (now - start) / 1000;
      const t = elapsed / scale;
      const progress = mode === 'focus'
        ? 0.18 + 0.82 * (1 - (1 - clamp(t / 3.2)) ** 2)
        : Math.max(0.03, clamp(t / 2.8)
          - 0.36 * Math.exp(-((t - 0.83) ** 2) / 0.018)
          - 0.46 * Math.exp(-((t - 1.62) ** 2) / 0.033));
      this.dream.setOpeningPreview(elapsed >= dur ? 1 : progress);
      this.frame = elapsed < dur ? requestAnimationFrame(update) : 0;
    };
    update(start);
  }

  private playTitle(
    mode: LiveTuneConfig['titleAnimation'],
    cosmic: CosmicStageRenderer | null,
    cosmicHost: HTMLElement | null,
    replay: boolean,
  ): void {
    const plate = this.root.querySelector<HTMLElement>('#title-overlay');
    if (!plate) return;
    const original = plate.getAnimations().find((animation) =>
      animation instanceof CSSAnimation && animation.animationName === 'arriveGlideUp');
    if (mode === 'original') {
      if (replay && original) {
        original.currentTime = 0;
        original.play();
      }
      return;
    }
    original?.finish();
    if (mode === 'bloom') cosmic?.replayColdStartBloom();
    if (mode === 'flare') cosmic?.triggerRelativisticFlare();
    if (mode === 'fade' || mode === 'bloom') {
      this.running.push(plate.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: mode === 'fade' ? 1000 : 2100,
        delay: mode === 'fade' ? 140 : 350,
        easing: 'ease-out',
        fill: 'backwards',
      }));
    }
    if (mode === 'iris') {
      const sky = this.root.querySelector<HTMLElement>('#optics-layer');
      for (const layer of [sky, cosmicHost]) {
        if (layer) this.running.push(layer.animate(
          [{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(74% at 50% 50%)' }],
          { duration: 1800, easing: 'cubic-bezier(.36,.02,.28,1)' },
        ));
      }
      this.running.push(plate.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 1200, delay: 450, fill: 'backwards', easing: 'ease-out',
      }));
    }
  }

  dispose(): void {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.dream.setOpeningPreview(null);
    this.running.forEach((animation) => animation.cancel());
    this.running = [];
  }
}
