import { uiCopy } from '../../../content';
import type { ScaleClass } from '../../../engine/OpticsScene';

const SCALE_ETCH_PREFIX: Record<ScaleClass, string> = {
  planet: 'AU',
  star_system: 'LY',
  nebula: 'KLY',
  galaxy: 'MLY',
  galaxy_cluster: 'BLY',
  horizon_anomaly: '93 BLY',
};

export function getScaleLabel(scaleClass: ScaleClass | undefined): string {
  const key = scaleClass ?? 'star_system';
  const labels = uiCopy.sky.scaleLabels as Record<string, string>;
  return labels[key] ?? 'STAR SYSTEM';
}

export function getScaleMicroEtch(scaleClass: ScaleClass): string {
  return `${SCALE_ETCH_PREFIX[scaleClass]} · ${getScaleLabel(scaleClass)}`;
}

export function renderScaleGlyphSvg(scaleClass: ScaleClass): string {
  let core = '';
  switch (scaleClass) {
    case 'planet':
      core =
        '<circle cx="10" cy="10" r="2.7" /><ellipse cx="10" cy="10" rx="6.2" ry="2.0" transform="rotate(-24 10 10)" />';
      break;
    case 'nebula':
      core =
        '<path d="M5.6 11.4 C4.8 8.4 7.0 6.0 9.8 6.4 C12.4 5.2 15.2 7.5 14.3 10.4 C15.2 12.8 12.4 14.6 9.5 13.8 C7.0 14.6 5.0 13.2 5.6 11.4 Z" /><circle cx="10" cy="10" r="1.2" />';
      break;
    case 'galaxy':
      core =
        '<path d="M10 10 C12.6 7.5 14.8 8.6 14.2 11.4 M10 10 C7.4 12.5 5.2 11.4 5.8 8.6" /><ellipse cx="10" cy="10" rx="5.5" ry="2.5" transform="rotate(-28 10 10)" stroke-dasharray="1.6 1.8" /><circle cx="10" cy="10" r="1.2" />';
      break;
    case 'galaxy_cluster':
      core =
        '<circle cx="7.4" cy="8.4" r="1.3" /><circle cx="12.6" cy="8.7" r="1.1" /><circle cx="10.2" cy="12.9" r="1.2" /><path d="M4.8 11.4 A 6.2 6.2 0 0 1 13.6 5.2" />';
      break;
    case 'horizon_anomaly':
      core =
        '<polygon points="10,4.2 15.6,10 10,15.8 4.4,10" /><polygon points="10,7.0 12.8,10 10,13.0 7.2,10" /><line x1="3.4" y1="10" x2="6.0" y2="10" /><line x1="14.0" y1="10" x2="16.6" y2="10" />';
      break;
    case 'star_system':
    default:
      core =
        '<path d="M10 3.8 L11.0 9.0 L16.2 10 L11.0 11.0 L10 16.2 L9.0 11.0 L3.8 10 L9.0 9.0 Z" /><circle cx="13.6" cy="6.4" r="1.0" />';
      break;
  }

  return `<svg class="sky-glyph" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
    <polygon class="glyph-bleed-hex" points="10,0.9 18.1,5.4 18.1,14.6 10,19.1 1.9,14.6 1.9,5.4" fill="none" />
    <circle class="glyph-ring" cx="10" cy="10" r="8.2" fill="none" />
    <g class="glyph-core" fill="none">${core}</g>
    <path class="glyph-decoded-arc" d="M 4.4 10.6 A 6.4 6.4 0 0 0 15.6 7.4" fill="none" />
    <path class="glyph-decoded-check" d="M 7.3 10.2 L 9.4 12.3 L 13.5 7.9" fill="none" />
  </svg>`;
}

