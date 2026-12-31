import { instrumentHeader } from '../../ui/kit/instrumentPanel';
import { uiCopy } from '../../content';

export function renderMinigameStudioHtml(opts: {
  catalogCount: number;
  railHidden: boolean;
  mobilePreview: boolean;
}): string {
  const { catalogCount, railHidden, mobilePreview } = opts;
  return `
    <div class="mgs-root ${railHidden ? 'rail-hidden' : ''}" id="mgs-root">
      <aside class="mgs-rail" aria-label="Instrument catalog">
        <header class="mgs-rail-head">
          <div class="mgs-brand">
            <svg viewBox="0 0 42 42" width="38" height="38" fill="none" stroke="currentColor" aria-hidden="true">
              <circle cx="21" cy="21" r="18" stroke-dasharray="1 3.04"/>
              <circle cx="21" cy="21" r="14"/>
              <path d="M21 5v8m0 16v8M5 21h8m16 0h8M9 33 33 9"/>
              <ellipse cx="21" cy="21" rx="6" ry="15" transform="rotate(45 21 21)"/>
            </svg>
            <div><small>INSTANCE 1419</small><h1>Instrument Studio</h1></div>
          </div>
          <div class="mgs-search">
            <input id="mgs-search" type="search" autocomplete="off" placeholder="Find instrument or target" aria-label="Search instruments" />
            <span id="mgs-count">${catalogCount}</span>
          </div>
          <div class="mgs-group-toggle">
            <button data-group="shift" type="button">By shift</button>
            <button data-group="verb" type="button">By action</button>
          </div>
        </header>
        <div class="mgs-list" id="mgs-list"></div>
        <div class="mgs-rail-foot"><span id="mgs-ratings"></span><a href="?dev=1">Open game ↗</a></div>
      </aside>

      <main class="mgs-main">
        <header class="mgs-toolbar">
          <button id="mgs-btn-rail" aria-label="Toggle catalog" title="Toggle catalog (Alt + L)" aria-controls="mgs-list">
            <svg width="17" height="16" viewBox="0 0 17 16" stroke="currentColor" fill="none" aria-hidden="true">
              <path d="M1 2h15v12H1zM6 2v12M3 5h1m-1 3h1m-1 3h1"/>
            </svg>
          </button>
          <select id="mgs-variant" aria-label="Scenario variant"></select>
          <div class="mgs-pass">
            <small>Pass</small>
            ${[1, 2, 3, 4].map(s => `<button data-stage="${s}" type="button" title="Start pass ${s}">${s}</button>`).join('')}
            <button id="mgs-btn-solve" title="Solve this pass" aria-label="Solve this pass">▸|</button>
          </div>
          <span class="mgs-spacer"></span>
          <div class="mgs-looks" role="group" aria-label="Visual treatment">
            <button data-look="observatory" title="Photographic sky with peripheral lens markings">Observatory</button>
            <button data-look="darkroom" title="Subdued sky without extra stars and dust">Darkroom</button>
          </div>
          <button id="mgs-compare" title="Freeze this exposure on the left and try another look on the right">Compare</button>
          <button id="mgs-review-btn" type="button" title="Before &amp; after visual review for all 21 instruments">Review (21)</button>
          <button id="mgs-setup" aria-expanded="false" aria-controls="mgs-settings">Setup</button>
          <button id="mgs-expand" aria-label="Play without studio controls" title="Play without studio controls (Esc to return)">
            <svg width="15" height="15" viewBox="0 0 16 16" stroke="currentColor" fill="none" stroke-width="1.5" aria-hidden="true">
              <path d="M1 6V1h5M10 1h5v5M1 10v5h5m4 0h5v-5"/>
            </svg>
          </button>
        </header>
        <aside id="mgs-settings" hidden>
          <div><small>Warmth</small><output id="mgs-h-val" for="mgs-h-slider"></output></div>
          <div>
            <input id="mgs-h-slider" aria-label="Warmth" type="range" min="10" max="95" />
            <button data-h="85">Warm</button><button data-h="55">Mid</button><button data-h="22">Cold</button>
          </div>
          <div><small>Clarity</small><output id="mgs-clr-val" for="mgs-clr-slider"></output></div>
          <div>
            <input id="mgs-clr-slider" aria-label="Clarity" type="range" min="25" max="100" />
            <select id="mgs-shift-sel" aria-label="Simulated shift">
              ${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}">Shift ${n}</option>`).join('')}
            </select>
          </div>
          <hr>
          <div>
            <button id="mgs-btn-entry-iris">Entry iris</button>
            <button id="mgs-btn-exit-iris">Exit iris</button>
            <button id="mgs-btn-mobile">${mobilePreview ? 'Desktop' : '844×390'}</button>
          </div>
          <div><button id="mgs-btn-restart">Restart</button><button id="mgs-btn-mute">SFX off</button></div>
          <p>Alt + ← / → cycles instruments. Alt + L toggles the catalog. Esc closes panels.</p>
        </aside>

        <div class="mgs-viewport-wrap ${mobilePreview ? 'is-mobile' : ''}" id="mgs-viewport-wrap">
          <div class="mgs-stage-frame" id="mgs-stage-frame">
            <div id="mgs-sky"></div>
            <div class="minigame-overlay" id="minigame-overlay" data-vibe="warm">
              ${instrumentHeader('RESET')}
              <div id="minigame-mount"></div>
              <div id="mgs-wipe" hidden>
                <canvas aria-hidden="true"></canvas>
                <span id="mgs-reference"></span>
                <div id="mgs-divider" role="slider" tabindex="0" aria-label="Reference frame width" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></div>
              </div>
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
                <div class="mg-cue-line" id="mg-cue-whisper" role="status"></div>
                <div class="mg-hint-line hidden" id="mg-hint-line" role="status"></div>
                <button class="mg-console-btn mg-helper-btn hidden" id="mg-helper-btn" type="button"></button>
              </div>
            </div>
          </div>
        </div>

        <footer class="mgs-statusbar">
          <span class="mgs-status-pill" id="mgs-fps">—</span>
          <span id="mgs-meta-line"></span>
          <span class="mgs-status-warn" id="mgs-result-line"></span>
          <span class="mgs-spacer"></span>
          <div class="mgs-rates" aria-label="Rate current variant and visual treatment">
            <button class="mgs-rate-btn" data-rate="good">Keep</button>
            <button class="mgs-rate-btn" data-rate="meh">Polish</button>
            <button class="mgs-rate-btn" data-rate="bad">Rework</button>
          </div>
          <input id="mgs-note-input" type="text" aria-label="Note or cross-reference for this instrument" placeholder="Note / cross-reference for this instrument (saved in Copy Picks)…" />
          <button id="mgs-export" title="Download ratings and notes as JSON">Export ↓</button>
        </footer>
      </main>
    </div>
  `;
}
