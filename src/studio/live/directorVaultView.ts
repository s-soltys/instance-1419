import { escapeTuneHtml } from './liveTunePanelView';
import {
  VAULT_CATEGORIES,
  VISUAL_VAULT_CATALOG,
  type ResolvedVaultEntry,
  type VaultCategory,
  type VaultFilter,
} from './visualVault';

export interface VaultViewState {
  filter: VaultFilter;
  entries: readonly ResolvedVaultEntry[];
  parkedCount: number;
  activeSceneId: string;
  activeSceneLabel: string;
  editingNoteId: string | null;
}

export function renderVisualVaultHtml(state: VaultViewState): string {
  const { filter, entries, parkedCount, activeSceneLabel, editingNoteId } = state;
  const totalCount = VISUAL_VAULT_CATALOG.length;

  const modeTabs = `
    <div class="ds-vault-modes" role="tablist" aria-label="Vault filter mode">
      <button type="button" class="ds-seg-btn ${filter.mode === 'parked' ? 'is-active' : ''}" data-vault-mode="parked">
        Parked (${parkedCount})
      </button>
      <button type="button" class="ds-seg-btn ${filter.mode === 'all' ? 'is-active' : ''}" data-vault-mode="all">
        All (${totalCount})
      </button>
    </div>`;

  const catChips = `
    <div class="ds-vault-cats" role="group" aria-label="Vault categories">
      <button type="button" class="ds-chip ${!filter.category || filter.category === 'all' ? 'is-active' : ''}" data-vault-cat="all">All</button>
      ${VAULT_CATEGORIES.map((c) => {
        const active = filter.category === (c.id as VaultCategory);
        return `<button type="button" class="ds-chip ${active ? 'is-active' : ''}" data-vault-cat="${c.id}">${escapeTuneHtml(c.label)}</button>`;
      }).join('')}
    </div>`;

  const listHtml = entries.length === 0
    ? `<div class="ds-empty-box">
        ${filter.mode === 'parked'
          ? 'No parked effects yet. Preview any non-default visual on a minigame or scene and click <strong>Park in Vault</strong> to unassign it for later reuse.'
          : 'No visual effects match this filter.'}
      </div>`
    : entries.slice(0, 80).map((entry) => {
        const { item, status, note } = entry;
        const isParked = status === 'parked';
        const isEditing = editingNoteId === item.id;
        return `<article class="ds-vault-card ${isParked ? 'is-parked' : ''}" data-vault-card="${escapeTuneHtml(item.id)}">
          <div class="ds-vault-card-head">
            <span class="ds-vault-badge">${escapeTuneHtml(item.dimensionBadge)}</span>
            <span class="ds-vault-status ${isParked ? 'is-parked' : 'is-assigned'}">${isParked ? 'PARKED' : 'ASSIGNED'}</span>
          </div>
          <div class="ds-vault-title">${escapeTuneHtml(item.label)}</div>
          <div class="ds-vault-origin">${isParked ? 'Unassigned from' : 'From'} ${escapeTuneHtml(item.originLabel)}</div>
          ${note.trim() && !isEditing ? `<div class="ds-vault-note">${escapeTuneHtml(note.trim())}</div>` : ''}
          ${isEditing
            ? `<div class="ds-vault-note-edit">
                <textarea class="ds-textarea" rows="2" data-vault-note-input="${escapeTuneHtml(item.id)}" placeholder="Why parked / where it could fit…">${escapeTuneHtml(note)}</textarea>
                <div class="ds-vault-acts">
                  <button type="button" class="ds-mini-btn is-primary" data-vault-note-save="${escapeTuneHtml(item.id)}">Save note</button>
                  <button type="button" class="ds-mini-btn" data-vault-note-cancel="${escapeTuneHtml(item.id)}">Cancel</button>
                </div>
              </div>`
            : `<div class="ds-vault-acts">
                <button type="button" class="ds-mini-btn" data-vault-preview="${escapeTuneHtml(item.id)}" title="Preview in viewport">Preview</button>
                <button type="button" class="ds-mini-btn is-gold" data-vault-assign="${escapeTuneHtml(item.id)}" title="Assign to ${escapeTuneHtml(activeSceneLabel)}">Assign here</button>
                ${isParked
                  ? `<button type="button" class="ds-mini-btn" data-vault-restore="${escapeTuneHtml(item.id)}" title="Restore to origin">Restore</button>`
                  : `<button type="button" class="ds-mini-btn" data-vault-park="${escapeTuneHtml(item.id)}" title="Park in vault">Park</button>`}
                <button type="button" class="ds-mini-btn" data-vault-note-edit="${escapeTuneHtml(item.id)}" title="Edit vault note">Note</button>
              </div>`}
        </article>`;
      }).join('');

  const truncMsg = entries.length > 80
    ? `<div class="ds-vault-trunc">Showing first 80 of ${entries.length}. Narrow with search or category chips.</div>`
    : '';

  return `<div class="ds-vault-wrap">
    <div class="ds-vault-intro">Freeform registry for cool effects that don’t fit their current game yet.</div>
    ${modeTabs}
    <input type="search" class="ds-search" data-vault-search placeholder="Search effects, shaders, stages…" value="${escapeTuneHtml(filter.query ?? '')}" aria-label="Search visual vault" />
    ${catChips}
    <div class="ds-vault-list">${listHtml}${truncMsg}</div>
  </div>`;
}
