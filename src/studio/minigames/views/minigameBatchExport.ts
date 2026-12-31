import {
  MINIGAME_LAYOUT_SHELLS,
  MINIGAME_VIEW_CATALOG,
  exportMinigameViewsMarkdown,
  type MinigameViewPickStore,
} from './minigameViewCatalog';

function esc(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

export interface MinigameBatchModalOptions {
  picks: MinigameViewPickStore;
  onSave: () => void;
  onJump: (id: string) => void;
}

export function countUnloggedMinigames(picks: MinigameViewPickStore): number {
  return Object.values(picks).filter((r) => (r.choice || r.note?.trim()) && !r.logged).length;
}

export function openMinigameBatchModal(opts: MinigameBatchModalOptions): void {
  document.getElementById('mgs-batch-modal')?.remove();

  const overlay = document.createElement('div');
  overlay.id = 'mgs-batch-modal';
  overlay.className = 'mgs-batch-modal';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Copy selected minigame picks and notes');

  const selected = new Set<string>();
  const savedItems = () => MINIGAME_VIEW_CATALOG.filter((item) => {
    const rec = opts.picks[item.id];
    return Boolean(rec && (rec.choice || rec.note?.trim()));
  });
  for (const item of savedItems()) {
    if (!opts.picks[item.id]?.logged) selected.add(item.id);
  }

  let statusMsg = '';
  let confirmClearAll = false;
  let clearTimer: number | null = null;

  const close = () => {
    if (clearTimer !== null) window.clearTimeout(clearTimer);
    window.removeEventListener('keydown', onKey);
    overlay.remove();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
  };
  window.addEventListener('keydown', onKey);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  const render = () => {
    const items = savedItems();
    const chosenCount = items.filter((it) => selected.has(it.id)).length;
    const loggedCount = items.filter((it) => opts.picks[it.id]?.logged).length;
    overlay.innerHTML = `
      <div class="mgs-batch-sheet">
        <div class="mgs-batch-head">
          <div>
            <small>MINIGAME FEEDBACK BATCH</small>
            <h2>Copy Selected Instruments &amp; Notes</h2>
          </div>
          <button type="button" class="mgs-choice-btn" data-mb-close>Close</button>
        </div>
        ${items.length ? `
          <div class="mgs-batch-bar">
            <div class="mgs-choice-pills">
              <button type="button" class="mgs-choice-btn" data-mb-sel="new">Select new</button>
              <button type="button" class="mgs-choice-btn" data-mb-sel="all">All</button>
              <button type="button" class="mgs-choice-btn" data-mb-sel="none">Clear</button>
            </div>
            <span class="mgs-batch-count">${chosenCount} selected</span>
          </div>
          <div class="mgs-batch-list">
            ${items.map((item) => {
              const rec = opts.picks[item.id]!;
              const picked = item.choices.find((c) => c.key === rec.choice);
              const sh = rec.shell ? MINIGAME_LAYOUT_SHELLS.find((s) => s.id === rec.shell)?.label : '';
              const summary = [
                picked ? `${picked.badge} · ${picked.name}` : 'Note only',
                sh && sh !== 'Full-Bleed Zeiss' ? sh : '',
                rec.grade ? `Lens: ${rec.grade}` : '',
              ].filter(Boolean).join(' · ');
              return `<div class="mgs-batch-row">
                <label class="mgs-batch-check">
                  <input type="checkbox" data-mb-check="${item.id}" ${selected.has(item.id) ? 'checked' : ''} />
                  <span class="mgs-batch-meta">
                    <span class="mgs-batch-title">
                      <strong>${esc(item.code)} · ${esc(item.title)}</strong>
                      <span class="mgs-batch-badge ${rec.logged ? 'is-logged' : 'is-new'}">${rec.logged ? 'LOGGED' : 'NEW'}</span>
                    </span>
                    <span class="mgs-batch-sub">${esc(summary)}</span>
                    ${rec.note?.trim() ? `<span class="mgs-batch-note">${esc(rec.note.trim())}</span>` : ''}
                  </span>
                </label>
                <button type="button" class="mgs-choice-btn" data-mb-jump="${item.id}" title="Open ${esc(item.title)}">↗</button>
              </div>`;
            }).join('')}
          </div>
          <div class="mgs-batch-foot">
            <button type="button" class="mgs-pick-btn" data-mb-copy="log" ${chosenCount === 0 ? 'disabled' : ''}>
              Copy Selected (${chosenCount}) &amp; Mark Logged
            </button>
            <button type="button" class="mgs-choice-btn" data-mb-copy="keep" ${chosenCount === 0 ? 'disabled' : ''}>
              Copy Selected Only
            </button>
            <button type="button" class="mgs-choice-btn is-danger" data-mb-clear="logged" ${loggedCount === 0 ? 'disabled' : ''}>
              Clear Logged (${loggedCount})
            </button>
            ${confirmClearAll
              ? `<button type="button" class="mgs-choice-btn is-danger is-confirm" data-mb-clear="confirm-all">Confirm Clear All (${items.length})?</button>
                 <button type="button" class="mgs-choice-btn" data-mb-clear-cancel>Cancel</button>`
              : `<button type="button" class="mgs-choice-btn is-danger" data-mb-clear="all">Clear All</button>`}
            <span class="mgs-batch-status" role="status">${esc(statusMsg)}</span>
          </div>
        ` : '<p class="mgs-batch-empty">No instruments picked or commented yet. Click ☆ Pick or type a note in the bottom bar on any instrument.</p>'}
      </div>
    `;

    overlay.querySelector<HTMLButtonElement>('[data-mb-close]')?.addEventListener('click', close);
    overlay.querySelectorAll<HTMLInputElement>('[data-mb-check]').forEach((cb) => {
      cb.onchange = () => {
        if (cb.checked) selected.add(cb.dataset.mbCheck!);
        else selected.delete(cb.dataset.mbCheck!);
        render();
      };
    });
    overlay.querySelectorAll<HTMLButtonElement>('[data-mb-sel]').forEach((btn) => {
      btn.onclick = () => {
        selected.clear();
        const mode = btn.dataset.mbSel;
        for (const it of savedItems()) {
          if (mode === 'all' || (mode === 'new' && !opts.picks[it.id]?.logged)) selected.add(it.id);
        }
        render();
      };
    });
    overlay.querySelectorAll<HTMLButtonElement>('[data-mb-jump]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.mbJump!;
        close();
        opts.onJump(id);
      };
    });
    overlay.querySelector<HTMLButtonElement>('[data-mb-clear-cancel]')?.addEventListener('click', () => {
      confirmClearAll = false;
      if (clearTimer !== null) window.clearTimeout(clearTimer);
      clearTimer = null;
      render();
    });
    overlay.querySelectorAll<HTMLButtonElement>('[data-mb-clear]').forEach((btn) => {
      btn.onclick = () => {
        const mode = btn.dataset.mbClear;
        if (mode === 'logged') {
          let removed = 0;
          for (const id of Object.keys(opts.picks)) {
            if (opts.picks[id]?.logged) {
              delete opts.picks[id];
              selected.delete(id);
              removed++;
            }
          }
          opts.onSave();
          statusMsg = `Cleared ${removed} logged.`;
          render();
          return;
        }
        if (mode === 'all') {
          confirmClearAll = true;
          if (clearTimer !== null) window.clearTimeout(clearTimer);
          clearTimer = window.setTimeout(() => {
            confirmClearAll = false;
            clearTimer = null;
            render();
          }, 4000);
          render();
          return;
        }
        if (mode === 'confirm-all') {
          if (clearTimer !== null) window.clearTimeout(clearTimer);
          clearTimer = null;
          confirmClearAll = false;
          for (const id of Object.keys(opts.picks)) delete opts.picks[id];
          selected.clear();
          opts.onSave();
          statusMsg = 'All minigame feedback cleared.';
          render();
        }
      };
    });
    overlay.querySelectorAll<HTMLButtonElement>('[data-mb-copy]').forEach((btn) => {
      btn.onclick = () => {
        const markLogged = btn.dataset.mbCopy === 'log';
        const chosenIds = savedItems().map((it) => it.id).filter((id) => selected.has(id));
        if (!chosenIds.length) return;
        const md = exportMinigameViewsMarkdown(opts.picks, chosenIds);
        if (markLogged) {
          for (const id of chosenIds) {
            if (opts.picks[id]) opts.picks[id].logged = true;
            selected.delete(id);
          }
          opts.onSave();
        }
        void navigator.clipboard.writeText(md).then(
          () => {
            statusMsg = markLogged ? `Copied ${chosenIds.length} & marked logged!` : `Copied ${chosenIds.length}!`;
            render();
          },
          () => {
            const box = document.createElement('textarea');
            box.className = 'mgs-batch-fallback';
            box.readOnly = true;
            box.value = md;
            overlay.querySelector('.mgs-batch-sheet')?.append(box);
            box.select();
            statusMsg = 'Select and copy below';
            const el = overlay.querySelector('.mgs-batch-status');
            if (el) el.textContent = statusMsg;
          },
        );
      };
    });
  };

  render();
  document.body.appendChild(overlay);
}
