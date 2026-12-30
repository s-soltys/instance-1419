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
  insertAfterEl: HTMLElement;
  feedbackBtn: HTMLButtonElement;
  packSelect: HTMLSelectElement;
  getLiveSnapshot: () => LiveExperimentSnapshot;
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
    next[id] = { choice: c, shell: c === 'a' ? findMinigameViewEntry(id).choices[1].recommendedShell ?? 'split_console' : 'fullbleed' };
  }
  return next;
}

export function downloadMinigamePicksMarkdown(picks: MinigameViewPickStore): void {
  const url = URL.createObjectURL(new Blob([exportMinigameViewsMarkdown(picks)], { type: 'text/markdown;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = 'instance-1419-minigame-views-picks.md'; a.click();
  URL.revokeObjectURL(url);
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
 * the 8:01 PM Concept Variant Ribbon when reviewing a curated Game Variant's Minigame aspect.
 */
export class MinigameStudioPackCoordinator {
  private readonly drawer: DirectorFeedbackDrawer;
  private readonly quickFinder: MinigameQuickFinder;
  private readonly findBtn: HTMLButtonElement;
  private readonly ribbonEl: HTMLElement;
  private activePackId: VisualThemePackId | null = null;
  private guidedMode = false;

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
    this.findBtn.title = 'Spotlight Quick Finder across all 21 instruments, 12 packs, 24 lenses, 20 shells & 12 backdrops (⌘K / Ctrl+K)';
    this.findBtn.onclick = () => this.quickFinder.toggle();
    this.host.feedbackBtn.insertAdjacentElement('beforebegin', this.findBtn);

    this.ribbonEl = document.createElement('section');
    this.ribbonEl.className = 'mgs-pack-ribbon';
    this.ribbonEl.hidden = true;
    this.host.insertAfterEl.insertAdjacentElement('afterend', this.ribbonEl);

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
  refreshFeedbackSnapshot(): void { if (this.drawer.isOpen()) this.drawer.refreshSnapshot(); }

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
    this.host.packSelect.value = '';
    this.ribbonEl.hidden = true;
    if (sync) this.host.onSyncUrl();
  }

  appendUrlParams(url: URL): void {
    if (this.activePackId) url.searchParams.set('pack', this.activePackId);
    else url.searchParams.delete('pack');
    if (this.guidedMode && this.activePackId) url.searchParams.set('guided', '1');
    else url.searchParams.delete('guided');
  }

  private renderRibbon(): void {
    if (!this.activePackId) { this.ribbonEl.hidden = true; return; }
    const pack = findVisualThemePack(this.activePackId);
    const saved = loadDirectorLedger().aspectNotes[`${pack.id}::minigames`];
    const backHref = `?visualstudio=1&guided=1&pack=${pack.id}&step=8`;

    this.ribbonEl.hidden = false;
    this.ribbonEl.innerHTML = `
      <div class="mgs-pack-ribbon-left">
        <span class="mgs-pack-badge" style="border-color:${pack.swatch[0]};color:${pack.swatch[0]}">${pack.badge}</span>
        <div>
          <strong>${pack.name} · Step 8/9: Minigame Views, Layout &amp; Gameplay</strong>
          <span>${pack.minigamePack.summary}</span>
        </div>
      </div>
      <div class="mgs-pack-ribbon-right">
        <div class="mgs-pack-verdicts" role="group" aria-label="Minigame aspect verdict">
          ${VERDICTS.map(
            (v) => `<button type="button" class="df-btn" data-mp-v="${v.id}" aria-pressed="${saved?.verdict === v.id}">${v.label}</button>`
          ).join('')}
        </div>
        <input type="text" class="df-guided-input mgs-pack-note" data-mp-note value="${escapeAttr(saved?.note ?? '')}" placeholder="Aspect note for ${pack.badge} Minigames (auto-saved)..." />
        <a class="df-btn is-primary" href="${backHref}" title="Return to Visual Studio Guided Tour Step 9 (Cryo Coda)">← Next: Cryo Coda (Step 9)</a>
        <button type="button" class="df-btn" data-mp-close title="Dismiss Variant Pack ribbon">✕</button>
      </div>
    `;

    this.ribbonEl.querySelectorAll<HTMLButtonElement>('[data-mp-v]').forEach((btn) => {
      btn.onclick = () => {
        const v = btn.dataset.mpV as FeedbackVerdict;
        upsertAspectFeedback(pack.id, 'minigames', 'Minigame Views, Layout & Gameplay', {
          verdict: v,
          deepLink: window.location.href,
        });
        this.drawer.notifyCount();
        this.renderRibbon();
      };
    });
    const noteEl = this.ribbonEl.querySelector<HTMLInputElement>('[data-mp-note]')!;
    noteEl.oninput = () => {
      upsertAspectFeedback(pack.id, 'minigames', 'Minigame Views, Layout & Gameplay', {
        note: noteEl.value,
        deepLink: window.location.href,
      });
      this.drawer.notifyCount();
    };
    this.ribbonEl.querySelector<HTMLButtonElement>('[data-mp-close]')!.onclick = () => this.clearPack(true);
  }

  dispose(): void {
    this.drawer.dispose();
    this.quickFinder.dispose();
    this.findBtn.remove();
    this.ribbonEl.remove();
  }
}

function escapeAttr(s: string): string {
  return s.replace(/[&"<>]/g, (c) => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[c]!));
}
