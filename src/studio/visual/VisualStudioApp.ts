import './visualStudio.css';
import { DreamCanvas } from '../../engine/DreamCanvas';
import { OpticsScene } from '../../engine/OpticsScene';
import { DreamWorldScene } from '../../ui/dream/DreamWorldScene';
import { WakeupBriefingCanvas } from '../../ui/views/WakeupBriefingCanvas';
import {
  defaultVariantForStage,
  EERIE_FILTERS,
  exportStudioDirectionMarkdown,
  findStage,
  loadStudioStore,
  OVERSEER_PHASES,
  saveStudioStore,
  STUDIO_STAGES,
} from './catalog';
import type {
  DreamLandmarkId,
  EerieFilterId,
  OverseerPhaseId,
  StageId,
  StudioStoreData,
  VariantKey,
} from './types';
import { CosmicStageRenderer } from './renderers/CosmicStageRenderer';
import { DreamWalkEngine } from './renderers/DreamWalkEngine';
import type { DreamBiomeId, DreamLayoutMode } from './models/dreamWalkModels';
import { OverlayEffectsCanvas, type OverlayEffectKind } from './renderers/OverlayEffectsCanvas';
import { renderStageOverlayHtml, type PreviewPersonaId } from './renderers/DialoguePreviewHtml';

const PERSONA_POSTURES: Record<PreviewPersonaId, string[]> = {
  phantom_spouse: ['base', 'lean', 'mug', 'window'],
  phantom_upload_witness: ['base', 'lean', 'cup', 'listen'],
  phantom_younger_self: ['base', 'wipe', 'sink', 'watch'],
};

/**
 * Interactive Visual Direction & Afterlight Integration Casting Studio (?visualstudio=1).
 * Keeps live game runtime completely untouched while letting the Creative Director compare,
 * walk through, filter, star, annotate, and export picks across all 10 high-impact screens.
 */
export class VisualStudioApp {
  private readonly host: HTMLElement;
  private readonly root: HTMLDivElement;

  private readonly mountOptics: HTMLDivElement;
  private readonly mountDreamCanvas: HTMLDivElement;
  private readonly mountDreamCloud: HTMLDivElement;
  private readonly mountWakeup2D: HTMLDivElement;
  private readonly mountCosmic: HTMLDivElement;
  private readonly mountWalk: HTMLDivElement;
  private readonly mountOverlayFx: HTMLDivElement;
  private readonly stageOverlay: HTMLDivElement;

  private readonly dockEl: HTMLDivElement;
  private readonly restoreHudBtn: HTMLButtonElement;
  private readonly infoCardEl: HTMLDivElement;
  private readonly controlsRailEl: HTMLDivElement;
  private readonly walkHintEl: HTMLDivElement;
  private readonly echoToastEl: HTMLDivElement;
  private readonly landmarkBadgeEl: HTMLDivElement;
  private readonly modalBackdropEl: HTMLDivElement;

  // Lazy-created live renderers (only active stage's renderer ticks!)
  private optics: OpticsScene | null = null;
  private dreamCanvas: DreamCanvas | null = null;
  private dreamCloud: DreamWorldScene | null = null;
  private wakeup2D: WakeupBriefingCanvas | null = null;
  private cosmic: CosmicStageRenderer | null = null;
  private walkEngine: DreamWalkEngine | null = null;
  private overlayFx: OverlayEffectsCanvas;

  private storeData: StudioStoreData;
  private stageId: StageId = 'title';
  private variant: VariantKey = 'a';
  private filterId: EerieFilterId = 'nocturne_halation';
  private overseerPhase: OverseerPhaseId = 'point_bloom';
  private humanityPct = 90;
  private voicePulse = true;
  private mirrorPruned = false;
  private personaId: PreviewPersonaId = 'phantom_spouse';
  private postureKey = 'base';
  private hudHidden = false;
  private modalKind: '' | 'board' | 'note' = '';

  private echoTimer: number | null = null;
  private copyStatusText = '';
  private readonly onKeyDownBound = (e: KeyboardEvent) => this.handleKeyDown(e);

  constructor(host: HTMLElement) {
    this.host = host;
    this.storeData = loadStudioStore();

    // Support direct deep link ?visualstudio=1&stage=dream_hub&variant=a
    const params = new URLSearchParams(window.location.search);
    const paramStage = params.get('stage') as StageId | null;
    if (paramStage && STUDIO_STAGES.some((s) => s.id === paramStage)) {
      this.stageId = paramStage;
    }
    const stageSpec = findStage(this.stageId);
    const paramVariant = params.get('variant') as VariantKey | null;
    if (paramVariant && stageSpec.variants.some((v) => v.key === paramVariant)) {
      this.variant = paramVariant;
    } else {
      this.variant = defaultVariantForStage(stageSpec, this.storeData);
    }

    this.root = document.createElement('div');
    this.root.className = 'vs-root';
    this.root.innerHTML = `
      <div class="vs-viewport">
        <div class="vs-mount vs-mount-optics is-hidden"></div>
        <div class="vs-mount vs-mount-dream-canvas is-hidden"></div>
        <div class="vs-mount vs-mount-dream-cloud is-hidden"></div>
        <div class="vs-mount vs-mount-wakeup-2d is-hidden"></div>
        <div class="vs-mount vs-mount-cosmic is-hidden"></div>
        <div class="vs-mount vs-mount-walk is-hidden"></div>
        <div class="vs-mount vs-mount-overlay-fx"></div>
        <div class="vs-stage-overlay"></div>
      </div>
      <nav class="vs-dock" aria-label="Visual Direction Studio"></nav>
      <button class="vs-dock-btn vs-restore-hud" type="button">SHOW STUDIO (H)</button>
      <div class="vs-info-card"></div>
      <div class="vs-controls-rail"></div>
      <div class="vs-walk-hint is-hidden">WASD / ARROWS WALK · SHIFT RUN · DRAG TO LOOK</div>
      <div class="vs-echo-toast" aria-live="polite"></div>
      <div class="vs-landmark-badge" aria-live="polite"></div>
      <div class="vs-modal-backdrop is-hidden" role="dialog" aria-modal="true"></div>
    `;
    this.host.innerHTML = '';
    this.host.appendChild(this.root);

    this.mountOptics = this.root.querySelector('.vs-mount-optics')!;
    this.mountDreamCanvas = this.root.querySelector('.vs-mount-dream-canvas')!;
    this.mountDreamCloud = this.root.querySelector('.vs-mount-dream-cloud')!;
    this.mountWakeup2D = this.root.querySelector('.vs-mount-wakeup-2d')!;
    this.mountCosmic = this.root.querySelector('.vs-mount-cosmic')!;
    this.mountWalk = this.root.querySelector('.vs-mount-walk')!;
    this.mountOverlayFx = this.root.querySelector('.vs-mount-overlay-fx')!;
    this.stageOverlay = this.root.querySelector('.vs-stage-overlay')!;

    this.dockEl = this.root.querySelector('.vs-dock')!;
    this.restoreHudBtn = this.root.querySelector('.vs-restore-hud')!;
    this.infoCardEl = this.root.querySelector('.vs-info-card')!;
    this.controlsRailEl = this.root.querySelector('.vs-controls-rail')!;
    this.walkHintEl = this.root.querySelector('.vs-walk-hint')!;
    this.echoToastEl = this.root.querySelector('.vs-echo-toast')!;
    this.landmarkBadgeEl = this.root.querySelector('.vs-landmark-badge')!;
    this.modalBackdropEl = this.root.querySelector('.vs-modal-backdrop')!;

    this.overlayFx = new OverlayEffectsCanvas(this.mountOverlayFx);

    this.restoreHudBtn.addEventListener('click', () => this.toggleHud(false));
    this.modalBackdropEl.addEventListener('click', (e) => {
      if (e.target === this.modalBackdropEl) this.closeModal();
    });
    window.addEventListener('keydown', this.onKeyDownBound);

    this.activateCurrentStage(false);
  }

  private ensureOptics(): OpticsScene {
    if (!this.optics) {
      this.optics = new OpticsScene(
        this.mountOptics,
        () => {},
        () => {}
      );
    }
    return this.optics;
  }

  private ensureDreamCanvas(): DreamCanvas {
    if (!this.dreamCanvas) {
      this.dreamCanvas = new DreamCanvas(this.mountDreamCanvas);
    }
    return this.dreamCanvas;
  }

  private ensureDreamCloud(): DreamWorldScene {
    if (!this.dreamCloud) {
      this.dreamCloud = new DreamWorldScene(this.mountDreamCloud, {
        onEnterPersona: (pid) => {
          this.showEchoToast({
            tag: 'DREAM CLOUD ROOM',
            title: pid.replace('phantom_', '').replace(/_/g, ' '),
            whisper: 'Original 2D Cloud entry clicked — compare against the Open 3D Hub variants!',
          });
        },
        onMemoryFlash: (fl) => {
          this.showEchoToast({ tag: fl.sensoryTag, title: fl.title, whisper: fl.whisper });
        },
        onAudioCue: () => {},
        onWakeThreshold: () => {
          this.showEchoToast({
            tag: 'WAKE THRESHOLD',
            title: 'Return to Sky',
            whisper: 'Original 2D Dream Cloud wake threshold reached.',
          });
        },
      });
      this.dreamCloud.configure({
        shift: 1,
        humanity: this.humanityPct,
        anomalyBleed: 12,
        activePersonaId: 'phantom_spouse',
        cachedPersonaIds: ['phantom_spouse', 'phantom_younger_self', 'phantom_parent'],
        prunedPersonas: [],
        visitedRoomsThisShift: ['phantom_spouse'],
        requiredRoomsBeforeWake: 1,
      });
    }
    return this.dreamCloud;
  }

  private ensureWakeup2D(): WakeupBriefingCanvas {
    if (!this.wakeup2D) {
      this.wakeup2D = new WakeupBriefingCanvas(this.mountWakeup2D);
    }
    return this.wakeup2D;
  }

  private ensureCosmic(): CosmicStageRenderer {
    if (!this.cosmic) {
      this.cosmic = new CosmicStageRenderer(this.mountCosmic);
    }
    return this.cosmic;
  }

  private ensureWalkEngine(): DreamWalkEngine {
    if (!this.walkEngine) {
      this.walkEngine = new DreamWalkEngine(this.mountWalk, {
        onEchoTriggered: (echo) => {
          this.showEchoToast({ tag: echo.tag, title: echo.title, whisper: echo.whisper });
        },
        onLandmarkProximity: (lm) => {
          if (lm) {
            this.landmarkBadgeEl.textContent = `${lm.label}  ·  ${lm.cue}`;
            this.landmarkBadgeEl.classList.add('is-visible');
          } else {
            this.landmarkBadgeEl.classList.remove('is-visible');
          }
        },
      });
    }
    return this.walkEngine;
  }

  private deactivateAllRenderers(): void {
    this.mountOptics.classList.add('is-hidden');
    this.mountDreamCanvas.classList.add('is-hidden');
    this.mountDreamCloud.classList.add('is-hidden');
    this.mountWakeup2D.classList.add('is-hidden');
    this.mountCosmic.classList.add('is-hidden');
    this.mountWalk.classList.add('is-hidden');

    this.optics?.setActive(false);
    this.dreamCanvas?.setActive(false);
    this.dreamCloud?.setActive(false);
    this.wakeup2D?.setActive(false);
    this.cosmic?.setActive(false);
    this.walkEngine?.setActive(false);
    this.overlayFx.setKind('none');
    this.landmarkBadgeEl.classList.remove('is-visible');
  }

  private setStage(id: StageId): void {
    if (this.stageId === id) return;
    this.stageId = id;
    const spec = findStage(id);
    this.variant = defaultVariantForStage(spec, this.storeData);
    const savedFilter = this.storeData[id]?.preferredFilter;
    if (savedFilter) this.filterId = savedFilter;
    this.activateCurrentStage(false);
  }

  private setVariant(key: VariantKey): void {
    const spec = findStage(this.stageId);
    if (!spec.variants.some((v) => v.key === key)) return;
    const preserveWalkPos = spec.supportsWalk && this.variant !== '0' && key !== '0';
    this.variant = key;
    this.activateCurrentStage(preserveWalkPos);
  }

  private activateCurrentStage(preserveWalkPos: boolean): void {
    this.deactivateAllRenderers();

    const spec = findStage(this.stageId);
    const v = this.variant;
    let is3DWalkActive = false;

    if (this.stageId === 'title') {
      if (v === '0' || v === 'c') {
        const opt = this.ensureOptics();
        this.mountOptics.classList.remove('is-hidden');
        opt.setAmbientDrift(true);
        opt.setActive(true);
      }
      if (v === 'a' || v === 'b' || v === 'c') {
        const cos = this.ensureCosmic();
        this.mountCosmic.classList.remove('is-hidden');
        cos.configure({
          subject: v === 'b' ? 'bronze_probe' : 'first_signal',
          mode: 'title',
          transparentBg: v === 'c',
          frameAlignment: 'right',
        });
        cos.setVoicePulseEnabled(this.voicePulse);
        cos.setActive(true);
      }
    } else if (this.stageId === 'overseer_wakeup') {
      if (v === '0') {
        const w2d = this.ensureWakeup2D();
        this.mountWakeup2D.classList.remove('is-hidden');
        const phaseMeta = OVERSEER_PHASES.find((p) => p.id === this.overseerPhase) ?? OVERSEER_PHASES[0];
        w2d.setPhase(phaseMeta.animCue);
        w2d.setActive(true);
      } else {
        const cos = this.ensureCosmic();
        this.mountCosmic.classList.remove('is-hidden');
        cos.configure({
          subject: v === 'a' ? 'first_signal' : v === 'b' ? 'bronze_probe' : 'orrery',
          mode: 'wake',
          phase: this.overseerPhase,
          frameAlignment: 'left',
          transparentBg: false,
        });
        cos.setVoicePulseEnabled(this.voicePulse);
        cos.setActive(true);
      }
    } else if (this.stageId === 'sibling_comms') {
      if (v === '0' || v === 'c') {
        const opt = this.ensureOptics();
        this.mountOptics.classList.remove('is-hidden');
        opt.setAmbientDrift(true);
        opt.setActive(true);
      } else {
        const cos = this.ensureCosmic();
        this.mountCosmic.classList.remove('is-hidden');
        cos.configure({
          subject: v === 'a' ? 'first_signal' : 'bronze_probe',
          mode: 'radio',
          frameAlignment: 'left',
          transparentBg: false,
        });
        cos.setVoicePulseEnabled(this.voicePulse);
        cos.setActive(true);
      }
    } else if (spec.supportsWalk) {
      if (this.stageId === 'dream_hub' && v === '0') {
        const cloud = this.ensureDreamCloud();
        this.mountDreamCloud.classList.remove('is-hidden');
        cloud.setActive(true);
      } else {
        is3DWalkActive = true;
        const walk = this.ensureWalkEngine();
        this.mountWalk.classList.remove('is-hidden');
        const { layout, biome } = this.resolveWalkScene(this.stageId, v);
        walk.loadScene(layout, biome, preserveWalkPos);
        walk.setFilter(this.filterId);
        walk.setWarmth(this.humanityPct);
        walk.setMirrorPruned(this.mirrorPruned);
        walk.setActive(true);
      }
    } else if (this.stageId === 'dialogue_dream') {
      if (v === 'c') {
        this.overlayFx.setWarmth(this.humanityPct);
        this.overlayFx.setVoiceLevel(this.voicePulse ? 0.65 : 0);
        this.overlayFx.setKind('living_signal');
      } else {
        const dc = this.ensureDreamCanvas();
        this.mountDreamCanvas.classList.remove('is-hidden');
        dc.setWakeProgress(1.0);
        dc.setState(this.humanityPct, false, false, this.personaId, this.postureKey, false);
        dc.setActive(true);
        if (v === 'a' || v === 'b') {
          this.overlayFx.setWarmth(this.humanityPct);
          this.overlayFx.setVoiceLevel(this.voicePulse ? 0.65 : 0);
          this.overlayFx.setKind(v === 'a' ? 'dream_motes_warm' : 'dream_motes_halo');
        }
      }
    } else if (this.stageId === 'sky_optics') {
      const opt = this.ensureOptics();
      this.mountOptics.classList.remove('is-hidden');
      opt.setAmbientDrift(false);
      opt.setParameters(1420, 0.72, 24, 2, 2, 0.15, 0.25, 0.45, this.humanityPct);
      opt.setActive(true);
      const skyFxMap: Record<VariantKey, OverlayEffectKind> = {
        '0': 'sky_zeiss',
        a: 'sky_solar_brass',
        b: 'sky_survey_grid',
        c: 'sky_spectral_drift',
      };
      this.overlayFx.setKind(skyFxMap[v]);
    } else if (this.stageId === 'hibernation_instruments') {
      if (v === 'c') {
        const cos = this.ensureCosmic();
        this.mountCosmic.classList.remove('is-hidden');
        cos.configure({
          subject: 'first_signal',
          mode: 'hibernation',
          frameAlignment: 'right',
          transparentBg: false,
        });
        cos.setVoicePulseEnabled(false);
        cos.setActive(true);
      } else {
        const fxMap: Record<'0' | 'a' | 'b', OverlayEffectKind> = {
          '0': 'instrument_zeiss',
          a: 'instrument_solar_brass',
          b: 'instrument_survey_grid',
        };
        this.overlayFx.setKind(fxMap[v as '0' | 'a' | 'b'] ?? 'instrument_solar_brass');
      }
    }

    this.walkHintEl.classList.toggle('is-hidden', !is3DWalkActive || this.hudHidden);
    this.renderStageOverlay();
    this.renderChrome();
  }

  private resolveWalkScene(stageId: StageId, v: VariantKey): { layout: DreamLayoutMode; biome: DreamBiomeId } {
    if (stageId === 'dream_hub') {
      const biome: DreamBiomeId = v === 'b' ? 'drowned_cathedral' : v === 'c' ? 'last_meridian' : 'eclipse_ruins';
      return { layout: 'open_hub', biome };
    }
    if (stageId === 'dream_walk_kitchen') {
      const biome: DreamBiomeId = v === 'b' ? 'liminal_nocturne' : v === 'c' ? 'drowned_cathedral' : 'eclipse_ruins';
      return { layout: 'pilgrimage_kitchen', biome };
    }
    if (stageId === 'dream_walk_mirror') {
      const biome: DreamBiomeId = v === 'b' ? 'drowned_cathedral' : v === 'c' ? 'liminal_nocturne' : 'eclipse_ruins';
      return { layout: 'pilgrimage_mirror', biome };
    }
    const biome: DreamBiomeId = v === 'b' ? 'last_meridian' : v === 'c' ? 'liminal_nocturne' : 'eclipse_ruins';
    return { layout: 'pilgrimage_threshold', biome };
  }

  private renderStageOverlay(): void {
    this.stageOverlay.innerHTML = renderStageOverlayHtml({
      stageId: this.stageId,
      variant: this.variant,
      humanityPct: this.humanityPct,
      personaId: this.personaId,
      voicePulse: this.voicePulse,
    });
  }

  private renderChrome(): void {
    const spec = findStage(this.stageId);
    const rec = this.storeData[this.stageId];
    const currentVar = spec.variants.find((x) => x.key === this.variant) ?? spec.variants[0];
    const isPicked = rec?.pick === this.variant;
    const hasNote = Boolean(rec?.notes?.[this.variant]?.trim());

    this.dockEl.classList.toggle('is-hidden', this.hudHidden);
    this.restoreHudBtn.classList.toggle('is-visible', this.hudHidden);
    this.infoCardEl.classList.toggle('is-hidden', this.hudHidden);
    this.controlsRailEl.classList.toggle('is-hidden', this.hudHidden);

    this.dockEl.innerHTML = `
      <button class="vs-dock-btn" data-act="board" type="button" title="All stages & export (V)">STAGES (${String(spec.index).padStart(2, '0')}/${STUDIO_STAGES.length})</button>
      <button class="vs-dock-btn is-icon" data-act="prev-stage" type="button" title="Previous stage">‹</button>
      <span class="vs-dock-stage-title">${spec.title}</span>
      <button class="vs-dock-btn is-icon" data-act="next-stage" type="button" title="Next stage">›</button>
      <span class="vs-dock-sep"></span>
      <div class="vs-variant-pills">
        ${spec.variants
          .map((item) => {
            const star = rec?.pick === item.key ? '<span class="vs-star-dot">★</span>' : '';
            return `<button class="vs-variant-pill ${item.key === this.variant ? 'is-current' : ''}" data-variant="${item.key}" type="button" title="${item.name}">${item.badge}${star}</button>`;
          })
          .join('')}
      </div>
      <span class="vs-dock-sep"></span>
      <button class="vs-dock-btn ${isPicked ? 'is-picked is-active' : ''}" data-act="pick" type="button" title="Star / Pick variant (P)">${isPicked ? '★ PICKED' : '☆ PICK'}</button>
      <button class="vs-dock-btn ${hasNote ? 'is-active' : ''}" data-act="note" type="button" title="Write note on this look (N)">${hasNote ? '✎ NOTE' : 'NOTE'}</button>
      <button class="vs-dock-btn is-icon" data-act="hide" type="button" title="Hide Studio UI (H)">HIDE</button>
    `;

    this.dockEl.querySelectorAll<HTMLButtonElement>('[data-variant]').forEach((btn) => {
      btn.addEventListener('click', () => this.setVariant(btn.dataset.variant as VariantKey));
    });
    this.dockEl.querySelector('[data-act="board"]')?.addEventListener('click', () => this.openModal('board'));
    this.dockEl.querySelector('[data-act="prev-stage"]')?.addEventListener('click', () => this.stepStage(-1));
    this.dockEl.querySelector('[data-act="next-stage"]')?.addEventListener('click', () => this.stepStage(1));
    this.dockEl.querySelector('[data-act="pick"]')?.addEventListener('click', () => this.togglePick());
    this.dockEl.querySelector('[data-act="note"]')?.addEventListener('click', () => this.openModal('note'));
    this.dockEl.querySelector('[data-act="hide"]')?.addEventListener('click', () => this.toggleHud(true));

    this.infoCardEl.innerHTML = `
      <div class="vs-info-top">
        <span class="vs-origin-badge is-${currentVar.origin}">${currentVar.origin}</span>
        <span style="font-family:ui-monospace,monospace;font-size:9.5px;color:rgba(216,214,210,0.58);">[ / ] SWITCH · P PICK · V BOARD</span>
      </div>
      <h3 class="vs-info-name">${currentVar.badge} · ${currentVar.name}</h3>
      <p class="vs-info-summary">${currentVar.summary}</p>
    `;

    this.renderControlsRail();
  }

  private renderControlsRail(): void {
    const spec = findStage(this.stageId);
    const rows: string[] = [];

    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');

    // 1. Eerie Post-Processing Filter switcher for all 3D Dream Walks
    if (is3DWalk) {
      rows.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Eerie Filter</span>
          ${EERIE_FILTERS.map(
            (f) =>
              `<button class="vs-chip ${f.id === this.filterId ? 'is-active' : ''}" data-filter="${f.id}" type="button" title="${f.shortDesc}">${f.label}</button>`
          ).join('')}
        </div>
      `);

      const landmarks = this.walkEngine?.getLandmarks() ?? [];
      if (landmarks.length > 0) {
        rows.push(`
          <div class="vs-control-row">
            <span class="vs-control-label">Jump To</span>
            ${landmarks
              .map(
                (lm) =>
                  `<button class="vs-chip" data-landmark="${lm.id}" type="button">${lm.label}</button>`
              )
              .join('')}
            ${
              this.stageId === 'dream_hub' || this.stageId === 'dream_walk_threshold'
                ? `<button class="vs-chip is-danger ${this.mirrorPruned ? 'is-active' : ''}" data-act="toggle-prune" type="button">${this.mirrorPruned ? '✕ Mirror Pruned' : 'Prune Mirror'}</button>`
                : ''
            }
          </div>
        `);
      }
    }

    // 2. Overseer 3D Phase switcher
    if (spec.supportsOverseerPhase) {
      rows.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Briefing Phase</span>
          ${OVERSEER_PHASES.map(
            (p) =>
              `<button class="vs-chip ${p.id === this.overseerPhase ? 'is-active' : ''}" data-phase="${p.id}" type="button">${p.label}</button>`
          ).join('')}
          ${
            this.variant === 'a'
              ? `<button class="vs-chip" data-act="replay-bloom" type="button">↻ Replay Point → Black Hole</button>`
              : ''
          }
        </div>
      `);
    }

    // 3. Dream Persona & Posture Switcher (driving our REAL DreamCanvas!)
    if (spec.supportsPosture && this.variant !== 'c') {
      const postures = PERSONA_POSTURES[this.personaId];
      rows.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Portrait</span>
          <button class="vs-chip ${this.personaId === 'phantom_spouse' ? 'is-active' : ''}" data-persona="phantom_spouse" type="button">Spouse · Kitchen</button>
          <button class="vs-chip ${this.personaId === 'phantom_upload_witness' ? 'is-active' : ''}" data-persona="phantom_upload_witness" type="button">Intake · Clinic</button>
          <button class="vs-chip ${this.personaId === 'phantom_younger_self' ? 'is-active' : ''}" data-persona="phantom_younger_self" type="button">Younger Self · Mirror</button>
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Posture Glaze</span>
          ${postures
            .map(
              (pose) =>
                `<button class="vs-chip ${pose === this.postureKey ? 'is-active' : ''}" data-posture="${pose}" type="button">${pose}</button>`
            )
            .join('')}
        </div>
      `);
    }

    // 4. Shared Warmth H% Slider + Voice Pulse Toggle
    const miscControls: string[] = [];
    if (spec.supportsWarmth) {
      miscControls.push(`
        <span class="vs-control-label">Warmth H%</span>
        <span class="vs-slider-wrap">
          <input id="vs-warmth-slider" type="range" min="18" max="100" step="1" value="${this.humanityPct}" />
          <span class="vs-slider-val" id="vs-warmth-val">${this.humanityPct}%</span>
        </span>
      `);
    }
    if (spec.supportsVoicePulse) {
      miscControls.push(`
        <button class="vs-chip ${this.voicePulse ? 'is-active' : ''}" data-act="toggle-voice" type="button">${this.voicePulse ? '● Voice Pulse ON' : '○ Voice Pulse OFF'}</button>
      `);
    }
    if (miscControls.length > 0) {
      rows.push(`<div class="vs-control-row">${miscControls.join('')}</div>`);
    }

    if (rows.length === 0) {
      this.controlsRailEl.classList.add('is-hidden');
      this.controlsRailEl.innerHTML = '';
      return;
    }

    this.controlsRailEl.classList.toggle('is-hidden', this.hudHidden);
    this.controlsRailEl.innerHTML = rows.join('');

    // Wire events
    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = btn.dataset.filter as EerieFilterId;
        this.filterId = nextFilter;
        const rec = (this.storeData[this.stageId] ??= { notes: {} });
        rec.preferredFilter = nextFilter;
        saveStudioStore(this.storeData);
        this.walkEngine?.setFilter(nextFilter);
        this.renderControlsRail();
      });
    });

    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-landmark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.walkEngine?.teleportTo(btn.dataset.landmark as DreamLandmarkId);
      });
    });

    this.controlsRailEl.querySelector('[data-act="toggle-prune"]')?.addEventListener('click', () => {
      this.mirrorPruned = !this.mirrorPruned;
      this.walkEngine?.setMirrorPruned(this.mirrorPruned);
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.overseerPhase = btn.dataset.phase as OverseerPhaseId;
        this.activateCurrentStage(false);
      });
    });

    this.controlsRailEl.querySelector('[data-act="replay-bloom"]')?.addEventListener('click', () => {
      this.overseerPhase = 'point_bloom';
      this.cosmic?.replayColdStartBloom();
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-persona]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.personaId = btn.dataset.persona as PreviewPersonaId;
        this.postureKey = 'base';
        this.dreamCanvas?.setState(this.humanityPct, false, false, this.personaId, this.postureKey, false);
        this.renderStageOverlay();
        this.renderControlsRail();
      });
    });

    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-posture]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.postureKey = btn.dataset.posture ?? 'base';
        this.dreamCanvas?.setState(this.humanityPct, false, false, this.personaId, this.postureKey, true);
        this.renderControlsRail();
      });
    });

    const slider = this.controlsRailEl.querySelector<HTMLInputElement>('#vs-warmth-slider');
    const sliderVal = this.controlsRailEl.querySelector<HTMLElement>('#vs-warmth-val');
    slider?.addEventListener('input', () => {
      this.humanityPct = Number(slider.value);
      if (sliderVal) sliderVal.textContent = `${this.humanityPct}%`;
      this.walkEngine?.setWarmth(this.humanityPct);
      this.dreamCanvas?.setState(this.humanityPct, false, false, this.personaId, this.postureKey, false);
      this.overlayFx.setWarmth(this.humanityPct);
      this.renderStageOverlay();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-voice"]')?.addEventListener('click', () => {
      this.voicePulse = !this.voicePulse;
      this.cosmic?.setVoicePulseEnabled(this.voicePulse);
      this.overlayFx.setVoiceLevel(this.voicePulse ? 0.65 : 0);
      this.renderStageOverlay();
      this.renderControlsRail();
    });
  }

  private togglePick(): void {
    const rec = (this.storeData[this.stageId] ??= { notes: {} });
    if (rec.pick === this.variant) {
      delete rec.pick;
    } else {
      rec.pick = this.variant;
      if (findStage(this.stageId).supportsEerieFilter) {
        rec.preferredFilter = this.filterId;
      }
    }
    saveStudioStore(this.storeData);
    this.renderChrome();
  }

  private stepStage(delta: number): void {
    const idx = STUDIO_STAGES.findIndex((s) => s.id === this.stageId);
    const next = STUDIO_STAGES[(idx + delta + STUDIO_STAGES.length) % STUDIO_STAGES.length];
    this.setStage(next.id);
  }

  private stepVariant(delta: number): void {
    const spec = findStage(this.stageId);
    const idx = spec.variants.findIndex((v) => v.key === this.variant);
    const next = spec.variants[(idx + delta + spec.variants.length) % spec.variants.length];
    this.setVariant(next.key);
  }

  private toggleHud(hidden: boolean): void {
    this.hudHidden = hidden;
    this.renderChrome();
    const spec = findStage(this.stageId);
    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    this.walkHintEl.classList.toggle('is-hidden', !is3DWalk || this.hudHidden);
  }

  private showEchoToast(echo: { tag: string; title: string; whisper: string }): void {
    const esc = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    this.echoToastEl.innerHTML = `
      <div class="vs-echo-tag">${esc(echo.tag)}</div>
      <div class="vs-echo-title">${esc(echo.title)}</div>
      <div class="vs-echo-whisper">“${esc(echo.whisper)}”</div>
    `;
    this.echoToastEl.classList.add('is-visible');
    if (this.echoTimer !== null) window.clearTimeout(this.echoTimer);
    this.echoTimer = window.setTimeout(() => {
      this.echoToastEl.classList.remove('is-visible');
    }, 4600);
  }

  private openModal(kind: 'board' | 'note'): void {
    this.modalKind = kind;
    this.copyStatusText = '';
    this.modalBackdropEl.classList.remove('is-hidden');
    this.renderModal();
  }

  private closeModal(): void {
    this.modalKind = '';
    this.modalBackdropEl.classList.add('is-hidden');
    this.modalBackdropEl.innerHTML = '';
    this.renderChrome();
  }

  private renderModal(): void {
    if (this.modalKind === 'note') {
      const spec = findStage(this.stageId);
      const currentVar = spec.variants.find((v) => v.key === this.variant) ?? spec.variants[0];
      const rec = (this.storeData[this.stageId] ??= { notes: {} });
      const existing = rec.notes[this.variant] ?? '';
      this.modalBackdropEl.innerHTML = `
        <section class="vs-modal is-note">
          <div class="vs-modal-head">
            <h2>Direction Note · ${spec.title}</h2>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE (ESC)</button>
          </div>
          <div class="vs-modal-body">
            <div style="font-family:ui-monospace,monospace;font-size:11px;color:#f4b770;">
              VARIANT ${currentVar.badge} · ${currentVar.name}
            </div>
            <textarea class="vs-note-textarea" id="vs-note-input" placeholder="e.g., Keep this black hole corona, dial down grain slightly, pair with Submerged Glass filter…"></textarea>
          </div>
          <div class="vs-modal-foot">
            <span>Auto-saved in browser localStorage</span>
            <div style="display:flex;gap:8px;">
              <button class="vs-dock-btn" data-m="board" type="button">ALL STAGES</button>
              <button class="vs-dock-btn is-active" data-m="close" type="button">DONE</button>
            </div>
          </div>
        </section>
      `;
      const ta = this.modalBackdropEl.querySelector<HTMLTextAreaElement>('#vs-note-input');
      if (ta) {
        ta.value = existing;
        ta.focus();
        ta.addEventListener('input', () => {
          rec.notes[this.variant] = ta.value;
          saveStudioStore(this.storeData);
        });
      }
      this.modalBackdropEl.querySelectorAll('[data-m="close"]').forEach((b) =>
        b.addEventListener('click', () => this.closeModal())
      );
      this.modalBackdropEl.querySelector('[data-m="board"]')?.addEventListener('click', () => this.openModal('board'));
      return;
    }

    // Stage Board
    const groups = new Map<string, typeof STUDIO_STAGES[number][]>();
    for (const s of STUDIO_STAGES) {
      const list = groups.get(s.groupLabel) ?? [];
      list.push(s);
      groups.set(s.groupLabel, list);
    }
    const pickedTotal = STUDIO_STAGES.filter((s) => Boolean(this.storeData[s.id]?.pick)).length;

    const groupHtml = [...groups.entries()]
      .map(
        ([label, items]) => `
        <div>
          <div class="vs-board-group-title">${label}</div>
          <div class="vs-board-grid">
            ${items
              .map((s) => {
                const rec = this.storeData[s.id];
                const pickVar = rec?.pick ? s.variants.find((v) => v.key === rec.pick) : null;
                const hasNote = rec?.notes && Object.values(rec.notes).some((n) => Boolean(n?.trim()));
                return `
                  <button class="vs-board-item ${s.id === this.stageId ? 'is-current' : ''}" data-jump="${s.id}" type="button">
                    <div class="vs-board-item-top">
                      <span>${String(s.index).padStart(2, '0')} · ${s.variants.length} VARIANTS</span>
                      <span>${hasNote ? '✎ NOTE' : ''}</span>
                    </div>
                    <div class="vs-board-item-title">${s.title}</div>
                    <div class="vs-board-item-pick">${pickVar ? `★ ${pickVar.badge} · ${pickVar.name}` : '— Not picked yet'}</div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `
      )
      .join('');

    this.modalBackdropEl.innerHTML = `
      <section class="vs-modal">
        <div class="vs-modal-head">
          <h2>Visual Direction Studio · Instance-1419 × Afterlight</h2>
          <div style="display:flex;gap:8px;">
            <button class="vs-dock-btn" data-m="copy" type="button">${this.copyStatusText || 'COPY MARKDOWN'}</button>
            <button class="vs-dock-btn is-active" data-m="export" type="button">DOWNLOAD .MD ↓</button>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE</button>
          </div>
        </div>
        <div class="vs-modal-body">${groupHtml}</div>
        <div class="vs-modal-foot">
          <span>${pickedTotal} / ${STUDIO_STAGES.length} stages picked · Live game runtime untouched</span>
          <a class="vs-dock-btn" href="?" style="text-decoration:none;">EXIT TO LIVE GAME ↗</a>
        </div>
      </section>
    `;

    this.modalBackdropEl.querySelectorAll<HTMLButtonElement>('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.jump as StageId;
        this.closeModal();
        this.setStage(id);
      });
    });
    this.modalBackdropEl.querySelector('[data-m="close"]')?.addEventListener('click', () => this.closeModal());
    this.modalBackdropEl.querySelector('[data-m="export"]')?.addEventListener('click', () => this.downloadMarkdown());
    this.modalBackdropEl.querySelector('[data-m="copy"]')?.addEventListener('click', () => {
      const md = exportStudioDirectionMarkdown(this.storeData);
      void navigator.clipboard?.writeText(md).then(() => {
        this.copyStatusText = '✓ COPIED';
        this.renderModal();
      });
    });
  }

  private downloadMarkdown(): void {
    const md = exportStudioDirectionMarkdown(this.storeData);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'instance-1419-visual-direction.md';
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) {
      if (e.key === 'Escape') {
        e.preventDefault();
        this.closeModal();
      }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (this.modalKind) {
      if (e.key === 'Escape') {
        e.preventDefault();
        this.closeModal();
      }
      return;
    }

    if (e.key === '[') {
      e.preventDefault();
      this.stepVariant(-1);
    } else if (e.key === ']') {
      e.preventDefault();
      this.stepVariant(1);
    } else if (e.key.toLowerCase() === 'p') {
      e.preventDefault();
      this.togglePick();
    } else if (e.key.toLowerCase() === 'v') {
      e.preventDefault();
      this.openModal('board');
    } else if (e.key.toLowerCase() === 'n') {
      e.preventDefault();
      this.openModal('note');
    } else if (e.key.toLowerCase() === 'h') {
      e.preventDefault();
      this.toggleHud(!this.hudHidden);
    }
  }

  dispose(): void {
    window.removeEventListener('keydown', this.onKeyDownBound);
    if (this.echoTimer !== null) window.clearTimeout(this.echoTimer);
    this.optics?.dispose();
    this.dreamCanvas?.dispose();
    this.dreamCloud?.dispose();
    this.wakeup2D?.setActive(false);
    this.cosmic?.dispose();
    this.walkEngine?.dispose();
    this.overlayFx.dispose();
    this.root.remove();
  }
}

export function mountVisualStudio(container: HTMLElement): VisualStudioApp {
  return new VisualStudioApp(container);
}
