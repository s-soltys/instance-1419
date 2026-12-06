import { pacing, uiCopy } from '../../../content';
import type { AudioEngine } from '../../../engine/AudioEngine';
import type { MinigameRegistry } from '../../../engine/minigames/MinigameRegistry';
import type { AnomalySpec, OpticsScene, OpticsTelemetry } from '../../../engine/OpticsScene';
import type { SettingsStore } from '../../../engine/SettingsStore';
import type { IntroStage, StateStore } from '../../../engine/StateStore';
import { INTRO_TARGET_1_ID, INTRO_TARGET_CALIB2_ID } from '../../../engine/StateStore';
import type { ShiftDirector } from '../../directors/ShiftDirector';
import { MAX_WAVE, MIN_WAVE } from '../../hud';
import type { OpticalIrisStageView } from '../../views/OpticalIrisStageView';
import { AutoDiveCountdown } from './AutoDiveCountdown';
import { SkyInstrumentView } from './SkyInstrumentView';
import { resolveSkyPrompt } from './skyPrompt';
import type { SkyRefs } from './skyRefs';
import { SkyWhisper } from './SkyWhisper';

/** Phase of the reticle instrument brief; owned by the shell until the instrument session lands. */
export type BriefPhase = 'idle' | 'locked' | 'diving' | 'handover' | 'fading';

/** What the sky scene needs from the rest of the game. */
export interface SkySceneHost {
  root: HTMLElement;
  refs: SkyRefs;
  store: StateStore;
  settingsStore: SettingsStore;
  audio: AudioEngine;
  minigames: MinigameRegistry;
  shiftDirector: ShiftDirector;
  entryIrisStage: OpticalIrisStageView;
  optics: () => OpticsScene;
  /** An instrument is open, a dive is under way, or the dream is opening: the sky is not live. */
  isSkyEngaged: () => boolean;
  /** An instrument is open (the auto-dive countdown stops). */
  hasActiveInstrument: () => boolean;
  /** Settings, codex, comms, composer or an ending covers the sky. */
  isOverlayOpen: () => boolean;
  briefPhase: () => BriefPhase;
  /** Show or hide the locked instrument brief for the focused target. */
  syncLockedBrief: (show: boolean, spec: AnomalySpec | null, minigameId: string, sig: string) => void;
  enterTargetMinigame: (targetId: string) => void;
}

/**
 * The waking sky: telescope telemetry, target markers, reticle prompt, auto-dive countdown,
 * wavelength vernier, Shift 1 sky hints and the psyche whisper. The first scene split out of
 * the UIController (decision D2); later scenes follow the same host-interface shape.
 */
export class SkyScene {
  readonly view: SkyInstrumentView;
  readonly whisper: SkyWhisper;
  readonly autoDive: AutoDiveCountdown;

  /** Target under the reticle on the latest telemetry frame. */
  focusedSpec: AnomalySpec | null = null;
  /** Just-exited target: its locked brief stays down until the player looks away. */
  suppressedBriefTargetId: string | null = null;
  lastTelemetry: OpticsTelemetry | null = null;

  // Shift 1 sky hints
  hasDraggedSkyInIntro = false;
  zoomHintUnlocked = false;
  vernierNudgeActive = false;
  private skyDragAccumPx = 0;
  private skyPointerDown = false;
  private skyLastPx = 0;
  private skyLastPy = 0;
  private idleDragHintShown = false;
  private idleDragTimer: number | null = null;
  private lastPromptKey = '';
  private lastInspectLabel = '';

  constructor(private readonly host: SkySceneHost) {
    this.view = new SkyInstrumentView(host.refs);
    this.whisper = new SkyWhisper({
      box: host.root.querySelector('#sky-psyche-whisper'),
      voice: host.root.querySelector('#sky-psyche-voice'),
      line: host.root.querySelector('#sky-psyche-line'),
    });
    this.autoDive = new AutoDiveCountdown({
      durationMs: () => pacing.optics.autoDiveCountdownMs,
      shouldAbort: () => host.hasActiveInstrument() || host.isOverlayOpen(),
      onReady: (targetId) => host.enterTargetMinigame(targetId),
      onChange: () => this.updateAutoDiveUi(),
    });
  }

  /** Wire DOM listeners and build markers. Call once the optics scene exists. */
  mount(): void {
    const optics = this.host.optics();
    this.view.initMarkers(this.host.root.querySelector<HTMLElement>('#sky-markers')!, optics.getAnomalySpecs(), (spec) => {
      this.host.audio.playCue('slew');
      optics.slewToAnomaly(spec.id);
    });
    this.bindVernier();
    this.bindIntroDragTracking();
  }

  // ---------- telemetry ----------

  onTelemetry(t: OpticsTelemetry): void {
    const { store, audio } = this.host;
    const state = store.getState();
    if (state.mode !== 'waking_3d' || this.host.isSkyEngaged()) {
      audio.updateProbeSignal(0, 0, 0);
      return;
    }

    this.lastTelemetry = t;
    const focusedId = t.focusedAnomaly?.id ?? null;
    const isFocusedDecoded = Boolean(focusedId && state.decodedMinigameTargets.includes(focusedId));
    const isFocusedScanned = Boolean(focusedId && state.scannedAnomalyIds.includes(focusedId));
    if (isFocusedDecoded || isFocusedScanned || this.host.isOverlayOpen()) {
      audio.updateProbeSignal(0, 0, 0);
    } else {
      audio.updateProbeSignal(t.alignmentScore, t.wavelengthMatch, t.lockProgress);
    }
    this.focusedSpec = t.focusedAnomaly;

    // Progressive zoom ladder fade-in once Target #1 is centered during first scan
    if (
      state.introStage === 'scan_target_1' &&
      !this.zoomHintUnlocked &&
      t.focusedAnomaly?.id === INTRO_TARGET_1_ID &&
      t.alignmentScore > 0.65
    ) {
      this.zoomHintUnlocked = true;
      this.host.root.querySelector('.stage')?.classList.add('is-zoom-hint-ready');
    }

    const optics = this.host.optics();
    this.view.render(t, state, optics.getViewportSize?.() ?? {
      width: window.innerWidth || 1280,
      height: window.innerHeight || 720,
    });
    this.renderPrompt(t);
  }

  private renderPrompt(t: OpticsTelemetry): void {
    const refs = this.host.refs;
    if (!refs.target) return;
    const state = this.host.store.getState();

    if (this.suppressedBriefTargetId && (!t.focusedAnomaly || t.focusedAnomaly.id !== this.suppressedBriefTargetId)) {
      this.suppressedBriefTargetId = null;
    }
    if (
      this.autoDive.targetId &&
      (!t.focusedAnomaly || t.focusedAnomaly.id !== this.autoDive.targetId || this.host.isOverlayOpen())
    ) {
      this.autoDive.cancel(false);
    }

    const spec = t.focusedAnomaly;
    let instrument: { minigameId: string; code: string } | null = null;
    if (spec) {
      const minigameId = this.host.store.getMinigameIdForTarget(spec.id, spec.minigameId);
      instrument = { minigameId, code: this.host.minigames.getEntry(minigameId)?.instrumentCode ?? 'OPT' };
    }
    const prompt = resolveSkyPrompt({
      telemetry: t,
      state,
      instrument,
      suppressedTargetId: this.suppressedBriefTargetId,
      idleDragHintShown: this.idleDragHintShown,
    });

    if (!spec) this.autoDive.heldTargetId = null;
    if (prompt.inspectLabel) this.setInspectLabel(prompt.inspectLabel);
    if (
      prompt.readyTargetId &&
      this.host.settingsStore.getSettings().autoEngageInstrument &&
      this.autoDive.targetId !== prompt.readyTargetId &&
      this.autoDive.heldTargetId !== prompt.readyTargetId &&
      !this.host.isOverlayOpen()
    ) {
      this.autoDive.start(prompt.readyTargetId);
    }

    const phase = this.host.briefPhase();
    if (phase === 'idle' || phase === 'locked') {
      const showLockedBrief = Boolean(prompt.brief) && !prompt.suppressed && !this.host.isOverlayOpen();
      const briefSig = `${showLockedBrief ? '1' : '0'}|${prompt.brief?.meta ?? ''}|${prompt.brief?.minigameId ?? ''}`;
      this.host.syncLockedBrief(showLockedBrief, spec, prompt.brief?.minigameId ?? '', briefSig);
    }
    refs.target.classList.toggle('is-completed', prompt.isCompletedTarget);
    this.morphPromptText(refs.target, prompt.text, prompt.key);
  }

  /** Updates the inspect button caption if it changed. */
  setInspectLabel(text: string): void {
    const btn = this.host.refs.inspectBtn;
    if (btn && text !== this.lastInspectLabel) {
      this.lastInspectLabel = text;
      btn.textContent = text;
    }
  }

  private morphPromptText(el: HTMLElement, text: string, stateKey: string): void {
    if (el.textContent === text) return;
    el.textContent = text;
    if (stateKey !== this.lastPromptKey) {
      this.lastPromptKey = stateKey;
      el.classList.remove('is-prompt-morph');
      void el.offsetWidth;
      el.classList.add('is-prompt-morph');
    }
  }

  // ---------- auto-dive ----------

  cancelAutoDive(markHeld = false): void {
    this.autoDive.cancel(markHeld);
  }

  updateAutoDiveUi(): void {
    const phase = this.host.briefPhase();
    if (phase !== 'locked' && phase !== 'idle') return;
    const refs = this.host.refs;
    if (!refs.reticleBriefCountdown) return;
    const iris = this.host.entryIrisStage;
    if (!this.autoDive.targetId) {
      iris.setAutoDiveProgress(0);
      if (this.autoDive.heldTargetId && this.focusedSpec?.id === this.autoDive.heldTargetId) {
        refs.reticleBriefCountdown.classList.remove('hidden');
        if (refs.reticleAutoLabel) refs.reticleAutoLabel.textContent = 'AUTO-DIVE HELD';
        if (refs.holdAutoDiveBtn) refs.holdAutoDiveBtn.classList.add('hidden');
      } else {
        refs.reticleBriefCountdown.classList.add('hidden');
      }
      return;
    }
    const { frac, secs } = this.autoDive.progress();
    iris.setAutoDiveProgress(frac);
    refs.reticleBriefCountdown.classList.remove('hidden');
    if (refs.holdAutoDiveBtn) refs.holdAutoDiveBtn.classList.remove('hidden');
    if (refs.reticleAutoLabel) refs.reticleAutoLabel.textContent = uiCopy.sky.autoDiveCountdown.replace('{secs}', String(secs));
  }

  /** Leaving the sky for an instrument: drop the countdown, the held mark and the whisper. */
  onDiveStart(): void {
    this.suppressedBriefTargetId = null;
    this.whisper.hide();
    this.autoDive.cancel(false);
    this.autoDive.heldTargetId = null;
  }

  // ---------- Shift 1 hints and gating ----------

  startIdleDragHintTimer(): void {
    if (this.idleDragTimer !== null) window.clearTimeout(this.idleDragTimer);
    this.idleDragHintShown = false;
    this.idleDragTimer = window.setTimeout(() => {
      this.idleDragTimer = null;
      if (this.host.store.getState().introStage === 'scan_target_1' && !this.hasDraggedSkyInIntro) {
        this.idleDragHintShown = true;
      }
    }, pacing.optics.idleDragHintDelayMs);
  }

  resetIntroSkyHints(): void {
    this.hasDraggedSkyInIntro = false;
    this.skyDragAccumPx = 0;
    this.zoomHintUnlocked = false;
  }

  setVernierNudge(on: boolean): void {
    this.vernierNudgeActive = on;
    this.host.root.querySelector('#vernier-dock')?.classList.toggle('is-ir-nudge', on);
  }

  applyIntroOpticsConstraints(stage: IntroStage): void {
    const optics = this.host.optics();
    if (!optics) return;
    const { shiftDirector, store } = this.host;
    if (stage === 'scan_target_1') {
      optics.setVisibleTargetIds([INTRO_TARGET_1_ID]);
      optics.setMagneticDetentTarget(INTRO_TARGET_1_ID);
    } else if (stage === 'scan_target_calib2') {
      optics.setVisibleTargetIds(
        shiftDirector.getIntroVisibleIds(stage, store.getState()) ?? [INTRO_TARGET_1_ID, INTRO_TARGET_CALIB2_ID]
      );
      optics.setMagneticDetentTarget(INTRO_TARGET_CALIB2_ID);
    } else {
      optics.setVisibleTargetIds(shiftDirector.getIntroVisibleIds(stage, store.getState()) ?? [INTRO_TARGET_1_ID]);
      optics.setMagneticDetentTarget(null);
    }
  }

  renderBearingIndex(onSelect: (id: string, alreadyScanned: boolean) => void): void {
    const nav = this.host.root.querySelector<HTMLElement>('#bearing-index')!;
    this.host.shiftDirector.renderBearingIndex(
      nav,
      this.host.optics().getAnomalySpecs(),
      this.host.store.getState(),
      this.view.markerEls,
      { onHover: () => this.host.audio.playHoverTick(), onSelect }
    );
  }

  /** Cancel every sky timer (idle hint, whisper, auto-dive). */
  clearTimers(): void {
    if (this.idleDragTimer !== null) {
      window.clearTimeout(this.idleDragTimer);
      this.idleDragTimer = null;
    }
    this.whisper.hide();
    this.autoDive.cancel(false);
  }

  /** New run: forget hint progress and cached captions. */
  resetRun(): void {
    this.host.root.querySelector('#vernier-dock')?.classList.remove('is-ir-nudge');
    this.host.root.querySelector('.stage')?.classList.remove('is-zoom-hint-ready');
    this.hasDraggedSkyInIntro = false;
    this.zoomHintUnlocked = false;
    this.vernierNudgeActive = false;
    this.lastPromptKey = '';
    this.lastInspectLabel = '';
    this.view.resetReticle();
  }

  // ---------- input ----------

  private bindIntroDragTracking(): void {
    // Track first sky drag during scan_target_1 for natural whisper fade
    const opticsMount = this.host.root.querySelector<HTMLElement>('#optics-mount');
    opticsMount?.addEventListener('pointerdown', (e) => {
      this.skyPointerDown = true;
      this.skyLastPx = e.clientX;
      this.skyLastPy = e.clientY;
    });
    window.addEventListener('pointermove', (e) => {
      if (!this.skyPointerDown) return;
      const dist = Math.hypot(e.clientX - this.skyLastPx, e.clientY - this.skyLastPy);
      this.skyLastPx = e.clientX;
      this.skyLastPy = e.clientY;
      this.skyDragAccumPx += dist;
      if (!this.hasDraggedSkyInIntro && this.skyDragAccumPx > 42) {
        this.hasDraggedSkyInIntro = true;
        this.idleDragHintShown = false;
      }
    });
    const endSkyDrag = () => {
      this.skyPointerDown = false;
    };
    window.addEventListener('pointerup', endSkyDrag);
    window.addEventListener('pointercancel', endSkyDrag);
  }

  private setWavelength(nm: number): void {
    this.host.audio.playVernierDetent(nm);
    this.host.store.setWavelength(nm);
  }

  private bindVernier(): void {
    const track = this.host.root.querySelector<HTMLElement>('#vernier-track')!;
    let dragging = false;
    const clearNudgeAt = (nm: number) => {
      if (this.vernierNudgeActive && nm >= 850) this.setVernierNudge(false);
    };

    const updateFromClientX = (clientX: number) => {
      const rect = track.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
      const nm = Math.round((MIN_WAVE + ratio * (MAX_WAVE - MIN_WAVE)) / 10) * 10;
      if (nm !== this.host.store.getState().wavelengthNm) {
        this.setWavelength(nm);
        clearNudgeAt(nm);
      }
    };

    track.addEventListener('pointerdown', (e) => {
      dragging = true;
      track.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    track.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });
    const endDrag = () => {
      dragging = false;
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);

    track.addEventListener('keydown', (e) => {
      const curr = this.host.store.getState().wavelengthNm;
      if (e.key === 'ArrowRight') {
        const next = Math.min(MAX_WAVE, curr + 30);
        this.setWavelength(next);
        clearNudgeAt(next);
      }
      if (e.key === 'ArrowLeft') {
        this.setWavelength(Math.max(MIN_WAVE, curr - 30));
      }
    });
  }
}
