import '../shared/directorFeedback.css';
import './liveGameTuner.css';
import type { StateStore } from '../../engine/StateStore';
import { DREAM_ATMOSPHERE_FX, EERIE_FILTERS } from '../visual/catalog';
import type { CosmicSpectralMode } from '../visual/models/cosmicModels';
import type { DreamAtmosphereFxId } from '../visual/models/dreamAtmosphereFx';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import type { CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import type { OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import type { DreamPrismFoldMode, EerieFilterId } from '../visual/types';
import { VISUAL_THEME_PACKS, type VisualThemePackId } from '../visual/VisualThemePacks';
import { LIVE_FEEL_MUTATORS, type LiveFeelMutatorId } from '../minigames/views/MinigameFeelMutator';
import { MINIGAME_LAYOUT_SHELLS, type MinigameLayoutShellId } from '../minigames/views/minigameViewCatalog';
import {
  countDirectorFeedback,
  exportDirectorReviewMarkdown,
  loadDirectorLedger,
  upsertAspectFeedback,
  type FeedbackVerdict,
} from '../shared/DirectorFeedbackStore';
import { DirectorFeedbackDrawer } from '../shared/DirectorFeedbackUi';
import {
  COSMIC_SUBJECT_OPTIONS,
  DREAM_BIOME_OPTIONS,
  DREAM_LENS_OPTIONS,
  RIBBON_ACCENT_OPTIONS,
  SECTION_OVERLAY_OPTIONS,
  SPECTRAL_OPTIONS,
  detectLiveSection,
  type LiveSectionContext,
  type RibbonAccentId,
} from './liveGameDetector';
import {
  LiveGameRenderBridge,
  configFromVariantPack,
  createOriginalTuneConfig,
  loadLiveTuneConfig,
  saveLiveTuneConfig,
  type LiveTuneConfig,
} from './liveGameRenderBridge';

const VERDICTS: ReadonlyArray<{ id: FeedbackVerdict; label: string }> = [
  { id: 'love', label: '★ Love' },
  { id: 'keep', label: '✓ Keep' },
  { id: 'tweak', label: '~ Tweak' },
  { id: 'cut', label: '✕ Cut' },
];

const LIVE_CONCEPT_ID = 'live_playthrough_tuning';

/**
 * Play-While-You-Tune overlay (?tune=1):
 * Lets the Creative Director play the real Instance-1419 game normally while opening one calm
 * panel at any moment to tune ONLY the current section live and record section-specific feedback.
 */
export class LiveGameTuner {
  private readonly bridge: LiveGameRenderBridge;
  private readonly drawer: DirectorFeedbackDrawer;
  private readonly pillEl: HTMLButtonElement;
  private readonly panelEl: HTMLElement;
  private readonly cloudReturnBtn: HTMLButtonElement;
  private cfg: LiveTuneConfig = loadLiveTuneConfig();
  private ctx: LiveSectionContext;
  private open = false;
  private pollTimer: number;
  private lastSig = '';
  private copyToast = '';
  private readonly unsubStore: () => void;
  private readonly onKeyBound = (e: KeyboardEvent) => {
    if (e.shiftKey && e.key.toLowerCase() === 't') {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      e.preventDefault();
      this.togglePanel();
    }
  };

  constructor(private readonly appRoot: HTMLElement, private readonly store: StateStore) {
    this.bridge = new LiveGameRenderBridge(appRoot);
    this.ctx = detectLiveSection(appRoot, store.getState());

    this.drawer = new DirectorFeedbackDrawer({
      getLiveSnapshot: () => ({
        studio: this.ctx.id === 'minigame' ? 'minigame' : 'visual',
        title: `Live Play · ${this.ctx.label}`,
        stateSummary: this.describeSectionConfig(),
        deepLink: window.location.href,
      }),
      conceptOrder: [
        { id: LIVE_CONCEPT_ID, name: 'Live Playthrough Tuned Sections' },
        ...VISUAL_THEME_PACKS.map((p) => ({ id: p.id, name: `${p.badge} · ${p.name}` })),
      ],
      onCountChanged: () => { if (this.pillEl) this.renderPill(); },
    });

    this.pillEl = document.createElement('button');
    this.pillEl.type = 'button';
    this.pillEl.className = 'lt-pill';
    this.pillEl.title = 'Tune how this exact screen looks and leave feedback (Shift+T)';
    this.pillEl.onclick = () => this.togglePanel();
    document.body.appendChild(this.pillEl);

    this.panelEl = document.createElement('aside');
    this.panelEl.className = 'lt-panel';
    this.panelEl.setAttribute('aria-label', 'Live Section Look Tuner');
    this.panelEl.hidden = true;
    document.body.appendChild(this.panelEl);

    this.cloudReturnBtn = document.createElement('button');
    this.cloudReturnBtn.type = 'button';
    this.cloudReturnBtn.className = 'lt-cloud-return';
    this.cloudReturnBtn.textContent = '← Return to 2D Dream Cloud (Click a Room to Keep Playing)';
    this.cloudReturnBtn.hidden = true;
    this.cloudReturnBtn.onclick = () => {
      this.cfg.dreamBiome = 'original_2d';
      this.applyAndPersist();
    };
    document.body.appendChild(this.cloudReturnBtn);

    this.unsubStore = store.subscribe(() => this.checkLiveContext());
    this.pollTimer = window.setInterval(() => this.checkLiveContext(), 350);
    window.addEventListener('keydown', this.onKeyBound);

    this.bridge.sync(this.ctx, this.cfg);
    this.renderPill();
    this.syncCloudReturnBtn();
  }

  private togglePanel(): void {
    this.open = !this.open;
    this.panelEl.hidden = !this.open;
    if (this.open) this.renderPanel();
    this.renderPill();
  }

  private checkLiveContext(): void {
    const next = detectLiveSection(this.appRoot, this.store.getState());
    const sig = `${next.id}|${next.activeMinigameId ?? ''}|${next.activePersonaId ?? ''}|${next.warmthPct}|${next.shift}`;
    if (sig === this.lastSig) return;
    this.lastSig = sig;
    this.ctx = next;
    this.bridge.sync(this.ctx, this.cfg);
    this.renderPill();
    this.syncCloudReturnBtn();
    if (this.open) this.renderPanel();
  }

  private syncCloudReturnBtn(): void {
    this.cloudReturnBtn.hidden = !(this.ctx.id === 'dream_hub' && this.cfg.dreamBiome !== 'original_2d');
  }

  private applyAndPersist(): void {
    saveLiveTuneConfig(this.cfg);
    this.bridge.sync(this.ctx, this.cfg);
    this.syncCloudReturnBtn();
    this.renderPill();
    if (this.open) this.renderPanel();
  }

  private feedbackKey(): string {
    return this.ctx.id === 'minigame' && this.ctx.activeMinigameId
      ? `minigame_${this.ctx.activeMinigameId}`
      : this.ctx.id;
  }

  private describeSectionConfig(): string {
    const preset = this.cfg.presetPackId === 'original' ? 'Original' : this.cfg.presetPackId;
    switch (this.ctx.id) {
      case 'title':
        return `Preset: ${preset} · Subject: ${this.cfg.titleSubject} · Band: ${this.cfg.titleSpectral}`;
      case 'overseer_briefing':
        return `Preset: ${preset} · 3D: ${this.cfg.overseerSubject} · Overlay: ${this.cfg.overseerOverlay} · Panel: ${this.cfg.overseerRibbon}`;
      case 'sky_optics':
        return `Preset: ${preset} · Reticle Overlay: ${this.cfg.skyOverlay}`;
      case 'sibling_comms':
        return `Preset: ${preset} · 3D: ${this.cfg.siblingSubject} · Signal: ${this.cfg.siblingOverlay} · Panel: ${this.cfg.siblingRibbon}`;
      case 'minigame':
        return `Preset: ${preset} · Layout Shell: ${this.cfg.minigameShell} · Feel: ${this.cfg.minigameFeel}`;
      case 'dream_hub':
        return this.cfg.dreamBiome === 'original_2d'
          ? `Preset: ${preset} · Dream Hub: Original 2D Cloud`
          : `Preset: ${preset} · 3D World: ${this.cfg.dreamBiome} · Shader: ${this.cfg.dreamFilter} · Atmos: ${this.cfg.dreamAtmosphere} · Lens: ${this.cfg.dreamLens}`;
      case 'dream_dialogue':
        return `Preset: ${preset} · Portrait FX: ${this.cfg.dreamPortraitOverlay} · Panel: ${this.cfg.dreamRibbon}`;
      case 'hibernation':
        return `Preset: ${preset} · 3D: ${this.cfg.cryoSubject} · Overlay: ${this.cfg.cryoOverlay}`;
    }
  }

  private renderPill(): void {
    const count = countDirectorFeedback().total;
    this.pillEl.innerHTML = `
      <span>🎨 ${this.open ? 'Close Tuner' : 'Tune This Screen'}</span>
      <span class="lt-pill-badge">${escapeHtml(this.ctx.shortLabel)}${count > 0 ? ` · ${count}` : ''}</span>
    `;
  }

  private renderSectionControlsHtml(): string {
    const opts = <T extends string | number>(list: ReadonlyArray<{ id: T; label: string }>, cur: T) =>
      list.map((o) => `<option value="${o.id}" ${o.id === cur ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('');

    switch (this.ctx.id) {
      case 'title':
        return `
          <label class="lt-field"><span>3D Cosmic Centerpiece</span><select class="lt-select" data-lt="titleSubject">${opts(COSMIC_SUBJECT_OPTIONS, this.cfg.titleSubject)}</select></label>
          <label class="lt-field"><span>Color / Spectral Band</span><select class="lt-select" data-lt="titleSpectral">${opts(SPECTRAL_OPTIONS, this.cfg.titleSpectral)}</select></label>
        `;
      case 'overseer_briefing':
        return `
          <label class="lt-field"><span>3D Cosmic / Orbital Backdrop</span><select class="lt-select" data-lt="overseerSubject">${opts(COSMIC_SUBJECT_OPTIONS, this.cfg.overseerSubject)}</select></label>
          <label class="lt-field"><span>Optical Instrument Overlay</span><select class="lt-select" data-lt="overseerOverlay">${opts(SECTION_OVERLAY_OPTIONS.overseer_briefing, this.cfg.overseerOverlay)}</select></label>
          <label class="lt-field"><span>Dialogue Panel Style</span><select class="lt-select" data-lt="overseerRibbon">${opts(RIBBON_ACCENT_OPTIONS, this.cfg.overseerRibbon)}</select></label>
        `;
      case 'sky_optics':
        return `
          <label class="lt-field"><span>Sky Reticle &amp; Aperture Overlay</span><select class="lt-select" data-lt="skyOverlay">${opts(SECTION_OVERLAY_OPTIONS.sky_optics, this.cfg.skyOverlay)}</select></label>
        `;
      case 'sibling_comms':
        return `
          <label class="lt-field"><span>3D Companion Layer</span><select class="lt-select" data-lt="siblingSubject">${opts(COSMIC_SUBJECT_OPTIONS, this.cfg.siblingSubject)}</select></label>
          <label class="lt-field"><span>Signal Overlay</span><select class="lt-select" data-lt="siblingOverlay">${opts(SECTION_OVERLAY_OPTIONS.sibling_comms, this.cfg.siblingOverlay)}</select></label>
          <label class="lt-field"><span>Comms Panel Style</span><select class="lt-select" data-lt="siblingRibbon">${opts(RIBBON_ACCENT_OPTIONS, this.cfg.siblingRibbon)}</select></label>
        `;
      case 'minigame': {
        const shellOpts = MINIGAME_LAYOUT_SHELLS.map((s) => ({ id: s.id, label: `${s.badge} · ${s.label}` }));
        const feelOpts = LIVE_FEEL_MUTATORS.map((f) => ({ id: f.id, label: `${f.badge} · ${f.label}` }));
        const mgHref = this.ctx.activeMinigameId ? `?minigamestudio=1&mg=${this.ctx.activeMinigameId}` : '?minigamestudio=1';
        return `
          <label class="lt-field"><span>Live Playable Layout Frame (20 Shells)</span><select class="lt-select" data-lt="minigameShell">${opts(shellOpts, this.cfg.minigameShell)}</select></label>
          <label class="lt-field"><span>Optical Feel Treatment</span><select class="lt-select" data-lt="minigameFeel">${opts(feelOpts, this.cfg.minigameFeel)}</select></label>
          <a class="df-btn is-primary" href="${mgHref}" target="_blank" rel="noopener" style="text-decoration:none;margin-top:2px">👁 Compare 3D &amp; 2D Alternatives for This Instrument ↗</a>
        `;
      }
      case 'dream_hub': {
        const filterOpts = EERIE_FILTERS.map((f) => ({ id: f.id, label: f.label }));
        const is3d = this.cfg.dreamBiome !== 'original_2d';
        return `
          <label class="lt-field"><span>Dream Hub Environment (2D vs 36 3D Worlds)</span><select class="lt-select" data-lt="dreamBiome">${opts(DREAM_BIOME_OPTIONS, this.cfg.dreamBiome)}</select></label>
          ${is3d ? `
            <label class="lt-field"><span>Art / Psychedelic Shader (41)</span><select class="lt-select" data-lt="dreamFilter">${opts(filterOpts, this.cfg.dreamFilter)}</select></label>
            <label class="lt-field"><span>3D Sky Phenomenon (24)</span><select class="lt-select" data-lt="dreamAtmosphere">${opts(DREAM_ATMOSPHERE_FX, this.cfg.dreamAtmosphere)}</select></label>
            <label class="lt-field"><span>Optical Distortion Lens (14)</span><select class="lt-select" data-lt="dreamLens">${opts(DREAM_LENS_OPTIONS, this.cfg.dreamLens)}</select></label>
            <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:#d6e4f2;cursor:pointer">
              <input type="checkbox" data-lt-check="dreamRobedFigures" ${this.cfg.dreamRobedFigures ? 'checked' : ''} />
              Show Faceless Robed Figures in Dream
            </label>
          ` : ''}
        `;
      }
      case 'dream_dialogue':
        return `
          <label class="lt-field"><span>Portrait Atmospheric Overlay</span><select class="lt-select" data-lt="dreamPortraitOverlay">${opts(SECTION_OVERLAY_OPTIONS.dream_dialogue, this.cfg.dreamPortraitOverlay)}</select></label>
          <label class="lt-field"><span>Dialogue Ribbon Style</span><select class="lt-select" data-lt="dreamRibbon">${opts(RIBBON_ACCENT_OPTIONS, this.cfg.dreamRibbon)}</select></label>
        `;
      case 'hibernation':
        return `
          <label class="lt-field"><span>3D Cryo Centerpiece</span><select class="lt-select" data-lt="cryoSubject">${opts(COSMIC_SUBJECT_OPTIONS, this.cfg.cryoSubject)}</select></label>
          <label class="lt-field"><span>Cryo Frame Overlay</span><select class="lt-select" data-lt="cryoOverlay">${opts(SECTION_OVERLAY_OPTIONS.hibernation, this.cfg.cryoOverlay)}</select></label>
        `;
    }
  }

  private renderPanel(): void {
    const ledger = loadDirectorLedger();
    const fKey = this.feedbackKey();
    const saved = ledger.aspectNotes[`${LIVE_CONCEPT_ID}::${fKey}`];
    const total = countDirectorFeedback().total;

    this.panelEl.innerHTML = `
      <header class="lt-head">
        <div>
          <div class="lt-head-eyebrow">NOW PLAYING · GIVING FEEDBACK ON</div>
          <h3 class="lt-head-title">${escapeHtml(this.ctx.label)}</h3>
          <div class="lt-head-sub">${escapeHtml(this.ctx.subtitle)}</div>
        </div>
        <button type="button" class="df-btn" data-lt-close title="Close panel &amp; keep playing">✕</button>
      </header>

      <div class="lt-body">
        <div class="lt-group">
          <div class="lt-group-title">1 · Full-Game Direction Preset (Optional)</div>
          <select class="lt-select" data-lt-preset aria-label="Full game variant preset">
            <option value="original" ${this.cfg.presetPackId === 'original' ? 'selected' : ''}>Original Game (No Visual Overrides)</option>
            ${VISUAL_THEME_PACKS.map(
              (p) => `<option value="${p.id}" ${this.cfg.presetPackId === p.id ? 'selected' : ''}>${p.badge} · ${escapeHtml(p.name)}</option>`
            ).join('')}
          </select>
        </div>

        <div class="lt-divider"></div>

        <div class="lt-group">
          <div class="lt-group-title">2 · Tune How "${escapeHtml(this.ctx.shortLabel)}" Looks</div>
          ${this.renderSectionControlsHtml()}
        </div>

        <div class="lt-divider"></div>

        <div class="lt-feedback-box">
          <div class="lt-group-title">3 · Your Feedback on ${escapeHtml(this.ctx.shortLabel)}</div>
          <div class="df-verdicts" role="group" aria-label="Rate ${escapeAttr(this.ctx.label)}">
            ${VERDICTS.map(
              (v) => `<button type="button" class="df-btn" data-lt-v="${v.id}" data-v="${v.id}" aria-pressed="${saved?.verdict === v.id}">${v.label}</button>`
            ).join('')}
          </div>
          <textarea class="df-textarea" data-lt-note placeholder="Write what you like or want changed for ${escapeAttr(this.ctx.label)} (saves automatically with your tuned settings)…">${escapeHtml(saved?.note ?? '')}</textarea>
          <div class="lt-saved-hint">Config attached: ${escapeHtml(this.describeSectionConfig())}</div>
        </div>
      </div>

      <footer class="lt-foot">
        <div class="lt-foot-links">
          <button type="button" class="df-btn is-primary" data-lt-copy>${this.copyToast || '📋 Copy All Notes'}</button>
          <button type="button" class="df-btn" data-lt-all>All (${total})</button>
        </div>
        <div class="lt-foot-links">
          <button type="button" class="df-btn" data-lt-reset title="Reset this section to Original Game">Reset</button>
          <a class="df-btn" href="?visualstudio=1&guided=1" style="text-decoration:none" title="Open full Guided Studio">Studio ↗</a>
        </div>
      </footer>
    `;

    this.panelEl.querySelector<HTMLButtonElement>('[data-lt-close]')!.onclick = () => this.togglePanel();
    this.panelEl.querySelector<HTMLSelectElement>('[data-lt-preset]')!.onchange = (e) => {
      const val = (e.target as HTMLSelectElement).value as 'original' | VisualThemePackId;
      this.cfg = configFromVariantPack(val);
      this.applyAndPersist();
    };

    this.panelEl.querySelectorAll<HTMLSelectElement>('[data-lt]').forEach((sel) => {
      sel.onchange = () => {
        const key = sel.dataset.lt as keyof LiveTuneConfig;
        const val = sel.value;
        if (key === 'dreamLens') this.cfg.dreamLens = Number(val) as DreamPrismFoldMode;
        else if (key === 'titleSubject') this.cfg.titleSubject = val as 'original' | CosmicSubjectKind;
        else if (key === 'titleSpectral') this.cfg.titleSpectral = val as CosmicSpectralMode;
        else if (key === 'overseerSubject') this.cfg.overseerSubject = val as 'original' | CosmicSubjectKind;
        else if (key === 'overseerOverlay') this.cfg.overseerOverlay = val as OverlayEffectKind;
        else if (key === 'overseerRibbon') this.cfg.overseerRibbon = val as RibbonAccentId;
        else if (key === 'skyOverlay') this.cfg.skyOverlay = val as OverlayEffectKind;
        else if (key === 'siblingSubject') this.cfg.siblingSubject = val as 'original' | CosmicSubjectKind;
        else if (key === 'siblingOverlay') this.cfg.siblingOverlay = val as OverlayEffectKind;
        else if (key === 'siblingRibbon') this.cfg.siblingRibbon = val as RibbonAccentId;
        else if (key === 'minigameShell') this.cfg.minigameShell = val as MinigameLayoutShellId;
        else if (key === 'minigameFeel') this.cfg.minigameFeel = val as LiveFeelMutatorId;
        else if (key === 'dreamBiome') this.cfg.dreamBiome = val as 'original_2d' | DreamBiomeId;
        else if (key === 'dreamFilter') this.cfg.dreamFilter = val as EerieFilterId;
        else if (key === 'dreamAtmosphere') this.cfg.dreamAtmosphere = val as DreamAtmosphereFxId;
        else if (key === 'dreamPortraitOverlay') this.cfg.dreamPortraitOverlay = val as OverlayEffectKind;
        else if (key === 'dreamRibbon') this.cfg.dreamRibbon = val as RibbonAccentId;
        else if (key === 'cryoSubject') this.cfg.cryoSubject = val as 'original' | CosmicSubjectKind;
        else if (key === 'cryoOverlay') this.cfg.cryoOverlay = val as OverlayEffectKind;
        this.applyAndPersist();
      };
    });

    const robedChk = this.panelEl.querySelector<HTMLInputElement>('[data-lt-check="dreamRobedFigures"]');
    if (robedChk) {
      robedChk.onchange = () => {
        this.cfg.dreamRobedFigures = robedChk.checked;
        this.applyAndPersist();
      };
    }

    this.panelEl.querySelectorAll<HTMLButtonElement>('[data-lt-v]').forEach((btn) => {
      btn.onclick = () => {
        const verdict = btn.dataset.ltV as FeedbackVerdict;
        const noteVal = this.panelEl.querySelector<HTMLTextAreaElement>('[data-lt-note]')?.value ?? '';
        upsertAspectFeedback(LIVE_CONCEPT_ID, fKey, `${this.ctx.label} (${this.describeSectionConfig()})`, {
          verdict,
          note: noteVal,
          deepLink: window.location.href,
        });
        this.drawer.notifyCount();
        this.renderPanel();
      };
    });

    const noteEl = this.panelEl.querySelector<HTMLTextAreaElement>('[data-lt-note]')!;
    noteEl.oninput = () => {
      upsertAspectFeedback(LIVE_CONCEPT_ID, fKey, `${this.ctx.label} (${this.describeSectionConfig()})`, {
        note: noteEl.value,
        deepLink: window.location.href,
      });
      this.drawer.notifyCount();
      this.renderPill();
    };

    this.panelEl.querySelector<HTMLButtonElement>('[data-lt-copy]')!.onclick = async () => {
      const md = exportDirectorReviewMarkdown(loadDirectorLedger(), [
        { id: LIVE_CONCEPT_ID, name: 'Live Playthrough Tuned Sections' },
        ...VISUAL_THEME_PACKS.map((p) => ({ id: p.id, name: `${p.badge} · ${p.name}` })),
      ]);
      try { await navigator.clipboard.writeText(md); this.copyToast = '✓ Copied!'; } catch { this.copyToast = 'Open All →'; }
      this.renderPanel();
      window.setTimeout(() => { this.copyToast = ''; if (this.open) this.renderPanel(); }, 1800);
    };
    this.panelEl.querySelector<HTMLButtonElement>('[data-lt-all]')!.onclick = () => this.drawer.show();
    this.panelEl.querySelector<HTMLButtonElement>('[data-lt-reset]')!.onclick = () => {
      const orig = createOriginalTuneConfig();
      if (this.ctx.id === 'title') { this.cfg.titleSubject = orig.titleSubject; this.cfg.titleSpectral = orig.titleSpectral; }
      else if (this.ctx.id === 'overseer_briefing') { this.cfg.overseerSubject = orig.overseerSubject; this.cfg.overseerOverlay = orig.overseerOverlay; this.cfg.overseerRibbon = orig.overseerRibbon; }
      else if (this.ctx.id === 'sky_optics') { this.cfg.skyOverlay = orig.skyOverlay; }
      else if (this.ctx.id === 'sibling_comms') { this.cfg.siblingSubject = orig.siblingSubject; this.cfg.siblingOverlay = orig.siblingOverlay; this.cfg.siblingRibbon = orig.siblingRibbon; }
      else if (this.ctx.id === 'minigame') { this.cfg.minigameShell = orig.minigameShell; this.cfg.minigameFeel = orig.minigameFeel; }
      else if (this.ctx.id === 'dream_hub') { this.cfg.dreamBiome = orig.dreamBiome; }
      else if (this.ctx.id === 'dream_dialogue') { this.cfg.dreamPortraitOverlay = orig.dreamPortraitOverlay; this.cfg.dreamRibbon = orig.dreamRibbon; }
      else if (this.ctx.id === 'hibernation') { this.cfg.cryoSubject = orig.cryoSubject; this.cfg.cryoOverlay = orig.cryoOverlay; }
      this.applyAndPersist();
    };
  }

  dispose(): void {
    this.unsubStore();
    window.clearInterval(this.pollTimer);
    window.removeEventListener('keydown', this.onKeyBound);
    this.bridge.dispose();
    this.drawer.dispose();
    this.pillEl.remove();
    this.panelEl.remove();
    this.cloudReturnBtn.remove();
  }
}

export function mountLiveGameTuner(appRoot: HTMLElement, store: StateStore): LiveGameTuner {
  return new LiveGameTuner(appRoot, store);
}

function escapeAttr(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]!));
}
