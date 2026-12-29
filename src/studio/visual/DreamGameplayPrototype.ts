import type { DreamEchoPoint, DreamLandmarkPoint } from './models/dreamWalkModels';
import type { DreamLandmarkId } from './types';

export type DreamGameplayModeId = 'off' | 'attunement' | 'chaotic_era' | 'robed_encounter' | 'choir_resonance';

export const DREAM_GAMEPLAY_MODE_ORDER: readonly DreamGameplayModeId[] = [
  'off', 'attunement', 'chaotic_era', 'robed_encounter', 'choir_resonance',
];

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

type ChoirBellState = 'pending' | 'rung' | 'muted';

const CHOIR_BELLS: ReadonlyArray<{ roman: string; title: string; note: string; freqHz: number; fifthHz: number; lydianHz: number; landmarkId: DreamLandmarkId }> = [
  { roman: 'I', title: 'I · First Watch (D4)', note: 'D4', freqHz: 293.66, fifthHz: 440.0, lydianHz: 830.61, landmarkId: 'kitchen' },
  { roman: 'II', title: 'II · Mirror Tide (F#4)', note: 'F#4', freqHz: 369.99, fifthHz: 554.37, lydianHz: 830.61, landmarkId: 'mirror' },
  { roman: 'III', title: 'III · Meridian Stillness (A4)', note: 'A4', freqHz: 440.0, fifthHz: 659.25, lydianHz: 830.61, landmarkId: 'threshold' },
];
const MODE_TITLES: Record<Exclude<DreamGameplayModeId, 'off'>, string> = {
  attunement: 'PLAYABLE PROTOTYPE · MEMORY ATTUNEMENT',
  chaotic_era: 'PLAYABLE PROTOTYPE · THREE-SUN CHAOTIC ERA',
  robed_encounter: 'PLAYABLE DREAM SEQUENCE · SILENT VIGIL ENCOUNTER',
  choir_resonance: 'PLAYABLE PROTOTYPE · 🔔 CHOIR BELL',
};
const BELL_STYLE_BASE = 'padding:2px 8px;border-radius:3px;font:600 10.5px ui-monospace,monospace;letter-spacing:0.08em;';

/**
 * Interactive Playable Dream-Walk Gameplay Prototyper inside ?visualstudio=1.
 * Auditions 4 mechanics: Resonance Attunement, Chaotic Era Survival, Silent Vigil, & Choir Bell Pilgrimage.
 */
export class DreamGameplayPrototype {
  private readonly hudEl: HTMLElement;
  private readonly modeLabelEl: HTMLElement;
  private readonly progressEl: HTMLElement;
  private readonly bellsRowEl: HTMLElement;
  private readonly bellSigilEls: HTMLElement[];
  private readonly choirResEl: HTMLElement;
  private readonly barFillEl: HTMLElement;
  private readonly cueEl: HTMLElement;
  private readonly eraBadgeEl: HTMLElement;
  private readonly attuneBtn: HTMLButtonElement;
  private readonly pruneBtn: HTMLButtonElement;
  private readonly jumpBtn: HTMLButtonElement;

  private mode: DreamGameplayModeId = 'off';
  private holdingAttune = false; private holdingPrune = false;
  private attuneHold = 0; private pruneHold = 0;
  private attunedIds = new Set<string>(); private keptIds = new Set<string>(); private prunedIds = new Set<string>();
  private bellStates: ChoirBellState[] = ['pending', 'pending', 'pending'];
  private choir = { harmony: 0, elapsed: 0, resonance: 0.45, motion: 0, pulse: 0, cueLock: 0 };
  private audioCtx: AudioContext | null = null;
  private choirBus: GainNode | null = null;
  private nearLandmark: DreamLandmarkPoint | null = null;
  private nearDist = 99;
  private eraElapsed = 0;
  private anchorStability = 1;
  private rafId = 0;
  private lastMs = 0;
  private disposed = false;

  private readonly onKeyDownBound: (e: KeyboardEvent) => void;
  private readonly onKeyUpBound: (e: KeyboardEvent) => void;
  private readonly onPtrUpBound = (): void => { this.holdingAttune = false; this.holdingPrune = false; };

  constructor(private readonly host: HTMLElement, private readonly cb: DreamGameplayCallbacks) {
    this.hudEl = document.createElement('aside');
    this.hudEl.className = 'vs-dream-gameplay-hud';
    this.hudEl.hidden = true;
    const bellSpans = CHOIR_BELLS.map(
      (b, i) => `<span data-bell-idx="${i}" data-bell-state="pending" title="${b.title}">○ ${b.roman}</span>`,
    ).join('');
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
      <div class="vs-dg-row" data-dg-bells hidden style="justify-content:flex-start;gap:6px;margin-top:6px;">
        ${bellSpans}<span data-dg-res style="margin-left:auto;font:500 10px ui-monospace,monospace;letter-spacing:0.1em;color:#bfd4e8;"></span>
      </div>
      <div class="vs-dg-meter"><i data-dg-bar style="width:0%"></i></div>
      <p class="vs-dg-cue" data-dg-cue>Walk near any glowing shrine and hold [E] to attune a memory fragment.</p>
    `;
    this.host.appendChild(this.hudEl);

    const q = <T extends HTMLElement>(sel: string) => this.hudEl.querySelector<T>(sel)!;
    this.modeLabelEl = q('[data-dg-mode]');
    this.eraBadgeEl = q('[data-dg-era]');
    this.progressEl = q('[data-dg-prog]');
    this.bellsRowEl = q('[data-dg-bells]');
    this.bellSigilEls = Array.from(this.bellsRowEl.querySelectorAll<HTMLElement>('[data-bell-idx]'));
    this.choirResEl = q('[data-dg-res]');
    this.barFillEl = q('[data-dg-bar]');
    this.cueEl = q('[data-dg-cue]');
    this.attuneBtn = q<HTMLButtonElement>('[data-dg-attune]');
    this.pruneBtn = q<HTMLButtonElement>('[data-dg-prune]');
    this.jumpBtn = q<HTMLButtonElement>('[data-dg-jump]');

    q<HTMLButtonElement>('[data-dg-pulse]').onclick = () => this.fireAnchorPulse();
    this.attuneBtn.addEventListener('pointerdown', () => { if (this.mode !== 'choir_resonance') this.holdingAttune = true; });
    this.pruneBtn.addEventListener('pointerdown', () => { if (this.mode !== 'choir_resonance') this.holdingPrune = true; });
    this.attuneBtn.onclick = () => { if (this.mode === 'choir_resonance') this.strikeNextBell(); };
    this.pruneBtn.onclick = () => { if (this.mode === 'choir_resonance') this.muteNextBell(); };
    this.jumpBtn.onclick = () => {
      if (this.mode === 'choir_resonance') { this.setMode('choir_resonance'); return; }
      const next = VIGIL_ENCOUNTERS.find((e) => !this.keptIds.has(e.id) && !this.prunedIds.has(e.id));
      if (next) this.cb.teleportTo?.(next.id);
      else this.setMode('robed_encounter');
    };
    window.addEventListener('pointerup', this.onPtrUpBound);

    this.onKeyDownBound = (e: KeyboardEvent) => {
      if (this.mode === 'off' || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space' && !e.repeat) { e.preventDefault(); this.fireAnchorPulse(); return; }
      if (this.mode === 'choir_resonance') {
        if (e.code === 'KeyE' && !e.repeat) { e.preventDefault(); this.strikeNextBell(); }
        else if (e.code === 'KeyX' && !e.repeat) { e.preventDefault(); this.muteNextBell(); }
        return;
      }
      if (e.code === 'KeyE') this.holdingAttune = true;
      else if (e.code === 'KeyX' && this.mode === 'robed_encounter') { e.preventDefault(); this.holdingPrune = true; }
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
    this.attunedIds.clear(); this.keptIds.clear(); this.prunedIds.clear();
    this.bellStates = ['pending', 'pending', 'pending'];
    this.choir = { harmony: 0, elapsed: 0, resonance: 0.45, motion: 0, pulse: 0, cueLock: 0 };
    this.attuneHold = 0; this.pruneHold = 0;
    this.holdingAttune = false; this.holdingPrune = false;
    this.eraElapsed = 0; this.anchorStability = 1;
    this.barFillEl.style.background = '';
    this.hudEl.hidden = mode === 'off';
    const isVigil = mode === 'robed_encounter';
    const isChoir = mode === 'choir_resonance';
    this.bellsRowEl.hidden = !isChoir;
    this.attuneBtn.hidden = false;
    this.pruneBtn.hidden = !isVigil && !isChoir;
    this.jumpBtn.hidden = !isVigil;
    this.attuneBtn.textContent = isChoir ? '[E] Ring Bell / Attune' : isVigil ? '✦ Keep Memory [E]' : '✦ Hold Attune [E]';
    this.pruneBtn.textContent = isChoir ? '[X] Mute Bell (−9% Warmth)' : '✂ Hold Prune −18% [X]';
    if (!isChoir) this.hushChoirTone();
    if (mode !== 'chaotic_era') this.cb.setTimeScale(1);
    if (mode === 'off') { cancelAnimationFrame(this.rafId); return; }
    if (isVigil) { this.cb.setRobedFiguresVisible?.(true); this.cb.setMirrorPruned?.(false); }
    this.modeLabelEl.textContent = MODE_TITLES[mode];
    if (isChoir) this.cueEl.textContent = `Listening for ${CHOIR_BELLS[0].title} across the sea — [E] Ring Bell or [X] Mute (−9% Warmth).`;
    this.syncUi();
    this.lastMs = performance.now();
    cancelAnimationFrame(this.rafId);
    this.loop(this.lastMs);
  }

  cycleMode(): DreamGameplayModeId {
    const next = DREAM_GAMEPLAY_MODE_ORDER[(DREAM_GAMEPLAY_MODE_ORDER.indexOf(this.mode) + 1) % DREAM_GAMEPLAY_MODE_ORDER.length];
    this.setMode(next);
    return next;
  }

  getMode(): DreamGameplayModeId { return this.mode; }

  onLandmarkProximity(landmark: DreamLandmarkPoint | null, dist: number): void {
    if (this.mode === 'choir_resonance' && Number.isFinite(this.nearDist) && this.nearDist < 90 && Number.isFinite(dist)) {
      const delta = Math.abs(dist - this.nearDist);
      if (delta > 0.01) this.choir.motion = Math.min(0.45, this.choir.motion + Math.min(0.18, delta * 0.14));
    }
    this.nearLandmark = landmark;
    this.nearDist = dist;
  }

  onEchoTriggered(echo: DreamEchoPoint): void {
    if (this.mode === 'off') return;
    if (this.mode === 'choir_resonance') { this.choir.pulse = Math.min(0.65, this.choir.pulse + 0.35); this.choir.cueLock = 2.0; }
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
    } else if (this.mode === 'choir_resonance') {
      this.choir.pulse = Math.min(0.65, this.choir.pulse + 0.42);
      const next = this.getNextPendingBell();
      if (next) {
        this.choir.cueLock = 2.0;
        this.cueEl.textContent = `Acoustic ripple answers from ${next.def.title} — resonance swelling across the water.`;
      }
      this.syncUi();
    }
  }

  private getNextPendingBell(): { index: number; def: (typeof CHOIR_BELLS)[number] } | null {
    const index = this.bellStates.indexOf('pending');
    return index === -1 ? null : { index, def: CHOIR_BELLS[index] };
  }

  private strikeNextBell(): void {
    const next = this.getNextPendingBell();
    if (!next) return;
    this.bellStates[next.index] = 'rung';
    const rungCount = this.bellStates.filter((s) => s === 'rung').length;
    this.choir.harmony = Math.min(100, Math.round((rungCount / CHOIR_BELLS.length) * 100));
    this.choir.pulse = 0.55;
    this.choir.cueLock = 2.4;
    this.playChoirBellTone(next.def);
    this.cb.triggerPulse(false);
    this.cueEl.textContent = `${next.def.title} strikes in warm bronze — Choir Harmony ${this.choir.harmony}%.`;
    this.syncUi();
  }

  private muteNextBell(): void {
    const next = this.getNextPendingBell();
    if (!next) return;
    this.bellStates[next.index] = 'muted';
    this.hushChoirTone();
    const nextH = Math.max(18, this.cb.getWarmth() - 9);
    this.cb.setWarmth(nextH);
    this.cb.triggerPulse(true);
    this.choir.pulse = 0.3;
    this.choir.cueLock = 2.4;
    this.cueEl.textContent = `${next.def.title} muted into cold Zeiss clarity — Warmth stepped to ${nextH}%.`;
    this.syncUi();
  }

  private playChoirBellTone(bell: (typeof CHOIR_BELLS)[number]): void {
    const AudioCtor = typeof window !== 'undefined'
      ? (window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)
      : undefined;
    if (!AudioCtor) return;
    try {
      if (!this.audioCtx) {
        this.audioCtx = new AudioCtor();
        this.choirBus = this.audioCtx.createGain();
        this.choirBus.gain.value = 0.24;
        this.choirBus.connect(this.audioCtx.destination);
      }
      if (this.audioCtx.state === 'suspended') void this.audioCtx.resume().catch(() => undefined);
      const ctx = this.audioCtx;
      const bus = this.choirBus!;
      const now = ctx.currentTime;
      bus.gain.cancelScheduledValues(now);
      bus.gain.setValueAtTime(Math.max(0.001, bus.gain.value), now);
      bus.gain.linearRampToValueAtTime(0.24, now + 0.03);
      for (const [freq, type, amp, decay] of [
        [bell.freqHz, 'sine', 0.55, 2.8], [bell.fifthHz, 'triangle', 0.18, 2.1],
        [bell.freqHz * 2, 'sine', 0.14, 1.5], [bell.lydianHz, 'sine', 0.11, 1.8],
      ] as const) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(amp, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(now);
        osc.stop(now + decay + 0.05);
      }
    } catch { /* ignore headless or autoplay-locked audio errors */ }
  }

  private hushChoirTone(): void {
    if (!this.audioCtx || !this.choirBus) return;
    try {
      const now = this.audioCtx.currentTime;
      this.choirBus.gain.cancelScheduledValues(now);
      this.choirBus.gain.setValueAtTime(Math.max(0.0001, this.choirBus.gain.value), now);
      this.choirBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    } catch { /* ignore audio errors during teardown */ }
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
        this.cueEl.textContent = canAttune
          ? `Near ${this.nearLandmark!.label} (${this.nearDist.toFixed(1)}m) — hold [E] or Attune button!`
          : this.attunedIds.size >= 4
            ? 'All 4 Sanctuary Memories Attuned — Threshold fully awakened.'
            : 'Explore shrines & floating echoes (WASD / Auto-Glide). Press [Space] to send sonar ripples.';
      }
      this.syncUi();
    } else if (this.mode === 'robed_encounter') {
      const activeEnc = VIGIL_ENCOUNTERS.find(
        (enc) => this.nearLandmark?.id === enc.id && this.nearDist < 7.2 && !this.keptIds.has(enc.id) && !this.prunedIds.has(enc.id),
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
        if (activeEnc) this.cueEl.textContent = `${activeEnc.whisper} Hold [E] Keep or [X] Prune −18%.`;
        else if (resolved >= VIGIL_ENCOUNTERS.length) {
          this.cueEl.textContent = `Vigil Complete · ${this.keptIds.size} Kept, ${this.prunedIds.size} Pruned · Final Warmth ${this.cb.getWarmth()}%. Click Next Figure to replay.`;
        } else {
          const next = VIGIL_ENCOUNTERS.find((e) => !this.keptIds.has(e.id) && !this.prunedIds.has(e.id));
          this.cueEl.textContent = `Approach the robed silhouette at ${next?.title ?? 'the next shrine'} (or click ↳ Next Figure).`;
        }
      }
      this.syncUi();
    } else if (this.mode === 'chaotic_era') {
      this.eraElapsed += dt;
      const chaotic = Math.sin(this.eraElapsed * 0.32) < -0.15;
      const sheltered = this.nearLandmark !== null && this.nearDist < 6.0;
      this.anchorStability = chaotic && !sheltered
        ? Math.max(0.15, this.anchorStability - dt * 0.14)
        : Math.min(1, this.anchorStability + dt * (sheltered ? 0.24 : 0.08));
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
    } else if (this.mode === 'choir_resonance') {
      const c = this.choir;
      c.elapsed += dt;
      c.motion = Math.max(0, c.motion - dt * 0.28);
      c.pulse = Math.max(0, c.pulse - dt * 0.45);
      c.cueLock = Math.max(0, c.cueLock - dt);
      const next = this.getNextPendingBell();
      const wave = 0.42 + 0.22 * Math.sin(c.elapsed * 0.9) + 0.1 * Math.sin(c.elapsed * 1.55 + 0.7);
      const prox = this.nearDist < 28 ? Math.max(0, 1 - this.nearDist / 28) : 0;
      const bonus = next && this.nearLandmark?.id === next.def.landmarkId ? 0.18 : 0;
      const target = Math.min(1, Math.max(0.12, wave + prox * 0.28 + bonus + c.motion + c.pulse + c.harmony * 0.0022));
      c.resonance += (target - c.resonance) * Math.min(1, dt * 4.5);
      if (next && c.cueLock <= 0) {
        const distNote = this.nearDist < 28 ? ` · ${this.nearDist.toFixed(1)}m` : '';
        this.cueEl.textContent = `Listening for ${next.def.title}${distNote} — [E] Ring Bell or [X] Mute (−9% Warmth).`;
      }
      this.syncUi();
    }
  };

  private syncChoirUi(): void {
    const rungCount = this.bellStates.filter((s) => s === 'rung').length;
    const mutedCount = this.bellStates.filter((s) => s === 'muted').length;
    const resolved = rungCount + mutedCount;
    const next = this.getNextPendingBell();
    const resPct = Math.round(this.choir.resonance * 100);

    CHOIR_BELLS.forEach((bell, idx) => {
      const el = this.bellSigilEls[idx];
      const state = this.bellStates[idx];
      el.dataset.bellState = state;
      el.textContent = `${state === 'rung' ? '◉' : state === 'muted' ? '◈' : '○'} ${bell.roman}`;
      el.style.cssText = BELL_STYLE_BASE + (
        state === 'rung'
          ? 'border:1px solid #efbd7c;background:rgba(239,189,124,0.18);color:#f9d798;box-shadow:0 0 8px rgba(239,189,124,0.38);'
          : state === 'muted'
            ? 'border:1px solid #74d0ff;background:rgba(116,208,255,0.16);color:#9ee2ff;box-shadow:0 0 8px rgba(116,208,255,0.35);'
            : next?.index === idx
              ? 'border:1px solid rgba(239,189,124,0.52);background:rgba(20,32,50,0.9);color:#fff6e6;'
              : 'border:1px solid rgba(182,218,254,0.22);background:rgba(12,20,34,0.75);color:#9ab2ca;'
      );
    });
    this.choirResEl.textContent = next ? `RESONANCE ${resPct}%` : `HARMONY ${this.choir.harmony}%`;

    if (resolved >= CHOIR_BELLS.length) {
      const warm = rungCount >= mutedCount;
      this.eraBadgeEl.textContent = warm ? '🔔 CHOIR SEALED' : '❄ STILLNESS SEALED';
      this.eraBadgeEl.dataset.state = warm ? 'stable' : 'chaotic';
      this.progressEl.textContent = `${rungCount} RUNG · ${mutedCount} MUTED · ${this.cb.getWarmth()}% H`;
      this.barFillEl.style.width = `${warm ? Math.max(33, this.choir.harmony) : 100}%`;
      this.barFillEl.style.background = warm ? 'linear-gradient(90deg, #efbd7c, #f9dc9e)' : 'linear-gradient(90deg, #74d0ff, #c5ecff)';
      this.attuneBtn.hidden = true;
      this.pruneBtn.hidden = true;
      this.jumpBtn.hidden = false;
      this.jumpBtn.textContent = '↺ Replay Vigil';
      this.cueEl.textContent = warm
        ? mutedCount === 0
          ? 'Choir Sealed — Warmth Kept. Three bronze harmonics linger across the dark water; the tide holds the chord.'
          : 'Choir Sealed — Warmth Kept. Bronze overtones carry across the dark tide beside one hushed note.'
        : rungCount === 0
          ? 'Stillness Sealed — Cold Clarity. Every bell hushed; the horizon settles into pure optical glass.'
          : 'Stillness Sealed — Cold Clarity. The choir thins to a faint distant hum beneath clear winter glass.';
      return;
    }
    this.eraBadgeEl.textContent = `🔔 HARMONY ${this.choir.harmony}%`;
    this.eraBadgeEl.dataset.state = mutedCount > rungCount ? 'chaotic' : 'stable';
    this.progressEl.textContent = `${resolved} / 3 BELLS · ${next!.def.note}`;
    this.barFillEl.style.width = `${resPct}%`;
    this.barFillEl.style.background = '';
    this.attuneBtn.hidden = false;
    this.pruneBtn.hidden = false;
    this.jumpBtn.hidden = true;
  }

  private syncUi(): void {
    if (this.mode === 'attunement') {
      const done = Math.min(4, this.attunedIds.size);
      this.eraBadgeEl.textContent = done >= 4 ? '✦ SANCTUARY COMPLETE' : '◎ RESONANCE WALK';
      this.eraBadgeEl.dataset.state = done >= 4 ? 'stable' : 'calm';
      this.progressEl.textContent = this.attuneHold > 0.02 ? `ATTUNING ${Math.round(this.attuneHold * 100)}%` : `${done} / 4 MEMORIES ATTUNED`;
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
    } else if (this.mode === 'choir_resonance') {
      this.syncChoirUi();
    }
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.hushChoirTone();
    void this.audioCtx?.close().catch(() => undefined);
    this.audioCtx = null; this.choirBus = null;
    window.removeEventListener('pointerup', this.onPtrUpBound);
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    this.hudEl.remove();
  }
}
