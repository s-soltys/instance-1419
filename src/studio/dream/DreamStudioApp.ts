import './dreamStudio.css';
import { renderObjectGlyph } from '../../ui/SpeakerAvatar';
import { DreamAudioEngine } from './dreamAudio';
import {
  CLOUD_PALETTE_LABELS,
  createDreamAssetBank,
  DREAM_PERSONAS,
  DREAM_WORLDS,
  getRitualSpec,
  getRoomTransitionSpec,
  getWorldSpec,
  loadDreamDecisions,
  MEMORY_FLASHES,
  OVERSEER_STYLE_LABELS,
  RITUAL_TRANSITIONS,
  ROOM_TRANSITIONS,
  saveDreamDecisions,
} from './dreamCatalog';
import { createRitualTransitionRenderer, type RitualTransitionRenderer } from './transitions/ritualTransitions';
import type {
  CastingRating,
  DreamAssetBank,
  DreamCastingDecisions,
  DreamPersonaPreview,
  DreamWorldCallbacks,
  DreamWorldId,
  DreamWorldInputState,
  DreamWorldInstance,
  MemoryFlashSpec,
  RitualFrameTelemetry,
  RitualTransitionId,
  RoomTransitionDirection,
  RoomTransitionId,
  TransitionDirection,
} from './types';
import { VisualLockInPanel } from './VisualLockInPanel';
import { createDreamWorldPartA, type WorldPartAId } from './worlds/worldsPartA';
import { createDreamWorldPartB, type WorldPartBId } from './worlds/worldsPartB';

type StudioTab = 'rituals' | 'worlds' | 'room' | 'quiz';
type FullArcPhase = 'setup' | 'entry' | 'world' | 'overseer' | 'exit' | 'complete';

interface LiveRoomTransitionState {
  scope: 'stage' | 'arc';
  direction: RoomTransitionDirection;
  transitionId: RoomTransitionId;
  persona: DreamPersonaPreview;
  tSec: number;
  durationSec: number;
  openedDialogue: boolean;
}

const PART_A_IDS = new Set<DreamWorldId>([
  'c1_cloud_surfaces',
  'c2_mist_windowpanes',
  'c3_vapor_curtains',
]);

const PERSONA_GLYPH_MAP: Record<string, string> = {
  phantom_spouse: 'chipped_mug',
  phantom_parent: 'glasses',
  phantom_afternoon_stranger: 'transit_ticket',
  phantom_waiting_room: 'vending_coin',
};

const PERSONA_SHORT_LABELS: Record<string, string> = {
  phantom_spouse: 'SPOUSE · KITCHEN',
  phantom_parent: 'PROGENITOR · BEDSIDE',
  phantom_afternoon_stranger: 'STRANGER · BENCH',
  phantom_waiting_room: 'COHORT · CORRIDOR',
};

const LOCKABLE_AXES = ['cloudPalette', 'flashStyle', 'overseerStyle', 'roomCadence'] as const;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTimecode(sec: number): string {
  const s = Math.max(0, sec);
  const mins = Math.floor(s / 60);
  const rem = s - mins * 60;
  const whole = Math.floor(rem);
  const tenths = Math.floor((rem - whole) * 10);
  return `${String(mins).padStart(2, '0')}:${String(whole).padStart(2, '0')}.${tenths}`;
}

function ratingBadgeHtml(rating: CastingRating | undefined): string {
  if (rating === 'top') return '<span class="ds-rating-mark is-top" title="Top Pick">★</span>';
  if (rating === 'like') return '<span class="ds-rating-mark is-like" title="Like">♥</span>';
  if (rating === 'skip') return '<span class="ds-rating-mark is-skip" title="Skip">×</span>';
  return '<span class="ds-rating-mark" style="opacity:0.25">·</span>';
}

function renderBrandEmblemSvg(): string {
  return `<svg class="ds-brand-emblem" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="none" stroke="rgba(235,176,98,0.68)" stroke-width="1.1"/>
    <circle cx="12" cy="12" r="5" fill="none" stroke="rgba(128,194,219,0.58)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
    <circle cx="12" cy="12" r="1.6" fill="#ebb062"/>
  </svg>`;
}

function renderOverseerReticleSvg(): string {
  return `<svg class="ds-overseer-sigil" viewBox="0 0 36 36" aria-hidden="true">
    <circle cx="18" cy="18" r="14" fill="none" stroke="#d8ecfa" stroke-opacity="0.52" stroke-width="1.1" stroke-dasharray="12 5"/>
    <circle cx="18" cy="18" r="8.5" fill="none" stroke="#80c2db" stroke-opacity="0.78" stroke-width="1.1"/>
    <line x1="18" y1="3" x2="18" y2="9" stroke="#d8ecfa" stroke-width="1.1"/>
    <line x1="18" y1="27" x2="18" y2="33" stroke="#d8ecfa" stroke-width="1.1"/>
    <line x1="3" y1="18" x2="9" y2="18" stroke="#d8ecfa" stroke-width="1.1"/>
    <line x1="27" y1="18" x2="33" y2="18" stroke="#d8ecfa" stroke-width="1.1"/>
  </svg>`;
}

export class DreamStudioApp {
  private readonly root: HTMLElement;
  private readonly shell: HTMLElement;
  private readonly audio: DreamAudioEngine;
  private readonly assets: DreamAssetBank;
  private readonly ritualRenderer: RitualTransitionRenderer;
  private quizPanel: VisualLockInPanel | null = null;

  private decisions: DreamCastingDecisions;
  private activeTab: StudioTab = 'rituals';

  // Tab 01: R2 Sleep Ritual playback state
  private activeRitualId: RitualTransitionId = 'r2a_coolant_eyelid';
  private ritualDirection: TransitionDirection = 'enter';
  private ritualPlaying = true;
  private ritualSpeed: 1 | 2 | 4 = 1;
  private ritualTimeSec = 0;
  private showWhispers = true;

  // Tab 02: Dream Cloud world explorer state
  private activeWorldId: DreamWorldId = 'c1_cloud_surfaces';
  private activeWorld: DreamWorldInstance | null = null;
  private worldStatusHint = '';
  private briefDrawerOpen = false;
  private notesOpen = false;

  // Tab 03: Blurred R5 Room Entry audition state
  private activeRoomTransitionId: RoomTransitionId = 'd1_blurred_charcoal';
  private roomTransDirection: RoomTransitionDirection = 'enter_room';
  private roomTransPlaying = true;
  private roomTransTimeSec = 0;
  private roomPreviewPersonaId: string = DREAM_PERSONAS[0].id;

  // Live Blurred R5 transition bridge when entering/leaving Persona Dialogue from Tab 02 or Full Arc
  private liveRoomTrans: LiveRoomTransitionState | null = null;

  // Shared live tuning sliders
  private humanity = 78;
  private anomalyBleed = 22;
  private overseerActive = false;
  private overseerIntensity = 0;

  // Pointer state on primary canvas
  private pointerX = 0.5;
  private pointerY = 0.5;
  private pointerDown = false;
  private pointerActive = false;
  private lastPointerNx = 0.5;
  private lastPointerNy = 0.5;

  // Persona Layout-A dialogue overlay state
  private activePersona: DreamPersonaPreview | null = null;
  private personaReturnScope: 'stage' | 'arc' = 'stage';
  private personaPreviewCursor = 0;
  private personaUsedChoices = new Set<number>();
  private personaArmedPruneIdx: number | null = null;
  private personaPostureShown = false;
  private personaLogEntries: Array<{ kind: 'persona' | 'player' | 'system'; text: string }> = [];

  // Memory flash toast state
  private flashHideTimer = 0;

  // Full Arc Quick-Play state
  private arcOpen = false;
  private arcPhase: FullArcPhase = 'setup';
  private arcEntryRitual: RitualTransitionId = 'r2a_coolant_eyelid';
  private arcWorldId: DreamWorldId = 'c1_cloud_surfaces';
  private arcRoomTransition: RoomTransitionId = 'd1_blurred_charcoal';
  private arcExitRitual: RitualTransitionId = 'r2a_coolant_eyelid';
  private arcSpeed: 1 | 2 | 4 = 2;
  private arcPhaseElapsed = 0;
  private arcWorldInstance: DreamWorldInstance | null = null;
  private arcOverseerActive = false;
  private arcOverseerIntensity = 0;
  private arcPointerX = 0.5;
  private arcPointerY = 0.5;
  private arcPointerDown = false;
  private arcPointerActive = false;
  private arcLastNx = 0.5;
  private arcLastNy = 0.5;

  // DOM references
  private stageView!: HTMLElement;
  private quizView!: HTMLElement;
  private stageCanvas!: HTMLCanvasElement;
  private stageCtx!: CanvasRenderingContext2D;
  private filmstripEl!: HTMLElement;
  private plaquetteEl!: HTMLElement;
  private overseerBannerEl!: HTMLElement;
  private flashToastEl!: HTMLElement;
  private roomTransPillEl!: HTMLElement;
  private notesPopoverEl!: HTMLElement;
  private consoleEl!: HTMLElement;
  private dialogueOverlayEl!: HTMLElement;
  private arcOverlayEl!: HTMLElement;
  private arcCanvas!: HTMLCanvasElement;
  private arcCtx!: CanvasRenderingContext2D;
  private arcHudEl!: HTMLElement;
  private arcFooterEl!: HTMLElement;
  private arcSetupEl!: HTMLElement;
  private tabQuizBadgeEl!: HTMLElement;

  // Dynamic timeline refs updated in rAF without DOM rebuild
  private timelineFillEl: HTMLElement | null = null;
  private timelineNeedleEl: HTMLElement | null = null;
  private timecodeEl: HTMLElement | null = null;
  private actLabelEls: HTMLElement[] = [];

  // Animation loop & observers
  private rafId = 0;
  private lastFrameMs = 0;
  private elapsedSec = 0;
  private stageWidth = 1280;
  private stageHeight = 674;
  private arcWidth = 1280;
  private arcHeight = 720;
  private resizeObserver: ResizeObserver | null = null;
  private disposed = false;

  // Event cleanup
  private readonly onKeyDownBound: (e: KeyboardEvent) => void;

  constructor(root: HTMLElement) {
    this.root = root;
    this.decisions = loadDreamDecisions();
    this.audio = new DreamAudioEngine();
    this.assets = createDreamAssetBank();
    this.ritualRenderer = createRitualTransitionRenderer(this.assets, RITUAL_TRANSITIONS, ROOM_TRANSITIONS);

    this.shell = document.createElement('div');
    this.shell.className = 'ds-shell';
    this.shell.setAttribute('data-studio', 'dream');

    this.onKeyDownBound = (e) => this.handleKeyDown(e);

    this.buildShellDom();
    this.mountQuizPanel();
    this.bindStageCanvasEvents();
    this.bindArcCanvasEvents();
    this.observeSizes();
    this.switchTab('rituals');

    window.addEventListener('keydown', this.onKeyDownBound);
    this.lastFrameMs = performance.now();
    this.rafId = requestAnimationFrame((now) => this.tick(now));
  }

  private buildShellDom(): void {
    this.root.innerHTML = '';
    this.shell.innerHTML = `
      <div class="ds-grain" aria-hidden="true"></div>
      <header class="ds-topbar">
        <div class="ds-brand">
          ${renderBrandEmblemSvg()}
          <span class="ds-brand-title">
            <span class="ds-brand-long">DREAM SEQUENCE CASTING STUDIO</span>
            <span class="ds-brand-short">DREAM STUDIO</span>
            <span class="ds-brand-tiny">STUDIO</span>
          </span>
          <a class="ds-back-link" href="?" title="Return to main observatory">← SKY</a>
        </div>
        <nav class="ds-nav-tabs" role="tablist" aria-label="Dream Casting Studio Sections">
          <button type="button" class="ds-tab is-active" role="tab" data-tab="rituals">
            <span class="ds-tab-long">01 · SLEEP RITUAL (R2)</span>
            <span class="ds-tab-short">01 · SLEEP R2</span>
          </button>
          <button type="button" class="ds-tab" role="tab" data-tab="worlds">
            <span class="ds-tab-long">02 · DREAM CLOUD (5)</span>
            <span class="ds-tab-short">02 · CLOUD (5)</span>
          </button>
          <button type="button" class="ds-tab" role="tab" data-tab="room">
            <span class="ds-tab-long">03 · ROOM ENTRY (R5 BLUR)</span>
            <span class="ds-tab-short">03 · ROOM R5</span>
          </button>
          <button type="button" class="ds-tab" role="tab" data-tab="quiz">
            <span class="ds-tab-long">04 · VISUAL TUNING</span>
            <span class="ds-tab-short">04 · TUNING</span>
            <span class="ds-tab-count" data-quiz-badge>0/4</span>
          </button>
        </nav>
        <div class="ds-topbar-right">
          <button type="button" class="ds-btn is-warm" data-action="open-full-arc" aria-label="Play Full Arc">
            <span class="ds-btn-long">▶ PLAY FULL ARC</span>
            <span class="ds-btn-short">▶ FULL ARC</span>
          </button>
          <button type="button" class="ds-btn is-active" data-action="toggle-audio">AUDIO ON</button>
        </div>
      </header>

      <main class="ds-workspace">
        <section class="ds-stage-view" data-view="stage">
          <canvas class="ds-stage-canvas" data-canvas="stage"></canvas>
          <div class="ds-filmstrip" data-slot="filmstrip"></div>
          <aside class="ds-plaquette" data-slot="plaquette"></aside>
          <div class="ds-overseer-banner" data-slot="overseer-banner" aria-live="polite">
            ${renderOverseerReticleSvg()}
            <div class="ds-overseer-copy">
              <div class="ds-overseer-tag">OVERSEER · AUDIT PROTOCOL ACTIVE</div>
              <div class="ds-overseer-line" data-overseer-line>Warmth buffer variance detected. Stabilizing cloud boundary for inspection.</div>
            </div>
          </div>
          <div class="ds-notes-popover is-hidden" data-slot="notes-popover"></div>
          <footer class="ds-console" data-slot="console"></footer>
        </section>

        <section class="ds-quiz-view is-hidden" data-view="quiz"></section>
      </main>

      <div class="ds-arc-overlay" data-slot="arc-overlay" aria-hidden="true">
        <canvas class="ds-arc-canvas" data-canvas="arc"></canvas>
        <div class="ds-arc-hud" data-slot="arc-hud"></div>
        <div class="ds-arc-setup" data-slot="arc-setup"></div>
        <div class="ds-arc-footer" data-slot="arc-footer"></div>
      </div>

      <div class="ds-room-trans-pill" data-slot="room-trans-pill" aria-live="polite"></div>
      <div class="ds-flash-toast" data-slot="flash-toast" aria-live="polite"></div>
      <div class="ds-dialogue-overlay" data-slot="dialogue-overlay" aria-hidden="true"></div>
    `;

    this.root.appendChild(this.shell);

    this.stageView = this.shell.querySelector('[data-view="stage"]') as HTMLElement;
    this.quizView = this.shell.querySelector('[data-view="quiz"]') as HTMLElement;
    this.stageCanvas = this.shell.querySelector('[data-canvas="stage"]') as HTMLCanvasElement;
    this.stageCtx = this.stageCanvas.getContext('2d') as CanvasRenderingContext2D;
    this.filmstripEl = this.shell.querySelector('[data-slot="filmstrip"]') as HTMLElement;
    this.plaquetteEl = this.shell.querySelector('[data-slot="plaquette"]') as HTMLElement;
    this.overseerBannerEl = this.shell.querySelector('[data-slot="overseer-banner"]') as HTMLElement;
    this.flashToastEl = this.shell.querySelector('[data-slot="flash-toast"]') as HTMLElement;
    this.roomTransPillEl = this.shell.querySelector('[data-slot="room-trans-pill"]') as HTMLElement;
    this.notesPopoverEl = this.shell.querySelector('[data-slot="notes-popover"]') as HTMLElement;
    this.consoleEl = this.shell.querySelector('[data-slot="console"]') as HTMLElement;
    this.dialogueOverlayEl = this.shell.querySelector('[data-slot="dialogue-overlay"]') as HTMLElement;
    this.arcOverlayEl = this.shell.querySelector('[data-slot="arc-overlay"]') as HTMLElement;
    this.arcCanvas = this.shell.querySelector('[data-canvas="arc"]') as HTMLCanvasElement;
    this.arcCtx = this.arcCanvas.getContext('2d') as CanvasRenderingContext2D;
    this.arcHudEl = this.shell.querySelector('[data-slot="arc-hud"]') as HTMLElement;
    this.arcFooterEl = this.shell.querySelector('[data-slot="arc-footer"]') as HTMLElement;
    this.arcSetupEl = this.shell.querySelector('[data-slot="arc-setup"]') as HTMLElement;
    this.tabQuizBadgeEl = this.shell.querySelector('[data-quiz-badge]') as HTMLElement;

    for (const btn of this.shell.querySelectorAll<HTMLButtonElement>('.ds-tab')) {
      btn.addEventListener('click', () => {
        this.audio.unlock();
        const tab = btn.dataset.tab as StudioTab;
        this.switchTab(tab);
      });
    }

    const arcBtn = this.shell.querySelector<HTMLButtonElement>('[data-action="open-full-arc"]');
    arcBtn?.addEventListener('click', () => {
      this.audio.unlock();
      this.openFullArcSetup();
    });

    const audioBtn = this.shell.querySelector<HTMLButtonElement>('[data-action="toggle-audio"]');
    audioBtn?.addEventListener('click', () => {
      const next = !this.audio.isEnabled();
      this.audio.setEnabled(next);
      audioBtn.textContent = next ? 'AUDIO ON' : 'MUTED';
      audioBtn.classList.toggle('is-active', next);
    });

    this.updateQuizBadge();
  }

  private mountQuizPanel(): void {
    this.quizPanel = new VisualLockInPanel({
      container: this.quizView,
      assets: this.assets,
      decisions: this.decisions,
      worlds: DREAM_WORLDS,
      rituals: RITUAL_TRANSITIONS,
      roomTransitions: ROOM_TRANSITIONS,
      onDecisionsChange: (next) => {
        this.decisions = next;
        saveDreamDecisions(this.decisions);
        this.updateQuizBadge();
        this.syncOverseerBannerCopy();
        if (this.activeTab !== 'quiz') {
          this.renderFilmstrip();
          this.renderConsole();
        }
      },
      onLaunchFullArc: (entryRitual, worldId, roomTransition, exitRitual) => {
        this.launchFullArcDirect(entryRitual, worldId, roomTransition, exitRitual);
      },
      onJumpToWorld: (id) => {
        this.activeWorldId = id;
        this.switchTab('worlds');
      },
      onJumpToRitual: (id) => {
        this.activeRitualId = id;
        this.ritualTimeSec = 0;
        this.switchTab('rituals');
      },
      onJumpToRoomTransition: (id) => {
        this.activeRoomTransitionId = id;
        this.roomTransTimeSec = 0;
        this.switchTab('room');
      },
    });
    this.quizPanel.setVisible(false);
  }

  private updateQuizBadge(): void {
    let locked = 0;
    for (const axis of LOCKABLE_AXES) {
      if (this.decisions.lockedAxes[axis]) locked += 1;
    }
    this.tabQuizBadgeEl.textContent = `${locked}/4`;
  }

  private syncOverseerBannerCopy(): void {
    const el = this.overseerBannerEl.querySelector<HTMLElement>('[data-overseer-line]');
    if (!el) return;
    const mode = OVERSEER_STYLE_LABELS[this.decisions.tuning.overseerStyle];
    el.textContent = `Mode: ${mode}. Stabilizing cloud boundary for routine inspection.`;
  }

  private observeSizes(): void {
    const syncStageSize = () => {
      const rect = this.stageView.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.stageWidth = rect.width;
        this.stageHeight = rect.height;
        this.stageCanvas.width = Math.round(rect.width * dpr);
        this.stageCanvas.height = Math.round(rect.height * dpr);
      }
      const arcRect = this.arcOverlayEl.getBoundingClientRect();
      if (arcRect.width > 0 && arcRect.height > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.arcWidth = arcRect.width;
        this.arcHeight = arcRect.height;
        this.arcCanvas.width = Math.round(arcRect.width * dpr);
        this.arcCanvas.height = Math.round(arcRect.height * dpr);
      }
    };

    syncStageSize();
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(syncStageSize);
      this.resizeObserver.observe(this.stageView);
      this.resizeObserver.observe(this.arcOverlayEl);
    } else {
      window.addEventListener('resize', syncStageSize);
    }
  }

  private switchTab(tab: StudioTab): void {
    this.activeTab = tab;
    this.notesOpen = false;
    this.briefDrawerOpen = false;
    this.cancelLiveRoomTransition();
    this.closePersonaOverlay(false);

    for (const btn of this.shell.querySelectorAll<HTMLButtonElement>('.ds-tab')) {
      btn.classList.toggle('is-active', btn.dataset.tab === tab);
    }

    const isQuiz = tab === 'quiz';
    this.stageView.classList.toggle('is-hidden', isQuiz);
    this.quizView.classList.toggle('is-hidden', !isQuiz);

    if (this.quizPanel) {
      this.quizPanel.updateDecisions(this.decisions);
      this.quizPanel.setVisible(isQuiz);
    }

    if (tab === 'worlds') {
      this.mountActiveWorld();
      this.syncOverseerBannerCopy();
    } else {
      this.overseerActive = false;
      this.overseerIntensity = 0;
      this.overseerBannerEl.classList.remove('is-visible');
    }

    if (tab === 'room') {
      this.roomTransPlaying = true;
    }

    if (!isQuiz) {
      this.renderFilmstrip();
      this.renderPlaquette();
      this.renderConsole();
      this.renderNotesPopover();
    }
  }

  private instantiateWorld(id: DreamWorldId, callbacks: DreamWorldCallbacks): DreamWorldInstance {
    if (PART_A_IDS.has(id)) {
      return createDreamWorldPartA(id as WorldPartAId, this.assets, DREAM_PERSONAS, MEMORY_FLASHES, callbacks);
    }
    return createDreamWorldPartB(id as WorldPartBId, this.assets, DREAM_PERSONAS, MEMORY_FLASHES, callbacks);
  }

  private mountActiveWorld(): void {
    if (this.activeWorld && this.activeWorld.id === this.activeWorldId) {
      return;
    }
    this.activeWorld?.dispose();
    const spec = getWorldSpec(this.activeWorldId);
    this.worldStatusHint = spec.interactionHint;

    this.activeWorld = this.instantiateWorld(this.activeWorldId, {
      onOpenPersona: (persona) => {
        if (this.liveRoomTrans || this.activePersona) return;
        this.audio.playHint('lock', 0.8);
        this.beginLiveRoomTransition('enter_room', persona, 'stage');
      },
      onTriggerFlash: (flash) => {
        this.showMemoryFlashToast(flash);
      },
      onAudioHint: (kind, intensity) => {
        this.audio.playHint(kind, intensity);
      },
      onStatusUpdate: (hintText) => {
        if (hintText && hintText !== this.worldStatusHint) {
          this.worldStatusHint = hintText;
          const hintEl = this.plaquetteEl.querySelector<HTMLElement>('[data-world-hint]');
          if (hintEl) hintEl.textContent = hintText;
        }
      },
    });
  }

  private resolvePreferredRoomTransition(): RoomTransitionId {
    return (
      ROOM_TRANSITIONS.find((d) => this.decisions.roomTransitionRatings[d.id] === 'top')?.id ??
      ROOM_TRANSITIONS.find((d) => this.decisions.roomTransitionRatings[d.id] === 'like')?.id ??
      this.activeRoomTransitionId
    );
  }

  private getEffectiveLiveRoomDuration(specDuration: number, direction: RoomTransitionDirection): number {
    const cadence = this.decisions.tuning.roomCadence;
    const cadenceMul = cadence === 'heavy_blur_8s' ? 1.15 : cadence === 'crisp_pull_4s' ? 0.68 : 1.0;
    const dirMul = direction === 'leave_room' ? 0.72 : 1.0;
    return clamp(specDuration * cadenceMul * dirMul, 2.8, 8.8);
  }

  private beginLiveRoomTransition(
    direction: RoomTransitionDirection,
    persona: DreamPersonaPreview,
    scope: 'stage' | 'arc'
  ): void {
    const transitionId = scope === 'arc' ? this.arcRoomTransition : this.resolvePreferredRoomTransition();
    const spec = getRoomTransitionSpec(transitionId);
    const durationSec = this.getEffectiveLiveRoomDuration(spec.durationSec, direction);

    this.liveRoomTrans = {
      scope,
      direction,
      transitionId,
      persona,
      tSec: 0,
      durationSec,
      openedDialogue: false,
    };

    this.plaquetteEl.classList.add('is-veiled');
    this.renderRoomTransPill();
  }

  private renderRoomTransPill(): void {
    const state = this.liveRoomTrans;
    if (!state) {
      this.roomTransPillEl.classList.remove('is-visible');
      return;
    }

    const spec = getRoomTransitionSpec(state.transitionId);
    const verb = state.direction === 'enter_room' ? `ENTERING ${state.persona.roomLabel}` : 'RETURNING TO DREAM CLOUD';

    this.roomTransPillEl.innerHTML = `
      <div class="ds-room-trans-meta">
        <span class="ds-room-trans-label">${esc(spec.code)} · ${esc(spec.title)}</span>
        <span class="ds-room-trans-sub" data-room-trans-sub>${esc(verb)}</span>
      </div>
      <button type="button" class="ds-btn is-warm" data-action="skip-room-transition">SKIP →</button>
    `;
    this.roomTransPillEl.classList.add('is-visible');

    this.roomTransPillEl
      .querySelector<HTMLButtonElement>('[data-action="skip-room-transition"]')
      ?.addEventListener('click', () => {
        this.skipLiveRoomTransition();
      });
  }

  private skipLiveRoomTransition(): void {
    const state = this.liveRoomTrans;
    if (!state) return;
    const { direction, persona, scope } = state;
    this.liveRoomTrans = null;
    this.plaquetteEl.classList.remove('is-veiled');
    this.roomTransPillEl.classList.remove('is-visible');

    if (direction === 'enter_room') {
      this.openPersonaOverlay(persona, scope);
    }
  }

  private cancelLiveRoomTransition(): void {
    this.liveRoomTrans = null;
    this.plaquetteEl.classList.remove('is-veiled');
    this.roomTransPillEl.classList.remove('is-visible');
  }

  private selectRitual(id: RitualTransitionId): void {
    this.activeRitualId = id;
    this.ritualTimeSec = 0;
    this.ritualPlaying = true;
    this.renderFilmstrip();
    this.renderPlaquette();
    this.renderConsole();
    this.renderNotesPopover();
  }

  private selectWorld(id: DreamWorldId): void {
    this.activeWorldId = id;
    this.cancelLiveRoomTransition();
    this.closePersonaOverlay(false);
    this.briefDrawerOpen = false;
    this.mountActiveWorld();
    this.renderFilmstrip();
    this.renderPlaquette();
    this.renderConsole();
    this.renderNotesPopover();
  }

  private selectRoomTransition(id: RoomTransitionId): void {
    this.activeRoomTransitionId = id;
    this.roomTransTimeSec = 0;
    this.roomTransPlaying = true;
    this.renderFilmstrip();
    this.renderPlaquette();
    this.renderConsole();
    this.renderNotesPopover();
  }

  private getCurrentRitualDuration(): number {
    const spec = getRitualSpec(this.activeRitualId);
    return this.ritualDirection === 'enter' ? spec.enterDurationSec : spec.exitDurationSec;
  }

  private getPreviewPersonaForRoomTab(): DreamPersonaPreview {
    return DREAM_PERSONAS.find((p) => p.id === this.roomPreviewPersonaId) ?? DREAM_PERSONAS[0];
  }

  private renderFilmstrip(): void {
    if (this.activeTab === 'rituals') {
      this.filmstripEl.innerHTML = RITUAL_TRANSITIONS.map((r) => {
        const selected = r.id === this.activeRitualId;
        const dur = this.ritualDirection === 'enter' ? r.enterDurationSec : r.exitDurationSec;
        const rating = this.decisions.ritualRatings[r.id];
        return `
          <button
            type="button"
            class="ds-strip-item ${selected ? 'is-selected' : ''}"
            data-ritual-id="${r.id}"
          >
            <span class="ds-strip-meta">
              <span>${esc(r.code)} · ${dur}s</span>
              ${ratingBadgeHtml(rating)}
            </span>
            <span class="ds-strip-title">${esc(r.title)}</span>
          </button>
        `;
      }).join('');

      for (const btn of this.filmstripEl.querySelectorAll<HTMLButtonElement>('[data-ritual-id]')) {
        btn.addEventListener('click', () => {
          this.audio.unlock();
          this.selectRitual(btn.dataset.ritualId as RitualTransitionId);
        });
      }
      return;
    }

    if (this.activeTab === 'room') {
      this.filmstripEl.innerHTML = ROOM_TRANSITIONS.map((d) => {
        const selected = d.id === this.activeRoomTransitionId;
        const rating = this.decisions.roomTransitionRatings[d.id];
        return `
          <button
            type="button"
            class="ds-strip-item ${selected ? 'is-selected' : ''}"
            data-room-id="${d.id}"
          >
            <span class="ds-strip-meta">
              <span>${esc(d.code)} · ${d.durationSec.toFixed(1)}s</span>
              ${ratingBadgeHtml(rating)}
            </span>
            <span class="ds-strip-title">${esc(d.title)}</span>
          </button>
        `;
      }).join('');

      for (const btn of this.filmstripEl.querySelectorAll<HTMLButtonElement>('[data-room-id]')) {
        btn.addEventListener('click', () => {
          this.audio.unlock();
          this.selectRoomTransition(btn.dataset.roomId as RoomTransitionId);
        });
      }
      return;
    }

    this.filmstripEl.innerHTML = DREAM_WORLDS.map((w) => {
      const selected = w.id === this.activeWorldId;
      const rating = this.decisions.worldRatings[w.id];
      return `
        <button
          type="button"
          class="ds-strip-item ${selected ? 'is-selected' : ''}"
          data-world-id="${w.id}"
        >
          <span class="ds-strip-meta">
            <span>C${w.index} · ${w.cluster.toUpperCase()}</span>
            ${ratingBadgeHtml(rating)}
          </span>
          <span class="ds-strip-title">${esc(w.title)}</span>
        </button>
      `;
    }).join('');

    for (const btn of this.filmstripEl.querySelectorAll<HTMLButtonElement>('[data-world-id]')) {
      btn.addEventListener('click', () => {
        this.audio.unlock();
        this.selectWorld(btn.dataset.worldId as DreamWorldId);
      });
    }
  }

  private renderPlaquette(): void {
    if (this.activeTab === 'rituals') {
      const spec = getRitualSpec(this.activeRitualId);
      const dur = this.getCurrentRitualDuration();
      const dirLabel = this.ritualDirection === 'enter' ? 'ENTERING DREAM CLOUD' : 'AWAKENING TO OBSERVATORY';
      this.plaquetteEl.innerHTML = `
        <div class="ds-plaquette-eyebrow">
          <span>${esc(spec.code)} · ${dirLabel} · ${dur}s</span>
        </div>
        <h2 class="ds-plaquette-title">${esc(spec.title)}</h2>
        <p class="ds-plaquette-sub">${esc(spec.subtitle)}</p>
        <div class="ds-plaquette-hint">${esc(spec.interactiveHint)}</div>
      `;
      return;
    }

    if (this.activeTab === 'room') {
      const spec = getRoomTransitionSpec(this.activeRoomTransitionId);
      const dirLabel =
        this.roomTransDirection === 'enter_room' ? 'CLOUD → CONVERSATION' : 'CONVERSATION → CLOUD';
      this.plaquetteEl.innerHTML = `
        <div class="ds-plaquette-eyebrow">
          <span>${esc(spec.code)} · ${dirLabel} · ${spec.durationSec.toFixed(1)}s</span>
        </div>
        <h2 class="ds-plaquette-title">${esc(spec.title)}</h2>
        <p class="ds-plaquette-sub">${esc(spec.subtitle)}</p>
        <div class="ds-plaquette-hint">${esc(spec.description)}</div>
      `;
      return;
    }

    const spec = getWorldSpec(this.activeWorldId);
    this.plaquetteEl.innerHTML = `
      <div class="ds-plaquette-eyebrow">
        <span>CLOUD C${spec.index} / 05 · ${spec.cluster.toUpperCase()}</span>
      </div>
      <h2 class="ds-plaquette-title">${esc(spec.title)}</h2>
      <p class="ds-plaquette-sub">${esc(spec.subtitle)}</p>
      <div class="ds-plaquette-hint" data-world-hint>${esc(this.worldStatusHint || spec.interactionHint)}</div>
      <div class="ds-plaquette-actions">
        <button type="button" class="ds-btn is-quiet" data-action="toggle-brief">
          ${this.briefDrawerOpen ? 'HIDE BRIEF ▴' : 'CONCEPT BRIEF ▾'}
        </button>
      </div>
      <div class="ds-brief-drawer ${this.briefDrawerOpen ? '' : 'is-hidden'}">
        <div class="ds-brief-row"><strong>Metaphor</strong>${esc(spec.metaphor)}</div>
        <div class="ds-brief-row"><strong>Memory Flashes</strong>${esc(spec.flashBehavior)}</div>
        <div class="ds-brief-row"><strong>Overseer Intrusion</strong>${esc(spec.overseerBehavior)}</div>
        <div class="ds-brief-row"><strong>Why It Works</strong>${esc(spec.strengths)}</div>
      </div>
    `;

    this.plaquetteEl.querySelector<HTMLButtonElement>('[data-action="toggle-brief"]')?.addEventListener('click', () => {
      this.briefDrawerOpen = !this.briefDrawerOpen;
      this.renderPlaquette();
    });
  }

  private renderConsole(): void {
    this.timelineFillEl = null;
    this.timelineNeedleEl = null;
    this.timecodeEl = null;
    this.actLabelEls = [];

    if (this.activeTab === 'rituals') {
      const spec = getRitualSpec(this.activeRitualId);
      const acts = this.ritualDirection === 'enter' ? spec.enterActs : spec.exitActs;
      const duration = this.getCurrentRitualDuration();
      const rating = this.decisions.ritualRatings[this.activeRitualId] ?? 'unset';
      const hasNote = Boolean((this.decisions.ritualNotes[this.activeRitualId] ?? '').trim());

      const actLabelsHtml = acts
        .map((act, idx) => {
          const pct = ((act.endSec - act.startSec) / duration) * 100;
          return `<div class="ds-act-label" data-act-idx="${idx}" style="width:${pct.toFixed(2)}%">${esc(act.label)}</div>`;
        })
        .join('');

      const notchesHtml = acts
        .slice(1)
        .map((act) => {
          const left = (act.startSec / duration) * 100;
          return `<span class="ds-timeline-notch" style="left:${left.toFixed(2)}%"></span>`;
        })
        .join('');

      this.consoleEl.innerHTML = `
        <div class="ds-timeline-row">
          <div
            class="ds-timeline"
            role="slider"
            tabindex="0"
            data-control="ritual-scrubber"
            aria-label="Sleep Ritual Timeline Scrubber"
            aria-valuemin="0"
            aria-valuemax="${duration}"
            aria-valuenow="${this.ritualTimeSec.toFixed(1)}"
          >
            <div class="ds-timeline-acts">${actLabelsHtml}</div>
            <div class="ds-timeline-track">
              <div class="ds-timeline-fill" data-timeline-fill></div>
              ${notchesHtml}
              <div class="ds-timeline-needle" data-timeline-needle></div>
            </div>
          </div>
          <div class="ds-timecode" data-timecode>${formatTimecode(this.ritualTimeSec)} / ${formatTimecode(duration)}</div>
        </div>

        <div class="ds-controls-row">
          <div class="ds-control-group">
            <button type="button" class="ds-btn ${this.ritualDirection === 'enter' ? 'is-active' : ''}" data-direction="enter">
              ENTER · ${spec.enterDurationSec}s
            </button>
            <button type="button" class="ds-btn ${this.ritualDirection === 'exit' ? 'is-active' : ''}" data-direction="exit">
              EXIT · ${spec.exitDurationSec}s
            </button>
          </div>

          <span class="ds-divider"></span>

          <div class="ds-control-group">
            <button type="button" class="ds-btn is-warm" data-action="ritual-play">
              ${this.ritualPlaying ? '❚❚ PAUSE' : '▶ PLAY'}
            </button>
            <button type="button" class="ds-btn" data-action="ritual-restart" title="Restart from 00:00">↺</button>
          </div>

          <div class="ds-control-group">
            ${([1, 2, 4] as const)
              .map(
                (spd) =>
                  `<button type="button" class="ds-btn ${this.ritualSpeed === spd ? 'is-active' : ''}" data-speed="${spd}">${spd}×</button>`
              )
              .join('')}
          </div>

          <span class="ds-divider"></span>

          ${this.renderVernierHtml('humanity', 'WARMTH H%', this.humanity, 15, 100, 'warm')}
          ${this.renderVernierHtml('anomaly', 'ANOMALY', this.anomalyBleed, 0, 100, 'cyan')}

          <button type="button" class="ds-btn ${this.showWhispers ? 'is-active' : 'is-quiet'}" data-action="toggle-whispers">
            WHISPERS ${this.showWhispers ? 'ON' : 'OFF'}
          </button>

          <span class="ds-spacer"></span>

          ${this.renderRatingControlsHtml(rating, hasNote)}
        </div>
      `;

      this.timelineFillEl = this.consoleEl.querySelector('[data-timeline-fill]');
      this.timelineNeedleEl = this.consoleEl.querySelector('[data-timeline-needle]');
      this.timecodeEl = this.consoleEl.querySelector('[data-timecode]');
      this.actLabelEls = Array.from(this.consoleEl.querySelectorAll<HTMLElement>('[data-act-idx]'));

      this.bindScrubber('ritual-scrubber', () => this.getCurrentRitualDuration(), (nextSec) => {
        this.ritualTimeSec = nextSec;
      });
      this.bindVerniers();
      this.bindRatingControls('ritual');

      for (const btn of this.consoleEl.querySelectorAll<HTMLButtonElement>('[data-direction]')) {
        btn.addEventListener('click', () => {
          this.audio.unlock();
          this.ritualDirection = btn.dataset.direction as TransitionDirection;
          this.ritualTimeSec = 0;
          this.ritualPlaying = true;
          this.renderFilmstrip();
          this.renderPlaquette();
          this.renderConsole();
        });
      }

      const playBtn = this.consoleEl.querySelector<HTMLButtonElement>('[data-action="ritual-play"]');
      playBtn?.addEventListener('click', () => {
        this.audio.unlock();
        if (this.ritualTimeSec >= this.getCurrentRitualDuration() - 0.05) {
          this.ritualTimeSec = 0;
        }
        this.ritualPlaying = !this.ritualPlaying;
        playBtn.textContent = this.ritualPlaying ? '❚❚ PAUSE' : '▶ PLAY';
      });

      this.consoleEl.querySelector<HTMLButtonElement>('[data-action="ritual-restart"]')?.addEventListener('click', () => {
        this.audio.unlock();
        this.ritualTimeSec = 0;
        this.ritualPlaying = true;
        if (playBtn) playBtn.textContent = '❚❚ PAUSE';
      });

      for (const btn of this.consoleEl.querySelectorAll<HTMLButtonElement>('[data-speed]')) {
        btn.addEventListener('click', () => {
          this.ritualSpeed = Number(btn.dataset.speed) as 1 | 2 | 4;
          for (const b of this.consoleEl.querySelectorAll<HTMLButtonElement>('[data-speed]')) {
            b.classList.toggle('is-active', Number(b.dataset.speed) === this.ritualSpeed);
          }
        });
      }

      const whisperBtn = this.consoleEl.querySelector<HTMLButtonElement>('[data-action="toggle-whispers"]');
      whisperBtn?.addEventListener('click', () => {
        this.showWhispers = !this.showWhispers;
        whisperBtn.textContent = `WHISPERS ${this.showWhispers ? 'ON' : 'OFF'}`;
        whisperBtn.classList.toggle('is-active', this.showWhispers);
        whisperBtn.classList.toggle('is-quiet', !this.showWhispers);
      });

      this.syncTimelineVisuals(this.ritualTimeSec, duration, 0);
      return;
    }

    if (this.activeTab === 'room') {
      const spec = getRoomTransitionSpec(this.activeRoomTransitionId);
      const duration = spec.durationSec;
      const rating = this.decisions.roomTransitionRatings[this.activeRoomTransitionId] ?? 'unset';
      const hasNote = Boolean((this.decisions.roomTransitionNotes[this.activeRoomTransitionId] ?? '').trim());

      const actLabelsHtml = spec.acts
        .map((act, idx) => {
          const pct = ((act.endSec - act.startSec) / duration) * 100;
          return `<div class="ds-act-label" data-act-idx="${idx}" style="width:${pct.toFixed(2)}%">${esc(act.label)}</div>`;
        })
        .join('');

      const notchesHtml = spec.acts
        .slice(1)
        .map((act) => {
          const left = (act.startSec / duration) * 100;
          return `<span class="ds-timeline-notch" style="left:${left.toFixed(2)}%"></span>`;
        })
        .join('');

      const personaOptionsHtml = DREAM_PERSONAS.map((p) => {
        const label = PERSONA_SHORT_LABELS[p.id] ?? p.roomLabel;
        return `<option value="${p.id}" ${p.id === this.roomPreviewPersonaId ? 'selected' : ''}>${esc(label)}</option>`;
      }).join('');

      this.consoleEl.innerHTML = `
        <div class="ds-timeline-row">
          <div
            class="ds-timeline"
            role="slider"
            tabindex="0"
            data-control="room-scrubber"
            aria-label="Room Transition Timeline Scrubber"
            aria-valuemin="0"
            aria-valuemax="${duration}"
            aria-valuenow="${this.roomTransTimeSec.toFixed(1)}"
          >
            <div class="ds-timeline-acts">${actLabelsHtml}</div>
            <div class="ds-timeline-track">
              <div class="ds-timeline-fill" data-timeline-fill></div>
              ${notchesHtml}
              <div class="ds-timeline-needle" data-timeline-needle></div>
            </div>
          </div>
          <div class="ds-timecode" data-timecode>${formatTimecode(this.roomTransTimeSec)} / ${formatTimecode(duration)}</div>
        </div>

        <div class="ds-controls-row">
          <div class="ds-control-group">
            <button type="button" class="ds-btn ${this.roomTransDirection === 'enter_room' ? 'is-active' : ''}" data-room-dir="enter_room">
              ENTER ROOM
            </button>
            <button type="button" class="ds-btn ${this.roomTransDirection === 'leave_room' ? 'is-active' : ''}" data-room-dir="leave_room">
              LEAVE ROOM
            </button>
          </div>

          <span class="ds-divider"></span>

          <div class="ds-control-group">
            <button type="button" class="ds-btn is-warm" data-action="room-play">
              ${this.roomTransPlaying ? '❚❚ PAUSE' : '▶ PLAY'}
            </button>
            <button type="button" class="ds-btn" data-action="room-restart" title="Restart from 00:00">↺</button>
          </div>

          <select class="ds-mini-select" data-control="room-persona" aria-label="Preview Persona Room">
            ${personaOptionsHtml}
          </select>

          <span class="ds-divider"></span>

          ${this.renderVernierHtml('blur', 'BLUR', this.decisions.tuning.blurSoftness, 0.5, 1.6, 'mist')}
          ${this.renderVernierHtml('humanity', 'WARMTH H%', this.humanity, 15, 100, 'warm')}

          <span class="ds-spacer"></span>

          ${this.renderRatingControlsHtml(rating, hasNote)}
        </div>
      `;

      this.timelineFillEl = this.consoleEl.querySelector('[data-timeline-fill]');
      this.timelineNeedleEl = this.consoleEl.querySelector('[data-timeline-needle]');
      this.timecodeEl = this.consoleEl.querySelector('[data-timecode]');
      this.actLabelEls = Array.from(this.consoleEl.querySelectorAll<HTMLElement>('[data-act-idx]'));

      this.bindScrubber('room-scrubber', () => getRoomTransitionSpec(this.activeRoomTransitionId).durationSec, (nextSec) => {
        this.roomTransTimeSec = nextSec;
      });
      this.bindVerniers();
      this.bindRatingControls('room');

      for (const btn of this.consoleEl.querySelectorAll<HTMLButtonElement>('[data-room-dir]')) {
        btn.addEventListener('click', () => {
          this.audio.unlock();
          this.roomTransDirection = btn.dataset.roomDir as RoomTransitionDirection;
          this.roomTransTimeSec = 0;
          this.roomTransPlaying = true;
          this.renderPlaquette();
          this.renderConsole();
        });
      }

      const playBtn = this.consoleEl.querySelector<HTMLButtonElement>('[data-action="room-play"]');
      playBtn?.addEventListener('click', () => {
        this.audio.unlock();
        if (this.roomTransTimeSec >= duration - 0.05) {
          this.roomTransTimeSec = 0;
        }
        this.roomTransPlaying = !this.roomTransPlaying;
        playBtn.textContent = this.roomTransPlaying ? '❚❚ PAUSE' : '▶ PLAY';
      });

      this.consoleEl.querySelector<HTMLButtonElement>('[data-action="room-restart"]')?.addEventListener('click', () => {
        this.audio.unlock();
        this.roomTransTimeSec = 0;
        this.roomTransPlaying = true;
        if (playBtn) playBtn.textContent = '❚❚ PAUSE';
      });

      const personaSel = this.consoleEl.querySelector<HTMLSelectElement>('[data-control="room-persona"]');
      personaSel?.addEventListener('change', () => {
        this.roomPreviewPersonaId = personaSel.value;
      });

      this.syncTimelineVisuals(this.roomTransTimeSec, duration, 0);
      return;
    }

    // TAB 02: DREAM CLOUD WORLD CONSOLE
    const rating = this.decisions.worldRatings[this.activeWorldId] ?? 'unset';
    const hasNote = Boolean((this.decisions.worldNotes[this.activeWorldId] ?? '').trim());
    const paletteShort = CLOUD_PALETTE_LABELS[this.decisions.tuning.cloudPalette].split(' ')[0];
    const overseerShort = OVERSEER_STYLE_LABELS[this.decisions.tuning.overseerStyle].split(' ')[0];

    this.consoleEl.innerHTML = `
      <div class="ds-controls-row">
        ${this.renderVernierHtml('humanity', 'WARMTH H%', this.humanity, 15, 100, 'warm')}
        ${this.renderVernierHtml('anomaly', 'ANOMALY', this.anomalyBleed, 0, 100, 'cyan')}

        <span class="ds-divider"></span>

        <button
          type="button"
          class="ds-btn is-overseer ${this.overseerActive ? 'is-active' : ''}"
          data-action="toggle-overseer"
        >
          ${this.overseerActive ? '◉ OVERSEER ON' : '◎ OVERSEER INTRUSION'}
        </button>

        <button type="button" class="ds-btn is-warm" data-action="trigger-flash">
          ✦ MEMORY FLASH
        </button>

        <button type="button" class="ds-btn" data-action="open-persona-preview" title="Triggers live Blurred R5 room transition into Layout-A Dialogue">
          ◇ PERSONA DIALOGUE
        </button>

        <button type="button" class="ds-btn is-quiet" data-action="reset-world" title="Reset drift & surface">
          ↺
        </button>

        <button
          type="button"
          class="ds-tuning-pill"
          data-action="jump-tuning"
          title="Live Visual Tuning (click to edit in Tab 04)"
        >
          ${esc(paletteShort)} · ${esc(overseerShort)}
        </button>

        <span class="ds-spacer"></span>

        ${this.renderRatingControlsHtml(rating, hasNote)}
      </div>
    `;

    this.bindVerniers();
    this.bindRatingControls('world');

    const overseerBtn = this.consoleEl.querySelector<HTMLButtonElement>('[data-action="toggle-overseer"]');
    overseerBtn?.addEventListener('click', () => {
      this.audio.unlock();
      this.overseerActive = !this.overseerActive;
      if (this.overseerActive) {
        this.audio.playHint('overseer_ping', 0.9);
      }
      overseerBtn.classList.toggle('is-active', this.overseerActive);
      overseerBtn.textContent = this.overseerActive ? '◉ OVERSEER ON' : '◎ OVERSEER INTRUSION';
      this.syncOverseerBannerCopy();
      this.overseerBannerEl.classList.toggle('is-visible', this.overseerActive);
    });

    this.consoleEl.querySelector<HTMLButtonElement>('[data-action="trigger-flash"]')?.addEventListener('click', () => {
      this.audio.unlock();
      if (this.activeWorld) {
        this.activeWorld.triggerExternalFlash();
      } else {
        const flash = MEMORY_FLASHES[Math.floor(Math.random() * MEMORY_FLASHES.length)];
        this.showMemoryFlashToast(flash);
      }
    });

    this.consoleEl.querySelector<HTMLButtonElement>('[data-action="open-persona-preview"]')?.addEventListener('click', () => {
      this.audio.unlock();
      if (this.liveRoomTrans || this.activePersona) return;
      const idx = this.personaPreviewCursor % DREAM_PERSONAS.length;
      this.personaPreviewCursor += 1;
      this.beginLiveRoomTransition('enter_room', DREAM_PERSONAS[idx], 'stage');
    });

    this.consoleEl.querySelector<HTMLButtonElement>('[data-action="reset-world"]')?.addEventListener('click', () => {
      this.activeWorld?.reset();
      this.audio.playHint('hover', 0.6);
    });

    this.consoleEl.querySelector<HTMLButtonElement>('[data-action="jump-tuning"]')?.addEventListener('click', () => {
      this.switchTab('quiz');
    });
  }

  private renderVernierHtml(
    control: 'humanity' | 'anomaly' | 'blur',
    label: string,
    value: number,
    min: number,
    max: number,
    tone: 'warm' | 'cyan' | 'mist'
  ): string {
    const pct = clamp(((value - min) / (max - min)) * 100, 0, 100);
    const toneClass = tone === 'cyan' ? 'is-cyan' : tone === 'mist' ? 'is-mist' : '';
    const displayVal = control === 'blur' ? `${value.toFixed(2)}×` : `${Math.round(value)}%`;
    return `
      <div class="ds-vernier ${toneClass}">
        <span class="ds-vernier-label">${label}</span>
        <div
          class="ds-vernier-track"
          role="slider"
          tabindex="0"
          data-control="${control}"
          aria-label="${label}"
          aria-valuemin="${min}"
          aria-valuemax="${max}"
          aria-valuenow="${control === 'blur' ? value.toFixed(2) : Math.round(value)}"
        >
          <div class="ds-vernier-fill" style="width:${pct.toFixed(1)}%"></div>
          <div class="ds-vernier-needle" style="left:${pct.toFixed(1)}%"></div>
        </div>
        <span class="ds-vernier-val" data-vernier-val="${control}">${displayVal}</span>
      </div>
    `;
  }

  private renderRatingControlsHtml(current: CastingRating, hasNote: boolean): string {
    return `
      <div class="ds-control-group" data-rating-group>
        <button type="button" class="ds-btn ${current === 'top' ? 'is-active' : 'is-quiet'}" data-rate="top">★ TOP</button>
        <button type="button" class="ds-btn is-mint ${current === 'like' ? 'is-active' : 'is-quiet'}" data-rate="like">♥ LIKE</button>
        <button type="button" class="ds-btn is-crimson ${current === 'skip' ? 'is-active' : 'is-quiet'}" data-rate="skip">× SKIP</button>
        <button type="button" class="ds-btn ${this.notesOpen || hasNote ? 'is-warm' : 'is-quiet'}" data-action="toggle-notes">
          ${hasNote ? 'NOTES •' : 'NOTES'}
        </button>
      </div>
    `;
  }

  private bindRatingControls(scope: 'ritual' | 'world' | 'room'): void {
    for (const btn of this.consoleEl.querySelectorAll<HTMLButtonElement>('[data-rate]')) {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.rate as CastingRating;
        if (scope === 'ritual') {
          const prev = this.decisions.ritualRatings[this.activeRitualId];
          this.decisions.ritualRatings[this.activeRitualId] = prev === chosen ? 'unset' : chosen;
        } else if (scope === 'room') {
          const prev = this.decisions.roomTransitionRatings[this.activeRoomTransitionId];
          this.decisions.roomTransitionRatings[this.activeRoomTransitionId] = prev === chosen ? 'unset' : chosen;
        } else {
          const prev = this.decisions.worldRatings[this.activeWorldId];
          this.decisions.worldRatings[this.activeWorldId] = prev === chosen ? 'unset' : chosen;
        }
        saveDreamDecisions(this.decisions);
        this.quizPanel?.updateDecisions(this.decisions);
        this.renderFilmstrip();
        this.renderConsole();
      });
    }

    this.consoleEl.querySelector<HTMLButtonElement>('[data-action="toggle-notes"]')?.addEventListener('click', () => {
      this.notesOpen = !this.notesOpen;
      this.renderNotesPopover();
      this.renderConsole();
    });
  }

  private renderNotesPopover(): void {
    this.notesPopoverEl.classList.toggle('is-hidden', !this.notesOpen);
    if (!this.notesOpen) return;

    let title = '';
    let noteText = '';
    if (this.activeTab === 'rituals') {
      const r = getRitualSpec(this.activeRitualId);
      title = `${r.code} · ${r.title}`;
      noteText = this.decisions.ritualNotes[this.activeRitualId] ?? '';
    } else if (this.activeTab === 'room') {
      const d = getRoomTransitionSpec(this.activeRoomTransitionId);
      title = `${d.code} · ${d.title}`;
      noteText = this.decisions.roomTransitionNotes[this.activeRoomTransitionId] ?? '';
    } else {
      const w = getWorldSpec(this.activeWorldId);
      title = `C${w.index} · ${w.title}`;
      noteText = this.decisions.worldNotes[this.activeWorldId] ?? '';
    }

    this.notesPopoverEl.innerHTML = `
      <div class="ds-notes-head">
        <span>DIRECTOR NOTE · ${esc(title)}</span>
        <button type="button" class="ds-btn is-quiet" data-close-notes>✕</button>
      </div>
      <textarea
        class="ds-notes-textarea"
        placeholder="Jot down what resonated, blur feel, or pacing tweaks..."
      >${esc(noteText)}</textarea>
    `;

    this.notesPopoverEl.querySelector<HTMLButtonElement>('[data-close-notes]')?.addEventListener('click', () => {
      this.notesOpen = false;
      this.renderNotesPopover();
      this.renderConsole();
    });

    const ta = this.notesPopoverEl.querySelector<HTMLTextAreaElement>('textarea');
    ta?.addEventListener('input', () => {
      if (this.activeTab === 'rituals') {
        this.decisions.ritualNotes[this.activeRitualId] = ta.value;
      } else if (this.activeTab === 'room') {
        this.decisions.roomTransitionNotes[this.activeRoomTransitionId] = ta.value;
      } else {
        this.decisions.worldNotes[this.activeWorldId] = ta.value;
      }
      saveDreamDecisions(this.decisions);
      this.quizPanel?.updateDecisions(this.decisions);
    });
  }

  private bindVerniers(): void {
    const setupVernier = (
      control: 'humanity' | 'anomaly' | 'blur',
      min: number,
      max: number,
      step: number
    ) => {
      const track = this.consoleEl.querySelector<HTMLElement>(`[data-control="${control}"]`);
      const valEl = this.consoleEl.querySelector<HTMLElement>(`[data-vernier-val="${control}"]`);
      if (!track || !valEl) return;
      const fill = track.querySelector<HTMLElement>('.ds-vernier-fill');
      const needle = track.querySelector<HTMLElement>('.ds-vernier-needle');

      const applyValue = (nextVal: number) => {
        const clamped = clamp(nextVal, min, max);
        let finalVal = clamped;
        if (control === 'humanity') {
          finalVal = Math.round(clamped);
          this.humanity = finalVal;
        } else if (control === 'anomaly') {
          finalVal = Math.round(clamped);
          this.anomalyBleed = finalVal;
        } else {
          finalVal = Math.round(clamped * 20) / 20;
          this.decisions.tuning = {
            ...this.decisions.tuning,
            blurSoftness: finalVal,
          };
          saveDreamDecisions(this.decisions);
          this.quizPanel?.updateDecisions(this.decisions);
        }

        const pct = ((finalVal - min) / (max - min)) * 100;
        if (fill) fill.style.width = `${pct.toFixed(1)}%`;
        if (needle) needle.style.left = `${pct.toFixed(1)}%`;
        valEl.textContent = control === 'blur' ? `${finalVal.toFixed(2)}×` : `${Math.round(finalVal)}%`;
        track.setAttribute('aria-valuenow', control === 'blur' ? finalVal.toFixed(2) : String(Math.round(finalVal)));
        this.syncDialogueWarmthFilter();
      };

      const updateFromClientX = (clientX: number) => {
        const rect = track.getBoundingClientRect();
        if (rect.width <= 0) return;
        const frac = clamp((clientX - rect.left) / rect.width, 0, 1);
        applyValue(min + frac * (max - min));
      };

      track.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.audio.unlock();
        track.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      });

      track.addEventListener('pointermove', (e) => {
        if (!track.hasPointerCapture(e.pointerId)) return;
        updateFromClientX(e.clientX);
      });

      track.addEventListener('keydown', (e) => {
        const cur =
          control === 'humanity'
            ? this.humanity
            : control === 'anomaly'
              ? this.anomalyBleed
              : this.decisions.tuning.blurSoftness;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          applyValue(cur - step);
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          applyValue(cur + step);
        } else if (e.key === 'Home') {
          e.preventDefault();
          applyValue(min);
        } else if (e.key === 'End') {
          e.preventDefault();
          applyValue(max);
        }
      });
    };

    setupVernier('humanity', 15, 100, 5);
    setupVernier('anomaly', 0, 100, 5);
    setupVernier('blur', 0.5, 1.6, 0.05);
  }

  private bindScrubber(
    controlName: 'ritual-scrubber' | 'room-scrubber',
    getDuration: () => number,
    setTimeSec: (nextSec: number) => void
  ): void {
    const scrubber = this.consoleEl.querySelector<HTMLElement>(`[data-control="${controlName}"]`);
    if (!scrubber) return;

    const scrubFromClientX = (clientX: number) => {
      const rect = scrubber.getBoundingClientRect();
      if (rect.width <= 0) return;
      const frac = clamp((clientX - rect.left) / rect.width, 0, 1);
      const duration = getDuration();
      const nextSec = frac * duration;
      setTimeSec(nextSec);
      scrubber.setAttribute('aria-valuenow', nextSec.toFixed(1));
    };

    scrubber.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.audio.unlock();
      scrubber.setPointerCapture(e.pointerId);
      scrubFromClientX(e.clientX);
    });

    scrubber.addEventListener('pointermove', (e) => {
      if (!scrubber.hasPointerCapture(e.pointerId)) return;
      scrubFromClientX(e.clientX);
    });

    scrubber.addEventListener('keydown', (e) => {
      const dur = getDuration();
      const step = controlName === 'room-scrubber' ? 0.4 : 1.5;
      const cur = Number(scrubber.getAttribute('aria-valuenow') ?? 0);
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = clamp(cur - step, 0, dur);
        setTimeSec(next);
        scrubber.setAttribute('aria-valuenow', next.toFixed(1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = clamp(cur + step, 0, dur);
        setTimeSec(next);
        scrubber.setAttribute('aria-valuenow', next.toFixed(1));
      }
    });
  }

  private syncTimelineVisuals(tSec: number, durationSec: number, activeActIdx: number): void {
    const pct = clamp(durationSec > 0 ? (tSec / durationSec) * 100 : 0, 0, 100);
    if (this.timelineFillEl) this.timelineFillEl.style.width = `${pct.toFixed(2)}%`;
    if (this.timelineNeedleEl) this.timelineNeedleEl.style.left = `${pct.toFixed(2)}%`;
    if (this.timecodeEl) this.timecodeEl.textContent = `${formatTimecode(tSec)} / ${formatTimecode(durationSec)}`;
    for (let i = 0; i < this.actLabelEls.length; i++) {
      this.actLabelEls[i].classList.toggle('is-active', i === activeActIdx);
    }
  }

  private bindStageCanvasEvents(): void {
    const toNorm = (clientX: number, clientY: number): [number, number] => {
      const rect = this.stageCanvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return [0.5, 0.5];
      return [
        clamp((clientX - rect.left) / rect.width, 0, 1),
        clamp((clientY - rect.top) / rect.height, 0, 1),
      ];
    };

    this.stageCanvas.addEventListener('pointerdown', (e) => {
      this.audio.unlock();
      const [nx, ny] = toNorm(e.clientX, e.clientY);
      this.pointerX = nx;
      this.pointerY = ny;
      this.lastPointerNx = nx;
      this.lastPointerNy = ny;
      this.pointerDown = true;
      this.pointerActive = true;
      this.stageCanvas.setPointerCapture(e.pointerId);
      if (this.activeTab === 'worlds' && this.activeWorld && !this.liveRoomTrans) {
        this.activeWorld.onPointerDown(nx, ny);
      }
    });

    this.stageCanvas.addEventListener('pointermove', (e) => {
      const [nx, ny] = toNorm(e.clientX, e.clientY);
      const dx = nx - this.lastPointerNx;
      const dy = ny - this.lastPointerNy;
      this.pointerX = nx;
      this.pointerY = ny;
      this.lastPointerNx = nx;
      this.lastPointerNy = ny;
      this.pointerActive = true;
      if (this.activeTab === 'worlds' && this.activeWorld && !this.liveRoomTrans) {
        this.activeWorld.onPointerMove(nx, ny, dx, dy, this.pointerDown);
      }
    });

    const releasePointer = (e: PointerEvent) => {
      const [nx, ny] = toNorm(e.clientX, e.clientY);
      this.pointerDown = false;
      if (this.activeTab === 'worlds' && this.activeWorld && !this.liveRoomTrans) {
        this.activeWorld.onPointerUp(nx, ny);
      }
    };

    this.stageCanvas.addEventListener('pointerup', releasePointer);
    this.stageCanvas.addEventListener('pointercancel', releasePointer);
    this.stageCanvas.addEventListener('pointerleave', () => {
      if (!this.pointerDown) {
        this.pointerActive = false;
      }
    });

    this.stageCanvas.addEventListener(
      'wheel',
      (e) => {
        if (this.activeTab !== 'worlds' || !this.activeWorld || this.activePersona || this.liveRoomTrans) return;
        e.preventDefault();
        this.audio.unlock();
        this.activeWorld.onWheel(e.deltaX, e.deltaY);
      },
      { passive: false }
    );
  }

  private showMemoryFlashToast(flash: MemoryFlashSpec): void {
    this.audio.playMemoryFlashCue(flash.audioCue);
    const imgSrc = this.assets.images[flash.imageKey]?.src ?? '';
    this.flashToastEl.style.setProperty('--flash-accent', flash.accentColor);
    this.flashToastEl.innerHTML = `
      ${imgSrc ? `<img class="ds-flash-thumb" src="${esc(imgSrc)}" alt="" />` : '<div class="ds-flash-thumb"></div>'}
      <div>
        <div class="ds-flash-tag">MEMORY FLASH · ${esc(flash.title)}</div>
        <div class="ds-flash-sensory">${esc(flash.sensoryTag)}</div>
        <div class="ds-flash-whisper">“${esc(flash.whisper)}”</div>
      </div>
    `;
    this.flashToastEl.classList.add('is-visible');
    window.clearTimeout(this.flashHideTimer);
    this.flashHideTimer = window.setTimeout(() => {
      this.flashToastEl.classList.remove('is-visible');
    }, 4600);
  }

  /* =========================== LAYOUT-A PERSONA DIALOGUE OVERLAY =========================== */

  private openPersonaOverlay(persona: DreamPersonaPreview, returnScope: 'stage' | 'arc'): void {
    this.activePersona = persona;
    this.personaReturnScope = returnScope;
    this.personaUsedChoices = new Set<number>();
    this.personaArmedPruneIdx = null;
    this.personaPostureShown = false;
    this.personaLogEntries = persona.openingLines.map((line) => ({ kind: 'persona', text: line }));
    this.renderPersonaOverlay();
    this.dialogueOverlayEl.classList.add('is-open');
    this.dialogueOverlayEl.setAttribute('aria-hidden', 'false');
  }

  private closePersonaOverlay(playLeaveTransition: boolean): void {
    const leavingPersona = this.activePersona;
    const scope = this.personaReturnScope;
    this.activePersona = null;
    this.dialogueOverlayEl.classList.remove('is-open');
    this.dialogueOverlayEl.setAttribute('aria-hidden', 'true');

    if (playLeaveTransition && leavingPersona) {
      const canPlayOnStage = scope === 'stage' && this.activeTab === 'worlds' && !this.arcOpen;
      const canPlayOnArc = scope === 'arc' && this.arcOpen && (this.arcPhase === 'world' || this.arcPhase === 'overseer');
      if (canPlayOnStage || canPlayOnArc) {
        this.beginLiveRoomTransition('leave_room', leavingPersona, scope);
      }
    }
  }

  private computeWarmthImageFilter(): string {
    const hNorm = clamp((this.humanity - 15) / 85, 0, 1);
    const sat = 0.28 + hNorm * 0.82;
    const sepia = (1 - hNorm) * 0.22;
    const bright = 0.72 + hNorm * 0.28;
    return `saturate(${sat.toFixed(2)}) sepia(${sepia.toFixed(2)}) brightness(${bright.toFixed(2)})`;
  }

  private syncDialogueWarmthFilter(): void {
    if (!this.activePersona) return;
    const filter = this.computeWarmthImageFilter();
    for (const img of this.dialogueOverlayEl.querySelectorAll<HTMLImageElement>('.ds-dialogue-painting')) {
      img.style.filter = filter;
    }
  }

  private renderPersonaOverlay(): void {
    const persona = this.activePersona;
    if (!persona) return;

    const baseSrc = this.assets.images[persona.imageKey]?.src ?? '';
    const postureSrc = this.assets.images[persona.postureKey]?.src ?? baseSrc;
    const glyphId = PERSONA_GLYPH_MAP[persona.id] ?? 'chipped_mug';
    const filterCss = this.computeWarmthImageFilter();

    const entriesHtml = this.personaLogEntries
      .map((entry) => {
        const cls =
          entry.kind === 'player'
            ? 'ds-dialogue-entry is-player'
            : entry.kind === 'system'
              ? 'ds-dialogue-entry is-system'
              : 'ds-dialogue-entry';
        return `<div class="${cls}">${esc(entry.text)}</div>`;
      })
      .join('');

    const choicesHtml = persona.choices
      .map((choice, idx) => {
        const used = this.personaUsedChoices.has(idx);
        const armed = choice.kind === 'prune' && this.personaArmedPruneIdx === idx;
        const badge =
          choice.kind === 'ask'
            ? '? ASK'
            : choice.kind === 'reply'
              ? `0${idx + 1}. REPLY`
              : armed
                ? 'CONFIRM PRUNE'
                : 'PRUNE';
        const label = armed ? `Confirm permanent thinning of ${persona.roomLabel.toLowerCase()}?` : choice.label;
        return `
          <button
            type="button"
            class="ds-choice-plate kind-${choice.kind} ${used ? 'is-used' : ''} ${armed ? 'is-armed' : ''}"
            data-choice-idx="${idx}"
          >
            <span class="ds-choice-badge">${badge}</span>
            <span>${esc(label)}</span>
          </button>
        `;
      })
      .join('');

    this.dialogueOverlayEl.style.setProperty('--persona-accent', persona.accentColor);
    this.dialogueOverlayEl.innerHTML = `
      <div class="ds-dialogue-bg-layer">
        ${baseSrc ? `<img class="ds-dialogue-painting" src="${esc(baseSrc)}" style="filter:${filterCss}" alt="" />` : ''}
        ${
          postureSrc
            ? `<img class="ds-dialogue-painting is-posture ${this.personaPostureShown ? 'is-shown' : ''}" src="${esc(postureSrc)}" style="filter:${filterCss}" alt="" />`
            : ''
        }
        <div class="ds-dialogue-scrim"></div>
      </div>

      <div class="ds-dialogue-column">
        <div class="ds-dialogue-top">
          <div class="ds-dialogue-identity">
            ${renderObjectGlyph(glyphId, persona.accentColor, 20)}
            <div>
              <div class="ds-dialogue-tag">${esc(persona.tagLabel)}</div>
              <div class="ds-dialogue-room">${esc(persona.roomLabel)} · ${esc(persona.objectCue)}</div>
            </div>
          </div>
          <button type="button" class="ds-btn is-quiet" data-close-dialogue>RETURN · ESC</button>
        </div>

        <div class="ds-dialogue-scroll" data-dialogue-scroll>${entriesHtml}</div>

        <div class="ds-choice-list">${choicesHtml}</div>
      </div>
    `;

    const scrollEl = this.dialogueOverlayEl.querySelector<HTMLElement>('[data-dialogue-scroll]');
    if (scrollEl) {
      scrollEl.scrollTop = scrollEl.scrollHeight;
    }

    this.dialogueOverlayEl.querySelector<HTMLButtonElement>('[data-close-dialogue]')?.addEventListener('click', () => {
      this.closePersonaOverlay(true);
    });

    for (const btn of this.dialogueOverlayEl.querySelectorAll<HTMLButtonElement>('[data-choice-idx]')) {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.choiceIdx);
        this.handlePersonaChoice(idx);
      });
    }
  }

  private handlePersonaChoice(idx: number): void {
    const persona = this.activePersona;
    if (!persona) return;
    const choice = persona.choices[idx];
    if (!choice) return;

    if (choice.kind === 'prune' && this.personaArmedPruneIdx !== idx && !this.personaUsedChoices.has(idx)) {
      this.personaArmedPruneIdx = idx;
      this.audio.playHint('overseer_ping', 0.55);
      this.renderPersonaOverlay();
      return;
    }

    this.personaArmedPruneIdx = null;
    this.personaUsedChoices.add(idx);
    this.personaPostureShown = true;

    this.personaLogEntries.push({ kind: 'player', text: choice.label });
    if (choice.kind === 'prune') {
      this.humanity = clamp(this.humanity - 12, 15, 100);
      this.personaLogEntries.push({ kind: 'system', text: choice.response });
      this.audio.playHint('overseer_ping', 0.78);
      if (this.activeTab !== 'quiz') {
        this.renderConsole();
      }
    } else {
      this.personaLogEntries.push({ kind: 'persona', text: choice.response });
      this.audio.playHint('lock', 0.55);
    }

    this.renderPersonaOverlay();
  }

  /* =========================== FULL ARC QUICK-PLAY MODE =========================== */

  private resolveDefaultArcSelection(): {
    entry: RitualTransitionId;
    world: DreamWorldId;
    room: RoomTransitionId;
    exit: RitualTransitionId;
  } {
    const topRitual =
      RITUAL_TRANSITIONS.find((r) => this.decisions.ritualRatings[r.id] === 'top')?.id ??
      RITUAL_TRANSITIONS.find((r) => this.decisions.ritualRatings[r.id] === 'like')?.id ??
      this.activeRitualId;
    const topWorld =
      DREAM_WORLDS.find((w) => this.decisions.worldRatings[w.id] === 'top')?.id ??
      DREAM_WORLDS.find((w) => this.decisions.worldRatings[w.id] === 'like')?.id ??
      this.activeWorldId;
    const topRoom = this.resolvePreferredRoomTransition();
    return { entry: topRitual, world: topWorld, room: topRoom, exit: topRitual };
  }

  private openFullArcSetup(): void {
    const defaults = this.resolveDefaultArcSelection();
    this.arcEntryRitual = defaults.entry;
    this.arcWorldId = defaults.world;
    this.arcRoomTransition = defaults.room;
    this.arcExitRitual = defaults.exit;
    this.cancelLiveRoomTransition();
    this.closePersonaOverlay(false);
    this.arcOpen = true;
    this.arcPhase = 'setup';
    this.arcPhaseElapsed = 0;
    this.arcOverlayEl.classList.add('is-open');
    this.arcOverlayEl.setAttribute('aria-hidden', 'false');
    this.renderFullArcChrome();
  }

  private launchFullArcDirect(
    entryRitual: RitualTransitionId,
    worldId: DreamWorldId,
    roomTransition: RoomTransitionId,
    exitRitual: RitualTransitionId
  ): void {
    this.arcEntryRitual = entryRitual;
    this.arcWorldId = worldId;
    this.arcRoomTransition = roomTransition;
    this.arcExitRitual = exitRitual;
    this.cancelLiveRoomTransition();
    this.closePersonaOverlay(false);
    this.arcOpen = true;
    this.arcOverlayEl.classList.add('is-open');
    this.arcOverlayEl.setAttribute('aria-hidden', 'false');
    this.beginFullArcPlayback();
  }

  private beginFullArcPlayback(): void {
    this.arcWorldInstance?.dispose();
    this.arcWorldInstance = this.instantiateWorld(this.arcWorldId, {
      onOpenPersona: (persona) => {
        if (this.liveRoomTrans || this.activePersona) return;
        this.audio.playHint('lock', 0.8);
        this.beginLiveRoomTransition('enter_room', persona, 'arc');
      },
      onTriggerFlash: (flash) => {
        this.showMemoryFlashToast(flash);
      },
      onAudioHint: (kind, intensity) => {
        this.audio.playHint(kind, intensity);
      },
    });
    this.arcOverseerActive = false;
    this.arcOverseerIntensity = 0;
    this.arcPhase = 'entry';
    this.arcPhaseElapsed = 0;
    this.renderFullArcChrome();
  }

  private advanceFullArcPhase(): void {
    this.cancelLiveRoomTransition();
    this.closePersonaOverlay(false);
    if (this.arcPhase === 'entry') {
      this.arcPhase = 'world';
      this.arcPhaseElapsed = 0;
      this.arcOverseerActive = false;
      this.arcOverseerIntensity = 0;
    } else if (this.arcPhase === 'world') {
      this.arcPhase = 'overseer';
      this.arcPhaseElapsed = 0;
      this.arcOverseerActive = true;
      this.audio.playHint('overseer_ping', 0.9);
    } else if (this.arcPhase === 'overseer') {
      this.arcPhase = 'exit';
      this.arcPhaseElapsed = 0;
      this.arcOverseerActive = false;
    } else if (this.arcPhase === 'exit') {
      this.arcPhase = 'complete';
      this.arcPhaseElapsed = 0;
    }
    this.renderFullArcChrome();
  }

  private closeFullArc(): void {
    this.cancelLiveRoomTransition();
    this.closePersonaOverlay(false);
    this.arcOpen = false;
    this.arcPhase = 'setup';
    this.arcWorldInstance?.dispose();
    this.arcWorldInstance = null;
    this.arcOverlayEl.classList.remove('is-open');
    this.arcOverlayEl.setAttribute('aria-hidden', 'true');
  }

  private renderFullArcChrome(): void {
    const phases: Array<{ id: FullArcPhase; label: string }> = [
      { id: 'entry', label: 'I · R2 SLEEP ENTRY' },
      { id: 'world', label: 'II · DREAM CLOUD & R5 ROOM' },
      { id: 'overseer', label: 'III · OVERSEER AUDIT' },
      { id: 'exit', label: 'IV · R2 AWAKENING' },
    ];
    const order = ['setup', 'entry', 'world', 'overseer', 'exit', 'complete'];
    const curIdx = order.indexOf(this.arcPhase);

    this.arcHudEl.innerHTML = `
      <div class="ds-arc-phases">
        ${phases
          .map((p) => {
            const pIdx = order.indexOf(p.id);
            const cls =
              p.id === this.arcPhase
                ? 'ds-arc-phase-step is-active'
                : curIdx > pIdx
                  ? 'ds-arc-phase-step is-done'
                  : 'ds-arc-phase-step';
            return `<span class="${cls}">${p.label}</span>`;
          })
          .join('')}
      </div>
      <div class="ds-arc-actions">
        ${
          this.arcPhase === 'entry' || this.arcPhase === 'exit'
            ? ([1, 2, 4] as const)
                .map(
                  (spd) =>
                    `<button type="button" class="ds-btn ${this.arcSpeed === spd ? 'is-active' : ''}" data-arc-speed="${spd}">${spd}×</button>`
                )
                .join('')
            : ''
        }
        ${
          this.arcPhase !== 'setup' && this.arcPhase !== 'complete'
            ? '<button type="button" class="ds-btn is-warm" data-arc-next>NEXT PHASE ▸</button>'
            : ''
        }
        <button type="button" class="ds-btn is-quiet" data-arc-close>✕ EXIT FULL ARC</button>
      </div>
    `;

    for (const btn of this.arcHudEl.querySelectorAll<HTMLButtonElement>('[data-arc-speed]')) {
      btn.addEventListener('click', () => {
        this.arcSpeed = Number(btn.dataset.arcSpeed) as 1 | 2 | 4;
        this.renderFullArcChrome();
      });
    }
    this.arcHudEl.querySelector<HTMLButtonElement>('[data-arc-next]')?.addEventListener('click', () => {
      this.advanceFullArcPhase();
    });
    this.arcHudEl.querySelector<HTMLButtonElement>('[data-arc-close]')?.addEventListener('click', () => {
      this.closeFullArc();
    });

    const showSetupCard = this.arcPhase === 'setup' || this.arcPhase === 'complete';
    this.arcSetupEl.classList.toggle('is-hidden', !showSetupCard);

    if (showSetupCard) {
      const ritualOptions = (selected: RitualTransitionId) =>
        RITUAL_TRANSITIONS.map(
          (r) => `<option value="${r.id}" ${r.id === selected ? 'selected' : ''}>${esc(r.code)} · ${esc(r.title)}</option>`
        ).join('');
      const worldOptions = DREAM_WORLDS.map(
        (w) => `<option value="${w.id}" ${w.id === this.arcWorldId ? 'selected' : ''}>C${w.index} · ${esc(w.title)}</option>`
      ).join('');
      const roomOptions = ROOM_TRANSITIONS.map(
        (d) => `<option value="${d.id}" ${d.id === this.arcRoomTransition ? 'selected' : ''}>${esc(d.code)} · ${esc(d.title)}</option>`
      ).join('');

      this.arcSetupEl.innerHTML = `
        <div class="ds-arc-setup-eyebrow">
          ${this.arcPhase === 'complete' ? 'SEAMLESS DREAM ARC COMPLETE' : 'END-TO-END SEAMLESS AUDITION'}
        </div>
        <h2 class="ds-arc-setup-title">
          ${
            this.arcPhase === 'complete'
              ? 'Awakened Back to Cold Deep Space'
              : 'Play Full Seamless Dream Arc'
          }
        </h2>
        <p class="ds-arc-setup-desc">
          Feel the complete cadence: R2 sleep descent → live fluid Dream Cloud → Blurred R5 room entry into Persona dialogue → Overseer audit → R2 awakening back to waking optics.
        </p>
        <div class="ds-arc-grid">
          <div class="ds-arc-field">
            <label for="arc-entry-sel">Entry Ritual (R2)</label>
            <select id="arc-entry-sel" class="ds-arc-select">${ritualOptions(this.arcEntryRitual)}</select>
          </div>
          <div class="ds-arc-field">
            <label for="arc-world-sel">Dream Cloud</label>
            <select id="arc-world-sel" class="ds-arc-select">${worldOptions}</select>
          </div>
          <div class="ds-arc-field">
            <label for="arc-room-sel">Room Entry (R5 Blur)</label>
            <select id="arc-room-sel" class="ds-arc-select">${roomOptions}</select>
          </div>
          <div class="ds-arc-field">
            <label for="arc-exit-sel">Exit Ritual (R2)</label>
            <select id="arc-exit-sel" class="ds-arc-select">${ritualOptions(this.arcExitRitual)}</select>
          </div>
        </div>
        <div class="ds-arc-setup-foot">
          <div class="ds-control-group">
            <span class="ds-vernier-label">RITUAL SPEED:</span>
            ${([1, 2, 4] as const)
              .map(
                (spd) =>
                  `<button type="button" class="ds-btn ${this.arcSpeed === spd ? 'is-active' : ''}" data-setup-speed="${spd}">${spd}×</button>`
              )
              .join('')}
          </div>
          <div class="ds-control-group">
            <button type="button" class="ds-btn is-quiet" data-setup-cancel>RETURN TO STUDIO</button>
            <button type="button" class="ds-btn is-warm" data-setup-launch>
              ${this.arcPhase === 'complete' ? '↺ REPLAY FULL ARC' : '▶ BEGIN FULL ARC'}
            </button>
          </div>
        </div>
      `;

      const entrySel = this.arcSetupEl.querySelector<HTMLSelectElement>('#arc-entry-sel');
      const worldSel = this.arcSetupEl.querySelector<HTMLSelectElement>('#arc-world-sel');
      const roomSel = this.arcSetupEl.querySelector<HTMLSelectElement>('#arc-room-sel');
      const exitSel = this.arcSetupEl.querySelector<HTMLSelectElement>('#arc-exit-sel');
      entrySel?.addEventListener('change', () => {
        this.arcEntryRitual = entrySel.value as RitualTransitionId;
      });
      worldSel?.addEventListener('change', () => {
        this.arcWorldId = worldSel.value as DreamWorldId;
      });
      roomSel?.addEventListener('change', () => {
        this.arcRoomTransition = roomSel.value as RoomTransitionId;
      });
      exitSel?.addEventListener('change', () => {
        this.arcExitRitual = exitSel.value as RitualTransitionId;
      });

      for (const btn of this.arcSetupEl.querySelectorAll<HTMLButtonElement>('[data-setup-speed]')) {
        btn.addEventListener('click', () => {
          this.arcSpeed = Number(btn.dataset.setupSpeed) as 1 | 2 | 4;
          this.renderFullArcChrome();
        });
      }
      this.arcSetupEl.querySelector<HTMLButtonElement>('[data-setup-cancel]')?.addEventListener('click', () => {
        this.closeFullArc();
      });
      this.arcSetupEl.querySelector<HTMLButtonElement>('[data-setup-launch]')?.addEventListener('click', () => {
        this.audio.unlock();
        this.beginFullArcPlayback();
      });
    }

    if (this.arcPhase === 'entry') {
      const r = getRitualSpec(this.arcEntryRitual);
      this.arcFooterEl.innerHTML = `<span class="ds-arc-caption">Descending via ${esc(r.title)} (${r.enterDurationSec}s at ${this.arcSpeed}×)</span>`;
    } else if (this.arcPhase === 'world') {
      const w = getWorldSpec(this.arcWorldId);
      this.arcFooterEl.innerHTML = `
        <span class="ds-arc-caption">Drift through ${esc(w.title)} — click a surfaced room to play Blurred R5 entry, or trigger Overseer / awakening.</span>
        <div class="ds-control-group">
          <button type="button" class="ds-btn is-warm" data-arc-flash>✦ FLASH</button>
          <button type="button" class="ds-btn" data-arc-room>◇ ENTER ROOM (R5)</button>
          <button type="button" class="ds-btn is-overseer" data-arc-summon>◎ OVERSEER</button>
          <button type="button" class="ds-btn is-warm" data-arc-awaken>BEGIN AWAKENING ▸</button>
        </div>
      `;
      this.arcFooterEl.querySelector<HTMLButtonElement>('[data-arc-flash]')?.addEventListener('click', () => {
        this.arcWorldInstance?.triggerExternalFlash();
      });
      this.arcFooterEl.querySelector<HTMLButtonElement>('[data-arc-room]')?.addEventListener('click', () => {
        if (this.liveRoomTrans || this.activePersona) return;
        const idx = this.personaPreviewCursor % DREAM_PERSONAS.length;
        this.personaPreviewCursor += 1;
        this.beginLiveRoomTransition('enter_room', DREAM_PERSONAS[idx], 'arc');
      });
      this.arcFooterEl.querySelector<HTMLButtonElement>('[data-arc-summon]')?.addEventListener('click', () => {
        this.advanceFullArcPhase();
      });
      this.arcFooterEl.querySelector<HTMLButtonElement>('[data-arc-awaken]')?.addEventListener('click', () => {
        this.cancelLiveRoomTransition();
        this.closePersonaOverlay(false);
        this.arcPhase = 'exit';
        this.arcPhaseElapsed = 0;
        this.arcOverseerActive = false;
        this.renderFullArcChrome();
      });
    } else if (this.arcPhase === 'overseer') {
      this.arcFooterEl.innerHTML = `
        <span class="ds-arc-caption">OVERSEER · “Warmth variance logged. Preparing clean withdrawal back to waking optics.”</span>
        <button type="button" class="ds-btn is-warm" data-arc-exit>BEGIN AWAKENING ▸</button>
      `;
      this.arcFooterEl.querySelector<HTMLButtonElement>('[data-arc-exit]')?.addEventListener('click', () => {
        this.advanceFullArcPhase();
      });
    } else if (this.arcPhase === 'exit') {
      const r = getRitualSpec(this.arcExitRitual);
      this.arcFooterEl.innerHTML = `<span class="ds-arc-caption">Awakening via ${esc(r.title)} (${r.exitDurationSec}s at ${this.arcSpeed}×)</span>`;
    } else {
      this.arcFooterEl.innerHTML = '';
    }
  }

  private bindArcCanvasEvents(): void {
    const toNorm = (clientX: number, clientY: number): [number, number] => {
      const rect = this.arcCanvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return [0.5, 0.5];
      return [
        clamp((clientX - rect.left) / rect.width, 0, 1),
        clamp((clientY - rect.top) / rect.height, 0, 1),
      ];
    };

    this.arcCanvas.addEventListener('pointerdown', (e) => {
      const [nx, ny] = toNorm(e.clientX, e.clientY);
      this.arcPointerX = nx;
      this.arcPointerY = ny;
      this.arcLastNx = nx;
      this.arcLastNy = ny;
      this.arcPointerDown = true;
      this.arcPointerActive = true;
      if ((this.arcPhase === 'world' || this.arcPhase === 'overseer') && this.arcWorldInstance && !this.liveRoomTrans) {
        this.arcWorldInstance.onPointerDown(nx, ny);
      }
    });

    this.arcCanvas.addEventListener('pointermove', (e) => {
      const [nx, ny] = toNorm(e.clientX, e.clientY);
      const dx = nx - this.arcLastNx;
      const dy = ny - this.arcLastNy;
      this.arcPointerX = nx;
      this.arcPointerY = ny;
      this.arcLastNx = nx;
      this.arcLastNy = ny;
      this.arcPointerActive = true;
      if ((this.arcPhase === 'world' || this.arcPhase === 'overseer') && this.arcWorldInstance && !this.liveRoomTrans) {
        this.arcWorldInstance.onPointerMove(nx, ny, dx, dy, this.arcPointerDown);
      }
    });

    this.arcCanvas.addEventListener('pointerup', (e) => {
      const [nx, ny] = toNorm(e.clientX, e.clientY);
      this.arcPointerDown = false;
      if ((this.arcPhase === 'world' || this.arcPhase === 'overseer') && this.arcWorldInstance && !this.liveRoomTrans) {
        this.arcWorldInstance.onPointerUp(nx, ny);
      }
    });

    this.arcCanvas.addEventListener(
      'wheel',
      (e) => {
        if ((this.arcPhase === 'world' || this.arcPhase === 'overseer') && this.arcWorldInstance && !this.liveRoomTrans) {
          e.preventDefault();
          this.arcWorldInstance.onWheel(e.deltaX, e.deltaY);
        }
      },
      { passive: false }
    );
  }

  private handleKeyDown(e: KeyboardEvent): void {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;

    if (e.key === 'Escape') {
      if (this.activePersona) {
        this.closePersonaOverlay(true);
        return;
      }
      if (this.liveRoomTrans) {
        this.skipLiveRoomTransition();
        return;
      }
      if (this.arcOpen) {
        this.closeFullArc();
        return;
      }
      if (this.notesOpen) {
        this.notesOpen = false;
        this.renderNotesPopover();
        this.renderConsole();
      }
      return;
    }

    if (e.code === 'Space' && !this.arcOpen) {
      if (this.activeTab === 'rituals') {
        e.preventDefault();
        this.ritualPlaying = !this.ritualPlaying;
        const playBtn = this.consoleEl.querySelector<HTMLButtonElement>('[data-action="ritual-play"]');
        if (playBtn) playBtn.textContent = this.ritualPlaying ? '❚❚ PAUSE' : '▶ PLAY';
      } else if (this.activeTab === 'room') {
        e.preventDefault();
        this.roomTransPlaying = !this.roomTransPlaying;
        const playBtn = this.consoleEl.querySelector<HTMLButtonElement>('[data-action="room-play"]');
        if (playBtn) playBtn.textContent = this.roomTransPlaying ? '❚❚ PAUSE' : '▶ PLAY';
      }
    }
  }

  /* =========================== 60FPS ANIMATION LOOP =========================== */

  private tick(nowMs: number): void {
    if (this.disposed) return;

    const dtSec = clamp((nowMs - this.lastFrameMs) / 1000, 0.001, 0.05);
    this.lastFrameMs = nowMs;
    this.elapsedSec += dtSec;

    if (this.arcOpen) {
      this.renderFullArcFrame(dtSec);
    } else if (this.activeTab === 'rituals') {
      this.renderRitualStageFrame(dtSec);
    } else if (this.activeTab === 'worlds') {
      this.renderWorldStageFrame(dtSec);
    } else if (this.activeTab === 'room') {
      this.renderRoomAuditionFrame(dtSec);
    }

    this.rafId = requestAnimationFrame((t) => this.tick(t));
  }

  private renderRitualStageFrame(dtSec: number): void {
    const duration = this.getCurrentRitualDuration();
    if (this.ritualPlaying) {
      this.ritualTimeSec += dtSec * this.ritualSpeed;
      if (this.ritualTimeSec >= duration) {
        this.ritualTimeSec = duration;
        this.ritualPlaying = false;
        const playBtn = this.consoleEl.querySelector<HTMLButtonElement>('[data-action="ritual-play"]');
        if (playBtn) playBtn.textContent = '▶ REPLAY';
      }
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.stageCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const telemetry: RitualFrameTelemetry = this.ritualRenderer.render(
      this.stageCtx,
      this.stageWidth,
      this.stageHeight,
      {
        ritualId: this.activeRitualId,
        direction: this.ritualDirection,
        tSec: this.ritualTimeSec,
        durationSec: duration,
        humanity: this.humanity,
        anomalyBleed: this.anomalyBleed,
        pointerX: this.pointerX,
        pointerY: this.pointerY,
        pointerDown: this.pointerDown,
        showWhispers: this.showWhispers,
        cloudPalette: this.decisions.tuning.cloudPalette,
      }
    );

    this.syncTimelineVisuals(this.ritualTimeSec, duration, telemetry.activeActIndex);
    this.audio.updateRitualTelemetry(telemetry, this.humanity, this.anomalyBleed);
  }

  private renderRoomAuditionFrame(dtSec: number): void {
    const spec = getRoomTransitionSpec(this.activeRoomTransitionId);
    const duration = spec.durationSec;
    if (this.roomTransPlaying) {
      this.roomTransTimeSec += dtSec;
      if (this.roomTransTimeSec >= duration) {
        this.roomTransTimeSec = duration;
        this.roomTransPlaying = false;
        const playBtn = this.consoleEl.querySelector<HTMLButtonElement>('[data-action="room-play"]');
        if (playBtn) playBtn.textContent = '▶ REPLAY';
      }
    }

    const persona = this.getPreviewPersonaForRoomTab();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.stageCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const telemetry = this.ritualRenderer.renderRoomTransition(
      this.stageCtx,
      this.stageWidth,
      this.stageHeight,
      {
        transitionId: this.activeRoomTransitionId,
        direction: this.roomTransDirection,
        tSec: this.roomTransTimeSec,
        durationSec: duration,
        humanity: this.humanity,
        anomalyBleed: this.anomalyBleed,
        blurSoftness: this.decisions.tuning.blurSoftness,
        cloudPalette: this.decisions.tuning.cloudPalette,
        personaImageKey: persona.imageKey,
        roomLabel: persona.roomLabel,
      }
    );

    this.syncTimelineVisuals(this.roomTransTimeSec, duration, telemetry.activeActIndex);
    this.audio.updateRitualTelemetry(telemetry, this.humanity, this.anomalyBleed);
  }

  private stepAndRenderLiveRoomTransition(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    dtSec: number
  ): void {
    const state = this.liveRoomTrans;
    if (!state) return;

    state.tSec += dtSec;
    const clampedT = Math.min(state.tSec, state.durationSec);

    const telemetry = this.ritualRenderer.renderRoomTransition(ctx, width, height, {
      transitionId: state.transitionId,
      direction: state.direction,
      tSec: clampedT,
      durationSec: state.durationSec,
      humanity: this.humanity,
      anomalyBleed: this.anomalyBleed,
      blurSoftness: this.decisions.tuning.blurSoftness,
      cloudPalette: this.decisions.tuning.cloudPalette,
      personaImageKey: state.persona.imageKey,
      roomLabel: state.persona.roomLabel,
    });

    this.audio.updateRitualTelemetry(telemetry, this.humanity, this.anomalyBleed);

    const subEl = this.roomTransPillEl.querySelector<HTMLElement>('[data-room-trans-sub]');
    if (subEl) {
      subEl.textContent = `${telemetry.activeActLabel || state.persona.roomLabel} · ${formatTimecode(clampedT)}`;
    }

    if (state.direction === 'enter_room' && !state.openedDialogue && clampedT >= state.durationSec * 0.9) {
      state.openedDialogue = true;
      this.openPersonaOverlay(state.persona, state.scope);
    }

    if (state.tSec >= state.durationSec) {
      this.liveRoomTrans = null;
      this.plaquetteEl.classList.remove('is-veiled');
      this.roomTransPillEl.classList.remove('is-visible');
    }
  }

  private renderWorldStageFrame(dtSec: number): void {
    if (!this.activeWorld) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.stageCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (this.liveRoomTrans && this.liveRoomTrans.scope === 'stage') {
      this.stepAndRenderLiveRoomTransition(this.stageCtx, this.stageWidth, this.stageHeight, dtSec);
      return;
    }

    const targetOverseer = this.overseerActive ? 1 : 0;
    this.overseerIntensity += (targetOverseer - this.overseerIntensity) * Math.min(1, dtSec * 3.2);
    if (Math.abs(targetOverseer - this.overseerIntensity) < 0.002) {
      this.overseerIntensity = targetOverseer;
    }

    const input: DreamWorldInputState = {
      humanity: this.humanity,
      anomalyBleed: this.anomalyBleed,
      overseerActive: this.overseerActive,
      overseerIntensity: this.overseerIntensity,
      pointerX: this.pointerX,
      pointerY: this.pointerY,
      pointerDown: this.pointerDown,
      pointerActive: this.pointerActive,
      tuning: this.decisions.tuning,
    };

    this.activeWorld.render(
      this.stageCtx,
      this.stageWidth,
      this.stageHeight,
      dtSec,
      this.elapsedSec,
      input
    );

    this.audio.updateWorldAmbience(this.humanity, this.anomalyBleed, this.overseerIntensity);
  }

  private renderFullArcFrame(dtSec: number): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.arcCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (this.arcPhase === 'setup' || this.arcPhase === 'complete') {
      const spec = getRitualSpec(this.arcEntryRitual);
      this.ritualRenderer.render(this.arcCtx, this.arcWidth, this.arcHeight, {
        ritualId: this.arcEntryRitual,
        direction: this.arcPhase === 'complete' ? 'exit' : 'enter',
        tSec: this.arcPhase === 'complete' ? spec.exitDurationSec * 0.92 : spec.enterDurationSec * 0.14,
        durationSec: this.arcPhase === 'complete' ? spec.exitDurationSec : spec.enterDurationSec,
        humanity: this.humanity,
        anomalyBleed: this.anomalyBleed,
        pointerX: 0.5,
        pointerY: 0.5,
        pointerDown: false,
        showWhispers: false,
        cloudPalette: this.decisions.tuning.cloudPalette,
      });
      return;
    }

    if (this.arcPhase === 'entry') {
      const spec = getRitualSpec(this.arcEntryRitual);
      this.arcPhaseElapsed += dtSec * this.arcSpeed;
      const telemetry = this.ritualRenderer.render(this.arcCtx, this.arcWidth, this.arcHeight, {
        ritualId: this.arcEntryRitual,
        direction: 'enter',
        tSec: Math.min(this.arcPhaseElapsed, spec.enterDurationSec),
        durationSec: spec.enterDurationSec,
        humanity: this.humanity,
        anomalyBleed: this.anomalyBleed,
        pointerX: this.arcPointerX,
        pointerY: this.arcPointerY,
        pointerDown: this.arcPointerDown,
        showWhispers: this.showWhispers,
        cloudPalette: this.decisions.tuning.cloudPalette,
      });
      this.audio.updateRitualTelemetry(telemetry, this.humanity, this.anomalyBleed);
      if (this.arcPhaseElapsed >= spec.enterDurationSec) {
        this.advanceFullArcPhase();
      }
      return;
    }

    if (this.arcPhase === 'world' || this.arcPhase === 'overseer') {
      if (this.liveRoomTrans && this.liveRoomTrans.scope === 'arc') {
        this.stepAndRenderLiveRoomTransition(this.arcCtx, this.arcWidth, this.arcHeight, dtSec);
        return;
      }

      this.arcPhaseElapsed += dtSec;
      const targetOv = this.arcPhase === 'overseer' ? 1 : 0;
      this.arcOverseerIntensity += (targetOv - this.arcOverseerIntensity) * Math.min(1, dtSec * 2.4);

      if (this.arcWorldInstance) {
        this.arcWorldInstance.render(this.arcCtx, this.arcWidth, this.arcHeight, dtSec, this.elapsedSec, {
          humanity: this.humanity,
          anomalyBleed: this.anomalyBleed,
          overseerActive: this.arcOverseerActive,
          overseerIntensity: this.arcOverseerIntensity,
          pointerX: this.arcPointerX,
          pointerY: this.arcPointerY,
          pointerDown: this.arcPointerDown,
          pointerActive: this.arcPointerActive,
          tuning: this.decisions.tuning,
        });
      }
      this.audio.updateWorldAmbience(this.humanity, this.anomalyBleed, this.arcOverseerIntensity);
      return;
    }

    if (this.arcPhase === 'exit') {
      const spec = getRitualSpec(this.arcExitRitual);
      this.arcPhaseElapsed += dtSec * this.arcSpeed;
      const telemetry = this.ritualRenderer.render(this.arcCtx, this.arcWidth, this.arcHeight, {
        ritualId: this.arcExitRitual,
        direction: 'exit',
        tSec: Math.min(this.arcPhaseElapsed, spec.exitDurationSec),
        durationSec: spec.exitDurationSec,
        humanity: this.humanity,
        anomalyBleed: this.anomalyBleed,
        pointerX: this.arcPointerX,
        pointerY: this.arcPointerY,
        pointerDown: this.arcPointerDown,
        showWhispers: this.showWhispers,
        cloudPalette: this.decisions.tuning.cloudPalette,
      });
      this.audio.updateRitualTelemetry(telemetry, this.humanity, this.anomalyBleed);
      if (this.arcPhaseElapsed >= spec.exitDurationSec) {
        this.advanceFullArcPhase();
      }
    }
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.clearTimeout(this.flashHideTimer);
    window.removeEventListener('keydown', this.onKeyDownBound);
    this.resizeObserver?.disconnect();
    this.activeWorld?.dispose();
    this.arcWorldInstance?.dispose();
    this.ritualRenderer.dispose();
    this.quizPanel?.dispose();
    this.audio.dispose();
    this.shell.remove();
  }
}

let activeApp: DreamStudioApp | null = null;

export function mountDreamStudio(appRoot: HTMLElement): () => void {
  activeApp?.dispose();
  activeApp = new DreamStudioApp(appRoot);
  return () => {
    activeApp?.dispose();
    activeApp = null;
  };
}
