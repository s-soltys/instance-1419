import './minigameLayouts.css';
import {
  MINIGAME_LAYOUT_SHELLS, MINIGAME_OPTICAL_GRADES, OPTICAL_ALCHEMY_PRESETS,
  findMinigameViewEntry, loadMinigameViewPicks, saveMinigameViewPicks,
  type MinigameLayoutShellId, type MinigameOpticalGradeId, type MinigameViewChoice, type MinigameViewPickStore,
} from './minigameViewCatalog';
import { MinigameLayoutShell, type LayoutShellTelemetry } from './MinigameLayoutShell';
import { Minigame3DConceptStage, type CameraPresetId } from './Minigame3DConceptStage';
import { MINIGAME_3D_BACKDROPS, type Minigame3DBackdropId } from './mg3dStageBackdrop';
import { Minigame2DConceptCanvas, getConcept2DLabels } from './Minigame2DConceptCanvas';
import { MinigameQuadCompare } from './MinigameQuadCompare';
import { MinigameGameplayLab, type GameplayLabSnapshot, type GameplayModeId } from './MinigameGameplayLab';
import { MinigameFeelMutatorController, isValidFeelMutator, type LiveFeelMutatorId } from './MinigameFeelMutator';
import type { MinigameStateVector } from '../../../engine/minigames/types';
import { MinigameProposalsBoard } from './MinigameProposalsBoard';
import {
  MinigameStudioPackCoordinator, applyMinigameBoardPreset,
  buildMinigameFeedbackSnapshot, downloadMinigamePicksMarkdown,
} from './minigameStudioPackBar';
import { countUnloggedMinigames, openMinigameBatchModal } from './minigameBatchExport';
import type { VisualThemePack, VisualThemePackId } from '../../visual/VisualThemePacks';
import {
  TOUR_STOPS, VALID_CHOICES, queryViewsDom, renderConceptStageHtml, renderViewBarHtml, type ViewsDom,
} from './minigameViewsMarkup';

const VALID_SHELLS = new Set<string>(MINIGAME_LAYOUT_SHELLS.map((s) => s.id));
const VALID_GRADES = new Set<string>(MINIGAME_OPTICAL_GRADES.map((g) => g.id));

export interface MinigameViewInfo {
  choice: MinigameViewChoice;
  shell: MinigameLayoutShellId;
  grade: MinigameOpticalGradeId;
  choiceName: string;
  dimension: string;
  lock01: number;
  quadOpen: boolean;
  wipeOpen: boolean;
  challengeActive: boolean;
  gameplayMode: GameplayModeId;
  pickedChoice: MinigameViewChoice | null;
  totalPicked: number;
}

export interface MinigameViewsHost {
  root: HTMLElement;
  stageFrame: HTMLElement;
  onSyncUrl: () => void;
  onConceptActiveChange: (conceptActive: boolean) => void;
  onLaunchInstrument: (id: string) => void;
  onRefreshLiveState?: () => void;
}

/**
 * Coordinates the 5-Choice Views & Layouts Lab (0, A, B, C, D), 7 Live Layout Shells,
 * 8 GPU WebGL2 Optical/Psychedelic Lenses, Live 4-Up Matrix, Split Wipe, 3-Pass Playable Challenge,
 * 21-Minigame Direction Board, and Showcase Tour.
 */
export class MinigameViewsController {
  private readonly shellCtrl: MinigameLayoutShell;
  private readonly quadCompare: MinigameQuadCompare;
  private readonly gameplay: MinigameGameplayLab;
  private readonly feelMutator: MinigameFeelMutatorController;
  private readonly board: MinigameProposalsBoard;
  private readonly packCoord: MinigameStudioPackCoordinator;
  private readonly barEl: HTMLElement; private readonly summaryEl: HTMLElement;
  private readonly conceptStageEl: HTMLElement; private readonly dom: ViewsDom;
  private stage3D: Minigame3DConceptStage | null = null; private canvas2D: Minigame2DConceptCanvas | null = null;
  private activeId = 'constellation_recall'; private choice: MinigameViewChoice = '0';
  private shell: MinigameLayoutShellId = 'fullbleed'; private grade: MinigameOpticalGradeId = 'zeiss';
  private backdropMode: Minigame3DBackdropId = 'dome'; private pendingGameplayMode: GameplayModeId | null = null;
  private tune01 = 0.42; private tuneB01 = 0.54; private warmth01 = 0.85; private lock01 = 0; private lastTickMs = 0;
  private camPresetIdx = 0; private alchemyIdx = 0; private autoOrbitOn = false; private vectorsOn = false;
  private warmthSweepOn = false; private warmthSweepPhase = 0;
  private wipeOn = false; private wipeRatio = 0.48; private draggingWipe = false;
  private tourTimer: number | null = null; private tourIdx = 0;
  private picks: MinigameViewPickStore = loadMinigameViewPicks(); private disposed = false;

  constructor(private readonly host: MinigameViewsHost, params: URLSearchParams) {
    const rawView = (params.get('view') ?? '0').toLowerCase();
    if (VALID_CHOICES.includes(rawView as MinigameViewChoice)) this.choice = rawView as MinigameViewChoice;
    const rawShell = params.get('shell') ?? '';
    if (VALID_SHELLS.has(rawShell)) this.shell = rawShell as MinigameLayoutShellId;
    const rawGrade = params.get('grade') ?? '';
    if (VALID_GRADES.has(rawGrade)) this.grade = rawGrade as MinigameOpticalGradeId;

    this.shellCtrl = new MinigameLayoutShell(host.stageFrame);
    const mainEl = host.root.querySelector<HTMLElement>('.mgs-main')!;
    const toolbarEl = host.root.querySelector<HTMLElement>('.mgs-toolbar')!;

    this.quadCompare = new MinigameQuadCompare(mainEl, {
      onSelectChoice: (c) => this.setChoice(c),
      onPickChoice: (c) => this.pickInstrumentChoice(this.activeId, c),
      onSelectGrade: (g) => this.setOpticalGrade(g),
      onClose: () => this.host.onConceptActiveChange(this.isConceptActive()),
    });
    this.gameplay = new MinigameGameplayLab((snap) => this.renderGameplayUi(snap));
    this.feelMutator = new MinigameFeelMutatorController(host.stageFrame, () => this.host.onRefreshLiveState?.());
    const rawFeel = params.get('feel');
    if (isValidFeelMutator(rawFeel)) this.feelMutator.setMode(rawFeel);
    this.board = new MinigameProposalsBoard(mainEl, {
      getActiveId: () => this.activeId,
      getActiveChoice: () => this.choice,
      getPicks: () => this.picks,
      onPreviewInstrument: (id, c) => {
        this.stopTour();
        if (id !== this.activeId) { this.choice = c; this.host.onLaunchInstrument(id); }
        else this.setChoice(c);
      },
      onPickInstrument: (id, c) => this.pickInstrumentChoice(id, c),
      onApplyPreset: (preset) => this.applyBoardPreset(preset),
    });

    this.barEl = document.createElement('section');
    this.barEl.className = 'mgs-view-bar'; this.barEl.setAttribute('aria-label', 'Minigame view and layout proposals');
    this.barEl.innerHTML = renderViewBarHtml();
    this.summaryEl = document.createElement('div'); this.summaryEl.className = 'mgs-view-summary-strip';
    toolbarEl.insertAdjacentElement('afterend', this.barEl); this.barEl.insertAdjacentElement('afterend', this.summaryEl);
    this.conceptStageEl = document.createElement('section'); this.conceptStageEl.className = 'mgs-concept-stage';
    this.conceptStageEl.dataset.opticalGrade = this.grade; this.conceptStageEl.hidden = true;
    this.conceptStageEl.innerHTML = renderConceptStageHtml(); host.stageFrame.appendChild(this.conceptStageEl);

    this.dom = queryViewsDom(this.barEl, this.conceptStageEl);
    this.packCoord = new MinigameStudioPackCoordinator({
      rootEl: host.root, insertAfterEl: this.summaryEl, feedbackBtn: this.dom.feedbackBtn, packSelect: this.dom.packSelect,
      getLiveSnapshot: () => buildMinigameFeedbackSnapshot({
        activeId: this.activeId, choice: this.choice, shell: this.shell,
        grade: this.grade, backdropMode: this.backdropMode, gameplayMode: this.gameplay.getMode(), warmth01: this.warmth01,
      }),
      getActiveChoice: () => this.choice,
      onSelectChoice: (c) => { this.stopTour(); this.setChoice(c); },
      onApplyPack: (pack, forceLaunch) => this.applyPackPreset(pack, forceLaunch),
      onSyncUrl: () => this.host.onSyncUrl(),
      onSelectMinigame: (id) => { this.stopTour(); this.host.onLaunchInstrument(id); },
      onSelectGrade: (g) => { if (this.choice !== 'b' && this.choice !== 'c') this.setChoice('b'); this.setOpticalGrade(g); },
      onSelectShell: (s) => { if (this.choice !== 'a') this.setChoice('a'); this.setShell(s); },
      onSelectBackdrop: (b) => { if (this.choice !== 'b' && this.choice !== 'c') this.setChoice('b'); this.backdropMode = b; this.stage3D?.setBackdrop(b); this.dom.backdropSelect.value = b; this.host.onSyncUrl(); },
      onSelectGameplay: (m) => { this.gameplay.startMode(m); this.applyActiveMode(true); },
    }, params);
    this.bindEvents();
  }

  private bindEvents(): void {
    const d = this.dom;
    this.barEl.querySelectorAll<HTMLButtonElement>('[data-choice]').forEach((btn) => {
      btn.onclick = () => { this.stopTour(); this.setChoice(btn.dataset.choice as MinigameViewChoice); };
    });
    d.shellSelect.onchange = () => { this.stopTour(); this.setShell(d.shellSelect.value as MinigameLayoutShellId); d.shellSelect.blur(); };
    d.feelSelect.value = this.feelMutator.getMode();
    d.feelSelect.onchange = () => { this.setFeelMutator(d.feelSelect.value as LiveFeelMutatorId); d.feelSelect.blur(); };
    d.gradeSelect.onchange = () => { this.setOpticalAlchemy('zeiss', 0); this.setOpticalGrade(d.gradeSelect.value as MinigameOpticalGradeId); d.gradeSelect.blur(); };
    d.alchemyBtn.onclick = () => {
      this.alchemyIdx = (this.alchemyIdx + 1) % OPTICAL_ALCHEMY_PRESETS.length;
      const p = OPTICAL_ALCHEMY_PRESETS[this.alchemyIdx];
      if (p.blend > 0) this.setOpticalGrade(p.gradeA);
      this.setOpticalAlchemy(p.gradeB, p.blend, p.label);
    };
    d.backdropSelect.onchange = () => { this.setBackdropMode(d.backdropSelect.value as Minigame3DBackdropId); d.backdropSelect.blur(); };
    d.pickBtn.onclick = () => this.togglePick();
    this.barEl.querySelector<HTMLButtonElement>('#mgs-btn-quad')!.onclick = () => this.openQuadCompare();
    this.barEl.querySelector<HTMLButtonElement>('#mgs-btn-all5')!.onclick = () => this.board.toggle('all21');
    d.tourBtn.onclick = () => this.toggleTour();
    const copyBtn = this.barEl.querySelector<HTMLButtonElement>('#mgs-btn-copy-md');
    if (copyBtn) copyBtn.onclick = () => openMinigameBatchModal({
      picks: this.picks,
      onSave: () => { saveMinigameViewPicks(this.picks); this.updateCopyBadge(); },
      onJump: (id) => this.host.onLaunchInstrument(id),
    });
    const noteEl = this.host.root.querySelector<HTMLInputElement>('#mgs-note-input');
    if (noteEl) {
      noteEl.placeholder = 'Note / cross-reference for this instrument (saved in Copy Picks)…';
      noteEl.addEventListener('input', () => {
        const rec = this.picks[this.activeId] ?? {};
        rec.note = noteEl.value;
        rec.logged = false;
        this.picks[this.activeId] = rec;
        saveMinigameViewPicks(this.picks);
        this.updateCopyBadge();
      });
    }
    this.barEl.querySelector<HTMLButtonElement>('#mgs-btn-export-md')!.onclick = () => downloadMinigamePicksMarkdown(this.picks);

    d.sliderA.oninput = () => { this.tune01 = Number(d.sliderA.value) / 100; d.outA.textContent = `${Math.round(this.tune01 * 100)}%`; this.pushConceptParams(); };
    d.sliderB.oninput = () => { this.tuneB01 = Number(d.sliderB.value) / 100; d.outB.textContent = `${Math.round(this.tuneB01 * 100)}%`; this.pushConceptParams(); };
    d.playModeSelect.onchange = () => { this.setGameplayMode(d.playModeSelect.value as GameplayModeId); d.playModeSelect.blur(); };
    d.captureBtn.onclick = () => this.gameplay.triggerPulseCapture();
    const camOrder: readonly CameraPresetId[] = ['hero', 'top', 'macro', 'side'];
    const camLabels = ['◎ Hero', '◎ Top', '◎ Macro', '◎ Side'];
    d.camBtn.onclick = () => { this.camPresetIdx = (this.camPresetIdx + 1) % camOrder.length; d.camBtn.textContent = camLabels[this.camPresetIdx]; this.stage3D?.setCameraPreset(camOrder[this.camPresetIdx]); };
    d.orbitBtn.onclick = () => { this.autoOrbitOn = !this.autoOrbitOn; d.orbitBtn.setAttribute('aria-pressed', String(this.autoOrbitOn)); this.stage3D?.setAutoOrbit(this.autoOrbitOn); };
    d.vectorsBtn.onclick = () => this.setVectorsVisible(!this.vectorsOn);
    d.warmthSweepBtn.onclick = () => {
      this.warmthSweepOn = !this.warmthSweepOn; this.warmthSweepPhase = 0;
      d.warmthSweepBtn.setAttribute('aria-pressed', String(this.warmthSweepOn));
      d.warmthSweepBtn.textContent = this.warmthSweepOn ? '🌡️ Sweeping' : '🌡️ H% Sweep';
    };
    d.wipeBtn.onclick = () => this.setWipeCompare(!this.wipeOn);
    d.wipeBar.addEventListener('pointerdown', (e) => { this.draggingWipe = true; d.wipeBar.setPointerCapture?.(e.pointerId); });
    window.addEventListener('pointermove', (e) => {
      if (!this.draggingWipe || this.disposed) return;
      const r = this.conceptStageEl.getBoundingClientRect();
      if (r.width > 0) this.setWipeRatio((e.clientX - r.left) / r.width);
    });
    window.addEventListener('pointerup', () => { this.draggingWipe = false; });
    d.audioBtn.onclick = () => this.gameplay.toggleAudio();
    this.conceptStageEl.querySelector<HTMLButtonElement>('[data-c-snap]')!.onclick = () => {
      const [ta, tb] = this.choice === 'd' ? [0.66, 0.52] : (this.stage3D?.findLockTarget() ?? [0.66, 0.52]);
      const [oa, ob] = this.gameplay.isActive() ? this.gameplay.mapDialInputs(0, 0) : [0, 0];
      this.setConceptParams((((ta - oa) % 1) + 1) % 1, (((tb - ob) % 1) + 1) % 1);
    };

    window.addEventListener('keydown', (e) => {
      if (this.disposed || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      if (e.code === 'Space' && this.isConceptActive() && (this.gameplay.getMode() === 'pulse_rhythm' || this.gameplay.getMode() === 'anomaly_bleed_rush') && !e.repeat) {
        e.preventDefault(); this.gameplay.triggerPulseCapture(); return;
      }
      if (e.key === 'Escape') {
        if (this.quadCompare.isOpen()) { this.quadCompare.close(); return; }
        if (this.board.isOpen()) { this.board.close(); return; }
        if (this.tourTimer !== null) this.stopTour();
      } else if (e.altKey && e.key >= '0' && e.key <= '4') {
        e.preventDefault(); this.stopTour(); this.setChoice(VALID_CHOICES[Number(e.key)] ?? '0');
      } else if (e.altKey && e.code === 'KeyV') {
        e.preventDefault(); this.stopTour();
        this.setChoice(VALID_CHOICES[(VALID_CHOICES.indexOf(this.choice) + 1) % VALID_CHOICES.length]);
      } else if (e.altKey && e.code === 'KeyQ') {
        e.preventDefault();
        if (this.quadCompare.isOpen()) this.quadCompare.close(); else this.openQuadCompare();
      }
    });
  }

  onInstrumentChanged(minigameId: string, warmth: number, telemetry: Partial<LayoutShellTelemetry>): void {
    this.activeId = minigameId;
    this.warmth01 = Math.max(0.1, Math.min(1, warmth / 100));
    const nextMode = this.pendingGameplayMode ?? 'free';
    this.pendingGameplayMode = null;
    this.gameplay.startMode(nextMode);
    const entry = findMinigameViewEntry(minigameId);
    if (this.choice === 'a' && entry.choices[1].recommendedShell) this.shell = entry.choices[1].recommendedShell;
    else if (this.choice === '0') this.shell = 'fullbleed';
    this.shellCtrl.updateTelemetry({ code: entry.code, title: entry.title, group: entry.group, warmth, ...telemetry });
    this.applyActiveMode(false);
  }

  applyInitialPackIfPresent(): boolean { return this.packCoord.applyInitialPackIfPresent(); }
  applyThemePack(id: VisualThemePackId): void { this.packCoord.selectPack(id, this.packCoord.isGuidedMode(), true); }
  openFeedbackDrawer(): void { this.packCoord.openFeedbackDrawer(); }
  setGameplayMode(mode: GameplayModeId): void { this.gameplay.startMode(mode); this.pushConceptParams(); }
  setFeelMutator(mode: LiveFeelMutatorId): void { this.feelMutator.setMode(mode); this.dom.feelSelect.value = this.feelMutator.getMode(); this.host.onSyncUrl(); }
  transformLiveState(base: MinigameStateVector): MinigameStateVector { return this.feelMutator.transformState(base); }
  triggerPulseCapture() { return this.gameplay.triggerPulseCapture(); }

  updateTelemetry(telemetry: Partial<LayoutShellTelemetry>): void {
    if (telemetry.warmth !== undefined) {
      this.warmth01 = Math.max(0.1, Math.min(1, telemetry.warmth / 100));
      this.pushConceptParams();
    }
    this.shellCtrl.updateTelemetry(telemetry);
  }

  setChoice(next: MinigameViewChoice): void {
    if (!VALID_CHOICES.includes(next)) return;
    this.choice = next;
    const entry = findMinigameViewEntry(this.activeId);
    if (next === '0') this.shell = 'fullbleed';
    else if (next === 'a' && this.shell === 'fullbleed') this.shell = entry.choices[1].recommendedShell ?? 'telemetry_arc';
    this.board.close();
    this.quadCompare.close();
    this.applyActiveMode(true);
  }

  setShell(next: MinigameLayoutShellId): void {
    if (!VALID_SHELLS.has(next)) return;
    this.shell = next;
    if (this.choice === 'b' || this.choice === 'c' || this.choice === 'd') {
      this.choice = next === 'fullbleed' ? '0' : 'a';
    }
    this.applyActiveMode(true);
  }

  setOpticalGrade(next: MinigameOpticalGradeId): void {
    if (!VALID_GRADES.has(next)) return;
    this.grade = next; this.dom.gradeSelect.value = next;
    this.conceptStageEl.dataset.opticalGrade = next;
    this.stage3D?.setOpticalGrade(next); this.host.onSyncUrl();
  }

  setOpticalAlchemy(gradeB: MinigameOpticalGradeId, blend01: number, label?: string): void {
    this.stage3D?.setOpticalAlchemy(gradeB, blend01);
    const active = blend01 > 0.001;
    if (!active) this.alchemyIdx = 0;
    this.dom.alchemyBtn.setAttribute('aria-pressed', String(active));
    this.dom.alchemyBtn.textContent = label ?? (active ? `⚗ × ${gradeB}` : '⚗ Alchemy: Off');
  }

  setBackdropMode(next: Minigame3DBackdropId): void {
    if (!MINIGAME_3D_BACKDROPS.some((b) => b.id === next)) return;
    this.backdropMode = next; this.dom.backdropSelect.value = next;
    this.stage3D?.setBackdrop(next);
  }

  setVectorsVisible(on: boolean): void {
    this.vectorsOn = on; this.dom.vectorsBtn.setAttribute('aria-pressed', String(on)); this.stage3D?.setVectorsVisible(on);
  }

  openQuadCompare(mode: 'directions' | 'lenses' = 'directions', quartetIdx?: number): void {
    this.stopTour(); this.board.close(); this.stage3D?.setActive(false); this.canvas2D?.setActive(false);
    this.quadCompare.show(this.activeId, this.warmth01, mode);
    if (typeof quartetIdx === 'number') this.quadCompare.setMode(mode, quartetIdx);
    this.host.onConceptActiveChange(true);
  }

  openProposalsBoard(tab: 'single' | 'all21' = 'all21'): void { this.stopTour(); this.quadCompare.close(); this.board.toggle(tab); }

  setWipeCompare(on: boolean, ratio = this.wipeRatio): void {
    this.wipeOn = on; this.dom.wipeBtn.setAttribute('aria-pressed', String(on));
    this.dom.wipeBar.hidden = !on; this.conceptStageEl.classList.toggle('is-wipe', on);
    this.setWipeRatio(ratio); this.host.onConceptActiveChange(this.isConceptActive());
  }

  setConceptParams(tune01: number, tuneB01?: number, orbitYaw?: number, orbitPitch?: number): void {
    this.tune01 = Math.max(0, Math.min(1, tune01));
    if (tuneB01 !== undefined) this.tuneB01 = Math.max(0, Math.min(1, tuneB01));
    this.dom.sliderA.value = String(Math.round(this.tune01 * 100)); this.dom.sliderB.value = String(Math.round(this.tuneB01 * 100));
    this.dom.outA.textContent = `${Math.round(this.tune01 * 100)}%`; this.dom.outB.textContent = `${Math.round(this.tuneB01 * 100)}%`;
    if (orbitYaw !== undefined || orbitPitch !== undefined) this.stage3D?.setOrbit(orbitYaw ?? 0, orbitPitch ?? 0, 1);
    this.pushConceptParams();
  }

  isConceptActive(): boolean { return this.quadCompare.isOpen() || ((this.choice === 'b' || this.choice === 'c' || this.choice === 'd') && !this.wipeOn); }

  appendUrlParams(url: URL): void {
    if (this.choice !== '0') url.searchParams.set('view', this.choice); else url.searchParams.delete('view');
    if (this.shell !== 'fullbleed') url.searchParams.set('shell', this.shell); else url.searchParams.delete('shell');
    if (this.grade !== 'zeiss') url.searchParams.set('grade', this.grade); else url.searchParams.delete('grade');
    if (this.feelMutator.getMode() !== 'canonical') url.searchParams.set('feel', this.feelMutator.getMode()); else url.searchParams.delete('feel');
    this.packCoord.appendUrlParams(url);
  }

  getViewInfo(): MinigameViewInfo {
    const entry = findMinigameViewEntry(this.activeId);
    const active = entry.choices.find((c) => c.key === this.choice) ?? entry.choices[0];
    return {
      choice: this.choice, shell: this.shell, grade: this.grade,
      choiceName: active.name, dimension: active.dimension, lock01: this.lock01,
      quadOpen: this.quadCompare.isOpen(), wipeOpen: this.wipeOn,
      challengeActive: this.gameplay.isActive(), gameplayMode: this.gameplay.getMode(),
      pickedChoice: this.picks[this.activeId]?.choice ?? null,
      totalPicked: Object.values(this.picks).filter((r) => Boolean(r.choice)).length,
    };
  }

  private applyActiveMode(triggerUrlSync: boolean): void {
    const d = this.dom;
    const entry = findMinigameViewEntry(this.activeId);
    const activeSpec = entry.choices.find((c) => c.key === this.choice) ?? entry.choices[0];
    const is3D = this.choice === 'b' || this.choice === 'c';
    const is2D = this.choice === 'd';
    const isConcept = is3D || is2D;

    entry.choices.forEach((spec) => {
      const btn = this.barEl.querySelector<HTMLButtonElement>(`[data-choice="${spec.key}"]`);
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(spec.key === this.choice));
      btn.title = `${spec.name} — ${spec.summary}`;
      btn.querySelector('.mgs-choice-name')!.textContent =
        spec.key === '0' ? 'Original' : spec.key === 'a' ? 'Layout' : spec.key === 'b' ? '3D Concept I' : spec.key === 'c' ? '3D Concept II' : '2D Lab';
      btn.querySelector('.mgs-choice-dim')!.textContent = spec.dimension;
    });

    d.shellSelect.value = this.shell;
    d.shellSelect.disabled = isConcept;
    d.feelSelect.hidden = isConcept;
    d.gradeSelect.value = this.grade;

    const picked = this.picks[this.activeId]?.choice === this.choice;
    const totalPicked = Object.values(this.picks).filter((r) => Boolean(r.choice)).length;
    d.pickBtn.setAttribute('aria-pressed', String(picked));
    d.pickBtn.textContent = picked ? `★ Picked (${totalPicked}/21)` : `☆ Pick (${totalPicked}/21)`;
    this.updateCopyBadge();
    const noteEl = this.host.root.querySelector<HTMLInputElement>('#mgs-note-input');
    if (noteEl && document.activeElement !== noteEl) {
      noteEl.value = this.picks[this.activeId]?.note ?? '';
    }

    const shellSpec = MINIGAME_LAYOUT_SHELLS.find((s) => s.id === this.shell);
    this.summaryEl.innerHTML = `
      <span><strong>${entry.code} · Choice ${activeSpec.badge} (${activeSpec.dimension}): ${activeSpec.name}</strong> — ${activeSpec.summary}</span>
      <span style="font-family:var(--font-mono);font-size:10.5px;color:#8cb8dc;white-space:nowrap">${isConcept ? 'Alt+0..4 · Alt+Q 4-Up' : `Shell: ${shellSpec?.label ?? this.shell}`}</span>
    `;

    this.shellCtrl.setShell(isConcept ? 'fullbleed' : this.shell);
    this.shellCtrl.setActive(!isConcept);
    this.conceptStageEl.hidden = !isConcept;
    this.conceptStageEl.dataset.opticalGrade = this.grade;
    d.canvasHost3D.hidden = !is3D;
    d.canvasHost2D.hidden = !is2D;

    if (is3D) {
      this.canvas2D?.setActive(false);
      if (!this.stage3D) {
        this.stage3D = new Minigame3DConceptStage(d.canvasHost3D, {
          onLockChange: (lk) => this.onLockFrame(lk),
          onDialDrag: (da, db) => this.setConceptParams(this.tune01 + da, this.tuneB01 + db),
        });
      }
      const labels = this.stage3D.loadConcept(this.activeId, this.choice as 'b' | 'c');
      d.labelA.textContent = labels.tuneLabel;
      d.labelB.textContent = labels.tuneBLabel;
      d.camBtn.hidden = false; d.orbitBtn.hidden = false; d.backdropSelect.hidden = false; d.alchemyBtn.hidden = false; d.vectorsBtn.hidden = false;
      d.hintEl.textContent = 'DRAG ORBIT · SHIFT+DRAG TUNE · SCROLL ZOOM';
      this.stage3D.setOpticalGrade(this.grade); this.stage3D.setBackdrop(this.backdropMode);
      this.stage3D.setAutoOrbit(this.autoOrbitOn); this.stage3D.setVectorsVisible(this.vectorsOn); this.pushConceptParams(); this.stage3D.setActive(true);
    } else if (is2D) {
      this.stage3D?.setActive(false);
      if (!this.canvas2D) this.canvas2D = new Minigame2DConceptCanvas(d.canvasHost2D, (lk) => this.onLockFrame(lk), (da, db) => this.setConceptParams(this.tune01 + da, this.tuneB01 + db));
      const labels = getConcept2DLabels(this.activeId);
      d.labelA.textContent = labels.tuneLabel; d.labelB.textContent = labels.tuneBLabel;
      d.camBtn.hidden = true; d.orbitBtn.hidden = true; d.backdropSelect.hidden = true; d.alchemyBtn.hidden = true; d.vectorsBtn.hidden = true;
      d.hintEl.textContent = 'DRAG PLATE TO TUNE · HOVER FOR 2.1× LOUPE';
      this.canvas2D.setInstrument(this.activeId); this.pushConceptParams(); this.canvas2D.setActive(true);
    } else {
      this.stage3D?.setActive(false);
      this.canvas2D?.setActive(false);
      this.gameplay.stop();
      if (this.wipeOn) this.setWipeCompare(false);
    }

    if (isConcept) {
      d.eyebrowEl.textContent = `${entry.code} · CHOICE ${activeSpec.badge} · ${activeSpec.dimension}`;
      d.titleEl.textContent = activeSpec.name;
      d.descEl.textContent = activeSpec.summary;
    }

    this.host.onConceptActiveChange(this.isConceptActive());
    if (triggerUrlSync) this.host.onSyncUrl();
    this.packCoord.refreshFeedbackSnapshot();
  }
  private setWipeRatio(r: number): void { this.wipeRatio = Math.max(0.12, Math.min(0.88, r)); this.conceptStageEl.style.setProperty('--mgs-wipe-x', `${(this.wipeRatio * 100).toFixed(2)}%`); }
  private pushConceptParams(): void { const [a, b] = this.gameplay.mapDialInputs(this.tune01, this.tuneB01); this.stage3D?.setParams(a, b, this.warmth01); this.canvas2D?.setParams(a, b, this.warmth01); }

  private onLockFrame(lock01: number): void {
    this.lock01 = lock01;
    const now = performance.now(), dt = this.lastTickMs ? Math.min(0.08, (now - this.lastTickMs) / 1000) : 0.016;
    this.lastTickMs = now;
    if (this.warmthSweepOn) { this.warmthSweepPhase += dt * 0.7; this.warmth01 = 0.18 + 0.72 * (0.5 + 0.5 * Math.cos(this.warmthSweepPhase)); this.pushConceptParams(); }
    this.gameplay.tick(lock01, dt);
    if (this.gameplay.getMode() === 'drift_pursuit' || this.gameplay.getMode() === 'anomaly_bleed_rush' || this.gameplay.getMode() === 'harmonic_cascade') this.pushConceptParams();
    const snap = this.gameplay.getSnapshot();
    this.stage3D?.setGameplaySnapshot(snap);
    this.canvas2D?.setGameplaySnapshot(snap);
    this.dom.lockVal.textContent = snap.completed ? `GRADE ${snap.grade}` : `${Math.round(lock01 * 100)}%`;
    this.dom.lockPill.classList.toggle('is-locked', lock01 >= 0.82 || snap.completed);
  }

  private renderGameplayUi(snap: GameplayLabSnapshot): void {
    this.dom.playModeSelect.value = snap.mode;
    this.dom.captureBtn.hidden = (snap.mode !== 'pulse_rhythm' && snap.mode !== 'anomaly_bleed_rush') || snap.completed;
    this.dom.captureBtn.setAttribute('aria-pressed', String(snap.pulseWindowOpen));
    this.dom.audioBtn.setAttribute('aria-pressed', String(snap.audioOn));
    this.dom.audioBtn.textContent = snap.audioOn ? '♪ Tone ON' : '♪ Tone';
    this.dom.lockLbl.textContent = snap.active ? snap.statusLine : 'RESONANCE';
  }

  private applyPackPreset(pack: VisualThemePack, forceLaunch: boolean): void {
    const mp = pack.minigamePack;
    this.stopTour(); this.board.close(); this.quadCompare.close();
    this.choice = mp.choice; this.shell = mp.shell; this.grade = mp.grade;
    this.backdropMode = mp.backdrop; this.pendingGameplayMode = mp.gameplayMode;
    this.dom.gradeSelect.value = mp.grade; this.dom.backdropSelect.value = mp.backdrop;
    if (forceLaunch || mp.sampleId !== this.activeId) { this.host.onLaunchInstrument(mp.sampleId); }
    else { this.gameplay.startMode(mp.gameplayMode); this.applyActiveMode(true); }
    this.setOpticalAlchemy(mp.alchemyB ?? 'zeiss', mp.alchemyBlend ?? 0);
  }

  private toggleTour(): void {
    if (this.tourTimer !== null) { this.stopTour(); return; }
    this.dom.tourBtn.setAttribute('aria-pressed', 'true'); this.dom.tourBtn.textContent = '■ Stop Tour';
    const step = () => {
      const stop = TOUR_STOPS[this.tourIdx++ % TOUR_STOPS.length];
      if (stop.grade) this.setOpticalGrade(stop.grade);
      this.choice = stop.choice; this.host.onLaunchInstrument(stop.id);
    };
    step(); this.tourTimer = window.setInterval(step, 5200);
  }

  private stopTour(): void {
    if (this.tourTimer !== null) { window.clearInterval(this.tourTimer); this.tourTimer = null; }
    this.dom.tourBtn.setAttribute('aria-pressed', 'false'); this.dom.tourBtn.textContent = '🎬 Tour';
  }

  private updateCopyBadge(): void {
    const copyBtn = this.barEl.querySelector<HTMLButtonElement>('#mgs-btn-copy-md');
    if (!copyBtn) return;
    const n = countUnloggedMinigames(this.picks);
    copyBtn.textContent = n > 0 ? `📋 Copy Picks (${n} new)` : '📋 Copy Picks';
  }

  private togglePick(): void {
    const existing = this.picks[this.activeId];
    if (existing?.choice === this.choice) {
      if (existing.note?.trim()) {
        this.picks[this.activeId] = { note: existing.note, logged: false };
      } else {
        delete this.picks[this.activeId];
      }
    } else {
      this.picks[this.activeId] = {
        choice: this.choice,
        shell: this.shell,
        grade: this.grade,
        backdrop: this.backdropMode,
        note: existing?.note ?? '',
        logged: false,
      };
    }
    saveMinigameViewPicks(this.picks); this.applyActiveMode(false);
  }

  private pickInstrumentChoice(id: string, c: MinigameViewChoice): void {
    const entry = findMinigameViewEntry(id);
    const existing = this.picks[id];
    this.picks[id] = {
      choice: c,
      shell: c === 'a' ? entry.choices[1].recommendedShell ?? 'telemetry_arc' : 'fullbleed',
      grade: id === this.activeId ? this.grade : existing?.grade,
      backdrop: id === this.activeId ? this.backdropMode : existing?.backdrop,
      note: existing?.note ?? '',
      logged: false,
    };
    saveMinigameViewPicks(this.picks); if (id === this.activeId) this.setChoice(c); else this.applyActiveMode(false);
  }

  private applyBoardPreset(preset: 'best' | 'a' | 'b' | 'c' | 'd' | 'clear'): void {
    this.picks = applyMinigameBoardPreset(preset, this.picks);
    saveMinigameViewPicks(this.picks); this.applyActiveMode(false);
  }

  dispose(): void {
    this.disposed = true; this.stopTour();
    this.gameplay.dispose(); this.feelMutator.dispose(); this.packCoord.dispose(); this.quadCompare.dispose(); this.board.dispose();
    this.stage3D?.dispose(); this.canvas2D?.dispose(); this.shellCtrl.dispose();
    this.barEl.remove(); this.summaryEl.remove(); this.conceptStageEl.remove();
  }
}
