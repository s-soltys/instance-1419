/** Single-stroke instrument engravings, drawn on a common 32 unit plate. */
const paths: Record<string, string> = {
  constellation_recall: 'M6 22 13 8 20 18 27 6 M3 22h6m-3-3v6M10 8h6m-3-3v6m4 10h6m-3-3v6M24 6h6m-3-3v6',
  spectral_prism: 'M3 16h9M16 5 6 25h20ZM12 16l17-6M12 16h17M12 16l17 6',
  lens_focus: 'M16 2v6m0 16v6M2 16h6m16 0h6M10 5a12 12 0 1 1-5 5M22 13a7 7 0 1 0-3 9M15 16h2',
  wave_shaper: 'M2 16h28M2 16q7-23 14 0t14 0M2 16q7 13 14 0t14 0',
  pulsar_echo: 'M7 25 14 13l11-6-6 12zM9 10a9 9 0 0 0-2 7M23 22a9 9 0 0 0 2-7M4 13A12 12 0 0 1 15 4M28 19A12 12 0 0 1 17 28M15 16h2',
  light_dispersion: 'M2 15h9L16 5l5 10 8-7M16 5v21M11 15l5 11 5-11h8m-8 0 8 8',
  blink_spotter: 'M3 18q10-8 25-6M6 13v8m8-11v7m8-10v9M4 26h21l-3-3m3 3-3 3',
  gravity_slingshot: 'M3 26q14 1 17-8T11 6L5 9m2-4L5 9l5 1M9 16a3 3 0 1 0 6 0 3 3 0 1 0-6 0M25 14v4m-2-2h4',
  exoplanet_transit: 'M6 15a10 10 0 1 1 20 0M2 21h9c2 0 1 6 5 6s3-6 5-6h9M14 13a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  radio_triangulation: 'M4 13a11 11 0 0 0 15 15ZM11 21 24 8M23 3q6 0 6 6M18 5q9 0 9 9M4 29l4-5',
  coronagraph_mask: 'M9 16a7 7 0 1 0 14 0 7 7 0 1 0-14 0M3 16h3m20 0h3M16 3v3m0 20v3M6 6l3 3m14 14 3 3M6 26l3-3M23 9l3-3',
  polarization_filter: 'M4 16a12 12 0 1 0 24 0 12 12 0 1 0-24 0M6 20 20 6M9 23 23 9M12 26 26 12',
  exposure_stacker: 'M3 12 16 5l13 7-13 7zM3 17l13 7 13-7M3 22l13 7 13-7M13 12h6m-3-3v6',
  binary_mass_scale: 'M4 22C-1 13 24 2 28 10S9 31 4 22ZM10 19a4 4 0 1 0 .01 0M22 9a2 2 0 1 0 .01 0M14 16h4m-2-2v4',
  cepheid_ladder: 'M2 17 7 5l5 12 4-9 5 9 4-6 5 6M4 26h24M4 23v6m8-6v6m8-6v6m8-6v6',
  supernova_echoes: 'M6 10a12 12 0 0 1 21 3M26 22a12 12 0 0 1-21-3M10 20a7 7 0 0 1 10-10m2 2a7 7 0 0 1-10 10M16 12v8m-4-4h8',
  horizon_seam_stitcher: 'M15 8a10 10 0 1 0 0 16M17 8a10 10 0 1 1 0 16M16 3v26M12 12h8m-8 4h8m-8 4h8',
  michelson_fringe: 'M4 16a12 12 0 1 0 24 0 12 12 0 1 0-24 0M8 16a8 8 0 1 0 16 0 8 8 0 1 0-16 0M12 16a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  multiband_loupe: 'M4 14a10 10 0 1 0 20 0 10 10 0 1 0-20 0M21 21l8 8M9 14h10m-5-5v10',
  einstein_cross: 'M16 3l13 13-13 13L3 16zM12 16a4 4 0 1 0 8 0 4 4 0 1 0-8 0M16 3v5m0 16v5M3 16h5m16 0h5',
  parallax_depth: 'M4 24 16 5l12 19M4 24q12-7 24 0-12 7-24 0M13 5h6M16 2v6m0 13v6',
};

export function instrumentMark(id: string): string {
  return `<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor"
    stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id] ?? ''}"/></svg>`;
}
