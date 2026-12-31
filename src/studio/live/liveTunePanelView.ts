import { findMinigameViewEntry } from '../minigames/views/minigameViewCatalog';
import type { LiveSectionContext } from './liveGameDetector';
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
import { LIVE_AREAS, type LiveAreaId, type LiveAreaSpec, type LiveSceneSpec } from './liveSceneCatalog';

export function escapeTuneHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

export interface SceneNavigatorState {
  activeTypeId: LiveAreaId;
  activeSceneId: string;
  scenes: readonly LiveSceneSpec[];
  pickedAreas: ReadonlySet<LiveAreaId>;
  pickedScenes: ReadonlySet<string>;
}

function renderSceneOptionsHtml(
  scenes: readonly LiveSceneSpec[],
  activeSceneId: string,
  pickedScenes: ReadonlySet<string>,
): string {
  const hasGroups = scenes.some((s) => Boolean(s.groupLabel));
  const optHtml = (scene: LiveSceneSpec) => {
    const mark = pickedScenes.has(scene.id) ? '✓ ' : '';
    return `<option value="${escapeTuneHtml(scene.id)}" ${scene.id === activeSceneId ? 'selected' : ''}>${escapeTuneHtml(mark + scene.label)}</option>`;
  };
  if (!hasGroups) return scenes.map(optHtml).join('');

  const grouped: Array<{ label: string; items: LiveSceneSpec[] }> = [];
  for (const scene of scenes) {
    const groupLabel = scene.groupLabel ?? 'Other';
    let bucket = grouped.find((g) => g.label === groupLabel);
    if (!bucket) {
      bucket = { label: groupLabel, items: [] };
      grouped.push(bucket);
    }
    bucket.items.push(scene);
  }
  return grouped
    .map((g) => `<optgroup label="${escapeTuneHtml(g.label)}">${g.items.map(optHtml).join('')}</optgroup>`)
    .join('');
}

export function renderSceneNavigatorHtml(state: SceneNavigatorState): string {
  const pickedTypeCount = state.pickedAreas.size;
  const sceneIdx = Math.max(0, state.scenes.findIndex((s) => s.id === state.activeSceneId));
  return `<div class="lt-nav-stack" role="region" aria-label="Scene navigator">
    <div class="lt-area-bar">
      <button type="button" class="lt-icon-btn" data-tune-type-step="-1" title="Previous scene type" aria-label="Previous scene type">←</button>
      <select class="lt-area-select" data-tune-type aria-label="Scene type">
        ${LIVE_AREAS.map((area) => {
          const mark = state.pickedAreas.has(area.id) ? '✓ ' : '';
          return `<option value="${area.id}" ${area.id === state.activeTypeId ? 'selected' : ''}>${escapeTuneHtml(mark + area.shortLabel)}</option>`;
        }).join('')}
      </select>
      <button type="button" class="lt-icon-btn" data-tune-type-step="1" title="Next scene type" aria-label="Next scene type">→</button>
      <span class="lt-area-progress">${pickedTypeCount}/${LIVE_AREAS.length}</span>
    </div>
    <div class="lt-scene-bar">
      <button type="button" class="lt-icon-btn" data-tune-scene-step="-1" title="Previous scene" aria-label="Previous scene">←</button>
      <select class="lt-scene-select" data-tune-scene aria-label="Specific scene or minigame">
        ${renderSceneOptionsHtml(state.scenes, state.activeSceneId, state.pickedScenes)}
      </select>
      <button type="button" class="lt-icon-btn" data-tune-scene-step="1" title="Next scene" aria-label="Next scene">→</button>
      <span class="lt-area-progress">${sceneIdx + 1}/${state.scenes.length}</span>
    </div>
  </div>`;
}

export interface SceneContextBarOptions {
  areaId: LiveAreaId | null;
  ctx: LiveSectionContext;
  skyTargets: ReadonlyArray<{ id: string; label: string }>;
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
  if (!areaId) return '';

  switch (areaId) {
    case 'sky': {
      const targetSelect = opts.skyTargets.length
        ? `<label class="lt-field"><span>Slew to target</span>
            <select class="lt-select" data-tune-sky-target aria-label="Slew telescope to target">
              <option value="">— Choose target —</option>
              ${opts.skyTargets.map((t) => `<option value="${escapeTuneHtml(t.id)}">${escapeTuneHtml(t.label)}</option>`).join('')}
            </select>
          </label>`
        : '';
      return `<div class="lt-ctx-box" aria-label="Sky optics context">
        ${targetSelect}
        ${renderWarmthControl(ctx.warmthPct)}
      </div>`;
    }
    case 'comms':
      return `<div class="lt-ctx-box" aria-label="Sibling comms context">
        ${renderWarmthControl(ctx.warmthPct, true)}
      </div>`;
    case 'dream_dialogue':
      return `<div class="lt-ctx-box" aria-label="Dream portrait context">
        <div class="lt-ctx-inline">
          <span class="lt-ctx-title">Persona state</span>
          <button type="button" class="lt-chip" data-tune-pruned aria-pressed="${opts.activePruned}">Pruned</button>
        </div>
        ${renderWarmthControl(ctx.warmthPct)}
      </div>`;
    case 'dream_hub':
      return `<div class="lt-ctx-box" aria-label="Dream hub context">
        ${renderWarmthControl(ctx.warmthPct)}
      </div>`;
    case 'minigames':
      return `<div class="lt-ctx-box" aria-label="Minigame preview context">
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
  confirmClearAll = false,
): string {
  if (!items.length) {
    return '<p class="lt-feedback-look">No feedback gathered yet. Browse any scenes, pick a look or type a comment, and click <strong>+ Add to Feedback</strong> — everything you gather appears here so you can copy it all together.</p>';
  }
  const selectedCount = items.filter((item) => selectedKeys.has(item.key)).length;
  const loggedCount = items.filter((item) => item.logged).length;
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
            ${item.canJump ? `<button type="button" class="lt-mini-btn" data-tune-batch-jump="${escapeTuneHtml(item.key)}" title="Open this scene" aria-label="Open ${escapeTuneHtml(item.sceneLabel)}">↗</button>` : ''}
            <button type="button" class="lt-mini-btn" data-tune-batch-del="${escapeTuneHtml(item.key)}" title="Remove" aria-label="Remove ${escapeTuneHtml(item.sceneLabel)}">×</button>
          </span>
        </div>`;
      }).join('')}
    </div>
    <div class="lt-batch-actions">
      <button type="button" class="df-btn is-primary" data-tune-batch-copy="all-log">
        Copy All Feedback (${items.length})
      </button>
      <button type="button" class="df-btn" data-tune-batch-copy="log" ${selectedCount === 0 ? 'disabled' : ''}>
        Copy Selected (${selectedCount}) &amp; Mark Logged
      </button>
      <button type="button" class="df-btn" data-tune-batch-copy="keep" ${selectedCount === 0 ? 'disabled' : ''}>
        Copy Selected Only
      </button>
    </div>
    <div class="lt-batch-clear-row" role="group" aria-label="Clear saved feedback">
      <button type="button" class="df-btn is-danger" data-tune-batch-clear="logged" ${loggedCount === 0 ? 'disabled' : ''}>
        Clear Logged (${loggedCount})
      </button>
      <button type="button" class="df-btn is-danger" data-tune-batch-clear="selected" ${selectedCount === 0 ? 'disabled' : ''}>
        Clear Selected (${selectedCount})
      </button>
      ${confirmClearAll
        ? `<button type="button" class="df-btn is-danger is-confirm" data-tune-batch-clear="confirm-all">Confirm Clear All (${items.length})?</button>
           <button type="button" class="df-btn" data-tune-batch-clear="cancel">Cancel</button>`
        : `<button type="button" class="df-btn is-danger" data-tune-batch-clear="all">Clear All</button>`}
    </div>
  `;
}

function formatFieldLine(
  sectionId: LiveSectionContext['id'],
  fieldKey: keyof LiveTuneConfig,
  cfg: LiveTuneConfig,
  activeMinigameId?: string | null,
): string {
  const field = LOOK_FIELDS[fieldKey as keyof typeof LOOK_FIELDS];
  const rawVal = cfg[fieldKey];
  if (sectionId === 'minigame' && fieldKey === 'minigameView') {
    const entry = findMinigameViewEntry(activeMinigameId ?? 'wave_shaper');
    if (rawVal === 'hybrid' && entry.hybrid) {
      return `- **${field.label}:** ${entry.hybrid.badge} · ${entry.hybrid.name} (3D LIVE) (\`${rawVal}\`)`;
    }
    const choice = entry.choices.find((c) => c.key === rawVal);
    const label = choice
      ? (choice.key === '0' ? '0 · Original Live Reticle' : `${choice.badge} · ${choice.name} (${choice.dimension})`)
      : String(rawVal);
    return `- **${field.label}:** ${label} (\`${rawVal}\`)`;
  }
  const opt = field.options.find((item) => item.id === rawVal);
  return `- **${field.label}:** ${opt?.label ?? rawVal} (\`${rawVal}\`)`;
}

export function formatAreaConfigMarkdown(
  area: LiveAreaSpec | undefined,
  ctx: LiveSectionContext,
  lookLabel: string,
  cfg: LiveTuneConfig,
  note: string,
): string {
  const heading = area ? area.title : ctx.label;
  const lines = [
    `### Area: ${heading}`,
    `- **Scene:** ${ctx.label} (${ctx.key})`,
    `- **Look:** ${lookLabel}`,
  ];
  for (const key of visibleLookFields(ctx.id, cfg)) {
    lines.push(formatFieldLine(ctx.id, key, cfg, ctx.activeMinigameId));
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
    const activeMgId = sectionId === 'minigame'
      ? (pick.specificSceneId?.replace(/^mg_/, '') ?? key.replace(/^minigame_/, ''))
      : null;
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
      lines.push(formatFieldLine(sectionId, fieldKey, cfg, activeMgId));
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
