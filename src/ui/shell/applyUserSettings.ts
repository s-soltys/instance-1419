import type { UserSettings } from '../../engine/SettingsStore';
import { platform } from '../../platform/PlatformAdapter';
import type { ShellParts } from './composeShell';

/** Push the player's settings into audio, voice, haptics, dialogue pacing and the stage. */
export function applyUserSettings(p: ShellParts, s: UserSettings): void {
  p.audio.setMix({
    muted: !s.masterEnabled,
    master: s.masterVolume,
    ambience: s.musicVolume,
    sfx: s.sfxVolume,
    musicEnabled: s.musicEnabled,
    sfxEnabled: s.sfxEnabled,
    voiceDuckingEnabled: s.voiceDucking,
  });
  p.voice.setEnabled(s.masterEnabled && s.voiceEnabled);
  p.voice.setVolume?.(s.voiceVolume);
  platform.setHapticsEnabled(s.hapticsEnabled);
  p.dialogueFeed.setPacingMode(s.dialoguePacing);
  if (!s.autoEngageInstrument) {
    p.sky.cancelAutoDive(false);
  }

  const stage = p.root.querySelector<HTMLElement>('.stage');
  if (stage) {
    stage.dataset.textSize = s.textSize;
  }
  const showPill = s.feedbackMode || p.feedbackUrlEnabled;
  if (p.feedbackOverlay) p.feedbackOverlay.setFloatingPillVisible(showPill);
  else if (showPill) void p.ensureFeedbackOverlay();
}
