import charactersData from '../../content/characters.json';
import type { AudioEngine } from '../../engine/AudioEngine';
import type { ComposedSignalState, GameState, StateStore } from '../../engine/StateStore';
import { renderObjectGlyph } from '../SpeakerAvatar';

interface CharacterMeta {
  displayName: string;
  roomTitle?: string;
  accentColor: string;
  objectGlyph?: string;
}

const CHAR_MAP = charactersData.characters as Record<string, CharacterMeta>;

export type CarrierTone = 'warm_harmonic' | 'mixed_ledger' | 'sparse_geometric';

export interface CarrierRegisterReadout {
  code: 'HUMAN PLEA' | 'MIXED LEDGER' | 'STERILE MATH';
  toneClass: 'is-warm' | 'is-mixed' | 'is-cold';
  summary: string;
}

/**
 * Classifies how Sol–Centauri receivers will read the assembled outbound carrier
 * based on modulation mode, slotted human memory motifs, proof count, and Warmth.
 */
export function classifyCarrierRegister(
  tone: CarrierTone,
  motifCount: number,
  proofCount: number,
  humanity: number
): CarrierRegisterReadout {
  if (tone === 'sparse_geometric' || motifCount === 0) {
    return {
      code: 'STERILE MATH',
      toneClass: 'is-cold',
      summary:
        proofCount > 0
          ? 'Pure enclosure coordinates — zero human memory cadence folded into the carrier.'
          : 'Unmodulated bare clock carrier — slot sky proof arcs or memory motifs to encode.',
    };
  }
  if (tone === 'warm_harmonic' && (motifCount >= 2 || humanity >= 58)) {
    return {
      code: 'HUMAN PLEA',
      toneClass: 'is-warm',
      summary: 'Warm harmonic overtones wrap the 93-BLY coordinates in unmistakable human cadence.',
    };
  }
  return {
    code: 'MIXED LEDGER',
    toneClass: 'is-mixed',
    summary: 'Balanced geometric proof paired with restrained surviving memory resonances.',
  };
}

export interface SignalComposerCallbacks {
  onTransmit: (signal: ComposedSignalState) => void;
  onClose: () => void;
}

/**
 * Shift 6 Zeiss Harmonic Patchbay (SIG-06).
 * Two-column optical instrument combining a live rotating 3D-projected 93-BLY
 * geodesic enclosure sphere + dual-trace harmonic carrier oscilloscope with tactile
 * proof-arc and Dream Persona motif patch slots.
 */
export class SignalComposerView {
  private readonly el: HTMLElement;
  private openState = false;
  private selectedProofIds = new Set<string>();
  private selectedMotifIds = new Set<string>();
  private carrierTone: CarrierTone = 'mixed_ledger';
  private canvas: HTMLCanvasElement | null = null;
  private rafId = 0;
  private animStartMs = performance.now();
  private auditionPulseUntilMs = 0;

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
    this.el.setAttribute('aria-label', 'Shift 6 Sol–Centauri Zeiss Harmonic Patchbay');
    container.appendChild(this.el);
  }

  isOpen(): boolean {
    return this.openState;
  }

  open(): void {
    const state = this.store.getState();
    this.openState = true;
    this.animStartMs = performance.now();
    this.auditionPulseUntilMs = 0;
    this.seedDefaults(state);
    this.render(state);
    this.el.classList.remove('hidden');
    this.startAnimLoop();
    this.audio.playCue('aperture_unseal');
  }

  close(): void {
    if (!this.openState) return;
    this.openState = false;
    this.stopAnimLoop();
    this.el.classList.add('hidden');
  }

  private seedDefaults(state: GameState): void {
    this.selectedProofIds = new Set(state.proofDossier.slice(0, 4).map((p) => p.id));
    const pruned = new Set(state.prunedPersonas);
    const surviving = (state.dreamPersonaCache ?? ['phantom_spouse']).filter(
      (id) => id !== 'phantom_upload_witness' && !pruned.has(id)
    );
    this.selectedMotifIds = new Set(surviving.slice(0, 2));
    this.carrierTone =
      state.humanity >= 65
        ? 'warm_harmonic'
        : state.humanity >= 45
          ? 'mixed_ledger'
          : 'sparse_geometric';
  }

  private render(state: GameState): void {
    const pruned = new Set(state.prunedPersonas);
    const surviving = (state.dreamPersonaCache ?? ['phantom_spouse']).filter(
      (id) => id !== 'phantom_upload_witness' && !pruned.has(id)
    );
    const register = classifyCarrierRegister(
      this.carrierTone,
      this.selectedMotifIds.size,
      this.selectedProofIds.size,
      state.humanity
    );

    const proofHtml =
      state.proofDossier.length === 0
        ? '<p class="sig-empty">No sky proof fragments archived yet.</p>'
        : state.proofDossier
            .map((p) => {
              const checked = this.selectedProofIds.has(p.id);
              return `
                <button class="sig-chip sig-patch-slot ${checked ? 'selected' : ''}" data-proof-id="${p.id}" type="button">
                  <span class="sig-jack-dot" aria-hidden="true"></span>
                  <span class="sig-slot-body">
                    <strong>[${p.instrumentCode}] ${p.title}</strong>
                    <span>${p.grade.toUpperCase()} · GEODESIC ARC</span>
                  </span>
                </button>
              `;
            })
            .join('');

    const motifHtml =
      surviving.length === 0
        ? '<p class="sig-empty">All personal memory rooms pruned — telemetry-only carrier available.</p>'
        : surviving
            .map((pid) => {
              const meta = CHAR_MAP[pid] ?? {
                displayName: pid,
                accentColor: '#e6b37e',
                objectGlyph: 'chipped_mug',
              };
              const checked = this.selectedMotifIds.has(pid);
              const glyphHtml = renderObjectGlyph(
                meta.objectGlyph ?? 'chipped_mug',
                checked ? meta.accentColor : '#8ca4b8',
                17
              );
              return `
                <button class="sig-chip sig-patch-slot sig-motif-slot ${checked ? 'selected' : ''}" data-motif-id="${pid}" type="button" style="--sig-accent:${meta.accentColor};">
                  <span class="sig-jack-dot" aria-hidden="true"></span>
                  <span class="sig-motif-icon" aria-hidden="true">${glyphHtml}</span>
                  <span class="sig-slot-body">
                    <strong>${meta.displayName}</strong>
                    <span>${meta.roomTitle ?? 'INTACT MEMORY'}</span>
                  </span>
                </button>
              `;
            })
            .join('');

    this.el.innerHTML = `
      <div class="signal-composer-card is-patchbay">
        <header class="sig-header">
          <div>
            <span class="sig-eyebrow">SHIFT 6 · ZEISS HARMONIC PATCHBAY (SIG-06)</span>
            <h2>COMPOSE SOL–CENTAURI CARRIER</h2>
          </div>
          <button class="etched-action" id="btn-sig-close" type="button">BACK TO DECK</button>
        </header>

        <div class="sig-patchbay-grid">
          <div class="sig-patchbay-visual">
            <div class="sig-scope-frame">
              <div class="sig-scope-bar">
                <span>93-BLY ENCLOSURE SPHERE</span>
                <span class="sig-scope-count">${this.selectedProofIds.size} ARCS · ${this.selectedMotifIds.size} MOTIFS</span>
              </div>
              <canvas id="sig-patchbay-canvas" class="sig-patchbay-canvas" width="330" height="270"></canvas>
            </div>
            <div class="sig-legibility-bar ${register.toneClass}" id="sig-legibility-bar">
              <div class="sig-legibility-head">
                <span class="sig-legibility-label">RECEPTION REGISTER</span>
                <strong class="sig-legibility-code" id="sig-legibility-code">${register.code}</strong>
              </div>
              <p class="sig-legibility-summary">${register.summary}</p>
            </div>
          </div>

          <div class="sig-patchbay-controls">
            <div class="sig-metrics">
              <span>HORIZON PROOF: <strong>${state.anomalyProgress}%</strong></span>
              <span>WARMTH BAND: <strong>${state.humanity >= 65 ? 'WARM' : state.humanity >= 45 ? 'STEADY' : 'COOL'}</strong></span>
              <span>SURVIVING ROOMS: <strong>${surviving.length}</strong></span>
            </div>

            <section class="sig-section">
              <h3>1 · DECODED SKY PROOF ARCS (${this.selectedProofIds.size} PATCHED)</h3>
              <div class="sig-chip-grid">${proofHtml}</div>
            </section>

            <section class="sig-section">
              <h3>2 · HUMAN MEMORY MOTIFS (${this.selectedMotifIds.size} PATCHED)</h3>
              <div class="sig-chip-grid">${motifHtml}</div>
            </section>

            <section class="sig-section">
              <h3>3 · CARRIER MODULATION</h3>
              <div class="sig-tone-row">
                <button class="sig-tone-btn ${this.carrierTone === 'warm_harmonic' ? 'active' : ''}" data-tone="warm_harmonic" type="button">WARM HARMONIC</button>
                <button class="sig-tone-btn ${this.carrierTone === 'mixed_ledger' ? 'active' : ''}" data-tone="mixed_ledger" type="button">MIXED LEDGER</button>
                <button class="sig-tone-btn ${this.carrierTone === 'sparse_geometric' ? 'active' : ''}" data-tone="sparse_geometric" type="button">SPARSE GEOMETRIC</button>
              </div>
            </section>
          </div>
        </div>

        <footer class="sig-footer">
          <button class="etched-action" id="btn-sig-preview" type="button">AUDITION CARRIER</button>
          <button class="etched-action amber" id="btn-sig-transmit" type="button">TRANSMIT INTO 20-YEAR FREEZE ▸</button>
        </footer>
      </div>
    `;

    this.canvas = this.el.querySelector<HTMLCanvasElement>('#sig-patchbay-canvas');
    this.bindEvents();
    this.drawPatchbayFrame(performance.now());
  }

  private bindEvents(): void {
    this.el.querySelector('#btn-sig-close')?.addEventListener('click', () => {
      this.audio.playCue('tick');
      this.close();
      this.callbacks.onClose();
    });

    this.el.querySelectorAll<HTMLButtonElement>('[data-proof-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.proofId!;
        if (this.selectedProofIds.has(id)) this.selectedProofIds.delete(id);
        else this.selectedProofIds.add(id);
        this.audio.playSolenoidClack(false);
        this.render(this.store.getState());
      });
    });

    this.el.querySelectorAll<HTMLButtonElement>('[data-motif-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.motifId!;
        if (this.selectedMotifIds.has(id)) this.selectedMotifIds.delete(id);
        else this.selectedMotifIds.add(id);
        this.audio.playCue('tick');
        this.render(this.store.getState());
      });
    });

    this.el.querySelectorAll<HTMLButtonElement>('[data-tone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.carrierTone = btn.dataset.tone as CarrierTone;
        this.audio.playCue('choice');
        this.render(this.store.getState());
      });
    });

    this.el.querySelector('#btn-sig-preview')?.addEventListener('click', () => {
      this.auditionPulseUntilMs = performance.now() + 1800;
      this.audio.playCarrierPreview(
        this.carrierTone,
        this.selectedMotifIds.size,
        this.selectedProofIds.size
      );
      this.drawPatchbayFrame(performance.now());
    });

    this.el.querySelector('#btn-sig-transmit')?.addEventListener('click', () => {
      const payload: ComposedSignalState = {
        proofArcIds: [...this.selectedProofIds],
        personaMotifIds: [...this.selectedMotifIds],
        carrierTone: this.carrierTone,
        transmitted: true,
      };
      this.store.setComposedSignal(payload);
      this.audio.playCue('boot_click');
      this.close();
      this.callbacks.onTransmit(payload);
    });
  }

  private startAnimLoop(): void {
    this.stopAnimLoop();
    const tick = (now: number) => {
      if (!this.openState) return;
      this.drawPatchbayFrame(now);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopAnimLoop(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private drawPatchbayFrame(nowMs: number): void {
    const canvas = this.canvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const t = (nowMs - this.animStartMs) * 0.001;
    const pulse = nowMs < this.auditionPulseUntilMs ? (this.auditionPulseUntilMs - nowMs) / 1800 : 0;

    const proofCount = this.selectedProofIds.size;
    const motifCount = this.selectedMotifIds.size;
    const isWarm = this.carrierTone === 'warm_harmonic';
    const isCold = this.carrierTone === 'sparse_geometric';
    const primaryColor = isWarm ? '#f4c878' : isCold ? '#7fc9f2' : '#9ed4cc';
    const motifColor = isCold ? '#8ab4cf' : '#f0b674';

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#050a12';
    ctx.fillRect(0, 0, w, h);

    // ---- Top Half: Rotating 3D-Projected 93-BLY Geodesic Enclosure Sphere ----
    const cx = w * 0.5;
    const cy = 92;
    const R = 68;
    const yaw = t * 0.42;
    const pitch = 0.34 + Math.sin(t * 0.25) * 0.08;

    const project = (x: number, y: number, z: number) => {
      const cyw = Math.cos(yaw);
      const syw = Math.sin(yaw);
      const x1 = x * cyw - z * syw;
      const z1 = x * syw + z * cyw;
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      return { px: cx + x1 * R, py: cy + y2 * R, z: z2 };
    };

    // Soft atmospheric halo behind sphere
    const halo = ctx.createRadialGradient(cx, cy, 8, cx, cy, R * 1.28);
    halo.addColorStop(
      0,
      isWarm
        ? `rgba(244, 200, 120, ${(0.14 + pulse * 0.16).toFixed(2)})`
        : isCold
          ? `rgba(127, 201, 242, ${(0.12 + pulse * 0.16).toFixed(2)})`
          : `rgba(158, 212, 204, ${(0.13 + pulse * 0.16).toFixed(2)})`
    );
    halo.addColorStop(1, 'rgba(5, 10, 18, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.28, 0, Math.PI * 2);
    ctx.fill();

    // Base latitude/longitude wireframe cage
    ctx.strokeStyle = 'rgba(156, 194, 224, 0.16)';
    ctx.lineWidth = 0.9;
    for (const lat of [-0.55, 0, 0.55]) {
      const rLat = Math.sqrt(Math.max(0.01, 1 - lat * lat));
      ctx.beginPath();
      for (let i = 0; i <= 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const p = project(Math.cos(a) * rLat, lat, Math.sin(a) * rLat);
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.stroke();
    }
    for (let m = 0; m < 6; m++) {
      const phi = (m / 6) * Math.PI;
      ctx.beginPath();
      for (let i = 0; i <= 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const p = project(Math.sin(a) * Math.cos(phi), Math.cos(a), Math.sin(a) * Math.sin(phi));
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.stroke();
    }

    // Outer optical rim ring
    ctx.strokeStyle = 'rgba(164, 198, 224, 0.34)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // Luminous meridian arcs for each patched Proof Fragment!
    const arcCount = Math.min(6, proofCount);
    for (let k = 0; k < arcCount; k++) {
      const tilt = (k / Math.max(1, arcCount)) * Math.PI + 0.38;
      const incl = 0.25 + (k % 3) * 0.48;
      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 1.65 + pulse * 0.8;
      ctx.globalAlpha = 0.78 + pulse * 0.22;
      ctx.beginPath();
      for (let i = 0; i <= 42; i++) {
        const a = (i / 42) * Math.PI * 2;
        const bx = Math.cos(a);
        const by = Math.sin(a) * Math.sin(incl);
        const bz = Math.sin(a) * Math.cos(incl);
        const rx = bx * Math.cos(tilt) - bz * Math.sin(tilt);
        const rz = bx * Math.sin(tilt) + bz * Math.cos(tilt);
        const p = project(rx, by, rz);
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.stroke();

      // Glowing node traveling along patched geodesic proof meridian
      const na = t * (0.9 + k * 0.14) + k * 1.4;
      const nbx = Math.cos(na);
      const nby = Math.sin(na) * Math.sin(incl);
      const nbz = Math.sin(na) * Math.cos(incl);
      const nrx = nbx * Math.cos(tilt) - nbz * Math.sin(tilt);
      const nrz = nbx * Math.sin(tilt) + nbz * Math.cos(tilt);
      const np = project(nrx, nby, nrz);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(np.px, np.py, np.z >= 0 ? 2.7 : 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Warm motif orbital rings around the off-center Sol–Centauri anchor (10 ly offset)
    const origin = project(-0.22, 0.08, 0.14);
    for (let m = 0; m < Math.min(4, motifCount); m++) {
      ctx.strokeStyle = motifColor;
      ctx.globalAlpha = 0.56 + pulse * 0.35;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.ellipse(
        origin.px,
        origin.py,
        12 + m * 7 + pulse * 4,
        6 + m * 3.5 + pulse * 2,
        t * 0.35 + m * 0.7,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#fff3d4';
    ctx.beginPath();
    ctx.arc(origin.px, origin.py, 3.0, 0, Math.PI * 2);
    ctx.fill();

    // ---- Divider + Bottom Dual-Trace Harmonic Carrier Oscilloscope ----
    const scopeTop = 176;
    const scopeH = h - scopeTop - 10;
    const scopeMid = scopeTop + scopeH * 0.56;

    ctx.strokeStyle = 'rgba(164, 198, 224, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(14, scopeTop - 4);
    ctx.lineTo(w - 14, scopeTop - 4);
    ctx.stroke();

    ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(176, 206, 228, 0.68)';
    ctx.textAlign = 'left';
    ctx.fillText(
      pulse > 0.02 ? 'CARRIER OSCILLOSCOPE · AUDITIONING' : 'CARRIER OSCILLOSCOPE · LIVE',
      16,
      scopeTop + 10
    );

    // Center axis hairline
    ctx.strokeStyle = 'rgba(164, 198, 224, 0.16)';
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(14, scopeMid);
    ctx.lineTo(w - 14, scopeMid);
    ctx.stroke();
    ctx.setLineDash([]);

    const ampBoost = 1 + pulse * 0.45;
    const baseFreq = isWarm ? 2.2 : isCold ? 4.4 : 3.1;
    const overtoneAmp = motifCount > 0 ? Math.min(0.65, 0.18 + motifCount * 0.16) : 0.04;

    // Trace B: Harmonic motif overtone envelope (warm dashed)
    if (motifCount > 0) {
      ctx.strokeStyle = motifColor;
      ctx.globalAlpha = 0.62;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      for (let x = 14; x <= w - 14; x += 2) {
        const u = (x - 14) / (w - 28);
        const env = Math.sin(u * Math.PI);
        const y =
          scopeMid +
          Math.sin(u * Math.PI * 2 * (baseFreq * 1.5) - t * 3.1) *
            (15 * overtoneAmp * ampBoost * env);
        if (x === 14) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    // Trace A: Primary outbound carrier wave
    ctx.strokeStyle = primaryColor;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    for (let x = 14; x <= w - 14; x += 2) {
      const u = (x - 14) / (w - 28);
      const env = Math.pow(Math.sin(u * Math.PI), 0.7);
      const raw = Math.sin(u * Math.PI * 2 * baseFreq - t * 3.8);
      const harmonic =
        motifCount > 0
          ? Math.sin(u * Math.PI * 2 * (baseFreq * 2.5) - t * 2.1) * overtoneAmp * 0.55
          : 0;
      const proofNotch =
        proofCount > 0
          ? Math.cos(u * Math.PI * (4 + proofCount * 2) - t * 5.0) * 0.14
          : 0;
      const shaped = isCold ? Math.round((raw + proofNotch) * 3) / 3 : raw + harmonic + proofNotch;
      const y = scopeMid + shaped * (20 * ampBoost * env);
      if (x === 14) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}
