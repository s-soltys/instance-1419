import {
  VISUAL_THEME_PACKS,
  findVisualThemePack,
  type VisualThemePack,
  type VisualThemePackId,
} from '../../visual/VisualThemePacks';
import {
  loadDirectorLedger,
  upsertAspectFeedback,
  type FeedbackVerdict,
} from '../../shared/DirectorFeedbackStore';
import { DirectorFeedbackDrawer, type LiveExperimentSnapshot } from '../../shared/DirectorFeedbackUi';
import type { GameplayModeId } from './MinigameGameplayLab';
import type { Minigame3DBackdropId } from './mg3dStageBackdrop';
import { MinigameQuickFinder } from './MinigameQuickFinder';
import {
  exportMinigameViewsMarkdown,
  findMinigameViewEntry,
  type MinigameLayoutShellId,
  type MinigameOpticalGradeId,
  type MinigameViewChoice,
  type MinigameViewPickStore,
} from './minigameViewCatalog';
import { RECOMMENDED_MIX_PICKS } from './MinigameProposalsBoard';

export interface MinigamePackBarHost {
  rootEl?: HTMLElement;
  insertAfterEl: HTMLElement;
  feedbackBtn: HTMLButtonElement;
  packSelect: HTMLSelectElement;
  getLiveSnapshot: () => LiveExperimentSnapshot;
  getActiveChoice?: () => MinigameViewChoice;
  onSelectChoice?: (choice: MinigameViewChoice) => void;
  onApplyPack: (pack: VisualThemePack, forceLaunch: boolean) => void;
  onSyncUrl: () => void;
  onSelectMinigame?: (id: string) => void;
  onSelectGrade?: (grade: MinigameOpticalGradeId) => void;
  onSelectShell?: (shell: MinigameLayoutShellId) => void;
  onSelectBackdrop?: (backdrop: Minigame3DBackdropId) => void;
  onSelectGameplay?: (mode: GameplayModeId) => void;
}

export function buildMinigameFeedbackSnapshot(state: {
  activeId: string; choice: MinigameViewChoice; shell: MinigameLayoutShellId;
  grade: MinigameOpticalGradeId; backdropMode: Minigame3DBackdropId;
  gameplayMode: GameplayModeId; warmth01: number;
}): LiveExperimentSnapshot {
  const entry = findMinigameViewEntry(state.activeId);
  const active = entry.choices.find((c) => c.key === state.choice) ?? entry.choices[0];
  return {
    studio: 'minigame',
    title: `${entry.code} · ${entry.title} — Choice ${active.badge} (${active.name})`,
    stateSummary: `choice=${state.choice} · shell=${state.shell} · lens=${state.grade} · backdrop=${state.backdropMode} · gameplay=${state.gameplayMode} · H=${Math.round(state.warmth01 * 100)}%`,
    deepLink: window.location.href,
  };
}

export function applyMinigameBoardPreset(
  preset: 'best' | 'a' | 'b' | 'c' | 'd' | 'clear',
  picks: MinigameViewPickStore
): MinigameViewPickStore {
  if (preset === 'clear') return {};
  const next: MinigameViewPickStore = { ...picks };
  for (const id of Object.keys(RECOMMENDED_MIX_PICKS)) {
    const c = preset === 'best' ? RECOMMENDED_MIX_PICKS[id] : preset;
    next[id] = { choice: c, shell: c === 'a' ? findMinigameViewEntry(id).choices[1].recommendedShell ?? 'telemetry_arc' : 'fullbleed' };
  }
  return next;
}

export function downloadMinigamePicksMarkdown(picks: MinigameViewPickStore): void {
  const url = URL.createObjectURL(new Blob([exportMinigameViewsMarkdown(picks)], { type: 'text/markdown;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = 'instance-1419-minigame-views-picks.md'; a.click();
  URL.revokeObjectURL(url);
}

export async function copyMinigamePicksMarkdown(picks: MinigameViewPickStore, btn: HTMLButtonElement): Promise<void> {
  const md = exportMinigameViewsMarkdown(picks);
  const original = btn.dataset.origLabel ?? btn.textContent ?? '📋 Copy Picks';
  btn.dataset.origLabel = original;
  try {
    await navigator.clipboard.writeText(md);
    btn.textContent = '✓ Copied!';
  } catch {
    btn.textContent = '↓ Use Picks .md';
  }
  window.setTimeout(() => { btn.textContent = original; }, 1800);
}

export interface MinigamePackApplyState {
  sampleId: string;
  choice: MinigameViewChoice;
  shell: MinigameLayoutShellId;
  grade: MinigameOpticalGradeId;
  alchemyB: MinigameOpticalGradeId;
  alchemyBlend: number;
  backdrop: Minigame3DBackdropId;
  gameplayMode: GameplayModeId;
}

const VERDICTS: ReadonlyArray<{ id: FeedbackVerdict; label: string }> = [
  { id: 'love', label: '★ Love' },
  { id: 'keep', label: '✓ Keep' },
  { id: 'tweak', label: '~ Tweak' },
  { id: 'cut', label: '✕ Cut' },
];

const CHOICE_SWITCH: ReadonlyArray<{ key: MinigameViewChoice; label: string }> = [
  { key: '0', label: 'Original 2D' },
  { key: 'a', label: 'Live Layout' },
  { key: 'b', label: '3D View I' },
  { key: 'c', label: '3D View II' },
  { key: 'd', label: '2D Lab' },
];

const PACK_IDS = new Set<string>(VISUAL_THEME_PACKS.map((p) => p.id));

export function isValidThemePackId(raw: string | null): raw is VisualThemePackId {
  return Boolean(raw && PACK_IDS.has(raw));
}

export function renderPackSelectOptionsHtml(): string {
  return [
    '<option value="">✦ Variant Pack (Freeform)</option>',
    ...VISUAL_THEME_PACKS.map((p) => `<option value="${p.id}">${p.badge} · ${p.name}</option>`),
  ].join('');
}

/**
 * Coordinates the unified Director Feedback Drawer (shared with ?visualstudio=1) and
 * the Calm Single-Bar Guided Minigame Screening Dock when reviewing Step 8/9 of a Variant Pack.
 */
export class MinigameStudioPackCoordinator {
  private readonly drawer: DirectorFeedbackDrawer;
  private readonly quickFinder: MinigameQuickFinder;
  private readonly findBtn: HTMLButtonElement;
  private readonly ribbonEl: HTMLElement;
  private activePackId: VisualThemePackId | null = null;
  private guidedMode = false;
  private configureOpen = false;

  constructor(private readonly host: MinigamePackBarHost, params: URLSearchParams) {
    this.drawer = new DirectorFeedbackDrawer({
      getLiveSnapshot: () => this.host.getLiveSnapshot(),
      conceptOrder: VISUAL_THEME_PACKS.map((p) => ({ id: p.id, name: `${p.badge} · ${p.name}` })),
      onCountChanged: (total) => {
        this.host.feedbackBtn.textContent = total > 0 ? `📝 Feedback (${total})` : '📝 Feedback';
      },
    });
    this.quickFinder = new MinigameQuickFinder({
      onSelectMinigame: (id) => this.host.onSelectMinigame?.(id),
      onApplyPack: (packId) => this.selectPack(packId, this.guidedMode, true),
      onSelectGrade: (g) => this.host.onSelectGrade?.(g),
      onSelectShell: (s) => this.host.onSelectShell?.(s),
      onSelectBackdrop: (b) => this.host.onSelectBackdrop?.(b),
      onSelectGameplay: (m) => this.host.onSelectGameplay?.(m),
    });
    this.findBtn = document.createElement('button');
    this.findBtn.type = 'button';
    this.findBtn.className = 'mgs-choice-btn';
    this.findBtn.textContent = '🔍 Find';
    this.findBtn.title = 'Spotlight Quick Finder across all instruments, variant packs, lenses, layout shells & backdrops (⌘K / Ctrl+K)';
    this.findBtn.onclick = () => this.quickFinder.toggle();
    this.host.feedbackBtn.insertAdjacentElement('beforebegin', this.findBtn);

    this.ribbonEl = document.createElement('section');
    this.ribbonEl.className = 'mgs-pack-ribbon';
    this.ribbonEl.hidden = true;
    document.body.appendChild(this.ribbonEl);

    this.host.feedbackBtn.onclick = () => this.drawer.toggle();
    this.host.packSelect.onchange = () => {
      const raw = this.host.packSelect.value;
      this.host.packSelect.blur();
      if (isValidThemePackId(raw)) this.selectPack(raw, this.guidedMode, true);
      else this.clearPack(true);
    };

    const urlPack = params.get('pack');
    this.guidedMode = params.get('guided') === '1';
    if (isValidThemePackId(urlPack)) {
      this.activePackId = urlPack;
      this.host.packSelect.value = urlPack;
      this.renderRibbon();
    }
  }

  getActivePackId(): VisualThemePackId | null { return this.activePackId; }
  isGuidedMode(): boolean { return this.guidedMode; }
  openFeedbackDrawer(): void { this.drawer.show(); }
  refreshFeedbackSnapshot(): void {
    if (this.drawer.isOpen()) this.drawer.refreshSnapshot();
    if (this.guidedMode && this.activePackId) this.renderRibbon();
  }

  applyInitialPackIfPresent(): boolean {
    if (!this.activePackId) return false;
    this.host.onApplyPack(findVisualThemePack(this.activePackId), true);
    return true;
  }

  selectPack(id: VisualThemePackId, guided = this.guidedMode, triggerApply = true): void {
    this.activePackId = id;
    this.guidedMode = guided;
    this.host.packSelect.value = id;
    this.renderRibbon();
    if (triggerApply) this.host.onApplyPack(findVisualThemePack(id), false);
    this.host.onSyncUrl();
  }

  clearPack(sync = true): void {
    this.activePackId = null;
    this.guidedMode = false;
    this.configureOpen = false;
    this.host.packSelect.value = '';
    this.syncCleanClass();
    this.ribbonEl.hidden = true;
    if (sync) this.host.onSyncUrl();
  }

  appendUrlParams(url: URL): void {
    if (this.activePackId) url.searchParams.set('pack', this.activePackId);
    else url.searchParams.delete('pack');
    if (this.guidedMode && this.activePackId) url.searchParams.set('guided', '1');
    else url.searchParams.delete('guided');
  }

  private syncCleanClass(): void {
    const clean = Boolean(this.guidedMode && this.activePackId);
    const target = this.host.rootEl?.querySelector<HTMLElement>('#mgs-root') ?? this.host.rootEl;
    target?.classList.toggle('is-guided-clean', clean);
    target?.classList.toggle('is-guided-config-open', clean && this.configureOpen);
  }

  private renderRibbon(): void {
    this.syncCleanClass();
    if (!this.activePackId || !this.guidedMode) { this.ribbonEl.hidden = true; return; }
    const pack = findVisualThemePack(this.activePackId);
    const saved = loadDirectorLedger().aspectNotes[`${pack.id}::minigames`];
    const activeChoice = this.host.getActiveChoice?.() ?? pack.minigamePack.choice;
    const prevHref = `?visualstudio=1&guided=1&pack=${pack.id}&step=6`;
    const nextHref = `?visualstudio=1&guided=1&pack=${pack.id}&step=8`;

    this.ribbonEl.className = 'df-guided-bar mgs-guided-dock';
    this.ribbonEl.hidden = false;
    this.ribbonEl.innerHTML = `
      <div class="df-guided-row df-guided-top">
        <div class="df-guided-nav">
          <a class="df-btn" href="${prevHref}" title="Back to Mirror Pilgrimage (Step 7)">← Back (Step 7)</a>
          <div class="df-guided-picker" role="group" aria-label="Switch minigame view style">
            ${CHOICE_SWITCH.map(
              (c) => `<button type="button" class="df-btn" data-mp-choice="${c.key}" aria-pressed="${activeChoice === c.key}">${c.label}</button>`
            ).join('')}
          </div>
          <a class="df-btn is-gold" href="${nextHref}" title="Continue to Cryo Hibernation Coda (Step 9)">Next: Cryo Coda (Step 9) →</a>
        </div>
        <div class="df-guided-utils">
          <button type="button" class="df-btn ${this.configureOpen ? 'is-gold' : ''}" data-mp-cfg aria-pressed="${this.configureOpen}" title="Show lenses, layout shells, backdrops &amp; sliders">${this.configureOpen ? '▾ Hide Config' : '⚙ Configure'}</button>
          <button type="button" class="df-btn is-primary" data-mp-export>📋 Export</button>
          <button type="button" class="df-btn" data-mp-close title="Exit Guided Walkthrough to Full Minigame Studio">Exit</button>
        </div>
      </div>
      <div class="df-guided-target-bar">
        <span class="df-guided-target-label">GIVING FEEDBACK ON</span>
        <strong class="df-guided-target-name">${pack.badge} ${pack.name} · Step 8/9: Minigame Style &amp; Layout</strong>
        <span class="df-guided-prompt">${escapeHtml(pack.minigamePack.summary)}</span>
      </div>
      <div class="df-guided-row df-guided-bottom">
        <div class="df-guided-feedback">
          <div class="df-verdicts" role="group" aria-label="Rate minigame style">
            ${VERDICTS.map(
              (v) => `<button type="button" class="df-btn" data-mp-v="${v.id}" data-v="${v.id}" aria-pressed="${saved?.verdict === v.id}">${v.label}</button>`
            ).join('')}
          </div>
          <input type="text" class="df-guided-input" data-mp-note value="${escapeAttr(saved?.note ?? '')}" placeholder="Your feedback on ${pack.badge} Minigame Style &amp; Layout (auto-saved)…" />
        </div>
      </div>
    `;

    this.ribbonEl.querySelectorAll<HTMLButtonElement>('[data-mp-choice]').forEach((btn) => {
      btn.onclick = () => {
        this.host.onSelectChoice?.(btn.dataset.mpChoice as MinigameViewChoice);
        this.renderRibbon();
      };
    });
    this.ribbonEl.querySelector<HTMLButtonElement>('[data-mp-cfg]')!.onclick = () => {
      this.configureOpen = !this.configureOpen;
      this.renderRibbon();
    };
    this.ribbonEl.querySelector<HTMLButtonElement>('[data-mp-export]')!.onclick = () => this.drawer.show();
    this.ribbonEl.querySelectorAll<HTMLButtonElement>('[data-mp-v]').forEach((btn) => {
      btn.onclick = () => {
        const v = btn.dataset.mpV as FeedbackVerdict;
        upsertAspectFeedback(pack.id, 'minigames', 'Minigame Style & Layout', {
          verdict: v,
          deepLink: window.location.href,
        });
        this.drawer.notifyCount();
        this.renderRibbon();
      };
    });
    const noteEl = this.ribbonEl.querySelector<HTMLInputElement>('[data-mp-note]')!;
    noteEl.oninput = () => {
      upsertAspectFeedback(pack.id, 'minigames', 'Minigame Style & Layout', {
        note: noteEl.value,
        deepLink: window.location.href,
      });
      this.drawer.notifyCount();
    };
    this.ribbonEl.querySelector<HTMLButtonElement>('[data-mp-close]')!.onclick = () => this.clearPack(true);
  }

  dispose(): void {
    const target = this.host.rootEl?.querySelector<HTMLElement>('#mgs-root') ?? this.host.rootEl;
    target?.classList.remove('is-guided-clean', 'is-guided-config-open');
    this.drawer.dispose();
    this.quickFinder.dispose();
    this.findBtn.remove();
    this.ribbonEl.remove();
  }
}

function escapeAttr(s: string): string {
  return s.replace(/[&"<>]/g, (c) => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[c]!));
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));
}
