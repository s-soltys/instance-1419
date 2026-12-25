import type { AnomalySpec } from '../../../engine/OpticsScene';
import type { GameState } from '../../../engine/StateStore';
import { uiCopy } from '../../../content';
import { getShiftDef, getUnlockedAnomalyIds } from '../../../engine/flow/shiftRules';

/** The bearing index beside the sky (required / optional / archived targets) and the marker classes. */
export function renderBearingIndex(
  nav: HTMLElement,
  specs: AnomalySpec[],
  state: GameState,
  markerEls: Map<string, HTMLButtonElement>,
  handlers: {
    onHover: () => void;
    onSelect: (targetId: string, alreadyScanned: boolean) => void;
  }
): void {
  const scanned = new Set(state.scannedAnomalyIds);
  const decoded = new Set(state.decodedMinigameTargets);
  const expired = new Set(state.expiredOptionalTargets ?? []);
  const unlockedSet = new Set(getUnlockedAnomalyIds(state));
  const shiftDef = getShiftDef(state.shift);
  const reqSet = new Set(shiftDef.requiredTargets ?? []);
  const optSet = new Set(shiftDef.optionalTargets ?? []);
  const currentShiftSet = new Set(shiftDef.targetAnomalies ?? []);

  const headerHtml =
    shiftDef.shiftMandate && (state.introStage === 'complete' || state.introStage === 'mg_2_done')
      ? `<div class="bearing-index-head"><span class="bearing-shift-tag">SHIFT ${state.shift} SURVEY</span><span class="bearing-mandate">${shiftDef.shiftMandate}</span></div>`
      : '';

  const visibleSpecs = specs.filter((spec) => unlockedSet.has(spec.id));
  // From Shift 2 on, an earlier shift's target that is logged or expired is done: it goes in the
  // folded archive, so the open list holds only what this shift can still act on.
  const isPriorClosed = (id: string): boolean =>
    state.shift > 1 && !currentShiftSet.has(id) && (decoded.has(id) || expired.has(id));
  const shiftOrder = (id: string): number => {
    const idx = (shiftDef.targetAnomalies ?? []).indexOf(id);
    return idx === -1 ? Number.MAX_SAFE_INTEGER : idx;
  };
  const activeSpecs = visibleSpecs
    .filter((spec) => !isPriorClosed(spec.id))
    .sort((a, b) => shiftOrder(a.id) - shiftOrder(b.id));
  const priorCompletedSpecs = visibleSpecs.filter((spec) => isPriorClosed(spec.id));

  const renderLink = (spec: AnomalySpec, isPrior = false): string => {
    const isDecoded = decoded.has(spec.id);
    const isScanned = scanned.has(spec.id);
    const isExpired = !isDecoded && expired.has(spec.id);
    const isReq = reqSet.has(spec.id);
    const isOpt = optSet.has(spec.id);
    // Required targets need no tag: the list is the to-do list. Optional ones say so in plain words.
    const roleTag = isOpt && !isReq ? uiCopy.sky.optionalTag : '';
    const badge = isDecoded
      ? '✓ LOGGED'
      : isExpired
        ? 'EXPIRED'
        : isScanned
          ? `${spec.actionVerb ?? 'CALIBRATE'} ▸`
          : roleTag
            ? `${roleTag} · ${spec.bandName}`
            : spec.bandName;
    const cls = [
      'bearing-link',
      isReq ? 'is-required' : isOpt ? 'is-optional' : '',
      isDecoded ? 'decoded' : isScanned ? 'scanned' : '',
      isExpired ? 'is-expired' : '',
      isPrior ? 'is-prior' : '',
    ]
      .filter(Boolean)
      .join(' ');
    return `
      <button class="${cls}" data-bearing-id="${spec.id}" type="button">
        ${spec.label}<span>${badge}</span>
      </button>
    `;
  };

  const itemsHtml = activeSpecs.map((sp) => renderLink(sp, false)).join('');
  const priorHtml =
    priorCompletedSpecs.length > 0
      ? `
        <details class="bearing-prior-group">
          <summary>PRIOR SHIFTS ARCHIVED (${priorCompletedSpecs.length})</summary>
          <div class="bearing-prior-list">
            ${priorCompletedSpecs.map((sp) => renderLink(sp, true)).join('')}
          </div>
        </details>
      `
      : '';

  nav.innerHTML = headerHtml + itemsHtml + priorHtml;

  nav.querySelectorAll<HTMLButtonElement>('.bearing-link').forEach((btn) => {
    btn.addEventListener('mouseenter', () => handlers.onHover());
    btn.addEventListener('click', () => {
      const id = btn.dataset.bearingId!;
      handlers.onSelect(id, scanned.has(id));
    });
  });

  for (const [id, el] of markerEls.entries()) {
    const isReq = reqSet.has(id);
    const isOpt = optSet.has(id);
    const isPriorDone = isPriorClosed(id) && decoded.has(id);
    el.classList.toggle('scanned', scanned.has(id));
    el.classList.toggle('decoded', decoded.has(id));
    el.classList.toggle('is-required', isReq);
    el.classList.toggle('is-optional', isOpt || !isReq);
    el.classList.toggle('is-prior-decoded', isPriorDone);
    el.classList.toggle('is-expired', !decoded.has(id) && expired.has(id));
  }
}
