import { uiCopy } from '../../content';

export function renderMinigameStudioHtml(opts: {
  catalogCount: number;
  groupMode: 'shift' | 'verb';
  railHidden: boolean;
  mobilePreview: boolean;
  muted: boolean;
  humanity: number;
  shift: number;
  clarity: number;
  variantIdx: number;
}): string {
  const { catalogCount, groupMode, railHidden, mobilePreview, muted, humanity, shift, clarity, variantIdx } = opts;
  return `
    <div class="mgs-root ${railHidden ? 'rail-hidden' : ''}" id="mgs-root">
      <aside class="mgs-rail" aria-label="Cosmic Instruments">
        <div class="mgs-rail-head">
          <div class="mgs-brand">
            <span class="mgs-brand-title">INSTRUMENT STUDIO · ${catalogCount}</span>
            <a class="mgs-brand-link" href="?dev=1">GAME</a>
          </div>
          <div class="mgs-group-toggle">
            <button class="mgs-chip ${groupMode === 'shift' ? 'active' : ''}" data-group="shift" type="button">By Shift</button>
            <button class="mgs-chip ${groupMode === 'verb' ? 'active' : ''}" data-group="verb" type="button">By Verb</button>
          </div>
        </div>
        <div class="mgs-list" id="mgs-list"></div>
      </aside>

      <main class="mgs-main">
        <div class="mgs-toolbar">
          <button class="mgs-chip" id="mgs-btn-rail" type="button" title="Toggle sidebar [Tab]">${railHidden ? '▸ LIST' : '◂ LIST'}</button>
          <div class="mgs-tool-group">
            <span class="mgs-tool-label">H%</span>
            <button class="mgs-chip" data-h="85" type="button">W</button>
            <button class="mgs-chip" data-h="55" type="button">M</button>
            <button class="mgs-chip" data-h="22" type="button">C</button>
            <input class="mgs-tool-range" id="mgs-h-slider" type="range" min="10" max="95" value="${humanity}" />
            <span class="mgs-tool-val" id="mgs-h-val">${Math.round(humanity)}%</span>
          </div>
          <div class="mgs-tool-group">
            <span class="mgs-tool-label">SH</span>
            <select class="mgs-chip" id="mgs-shift-sel">
              ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === shift ? 'selected' : ''}>S${n}</option>`).join('')}
            </select>
          </div>
          <div class="mgs-tool-group">
            <span class="mgs-tool-label">CLR</span>
            <input class="mgs-tool-range" id="mgs-clr-slider" type="range" min="25" max="100" value="${Math.round(clarity * 100)}" />
            <span class="mgs-tool-val" id="mgs-clr-val">${Math.round(clarity * 100)}%</span>
          </div>
          <div class="mgs-tool-group">
            <span class="mgs-tool-label">VAR</span>
            ${[0, 1, 2, 3].map((v) => `<button class="mgs-chip ${v === variantIdx ? 'active' : ''}" data-var="${v}" type="button">V${v + 1}</button>`).join('')}
          </div>
          <div class="mgs-tool-group">
            <span class="mgs-tool-label">STG</span>
            ${[1, 2, 3, 4].map((s) => `<button class="mgs-chip" data-stage="${s}" type="button">${s}</button>`).join('')}
          </div>
          <span class="mgs-spacer"></span>
          <div class="mgs-tool-group">
            <button class="mgs-chip" id="mgs-btn-solve" type="button">Solve Stg</button>
            <button class="mgs-chip" id="mgs-btn-entry-iris" type="button">Entry Iris</button>
            <button class="mgs-chip" id="mgs-btn-exit-iris" type="button">Exit Iris</button>
            <button class="mgs-chip" id="mgs-btn-mobile" type="button">${mobilePreview ? 'Desktop' : '844×390'}</button>
            <button class="mgs-chip" id="mgs-btn-mute" type="button">${muted ? 'SFX Off' : 'SFX On'}</button>
            <button class="mgs-chip" id="mgs-btn-restart" type="button">↻</button>
          </div>
        </div>

        <div class="mgs-viewport-wrap ${mobilePreview ? 'is-mobile' : ''}" id="mgs-viewport-wrap">
          <div class="mgs-stage-frame" id="mgs-stage-frame">
            <div class="minigame-overlay" id="minigame-overlay" data-vibe="warm">
              <div class="mg-top-hud">
                <div class="mg-top-left">
                  <span class="mg-code-pill" id="mg-instrument-code"></span>
                  <span class="mg-title-inline" id="mg-instrument-title"></span>
                  <span class="mg-instrument-sub" id="mg-instrument-sub"></span>
                  <div class="mg-stage-group" aria-label="Stage progress">
                    <div class="mg-stage-pips" id="mg-stage-pips">
                      <span class="mg-pip active" data-stage="1"></span>
                      <span class="mg-pip" data-stage="2"></span>
                      <span class="mg-pip" data-stage="3"></span>
                      <span class="mg-pip hidden" data-stage="4"></span>
                    </div>
                    <span class="mg-stage-label" id="mg-stage-label">PASS I · COARSE</span>
                  </div>
                </div>
                <div class="mg-top-right">
                  <button class="mg-console-btn mg-guide-btn" id="mg-btn-guide" type="button" aria-label="Instrument Field Guide">?</button>
                  <button class="mg-console-btn" id="mg-btn-close" type="button">RESET</button>
                </div>
              </div>
              <aside class="mg-field-guide-card hidden" id="mg-field-guide-card" aria-label="Instrument Field Guide">
                <div class="mg-guide-head">
                  <strong id="mg-guide-title">INSTRUMENT GUIDE</strong>
                  <button class="mg-console-btn" id="mg-btn-guide-close" type="button">CLOSE</button>
                </div>
                <p><strong>PHYSICAL PRINCIPLE:</strong> <span id="mg-guide-principle"></span></p>
                <p><strong>VISUAL GOAL:</strong> <span id="mg-guide-goal"></span></p>
                <p><strong>COGNITIVE EFFECT:</strong> <span id="mg-guide-warmth"></span></p>
                <p><strong>CONTROLS:</strong> <span id="mg-guide-controls"></span></p>
              </aside>
              <div id="minigame-mount"></div>
              <aside class="reticle-brief iris-stage hidden" id="reticle-brief" data-brief-phase="locked">
                <div class="iris-stage-canvas-mount" id="reticle-brief-canvas-mount" aria-hidden="true"></div>
                <div class="iris-stage-content">
                  <div class="iris-meridian-top">
                    <div class="reticle-brief-meta" id="reticle-brief-meta"></div>
                    <div class="reticle-brief-title" id="reticle-brief-title"></div>
                    <div class="reticle-brief-why" id="reticle-brief-why"></div>
                  </div>
                  <div class="iris-lens-window" aria-hidden="true"></div>
                  <div class="iris-meridian-bottom">
                    <div class="reticle-brief-how" id="reticle-brief-how"></div>
                    <button class="iris-shutter-cta" id="btn-enter-inspect" type="button">${uiCopy.sky.calibrateCtaFallback}</button>
                  </div>
                </div>
              </aside>
              <div class="mg-capture-finale iris-stage hidden" id="mg-capture-finale">
                <div class="iris-stage-canvas-mount" id="mg-finale-canvas-mount" aria-hidden="true"></div>
                <div class="iris-stage-content">
                  <div class="iris-meridian-top iris-meridian-top-exit">
                    <div class="mg-finale-status-row">
                      <span class="mg-finale-grade" id="mg-finale-grade">SHIFT 1</span>
                      <span class="mg-finale-sep" aria-hidden="true">·</span>
                      <span class="mg-finale-outcome" id="mg-finale-outcome"></span>
                    </div>
                    <div class="mg-finale-gain" id="mg-finale-gain">TARGET CALIBRATED</div>
                  </div>
                  <div class="iris-lens-window" aria-hidden="true"></div>
                  <div class="iris-meridian-bottom iris-meridian-bottom-exit">
                    <div class="mg-finale-snippet" id="mg-finale-snippet"></div>
                    <button class="iris-shutter-cta is-mint" id="mg-btn-log-dossier" type="button">PLAY AGAIN · [SPACE] ▸</button>
                  </div>
                </div>
              </div>
              <div class="mg-bottom-console">
                <div class="mg-cue-line" id="mg-cue-whisper"></div>
                <div class="mg-hint-line hidden" id="mg-hint-line"></div>
                <button class="mg-console-btn mg-helper-btn hidden" id="mg-helper-btn" type="button"></button>
              </div>
            </div>
          </div>
        </div>

        <footer class="mgs-statusbar">
          <span class="mgs-status-pill" id="mgs-fps">-- FPS</span>
          <span id="mgs-meta-line">—</span>
          <span class="mgs-status-warn" id="mgs-result-line"></span>
          <span class="mgs-spacer"></span>
          <button class="mgs-rate-btn" data-rate="good" type="button" title="Feels great">GOOD</button>
          <button class="mgs-rate-btn" data-rate="meh" type="button" title="Needs polish">MEH</button>
          <button class="mgs-rate-btn" data-rate="bad" type="button" title="Needs rebuild">WEAK</button>
          <input class="mgs-note-input" id="mgs-note-input" type="text" placeholder="Quick note for this instrument…" />
        </footer>
      </main>
    </div>
  `;
}
