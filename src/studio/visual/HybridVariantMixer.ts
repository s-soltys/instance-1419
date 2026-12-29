import { DREAM_ATMOSPHERE_FX, DREAM_LIGHT_MOODS, DREAM_PRISM_MODES, EERIE_FILTERS, findStage } from './catalog';
import { VISUAL_THEME_PACKS, type VisualThemePack, type VisualThemePackId } from './VisualThemePacks';
import type { DreamAtmosphereFxId } from './models/dreamAtmosphereFx';
import type { DreamLightMoodId, DreamPrismFoldMode, EerieFilterId, VariantKey } from './types';
import { addFreeformFeedback } from '../shared/DirectorFeedbackStore';
import {
  MINIGAME_LAYOUT_SHELLS, MINIGAME_OPTICAL_GRADES,
  type MinigameLayoutShellId, type MinigameOpticalGradeId, type MinigameViewChoice,
} from '../minigames/views/minigameViewCatalog';
import { GAMEPLAY_MODES, type GameplayModeId } from '../minigames/views/MinigameGameplayLab';

export interface HybridMixSelection {
  name: string;
  basePackId: VisualThemePackId;
  titleVariant: VariantKey;
  dreamBiomeVariant: VariantKey;
  dreamFilter: EerieFilterId;
  dreamAtmosphere: DreamAtmosphereFxId;
  lightMood: DreamLightMoodId;
  prismFold: DreamPrismFoldMode;
  warmthPct: number;
  robedFiguresOn: boolean;
  minigameChoice: MinigameViewChoice;
  minigameShell: MinigameLayoutShellId;
  minigameGrade: MinigameOpticalGradeId;
  gameplayMode: GameplayModeId;
  note: string;
}

export interface HybridVariantMixerCallbacks {
  getCurrentMix: () => Partial<HybridMixSelection>;
  onPreviewLive: (mix: HybridMixSelection) => void;
  onSavedToFeedback: () => void;
}

const CSS_ID = 'i1419-hybrid-mixer-css';
const SAVE_LABEL = '📝 Save Mix to Director Feedback Export';
const WARMTH_BANDS = [28, 36, 54, 68, 74, 84, 90] as const;
const MG_CHOICES: ReadonlyArray<{ id: MinigameViewChoice; label: string }> = [
  { id: '0', label: '0 · Live' }, { id: 'a', label: 'A · Layout' },
  { id: 'b', label: 'B · 3D I' }, { id: 'c', label: 'C · 3D II' }, { id: 'd', label: 'D · 2D Lab' },
];
const FIELD_KEYS: ReadonlyArray<Exclude<keyof HybridMixSelection, 'basePackId' | 'minigameChoice'>> = [
  'name', 'titleVariant', 'dreamBiomeVariant', 'robedFiguresOn', 'dreamFilter', 'dreamAtmosphere',
  'lightMood', 'prismFold', 'warmthPct', 'minigameShell', 'minigameGrade', 'gameplayMode', 'note',
];

const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const pickOne = <T>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];
const clampWarmth = (v: number): number => Math.max(18, Math.min(100, Math.round(Number.isFinite(v) ? v : 90)));

function packToMix(p: VisualThemePack, keep?: { robedFiguresOn: boolean; note: string }): HybridMixSelection {
  return {
    name: `${p.shortName} Custom`, basePackId: p.id,
    titleVariant: p.stagePicks.title, dreamBiomeVariant: p.stagePicks.dream_hub,
    dreamFilter: p.dreamFilter, dreamAtmosphere: p.dreamAtmosphere, lightMood: p.lightMood,
    prismFold: p.lens, warmthPct: clampWarmth(p.warmth), robedFiguresOn: keep?.robedFiguresOn ?? false,
    minigameChoice: p.minigamePack.choice, minigameShell: p.minigamePack.shell,
    minigameGrade: p.minigamePack.grade, gameplayMode: p.minigamePack.gameplayMode, note: keep?.note ?? '',
  };
}

function buildMinigameLink(m: HybridMixSelection): string {
  return `?${new URLSearchParams({
    minigamestudio: '1', view: m.minigameChoice, shell: m.minigameShell, grade: m.minigameGrade, gmode: m.gameplayMode,
  }).toString()}`;
}

function buildVisualDeepLink(m: HybridMixSelection): string {
  const p = new URLSearchParams({
    visualstudio: '1', stage: 'dream_hub', variant: m.dreamBiomeVariant, filter: m.dreamFilter, warmth: String(m.warmthPct),
  });
  if (m.dreamAtmosphere !== 'none') p.set('fx', m.dreamAtmosphere);
  if (m.lightMood !== 'default') p.set('mood', m.lightMood);
  if (m.prismFold > 0) p.set('prism', String(m.prismFold));
  return `?${p.toString()}`;
}

function ensureStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(CSS_ID)) return;
  const s = document.createElement('style');
  s.id = CSS_ID;
  s.textContent = `
    .hm-backdrop{position:fixed;inset:0;z-index:9360;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(3,5,11,.80);backdrop-filter:blur(10px)}
    .hm-backdrop[hidden]{display:none!important}
    .hm-sheet{width:min(1120px,100%);max-height:94vh;display:flex;flex-direction:column;background:rgba(7,10,18,.95);backdrop-filter:blur(18px);border:1px solid #f4b770;border-radius:8px;box-shadow:0 32px 96px rgba(0,0,0,.84);color:#e8f1fa;font-family:system-ui,-apple-system,sans-serif;overflow:hidden}
    .hm-head,.hm-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:9px 16px}
    .hm-head{border-bottom:1px solid rgba(244,183,112,.26);background:rgba(12,18,30,.92)}
    .hm-head small,.hm-sec,.hm-quick-lbl{font:600 9.5px ui-monospace,monospace;letter-spacing:.15em;text-transform:uppercase;color:#f4b770}
    .hm-head h2{margin:2px 0 0;font:400 17px/1.2 Georgia,serif;color:#fff7e8}
    .hm-quick{display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:8px 16px;border-bottom:1px solid rgba(182,218,254,.14);background:rgba(10,15,26,.74)}
    .hm-quick-lbl{color:#9fc4e6;margin-right:2px}
    .hm-pack-dot{width:8px;height:8px;border-radius:50%;display:inline-block;border:1px solid rgba(255,255,255,.35)}
    .hm-body{flex:1;min-height:0;overflow-y:auto;padding:11px 16px;display:grid;grid-template-columns:1fr 1fr;gap:14px}
    @media (max-width:820px){.hm-body{grid-template-columns:1fr}}
    .hm-col,.hm-field{display:flex;flex-direction:column}
    .hm-col{gap:10px}
    .hm-field{gap:4px}
    .hm-sec{padding-bottom:4px;border-bottom:1px solid rgba(244,183,112,.22)}
    .hm-field label{display:flex;align-items:center;justify-content:space-between;font:600 10.5px ui-monospace,monospace;letter-spacing:.06em;color:#b8d1ea}
    .hm-field label em{font-style:normal;color:#f4b770}
    .hm-input,.hm-select,.hm-note{width:100%;box-sizing:border-box;padding:7px 9px;background:rgba(4,7,14,.92);border:1px solid rgba(182,218,254,.24);border-radius:4px;color:#f4eee2;font:400 12.5px/1.35 system-ui,-apple-system,sans-serif}
    .hm-input:focus,.hm-select:focus,.hm-note:focus{outline:none;border-color:#f4b770}
    .hm-note{min-height:92px;resize:vertical}
    .hm-check{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 10px;background:rgba(14,22,36,.65);border:1px solid rgba(182,218,254,.2);border-radius:4px;cursor:pointer;font-size:12px;color:#d8e8f8}
    .hm-check span{display:flex;align-items:center;gap:8px}
    .hm-check input,.hm-range{accent-color:#f4b770;cursor:pointer}
    .hm-check input{width:15px;height:15px}
    .hm-check b{font:600 10px ui-monospace,monospace;letter-spacing:.08em;padding:2px 6px;border-radius:3px;background:rgba(182,218,254,.12);color:#9fc4e6}
    .hm-check b.is-on{background:rgba(244,183,112,.22);color:#f4b770}
    .hm-range{width:100%}
    .hm-choices{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
    .hm-summary{padding:8px 10px;border-radius:4px;background:rgba(12,20,34,.75);border:1px solid rgba(182,218,254,.16);border-left:2px solid #f4b770;font:500 10.5px/1.45 ui-monospace,monospace;color:#a9cde8;word-break:break-word}
    .hm-foot{border-top:1px solid rgba(244,183,112,.24);background:rgba(6,9,17,.96)}
    .hm-foot-grp{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
    .hm-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 10px;border-radius:4px;border:1px solid rgba(182,218,254,.24);background:rgba(8,14,24,.9);color:#cde0f2;font:600 11px/1.2 ui-monospace,monospace;letter-spacing:.04em;cursor:pointer;text-decoration:none;transition:border-color .14s,background .14s,color .14s}
    .hm-btn:hover,.hm-btn[aria-pressed='true'],.hm-btn.is-gold{border-color:#f4b770;color:#fff8ea}
    .hm-btn[aria-pressed='true'],.hm-btn.is-gold{background:rgba(244,183,112,.22)}
    .hm-btn.is-mint{background:rgba(139,233,192,.16);border-color:#8be9c0;color:#e8fff5}
  `;
  document.head.appendChild(s);
}

/**
 * Phase 2 Cherry-Picking & Custom Hybrid Variant Mixer modal for ?visualstudio=1.
 * Blends elements across all curated variants, previews LIVE on WebGL, and saves to DirectorFeedbackStore.
 */
export class HybridVariantMixer {
  private readonly el: HTMLElement;
  private mix: HybridMixSelection;
  private open = false;
  private saveTimer: number | null = null;
  private readonly titleVariants = findStage('title').variants;
  private readonly dreamVariants = findStage('dream_hub').variants;
  private readonly onKeyBound = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.open) { e.preventDefault(); this.hide(); }
  };

  constructor(private readonly cb: HybridVariantMixerCallbacks) {
    ensureStyles();
    this.mix = packToMix(VISUAL_THEME_PACKS[0]);
    this.el = document.createElement('aside');
    this.el.className = 'hm-backdrop';
    this.el.hidden = true;
    this.el.innerHTML = this.renderTemplate();
    this.el.addEventListener('click', (e) => { if (e.target === this.el) this.hide(); });
    document.body.appendChild(this.el);
    this.bindEvents();
    this.syncControls();
    window.addEventListener('keydown', this.onKeyBound);
  }

  isOpen(): boolean { return this.open; }
  hide(): void { this.open = false; this.el.hidden = true; }
  toggle(): void { if (this.open) this.hide(); else this.show(); }

  show(): void {
    this.applyPartial(this.cb.getCurrentMix());
    this.open = true;
    this.el.hidden = false;
    this.syncControls();
  }

  dispose(): void {
    if (this.saveTimer !== null) { window.clearTimeout(this.saveTimer); this.saveTimer = null; }
    window.removeEventListener('keydown', this.onKeyBound);
    this.el.remove();
  }

  private renderTemplate(): string {
    const sel = (id: string, key: string, label: string, items: ReadonlyArray<{ value: string; label: string }>) =>
      `<div class="hm-field"><label for="${id}">${label}</label><select id="${id}" class="hm-select" data-hm="${key}">${items.map((o) => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join('')}</select></div>`;
    return `
      <div class="hm-sheet" role="dialog" aria-modal="true" aria-label="Hybrid Variant Mixer">
        <header class="hm-head">
          <div><small>PHASE 2 CHERRY-PICKING · CUSTOM HYBRID BLUEPRINT</small><h2>⚗ Hybrid Variant Mixer</h2></div>
          <button type="button" class="hm-btn" data-hm-close>Close (Esc)</button>
        </header>
        <div class="hm-quick">
          <span class="hm-quick-lbl">Quick Start:</span>
          ${VISUAL_THEME_PACKS.map((p) => `<button type="button" class="hm-btn" data-hm-pack="${p.id}" aria-pressed="false"><span class="hm-pack-dot" style="background:${p.swatch[0]}"></span>${esc(p.badge)} ${esc(p.shortName)}</button>`).join('')}
          <button type="button" class="hm-btn" data-hm-capture>◎ Capture Current Live Scene</button>
          <button type="button" class="hm-btn" data-hm-random>🎲 Randomize 0×A Mix</button>
        </div>
        <div class="hm-body">
          <section class="hm-col">
            <div class="hm-sec">Cosmos, Dream World &amp; Atmosphere</div>
            <div class="hm-field"><label for="hm-name">Mix Name</label><input id="hm-name" class="hm-input" type="text" data-hm="name" placeholder="e.g. Palomar Optics × Ink Monolith 0×A" /></div>
            ${sel('hm-title', 'titleVariant', 'Title / Cosmic Subject', this.titleVariants.map((v) => ({ value: v.key, label: `${v.badge} · ${v.name}` })))}
            ${sel('hm-biome', 'dreamBiomeVariant', 'Dream World Biome', this.dreamVariants.map((v) => ({ value: v.key, label: `${v.badge} · ${v.name}` })))}
            <label class="hm-check"><span><input type="checkbox" data-hm="robedFiguresOn" />Ambient Robed Silhouettes</span><b data-hm-robed-badge>OFF</b></label>
            ${sel('hm-filter', 'dreamFilter', 'Dream Shader', EERIE_FILTERS.map((f) => ({ value: f.id, label: f.label })))}
            ${sel('hm-atmos', 'dreamAtmosphere', '3D Phenomenon', DREAM_ATMOSPHERE_FX.map((f) => ({ value: f.id, label: f.label })))}
            ${sel('hm-mood', 'lightMood', 'Lighting Mood', DREAM_LIGHT_MOODS.map((m) => ({ value: m.id, label: m.label })))}
            ${sel('hm-lens', 'prismFold', 'Optical Lens', DREAM_PRISM_MODES.map((p) => ({ value: String(p.id), label: p.label })))}
            <div class="hm-field"><label for="hm-warmth">Warmth H% <em data-hm-warmth-val>90%</em></label><input id="hm-warmth" class="hm-range" type="range" min="18" max="100" step="1" data-hm="warmthPct" /></div>
          </section>
          <section class="hm-col">
            <div class="hm-sec">Minigames, Gameplay Feel &amp; Director Notes</div>
            <div class="hm-field"><label>View Choice</label><div class="hm-choices">${MG_CHOICES.map((c) => `<button type="button" class="hm-btn" data-hm-choice="${c.id}" aria-pressed="false">${esc(c.label)}</button>`).join('')}</div></div>
            ${sel('hm-shell', 'minigameShell', 'Layout Shell', MINIGAME_LAYOUT_SHELLS.map((s) => ({ value: s.id, label: `${s.badge} · ${s.label}` })))}
            ${sel('hm-grade', 'minigameGrade', 'GPU Optical Lens', MINIGAME_OPTICAL_GRADES.map((g) => ({ value: g.id, label: g.label })))}
            ${sel('hm-gmode', 'gameplayMode', 'Gameplay Loop', GAMEPLAY_MODES.map((g) => ({ value: g.id, label: `${g.badge} · ${g.label}` })))}
            <div class="hm-field"><label for="hm-note">Director Note</label><textarea id="hm-note" class="hm-note" data-hm="note" placeholder="Why these pieces belong together, balance tweaks, or transitions to keep..."></textarea></div>
            <div class="hm-summary" data-hm-summary></div>
          </section>
        </div>
        <footer class="hm-foot">
          <div class="hm-foot-grp">
            <button type="button" class="hm-btn is-gold" data-hm-preview>▶ Preview Live in Visual Studio</button>
            <a class="hm-btn" target="_blank" rel="noopener noreferrer" data-hm-mg-link>↗ Open Minigame Side in New Tab</a>
          </div>
          <button type="button" class="hm-btn is-mint" data-hm-save>${SAVE_LABEL}</button>
        </footer>
      </div>`;
  }

  private bindEvents(): void {
    const q = <T extends HTMLElement>(sel: string) => this.el.querySelector<T>(sel)!;
    q<HTMLButtonElement>('[data-hm-close]').onclick = () => this.hide();
    q<HTMLButtonElement>('[data-hm-capture]').onclick = () => { this.applyPartial(this.cb.getCurrentMix()); this.syncControls(); };
    q<HTMLButtonElement>('[data-hm-random]').onclick = () => { this.randomizeMix(); this.syncControls(); };
    q<HTMLButtonElement>('[data-hm-preview]').onclick = () => { this.cb.onPreviewLive({ ...this.mix }); this.hide(); };
    q<HTMLButtonElement>('[data-hm-save]').onclick = () => this.saveToFeedback();

    this.el.querySelectorAll<HTMLButtonElement>('[data-hm-pack]').forEach((b) => {
      b.onclick = () => {
        const pack = VISUAL_THEME_PACKS.find((p) => p.id === b.dataset.hmPack);
        if (!pack) return;
        this.mix = packToMix(pack, { robedFiguresOn: this.mix.robedFiguresOn, note: this.mix.note });
        this.syncControls();
      };
    });
    this.el.querySelectorAll<HTMLButtonElement>('[data-hm-choice]').forEach((b) => {
      b.onclick = () => { this.mix.minigameChoice = b.dataset.hmChoice as MinigameViewChoice; this.syncControls(); };
    });

    for (const key of FIELD_KEYS) {
      const el = q<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(`[data-hm="${key}"]`);
      el.addEventListener(el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input', () => {
        const rec = this.mix as unknown as Record<string, unknown>;
        if (key === 'robedFiguresOn') rec[key] = (el as HTMLInputElement).checked;
        else if (key === 'prismFold') rec[key] = Number(el.value) as DreamPrismFoldMode;
        else if (key === 'warmthPct') rec[key] = clampWarmth(Number(el.value));
        else rec[key] = el.value;
        this.syncControls();
      });
    }
  }

  private applyPartial(patch: Partial<HybridMixSelection>): void {
    const rec = this.mix as unknown as Record<string, unknown>;
    for (const [k, v] of Object.entries(patch)) {
      if (v === undefined || ((k === 'name' || k === 'note') && typeof v === 'string' && !v.trim())) continue;
      rec[k] = k === 'warmthPct' ? clampWarmth(Number(v)) : v;
    }
  }

  private randomizeMix(): void {
    const base = pickOne(VISUAL_THEME_PACKS), tv = pickOne(this.titleVariants), dv = pickOne(this.dreamVariants);
    this.mix = {
      name: `0×A Mix · ${base.shortName} (${tv.badge}/${dv.badge})`, basePackId: base.id,
      titleVariant: tv.key, dreamBiomeVariant: dv.key, dreamFilter: pickOne(EERIE_FILTERS).id,
      dreamAtmosphere: pickOne(DREAM_ATMOSPHERE_FX).id, lightMood: pickOne(DREAM_LIGHT_MOODS).id,
      prismFold: Math.random() < 0.55 ? 0 : pickOne(DREAM_PRISM_MODES).id, warmthPct: pickOne(WARMTH_BANDS),
      robedFiguresOn: Math.random() < 0.45, minigameChoice: pickOne(MG_CHOICES).id,
      minigameShell: pickOne(MINIGAME_LAYOUT_SHELLS).id, minigameGrade: pickOne(MINIGAME_OPTICAL_GRADES).id,
      gameplayMode: pickOne(GAMEPLAY_MODES).id, note: this.mix.note,
    };
  }

  private syncControls(): void {
    const m = this.mix;
    for (const key of FIELD_KEYS) {
      const el = this.el.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(`[data-hm="${key}"]`);
      if (!el) continue;
      if (key === 'robedFiguresOn') (el as HTMLInputElement).checked = m.robedFiguresOn;
      else if (el.value !== String(m[key])) el.value = String(m[key]);
    }
    const robedBadge = this.el.querySelector<HTMLElement>('[data-hm-robed-badge]')!;
    robedBadge.textContent = m.robedFiguresOn ? 'ON' : 'OFF';
    robedBadge.classList.toggle('is-on', m.robedFiguresOn);
    this.el.querySelector<HTMLElement>('[data-hm-warmth-val]')!.textContent = `${m.warmthPct}%`;
    this.el.querySelectorAll<HTMLButtonElement>('[data-hm-pack]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.hmPack === m.basePackId))
    );
    this.el.querySelectorAll<HTMLButtonElement>('[data-hm-choice]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.hmChoice === m.minigameChoice))
    );
    this.el.querySelector<HTMLAnchorElement>('[data-hm-mg-link]')!.href = buildMinigameLink(m);
    this.el.querySelector<HTMLElement>('[data-hm-summary]')!.textContent = this.formatStateSummary(m);
  }

  private formatStateSummary(m: HybridMixSelection): string {
    return [
      `Base:${m.basePackId}`, `Title:${m.titleVariant.toUpperCase()}`, `Dream:${m.dreamBiomeVariant.toUpperCase()}`,
      `Robed:${m.robedFiguresOn ? 'ON' : 'OFF'}`, `Shader:${m.dreamFilter}`, `Atmos:${m.dreamAtmosphere}`,
      `Light:${m.lightMood}`, `Lens:${m.prismFold}`, `Warmth:${m.warmthPct}%`,
      `MG:${m.minigameChoice.toUpperCase()}/${m.minigameShell}/${m.minigameGrade}/${m.gameplayMode}`,
    ].join(' · ');
  }

  private saveToFeedback(): void {
    const m = { ...this.mix };
    addFreeformFeedback({
      studio: 'visual', title: m.name.trim() || `Custom Hybrid (${m.basePackId})`,
      stateSummary: `${this.formatStateSummary(m)} · MGLink:${buildMinigameLink(m)}`,
      verdict: 'love', tags: ['Custom Hybrid', 'Combine w/ 0×A'],
      note: m.note.trim(), deepLink: buildVisualDeepLink(m),
    });
    const btn = this.el.querySelector<HTMLButtonElement>('[data-hm-save]')!;
    btn.textContent = '✓ Saved to Feedback Export!';
    if (this.saveTimer !== null) window.clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => { btn.textContent = SAVE_LABEL; this.saveTimer = null; }, 2200);
    this.cb.onSavedToFeedback();
  }
}
