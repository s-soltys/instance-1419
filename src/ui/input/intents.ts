/**
 * Player intents: the one typed vocabulary for "what the player asked for".
 *
 * Every input source (DOM buttons, the keyboard adapter, a future gamepad adapter, the dev
 * playtest console, Playwright) turns its raw events into these and hands them to an
 * {@link IntentDispatcher}. Handlers never see a KeyboardEvent or a button id, so a new device
 * only needs a new adapter. Keep intents plain data (JSON-serialisable) so tests and automation
 * can send them as-is.
 */
export type Intent =
  // Title and prologue
  | { type: 'prologue.advance' }
  | { type: 'prologue.choose'; index: number }
  | { type: 'title.primary' }
  | { type: 'run.new' }
  | { type: 'run.startFromShift'; shift: number }
  // Sky
  | { type: 'sky.zoom'; direction: 'in' | 'out' }
  | { type: 'sky.inspectFocused' }
  | { type: 'sky.holdAutoDive' }
  | { type: 'sky.focusTarget'; targetId: string }
  // Instrument brief
  | { type: 'instrument.closeGuide' }
  | { type: 'instrument.dismissBrief' }
  // Panels
  | { type: 'settings.open' }
  | { type: 'settings.toggle' }
  | { type: 'codex.toggle' }
  | { type: 'codex.openArchiveHint' }
  | { type: 'comms.open' }
  | { type: 'comms.close' }
  | { type: 'toast.open' }
  | { type: 'toast.dismiss' }
  | { type: 'future.close' }
  | { type: 'dream.enter' }
  | { type: 'feedback.capture' }
  // Generic navigation (keyboard today, gamepad later)
  /** Close the top-most panel (Esc / gamepad B). */
  | { type: 'back' }
  /** Skip a revealing line or inspect the focused target (Space). */
  | { type: 'advance' }
  /** `advance`, then activate the focused dialogue choice (Enter / gamepad A). */
  | { type: 'confirm' }
  /** Pick dialogue choice `index` (0-based) directly (number keys). */
  | { type: 'choice.select'; index: number }
  /** Move dialogue-choice focus up (-1) or down (+1). */
  | { type: 'choice.move'; delta: -1 | 1 }
  /** Reveal every waiting dialogue line that was read on an earlier run (S). */
  | { type: 'dialogue.skipRead' };

export type IntentType = Intent['type'];

/** Narrows the union to one member, e.g. `IntentOf<'sky.zoom'>`. */
export type IntentOf<T extends IntentType> = Extract<Intent, { type: T }>;
