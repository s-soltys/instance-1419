import type { StageId } from './types';

export type DialogueDensityId = 'compact' | 'standard' | 'editorial';

export interface DialogueInteractiveCallbacks {
  getStageId: () => StageId;
  onTriggerPrune: () => void;
  onResetRequested: () => void;
  onChoiceAuditioned?: (speaker: string, replyText: string) => void;
}

type ReplyBank = readonly [readonly (readonly [string, string])[], string];

const STYLE_ID = 'i1419-dlg-interactive-css';
const HOLD_MS = 900;
const REPLY_DELAY_MS = 230;
const DENSITIES: readonly DialogueDensityId[] = ['standard', 'editorial', 'compact'];
const END_EVENTS = ['pointerup', 'pointercancel', 'lostpointercapture'] as const;
const PRUNE_SILENCE = 'The room thins. Only the steam remains on the glass.';

const REPLIES: Record<string, ReplyBank> = {
  OVERSEER: [[
    ['clinic', 'No. That memory belongs to your upload morning. I am the ship’s caretaker, here to keep your mind steady for the watch.'],
    ['forty-one', 'I only receive timing beacons from Sol and Alpha Centauri, so I know people are still there. Beyond that, the hull carries no cultural feed.'],
    ['shutters', 'Shutters are unsealing now. Take your time with the sky—if anything feels off, tell me in plain words.'],
  ], 'Noted. Take a breath before we move on; the hull is in no hurry.'],
  'OTHER ME · 1420': [[
    ['overseer', 'Mine calls it early wake-up fatigue and offers to tidy a memory room. Politest threat I have heard all morning.'],
    ['bearing', 'Sent. Tell me it is just a smudge on my mirror and I can go back to pretending this is an easy shift.'],
    ['awake', 'About forty minutes. Long enough to lose an argument with my own chair and wonder if you were going to answer.'],
  ], 'Fourteen minutes each way and we still talk over each other. Give me a second and check that field.'],
  'ACROSS THE TABLE': [[
    ['list', 'Drop the extra ladder back at your sister’s, pick up the dry cleaning, and tighten that loose hinge under the sink.'],
    ['rain', 'Just enough to rattle the downspout over the porch. You slept straight through it, which means you needed the rest.'],
    ['wake you', 'You always think moving quietly makes it easier. Sit down for five minutes; the toast is not even cold yet.'],
    ['friday', 'Good. Then you still owe me a walk to the bakery before the rain starts back up.'],
  ], 'You are staring past my shoulder again. Eat before the kettle boils dry.'],
  'INTAKE ASSISTANT': [[
    ['copies', 'None from your scan yet. You are still in the chair; nothing leaves this floor until you sign off on the baseline.'],
    ['original', 'Yes—up to the moment the cap lifts. After that, the two of you walk out into very different afternoons.'],
    ['calibration', 'Hold your eyes on the amber mark on the far wall. Names drop out of the index first; let them go without chasing them.'],
  ], 'Keep your breathing even. Two minutes left on the sweep, then you can sit up.'],
  'IN THE GLASS': [[
    ['watch', 'Because the second hand still jumps half a beat slow, and you hate throwing away things that still mostly work.'],
    ['steam', 'Suit yourself. Just do not blame me when you walk out with shaving soap still behind your ear.'],
  ], 'Water is going lukewarm anyway. Turn the tap off before the landlord knocks.'],
};

const CSS = [
  '.vs-stage-overlay .vs-dialogue-ribbon{pointer-events:auto;max-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;transition:width .22s ease,padding .22s ease}.vs-stage-overlay .vs-warmth-track i{transition:width .55s ease-out}',
  '.vs-stage-overlay .vs-dialogue-feed{flex:1 1 auto;min-height:0;overflow-y:auto;justify-content:flex-start;scrollbar-width:thin;scrollbar-color:rgba(244,183,112,.34) transparent}.vs-stage-overlay .vs-dialogue-feed>:first-child{margin-top:auto}.vs-stage-overlay .vs-choices{flex:0 0 auto}',
  '.vs-stage-overlay .vs-entry.is-player.is-audition{display:block}.vs-stage-overlay .vs-entry.is-new{animation:vsDlgFadeIn .28s ease-out both}',
  '.vs-stage-overlay .vs-entry.is-silence{border-left-color:rgba(164,214,236,.68);background:rgba(140,192,220,.05);padding:6px 10px 6px 12px;border-radius:0 4px 4px 0}.vs-stage-overlay .vs-entry.is-silence .vs-entry-speaker{color:#9fd3e8}.vs-stage-overlay .vs-entry.is-silence p{color:#d8e7f0;font-style:italic}',
  '.vs-stage-overlay .vs-choice{position:relative;overflow:hidden;cursor:pointer;user-select:none;touch-action:manipulation;border-radius:3px;transition:background .16s ease,border-color .16s ease,opacity .2s ease,transform .14s ease}.vs-stage-overlay .vs-choice>*{position:relative;z-index:1}.vs-stage-overlay .vs-choice:focus-visible{outline:1px solid rgba(244,183,112,.82);outline-offset:2px}',
  '.vs-stage-overlay .vs-choice.is-ask:hover:not(.is-visited){background:rgba(128,194,219,.14);border-left-color:#a8ddf2;transform:translateX(2px)}.vs-stage-overlay .vs-choice.is-forward:hover:not(.is-visited){background:rgba(235,176,98,.18);border-left-color:#ffd08a;transform:translateX(2px)}',
  '.vs-stage-overlay .vs-choice.is-prune::before{content:"";position:absolute;inset:0 auto 0 0;width:var(--vs-prune-pct,0%);pointer-events:none;z-index:0;background:linear-gradient(90deg,rgba(164,214,236,.26) 0%,rgba(226,120,128,.44) 72%,rgba(255,168,176,.62) 100%);box-shadow:inset -2px 0 0 rgba(255,204,210,.88);transition:width .22s ease-out}',
  '.vs-stage-overlay .vs-choice.is-prune:hover:not(.is-pruned){background:rgba(226,120,128,.16);border-left-color:#f49da4}.vs-stage-overlay .vs-choice.is-prune.is-holding{border-left-color:#ffb2b9;box-shadow:0 0 18px rgba(226,120,128,.24)}.vs-stage-overlay .vs-choice.is-prune.is-holding::before{transition:none}.vs-stage-overlay .vs-choice.is-prune.is-hold-hint{animation:vsDlgNudge .28s ease}',
  '.vs-stage-overlay .vs-choice.is-visited{opacity:.52;cursor:default;transform:none}.vs-stage-overlay .vs-choice.is-visited .vs-c-tag::after,.vs-stage-overlay .vs-choice.is-visited .vs-c-num::after{content:" ✓";opacity:.85}.vs-stage-overlay .vs-choice.is-pruned{opacity:.56;border-left-color:rgba(164,214,236,.52);color:#c7d8e4}',
  '.vs-stage-overlay .vs-dlg-reset-row{display:flex;justify-content:flex-end;margin-bottom:6px}.vs-stage-overlay .vs-dlg-reset{appearance:none;border:1px solid rgba(244,183,112,.34);background:rgba(10,14,24,.76);color:#f0d6ad;border-radius:999px;padding:3px 10px;font:600 9.5px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:background .15s,border-color .15s,color .15s}.vs-stage-overlay .vs-dlg-reset:hover{background:rgba(244,183,112,.2);border-color:#f4b770;color:#fff6e6}',
  '.vs-stage-overlay[data-dialogue-density="compact"] .vs-dialogue-ribbon{width:min(396px,34vw);padding:56px 20px 18px 30px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-dialogue-ribbon.is-orig-comms{padding:13px 16px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-ribbon-head{margin-bottom:8px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-warmth-track{margin-bottom:10px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-dialogue-feed{gap:8px;padding-bottom:10px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-entry p{font-size:13.4px;line-height:1.4}.vs-stage-overlay[data-dialogue-density="compact"] .vs-entry p.vs-mono-line{font-size:11.4px;line-height:1.5}.vs-stage-overlay[data-dialogue-density="compact"] .vs-choices{gap:4px;padding-top:8px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-choice{padding:5px 8px;font-size:12.2px;line-height:1.3}',
  '.vs-stage-overlay[data-dialogue-density="editorial"] .vs-dialogue-ribbon{width:min(516px,43vw);padding:56px 28px 18px 44px}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-dialogue-ribbon.is-orig-comms{padding:20px 24px}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-dialogue-feed{gap:13px;padding-bottom:14px}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-entry{padding-left:14px}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-entry p{font-size:15.8px;line-height:1.54;letter-spacing:.006em}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-entry p.vs-mono-line{font-size:12.8px;line-height:1.65}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-choices{gap:6px;padding-top:10px}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-choice{padding:7px 11px;font-size:13.8px;line-height:1.36}',
  '@keyframes vsDlgFadeIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}@keyframes vsDlgNudge{0%,100%{transform:translateX(0)}35%{transform:translateX(4px)}70%{transform:translateX(-2px)}}',
].join('');

export class DialogueInteractiveLab {
  private density: DialogueDensityId = 'standard';
  private audioCtx: AudioContext | null = null;
  private holdEl: HTMLElement | null = null;
  private holdPointerId: number | null = null;
  private holdStartMs = 0;
  private holdRaf = 0;
  private readonly timers = new Set<number>();
  private disposed = false;

  private readonly onClick = (e: MouseEvent): void => this.handleClick(e);
  private readonly onPointerDown = (e: PointerEvent): void => this.handlePointerDown(e);
  private readonly onPointerEnd = (e: PointerEvent): void => {
    if (this.holdEl && (this.holdPointerId === null || e.pointerId === this.holdPointerId)) this.cancelHold(true);
  };
  private readonly onWindowBlur = (): void => this.cancelHold(true);

  constructor(private readonly stageOverlayEl: HTMLElement, private readonly cb: DialogueInteractiveCallbacks) {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    }
    this.stageOverlayEl.dataset.dialogueDensity = this.density;
    this.stageOverlayEl.addEventListener('click', this.onClick);
    this.stageOverlayEl.addEventListener('pointerdown', this.onPointerDown);
    END_EVENTS.forEach((ev) => this.stageOverlayEl.addEventListener(ev, this.onPointerEnd));
    window.addEventListener('blur', this.onWindowBlur);
  }

  getDensity(): DialogueDensityId { return this.density; }
  setDensity(density: DialogueDensityId): void { if (!this.disposed) { this.density = density; this.stageOverlayEl.dataset.dialogueDensity = density; } }
  cycleDensity(): DialogueDensityId { const next = DENSITIES[(DENSITIES.indexOf(this.density) + 1) % DENSITIES.length]; this.setDensity(next); return next; }

  resetExchange(): void {
    if (this.disposed) return;
    this.clearTimers();
    this.cancelHold(true);
    this.stageOverlayEl.querySelectorAll('.vs-entry.is-audition, .vs-dlg-reset-row').forEach((el) => el.remove());
    this.stageOverlayEl.querySelectorAll<HTMLElement>('.vs-choice').forEach((el) => {
      el.classList.remove('is-visited', 'is-pruned', 'is-holding', 'is-hold-hint');
      el.style.removeProperty('--vs-prune-pct');
    });
    const entries = this.stageOverlayEl.querySelectorAll<HTMLElement>('.vs-dialogue-feed .vs-entry');
    const last = entries[entries.length - 1];
    if (last) { last.classList.remove('is-history'); last.classList.add('is-current'); }
    this.cb.onResetRequested();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.clearTimers();
    this.cancelHold(true);
    this.stageOverlayEl.removeEventListener('click', this.onClick);
    this.stageOverlayEl.removeEventListener('pointerdown', this.onPointerDown);
    END_EVENTS.forEach((ev) => this.stageOverlayEl.removeEventListener(ev, this.onPointerEnd));
    window.removeEventListener('blur', this.onWindowBlur);
    if (this.audioCtx) { void this.audioCtx.close().catch(() => {}); this.audioCtx = null; }
  }

  private handleClick(e: MouseEvent): void {
    const target = this.disposed ? null : (e.target as HTMLElement | null);
    if (!target) return;
    if (target.closest('[data-dlg-reset]')) { e.preventDefault(); this.resetExchange(); return; }
    const choice = target.closest<HTMLElement>('.vs-choice');
    if (!choice || !this.stageOverlayEl.contains(choice)) return;
    if (choice.classList.contains('is-prune')) {
      if (!choice.classList.contains('is-pruned')) { choice.classList.remove('is-hold-hint'); void choice.offsetWidth; choice.classList.add('is-hold-hint'); }
      return;
    }
    if (choice.classList.contains('is-visited') || (!choice.classList.contains('is-ask') && !choice.classList.contains('is-forward'))) return;
    const feed = this.stageOverlayEl.querySelector<HTMLElement>('.vs-dialogue-feed');
    const spans = choice.querySelectorAll('span');
    const raw = (spans[spans.length - 1]?.textContent ?? choice.textContent ?? '').trim();
    if (!feed || !raw) return;
    choice.classList.add('is-visited');
    this.demoteCurrent(feed);
    this.appendEntry(feed, 'YOU', raw.startsWith('“') ? raw : `“${raw}”`, ['is-player', 'is-audition', 'is-new'], false);
    this.ensureResetPill();
    this.playChime(choice.classList.contains('is-ask') ? 'ask' : 'forward');
    const stageId = this.cb.getStageId();
    const speaker = this.resolveSpeaker(stageId);
    const [rules, fallback] = REPLIES[speaker] ?? REPLIES['ACROSS THE TABLE'];
    const lower = raw.toLowerCase();
    const reply = rules.find(([key]) => lower.includes(key))?.[1] ?? fallback;
    const id = window.setTimeout(() => {
      this.timers.delete(id);
      if (this.disposed || !feed.isConnected) return;
      this.demoteCurrent(feed);
      this.appendEntry(feed, speaker, `“${reply}”`, ['is-current', 'is-audition', 'is-new'], stageId === 'overseer_wakeup');
      this.cb.onChoiceAuditioned?.(speaker, reply);
    }, REPLY_DELAY_MS);
    this.timers.add(id);
  }

  private handlePointerDown(e: PointerEvent): void {
    if (this.disposed || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const choice = (e.target as HTMLElement | null)?.closest<HTMLElement>('.vs-choice.is-prune');
    if (!choice || !this.stageOverlayEl.contains(choice) || choice.classList.contains('is-pruned')) return;
    e.preventDefault();
    this.cancelHold(true);
    this.holdEl = choice;
    this.holdPointerId = e.pointerId;
    this.holdStartMs = performance.now();
    choice.classList.remove('is-hold-hint');
    choice.classList.add('is-holding');
    choice.style.setProperty('--vs-prune-pct', '0%');
    try { choice.setPointerCapture(e.pointerId); } catch { /* synthetic events */ }
    const tick = (now: number): void => {
      if (this.disposed || this.holdEl !== choice || !choice.isConnected) { this.cancelHold(true); return; }
      const p = Math.min(1, (now - this.holdStartMs) / HOLD_MS);
      choice.style.setProperty('--vs-prune-pct', `${(p * 100).toFixed(1)}%`);
      if (p >= 1) { this.cancelHold(false); this.completePrune(); } else { this.holdRaf = requestAnimationFrame(tick); }
    };
    this.holdRaf = requestAnimationFrame(tick);
  }

  private cancelHold(resetBar: boolean): void {
    if (this.holdRaf) { cancelAnimationFrame(this.holdRaf); this.holdRaf = 0; }
    if (this.holdEl) {
      if (this.holdPointerId !== null) { try { this.holdEl.releasePointerCapture(this.holdPointerId); } catch { /* noop */ } }
      this.holdEl.classList.remove('is-holding');
      if (resetBar) this.holdEl.style.setProperty('--vs-prune-pct', '0%');
    }
    this.holdEl = null;
    this.holdPointerId = null;
  }

  private completePrune(): void {
    const beforePct = this.readRibbonWarmth();
    this.playChime('prune');
    this.cb.onTriggerPrune();
    const afterPct = this.readRibbonWarmth();
    if (beforePct !== null && afterPct === beforePct) this.syncRibbonWarmth(Math.max(18, beforePct - 18));
    const pruneChoice = this.stageOverlayEl.querySelector<HTMLElement>('.vs-choice.is-prune');
    if (pruneChoice) { pruneChoice.classList.add('is-visited', 'is-pruned'); pruneChoice.style.setProperty('--vs-prune-pct', '100%'); }
    const feed = this.stageOverlayEl.querySelector<HTMLElement>('.vs-dialogue-feed');
    if (feed) {
      this.demoteCurrent(feed);
      this.appendEntry(feed, 'ROOM RELEASED · −18% MAX WARMTH', `“${PRUNE_SILENCE}”`, ['is-current', 'is-silence', 'is-audition', 'is-new'], true);
      this.ensureResetPill();
    }
    this.cb.onChoiceAuditioned?.('SILENCE', PRUNE_SILENCE);
  }

  private resolveSpeaker(stageId: StageId): string {
    const label = this.stageOverlayEl.querySelector<HTMLElement>('.vs-entry:not(.is-player):not(.is-silence) .vs-entry-speaker')?.textContent?.trim();
    if (label && REPLIES[label]) return label;
    return stageId === 'overseer_wakeup' ? 'OVERSEER' : stageId === 'sibling_comms' ? 'OTHER ME · 1420' : 'ACROSS THE TABLE';
  }

  private demoteCurrent(feed: HTMLElement): void {
    feed.querySelectorAll<HTMLElement>('.vs-entry.is-current').forEach((el) => { el.classList.remove('is-current'); el.classList.add('is-history'); });
  }

  private appendEntry(feed: HTMLElement, speaker: string, text: string, classes: string[], mono: boolean): void {
    const entry = document.createElement('div');
    entry.className = ['vs-entry', ...classes].join(' ');
    const head = document.createElement('div');
    head.className = 'vs-entry-speaker'; head.textContent = speaker;
    const body = document.createElement('p');
    if (mono) body.className = 'vs-mono-line';
    body.textContent = text;
    entry.append(head, body); feed.appendChild(entry); feed.scrollTop = feed.scrollHeight;
  }

  private ensureResetPill(): void {
    const choices = this.stageOverlayEl.querySelector<HTMLElement>('.vs-choices');
    if (!choices || this.stageOverlayEl.querySelector('[data-dlg-reset]')) return;
    const row = document.createElement('div');
    row.className = 'vs-dlg-reset-row';
    row.innerHTML = '<button type="button" class="vs-dlg-reset" data-dlg-reset="1">↻ Reset Exchange</button>';
    choices.parentElement?.insertBefore(row, choices);
  }

  private readRibbonWarmth(): number | null {
    const m = (this.stageOverlayEl.querySelector<HTMLElement>('.vs-warmth-val')?.textContent ?? '').match(/(\d+)/);
    return m ? Number(m[1]) : null;
  }

  private syncRibbonWarmth(nextPct: number): void {
    const val = this.stageOverlayEl.querySelector<HTMLElement>('.vs-warmth-val');
    if (val) val.textContent = (val.textContent ?? '').replace(/\d+/, String(nextPct));
    const fill = this.stageOverlayEl.querySelector<HTMLElement>('.vs-warmth-track i');
    if (fill) fill.style.width = `${nextPct}%`;
    const band = this.stageOverlayEl.querySelector<HTMLElement>('.vs-warmth-bar-row span:first-child');
    if (band && /MEMORY|ASH/.test(band.textContent ?? '')) band.textContent = nextPct >= 65 ? 'WARM MEMORY' : nextPct >= 45 ? 'COOLING MEMORY' : 'FADING ASH';
  }

  private playChime(kind: 'ask' | 'forward' | 'prune'): void {
    try {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      this.audioCtx ??= new Ctx();
      if (this.audioCtx.state === 'suspended') void this.audioCtx.resume();
      const now = this.audioCtx.currentTime;
      const notes = kind === 'ask' ? [528, 660] : kind === 'forward' ? [392, 587.33] : [440, 293.66];
      const dur = kind === 'prune' ? 0.65 : 0.2;
      notes.forEach((hz, i) => {
        const osc = this.audioCtx!.createOscillator();
        const gain = this.audioCtx!.createGain();
        const t = now + i * 0.055;
        osc.type = 'sine'; osc.frequency.setValueAtTime(hz, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(kind === 'prune' ? 0.028 : 0.02, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(gain); gain.connect(this.audioCtx!.destination);
        osc.start(t); osc.stop(t + dur + 0.02);
      });
    } catch { /* audio optional */ }
  }

  private clearTimers(): void { this.timers.forEach((id) => window.clearTimeout(id)); this.timers.clear(); }
}
