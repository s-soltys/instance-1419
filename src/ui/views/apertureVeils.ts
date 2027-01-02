import type { ApertureOpticalState } from './wakeupBriefingEffects';

export function styleApertureVeils(
  blurVeil: HTMLElement, innerLens: HTMLElement, optics: ApertureOpticalState, cx: number,
): void {
  const innerEdge = Math.max(0, optics.sweepR - optics.featherPx * 0.45);
  const outerEdge = optics.sweepR + optics.featherPx * 0.55;
  const outerMask = `radial-gradient(circle at ${cx.toFixed(1)}px 50%, transparent ${innerEdge.toFixed(1)}px, black ${outerEdge.toFixed(1)}px)`;
  const innerMask = `radial-gradient(circle at ${cx.toFixed(1)}px 50%, black 0px, black ${innerEdge.toFixed(1)}px, transparent ${outerEdge.toFixed(1)}px)`;
  const outerFilter = `blur(${optics.outerBlurPx.toFixed(1)}px) brightness(0.97)`;
  blurVeil.style.display = 'block';
  blurVeil.style.backdropFilter = outerFilter;
  blurVeil.style.setProperty('-webkit-backdrop-filter', outerFilter);
  blurVeil.style.background = `rgba(2, 5, 13, ${optics.outerDim.toFixed(3)})`;
  blurVeil.style.maskImage = outerMask;
  blurVeil.style.setProperty('-webkit-mask-image', outerMask);
  const innerFilter = `brightness(${optics.innerBrightness.toFixed(3)}) contrast(1.05)`;
  innerLens.style.display = 'block';
  innerLens.style.backdropFilter = innerFilter;
  innerLens.style.setProperty('-webkit-backdrop-filter', innerFilter);
  innerLens.style.background = `radial-gradient(circle at ${cx.toFixed(1)}px 50%, rgba(196, 232, 255, ${(optics.innerGlow * 1.1).toFixed(3)}) 0%, rgba(144, 212, 246, ${(optics.innerGlow * 0.5).toFixed(3)}) 68%, rgba(0, 0, 0, 0) 100%)`;
  innerLens.style.maskImage = innerMask;
  innerLens.style.setProperty('-webkit-mask-image', innerMask);
}
