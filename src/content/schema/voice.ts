/** Content schema types (shapes of content JSON). The engine imports these; content never imports the engine. */

export interface VoiceProfile {
  voiced?: boolean;
  webSpeech?: { pitch: number; rate: number };
}
