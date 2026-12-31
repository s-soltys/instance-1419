import { BRIEFING_PHASE_LIST, type LiveSectionContext } from './liveGameDetector';
import {
  formatFineTuneValue,
  LOOK_FIELDS,
  resolveSceneLook,
  visibleFineTuneControls,
  visibleLookFields,
  type FineTuneControlSpec,
  type LiveTuneConfig,
  type SavedScenePick,
} from './liveGameLooks';
import { DREAM_PREVIEW_PERSONAS, LIVE_AREAS, type LiveAreaId, type LiveAreaSpec } from './liveAreaNavigator';

export function escapeTuneHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

export interface AreaSwitcherState {
  activeAreaId: LiveAreaId | null;
  pickedAreas: ReadonlySet<LiveAreaId>;
}

export function renderAreaSwitcherHtml(state: AreaSwitcherState): string {
  const pickedCount = state.pickedAreas.size;
  const activeId = state.activeAreaId ?? 'opening';
  return `<div class="lt-area-bar" role="region" aria-label="Area switcher">
    <button type="button" class="lt-icon-btn" data-tune-area-step="-1" title="Previous area" aria-label="Previous area">←</button>
    <select class="lt-area-select" data-tune-area aria-label="Jump to game area">
      ${LIVE_AREAS.map((area) => {
        const mark = state.pickedAreas.has(area.id) ? '✓ ' : '';
        return `<option value="${area.id}" ${area.id === activeId ? 'selected' : ''}>${escapeTuneHtml(mark + area.shortLabel)}</option>`;
      }).join('')}
    </select>
    <button type="button" class="lt-icon-btn" data-tune-area-step="1" title="Next area" aria-label="Next area">→</button>
    <span class="lt-area-progress">${pickedCount}/${LIVE_AREAS.length}</span>
  </div>
  <div class="lt-area-footer-link">
    <a class="lt-mg-switch-link" href="?minigamestudio=1">Minigames (21) Configurator ↗</a>
  </div>`;
}

export interface SceneContextBarOptions {
  areaId: LiveAreaId | null;
  ctx: LiveSectionContext;
  activeBriefingPhase: string;
  activeShift: number;
  activePersonaId: string;
  activePruned: boolean;
}

function renderWarmthControl(warmthPct: number, showChips = false): string {
  const chips = showChips
    ? `<div class="lt-chip-row">
        ${[84, 58, 24].map((val) => `<button type="button" class="lt-chip" data-tune-warmth-chip="${val}" aria-pressed="${Math.abs(warmthPct - val) <= 2}">${val}%</button>`).join('')}
      </div>`
    : '';
  return `<div class="lt-ctx-row">
    <label class="lt-range-label">
      <span>Warmth</span>
      <output data-tune-warmth-out>${warmthPct}%</output>
    </label>
    <input class="lt-range" type="range" min="10" max="90" step="2" value="${warmthPct}" data-tune-warmth aria-label="Preview warmth percentage" />
    ${chips}
  </div>`;
}

export function renderSceneContextHtml(opts: SceneContextBarOptions): string {
  const { areaId, ctx } = opts;
  if (ctx.id === 'minigame') {
    const mg = encodeURIComponent(ctx.activeMinigameId ?? 'parallax_depth');
    return `<div class="lt-ctx-box" aria-label="Instrument configurator link">
      <a class="lt-ctx-link" href="?minigamestudio=1&mg=${mg}">Open this instrument in 21-Minigame Configurator ↗</a>
    </div>`;
  }
  if (!areaId) return '';

  switch (areaId) {
    case 'overseer':
      return `<div class="lt-ctx-box" aria-label="Overseer briefing phase">
        <div class="lt-ctx-title">Briefing phase</div>
        <div class="lt-chip-row">
          ${BRIEFING_PHASE_LIST.map((p) => `<button type="button" class="lt-chip" data-tune-phase="${p.id}" aria-pressed="${opts.activeBriefingPhase === p.id}">${escapeTuneHtml(p.shortLabel)}</button>`).join('')}
        </div>
      </div>`;
    case 'sky':
      return `<div class="lt-ctx-box" aria-label="Sky optics context">
        <div class="lt-ctx-title">Shift sky</div>
        <div class="lt-chip-row">
          ${[1, 2, 3, 4, 5, 6].map((sh) => `<button type="button" class="lt-chip" data-tune-shift="${sh}" aria-pressed="${opts.activeShift === sh}">S${sh}</button>`).join('')}
        </div>
        ${renderWarmthControl(ctx.warmthPct)}
      </div>`;
    case 'comms':
      return `<div class="lt-ctx-box" aria-label="Sibling comms context">
        ${renderWarmthControl(ctx.warmthPct, true)}
      </div>`;
    case 'dream_dialogue':
      return `<div class="lt-ctx-box" aria-label="Dream portrait context">
        <div class="lt-ctx-inline">
          <select class="lt-select" data-tune-persona aria-label="Dream persona">
            ${DREAM_PREVIEW_PERSONAS.map((p) => `<option value="${p.id}" ${opts.activePersonaId === p.id ? 'selected' : ''}>${escapeTuneHtml(p.label)}</option>`).join('')}
          </select>
          ${opts.activePersonaId === 'phantom_upload_witness'
            ? ''
            : `<button type="button" class="lt-chip" data-tune-pruned aria-pressed="${opts.activePruned}">Pruned</button>`}
        </div>
        ${renderWarmthControl(ctx.warmthPct)}
      </div>`;
    case 'dream_hub':
      return `<div class="lt-ctx-box" aria-label="Dream hub context">
        ${renderWarmthControl(ctx.warmthPct)}
      </div>`;
    case 'cryo':
      return `<div class="lt-ctx-box" aria-label="Transition previews">
        <div class="lt-ctx-title">Play transition</div>
        <div class="lt-chip-row">
          <button type="button" class="lt-chip" data-tune-transition="sleep_dive">▶ Sleep Dive</button>
          <button type="button" class="lt-chip" data-tune-transition="memory_crossing">▶ Memory Crossing</button>
        </div>
      </div>`;
    default:
      return '';
  }
}

export function renderFineTuneControlsHtml(controls: ReadonlyArray<FineTuneControlSpec>, cfg: LiveTuneConfig): string {
  if (!controls.length) return '';
  return `<div class="lt-fine-list">${controls.map((ctrl) => {
    const val = cfg[ctrl.key];
    if (ctrl.kind === 'range') {
      return `<div class="lt-ctx-row">
        <label class="lt-range-label">
          <span>${escapeTuneHtml(ctrl.label)}</span>
          <output data-tune-fine-out="${ctrl.key}">${escapeTuneHtml(formatFineTuneValue(ctrl, val))}</output>
        </label>
        <input class="lt-range" type="range" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}"
          value="${Number(val)}" data-tune-fine="${ctrl.key}" aria-label="${escapeTuneHtml(ctrl.label)}" />
      </div>`;
    }
    if (ctrl.kind === 'toggle') {
      const checked = Boolean(val);
      return `<button type="button" class="lt-toggle" data-tune-toggle="${ctrl.key}" aria-pressed="${checked}">
        <span>${escapeTuneHtml(ctrl.label)}</span>
        <strong>${checked ? 'On' : 'Off'}</strong>
      </button>`;
    }
    return `<div class="lt-ctx-row">
      <span class="lt-fine-label">${escapeTuneHtml(ctrl.label)}</span>
      <div class="lt-chip-row">
        ${ctrl.options.map((opt) => `<button type="button" class="lt-chip" data-tune-align="${opt.id}" aria-pressed="${val === opt.id}">${escapeTuneHtml(opt.label)}</button>`).join('')}
      </div>
    </div>`;
  }).join('')}</div>`;
}

export function renderSceneNoteBoxHtml(note: string): string {
  return `<div class="lt-note-wrap">
    <textarea class="lt-note-input" data-tune-scene-note rows="2" aria-label="Comment or cross-reference note"
      placeholder="Comment / cross-reference (e.g. use Title black hole here, keep at 65%…)">${escapeTuneHtml(note)}</textarea>
  </div>`;
}

export interface BatchItemSummary {
  key: string;
  sceneLabel: string;
  lookLabel: string;
  note: string;
  logged: boolean;
  canJump: boolean;
}

export function renderBatchViewHtml(
  items: ReadonlyArray<BatchItemSummary>,
  selectedKeys: ReadonlySet<string>,
): string {
  if (!items.length) {
    return '<p class="lt-feedback-look">No saved picks or comments yet. Pick a look or type a note on any area, then select which ones to copy here.</p>';
  }
  const selectedCount = items.filter((item) => selectedKeys.has(item.key)).length;
  return `
    <div class="lt-batch-toolbar">
      <div class="lt-chip-row">
        <button type="button" class="lt-chip" data-tune-batch-sel="new">Select new</button>
        <button type="button" class="lt-chip" data-tune-batch-sel="all">All</button>
        <button type="button" class="lt-chip" data-tune-batch-sel="none">Clear</button>
      </div>
      <span class="lt-batch-count">${selectedCount} selected</span>
    </div>
    <div class="lt-batch-list">
      ${items.map((item) => {
        const checked = selectedKeys.has(item.key);
        const badgeCls = item.logged ? 'is-logged' : 'is-new';
        const badgeLabel = item.logged ? 'LOGGED' : 'NEW';
        return `<div class="lt-batch-row">
          <label class="lt-batch-check">
            <input type="checkbox" data-tune-batch-check="${escapeTuneHtml(item.key)}" ${checked ? 'checked' : ''} />
            <span class="lt-batch-meta">
              <span class="lt-batch-title-row">
                <strong>${escapeTuneHtml(item.sceneLabel)}</strong>
                <span class="lt-batch-badge ${badgeCls}">${badgeLabel}</span>
              </span>
              <span class="lt-batch-look">${escapeTuneHtml(item.lookLabel)}</span>
              ${item.note.trim() ? `<span class="lt-batch-note">${escapeTuneHtml(item.note.trim())}</span>` : ''}
            </span>
          </label>
          <span class="lt-batch-row-acts">
            ${item.canJump ? `<button type="button" class="lt-mini-btn" data-tune-batch-jump="${escapeTuneHtml(item.key)}" title="Open this area" aria-label="Open ${escapeTuneHtml(item.sceneLabel)}">↗</button>` : ''}
            <button type="button" class="lt-mini-btn" data-tune-batch-del="${escapeTuneHtml(item.key)}" title="Remove" aria-label="Remove ${escapeTuneHtml(item.sceneLabel)}">×</button>
          </span>
        </div>`;
      }).join('')}
    </div>
    <div class="lt-batch-actions">
      <button type="button" class="df-btn is-primary" data-tune-batch-copy="log" ${selectedCount === 0 ? 'disabled' : ''}>
        Copy Selected (${selectedCount}) &amp; Mark Logged
      </button>
      <button type="button" class="df-btn" data-tune-batch-copy="keep" ${selectedCount === 0 ? 'disabled' : ''}>
        Copy Selected Only
      </button>
    </div>
  `;
}

export function formatAreaConfigMarkdown(
  area: LiveAreaSpec | undefined,
  ctx: LiveSectionContext,
  lookLabel: string,
  cfg: LiveTuneConfig,
  note: string,
): string {
  const lines = [
    `### Area: ${area ? area.title : ctx.label}`,
    `- **Scene:** ${ctx.label} (${ctx.key})`,
    `- **Look:** ${lookLabel}`,
  ];
  for (const key of visibleLookFields(ctx.id, cfg)) {
    const field = LOOK_FIELDS[key];
    const opt = field.options.find((item) => item.id === cfg[key]);
    lines.push(`- **${field.label}:** ${opt?.label ?? cfg[key]} (\`${cfg[key]}\`)`);
  }
  for (const ctrl of visibleFineTuneControls(ctx.id, cfg)) {
    const val = cfg[ctrl.key];
    lines.push(`- **${ctrl.label}:** ${formatFineTuneValue(ctrl, val)}`);
  }
  lines.push(`- **Preview Warmth:** ${ctx.warmthPct}%`);
  if (note.trim()) lines.push(`- **Director Note:** ${note.trim()}`);
  return lines.join('\n');
}

export function formatBatchConfigMarkdown(
  entries: ReadonlyArray<{ key: string; pick: SavedScenePick; area?: LiveAreaSpec }>,
): string {
  if (!entries.length) return '# Instance-1419 · Visual Direction Feedback\n\n_No entries selected._';
  const lines: string[] = ['# Instance-1419 · Visual Direction Feedback', ''];
  for (const { key, pick, area } of entries) {
    const sectionId = pick.sectionId ?? (key.startsWith('overseer_briefing')
      ? 'overseer_briefing'
      : key.startsWith('dream_dialogue')
        ? 'dream_dialogue'
        : key.startsWith('minigame')
          ? 'minigame'
          : (key as LiveSectionContext['id']));
    const cfg = resolveSceneLook(sectionId, pick, sectionId === 'overseer_briefing' ? key.replace('overseer_briefing_', '') : undefined);
    const label = pick.sceneLabel ?? area?.title ?? key;
    lines.push(`### ${area ? area.title : label}`);
    if (pick.sceneLabel && pick.sceneLabel !== area?.title) {
      lines.push(`- **Scene:** ${pick.sceneLabel} (\`${key}\`)`);
    } else {
      lines.push(`- **Scene Key:** \`${key}\``);
    }
    lines.push(`- **Look:** ${pick.lookLabel ?? 'Custom'}`);
    if (pick.basedOn) lines.push(`- **Based on:** ${pick.basedOn}`);
    for (const fieldKey of visibleLookFields(sectionId, cfg)) {
      const field = LOOK_FIELDS[fieldKey];
      const opt = field.options.find((item) => item.id === cfg[fieldKey]);
      lines.push(`- **${field.label}:** ${opt?.label ?? cfg[fieldKey]} (\`${cfg[fieldKey]}\`)`);
    }
    for (const ctrl of visibleFineTuneControls(sectionId, cfg)) {
      lines.push(`- **${ctrl.label}:** ${formatFineTuneValue(ctrl, cfg[ctrl.key])}`);
    }
    if (typeof pick.warmthPct === 'number') {
      lines.push(`- **Preview Warmth:** ${pick.warmthPct}%`);
    }
    if (pick.note?.trim()) {
      lines.push(`- **Director Note:** ${pick.note.trim()}`);
    }
    lines.push('');
  }
  return lines.join('\n').trimEnd();
}
