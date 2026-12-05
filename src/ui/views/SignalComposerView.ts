import { endgame as endgameData } from '../../content';
import type { AudioEngine } from '../../engine/AudioEngine';
import type { ComposedSignalState, GameState, StateStore } from '../../engine/StateStore';
import { resolveWarmthBand } from '../../engine/warmthBand';
import {
  type PlaqueRuntimeModel,
  buildPlaqueModelFromState,
  ensureRuntimeContourImage,
  evaluatePlaqueOutcome,
  invalidateRuntimePalimpsestCache,
  renderLockedHybridPlaque,
} from '../endgame/plaqueRuntimeRenderer';

interface TranscriptEntry {
  speaker: string;
  channel: 'caretaker' | 'comms' | 'player';
  text: string;
}

export interface SignalComposerCallbacks {
  onTransmit: (signal: ComposedSignalState) => void;
  onClose: () => void;
}

function esc(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSiblingStageText(primaryH: number): string {
  const s2 = endgameData.plaqueDialogue.stages[1];
  const band = resolveWarmthBand(primaryH);
  if (band === 'warm') return s2.warmText ?? s2.midText ?? '';
  if (band === 'cold') return s2.coldText ?? s2.midText ?? '';
  return s2.midText ?? '';
}

/**
 * Dialogue-led Shift 6 Dual-Disk Plaque Composition View (`D3` Hybrid:
 * D1 circular Archetypal Human Left Disk + D3 Sacred Geometry & Apex Wedge Right Disk).
 * Replaces the old chip-heavy Signal Board while keeping the public StateStore/UIController API.
 */
export class SignalComposerView {
  private readonly el: HTMLElement;
  private openState = false;
  private canvas: HTMLCanvasElement | null = null;
  private resizeObserver: ResizeObserver | null = null;

  private selectedPersonaIds = new Set<string>();
  private selectedProofIds = new Set<string>();
  private stageIdx = 0;
  private transcript: TranscriptEntry[] = [];
  private askedIds = new Set<string>();
  private highlightedSlotIdx: number | null = null;
  private currentModel: PlaqueRuntimeModel | null = null;

  constructor(
    container: HTMLElement,
    private readonly store: StateStore,
    private readonly audio: AudioEngine,
    private readonly callbacks: SignalComposerCallbacks
  ) {
    this.el = document.createElement('aside');
    this.el.id = 'signal-composer-overlay';
    this.el.className = 'signal-composer-overlay hidden';
    this.el.setAttribute('role', 'dialog');
    this.el.setAttribute('aria-label', 'Shift 6 Dual-Disk Golden Plaque');
    container.appendChild(this.el);

    ensureRuntimeContourImage(() => {
      if (this.openState) {
        this.drawPlaque();
      }
    });
  }

  isOpen(): boolean {
    return this.openState;
  }

  open(): void {
    const state = this.store.getState();
    this.openState = true;
    this.seedDefaults(state);
    this.resetDialogue(state);
    this.render(state);
    this.el.classList.remove('hidden');
    this.audio.playCue('aperture_unseal');
  }

  close(): void {
    if (!this.openState) return;
    this.openState = false;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.canvas = null;
    this.el.classList.add('hidden');
  }

  private seedDefaults(state: GameState): void {
    const baseModel = buildPlaqueModelFromState({ ...state, composedSignal: null });
    this.selectedPersonaIds = new Set(
      baseModel.archetypes.filter((a) => a.status === 'included').map((a) => a.personaId)
    );
    this.selectedProofIds = new Set(
      baseModel.proofs.filter((p) => p.included).map((p) => p.id)
    );
    this.highlightedSlotIdx = null;
  }

  private resetDialogue(_state: GameState): void {
    this.stageIdx = 0;
    this.askedIds.clear();
    const s1 = endgameData.plaqueDialogue.stages[0];
    this.transcript = (s1.lines ?? []).map((l) => ({
      speaker: l.speaker,
      channel: l.channel as TranscriptEntry['channel'],
      text: l.text,
    }));
  }

  private render(state: GameState): void {
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;

    const model = buildPlaqueModelFromState(state, this.selectedPersonaIds, this.selectedProofIds);
    this.currentModel = model;
    const outcome = evaluatePlaqueOutcome(model);
    const humanPct = Math.round(outcome.balanceRatio * 100);
    const proofPct = 100 - humanPct;

    const stage = endgameData.plaqueDialogue.stages[this.stageIdx] ?? endgameData.plaqueDialogue.stages[0];
    const verdictClass =
      outcome.replyState === 'responded'
        ? 'is-responded'
        : outcome.replyState === 'silent_archive'
          ? 'is-silent'
          : 'is-drift';
    const verdictText =
      outcome.replyState === 'responded'
        ? outcome.strongEquilibrium
          ? 'EQUILIBRIUM · CLEAR RECOGNITION'
          : 'EQUILIBRIUM · CRYPTIC ANSWER'
        : outcome.replyState === 'silent_archive'
          ? 'COLD TELEMETRY · ZERO HUMAN MARK'
          : 'WARM DRIFT · OPEN SPHERE';

    const askHtml = (stage.askQuestions ?? [])
      .filter((q) => !this.askedIds.has(q.id))
      .map(
        (q) => `
          <button class="sig-dlg-choice is-ask" data-sig-ask="${q.id}" type="button">
            <span class="sig-dlg-glyph">?</span>
            <span class="sig-dlg-copy">
              <strong>${esc(q.label)}</strong>
              <span>${esc(q.hint)}</span>
            </span>
            <span class="sig-dlg-tag">ASK</span>
          </button>
        `
      )
      .join('');

    const fwdHtml = (stage.forwardChoices ?? [])
      .map(
        (c) => `
          <button class="sig-dlg-choice is-forward" data-sig-fwd="${c.id}" type="button">
            <span class="sig-dlg-glyph">${esc(c.numeral)}</span>
            <span class="sig-dlg-copy">
              <strong>${esc(c.label)}</strong>
              <span>${esc(c.hint)}</span>
            </span>
          </button>
        `
      )
      .join('');

    const transcriptHtml = this.transcript
      .map(
        (t) => `
          <div class="sig-dlg-entry" data-channel="${t.channel}">
            <div class="sig-dlg-speaker">${esc(t.speaker)}</div>
            <div class="sig-dlg-text">${esc(t.text)}</div>
          </div>
        `
      )
      .join('');

    this.el.innerHTML = `
      <div class="signal-composer-card sig-r5-shell">
        <header class="sig-header">
          <div>
            <span class="sig-eyebrow">SHIFT 6 · DUAL-DISK COPPERPLATE DIPTYCH (D3 HYBRID)</span>
            <h2>COMPOSE OUTBOUND GOLDEN PLAQUE</h2>
          </div>
          <button class="etched-action" id="btn-sig-close" type="button">BACK TO DECK</button>
        </header>

        <div class="sig-r5-split">
          <div class="sig-r5-left">
            <div class="sig-plaque-stage">
              <canvas class="sig-plaque-canvas"></canvas>
            </div>

            <div class="sig-r5-footer">
              <div class="sig-r5-col">
                <div class="sig-r5-col-head">HUMAN ARCHETYPES · LEFT DISK</div>
                <div class="sig-r5-toggle-grid">
                  ${model.archetypes
                    .map((a) => {
                      const cls =
                        a.status === 'pruned'
                          ? 'is-pruned'
                          : a.status === 'included'
                            ? 'is-on'
                            : 'is-off';
                      const sub =
                        a.status === 'pruned'
                          ? 'PRUNED · HOLLOW'
                          : a.status === 'included'
                            ? 'ETCHED ON PLATE'
                            : 'HELD BACK';
                      return `
                        <button type="button" class="sig-r5-pill ${cls}" data-sig-arch="${esc(a.personaId)}" data-slot="${a.slotIdx}" ${a.status === 'pruned' ? 'disabled' : ''}>
                          <strong>${esc(a.title)}</strong>
                          <span>${sub}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>

              <div class="sig-r5-col">
                <div class="sig-r5-col-head">SKY PROOFS · RIGHT DISK</div>
                <div class="sig-r5-toggle-grid">
                  ${model.proofs
                    .map((p) => {
                      const cls = !p.unlocked ? 'is-locked' : p.included ? 'is-on-cool' : 'is-off';
                      const sub = !p.unlocked
                        ? 'UNSCANNED'
                        : p.included
                          ? 'SLOTTED'
                          : 'OMITTED';
                      return `
                        <button type="button" class="sig-r5-pill ${cls}" data-sig-proof="${esc(p.id)}" ${!p.unlocked ? 'disabled' : ''}>
                          <strong>${esc(p.code)} · ${esc(sub)}</strong>
                          <span>${esc(p.label)}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            </div>

            <div class="sig-r5-balance ${verdictClass}">
              <span>HUMAN IMPRINT ${humanPct}%</span>
              <div class="sig-r5-track"><div class="sig-r5-marker" style="left:${humanPct}%"></div></div>
              <span>${verdictText}</span>
              <span>SKY PROOF ${proofPct}%</span>
            </div>
          </div>

          <div class="sig-r5-right">
            <div class="sig-dlg-head">
              <span>${esc(stage.eyebrow)}</span>
              <button class="etched-action is-compact" id="btn-sig-reset-dlg" type="button">↺ RESET</button>
            </div>
            <div class="sig-dlg-scroll">${transcriptHtml}</div>
            <div class="sig-dlg-choices">
              ${askHtml}
              ${askHtml && fwdHtml ? '<div class="sig-dlg-divider"></div>' : ''}
              ${fwdHtml}
            </div>
            <footer class="sig-footer">
              <button class="etched-action amber" id="btn-sig-transmit" type="button">INITIATE OPTICAL SCAN &amp; FREEZE ▸</button>
            </footer>
          </div>
        </div>
      </div>
    `;

    this.canvas = this.el.querySelector<HTMLCanvasElement>('.sig-plaque-canvas');
    if (this.canvas && typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.drawPlaque());
      this.resizeObserver.observe(this.canvas);
    }

    const scrollEl = this.el.querySelector<HTMLElement>('.sig-dlg-scroll');
    if (scrollEl) {
      scrollEl.scrollTop = scrollEl.scrollHeight;
    }

    this.drawPlaque();
    this.bindEvents(state);
  }

  private drawPlaque(): void {
    if (!this.canvas || !this.currentModel) return;
    const ctx = this.canvas.getContext?.('2d');
    if (!ctx) return;

    const w = Math.max(240, this.canvas.clientWidth || 620);
    const h = Math.max(180, this.canvas.clientHeight || 340);
    const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    renderLockedHybridPlaque({
      ctx,
      x: 8,
      y: 6,
      w: w - 16,
      h: h - 12,
      model: this.currentModel,
      highlightedSlotIdx: this.highlightedSlotIdx,
      highlightStrength: this.highlightedSlotIdx !== null ? 0.9 : 0,
    });
  }

  private bindEvents(state: GameState): void {
    this.el.querySelector('#btn-sig-close')?.addEventListener('click', () => {
      this.audio.playCue('tick');
      this.close();
      this.callbacks.onClose();
    });

    this.el.querySelector('#btn-sig-reset-dlg')?.addEventListener('click', () => {
      this.audio.playCue('choice');
      this.resetDialogue(this.store.getState());
      this.render(this.store.getState());
    });

    this.el.querySelectorAll<HTMLButtonElement>('[data-sig-arch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.sigArch!;
        if (this.selectedPersonaIds.has(pid)) this.selectedPersonaIds.delete(pid);
        else this.selectedPersonaIds.add(pid);
        invalidateRuntimePalimpsestCache();
        this.audio.playCue('plaque_etch');
        this.render(this.store.getState());
      });
      btn.addEventListener('pointerenter', () => {
        this.highlightedSlotIdx = Number(btn.dataset.slot ?? -1);
        this.drawPlaque();
      });
      btn.addEventListener('pointerleave', () => {
        this.highlightedSlotIdx = null;
        this.drawPlaque();
      });
    });

    this.el.querySelectorAll<HTMLButtonElement>('[data-sig-proof]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.sigProof!;
        if (this.selectedProofIds.has(pid)) this.selectedProofIds.delete(pid);
        else this.selectedProofIds.add(pid);
        invalidateRuntimePalimpsestCache();
        this.audio.playCue('tick');
        this.render(this.store.getState());
      });
    });

    const stage = endgameData.plaqueDialogue.stages[this.stageIdx] ?? endgameData.plaqueDialogue.stages[0];

    this.el.querySelectorAll<HTMLButtonElement>('[data-sig-ask]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.sigAsk!;
        const q = (stage.askQuestions ?? []).find((item) => item.id === qId);
        if (!q) return;
        this.askedIds.add(qId);
        this.audio.playCue('choice');
        this.transcript.push(
          { speaker: 'YOU', channel: 'player', text: q.label },
          {
            speaker: q.replySpeaker,
            channel: q.replyChannel as TranscriptEntry['channel'],
            text: q.replyText,
          }
        );
        this.render(this.store.getState());
      });
    });

    this.el.querySelectorAll<HTMLButtonElement>('[data-sig-fwd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cId = btn.dataset.sigFwd!;
        if (cId === 'seal_and_transmit') {
          this.commitAndTransmit();
          return;
        }
        const currState = this.store.getState();
        const choice = (stage.forwardChoices ?? []).find((item) => item.id === cId);
        if (choice) {
          this.transcript.push({ speaker: 'YOU', channel: 'player', text: choice.label });
        }
        if (cId === 'to_stage_2_sibling') {
          this.stageIdx = 1;
          this.audio.playCue('comms_ping');
          this.transcript.push({
            speaker: 'OTHER ME · #1420',
            channel: 'comms',
            text: getSiblingStageText(currState.primarySiblingH),
          });
        } else if (cId === 'to_stage_3_seal') {
          this.stageIdx = 2;
          this.audio.playCue('scan_lock');
          const model = buildPlaqueModelFromState(
            currState,
            this.selectedPersonaIds,
            this.selectedProofIds
          );
          const ev = evaluatePlaqueOutcome(model);
          const s3 = endgameData.plaqueDialogue.stages[2];
          this.transcript.push({
            speaker: 'CARETAKER',
            channel: 'caretaker',
            text:
              ev.replyState === 'responded'
                ? s3.respondedText ?? ''
                : ev.replyState === 'silent_archive'
                  ? s3.silentText ?? ''
                  : s3.warmDriftText ?? '',
          });
        }
        this.render(currState);
      });
    });

    this.el.querySelector('#btn-sig-transmit')?.addEventListener('click', () => {
      this.commitAndTransmit();
    });

    void state;
  }

  private commitAndTransmit(): void {
    const currState = this.store.getState();
    const model = buildPlaqueModelFromState(
      currState,
      this.selectedPersonaIds,
      this.selectedProofIds
    );
    const ev = evaluatePlaqueOutcome(model);
    const carrierTone: ComposedSignalState['carrierTone'] =
      ev.replyState === 'responded'
        ? 'warm_harmonic'
        : ev.replyState === 'silent_archive'
          ? 'sparse_geometric'
          : 'mixed_ledger';

    const payload: ComposedSignalState = {
      proofArcIds: model.proofs.filter((p) => p.included).map((p) => p.id),
      personaMotifIds: model.archetypes
        .filter((a) => a.status === 'included')
        .map((a) => a.personaId),
      carrierTone,
      transmitted: true,
    };

    invalidateRuntimePalimpsestCache();
    this.store.setComposedSignal(payload);
    this.audio.playCue('boot_click');
    this.close();
    this.callbacks.onTransmit(payload);
  }
}
