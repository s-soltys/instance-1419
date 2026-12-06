import type { VoiceEngine } from '../../engine/voice/VoiceEngine';
import { updateAvatarVoiceAnimations } from '../kit/SpeakerAvatar';

/** Animates the speaking avatar's mouth to the voice amplitude while a line plays. */
export class AvatarVoiceLoop {
  private avatarAnimRaf = 0;
  private unbindVoiceSub: (() => void) | null = null;

  constructor(
    private readonly root: HTMLElement,
    private readonly voice: VoiceEngine
  ) {}

  private startIfNeeded(): void {
    if (this.avatarAnimRaf) return;
    const tick = () => {
      const speaker = this.voice.getActiveSpeaker();
      if (speaker === null) {
        this.avatarAnimRaf = 0;
        updateAvatarVoiceAnimations(this.root, null, 0);
        return;
      }
      updateAvatarVoiceAnimations(this.root, speaker, this.voice.getAmplitude());
      this.avatarAnimRaf = requestAnimationFrame(tick);
    };
    tick();
  }

  bind(): void {
    this.unbindVoiceSub?.();
    const sub = this.voice.subscribe?.((speaker) => {
      if (speaker !== null) {
        this.startIfNeeded();
      } else {
        if (this.avatarAnimRaf) {
          cancelAnimationFrame(this.avatarAnimRaf);
          this.avatarAnimRaf = 0;
        }
        updateAvatarVoiceAnimations(this.root, null, 0);
      }
    });
    this.unbindVoiceSub = typeof sub === 'function' ? sub : null;
    if (this.voice.getActiveSpeaker() !== null) {
      this.startIfNeeded();
    }
  }
}
