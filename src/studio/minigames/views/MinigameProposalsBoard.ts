import { addFreeformFeedback } from '../../shared/DirectorFeedbackStore';
import {
  MINIGAME_VIEW_CATALOG,
  exportMinigameViewsMarkdown,
  findMinigameViewEntry,
  type MinigameViewCatalogEntry,
  type MinigameViewChoice,
  type MinigameViewPickStore,
} from './minigameViewCatalog';
import { renderAll5ModalHtml } from './minigameViewsMarkup';

export interface ProposalsBoardCallbacks {
  getActiveId: () => string;
  getActiveChoice: () => MinigameViewChoice;
  getPicks: () => MinigameViewPickStore;
  onPreviewInstrument: (id: string, choice: MinigameViewChoice) => void;
  onPickInstrument: (id: string, choice: MinigameViewChoice) => void;
  onApplyPreset: (preset: 'best' | 'a' | 'b' | 'c' | 'd' | 'clear') => void;
}

const GROUPS: readonly MinigameViewCatalogEntry['group'][] = [
  'wave_spectrum', 'gravity_orbits', 'deep_sky_optics', 'horizon_survey',
];

const GROUP_META: Record<MinigameViewCatalogEntry['group'], { title: string; short: string }> = {
  wave_spectrum: { title: 'GROUP I · WAVE, SPECTRUM & INTERFEROMETRY (5)', short: 'Group I' },
  gravity_orbits: { title: 'GROUP II · GRAVITY, ORBITS & RELATIVITY (6)', short: 'Group II' },
  deep_sky_optics: { title: 'GROUP III · DEEP-SKY OPTICS & IMAGING (5)', short: 'Group III' },
  horizon_survey: { title: 'GROUP IV · HORIZON, DISTANCE & COSMIC SURVEY (5)', short: 'Group IV' },
};

const VIEW_CHOICE_LEGEND: ReadonlyArray<{ badge: string; label: string }> = [
  { badge: '0', label: 'Original Live' },
  { badge: 'A', label: 'Live Playable Layout Shell (7 shells)' },
  { badge: 'B', label: '3D WebGL Concept I' },
  { badge: 'C', label: '3D WebGL Concept II' },
  { badge: 'D', label: '2D Scientific Lab (4 archival plate themes)' },
];

const PUSH_FEEDBACK_LABEL = '📝 Push Picks → Director Feedback';

export const RECOMMENDED_MIX_PICKS: Record<string, MinigameViewChoice> = {
  wave_shaper: 'b',
  light_dispersion: 'b',
  spectral_prism: 'b',
  michelson_fringe: 'c',
  polarization_filter: 'b',
  lens_focus: 'a',
  gravity_slingshot: 'b',
  exoplanet_transit: 'b',
  binary_mass_scale: 'b',
  einstein_cross: 'b',
  pulsar_echo: 'b',
  constellation_recall: 'c',
  blink_spotter: 'b',
  radio_triangulation: 'b',
  coronagraph_mask: 'b',
  exposure_stacker: 'c',
  cepheid_ladder: 'b',
  supernova_echoes: 'b',
  horizon_seam_stitcher: 'b',
  multiband_loupe: 'c',
  parallax_depth: 'c',
};

/**
 * Dual-tab Creative Director Casting Board inside ?minigamestudio=1:
 * Tab 1: Current instrument's 5 choices (0, A, B, C, D) side-by-side.
 * Tab 2: Full 21-minigame (105-proposal) contact board with 1-click style packs & Markdown export.
 */
export class MinigameProposalsBoard {
  private readonly modalEl: HTMLElement;
  private tab: 'single' | 'all21' = 'single';
  private syncTimer: number | null = null;

  constructor(parent: HTMLElement, private readonly cb: ProposalsBoardCallbacks) {
    this.modalEl = document.createElement('aside');
    this.modalEl.className = 'mgs-all5-modal';
    this.modalEl.hidden = true;
    parent.appendChild(this.modalEl);
  }

  isOpen(): boolean { return !this.modalEl.hidden; }
  close(): void { this.modalEl.hidden = true; }

  toggle(tab: 'single' | 'all21' = 'single'): void {
    if (!this.modalEl.hidden && this.tab === tab) { this.close(); return; }
    this.tab = tab;
    this.render();
    this.modalEl.hidden = false;
  }

  private render(): void {
    const activeId = this.cb.getActiveId();
    const activeChoice = this.cb.getActiveChoice();
    const picks = this.cb.getPicks();
    const groupStats = GROUPS.map((grp) => {
      const items = MINIGAME_VIEW_CATALOG.filter((e) => e.group === grp);
      const picked = items.filter((item) => Boolean(picks[item.id]?.choice)).length;
      return { grp, ...GROUP_META[grp], items, picked, total: items.length };
    });
    const totalCount = MINIGAME_VIEW_CATALOG.length;
    const totalPicked = groupStats.reduce((sum, g) => sum + g.picked, 0);
    const progressPct = totalCount > 0 ? Math.round((totalPicked / totalCount) * 100) : 0;

    if (this.tab === 'single') {
      const entry = findMinigameViewEntry(activeId);
      this.modalEl.innerHTML = renderAll5ModalHtml(entry, activeChoice, picks[activeId]?.choice, totalPicked);
      const head = this.modalEl.querySelector('.mgs-all5-head');
      if (head) {
        const switchBtn = document.createElement('button');
        switchBtn.type = 'button';
        switchBtn.className = 'mgs-pick-btn';
        switchBtn.textContent = `⊞ All 21 Board (${totalPicked}/${totalCount})`;
        switchBtn.onclick = () => { this.tab = 'all21'; this.render(); };
        head.lastElementChild?.before(switchBtn);
      }
      this.modalEl.querySelector<HTMLButtonElement>('[data-all5-close]')!.onclick = () => this.close();
      this.modalEl.querySelectorAll<HTMLButtonElement>('[data-all5-open]').forEach((b) => {
        b.onclick = () => { this.close(); this.cb.onPreviewInstrument(activeId, b.dataset.all5Open as MinigameViewChoice); };
      });
      this.modalEl.querySelectorAll<HTMLButtonElement>('[data-all5-pick]').forEach((b) => {
        b.onclick = () => { this.close(); this.cb.onPickInstrument(activeId, b.dataset.all5Pick as MinigameViewChoice); };
      });
      return;
    }

    this.modalEl.innerHTML = `
      <div class="mgs-all5-sheet mgs-board-sheet">
        <header class="mgs-all5-head">
          <div>
            <small>INSTANCE-1419 · 21 MINIGAMES × 5 VIEWS = 105 INTERACTIVE PROPOSALS</small>
            <h2>Full Minigame Direction Board (${totalPicked} / ${totalCount} Picked)</h2>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="mgs-choice-btn" data-b-tab-single>← Current 5</button>
            <button type="button" class="mgs-pick-btn" data-b-push-feedback>${PUSH_FEEDBACK_LABEL}</button>
            <button type="button" class="mgs-choice-btn" data-b-export>↓ Export .md</button>
            <button type="button" class="mgs-choice-btn" data-b-close>Close (Esc)</button>
          </div>
        </header>
        <div class="mgs-board-legend" style="display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;margin-bottom:10px;padding:7px 12px;background:rgba(3,7,14,0.62);border:1px solid rgba(182,218,254,0.14);font:500 10.5px/1.4 var(--font-mono);color:#c2d4e6">
          <span class="mgs-view-group-label" style="margin-right:2px">5-VIEW LEGEND</span>
          ${VIEW_CHOICE_LEGEND.map(
            (v, idx) =>
              `${idx > 0 ? '<span style="opacity:.35" aria-hidden="true">|</span>' : ''}<span><b style="color:var(--gold)">${v.badge}</b> · ${v.label}</span>`
          ).join('')}
        </div>
        <div class="mgs-board-progress" style="margin-bottom:12px;padding:9px 12px;background:rgba(3,7,14,0.72);border:1px solid rgba(182,218,254,0.16)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;font:500 10.5px/1.3 var(--font-mono)">
            <span style="color:#f6efe2">
              <span class="mgs-view-group-label" style="margin-right:8px">CHERRY-PICK PROGRESS</span>
              <strong style="color:${totalPicked === totalCount ? '#8be9c0' : 'var(--gold)'}">${totalPicked} / ${totalCount} instruments picked</strong>
              <span style="color:var(--muted);margin-left:6px">(${progressPct}%)</span>
            </span>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${groupStats
                .map((g) => {
                  const color = g.picked === g.total ? '#8be9c0' : g.picked > 0 ? 'var(--gold)' : 'var(--muted)';
                  return `<span style="padding:2px 6px;border:1px solid rgba(182,218,254,0.16);background:#060b14;color:${color}">${g.short}: ${g.picked}/${g.total}</span>`;
                })
                .join('')}
            </div>
          </div>
          <div role="progressbar" aria-label="Cherry-pick progress" aria-valuenow="${totalPicked}" aria-valuemin="0" aria-valuemax="${totalCount}"
            style="height:6px;background:rgba(182,218,254,0.12);overflow:hidden">
            <div style="height:100%;width:${progressPct}%;background:linear-gradient(90deg,var(--gold),#8be9c0);transition:width .2s ease"></div>
          </div>
        </div>
        <div class="mgs-board-presets">
          <span class="mgs-view-group-label">STYLE PACKS</span>
          <button type="button" class="mgs-pick-btn" data-b-preset="best">✦ Curated Best-Of</button>
          <button type="button" class="mgs-choice-btn" data-b-preset="b">All 3D Concept I (B)</button>
          <button type="button" class="mgs-choice-btn" data-b-preset="c">All 3D Concept II (C)</button>
          <button type="button" class="mgs-choice-btn" data-b-preset="a">All Playable Layouts (A)</button>
          <button type="button" class="mgs-choice-btn" data-b-preset="d">All 2D Sci Labs (D)</button>
          <button type="button" class="mgs-choice-btn" data-b-preset="clear">↺ Clear</button>
        </div>
        <div class="mgs-board-groups">
          ${groupStats
            .map(({ title, items }) => `
              <section class="mgs-board-group">
                <h3>${title}</h3>
                ${items
                  .map((item) => {
                    const picked = picks[item.id]?.choice;
                    return `
                    <div class="mgs-board-row ${item.id === activeId ? 'is-current' : ''}">
                      <div class="mgs-board-meta">
                        <code>${item.code}</code>
                        <strong>${item.title}</strong>
                      </div>
                      <div class="mgs-board-pills">
                        ${item.choices
                          .map(
                            (ch) => `
                          <button type="button" class="mgs-board-pill ${picked === ch.key ? 'is-picked' : ''}"
                            data-b-jump="${item.id}:${ch.key}" title="${ch.name} (${ch.dimension}) — ${ch.summary}">
                            <b>${ch.badge}</b><span>${ch.key === '0' ? 'Orig' : ch.key === 'a' ? 'Layout' : ch.key === 'b' ? '3D I' : ch.key === 'c' ? '3D II' : '2D Lab'}</span>
                          </button>`
                          )
                          .join('')}
                      </div>
                    </div>`;
                  })
                  .join('')}
              </section>`)
            .join('')}
        </div>
      </div>
    `;

    this.modalEl.querySelector<HTMLButtonElement>('[data-b-close]')!.onclick = () => this.close();
    this.modalEl.querySelector<HTMLButtonElement>('[data-b-tab-single]')!.onclick = () => { this.tab = 'single'; this.render(); };
    const pushBtn = this.modalEl.querySelector<HTMLButtonElement>('[data-b-push-feedback]')!;
    pushBtn.onclick = () => {
      this.pushPicksToFeedback();
      pushBtn.textContent = '✓ Synced to Feedback!';
      if (this.syncTimer !== null) window.clearTimeout(this.syncTimer);
      this.syncTimer = window.setTimeout(() => {
        this.syncTimer = null;
        if (pushBtn.isConnected) pushBtn.textContent = PUSH_FEEDBACK_LABEL;
      }, 1800);
    };
    this.modalEl.querySelector<HTMLButtonElement>('[data-b-export]')!.onclick = () => {
      const blob = new Blob([exportMinigameViewsMarkdown(this.cb.getPicks())], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'instance-1419-minigame-views-picks.md'; a.click();
      URL.revokeObjectURL(url);
    };
    this.modalEl.querySelectorAll<HTMLButtonElement>('[data-b-preset]').forEach((b) => {
      b.onclick = () => {
        this.cb.onApplyPreset(b.dataset.bPreset as 'best' | 'a' | 'b' | 'c' | 'd' | 'clear');
        this.render();
      };
    });
    this.modalEl.querySelectorAll<HTMLButtonElement>('[data-b-jump]').forEach((b) => {
      b.onclick = () => {
        const [id, ch] = (b.dataset.bJump ?? '').split(':');
        if (!id || !ch) return;
        this.close();
        this.cb.onPreviewInstrument(id, ch as MinigameViewChoice);
      };
    });
  }

  private pushPicksToFeedback(): void {
    const picks = this.cb.getPicks();
    const pickedCount = MINIGAME_VIEW_CATALOG.filter((item) => Boolean(picks[item.id]?.choice)).length;
    const useRecommended = pickedCount === 0;
    const choiceCounts: Record<MinigameViewChoice, number> = { '0': 0, hybrid: 0, a: 0, b: 0, c: 0, d: 0 };
    const groupSegments: string[] = [];
    const groupCountParts: string[] = [];

    for (const grp of GROUPS) {
      const items = MINIGAME_VIEW_CATALOG.filter((e) => e.group === grp);
      const pickedLines: string[] = [];
      for (const item of items) {
        const rec = picks[item.id];
        const choiceKey = useRecommended ? RECOMMENDED_MIX_PICKS[item.id] : rec?.choice;
        if (!choiceKey) continue;
        choiceCounts[choiceKey] += 1;
        const spec = item.choices.find((c) => c.key === choiceKey);
        const shellTag = !useRecommended && rec?.shell ? ` [shell:${rec.shell}]` : '';
        const noteTag = !useRecommended && rec?.note?.trim() ? ` "${rec.note.trim()}"` : '';
        pickedLines.push(`${item.code} ${item.title}→${spec?.badge ?? choiceKey.toUpperCase()} (${spec?.name ?? choiceKey})${shellTag}${noteTag}`);
      }
      groupCountParts.push(`${GROUP_META[grp].short}:${pickedLines.length}/${items.length}`);
      if (pickedLines.length > 0) groupSegments.push(`${GROUP_META[grp].short}: ${pickedLines.join('; ')}`);
    }

    const activeTotal = useRecommended ? MINIGAME_VIEW_CATALOG.length : pickedCount;
    const mixSummary = (['0', 'a', 'b', 'c', 'd'] as const)
      .filter((k) => choiceCounts[k] > 0)
      .map((k) => `${k.toUpperCase()}×${choiceCounts[k]}`)
      .join(' ');
    const sourceLabel = useRecommended ? 'Recommended Mix (fallback)' : `Director Picks (${activeTotal}/${MINIGAME_VIEW_CATALOG.length})`;

    addFreeformFeedback({
      studio: 'minigame',
      title: useRecommended
        ? `Minigame Cherry-Picks · Recommended Mix (${activeTotal}/${MINIGAME_VIEW_CATALOG.length})`
        : `Minigame Cherry-Picks (${activeTotal}/${MINIGAME_VIEW_CATALOG.length} picked)`,
      stateSummary: `${sourceLabel} · Mix: ${mixSummary} · ${groupCountParts.join(', ')}`,
      verdict: 'keep',
      tags: ['UI/Layout', 'Gameplay Feel'],
      note: groupSegments.join(' | '),
      deepLink: '?minigamestudio=1',
    });
  }

  dispose(): void {
    if (this.syncTimer !== null) { window.clearTimeout(this.syncTimer); this.syncTimer = null; }
    this.modalEl.remove();
  }
}
