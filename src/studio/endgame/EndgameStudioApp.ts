import './endgameStudio.css';
import { AnomalyFormView } from './AnomalyFormView';
import { EndgameAudioEngine } from './endgameAudio';
import {
  ANOMALY_POLISH_PRESETS,
  buildRound5BriefMarkdown,
  createDefaultRound5Decisions,
  createEndgameAssetBank,
  DREAM_RECORDINGS,
  getAnomalyPolishSpec,
  getOutboundAnimSpec,
  getPlaqueDesignSpec,
  getSymbolicReplySpec,
  loadRound5Decisions,
  OUTBOUND_ANIMS,
  PLAQUE_DESIGNS,
  resolveSymbolicOutcome,
  RUN_PRESETS,
  saveRound5Decisions,
  SYMBOLIC_REPLIES,
  WAKING_OBSERVATIONS,
} from './endgameCatalog';
import { invalidatePlaquePalimpsestCache } from './plaqueEngravingRenderer';
import { GoldenPlaqueLab } from './GoldenPlaqueLab';
import { SymbolicSendReplyLab } from './SymbolicSendReplyLab';
import type {
  AnomalyPolishId,
  EndgameAssetBank,
  EndgameRunState,
  OutboundAnimId,
  PlaqueDesignId,
  Round5Decisions,
  RunPresetId,
  SymbolicReplyId,
} from './types';

type StudioTab = 'anomaly' | 'plaque' | 'send';
type SendPhaseMode = 'both' | 'send' | 'reply';
type FullSequenceStep = 'sky' | 'plaque' | 'send';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cloneRunState(run: EndgameRunState): EndgameRunState {
  return {
    ...run,
    prunedPersonaIds: [...run.prunedPersonaIds],
    includedRecordingIds: [...run.includedRecordingIds],
    includedObservationIds: [...run.includedObservationIds],
  };
}

function renderBrandEmblemSvg(): string {
  return `<svg class="es-brand-emblem" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9.2" fill="none" stroke="rgba(235,176,98,0.72)" stroke-width="1.15"/>
    <circle cx="12" cy="12" r="5" fill="none" stroke="rgba(128,194,219,0.65)" stroke-width="1"/>
    <line x1="12" y1="2.5" x2="12" y2="21.5" stroke="rgba(235,176,98,0.45)" stroke-width="1"/>
    <circle cx="12" cy="12" r="1.7" fill="#ebb062"/>
  </svg>`;
}

export class EndgameStudioApp {
  private readonly root: HTMLElement;
  private readonly shell: HTMLElement;
  private readonly audio: EndgameAudioEngine;
  private readonly assets: EndgameAssetBank;

  private decisions: Round5Decisions;
  private runState: EndgameRunState;
  private activeTab: StudioTab = 'anomaly';

  // Tab 01 state
  private formShift = 2.5;
  private formWavelengthNm = 1420;
  private formHumanity = 72;
  private formAnomalyProgress = 64;
  private formShowDreamBleed = true;
  private formAutoOrbit = false;
  private formBriefOpen = false;
  private evolvePlaying = false;
  private evolveRafId = 0;
  private evolveLastMs = 0;

  // Tab 02 & 03 shared scenario custom drawer
  private simDrawerOpen = false;
  private sendViewPhase: SendPhaseMode = 'both';
  private notesOpen = false;
  private briefModalOpen = false;
  private resetArmed = false;

  // Labs
  private formView: AnomalyFormView | null = null;
  private plaqueLab: GoldenPlaqueLab | null = null;
  private sendReplyLab: SymbolicSendReplyLab | null = null;

  // Full Sequence modal state
  private seqOpen = false;
  private seqStep: FullSequenceStep = 'sky';
  private seqRunState: EndgameRunState;
  private seqShift = 2.0;
  private seqExpanding = false;
  private seqRafId = 0;
  private seqLastMs = 0;
  private seqFormView: AnomalyFormView | null = null;
  private seqPlaqueLab: GoldenPlaqueLab | null = null;
  private seqSendLab: SymbolicSendReplyLab | null = null;

  // DOM slots
  private topStripStackEl!: HTMLElement;
  private stageViewEl!: HTMLElement;
  private plaqueHostEl!: HTMLElement;
  private sendHostEl!: HTMLElement;
  private plaquetteEl!: HTMLElement;
  private consoleEl!: HTMLElement;
  private notesPopoverEl!: HTMLElement;
  private seqOverlayEl!: HTMLElement;
  private briefModalEl!: HTMLElement;

  private disposed = false;
  private readonly onKeyDownBound: (e: KeyboardEvent) => void;

  constructor(root: HTMLElement) {
    this.root = root;
    this.decisions = loadRound5Decisions();
    this.runState = cloneRunState(RUN_PRESETS[0].runState);
    this.seqRunState = cloneRunState(RUN_PRESETS[0].runState);
    this.audio = new EndgameAudioEngine();
    this.assets = createEndgameAssetBank(() => {
      invalidatePlaquePalimpsestCache();
      this.plaqueLab?.notifyAssetsReady();
      this.sendReplyLab?.notifyAssetsReady();
      this.seqPlaqueLab?.notifyAssetsReady();
      this.seqSendLab?.notifyAssetsReady();
    });

    this.shell = document.createElement('div');
    this.shell.className = 'es-shell';
    this.shell.setAttribute('data-studio', 'endgame-r5');

    this.onKeyDownBound = (e) => {
      if (e.key === 'Escape') {
        if (this.briefModalOpen) {
          this.closeBriefModal();
        } else if (this.seqOpen) {
          this.closeFullSequence();
        } else if (this.notesOpen) {
          this.notesOpen = false;
          this.renderNotesPopover();
        }
      }
    };

    this.buildShellDom();
    this.mountLabs();
    this.switchTab('anomaly');
    window.addEventListener('keydown', this.onKeyDownBound);
  }

  private buildShellDom(): void {
    this.root.innerHTML = '';
    this.shell.innerHTML = `
      <div class="es-grain" aria-hidden="true"></div>
      <header class="es-topbar">
        <div class="es-brand">
          ${renderBrandEmblemSvg()}
          <span class="es-brand-title">
            <span class="es-brand-long">ENDGAME STUDIO · R5</span>
            <span class="es-brand-short">ENDGAME R5</span>
          </span>
          <a class="es-back-link" href="?dev=1" title="Return to main observatory">← SKY</a>
        </div>

        <nav class="es-nav-tabs" role="tablist" aria-label="Endgame Studio Round 5 Sections">
          <button type="button" class="es-tab is-active" role="tab" data-tab="anomaly">
            <span class="es-tab-long">01 · ANOMALY (V2 LOCKED)</span>
            <span class="es-tab-short">01 · ANOMALY</span>
          </button>
          <button type="button" class="es-tab" role="tab" data-tab="plaque">
            <span class="es-tab-long">02 · DUAL-DISK PLAQUE (D1–D4)</span>
            <span class="es-tab-short">02 · PLAQUE</span>
          </button>
          <button type="button" class="es-tab" role="tab" data-tab="send">
            <span class="es-tab-long">03 · SEND &amp; ODYSSEY REPLY (K1–K4)</span>
            <span class="es-tab-short">03 · REPLY</span>
          </button>
        </nav>

        <div class="es-topbar-right">
          <button type="button" class="es-btn is-warm" data-action="play-sequence">
            <span class="es-btn-long">▶ PLAY FULL SEQUENCE</span>
            <span class="es-btn-short">▶ PLAY</span>
          </button>
          <button type="button" class="es-btn" data-action="open-brief">
            <span class="es-btn-long">EXPORT BRIEF</span>
            <span class="es-btn-short">BRIEF</span>
          </button>
          <button type="button" class="es-btn is-active" data-action="toggle-audio">AUDIO ON</button>
        </div>
      </header>

      <main class="es-workspace">
        <div class="es-top-strip-stack" data-slot="top-strips"></div>

        <div class="es-stage-area">
          <section class="es-stage-view" data-slot="anomaly-stage">
            <aside class="es-plaquette" data-slot="plaquette"></aside>
          </section>
          <section class="es-lab-host is-hidden" data-slot="plaque-host"></section>
          <section class="es-lab-host is-hidden" data-slot="send-host"></section>
        </div>

        <footer class="es-console" data-slot="console"></footer>
      </main>

      <div class="es-notes-popover is-hidden" data-slot="notes-popover"></div>

      <div class="es-modal-overlay" data-slot="seq-overlay" aria-hidden="true"></div>
      <div class="es-brief-modal" data-slot="brief-modal" aria-hidden="true"></div>
    `;

    this.root.appendChild(this.shell);

    this.topStripStackEl = this.shell.querySelector('[data-slot="top-strips"]') as HTMLElement;
    this.stageViewEl = this.shell.querySelector('[data-slot="anomaly-stage"]') as HTMLElement;
    this.plaqueHostEl = this.shell.querySelector('[data-slot="plaque-host"]') as HTMLElement;
    this.sendHostEl = this.shell.querySelector('[data-slot="send-host"]') as HTMLElement;
    this.plaquetteEl = this.shell.querySelector('[data-slot="plaquette"]') as HTMLElement;
    this.consoleEl = this.shell.querySelector('[data-slot="console"]') as HTMLElement;
    this.notesPopoverEl = this.shell.querySelector('[data-slot="notes-popover"]') as HTMLElement;
    this.seqOverlayEl = this.shell.querySelector('[data-slot="seq-overlay"]') as HTMLElement;
    this.briefModalEl = this.shell.querySelector('[data-slot="brief-modal"]') as HTMLElement;

    for (const btn of this.shell.querySelectorAll<HTMLButtonElement>('.es-tab')) {
      btn.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playCue('tick');
        this.switchTab(btn.dataset.tab as StudioTab);
      });
    }

    this.shell.querySelector('[data-action="play-sequence"]')?.addEventListener('click', () => {
      this.audio.unlock();
      this.openFullSequence();
    });

    this.shell.querySelector('[data-action="open-brief"]')?.addEventListener('click', () => {
      this.audio.unlock();
      this.openBriefModal();
    });

    const audioBtn = this.shell.querySelector<HTMLButtonElement>('[data-action="toggle-audio"]');
    audioBtn?.addEventListener('click', () => {
      const next = !this.audio.isEnabled();
      this.audio.setEnabled(next);
      audioBtn.textContent = next ? 'AUDIO ON' : 'MUTED';
      audioBtn.classList.toggle('is-active', next);
    });
  }

  private mountLabs(): void {
    this.formView = new AnomalyFormView(this.assets, this.audio);
    this.formView.mount(this.stageViewEl);
    this.stageViewEl.appendChild(this.plaquetteEl);

    this.plaqueLab = new GoldenPlaqueLab(this.assets, this.audio, {
      onRunStateChange: (next) => {
        this.runState = cloneRunState(next);
        this.sendReplyLab?.setRunState(this.runState);
        this.renderTopStrips();
      },
      onTransmitPlaque: (finalRun) => {
        this.runState = cloneRunState(finalRun);
        this.sendViewPhase = 'both';
        this.switchTab('send');
        this.sendReplyLab?.playFromStart();
      },
    });
    this.plaqueLab.mount(this.plaqueHostEl);
    this.plaqueLab.setDesign(this.decisions.selectedPlaqueDesign);
    this.plaqueLab.setRunState(this.runState);
    this.plaqueLab.setVisible(false);

    this.sendReplyLab = new SymbolicSendReplyLab(this.assets, this.audio);
    this.sendReplyLab.mount(this.sendHostEl);
    this.sendReplyLab.setConfig({
      plaqueDesignId: this.decisions.selectedPlaqueDesign,
      outboundId: this.decisions.selectedOutboundAnim,
      replyId: this.decisions.selectedSymbolicReply,
      viewPhase: this.sendViewPhase,
    });
    this.sendReplyLab.setRunState(this.runState);
    this.sendReplyLab.setVisible(false);
  }

  private persist(): void {
    saveRound5Decisions(this.decisions);
  }

  private switchTab(tab: StudioTab): void {
    this.activeTab = tab;
    this.notesOpen = false;
    this.renderNotesPopover();

    for (const btn of this.shell.querySelectorAll<HTMLButtonElement>('.es-tab')) {
      btn.classList.toggle('is-active', btn.dataset.tab === tab);
    }

    this.stageViewEl.classList.toggle('is-hidden', tab !== 'anomaly');
    this.plaqueHostEl.classList.toggle('is-hidden', tab !== 'plaque');
    this.sendHostEl.classList.toggle('is-hidden', tab !== 'send');

    this.formView?.setVisible(tab === 'anomaly' && !this.seqOpen);
    this.plaqueLab?.setVisible(tab === 'plaque' && !this.seqOpen);
    this.sendReplyLab?.setVisible(tab === 'send' && !this.seqOpen);

    if (tab !== 'anomaly') {
      this.stopEvolveAnimation();
    } else {
      this.syncFormView();
    }
    if (tab === 'plaque') {
      this.plaqueLab?.setDesign(this.decisions.selectedPlaqueDesign);
      this.plaqueLab?.setRunState(this.runState);
    }
    if (tab === 'send') {
      this.sendReplyLab?.setConfig({
        plaqueDesignId: this.decisions.selectedPlaqueDesign,
        outboundId: this.decisions.selectedOutboundAnim,
        replyId: this.decisions.selectedSymbolicReply,
        viewPhase: this.sendViewPhase,
      });
      this.sendReplyLab?.setRunState(this.runState);
    }

    this.renderTopStrips();
    this.renderPlaquette();
    this.renderConsole();
  }

  private syncFormView(): void {
    this.formView?.setParams({
      polishId: this.decisions.selectedAnomalyPolish,
      shift: this.formShift,
      wavelengthNm: this.formWavelengthNm,
      humanity: this.formHumanity,
      anomalyProgress: this.formAnomalyProgress,
      showDreamBleed: this.formShowDreamBleed,
    });
  }

  private renderTopStrips(): void {
    if (this.activeTab === 'anomaly') {
      this.topStripStackEl.innerHTML = `
        <div class="es-filmstrip" role="listbox" aria-label="Anomaly Polish Presets">
          ${ANOMALY_POLISH_PRESETS.map((p) => {
            const selected = p.id === this.decisions.selectedAnomalyPolish;
            return `
              <button type="button" class="es-card ${selected ? 'is-selected' : ''}" data-select-polish="${p.id}">
                <div class="es-card-top">
                  <span class="es-card-code">${p.code} · C2+FR2</span>
                  ${selected ? '<span class="es-card-pick-tag">★ ACTIVE</span>' : ''}
                </div>
                <div class="es-card-title">${esc(p.title)}</div>
                <div class="es-card-sub">${esc(p.subtitle)}</div>
              </button>
            `;
          }).join('')}
        </div>
      `;

      for (const btn of this.topStripStackEl.querySelectorAll<HTMLButtonElement>('[data-select-polish]')) {
        btn.addEventListener('click', () => {
          this.audio.unlock();
          this.audio.playCue('choice_click');
          this.decisions.selectedAnomalyPolish = btn.dataset.selectPolish as AnomalyPolishId;
          this.persist();
          this.syncFormView();
          this.renderTopStrips();
          this.renderPlaquette();
          this.renderConsole();
        });
      }
      return;
    }

    if (this.activeTab === 'plaque') {
      this.topStripStackEl.innerHTML = `
        <div class="es-filmstrip" role="listbox" aria-label="Dual-Disk Symbolic Diptych Designs">
          ${PLAQUE_DESIGNS.map((g) => {
            const selected = g.id === this.decisions.selectedPlaqueDesign;
            return `
              <button type="button" class="es-card ${selected ? 'is-selected' : ''}" data-select-plaque="${g.id}">
                <div class="es-card-top">
                  <span class="es-card-code">${g.code} · DUAL-DISK DIPTYCH</span>
                  ${selected ? '<span class="es-card-pick-tag">★ ACTIVE</span>' : ''}
                </div>
                <div class="es-card-title">${esc(g.title)}</div>
                <div class="es-card-sub">${esc(g.subtitle)}</div>
              </button>
            `;
          }).join('')}
        </div>
        ${this.renderScenarioStripHtml()}
      `;

      for (const btn of this.topStripStackEl.querySelectorAll<HTMLButtonElement>('[data-select-plaque]')) {
        btn.addEventListener('click', () => {
          this.audio.unlock();
          this.audio.playCue('plaque_etch');
          this.decisions.selectedPlaqueDesign = btn.dataset.selectPlaque as PlaqueDesignId;
          this.persist();
          this.plaqueLab?.setDesign(this.decisions.selectedPlaqueDesign);
          this.sendReplyLab?.setConfig({
            plaqueDesignId: this.decisions.selectedPlaqueDesign,
            outboundId: this.decisions.selectedOutboundAnim,
            replyId: this.decisions.selectedSymbolicReply,
            viewPhase: this.sendViewPhase,
          });
          this.renderTopStrips();
          this.renderConsole();
        });
      }
      this.bindScenarioStripEvents();
      return;
    }

    // Tab 03: Send & Symbolic Reply
    this.topStripStackEl.innerHTML = `
      <div class="es-dual-strip">
        <div class="es-dual-group">
          <span class="es-dual-group-label">OUTBOUND SEND:</span>
          ${OUTBOUND_ANIMS.map((s) => {
            const active = s.id === this.decisions.selectedOutboundAnim;
            return `<button type="button" class="es-btn is-compact ${active ? 'is-warm' : ''}" data-select-outbound="${s.id}">${s.code} · ${esc(s.title.toUpperCase())}</button>`;
          }).join('')}
        </div>
        <div class="es-dual-group">
          <span class="es-dual-group-label">ODYSSEY RESPONSE:</span>
          ${SYMBOLIC_REPLIES.map((sr) => {
            const active = sr.id === this.decisions.selectedSymbolicReply;
            return `<button type="button" class="es-btn is-compact ${active ? 'is-active' : ''}" data-select-reply="${sr.id}">${sr.code} · ${esc(sr.title.toUpperCase())}</button>`;
          }).join('')}
        </div>
        <div class="es-dual-group">
          <button type="button" class="es-btn is-compact ${this.sendViewPhase === 'both' ? 'is-warm' : ''}" data-send-phase="both">FULL SEND → REPLY</button>
          <button type="button" class="es-btn is-compact ${this.sendViewPhase === 'send' ? 'is-warm' : ''}" data-send-phase="send">SEND ONLY</button>
          <button type="button" class="es-btn is-compact ${this.sendViewPhase === 'reply' ? 'is-warm' : ''}" data-send-phase="reply">REPLY ONLY</button>
          <button type="button" class="es-btn is-compact is-mint" data-action="replay-send">↺ PLAY</button>
        </div>
      </div>
      ${this.renderScenarioStripHtml()}
    `;

    for (const btn of this.topStripStackEl.querySelectorAll<HTMLButtonElement>('[data-select-outbound]')) {
      btn.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playCue('choice_click');
        this.decisions.selectedOutboundAnim = btn.dataset.selectOutbound as OutboundAnimId;
        this.persist();
        this.sendReplyLab?.setConfig({
          plaqueDesignId: this.decisions.selectedPlaqueDesign,
          outboundId: this.decisions.selectedOutboundAnim,
          replyId: this.decisions.selectedSymbolicReply,
          viewPhase: this.sendViewPhase,
        });
        this.renderTopStrips();
        this.renderConsole();
      });
    }

    for (const btn of this.topStripStackEl.querySelectorAll<HTMLButtonElement>('[data-select-reply]')) {
      btn.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playCue('choice_click');
        this.decisions.selectedSymbolicReply = btn.dataset.selectReply as SymbolicReplyId;
        this.persist();
        this.sendReplyLab?.setConfig({
          plaqueDesignId: this.decisions.selectedPlaqueDesign,
          outboundId: this.decisions.selectedOutboundAnim,
          replyId: this.decisions.selectedSymbolicReply,
          viewPhase: this.sendViewPhase,
        });
        this.renderTopStrips();
        this.renderConsole();
      });
    }

    for (const btn of this.topStripStackEl.querySelectorAll<HTMLButtonElement>('[data-send-phase]')) {
      btn.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playCue('tick');
        this.sendViewPhase = btn.dataset.sendPhase as SendPhaseMode;
        this.sendReplyLab?.setConfig({
          plaqueDesignId: this.decisions.selectedPlaqueDesign,
          outboundId: this.decisions.selectedOutboundAnim,
          replyId: this.decisions.selectedSymbolicReply,
          viewPhase: this.sendViewPhase,
        });
        this.sendReplyLab?.playFromStart();
        this.renderTopStrips();
      });
    }

    this.topStripStackEl.querySelector('[data-action="replay-send"]')?.addEventListener('click', () => {
      this.audio.unlock();
      this.sendReplyLab?.playFromStart();
    });

    this.bindScenarioStripEvents();
  }

  private renderScenarioStripHtml(): string {
    const resolved = resolveSymbolicOutcome(this.runState);
    const replyBadge =
      resolved.replyState === 'responded'
        ? 'HUMANITY RESPONDS'
        : resolved.replyState === 'silent_archive'
          ? 'COLD SILENCE'
          : 'WARM DRIFT';

    return `
      <div class="es-sim-bar">
        <span class="es-sim-label">SCENARIO:</span>
        <div class="es-sim-presets">
          ${RUN_PRESETS.map((p) => {
            const active = this.runState.presetId === p.id;
            return `<button type="button" class="es-btn is-compact ${active ? 'is-warm' : ''}" data-sim-preset="${p.id}">${esc(p.label.toUpperCase())}</button>`;
          }).join('')}
          <button type="button" class="es-btn is-compact ${this.simDrawerOpen ? 'is-active' : ''}" data-action="toggle-sim-drawer">CUSTOMIZE ${this.simDrawerOpen ? '▴' : '▾'}</button>
        </div>
        <div class="es-sim-summary">
          H% <strong>${this.runState.humanity}%</strong> · PROOF <strong>${this.runState.anomalyProgress}%</strong> · <strong>${replyBadge}</strong>
        </div>
      </div>
      <div class="es-sim-drawer ${this.simDrawerOpen ? 'is-open' : ''}">
        <div class="es-sim-drawer-row">
          <div id="es-sim-vernier-h"></div>
          <div id="es-sim-vernier-proof"></div>
          <div id="es-sim-vernier-sib"></div>
          <button type="button" class="es-btn is-compact ${this.runState.secondarySiblingFound ? 'is-mint' : ''}" data-sim-toggle="1418">1418 FOUND</button>
          <button type="button" class="es-btn is-compact ${this.runState.crudeSmileyForced ? 'is-warm' : ''}" data-sim-toggle="smiley">SMILEY :-)</button>
        </div>
        <div class="es-sim-drawer-row">
          <span class="es-sim-group-title">PRUNED ROOMS:</span>
          ${DREAM_RECORDINGS.map((rec) => {
            const isPruned = this.runState.prunedPersonaIds.includes(rec.id);
            return `<button type="button" class="es-btn is-compact ${isPruned ? 'is-crimson' : ''}" data-sim-prune="${rec.id}">${esc(rec.objectCue.toUpperCase())} ${isPruned ? '(PRUNED)' : '(INTACT)'}</button>`;
          }).join('')}
        </div>
        <div class="es-sim-drawer-row">
          <span class="es-sim-group-title">PLAQUE OBSERVATIONS:</span>
          ${WAKING_OBSERVATIONS.map((obs) => {
            const on = this.runState.includedObservationIds.includes(obs.id);
            return `<button type="button" class="es-btn is-compact ${on ? 'is-active' : ''}" data-sim-obs="${obs.id}">${obs.code}</button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  private bindScenarioStripEvents(): void {
    for (const btn of this.topStripStackEl.querySelectorAll<HTMLButtonElement>('[data-sim-preset]')) {
      btn.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playCue('choice_click');
        const id = btn.dataset.simPreset as RunPresetId;
        const found = RUN_PRESETS.find((p) => p.id === id);
        if (!found) return;
        this.runState = cloneRunState(found.runState);
        this.syncRunStateToLabs();
      });
    }

    this.topStripStackEl.querySelector('[data-action="toggle-sim-drawer"]')?.addEventListener('click', () => {
      this.simDrawerOpen = !this.simDrawerOpen;
      this.renderTopStrips();
    });

    if (this.simDrawerOpen) {
      const hSlot = this.topStripStackEl.querySelector('#es-sim-vernier-h');
      const pSlot = this.topStripStackEl.querySelector('#es-sim-vernier-proof');
      const sSlot = this.topStripStackEl.querySelector('#es-sim-vernier-sib');

      if (hSlot) {
        hSlot.appendChild(
          this.createVernier({
            label: 'H%',
            min: 18,
            max: 90,
            step: 6,
            value: this.runState.humanity,
            tone: 'mint',
            format: (v) => `${Math.round(v)}%`,
            onChange: (v) => {
              this.runState.humanity = Math.round(v);
              this.runState.maxHumanity = Math.max(this.runState.humanity, 18);
              this.syncRunStateToLabs();
            },
          })
        );
      }
      if (pSlot) {
        pSlot.appendChild(
          this.createVernier({
            label: 'PROOF',
            min: 20,
            max: 100,
            step: 2,
            value: this.runState.anomalyProgress,
            tone: 'cyan',
            format: (v) => `${Math.round(v)}%`,
            onChange: (v) => {
              this.runState.anomalyProgress = Math.round(v);
              this.syncRunStateToLabs();
            },
          })
        );
      }
      if (sSlot) {
        sSlot.appendChild(
          this.createVernier({
            label: '1420 H%',
            min: 18,
            max: 88,
            step: 2,
            value: this.runState.primarySiblingH,
            tone: 'amber',
            format: (v) => `${Math.round(v)}%`,
            onChange: (v) => {
              this.runState.primarySiblingH = Math.round(v);
              this.syncRunStateToLabs();
            },
          })
        );
      }
    }

    for (const btn of this.topStripStackEl.querySelectorAll<HTMLButtonElement>('[data-sim-toggle]')) {
      btn.addEventListener('click', () => {
        const key = btn.dataset.simToggle;
        if (key === '1418') this.runState.secondarySiblingFound = !this.runState.secondarySiblingFound;
        if (key === 'smiley') this.runState.crudeSmileyForced = !this.runState.crudeSmileyForced;
        this.syncRunStateToLabs();
      });
    }

    for (const btn of this.topStripStackEl.querySelectorAll<HTMLButtonElement>('[data-sim-prune]')) {
      btn.addEventListener('click', () => {
        const id = btn.dataset.simPrune!;
        if (this.runState.prunedPersonaIds.includes(id)) {
          this.runState.prunedPersonaIds = this.runState.prunedPersonaIds.filter((x) => x !== id);
          if (!this.runState.includedRecordingIds.includes(id)) {
            this.runState.includedRecordingIds = [...this.runState.includedRecordingIds, id];
          }
        } else {
          this.runState.prunedPersonaIds = [...this.runState.prunedPersonaIds, id];
          this.runState.includedRecordingIds = this.runState.includedRecordingIds.filter((x) => x !== id);
        }
        this.syncRunStateToLabs();
      });
    }

    for (const btn of this.topStripStackEl.querySelectorAll<HTMLButtonElement>('[data-sim-obs]')) {
      btn.addEventListener('click', () => {
        const id = btn.dataset.simObs!;
        if (this.runState.includedObservationIds.includes(id)) {
          this.runState.includedObservationIds = this.runState.includedObservationIds.filter((x) => x !== id);
        } else {
          this.runState.includedObservationIds = [...this.runState.includedObservationIds, id];
        }
        this.syncRunStateToLabs();
      });
    }
  }

  private syncRunStateToLabs(): void {
    this.plaqueLab?.setRunState(this.runState);
    this.sendReplyLab?.setRunState(this.runState);
    this.renderTopStrips();
    this.renderConsole();
  }

  private renderPlaquette(): void {
    if (this.activeTab !== 'anomaly') {
      this.plaquetteEl.innerHTML = '';
      return;
    }
    const spec = getAnomalyPolishSpec(this.decisions.selectedAnomalyPolish);
    this.plaquetteEl.innerHTML = `
      <div class="es-plaquette-eyebrow">${spec.code} · C2 CAUSAL FACET WAVE + FR2 VORONOI CREEP</div>
      <div class="es-plaquette-title">${esc(spec.title)}</div>
      <div class="es-plaquette-sub">${esc(spec.subtitle)}</div>
      <div class="es-plaquette-hint">Starts localized at Forward Apex (RA 226° / Dec +16°) · Drag sky 360° · Scroll to zoom</div>
      <button type="button" class="es-plaquette-brief-btn" data-action="toggle-brief">
        SHADER NOTES ${this.formBriefOpen ? '▴' : '▾'}
      </button>
      <div class="es-plaquette-brief ${this.formBriefOpen ? 'is-open' : ''}">
        ${esc(spec.description)}
      </div>
    `;

    this.plaquetteEl.querySelector('[data-action="toggle-brief"]')?.addEventListener('click', () => {
      this.formBriefOpen = !this.formBriefOpen;
      this.renderPlaquette();
    });
  }

  private renderConsole(): void {
    if (this.activeTab === 'anomaly') {
      const spec = getAnomalyPolishSpec(this.decisions.selectedAnomalyPolish);
      this.consoleEl.innerHTML = `
        <span class="es-console-badge">${spec.code} · ${esc(spec.title)}</span>
        <div id="es-v-shift"></div>
        <button type="button" class="es-btn is-compact ${this.evolvePlaying ? 'is-warm' : ''}" data-action="auto-expand">
          ${this.evolvePlaying ? '❚❚ PAUSE' : '▶ AUTO-EXPAND 1→6'}
        </button>
        <div id="es-v-wave"></div>
        <div id="es-v-h"></div>
        <div class="es-divider"></div>
        <div class="es-console-group">
          <button type="button" class="es-btn is-compact" data-cam="apex">APEX</button>
          <button type="button" class="es-btn is-compact" data-cam="frontier">FRONTIER</button>
          <button type="button" class="es-btn is-compact" data-cam="sol">SOL–CENTAURI</button>
          <button type="button" class="es-btn is-compact ${this.formAutoOrbit ? 'is-active' : ''}" data-cam="orbit">ORBIT</button>
          <button type="button" class="es-btn is-compact ${this.formShowDreamBleed ? 'is-warm' : ''}" data-action="toggle-bleed">2D BLEED</button>
        </div>
        <div class="es-spacer"></div>
        <button type="button" class="es-btn is-compact ${this.notesOpen ? 'is-active' : ''}" data-action="toggle-notes">NOTES</button>
      `;

      const shiftSlot = this.consoleEl.querySelector('#es-v-shift');
      const waveSlot = this.consoleEl.querySelector('#es-v-wave');
      const hSlot = this.consoleEl.querySelector('#es-v-h');

      if (shiftSlot) {
        shiftSlot.appendChild(
          this.createVernier({
            label: 'SHIFT',
            min: 1,
            max: 6,
            step: 0.1,
            value: this.formShift,
            tone: 'amber',
            format: (v) => `S${v.toFixed(1)}`,
            onChange: (v) => {
              this.stopEvolveAnimation();
              this.formShift = Number(v.toFixed(1));
              this.syncFormView();
            },
          })
        );
      }

      if (waveSlot) {
        waveSlot.appendChild(
          this.createVernier({
            label: 'λ NM',
            min: 200,
            max: 1800,
            step: 20,
            value: this.formWavelengthNm,
            tone: 'cyan',
            format: (v) => `${Math.round(v)}nm`,
            onChange: (v) => {
              this.formWavelengthNm = Math.round(v);
              this.syncFormView();
            },
          })
        );
      }

      if (hSlot) {
        hSlot.appendChild(
          this.createVernier({
            label: 'H%',
            min: 18,
            max: 90,
            step: 2,
            value: this.formHumanity,
            tone: 'mint',
            format: (v) => `${Math.round(v)}%`,
            onChange: (v) => {
              this.formHumanity = Math.round(v);
              this.syncFormView();
            },
          })
        );
      }

      this.consoleEl.querySelector('[data-action="auto-expand"]')?.addEventListener('click', () => {
        this.audio.unlock();
        if (this.evolvePlaying) this.stopEvolveAnimation();
        else this.startEvolveAnimation();
      });

      for (const btn of this.consoleEl.querySelectorAll<HTMLButtonElement>('[data-cam]')) {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.cam;
          if (mode === 'orbit') {
            this.formAutoOrbit = !this.formAutoOrbit;
            this.formView?.setAutoOrbit(this.formAutoOrbit);
            this.renderConsole();
          } else if (mode === 'apex' || mode === 'frontier' || mode === 'sol') {
            this.formAutoOrbit = false;
            this.formView?.setAutoOrbit(false);
            this.formView?.slewToPreset(mode);
            this.renderConsole();
          }
        });
      }

      this.consoleEl.querySelector('[data-action="toggle-bleed"]')?.addEventListener('click', () => {
        this.formShowDreamBleed = !this.formShowDreamBleed;
        this.syncFormView();
        this.renderConsole();
      });

      this.consoleEl.querySelector('[data-action="toggle-notes"]')?.addEventListener('click', () => {
        this.notesOpen = !this.notesOpen;
        this.renderNotesPopover();
        this.renderConsole();
      });
      return;
    }

    if (this.activeTab === 'plaque') {
      const g = getPlaqueDesignSpec(this.decisions.selectedPlaqueDesign);
      this.consoleEl.innerHTML = `
        <span class="es-console-badge">${g.code} · ${esc(g.title)}</span>
        <span class="es-console-sub">${esc(g.visualFocus)}</span>
        <div class="es-spacer"></div>
        <button type="button" class="es-btn is-compact" data-action="reset-plaque">↺ RESET DIALOGUE</button>
        <button type="button" class="es-btn is-compact is-warm" data-action="goto-send">PREVIEW SEND &amp; REPLY ▸</button>
        <button type="button" class="es-btn is-compact ${this.notesOpen ? 'is-active' : ''}" data-action="toggle-notes">NOTES</button>
      `;

      this.consoleEl.querySelector('[data-action="reset-plaque"]')?.addEventListener('click', () => {
        this.plaqueLab?.reset();
      });
      this.consoleEl.querySelector('[data-action="goto-send"]')?.addEventListener('click', () => {
        this.switchTab('send');
      });
      this.consoleEl.querySelector('[data-action="toggle-notes"]')?.addEventListener('click', () => {
        this.notesOpen = !this.notesOpen;
        this.renderNotesPopover();
        this.renderConsole();
      });
      return;
    }

    const outbound = getOutboundAnimSpec(this.decisions.selectedOutboundAnim);
    const reply = getSymbolicReplySpec(this.decisions.selectedSymbolicReply);
    this.consoleEl.innerHTML = `
      <span class="es-console-badge">${outbound.code} + ${reply.code}</span>
      <span class="es-console-sub">${esc(outbound.title)} → ${esc(reply.title)}</span>
      <div class="es-spacer"></div>
      <button type="button" class="es-btn is-compact" data-action="back-plaque">◂ EDIT PLAQUE</button>
      <button type="button" class="es-btn is-compact is-warm" data-action="open-brief-from-console">EXPORT BRIEF</button>
      <button type="button" class="es-btn is-compact ${this.notesOpen ? 'is-active' : ''}" data-action="toggle-notes">NOTES</button>
    `;

    this.consoleEl.querySelector('[data-action="back-plaque"]')?.addEventListener('click', () => {
      this.switchTab('plaque');
    });
    this.consoleEl.querySelector('[data-action="open-brief-from-console"]')?.addEventListener('click', () => {
      this.openBriefModal();
    });
    this.consoleEl.querySelector('[data-action="toggle-notes"]')?.addEventListener('click', () => {
      this.notesOpen = !this.notesOpen;
      this.renderNotesPopover();
      this.renderConsole();
    });
  }

  private getCurrentNoteKey(): { key: string; label: string } {
    if (this.activeTab === 'anomaly') {
      const p = getAnomalyPolishSpec(this.decisions.selectedAnomalyPolish);
      return { key: `anomaly:${p.id}`, label: `NOTES · [${p.code}] ${p.title}` };
    }
    if (this.activeTab === 'plaque') {
      const g = getPlaqueDesignSpec(this.decisions.selectedPlaqueDesign);
      return { key: `plaque:${g.id}`, label: `NOTES · [${g.code}] ${g.title}` };
    }
    const r = getSymbolicReplySpec(this.decisions.selectedSymbolicReply);
    return { key: `reply:${r.id}`, label: `NOTES · [${r.code}] ${r.title}` };
  }

  private renderNotesPopover(): void {
    if (!this.notesOpen) {
      this.notesPopoverEl.classList.add('is-hidden');
      this.notesPopoverEl.innerHTML = '';
      return;
    }
    const { key, label } = this.getCurrentNoteKey();
    const val = this.decisions.notes[key] ?? '';
    this.notesPopoverEl.classList.remove('is-hidden');
    this.notesPopoverEl.innerHTML = `
      <div class="es-notes-head">
        <span>${esc(label)}</span>
        <button type="button" class="es-btn is-compact" data-action="close-notes">DONE</button>
      </div>
      <textarea class="es-notes-textarea" placeholder="Add direction note for this pick...">${esc(val)}</textarea>
    `;

    const textarea = this.notesPopoverEl.querySelector<HTMLTextAreaElement>('.es-notes-textarea');
    textarea?.addEventListener('input', () => {
      this.decisions.notes[key] = textarea.value;
      this.persist();
    });
    this.notesPopoverEl.querySelector('[data-action="close-notes"]')?.addEventListener('click', () => {
      this.notesOpen = false;
      this.renderNotesPopover();
      this.renderConsole();
    });
  }

  private startEvolveAnimation(): void {
    this.stopEvolveAnimation();
    if (this.formShift >= 5.95) this.formShift = 1.0;
    this.evolvePlaying = true;
    this.evolveLastMs = performance.now();
    this.renderConsole();

    const step = (now: number) => {
      if (!this.evolvePlaying || this.disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.evolveLastMs) / 1000));
      this.evolveLastMs = now;
      this.formShift += dt * 0.42;
      if (this.formShift >= 6.0) {
        this.formShift = 6.0;
        this.evolvePlaying = false;
        this.syncFormView();
        this.renderConsole();
        return;
      }
      this.syncFormView();
      const fill = this.consoleEl.querySelector<HTMLElement>('#es-v-shift .es-vernier-fill');
      const needle = this.consoleEl.querySelector<HTMLElement>('#es-v-shift .es-vernier-needle');
      const valEl = this.consoleEl.querySelector<HTMLElement>('#es-v-shift .es-vernier-val');
      const pct = ((this.formShift - 1) / 5) * 100;
      if (fill) fill.style.width = `${pct}%`;
      if (needle) needle.style.left = `${pct}%`;
      if (valEl) valEl.textContent = `S${this.formShift.toFixed(1)}`;
      this.evolveRafId = requestAnimationFrame(step);
    };
    this.evolveRafId = requestAnimationFrame(step);
  }

  private stopEvolveAnimation(): void {
    this.evolvePlaying = false;
    if (this.evolveRafId) {
      cancelAnimationFrame(this.evolveRafId);
      this.evolveRafId = 0;
    }
  }

  /* =========================== FULL SEQUENCE MODAL =========================== */

  private openFullSequence(): void {
    this.seqOpen = true;
    this.seqStep = 'sky';
    this.seqShift = 1.6;
    this.seqExpanding = true;
    this.seqRunState = cloneRunState(this.runState);

    this.formView?.setVisible(false);
    this.plaqueLab?.setVisible(false);
    this.sendReplyLab?.setVisible(false);

    this.seqOverlayEl.classList.add('is-open');
    this.seqOverlayEl.setAttribute('aria-hidden', 'false');
    this.renderFullSequenceFrame();
  }

  private closeFullSequence(): void {
    this.seqOpen = false;
    this.seqExpanding = false;
    if (this.seqRafId) {
      cancelAnimationFrame(this.seqRafId);
      this.seqRafId = 0;
    }
    this.seqFormView?.dispose();
    this.seqFormView = null;
    this.seqPlaqueLab?.dispose();
    this.seqPlaqueLab = null;
    this.seqSendLab?.dispose();
    this.seqSendLab = null;

    this.seqOverlayEl.classList.remove('is-open');
    this.seqOverlayEl.setAttribute('aria-hidden', 'true');
    this.seqOverlayEl.innerHTML = '';

    this.formView?.setVisible(this.activeTab === 'anomaly');
    this.plaqueLab?.setVisible(this.activeTab === 'plaque');
    this.sendReplyLab?.setVisible(this.activeTab === 'send');
  }

  private renderFullSequenceFrame(): void {
    this.seqFormView?.dispose();
    this.seqFormView = null;
    this.seqPlaqueLab?.dispose();
    this.seqPlaqueLab = null;
    this.seqSendLab?.dispose();
    this.seqSendLab = null;
    if (this.seqRafId) {
      cancelAnimationFrame(this.seqRafId);
      this.seqRafId = 0;
    }

    const polish = getAnomalyPolishSpec(this.decisions.selectedAnomalyPolish);
    const plaque = getPlaqueDesignSpec(this.decisions.selectedPlaqueDesign);
    const outbound = getOutboundAnimSpec(this.decisions.selectedOutboundAnim);
    const reply = getSymbolicReplySpec(this.decisions.selectedSymbolicReply);

    this.seqOverlayEl.innerHTML = `
      <header class="es-arc-hud">
        <div class="es-arc-steps">
          <button type="button" class="es-arc-step-pill ${this.seqStep === 'sky' ? 'is-active' : ''}" data-seq-step="sky">
            1 · ${polish.code} EXPANDING SKY
          </button>
          <button type="button" class="es-arc-step-pill ${this.seqStep === 'plaque' ? 'is-active' : ''}" data-seq-step="plaque">
            2 · ${plaque.code} GOLDEN PLAQUE
          </button>
          <button type="button" class="es-arc-step-pill ${this.seqStep === 'send' ? 'is-active' : ''}" data-seq-step="send">
            3 · ${outbound.code} → ${reply.code} SEND &amp; REPLY
          </button>
        </div>
        <div class="es-console-group">
          ${RUN_PRESETS.map((p) => {
            const active = this.seqRunState.presetId === p.id;
            return `<button type="button" class="es-btn is-compact ${active ? 'is-warm' : ''}" data-seq-preset="${p.id}">${p.id === 'sweet_spot' ? 'SWEET SPOT' : p.id === 'cold_complete' ? 'COLD SILENCE' : 'WARM DRIFT'}</button>`;
          }).join('')}
          <button type="button" class="es-btn is-compact" data-action="close-seq">CLOSE [ESC]</button>
        </div>
      </header>
      <div class="es-arc-stage" data-seq-stage></div>
      <footer class="es-arc-footer">
        <span class="es-console-badge">${
          this.seqStep === 'sky'
            ? `${polish.code} · EXPANDING C2+FR2 SKY`
            : this.seqStep === 'plaque'
              ? `${plaque.code} · COMPOSING GOLDEN PLAQUE`
              : `${outbound.code} → ${reply.code} · TRANSMIT & SYMBOLIC ANSWER`
        }</span>
        <div class="es-console-group">
          ${
            this.seqStep === 'sky'
              ? `<button type="button" class="es-btn is-warm" data-seq-next="plaque">PROCEED TO GOLDEN PLAQUE ▸</button>`
              : this.seqStep === 'plaque'
                ? `<button type="button" class="es-btn is-warm" data-seq-next="send">PROCEED TO SEND &amp; REPLY ▸</button>`
                : `<button type="button" class="es-btn is-mint" data-action="export-from-seq">EXPORT DIRECTOR BRIEF ▸</button>`
          }
        </div>
      </footer>
    `;

    const stage = this.seqOverlayEl.querySelector('[data-seq-stage]') as HTMLElement;

    if (this.seqStep === 'sky') {
      this.seqFormView = new AnomalyFormView(this.assets, this.audio);
      this.seqFormView.mount(stage);
      this.seqFormView.setParams({
        polishId: this.decisions.selectedAnomalyPolish,
        shift: this.seqShift,
        wavelengthNm: 1420,
        humanity: this.seqRunState.humanity,
        anomalyProgress: this.seqRunState.anomalyProgress,
        showDreamBleed: true,
      });
      this.seqLastMs = performance.now();
      const stepSky = (now: number) => {
        if (!this.seqOpen || this.seqStep !== 'sky' || !this.seqExpanding) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - this.seqLastMs) / 1000));
        this.seqLastMs = now;
        this.seqShift = Math.min(6.0, this.seqShift + dt * 0.45);
        this.seqFormView?.setParams({
          polishId: this.decisions.selectedAnomalyPolish,
          shift: this.seqShift,
          wavelengthNm: 1420,
          humanity: this.seqRunState.humanity,
          anomalyProgress: this.seqRunState.anomalyProgress,
          showDreamBleed: true,
        });
        if (this.seqShift < 6.0) {
          this.seqRafId = requestAnimationFrame(stepSky);
        }
      };
      this.seqRafId = requestAnimationFrame(stepSky);
    } else if (this.seqStep === 'plaque') {
      this.seqPlaqueLab = new GoldenPlaqueLab(this.assets, this.audio, {
        onRunStateChange: (next) => {
          this.seqRunState = cloneRunState(next);
        },
        onTransmitPlaque: (finalRun) => {
          this.seqRunState = cloneRunState(finalRun);
          this.seqStep = 'send';
          this.renderFullSequenceFrame();
        },
      });
      this.seqPlaqueLab.mount(stage);
      this.seqPlaqueLab.setDesign(this.decisions.selectedPlaqueDesign);
      this.seqPlaqueLab.setRunState(this.seqRunState);
    } else {
      this.seqSendLab = new SymbolicSendReplyLab(this.assets, this.audio);
      this.seqSendLab.mount(stage);
      this.seqSendLab.setConfig({
        plaqueDesignId: this.decisions.selectedPlaqueDesign,
        outboundId: this.decisions.selectedOutboundAnim,
        replyId: this.decisions.selectedSymbolicReply,
        viewPhase: 'both',
      });
      this.seqSendLab.setRunState(this.seqRunState);
      this.seqSendLab.playFromStart();
    }

    for (const btn of this.seqOverlayEl.querySelectorAll<HTMLButtonElement>('[data-seq-step]')) {
      btn.addEventListener('click', () => {
        this.seqStep = btn.dataset.seqStep as FullSequenceStep;
        this.renderFullSequenceFrame();
      });
    }

    for (const btn of this.seqOverlayEl.querySelectorAll<HTMLButtonElement>('[data-seq-preset]')) {
      btn.addEventListener('click', () => {
        const found = RUN_PRESETS.find((p) => p.id === btn.dataset.seqPreset);
        if (!found) return;
        this.seqRunState = cloneRunState(found.runState);
        this.renderFullSequenceFrame();
      });
    }

    this.seqOverlayEl.querySelector('[data-seq-next]')?.addEventListener('click', (e) => {
      const next = (e.currentTarget as HTMLElement).dataset.seqNext as FullSequenceStep;
      this.seqStep = next;
      this.renderFullSequenceFrame();
    });

    this.seqOverlayEl.querySelector('[data-action="close-seq"]')?.addEventListener('click', () => {
      this.closeFullSequence();
    });

    this.seqOverlayEl.querySelector('[data-action="export-from-seq"]')?.addEventListener('click', () => {
      this.closeFullSequence();
      this.openBriefModal();
    });
  }

  /* =========================== EXPORT BRIEF MODAL =========================== */

  private openBriefModal(): void {
    this.briefModalOpen = true;
    this.resetArmed = false;
    this.briefModalEl.classList.add('is-open');
    this.briefModalEl.setAttribute('aria-hidden', 'false');
    this.renderBriefModal();
  }

  private closeBriefModal(): void {
    this.briefModalOpen = false;
    this.resetArmed = false;
    this.briefModalEl.classList.remove('is-open');
    this.briefModalEl.setAttribute('aria-hidden', 'true');
  }

  private renderBriefModal(toast = ''): void {
    const polish = getAnomalyPolishSpec(this.decisions.selectedAnomalyPolish);
    const plaque = getPlaqueDesignSpec(this.decisions.selectedPlaqueDesign);
    const outbound = getOutboundAnimSpec(this.decisions.selectedOutboundAnim);
    const reply = getSymbolicReplySpec(this.decisions.selectedSymbolicReply);
    const md = buildRound5BriefMarkdown(this.decisions, this.runState);

    this.briefModalEl.innerHTML = `
      <div class="es-brief-card" role="dialog" aria-label="Round 5 Director Brief">
        <div class="es-brief-header">
          <div>
            <div class="es-brief-kicker">ROUND 5 DIRECTION SUMMARY</div>
            <div class="es-brief-title">Locked Picks &amp; Export Brief</div>
          </div>
          <button type="button" class="es-btn is-compact" data-action="close-brief">CLOSE [ESC]</button>
        </div>

        <div class="es-brief-picks">
          <div class="es-brief-pick">
            <span class="es-brief-pick-slot">01 · ANOMALY (C2+FR2)</span>
            <span class="es-brief-pick-val">[${polish.code}] ${esc(polish.title)}</span>
          </div>
          <div class="es-brief-pick">
            <span class="es-brief-pick-slot">02 · DUAL-DISK PLAQUE</span>
            <span class="es-brief-pick-val">[${plaque.code}] ${esc(plaque.title)}</span>
          </div>
          <div class="es-brief-pick">
            <span class="es-brief-pick-slot">03a · OUTBOUND SEND</span>
            <span class="es-brief-pick-val">[${outbound.code}] ${esc(outbound.title)}</span>
          </div>
          <div class="es-brief-pick">
            <span class="es-brief-pick-slot">03b · ODYSSEY RESPONSE</span>
            <span class="es-brief-pick-val">[${reply.code}] ${esc(reply.title)}</span>
          </div>
        </div>

        <textarea class="es-notes-textarea" id="es-brief-summary-note" placeholder="Optional overall notes on your Round 5 choices...">${esc(this.decisions.directorSummaryNote)}</textarea>

        <pre class="es-brief-pre">${esc(md)}</pre>

        <div class="es-brief-actions">
          <button type="button" class="es-btn is-warm" data-action="copy-brief">COPY BRIEF (MD)</button>
          <button type="button" class="es-btn" data-action="download-brief">DOWNLOAD JSON</button>
          <button type="button" class="es-btn is-crimson" data-action="reset-brief">
            ${this.resetArmed ? 'CONFIRM RESET?' : 'RESET PICKS'}
          </button>
          <span class="es-toast">${esc(toast)}</span>
        </div>
      </div>
    `;

    this.briefModalEl.querySelector('[data-action="close-brief"]')?.addEventListener('click', () => {
      this.closeBriefModal();
    });

    const noteEl = this.briefModalEl.querySelector<HTMLTextAreaElement>('#es-brief-summary-note');
    noteEl?.addEventListener('input', () => {
      this.decisions.directorSummaryNote = noteEl.value;
      this.persist();
      const pre = this.briefModalEl.querySelector('.es-brief-pre');
      if (pre) pre.textContent = buildRound5BriefMarkdown(this.decisions, this.runState);
    });

    this.briefModalEl.querySelector('[data-action="copy-brief"]')?.addEventListener('click', () => {
      const text = buildRound5BriefMarkdown(this.decisions, this.runState);
      void navigator.clipboard?.writeText(text).then(
        () => this.renderBriefModal('Copied Markdown brief to clipboard.'),
        () => this.renderBriefModal('Clipboard unavailable — select preview text above.')
      );
    });

    this.briefModalEl.querySelector('[data-action="download-brief"]')?.addEventListener('click', () => {
      const payload = JSON.stringify({ decisions: this.decisions, runState: this.runState }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `instance-1419-endgame-r5-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      this.renderBriefModal('Downloaded JSON.');
    });

    this.briefModalEl.querySelector('[data-action="reset-brief"]')?.addEventListener('click', () => {
      if (!this.resetArmed) {
        this.resetArmed = true;
        this.renderBriefModal('Click again to reset picks & notes.');
        return;
      }
      this.decisions = createDefaultRound5Decisions();
      this.persist();
      this.syncFormView();
      this.plaqueLab?.setDesign(this.decisions.selectedPlaqueDesign);
      this.sendReplyLab?.setConfig({
        plaqueDesignId: this.decisions.selectedPlaqueDesign,
        outboundId: this.decisions.selectedOutboundAnim,
        replyId: this.decisions.selectedSymbolicReply,
        viewPhase: this.sendViewPhase,
      });
      this.renderTopStrips();
      this.renderPlaquette();
      this.renderConsole();
      this.renderBriefModal('Reset to defaults.');
    });
  }

  /* =========================== CUSTOM ZEISS VERNIER HELPER =========================== */

  private createVernier(opts: {
    label: string;
    min: number;
    max: number;
    step: number;
    value: number;
    tone: 'amber' | 'cyan' | 'mint';
    format: (v: number) => string;
    onChange: (v: number) => void;
  }): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = `es-vernier ${opts.tone === 'cyan' ? 'is-cyan' : opts.tone === 'mint' ? 'is-mint' : ''}`;

    const pct = clamp(((opts.value - opts.min) / (opts.max - opts.min)) * 100, 0, 100);
    wrap.innerHTML = `
      <span class="es-vernier-label">${esc(opts.label)}</span>
      <div class="es-vernier-track" role="slider" tabindex="0" aria-label="${esc(opts.label)}" aria-valuemin="${opts.min}" aria-valuemax="${opts.max}" aria-valuenow="${opts.value}">
        <div class="es-vernier-fill" style="width:${pct}%"></div>
        <div class="es-vernier-needle" style="left:${pct}%"></div>
      </div>
      <span class="es-vernier-val">${esc(opts.format(opts.value))}</span>
    `;

    const track = wrap.querySelector<HTMLElement>('.es-vernier-track')!;
    const fill = wrap.querySelector<HTMLElement>('.es-vernier-fill')!;
    const needle = wrap.querySelector<HTMLElement>('.es-vernier-needle')!;
    const valEl = wrap.querySelector<HTMLElement>('.es-vernier-val')!;
    let current = opts.value;

    const commit = (raw: number) => {
      const snapped =
        Math.round(clamp(raw, opts.min, opts.max) / opts.step) * opts.step;
      const next = clamp(Number(snapped.toFixed(4)), opts.min, opts.max);
      if (next === current) return;
      current = next;
      const p = clamp(((next - opts.min) / (opts.max - opts.min)) * 100, 0, 100);
      fill.style.width = `${p}%`;
      needle.style.left = `${p}%`;
      valEl.textContent = opts.format(next);
      track.setAttribute('aria-valuenow', String(next));
      opts.onChange(next);
    };

    const setFromClientX = (clientX: number) => {
      const rect = track.getBoundingClientRect();
      const norm = clamp((clientX - rect.left) / Math.max(1, rect.width), 0, 1);
      commit(opts.min + norm * (opts.max - opts.min));
    };

    let dragging = false;
    track.addEventListener('pointerdown', (e) => {
      dragging = true;
      track.setPointerCapture?.(e.pointerId);
      setFromClientX(e.clientX);
    });
    track.addEventListener('pointermove', (e) => {
      if (dragging) setFromClientX(e.clientX);
    });
    const endDrag = () => {
      dragging = false;
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        commit(current + opts.step);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        commit(current - opts.step);
      }
    });

    return wrap;
  }

  dispose(): void {
    this.disposed = true;
    this.stopEvolveAnimation();
    if (this.seqRafId) cancelAnimationFrame(this.seqRafId);
    window.removeEventListener('keydown', this.onKeyDownBound);
    this.formView?.dispose();
    this.plaqueLab?.dispose();
    this.sendReplyLab?.dispose();
    this.seqFormView?.dispose();
    this.seqPlaqueLab?.dispose();
    this.seqSendLab?.dispose();
    this.audio.dispose();
  }
}

export function mountEndgameStudio(root: HTMLElement): EndgameStudioApp {
  return new EndgameStudioApp(root);
}
