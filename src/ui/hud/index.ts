import { combineBindings, type Binding, type Subscribable } from '../kit/bind';
import type { GameState } from '../../engine/StateStore';
import type { CodexView } from '../views/CodexView';
import { bindCodexBadge } from './codexBadge';
import { bindDriftFlag } from './driftFlag';
import { bindHorizonArc } from './horizonArc';
import { bindStageFlags } from './stageFlags';
import { bindSurveyDots, type SurveyDotsDeps } from './surveyDots';
import { bindVernierReadout } from './vernierReadout';
import { bindWarmthFilament } from './warmthFilament';

export { MIN_WAVE, MAX_WAVE, wavelengthBandName } from './vernierReadout';

export interface HudRefs {
  stage: HTMLElement | null;
  warmthPill: HTMLElement | null;
  warmthFill: HTMLElement | null;
  warmthQual: HTMLElement | null;
  horizonArcHud: HTMLElement | null;
  horizonArcFill: SVGCircleElement | null;
  surveyDots: HTMLElement | null;
  driftFlag: HTMLElement | null;
  codexUnreadDot: HTMLElement | null;
  archiveCodexHint: HTMLElement | null;
  vernierNeedle: HTMLElement | null;
  waveLabel: HTMLElement | null;
  vernierTrack: HTMLElement | null;
}

export interface HudDeps extends SurveyDotsDeps {
  codexView: Pick<CodexView, 'syncState'>;
}

/** Mounts the shared HUD chrome that is a pure function of game state. */
export function mountHud(store: Subscribable<GameState>, refs: HudRefs, deps: HudDeps): Binding {
  return combineBindings([
    bindStageFlags(store, refs.stage),
    bindWarmthFilament(store, { pill: refs.warmthPill, fill: refs.warmthFill, qualifier: refs.warmthQual }),
    bindHorizonArc(store, { hud: refs.horizonArcHud, fill: refs.horizonArcFill }),
    bindSurveyDots(store, refs.surveyDots, deps),
    bindDriftFlag(store, refs.driftFlag),
    bindCodexBadge(store, deps.codexView, { unreadDot: refs.codexUnreadDot, archiveHint: refs.archiveCodexHint }),
    bindVernierReadout(store, { needle: refs.vernierNeedle, label: refs.waveLabel, track: refs.vernierTrack }),
  ]);
}
