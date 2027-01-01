import { anomalies, minigamesData, shiftsData } from '../../content';
import { resolveDreamKnotForPersona } from '../../engine/flow/shiftRules';
import type { EndingId, MinigameGradeTier, ProofDossierEntry } from '../../engine/StateStore';
import type { AppShell } from '../../ui/shell/AppShell';
import type { WakeupAnimPhase } from '../../ui/views/WakeupBriefingCanvas';
import { findMinigameViewEntry } from '../minigames/views/minigameViewCatalog';
import {
  ALL_LIVE_SCENES,
  buildAreaUrl,
  buildSceneUrl,
  DREAM_PREVIEW_PERSONAS,
  findAreaSpec,
  findSceneByContext,
  findSceneSpec,
  keyMatchesScene,
  keyToAreaId,
  keyToSceneId,
  LIVE_AREAS,
  parseAreaParam,
  parseSceneUrl,
  scenesForType,
  sectionToAreaId,
  type EndingSceneMode,
  type LiveAreaId,
  type LiveAreaSpec,
  type LiveSceneSpec,
} from './liveSceneCatalog';

export {
  ALL_LIVE_SCENES,
  buildAreaUrl,
  buildSceneUrl,
  DREAM_PREVIEW_PERSONAS,
  findAreaSpec,
  findSceneByContext,
  findSceneSpec,
  keyMatchesScene,
  keyToAreaId,
  keyToSceneId,
  LIVE_AREAS,
  parseAreaParam,
  parseSceneUrl,
  scenesForType,
  sectionToAreaId,
  type EndingSceneMode,
  type LiveAreaId,
  type LiveAreaSpec,
  type LiveSceneSpec,
};

export interface JumpToAreaOptions {
  shift?: number;
  briefingPhase?: WakeupAnimPhase;
  personaId?: string;
  pruned?: boolean;
}

const ANOMALY_BY_ID = new Map(anomalies.map((a) => [a.id, a]));
const MINIGAME_META = new Map(
  minigamesData.minigames.map((m) => [
    m.id,
    { instrumentCode: m.instrumentCode, physicalPrinciple: m.physicalPrinciple },
  ]),
);
const SWEET_SPOT_OPTIONALS = [
  'carina_rift_nebula',
  'fomalhaut_glare_well',
  'asterism_drift_01',
  'compact_binary_scale',
  'einstein_cross_quasar',
];

function buildDossier(targetIds: string[]): {
  decodedGrades: Record<string, MinigameGradeTier>;
  proofFragments: string[];
  proofDossier: ProofDossierEntry[];
} {
  const decodedGrades: Record<string, MinigameGradeTier> = {};
  const proofFragments: string[] = [];
  const proofDossier: ProofDossierEntry[] = [];
  for (const tid of targetIds) {
    const spec = ANOMALY_BY_ID.get(tid);
    if (!spec) continue;
    const mgMeta = MINIGAME_META.get(spec.minigameId);
    const fragId = `proof_${spec.id}`;
    decodedGrades[spec.id] = 'clean';
    proofFragments.push(fragId);
    proofDossier.push({
      id: fragId,
      targetId: spec.id,
      instrumentCode: mgMeta?.instrumentCode ?? 'OPT',
      title: spec.label,
      principle: mgMeta?.physicalPrinciple ?? spec.postScanEcho?.dossierFinding ?? spec.description,
      snippet: spec.postScanEcho?.dossierFinding ?? spec.description,
      grade: 'clean',
    });
  }
  return { decodedGrades, proofFragments, proofDossier };
}

/**
 * Jumps the real playable Instance-1419 AppShell straight to any of the 9 scene types
 * and 62 specific scenes/minigames without altering game logic or shipping studio code in release builds.
 */
export class LiveAreaNavigator {
  constructor(private readonly ui: AppShell) {}

  private haltAllSurfaces(): void {
    const p = this.ui.parts;
    p.timers.cancelAll();
    p.dialogueFeed.clearReplyBeatTimer();
    p.prologue.clearTimers();
    p.sky.clearTimers();
    p.comms.cancelProactiveTimer();
    p.dreamCtl.clearTimers();
    p.voice.stop();
    p.instrument.isDiving = false;
    p.instrument.activeTargetId = null;
    p.instrument.tearDown();
    p.instrument.hideBrief();
    p.minigameHost.setPaused(false);
    p.r.showcase.setMinigameBackdropMode(null);
    p.r.showcase.setActive(false);
    const mgOverlay = p.root.querySelector<HTMLElement>('#minigame-overlay');
    if (mgOverlay) {
      mgOverlay.classList.add('hidden');
      delete mgOverlay.dataset.minigameId;
    }
    p.comms.closeSiblingComms();
    p.comms.hideCommsToast();
    const commsPanel = p.root.querySelector<HTMLElement>('#comms-panel');
    if (commsPanel) delete commsPanel.dataset.ltCommsKnot;
    p.root.querySelector('#future-panel')?.classList.add('hidden');
    p.dreamCtl.hideOverseerPanel();
    p.wakeupCanvas.setActive(false);
    p.hibernationInterlude.hide();
    p.endgameCinema.hide();
    p.endingView.hide();
    p.signalComposerView.close();
    p.dreamWorld.setActive(false);
    p.r.dream.setActive(false);
  }

  private applyEndgameState(preset: 'sweet_spot' | 'cold_complete' | 'whole_incomplete'): EndingId {
    const p = this.ui.parts;
    const allRequired = shiftsData.shifts.flatMap((sh) => sh.requiredTargets);
    const reqThrough5 = shiftsData.shifts.filter((sh) => sh.shift <= 5).flatMap((sh) => sh.requiredTargets);

    const cfg = preset === 'cold_complete'
      ? {
          humanity: 22,
          maxHumanity: 36,
          prunedPersonas: ['phantom_spouse', 'phantom_younger_self', 'phantom_parent', 'phantom_afternoon_stranger'],
          anomalyProgress: 96,
          opticalFidelity: 0.96,
          primarySiblingH: 76,
          secondarySiblingFound: true,
          targetIds: anomalies.map((a) => a.id),
          endingId: 'ending_cold_complete' as EndingId,
          variant: 'cold_complete' as const,
        }
      : preset === 'whole_incomplete'
        ? {
            humanity: 90,
            maxHumanity: 90,
            prunedPersonas: [],
            anomalyProgress: 56,
            opticalFidelity: 0.55,
            primarySiblingH: 26,
            secondarySiblingFound: false,
            targetIds: [...new Set([...reqThrough5, 'epoch_trajectory_seam'])],
            endingId: 'ending_whole_incomplete' as EndingId,
            variant: 'incomplete' as const,
          }
        : {
            humanity: 72,
            maxHumanity: 72,
            prunedPersonas: ['phantom_afternoon_stranger'],
            anomalyProgress: 84,
            opticalFidelity: 0.72,
            primarySiblingH: 48,
            secondarySiblingFound: true,
            targetIds: [...new Set([...allRequired, ...SWEET_SPOT_OPTIONALS])],
            endingId: 'ending_sweet_spot' as EndingId,
            variant: 'warm_complete' as const,
          };

    const { decodedGrades, proofFragments, proofDossier } = buildDossier(cfg.targetIds);
    p.store.devPatch({
      shift: 6,
      mode: 'waking_3d',
      introStage: 'complete',
      activeTargetId: null,
      overseerAuditActive: false,
      elapsedRealYears: 27.5,
      scannedAnomalyIds: [...cfg.targetIds],
      decodedMinigameTargets: [...cfg.targetIds],
      decodedGrades,
      proofFragments,
      proofDossier,
      dreamPersonaCache: ['phantom_spouse', 'phantom_younger_self', 'phantom_parent', 'phantom_afternoon_stranger'],
      prunedPersonas: cfg.prunedPersonas,
      humanity: cfg.humanity,
      maxHumanity: cfg.maxHumanity,
      opticalFidelity: cfg.opticalFidelity,
      anomalyProgress: cfg.anomalyProgress,
      primarySiblingH: cfg.primarySiblingH,
      secondarySiblingFound: cfg.secondarySiblingFound,
      wavelengthNm: 1460,
      composedSignal: null,
      endingId: cfg.endingId,
      endingVariant: cfg.variant,
    });
    return cfg.endingId;
  }

  jumpToScene(sceneId: string, opts: JumpToAreaOptions = {}): LiveSceneSpec | undefined {
    const spec = findSceneSpec(sceneId);
    if (!spec) return undefined;
    const p = this.ui.parts;

    // Instant phase switches when already inside the Overseer briefing
    if (
      spec.typeId === 'overseer' &&
      spec.briefingPhase &&
      p.store.getState().mode === 'boot' &&
      p.bootView.getVisualMode() === 'prologue_wakeup'
    ) {
      p.wakeupCanvas.setPhase(spec.briefingPhase);
      p.voice.stop();
      return spec;
    }

    this.haltAllSurfaces();

    switch (spec.id) {
      case 'opening': {
        p.prologue.enterPrologueBreath();
        p.store.devPatch({ mode: 'boot', introStage: 'prologue', activeTargetId: null, overseerAuditActive: false });
        return spec;
      }
      case 'intake': {
        p.prologue.startPrologueAssistant();
        p.store.devPatch({ mode: 'boot', introStage: 'prologue', activeTargetId: null, overseerAuditActive: false });
        p.voice.stop();
        return spec;
      }
      case 'overseer_handoff': {
        p.root.querySelector('#optics-layer')?.classList.add('hidden');
        p.root.querySelector('#dream-layer')?.classList.add('hidden');
        p.r.optics.setAmbientDrift(false);
        p.r.optics.setActive(false);
        p.r.dream.setActive(false);
        p.wakeupCanvas.setPhase('anim_handoff_static');
        p.wakeupCanvas.setActive(true);
        p.bootView.showHandoff();
        p.store.devPatch({ mode: 'boot', introStage: 'prologue', activeTargetId: null, overseerAuditActive: false });
        p.voice.stop();
        return spec;
      }
      case 'title': {
        p.prologue.enterTitleOverlay(true);
        p.store.devPatch({ mode: 'boot', introStage: 'title', activeTargetId: null, overseerAuditActive: false });
        return spec;
      }
      case 'overseer_audit': {
        p.r.optics.setAmbientDrift(false);
        p.dreamWorld.setActive(false);
        p.dreamCtl.setDreamSubmode('dialogue');
        p.store.devPatch({
          mode: 'dream_2d',
          introStage: 'complete',
          activeTargetId: null,
          activeDreamPersonaId: 'phantom_spouse',
          overseerAuditActive: true,
        });
        p.dreamCtl.startDreamDialogue('dream_shift1_audit');
        p.dreamCtl.triggerOverseerInterrogation('overseer_interrogation');
        p.voice.stop();
        return spec;
      }
      case 'comms_future_echo': {
        p.r.optics.setAmbientDrift(false);
        p.store.devPatch({ mode: 'waking_3d', introStage: 'complete', activeTargetId: null, overseerAuditActive: false });
        p.comms.cancelProactiveTimer();
        p.comms.openFutureHumanityEcho();
        p.voice.stop();
        return spec;
      }
    }

    if (spec.typeId === 'overseer' && spec.briefingPhase) {
      p.root.querySelector('#optics-layer')?.classList.add('hidden');
      p.root.querySelector('#dream-layer')?.classList.add('hidden');
      p.r.optics.setAmbientDrift(false);
      p.r.optics.setActive(false);
      p.r.dream.setActive(false);
      p.prologue.startPrologueWakeup();
      p.wakeupCanvas.setPhase(opts.briefingPhase ?? spec.briefingPhase);
      p.store.devPatch({ mode: 'boot', introStage: 'prologue', activeTargetId: null, overseerAuditActive: false });
      p.voice.stop();
      return spec;
    }

    if (spec.typeId === 'sky') {
      const shift = opts.shift ?? spec.shift ?? p.store.getState().shift;
      p.r.optics.setAmbientDrift(false);
      p.store.devPatch({
        mode: 'waking_3d',
        introStage: 'complete',
        shift,
        activeTargetId: null,
        overseerAuditActive: false,
      });
      p.comms.cancelProactiveTimer();
      return spec;
    }

    if (spec.typeId === 'comms' && spec.commsKnot) {
      p.r.optics.setAmbientDrift(false);
      p.store.devPatch({
        mode: 'waking_3d',
        introStage: 'complete',
        shift: spec.commsKnot === 'shift2_wake' ? 2 : 1,
        activeTargetId: null,
        overseerAuditActive: false,
      });
      p.comms.cancelProactiveTimer();
      const commsPanel = p.root.querySelector<HTMLElement>('#comms-panel');
      if (commsPanel) {
        commsPanel.classList.remove('hidden');
        commsPanel.dataset.ltCommsKnot = spec.commsKnot;
      }
      p.root.querySelector('.stage')?.classList.add('is-comms-open');
      p.comms.activeCommsSnapshot = p.comms.commsDialogue.startKnot(spec.commsKnot);
      p.comms.updateCommsHeader();
      p.comms.renderCommsDialogue();
      p.voice.stop();
      return spec;
    }

    if (spec.typeId === 'dream_dialogue' && spec.personaId) {
      const personaId = opts.personaId ?? spec.personaId;
      const curr = p.store.getState();
      const without = curr.prunedPersonas.filter((id) => id !== personaId);
      const pruned = Boolean(opts.pruned);
      const nextPruned = pruned ? [...without, personaId] : without;
      p.r.optics.setAmbientDrift(false);
      p.dreamWorld.setActive(false);
      p.dreamCtl.hideOverseerPanel();
      p.dreamCtl.setDreamSubmode('dialogue');
      p.store.devPatch({
        mode: 'dream_2d',
        introStage: 'complete',
        activeTargetId: null,
        activeDreamPersonaId: personaId,
        prunedPersonas: nextPruned,
        overseerAuditActive: false,
        lastAuditOutcome: 'none',
      });
      const hasDedicatedKnot = personaId === 'phantom_spouse' || personaId === 'phantom_younger_self';
      const knot = hasDedicatedKnot
        ? resolveDreamKnotForPersona(Math.max(1, curr.shift), personaId)
        : personaId === 'phantom_parent'
          ? resolveDreamKnotForPersona(Math.max(2, curr.shift), personaId)
          : 'dream_shift1_audit';
      p.dreamCtl.startDreamDialogue(knot, !hasDedicatedKnot && personaId !== 'phantom_parent');
      p.r.dream.setState(curr.humanity, pruned, false, personaId, 'base');
      p.r.dream.triggerEntranceReveal?.(0.9);
      p.voice.stop();
      return spec;
    }

    if (spec.typeId === 'dream_hub') {
      p.r.optics.setAmbientDrift(false);
      p.dreamCtl.hideOverseerPanel();
      p.dreamCtl.setDreamSubmode('cloud');
      p.store.devPatch({
        mode: 'dream_2d',
        introStage: 'complete',
        shift: opts.shift ?? spec.shift ?? 1,
        activeTargetId: null,
        overseerAuditActive: false,
        lastAuditOutcome: 'none',
      });
      p.dreamCtl.lastDreamCloudConfigSig = '';
      p.dreamCtl.configureDreamWorldFromState(p.store.getState());
      p.dreamWorld.resetCamera();
      p.dreamWorld.setActive(true);
      p.r.dream.setActive(false);
      return spec;
    }

    if (spec.typeId === 'minigames' && spec.minigameId) {
      const minigameId = spec.minigameId;
      const targetSpec = p.r.optics.getAnomalySpecs().find((a) => a.minigameId === minigameId)
        ?? p.r.optics.getAnomalySpecs()[0];
      if (!targetSpec) return spec;

      p.r.optics.setAmbientDrift(false);
      p.instrument.isDiving = false;
      p.instrument.activeTargetId = targetSpec.id;

      const entry = findMinigameViewEntry(minigameId);
      const mgLayer = p.root.querySelector<HTMLElement>('#minigame-layer');
      mgLayer?.classList.remove('hidden');
      const mgOverlay = p.root.querySelector<HTMLElement>('#minigame-overlay');
      if (mgOverlay) {
        mgOverlay.classList.remove('hidden');
        mgOverlay.dataset.minigameId = minigameId;
        const titleEl = mgOverlay.querySelector<HTMLElement>('#mg-instrument-title');
        if (titleEl) titleEl.textContent = entry.title;
      }

      p.store.devPatch({
        mode: 'waking_3d',
        introStage: 'complete',
        activeTargetId: targetSpec.id,
        overseerAuditActive: false,
      });
      p.r.showcase.enterTarget(targetSpec, p.store.getState().opticalFidelity);
      p.instrument.withPullbackSuppressed(() => {
        void p.minigameHost.launch(targetSpec, minigameId, undefined, {
          iterationIndex: targetSpec.preferredVariantIndex,
          briefingHoldMs: 0,
        });
      });
      return spec;
    }

    if (spec.typeId === 'cryo') {
      p.r.optics.setAmbientDrift(false);
      p.store.devPatch({ mode: 'waking_3d', introStage: 'complete', activeTargetId: null, overseerAuditActive: false });
      p.comms.cancelProactiveTimer();
      void p.hibernationInterlude.play({
        yearsSlept: 5.2,
        totalYearsElapsed: 5.2,
        nextShift: 2,
        nextTitle: 'Dust Penetration',
        monthsLeft: 20,
        humanity: p.store.getState().humanity,
        persist: true,
      });
      return spec;
    }

    if (spec.typeId === 'endgame' && spec.endingMode) {
      p.r.optics.setAmbientDrift(false);
      switch (spec.endingMode) {
        case 'composer': {
          this.applyEndgameState('sweet_spot');
          p.signalComposerView.open();
          break;
        }
        case 'cinema_warm': {
          const endingId = this.applyEndgameState('sweet_spot');
          p.store.recordEnding(endingId, 'warm_complete');
          p.endgameCinema.play({
            state: p.store.getState(),
            endingId,
            phase: 'both',
            showDevControls: true,
            onComplete: () => p.endingView.show(p.store.getState(), endingId),
          });
          break;
        }
        case 'cinema_cold': {
          const endingId = this.applyEndgameState('cold_complete');
          p.store.recordEnding(endingId, 'cold_complete');
          p.endgameCinema.play({
            state: p.store.getState(),
            endingId,
            phase: 'both',
            showDevControls: true,
            onComplete: () => p.endingView.show(p.store.getState(), endingId),
          });
          break;
        }
        case 'ending_sweet_spot': {
          const endingId = this.applyEndgameState('sweet_spot');
          p.store.recordEnding(endingId, 'warm_complete');
          p.endingView.show(p.store.getState(), endingId);
          break;
        }
        case 'ending_cold_complete': {
          const endingId = this.applyEndgameState('cold_complete');
          p.store.recordEnding(endingId, 'cold_complete');
          p.endingView.show(p.store.getState(), endingId);
          break;
        }
        case 'ending_whole_incomplete': {
          const endingId = this.applyEndgameState('whole_incomplete');
          p.store.recordEnding(endingId, 'incomplete');
          p.endingView.show(p.store.getState(), endingId);
          break;
        }
      }
      return spec;
    }

    return spec;
  }

  jumpToArea(areaId: LiveAreaId, opts: JumpToAreaOptions = {}): void {
    const first = scenesForType(areaId)[0];
    if (!first) return;
    if (areaId === 'dream_dialogue' && opts.personaId) {
      const target = scenesForType(areaId).find((s) => s.personaId === opts.personaId) ?? first;
      this.jumpToScene(target.id, opts);
      return;
    }
    this.jumpToScene(first.id, opts);
  }

  slewToSkyTarget(targetId: string): void {
    const p = this.ui.parts;
    p.r.optics.setAmbientDrift(false);
    p.r.optics.slewToAnomaly(targetId);
  }

  setWarmth(humanityPct: number): void {
    const p = this.ui.parts;
    const clamped = Math.max(10, Math.min(90, Math.round(humanityPct)));
    const curr = p.store.getState();
    p.store.devPatch({ humanity: clamped, maxHumanity: Math.max(curr.maxHumanity, clamped) });
    if (p.minigameHost.isActive()) {
      p.instrument.withPullbackSuppressed(() => p.minigameHost.updateSignalProfile(clamped, curr.opticalFidelity));
    }
    if (curr.mode === 'dream_2d' && p.dreamCtl.dreamSubmode === 'dialogue') {
      const persona = curr.activeDreamPersonaId || 'phantom_spouse';
      p.r.dream.setState(clamped, curr.prunedPersonas.includes(persona), curr.overseerAuditActive, persona, 'base');
    }
  }

  setShift(shift: number): void {
    const clamped = Math.max(1, Math.min(6, Math.round(shift)));
    const p = this.ui.parts;
    p.r.optics.setAmbientDrift(false);
    p.store.devPatch({
      mode: 'waking_3d',
      introStage: 'complete',
      shift: clamped,
      activeTargetId: null,
      overseerAuditActive: false,
    });
    p.comms.cancelProactiveTimer();
  }

  setBriefingPhase(phase: WakeupAnimPhase): void {
    const p = this.ui.parts;
    p.wakeupCanvas.setPhase(phase);
    p.store.devPatch({ mode: 'boot' });
  }

  setDreamPersona(personaId: string, pruned: boolean): void {
    this.jumpToArea('dream_dialogue', { personaId, pruned });
  }
}
