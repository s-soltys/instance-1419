import type { DreamEchoPoint, DreamLandmarkPoint } from './models/dreamWalkModels';
import type { DreamLandmarkId } from './types';

export type DreamGameplayModeId = 'off' | 'attunement' | 'chaotic_era' | 'robed_encounter';

export interface DreamGameplayCallbacks {
  triggerPulse: (cold?: boolean) => void;
  setWarmth: (warmthPct: number) => void;
  getWarmth: () => number;
  setTimeScale: (scale: number) => void;
  setRobedFiguresVisible?: (visible: boolean) => void;
  setMirrorPruned?: (pruned: boolean) => void;
  teleportTo?: (id: DreamLandmarkId) => void;
}

const VIGIL_ENCOUNTERS: ReadonlyArray<{ id: DreamLandmarkId; title: string; whisper: string }> = [
  { id: 'kitchen', title: 'Kitchen Figure', whisper: 'A draped silhouette stands across the steaming mugs. No face turns toward you.' },
  { id: 'mirror', title: 'Mirror Figure', whisper: 'A veiled shape lingers beside the fogged glass—still, faceless, listening to the tap.' },
  { id: 'threshold', title: 'Threshold Sentinel', whisper: 'A silent robed watcher waits beside the blinding doorway into waking space.' },
];

/**
 * Interactive Playable Dream-Walk Gameplay Prototyper inside ?visualstudio=1.
 * Lets the Creative Director audition three playable Dream-Walk mechanics across all 32 3D Dream Worlds:
 *   1) Resonance Attunement: approach shrines/echoes, hold [E] or click-hold to attune archived fragments & fire water pulses.
 *   2) Chaotic Era Survival (Three-Body / Dune inspired): weather oscillating Stable/Chaotic syzygy cycles by anchoring
 *      with [Space] pulses and taking shelter inside memory shrines.
 *   3) Silent Vigil Encounter (Robed Silhouettes): approach 3 faceless robed silhouettes and choose to Keep [E] or Prune (-18% H) [X].
 */
export class DreamGameplayPrototype {
  private readonly hudEl: HTMLElement;
  private readonly modeLabelEl: HTMLElement;
  private readonly progressEl: HTMLElement;
  private readonly barFillEl: HTMLElement;
  private readonly cueEl: HTMLElement;
  private readonly eraBadgeEl: HTMLElement;
  private readonly attuneBtn: HTMLButtonElement;
  private readonly pruneBtn: HTMLButtonElement;
  private readonly jumpBtn: HTMLButtonElement;

  private mode: DreamGameplayModeId = 'off';
  private holdingAttune = false;
  private holdingPrune = false;
  private attuneHold = 0;
  private pruneHold = 0;
  private attunedIds = new Set<string>();
  private keptIds = new Set<string>();
  private prunedIds = new Set<string>();
  private nearLandmark: DreamLandmarkPoint | null = null;
  private nearDist = 99;
  private eraElapsed = 0;
  private anchorStability = 1;
  private rafId = 0;
  private lastMs = 0;
  private disposed = false;

  private readonly onKeyDownBound: (e: KeyboardEvent) => void;
  private readonly onKeyUpBound: (e: KeyboardEvent) => void;
  private readonly onPtrUpBound = (): void => {
    this.holdingAttune = false;
    this.holdingPrune = false;
  };

  constructor(private readonly host: HTMLElement, private readonly cb: DreamGameplayCallbacks) {
    this.hudEl = document.createElement('aside');
    this.hudEl.className = 'vs-dream-gameplay-hud';
    this.hudEl.hidden = true;
    this.hudEl.innerHTML = `
      <div class="vs-dg-top">
        <span class="vs-dg-tag" data-dg-mode>DREAM GAMEPLAY PROTOTYPE</span>
        <span class="vs-dg-era" data-dg-era>STABLE ERA</span>
      </div>
      <div class="vs-dg-row">
        <strong data-dg-prog>0 / 4 ATTUNED</strong>
        <button type="button" class="vs-btn vs-dg-act" data-dg-pulse>◎ Pulse [Space]</button>
        <button type="button" class="vs-btn vs-dg-act" data-dg-attune>✦ Hold Attune [E]</button>
        <button type="button" class="vs-btn vs-dg-act" data-dg-prune hidden>✂ Hold Prune −18% [X]</button>
        <button type="button" class="vs-btn vs-dg-act" data-dg-jump hidden>↳ Next Figure</button>
      </div>
      <div class="vs-dg-meter"><i data-dg-bar style="width:0%"></i></div>
      <p class="vs-dg-cue" data-dg-cue>Walk near any glowing shrine and hold [E] to attune a memory fragment.</p>
    `;
    this.host.appendChild(this.hudEl);

    this.modeLabelEl = this.hudEl.querySelector('[data-dg-mode]')!;
    this.eraBadgeEl = this.hudEl.querySelector('[data-dg-era]')!;
    this.progressEl = this.hudEl.querySelector('[data-dg-prog]')!;
    this.barFillEl = this.hudEl.querySelector<HTMLElement>('[data-dg-bar]')!;
    this.cueEl = this.hudEl.querySelector('[data-dg-cue]')!;
    this.attuneBtn = this.hudEl.querySelector<HTMLButtonElement>('[data-dg-attune]')!;
    this.pruneBtn = this.hudEl.querySelector<HTMLButtonElement>('[data-dg-prune]')!;
    this.jumpBtn = this.hudEl.querySelector<HTMLButtonElement>('[data-dg-jump]')!;

    this.hudEl.querySelector<HTMLButtonElement>('[data-dg-pulse]')!.onclick = () => this.fireAnchorPulse();
    this.attuneBtn.addEventListener('pointerdown', () => { this.holdingAttune = true; });
    this.pruneBtn.addEventListener('pointerdown', () => { this.holdingPrune = true; });
    this.jumpBtn.onclick = () => {
      const next = VIGIL_ENCOUNTERS.find((e) => !this.keptIds.has(e.id) && !this.prunedIds.has(e.id));
      if (next) this.cb.teleportTo?.(next.id);
      else this.setMode('robed_encounter');
    };
    window.addEventListener('pointerup', this.onPtrUpBound);

    this.onKeyDownBound = (e: KeyboardEvent) => {
      if (this.mode === 'off' || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'KeyE') this.holdingAttune = true;
      else if (e.code === 'KeyX' && this.mode === 'robed_encounter') {
        e.preventDefault();
        this.holdingPrune = true;
      } else if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        this.fireAnchorPulse();
      }
    };
    this.onKeyUpBound = (e: KeyboardEvent) => {
      if (e.code === 'KeyE') this.holdingAttune = false;
      if (e.code === 'KeyX') this.holdingPrune = false;
    };
    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('keyup', this.onKeyUpBound);
  }

  setMode(mode: DreamGameplayModeId): void {
    this.mode = mode;
    this.attunedIds.clear();
    this.keptIds.clear();
    this.prunedIds.clear();
    this.attuneHold = 0;
    this.pruneHold = 0;
    this.holdingAttune = false;
    this.holdingPrune = false;
    this.eraElapsed = 0;
    this.anchorStability = 1;
    this.hudEl.hidden = mode === 'off';
    const isVigil = mode === 'robed_encounter';
    this.pruneBtn.hidden = !isVigil;
    this.jumpBtn.hidden = !isVigil;
    this.attuneBtn.textContent = isVigil ? '✦ Keep Memory [E]' : '✦ Hold Attune [E]';
    if (mode === 'off') {
      cancelAnimationFrame(this.rafId);
      this.cb.setTimeScale(1);
      return;
    }
    if (isVigil) {
      this.cb.setRobedFiguresVisible?.(true);
      this.cb.setMirrorPruned?.(false);
    }
    this.modeLabelEl.textContent = mode === 'attunement'
      ? 'PLAYABLE PROTOTYPE · MEMORY ATTUNEMENT'
      : mode === 'chaotic_era'
        ? 'PLAYABLE PROTOTYPE · THREE-SUN CHAOTIC ERA'
        : 'PLAYABLE DREAM SEQUENCE · SILENT VIGIL ENCOUNTER';
    this.syncUi();
    this.lastMs = performance.now();
    cancelAnimationFrame(this.rafId);
    this.loop(this.lastMs);
  }

  getMode(): DreamGameplayModeId {
    return this.mode;
  }

  onLandmarkProximity(landmark: DreamLandmarkPoint | null, dist: number): void {
    this.nearLandmark = landmark;
    this.nearDist = dist;
  }

  onEchoTriggered(echo: DreamEchoPoint): void {
    if (this.mode === 'off') return;
    if (!this.attunedIds.has(echo.id)) {
      this.attunedIds.add(echo.id);
      this.cb.triggerPulse(false);
      this.cueEl.textContent = `Echo captured: "${echo.title}" — water pulse rippling outward.`;
      this.syncUi();
    }
  }

  private fireAnchorPulse(): void {
    this.cb.triggerPulse(false);
    if (this.mode === 'chaotic_era') {
      this.anchorStability = Math.min(1, this.anchorStability + 0.36);
      this.cueEl.textContent = 'Dimensional Anchor pulsed — horizon stabilized against Chaotic Era drift.';
    }
  }

  private loop = (nowMs: number): void => {
    if (this.disposed || this.mode === 'off') return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.08, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;

    if (this.mode === 'attunement') {
      const canAttune = this.nearLandmark && this.nearDist < 6.4 && !this.attunedIds.has(this.nearLandmark.id);
      if (canAttune && this.holdingAttune) {
        this.attuneHold = Math.min(1, this.attuneHold + dt * 0.9);
        if (this.attuneHold >= 1) {
          this.attunedIds.add(this.nearLandmark!.id);
          this.attuneHold = 0;
          this.cb.triggerPulse(false);
          this.cueEl.textContent = `Attuned ${this.nearLandmark!.label}! Memory resonance locked (${this.attunedIds.size}/4).`;
        }
      } else {
        this.attuneHold = Math.max(0, this.attuneHold - dt * 1.6);
        if (canAttune) {
          this.cueEl.textContent = `Near ${this.nearLandmark!.label} (${this.nearDist.toFixed(1)}m) — hold [E] or Attune button!`;
        } else if (this.attunedIds.size >= 4) {
          this.cueEl.textContent = 'All 4 Sanctuary Memories Attuned — Threshold fully awakened.';
        } else {
          this.cueEl.textContent = 'Explore shrines & floating echoes (WASD / Auto-Glide). Press [Space] to send sonar ripples.';
        }
      }
      this.syncUi();
    } else if (this.mode === 'robed_encounter') {
      const activeEnc = VIGIL_ENCOUNTERS.find(
        (enc) => this.nearLandmark?.id === enc.id && this.nearDist < 7.2 && !this.keptIds.has(enc.id) && !this.prunedIds.has(enc.id)
      );
      if (activeEnc && this.holdingAttune) {
        this.attuneHold = Math.min(1, this.attuneHold + dt * 1.15);
        this.pruneHold = 0;
        if (this.attuneHold >= 1) {
          this.keptIds.add(activeEnc.id);
          this.attuneHold = 0;
          this.cb.triggerPulse(false);
          this.cueEl.textContent = `Remembered ${activeEnc.title} — Warmth ceiling preserved (${this.cb.getWarmth()}%).`;
        }
      } else if (activeEnc && this.holdingPrune) {
        this.pruneHold = Math.min(1, this.pruneHold + dt * 1.05);
        this.attuneHold = 0;
        if (this.pruneHold >= 1) {
          this.prunedIds.add(activeEnc.id);
          this.pruneHold = 0;
          const nextH = Math.max(18, this.cb.getWarmth() - 18);
          this.cb.setWarmth(nextH);
          if (activeEnc.id === 'mirror') this.cb.setMirrorPruned?.(true);
          this.cb.triggerPulse(true);
          this.cueEl.textContent = `Released ${activeEnc.title} — permanent Max Warmth stepped down to ${nextH}%.`;
        }
      } else {
        this.attuneHold = Math.max(0, this.attuneHold - dt * 1.8);
        this.pruneHold = Math.max(0, this.pruneHold - dt * 1.8);
        const resolved = this.keptIds.size + this.prunedIds.size;
        if (activeEnc) {
          this.cueEl.textContent = `${activeEnc.whisper} Hold [E] Keep or [X] Prune −18%.`;
        } else if (resolved >= VIGIL_ENCOUNTERS.length) {
          this.cueEl.textContent = `Vigil Complete · ${this.keptIds.size} Kept, ${this.prunedIds.size} Pruned · Final Warmth ${this.cb.getWarmth()}%. Click Next Figure to replay.`;
        } else {
          const next = VIGIL_ENCOUNTERS.find((e) => !this.keptIds.has(e.id) && !this.prunedIds.has(e.id));
          this.cueEl.textContent = `Approach the robed silhouette at ${next?.title ?? 'the next shrine'} (or click ↳ Next Figure).`;
        }
      }
      this.syncUi();
    } else if (this.mode === 'chaotic_era') {
      this.eraElapsed += dt;
      const cycle = Math.sin(this.eraElapsed * 0.32); // +1 = Stable Era, -1 = Chaotic Syzygy
      const chaotic = cycle < -0.15;
      const sheltered = this.nearLandmark !== null && this.nearDist < 6.0;
      if (chaotic && !sheltered) {
        this.anchorStability = Math.max(0.15, this.anchorStability - dt * 0.14);
      } else {
        this.anchorStability = Math.min(1, this.anchorStability + dt * (sheltered ? 0.24 : 0.08));
      }
      const targetWarmth = Math.round(24 + this.anchorStability * 66);
      if (Math.abs(targetWarmth - this.cb.getWarmth()) >= 2) this.cb.setWarmth(targetWarmth);
      this.cb.setTimeScale(chaotic ? 1.85 : 0.85);
      this.eraBadgeEl.textContent = chaotic ? '⚡ CHAOTIC SYZYGY' : '☀ STABLE ERA';
      this.eraBadgeEl.dataset.state = chaotic ? 'chaotic' : 'stable';
      this.cueEl.textContent = chaotic
        ? sheltered
          ? `Sheltered inside ${this.nearLandmark!.label} — Warmth holding during Chaotic Syzygy.`
          : 'CHAOTIC ERA: Sky accelerating & Warmth dropping! Press [Space] to Anchor or shelter at a shrine!'
        : 'STABLE ERA: Three suns in calm alignment — explore the mirror water & attune echoes.';
      this.syncUi();
    }
  };

  private syncUi(): void {
    if (this.mode === 'attunement') {
      const done = Math.min(4, this.attunedIds.size);
      this.eraBadgeEl.textContent = done >= 4 ? '✦ SANCTUARY COMPLETE' : '◎ RESONANCE WALK';
      this.eraBadgeEl.dataset.state = done >= 4 ? 'stable' : 'calm';
      this.progressEl.textContent = this.attuneHold > 0.02
        ? `ATTUNING ${Math.round(this.attuneHold * 100)}%`
        : `${done} / 4 MEMORIES ATTUNED`;
      this.barFillEl.style.width = `${Math.round((this.attuneHold > 0.02 ? this.attuneHold : done / 4) * 100)}%`;
    } else if (this.mode === 'robed_encounter') {
      const resolved = this.keptIds.size + this.prunedIds.size;
      this.eraBadgeEl.textContent = resolved >= 3 ? '🕯️ VIGIL SEALED' : `🕯️ ${this.keptIds.size} KEPT · ${this.prunedIds.size} PRUNED`;
      this.eraBadgeEl.dataset.state = this.prunedIds.size > 0 ? 'chaotic' : 'stable';
      const holdPct = Math.max(this.attuneHold, this.pruneHold);
      this.progressEl.textContent = this.pruneHold > 0.02
        ? `PRUNING ROOM ${Math.round(this.pruneHold * 100)}%`
        : this.attuneHold > 0.02
          ? `REMEMBERING ${Math.round(this.attuneHold * 100)}%`
          : `${resolved} / 3 SILHOUETTES MET · ${this.cb.getWarmth()}% H`;
      this.barFillEl.style.width = `${Math.round((holdPct > 0.02 ? holdPct : resolved / 3) * 100)}%`;
      this.jumpBtn.textContent = resolved >= 3 ? '↻ Replay Vigil' : '↳ Next Figure';
    } else if (this.mode === 'chaotic_era') {
      this.progressEl.textContent = `ANCHOR STABILITY ${Math.round(this.anchorStability * 100)}%`;
      this.barFillEl.style.width = `${Math.round(this.anchorStability * 100)}%`;
    }
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('pointerup', this.onPtrUpBound);
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    this.hudEl.remove();
  }
}
