import type { InstrumentCopyId } from '../../engine/minigames/core/instrumentCopy';

/** Director-facing observations. The third line suggests a specific interaction to audition. */
export const reviewNotes: Record<InstrumentCopyId, [string, string, string]> = {
  constellation_recall: [
    'In bright dust, the comet trail and the stars it visited were hard to separate.',
    'Numbered flashes and dark rims carry the sequence through the bright regions. Arrow keys move between stars by position.',
    'Replay a sequence with R. On the last pass, follow the tip of the comet past a decoy.',
  ],
  spectral_prism: [
    'The small samples made similar spectra hard to compare. A nearby line could get credit for the wrong match.',
    'Larger spectra share a wavelength scale. Hover previews the contribution of an element, and each line gets its own match.',
    'Hover an element before selecting it. In the last pass, find the right mix and slide the entire pattern.',
  ],
  lens_focus: [
    'Rotation and focus competed for attention. A nearly aligned ring could slip as the mouse left it.',
    'Shape pairs supplement color, the rings preserve image proportions, and releasing near alignment seats the ring.',
    'Turn the outer ring and release just short of the mark. On the next pass, try the wheel for focus.',
  ],
  wave_shaper: [
    'The solid fill crowded the reference line. It took trial and error to connect each knob to its effect.',
    'A luminous trace leaves the dashed reference exposed. Numbered controls show which axis is engaged. Waiting to study the wave carries no penalty.',
    'Set spacing before timing. Then try the final pass and isolate the small bend with the fourth control.',
  ],
  polarization_filter: [
    'The original stripes gave little sense of what was hidden behind the glare.',
    'The moving veil opens onto sky detail. The rim scale and two handles keep the angle visible while the field changes.',
    'Sweep through the darkest angle and back. Check how long a newly revealed knot stays readable.',
  ],
  exposure_stacker: [
    'The shutter read as a flat diagram. A single streak could cost several mistakes while it crossed the aperture.',
    'Overlapping blades show the opening. Hazard markers follow the exposure, and each spoiled track counts once.',
    'Open with Space. Narrow the iris for an edge streak, close the shutter for a central hit, then inspect the final frames.',
  ],
  exoplanet_transit: [
    'The planet was easy to lose against its star. The plot showed a mismatch without indicating where it lay.',
    'A textured star anchors the orbit. Shaded differences separate the timing error from the depth error, with a small snap near alignment.',
    'Match the spacing of the dips first. On the final pass, compare the shaded area as you change planet size.',
  ],
  coronagraph_mask: [
    'The smooth disc blended into the surrounding darkness. It was hard to tell whether to move the mask or resize it.',
    'An engraved edge separates the mask from the debris belt. Directional marks distinguish centering and resizing.',
    'Center the disc, then make it slightly too large. Watch the inner orbit as you pull the rim back.',
  ],
  pulsar_echo: [
    'A thin sweep line made it easy to miss the crossing. An early input could obscure the next opportunity.',
    'Paired jets, a marked catch window and a visible pulse make the crossing easier to anticipate. The next cue survives an early tap.',
    'Press Space just before a crossing, then wait for the next one. Try the irregular rhythm on the final pass.',
  ],
  radio_triangulation: [
    'Wide cones hid the exact direction of aim, and the promised echo was missing from the second pass.',
    'Dish faces and finer beam guides show the actual lock direction. The second pass now includes the competing source.',
    'Select a dish with Tab. Nudge its beam onto the brighter source and compare it with the faint echo.',
  ],
  binary_mass_scale: [
    'Following a moving star while adjusting its mass made the dial feel unstable.',
    'Stationary scales separate radius and mass. During direct manipulation the orbit holds still so the pointer stays on the control.',
    'Drag the companion, then adjust the side scale. On the final pass, watch how mass changes the balance.',
  ],
  multiband_loupe: [
    'The lens boundary was hard to see over the pillars. Releasing a drag could also tag a source.',
    'The magnified field stays registered under the lens. Band counters and a brighter rim identify the active view. Dragging and tagging are distinct.',
    'Hold the lens over a dust lane and use 1–3 to change bands. Drag away and check that no star was marked.',
  ],
  gravity_slingshot: [
    'The faint launch cue and approximate path made a missed gate difficult to diagnose.',
    'The preview follows collisions and the moving gate. The launch ring shows the pull direction, and a click alone keeps the probe docked.',
    'Pull back and watch the predicted arrival. Shorten the pull to cancel, then try skimming the star.',
  ],
  cepheid_ladder: [
    'Tiny chart targets and offset comparison traces made a correct choice feel uncertain.',
    'Each reference plate accepts a click. The comparison curves share a baseline, and the final pass distinguishes distance from dust.',
    'Click near a card’s edge to check it still selects. In the last pass, alternate between the two rails and compare the two curves.',
  ],
  supernova_echoes: [
    'Thin arcs floated against a similarly colored background. The first ping gave little direction for the next move.',
    'Lit dust sheets give the arcs depth. A test pulse shows where to move, and the arrows allow smaller corrections.',
    'Ping from off center, move the crosshair and ping again. In the final pass, bring the shells back to the flash.',
  ],
  light_dispersion: [
    'The small prism and flat color fan made steering and spreading the light look like the same action.',
    'A faceted prism, separated rays and rim controls distinguish the two movements. The beams follow the drag more closely.',
    'Turn the prism, then change the spread on the second pass. Check both receivers as the rays move.',
  ],
  michelson_fringe: [
    'The always-visible circles looked like a printed target, even when the light paths disagreed.',
    'Interference rings emerge from the image as the paths converge. Each arm has its own feedback on the last pass.',
    'Sweep past the strongest contrast and return. On the last pass, use W/S and I/K to compare the two arms.',
  ],
  einstein_cross: [
    'Stars could overlap, and following the small moving traces back to their sources was difficult.',
    'The lens separates the images and connects each one to a selectable trace. Keyboard focus follows the stars clockwise.',
    'Match a pulse by clicking its trace. Then cycle around the lens and compare the spacing between peaks.',
  ],
  blink_spotter: [
    'Some predicted positions fell outside the field. The first three frames gave little indication of a change in speed.',
    'Trajectories stay inside the aperture. Direction marks and a comparison of successive steps help explain a miss.',
    'Show the three frames together with E. Predict a point just beyond the path and inspect the feedback.',
  ],
  horizon_seam_stitcher: [
    'Overlapping sky patches made it hard to distinguish position, rotation and a reversed image.',
    'Paired registration marks identify corresponding points. Separate controls and a visible flip keep the image readable during alignment.',
    'Start the last pass on variant 4. Check whether the image is mirrored, turn the rim, then adjust the outer scale.',
  ],
  parallax_depth: [
    'Overlapping paths obscured differences in depth. The last pass could demand stars outside the stated goal.',
    'Separated trajectories expose the return sweep. Keyboard selection is available and the last pass accepts the drifting stars alone.',
    'Pause with Space and scrub the baseline. Check which star keeps moving when the others reverse.',
  ],
};
