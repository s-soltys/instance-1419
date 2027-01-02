import type { InstrumentVariants } from './instrumentVariants';
import { orbitAtlas } from './orbitAtlas';
import { orbitBinary } from './orbitBinary';
import { orbitBlink } from './orbitBlink';
import { orbitCross } from './orbitCross';
import { orbitPulsar } from './orbitPulsar';
import { orbitRadio } from './orbitRadio';
import { orbitTransit } from './orbitTransit';

export const orbitDetails: Record<string, InstrumentVariants> = {
  exoplanet_transit: orbitTransit,
  binary_mass_scale: orbitBinary,
  einstein_cross: orbitCross,
  pulsar_echo: orbitPulsar,
  constellation_recall: orbitAtlas,
  blink_spotter: orbitBlink,
  radio_triangulation: orbitRadio,
};
