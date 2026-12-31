/**
 * Ornate engraved metallic champagne-gold title seal emblem for the live Title Screen.
 * Pure UI leaf with unique SVG gradient/filter IDs so it never collides with studio previews.
 */
export function renderTitleSealMarkup(): string {
  return `
    <div class="title-seal-block" aria-hidden="true">
      <div class="title-seal-crest">
        <span class="title-crest-line"></span>
        <span class="title-crest-eye"></span>
        <span class="title-crest-line"></span>
      </div>
      <svg class="title-engraved-seal" viewBox="0 0 680 310" fill="none">
        <defs>
          <linearGradient id="titleSealGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff8dd" />
            <stop offset="52%" stop-color="#ffdea2" />
            <stop offset="84%" stop-color="#e1ac69" />
            <stop offset="100%" stop-color="#ffe9c2" />
          </linearGradient>
          <filter id="titleSealGlow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g transform="translate(15, 22)" filter="url(#titleSealGlow)">
          <g stroke="url(#titleSealGold)" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 3V56 M44 56V4L100 55V3 M194 5H155 C133 5 133 29 155 29H177 C200 29 200 54 177 54H138 M224 5H290 M257 5V56 M300 56L332 3L364 56 M400 56V4L456 55V3 M550 9A29 26 0 1 0 550 50 M590 5H649 M590 29H641 M590 54H649" />
          </g>
          <circle cx="332" cy="47" r="3.8" fill="#ffcd89" />
          <g transform="translate(-20, 0)">
            <path
              d="M95 143L141 106V263 M293 104L194 223H328 M295 157V264 M369 143L415 106V263 M477 165A60 60 0 1 0 597 165A60 60 0 1 0 477 165 M583 204L530 266"
              stroke="url(#titleSealGold)"
              stroke-width="6.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path d="M584 169 A48 48 0 1 1 564 126" stroke="#ffdf9f" stroke-width="1.2" opacity="0.72" />
            <circle cx="537" cy="165" r="5" fill="#ffdf9f" />
          </g>
        </g>
      </svg>
      <div class="title-star-rule">
        <span class="title-rule-wing"></span>
        <span class="title-rule-star">✦</span>
        <span class="title-rule-wing"></span>
      </div>
    </div>
  `;
}
