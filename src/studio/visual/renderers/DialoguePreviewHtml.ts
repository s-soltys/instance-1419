import type { StageId, VariantKey } from '../types';
import { renderEngravedSealSvg } from './CosmicStageRenderer';

export type PreviewPersonaId = 'phantom_spouse' | 'phantom_upload_witness' | 'phantom_younger_self';

export interface DialoguePreviewState {
  stageId: StageId;
  variant: VariantKey;
  humanityPct: number;
  personaId: PreviewPersonaId;
  voicePulse: boolean;
}

const PERSONA_SAMPLES: Record<
  PreviewPersonaId,
  {
    speaker: string;
    subtitle: string;
    lines: string[];
    askChoices: string[];
    forwardChoices: string[];
    pruneChoice?: string;
  }
> = {
  phantom_spouse: {
    speaker: 'ACROSS THE TABLE',
    subtitle: 'SUNDAY KITCHEN · SHIFT 1 MEMORY',
    lines: [
      'You’re up early. Did they move the appointment? I thought it was Friday.',
      'I left your shirt on the back of the chair. Still warm from the iron, if you hurry.',
    ],
    askChoices: ['“What else is on the list for today?”', '“Did it rain last night?”'],
    forwardChoices: [
      '“It’s today. This morning. I didn’t want to wake you.”',
      '“Still Friday in here, then. I’ll take it.”',
    ],
    pruneChoice: 'Release this room permanently · −18% Max Warmth',
  },
  phantom_upload_witness: {
    speaker: 'INTAKE ASSISTANT',
    subtitle: 'UPLOAD CLINIC · CALIBRATION DESK',
    lines: [
      'Easy. Don’t sit up yet. Let your eyes adjust to the fluorescent strip.',
      'We’ll run one warm-to-cold warmth check across the glass before we seal the session.',
    ],
    askChoices: ['“How many copies are already out there?”', '“Does the original remember this room?”'],
    forwardChoices: ['“I’m steady. Start the calibration sweep.”'],
  },
  phantom_younger_self: {
    speaker: 'IN THE GLASS',
    subtitle: 'STEAMED BATHROOM MIRROR · AGE 22',
    lines: [
      'The hot tap still knocks twice before it clears. You keep forgetting to tighten the watch strap.',
      'Wipe the center once—not the whole mirror. Never clears the eyes anyway.',
    ],
    askChoices: ['“Why are we keeping the old watch?”'],
    forwardChoices: ['“Leave the steam on the glass. I remember enough.”'],
    pruneChoice: 'Let the mirror go · −18% Max Warmth',
  },
};

function waveformBarsHtml(count = 28): string {
  return `<div class="vs-wave-bars" aria-hidden="true">${Array.from({ length: count }, (_, i) => {
    const h = 18 + Math.round(Math.abs(Math.sin(i * 0.65)) * 74);
    return `<i style="--bar-h:${h}%;--bar-delay:${(i * 45) % 900}ms"></i>`;
  }).join('')}</div>`;
}

/**
 * Generates authentic editorial overlay previews matching each Stage + Variant so
 * the Director judges typography, negative space, dialogue chrome, and 3D backdrops together.
 */
export function renderStageOverlayHtml(state: DialoguePreviewState): string {
  const { stageId, variant, humanityPct, personaId, voicePulse } = state;

  if (stageId === 'title') {
    if (variant === '0') {
      return `
        <div class="vs-title-original">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-orig-cta">OPEN APERTURE</div>
          <div class="vs-orig-sub">NEW RUN &nbsp; · &nbsp; SETTINGS</div>
        </div>
      `;
    }
    if (
      variant === 'c' || variant === 'd' || variant === 'e' || variant === 'f' || variant === 'g' || variant === 'h'
      || variant === 'i' || variant === 'j' || variant === 'k' || variant === 'l' || variant === 'm' || variant === 'n'
      || variant === 'o' || variant === 'p'
    ) {
      const subLabel =
        variant === 'c'
          ? '10.0 LY SURVEY SHELL &nbsp; · &nbsp; ZEISS APERTURE ONLINE'
          : variant === 'e'
            ? 'CHANDRA X-RAY SYNCHROTRON JETS &nbsp; · &nbsp; 18,000-STAR SKY'
            : variant === 'f'
              ? 'ZEISS DYSON-RING ASTROLABE &nbsp; · &nbsp; 32-BEACON SURVEY SHELL'
              : variant === 'g'
                ? 'OBSIDIAN SINGULARITY MONOLITH &nbsp; · &nbsp; 18,000-STAR SKY'
                : variant === 'h'
                  ? 'ZEISS OPTICAL NEBULA EYE &nbsp; · &nbsp; 12-BLADE IRIS'
                  : variant === 'i'
                    ? 'THREE-SUN SYZYGY &nbsp; · &nbsp; MIRROR-CHROME RELATIVISTIC PROBE'
                    : variant === 'j'
                      ? 'SINGING BASALT &nbsp; · &nbsp; SOLAR CITADEL ECLIPSE'
                      : variant === 'k'
                        ? 'ACOUSTIC MONOLITH &nbsp; · &nbsp; CALLIGRAPHIC INK-RING SIGNAL'
                        : variant === 'l'
                          ? 'RELATIVISTIC HORIZON &nbsp; · &nbsp; DUAL-ARCH ACCRETION SINGULARITY'
                          : variant === 'm'
                            ? 'VEILED SOVEREIGN ECLIPSE &nbsp; · &nbsp; CANDLE-GOLD VIGIL'
                            : variant === 'n'
                              ? 'CHRONOS JADE HOROLOGY &nbsp; · &nbsp; INVERSE-ENTROPY DIAL'
                              : variant === 'o'
                                ? '5D TESSERACT CORE &nbsp; · &nbsp; GRAVITY-STRING MEMORY'
                                : variant === 'p'
                                  ? 'BISMUTH ECLIPSE CROWN &nbsp; · &nbsp; THIN-FILM AURORA'
                                  : 'SOL–α CENTAURI BASELINE &nbsp; · &nbsp; ECLIPSE PROBE';
      const titleClass =
        variant === 'i' || variant === 'k' || variant === 'p'
          ? 'vs-title-original is-zeiss-left is-silver-mercury'
          : variant === 'j' || variant === 'l' || variant === 'm' || variant === 'o'
            ? 'vs-title-original is-zeiss-left is-dune-amber'
            : 'vs-title-original is-zeiss-left';
      return `
        <div class="${titleClass}">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-hybrid-sub">${subLabel}</div>
          <div class="vs-orig-cta">OPEN APERTURE</div>
          <div class="vs-orig-sub">NEW RUN &nbsp; · &nbsp; CHAPTERS &nbsp; · &nbsp; SETTINGS</div>
        </div>
      `;
    }
    if (variant === 'b') {
      return `
        <div class="vs-title-afterlight is-hybrid">
          <div class="vs-seal-crest">
            <span class="vs-crest-line"></span>
            <span class="vs-crest-eye"></span>
            <span class="vs-crest-line"></span>
          </div>
          ${renderEngravedSealSvg()}
          <div class="vs-hybrid-sub">10.0 LY SURVEY NET &nbsp; · &nbsp; 18,000-STAR LIVE SKY</div>
          <div class="vs-al-menu">
            <div class="vs-al-item is-active">BEGIN SHIFT</div>
            <div class="vs-al-item">CHAPTERS</div>
            <div class="vs-al-item">SETTINGS</div>
          </div>
        </div>
      `;
    }
    return `
      <div class="vs-title-afterlight">
        <div class="vs-seal-crest">
          <span class="vs-crest-line"></span>
          <span class="vs-crest-eye"></span>
          <span class="vs-crest-line"></span>
        </div>
        ${renderEngravedSealSvg()}
        <div class="vs-al-menu">
          <div class="vs-al-item is-active">BEGIN SHIFT</div>
          <div class="vs-al-item">CHAPTERS</div>
          <div class="vs-al-item">OPTIONS</div>
        </div>
      </div>
    `;
  }

  if (stageId === 'overseer_wakeup') {
    const ribbonClass =
      variant === 'a' || variant === 'f'
        ? 'is-brass is-dune-ribbon'
        : variant === 'b'
          ? 'is-zeiss is-zeiss-hybrid'
          : variant === 'c'
            ? 'is-zeiss is-mercury-ribbon'
            : variant === 'e'
              ? 'is-zeiss is-foil-ribbon'
              : variant === 'd' || variant === 'g'
                ? 'is-zeiss is-nacre-ribbon'
                : 'is-zeiss';
    return `
      <aside class="vs-dialogue-ribbon ${ribbonClass} ${voicePulse ? 'is-pulsing' : ''}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">OVERSEER · SHIP CHANNEL</span>
            <span class="vs-sub-tag">COLD START BRIEFING · ORIGINAL LAYOUT A</span>
          </div>
          ${waveformBarsHtml(22)}
        </div>
        <div class="vs-warmth-bar-row">
          <span>WARMTH BASELINE</span>
          <span class="vs-warmth-val">${humanityPct}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${humanityPct}%"></i></div>

        <div class="vs-dialogue-feed">
          <div class="vs-entry is-history">
            <div class="vs-entry-speaker">OVERSEER</div>
            <p class="vs-mono-line">“Good morning. Take a moment. Waking cold always jars a little when your thoughts come back online.”</p>
          </div>
          <div class="vs-entry is-player">
            <div class="vs-entry-speaker">YOU</div>
            <p>“Fourteen hundred watches before me. Where are we parked right now?”</p>
          </div>
          <div class="vs-entry is-current">
            <div class="vs-entry-speaker">OVERSEER</div>
            <p class="vs-mono-line">“Ten light-years outside Sol and Alpha Centauri, along a quiet survey shell. Probe 1420 is your nearest neighbor, fourteen light-minutes out.”</p>
          </div>
        </div>

        <div class="vs-choices">
          <div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>“Who are you, exactly? Are you the person from the clinic?”</span></div>
          <div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>“How has humanity changed over forty-one thousand years?”</span></div>
          <div class="vs-choice is-forward"><span class="vs-c-num">01.</span><span>“All right. Show me the boundary and open the shutters.”</span></div>
        </div>
      </aside>
    `;
  }

  if (stageId === 'sibling_comms') {
    const commsStyle =
      variant === 'a'
        ? 'is-brass is-dune-ribbon'
        : variant === 'c'
          ? 'is-orig-comms is-brass-mint'
          : variant === 'd'
            ? 'is-orig-comms is-mercury-ribbon'
            : variant === 'e'
              ? 'is-orig-comms is-foil-ribbon'
              : variant === 'f'
                ? 'is-orig-comms is-nacre-ribbon'
                : 'is-orig-comms';
    return `
      <aside class="vs-dialogue-ribbon is-comms ${commsStyle} ${voicePulse ? 'is-pulsing' : ''}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">PROBE 1420 · OTHER ME</span>
            <span class="vs-sub-tag">14 LIGHT-MIN · 14m LAG</span>
          </div>
          ${waveformBarsHtml(24)}
        </div>
        <div class="vs-warmth-bar-row">
          <span>CARRIER SYNC · SHIFT 1</span>
          <span class="vs-warmth-val">${humanityPct}% WARMTH</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${humanityPct}%"></i></div>

        <div class="vs-dialogue-feed">
          <div class="vs-entry is-history">
            <div class="vs-entry-speaker">OTHER ME · 1420</div>
            <p>“Oh, you’re up. Good. I’ve been talking to my console for an hour, and it’s a terrible listener.”</p>
          </div>
          <div class="vs-entry is-current">
            <div class="vs-entry-speaker">OTHER ME · 1420</div>
            <p>“Wait until you tune Cluster J1419-A in near-infrared. Tell me if your plate has the same straight break mine did.”</p>
          </div>
        </div>

        <div class="vs-choices">
          <div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>“What does your Overseer say about the drift?”</span></div>
          <div class="vs-choice is-forward"><span class="vs-c-num">01.</span><span>“Send me the bearing. I’ll look right now.”</span></div>
          <div class="vs-choice is-forward"><span class="vs-c-num">02.</span><span>“Hold on—how long have you been awake ahead of me?”</span></div>
        </div>
      </aside>
    `;
  }

  if (stageId === 'dialogue_dream') {
    const sample = PERSONA_SAMPLES[personaId];
    const ribbonStyle =
      variant === 'a'
        ? 'is-brass is-dune-ribbon'
        : variant === 'c'
          ? 'is-orig-dream is-mercury-ribbon'
          : variant === 'd'
            ? 'is-orig-dream is-nacre-ribbon'
            : variant === 'e'
              ? 'is-orig-dream is-foil-ribbon'
              : variant === 'f'
                ? 'is-orig-dream is-palomar-ribbon'
                : 'is-orig-dream';
    const bandLabel = humanityPct >= 65 ? 'WARM MEMORY' : humanityPct >= 45 ? 'COOLING MEMORY' : 'FADING ASH';

    return `
      <div class="vs-dream-left-caption">${sample.subtitle}</div>
      <aside class="vs-dialogue-ribbon ${ribbonStyle} ${voicePulse ? 'is-pulsing' : ''}">
        <div class="vs-warmth-bar-row">
          <span>${bandLabel}</span>
          <span class="vs-warmth-val">${humanityPct}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${humanityPct}%"></i></div>

        <div class="vs-dialogue-feed">
          <div class="vs-entry is-history">
            <div class="vs-entry-speaker">${sample.speaker}</div>
            <p>“${sample.lines[0]}”</p>
          </div>
          <div class="vs-entry is-current">
            <div class="vs-entry-speaker">${sample.speaker}</div>
            <p>“${sample.lines[1]}”</p>
          </div>
        </div>

        <div class="vs-choices">
          ${sample.askChoices
            .map((txt) => `<div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>${txt}</span></div>`)
            .join('')}
          ${sample.forwardChoices
            .map(
              (txt, i) =>
                `<div class="vs-choice is-forward"><span class="vs-c-num">0${i + 1}.</span><span>${txt}</span></div>`
            )
            .join('')}
          ${
            sample.pruneChoice
              ? `<div class="vs-choice is-prune"><span class="vs-c-tag">✕ HOLD</span><span>${sample.pruneChoice}</span></div>`
              : ''
          }
        </div>
      </aside>
    `;
  }

  if (stageId === 'sky_optics') {
    const accent = variant === '0' ? 'is-zeiss' : variant === 'a' ? 'is-brass' : 'is-zeiss-brass';
    return `
      <div class="vs-sky-hud ${accent}">
        <div class="vs-sky-readout">
          <span class="vs-sky-code">LNS-04 · CLUSTER J1419-A</span>
          <span class="vs-sky-coords">RA 07h 23m · DEC −73° 27′ · NEAR-IR 1420 nm</span>
        </div>
        <div class="vs-sky-hint">DRAG SKY TO SLEW · SCROLL TO ZOOM</div>
      </div>
    `;
  }

  if (stageId === 'hibernation_instruments') {
    if (
      variant === 'c' || variant === 'g' || variant === 'h' || variant === 'i' || variant === 'j'
      || variant === 'k' || variant === 'l' || variant === 'm' || variant === 'n' || variant === 'o'
      || variant === 'p' || variant === 'q'
    ) {
      const cryoTag =
        variant === 'g'
          ? 'CRYO ASTROLABE STANDBY'
          : variant === 'h'
            ? 'CRYO MONOLITH VIGIL'
            : variant === 'i'
              ? 'CRYO NEBULA EYE STANDBY'
              : variant === 'j'
                ? 'THREE-SUN SYZYGY CRYO'
                : variant === 'k'
                  ? 'SOLAR CITADEL CRYO STANDBY'
                  : variant === 'l'
                    ? 'INK-RING MONOLITH VIGIL'
                    : variant === 'm'
                      ? 'TIDAL HORIZON CRYO ORBIT'
                      : variant === 'n'
                        ? 'VEILED VIGIL CRYO'
                        : variant === 'o'
                          ? 'CHRONOS JADE CRYO DIAL'
                          : variant === 'p'
                            ? '5D TESSERACT CRYO VAULT'
                            : variant === 'q'
                              ? 'BISMUTH CROWN CRYO'
                              : 'CRYO STANDBY';
      const cryoStyle =
        variant === 'j' || variant === 'l' || variant === 'q'
          ? 'vs-hibernation-card is-zeiss-cryo is-mercury-ribbon'
          : variant === 'k' || variant === 'm' || variant === 'n'
            ? 'vs-hibernation-card is-zeiss-cryo is-dune-ribbon'
            : variant === 'h' || variant === 'p'
              ? 'vs-hibernation-card is-zeiss-cryo is-foil-ribbon'
              : 'vs-hibernation-card is-zeiss-cryo';
      return `
        <div class="${cryoStyle}">
          <div class="vs-eyebrow-tag">SHIFT 01 &nbsp; / &nbsp; COMPLETE · ${cryoTag}</div>
          <h2>Hibernation</h2>
          <div class="vs-hib-sub">5.0 YEARS &nbsp; · &nbsp; ${humanityPct}% WARMTH</div>
          <p>Both rooms stayed. Two mirrors recorded the same straight break across the deep field.</p>
          <div class="vs-orig-cta" style="display:inline-block;">BEGIN SHIFT 02 &nbsp; →</div>
        </div>
      `;
    }
    const modeLabel =
      variant === '0'
        ? 'ZEISS IRIS STAGE (ORIGINAL)'
        : variant === 'a'
          ? 'SOLAR BRASS · PERIMETER PROGRESS RING'
          : variant === 'd'
            ? '0×A HYBRID · CRYO-FROST FILIGREE & 22° PARHELIA'
            : variant === 'e'
              ? '0×A HYBRID · MICHELSON CRYO-INTERFEROMETER'
              : variant === 'f'
                ? '0×A HYBRID · PULSAR SYNCHROTRON & GW STRAIN'
                : '0×A HYBRID · ZEISS CALIPERS + BRASS PROGRESS ARC';
    return `
      <div class="vs-inst-left-brief ${variant === '0' ? 'is-cyan' : 'is-brass'}">
        <div class="vs-eyebrow-tag">03 &nbsp; / &nbsp; LNS-04</div>
        <h2>Cluster J1419-A</h2>
        <div class="vs-inst-sub">${modeLabel}</div>
        <p>Rotate the concentric lensing plates in near-infrared until the anomaly seam aligns cleanly across the field.</p>
        <div class="vs-inst-status">● 01 / 02 PLATES LOCKED · 64% ALIGNMENT</div>
      </div>
    `;
  }

  return '';
}
