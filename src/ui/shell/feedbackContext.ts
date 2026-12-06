import type { AudioEngine } from '../../engine/AudioEngine';
import type { DialogueSnapshot } from '../../engine/DialogueRunner';
import { captureStageScreenshot } from '../../engine/feedback/screenshotCapture';
import type { FeedbackContextSnapshot, FeedbackDialogueContext } from '../../engine/feedback/types';
import type { VoiceEngine } from '../../engine/voice/VoiceEngine';
import { FeedbackOverlay } from '../views/FeedbackOverlay';
import { filterVisibleDialogueEntries, stripInlineHighlights } from '../views/DialogueFeedView';
import type { ShellParts } from './composeShell';

/** The playtest feedback overlay (`?feedback=1` or Settings) and the context a report carries. */
export function createFeedbackOverlay(p: ShellParts, onModalChange: () => void): FeedbackOverlay {
  return new FeedbackOverlay({
    settingsStore: p.settingsStore,
    getContext: () => buildFeedbackContext(p),
    onBeforeOpen: () => {
      setFeedbackAudioSuppressed(p, true);
    },
    captureScreenshot: () => {
      const stageEl = p.shellRefs?.stage;
      if (!stageEl) return Promise.resolve(null);
      return captureStageScreenshot(stageEl, [
        () => p.r.optics?.renderForCapture?.() ?? null,
        () => p.r.dream?.renderForCapture?.() ?? null,
        () => p.dreamWorld?.renderForCapture?.() ?? null,
        () => p.r.showcase?.renderForCapture?.() ?? null,
      ]);
    },
    getTelemetrySummary: () => p.telemetry.exportSummary(p.store.getState()),
    onOpenChange: (open) => {
      setFeedbackAudioSuppressed(p, open);
      onModalChange();
      if (!open && p.dreamCtl.pendingOverseerInterruptKnot) {
        const deferredKnot = p.dreamCtl.pendingOverseerInterruptKnot;
        p.dreamCtl.pendingOverseerInterruptKnot = null;
        p.dreamCtl.triggerOverseerInterrogation(deferredKnot);
      }
    },
  });
}

export function setFeedbackAudioSuppressed(p: ShellParts, suppressed: boolean): void {
  const voiceWithSuppression = p.voice as VoiceEngine & {
    setSuppressed?: (flag: boolean) => void;
  };
  if (typeof voiceWithSuppression.setSuppressed === 'function') {
    voiceWithSuppression.setSuppressed(suppressed);
  } else if (suppressed) {
    p.voice.stop();
  }
  const audioWithSuppression = p.audio as AudioEngine & {
    setModalAudioSuppression?: (mode: 'none' | 'muted') => void;
  };
  audioWithSuppression.setModalAudioSuppression?.(suppressed ? 'muted' : 'none');
}

export function getPerfSnapshotData(p: ShellParts) {
  const mode = p.store.getState().mode;
  const bootVisual = p.bootView.getVisualMode();
  const isMinigame = mode === 'waking_3d' && p.instrument.activeTargetId !== null;
  const info = isMinigame
    ? p.r.showcase.getPerfInfo?.()
    : mode === 'waking_3d'
      ? p.r.optics.getPerfInfo?.()
      : mode === 'dream_2d'
        ? p.r.dream.getPerfInfo?.()
        : mode === 'boot'
          ? bootVisual === 'breath' || bootVisual === 'prologue_assistant'
            ? p.r.dream.getPerfInfo?.()
            : p.r.optics.getPerfInfo?.()
          : undefined;
  return {
    mode,
    active: info?.active ?? false,
    calls: info?.calls ?? 0,
    triangles: info?.triangles ?? 0,
    geometries: info?.geometries ?? 0,
    textures: info?.textures ?? 0,
    dpr: info?.dpr ?? 1,
  };
}

export function buildFeedbackContext(p: ShellParts): FeedbackContextSnapshot {
  const s = p.store.getState();
  const settings = p.settingsStore.getSettings();
  const overseerOpen = !p.root.querySelector('#overseer-panel')?.classList.contains('hidden');
  const commsOpen = !p.root.querySelector('#comms-panel')?.classList.contains('hidden');
  const futureOpen = !p.root.querySelector('#future-panel')?.classList.contains('hidden');
  const minigameInfo = p.minigameHost.getFeedbackInfo();

  let dialogue: FeedbackDialogueContext | null = null;
  let activeSnap: DialogueSnapshot | null = null;
  let activeChannel: FeedbackDialogueContext['channel'] | null = null;

  if (overseerOpen && p.dreamCtl.activeOverseerSnapshot) {
    activeSnap = p.dreamCtl.activeOverseerSnapshot;
    activeChannel = 'overseer';
  } else if (commsOpen && p.comms.activeCommsSnapshot) {
    activeSnap = p.comms.activeCommsSnapshot;
    activeChannel = 'comms';
  } else if (s.mode === 'boot' && p.prologue.prologuePhase === 'assistant' && p.prologue.activePrologueSnap) {
    activeSnap = p.prologue.activePrologueSnap;
    activeChannel = 'prologue';
  } else if (s.mode === 'dream_2d' && p.dreamCtl.activeDreamSnapshot) {
    activeSnap = p.dreamCtl.activeDreamSnapshot;
    activeChannel = 'dream';
  }

  if (activeSnap && activeChannel) {
    const visible = filterVisibleDialogueEntries(activeSnap.entries);
    const recent = visible.slice(-6).map((e) => ({
      ...(e.lineId ? { lineId: e.lineId } : {}),
      speaker: e.speaker,
      ...(e.emotion ? { emotion: e.emotion } : {}),
      ...(e.tableauCue ? { tableauCue: e.tableauCue } : {}),
      text: stripInlineHighlights(e.text),
      ...(e.isPlayerChoice ? { isPlayerChoice: true } : {}),
    }));
    const lastTableau =
      activeChannel === 'prologue'
        ? p.prologue.prologueTableau
        : [...visible].reverse().find((e) => e.tableauCue)?.tableauCue;

    dialogue = {
      channel: activeChannel,
      knot: activeSnap.knot,
      ...(lastTableau ? { tableau: lastTableau } : {}),
      activeVoiceLineId: p.voice.getActiveLineId?.() ?? null,
      activeVoiceSpeaker: p.voice.getActiveSpeaker?.() ?? null,
      visibleEntryCount: visible.length,
      recentEntries: recent,
      currentChoices: activeSnap.choices.map((c) => ({
        index: c.index,
        ...(c.kind ? { kind: c.kind } : {}),
        ...(c.weight ? { weight: c.weight } : {}),
        text: stripInlineHighlights(c.text),
        ...(c.costHint ? { costHint: c.costHint } : {}),
      })),
    };
  } else if (futureOpen) {
    dialogue = {
      channel: 'future',
      knot: 'future_preview',
      activeVoiceLineId: p.voice.getActiveLineId?.() ?? null,
      activeVoiceSpeaker: p.voice.getActiveSpeaker?.() ?? null,
      visibleEntryCount: 0,
      recentEntries: [],
      currentChoices: [],
    };
  }

  let screenSummary = `Shift ${s.shift} · ${s.mode}`;
  if (s.mode === 'boot') {
    screenSummary =
      p.prologue.prologuePhase === 'title'
        ? `Shift ${s.shift} · Title Screen`
        : `Shift ${s.shift} · Prologue (${p.prologue.prologuePhase})`;
  } else if (overseerOpen) {
    screenSummary = `Shift ${s.shift} · Overseer Audit`;
  } else if (commsOpen) {
    screenSummary = `Shift ${s.shift} · Sibling Comms`;
  } else if (minigameInfo) {
    screenSummary = `Shift ${s.shift} · Minigame ${minigameInfo.instrumentCode || minigameInfo.id}`;
  } else if (s.mode === 'waking_3d') {
    screenSummary = `Shift ${s.shift} · 3D Sky`;
  } else if (s.mode === 'dream_2d') {
    screenSummary =
      p.dreamCtl.dreamSubmode === 'cloud'
        ? `Shift ${s.shift} · Dream Cloud`
        : `Shift ${s.shift} · Dream (${s.activeDreamPersonaId})`;
  } else if (s.mode === 'ending') {
    screenSummary = `Ending · ${s.endingId ?? 'epilogue'}`;
  }

  const opticsTelemetry = p.sky.lastTelemetry;

  return {
    capturedAtIso: new Date().toISOString(),
    url: typeof window !== 'undefined' ? window.location.href : '',
    viewport: {
      width: typeof window !== 'undefined' ? window.innerWidth : 1280,
      height: typeof window !== 'undefined' ? window.innerHeight : 720,
      dpr: typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
    },
    screenSummary,
    gameState: { ...s },
    activeSurfaces: {
      settingsOpen: p.settingsView.isOpen(),
      codexOpen: p.codexView.isOpen(),
      signalComposerOpen: p.signalComposerView.isOpen(),
      commsOpen,
      overseerOpen,
      futureOpen,
      minigameActive: Boolean(minigameInfo),
    },
    dialogue,
    optics:
      s.mode === 'waking_3d' && !minigameInfo && opticsTelemetry
        ? {
            raDeg: Number(opticsTelemetry.raDeg.toFixed(2)),
            decDeg: Number(opticsTelemetry.decDeg.toFixed(2)),
            fovDeg: Number(opticsTelemetry.fovDeg.toFixed(2)),
            zoomStage: opticsTelemetry.zoomStage,
            alignmentScore: Number(opticsTelemetry.alignmentScore.toFixed(3)),
            wavelengthMatch: Number(opticsTelemetry.wavelengthMatch.toFixed(3)),
            lockProgress: Number(opticsTelemetry.lockProgress.toFixed(3)),
            focusedTargetId: opticsTelemetry.focusedAnomaly?.id ?? null,
            focusedTargetLabel: opticsTelemetry.focusedAnomaly?.label ?? null,
          }
        : null,
    minigame: minigameInfo,
    audio: {
      activeMusicCueLabel: p.audio.getMusicDirector().getActiveCueLabel(),
      muted: p.audio.isMuted(),
      voiceEnabled: settings.masterEnabled && settings.voiceEnabled,
      dialoguePacing: settings.dialoguePacing,
    },
    perf: getPerfSnapshotData(p),
    recentConsole: p.consoleCapture.getRecent(25),
    recentTelemetryEvents: p.telemetry.getEvents().slice(-20),
  };
}
