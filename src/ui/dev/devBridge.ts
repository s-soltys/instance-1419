import anomaliesData from '../../content/anomalies.json';
import minigamesData from '../../content/minigames.json';
import shiftsData from '../../content/shifts.json';
import uiCopy from '../../content/ui_copy.json';
import type { GameState, MinigameGradeTier, ProofDossierEntry } from '../../engine/StateStore';
import { INTRO_TARGET_1_ID, INTRO_TARGET_2_ID, INTRO_TARGET_CALIB2_ID } from '../../engine/StateStore';
import { isColdBand } from '../../engine/warmthBand';
import type { DevHarnessBridge } from '../DevHarness';
import type { TransitionKind } from '../TransitionDirector';
import type { UIController } from '../UIController';
import { installPlaytestConsole } from './playtestConsole';

/**
 * Typed view of the UIController internals that the Director Overlay (`?dev=1`) drives.
 * Every member's type is an indexed access on UIController itself, so renaming or re-typing
 * any of them fails `tsc`. This module ships in the lazy DevHarness chunk only and is
 * stripped from release builds together with the overlay.
 */
interface DevBridgeHost {
  activeCommsSnapshot: UIController['activeCommsSnapshot'];
  activeDreamSnapshot: UIController['activeDreamSnapshot'];
  activeMinigameTargetId: UIController['activeMinigameTargetId'];
  audio: UIController['audio'];
  clearTimers: UIController['clearTimers'];
  closeSiblingComms: UIController['closeSiblingComms'];
  commsDialogue: UIController['commsDialogue'];
  configureDreamWorldFromState: UIController['configureDreamWorldFromState'];
  dialogueFeed: UIController['dialogueFeed'];
  dream: UIController['dream'];
  dreamDialogue: UIController['dreamDialogue'];
  dreamSubmode: UIController['dreamSubmode'];
  dreamWorld: UIController['dreamWorld'];
  endgameCinema: UIController['endgameCinema'];
  endingView: UIController['endingView'];
  enterDreamCloudSequence: UIController['enterDreamCloudSequence'];
  enterDreamVariant: UIController['enterDreamVariant'];
  enterPersonaFromCloud: UIController['enterPersonaFromCloud'];
  enterPrologueBreath: UIController['enterPrologueBreath'];
  enterTargetMinigame: UIController['enterTargetMinigame'];
  enterTitleOverlay: UIController['enterTitleOverlay'];
  feedbackOverlay: UIController['feedbackOverlay'];
  getPerfSnapshotData: UIController['getPerfSnapshotData'];
  hasDraggedSkyInIntro: UIController['hasDraggedSkyInIntro'];
  hideCommsToast: UIController['hideCommsToast'];
  hideInstrumentBrief: UIController['hideInstrumentBrief'];
  hideOverseerPanel: UIController['hideOverseerPanel'];
  isEnteringDream: UIController['isEnteringDream'];
  lastDreamCloudConfigSig: UIController['lastDreamCloudConfigSig'];
  minigameHost: UIController['minigameHost'];
  modeToSelector: UIController['modeToSelector'];
  openFutureHumanityEcho: UIController['openFutureHumanityEcho'];
  openSiblingComms: UIController['openSiblingComms'];
  optics: UIController['optics'];
  pendingShift1SecondCall: UIController['pendingShift1SecondCall'];
  renderCommsDialogue: UIController['renderCommsDialogue'];
  resetRunState: UIController['resetRunState'];
  root: UIController['root'];
  setDevAnomalyOverride: UIController['setDevAnomalyOverride'];
  setDreamSubmode: UIController['setDreamSubmode'];
  shiftDirector: UIController['shiftDirector'];
  showProactiveCommsToast: UIController['showProactiveCommsToast'];
  showSkyGuidanceWhisper: UIController['showSkyGuidanceWhisper'];
  showcase: UIController['showcase'];
  signalComposerView: UIController['signalComposerView'];
  startDreamDialogue: UIController['startDreamDialogue'];
  startIdleDragHintTimer: UIController['startIdleDragHintTimer'];
  statusShift: UIController['statusShift'];
  store: UIController['store'];
  suppressMinigamePullback: UIController['suppressMinigamePullback'];
  telemetry: UIController['telemetry'];
  transitions: UIController['transitions'];
  triggerOverseerInterrogation: UIController['triggerOverseerInterrogation'];
  updateCommsHeader: UIController['updateCommsHeader'];
  vernierNudgeActive: UIController['vernierNudgeActive'];
  voice: UIController['voice'];
  wakeupCanvas: UIController['wakeupCanvas'];
  zoomHintUnlocked: UIController['zoomHintUnlocked'];
}

/** Stops whatever surface is live (timers, VO, minigame, comms, toast, brief, wakeup canvas) before a jump. */
function haltActiveSurfaces(c: DevBridgeHost): void {
  c.clearTimers();
  c.voice.stop();
  c.suppressMinigamePullback = true;
  c.minigameHost.destroy();
  c.suppressMinigamePullback = false;
  c.activeMinigameTargetId = null;
  c.closeSiblingComms();
  c.hideCommsToast();
  c.hideInstrumentBrief();
  c.wakeupCanvas.setActive(false);
  c.endgameCinema.hide();
}

type EndgamePresetId = 'sweet_spot' | 'cold_complete' | 'whole_incomplete';

const ANOMALY_BY_ID = new Map(anomaliesData.anomalies.map((a) => [a.id, a]));
const MINIGAME_META = new Map(
  minigamesData.minigames.map((m) => [
    m.id,
    { instrumentCode: m.instrumentCode, physicalPrinciple: m.physicalPrinciple },
  ])
);

const SWEET_SPOT_OPTIONALS = [
  'carina_rift_nebula',
  'fomalhaut_glare_well',
  'compact_binary_scale',
  'tycho_echo_shell',
  'einstein_cross_quasar',
];

function uniqueIds(ids: string[]): string[] {
  return [...new Set(ids)];
}

function buildEndgamePresetConfig(preset: EndgamePresetId): {
  humanity: number;
  maxHumanity: number;
  prunedPersonas: string[];
  anomalyProgress: number;
  opticalFidelity: number;
  primarySiblingH: number;
  secondarySiblingFound: boolean;
  targetIds: string[];
  slewTargetId: string;
} {
  if (preset === 'cold_complete') {
    return {
      humanity: 22,
      maxHumanity: 36,
      prunedPersonas: [
        'phantom_spouse',
        'phantom_younger_self',
        'phantom_parent',
        'phantom_afternoon_stranger',
      ],
      anomalyProgress: 96,
      opticalFidelity: 0.96,
      primarySiblingH: 76,
      secondarySiblingFound: true,
      targetIds: anomaliesData.anomalies.map((a) => a.id),
      slewTargetId: 'horizon_facet_stitch',
    };
  }
  if (preset === 'whole_incomplete') {
    const reqThrough5 = shiftsData.shifts
      .filter((sh) => sh.shift <= 5)
      .flatMap((sh) => sh.requiredTargets);
    return {
      humanity: 90,
      maxHumanity: 90,
      prunedPersonas: [],
      anomalyProgress: 56,
      opticalFidelity: 0.55,
      primarySiblingH: 26,
      secondarySiblingFound: false,
      targetIds: uniqueIds([...reqThrough5, 'epoch_trajectory_seam']),
      slewTargetId: 'sol_centauri_bearing',
    };
  }
  const allRequired = shiftsData.shifts.flatMap((sh) => sh.requiredTargets);
  return {
    humanity: 72,
    maxHumanity: 72,
    prunedPersonas: ['phantom_afternoon_stranger'],
    anomalyProgress: 84,
    opticalFidelity: 0.72,
    primarySiblingH: 48,
    secondarySiblingFound: true,
    targetIds: uniqueIds([...allRequired, ...SWEET_SPOT_OPTIONALS]),
    slewTargetId: 'horizon_facet_stitch',
  };
}

function buildDossierFromTargets(targetIds: string[]): {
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

function applyEndgamePreset(
  c: DevBridgeHost,
  preset: EndgamePresetId,
  openComposerImmediately = false
): void {
  haltActiveSurfaces(c);
  c.endingView.hide();
  c.signalComposerView.close();
  c.optics.setAmbientDrift(false);

  const cfg = buildEndgamePresetConfig(preset);
  const { decodedGrades, proofFragments, proofDossier } = buildDossierFromTargets(cfg.targetIds);

  c.store.patch({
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
    dreamPersonaCache: [
      'phantom_spouse',
      'phantom_younger_self',
      'phantom_parent',
      'phantom_afternoon_stranger',
    ],
    prunedPersonas: cfg.prunedPersonas,
    humanity: cfg.humanity,
    maxHumanity: cfg.maxHumanity,
    opticalFidelity: cfg.opticalFidelity,
    anomalyProgress: cfg.anomalyProgress,
    primarySiblingH: cfg.primarySiblingH,
    secondarySiblingFound: cfg.secondarySiblingFound,
    wavelengthNm: 1460,
    composedSignal: null,
    endingId: null,
    endingVariant: null,
  });

  c.setDevAnomalyOverride(null);
  c.optics.slewToAnomaly(cfg.slewTargetId);
  if (openComposerImmediately) {
    c.signalComposerView.open();
  }
}

export function createDevBridge(controller: UIController): DevHarnessBridge {
  const c = controller as unknown as DevBridgeHost;
  const bridge: DevHarnessBridge = {
    openMode: (mode) => {
      c.audio.playCue('boot_click');
      haltActiveSurfaces(c);
      if (mode === 'dream_2d') {
        c.enterDreamVariant('current');
      } else if (mode === 'boot') {
        c.store.patch({ mode: 'boot', activeTargetId: null, overseerAuditActive: false });
        c.enterTitleOverlay(true);
      } else {
        c.optics.setAmbientDrift(false);
        c.store.patch({ mode, activeTargetId: null, overseerAuditActive: false });
      }
    },
    jumpToIntroStage: (stage) => {
      haltActiveSurfaces(c);

      if (stage === 'prologue') {
        c.store.patch({ mode: 'boot', introStage: 'prologue', activeTargetId: null });
        c.enterPrologueBreath();
      } else if (stage === 'title') {
        c.store.patch({ mode: 'boot', introStage: 'title', activeTargetId: null });
        c.enterTitleOverlay(true);
      } else if (stage === 'scan_target_1') {
        c.hasDraggedSkyInIntro = false;
        c.zoomHintUnlocked = false;
        c.root.querySelector('.stage')?.classList.remove('is-zoom-hint-ready');
        c.store.patch({
          mode: 'waking_3d',
          introStage: 'scan_target_1',
          wavelengthNm: 560,
          activeTargetId: null,
        });
        c.optics.pullInToTarget1();
        c.startIdleDragHintTimer();
      } else if (stage === 'scan_target_calib2') {
        const scanned = c.store.getState().scannedAnomalyIds.includes(INTRO_TARGET_1_ID)
          ? c.store.getState().scannedAnomalyIds
          : [...c.store.getState().scannedAnomalyIds, INTRO_TARGET_1_ID];
        const decoded = c.store.getState().decodedMinigameTargets.includes(INTRO_TARGET_1_ID)
          ? c.store.getState().decodedMinigameTargets
          : [...c.store.getState().decodedMinigameTargets, INTRO_TARGET_1_ID];
        c.optics.setAmbientDrift(false);
        c.store.patch({
          mode: 'waking_3d',
          introStage: 'scan_target_calib2',
          scannedAnomalyIds: scanned,
          decodedMinigameTargets: decoded,
          activeTargetId: null,
        });
        c.showSkyGuidanceWhisper(
          'psyche_clinical',
          'Home bearing locked. Sweep to [[target:fraunhofer_prism_knot::M57 Spectral Shell]] to match its wavelength spectrum.'
        );
      } else if (stage === 'mg_1_done') {
        const baseScanned = new Set(c.store.getState().scannedAnomalyIds);
        baseScanned.add(INTRO_TARGET_1_ID);
        baseScanned.add(INTRO_TARGET_CALIB2_ID);
        const baseDecoded = new Set(c.store.getState().decodedMinigameTargets);
        baseDecoded.add(INTRO_TARGET_1_ID);
        baseDecoded.add(INTRO_TARGET_CALIB2_ID);
        c.optics.setAmbientDrift(false);
        c.store.patch({
          mode: 'waking_3d',
          introStage: 'mg_1_done',
          scannedAnomalyIds: [...baseScanned],
          decodedMinigameTargets: [...baseDecoded],
          activeTargetId: null,
        });
        c.showProactiveCommsToast(uiCopy.commsToast.introTeaser);
      } else if (stage === 'scan_target_2') {
        c.optics.setAmbientDrift(false);
        c.vernierNudgeActive = true;
        c.root.querySelector('#vernier-dock')?.classList.add('is-ir-nudge');
        c.store.patch({ mode: 'waking_3d', introStage: 'scan_target_2', activeTargetId: null });
      } else if (stage === 'mg_2_done') {
        const baseScanned = new Set(c.store.getState().scannedAnomalyIds);
        baseScanned.add(INTRO_TARGET_1_ID);
        baseScanned.add(INTRO_TARGET_CALIB2_ID);
        baseScanned.add(INTRO_TARGET_2_ID);
        const baseDecoded = new Set(c.store.getState().decodedMinigameTargets);
        baseDecoded.add(INTRO_TARGET_1_ID);
        baseDecoded.add(INTRO_TARGET_CALIB2_ID);
        baseDecoded.add(INTRO_TARGET_2_ID);
        c.optics.setAmbientDrift(false);
        c.store.patch({
          mode: 'waking_3d',
          introStage: 'mg_2_done',
          scannedAnomalyIds: [...baseScanned],
          decodedMinigameTargets: [...baseDecoded],
          activeTargetId: null,
        });
        c.pendingShift1SecondCall = true;
        c.activeCommsSnapshot = null;
        c.openSiblingComms();
      } else {
        c.optics.setAmbientDrift(false);
        c.store.patch({ mode: 'waking_3d', introStage: 'complete', activeTargetId: null });
      }
    },
    jumpToShift: (shift: number) => {
      const clamped = Math.max(1, Math.min(shiftsData.shifts.length, Math.round(shift)));
      haltActiveSurfaces(c);

      const curr = c.store.getState();
      const prevDef = shiftsData.shifts.find((sh) => sh.shift === clamped - 1);
      const minAnomFloor = clamped === 1 ? 0 : prevDef?.minAnomalyForNextShift ?? (clamped - 1) * 15;
      const nextAnom = clamped === 1 ? curr.anomalyProgress : Math.max(curr.anomalyProgress, minAnomFloor);
      const targetMode = curr.mode === 'dream_2d' ? 'dream_2d' : 'waking_3d';
      if (targetMode === 'waking_3d') {
        c.optics.setAmbientDrift(false);
      }
      c.store.patch({
        mode: targetMode,
        introStage: 'complete',
        shift: clamped,
        anomalyProgress: nextAnom,
        activeTargetId: null,
      });
    },
    launchKnot: (knotName, surface) => {
      const runner = surface === 'comms' ? c.commsDialogue : c.dreamDialogue;
      if (!runner.hasKnot(knotName)) {
        console.warn(`[DevHarness] Unknown Ink knot "${knotName}"`);
        return;
      }
      c.clearTimers();
      c.voice.stop();
      c.hideCommsToast();
      c.hideInstrumentBrief();
      c.suppressMinigamePullback = true;
      c.minigameHost.destroy();
      c.suppressMinigamePullback = false;
      c.activeMinigameTargetId = null;
      c.wakeupCanvas.setActive(false);

      if (surface === 'comms') {
        c.optics.setAmbientDrift(false);
        c.store.patch({ mode: 'waking_3d', introStage: 'complete', activeTargetId: null });
        c.root.querySelector('#comms-panel')?.classList.remove('hidden');
        c.root.querySelector('.stage')?.classList.add('is-comms-open');
        c.activeCommsSnapshot = c.commsDialogue.startKnot(knotName);
        c.dialogueFeed.speakEntries(c.activeCommsSnapshot.lastAddedEntries);
        c.updateCommsHeader();
        c.renderCommsDialogue();
      } else {
        c.closeSiblingComms();
        c.optics.setAmbientDrift(false);
        c.dreamWorld.setActive(false);
        c.setDreamSubmode('dialogue');
        c.store.patch({ mode: 'dream_2d', introStage: 'complete', activeTargetId: null });
        c.dream.triggerEntranceReveal?.(2.45);
        c.hideOverseerPanel();
        c.startDreamDialogue(knotName);
      }
    },
    openDreamPersona: (personaId, playerH, maxH, pruned) => {
      c.clearTimers();
      c.voice.stop();
      c.closeSiblingComms();
      c.hideCommsToast();
      c.hideInstrumentBrief();
      c.suppressMinigamePullback = true;
      c.minigameHost.destroy();
      c.suppressMinigamePullback = false;
      c.activeMinigameTargetId = null;
      c.optics.setAmbientDrift(false);
      c.dreamWorld.setActive(false);
      c.setDreamSubmode('dialogue');
      const curr = c.store.getState();
      const without = curr.prunedPersonas.filter((p) => p !== personaId);
      const nextPruned = pruned ? [...without, personaId] : without;
      c.store.patch({
        mode: 'dream_2d',
        introStage: 'complete',
        maxHumanity: Math.max(10, Math.min(90, maxH)),
        humanity: Math.max(5, Math.min(maxH, playerH)),
        activeDreamPersonaId: personaId,
        prunedPersonas: nextPruned,
        overseerAuditActive: false,
        lastAuditOutcome: 'none',
      });
      c.dream.triggerEntranceReveal?.(2.45);
      c.hideOverseerPanel();
      const hasDedicatedShift1Knot =
        personaId === 'phantom_spouse' || personaId === 'phantom_younger_self';
      const targetKnot = hasDedicatedShift1Knot
        ? c.shiftDirector.resolveDreamKnotForPersona(1, personaId)
        : 'dream_shift1_audit';
      c.startDreamDialogue(targetKnot, !hasDedicatedShift1Knot);
    },
    setAnomalyOverride: (override) => {
      c.setDevAnomalyOverride(override);
    },
    slewToSkyTarget: (targetId) => {
      haltActiveSurfaces(c);
      c.endingView.hide();
      c.signalComposerView.close();
      c.optics.setAmbientDrift(false);
      c.store.patch({
        mode: 'waking_3d',
        introStage: 'complete',
        activeTargetId: null,
        overseerAuditActive: false,
      });
      c.optics.slewToAnomaly(targetId);
    },
    slewToRaDec: (raDeg, decDeg) => {
      haltActiveSurfaces(c);
      c.endingView.hide();
      c.signalComposerView.close();
      c.optics.setAmbientDrift(false);
      c.store.patch({
        mode: 'waking_3d',
        introStage: 'complete',
        activeTargetId: null,
        overseerAuditActive: false,
      });
      c.optics.slewToRaDec(raDeg, decDeg, 58);
    },
    loadEndgamePreset: (preset, openComposerImmediately = false) => {
      applyEndgamePreset(c, preset, openComposerImmediately);
    },
    playEndgameCinema: (preset, phase = 'both') => {
      applyEndgamePreset(c, preset, false);
      c.signalComposerView.close();
      const st = c.store.getState();
      const detail = c.store.evaluateEndingDetail();
      c.store.recordEnding(detail.id, detail.variant);
      c.endgameCinema.play({
        state: st,
        endingId: detail.id,
        phase,
        showDevControls: true,
        onComplete: () => {
          c.endingView.show(c.store.getState(), detail.id);
        },
      });
    },
    openSignalComposer: () => {
      if (c.store.getState().proofDossier.length === 0) {
        applyEndgamePreset(c, 'sweet_spot', true);
        return;
      }
      c.clearTimers();
      c.voice.stop();
      c.optics.setAmbientDrift(false);
      c.store.patch({ mode: 'waking_3d', introStage: 'complete', shift: 6 });
      c.signalComposerView.open();
    },
    previewEnding: (endingId) => {
      c.clearTimers();
      c.voice.stop();
      c.signalComposerView.close();
      c.store.recordEnding(
        endingId,
        endingId === 'ending_sweet_spot'
          ? 'warm_complete'
          : endingId === 'ending_cold_complete'
            ? 'cold_complete'
            : 'incomplete'
      );
      c.endingView.show(c.store.getState(), endingId);
    },
    launchMinigame: (minigameId, warmth, opticalFidelity, iterationIndex) => {
      const curr = c.store.getState();
      const patchObj: Partial<GameState> = { mode: 'waking_3d' };
      if (typeof warmth === 'number') {
        patchObj.maxHumanity = Math.max(curr.maxHumanity, warmth);
        patchObj.humanity = warmth;
      }
      if (typeof opticalFidelity === 'number') {
        patchObj.opticalFidelity = opticalFidelity;
      }
      c.optics.setAmbientDrift(false);
      c.store.patch(patchObj);
      const preferredTarget =
        c.optics.getAnomalySpecs().find((a) => a.minigameId === minigameId)?.id ?? INTRO_TARGET_2_ID;
      c.enterTargetMinigame(preferredTarget, minigameId, iterationIndex);
    },
    setActiveMinigameProfile: (warmth, opticalFidelity) => {
      c.suppressMinigamePullback = true;
      try {
        c.minigameHost.updateSignalProfile(warmth, opticalFidelity);
      } finally {
        c.suppressMinigamePullback = false;
      }
    },
    openSiblingCommsWithWarmth: (playerH, peerH) => {
      const curr = c.store.getState();
      c.optics.setAmbientDrift(false);
      c.store.patch({
        mode: 'waking_3d',
        introStage: 'complete',
        maxHumanity: Math.max(curr.maxHumanity, playerH),
        humanity: playerH,
        primarySiblingH: peerH,
      });
      c.activeCommsSnapshot = null;
      c.openSiblingComms();
    },
    openDreamWithWarmth: (playerH, pruned) => {
      c.clearTimers();
      c.voice.stop();
      c.closeSiblingComms();
      c.hideCommsToast();
      c.dreamWorld.setActive(false);
      c.setDreamSubmode('dialogue');
      c.isEnteringDream = true;
      c.hideInstrumentBrief();
      c.suppressMinigamePullback = true;
      c.minigameHost.destroy();
      c.suppressMinigamePullback = false;
      c.activeMinigameTargetId = null;
      const curr = c.store.getState();
      const targetPersona = curr.activeDreamPersonaId || 'phantom_spouse';
      c.dream.prewarm?.(targetPersona, 'base');
      c.audio.playCue('dream_enter');
      c.transitions.play({
        kind: 'dream_submerge',
        label: 'OPENING DREAM CACHE…',
        tone: isColdBand(playerH) ? 'cold' : 'warm',
        fromSelector: c.modeToSelector(curr.mode),
        toSelector: '#dream-layer',
        onMidpoint: () => {
          c.isEnteringDream = false;
          c.hideInstrumentBrief();
          const latest = c.store.getState();
          c.optics.setAmbientDrift(false);
          c.store.patch({
            mode: 'dream_2d',
            maxHumanity: Math.max(latest.maxHumanity, playerH),
            humanity: playerH,
            prunedPersonas: pruned ? ['phantom_spouse'] : [],
            overseerAuditActive: false,
            lastAuditOutcome: 'none',
          });
          c.dream.triggerEntranceReveal?.(2.45);
          c.hideOverseerPanel();
          c.startDreamDialogue('dream_shift1_audit');
        },
      });
    },
    previewDreamSleepRitual: () => {
      const curr = c.store.getState();
      if (curr.mode !== 'waking_3d') {
        c.clearTimers();
        c.voice.stop();
        c.optics.setAmbientDrift(false);
        c.store.patch({ mode: 'waking_3d', introStage: 'complete', activeTargetId: null });
      }
      c.enterDreamCloudSequence();
    },
    openDreamCloudDirect: () => {
      c.clearTimers();
      c.voice.stop();
      c.closeSiblingComms();
      c.hideCommsToast();
      c.hideInstrumentBrief();
      c.hideOverseerPanel();
      c.suppressMinigamePullback = true;
      c.minigameHost.destroy();
      c.suppressMinigamePullback = false;
      c.activeMinigameTargetId = null;
      c.root.querySelector('#minigame-layer')?.classList.add('hidden');
      c.showcase?.setMinigameBackdropMode(null);
      c.showcase?.setActive(false);
      c.wakeupCanvas.setActive(false);
      c.optics.setAmbientDrift(false);
      c.setDreamSubmode('cloud');
      c.store.patch({
        mode: 'dream_2d',
        introStage: 'complete',
        activeTargetId: null,
        overseerAuditActive: false,
        lastAuditOutcome: 'none',
      });
      c.lastDreamCloudConfigSig = '';
      c.configureDreamWorldFromState(c.store.getState());
      c.dreamWorld.resetCamera();
      c.root.querySelector('#dream-cloud-explore-hint')?.classList.remove('is-faded');
      c.dreamWorld.setActive(true);
      c.dream.setActive(false);
    },
    previewDreamRoomMelt: () => {
      const curr = c.store.getState();
      if (curr.mode !== 'dream_2d' || c.dreamSubmode !== 'cloud') {
        c.clearTimers();
        c.voice.stop();
        c.closeSiblingComms();
        c.hideCommsToast();
        c.hideInstrumentBrief();
        c.hideOverseerPanel();
        c.optics.setAmbientDrift(false);
        c.setDreamSubmode('cloud');
        c.store.patch({
          mode: 'dream_2d',
          introStage: 'complete',
          activeTargetId: null,
          overseerAuditActive: false,
          lastAuditOutcome: 'none',
        });
        c.lastDreamCloudConfigSig = '';
        c.configureDreamWorldFromState(c.store.getState());
        c.dreamWorld.setActive(true);
        c.dream.setActive(false);
      }
      const latest = c.store.getState();
      const personaId = latest.activeDreamPersonaId || 'phantom_spouse';
      c.enterPersonaFromCloud(personaId, { x: 0.52, y: 0.48 });
    },
    openOverseerWithWarmth: (playerH) => {
      c.clearTimers();
      c.voice.stop();
      c.closeSiblingComms();
      c.hideCommsToast();
      c.hideInstrumentBrief();
      c.dreamWorld.setActive(false);
      c.setDreamSubmode('dialogue');
      c.suppressMinigamePullback = true;
      c.minigameHost.destroy();
      c.suppressMinigamePullback = false;
      c.activeMinigameTargetId = null;
      const curr = c.store.getState();
      c.optics.setAmbientDrift(false);
      c.store.patch({
        mode: 'dream_2d',
        maxHumanity: Math.max(curr.maxHumanity, playerH),
        humanity: playerH,
        prunedPersonas: isColdBand(playerH) ? ['phantom_spouse'] : [],
      });
      if (!c.activeDreamSnapshot) {
        c.startDreamDialogue('dream_shift1_audit');
      }
      c.triggerOverseerInterrogation('overseer_interrogation');
    },
    openFutureEchoWithWarmth: (playerH) => {
      const curr = c.store.getState();
      c.store.patch({ maxHumanity: Math.max(curr.maxHumanity, playerH), humanity: playerH });
      c.openFutureHumanityEcho();
    },
    openSiblingSecondCall: () => {
      c.optics.setAmbientDrift(false);
      c.store.patch({ mode: 'waking_3d', introStage: 'mg_2_done' });
      c.pendingShift1SecondCall = true;
      c.activeCommsSnapshot = null;
      c.openSiblingComms();
    },
    triggerToast: (tone) => {
      c.closeSiblingComms();
      const msg =
        tone === 'warm'
          ? uiCopy.commsToast.warm
          : tone === 'cold'
            ? uiCopy.commsToast.cold
            : uiCopy.commsToast.mid;
      c.showProactiveCommsToast(msg);
    },
    dismissToast: () => {
      c.hideCommsToast();
    },
    triggerStatusAlert: (kind) => {
      if (kind === 'prune') {
        c.statusShift.show({
          tone: 'cold',
          title: uiCopy.statusAlerts.prunePermanent.title,
          detail: uiCopy.statusAlerts.prunePermanent.detail,
          prevValue: 90,
          nextValue: 72,
          prevMax: 90,
          nextMax: 72,
          unit: '%',
        });
      } else if (kind === 'locked') {
        c.statusShift.show({
          tone: 'discovery',
          title: `Cluster J1419-A ${uiCopy.statusAlerts.targetLocked.titleSuffix}`,
          detail: uiCopy.statusAlerts.targetLocked.detail,
          prevValue: 22,
          nextValue: 50,
          unit: '%',
        });
      } else {
        c.statusShift.show({
          tone: 'discovery',
          title: `Carina Rift Nursery ${uiCopy.statusAlerts.targetDecoded.titleSuffix}`,
          detail: uiCopy.statusAlerts.targetDecoded.detailFirst,
          prevValue: 50,
          nextValue: 62,
          unit: '%',
        });
      }
    },
    previewTransition: (kind: TransitionKind) => {
      const labels: Record<TransitionKind, { label: string; tone: 'warm' | 'cold' }> = {
        aperture_boot: { label: 'OPENING SKY APERTURE…', tone: 'cold' },
        optical_dive: { label: 'CALIBRATING TARGET…', tone: 'cold' },
        optical_pullback: { label: 'RETURNING TO SKY APERTURE…', tone: 'cold' },
        dream_submerge: { label: 'DRIFTING INTO SLEEP…', tone: 'warm' },
        dream_wake: { label: 'WAKING TO SKY APERTURE…', tone: 'cold' },
        overseer_slice: { label: 'OVERSEER // AUDIT INTERCEPT', tone: 'cold' },
      };
      const meta = labels[kind];
      c.transitions.play({
        kind,
        label: meta.label,
        tone: meta.tone,
        onMidpoint: () => {},
      });
    },
    exportTelemetry: () => {
      c.telemetry.downloadSummary(c.store.getState());
    },
    openFeedback: (tab) => {
      void c.feedbackOverlay?.openCapture(tab ?? 'capture');
    },
    resetAll: () => c.resetRunState(),
    getPerfSnapshot: () => c.getPerfSnapshotData(),
  };
  installPlaytestConsole({
    store: c.store,
    minigameHost: c.minigameHost,
    jumpToIntroStage: (stage) => bridge.jumpToIntroStage(stage),
  });
  return bridge;
}
