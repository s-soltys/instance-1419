import './ui/styles.css';
import { AudioEngine } from './engine/AudioEngine';
import { DialogueRunner } from './engine/DialogueRunner';
import { DreamCanvas } from './engine/DreamCanvas';
import { MinigameRegistry } from './engine/minigames/MinigameRegistry';
import { OpticsScene } from './engine/OpticsScene';
import { SettingsStore } from './engine/SettingsStore';
import { StateStore } from './engine/StateStore';
import { StoryletScheduler } from './engine/StoryletScheduler';
import { TargetShowcaseScene } from './engine/TargetShowcaseScene';
import { VoiceEngine } from './engine/voice/VoiceEngine';
import { AppShell } from './ui/shell/AppShell';
import { applyFlagAttributes } from './platform/featureFlags';

function bootstrap(): void {
  const appRoot = document.getElementById('app');
  if (!appRoot) {
    throw new Error('Missing #app root container');
  }

  const params = new URLSearchParams(window.location.search);

  applyFlagAttributes();
  const store = new StateStore();
  const settings = new SettingsStore();
  const audio = new AudioEngine();
  const voice = new VoiceEngine(audio);
  const scheduler = new StoryletScheduler();
  const minigames = new MinigameRegistry();
  const dialogue = new DialogueRunner(store, (cue) => audio.playCue(cue));

  const ui = new AppShell(appRoot, store, audio, voice, dialogue, scheduler, minigames, settings);
  const optics = new OpticsScene(
    ui.getOpticsMount(),
    (telemetry) => ui.onOpticsTelemetry(telemetry),
    (spec) => ui.onScanComplete(spec)
  );
  const showcase = new TargetShowcaseScene(ui.getShowcaseMount(), (t) => ui.onShowcaseTelemetry(t));
  const dream = new DreamCanvas(ui.getDreamMount());

  ui.attachRenderers(optics, showcase, dream);

  // Unified dev mode (?dev=1, with ?tune=1 alias): Scene Tuner loads lazily inside the single Director mode.
  const devMode = import.meta.env.DEV || params.get('dev') === '1' || params.get('tune') === '1';
  if (import.meta.env.VITE_DEV_TOOLS !== '0' && devMode) {
    let tunerPromise: Promise<{ toggle(forceOpen?: boolean): void }> | null = null;
    const openTuner = (forceOpen?: boolean) => {
      if (!tunerPromise) {
        tunerPromise = import('./studio/live/LiveGameTuner').then((m) =>
          m.mountLiveGameTuner(appRoot, store, dream, ui),
        );
        return;
      }
      void tunerPromise.then((tuner) => tuner.toggle(forceOpen));
    };
    window.addEventListener('i1419:toggle-tuner', (ev) => {
      const detail = (ev as CustomEvent<{ open?: boolean }>).detail;
      openTuner(detail?.open);
    });
    window.addEventListener('keydown', (ev) => {
      if (tunerPromise || !ev.shiftKey || ev.key.toLowerCase() !== 't' || ev.repeat) return;
      if (ev.target instanceof HTMLElement && ev.target.closest('input, textarea, select, [contenteditable="true"]')) return;
      ev.preventDefault();
      openTuner(true);
    });
    if (params.get('dev') === '1' || params.get('tuner') === '1' || params.get('tune') === '1' || params.has('area') || params.has('scene')) {
      openTuner(true);
    }
  }
}

bootstrap();
