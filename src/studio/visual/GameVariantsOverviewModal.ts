import {
  VISUAL_THEME_PACKS,
  type VisualThemePackId,
} from './VisualThemePacks';
import {
  countDirectorFeedback,
  loadDirectorLedger,
  type FeedbackVerdict,
} from '../shared/DirectorFeedbackStore';

export interface VariantsOverviewCallbacks {
  onStartGuided: (packId: VisualThemePackId, stepIdx?: number) => void;
  onPreviewPack: (packId: VisualThemePackId) => void;
  onOpenFeedbackDrawer: () => void;
  onDuelPack?: (packA: VisualThemePackId, packB: VisualThemePackId) => void;
}

const VERDICT_LABEL: Record<FeedbackVerdict, string> = {
  love: '★ LOVE',
  keep: '✓ KEEP',
  tweak: '~ TWEAK',
  cut: '✕ CUT',
};

const CSS_ID = 'i1419-variants-overview-css';

function ensureStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(CSS_ID)) return;
  const style = document.createElement('style');
  style.id = CSS_ID;
  style.textContent = `
    .vo-backdrop{position:fixed;inset:0;z-index:9350;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(3,6,13,.86);backdrop-filter:blur(12px)}
    .vo-backdrop[hidden]{display:none!important}
    .vo-sheet{width:min(1260px,100%);max-height:90vh;display:flex;flex-direction:column;background:linear-gradient(180deg,#0c1422,#060b14);border:1px solid rgba(239,189,124,.44);border-radius:8px;box-shadow:0 32px 96px rgba(0,0,0,.78);overflow:hidden;color:#e8f1fa;font-family:system-ui,-apple-system,sans-serif}
    .vo-head{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:14px 20px;border-bottom:1px solid rgba(239,189,124,.22);background:rgba(14,22,36,.95)}
    .vo-head small{display:block;font:600 10px ui-monospace,monospace;letter-spacing:.18em;color:#efbd7c;text-transform:uppercase}
    .vo-head h2{margin:3px 0 0;font:400 20px/1.2 Georgia,serif;color:#fff7e8}
    .vo-grid{padding:16px 20px;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:14px}
    .vo-card{display:flex;flex-direction:column;gap:9px;padding:14px 16px;background:rgba(4,8,16,.84);border:1px solid rgba(182,218,254,.18);border-radius:6px;transition:border-color .16s}
    .vo-card:hover{border-color:rgba(239,189,124,.56)}
    .vo-card-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
    .vo-swatch{display:inline-flex;align-items:center;gap:6px;font:700 11px ui-monospace,monospace;letter-spacing:.1em}
    .vo-dot{width:11px;height:11px;border-radius:50%;border:1px solid rgba(255,255,255,.35)}
    .vo-card h3{margin:0;font:400 17px/1.2 Georgia,serif;color:#fff6e4}
    .vo-card p{margin:0;font-size:12px;line-height:1.45;color:#bfd1e4}
    .vo-meta{display:grid;grid-template-columns:1fr 1fr;gap:5px 10px;padding:8px 10px;background:rgba(12,20,34,.75);border:1px solid rgba(182,218,254,.12);border-radius:4px;font:500 10.5px/1.38 ui-monospace,monospace;color:#9fc4e6}
    .vo-meta b{color:#f5d093;font-weight:600}
    .vo-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;padding-top:4px}
    .vo-badge{padding:2px 7px;border-radius:3px;font:600 10px ui-monospace,monospace;background:rgba(139,233,192,.14);color:#8be9c0;border:1px solid rgba(139,233,192,.35)}
  `;
  document.head.appendChild(style);
}

/**
 * Curated Full-Game Variants Casting Matrix Modal inside ?visualstudio=1.
 * Shows every cohesive Game Variant side-by-side with its shared visual language across
 * Cosmos, Sky Optics, Dream Worlds, Shaders, Phenomena, and Minigames + live review progress.
 */
export class GameVariantsOverviewModal {
  private readonly el: HTMLElement;
  private open = false;
  private readonly onKeyBound = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.open) this.close();
  };

  constructor(private readonly cb: VariantsOverviewCallbacks) {
    ensureStyles();
    this.el = document.createElement('aside');
    this.el.className = 'vo-backdrop';
    this.el.hidden = true;
    this.el.addEventListener('click', (e) => {
      if (e.target === this.el) this.close();
    });
    document.body.appendChild(this.el);
    window.addEventListener('keydown', this.onKeyBound);
  }

  isOpen(): boolean { return this.open; }

  show(): void {
    this.open = true;
    this.el.hidden = false;
    this.render();
  }

  close(): void {
    this.open = false;
    this.el.hidden = true;
  }

  toggle(): void {
    if (this.open) this.close(); else this.show();
  }

  render(): void {
    const ledger = loadDirectorLedger();
    const counts = countDirectorFeedback(ledger);

    this.el.innerHTML = `
      <div class="vo-sheet">
        <header class="vo-head">
          <div>
            <small>CREATIVE DIRECTOR REVIEW · STEP 1: HIGH-LEVEL CURATED GAME VARIANTS</small>
            <h2>Cohesive Full-Game Aesthetic Directions (${VISUAL_THEME_PACKS.length} Curated Concepts · ${counts.total} Notes Logged)</h2>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="df-btn is-primary" data-vo-guided="0">▶ Start Full Guided Walkthrough (Concept 1 → ${VISUAL_THEME_PACKS.length})</button>
            <button type="button" class="df-btn" data-vo-export>📋 Feedback &amp; Export (${counts.total})</button>
            <button type="button" class="df-btn" data-vo-close>Close (Esc)</button>
          </div>
        </header>
        <div class="vo-grid">
          ${VISUAL_THEME_PACKS.map((p) => {
            const sum = ledger.conceptSummaries[p.id];
            const aspectCount = Object.values(ledger.aspectNotes).filter(
              (a) => a.conceptId === p.id && (a.verdict || a.note.trim() || a.tags.length)
            ).length;
            return `
              <article class="vo-card">
                <div class="vo-card-top">
                  <span class="vo-swatch" style="color:${p.swatch[0]}">
                    <span class="vo-dot" style="background:${p.swatch[0]}"></span>
                    <span class="vo-dot" style="background:${p.swatch[1]}"></span>
                    ${p.badge}
                  </span>
                  <span class="vo-badge">${sum?.verdict ? VERDICT_LABEL[sum.verdict] : `${aspectCount}/9 ASPECTS NOTED`}</span>
                </div>
                <h3>${p.name}</h3>
                <p>${p.tagline}</p>
                <div class="vo-meta">
                  <div><b>COSMOS</b> ${p.cosmicSubject}</div>
                  <div><b>DREAM HUB</b> ${p.dreamBiome}</div>
                  <div><b>SHADER</b> ${p.dreamFilter}</div>
                  <div><b>ATMOS</b> ${p.dreamAtmosphere}</div>
                  <div><b>MINIGAME</b> ${p.minigamePack.grade}</div>
                  <div><b>GAMEPLAY</b> ${p.minigamePack.gameplayMode}</div>
                </div>
                <div class="vo-actions">
                  <button type="button" class="df-btn is-primary" data-vo-start="${p.id}">▶ Walk All 9 Aspects</button>
                  <button type="button" class="df-btn" data-vo-hub="${p.id}">Jump Dream Hub</button>
                  <button type="button" class="df-btn" data-vo-duel="${p.id}">${p.id === 'hybrid_0xa' ? '⚔ Duel vs V7' : '⚔ Duel vs V1'}</button>
                  <a class="df-btn" href="?minigamestudio=1&pack=${p.id}&guided=1">Minigame Pack ↗</a>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;

    this.el.querySelector<HTMLButtonElement>('[data-vo-close]')!.onclick = () => this.close();
    this.el.querySelector<HTMLButtonElement>('[data-vo-export]')!.onclick = () => {
      this.close();
      this.cb.onOpenFeedbackDrawer();
    };
    this.el.querySelector<HTMLButtonElement>('[data-vo-guided="0"]')!.onclick = () => {
      this.close();
      this.cb.onStartGuided(VISUAL_THEME_PACKS[0].id, 0);
    };
    this.el.querySelectorAll<HTMLButtonElement>('[data-vo-start]').forEach((b) => {
      b.onclick = () => {
        this.close();
        this.cb.onStartGuided(b.dataset.voStart as VisualThemePackId, 0);
      };
    });
    this.el.querySelectorAll<HTMLButtonElement>('[data-vo-hub]').forEach((b) => {
      b.onclick = () => {
        this.close();
        this.cb.onPreviewPack(b.dataset.voHub as VisualThemePackId);
      };
    });
    this.el.querySelectorAll<HTMLButtonElement>('[data-vo-duel]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.voDuel as VisualThemePackId;
        this.close();
        const other: VisualThemePackId = id === 'hybrid_0xa' ? 'relativistic_horizon' : 'hybrid_0xa';
        this.cb.onDuelPack?.(other, id);
      };
    });
  }

  dispose(): void {
    window.removeEventListener('keydown', this.onKeyBound);
    this.el.remove();
  }
}
