import type { HapticPattern } from '../../../platform/PlatformAdapter';

/**
 * What an instrument may ask of the device. The shell installs the real services at boot
 * (`setMinigameServices`); until then, and in tests and studios, they are no-ops. Instruments
 * call these instead of importing the platform singleton, so the Phase 6 input and haptics
 * adapters stay one seam.
 */
export interface MinigameServices {
  haptic(pattern: HapticPattern, strength?: number): void;
}

const NOOP: MinigameServices = { haptic: () => {} };
let services: MinigameServices = NOOP;

export function setMinigameServices(next: MinigameServices | null): void {
  services = next ?? NOOP;
}

/** Fire a haptic pattern through the installed services. */
export function haptic(pattern: HapticPattern, strength?: number): void {
  services.haptic(pattern, strength);
}
