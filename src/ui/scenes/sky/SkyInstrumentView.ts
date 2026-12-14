import type { AnomalySpec, OpticsTelemetry, ScaleClass } from '../../../engine/OpticsScene';
import type { GameState } from '../../../engine/StateStore';
import { getScaleMicroEtch, renderScaleGlyphSvg } from '../shared/scaleGlyphs';
import type { SkyRefs } from '../shared/skyRefs';

interface MarkerDomCache {
  lastTransform: string;
  lastOpacity: string;
  lastOffscreen: boolean;
  lastFlip: boolean;
}

/** Distance from a marker button's edge to its glyph centre (8px padding + half the 14px glyph). */
const GLYPH_ANCHOR_PX = 15;
/** Past this screen fraction the name tag sits left of its glyph so it stays on screen. */
const FLIP_TAG_AT_X = 0.68;

const LOCK_RING_CIRCUMFERENCE = 477.52;

/**
 * Per-frame rendering of the sky instrument: RA/Dec rulers, reticle scale and state, lock ring,
 * zoom ladder and the projected target markers. Pure presentation: it reads telemetry and state
 * and writes the DOM, caching every written value so a frame with no change touches nothing.
 */
export class SkyInstrumentView {
  readonly markerEls = new Map<string, HTMLButtonElement>();
  private readonly markerCache = new Map<string, MarkerDomCache>();
  private zoomTrackH = 92;

  private lastZoomText = '';
  private lastStageText = '';
  private lastFillTransform = '';
  private lastNeedleTransform = '';
  private lastReticleScale = '';
  private lastRaTransform = '';
  private lastDecTransform = '';
  private lastLockOffset = -1;
  private lastTargetState = '';
  private lastScaleClass = '';

  constructor(private readonly refs: SkyRefs) {}

  initMarkers(container: HTMLElement, specs: AnomalySpec[], onSelect: (spec: AnomalySpec) => void): void {
    container.innerHTML = '';
    this.markerEls.clear();
    this.markerCache.clear();

    for (const spec of specs) {
      const scaleClass: ScaleClass = spec.scaleClass ?? 'star_system';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sky-marker';
      btn.style.display = 'flex';
      btn.dataset.anomalyId = spec.id;
      btn.dataset.scaleClass = scaleClass;
      btn.innerHTML = `
        ${renderScaleGlyphSvg(scaleClass)}
        <span class="m-tag">${spec.label}<span class="m-nm">${spec.bandName}</span></span>
      `;
      btn.addEventListener('click', () => onSelect(spec));
      container.appendChild(btn);
      this.markerEls.set(spec.id, btn);
      this.markerCache.set(spec.id, { lastTransform: '', lastOpacity: '', lastOffscreen: false, lastFlip: false });
    }
  }

  updateTrackHeight(): void {
    const h = this.refs.zoomTrack?.clientHeight;
    if (h && h > 0) this.zoomTrackH = h;
  }

  /** Forget the reticle state caches (new run). */
  resetReticle(): void {
    this.lastScaleClass = '';
    this.lastTargetState = '';
    if (this.refs.reticleEl) delete this.refs.reticleEl.dataset.targetState;
  }

  render(t: OpticsTelemetry, state: GameState, viewport: { width: number; height: number }): void {
    const refs = this.refs;
    const focusedId = t.focusedAnomaly?.id ?? null;
    const isFocusedDecoded = Boolean(focusedId && state.decodedMinigameTargets.includes(focusedId));
    const isFocusedScanned = Boolean(focusedId && state.scannedAnomalyIds.includes(focusedId));

    if (refs.raTicks) {
      let raOff = (-t.raDeg * 6) % 140;
      if (raOff > 0) raOff -= 140;
      const raTr = `translate3d(${raOff.toFixed(1)}px,0,0)`;
      if (raTr !== this.lastRaTransform) {
        this.lastRaTransform = raTr;
        refs.raTicks.style.transform = raTr;
      }
    }
    if (refs.decTicks) {
      let decOff = (t.decDeg * 6) % 140;
      if (decOff > 0) decOff -= 140;
      const decTr = `translate3d(0,${decOff.toFixed(1)}px,0)`;
      if (decTr !== this.lastDecTransform) {
        this.lastDecTransform = decTr;
        refs.decTicks.style.transform = decTr;
      }
    }
    if (refs.reticleEl) {
      const sc = (1.08 - 0.22 * t.zoomNorm).toFixed(3);
      if (sc !== this.lastReticleScale) {
        this.lastReticleScale = sc;
        refs.reticleEl.style.transform = `translate(-50%, -50%) scale(${sc})`;
      }
    }

    this.renderMarkers(t, state, viewport);

    const zoomText = `${t.zoomX.toFixed(1)}×`;
    if (refs.zoomLabel && zoomText !== this.lastZoomText) {
      this.lastZoomText = zoomText;
      refs.zoomLabel.textContent = zoomText;
    }
    if (refs.stageLabel && t.zoomStage !== this.lastStageText) {
      this.lastStageText = t.zoomStage;
      refs.stageLabel.textContent = t.zoomStage;
    }
    const fillTr = `scaleY(${t.zoomNorm.toFixed(4)})`;
    if (refs.zoomFill && fillTr !== this.lastFillTransform) {
      this.lastFillTransform = fillTr;
      refs.zoomFill.style.transform = fillTr;
    }
    const needleTr = `translate3d(0,${(-t.zoomNorm * this.zoomTrackH).toFixed(1)}px,0)`;
    if (refs.zoomNeedle && needleTr !== this.lastNeedleTransform) {
      this.lastNeedleTransform = needleTr;
      refs.zoomNeedle.style.transform = needleTr;
    }

    const nextTargetState = isFocusedDecoded
      ? 'completed'
      : isFocusedScanned
        ? 'locked'
        : t.focusedAnomaly
          ? 'scanning'
          : '';
    if (nextTargetState !== this.lastTargetState) {
      this.lastTargetState = nextTargetState;
      if (refs.reticleEl) {
        if (nextTargetState) refs.reticleEl.dataset.targetState = nextTargetState;
        else delete refs.reticleEl.dataset.targetState;
      }
    }

    if (refs.lockRing) {
      const effectiveLock = isFocusedDecoded ? 0 : t.lockProgress;
      const nextOffset = Math.round(LOCK_RING_CIRCUMFERENCE * (1 - effectiveLock) * 10) / 10;
      if (nextOffset !== this.lastLockOffset) {
        this.lastLockOffset = nextOffset;
        refs.lockRing.setAttribute('stroke-dashoffset', String(nextOffset));
      }
    }

    const focusedScale: ScaleClass | '' = t.focusedAnomaly ? (t.focusedAnomaly.scaleClass ?? 'star_system') : '';
    if (focusedScale !== this.lastScaleClass) {
      this.lastScaleClass = focusedScale;
      if (refs.reticleEl) {
        if (focusedScale) refs.reticleEl.dataset.scaleClass = focusedScale;
        else delete refs.reticleEl.dataset.scaleClass;
      }
      if (refs.reticleScaleEtch) {
        refs.reticleScaleEtch.textContent = focusedScale ? getScaleMicroEtch(focusedScale) : '';
      }
    }
  }

  private renderMarkers(t: OpticsTelemetry, state: GameState, vp: { width: number; height: number }): void {
    // Only display markers projected by OpticsScene (filtered by setVisibleTargetIds)
    const visibleIds = new Set(t.markers.map((m) => m.id));
    for (const [id, el] of this.markerEls.entries()) {
      if (!visibleIds.has(id)) {
        if (el.style.display !== 'none') el.style.display = 'none';
      } else if (el.style.display !== 'flex') {
        el.style.display = 'flex';
      }
    }

    const decodedSet = new Set(state.decodedMinigameTargets);
    const scannedSet = new Set(state.scannedAnomalyIds);
    for (let i = 0; i < t.markers.length; i++) {
      const m = t.markers[i];
      const el = this.markerEls.get(m.id);
      const cache = this.markerCache.get(m.id);
      if (!el || !cache) continue;

      const isDecoded = m.isDecoded || decodedSet.has(m.id);
      const isScanned = scannedSet.has(m.id);
      el.classList.toggle('scanned', isScanned);
      el.classList.toggle('decoded', isDecoded);
      el.classList.toggle('is-required', m.isRequired);
      el.classList.toggle('is-optional', !m.isRequired);
      el.classList.toggle('is-anomaly-bleed', m.anomalyBleed >= 0.3);

      const inSafeLens = m.inView && m.x > 0.14 && m.x < 0.86 && m.y > 0.14 && m.y < 0.76;
      let nx = m.x;
      let ny = m.y;
      let op = isDecoded ? '0.45' : '0.88';
      const isOffscreen = !inSafeLens;
      if (isOffscreen) {
        nx = Math.max(0.08, Math.min(0.92, 0.5 + Math.cos(m.edgeAngleRad) * 0.42));
        ny = Math.max(0.14, Math.min(0.8, 0.5 + Math.sin(m.edgeAngleRad) * 0.34));
        op = isDecoded ? '0.32' : '0.45';
      } else {
        const distCenter = Math.hypot(m.x - 0.5, m.y - 0.5);
        if (distCenter < 0.09) op = '0';
      }
      if (isOffscreen !== cache.lastOffscreen) {
        cache.lastOffscreen = isOffscreen;
        el.classList.toggle('offscreen', isOffscreen);
      }
      // Anchor the glyph, not the whole button, on the target so the name tag sits beside
      // the star instead of being written through it.
      const flip = nx > FLIP_TAG_AT_X;
      if (flip !== cache.lastFlip) {
        cache.lastFlip = flip;
        el.classList.toggle('tag-left', flip);
      }
      const anchor = flip
        ? `translate(-100%,-50%) translate(${GLYPH_ANCHOR_PX}px,0)`
        : `translate(-${GLYPH_ANCHOR_PX}px,-50%)`;
      const tr = `translate3d(${(nx * vp.width).toFixed(1)}px,${(ny * vp.height).toFixed(1)}px,0) ${anchor}`;
      if (tr !== cache.lastTransform) {
        cache.lastTransform = tr;
        el.style.transform = tr;
      }
      if (op !== cache.lastOpacity) {
        cache.lastOpacity = op;
        el.style.opacity = op;
      }
    }
  }
}
