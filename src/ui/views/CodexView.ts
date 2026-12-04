import anomaliesData from '../../content/anomalies.json';
import uiCopy from '../../content/ui_copy.json';
import type { AudioEngine } from '../../engine/AudioEngine';
import {
  CodexEngine,
  type CodexCategoryId,
  type CodexSnapshot,
  type ResolvedCodexEntry,
} from '../../engine/CodexEngine';
import type { GameState, StateStore } from '../../engine/StateStore';
import { getInstrumentSchematic } from '../InstrumentSchematics';

const ASTRO_PLATE_URLS = import.meta.glob<string>('../../../assets/astro/*.webp', {
  eager: true,
  import: 'default',
});

const LEGACY_CATEGORY_MAP: Record<string, CodexCategoryId> = {
  celestial: 'systems',
  evidence: 'world',
  instances: 'world',
};

function normalizeCategoryId(raw?: string): CodexCategoryId | undefined {
  if (!raw) return undefined;
  if (raw === 'systems' || raw === 'instruments' || raw === 'world') return raw;
  return LEGACY_CATEGORY_MAP[raw];
}

function resolvePlateUrl(plateAsset?: string): string | null {
  if (!plateAsset) return null;
  const filename = plateAsset.split('/').pop();
  if (!filename) return null;
  for (const [key, url] of Object.entries(ASTRO_PLATE_URLS)) {
    if (key.endsWith(`/${filename}`)) return url;
  }
  return null;
}

function getInstrumentSchematicHtml(instrumentId: string): string {
  return getInstrumentSchematic(instrumentId).svg;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderParagraphs(body: string): string {
  return body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');
}

export interface CodexViewCallbacks {
  onFocusTarget: (targetId: string) => void;
  onLaunchCapstone: () => void;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Wake-World Survey Codex / Editorial Archive.
 * Strictly available in Wake World (waking_3d) — never in dream_2d.
 * Presents 3 calm editorial sections: Star Systems, Instruments & Physics, and World & Program.
 */
export class CodexView {
  private readonly root: HTMLElement;
  private readonly store: StateStore;
  private readonly audio: AudioEngine;
  private readonly codex: CodexEngine;
  private readonly callbacks: CodexViewCallbacks;

  private activeCategory: CodexCategoryId = 'systems';
  private selectedEntryId: string | null = null;
  private openState = false;
  private lastSnapshot: CodexSnapshot | null = null;

  constructor(
    root: HTMLElement,
    store: StateStore,
    audio: AudioEngine,
    codex: CodexEngine,
    callbacks: CodexViewCallbacks
  ) {
    this.root = root;
    this.store = store;
    this.audio = audio;
    this.codex = codex;
    this.callbacks = callbacks;

    this.renderShell();
    this.bindEvents();
  }

  isOpen(): boolean {
    return this.openState;
  }

  open(category?: CodexCategoryId | string, entryId?: string): void {
    const state = this.store.getState();
    // Strictly Wake-World only — never open inside 2D Dream Cache
    if (state.mode === 'dream_2d') return;

    const normalizedCat = normalizeCategoryId(category);
    if (normalizedCat) this.activeCategory = normalizedCat;
    if (entryId) this.selectedEntryId = entryId;
    this.openState = true;

    const overlay = this.root.querySelector<HTMLElement>('#codex-overlay');
    if (overlay) {
      overlay.classList.remove('hidden');
    }
    this.syncState(state);
    this.callbacks.onOpenChange?.(true);
  }

  close(): void {
    if (!this.openState) return;
    this.openState = false;
    this.root.querySelector<HTMLElement>('#codex-overlay')?.classList.add('hidden');
    this.callbacks.onOpenChange?.(false);
  }

  toggle(): void {
    if (this.openState) this.close();
    else this.open();
  }

  syncState(state: GameState): CodexSnapshot {
    // Auto-close immediately if entering 2D Dream View
    if (state.mode === 'dream_2d' && this.openState) {
      this.close();
    }

    const snap = this.codex.resolve(state);
    this.lastSnapshot = snap;

    if (this.openState) {
      this.renderContent(snap, state);
    }

    return snap;
  }

  private renderShell(): void {
    const stage = this.root.querySelector<HTMLElement>('.stage');
    if (!stage) return;

    stage.querySelector('#codex-overlay')?.remove();

    const copy = uiCopy.codex;
    const overlay = document.createElement('div');
    overlay.id = 'codex-overlay';
    overlay.className = 'modal-veil hidden';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', copy.title);

    overlay.innerHTML = `
      <div class="modal-glass codex-modal">
        <header class="modal-header">
          <div class="modal-title-block">
            <span class="modal-eyebrow">${escapeHtml(copy.eyebrow)}</span>
            <h2 class="modal-title">${escapeHtml(copy.title)}</h2>
          </div>
          <div class="codex-header-meta">
            <span class="codex-progress-pill" id="codex-progress-pill">0 / 0 LOGS</span>
            <button class="etched-action" id="btn-codex-close" type="button">CLOSE [ESC]</button>
          </div>
        </header>

        <nav class="modal-tabs codex-tabs" id="codex-tabs" role="tablist" aria-label="Codex Categories"></nav>

        <div class="codex-workspace">
          <aside class="codex-index" id="codex-index" aria-label="Codex Entries"></aside>
          <article class="codex-detail" id="codex-detail" aria-live="polite"></article>
        </div>
      </div>
    `;

    stage.appendChild(overlay);
  }

  private bindEvents(): void {
    const overlay = this.root.querySelector<HTMLElement>('#codex-overlay');
    if (!overlay) return;

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        this.audio.playCue('tick');
        this.close();
      }
    });

    overlay.querySelector('#btn-codex-close')?.addEventListener('click', () => {
      this.audio.playCue('tick');
      this.close();
    });
  }

  private selectEntry(entry: ResolvedCodexEntry): void {
    this.selectedEntryId = entry.spec.id;
    const detailEl = this.root.querySelector<HTMLElement>('#codex-detail');
    if (detailEl) detailEl.scrollTop = 0;

    if (entry.unlocked && entry.hasUnread) {
      this.store.markCodexEntrySeen(entry.spec.id, entry.unlockedStages.length);
    } else if (this.lastSnapshot) {
      this.renderContent(this.lastSnapshot, this.store.getState());
    }
  }

  private jumpToEntry(catId: CodexCategoryId, entryId: string): void {
    this.activeCategory = catId;
    this.selectedEntryId = entryId;
    const detailEl = this.root.querySelector<HTMLElement>('#codex-detail');
    if (detailEl) detailEl.scrollTop = 0;

    const snap = this.lastSnapshot ?? this.codex.resolve(this.store.getState());
    const targetEntry = snap.entries.find(
      (e) => e.spec.category === catId && e.spec.id === entryId
    );
    if (targetEntry && targetEntry.unlocked && targetEntry.hasUnread) {
      this.store.markCodexEntrySeen(targetEntry.spec.id, targetEntry.unlockedStages.length);
    } else {
      this.renderContent(snap, this.store.getState());
    }
  }

  private renderContent(snap: CodexSnapshot, state: GameState): void {
    const overlay = this.root.querySelector<HTMLElement>('#codex-overlay');
    if (!overlay) return;

    const totalTargets = anomaliesData.anomalies.length;
    const decodedCount = state.decodedMinigameTargets.length;
    const pill = overlay.querySelector<HTMLElement>('#codex-progress-pill');
    if (pill) {
      pill.textContent = `${decodedCount} / ${totalTargets} SURVEYED`;
    }

    // 1. Category Tabs (3 sections: Star Systems, Instruments & Physics, World & Program)
    const tabsEl = overlay.querySelector<HTMLElement>('#codex-tabs');
    if (tabsEl) {
      tabsEl.innerHTML = snap.categories
        .map((cat) => {
          const catEntries = snap.entries.filter((e) => e.spec.category === cat.id && e.unlocked);
          const unreadInCat = catEntries.filter((e) => e.hasUnread).length;
          const active = cat.id === this.activeCategory;
          const badge =
            unreadInCat > 0 ? `<span class="codex-tab-badge">${unreadInCat}</span>` : '';
          return `
            <button
              class="modal-tab ${active ? 'active' : ''}"
              data-codex-cat="${cat.id}"
              role="tab"
              aria-selected="${active}"
              type="button"
            >
              <span>${escapeHtml(cat.label)}</span>
              ${badge}
            </button>
          `;
        })
        .join('');

      tabsEl.querySelectorAll<HTMLButtonElement>('[data-codex-cat]').forEach((btn) => {
        btn.addEventListener('mouseenter', () => this.audio.playHoverTick());
        btn.addEventListener('click', () => {
          this.audio.playCue('tick');
          const nextCat = btn.dataset.codexCat as CodexCategoryId;
          this.activeCategory = nextCat;
          const firstInCat = snap.entries.find(
            (e) => e.spec.category === nextCat && e.unlocked
          );
          this.selectedEntryId = firstInCat?.spec.id ?? null;
          const detailEl = overlay.querySelector<HTMLElement>('#codex-detail');
          if (detailEl) detailEl.scrollTop = 0;

          if (firstInCat && firstInCat.hasUnread) {
            this.store.markCodexEntrySeen(firstInCat.spec.id, firstInCat.unlockedStages.length);
          } else {
            this.renderContent(snap, this.store.getState());
          }
        });
      });
    }

    // 2. Streamlined Left Reading List (only unlocked entries so Shift 1-2 spoiler floor holds)
    const allCategoryEntries = snap.entries.filter((e) => e.spec.category === this.activeCategory);
    const unlockedEntries = allCategoryEntries.filter((e) => e.unlocked);
    const lockedCount = allCategoryEntries.length - unlockedEntries.length;

    let selected =
      unlockedEntries.find((e) => e.spec.id === this.selectedEntryId) ??
      unlockedEntries[0] ??
      null;

    if (selected) {
      this.selectedEntryId = selected.spec.id;
      const prevSeen = state.codexSeenStages[selected.spec.id] ?? 0;
      if (selected.unlockedStages.length > prevSeen) {
        const entryId = selected.spec.id;
        const stageCount = selected.unlockedStages.length;
        queueMicrotask(() => {
          if (this.openState && this.selectedEntryId === entryId) {
            this.store.markCodexEntrySeen(entryId, stageCount);
          }
        });
      }
    } else {
      this.selectedEntryId = null;
    }

    const indexEl = overlay.querySelector<HTMLElement>('#codex-index');
    if (indexEl) {
      const catMeta = snap.categories.find((c) => c.id === this.activeCategory);
      const introHtml = catMeta
        ? `<p class="codex-cat-desc">${escapeHtml(catMeta.description)}</p>`
        : '';

      const listHtml = unlockedEntries
        .map((entry) => {
          const isSelected = selected?.spec.id === entry.spec.id;
          const unreadDot = entry.hasUnread
            ? '<span class="codex-item-dot" aria-label="Unread update"></span>'
            : '';
          return `
            <button
              class="codex-index-item ${isSelected ? 'active' : ''}"
              data-codex-entry="${escapeHtml(entry.spec.id)}"
              type="button"
            >
              <span class="codex-item-row">
                <strong class="codex-item-title">${escapeHtml(entry.spec.title)}</strong>
                ${unreadDot}
              </span>
              <span class="codex-item-sub">${escapeHtml(entry.spec.subtitle)}</span>
            </button>
          `;
        })
        .join('');

      const pendingLabel =
        this.activeCategory === 'systems'
          ? snap.uiLabels.awaitingSurveyLabel
          : this.activeCategory === 'instruments'
            ? snap.uiLabels.awaitingCalibrationLabel
            : '';
      const pendingHtml =
        lockedCount > 0 && pendingLabel
          ? `<p class="codex-index-pending">${lockedCount} ${escapeHtml(pendingLabel)}</p>`
          : '';

      indexEl.innerHTML =
        introHtml + `<div class="codex-index-list">${listHtml}</div>` + pendingHtml;

      indexEl.querySelectorAll<HTMLButtonElement>('[data-codex-entry]').forEach((btn) => {
        btn.addEventListener('mouseenter', () => this.audio.playHoverTick());
        btn.addEventListener('click', () => {
          const targetEntry = unlockedEntries.find((e) => e.spec.id === btn.dataset.codexEntry);
          if (targetEntry) {
            this.audio.playCue('choice');
            this.selectEntry(targetEntry);
          }
        });
      });
    }

    // 3. Single-Column Editorial Article Reader
    const detailEl = overlay.querySelector<HTMLElement>('#codex-detail');
    if (detailEl) {
      if (selected) {
        detailEl.innerHTML = this.renderDetailHtml(selected, snap, state);
        this.bindDetailActions(detailEl, selected);
      } else {
        const emptyMsg =
          this.activeCategory === 'systems'
            ? snap.uiLabels.emptySystems
            : this.activeCategory === 'instruments'
              ? snap.uiLabels.emptyInstruments
              : snap.uiLabels.emptyWorld;
        detailEl.innerHTML = `<div class="codex-article"><p class="codex-empty-state">${escapeHtml(emptyMsg)}</p></div>`;
      }
    }
  }

  private renderDetailHtml(
    entry: ResolvedCodexEntry,
    snap: CodexSnapshot,
    state: GameState
  ): string {
    const eyebrow = entry.spec.eyebrow ?? entry.spec.code;

    let heroHtml = '';
    if (entry.spec.category === 'instruments' && entry.spec.instrumentId) {
      heroHtml = `
        <figure class="codex-hero-schematic">
          ${getInstrumentSchematicHtml(entry.spec.instrumentId)}
          ${entry.spec.warmthNote ? `<figcaption>${escapeHtml(entry.spec.warmthNote)}</figcaption>` : ''}
        </figure>
      `;
    } else {
      const plateUrl = resolvePlateUrl(entry.spec.plateAsset);
      if (plateUrl) {
        heroHtml = `
          <figure class="codex-hero-plate">
            <img class="codex-plate-img" src="${plateUrl}" alt="${escapeHtml(entry.spec.title)}" decoding="sync" />
            ${entry.spec.plateCaption ? `<figcaption>${escapeHtml(entry.spec.plateCaption)}</figcaption>` : ''}
          </figure>
        `;
      }
    }

    const bodySectionsHtml = entry.unlockedStages
      .map((stage, idx) => {
        const divider = idx > 0 ? '<hr class="codex-divider" />' : '';
        const freshMarker = stage.isNew ? '<span class="codex-fresh-dot" title="New"></span>' : '';
        return `
          ${divider}
          <section class="codex-article-section ${stage.isNew ? 'is-fresh' : ''}">
            <h3 class="codex-section-heading">${escapeHtml(stage.heading)}${freshMarker}</h3>
            ${renderParagraphs(stage.body)}
          </section>
        `;
      })
      .join('');

    const moreHintHtml = entry.hasMoreStages
      ? `<p class="codex-more-hint">${escapeHtml(entry.spec.nextHint ?? snap.uiLabels.moreRevisionsHint)}</p>`
      : '';

    let horizonDossierHtml = '';
    if (entry.spec.id === 'horizon_enclosure') {
      const canCapstone = state.shift >= 5 || state.proofDossier.length >= 4;
      const itemsHtml =
        state.proofDossier.length > 0
          ? `<ul class="codex-dossier-list">
              ${state.proofDossier
                .map(
                  (item) => `
                <li>
                  <span class="codex-dossier-code">[${escapeHtml(item.instrumentCode)}]</span>
                  <strong>${escapeHtml(item.title)}</strong>
                  <span class="codex-dossier-text">${escapeHtml(item.snippet || item.principle)}</span>
                </li>
              `
                )
                .join('')}
            </ul>`
          : `<p class="codex-dossier-empty">${escapeHtml(uiCopy.codex.emptyProofHint)}</p>`;

      const capstoneBtn = canCapstone
        ? `<div class="codex-capstone-row"><button class="etched-action amber" id="btn-codex-capstone" type="button">COMPOSE SHIFT-6 CARRIER (SIG-06) ▸</button></div>`
        : '';

      horizonDossierHtml = `
        <hr class="codex-divider" />
        <section class="codex-article-section" aria-label="${escapeHtml(snap.uiLabels.proofSummaryHeading)}">
          <h3 class="codex-section-heading">${escapeHtml(snap.uiLabels.proofSummaryHeading)} · ${state.proofDossier.length}/${anomaliesData.anomalies.length}</h3>
          ${itemsHtml}
          ${capstoneBtn}
        </section>
      `;
    }

    const marginaliaHtml =
      entry.spec.category === 'world'
        ? `
          <blockquote class="codex-annotation band-${entry.annotationBand}">
            <p>“${escapeHtml(entry.annotationText)}”</p>
          </blockquote>
        `
        : '';

    let crosslinksHtml = '';
    if (entry.spec.category === 'systems') {
      const inst = entry.linkedInstrument;
      const instBtn = inst
        ? `<button class="codex-crosslink-btn" data-codex-jump-cat="instruments" data-codex-jump-entry="${escapeHtml(inst.id)}" type="button">${escapeHtml(snap.uiLabels.instrumentLinkPrefix)} ${escapeHtml(inst.code)} · ${escapeHtml(inst.title)} →</button>`
        : '';
      const focusBtn =
        entry.spec.targetId && state.mode === 'waking_3d'
          ? `<button class="etched-action amber" id="btn-codex-focus-target" type="button">${
              state.scannedAnomalyIds.includes(entry.spec.targetId)
                ? 'CALIBRATE INSTRUMENT ▸'
                : 'SLEW TELESCOPE TO BEARING ▸'
            }</button>`
          : '';
      if (instBtn || focusBtn) {
        crosslinksHtml = `<footer class="codex-crosslinks">${instBtn}${focusBtn}</footer>`;
      }
    } else if (entry.spec.category === 'instruments' && entry.linkedSystems.length > 0) {
      crosslinksHtml = `
        <footer class="codex-crosslinks is-column">
          <span class="codex-crosslink-label">${escapeHtml(snap.uiLabels.linkedSystemsHeading)}</span>
          <div class="codex-crosslink-chips">
            ${entry.linkedSystems
              .map(
                (sys) => `
              <button class="codex-crosslink-chip" data-codex-jump-cat="systems" data-codex-jump-entry="${escapeHtml(sys.id)}" type="button">
                ${escapeHtml(sys.label)} · ${escapeHtml(sys.code)} →
              </button>
            `
              )
              .join('')}
          </div>
        </footer>
      `;
    }

    return `
      <div class="codex-article">
        <header class="codex-article-head">
          <span class="codex-article-eyebrow">${escapeHtml(eyebrow)}</span>
          <h2 class="codex-article-title">${escapeHtml(entry.spec.title)}</h2>
          <p class="codex-article-subtitle">${escapeHtml(entry.spec.subtitle)}</p>
        </header>

        ${heroHtml}

        <div class="codex-article-body">
          ${bodySectionsHtml}
        </div>

        ${horizonDossierHtml}
        ${moreHintHtml}
        ${marginaliaHtml}
        ${crosslinksHtml}
      </div>
    `;
  }

  private bindDetailActions(detailEl: HTMLElement, entry: ResolvedCodexEntry): void {
    detailEl.querySelector('#btn-codex-focus-target')?.addEventListener('click', () => {
      if (!entry.spec.targetId) return;
      this.audio.playCue('slew');
      this.close();
      this.callbacks.onFocusTarget(entry.spec.targetId);
    });

    detailEl.querySelector('#btn-codex-capstone')?.addEventListener('click', () => {
      this.audio.playCue('choice');
      this.close();
      this.callbacks.onLaunchCapstone();
    });

    detailEl
      .querySelectorAll<HTMLButtonElement>('[data-codex-jump-cat][data-codex-jump-entry]')
      .forEach((btn) => {
        btn.addEventListener('mouseenter', () => this.audio.playHoverTick());
        btn.addEventListener('click', () => {
          const cat = btn.dataset.codexJumpCat as CodexCategoryId;
          const targetId = btn.dataset.codexJumpEntry;
          if (!cat || !targetId) return;
          this.audio.playCue('choice');
          this.jumpToEntry(cat, targetId);
        });
      });
  }
}
