/**
 * Single-line ornate engraved metallic champagne-gold title seal emblem for the live Title Screen.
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
      <svg class="title-engraved-seal" viewBox="0 0 956 84" fill="none">
        <defs>
          <linearGradient id="titleSealGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff8dd" />
            <stop offset="52%" stop-color="#ffdea2" />
            <stop offset="84%" stop-color="#e1ac69" />
            <stop offset="100%" stop-color="#ffe9c2" />
          </linearGradient>
          <filter id="titleSealGlow" x="-8%" y="-25%" width="116%" height="150%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g transform="translate(15, 14)" filter="url(#titleSealGlow)">
          <g stroke="url(#titleSealGold)" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 3V56 M44 56V4L100 55V3 M194 5H155 C133 5 133 29 155 29H177 C200 29 200 54 177 54H138 M224 5H290 M257 5V56 M300 56L332 3L364 56 M400 56V4L456 55V3 M550 9A29 26 0 1 0 550 50 M590 5H649 M590 29H641 M590 54H649" />
            <path d="M674 30H706" />
            <path d="M732 16L748 4V56 M809 4L776 43H821 M810 21V56 M842 16L858 4V56 M886 22A18 18 0 1 0 922 22A18 18 0 1 0 886 22 M919 35L901 56" />
          </g>
          <circle cx="332" cy="47" r="3.8" fill="#ffcd89" />
          <path d="M919 23A14 14 0 1 1 912 10" stroke="#ffdf9f" stroke-width="1.1" opacity="0.72" />
          <circle cx="904" cy="22" r="2.1" fill="#ffdf9f" />
        </g>
      </svg>
    </div>
  `;
}
