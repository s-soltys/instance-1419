import type { InstrumentVariants } from './instrumentVariants';
import { dispersion, prism, wave } from './signalSpectrum';
import { fringe, lens, polarizer, slingshot } from './signalPlates';

export const signalDetails: Record<string, InstrumentVariants> = {
  wave_shaper: wave,
  light_dispersion: dispersion,
  spectral_prism: prism,
  michelson_fringe: fringe,
  polarization_filter: polarizer,
  lens_focus: lens,
  gravity_slingshot: slingshot,
};
