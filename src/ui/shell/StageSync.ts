import { characters, shiftsData } from '../../content';
import { getMandateStatus } from '../../engine/flow/shiftRules';
import type { GameMode, GameState } from '../../engine/StateStore';
import { syncDreamRegister } from '../scenes/dream/dreamHud';
import { speakerLabel } from '../kit/dialogueText';
import type { DevAnomalyOverride, ShellParts } from './composeShell';

const CHAR_MAP = characters;

/**
 * Pushes store state into layers, renderers, the dream HUD and the music director. Each block
 * keeps a signature so a store update only touches what changed.
 */
export class StageSync {
  private lastScannedSig = '';
  private lastDecodedSig = '';
  private lastIntroStageSig = '';
  private lastShiftGateSig = -1;
  private lastMode: GameMode = 'boot';
  private lastVisSig = '';
  private lastDreamRegSig = '';
  private lastOverseerBaySig = '';
  private lastMgProfileSig = '';
  private lastDreamCaptionSig = '';
  private lastOpticsParamSig = '';
  private lastOpticsDecodedSig = '';
  private lastOpticsFidelity = -1;
  private lastDreamStateSig = '';
  private lastDreamAnomalySig = '';
  private lastAudioMoodSig = '';
  private lastMusicCtxSig = '';
  devAnomalyOverride: DevAnomalyOverride | null = null;

  constructor(
    private readonly p: ShellParts,
    private readonly renderBearingIndex: () => void
  ) {}

  invalidateVisibility(): void {
    this.lastVisSig = '';
  }

  /** The decoded set was just pushed to the optics (instrument pull-back). */
  markDecodedSynced(): void {
    this.lastOpticsDecodedSig = this.p.store.getState().decodedMinigameTargets.join('|');
  }

  resetRun(): void {
    this.lastOpticsDecodedSig = '';
    this.lastDreamAnomalySig = '';
  }

  setDevAnomalyOverride(
    override: { fractalStage: number; skyShellCoverage: number; dreamCrackBleed: number } | null
  ): void {
    this.devAnomalyOverride = override;
    this.lastOpticsParamSig = '';
    this.lastDreamAnomalySig = '';
    this.sync(this.p.store.getState());
  }

  private syncHumanityRegister(s: GameState): void {
    syncDreamRegister(
      {
        humanityReg: this.p.shellRefs.humanityReg,
        regBandLabel: this.p.shellRefs.regBandLabel,
        regFill: this.p.shellRefs.regFill,
        dreamRibbon: this.p.shellRefs.dreamRibbon,
      },
      s,
      this.p.store,
      (nextPersonaId) => {
        this.p.audio.playCue('tick');
        const updated = this.p.store.getState();
        this.p.r.dream.setState(
          updated.humanity,
          updated.prunedPersonas.includes(nextPersonaId),
          updated.overseerAuditActive,
          nextPersonaId,
          'base'
        );
      }
    );
  }

  modeToSelector(mode: GameMode): string {
    switch (mode) {
      case 'boot':
        return '#boot-screen';
      case 'waking_3d':
        return this.p.instrument.activeTargetId ? '#minigame-layer' : '#optics-layer';
      case 'dream_2d':
      case 'ending':
        return '#dream-layer';
    }
  }

  private syncLayerVisibility(el: HTMLElement | null, isCurrent: boolean): void {
    if (!el) return;
    if (isCurrent) {
      el.classList.remove('hidden', 'is-leaving');
      delete el.dataset.leaveKind;
      delete el.dataset.leaveTone;
    } else if (!el.classList.contains('is-leaving')) {
      el.classList.add('hidden');
    }
  }

  sync(state: GameState): void {
    this.p.telemetry.observeMode(state);
    const refs = this.p.shellRefs;

    const scannedSig = state.scannedAnomalyIds.join('|');
    const decodedSig = state.decodedMinigameTargets.join('|');

    // Sync background layers cleanly (keeping live DreamCanvas or OpticsScene alive behind boot overlay,
    // while keeping TargetShowcaseScene lazy until a 3D-backdrop minigame launches!)
    const bootVisual = this.p.bootView.getVisualMode();
    const isBoot = state.mode === 'boot';
    const isMinigame = state.mode === 'waking_3d' && this.p.instrument.activeTargetId !== null;
    const bootUsesDream = isBoot && (bootVisual === 'breath' || bootVisual === 'prologue_assistant');
    const bootUsesWakeup = isBoot && (bootVisual === 'prologue_wakeup' || bootVisual === 'prologue_handoff');
    const bootUsesOptics =
      isBoot && (bootVisual === 'title' || (bootUsesWakeup && this.p.wakeupCanvas.getPhase() === 'anim_aperture'));
    const activeDreamSubmode = state.mode === 'dream_2d' ? this.p.dreamCtl.dreamSubmode : 'dialogue';
    const visSig = `${state.mode}|${bootVisual}|${bootUsesWakeup ? this.p.wakeupCanvas.getPhase() : ''}|${isMinigame ? 1 : 0}|${activeDreamSubmode}`;
    const visChanged = visSig !== this.lastVisSig;

    if (visChanged) {
      this.lastVisSig = visSig;
      this.syncLayerVisibility(refs.bootScreen, isBoot);
      this.syncLayerVisibility(refs.opticsLayer, (state.mode === 'waking_3d' && !isMinigame) || bootUsesOptics);
      this.syncLayerVisibility(refs.minigameLayer, isMinigame);
      this.syncLayerVisibility(refs.dreamLayer, state.mode === 'dream_2d' || bootUsesDream);
      if (refs.dreamLayer) {
        refs.dreamLayer.dataset.dreamSubmode = activeDreamSubmode;
      }
      this.p.sky.view.updateTrackHeight();

      this.p.r.optics.setActive((state.mode === 'waking_3d' && !isMinigame) || bootUsesOptics);
      if (!isMinigame) {
        this.p.r.showcase.setActive(false);
      }
      const showDreamCloud = state.mode === 'dream_2d' && activeDreamSubmode === 'cloud';
      const showDreamCanvas = (state.mode === 'dream_2d' && activeDreamSubmode === 'dialogue') || bootUsesDream;
      if (bootUsesDream) {
        this.p.r.dream.setState(
          this.p.prologue.prologueCalibHumanity,
          false,
          false,
          'phantom_upload_witness',
          this.p.prologue.prologueTableau,
          false
        );
      }
      this.p.r.dream.setActive(showDreamCanvas);
      this.p.dreamWorld.setActive(showDreamCloud);
      this.p.wakeupCanvas.setActive(bootUsesWakeup);
      if (state.mode !== 'waking_3d') {
        this.p.instrument.hideBrief();
      }
      if (!showDreamCloud) {
        this.p.dreamCtl.hideDreamCloudFlashToast();
      }
    }

    if (state.mode === 'dream_2d' && activeDreamSubmode === 'cloud') {
      this.p.dreamCtl.configureDreamWorldFromState(state);
    }

    if (state.introStage !== this.lastIntroStageSig || state.shift !== this.lastShiftGateSig) {
      this.lastIntroStageSig = state.introStage;
      this.lastShiftGateSig = state.shift;
      this.p.sky.applyIntroOpticsConstraints(state.introStage);
      this.renderBearingIndex();
    }

    if (state.mode === 'waking_3d' && this.lastMode !== 'waking_3d') {
      this.p.comms.scheduleProactiveComms();
    }
    this.lastMode = state.mode;

    const activePersona = state.activeDreamPersonaId || 'phantom_spouse';
    const personaPruned = state.prunedPersonas.includes(activePersona);

    if (state.mode === 'dream_2d') {
      const dreamRegSig = `${state.humanity}|${state.maxHumanity}|${activePersona}|${personaPruned ? 1 : 0}|${(state.dreamVisitedRoomsThisShift ?? []).join(',')}`;
      if (visChanged || dreamRegSig !== this.lastDreamRegSig) {
        this.lastDreamRegSig = dreamRegSig;
        this.syncHumanityRegister(state);
      }

      const dreamCaptionSig = `${state.overseerAuditActive ? 1 : 0}|${activePersona}|${state.maxHumanity}`;
      if (visChanged || dreamCaptionSig !== this.lastDreamCaptionSig) {
        this.lastDreamCaptionSig = dreamCaptionSig;
        const personaMeta = CHAR_MAP[activePersona] ?? CHAR_MAP.phantom_spouse;
        refs.dreamRibbon?.classList.toggle('audit-active', state.overseerAuditActive);
        refs.dreamCaption?.classList.toggle('audit-mode', state.overseerAuditActive);
        if (refs.dreamCaption) {
          refs.dreamCaption.textContent = state.overseerAuditActive
            ? 'OVERSEER · AUDIT ACTIVE'
            : speakerLabel(personaMeta, state.maxHumanity);
        }
      }
    }

    if (refs.overseerPanel && !refs.overseerPanel.classList.contains('hidden')) {
      const ovSig = `${state.humanity}|${state.maxHumanity}|${state.overseerDesynced ? 1 : 0}|${state.crudeSmileyForced ? 1 : 0}`;
      if (ovSig !== this.lastOverseerBaySig) {
        this.lastOverseerBaySig = ovSig;
        this.p.dreamCtl.updateOverseerHeaderGlyph(state);
      }
    }

    const enterDreamBtn = this.p.root.querySelector<HTMLButtonElement>('#btn-enter-dream');
    if (enterDreamBtn && state.mode === 'waking_3d') {
      const mandate = getMandateStatus(this.p.store, state);
      const nextLabel = mandate.canTransmitCapstone
        ? 'TRANSMIT CARRIER ▸'
        : state.introStage === 'complete' && !mandate.mandateMet
          ? `SLEEP · ${mandate.requiredDone} OF ${mandate.requiredTotal} TARGETS`
          : 'SLEEP · ENTER DREAM';
      if (enterDreamBtn.textContent !== nextLabel) {
        enterDreamBtn.textContent = nextLabel;
      }
      enterDreamBtn.classList.toggle(
        'is-gated',
        state.introStage === 'complete' && !mandate.mandateMet
      );
    }

    const mgProfileSig = `${state.humanity}|${state.opticalFidelity.toFixed(2)}|${state.chaosDrift}|${state.overseerSuspicion}`;
    if (mgProfileSig !== this.lastMgProfileSig) {
      this.lastMgProfileSig = mgProfileSig;
      this.p.instrument.withPullbackSuppressed(() =>
        this.p.minigameHost.updateSignalProfile(state.humanity, state.opticalFidelity)
      );
    }

    const shiftDef = shiftsData.shifts.find((sh) => sh.shift === state.shift) ?? shiftsData.shifts[0];
    const fractalStage =
      this.devAnomalyOverride?.fractalStage ??
      shiftDef?.anomalyPhase?.fractalStage ??
      shiftDef?.fractalStage ??
      state.shift;
    const anomalyBleed = shiftDef?.anomalyPhase?.skyShellOpacity ?? 0;
    const skyShellCoverage =
      this.devAnomalyOverride?.skyShellCoverage ?? shiftDef?.anomalyPhase?.skyShellCoverage ?? 0;
    const dreamCrackBleed =
      this.devAnomalyOverride?.dreamCrackBleed ?? shiftDef?.anomalyPhase?.dreamCrackBleed ?? 0;
    const guideAlpha = shiftDef?.skyRevealTier?.constellationGuideAlpha ?? 0.3;

    const opticsParamSig = `${state.wavelengthNm}|${state.opticalFidelity.toFixed(2)}|${state.anomalyProgress}|${state.shift}|${fractalStage}|${anomalyBleed.toFixed(2)}|${skyShellCoverage.toFixed(2)}|${state.humanity}`;
    if (opticsParamSig !== this.lastOpticsParamSig) {
      this.lastOpticsParamSig = opticsParamSig;
      this.p.r.optics.setParameters(
        state.wavelengthNm,
        state.opticalFidelity,
        state.anomalyProgress,
        state.shift,
        fractalStage,
        anomalyBleed,
        skyShellCoverage,
        guideAlpha,
        state.humanity
      );
    }

    if (decodedSig !== this.lastOpticsDecodedSig) {
      this.lastOpticsDecodedSig = decodedSig;
      this.p.r.optics.setDecodedTargetIds?.(new Set(state.decodedMinigameTargets));
    }

    if (state.opticalFidelity !== this.lastOpticsFidelity) {
      this.lastOpticsFidelity = state.opticalFidelity;
      this.p.r.showcase.setOpticalFidelity(state.opticalFidelity);
    }

    const dreamAnomalySig = `${state.anomalyProgress}|${fractalStage}|${dreamCrackBleed.toFixed(2)}`;
    if (dreamAnomalySig !== this.lastDreamAnomalySig) {
      this.lastDreamAnomalySig = dreamAnomalySig;
      this.p.r.dream.setAnomalyState?.(state.anomalyProgress, fractalStage, dreamCrackBleed);
    }

    const dreamStateSig = `${state.humanity}|${state.maxHumanity}|${personaPruned ? 1 : 0}|${state.overseerAuditActive ? 1 : 0}|${activePersona}`;
    if (!bootUsesDream && dreamStateSig !== this.lastDreamStateSig) {
      this.lastDreamStateSig = dreamStateSig;
      this.p.r.dream.setMaxHumanity?.(state.maxHumanity);
      this.p.r.dream.setState(
        state.humanity,
        personaPruned,
        state.overseerAuditActive,
        activePersona
      );
    }

    this.syncAudioMusic(state);

    if (scannedSig !== this.lastScannedSig || decodedSig !== this.lastDecodedSig) {
      this.lastScannedSig = scannedSig;
      this.lastDecodedSig = decodedSig;
      this.renderBearingIndex();
    }
  }

  syncAudioMusic(state: GameState): void {
    const bootVisual = this.p.bootView.getVisualMode();
    const bootUsesDream =
      state.mode === 'boot' && (bootVisual === 'breath' || bootVisual === 'prologue_assistant');
    const effectiveMode: GameMode = bootUsesDream ? 'dream_2d' : state.mode;

    const moodSig = `${effectiveMode}|${state.humanity}|${state.overseerAuditActive ? 1 : 0}|${state.wavelengthNm}`;
    if (moodSig !== this.lastAudioMoodSig) {
      this.lastAudioMoodSig = moodSig;
      this.p.audio.updateMood(effectiveMode, state.humanity, state.overseerAuditActive, state.wavelengthNm);
    }
    const activeMgId = this.p.minigameHost.getActiveMinigameId();
    const activePersona = bootUsesDream
      ? 'phantom_upload_witness'
      : state.activeDreamPersonaId || 'phantom_spouse';
    const musicSig = `${effectiveMode}|${state.humanity}|${state.overseerAuditActive ? 1 : 0}|${state.overseerSuspicion}|${state.chaosDrift}|${state.shift}|${activeMgId ?? ''}|${activePersona}|${state.prunedPersonas.join('|')}|${state.endingId ?? ''}`;
    if (musicSig !== this.lastMusicCtxSig) {
      this.lastMusicCtxSig = musicSig;
      this.p.audio.syncMusicContext({
        mode: effectiveMode,
        humanity: state.humanity,
        overseerAuditActive: state.overseerAuditActive,
        overseerSuspicion: state.overseerSuspicion,
        chaosDrift: state.chaosDrift,
        shift: state.shift,
        activeMinigameId: activeMgId,
        activePersonaId: activePersona,
        prunedPersonas: state.prunedPersonas,
        endingId: state.endingId,
      });
    }
  }
}
