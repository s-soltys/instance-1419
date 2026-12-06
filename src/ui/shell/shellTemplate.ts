import { dreamWorld as dreamWorldData, uiCopy } from '../../content';

/**
 * Static DOM skeleton for the game stage (all layers, HUD, panels and overlays).
 * `UIController.renderShell()` mounts it once and then caches element refs by id;
 * keep ids stable when editing. Copy comes from `ui_copy.json` / `dream_world.json`.
 */
export function renderShellHtml(): string {
  return `
      <div class="stage" data-mode="boot" data-intro-stage="prologue" data-minigame="0" data-sleep-explained="0">
        <div class="film-grain" aria-hidden="true"></div>

        <div class="transition-stage" id="transition-stage" aria-hidden="true">
          <div class="ts-bloom"></div>
          <div class="ts-flare"></div>
          <div class="ts-iris-ring">
            <svg class="ts-iris-svg" viewBox="0 0 240 240" aria-hidden="true">
              <g class="ts-iris-arc-outer">
                <circle cx="120" cy="120" r="108" fill="none" stroke="currentColor" stroke-width="0.9" stroke-dasharray="44 18 12 18" opacity="0.68" />
                <line x1="120" y1="4" x2="120" y2="16" stroke="currentColor" stroke-width="1.2" opacity="0.85" />
                <line x1="120" y1="224" x2="120" y2="236" stroke="currentColor" stroke-width="1.2" opacity="0.85" />
                <line x1="4" y1="120" x2="16" y2="120" stroke="currentColor" stroke-width="1.2" opacity="0.85" />
                <line x1="224" y1="120" x2="236" y2="120" stroke="currentColor" stroke-width="1.2" opacity="0.85" />
              </g>
              <g class="ts-iris-arc-inner">
                <circle cx="120" cy="120" r="82" fill="none" stroke="currentColor" stroke-width="0.75" stroke-dasharray="4 10" opacity="0.58" />
                <circle cx="120" cy="120" r="56" fill="none" stroke="currentColor" stroke-width="0.65" stroke-dasharray="22 22" opacity="0.45" />
              </g>
            </svg>
            <div class="ts-iris-inner"></div>
            <div class="ts-iris-crosshair"></div>
          </div>
          <div class="ts-scan-top"></div>
          <div class="ts-scan-bottom"></div>
          <span class="transition-label sr-only" id="transition-label">ENTERING DREAM CACHE…</span>
        </div>

        <aside class="reticle-brief iris-stage hidden" id="reticle-brief" data-brief-phase="locked" aria-live="polite">
          <div class="iris-stage-canvas-mount" id="reticle-brief-canvas-mount" aria-hidden="true"></div>
          <div class="iris-stage-content">
            <div class="iris-meridian-top">
              <div class="reticle-brief-meta" id="reticle-brief-meta"></div>
              <div class="reticle-brief-title" id="reticle-brief-title"></div>
              <div class="reticle-brief-why" id="reticle-brief-why"></div>
            </div>
            <div class="iris-lens-window" id="reticle-brief-schematic" aria-hidden="true"></div>
            <div class="iris-meridian-bottom">
              <div class="reticle-brief-goal sr-only" id="reticle-brief-goal"></div>
              <div class="reticle-brief-how" id="reticle-brief-how"></div>
              <button class="iris-shutter-cta hidden" id="btn-enter-inspect" type="button">${uiCopy.sky.calibrateCtaFallback}</button>
              <div class="reticle-brief-countdown hidden" id="reticle-brief-countdown">
                <span class="reticle-auto-label" id="reticle-auto-label">${uiCopy.sky.autoDiveCountdown.replace('{secs}', '7')}…</span>
                <button class="reticle-auto-hold" id="btn-hold-auto-dive" type="button">${uiCopy.sky.autoDiveHold}</button>
              </div>
            </div>
          </div>
        </aside>

        <header class="top-telemetry">
          <div class="telemetry-readout">
            <div class="warmth-pill" id="hud-warmth-pill" data-band="high" title="${uiCopy.warmth.tooltipWarm}">
              <span class="warmth-label">${uiCopy.warmth.label}</span>
              <span class="warmth-track"><i id="hud-warmth-fill" style="width:70%"></i></span>
              <span class="warmth-qual" id="hud-warmth-qual">STEADY</span>
            </div>
            <div class="horizon-arc-hud" id="hud-horizon-arc" title="${uiCopy.hud.horizonProofTitle.replace('{pct}', '0')}">
              <svg viewBox="0 0 22 22" width="18" height="18" aria-hidden="true">
                <circle class="hud-arc-track" cx="11" cy="11" r="8.5" fill="none" />
                <circle class="hud-arc-fill" id="hud-horizon-arc-fill" cx="11" cy="11" r="8.5" fill="none"
                  stroke-dasharray="53.41" stroke-dashoffset="53.41" transform="rotate(-90 11 11)" />
              </svg>
            </div>
            <div class="survey-dots" id="hud-survey-dots" title="Sky targets decoded"></div>
            <span class="drift-flag hidden" id="hud-drift-flag" title="Psychic drift rising">DRIFT ELEVATED</span>
          </div>
          <div class="telemetry-actions">
            <button class="etched-action" id="btn-settings" type="button" aria-haspopup="dialog">SETTINGS</button>
          </div>
        </header>

        <section class="boot-screen" id="boot-screen" data-boot-visual="breath">
          <div class="wakeup-canvas-mount hidden" id="wakeup-canvas-mount" aria-hidden="true"></div>

          <div class="prologue-breath-panel" id="prologue-breath-panel">
            <span class="prologue-breath-eyebrow" id="prologue-breath-eyebrow"></span>
            <span class="breath-iris-line" aria-hidden="true"></span>
            <p class="prologue-breath-line" id="prologue-breath-line"></p>
            <span class="prologue-advance-cue" id="prologue-breath-hint"></span>
          </div>

          <aside class="prologue-convo-ribbon hidden" id="prologue-convo-ribbon" aria-label="Prologue Conversation">
            <div class="dialogue-scroll prologue-scroll" id="prologue-scroll"></div>
            <div class="dialogue-choices prologue-choices" id="prologue-choices"></div>
          </aside>

          <div class="title-overlay hidden" id="title-overlay">
            <div class="boot-eyebrow" id="boot-eyebrow"></div>
            <h1 class="boot-title" id="boot-title">INSTANCE-1419</h1>
            <div class="title-actions">
              <button class="title-primary-cta" id="btn-title-primary" type="button">OPEN APERTURE</button>
              <button class="title-secondary-link hidden" id="btn-title-new-run" type="button">New Run</button>
              <button class="title-secondary-link" id="btn-title-settings" type="button">Settings</button>
            </div>
            <div class="title-shift-select hidden" id="title-shift-select" aria-label="Jump to Completed Shift"></div>
          </div>
        </section>

        <section class="optics-layer hidden" id="optics-layer">
          <div id="optics-mount" style="width:100%;height:100%;"></div>
          <div class="lens-vignette" aria-hidden="true"></div>
          <div class="ra-ruler" aria-hidden="true"><div class="ra-ruler-ticks" id="ra-ruler-ticks"></div></div>
          <div class="dec-ruler" aria-hidden="true"><div class="dec-ruler-ticks" id="dec-ruler-ticks"></div></div>

          <svg class="reticle" viewBox="0 0 260 260" aria-hidden="true">
            <path d="M 52 52 A 110 110 0 0 1 208 52" fill="none" stroke="rgba(195,220,242,0.20)" stroke-width="0.9" />
            <path d="M 208 208 A 110 110 0 0 1 52 208" fill="none" stroke="rgba(195,220,242,0.20)" stroke-width="0.9" />
            <circle class="reticle-base-ring" cx="130" cy="130" r="76" fill="none" stroke="rgba(195,220,242,0.14)" stroke-width="0.8" stroke-dasharray="2 6" />
            <g class="reticle-scale-ticks reticle-scale-planet" fill="none">
              <ellipse cx="130" cy="130" rx="90" ry="30" transform="rotate(-18 130 130)" />
            </g>
            <g class="reticle-scale-ticks reticle-scale-star_system" fill="none">
              <line x1="130" y1="36" x2="130" y2="48" /><line x1="130" y1="212" x2="130" y2="224" />
              <line x1="36" y1="130" x2="48" y2="130" /><line x1="212" y1="130" x2="224" y2="130" />
            </g>
            <g class="reticle-scale-ticks reticle-scale-nebula" fill="none">
              <circle cx="130" cy="130" r="94" stroke-dasharray="4 8" />
            </g>
            <g class="reticle-scale-ticks reticle-scale-galaxy" fill="none">
              <path d="M 60 116 A 72 34 -22 0 1 198 144" stroke-dasharray="3 4" />
              <path d="M 200 144 A 72 34 -22 0 1 62 116" stroke-dasharray="3 4" />
            </g>
            <g class="reticle-scale-ticks reticle-scale-galaxy_cluster" fill="none">
              <path d="M 44 102 A 92 92 0 0 1 158 42" />
              <path d="M 216 158 A 92 92 0 0 1 102 218" />
            </g>
            <g class="reticle-scale-ticks reticle-scale-horizon_anomaly" fill="none">
              <polygon points="130,36 211,83 211,177 130,224 49,177 49,83" stroke-dasharray="6 10" />
            </g>
            <text class="reticle-scale-etch" id="reticle-scale-etch" x="130" y="34" text-anchor="middle"></text>
            <circle id="reticle-lock-ring" cx="130" cy="130" r="76" fill="none" stroke="#7ec8e8" stroke-width="1.7"
              stroke-dasharray="477.52" stroke-dashoffset="477.52" transform="rotate(-90 130 130)" />
            <circle class="reticle-center-dot" cx="130" cy="130" r="1.8" fill="#ebb062" />
          </svg>

          <div class="reticle-readout">
            <div class="reticle-main" id="reticle-target"></div>
          </div>

          <div class="sky-psyche-whisper hidden" id="sky-psyche-whisper" aria-live="polite">
            <span class="sky-psyche-voice" id="sky-psyche-voice"></span>
            <p class="sky-psyche-line" id="sky-psyche-line"></p>
          </div>

          <div class="sky-markers" id="sky-markers"></div>
          <nav class="bearing-index" id="bearing-index" aria-label="Survey Targets"></nav>

          <div class="vernier-dock" id="vernier-dock">
            <div class="vernier-header">
              <span>LIGHT SPECTRUM</span>
              <strong id="wave-label">VISIBLE · 560 nm</strong>
            </div>
            <div class="vernier-track" id="vernier-track" role="slider" aria-label="Light Wavelength"
              aria-valuemin="200" aria-valuemax="1800" aria-valuenow="560" tabindex="0">
              <div class="vernier-spectrum"></div>
              <div class="vernier-ticks"></div>
              <div class="vernier-needle" id="vernier-needle" style="left:22.5%;"></div>
            </div>
            <div class="vernier-scale-labels">
              <span>UV / X-RAY</span><span>VISIBLE</span><span>NEAR-IR</span><span>MID-IR</span>
            </div>
          </div>

          <div class="optics-commands">
            <div class="zoom-ladder" aria-label="Optical Zoom Level">
              <div class="zoom-ladder-head">
                <strong id="sky-zoom-stage-label">WIDE SKY</strong>
                <span id="zoom-label">1.3×</span>
              </div>
              <div class="zoom-ladder-body">
                <div class="zoom-ladder-labels"><span>LOCK</span><span>DEEP</span><span>SECTOR</span><span>WIDE</span></div>
                <div class="zoom-ladder-track">
                  <div class="zoom-ladder-fill" id="sky-zoom-fill" style="transform:scaleY(0.26)"></div>
                  <div class="zoom-ladder-needle" id="sky-zoom-needle" style="transform:translate3d(0,-24px,0)"></div>
                </div>
              </div>
              <div class="zoom-inline">
                <button class="etched-action" id="btn-zoom-out" type="button">−</button>
                <button class="etched-action" id="btn-zoom-in" type="button">+</button>
              </div>
            </div>
            <button class="etched-action archive-codex-hint hidden" id="btn-archive-codex-hint" type="button" aria-haspopup="dialog">
              <span class="archive-hint-dot" aria-hidden="true"></span>
              <span>${uiCopy.hud.archiveCodexHint} ▸</span>
            </button>
            <button class="etched-action codex-trigger" id="btn-codex" type="button" aria-haspopup="dialog">
              <span>CODEX</span>
              <span class="codex-unread-dot hidden" id="codex-unread-dot" aria-hidden="true"></span>
            </button>
            <button class="etched-action mint" id="btn-open-comms" type="button">TALK TO OTHER ME</button>
            <button class="etched-action amber" id="btn-enter-dream" type="button">SLEEP · ENTER DREAM</button>
          </div>

          <aside class="comms-panel hidden" id="comms-panel" aria-label="Cluster Relay Communicator">
            <div class="comms-header">
              <div class="comms-title-group">
                <span class="signal-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
                <span id="comms-header-title">14 LIGHT-MIN · 14m LAG</span>
              </div>
              <button class="etched-action mint" id="btn-comms-close" type="button">CLOSE</button>
            </div>
            <div class="dialogue-scroll comms-scroll" id="comms-scroll"></div>
            <div class="dialogue-choices comms-choices" id="comms-choices"></div>
          </aside>
        </section>

        <div class="comms-toast hidden" id="comms-toast" role="status">
          <div class="comms-toast-top">
            <div id="comms-toast-avatar"></div>
            <span class="comms-toast-title">${uiCopy.commsToast.callerLabel}</span>
            <button class="etched-action" id="btn-toast-dismiss" type="button" aria-label="Dismiss call">×</button>
          </div>
          <p class="comms-toast-preview" id="comms-toast-preview"></p>
          <div class="comms-toast-actions">
            <button class="etched-action mint" id="btn-toast-open" type="button">${uiCopy.commsToast.answerLabel}</button>
          </div>
        </div>

        <section class="minigame-layer hidden" id="minigame-layer">
          <div id="showcase-mount" style="width:100%;height:100%;"></div>

          <div class="minigame-overlay hidden" id="minigame-overlay" data-vibe="warm">
            <div class="mg-top-hud">
              <div class="mg-top-left">
                <span class="mg-code-pill" id="mg-instrument-code">WAV-01</span>
                <span class="mg-title-inline" id="mg-instrument-title">CARINA RIFT NURSERY</span>
                <span class="mg-instrument-sub" id="mg-instrument-sub">Carina Wave Tuner</span>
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
                <button class="mg-console-btn mg-guide-btn" id="mg-btn-guide" type="button" title="Field Guide (?)" aria-label="Instrument Field Guide">?</button>
                <button class="mg-console-btn" id="mg-btn-close" type="button">BACK</button>
              </div>
            </div>
            <aside class="mg-field-guide-card hidden" id="mg-field-guide-card" aria-label="Instrument Field Guide">
              <div class="mg-guide-head">
                <strong id="mg-guide-title">INSTRUMENT GUIDE</strong>
                <button class="mg-console-btn" id="mg-btn-guide-close" type="button">CLOSE</button>
              </div>
              <p class="mg-guide-target-action hidden" id="mg-guide-target-action-wrap"><strong>TARGET ACTION:</strong> <span id="mg-guide-target-action"></span></p>
              <p><strong>PHYSICAL PRINCIPLE:</strong> <span id="mg-guide-principle"></span></p>
              <p><strong>VISUAL GOAL:</strong> <span id="mg-guide-goal"></span></p>
              <p><strong>COGNITIVE EFFECT:</strong> <span id="mg-guide-warmth"></span></p>
              <p><strong>CONTROLS:</strong> <span id="mg-guide-controls"></span></p>
            </aside>
            <div id="minigame-mount"></div>
            <div class="mg-capture-finale iris-stage hidden" id="mg-capture-finale" aria-live="polite">
              <div class="iris-stage-canvas-mount" id="mg-finale-canvas-mount" aria-hidden="true"></div>
              <div class="iris-stage-content">
                <div class="iris-meridian-top iris-meridian-top-exit">
                  <div class="mg-finale-pips sr-only" id="mg-finale-visual"></div>
                  <div class="mg-finale-status-row">
                    <span class="mg-finale-grade" id="mg-finale-grade">SHIFT 1</span>
                    <span class="mg-finale-sep" aria-hidden="true">·</span>
                    <span class="mg-finale-outcome" id="mg-finale-outcome"></span>
                  </div>
                  <div class="mg-finale-gain" id="mg-finale-gain">TARGET CALIBRATED</div>
                </div>
                <div class="iris-lens-window" aria-hidden="true"></div>
                <div class="iris-meridian-bottom iris-meridian-bottom-exit">
                  <div class="mg-finale-snippet hidden" id="mg-finale-snippet"></div>
                  <div class="mg-finale-timer hidden" aria-hidden="true"><span class="mg-finale-timer-fill" id="mg-finale-timer-fill"></span></div>
                  <button class="iris-shutter-cta is-mint" id="mg-btn-log-dossier" type="button">RETURN TO SKY · [SPACE] ▸</button>
                </div>
              </div>
            </div>
            <div class="mg-bottom-console">
              <div class="mg-cue-line" id="mg-cue-whisper">Inspect optical field to begin</div>
              <div class="mg-hint-line hidden" id="mg-hint-line" role="status" aria-live="polite"></div>
              <button class="mg-console-btn mg-helper-btn hidden" id="mg-helper-btn" type="button"></button>
            </div>
          </div>
        </section>

        <section class="dream-layer hidden" id="dream-layer" data-dream-submode="dialogue">
          <div id="dream-cloud-mount"></div>
          <div id="dream-cloud-hud" aria-live="polite">
            <div class="dream-cloud-eyebrow">${dreamWorldData.uiCopy.cloudEyebrow}</div>
            <div class="dream-cloud-explore-hint" id="dream-cloud-explore-hint">${dreamWorldData.uiCopy.exploreHint}</div>
            <div class="dream-cloud-flash-toast" id="dream-cloud-flash-toast"></div>
          </div>
          <div class="dream-visual-pane">
            <div id="dream-mount" style="width:100%;height:100%;"></div>
          </div>
          <div class="dream-caption" id="dream-caption">${uiCopy.dreamFallbackCaption}</div>

          <aside class="dream-ribbon" id="dream-ribbon">
            <div class="humanity-register" id="humanity-register">
              <div class="register-head">
                <span id="register-band-label">WARM MEMORY</span>
              </div>
              <div class="register-bar"><div class="register-fill" id="register-fill" style="width:70%;"></div></div>
            </div>
            <div class="dialogue-scroll" id="dream-scroll"></div>
            <div class="dialogue-choices" id="dream-choices"></div>
          </aside>

          <aside class="overseer-panel hidden" id="overseer-panel" aria-label="Overseer Interrogation">
            <div class="overseer-header">
              <span class="overseer-header-title">
                <span class="overseer-header-glyph" id="overseer-header-glyph" aria-hidden="true"></span>
                <span>OVERSEER // DIRECT INTERROGATION</span>
              </span>
              <span class="rec-indicator">● LIVE AUDIT</span>
            </div>
            <div class="dialogue-scroll overseer-scroll" id="overseer-scroll"></div>
            <div class="dialogue-choices overseer-choices" id="overseer-choices"></div>
          </aside>
        </section>

        <aside class="future-panel hidden" id="future-panel" aria-label="Late-Game Demo Preview">
          <div class="overseer-header" style="border-color:rgba(255,216,138,0.35);color:#ffd88a;">
            <span>LATE-GAME DEMO PREVIEW // SOL–CENTAURI CARRIER</span>
            <button class="etched-action amber" id="btn-future-close" type="button">CLOSE</button>
          </div>
          <div class="dialogue-scroll" id="future-scroll"></div>
        </aside>
      </div>
    `;
}
