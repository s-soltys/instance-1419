import type { DreamAtmosphereFxId } from './models/dreamAtmosphereFx';
import type { EerieFilterId, StageId, VariantKey } from './types';

export type DreamSequenceId =
  | 'kitchen_vigil'
  | 'mirror_prune_choir'
  | 'syzygy_echoes'
  | 'arrival_mist_vigil'
  | 'sovereign_horizon'
  | 'desert_wind_pilgrimage'
  | 'infinite_mirror_hall'
  | 'ringed_dune_pilgrimage'
  | 'tesseract_gravity_strings'
  | 'bismuth_ophanim_eclipse';

export interface DreamSequenceSpec {
  id: DreamSequenceId;
  badge: string;
  title: string;
  subtitle: string;
  durationSec: number;
  stageId: StageId;
  variant: VariantKey;
  filter: EerieFilterId;
  intensity: number;
  atmosphereFx: DreamAtmosphereFxId;
  startWarmth: number;
  endWarmth: number;
  pruneAtNorm?: number;
  pulseAtNorm?: number;
  camRigMode?: 'eye' | 'levitate' | 'aerial';
  whispers: readonly [string, string, string];
}

export const DREAM_SEQUENCES: readonly DreamSequenceSpec[] = [
  {
    id: 'kitchen_vigil', badge: 'SEQ 01', title: 'The Table That Stayed Warm',
    subtitle: 'Robed vigil procession · mirror-water kitchen aisle · impasto reverie',
    durationSec: 15, stageId: 'dream_walk_kitchen', variant: 'ac', filter: 'impasto_reverie',
    intensity: 0.78, atmosphereFx: 'starlight_spores', startWarmth: 90, endWarmth: 86, pulseAtNorm: 0.45,
    whispers: [
      'Two cups on the wood. Steam still rising into the dark.',
      'Nobody turns when you step closer. The robe holds its breath.',
      'Keep what survives the glass. Leave the rest to the tide.',
    ],
  },
  {
    id: 'mirror_prune_choir', badge: 'SEQ 02', title: 'The Glass That Never Cleared',
    subtitle: 'Veiled choir amphitheater · permanent mirror prune · 90% → 28% warmth',
    durationSec: 16, stageId: 'dream_walk_mirror', variant: 'ad', filter: 'opaline_mirage',
    intensity: 0.80, atmosphereFx: 'ember_lanterns', startWarmth: 90, endWarmth: 28,
    pruneAtNorm: 0.56, pulseAtNorm: 0.58,
    whispers: [
      'Thirty-six silent shapes on the water-steps, facing inward.',
      'Wipe the center once—never clears the eyes anyway.',
      'One room released. The warmth ceiling settles lower for good.',
    ],
  },
  {
    id: 'syzygy_echoes', badge: 'SEQ 03', title: 'Drifting Under Three Suns',
    subtitle: 'Three-sun syzygy plain · levitating orbital crane · 18 drifting echoes',
    durationSec: 15, stageId: 'dream_hub', variant: 't', filter: 'sophon_sky_circuit',
    intensity: 0.82, atmosphereFx: 'robed_drifting_echoes', startWarmth: 84, endWarmth: 62,
    camRigMode: 'levitate', pulseAtNorm: 0.40,
    whispers: [
      'Three lights cross the horizon. Nothing casts a single shadow.',
      'Archived figures drift overhead—quiet silhouettes from earlier watches.',
      'The sky folds open like paper before the shift bell sounds.',
    ],
  },
  {
    id: 'arrival_mist_vigil', badge: 'SEQ 04', title: 'Vigil in Alpine Mist',
    subtitle: 'Acoustic obsidian monoliths · calligraphic ink-rings · vigil choir',
    durationSec: 15, stageId: 'dream_hub', variant: 'y', filter: 'arrival_ink_wash',
    intensity: 0.84, atmosphereFx: 'robed_vigil_choir', startWarmth: 86, endWarmth: 74, pulseAtNorm: 0.50,
    whispers: [
      'Stone suspended in mountain cloud. Ink rings turning without sound.',
      'A circle of hooded shapes turns gently as the water ripples.',
      'Some signals are meant to be stood beneath, not decoded.',
    ],
  },
  {
    id: 'sovereign_horizon', badge: 'SEQ 05', title: 'The Sovereign Horizon',
    subtitle: 'Relativistic tidal pier · Doppler warp · reverse-entropy sand & vigil figures',
    durationSec: 16, stageId: 'dream_walk_mirror', variant: 'z', filter: 'gargantua_doppler_warp',
    intensity: 0.84, atmosphereFx: 'chrono_sand_vortex', startWarmth: 90, endWarmth: 48, pulseAtNorm: 0.52,
    whispers: [
      'A double arch of bent light hangs low above the frozen surf.',
      'Sand climbs upward out of the glass while the pier stays still.',
      'Five years between breaths—and the horizon looks closer every shift.',
    ],
  },
  {
    id: 'desert_wind_pilgrimage', badge: 'SEQ 06', title: 'Wind-Organ Pilgrimage',
    subtitle: 'Cyclopean desert cathedral · spice mirage · drifting robed echoes',
    durationSec: 15, stageId: 'dream_hub', variant: 'w', filter: 'dune_spice_mirage',
    intensity: 0.84, atmosphereFx: 'robed_drifting_echoes', startWarmth: 90, endWarmth: 78,
    camRigMode: 'levitate', pulseAtNorm: 0.44,
    whispers: [
      'Basalt ribs hum low in the amber wind beneath a ringed giant.',
      'Veiled silhouettes drift slowly between the pouring sand curtains.',
      'Nothing out here asks for a name. Only that you stay awake.',
    ],
  },
  {
    id: 'infinite_mirror_hall', badge: 'SEQ 07', title: 'The Infinite Mirror-Hall',
    subtitle: 'Infinity-mirror colonnade · candle-chalice figures · permanent cooling 90% → 34%',
    durationSec: 16, stageId: 'dream_walk_mirror', variant: 'ae', filter: 'nocturne_halation',
    intensity: 0.78, atmosphereFx: 'ember_lanterns', startWarmth: 90, endWarmth: 34,
    pruneAtNorm: 0.54, pulseAtNorm: 0.56,
    whispers: [
      'Every arch repeats the hallway behind you, dimmer each time.',
      'Hooded silhouettes hold small flames steady as the floor turns to ice.',
      'One glass wipes clear. The rest of the hall remembers for you.',
    ],
  },
  {
    id: 'ringed_dune_pilgrimage', badge: 'SEQ 08', title: 'Pilgrimage Beneath the Ringed Sun',
    subtitle: 'Veiled desert monoliths · ringed giant eclipse · levitating pilgrimage crane',
    durationSec: 15, stageId: 'dream_hub', variant: 'af', filter: 'dune_spice_mirage',
    intensity: 0.80, atmosphereFx: 'robed_vigil_choir', startWarmth: 90, endWarmth: 72,
    camRigMode: 'levitate', pulseAtNorm: 0.46,
    whispers: [
      'A ringed giant hangs low behind tilted monoliths of black basalt.',
      'Silent robed shapes glide across the copper tide with floating lanterns.',
      'Warmth holds along the dunes—long enough to cross one last bridge.',
    ],
  },
  {
    id: 'tesseract_gravity_strings', badge: 'SEQ 09', title: 'The 5D Gravity Cathedral',
    subtitle: 'Tesseract gravity-string arches · sacred golden-ratio filigree · dichroic monoliths',
    durationSec: 16, stageId: 'dream_hub', variant: 'ag', filter: 'sacred_geometric_lattice',
    intensity: 0.80, atmosphereFx: 'celestial_glass_monoliths', startWarmth: 90, endWarmth: 36,
    camRigMode: 'levitate', pulseAtNorm: 0.48,
    whispers: [
      'Every watch ever slept hangs parallel—threads of light you can almost touch.',
      'Dichroic shards turn slowly beside the rafters while the glass grows colder.',
      'Memory is not a corridor. It is a room with too many floors.',
    ],
  },
  {
    id: 'bismuth_ophanim_eclipse', badge: 'SEQ 10', title: 'Iridescent Bismuth & Crown',
    subtitle: 'Bismuth hopper-crystal sanctum · celestial astrolabe crown rings · liquid aurora',
    durationSec: 16, stageId: 'dream_walk_mirror', variant: 'ah', filter: 'hyper_chromatic_aurora',
    intensity: 0.78, atmosphereFx: 'solar_crown_seraph_rings', startWarmth: 90, endWarmth: 64,
    pulseAtNorm: 0.50,
    whispers: [
      'Stepped metallic crystal rises out of the water, holding every color at once.',
      'Concentric brass rings turn overhead like a clock built for a sleeping sky.',
      'Even here, at the farthest edge of sleep, the kitchen table waits.',
    ],
  },
];

export interface DreamSequenceCallbacks {
  onSetupScene: (seq: DreamSequenceSpec) => void;
  onSetPose: (x: number, z: number, yaw: number, pitch: number) => void;
  onSetWarmth: (pct: number) => void;
  onSetMirrorPruned: (pruned: boolean) => void;
  onTriggerPulse: (cold: boolean) => void;
  onLogFeedback: () => void;
  onStateChange: (active: boolean) => void;
}

const STYLE_ID = 'i1419-dream-seq-css';
const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const smooth01 = (t: number): number => { const x = clamp01(t); return x * x * (3 - 2 * x); };
const easeInOutCubic = (t: number): number => { const x = clamp01(t); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const corridorCurve = (z: number): number => Math.sin(z * 0.085) * 3.4 * smooth01((z - 2) / 12);

const CSS = [
  '.vs-dseq-panel[hidden],.vs-dseq-cinema[hidden]{display:none!important}.vs-dseq-panel{position:fixed;top:56px;right:16px;z-index:9320;width:min(468px,calc(100vw - 24px));background:rgba(7,12,22,.93);backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.42);border-radius:10px;box-shadow:0 18px 50px rgba(0,0,0,.74),inset 0 1px 0 rgba(255,232,190,.12);color:#f3eadc;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;overflow:hidden}',
  '.vs-dseq-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(239,189,124,.18);font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:#efbd7c;text-transform:uppercase}.vs-dseq-list{display:flex;flex-direction:column;gap:6px;padding:10px}.vs-dseq-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border-radius:7px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);transition:border-color .16s,background .16s}.vs-dseq-row:hover,.vs-dseq-row.is-active{border-color:rgba(239,189,124,.48);background:rgba(239,189,124,.08)}',
  '.vs-dseq-info{min-width:0;flex:1}.vs-dseq-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#f7f0e4}.vs-dseq-badge{padding:2px 6px;border-radius:4px;background:rgba(239,189,124,.14);border:1px solid rgba(239,189,124,.34);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;white-space:nowrap}.vs-dseq-dur{margin-left:auto;color:rgba(239,189,124,.78);font:600 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap}.vs-dseq-sub{margin:3px 0 0;font-size:11.5px;line-height:1.35;color:rgba(232,223,210,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '.vs-dseq-btn{appearance:none;border:1px solid rgba(239,189,124,.36);background:rgba(239,189,124,.11);color:#f6e8d0;border-radius:5px;padding:5px 9px;font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;white-space:nowrap;transition:background .14s,border-color .14s,color .14s}.vs-dseq-btn:hover{background:rgba(239,189,124,.24);border-color:rgba(239,189,124,.72)}.vs-dseq-btn.is-ghost{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4}.vs-dseq-btn.is-ghost:hover{background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.36);color:#f7f0e4}',
  '.vs-dseq-cinema{position:fixed;inset:0;z-index:9310;pointer-events:none;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif}.vs-dseq-bar{position:absolute;left:0;right:0;height:7.5vh;background:rgba(4,6,11,.94);opacity:0;transition:opacity .45s ease}.vs-dseq-cinema.is-live .vs-dseq-bar{opacity:1}.vs-dseq-bar.is-top{top:0;min-height:34px;border-bottom:1px solid rgba(239,189,124,.16);display:flex;align-items:center;justify-content:space-between;padding:0 20px;color:rgba(243,234,220,.72);font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.11em;text-transform:uppercase}.vs-dseq-bar.is-bot{bottom:0;min-height:46px;border-top:1px solid rgba(239,189,124,.16);display:flex;align-items:center;justify-content:center;padding:0 16px;pointer-events:auto}',
  '.vs-dseq-prog{position:absolute;top:-1px;left:0;height:2px;width:0;background:linear-gradient(90deg,rgba(136,196,240,.82),#efbd7c);box-shadow:0 0 10px rgba(239,189,124,.65)}.vs-dseq-strip{display:flex;align-items:center;gap:8px;max-width:100%;overflow-x:auto;scrollbar-width:none}.vs-dseq-pills{display:inline-flex;align-items:center;gap:4px;margin-right:4px}.vs-dseq-pill{appearance:none;min-width:30px;height:24px;padding:0 7px;border-radius:4px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:rgba(232,223,210,.72);font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;transition:background .14s,border-color .14s,color .14s}.vs-dseq-pill:hover{border-color:rgba(239,189,124,.52);color:#f7f0e4}.vs-dseq-pill.is-active{background:rgba(239,189,124,.22);border-color:rgba(239,189,124,.78);color:#f9ecd6}',
  '.vs-dseq-whisper{position:absolute;left:50%;bottom:calc(max(7.5vh,46px) + 22px);transform:translateX(-50%);width:min(760px,88vw);text-align:center;color:#f6efe2;font:400 clamp(15px,1.9vw,21px)/1.42 Georgia,"Iowan Old Style","Times New Roman",serif;font-style:italic;letter-spacing:.015em;text-shadow:0 2px 14px rgba(0,0,0,.92),0 0 28px rgba(4,7,14,.85);opacity:0}',
].join('');

function samplePose(id: DreamSequenceId, rawT: number, u: number): [number, number, number, number] {
  if (id === 'kitchen_vigil') {
    const z = lerp(28.0, 7.2, u);
    const x = corridorCurve(z) + Math.sin(u * Math.PI) * 0.55;
    return [x, z, Math.atan2(x, z) + Math.sin(u * Math.PI * 1.5) * 0.045, lerp(-0.015, 0.078, u) + Math.sin(rawT * Math.PI) * 0.018];
  }
  if (id === 'mirror_prune_choir') {
    const z = lerp(26.0, 8.0, u);
    const x = corridorCurve(z) - Math.sin(u * Math.PI) * 0.45;
    return [x, z, Math.atan2(x, z) + Math.sin(rawT * Math.PI * 2) * (1 - u) * 0.14, lerp(0.055, 0.026, u) + Math.sin(rawT * Math.PI) * 0.018];
  }
  if (id === 'syzygy_echoes') {
    const az = lerp(-0.62, 0.88, u);
    const r = 8.25 + 2.35 * Math.pow(Math.cos(2 * az), 18);
    return [Math.sin(az) * r, Math.cos(az) * r, az + Math.sin(u * Math.PI) * 0.18 - 0.06, lerp(0.17, 0.25, u) + Math.sin(rawT * Math.PI) * 0.025];
  }
  if (id === 'sovereign_horizon') {
    const z = lerp(29.0, 8.6, u);
    const x = corridorCurve(z) + Math.sin(u * Math.PI) * 0.4;
    return [x, z, Math.atan2(x, z), lerp(0.06, 0.14, u) + Math.sin(rawT * Math.PI) * 0.02];
  }
  if (id === 'desert_wind_pilgrimage') {
    const az = lerp(-0.55, 0.72, u);
    const r = 8.4 + 1.8 * Math.pow(Math.cos(2 * az), 14);
    return [Math.sin(az) * r, Math.cos(az) * r, az - Math.sin(u * Math.PI) * 0.12, lerp(0.14, 0.22, u)];
  }
  const az = lerp(0.58, -0.76, u);
  const r = 8.32 + 0.52 * Math.pow(Math.cos(2 * az), 16);
  return [Math.sin(az) * r, Math.cos(az) * r, az - Math.sin(u * Math.PI) * 0.16, lerp(0.11, 0.24, u)];
}

export class DreamSequenceDirector {
  private readonly panel: HTMLElement;
  private readonly cinema: HTMLElement;
  private readonly topTitle: HTMLElement;
  private readonly topMeta: HTMLElement;
  private readonly whisperEl: HTMLElement;
  private readonly progressBar: HTMLElement;
  private readonly rowEls = new Map<DreamSequenceId, HTMLElement>();
  private readonly pillEls = new Map<DreamSequenceId, HTMLButtonElement>();
  private activeSeq: DreamSequenceSpec | null = null;
  private startMs = 0;
  private rafId = 0;
  private fadeRafId = 0;
  private prunedFired = false;
  private pulseFired = false;
  private lastWarmth = -1;
  private lastWhisperIdx = -1;
  private disposed = false;

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') { if (this.activeSeq) this.stop(); else if (!this.panel.hidden) this.closeMenu(); }
  };

  constructor(private readonly host: HTMLElement, private readonly cb: DreamSequenceCallbacks) {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    }
    this.panel = document.createElement('section');
    this.panel.className = 'vs-dseq-panel'; this.panel.hidden = true;
    this.panel.setAttribute('aria-label', 'Choreographed 3D Dream Sequences');
    this.panel.innerHTML = '<div class="vs-dseq-head"><span>🎞️ Dream Sequences</span><button type="button" class="vs-dseq-btn is-ghost" data-close>✕</button></div><div class="vs-dseq-list"></div>';
    this.panel.querySelector<HTMLButtonElement>('[data-close]')!.onclick = () => this.closeMenu();
    const list = this.panel.querySelector('.vs-dseq-list')!;
    for (const seq of DREAM_SEQUENCES) {
      const row = document.createElement('div');
      row.className = 'vs-dseq-row';
      row.innerHTML = `<div class="vs-dseq-info"><div class="vs-dseq-title"><span class="vs-dseq-badge">${seq.badge}</span><span>${seq.title}</span><span class="vs-dseq-dur">${seq.durationSec}s</span></div><p class="vs-dseq-sub">${seq.subtitle}</p></div><button type="button" class="vs-dseq-btn" data-watch>▶ Watch</button>`;
      row.querySelector<HTMLButtonElement>('[data-watch]')!.onclick = () => this.play(seq.id);
      this.rowEls.set(seq.id, row); list.appendChild(row);
    }

    this.cinema = document.createElement('div');
    this.cinema.className = 'vs-dseq-cinema'; this.cinema.hidden = true;
    this.cinema.innerHTML = '<div class="vs-dseq-bar is-top"><span data-title></span><span data-meta></span></div><p class="vs-dseq-whisper" data-whisper></p><div class="vs-dseq-bar is-bot"><i class="vs-dseq-prog" data-prog></i><div class="vs-dseq-strip"><div class="vs-dseq-pills" data-pills></div><button type="button" class="vs-dseq-btn" data-replay>↻ Replay</button><button type="button" class="vs-dseq-btn is-ghost" data-fb>📝 Feedback</button><button type="button" class="vs-dseq-btn is-ghost" data-exit>✕ Exit (Esc)</button></div></div>';
    this.topTitle = this.cinema.querySelector('[data-title]')!;
    this.topMeta = this.cinema.querySelector('[data-meta]')!;
    this.whisperEl = this.cinema.querySelector('[data-whisper]')!;
    this.progressBar = this.cinema.querySelector('[data-prog]')!;
    const pillsWrap = this.cinema.querySelector('[data-pills]')!;
    DREAM_SEQUENCES.forEach((seq, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'vs-dseq-pill';
      btn.textContent = String(idx + 1).padStart(2, '0');
      btn.title = `${seq.badge} · ${seq.title}`;
      btn.onclick = () => this.play(seq.id);
      this.pillEls.set(seq.id, btn); pillsWrap.appendChild(btn);
    });
    this.cinema.querySelector<HTMLButtonElement>('[data-replay]')!.onclick = () => { if (this.activeSeq) this.play(this.activeSeq.id); };
    this.cinema.querySelector<HTMLButtonElement>('[data-fb]')!.onclick = () => this.cb.onLogFeedback();
    this.cinema.querySelector<HTMLButtonElement>('[data-exit]')!.onclick = () => this.stop();
    this.host.append(this.cinema, this.panel);
    window.addEventListener('keydown', this.onKeyDown);
  }

  isMenuOpen(): boolean { return !this.disposed && !this.panel.hidden; }
  isPlaying(): boolean { return !this.disposed && this.activeSeq !== null; }
  getActiveSequence(): DreamSequenceSpec | null { return this.disposed ? null : this.activeSeq; }
  toggleMenu(): void { if (!this.disposed) this.panel.hidden = !this.panel.hidden; }
  closeMenu(): void { if (!this.disposed) this.panel.hidden = true; }

  play(id: DreamSequenceId): void {
    const seq = DREAM_SEQUENCES.find((s) => s.id === id);
    if (this.disposed || !seq) return;
    this.cancelFrames();
    this.panel.hidden = true;
    this.activeSeq = seq;
    this.prunedFired = false; this.pulseFired = false; this.lastWarmth = -1; this.lastWhisperIdx = -1;
    for (const [k, el] of this.rowEls) el.classList.toggle('is-active', k === id);
    for (const [k, el] of this.pillEls) el.classList.toggle('is-active', k === id);
    this.topTitle.textContent = `${seq.badge} · ${seq.title}`;
    this.cinema.hidden = false;
    this.fadeRafId = requestAnimationFrame(() => { this.fadeRafId = 0; if (!this.disposed && this.activeSeq) this.cinema.classList.add('is-live'); });
    this.cb.onSetupScene(seq); this.cb.onSetMirrorPruned(false); this.cb.onStateChange(true);
    this.startMs = performance.now(); this.applyFrame(seq, 0);
    this.rafId = requestAnimationFrame((ts) => this.tick(ts));
  }

  stop(): void {
    if (this.disposed) return;
    this.cancelFrames();
    const wasActive = this.activeSeq !== null;
    this.activeSeq = null;
    for (const el of this.rowEls.values()) el.classList.remove('is-active');
    for (const el of this.pillEls.values()) el.classList.remove('is-active');
    this.cinema.classList.remove('is-live'); this.cinema.hidden = true;
    this.whisperEl.style.opacity = '0'; this.progressBar.style.width = '0%';
    if (wasActive) this.cb.onStateChange(false);
  }

  dispose(): void {
    if (this.disposed) return;
    this.stop(); this.disposed = true;
    window.removeEventListener('keydown', this.onKeyDown);
    this.cinema.remove(); this.panel.remove();
    if (!document.querySelector('.vs-dseq-panel')) document.getElementById(STYLE_ID)?.remove();
  }

  private cancelFrames(): void {
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = 0; }
    if (this.fadeRafId) { cancelAnimationFrame(this.fadeRafId); this.fadeRafId = 0; }
  }

  private tick(now: number): void {
    const seq = this.activeSeq;
    if (!seq || this.disposed) return;
    const rawT = clamp01((now - this.startMs) / (seq.durationSec * 1000));
    this.applyFrame(seq, rawT);
    if (rawT >= 1) { this.rafId = 0; return; }
    this.rafId = requestAnimationFrame((ts) => this.tick(ts));
  }

  private applyFrame(seq: DreamSequenceSpec, rawT: number): void {
    const u = easeInOutCubic(rawT);
    const [x, z, yaw, pitch] = samplePose(seq.id, rawT, u);
    this.cb.onSetPose(x, z, yaw, pitch);

    const pAt = seq.pruneAtNorm;
    const pre = Math.max(seq.endWarmth, seq.startWarmth - 4);
    const warmth = pAt === undefined
      ? lerp(seq.startWarmth, seq.endWarmth, u)
      : rawT < pAt
        ? lerp(seq.startWarmth, pre, smooth01(rawT / Math.max(0.05, pAt)))
        : lerp(pre, seq.endWarmth, easeInOutCubic((rawT - pAt) / Math.max(0.05, 0.94 - pAt)));
    const warmthPct = Math.round(warmth);
    if (warmthPct !== this.lastWarmth) { this.lastWarmth = warmthPct; this.cb.onSetWarmth(warmthPct); }
    if (pAt !== undefined && !this.prunedFired && rawT >= pAt) { this.prunedFired = true; this.cb.onSetMirrorPruned(true); }
    if (seq.pulseAtNorm !== undefined && !this.pulseFired && rawT >= seq.pulseAtNorm) {
      this.pulseFired = true; this.cb.onTriggerPulse(pAt !== undefined || seq.endWarmth < 45);
    }

    const wIdx = rawT < 1 / 3 ? 0 : rawT < 2 / 3 ? 1 : 2;
    if (wIdx !== this.lastWhisperIdx) { this.lastWhisperIdx = wIdx; this.whisperEl.textContent = seq.whispers[wIdx]; }
    const segT = clamp01((rawT - wIdx / 3) * 3);
    this.whisperEl.style.opacity = (smooth01(segT / 0.16) * (wIdx < 2 ? 1 - smooth01((segT - 0.84) / 0.16) : 1)).toFixed(3);
    this.progressBar.style.width = `${(rawT * 100).toFixed(2)}%`;
    this.topMeta.textContent = rawT >= 1 ? `COMPLETE · ${warmthPct}% WARMTH` : `${(rawT * seq.durationSec).toFixed(1)}s / ${seq.durationSec}s · ${warmthPct}% WARMTH`;
  }
}
