import { isDirection, directionInfo } from '../minigames/views/instrumentVariants';
import { instrumentDetails } from '../minigames/views/minigameViewCatalog';
import type { FeedbackNoteRecord } from '../../engine/feedback/types';
import type { LiveSectionContext } from './liveGameDetector';
import {
  formatFineTuneValue,
  LOOK_FIELDS,
  visibleFineTuneControls,
  visibleLookFields,
  type FineTuneControlSpec,
  type LiveTuneConfig,
  type LookFieldKey,
} from './liveGameLooks';
import { LIVE_AREAS, type LiveAreaId, type LiveSceneSpec } from './liveSceneCatalog';
import { escapeTuneHtml } from './liveTunePanelView';
import type { VisualVaultItem } from './visualVault';

export type StudioLod = 'cinema' | 'director' | 'qa';
export type StudioFrameMode = 'macbook' | '16x9' | 'phone';
export type StudioRailTab = 'scenes' | 'vault';

export interface TopBarState {
  lod: StudioLod;
  frameMode: StudioFrameMode;
  previewIsolated: boolean;
  railOpen: boolean;
  railTab: StudioRailTab;
  parkedCount: number;
  queueCount: number;
  queueOpen: boolean;
}

export function renderTopBarHtml(state: TopBarState): string {
  const lodBtn = (id: StudioLod, label: string) =>
    `<button type="button" class="ds-seg-btn ${state.lod === id ? 'is-active' : ''}" data-ds-lod="${id}" aria-pressed="${state.lod === id}">${label}</button>`;
  const frameBtn = (id: StudioFrameMode, label: string) =>
    `<button type="button" class="ds-seg-btn ${state.frameMode === id ? 'is-active' : ''}" data-ds-frame-mode="${id}" aria-pressed="${state.frameMode === id}">${label}</button>`;

  return `
    <div class="ds-top-left">
      <button type="button" class="ds-icon-toggle" data-ds-toggle-rail aria-pressed="${state.railOpen}" title="Toggle scene browser">☰</button>
      <span class="ds-brand">Director Studio</span>
      <button type="button" class="ds-iso-pill ${state.previewIsolated ? 'is-isolated' : 'is-live'}" data-ds-toggle-isolated aria-pressed="${state.previewIsolated}" title="Toggle isolated preview save (keeps real player save untouched)">
        ${state.previewIsolated ? 'Preview Save · Isolated' : 'Preview Save · Live'}
      </button>
    </div>
    <div class="ds-top-center">
      <div class="ds-seg" role="group" aria-label="Studio detail level">
        ${lodBtn('cinema', '1 · Cinema')}
        ${lodBtn('director', '2 · Director')}
        ${lodBtn('qa', '3 · Deep QA')}
      </div>
      <div class="ds-seg ds-frame-seg" role="group" aria-label="Viewport framing">
        ${frameBtn('macbook', 'MacBook')}
        ${frameBtn('16x9', '16:9')}
        ${frameBtn('phone', 'Phone')}
      </div>
    </div>
    <div class="ds-top-right">
      <button type="button" class="ds-top-btn ${state.railOpen && state.railTab === 'vault' ? 'is-active' : ''}" data-ds-open-vault>
        Vault · ${state.parkedCount}
      </button>
      <button type="button" class="ds-top-btn is-gold ${state.queueOpen ? 'is-active' : ''}" data-ds-toggle-queue aria-pressed="${state.queueOpen}">
        Review · ${state.queueCount}
      </button>
      <button type="button" class="ds-top-btn" data-ds-lod="cinema" title="Collapse to full-screen game (Shift+T)">Hide</button>
    </div>
  `;
}

export interface SceneRailState {
  activeSceneId: string;
  searchQuery: string;
  expandedAreas: ReadonlySet<LiveAreaId>;
  recordedSceneIds: ReadonlySet<string>;
  parkedCountByScene: (sceneId: string) => number;
}

export function renderSceneTreeHtml(state: SceneRailState): string {
  const q = state.searchQuery.trim().toLowerCase();
  const blocks = LIVE_AREAS.map((area) => {
    const matchedScenes = q
      ? area.scenes.filter((s) => `${s.label} ${s.shortLabel} ${s.groupLabel ?? ''} ${area.title}`.toLowerCase().includes(q))
      : area.scenes;
    if (q && matchedScenes.length === 0) return '';
    const isOpen = q.length > 0 || state.expandedAreas.has(area.id);
    const recInArea = area.scenes.filter((s) => state.recordedSceneIds.has(s.id)).length;
    const rows = isOpen
      ? `<div class="ds-tree-items">${matchedScenes.map((scene: LiveSceneSpec) => {
          const isActive = scene.id === state.activeSceneId;
          const isRecorded = state.recordedSceneIds.has(scene.id);
          const parked = state.parkedCountByScene(scene.id);
          return `<button type="button" class="ds-tree-item ${isActive ? 'is-active' : ''}" data-ds-jump-scene="${escapeTuneHtml(scene.id)}" aria-current="${isActive ? 'true' : 'false'}">
            <span class="ds-tree-dot">${isRecorded ? '✓' : '·'}</span>
            <span class="ds-tree-label">${escapeTuneHtml(scene.shortLabel)}</span>
            ${parked > 0 ? `<span class="ds-tree-parked" title="${parked} parked effect(s)">${parked}P</span>` : ''}
          </button>`;
        }).join('')}</div>`
      : '';
    return `<div class="ds-tree-group">
      <button type="button" class="ds-tree-head" data-ds-toggle-area="${area.id}" aria-expanded="${isOpen}">
        <span class="ds-tree-caret">${isOpen ? '▾' : '▸'}</span>
        <span class="ds-tree-title">${escapeTuneHtml(area.shortLabel)}</span>
        ${recInArea > 0 ? `<span class="ds-tree-count">${recInArea}</span>` : ''}
      </button>
      ${rows}
    </div>`;
  }).join('');

  return `<div class="ds-scenes-wrap">
    <input type="search" class="ds-search" data-ds-scene-search placeholder="Jump to scene…" value="${escapeTuneHtml(state.searchQuery)}" aria-label="Jump to scene" />
    <div class="ds-tree-list">${blocks || '<div class="ds-empty-box">No scenes match.</div>'}</div>
  </div>`;
}

export interface TransportState {
  statusKind: 'live' | 'preview' | 'recorded';
  statusText: string;
  sceneLabel: string;
  frameReadout: string;
  canCompare: boolean;
  comparing: boolean;
  canReplay: boolean;
  parkableLabel: string | null;
}

export function renderTransportHtml(state: TransportState): string {
  const statusCls = state.statusKind === 'recorded' ? 'is-recorded' : state.statusKind === 'preview' ? 'is-preview' : 'is-live';
  return `
    <div class="ds-tr-left">
      <span class="ds-status-chip ${statusCls}">${escapeTuneHtml(state.statusText)}</span>
      <span class="ds-tr-scene">${escapeTuneHtml(state.sceneLabel)}</span>
      <span class="ds-tr-scale">${escapeTuneHtml(state.frameReadout)}</span>
    </div>
    <div class="ds-tr-right">
      ${state.canCompare ? `<button type="button" class="ds-tr-btn ${state.comparing ? 'is-active' : ''}" data-ds-compare title="Hold to reveal current live build">${state.comparing ? 'Showing LIVE' : 'Hold to compare'}</button>` : ''}
      ${state.canReplay ? `<button type="button" class="ds-tr-btn" data-ds-replay>↻ Replay</button>` : ''}
      ${state.parkableLabel ? `<button type="button" class="ds-tr-btn is-vault" data-ds-park-active title="Unassign & park ${escapeTuneHtml(state.parkableLabel)} in Freeform Visual Vault">Park in Vault</button>` : ''}
      <button type="button" class="ds-tr-btn" data-ds-quick-f8 title="Capture pinned screenshot note (F8)">Note (F8)</button>
    </div>
  `;
}

export interface InspectorState {
  areaTitle: string;
  sceneLabel: string;
  sceneIndex: number;
  sceneCount: number;
  ctx: LiveSectionContext;
  cfg: LiveTuneConfig;
  statusLine: string;
  statusTone: 'live' | 'preview' | 'recorded';
  looks: ReadonlyArray<{ id: string; label: string; isSelected: boolean; isRecorded: boolean; isParked: boolean; vaultId?: string }>;
  primaryFields: readonly LookFieldKey[];
  advancedFields: readonly LookFieldKey[];
  fineControls: readonly FineTuneControlSpec[];
  fieldOptionsHtml: (key: LookFieldKey) => string;
  fieldMeta?: (key: LookFieldKey) => { count: number; selectedIndex: number };
  advancedOpen: boolean;
  warmthPct: number;
  showWarmth: boolean;
  activePruned: boolean;
  showPruned: boolean;
  skyTargets: ReadonlyArray<{ id: string; label: string }>;
  showTransitions: boolean;
  noteDraft: string;
  primaryCtaLabel: string;
  hasRecordedDecision: boolean;
  recordedNoteMatches: boolean;
  parkableItem: VisualVaultItem | null;
  toast: string;
  canUndo: boolean;
}

function renderLookSelect(
  key: LookFieldKey,
  optionsHtml: string,
  meta?: { count: number; selectedIndex: number },
): string {
  const label = escapeTuneHtml(LOOK_FIELDS[key].label);
  if (meta && meta.count >= 3) {
    return `<div class="ds-field">
      <div class="ds-field-head"><span>${label}</span><small class="ds-field-count">${meta.selectedIndex + 1} / ${meta.count}</small></div>
      <div class="ds-select-row">
        <button type="button" class="ds-step-btn" data-tune-field-step="${key}:-1" aria-label="Previous ${label}">‹</button>
        <select class="ds-select" data-tune-field="${key}" data-tune-focus="field-${key}">${optionsHtml}</select>
        <button type="button" class="ds-step-btn" data-tune-field-step="${key}:1" aria-label="Next ${label}">›</button>
      </div>
    </div>`;
  }
  return `<label class="ds-field">
    <span>${label}</span>
    <select class="ds-select" data-tune-field="${key}" data-tune-focus="field-${key}">${optionsHtml}</select>
  </label>`;
}

function renderFineControl(ctrl: FineTuneControlSpec, cfg: LiveTuneConfig): string {
  const val = cfg[ctrl.key];
  if (ctrl.kind === 'range') {
    return `<div class="ds-range-row">
      <div class="ds-range-head">
        <span>${escapeTuneHtml(ctrl.label)}</span>
        <output data-tune-fine-out="${ctrl.key}">${escapeTuneHtml(formatFineTuneValue(ctrl, val))}</output>
      </div>
      <input type="range" class="ds-range" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${Number(val)}" data-tune-fine="${ctrl.key}" aria-label="${escapeTuneHtml(ctrl.label)}" />
    </div>`;
  }
  const on = Boolean(val);
  return `<button type="button" class="ds-toggle-row" data-tune-toggle="${ctrl.key}" aria-pressed="${on}">
    <span>${escapeTuneHtml(ctrl.label)}</span>
    <strong>${on ? 'On' : 'Off'}</strong>
  </button>`;
}

export function renderInspectorHtml(s: InspectorState): string {
  const view = s.cfg.minigameView;
  const detail = s.ctx.activeMinigameId && isDirection(view)
    ? directionInfo[view].label + ' · ' + instrumentDetails[s.ctx.activeMinigameId][view].summary
    : '';
  const isDreamHub = s.ctx.id === 'dream_hub';
  const dreamStageFields = s.primaryFields.filter((k) => k === 'dreamBiome');
  const dreamEffectFields = [...s.primaryFields, ...s.advancedFields].filter((k) => k !== 'dreamBiome');
  const looksHtml = s.looks.length > 0
    ? `<section class="ds-section">
        <div class="ds-sec-title">${s.ctx.id === 'minigame' ? 'Compare the live instrument' : 'Choose a look'}</div>
        <div class="ds-look-list" role="group" aria-label="Preview a look">
          ${s.looks.map((lk) => `<button type="button" class="ds-look-card ${lk.isSelected ? 'is-selected' : ''} ${lk.isParked ? 'is-parked' : ''}" data-tune-look="${escapeTuneHtml(lk.id)}" aria-pressed="${lk.isSelected}">
            <span class="ds-radio">${lk.isSelected ? '●' : '○'}</span>
            <span class="ds-look-name">${escapeTuneHtml(lk.label)}</span>
            ${lk.isRecorded ? '<span class="ds-badge is-rec">Recorded</span>' : lk.isParked ? '<span class="ds-badge is-parked">Parked</span>' : ''}
          </button>`).join('')}
        </div>
        ${detail ? `<div class="ds-foot-hint">${escapeTuneHtml(detail)}</div>` : ''}
      </section>`
    : '';

  let controlsHtml = '';
  if (isDreamHub) {
    controlsHtml = `
      <section class="ds-section">
        <div class="ds-sec-title">Stage · 3D World</div>
        ${dreamStageFields.map((k) => renderLookSelect(k, s.fieldOptionsHtml(k), s.fieldMeta?.(k))).join('')}
      </section>
      <section class="ds-section">
        <div class="ds-sec-title">Effects Pipeline <small>(Decoupled)</small></div>
        ${dreamEffectFields.map((k) => renderLookSelect(k, s.fieldOptionsHtml(k), s.fieldMeta?.(k))).join('')}
        ${s.fineControls.map((c) => renderFineControl(c, s.cfg)).join('')}
      </section>`;
  } else {
    const visibleAll = visibleLookFields(s.ctx.id, s.cfg, s.ctx.activeMinigameId);
    const prim = s.primaryFields.filter((k) => visibleAll.includes(k) && k !== 'minigameView' && k !== 'skyOverlay');
    const adv = s.advancedFields.filter((k) => visibleAll.includes(k));
    const fine = visibleFineTuneControls(s.ctx.id, s.cfg, s.ctx.activeMinigameId);
    if (prim.length) {
      controlsHtml += `<section class="ds-section">${prim.map((k) => renderLookSelect(k, s.fieldOptionsHtml(k), s.fieldMeta?.(k))).join('')}</section>`;
    }
    if (fine.length <= 2 && adv.length === 0 && fine.length > 0) {
      controlsHtml += `<section class="ds-section">${fine.map((c) => renderFineControl(c, s.cfg)).join('')}</section>`;
    } else if (adv.length > 0 || fine.length > 0) {
      controlsHtml += `<section class="ds-section">
        <button type="button" class="ds-collapse-btn" data-ds-toggle-adv aria-expanded="${s.advancedOpen}">
          ${s.advancedOpen ? '▾' : '▸'} Advanced controls (${adv.length + fine.length})
        </button>
        ${s.advancedOpen ? `<div class="ds-adv-body">${adv.map((k) => renderLookSelect(k, s.fieldOptionsHtml(k), s.fieldMeta?.(k))).join('')}${fine.map((c) => renderFineControl(c, s.cfg)).join('')}</div>` : ''}
      </section>`;
    }
  }

  const ctxParts: string[] = [];
  if (s.skyTargets.length) {
    ctxParts.push(`<div class="ds-field">
      <span>Slew to target</span>
      <div class="ds-select-row">
        <button type="button" class="ds-step-btn" data-tune-sky-target-step="-1" aria-label="Previous sky target">‹</button>
        <select class="ds-select" data-tune-sky-target>
          <option value="">— Choose target —</option>
          ${s.skyTargets.map((t) => `<option value="${escapeTuneHtml(t.id)}">${escapeTuneHtml(t.label)}</option>`).join('')}
        </select>
        <button type="button" class="ds-step-btn" data-tune-sky-target-step="1" aria-label="Next sky target">›</button>
      </div>
    </div>`);
  }
  if (s.showPruned) {
    ctxParts.push(`<button type="button" class="ds-toggle-row" data-tune-pruned aria-pressed="${s.activePruned}"><span>Pruned persona state</span><strong>${s.activePruned ? 'On' : 'Off'}</strong></button>`);
  }
  if (s.showTransitions) {
    ctxParts.push(`<div class="ds-chip-row">
      <button type="button" class="ds-chip" data-tune-transition="sleep_dive">▶ Sleep Dive</button>
      <button type="button" class="ds-chip" data-tune-transition="memory_crossing">▶ Memory Crossing</button>
    </div>`);
  }
  if (s.showWarmth) {
    ctxParts.push(`<div class="ds-range-row">
      <div class="ds-range-head"><span>Preview Warmth (isolated)</span><output data-tune-warmth-out>${s.warmthPct}%</output></div>
      <input type="range" class="ds-range" min="10" max="90" step="2" value="${s.warmthPct}" data-tune-warmth />
    </div>`);
  }
  const ctxHtml = ctxParts.length ? `<section class="ds-section"><div class="ds-sec-title">Scene Context</div>${ctxParts.join('')}</section>` : '';

  const toastHtml = s.toast
    ? `<div class="ds-toast" role="status">
        <span>${escapeTuneHtml(s.toast)}</span>
        ${s.canUndo ? '<button type="button" class="ds-link-btn" data-ds-undo>Undo</button>' : ''}
        <button type="button" class="ds-link-btn" data-tune-scene-step="1">Next scene →</button>
      </div>`
    : '';

  return `
    <header class="ds-insp-head">
      <div class="ds-insp-eyebrow">
        <span>${escapeTuneHtml(s.areaTitle)}</span>
        <span>${s.sceneIndex + 1} / ${s.sceneCount}</span>
      </div>
      <h2 id="live-tune-scene" class="ds-insp-title">${escapeTuneHtml(s.sceneLabel)}</h2>
      <div class="ds-insp-status is-${s.statusTone}">${escapeTuneHtml(s.statusLine)}</div>
    </header>
    <div class="ds-insp-scroll">
      ${looksHtml}
      ${controlsHtml}
      ${ctxHtml}
      <section class="ds-section">
        <label class="ds-sec-title" for="ds-note-input">What should change?</label>
        <textarea id="ds-note-input" class="ds-textarea" data-tune-scene-note rows="3" placeholder="Dictate or type feedback for this scene…">${escapeTuneHtml(s.noteDraft)}</textarea>
      </section>
      ${toastHtml}
    </div>
    <footer class="ds-insp-foot">
      <button type="button" class="ds-cta-primary" data-ds-record-decision>
        <span>${escapeTuneHtml(s.primaryCtaLabel)}</span>
        <kbd>⌘↵</kbd>
      </button>
      <div class="ds-foot-row">
        <button type="button" class="ds-cta-secondary" data-ds-add-note>Add note only</button>
        ${s.parkableItem
          ? `<button type="button" class="ds-cta-vault" data-ds-park-active title="Unassign ${escapeTuneHtml(s.parkableItem.label)} & move to Freeform Visual Vault">Park in Vault</button>`
          : ''}
      </div>
      <div class="ds-foot-hint">Saved for the agent. Current build stays unchanged.</div>
    </footer>
  `;
}

export interface QueueViewState {
  items: readonly FeedbackNoteRecord[];
  thumbUrls: ReadonlyMap<string, string>;
  workspaceAvailable: boolean;
  editingId: string | null;
  statusBanner: string;
}

export function renderReviewQueueHtml(s: QueueViewState): string {
  const ordered = [...s.items].sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
  const body = ordered.length === 0
    ? '<div class="ds-empty-box">No items in the review queue yet. Record visual decisions, park effects in the Vault, or press <strong>F8</strong> for a pinned screenshot note.</div>'
    : ordered.map((item) => {
        const dr = item.directorReview;
        const kind = dr?.kind ?? 'note';
        const badgeText = kind === 'decision' ? 'DECISION' : kind === 'vault_park' ? 'VAULT PARK' : kind === 'vault_assign' ? 'VAULT ASSIGN' : 'F8 NOTE';
        const title = dr ? dr.sceneLabel : item.context.screenSummary;
        const sub = dr ? (dr.vaultItemLabel ?? dr.lookLabel) : (item.categories.join(', ').toUpperCase() || 'NOTE');
        const thumb = s.thumbUrls.get(item.id);
        const editing = s.editingId === item.id;
        return `<article class="ds-q-card">
          <div class="ds-q-head">
            <span class="ds-q-badge is-${kind}">${badgeText}</span>
            <span class="ds-q-acts">
              ${dr?.sceneId ? `<button type="button" class="ds-mini-btn" data-ds-q-jump="${escapeTuneHtml(dr.sceneId)}" title="Open scene">↗</button>` : ''}
              <button type="button" class="ds-mini-btn" data-ds-q-edit="${escapeTuneHtml(item.id)}" title="Edit note">✎</button>
              <button type="button" class="ds-mini-btn" data-ds-q-del="${escapeTuneHtml(item.id)}" title="Delete">×</button>
            </span>
          </div>
          <div class="ds-q-body">
            ${thumb ? `<img class="ds-q-thumb" src="${thumb}" alt="Screenshot for ${escapeTuneHtml(title)}" />` : ''}
            <div class="ds-q-meta">
              <div class="ds-q-title">${escapeTuneHtml(title)}</div>
              <div class="ds-q-sub">${escapeTuneHtml(sub)}</div>
              ${editing
                ? `<div class="ds-q-edit-wrap">
                    <textarea class="ds-textarea" rows="2" data-ds-q-input="${escapeTuneHtml(item.id)}">${escapeTuneHtml(item.comment)}</textarea>
                    <div class="ds-vault-acts">
                      <button type="button" class="ds-mini-btn is-primary" data-ds-q-save="${escapeTuneHtml(item.id)}">Save</button>
                      <button type="button" class="ds-mini-btn" data-ds-q-cancel="${escapeTuneHtml(item.id)}">Cancel</button>
                    </div>
                  </div>`
                : item.comment.trim()
                  ? `<div class="ds-q-comment">${escapeTuneHtml(item.comment.trim())}</div>`
                  : ''}
            </div>
          </div>
        </article>`;
      }).join('');

  return `
    <header class="ds-insp-head ds-q-header">
      <div class="ds-insp-eyebrow">
        <span>UNIFIED REVIEW QUEUE</span>
        <button type="button" class="ds-mini-btn" data-ds-toggle-queue>Back</button>
      </div>
      <h2 id="live-tune-scene" class="ds-insp-title">${ordered.length} item${ordered.length === 1 ? '' : 's'} ready</h2>
    </header>
    <div class="ds-insp-scroll">${body}</div>
    <footer class="ds-insp-foot">
      ${s.statusBanner ? `<div class="ds-q-status" role="status">${escapeTuneHtml(s.statusBanner)}</div>` : ''}
      <button type="button" class="ds-cta-primary" data-ds-export-prompt ${ordered.length === 0 ? 'disabled' : ''}>
        Copy Prompt · ${ordered.length} item${ordered.length === 1 ? '' : 's'}
      </button>
      <div class="ds-foot-row">
        <button type="button" class="ds-cta-secondary" data-ds-export-zip ${ordered.length === 0 ? 'disabled' : ''}>Download .zip</button>
        ${s.workspaceAvailable ? `<button type="button" class="ds-cta-secondary" data-ds-export-workspace ${ordered.length === 0 ? 'disabled' : ''}>Save to Workspace</button>` : ''}
      </div>
      <div class="ds-foot-hint">Copying never clears or mutates your queue.</div>
    </footer>
  `;
}
