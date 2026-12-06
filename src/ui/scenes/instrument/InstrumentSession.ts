import type { AudioEngine } from '../../../engine/AudioEngine';
import type { MinigameRegistry } from '../../../engine/minigames/MinigameRegistry';
import type { CosmicPlateId } from '../../../engine/minigames/types';
import type { AnomalySpec, OpticsScene } from '../../../engine/OpticsScene';
import type { StateStore } from '../../../engine/StateStore';
import type { TargetShowcaseScene } from '../../../engine/TargetShowcaseScene';
import type { TelemetryLogger } from '../../../engine/TelemetryLogger';
import type { VoiceEngine } from '../../../engine/voice/VoiceEngine';
import { isColdBand } from '../../../engine/warmthBand';
import { getInstrumentSchematic } from '../../InstrumentSchematics';
import type { TransitionDirector } from '../../TransitionDirector';
import type { MinigameHostView } from '../../views/MinigameHostView';
import type { OpticalIrisStageView } from '../../views/OpticalIrisStageView';
import { getScaleLabel } from '../sky/scaleGlyphs';
import type { BriefPhase } from '../sky/SkyScene';
import type { SkyRefs } from '../sky/skyRefs';
import { InstrumentHintView } from './InstrumentHintView';

/** What an instrument session needs from the rest of the game. */
export interface InstrumentSessionHost {
  root: HTMLElement;
  refs: SkyRefs;
  store: StateStore;
  audio: AudioEngine;
  voice: VoiceEngine;
  minigames: MinigameRegistry;
  minigameHost: MinigameHostView;
  transitions: TransitionDirector;
  telemetry: TelemetryLogger;
  entryIrisStage: OpticalIrisStageView;
  optics: () => OpticsScene;
  showcase: () => TargetShowcaseScene;
  /** Sky side of the hand-off. */
  sky: {
    onDiveStart: () => void;
    setInspectLabel: (text: string) => void;
    setSuppressedBriefTarget: (targetId: string | null) => void;
  };
  /** Close comms surfaces and cancel pending comms before a dive. */
  quietSurfacesForDive: () => void;
  /** Back on the sky, at the pull-back midpoint (decoded set already updated in the store). */
  onReturnMidpoint: (decodedSpec: AnomalySpec | null) => void;
  /** Pull-back finished: the flow decides what happens next. */
  onReturned: (decodedSpec: AnomalySpec | null) => void;
}

/**
 * One instrument run, for any of the 21 registered instruments: reticle brief, iris dive,
 * minigame host launch, hint coaching, result and pull-back to the sky (decision D6).
 */
export class InstrumentSession {
  /** Target whose instrument is open (set at the dive midpoint). */
  activeTargetId: string | null = null;
  isDiving = false;
  /** Set by the host when the instrument decodes its target, read on exit. */
  lastDecodedSpec: AnomalySpec | null = null;
  /** While true, the host's exit requests destroy the instrument without a pull-back. */
  suppressPullback = false;
  briefPhase: BriefPhase = 'idle';

  private briefHandoverTimer: number | null = null;
  private briefFadeTimer: number | null = null;
  private lastReticleBriefSig = '';
  private lastInspectHidden: boolean | null = null;
  readonly hints: InstrumentHintView;

  constructor(private readonly host: InstrumentSessionHost) {
    this.hints = new InstrumentHintView(host.root.querySelector<HTMLElement>('#mg-hint-line'), {
      activeMinigame: () => host.minigameHost.getActiveMinigame(),
      isHeld: () => host.minigameHost.isHeld(),
      isTouch: () => window.matchMedia?.('(pointer: coarse)').matches ?? false,
      onHintShown: (minigameId, stage, hint, stalledSec) => {
        host.telemetry.record('instrument_hint', host.store.getState(), {
          minigameId,
          stage,
          stalledSec: Math.round(stalledSec),
          text: hint.text,
        });
      },
    });
    host.minigameHost.setHeartbeatListener((hud) => this.hints.onHeartbeat(hud));
    host.minigameHost.setExitRequestCallback((preserveDecoded, decodedSpec) => {
      if (this.activeTargetId !== null && !this.suppressPullback) {
        this.exit(decodedSpec, preserveDecoded);
      } else {
        host.minigameHost.destroy(preserveDecoded);
      }
    });
  }

  /** The minigame host's live instrument changed (null when it went away). */
  onActiveInstrumentChanged(minigameId: string | null): void {
    const mg = minigameId ? this.host.minigameHost.getActiveMinigame() : null;
    if (mg) this.hints.start(mg);
    else this.hints.stop();
  }

  /** Run `fn` with exit requests turned into a plain destroy (no pull-back). */
  withPullbackSuppressed<T>(fn: () => T): T {
    this.suppressPullback = true;
    try {
      return fn();
    } finally {
      this.suppressPullback = false;
    }
  }

  /** Destroy the instrument without a pull-back. */
  destroyQuietly(): void {
    this.withPullbackSuppressed(() => this.host.minigameHost.destroy());
  }

  /** Drop the instrument and every dive flag (dev jumps, dream entry, new run). */
  tearDown(): void {
    this.destroyQuietly();
    this.isDiving = false;
    this.activeTargetId = null;
  }

  resetRun(): void {
    this.tearDown();
    this.lastDecodedSpec = null;
    this.lastReticleBriefSig = '';
  }

  // ---------- reticle brief ----------

  clearBriefTransitionTimers(): void {
    if (this.briefHandoverTimer !== null) {
      window.clearTimeout(this.briefHandoverTimer);
      this.briefHandoverTimer = null;
    }
    if (this.briefFadeTimer !== null) {
      window.clearTimeout(this.briefFadeTimer);
      this.briefFadeTimer = null;
    }
  }

  hideBrief(): void {
    this.clearBriefTransitionTimers();
    this.briefPhase = 'idle';
    this.lastReticleBriefSig = '';
    this.lastInspectHidden = true;
    this.host.entryIrisStage.hide();
    const refs = this.host.refs;
    if (refs.reticleBrief) {
      refs.reticleBrief.classList.add('hidden');
      delete refs.reticleBrief.dataset.briefPhase;
      delete refs.reticleBrief.dataset.minigameId;
    }
    refs.inspectBtn?.classList.add('hidden');
  }

  /** Brief phase is handover/fading (and optionally diving) on a live instrument: drop it. */
  dismissBrief(opts: { includeDiving: boolean; requireActive: boolean }): boolean {
    if (opts.requireActive && this.activeTargetId === null) return false;
    const p = this.briefPhase;
    if (p !== 'handover' && p !== 'fading' && !(opts.includeDiving && p === 'diving')) return false;
    this.hideBrief();
    this.host.minigameHost.setBriefingHold(false);
    return true;
  }

  private populateBrief(spec: AnomalySpec, chosenMgId: string): void {
    const refs = this.host.refs;
    if (!refs.reticleBrief) return;
    const scaleLabel = getScaleLabel(spec.scaleClass);
    const distLabel = spec.distanceLabel ?? spec.bandName;
    const sch = getInstrumentSchematic(chosenMgId);
    const entry = this.host.minigames.getEntry(chosenMgId);
    const code = entry?.instrumentCode ?? chosenMgId.toUpperCase();
    const verb = spec.actionVerb ?? 'CALIBRATE';
    if (refs.reticleBriefMeta) refs.reticleBriefMeta.textContent = `${scaleLabel} · ${distLabel} · ${code}`;
    if (refs.reticleBriefTitle) refs.reticleBriefTitle.textContent = spec.label;
    if (refs.reticleBriefWhy) refs.reticleBriefWhy.textContent = spec.preScanBrief?.whyNow ?? spec.subtitle;
    if (refs.reticleBriefGoal) refs.reticleBriefGoal.textContent = `GOAL · ${sch.goalWord}`;
    if (refs.reticleBriefHow) refs.reticleBriefHow.textContent = sch.howToPlay;
    this.host.sky.setInspectLabel(`${verb} · ${code} [SPACE] ▸`);
    refs.reticleBrief.dataset.minigameId = chosenMgId;
    this.host.entryIrisStage.show({
      mode: 'entry',
      minigameId: chosenMgId,
      phase: 'locked',
      accentTone: isColdBand(this.host.store.getState().humanity) ? 'cold' : 'warm',
      autoDiveProgress: 0,
    });
  }

  /** Locked-brief half of the reticle, driven by the sky prompt each telemetry frame. */
  syncLockedBrief(show: boolean, spec: AnomalySpec | null, minigameId: string, briefSig: string, onShown: () => void): void {
    const refs = this.host.refs;
    if (refs.reticleBrief && briefSig !== this.lastReticleBriefSig) {
      this.lastReticleBriefSig = briefSig;
      if (show && spec) {
        this.briefPhase = 'locked';
        this.populateBrief(spec, minigameId);
        refs.reticleBrief.dataset.briefPhase = 'locked';
        refs.reticleBrief.classList.remove('hidden');
        onShown();
      } else {
        this.briefPhase = 'idle';
        this.host.entryIrisStage.hide();
        refs.reticleBrief.classList.add('hidden');
        delete refs.reticleBrief.dataset.briefPhase;
        delete refs.reticleBrief.dataset.minigameId;
      }
    }
    const nextInspectHidden = !show;
    if (refs.inspectBtn && nextInspectHidden !== this.lastInspectHidden) {
      this.lastInspectHidden = nextInspectHidden;
      refs.inspectBtn.classList.toggle('hidden', nextInspectHidden);
    }
  }

  // ---------- enter / exit ----------

  enter(targetId: string, overrideMinigameId?: string, iterationIndex?: number): void {
    const { store, minigameHost, audio } = this.host;
    if (!overrideMinigameId && (this.isDiving || this.activeTargetId !== null)) return;
    if (overrideMinigameId && this.isDiving) return;
    const optics = this.host.optics();
    const spec = optics.getAnomalySpecs().find((a) => a.id === targetId);
    if (!spec) return;
    const state = store.getState();
    if (!overrideMinigameId && state.decodedMinigameTargets.includes(spec.id)) return;

    this.isDiving = true;
    this.host.quietSurfacesForDive();
    this.host.sky.onDiveStart();
    this.clearBriefTransitionTimers();
    audio.updateProbeSignal(0, 0, 0);
    this.host.voice.stop();
    this.destroyQuietly();

    const chosenId = overrideMinigameId ?? store.getMinigameIdForTarget(spec.id, spec.minigameId);
    const entry = this.host.minigames.getEntry(chosenId);
    const resolvedIter = iterationIndex ?? spec.preferredVariantIndex;
    const refs = this.host.refs;
    const iris = this.host.entryIrisStage;

    // Snap Zeiss iris shutter arcs cleanly inward (520ms) then fade (320ms) right before optical_dive midpoint (850ms)
    this.populateBrief(spec, chosenId);
    if (refs.reticleBrief) {
      this.briefPhase = 'diving';
      this.lastReticleBriefSig = '';
      refs.reticleBrief.classList.remove('hidden');
      delete refs.reticleBrief.dataset.briefPhase;
      void refs.reticleBrief.offsetWidth;
      refs.reticleBrief.dataset.briefPhase = 'diving';
    }
    iris.triggerDive(chosenId);
    refs.reticleBriefCountdown?.classList.add('hidden');
    refs.holdAutoDiveBtn?.classList.add('hidden');
    this.briefHandoverTimer = window.setTimeout(() => {
      this.briefHandoverTimer = null;
      if (this.briefPhase !== 'diving') return;
      this.briefPhase = 'fading';
      iris.setPhase('fading');
      if (refs.reticleBrief) refs.reticleBrief.dataset.briefPhase = 'fading';
      this.briefFadeTimer = window.setTimeout(() => {
        this.briefFadeTimer = null;
        if (this.briefPhase === 'fading') this.hideBrief();
      }, 320);
    }, 520);

    // Preload dynamic JS chunk + plate image during optical_dive so frame 1 is live
    void minigameHost.preload(chosenId, resolvedIter, spec.plateId as CosmicPlateId | undefined);

    audio.playCue('iris_dive');
    optics.triggerTransitionDive?.(spec.id);

    this.host.transitions.play({
      kind: 'optical_dive',
      label: `${entry?.instrumentCode ?? chosenId.toUpperCase()} · ${entry?.title ?? spec.label}`,
      skippable: false,
      tone: isColdBand(state.humanity) ? 'cold' : 'warm',
      fromSelector: '#optics-layer',
      toSelector: '#minigame-layer',
      onMidpoint: () => {
        this.activeTargetId = spec.id;
        this.lastDecodedSpec = null;
        store.engageTarget(spec.id);

        this.host.showcase().enterTarget(spec, store.getState().opticalFidelity);
        this.withPullbackSuppressed(() => {
          void minigameHost.launch(
            spec,
            chosenId,
            (decodedSpec) => {
              this.lastDecodedSpec = decodedSpec;
            },
            { iterationIndex: resolvedIter, briefingHoldMs: 900 }
          );
        });
      },
      onComplete: () => {
        this.isDiving = false;
        if (this.activeTargetId !== null) optics.setActive(false);
        minigameHost.setBriefingHold(false);
        this.hideBrief();
      },
    });
  }

  exit(decodedSpec: AnomalySpec | null, preserveDecoded = true): void {
    const { store } = this.host;
    const resolvedDecoded = decodedSpec ?? this.lastDecodedSpec;
    this.host.sky.setSuppressedBriefTarget(resolvedDecoded?.id ?? this.activeTargetId);
    this.isDiving = false;
    this.activeTargetId = null;
    this.lastDecodedSpec = null;
    this.hideBrief();

    this.host.audio.playCue('iris_pullback');
    this.host.transitions.play({
      kind: 'optical_pullback',
      label: 'RETURNING TO SKY APERTURE…',
      tone: isColdBand(store.getState().humanity) ? 'cold' : 'warm',
      fromSelector: '#minigame-layer',
      toSelector: '#optics-layer',
      onMidpoint: () => {
        const optics = this.host.optics();
        optics.setAmbientDrift(false);
        optics.triggerPullbackArrival?.();
        store.disengageTarget();
        this.host.onReturnMidpoint(resolvedDecoded);
        optics.setDecodedTargetIds?.(new Set(store.getState().decodedMinigameTargets), resolvedDecoded?.id);
      },
      onComplete: () => {
        this.host.minigameHost.destroy(preserveDecoded);
        const showcase = this.host.showcase();
        showcase.setMinigameBackdropMode(null);
        showcase.setActive(false);
        this.host.onReturned(resolvedDecoded);
      },
    });
  }
}
