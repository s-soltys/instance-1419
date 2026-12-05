import {
  DREAM_RECORDINGS,
  PLAQUE_DESIGNS,
  RUN_PRESETS,
  WAKING_OBSERVATIONS,
  getIncludedObservations,
  getIntactIncludedRecordings,
  getPlaqueDesignSpec,
  resolveSymbolicOutcome,
} from './endgameCatalog';
import {
  invalidatePlaquePalimpsestCache,
  renderEngravedPlaque,
} from './plaqueEngravingRenderer';
import type { EndgameAudioEngine } from './endgameAudio';
import type {
  DreamRecordingSpec,
  EndgameAssetBank,
  EndgameRunState,
  PlaqueDesignId,
  ResolvedSymbolicOutcome,
  WakingObservationSpec,
} from './types';

export interface GoldenPlaqueCallbacks {
  onRunStateChange?: (next: EndgameRunState) => void;
  onTransmitPlaque?: (finalRun: EndgameRunState) => void;
}

type DialogueStage = 'stage1_caretaker' | 'stage2_sibling' | 'stage2_sealed';

interface DialogueEntry {
  id: string;
  speakerId: 'caretaker' | 'sibling_1420' | 'player';
  speakerLabel: string;
  channel: 'caretaker' | 'comms' | 'player';
  text: string;
}

interface DialogueChoice {
  id: string;
  label: string;
  kind: 'ask' | 'reply' | 'action';
  hint: string;
  replySpeaker: 'caretaker' | 'sibling_1420';
  speakerReply: string;
  nextStage?: DialogueStage;
  applyComposition?: 'keep_or_balance' | 'proof_only' | 'all_intact_warm';
}

const STYLE_ELEMENT_ID = 'es-golden-plaque-lab-styles';

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function cloneRunState(run: EndgameRunState): EndgameRunState {
  return {
    ...run,
    prunedPersonaIds: [...run.prunedPersonaIds],
    includedRecordingIds: [...run.includedRecordingIds],
    includedObservationIds: [...run.includedObservationIds],
  };
}

function formatCueList(recs: DreamRecordingSpec[]): string {
  if (recs.length === 0) return 'no living recordings';
  if (recs.length === 1) return recs[0].objectCue;
  if (recs.length === 2) return `${recs[0].objectCue} and ${recs[1].objectCue}`;
  return `${recs
    .slice(0, -1)
    .map((r) => r.objectCue)
    .join(', ')}, and ${recs[recs.length - 1].objectCue}`;
}

function renderObjectMicroGlyph(glyphKey: string, color: string, size = 12): string {
  let inner = '';
  switch (glyphKey) {
    case 'chipped_mug':
      // Shared Warmth: Vesica Piscis intersecting circles
      inner = `
        <circle cx="9.2" cy="12" r="5.5" fill="none" stroke="${color}" stroke-width="1.4" />
        <circle cx="14.8" cy="12" r="5.5" fill="none" stroke="${color}" stroke-width="1.4" />
        <circle cx="12" cy="12" r="1.4" fill="${color}" />`;
      break;
    case 'wristwatch':
      // Mortal Pulse: Vertical biological double-helix
      inner = `
        <path d="M8 4 Q16 8 8 12 Q16 16 8 20" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round" />
        <path d="M16 4 Q8 8 16 12 Q8 16 16 20" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round" />`;
      break;
    case 'glasses':
      // Lineage: Three nested generational arcs
      inner = `
        <path d="M5 10 A7 7 0 0 0 19 10" fill="none" stroke="${color}" stroke-width="1.4" />
        <path d="M7.5 13 A4.5 4.5 0 0 0 16.5 13" fill="none" stroke="${color}" stroke-width="1.4" />
        <circle cx="12" cy="7.5" r="1.5" fill="${color}" />`;
      break;
    case 'transit_ticket':
    default:
      // Starward Gaze: Horizon aperture & pinpoint star
      inner = `
        <path d="M4 13 Q12 7 20 13 Q12 19 4 13 Z" fill="none" stroke="${color}" stroke-width="1.4" />
        <circle cx="12" cy="13" r="2.2" fill="none" stroke="${color}" stroke-width="1.3" />
        <circle cx="18" cy="6" r="1.4" fill="${color}" />`;
      break;
  }
  return `<svg class="es-gp-glyph" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}

function renderObsMicroGlyph(kind: WakingObservationSpec['glyphKind'], color: string): string {
  let inner = '';
  switch (kind) {
    case 'sol_bearing':
      inner = `
        <circle cx="9.5" cy="12" r="2.4" fill="${color}" />
        <circle cx="15.5" cy="10" r="1.4" fill="${color}" />
        <line x1="4" y1="18" x2="20" y2="6" stroke="${color}" stroke-width="1.2" stroke-dasharray="2 2" />`;
      break;
    case 'j1419_notch':
      inner = `
        <path d="M5 17 A8 8 0 0 1 18 6" fill="none" stroke="${color}" stroke-width="1.4" />
        <line x1="11" y1="6" x2="11" y2="18" stroke="${color}" stroke-width="1.6" />`;
      break;
    case 'phase_dipole':
      inner = `
        <circle cx="12" cy="12" r="2" fill="${color}" />
        <path d="M7 6.5 A7.5 7.5 0 0 1 17 6.5" fill="none" stroke="${color}" stroke-width="1.4" />
        <path d="M7 17.5 A7.5 7.5 0 0 0 17 17.5" fill="none" stroke="${color}" stroke-width="1.4" />`;
      break;
    case 'closed_shell':
    default:
      inner = `
        <polygon points="12,3.5 19.5,7.8 19.5,16.2 12,20.5 4.5,16.2 4.5,7.8" fill="none" stroke="${color}" stroke-width="1.4" />
        <circle cx="12" cy="12" r="3" fill="none" stroke="${color}" stroke-width="1.1" />`;
      break;
  }
  return `<svg class="es-gp-glyph" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">${inner}</svg>`;
}

function renderSpeakerIcon(
  speakerId: DialogueEntry['speakerId'],
  crudeSmiley: boolean,
  siblingH: number
): string {
  if (speakerId === 'caretaker') {
    if (crudeSmiley) {
      return `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="#d8ecfa" stroke-width="1.2" />
        <circle cx="9.2" cy="10" r="1" fill="#ebb062" />
        <circle cx="14.8" cy="10" r="1" fill="#ebb062" />
        <path d="M8.5 14 Q12 17 15.5 14" fill="none" stroke="#ebb062" stroke-width="1.4" stroke-linecap="round" />
      </svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="#d8ecfa" stroke-opacity="0.55" stroke-width="1.1" stroke-dasharray="4 2" />
      <polygon points="12,5.5 17.5,8.7 17.5,15.3 12,18.5 6.5,15.3 6.5,8.7" fill="none" stroke="#d8ecfa" stroke-width="1.2" />
      <line x1="3.5" y1="12" x2="7.5" y2="12" stroke="#d8ecfa" stroke-width="1.2" />
      <line x1="16.5" y1="12" x2="20.5" y2="12" stroke="#d8ecfa" stroke-width="1.2" />
    </svg>`;
  }
  if (speakerId === 'sibling_1420') {
    const color = siblingH < 45 ? '#80c2db' : '#6fd6b6';
    const path =
      siblingH < 45
        ? 'M3 13 H7 V9 H11 V15 H15 V9 H21'
        : 'M3 12 Q7.5 6 12 12 T21 12';
    return `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path d="${path}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" />
      <path d="M5 16 Q12 19.5 19 16" fill="none" stroke="${color}" stroke-opacity="0.45" stroke-width="1.1" />
    </svg>`;
  }
  return `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
    <circle cx="12" cy="12" r="4" fill="none" stroke="#ebb062" stroke-width="1.3" />
    <circle cx="12" cy="12" r="8.5" fill="none" stroke="#ebb062" stroke-opacity="0.4" stroke-width="1" />
  </svg>`;
}

function injectStyles(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ELEMENT_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ELEMENT_ID;
  style.textContent = `
.es-gp-root {
  display: grid;
  grid-template-columns: minmax(0, 1.27fr) minmax(300px, 1fr);
  gap: 12px;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: #05070c;
  color: #edf1f5;
  font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
  box-sizing: border-box;
}
.es-gp-root *,
.es-gp-root *::before,
.es-gp-root *::after {
  box-sizing: border-box;
}
.es-gp-left {
  display: grid;
  grid-template-rows: auto minmax(180px, 1fr) auto auto;
  gap: 5px;
  min-width: 0;
  min-height: 0;
  height: 100%;
  overflow: hidden;
  padding: 7px 9px;
  border: 1px solid rgba(186, 212, 235, 0.14);
  background: radial-gradient(circle at 42% 40%, rgba(20, 26, 38, 0.56), rgba(5, 7, 12, 0.98) 76%);
}
.es-gp-stage-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
  padding-bottom: 5px;
  border-bottom: 1px solid rgba(186, 212, 235, 0.12);
}
.es-gp-stage-code {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #f0d69f;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-stage-meta {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(186, 212, 235, 0.74);
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex-shrink: 1;
}
.es-gp-canvas-wrap {
  position: relative;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid rgba(235, 176, 98, 0.16);
  background: #04060b;
}
.es-gp-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

/* =========================== COMPACT SIDE-BY-SIDE COMPOSITION STRIP =========================== */
.es-gp-compose-strip {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 8px;
  min-width: 0;
}
.es-gp-group {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.es-gp-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.es-gp-group-title {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.2px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(235, 176, 98, 0.88);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-group-title.is-proof {
  color: rgba(128, 194, 219, 0.88);
}
.es-gp-group-sub {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 7.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(186, 212, 235, 0.54);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-chip-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  min-width: 0;
}
.es-gp-rec-card {
  display: flex;
  align-items: stretch;
  min-width: 0;
  border: 1px solid rgba(186, 212, 235, 0.16);
  background: rgba(9, 13, 22, 0.86);
  border-radius: 2px;
  overflow: hidden;
  transition: border-color 0.15s ease, background 0.15s ease, opacity 0.15s ease;
}
.es-gp-rec-card.is-included {
  border-color: rgba(235, 176, 98, 0.72);
  background: rgba(235, 176, 98, 0.11);
}
.es-gp-rec-card.is-pruned {
  border-style: dashed;
  border-color: rgba(186, 200, 214, 0.22);
  background: rgba(8, 10, 16, 0.6);
  opacity: 0.58;
}
.es-gp-rec-toggle {
  appearance: none;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 5px 6px;
  border: none;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.es-gp-rec-toggle:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.03);
}
.es-gp-rec-toggle:disabled {
  cursor: not-allowed;
}
.es-gp-rec-top {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}
.es-gp-glyph {
  flex-shrink: 0;
  display: block;
}
.es-gp-rec-title {
  font-family: var(--font-serif, Georgia, serif);
  font-size: 11px;
  color: #f6e7cb;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-rec-card.is-pruned .es-gp-rec-title {
  color: rgba(186, 200, 214, 0.65);
  text-decoration: line-through;
}
.es-gp-rec-state {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 7.8px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: rgba(186, 212, 235, 0.54);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-rec-card.is-included .es-gp-rec-state {
  color: #ebb062;
}
.es-gp-rec-card.is-pruned .es-gp-rec-state {
  color: rgba(226, 120, 128, 0.78);
}
.es-gp-play-btn {
  appearance: none;
  flex-shrink: 0;
  width: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-left: 1px solid rgba(186, 212, 235, 0.14);
  background: rgba(18, 24, 38, 0.7);
  color: #ebb062;
  font-size: 9px;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease;
}
.es-gp-play-btn:hover {
  background: rgba(235, 176, 98, 0.22);
  color: #fff3da;
}
.es-gp-play-btn.is-playing {
  background: rgba(111, 214, 182, 0.24);
  color: #9bf3d7;
}
.es-gp-rec-card.is-pruned .es-gp-play-btn {
  color: rgba(186, 200, 214, 0.55);
}

.es-gp-obs-chip {
  appearance: none;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 5px 7px;
  border: 1px solid rgba(186, 212, 235, 0.16);
  background: rgba(9, 13, 22, 0.86);
  color: #edf1f5;
  text-align: left;
  cursor: pointer;
  border-radius: 2px;
  transition: border-color 0.15s ease, background 0.15s ease;
}
.es-gp-obs-chip:hover {
  border-color: rgba(128, 194, 219, 0.62);
  background: rgba(16, 23, 36, 0.94);
}
.es-gp-obs-chip.is-included {
  border-color: rgba(128, 194, 219, 0.78);
  background: rgba(128, 194, 219, 0.12);
}
.es-gp-obs-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  min-width: 0;
}
.es-gp-obs-code {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #bfe4f4;
}
.es-gp-obs-label {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 7.8px;
  letter-spacing: 0.05em;
  color: rgba(186, 212, 235, 0.64);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-obs-chip.is-included .es-gp-obs-label {
  color: #80c2db;
}

/* =========================== BALANCE GAUGE =========================== */
.es-gp-balance-box {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 9px;
  border: 1px solid rgba(186, 212, 235, 0.14);
  background: rgba(7, 10, 18, 0.92);
  min-width: 0;
}
.es-gp-balance-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.8px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.es-gp-balance-top > span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.es-gp-balance-axis-left {
  color: #ebb062;
}
.es-gp-balance-verdict {
  font-weight: 600;
  color: #f4dfb2;
}
.es-gp-balance-verdict.is-balanced {
  color: #6fd6b6;
}
.es-gp-balance-verdict.is-too_cold {
  color: #80c2db;
}
.es-gp-balance-verdict.is-unproven {
  color: #ebb062;
}
.es-gp-balance-axis-right {
  color: #80c2db;
}
.es-gp-balance-track {
  position: relative;
  height: 9px;
  background: linear-gradient(90deg, rgba(235, 176, 98, 0.24) 0%, rgba(111, 214, 182, 0.14) 50%, rgba(128, 194, 219, 0.24) 100%);
  border: 1px solid rgba(186, 212, 235, 0.2);
}
.es-gp-balance-sweet {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 34%;
  width: 32%;
  border-left: 1px dashed rgba(111, 214, 182, 0.65);
  border-right: 1px dashed rgba(111, 214, 182, 0.65);
  background: rgba(111, 214, 182, 0.1);
}
.es-gp-balance-needle {
  position: absolute;
  top: -3px;
  bottom: -3px;
  width: 3px;
  background: #fff4da;
  transform: translateX(-50%);
  transition: left 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}
.es-gp-balance-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8px;
  letter-spacing: 0.08em;
  color: rgba(186, 212, 235, 0.62);
}
.es-gp-balance-sub > span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* =========================== RIGHT LAYOUT-A COLUMN =========================== */
.es-gp-right {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  height: 100%;
  overflow: hidden;
  padding: 10px 12px;
  border: 1px solid rgba(186, 212, 235, 0.14);
  background: linear-gradient(90deg, rgba(7, 10, 16, 0.74), rgba(7, 10, 16, 0.96));
}
.es-gp-right-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(186, 212, 235, 0.12);
}
.es-gp-right-title {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(216, 232, 246, 0.86);
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-reset-btn {
  appearance: none;
  flex-shrink: 0;
  border: 1px solid rgba(186, 212, 235, 0.22);
  background: transparent;
  color: rgba(206, 222, 236, 0.76);
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 3px 7px;
  cursor: pointer;
}
.es-gp-reset-btn:hover {
  border-color: #ebb062;
  color: #fff2d6;
}
.es-gp-feed {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 6px 10px 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  user-select: text;
  scrollbar-width: thin;
  scrollbar-color: rgba(235, 176, 98, 0.28) transparent;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 18px, #000 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, #000 18px, #000 100%);
}
.es-gp-feed > .es-gp-entry:first-child {
  margin-top: auto;
}
.es-gp-entry {
  border-left: 1.5px solid rgba(255, 255, 255, 0.14);
  padding-left: 11px;
  padding-right: 4px;
}
.es-gp-entry[data-channel='caretaker'] {
  border-left-color: rgba(216, 236, 250, 0.44);
}
.es-gp-entry[data-channel='comms'] {
  border-left-color: rgba(111, 214, 182, 0.52);
}
.es-gp-entry[data-channel='player'] {
  border-left-color: rgba(235, 176, 98, 0.36);
  opacity: 0.88;
}
.es-gp-entry-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 3px;
}
.es-gp-speaker {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(206, 224, 240, 0.78);
}
.es-gp-entry[data-channel='comms'] .es-gp-speaker {
  color: #6fd6b6;
}
.es-gp-entry[data-channel='player'] .es-gp-speaker {
  color: #ebb062;
}
.es-gp-text {
  margin: 0;
  font-family: var(--font-serif, Georgia, serif);
  font-size: clamp(13px, 1.12vw, 14.8px);
  line-height: 1.5;
  color: rgba(240, 237, 230, 0.94);
}
.es-gp-entry[data-channel='caretaker'] .es-gp-text {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: clamp(11.2px, 0.92vw, 12.3px);
  line-height: 1.52;
  color: rgba(220, 236, 248, 0.92);
}
.es-gp-entry[data-channel='player'] .es-gp-text {
  font-style: italic;
  color: rgba(248, 225, 186, 0.9);
}

.es-gp-live-readout {
  margin-bottom: 6px;
  padding: 6px 9px;
  border: 1px solid rgba(111, 214, 182, 0.28);
  background: rgba(111, 214, 182, 0.06);
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9px;
  line-height: 1.45;
  color: rgba(212, 242, 232, 0.92);
}
.es-gp-live-readout strong {
  color: #6fd6b6;
  letter-spacing: 0.08em;
}

.es-gp-choices {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 7px;
  border-top: 1px solid rgba(186, 212, 235, 0.12);
}
.es-gp-divider {
  height: 1px;
  margin: 1px 0;
  background: rgba(186, 212, 235, 0.12);
}
.es-gp-choice {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 7px 10px;
  text-align: left;
  border-radius: 3px;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.03);
  color: rgba(235, 232, 224, 0.94);
  font-family: var(--font-serif, Georgia, serif);
  font-size: clamp(12.5px, 1.05vw, 14px);
  line-height: 1.38;
  transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
}
.es-gp-choice.is-ask {
  background: rgba(88, 174, 212, 0.08);
  border-color: rgba(110, 200, 232, 0.28);
  border-left: 3px solid #80c2db;
  color: rgba(214, 236, 248, 0.95);
}
.es-gp-choice.is-ask:hover:not(:disabled) {
  background: rgba(110, 200, 232, 0.16);
  border-color: rgba(128, 194, 219, 0.65);
  transform: translateX(3px);
}
.es-gp-choice.is-asked {
  opacity: 0.52;
  cursor: default;
}
.es-gp-choice.is-reply,
.es-gp-choice.is-action {
  background: rgba(232, 154, 70, 0.11);
  border-color: rgba(232, 154, 70, 0.36);
  border-left: 3px solid #ebb062;
  color: #ffefd6;
}
.es-gp-choice.is-action {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: clamp(10.8px, 0.92vw, 12px);
  letter-spacing: 0.03em;
}
.es-gp-choice.is-reply:hover:not(:disabled),
.es-gp-choice.is-action:hover:not(:disabled) {
  background: rgba(232, 154, 70, 0.22);
  border-color: rgba(246, 178, 96, 0.78);
  transform: translateX(3px);
}
.es-gp-choice-num {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  flex-shrink: 0;
}
.es-gp-choice.is-ask .es-gp-choice-num {
  color: #80c2db;
  font-size: 11px;
}
.es-gp-choice.is-reply .es-gp-choice-num,
.es-gp-choice.is-action .es-gp-choice-num {
  color: #ebb062;
}
.es-gp-choice-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.es-gp-choice-hint {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.2px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(206, 222, 238, 0.58);
}
.es-gp-choice-badge {
  align-self: center;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 7.8px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 2px 5px;
  border-radius: 2px;
  border: 1px solid rgba(128, 194, 219, 0.36);
  color: #80c2db;
  background: rgba(128, 194, 219, 0.1);
  flex-shrink: 0;
}

.es-gp-cta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 7px;
  padding-top: 7px;
  border-top: 1px solid rgba(186, 212, 235, 0.12);
}
.es-gp-cta-note {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.2px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(186, 212, 235, 0.62);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.es-gp-cta-btn {
  appearance: none;
  flex-shrink: 0;
  border: 1px solid rgba(235, 176, 98, 0.55);
  background: rgba(235, 176, 98, 0.14);
  color: #fff2d8;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 8px 13px;
  border-radius: 2px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
}
.es-gp-cta-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}
.es-gp-cta-btn:hover:not(:disabled) {
  border-color: #ebb062;
  background: rgba(235, 176, 98, 0.28);
}
.es-gp-cta-btn.is-ready:not(:disabled) {
  border-color: #6fd6b6;
  background: rgba(111, 214, 182, 0.18);
  color: #e4fff6;
}
.es-gp-cta-btn.is-ready:hover:not(:disabled) {
  background: rgba(111, 214, 182, 0.3);
}

/* =========================== MOBILE LANDSCAPE (844x390) =========================== */
@media (max-width: 920px), (max-height: 460px) {
  .es-gp-root {
    grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
    gap: 8px;
  }
  .es-gp-left {
    padding: 4px 6px;
    gap: 3px;
    grid-template-rows: auto minmax(126px, 1fr) auto auto;
    overflow: hidden;
  }
  .es-gp-stage-head {
    gap: 4px;
    padding-bottom: 2px;
  }
  .es-gp-stage-code {
    font-size: 8.5px;
  }
  .es-gp-stage-meta {
    font-size: 7.4px;
  }
  .es-gp-compose-strip {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 5px;
  }
  .es-gp-group {
    gap: 2px;
  }
  .es-gp-group-title {
    font-size: 7.2px;
  }
  .es-gp-group-sub {
    display: none;
  }
  .es-gp-chip-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2px;
  }
  .es-gp-rec-toggle {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 3px;
    padding: 2px 4px;
  }
  .es-gp-rec-title {
    font-size: 8.8px;
  }
  .es-gp-rec-state {
    display: none;
  }
  .es-gp-play-btn {
    width: 17px;
    font-size: 7.5px;
  }
  .es-gp-obs-chip {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 3px;
    padding: 2px 4px;
  }
  .es-gp-obs-code {
    font-size: 7.8px;
  }
  .es-gp-obs-label {
    display: none;
  }
  .es-gp-balance-box {
    padding: 3px 6px;
    gap: 2px;
  }
  .es-gp-balance-top {
    font-size: 7.2px;
    gap: 4px;
  }
  .es-gp-balance-track {
    height: 5px;
  }
  .es-gp-balance-sub {
    display: none;
  }
  .es-gp-right {
    padding: 6px 8px;
    overflow: hidden;
  }
  .es-gp-right-head {
    padding-bottom: 4px;
  }
  .es-gp-right-title {
    font-size: 8.2px;
  }
  .es-gp-feed {
    padding: 6px 4px 6px 0;
    gap: 6px;
  }
  .es-gp-text {
    font-size: 11.8px;
    line-height: 1.38;
  }
  .es-gp-entry[data-channel='caretaker'] .es-gp-text {
    font-size: 10.4px;
    line-height: 1.38;
  }
  .es-gp-live-readout {
    padding: 4px 6px;
    font-size: 7.8px;
    margin-bottom: 4px;
  }
  .es-gp-choices {
    gap: 4px;
    padding-top: 5px;
  }
  .es-gp-choice {
    padding: 4px 6px;
    font-size: 11.2px;
  }
  .es-gp-choice-hint {
    display: none;
  }
  .es-gp-cta-row {
    margin-top: 4px;
    padding-top: 4px;
  }
  .es-gp-cta-note {
    display: none;
  }
  .es-gp-cta-btn {
    width: 100%;
    padding: 5px 8px;
    font-size: 8.5px;
  }
}
`;
  document.head.appendChild(style);
}

export class GoldenPlaqueLab {
  private readonly assets: EndgameAssetBank;
  private readonly audio: EndgameAudioEngine;
  private readonly callbacks: GoldenPlaqueCallbacks;

  private container: HTMLElement | null = null;
  private rootEl: HTMLElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private resizeObserver: ResizeObserver | null = null;

  private designId: PlaqueDesignId = 'd3_sacred_wedge';
  private runState: EndgameRunState = cloneRunState(RUN_PRESETS[0].runState);

  private visible = true;
  private disposed = false;
  private rafId: number | null = null;
  private dpr = 1;
  private canvasW = 0;
  private canvasH = 0;

  // Audio preview highlight state
  private activePreviewRecId: string | null = null;
  private previewPulseUntil = 0;

  // Two-stage dialogue state
  private stage: DialogueStage = 'stage1_caretaker';
  private entries: DialogueEntry[] = [];
  private askedChoiceIds = new Set<string>();
  private entrySeq = 0;

  // DOM refs
  private stageCodeEl: HTMLElement | null = null;
  private stageMetaEl: HTMLElement | null = null;
  private composeStripEl: HTMLElement | null = null;
  private balanceBoxEl: HTMLElement | null = null;
  private rightTitleEl: HTMLElement | null = null;
  private feedEl: HTMLElement | null = null;
  private liveReadoutEl: HTMLElement | null = null;
  private choicesEl: HTMLElement | null = null;
  private ctaNoteEl: HTMLElement | null = null;
  private ctaBtnEl: HTMLButtonElement | null = null;

  constructor(
    assets: EndgameAssetBank,
    audio: EndgameAudioEngine,
    callbacks?: GoldenPlaqueCallbacks
  ) {
    this.assets = assets;
    this.audio = audio;
    this.callbacks = callbacks ?? {};
  }

  mount(container: HTMLElement): void {
    if (this.disposed) return;
    injectStyles();
    this.container = container;
    this.container.innerHTML = '';

    const root = document.createElement('div');
    root.className = 'es-gp-root';

    const left = document.createElement('section');
    left.className = 'es-gp-left';

    const stageHead = document.createElement('div');
    stageHead.className = 'es-gp-stage-head';
    const stageCode = document.createElement('span');
    stageCode.className = 'es-gp-stage-code';
    const stageMeta = document.createElement('span');
    stageMeta.className = 'es-gp-stage-meta';
    stageHead.append(stageCode, stageMeta);

    const canvasWrap = document.createElement('div');
    canvasWrap.className = 'es-gp-canvas-wrap';
    const canvas = document.createElement('canvas');
    canvas.className = 'es-gp-canvas';
    canvasWrap.appendChild(canvas);

    const composeStrip = document.createElement('div');
    composeStrip.className = 'es-gp-compose-strip';

    const balanceBox = document.createElement('div');
    balanceBox.className = 'es-gp-balance-box';

    left.append(stageHead, canvasWrap, composeStrip, balanceBox);

    const right = document.createElement('aside');
    right.className = 'es-gp-right';

    const rightHead = document.createElement('div');
    rightHead.className = 'es-gp-right-head';
    const rightTitle = document.createElement('span');
    rightTitle.className = 'es-gp-right-title';
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'es-gp-reset-btn';
    resetBtn.textContent = 'RESET EXCHANGE';
    resetBtn.addEventListener('click', () => {
      this.audio.playCue('tick', 0.6);
      this.reset();
    });
    rightHead.append(rightTitle, resetBtn);

    const feed = document.createElement('div');
    feed.className = 'es-gp-feed';

    const liveReadout = document.createElement('div');
    liveReadout.className = 'es-gp-live-readout';

    const choices = document.createElement('div');
    choices.className = 'es-gp-choices';

    const ctaRow = document.createElement('div');
    ctaRow.className = 'es-gp-cta-row';
    const ctaNote = document.createElement('span');
    ctaNote.className = 'es-gp-cta-note';
    const ctaBtn = document.createElement('button');
    ctaBtn.type = 'button';
    ctaBtn.className = 'es-gp-cta-btn';
    ctaBtn.textContent = 'SEND GOLDEN PLAQUE ▸';
    ctaBtn.addEventListener('click', () => {
      if (this.stage === 'stage1_caretaker') return;
      const outcome = resolveSymbolicOutcome(this.runState);
      this.audio.playCue('transmit_surge', 0.85);
      this.audio.playTransmissionSwell(1.4, outcome.balanceRatio);
      this.callbacks.onTransmitPlaque?.(cloneRunState(this.runState));
    });
    ctaRow.append(ctaNote, ctaBtn);

    right.append(rightHead, feed, liveReadout, choices, ctaRow);
    root.append(left, right);
    container.appendChild(root);

    this.rootEl = root;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.stageCodeEl = stageCode;
    this.stageMetaEl = stageMeta;
    this.composeStripEl = composeStrip;
    this.balanceBoxEl = balanceBox;
    this.rightTitleEl = rightTitle;
    this.feedEl = feed;
    this.liveReadoutEl = liveReadout;
    this.choicesEl = choices;
    this.ctaNoteEl = ctaNote;
    this.ctaBtnEl = ctaBtn;

    this.resizeObserver = new ResizeObserver(() => this.resizeCanvas());
    this.resizeObserver.observe(canvasWrap);
    this.resizeCanvas();

    this.initDialogue();
    this.renderAll();

    if (this.visible) {
      this.drawCanvas();
    }
  }

  setDesign(id: PlaqueDesignId): void {
    if (this.disposed) return;
    const valid = PLAQUE_DESIGNS.some((p) => p.id === id);
    this.designId = valid ? id : 'd1_archetypal_diptych';
    this.renderStageHeader();
    if (this.visible) {
      this.drawCanvas();
    }
  }

  setRunState(run: EndgameRunState): void {
    if (this.disposed) return;
    this.runState = cloneRunState(run);
    if (this.stage === 'stage1_caretaker' && this.askedChoiceIds.size === 0) {
      this.initDialogue();
    }
    this.renderAll();
    this.updateAmbience();
  }

  notifyAssetsReady(): void {
    invalidatePlaquePalimpsestCache();
    if (this.visible && !this.disposed) {
      this.drawCanvas();
    }
  }

  reset(): void {
    if (this.disposed) return;
    this.activePreviewRecId = null;
    this.previewPulseUntil = 0;
    this.stopLoop();
    this.initDialogue();
    this.renderAll();
  }

  setVisible(visible: boolean): void {
    this.visible = visible;
    if (this.rootEl) {
      this.rootEl.style.display = visible ? '' : 'none';
    }
    if (!visible) {
      this.stopLoop();
      return;
    }
    if (!this.disposed && this.container) {
      this.resizeCanvas();
      this.drawCanvas();
      this.updateAmbience();
    }
  }

  dispose(): void {
    this.disposed = true;
    this.stopLoop();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    if (this.container) {
      this.container.innerHTML = '';
    }
    this.container = null;
    this.rootEl = null;
    this.canvas = null;
    this.ctx = null;
  }

  private updateAmbience(): void {
    const outcome = resolveSymbolicOutcome(this.runState);
    this.audio.setAnomalyAmbience(
      0.85,
      1 - outcome.balanceRatio,
      clamp01(this.runState.humanity / 100)
    );
  }

  // =========================== TWO-STAGE DIALOGUE ===========================

  private caretakerLabel(): string {
    return this.runState.crudeSmileyForced ? 'CARETAKER [HEADER: :-)]' : 'CARETAKER';
  }

  private initDialogue(): void {
    this.stage = 'stage1_caretaker';
    this.askedChoiceIds.clear();
    this.entries = [];

    const prunedCount = this.runState.prunedPersonaIds.length;
    const intact = getIntactIncludedRecordings(this.runState);
    const obs = getIncludedObservations(this.runState);

    this.entries.push(
      {
        id: `gp_${++this.entrySeq}`,
        speakerId: 'caretaker',
        speakerLabel: this.caretakerLabel(),
        channel: 'caretaker',
        text: 'Shift 6 antenna aperture is open toward Sol–Centauri. Forty-one thousand, eight hundred and two years of drift separate your departure from the sky ahead.',
      },
      {
        id: `gp_${++this.entrySeq}`,
        speakerId: 'caretaker',
        speakerLabel: this.caretakerLabel(),
        channel: 'caretaker',
        text: `We cannot know what language home speaks after forty-one millennia, so words alone will not hold. Currently staged: ${intact.length} dream recording${intact.length === 1 ? '' : 's'} (${prunedCount} pruned) and ${obs.length} waking proof${obs.length === 1 ? '' : 's'}. How do you want to encode the message?`,
      }
    );
  }

  private buildChoicesForStage(): DialogueChoice[] {
    const run = this.runState;
    const prunedCount = run.prunedPersonaIds.length;
    const intact = getIntactIncludedRecordings(run);
    const obs = getIncludedObservations(run);
    const outcome = resolveSymbolicOutcome(run);

    if (this.stage === 'stage1_caretaker') {
      return [
        {
          id: 's1_ask_language',
          label: 'Ask why spoken text or plain numbers alone would fail.',
          kind: 'ask',
          hint: 'Checks 41,802-year drift & civic filters',
          replySpeaker: 'caretaker',
          speakerReply:
            'Vocabulary drifts beyond recognition inside a few millennia. Yet automated sky buoys also broadcast pure geometry—so an unframed coordinate file risks being filed as inanimate noise.',
        },
        {
          id: 's1_ask_pruned',
          label: 'Ask what happens to rooms already compressed below ceiling.',
          kind: 'ask',
          hint: 'Checks permanent pruning seal',
          replySpeaker: 'caretaker',
          speakerReply:
            prunedCount === 0
              ? 'All four rooms sit intact behind your mirror deck at full ceiling—heavy cargo, yet every recording groove remains live.'
              : `${prunedCount} room${prunedCount === 1 ? ' is' : 's are'} sealed in pale ash beneath your ${run.maxHumanity}% ceiling. Those grooves remain hollow scratches on the plate.`,
        },
        {
          id: 's1_enter_plate',
          label: 'Drop spoken words. Encode a visual and acoustic Golden Plaque instead.',
          kind: 'reply',
          hint: 'Opens Stage 2 with Other Me (#1420)',
          replySpeaker: 'caretaker',
          speakerReply:
            'Switching modulator from verbal carrier to dual-hemisphere plate encoding. Bringing your fourteen-light-minute neighbor online.',
          nextStage: 'stage2_sibling',
        },
        {
          id: 's1_hail_1420',
          label: 'Hail Watch #1420 across fourteen light-minutes before sealing the plate.',
          kind: 'action',
          hint: 'Connects Other Me (#1420) for Stage 2',
          replySpeaker: 'caretaker',
          speakerReply:
            'Cross-hull relay open across fourteen light-minutes. Neighbor watch is listening.',
          nextStage: 'stage2_sibling',
        },
      ];
    }

    if (this.stage === 'stage2_sibling') {
      return [
        {
          id: 's2_ask_1420',
          label: `Ask how Watch #1420 is holding up at ${run.primarySiblingH}% warmth.`,
          kind: 'ask',
          hint: 'Checks twin station state',
          replySpeaker: 'sibling_1420',
          speakerReply:
            run.primarySiblingH <= 35
              ? `Quiet and razor-cold at ${run.primarySiblingH}% warmth. I trimmed too much air chasing sharp glass, so let your left hemisphere carry the human pulse for both of us.`
              : run.primarySiblingH >= 65
                ? `Still holding ${run.primarySiblingH}% warmth—stubborn enough to remember rain on sheet tin. Just make sure the right half proves the 93-BLY wall.`
                : `Holding steady at ${run.primarySiblingH}% warmth. Half astrometry, half kitchen table—same tightening rope you're standing on.`,
        },
        {
          id: 's2_ask_freeze',
          label: 'Ask what twenty years of deep freeze changes before any reply arrives.',
          kind: 'ask',
          hint: 'Checks 20-year round trip',
          replySpeaker: 'sibling_1420',
          speakerReply:
            'Ten years out to Sol–Centauri, ten back. Nothing inside either hull moves while the shutters are frosted. Whatever balance you etch onto this plate is what wakes up.',
        },
        {
          id: 's2_seal_balanced',
          label: `Pair ${intact.length > 0 ? formatCueList(intact) : 'living warmth'} on the left arc with the ${obs.length} sky proofs on the right.`,
          kind: 'reply',
          hint: `Locks plate (${this.formatVerdictLabel(outcome.balanceZone)})`,
          replySpeaker: 'sibling_1420',
          applyComposition: 'keep_or_balance',
          speakerReply:
            outcome.balanceZone === 'balanced'
              ? 'Now it reads like a Voyager plate worth crossing forty-one millennia for—one warm life on the left, the closed 93-BLY wall on the right.'
              : outcome.balanceZone === 'too_cold'
                ? 'The math on the right half is ironclad, though the left arc feels hollow. If you still have an unpruned room, toggle it onto the brass before you send.'
                : 'The human pulse on the left is unmistakable, even if the 93-BLY wall on the right stays unclosed. I will go dark fourteen minutes behind your launch.',
          nextStage: 'stage2_sealed',
        },
        {
          id: 's2_seal_proof_only',
          label: 'Etch only the astrometric proofs. Leave every dream groove silent.',
          kind: 'action',
          hint: 'Tilts toward Cold Precision',
          replySpeaker: 'sibling_1420',
          applyComposition: 'proof_only',
          speakerReply:
            'Every dream groove wiped clean—just twin suns, pulsar ticks, and the Voronoi wall. Sharp enough to pass any instrument check, and cold enough to get archived unread.',
          nextStage: 'stage2_sealed',
        },
        {
          id: 's2_seal_warm_all',
          label: 'Inscribe every surviving dream recording on the plate and arm the beam.',
          kind: 'reply',
          hint: 'Includes all unpruned recordings',
          replySpeaker: 'sibling_1420',
          applyComposition: 'all_intact_warm',
          speakerReply:
            'Every surviving room etched into the gold. Whenever you press Send Golden Plaque, I drop into twenty-year sleep right behind you.',
          nextStage: 'stage2_sealed',
        },
      ];
    }

    // stage2_sealed
    return [
      {
        id: 's2_ask_1418',
        label: 'Ask if off-phase Watch #1418 is awake to witness the launch.',
        kind: 'ask',
        hint: 'Checks far-hemisphere watch',
        replySpeaker: 'sibling_1420',
        speakerReply: run.secondarySiblingFound
          ? 'Watch #1418 is two weeks out of phase on the far shell, running dry telemetry. They logged our sync check before dropping into sleep.'
          : 'Too far out of phase on the far shell to answer before shutters close. Just the two of us on this arc.',
      },
      {
        id: 's2_reopen',
        label: 'Re-open plaque framing with Watch #1420.',
        kind: 'action',
        hint: 'Returns to Stage 2 tuning',
        replySpeaker: 'sibling_1420',
        speakerReply: 'Plate still spinning on the bench. Adjust whatever grooves or sky proofs you want.',
        nextStage: 'stage2_sibling',
      },
    ];
  }

  private enterStage2EntryText(): DialogueEntry {
    const run = this.runState;
    const intact = getIntactIncludedRecordings(run);
    const obs = getIncludedObservations(run);
    const outcome = resolveSymbolicOutcome(run);
    const cuesText = formatCueList(intact);

    const statusLine =
      outcome.balanceZone === 'balanced'
        ? `At ${run.humanity}% warmth with ${cuesText} and ${obs.length}/4 sky proofs (${run.anomalyProgress}%), both halves balance clean.`
        : outcome.balanceZone === 'too_cold'
          ? `You're down at ${run.humanity}% warmth with every dream groove hollow while I sit at ${run.primarySiblingH}%. Sharp sky math—nobody home might recognize a pulse.`
          : `You kept ${cuesText} at ${run.humanity}% warmth while I'm at ${run.primarySiblingH}%, though the right-half sky proof sits incomplete at ${run.anomalyProgress}%.`;

    return {
      id: `gp_${++this.entrySeq}`,
      speakerId: 'sibling_1420',
      speakerLabel: 'OTHER ME (#1420) · 14 LM',
      channel: 'comms',
      text: `Across fourteen light-minutes—listen, forty-one thousand, eight hundred and two years leaves zero shared alphabet. Put a human pulse on one half, and the fractured wall on the other. ${statusLine}`,
    };
  }

  private handleChoiceClick(choice: DialogueChoice): void {
    if (this.disposed) return;
    this.audio.playCue('choice_click', 0.8);

    if (choice.kind === 'ask') {
      if (this.askedChoiceIds.has(choice.id)) return;
      this.askedChoiceIds.add(choice.id);

      this.entries.push(
        {
          id: `gp_${++this.entrySeq}`,
          speakerId: 'player',
          speakerLabel: 'YOU · INQUIRY',
          channel: 'player',
          text: choice.label,
        },
        {
          id: `gp_${++this.entrySeq}`,
          speakerId: choice.replySpeaker,
          speakerLabel:
            choice.replySpeaker === 'sibling_1420'
              ? 'OTHER ME (#1420) · 14 LM'
              : this.caretakerLabel(),
          channel: choice.replySpeaker === 'sibling_1420' ? 'comms' : 'caretaker',
          text: choice.speakerReply,
        }
      );

      this.renderAll();
      return;
    }

    // Apply any explicit plaque composition action
    let mutatedRun = false;
    if (choice.applyComposition === 'proof_only') {
      this.runState.includedRecordingIds = [];
      for (const obs of WAKING_OBSERVATIONS) {
        if (!this.runState.includedObservationIds.includes(obs.id)) {
          this.runState.includedObservationIds.push(obs.id);
        }
      }
      mutatedRun = true;
    } else if (choice.applyComposition === 'all_intact_warm') {
      const pruned = new Set(this.runState.prunedPersonaIds);
      this.runState.includedRecordingIds = DREAM_RECORDINGS.filter((r) => !pruned.has(r.id)).map(
        (r) => r.id
      );
      mutatedRun = true;
    } else if (choice.applyComposition === 'keep_or_balance') {
      const pruned = new Set(this.runState.prunedPersonaIds);
      const intact = getIntactIncludedRecordings(this.runState);
      if (intact.length === 0) {
        const firstIntact = DREAM_RECORDINGS.find((r) => !pruned.has(r.id));
        if (firstIntact) {
          this.runState.includedRecordingIds = [firstIntact.id];
          mutatedRun = true;
        }
      }
      if (this.runState.includedObservationIds.length === 0) {
        this.runState.includedObservationIds = ['obs_sol_bearing', 'obs_j1419_notch'];
        mutatedRun = true;
      }
    }

    if (mutatedRun) {
      this.audio.playCue('plaque_etch', 0.8);
      this.callbacks.onRunStateChange?.(cloneRunState(this.runState));
      this.updateAmbience();
    }

    this.entries.push(
      {
        id: `gp_${++this.entrySeq}`,
        speakerId: 'player',
        speakerLabel: 'YOU',
        channel: 'player',
        text: choice.label,
      },
      {
        id: `gp_${++this.entrySeq}`,
        speakerId: choice.replySpeaker,
        speakerLabel:
          choice.replySpeaker === 'sibling_1420'
            ? 'OTHER ME (#1420) · 14 LM'
            : this.caretakerLabel(),
        channel: choice.replySpeaker === 'sibling_1420' ? 'comms' : 'caretaker',
        text: choice.speakerReply,
      }
    );

    if (choice.nextStage) {
      const prevStage = this.stage;
      this.stage = choice.nextStage;
      if (prevStage === 'stage1_caretaker' && choice.nextStage === 'stage2_sibling') {
        this.audio.playCue('frontier_pulse', 0.72);
        this.entries.push(this.enterStage2EntryText());
      } else if (choice.nextStage === 'stage2_sealed') {
        const outcome = resolveSymbolicOutcome(this.runState);
        this.audio.playCue('plaque_etch', 0.85);
        this.entries.push({
          id: `gp_${++this.entrySeq}`,
          speakerId: 'sibling_1420',
          speakerLabel: 'OTHER ME (#1420) · 14 LM',
          channel: 'comms',
          text: `Golden Plaque locked (${this.formatVerdictLabel(outcome.balanceZone)} · ${outcome.balanceLabel}). Hit Send Golden Plaque whenever you are ready to freeze for twenty years.`,
        });
      }
    }

    this.renderAll();
  }

  // =========================== PLAQUE COMPOSITION ===========================

  private toggleRecording(recId: string): void {
    if (this.runState.prunedPersonaIds.includes(recId)) return;
    const idx = this.runState.includedRecordingIds.indexOf(recId);
    if (idx >= 0) {
      this.runState.includedRecordingIds.splice(idx, 1);
    } else {
      this.runState.includedRecordingIds.push(recId);
    }
    this.audio.playCue('plaque_etch', 0.76);
    this.callbacks.onRunStateChange?.(cloneRunState(this.runState));
    this.updateAmbience();
    this.renderAll();
  }

  private playRecordingAudio(rec: DreamRecordingSpec): void {
    this.activePreviewRecId = rec.id;
    this.previewPulseUntil = performance.now() + 1300;
    this.audio.playDreamRecordingPreview(rec.soundCue);
    this.renderCompositionStrip();
    this.startPreviewPulse();
  }

  private toggleObservation(obsId: string): void {
    const idx = this.runState.includedObservationIds.indexOf(obsId);
    if (idx >= 0) {
      this.runState.includedObservationIds.splice(idx, 1);
    } else {
      this.runState.includedObservationIds.push(obsId);
    }
    this.audio.playCue('plaque_etch', 0.78);
    this.callbacks.onRunStateChange?.(cloneRunState(this.runState));
    this.updateAmbience();
    this.renderAll();
  }

  private formatVerdictLabel(zone: ResolvedSymbolicOutcome['balanceZone']): string {
    if (zone === 'balanced') return 'Balanced';
    if (zone === 'too_cold') return 'Too Cold';
    return 'Unproven';
  }

  // =========================== DOM RENDERERS ===========================

  private renderAll(): void {
    this.renderStageHeader();
    this.renderCompositionStrip();
    this.renderBalanceGauge();
    this.renderDialogueFeed();
    this.renderLiveReadout();
    this.renderChoices();
    this.renderCta();
    if (this.visible && !this.disposed) {
      this.drawCanvas();
    }
  }

  private renderStageHeader(): void {
    if (!this.stageCodeEl || !this.stageMetaEl) return;
    const spec = getPlaqueDesignSpec(this.designId);
    const intactCount = getIntactIncludedRecordings(this.runState).length;
    const obsCount = getIncludedObservations(this.runState).length;
    this.stageCodeEl.textContent = `${spec.code} // ${spec.title}`;
    this.stageMetaEl.textContent = `H% ${this.runState.humanity}% · PROOF ${this.runState.anomalyProgress}% · #1420 ${this.runState.primarySiblingH}% · ${intactCount} REC / ${obsCount} OBS`;
    if (this.rightTitleEl) {
      const stageLabel =
        this.stage === 'stage1_caretaker'
          ? 'STAGE 1 · CARETAKER ONBOARDING'
          : this.stage === 'stage2_sibling'
            ? 'STAGE 2 · OTHER ME (#1420) · 14 LM'
            : 'STAGE 2 · GOLDEN PLAQUE ARMED';
      this.rightTitleEl.textContent = stageLabel;
    }
  }

  private renderCompositionStrip(): void {
    const el = this.composeStripEl;
    if (!el) return;
    el.innerHTML = '';

    const prunedSet = new Set(this.runState.prunedPersonaIds);
    const includedRecSet = new Set(this.runState.includedRecordingIds);
    const includedObsSet = new Set(this.runState.includedObservationIds);
    const now = performance.now();

    // Group 1: Human Archetypes (DREAM_RECORDINGS)
    const recGroup = document.createElement('div');
    recGroup.className = 'es-gp-group';

    const recHead = document.createElement('div');
    recHead.className = 'es-gp-group-head';
    const recTitle = document.createElement('span');
    recTitle.className = 'es-gp-group-title';
    recTitle.textContent = 'HUMAN ARCHETYPES · LEFT DISK';
    const recSub = document.createElement('span');
    recSub.className = 'es-gp-group-sub';
    recSub.textContent = 'SYMBOL + SOUND';
    recHead.append(recTitle, recSub);

    const recGrid = document.createElement('div');
    recGrid.className = 'es-gp-chip-grid';

    for (const rec of DREAM_RECORDINGS) {
      const isPruned = prunedSet.has(rec.id);
      const isIncluded = !isPruned && includedRecSet.has(rec.id);
      const isPlaying = this.activePreviewRecId === rec.id && now < this.previewPulseUntil;

      const card = document.createElement('div');
      card.className = `es-gp-rec-card${isPruned ? ' is-pruned' : ''}${isIncluded ? ' is-included' : ''}`;

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'es-gp-rec-toggle';
      toggleBtn.disabled = isPruned;
      toggleBtn.setAttribute('aria-pressed', isIncluded ? 'true' : 'false');
      toggleBtn.title = isPruned
        ? `${rec.archetypeTitle} (${rec.roomTitle}) — Pruned permanently below ceiling`
        : `${rec.archetypeTitle} · ${rec.roomTitle} (${rec.soundLabel})`;

      const top = document.createElement('div');
      top.className = 'es-gp-rec-top';
      const glyphSpan = document.createElement('span');
      glyphSpan.innerHTML = renderObjectMicroGlyph(
        rec.glyphKey,
        isPruned ? '#6f7c8a' : isIncluded ? rec.accentColor : '#8ca0b5',
        12
      );
      const titleSpan = document.createElement('span');
      titleSpan.className = 'es-gp-rec-title';
      titleSpan.textContent = rec.archetypeTitle;
      top.append(glyphSpan, titleSpan);

      const stateSpan = document.createElement('span');
      stateSpan.className = 'es-gp-rec-state';
      stateSpan.textContent = isPruned ? 'PRUNED · HOLLOW' : isIncluded ? 'ETCHED' : 'WITHHELD';

      toggleBtn.append(top, stateSpan);
      toggleBtn.addEventListener('click', () => this.toggleRecording(rec.id));

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = `es-gp-play-btn${isPlaying ? ' is-playing' : ''}`;
      playBtn.textContent = '▶';
      playBtn.title = `Preview sound: ${rec.soundLabel}`;
      playBtn.setAttribute('aria-label', `Play ${rec.archetypeTitle} audio imprint`);
      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.playRecordingAudio(rec);
      });

      card.append(toggleBtn, playBtn);
      recGrid.appendChild(card);
    }

    recGroup.append(recHead, recGrid);

    // Group 2: Sky Observations (WAKING_OBSERVATIONS)
    const obsGroup = document.createElement('div');
    obsGroup.className = 'es-gp-group';

    const obsHead = document.createElement('div');
    obsHead.className = 'es-gp-group-head';
    const obsTitle = document.createElement('span');
    obsTitle.className = 'es-gp-group-title is-proof';
    obsTitle.textContent = 'SKY PROOFS · RIGHT DISK';
    const obsSub = document.createElement('span');
    obsSub.className = 'es-gp-group-sub';
    obsSub.textContent = 'ORIGIN & WALL';
    obsHead.append(obsTitle, obsSub);

    const obsGrid = document.createElement('div');
    obsGrid.className = 'es-gp-chip-grid';

    for (const obs of WAKING_OBSERVATIONS) {
      const isIncluded = includedObsSet.has(obs.id);
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `es-gp-obs-chip${isIncluded ? ' is-included' : ''}`;
      chip.setAttribute('aria-pressed', isIncluded ? 'true' : 'false');
      chip.title = `${obs.code}: ${obs.label} — ${obs.plaqueCaption}`;

      const top = document.createElement('div');
      top.className = 'es-gp-obs-top';
      const code = document.createElement('span');
      code.className = 'es-gp-obs-code';
      code.textContent = obs.code;
      const glyph = document.createElement('span');
      glyph.innerHTML = renderObsMicroGlyph(
        obs.glyphKind,
        isIncluded ? '#80c2db' : '#65788c'
      );
      top.append(code, glyph);

      const label = document.createElement('span');
      label.className = 'es-gp-obs-label';
      label.textContent = obs.label;

      chip.append(top, label);
      chip.addEventListener('click', () => this.toggleObservation(obs.id));
      obsGrid.appendChild(chip);
    }

    obsGroup.append(obsHead, obsGrid);
    el.append(recGroup, obsGroup);
  }

  private renderBalanceGauge(): void {
    const el = this.balanceBoxEl;
    if (!el) return;

    const outcome = resolveSymbolicOutcome(this.runState);
    const humanPct = Math.round(outcome.balanceRatio * 100);
    const proofPct = 100 - humanPct;
    const verdict = this.formatVerdictLabel(outcome.balanceZone);
    const needleLeftPct = Math.max(4, Math.min(96, proofPct));

    el.innerHTML = `
      <div class="es-gp-balance-top">
        <span class="es-gp-balance-axis-left">HUMAN IMPRINT · ${humanPct}%</span>
        <span class="es-gp-balance-verdict is-${outcome.balanceZone}">${verdict.toUpperCase()} · ${outcome.replyState.replace('_', ' ').toUpperCase()}</span>
        <span class="es-gp-balance-axis-right">COSMIC PROOF · ${proofPct}%</span>
      </div>
      <div class="es-gp-balance-track">
        <div class="es-gp-balance-sweet"></div>
        <div class="es-gp-balance-needle" style="left: ${needleLeftPct}%"></div>
      </div>
      <div class="es-gp-balance-sub">
        <span>${outcome.balanceLabel}</span>
        <span>${this.runState.anomalyProgress >= 75 && this.runState.includedObservationIds.includes('obs_closed_shell') ? '93-BLY SPHERE CLOSED' : '93-BLY SPHERE OPEN'}</span>
      </div>
    `;
  }

  private renderDialogueFeed(): void {
    const feed = this.feedEl;
    if (!feed) return;
    feed.innerHTML = '';

    for (const entry of this.entries) {
      const row = document.createElement('div');
      row.className = 'es-gp-entry';
      row.dataset.channel = entry.channel;

      const head = document.createElement('div');
      head.className = 'es-gp-entry-head';
      const icon = document.createElement('span');
      icon.innerHTML = renderSpeakerIcon(
        entry.speakerId,
        this.runState.crudeSmileyForced,
        this.runState.primarySiblingH
      );
      const speaker = document.createElement('span');
      speaker.className = 'es-gp-speaker';
      speaker.textContent = entry.speakerLabel;
      head.append(icon, speaker);

      const text = document.createElement('p');
      text.className = 'es-gp-text';
      text.textContent = entry.text;

      row.append(head, text);
      feed.appendChild(row);
    }

    feed.scrollTop = feed.scrollHeight;
  }

  private renderLiveReadout(): void {
    const el = this.liveReadoutEl;
    if (!el) return;

    if (this.stage === 'stage1_caretaker') {
      el.style.display = 'none';
      return;
    }

    el.style.display = '';
    const outcome = resolveSymbolicOutcome(this.runState);
    const intact = getIntactIncludedRecordings(this.runState);
    const obs = getIncludedObservations(this.runState);
    const verdict = this.formatVerdictLabel(outcome.balanceZone);
    const hasSphere =
      this.runState.anomalyProgress >= 75 &&
      obs.some((o) => o.id === 'obs_closed_shell');

    let note = '';
    if (outcome.balanceZone === 'balanced') {
      note = `Plate holds ${intact.length} living groove${intact.length === 1 ? '' : 's'} + closed sky geometry. Home can read both who we were and what encloses us.`;
    } else if (outcome.balanceZone === 'too_cold') {
      note = `Left arc sits too cold (${this.runState.humanity}% warmth, ${intact.length} recordings). At #1420 ${this.runState.primarySiblingH}% warmth, I fear filters will archive us silent.`;
    } else {
      note = `${intact.length} warm recording${intact.length === 1 ? '' : 's'} etched, but ${hasSphere ? 'proof weight' : 'the 93-BLY sphere'} remains incomplete at ${this.runState.anomalyProgress}%.`;
    }

    el.innerHTML = `<strong>#1420 LIVE PLAQUE CHECK (${verdict.toUpperCase()}):</strong> ${note}`;
  }

  private renderChoices(): void {
    const el = this.choicesEl;
    if (!el) return;
    el.innerHTML = '';

    const allChoices = this.buildChoicesForStage();
    const askChoices = allChoices.filter((c) => c.kind === 'ask');
    const forwardChoices = allChoices.filter((c) => c.kind !== 'ask');

    for (const choice of askChoices) {
      const asked = this.askedChoiceIds.has(choice.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `es-gp-choice is-ask${asked ? ' is-asked' : ''}`;
      btn.disabled = asked;

      const num = document.createElement('span');
      num.className = 'es-gp-choice-num';
      num.textContent = '?';

      const body = document.createElement('span');
      body.className = 'es-gp-choice-body';
      const label = document.createElement('span');
      label.textContent = choice.label;
      const hint = document.createElement('span');
      hint.className = 'es-gp-choice-hint';
      hint.textContent = asked ? `${choice.hint} · asked` : choice.hint;
      body.append(label, hint);

      const badge = document.createElement('span');
      badge.className = 'es-gp-choice-badge';
      badge.textContent = 'ASK';

      btn.append(num, body, badge);
      btn.addEventListener('click', () => this.handleChoiceClick(choice));
      el.appendChild(btn);
    }

    if (askChoices.length > 0 && forwardChoices.length > 0) {
      const divider = document.createElement('div');
      divider.className = 'es-gp-divider';
      el.appendChild(divider);
    }

    forwardChoices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `es-gp-choice ${choice.kind === 'action' ? 'is-action' : 'is-reply'}`;

      const num = document.createElement('span');
      num.className = 'es-gp-choice-num';
      num.textContent = choice.kind === 'action' ? '▸' : `0${idx + 1}.`;

      const body = document.createElement('span');
      body.className = 'es-gp-choice-body';
      const label = document.createElement('span');
      label.textContent = choice.label;
      const hint = document.createElement('span');
      hint.className = 'es-gp-choice-hint';
      hint.textContent = choice.hint;
      body.append(label, hint);

      btn.append(num, body);
      btn.addEventListener('click', () => this.handleChoiceClick(choice));
      el.appendChild(btn);
    });
  }

  private renderCta(): void {
    if (!this.ctaNoteEl || !this.ctaBtnEl) return;
    const activeStage2 = this.stage !== 'stage1_caretaker';
    const sealed = this.stage === 'stage2_sealed';
    this.ctaBtnEl.disabled = !activeStage2;
    this.ctaBtnEl.classList.toggle('is-ready', sealed);
    this.ctaNoteEl.textContent = !activeStage2
      ? 'COMPLETE STAGE 1 HANDOFF TO #1420 TO UNLOCK'
      : sealed
        ? 'GOLDEN PLAQUE LOCKED · READY FOR 20-YR TRANSMISSION'
        : 'CHANNEL WITH #1420 OPEN · SEND ANYTIME OR SEAL';
  }

  // =========================== CANVAS LIFECYCLE ===========================

  private resizeCanvas(): void {
    if (!this.canvas || !this.canvas.parentElement) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const w = Math.max(200, Math.floor(rect.width));
    const h = Math.max(100, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.dpr = dpr;
    this.canvasW = w;
    this.canvasH = h;
    this.canvas.width = Math.floor(w * dpr);
    this.canvas.height = Math.floor(h * dpr);
    if (this.visible && !this.disposed) {
      this.drawCanvas();
    }
  }

  /**
   * Temporary 1.3s stylus/halo sweep ONLY while the user clicks ▶ to preview a dream sound;
   * outside audio preview playback the museum engraving rests in complete stillness.
   */
  private startPreviewPulse(): void {
    this.stopLoop();
    if (!this.visible || this.disposed) return;
    const tick = () => {
      if (!this.visible || this.disposed) {
        this.rafId = null;
        return;
      }
      this.drawCanvas();
      if (performance.now() < this.previewPulseUntil) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
        this.activePreviewRecId = null;
        this.renderCompositionStrip();
        this.drawCanvas();
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  // =========================== MUSEUM ENGRAVING CANVAS ===========================

  private previewBoostForActive(): number {
    if (!this.activePreviewRecId) return 0;
    const rem = this.previewPulseUntil - performance.now();
    if (rem <= 0) return 0;
    return clamp01(rem / 1300);
  }

  private drawCanvas(): void {
    const ctx = this.ctx;
    if (!ctx || this.canvasW <= 0 || this.canvasH <= 0) return;

    const w = this.canvasW;
    const h = this.canvasH;
    const padX = Math.max(4, w * 0.012);
    const padY = Math.max(4, h * 0.018);

    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // Deep obsidian optical ground (zero shadowBlur everywhere)
    ctx.fillStyle = '#04060b';
    ctx.fillRect(0, 0, w, h);

    // Subtle Zeiss optical graticule
    ctx.strokeStyle = 'rgba(128, 194, 219, 0.06)';
    ctx.lineWidth = 1;
    const step = 40;
    for (let x = (w * 0.5) % step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = (h * 0.5) % step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    renderEngravedPlaque({
      ctx,
      x: padX,
      y: padY,
      w: w - padX * 2,
      h: h - padY * 2,
      designId: this.designId,
      runState: this.runState,
      assets: this.assets,
      highlightedRecId: this.activePreviewRecId,
      highlightStrength: this.previewBoostForActive(),
    });

    ctx.restore();
  }
}
