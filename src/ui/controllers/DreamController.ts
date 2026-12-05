import { dreamPersonaRooms, dreamWorld as dreamWorldData, shiftsData } from '../../content';
import type { AudioEngine } from '../../engine/AudioEngine';
import type { DialogueRunner, DialogueSnapshot } from '../../engine/DialogueRunner';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import type { DreamRitualOverlay } from '../../engine/DreamRitualOverlay';
import type { DreamFlashEvent, DreamWorldScene } from '../../engine/DreamWorldScene';
import type { OpticsScene } from '../../engine/OpticsScene';
import type { GameMode, GameState, StateStore } from '../../engine/StateStore';
import type { StoryletScheduler } from '../../engine/StoryletScheduler';
import type { VoiceEngine } from '../../engine/voice/VoiceEngine';
import type { DreamDirector } from '../directors/DreamDirector';
import type { ShiftDirector } from '../directors/ShiftDirector';
import type { FeedbackOverlay } from '../FeedbackOverlay';
import type { TransitionDirector } from '../TransitionDirector';
import type { DialogueFeedView } from '../views/DialogueFeedView';
import type { WakeupBriefingCanvas } from '../views/WakeupBriefingCanvas';
import type { CommsController } from './CommsController';

export interface DreamControllerDeps {
  root: HTMLElement;
  store: StateStore;
  audio: AudioEngine;
  voice: VoiceEngine;
  scheduler: StoryletScheduler;
  dialogueFeed: DialogueFeedView;
  dreamDialogue: DialogueRunner;
  overseerDialogue: DialogueRunner;
  dreamRitual: DreamRitualOverlay;
  dreamWorld: DreamWorldScene;
  dreamDirector: DreamDirector;
  shiftDirector: ShiftDirector;
  transitions: TransitionDirector;
  wakeupCanvas: WakeupBriefingCanvas;
  comms: CommsController;
  /** Renderers and overlays attached after construction. */
  late: () => {
    dream: DreamCanvas;
    optics: OpticsScene;
    feedbackOverlay: FeedbackOverlay | null;
    shellRefs: { dreamLayer: HTMLElement | null; overseerHeaderGlyph: HTMLElement | null } | undefined;
  };
}

/** What the dream layer needs from the rest of the UI. */
export interface DreamControllerHost {
  /** Clears every UI timer (including this controller's, via `clearTimers()`). */
  clearTimers(): void;
  hideSkyPsycheWhisper(): void;
  hideInstrumentBrief(): void;
  /** Closes any engaged instrument without the pull-back animation and hides its layer. */
  tearDownInstrument(): void;
  syncStateToUI(state: GameState): void;
  /** Forces the next sync to re-apply layer visibility. */
  invalidateVisibility(): void;
  modeToSelector(mode: GameMode): string;
  getDevAnomalyOverride(): { fractalStage: number; skyShellCoverage: number; dreamCrackBleed: number } | null;
}

/**
 * The dream layer: the dream cloud (persona rooms, memory flashes, wake threshold), dream dialogue,
 * sleep entry and wake-up rituals, and the Overseer audit interrupt. Owns their state and timers.
 */
export class DreamController {
  activeDreamSnapshot: DialogueSnapshot | null = null;
  activeOverseerSnapshot: DialogueSnapshot | null = null;
  pendingOverseerInterruptKnot: string | null = null;
  dreamSubmode: 'cloud' | 'dialogue' = 'dialogue';
  isEnteringDream = false;
  isWakingFromDream = false;
  isMeltingToRoom = false;
  lastDreamCloudConfigSig = '';
  private totalRealYearsElapsed = 0;
  private dreamCloudFlashTimer: number | null = null;
  private dreamSettleTimer: number | null = null;
  private overseerInterruptTimer: number | null = null;
  private overseerInterruptToken = 0;
  private overseerSliceTimer: number | null = null;
  private overseerRevealTimer: number | null = null;
  private overseerSpeakTimer: number | null = null;

  private readonly root: HTMLElement;
  private readonly store: StateStore;
  private readonly audio: AudioEngine;
  private readonly voice: VoiceEngine;
  private readonly scheduler: StoryletScheduler;
  private readonly dialogueFeed: DialogueFeedView;
  readonly dreamDialogue: DialogueRunner;
  private readonly overseerDialogue: DialogueRunner;
  private readonly dreamRitual: DreamRitualOverlay;
  private readonly dreamWorld: DreamWorldScene;
  private readonly dreamDirector: DreamDirector;
  private readonly shiftDirector: ShiftDirector;
  private readonly transitions: TransitionDirector;
  private readonly wakeupCanvas: WakeupBriefingCanvas;
  private readonly comms: CommsController;

  constructor(
    private readonly deps: DreamControllerDeps,
    private readonly host: DreamControllerHost
  ) {
    this.root = deps.root;
    this.store = deps.store;
    this.audio = deps.audio;
    this.voice = deps.voice;
    this.scheduler = deps.scheduler;
    this.dialogueFeed = deps.dialogueFeed;
    this.dreamDialogue = deps.dreamDialogue;
    this.overseerDialogue = deps.overseerDialogue;
    this.dreamRitual = deps.dreamRitual;
    this.dreamWorld = deps.dreamWorld;
    this.dreamDirector = deps.dreamDirector;
    this.shiftDirector = deps.shiftDirector;
    this.transitions = deps.transitions;
    this.wakeupCanvas = deps.wakeupCanvas;
    this.comms = deps.comms;
  }

  private get dream(): DreamCanvas {
    return this.deps.late().dream;
  }

  private get optics(): OpticsScene {
    return this.deps.late().optics;
  }

  private get feedbackOverlay(): FeedbackOverlay | null {
    return this.deps.late().feedbackOverlay;
  }

  private get shellRefs() {
    return this.deps.late().shellRefs;
  }

  /** Cancels the dream layer's timers and any running ritual. Called from the UI-wide `clearTimers()`. */
  clearTimers(): void {
    if (this.dreamSettleTimer !== null) {
      window.clearTimeout(this.dreamSettleTimer);
      this.dreamSettleTimer = null;
    }
    if (this.dreamCloudFlashTimer !== null) {
      window.clearTimeout(this.dreamCloudFlashTimer);
      this.dreamCloudFlashTimer = null;
    }
    this.hideDreamCloudFlashToast();
    this.dreamRitual.cancel();
    this.root.querySelector('.stage')?.classList.remove('is-dream-ritual-active');
    this.audio.setDreamRitualEnvelope?.(false, 0, 0, 0);
    this.isEnteringDream = false;
    this.isMeltingToRoom = false;
    if (this.overseerInterruptTimer !== null) {
      window.clearTimeout(this.overseerInterruptTimer);
      this.overseerInterruptTimer = null;
    }
    this.overseerInterruptToken++;
    this.pendingOverseerInterruptKnot = null;
    if (this.overseerSliceTimer !== null) {
      window.clearTimeout(this.overseerSliceTimer);
      this.overseerSliceTimer = null;
    }
    if (this.overseerRevealTimer !== null) {
      window.clearTimeout(this.overseerRevealTimer);
      this.overseerRevealTimer = null;
    }
    if (this.overseerSpeakTimer !== null) {
      window.clearTimeout(this.overseerSpeakTimer);
      this.overseerSpeakTimer = null;
    }
  }

  setDreamSubmode(submode: 'cloud' | 'dialogue'): void {
    this.dreamSubmode = submode;
    const layer = this.shellRefs?.dreamLayer ?? this.root.querySelector<HTMLElement>('#dream-layer');
    if (layer) {
      layer.dataset.dreamSubmode = submode;
    }
    this.host.invalidateVisibility();
  }

  computeDreamAnomalyBleed(state: GameState): number {
    const shiftDef = shiftsData.shifts.find((sh) => sh.shift === state.shift) ?? shiftsData.shifts[0];
    const crackPct = Math.round(
      (this.host.getDevAnomalyOverride()?.dreamCrackBleed ?? shiftDef?.anomalyPhase?.dreamCrackBleed ?? 0) * 100
    );
    return Math.max(0, Math.min(100, Math.max(state.anomalyProgress, crackPct)));
  }

  syncWakeThresholdHudButton(
    state: GameState,
    requiredRoomsBeforeWake = state.shift <= 1 ? 2 : 1
  ): void {
    const hud = this.root.querySelector<HTMLElement>('#dream-cloud-hud');
    if (!hud) return;
    let btn = hud.querySelector<HTMLButtonElement>('#btn-dream-wake-threshold');
    const uiCopyMap = dreamWorldData.uiCopy as { wakeThresholdLabel?: string };
    const labelText = `${uiCopyMap.wakeThresholdLabel ?? 'WAKE THRESHOLD'} ▸`;
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'btn-dream-wake-threshold';
      btn.type = 'button';
      btn.className = 'etched-action dream-wake-threshold-btn hidden';
      btn.textContent = labelText;
      btn.addEventListener('click', () => this.handleDreamWakeThreshold());
      hud.appendChild(btn);
    } else if (btn.textContent !== labelText) {
      btn.textContent = labelText;
    }
    const visitedCount = (state.dreamVisitedRoomsThisShift ?? []).length;
    btn.classList.toggle('hidden', visitedCount < requiredRoomsBeforeWake);
  }

  configureDreamWorldFromState(state: GameState): void {
    const activePersonaId = state.activeDreamPersonaId || 'phantom_spouse';
    const cachedPersonaIds =
      state.shift <= 1
        ? ['phantom_spouse', 'phantom_younger_self']
        : state.dreamPersonaCache && state.dreamPersonaCache.length > 0
          ? state.dreamPersonaCache
          : [activePersonaId, 'phantom_parent'];
    const requiredRoomsBeforeWake = state.shift <= 1 ? 2 : 1;
    const visitedRoomsThisShift = state.dreamVisitedRoomsThisShift ?? [];
    const anomalyBleed = this.computeDreamAnomalyBleed(state);
    const sig = `${state.shift}|${state.humanity}|${anomalyBleed}|${activePersonaId}|${cachedPersonaIds.join(',')}|${state.prunedPersonas.join(',')}|${visitedRoomsThisShift.join(',')}|${requiredRoomsBeforeWake}`;
    this.syncWakeThresholdHudButton(state, requiredRoomsBeforeWake);
    if (sig === this.lastDreamCloudConfigSig) return;
    this.lastDreamCloudConfigSig = sig;
    this.dreamWorld.configure({
      shift: state.shift,
      humanity: state.humanity,
      anomalyBleed,
      activePersonaId,
      cachedPersonaIds,
      prunedPersonas: state.prunedPersonas,
      visitedRoomsThisShift,
      requiredRoomsBeforeWake,
    });
  }

  handleDreamWakeThreshold(): void {
    if (
      this.isEnteringDream ||
      this.isMeltingToRoom ||
      this.isWakingFromDream ||
      this.dreamRitual.isActive()
    ) {
      return;
    }
    this.audio.playCue('tick');
    this.hideDreamCloudFlashToast();
    this.dreamWorld.setActive(false);
    this.setDreamSubmode('dialogue');
    const st = this.store.getState();
    const pid = st.activeDreamPersonaId || 'phantom_spouse';
    this.dream.setWakeProgress?.(0.55);
    this.dream.setActive(true);
    this.dream.setState(st.humanity, st.prunedPersonas.includes(pid), true, pid, 'base');
    this.store.setOverseerAuditActive(true);
    this.activeDreamSnapshot = null;
    const dreamScroll = this.root.querySelector<HTMLElement>('#dream-scroll');
    const dreamChoices = this.root.querySelector<HTMLElement>('#dream-choices');
    if (dreamScroll) dreamScroll.innerHTML = '';
    if (dreamChoices) dreamChoices.innerHTML = '';
    this.triggerOverseerInterrogation('overseer_interrogation');
  }

  returnToDreamCloud(): void {
    if (this.isMeltingToRoom || this.isWakingFromDream || this.dreamRitual.isActive()) return;
    this.isMeltingToRoom = true;
    this.voice.stop();
    this.hideOverseerPanel();
    this.hideDreamCloudFlashToast();

    const curr = this.store.getState();
    const resolvedPersonaId = curr.activeDreamPersonaId || 'phantom_spouse';
    const personaRooms = dreamPersonaRooms;
    const roomSpec = personaRooms[resolvedPersonaId] ?? personaRooms.phantom_spouse;
    const anomalyBleed = this.computeDreamAnomalyBleed(curr);

    this.audio.playCue('dream_melt');
    this.dreamRitual.playRoomMelt({
      direction: 'leave_room',
      durationSec: 6.5,
      blurSoftness: 1.15,
      humanity: curr.humanity,
      anomalyBleed,
      personaImageKey: roomSpec.imageKey,
      roomLabel: roomSpec.roomLabel,
      onAudioEnvelope: (warmth, tension, submersion) => {
        this.audio.setDreamRitualEnvelope?.(true, warmth, tension, submersion);
      },
      onMidpoint: () => {
        this.setDreamSubmode('cloud');
        this.lastDreamCloudConfigSig = '';
        const latest = this.store.getState();
        this.configureDreamWorldFromState(latest);
        this.dreamWorld.setActive(true);
        this.dream.setActive(false);
        this.host.syncStateToUI(latest);
      },
      onComplete: () => {
        this.isMeltingToRoom = false;
        this.audio.setDreamRitualEnvelope?.(false, 0, 0, 0);
      },
    });
  }

  showDreamCloudFlashToast(flash: DreamFlashEvent): void {
    const toast = this.root.querySelector<HTMLElement>('#dream-cloud-flash-toast');
    if (!toast) return;
    const escHtml = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    toast.innerHTML = `
      <div class="dream-cloud-flash-tag">${escHtml(flash.sensoryTag)}</div>
      <div class="dream-cloud-flash-title">${escHtml(flash.title)}</div>
      <div class="dream-cloud-flash-whisper">“${escHtml(flash.whisper)}”</div>
    `;
    toast.classList.add('is-visible');
    if (this.dreamCloudFlashTimer !== null) {
      window.clearTimeout(this.dreamCloudFlashTimer);
    }
    this.dreamCloudFlashTimer = window.setTimeout(() => {
      this.dreamCloudFlashTimer = null;
      toast.classList.remove('is-visible');
    }, 4800);
  }

  hideDreamCloudFlashToast(): void {
    const toast = this.root.querySelector<HTMLElement>('#dream-cloud-flash-toast');
    toast?.classList.remove('is-visible');
  }

  enterDreamCloudSequence(): void {
    if (this.isEnteringDream || this.dreamRitual.isActive()) return;
    this.host.clearTimers();
    this.isWakingFromDream = false;
    this.isMeltingToRoom = false;
    this.audio.updateProbeSignal(0, 0, 0);
    this.voice.stop();
    this.comms.closeSiblingComms();
    this.comms.hideCommsToast();
    this.host.hideSkyPsycheWhisper();
    this.isEnteringDream = true;
    this.host.hideInstrumentBrief();
    this.wakeupCanvas.setActive(false);
    this.dream.setHumanityOscillation?.(null);
    this.dream.setDrowsyPeek?.(false);
    this.dream.setWakeProgress?.(1.0);

    this.host.tearDownInstrument();

    const currState = this.store.getState();
    const targetPersona = currState.activeDreamPersonaId || 'phantom_spouse';
    const anomalyBleed = this.computeDreamAnomalyBleed(currState);
    this.dream.prewarm?.(targetPersona, 'base');

    this.lastDreamCloudConfigSig = '';
    this.configureDreamWorldFromState(currState);
    this.dreamWorld.resetCamera();
    this.root.querySelector('#dream-cloud-explore-hint')?.classList.remove('is-faded');
    this.hideDreamCloudFlashToast();
    this.root.querySelector('.stage')?.classList.add('is-dream-ritual-active');

    this.dreamRitual.playSleepEntry({
      durationSec: 24,
      humanity: currState.humanity,
      anomalyBleed,
      onAudioEnvelope: (warmth, tension, submersion) => {
        this.audio.setDreamRitualEnvelope?.(true, warmth, tension, submersion);
      },
      onLidsClosed: () => {
        this.isEnteringDream = false;
        this.host.hideInstrumentBrief();
        this.hideOverseerPanel();
        this.optics?.setAmbientDrift(false);
        this.setDreamSubmode('cloud');
        this.store.enterDream();
        this.lastDreamCloudConfigSig = '';
        this.configureDreamWorldFromState(this.store.getState());
        this.dreamWorld.setActive(true);
        this.dream.setActive(false);
      },
      onComplete: () => {
        this.isEnteringDream = false;
        this.root.querySelector('.stage')?.classList.remove('is-dream-ritual-active');
        this.audio.setDreamRitualEnvelope?.(false, 0, 0, 0);
      },
    });
  }

  enterPersonaFromCloud(
    personaId: string,
    originNorm?: { x: number; y: number }
  ): void {
    if (this.isMeltingToRoom || this.dreamRitual.isActive()) return;
    this.isMeltingToRoom = true;
    this.hideDreamCloudFlashToast();

    const curr = this.store.getState();
    const resolvedPersonaId = personaId || curr.activeDreamPersonaId || 'phantom_spouse';
    if (resolvedPersonaId !== curr.activeDreamPersonaId) {
      this.store.setActiveDreamPersona(resolvedPersonaId);
    }
    const personaRooms = dreamPersonaRooms;
    const roomSpec = personaRooms[resolvedPersonaId] ?? personaRooms.phantom_spouse;
    const anomalyBleed = this.computeDreamAnomalyBleed(curr);

    this.dream.prewarm?.(resolvedPersonaId, 'base');
    this.audio.playCue('dream_melt');

    this.dreamRitual.playRoomMelt({
      direction: 'enter_room',
      durationSec: 6.5,
      blurSoftness: 1.15,
      humanity: curr.humanity,
      anomalyBleed,
      personaImageKey: roomSpec.imageKey,
      roomLabel: roomSpec.roomLabel,
      originNorm,
      onAudioEnvelope: (warmth, tension, submersion) => {
        this.audio.setDreamRitualEnvelope?.(true, warmth, tension, submersion);
      },
      onMidpoint: () => {
        this.dreamWorld.setActive(false);
        this.setDreamSubmode('dialogue');
        this.store.recordDreamRoomVisit(resolvedPersonaId);
        const st = this.store.getState();
        this.dream.setWakeProgress?.(1.0);
        this.dream.setActive(true);
        this.dream.setState(
          st.humanity,
          st.prunedPersonas.includes(resolvedPersonaId),
          false,
          resolvedPersonaId,
          'base'
        );
        this.hideOverseerPanel();
        const candidateKnot =
          st.shift <= 1
            ? this.shiftDirector.resolveDreamKnotForPersona(st.shift, resolvedPersonaId)
            : this.scheduler.pickAvailable(st, 'dream_2d')?.knot ??
              this.shiftDirector.resolveDreamKnotForPersona(st.shift, resolvedPersonaId);
        const knot = this.dreamDialogue.hasKnot(candidateKnot)
          ? candidateKnot
          : 'dream_shift1_audit';
        this.startDreamDialogue(knot);
        this.host.syncStateToUI(this.store.getState());
      },
      onComplete: () => {
        this.isMeltingToRoom = false;
        this.audio.setDreamRitualEnvelope?.(false, 0, 0, 0);
      },
    });
  }

  enterDreamVariant(variant: 'current' | 'high' | 'low', afterStart?: () => void): void {
    this.host.clearTimers();
    this.isWakingFromDream = false;
    this.dreamWorld.setActive(false);
    this.setDreamSubmode('dialogue');
    this.audio.updateProbeSignal(0, 0, 0);
    this.voice.stop();
    this.comms.closeSiblingComms();
    this.comms.hideCommsToast();
    this.host.hideSkyPsycheWhisper();
    this.isEnteringDream = true;
    this.host.hideInstrumentBrief();
    this.wakeupCanvas.setActive(false);
    this.dream.setHumanityOscillation?.(null);
    this.dream.setDrowsyPeek?.(false);
    this.dream.setWakeProgress?.(1.0);

    this.host.tearDownInstrument();

    const label =
      variant === 'high'
        ? 'OPENING WARM MEMORY…'
        : variant === 'low'
          ? 'OPENING FADED MEMORY…'
          : 'DRIFTING INTO SLEEP…';
    const currState = this.store.getState();
    const targetH = variant === 'high' ? 84 : variant === 'low' ? 24 : currState.humanity;
    const targetPersona = currState.activeDreamPersonaId || 'phantom_spouse';
    // Pre-warm WebGL + portrait texture ahead of midpoint so the starlight-to-impasto melt paints frame 1 live
    this.dream.prewarm?.(targetPersona, 'base');

    this.transitions.play({
      kind: 'dream_submerge',
      label,
      tone: targetH >= 45 ? 'warm' : 'cold',
      fromSelector: this.host.modeToSelector(currState.mode),
      toSelector: '#dream-layer',
      onMidpoint: () => {
        this.isEnteringDream = false;
        this.host.hideInstrumentBrief();
        this.optics?.setAmbientDrift(false);
        // Director preview variants force a warm or cold snapshot (dev-only entry point).
        if (variant === 'high') {
          this.store.devPatch({
            mode: 'dream_2d',
            maxHumanity: 90,
            humanity: 84,
            chaosDrift: 22,
            prunedPersonas: [],
            overseerAuditActive: false,
            lastAuditOutcome: 'none',
          });
        } else if (variant === 'low') {
          this.store.devPatch({
            mode: 'dream_2d',
            maxHumanity: 48,
            humanity: 24,
            chaosDrift: 12,
            opticalFidelity: 0.92,
            prunedPersonas: ['phantom_spouse'],
            overseerAuditActive: false,
            lastAuditOutcome: 'none',
          });
        } else {
          this.store.enterDream();
        }

        this.dream.triggerEntranceReveal?.(2.45);
        this.hideOverseerPanel();
        if (this.dreamSettleTimer !== null) window.clearTimeout(this.dreamSettleTimer);
        this.dreamSettleTimer = window.setTimeout(() => {
          this.dreamSettleTimer = null;
          const st = this.store.getState();
          if (st.mode === 'dream_2d') {
            const candidateKnot =
              st.shift <= 1
                ? this.shiftDirector.resolveDreamKnotForPersona(
                    st.shift,
                    st.activeDreamPersonaId || 'phantom_spouse'
                  )
                : this.scheduler.pickAvailable(st, 'dream_2d')?.knot ??
                  this.shiftDirector.resolveDreamKnotForPersona(
                    st.shift,
                    st.activeDreamPersonaId || 'phantom_spouse'
                  );
            const knot = this.dreamDialogue.hasKnot(candidateKnot)
              ? candidateKnot
              : 'dream_shift1_audit';
            this.startDreamDialogue(knot);
            afterStart?.();
          }
        }, 2150);
      },
    });
  }

  startDreamDialogue(knot: string, preserveActivePersona = false): void {
    this.activeDreamSnapshot = this.dreamDialogue.startKnot(knot);
    const inferredPersona = preserveActivePersona
      ? undefined
      : this.activeDreamSnapshot.entries
          .map((e) => e.speaker)
          .find((sp) => sp.startsWith('phantom_') && sp !== 'phantom_upload_witness');
    const st = this.store.getState();
    const targetPersona = inferredPersona ?? (st.activeDreamPersonaId || 'phantom_spouse');
    if (inferredPersona && st.activeDreamPersonaId !== inferredPersona) {
      this.store.setActiveDreamPersona(inferredPersona);
    }
    const latest = this.store.getState();
    const firstTableau =
      this.activeDreamSnapshot.entries.find((e) => e.tableauCue)?.tableauCue ?? 'base';
    this.dream.setState(
      latest.humanity,
      latest.prunedPersonas.includes(targetPersona),
      latest.overseerAuditActive,
      targetPersona,
      firstTableau,
      false
    );
    this.dialogueFeed.speakEntriesIfImmediate(this.activeDreamSnapshot.lastAddedEntries);
    this.renderDreamDialogue();
  }

  wakeFromDreamToSky(): void {
    if (this.isWakingFromDream || this.dreamRitual.isActive()) return;
    this.isWakingFromDream = true;
    this.voice.stop();
    const prevSnapshot = this.store.getState();
    const shouldHibernate = prevSnapshot.shift < 6;
    const currShiftSpec = shiftsData.shifts.find((sh) => sh.shift === prevSnapshot.shift);
    const yearsSlept = shouldHibernate ? (currShiftSpec?.realHibernationYearsAfter ?? 5.0) : 0;
    const anomalyBleed = this.computeDreamAnomalyBleed(prevSnapshot);
    this.root.querySelector('.stage')?.classList.add('is-dream-ritual-active');

    this.dreamRitual.playSleepExit({
      durationSec: 24,
      yearsSlept,
      shiftFrom: prevSnapshot.shift,
      humanity: prevSnapshot.humanity,
      anomalyBleed,
      onAudioEnvelope: (warmth, tension, submersion) => {
        this.audio.setDreamRitualEnvelope?.(true, warmth, tension, submersion);
      },
      onLidsClosed: () => {
        this.hideOverseerPanel();
        this.root.querySelector('#dream-ribbon')?.classList.remove('receded');
        this.dreamWorld.setActive(false);
        this.dream.setActive(false);
        this.dream.setWakeProgress?.(1.0);
        this.setDreamSubmode('dialogue');
        const prev = this.store.getState();
        if (prev.introStage !== 'complete') {
          this.store.setIntroStage('complete');
        }
        if (prev.shift < 6) {
          this.store.advanceShift({ silent: true });
          this.totalRealYearsElapsed += yearsSlept;
        }
        this.optics.setAmbientDrift(false);
        this.optics.triggerPullbackArrival?.();
        this.store.wakeToSky();
      },
      onComplete: () => {
        this.isWakingFromDream = false;
        this.root.querySelector('.stage')?.classList.remove('is-dream-ritual-active');
        this.audio.setDreamRitualEnvelope?.(false, 0, 0, 0);
        if (shouldHibernate) {
          this.comms.proactiveCommsSent = false;
          this.comms.scheduleProactiveComms();
        }
      },
    });
  }

  renderDreamDialogue(): void {
    if (!this.activeDreamSnapshot) return;
    const applyDreamTableau = (tableauKey?: string) => {
      if (!tableauKey) return;
      const st = this.store.getState();
      const pid = st.activeDreamPersonaId || 'phantom_spouse';
      this.dream.setState(
        st.humanity,
        st.prunedPersonas.includes(pid),
        st.overseerAuditActive,
        pid,
        tableauKey
      );
    };

    const returnCloudCta = (dreamWorldData.uiCopy as { returnCloudCta?: string }).returnCloudCta;
    this.dialogueFeed.renderInto('#dream-scroll', '#dream-choices', this.activeDreamSnapshot, {
      onEntryRevealed: (entry) => {
        applyDreamTableau(entry.tableauCue);
      },
      onChoose: (idx) => {
        this.dialogueFeed.handleChoice('#dream-scroll', '#dream-choices', this.dreamDialogue, idx, (snap) => {
          this.activeDreamSnapshot = snap;
          this.renderDreamDialogue();
          if (snap.autoInterruptKnot) {
            this.scheduleOverseerInterrupt(snap.autoInterruptKnot);
          }
        });
      },
      returnCloudLabel: returnCloudCta,
      onReturnToCloud: () => this.returnToDreamCloud(),
      onWakeToSky: () => this.wakeFromDreamToSky(),
    });
  }

  scheduleOverseerInterrupt(knot: string): void {
    if (this.overseerInterruptTimer !== null) {
      window.clearTimeout(this.overseerInterruptTimer);
      this.overseerInterruptTimer = null;
    }
    const token = ++this.overseerInterruptToken;

    const choicesEl = this.root.querySelector<HTMLElement>('#dream-choices');
    if (choicesEl) {
      choicesEl.innerHTML = `
        <button class="choice-line audit-incoming-btn is-tier-action" id="btn-audit-now" type="button">
          <span class="choice-num">!</span>
          <span class="choice-body">OVERSEER AUDIT APPROACHING…</span>
        </button>
      `;
      choicesEl.querySelector('#btn-audit-now')?.addEventListener('click', () => {
        this.triggerOverseerInterrogation(knot);
      });
      this.dialogueFeed.scrollToLatest(this.root.querySelector<HTMLElement>('#dream-scroll'));
    }

    void this.voice.waitForQueueNearEnd(0, 4800).then(() => {
      if (token !== this.overseerInterruptToken) return;
      this.overseerInterruptTimer = window.setTimeout(() => {
        this.overseerInterruptTimer = null;
        if (token === this.overseerInterruptToken) {
          if (this.feedbackOverlay?.isOpen()) {
            this.pendingOverseerInterruptKnot = knot;
            return;
          }
          this.triggerOverseerInterrogation(knot);
        }
      }, 1600);
    });
  }

  triggerOverseerInterrogation(knot = 'overseer_interrogation'): void {
    this.overseerInterruptToken++;
    this.pendingOverseerInterruptKnot = null;
    if (this.overseerInterruptTimer !== null) {
      window.clearTimeout(this.overseerInterruptTimer);
      this.overseerInterruptTimer = null;
    }
    if (this.overseerRevealTimer !== null) {
      window.clearTimeout(this.overseerRevealTimer);
      this.overseerRevealTimer = null;
    }
    if (this.overseerSpeakTimer !== null) {
      window.clearTimeout(this.overseerSpeakTimer);
      this.overseerSpeakTimer = null;
    }
    const revealToken = ++this.overseerInterruptToken;

    this.host.hideInstrumentBrief();
    this.audio.playCue('overseer_slice');
    this.dream.triggerSlicePulse?.();
    const visualPane = this.root.querySelector<HTMLElement>('.dream-visual-pane');
    if (visualPane) {
      visualPane.classList.remove('is-slicing');
      void visualPane.offsetWidth;
      visualPane.classList.add('is-slicing');
      if (this.overseerSliceTimer !== null) window.clearTimeout(this.overseerSliceTimer);
      this.overseerSliceTimer = window.setTimeout(() => {
        visualPane.classList.remove('is-slicing');
        this.overseerSliceTimer = null;
      }, 950);
    }

    this.transitions.playOverlayPulse('overseer_slice', 'OVERSEER // AUDIT INTERCEPT', undefined, {
      midpointMs: 240,
      durationMs: 1350,
    });
    this.root.querySelector('#dream-ribbon')?.classList.add('receded');

    this.overseerRevealTimer = window.setTimeout(() => {
      this.overseerRevealTimer = null;
      if (revealToken !== this.overseerInterruptToken) return;
      this.root.querySelector('#overseer-panel')?.classList.remove('hidden');
      this.activeOverseerSnapshot = this.overseerDialogue.startKnot(knot);
      this.updateOverseerHeaderGlyph(this.store.getState());
      this.renderOverseerDialogue();
      const entriesToSpeak = this.activeOverseerSnapshot.lastAddedEntries;
      if (!this.dialogueFeed.isContemplative()) {
        this.overseerSpeakTimer = window.setTimeout(() => {
          this.overseerSpeakTimer = null;
          if (revealToken === this.overseerInterruptToken) {
            this.dialogueFeed.speakEntriesIfImmediate(entriesToSpeak);
          }
        }, 550);
      }
    }, 720);
  }

  hideOverseerPanel(): void {
    this.overseerInterruptToken++;
    this.pendingOverseerInterruptKnot = null;
    if (this.overseerRevealTimer !== null) {
      window.clearTimeout(this.overseerRevealTimer);
      this.overseerRevealTimer = null;
    }
    if (this.overseerSpeakTimer !== null) {
      window.clearTimeout(this.overseerSpeakTimer);
      this.overseerSpeakTimer = null;
    }
    this.dialogueFeed.clearReplyBeatTimer();
    this.root.querySelector('#dream-ribbon')?.classList.remove('receded');
    this.root.querySelector('#overseer-panel')?.classList.add('hidden');
  }

  renderOverseerDialogue(): void {
    if (!this.activeOverseerSnapshot) return;
    this.updateOverseerHeaderGlyph(this.store.getState());

    this.dialogueFeed.renderInto('#overseer-scroll', '#overseer-choices', this.activeOverseerSnapshot, {
      onChoose: (idx) => {
        this.dialogueFeed.handleChoice('#overseer-scroll', '#overseer-choices', this.overseerDialogue, idx, (snap) => {
          this.activeOverseerSnapshot = snap;
          this.renderOverseerDialogue();
        });
      },
      onResumeDream: (nextKnot) => this.resumeDreamAfterOverseer(nextKnot),
      onWakeToSky: () => this.wakeFromDreamToSky(),
    });
  }

  updateOverseerHeaderGlyph(s: GameState): void {
    this.dreamDirector.renderOverseerHeaderGlyph(
      this.shellRefs?.overseerHeaderGlyph ?? this.root.querySelector<HTMLElement>('#overseer-header-glyph'),
      s
    );
  }

  resumeDreamAfterOverseer(knot: string): void {
    this.hideOverseerPanel();
    this.dream.setWakeProgress?.(1.0);
    this.store.setOverseerAuditActive(false);
    this.activeDreamSnapshot = this.dreamDialogue.appendKnot(knot);
    this.dialogueFeed.speakEntriesIfImmediate(this.activeDreamSnapshot.lastAddedEntries);
    this.renderDreamDialogue();
  }
}
