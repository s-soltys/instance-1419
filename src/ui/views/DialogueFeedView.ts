import type { ReadLineLog } from '../../engine/ReadLineLog';
import { characters } from '../../content';
import type { AudioEngine } from '../../engine/AudioEngine';
import type {
  DialogueChoice,
  DialogueEntry,
  DialogueRunner,
  DialogueSnapshot,
} from '../../engine/DialogueRunner';
import type { DialoguePacingSetting } from '../../engine/SettingsStore';
import type { StateStore } from '../../engine/StateStore';
import type { TelemetryLogger } from '../../engine/TelemetryLogger';
import type { VoiceEngine, VoiceRequest } from '../../engine/voice/VoiceEngine';

const CHAR_MAP = characters;

export type DialogueChannel = 'dream' | 'comms' | 'overseer' | 'future' | 'prologue';

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Safely converts inline [[warm:...]] and [[cold:...]] literary temperature cues
 * into styled spans while HTML-escaping all surrounding text.
 */
export function formatInlineHighlights(raw: string): string {
  return escapeHtml(raw)
    .replace(
      /\[\[target:([a-z0-9_]+)(?:::|\|)([^\]]+)\]\]/gi,
      (_match, targetId: string, label: string) =>
        `<button class="dialogue-target-link" data-target-link="${targetId}" type="button" title="Zoom directly to target in sky"><span class="dtl-glyph" aria-hidden="true">⌖</span>${label}<span class="dtl-arrow" aria-hidden="true">↗</span></button>`
    )
    .replace(
      /\[\[(warm|cold):([^\]]+)\]\]/g,
      (_match, tone: string, inner: string) => `<span class="hl-${tone}">${inner}</span>`
    );
}

/**
 * Strips inline [[warm:...]] / [[cold:...]] / [[target:id::...]] markers to plain prose for TTS playback.
 */
export function stripInlineHighlights(raw: string): string {
  return raw
    .replace(/\[\[target:[a-z0-9_]+(?:::|\|)([^\]]+)\]\]/gi, '$1')
    .replace(/\[\[(?:warm|cold):([^\]]+)\]\]/g, '$1');
}

function inferChannel(scrollSel: string): DialogueChannel {
  if (scrollSel.includes('comms')) return 'comms';
  if (scrollSel.includes('overseer')) return 'overseer';
  if (scrollSel.includes('future')) return 'future';
  if (scrollSel.includes('prologue')) return 'prologue';
  return 'dream';
}

/**
 * Internal Psyche inclinations (psyche_warmth / psyche_clinical / psyche_horizon)
 * are hidden from dialogue feeds so exchanges remain purely character-to-character.
 */
export function isHiddenPsycheEntry(entry: DialogueEntry): boolean {
  return CHAR_MAP[entry.speaker]?.role === 'psyche';
}

export function filterVisibleDialogueEntries(entries: DialogueEntry[]): DialogueEntry[] {
  return entries.filter((entry) => !isHiddenPsycheEntry(entry));
}

function getChoiceTierMeta(c: DialogueChoice, replyOrd: number): {
  tierClass: string;
  glyph: string;
  isPermanent: boolean;
  isAsk: boolean;
} {
  const isAsk = c.kind === 'ask';
  const isAction = c.kind === 'action';
  const isPermanent = c.kind === 'prune' || c.weight === 'permanent';

  if (isPermanent) {
    return { tierClass: 'is-tier-permanent', glyph: '✕', isPermanent: true, isAsk: false };
  }
  if (isAsk) {
    return { tierClass: 'is-tier-explore is-tier-ask', glyph: '?', isPermanent: false, isAsk: true };
  }
  if (isAction) {
    return {
      tierClass: 'is-tier-action is-tier-consequential',
      glyph: '▸',
      isPermanent: false,
      isAsk: false,
    };
  }
  return {
    tierClass: 'is-tier-consequential',
    glyph: `${String(replyOrd).padStart(2, '0')}.`,
    isPermanent: false,
    isAsk: false,
  };
}

/**
 * Renders classic RPG / Disco Elysium–inspired color-coded choice plates:
 * - Inquiry questions (`kind:ask`) in cool cerulean-cyan with `?` badge (safe to explore)
 * - Forward / consequential replies (`kind:reply` / `kind:action`) in warm terracotta-amber
 * - Irreversible pruning (`kind:prune` / `weight:permanent`) in crimson Hold-to-Commit plates
 */
export function renderChoicePlatesHtml(choices: DialogueChoice[]): string {
  const askChoices = choices.filter((c) => c.kind === 'ask');
  const mainChoices = choices.filter((c) => c.kind !== 'ask');

  let animIdx = 0;
  let replyOrd = 0;

  const renderOne = (c: DialogueChoice): string => {
    const idx = animIdx++;
    const ord = c.kind === 'ask' || c.kind === 'action' ? 0 : ++replyOrd;
    const { tierClass, glyph, isPermanent, isAsk } = getChoiceTierMeta(c, ord);
    const kindAttr = c.kind ?? (isPermanent ? 'prune' : 'reply');
    const weightAttr = c.weight ?? (isPermanent ? 'permanent' : isAsk ? 'explore' : 'consequential');
    const hintHtml = isPermanent
      ? `<span class="choice-cost-hint">${escapeHtml(c.costHint ?? 'Permanent · clears optics, lowers warmth ceiling')}</span>`
      : '';
    const holdHtml = isPermanent
      ? `<span class="choice-hold-fill" aria-hidden="true"></span>`
      : '';
    const tagHtml = isPermanent
      ? `<span class="choice-hold-tag">HOLD OR CLICK TWICE</span>`
      : isAsk
        ? `<span class="choice-tier-tag is-ask-tag">ASK</span>`
        : '';

    return `
      <button class="choice-line choice-enter ${tierClass}"
        data-choice-index="${c.index}"
        data-choice-kind="${kindAttr}"
        data-choice-weight="${weightAttr}"
        style="--choice-idx:${idx}"
        type="button">
        ${holdHtml}
        <span class="choice-num">${glyph}</span>
        <span class="choice-body"><span class="choice-main-text">${formatInlineHighlights(c.text)}</span>${hintHtml}</span>
        ${tagHtml}
      </button>
    `;
  };

  const parts: string[] = [];
  for (const c of askChoices) parts.push(renderOne(c));
  if (askChoices.length > 0 && mainChoices.length > 0) {
    parts.push('<div class="choice-group-divider" aria-hidden="true"></div>');
  }
  for (const c of mainChoices) parts.push(renderOne(c));
  return parts.join('');
}

/**
 * Binds hover ticks, standard selection, and Hold-to-Commit (650ms hold OR
 * click-to-arm + click-to-confirm) behavior on rendered `.choice-line` plates.
 */
export function bindChoicePlates(
  choicesEl: HTMLElement,
  opts: {
    onHover?: () => void;
    onSelect: (choiceIndex: number, btn: HTMLButtonElement) => void;
    playArmCue?: () => void;
  }
): void {
  const buttons = choicesEl.querySelectorAll<HTMLButtonElement>('.choice-line');
  buttons.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      choicesEl.querySelectorAll('.choice-line.is-kbd-focus').forEach((b) => b.classList.remove('is-kbd-focus'));
      opts.onHover?.();
    });

    const isPermanent = btn.classList.contains('is-tier-permanent');
    if (!isPermanent) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        opts.onSelect(Number(btn.dataset.choiceIndex), btn);
      });
      return;
    }

    let holdRaf = 0;
    let holdStart = 0;
    let committedByHold = false;
    const HOLD_MS = 650;

    const resetHold = () => {
      if (holdRaf) {
        cancelAnimationFrame(holdRaf);
        holdRaf = 0;
      }
      btn.classList.remove('is-holding');
      btn.style.setProperty('--hold-progress', '0');
    };

    const commit = () => {
      resetHold();
      opts.onSelect(Number(btn.dataset.choiceIndex), btn);
    };

    btn.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      committedByHold = false;
      holdStart = performance.now();
      btn.classList.add('is-holding');
      const step = () => {
        const p = Math.min(1, (performance.now() - holdStart) / HOLD_MS);
        btn.style.setProperty('--hold-progress', p.toFixed(3));
        if (p >= 1) {
          committedByHold = true;
          commit();
          return;
        }
        holdRaf = requestAnimationFrame(step);
      };
      holdRaf = requestAnimationFrame(step);
    });

    btn.addEventListener('pointerup', resetHold);
    btn.addEventListener('pointerleave', resetHold);
    btn.addEventListener('pointercancel', resetHold);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (committedByHold) {
        committedByHold = false;
        return;
      }
      if (!btn.classList.contains('is-armed')) {
        btn.classList.add('is-armed');
        const tag = btn.querySelector('.choice-hold-tag');
        if (tag) tag.textContent = 'CONFIRM CUT';
        opts.playArmCue?.();
        return;
      }
      commit();
    });
  });
}

function choiceButtons(choicesEl: HTMLElement | null): HTMLButtonElement[] {
  if (!choicesEl || choicesEl.classList.contains('is-locked')) return [];
  return Array.from(choicesEl.querySelectorAll<HTMLButtonElement>('.choice-line'));
}

function focusedChoiceIndex(buttons: HTMLButtonElement[]): number {
  return buttons.findIndex((b) => b === document.activeElement || b.classList.contains('is-kbd-focus'));
}

/** Clicks choice `index` (0-based) in an unlocked `.dialogue-choices` container. */
export function selectChoiceAt(choicesEl: HTMLElement | null, index: number): boolean {
  const btn = choiceButtons(choicesEl)[index];
  if (!btn) return false;
  btn.click();
  return true;
}

/** Moves keyboard focus one choice up (-1) or down (+1), wrapping. */
export function moveChoiceFocus(choicesEl: HTMLElement | null, delta: -1 | 1): boolean {
  const buttons = choiceButtons(choicesEl);
  if (buttons.length === 0) return false;
  const curIdx = focusedChoiceIndex(buttons);
  const nextIdx =
    curIdx === -1 ? (delta > 0 ? 0 : buttons.length - 1) : (curIdx + delta + buttons.length) % buttons.length;
  buttons.forEach((b, i) => b.classList.toggle('is-kbd-focus', i === nextIdx));
  buttons[nextIdx]?.focus();
  return true;
}

/** Clicks the keyboard-focused choice, if any. */
export function activateFocusedChoice(choicesEl: HTMLElement | null): boolean {
  const buttons = choiceButtons(choicesEl);
  const focused = buttons[focusedChoiceIndex(buttons)];
  if (!focused) return false;
  focused.click();
  return true;
}

/**
 * Handles `1–6`, `ArrowUp`, `ArrowDown`, and `Enter` keyboard navigation on a
 * visible `.dialogue-choices` container. Returns true if the event was handled.
 */
export function handleChoiceKeyboardNav(e: KeyboardEvent, choicesEl: HTMLElement | null): boolean {
  if (choiceButtons(choicesEl).length === 0) return false;
  const num = Number(e.key);
  let handled = false;
  if (num >= 1 && num <= 6) handled = selectChoiceAt(choicesEl, num - 1);
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') handled = moveChoiceFocus(choicesEl, e.key === 'ArrowDown' ? 1 : -1);
  else if (e.key === 'Enter') handled = activateFocusedChoice(choicesEl);
  if (handled) e.preventDefault();
  return handled;
}

interface ScrollFeedCache {
  entries: DialogueEntry[];
  renderedCount: number;
  channel: DialogueChannel;
  boundClick: boolean;
  boundScrollIntent: boolean;
  userScrolledUp: boolean;
  scrollRafId: number;
  scrollRaf2Id: number;
  scrollSettleTimer: number | null;
}

function prefixMatches(prev: DialogueEntry[], next: DialogueEntry[], count: number): boolean {
  for (let i = 0; i < count; i++) {
    const a = prev[i];
    const b = next[i];
    if (a === b) continue;
    if (
      !a ||
      !b ||
      a.text !== b.text ||
      a.speaker !== b.speaker ||
      Boolean(a.isPlayerChoice) !== Boolean(b.isPlayerChoice)
    ) {
      return false;
    }
  }
  return true;
}

/**
 * Modular editorial dialogue renderer supporting bottom-anchored Layout A flow,
 * speaker turn-grouping, softly styled internal Psyche marginalia, color-coded
 * choice plates, hover-only voice replay, and telemetry logging.
 */
export class DialogueFeedView {
  private replyBeatTimer: number | null = null;
  private pacingMode: DialoguePacingSetting = 'contemplative';
  private revealToken = 0;
  private revealActive = false;
  private revealAdvanceFn: (() => void) | null = null;
  private revealScrollEl: HTMLElement | null = null;
  private revealChoicesEl: HTMLElement | null = null;
  private onTargetLinkClick: ((targetId: string) => void) | null = null;
  private readLog: Pick<ReadLineLog, 'has' | 'markRead'> | null = null;
  private revealPeekNext: (() => DialogueEntry | undefined) | null = null;
  private readonly boundAdvanceScrolls = new WeakSet<HTMLElement>();
  private readonly feedCache = new WeakMap<HTMLElement, ScrollFeedCache>();

  constructor(
    private readonly root: HTMLElement,
    private readonly store: StateStore,
    private readonly audio: AudioEngine,
    private readonly voice: VoiceEngine,
    private readonly telemetry: TelemetryLogger
  ) {}

  setTargetLinkHandler(cb: ((targetId: string) => void) | null): void {
    this.onTargetLinkClick = cb;
  }

  /** Lines already read on an earlier run can be skipped while revealing. */
  setReadLog(log: Pick<ReadLineLog, 'has' | 'markRead'> | null): void {
    this.readLog = log;
  }

  /** The next line waiting to be revealed was read before (the skip-read cue is showing). */
  canSkipRead(): boolean {
    return this.revealActive && this.readLog !== null && this.readLog.has(this.revealPeekNext?.()?.lineId);
  }

  /** Reveal every waiting line that was read on an earlier run. Returns true if any was skipped. */
  skipReadLines(): boolean {
    let skipped = false;
    while (this.canSkipRead() && this.revealAdvanceFn) {
      this.revealAdvanceFn();
      skipped = true;
    }
    return skipped;
  }

  setPacingMode(mode: DialoguePacingSetting): void {
    this.pacingMode = mode;
    if (mode === 'instant' && this.revealActive) {
      this.flushRevealImmediately();
    }
  }

  setInstantPacing(instant: boolean): void {
    this.setPacingMode(instant ? 'instant' : 'standard');
  }

  isContemplative(): boolean {
    return this.pacingMode === 'contemplative';
  }

  getPacingMode(): DialoguePacingSetting {
    return this.pacingMode;
  }

  isRevealing(): boolean {
    return this.revealActive;
  }

  advanceReveal(): boolean {
    if (!this.revealActive || !this.revealAdvanceFn) return false;
    this.revealAdvanceFn();
    return true;
  }

  cancelReveal(): void {
    this.revealToken++;
    this.revealActive = false;
    this.revealAdvanceFn = null;
    this.revealPeekNext = null;
    if (this.revealChoicesEl) {
      this.revealChoicesEl.classList.remove('is-awaiting-reveal');
      this.revealChoicesEl.querySelector('.dialogue-reveal-cue')?.remove();
    }
    this.revealScrollEl = null;
    this.revealChoicesEl = null;
  }

  private flushRevealImmediately(): void {
    const scrollEl = this.revealScrollEl;
    const choicesEl = this.revealChoicesEl;
    this.cancelReveal();
    if (scrollEl) {
      scrollEl.querySelectorAll<HTMLElement>('.dialogue-entry.is-reveal-pending').forEach((el) => {
        el.classList.remove('is-reveal-pending');
        el.classList.add('is-reveal-live');
      });
      this.scrollToLatest(scrollEl);
    }
    if (choicesEl) {
      choicesEl.classList.remove('is-awaiting-reveal');
      choicesEl.querySelector('.dialogue-reveal-cue')?.remove();
    }
  }

  clearReplyBeatTimer(): void {
    this.cancelReveal();
    if (this.replyBeatTimer !== null) {
      window.clearTimeout(this.replyBeatTimer);
      this.replyBeatTimer = null;
    }
  }

  speakEntries(entries: DialogueEntry[]): void {
    const visible = filterVisibleDialogueEntries(entries).filter((e) => !e.isPlayerChoice);
    if (!visible.length) return;
    const reqs: VoiceRequest[] = visible.map((e) => ({
      lineId: e.lineId,
      text: stripInlineHighlights(e.text),
      speaker: e.speaker,
      emotion: e.emotion,
      pauseBeforeMs: e.pauseBeforeMs,
    }));
    this.voice.speakQueue(reqs);
  }

  speakEntriesIfImmediate(entries: DialogueEntry[]): void {
    if (this.pacingMode !== 'instant') return;
    this.speakEntries(entries);
  }

  private speakSingleEntry(entry: DialogueEntry | undefined): void {
    if (!entry || entry.isPlayerChoice || isHiddenPsycheEntry(entry)) return;
    const plain = stripInlineHighlights(entry.text).trim();
    if (!plain || (plain.startsWith('[') && plain.endsWith(']'))) return;
    this.voice.stop();
    this.voice.speakSingle(plain, entry.speaker, entry.emotion, entry.lineId);
  }

  handleChoice(
    scrollSel: string,
    choicesSel: string,
    runner: DialogueRunner,
    idx: number,
    onSettled: (snap: DialogueSnapshot) => void
  ): void {
    this.clearReplyBeatTimer();
    this.voice.stop();

    const snap = runner.choose(idx);
    this.telemetry.record('dialogue_choice', this.store.getState(), {
      knot: snap.knot,
      choiceIndex: idx,
    });

    const scrollEl = this.root.querySelector<HTMLElement>(scrollSel);
    const choicesEl = this.root.querySelector<HTMLElement>(choicesSel);
    const channel = inferChannel(scrollSel);

    if (this.pacingMode !== 'instant' && scrollEl && choicesEl && snap.lastAddedEntries.length > 0) {
      const preReplyCount = Math.max(0, snap.entries.length - snap.lastAddedEntries.length);
      const preReplyEntries = snap.entries.slice(0, preReplyCount);
      this.renderEntriesOnly(scrollEl, preReplyEntries, {
        animateFromIndex: Math.max(0, preReplyCount - 1),
        channel,
      });

      choicesEl.classList.add('is-locked');
      choicesEl.querySelectorAll<HTMLButtonElement>('.choice-line').forEach((btn) => {
        const isPicked = Number(btn.dataset.choiceIndex) === idx;
        btn.classList.toggle('is-selected', isPicked);
        btn.classList.toggle('is-dismissed', !isPicked);
      });

      const holdMs = 260;
      this.replyBeatTimer = window.setTimeout(() => {
        this.replyBeatTimer = null;
        onSettled(snap);
      }, holdMs);
      return;
    }

    this.speakEntriesIfImmediate(snap.lastAddedEntries);
    onSettled(snap);
  }

  private renderEntryHtml(
    entry: DialogueEntry,
    idx: number,
    prevEntry: DialogueEntry | undefined,
    animateFrom: number,
    channel: DialogueChannel
  ): string {
    const ch = CHAR_MAP[entry.speaker] ?? CHAR_MAP.narrator;
    if (ch.role === 'psyche') {
      return '';
    }
    const isNew = idx >= animateFrom;
    const animClass = isNew ? 'is-new' : 'is-history';
    const delayMs = isNew ? Math.min(4, Math.max(0, idx - animateFrom)) * 70 : 0;

    const playerClass = entry.isPlayerChoice ? 'is-player-echo' : '';
    const isContinuation = Boolean(
      prevEntry &&
        prevEntry.speaker === entry.speaker &&
        !entry.isPlayerChoice &&
        !prevEntry.isPlayerChoice
    );
    const contClass = isContinuation ? 'is-continuation' : '';
    const plain = stripInlineHighlights(entry.text);
    const canSpeak = !entry.isPlayerChoice && !(plain.startsWith('[') && plain.endsWith(']'));
    const replayBtn = canSpeak
      ? `<button class="voice-replay-btn" data-replay-idx="${idx}" type="button" title="Listen to line" aria-label="Listen to line">▶</button>`
      : '';

    const displayName =
      channel === 'prologue' && entry.speaker === 'phantom_upload_witness'
        ? 'INTAKE ASSISTANT'
        : ch.displayName;
    const headHtml = isContinuation
      ? replayBtn
      : `
        <div class="dialogue-entry-head">
          <span class="voice-live-dot" data-voice-dot-speaker="${escapeHtml(entry.speaker)}" style="background:${ch.accentColor};"></span>
          <div class="dialogue-speaker" style="color:${ch.accentColor};">${escapeHtml(displayName)}</div>
          ${replayBtn}
        </div>
      `;

    return `
      <div class="dialogue-entry role-${ch.role} ${playerClass} ${contClass} ${animClass}" data-channel="${channel}" style="border-left-color:${ch.accentColor};--entry-delay:${delayMs}ms;">
        ${headHtml}
        <div class="dialogue-text">${formatInlineHighlights(entry.text)}</div>
      </div>
    `;
  }

  private ensureDelegatedReplay(scrollEl: HTMLElement): ScrollFeedCache {
    let cache = this.feedCache.get(scrollEl);
    if (!cache) {
      cache = {
        entries: [],
        renderedCount: 0,
        channel: inferChannel(`#${scrollEl.id}`),
        boundClick: false,
        boundScrollIntent: false,
        userScrolledUp: false,
        scrollRafId: 0,
        scrollRaf2Id: 0,
        scrollSettleTimer: null,
      };
      this.feedCache.set(scrollEl, cache);
    }
    if (!cache.boundClick) {
      cache.boundClick = true;
      scrollEl.addEventListener('click', (e) => {
        const target = e.target as Element | null;
        const linkBtn = target?.closest<HTMLButtonElement>('.dialogue-target-link');
        if (linkBtn) {
          e.stopPropagation();
          const targetId = linkBtn.dataset.targetLink;
          if (targetId) this.onTargetLinkClick?.(targetId);
          return;
        }
        const btn = target?.closest<HTMLButtonElement>('.voice-replay-btn');
        if (!btn) return;
        const current = this.feedCache.get(scrollEl);
        const entry = current?.entries[Number(btn.dataset.replayIdx)];
        if (entry) {
          this.voice.speakSingle(
            stripInlineHighlights(entry.text),
            entry.speaker,
            entry.emotion,
            entry.lineId
          );
        }
      });
    }
    if (!cache.boundScrollIntent) {
      cache.boundScrollIntent = true;
      const markManualScroll = () => {
        const cur = this.feedCache.get(scrollEl);
        if (!cur) return;
        cur.userScrolledUp = true;
        if (cur.scrollSettleTimer !== null) {
          window.clearTimeout(cur.scrollSettleTimer);
          cur.scrollSettleTimer = null;
        }
      };
      scrollEl.addEventListener('wheel', markManualScroll, { passive: true });
      scrollEl.addEventListener('touchstart', markManualScroll, { passive: true });
    }
    return cache;
  }

  /**
   * Pins a dialogue scroll container to its newest bottom entry after flex/choice
   * layout updates settle, so new sentences never clip behind the choices bay
   * or stall mid-scroll during rapid advances.
   */
  scrollToLatest(scrollEl: HTMLElement | null, opts?: { instant?: boolean }): void {
    if (!scrollEl) return;
    const cache = this.ensureDelegatedReplay(scrollEl);

    if (cache.scrollRafId) {
      cancelAnimationFrame(cache.scrollRafId);
      cache.scrollRafId = 0;
    }
    if (cache.scrollRaf2Id) {
      cancelAnimationFrame(cache.scrollRaf2Id);
      cache.scrollRaf2Id = 0;
    }
    if (cache.scrollSettleTimer !== null) {
      window.clearTimeout(cache.scrollSettleTimer);
      cache.scrollSettleTimer = null;
    }

    cache.userScrolledUp = false;

    const pinNow = () => {
      if (typeof scrollEl.scrollTo === 'function') {
        scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: 'auto' });
      }
      scrollEl.scrollTop = scrollEl.scrollHeight;
    };

    if (opts?.instant || this.pacingMode === 'instant' || typeof requestAnimationFrame !== 'function') {
      pinNow();
    }

    if (typeof requestAnimationFrame === 'function') {
      cache.scrollRafId = requestAnimationFrame(() => {
        cache.scrollRafId = 0;
        if (cache.userScrolledUp) return;
        pinNow();

        cache.scrollRaf2Id = requestAnimationFrame(() => {
          cache.scrollRaf2Id = 0;
          if (cache.userScrolledUp) return;
          pinNow();
        });
      });
    }

    cache.scrollSettleTimer = window.setTimeout(() => {
      cache.scrollSettleTimer = null;
      if (cache.userScrolledUp) return;
      const remaining = scrollEl.scrollHeight - scrollEl.clientHeight - scrollEl.scrollTop;
      if (remaining > 2) {
        pinNow();
      }
    }, 180);
  }

  renderEntriesOnly(
    scrollEl: HTMLElement,
    entries: DialogueEntry[],
    opts?: { animateFromIndex?: number; channel?: DialogueChannel; deferScroll?: boolean }
  ): void {
    const visibleEntries = filterVisibleDialogueEntries(entries);
    const animateFrom = opts?.animateFromIndex ?? 0;
    const channel = opts?.channel ?? inferChannel(`#${scrollEl.id}`);
    const cache = this.ensureDelegatedReplay(scrollEl);

    const canAppend =
      cache.renderedCount > 0 &&
      cache.renderedCount <= visibleEntries.length &&
      cache.channel === channel &&
      prefixMatches(cache.entries, visibleEntries, cache.renderedCount);

    if (canAppend) {
      if (animateFrom >= cache.renderedCount) {
        scrollEl.querySelectorAll('.dialogue-entry.is-new').forEach((el) => {
          el.classList.remove('is-new');
          el.classList.add('is-history');
        });
      }
      let deltaHtml = '';
      for (let i = cache.renderedCount; i < visibleEntries.length; i++) {
        deltaHtml += this.renderEntryHtml(visibleEntries[i], i, visibleEntries[i - 1], animateFrom, channel);
      }
      if (deltaHtml) {
        scrollEl.insertAdjacentHTML('beforeend', deltaHtml);
      }
    } else {
      const entryHtml = visibleEntries
        .map((entry, idx) => this.renderEntryHtml(entry, idx, visibleEntries[idx - 1], animateFrom, channel))
        .join('');
      scrollEl.innerHTML = entryHtml;
    }

    cache.entries = visibleEntries.slice();
    cache.renderedCount = visibleEntries.length;
    cache.channel = channel;

    if (!opts?.deferScroll) {
      this.scrollToLatest(scrollEl, { instant: !canAppend });
    }
  }

  renderInto(
    scrollSel: string,
    choicesSel: string,
    snap: DialogueSnapshot,
    handlers: {
      onChoose: (idx: number) => void;
      onResumeDream?: (nextKnot: string) => void;
      onReturnToCloud?: () => void;
      returnCloudLabel?: string;
      onWakeToSky?: () => void;
      onCloseComms?: () => void;
      closeCommsLabel?: string;
      onEnterDream?: () => void;
      enterDreamLabel?: string;
      onEntryRevealed?: (entry: DialogueEntry) => void;
    }
  ): void {
    this.cancelReveal();

    const scrollEl = this.root.querySelector<HTMLElement>(scrollSel)!;
    const choicesEl = this.root.querySelector<HTMLElement>(choicesSel)!;
    const channel = inferChannel(scrollSel);

    if (!this.boundAdvanceScrolls.has(scrollEl)) {
      this.boundAdvanceScrolls.add(scrollEl);
      scrollEl.addEventListener('click', (e) => {
        if ((e.target as HTMLElement | null)?.closest('.voice-replay-btn, .dialogue-target-link')) return;
        if (this.revealActive) {
          this.advanceReveal();
        }
      });
    }

    const visibleEntries = filterVisibleDialogueEntries(snap.entries);
    const visibleAdded = filterVisibleDialogueEntries(snap.lastAddedEntries);
    const animateFrom = Math.max(0, visibleEntries.length - Math.max(1, visibleAdded.length));
    this.renderEntriesOnly(scrollEl, visibleEntries, {
      animateFromIndex: animateFrom,
      channel,
      deferScroll: true,
    });

    choicesEl.classList.remove('is-locked');

    if (snap.choices.length > 0) {
      choicesEl.innerHTML = renderChoicePlatesHtml(snap.choices);
      bindChoicePlates(choicesEl, {
        onHover: () => this.audio.playHoverTick(),
        playArmCue: () => this.audio.playCue('tick'),
        onSelect: (choiceIdx) => {
          this.audio.playCue('choice');
          handlers.onChoose(choiceIdx);
        },
      });
    } else if (snap.resumeDreamKnot && handlers.onResumeDream) {
      const nextKnot = snap.resumeDreamKnot;
      choicesEl.innerHTML = `
        <button class="choice-line choice-enter is-tier-action is-tier-consequential" id="btn-overseer-return" style="--choice-idx:0" type="button">
          <span class="choice-num">▸</span>
          <span class="choice-body">Return to the dream</span>
        </button>
      `;
      choicesEl.querySelector('#btn-overseer-return')?.addEventListener('click', () => {
        this.audio.playCue('tick');
        handlers.onResumeDream!(nextKnot);
      });
    } else if (scrollSel === '#overseer-scroll' && !snap.resumeDreamKnot && handlers.onWakeToSky) {
      choicesEl.innerHTML = `
        <button class="choice-line choice-enter is-tier-action is-tier-consequential" id="btn-return-3d" style="--choice-idx:0" type="button">
          <span class="choice-num">▸</span>
          <span class="choice-body">Wake up and return to the sky</span>
        </button>
      `;
      choicesEl.querySelector('#btn-return-3d')?.addEventListener('click', () => {
        this.audio.playCue('boot_click');
        this.voice.stop();
        handlers.onWakeToSky!();
      });
    } else if (scrollSel === '#dream-scroll' && !snap.autoInterruptKnot && snap.returnToCloud && handlers.onReturnToCloud) {
      const label = handlers.returnCloudLabel ?? 'Step back into the mist';
      choicesEl.innerHTML = `
        <button class="choice-line choice-enter is-tier-action is-tier-consequential" id="btn-return-cloud" style="--choice-idx:0" type="button">
          <span class="choice-num">▸</span>
          <span class="choice-body">${escapeHtml(label)}</span>
        </button>
      `;
      choicesEl.querySelector('#btn-return-cloud')?.addEventListener('click', () => {
        this.audio.playCue('tick');
        this.voice.stop();
        handlers.onReturnToCloud!();
      });
    } else if (scrollSel === '#dream-scroll' && !snap.autoInterruptKnot && handlers.onWakeToSky) {
      choicesEl.innerHTML = `
        <button class="choice-line choice-enter is-tier-action is-tier-consequential" id="btn-return-3d" style="--choice-idx:0" type="button">
          <span class="choice-num">▸</span>
          <span class="choice-body">Wake up and return to the sky</span>
        </button>
      `;
      choicesEl.querySelector('#btn-return-3d')?.addEventListener('click', () => {
        this.audio.playCue('boot_click');
        this.voice.stop();
        handlers.onWakeToSky!();
      });
    } else if (scrollSel === '#comms-scroll' && handlers.onEnterDream) {
      const label = handlers.enterDreamLabel ?? 'Close relay · Drift into sleep';
      choicesEl.innerHTML = `
        <button class="choice-line choice-enter is-tier-action is-tier-consequential" id="btn-comms-enter-dream" style="--choice-idx:0" type="button">
          <span class="choice-num">▸</span>
          <span class="choice-body">${escapeHtml(label)}</span>
        </button>
      `;
      choicesEl.querySelector('#btn-comms-enter-dream')?.addEventListener('click', () => {
        this.audio.playCue('dream_enter');
        this.voice.stop();
        handlers.onEnterDream!();
      });
    } else if (scrollSel === '#comms-scroll' && handlers.onCloseComms) {
      const label = handlers.closeCommsLabel ?? 'Close relay';
      choicesEl.innerHTML = `
        <button class="choice-line choice-enter is-tier-action is-tier-consequential" id="btn-comms-done" style="--choice-idx:0" type="button">
          <span class="choice-num">▸</span>
          <span class="choice-body">${escapeHtml(label)}</span>
        </button>
      `;
      choicesEl.querySelector('#btn-comms-done')?.addEventListener('click', () => {
        this.audio.playCue('tick');
        handlers.onCloseComms!();
      });
    } else {
      choicesEl.innerHTML = '';
    }

    if (this.pacingMode !== 'instant' && visibleAdded.length > 0) {
      this.startClickToAdvanceReveal(scrollEl, choicesEl, visibleAdded, handlers.onEntryRevealed);
    } else if (visibleAdded.length > 0) {
      for (const entry of visibleAdded) {
        this.readLog?.markRead(entry.lineId);
        handlers.onEntryRevealed?.(entry);
      }
    }

    // Scroll only after choicesEl has updated so flex-shrink never clips the latest line
    this.scrollToLatest(scrollEl);
  }

  /**
   * Unified Prologue-style click-to-advance pacing across Waking World (Comms),
   * Dream, and Overseer dialogues:
   * - Reveals the first new character line immediately (plus player echo if present)
   *   and speaks it non-blockingly.
   * - If additional lines remain in the turn, displays a crisp Continue button
   *   (`CLICK OR SPACE`) and reveals one line per click/Spacebar.
   * - The instant the final line of the turn is revealed, all choices unlock immediately
   *   with zero audio/reading timer lockout.
   */
  private startClickToAdvanceReveal(
    scrollEl: HTMLElement,
    choicesEl: HTMLElement,
    addedEntries: DialogueEntry[],
    onEntryRevealed?: (entry: DialogueEntry) => void
  ): void {
    const token = ++this.revealToken;
    const allEls = Array.from(scrollEl.querySelectorAll<HTMLElement>('.dialogue-entry'));
    const startIdx = Math.max(0, allEls.length - addedEntries.length);

    const hasLeadingPlayerEcho = Boolean(addedEntries[0]?.isPlayerChoice);
    let revealedCount = Math.min(addedEntries.length, hasLeadingPlayerEcho ? 2 : 1);

    // Speak the initial character line right away (non-blocking) and notify reveal listeners
    for (let i = 0; i < revealedCount; i++) this.readLog?.markRead(addedEntries[i]?.lineId);
    const firstSpoken = addedEntries[revealedCount - 1];
    this.speakSingleEntry(firstSpoken);
    if (firstSpoken) onEntryRevealed?.(firstSpoken);

    // If all lines of this turn are already visible, choices stay unlocked immediately
    if (revealedCount >= addedEntries.length) {
      for (let i = startIdx; i < allEls.length; i++) {
        allEls[i]?.classList.add('is-reveal-live');
      }
      return;
    }

    this.revealActive = true;
    this.revealScrollEl = scrollEl;
    this.revealChoicesEl = choicesEl;

    for (let i = startIdx; i < startIdx + revealedCount; i++) {
      allEls[i]?.classList.add('is-reveal-live');
    }
    for (let i = startIdx + revealedCount; i < allEls.length; i++) {
      allEls[i]?.classList.add('is-reveal-pending');
    }

    choicesEl.classList.add('is-awaiting-reveal');
    const cue = document.createElement('button');
    cue.type = 'button';
    cue.className = 'prologue-continue-bar dialogue-reveal-cue choice-enter';
    cue.innerHTML = `
      <span class="prologue-continue-glyph">▾</span>
      <span class="prologue-continue-label">Continue</span>
      <span class="prologue-key-hint">CLICK OR SPACE</span>
      <span class="prologue-key-hint dialogue-skip-read-hint hidden">S · SKIP READ</span>
    `;
    const skipHint = cue.querySelector<HTMLElement>('.dialogue-skip-read-hint');
    const syncSkipHint = () => skipHint?.classList.toggle('hidden', !this.canSkipRead());
    cue.addEventListener('mouseenter', () => this.audio.playHoverTick());
    cue.addEventListener('click', (e) => {
      e.stopPropagation();
      this.advanceReveal();
    });
    choicesEl.prepend(cue);

    const stepForward = () => {
      if (token !== this.revealToken || !this.revealActive) return;
      this.audio.playCue('tick');

      const nextEntry = addedEntries[revealedCount];
      const nextEl = allEls[startIdx + revealedCount];
      if (nextEl) {
        nextEl.classList.remove('is-reveal-pending');
        nextEl.classList.add('is-reveal-live');
      }
      revealedCount += 1;
      this.readLog?.markRead(nextEntry?.lineId);
      this.speakSingleEntry(nextEntry);
      if (nextEntry) onEntryRevealed?.(nextEntry);

      if (revealedCount >= addedEntries.length) {
        this.revealActive = false;
        this.revealAdvanceFn = null;
        choicesEl.classList.remove('is-awaiting-reveal');
        cue.remove();
        this.revealScrollEl = null;
        this.revealChoicesEl = null;
        this.revealPeekNext = null;
      } else {
        syncSkipHint();
      }

      this.scrollToLatest(scrollEl);
    };

    this.revealAdvanceFn = stepForward;
    this.revealPeekNext = () => addedEntries[revealedCount];
    syncSkipHint();
  }
}
