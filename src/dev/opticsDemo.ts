import type { DevHarnessBridge } from './DevHarness';
import type { DevBridgeHost } from './devBridge';

/** Review links start the real instruments. Feature selection remains independent for A/B comparisons. */
export function openOpticsDemo(bridge: DevHarnessBridge, host: DevBridgeHost): boolean {
  const params = new URLSearchParams(window.location.search);
  if (params.get('dev') !== '1') return false;
  const demo = params.get('optics');
  if (demo === 'iris') {
    bridge.jumpToIntroStage('prologue');
    host.dream.setActive(false);
    host.root.querySelector('#dream-layer')?.classList.add('hidden');
    host.prologue.startPrologueWakeup('intro_overseer_wakeup_aperture');
  } else if (demo === 'lens' || demo === 'carina') {
    bridge.jumpToIntroStage('complete');
    bridge.launchMinigame(demo === 'lens' ? 'lens_focus' : 'wave_shaper', 82, .45, 0);
  } else return false;
  return true;
}
