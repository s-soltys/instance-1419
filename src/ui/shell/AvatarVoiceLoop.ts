import { RenderLoop } from '../../engine/render/RenderLoop';
import type { VoiceEngine } from '../../engine/voice/VoiceEngine';
import { updateAvatarVoiceAnimations } from '../kit/SpeakerAvatar';

/** Animates the speaking avatar's mouth to the voice amplitude while a line plays. */
export class AvatarVoiceLoop {
  private readonly frames = new RenderLoop();
  private unbindVoiceSub: (() => void) | null = null;

  constructor(
    private readonly root: HTMLElement,
    private readonly voice: VoiceEngine
  ) {}

  private readonly tick = (): void => {
    const speaker = this.voice.getActiveSpeaker();
    if (speaker === null) this.frames.stop();
    updateAvatarVoiceAnimations(this.root, speaker, speaker === null ? 0 : this.voice.getAmplitude());
  };

  private startIfNeeded(): void {
    this.frames.start(this.tick);
    this.tick();
  }

  bind(): void {
    this.unbindVoiceSub?.();
    const sub = this.voice.subscribe?.((speaker) => {
      if (speaker !== null) {
        this.startIfNeeded();
      } else {
        this.frames.stop();
        updateAvatarVoiceAnimations(this.root, null, 0);
      }
    });
    this.unbindVoiceSub = typeof sub === 'function' ? sub : null;
    if (this.voice.getActiveSpeaker() !== null) {
      this.startIfNeeded();
    }
  }
}
