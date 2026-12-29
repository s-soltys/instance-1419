import './minigameLayouts.css';
import {
  MINIGAME_LAYOUT_SHELLS,
  MINIGAME_OPTICAL_GRADES,
  exportMinigameViewsMarkdown,
  findMinigameViewEntry,
  loadMinigameViewPicks,
  saveMinigameViewPicks,
  type MinigameLayoutShellId,
  type MinigameOpticalGradeId,
  type MinigameViewChoice,
  type MinigameViewPickStore,
} from './minigameViewCatalog';
import { MinigameLayoutShell, type LayoutShellTelemetry } from './MinigameLayoutShell';
import { Minigame3DConceptStage } from './Minigame3DConceptStage';
import { Minigame2DConceptCanvas, getConcept2DLabels } from './Minigame2DConceptCanvas';
import { MinigameQuadCompare } from './MinigameQuadCompare';
import { MinigameConceptChallenge, type ChallengeStateSnapshot } from './MinigameConceptChallenge';
import {
  TOUR_STOPS,
  VALID_CHOICES,
  renderAll5ModalHtml,
  renderConceptStageHtml,
  renderViewBarHtml,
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
  challengeActive: boolean;
  pickedChoice: MinigameViewChoice | null;
  totalPicked: number;
}

export interface MinigameViewsHost {
  root: HTMLElement;
  stageFrame: HTMLElement;
  onSyncUrl: () => void;
  onConceptActiveChange: (conceptActive: boolean) => void;
  onLaunchInstrument: (id: string) => void;
}

/**
 * Coordinates the 5-Choice Views & Layouts Lab (Choices 0, A, B, C, D), 7 Live Layout Shells,
 * 5 Optical Visual Grades, Live 4-Up Matrix, 3-Pass Playable Challenge, and 21-Game Showcase Tour.
 */
export class MinigameViewsController {
  private readonly shellCtrl: MinigameLayoutShell;
  private readonly quadCompare: MinigameQuadCompare;
  private readonly challenge: MinigameConceptChallenge;
  private readonly conceptStageEl: HTMLElement;
  private readonly canvasHost3D: HTMLElement;
  private readonly canvasHost2D: HTMLElement;
  private readonly barEl: HTMLElement;
  private readonly summaryEl: HTMLElement;
  private readonly galleryEl: HTMLElement;
  private readonly shellSelect: HTMLSelectElement;
  private readonly gradeSelect: HTMLSelectElement;
  private readonly pickBtn: HTMLButtonElement;
  private readonly tourBtn: HTMLButtonElement;
  private readonly playBtn: HTMLButtonElement;
  private readonly audioBtn: HTMLButtonElement;
  private readonly sliderA: HTMLInputElement;
  private readonly sliderB: HTMLInputElement;
  private readonly labelA: HTMLElement;
  private readonly labelB: HTMLElement;
  private readonly outA: HTMLOutputElement;
  private readonly outB: HTMLOutputElement;
  private readonly lockPill: HTMLElement;
  private readonly lockLbl: HTMLElement;
  private readonly lockVal: HTMLElement;
  private readonly eyebrowEl: HTMLElement;
  private readonly titleEl: HTMLElement;
  private readonly descEl: HTMLElement;
  private readonly hintEl: HTMLElement;

  private stage3D: Minigame3DConceptStage | null = null;
  private canvas2D: Minigame2DConceptCanvas | null = null;

  private activeId = 'constellation_recall';
  private choice: MinigameViewChoice = '0';
  private shell: MinigameLayoutShellId = 'fullbleed';
  private grade: MinigameOpticalGradeId = 'zeiss';
  private tune01 = 0.42;
  private tuneB01 = 0.54;
  private warmth01 = 0.85;
  private lock01 = 0;
  private lastTickMs = 0;
  private tourTimer: number | null = null;
  private tourIdx = 0;
  private picks: MinigameViewPickStore = loadMinigameViewPicks();
  private disposed = false;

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
      onPickChoice: (c) => this.pickChoiceDirect(c),
      onClose: () => this.host.onConceptActiveChange(this.isConceptActive()),
    });
    this.challenge = new MinigameConceptChallenge((snap) => this.renderChallengeUi(snap));

    this.barEl = document.createElement('section');
    this.barEl.className = 'mgs-view-bar';
    this.barEl.setAttribute('aria-label', 'Minigame view and layout proposals');
    this.barEl.innerHTML = renderViewBarHtml();

    this.summaryEl = document.createElement('div');
    this.summaryEl.className = 'mgs-view-summary-strip';
    toolbarEl.insertAdjacentElement('afterend', this.barEl);
    this.barEl.insertAdjacentElement('afterend', this.summaryEl);

    this.conceptStageEl = document.createElement('section');
    this.conceptStageEl.className = 'mgs-concept-stage';
    this.conceptStageEl.dataset.opticalGrade = this.grade;
    this.conceptStageEl.hidden = true;
    this.conceptStageEl.innerHTML = renderConceptStageHtml();
    host.stageFrame.appendChild(this.conceptStageEl);

    this.galleryEl = document.createElement('aside');
    this.galleryEl.className = 'mgs-all5-modal';
    this.galleryEl.hidden = true;
    mainEl.appendChild(this.galleryEl);

    this.canvasHost3D = this.conceptStageEl.querySelector('[data-host-3d]')!;
    this.canvasHost2D = this.conceptStageEl.querySelector('[data-host-2d]')!;
    this.shellSelect = this.barEl.querySelector('#mgs-shell-select')!;
    this.gradeSelect = this.conceptStageEl.querySelector('[data-c-grade]')!;
    this.pickBtn = this.barEl.querySelector('#mgs-btn-pick')!;
    this.tourBtn = this.barEl.querySelector('#mgs-btn-tour')!;
    this.playBtn = this.conceptStageEl.querySelector('[data-c-play]')!;
    this.audioBtn = this.conceptStageEl.querySelector('[data-c-audio]')!;
    this.sliderA = this.conceptStageEl.querySelector('[data-c-sl-a]')!;
    this.sliderB = this.conceptStageEl.querySelector('[data-c-sl-b]')!;
    this.labelA = this.conceptStageEl.querySelector('[data-c-lbl-a]')!;
    this.labelB = this.conceptStageEl.querySelector('[data-c-lbl-b]')!;
    this.outA = this.conceptStageEl.querySelector('[data-c-out-a]')!;
    this.outB = this.conceptStageEl.querySelector('[data-c-out-b]')!;
    this.lockPill = this.conceptStageEl.querySelector('[data-c-lock-pill]')!;
    this.lockLbl = this.conceptStageEl.querySelector('[data-c-lock-lbl]')!;
    this.lockVal = this.conceptStageEl.querySelector('[data-c-lock-val]')!;
    this.eyebrowEl = this.conceptStageEl.querySelector('[data-c-eyebrow]')!;
    this.titleEl = this.conceptStageEl.querySelector('[data-c-title]')!;
    this.descEl = this.conceptStageEl.querySelector('[data-c-desc]')!;
    this.hintEl = this.conceptStageEl.querySelector('[data-c-hint]')!;

    this.bindEvents();
  }

  private bindEvents(): void {
    this.barEl.querySelectorAll<HTMLButtonElement>('[data-choice]').forEach((btn) => {
      btn.onclick = () => { this.stopTour(); this.setChoice(btn.dataset.choice as MinigameViewChoice); };
    });
    this.shellSelect.onchange = () => { this.stopTour(); this.setShell(this.shellSelect.value as MinigameLayoutShellId); this.shellSelect.blur(); };
    this.gradeSelect.onchange = () => { this.setOpticalGrade(this.gradeSelect.value as MinigameOpticalGradeId); this.gradeSelect.blur(); };
    this.pickBtn.onclick = () => this.togglePick();
    this.barEl.querySelector<HTMLButtonElement>('#mgs-btn-quad')!.onclick = () => this.openQuadCompare();
    this.barEl.querySelector<HTMLButtonElement>('#mgs-btn-all5')!.onclick = () => this.toggleAll5Modal();
    this.tourBtn.onclick = () => this.toggleTour();
    this.barEl.querySelector<HTMLButtonElement>('#mgs-btn-export-md')!.onclick = () => this.downloadMarkdown();

    this.sliderA.oninput = () => {
      this.tune01 = Number(this.sliderA.value) / 100;
      this.outA.textContent = `${Math.round(this.tune01 * 100)}%`;
      this.pushConceptParams();
    };
    this.sliderB.oninput = () => {
      this.tuneB01 = Number(this.sliderB.value) / 100;
      this.outB.textContent = `${Math.round(this.tuneB01 * 100)}%`;
      this.pushConceptParams();
    };
    this.playBtn.onclick = () => {
      if (this.challenge.isActive()) this.challenge.stop();
      else this.challenge.start();
      this.pushConceptParams();
    };
    this.audioBtn.onclick = () => this.challenge.toggleAudio();
    this.conceptStageEl.querySelector<HTMLButtonElement>('[data-c-snap]')!.onclick = () => {
      const [ta, tb] = this.choice === 'd' ? [0.66, 0.52] : (this.stage3D?.findLockTarget() ?? [0.66, 0.52]);
      const snapA = this.challenge.isActive() ? (((ta - (this.challenge.mapDialInputs(0, 0)[0])) % 1) + 1) % 1 : ta;
      const snapB = this.challenge.isActive() ? (((tb - (this.challenge.mapDialInputs(0, 0)[1])) % 1) + 1) % 1 : tb;
      this.setConceptParams(snapA, snapB);
    };

    window.addEventListener('keydown', (e) => {
      if (this.disposed || e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === 'Escape') {
        if (this.quadCompare.isOpen()) { this.quadCompare.close(); return; }
        if (!this.galleryEl.hidden) { this.galleryEl.hidden = true; return; }
        if (this.tourTimer !== null) this.stopTour();
      } else if (e.altKey && e.key >= '0' && e.key <= '4') {
        e.preventDefault();
        this.stopTour();
        this.setChoice(VALID_CHOICES[Number(e.key)] ?? '0');
      } else if (e.altKey && e.code === 'KeyV') {
        e.preventDefault();
        this.stopTour();
        this.setChoice(VALID_CHOICES[(VALID_CHOICES.indexOf(this.choice) + 1) % VALID_CHOICES.length]);
      } else if (e.altKey && e.code === 'KeyQ') {
        e.preventDefault();
        if (this.quadCompare.isOpen()) this.quadCompare.close();
        else this.openQuadCompare();
      }
    });
  }

  onInstrumentChanged(minigameId: string, warmth: number, telemetry: Partial<LayoutShellTelemetry>): void {
    this.activeId = minigameId;
    this.warmth01 = Math.max(0.1, Math.min(1, warmth / 100));
    this.challenge.stop();
    const entry = findMinigameViewEntry(minigameId);
    if (this.choice === 'a' && entry.choices[1].recommendedShell) this.shell = entry.choices[1].recommendedShell;
    else if (this.choice === '0') this.shell = 'fullbleed';
    this.shellCtrl.updateTelemetry({ code: entry.code, title: entry.title, warmth, ...telemetry });
    this.applyActiveMode(false);
  }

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
    else if (next === 'a') this.shell = entry.choices[1].recommendedShell ?? 'split_console';
    this.galleryEl.hidden = true;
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
    this.grade = next;
    this.gradeSelect.value = next;
    this.conceptStageEl.dataset.opticalGrade = next;
    this.stage3D?.setOpticalGrade(next);
    this.host.onSyncUrl();
  }

  openQuadCompare(): void {
    this.stopTour();
    this.galleryEl.hidden = true;
    this.stage3D?.setActive(false);
    this.canvas2D?.setActive(false);
    this.quadCompare.show(this.activeId, this.warmth01);
    this.host.onConceptActiveChange(true);
  }

  setConceptParams(tune01: number, tuneB01?: number, orbitYaw?: number, orbitPitch?: number): void {
    this.tune01 = Math.max(0, Math.min(1, tune01));
    if (tuneB01 !== undefined) this.tuneB01 = Math.max(0, Math.min(1, tuneB01));
    this.sliderA.value = String(Math.round(this.tune01 * 100));
    this.sliderB.value = String(Math.round(this.tuneB01 * 100));
    this.outA.textContent = `${Math.round(this.tune01 * 100)}%`;
    this.outB.textContent = `${Math.round(this.tuneB01 * 100)}%`;
    if (orbitYaw !== undefined || orbitPitch !== undefined) this.stage3D?.setOrbit(orbitYaw ?? 0, orbitPitch ?? 0, 1);
    this.pushConceptParams();
  }

  isConceptActive(): boolean {
    return this.choice === 'b' || this.choice === 'c' || this.choice === 'd' || this.quadCompare.isOpen();
  }

  appendUrlParams(url: URL): void {
    if (this.choice !== '0') url.searchParams.set('view', this.choice); else url.searchParams.delete('view');
    if (this.shell !== 'fullbleed') url.searchParams.set('shell', this.shell); else url.searchParams.delete('shell');
    if (this.grade !== 'zeiss') url.searchParams.set('grade', this.grade); else url.searchParams.delete('grade');
  }

  getViewInfo(): MinigameViewInfo {
    const entry = findMinigameViewEntry(this.activeId);
    const active = entry.choices.find((c) => c.key === this.choice) ?? entry.choices[0];
    return {
      choice: this.choice,
      shell: this.shell,
      grade: this.grade,
      choiceName: active.name,
      dimension: active.dimension,
      lock01: this.lock01,
      quadOpen: this.quadCompare.isOpen(),
      challengeActive: this.challenge.isActive(),
      pickedChoice: this.picks[this.activeId]?.choice ?? null,
      totalPicked: Object.values(this.picks).filter((r) => Boolean(r.choice)).length,
    };
  }

  private applyActiveMode(triggerUrlSync: boolean): void {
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

    this.shellSelect.value = this.shell;
    this.shellSelect.disabled = isConcept;
    this.gradeSelect.value = this.grade;

    const picked = this.picks[this.activeId]?.choice === this.choice;
    const totalPicked = Object.values(this.picks).filter((r) => Boolean(r.choice)).length;
    this.pickBtn.setAttribute('aria-pressed', String(picked));
    this.pickBtn.textContent = picked ? `★ Picked (${totalPicked}/21)` : `☆ Pick (${totalPicked}/21)`;

    const shellSpec = MINIGAME_LAYOUT_SHELLS.find((s) => s.id === this.shell);
    this.summaryEl.innerHTML = `
      <span><strong>${entry.code} · Choice ${activeSpec.badge} (${activeSpec.dimension}): ${activeSpec.name}</strong> — ${activeSpec.summary}</span>
      <span style="font-family:var(--font-mono);font-size:10.5px;color:#8cb8dc;white-space:nowrap">${isConcept ? 'Alt+0..4 · Alt+Q 4-Up' : `Shell: ${shellSpec?.label ?? this.shell}`}</span>
    `;

    this.shellCtrl.setShell(isConcept ? 'fullbleed' : this.shell);
    this.shellCtrl.setActive(!isConcept);
    this.conceptStageEl.hidden = !isConcept;
    this.conceptStageEl.dataset.opticalGrade = this.grade;
    this.canvasHost3D.hidden = !is3D;
    this.canvasHost2D.hidden = !is2D;

    if (is3D) {
      this.canvas2D?.setActive(false);
      if (!this.stage3D) this.stage3D = new Minigame3DConceptStage(this.canvasHost3D, (lk) => this.onLockFrame(lk));
      const labels = this.stage3D.loadConcept(this.activeId, this.choice as 'b' | 'c');
      this.labelA.textContent = labels.tuneLabel;
      this.labelB.textContent = labels.tuneBLabel;
      this.hintEl.textContent = 'DRAG TO ORBIT · SCROLL TO ZOOM';
      this.stage3D.setOpticalGrade(this.grade);
      this.pushConceptParams();
      this.stage3D.setActive(true);
    } else if (is2D) {
      this.stage3D?.setActive(false);
      if (!this.canvas2D) this.canvas2D = new Minigame2DConceptCanvas(this.canvasHost2D, (lk) => this.onLockFrame(lk));
      const labels = getConcept2DLabels(this.activeId);
      this.labelA.textContent = labels.tuneLabel;
      this.labelB.textContent = labels.tuneBLabel;
      this.hintEl.textContent = 'MOVE POINTER · ADJUST PLATE CONTROLS';
      this.canvas2D.setInstrument(this.activeId);
      this.pushConceptParams();
      this.canvas2D.setActive(true);
    } else {
      this.stage3D?.setActive(false);
      this.canvas2D?.setActive(false);
      this.challenge.stop();
    }

    if (isConcept) {
      this.eyebrowEl.textContent = `${entry.code} · CHOICE ${activeSpec.badge} · ${activeSpec.dimension}`;
      this.titleEl.textContent = activeSpec.name;
      this.descEl.textContent = activeSpec.summary;
    }

    this.host.onConceptActiveChange(isConcept);
    if (triggerUrlSync) this.host.onSyncUrl();
  }

  private pushConceptParams(): void {
    const [a, b] = this.challenge.mapDialInputs(this.tune01, this.tuneB01);
    this.stage3D?.setParams(a, b, this.warmth01);
    this.canvas2D?.setParams(a, b, this.warmth01);
  }

  private onLockFrame(lock01: number): void {
    this.lock01 = lock01;
    const now = performance.now();
    const dt = this.lastTickMs ? Math.min(0.08, (now - this.lastTickMs) / 1000) : 0.016;
    this.lastTickMs = now;
    this.challenge.tick(lock01, dt);
    const snap = this.challenge.getSnapshot();
    this.lockVal.textContent = snap.completed ? 'CALIBRATED' : `${Math.round(lock01 * 100)}%`;
    this.lockPill.classList.toggle('is-locked', lock01 >= 0.82 || snap.completed);
  }

  private renderChallengeUi(snap: ChallengeStateSnapshot): void {
    this.playBtn.setAttribute('aria-pressed', String(snap.active));
    this.playBtn.textContent = snap.active ? (snap.completed ? '✓ Done · Replay' : `■ Pass ${snap.passIndex}/${snap.passCount}`) : '▶ Play 3-Pass';
    this.audioBtn.setAttribute('aria-pressed', String(snap.audioOn));
    this.audioBtn.textContent = snap.audioOn ? '♪ Tone ON' : '♪ Tone';
    this.lockLbl.textContent = snap.active
      ? snap.completed ? '3-PASS COMPLETE' : `PASS ${snap.passIndex}/${snap.passCount} · HOLD ${Math.round(snap.holdProgress * 100)}%`
      : 'RESONANCE';
  }

  private toggleTour(): void {
    if (this.tourTimer !== null) { this.stopTour(); return; }
    this.tourBtn.setAttribute('aria-pressed', 'true');
    this.tourBtn.textContent = '■ Stop Tour';
    const step = () => {
      const stop = TOUR_STOPS[this.tourIdx % TOUR_STOPS.length];
      this.tourIdx += 1;
      if (stop.grade) this.setOpticalGrade(stop.grade);
      this.choice = stop.choice;
      this.host.onLaunchInstrument(stop.id);
    };
    step();
    this.tourTimer = window.setInterval(step, 5200);
  }

  private stopTour(): void {
    if (this.tourTimer !== null) { window.clearInterval(this.tourTimer); this.tourTimer = null; }
    this.tourBtn.setAttribute('aria-pressed', 'false');
    this.tourBtn.textContent = '🎬 Tour';
  }

  private togglePick(): void {
    if (this.picks[this.activeId]?.choice === this.choice) delete this.picks[this.activeId];
    else this.picks[this.activeId] = { choice: this.choice, shell: this.shell };
    saveMinigameViewPicks(this.picks);
    this.applyActiveMode(false);
  }

  private pickChoiceDirect(c: MinigameViewChoice): void {
    const entry = findMinigameViewEntry(this.activeId);
    this.picks[this.activeId] = { choice: c, shell: c === 'a' ? entry.choices[1].recommendedShell ?? 'split_console' : 'fullbleed' };
    saveMinigameViewPicks(this.picks);
    this.setChoice(c);
  }

  private toggleAll5Modal(): void {
    if (!this.galleryEl.hidden) { this.galleryEl.hidden = true; return; }
    const entry = findMinigameViewEntry(this.activeId);
    const totalPicked = Object.values(this.picks).filter((r) => Boolean(r.choice)).length;
    this.galleryEl.innerHTML = renderAll5ModalHtml(entry, this.choice, this.picks[this.activeId]?.choice, totalPicked);
    this.galleryEl.hidden = false;
    this.galleryEl.querySelector<HTMLButtonElement>('[data-all5-close]')!.onclick = () => { this.galleryEl.hidden = true; };
    this.galleryEl.querySelectorAll<HTMLButtonElement>('[data-all5-open]').forEach((b) => {
      b.onclick = () => this.setChoice(b.dataset.all5Open as MinigameViewChoice);
    });
    this.galleryEl.querySelectorAll<HTMLButtonElement>('[data-all5-pick]').forEach((b) => {
      b.onclick = () => { this.galleryEl.hidden = true; this.pickChoiceDirect(b.dataset.all5Pick as MinigameViewChoice); };
    });
  }

  private downloadMarkdown(): void {
    const blob = new Blob([exportMinigameViewsMarkdown(this.picks)], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'instance-1419-minigame-views-picks.md'; a.click();
    URL.revokeObjectURL(url);
  }

  dispose(): void {
    this.disposed = true;
    this.stopTour();
    this.challenge.dispose();
    this.quadCompare.dispose();
    this.stage3D?.dispose();
    this.canvas2D?.dispose();
    this.shellCtrl.dispose();
    this.barEl.remove();
    this.summaryEl.remove();
    this.conceptStageEl.remove();
    this.galleryEl.remove();
  }
}
