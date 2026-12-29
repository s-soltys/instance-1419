export type SoundscapePresetId = 'zeiss_silence' | 'lydian_memory' | 'dune_wind_organ' | 'syzygy_metallic' | 'robed_vigil_choir' | 'chrono_jade_horology' | 'mirror_hall_bell_drone';
export type TactileCueId = 'aperture_unseal' | 'relativistic_flare' | 'memory_pulse' | 'prune_dissolve' | 'sibling_ping' | 'reticle_lock' | 'choir_bell_ring' | 'cryo_seal_engage';
export interface StudioAudioLabCallbacks { getWarmthPct: () => number; onStateChange?: () => void }

interface PresetMeta { id: SoundscapePresetId; label: string; hint: string; cutBase: number; cutSpan: number; q: number; wet: number }
interface AudioGraph { ctx: AudioContext; master: GainNode; bed: GainNode; cue: GainNode; filter: BiquadFilterNode; wet: GainNode; analyser: AnalyserNode | null; wave: Uint8Array<ArrayBuffer> | null; noise: AudioBuffer; jadeClock?: AudioBuffer; revSand?: AudioBuffer }
interface UiRefs { el: HTMLElement; playBtn: HTMLButtonElement; warmthEl: HTMLElement; canvas: HTMLCanvasElement }

const PRESETS: readonly PresetMeta[] = [
  { id: 'zeiss_silence', label: 'Zeiss Silence', hint: '55Hz cryo hum & glass', cutBase: 320, cutSpan: 1150, q: 0.9, wet: 0.28 },
  { id: 'lydian_memory', label: 'Lydian Memory', hint: 'D-Lydian analog pad', cutBase: 310, cutSpan: 1450, q: 1.1, wet: 0.44 },
  { id: 'dune_wind_organ', label: 'Dune Wind Organ', hint: 'C2/G2 drone & grit wind', cutBase: 290, cutSpan: 1400, q: 1.35, wet: 0.48 },
  { id: 'syzygy_metallic', label: 'Syzygy Metallic', hint: 'FM bell-glass intervals', cutBase: 440, cutSpan: 2100, q: 1.9, wet: 0.56 },
  { id: 'robed_vigil_choir', label: 'Robed Vigil Choir', hint: 'Twin-formant dark choir', cutBase: 380, cutSpan: 1550, q: 1.15, wet: 0.64 },
  { id: 'chrono_jade_horology', label: '⏳ Chronos Jade Horology', hint: 'Lydian fifths & reverse sand', cutBase: 540, cutSpan: 2050, q: 1.45, wet: 0.56 },
  { id: 'mirror_hall_bell_drone', label: '🪞 Mirror-Hall Glass Drone', hint: 'Sub-glass & beating silver', cutBase: 2650, cutSpan: -1250, q: 1.55, wet: 0.68 },
];
const CUES: readonly { id: TactileCueId; label: string; glyph: string }[] = [
  { id: 'aperture_unseal', label: 'Aperture Unseal', glyph: '◎' }, { id: 'relativistic_flare', label: 'Relativistic Flare', glyph: '✦' },
  { id: 'memory_pulse', label: 'Memory Pulse', glyph: '◈' }, { id: 'prune_dissolve', label: 'Prune Dissolve', glyph: '✂' },
  { id: 'sibling_ping', label: 'Sibling Ping', glyph: '◇' }, { id: 'reticle_lock', label: 'Reticle Lock', glyph: '⌖' },
  { id: 'choir_bell_ring', label: 'Choir Bell Strike', glyph: '🔔' }, { id: 'cryo_seal_engage', label: '5-Year Cryo Lock', glyph: '❄' },
];
const CSS_ID = 'i1419-audio-lab-css';
const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

function ensureStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(CSS_ID)) return;
  const s = document.createElement('style'); s.id = CSS_ID;
  s.textContent = `.al-pop{position:fixed;top:68px;right:16px;z-index:9330;width:min(390px,calc(100vw - 32px));max-height:calc(100vh - 84px);overflow-y:auto;padding:11px 13px 13px;background:linear-gradient(180deg,rgba(8,13,24,.84),rgba(4,8,16,.92));backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.34);border-radius:10px;box-shadow:0 20px 54px rgba(0,0,0,.68),inset 0 1px 0 rgba(255,244,224,.08);color:#e8f1fa;font-family:system-ui,-apple-system,sans-serif;pointer-events:auto;box-sizing:border-box}.al-pop *,.al-pop *::before,.al-pop *::after{box-sizing:border-box}.al-pop[hidden]{display:none!important}
.al-head,.al-transport{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}.al-title-wrap{display:flex;align-items:center;gap:7px}.al-title{font:700 10.5px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.13em;color:#efbd7c;text-transform:uppercase}.al-warmth{padding:2px 6px;border-radius:999px;font:600 9.5px ui-monospace,monospace;letter-spacing:.07em;background:rgba(240,179,94,.15);color:#f5d093;border:1px solid rgba(240,179,94,.34)}.al-warmth.is-cold{background:rgba(107,158,212,.18);color:#b7dbf8;border-color:rgba(130,192,255,.45)}.al-btn{height:26px;padding:0 9px;border-radius:5px;font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;color:#e8f1fa;background:rgba(14,22,38,.8);border:1px solid rgba(182,218,254,.24);cursor:pointer;transition:border-color .15s,background .15s}.al-btn:hover{border-color:rgba(239,189,124,.65);background:rgba(22,33,54,.94)}.al-btn.is-on{border-color:rgba(239,189,124,.68);color:#fff2d8;background:linear-gradient(180deg,rgba(239,189,124,.26),rgba(199,148,100,.14))}
.al-vol-wrap{display:flex;align-items:center;gap:6px;flex:1;font:600 10px ui-monospace,monospace;color:#b4c7dc}.al-vol{flex:1;accent-color:#efbd7c;cursor:pointer;height:4px}.al-scope{display:block;width:100%;height:50px;margin-bottom:10px;border-radius:6px;background:rgba(3,7,14,.74);border:1px solid rgba(182,218,254,.16)}.al-sec{margin:0 0 5px;font:700 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;color:#8fa6bf;text-transform:uppercase}.al-presets{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px}.al-pill{flex:1 1 calc(50% - 5px);display:flex;flex-direction:column;gap:2px;padding:6px 8px;text-align:left;border-radius:6px;background:rgba(8,14,26,.68);border:1px solid rgba(182,218,254,.18);color:#e8f1fa;cursor:pointer;transition:border-color .15s,background .15s}.al-pill:hover{border-color:rgba(239,189,124,.55);background:rgba(15,24,42,.86)}.al-pill.is-active{border-color:#efbd7c;background:rgba(239,189,124,.14);box-shadow:inset 0 0 14px rgba(239,189,124,.12)}.al-pill strong{font:600 11px/1.2 system-ui,-apple-system,sans-serif;color:#fff6e6}.al-pill span{font:400 9.5px/1.2 ui-monospace,monospace;color:#9ab0c8}
.al-cues{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.al-cue{display:flex;align-items:center;justify-content:center;gap:4px;min-height:28px;padding:4px 6px;border-radius:6px;background:rgba(9,16,29,.76);border:1px solid rgba(130,192,255,.22);color:#d7e9fa;font:600 10px/1.15 system-ui,-apple-system,sans-serif;cursor:pointer;transition:border-color .14s,background .14s,transform .1s}.al-cue:hover{border-color:rgba(239,189,124,.66);background:rgba(18,28,48,.92);color:#fff6e6}.al-cue:active,.al-cue.is-hit{transform:scale(.97);border-color:#efbd7c;background:rgba(239,189,124,.22)}`;
  document.head.appendChild(s);
}

/** Interactive Procedural Soundscape & Tactile Cue Auditioner for ?visualstudio=1. */
export class StudioAudioLab {
  private readonly ui: UiRefs | null = null;
  private readonly presetBtns = new Map<SoundscapePresetId, HTMLButtonElement>();
  private readonly cueBtns = new Map<TactileCueId, HTMLButtonElement>();
  private g: AudioGraph | null = null;
  private bedNodes: AudioNode[] = [];
  private bedSources: AudioScheduledSourceNode[] = [];
  private bedWarmth: ((w: number, now: number) => void) | null = null;
  private hitTimers: number[] = [];
  private st = { open: false, playing: false, preset: 'lydian_memory' as SoundscapePresetId, warmthPct: 90, volume: 0.65, rafId: 0, cuePulse: 0 };
  private readonly onKeyBound = (e: KeyboardEvent): void => { if (e.key === 'Escape' && this.st.open) this.hide(); };
  constructor(private readonly cb: StudioAudioLabCallbacks) {
    this.st.warmthPct = clamp(cb.getWarmthPct(), 0, 100);
    if (typeof document === 'undefined') return;
    ensureStyles();
    const el = document.createElement('aside');
    el.className = 'al-pop'; el.hidden = true; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Sound Lab');
    el.innerHTML = `<header class="al-head"><div class="al-title-wrap"><span class="al-title">♪ SOUND LAB</span><span class="al-warmth" data-al-warmth>90% H</span></div><button type="button" class="al-btn" data-al-close>✕ Close (Esc)</button></header><div class="al-transport"><button type="button" class="al-btn" data-al-play>▶ Play</button><label class="al-vol-wrap">VOL<input class="al-vol" data-al-vol type="range" min="0" max="100" value="65"><span data-al-vol-txt>65%</span></label></div><canvas class="al-scope" data-al-scope></canvas><div class="al-sec">SOUNDSCAPE PRESETS</div><div class="al-presets">${PRESETS.map((p) => `<button type="button" class="al-pill" data-al-preset="${p.id}"><strong>${p.label}</strong><span>${p.hint}</span></button>`).join('')}</div><div class="al-sec">TACTILE CUES</div><div class="al-cues">${CUES.map((c) => `<button type="button" class="al-cue" data-al-cue="${c.id}"><span>${c.glyph}</span>${c.label}</button>`).join('')}</div>`;
    document.body.appendChild(el);
    const playBtn = el.querySelector<HTMLButtonElement>('[data-al-play]')!;
    this.ui = { el, playBtn, warmthEl: el.querySelector<HTMLElement>('[data-al-warmth]')!, canvas: el.querySelector<HTMLCanvasElement>('[data-al-scope]')! };
    const vol = el.querySelector<HTMLInputElement>('[data-al-vol]')!, volTxt = el.querySelector<HTMLElement>('[data-al-vol-txt]')!;
    el.querySelector<HTMLButtonElement>('[data-al-close]')!.onclick = () => this.hide();
    playBtn.onclick = () => (this.st.playing ? this.stopAudio() : this.startAudio());
    vol.oninput = () => {
      this.st.volume = clamp(Number(vol.value) / 100, 0, 1); volTxt.textContent = `${Math.round(this.st.volume * 100)}%`;
      if (this.g) this.g.master.gain.setTargetAtTime(this.st.volume * 0.34, this.g.ctx.currentTime, 0.05);
    };
    el.querySelectorAll<HTMLButtonElement>('[data-al-preset]').forEach((b) => { const id = b.dataset.alPreset as SoundscapePresetId; this.presetBtns.set(id, b); b.onclick = () => { this.setPreset(id); if (!this.st.playing) this.startAudio(); }; });
    el.querySelectorAll<HTMLButtonElement>('[data-al-cue]').forEach((b) => { const id = b.dataset.alCue as TactileCueId; this.cueBtns.set(id, b); b.onclick = () => this.playCue(id); });
    if (typeof window !== 'undefined') window.addEventListener('keydown', this.onKeyBound);
    this.syncUi();
  }

  isOpen(): boolean { return this.st.open; }
  isPlaying(): boolean { return this.st.playing; }
  getPreset(): SoundscapePresetId { return this.st.preset; }
  toggle(): void { if (this.st.open) this.hide(); else this.show(); }
  setWarmthPct(pct: number): void { this.st.warmthPct = clamp(pct, 0, 100); this.applyWarmthFilter(); this.syncUi(); }

  show(): void {
    if (this.st.open) return;
    this.st.open = true; this.st.warmthPct = clamp(this.cb.getWarmthPct(), 0, 100);
    if (this.ui) this.ui.el.hidden = false;
    this.applyWarmthFilter(); this.syncUi(); this.startVis(); this.cb.onStateChange?.();
  }
  hide(): void {
    if (!this.st.open) return;
    this.st.open = false; if (this.ui) this.ui.el.hidden = true;
    this.stopVis(); this.cb.onStateChange?.();
  }
  setPreset(id: SoundscapePresetId): void {
    const changed = this.st.preset !== id; this.st.preset = id;
    if (this.st.playing) {
      this.buildBed(id); this.applyWarmthFilter();
      if (this.g) { const t = this.g.ctx.currentTime; this.g.bed.gain.setValueAtTime(0.001, t); this.g.bed.gain.setTargetAtTime(0.85, t, 0.14); }
    }
    this.syncUi(); if (changed) this.cb.onStateChange?.();
  }
  playCue(id: TactileCueId): void {
    this.st.cuePulse = 1;
    const btn = this.cueBtns.get(id);
    if (btn && typeof window !== 'undefined') { btn.classList.add('is-hit'); this.hitTimers.push(window.setTimeout(() => btn.classList.remove('is-hit'), 240)); }
    const g = this.ensureAudio();
    if (!g) return;
    if (g.ctx.state === 'suspended') void g.ctx.resume();
    this.synthCue(id, g.ctx, g.cue, this.st.warmthPct / 100, g.noise);
  }
  stopAudio(): void {
    const wasPlaying = this.st.playing; this.st.playing = false;
    if (this.g) { this.g.bed.gain.cancelScheduledValues(this.g.ctx.currentTime); this.g.bed.gain.setTargetAtTime(0.0001, this.g.ctx.currentTime, 0.12); }
    this.clearBed(); this.syncUi(); if (wasPlaying) this.cb.onStateChange?.();
  }
  dispose(): void {
    this.stopVis(); this.clearBed(); this.st.playing = this.st.open = false;
    if (typeof window !== 'undefined') { for (const t of this.hitTimers) window.clearTimeout(t); window.removeEventListener('keydown', this.onKeyBound); }
    this.hitTimers = [];
    if (this.g) { void this.g.ctx.close(); this.g = null; }
    this.ui?.el.remove();
  }

  private startAudio(): void {
    this.st.playing = true;
    const g = this.ensureAudio();
    if (g) {
      if (g.ctx.state === 'suspended') void g.ctx.resume();
      this.buildBed(this.st.preset); this.applyWarmthFilter();
      g.bed.gain.cancelScheduledValues(g.ctx.currentTime); g.bed.gain.setTargetAtTime(0.85, g.ctx.currentTime, 0.35);
    }
    this.syncUi(); this.cb.onStateChange?.();
  }

  private ensureAudio(): AudioGraph | null {
    if (this.g) return this.g;
    if (typeof window === 'undefined') return null;
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    const ctx = new Ctor(), master = ctx.createGain(), bed = ctx.createGain(), cue = ctx.createGain(), wet = ctx.createGain();
    const filter = ctx.createBiquadFilter(), dL = ctx.createDelay(1), dR = ctx.createDelay(1), fbL = ctx.createGain(), fbR = ctx.createGain(), merge = ctx.createChannelMerger(2);
    master.gain.value = this.st.volume * 0.34; bed.gain.value = 0.0001; cue.gain.value = 0.92; wet.gain.value = 0.42;
    filter.type = 'lowpass'; filter.frequency.value = 1100; dL.delayTime.value = 0.29; dR.delayTime.value = 0.43; fbL.gain.value = fbR.gain.value = 0.34;
    bed.connect(filter); filter.connect(master); cue.connect(master); filter.connect(dL); filter.connect(dR); cue.connect(dL); cue.connect(dR);
    dL.connect(fbL); fbL.connect(dR); dR.connect(fbR); fbR.connect(dL); dL.connect(merge, 0, 0); dR.connect(merge, 0, 1); merge.connect(wet); wet.connect(master);
    let analyser: AnalyserNode | null = null, wave: Uint8Array<ArrayBuffer> | null = null;
    if (typeof ctx.createAnalyser === 'function') {
      analyser = ctx.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.8;
      master.connect(analyser); analyser.connect(ctx.destination); wave = new Uint8Array(new ArrayBuffer(analyser.fftSize));
    } else { master.connect(ctx.destination); }
    const len = Math.floor(ctx.sampleRate * 2.5), noise = ctx.createBuffer(1, len, ctx.sampleRate), ch = noise.getChannelData(0);
    for (let i = 0, b0 = 0, b1 = 0, b2 = 0; i < len; i += 1) {
      const w = Math.random() * 2 - 1; b0 = 0.997 * b0 + w * 0.029; b1 = 0.985 * b1 + w * 0.032; b2 = 0.95 * b2 + w * 0.048;
      ch[i] = clamp((b0 + b1 + b2 + w * 0.06) * 2.4, -1, 1);
    }
    return (this.g = { ctx, master, bed, cue, filter, wet, analyser, wave, noise });
  }

  private applyWarmthFilter(): void {
    if (!this.g) return;
    const m = PRESETS.find((p) => p.id === this.st.preset) ?? PRESETS[1], now = this.g.ctx.currentTime, w = this.st.warmthPct / 100;
    this.g.filter.frequency.setTargetAtTime(clamp(m.cutBase + w * m.cutSpan, 180, 12000), now, 0.28);
    this.g.filter.Q.setTargetAtTime(m.q, now, 0.28); this.g.wet.gain.setTargetAtTime(m.wet, now, 0.35);
    this.bedWarmth?.(w, now);
  }
  private clearBed(): void {
    for (const s of this.bedSources) { try { s.stop(); } catch { /* noop */ } }
    for (const n of this.bedNodes) { try { n.disconnect(); } catch { /* noop */ } }
    this.bedSources = []; this.bedNodes = []; this.bedWarmth = null;
  }

  private ensureJadeBuffers(g: AudioGraph): { clock: AudioBuffer; revSand: AudioBuffer } {
    if (g.jadeClock && g.revSand) return { clock: g.jadeClock, revSand: g.revSand };
    const { ctx } = g, sr = ctx.sampleRate, len = Math.floor(sr * 3.6);
    const clock = ctx.createBuffer(1, len, sr), cData = clock.getChannelData(0);
    ([587.33, 880, 1318.51, 739.99, 1108.73, 1661.22] as const).forEach((f, idx) => {
      const start = Math.floor(idx * 0.6 * sr), span = Math.min(Math.floor(0.32 * sr), len - start), acc = idx % 2 === 0 ? 1 : 0.68;
      for (let i = 0; i < span; i += 1) {
        const t = i / sr, atk = Math.min(1, i / (sr * 0.0015)), rel = Math.min(1, (span - i) / (sr * 0.01));
        const tick = (Math.random() * 2 - 1) * Math.exp(-t * 360) * 0.22;
        const bell = (Math.sin(6.2831853 * f * t) * Math.exp(-t * 14) * 0.52 + Math.sin(6.2831853 * f * 2 * t) * Math.exp(-t * 28) * 0.18 + Math.sin(6.2831853 * f * 2.996 * t) * Math.exp(-t * 42) * 0.08) * atk;
        cData[start + i] = clamp(cData[start + i] + (tick + bell) * acc * rel, -1, 1);
      }
    });
    const revSand = ctx.createBuffer(1, len, sr), sData = revSand.getChannelData(0);
    for (let i = 0, b0 = 0, b1 = 0; i < len; i += 1) {
      const w = Math.random() * 2 - 1; b0 = 0.92 * b0 + w * 0.08; b1 = 0.65 * b1 + (w - b0) * 0.35;
      const p = ((i / len) + 0.5) % 1, env = p < 0.93 ? Math.pow(p / 0.93, 2.7) : (1 - p) / 0.07;
      sData[i] = clamp(b1 * env * 1.9, -1, 1);
    }
    g.jadeClock = clock; g.revSand = revSand;
    return { clock, revSand };
  }

  private buildBed(id: SoundscapePresetId): void {
    this.clearBed();
    if (!this.g) return;
    const { ctx, bed, filter, noise: noiseBuf } = this.g;
    const osc = (freq: number, type: OscillatorType, gain: number, dest: AudioNode = bed, detune = 0): OscillatorNode => {
      const o = ctx.createOscillator(), gn = ctx.createGain();
      o.type = type; o.frequency.value = freq; o.detune.value = detune; gn.gain.value = gain; o.connect(gn); gn.connect(dest); o.start();
      this.bedSources.push(o); this.bedNodes.push(o, gn); return o;
    };
    const lfo = (hz: number, depth: number, target: AudioParam): void => {
      const o = ctx.createOscillator(), gn = ctx.createGain();
      o.frequency.value = hz; gn.gain.value = depth; o.connect(gn); gn.connect(target); o.start(); this.bedSources.push(o); this.bedNodes.push(o, gn);
    };
    const noise = (bpHz: number, q: number, gain: number, dest: AudioNode = bed, buf: AudioBuffer = noiseBuf): BiquadFilterNode => {
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gn = ctx.createGain();
      src.buffer = buf; src.loop = true; f.type = 'bandpass'; f.frequency.value = bpHz; f.Q.value = q; gn.gain.value = gain;
      src.connect(f); f.connect(gn); gn.connect(dest); src.start(); this.bedSources.push(src); this.bedNodes.push(src, f, gn); return f;
    };
    if (id === 'zeiss_silence') {
      osc(55, 'sine', 0.16); osc(110.12, 'sine', 0.036); noise(250, 0.85, 0.042);
      const shim = ctx.createGain(); shim.gain.value = 0.55; shim.connect(bed); this.bedNodes.push(shim);
      osc(1760, 'sine', 0.012, shim); osc(2637, 'sine', 0.007, shim); lfo(0.11, 0.4, shim.gain);
    } else if (id === 'lydian_memory') {
      ([73.42, 110, 164.81, 185, 207.65] as const).forEach((f, i) => { osc(f, 'sine', 0.17 / (1 + i * 0.28), bed, -5); osc(f, i < 2 ? 'triangle' : 'sine', 0.075 / (1 + i * 0.25), bed, 5.5); });
      lfo(0.085, 135, filter.frequency);
    } else if (id === 'dune_wind_organ') {
      osc(65.41, 'sine', 0.22); osc(65.41, 'sawtooth', 0.052, bed, -4); osc(98, 'triangle', 0.13); osc(98.24, 'sine', 0.085);
      lfo(0.065, 185, noise(360, 5.4, 0.24).frequency); noise(1520, 1.5, 0.046);
    } else if (id === 'syzygy_metallic') {
      const c1 = osc(146.83, 'sine', 0.14), c2 = osc(220.42, 'sine', 0.1); osc(329.18, 'sine', 0.07); osc(881.4, 'sine', 0.016);
      const m1 = ctx.createOscillator(), mg1 = ctx.createGain(), m2 = ctx.createOscillator(), mg2 = ctx.createGain();
      m1.frequency.value = 404.6; mg1.gain.value = 48; m1.connect(mg1); mg1.connect(c1.frequency); m1.start();
      m2.frequency.value = 311.7; mg2.gain.value = 62; m2.connect(mg2); mg2.connect(c2.frequency); m2.start();
      lfo(0.13, 28, mg1.gain); this.bedSources.push(m1, m2); this.bedNodes.push(m1, mg1, m2, mg2);
    } else if (id === 'robed_vigil_choir') {
      const src = ctx.createGain(); src.gain.value = 0.55; this.bedNodes.push(src); osc(55, 'sine', 0.11);
      ([110, 164.81, 246.94] as const).forEach((f, i) => { osc(f, 'sawtooth', 0.12 / (1 + i * 0.22), src, -4.5); osc(f, 'sawtooth', 0.11 / (1 + i * 0.22), src, 4.5); });
      for (const [hz, q, lv, lfoHz, depth] of [[380, 6.2, 0.62, 0.06, 48], [880, 7.4, 0.42, 0.052, 95]] as const) {
        const f = ctx.createBiquadFilter(), gn = ctx.createGain(); f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = q; gn.gain.value = lv;
        src.connect(f); f.connect(gn); gn.connect(bed); lfo(lfoHz, depth, f.frequency); this.bedNodes.push(f, gn);
      }
    } else if (id === 'chrono_jade_horology') {
      const { clock, revSand } = this.ensureJadeBuffers(this.g);
      osc(73.42, 'sine', 0.12); osc(110, 'sine', 0.085); osc(164.81, 'triangle', 0.036, bed, -4); osc(220, 'sine', 0.042, bed, 4.5);
      const shim = ctx.createGain(), cSrc = ctx.createBufferSource(), cG = ctx.createGain();
      shim.gain.value = 0.62; shim.connect(bed); this.bedNodes.push(shim, cSrc, cG);
      osc(329.63, 'sine', 0.036, shim); osc(415.3, 'sine', 0.022, shim, -3); osc(739.99, 'sine', 0.013, shim, 3.5);
      lfo(0.11, 0.22, shim.gain);
      cSrc.buffer = clock; cSrc.loop = true; cG.gain.value = 0.21; cSrc.connect(cG); cG.connect(bed); cSrc.start(); this.bedSources.push(cSrc);
      lfo(0.09, 580, noise(1950, 2.4, 0.15, bed, revSand).frequency);
      this.bedWarmth = (w, now) => { shim.gain.setTargetAtTime(0.28 + w * 0.48, now, 0.3); };
    } else {
      osc(61.74, 'sine', 0.21); osc(123.47, 'sine', 0.11); osc(123.62, 'sine', 0.055);
      const warmG = ctx.createGain(), silverG = ctx.createGain();
      warmG.gain.value = 0.85; silverG.gain.value = 0.52; warmG.connect(bed); silverG.connect(bed); this.bedNodes.push(warmG, silverG);
      osc(185, 'triangle', 0.072, warmG, -3); osc(246.94, 'sine', 0.062, warmG, 3.5); osc(293.66, 'sine', 0.044, warmG);
      noise(420, 2.2, 0.04, warmG);
      ([[493.88, 494.34, 0.044], [739.99, 740.62, 0.032], [1479.98, 1480.84, 0.016]] as const).forEach(([a, b, lv]) => {
        osc(a, 'sine', lv, silverG); osc(b, 'sine', lv * 0.92, silverG);
      });
      osc(2219.97, 'sine', 0.008, silverG);
      this.bedWarmth = (w, now) => {
        const spare = clamp((w - 0.18) / 0.72, 0, 1);
        warmG.gain.setTargetAtTime(0.1 + spare * 0.9, now, 0.3);
        silverG.gain.setTargetAtTime(0.42 + (1 - spare) * 0.68, now, 0.3);
      };
    }
  }

  private synthCue(id: TactileCueId, ctx: AudioContext, dest: AudioNode, w: number, noiseBuf: AudioBuffer): void {
    const now = ctx.currentTime;
    const tone = (type: OscillatorType, f0: number, f1: number, t0: number, atk: number, dur: number, amp: number, bpHz?: number): void => {
      const o = ctx.createOscillator(), gn = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(f0, t0); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur * 0.85);
      gn.gain.setValueAtTime(0.0001, t0); gn.gain.linearRampToValueAtTime(amp, t0 + atk); gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      if (bpHz) { const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = bpHz; bp.Q.value = 3; o.connect(bp); bp.connect(gn); } else { o.connect(gn); }
      gn.connect(dest); o.start(t0); o.stop(t0 + dur + 0.05);
    };
    if (id === 'aperture_unseal') { tone('sawtooth', 88, 174, now, 0.16, 1.15, 0.14, 380); tone('sine', 2160, 1940, now + 0.04, 0.005, 0.06, 0.09); }
    else if (id === 'relativistic_flare') { tone('sine', 52, 116, now, 1.1, 2.5, 0.24); tone('triangle', 329.6, 659.2, now + 0.7, 0.55, 1.8, 0.12); }
    else if (id === 'memory_pulse') { (w > 0.45 ? [293.66, 440, 554.37, 739.99] : [293.66, 392, 523.25, 659.25]).forEach((f, i) => tone(i % 2 ? 'triangle' : 'sine', f * 0.994, f, now + i * 0.05, 0.09, 1.9 + i * 0.2, 0.12 / (i + 1))); }
    else if (id === 'prune_dissolve') { const b = 370 + w * 70; [b, b * 0.749, b * 0.5].forEach((f, i) => tone('sine', f, f * 0.87, now + i * 0.13, 0.14, 1.95, 0.11)); }
    else if (id === 'sibling_ping') { tone('sine', 587.33, 587.33, now, 0.012, 0.75, 0.16); tone('sine', 880, 880, now + 0.12, 0.012, 0.95, 0.14); tone('triangle', 1760, 1760, now + 0.12, 0.01, 0.45, 0.035); }
    else if (id === 'reticle_lock') { tone('triangle', 1320, 1240, now, 0.004, 0.04, 0.16, 1400); tone('sine', 1980, 2060, now + 0.06, 0.004, 0.075, 0.15); }
    else if (id === 'choir_bell_ring') {
      ([[293.66, 0, 0.008, 3.6, 0.16], [440, 0.004, 0.01, 3.3, 0.11], [587.33, 0.002, 0.007, 3.15, 0.068], [588.15, 0.002, 0.009, 3.1, 0.048], [739.99, 0.006, 0.008, 2.9, 0.082], [830.61, 0.01, 0.012, 2.65, 0.056]] as const)
        .forEach(([f, dt, atk, dur, amp]) => tone('sine', f, f, now + dt, atk, dur, amp));
      tone('triangle', 1108.73, 1108.73, now + 0.008, 0.008, 2.35, 0.036, 1200);
      tone('sine', 1760, 1756, now, 0.003, 0.34, 0.055); tone('sine', 2959.96, 2948, now, 0.002, 0.16, 0.036);
    } else {
      tone('triangle', 1480, 420, now, 0.003, 0.048, 0.14, 1120); tone('sine', 124, 44, now + 0.01, 0.008, 0.34, 0.22);
      const hiss = ctx.createBufferSource(), hf = ctx.createBiquadFilter(), hg = ctx.createGain();
      hiss.buffer = noiseBuf; hiss.loop = true; hf.type = 'bandpass'; hf.Q.value = 2.3;
      hf.frequency.setValueAtTime(2250, now + 0.02); hf.frequency.exponentialRampToValueAtTime(240, now + 1.12);
      hg.gain.setValueAtTime(0.0001, now + 0.02); hg.gain.linearRampToValueAtTime(0.2, now + 0.08); hg.gain.exponentialRampToValueAtTime(0.0001, now + 1.18);
      hiss.connect(hf); hf.connect(hg); hg.connect(dest); hiss.start(now + 0.02); hiss.stop(now + 1.24);
      tone('sine', 880, 830, now + 0.06, 0.08, 1.45, 0.02);
      ([[0.62, 60, 46, 0.22, 0.16, 52, 42, 0.14], [1.48, 54, 41, 0.15, 0.2, 46, 37, 0.095], [2.6, 48, 35, 0.085, 0.25, 41, 32, 0.045]] as const)
        .forEach(([t, f0, f1, a1, gap, g0, g1, a2]) => { tone('sine', f0, f1, now + t, 0.022, 0.24, a1); tone('sine', g0, g1, now + t + gap, 0.026, 0.28, a2); });
    }
  }

  private startVis(): void {
    if (this.st.rafId || typeof requestAnimationFrame !== 'function') return;
    const tick = (): void => { if (!this.st.open) { this.st.rafId = 0; return; } this.drawScope(); this.st.rafId = requestAnimationFrame(tick); };
    this.st.rafId = requestAnimationFrame(tick);
  }
  private stopVis(): void { if (this.st.rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this.st.rafId); this.st.rafId = 0; }

  private drawScope(): void {
    const c = this.ui?.canvas, ctx2d = c?.getContext('2d');
    if (!c || !ctx2d) return;
    const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    const cw = Math.max(200, Math.floor(c.clientWidth || 360)), ch = Math.max(40, Math.floor(c.clientHeight || 50));
    if (c.width !== cw * dpr || c.height !== ch * dpr) { c.width = cw * dpr; c.height = ch * dpr; }
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0); ctx2d.clearRect(0, 0, cw, ch);
    const w = this.st.warmthPct / 100, r = Math.round(132 + w * 107), gr = Math.round(190 + w * 2), b = Math.round(244 - w * 120);
    this.st.cuePulse = Math.max(0, this.st.cuePulse * 0.9);
    ctx2d.strokeStyle = `rgba(${r},${gr},${b},0.16)`; ctx2d.lineWidth = 1; ctx2d.beginPath(); ctx2d.moveTo(0, ch / 2); ctx2d.lineTo(cw, ch / 2); ctx2d.stroke();
    ctx2d.strokeStyle = `rgba(${r},${gr},${b},${0.55 + this.st.cuePulse * 0.45})`; ctx2d.lineWidth = 1.4 + this.st.cuePulse * 1.4; ctx2d.beginPath();
    if (this.g?.analyser && this.g.wave) {
      this.g.analyser.getByteTimeDomainData(this.g.wave);
      for (let i = 0, n = this.g.wave.length; i < n; i += 1) { const x = (i / (n - 1)) * cw, y = ch / 2 + ((this.g.wave[i] - 128) / 128) * (ch * 0.44); if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y); }
    } else {
      const ph = Date.now() * 0.015, amp = this.st.cuePulse * 10 + (this.st.playing ? 2.5 : 0);
      for (let i = 0; i <= 48; i += 1) { const t = i / 48, y = ch / 2 + Math.sin(t * Math.PI * 6 + ph) * (amp * Math.sin(t * Math.PI)); if (i === 0) ctx2d.moveTo(t * cw, y); else ctx2d.lineTo(t * cw, y); }
    }
    ctx2d.stroke();
  }
  private syncUi(): void {
    const pct = Math.round(this.st.warmthPct);
    if (this.ui) {
      this.ui.warmthEl.textContent = `${pct}% H`; this.ui.warmthEl.classList.toggle('is-cold', pct <= 36);
      this.ui.playBtn.textContent = this.st.playing ? '❚❚ Mute' : '▶ Play'; this.ui.playBtn.classList.toggle('is-on', this.st.playing);
    }
    this.presetBtns.forEach((btn, id) => { btn.classList.toggle('is-active', id === this.st.preset); btn.setAttribute('aria-pressed', String(id === this.st.preset)); });
  }
}
