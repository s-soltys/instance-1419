import type { InstrumentVariants } from './instrumentVariants';
import { coronaVariants } from './deepCorona';
import { loupeVariants } from './deepLoupe';
import { parallaxVariants } from './deepParallax';
import { pulseVariants } from './deepPulse';
import { seamVariants } from './deepSeam';
import { stackVariants } from './deepStack';

export const deepDetails: Record<string, InstrumentVariants> = {
  coronagraph_mask: coronaVariants,
  exposure_stacker: stackVariants,
  cepheid_ladder: pulseVariants,
  horizon_seam_stitcher: seamVariants,
  multiband_loupe: loupeVariants,
  parallax_depth: parallaxVariants,
};
