import type { HudHeartbeatSnapshot, IMinigame } from '../../engine/minigames/types';
import { instrumentMark } from './instrumentMarks';

/** The same lens, pass indicator and field guide in the campaign and the studio. */
export function instrumentHeader(back: 'BACK' | 'RESET'): string {
  return `
    <div class="mg-top-hud">
      <div class="mg-top-left">
        <span class="mg-mark" aria-hidden="true"></span>
        <span class="mg-code-pill" id="mg-instrument-code"></span>
        <span class="mg-instrument-sub" id="mg-instrument-sub"></span>
        <span class="mg-title-inline" id="mg-instrument-title"></span>
      </div>
      <div class="mg-stage-group" aria-label="Stage progress">
        <span class="mg-stage-label" id="mg-stage-label" aria-live="polite"></span>
        <div class="mg-stage-pips" id="mg-stage-pips" aria-hidden="true">
          ${[1, 2, 3, 4].map(i => `<span class="mg-pip hidden" data-stage="${i}"></span>`).join('')}
        </div>
      </div>
      <div class="mg-top-right">
        <button class="mg-console-btn mg-guide-btn" id="mg-btn-guide" type="button" aria-controls="mg-field-guide-card" aria-expanded="false" title="Field Guide (?)" aria-label="Instrument Field Guide">Guide <kbd>?</kbd></button>
        <button class="mg-console-btn" id="mg-btn-close" type="button">${back}</button>
      </div>
    </div>
    <aside class="mg-field-guide-card hidden" id="mg-field-guide-card" aria-label="Instrument Field Guide">
      <div class="mg-guide-head">
        <strong id="mg-guide-title"></strong>
        <button class="mg-console-btn" id="mg-btn-guide-close" type="button">Close</button>
      </div>
      <p class="mg-guide-target-action hidden" id="mg-guide-target-action-wrap"><strong>Target</strong> <span id="mg-guide-target-action"></span></p>
      <p><strong>Goal</strong> <span id="mg-guide-goal"></span></p>
      <p><strong>Controls</strong> <span id="mg-guide-controls"></span></p>
      <p><strong>Principle</strong> <span id="mg-guide-principle"></span></p>
      <p><strong>Warmth</strong> <span id="mg-guide-warmth"></span></p>
    </aside>`;
}

export function fillInstrumentGuide(root: HTMLElement, mg: IMinigame, variant?: string, action = ''): void {
  const mark = root.querySelector('.mg-mark');
  if (mark) mark.innerHTML = instrumentMark(mg.id);
  const guide = mg.getFieldGuide?.();
  if (!guide) return;
  const set = (id: string, value: string) => {
    const el = root.querySelector('#mg-guide-' + id);
    if (el) el.textContent = value;
  };
  set('title', [mg.instrumentCode, guide.title, variant].filter(Boolean).join(' · '));
  set('target-action', action);
  root.querySelector('#mg-guide-target-action-wrap')?.classList.toggle('hidden', !action);
  set('principle', guide.physicalPrinciple);
  set('goal', guide.goalSummary);
  set('warmth', guide.warmthEffect);
  set('controls', window.matchMedia?.('(pointer: coarse)').matches ? guide.controlsTouch : guide.controlsDesktop);
}

export function setGuideOpen(root: HTMLElement, open: boolean): void {
  root.querySelector('#mg-field-guide-card')?.classList.toggle('hidden', !open);
  root.querySelector('#mg-btn-guide')?.setAttribute('aria-expanded', String(open));
  const helper = root.querySelector<HTMLButtonElement>('#mg-helper-btn');
  if (helper) helper.disabled = open;
}

export function renderPass(pips: HTMLElement[], label: HTMLElement | null, hud: HudHeartbeatSnapshot): void {
  if (label && label.textContent !== hud.stageLabel) {
    label.textContent = hud.stageLabel;
    label.classList.remove('is-stage-bump');
    void label.offsetWidth;
    label.classList.add('is-stage-bump');
  }
  for (const pip of pips) {
    const n = Number(pip.dataset.stage);
    pip.classList.toggle('hidden', n > (hud.stageCount ?? 3));
    pip.classList.toggle('done', n < hud.stageIndex);
    pip.classList.toggle('active', n === hud.stageIndex);
    if (n === hud.stageIndex) {
      // Engine telemetry includes earlier passes, but each exposure mark has its own origin.
      const current = hud.stageProgress * (hud.stageCount ?? 3) - (n - 1);
      const percent = Math.max(0, Math.min(100, Math.round(current * 100)));
      pip.style.setProperty('--pass-fill', percent + '%');
    }
  }
}
