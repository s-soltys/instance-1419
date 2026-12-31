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
  // Director studios are stripped from release builds (VITE_DEV_TOOLS=0 → dead branch, no chunk emitted).
  if (import.meta.env.VITE_DEV_TOOLS !== '0') {
    if (params.get('review') === '1' || params.get('effects') === '1' || params.get('studio') === 'review') {
      void import('./studio/review/EffectsReviewApp').then((m) => m.mountEffectsReview(appRoot));
      return;
    }
    if (params.get('visualstudio') === '1' || params.get('studio') === 'visual') {
      void import('./studio/visual/VisualStudioApp').then((m) => m.mountVisualStudio(appRoot));
      return;
    }
    if (params.get('minigamestudio') === '1' || params.get('studio') === 'minigames') {
      void import('./studio/minigames/MinigameStudioApp').then((m) => m.mountMinigameStudio(appRoot));
      return;
    }
    if (params.get('endgamestudio') === '1' || params.get('studio') === 'endgame') {
      void import('./studio/endgame/EndgameStudioApp').then((m) => m.mountEndgameStudio(appRoot));
      return;
    }
    if (params.get('dreamstudio') === '1' || params.get('studio') === 'dream') {
      void import('./studio/dream/DreamStudioApp').then((m) => m.mountDreamStudio(appRoot));
      return;
    }
    if (params.get('studio') === '1' || params.get('cast') === '1') {
      void import('./studio/CastStudioApp').then((m) => m.mountCastStudio(appRoot));
      return;
    }
  }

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

  // Live In-Game Look Tuner (?tune=1): play the real game while tuning each section & leaving feedback.
  if (import.meta.env.VITE_DEV_TOOLS !== '0' && params.get('tune') === '1') {
    void import('./studio/live/LiveGameTuner').then((m) => m.mountLiveGameTuner(appRoot, store, dream, ui));
  }
}

bootstrap();
