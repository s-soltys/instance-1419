import {
  MINIGAME_LAYOUT_SHELLS,
  MINIGAME_OPTICAL_GRADES,
  MINIGAME_VIEW_CATALOG,
  type MinigameOpticalGradeId,
  type MinigameViewCatalogEntry,
  type MinigameViewChoice,
} from './minigameViewCatalog';
import { MINIGAME_3D_BACKDROPS } from './mg3dStageBackdrop';
import { GAMEPLAY_MODES } from './MinigameGameplayLab';
import { LIVE_FEEL_MUTATORS } from './MinigameFeelMutator';
import { renderPackSelectOptionsHtml } from './minigameStudioPackBar';

export const VALID_CHOICES: readonly MinigameViewChoice[] = ['0', 'a', 'b', 'c', 'd'];

export const TOUR_STOPS: ReadonlyArray<{ id: string; choice: MinigameViewChoice; grade?: MinigameOpticalGradeId }> = [
  { id: 'wave_shaper', choice: 'b', grade: 'zeiss' },
  { id: 'light_dispersion', choice: 'b', grade: 'prism_chromatic' },
  { id: 'spectral_prism', choice: 'b', grade: 'oneiric_dream' },
  { id: 'michelson_fringe', choice: 'c', grade: 'zeiss' },
  { id: 'lens_focus', choice: 'a' },
  { id: 'gravity_slingshot', choice: 'b', grade: 'infrared' },
  { id: 'binary_mass_scale', choice: 'b', grade: 'zeiss' },
  { id: 'pulsar_echo', choice: 'b', grade: 'cyanotype' },
  { id: 'constellation_recall', choice: 'c', grade: 'zeiss' },
  { id: 'radio_triangulation', choice: 'b', grade: 'zeiss' },
  { id: 'coronagraph_mask', choice: 'b', grade: 'infrared' },
  { id: 'exposure_stacker', choice: 'c', grade: 'zeiss' },
  { id: 'cepheid_ladder', choice: 'b', grade: 'oneiric_dream' },
  { id: 'supernova_echoes', choice: 'b', grade: 'infrared' },
  { id: 'horizon_seam_stitcher', choice: 'b', grade: 'cyanotype' },
  { id: 'multiband_loupe', choice: 'c', grade: 'prism_chromatic' },
  { id: 'parallax_depth', choice: 'c', grade: 'zeiss' },
];

export function renderViewBarHtml(): string {
  return `
    <span class="mgs-view-group-label">VIEW (5)</span>
    <div class="mgs-choice-pills" role="group" aria-label="View choice 0 to D">
      ${VALID_CHOICES.map(
        (k) => `
        <button type="button" class="mgs-choice-btn" data-choice="${k}" aria-pressed="false">
          <span class="mgs-choice-badge">${k.toUpperCase()}</span>
          <span class="mgs-choice-name"></span>
          <span class="mgs-choice-dim"></span>
        </button>`
      ).join('')}
    </div>
    <select class="mgs-shell-select" id="mgs-shell-select" aria-label="Live playable layout shell">
      ${MINIGAME_LAYOUT_SHELLS.map((s) => `<option value="${s.id}">${s.badge} · ${s.label}</option>`).join('')}
    </select>
    <select class="mgs-shell-select" id="mgs-feel-select" aria-label="Live gameplay feel mutator">
      ${LIVE_FEEL_MUTATORS.map((f) => `<option value="${f.id}">${f.badge} · ${f.label}</option>`).join('')}
    </select>
    <select class="mgs-shell-select" id="mgs-pack-select" aria-label="Curated Game Variant Pack">
      ${renderPackSelectOptionsHtml()}
    </select>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-quad" title="Live 60 FPS 4-Up Matrix comparing B (3D), C (3D), D (2D) and A (Layout)">⊞ 4-Up Live</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-all5" title="Full 21-Minigame (105-Proposal) Direction Board &amp; Style Packs">⊞ 21 Board</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-tour" aria-pressed="false" title="Auto-showcase flagship 3D &amp; 2D views across instruments">🎬 Tour</button>
    <button type="button" class="mgs-pick-btn" id="mgs-btn-pick" aria-pressed="false">☆ Pick</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-feedback" title="Log Freeform Feedback &amp; Export Full Director Review (Shift+F)">📝 Feedback</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-copy-md" title="Copy your 21-instrument picks to clipboard to paste into chat">📋 Copy Picks</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-export-md" title="Download 21x5 direction sheet as Markdown">↓ Picks .md</button>
    <a class="mgs-studio-crosslink" href="?tune=1&area=opening">8 World Areas ↗</a>
  `;
}

export function renderConceptStageHtml(): string {
  return `
    <div class="mgs-concept-canvas-host" data-host-3d></div>
    <div class="mgs-concept-canvas-host" data-host-2d hidden></div>
    <div class="mgs-concept-wipe-bar" data-c-wipe-bar hidden>
      <span class="mgs-wipe-tag is-left">LIVE 2D INSTRUMENT</span>
      <span class="mgs-wipe-handle" aria-hidden="true">‹ ›</span>
      <span class="mgs-wipe-tag is-right">CONCEPT VIEW</span>
    </div>
    <div class="mgs-concept-hud-top">
      <div class="mgs-concept-title-card">
        <div class="mgs-concept-eyebrow" data-c-eyebrow></div>
        <div class="mgs-concept-title" data-c-title></div>
        <div class="mgs-concept-desc" data-c-desc></div>
      </div>
      <div class="mgs-concept-lock-pill" data-c-lock-pill>
        <span data-c-lock-lbl>RESONANCE</span>
        <strong data-c-lock-val>0%</strong>
      </div>
    </div>
    <div class="mgs-concept-controls">
      <label class="mgs-concept-slider">
        <span data-c-lbl-a>Primary Tune</span>
        <input type="range" min="0" max="100" value="42" data-c-sl-a />
        <output data-c-out-a>42%</output>
      </label>
      <label class="mgs-concept-slider">
        <span data-c-lbl-b>Secondary Tune</span>
        <input type="range" min="0" max="100" value="54" data-c-sl-b />
        <output data-c-out-b>54%</output>
      </label>
      <select class="mgs-shell-select" data-c-grade aria-label="Optical visual treatment">
        ${MINIGAME_OPTICAL_GRADES.map((g) => `<option value="${g.id}">${g.label}</option>`).join('')}
      </select>
      <button type="button" class="mgs-choice-btn" data-c-alchemy aria-pressed="false" title="Cycle 6 live Dual-Shader GPU Optical Alchemy blends">⚗ Alchemy: Off</button>
      <select class="mgs-shell-select" data-c-backdrop aria-label="3D Observatory backdrop">
        ${MINIGAME_3D_BACKDROPS.map((b) => `<option value="${b.id}">${b.label}</option>`).join('')}
      </select>
      <button type="button" class="mgs-choice-btn" data-c-cam title="Cycle 3D camera angle (Hero / Top / Macro / Side)">◎ Hero</button>
      <button type="button" class="mgs-choice-btn" data-c-orbit aria-pressed="false" title="Toggle smooth 360° turntable auto-orbit">⟳ Orbit</button>
      <button type="button" class="mgs-choice-btn" data-c-vectors aria-pressed="false" title="Toggle live astrophysics formula, RA/Dec calipers &amp; resonance trace HUD">📐 Vectors</button>
      <button type="button" class="mgs-choice-btn" data-c-warmth-sweep aria-pressed="false" title="Animate Warmth H% smoothly from 90% (Harvest Gold) to 18% (Cryo Cyan)">🌡️ H% Sweep</button>
      <button type="button" class="mgs-choice-btn" data-c-wipe aria-pressed="false" title="Drag golden split divider comparing Live 2D Game vs Concept View">◧ Wipe</button>
      <select class="mgs-shell-select" data-c-play-mode aria-label="Playable gameplay loop">
        ${GAMEPLAY_MODES.map((m) => `<option value="${m.id}">${m.label}</option>`).join('')}
      </select>
      <button type="button" class="mgs-pick-btn" data-c-capture hidden title="Capture inward pulse inside golden ring (Space)">🎯 Pulse [Space]</button>
      <button type="button" class="mgs-choice-btn" data-c-audio aria-pressed="false" title="Toggle harmonic Web Audio resonance feedback">♪ Tone</button>
      <button type="button" class="mgs-pick-btn" data-c-snap>◎ Snap Lock</button>
      <span class="mgs-concept-hint" data-c-hint>DRAG ORBIT · SHIFT+DRAG TUNE · SCROLL ZOOM</span>
    </div>
  `;
}

export function queryViewsDom(barEl: HTMLElement, conceptEl: HTMLElement) {
  return {
    canvasHost3D: conceptEl.querySelector<HTMLElement>('[data-host-3d]')!,
    canvasHost2D: conceptEl.querySelector<HTMLElement>('[data-host-2d]')!,
    shellSelect: barEl.querySelector<HTMLSelectElement>('#mgs-shell-select')!,
    feelSelect: barEl.querySelector<HTMLSelectElement>('#mgs-feel-select')!,
    packSelect: barEl.querySelector<HTMLSelectElement>('#mgs-pack-select')!,
    feedbackBtn: barEl.querySelector<HTMLButtonElement>('#mgs-btn-feedback')!,
    gradeSelect: conceptEl.querySelector<HTMLSelectElement>('[data-c-grade]')!,
    alchemyBtn: conceptEl.querySelector<HTMLButtonElement>('[data-c-alchemy]')!,
    backdropSelect: conceptEl.querySelector<HTMLSelectElement>('[data-c-backdrop]')!,
    pickBtn: barEl.querySelector<HTMLButtonElement>('#mgs-btn-pick')!,
    tourBtn: barEl.querySelector<HTMLButtonElement>('#mgs-btn-tour')!,
    camBtn: conceptEl.querySelector<HTMLButtonElement>('[data-c-cam]')!,
    orbitBtn: conceptEl.querySelector<HTMLButtonElement>('[data-c-orbit]')!,
    vectorsBtn: conceptEl.querySelector<HTMLButtonElement>('[data-c-vectors]')!,
    warmthSweepBtn: conceptEl.querySelector<HTMLButtonElement>('[data-c-warmth-sweep]')!,
    wipeBtn: conceptEl.querySelector<HTMLButtonElement>('[data-c-wipe]')!,
    wipeBar: conceptEl.querySelector<HTMLElement>('[data-c-wipe-bar]')!,
    playModeSelect: conceptEl.querySelector<HTMLSelectElement>('[data-c-play-mode]')!,
    captureBtn: conceptEl.querySelector<HTMLButtonElement>('[data-c-capture]')!,
    audioBtn: conceptEl.querySelector<HTMLButtonElement>('[data-c-audio]')!,
    sliderA: conceptEl.querySelector<HTMLInputElement>('[data-c-sl-a]')!,
    sliderB: conceptEl.querySelector<HTMLInputElement>('[data-c-sl-b]')!,
    labelA: conceptEl.querySelector<HTMLElement>('[data-c-lbl-a]')!,
    labelB: conceptEl.querySelector<HTMLElement>('[data-c-lbl-b]')!,
    outA: conceptEl.querySelector<HTMLOutputElement>('[data-c-out-a]')!,
    outB: conceptEl.querySelector<HTMLOutputElement>('[data-c-out-b]')!,
    lockPill: conceptEl.querySelector<HTMLElement>('[data-c-lock-pill]')!,
    lockLbl: conceptEl.querySelector<HTMLElement>('[data-c-lock-lbl]')!,
    lockVal: conceptEl.querySelector<HTMLElement>('[data-c-lock-val]')!,
    eyebrowEl: conceptEl.querySelector<HTMLElement>('[data-c-eyebrow]')!,
    titleEl: conceptEl.querySelector<HTMLElement>('[data-c-title]')!,
    descEl: conceptEl.querySelector<HTMLElement>('[data-c-desc]')!,
    hintEl: conceptEl.querySelector<HTMLElement>('[data-c-hint]')!,
  };
}

export type ViewsDom = ReturnType<typeof queryViewsDom>;

export function renderAll5ModalHtml(
  entry: MinigameViewCatalogEntry,
  activeChoice: MinigameViewChoice,
  picked: MinigameViewChoice | undefined,
  totalPicked: number
): string {
  return `
    <div class="mgs-all5-sheet">
      <header class="mgs-all5-head">
        <div>
          <small>${entry.code} · ${entry.title.toUpperCase()} · ${MINIGAME_VIEW_CATALOG.length * 5} TOTAL PROPOSALS</small>
          <h2>Compare All 5 View &amp; Layout Proposals (${totalPicked} / 21 Picked)</h2>
        </div>
        <button type="button" class="mgs-choice-btn" data-all5-close>Close (Esc)</button>
      </header>
      <div class="mgs-all5-grid">
        ${entry.choices
          .map(
            (c) => `
          <article class="mgs-all5-card ${c.key === activeChoice ? 'is-active' : ''} ${picked === c.key ? 'is-picked' : ''}">
            <div class="mgs-all5-card-top">
              <span class="mgs-choice-badge">${c.badge}</span>
              <span class="mgs-choice-dim">${c.dimension}</span>
            </div>
            <h3>${c.name}</h3>
            <p>${c.summary}</p>
            <div class="mgs-all5-actions">
              <button type="button" class="mgs-choice-btn" data-all5-open="${c.key}">Preview</button>
              <button type="button" class="mgs-pick-btn" data-all5-pick="${c.key}" aria-pressed="${picked === c.key}">${picked === c.key ? '★ Picked' : '☆ Pick'}</button>
            </div>
          </article>`
          )
          .join('')}
      </div>
    </div>
  `;
}
