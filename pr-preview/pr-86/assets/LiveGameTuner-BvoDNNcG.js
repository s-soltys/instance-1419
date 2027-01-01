import{c as sn,p as Wi,s as mi,a as Go,r as ui,m as an,b as on,d as rn,e as nn,F as ln}from"./index-CK6TuZ-u.js";import{b as cn,a as dn,c as hn,d as pn}from"./feedbackExporter-BVQbY2de.js";import{n as Bt,l as Be,F as Ne,g as L,q as $t,r as Yt,H as Xt,J as Zt,m as ds,M as U,u as Ae,P as W,a as Oe,s as Ls,o as Ee,z as No,K as mn,G as H,f as te,U as mt,X as ge,Y as je,Z as un,e as Q,D as Hi,R as Gi,c as Uo,L as kt,d as Ni,C as Ye,k as _e,_ as bt,$ as Ps,V as rt,a0 as Ke,W as Oa,a1 as fn,A as Wa,a2 as Vo,a3 as is,S as Ut,h as Ha,a4 as vn,a5 as gn,a6 as nt,a7 as Ue,a8 as V,a9 as J,aa as _s,ab as Ct,ac as Ve,x as Ui,I as So,ad as yn,B as bn,ae as aa,E as Mo,b as xn,v as Aa,N as wn,af as jo,ag as Yo,ah as ko,ai as Sn,O as Vi,aj as Mn,ak as kn,al as fi,am as Sa,an as Pn,ao as _n,ap as Cn,aq as vi,i as Ma,ar as ji,as as Xo,at as In,au as Tn,p as Po,av as An,aw as zn,y as Yi}from"./three-BGRw47GW.js";import{m as Zo,R as Ln,a as Dn}from"./RoundedBoxGeometry-pf1MGK8t.js";import"./inkjs-e9SinVU-.js";const Xi=[{id:"zeiss",label:"✦ Zeiss Optical Glass",shortDesc:"Anamorphic highlight flare, filmic clarity & subtle optical micro-grain."},{id:"cyanotype",label:"✦ Prussian Cyanotype",shortDesc:"Real-time GPU Sobel ink blueprint lines over textured Prussian drafting paper."},{id:"infrared",label:"✦ JWST Thermal IR",shortDesc:"Spitzer/Webb blackbody false-color colormap: indigo, crimson, solar gold & pearl."},{id:"prism_chromatic",label:"✦ 6-Band Cauchy Prism",shortDesc:"Physical 6-wavelength radial dispersion splitting starlight across every facet."},{id:"oneiric_dream",label:"✦ Oneiric Dream Haze",shortDesc:"Breathing organic silk drift & amethyst-gold dream aura bridging optics and sleep."},{id:"chagall_gouache",label:"✦ Chagall Cobalt Gouache",shortDesc:"Velvet ultramarine impasto brushstrokes & luminous cadmium-gold starlight echoing the dream paintings."},{id:"spice_mirage",label:"✦ Desert Spice Mirage",shortDesc:"Warm amber thermal convection heat-shimmer, velvety sandstone bronze grading & sparkling suspended spice motes."}],Zi=[{id:"fullbleed",badge:"L0",label:"Full-Bleed Zeiss",shortDesc:"Current borderless sky-first reticle with floating top/bottom whisper HUD."},{id:"brass_ocular",badge:"L2",label:"Brass Ocular Eyepiece",shortDesc:"Circular machined 180-tick refractor eyepiece framing the live optics with illuminated perimeter pass-lock arc."},{id:"blueprint_plate",badge:"L3",label:"Darkroom Plate Grid",shortDesc:"Palomar glass photographic plate border with astrometric RA/Dec rulers, vernier ticks & corner film notches."},{id:"telemetry_arc",badge:"L5",label:"Curved Telemetry Arc",shortDesc:"Twin curved brass-and-cyan cockpit arcs flanking the live viewport with Warmth/Clarity on left and Pass Lock on right."},{id:"polar_radar",badge:"L12",label:"Polar Astrometric Radar",shortDesc:"Slow-sweeping amber-and-teal radial azimuth phase scanner with 12 bearing callouts and pulsing harmonic echoes."},{id:"synesthesia_ring",badge:"L13",label:"Synesthetic Aurora Ring",shortDesc:"Living 72-bar harmonic spectrum & dream-aurora crown breathing around live optics and crystallizing at lock."},{id:"monolith_slit",badge:"L14",label:"Monolith Basalt Aperture",shortDesc:"Brutalist dark basalt proscenium pillars with glowing bronze solar calibration slits & drifting amber spice motes."}];function Se(s,e,t,a,o,i,r,n,l){return{id:s,code:e,title:t,group:a,...l?{hybrid:l}:{},choices:[{key:"0",badge:"0",dimension:"2D LIVE",name:"Original · Live Full-Bleed Reticle",summary:"Current playable Instance-1419 optical instrument layout.",recommendedShell:"fullbleed"},{key:"a",badge:"A",dimension:"2D LAYOUT",name:o.name,summary:o.summary,recommendedShell:o.shell},{key:"b",badge:"B",dimension:"3D WEBGL",name:i.name,summary:i.summary},{key:"c",badge:"C",dimension:"3D WEBGL",name:r.name,summary:r.summary},{key:"d",badge:"D",dimension:"2D LAB",name:n.name,summary:n.summary}]}}const Zs=[Se("wave_shaper","WAV-01","Carina Wave Tuner","wave_spectrum",{name:"Split Phosphor Bench (Live Playable)",summary:"Live Wave Tuner paired with a dark-glass Fourier harmonic bench, live phase-error bar & Vernier readout.",shell:"telemetry_arc"},{name:"3D Volumetric Standing-Wave Ribbon",summary:"Luminous 3D harmonic ribbons undulating through a Carina dust canyon, snapping into bright gold standing resonance."},{name:"3D Fourier Spectral Mountain Waterfall",summary:"Sculpted 3D frequency-ridge terrain hovering over a calibrated brass compass ring, locking peaks into crisp ridges."},{name:"2D Chladni Harmonic Nodal Plate",summary:"Acoustic Chladni sand-on-obsidian nodal plate crystallizing into symmetrical star geometry as frequency & phase lock."},{badge:"H",name:"Playable 3D Standing-Wave Ribbon",summary:"Real playable Carina Wave Tuner adapted directly onto the 3D Volumetric Standing-Wave Ribbon with Zeiss glass dial ports & live vernier rails (all 3 stages playable).",recommendedShell:"fullbleed"}),Se("light_dispersion","DSP-05","Chromatic Light Disperser","wave_spectrum",{name:"Optical Ray-Tracing Bench (Live Playable)",summary:"Live Disperser framed inside a dark-glass Cauchy refraction bench with live UV/Vis/IR channel separation telemetry.",shell:"telemetry_arc"},{name:"3D Cut-Crystal Prism & Volumetric Cones",summary:"Rotating faceted optical glass prism refracting volumetric UV, visible & near-IR light sheets past 3D dust pillars."},{name:"3D Diffraction Grating Holographic Fan",summary:"Suspended micro-ruled optical grating fanning incoming starlight into arched 3D rainbow spectral order sheets."},{name:"2D Newton Darkroom Slit Spectrograph",summary:"Victorian brass slit camera projecting velvety chromatic dispersion bands and dust-opacity curves onto glass plates."}),Se("spectral_prism","PRM-09","Spectral Prism Mixer","wave_spectrum",{name:"Fraunhofer Plate Comparator (Live Playable)",summary:"Live Spectral Mixer inside a backlit Palomar glass-plate grid with live element emission channels & z-shift Vernier.",shell:"blueprint_plate"},{name:"3D Ionized M57 Nebula Shell Slicer",summary:"Nested translucent 3D planetary nebula shells (O-III emerald, H-alpha ruby, S-II amber) glowing & shifting with redshift."},{name:"3D Helical Quantum Absorption Ribbon",summary:"Sculpted glowing 3D double-helix barcode ribbon with Fraunhofer rungs gliding into alignment over a wavelength scale."},{name:"2D Alchemy Polar Ring Spectroscope",summary:"Concentric circular jewel-ring spectroscope where each ionized element illuminates a calibrated brass orbital band."}),Se("michelson_fringe","INT-18","Michelson Fringe Tuner","wave_spectrum",{name:"Interferometer Optical Bench (Live Playable)",summary:"Live Michelson Fringe game paired with a split dark-glass delay-arm schematic & live white-light coherence envelope.",shell:"telemetry_arc"},{name:"3D Michelson Laser Optical Table",summary:"Precision 3D dark-anodized optical bench with central beamsplitter cube, sliding brass micrometer mirrors & Haidinger screen."},{name:"3D Liquid-Mercury Ripple Interferometer",summary:"Dark reflective mercury basin with twin opposing wave emitters locking into stationary luminous caustic rings."},{name:"2D Copperplate Moiré Interference Plate",summary:"Fine engraved concentric Moiré rings sharpening out of turbulent phase noise into luminous white-light fringes."}),Se("polarization_filter","POL-12","Cosmic Polarization Filter","wave_spectrum",{name:"Nicol Brass Polarimeter (Live Playable)",summary:"Live Polarization Filter framed inside a circular 180-tick brass ocular with live Malus cos²θ extinction gauge.",shell:"brass_ocular"},{name:"3D Crossed Calcite Crystal & E-Field Waves",summary:"Two coaxial birefringent analyzer rings sandwiching live 3D transverse light waves extinguishing glare orthogonally."},{name:"3D Magnetized Horsehead Dust Veil",summary:"Layered 3D magnetically aligned dust ribbons fading transparent under Malus law to reveal hidden stars behind."},{name:"2D Photoelastic Soap-Film Stress Map",summary:"Iridescent birefringent stress contours draining cleanly to velvet-black space when the crossed analyzer locks."}),Se("lens_focus","LNS-04","Gravitational Lens Focus","gravity_orbits",{name:"Zeiss Brass Caliper Ocular (Live Playable)",summary:"Live Lens Focus nested inside a machined 180-tick brass telescope ocular with perimeter lock-progress illumination.",shell:"brass_ocular"},{name:"3D Spacetime Funnel & Live Einstein Arcs",summary:"Warped 3D gravitational well mesh surrounded by rotating caustic rings that un-warp galaxies into clean Einstein rings."},{name:"3D Coaxial Zeiss Glass Lens Barrels",summary:"Three physical concave/convex optical corrector lenses rotating & racking focus coaxially in 3D space."},{name:"2D Astrometric Caustic Iso-Contour Map",summary:"Cyanotype gravitational-shear vector field and critical-curve iso-contours converging onto the lensing seam."}),Se("gravity_slingshot","ORB-07","Gravity Slingshot","gravity_orbits",{name:"Orbital Flight Console (Live Playable)",summary:"Live Slingshot paired with a split Apollo × Zeiss orbital mechanics console showing periapsis speed & ∆v curve.",shell:"telemetry_arc"},{name:"3D Warped Gravity-Well Funnel & Geodesic",summary:"Sculpted 3D Roche potential funnel plunging around twin stars as the golden ballistic ribbon whips through the gate."},{name:"3D Inclined M51 Spiral Galaxy Plane",summary:"Tilted luminous 3D spiral galaxy star-disk with dust clouds and a glowing 3D probe trajectory weaving above the plane."},{name:"2D Brass Astrolabe Orrery Plotter",summary:"Engraved sepia-and-gold celestial mechanics chart plotting Keplerian ellipses and Roche equipotentials."}),Se("exoplanet_transit","TRN-08","Exoplanet Transit Lab","gravity_orbits",{name:"Dual-Pane Photometer Bench (Live Playable)",summary:"Live Exoplanet Transit paired with a dedicated dark-glass photometric ingress/egress telemetry console.",shell:"telemetry_arc"},{name:"3D Convective Host Star & Transiting Worlds",summary:"Turbulent limb-darkened 3D host star eclipsed by silhouetted orbiting worlds with a glowing 3D dip ribbon below."},{name:"3D Tilted Keplerian Orrery Transit Ring",summary:"Machined 3D brass-and-glass orbital rings tilting from top-down view into edge-on transit alignment."},{name:"2D Observatory Strip-Chart Drum",summary:"Warm archival paper-and-ink drum recorder plotting rhythmic starlight transit dips in gold and Prussian indigo."},{badge:"H",name:"Playable 3D Star + Photometer Bench",summary:"Merged B + A live playable version: 3D Convective Host Star & ringed transiting worlds synced 1:1 with the playable Dual-Pane Photometer Bench & Curved Telemetry Arc.",recommendedShell:"telemetry_arc"}),Se("binary_mass_scale","BIN-14","Binary Star Mass Scale","gravity_orbits",{name:"3D Gimballed Ephemeris Bay (Live Playable)",summary:"Live Binary Mass Scale mounted inside a subtle perspective-tilted Zeiss gimbal ring reacting to orbital balance.",shell:"synesthesia_ring"},{name:"3D Roche-Lobe Binary Accretion Dance",summary:"Amber giant & blue-white compact companion orbiting a visible brass barycenter inside a figure-8 Roche plasma bridge."},{name:"3D Kinetic Brass Orrery Balance Mobile",summary:"Calder × Zeiss counterweighted 3D brass astronomical balance beam leveling over a starfield degree compass."},{name:"2D Lagrange Equipotential Contour Map",summary:"Crisp L1–L5 gravitational potential contours with live apothecary fulcrum beam balancing companion mass ratio."}),Se("einstein_cross","MIR-20","Einstein Cross Mirage","gravity_orbits",{name:"Quad-Channel Delay Console (Live Playable)",summary:"Live Einstein Cross paired with a split 4-channel Refsdal time-delay correlation drawer on the right.",shell:"telemetry_arc"},{name:"3D Quadruple Light-Path Geodesic Cage",summary:"Four unequal curved golden light paths wrapping around a dark-matter galaxy as flare pulses race & arrive staggered."},{name:"3D Rotating Gravitational Astroid Caustic",summary:"Floating crystalline 4-cusped diamond caustic envelope surrounding four time-shifted mirrored quasar beacons."},{name:"2D Quad Photometric Film-Strip Comparator",summary:"Four synchronized glass film strips blinking in staggered Refsdal cadence beside a cross-correlation peak bar."}),Se("pulsar_echo","PLS-03","Pulsar Beacon Timing","gravity_orbits",{name:"Brass Chronometer Ocular (Live Playable)",summary:"Live Pulsar Timing housed in a circular 180-tick brass chronograph ocular with glowing beat-lock arc.",shell:"brass_ocular"},{name:"3D Magnetized Neutron Star & Twin Jets",summary:"Tilted spinning 3D pulsar wrapped in glowing dipole magnetic field loops sweeping twin volumetric lighthouse cones."},{name:"3D Joy-Division Stacked Pulse Ridges",summary:"Stacked 3D synchrotron pulse-profile mountain ridges snapping into razor central phase alignment."},{name:"2D Radar Persistence Phosphor Scope",summary:"Velvet-dark rotating sweep scope leaving luminous afterglow persistence arcs & glitch-recovery spikes."}),Se("constellation_recall","CON-02","Stellar Constellation","deep_sky_optics",{name:"Hevelius Glass-Plate Atlas (Live Playable)",summary:"Live Constellation Recall framed inside an engraved celestial-coordinate glass plate with RA/Dec vernier borders.",shell:"blueprint_plate"},{name:"3D Parallax Constellation Depth Cube",summary:"True 3D star cluster spanning real Z-depths — orbiting reveals the true asterism while decoy stars drift apart."},{name:"3D Celestial Armillary Star-Globe",summary:"Translucent glass star-sphere encircled by engraved brass meridian rings where traced edges glow inside the globe."},{name:"2D Astrolabe Rete Blueprint",summary:"Zeiss cyanotype geometric triangle-mesh calibration chart with golden declination arcs and sidereal ticks."}),Se("blink_spotter","BLK-06","Star Trajectory Predictor","deep_sky_optics",{name:"Blink-Comparator Glass Plate (Live Playable)",summary:"Live Trajectory Predictor framed in an archival Palomar photographic plate grid with epoch ticks & drift rulers.",shell:"blueprint_plate"},{name:"3D Stacked Glass Epoch Plates (Time-Slice)",summary:"Three glowing photographic plates stacked along a 3D time axis pierced by a curved trajectory arc to future plane t+1."},{name:"3D Proper-Motion Curvature Ribbon Field",summary:"Deep 3D starfield tracing luminous curved proper-motion arcs and an interactive volumetric target prediction cone."},{name:"2D Stroboscopic Chronophotograph Plate",summary:"Marey-inspired multi-exposure archival plate plotting exact epoch intervals, curvature radius & acceleration vector."}),Se("radio_triangulation","TRI-10","Radio Dish Array","deep_sky_optics",{name:"VLBI Correlation Console (Live Playable)",summary:"Live Radio Array paired with a split interferometric baseline console showing cross-correlation fringe amplitude.",shell:"telemetry_arc"},{name:"3D Orbital Radio-Dish Ring & Signal Cones",summary:"Steerable 3D parabolic mesh dishes around an orbital ring projecting intersecting translucent beams to a glowing core."},{name:"3D Celestial Hemisphere Phase Heatmap",summary:"Translucent 3D sky dome lighting up with constructive interferometric phase lobes as dish baselines converge."},{name:"2D Polar Azimuth Compass Rose",summary:"Engraved brass-and-cyan bearing compass contrasting solid true-source vectors against dashed multipath ghost echoes."}),Se("coronagraph_mask","COR-11","Solar Coronagraph Mask","deep_sky_optics",{name:"Lyot Brass Apodizer Ocular (Live Playable)",summary:"Live Coronagraph framed inside a circular brass telescope eyepiece with outer apodizer scale & contrast readout.",shell:"brass_ocular"},{name:"3D Volumetric Star Corona & Floating Occulter",summary:"Blazing 3D solar corona physically eclipsed by a floating obsidian Lyot disk, revealing faint orbiting worlds behind."},{name:"3D Tilted Fomalhaut Debris-Disk Belt",summary:"Inclined dusty 3D circumstellar ice belt & companion pips emerging out of deep infrared dark once glare is nulled."},{name:"2D High-Contrast X-Ray Mask Negative",summary:"Stark inverted darkroom negative with concentric Airy-ring nulling curves isolating faint planetary companions."}),Se("exposure_stacker","EXP-13","Long-Exposure Stacker","deep_sky_optics",{name:"Darkroom Light-Table Console (Live Playable)",summary:"Live Exposure Stacker paired with a split darkroom shutter console & live photon SNR accumulation curve.",shell:"telemetry_arc"},{name:"3D Mechanical 12-Blade Shutter & Photon Rain",summary:"Beveled 3D metallic iris blades opening & snapping shut as golden photons build on a glass plate amid cosmic rays."},{name:"3D Layered Glass Sub-Frame Exposure Stack",summary:"Four translucent photographic plates hovering in 3D depth so you can spot & eject the cosmic-ray streaked plate."},{name:"2D Silver-Halide Amber Developing Tray",summary:"Warm safelight darkroom tray where faint deep-field galaxies emerge through liquid developer waves & sigma rejection."}),Se("cepheid_ladder","CEP-15","Cepheid Distance Ladder","horizon_survey",{name:"Photometry Workbench Console (Live Playable)",summary:"Live Cepheid Ladder paired with a split Leavitt Law Period-Luminosity reference console & dust extinction meter.",shell:"telemetry_arc"},{name:"3D Pulsating Supergiant & Distance Corridor",summary:"Living 3D variable star rhythmically expanding & glowing at the far end of a megaparsec scale-ring dust corridor."},{name:"3D Logarithmic Cosmic Distance Staircase",summary:"Floating 3D glass distance-rung planes stepping from Local Group to M106 illuminated by synced heartbeat rings."},{name:"2D Clinical Astronomical ECG Pulse Strip",summary:"Minimalist Zeiss cardiac-rhythm photometer strip overlaying live Cepheid beats against dust-reddened flux curves."}),Se("supernova_echoes","ECH-16","Supernova Light-Echoes","horizon_survey",{name:"Chronometric Brass Ocular (Live Playable)",summary:"Live Light-Echoes nested inside a circular time-reversal brass dial with perimeter rewind-ring calibration.",shell:"brass_ocular"},{name:"3D Paraboloidal Dust-Sheet Echo Chamber",summary:"Translucent 3D dust sheets at staggered depths lit by an expanding blast light shell — turn time backward to zero."},{name:"3D Volumetric Remnant Blast Filament Shell",summary:"Sculpted 3D Cas A glowing shock-filament sphere collapsing cleanly back to its detonation point along radial vectors."},{name:"2D Iso-Time Ripple Tank Plate",summary:"High-contrast dark-water interference plate charting exact parabolic echo tangents & rewind residuals."}),Se("horizon_seam_stitcher","SEM-17","Horizon Seam Stitcher","horizon_survey",{name:"Cartographic Survey Light-Table (Live Playable)",summary:"Live Seam Stitcher inside a Palomar glass-plate coordinate frame highlighting antipodal parity & rotation angle.",shell:"blueprint_plate"},{name:"3D Closed 93-BLY Celestial Enclosure Sphere",summary:"Translucent hollow 3D universe shell where two curved antipodal sky tiles slide & mirror-flip until the seam snaps shut."},{name:"3D Floating Dual-Glass Tile Comparator",summary:"Two hovering curved holographic survey plates gliding into alignment with glowing galaxy-correspondence threads."},{name:"2D Anaglyph Glass-Plate Stereoscope",summary:"Antique Palomar cyan/amber stereo-comparator turning duplicate spiral galaxies pure white the instant tiles lock."}),Se("multiband_loupe","BND-19","Spectral Band Loupe","horizon_survey",{name:"3D Gimballed Tri-Band Bay (Live Playable)",summary:"Live Multi-Band Loupe inside a subtle perspective-tilted Zeiss observatory gimbal highlighting Optical / IR / X-Ray shifts.",shell:"synesthesia_ring"},{name:"3D Multi-Layer Depth-Peeling Microscope",summary:"Floating 3D Zeiss loupe focusing physically through 3 separated strata: visible dust cloud → IR protostars → X-ray jets."},{name:"3D Volumetric Pillar Tomographic Slicer",summary:"Sweeping glowing spectral scan plane cutting cleanly through a sculpted 3D Pillar of Creation column."},{name:"2D Tri-Split 120° Multi-Band Loupe",summary:"Circular Zeiss lens divided into three simultaneous 120° live sectors revealing Optical, Infrared & X-Ray side-by-side."}),Se("parallax_depth","PRX-21","Orbital Parallax Depth","horizon_survey",{name:"Baseline Astrometry Console (Live Playable)",summary:"Live Parallax Depth paired with a split orbital-baseline arcsecond bar graph & rogue proper-motion tracker.",shell:"telemetry_arc"},{name:"3D True Depth-Field Orbital Camera Swing",summary:"Real 3D starfield across 4 Z-depth strata as the camera physically glides along a glowing brass orbital baseline arc."},{name:"3D Stereoscopic Parallax Tunnel",summary:"Concentric engraved distance rings receding toward the horizon wall while nearby stars swing in vivid 3D ellipses."},{name:"2D Chronograph Orbital Loop Plotter",summary:"Crisp darkroom astrometry plate plotting figure-8 trigonometric parallax loops against a straight rogue star track."})];function Ga(s){return Zs.find(e=>e.id===s)??Zs[0]}function En(s){const e=[...s].sort((l,c)=>l.createdAtIso.localeCompare(c.createdAtIso));if(e.length===0)return`# Instance-1419 · Director Review Queue

No recorded items yet.`;const t=e.filter(l=>l.directorReview?.kind==="decision"),a=e.filter(l=>l.directorReview?.kind==="vault_park"),o=e.filter(l=>l.directorReview?.kind==="vault_assign"),i=e.filter(l=>!l.directorReview||l.directorReview.kind==="note"),r=["# Instance-1419 · Director Studio Implementation Prompt","",`Apply the ${e.length} recorded review item${e.length===1?"":"s"} below (${t.length} decision${t.length===1?"":"s"}, ${a.length} vault park${a.length===1?"":"s"}, ${o.length} vault assign${o.length===1?"":"s"}, ${i.length} note${i.length===1?"":"s"}).`,"","Rules:","- Promote approved visual proposals cleanly into production code (no `src/studio/` imports in `src/engine/` or `src/ui/`).","- When a decision says to prune alternatives, remove rejected studio proposals & dead code in the same commit (`npm run check:hygiene`).","- When an item says **Park in Vault (Unassign)**, remove its assignment from the source minigame/scene while keeping the effect registered in the Freeform Visual Vault.",""],n=(l,c)=>{if(c.length){r.push(`## ${l}`),r.push("");for(const d of c){const h=d.directorReview,p=h?`${h.areaTitle} — ${h.sceneLabel} (\`${h.sceneId}\`)`:`${d.context.screenSummary}`;if(r.push(`### ${p}`),h)if(h.kind==="decision"){r.push(`- **Look:** ${h.lookLabel}${h.proposalId?` (\`${h.proposalId}\`)`:""}`),h.warmthPct!==void 0&&r.push(`- **Preview Warmth:** ${h.warmthPct}%`);for(const f of h.settingsDiff)r.push(`- **${f.label}:** ${f.value}${f.code?` (\`${f.code}\`)`:""}`);h.pruneAlternatives&&r.push("- **Action:** Apply this look and prune rejected alternatives.")}else h.kind==="vault_park"?(r.push(`- **Vault Item:** ${h.vaultItemLabel??h.vaultItemId} (\`${h.vaultItemId??""}\`)`),h.sourceSceneId?r.push(`- **Action:** Unassign from \`${h.sourceSceneId}\` and keep parked in the Freeform Visual Vault for future reuse.`):r.push("- **Action:** Keep parked in the Freeform Visual Vault.")):h.kind==="vault_assign"?(r.push(`- **Vault Item:** ${h.vaultItemLabel??h.vaultItemId} (\`${h.vaultItemId??""}\`)`),r.push(`- **Action:** Assign/adapt for scene \`${h.targetSceneId??h.sceneId}\` (${h.sceneLabel}).`)):r.push(`- **Preview Context:** ${h.lookLabel}`);else{const f=d.categories.length?d.categories.join(", ").toUpperCase():"NOTE";r.push(`- **Categories:** ${f}`),d.context.dialogue?.knot&&r.push(`- **Dialogue Knot:** \`${d.context.dialogue.knot}\``),d.context.minigame&&r.push(`- **Minigame:** \`${d.context.minigame.id}\` (${d.context.minigame.instrumentCode})`)}d.pin&&r.push(`- **Pinned Spot:** \`x=${d.pin.xPct}%, y=${d.pin.yPct}%\``),d.screenshotBlob&&d.screenshotBlob.size>0&&r.push(`- **Evidence:** Screenshot captured (${d.screenshotWidth}×${d.screenshotHeight}; included in .zip / workspace export)`),d.comment.trim()&&r.push(`- **Director Note:** ${d.comment.trim().replace(/\n/g," ")}`),r.push("")}}};return n("Visual Decisions",t),n("Freeform Visual Vault · Park / Unassign",a),n("Freeform Visual Vault · Assign / Reuse",o),n("Notes & Playtest Observations",i),r.join(`
`).trim()+`
`}const Ki=[{id:"none",label:"Atmos: Default"},{id:"prism_butterflies",label:"Atmos: 🦋 Morpho Star-Moths"},{id:"chrono_sand_vortex",label:"Atmos: ⏳ Rising Sand & Sundials"}],Qi=[{id:0,label:"Lens: Normal"},{id:1,label:"Lens: ◈ 3-Fold Prism"},{id:2,label:"Lens: ✳ 6-Fold Mandala"},{id:3,label:"Lens: ⇅ Escher Horizon"},{id:4,label:"Lens: ✦ Droste Portal"},{id:5,label:"Lens: ◎ IMAX Fisheye"},{id:6,label:"Lens: ◐ Poincaré Disk"},{id:8,label:"Lens: ✺ 8-Fold Rose Mandala"},{id:9,label:"Lens: ◌ Einstein-Ring Warp"},{id:10,label:"Lens: ⧖ Möbius Spiral"},{id:11,label:"Lens: ✧ 12-Facet Prism"},{id:13,label:"Lens: ◈ Diamond Split-Prism"},{id:14,label:"Lens: 🫧 Mercury Mirror-Ball"}],Ji=[{id:"impasto_reverie",category:"psychedelic",label:"2 · Impasto Reverie",swatch:["#e0944c","#5878a8"],shortDesc:"Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt."},{id:"lucid_palimpsest",category:"psychedelic",label:"4 · Lucid Palimpsest",swatch:["#d98850","#589ce0"],shortDesc:"Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons."},{id:"velvet_phosphene",category:"psychedelic",label:"5 · Velvet Phosphene",swatch:["#e04ca8","#68c8ff"],shortDesc:"Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%."},{id:"shimmer_refraction",category:"psychedelic",label:"6 · Shimmer Refraction",swatch:["#6eead4","#e8a2ff"],shortDesc:"Annihilation-inspired living prism: breathing depth-warped air, soap-film edge iridescence & curved peripheral crystal echoes."},{id:"abyssal_stargate",category:"psychedelic",label:"8 · Abyssal Stargate",swatch:["#5b34e0","#38d8f0"],shortDesc:"Relativistic gravitational dream-lens pulling horizons into concentric mandala mist & long iridescent koi light-ribbons."},{id:"melting_solarium",category:"psychedelic",label:"9 · Melting Solarium",swatch:["#f05a32","#28d4c8"],shortDesc:"1960s liquid mineral-oil projection in 3D: swirling advection currents, orchid-vermilion-turquoise glaze & sunlit meniscus rings."},{id:"bioluminescent_sumie",category:"psychedelic",label:"10 · Bioluminescent Sumi-e",swatch:["#20e2c8","#f26a92"],shortDesc:"Wet Japanese ink-wash bleeding across mulberry rice paper with glowing deep-sea cyan-coral silhouette fire & abyssal spores."},{id:"aerochrome_kirlian",category:"psychedelic",label:"12 · Aerochrome Kirlian",swatch:["#f02e56","#4ce2f0"],shortDesc:"Kodak Aerochrome crimson-rose infrared film stock radiating electric cyan-gold Kirlian corona halos off 3D silhouettes."},{id:"copperplate_etching",category:"psychedelic",label:"17 · Copperplate Etching",swatch:["#d8c49e","#382418"],shortDesc:"17th-century Hevelius star atlas & Piranesi burin cross-hatching on antique vellum illuminated with delicate gilt celestial highlights."},{id:"turner_stormlight",category:"psychedelic",label:"18 · Turner Storm-Light",swatch:["#f4a842","#3a4c78"],shortDesc:"J.M.W. Turner incandescent romantic seascape glaze: diagonal painterly brushwork, crepuscular sky shafts & molten gold sea light."},{id:"batik_silk",category:"psychedelic",label:"19 · Psychedelic Batik Silk",swatch:["#f6a828","#c83496"],shortDesc:"Hand-dyed Art-Nouveau hot-wax tjanting crackle veins isolating glowing saffron, indigo, orchid & peacock-turquoise silk dyes."},{id:"thermal_aurora",category:"psychedelic",label:"20 · Velvet Thermal Aurora",swatch:["#3448f0","#ff6438"],shortDesc:"James Turrell × Olafur Eliasson radiant spectral heat-bloom mapping 3D depth & luminance into velvety glowing isotherm contours."},{id:"chagall_gouache",category:"psychedelic",label:"21 · Chagall Velvet Gouache",swatch:["#2954d6","#e8a246"],shortDesc:"Marc Chagall nocturnal lapis, plum & buttercup-ochre opaque gouache brushstrokes on cold-press cotton-rag paper with moonlit chalk haloes."},{id:"prismatic_soapfilm",category:"psychedelic",label:"22 · Prismatic Soap-Film",swatch:["#d438b8","#22d99b"],shortDesc:"Physical thin-film optical interference: jewel-like black-opal & peacock-feather iridescence drifting organically across obsidian shadows."},{id:"crystalline_borealis",category:"psychedelic",label:"24 · Crystalline Borealis",swatch:["#22e0a8","#8c54f0"],shortDesc:"Refractive diamond-quartz edge facets & 22° ice haloes bathed in flowing emerald, cyan & amethyst Northern Lights curtains."},{id:"arrival_ink_wash",category:"psychedelic",label:"31 · Arrival Ink-Mist Wash",swatch:["#c9bca8","#485a72"],shortDesc:"Monochrome calligraphic sumi-e mist & alpine fog contours edged in delicate warm gold or cryo-silver light."},{id:"bismuth_iridescent_prism",category:"psychedelic",label:"37 · Bismuth Hopper Iridescence",swatch:["#34e2b8","#e668c8"],shortDesc:"Physical Snell thin-film oxide iridescence growing in square metallic rainbow terraces across distant columns & water crests."},{id:"astral_gold_leaf_wash",category:"psychedelic",label:"38 · Sumi-e Gold-Leaf Wash",swatch:["#f2a82e","#1a3878"],shortDesc:"Midnight indigo sumi-e ink-wash skylines inlaid with shimmering 24k gold-leaf silhouette rims and drifting loose gold-leaf flakes."},{id:"hyper_chromatic_aurora",category:"psychedelic",label:"39 · Chromatic Liquid Aurora",swatch:["#3ef2c0","#e642b8"],shortDesc:"Psychedelic flowing teal, magenta, violet & molten-gold liquid aurora curtains draped across the sky & mirrored in dark water."}];function pa(s,e=!1){const t=[];e&&t.push({key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Current 2D interactive dream cloud with floating room cards."});const a=[["a","A",`Last Meridian (${s})`,"elevated","Minimalist brass meridian compass & calm dark mirror water facing the eclipse."],["c","C",`Astral Glass Observatory (${s})`,"hybrid","Translucent glass colonnade, etched star arcs & deep twilight sky reflections."],["d","D",`Drowned Cathedral (${s})`,"elevated","Flooded gothic stone ribs rising out of obsidian mirror water toward the sanctuary."],["i","I",`Solaris Torii Atoll (${s})`,"hybrid","Lacquered obsidian-gold Torii gates encircling a serene Tarkovsky mirror sea."],["k","K",`Bioluminescent Mycelium Forest (${s})`,"hybrid","Glowing Miyazaki umbrella mushroom canopies & drifting luminescent spores over still water."],["l","L",`Escher Sky Aqueducts (${s})`,"hybrid","Gravity-defying Escher stone staircases & suspended sky arches over mirror pools."],["n","N",`Floating Cloud-Step Temple (${s})`,"hybrid","Sunlit rose-gold cumulus cloud banks, floating stone steps & rotating optical prisms."],["o","O",`Coral-Glass Biolum Reef (${s})`,"hybrid","Blown-glass bioluminescent coral fans & rising pearl bubbles beneath Snell’s ocean window."],["q","Q",`Amber Sakura Observatory (${s})`,"hybrid","Gnarled dusk sakura boughs, falling petals & suspended brass astrolabe rings."],["t","T",`Three-Sun Syzygy Plain (${s})`,"elevated","Three orbiting suns reflecting across endless salt-flat water & swinging obsidian pendulums."],["u","U",`Sky-Circuit Lattice (${s})`,"elevated","Translucent orbital geodesic lattice ribs arching overhead above mirror water."],["w","W",`Wind-Organ Basalt Cathedral (${s})`,"elevated","Monumental sloped basalt wind-organ colonnades & amber desert light shafts."],["x","X",`2D-Foil Horizon (${s})`,"elevated","Dimensional horizon collapse folding distant monoliths into luminous planar strata."],["y","Y",`Alpine Acoustic Monolith Fog (${s})`,"elevated","Matte-obsidian acoustic monoliths suspended in drifting alpine mountain mist."],["z","Z",`Relativistic Tidal Pier (${s})`,"elevated","Frozen crystalline tidal wave cresting beneath a colossal dual-arch black hole horizon."],["ab","AB",`Prismatic Shimmer Glade (${s})`,"elevated","Irridescent soap-film crystal reeds & breathing refracted light glade over dark water."],["ah","AH",`Iridescent Bismuth Sanctum (${s})`,"elevated","Stepped metallic hopper-crystal bismuth terraces glowing in thin-film rainbow iridescence."]];for(const[o,i,r,n,l]of a)t.push({key:o,badge:i,name:r,origin:n,summary:l});return t}pa("Open Hub",!0),pa("Kitchen Walk"),pa("Mirror Nave"),pa("Threshold Ascent");const ka=[{id:"sleep_dive",badge:"01 · IRIS",label:"Sleep Dive (Sky Optics → 3D Dream Hub)",shortDesc:"Zeiss golden-indigo optical aperture seals sky optics and dilates into active 3D dream.",durationMs:3400},{id:"memory_crossing",badge:"02 · CAUSTIC",label:"Memory Crossing (3D Dream → Wiped-Impasto)",shortDesc:"Golden water-ripple caustics dissolve 3D dream into wiped-impasto portrait.",durationMs:3600}],io="i1419-trans-lab-css",$s=Math.PI*2,Pa=s=>s<0?0:s>1?1:s,gi=s=>{const e=Pa(s);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},Rn=[".vs-trans-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:9050;pointer-events:none}.vs-trans-caption[hidden],.vs-trans-panel[hidden],.vs-trans-canvas[hidden]{display:none!important}",".vs-trans-panel{position:fixed;top:50px;left:50%;transform:translateX(-50%);z-index:9100;width:min(620px,calc(100vw - 24px));background:rgba(7,12,22,.92);backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.44);border-radius:10px;box-shadow:0 18px 50px rgba(0,0,0,.72),inset 0 1px 0 rgba(255,232,190,.12);color:#f3eadc;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;overflow:hidden}",".vs-trans-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(239,189,124,.18);font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:#efbd7c;text-transform:uppercase}.vs-trans-list{display:flex;flex-direction:column;gap:6px;padding:10px}",".vs-trans-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 11px;border-radius:7px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);transition:border-color .16s,background .16s}.vs-trans-row:hover,.vs-trans-row.is-active{border-color:rgba(239,189,124,.45);background:rgba(239,189,124,.07)}",".vs-trans-info{min-width:0;flex:1}.vs-trans-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#f7f0e4}.vs-trans-badge{padding:2px 6px;border-radius:4px;background:rgba(239,189,124,.14);border:1px solid rgba(239,189,124,.32);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;white-space:nowrap}",".vs-trans-desc{margin:3px 0 0;font-size:11.5px;line-height:1.35;color:rgba(232,223,210,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vs-trans-acts{display:flex;align-items:center;gap:6px;flex-shrink:0}",".vs-trans-btn{appearance:none;border:1px solid rgba(239,189,124,.34);background:rgba(239,189,124,.1);color:#f6e8d0;border-radius:5px;padding:5px 9px;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;white-space:nowrap;transition:background .14s,border-color .14s}.vs-trans-btn:hover{background:rgba(239,189,124,.22);border-color:rgba(239,189,124,.7)}.vs-trans-btn.is-ghost{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4}.vs-trans-btn.is-ghost:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.35)}",".vs-trans-caption{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:9150;display:flex;align-items:center;gap:10px;padding:7px 10px 9px 14px;border-radius:999px;background:rgba(7,12,22,.9);backdrop-filter:blur(14px);border:1px solid rgba(239,189,124,.44);box-shadow:0 12px 34px rgba(0,0,0,.68);color:#f4eadb;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em;overflow:hidden}.vs-trans-dot{width:7px;height:7px;border-radius:50%;background:#efbd7c;box-shadow:0 0 10px rgba(239,189,124,.85);flex-shrink:0}.vs-trans-bar{position:absolute;left:0;bottom:0;height:2px;background:linear-gradient(90deg,rgba(128,176,245,.8),#efbd7c);width:0}"].join("");class $n{constructor(e,t){if(this.host=e,this.cb=t,!document.getElementById(io)){const o=document.createElement("style");o.id=io,o.textContent=Rn,document.head.appendChild(o)}this.canvas=document.createElement("canvas"),this.canvas.className="vs-trans-canvas",this.canvas.hidden=!0,this.ctx=this.canvas.getContext("2d"),this.panel=document.createElement("section"),this.panel.className="vs-trans-panel",this.panel.hidden=!0,this.panel.setAttribute("aria-label","Cinematic Transition Seam Previewer"),this.panel.innerHTML='<div class="vs-trans-head"><span>✦ Cinematic Transition Seams</span><button type="button" class="vs-trans-btn is-ghost" data-close>✕</button></div><div class="vs-trans-list"></div>',this.panel.querySelector("[data-close]").onclick=()=>this.closeMenu();const a=this.panel.querySelector(".vs-trans-list");for(const o of ka){const i=document.createElement("div");i.className="vs-trans-row",i.innerHTML=`<div class="vs-trans-info"><div class="vs-trans-title"><span class="vs-trans-badge">${o.badge}</span><span>${o.label}</span></div><p class="vs-trans-desc">${o.shortDesc}</p></div><div class="vs-trans-acts"><button type="button" class="vs-trans-btn" data-play>▶ Play</button><button type="button" class="vs-trans-btn is-ghost" data-fb>📝 Feedback</button></div>`,i.querySelector("[data-play]").onclick=()=>this.play(o.id),i.querySelector("[data-fb]").onclick=()=>this.cb.onLogFeedback?.(o.label,`${o.badge} (${(o.durationMs/1e3).toFixed(1)}s) — ${o.shortDesc}`),this.rowEls.set(o.id,i),a.appendChild(i)}this.caption=document.createElement("div"),this.caption.className="vs-trans-caption",this.caption.hidden=!0,this.caption.innerHTML='<span class="vs-trans-dot"></span><span data-label></span><button type="button" class="vs-trans-btn" data-replay>↻ Replay</button><button type="button" class="vs-trans-btn is-ghost" data-stop>✕ Stop</button><i class="vs-trans-bar" data-bar></i>',this.captionText=this.caption.querySelector("[data-label]"),this.progressBar=this.caption.querySelector("[data-bar]"),this.caption.querySelector("[data-replay]").onclick=()=>{this.lastId&&this.play(this.lastId)},this.caption.querySelector("[data-stop]").onclick=()=>this.stop(),this.host.append(this.canvas,this.panel,this.caption),window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),this.resizeCanvas()}canvas;ctx;panel;caption;captionText;progressBar;rowEls=new Map;activeId=null;lastId=null;startMs=0;rafId=0;hideTimer=0;stepMask=0;reducedMotion=!1;disposed=!1;vw=1;vh=1;onResize=()=>this.resizeCanvas();onKeyDown=e=>{e.key==="Escape"&&(this.activeId?this.stop():this.panel.hidden||this.closeMenu())};openMenu(){this.disposed||(this.panel.hidden=!1)}closeMenu(){this.disposed||(this.panel.hidden=!0)}toggleMenu(){this.disposed||(this.panel.hidden=!this.panel.hidden)}isMenuOpen(){return!this.disposed&&!this.panel.hidden}isPlaying(){return!this.disposed&&this.activeId!==null}play(e){if(!(this.disposed||!ka.some(t=>t.id===e))){this.cancelTimers(),this.panel.hidden=!0,this.activeId=e,this.lastId=e,this.stepMask=0,this.reducedMotion=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;for(const[t,a]of this.rowEls)a.classList.toggle("is-active",t===e);this.resizeCanvas(),this.canvas.hidden=!1,this.caption.hidden=!1,this.startMs=performance.now(),e==="sleep_dive"?this.cb.switchStage("sky_optics",{autoGlide:!1}):this.cb.switchStage("dream_hub",{autoGlide:!0,triggerPulse:!0}),this.cb.onStateChange?.(e),this.tick(this.startMs)}}stop(){if(this.disposed)return;this.cancelTimers();const e=this.activeId!==null;this.activeId=null;for(const t of this.rowEls.values())t.classList.remove("is-active");this.ctx?.clearRect(0,0,this.vw,this.vh),this.canvas.hidden=!0,this.caption.hidden=!0,e&&this.cb.onStateChange?.(null)}dispose(){this.disposed||(this.stop(),this.disposed=!0,window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),this.canvas.remove(),this.panel.remove(),this.caption.remove(),document.querySelector(".vs-trans-panel")||document.getElementById(io)?.remove())}cancelTimers(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.hideTimer&&(window.clearTimeout(this.hideTimer),this.hideTimer=0)}resize(){this.disposed||this.resizeCanvas()}resizeCanvas(){const e=Math.min(window.devicePixelRatio||1,2);this.vw=Math.max(1,this.host.clientWidth||window.innerWidth),this.vh=Math.max(1,this.host.clientHeight||window.innerHeight),this.canvas.width=Math.round(this.vw*e),this.canvas.height=Math.round(this.vh*e),this.ctx?.setTransform(e,0,0,e,0,0)}once(e,t){this.stepMask&e||(this.stepMask|=e,t())}tick(e){const t=this.activeId;if(!t||this.disposed)return;const a=ka.find(i=>i.id===t),o=Pa((e-this.startMs)/a.durationMs);if(this.progressBar.style.width=`${(o*100).toFixed(1)}%`,this.updateMilestones(t,o),this.renderFrame(t,o),o>=1){this.rafId=0,this.activeId=null;for(const i of this.rowEls.values())i.classList.remove("is-active");this.ctx?.clearRect(0,0,this.vw,this.vh),this.canvas.hidden=!0,this.captionText.textContent=`COMPLETE · ${a.label.toUpperCase()}`,this.cb.onStateChange?.(null),this.hideTimer=window.setTimeout(()=>{this.caption.hidden=!0,this.hideTimer=0},2800);return}this.rafId=requestAnimationFrame(i=>this.tick(i))}updateMilestones(e,t){e==="sleep_dive"?(this.captionText.textContent=t<.48?"TRANSITION · SKY OPTICS → ZEISS IRIS SEAL":"TRANSITION · SKY OPTICS → 3D DREAM HUB",t>=.48&&this.once(1,()=>this.cb.switchStage("dream_hub",{autoGlide:!0,triggerPulse:!0}))):(this.captionText.textContent=t<.48?"TRANSITION · 3D DREAM → GOLDEN CAUSTIC RIPPLE":"TRANSITION · 3D DREAM → WIPED-IMPASTO PORTRAIT",t>=.48&&this.once(1,()=>this.cb.switchStage("dialogue_dream")))}renderFrame(e,t){const a=this.ctx;if(!a)return;const o=this.vw,i=this.vh,r=o*.5,n=i*.5,l=Math.hypot(r,n)*1.14;if(a.clearRect(0,0,o,i),this.reducedMotion){const c=Math.sin(t*Math.PI);a.fillStyle=e==="memory_crossing"?`rgba(186,136,72,${(c*.94).toFixed(3)})`:`rgba(8,12,24,${(c*.98).toFixed(3)})`,a.fillRect(0,0,o,i);return}if(e==="sleep_dive"){const c=t<.45?1-gi(t/.45):t<.54?0:gi((t-.54)/.46),d=Math.max(.5,c*l),h=a.createRadialGradient(r,n,d*.85,r,n,Math.max(d+160,l));h.addColorStop(0,"rgba(18,26,52,0.96)"),h.addColorStop(.5,"rgba(8,11,24,0.985)"),h.addColorStop(1,"#04060d"),a.fillStyle=h,a.beginPath(),a.rect(0,0,o,i),a.arc(r,n,d,0,$s),a.fill("evenodd");const p=.25+.65*Math.sin(t*Math.PI);a.strokeStyle=`rgba(96,138,236,${(p*.55).toFixed(3)})`,a.lineWidth=6,a.beginPath(),a.arc(r,n,d+3,0,$s),a.stroke(),a.strokeStyle=`rgba(240,192,122,${p.toFixed(3)})`,a.lineWidth=2,a.beginPath(),a.arc(r,n,d,0,$s),a.stroke(),a.save(),a.translate(r,n),a.rotate(t*.9),a.strokeStyle=`rgba(239,189,124,${(p*.5*Pa(d/28)).toFixed(3)})`,a.lineWidth=1;for(let f=0;f<24;f++){const m=f/24*$s,u=f%3===0?18:11;a.beginPath(),a.moveTo(Math.cos(m)*(d+5),Math.sin(m)*(d+5)),a.lineTo(Math.cos(m)*(d+u),Math.sin(m)*(d+u)),a.stroke()}a.restore()}else{const c=Math.pow(Math.sin(t*Math.PI),.72),d=a.createRadialGradient(r,n,10,r,n,l);d.addColorStop(0,`rgba(248,205,134,${(c*.94).toFixed(3)})`),d.addColorStop(.55,`rgba(148,94,40,${(c*.95).toFixed(3)})`),d.addColorStop(1,`rgba(16,11,8,${(c*.97).toFixed(3)})`),a.fillStyle=d,a.fillRect(0,0,o,i),a.save(),a.globalCompositeOperation="lighter";for(let h=0;h<7;h++){const p=t*1.48-h*.11;if(p<=0||p>=1.15)continue;const f=p*l*.96,m=Math.sin(Pa(p/1.15)*Math.PI)*.52;a.beginPath();for(let u=0;u<=48;u++){const v=u/48*$s,g=Math.sin(v*6+t*5+h)*7+Math.cos(v*11-t*3.5)*3.5,b=r+Math.cos(v)*(f+g),y=n+Math.sin(v)*(f+g);u===0?a.moveTo(b,y):a.lineTo(b,y)}a.strokeStyle=`rgba(255,224,158,${m.toFixed(3)})`,a.lineWidth=1.6+(1-p)*2.5,a.stroke()}a.restore()}}}const er=[{id:"original",label:"Original Game (No 3D Overlay)"},{id:"glass_nebula_eye",label:"Zeiss Optical Nebula Eye"},{id:"gargantua_tidal",label:"Relativistic Dual-Arch Horizon"}],tr=[{id:"original_2d",label:"0 · Applied · Floating Cloud-Step Temple (Live 3D)"},{id:"brutalist_desert_cathedral",label:"3D · Wind-Organ Basalt Cathedral"},{id:"trisol_syzygy_plain",label:"3D · Three-Sun Syzygy Plain"},{id:"two_d_foil_horizon",label:"3D · 2D-Foil Horizon"},{id:"sophon_sky_lattice",label:"3D · Sky-Circuit Lattice"},{id:"acoustic_monolith_fog",label:"3D · Alpine Acoustic Monolith Fog"},{id:"gargantua_tidal_pier",label:"3D · Relativistic Tidal Pier"},{id:"bismuth_eclipse_sanctum",label:"3D · Iridescent Bismuth Sanctum"},{id:"prismatic_shimmer_glade",label:"3D · Prismatic Shimmer Glade"},{id:"astral_glass",label:"3D · Astral Glass Observatory"},{id:"drowned_cathedral",label:"3D · Drowned Cathedral"},{id:"solaris_mirror_atoll",label:"3D · Solaris Torii Atoll"},{id:"mycelium_star_forest",label:"3D · Bioluminescent Mycelium Forest"},{id:"sunken_aqueduct_escher",label:"3D · Escher Sky Aqueducts"},{id:"floating_cloud_temple",label:"3D · Floating Cloud-Step Temple"},{id:"coral_glass_reef",label:"3D · Coral-Glass Biolum Reef"},{id:"amber_sakura_observatory",label:"3D · Amber Sakura Observatory"},{id:"last_meridian",label:"3D · Last Meridian"}],Ws={overseer_briefing:[{id:"none",label:"Original (No Extra Overlay)"},{id:"overseer_zeiss_glass",label:"Zeiss Glass Calipers"},{id:"overseer_orrery_rings",label:"Ephemeris Orrery Rings"}],sky_optics:[{id:"none",label:"Original Sky Reticle"},{id:"sky_zeiss",label:"Zeiss Minimal Ring"}],dream_dialogue:[{id:"none",label:"Original Wiped Portrait"},{id:"dream_motes_whisper",label:"Whisper Steam & Dust Motes"},{id:"dream_motes_warm",label:"Warm Candle Motes"},{id:"dream_motes_halo",label:"Living Watercolor Aura"}],hibernation:[{id:"none",label:"Original Cryo Screen"},{id:"instrument_quantum_interferometer",label:"Michelson Cryo-Interferometer"}]},sr=[{id:"original",label:"Original (No Extra Transition)"},...ka.map(s=>({id:s.id,label:s.label}))],Fn={phantom_spouse:"Former Partner",phantom_younger_self:"Younger Self",phantom_parent:"Elder Parent",phantom_upload_witness:"Intake Assistant",phantom_afternoon_stranger:"Afternoon Stranger",phantom_rival:"Academic Rival",phantom_skeptic:"Old Skeptic",phantom_technician:"Lab Technician",phantom_waiting_room:"Clinic Acquaintance"},qn={anim_transfer:"Archive Transfer",anim_epochs:"Deep Time",anim_shell:"Survey Baseline",anim_blind_clock:"Caretaker Boundary",anim_aperture:"Opening the Aperture"},Bn={intro_sibling_first_call:"Sibling · First Call",intro_sibling_second_call:"Sibling · Second Call",sibling_comms_hub:"Sibling Comms Hub",shift2_wake:"Sibling · S2 Waking Call"},On={ending_sweet_spot:"Ending · Warm Sweet Spot",ending_cold_complete:"Ending · Cold Complete",ending_whole_incomplete:"Ending · Whole Incomplete"};function ma(s,e){const t=Math.round(e.humanity),a=(n,l,c)=>({id:n,key:c?`${n}_${c}`:n,label:l,activeMinigameId:n==="minigame"?c??null:null,warmthPct:t}),o=n=>{const l=s.querySelector(n);return l&&!l.hidden&&!l.closest(".hidden")?l:null};if(o(".hibernation-interlude"))return a("hibernation","Cryo Sleep");if(o("#signal-composer-overlay"))return a("ending","Signal Composer","signal_composer");if(o("#endgame-cinema-overlay")){const n=e.endingId??"ending_sweet_spot";return a("ending",n==="ending_cold_complete"?"Cinema · Cold Complete":"Cinema · Warm Sweet Spot",`cinema_${n}`)}if(e.mode==="ending"||o("#ending-overlay")){const n=e.endingId??null,l=n&&On[n]||"Ending";return a("ending",l,n)}if(e.mode==="boot")switch(s.querySelector("#boot-screen")?.dataset.bootVisual){case"title":return a("title","Title Screen");case"prologue_assistant":return a("intake","Intake Assistant");case"prologue_handoff":return a("overseer_handoff","Transfer Standby");case"prologue_wakeup":{const n=s.querySelector("[data-wakeup-phase]")?.dataset.wakeupPhase??"anim_transfer",l=qn[n];return{...a("overseer_briefing",l?"Overseer · "+l:"Overseer Briefing",l?n:null),briefingPhase:n}}default:return a("opening","Opening")}if(o("#overseer-panel"))return a("overseer_audit","Overseer Audit");if(e.mode==="waking_3d"){const n=o("#minigame-overlay");if(n){const c=n.dataset.minigameId,d=n.querySelector("#mg-instrument-title")?.textContent?.trim()||Zs.find(h=>h.id===c)?.title;return a("minigame",d||"Instrument",c)}if(o("#future-panel"))return a("sibling_comms","Future Humanity Echo","future_echo");const l=o("#comms-panel");if(l){const c=l.dataset.ltCommsKnot;return c?a("sibling_comms",Bn[c]??"Sibling Comms",c):a("sibling_comms","Sibling Comms")}return a("sky_optics","Sky Optics")}if(s.querySelector("#dream-layer")?.getAttribute("data-dream-submode")==="cloud")return a("dream_hub","Dream Rooms");const i=e.activeDreamPersonaId,r=i?Fn[i]??sn[i]?.displayName:null;return a("dream_dialogue",r?`Dream Portrait · ${r}`:"Dream Portrait",i)}const xs={anim_handoff_static:[{id:"original",label:"0 · Original",hides2dCanvas:!1,screenBlend:!1,desc:"Original transfer standby."}],anim_transfer:[{id:"original",label:"0 · Applied · Tight Braided Harmonics",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game at 25% opacity and 2.0× speed. Add a note below if you want tweaks."}],anim_epochs:[{id:"original",label:"0 · Applied · 1,417-Dot Matrix (Smooth)",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game with smooth deceleration, continuous dot cool-down, and zero-click settle."},{id:"epochs_matrix_breath",label:"Proposal A · Smooth Matrix + Slow Radial Breath",hides2dCanvas:!0,screenBlend:!1,desc:"Same smooth zero-click 1,417-dot cascade plus a gentle outward shimmer wave after settling."}],anim_shell:[{id:"original",label:"0 · Applied · Slow-Spinning Constellation Reveal",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game with sphere-aligned probes, no vertical circle, and slower rotation."}],anim_blind_clock:[{id:"original",label:"0 · Original",hides2dCanvas:!1,screenBlend:!1,desc:"Original split Caretaker Boundary schematic."},{id:"boundary_baffle_wall",label:"Proposal A · Machined Louvered Bulkhead",hides2dCanvas:!0,screenBlend:!1,desc:"Animated louver slats & brass-rimmed bulkhead extinguishing incoming starlight glints on the outside face."},{id:"boundary_baffle_vault",label:"Proposal B · 3-Stage Optical Baffle Vault",hides2dCanvas:!0,screenBlend:!1,desc:"Three staggered stray-light baffle plates trapping outside rays before a calm inward brass core."},{id:"boundary_baffle_hemisphere",label:"Proposal C · Concave Eclipse Bulkhead Shell",hides2dCanvas:!0,screenBlend:!1,desc:"Curved ribbed blackout hemisphere cupping the inward core while deflecting outside starlight."}],anim_aperture:[{id:"original",label:"0 · Applied · Feathered Iris + Luminous Lock",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game with softer outer fade and 1.2× lock-arc motion."}]};function Na(s){return!s||!(s in xs)?xs.anim_transfer:xs[s]}function ar(s,e){const a=Na(e).find(o=>o.id===s);if(a)return a;for(const o of Object.values(xs)){const i=o.find(r=>r.id===s);if(i)return i}return xs.anim_transfer[0]}function Wn(s){return ar(s).hides2dCanvas}function Hn(s){return ar(s).screenBlend}const or=[{id:"none",label:"0 · Original (No Extra Overlay)",desc:"Unmodified Sibling Comms view."},{id:"sibling_ribbon_anchored",label:"Proposal A · Anchored Orbital Relay Ribbon",desc:"Gently zooms the open sky into a rotating 3D Probe 1420 gimbal, flexing a 3-strand 14-min quantum ribbon dynamically into the live comms header rim."},{id:"sibling_ribbon_twin_orbit",label:"Proposal B · Deep-Zoom Twin Probe Tether",desc:"Deeper sky zoom framing both rotating Probe 1420 and Probe 1419 linked by an adaptive braided tether plus a fine bus into the live relay panel."},{id:"sibling_ribbon_carrier",label:"Proposal C · Precision Optical Carrier Lock",desc:"Minimalist Zeiss-etched rotating 1420 reticle with a razor-fine single-core phase-locked carrier wave and 14-minute tick beads docked to comms."}],Tt=Math.PI*2,yi="ui-monospace, SFMono-Regular, Menlo, monospace";function ro(s,e){const t=Math.cos(e),a=Math.sin(e);return{x:s.x*t+s.z*a,y:s.y,z:-s.x*a+s.z*t}}function no(s,e){const t=Math.cos(e),a=Math.sin(e);return{x:s.x,y:s.y*t-s.z*a,z:s.y*a+s.z*t}}function lo(s,e){const t=Math.cos(e),a=Math.sin(e);return{x:s.x*t-s.y*a,y:s.x*a+s.y*t,z:s.z}}function co(s,e,t,a=240){const o=a/Math.max(40,a-s.z);return{x:e+s.x*o,y:t+s.y*o,scale:o}}function ua(s,e,t){return[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,s[2]+(e[2]-s[2])*t]}function $e(s,e){return`rgba(${Math.round(s[0])}, ${Math.round(s[1])}, ${Math.round(s[2])}, ${e.toFixed(3)})`}class Gn{constructor(e,t){this.host=e,this.appRoot=t,this.canvas=document.createElement("canvas"),Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize(),window.addEventListener("resize",this.onResizeBound)}canvas;ctx;proposal="none";warmth01=.84;speed=1;opacity=1;elapsed=0;lastMs=0;rafId=0;disposed=!1;lastEntryCount=-1;pulseStart=-10;currentZoom=1;width=0;height=0;onResizeBound=()=>this.resize();resize(){const e=this.host.getBoundingClientRect(),t=Math.max(1,Math.round(e.width||window.innerWidth)),a=Math.max(1,Math.round(e.height||window.innerHeight)),o=Math.min(window.devicePixelRatio||1,2);this.width=t,this.height=a,this.canvas.width=Math.round(t*o),this.canvas.height=Math.round(a*o),this.ctx.setTransform(o,0,0,o,0,0)}setProposal(e){if(this.proposal!==e){if(this.proposal=e,e==="none"){this.stopLoop(),this.resetOpticsZoom(),this.ctx.clearRect(0,0,this.width,this.height);return}this.resize(),this.lastEntryCount=this.countCommsEntries(),this.startLoop()}}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setSpeed(e){this.speed=Math.max(.2,Math.min(2,e))}setOpacity(e){this.opacity=Math.max(0,Math.min(1,e))}countCommsEntries(){return this.appRoot.querySelectorAll("#comms-scroll .dialogue-entry").length}targetZoom(){return this.proposal==="sibling_ribbon_twin_orbit"?1.24:this.proposal==="sibling_ribbon_anchored"?1.18:this.proposal==="sibling_ribbon_carrier"?1.15:1}applyOpticsZoom(e,t){const a=this.appRoot.querySelector("#optics-mount");if(!a)return;const o=this.targetZoom();this.currentZoom+=(o-this.currentZoom)*.08,this.currentZoom>1.002&&(a.dataset.ltSiblingZoom="1",a.style.transformOrigin=`${e.toFixed(1)}px ${t.toFixed(1)}px`,a.style.transform=`scale(${this.currentZoom.toFixed(4)})`)}resetOpticsZoom(){this.currentZoom=1;const e=this.appRoot.querySelector("#optics-mount");e&&(delete e.dataset.ltSiblingZoom,e.style.transform="",e.style.transformOrigin="")}startLoop(){if(this.rafId)return;this.lastMs=performance.now();const e=t=>{if(this.disposed||this.proposal==="none"){this.rafId=0;return}const a=Math.min(.25,Math.max(.001,(t-this.lastMs)/1e3));this.lastMs=t,this.elapsed+=a*this.speed,this.renderFrame(),this.rafId=window.requestAnimationFrame(e)};this.rafId=window.requestAnimationFrame(e)}stopLoop(){this.rafId&&(window.cancelAnimationFrame(this.rafId),this.rafId=0)}drawRing3D(e,t,a,o,i,r,n,l,c,d){e.save(),e.strokeStyle=l,e.lineWidth=c,d&&e.setLineDash(d),e.beginPath();const h=64;for(let p=0;p<=h;p++){const f=p/h*Tt;let m={x:Math.cos(f)*o,y:Math.sin(f)*o,z:0};m=no(m,i),m=ro(m,r),m=lo(m,n);const u=co(m,t,a,280);p===0?e.moveTo(u.x,u.y):e.lineTo(u.x,u.y)}e.stroke(),e.restore()}drawRotatingProbe(e,t,a,o,i,r,n,l){const c=e.createRadialGradient(t,a,0,t,a,o*2.15);c.addColorStop(0,$e(r,.34)),c.addColorStop(.45,$e(n,.14)),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.beginPath(),e.arc(t,a,o*2.15,0,Tt),e.fill(),this.drawRing3D(e,t,a,o*1.16,.92+Math.sin(i*.35)*.2,i*.52,.24,$e(r,l?.45:.66),l?1:1.35),this.drawRing3D(e,t,a,o*.86,.48+Math.cos(i*.41)*.24,-i*.72,i*.16,$e(n,l?.38:.54),1,[6,7]),l||this.drawRing3D(e,t,a,o*.58,1.18,i*.92,-.5,$e(r,.5),1),e.fillStyle=$e(r,.8);for(let f=0;f<8;f++){const m=f/8*Tt;let u={x:Math.cos(m)*o*1.16,y:Math.sin(m)*o*1.16,z:0};u=lo(ro(no(u,.92+Math.sin(i*.35)*.2),i*.52),.24);const v=co(u,t,a,280);e.beginPath(),e.arc(v.x,v.y,f%2===0?2.1:1.3,0,Tt),e.fill()}const d=lo(ro(no({x:o*1.05,y:0,z:0},.35+Math.sin(i*.48)*.22),i*.68),.15),h=co(d,t,a,280);e.strokeStyle=$e(r,.56),e.lineWidth=1.1,e.beginPath(),e.moveTo(t,a),e.lineTo(h.x,h.y),e.stroke();const p=e.createRadialGradient(t,a,0,t,a,12);return p.addColorStop(0,"rgba(244, 255, 250, 0.96)"),p.addColorStop(.5,$e(r,.6)),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.beginPath(),e.arc(t,a,12,0,Tt),e.fill(),e.fillStyle="rgba(240, 255, 248, 0.92)",e.beginPath(),e.arc(h.x,h.y,l?2.4:3.2,0,Tt),e.fill(),{portX:h.x,portY:h.y}}drawAdaptiveRibbon(e,t,a,o,i,r,n,l,c,d){const h=o-t,p=i-a,f=Math.max(20,Math.hypot(h,p)),m=-p/f,u=h/f,v=72,g=(w,S)=>{const x=Math.sin(w*Math.PI)*d;return{x:t+h*w+m*(x+S),y:a+p*w+u*(x+S)}},b=e.createLinearGradient(t,a,o,i);b.addColorStop(0,$e(n,.8)),b.addColorStop(.5,$e(ua(n,l,.5),.58)),b.addColorStop(1,$e(l,.86)),e.save(),e.globalCompositeOperation="screen";for(let w=0;w<c;w++){const S=w*1.65,x=c===1||w===1;e.beginPath();for(let k=0;k<=v;k++){const M=k/v,I=Math.sin(M*Math.PI),_=Math.sin(M*15-r*2.8+S)*(x?5.5:12.5)*I,A=g(M,_);k===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y)}e.strokeStyle=b,e.lineWidth=x?1.85:.95,e.stroke()}for(let w=2;w<=12;w+=2){const S=w/14,x=g(S,0),k=w===7?7:3.5;e.strokeStyle=$e(ua(n,l,S),w===7?.65:.32),e.lineWidth=1,e.beginPath(),e.moveTo(x.x-m*k,x.y-u*k),e.lineTo(x.x+m*k,x.y+u*k),e.stroke()}const y=r-this.pulseStart;for(const w of[1,-1]){const S=(r*.22+(w<0?.5:0))%1,x=w>0?S:1-S,k=g(x,Math.sin(x*15-r*2.8)*3.5*Math.sin(x*Math.PI)),M=e.createRadialGradient(k.x,k.y,0,k.x,k.y,18);M.addColorStop(0,"rgba(235, 255, 248, 0.92)"),M.addColorStop(.45,$e(w>0?n:l,.36)),M.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=M,e.beginPath(),e.arc(k.x,k.y,18,0,Tt),e.fill()}if(y>=0&&y<1.6){const w=1-y/1.6,S=g(w,0),x=Math.sin((1-w)*Math.PI),k=e.createRadialGradient(S.x,S.y,0,S.x,S.y,28);k.addColorStop(0,`rgba(255, 250, 232, ${(x*.95).toFixed(3)})`),k.addColorStop(.5,$e(l,x*.42)),k.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=k,e.beginPath(),e.arc(S.x,S.y,28,0,Tt),e.fill()}e.restore()}drawPanelCoupler(e,t,a,o,i){const r=.72+.28*Math.sin(i*2.1);e.save(),e.strokeStyle=$e(o,.78*r),e.lineWidth=1.4,e.beginPath(),e.moveTo(t-10,a),e.lineTo(t+2,a),e.moveTo(t+2,a-16),e.lineTo(t+2,a+16),e.stroke(),e.fillStyle="rgba(232, 255, 246, 0.95)",e.beginPath(),e.arc(t-2,a,3.4,0,Tt),e.fill(),e.restore()}renderFrame(){const e=this.width,t=this.height;if(e<10||t<10)return;const a=this.ctx;a.clearRect(0,0,e,t);const o=this.countCommsEntries();this.lastEntryCount>=0&&o>this.lastEntryCount&&(this.pulseStart=this.elapsed),this.lastEntryCount=o;const i=this.host.getBoundingClientRect(),r=this.appRoot.querySelector("#comms-panel:not(.hidden)"),n=r?.getBoundingClientRect(),c=r?.querySelector(".comms-header")?.getBoundingClientRect(),h=document.querySelector("#live-tune-panel:not([hidden])")?.getBoundingClientRect(),p=h&&h.left<e*.35?h.right+28:e*.08,f=n?n.left-24:e*.62,m=Math.max(220,f-p),u=p+m*.44,v=t*.44;this.applyOpticsZoom(u,v);const g=n?n.left-i.left:e*.66,b=c?c.top-i.top+c.height*.5:n?n.top-i.top+32:t*.28,y=this.elapsed,w=[118,228,198],k=ua([132,206,250],[248,192,118],this.warmth01),M=ua([112,214,240],w,Math.min(1,.45+this.warmth01*.55));if(a.save(),a.globalAlpha=this.opacity,this.proposal==="sibling_ribbon_twin_orbit"){const I=u+Math.sin(y*.26)*Math.min(34,m*.09),_=v-Math.min(72,t*.095)+Math.cos(y*.22)*14,A=Math.max(p+64,u-Math.min(82,m*.22))+Math.sin(y*.19+1.4)*10,B=v+Math.min(92,t*.125)+Math.cos(y*.24)*8,ie=this.drawRotatingProbe(a,I,_,38,y,M,k,!1),N=this.drawRotatingProbe(a,A,B,26,-y*.72,k,M,!0);this.drawAdaptiveRibbon(a,N.portX,N.portY,ie.portX,ie.portY,y,k,M,3,-36),this.drawAdaptiveRibbon(a,I+30,_-8,g,b,y*.9,M,w,1,-24),this.drawPanelCoupler(a,g,b,w,y),a.font=`600 9.5px ${yi}`,a.textAlign="center",a.shadowColor="rgba(4, 8, 16, 0.92)",a.shadowBlur=8,a.fillStyle=$e(M,.92),a.fillText("OTHER ME · 14.0m",I,_-54),a.fillStyle=$e(k,.88),a.fillText("LOCAL RELAY",A,B+46)}else{const I=this.proposal==="sibling_ribbon_carrier",_=u+Math.sin(y*.28)*Math.min(28,m*.08),A=v-Math.min(48,t*.06)+Math.cos(y*.22)*16,B=this.drawRotatingProbe(a,_,A,I?42:48,y,M,k,I);this.drawAdaptiveRibbon(a,B.portX,B.portY,g-2,b,y,M,k,I?1:3,I?-14:-22),this.drawPanelCoupler(a,g,b,k,y),a.font=`600 9.5px ${yi}`,a.textAlign="center",a.shadowColor="rgba(4, 8, 16, 0.92)",a.shadowBlur=8,a.fillStyle=$e(M,.94),a.fillText(I?"CARRIER · 14.0 LIGHT-MIN":"OTHER ME · 14.0 LIGHT-MIN",_,A-(I?58:66))}a.restore()}dispose(){this.disposed=!0,this.stopLoop(),this.resetOpticsZoom(),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}function ir(){return{imageGrade:"original",titleStyle:"engraved_seal",titleHorizonScale:.75,titleHorizonOffset:28,overseerProposal:"original",overseerOverlay:"none",skyOverlay:"none",siblingOverlay:"none",minigameView:"0",minigameShell:"fullbleed",minigameGrade:"zeiss",dreamBiome:"original_2d",dreamFilter:"velvet_phosphene",dreamAtmosphere:"none",dreamLens:0,dreamPortraitOverlay:"none",cryoSubject:"original",cryoOverlay:"none",cryoTransition:"original",gradeStrength:100,cosmicOpacity:100,cosmicZeissTint:42,cosmicSpeed:1.2,overlayOpacity:100,dreamFilterIntensity:85,dreamSplitCompare:!1,dreamAutoGlide:!0,dreamSpeed:1,minigameShellOpacity:100}}const Nn=Object.values(xs).flat().filter((s,e,t)=>t.findIndex(a=>a.id===s.id)===e).map(({id:s,label:e})=>({id:s,label:e})),Ks={imageGrade:{label:"Image tone",options:[{id:"original",label:"Original"},{id:"warm",label:"Warm lamplight"},{id:"cool",label:"Cool dusk"}]},titleStyle:{label:"Title typography",options:[{id:"engraved_seal",label:"Ornate Gold Seal (Applied)"},{id:"engraved_seal_ornate",label:"Ornate Seal + Star Rule"},{id:"golden_serif",label:"Golden Serif"}]},overseerProposal:{label:"Phase proposal",options:Nn},overseerOverlay:{label:"Optical overlay",options:Ws.overseer_briefing},skyOverlay:{label:"Reticle",options:Ws.sky_optics},siblingOverlay:{label:"Signal overlay",options:or.map(({id:s,label:e})=>({id:s,label:e}))},minigameView:{label:"View proposal",options:[{id:"0",label:"0 · Original Live Reticle"},{id:"hybrid",label:"H · Playable 3D Hybrid (Live)"},{id:"a",label:"A · 2D Layout Shell (Live Playable)"},{id:"b",label:"B · 3D WebGL Concept"},{id:"c",label:"C · 3D WebGL Concept (Alt)"},{id:"d",label:"D · 2D Lab Plate"}]},minigameShell:{label:"Instrument frame",options:Zi},minigameGrade:{label:"Optical lens",options:Xi},dreamBiome:{label:"Environment",options:tr},dreamFilter:{label:"Image filter",options:Ji},dreamAtmosphere:{label:"Atmosphere",options:Ki.map(({id:s,label:e})=>({id:s,label:e.replace("Atmos: ","")}))},dreamLens:{label:"Lens",options:Qi.map(({id:s,label:e})=>({id:s,label:e.replace("Lens: ","")}))},dreamPortraitOverlay:{label:"Portrait atmosphere",options:Ws.dream_dialogue},cryoSubject:{label:"Background",options:Vn(er,["original","gargantua_tidal","glass_nebula_eye"])},cryoOverlay:{label:"Cryo overlay",options:Ws.hibernation},cryoTransition:{label:"Transition preview",options:sr}},Un={titleHorizonScale:{kind:"range",key:"titleHorizonScale",label:"Black hole size",min:.55,max:1.35,step:.05,unit:"×"},titleHorizonOffset:{kind:"range",key:"titleHorizonOffset",label:"Right offset",min:8,max:36,step:1,unit:"°"},gradeStrength:{kind:"range",key:"gradeStrength",label:"Tone strength",min:0,max:100,step:5,unit:"%"},cosmicOpacity:{kind:"range",key:"cosmicOpacity",label:"3D opacity",min:20,max:100,step:5,unit:"%"},cosmicZeissTint:{kind:"range",key:"cosmicZeissTint",label:"Zeiss tint",min:0,max:100,step:2,unit:"%"},cosmicSpeed:{kind:"range",key:"cosmicSpeed",label:"Motion speed",min:.2,max:2,step:.1,unit:"×"},overlayOpacity:{kind:"range",key:"overlayOpacity",label:"Overlay opacity",min:15,max:100,step:5,unit:"%"},dreamFilterIntensity:{kind:"range",key:"dreamFilterIntensity",label:"Filter intensity",min:0,max:100,step:5,unit:"%"},dreamSplitCompare:{kind:"toggle",key:"dreamSplitCompare",label:"Split Before / After"},dreamAutoGlide:{kind:"toggle",key:"dreamAutoGlide",label:"Auto-Glide"},dreamSpeed:{kind:"range",key:"dreamSpeed",label:"Motion speed",min:.2,max:2,step:.1,unit:"×"},minigameShellOpacity:{kind:"range",key:"minigameShellOpacity",label:"Frame opacity",min:20,max:100,step:5,unit:"%"}};function Vn(s,e){return s.filter(({id:t})=>e.includes(t))}const bi=[{label:"Whisper steam",values:{dreamPortraitOverlay:"dream_motes_whisper"}},{label:"Warm candle motes",values:{dreamPortraitOverlay:"dream_motes_warm"}},{label:"Watercolor aura",values:{dreamPortraitOverlay:"dream_motes_halo"}}],oa={opening:{fields:[],looks:[]},intake:{fields:["dreamPortraitOverlay","imageGrade"],looks:bi},title:{fields:["titleStyle"],looks:[{label:"Ornate Seal + Star Rule",values:{titleStyle:"engraved_seal_ornate"}},{label:"Golden Serif",values:{titleStyle:"golden_serif"}}]},overseer_handoff:{fields:[],looks:[]},overseer_briefing:{fields:["overseerProposal"],looks:[]},overseer_audit:{fields:["overseerOverlay","imageGrade"],looks:[{label:"Glass calipers",values:{overseerOverlay:"overseer_zeiss_glass"}},{label:"Cool light",values:{imageGrade:"cool"}}]},sky_optics:{fields:["skyOverlay"],looks:[{label:"Zeiss minimal ring",values:{skyOverlay:"sky_zeiss"}}]},sibling_comms:{fields:["siblingOverlay"],looks:[{label:"Proposal A · Anchored Orbital Relay",values:{siblingOverlay:"sibling_ribbon_anchored"}},{label:"Proposal B · Deep-Zoom Twin Probe Tether",values:{siblingOverlay:"sibling_ribbon_twin_orbit"}},{label:"Proposal C · Precision Optical Carrier",values:{siblingOverlay:"sibling_ribbon_carrier"}}]},minigame:{fields:["minigameView","minigameShell","minigameGrade"],looks:[]},dream_hub:{fields:["dreamBiome","dreamFilter","dreamAtmosphere","dreamLens"],looks:[{label:"Sakura observatory",values:{dreamBiome:"amber_sakura_observatory"}},{label:"Cloud-step temple",values:{dreamBiome:"floating_cloud_temple",dreamAtmosphere:"none"}},{label:"Three-sun plain",values:{dreamBiome:"trisol_syzygy_plain",dreamAtmosphere:"none"}}]},dream_dialogue:{fields:["dreamPortraitOverlay"],looks:bi},hibernation:{fields:["cryoSubject","cryoOverlay","cryoTransition"],looks:[{label:"Cryo interferometer",values:{cryoOverlay:"instrument_quantum_interferometer"}},{label:"Tidal horizon",values:{cryoSubject:"gargantua_tidal"}},{label:"Sleep Dive (Iris)",values:{cryoTransition:"sleep_dive"}}]},ending:{fields:[],looks:[]}},rr="i1419_live_tune_scenes_v3";function jn(){try{const s=localStorage.getItem(rr);return s?JSON.parse(s)??{}:{}}catch{return{}}}function Yn(){try{localStorage.removeItem(rr)}catch{}}function Cs(s,e){return oa[s].fields.filter(t=>t==="cryoOverlay"?e.cryoSubject==="original":s==="minigame"?t==="minigameShell"?e.minigameView==="0"||e.minigameView==="a"||e.minigameView==="hybrid":t==="minigameGrade"?e.minigameView==="b"||e.minigameView==="c":!0:!0)}function Vt(s,e){const t=[];switch(s){case"opening":break;case"title":t.push("titleHorizonScale","titleHorizonOffset","cosmicZeissTint","cosmicSpeed");break;case"overseer_briefing":e.overseerProposal!=="original"&&t.push("cosmicOpacity","cosmicSpeed");break;case"overseer_audit":e.overseerOverlay!=="none"&&t.push("overlayOpacity"),e.imageGrade!=="original"&&t.push("gradeStrength");break;case"overseer_handoff":e.imageGrade!=="original"&&t.push("gradeStrength");break;case"sky_optics":e.skyOverlay!=="none"&&t.push("overlayOpacity");break;case"sibling_comms":e.siblingOverlay!=="none"&&t.push("overlayOpacity","cosmicSpeed");break;case"dream_dialogue":case"intake":e.dreamPortraitOverlay!=="none"&&t.push("overlayOpacity"),s==="intake"&&e.imageGrade!=="original"&&t.push("gradeStrength");break;case"dream_hub":t.push("dreamFilterIntensity","dreamSplitCompare","dreamAutoGlide","dreamSpeed");break;case"hibernation":e.cryoSubject!=="original"&&t.push("cosmicOpacity","cosmicSpeed"),e.cryoOverlay!=="none"&&t.push("overlayOpacity");break;case"minigame":(e.minigameView==="0"||e.minigameView==="a"||e.minigameView==="hybrid")&&e.minigameShell!=="fullbleed"&&t.push("minigameShellOpacity");break}return t.map(a=>Un[a])}function Xn(s,e){const t={};for(const a of oa[s].fields)t[a]=e[a];for(const a of Vt(s,e))t[a.key]=e[a.key];return t}function gs(s,e,t){const a=Cs(s,e),o=Cs(s,t);if(a.length!==o.length||a.some((n,l)=>n!==o[l])||!a.every(n=>e[n]===t[n]))return!1;const i=Vt(s,e),r=Vt(s,t);return i.length!==r.length||i.some((n,l)=>n.key!==r[l].key)?!1:i.every(n=>e[n.key]===t[n.key])}function Zn(s){return oa[s].fields.slice(0,1)}function Kn(s,e,t){return s==="overseer_briefing"?t==="anim_aperture"||t==="anim_epochs"||t==="anim_shell":s==="hibernation"?e.cryoTransition!=="original":!1}function xi(s,e,t,a){if(s==="overseerProposal"&&t){const o=new Set(Na(t).map(i=>i.id));return Ks[s].options.filter(({id:i})=>o.has(String(i)))}if(s==="minigameView"){const o=Ga(a??"wave_shaper"),i=o.choices.map(r=>({id:r.key,label:r.key==="0"?"0 · Original Live Reticle":`${r.badge} · ${r.name} (${r.dimension})`}));return o.hybrid&&i.splice(1,0,{id:"hybrid",label:`${o.hybrid.badge} · ${o.hybrid.name} (3D LIVE)`}),i}return Ks[s].options}function nr(s){return s<.1?2:s<1?1:0}function Qn(s,e,t,a,o){const i=typeof s=="number"?s:Number(s);if(!Number.isFinite(i))return e;const r=Math.min(a,Math.max(t,i)),n=Math.round(r/o)*o;return Number(n.toFixed(nr(o)))}function _o(s,e){return s.kind==="toggle"?e?"On":"Off":`${(typeof e=="number"?e:Number(e)).toFixed(nr(s.step))}${s.unit}`}function He(s,e={},t){const a=ir(),o=Object.fromEntries(oa[s].fields.filter(l=>(l==="overseerProposal"&&t?Na(t).map(d=>d.id):Ks[l].options.map(d=>d.id)).includes(e[l])).map(l=>[l,e[l]])),i={...a,...o},r=Cs(s,i),n={...a,...Object.fromEntries(r.map(l=>[l,i[l]]))};for(const l of Vt(s,n)){const c=e[l.key];l.kind==="range"?n[l.key]=Qn(c,a[l.key],l.min,l.max,l.step):n[l.key]=typeof c=="boolean"?c:a[l.key]}return n}const Jn=[{id:"phantom_spouse",label:"Former Partner"},{id:"phantom_younger_self",label:"Younger Self"},{id:"phantom_parent",label:"Elder Parent"},{id:"phantom_afternoon_stranger",label:"Afternoon Stranger"},{id:"phantom_rival",label:"Academic Rival"},{id:"phantom_skeptic",label:"Old Skeptic"},{id:"phantom_technician",label:"Lab Technician"},{id:"phantom_waiting_room",label:"Clinic Acquaintance"}],el={wave_spectrum:"Wave & Spectrum",gravity_orbits:"Gravity & Orbits",deep_sky_optics:"Deep-Sky Optics",horizon_survey:"Horizon & Survey"},tl=[{id:"opening",typeId:"opening",label:"Opening Breath",shortLabel:"Opening Breath",sectionKey:"opening"},{id:"intake",typeId:"opening",label:"Intake Assistant",shortLabel:"Intake Assistant",sectionKey:"intake"},{id:"overseer_handoff",typeId:"opening",label:"Transfer Standby",shortLabel:"Transfer Standby",sectionKey:"overseer_handoff"},{id:"title",typeId:"opening",label:"Title Screen",shortLabel:"Title Screen",sectionKey:"title"}],sl=[{id:"overseer_transfer",typeId:"overseer",label:"01 · Archive Transfer",shortLabel:"01 Transfer",sectionKey:"overseer_briefing_anim_transfer",briefingPhase:"anim_transfer"},{id:"overseer_epochs",typeId:"overseer",label:"02 · Deep Time",shortLabel:"02 Deep Time",sectionKey:"overseer_briefing_anim_epochs",briefingPhase:"anim_epochs"},{id:"overseer_shell",typeId:"overseer",label:"03 · Survey Baseline",shortLabel:"03 Survey Net",sectionKey:"overseer_briefing_anim_shell",briefingPhase:"anim_shell"},{id:"overseer_blind_clock",typeId:"overseer",label:"04 · Caretaker Boundary",shortLabel:"04 Boundary",sectionKey:"overseer_briefing_anim_blind_clock",briefingPhase:"anim_blind_clock"},{id:"overseer_aperture",typeId:"overseer",label:"05 · Opening the Aperture",shortLabel:"05 Aperture",sectionKey:"overseer_briefing_anim_aperture",briefingPhase:"anim_aperture"},{id:"overseer_audit",typeId:"overseer",label:"06 · Dream Audit Interrogation",shortLabel:"06 Dream Audit",sectionKey:"overseer_audit"}],al=[{id:"sky_s1",typeId:"sky",label:"Shift 1 · Local Cluster",shortLabel:"Shift 1",sectionKey:"sky_optics",shift:1},{id:"sky_s2",typeId:"sky",label:"Shift 2 · Dust Penetration",shortLabel:"Shift 2",sectionKey:"sky_optics",shift:2},{id:"sky_s3",typeId:"sky",label:"Shift 3 · Antipodal Facet",shortLabel:"Shift 3",sectionKey:"sky_optics",shift:3},{id:"sky_s4",typeId:"sky",label:"Shift 4 · Desynchronization",shortLabel:"Shift 4",sectionKey:"sky_optics",shift:4},{id:"sky_s5",typeId:"sky",label:"Shift 5 · Off-Center Proof",shortLabel:"Shift 5",sectionKey:"sky_optics",shift:5},{id:"sky_s6",typeId:"sky",label:"Shift 6 · Carrier & Freeze",shortLabel:"Shift 6",sectionKey:"sky_optics",shift:6}],ol=[{id:"comms_s1_first",typeId:"comms",label:"Shift 1 · First Call",shortLabel:"S1 First Call",sectionKey:"sibling_comms_intro_sibling_first_call",commsKnot:"intro_sibling_first_call"},{id:"comms_s1_second",typeId:"comms",label:"Shift 1 · Second Call",shortLabel:"S1 Second Call",sectionKey:"sibling_comms_intro_sibling_second_call",commsKnot:"intro_sibling_second_call"},{id:"comms_hub",typeId:"comms",label:"Sibling Comms Hub",shortLabel:"Comms Hub",sectionKey:"sibling_comms_sibling_comms_hub",commsKnot:"sibling_comms_hub"},{id:"comms_s2_wake",typeId:"comms",label:"Shift 2 · Waking Call",shortLabel:"S2 Waking Call",sectionKey:"sibling_comms_shift2_wake",commsKnot:"shift2_wake"},{id:"comms_future_echo",typeId:"comms",label:"Future Humanity Echo",shortLabel:"Future Echo",sectionKey:"sibling_comms_future_echo"}],lr=Jn.map(s=>({id:`dream_${s.id.replace(/^phantom_/,"")}`,typeId:"dream_dialogue",label:s.label,shortLabel:s.label,sectionKey:`dream_dialogue_${s.id}`,personaId:s.id})),il=[{id:"dream_hub_s1",typeId:"dream_hub",label:"Shift 1 · Calm Cloud",shortLabel:"S1 Calm Cloud",sectionKey:"dream_hub",shift:1},{id:"dream_hub_s3",typeId:"dream_hub",label:"Shift 3 · Mid Crack Bleed",shortLabel:"S3 Mid Bleed",sectionKey:"dream_hub",shift:3},{id:"dream_hub_s6",typeId:"dream_hub",label:"Shift 6 · Deep Anomaly Bleed",shortLabel:"S6 Deep Bleed",sectionKey:"dream_hub",shift:6}],rl=Zs.map(s=>({id:`mg_${s.id}`,typeId:"minigames",label:`${s.code} · ${s.title}`,shortLabel:`${s.code} · ${s.title}`,sectionKey:`minigame_${s.id}`,groupLabel:el[s.group],minigameId:s.id})),nl=[{id:"cryo_sleep",typeId:"cryo",label:"Cryo Sleep Interlude",shortLabel:"Cryo Sleep",sectionKey:"hibernation"},{id:"transition_sleep_dive",typeId:"cryo",label:"Transition · Sleep Dive",shortLabel:"Sleep Dive",sectionKey:"hibernation",transitionId:"sleep_dive"},{id:"transition_memory_crossing",typeId:"cryo",label:"Transition · Memory Crossing",shortLabel:"Memory Crossing",sectionKey:"hibernation",transitionId:"memory_crossing"}],ll=[{id:"endgame_composer",typeId:"endgame",label:"Shift 6 · Signal Composer",shortLabel:"Signal Composer",sectionKey:"ending_signal_composer",endingMode:"composer"},{id:"endgame_cinema_warm",typeId:"endgame",label:"Cinema · Warm Sweet Spot",shortLabel:"Cinema · Warm",sectionKey:"ending_cinema_ending_sweet_spot",endingMode:"cinema_warm"},{id:"endgame_cinema_cold",typeId:"endgame",label:"Cinema · Cold Complete",shortLabel:"Cinema · Cold",sectionKey:"ending_cinema_ending_cold_complete",endingMode:"cinema_cold"},{id:"ending_sweet_spot",typeId:"endgame",label:"Ending · Warm Sweet Spot",shortLabel:"Ending · Warm",sectionKey:"ending_ending_sweet_spot",endingMode:"ending_sweet_spot"},{id:"ending_cold_complete",typeId:"endgame",label:"Ending · Cold Complete",shortLabel:"Ending · Cold",sectionKey:"ending_ending_cold_complete",endingMode:"ending_cold_complete"},{id:"ending_whole_incomplete",typeId:"endgame",label:"Ending · Whole Incomplete",shortLabel:"Ending · Incomplete",sectionKey:"ending_ending_whole_incomplete",endingMode:"ending_whole_incomplete"}],ws=[{id:"opening",order:1,shortLabel:"1 · Prologue & Title",title:"1 · Prologue & Title",description:"Opening breath, intake assistant, transfer standby, and title screen.",scenes:tl},{id:"overseer",order:2,shortLabel:"2 · Overseer",title:"2 · Overseer Briefing",description:"5 briefing phases plus dream audit interrogation.",scenes:sl},{id:"sky",order:3,shortLabel:"3 · Sky Optics",title:"3 · Sky Optics",description:"Zeiss sky aperture across Shifts 1–6 and target slew preview.",scenes:al},{id:"comms",order:4,shortLabel:"4 · Sibling Comms",title:"4 · Sibling Comms",description:"14-light-minute relay calls and Future Humanity Echo.",scenes:ol},{id:"dream_dialogue",order:5,shortLabel:"5 · Dream Portraits",title:"5 · Dream Portraits",description:"All 8 wiped-impasto personas, motes, warmth, and pruned state.",scenes:lr},{id:"dream_hub",order:6,shortLabel:"6 · Dream Worlds",title:"6 · Dream Worlds",description:"2D dream cloud vs 17 3D worlds across shift crack-bleed tiers.",scenes:il},{id:"minigames",order:7,shortLabel:"7 · Minigames (21)",title:"7 · Minigames (21)",description:"All 21 optical instruments with live 0 / A / B / C / D proposals.",scenes:rl},{id:"cryo",order:8,shortLabel:"8 · Cryo & Transitions",title:"8 · Cryo & Transitions",description:"Hibernation backdrop, interferometer, and replayable transitions.",scenes:nl},{id:"endgame",order:9,shortLabel:"9 · Endgame & Endings",title:"9 · Endgame & Endings",description:"Shift 6 Signal Composer, finale cinema, and all 3 ending cards.",scenes:ll}],cr=ws.flatMap(s=>s.scenes),qe=new Map(cr.map(s=>[s.id,s])),cl=new Map(ws.map(s=>[s.id,s])),dl={opening:{typeId:"opening",defaultSceneId:"opening"},wake:{typeId:"opening",defaultSceneId:"opening"},prologue:{typeId:"opening",defaultSceneId:"opening"},intake:{typeId:"opening",defaultSceneId:"intake"},title:{typeId:"opening",defaultSceneId:"title"},cosmos:{typeId:"opening",defaultSceneId:"title"},overseer:{typeId:"overseer",defaultSceneId:"overseer_transfer"},briefing:{typeId:"overseer",defaultSceneId:"overseer_transfer"},overseer_briefing:{typeId:"overseer",defaultSceneId:"overseer_transfer"},sky:{typeId:"sky",defaultSceneId:"sky_s1"},sky_optics:{typeId:"sky",defaultSceneId:"sky_s1"},optics:{typeId:"sky",defaultSceneId:"sky_s1"},reticles:{typeId:"sky",defaultSceneId:"sky_s1"},comms:{typeId:"comms",defaultSceneId:"comms_hub"},sibling:{typeId:"comms",defaultSceneId:"comms_hub"},sibling_comms:{typeId:"comms",defaultSceneId:"comms_hub"},1420:{typeId:"comms",defaultSceneId:"comms_hub"},dream_dialogue:{typeId:"dream_dialogue"},portraits:{typeId:"dream_dialogue"},dream_portraits:{typeId:"dream_dialogue"},dream_hub:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},dream_worlds:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},dreams:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},cloud:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},minigames:{typeId:"minigames"},minigame:{typeId:"minigames"},instruments:{typeId:"minigames"},cryo:{typeId:"cryo",defaultSceneId:"cryo_sleep"},hibernation:{typeId:"cryo",defaultSceneId:"cryo_sleep"},transitions:{typeId:"cryo",defaultSceneId:"transition_sleep_dive"},sleep:{typeId:"cryo",defaultSceneId:"cryo_sleep"},endgame:{typeId:"endgame",defaultSceneId:"endgame_composer"},ending:{typeId:"endgame",defaultSceneId:"ending_sweet_spot"},endings:{typeId:"endgame",defaultSceneId:"ending_sweet_spot"},composer:{typeId:"endgame",defaultSceneId:"endgame_composer"}};function dr(s){return qe.get(s)}function Is(s){return cl.get(s)?.scenes??[]}function hl(s){const e=new URLSearchParams(s),t=e.get("scene")?.trim().toLowerCase()??"",a=e.get("area")?.trim().toLowerCase()??"",o=e.get("mg")?.trim().toLowerCase()??"";if(t&&qe.has(t)){const i=qe.get(t);return{typeId:i.typeId,sceneId:i.id}}if(a){const i=dl[a];if(!i)return null;if(i.typeId==="minigames"&&o){const l=qe.get(`mg_${o}`);if(l)return{typeId:"minigames",sceneId:l.id}}const r=Is(i.typeId),n=i.defaultSceneId&&qe.has(i.defaultSceneId)?i.defaultSceneId:r[0]?.id;return n?{typeId:i.typeId,sceneId:n}:null}return o&&qe.has(`mg_${o}`)?{typeId:"minigames",sceneId:`mg_${o}`}:null}function Hs(s){switch(s){case"opening":case"intake":case"title":case"overseer_handoff":return"opening";case"overseer_briefing":case"overseer_audit":return"overseer";case"sky_optics":return"sky";case"sibling_comms":return"comms";case"dream_dialogue":return"dream_dialogue";case"dream_hub":return"dream_hub";case"minigame":return"minigames";case"hibernation":return"cryo";case"ending":return"endgame"}}function pl(s,e,t){if(s.id==="sky_optics"){const o=Math.max(1,Math.min(6,Math.round(e)));return qe.get(`sky_s${o}`)}if(s.id==="dream_hub")return t&&qe.get(t)?.typeId==="dream_hub"?qe.get(t):e>=5?qe.get("dream_hub_s6"):e>=3?qe.get("dream_hub_s3"):qe.get("dream_hub_s1");if(s.id==="hibernation")return t&&qe.get(t)?.typeId==="cryo"?qe.get(t):qe.get("cryo_sleep");if(s.id==="minigame"&&s.activeMinigameId)return qe.get(`mg_${s.activeMinigameId}`);const a=cr.find(o=>o.sectionKey===s.key);return a||(s.id==="sibling_comms"?qe.get("comms_hub"):s.id==="dream_dialogue"?lr[0]:s.id==="ending"?qe.get("ending_sweet_spot"):Is(Hs(s.id))[0])}function G(s){return s.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const ml=[{id:"minigame_concept",label:"Minigame Concepts"},{id:"minigame_shell",label:"Instrument Frames"},{id:"minigame_lens",label:"Optical Lenses"},{id:"dream_stage",label:"Dream Stages"},{id:"dream_effect",label:"Dream Effects"},{id:"optical_overlay",label:"Overlays & Transitions"}];function ul(){const s=[];for(const e of Zs){const t=`mg_${e.id}`;e.hybrid&&s.push({id:`mg_concept:${e.id}:hybrid`,category:"minigame_concept",label:`${e.code} · ${e.hybrid.name}`,subtitle:e.title,description:e.hybrid.summary,originSceneId:t,originLabel:`${e.code} · ${e.title}`,dimensionBadge:"3D LIVE",previewPatch:{minigameView:"hybrid",minigameShell:e.hybrid.recommendedShell??"fullbleed"},previewSectionId:"minigame"});for(const a of e.choices)a.key!=="0"&&s.push({id:`mg_concept:${e.id}:${a.key}`,category:"minigame_concept",label:`${e.code} ${a.badge} · ${a.name}`,subtitle:e.title,description:a.summary,originSceneId:t,originLabel:`${e.code} · ${e.title}`,dimensionBadge:a.dimension,previewPatch:{minigameView:a.key,...a.recommendedShell?{minigameShell:a.recommendedShell}:{}},previewSectionId:"minigame"})}for(const e of Zi)e.id!=="fullbleed"&&s.push({id:`mg_shell:${e.id}`,category:"minigame_shell",label:`${e.badge} · ${e.label}`,subtitle:"Reusable Instrument Frame",description:e.shortDesc,originSceneId:null,originLabel:"Minigames (Shared Frame)",dimensionBadge:"FRAME",previewPatch:{minigameShell:e.id},previewSectionId:"minigame"});for(const e of Xi)e.id!=="zeiss"&&s.push({id:`mg_lens:${e.id}`,category:"minigame_lens",label:e.label.replace(/^✦\s*/,""),subtitle:"Minigame Optical Lens Shader",description:e.shortDesc,originSceneId:null,originLabel:"Minigames (3D Lens Grade)",dimensionBadge:"LENS",previewPatch:{minigameGrade:e.id},previewSectionId:"minigame"});for(const e of tr)e.id!=="original_2d"&&s.push({id:`dream_stage:${e.id}`,category:"dream_stage",label:e.label.replace(/^3D\s*·\s*/,""),subtitle:"Decoupled 3D Dream Stage",description:"Standalone 3D environment geometry compatible with any Dream Effect.",originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"STAGE",previewPatch:{dreamBiome:e.id},previewSectionId:"dream_hub"});for(const e of Ji)s.push({id:`dream_filter:${e.id}`,category:"dream_effect",label:e.label,subtitle:"Decoupled Dream Post-Process Shader",description:e.shortDesc,originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"SHADER",previewPatch:{dreamFilter:e.id},previewSectionId:"dream_hub"});for(const e of Ki)e.id!=="none"&&s.push({id:`dream_atmo:${e.id}`,category:"dream_effect",label:e.label.replace(/^Atmos:\s*/,""),subtitle:"Dream Atmosphere Layer",description:"Floating environmental particle/phenomenon layer independent of stage.",originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"ATMOS",previewPatch:{dreamAtmosphere:e.id},previewSectionId:"dream_hub"});for(const e of Qi)e.id!==0&&s.push({id:`dream_lens:${e.id}`,category:"dream_effect",label:e.label.replace(/^Lens:\s*/,""),subtitle:"Dream Camera Distortion Lens",description:"Standalone geometric lens warp decoupled from the 3D dream stage.",originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"LENS",previewPatch:{dreamLens:e.id},previewSectionId:"dream_hub"});for(const[e,t]of Object.entries(Ws)){const a=e;for(const o of t){if(o.id==="none")continue;const i=a==="sky_optics"?{skyOverlay:o.id}:a==="dream_dialogue"?{dreamPortraitOverlay:o.id}:a==="hibernation"?{cryoOverlay:o.id}:{overseerOverlay:o.id};s.push({id:`overlay:${a}:${o.id}`,category:"optical_overlay",label:o.label,subtitle:`Overlay (${a})`,description:"Reusable canvas optical overlay layer.",originSceneId:a==="sky_optics"?"sky_s1":a==="hibernation"?"cryo_sleep":null,originLabel:a.replace(/_/g," "),dimensionBadge:"OVERLAY",previewPatch:i,previewSectionId:a})}}for(const e of or)e.id!=="none"&&s.push({id:`sibling:${e.id}`,category:"optical_overlay",label:e.label,subtitle:"Sibling Comms Signal Overlay",description:e.desc,originSceneId:"comms_hub",originLabel:"Sibling Comms",dimensionBadge:"SIGNAL",previewPatch:{siblingOverlay:e.id},previewSectionId:"sibling_comms"});for(const e of er)e.id!=="original"&&s.push({id:`cosmic:${e.id}`,category:"optical_overlay",label:e.label,subtitle:"3D Cosmic Background Subject",description:"Reusable 3D astronomical backdrop.",originSceneId:"cryo_sleep",originLabel:"Cryo & Transitions",dimensionBadge:"3D BG",previewPatch:{cryoSubject:e.id},previewSectionId:"hibernation"});for(const e of sr)e.id!=="original"&&s.push({id:`transition:${e.id}`,category:"optical_overlay",label:e.label,subtitle:"Screen Transition Shader",description:"Reusable scene transition effect.",originSceneId:"cryo_sleep",originLabel:"Cryo & Transitions",dimensionBadge:"TRANSITION",previewPatch:{cryoTransition:e.id},previewSectionId:"hibernation"});return s}const za=ul(),Ge=new Map(za.map(s=>[s.id,s]));function ho(s){return Ge.get(s)}function po(s,e){if(s.id==="minigame"&&s.activeMinigameId){if(e.minigameView!=="0"){const t=Ge.get(`mg_concept:${s.activeMinigameId}:${e.minigameView}`);if(t)return t}return(e.minigameView==="b"||e.minigameView==="c")&&e.minigameGrade!=="zeiss"?Ge.get(`mg_lens:${e.minigameGrade}`):e.minigameShell!=="fullbleed"?Ge.get(`mg_shell:${e.minigameShell}`):void 0}if(s.id==="dream_hub")return e.dreamBiome!=="original_2d"?Ge.get(`dream_stage:${e.dreamBiome}`):e.dreamAtmosphere!=="none"?Ge.get(`dream_atmo:${e.dreamAtmosphere}`):e.dreamLens!==0?Ge.get(`dream_lens:${e.dreamLens}`):e.dreamFilter!=="velvet_phosphene"?Ge.get(`dream_filter:${e.dreamFilter}`):void 0;if(s.id==="sibling_comms"&&e.siblingOverlay!=="none")return Ge.get(`sibling:${e.siblingOverlay}`);if(s.id==="sky_optics"&&e.skyOverlay!=="none")return Ge.get(`overlay:sky_optics:${e.skyOverlay}`);if(s.id==="dream_dialogue"&&e.dreamPortraitOverlay!=="none")return Ge.get(`overlay:dream_dialogue:${e.dreamPortraitOverlay}`);if(s.id==="overseer_audit"&&e.overseerOverlay!=="none")return Ge.get(`overlay:overseer_briefing:${e.overseerOverlay}`);if(s.id==="hibernation"){if(e.cryoSubject!=="original")return Ge.get(`cosmic:${e.cryoSubject}`);if(e.cryoOverlay!=="none")return Ge.get(`overlay:hibernation:${e.cryoOverlay}`);if(e.cryoTransition!=="original")return Ge.get(`transition:${e.cryoTransition}`)}}const fl="i1419_visual_vault_v1";class vl{overrides;storageKey;constructor(e=fl){this.storageKey=Wi.scopedStorageName(e),this.overrides=this.load()}load(){try{const e=localStorage.getItem(this.storageKey);if(!e)return{};const t=JSON.parse(e);return t&&typeof t=="object"?t:{}}catch{return{}}}save(){try{localStorage.setItem(this.storageKey,JSON.stringify(this.overrides))}catch{}}getItemState(e){const t=Ge.get(e);if(!t)return;const a=this.overrides[e],o=t.originSceneId?[t.originSceneId]:[];return{item:t,status:a?.status??"assigned",assignedSceneIds:a?[...a.assignedSceneIds]:o,note:a?.note??"",tags:a?[...a.tags]:[],updatedAt:a?.updatedAt??null}}isParked(e){return this.overrides[e]?.status==="parked"}parkedCount(){return Object.values(this.overrides).filter(e=>e.status==="parked").length}parkedCountForScene(e){let t=0;for(const a of za)a.originSceneId===e&&this.isParked(a.id)&&t++;return t}listParked(){return this.listAll({mode:"parked"})}listAll(e={mode:"all"}){const t=(e.query??"").trim().toLowerCase(),a=[];for(const o of za){const i=this.getItemState(o.id);e.mode==="parked"&&i.status!=="parked"||e.category&&e.category!=="all"&&o.category!==e.category||t&&!`${o.label} ${o.subtitle} ${o.description} ${o.originLabel} ${i.note} ${i.tags.join(" ")}`.toLowerCase().includes(t)||a.push(i)}return a}parkItem(e,t={}){const a=this.getItemState(e);if(!a)return;const o=t.sourceSceneId?a.assignedSceneIds.filter(i=>i!==t.sourceSceneId):[...a.assignedSceneIds];return this.overrides[e]={status:"parked",assignedSceneIds:o,note:t.note!==void 0?t.note:a.note,tags:t.tags!==void 0?[...t.tags]:a.tags,updatedAt:new Date().toISOString()},this.save(),this.getItemState(e)}assignItem(e,t,a){const o=this.getItemState(e);if(!o)return;const i=o.assignedSceneIds.includes(t)?o.assignedSceneIds:[...o.assignedSceneIds,t];return this.overrides[e]={status:"assigned",assignedSceneIds:i,note:a!==void 0?a:o.note,tags:o.tags,updatedAt:new Date().toISOString()},this.save(),this.getItemState(e)}restoreToOrigin(e){if(Ge.get(e))return delete this.overrides[e],this.save(),this.getItemState(e)}updateNote(e,t,a){const o=this.getItemState(e);if(o)return this.overrides[e]={status:o.status,assignedSceneIds:o.assignedSceneIds,note:t,tags:a!==void 0?[...a]:o.tags,updatedAt:new Date().toISOString()},this.save(),this.getItemState(e)}clearAll(){for(const e of Object.keys(this.overrides))delete this.overrides[e];try{localStorage.removeItem(this.storageKey)}catch{}}}function gl(s){const{filter:e,entries:t,parkedCount:a,activeSceneLabel:o,editingNoteId:i}=s,r=za.length,n=`
    <div class="ds-vault-modes" role="tablist" aria-label="Vault filter mode">
      <button type="button" class="ds-seg-btn ${e.mode==="parked"?"is-active":""}" data-vault-mode="parked">
        Parked (${a})
      </button>
      <button type="button" class="ds-seg-btn ${e.mode==="all"?"is-active":""}" data-vault-mode="all">
        All (${r})
      </button>
    </div>`,l=`
    <div class="ds-vault-cats" role="group" aria-label="Vault categories">
      <button type="button" class="ds-chip ${!e.category||e.category==="all"?"is-active":""}" data-vault-cat="all">All</button>
      ${ml.map(h=>`<button type="button" class="ds-chip ${e.category===h.id?"is-active":""}" data-vault-cat="${h.id}">${G(h.label)}</button>`).join("")}
    </div>`,c=t.length===0?`<div class="ds-empty-box">
        ${e.mode==="parked"?"No parked effects yet. Preview any non-default visual on a minigame or scene and click <strong>Park in Vault</strong> to unassign it for later reuse.":"No visual effects match this filter."}
      </div>`:t.slice(0,80).map(h=>{const{item:p,status:f,note:m}=h,u=f==="parked",v=i===p.id;return`<article class="ds-vault-card ${u?"is-parked":""}" data-vault-card="${G(p.id)}">
          <div class="ds-vault-card-head">
            <span class="ds-vault-badge">${G(p.dimensionBadge)}</span>
            <span class="ds-vault-status ${u?"is-parked":"is-assigned"}">${u?"PARKED":"ASSIGNED"}</span>
          </div>
          <div class="ds-vault-title">${G(p.label)}</div>
          <div class="ds-vault-origin">${u?"Unassigned from":"From"} ${G(p.originLabel)}</div>
          ${m.trim()&&!v?`<div class="ds-vault-note">${G(m.trim())}</div>`:""}
          ${v?`<div class="ds-vault-note-edit">
                <textarea class="ds-textarea" rows="2" data-vault-note-input="${G(p.id)}" placeholder="Why parked / where it could fit…">${G(m)}</textarea>
                <div class="ds-vault-acts">
                  <button type="button" class="ds-mini-btn is-primary" data-vault-note-save="${G(p.id)}">Save note</button>
                  <button type="button" class="ds-mini-btn" data-vault-note-cancel="${G(p.id)}">Cancel</button>
                </div>
              </div>`:`<div class="ds-vault-acts">
                <button type="button" class="ds-mini-btn" data-vault-preview="${G(p.id)}" title="Preview in viewport">Preview</button>
                <button type="button" class="ds-mini-btn is-gold" data-vault-assign="${G(p.id)}" title="Assign to ${G(o)}">Assign here</button>
                ${u?`<button type="button" class="ds-mini-btn" data-vault-restore="${G(p.id)}" title="Restore to origin">Restore</button>`:`<button type="button" class="ds-mini-btn" data-vault-park="${G(p.id)}" title="Park in vault">Park</button>`}
                <button type="button" class="ds-mini-btn" data-vault-note-edit="${G(p.id)}" title="Edit vault note">Note</button>
              </div>`}
        </article>`}).join(""),d=t.length>80?`<div class="ds-vault-trunc">Showing first 80 of ${t.length}. Narrow with search or category chips.</div>`:"";return`<div class="ds-vault-wrap">
    <div class="ds-vault-intro">Freeform registry for cool effects that don’t fit their current game yet.</div>
    ${n}
    <input type="search" class="ds-search" data-vault-search placeholder="Search effects, shaders, stages…" value="${G(e.query??"")}" aria-label="Search visual vault" />
    ${l}
    <div class="ds-vault-list">${c}${d}</div>
  </div>`}function yl(s){const e=(a,o)=>`<button type="button" class="ds-seg-btn ${s.lod===a?"is-active":""}" data-ds-lod="${a}" aria-pressed="${s.lod===a}">${o}</button>`,t=(a,o)=>`<button type="button" class="ds-seg-btn ${s.frameMode===a?"is-active":""}" data-ds-frame-mode="${a}" aria-pressed="${s.frameMode===a}">${o}</button>`;return`
    <div class="ds-top-left">
      <button type="button" class="ds-icon-toggle" data-ds-toggle-rail aria-pressed="${s.railOpen}" title="Toggle scene browser">☰</button>
      <span class="ds-brand">Director Studio</span>
      <button type="button" class="ds-iso-pill ${s.previewIsolated?"is-isolated":"is-live"}" data-ds-toggle-isolated aria-pressed="${s.previewIsolated}" title="Toggle isolated preview save (keeps real player save untouched)">
        ${s.previewIsolated?"Preview Save · Isolated":"Preview Save · Live"}
      </button>
    </div>
    <div class="ds-top-center">
      <div class="ds-seg" role="group" aria-label="Studio detail level">
        ${e("cinema","1 · Cinema")}
        ${e("director","2 · Director")}
        ${e("qa","3 · Deep QA")}
      </div>
      <div class="ds-seg ds-frame-seg" role="group" aria-label="Viewport framing">
        ${t("fit","Fit")}
        ${t("16x9","16:9")}
        ${t("phone","Phone")}
      </div>
    </div>
    <div class="ds-top-right">
      <button type="button" class="ds-top-btn ${s.railOpen&&s.railTab==="vault"?"is-active":""}" data-ds-open-vault>
        Vault · ${s.parkedCount}
      </button>
      <button type="button" class="ds-top-btn is-gold ${s.queueOpen?"is-active":""}" data-ds-toggle-queue aria-pressed="${s.queueOpen}">
        Review · ${s.queueCount}
      </button>
      <button type="button" class="ds-top-btn" data-ds-lod="cinema" title="Collapse to full-screen game (Shift+T)">Hide</button>
    </div>
  `}function bl(s){const e=s.searchQuery.trim().toLowerCase(),t=ws.map(a=>{const o=e?a.scenes.filter(l=>`${l.label} ${l.shortLabel} ${l.groupLabel??""} ${a.title}`.toLowerCase().includes(e)):a.scenes;if(e&&o.length===0)return"";const i=e.length>0||s.expandedAreas.has(a.id),r=a.scenes.filter(l=>s.recordedSceneIds.has(l.id)).length,n=i?`<div class="ds-tree-items">${o.map(l=>{const c=l.id===s.activeSceneId,d=s.recordedSceneIds.has(l.id),h=s.parkedCountByScene(l.id);return`<button type="button" class="ds-tree-item ${c?"is-active":""}" data-ds-jump-scene="${G(l.id)}" aria-current="${c?"true":"false"}">
            <span class="ds-tree-dot">${d?"✓":"·"}</span>
            <span class="ds-tree-label">${G(l.shortLabel)}</span>
            ${h>0?`<span class="ds-tree-parked" title="${h} parked effect(s)">${h}P</span>`:""}
          </button>`}).join("")}</div>`:"";return`<div class="ds-tree-group">
      <button type="button" class="ds-tree-head" data-ds-toggle-area="${a.id}" aria-expanded="${i}">
        <span class="ds-tree-caret">${i?"▾":"▸"}</span>
        <span class="ds-tree-title">${G(a.shortLabel)}</span>
        ${r>0?`<span class="ds-tree-count">${r}</span>`:""}
      </button>
      ${n}
    </div>`}).join("");return`<div class="ds-scenes-wrap">
    <input type="search" class="ds-search" data-ds-scene-search placeholder="Jump to scene…" value="${G(s.searchQuery)}" aria-label="Jump to scene" />
    <div class="ds-tree-list">${t||'<div class="ds-empty-box">No scenes match.</div>'}</div>
  </div>`}function xl(s){return`
    <div class="ds-tr-left">
      <span class="ds-status-chip ${s.statusKind==="recorded"?"is-recorded":s.statusKind==="preview"?"is-preview":"is-live"}">${G(s.statusText)}</span>
      <span class="ds-tr-scene">${G(s.sceneLabel)}</span>
    </div>
    <div class="ds-tr-right">
      ${s.canCompare?`<button type="button" class="ds-tr-btn ${s.comparing?"is-active":""}" data-ds-compare title="Hold to reveal current live build">${s.comparing?"Showing LIVE":"Hold to compare"}</button>`:""}
      ${s.canReplay?'<button type="button" class="ds-tr-btn" data-ds-replay>↻ Replay</button>':""}
      ${s.parkableLabel?`<button type="button" class="ds-tr-btn is-vault" data-ds-park-active title="Unassign & park ${G(s.parkableLabel)} in Freeform Visual Vault">Park in Vault</button>`:""}
      <button type="button" class="ds-tr-btn" data-ds-quick-f8 title="Capture pinned screenshot note (F8)">Note (F8)</button>
    </div>
  `}function fa(s,e){return`<label class="ds-field">
    <span>${G(Ks[s].label)}</span>
    <select class="ds-select" data-tune-field="${s}" data-tune-focus="field-${s}">${e}</select>
  </label>`}function mo(s,e){const t=e[s.key];if(s.kind==="range")return`<div class="ds-range-row">
      <div class="ds-range-head">
        <span>${G(s.label)}</span>
        <output data-tune-fine-out="${s.key}">${G(_o(s,t))}</output>
      </div>
      <input type="range" class="ds-range" min="${s.min}" max="${s.max}" step="${s.step}" value="${Number(t)}" data-tune-fine="${s.key}" aria-label="${G(s.label)}" />
    </div>`;const a=!!t;return`<button type="button" class="ds-toggle-row" data-tune-toggle="${s.key}" aria-pressed="${a}">
    <span>${G(s.label)}</span>
    <strong>${a?"On":"Off"}</strong>
  </button>`}function wl(s){const e=s.ctx.id==="dream_hub",t=s.primaryFields.filter(c=>c==="dreamBiome"),a=[...s.primaryFields,...s.advancedFields].filter(c=>c!=="dreamBiome"),o=s.looks.length>0?`<section class="ds-section">
        <div class="ds-sec-title">Choose a look</div>
        <div class="ds-look-list" role="group" aria-label="Preview a look">
          ${s.looks.map(c=>`<button type="button" class="ds-look-card ${c.isSelected?"is-selected":""} ${c.isParked?"is-parked":""}" data-tune-look="${G(c.id)}" aria-pressed="${c.isSelected}">
            <span class="ds-radio">${c.isSelected?"●":"○"}</span>
            <span class="ds-look-name">${G(c.label)}</span>
            ${c.isRecorded?'<span class="ds-badge is-rec">Recorded</span>':c.isParked?'<span class="ds-badge is-parked">Parked</span>':""}
          </button>`).join("")}
        </div>
      </section>`:"";let i="";if(e)i=`
      <section class="ds-section">
        <div class="ds-sec-title">Stage · 3D World</div>
        ${t.map(c=>fa(c,s.fieldOptionsHtml(c))).join("")}
      </section>
      <section class="ds-section">
        <div class="ds-sec-title">Effects Pipeline <small>(Decoupled)</small></div>
        ${a.map(c=>fa(c,s.fieldOptionsHtml(c))).join("")}
        ${s.fineControls.map(c=>mo(c,s.cfg)).join("")}
      </section>`;else{const c=Cs(s.ctx.id,s.cfg),d=s.primaryFields.filter(f=>c.includes(f)&&(s.ctx.id!=="minigame"||f!=="minigameView")),h=s.advancedFields.filter(f=>c.includes(f)),p=Vt(s.ctx.id,s.cfg);d.length&&(i+=`<section class="ds-section">${d.map(f=>fa(f,s.fieldOptionsHtml(f))).join("")}</section>`),p.length<=2&&h.length===0&&p.length>0?i+=`<section class="ds-section">${p.map(f=>mo(f,s.cfg)).join("")}</section>`:(h.length>0||p.length>0)&&(i+=`<section class="ds-section">
        <button type="button" class="ds-collapse-btn" data-ds-toggle-adv aria-expanded="${s.advancedOpen}">
          ${s.advancedOpen?"▾":"▸"} Advanced controls (${h.length+p.length})
        </button>
        ${s.advancedOpen?`<div class="ds-adv-body">${h.map(f=>fa(f,s.fieldOptionsHtml(f))).join("")}${p.map(f=>mo(f,s.cfg)).join("")}</div>`:""}
      </section>`)}const r=[];s.skyTargets.length&&r.push(`<label class="ds-field"><span>Slew to target</span>
      <select class="ds-select" data-tune-sky-target>
        <option value="">— Choose target —</option>
        ${s.skyTargets.map(c=>`<option value="${G(c.id)}">${G(c.label)}</option>`).join("")}
      </select>
    </label>`),s.showPruned&&r.push(`<button type="button" class="ds-toggle-row" data-tune-pruned aria-pressed="${s.activePruned}"><span>Pruned persona state</span><strong>${s.activePruned?"On":"Off"}</strong></button>`),s.showTransitions&&r.push(`<div class="ds-chip-row">
      <button type="button" class="ds-chip" data-tune-transition="sleep_dive">▶ Sleep Dive</button>
      <button type="button" class="ds-chip" data-tune-transition="memory_crossing">▶ Memory Crossing</button>
    </div>`),s.showWarmth&&r.push(`<div class="ds-range-row">
      <div class="ds-range-head"><span>Preview Warmth (isolated)</span><output data-tune-warmth-out>${s.warmthPct}%</output></div>
      <input type="range" class="ds-range" min="10" max="90" step="2" value="${s.warmthPct}" data-tune-warmth />
    </div>`);const n=r.length?`<section class="ds-section"><div class="ds-sec-title">Scene Context</div>${r.join("")}</section>`:"",l=s.toast?`<div class="ds-toast" role="status">
        <span>${G(s.toast)}</span>
        ${s.canUndo?'<button type="button" class="ds-link-btn" data-ds-undo>Undo</button>':""}
        <button type="button" class="ds-link-btn" data-tune-scene-step="1">Next scene →</button>
      </div>`:"";return`
    <header class="ds-insp-head">
      <div class="ds-insp-eyebrow">
        <span>${G(s.areaTitle)}</span>
        <span>${s.sceneIndex+1} / ${s.sceneCount}</span>
      </div>
      <h2 id="live-tune-scene" class="ds-insp-title">${G(s.sceneLabel)}</h2>
      <div class="ds-insp-status is-${s.statusTone}">${G(s.statusLine)}</div>
    </header>
    <div class="ds-insp-scroll">
      ${o}
      ${i}
      ${n}
      <section class="ds-section">
        <label class="ds-sec-title" for="ds-note-input">What should change?</label>
        <textarea id="ds-note-input" class="ds-textarea" data-tune-scene-note rows="3" placeholder="Dictate or type feedback for this scene…">${G(s.noteDraft)}</textarea>
      </section>
      ${l}
    </div>
    <footer class="ds-insp-foot">
      <button type="button" class="ds-cta-primary" data-ds-record-decision>
        <span>${G(s.primaryCtaLabel)}</span>
        <kbd>⌘↵</kbd>
      </button>
      <div class="ds-foot-row">
        <button type="button" class="ds-cta-secondary" data-ds-add-note>Add note only</button>
        ${s.parkableItem?`<button type="button" class="ds-cta-vault" data-ds-park-active title="Unassign ${G(s.parkableItem.label)} & move to Freeform Visual Vault">Park in Vault</button>`:""}
      </div>
      <div class="ds-foot-hint">Saved for the agent. Current build stays unchanged.</div>
    </footer>
  `}function Sl(s){const e=[...s.items].sort((a,o)=>o.createdAtIso.localeCompare(a.createdAtIso)),t=e.length===0?'<div class="ds-empty-box">No items in the review queue yet. Record visual decisions, park effects in the Vault, or press <strong>F8</strong> for a pinned screenshot note.</div>':e.map(a=>{const o=a.directorReview,i=o?.kind??"note",r=i==="decision"?"DECISION":i==="vault_park"?"VAULT PARK":i==="vault_assign"?"VAULT ASSIGN":"F8 NOTE",n=o?o.sceneLabel:a.context.screenSummary,l=o?o.vaultItemLabel??o.lookLabel:a.categories.join(", ").toUpperCase()||"NOTE",c=s.thumbUrls.get(a.id),d=s.editingId===a.id;return`<article class="ds-q-card">
          <div class="ds-q-head">
            <span class="ds-q-badge is-${i}">${r}</span>
            <span class="ds-q-acts">
              ${o?.sceneId?`<button type="button" class="ds-mini-btn" data-ds-q-jump="${G(o.sceneId)}" title="Open scene">↗</button>`:""}
              <button type="button" class="ds-mini-btn" data-ds-q-edit="${G(a.id)}" title="Edit note">✎</button>
              <button type="button" class="ds-mini-btn" data-ds-q-del="${G(a.id)}" title="Delete">×</button>
            </span>
          </div>
          <div class="ds-q-body">
            ${c?`<img class="ds-q-thumb" src="${c}" alt="Screenshot for ${G(n)}" />`:""}
            <div class="ds-q-meta">
              <div class="ds-q-title">${G(n)}</div>
              <div class="ds-q-sub">${G(l)}</div>
              ${d?`<div class="ds-q-edit-wrap">
                    <textarea class="ds-textarea" rows="2" data-ds-q-input="${G(a.id)}">${G(a.comment)}</textarea>
                    <div class="ds-vault-acts">
                      <button type="button" class="ds-mini-btn is-primary" data-ds-q-save="${G(a.id)}">Save</button>
                      <button type="button" class="ds-mini-btn" data-ds-q-cancel="${G(a.id)}">Cancel</button>
                    </div>
                  </div>`:a.comment.trim()?`<div class="ds-q-comment">${G(a.comment.trim())}</div>`:""}
            </div>
          </div>
        </article>`}).join("");return`
    <header class="ds-insp-head ds-q-header">
      <div class="ds-insp-eyebrow">
        <span>UNIFIED REVIEW QUEUE</span>
        <button type="button" class="ds-mini-btn" data-ds-toggle-queue>Back</button>
      </div>
      <h2 id="live-tune-scene" class="ds-insp-title">${e.length} item${e.length===1?"":"s"} ready</h2>
    </header>
    <div class="ds-insp-scroll">${t}</div>
    <footer class="ds-insp-foot">
      ${s.statusBanner?`<div class="ds-q-status" role="status">${G(s.statusBanner)}</div>`:""}
      <button type="button" class="ds-cta-primary" data-ds-export-prompt ${e.length===0?"disabled":""}>
        Copy Prompt · ${e.length} item${e.length===1?"":"s"}
      </button>
      <div class="ds-foot-row">
        <button type="button" class="ds-cta-secondary" data-ds-export-zip ${e.length===0?"disabled":""}>Download .zip</button>
        ${s.workspaceAvailable?`<button type="button" class="ds-cta-secondary" data-ds-export-workspace ${e.length===0?"disabled":""}>Save to Workspace</button>`:""}
      </div>
      <div class="ds-foot-hint">Copying never clears or mutates your queue.</div>
    </footer>
  `}const Ml=new Map(Go.map(s=>[s.id,s])),kl=new Map(an.minigames.map(s=>[s.id,{instrumentCode:s.instrumentCode,physicalPrinciple:s.physicalPrinciple}])),Pl=["carina_rift_nebula","fomalhaut_glare_well","compact_binary_scale","tycho_echo_shell","einstein_cross_quasar"];function _l(s){const e={},t=[],a=[];for(const o of s){const i=Ml.get(o);if(!i)continue;const r=kl.get(i.minigameId),n=`proof_${i.id}`;e[i.id]="clean",t.push(n),a.push({id:n,targetId:i.id,instrumentCode:r?.instrumentCode??"OPT",title:i.label,principle:r?.physicalPrinciple??i.postScanEcho?.dossierFinding??i.description,snippet:i.postScanEcho?.dossierFinding??i.description,grade:"clean"})}return{decodedGrades:e,proofFragments:t,proofDossier:a}}class Cl{constructor(e){this.ui=e}haltAllSurfaces(){const e=this.ui.parts;e.timers.cancelAll(),e.dialogueFeed.clearReplyBeatTimer(),e.prologue.clearTimers(),e.sky.clearTimers(),e.comms.cancelProactiveTimer(),e.dreamCtl.clearTimers(),e.voice.stop(),e.instrument.isDiving=!1,e.instrument.activeTargetId=null,e.instrument.tearDown(),e.instrument.hideBrief(),e.minigameHost.setPaused(!1),e.r.showcase.setMinigameBackdropMode(null),e.r.showcase.setActive(!1);const t=e.root.querySelector("#minigame-overlay");t&&(t.classList.add("hidden"),delete t.dataset.minigameId),e.comms.closeSiblingComms(),e.comms.hideCommsToast();const a=e.root.querySelector("#comms-panel");a&&delete a.dataset.ltCommsKnot,e.root.querySelector("#future-panel")?.classList.add("hidden"),e.dreamCtl.hideOverseerPanel(),e.wakeupCanvas.setActive(!1),e.hibernationInterlude.hide(),e.endgameCinema.hide(),e.endingView.hide(),e.signalComposerView.close(),e.dreamWorld.setActive(!1),e.r.dream.setActive(!1)}applyEndgameState(e){const t=this.ui.parts,a=mi.shifts.flatMap(c=>c.requiredTargets),o=mi.shifts.filter(c=>c.shift<=5).flatMap(c=>c.requiredTargets),i=e==="cold_complete"?{humanity:22,maxHumanity:36,prunedPersonas:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],anomalyProgress:96,opticalFidelity:.96,primarySiblingH:76,secondarySiblingFound:!0,targetIds:Go.map(c=>c.id),endingId:"ending_cold_complete",variant:"cold_complete"}:e==="whole_incomplete"?{humanity:90,maxHumanity:90,prunedPersonas:[],anomalyProgress:56,opticalFidelity:.55,primarySiblingH:26,secondarySiblingFound:!1,targetIds:[...new Set([...o,"epoch_trajectory_seam"])],endingId:"ending_whole_incomplete",variant:"incomplete"}:{humanity:72,maxHumanity:72,prunedPersonas:["phantom_afternoon_stranger"],anomalyProgress:84,opticalFidelity:.72,primarySiblingH:48,secondarySiblingFound:!0,targetIds:[...new Set([...a,...Pl])],endingId:"ending_sweet_spot",variant:"warm_complete"},{decodedGrades:r,proofFragments:n,proofDossier:l}=_l(i.targetIds);return t.store.devPatch({shift:6,mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1,elapsedRealYears:27.5,scannedAnomalyIds:[...i.targetIds],decodedMinigameTargets:[...i.targetIds],decodedGrades:r,proofFragments:n,proofDossier:l,dreamPersonaCache:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],prunedPersonas:i.prunedPersonas,humanity:i.humanity,maxHumanity:i.maxHumanity,opticalFidelity:i.opticalFidelity,anomalyProgress:i.anomalyProgress,primarySiblingH:i.primarySiblingH,secondarySiblingFound:i.secondarySiblingFound,wavelengthNm:1460,composedSignal:null,endingId:i.endingId,endingVariant:i.variant}),i.endingId}jumpToScene(e,t={}){const a=dr(e);if(!a)return;const o=this.ui.parts;if(a.typeId==="overseer"&&a.briefingPhase&&o.store.getState().mode==="boot"&&o.bootView.getVisualMode()==="prologue_wakeup")return o.wakeupCanvas.setPhase(a.briefingPhase),o.voice.stop(),a;switch(this.haltAllSurfaces(),a.id){case"opening":return o.prologue.enterPrologueBreath(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),a;case"intake":return o.prologue.startPrologueAssistant(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),a;case"overseer_handoff":return o.root.querySelector("#optics-layer")?.classList.add("hidden"),o.root.querySelector("#dream-layer")?.classList.add("hidden"),o.r.optics.setAmbientDrift(!1),o.r.optics.setActive(!1),o.r.dream.setActive(!1),o.wakeupCanvas.setPhase("anim_handoff_static"),o.wakeupCanvas.setActive(!0),o.bootView.showHandoff(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),a;case"title":return o.prologue.enterTitleOverlay(!0),o.store.devPatch({mode:"boot",introStage:"title",activeTargetId:null,overseerAuditActive:!1}),a;case"overseer_audit":return o.r.optics.setAmbientDrift(!1),o.dreamWorld.setActive(!1),o.dreamCtl.setDreamSubmode("dialogue"),o.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null,activeDreamPersonaId:"phantom_spouse",overseerAuditActive:!0}),o.dreamCtl.startDreamDialogue("dream_shift1_audit"),o.dreamCtl.triggerOverseerInterrogation("overseer_interrogation"),o.voice.stop(),a;case"comms_future_echo":return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),o.comms.openFutureHumanityEcho(),o.voice.stop(),a}if(a.typeId==="overseer"&&a.briefingPhase)return o.root.querySelector("#optics-layer")?.classList.add("hidden"),o.root.querySelector("#dream-layer")?.classList.add("hidden"),o.r.optics.setAmbientDrift(!1),o.r.optics.setActive(!1),o.r.dream.setActive(!1),o.prologue.startPrologueWakeup(),o.wakeupCanvas.setPhase(t.briefingPhase??a.briefingPhase),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),a;if(a.typeId==="sky"){const i=t.shift??a.shift??o.store.getState().shift;return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",shift:i,activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),a}if(a.typeId==="comms"&&a.commsKnot){o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",shift:a.commsKnot==="shift2_wake"?2:1,activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer();const i=o.root.querySelector("#comms-panel");return i&&(i.classList.remove("hidden"),i.dataset.ltCommsKnot=a.commsKnot),o.root.querySelector(".stage")?.classList.add("is-comms-open"),o.comms.activeCommsSnapshot=o.comms.commsDialogue.startKnot(a.commsKnot),o.comms.updateCommsHeader(),o.comms.renderCommsDialogue(),o.voice.stop(),a}if(a.typeId==="dream_dialogue"&&a.personaId){const i=t.personaId??a.personaId,r=o.store.getState(),n=r.prunedPersonas.filter(p=>p!==i),l=!!t.pruned,c=l?[...n,i]:n;o.r.optics.setAmbientDrift(!1),o.dreamWorld.setActive(!1),o.dreamCtl.hideOverseerPanel(),o.dreamCtl.setDreamSubmode("dialogue"),o.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null,activeDreamPersonaId:i,prunedPersonas:c,overseerAuditActive:!1,lastAuditOutcome:"none"});const d=i==="phantom_spouse"||i==="phantom_younger_self",h=d?ui(Math.max(1,r.shift),i):i==="phantom_parent"?ui(Math.max(2,r.shift),i):"dream_shift1_audit";return o.dreamCtl.startDreamDialogue(h,!d&&i!=="phantom_parent"),o.r.dream.setState(r.humanity,l,!1,i,"base"),o.r.dream.triggerEntranceReveal?.(.9),o.voice.stop(),a}if(a.typeId==="dream_hub")return o.r.optics.setAmbientDrift(!1),o.dreamCtl.hideOverseerPanel(),o.dreamCtl.setDreamSubmode("cloud"),o.store.devPatch({mode:"dream_2d",introStage:"complete",shift:t.shift??a.shift??1,activeTargetId:null,overseerAuditActive:!1,lastAuditOutcome:"none"}),o.dreamCtl.lastDreamCloudConfigSig="",o.dreamCtl.configureDreamWorldFromState(o.store.getState()),o.dreamWorld.resetCamera(),o.dreamWorld.setActive(!0),o.r.dream.setActive(!1),a;if(a.typeId==="minigames"&&a.minigameId){const i=a.minigameId,r=o.r.optics.getAnomalySpecs().find(d=>d.minigameId===i)??o.r.optics.getAnomalySpecs()[0];if(!r)return a;o.r.optics.setAmbientDrift(!1),o.instrument.isDiving=!1,o.instrument.activeTargetId=r.id;const n=Ga(i);o.root.querySelector("#minigame-layer")?.classList.remove("hidden");const c=o.root.querySelector("#minigame-overlay");if(c){c.classList.remove("hidden"),c.dataset.minigameId=i;const d=c.querySelector("#mg-instrument-title");d&&(d.textContent=n.title)}return o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:r.id,overseerAuditActive:!1}),o.r.showcase.enterTarget(r,o.store.getState().opticalFidelity),o.instrument.withPullbackSuppressed(()=>{o.minigameHost.launch(r,i,void 0,{iterationIndex:r.preferredVariantIndex,briefingHoldMs:0})}),a}if(a.typeId==="cryo")return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),o.hibernationInterlude.play({yearsSlept:5.2,totalYearsElapsed:5.2,nextShift:2,nextTitle:"Dust Penetration",monthsLeft:20,humanity:o.store.getState().humanity,persist:!0}),a;if(a.typeId==="endgame"&&a.endingMode){switch(o.r.optics.setAmbientDrift(!1),a.endingMode){case"composer":{this.applyEndgameState("sweet_spot"),o.signalComposerView.open();break}case"cinema_warm":{const i=this.applyEndgameState("sweet_spot");o.store.recordEnding(i,"warm_complete"),o.endgameCinema.play({state:o.store.getState(),endingId:i,phase:"both",showDevControls:!0,onComplete:()=>o.endingView.show(o.store.getState(),i)});break}case"cinema_cold":{const i=this.applyEndgameState("cold_complete");o.store.recordEnding(i,"cold_complete"),o.endgameCinema.play({state:o.store.getState(),endingId:i,phase:"both",showDevControls:!0,onComplete:()=>o.endingView.show(o.store.getState(),i)});break}case"ending_sweet_spot":{const i=this.applyEndgameState("sweet_spot");o.store.recordEnding(i,"warm_complete"),o.endingView.show(o.store.getState(),i);break}case"ending_cold_complete":{const i=this.applyEndgameState("cold_complete");o.store.recordEnding(i,"cold_complete"),o.endingView.show(o.store.getState(),i);break}case"ending_whole_incomplete":{const i=this.applyEndgameState("whole_incomplete");o.store.recordEnding(i,"incomplete"),o.endingView.show(o.store.getState(),i);break}}return a}return a}jumpToArea(e,t={}){const a=Is(e)[0];if(a){if(e==="dream_dialogue"&&t.personaId){const o=Is(e).find(i=>i.personaId===t.personaId)??a;this.jumpToScene(o.id,t);return}this.jumpToScene(a.id,t)}}slewToSkyTarget(e){const t=this.ui.parts;t.r.optics.setAmbientDrift(!1),t.r.optics.slewToAnomaly(e)}setWarmth(e){const t=this.ui.parts,a=Math.max(10,Math.min(90,Math.round(e))),o=t.store.getState();if(t.store.devPatch({humanity:a,maxHumanity:Math.max(o.maxHumanity,a)}),t.minigameHost.isActive()&&t.instrument.withPullbackSuppressed(()=>t.minigameHost.updateSignalProfile(a,o.opticalFidelity)),o.mode==="dream_2d"&&t.dreamCtl.dreamSubmode==="dialogue"){const i=o.activeDreamPersonaId||"phantom_spouse";t.r.dream.setState(a,o.prunedPersonas.includes(i),o.overseerAuditActive,i,"base")}}setShift(e){const t=Math.max(1,Math.min(6,Math.round(e))),a=this.ui.parts;a.r.optics.setAmbientDrift(!1),a.store.devPatch({mode:"waking_3d",introStage:"complete",shift:t,activeTargetId:null,overseerAuditActive:!1}),a.comms.cancelProactiveTimer()}setBriefingPhase(e){const t=this.ui.parts;t.wakeupCanvas.setPhase(e),t.store.devPatch({mode:"boot"})}setDreamPersona(e,t){this.jumpToArea("dream_dialogue",{personaId:e,pruned:t})}}const{cos:Il,sin:Tl,PI:Al}=Math,_a=Al*2;new L(8835826);const hr={transparent:!0,depthWrite:!1,blending:Bt,toneMapped:!1};function Ko(){let s=1419;return()=>(s=1664525*s+1013904223>>>0)/4294967296}function Ua(s,e,t=0,a=0,o=0){return s.add(e),e.position.set(t,a,o),e}function zl(s,e,t,a){return Ua(s,new U(new Ae(e,t,8,192),a))}function Ll(s,e,t,a,o=0){const i=new $t({...hr,color:16764295,opacity:.8});return Ua(s,new Yt(pr(e,t,a,o),i))}function Dl(s,e,t,a,o,i,r,n,l=0,c=!0){const d=[];for(let f=0;f<t;f++){const m=new Xt,u=l+_a*f/t+r/2,v=_a/t-r,g=Math.min(r*.22,v*.13);m.absarc(0,0,o,u,u+v,!1),m.absarc(0,0,a,u+v-g,u+g,!0),m.closePath();const b=new Zt(m,{depth:i,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:Math.max(2,Math.ceil(v*16))}).translate(0,0,-i/2),y=b.index?b.toNonIndexed():b;y!==b&&b.dispose(),y.hasAttribute("normal")||y.computeVertexNormals();const w=y.getAttribute("position"),S=new ds(new Float32Array(w.count*2),2);for(let x=0;x<w.count;x++){const k=w.getX(x),M=w.getY(x);S.setXY(x,Math.hypot(k,M)*.68+w.getZ(x)*.42,Math.atan2(M,k)*5/_a)}d.push(y.setAttribute("uv",S))}const h=Zo(d);if(d.forEach(f=>f.dispose()),!h)throw new Error("Incompatible probe casting geometry");const p=Ua(s,new U(h,e));return p.receiveShadow=p.castShadow=c,p}const ia={attach:Ua,additive:hr,casting:Dl,ring:zl,vernier:Ll};function El(s){return new Be().setAttribute("position",new Ne(s,3))}function pr(s,e,t,a){const o=[];for(let i=0;i<e;i++){const r=i*_a/e,n=t*(i%10===0?1:i%5===0?.62:.28);for(const l of[s,s-n])o.push(l*Il(r),l*Tl(r),a)}return El(o)}new L(7329462);function Rl(s){return()=>{const e=new Set;s.traverse(t=>{if(t instanceof U||t instanceof Ls||t instanceof Ee||t instanceof No){e.add(t.geometry).add(t.material);for(const a of Object.values(t.material))a instanceof mn&&e.add(a)}}),e.forEach(t=>t.dispose()),s.removeFromParent().clear()}}const $l=`float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`;function Fl(){const s={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},e=new U(new W(2,2),new Oe({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${$l} varying vec2 p; uniform float time,cold,exposure,warmth;
      float stars(vec2 q,float threshold){
        vec2 cell=floor(q);
        vec2 d=(fract(q)-.18-.64*vec2(hash(cell+17.),hash(cell-8.)))/max(fwidth(q),vec2(.02));
        float r=dot(d,d),s=hash(cell);
        return smoothstep(threshold,1.,s)*(exp(-1.7*r)+.073*exp(-.12*r))*(.89+.11*sin(time*.45+s*1723.));
      }
      void main(){
        vec2 q=vec2(p.x,p.y-.29*p.x)*vec2(1.7,4.2);
        float fold=cloud(q*.61+time*.003); q.y+=1.8*fold-.92;
        float dust=cloud(q+fold*2.);
        float veil=exp(-abs(q.y)*.87)*pow(dust,2.)*(.25+cloud(q*4.3));
        vec3 hue=mix(vec3(.4,.126,.041),vec3(.027,.18,.27),cold)+warmth*vec3(.17,.064,.01);
        vec3 sky=vec3(.008,.009,.017)+hue*(veil+.059*exp(-dot(p,p)));
        sky+=mix(vec3(1.,.82,.61),vec3(.63,.87,1.),cold)*(stars(p*43.,.955)+.52*stars(p*98.,.974));
        // Keep one output level of dither through the fade, including sub-byte exposures.
        float jitter=(hash(gl_FragCoord.xy)-.5)*max(1./255.,.009*exposure);
        gl_FragColor=vec4(exposure>0.?exposure*sky+jitter:vec3(0.),1.);
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,dispose:Rl(e),update({t,cold:a,exposure:o=1,warmthBoost:i=0}){s.time.value=t,s.cold.value=a,s.exposure.value=Math.max(0,o),s.warmth.value=i}}}const{attach:Kt,additive:ql}=ia,Co={...ql,premultipliedAlpha:!0},hs=`
  uniform float time, power, zeiss, focus;
  uniform bool composite;
  float sq(float x){return x*x;}
  vec3 brass(){return mix(vec3(1.,.61,.26),vec3(.21,.74,1.),zeiss);}
  vec3 pearl(){return mix(vec3(1.,.89,.68),vec3(.72,.93,1.),zeiss);}
  vec4 glow(vec3 rgb){
    vec3 c=clamp(power*rgb,0.,1.);
    return vec4(c,composite?max(c.r,max(c.g,c.b)):0.);
  }
  float line(float d,float w){
    float px=max(.00001,.6*fwidth(d));
    return 1.-smoothstep(w-px,w+px,abs(d));
  }
  float tick(float x,float w){
    float px=max(.001,fwidth(x));
    return (1.-smoothstep(w-.55*px,w+.55*px,abs(fract(x+.5)-.5)))*(1.-smoothstep(.59,1.22,px));
  }
  vec3 studio(vec3 r){
    float key=exp(-sq(3.9*(r.x+.43*r.y+.31)));
    float strip=exp(-sq(16.*(r.y-.23*r.x-.38)));
    float rim=exp(-sq(6.*(r.z+.45)));
    return pearl()*(.09+.84*key+1.5*strip)+vec3(.49,.74,1.)*(rim+.11*(r.y+1.));
  }`,Va=`
  varying vec2 coord;
  varying vec3 P,N,V,localEye;
  void main(){
    P=position; coord=uv;
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    localEye=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*v;
  }`;function wi(s){return new Ps(s.map(([e,t])=>new rt(e,t)),224).rotateX(Math.PI/2)}function Bl(s,e){const t=new Oe({uniforms:e,vertexShader:Va,fragmentShader:`${hs}
      varying vec2 coord;
      varying vec3 P,N,V;
      void main(){
        float r=length(P.xy), z=P.z, a=coord.x;
        vec3 n=normalize(N), eye=normalize(V);
        float grip=smoothstep(3.43,3.49,r);
        float flute=a*180.;
        float detail=1.-smoothstep(.35,1.,fwidth(flute));
        vec3 tangent=normalize(cross(n,eye)+vec3(.00001));
        n=normalize(n+.34*grip*detail*sin(6.283185*flute)*tangent);
        vec3 flash=studio(reflect(-eye,n));
        float graze=sq(1.-abs(dot(n,eye)));
        float brush=.045*sin(382.*(r+z))/(1.+fwidth(r+z)*65.);
        float lip=max(line(r-2.758,.042),line(r-3.264,.038))*step(.74,z);
        float band=max(max(lip,line(z+.83,.057)),line(z-.42,.038));
        float scale=step(.8,z)*step(2.82,r)*step(r,3.19);
        vec3 alloy=mix(vec3(.12,.145,.19),mix(brass(),pearl(),.24),max(band,.18*scale));
        vec3 c=alloy*(.23+flash+brush)+pearl()*(graze*.19+.22*sq(flash.r));
        c*=1.-grip*(.26+.26*detail*cos(6.283185*flute));
        float ticks=max(tick(a*360.,.10)*smoothstep(3.03,3.09,r),tick(a*72.,.038)*step(2.96,r));
        ticks=max(ticks,tick(a*12.,.009)*step(2.87,r));
        float vernier=tick(a*132.,.07)*step(r,2.935)*step(abs(fract(a*12.+.5)-.5),.31);
        c=mix(c,pearl()*.96,max(ticks,vernier)*scale);
        c+=brass()*line(r-2.954,.004)*scale*.66;
        c+=pearl()*tick(a*4.,.004)*step(3.31,r)*step(.61,z);
        // Concentric tool marks and a recessed six-screw retaining plate on the reverse.
        float back=step(z,-1.31);
        float race=line(r-2.37,.13);
        vec2 seat=vec2(r-2.37,(fract(a*6.+.5)-.5)*2.48);
        float screw=length(seat);
        vec3 plate=c*(.48+.034*cos(r*162.)-.23*race);
        plate+=brass()*(.39*line(abs(r-2.37)-.13,.009)+.57*line(screw-.075,.012));
        plate+=pearl()*.26*line(screw,.061)*(1.-line(seat.x+.52*seat.y,.014));
        c=mix(c,plate,back);
        gl_FragColor=vec4(c*power,1.);
      }`}),a=wi([[0,-1.34],[2.67,-1.34],[2.73,-1.39],[2.91,-1.39],[3,-1.3],[3,-1.08],[3.25,-1.08],[3.31,-1.02],[3.31,-.9],[3.39,-.87],[3.39,-.79],[3.28,-.75],[3.28,-.64],[3.47,-.64],[3.54,-.58],[3.54,.19],[3.47,.26],[3.29,.26],[3.29,.35],[3.4,.4],[3.4,.45],[3.36,.51],[3.36,.65],[3.31,.71],[2.67,.71],[2.64,.67],[2.64,-1.16],[0,-1.16]]);Kt(s,new U(a,t));const o=wi([[2.65,.71],[3.26,.71],[3.3,.77],[3.3,.88],[3.26,.92],[3.22,.92],[3.18,.87],[3.18,.85],[2.82,.85],[2.8,.89],[2.79,.93],[2.74,.93],[2.705,.89],[2.705,.84],[2.65,.84],[2.62,.8],[2.62,.75],[2.65,.71]]);return Kt(s,new U(o,t))}function Ol(s,e){const t=new Oe({uniforms:e,side:mt,vertexShader:`
      uniform float focus;
      varying vec2 coord;
      varying vec3 V,N;
      void main(){
        // Concentrate the first row and column of vertices on the metal bevel.
        coord=max(vec2(0.),(uv-vec2(.052,.026))/vec2(.948,.974));
        float inner=1.81+.47*focus+.12*(coord.x-.38)*(coord.x-.38);
        float r=mix(inner,2.82,coord.y);
        float a=.706*coord.x+.76*(r-2.82)+.14*focus;
        vec2 radial=vec2(cos(a),sin(a));
        vec2 tangent=vec2(-radial.y,radial.x);
        vec2 bevel=1.-step(vec2(.001),coord);
        vec3 p=vec3(r*radial,.35-.11*coord.x-.04*coord.y-.012*max(bevel.x,bevel.y));
        mat4 m=modelViewMatrix*instanceMatrix;
        vec4 v=m*vec4(p,1.);
        V=-v.xyz;
        N=mat3(m)*vec3((.13-.6*bevel.x)*tangent+(.67*bevel.x-.61*bevel.y-.11)*radial,1.);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${hs}
      varying vec2 coord;
      varying vec3 V,N;
      void main(){
        vec3 n=normalize(N), eye=normalize(V);
        vec3 flash=studio(reflect(-eye,n));
        float d=min(coord.x,coord.y);
        float edge=line(d,.009);
        float occlusion=1.-smoothstep(.5,.75,coord.x)*.83;
        vec3 c=vec3(.041,.059,.093)+flash*(.10+.16*coord.y);
        c*=occlusion*(1.-.72*smoothstep(.55,1.,coord.y));
        c+=edge*(pearl()*.36+.38*flash)+vec3(.04,.33,.41)*exp(-coord.y*13.);
        gl_FragColor=vec4(c*power,1.);
      }`}),a=Kt(s,new ge(new W(1,1,16,24),t,12));for(let o=0;o<12;o++)a.setMatrixAt(o,new je().makeRotationZ(o*Math.PI/6));return a.boundingSphere=new un(new Q,3),a}function Wl(s,e){const t=Ko(),a=new Hi(Uint8Array.from({length:256*256*2},()=>t()*256),256,256,Gi);a.wrapS=a.wrapT=Uo,a.magFilter=kt,a.minFilter=Ni,a.generateMipmaps=a.needsUpdate=!0,Kt(s,new U(new Ye(2.66,160),new Oe({uniforms:{...e,grain:{value:a}},vertexShader:Va,fragmentShader:`${hs}
      varying vec3 P,localEye;
      uniform sampler2D grain;
      vec2 dust(vec2 p){return texture2D(grain,p/256.).rg-.5;}
      mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      vec2 gas(vec2 p){
        mat2 m=mat2(1.63,1.31,-1.31,1.63);
        vec2 f=.58*dust(p);
        p=m*p; f+=.32*dust(p+f);
        p=m*p; f+=.19*dust(p+f);
        p=m*p; f+=.11*dust(p);
        return f+.062*dust(m*p);
      }
      void main(){
        vec2 ray=normalize(localEye).xy;
        vec2 p=(P.xy+.79*ray)*.59;
        vec2 q=spin(-.49-time*.017)*p*vec2(.91,1.18);
        float r=length(q);
        vec2 curl=spin(1.8*r+.021*time)*q;
        vec2 flow=gas(curl*3.1+.083*time);
        vec2 hot=gas(9.*curl+2.6*flow+.58*ray-.057*time);
        vec2 cold=gas(17.*q-3.1*flow-.95*ray+.043*time);
        float ring=r-.685+.21*flow.x+.119*hot.y+.036*cold.x;
        float folds=ring+.05*hot.x-.042*cold.y+.052*q.x;
        float veil=exp(-sq(3.9*ring));
        float lace=exp(-abs(folds)*39.)+.68*exp(-abs(ring+.099)*52.);
        float jets=sq(.67+hot.y+.42*flow.y);
        vec3 c=vec3(.006,.011,.036)+vec3(.055,.058,.17)*sq(.63+cold.y);
        c+=mix(vec3(.73,.071,.055),vec3(1.,.51,.19),(1.-smoothstep(-.12,.07,ring)))
           *(.52*veil+.55*lace)*jets;
        float lagoon=r-.36+.118*flow.y+.092*hot.x;
        vec3 ion=mix(vec3(.012,.19,.44),vec3(.046,1.,.75),smoothstep(-.36,.34,flow.x+hot.y));
        c+=ion*(.52*exp(-sq(lagoon*3.8))+.43*exp(-abs(lagoon)*22.))*(.77+cold.x);
        c+=vec3(.42,.93,1.)*exp(-r*5.2)*(.61+.51*hot.y);
        c*=1.-.78*smoothstep(.15,.55,cold.y+.41*flow.x);
        c+=vec3(.91,.97,1.)*(1.8*exp(-r*118.)+.44*exp(-r*18.));
        c+=vec3(.36,.63,.94)*exp(-abs(q.y)*265.-abs(q.x)*9.);
        gl_FragColor=vec4(c*power*(1.-smoothstep(2.27,2.64,length(P.xy))),1.);
      }`})),0,0,-.64);const o=new Float32Array(530*3);for(let n=0;n<o.length;n+=3){const l=t()*Math.PI*2,c=2.45*Math.sqrt(t());o.set([c*Math.cos(l),c*Math.sin(l),t()*.78-.61],n)}const i=new Be().setAttribute("position",new ds(o,3)),r=Kt(s,new Ee(i,new Oe({...Co,uniforms:e,vertexShader:`uniform float time; float sq(float x){return x*x;}
      varying vec3 heat;
      void main(){
        float s=fract(123.54*position.z);
        vec3 p=position;
        float a=time*(.021+.019*p.z);
        p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
        p.z+=.027*sin(time*.27+18.*s);
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((37.+181.*sq(sq(s)))*length(modelViewMatrix[0].xyz)/-v.z,2.,18.);
        heat=mix(vec3(.49,.81,1.),vec3(1.,.78,.53),fract(s*97.))*(.39+1.6*s*s);
      }`,fragmentShader:`${hs}
      varying vec3 heat;
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float r=dot(p,p);
        float g=exp(-28.*r)+.16*exp(-4.*r)+.24*exp(-39.*min(p.x,p.y)-3.*r);
        gl_FragColor=glow(heat*g*(1.-smoothstep(.56,.94,r)));
      }`})));return r.renderOrder=2,a}function Hl(s,e){for(const t of[!1,!0]){const a=t?3.32:3.76,o=t?.78:.55,i=new _e(a,160,40,0,Math.PI*2,0,Math.asin(2.66/a)).rotateX(Math.PI/2).translate(0,0,o-Math.sqrt(a*a-2.66*2.66)),r=Kt(s,new U(i,new Oe({uniforms:e,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,defines:{PRIMARY:t?1:0},vertexShader:Va,fragmentShader:`${hs}
        varying vec3 P,N,V;
        void main(){
          vec3 n=normalize(N), eye=normalize(V);
          vec3 r=reflect(-eye,n);
          float angle=clamp(dot(n,eye),0.,1.);
          float edge=1.-angle;
          // Round-trip phase through MgF2 (n=1.38), sampled at 640, 535 and 450 nm.
          float path=2.*(315.+29.*P.y+53.*float(PRIMARY))*sqrt(1.38*1.38-1.+angle*angle);
          vec3 phase=.5+.5*cos(6.283185*path/vec3(640.,535.,450.));
          vec3 film=mix(vec3(.48,.16,1.),vec3(.09,.97,.66),phase.g);
          film=mix(film,vec3(1.,.68,.22),phase.r*(1.-phase.b));
          vec2 b=mat2(.93,.367,-.367,.93)*r.xy+vec2(.72,-.22);
          float pane=line(b.x,.086)*line(b.y,.43)*(1.-line(b.y-.19,.016));
          pane+=line(b.x-.124,.012)*line(b.y,.43);
          float key=pane*smoothstep(-.05,.21,r.z)*(.53+.81*b.y);
          float rim=exp(-sq((r.z+.42)*13.))*smoothstep(-.17,.92,r.x);
          float fresnel=.026+.91*sq(edge)*edge;
          vec3 c=film*(.025+fresnel*(.32+.81*rim)+.13*sq(edge));
          c+=mix(film,pearl(),.69)*(.38*key+.18*rim*edge);
          c+=vec3(.36,.63,1.)*.053*exp(-sq(3.*(r.x-.43*r.y-.38)));
          float alpha=clamp(.042+fresnel+.25*key,.0,1.);
          gl_FragColor=vec4(c*power,max(alpha,max(c.r,max(c.g,c.b))*power))*(PRIMARY==1?1.:.32);
        }`})));r.renderOrder=t?4:3}}function Gl(s,e){const t=Kt(s,new U(new bt(3.64,4.14,280),new Oe({...Co,side:mt,forceSinglePass:!0,uniforms:e,vertexShader:Va,fragmentShader:`${hs}
      varying vec3 P;
      void main(){
        float r=length(P.xy);
        float a=atan(P.y,P.x)/6.283185;
        float d=abs(fract(a*4.+.5)-.5);
        float arm=line(r-3.85,.007)*(1.-smoothstep(.24,.25,d));
        float bar=line(d-.245,.0019)*line(r-3.86,.068);
        float marks=tick(a*120.,.064)*line(r-3.947,.033)*step(d,.24);
        float zero=tick(a*4.,.0018)*line(r-3.876,.137);
        vec3 c=brass()*(arm*.62+marks*.49)+pearl()*(bar+zero)*.91;
        gl_FragColor=glow(c);
      }`})),0,0,.49),a=Kt(s,new U(new W(10.8,10.8),new Oe({...Co,uniforms:e,vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        float s=length(modelViewMatrix[0].xyz), depth=-v.z;
        v.z-=4.2*s;
        v.xy=(v.xy+p*s)*(-v.z/depth);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${hs}
      varying vec2 p;
      void main(){
        float r=length(p);
        if(r>=4.65) discard;
        vec3 tint=mix(vec3(.11,.38,.72),brass(),.5+.1*p.y);
        float halo=.23*exp(-abs(r-3.31)*3.)+.038*exp(-sq(r-3.4));
        gl_FragColor=glow(tint*halo*(1.-smoothstep(3.77,4.65,r)));
      }`})));return a.renderOrder=1,t}function Nl(){const s=new H,e={time:{value:0},power:{value:1},zeiss:{value:0},focus:{value:0},composite:{value:!1}},t=Bl(s,e),a=Ol(s,e),o=Wl(s,e);Hl(s,e);const i=Gl(s,e),r=new Set;return s.traverse(n=>{(n instanceof U||n instanceof Ee)&&r.add(n.geometry).add(n.material)}),{root:s,update({t:n,mode:l,voiceLevel:c,az:d,el:h,zeissTint:p=0,transparentComposite:f=!1,reducedMotion:m}){const u=l==="hibernation",v=l==="radio",g=m?0:n*(u?.13:l==="wake"?1.32:1),b=m?0:te.clamp(c,0,1);e.time.value=g,e.power.value=(u?.62:v?1.08:1)+.11*b,e.zeiss.value=te.clamp(p,0,1),e.focus.value=.18+.17*Math.sin(g*.49)+.64*b,e.composite.value=f,s.scale.setScalar(u?.68:v?.87:1),s.rotation.set(h+.13+.03*Math.sin(g*.18),d-.32+.063*Math.sin(g*.23),-.16,"YXZ"),t.rotation.z=.25*e.focus.value,i.rotation.z=.21+.044*Math.sin(g*.27)},dispose(){a.dispose(),o.dispose(),r.forEach(n=>n.dispose()),r.clear(),s.removeFromParent().clear()}}}const{sin:Fs,cos:Ul,PI:Vl}=Math,jl=`
  varying vec3 P,N,V;
  void main(){
    P=position;
    N=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    V=-p.xyz;
    gl_Position=projectionMatrix*p;
  }`,Yl=`
  uniform sampler2D grain;
  uniform float time, cold, pulse, flash, age;
  varying vec3 P,N,V;
  float sq(float x){return x*x;}
  float bell(float x){return exp(-x*x);}
  vec3 gold(){return mix(vec3(1.,.57,.19),vec3(.14,.66,1.),cold);}
  vec3 ivory(){return mix(vec3(1.,.91,.73),vec3(.74,.97,1.),cold);}
  vec2 field(vec2 p){return texture2D(grain,p/256.).rg-.5;}
  vec2 mist(vec2 p){
    mat2 m=mat2(1.71,1.26,-1.26,1.71);
    vec2 f=.58*field(p);
    p=m*p; f+=.31*field(p+f);
    p=m*p; f+=.18*field(p-f);
    return f+.09*field(m*p);
  }
  // Premultiplied source-over keeps the same coverage over either sky canvas.
  vec4 light(vec3 c,float density){
    c=clamp(c,0.,1.);
    return vec4(c,clamp(max(density,max(c.r,max(c.g,c.b))),0.,1.));
  }
  float line(float d,float w){
    float px=max(.0001,.62*fwidth(d));
    return 1.-smoothstep(w-px,w+px,abs(d));
  }`;function Xl(){const s=new H;let e=1419;const t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,a=new Hi(Uint8Array.from({length:256*256*2},()=>t()*256),256,256,Gi);a.wrapS=a.wrapT=Uo,a.magFilter=kt,a.minFilter=Ni,a.generateMipmaps=a.needsUpdate=!0;const o={grain:{value:a},time:{value:0},cold:{value:0},pulse:{value:0},flash:{value:0},age:{value:5}},i=new Set([a]);function r(c,d=!1,h=jl){const p=new Oe({uniforms:o,vertexShader:h,fragmentShader:Yl+c,transparent:d,premultipliedAlpha:!0,depthWrite:!d});return i.add(p),p}function n(c,d,h,p=0){i.add(d);const f=new U(d,h);return f.renderOrder=p,c.add(f),f}function l(c){let d,h=-1/0,p=!1;return{root:s,triggerFlare(){p=!0},update(f,m,u,v){(v||d!==void 0&&d>f)&&(h=-1/0),p&&!v&&(h=f),p=!1;const g=Math.min(5,f-h),b=d===void 0||d>f?1:f-d;d=v?void 0:f,o.time.value=v?0:f,o.cold.value=te.clamp(u,0,1),o.pulse.value=v?0:te.damp(o.pulse.value,te.clamp(m,0,1),10,b),o.age.value=g,o.flash.value=(.24+.76*te.smoothstep(g,0,.2))*Math.exp(-1.35*g)*(1-te.smoothstep(g,3,5)),c(o.time.value)},dispose(){i.forEach(f=>f.dispose()),i.clear(),s.removeFromParent().clear()}}}return{root:s,mesh:n,shader:r,rig:l,resources:i,random:t}}const Zl=`
  float plasma(vec2 p,float speed){
    vec2 eddy=mist(p*vec2(.81,.89)+vec2(speed,.07*time));
    p.y+=.57*eddy.x;
    vec2 f=mist(p*vec2(2.4,4.7)+vec2(1.7*speed,0.)+eddy);
    float lane=p.y+.058*f.x;
    float braid=field(vec2(p.x*5.+speed*3.,lane*62.)).x;
    float hot=.61+1.38*eddy.y+1.04*f.x+.49*braid;
    float phase=7.8*lane+1.3*eddy.y;
    float detail=1.-smoothstep(.75,2.4,fwidth(phase));
    return sq(max(0.,hot))+.47*mix(.24,bell(2.2*sin(phase)),detail);
  }
  vec3 radiance(float e){
    vec3 base=mix(vec3(1.,.39,.046),vec3(.047,.32,1.),cold);
    vec3 c=base*e+gold()*(.65*e*e)+ivory()*(.23*e*e*e);
    return 1.-exp(-c);
  }
  void main(){
    vec2 p=P.xy;
    float x=p.x, y=p.y;
    float r=length(p), side=x/max(r,.001);
    float edge=r-1.63;
    float shadow=1.-smoothstep(-.012,.012,edge);
    float beam=exp(-.62*side);
    float power=1.+.27*pulse+.78*flash;
    float upper=smoothstep(-.09,.09,y);
    float lean=.13+.022*sin(time*.096);
    // The projected half-height falls continuously into the flat disk wings.
    float b=2.86-.75*sq(x+.044);
    float lift=sqrt(.5*(b+sqrt(b*b+1.12)));
    float offset=mix(.89,1.,upper)*lift*(1.-smoothstep(1.63,3.8,abs(x)));
    float spread=lean+(.026+.087*upper)*min(1.,lift);
    float height=(abs(y)-offset)/spread;
    float orbit=length(vec2(x,height));
    float path=orbit-2.16;
    float farGate=smoothstep(-1.41,.03,height)*(1.-smoothstep(3.,5.12,orbit));
    float depth=exp(-.78*max(0.,path))*smoothstep(-.45,.09,path);
    float az=atan(x,max(.01,height));
    float plume=plasma(vec2(az*4.3+1.6*orbit,orbit*1.77),time*.48);
    float back=farGate*(.30+1.12*plume)*depth*mix(.68,1.04,upper);
    // Higher-order narrow echo just outside the capture radius.
    float echo=bell((edge-.125-.035*upper)*34.);
    float lensed=back+.154*echo*(.68+plume);
    float rim=line(edge,.009)*2.65+.74*exp(-abs(edge)*42.);
    float fog=exp(-abs(edge)*3.1)*.23+.085*bell((abs(y)-offset)*1.82);
    fog+=.19*bell(y*3.)*bell((abs(x)-2.5)*.84);
    float farLight=(lensed+fog)*(1.-shadow)+rim;
    // Near-side plasma sweeps across the lower chord of the black shadow.
    float h=(-y-.105*bell(.55*x))/lean;
    float radius=length(vec2(x,h));
    float d=radius-2.13;
    float theta=atan(x,max(.02,h));
    float strand=plasma(vec2(theta*4.-radius*1.89,radius*1.47),-.76*time);
    float veil=smoothstep(-.47,.16,h)*(1.-smoothstep(3.2,5.08,radius));
    float band=smoothstep(-.16,.04,d)*exp(-.95*max(0.,d));
    float front=veil*band*(.56+1.25*strand);
    float flare=exp(-abs(y+.37)*7.-sq(x*.26))*.31*smoothstep(.04,.31,-y);
    float bridge=bell((abs(x)-2.36)*2.1)*bell(y*4.);
    front+=bridge*(.28+.28*strand);
    float doppler=exp(-.66*x/max(radius,1.));
    float energy=farLight*beam+(front+flare)*doppler;
    vec3 c=radiance(energy*power);
    c+=gold()*.081*exp(-abs(y+.33)*3.3)*bell(x*.28)*smoothstep(.08,.26,-y);
    c+=ivory()*.135*bell((y+.35)*26.)*bell(x*.28);
    // Expanding phase fronts share the capture radius as their origin.
    float wave=edge-1.46*age;
    float metric=line(wave,.007)+.63*line(wave+.24,.006)+.31*line(wave+.49,.005);
    float envelope=smoothstep(.02,.24,edge)*(1.-smoothstep(2.,3.2,edge));
    c+=ivory()*metric*envelope*(.39+.22*sin(14.*r-time*2.+side*6.));
    float fade=1.-smoothstep(4.14,5.07,r);
    gl_FragColor=light(c,shadow+.63*front+.4*back)*fade;
  }`,Kl=`
  void main(){
    vec3 n=normalize(N), eye=normalize(V), ref=reflect(-eye,n);
    float brush=.066*sin(P.y*246.)/(1.+60.*fwidth(P.y));
    float key=bell(3.1*(ref.x+.54*ref.y+.26));
    float strip=bell(11.*(ref.y-.28*ref.x-.36));
    float rim=sq(1.-clamp(dot(n,eye),0.,1.));
    vec3 brass=mix(vec3(.94,.61,.23),vec3(.71,.61,.43),cold);
    vec3 c=brass*(.16+.75*key+brush+.47*rim)+ivory()*(1.17*strip+.36*rim);
    gl_FragColor=vec4(c,1.);
  }`;function Ql(s,{mesh:e,shader:t}){const a=new H;s.add(a);const o=t(Kl),i=[[0,.13],[.12,.14],[.145,.17],[.13,.205],[.055,.23],[.043,.31],[.075,.33],[.069,.36],[.024,.374],[.009,.61],[0,.625]];for(const r of[-1,1]){const n=new Ps(i.map(([l,c])=>new rt(l,c)),40);e(a,n,o).rotation.z=r>0?0:Vl}return e(a,new Ae(.298,.015,8,96),o).rotation.y=.54,e(a,new Ae(.244,.011,8,96),o).rotation.x=1.18,e(a,new Ke(.2),t(`
    void main(){
      vec3 n=normalize(N), eye=normalize(V);
      vec3 ray=refract(-eye,n,.67);
      float edge=1.-abs(dot(n,eye));
      float glint=bell((ray.y+.36*ray.x+.21)*12.);
      float spark=bell(length(P.xy+.21*ray.xy)*15.);
      vec3 c=mix(vec3(.08,.38,.55),ivory(),glint)*(.5+edge);
      c+=ivory()*spark*(1.6+pulse+flash);
      gl_FragColor=light(c,.47+.51*edge);
    }`,!0),3).scale.y=1.39,e(a,new Ye(.81,64),t(`
    void main(){
      float r=length(P.xy);
      float e=.45*exp(-r*6.)+.34*exp(-min(abs(P.x),abs(P.y))*71.-r*4.);
      gl_FragColor=light(ivory()*e*(1.+pulse+flash*3.),0.)*(1.-smoothstep(.5,.8,r));
    }`,!0),4).position.z=.16,a}function Jl(){const s=Xl(),{root:e,mesh:t,shader:a,rig:o}=s,i=new H;e.add(i),t(i,new Ye(5.1,192),a(Zl,!0),1);const r=Ql(i,s);return o(n=>{i.rotation.z=.218+.027*Fs(n*.14);const l=1.02-n*.087;r.position.set(3.72*Ul(l),-1.35*Fs(l),3.46*Fs(l)),r.rotation.set(.24,.38*Fs(.53*n),-.54+n*.14),r.renderOrder=Fs(l)<0?-1:2})}class ec{constructor(e,t){this.getAudioEnergy=t,this.container=e,this.renderer=new Oa({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=fn,this.renderer.toneMapping=Wa,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",cursor:"grab"}),this.container.appendChild(this.renderer.domElement),this.scene.add(new Vo(16772825,5659768,.92)),this.keyLight=new is(16772041,4.4),this.keyLight.position.set(4,6,4.5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.scene.add(this.keyLight);const a=new is(16760954,6.4);a.position.set(-5,1.2,-4),this.scene.add(a);const o=new is(16751690,2.6);o.position.set(3,-2.2,-4),this.scene.add(o),this.backdrop=Fl(),this.nebulaEye=Nl(),this.gargantuaTidal=Jl(),this.scene.add(this.backdrop.mesh,this.nebulaEye.root,this.gargantuaTidal.root),this.scene.traverse(i=>{i instanceof U&&i.castShadow&&!i.customDepthMaterial&&(i.customDepthMaterial=this.shadowDepth)}),this.bindEvents(),this.resize()}container;renderer;scene=new Ut;camera=new Ha(34,16/9,.2,120);keyLight;shadowDepth=new vn({depthPacking:gn});lastW=0;lastH=0;lastDpr=0;backdrop;nebulaEye;gargantuaTidal;config={subject:"gargantua_tidal",mode:"hibernation",transparentBg:!0,frameAlignment:"center",zeissTint:.85};voicePulseEnabled=!0;dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;rafId=0;lastMs=0;worldTime=0;timeScale=1;liveAudio=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};configure(e,t=!1){this.config={...e},this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!e.transparentBg,this.renderer.setClearColor(0,e.transparentBg?0:1)}setTimeScale(e){this.timeScale=Number.isNaN(e)?1:te.clamp(e,0,3)}getTimeScale(){return this.timeScale}setOrbit(e,t){this.turn=e,this.tilt=t}setVoicePulseEnabled(e){this.voicePulseEnabled=e}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const e=this.worldTime,t=Math.max(0,Math.sin(e*1.15)*.65+.35),a=.5+.5*Math.sin(e*9.4+Math.sin(e*3.1)*1.4);return t*a*.78}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(!0),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onPointerUpBound()))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),o=Math.min(window.devicePixelRatio||1,2);t===this.lastW&&a===this.lastH&&o===this.lastDpr||(this.lastW=t,this.lastH=a,this.lastDpr=o,this.renderer.setDrawingBufferSize(t,a,o),this.camera.aspect=t/a,this.camera.updateProjectionMatrix())}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active||(this.mouseX=e.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=e.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const t=e.clientX-this.dragLastX,a=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.turn+=t*.0075,this.tilt+=a*.0075}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e;const a=t*this.timeScale;this.worldTime+=a;const o=1-Math.exp(-5*t);this.az+=(this.turn+this.mouseX*.16-this.az)*o,this.el+=(this.tilt+this.mouseY*.12-this.el)*o;const{subject:i,mode:r,frameAlignment:n="right",zeissTint:l=0,transparentBg:c=!1}=this.config;if(this.getAudioEnergy&&a>0){const m=this.getAudioEnergy();if(!this.active||this.disposed)return;const u=Number.isFinite(m)?te.clamp(m,0,1):0;this.liveAudio+=(u-this.liveAudio)*(1-Math.exp(-10*t))}const d=Math.min(1,this.getSimulatedVoiceLevel()+this.liveAudio*.55),h=1-Math.exp(-5*a),p=r==="hibernation"?.72:r==="radio"?.94:.98;this.curZoom+=(p-this.curZoom)*h,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const f=n==="left"?.37:n==="right"?i==="glass_nebula_eye"?-.46:-.4:0;this.camera.projectionMatrix.elements[8]=f,this.nebulaEye.root.visible=i==="glass_nebula_eye",this.gargantuaTidal.root.visible=i==="gargantua_tidal",i==="glass_nebula_eye"?this.nebulaEye.update({t:this.worldTime,mode:r,voiceLevel:d,az:this.az,el:this.el,zeissTint:l,transparentComposite:c,reducedMotion:!1}):i==="gargantua_tidal"&&(this.gargantuaTidal.root.rotation.set(this.el*.22,this.az*.42,0),this.gargantuaTidal.update(this.worldTime,d,l,!1)),this.backdrop.mesh.visible&&this.backdrop.update({t:this.worldTime,cold:l*.72,exposure:r==="hibernation"?.42:1,warmthBoost:0}),this.renderer.render(this.scene,this.camera)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.keyLight.dispose(),this.shadowDepth.dispose(),this.backdrop.dispose(),this.nebulaEye.dispose(),this.gargantuaTidal.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}}const{sin:ot,cos:it,PI:Io}=Math,To=2*Io,La=[-1,1],Ao=`
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.47,.78,1.),vec3(1.,.51,.123),heat);`,tc=`
  ${Ao}
  vec3 d=ray/max(length(ray),.00001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*132.,cell=floor(grid);
  vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+15.),hash(cell-8.));
  float stars=exp(-dot(delta,delta)*103.)*smoothstep(.81,1.,hash(cell));
  vec3 c=vec3(.003,.005,.028)+vec3(.76,.87,1.)*stars;
  vec2 q=dome*5.2+t*vec2(.004,-.002);
  q+=.78*vec2(n(q),n(q+19.));
  float cloud=.56*n(q)+.26*n(q*2.7)+.13*n(q*6.4)+.05*n(q*15.);`,sc=s=>`
  vec3 ember=mix(vec3(.08,.27,.87),vec3(.99,.109,.009),heat);
  float breath=sin(t*.19);
  float belt=y-.59+.17*d.z+.06*d.x+.018*breath;
  float curl=belt+.19*(cloud-.5);
  float smoke=exp(-abs(curl)*9.)*cloud*cloud;
  float floss=abs(curl+.025*sin(63.*curl+11.*cloud+t*.12));
  c+=mix(vec3(.02,.05,.22),vec3(.12,.019,.19),heat)*cloud;
  c+=ember*(1.9*smoke+.27*exp(-abs(curl+.056)*39.));
  c+=gold*((.41+.1*breath)*exp(-floss*67.)+smoke*.58);
  c+=(gold*.94+ember*.73)*exp(-y*9.)*(.46+cloud);
  vec3 axis=vec3(${s?"0.,.26":".054,.33"},-1.);
  vec3 off=d-axis/max(.0001,length(axis));
  float r=length(off),rim=abs(r-.087);
  float flare=n(off.xy/max(.0001,r)*16.+.025*t);
  c+=gold*(.72+.57*flare)*exp(-rim*17.);
  c=mix(vec3(.009,.004,.022),c,smoothstep(.083,.088,r));
  c+=mix(gold,vec3(1.),.3)*2.1*exp(-rim*390.);`;function ac(s,e){if(s!=="solaris_mirror_atoll")return;const t={color:7418925,density:.019,background:723233,sunPosition:[-8,11,-7],sunColor:16763539,sunIntensity:2.8,hemiSky:13287935,hemiGround:5448244,hemiIntensity:1.1,waterTint:new L,waterGlow:new L},a=tc+sc(e)+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);";function o(i){ic(i);const n=[[i.gold.color,11332351,16757831],[i.brass.color,11915242,16166227],[i.brass.emissive,1254201,4791556],[i.basalt.color,2636113,2562344],[i.stone.color,5268102,5781302],[t.waterTint,8627403,10643029],[t.waterGlow,464439,1772822]].map(([h,p,f])=>[h,new L(p),new L(f)]),l=new L,c=new L(10472703),d=new L(16763539);return h=>{const p=te.smoothstep(h,.28,.9);for(const[f,m,u]of n)f.lerpColors(m,u,p);i.gold.color.multiplyScalar(2.6),t.sunColor=l.lerpColors(c,d,p).getHex(),t.sunIntensity=2.1+.7*p,t.hemiIntensity=1.32-.22*p}}return{fog:t,sky:a,build:o}}function oc(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(const[a,o,i]of[[8,15,1.08],[12,36,1.02]])for(let r=0;r<a;r++){const n=(r+(a===12?.5:0))*To/a;e.push({x:o*ot(n),z:o*it(n),yaw:n,size:i})}else{for(let a=0;a<8;a++){const o=a*8-7,r=s.stairs&&Math.abs(o-16)<9?15.8:9.5+1.1*it(o*.19);for(const n of La){const l=t.curveFn(o)+n*r;e.push({x:l,z:o,yaw:n*(.33+.14*ot(a)),size:1+.12*it(a)})}}for(const a of[-14,55])e.push({x:0,z:a,yaw:0,size:1.72})}return e}function ic(s){const e=oc(s),t=new H,a=new H,{put:o,spin:i,brass:r,gold:n,repeat:l}=s,c=new nt({color:2166553,roughness:.21,metalness:.46}),d=s.shader(`
    ${Ao}
    float ribs=.78+.22*sin(v.y*79.);
    float core=1.-smoothstep(.05,.49,abs(v.y-.5));
    vec3 silk=mix(vec3(.18,.42,1.),vec3(1.,.075,.012),heat);
    vec3 c=mix(silk,gold*2.7,core*core)*ribs*(1.25+.1*sin(t*1.4+p.x));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","solid"),h=s.shader(`
    ${Ao}
    gl_FragColor=vec4(gold,exp(-length(v-.5)*8.)*.47*exp(-.027*dist));`,"p=(instanceMatrix*vec4(0.,-1.99,0.,1.)).xyz+transpose(mat3(viewMatrix))*p*length(instanceMatrix[0].xyz);");h.side=Ue;for(const m of La){const u=m*3.46;i(t,c,u,0,0,[[.44,0],[.44,.52],[.35,.67],[.256,7.23]],14);for(const[v,g,b]of[[.42,.47,.21],[.81,.37,.075],[5.3,.32,.13],[6.88,.41,.19]])o(t,r,new V(g,g,b,14),u,v,0),o(t,n,new V(g,g,.032,14),u,v+b*.5,0);o(t,r,new J(.13,.74,.62),m*3.94,5.63,0)}o(t,c,new J(8.76,.41,.5),0,5.7,0),o(t,r,new J(8.77,.066,.52),0,5.53,0),o(t,r,new J(.87,1.3,.36),0,6.42,0),o(t,c,new J(.73,1.15,.39),0,6.42,0);for(const m of La)s.ring(t,n,.224,.024,0,6.42,.207*m);for(const[m,u,v,g]of[[r,7.12,.18,.77],[c,7.41,.4,1.08],[n,7.64,.06,1.1]]){const b=new J(10.5,v,g,24),y=b.attributes.position;for(let w=0;w<y.count;w++)y.setY(w,y.getY(w)+.77*(y.getX(w)/5.25)**4);b.computeVertexNormals(),o(t,m,b,0,u,0)}const p=s.walkBounds.kind==="hub",f=(m,u)=>(p?1.68:.92)+.16*ot(.29*u+m);l(s,t,e.length,(m,u,v)=>{const{x:g,z:b,yaw:y,size:w}=e[u];m.position.set(g,f(u,v),b),m.rotation.y=y,m.scale.setScalar(w)}),o(a,r,new V(.019,.019,1.29,6),0,-.64,0),i(a,r,0,-1.34,0,[[.03,.28],[.15,.24],[.19,.08],[.25,0],[.25,-.052],[.12,-.06]],12),i(a,d,0,-1.99,0,[[.21,-.57],[.36,-.39],[.41,0],[.36,.39],[.21,.57]],14);for(const m of[-1.4,-2.58])o(a,c,new V(.24,.24,.1,12),0,m,0);o(a,n,new Ke(.096),0,-2.72,0);for(const m of[-1,0,1])o(a,d,new V(.014,.034,.59,5),.05*m,-3.06,0).rotation.z=m*.063;o(a,h,new W(5,5)),l(s,a,e.length*2,(m,u,v)=>{const g=u>>1,{x:b,z:y,yaw:w,size:S}=e[g],x=(u%2?1:-1)*2.26*S;m.position.set(b+x*it(w),f(g,v)+5.5*S,y-x*ot(w)),m.rotation.set(.07*it(v*.81+g),w,.14*ot(.97*v+u),"YXZ"),m.scale.setScalar(p?.78*S:S)}),rc(s,e)}function rc(s,e){const{put:t,brass:a,gold:o,basalt:i,repeat:r,walkBounds:n}=s,l=new H,c=new H,d=new nt({color:8623432,emissive:1516553,flatShading:!0});for(let f=0;f<7;f++){const m=f*Io/3,u=f?.41:.67,v=f?.59+.87*s.rand():1.57,g=f?1.01*it(m):0,b=f?1.01*ot(m):0,y=f?-.28*s.rand():0;t(l,i,new V(u,.13,v,6),g,y-v/2,b),t(l,d,new V(.89*u,u,.1,6),g,y+.05,b),t(l,a,new V(u,.98*u,.045,6),g,y-.041,b)}const h=[],p=[];for(const{x:f,z:m,yaw:u,size:v}of e)for(const g of La){const b=3.46*g*v;h.push({x:f+b*it(u),z:m-b*ot(u),yaw:u,size:v*.89})}for(let f=0;f<16;f++){const m=n.kind==="hub",u=f%2?1:-1,v=m?f*To/16:u*(1.16+.28*it(f)),g=m?39*ot(v):u*(20+4*s.rand()),b=m?39*it(v):(f>>1)*9-10;(f%2||!m)&&p.push({x:g,z:b,yaw:v,size:.8+.65*s.rand()});for(let y=0;y<5;y++)h.push({x:g+6*s.rand()-3,z:b+6*s.rand()-3,yaw:y,size:.4+1.6*s.rand()})}r(s,l,h.length,(f,m,u)=>{const{x:v,z:g,yaw:b,size:y}=h[m],w=m<2*e.length?(n.kind==="hub"?1.1:.46)+.14*ot(.29*u+(m>>1)):1.8+1.6*it(m)+.29*ot(m+.3*u);f.position.set(v,w,g),f.rotation.y=b,f.scale.set(y,y*(1.3+.59*ot(m)),y)}),s.ring(c,a,3.8,.127),s.ring(c,o,3.57,.038),s.ring(c,o,4.2,.026,0,0,0,1.42*Io);for(let f=0;f<24;f++){const m=f*To/24;t(c,f%3?a:o,new Ke(.11),3.98*ot(m),3.98*it(m),0).scale.setScalar(f%3?.6:1.5)}r(s,c,p.length,(f,m,u)=>{const{x:v,z:g,yaw:b,size:y}=p[m];f.position.set(v,8.5+y*2+2*ot(m)+.52*it(.21*u+m),g),f.rotation.set(.21*it(m+u*.1),b,.083*u+m,"YXZ"),f.scale.setScalar(y)})}const{PI:Je,sin:lt,cos:Ft}=Math,Ca=Je*2,Ts=[-1,1],Qs="p=(instanceMatrix*vec4(p,1.)).xyz;",ja=`
  float heat=smoothstep(.28,.90,H);
  vec3 honey=mix(vec3(.44,.8,1.),vec3(1.,.51,.115),heat);
  vec3 mint=mix(vec3(.035,.46,1.),vec3(.029,1.,.57),heat);
  vec3 orchid=mix(vec3(.19,.084,.73),vec3(.94,.052,.45),heat);`,nc=`
  ${ja}
  vec3 d=ray/max(length(ray),.0001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*114.,cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell+4.),hash(cell-13.));
  float stars=smoothstep(.78,1.,hash(cell))*exp(-dot(delta,delta)*95.);
  vec2 q=dome*5.+vec2(.004*t,0.);
  float cloud=.61*n(q)+.26*n(2.6*q)+.13*n(7.7*q);`,lc=s=>`
  float belt=abs(y-.44+.21*d.x+.5*(cloud-.5));
  vec3 c=vec3(.002,.006,.029)+mint*(.06*cloud+.11*exp(-y*6.));
  c+=orchid*(.02+.31*cloud*cloud)*exp(-belt*6.);
  c+=mix(honey,mint,cloud)*stars*(.39+4.*exp(-belt*9.));
  vec3 axis=normalize(vec3(${s?"-.027,.27":".042,.32"},-1.));
  vec3 offset=d-axis;
  float r=length(offset),rim=abs(r-.094);
  float corona=n(13.*offset.xy/max(.001,r)+.026*t);
  c+=orchid*.39*exp(-rim*8.)+mint*(.44+corona)*exp(-rim*27.);
  c*=.23+.77*smoothstep(.088,.095,r);
  c+=honey*(.7+1.6*corona)*exp(-rim*471.)+mint*.24*exp(-abs(r-.124)*620.);`,cc=s=>`
  vec3 slate=mix(vec3(.045,.078,.152),vec3(.006,.026,.097),heat);
  vec3 clay=mix(vec3(.4,.55,.72),vec3(1.,.265,.057),heat);
  vec3 c=mix(slate,clay,exp(-y*4.6)*(.74+.52*cloud));
  c+=honey*(.85+.22*cloud)*exp(-abs(y-.126)*12.-abs(d.x+.44)*2.);
  // A vanishing point projects a broken fan of celestial construction lines.
  vec2 map=(dome-vec2(-.42,-.8))*vec2(8.,4.);
  vec2 net=vec2(map.x/max(.35,map.y+2.)*4.,log(max(.35,map.y+2.))*6.);
  vec2 edge=abs(fract(net+.5)-.5)/max(fwidth(net),vec2(.0001));
  float lines=exp(-min(edge.x,edge.y)*2.)*.18+exp(-length(edge)*.49);
  c+=honey*(.4*stars+lines*smoothstep(.27,.75,y)*cloud);
  for(int i=0;i<2;i++){
    vec3 axis=i==0?vec3(${s?"-.043,.407":".1,.343"},-1.):vec3(${s?".068,.346":".208,.412"},-1.);
    vec3 off=(d-axis/max(.0001,length(axis)))*(i==0?1.12:1.75);
    float disc=1.-smoothstep(.072,.075,length(off));
    float cut=smoothstep(.074,.077,length(off-vec3(.026,.017,0.)));
    c+=mix(honey,vec3(1.),.67)*(disc*cut*2.35+.19*exp(-length(off)*10.));
  }`;function dc(s,e){const t=s==="mycelium_star_forest";if(!t&&s!=="sunken_aqueduct_escher")return;const a={color:t?1066066:12806724,density:t?.022:.017,background:461601,sunPosition:t?[-6,14,-9]:[-15,6,5],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=nc+(t?lc(e):cc(e))+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.11,y)),1.);",i=new L;function r(n){t?pc(n):fc(n);const l=new L,c=new L,d=new L,p=[[i,t?1586009:6584210,a.color],[l,11324159,t?11141091:16759924],[c,10140654,t?8448255:10332651],[d,2699611,t?6893664:11158833],[n.stone.color,8952238,t?5854587:15842952],[n.basalt.color,2701130,t?1778999:6766403],[n.brass.color,12047087,16758357],[n.brass.emissive,1124163,4793092],[n.gold.color,11135999,t?16764275:16755525],[a.waterTint,9022424,t?8771532:15311989],[a.waterGlow,529968,t?202277:2560284]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=te.smoothstep(f,.28,.9);for(const[u,v,g]of p)u.lerpColors(v,g,m);n.gold.color.multiplyScalar(2.7),a.sunColor=l.getHex(),a.hemiSky=c.getHex(),a.hemiGround=d.getHex(),a.sunIntensity=2.1+(t?.22:2.4)*m,a.hemiIntensity=1.36-.33*m}}return{sky:o,fog:a,haze:i,build:r}}function rs(s,e,t,a){s.batch(e);const o=new _s,i=Array.from({length:t},(r,n)=>(a(o,n),o.updateMatrix(),o.matrix.clone()));for(const r of e.children)if(r instanceof U){const n=new ge(r.geometry,r.material,t);i.forEach((l,c)=>n.setMatrixAt(c,l)),s.root.add(n)}}function hc(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(let a=0;a<4;a++){const o=a*Je/2;for(const[i,r]of[[9.25,10],[8.8,21],[-9.5,25],[17,18],[13,36],[-11,38],[31,29]])e.push({x:i*Ft(o)+r*lt(o),z:r*Ft(o)-i*lt(o),yaw:o+a+i,size:.86+.42*s.rand()})}else for(let a=0;a<10;a++)for(const o of Ts){const i=8*a-13+o*1.6,n=s.stairs&&Math.abs(i-16)<9?14*o:t.curveFn(i)+o*(7.8+s.rand()*2);e.push({x:n,z:i,yaw:a+o,size:.87+.42*s.rand()}),a%2&&e.push({x:o*22,z:i-4,yaw:a,size:1.32})}return e}const Da=`
  ${ja}
  vec3 eye=cameraPosition-p;
  vec3 face=cross(dFdx(p),dFdy(p));
  float facing=abs(dot(face/max(1.e-10,length(face)),eye/max(.0001,length(eye))));
  float rim=1.-clamp(facing,0.,1.);
  float wave=.5+.5*sin(p.y*1.46+p.z*.34+p.x*.47-t*.87);
  vec3 tissue=mix(mint,orchid,smoothstep(-.7,.85,sin(p.x*.22+p.z*.16+p.y*.41)));
  float mist=exp(-dist*dist*.00044);`;function pc(s){const e=hc(s),t=new H,a=new H,o=s.shader(Da+`
    float r=1.-v.y;
    float a=v.x*6.2831853;
    float phase=64.*a+2.*sin(13.*a+v.y*9.)+5.*sin(v.y*7.+a);
    float branch=abs(cos(phase*.5))-.31*max(0.,sin(v.y*16.+a));
    float vein=exp(-abs(branch)*13.)*(1.-smoothstep(.65,3.,fwidth(phase)));
    float pulse=.57+.43*sin(v.y*15.+t*.88+sin(a*6.)*1.4);
    float lip=exp(-v.y*61.);
    vec2 cell=vec2(109.*v.x,23.*v.y);
    float pearl=exp(-dot(fract(cell)-.5,fract(cell)-.5)*50.)*step(.81,hash(floor(cell)));
    vec3 c=tissue*(.095+rim*.27+.15*wave+vein*(.27+pulse)*r);
    c+=mix(honey,mint,.52)*(lip*1.92+1.2*pearl+.34*rim*rim+.58*exp(-r*9.));
    gl_FragColor=vec4(mix(haze,c,mist),.72+.24*rim);`,Qs,"alpha");o.forceSinglePass=!0;const i=s.spin(t,o,0,0,0,[[5.8,0],[5.62,.39],[5.24,.91],[4.7,1.43],[3.96,1.87],[3.15,2.18],[2.25,2.44],[1.3,2.81],[.62,3.04],[0,3.13]],128).geometry,r=i.attributes.position,n=i.attributes.uv;for(let m=0;m<r.count;m++){const u=n.getX(m)*Ca,v=1-n.getY(m),g=1+v*(.055*lt(5*u)+.038*lt(9*u));r.setXYZ(m,r.getX(m)*g,r.getY(m)+v*(.25*lt(5*u)+.085*Ft(32*u)),r.getZ(m)*g)}const l=e.map((m,u)=>6.1+11.5*((u*.618034+.18)%1));rs(s,t,e.length,(m,u)=>{const{x:v,z:g,yaw:b,size:y}=e[u];m.position.set(v,l[u],g),m.scale.setScalar(y),m.rotation.y=b});const c=s.shader(Da+`
    float flute=.5+.5*sin(v.x*81.6814+sin(v.y*17.+p.x)*1.6);
    float sap=exp(-flute*16.)*(.04+.35*wave);
    vec3 c=vec3(.006,.012,.034)+tissue*(sap+.14*rim*rim+.31*exp(-abs(v.y-.91)*19.));
    gl_FragColor=vec4(mix(haze,c,mist),1.);`,Qs,"solid"),d=new H,h=Array.from({length:36},(m,u)=>{const v=u/35;return[.45+1.12*Math.exp(-v*12)+1.08*Math.exp((v-1)*11),v]}),f=s.spin(d,c,0,0,0,h,24).geometry.attributes.position;for(let m=0;m<f.count;m++){const u=f.getY(m);f.setX(m,f.getX(m)+.93*lt(u*Ca))}rs(s,d,e.length,(m,u)=>{const{x:v,z:g,yaw:b,size:y}=e[u];m.position.set(v,0,g),m.scale.set(y,l[u]+2.95*y,y),m.rotation.y=b});for(let m=0;m<5;m++){const u=s.group(a,0,0,0,m*Ca/5);s.wire(u,c,.13,[0,1.5,0],[1,.68,.12],[2.18,1.18,.24],[3,.87,.43],[3.38,-.16,.83]),s.wire(u,s.gold,.017,[.5,1.31,0],[1,.81,.12],[2.18,1.31,.24],[3,1,.43],[3.5,.04,.83])}rs(s,a,e.length,(m,u)=>{const{x:v,z:g,yaw:b}=e[u];m.position.set(v,0,g),m.rotation.y=b}),mc(s,e),uc(s,e,l)}function mc(s,e){const t=new H,a=s.shader(Da+`
    float rib=exp(-abs(sin(v.x*25.1327))*9.);
    vec3 light=mix(tissue,honey,.7*wave);
    vec3 c=light*(.21+rim*rim+.74*rib)+honey*exp(-abs(v.y-.66)*12.);
    gl_FragColor=vec4(c,(.47+.4*rim)*mist);`,Qs,"alpha");a.forceSinglePass=!0;const o=s.shader(Da+`
    gl_FragColor=vec4(mix(haze,mint*(.08+.27*wave)+honey*.23*rim,mist),1.);`,Qs,"solid");for(let i=0;i<5;i++){const r=i*2.4,n=i*.26,l=i?.64+s.rand():2,c=s.group(t,n*lt(r),0,n*Ft(r),r);if(c.rotation.x=.2+.09*i,s.put(c,a,new _e(.24,10,7),0,l,0).scale.y=1.84,s.put(c,s.gold,new Ke(.073),0,l,0).scale.y=2.3,s.wire(c,o,.031,[0,0,0],[-.12,l*.43,0],[0,l-.19,0]),!(i>2))for(let d=0;d<8;d++)for(const h of Ts){const p=s.put(c,o,new Ke(1),h*.17,.09+d*.14,.06*d);p.scale.set(.39-.031*d,.044,.094),p.rotation.z=h*(.38+.065*d)}}rs(s,t,e.length*2,(i,r)=>{const{x:n,z:l}=e[r>>1],c=1.98*lt(r*2.4),d=1.98*Ft(r*2.4);i.position.set(n+c,0,l+d),i.scale.setScalar(.78+.36*s.rand()),i.rotation.y=r})}function uc(s,e,t){const a=new H,o=s.shader(`
    ${ja}
    vec2 q=v-.5;
    float r=dot(q,q);
    vec3 c=mix(mint,honey,.5+.5*sin(p.z));
    float flare=2.6*exp(-r*460.)+.48*exp(-r*24.);
    gl_FragColor=vec4(c,flare*life*exp(-dist*.019));`,`
    float id=float(gl_InstanceID);
    float h=fract(id*.618034+t*(.016+.009*sin(id)));
    life=smoothstep(0.,.09,h)*(1.-smoothstep(.85,1.,h));
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.42*vec2(sin(id+t*.42),cos(3.*id+t*.29));
    centre.y+=h*instanceMatrix[1].y;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");o.side=Ue,s.put(a,o,new W(1,1)),rs(s,a,480,(i,r)=>{const n=r%e.length,{x:l,z:c,size:d}=e[n],h=Ca*s.rand(),p=d*(1+4.4*s.rand());i.position.set(l+p*Ft(h),.04,c+p*lt(h)),i.scale.set(.69+s.rand()*.69,t[n]+.8,1)})}function fc(s){const{stone:e,brass:t,gold:a,basalt:o,put:i}=s,r=s.walkBounds.kind==="hub",n=new H,l=new Xt;l.moveTo(-6,4.35),l.lineTo(-4.91,4.35),l.absarc(0,4.35,4.91,Je,0,!0),l.lineTo(6,4.35),l.lineTo(6,9.78),l.lineTo(-6,9.78),l.closePath();const c=new Zt(l,{depth:1.6,bevelEnabled:!1,curveSegments:16}),d=c.attributes.uv;for(let p=0;p<d.count;p++)d.setXY(p,d.getX(p)*.27,d.getY(p)*.27);i(n,e,c,0,0,-.8),i(n,e,new V(1.03,1.23,4.65,4,1,!1,Je/4),-6,2.025,0);for(const[p,f,m,u]of[[.25,2.12,.52,o],[.58,2,.15,t],[3.91,1.95,.19,o],[4.23,2.34,.36,e],[4.4,2.45,.07,t]])i(n,u,new J(f,m,f),-6,p,0);i(n,o,new J(12,.32,2.22),0,9.91,0);for(const p of Ts)i(n,e,new J(12,.42,.29),0,10.25,p*.88),i(n,t,new J(12,.076,.36),0,10.49,p*.88),i(n,a,new J(12,.038,.06),0,9.94,p*1.12),s.ring(n,t,5.02,.087,0,4.35,p*.82,Je),i(n,e,new J(.74,1.07,.42),0,9.45,p*.89),i(n,t,new Ke(.22),0,9.52,p*1.1);const h=[];for(const p of Ts)for(let f=0;f<(r?7:6);f++)h.push({x:12*p,z:12*f-(r?36:6),yaw:Je/2,size:1}),h.push({x:32*p,z:12*f-(r?36:6),yaw:Je/2,size:1.24});for(const p of r?[-36,-12,12,36]:[1,25,49]){const f=s.walkBounds.kind==="hub"?0:s.walkBounds.curveFn(p);for(let m=-2;m<=2;m++)h.push({x:f+m*12,z:p,yaw:0,size:1.12})}rs(s,n,h.length*2,(p,f)=>{const{x:m,z:u,yaw:v,size:g}=h[f>>1];p.position.set(m,f%2?10.49*g:0,u),p.scale.set(1,g,f%2?.77:1),p.rotation.y=v}),vc(s,r),gc(s,r)}function vc(s,e){const t=new H,a=new H;for(let i=0;i<20;i++){const r=(i-9.5)*.49,n=(i-9.5)*.294;s.put(t,s.stone,new J(.5,.46,1.94),r,n,0),s.put(t,s.brass,new J(.048,.067,1.98),r-.236,n+.19,0),i%4===0&&s.put(t,s.basalt,new J(.18,1.01,.18),r,n+.72,.89)}for(const i of Ts)s.put(t,s.basalt,new J(11.48,.37,.31),0,-.28,i*.82).rotation.z=Math.atan(.6);s.put(t,s.brass,new J(11.5,.075,.09),0,1.25,.89).rotation.z=Math.atan(.6);const o=[];for(const i of e?[-28,-16,16,28]:[-5,9,21,35,52])for(const r of Ts)o.push({x:r*8.8,z:i,yaw:r*.93,size:1}),o.push({x:r*15,z:i+2,yaw:r*1.91,size:1.42});s.repeat(s,t,o.length,(i,r,n)=>{const{x:l,z:c,yaw:d,size:h}=o[r];i.position.set(l,8.7+r%4*2.12+.31*lt(.32*n+r),c),i.rotation.set(r%2?Je:Je/2,d,.32*Ft(r),"YXZ"),i.scale.setScalar(h)});for(let i=0;i<13;i++){const r=Je*i/14,n=i===7?3.48:3.19,l=s.put(a,i===7?s.brass:s.stone,new J(.79,.65,1.12),n*Ft(r),n*lt(r),0);l.rotation.z=r}s.repeat(s,a,o.length,(i,r,n)=>{const{x:l,z:c,yaw:d}=o[r];i.position.set(l*1.22,5.27+r%3*5+.45*lt(r+.37*n),c+3.45),i.rotation.set(.34*lt(r),d+1.23,.31*Ft(r+n*.14),"YXZ")})}function gc(s,e){const t=s.shader(`
    ${ja}
    float u=v.x*11.-t*.79;
    float a=v.y*6.2831853;
    float thread=sin(13.*a+1.2*sin(2.*u+4.*a));
    float flow=n(vec2(u+thread*.42,cos(a)*13.));
    float foam=exp(-abs(thread)*8.)*(.25+flow);
    vec3 stream=mix(vec3(.105,.42,1.),vec3(.058,.82,.86),heat);
    vec3 c=stream*(.42+1.15*flow)+mix(honey,vec3(1.),.56)*(foam+1.38*smoothstep(.72,.96,flow));
    gl_FragColor=vec4(c,(.23+.46*flow+.21*foam)*exp(-dist*dist*.00027));`,Qs,"alpha");t.forceSinglePass=!0;const a=new H;function o(n,...l){const c=new Ct(l.map(d=>new Q(...d)));s.put(a,t,new Ve(c,48,n,10))}o(.44,[-1.88,-.2,0],[-1.88,6.8,0],[-1.63,9.96,0],[0,10.68,0],[0,10.68,-4.1]),o(.33,[0,10.68,-4.1],[-1.46,10.31,-4.1],[-2.08,6.2,-4.1],[-3.39,5.34,-4.1],[-5,4.93,-4.1],[-5,3.8,-4.1]);const i=s.group(a,-5,4.25,-4.1);s.spin(i,s.stone,0,0,0,[[0,-2],[.21,-1.23],[.88,-.95],[1.51,-.4],[1.68,0],[1.42,0],[1.28,-.38],[0,-.61]]);for(const[n,l]of[[1.7,-.08],[1.45,-.49],[.67,-1.08]])s.ring(i,s.brass,n,.097,0,l,0).rotation.x=Je/2,s.ring(i,s.gold,n,.036,0,l-.1,0).rotation.x=Je/2;s.put(i,s.gold,new Ye(1.42,32),0,-.087,0).rotation.x=-Je/2;const r=e?[-28,-14,14,28]:[-1,11,30,43];rs(s,a,r.length*2,(n,l)=>{const c=l%2?1:-1;n.position.set(12*c,0,r[l>>1]),n.rotation.y=c>0?0:Je})}const{PI:Gs,sin:pt,cos:ts}=Math,uo=Gs*2,ns=[-1,1],mr="p=(instanceMatrix*vec4(p,1.)).xyz;",ra=`
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.55,.83,1.),vec3(1.,.55,.14),heat);
  vec3 pearl=mix(vec3(.52,.63,1.),vec3(1.,.81,.61),heat);`,yc=`
  vec2 q=vec2(dome.x*5.-.013*t,y*42.+d.x*3.+d.z*5.);
  q.y+=3.*n(dome*4.);
  float streak=.61*n(q)+.26*n(q*2.7)+.13*n(q*6.);
  vec3 sky=mix(vec3(.024,.037,.13),vec3(.041,.062,.28),heat);
  vec3 lilac=mix(vec3(.22,.2,.44),vec3(.33,.19,.54),heat);
  vec3 c=mix(sky,lilac,exp(-y*3.1));
  c+=mix(vec3(.24,.34,.45),vec3(1.17,.37,.11),heat)*exp(-y*6.);
  c+=gilt*(.41*smoothstep(.55,.84,streak)*exp(-abs(y-.29)*4.)+.7*exp(-r*6.));
  for(int i=0;i<2;i++){
    vec3 u=i==0?offset:offset+vec3(-.119,.053,0.);
    u*=i==0?1.:1.76;
    float disc=1.-smoothstep(.068,.071,length(u));
    float bite=smoothstep(.067,.07,length(u-vec3(.022,.018,0.)));
    c+=(i==0?pearl:gilt)*(disc*bite*3.6+.54*exp(-abs(length(u)-.07)*113.));
  }
  c+=pearl*.5*exp(-abs(r-.166)*513.);`;function bc(s,e){if(s!=="floating_cloud_temple")return;const t=new L,a={color:16759961,density:.015,background:3553128,sunPosition:[-7,11,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${ra}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec3 offset=d-normalize(vec3(${e?"0.,.357":".038,.305"},-1.));
    float r=length(offset);
    ${yc}
    vec2 grid=dome*129., delta=fract(grid)-.5;
    c+=pearl*exp(-dot(delta,delta)*135.)*smoothstep(.92,1.,hash(floor(grid)))*smoothstep(.09,.2,r);
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.1,y)),1.);`;function i(r){const n=xc(e);Sc(r,e),Mc(r,e),kc(r,n),Pc(r,n),_c(r,e);const l=new L,c=new L,d=new L,p=[[t,10986707,a.color],[l,12310783,16763793],[c,11321343,12107263],[d,3487331,11559280],[r.stone.color,11909079,16770758],[r.basalt.color,3424857,6902904],[r.brass.color,12244991,14256967],[r.brass.emissive,858673,3741190],[r.gold.color,10018303,16758357],[a.waterTint,9677797,13158135],[a.waterGlow,1054259,2561329]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=te.smoothstep(f,.28,.9);for(const[u,v,g]of p)u.lerpColors(v,g,m);r.gold.color.multiplyScalar(2.6),a.sunColor=l.getHex(),a.hemiSky=c.getHex(),a.hemiGround=d.getHex(),a.sunIntensity=1.86+m*1.55,a.hemiIntensity=1.53}}return{sky:o,fog:a,haze:t,build:i}}function xc(s){const e=[];for(const t of ns)if(s)for(const a of ns)e.push([t*13,8+a*t,23*a,t*a*.52,1],[t*23,8-a*t,13*a,t*a*1.04,.91]);else for(let a=0;a<5;a++)e.push([t*16,8.6+1.23*pt(a*3+t),a*14-13,-t*(.7+.2*pt(a)),1+.1*ts(a+t)]);return e}const wc=`${ra}
  vec3 face=cross(dFdx(p),dFdy(p)), eye=cameraPosition-p;
  face/=max(length(face),1.e-10);
  eye/=max(.0001,length(eye));
  float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
  vec3 ray=reflect(-eye,face);`;function Sc(s,e){const t=s.shader(`${ra}
    vec3 normalCloud=gradient/max(length(gradient),.0001);
    vec3 view=cameraPosition-p;
    float rim=1.-clamp(dot(normalCloud,view/max(.001,length(view))),0.,1.);
    vec2 q=p.xy*.57+p.z*vec2(.31,-.42);
    float billow=.54*n(q)+.3*n(q*2.7)+.16*n(q*6.9);
    float light=dot(normalCloud,vec3(-.39,.8,-.45))+.57*(billow-.5);
    float crest=smoothstep(-.43,.93,light);
    vec3 low=mix(vec3(.091,.109,.254),vec3(.18,.127,.35),heat);
    vec3 high=mix(vec3(.64,.69,1.),vec3(1.47,.73,.47),heat);
    vec3 cloud=mix(low,high,crest*crest);
    cloud+=pearl*(.23*billow+.88*rim*rim)*(.21+crest);
    gl_FragColor=vec4(mix(haze,cloud,exp(-dist*dist*.00029)),1.);`,`
    vec3 radii=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
    gradient=normal/max(radii,vec3(.001));
    float id=float(gl_InstanceID);
    p*=1.+.085*sin(p.y*8.+id)*sin(9.*p.x+3.*p.z);
    ${mr}
    p.y+=.21*sin(id+.15*t);`,"solid","varying vec3 gradient;");t.side=Ue;const a=new ge(new _e(1,20,14),t,396);for(let o=0;o<36;o++){const i=o>=28,r=o<18,n=r?o*uo/18:i?(o-27.5)*uo/8:(o-17.5)*uo/10,l=r?54:i?22:42,c=l*pt(n),d=(l+(e||i?0:14))*ts(n)+(e?0:18),h=i?27+6*s.rand():r?1+4*pt(3*n):.4;for(let p=0;p<11;p++){const f=p?11*s.rand()-5.5:0,m=p?9*s.rand()-4.5:0,u=(p?2.1+s.rand()*3.4:6.4)*(r?1.38:1),v=new je().makeScale(u*1.21,u*(p?.86:.52),u);v.setPosition(c+f,h+(p?s.rand()*4:0),d+m),a.setMatrixAt(o*11+p,v)}}s.root.add(a)}function Mc(s,e){const t=new H,a=new H;for(const i of ns){s.spin(t,s.stone,3*i,0,0,[[0,-2],[.59,-.41],[.7,0],[.7,.32],[.49,.54],[.35,5.3],[.62,5.66],[.62,6],[0,6]],12);for(const r of[.27,.63,5.35,5.78])s.ring(t,s.brass,r===.63||r===5.35?.49:.68,.092,3*i,r,0).rotation.x=Gs/2}for(let i=0;i<17;i++){const r=Gs*(i+.5)/17,n=s.bevel(t,i===8?s.brass:s.stone,i===8?1.38:.93,.52,1.05,3*ts(r),6+3*pt(r),0);n.rotation.z=r}s.ring(t,s.brass,2.38,.096,0,6,0,Gs),s.ring(t,s.gold,2.26,.029,0,6,0,Gs),s.ring(t,s.brass,.86,.06,0,7.3,0),s.put(t,s.gold,new Ke(.22),0,7.3,0).scale.y=2.34,s.bevel(t,s.stone,7.94,.43,2.38,0,0,0,.11),s.bevel(t,s.brass,8,.08,2.44,0,-.17,0),s.bevel(a,s.stone,2.83,.38,1.06,0,0,0,.1),s.bevel(a,s.brass,2.69,.13,.98,0,-.22,0);const o=[];for(const i of ns)if(e)for(const r of ns)o.push([i*11,5,34*r,i*r*.21,1.34],[i*34,5,11*r,i*r*1.36,1.34]);else for(let r=0;r<4;r++)o.push([19*i,5+2*ts(r+i),r*16-7,-.51*i,1.2]);s.repeat(s,t,o.length,(i,r,n)=>{const[l,c,d,h,p]=o[r];i.position.set(l,c+.31*pt(.32*n+r),d),i.scale.setScalar(p),i.rotation.y=h}),s.repeat(s,a,9*o.length,(i,r,n)=>{const[l,c,d,h,p]=o[Math.floor(r/9)],f=r%9+1,m=(e?Math.sign(-l*pt(h)-d*ts(h)):1)*(1.61+f*1.52);i.position.set(l+m*pt(h),c-(c-.94)*f/9+.22*pt(n*.51+r*.7),d+m*ts(h)),i.scale.setScalar(p*.85),i.rotation.set(0,h,.07*pt(r+n*.45))})}function kc(s,e){const t=s.shader(`${wc}
    float side=max(-local.y,.8660254*abs(local.x)+.5*local.y);
    float bevel=exp(-abs(2.-side)*14.)*exp(-abs(1.34-abs(local.z))*14.);
    float corners=exp(-length(vec2(abs(local.x)-3.4641,local.y+2.))*16.);
    corners+=exp(-length(local.xy-vec2(0.,4.))*16.);
    vec3 bend=refract(-eye,face,.67);
    float bands=dot(bend,vec3(.5,1.2,.7))+local.y*.22+.09*local.x;
    vec3 spectrum=.54+.46*cos(7.*bands+vec3(0.,2.09,4.19));
    float flare=exp(-abs(ray.y+.17*ray.x-.35)*31.)+exp(-abs(bands+.24)*28.);
    vec3 ice=vec3(.17,.48,1.)+.26*ray.y;
    vec3 c=mix(ice,spectrum*spectrum,heat)*(.64+rim+flare*2.2);
    c+=pearl*(bevel+corners)*2.6+vec3(.37,.45,.82)*rim*rim;
    gl_FragColor=vec4(max(c,vec3(0.)),min(.94,.31+.36*rim+bevel+corners+.29*flare)*exp(-dist*.009));`,"local=p;"+mr,"alpha","varying vec3 local;");t.forceSinglePass=!0;const a=new H,o=new Xt;o.moveTo(0,4),o.lineTo(-Math.sqrt(12),-2),o.lineTo(Math.sqrt(12),-2),o.closePath(),s.put(a,t,new Zt(o,{depth:2.68,bevelEnabled:!1}),0,0,-1.34),s.repeat(s,a,e.length,(i,r,n)=>{const[l,c,d,h,p]=e[r];i.position.set(l,c+.32*pt(.29*n+r),d),i.rotation.set(.16*pt(r),h+.14*n,.17*ts(r+.12*n),"YXZ"),i.scale.setScalar(1.18*p)})}function Pc(s,e){const t=s.shader(`${ra}
    float stripe=n(vec2(v.x*34.+.021*t,v.y*.33));
    vec3 band=.51+.49*cos(v.x*7.1+vec3(0.,2.1,4.2));
    vec3 light=mix(vec3(.29,.64,1.),band,heat);
    float soft=sin(3.1415926*v.x);
    float ends=smoothstep(0.,.39,v.y)*(1.-smoothstep(.72,1.,v.y));
    gl_FragColor=vec4(light,soft*soft*ends*(.19+.31*stripe)*exp(-dist*.021));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    side/=max(.001,length(side));
    p=centre+side*p.x*(6.-3.8*v.y);
    p.y-=centre.y*(1.-v.y);
    p.x-=sign(centre.x)*(1.-v.y)*4.3;`,"add");t.forceSinglePass=!0;const a=new ge(new W(1,1),t,e.length);e.forEach(([o,i,r],n)=>a.setMatrixAt(n,new je().makeTranslation(o,i,r))),a.frustumCulled=!1,s.root.add(a)}function _c(s,e){const t=s.shader(`${ra}
    vec2 q=v-.5;
    float r=length(q);
    float silk=exp(-abs(r-.17)*39.)*smoothstep(.4,1.,cos(11.*bearingAngle(q)));
    float star=2.4*exp(-r*r*620.)+.43*exp(-r*9.);
    vec3 light=gilt;
    gl_FragColor=vec4(light,(star+.27*silk)*life*exp(-.027*dist));`,`
    float id=float(gl_InstanceID);
    float h=fract(id*.618034+t*(.014+.007*sin(id)));
    life=smoothstep(0.,.13,h)*(1.-smoothstep(.79,1.,h));
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.61*vec2(sin(id+t*.31),cos(id+t*.19));
    centre.y+=h*17.;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");t.side=Ue;const a=new ge(new W(1,1),t,840);for(let o=0;o<a.count;o++){const i=ns[o%2]*((e?8:11)+s.rand()*21),r=e?ns[(o>>1)%2]*(8+s.rand()*24):s.rand()*68-12,n=.42+s.rand()*.92;a.setMatrixAt(o,new je().makeScale(n,n,n).setPosition(i,.12,r))}a.frustumCulled=!1,s.root.add(a)}const{PI:zo,sin:Et,cos:Lt}=Math,Ns=zo*2,Lo=[-1,1],Cc="p=(instanceMatrix*vec4(p,1.)).xyz;",Ea=`
  float heat=smoothstep(.28,.9,H);
  vec3 pearl=mix(vec3(.79,.91,1.),vec3(1.,.76,.39),heat);`,Ic=`
  vec2 q=dome*8.;
  float swell=n(q+t*.052)+.37*n(q*3.-t*.083);
  float boundary=y-.66+.063*(swell-.67);
  float windowLight=smoothstep(-.032,.04,boundary);
  float lace=caustic(q+t*.048)+caustic(q.yx*1.38-t*.07)+.48*caustic(q*3.2);
  vec3 deep=mix(vec3(.004,.008,.063),vec3(.001,.036,.109),heat);
  vec3 sea=mix(vec3(.077,.16,.51),vec3(.011,.62,.62),heat);
  vec3 c=deep+sea*(.09+.35*swell+.29*lace)*y*y;
  c+=sea*(.22+.42*lace)*windowLight;
  c+=vec3(.49,.91,1.)*(.46*exp(-abs(boundary)*43.)+windowLight*(.07+lace*.41));
  c+=pearl*exp(-length(dome-vec2(-.04,-.17))*10.)*(1.9+lace);
  float stripe=n(35.*d.xz/max(.001,length(d.xz))+t*.035);
  c+=sea*.29*stripe*stripe*smoothstep(.01,.39,y)*(1.-windowLight);`;function Tc(s,e){if(s!=="coral_glass_reef")return;const t=new L,a={color:741994,density:.022,background:465218,sunPosition:[-3,15,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${Ea}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${Ic}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`;function i(r){const n=[],l=[];for(const m of Lo)if(e)for(const u of Lo)n.push([m*11.7,u*19,m*u*.45,1.1],[m*19,u*11.7,m*u*1.12,1.1]),l.push([m*15,u*34,m*u*.32,1.31],[m*34,u*15,m*u*1.25,1.31],[m*31,u*31,m*u*.78,1.39]);else for(let u=0;u<5;u++){const v=42-u*13;n.push([m*(u===2?15:11.4),v,-m*.59,1+.12*Et(u+m)]),l.push([m*(u===4?15:25),v-12,-m*(u===4?.31:.88),1.27+.21*Lt(u)])}Ac(r,n),zc(r,e,n,l),Lc(r,n.concat(l));const c=new L,d=new L,h=new L,f=[[t,1583202,a.color],[c,12310783,10092525],[d,11322623,6934510],[h,3357035,11421042],[r.stone.color,7571624,3695476],[r.basalt.color,2635356,1585218],[r.brass.color,12244991,14850636],[r.brass.emissive,1320779,4856067],[r.gold.color,11526143,16755527],[a.waterTint,11324159,10020844],[a.waterGlow,923962,338496]].map(([m,u,v])=>[m,new L(u),new L(v)]);return m=>{const u=te.smoothstep(m,.28,.9);for(const[v,g,b]of f)v.lerpColors(g,b,u);r.gold.color.multiplyScalar(2.6),a.sunColor=c.getHex(),a.hemiSky=d.getHex(),a.hemiGround=h.getHex(),a.sunIntensity=1.72+u*.58,a.hemiIntensity=1.32}}return{sky:o,fog:a,haze:t,build:i}}function ur(s,e,t){s.batch(e);const a=t.map(([o,i,r,n])=>new je().makeRotationY(r).scale(new Q(n,n,n)).setPosition(o,0,i));for(const o of e.children)if(o instanceof U){const i=new ge(o.geometry,o.material,t.length);a.forEach((r,n)=>i.setMatrixAt(n,r)),s.root.add(i)}}function Ac(s,e){const t=new H;for(const i of Lo){s.spin(t,s.brass,3.54*i,0,0,[[.68,-.2],[.6,.64],[.29,1.1],[.14,3.8],[.22,4.2],[0,4.2]],12);for(const[r,n,l]of[[s.brass,.13,0],[s.gold,.024,.13]])s.wire(t,r,n,[3.54*i,.4,l],[4*i,3,l],[3.6*i,5.1,l],[2*i,7.23,l],[0,8,l]);s.ring(t,s.gold,.52,.034,i*3.54,.79,0).rotation.x=zo/2}s.wire(t,s.brass,.08,[-3.54,4.2,0],[-2.85,4.49,.18],[-2.11,4.2,.34]);function a(i){const r=3.54*Math.exp(-.164*i);return new Q(r*Lt(i),4.2+r*Et(i),.34*Et(i*.5))}const o=new Ct(Array.from({length:105},(i,r)=>a(r*zo/20)));s.put(t,s.brass,new Ve(o,142,.108,8)),s.put(t,s.gold,new Ve(o,142,.027,5),0,0,.104);for(let i=0;i<31;i++){const r=i*.32,n=a(r),l=a(r+Ns),c=n.clone().lerp(l,.52).add(new Q(-Et(r),Lt(r),.34).multiplyScalar(.69*Math.exp(-.16*r)));s.put(t,s.brass,new Ve(new Ui(n,c,l),6,.038,5))}s.ball(t,s.gold,.21,0,4.2,0),ur(s,t,e)}function zc(s,e,t,a){const o=new H,i=[];for(const[h,p,f,m]of t)i.push([h,p,f+.31,m*.91],[h+Math.sign(h)*4,p+3,f-.82,m*.63]),e&&Math.abs(h)<Math.abs(p)&&i.push([Math.sign(h)*10,Math.sign(p)*10,f+.52,.74]);for(const[h,p,f,m]of a)i.push([h,p,f,m*1.52]);const r=s.shader(`${Ea}
    vec3 eye=cameraPosition-p;
    eye/=max(.0001,length(eye));
    vec3 face=gradient/max(.0001,length(gradient));
    float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
    vec3 ray=reflect(-eye,face);
    vec3 bend=refract(-eye,face,.74);
    float glint=exp(-abs(ray.y-.64)*19.)+.45*exp(-abs(bend.y+.51)*17.);
    float ribs=v.x*69.115+.81*sin(8.*v.y+v.x*32.);
    float filigree=abs(sin(ribs*2.)+.54*sin(34.*v.y+cos(ribs)*3.));
    float vein=1.-smoothstep(.06,.27+min(.58,fwidth(filigree)),filigree);
    float lip=exp(-abs(1.-v.y)*67.);
    float glow=.13+.33*v.y+.41*vein+.63*rim*rim+.75*lip;
    vec3 rose=mix(vec3(.85,.008,.102),vec3(1.,.22,.11),v.y*v.y);
    vec3 dye=mix(rose,vec3(.003,.72,.48),smoothstep(.43,.57,seed));
    vec3 c=mix(vec3(.78,.89,1.),dye,heat)*glow;
    c+=pearl*(1.28*glint+.052*vein+.092*rim);
    c=mix(haze,c,exp(-.00048*dist*dist));
    gl_FragColor=vec4(c,min(.93,.22+.45*vein+.54*rim+.65*lip+.26*glint)*exp(-dist*.016));`,`seed=fract(float(gl_InstanceID)*.618+step(0.,p.z)*.47);
     gradient=mat3(instanceMatrix)*normal;`+Cc,"alpha","varying vec3 gradient; varying float seed;");r.forceSinglePass=!0;const n=new W(1,1,66,13),{position:l,uv:c}=n.attributes;function d(h,p){const f=2.55*(h-.5),m=Lt(h*Ns*11),u=.21+p*(4.68+.21*m+.44*Et(18*h)+.36*Lt(f*3));return[u*Et(f)*.78,.23+u*Lt(f),-.66+p*(.44*m+.67*Et(f*5))]}for(let h=0;h<l.count;h++){const[p,f,m]=d(c.getX(h),c.getY(h));l.setXYZ(h,p,f,m)}n.computeVertexNormals(),s.put(o,r,n);for(let h=0;h<=11;h++){const p=h/11,[f,m,u]=d(p,1);s.put(o,s.gold,new So(.081),f,m,u),s.put(o,r,new Ve(new Ct([0,.3,.6,.81,1].map(v=>new Q(...d(p+.025*Et(8*v+h)*(1-v),v)))),9,.056,5))}for(let h=0;h<3;h++){const p=s.group(o,(h-1)*1.58,0,1.31+.46*Lt(h));p.rotation.z=(1-h)*.37,p.scale.setScalar([.78,1,.59][h]);const f=s.spin(p,r,0,0,0,[[.6,0],[.26,.46],[.28,1.2],[.54,1.81],[1.04,2.14],[1.09,2.44],[.91,2.51]],40),m=f.geometry.attributes.position;for(let u=0;u<m.count;u++){const v=m.getY(u),g=Lt(10*Ns*f.geometry.attributes.uv.getX(u))*v*.064;m.setXYZ(u,m.getX(u)*(1+g),v+g,m.getZ(u)*(1+g))}f.geometry.computeVertexNormals(),s.ball(p,s.gold,.3,0,2.19,0);for(let u=0;u<10;u++)s.put(p,s.gold,new So(.052),1.06*Et(u*Ns/10),2.68,1.06*Lt(u*Ns/10))}ur(s,o,i)}function Lc(s,e){const t=s.shader(`${Ea}
    float stripe=n(vec2(v.x*23.+t*.046,v.y*.56));
    float soft=sin(3.14159*v.x)*sin(3.14159*v.y);
    vec3 light=mix(vec3(.31,.44,1.),vec3(.16,.91,1.),heat);
    gl_FragColor=vec4(light,soft*soft*(.064+.36*stripe*stripe)*exp(-dist*.022));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    p=centre+side/max(.001,length(side))*p.x*(6.-4.*v.y);
    p.y=26.*v.y;
    p.x-=sign(centre.x)*3.4*v.y;`,"add");t.forceSinglePass=!0;const a=s.shader(`${Ea}
    vec2 q=v*2.-1.;
    float r=length(q);
    float rim=exp(-abs(r-.73)*15.);
    float spot=exp(-length(q-vec2(-.31,.39))*13.);
    float film=sin(12.*sqrt(max(0.,.55-r*r))+.26*t);
    vec3 c=mix(vec3(.47,.81,1.),pearl,.5+.49*film);
    gl_FragColor=vec4(c,(1.24*rim+3.8*spot+.31*exp(-r*3.))*life*exp(-dist*.016));`,`
    float id=float(gl_InstanceID), h=fract(id*.618+t*(.016+.005*sin(id)));
    life=smoothstep(.0,.08,h)*(1.-smoothstep(.75,1.,h));
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.4*vec2(sin(h*9.+t*.31),cos(h*8.+t*.23));
    centre.y+=h*13.;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");a.side=Ue;for(const o of[t,a]){const i=o===t?1:48,r=new ge(new W(1,1),o,e.length*i);e.forEach(([n,l],c)=>{for(let d=0;d<i;d++){const h=.09+.29*s.rand()**3,p=d%2?1.64:-1.64;r.setMatrixAt(c*i+d,new je().makeScale(h,h,h).setPosition(n+(i===1?0:p+.67*s.rand()),0,l+(i===1?0:2+s.rand())))}}),r.frustumCulled=!1,s.root.add(r)}}const{PI:Us,sin:ss,cos:Ia}=Math,fr=2*Us,Js=[-1,1],Qe=Q,Dc="p=(instanceMatrix*vec4(p,1.)).xyz;",Ya=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.48,.73,1.),vec3(1.,.51,.135),heat);
  vec3 pearl=mix(vec3(.76,.93,1.),vec3(1.,.81,.58),heat);`,Ec=`
  vec3 rose=mix(vec3(.14,.28,.65),vec3(1.,.26,.19),heat);
  vec2 silk=vec2(d.x*3.+d.z*2.,y*29.)+n(dome*7.)+t*.009;
  float cloud=smoothstep(.37,.88,.69*n(silk)+.31*n(silk*3.));
  vec3 c=vec3(.009,.013,.081)+rose*exp(-y*5.2)*(.73+.55*cloud);
  c+=gilt*.58*exp(-y*13.);
  vec2 grid=dome*119., cell=floor(grid);
  vec2 q=fract(grid)-.16-.68*vec2(hash(cell+8.),hash(cell-2.));
  float star=smoothstep(.909,1.,hash(cell));
  c+=pearl*star*(1.46+.76*sin(t*1.63+hash(cell-5.)*62.))*exp(-dot(q,q)*121.);
  vec3 axis=vec3(0.,.35112,-.93633);
  float r=length(d-axis), limb=abs(r-.105);
  vec2 orbit=mat2(.96,-.28,.28,.96)*vec2(d.x,dot(d,vec3(0.,-axis.z,axis.y)));
  float band=length(orbit*vec2(1.,4.6));
  float hoop=exp(-abs(band-.192)*429.)+.58*exp(-abs(band-.205)*567.);
  c+=rose*.62*exp(-limb*11.)+gilt*.58*exp(-limb*61.);
  vec3 moon=mix(vec3(.023,.037,.13),rose*.48,smoothstep(-.095,.11,orbit.y));
  float crescent=smoothstep(.093,.099,length(orbit+vec2(-.021,.009)));
  c=mix(moon+pearl*crescent*1.55,c,smoothstep(.103,.106,r));
  c+=pearl*(1.26*exp(-limb*419.)+hoop*step(.0,dot(d,axis))*max(step(orbit.y,0.),step(.105,r)));`;function Rc(s,e){if(s!=="amber_sakura_observatory")return;const t=new L,a={color:12941696,density:.017,background:592161,sunPosition:[-3,8,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${Ya}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${Ec}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.116,y)),1.);`;function i(r){const n=[];for(const f of Js)if(e)for(const m of Js)n.push([f*14,m*21,f>0?Us:0],[f*21,m*14,m*Us/2]);else for(let m=0;m<5;m++){const u=40-m*12+(r.stairs?1.55*ss(m*Us/2):0);n.push([f*(m===2&&r.stairs?17.6:14),u,f>0?Us:0])}$c(r,n),Bc(r,e);const l=new L,c=new L,d=new L,p=[[t,2637428,a.color],[l,12310783,16760204],[c,11322623,16370655],[d,3357035,12407648],[r.stone.color,7769262,7357005],[r.basalt.color,2306905,4334901],[r.brass.color,12244991,14850636],[r.brass.emissive,1320779,4856067],[r.gold.color,11526143,16759133],[a.waterTint,11853055,16766409],[a.waterGlow,726326,2952227]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=te.smoothstep(f,.28,.9);for(const[u,v,g]of p)u.lerpColors(v,g,m);r.gold.color.multiplyScalar(2.6),a.sunColor=l.getHex(),a.hemiSky=c.getHex(),a.hemiGround=d.getHex(),a.sunIntensity=1.74+m*.66,a.hemiIntensity=1.14}}return{sky:o,fog:a,haze:t,build:i}}function Do(s,e,t,a){const o=new ge(e,t,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,s.root.add(o)}function $c(s,e){const t=s.shader(`${Ya}
    vec3 face=gradient/max(.001,length(gradient));
    float grain=n(vec2(v.x*31.,v.y*6.))+.38*n(v*67.);
    float snow=smoothstep(.08,.54,face.y+.32*(grain-.6))*(1.-heat);
    vec3 wood=vec3(.022,.008,.016)*(.38+grain)+gilt*.12*max(0.,face.y);
    vec3 c=mix(wood,pearl*(.29+grain*.48),snow);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00036)),1.);`,"gradient=normal;","solid","varying vec3 gradient;"),a=new H,o=[],i=[],r=[];for(const[n,l,c]of e){let d=function(v,g,...b){const y=new Ct(b),w=new Ve(y,b.length*3,1,8),{position:S,uv:x}=w.attributes,k=new Qe;for(let M=0;M<S.count;M++){const I=x.getX(M),_=y.getPointAt(I),A=g+(v-g)*(1-I)**1.4;k.fromBufferAttribute(S,M).sub(_).multiplyScalar(A*(1+.11*ss(x.getY(M)*19+I*5))).add(_),S.setXYZ(M,k.x,k.y,k.z)}w.computeVertexNormals(),s.put(h,t,w)};const h=s.group(a,n,0,l,c),p=s.rand()*1.7;h.updateMatrix();for(let v=0;v<7;v++){const g=v*fr/7,b=Ia(g),y=ss(g);d(.66,.09,new Qe(.45*b,1.52,.47*y),new Qe(1.44*b,.51,1.46*y),new Qe(3*b,-.31,3*y))}const f=new Qe(-.59,3.8,.26),m=new Qe(2.32,6.65+p,-.47),u=new Qe(4.96,7.23+p,.21);d(1.61,.12,new Qe(0,-.52,0),new Qe(.39,1.71,-.1),f,new Qe(.08,5.51,.17),m,u,new Qe(6,9.05+p,0)),r.push(u.clone().applyMatrix4(h.matrix));for(let v=0;v<9;v++){const g=v*2.4,b=v<4?f:v<7?m:u,y=new Qe(v>=7?5.9:1+4.92*Ia(g),6.32+v*.52+p,4.41*ss(g)+s.rand()-.5),w=b.clone().lerp(y,.58).add(new Qe(-.67,.88,s.rand()-.48));d(v<4?.53:.29,.054,b,w,y);for(const S of Js){const x=y.clone().add(new Qe(-1.32*s.rand(),S*.84,S*(1+s.rand())));d(.15,.021,w,y.clone().lerp(x,.5),x),x.applyMatrix4(h.matrix);const k=1.43+.81*s.rand();o.push(new je().makeScale(k,.56*k,k).setPosition(x));for(let M=0;M<72;M++){const I=s.rand()*2-1,_=k*Math.sqrt(1-I*I),A=M*2.4,B=.16+.39*s.rand();i.push(new je().makeScale(B,B,B).setPosition(x.x+_*Ia(A),x.y+I*k*.56,x.z+_*ss(A)))}}}}s.batch(a),s.root.add(a),Fc(s,o,i),qc(s,r)}function Fc(s,e,t){const a=`${Ya}
    vec3 blush=mix(vec3(.32,.68,1.),vec3(1.,.092,.235),heat);
    vec3 ivory=mix(vec3(.84,.97,1.),vec3(1.,.72,.59),heat);`,o=s.shader(`${a}
    float grain=n(p.xz*4.8+p.y*2.);
    float lit=clamp(.27+.5*height+.5*grain,.0,1.);
    vec3 c=mix(blush*.36,ivory*1.25,lit*lit);
    gl_FragColor=vec4(mix(haze,c,exp(-.00046*dist*dist)),.54+.43*grain);`,"height=p.y;p*=.91+.08*sin(p.x*11.+p.z*8.);"+Dc,"alpha","varying float height;");o.side=Ue,Do(s,new So(1,2),o,e);const i=s.shader(`${a}
    vec2 q=v*2.-1.;
    float r=length(q), a=bearingAngle(q)+seed*6.28;
    float lobe=mix(.56+.36*cos(6.*a),.73+.19*cos(5.*a),heat);
    float edge=1.-smoothstep(lobe-.12,lobe+.07,r);
    vec3 c=mix(blush,ivory,.62*seed+.38*r)+pearl*exp(-r*9.);
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),edge*.88);`,`
    seed=fract(float(gl_InstanceID)*.61803);
    p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float seed;");i.side=Ue,Do(s,new W,i,t)}function qc(s,e){const t=new H;s.wire(t,s.brass,.028,[0,1.58,0],[0,3.54,0]),s.ring(t,s.brass,1.62,.092),s.ring(t,s.gold,1.51,.021),s.ring(t,s.brass,1.44,.064).rotation.y=1.13,s.ring(t,s.gold,1.38,.023).rotation.x=.93,s.ring(t,s.brass,1.21,.045).rotation.set(1.34,.04,-.54,"ZXY"),s.spin(t,s.brass,0,0,0,[[0,-2.14],[.16,-1.72],[.037,-1.49],[.037,1.52],[.18,1.69],[0,2.1]],12);for(let a=0;a<48;a++){const o=a*fr/48;s.put(t,s.gold,new J(.032,a%4?.086:.24,.049),1.46*ss(o),1.46*Ia(o),0).rotation.z=-o}s.ball(t,s.gold,.26,0,0,0),s.ball(t,s.gold,.12,0,-2.11,0),s.repeat(s,t,e.length,(a,o,i)=>{a.position.copy(e[o]),a.position.y-=3.52,a.rotation.y=.85*o+i*.086+.16*ss(.26*i+o)})}function Bc(s,e){const t=s.shader(`${Ya}
    vec2 q=v*2.-1.;
    float r=length(q*vec2(1.46+.47*q.y,1.));
    float notch=.21*exp(-abs(q.x)*16.)*step(q.y,0.);
    float alpha=1.-smoothstep(.72,.98,r+notch);
    vec3 c=mix(vec3(.61,.91,1.),vec3(1.,.35,.49),heat)+pearl*(.49+.44*q.y);
    gl_FragColor=vec4(c,alpha*fade*exp(-.00054*dist*dist));`,`
    float id=float(gl_InstanceID), age=fract(id*.618+t*(.044+.011*sin(id)));
    fade=smoothstep(.0,.08,age)*(1.-smoothstep(.96,1.,age));
    float a=id*2.4+t*1.34;
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.91*vec2(sin(a*.51),cos(a*.47));
    centre.y+=.08+10.*(1.-age);
    p.x*=.63+.32*sin(a*1.46);
    p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float fade;");t.side=Ue;const a=Array.from({length:1152},(o,i)=>{const r=e?Js[i%2]*(8+22*s.rand()):58*s.rand()-10,n=s.stairs&&Math.abs(r-16)<7?11:7.3,l=Js[(i>>1)%2]*(n+(e?21:10)*s.rand()),c=.085+.15*s.rand();return new je().makeScale(c,c,c).setPosition(l,0,r)});Do(s,new W,t,a)}const{PI:ht,sin:Rt,cos:as}=Math,Oc=ht*2,jt=[-1,1],Eo="p=(instanceMatrix*vec4(p,1.)).xyz;",ea=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.44,.76,1.),vec3(1.,.60,.18),heat);
  vec3 pearl=mix(vec3(.78,.94,1.),vec3(1.,.88,.66),heat);`,vr=`
  vec2 grid=dome*145., cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell-7.),hash(cell+42.));
  float starlight=smoothstep(.86,1.,hash(cell))*exp(-dot(delta,delta)*83.);`,gr=`
  vec3 axes[3]=vec3[3](normalize(vec3(-.19+.078*sin(t*.11),.245+.065*cos(t*.13),-1.)),
    normalize(vec3(.199+.083*cos(t*.091),.236+.073*sin(t*.14),-1.)),
    normalize(vec3(.037+.12*sin(t*.079),.413+.05*cos(t*.09),-1.)));
  vec3 light[3]=vec3[3](mix(pearl,gilt,.53),mix(vec3(.28,.69,1.),vec3(1.,.069,.012),heat),vec3(.073,.29,1.));`,Wc=`${vr}${gr}
  vec3 c=vec3(.004,.006,.026)+mix(vec3(.048,.15,.38),vec3(.32,.08,.105),heat)*exp(-y*5.);
  c+=pearl*starlight*1.5;
  float sum=0.;
  for(int j=0;j<3;j++){
    float f=float(j), radius=.069-.014*f;
    vec3 off=d-axes[j];
    float r=length(off), u=r/radius, a=bearingAngle(off.xy);
    float limb=sqrt(max(0.,1.-u*u));
    float granules=n(off.xy*112.+vec2(.08*t,f*33.));
    float fire=.75+.25*sin(19.*a+.23*t+f*7.)*sin(a*7.-u*3.);
    vec3 face=light[j]*(.63+limb*1.79+granules*.63)+pearl*(.25-.092*f)*limb*limb;
    c+=light[j]*(.39*exp(-r*6.8)+.68*fire*exp(-abs(u-1.)*2.1));
    float arc=r-(.205+.061*f);
    vec3 dispersion=exp(-abs(arc+vec3(-.003,0.,.003))*296.);
    c+=dispersion*mix(light[j],pearl,.44)*(.18+.16*cos(a*3.+t*.12));
    c=mix(face,c,smoothstep(radius-.001,radius+.001,r));
    sum+=cos(74.*r-t*.24+f)*exp(-r*3.);
  }
  c+=pearl*sum*sum*.038;`,Hc=`
  float rho=length(d.xz);
  float turn=bearingAngle(d.xz)/6.283185307;
  float pixel=length(fwidth(d.xz))*.159155/max(.001,rho);`,Gc=`${vr}${Hc}
  vec3 c=vec3(.003,.009,.038)+haze*exp(-y*4.)+pearl*starlight*.89;
  float u=log(1.+length(dome)*4.)*6.2;
  float du=max(.0001,fwidth(u));
  float a=turn+.003*t;
  vec3 pitch=vec3(24.,96.,384.);
  vec3 width=max(vec3(.0005),pixel*pitch);
  vec3 offset=abs(fract(a*pitch+.5)-.5);
  vec3 line=(1.-smoothstep(vec3(0.),width,offset))*(1.-smoothstep(.2,.48,width));
  float gap=abs(fract(u+.5)-.5);
  float bus=1.-smoothstep(.004,.004+du,gap);
  float rail=1.-smoothstep(.0,du,abs(gap-.109));
  float tick=line.y*(1.-smoothstep(.07,.17,gap))+line.z*.65*(1.-smoothstep(.016,.052,gap));
  float pin=length(vec2(gap,offset.x*.75));
  float pulse=.55+.45*cos(a*75.398224+u*2.3-t*1.2);
  vec3 ink=mix(vec3(.09,.68,1.),gilt,.5+.5*cos(u*1.8));
  float branch=abs(fract(a*96.+clamp(gap-.23,0.,.11)*4.+.5)-.5);
  float via=(1.-smoothstep(0.,width.y,branch))*(1.-smoothstep(.14,.37,width.y));
  float circuit=.78*bus+.26*rail+.42*line.x+tick+.22*via*smoothstep(.12,.22,gap);
  c+=smoothstep(.046,.16,rho)*(ink*circuit+pearl*pulse*(2.8*exp(-pin*43.)+.34*exp(-pin*8.)));
  float iris=abs(rho-.134);
  c+=pearl*(2.4*exp(-iris*223.)+.26*exp(-iris*23.)+1.9*exp(-rho*28.));
  c+=gilt*exp(-iris*54.)*(.6+.38*cos(turn*150.79645+t*.46))*smoothstep(.04,.1,rho);`,Si={trisol_syzygy_plain:{body:Wc,sculpt:jc,fogHex:8734562,warmSun:16764830,warmWater:16045764,warmGlow:1970468},sophon_sky_lattice:{body:Gc,sculpt:Yc,fogHex:2374504,warmSun:11855103,warmWater:10935551,warmGlow:662582}};function Nc(s,e){if(!Object.hasOwn(Si,s))return;const{body:t,sculpt:a,fogHex:o,warmSun:i,warmWater:r,warmGlow:n}=Si[s],l=new L,c={color:o,density:.013,background:461336,sunPosition:[2,9,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},d=`${ea}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.071,y)),1.);`;function h(p){const f=[];for(const w of jt)if(e)for(const S of jt)f.push([w*14,S*24,Math.atan2(-w*.83,-S)],[w*24,S*14,Math.atan2(-w,-S*.83)]);else for(let S=0;S<5;S++){const x=S===2&&p.stairs?19:S===4?18:14.8;f.push([w*x,43-14*S,-w*.94])}const m=f.map(([w,S,x])=>new je().makeRotationY(x).setPosition(w,0,S));a(p,m);const u=new L,v=new L,g=new L,y=[[l,2111072,o],[u,12115199,i],[v,11060991,12636920],[g,2503768,4338260],[p.stone.color,7111332,4213346],[p.basalt.color,1911624,1580078],[p.brass.color,11720959,15246420],[p.brass.emissive,1189960,4988166],[p.gold.color,11067647,16760418],[c.waterTint,10409215,r],[c.waterGlow,529454,n]].map(([w,S,x])=>[w,new L(S),new L(x)]);return w=>{const S=te.smoothstep(w,.28,.9);for(const[x,k,M]of y)x.lerpColors(k,M,S);p.gold.color.multiplyScalar(2.6),c.sunColor=u.getHex(),c.hemiSky=v.getHex(),c.hemiGround=g.getHex(),c.sunIntensity=2.3+S*.82,c.hemiIntensity=1.15}}return{sky:d,fog:c,haze:l,build:h}}function yr(s,e,t,a){const o=new ge(e,t,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,s.root.add(o)}function Uc(s,e,t){s.batch(e);for(const a of e.children)a instanceof U&&yr(s,a.geometry,a.material,t)}function Ra(s,e,t,a){s.repeat(s,e,t.length,(o,i,r)=>{o.matrixAutoUpdate=!1,a(o,i,r),o.updateMatrix(),o.matrix.premultiply(t[i])})}function Vc(s,e,t){const o=s.shader(`${ea}
    vec2 q=2.*v-1.;
    float stroke=min(abs(length(q)-.59),abs(q.x)+max(0.,abs(q.y)-.9));
    float glow=1.-smoothstep(.028,.029+fwidth(stroke),stroke);
    gl_FragColor=vec4(mix(gilt,pearl,seed)*2.,glow*fade*exp(-.00035*dist*dist));`,`
    float id=float(gl_InstanceID);
    seed=fract(id*.618);
    float age=fract(id*.373+t*(.034+.011*seed));
    float a=age*8.+floor(seed*4.)*1.57+sin(id)*.29+t*.18;
    fade=sin(age*3.14159);
    vec3 stream=vec3((3.+seed*2.)*cos(a),.7+age*12.+.48*sin(id),3.+2.6*sin(a));
    p=(instanceMatrix*vec4(stream,1.)).xyz+transpose(mat3(viewMatrix))*p*(.55+seed);`,"add","varying float fade,seed;"),i=.26;yr(s,new W(i,i),o,Array.from({length:e.length*25},(r,n)=>e[n%e.length]))}function jc(s,e){const t=new H;for(const l of jt){for(const c of jt)s.bevel(t,s.basalt,.85,11.6,.72,c*4,5.7,l,.12),s.bevel(t,s.brass,.13,11.5,.1,c*3.8,5.75,l+.38),s.bevel(t,s.stone,1.38,1.6,1.35,c*4,.7,l,.13);s.ring(t,s.basalt,4,.41,0,11.5,l,ht),s.ring(t,s.brass,3.66,.08,0,11.5,l+.23,ht),s.ring(t,s.gold,4.07,.037,0,11.5,l+.41,ht)}s.put(t,s.brass,new V(.42,.42,3.5,24),0,15.3).rotation.x=ht/2,s.ring(t,s.brass,1.4,.11,0,15.3,1.45),s.ring(t,s.gold,1.05,.044,0,15.3,1.45),s.ring(t,s.brass,1.23,.063,0,15.3,1.45).rotation.x=.94;for(let l=-8;l<=8;l++){const c=l*.036;s.bevel(t,s.brass,.067,l%4===0?.73:.36,.1,11.58*Rt(c),15.3-11.58*as(c),-.08).rotation.z=c}for(const l of[11.4,11.76])s.ring(t,s.gold,l,.028,0,15.3,0,.61).rotation.z=-ht/2-.305;Uc(s,t,e);const a=new H;for(const l of jt)s.bevel(a,s.brass,.08,11,.08,.14*l,-5.5,0);s.spin(a,s.brass,0,-11.55,0,[[0,-1.32],[.36,-.72],[.93,-.25],[.97,.1],[.55,.61],[.22,1],[0,1.02]],32),s.ring(a,s.gold,1.01,.04,0,-11.56).rotation.x=ht/2,s.ring(a,s.brass,1.36,.057,0,-11.55),s.ring(a,s.brass,1.18,.042,0,-11.55).rotation.y=.76,Ra(s,a,e,(l,c,d)=>{l.position.set(0,15.3,0),l.rotation.set(0,0,.186*Rt(d*(.68+.037*c)+c*1.4))});const o=s.shader(`${ea}${gr}
    vec3 eye=normalize(cameraPosition-p), N=normalize(grad), R=reflect(-eye,N);
    float rim=pow(1.-clamp(abs(dot(N,eye)),0.,1.),2.7);
    vec3 c=mix(vec3(.013,.021,.063),vec3(.42,.65,.95),smoothstep(.0,.68,R.y));
    c+=pearl*(exp(-abs(R.y)*31.)+rim*.88)+gilt*.32*exp(-abs(R.y+.17)*16.);
    for(int j=0;j<3;j++){
      float r=length(R-axes[j]);
      c+=light[j]*(4.*exp(-r*r*166.)+.74*exp(-r*5.));
    }
    gl_FragColor=vec4(mix(haze,c,exp(-.00016*dist*dist)),1.);`,"grad=mat3(instanceMatrix)*normal;"+Eo,"solid","varying vec3 grad;"),i=new H,r=Array.from({length:25},(l,c)=>{const d=ht*c/24;return[Rt(d)*(.63+.32*as(d)),-1.52*as(d)]});s.spin(i,o,0,0,0,r,32).rotation.z=ht/2;const n=s.shader(`${ea}
    gl_FragColor=vec4(pearl,pow(1.-v.x,2.)*.85*exp(-dist*.026));`,Eo);s.ring(i,n,2.1,.054,0,0,-2.1,2.45).rotation.set(-ht/2,0,-ht/2),Ra(s,i,e,(l,c,d)=>{const h=d*.31+c*2.39;l.position.set(2.1*as(h),6.4+.68*Rt(d*.47+c),4.3+2.1*Rt(h)),l.rotation.set(0,ht/2-h,0)})}function Yc(s,e){const t=new H,a=s.shader(`${ea}
    vec2 uv=(v-.5)*vec2(5.,16.);
    vec3 eye=normalize(cameraPosition-p);
    float rim=pow(1.-abs(dot(eye,normalize(grad))),2.);
    float edge=min(2.5-abs(uv.x),8.-abs(uv.y));
    float track=abs(uv.x)+.31*clamp(abs(uv.y)-2.,0.,2.);
    vec2 route=vec2(track*3.,uv.y*.75);
    vec2 g=abs(fract(route+.5)-.5);
    vec2 aa=max(fwidth(route),vec2(.01));
    float etch=1.-smoothstep(.0,aa.x+.021,g.x);
    float pin=exp(-length(g)*17.);
    float ring=abs(length(uv)-1.81);
    float beam=exp(-abs(fract(uv.y*.071-t*.082+floor(route.x+.5)*.24)-.5)*22.);
    vec3 hue=mix(vec3(.048,.64,1.),gilt,.5+.48*sin(uv.y*.75));
    float trace=etch*(.13+.66*beam)+pin*1.6+exp(-ring*38.)+exp(-abs(edge-.16)*34.);
    vec3 c=hue*(.14+rim+trace)+pearl*(beam*.18+pin);
    gl_FragColor=vec4(c,clamp(.27+rim+trace,.0,.94)*exp(-.00018*dist*dist));`,"grad=mat3(instanceMatrix)*normal;"+Eo,"alpha","varying vec3 grad;");s.bevel(t,a,5,16,.34,0,9,0,.13);for(const o of jt){s.bevel(t,s.basalt,.38,16.9,.61,o*2.56,9,0,.09),s.bevel(t,s.brass,.073,16.6,.1,o*2.5,9,.31),s.bevel(t,s.basalt,5.3,.41,.62,0,9+o*8,0,.09),s.bevel(t,s.gold,4.76,.05,.08,0,9+o*7.9,.32);for(const i of jt)s.bevel(t,s.brass,.68,1.2,.73,o*2.53,9+i*7.59,0,.08)}Ra(s,t,e,(o,i,r)=>{o.position.set(0,.35*Rt(i+r*.36),0),o.rotation.set(-.057,.12*Rt(i*2.4),.065*as(i))});for(const o of jt){const i=new H,r=2.14+o*.48;s.ring(i,s.brass,r,.087),s.ring(i,s.gold,r-.18,.032),s.ring(i,s.brass,r-.34,.052).rotation.y=.63;for(let n=0;n<12;n++){const l=Oc*n/12;s.bevel(i,s.gold,.06,n%3===0?.37:.16,.1,-r*Rt(l),r*as(l),0).rotation.z=l}o<0&&s.put(i,s.gold,new Ke(.58)),Ra(s,i,e,(n,l,c)=>{n.position.set(0,8.35+.47*Rt(l+c*.36),3.7),n.rotation.set(.55*o+.27*as(c*.27+l),o*c*.31+l*.66,o*c*.16)})}Vc(s,e)}const{PI:na,sin:$a,cos:br}=Math,xr=na*2,As=[-1,1],ta=je,la="p=(instanceMatrix*vec4(p,1.)).xyz;",ls=`
  float heat=smoothstep(.28,.90,H);
  vec3 brass=mix(vec3(.48,.74,1.),vec3(1.,.47,.108),heat);
  vec3 silver=mix(vec3(.72,.91,1.),vec3(1.,.85,.61),heat);`,Xc=`
  vec3 umber=mix(vec3(.016,.036,.076),vec3(.076,.016,.018),heat);
  vec3 dust=mix(vec3(.28,.47,.65),vec3(1.,.28,.049),heat);
  vec3 c=umber+exp(-y*3.4)*dust*1.25;
  vec3 pole=normalize(vec3(-.052,.306,-1.));
  vec3 east=normalize(cross(pole,vec3(0,1,0)));
  vec2 q=mat2(.96,-.28,.28,.96)*vec2(dot(d,east),dot(d,cross(east,pole)));
  q/=max(.1,dot(d,pole));
  float r=length(q), edge=abs(r-.185);
  c+=brass*(.62*exp(-edge*9.)+.55*exp(-edge*60.));
  vec3 face=vec3(q/.185,sqrt(max(0.,1.-r*r/.034225)));
  float latitude=face.y-.145*face.z;
  vec2 jet=vec2(q.x*13.+.014*t,latitude*18.);
  jet.y+=.49*n(jet*.8)+.22*n(jet*2.7);
  float bands=.36*n(jet)+.32*n(jet*2.5)+.18*n(jet*8.)+.14*sin(jet.y*9.);
  float light=dot(face,vec3(.83,.46,-.32));
  vec3 cloud=mix(dust*.29,silver,bands)*smoothstep(-.17,.71,light);
  cloud*=.55+.45*smoothstep(.008,.025,abs(latitude+.123));
  vec3 globe=umber*.72+cloud*(brass*.82+.34)+brass*.68*exp(-face.z*6.);
  c=mix(globe,c,smoothstep(.183,.186,r));
  c+=silver*exp(-edge*484.)*(.44+1.9*max(light,0.));
  float orbit=length(vec2(q.x,q.y*6.8));
  float grain=.53+.3*sin(orbit*411.)+.17*sin(orbit*964.);
  float belts=smoothstep(.223,.26,orbit)*(1.-smoothstep(.324,.33,orbit));
  belts*=.23+.77*smoothstep(.002,.006,abs(orbit-.293));
  float rim=exp(-abs(orbit-.36)*345.)+.49*exp(-abs(orbit-.213)*230.);
  float nearArc=max(step(q.y,0.),step(.185,r));
  c+=silver*nearArc*(belts*grain+rim)*(.55+smoothstep(-.23,.26,q.x));
  vec3 satellite=normalize(vec3(.155,.485,-1.));
  float moon=length(d-satellite);
  float crescent=smoothstep(.034,.036,length(d-satellite+vec3(.011,.005,0.)));
  c=mix(umber*1.4+silver*2.6*crescent,c,smoothstep(.034,.036,moon));
  c+=silver*.25*exp(-moon*29.);
  vec2 wind=vec2(4.*d.x+3.*d.z-t*.013,y*23.);
  wind.y+=n(dome*8.)+n(wind*.82);
  float veil=.49*n(wind)+.32*n(wind*2.6)+.19*n(wind*7.);
  float gust=smoothstep(.23,.77,veil)*exp(-y*5.)*(.25+.75*smoothstep(.11,.23,r));
  c=mix(c,dust+brass*veil*1.8,min(1.,gust*1.47));
  c+=silver*exp(-y*11.)*(.36+1.7*exp(-abs(d.x-.24)*7.));`,Zc=`
  vec3 deep=mix(vec3(.005,.017,.041),vec3(.009,.004,.046),heat);
  vec3 c=deep*(.54+n(dome*7.));
  vec2 stars=dome*136., cell=floor(stars);
  vec2 dotUV=fract(stars)-.17-.66*vec2(hash(cell+4.),hash(cell-2.));
  c+=silver*smoothstep(.83,1.,hash(cell))*exp(-dot(dotUV,dotUV)*107.)*1.49;
  float x=d.x+.24*d.z;
  float crease=y-.218-.57*x*x-.38*d.x;
  float depth=abs(crease);
  vec2 uv=vec2(x*6.+d.z*3.,sqrt(.02+depth)*10.);
  uv.x+=uv.y*mix(-.36,.51,step(0.,crease));
  vec2 f=fract(uv);
  vec3 lines=abs(fract(vec3(uv,uv.x+uv.y)+.5)-.5);
  float mesh=min(lines.z,min(lines.x,lines.y));
  float joint=length(lines.xy);
  float facet=hash(floor(uv)+step(1.,f.x+f.y)*33.);
  float phase=9.*x+sqrt(depth)*12.+facet*1.2+.22*sin(t*.17);
  vec3 prism=.515+.48*cos(phase+vec3(0.,2.15,4.23));
  prism=mix(vec3(.23,.67,1.)+.29*prism,prism,heat);
  float wing=exp(-depth*mix(30.,7.,step(0.,crease)));
  float raylet=exp(-abs(fract(uv.y*3.)-.5)*46.);
  c+=prism*wing*(.09+.72*facet*facet+.35*raylet);
  c+=silver*(.13*exp(-mesh*76.)+2.6*exp(-joint*51.))*(.12+wing);
  c+=prism*(1.9*exp(-depth*47.)+.34*exp(-depth*7.));
  c+=silver*(2.5*exp(-depth*490.)+.48*exp(-abs(crease-.029)*348.));
  float layer=y-.087-.023*d.x;
  c+=brass*(.68*exp(-abs(layer)*245.)+.17*exp(-abs(layer)*16.));
  c+=silver*.38*exp(-abs(fract(layer*65.)-.5)*33.-abs(layer)*29.);
  vec2 slit=mat2(.89,.456,-.456,.89)*d.xz;
  float cut=abs(slit.x)+.19*pow(abs(slit.y),5.);
  c+=y*(silver*4.*exp(-cut*448.)+prism*1.53*exp(-cut*53.)+.12*exp(-cut*8.));`;function Kc(s,e){const t=s==="brutalist_desert_cathedral";if(!t&&s!=="two_d_foil_horizon")return;const a=new L,o={color:t?15042894:4668285,background:526621,density:t?.016:.011,sunPosition:[7,8,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},i=`${ls}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t?Xc:Zc}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.078,y)),1.);`;function r(n){const l=[];for(const u of As)if(e)for(const v of As)l.push([u*13,v*24,Math.atan2(-u,-v*.76)],[u*24,v*13,Math.atan2(-u*.76,-v)]);else for(let v=0;v<5;v++){const g=v===2&&n.stairs?18:v===4?19:14;l.push([u*g,43-v*14,-u*(na/2-.53)])}const c=l.map(([u,v,g])=>new ta().makeRotationY(g).setPosition(u,0,v));t?Qc(n,c):t0(n,c);const d=new L,h=new L,p=new L,m=[[a,t?9481153:1456484,o.color],[d,12772863,t?16760950:16768688],[h,13557487,t?16767916:11841267],[p,3229032,t?11881771:6894965],[n.stone.color,12241882,t?12416080:3355476],[n.basalt.color,3491683,t?4597555:1249574],[n.brass.color,11919359,16166484],[n.brass.emissive,858930,4200196],[n.gold.color,12318463,16757336],[o.waterTint,13033215,t?16766373:14734591],[o.waterGlow,397354,t?3477252:722467]].map(([u,v,g])=>[u,new L(v),new L(g)]);return u=>{const v=te.smoothstep(u,.28,.9);for(const[g,b,y]of m)g.lerpColors(b,y,v);n.gold.color.multiplyScalar(2.4),o.sunColor=d.getHex(),o.hemiSky=h.getHex(),o.hemiGround=p.getHex(),o.sunIntensity=2.3+v*.8,o.hemiIntensity=1.21}}return{sky:i,fog:o,haze:a,build:r}}function Ss(s,e,t,a){const o=new ge(e,t,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,s.root.add(o)}function wr(s,e,t){s.batch(e);for(const a of e.children)a instanceof U&&Ss(s,a.geometry,a.material,t)}function Qc(s,e){const t=new H,a=[],{stone:o,basalt:i,brass:r,gold:n}=s;for(const l of As){for(const[d,h,p,f,m]of[[i,3.35,2.38,26,3.58],[o,3.66,1.52,24,4.03],[r,3.47,.09,21.8,4.15]]){const u=new Xt;u.moveTo(l*h,-.4),u.lineTo(l*h,9),u.quadraticCurveTo(l*h,14.7,0,18.3),u.lineTo(0,f-2.1),u.lineTo(l*1.45,f),u.lineTo(l*(h+p),10),u.lineTo(l*(h+p),-.4),u.closePath(),s.put(t,d,new Zt(u,{depth:m,bevelThickness:.045,bevelSize:.035,bevelSegments:1,curveSegments:12}),0,0,-m/2)}const c=new Xt;c.moveTo(-6,-.4),c.lineTo(-5.3,10),c.lineTo(-1.6,21.5),c.lineTo(-1,15),c.quadraticCurveTo(-4.6,10,-4.55,-.4),s.put(t,o,new Zt(c,{depth:.91,bevelEnabled:!1}),l*3.13+.455,0,0).rotation.y=-na/2;for(let d=0;d<5;d++){const h=l*(2.83+d*.52),p=22.8-d*1.93,f=-2.69;s.put(t,i,new V(.23,.26,p,10),h,p/2,f),s.put(t,r,new V(.25,.25,.19,10),h,p-.14,f),s.put(t,n,new V(.247,.247,.07,10),h,p-.57,f),s.put(t,r,new J(.046,p-.92,.04),h,p/2-.46,f+.24)}for(let d=0;d<5;d++){const h=7.6-d*.68,p=l*(3.52+d*.48);s.bevel(t,i,.34,h,1.3,p,h/2,1.96),s.bevel(t,r,.085,h-.15,.19,p,h/2,2.64)}for(let d=0;d<3;d++)s.bevel(t,i,.48,4.6+d,.42,l*(.42+.69*d),17.8-.84*d,2.04).rotation.z=-l*.18,s.bevel(t,n,.055,4+d,.08,l*(.42+.69*d),17.8-.84*d,2.27).rotation.z=-l*.18;s.bevel(t,r,1.8,.56,1.49,l*4.43,10.48,2.37),s.bevel(t,n,1.49,.098,.28,l*4.43,10.22,3.09);for(const d of e)a.push(d.clone().multiply(new ta().makeTranslation(l*4.43,5.13,3.17)))}s.bevel(t,r,.26,9.3,.35,0,13.9,1);for(const[l,c,d]of[[r,3.32,.206],[i,3.08,.15],[n,3.03,.044]])s.ring(t,l,c,d,0,9.3,1);for(let l=0;l<72;l++){const c=l*xr/72;s.put(t,l%6?r:n,new J(.044,l%6?.17:.36,.09),3.28*$a(c),9.3+3.28*br(c),1.207).rotation.z=-c}wr(s,t,e),Jc(s,e),e0(s,a)}function Jc(s,e){const t=new H,a=s.shader(`${ls}
    vec3 eye=normalize(cameraPosition-p);
    float shine=abs(dot(eye,normalize(facet)));
    float streak=n(vec2(v.x*8.,v.y*184.));
    float spec=exp(-abs(shine-.73)*17.)+.36*pow(shine,14.);
    vec3 c=brass*(.055+shine*shine*.46+streak*.14)+silver*spec*.85;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"facet=mat3(instanceMatrix)*normal;"+la,"solid","varying vec3 facet;");for(let r=0;r<18;r++){const n=new Xt;n.moveTo(.04,.44),n.quadraticCurveTo(-.52,1.8,.12,2.92),n.lineTo(1,2.71),n.quadraticCurveTo(.14,1.8,.18,.44),s.put(t,a,new Zt(n,{depth:.058,bevelEnabled:!1,curveSegments:5})).rotation.set(0,.64,r*xr/18,"ZXY")}s.ring(t,s.brass,1.12,.048,0,0,.19),s.spin(t,s.brass,0,0,0,[[0,-.52],[.56,-.1],[.51,.39],[.21,.86],[0,1]],24).rotation.x=na/2,s.ring(t,s.gold,.43,.036,0,0,.54);const o=e.map(r=>r.clone().multiply(new ta().makeTranslation(0,9.3,1))),i=new ta;s.repeat(s,t,e.length,(r,n,l)=>{r.matrixAutoUpdate=!1,r.matrix.multiplyMatrices(o[n],i.makeRotationZ(n+l*(.082+.034*$a(n))))})}function e0(s,e){const t=s.shader(`${ls}
    float x=v.x+.009*sin(p.y*2.+t+seed)+.015*(1.-v.y)*sin(p.y*3.+t*2.);
    float fall=sqrt(1.02-v.y)*17.-t*3.1;
    float stream=n(vec2(x*19.+seed,fall*.41))+.52*n(vec2(x*93.,fall*2.7));
    float glint=smoothstep(.72,.93,n(vec2(x*201.,fall*21.)));
    float fade=smoothstep(0.,.16,min(x,1.-x))*smoothstep(0.,.12,v.y);
    vec3 c=brass*(.67+stream)+silver*(glint+stream*stream*.77);
    gl_FragColor=vec4(c,fade*stream*exp(-dist*.014));`,"seed=float(gl_InstanceID)*4.3;"+la,"add","varying float seed;");Ss(s,new W(1.69,10.22),t,e);const a=s.shader(`${ls}
    vec2 q=v*2.-1.;
    float dust=n(q*3.+vec2(seed,-t*.32))+.47*n(q*7.+t*.41);
    float density=exp(-dot(q,q)*4.9)*dust;
    gl_FragColor=vec4(brass+silver*.36,density*exp(-dist*.022));`,`
    seed=float(gl_InstanceID);
    vec3 centre=instanceMatrix[3].xyz;
    vec2 side=vec2(centre.z-cameraPosition.z,cameraPosition.x-centre.x);
    p.xz=side*p.x/max(.001,length(side));
    p+=centre;
    p.y-=4.6;`,"add","varying float seed;");Ss(s,new W(5.1,3.8),a,e);const o=s.shader(`${ls}
    float spot=exp(-dot(v-.5,v-.5)*18.);
    gl_FragColor=vec4(silver*1.9,spot*fade*exp(-dist*.023));`,`
    float id=float(gl_InstanceID);
    float age=fract(id*.618+t*(.24+.09*sin(id)));
    fade=sin(age*3.14159);
    float x=sin(id*4.32)*(.64+age*1.3);
    vec3 drop=vec3(x,-5.+age*(1.-age)*(4.+3.*cos(id)),age*.51);
    p=(instanceMatrix*vec4(drop,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add","varying float fade;");Ss(s,new W(.112,.112),o,e.flatMap(i=>Array(84).fill(i)))}function t0(s,e){const t=new H,a=s.shader(`${ls}
    vec3 ray=reflect(normalize(p-cameraPosition),normalize(face));
    float gleam=abs(ray.y-.16-.39*ray.x*ray.x);
    float seam=abs(fract(p.y*1.13)-.5);
    float strut=abs(sin((ray.x-ray.z)*14.));
    vec3 c=vec3(.007,.009,.023)+vec3(.084,.15,.41)*exp(-gleam*6.);
    c+=silver*(.46*exp(-gleam*59.)+.12*exp(-strut*6.));
    c+=brass*.4*exp(-seam*41.);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00013)),1.);`,"face=mat3(instanceMatrix)*normal;"+la,"solid","varying vec3 face;");s.bevel(t,s.basalt,6.6,1.1,5.9,0,.26,0,.14),s.bevel(t,s.brass,6.28,.13,5.58,0,.85,0),s.bevel(t,a,5,6.2,3,0,3,-.88,.17);for(const o of As){s.bevel(t,a,1.52,6.4,4.9,1.95*o,3.16,0,.14),s.bevel(t,s.brass,.18,6.24,5,1.28*o,3.24,0),s.bevel(t,s.gold,.046,5.9,.05,1.28*o,3.25,2.52);for(let i=0;i<5;i++){const r=4.8-.56*i;s.bevel(t,s.brass,.11,r,.31,o*(1.59+i*.21),r/2+.92,2.46)}}s.bevel(t,s.gold,.083,5.58,.16,0,3.41,1.61),s.ring(t,s.brass,1.37,.104,0,3.92,1.79),s.ring(t,s.gold,1.11,.031,0,3.92,1.8),s.ball(t,a,.83,0,3.92,1.8);for(let o=0;o<5;o++){const i=s.group(t,0,6.55+.45*o+.053*o*o,0,o*o*.021);s.bevel(i,a,5.43,.39-o*.05,5.04,0,0,0),s.bevel(i,s.brass,5.47,.046,5.08,0,.19-o*.025,0)}wr(s,t,e),s0(s,e),a0(s,e)}const Sr=`${ls}
  vec3 eye=normalize(cameraPosition-p);
  float incidence=abs(dot(eye,normalize(face)));
  vec3 film=.54+.45*cos(vec3(.29,2.46,4.41)+incidence*8.+v.x*1.6+seed);
  film=mix(vec3(.16,.41,.76)+film*.29,film,heat);`;function s0(s,e){const t=s.shader(`${Sr}
    vec2 q=abs(v-.5)*2.;
    float edge=max(q.x,q.y);
    vec2 plan=abs(fract(q*8.+.5)-.5);
    float ruled=exp(-min(plan.x,plan.y)*31.);
    float aperture=abs(length(q)-.57);
    float ticks=abs(sin(bearingAngle(v-.5)*36.));
    float dial=exp(-aperture*89.)+exp(-abs(aperture-.09)*112.-ticks*4.);
    float border=exp(-abs(edge-.96)*54.)+smoothstep(.974,1.,edge);
    float crosshair=exp(-min(q.x,q.y)*126.);
    vec3 c=film*(.57+.36*ruled)+silver*(border+dial+crosshair)+brass*border;
    float a=.23+.09*ruled+.51*border+.46*dial+.25*crosshair;
    gl_FragColor=vec4(c,a*exp(-dist*dist*.00016));`,`
    seed=float(gl_InstanceID);
    float j=mod(seed,13.), lift=j/12.;
    float a=.48+j*.318+lift*(sin(.24*t+seed*.04)*.22+t*.065);
    float tilt=lift*(1.17+.28*sin(.24*t+seed));
    mat2 hinge=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
    mat2 turn=mat2(cos(a),-sin(a),sin(a),cos(a));
    p=vec3(p.x,0.,p.y)*(1.-lift*.22);
    p.yz=hinge*p.yz;
    p.z+=lift*3.46;
    p.xz=turn*p.xz;
    p.y+=10.+j*.87+j*j*.047+lift*.26*sin(.61*t+seed);
    face=vec3(0.,1.,0.);
    face.yz=hinge*face.yz;
    face.xz=turn*face.xz;
    face=mat3(instanceMatrix)*face;
    ${la}`,"alpha","varying vec3 face; varying float seed;");t.forceSinglePass=!0,Ss(s,new W(5.43,5.04),t,e.flatMap(a=>Array(13).fill(a)))}function a0(s,e){const t=new H;for(const r of As){s.put(t,s.brass,new J(.089,4,.09),r*2,0,0),s.put(t,s.brass,new J(4,.086,.09),0,r*2,0),s.put(t,s.gold,new J(.032,5.65,.032)).rotation.z=r*na/4;for(const n of As)s.put(t,s.gold,new J(.18,.18,.18),r*2,n*2,0)}const a=new ta;s.repeat(s,t,e.length*3,(r,n,l)=>{const c=n%3,d=n*2.4+l*.097;r.position.set(3.9*br(d),7.3+4.9*c+.5*$a(d*2),3.9*$a(d)),r.rotation.set(.44+c*.32,-d,.74+c*.62,"YXZ"),r.scale.setScalar(.54+c*.16),a.compose(r.position,r.quaternion,r.scale),r.matrixAutoUpdate=!1,r.matrix.multiplyMatrices(e[Math.floor(n/3)],a)});const o=s.shader(`${Sr}
    float line=min(1.-v.y-abs(v.x-.5)*2.,v.y);
    vec3 c=film*1.36+silver*exp(-abs(line)*12.);
    gl_FragColor=vec4(c,fade*exp(-dist*dist*.00021));`,`
    seed=float(gl_InstanceID);
    float age=fract(sin(seed*8.15)*327.1+t*(.031+.009*sin(seed)));
    fade=smoothstep(0.,.12,age)*(1.-smoothstep(.81,1.,age));
    float roll=seed*1.337+age*4.;
    float a=seed*1.743+age*3.2;
    p.xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*p.xy*(.61+.39*cos(seed*7.9));
    vec3 side=vec3(cos(a),0.,sin(a));
    face=mat3(instanceMatrix)*vec3(-side.z,0.,side.x);
    p=side*(p.x+.17*p.y+4.48+.92*sin(seed))+vec3(0.,p.y+1.+age*23.,0.);
    ${la}`,"add","varying vec3 face; varying float seed,fade;"),i=new Be;i.setAttribute("position",new Ne([-.17,0,0,.17,0,0,0,.85,0],3)),i.setAttribute("uv",new Ne([0,0,1,0,.5,1],2)),Ss(s,i,o,e.flatMap(r=>Array(65).fill(r)))}const{PI:os,cos:o0,sin:i0}=Math,Ys=[-1,1],Qo=je,Fa="p=(instanceMatrix*vec4(p,1.)).xyz;",sa=`
  float heat=smoothstep(.28,.90,H);
  vec3 pearl=mix(vec3(.64,.86,1.),vec3(1.,.84,.57),heat);
  vec3 fire=mix(vec3(.11,.38,1.),vec3(1.,.34,.056),heat);`,r0=`
  vec3 sun=normalize(vec3(-.122,.202,-1.));
  float radius=length(d-sun), shaft=exp(-radius*4.);
  vec3 blue=mix(vec3(.054,.125,.246),vec3(.078,.106,.195),heat);
  vec3 light=mix(vec3(.6,.81,1.),vec3(1.37,.78,.34),heat);
  vec2 wind=d.xz/(y+.14)*vec2(1.5,2.1)+vec2(.019*t,0.);
  float curl=n(wind*.72+11.);
  wind+=curl+.32*n(wind*2.7);
  float veil=.5*n(wind)+.27*n(wind*2.6)+.16*n(wind*6.)+.07*n(wind*16.);
  vec2 low=vec2(5.*d.x+2.7*d.z+t*.016,28.*y);
  float bank=n(low+n(low*.43))*.7+.3*n(low*3.);
  vec3 c=mix(blue,haze*1.6,exp(-y*3.7));
  c+=light*(.28+shaft)*exp(-abs(y-.17)*6.);
  float clouds=smoothstep(.27,.75,veil+.26*(bank-.5)-.27*shaft);
  c=mix(c,blue*.48+haze*(.31+.25*bank)+light*shaft,clouds);
  c+=light*(shaft*(1.17+.28*bank)+2.6*exp(-radius*26.));
  c+=pearl*7.*(1.-smoothstep(.021,.024,radius));
  vec2 ridge=d.xz/max(.01,length(d.xz));
  for(int j=0;j<3;j++){
    float f=float(j);
    vec2 k=ridge*(6.+2.*f)+f*31.;
    float teeth=abs(n(k)*2.-1.)+.48*n(k*4.)+.18*n(k*12.)+.066*n(k*38.);
    float summit=(.075+teeth*.112)*(.75+.46*abs(d.x))*(1.-f*.264);
    float face=smoothstep(.0,.08,summit-y);
    vec3 rock=mix(blue*(1.1-.27*f),haze,.36+.56*face);
    rock+=light*shaft*(1.1-f*.41)+.14*pearl*bank;
    c=mix(c,rock,(1.-smoothstep(summit-.002,summit+.002,y))*(.61+f*.174));
  }
  c+=light*(.17+.39*bank+shaft)*exp(-y*16.);`,n0=`
  vec3 axis=normalize(vec3(0.,.31,-1.));
  vec2 q=vec2(d.x,dot(d,cross(vec3(1,0,0),axis)));
  q=mat2(.998,-.062,.062,.998)*q;
  float front=dot(d,axis), r=length(d-axis), edge=r-.207;
  float az=bearingAngle(q), bend=exp(-abs(edge)*7.);
  vec2 stars=d.xz/(1.+y)*183.;
  if(r<.85){
    float arc=(az+3.141593)*47.74648;
    stars=vec2(arc,199.*(r-.044/max(.2,r)));
  }
  vec2 cell=floor(stars);
  vec2 delta=fract(stars)-.17-.66*vec2(hash(cell+4.),hash(cell-2.));
  delta.x/=1.+5.*bend;
  vec3 dusk=mix(vec3(.075,.026,.26),vec3(.148,.032,.011),heat);
  vec3 c=vec3(.002,.003,.012)+dusk*(.13+.53*exp(-y*5.));
  c+=pearl*smoothstep(.89,1.,hash(cell))*exp(-dot(delta,delta)*54.)*(.92+2.*bend);
  float beam=1.08-.86*clamp(q.x*3.9,-1.,1.);
  float upper=smoothstep(-.05,.05,q.y);
  // Flaring wings ease the lensed arch back into the plane of the disk.
  float belt=abs(q.y);
  float wings=smoothstep(.12,.34,abs(q.x));
  float lens=r-.32*belt*belt-.216-.093*wings*exp(-belt*6.);
  float s=lens*(1.+.45*abs(q.x));
  float phase=s*218.+.64*sin(az*6.+t*.26+s*35.);
  float grain=n(vec2(phase*.93,cos(az+t*.08)*5.));
  float rings=.12+.62*grain+.21*sin(phase)+.13*sin(phase*2.8);
  float arc=smoothstep(-.009,.003,s)*exp(-abs(s)*mix(49.,28.,upper));
  float line=exp(-abs(edge)*650.);
  c+=dusk*bend+fire*(.26*bend+.69*exp(-abs(edge)*91.))*beam;
  c+=beam*arc*(fire*(.42+rings*2.55)+pearl*rings*rings*2.7)*(.46+.76*upper);
  c*=smoothstep(-.004,.003,edge);
  c+=pearl*line*beam*5.;
  float x=q.x, span=sqrt(x*x+.008), width=.013+.026*span;
  float u=(q.y+.006+.031*exp(-span*6.))/width;
  float band=n(vec2(u*5.2,x*7.-t*.16))+.24*sin(u*29.+x*3.);
  float disk=exp(-abs(u)*1.74)*(.62+.64*band);
  float core=exp(-abs(u+.21)*12.)+.6*exp(-abs(u-.48)*17.);
  float taper=smoothstep(.24,.75,front)*exp(-abs(x)*1.51);
  c+=taper*beam*(fire*(disk*3.8+.28*exp(-abs(u)*.36))+pearl*(core*2.4+disk*disk*1.6));
  c+=haze*exp(-y*15.)*(.56+.51*n(vec2(d.x*11.+d.z*5.,y*84.)))*smoothstep(0.,.04,edge);`;function l0(s,e){const t=s==="acoustic_monolith_fog";if(!t&&s!=="gargantua_tidal_pier")return;const a=new L,o={color:t?12170928:9525059,density:t?.019:.011,background:725025,sunPosition:[-4,8,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},i=`${sa}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    ${t?r0:n0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.052,y)),1.);`;function r(n){t?c0(n,e):h0(n,e);const l=new L,c=new L,d=new L,p=[[a,t?9678790:3753845,o.color],[l,12839935,t?16768932:16755549],[c,11913711,t?14471101:16762257],[d,2635872,t?6908279:4532793],[n.stone.color,9743040,t?9668470:7688253],[n.basalt.color,1911881,t?3552058:2235174],[n.brass.color,11853055,15313239],[n.brass.emissive,794169,5514500],[n.gold.color,10675455,16760417],[o.waterTint,t?11852012:12901631,t?12109778:16768692],[o.waterGlow,t?1650497:660020,t?2437954:3152164]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=te.smoothstep(f,.28,.9);for(const[u,v,g]of p)u.lerpColors(v,g,m);n.gold.color.multiplyScalar(2.6),o.sunColor=l.getHex(),o.hemiSky=c.getHex(),o.hemiGround=d.getHex(),o.sunIntensity=2.45+m*.58,o.hemiIntensity=1.27}}return{sky:i,fog:o,haze:a,build:r}}function ps(s,e,t,a){const o=new ge(e,t,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,s.root.add(o)}function Ro(s,e,t){s.batch(e);for(const a of e.children)a instanceof U&&ps(s,a.geometry,a.material,t)}function gt(s,e,t){return new Qo().makeRotationY(t).setPosition(s,0,e)}function c0(s,e){const t=[],a=[];for(const d of Ys)if(e)for(let h=0;h<4;h++){const p=new Qo().makeRotationY(h*os/2);t.push(p.clone().multiply(gt(d*9.24,-36,-d*.44))),d>0&&t.push(p.clone().multiply(gt(20,-20,-os/4))),a.push(p.multiply(gt(d*13.6,-24,-d*.5)))}else{for(const[h,p]of[[13,44],[15.8,27],[10.5,-1],[20,-24]])t.push(gt(d*h,p,-d*.76));a.push(gt(d*14,15,-d*.66),gt(d*13,39,-d*1.37))}const o=new _e(1,64,56),i=o.attributes.position,r=d=>Math.sign(d)*Math.pow(Math.abs(d),.49);for(let d=0;d<i.count;d++){const h=i.getX(d),p=i.getY(d),f=i.getZ(d),m=r(h)*(2.68+.46*p),u=r(p);i.setXYZ(d,m+.67*(1-u*u),12.8*(1+u)+1.2,r(f)*1.24+.17*m*m+.62*u)}o.computeVertexNormals();const n=s.shader(`${sa}
    vec3 N=normalize(face), V=normalize(cameraPosition-p);
    float edge=max(0.,1.-abs(dot(N,V)));
    float layer=n(vec2(v.x*119.,v.y*4.))+.4*n(vec2(v.x*487.,v.y*12.));
    float rim=exp(-abs(reflect(-V,N).x+.34)*16.);
    vec3 c=vec3(.006,.009,.014)*(.48+layer)+pearl*(.027*rim+.48*pow(edge,4.));
    float foggy=dist*dist*.000083+.69*exp(-p.y*.53);
    gl_FragColor=vec4(mix(haze,c,exp(-foggy)),1.);`,`
    float height=.89+.22*sin(float(gl_InstanceID)*4.);
    p.y=1.2+(p.y-1.2)*height;
    face=mat3(instanceMatrix)*(normal/vec3(1.,height,1.));
    ${Fa}`,"solid","varying vec3 face;");ps(s,o,n,t);const l=s.shader(`
    vec2 q=2.*v-1.;
    vec2 drift=q*vec2(2.4,4.)+vec2(t*.042+seed,0.);
    float curl=n(drift*.7)+.42*n(drift*2.7+t*.03);
    float bank=n(drift+curl)+.32*n(drift*3.1+curl);
    float edge=max(0.,1.-dot(q,q));
    float opacity=edge*edge*smoothstep(.22,1.,bank)*.63;
    gl_FragColor=vec4(haze*1.39,opacity);`,`
    seed=float(gl_InstanceID)*5.7;
    p.y+=1.;
    p.z+=1.85;
    ${Fa}`,"alpha","varying float seed;");l.forceSinglePass=!0,ps(s,new W(6.7,4),l,t),d0(s,a);const c=new H;for(const d of Ys){s.ring(c,s.brass,1.3,.043,0,2.04,d*.078),s.ring(c,s.gold,1.23,.014,0,2.04,d*.078);for(let h=1;h<4;h++){const p=d*(1.22+.29*h),f=3.1-h*.62;s.spin(c,s.brass,p,2.38-f*.5,0,[[.079,0],[.062,.16],[.057,f],[.03,f+.18],[0,f+.2]],12),s.ring(c,s.gold,.067,.013,p,2.51-f*.5,0).rotation.x=os/2}}s.spin(c,s.brass,0,1.48,0,[[0,0],[.132,.29],[.024,.57],[.019,2.75],[0,2.76]],16),s.ball(c,s.gold,.09,0,1.76,.11),Ro(s,c,a)}function d0(s,e){const t=s.shader(`${sa}
    vec2 q=2.*v-1.;
    float r=length(q), a=bearingAngle(q)+seed+t*.017;
    float nib=.44*sin(3.*a+seed)+.26*sin(7.*a-t*.13)+.18*cos(11.*a)+.12*sin(23.*a);
    float pressure=smoothstep(-.43,.75,nib+.29*sin(5.*a));
    float path=.599+.033*nib+.024*sin(2.*a)+.009*cos(16.*a);
    float offset=r-path;
    float pool=n(q*12.+seed+t*.066);
    vec2 trail=q*(11.+offset*13.)+vec2(pool,seed-t*.19);
    float smoke=n(trail+2.6*n(trail*.84))+.39*n(trail*4.);
    float drift=(smoke-.64)*(.032+.28*abs(offset));
    float width=.009+.071*pressure*pressure+.023*pool;
    float stroke=abs(offset+drift);
    float body=1.-smoothstep(width*.66,width+.012,stroke);
    float bristle=abs(offset-.066*nib+drift*2.+.042*sin(4.*a));
    float wick=exp(-bristle*121.)+.62*exp(-abs(bristle-width*2.)*147.);
    float cloud=exp(-stroke*11.)*smoothstep(.17,1.1,smoke);
    float filaments=exp(-abs(smoke-.74)*27.)*exp(-stroke*8.);
    float wet=clamp(body+wick*.89+cloud+.7*filaments,0.,1.);
    float edge=exp(-abs(offset+width+.018)*63.)*(.54+.46*sin(5.*a));
    float glint=edge*(1.-body)+.25*exp(-abs(offset+.09)*12.);
    vec3 c=mix(pearl*(1.92+glint*3.),vec3(.003,.005,.009),sqrt(wet));
    float alpha=max(wet,min(1.,glint*1.47))*(1.-smoothstep(.86,1.,r));
    gl_FragColor=vec4(c,alpha*exp(-dist*dist*.000089));`,`
    seed=float(gl_InstanceID)*1.71;
    p.y+=8.7+.23*sin(t*.23+seed);
    ${Fa}`,"alpha","varying float seed;");t.forceSinglePass=!0,ps(s,new W(12,12),t,e);const a=s.shader(`
    float spot=1.-smoothstep(.23,.49,length(v-.5));
    gl_FragColor=vec4(.004,.006,.012,spot*fade*exp(-dist*.012));`,`
    float id=float(gl_InstanceID), seed=floor(id/172.)*1.71;
    float age=fract(id*.387+t*(.034+.016*sin(id)));
    fade=sin(age*3.14159);
    float a=id*2.4+.12*age;
    float r=3.59+age*(1.32*sin(id*3.12)+.41);
    vec3 loc=vec3(cos(a)*r,8.7+.23*sin(t*.23+seed)+sin(a)*r+age*age*.77,.48*sin(id));
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.62+.49*sin(id*4.));`,"alpha","varying float fade;");a.forceSinglePass=!0,ps(s,new W(.136,.136),a,e.flatMap(o=>Array(172).fill(o)))}function h0(s,e){const t=[],a=[];for(const n of Ys)if(e)for(const l of Ys)t.push(gt(21*n,21*l,Math.atan2(-n,-l))),a.push(gt(10*n,19*l,Math.atan2(-n,-l)),gt(19*n,10*l,Math.atan2(-n,-l)));else{for(const l of[-10,19,48])t.push(gt((s.stairs?17:15)*n,l,-n*os/2));for(const l of[-6,11,28,45])a.push(gt(n*(l===11?11:9),l,-n*.81))}p0(s,t);const o=new H,i=s.group(o);i.rotation.z=-.194,s.bevel(i,s.basalt,.71,8.9,.61,0,4.27,0,.11),s.bevel(i,s.brass,.116,8.79,.65,-.22,4.26,0),s.bevel(i,s.gold,.034,8.26,.04,-.22,4.41,.331);for(const n of Ys)s.bevel(i,s.brass,.074,2.4,.09,n*.24,9.12,0),s.bevel(i,s.gold,.046,.64,.058,n*.24,10.48,0);for(let n=0;n<11;n++)s.put(i,n%5?s.brass:s.gold,new J(n%5?.21:.35,.038,.03),.088,6.51+n*.14,.308);s.ring(i,s.brass,.62,.067,0,9.53,0).rotation.y=.39,s.ring(i,s.gold,.47,.02,0,9.53,0).rotation.y=.39,s.ball(i,s.gold,.102,0,9.53,0),s.spin(o,s.basalt,0,0,0,[[1.34,-.21],[1.34,.44],[.74,1.05],[0,1.05]]),s.ring(o,s.gold,1.3,.048,0,.458,0).rotation.x=os/2,Ro(s,o,a);const r=new H;for(const[n,l]of[[22,.17],[22.46,.17],[25,-.25]]){const c=s.group(r);c.rotation.set(os/2+.24,.06,l,"ZYX"),s.put(c,s.gold,new Ae(n,.037,5,160)),s.put(c,s.brass,new Ae(n+.15,.085,6,160));for(let d=0;d<60;d++){const h=d*os/30;s.put(c,s.gold,new J(.061,d%5?.44:.97,.06),n*i0(h),n*o0(h),0).rotation.z=-h}}Ro(s,r,[new Qo().makeTranslation(0,20,e?0:19)])}const Mi=`
  vec3 swellAt(vec2 st,float seed,float clock){
    float u=st.x,h=st.y;
    float phase=u*8.+seed+clock*.18;
    float weight=sin(3.141593*u);
    float ridge=sin(phase*1.6)+.32*sin(phase*3.6);
    float flute=sin(97.*u+h*3.+ridge*2.);
    float curl=h*2.43;
    float z=3.45-4.3*sin(curl)+.76*ridge+.19*flute;
    float lift=weight*(12.8+2.6*ridge+.41*sin(phase*9.)+.36*flute);
    float y=(1.-cos(curl))*.57*lift-.21;
    z+=h*h*h*(2.45+.32*sin(phase*4.));
    return vec3(29.*(u-.5),y,z);
  }`;function p0(s,e){const t=s.shader(`${sa}
    vec3 V=normalize(cameraPosition-p);
    vec3 N=normalize(cross(dFdx(p),dFdy(p)));
    float f=pow(1.-clamp(dot(N,V),0.,1.),3.);
    vec2 uv=vec2(v.x*33.,v.y*7.-t*.137);
    float drift=n(uv*.78)+.43*n(uv*2.);
    vec3 R=refract(-V,N,.753);
    float band=abs(R.y+.41*R.x+.07*sin(uv.x)+.11*drift);
    float light=exp(-band*17.)+.43*exp(-abs(band-.08)*42.);
    float caustics=caustic(uv+drift)+.51*caustic(uv*2.3+drift);
    float foam=smoothstep(.908,1.04,v.y+.12*(drift-.54));
    float froth=n(uv*vec2(8.,19.));
    vec3 sea=mix(vec3(.018,.075,.29),vec3(.022,.18,.24),heat);
    vec3 c=sea*(.36+1.6*drift)+pearl*(.49*f+.16*caustics+.43*light);
    c+=fire*(.59*f+.34*light)+pearl*foam*(.39+1.8*froth);
    float a=.59+.23*f+.11*light+.31*foam;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00013)),min(1.,a)*smoothstep(0.,.52,p.y));`,`
    p=swellAt(v,float(gl_InstanceID)*2.12,t);
    ${Fa}`,"alpha",Mi);t.forceSinglePass=!0,ps(s,new W(29,15,192,42),t,e);const a=s.shader(`${sa}
    vec2 q=v-.5;
    float spark=exp(-dot(q,q)*22.);
    gl_FragColor=vec4((pearl+fire)*3.1,spark*fade*exp(-dist*.012));`,`
    float id=float(gl_InstanceID);
    float age=fract(id*.419+t*(.051+.024*sin(id*3.)));
    float u=.035+.93*fract(id*.618);
    fade=sin(age*3.14159)*(.65+.35*sin(id+t*2.));
    vec3 loc=swellAt(vec2(u,age),floor(id/384.)*2.12,t);
    loc.y+=age*age*(1.7+.83*sin(id*4.));
    loc.z+=.48+.38*cos(id+t*.17);
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add",Mi+"varying float fade;");ps(s,new W(.168,.226),a,e.flatMap(o=>Array(384).fill(o)))}const{PI:Vs,cos:Gt,sin:vt}=Math,Mr=[-1,1],$o=Q,kr=je,Pr="p=(instanceMatrix*vec4(p,1.)).xyz;",Xa=`
  float heat=smoothstep(.28,.90,H);
  vec3 pearl=mix(vec3(.74,.83,1.),vec3(1.,.84,.61),heat);`,Ms=s=>`mix(vec3(.49,.53,.85)+.31*(.52+.48*cos((${s})+vec3(0.,2.13,4.24))),
  .068+pow(.52+.48*cos((${s})+vec3(0.,2.13,4.24)),vec3(2.)),heat)`,m0=`
  vec2 q=dome+vec2(.09,.64);
  float r=length(q), a=bearingAngle(q);
  float spiral=3.*a+11.*r-.13*t;
  vec2 uv=4.*q+.42*vec2(cos(spiral),sin(spiral))*smoothstep(0.,.29,r);
  uv+=.51*sin(uv.yx*2.1+t*.036)+.21*cos(uv*5.-t*.047);
  float curl=n(uv*1.7)+.33*n(uv*4.3);
  float path=15.*r+2.1*sin(uv.x*2.+curl)+3.*curl+.08*t;
  vec3 opal=${Ms("path")};
  float wave=sin(uv.y*3.1+curl)+cos(uv.x*2.-curl);
  float lace=exp(-abs(wave)*13.)+.38*exp(-abs(wave-.16)*19.);
  vec3 deep=mix(vec3(.081,.077,.21),vec3(.043,.008,.102),heat);
  vec3 c=deep+opal*(.09+.35*curl*curl)+${Ms("path+1.3")}*lace*.59;
  c+=pearl*(.61+curl*.42)*exp(-y*9.);
  for(int j=0;j<3;j++){
    float i=float(j);
    vec3 axis=normalize(vec3(.075+.41*sin(4.*i),.35-.068*i+.012*sin(t*.17+i),-1.));
    vec3 off=d-axis;
    float radius=.181/(1.+i*.93), f=length(off)/radius;
    float angle=bearingAngle(off.xy);
    float glint=pow(.5+.5*cos(angle*3.+i),6.);
    float edge=abs(f-1.);
    float lip=abs(f-.94-.045*sin(angle-.33));
    vec3 shell=${Ms("11.*f+2.*sin(angle+i)+t*.11")};
    c=mix(c,deep+shell*.13,.56*(1.-smoothstep(.75,1.,f)));
    c+=shell*(exp(-edge*9.)*(.45+glint)+.66*exp(-lip*118.));
    c+=pearl*(1.+3.*glint)*exp(-edge*134.);
  }`;function u0(s,e){if(s!=="prismatic_shimmer_glade")return;const t=new L,a={color:15187410,density:.016,background:725025,sunPosition:[-6,9,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${Xa}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${m0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.084,y)),1.);`;function i(r){const n=f0(e,r.stairs);v0(r,n),g0(r,n);const l=new L,c=new L,d=new L,p=[[t,12831468,a.color],[l,14020095,16765103],[c,11520762,15585791],[d,3160425,6706076],[r.stone.color,9742011,10980011],[r.basalt.color,2636115,4535129],[r.brass.color,13102079,15313239],[r.brass.emissive,794169,5514500],[r.gold.color,10675455,16755849],[a.waterTint,12836095,15785215],[a.waterGlow,1056576,3217993]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=te.smoothstep(f,.28,.9);for(const[u,v,g]of p)u.lerpColors(v,g,m);r.gold.color.multiplyScalar(2.6),a.sunColor=l.getHex(),a.hemiSky=c.getHex(),a.hemiGround=d.getHex(),a.sunIntensity=2.67,a.hemiIntensity=1.32}}return{sky:o,fog:a,haze:t,build:i}}function f0(s,e){const t=[];function a(o,i,r,n){t.push(new kr().makeRotationY(r).scale(new $o(n,n,n)).setPosition(o,0,i))}for(const o of Mr)if(s)for(let i=0;i<4;i++){const r=i*Vs/2;for(const[n,l,c]of[[12.4,-23,.96],[15.8,-44,1.42],[25,-29,1.16]])a(o*n*Gt(r)+l*vt(r),l*Gt(r)-o*n*vt(r),r-o*.47,c)}else for(const[i,r,n]of[[16,-23,1.46],[11.9,-4,.93],[e?14.8:12.4,17,1.03],[11.4,35,.89],[14,53,1.27]])a(o*i,r+o*1.3,-o*.59,n);return t}function _r(s,e,t,a){const o=new ge(e,t,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,s.root.add(o)}function ki(s,e){const t=s.shader(`${Xa}
    vec3 V=normalize(cameraPosition-p);
    vec3 N=${e?"normalize(cross(dFdx(p),dFdy(p)))":"normalize(face)"};
    float facing=clamp(abs(dot(N,V)),0.,1.);
    float fresnel=pow(1.-facing,3.);
    vec3 R=reflect(-V,N), T=refract(-V,N,.69);
    float path=8.2*facing+.9*sin(p.y*1.65+t*.27)+dot(T,vec3(3.,1.,-2.));
    vec3 dye=${Ms("path")};
    float glint=exp(-abs(R.y+.41*R.x-.17)*24.);
    float caustics=exp(-abs(T.y+.27*sin(T.z*7.+.34*p.y))*16.);
    float stripe=${e?"min(min(v.x,v.y),1.-v.x-v.y)":"abs(fract(v.y*6.+v.x*.64)-.5)"};
    float wire=exp(-abs(stripe)*${e?"61.":"32."});
    vec3 base=mix(vec3(.032,.044,.123),vec3(.039,.008,.072),heat);
    vec3 c=base+dye*(.13+1.6*fresnel+.63*caustics+.43*wire);
    c+=pearl*(1.71*glint+.54*fresnel+${e?"1.5":".15"}*wire);
    float alpha=.69+.31*min(1.,fresnel+wire+glint);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00019)),alpha);`,`
    face=mat3(instanceMatrix)*normal;
    ${Pr}`,"alpha","varying vec3 face;");return t.side=Ue,t}function v0(s,e){const t=new H,a=ki(s,!1),o=s.shader(`${Xa}
    vec3 V=normalize(cameraPosition-p);
    float rim=1.-abs(dot(normalize(face),V));
    vec3 colour=${Ms("seed+1.2*rim+v.y*2.")};
    float vein=exp(-abs(v.x-.5)*53.);
    vec3 c=colour*(1.34+.87*rim)+pearl*(.21+vein+.81*pow(1.-v.y,3.));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00023)),.86);`,`
    face=mat3(instanceMatrix)*normal;
    seed=position.y*1.41+position.x*.38;
    ${Pr}`,"alpha","varying vec3 face; varying float seed;");o.forceSinglePass=!0;function i(c,d){const h=s.group(t,c.x,c.y,c.z,c.y*3);h.scale.setScalar(d);for(let p=0;p<5;p++){const f=new W(1,1,2,5),m=f.attributes.position,u=f.attributes.uv;for(let v=0;v<m.count;v++){const g=u.getX(v)-.5,b=u.getY(v);m.setXYZ(v,.52*g*vt(Vs*b),b-.19*b*b,.56*b*b+.11*vt(Vs*b)+g*g*.31*b)}f.computeVertexNormals(),s.put(h,o,f).rotation.y=p*Vs*.4}s.put(h,s.gold,new Ke(.15),0,.31,0).scale.y=2.8}function r(c,d,...h){const p=new Ct(h.map(([v,g,b])=>new $o(v,g,b))),f=h.length*3,m=new Ve(p,f,1,8),u=m.attributes.position;for(let v=0;v<=f;v++){const g=v/f,b=p.getPointAt(g),y=c*(.036+Math.pow(1-g,.69))*(1+.14*Gt(g*Vs*4));for(let w=0;w<=8;w++){const S=v*9+w,x=new $o().fromBufferAttribute(u,S).sub(b).multiplyScalar(y).add(b);u.setXYZ(S,x.x,x.y,x.z)}}m.computeVertexNormals(),s.put(t,a,m),d&&i(p.getPoint(1),d)}r(1.1,1.12,[0,-.8,0],[-.65,2.7,.3],[.58,5.7,0],[.1,8.3,.51],[1.24,11.4,0],[.49,14.2,-.81]);for(const c of Mr){for(let d=0;d<3;d++){const h=d*2.1+c;r(.49,0,[-.5,2.9,.26],[1.21*Gt(h),1.2,1.21*vt(h)],[3.1*Gt(h),-.21,3.1*vt(h)])}for(let d=0;d<3;d++){const h=2.1+3.1*d+c*.45,p=vt(d*3.71+c)*1.6,f=c*(4.68-.79*d),m=d===0?-.47:d===1?.42:.21;r(.58-.112*d,1.12,[m,h,.2],[f*.5,h+1.73,p],[f*.89,h+2.55,p*1.24],[f,h+3.89,p],[f*.79,h+5.23,p*.73]),r(.27,.78,[f*.48,h+1.72,p],[f*.54,h+3.11,p*1.54],[f*.42,h+4.3,p*1.37]),r(.21,.62,[f*.88,h+2.5,p*1.24],[f*1.11,h+2.9,p+.6],[f*1.12,h+3.71,p+1.18])}r(.35,.91,[.14,4.62,.08],[c*.78,5.32,c*2.12],[c*.31,6.11,c*3.53],[c*.66,7.36,c*3.61])}s.batch(t);for(const c of t.children)c instanceof U&&_r(s,c.geometry,c.material,e);const n=new H;s.put(n,ki(s,!0),s.octahedron()).scale.set(1,1.72,1),s.put(n,s.gold,new Ke(.14)).scale.y=2.45;const l=new kr;s.repeat(s,n,e.length*5,(c,d,h)=>{const p=2.4*d+h*.051,f=3.63+.42*vt(d);c.position.set(Gt(p)*f,2.34+2.24*(d%5)+.46*vt(h*.4+d),vt(p)*f),c.rotation.set(.28*vt(d),p+h*.21,.19*Gt(d+h*.17)),c.scale.setScalar(.68+.25*Gt(d*7)),c.matrixAutoUpdate=!1,c.matrix.multiplyMatrices(e[Math.floor(d/5)],l.compose(c.position,c.quaternion,c.scale))})}function g0(s,e){const t=s.shader(`${Xa}
    vec2 q=2.*v-1.;
    float r=dot(q,q);
    vec3 colour=${Ms("seed")}*5.2+pearl*.7;
    float light=exp(-r*18.)+.24*exp(-r*3.8);
    gl_FragColor=vec4(colour,light*fade*exp(-dist*.019));`,`
    float id=float(gl_InstanceID);
    seed=id*2.39996;
    float age=fract(id*.47821+t*(.044+.016*sin(id*3.)));
    fade=smoothstep(.0,.11,age)*(1.-smoothstep(.76,1.,age));
    float a=seed+.42*sin(4.*age+seed);
    float r=2.21+2.93*fract(id*.67384);
    vec3 loc=vec3(r*cos(a),.28+age*10.+.24*sin(seed+t),r*sin(a));
    fade*=.68+.32*cos(seed+t*1.7);
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.83+.37*cos(seed));`,"add","varying float seed,fade;");t.forceSinglePass=!0,_r(s,new W(.37,.37),t,e.flatMap(a=>Array(198).fill(a)))}const{PI:va,sin:ys,cos:fo}=Math,vo=Q,go=je,yo=[-1,1],y0="p=(instanceMatrix*vec4(p,1.)).xyz;",Jo=`
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.045,.65,1.),vec3(1.,.39,.054),heat);
  vec3 pearl=mix(vec3(.56,.94,1.),vec3(1.,.82,.43),heat);
  vec3 base=mix(vec3(.002,.009,.068),vec3(.034,.006,.014),heat);`,b0=`
  vec3 axis=normalize(vec3(0.,.371,-1.));
  float r=length(d-axis), edge=abs(r-.137);
  vec2 q=dome+vec2(0.,.721);
  float a=bearingAngle(q), turn=length(q)*4.3-t*.029;
  vec2 uv=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*q*6.;
  uv+=.56*sin(uv.yx*1.6+t*.041)+.29*sin(uv*3.1);
  float cloud=n(uv)+.46*n(uv*2.43)+.22*n(uv*6.)+.11*n(uv*14.);
  float silk=sin(uv.x*3.+cloud*4.)+.36*cos(uv.y*2.);
  float ridge=exp(-abs(silk)*6.);
  vec3 violet=mix(vec3(.047,.044,.39),vec3(.37,.043,.48),heat);
  vec3 opal=mix(violet,vec3(.036,.79,1.),smoothstep(.8,1.48,cloud));
  opal=mix(opal,gilt,smoothstep(.36,1.25,silk));
  vec3 c=base+opal*(.028+.41*cloud*cloud+.22*ridge*cloud)+pearl*stars*1.74;
  vec2 radial=vec2(cos(a),sin(a));
  float flare=n(radial*19.+r*9.-t*.06)+.46*n(radial*87.+r*27.);
  float bead=pow(.5+.5*cos(a+.63),39.);
  c+=gilt*(.26+flare*flare)*exp(-edge*16.)+pearl*bead*3.*exp(-edge*38.);
  c+=pearl*(4.*exp(-edge*491.)+.56*exp(-edge*77.));
  c+=mix(gilt,vec3(.34,.91,1.),.5+.5*sin(3.*a))*2.4*exp(-abs(r-.172)*655.);
  if(cameraPosition.y<0.){
    float caustic=smoothstep(.54,.91,n(vec2(d.x*41.,y*325.-.43*t)));
    c+=opal*caustic*exp(-abs(d.x)*8.-edge*4.);
  }
  c=mix(vec3(.0006,.0008,.003),c,smoothstep(.135,.137,r));`;function x0(s,e){if(s!=="bismuth_eclipse_sanctum")return;const t=new L,a={color:9787010,density:.012,background:395547,sunPosition:[-6,10,-8],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${Jo}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec2 xy=dome*135., cell=floor(xy);
    vec2 point=fract(xy)-.15-.7*vec2(hash(cell-7.),hash(cell+4.));
    float stars=exp(-dot(point,point)*119.)*smoothstep(.78,1.,hash(cell));
    ${b0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.082,y)),1.);`;function i(r){S0(r,e);const n=new L,l=new L,c=new L,h=[[t,3761295,a.color],[n,12183807,16768698],[l,8568319,14204159],[c,1583976,5841206],[r.stone.color,4744836,6835563],[r.basalt.color,1055284,1774623],[r.brass.color,9624063,15312208],[r.brass.emissive,402246,4987395],[r.gold.color,7728639,16760663],[a.waterTint,8963327,14206719],[a.waterGlow,133156,1313064]].map(([p,f,m])=>[p,new L(f),new L(m)]);return p=>{const f=te.smoothstep(p,.28,.9);for(const[m,u,v]of h)m.lerpColors(u,v,f);r.gold.color.multiplyScalar(2.8),a.sunColor=n.getHex(),a.hemiSky=l.getHex(),a.hemiGround=c.getHex(),a.sunIntensity=2.64,a.hemiIntensity=1.18}}return{sky:o,fog:a,haze:t,build:i}}function Pi(s,e,t){s.batch(e);for(const a of e.children)if(a instanceof U){const o=new ge(a.geometry,a.material,t.length);t.forEach((i,r)=>o.setMatrixAt(r,i)),s.root.add(o)}}function w0(s){const e=s.shader(`${Jo}
    vec3 N=normalize(facet), V=normalize(cameraPosition-p);
    float mu=clamp(abs(dot(V,N)),0.,1.);
    float fres=pow(1.-mu,4.);
    vec3 R=reflect(-V,N);
    float growth=dot(p,vec3(.39,.73,-.28));
    float layer=356.+76.*sin(growth*.39)+19.*sin(growth*1.36)+10.*sin(p.x+p.z);
    float path=2.*layer*sqrt(2.15*2.15-1.+mu*mu);
    vec3 spectral=.5+.5*cos(6.283185*path/vec3(650.,535.,453.)+3.14159);
    spectral*=spectral;
    spectral=vec3(spectral.r+.14*spectral.g,.67*spectral.g+.09*spectral.b,.87*spectral.b+.31*spectral.g);
    spectral=mix(spectral*vec3(.17,.79,1.)+vec3(.002,.035,.15),spectral,heat);
    float key=clamp(.45+.53*dot(N,normalize(vec3(-.6,.68,.44))),0.,1.);
    float sky=exp(-abs(R.y+.32*sin(R.x*4.+R.z*2.)-.19)*7.);
    float strip=exp(-abs(R.x+.28*R.z-.31)*38.);
    float grain=.92+.08*n(vec2(growth*.87,p.y*112.+p.z*7.));
    float lip=min(min(v.x,v.y),min(1.-v.x,1.-v.y));
    float edge=1.-smoothstep(.0,.004+.78*fwidth(lip),lip);
    vec3 c=vec3(.004,.006,.014)+spectral*(.011+.13*key*key+.72*sky*sky+strip)*grain;
    c+=pearl*(.24*strip+.16*sky*sky+.21*fres)+(.068*pearl+.73*spectral)*edge;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.000091)),1.);`,"facet=mat3(instanceMatrix)*normal;"+y0,"solid","varying vec3 facet;");return e.side=Ue,e}function S0(s,e){const t=new H,a=w0(s),o=[],i=[];for(const d of e?[0,va/2,va,-va/2]:[0])for(const h of yo){const p=new go().makeRotationY(d);(e?[-19,-35,-51]:[-34,-16,2,20,38,56]).forEach((m,u)=>{const v=h*((s.stairs&&m===20?16.4:13.9)+1.25*ys(u*1.84+h)),g=.93+.21*fo(u*2.51+h),b=new go().makeRotationY(-h*(.64+.26*ys(u*4+h)));b.scale(new vo(g,g,g)).setPosition(v,0,m+h*1.51),o.push(p.clone().multiply(b));const y=new go().makeRotationY(-h*1.28);y.scale(new vo(.79,1.52,.79)).setPosition(v*1.86,0,m-6),(!e||u>0)&&o.push(p.clone().multiply(y)),i.push(new vo(h*11.44,6.63+2.6*ys(u*4),m+7).applyMatrix4(p))})}function r(d,h,p,f,m,u){const v=s.group(t,d,h,p);v.rotation.set(u,0,m),v.scale.setScalar(f);for(let g=0;g<7;g++){const b=2.84-.38*g,y=2.4-.31*g,w=.33,S=s.group(v,.034*g,-.028*g,y*.5);for(const x of yo)s.put(S,a,new J(b*2,w,y),0,x*(b-w*.5),0),s.put(S,a,new J(w,b*2-w*2,y),x*(b-w*.5),0,0)}s.bevel(v,a,5.68,5.68,.54,0,0,-.27),s.put(v,s.gold,new Ke(.21),.22,-.17,.23)}for(const d of yo){const h=d*1.31;s.bevel(t,a,2.51,13.2,3.8,h,6.18,-.87,.084),s.bevel(t,a,1.12,8.2,2.1,d*3.06,3.66,-1.14),s.bevel(t,s.gold,.043,11.9,.064,d*2.38,6.31,1.05)}r(-.63,12.58,.22,1.03,.22,-.07),r(.77,6.65,.84,.83,-.06,.08),r(-1.38,2.26,1.18,.62,-.25,-.17),r(2.68,2.41,.7,.41,.42,-.19),Pi(s,t,o);const n=new H;s.ring(n,s.brass,2.61,.093),s.ring(n,s.gold,2.48,.022),s.ring(n,s.brass,2.32,.051).rotation.x=.94;for(let d=0;d<36;d++){const h=va*d/18;s.put(n,d%9?s.brass:s.gold,new J(.046,d%9?.21:.73,.059),2.64*ys(h),2.64*fo(h),0).rotation.z=-h}s.ball(n,s.gold,.19,0,2.62,0),s.repeat(s,n,i.length,(d,h,p)=>{d.position.copy(i[h]),d.position.y+=.32*ys(p*.27+h),d.rotation.set(.34+.22*fo(p*.13+h),-.61*Math.sign(d.position.x)+.31*ys(h+p*.12),p*.078+h,"YXZ")});const l=s.shader(`${Jo}
    vec2 uv=abs(v-.5);
    float r=uv.x*2.+uv.y;
    vec3 tint=.52+.48*cos(vec3(0.,2.1,4.2)+phase+t*.43);
    vec3 c=mix(gilt,tint,.39+.52*heat)*3.+pearl;
    float gem=1.-smoothstep(.1,.23,r);
    c*=.81+.42*step(.5,v.x)+.33*step(.5,v.y);
    gl_FragColor=vec4(c,(gem+.31*exp(-r*6.))*fade*exp(-.027*dist));`,`
    phase=float(gl_InstanceID)*2.39996;
    float age=fract(phase*.17+t*(.031+.013*sin(phase)));
    fade=sin(age*3.14159)*(.66+.34*cos(t*1.31+phase));
    vec3 drift=vec3(4.3*sin(phase+.61*age),age*14.,4.3*cos(phase*1.6+age));
    p=(instanceMatrix*vec4(drift,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add","varying float phase,fade;");l.forceSinglePass=!0;const c=new H;s.put(c,l,new W(.42,.65)),Pi(s,c,o.flatMap(d=>Array(94).fill(d)))}const{sin:ae,cos:ut,PI:se,abs:bs,exp:_i}=Math,Ht=2*se,De=[-1,1],at=Q,At=L;function ue(s,e=0,t=0,a=0,o=0){const i=new H;return s.add(i),i.position.set(e,t,a),i.rotation.y=o,i}function K(s,e,t,a=0,o=0,i=0){const r=new U(t,e);return s.add(r),r.position.set(a,o,i),r}function Nt(s){const e=new Map;s.updateWorldMatrix(!0,!0);const t=s.matrixWorld.clone().invert();s.traverse(a=>{if(!(a instanceof U))return;const o=a.geometry.index?a.geometry.toNonIndexed():a.geometry;for(const i of Object.keys(o.attributes))["position","normal","uv"].includes(i)||o.deleteAttribute(i);o.applyMatrix4(new je().multiplyMatrices(t,a.matrixWorld)),e.has(a.material)||e.set(a.material,[]),e.get(a.material).push(o),o!==a.geometry&&a.geometry.dispose()}),s.clear(),e.forEach((a,o)=>{const i=Zo(a);if(a.forEach(r=>r.dispose()),!i)throw new Error("Incompatible dream geometry");K(s,o,i)})}const de=(s,e,t,a,o,i,r,n,l=.036)=>K(s,e,new Ln(t,a,o,1,Math.min(l,t*.42,a*.42,o*.42)),i,r,n),Me=(s,e,t,a,o=0,i=0,r=0,n=Ht)=>K(s,e,new Ae(t,a,6,t>1?72:28,n),o,i,r),Te=(s,e,t,a,o,i)=>K(s,e,new _e(t,16,10),a,o,i),Ze=(s,e,t,a,o,i,r=24)=>K(s,e,new Ps(i.map(([n,l])=>new rt(n,l)),r),t,a,o),ft=(s,e,t,...a)=>K(s,e,new Ve(new Ct(a.map(([o,i,r])=>new at(o,i,r))),18,t,6));function Cr(s,e,t,a){Nt(e);const o=[],i=new _s;for(const r of e.children)if(r instanceof U){const n=new ge(r.geometry,r.material,t);n.instanceMatrix.setUsage(jo),n.frustumCulled=!1,s.root.add(n),o.push(n)}s.ticks.push(r=>{for(let n=0;n<t;n++){a(i,n,r),i.matrixAutoUpdate&&i.updateMatrix();for(const l of o)l.setMatrixAt(n,i.matrix)}for(const n of o)n.instanceMatrix.needsUpdate=!0})}function Ir(){const s=new Ke(1),e=s.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,t%3===0?1:0,t%3===1?1:0);return s}const M0={group:ue,put:K,batch:Nt,ring:Me,ball:Te,spin:Ze,wire:ft,bevel:de,repeat:Cr,octahedron:Ir};function Ci(s,e,t,a,o){const i=new V(s,e,t,a*2,1,!0),r=i.attributes.position;for(let n=1;n<r.count;n++)n%(2*a+1)%2&&r.setXYZ(n,r.getX(n)*(1-o),r.getY(n),r.getZ(n)*(1-o));return i.computeVertexNormals(),i}function qs(s,e,t){const a=()=>{const f=document.createElement("canvas");return f.width=f.height=512,f.getContext("2d")},o=a(),i=a(),r=o.createImageData(512,512),n=i.createImageData(512,512),l=s==="brass",c=s==="tile",d=s==="oak"||s==="dock";for(let f=0;f<512;f++)for(let m=0;m<512;m++){const u=4*(f*512+m),v=t(),g=f+5*ae(m*.02)+2*ae(m*.06+f*.07),b=ae(m*.041+ae(f*.043))*ut(g*.031)+.4*ae(m*.1+f*.052);let y=205+b*16+v*21,w=0;if(d){const S=Math.hypot(m%256-83,.46*(f%256-108)),x=m+ae(f*.024)+7*_i(-S*.038)*ae(S*.31);y+=17*ae(x*.41)+12*ae(x*2.7)+14*ae(x*1.12)-92*_i(-S*.09),w=m%128<2?95:0}else c?(y=235+b*6+v*6,w=m%128<3||f%128<3?74:0):l?(y+=11*ae(f*13)+8*ae(f*31+m*.014),w=b>1?56:0):(y+=11*ae(g*.17)+6*ae(g*1.6)-68*te.smoothstep(f+15*b,398,512),w=v<.038?78:bs(ae(g*.039+b*.3))<.037?38:0);r.data.set([y-w,y-w*.86,y-w*.78,255],u),n.data.set([y*.65-w,(l?94:c?68:s==="dock"?116:188)+w+v*42-b*19,0,255],u)}o.putImageData(r,0,0),i.putImageData(n,0,0);for(let f=0;f<(c?8:430);f++){let m=t()*512,u=t()*512;for(let v=0;v<(c?19:1);v++){const g=c?t()*9-2:d?.3:t()*(l?105:8),b=c?t()*8:d?t()*61:.4;for(const y of[o,i])y.strokeStyle=y===o?"#1e120c45":"#248f0077",y.beginPath(),y.moveTo(m,u),y.lineTo(m+g,u+b),y.stroke();m+=g,u+=b}}const h=new Mo(o.canvas),p=new Mo(i.canvas);for(const f of[h,p])f.wrapS=f.wrapT=Uo,f.anisotropy=4;return h.colorSpace=xn,new nt({color:e,map:h,bumpMap:p,roughnessMap:p,roughness:1,bumpScale:l?.008:c?.022:.064,metalness:l?.68:.04,emissive:l?4596996:0,side:mt})}const k0=`
float bearingAngle(vec2 q){return dot(q,q)<1e-12?0.:atan(q.y,q.x);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`,P0=`
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);`,_0=`
  ${P0}
  vec3 pearl=vec3(.85,.91,1.),gold=mix(vec3(.54,.71,1.),vec3(1.,.62,.26),H);
  vec3 c=vec3(.003,.005,.018)+vec3(.012,.019,.049)*pow(1.-y,3.);
  vec2 q=dome*6.;
  float dust=n(q)+.48*n(q*2.4)+.24*n(q*5.7)+.12*n(q*12.);
  float band=exp(-abs(d.y+.43*d.x-.46+.16*(dust-.92))*5.);
  c+=vec3(.055,.058,.14)*band*dust*dust;

  // A folded curtain, with filaments running up from its bright lower edge.
  vec2 bearing=d.xz/max(.001,length(d.xz));
  vec2 wind=bearing*3.1+vec2(t*.012,0.);
  float fold=n(wind)+.32*n(wind*3.7);
  float altitude=y-.055-.32*fold;
  float striae=n(bearing*93.+fold*5.+y*4.+t*.035);
  float rays=smoothstep(-.04,.034,altitude)*exp(-max(altitude,0.)*6.)*(.36+.84*striae);
  float seam=exp(-abs(altitude)*37.);
  vec3 aurora=mix(vec3(.1,.45,.54),vec3(.35,.17,.57),smoothstep(.43,.98,fold+altitude));
  c+=aurora*(rays+.46*seam)*(.27+.66*n(wind*1.7))*(1.-smoothstep(.63,.98,y));

  // Fixed celestial coordinates keep the stars motionless behind the aurora.
  for(int i=0;i<2;i++){
    vec2 grid=dome*(i==0?83.:209.);
    vec2 cell=floor(grid);
    float grain=hash(cell);
    vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+15.),hash(cell-8.));
    float size=i==0?.052:.094;
    float star=exp(-dot(delta,delta)/(size*size));
    if(i==0) star+=.19*exp(-length(delta)*9.)+.36*exp(-min(abs(delta.x),abs(delta.y))*72.-length(delta)*6.);
    c+=mix(vec3(.34,.61,1.),pearl,hash(cell-6.))*star*smoothstep(.94-band*.1,1.,grain)*(i==0?2.45:.73);
  }

  vec3 axis=normalize(vec3(.19,.369,-1.));
  vec3 right=normalize(cross(axis,vec3(0.,1.,0.)));
  vec2 orbit=vec2(dot(d,right),dot(d,cross(right,axis)));
  orbit=mat2(.96,-.28,.28,.96)*orbit;
  float r=length(d-axis), limb=abs(r-.094);
  float ellipse=length(orbit*vec2(1.,4.));
  float lace=exp(-abs(ellipse-.189)*410.)+.48*exp(-abs(ellipse-.203)*530.);
  c+=gold*(.21*exp(-limb*15.)+.62*exp(-limb*92.));
  c=mix(vec3(.003,.004,.014),c,smoothstep(.091,.095,r));
  c+=mix(pearl,gold,.5+orbit.x*2.)*exp(-limb*540.)*.85;
  c+=gold*lace*.56*step(0.,dot(axis,d))*max(step(orbit.y,0.),smoothstep(.092,.095,r));
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;function C0(s,e){let t=1419;const a=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=s==="open_hub",i=s==="pilgrimage_threshold",r=e==="drowned_cathedral",n=e==="last_meridian",l=e==="astral_glass",c=new H,d=ue(c),h=[],p=[],f={value:0},m={value:.9},u={value:0},v=[],g=[],b=r?2248802:n?6955553:13667160,y=dc(e,o)??bc(e,o)??Tc(e,o)??Rc(e,o)??Nc(e,o)??Kc(e,o)??l0(e,o)??u0(e,o)??x0(e,o),w=ac(e,o)??y,S=w,x=S?S.fog:l?{color:921888,density:.017,background:395282,sunColor:12311295,sunIntensity:2.16,sunPosition:[6,8,-11],hemiSky:11122926,hemiGround:4408162,hemiIntensity:1.04,waterTint:new At(6452122),waterGlow:new At(658716)}:{color:b,density:r?.034:.019,background:b,sunColor:r?12185087:16742481,sunIntensity:r?2.3:3.6,sunPosition:[-6,r?14:6,-10],hemiSky:r?10016506:16770758,hemiGround:r?1123380:6766130,hemiIntensity:1.04,waterTint:new At(r?6723999:10113365),waterGlow:new At(r?467755:2624265)},{color:k,density:M}=x,I=qs("stone",r?5269105:l?3752798:4339778,a),_=qs("brass",16760679,a),A=qs("oak",12745280,a),B=qs("tile",13233121,a),ie=qs("dock",5785673,a),N=I.clone();N.color.set(3156017),N.roughness=.52;const D=(P,T=1)=>new Aa({color:new At(P).multiplyScalar(T)}),q=D(16757598,3),j=D(r?7663359:n?16732440:16757319,3.8),oe=D(591113),le=new yn({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:mt}),ye=new nt({color:16772044,emissive:16755526,side:mt,flatShading:!0}),We={value:new At(k)};function re(P,T="",C="add",F=""){return new Oe({uniforms:{t:f,H:m,loss:u,haze:We},transparent:C!=="solid",depthWrite:C==="solid",side:mt,blending:C==="add"?Bt:wn,vertexShader:`uniform float t,H,loss; varying vec2 v; varying vec3 p; varying float dist; ${F}
        void main(){v=uv;p=position; ${T}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${F}
        ${k0}
        void main(){${P}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const us=l||S?re(S?.sky??_0,"ray=p+modelMatrix[3].xyz-cameraPosition;","solid","varying vec3 ray;"):re(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${r?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":`
    vec3 fire=vec3(1.,.092,.032);
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");us.side=bn,us.fog=!1,us.depthWrite=!1;const ai=K(c,us,new _e(88,48,24));ai.renderOrder=-10;const Ka=re(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),Qa=re("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);"),fs=[];function oi(P,T,C,F){const $=new ko(16759912,13,9);p.push($),$.position.set(T,C,F),P.add($),fs.push(P.localToWorld($.position.clone())),K(P,Qa,new W(6,6),T,C,F+.25)}function Ja(P){const T=P==="dust",C=P==="stars",F=[],$=[],E=T?fs.length*215:C?410:4400;for(let z=0;z<E;z++){const R=a(),ce=a(),pe=a();if(T){const he=fs[z%fs.length],Re=Ht*ce,ze=o&&he.x<0&&z%4===1,Le=ze?.59+.31*pe:.25+1.52*pe*pe;F.push(he.x+Le*ut(Re),he.y-(ze?.19:1.11),he.z+Le*ae(Re)),$.push(R,ce*31.7%1+(ze?1:0))}else{const he=o?(pe-.5)*63:pe*65-9,Re=(ce-.5)*(o?63:36);if(C&&(o&&(bs(he)<2.6||bs(Re)<2.6||Math.hypot(Re,he)<9)||!o&&bs(Re-st(he))<2.8))continue;for(let ze=0;ze<(C?9:1);ze++)F.push(Re,0,he),$.push(R-ze*.006,ce*31.7%1)}}const O=new Be;O.setAttribute("position",new Ne(F,3)),O.setAttribute("uv",new Ne($,2));const X=re(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${C?"7.":"16."})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${T?"mix(warm,vec3(1.6,.79,.24),step(1.,v.y)*.68)":C?"mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))":"mix(vec3(.52,.67,1.5),warm,step(.76,v.y))"};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${T?".11":".034"})*smoothstep(.14,.68,dist));`,`float nearby=step(1.,v.y);
       v.x=fract(v.x+t*(.68+.54*v.y)*${T?".034":C?".017":".008"});
       p.y+=v.x*${T?"mix(2.1,1.18,nearby)":C?"19.":"11."};
       float angle=v.y*83.+v.x*${C?"13.":"4."}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${T?"mix(.19,.063,nearby)":C?".44":"1.23"};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${C?"1.-float(gl_VertexID%9)*.103":"1."};
       gl_PointSize=clamp(${T?"18.":C?"66.":"74."}*(.58+v.y)/max(.1,distanceToEye),${C?"2.8":"2."},${T?"9.":"7."});`,"add","varying float tail;"),Y=new Ee(O,X);Y.frustumCulled=!1,c.add(Y)}function Ur(P,T,C,F,$,E,O=!1){const X=Array.from({length:T},()=>[(a()-.5)*C,a()*F,(a()-.5)*C]).flat(),Y=new Be().setAttribute("position",new Ne(X,3)),z=re(`vec2 a=gl_PointCoord-.5;${O?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${E},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${$.toFixed(3)}*(1.+.18*sin(p.z*18.)),${F.toFixed(2)});
      p.x+=${O?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${O?"96.":"19."}/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.5,${O?"18.":"4."});`),R=new Ee(Y,z);return R.frustumCulled=!1,P.add(R),R}function Ds(P,T,C,F,$){K(P,I,Ci($*.87,$,F,$<.4?10:16,.094),T,F/2,C);for(const E of De){const O=Ze(P,I,T,E<0?F:0,C,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],$<.4?12:18);O.scale.setScalar($),E<0&&(O.rotation.x=se),K(P,_,new Ae($*1.14,$*.07,5,24),T,E<0?F-.57*$:.57*$,C).rotation.x=se/2}}function eo(P,T,C,F,$){const E=Array.from({length:T},(z,R)=>[(R+.5)/T,R*.618034%1,R*.414214%1]).flat(),O=new Be().setAttribute("position",new Ne(E,3)),X=re(`
      vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);
      float light=exp(-r*32.)+.23*exp(-r*5.);
      gl_FragColor=vec4(colour,light*fade*exp(-.044*dist));`,`
      float age=fract(position.x+t*(.038+.026*position.z));
      float a=position.y*6.283185, heat=smoothstep(.18,.9,H);
      float fadeIn=smoothstep(0.,.16,age)*(1.-smoothstep(.72,1.,age));
      ${C}
      float depth=-(modelViewMatrix*vec4(p,1.)).z;
      fade=fadeIn*smoothstep(.17,.61,depth)*(.81+.19*sin(a+t*1.14));
      colour=${F};
      gl_PointSize=clamp(${$}.0*(.73+.54*position.z)/max(.2,depth),3.,22.);`,"add","varying float fade; varying vec3 colour;"),Y=new Ee(O,X);Y.frustumCulled=!1,P.add(Y)}function Vr(P){const T=re(`
      vec3 d=normalize(ray);
      vec3 exitFace=(step(vec3(0.),d)-.5-p)/(d+mix(vec3(-.00001),vec3(.00001),step(vec3(0.),d)));
      float span=min(exitFace.x,min(exitFace.y,exitFace.z));
      float light=0.;
      for(int i=0;i<4;i++){
        vec3 q=p+d*span*(float(i)+.5)*.25;
        float pane=smoothstep(.012,.06,abs(abs(q.x)-.16));
        float edge=1.-smoothstep(.28,.5,abs(q.x));
        float height=smoothstep(-.5,-.42,q.y)*(1.-smoothstep(.19,.5,q.y));
        light+=height*edge*(.36+.64*pane)*(1.-smoothstep(.14,.5,abs(q.z)));
      }
      float heat=smoothstep(.18,.9,H);
      gl_FragColor=vec4(1.35,.65,.22,light*span*(.002+.118*heat)*exp(-.06*dist));`,"ray=position-(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;","add","varying vec3 ray;");T.side=Ue;const C=K(P,T,new J);C.matrixAutoUpdate=!1,C.matrix.set(2.6,-2.36,0,-.83,0,4,0,2.96,0,-1.12,.96,-.56,0,0,0,1),C.updateWorldMatrix(!0,!1),C.matrix.copy(C.matrixWorld),c.add(C),eo(P,18,`
      float h=.26+1.93*age;
      p=vec3(.35-.59*h+.86*cos(a)+.07*sin(t*.46+a),.96+h,-.28*h+.27*sin(a+t*.22));
      fadeIn*=.06+.94*heat;`,"vec3(2.4,1.31,.43)",32)}function jr(P){Vr(P);const T=re(`
      float heat=smoothstep(.18,.9,H);
      float curl=v.y*10.-t*1.55+phase;
      float x=(v.x-.5)*2.+.17*sin(curl*1.6);
      float vapour=exp(-x*x*6.)*(.44+.56*n(vec2(x*1.5+phase,v.y*8.-t*1.4)));
      float fade=smoothstep(0.,.09,v.y)*(1.-smoothstep(.21,1.,v.y));
      vec3 tint=mix(vec3(.39,.64,1.),vec3(1.,.82,.62),heat);
      gl_FragColor=vec4(tint,vapour*fade*(.135+.42*heat));`,`
      float heat=smoothstep(.18,.9,H);
      phase=floor(v.x*.5)*2.37;v.x=mod(v.x,2.);
      float curl=v.y*10.-t*1.55+phase;
      vec3 across=vec3(normal.z,0.,-normal.x);
      p-=across*(v.x-.5)*.24;
      p.y-=v.y*.43*(1.-heat);
      p.xz+=(.022+.077*v.y)*vec2(sin(curl),cos(curl*.84));
      p+=transpose(mat3(viewMatrix))[0]*(v.x-.5)*(.11+.19*v.y)*(.52+.48*heat);`,"add","varying float phase;");T.forceSinglePass=!0;const C=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];de(P,A,2.52,.105,1.24,0,.922,0),de(P,A,2.28,.15,1,0,.806,0),Me(P,I,3.35,.24,0,2.5,-1.7,se),Me(P,_,3.05,.07,0,2.5,-1.7,se),Me(P,q,2.97,.016,0,2.5,-1.7,se);for(let z=0;z<=90;z++){const R=z*se/90;K(P,z%10?_:q,new V(.013,.018,z%5?.15:.37,5),3.29*ut(R),2.5+3.29*ae(R),-1.45).rotation.z=R-se/2}for(const z of De){Ds(P,z*3.35,-1.7,2.53,.28),K(P,Ka,new W(1.46,4.2,44,22),z*2.15,2.22,-1.36);for(const pe of De)Ze(P,A,z*1.02,0,pe*.425,C,14);const R=z*.65;Ze(P,B,R,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),K(P,oe,new Ye(.108,32),R,1.17,0).rotation.x=-se/2,Me(P,oe,.115,.008,R,1.205,0,Ht-.23).rotation.x=se/2,Me(P,B,.064,.016,R+z*.118,1.086,0).scale.y=1.2,Te(P,oe,.013,R+.034,1.201,.11);for(const pe of De){const he=new W(.24,.81,1,32),Re=he.attributes.uv;for(let ze=0;ze<Re.count;ze++)Re.setX(ze,Re.getX(ze)+3+z*2+pe);K(P,T,he,R,1.583,0)}const ce=ue(P,z*1.54,0,-.22+z*.18,-z*1.12+.16);de(ce,A,.66,.095,.62,0,.51,0),de(ce,A,.69,.14,.08,0,1.38,-.3);for(const pe of De)for(const he of De)Ze(ce,A,.254*pe,0,.245*he,C,12).scale.set(.64,.56,.64);for(let pe=-3;pe<=3;pe++)Ze(ce,A,pe*.094,.54,-.26,C,10).scale.set(.39,.92,.39)}Ze(P,B,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const F=new Xt;F.moveTo(-.1,-.12),F.lineTo(-.1,.04),F.bezierCurveTo(-.18,.16,.18,.16,.1,.04),F.lineTo(.1,-.12),K(P,A,new Zt(F,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-se/2,ft(P,_,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),Te(P,_,.042,.4,1,.04).scale.set(1,.27,1.65);const $=ue(P,0,.975,-.206),E="float fire=.91+.054*sin(t*7.1)+.035*sin(t*13.7+sin(t*3.8));",O=re(`${E}
      float ribs=pow(.5+.5*cos(v.x*100.531),6.);
      float glow=exp(-abs(v.y-.51)*5.)*fire;
      gl_FragColor=vec4(vec3(1.,.26,.032)*(.42+glow*1.9+ribs*.55),.31+.22*ribs+.24*glow);`,"","alpha");O.side=Ue,Ze($,O,0,0,0,[[.076,.016],[.093,.044],[.1,.11],[.091,.204],[.085,.229]],32);for(const z of[.018,.228])Me($,_,z<.1?.079:.086,.007,0,z,0).rotation.x=se/2;K($,B,new V(.065,.07,.07,24),0,.036,0),K($,oe,new V(.004,.004,.026,6),0,.08,0);const X=re(`${E}
      vec3 c=mix(vec3(5.,3.2,1.1),vec3(2.4,.36,.025),v.y);
      gl_FragColor=vec4(c*fire*(.58+.65*H),1.);`,`${E}p.y+=.13*v.y*(fire-.91);p.x+=v.y*v.y*(.012*sin(t*4.3)+.006*sin(t*9.));`,"solid");Ze($,X,0,.084,0,[[.004,0],[.021,.021],[.023,.047],[.014,.078],[.006,.108],[0,.14]],16);const Y=re(`${E}
      vec2 q=2.*v-1.;float r=dot(q,q);
      float falloff=(exp(-r*4.)+.64*exp(-r*19.))*(1.-smoothstep(.73,1.,r));
      gl_FragColor=vec4(1.5,.41,.057,falloff*fire*(.28+.57*H));`);Y.forceSinglePass=!0,K($,Y,new W(1.54,.79),0,.001,0).rotation.x=-se/2,Ze(P,_,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),Te(P,ye,.14,0,2.57,0),oi(P,0,2.41,0)}const Es=ue(c);function Yr(){const P=ue(Es),T=_.clone(),C=B.clone(),F=new At(4547714),$=re(`
      vec2 q=v*7., wipe=v*2.-1.;
      // A single curved sweep stays fixed on the glass as the water moves beneath it.
      wipe.y-=.08+.14*wipe.x-.19*wipe.x*wipe.x;
      float mist=n(q*.82), grain=n(q*vec2(2.,9.));
      float edge=length(wipe*vec2(1.,1.52))+.18*(mist-.5)+.07*(grain-.5);
      float steam=smoothstep(.49,.74,edge);
      float drop=n(q*vec2(36.,12.)+vec2(0.,t*.11));
      float horizon=v.y-.54+.018*sin(q.x*2.+t*.21);
      vec3 dusk=mix(vec3(.025,.25,.35),vec3(.17,.14,.42),smoothstep(-.04,.34,horizon));
      dusk+=vec3(.32,.14,.08)*exp(-abs(horizon)*16.);
      vec3 sea=dusk+vec3(.28,.92,1.)*(caustic(q)*.58+v.y*.45);
      vec3 fog=vec3(.76,.97,1.)*(.76+.23*mist+.12*drop);
      vec3 c=mix(sea,fog,steam*(.78-.24*smoothstep(8.,30.,dist)));
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");K(P,$,new Ye(1.82,80),0,2.08,0).scale.x=.63;for(const ee of[1.82,1.91,2.02])Me(P,T,ee,ee===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let ee=0;ee<48;ee++)Te(P,T,.039,1.204*ut(ee*Ht/48),2.08+1.91*ae(ee*Ht/48),.091);for(const ee of De)ft(P,T,.078,[ee*.98,1,0],[ee*.88,.51,0],[ee*1.15,.095,.23],[ee*1.25,.182,.34],[ee*1.16,.22,.33]),Te(P,T,.117,ee*1.13,.088,.24).scale.z=1.45;Ze(P,C,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]);const E=_.clone();ft(P,E,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),Nt(P);const O=`
      float heat=smoothstep(.18,.9,H);
      float rim=pow(1.-clamp(abs(facing),0.,1.),2.3);
      float nacre=.5+.5*cos(facing*8.+flank.x*12.+t*.42);
      vec3 opal=mix(vec3(.33,1.,1.4),vec3(.84,.59,1.35),nacre);
      vec3 gleam=mix(opal,vec3(1.65,.78,.21),heat*(.89-.51*nacre));
      float erosion=flank.x+.18*(n(flank.xy*15.+flank.z)-.5)+.92-1.5*loss;`,X=`
      float id=float(gl_InstanceID);
      flank=vec3(p.xy,id*2.39996);
      // A travelling wave starts behind the eyes. Transport the normal by
      // the inverse transpose of the lateral shear so the rim follows the bend.
      float d=max(.31-p.x,0.);
      float beat=t*(3.52+.47*sin(id*1.7))+flank.z;
      float wave=beat-5.2*d;
      float amp=.192*d*d;
      float slope=amp*5.2*cos(wave)-.384*d*sin(wave);
      p.z+=amp*sin(wave);
      if(v.x>1.5 && v.x<3.5){
        float reach=v.x-2.;
        p.y+=reach*reach*.038*sin(beat-3.1*reach+v.y*2.);
      }
      vec3 bent=vec3(normal.x-slope*normal.z,normal.yz);
      vec3 axis=normalMatrix*mat3(instanceMatrix)*bent;
      p=(instanceMatrix*vec4(p,1.)).xyz;
      vec3 eye=-(modelViewMatrix*vec4(p,1.)).xyz;
      facing=dot(axis,eye)/max(.000001,length(axis)*length(eye));`,Y="varying float facing; varying vec3 flank;",z=re(O+`
      vec2 grid=flank.xy*vec2(23.,31.);
      float lod=1.-smoothstep(.2,.82,length(fwidth(grid)));
      grid.x+=.5*mod(floor(grid.y),2.);
      float scallop=length((fract(grid)-vec2(.65,.5))*vec2(.81,1.));
      float pearl=exp(-abs(scallop-.48)*31.)*lod*(1.-smoothstep(.12,.29,flank.x));
      float mottle=n(flank.xy*vec2(6.,9.)+flank.z);
      vec3 patches=mix(vec3(.94,.107,.016),vec3(.87,.75,.58),smoothstep(.48,.57,mottle));
      vec3 c=mix(patches*vec3(.61,.8,1.3),patches,heat)*(.78+2.25*flank.y);
      c+=gleam*(rim*(.68+.62*heat)+.085*nacre+.17*pearl);
      if(v.x>3.5)c=vec3(.012)+.67*gleam*exp(-length(v-vec2(4.32,.68))*24.);
      if(erosion<0.)discard;
      gl_FragColor=vec4(c+opal*exp(-erosion*39.),1.);`,X,"solid",Y);z.side=Ue;const R=re(O+`
      float reach=v.x-2.;
      float vein=pow(.5+.5*cos(62.832*v.y+.62*sin(reach*4.)),6.);
      float hem=exp(-min(1.-reach,min(v.y,1.-v.y))*49.);
      vec3 c=mix(gleam,opal,.37)+gleam*(vein*.42+hem+.48*rim);
      float alpha=.14+.25*(1.-reach)+.21*vein+.39*hem+.12*rim;
      gl_FragColor=vec4(c,min(alpha,1.)*smoothstep(0.,.065,erosion));`,X,"alpha",Y);R.forceSinglePass=!0;const ce=new H,pe=new _e(1,20,12),he=pe.attributes.position;for(let ee=0;ee<he.count;ee++){const Ie=he.getX(ee),It=.62+.38*ae(2*Ie+.7);he.setXYZ(ee,Ie*.46,he.getY(ee)*.146*It,he.getZ(ee)*.1*It)}pe.computeVertexNormals(),K(ce,z,pe);for(const ee of[-1,0,1]){const Ie=new W(1,1,10,8),It=Ie.attributes.position,Jt=Ie.attributes.uv;for(let wt=0;wt<It.count;wt++){const St=Jt.getX(wt),ha=2*Jt.getY(wt)-1;Jt.setX(wt,St+2),It.setXYZ(wt,-St*(.24+.17*ha*ha),(.03+.18*St)*ha+.03*St,St*.021*ae(ha*13))}Ie.computeVertexNormals();const pi=K(ce,R,Ie,ee?.09:-.38,ee?-.025:0,ee*.074);if(pi.rotation.x=ee*1.18,ee){pi.scale.setScalar(.54);const wt=Te(ce,z,.017,.32,.022,ee*.064).geometry.attributes.uv;for(let St=0;St<wt.count;St++)wt.setX(St,4+wt.getX(St))}}Nt(ce);const[Re,ze]=ce.children,Le=new ge(Re.geometry,z,28),fe=new _s,Ce=new ge(ze.geometry,R,Le.count);Ce.instanceMatrix=Le.instanceMatrix,Es.add(Le,Ce),Le.frustumCulled=Ce.frustumCulled=!1,Le.instanceMatrix.setUsage(jo);const vs=re(`
      vec2 q=gl_PointCoord*2.-1.;
      float turn=v.y*47.+t*.34;
      q=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*q;
      float dust=exp(-dot(q,q)*4.);
      float facet=1.-smoothstep(.68,.95,abs(q.x)*1.92+abs(q.y));
      float glint=.5+.5*cos(turn*5.);
      float shard=step(.79,v.y);
      float opacity=mix(dust*.59,facet*(.43+.56*glint)*(.56+.44*step(0.,q.x)),shard);
      float fade=smoothstep(.0,.11,v.x)*(1.-smoothstep(.38,1.,v.x));
      vec3 ice=mix(vec3(.35,.59,.97),vec3(.84,1.17,1.52),glint);
      gl_FragColor=vec4(ice,opacity*fade*loss*exp(-dist*.067));`,`
      v=vec2(fract(uv.x+t*(.092+.069*uv.y)),uv.y);
      float turn=uv.y*47.+v.x*4.7;
      p.y+=v.x*(1.12+uv.y);
      p.xz+=v.x*vec2(.31*sin(turn),.24*cos(turn*.81));
      float depth=length((modelViewMatrix*vec4(p,1.)).xyz);
      gl_PointSize=clamp(mix(31.,63.,step(.79,v.y))/max(.1,depth),2.,21.);`),ca=[],da=[];for(let ee=0;ee<320;ee++){const Ie=a()*Ht;ca.push(1.16*ut(Ie),2.08+1.84*ae(Ie),.106),da.push(a(),a())}const ao=new Be;ao.setAttribute("position",new Ne(ca,3)),ao.setAttribute("uv",new Ne(da,2));const oo=new Ee(ao,vs);oo.frustumCulled=!1,Es.add(oo),E.transparent=C.transparent=!0,h.push(ee=>{if(Le.visible=Ce.visible=$.visible=E.visible=C.visible=u.value<1,oo.visible=u.value>.01,E.opacity=C.opacity=1-u.value,T.color.copy(_.color).lerp(F,.52*u.value),!!Le.visible){for(let Ie=0;Ie<Le.count;Ie++){const It=2.7+Ie%6*.66,Jt=Ie*2.4+ee*.71/It;fe.position.set(ae(Jt)*It,1.24+Ie*7%13*.38+.28*ut(ee*.63+Ie),ut(Jt)*It+1),fe.rotation.set(0,Jt,.13*ae(Ie+ee*.63),"YXZ"),fe.scale.setScalar(.48+.107*(Ie%6)),fe.updateMatrix(),Le.setMatrixAt(Ie,fe.matrix)}Le.instanceMatrix.needsUpdate=!0}})}function Xr(P){const T=new nt({color:4219751,roughness:.88}),C=ue(P,-.65,0,0,.24);de(C,A,1.31,.32,1.16,0,.32,0,.11),de(C,T,1.23,.26,1.13,0,.59,0,.12);const F=de(C,T,1.35,1.6,.32,0,1.27,-.47,.15);F.rotation.x=-.14;for(let z=-1;z<=1;z++)for(let R=0;R<3;R++)Te(C,T,.255,z*.39,.86+R*.37,-.35-R*.045).scale.set(.99,1,.54),z<1&&R<2&&Te(C,_,.035,z*.39+.195,1.04+R*.37,-.266-R*.045);for(const z of De){const R=z*.651;for(const ce of De)Ze(C,A,R*.82,0,ce*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);ft(C,T,.166,[R,.63,.4],[R,.98,.46],[R,1.04,-.04],[R,1.75,-.13],[R*.87,1.94,-.48]),ft(C,_,.019,[R,.53,.555],[R,1.07,.6],[R,1.17,.071],[R,1.82,.019],[R*.85,2.06,-.43]),Te(C,T,.145,R,1,.12).scale.z=3.1,Me(C,_,.11,.015,R,1,.54)}de(P,A,1.1,.94,.87,.82,.52,0),de(P,A,1.24,.091,.97,.82,1,0);for(const z of[.24,.53,.82])de(P,_,1,.258,.04,.82,z,.445),de(P,A,.96,.223,.045,.82,z,.46),Te(P,_,.05,.82,z,.53);Ze(P,_,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]);const $=re(`
      float heat=smoothstep(.18,.9,H);
      float fold=.5+.5*cos(v.x*351.8584);
      float light=exp(-9.*(v.y-.43)*(v.y-.43));
      float seam=exp(-abs(min(v.y,1.-v.y)-.049)*170.);
      vec2 thread=v*vec2(320.,107.);
      float weave=(n(thread)-.5)*(1.-smoothstep(.45,2.,length(fwidth(thread))));
      vec3 flax=mix(vec3(.21,.32,.49),vec3(.93,.34,.087),heat);
      vec3 bulb=mix(vec3(.65,.66,.57),vec3(2.6,1.46,.56),heat);
      vec3 c=(flax+bulb*light)*(.58+.42*fold+.21*weave-.32*seam);
      gl_FragColor=vec4(mix(c,haze,smoothstep(7.,38.,dist)),1.);`,"","solid");K(P,$,Ci(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[z,R]of[[.527,1.835],[.31,2.505]])Me(P,_,z,.016,.9,R,-.15).rotation.x=se/2;for(let z=0;z<19;z++)Te(P,_,.011,1.22,1.52+z*.019,0);Te(P,q,.024,1.22,1.5,0),oi(P,.9,1.8,-.15);for(const z of De)Me(P,_,.079,.006,.67+z*.092,1.086,.329).rotation.x=-1.16,ft(P,_,.005,[.67+z*.17,1.09,.32],[.67+z*.16,1.06,.22],[.67-z*.09,1.059,.21]);ft(P,_,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]);const E=ue(P,.414,1.227,.034,-.14);K(E,_,new V(.147,.147,.089,36)).rotation.x=se/2,K(E,B,new Ye(.128,36),0,0,.046),Me(E,_,.132,.011,0,0,.048);for(let z=0;z<12;z++){const R=z*se/6;de(E,oe,.007,z%3?.014:.026,.004,.106*ae(R),.106*ut(R),.05).rotation.z=-R}for(const z of De){const R=ue(E,0,0,.056);R.rotation.z=z*1.04;const ce=z<0?.094:.062;de(R,oe,.011,ce,.005,0,ce/2,0),Te(E,_,.069,z*.091,.137,0).scale.y=.61,Te(E,_,.012,z*.103,.18,0),de(E,_,.024,.077,.037,z*.088,-.146,0).rotation.z=z*.37}Te(E,_,.014,0,0,.06),ft(E,_,.007,[-.052,.15,0],[-.045,.205,0],[0,.22,0],[.045,.205,0],[.052,.15,0]);const O=new nt({color:15321497,roughness:.94});for(let z=0;z<2;z++)de(P,O,.435,.034,.336,1.16+z*.011,1.061+z*.03,.254,.015).rotation.y=.06-z*.09;for(const z of[.118,.135])de(P,_,.39,.002,.005,1.175,1.094,z).rotation.y=-.03;Ze(P,le,1.18,1.094,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]);const X=re(`
      float heat=smoothstep(.18,.9,H);
      float edge=pow(1.-clamp(abs(facing),0.,1.),2.);
      float reed=pow(.5+.5*cos(v.x*100.531),4.);
      float milk=1.-smoothstep(.31,.38,v.y);
      float meniscus=exp(-abs(v.y-.43)*143.);
      vec3 tint=mix(vec3(.27,.56,.91),vec3(1.,.72,.38),heat);
      vec3 c=tint*(.45+.66*milk+.36*reed+1.4*meniscus)+vec3(.82,.98,1.)*edge*1.6;
      gl_FragColor=vec4(c,.32+.44*milk+.21*edge+.09*reed);`,"facing=dot(normalMatrix*normal,normalize(-(modelViewMatrix*vec4(p,1.)).xyz));","alpha","varying float facing;");X.side=Ue;const Y=ue(P,1.266,1.046,-.216);Ze(Y,X,0,0,0,[[0,0],[.099,0],[.123,.023],[.133,.086],[.129,.216],[.116,.27],[.077,.317],[.057,.342],[.052,.413],[.067,.45],[.072,.458],[.064,.46],[.052,.443]],64);for(const[z,R]of[[.113,.018],[.055,.377],[.072,.458]])Me(Y,_,z,.004,0,R,0).rotation.x=se/2;eo(P,16,`
      float orbit=a+t*.18;
      p=vec3(.81+.55*cos(orbit),1.45+.39*age+.055*sin(a+t*.71),.2+.22*sin(orbit));
      fadeIn*=.63+.27*sin(t*1.28);`,"mix(vec3(.56,1.,1.4),vec3(2.,1.23,.54),heat)",45),K(P,Ka,new W(4.5,4.2,68,24),0,2.17,-1)}const st=P=>ae(P*.085)*3.4*te.smoothstep(P,2,14),ii=o?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:i?0:1.45,maxZ:46,curveFn:st};function ri(P,T){return o&&bs(P)<=2.15&&T>=13.5?Math.min(2,(T-13.5)*2/11):i&&T<=12?Math.min(2,(12-T)/6):.12}function Zr(P){const T=o?11:12;for(let E=0;E<16;E++){const O=T*(E+.5)/16,X=o?0:st(O),Y=2-E/8,z=4.75+E*.045;de(P,N,z,Y+.22,T/16,X,(Y-.22)/2,O),de(P,_,z-.06,.043,.075,X,Y-.013,O+T/32-.036);for(const R of De)Te(P,q,.068,X+R*(z/2-.36),Y,O).scale.y=.25,E%2===0&&Ds(P,X+R*(z/2+.44),O,Y*1.82+.42,.46)}de(P,N,5,2.2,2,0,.9,-1);for(const E of De)de(P,I,.83,7,.96,E*1.85,5.49,0,.13),Ds(ue(P,0,2),E*1.86,.49,6.99,.23),de(P,_,.09,6.55,.14,1.43*E,5.22,.42);de(P,I,4.88,.75,1.18,0,8.85,0,.1),de(P,_,4.68,.083,1.19,0,8.59,0);const C=re(`
      float x=abs(v.x-.5), y=v.y*36.;
      float lozenge=abs(1.37*x+abs(fract(y)-.5)-.38);
      float cut=1.-smoothstep(.012,.046+fwidth(lozenge),lozenge);
      float lip=exp(-abs(x-.39)*43.);
      vec3 metal=mix(vec3(.48,.71,.96),vec3(1.,.54,.17),smoothstep(.28,.9,H));
      gl_FragColor=vec4(metal*(.54+.33*sin(v.x*12.)+lip*1.6-.42*cut),1.);`,"","solid");for(const E of De)K(P,C,new W(.076,6.44),E*1.43,5.23,.491);const F=re(`
      vec2 halfSize=vec2(1.465,3.3), q=(2.*v-1.)*halfSize;
      vec2 slope=ray.xy/max(.06,abs(ray.z));
      vec2 wall=(halfSize-sign(slope)*q)/max(abs(slope),vec2(.0001));
      float depth=min(45.,min(wall.x,wall.y));
      float mist=1.-exp(-depth*.074);
      float rib=abs(fract(depth*.44+.5)-.5);
      float lattice=exp(-rib*19.)*(1.-smoothstep(.12,1.,fwidth(depth)));
      float seam=exp(-abs(wall.x-wall.y)*1.6);
      float heat=smoothstep(.28,.9,H);
      vec3 ivory=mix(vec3(.69,.88,1.15),vec3(1.2,.89,.54),heat);
      vec3 c=ivory*(.068+mist*mist*1.35+.11*lattice+.24*seam);
      c+=vec3(1.6)*pow(mist,4.)*(.94+.06*sin(t*.71));
      for(int i=0;i<3;i++){
        float j=float(i), z=.58+j*(.74+.46*j);
        vec2 inset=abs(q+slope*z)-halfSize*(.95-.083*j);
        float d=abs(max(inset.x,inset.y));
        float aa=max(.002,fwidth(d));
        float line=1.-smoothstep(.012,.024+aa,d);
        float halo=exp(-d*17.);
        float alpha=(.76*line+.14*halo)*smoothstep(z-.08,z,depth);
        c=mix(c,ivory*3.1+vec3(.75),min(1.,alpha));
      }
      gl_FragColor=vec4(c,1.);`,"ray=(p-cameraPosition)*vec3(normal.z,1.,normal.z);","solid","varying vec3 ray;");K(P,F,new W(2.93,6.6),0,5.28,.03);const $=re(`vec2 q=v-.5;float rays=n(vec2(bearingAngle(q)*22.,t*.32));
      vec3 glow=mix(vec3(.52,.79,1.),vec3(1.,.79,.44),smoothstep(.28,.9,H));
      gl_FragColor=vec4(glow,pow(max(0.,1.-2.*length(q)),2.)*(.064+.115*rays));`);$.forceSinglePass=!0,K(P,$,new W(13,15),0,5,.82),eo(P,28,`
      p=vec3((position.y-.5)*(2.53+1.6*age)+.17*sin(a+t*.57),
        2.26+5.23*position.z+.62*age+.13*sin(t*.39+a),.16+4.3*age);
      fadeIn*=1.24;`,"mix(vec3(2.2,1.96,1.64),vec3(2.6,1.21,.26),heat*age)",78)}function Rs(P,T,C,F,$,E,O){v.push({id:P,label:T,cue:C,position:new at(F,ri(F,$),$),lookAt:E,accentHex:O})}if(Rs("spawn","Arrival","Follow the inlay.",o?0:st(42),o?0:42,new at(0,i?4:2.6,o?-24:0),16764809),o||i||s==="pilgrimage_kitchen"){const P=o?24:i?-5.6:0,T=i?16:0;jr(ue(d,P,i?0:.12,T,o?-se/2:i?.92:0)),Rs("kitchen","Kitchen","Two cups.",o?21.35:i?st(16)-1.5:st(3),o?0:i?16:3,new at(P,1.22,T),16758626)}if(o||i||s==="pilgrimage_mirror"){const P=i?5.6:0,T=o?-24:i?16:0;Es.position.set(P,i?0:.12,T),Es.rotation.y=i?-.76:0,Yr();const C=T+(i?4.2:5.1);Rs("mirror","Steamed Mirror","A patch of clear glass.",o?0:st(C),C,new at(P,1.85,T),9629695)}const to=o?[0,se/2,se,-se/2]:[0];if(o){Xr(ue(d,-24,.12,0,se/2)),Rs("bedside","Bedside","The lamp is still on.",-20.2,0,new at(-24,1.38,0),16768407),Ja("dust"),K(d,N,new V(8.5,8.65,.42,96),0,-.09,0);for(const C of[.64,.83,3.8,4,7.88,8.33])Me(d,C===.64?q:_,C,.027,0,.12,0).rotation.x=se/2;K(d,Qa,new W(3,3),0,.141,0).rotation.x=-se/2;const P=re(`
      float r=length(p.xz), a=bearingAngle(p.xz);
      float outer=step(3.42,r), track=mix(3.19,3.65,outer);
      float angle=a+t*mix(.019,-.013,outer);
      float phase=angle*mix(120.,144.,outer)/6.2831853;
      float major=1.-step(.5,abs(mod(floor(phase+.5)+3.,6.)-3.));
      float tick=abs(fract(phase+.5)-.5)*.16;
      float u=(r-track)*(1.-2.*outer);
      float aa=max(.002,length(fwidth(p.xz))*.58);
      float rule=min(abs(u),abs(u+.043)*1.6);
      float stroke=max(tick,.5*abs(u-.054-.036*major)-.036-.034*major);
      float ink=1.-smoothstep(.003,.01+aa,min(rule,stroke));
      float catchLight=pow(abs(cos(a*2.-t*.19)),12.);
      vec3 alloy=mix(vec3(1.,.51,.14),vec3(.19,.81,1.),outer);
      gl_FragColor=vec4(alloy*(.73+.94*catchLight),ink*min(.86,.012/aa));`);P.side=Ue,K(d,P,new bt(3.07,3.77,128),0,.123,0).rotation.x=-se/2;const T=re(`
      vec2 q=vec2(abs(v.x-.5)*3.6,7.8-5.2*v.y);
      float r=length(q);
      float line=abs(r-4.19);
      float arc=(exp(-line*43.)+.36*exp(-abs(r-4.31)*61.))*(1.-smoothstep(1.1,1.8,q.x));
      float etch=abs(fract(bearingAngle(q.yx)*31.+.5)-.5);
      arc+=.38*exp(-etch*13.)*smoothstep(4.32,4.36,r)*(1.-smoothstep(4.4,4.51,r))*(1.-q.x*.56);
      float shaft=exp(-q.x*28.)*smoothstep(2.6,3.2,q.y)*(1.-smoothstep(5.5,6.6,q.y));
      float arrow=abs(q.y+1.76*q.x-7.18);
      float head=exp(-arrow*10.)*smoothstep(5.85,6.48,q.y);
      head+=.64*exp(-abs(q.y+1.76*q.x-6.64)*13.)*smoothstep(5.91,6.2,q.y);
      vec3 tint=abs(p.x)>abs(p.z)
        ? (p.x>0.?vec3(1.,.51,.13):vec3(1.,.76,.36))
        : (p.z>0.?vec3(1.,.93,.74):vec3(.32,.85,1.));
      float pulse=.68+.13*sin(r*2.-t*.72);
      float pip=length(vec2(q.x,q.y-7.52));
      float bead=exp(-pip*13.)+exp(-abs(pip-.113)*77.);
      float glint=.81+.19*cos(t*.85+dot(p.xz,vec2(.21,.42)));
      vec3 enamel=mix(vec3(.31,.77,1.),tint,smoothstep(.18,.9,H));
      gl_FragColor=vec4(enamel,pulse*(arc+.58*shaft+1.4*head)+bead*glint);`);T.side=Ue;for(let C=0;C<16;C++){const F=ue(d,0,.124,0,C*se/8),$=C%4?C%2?2.54:3.74:6.9;K(F,_,new aa(.29,$,4),0,0,$/2+.88).scale.set(1,1,.038),F.children[0].rotation.x=se/2,C%4===0&&(K(F,T,new W(3.6,5.2),0,.031,5.2).rotation.x=-se/2)}}(i||o)&&(Zr(ue(d,0,0,o?24.5:0,o?se:0)),Rs("threshold","Wake Threshold","The last step.",o?0:st(11.5),o?15.2:11.5,new at(0,3.85,o?24.5:0),16775390));for(const P of to){const T=ue(d,0,0,0,P),C=o?8:i?12:-2,F=o?P===0?13.5:26:46.5,$=Math.ceil((F-C)/.94),E=(F-C)/$,O=o?4.65:3.96;for(let X=0;X<$;X++){const Y=C+(X+.5)*E,z=o?0:st(Y),R=ue(T,z,0,Y),ce=o?0:(st(Y+E/2)-st(Y-E/2))/E;R.matrix.makeShear(0,0,0,0,ce,0).setPosition(z,0,Y),R.matrixAutoUpdate=!1,de(R,I,O,.38,E-.017,0,o?-.076:-.07,0);for(const pe of De){const he=pe*(O/2-.23);de(R,_,.036,.023,E,he,.12,0),X%4===0&&(Te(R,q,.075,he,.139,0).scale.y=.29),a()<.38&&(de(R,N,.46+a(),.43,.88,pe*(O/2+.7+a()),-.24,0).rotation.z=a()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,o?4:3).forEach(([P,T,C],F)=>{const $=35-F*10,E=o?new at(4.5,1.8,-9).applyAxisAngle(new at(0,1,0),F*se/2):new at(st($)+(F%2?-2:2),1.64,$);g.push({id:"echo-"+F,tag:P,title:T,whisper:C,position:E,radius:o?4.85:2.55});const O=ue(c);O.position.copy(E),Te(O,le,.18,0,0,0),Te(O,q,.05,0,0,0);for(const X of De)Me(O,_,.28+X*.038,.009).rotation.x=X*.69;Nt(O),h.push(X=>{O.rotation.y=X*.66+F,O.position.y=E.y+.09*ae(X+F)})});function Kr(){const P=re(`
      float r=length(p.xy)-1.;
      float a=bearingAngle(p.xy)/6.2831853;
      float pixel=max(.0004,fwidth(r));
      float rule=1.-smoothstep(.00025,.00072+pixel*.82,abs(r));
      float bevel=1.-smoothstep(.00012,.00049+pixel*.69,abs(r-.005));
      float major=abs(fract(a*24.+.5)-.5);
      float minor=abs(fract(a*192.+.5)-.5);
      float fine=(1.-smoothstep(.025,.073+pixel*9.,minor))*smoothstep(-.018,-.015,r);
      float longTick=(1.-smoothstep(.005,.014+pixel,major))*smoothstep(-.038,-.034,r);
      float scale=max(fine*.68,longTick)*(1.-smoothstep(-.004,0.,r));
      float dotRadius=length(vec2(major*.262,r-.017));
      float bead=exp(-dotRadius*122.)+.62*(1.-smoothstep(.002,.003+pixel,abs(dotRadius-.007)));
      float reflection=.5+.5*cos(a*18.84956+t*.073);
      vec3 gold=mix(vec3(.44,.67,1.),vec3(1.,.55,.16),H);
      vec3 pearl=vec3(.85,.92,1.);
      vec3 c=mix(gold,pearl,reflection*reflection);
      float lighting=rule+.3*bevel+.67*scale+.73*bead+.13*exp(-abs(r)*85.);
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);P.forceSinglePass=!0;const T=ue(c,0,20,o?-12:-1);for(let C=0;C<3;C++){const F=K(T,P,new bt(.952,1.04,256));F.scale.setScalar(14+5.25*C),h.push($=>{const E=.12+.19*C+.05*ae(.043*$+2.3*C),O=(C-1)*.52+.19*ae(.037*$+C);F.rotation.set(-se/2-E,O,(C===1?-.024:.019)*$+C,"YXZ")})}}function Qr(){const P=new H,T=N.clone();T.color.setHex(5266037),T.emissive.setHex(1383212),T.flatShading=!0;function C(Y,z,R,ce,pe,he,Re,ze=0){const Le=new V(pe,ce,R-z,6).rotateY(se/6),fe=Le.attributes.position;for(let Ce=0;Ce<fe.count;Ce++){const vs=fe.getX(Ce),ca=fe.getZ(Ce),da=fe.getY(Ce)>0?Re:he;fe.setY(Ce,fe.getY(Ce)+da*(vs+.31*ca))}Le.computeVertexNormals(),K(P,Y,Le,ze,(R+z)/2,0)}C(T,0,1.94,.39,1.02,-.84,.48),C(_,1.94,2.1,1.04,1.04,.48,.48),C(q,2.1,2.129,1.01,1.01,.48,.48),C(_,2.28,2.37,1.01,1.01,.48,.48,.054),C(T,2.37,7.85,.99,.65,.48,-1.53,.054),C(_,7.85,7.94,.67,.67,-1.53,-1.53,.054),de(P,_,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054,Me(P,q,.164,.012,.054,4.33,.779).rotation.x=-.054;const F=[],$=[],E=new _s;for(const Y of to)for(const z of De)for(let R=0;R<(o?4:9);R++){const ce=o?11.8+R*6.6:-10+R*7.75,pe=i&&bs(ce-16)<6?11.2:8.1,he=z*(pe+a()*3.8)+(o?0:st(ce)),Re=new at(he,0,ce).applyAxisAngle(new at(0,1,0),Y),ze=.73+.67*a(),Le=.56+a()*.81;for(let fe=0;fe<3;fe++){const Ce=fe===0?1:fe===1?.44:.21,vs=fe===0?0:1.55+fe*.69;E.position.copy(Re),E.position.x+=z*ut(Y)*vs,E.position.z-=z*ae(Y)*vs,E.position.y=1.19+a()*1.46+fe*1.14,E.rotation.set((a()-.5)*.24,Y+(z<0?1:-1)*(.76+a()),(a()-.5)*.34,"YXZ"),E.scale.set(ze*Ce,Le*Ce,ze*Ce),E.updateMatrix(),F.push(E.matrix.clone())}for(let fe=0;fe<4;fe++){const Ce=.082+a()*.26;E.position.copy(Re),E.position.x-=z*ut(Y)*(2.1+a()*2.2),E.position.z+=z*ae(Y)*(2.1+a()*2.2),E.position.y=.66+a()*6.4,E.position.z+=(a()-.5)*5.5,E.rotation.set(a()-.5,a()*Ht,a()-.5),E.scale.set(Ce,Ce*(1.22+a()*1.68),Ce*.74),E.updateMatrix(),$.push(E.matrix.clone())}}Cr({root:c,ticks:h},P,F.length,(Y,z,R)=>{Y.matrixAutoUpdate=!1,Y.matrix.copy(F[z]).elements[13]+=.23*ae(.34*R+z*2.39996)});const O=re(`
      vec3 fc=cross(dFdx(p),dFdy(p));
      vec3 facet=dot(fc,fc)>1e-12?normalize(fc):vec3(0.,1.,0.);
      vec3 eye=(cameraPosition-p)/max(.00001,length(cameraPosition-p));
      vec3 ray=reflect(-eye,facet);
      float fresnel=pow(1.-clamp(abs(dot(facet,eye)),0.,1.),2.);
      float edge=min(min(v.x,v.y),1.-v.x-v.y);
      float lead=1.-smoothstep(.004,.012+fwidth(edge)*.65,edge);
      float flash=pow(max(0.,dot(ray,normalize(vec3(-.25,.48,-1.)))),28.);
      vec3 gold=mix(vec3(.56,.71,1.),vec3(1.,.58,.2),H);
      vec3 c=mix(vec3(.12,.29,.63),gold,smoothstep(.03,.89,ray.y));
      c+=.18*vec3(sin(ray.x*9.),cos(ray.x*6.),sin(ray.y*11.))+.18;
      c+=vec3(.65,.94,1.)*(lead*.41+fresnel*.39)+gold*flash*1.84;
      gl_FragColor=vec4(c,(.16+.31*lead+.31*fresnel+.33*flash)*exp(-dist*.024));`,`float phase=float(gl_InstanceID)*2.39996;
       float turn=t*.19+phase;
       p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
       p=(instanceMatrix*vec4(p,1.)).xyz;
       p.y+=.26*sin(t*.4+phase);`,"alpha");O.forceSinglePass=!0;const X=new ge(Ir(),O,$.length);$.forEach((Y,z)=>X.setMatrixAt(z,Y)),X.frustumCulled=!1,c.add(X),Kr()}const ni=re(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),Jr={...M0,root:c,world:d,walkBounds:ii,stairs:i,rand:a,ticks:h,shader:re,stone:I,brass:_,oak:A,tile:B,gold:q,basalt:N},en=w?.build(Jr);if(l)Qr();else if(!S)for(const P of to)for(let T=0;T<(o?3:10);T++)for(const C of De){const F=o?11+T*7:T*6-7,$=C*(r?8:9.6),E=ue(d,0,0,0,P);if(n){const O=ue(E,$,0,F+1.6);O.rotation.z=C*.52*ae(T*7+C);const X=5+a()*12;K(O,N,new V(.96,1.34,3,5),0,.41,0),K(O,I,new V(.38,1,X,5),0,X/2+2.57,0),K(O,j,new V(1,1,.085,5),0,2.54,0),ft(O,j,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,X+2.57,.38])}else if(r){Ds(E,$,F,8,.97);for(const O of De)Ds(E,$+.72*O,F+.58,7.7,.32);for(const[O,X,Y]of[[I,.51,0],[_,.112,.44],[j,.043,.6]]){const z=F+Y;ft(E,O,X,[$,7.1,z],[$*.86,11.8,z],[$*.51,15.1,z],[0,17.92,z])}K(E,j,new V(.044,.045,7.3,6),$-C*.98,3.8,F),K(E,ni,new W(6,23),C*4,8,F+1).rotation.z=C*.48}}if(r||n){const P=ue(c,0,r?5.8:10,o?-40:-18);if(r){for(let T=0;T<16;T++){const C=ue(P);C.rotation.z=T*Ht/16,Me(C,_,3.87,.11,0,4.49,0).scale.x=.39,Me(C,j,3.66,.034,0,4.49,0).scale.x=.39,K(C,le,new Ye(3.66,32),0,4.49,0).scale.x=.39}for(const T of[1.73,7.7,8.52])Me(P,j,T,.061);Nt(P),h.push(T=>{P.rotation.z=T*.021})}else{K(P,oe,new _e(8.74,56,36)),oe.fog=!1,Me(P,j,8.89,.083);for(let T=0;T<4;T++){const C=ue(P),F=11+T*2.15;for(let $=0;$<8;$++){const E=$*se/4;for(const[O,X,Y]of[[N,.38,0],[_,.103,.42],[j,.034,.59]])Me(C,O,F-Y,X,0,0,0,.68).rotation.z=E;for(let O=0;O<8;O++){const X=E+.086*O;K(C,_,new V(.053,.054,O?.64:1.54,5),(F+.54)*ut(X),(F+.54)*ae(X),0).rotation.z=X-se/2}}Nt(C),h.push($=>C.rotation.set(.34+T*.29,.49*ae(T*2.8+$*.05),$*(T%2?.054:-.043)+T))}}}l?Ja("stars"):S||(Ur(c,3100,o?59:71,16,n?.88:.14,n?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",!1).position.z=o?0:18),!o&&fs.length&&Ja("dust");const li=[];d.traverse(P=>{(P instanceof Ee||P instanceof Sn)&&li.push(P)});for(const P of li)c.attach(P);Nt(d);let so=!1,ci=0;function di(P){const T=m.value=te.clamp(P,0,1);en?.(T);const C=l?Math.max(0,.9-T):1-T;y?We.value.copy(y.haze):We.value.setHex(k).lerp(new At(2374489),.78*C),x.color=We.value.getHex(),x.density=M*(1.45-.5*T),c.parent instanceof Ut&&c.parent.fog instanceof Yo&&(c.parent.fog.color.copy(We.value),c.parent.fog.density=x.density),ye.emissive.setHex(8436970).lerp(new At(16751926),T),ye.emissiveIntensity=.33+1.5*T;for(const F of p)F.color.copy(ye.emissive),F.intensity=4+T*13}function hi(P,T,C){const F=Math.max(0,P-ci);ci=P,u.value=C?Number(so):te.clamp(u.value+(so?1:-1)*F*.76,0,1),ai.position.copy(T),C||(f.value+=F);for(const $ of h)$(f.value)}function tn(){const P=new Set([I,N,_,A,ie,B,j,q,oe,le,ye,Ka,Qa,ni]);c.traverse(C=>{(C instanceof U||C instanceof Ee)&&(C.geometry.dispose(),P.add(C.material)),C instanceof ge&&C.dispose()});const T=new Set;for(const C of P)C instanceof nt&&(C.map&&T.add(C.map),C.bumpMap&&T.add(C.bumpMap),C.roughnessMap&&T.add(C.roughnessMap)),C.dispose();T.forEach(C=>C.dispose()),p.forEach(C=>C.dispose()),c.clear(),h.length=0,p.length=0,fs.length=0}return di(.9),hi(0,new at,!1),{root:c,landmarks:v,echoes:g,walkBounds:ii,fogConfig:x,getFloorElevation:ri,setMirrorPruned(P){so=P},setWarmth:di,update:hi,dispose:tn}}function Fo(s,e,t,a,o=""){const i=`uniform float uTime, uWarmth;
    varying vec2 vUv;
    varying float vId;
    ${e}
  `;return new Oe({uniforms:s,transparent:!0,depthWrite:!1,side:mt,forceSinglePass:!0,vertexShader:`${i} ${o}
      void main(){
        vUv = uv;
        vId = float(gl_InstanceID);
        ${t}
      }`,fragmentShader:`${i}
      float hash(vec2 p){
        vec3 q = fract(p.xyx * vec3(.1031,.11369,.13787));
        q += dot(q, q.yzx + 19.19);
        return fract((q.x + q.y) * q.z);
      }
      void main(){
        float heat = smoothstep(.28,.90,uWarmth);
        vec3 metal = mix(vec3(.58,.86,1.22),vec3(1.42,.61,.105),heat);
        vec3 gem = mix(vec3(.07,.31,1.3),vec3(.018,.94,.46),heat);
        vec3 pearl = mix(vec3(.82,1.36,1.6),vec3(1.65,1.21,.64),heat);
        ${a}
        #include <colorspace_fragment>
      }`})}function qo(s,e,t,a){const o=new ge(e,t,a);return o.frustumCulled=!1,s.add(o),o}const Ii=`
  vec3 channel(float index, float h, float crossFlow){
    float side = mod(index,2.)*2.-1.;
    float row = floor(index*.5);
    float phase = 2.4*index - .22*uTime;
    float angle = 8.6*h + phase + .34*sin(11.*h+phase);
    float width = .44+1.6*h+.32*sin(8.*h+phase);
    float radius = 1.7 + 3.8*h + width*crossFlow;
    float x = side*(13. + 2.*sin(index*4.) + radius*cos(angle));
    float y = .05 + h*(21.+4.*cos(index*5.));
    float z = -24. + 17.*row + 2.*side + radius*sin(angle);
    return vec3(x,y,z);
  }
`;function I0(s,e){const t=Fo(e,"",`
    vec3 p = channel(vId,uv.y,uv.x*2.-1.);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  `,`
    float h = vUv.y, x = vUv.x*2.-1.;
    float flow = h*33.-uTime*2.2+vId;
    float w = x+.1*sin(1.4*flow+4.*x)+.08*cos(12.*x-flow);
    float vein = exp(-abs(w)*9.) + .42*exp(-abs(w-.39)*22.);
    float lines = pow(.5+.5*cos(w*32.+flow*.3),4.);
    float thread = exp(-abs(w+.48)*19.);
    float grain = hash(floor(vec2(vUv.x*58.,flow*19.)));
    float fade = smoothstep(.0,.08,h)*(1.-smoothstep(.64,1.,h))*(1.-smoothstep(.50,1.,abs(x)));
    vec3 sand = mix(metal,gem,smoothstep(.22,.62,-x));
    vec3 col = sand*(.16+.62*lines+.55*vein) + gem*(1.7*thread+.27*smoothstep(.0,.7,-x));
    col += pearl*(vein*.45+step(.94,grain)*.76);
    gl_FragColor = vec4(col, fade*(.28+.47*grain));
  `,Ii);t.blending=Bt,qo(s,new W(1,1,6,100),t,8);const a=Fo(e,"varying float vGlow, vHue;",`
    float index = floor(vId/80.);
    float seed = fract(vId*.56984);
    float phase = vId*28.31;
    float h = fract(vId*.618034 + uTime*(.047+.043*seed));
    float lane = 2.*fract(vId*.75488)-1.;
    vec3 p = channel(index,h,lane+.37*sin(phase+h*17.));
    p.y += .24*sin(phase+uTime);
    vec4 view = modelViewMatrix*vec4(p,1.);
    float blink = .5+.5*sin(phase+uTime*(1.9+seed));
    vGlow = (.42+.96*blink)*smoothstep(.0,.09,h)*(1.-smoothstep(.74,1.,h));
    vHue = lane;
    view.xy += position.xy*(.14+.26*seed);
    gl_Position = projectionMatrix*view;
  `,`
    vec2 p = vUv*2.-1.;
    float d = dot(p,p);
    float glow = exp(-34.*d) + .18*exp(-4.6*d);
    vec3 col = vHue < -.37 ? gem*1.6 : mix(metal,pearl,.64);
    gl_FragColor = vec4(col,clamp(glow*vGlow,0.,1.));
  `,Ii);a.blending=Bt,qo(s,new W,a,640)}function T0(){const s=Math.PI*1.24,e=new Xt;e.absarc(0,0,1,0,s,!1),e.absarc(0,0,.79,s,0,!0),e.closePath();const t=[new Zt(e,{depth:.06,bevelSize:.018,bevelThickness:.018,bevelSegments:1,curveSegments:24}).translate(0,0,-.03),new Ae(.786,.038,6,40,s).toNonIndexed(),new Ae(1,.029,6,40,s).toNonIndexed(),new V(.085,.085,.27,10).rotateX(Math.PI/2).toNonIndexed(),new J(1.71,.05,.06).translate(.135,0,0).toNonIndexed()];for(let i=0;i<=16;i++){const r=i%4===0?.4:.19;t.push(new J(r,.033,.132).translate(.96-r/2,0,0).rotateZ(i*s/16).toNonIndexed())}const a=new Ke(1).scale(.21,1.18,.24).translate(0,-.25,0);t.push(a);for(const i of t){const r=new Float32Array(i.getAttribute("position").count);i===a&&r.fill(1),i.setAttribute("glass",new ds(r,1))}const o=Zo(t);return t.forEach(i=>i.dispose()),o}function A0(s,e){const t=Fo(e,`
    varying vec3 vNormal, vWorld, vLocal;
    varying float vGlass;
  `,`
    mat4 world = modelMatrix * instanceMatrix;
    vec4 p = world*vec4(position,1.);
    vWorld = p.xyz;
    vLocal = position;
    vNormal = normalize(mat3(world)*normal);
    vGlass = glass;
    gl_Position = projectionMatrix * viewMatrix * p;
  `,`
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(cameraPosition-vWorld);
    vec3 ray = reflect(-eye,n);
    float rim = pow(1.-clamp(dot(n,eye),0.,1.),3.);
    float sun = pow(max(0.,dot(ray,normalize(vec3(.4,.8,.29)))),19.);
    float gleam = exp(-abs(ray.y-.16)*11.);
    float stain = hash(floor(vLocal.xy*27.+vId));
    vec3 brass = mix(metal,gem,.6*smoothstep(.71,.95,stain));
    vec3 col = brass*(.23+.46*max(ray.y,0.)+.63*gleam) + pearl*(2.*sun+.54*rim);
    if(vGlass>.5){
      // Refract the procedural horizon independently for the real and mirrored eye.
      vec3 bent = refract(-eye,n,.67);
      float band = exp(-abs(bent.y+.14)*8.);
      col = gem*(.52+.6*bent.x)+pearl*(band+.82*rim+.36*gleam+sun);
    }
    gl_FragColor = vec4(col,1.);
  `,"attribute float glass;");t.transparent=!1,t.depthWrite=!0,t.side=Ue;const a=qo(s,T0(),t,36);a.instanceMatrix.setUsage(jo);const o=new _s;return i=>{for(let r=0;r<a.count;r++){const n=Math.floor(r/9),l=r*2.39996,c=r%2?1:-1,d=10.1+4.3*Math.sin(l)+.62*Math.sin(i*.31+r);o.position.set(c*(13+5.4*Math.cos(l+.08*i)),d,-26+n*17+5*Math.sin(r*5)),o.rotation.set(l+.15*i,1.7*r+.21*i,r-.19*i),o.scale.setScalar(.68+.42*Math.cos(4*r)),o.updateMatrix(),a.setMatrixAt(r,o.matrix)}a.instanceMatrix.needsUpdate=!0}}function z0(){const s=new H,e={uTime:{value:0},uWarmth:{value:.9}};let t=null,a;function o(){for(const i of s.children)i instanceof ge&&(i.dispose(),i.geometry.dispose(),i.material.dispose());s.clear(),a=void 0,t=null}return{root:s,setMode(i){t!==i&&(o(),t=i,t==="chrono_sand_vortex"&&(I0(s,e),a=A0(s,e),a(e.uTime.value)))},setWarmth(i){e.uWarmth.value=te.clamp(i,0,1)},update(i,r,n){!t||n||(e.uTime.value=i,a?.(i))},dispose:o}}function L0(s=14191){let e=s>>>0;return()=>(e=1664525*e+1013904223>>>0)/4294967296}function D0(){const s=new H;let e="none";const t=new H,a={value:0},o={value:.9},i=z0();let r=null;function n(){i.setMode(null),s.remove(i.root);const p=new Set;t.traverse(f=>{(f instanceof U||f instanceof Ee)&&(p.add(f.geometry),Array.isArray(f.material)?f.material.forEach(m=>p.add(m)):p.add(f.material)),f instanceof ge&&f.dispose()}),p.forEach(f=>f.dispose()),s.remove(t),t.clear(),t.rotation.set(0,0,0),t.scale.setScalar(1),t.position.set(0,0,0),r=null}function l(p,f,m,u=""){const v="uniform float uTime, uWarmth; varying vec2 vUv; "+p;return new Oe({uniforms:{uTime:a,uWarmth:o},transparent:!0,depthWrite:!1,side:mt,forceSinglePass:!0,blending:Bt,vertexShader:`${v} ${u} void main(){ vUv = uv; ${f} }`,fragmentShader:`${v} void main(){ ${m} }`})}function c(p,f,m){const u=new ge(p,f,m);return u.frustumCulled=!1,t.add(u),u}function d(p,f){const m=new _s;r=u=>{for(let v=0;v<p.count;v++)f(m,v,u),m.updateMatrix(),p.setMatrixAt(v,m.matrix);p.instanceMatrix.needsUpdate=!0}}function h(){const p=[[.04,.26],[.38,.58],[.73,.74],[1,.76],[.96,.53],[1.01,.39],[.92,.28],[.94,.16],[.79,.09],[.55,.02],[.78,-.09],[.82,-.24],[.73,-.32],[.69,-.46],[.64,-.98],[.43,-.49],[.29,-.52],[.16,-.4],[.04,-.27]],f=[],m=[],u=[];function v(S,x,k,M,I){const _=f.length/3;f.push(S,x,0),m.push(k,M),I&&u.push(_-I-1,_-I,_,_,_-1,_-I-1)}for(const S of[-1,1]){const x=[0,.35,.72,1,1.36];p.forEach(([k,M],I)=>x.forEach((_,A)=>v(S*k*_,M*_,I,_,I&&A?x.length:0))),[[0,-.45],[.036,-.09],[.058,.12],[.032,.24],[0,.28]].forEach(([k,M],I)=>{v(0,M,-1,0,0),v(S*k,M,-1,1,I?2:0)}),[[0,.2],[.06,.39],[.18,.51]].forEach(([k,M],I)=>{v(S*k,M,-1,0,0),v(S*(k+.013),M,-1,1,I?2:0)})}const g=new Be;g.setIndex(u),g.setAttribute("position",new Ne(f,3)),g.setAttribute("uv",new Ne(m,2));const b=l("varying vec3 vView; varying float phase, fade;",`
      phase = float(gl_InstanceID)*2.39996;
      float beat = phase + uTime*(10.2+3.1*sin(3.2*phase)) - 0.48*abs(position.x);
      float flap = 0.34 + 0.79*sin(beat) + 0.16*sin(2.0*beat+0.6);
      vec3 p = vec3(position.x*cos(flap),position.y,abs(position.x)*sin(flap));
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p,1.0);
      vView = view.xyz;
      fade = smoothstep(1.7,3.0,length((modelViewMatrix * instanceMatrix[3]).xyz));
      gl_Position = projectionMatrix * view;
    `,`
      float warm = smoothstep(0.28,0.9,uWarmth), u = vUv.x, r = vUv.y;
      vec3 n = normalize(cross(dFdx(vView),dFdy(vView)));
      float angle = abs(dot(n,normalize(vView)));
      float film = 0.5+0.5*cos(8.0*angle+5.0*r+phase+0.36*u);
      vec3 blue = mix(vec3(0.09,0.28,1.35),vec3(0.64,0.15,1.38),warm);
      vec3 silk = mix(blue,vec3(0.08,1.32,1.45),film);
      vec3 gold = mix(vec3(0.88,1.39,1.86),vec3(1.96,0.98,0.21),warm);
      float edge = exp(-24.0*abs(r-1.0));
      float rib = u+0.37*sin(4.0*r+0.55*u);
      float vein = exp(-14.0*abs(fract(rib+0.5)-0.5));
      float eye = length(vec2((u-12.5)*0.12,r-0.64));
      float crescent = exp(-66.0*abs(eye-0.135));
      vec2 grain = vec2(u*3.0,r*21.0);
      float seed = fract(sin(dot(floor(grain),vec2(31.7,57.1)))*157.3);
      float spark = pow(0.5+0.5*cos(phase+seed*62.8+uTime*3.7),12.0);
      float dust = spark*exp(-21.0*pow(length(fract(grain)-0.5),2.0));
      vec3 light = silk*(0.39+0.35*film) + gold*(0.44*vein+0.85*crescent);
      if (r > 1.0) light = silk*0.16*exp(-9.0*(r-1.0));
      light += gold*(0.64*edge + 1.6*dust*(1.0-smoothstep(1.0,1.36,r)));
      if (u < 0.0) light = gold*(1.6-r);
      gl_FragColor = vec4(light,fade*(0.61+0.29*warm));
    `),y=L0(3172),w=Array.from({length:72},(S,x)=>({a:x*2.39996,radius:5.65+21.2*y(),speed:(y()<.5?-1:1)*(.55+.84*y()),y:2.3+8*y()**1.6,phase:y()*6.283,size:.34+.43*y()}));d(c(g,b,w.length),(S,x,k)=>{const M=w[x],I=M.phase+k*.67,_=M.a+(k*M.speed+.48*Math.sin(I))/M.radius,A=M.radius+1.15*Math.cos(I);S.position.set(Math.sin(_)*A,M.y+.53*Math.sin(1.6*I)+.17*Math.sin(3.8*I),Math.cos(_)*A),S.rotation.set(-.49+.36*Math.cos(I),_+.53*Math.sin(I),-M.speed*.78,"YXZ"),S.scale.setScalar(M.size)})}return{root:s,setMode(p){if(p!==e&&(n(),e=p,p!=="none")){if(p==="chrono_sand_vortex"){i.setWarmth(o.value),i.setMode(p),s.add(i.root);return}p==="prism_butterflies"&&(s.add(t),h())}},getMode(){return e},setWarmth(p){const f=te.clamp(p,0,1);o.value=f,i.setWarmth(f)},update(p,f,m){if(e!=="none"){if(e==="chrono_sand_vortex"){i.update(p,f,m);return}m||(a.value=p,r?.(p,f))}},dispose(){n(),i.dispose(),e="none"}}}const E0=`
// 7 (Key 6): Shimmer Refraction — Annihilation-inspired living soap-bubble prism & breathing air.
vec3 shimmer(vec3 src, Surface s, vec3 halo) {
  float farField = smoothstep(3.0, 26.0, s.viewDist);
  vec2 flow = curl(s.field * 0.21 + vec2(uTime * 0.06, -uTime * 0.045));
  vec2 eddy = curl(s.field * 0.62 - vec2(uTime * 0.04, uTime * 0.055));
  vec2 breath = (flow * 0.78 + eddy * 0.38) * (2.2 + 6.4 * farField + 2.8 * periphery) * strength;
  vec2 uv = vUv + px * breath;

  // Multi-band liquid soap-film dispersion curving smoothly through the frame
  vec2 disp = px * vec2(-flow.y, flow.x) * (3.2 + 5.8 * periphery + 3.8 * s.rim) * strength;
  vec3 prism = vec3(
    scene(uv + disp * 1.25).r,
    scene(uv + disp * 0.15).g,
    scene(uv - disp * 1.25).b
  );

  // Soft 3-tap liquid lens bloom echo in outer periphery (no hard doubled silhouettes!)
  vec2 centered = vUv - 0.5;
  float r = length(centered);
  vec2 radial = centered / max(r, 1e-4);
  vec2 tang = vec2(-radial.y, radial.x);
  float swell = (0.012 + 0.008 * sin(uTime * 0.52 + r * 5.0)) * smoothstep(0.18, 0.72, r) * strength;
  vec3 echoA = scene(uv - radial * swell + tang * swell * 0.65);
  vec3 echoB = scene(uv - radial * swell * 1.65 - tang * swell * 0.55);
  vec3 softEcho = (echoA * vec3(1.12, 0.86, 1.08) + echoB * vec3(0.74, 1.06, 1.18)) * 0.5;

  // Breathing biological soap-film iridescence over mist, highlights & depth transitions
  float wave = fbm(s.field * 0.28 + flow * 0.9 + vec2(0.0, uTime * 0.07));
  float filmPhase = s.vapor * 1.45 + wave * 1.35 + r * 1.2 + uTime * 0.10;
  vec3 soap = nacre(filmPhase) * mix(vec3(0.78, 1.12, 1.24), vec3(1.18, 0.94, 1.12), uWarmth);
  float caustic = pow(smoothstep(0.28, 0.94, wave), 2.0) * (0.32 + 0.68 * farField);
  float rimBloom = smoothstep(0.08, 0.85, s.rim) * 0.42 + smoothstep(0.16, 0.85, luma(halo)) * 0.55;

  vec3 col = mix(prism, max(prism, softEcho * 0.92), smoothstep(0.22, 0.70, r) * 0.42 * strength);
  col = mix(col, col * (0.78 + 0.52 * soap), 0.34 * farField + 0.24 * periphery);
  col += soap * (rimBloom * 0.34 + caustic * 0.24);
  return col;
}

// 9 (Key 8): Abyssal Stargate — 2001/Enter-the-Void gravitational lensing, silky aurora mandala & spectral ribbons.
vec3 stargate(vec3 src, Surface s, vec3 halo) {
  vec2 centered = vUv - 0.5;
  float r = length(centered);
  vec2 dir = centered / max(r, 1e-4);

  // Smooth relativistic gravitational lens warping distant horizons & starlight around optical center
  float farMask = smoothstep(4.5, 32.0, s.viewDist);
  float lensPull = (0.024 * farMask + 0.014 * periphery) * sin(r * 3.14159) * strength;
  vec2 swirl = vec2(-dir.y, dir.x) * (0.018 * farMask * smoothstep(0.10, 0.68, r) * sin(uTime * 0.30 + s.vapor * 2.8)) * strength;
  vec2 warpedUv = vUv - dir * lensPull + swirl;

  // Radial Star-Gate chromatic streak dispersion on luminous points & distant monoliths
  vec2 specStep = dir * px * (2.6 + 6.4 * farMask + 4.2 * periphery) * strength;
  vec3 lensed = vec3(
    scene(warpedUv + specStep * 1.15).r,
    scene(warpedUv).g,
    scene(warpedUv - specStep * 1.15).b
  );
  // Subtle outward radial star-gate streak glow for bright stars, koi & mirror highlights
  vec3 streak = (scene(warpedUv - specStep * 2.4) + scene(warpedUv - specStep * 4.8)) * 0.5;
  float streakGate = smoothstep(0.32, 1.25, luma(streak)) * (0.28 + 0.42 * periphery);

  // Silky volumetric aurora-mandala interference curtains in deep space (zero harsh wire lines!)
  float logR = log(max(r, 0.05));
  float ang = atan(centered.y, r < 1e-5 ? 1e-5 : centered.x);
  float waveA = sin(logR * 10.5 - uTime * 0.72 + 1.4 * sin(ang * 4.0 + uTime * 0.24) + 3.6 * s.vapor);
  float waveB = cos(logR * 6.2 - uTime * 0.45 - 1.1 * sin(ang * 3.0 - uTime * 0.19) + 2.4 * s.vapor);
  float curtain = pow(max(0.0, waveA * 0.6 + waveB * 0.4), 3.0);
  float mistGate = smoothstep(7.0, 38.0, s.viewDist) * smoothstep(0.14, 0.62, r);

  vec3 spectral = nacre(logR * 0.42 - uTime * 0.08 + s.vapor * 0.6 + (1.0 - uWarmth) * 0.28);
  vec3 jewel = mix(vec3(0.34, 0.12, 0.78), vec3(0.10, 0.56, 0.88), 1.0 - uWarmth);
  vec3 col = lensed * mix(vec3(0.88, 0.84, 1.06), vec3(1.04, 0.92, 0.88), uWarmth * 0.45);
  col += streak * spectral * streakGate * 0.48;
  col += mix(jewel, spectral, 0.62) * curtain * mistGate * (0.42 + 0.32 * periphery);
  col += mix(jewel, spectral, 0.5) * smoothstep(0.22, 1.15, luma(halo)) * 0.28;
  return col;
}

// 10 (Key 9): Melting Solarium — Joshua Light Show liquid mineral-oil projection & sunlit heat mirage.
vec3 solarium(vec3 src, Surface s, vec3 halo) {
  float farField = smoothstep(4.0, 30.0, s.viewDist);
  vec2 p = s.field * 0.16 + vec2(uTime * 0.042, -uTime * 0.058);
  vec2 c1 = curl(p);
  vec2 c2 = curl(p * 2.35 + c1 * 1.45 - vec2(0.0, uTime * 0.075));
  vec2 oilFlow = (c1 * 0.68 + c2 * 0.44) * (1.6 + 5.8 * farField + 2.6 * periphery) * strength;
  vec2 uv = vUv + px * oilFlow;

  vec3 warped = scene(uv);
  vec3 melted = mix(warped, scene(uv + px * c2 * 3.8 * strength), 0.38 * farField);
  float y = luma(melted);
  float oilBand = fbm(p * 1.45 + c1 * 1.15 + vec2(0.0, uTime * 0.05));

  vec3 orchid = vec3(0.32, 0.09, 0.52);
  vec3 vermilion = mix(vec3(0.22, 0.68, 0.88), vec3(1.26, 0.42, 0.16), uWarmth);
  vec3 sunburst = mix(vec3(0.72, 0.96, 1.05), vec3(1.32, 0.94, 0.36), uWarmth);
  vec3 turquoise = vec3(0.18, 0.86, 0.82);

  vec3 oilColor = mix(orchid, vermilion, smoothstep(0.14, 0.58, oilBand));
  oilColor = mix(oilColor, turquoise, smoothstep(0.56, 0.86, oilBand) * (0.42 + 0.38 * farField));
  vec3 glazed = mix(melted, (0.28 + 0.95 * y) * mix(oilColor, sunburst, smoothstep(0.28, 0.95, y)), 0.54 + 0.22 * farField);

  float meniscus = exp(-28.0 * abs(fract(oilBand * 3.2 - uTime * 0.09) - 0.5)) * (0.24 + 0.52 * farField);
  vec3 col = glazed + sunburst * (meniscus * 0.34 + s.rim * 0.24 + smoothstep(0.20, 1.1, luma(halo)) * 0.26);
  return col;
}

// 11 (Key - / 10): Bioluminescent Sumi-e — wet Japanese ink-wash on mulberry paper + deep-sea glowing spores & edge fire.
vec3 sumie(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  vec2 inkFlow = curl(s.field * 0.36 + vec2(uTime * 0.025, -uTime * 0.032));
  vec3 bleed = (src * 2.0 + scene(vUv + px * inkFlow * 3.6) + scene(vUv - px * inkFlow * 2.8)) * 0.25;
  float y = luma(bleed);

  // Hand-laid mulberry washi paper fibers + wet sumi ink pooling in crevices
  float fiber = vnoise(vUv * uResolution * vec2(0.42, 0.14) + s.field * 0.7) * 0.6 +
                vnoise(vUv * uResolution * vec2(0.12, 0.38)) * 0.4;
  float washTone = smoothstep(0.03, 0.62, y / (0.32 + y));
  vec3 sumiInk = vec3(0.015, 0.022, 0.048);
  vec3 indigoWash = vec3(0.06, 0.11, 0.19);
  vec3 vellum = mix(vec3(0.76, 0.84, 0.90), vec3(0.92, 0.87, 0.78), uWarmth * 0.75) * (0.88 + 0.22 * fiber);

  vec3 paper = mix(sumiInk, indigoWash, smoothstep(0.05, 0.36, washTone));
  paper = mix(paper, vellum, smoothstep(0.34, 0.86, washTone));
  // Subtle dark ink contour edge around solid architecture
  float inkContour = smoothstep(0.14, 0.55, s.rim) * s.solid * 0.55;
  paper *= (1.0 - inkContour * 0.55);

  // Bioluminescent coral-teal edge fire & delicate water/stone plankton stipple (never smearing across the sky or eclipse!)
  vec3 bioTeal = vec3(0.14, 1.18, 1.04);
  vec3 bioCoral = mix(vec3(1.24, 0.44, 0.68), vec3(0.46, 0.84, 1.28), cold);
  float wave = 0.5 + 0.5 * sin(s.worldPos.y * 1.9 - uTime * 0.95 + s.vapor * 5.2);
  vec3 bioHue = mix(bioTeal, bioCoral, wave * 0.65);

  float rimGlow = smoothstep(0.14, 0.78, s.rim) * s.solid * (0.40 + 0.60 * smoothstep(2.0, 26.0, s.viewDist));
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;
  // Crisp bioluminescent plankton wave glints on water & fine rising mist pinpoints (zero streaks on eclipse!)
  vec2 cell = floor(s.worldPos.xz * 2.4 + vec2(0.0, uTime * 0.35));
  vec2 local = fract(s.worldPos.xz * 2.4 + vec2(0.0, uTime * 0.35)) - 0.5;
  float h = hash21(cell);
  float twinkle = 0.5 + 0.5 * sin(uTime * (2.2 + 3.0 * h) + h * 19.3);
  float plankton = exp(-dot(local, local) * 34.0) * step(0.68, h) * twinkle * isWater * (1.0 - smoothstep(18.0, 44.0, s.viewDist));
  float waterRim = pow(smoothstep(0.55, 0.95, vnoise(s.worldPos.xz * 1.1 + vec2(uTime * 0.14, -uTime * 0.18))), 2.6) * isWater * 0.42;

  vec3 col = mix(paper, bleed * vec3(0.84, 0.96, 1.05), 0.24 * smoothstep(0.45, 1.4, y));
  col += bioHue * (rimGlow * 0.68 + plankton * 1.35 + waterRim * 0.55);
  col += mix(bioTeal, bioCoral, 0.45) * smoothstep(0.18, 1.1, luma(halo)) * 0.34;
  return col;
}

// 13 (12 · Aerochrome Kirlian): Kodak Aerochrome crimson-rose infrared film + Kirlian electric silhouette coronas.
vec3 aerochrome(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = luma(src);
  float sat = max(src.r, max(src.g, src.b)) - min(src.r, min(src.g, src.b));
  float tone = y / (0.34 + y);

  // Aerochrome infrared film response: obsidian-plum shadows -> crimson/rose midtones -> ivory-gold highs
  vec3 shadowObs = vec3(0.022, 0.010, 0.048);
  vec3 aeroCrimson = mix(vec3(0.96, 0.14, 0.34), vec3(0.32, 0.24, 0.86), cold);
  vec3 aeroRose = mix(vec3(1.18, 0.44, 0.56), vec3(0.56, 0.66, 1.12), cold);
  vec3 aeroGold = mix(vec3(1.24, 0.96, 0.62), vec3(0.84, 0.96, 1.24), cold);

  vec3 film = mix(shadowObs, aeroCrimson, smoothstep(0.04, 0.38, tone));
  film = mix(film, aeroRose, smoothstep(0.32, 0.68, tone + sat * 0.35));
  film = mix(film, aeroGold, smoothstep(0.64, 0.96, tone));
  vec3 base = mix(film, src * vec3(1.15, 0.68, 0.84), 0.18);

  // High-frequency Kirlian corona tendrils radiating softly off 3D architectural edges & koi silhouettes
  vec2 coronaFlow = curl(s.field * 0.72 + vec2(0.0, -uTime * 0.28));
  float discharge = fbm(s.field * 1.4 + coronaFlow * 1.35 + vec2(uTime * 0.18, -uTime * 0.24));
  float coronaEdge = smoothstep(0.10, 0.78, s.rim) * (0.45 + 0.95 * pow(max(discharge, 0.0), 1.7));
  float strand = discharge * 5.2 + dot(coronaFlow, vec2(0.42, -0.27));
  float sparks = thread(strand - uTime * 0.43, 0.09) + 0.56 * thread(strand * 2.17 + uTime * 0.76, 0.065);
  coronaEdge *= 1.0 + 0.18 * sparks;
  vec3 kirlianCyan = mix(vec3(0.28, 1.15, 1.28), vec3(0.45, 0.88, 1.38), cold);
  vec3 kirlianGold = mix(vec3(1.36, 0.78, 0.24), vec3(0.86, 0.62, 1.32), cold);
  vec3 coronaCol = mix(kirlianCyan, kirlianGold, 0.5 + 0.5 * sin(s.worldPos.y * 2.2 + uTime * 1.4 + s.vapor * 4.0));

  vec3 col = base + coronaCol * coronaEdge * (0.72 + 0.28 * s.solid);
  // The shared HDR halo supplies the broad red scatter. A smaller diffusion
  // kernel softens the transition nearest a bright mirror or a pin of fire.
  float inner = 0.0;
  for (int i = 0; i < 6; i++) {
    float tap = luma(scene(vUv + disk[i] * px * (0.0045 * uResolution.y)));
    inner += smoothstep(0.52, 1.55, tap);
  }
  float scatter = luma(halo);
  vec3 emulsion = mix(vec3(1.22, 0.27, 0.18), vec3(0.82, 0.38, 1.12), cold);
  col += emulsion * (0.38 * scatter / (0.45 + scatter) + 0.034 * inner);
  col += mix(aeroRose, kirlianCyan, 0.4) * smoothstep(0.16, 1.05, scatter) * 0.34;

  // Protect unlit sky inside the eclipse, including the shared bloom added
  // after this filter. Keep dark solid silhouettes eligible for edge light.
  float diskMask = (1.0 - s.solid) * (1.0 - smoothstep(0.009, 0.042, y));
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), 1.0 - smoothstep(0.18, 0.88, uWarmth));
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  return mix(col, src - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach), diskMask);
}
`,R0=`
// Use the original exposure, before strokes or dye, to reserve the unlit sky.
// Offset the shared post-pass bloom here so corona taps don't stipple the disk.
vec3 artisanSky(vec3 col, vec3 src, Surface s, vec3 halo) {
  float mask = 1.0 - smoothstep(0.009, 0.042, luma(src));
  // Match the eclipse_ruins sky in dreamWalkModels. Additive motes write
  // light but no depth, so luminance alone leaves pinholes in the reserve.
  if (uBiomeMood == 0.0) {
    vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
    float r = length(ray - normalize(vec3(0.18, 0.345, -1.0)));
    float diskMask = 1.0 - smoothstep(0.099, 0.102, r);
    mask = max(mask, diskMask);
    src = mix(src, min(src, vec3(0.008, 0.004, 0.010)), diskMask);
  }
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), 1.0 - smoothstep(0.18, 0.88, uWarmth));
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  vec3 reserve = src - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  return mix(col, reserve, mask * (1.0 - s.solid));
}

// 18 (17 · Copperplate Etching): 17th-century Hevelius celestial atlas & Piranesi burin cross-hatching on antique vellum.
vec3 copperplateEtching(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = luma(src);
  float tone = clamp(y / (0.34 + y), 0.0, 1.0);

  // Subtle laid-parchment cotton grain (warm antique ivory -> icy cyanotype vellum at low Warmth H%)
  float fiber = vnoise(vUv * uResolution * vec2(0.45, 0.12)) * 0.55 +
                vnoise(vUv * uResolution * 0.22 + s.field * 0.5) * 0.45;
  vec3 vellum = mix(vec3(0.95, 0.89, 0.76), vec3(0.80, 0.88, 0.94), cold) * (0.90 + 0.16 * fiber);
  vec3 sepiaInk = mix(vec3(0.11, 0.075, 0.055), vec3(0.045, 0.088, 0.165), cold);
  vec3 goldLeaf = mix(vec3(1.18, 0.84, 0.32), vec3(0.56, 0.92, 1.12), cold);

  // Progressive 4-layer copperplate burin cross-hatching modulated gently by 3D curl flow so lines follow organic contours
  float distanceWash = smoothstep(28.0, 58.0, s.viewDist);
  vec2 flow = curl(s.field * 0.32) * (1.4 - 1.1 * distanceWash);
  vec2 g = gl_FragCoord.xy * 0.52 + flow;
  float h1 = 0.5 + 0.5 * sin((g.x + g.y) * 1.55);          // +45 deg primary hatch
  float h2 = 0.5 + 0.5 * sin((g.x - g.y) * 1.55);          // -45 deg cross hatch
  float h3 = 0.5 + 0.5 * sin(g.y * 1.85 + sin(g.x * 0.08) * 1.4); // horizontal shadow engraving
  float h4 = 0.5 + 0.5 * sin(g.x * 2.10);                  // deep vertical shadow burin

  // Lift the fine cuts into a continuous ink wash before the primary diagonals.
  float ink = (1.0 - smoothstep(0.42, 0.76, tone)) * smoothstep(0.46, 0.88, h1) * 0.62;
  ink = max(ink, (1.0 - smoothstep(0.24, 0.54, tone)) * smoothstep(0.44, 0.86, h2) * 0.78);
  float fine = (1.0 - smoothstep(0.11, 0.34, tone)) * smoothstep(0.40, 0.84, h3) * 0.88;
  fine = max(fine, (1.0 - smoothstep(0.04, 0.18, tone)) * (0.55 + 0.45 * smoothstep(0.36, 0.82, h4)) * 0.95);
  ink = max(ink, fine * (1.0 - 0.54 * distanceWash));
  ink = mix(ink, 0.46 * (1.0 - tone), 0.48 * distanceWash);

  // Crisp engraved architectural keylines around columns, mirrors & shrines
  float lumEdge = abs(luma(scene(vUv + vec2(px.x * 1.5, 0.0))) - luma(scene(vUv - vec2(px.x * 1.5, 0.0)))) +
                  abs(luma(scene(vUv + vec2(0.0, px.y * 1.5))) - luma(scene(vUv - vec2(0.0, px.y * 1.5))));
  float contour = clamp(smoothstep(0.12, 0.52, s.rim) * s.solid * 0.95 + smoothstep(0.14, 0.44, lumEdge) * 0.56, 0.0, 1.0);
  ink = clamp(max(ink, contour), 0.0, 0.96);

  vec3 col = mix(vellum, sepiaInk, ink);
  // Subtle illuminated gilt wash on bright mirrors, lanterns, koi & eclipse corona
  float giltMask = smoothstep(0.54, 1.45, y) * 0.58 + smoothstep(0.18, 1.05, luma(halo)) * 0.34;
  col = mix(col, mix(col, goldLeaf * (0.65 + 0.55 * tone), 0.68), clamp(giltMask, 0.0, 0.85));

  return artisanSky(col, src, s, halo);
}

// 19 (18 · Turner Storm-Light): J.M.W. Turner incandescent romantic seascape glaze, painterly sky shafts & molten sea.
vec3 turnerStormlight(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float farMask = smoothstep(3.5, 30.0, s.viewDist);
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;

  // Sweeping diagonal romantic impasto brushstroke smear & wind-driven atmospheric haze
  vec2 wind = vec2(0.76, 0.42);
  vec2 eddy = curl(s.field * 0.22 + vec2(uTime * 0.04, -uTime * 0.025));
  vec2 brushStep = px * (wind * (2.6 + 6.8 * farMask) + eddy * (1.8 + 3.4 * farMask)) * strength;
  vec3 smear = (src * 2.0 + scene(vUv + brushStep) + scene(vUv - brushStep) + scene(vUv + brushStep * 2.0) * 0.6) / 4.6;
  float y = luma(smear);
  float tone = y / (0.36 + y);

  // Turner radiant light-shaft glaze: stormy indigo-slate shadows -> burnt sienna/rose clouds -> incandescent sulfur-gold sun
  vec3 stormSlate = mix(vec3(0.08, 0.11, 0.19), vec3(0.05, 0.11, 0.22), cold);
  vec3 burntSienna = mix(vec3(0.74, 0.29, 0.16), vec3(0.22, 0.44, 0.74), cold);
  vec3 roseCloud = mix(vec3(0.96, 0.56, 0.48), vec3(0.46, 0.68, 0.94), cold);
  vec3 sulfurSun = mix(vec3(1.36, 1.04, 0.52), vec3(0.76, 0.96, 1.18), cold);

  float cloudMist = fbm(s.field * 0.15 + eddy * 0.85 + vec2(uTime * 0.03, -uTime * 0.02));
  vec3 glaze = mix(stormSlate, burntSienna, smoothstep(0.08, 0.46, tone));
  glaze = mix(glaze, roseCloud, smoothstep(0.36, 0.74, tone + cloudMist * 0.24));
  glaze = mix(glaze, sulfurSun, smoothstep(0.68, 0.98, tone));

  // Smooth diagonal crepuscular light shafts streaming across distant mist (gentle painterly rays, zero zigzags)
  float shaftCoord = (vUv.x * 1.15 - vUv.y * 0.68) * 3.6 + cloudMist * 0.42 + uTime * 0.04;
  float shafts = pow(0.5 + 0.5 * sin(shaftCoord * 3.14159), 2.4) * (0.20 + 0.65 * farMask);
  float waterGold = pow(smoothstep(0.35, 0.92, vnoise(s.worldPos.xz * 0.9 + vec2(uTime * 0.12, -uTime * 0.09))), 2.2) * isWater;

  vec3 col = mix(smear, glaze, 0.56 + 0.24 * farMask);
  col += mix(roseCloud, sulfurSun, 0.65) * (shafts * 0.22 + waterGold * 0.44 + smoothstep(0.16, 1.05, luma(halo)) * 0.44);
  col += sulfurSun * smoothstep(0.16, 0.76, s.rim) * s.solid * 0.24;
  // Drag broken highlights across the water, turning the knife upright on masonry.
  vec2 stroke = mix(s.field.yx, s.field, isWater) * vec2(0.85, 6.4) + eddy * 0.55;
  float ridges = smoothstep(0.42, 0.82, vnoise(stroke));
  float glint = smoothstep(0.14, 0.85, luma(src) + 0.38 * s.rim + 0.26 * waterGold);
  col += sulfurSun * ridges * glint * s.solid * (0.18 - 0.12 * farMask);
  return artisanSky(col, src, s, halo);
}

// 20 (19 · Psychedelic Batik Silk). Sweeping wax stems, pools of dye and broken capillary veins.
vec3 batikSilk(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = max(0.0, luma(src));
  float light = y / (0.26 + y);
  vec3 indigo = mix(vec3(0.028, 0.016, 0.13), vec3(0.012, 0.028, 0.14), cold);
  vec3 peacock = mix(vec3(0.012, 0.58, 0.48), vec3(0.035, 0.24, 0.86), cold);
  vec3 orchid = mix(vec3(0.83, 0.025, 0.31), vec3(0.38, 0.12, 0.82), cold);
  vec3 saffron = mix(vec3(1.38, 0.53, 0.035), vec3(0.35, 0.83, 1.12), cold);
  vec3 silk = mix(vec3(1.32, 0.99, 0.53), vec3(0.90, 1.04, 1.24), cold);

  // Stretch the pattern over the sky dome. On stone and water the folds stay
  // pinned to the world, even as the eye moves through a curtain of silk.
  vec3 p = mix((s.worldPos - uCameraPos) * 0.18, s.worldPos, s.solid);
  vec2 loom = p.xz + p.y * vec2(0.72, -0.56);
  vec2 q = loom * vec2(0.54, 0.39);
  q += 0.48 * curl(q * 0.61 + p.xy * 0.09);
  q += 0.34 * sin(q.yx * 2.3 + sin(p.zy * 0.84));
  float pool = fbm(q * 1.38 + 0.21 * sin(p.xy));
  float stem = q.x * 0.36 + 0.32 * sin(q.y * 2.1 + pool * 4.2) + pool * 1.45;
  float bath = 0.5 - 0.5 * cos(stem * 3.14159);
  vec3 dye = mix(indigo, peacock, smoothstep(0.02, 0.41, bath));
  dye = mix(dye, orchid, smoothstep(0.36, 0.72, bath));
  dye = mix(dye, saffron, smoothstep(0.76, 1.0, bath));
  dye = mix(indigo, dye, smoothstep(0.0, 0.54, light));
  dye *= 0.24 + 1.22 * light + 0.28 * (pool - 0.5);

  // Tjanting outlines enclose each colour. Fine dye leaks fracture the
  // reserve, tapering to nothing as their spacing falls below a pixel.
  float outline = thread(stem * 2.0 + 0.10, 0.048);
  float bleed = thread(stem * 2.0 + 0.10, 0.19);
  float split = vnoise(q * 5.1 + 0.76 * curl(q * 2.7)) - 0.5;
  float vein = thread(split, 0.034) * smoothstep(0.32, 0.68, pool);
  float beads = thread(q.y * 5.2 + pool, 0.18) * thread(stem * 2.0 - 0.14, 0.034);
  dye *= 1.0 - 0.44 * bleed - 0.24 * vein;
  dye += silk * (0.26 + light) * (0.66 * outline + 0.42 * beads + 0.18 * vein);

  // A glancing highlight runs down the warp. Reflected light and passing
  // fish lift the short cross-threads independently of the dye pattern.
  vec3 eye = (uCameraPos - s.worldPos) / max(0.001, s.viewDist);
  float satin = 1.0 - smoothstep(0.0, 0.65, abs(dot(eye, vec3(0.82, 0.48, 0.30)) + 0.48 * (pool - 0.5)));
  float weave = thread(loom.x * 17.0 + q.y, 0.22) + 0.48 * thread(loom.y * 13.0 - q.x, 0.18);
  float sheen = smoothstep(0.12, 0.94, y + 0.40 * s.rim + 0.48 * luma(halo));
  dye += silk * sheen * (0.12 + 0.18 * satin + 0.20 * weave) * (0.32 + 0.68 * s.solid);
  dye += mix(saffron, silk, light) * smoothstep(0.60, 2.2, y) * 0.68;
  return artisanSky(dye, src, s, halo);
}

// 21 (20 · Velvet Thermal Aurora). Soft bands of radiant colour suspended in depth.
vec3 thermalAurora(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = max(0.0, luma(src));
  float glow = max(0.0, luma(halo));
  float radiance = y / (0.30 + y);
  float scatter = glow / (0.52 + glow);
  float rim = smoothstep(0.025, 0.82, s.rim);
  float depth = smoothstep(1.2, 45.0, s.viewDist);

  // Intersect a slowly billowing curtain with the reconstructed surfaces.
  // The dome carries a wider, quieter echo of the same colour currents.
  vec3 p = mix((s.worldPos - uCameraPos) * 0.22, s.worldPos, s.solid);
  float breath = sin(0.37 * uTime + 0.28 * p.y);
  vec2 flow = p.xz * 0.16 + p.y * vec2(-0.09, 0.045);
  float fold = fbm(flow + 0.32 * sin(p.yx * 0.43 + 0.34 * breath) + vec2(0.0, 0.036 * uTime));
  float wave = dot(p, vec3(0.22, 0.66, -0.32)) + 8.6 * fold + 0.72 * breath;
  float field = 0.54 * sin(wave + 2.4 * sin(0.55 * p.x + 0.42 * breath)) + 0.52 * (fold - 0.5);
  float heat = 0.88 * radiance + 0.18 * scatter + rim * (0.13 + 0.12 * s.solid);
  heat += 0.12 * (1.0 - depth) + field * (0.33 + 0.065 * s.solid);

  // Diffuse isotherms bend with the light in reflections and on curved rims.
  // Integrate away narrow crests at depth breaks instead of outlining pixels.
  float phase = heat * 18.0 + wave * 0.84 - 0.64 * uTime;
  float resolved = 1.0 - smoothstep(0.55, 2.8, fwidth(phase));
  float swell = 0.5 + 0.5 * cos(phase);
  float crest = swell * swell * resolved * (0.75 + 0.25 * s.solid);
  heat += 0.115 * crest;

  vec3 abyss = vec3(0.005, 0.004, 0.032);
  vec3 cobalt = mix(vec3(0.022, 0.056, 0.78), vec3(0.16, 0.024, 0.66), cold);
  vec3 rose = mix(vec3(0.92, 0.018, 0.32), vec3(0.035, 0.38, 1.02), cold);
  vec3 amber = mix(vec3(1.45, 0.42, 0.028), vec3(0.08, 0.94, 1.16), cold);
  vec3 gold = mix(vec3(1.18, 1.36, 0.19), vec3(0.92, 1.17, 1.42), cold);
  vec3 aura = mix(abyss, cobalt, smoothstep(0.01, 0.35, heat));
  aura = mix(aura, rose, smoothstep(0.30, 0.62, heat));
  aura = mix(aura, amber, smoothstep(0.58, 0.83, heat));
  aura = mix(aura, gold, smoothstep(0.80, 1.07, heat));
  aura *= 0.54 + 0.64 * radiance + 0.20 * crest;
  aura += mix(rose, gold, radiance) * (0.26 * scatter + 0.12 * rim);
  return artisanSky(aura, src, s, halo);
}

// Feather the painted corona outside the disk so the subsequent history
// taps don't carry its bright inner edge back into the sky reserve.
const vec3 eclipseAxis = normalize(vec3(0.18, 0.345, -1.0));
float coronaCoverage(vec3 ray, float solid) {
  if (uBiomeMood != 0.0) return 1.0;
  float radius = length(ray - eclipseAxis);
  return mix(smoothstep(0.103, 0.108, radius), 1.0, solid);
}

// 22 (21 · Chagall Velvet Gouache). Opaque strokes over a lapis ground.
vec3 chagallGouache(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float farWash = smoothstep(2.0, 19.0, s.viewDist);
  float rim = smoothstep(0.04, 0.64, s.rim);
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  vec2 dome = ray.xy + ray.z * vec2(-0.57, 0.36);
  vec2 ground = mix(dome * 4.6, s.field * 0.32, s.solid);

  // Bend a flat brush around the moon. A second, narrower load of paint
  // catches along one side of each stroke, leaving the rag visible between.
  vec2 paper = vUv * uResolution;
  vec2 swirl = curl(ground * 0.76 + 0.38 * s.vapor);
  vec2 arc = ray.xy - eclipseAxis.xy;
  vec2 tangent = vec2(-arc.y, arc.x) / sqrt(0.012 + dot(arc, arc));
  vec2 brush = mix(tangent, vec2(0.77, 0.36), s.solid) + 0.64 * swirl;
  vec2 tooth = paper * 0.32;
  float rag = 0.64 * vnoise(tooth) + 0.36 * vnoise(tooth.yx * vec2(2.1, 0.92)) - 0.5;
  vec2 stroke = paper * vec2(0.045, 0.114) + 1.7 * brush + 0.22 * rag;
  float dab = smoothstep(0.27, 0.71, vnoise(stroke));
  float dry = smoothstep(0.41, 0.72, vnoise(stroke * vec2(1.3, 2.8) + swirl) + 0.34 * rag);

  // Pick up adjacent pigment along the stroke, stopping at sharp value breaks.
  vec2 reach = brush * px * (1.3 + 4.8 * farWash) * (0.65 + dab);
  vec3 loaded = 0.5 * (scene(vUv + reach) + scene(vUv - reach));
  float y = max(0.0, luma(src));
  float pickup = 1.0 - smoothstep(0.09, 0.52, abs(luma(loaded) - y) / (0.11 + y));
  vec3 paint = mix(src, loaded, pickup * (0.22 + 0.36 * farWash) * (1.0 - rim));
  float value = max(0.0, luma(paint));
  float tone = value / (0.34 + value);
  float cloud = fbm(ground + 0.48 * swirl);
  float body = tone + tone * (1.0 - tone) * (0.32 * (dab - 0.5) + 0.14 * (dry - 0.5) + 0.52 * (cloud - 0.5));

  vec3 lapis = mix(vec3(0.022, 0.040, 0.30), vec3(0.008, 0.066, 0.18), cold);
  vec3 plum = mix(vec3(0.22, 0.026, 0.16), vec3(0.094, 0.088, 0.21), cold);
  vec3 cobalt = mix(vec3(0.055, 0.20, 0.86), vec3(0.054, 0.32, 0.62), cold);
  vec3 rose = mix(vec3(0.91, 0.14, 0.26), vec3(0.42, 0.37, 0.74), cold);
  vec3 ochre = mix(vec3(1.26, 0.62, 0.096), vec3(0.48, 0.71, 0.92), cold);
  vec3 chalk = mix(vec3(1.64, 1.34, 0.77), vec3(1.05, 1.28, 1.52), cold);
  float blush = smoothstep(0.32, 0.84, cloud + 0.16 * (paint.r - paint.b) / (0.25 + value));
  vec3 col = mix(lapis, plum, blush) * (0.09 + 0.96 * smoothstep(0.0, 0.46, body));
  col = mix(col, mix(cobalt, rose, blush), smoothstep(0.27, 0.66, body));
  col = mix(col, ochre, smoothstep(0.56, 0.79, body));
  col = mix(col, chalk, smoothstep(0.73, 0.93, body));
  col *= 1.0 + 0.19 * rag + 0.085 * (dry - 0.5) - 0.27 * rim * (1.0 - tone);

  // Chalk dust gathers in the dark just beyond a bright edge.
  float dust = max(0.0, luma(halo) - 0.46 * y);
  float bloomDust = dust / (0.30 + dust);
  col += mix(cobalt, rose, bloomDust) * bloomDust * (0.31 + 0.18 * dry + 0.24 * rag);
  col += chalk * smoothstep(0.76, 2.6, y) * (0.32 + 0.16 * dab);
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}

// 23 (22 · Prismatic Soap-Film). A draining membrane on black opal.
vec3 prismaticOilSlick(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float y = max(0.0, luma(src));
  float light = y / (0.29 + y);
  float rim = smoothstep(0.02, 0.78, s.rim);
  vec3 eye = (uCameraPos - s.worldPos) / max(0.001, s.viewDist);

  // Use the shallower depth change on each axis to keep the surface normal
  // on this side of a silhouette. Explicit taps leave phase derivatives valid.
  vec2 dx = vec2(px.x, 0.0), dy = vec2(0.0, px.y);
  vec2 ahead = vec2(depthAt(vUv + dx), depthAt(vUv + dy)) - s.linearDepth;
  vec2 behind = s.linearDepth - vec2(depthAt(vUv - dx), depthAt(vUv - dy));
  vec2 fov = vec2(uInvProjection[0][0], uInvProjection[1][1]);
  vec2 slope = mix(ahead, behind, lessThan(abs(behind), abs(ahead))) / (2.0 * px * fov * s.linearDepth);
  vec2 screen = (vUv * 2.0 - 1.0) * fov;
  vec3 normal = vec3(slope, 1.0 + dot(screen, slope));
  float incidence = inversesqrt(max(1.0, dot(normal, normal) * (1.0 + dot(screen, screen))));
  float water = (1.0 - smoothstep(0.012, 0.06, abs(s.worldPos.y))) * s.solid;
  incidence = mix(incidence, abs(eye.y), water);
  float grazing = 1.0 - incidence;
  float fresnel = grazing * grazing * grazing * grazing * grazing;

  vec3 p = mix(-eye * 8.0, s.worldPos, s.solid);
  vec2 drift = uTime * vec2(0.041, -0.027);
  vec2 q = p.xz * vec2(0.34, 0.26) + p.y * vec2(0.21, -0.39);
  vec2 eddy = curl(q * 0.58 - drift);
  q += 0.51 * eddy + 0.27 * sin(q.yx * 2.3 + drift) + drift;
  float tide = fbm(q);
  float ripple = sin(3.2 * p.z + 1.2 * p.x + 7.0 * tide - 0.46 * uTime);
  float depth = log2(1.0 + s.viewDist);
  float thickness = 1.62 + 2.75 * tide + 0.27 * sin(1.8 * depth + 2.4 * q.x + 0.16 * uTime);
  thickness += 0.15 * water * ripple + 0.29 * rim;

  // Refract into a water film. Filter the optical path before wrapping it,
  // attenuating the narrow secondary reflection first at grazing angles.
  float cosFilm = sqrt(1.0 - 0.565 * (1.0 - incidence * incidence));
  float phase = 6.283185 * thickness * cosFilm + 0.86 * depth;
  float span = fwidth(phase);
  float coherence = 1.0 - smoothstep(0.42, 3.1, span);
  float fine = 1.0 - smoothstep(0.20, 1.55, span);
  vec3 waves = 0.5 + 0.5 * cos(phase + vec3(0.0, 2.19, 4.28));
  waves *= waves;
  vec3 gold = mix(vec3(1.12, 0.55, 0.052), vec3(0.55, 0.80, 0.99), cold);
  vec3 orchid = mix(vec3(0.74, 0.028, 0.68), vec3(0.16, 0.085, 0.82), cold);
  vec3 jade = mix(vec3(0.012, 0.79, 0.44), vec3(0.052, 0.94, 0.72), cold);
  vec3 sapphire = vec3(0.052, 0.068, 0.64);
  vec3 peach = mix(vec3(1.24, 0.29, 0.18), vec3(0.56, 0.88, 1.08), cold);
  vec3 opal = gold * waves.r + orchid * waves.g + jade * waves.b;
  float fringe = 0.5 + 0.5 * sin(2.0 * phase + 4.1 * tide);
  opal = mix(opal, mix(sapphire, peach, waves.r), fine * fringe * fringe * 0.81);
  opal = mix(vec3(0.095, 0.15, 0.31), opal, coherence);

  float sheen = (0.58 + 0.42 * s.solid) * (0.46 + 0.78 * light + 0.68 * fresnel);
  vec3 col = src * vec3(0.052, 0.068, 0.14) / (1.0 + 0.42 * y);
  col += opal * (sheen * light * (0.36 + 0.64 * light) + rim * (0.056 + 0.36 * light));
  vec3 pearl = mix(vec3(1.18, 0.80, 0.54), vec3(0.62, 0.89, 1.14), cold);
  col += pearl * (0.84 * smoothstep(0.72, 2.5, y) + 0.21 * rim * light);
  col *= coronaCoverage(-eye, s.solid);
  return artisanSky(col, src, s, halo);
}
`,$0=`
// 25 (24 · Crystalline Borealis). Look along the folds of a luminous veil
// through cleaved quartz. Its reflection follows the moving water below.
vec3 crystallineBorealis(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.018, 0.064, abs(s.worldPos.y)));
  float rim = smoothstep(0.06, 0.78, s.rim);
  float depth = smoothstep(2.0, 13.0, s.viewDist);
  float middle = depth * (1.0 - smoothstep(13.0, 38.0, s.viewDist));
  float clearGlass = smoothstep(0.09, 0.34, length((vUv - 0.5) * vec2(1.52, 1.0)));
  float cut = clearGlass * min(1.0, rim + 0.87 * water + 0.48 * middle * s.solid);
  cut *= 1.0 - smoothstep(26.0, 40.0, s.viewDist);
  float t = 0.22 * uTime;

  // Skew a pair of opposed triangular cuts into long diamonds. Use the
  // footprint on the unbroken plane to retire small facets at grazing angles.
  vec2 plane = s.field * vec2(1.74, 0.94);
  plane += 0.37 * curl(plane * 0.33);
  vec2 lattice = vec2(plane.x + plane.y, plane.x - plane.y);
  cut *= 1.0 - smoothstep(0.14, 0.65, length(fwidth(lattice)));
  vec2 id = floor(lattice);
  vec2 local = fract(lattice) - 0.5;
  float seed = hash21(id);
  vec2 face = vec2(sign(local.x + local.y), sign(local.x - local.y));
  vec2 normal = face * vec2(0.54, 0.36) + vec2(seed, hash21(id + 9.0)) - 0.5;
  vec2 crystalOffset = px * normal * (2.5 + 6.0 * seed) * cut * strength;
  vec3 refracted = scene(vUv + crystalOffset);
  refracted.r = scene(vUv + crystalOffset * 0.68).r;
  refracted.b = scene(vUv + crystalOffset * 1.36).b;
  vec3 glass = mix(src, refracted, 0.62 * cut);
  float y = max(0.0, luma(glass));
  float light = y / (0.32 + y);
  float flash = dot(normal, ray.xy) * 3.6 + seed * 12.0 + t * 1.6;
  float bevel = 1.0 - smoothstep(0.0, 0.085, 0.5 - max(abs(local.x), abs(local.y)));
  float glint = smoothstep(0.86, 1.0, cos(flash)) * cut * (0.23 + 0.77 * bevel);

  // Project the sky onto a vertical cylinder. Columns stay upright when
  // the camera pitches and double back in the reflected half of the sky.
  vec2 horizon = ray.xz * inversesqrt(max(0.04, dot(ray.xz, ray.xz)));
  vec2 wind = horizon * 3.8 + uCameraPos.xz * 0.058;
  wind = mix(wind, s.worldPos.xz * 0.18, 0.64 * s.solid * (1.0 - water));
  float ripple = vnoise(s.worldPos.xz * vec2(1.2, 8.6) + t) - 0.5;
  float altitude = mix(ray.y, -ray.y + 0.064 * ripple, water);
  wind += vec2(0.21, -0.14) * t + altitude * vec2(0.39, -0.16);
  float wave = dot(wind, vec2(2.1, -1.76)) + 2.8 * fbm(wind + 0.4 * sin(wind.yx + t));
  float fold = sin(wave + 0.85 * sin(1.6 * wave - t));
  float hem = 0.18 + 0.096 * fold + 0.055 * sin(wave * 2.3 + t);
  float h = altitude - hem;
  float silk = vnoise(wind * 13.5 + fold + t);
  float flute = vnoise(wind * 37.0 + t * 1.8);
  float shafts = 0.28 + 0.86 * silk * silk + 0.32 * flute;
  float drape = smoothstep(-0.04, 0.018, h) * exp(-max(h, 0.0) * 6.8);
  float trail = exp(-abs(h) * 46.0) + 0.37 * exp(-abs(h - 0.046) * 74.0);
  float veil = (1.0 - s.solid) + water * 0.60 + (s.solid - water) * depth * 0.26;
  veil *= 1.0 - 0.88 * (1.0 - clearGlass) * smoothstep(0.36, 0.77, glass.b);
  vec3 jade = mix(vec3(0.026, 1.15, 0.48), vec3(0.032, 0.39, 1.30), cold);
  vec3 aqua = mix(vec3(0.075, 0.86, 1.30), vec3(0.19, 1.09, 1.44), cold);
  vec3 violet = mix(vec3(0.52, 0.13, 1.12), vec3(0.33, 0.56, 1.09), cold);
  vec3 rose = mix(vec3(1.29, 0.36, 0.66), vec3(0.89, 1.06, 1.36), cold);
  vec3 pearl = mix(vec3(1.46, 0.94, 0.37), vec3(0.82, 1.18, 1.46), cold);
  vec3 aurora = mix(jade, aqua, smoothstep(-0.72, 0.85, fold));
  aurora = mix(aurora, violet, smoothstep(0.045, 0.20, h));
  aurora = mix(aurora, rose, smoothstep(0.17, 0.35, h));
  vec3 col = glass * mix(vec3(0.49, 0.64, 0.89), vec3(0.21, 0.52, 0.94), cold);
  col = mix(col, y * vec3(0.034, 0.081, 0.33), 0.80 * veil);
  col += aurora * veil * shafts * (drape * 0.95 + trail * 0.44);
  col += mix(aqua, pearl, seed) * glint * (0.21 + 1.55 * light);
  col += pearl * (0.28 * rim * light + 0.22 * smoothstep(0.28, 1.65, luma(halo)));

  // 22° minimum deviation through hexagonal ice. Chord distance keeps the
  // ring circular on the celestial sphere, with brighter horizontal dogs.
  float radius = length(ray - eclipseAxis);
  float arc = radius - 0.381618;
  float dogs = exp(-33.0 * abs(ray.y - eclipseAxis.y));
  float ring = exp(-abs(arc) * 87.0) + 0.25 * exp(-abs(arc) * 24.0);
  vec3 spectrum = mix(rose, aqua, smoothstep(-0.008, 0.011, arc));
  if (uBiomeMood == 0.0) col += spectrum * ring * (0.17 + 0.81 * dogs) * (1.0 - s.solid);

  // Trace the two horizontal parhelia back to HDR lanterns. Project the
  // deflected rays through the camera, rejecting sources outside the frame.
  vec2 fov = vec2(uInvProjection[0][0], uInvProjection[1][1]);
  vec3 view = normalize(vec3((2.0 * vUv - 1.0) * fov, -1.0));
  vec3 tangent = normalize(vec3(-view.z, 0.0, view.x));
  float scatter = 0.0;
  for (int i = 0; i < 2; ++i) {
    vec3 beam = 0.927184 * view + (i == 0 ? 0.374607 : -0.374607) * tangent;
    vec2 uv = 0.5 + 0.5 * beam.xy / (fov * max(0.001, -beam.z));
    float edge = max(abs(uv.x - 0.5), abs(uv.y - 0.5));
    vec2 blur = px * vec2(1.8, 3.5);
    float lamp = luma(0.5 * scene(uv) + 0.25 * (scene(uv + blur) + scene(uv - blur)));
    scatter += smoothstep(1.12, 3.6, lamp) * (1.0 - smoothstep(0.46, 0.5, edge));
  }
  col += mix(pearl, aqua, light) * scatter * (0.12 + 0.13 * cut);
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}
`,F0=`
vec3 scifiEclipse(vec3 col, vec3 src, Surface s, vec3 halo, vec3 ray) {
  col *= coronaCoverage(ray, s.solid);
  if (uBiomeMood != 0.0) return col;
  float disk = (1.0 - smoothstep(0.099, 0.102, length(ray - eclipseAxis))) * (1.0 - s.solid);
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool) + vec3(0.08, 0.01, -0.04);
  vec3 dark = min(src, vec3(0.008, 0.004, 0.010)) - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  return mix(col, dark, disk);
}

// 32 · Calligraphic Ink-Mist Wash (Arrival-mood): monochrome sumi-e & alpine vapor with warm gold rim contours.
vec3 arrivalInkWash(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec2 inkFlow = curl(vUv * 7.5 + vec2(uTime * 0.08, -uTime * 0.05));
  vec2 uvSmoke = vUv + px * inkFlow * (3.6 * smoothstep(2.0, 22.0, s.viewDist)) * strength;
  vec3 sm = scene(uvSmoke);
  float y = max(0.0, luma(sm));
  float tone = y / (0.30 + y);
  float edge = smoothstep(0.08, 0.75, s.rim);
  float mist = fbm(s.worldPos.xz * 0.14 + inkFlow * 0.9 - vec2(uTime * 0.06, 0.0));
  vec3 paper = mix(vec3(0.86, 0.83, 0.76), vec3(0.76, 0.86, 0.94), cold);
  vec3 soot = mix(vec3(0.032, 0.034, 0.044), vec3(0.018, 0.034, 0.062), cold);
  vec3 goldRim = mix(vec3(1.38, 0.94, 0.44), vec3(0.68, 0.94, 1.24), cold);
  vec3 mono = mix(soot, paper, smoothstep(0.06, 0.86, tone));
  vec3 col = mix(sm * 0.42 + mono * 0.68, mono, 0.56);
  float ringContour = exp(-abs(fract(tone * 4.5 + mist * 0.85) - 0.5) * 26.0) * (0.28 + 0.72 * edge);
  col = mix(col, soot * 0.6, ringContour * 0.42 * s.solid);
  col += goldRim * (edge * 0.36 + smoothstep(0.28, 1.6, luma(halo)) * 0.24);
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.92)) * 0.48);
  return scifiEclipse(col, src, s, halo, ray);
}
`,q0=`
vec3 reserveUmbra(vec3 col, vec3 src, vec3 halo, Surface s, vec3 ray) {
  float shade = uBiomeMood == 0.0 ? (1.0 - smoothstep(0.104, 0.109, length(ray - eclipseAxis))) : 0.0;
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool);
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  vec3 spill = halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  vec3 black = min(src, vec3(0.004, 0.002, 0.006));
  vec3 reserve = src + (black - src - spill) / max(0.001, strength);
  return mix(col, reserve, shade * (1.0 - s.solid));
}

// Use the same swell, capillary ripples and distance fade as the planar reflector.
float trippySea(Surface s) {
  return s.solid * (1.0 - smoothstep(0.015, 0.06, abs(s.worldPos.y)));
}
vec3 trippyReflection(vec3 ray, Surface s, vec3 wave) {
  vec2 slope = vec2(wave.y - 0.5, dot(wave, vec3(1.0, 0.52, 0.24)) - 0.88);
  slope *= vec2(0.025, 0.071) * min(1.0, 18.0 / max(1.0, s.viewDist));
  return reflect(ray, normalize(vec3(slope.x, 1.0, slope.y)));
}

// 38 · Bismuth Hopper Iridescence. Two reflected beams from an oxide coating.
// Snell's law gives n cos(theta_t) directly. Sample three wavelengths in nm.
vec3 oxideFilm(float nm, float incidence, float warmth) {
  const float n = 2.25;
  float path = 2.0 * nm * sqrt(n * n - 1.0 + incidence * incidence);
  vec3 fringe = 0.5 + 0.5 * cos(6.2831853 * path / vec3(650.0, 535.0, 452.0));
  vec3 film = fringe * fringe;
  film /= 0.24 + max(film.r, max(film.g, film.b));
  vec3 peacock = film.r * vec3(1.38, 0.43, 0.038)
               + film.g * vec3(0.012, 0.86, 0.68)
               + film.b * vec3(0.20, 0.054, 1.18);
  peacock += vec3(0.26, -0.37, 0.18) * film.r * film.b;
  vec3 opal = film * vec3(0.32, 0.88, 1.46) + vec3(0.018, 0.092, 0.31);
  return mix(opal, peacock, warmth);
}

vec3 bismuthIridescentPrism(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float warm = smoothstep(0.28, 0.90, uWarmth);
  float sea = trippySea(s);
  vec3 wave = waterWaves(s.worldPos.xz, uTime * 0.34);
  vec3 sky = mix(ray, trippyReflection(ray, s, wave), sea);
  float stone = s.solid - sea;
  float y = max(0.0, luma(src));
  float tone = y / (0.18 + y);

  // The oxide grows in shallow square terraces across each face. Use the
  // world-space normal for incidence, switching to grazing at a depth break.
  vec3 normal = cross(dFdx(s.worldPos), dFdy(s.worldPos));
  normal /= max(1e-8, length(normal));
  float cosine = abs(dot(normal, ray));
  float rim = smoothstep(0.08, 0.74, s.rim);
  float incidence = mix(0.56, cosine * (1.0 - rim), stone);
  incidence = mix(incidence, abs(sky.y), sea);
  vec2 face = vec2(s.worldPos.x + s.worldPos.z, s.worldPos.y);
  vec2 steps = abs(fract(face * 0.43 + 0.5) - 0.5);
  float square = max(steps.x, steps.y) * 7.0;
  float ledge = thread(square, 0.044) * stone;
  float growth = floor(square) + smoothstep(0.22, 0.78, fract(square));
  float flow = 0.38 * uTime + dot(sky, vec3(4.5, 6.0, 2.2));
  float nm = 414.0 + 107.0 * sin(flow + 1.3 * sin(7.0 * sky.y - 0.21 * uTime));
  nm += stone * (17.0 * growth + 42.0 * sin(0.92 * face.y + 0.42 * uTime));
  vec3 film = oxideFilm(nm, incidence, warm);

  float crest = smoothstep(0.54, 0.90, dot(wave.yz, vec2(0.72, 0.28)));
  float sheen = stone * (0.013 + 0.73 * rim + 0.15 * tone) + 0.095 * ledge;
  sheen += sea * (0.022 + 0.30 * crest + 0.13 * tone);
  sheen += (1.0 - s.solid) * tone * (0.022 + 0.048 * s.vapor);
  vec3 alloy = mix(vec3(0.12, 0.37, 0.78), vec3(0.84, 0.46, 0.13), warm);
  vec3 col = src * (0.14 + 0.23 * film * s.solid) + alloy * y * 0.62 + film * sheen;
  col += mix(film, vec3(1.0), 0.38) * max(0.0, y - 0.52) * 0.47;
  float floorMask = stone * smoothstep(0.87, 0.99, abs(normal.y)) * (1.0 - rim);
  col = mix(src, col, smoothstep(5.0, 10.0, s.viewDist) * (1.0 - 0.86 * floorMask));
  return reserveUmbra(col, src, halo, s, ray);
}

// 39 · Sumi-e Gold-Leaf Astral Wash. Loose flakes turn on their narrow axis.
float leafDust(vec3 dome) {
  vec2 q = (dome.xy + dome.z * vec2(0.41, -0.15)) * 2.15;
  q -= vec2(0.11, 0.23) * uTime;
  vec2 cell = floor(q);
  float seed = hash21(cell);
  vec2 p = fract(q) - 0.5 - 0.58 * (vec2(hash21(cell + 4.7), hash21(cell - 8.3)) - 0.5);
  float angle = seed * 57.0 + uTime * 0.91;
  p.x += 0.084 * sin(angle);
  p = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * p;
  float glint = 0.5 + 0.5 * cos(3.0 * angle);
  float flake = abs(p.x) + abs(p.y) * (2.8 - 1.6 * glint);
  return smoothstep(0.62, 0.94, seed) * (0.14 + glint * glint)
       * (1.0 - smoothstep(0.016, 0.069, flake) + 0.11 * exp(-108.0 * dot(p, p)));
}

vec3 astralGoldLeafWash(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float warm = smoothstep(0.28, 0.90, uWarmth);
  float sea = trippySea(s);
  float y = max(0.0, luma(src));
  vec3 metal = mix(vec3(0.80, 1.02, 1.30), vec3(1.68, 0.81, 0.105), warm);
  vec3 pearl = mix(vec3(0.84, 1.02, 1.22), vec3(1.37, 1.08, 0.62), warm);

  // Broken, nearly horizontal brush strokes. Pigment pools on the drying
  // edge of each translucent layer, leaving narrow dark tide marks.
  vec2 paper = (ray.xy + ray.z * vec2(0.42, -0.21)) * vec2(17.0, 94.0);
  float tooth = vnoise(paper * 3.8);
  float brush = fbm(paper + 2.4 * s.vapor) - 0.5;
  float density = y / (0.23 + y) + 0.052 * brush + 0.013 * (tooth - 0.5);
  float level = max(0.0, density) * 6.0;
  float wash = (floor(level) + smoothstep(0.34, 0.72, fract(level))) / 6.0;
  wash = mix(density, wash, 0.62);
  float pool = thread(level - 0.32, 0.066);
  vec3 ink = vec3(0.004, 0.006, 0.019) + vec3(0.075, 0.16, 0.46) * wash * wash;
  ink *= 1.0 + 0.26 * brush - 0.30 * pool;
  ink += pearl * (0.24 * smoothstep(0.51, 0.91, density) + 0.76 * max(0.0, y - 0.64));

  // Gild only the lip that faces a lighter neighbour, and the specular
  // ridge of a wave. The leaf breaks into brighter scales as it turns.
  float light = max(luma(scene(vUv + px * vec2(-1.3, 0.8))), luma(scene(vUv + px * vec2(1.3, 0.8))));
  float cut = max(0.0, light - y) / (0.046 + light);
  float rim = smoothstep(0.12, 0.72, s.rim);
  float vein = (s.solid - sea) * rim * (0.13 + cut * 0.96);
  float ridge = max(0.0, y - luma(scene(vUv - px * vec2(0.0, 1.5)))) / (0.06 + y);
  vein += sea * (0.76 * ridge + 0.84 * smoothstep(0.18, 0.68, y));
  float flash = 0.5 + 0.5 * sin(0.98 * uTime + 7.0 * brush + 2.7 * tooth + ray.y * 22.0);
  float leaf = vein * (0.54 + 0.81 * flash) + 0.62 * smoothstep(0.42, 0.92, y);
  leaf += 1.23 * leafDust(s.front - uCameraPos) * smoothstep(6.0, 10.0, s.viewDist);
  vec3 col = ink + metal * leaf;
  col = mix(src, col, smoothstep(2.4, 7.8, s.viewDist));
  return reserveUmbra(col, src, halo, s, ray);
}

// 40 · Psychedelic Chromatic Liquid Aurora. Each curtain has a bright
// scalloped lower lip, a narrow fringe and a long upward falloff.
vec3 liquidCurtain(vec2 p, float t, float warm) {
  float drift = 5.2 * p.x + 0.41 * t;
  float fold = drift + 1.26 * sin(drift * 1.37 - 0.61 * t) + 0.42 * sin(4.3 * drift - t);
  float base = 0.11 * sin(fold) + 0.034 * sin(2.4 * fold - 0.47 * t);
  float h = p.y - base;
  float stripe = p.x * 107.0 + 2.7 * fold + 0.53 * t;
  float fibres = 0.55 + 0.32 * sin(stripe + 1.37 * sin(1.82 * stripe)) + 0.13 * cos(stripe * 3.1);
  float arc = exp(-abs(h) * 86.0);
  float train = exp(-max(h, 0.0) * 10.0) * smoothstep(-0.027, 0.012, h);
  float pulse = 0.62 + 0.38 * sin(fold * 1.5 - 0.74 * t);
  vec3 teal = vec3(0.012, 1.14, 0.74);
  vec3 rose = vec3(1.26, 0.026, 0.47);
  vec3 violet = vec3(0.28, 0.037, 1.24);
  vec3 fire = mix(vec3(0.38, 0.80, 1.28), vec3(1.86, 0.80, 0.044), warm);
  vec3 silk = mix(teal, rose, smoothstep(-0.7, 0.7, sin(drift + 1.6 * h - t * 0.78)));
  silk = mix(silk, violet, smoothstep(0.02, 0.24, h));
  vec3 edge = mix(silk, fire, smoothstep(0.44, 0.88, pulse));
  return (0.32 + pulse) * (edge * arc * 0.60 + silk * train * (0.21 + 0.46 * fibres)
       + violet * exp(-abs(h) * 8.0) * 0.088);
}

vec3 hyperChromaticAurora(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float warm = smoothstep(0.28, 0.90, uWarmth);
  float sea = trippySea(s);
  vec3 wave = waterWaves(s.worldPos.xz, uTime * 0.34);
  vec3 sky = mix(ray, trippyReflection(ray, s, wave), sea);
  // Two oblique cuts through the sky dome. The second drifts against the
  // first, giving the folds room to open and close around one another.
  float t = uTime * 0.53;
  vec2 p = vec2(sky.x, sky.y);
  p.x += 0.16 * sky.z + 0.047 * sin(sky.y * 8.0 + sky.z * 3.0 + 0.38 * t);
  vec3 light = liquidCurtain(p - vec2(0.0, 0.24), t, warm);
  vec2 q = vec2(-sky.x + 0.54 * sky.z - 0.34 * sky.y, sky.y + 0.12 * sky.x);
  light += 0.75 * liquidCurtain(q - vec2(0.0, 0.43), 9.7 - 0.71 * t, warm);
  float veil = smoothstep(0.018, 0.15, sky.y) * (1.0 - smoothstep(0.68, 0.96, sky.y));
  float mirror = (0.42 + 0.44 * wave.y) * smoothstep(2.0, 4.2, s.viewDist);
  float vault = 1.0 - s.solid + sea * mirror;
  vec2 split = px * (vUv - 0.5) * periphery * (5.0 + 1.3 * sin(t));
  vec3 echo = vec3(scene(vUv + split).r, src.g, scene(vUv - split).b);
  vec3 twilight = mix(src, echo, 0.46) * vec3(0.36, 0.39, 0.63) + vec3(0.007, 0.004, 0.028);
  twilight += light * veil + max(src - 0.66, vec3(0.0)) * 0.55;
  return reserveUmbra(mix(src, twilight, vault), src, halo, s, ray);
}
`,B0=`
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Tr=`
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,Ar=`
${Tr}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}

vec3 waterWaves(vec2 p, float t) {
  float a = vnoise(p * vec2(1.35, 4.6) + vec2(t * 0.7, t * 0.9));
  float b = vnoise(p * vec2(3.6, 13.5) - vec2(t * 0.9, t * 0.45) + a * 0.8);
  return vec3(a, b, vnoise(p * vec2(12.0, 38.0) + vec2(-t * 0.8, t * 1.1) + b * 0.6));
}

vec3 nacre(float phase) {
  vec3 film = 0.5 + 0.5 * cos(6.283185 * (phase + vec3(0.0, 0.33, 0.67)));
  vec3 gold = vec3(1.12, 0.78, 0.43), sea = vec3(0.48, 0.89, 0.90), rose = vec3(0.94, 0.55, 0.97);
  return (gold * film.r + sea * film.g + rose * film.b) / 1.5;
}
`,O0=`
precision highp float;
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uRain;       // 0..1 raindrop ring ripples (active in Liminal Nocturne)
uniform float uWarmth;     // 0..1
uniform float uDreamSheen;
uniform vec3 uWaterTint;
uniform vec3 uWaterGlow;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uPulseOrigin;
uniform float uPulseRadius;
uniform float uPulseStrength;
uniform float uPulseCold;
uniform float uDreamWarp;
varying vec4 vProjected;
varying vec3 vWorldPos;
${Ar}

// Procedural expanding raindrop rings in world XZ coordinates
float rainRipples(vec2 xz, float t) {
  vec2 cell = floor(xz * 0.72), local = fract(xz * 0.72) - 0.5;
  float h = hash21(cell);
  float phase = fract(t * (0.45 + 0.35 * h) + h * 7.13);
  vec2 center = (vec2(hash21(cell + 3.1), hash21(cell + 9.7)) - 0.5) * 0.55;
  float dist = length(local - center), radius = phase * 0.44;
  float ring = exp(-abs(dist - radius) * 42.0) * (1.0 - phase) * smoothstep(0.0, 0.08, phase);
  return ring * step(0.35, h);
}

// Two submerged strata slide at different rates under a moving eye. Snell's
// law bounds the lateral travel even when the surface is nearly edge-on.
vec3 submergedLight(vec2 p, vec3 eye, vec2 swell, float t) {
  vec2 ray = -0.75 * eye.xz * inversesqrt(0.4375 + 0.5625 * eye.y * eye.y);
  vec2 q = (p + ray * 1.4 + swell * 0.85) * 3.8;
  vec2 bent = q + 1.27 * sin(q.yx * 0.87 + vec2(t, -0.73 * t));
  bent += 0.68 * sin(bent.yx * 1.67 - t * 0.51);
  float focus = sin(bent.x + t * 0.48) + sin(bent.y - t * 0.62) + 0.62 * cos(dot(q, vec2(0.71, -0.95)) + t);
  float lace = 1.0 / (1.0 + 240.0 * focus * focus);
  lace *= (0.54 + 0.46 * cos(bent.y + bent.x)) * (1.0 - smoothstep(0.06, 0.34, fwidth(focus)));

  vec2 deep = (p + ray * 4.8 + swell * 1.5) * 2.45;
  vec2 id = floor(deep);
  float h = hash21(id);
  vec2 offset = fract(deep) - 0.5 - 0.73 * (vec2(hash21(id + 7.1), hash21(id - 3.2)) - 0.5);
  float d2 = dot(offset, offset);
  float spark = exp(-3600.0 * d2) + 0.085 * exp(-186.0 * d2);
  spark *= smoothstep(0.62, 0.92, h) * (0.58 + 0.42 * sin(t * (2.1 + h) + 74.0 * h));
  spark *= 1.0 - smoothstep(0.018, 0.078, length(fwidth(deep)));
  vec3 ice = vec3(0.13, 0.80, 1.0), gold = vec3(1.0, 0.59, 0.18);
  float warmth = smoothstep(0.05, 0.95, uWarmth);
  vec3 light = mix(ice, gold, warmth) * lace * 0.028;
  light += mix(ice, gold, mix(warmth, h, 0.25)) * spark * 0.64;
  return light * (1.0 + 1.6 * uDreamSheen);
}

void main() {
  vec2 p = vWorldPos.xz;
  float t = uTime * 0.34;
  vec3 waves = waterWaves(p, t);
  float nA = waves.x, nB = waves.y, nC = waves.z;
  vec3 toCam = cameraPosition - vWorldPos;
  float dist = length(toCam);
  vec3 viewDir = toCam / max(dist, 0.001);

  float rain = uRain > 0.02 ? (rainRipples(p, uTime) + rainRipples(p * 1.45 + 17.3, uTime * 1.18)) * uRain : 0.0;
  float pulseRing = 0.0;
  vec3 pulseGlint = vec3(0.0);
  if (uPulseStrength > 0.001) {
    float pd = length(vWorldPos - uPulseOrigin) - uPulseRadius;
    pulseRing = exp(-pd * pd * 0.45) * uPulseStrength;
    pulseRing += 0.42 * exp(-(pd + 1.8) * (pd + 1.8) * 0.85) * uPulseStrength;
    vec2 crests = pd + vec2(-0.15, 1.65) + 0.14 * (nB - 0.5);
    vec2 peaks = exp(-crests * crests * vec2(23.0, 36.0));
    vec3 prism = mix(vec3(1.0, 0.54, 0.12), vec3(0.55, 0.23, 1.0), 0.5 + 0.5 * sin(pd * 5.2 + nA * 3.0 - t));
    pulseGlint = mix(prism, vec3(0.22, 0.87, 1.0), uPulseCold) * dot(peaks, vec2(0.42, 0.32)) * uPulseStrength;
  }

  vec2 swell = vec2(nB - 0.5, nA + 0.52 * nB + 0.24 * nC - 0.88) * vec2(0.013, 0.052);
  swell += vec2(rain * 0.016, rain * 0.022) + vec2(pulseRing * 0.022, pulseRing * 0.034);

  float distAtten = min(1.0, 18.0 / max(dist, 1.0));
  vec2 projUv = vProjected.xy / max(vProjected.w, 0.0001) + swell * distAtten;
  vec3 refl = texture2D(tDiffuse, clamp(projUv, 0.002, 0.998)).rgb;

  // Schlick Fresnel so grazing horizon angles mirror cleanly while steep downward angles show abyssal depth
  float ndotv = clamp(viewDir.y, 0.0, 1.0);
  float fresnel = mix(0.24, 0.96, pow(1.0 - ndotv, 2.8));

  float gleam = smoothstep(0.83, 1.0, nC) * smoothstep(0.22, 0.82, nA);
  vec3 abyss = uWaterGlow * (0.35 + 0.28 * nA) * mix(0.65, 1.05, uWarmth);
  abyss += submergedLight(p, viewDir, swell, t) * smoothstep(0.12, 0.68, ndotv);
  vec3 col = mix(abyss, refl * uWaterTint * (0.82 + 0.34 * nB), fresnel);
  col += gleam * refl * 0.42 + uWaterGlow * rain * 0.36;

  float crest = smoothstep(0.52, 0.94, nB * 0.72 + nC * 0.28 + rain * 0.12);
  // Sparse, world-anchored specular points. Broaden subpixel glints at
  // grazing angles and conserve their energy as the crests recede.
  float calm = (1.0 - uRain) * smoothstep(6.0, 10.0, dist) * (1.0 - smoothstep(26.0, 38.0, dist));
  vec2 stars = p * 1.65;
  vec2 footprint = fwidth(stars);
  if (calm * crest > 0.0) {
    float seed = hash21(floor(stars));
    vec2 delta = fract(stars) - 0.5 - 0.52 * (vec2(seed, fract(seed * 71.3)) - 0.5);
    vec2 width = sqrt(0.0016 + 0.22 * footprint * footprint);
    vec2 d = delta / width;
    float glint = exp(-dot(d, d)) * 0.0016 / (width.x * width.y);
    float flash = smoothstep(0.76, 1.0, sin(53.0 * seed + t * 3.2 + 5.0 * nA));
    col += vec3(0.65, 0.86, 1.0) * glint * flash * crest * calm * fresnel;
  }
  vec3 pearl = nacre(ndotv * 1.7 + nA + 0.33 * nB + 0.06 * t);
  col += pearl * (0.055 + 0.24 * refl) * crest * fresnel * uDreamSheen * distAtten;
  if (uDreamSheen > 0.05) {
    float thickness = 1.7 * ndotv + 0.58 * nA + 0.17 * nB + 0.09 * t;
    vec3 film = 0.5 + 0.5 * cos(thickness * vec3(9.2, 11.4, 13.9) + vec3(0.0, 1.4, 3.1));
    float grazing = fresnel * (1.0 - smoothstep(0.08, 0.56, ndotv));
    col += film * (0.024 + refl * 0.17) * grazing * (uDreamSheen - 0.05) * distAtten;
  }
  if (pulseRing > 0.001) {
    vec3 waveTint = mix(mix(vec3(1.0, 0.76, 0.42), vec3(0.66, 0.42, 1.0), 0.38), vec3(0.54, 0.88, 1.0), uPulseCold);
    col += (waveTint * pulseRing * (0.45 + 0.55 * fresnel) + pulseGlint) * distAtten;
  }

  // Exponential distance fog matching the 3D scene FogExp2
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
}
`,zr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,W0=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uFrame;
uniform sampler2D uDepth;
uniform sampler2D uPrevFrame;
uniform float uTime;
uniform float uFilterMode;
uniform float uIntensity;
uniform float uWarmth;
uniform float uApproach;
uniform float uBiomeMood;
uniform float uMotion;
uniform float uNear;
uniform float uFar;
uniform mat4 uInvProjection;
uniform mat4 uCameraWorld;
uniform vec3 uCameraPos;
uniform vec2 uResolution;
uniform vec3 uPulseOrigin;
uniform float uPulseRadius;
uniform float uPulseStrength;
uniform float uPulseCold;
uniform float uDreamWarp;

${Ar}
vec2 px;
float periphery, strength;
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 scene(vec2 uv) { return texture2D(uFrame, clamp(uv, 0.0, 1.0)).rgb; }
vec2 spiral(int i) {
  float a = float(i) * 2.399963;
  return vec2(cos(a), sin(a)) * sqrt((float(i) + 0.5) / 8.0);
}
float fbm(vec2 p) {
  mat2 octave = mat2(1.64, -1.23, 1.23, 1.64);
  return 0.56 * vnoise(p) + 0.29 * vnoise(octave * p + 9.1) + 0.15 * vnoise(octave * octave * p - 4.7);
}

// Analytic curl of a bicubic value-noise potential, continuous across cell boundaries.
vec2 curl(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1,0)), c = hash21(i + vec2(0,1)), d = hash21(i + 1.0);
  vec2 g = 6.0 * f * (1.0 - f) * (vec2(b - a, c - a) + (a - b - c + d) * u.yx);
  return vec2(g.y, -g.x);
}

struct Surface {
  vec3 worldPos, front;
  float linearDepth, viewDist, solid, rim, vapor;
  vec2 field;
};
// Opposed taps from the soft centre to the outer reach of the halo.
const vec2 disk[6] = vec2[6](vec2(0.31, 0.12), vec2(-0.15, 0.41), vec2(0.49, 0.47),
                            vec2(-0.58, 0.44), vec2(0.94, -0.18), vec2(0.16, 0.98));
float proximity(vec2 uv) { return 1.0 - texture2D(uDepth, clamp(uv, 0.0, 1.0)).r; }
float depthAt(vec2 uv) {
  return uNear * uFar / (uNear + proximity(uv) * (uFar - uNear));
}
Surface surface(int mode) {
  float rawDepth = texture2D(uDepth, vUv).r;
  vec4 view = uInvProjection * vec4(vUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
  vec3 local = view.xyz / max(view.w, 1e-6);
  Surface s;
  s.solid = 1.0 - step(0.9999, rawDepth);
  s.linearDepth = mix(uFar, -local.z, s.solid);
  // Limit empty sky to a finite dome for the vapor field.
  if (rawDepth >= 0.9999) local = view.xyz * (48.0 / max(length(view.xyz), 1e-6));
  s.worldPos = (uCameraWorld * vec4(local, 1.0)).xyz;
  s.viewDist = length(s.worldPos - uCameraPos);
  vec3 vaporPos = mix(uCameraPos, s.worldPos, min(1.0, 48.0 / max(s.viewDist, 0.001)));
  s.field = vaporPos.xz + vaporPos.y * vec2(0.43, -0.86);
  s.solid *= 1.0 - smoothstep(34.0, 74.0, s.viewDist);
  s.front = mix(uCameraPos, s.worldPos, min(1.0, 9.0 / max(s.viewDist, 0.001)));
  s.rim = s.vapor = 0.0;
  if (mode == 5) return s;
  vec2 p = (s.front.xy + s.front.z * vec2(-0.64, 0.32)) * vec2(0.19, 0.40);
  vec2 drift = uTime * vec2(0.046, -0.067);
  s.vapor = fbm(p + drift + 0.54 * curl(p * 0.76 - drift));
  // Reciprocal depth is affine on sloping water. Reject that slope and let
  // the remaining depth breaks spread equally to both sides of the silhouette.
  for (int i = 0; i < 6; i++) {
    vec2 d = disk[i] * px * (3.0 + 2.0 * s.vapor);
    float a = proximity(vUv + d), b = proximity(vUv - d);
    float jump = min(abs(a - b), abs(a + b - 2.0 * (1.0 - rawDepth)));
    s.rim += smoothstep(0.06, 0.54, jump / max(0.003, max(a, b))) * (0.24 - 0.03 * float(i));
  }
  return s;
}

// Filter a contour in cycles over its local pixel footprint, fading out subpixel repeats.
float thread(float phase, float width) {
  float span = fwidth(phase);
  float d = abs(fract(phase + 0.5) - 0.5);
  float core = 1.0 - smoothstep(0.0, width + max(0.008, span), d);
  return core * (1.0 - smoothstep(0.12, 0.45, span));
}

vec3 bloom(float radius, out vec3 soft) {
  vec3 sum = vec3(0.0);
  soft = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    vec3 tap = scene(vUv + spiral(i) * px * radius);
    sum += tap * smoothstep(0.39, 1.32, luma(tap));
    soft += tap * 0.125;
  }
  return sum * 0.125;
}

// 0 Neutral clean pass-through (unfiltered Dream Worlds / Phenomena / Lenses / Split Before)
vec3 filmic(vec3 src) {
  vec2 shift = (vUv - 0.5) * periphery * px * 1.6;
  return vec3(scene(vUv + shift).r, src.g, scene(vUv - shift).b);
}

// 3 Impasto Reverie. Four overlapping 3x3 sectors share the center pigment.
vec3 impasto(vec3 src, Surface s) {
  vec2 flow = curl(s.field * 0.53 + uTime * 0.045) + 0.36 * curl(s.field * 2.1 - uTime * 0.032);
  float farField = smoothstep(7.0, 32.0, s.viewDist);
  vec2 eddy = farField * curl(s.field * 0.12 + vec2(s.vapor, -0.048 * uTime));
  vec2 wet = vUv + px * eddy * (4.8 * strength);
  src = mix(src, scene(wet), farField);
  flow += eddy * 0.86;
  float angle = 0.48 + flow.x + 0.32 * flow.y;
  vec2 axis = vec2(cos(angle), sin(angle));
  float reach = 1.3 + 2.4 * periphery + 4.5 * smoothstep(2.0, 23.0, s.viewDist);
  vec2 stepUV = px * reach * 0.5 * strength * max(1.0, uResolution.y / 580.0);
  vec3 pigment = src;
  float best = 1e20;
  for (int q = 0; q < 4; q++) {
    vec2 along = axis * (q < 2 ? 1.0 : -1.0);
    vec2 across = vec2(-axis.y, axis.x) * (q == 0 || q == 2 ? 0.61 : -0.61);
    vec3 sum = src, sumSq = src * src;
    for (int i = 1; i < 9; i++) {
      float x = mod(float(i), 3.0), y = floor(float(i) / 3.0);
      vec2 stroke = along * x + across * y + (0.09 * flow + 0.16 * eddy) * x * x;
      vec3 tap = scene(wet + stroke * stepUV);
      sum += tap;
      sumSq += tap * tap;
    }
    vec3 mean = sum / 9.0;
    float variance = luma(abs(sumSq / 9.0 - mean * mean));
    if (variance < best) { best = variance; pigment = mean; }
  }
  float y = luma(pigment);
  vec3 glaze = mix(vec3(0.27, 0.58, 0.94), vec3(1.47, 0.53, 0.24), smoothstep(0.03, 0.34, y));
  glaze = mix(glaze, vec3(1.38, 0.92, 0.44), smoothstep(0.23, 0.84, y));
  float ridge = max(s.rim, smoothstep(0.0004, 0.008, best));
  vec2 fiber = s.field * 85.0 + flow * 2.6;
  float linen = sin(fiber.x) * sin(fiber.y) * (1.0 - smoothstep(1.0, 3.1, length(fwidth(fiber))));
  vec3 paint = mix(pigment, y * glaze, 0.48) * (1.0 + 0.057 * linen + 0.07 * flow.y);
  paint *= 1.0 - vec3(0.23, 0.43, 0.54) * ridge;
  return paint + vec3(0.24, 0.12, 0.033) * ridge * smoothstep(-0.02, 0.09, dFdy(y) - dFdx(y) + 0.024 * flow.x);
}

// 5 Lucid Palimpsest. The two exposures turn about a common optical center.
vec2 phantom(float shift, float breath) {
  vec2 p = (vUv - 0.5) * uResolution;
  float a = shift * 0.034;
  p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p * (1.0 + 0.018 * breath * shift);
  p += uResolution.y * shift * vec2(0.048 + 0.025 * breath, 0.017 * cos(uTime * 0.33));
  return 0.5 + p * px;
}
vec3 palimpsest(vec3 src, Surface s, vec3 halo) {
  float nearLayer = 1.0 - smoothstep(2.5, 9.0, s.linearDepth);
  float farLayer = smoothstep(10.0, 27.0, s.linearDepth);
  float midLayer = 1.0 - nearLayer - farLayer;
  float breath = sin(uTime * 0.42);
  float focusDist = mix(7.5, 2.8, uApproach) + 1.4 * breath + (vUv.y - 0.5) * 3.2;
  float coc = smoothstep(0.6, 12.0, abs(s.linearDepth - focusDist)) * (0.62 + 0.38 * periphery);
  vec3 bokeh = vec3(0);
  for (int i = 0; i < 8; i++) bokeh += scene(vUv + spiral(i) * px * 6.5 * coc * strength);
  vec3 col = mix(src, bokeh * 0.125, coc * 0.82);
  float drift = (0.41 * nearLayer + 0.84 * midLayer + 1.35 * farLayer) * strength;
  vec3 rose = scene(phantom(drift, breath)) * vec3(1.0, 0.48, 0.29);
  vec3 moon = scene(phantom(-0.86 * drift, breath));
  moon = mix(moon, vec3(luma(moon)), 0.72) * vec3(0.29, 0.41, 1.0);
  vec3 echo = mix(rose, moon, 0.27 * nearLayer + 0.48 * midLayer + 0.84 * farLayer);
  float solar = smoothstep(0.38, 1.9, luma(halo)) * (1.0 - smoothstep(0.75, 2.0, luma(src)));
  return col * vec3(0.87, 0.82, 0.95) + echo * (0.28 + 0.18 * (1.0 - nearLayer)) + vec3(0.46, 0.26, 0.67) * solar;
}

// 6 Velvet Phosphene. Compress HDR highlights before measuring Candidate K relief.
float relief(vec2 d) {
  float y = luma(scene(vUv + d * px));
  return y / (0.32 + y);
}
vec3 phosphene(vec3 src, Surface s) {
  vec2 grad = vec2(0.0);
  float y = luma(src), level = 4.0 * y / (0.32 + y);
  for (int i = 0; i < 6; i++) {
    vec2 d = disk[i] * (3.0 + 2.0 * s.vapor);
    float a = relief(d), b = relief(-d);
    grad += (a - b) * normalize(disk[i]) * (1.0 - 0.13 * float(i));
    level += a + b;
  }
  level *= 0.0625;
  float edge = max(s.rim, smoothstep(0.22, 1.92, length(grad)));
  float cold = 1.0 - smoothstep(0.23, 0.91, uWarmth);
  vec3 wire = mix(vec3(1.0, 0.61, 0.23), vec3(0.47, 0.89, 1.0), cold);
  vec3 aura = mix(vec3(0.84, 0.17, 0.28), vec3(0.12, 0.39, 0.82), cold);
  vec3 dusk = mix(vec3(0.29, 0.071, 0.45), vec3(0.084, 0.082, 0.41), cold);

  // Two depths along the sightline give the veil parallax even in empty sky.
  vec2 drift = uTime * vec2(0.046, -0.067);
  float vapor = s.vapor;
  float cloud = fbm(s.field * 0.16 - drift + vec2(1.9, -1.3) * vapor);
  float curtain = vapor * 1.26 + cloud * 0.7 + 0.084 * s.front.y;
  float ribbon = exp(-12.0 * abs(fract(curtain + 0.5) - 0.5));
  ribbon += 0.34 * thread(1.86 * curtain + 0.25 * cloud, 0.016);
  float field = 0.117 * s.viewDist + 0.17 * s.worldPos.y + 1.8 * cloud - 0.095 * uTime;
  float rings = thread(field, 0.018) + 0.39 * thread(field + 0.11, 0.009);
  float filament = thread(level * (4.8 + 3.7 * cold) + cloud + 0.13 * uTime, 0.025);
  float veil = smoothstep(2.0, 29.0, s.viewDist) * (0.52 + 0.48 * cold);
  vec3 ink = mix(y * vec3(0.11, 0.14, 0.31), src, 0.09 + 0.68 * smoothstep(0.45, 2.3, y));
  ink += veil * (dusk * vapor * vapor * 0.85 + mix(dusk, aura, cloud) * ribbon * 0.38);
  ink += mix(aura, wire, vapor) * rings * s.solid * (0.068 + 0.18 * level);
  return ink + mix(aura, wire, vapor) * edge * (0.056 + 0.14 * cloud + 0.10 * filament) + aura * filament * level * 0.12;
}
${E0}
${R0}
${$0}
${F0}
${q0}

// The HDR history's first seven alpha texels store camera back, eye and a
// negative validity flag. A reset supplies the raw scene (nonnegative alpha).
vec3 previousVector(int x) {
  return vec3(texelFetch(uPrevFrame, ivec2(x, 0), 0).a, texelFetch(uPrevFrame, ivec2(x+1, 0), 0).a,
              texelFetch(uPrevFrame, ivec2(x+2, 0), 0).a);
}
vec3 persist(vec3 col, vec3 worldPos, float hold, int mode) {
  if (uResolution.x < 7.0 || texelFetch(uPrevFrame, ivec2(6, 0), 0).a >= 0.0) return col;
  // A turn can cover dozens of pixels per frame. Follow all but a brush-width
  // of that displacement, leaving adjacent exposures overlapping in the mist.
  vec3 back = normalize(previousVector(0)), delta = worldPos - previousVector(3);
  vec3 right = normalize(cross(vec3(0, 1, 0), back)), up = cross(back, right);
  vec2 slope = vec2(dot(delta, right), dot(delta, up)) / max(0.01, -dot(delta, back));
  vec2 prev = 0.5 + 0.5 * slope / vec2(uInvProjection[0][0], uInvProjection[1][1]);
  vec2 travel = (prev - vUv) * uResolution;
  float speed = length(travel);
  vec2 drift = vec2(0.0, 0.42) + 0.57 * curl(vUv * vec2(5, 3) - uTime * 0.057);
  vec2 uv = prev - px * (travel * (6.0 / (6.0 + speed)) + drift);
  vec2 d = vec2(0.86, 0.51) * (1.8 + 1.4 * uMotion);
  vec2 a = d * px, b = vec2(-d.y, d.x) * px;
  vec3 old = (texture2D(uPrevFrame, uv).rgb * 2.0 + texture2D(uPrevFrame, uv + a).rgb
            + texture2D(uPrevFrame, uv - a).rgb + texture2D(uPrevFrame, uv + b).rgb
            + texture2D(uPrevFrame, uv - b).rgb) / 6.0;
  float y = luma(old), drop = y - luma(col);
  float gate = smoothstep(0.055, 0.39, y) * smoothstep(0.01, 0.16, drop);
  gate *= 1.0 - smoothstep(0.48, 0.50, max(abs(uv.x - 0.5), abs(uv.y - 0.5)));
  vec3 tint = mix(vec3(0.92, 0.94, 1.29), mode == 4 || mode == 7 ? vec3(0.68, 1.12, 1.06) : vec3(1.37, 0.92, 0.69), uWarmth);
  if (mode == 9) tint = nacre(uTime * 0.14 + vUv.x * 0.8 + vUv.y * 0.5) * 1.25;
  gate /= 1.0 + 0.62 * max(0.0, drop - 0.82);
  float boost = clamp(hold + 0.08 * uDreamWarp, 0.0, 0.92);
  return mix(col, mix(old, tint * y, mode == 9 ? 0.34 : 0.18), gate * mix(boost, 0.72, uMotion) * strength);
}

void main() {
  px = 1.0 / max(uResolution, vec2(1.0));
  periphery = smoothstep(0.08, 0.64, length(vUv - 0.5));
  int mode = int(floor(uFilterMode + 0.5));
  strength = clamp(uIntensity, 0.0, 1.0);
  vec3 src = scene(vUv), soft, col, worldPos;
  float radius = 0.012;
  vec3 halo = bloom(radius * uResolution.y, soft);
  float hold = 0.0;
  Surface s;
  bool hasSurface = false;
  if (mode < 2) {
    col = filmic(src);
  } else {
    s = surface(mode);
    hasSurface = true;
    worldPos = s.worldPos;
    strength *= 1.0 - 0.28 * uApproach * (1.0 - periphery) * (1.0 - smoothstep(2.0, 6.0, s.viewDist));
    if (mode == 3) { col = impasto(src, s); hold = 0.72; }
    else if (mode == 5) { col = palimpsest(src, s, halo); hold = 0.84; }
    else if (mode == 6) { col = phosphene(src, s); hold = 0.76; }
    else if (mode == 7) { col = shimmer(src, s, halo); hold = 0.82; }
    else if (mode == 9) { col = stargate(src, s, halo); hold = 0.89; }
    else if (mode == 10) { col = solarium(src, s, halo); hold = 0.80; }
    else if (mode == 11) { col = sumie(src, s, halo); hold = 0.76; }
    else if (mode == 13) { col = aerochrome(src, s, halo); hold = 0.82; }
    else if (mode == 18) { col = copperplateEtching(src, s, halo); hold = 0.68; }
    else if (mode == 19) { col = turnerStormlight(src, s, halo); hold = 0.80; }
    else if (mode == 20) { col = batikSilk(src, s, halo); hold = 0.76; }
    else if (mode == 21) { col = thermalAurora(src, s, halo); hold = 0.84; }
    else if (mode == 22) { col = chagallGouache(src, s, halo); hold = 0.74; }
    else if (mode == 23) { col = prismaticOilSlick(src, s, halo); hold = 0.85; }
    else if (mode == 32) { col = arrivalInkWash(src, s, halo); hold = 0.76; }
    else if (mode == 38) { col = bismuthIridescentPrism(src, s, halo); hold = 0.42; }
    else if (mode == 39) { col = astralGoldLeafWash(src, s, halo); hold = 0.34; }
    else if (mode == 40) { col = hyperChromaticAurora(src, s, halo); hold = 0.56; }
    else { col = crystallineBorealis(src, s, halo); hold = 0.78; }
  }
  if (uDreamWarp > 0.001) {
    vec2 centered = vUv - 0.5;
    float breathAng = 0.032 * sin(uTime * 0.42 + length(centered) * 5.2) * uDreamWarp * periphery;
    vec2 warpOff = px * vec2(cos(breathAng * 28.0), sin(breathAng * 28.0)) * (4.2 * uDreamWarp * periphery);
    vec3 chromaBreath = vec3(
      scene(vUv + warpOff).r,
      col.g,
      scene(vUv - warpOff).b
    );
    col = mix(col, max(col, chromaBreath * 1.08), 0.32 * uDreamWarp * periphery);
  }
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool);
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  col = mix(src, col, strength);
  if (uPulseStrength > 0.001) {
    if (!hasSurface) s = surface(2);
    float distToWave = length(s.worldPos - uPulseOrigin) - uPulseRadius;
    float shell = exp(-distToWave * distToWave * 0.32) * uPulseStrength;
    float wake = exp(-max(0.0, -distToWave) * 0.22) * smoothstep(2.0, -0.5, distToWave) * uPulseStrength * 0.35;
    vec2 radial = normalize((vUv - 0.5) + vec2(1e-5, 0.0));
    vec3 refracted = scene(vUv + radial * px * (3.2 * shell * (1.0 - 0.4 * periphery)));
    vec3 warmTone = mix(vec3(1.0, 0.72, 0.36), vec3(0.68, 0.40, 1.0), 0.36 + 0.25 * s.vapor);
    vec3 coldTone = vec3(0.46, 0.86, 1.0);
    vec3 pulseTint = mix(warmTone, coldTone, max(uPulseCold, cool * 0.85));
    float contour = shell * (0.22 + 0.65 * s.rim + 0.28 * s.solid);
    col = mix(col, max(col, refracted * (1.0 + 0.16 * shell)), shell * 0.55);
    col += pulseTint * (contour * 0.52 + wake * (0.06 + 0.22 * s.rim));
  }
  col += halo * tint * (0.085 + strength * (mode == 1 ? 0.22 : 0.095) + 0.04 * uApproach);
  col *= 1.0 - periphery * (mode == 1 ? 0.60 : 0.43);
  if (mode >= 2) col = persist(col, worldPos, hold, mode);
  float alpha = 1.0;
  int x = int(gl_FragCoord.x);
  if (gl_FragCoord.y < 1.0 && x < 7)
    alpha = x < 3 ? uCameraWorld[2][x] : (x < 6 ? uCameraPos[x - 3] : -1.0);
  gl_FragColor = vec4(clamp(col, 0.0, 64.0), alpha);
}
`,H0=zr,G0=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uFiltered;
uniform sampler2D uRawScene;
uniform float uTime;
uniform float uSplitX;
uniform float uBlendMode;
uniform float uLoupeOn;
uniform vec2 uLoupeCenter;
uniform float uLoupeRadius;
uniform float uPrismFold;
uniform float uHueShift;
uniform float uAudioPulse;
uniform float uGrainAmt;
uniform float uApproach;
uniform vec2 uResolution;
${Tr}

// Single-level render targets. Explicit LOD also keeps the sparse glass
// edge taps independent of derivatives across a portal seam.
vec3 glassTap(sampler2D frame, vec2 uv, vec2 disp) {
  vec3 c = textureLod(frame, clamp(uv, 0.001, 0.999), 0.0).rgb;
  if (dot(disp, disp) > 1e-14) {
    c.r = textureLod(frame, clamp(uv + disp, 0.001, 0.999), 0.0).r;
    c.b = textureLod(frame, clamp(uv - disp, 0.001, 0.999), 0.0).b;
  }
  return c;
}

vec2 turn(vec2 p, float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c) * p;
}

vec3 lensTap(sampler2D frame, vec2 uv, vec2 disp, int foldMode) {
  vec2 aspect = vec2(max(1.0, uResolution.x) / max(1.0, uResolution.y), 1.0);
  vec2 p = (uv - 0.5) * aspect;
  float r = length(p);
  if (foldMode == 4) {
    float mask = smoothstep(0.22, 0.34, length((vUv - 0.5) * aspect));
    if (mask == 0.0) return glassTap(frame, uv, disp);
    // Droste Infinite Portal. Translate in log radius, rotate the unit ray
    // directly (no angular branch cut), then exponentiate back to the scene.
    float depth = log(max(r, 1e-4) / 0.22) / 0.42 + 0.32 + 0.052 * sin(uTime * 0.37);
    float layer = floor(depth), phase = fract(depth);
    float twist = 0.20 + 0.105 * sin(uTime * 0.23);
    vec2 ray = turn(p / max(r, 1e-4), layer * twist + 0.06 * sin(uTime * 0.31));
    vec2 echo = ray * (0.25 * min(aspect.x, 1.0) * exp(0.42 * phase));
    float rim = exp(-980.0 * (phase - 0.94) * (phase - 0.94));
    rim *= 1.0 - smoothstep(0.97, 1.0, phase);
    vec2 fringe = disp + ray / aspect * (0.0024 * rim);
    vec3 portal = glassTap(frame, 0.5 + echo / aspect, fringe);
    // Crossfade into the adjacent scale before wrapping. Both sides of the
    // boundary then land on the same ray, at exactly the same magnification.
    if (phase > 0.88) {
      vec2 next = turn(echo, twist) * exp(-0.42);
      vec3 inner = glassTap(frame, 0.5 + next / aspect, fringe);
      portal = mix(portal, inner, smoothstep(0.88, 1.0, phase));
    }
    portal += rim * (0.018 + 0.12 * portal) * vec3(0.58, 0.88, 1.0);
    if (mask < 1.0) portal = mix(glassTap(frame, uv, disp), portal, mask);
    return portal;
  }
  if (foldMode == 5) {
    // Liquid IMAX Fisheye Dome. Map the diagonal to a 180-degree dome
    // with stereographic half-angle projection. Keep the corners pinned.
    float radius = clamp(2.0 * r / length(aspect), 1e-4, 1.0);
    float scale = tan(0.78539816 * radius) / radius;
    scale *= 0.84 + 0.16 * radius * radius;
    float edge = smoothstep(0.44, 1.0, radius);
    float breath = sin(8.0 * radius - uTime * 0.48 + 1.6 * sin(4.0 * p.y + uTime * 0.29));
    scale += 0.027 * edge * (1.0 - radius) * breath;
    vec2 fringe = (uv - 0.5) * (0.0042 * edge * edge);
    return glassTap(frame, 0.5 + (uv - 0.5) * scale, disp + fringe);
  }
  if (foldMode == 6) {
    // Hyperbolic Poincare Disk: smooth non-Euclidean dream curvature outside a clear navigable core.
    float diskR = 0.485 * min(aspect.x, 1.0) * 1.18;
    float rn = r / max(diskR, 1e-4);
    // Smooth minimum rounds the inversion cusp without moving the inner field.
    float inner = rn / max(0.5, 1.0 + 0.36 * (1.0 - rn * rn));
    float outer = 1.0 / max(rn, 0.5);
    float bevel = max(0.0, 1.0 - abs(inner - outer) / 0.14);
    float warp = min(inner, outer) - 0.035 * bevel * bevel;
    float swirlAng = 0.14 * smoothstep(0.32, 1.15, rn) * sin(uTime * 0.28 + rn * 2.4);
    vec2 dir = r > 1e-4 ? p / r : vec2(1.0, 0.0);
    vec2 mapped = turn(dir, swirlAng) * (warp * diskR);
    float dispersion = 0.0024 * smoothstep(0.45, 1.05, rn) + 0.0014 * smoothstep(0.0, 1.0, bevel);
    vec2 fringe = disp + (dir / aspect) * dispersion;
    vec3 hyp = glassTap(frame, 0.5 + mapped / aspect, fringe);
    float rimGlow = exp(-72.0 * (rn - 0.96) * (rn - 0.96));
    hyp += rimGlow * vec3(0.56, 0.84, 1.08) * 0.34;
    return hyp;
  }
  if (foldMode == 8) {
    // ✺ 8-Fold Cathedral Rose Mandala. Mirror into a 45° octant, then
    // reflect across its bisector. Distance to the cut stays in glass units.
    float mask = smoothstep(0.18, 0.44, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    vec2 q = abs(turn(p, uTime * 0.039));
    q = vec2(max(q.x, q.y), min(q.x, q.y));
    vec2 petal = turn(q, -0.39269908);
    float seam = abs(petal.y);
    float bevel = exp(-seam * 158.0);
    float roll = 0.23 * sin(0.17 * uTime) + 0.34 * (r - 0.44);
    vec2 pane = vec2(0.76 * (petal.x - 0.32), 1.24 * seam - 0.11);
    vec2 ray = turn(pane, roll);
    vec2 fringe = turn(vec2(0.0, 0.0034 * bevel), roll);
    vec3 rose = glassTap(frame, 0.5 + ray / aspect, disp + fringe / aspect);
    rose += vec3(0.70, 0.89, 1.0) * (0.038 + 0.19 * rose) * bevel;
    if (mask < 1.0) rose = mix(glassTap(frame, uv, disp), rose, mask);
    return rose;
  }
  if (foldMode == 9) {
    // ◌ Gravitational Einstein-Ring Warp. The signed point-mass lens
    // equation reverses the inner image and stretches it along the ring.
    float mask = smoothstep(0.19, 0.29, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    float einstein = 0.34 + 0.006 * sin(uTime * 0.41);
    vec2 source = p * (1.0 - einstein * einstein / (r * r));
    vec3 arc = glassTap(frame, 0.5 + source / aspect, disp);
    float offset = r - einstein;
    float width = max(0.0016, 1.0 / max(uResolution.y, 1.0));
    float core = exp(-abs(offset) / width);
    float halo = exp(-abs(offset) * 76.0);
    vec3 film = mix(vec3(0.28, 0.86, 1.0), vec3(1.0, 0.73, 0.31), smoothstep(-0.004, 0.004, offset));
    arc += film * (0.12 + 0.32 * arc) * (core + 0.16 * halo);
    if (mask < 1.0) arc = mix(glassTap(frame, uv, disp), arc, mask);
    return arc;
  }
  // Keep the aperture fixed on screen when the loupe displaces the sample.
  float sampleRadius = max(r, 1e-4);
  if (foldMode >= 10 && uLoupeOn > 0.5) r = length((vUv - 0.5) * aspect);
  if (foldMode == 10) {
    // ⧖ Möbius Spiral Ribbon. Project the half-twist as sin²(phase / 2)
    // so the two faces meet smoothly without an angular branch cut.
    float mask = smoothstep(0.24, 0.40, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    vec2 dir = p / sampleRadius;
    float depth = log(sampleRadius / 0.30);
    float breath = sin(0.24 * uTime);
    vec2 phase = turn(dir, -6.4 * depth + 0.17 * breath);
    float fold = 0.5 - 0.5 * phase.x;
    float shear = (0.18 + 0.04 * breath) * phase.y;
    vec2 ray = turn(dir, 1.72 * depth + shear);
    // Mirror in radius, keeping both turnarounds inside the short edge.
    float radius = min(aspect.x, 1.0) * (0.21 + 0.26 * fold);
    vec2 ribbonUv = mix(uv, 0.5 + ray * radius / aspect, mask);
    float horizon = phase.y * sampleRadius * 0.154;
    float glint = exp(-abs(horizon) * 440.0) * (1.0 - fold);
    vec2 fringe = ray * (0.0007 + 0.0021 * glint) * mask / aspect;
    vec3 ribbon = glassTap(frame, ribbonUv, disp + fringe);
    vec3 film = mix(vec3(0.62, 0.39, 1.0), vec3(1.0, 0.74, 0.32), smoothstep(-0.003, 0.003, horizon));
    return ribbon + film * (0.064 + 0.23 * ribbon) * glint * mask;
  }
  if (foldMode == 11) {
    // ✧ 12-Facet Crystal Prism. Measure the arris in the facet's local
    // plane so the bevel stays hairline-thin right out to the corners.
    float mask = smoothstep(0.26, 0.42, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    const float sector = 0.52359878;
    float angle = sector * floor(atan(p.y, p.x) / sector + 0.5);
    vec2 axis = vec2(cos(angle), sin(angle));
    float depth = dot(p, axis);
    float side = dot(p, vec2(-axis.y, axis.x));
    float seam = abs(0.25881905 * depth - 0.96592583 * abs(side));
    float bevel = exp(-seam * 690.0);
    float breath = 0.5 + 0.5 * sin(uTime * 0.41);
    float tilt = 0.095 + 0.27 * (depth - 0.34) + 0.009 * breath;
    vec2 pane = 0.5 + 0.96 * p / aspect;
    float spread = 0.0016 + 0.0022 * bevel;
    vec2 facetFringe = axis * spread / aspect;
    vec3 crystal = glassTap(frame, pane - axis * tilt / aspect, disp + facetFringe);
    // Integrate the neighbouring face only where the cut crosses a pixel.
    float coverage = 0.5 * (1.0 - smoothstep(0.0, 0.8, seam * uResolution.y));
    if (coverage > 0.0) {
      vec2 next = turn(axis, sign(side) * sector);
      float nextTilt = tilt + 0.27 * dot(p, next - axis);
      vec3 adjacent = glassTap(frame, pane - next * nextTilt / aspect, disp + next * spread / aspect);
      crystal = mix(crystal, adjacent, coverage);
    }
    float lip = exp(-abs(depth - 0.385) * 560.0);
    float gleam = 0.78 + 0.22 * sin(uTime * 0.41 + 2.0 * angle);
    crystal += vec3(0.84, 0.93, 1.0) * (0.052 + 0.21 * crystal) * (bevel + 0.42 * lip) * gleam;
    if (mask < 1.0) crystal = mix(glassTap(frame, uv, disp), crystal, mask);
    return crystal;
  } else if (foldMode == 13) {
    // 13 · Chromatic Diamond Split-Prism: 3-way diamond refractive split with golden/cyan/rose peripheral caustics
    float mask = smoothstep(0.22, 0.44, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    float dia = abs(p.x) + abs(p.y);
    float bevel = exp(-abs(fract(dia * 3.2 - uTime * 0.08) - 0.5) * 62.0);
    vec2 dir = p / max(r, 1e-4);
    vec2 offA = dir * (0.036 * mask) / aspect;
    vec2 offB = vec2(-dir.y, dir.x) * (0.028 * mask) / aspect;
    vec3 base = glassTap(frame, uv, disp);
    vec3 split = vec3(
      glassTap(frame, clamp(uv - offA + offB * 0.5, 0.002, 0.998), disp).r,
      glassTap(frame, clamp(uv + offB * 0.35, 0.002, 0.998), disp).g,
      glassTap(frame, clamp(uv + offA - offB * 0.5, 0.002, 0.998), disp).b
    );
    split += vec3(1.0, 0.86, 0.62) * bevel * 0.16 * mask;
    return mix(base, split, mask * 0.88);
  } else if (foldMode == 14) {
    // 14 · Liquid Mercury Mirror-Ball: spherical reflective mercury-drop refraction with chromatic caustic horizon
    float mask = smoothstep(0.24, 0.46, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    float dome = sqrt(max(0.02, 1.0 - min(0.96, r * r * 1.45)));
    vec2 dir = p / max(r, 1e-4);
    float ripple = 0.014 * sin(r * 22.0 - uTime * 1.3) * cos(atan(p.y, p.x) * 4.0 + uTime * 0.5);
    vec2 reflUv = clamp(0.5 + dir * (0.18 + 0.34 * (1.0 - dome) + ripple) / aspect, 0.002, 0.998);
    vec2 fringe = dir * (0.0046 * mask) / aspect;
    vec3 merc = glassTap(frame, reflUv, disp + fringe);
    float rimGlint = exp(-abs(r - 0.36) * 58.0) * (0.65 + 0.35 * sin(atan(p.y, p.x) * 3.0 - uTime * 0.8));
    merc = mix(merc, merc * 1.18 + vec3(0.76, 0.90, 1.0) * (0.18 * rimGlint), mask);
    return mix(glassTap(frame, uv, disp), merc, mask * 0.92);
  }
  return glassTap(frame, uv, disp);
}

// Keep the comparison wipe and the magnifier registered to screen space.
vec3 sampleBlit(vec2 uv, int foldMode) {
  vec2 cUv = clamp(uv, 0.001, 0.999);
  vec3 raw = lensTap(uRawScene, cUv, vec2(0.0), foldMode) * (1.0 - (uBlendMode > 0.5 ? 0.0 : 0.21) * smoothstep(0.16, 0.7, length(cUv - 0.5)));
  if (uLoupeOn > 0.5) {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 dp = (cUv - uLoupeCenter) * vec2(aspect, 1.0);
    float r = length(dp);
    float rad = max(0.14, uLoupeRadius);
    if (r < rad) {
      // Subtle convex Zeiss optical magnification + edge chromatic dispersion inside the Magic Loupe
      float rn = r / rad;
      vec2 lensUv = clamp(uLoupeCenter + (dp * (0.90 + 0.10 * rn * rn)) / vec2(aspect, 1.0), 0.001, 0.999);
      vec2 disp = (dp / max(r, 1e-4)) * (0.0032 * rn * rn) / vec2(aspect, 1.0);
      vec3 filt = lensTap(uFiltered, lensUv, disp, foldMode);
      float rimCoat = smoothstep(0.84, 1.0, rn);
      filt += vec3(0.14, 0.24, 0.30) * rimCoat * 0.42;
      float edgeMask = 1.0 - smoothstep(rad - 0.004, rad, r);
      return mix(raw, filt, edgeMask);
    }
    return raw;
  }
  vec3 filt = lensTap(uFiltered, cUv, vec2(0.0), foldMode);
  float mixT = uBlendMode > 0.5
    ? clamp(1.0 - uSplitX + 0.045 * sin(uTime * 0.48 + length(cUv - 0.5) * 4.5), 0.0, 1.0)
    : step(uSplitX, cUv.x);
  return mix(raw, filt, mixT);
}

vec3 sampleBlit(vec2 uv) { return sampleBlit(uv, 0); }

vec3 rotateHue(vec3 col, float angle) {
  float c = cos(angle), s = sin(angle);
  vec3 k = vec3(0.57735027);
  vec3 rotated = col * c + cross(k, col) * s + k * dot(k, col) * (1.0 - c);
  return max(rotated, vec3(0.0));
}

void main() {
  int foldMode = int(floor(uPrismFold + 0.5));
  vec3 col = sampleBlit(vUv, foldMode);
  if (foldMode == 1 || foldMode == 2) {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    float r = length(p);
    float petals = foldMode == 1 ? 3.0 : 6.0;
    float sector = 6.2831853 / petals;
    float ang = atan(p.y, p.x + 1e-5) + uTime * (foldMode == 1 ? 0.055 : 0.075);
    float folded = abs(mod(ang, sector) - sector * 0.5);
    vec2 fUv = 0.5 + vec2(cos(folded), sin(folded)) * (r * (0.94 + 0.04 * sin(uTime * 0.45 + r * 4.0))) / vec2(aspect, 1.0);
    vec2 chroma = vec2(-sin(folded), cos(folded)) * (0.0045 * smoothstep(0.15, 0.65, r));
    vec3 kal = vec3(sampleBlit(fUv + chroma).r, sampleBlit(fUv).g, sampleBlit(fUv - chroma).b);
    float mask = smoothstep(0.14, 0.46, r);
    col = mix(col, mix(kal, max(col * 0.72, kal), 0.58), mask * (foldMode == 1 ? 0.78 : 0.88));
  } else if (foldMode == 3) {
    // Escher Horizon Fold: sky & flooded mirror sea invert softly into a double-horizon dream
    float wave = 0.011 * sin(vUv.y * 9.5 + uTime * 0.48) + 0.007 * cos(vUv.x * 6.5 - uTime * 0.34);
    vec2 invUv = vec2(vUv.x + wave, 1.0 - vUv.y);
    vec3 inv = vec3(
      sampleBlit(invUv + vec2(0.0028, 0.0)).r,
      sampleBlit(invUv).g,
      sampleBlit(invUv - vec2(0.0028, 0.0)).b
    );
    float edge = smoothstep(0.08, 0.42, abs(vUv.y - 0.5));
    col = mix(col, max(col * 0.86, inv * 0.88), edge * 0.68);
  }
  if (abs(uHueShift) > 0.001) {
    float lumaPre = dot(col, vec3(0.2126, 0.7152, 0.0722));
    // Protect ultra-bright white highlights and pure dark shadows while rotating midtone chroma cleanly
    float midMask = smoothstep(0.02, 0.14, lumaPre) * (1.0 - 0.55 * smoothstep(1.1, 3.2, lumaPre));
    vec3 shifted = rotateHue(col, uHueShift);
    col = mix(col, shifted, midMask);
  }
  float y = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float audioBreath = 1.0 + 0.14 * uAudioPulse * smoothstep(0.14, 1.0, y);
  gl_FragColor = vec4(col * (1.0 + 0.065 * uApproach * smoothstep(0.18, 1.1, y)) * audioBreath, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>

  vec2 p = floor(gl_FragCoord.xy) + mod(floor(uTime * 18.0), 4096.0) * vec2(3.17, 7.31);
  float grain = (hash21(p) + hash21(p + 18.37) - 1.0) * 0.7;
  gl_FragColor.rgb += grain * uGrainAmt * smoothstep(0.0, 0.09, y);
  float distancePx = abs(vUv.x - uSplitX) * uResolution.x;
  if (uLoupeOn > 0.5) {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 dp = (vUv - uLoupeCenter) * vec2(aspect, 1.0);
    float r = length(dp);
    float rad = max(0.14, uLoupeRadius);
    float ringDist = abs(r - rad) * uResolution.y;
    if (ringDist < 2.2) {
      float ringA = clamp(1.0 - ringDist / 2.2, 0.0, 1.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, 0.896, 0.69), ringA * 0.92);
    }
    // Engraved rotating 36-tick Zeiss bezel just outside the glass lens rim
    float outerBand = smoothstep(rad + 0.002, rad + 0.004, r) * (1.0 - smoothstep(rad + 0.011, rad + 0.014, r));
    if (outerBand > 0.01) {
      float ang = atan(dp.y, dp.x + 1e-5) + uTime * 0.06;
      float tick = exp(-pow(abs(fract(ang * 5.729578) - 0.5), 2.0) * 160.0);
      float cardinal = exp(-pow(abs(fract(ang * 0.63662) - 0.5), 2.0) * 240.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.74, 0.92, 1.0), outerBand * tick * 0.55);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, 0.88, 0.64), outerBand * cardinal * 0.85);
    }
  } else if (uBlendMode < 0.5 && uSplitX > 0.005 && distancePx < 1.2) {
    float coverage = max(0.0, 1.0 - distancePx) + 0.085 * (1.0 - smoothstep(0.0, 1.2, distancePx));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, 0.896, 0.69), min(coverage, 1.0));
  }
}
`,es={filmic_clean:0,impasto_reverie:3,lucid_palimpsest:5,velvet_phosphene:6,shimmer_refraction:7,abyssal_stargate:9,melting_solarium:10,bioluminescent_sumie:11,aerochrome_kirlian:13,copperplate_etching:18,turner_stormlight:19,batik_silk:20,thermal_aurora:21,chagall_gouache:22,prismatic_soapfilm:23,crystalline_borealis:25,arrival_ink_wash:32,bismuth_iridescent_prism:38,astral_gold_leaf_wash:39,hyper_chromatic_aurora:40},N0={drowned_cathedral:1,last_meridian:3,astral_glass:5,solaris_mirror_atoll:10,mycelium_star_forest:12,sunken_aqueduct_escher:13,floating_cloud_temple:15,coral_glass_reef:16,amber_sakura_observatory:18,trisol_syzygy_plain:21,sophon_sky_lattice:22,brutalist_desert_cathedral:24,two_d_foil_horizon:25,acoustic_monolith_fog:26,gargantua_tidal_pier:27,prismatic_shimmer_glade:29,bismuth_eclipse_sanctum:35},U0={blood_eclipse:{fogHex:2493460,bgHex:1246474,densityScale:1.08,sunHex:16734780,sunIntensity:3.4,hemiSkyHex:16752008,hemiGroundHex:3870744,hemiIntensity:.78,waterTintHex:1705741,waterGlowHex:16739914},ultraviolet_midnight:{fogHex:1183532,bgHex:460055,densityScale:.96,sunHex:9995007,sunIntensity:3.1,hemiSkyHex:10794239,hemiGroundHex:2036802,hemiIntensity:.84,waterTintHex:657698,waterGlowHex:8293631},golden_hour:{fogHex:3022614,bgHex:1642506,densityScale:.92,sunHex:16762478,sunIntensity:3.7,hemiSkyHex:16770232,hemiGroundHex:4992281,hemiIntensity:.92,waterTintHex:1970956,waterGlowHex:16763256},glacial_cryo:{fogHex:1122348,bgHex:463130,densityScale:1.05,sunHex:11067647,sunIntensity:3,hemiSkyHex:13168383,hemiGroundHex:1583930,hemiIntensity:.86,waterTintHex:595488,waterGlowHex:9099519},opalescent_dawn:{fogHex:2628652,bgHex:1314332,densityScale:.9,sunHex:16758996,sunIntensity:3.2,hemiSkyHex:16769776,hemiGroundHex:3680328,hemiIntensity:.96,waterTintHex:1577250,waterGlowHex:15120639}};function ve(s,e,t){return Math.max(e,Math.min(t,s))}class V0{container;callbacks;renderer;scene=new Ut;camera=new Ha(58,16/9,.08,360);sun=new is(16760694,3.2);hemi=new Vo(16047553,3877930,.72);fog=new Yo(1774872,.022);water;waterMat;supportsHalfFloat;sceneTarget;fbTargets;leftTarget=null;leftFilterId="raw";fbReadIdx=0;feedbackPrimed=!1;lastW=0;lastH=0;lastDpr=0;glideAngle=0;glideWeight=0;postScene=new Ut;postCam=new Vi(-1,1,1,-1,0,1);postMat;postGeo=new W(2,2);blitScene=new Ut;blitMat;rig=null;atmosphereFx;currentLayout="open_hub";filterId="velvet_phosphene";intensity01=.82;splitX=0;blendModeOn=!1;quadMatrixOn=!1;quadFilters=["filmic_clean","velvet_phosphene","thermal_aurora","hyper_chromatic_aurora"];prismFold=0;loupeOn=!1;loupeRadius=.285;loupeTarget=new rt(.5,.5);loupeSmooth=new rt(.5,.5);timeScale=1;worldTime=0;chromaDriftOn=!1;hueShiftDeg=0;lightMood="default";moodCycleOn=!1;moodCycleTimer=0;lightTarget={fogColor:new L(724504),bgColor:new L(461330),sunColor:new L(16768936),hemiSky:new L(10205400),hemiGround:new L(2629156),waterTint:new L(1317676),waterGlow:new L(2372680),fogDensity:.02,sunIntensity:2.2,hemiIntensity:.8};warmth01=.9;mirrorPruned=!1;reducedMotion=!1;autoGlide=!1;touchWalkForward=!1;glideDir=-1;pulseAge=-1;pulseOrigin=new Q;pulseCold=0;dreamWarpOn=!1;dreamWarpAmt=0;camRigMode="eye";curCamExtraY=0;curCamPitchBias=0;posX=0;posZ=0;yaw=0;pitch=.04;prevPosX=0;prevPosZ=0;prevYaw=0;prevPitch=0;motionEnergy=0;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;dragMovedPx=0;raycaster=new Mn;waterPlane=new kn(new Q(0,1,0),0);echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=e=>this.handleKeyDown(e);onKeyUpBound=e=>this.handleKeyUp(e);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=e=>{const t=this.dragging;this.dragging=!1,t&&this.active&&this.dragMovedPx<6&&this.triggerClickRipple(e)};onWheelBound=e=>{!this.active||!this.loupeOn||(e.preventDefault(),this.loupeRadius=ve(this.loupeRadius-Math.sign(e.deltaY)*.022,.16,.42),this.blitMat.uniforms.uLoupeRadius.value=this.loupeRadius)};constructor(e,t={}){this.container=e,this.callbacks=t,this.renderer=new Oa({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=Wa,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",cursor:"grab"}),this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi);const a=this.renderer.getContext();this.supportsHalfFloat=!!(a.getExtension("EXT_color_buffer_half_float")||a.getExtension("EXT_color_buffer_float"));const o=this.supportsHalfFloat?fi:Sa;this.water=new Dn(new W(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uDreamSheen:{value:.7},uWaterTint:{value:new L(.44,.56,.66)},uWaterGlow:{value:new L(.014,.024,.036)},uFogColor:{value:new L(1774872)},uFogDensity:{value:.022},uPulseOrigin:{value:new Q},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0}},vertexShader:B0,fragmentShader:O0}}),this.supportsHalfFloat||(this.water.getRenderTarget().texture.type=Sa),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water),this.atmosphereFx=D0(),this.scene.add(this.atmosphereFx.root);const i=new Pn(1280,720);i.type=_n,i.format=Cn,i.minFilter=vi,i.magFilter=vi,this.sceneTarget=new Ma(1280,720,{type:o,samples:0,minFilter:kt,magFilter:kt,depthTexture:i});const r=()=>new Ma(1280,720,{type:o,samples:0,minFilter:kt,magFilter:kt,depthBuffer:!1,stencilBuffer:!1});this.fbTargets=[r(),r()],this.postMat=new Oe({uniforms:{uFrame:{value:this.sceneTarget.texture},uDepth:{value:this.sceneTarget.depthTexture},uPrevFrame:{value:this.fbTargets[0].texture},uTime:{value:0},uFilterMode:{value:es[this.filterId]},uIntensity:{value:this.intensity01},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uMotion:{value:0},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProjection:{value:new je},uCameraWorld:{value:new je},uCameraPos:{value:new Q},uResolution:{value:new rt(1280,720)},uPulseOrigin:{value:new Q},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0},uDreamWarp:{value:0}},vertexShader:zr,fragmentShader:W0,depthTest:!1,depthWrite:!1}),this.postScene.add(new U(this.postGeo,this.postMat)),this.blitMat=new Oe({uniforms:{uFiltered:{value:this.fbTargets[1].texture},uRawScene:{value:this.sceneTarget.texture},uTime:{value:0},uSplitX:{value:this.splitX},uBlendMode:{value:0},uLoupeOn:{value:0},uLoupeCenter:{value:new rt(.5,.5)},uLoupeRadius:{value:.285},uPrismFold:{value:0},uHueShift:{value:0},uAudioPulse:{value:0},uGrainAmt:{value:.028},uApproach:{value:0},uResolution:{value:new rt(1280,720)}},vertexShader:H0,fragmentShader:G0,depthTest:!1,depthWrite:!1}),this.blitScene.add(new U(this.postGeo,this.blitMat)),this.bindEvents(),this.resize()}resetFeedbackBuffers(){this.feedbackPrimed=!1}loadScene(e,t,a=!1){if(this.disposed)return;const o=a&&this.rig!==null&&this.currentLayout===e;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=e;const i=C0(e,t);this.rig=i,this.scene.add(i.root);const r=i.fogConfig;this.fog.color.setHex(r.color),this.fog.density=r.density,this.scene.background=new L(r.background),this.sun.color.setHex(r.sunColor),this.sun.intensity=r.sunIntensity,this.sun.position.set(r.sunPosition[0],r.sunPosition[1],r.sunPosition[2]),this.hemi.color.setHex(r.hemiSky),this.hemi.groundColor.setHex(r.hemiGround),this.hemi.intensity=r.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(r.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(r.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(r.color),this.waterMat.uniforms.uFogDensity.value=r.density,this.waterMat.uniforms.uRain.value=0,this.postMat.uniforms.uBiomeMood.value=N0[t],i.setWarmth(this.warmth01),this.applyLightMoodToScene(!0),i.setMirrorPruned(this.mirrorPruned),this.echoCooldowns.clear(),o?this.resetFeedbackBuffers():this.resetPosition()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const e=this.rig?.landmarks.find(t=>t.id==="spawn")??this.rig?.landmarks[0];e?this.teleportToPoint(e):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04),this.resetCameraHistory()}teleportTo(e){const t=this.rig?.landmarks.find(a=>a.id===e);t&&(this.teleportToPoint(t),this.resetCameraHistory())}getPose(){return{x:this.posX,z:this.posZ,yaw:this.yaw,pitch:this.pitch}}setPose(e,t,a,o,i=!1){const r=this.clampWalkPosition(e,t);this.stride+=Math.hypot(r.x-this.posX,r.z-this.posZ),this.posX=r.x,this.posZ=r.z,this.yaw=a,this.pitch=ve(o,-.95,1.05),i&&this.resetCameraHistory()}resetCameraHistory(){this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.motionEnergy=0,this.alignGlide(),this.resetFeedbackBuffers()}teleportToPoint(e){this.posX=e.position.x,this.posZ=e.position.z;const t=e.lookAt.x-e.position.x,a=e.lookAt.z-e.position.z;this.yaw=Math.atan2(-t,-a);const o=Math.max(.5,Math.hypot(t,a)),i=e.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=ve(Math.atan2(i,o),-.45,.45)}setFilter(e){this.filterId=e;const t=es[e];this.postMat.uniforms.uFilterMode.value=t;const a=t>=2;this.waterMat.uniforms.uDreamSheen.value=a?this.intensity01:0,this.blitMat.uniforms.uGrainAmt.value=t===3?.022:t===6?.026:.03,this.resetFeedbackBuffers()}setIntensity(e){this.intensity01=ve(e,0,1),this.postMat.uniforms.uIntensity.value=this.intensity01;const t=es[this.filterId]>=2;this.waterMat.uniforms.uDreamSheen.value=t?this.intensity01:0}setSplitCompare(e,t=!1){this.splitX=ve(e,0,1),this.blendModeOn=t,this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=t?1:0}setQuadMatrix(e,t){this.quadMatrixOn=e,t&&(this.quadFilters=[...t]),this.resetFeedbackBuffers()}isQuadMatrix(){return this.quadMatrixOn}getQuadFilters(){return[...this.quadFilters]}setAtmosphereFx(e){this.disposed||this.atmosphereFx.setMode(e)}getAtmosphereFx(){return this.atmosphereFx.getMode()}setPrismFold(e){this.prismFold=e,this.blitMat.uniforms.uPrismFold.value=e}getPrismFold(){return this.prismFold}setChromaDrift(e){this.chromaDriftOn=e,e||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}isChromaDrift(){return this.chromaDriftOn}setHueShift(e){this.hueShiftDeg=(e%360+360)%360,this.chromaDriftOn||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}getHueShift(){return this.hueShiftDeg}setSplitLeftFilter(e){if(!this.disposed&&(this.leftFilterId=e,e!=="raw"&&!this.leftTarget)){const t=this.supportsHalfFloat?fi:Sa;this.leftTarget=new Ma(this.sceneTarget.width,this.sceneTarget.height,{type:t,samples:0,minFilter:kt,magFilter:kt,depthBuffer:!1,stencilBuffer:!1})}}setLightMood(e,t=!1){this.disposed||(this.lightMood=e,this.applyLightMoodToScene(t))}getLightMood(){return this.lightMood}setMoodCycle(e){this.moodCycleOn=e,e&&(this.moodCycleTimer=0)}isMoodCycle(){return this.moodCycleOn}applyLightMoodToScene(e=!1){if(!this.rig)return;const t=this.rig.fogConfig,a=this.lightTarget;if(this.lightMood==="default")a.fogColor.setHex(t.color),a.fogDensity=t.density,a.bgColor.setHex(t.background),a.sunColor.setHex(t.sunColor),a.sunIntensity=t.sunIntensity,a.hemiSky.setHex(t.hemiSky),a.hemiGround.setHex(t.hemiGround),a.hemiIntensity=t.hemiIntensity,a.waterTint.copy(t.waterTint),a.waterGlow.copy(t.waterGlow);else{const o=U0[this.lightMood];a.fogColor.setHex(o.fogHex),a.fogDensity=t.density*o.densityScale,a.bgColor.setHex(o.bgHex),a.sunColor.setHex(o.sunHex),a.sunIntensity=o.sunIntensity,a.hemiSky.setHex(o.hemiSkyHex),a.hemiGround.setHex(o.hemiGroundHex),a.hemiIntensity=o.hemiIntensity,a.waterTint.setHex(o.waterTintHex),a.waterGlow.setHex(o.waterGlowHex)}e&&(this.fog.color.copy(a.fogColor),this.fog.density=a.fogDensity,this.scene.background instanceof L?this.scene.background.copy(a.bgColor):this.scene.background=a.bgColor.clone(),this.sun.color.copy(a.sunColor),this.sun.intensity=a.sunIntensity,this.hemi.color.copy(a.hemiSky),this.hemi.groundColor.copy(a.hemiGround),this.hemi.intensity=a.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(a.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(a.waterGlow),this.waterMat.uniforms.uFogColor.value.copy(a.fogColor),this.waterMat.uniforms.uFogDensity.value=a.fogDensity)}stepLightMoodCrossfade(e){if(!this.rig)return;if(this.moodCycleOn&&!this.reducedMotion&&this.timeScale>0&&(this.moodCycleTimer+=e*this.timeScale,this.moodCycleTimer>=6.5)){this.moodCycleTimer-=6.5;const o=["default","opalescent_dawn","golden_hour","blood_eclipse","ultraviolet_midnight","glacial_cryo"],i=o.indexOf(this.lightMood);this.lightMood=o[(i+1)%o.length],this.applyLightMoodToScene(!1)}const t=this.lightTarget,a=1-Math.exp(-3.4*e);this.fog.color.lerp(t.fogColor,a),this.fog.density+=(t.fogDensity-this.fog.density)*a,this.scene.background instanceof L&&this.scene.background.lerp(t.bgColor,a),this.sun.color.lerp(t.sunColor,a),this.sun.intensity+=(t.sunIntensity-this.sun.intensity)*a,this.hemi.color.lerp(t.hemiSky,a),this.hemi.groundColor.lerp(t.hemiGround,a),this.hemi.intensity+=(t.hemiIntensity-this.hemi.intensity)*a,this.waterMat.uniforms.uWaterTint.value.lerp(t.waterTint,a),this.waterMat.uniforms.uWaterGlow.value.lerp(t.waterGlow,a),this.waterMat.uniforms.uFogColor.value.copy(this.fog.color),this.waterMat.uniforms.uFogDensity.value=this.fog.density}setWarmth(e){this.warmth01=ve(e/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.atmosphereFx.setWarmth(this.warmth01),this.rig?.setWarmth(this.warmth01),this.applyLightMoodToScene(!0)}setMirrorPruned(e){this.mirrorPruned=e,this.rig?.setMirrorPruned(e)}setAutoGlide(e){e&&!this.autoGlide&&this.alignGlide(),this.autoGlide=e}alignGlide(){this.glideAngle=Math.hypot(this.posX,this.posZ)<.1?this.yaw+Math.PI:Math.atan2(this.posX,this.posZ)}isAutoGlide(){return this.autoGlide}setTouchWalk(e){this.touchWalkForward=e}setDreamWarp(e){this.dreamWarpOn=e}isDreamWarp(){return this.dreamWarpOn}setCameraRigMode(e){this.camRigMode=e}getCameraRigMode(){return this.camRigMode}setLoupeMode(e){this.loupeOn=e,this.blitMat.uniforms.uLoupeOn.value=e?1:0}isLoupeMode(){return this.loupeOn}setLoupeCenter(e,t){this.loupeTarget.set(ve(e,.08,.92),ve(t,.12,.88)),this.loupeSmooth.copy(this.loupeTarget),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)}setTimeScale(e){this.timeScale=ve(e,0,3)}getTimeScale(){return this.timeScale}triggerMemoryPulse(e,t=!1){this.pulseAge=0,this.pulseCold=t?1:0,e?this.pulseOrigin.set(e.x,e.y,e.z):(this.pulseOrigin.copy(this.camera.position),this.pulseOrigin.y=Math.max(1.2,this.pulseOrigin.y)),this.waterMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.postMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.waterMat.uniforms.uPulseCold.value=this.pulseCold,this.postMat.uniforms.uPulseCold.value=this.pulseCold}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.resetFeedbackBuffers(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onBlurBound(),this.touchWalkForward=!1,this.renderer.domElement.style.cursor="grab"))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),o=Math.min(window.devicePixelRatio||1,1.5);if(t===this.lastW&&a===this.lastH&&o===this.lastDpr)return;this.lastW=t,this.lastH=a,this.lastDpr=o,this.renderer.setDrawingBufferSize(t,a,o),this.camera.aspect=t/a,this.camera.updateProjectionMatrix();const i=t*o,r=a*o,n=Math.min(1,1680/Math.max(1,i),980/Math.max(1,r)),l=Math.max(1,Math.round(i*n)),c=Math.max(1,Math.round(r*n));this.sceneTarget.setSize(l,c),this.fbTargets[0].setSize(l,c),this.fbTargets[1].setSize(l,c),this.leftTarget?.setSize(l,c),this.postMat.uniforms.uResolution.value.set(l,c),this.blitMat.uniforms.uResolution.value.set(l,c),this.resetFeedbackBuffers()}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointerdown",this.onPointerDownBound),e.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.dragMovedPx=0,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active)return;if(this.loupeOn){const o=this.renderer.domElement.getBoundingClientRect();o.width>1&&o.height>1&&this.loupeTarget.set(ve((e.clientX-o.left)/o.width,.08,.92),ve(1-(e.clientY-o.top)/o.height,.12,.88))}if(!this.dragging)return;const t=e.clientX-this.dragLastX,a=e.clientY-this.dragLastY;this.dragMovedPx+=Math.hypot(t,a),this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.yaw-=t*.0042,this.pitch=ve(this.pitch-a*.0032,-.95,1.05)}triggerClickRipple(e){const t=this.renderer.domElement.getBoundingClientRect();if(t.width<1||t.height<1)return;const a=new rt((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1);this.raycaster.setFromCamera(a,this.camera);const o=new Q;let i;if(this.raycaster.ray.intersectPlane(this.waterPlane,o)){const n=o.clone().sub(this.camera.position);n.length()>26&&(n.setLength(26),o.copy(this.camera.position).add(n),o.y=.2),i={x:o.x,y:.4,z:o.z}}const r=this.warmth01<.45;this.triggerMemoryPulse(i,r),this.callbacks.onWaterPulse?.(r)}handleKeyDown(e){if(!this.active||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const t=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(t)&&this.keys.add(t)}handleKeyUp(e){this.keys.delete(e.key.toLowerCase())}stepWalker(e){const t=(...h)=>h.some(p=>this.keys.has(p))?1:0,a=t("arrowleft")-t("arrowright");this.yaw+=a*e*1.48;const o=t("w","arrowup")-t("s","arrowdown")+(this.touchWalkForward?1:0),i=t("d")-t("a");if(o===0&&i===0){this.autoGlide&&!this.reducedMotion&&this.stepAutoGlide(e);return}const r=Math.hypot(o,i),n=(t("shift")?7.6:4.2)*e/r,l=this.posX+(i*Math.cos(this.yaw)-o*Math.sin(this.yaw))*n,c=this.posZ+(-i*Math.sin(this.yaw)-o*Math.cos(this.yaw))*n,d=this.clampWalkPosition(l,c);this.stride+=Math.hypot(d.x-this.posX,d.z-this.posZ),this.posX=d.x,this.posZ=d.z,this.autoGlide&&this.alignGlide()}stepAutoGlide(e){const t=this.rig?.walkBounds;if(!t)return;if(t.kind==="corridor"){const h=Math.max(t.minZ+3.2,4.5),p=Math.min(t.maxZ-2,42);let f=this.posZ+this.glideDir*e*2.15;f<=h?(f=h,this.glideDir=1):f>=p&&(f=p,this.glideDir=-1);const m=t.curveFn(f);if(this.stride+=Math.hypot(m-this.posX,f-this.posZ),this.posX=m,this.posZ=f,!this.dragging){const u=ve(f+this.glideDir*7.5,0,t.maxZ),v=t.curveFn(u),g=Math.atan2(-(v-m),-(u-f))+Math.sin(this.elapsed*.42)*.18,b=Math.atan2(Math.sin(g-this.yaw),Math.cos(g-this.yaw));this.yaw+=b*(1-Math.exp(-2.2*e))}return}this.glideAngle+=e*.1;const a=Math.sin(this.glideAngle),o=Math.cos(this.glideAngle),i=5.6+5.9*Math.cos(2*this.glideAngle)**10,r=a*i-this.posX,n=o*i-this.posZ,l=Math.hypot(r,n),c=Math.min(1-Math.exp(-2*e),2.4*e/Math.max(l,.001)),d=this.clampWalkPosition(this.posX+r*c,this.posZ+n*c);this.stride+=Math.hypot(d.x-this.posX,d.z-this.posZ),this.posX=d.x,this.posZ=d.z,!this.dragging&&this.aimHubGlide(e,a,o,r,n)}aimHubGlide(e,t,a,o,i){let r=t*.25,n=a*.25,l=0;for(const m of this.getLandmarks()){if(m.id==="spawn"||m.id==="mirror"&&this.mirrorPruned)continue;const{x:u,y:v,z:g}=m.lookAt,y=Math.max(0,(t*u+a*g)/Math.max(.01,Math.hypot(u,g)))**4/Math.max(.1,Math.hypot(u-this.posX,g-this.posZ));r+=(u-this.posX)*y,n+=(g-this.posZ)*y,l+=(v-1.78)*y}const c=.22/Math.max(Math.hypot(o,i),.25),h=Math.atan2(-r-o*c,-n-i*c)-this.yaw,p=1-Math.exp(-1.35*e);this.yaw+=ve(Math.atan2(Math.sin(h),Math.cos(h)),-.42,.42)*p;const f=Math.atan2(l,Math.hypot(r,n))+.022*Math.sin(this.elapsed*.36);this.pitch+=(f-this.pitch)*p}clampWalkPosition(e,t){const a=this.rig?.walkBounds;if(!a)return{x:e,z:t};if(a.kind==="corridor"){const g=Math.max(a.minZ,1.35),b=ve(t,g,a.maxZ),y=a.curveFn(b);return{x:ve(e,y-a.halfWidth,y+a.halfWidth),z:b}}const o=Math.max(8.5,a.maxRadius-1.35),i=Math.hypot(e,t);if(i<=a.plazaRadius)return{x:e,z:t};const r=Math.abs(e)<=a.armHalfWidth&&Math.abs(t)<=o,n=Math.abs(t)<=a.armHalfWidth&&Math.abs(e)<=o;if(r||n)return{x:e,z:t};const l=e/Math.max(i,.001)*a.plazaRadius,c=t/Math.max(i,.001)*a.plazaRadius,d=Math.hypot(e-l,t-c),h=ve(e,-a.armHalfWidth,a.armHalfWidth),p=ve(t,-o,o),f=Math.hypot(e-h,t-p),m=ve(e,-o,o),u=ve(t,-a.armHalfWidth,a.armHalfWidth),v=Math.hypot(e-m,t-u);return d<=f&&d<=v?{x:l,z:c}:f<=v?{x:h,z:p}:{x:m,z:u}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const e=this.camera.position;for(const i of this.rig.echoes)if(Math.hypot(e.x-i.position.x,e.z-i.position.z)<=i.radius){const n=this.echoCooldowns.get(i.id)??-99;this.elapsed-n>9&&(this.echoCooldowns.set(i.id,this.elapsed),this.callbacks.onEchoTriggered?.(i))}let t=null,a=1/0;for(const i of this.rig.landmarks){if(i.id==="spawn"||i.id==="mirror"&&this.mirrorPruned)continue;const r=Math.hypot(e.x-i.lookAt.x,e.z-i.lookAt.z);r<a&&(a=r,t=i)}const o=t&&a<6.5?t.id:null;return o!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=o,this.callbacks.onLandmarkProximity?.(o?t:null,a)),t?ve((6.8-a)/4.2,0,1):0}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t,this.worldTime+=t*this.timeScale,this.loupeOn&&(this.loupeSmooth.lerp(this.loupeTarget,1-Math.exp(-12*t)),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)),this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(t),this.stepLightMoodCrossfade(t);const a=Math.hypot(this.posX-this.prevPosX,this.posZ-this.prevPosZ),o=Math.hypot(this.yaw-this.prevYaw,this.pitch-this.prevPitch),i=ve((a*1.4+o*3.8)/Math.max(t,.016)*.14,0,1);this.motionEnergy+=(i-this.motionEnergy)*(1-Math.exp(-6*t)),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch;const r=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,n=this.dreamWarpOn&&!this.reducedMotion?1:0;this.dreamWarpAmt+=(n-this.dreamWarpAmt)*(1-Math.exp(-2.8*t)),this.postMat.uniforms.uDreamWarp.value=this.dreamWarpAmt;const l=58+(this.dreamWarpAmt>.002?Math.sin(this.elapsed*.34)*2.2*this.dreamWarpAmt:0);Math.abs(this.camera.fov-l)>.01&&(this.camera.fov=l,this.camera.updateProjectionMatrix());const c=this.autoGlide&&!this.reducedMotion?1:0;this.glideWeight+=(c-this.glideWeight)*(1-Math.exp(-1.6*t));const h=(this.dreamWarpAmt>.002?(Math.sin(this.elapsed*.28)*.026+Math.cos(this.elapsed*.47)*.011)*this.dreamWarpAmt:0)+this.glideWeight*.009*Math.sin(this.elapsed*.29),p=this.camRigMode==="aerial"?8.6:this.camRigMode==="levitate"?2.85:0,f=this.camRigMode==="aerial"?-.34:this.camRigMode==="levitate"?-.14:0,m=1-Math.exp(-2.4*t);this.curCamExtraY+=(p-this.curCamExtraY)*m,this.curCamPitchBias+=(f-this.curCamPitchBias)*m;const u=te.lerp(Math.sin(this.elapsed*.62)*.24,Math.sin(this.elapsed*.24)*.6,this.glideWeight),v=this.dreamWarpAmt*(.12+.06*Math.sin(this.elapsed*.55))+(this.reducedMotion?0:u*te.smoothstep(this.curCamExtraY,.2,1.2)),g=this.reducedMotion||this.curCamExtraY>1.2?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,r+1.66+this.curCamExtraY+g+v,this.posZ),this.camera.rotation.set(ve(this.pitch+this.curCamPitchBias,-1.08,1.05),this.yaw,h,"YXZ"),this.camera.updateMatrixWorld(!0);const b=this.checkEchoesAndLandmarks();if(!this.active||this.disposed)return;const y=this.reducedMotion||this.timeScale===0;if(this.rig?.update(this.worldTime,this.camera.position,y),this.atmosphereFx.update(this.worldTime,this.camera.position,y),this.waterMat.uniforms.uTime.value=this.worldTime,this.pulseAge>=0){this.pulseAge+=t;const I=3.2;if(this.pulseAge>=I)this.pulseAge=-1,this.waterMat.uniforms.uPulseStrength.value=0,this.postMat.uniforms.uPulseStrength.value=0;else{const _=this.pulseAge/I,A=1.2+Math.pow(_,.78)*58,B=Math.sin(Math.min(1,_/.14)*(Math.PI*.5))*Math.pow(1-_,1.35);this.waterMat.uniforms.uPulseRadius.value=A,this.waterMat.uniforms.uPulseStrength.value=B,this.postMat.uniforms.uPulseRadius.value=A,this.postMat.uniforms.uPulseStrength.value=B}}this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera);const w=this.fbTargets[this.fbReadIdx],S=this.fbTargets[1-this.fbReadIdx];this.postMat.uniforms.uTime.value=this.worldTime,this.postMat.uniforms.uApproach.value=b,this.postMat.uniforms.uMotion.value=this.motionEnergy,this.postMat.uniforms.uInvProjection.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uCameraWorld.value.copy(this.camera.matrixWorld),this.postMat.uniforms.uCameraPos.value.copy(this.camera.position);let x=this.sceneTarget.texture;if(this.quadMatrixOn){const I=S.width,_=S.height,A=Math.max(1,Math.floor(I/2)),B=Math.max(1,Math.floor(_/2)),ie=Math.max(1,I-A),N=Math.max(1,_-B),D=this.postMat.uniforms.uResolution.value,q=D.x,j=D.y,oe=[[0,B,A,N,this.quadFilters[0]],[A,B,ie,N,this.quadFilters[1]],[0,0,A,B,this.quadFilters[2]],[A,0,ie,B,this.quadFilters[3]]];this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,S.scissorTest=!0;for(const[le,ye,We,re,us]of oe)this.postMat.uniforms.uFilterMode.value=es[us],D.set(We,re),S.viewport.set(le,ye,We,re),S.scissor.set(le,ye,We,re),this.renderer.setRenderTarget(S),this.renderer.render(this.postScene,this.postCam);S.scissorTest=!1,S.viewport.set(0,0,I,_),S.scissor.set(0,0,I,_),D.set(q,j),this.postMat.uniforms.uFilterMode.value=es[this.filterId],this.feedbackPrimed=!1}else this.postMat.uniforms.uPrevFrame.value=this.supportsHalfFloat&&this.feedbackPrimed?w.texture:this.sceneTarget.texture,this.renderer.setRenderTarget(S),this.renderer.render(this.postScene,this.postCam),this.feedbackPrimed=!0,this.fbReadIdx=1-this.fbReadIdx,(this.splitX>.005||this.blendModeOn||this.loupeOn)&&this.leftFilterId!=="raw"&&this.leftTarget&&(this.postMat.uniforms.uFilterMode.value=es[this.leftFilterId],this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,this.renderer.setRenderTarget(this.leftTarget),this.renderer.render(this.postScene,this.postCam),this.postMat.uniforms.uFilterMode.value=es[this.filterId],x=this.leftTarget.texture);const k=this.callbacks.getAudioEnergy?this.callbacks.getAudioEnergy():0;if(!this.active||this.disposed)return;const M=this.hueShiftDeg*Math.PI/180;this.blitMat.uniforms.uHueShift.value=this.chromaDriftOn&&!this.reducedMotion?M+this.elapsed*.165:M,this.blitMat.uniforms.uAudioPulse.value=k,this.blitMat.uniforms.uFiltered.value=S.texture,this.blitMat.uniforms.uRawScene.value=x,this.blitMat.uniforms.uTime.value=this.elapsed,this.blitMat.uniforms.uApproach.value=b,this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=0,this.blitMat.uniforms.uBlendMode.value=0,this.blitMat.uniforms.uLoupeOn.value=0),this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=this.blendModeOn?1:0,this.blitMat.uniforms.uLoupeOn.value=this.loupeOn?1:0)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),e.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.scene.remove(this.atmosphereFx.root),this.atmosphereFx.dispose(),this.water.geometry.dispose(),this.water.dispose(),this.sceneTarget.dispose(),this.fbTargets[0].dispose(),this.fbTargets[1].dispose(),this.leftTarget?.dispose(),this.leftTarget=null,this.postGeo.dispose(),this.postMat.dispose(),this.blitMat.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}}const Fe=Math.PI*2,ga="#95e3ff",ya="#ffd397";function ba(s,e,t=0,a=Fe){s.beginPath(),s.arc(0,0,e,t,a),s.stroke()}class j0{constructor(e,t=!0){this.showReadouts=t,this.container=e,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",Object.assign(this.canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.container.appendChild(this.canvas);const a=this.canvas.getContext("2d");if(!a)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=a,this.smacsImg.src=on;let o=14197;const i=()=>(o=1664525*o+1013904223>>>0,o/4294967296);this.motes=Array.from({length:84},()=>({x:i(),phase:i(),speed:.45+i()*.65,size:.7+Math.pow(i(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),this.resize()}container;canvas;ctx;motes;smacsImg=new Image;kind="none";warmth01=.9;voiceLevel=0;overseerPhaseLabel="01 · COLD START";centeredLayout=!1;width=1280;height=720;dpr=1;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();fillText(e,t,a,o){this.showReadouts&&e.fillText(t,a,o)}readout(e,t,a,o,i){this.showReadouts&&(e.globalCompositeOperation="source-over",e.globalAlpha=1,e.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign="center",e.fillStyle="#bceaff",e.shadowColor="#020912",e.shadowBlur=4,e.fillText(t,a,o,i))}setKind(e){this.kind=e,this.canvas.style.display=e==="none"?"none":"block",this.setActive(e!=="none")}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setVoiceLevel(e){this.voiceLevel=Math.max(0,Math.min(1,e))}setLockProgress(e){}setOverseerPhaseLabel(e){this.overseerPhaseLabel=e.toUpperCase()}setCenteredLayout(e){this.centeredLayout=e}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),t=Math.max(1,this.container.clientHeight||window.innerHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=t,this.dpr=a,this.canvas.width=Math.round(e*a),this.canvas.height=Math.round(t*a)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const a=this.ctx,o=this.width,i=this.height;switch(a.setTransform(this.dpr,0,0,this.dpr,0,0),a.clearRect(0,0,o,i),this.kind){case"dream_motes_warm":this.drawDreamMotes(a,o,i,!1,1);break;case"dream_motes_whisper":this.drawDreamMotes(a,o,i,!1,.45);break;case"dream_motes_halo":this.drawDreamMotes(a,o,i,!0,.62);break;case"overseer_zeiss_glass":this.drawOverseerZeissGlass(a,o,i);break;case"overseer_orrery_rings":this.drawOverseerOrrery(a,o,i);break;case"sky_zeiss":this.drawSkyZeissReticle(a,o,i);break;case"instrument_quantum_interferometer":this.drawInstrumentPlate(a,o,i);break}};drawDreamMotes(e,t,a,o,i){const r=this.elapsed,n=this.warmth01;if(o){const c=(.065+this.voiceLevel*.095)*(.7+.3*i),d=t*.34,h=a*.48,p=e.createRadialGradient(d,h,a*.08,d,h,a*.56);p.addColorStop(0,n>.45?`rgba(244, 186, 112, ${c.toFixed(3)})`:`rgba(136, 198, 232, ${c.toFixed(3)})`),p.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.globalCompositeOperation="screen",e.fillStyle=p,e.fillRect(0,0,t*.72,a),e.restore()}e.save(),e.globalCompositeOperation="lighter",e.fillStyle=n>.45?"#ffd089":"#a8d6f0";const l=Math.max(24,Math.floor(this.motes.length*(.45+.55*i)));for(let c=0;c<l;c++){const d=this.motes[c],h=(d.phase+r*d.speed*.052)%1,p=d.x*t*.64+Math.sin(h*7+d.phase*18)*14,f=(1-h)*a*.96,m=1-Math.max(0,(p/t-.5)/.16);e.globalAlpha=Math.sin(h*Math.PI)*.32*i*Math.max(0,m),e.fillRect(p,f,d.size,d.size)}e.strokeStyle=n>.45?"#ffe3b8":"#b8d8eb",e.lineWidth=5.5;for(const[c,d]of[[t*.25,a*.63],[t*.4,a*.66]])for(let h=0;h<14;h++){const p=(r*.19+h/14)%1,f=c-p*28+Math.sin(p*9+r*1.05+c)*p*18,m=d-p*115;e.globalAlpha=.03*i*Math.sin(p*Math.PI)*(.4+.6*n),e.beginPath(),e.ellipse(f,m,4+p*12,16,.35*Math.sin(r+p*8),0,Fe),e.stroke()}e.restore()}drawOverseerZeissGlass(e,t,a){const o=this.centeredLayout?t*.5:t*.315,i=this.centeredLayout?a*.5:a*.475,r=Math.min(t*.24,a*.335),n=this.elapsed;e.save(),e.translate(o,i),e.strokeStyle="rgba(154, 214, 242, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r,0,Fe),e.stroke(),e.save(),e.rotate(n*.035),e.strokeStyle="rgba(154, 214, 242, 0.34)",e.setLineDash([4,10]),e.beginPath(),e.arc(0,0,r*.84,0,Fe),e.stroke(),e.setLineDash([]),e.restore();for(let c=0;c<4;c++)e.save(),e.rotate(c*Fe/4),e.strokeStyle="rgba(154, 214, 242, 0.44)",e.lineWidth=1,e.beginPath(),e.moveTo(0,-r*.94),e.lineTo(0,-r*1.07),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.52)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r*1.03,-.09,.09),e.stroke(),e.restore();e.strokeStyle="rgba(168, 222, 246, 0.22)",e.lineWidth=1;for(let c=0;c<72;c++){const d=c/72*Fe,h=c%6===0;e.save(),e.rotate(d),e.beginPath(),e.moveTo(0,-r*.99),e.lineTo(0,-r*(h?.94:.965)),e.stroke(),e.restore()}const l=.28+this.voiceLevel*.42;e.strokeStyle="rgba(130, 214, 244, 0.62)",e.lineWidth=1.8,e.beginPath(),e.arc(0,0,r*1.06,Math.PI*.5-l,Math.PI*.5+l),e.stroke(),e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(170, 222, 244, 0.76)",e.textAlign="center",this.fillText(e,`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`,0,r*.76),e.fillStyle="rgba(244, 183, 112, 0.64)",this.fillText(e,"R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419",0,r*.83),e.restore()}drawOverseerOrrery(e,t,a){const o=this.centeredLayout?t*.5:t*.315,i=this.centeredLayout?a*.5:a*.475,r=Math.min(t*.25,a*.36),n=this.elapsed,l=1+this.voiceLevel*.35;e.save(),e.translate(o,i),e.globalCompositeOperation="screen";const c=[{rad:r*.54,tilt:-.22,speed:.38,color:ya,label:"SOL"},{rad:r*.72,tilt:.18,speed:-.24,color:ga,label:"α CENTAURI",dash:[6,8]},{rad:r*.88,tilt:-.08,speed:.15,color:ya,label:"10.0 LY SHELL"},{rad:r*1.04,tilt:.28,speed:-.11,color:"#9cf0d4",label:"1419 ⇄ 1420",dash:[3,6]}];for(let d=0;d<c.length;d++){const h=c[d];e.save(),e.rotate(h.tilt),e.strokeStyle=h.color,e.globalAlpha=.24+(d===2?.14:0),e.lineWidth=d===2?1.3:.9,h.dash&&e.setLineDash(h.dash),e.beginPath(),e.ellipse(0,0,h.rad,h.rad*(.48+d*.13),0,0,Fe),e.stroke(),e.setLineDash([]);const p=n*h.speed+d*1.7,f=Math.cos(p)*h.rad,m=Math.sin(p)*h.rad*(.48+d*.13),u=e.createRadialGradient(f,m,0,f,m,9*l);u.addColorStop(0,"#fff9ee"),u.addColorStop(.45,h.color),u.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.82,e.fillStyle=u,e.beginPath(),e.arc(f,m,9*l,0,Fe),e.fill(),e.globalAlpha=.62,e.font="500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=h.color,e.textAlign="left",this.fillText(e,h.label,f+9,m+3),e.restore()}e.strokeStyle="rgba(154, 214, 242, 0.34)",e.lineWidth=.9;for(let d=0;d<24;d++){const h=d/24*Fe;e.save(),e.rotate(h),e.beginPath(),e.moveTo(0,-r*1.07),e.lineTo(0,-r*(d%6===0?1.13:1.095)),e.stroke(),e.restore()}this.readout(e,`EPHEMERIS ORRERY · 41,802 YR · ${this.overseerPhaseLabel}`,0,r*.96,t*.56),e.restore()}drawSkyZeissReticle(e,t,a){const o=t*.5,i=a*.5,r=Math.min(t,a)*.38,n=e.createRadialGradient(o,i,r*.65,o,i,Math.hypot(t,a)*.56);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(2,6,14,0.58)"),e.fillStyle=n,e.fillRect(0,0,t,a),e.save(),e.translate(o,i),e.strokeStyle="rgba(186, 218, 242, 0.28)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r*.55,0,Fe),e.stroke(),e.setLineDash([2,8]),e.beginPath(),e.arc(0,0,r*.78,0,Fe),e.stroke(),e.setLineDash([]),e.fillStyle="#ebb062",e.beginPath(),e.arc(0,0,2.2,0,Fe),e.fill(),e.restore()}drawInterferometer(e,t){const a=this.elapsed,o=1-this.warmth01,i=a*.065+.04*Math.sin(a*.86);e.globalCompositeOperation="screen";const r=e.createRadialGradient(0,0,t*.74,0,0,t*1.12);r.addColorStop(0,"#78caff00"),r.addColorStop(.7,"#73beff26"),r.addColorStop(.79,"#bfdeff40"),r.addColorStop(1,"#8799ff00"),e.fillStyle=r,e.fillRect(-t*1.12,-t*1.12,t*2.24,t*2.24);for(let n=0;n<16;n++){const l=(n/16+i)%1,c=Math.sin(l*Math.PI)**2,d=t*Math.sqrt(.48+.57*l);e.strokeStyle=n%2?ya:ga,e.globalAlpha=c*(n%2?.29:.48),e.lineWidth=n%2?.85:1.15,ba(e,d),e.lineWidth=t*.016,e.globalAlpha*=.24,e.stroke()}e.globalAlpha=.72,e.strokeStyle=ga,e.lineWidth=1.25,ba(e,t*1.03),e.globalAlpha=.32,e.lineWidth=.8,ba(e,t*1.075);for(let n=0;n<2;n++){e.save(),e.rotate(n*Fe/4);const l=n?ya:ga;e.fillStyle=l,e.globalAlpha=.34,e.fillRect(-t*1.05,-.5,2.1*t,1),e.strokeStyle=l;for(let c=0;c<2;c++){e.rotate(Math.PI),e.lineWidth=2.2,e.globalAlpha=.9,ba(e,t*1.05,-.055,.055);const d=(a*.24+n*.25)%1;e.globalAlpha=Math.sin(d*Math.PI)*.84,e.fillRect(t*d,-1,t*.05,2)}e.restore()}e.fillStyle="#e0f9ff";for(let n=0;n<60;n++){const l=this.motes[n],c=(.5+.5*Math.sin(a*l.speed*1.8+Fe*l.phase))**4,d=t*(.005+.014*o)*l.size*(.6+c);e.save(),e.rotate((n+l.x)*Fe/60),e.translate(0,t*(1.025+.05*l.phase)),e.globalAlpha=(.24+.74*o)*(.28+.72*c),e.beginPath();for(let h=0;h<12;h++){const p=d*(h%2?.13:h%6?.58:1);e.lineTo(Math.cos(h*Fe/12)*p,Math.sin(h*Fe/12)*p)}e.fill(),e.restore()}this.readout(e,"MICHELSON CRYO-INTERFEROMETER · Δφ LOCK · SMACS 0723",0,t*1.17,this.width*.7)}drawInstrumentPlate(e,t,a){const o=this.centeredLayout?t*.5:t*.62,i=a*.5,r=Math.min(t*.32,a*.4);e.fillStyle="#04070d",e.fillRect(0,0,t,a),e.save(),e.translate(o,i),e.save(),e.beginPath(),e.arc(0,0,r,0,Fe),e.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&e.drawImage(this.smacsImg,-r*1.08,-r*1.08,r*2.16,r*2.16);const n=e.createRadialGradient(0,0,r*.62,0,0,r*1.02);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(2,6,12,0.78)"),e.fillStyle=n,e.fillRect(-r,-r,r*2,r*2),e.restore(),this.drawInterferometer(e,r),e.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}const me=Math.PI*2;function Y0(s,e){const{c:t,cx:a,cy:o,R:i,t:r,u:n,v:l,lock:c,warm:d,accent:h,accentSoft:p,second:f,pointerX:m,pointerY:u}=e;switch(s){case"constellation_recall":{const v=(n-.5)*Math.PI*1.1,g=(l-.5)*i*.34;t.strokeStyle=p;for(let y=1;y<=4;y++)t.beginPath(),t.arc(a,o,y/4*i*1.06,0,me),t.stroke();t.save(),t.translate(a,o),t.rotate(v),t.strokeStyle=h,t.lineWidth=1.6,t.beginPath(),t.arc(0,-i*.18+g*.35,i*.72,0,me),t.stroke();for(let y=0;y<48;y++){const w=y/48*me,S=y%4===0?i*.96:i*1.01;t.strokeStyle=y%4===0?h:p,t.lineWidth=y%4===0?1.3:.7,t.beginPath(),t.moveTo(Math.cos(w)*S,Math.sin(w)*S),t.lineTo(Math.cos(w)*i*1.06,Math.sin(w)*i*1.06),t.stroke()}const b=[[-.58,-.34,"α"],[-.18,-.46,"β"],[.22,-.22,"γ"],[.54,-.4,"δ"],[.42,.24,"ε"],[-.08,.38,"ζ"],[-.48,.16,"η"]];return t.strokeStyle=c>.7?"#8be9c0":f,t.lineWidth=1.3+c*1.2,t.beginPath(),b.forEach(([y,w],S)=>{const x=y*i,k=w*i+g*.25;S===0?t.moveTo(x,k):t.lineTo(x,k)}),t.closePath(),t.stroke(),t.setLineDash([4,4]),t.strokeStyle=p,t.beginPath(),t.moveTo(b[0][0]*i,b[0][1]*i+g*.25),t.lineTo(b[4][0]*i,b[4][1]*i+g*.25),t.moveTo(b[1][0]*i,b[1][1]*i+g*.25),t.lineTo(b[5][0]*i,b[5][1]*i+g*.25),t.stroke(),t.setLineDash([]),b.forEach(([y,w,S],x)=>{const k=y*i,M=w*i+g*.25;t.fillStyle=x%2===0?"#fff6e0":h,t.beginPath(),t.arc(k,M,3.6+c*1.8,0,me),t.fill(),t.font="500 10px ui-monospace, monospace",t.fillStyle=f,t.fillText(S,k+8,M-6)}),t.restore(),!0}case"blink_spotter":{const v=i*2.5,g=i*1.48;t.strokeStyle=p,t.strokeRect(a-v*.5,o-g*.5,v,g);const b=(l-.5)*.95,y=.72+n*.55,w=x=>[a-i*.95+x*i*1.9,o+i*.36-x*i*.48-Math.pow(x-.42,2)*i*(.55+b*.55)];t.setLineDash([5,4]),t.strokeStyle=f,t.lineWidth=1.4,t.beginPath();for(let x=0;x<=60;x++){const[k,M]=w(x/60);x===0?t.moveTo(k,M):t.lineTo(k,M)}return t.stroke(),t.setLineDash([]),["t−3","t−2","t−1","t0","t+1"].forEach((x,k)=>{const M=.1+k*.2*y,[I,_]=w(Math.min(1,M)),A=k===4,B=A?.55+.45*Math.sin(r*4.5):.35+k*.18;t.strokeStyle=A?"#8be9c0":h,t.lineWidth=A?2.2:1.3,t.globalAlpha=B,t.beginPath(),t.arc(I,_,A?15:8+k*1.2,0,me),t.stroke(),A||(t.fillStyle="#fff5e0",t.beginPath(),t.arc(I,_,3.2,0,me),t.fill()),t.globalAlpha=.9,t.font="500 10px ui-monospace, monospace",t.fillStyle=A?"#8be9c0":h,t.fillText(x,I-9,_-16)}),t.globalAlpha=1,!0}case"radio_triangulation":{t.strokeStyle=p;for(let y=1;y<=4;y++)t.beginPath(),t.arc(a,o,y/4*i*1.05,0,me),t.stroke();for(let y=0;y<72;y++){const w=y/72*me,S=y%6===0?11:4.5;t.strokeStyle=y%6===0?h:p,t.beginPath(),t.moveTo(a+Math.cos(w)*i*1.05,o+Math.sin(w)*i*1.05),t.lineTo(a+Math.cos(w)*(i*1.05+S),o+Math.sin(w)*(i*1.05+S)),t.stroke()}const v=a+Math.cos(.7)*i*.28,g=o+Math.sin(.7)*i*.24;return[.2,1.8,3.5,5].forEach((y,w)=>{const S=a+Math.cos(y)*i*1.05,x=o+Math.sin(y)*i*1.05,k=(1-c)*.42*(w%2===0?1:-1)+(n-.66)*.5,M=Math.atan2(g-x,v-S)+k;t.strokeStyle=c>.72?"#8be9c0":h,t.lineWidth=1.9,t.beginPath(),t.moveTo(S,x),t.lineTo(S+Math.cos(M)*i*1.7,x+Math.sin(M)*i*1.7),t.stroke(),t.setLineDash([5,5]),t.strokeStyle=`rgba(255, 118, 128, ${(.12+(1-l)*.48).toFixed(2)})`,t.lineWidth=1.1,t.beginPath(),t.moveTo(S,x),t.lineTo(S+Math.cos(M+.34)*i*1.5,x+Math.sin(M+.34)*i*1.5),t.stroke(),t.setLineDash([]),t.fillStyle="#fff5e0",t.beginPath(),t.arc(S,x,4.5,0,me),t.fill()}),t.strokeStyle="#8be9c0",t.lineWidth=2,t.beginPath(),t.arc(v,g,8+Math.sin(r*4)*2.5,0,me),t.stroke(),!0}case"coronagraph_mask":{const v=Math.max(.28,1.05-c*.62),g=t.createRadialGradient(a,o,i*.14,a,o,i*1.15);g.addColorStop(0,d>.38?`rgba(255, 224, 156, ${(v*.68).toFixed(3)})`:`rgba(154, 228, 255, ${(v*.68).toFixed(3)})`),g.addColorStop(.42,d>.38?`rgba(230, 138, 62, ${(v*.28).toFixed(3)})`:`rgba(68, 148, 226, ${(v*.28).toFixed(3)})`),g.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=g,t.beginPath(),t.arc(a,o,i*1.15,0,me),t.fill();for(let S=1;S<=7;S++)t.strokeStyle=d>.38?`rgba(255, 212, 146, ${(v*(.62-S*.06)).toFixed(3)})`:`rgba(156, 224, 255, ${(v*(.62-S*.06)).toFixed(3)})`,t.lineWidth=S===1?3:1.3,t.beginPath(),t.arc(a,o,S*i*.16,0,me),t.stroke();t.strokeStyle=`rgba(255, 240, 210, ${(v*.55).toFixed(3)})`,t.lineWidth=1.2;for(let S=0;S<4;S++){const x=S*(Math.PI/2)+Math.PI/4;t.beginPath(),t.moveTo(a-Math.cos(x)*i*1.15,o-Math.sin(x)*i*1.15),t.lineTo(a+Math.cos(x)*i*1.15,o+Math.sin(x)*i*1.15),t.stroke()}const b=a+(n-.66)*i*.75+m*18,y=o+(l-.52)*i*.55+u*14;return t.fillStyle="#03050a",t.strokeStyle=h,t.lineWidth=2,t.beginPath(),t.arc(b,y,i*.24,0,me),t.fill(),t.stroke(),[{a:r*.25+.6,d:i*.54,name:"FOM-b"},{a:r*.16+2.8,d:i*.76,name:"FOM-c"},{a:r*.11+4.7,d:i*.94,name:"BELT-1"}].forEach(S=>{const x=a+Math.cos(S.a)*S.d,k=o+Math.sin(S.a)*S.d;t.globalAlpha=.1+c*.9,t.fillStyle="#8be9c0",t.beginPath(),t.arc(x,k,3.6+c*1.5,0,me),t.fill(),t.strokeStyle="#8be9c0",t.lineWidth=1,t.beginPath(),t.arc(x,k,10,0,me),t.stroke(),t.font="500 9.5px ui-monospace, monospace",t.fillText(S.name,x+13,k+3)}),t.globalAlpha=1,!0}case"exposure_stacker":{const v=i*1.68,g=i*1.28,b=a+i*.26-v*.5,y=o-g*.5,w=t.createRadialGradient(b+v*.5,y+g*.5,16,b+v*.5,y+g*.5,v*.65);w.addColorStop(0,d>.38?"rgba(180, 96, 36, 0.26)":"rgba(64, 148, 212, 0.22)"),w.addColorStop(1,"rgba(10, 6, 4, 0.85)"),t.fillStyle=w,t.strokeStyle=h,t.lineWidth=1.6,t.fillRect(b,y,v,g),t.strokeRect(b,y,v,g);const S=b+v*.5,x=y+g*.5;for(let M=0;M<2;M++){t.strokeStyle=M===0?h:f,t.globalAlpha=.2+n*.72,t.lineWidth=2.2,t.beginPath();for(let I=0;I<=50;I++){const _=I/50,A=M*Math.PI+_*3.8+r*.08,B=_*i*.48,ie=S+Math.cos(A)*B,N=x+Math.sin(A)*B*.68;I===0?t.moveTo(ie,N):t.lineTo(ie,N)}t.stroke()}t.globalAlpha=.26,t.strokeStyle="#ffd29a",t.lineWidth=1;for(let M=0;M<4;M++){const I=y+24+M*(g/4)+Math.sin(r*1.4+M)*5;t.beginPath(),t.moveTo(b+8,I),t.quadraticCurveTo(S,I+Math.cos(r+M)*8,b+v-8,I),t.stroke()}t.globalAlpha=1;const k=b-i*.72;for(let M=0;M<4;M++){const I=y+M*(g*.255),_=g*.21,A=M===2,B=A&&l>.46;t.strokeStyle=B?"#ff707c":A?"#ffae64":p,t.lineWidth=B?1.8:1,t.strokeRect(k,I,i*.56,_),A&&(t.strokeStyle=B?"rgba(255, 96, 108, 0.35)":"#ff606c",t.lineWidth=2,t.beginPath(),t.moveTo(k+8,I+_-5),t.lineTo(k+i*.56-8,I+5),t.stroke()),t.font="500 9.5px ui-monospace, monospace",t.fillStyle=B?"#ff8b94":h,t.fillText(B?`SUB-0${M+1} REJECT`:`SUB-0${M+1} STACK`,k+6,I+14)}return!0}case"cepheid_ladder":{const v=.2+n*.36,g=(1-l)*.35,b=r*.06%v/v,y=b<.22?b/.22:Math.exp(-(b-.22)*3.2),w=a-i*1.02,S=i*(.24+y*.14),x=t.createRadialGradient(w,o,4,w,o,S*1.9);x.addColorStop(0,"#fff9e6"),x.addColorStop(.45,h),x.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=x,t.beginPath(),t.arc(w,o,S*1.9,0,me),t.fill(),t.strokeStyle=p,t.beginPath(),t.arc(w,o,i*.44,0,me),t.stroke();const k=i*1.78,M=i*1.18,I=a-i*.38,_=o-M*.5;t.strokeStyle=p,t.strokeRect(I,_,k,M),t.strokeStyle=h,t.lineWidth=2.2,t.beginPath();for(let A=0;A<=150;A++){const B=A/150,ie=(B+r*.06)%v/v,N=ie<.22?ie/.22:Math.exp(-(ie-.22)*3.2),D=I+B*k,q=_+M*.68-N*M*.44;A===0?t.moveTo(D,q):t.lineTo(D,q)}t.stroke(),t.setLineDash([4,4]),t.strokeStyle=f,t.lineWidth=1.4,t.beginPath();for(let A=0;A<=150;A++){const B=A/150,ie=(B+r*.06)%v/v,N=ie<.22?ie/.22:Math.exp(-(ie-.22)*3.2),D=I+B*k,q=_+M*(.76+g*.14)-N*M*(.36-g*.15);A===0?t.moveTo(D,q):t.lineTo(D,q)}return t.stroke(),t.setLineDash([]),t.font="500 10px ui-monospace, monospace",t.fillStyle=h,t.fillText(`LEAVITT LAW · P = ${(3.4+n*28).toFixed(1)}d · D = ${(7.2+c*.4).toFixed(2)} Mpc`,I+12,_+18),!0}case"supernova_echoes":{const v=Math.max(.06,1.05-n*.96),g=(l-.5)*i*.45;for(let w=0;w<3;w++){const S=i*(.28+w*.26)*v,x=a+(w-1)*g*.35,k=o+(w-1)*14;t.strokeStyle=w===1?h:f,t.lineWidth=w===1?2.4:1.4,t.globalAlpha=.45+c*.5,t.beginPath(),t.ellipse(x,k,S,S*.86,.2*w,0,me),t.stroke(),t.setLineDash([3,5]),t.beginPath(),t.moveTo(a-i*1.1,k+S*.6),t.quadraticCurveTo(x,k-S*1.1,a+i*1.1,k+S*.6),t.stroke(),t.setLineDash([])}const b=Math.max(0,1-v);t.globalAlpha=1;const y=t.createRadialGradient(a,o,2,a,o,24+b*58);return y.addColorStop(0,"#ffffff"),y.addColorStop(.35,h),y.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=y,t.beginPath(),t.arc(a,o,24+b*58,0,me),t.fill(),!0}case"horizon_seam_stitcher":{const v=(n-.66)*i*.9,g=(l-.52)*i*.52,b=(l-.52)*.35,y=[[-.55,-.32,9],[-.14,.22,13],[.28,-.26,11],[.58,.28,8],[.05,-.04,15]];t.setLineDash([6,4]),t.strokeStyle=c>.78?"#ffffff":p,t.lineWidth=c>.78?2:1.1,t.beginPath(),t.moveTo(a,o-i*.95),t.lineTo(a,o+i*.95),t.stroke(),t.setLineDash([]);const w=(S,x,k,M)=>{t.save(),t.translate(a+S,o+x),t.rotate(k),t.strokeStyle=M,t.lineWidth=1.4,t.strokeRect(-i*.92,-i*.62,i*1.84,i*1.24),y.forEach(([I,_,A])=>{t.beginPath(),t.ellipse(I*i,_*i,A*1.35,A*.72,.4,0,me),t.stroke(),t.fillStyle=M,t.beginPath(),t.arc(I*i,_*i,2.5,0,me),t.fill()}),t.restore()};return t.globalCompositeOperation="lighter",w(-v*.5,-g*.5,-b*.5,"#5ad6ff"),w(v*.5,g*.5,b*.5,"#ffb45a"),t.globalCompositeOperation="source-over",!0}case"parallax_depth":{const v=n*me+r*.7,g=l;t.strokeStyle=p,t.beginPath(),t.moveTo(a-i*1.15,o),t.lineTo(a+i*1.15,o),t.moveTo(a,o-i*.85),t.lineTo(a,o+i*.85),t.stroke(),[{x:-.62,y:-.34,amp:.24,label:"12 pc"},{x:.48,y:-.28,amp:.16,label:"28 pc"},{x:-.36,y:.36,amp:.1,label:"64 pc"},{x:.54,y:.34,amp:.05,label:"180 pc"}].forEach((x,k)=>{const M=a+x.x*i,I=o+x.y*i,_=x.amp*i*(.7+g*.6),A=_*.46;t.strokeStyle=k===0?h:f,t.lineWidth=k===0?1.8:1.1,t.beginPath();for(let N=0;N<=48;N++){const D=N/48*me,q=M+Math.cos(D)*_,j=I+Math.sin(D*2)*A*.65;N===0?t.moveTo(q,j):t.lineTo(q,j)}t.stroke();const B=M+Math.cos(v)*_,ie=I+Math.sin(v*2)*A*.65;t.fillStyle="#fff5e0",t.beginPath(),t.arc(B,ie,3.8,0,me),t.fill(),t.font="500 9.5px ui-monospace, monospace",t.fillStyle=h,t.fillText(x.label,M+_+6,I+3)}),t.setLineDash([5,4]),t.strokeStyle="#ff7280",t.lineWidth=1.6,t.beginPath(),t.moveTo(a-i*.85,o+i*.58),t.lineTo(a+i*.88,o-i*.46),t.stroke(),t.setLineDash([]);const y=(n+r*.08)%1,w=a-i*.85+y*i*1.73,S=o+i*.58-y*i*1.04;return t.fillStyle="#ff7280",t.beginPath(),t.arc(w,S,4.5,0,me),t.fill(),!0}default:return!1}}const Z=Math.PI*2;function X0(s,e){const{c:t,cx:a,cy:o,R:i,t:r,u:n,v:l,lock:c,warm:d,accent:h,accentSoft:p,second:f}=e;switch(s){case"wave_shaper":{const m=2+n*5,u=1+l*5;t.strokeStyle=h,t.lineWidth=1.6,t.beginPath(),t.arc(a,o,i,0,Z),t.stroke(),t.strokeStyle=p,t.lineWidth=1,t.beginPath(),t.arc(a,o,i*1.09,0,Z),t.stroke();for(let v=0;v<72;v++){const g=v/72*Z,b=v%6===0?9:4;t.strokeStyle=v%6===0?h:p,t.beginPath(),t.moveTo(a+Math.cos(g)*i*1.02,o+Math.sin(g)*i*1.02),t.lineTo(a+Math.cos(g)*(i*1.02+b),o+Math.sin(g)*(i*1.02+b)),t.stroke()}for(let v=0;v<2800;v++){const g=v*2.39996%Z,b=Math.sqrt(v/2800)*i*.96,y=Math.cos(g)*b/i,w=Math.sin(g)*b/i,S=Math.cos(m*Math.PI*y)*Math.cos(u*Math.PI*w)-Math.cos(u*Math.PI*y)*Math.cos(m*Math.PI*w),x=Math.exp(-Math.abs(S)*(4.2+c*9.5));x<.22||(t.fillStyle=x>.65?"#fff3d6":x>.44?h:f,t.globalAlpha=Math.min(1,x*1.15),t.fillRect(a+y*i-1.4,o+w*i-1.4,2.9,2.9))}return t.globalAlpha=1,!0}case"light_dispersion":{const m=a-i*1.25;t.strokeStyle=h,t.lineWidth=3,t.beginPath(),t.moveTo(m,o-i*.55),t.lineTo(m,o-10),t.stroke(),t.beginPath(),t.moveTo(m,o+10),t.lineTo(m,o+i*.55),t.stroke();const u=t.createLinearGradient(m-40,o,a-i*.14,o);u.addColorStop(0,"rgba(255,244,218,0.15)"),u.addColorStop(1,"rgba(255,248,230,0.95)"),t.strokeStyle=u,t.lineWidth=5,t.beginPath(),t.moveTo(m-30,o),t.lineTo(a-i*.12,o),t.stroke();const v=(n-.5)*.68;t.save(),t.translate(a-i*.08,o),t.rotate(v),t.fillStyle="rgba(130, 198, 255, 0.16)",t.strokeStyle="#e8f5ff",t.lineWidth=1.8,t.beginPath(),t.moveTo(0,-i*.38),t.lineTo(i*.36,i*.28),t.lineTo(-i*.36,i*.28),t.closePath(),t.fill(),t.stroke(),t.restore();const g=[{col:"#8d5cff",nm:"380nm"},{col:"#3b8aff",nm:"450nm"},{col:"#34e0d8",nm:"500nm"},{col:"#6ce87a",nm:"540nm"},{col:"#ffd25a",nm:"590nm"},{col:"#ff7e3a",nm:"640nm"},{col:"#ff4252",nm:"710nm"}],b=i*1.32;return t.strokeStyle=p,t.lineWidth=1.2,t.beginPath(),t.arc(a,o,b,-.75,.75),t.stroke(),g.forEach((y,w)=>{const S=(w-3)*(.065+l*.085)+v*.85,x=a+Math.cos(S)*b,k=o+Math.sin(S)*b,M=t.createLinearGradient(a+i*.08,o,x,k);M.addColorStop(0,y.col),M.addColorStop(1,"rgba(0,0,0,0.08)"),t.strokeStyle=M,t.lineWidth=11,t.globalAlpha=.68,t.beginPath(),t.moveTo(a+i*.08,o),t.lineTo(x,k),t.stroke(),t.globalAlpha=.92,t.fillStyle=y.col,t.beginPath(),t.arc(x,k,3.2,0,Z),t.fill(),t.font="500 9px ui-monospace, monospace",t.fillText(y.nm,x+8,k+3)}),t.globalAlpha=1,!0}case"spectral_prism":{const m=[{r:i*.36,col:"#78b8ff",label:"He-II 468.6nm"},{r:i*.58,col:"#52e8b4",label:"O-III 500.7nm"},{r:i*.8,col:"#ff6472",label:"H-α 656.3nm"},{r:i*1.02,col:"#ffc966",label:"S-II 671.6nm"}];t.strokeStyle=p;for(let v=0;v<24;v++){const g=v/24*Z;t.beginPath(),t.moveTo(a+Math.cos(g)*i*.24,o+Math.sin(g)*i*.24),t.lineTo(a+Math.cos(g)*i*1.12,o+Math.sin(g)*i*1.12),t.stroke()}m.forEach((v,g)=>{const b=Math.abs(n-(g+.5)/4)<.38?.95:.36;t.strokeStyle=v.col,t.globalAlpha=b,t.lineWidth=4+c*3.5;const y=l*Z+g*.35;t.beginPath(),t.arc(a,o,v.r,y,y+Z*(.64+.3*c)),t.stroke(),t.globalAlpha=.9,t.font="500 10px ui-monospace, monospace",t.fillStyle=v.col,t.fillText(v.label,a+v.r+10,o+(g-1.5)*16)});const u=t.createRadialGradient(a,o,2,a,o,i*.26);return u.addColorStop(0,"#ffffff"),u.addColorStop(.45,f),u.addColorStop(1,"rgba(0,0,0,0)"),t.globalAlpha=1,t.fillStyle=u,t.beginPath(),t.arc(a,o,i*.26,0,Z),t.fill(),!0}case"michelson_fringe":{const m=(n-.66)*i*.55,u=(l-.52)*i*.45;for(let v=1;v<=28;v++){const g=v/28*i*1.12;t.strokeStyle=h,t.globalAlpha=.32+.48*c,t.lineWidth=1.25,t.beginPath(),t.arc(a-m,o-u,g,0,Z),t.stroke(),t.strokeStyle=f,t.beginPath(),t.arc(a+m,o+u,g,0,Z),t.stroke()}if(t.globalAlpha=1,c>.45){const v=t.createRadialGradient(a,o,2,a,o,i*.32*c);v.addColorStop(0,"rgba(255,252,238,0.82)"),v.addColorStop(.45,"rgba(244,189,120,0.34)"),v.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=v,t.beginPath(),t.arc(a,o,i*.32*c,0,Z),t.fill()}return!0}case"polarization_filter":{const m=Math.pow(Math.cos((n-.66)*Math.PI),2);t.strokeStyle=p,t.lineWidth=1.4,t.beginPath(),t.arc(a,o,i*1.08,0,Z),t.stroke();const u=n*Math.PI;t.strokeStyle=h,t.setLineDash([6,4]),t.beginPath(),t.moveTo(a-Math.cos(u)*i*1.12,o-Math.sin(u)*i*1.12),t.lineTo(a+Math.cos(u)*i*1.12,o+Math.sin(u)*i*1.12),t.stroke(),t.setLineDash([]);for(let v=0;v<20;v++){const g=i*(.14+v*.048),b=Math.max(.18,(1-m)*.65);t.strokeStyle=`hsla(${(v*26+l*220+r*20)%360}, 86%, 66%, ${b.toFixed(3)})`,t.lineWidth=5.5,t.beginPath(),t.ellipse(a,o,g,g*(.62+.28*Math.sin(v*.5+r)),u,0,Z),t.stroke()}for(let v=0;v<7;v++){const g=v*.92+.35,b=a+Math.cos(g)*i*(.28+v%3*.24),y=o+Math.sin(g)*i*(.32+(v+1)%2*.26),w=t.createRadialGradient(b,y,1,b,y,16);w.addColorStop(0,`rgba(255,248,225,${(.15+m*.85).toFixed(2)})`),w.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=w,t.beginPath(),t.arc(b,y,16,0,Z),t.fill()}return!0}case"lens_focus":{const m=t.createRadialGradient(a,o,i*.15,a,o,i*.95);m.addColorStop(0,d>.38?"rgba(244,189,120,0.22)":"rgba(116,216,255,0.22)"),m.addColorStop(.55,"rgba(139,233,192,0.08)"),m.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=m,t.beginPath(),t.arc(a,o,i*.95,0,Z),t.fill();for(let u=1;u<=8;u++){const v=u/8*i*1.12;t.strokeStyle=u===4?"#fff3d6":u%2===0?h:f,t.globalAlpha=.28+c*.62,t.lineWidth=u===4?2.6:1.1,t.beginPath();for(let g=0;g<=Z+.05;g+=.07){const b=(1-c)*32*Math.cos(2*g+n*Z),y=v+b,w=a+Math.cos(g)*y,S=o+Math.sin(g)*y;g===0?t.moveTo(w,S):t.lineTo(w,S)}t.stroke()}t.globalAlpha=.78,t.strokeStyle=h,t.lineWidth=1.2;for(let u=0;u<28;u++){const v=u/28*Z,g=i*.78,b=a+Math.cos(v)*g,y=o+Math.sin(v)*g,w=v+Math.PI*.5+(1-c)*.55*Math.sin(v*2+n*Z);t.beginPath(),t.moveTo(b-Math.cos(w)*10,y-Math.sin(w)*10),t.lineTo(b+Math.cos(w)*10,y+Math.sin(w)*10),t.stroke()}return t.globalAlpha=1,!0}case"gravity_slingshot":{const m=t.createRadialGradient(a,o,8,a,o,i*1.05);m.addColorStop(0,d>.38?"rgba(244,175,92,0.34)":"rgba(116,216,255,0.32)"),m.addColorStop(.5,"rgba(72,118,196,0.10)"),m.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=m,t.beginPath(),t.arc(a,o,i*1.05,0,Z),t.fill(),t.strokeStyle=p;for(let y=1;y<=5;y++)t.beginPath(),t.arc(a,o,y/5*i,0,Z),t.stroke();t.fillStyle="#fff3d6",t.beginPath(),t.arc(a,o,13,0,Z),t.fill();const u=y=>[a-i*1.25+y*i*2.5,o+(n-.5)*i*.85-Math.exp(-Math.pow((y-.5)*3.1,2))*(i*(.88-l*.62))];t.strokeStyle=c>.7?"#8be9c0":h,t.lineWidth=2.4,t.beginPath();for(let y=0;y<=84;y++){const[w,S]=u(y/84);y===0?t.moveTo(w,S):t.lineTo(w,S)}t.stroke();const v=r*.24%1,[g,b]=u(v);return t.fillStyle="#ffffff",t.beginPath(),t.arc(g,b,5,0,Z),t.fill(),t.strokeStyle="#8be9c0",t.lineWidth=2.6,t.beginPath(),t.arc(a+i*1.08,o-i*.14,18,0,Z),t.stroke(),!0}case"exoplanet_transit":{const m=o-i*.66,u=i*.34,v=t.createRadialGradient(a-8,m-8,4,a,m,u);v.addColorStop(0,"#fff7de"),v.addColorStop(.65,d>.38?"#f2a44c":"#7ec8ff"),v.addColorStop(1,d>.38?"#8c3416":"#1b4a78"),t.fillStyle=v,t.beginPath(),t.arc(a,m,u,0,Z),t.fill();const g=.22+n*.34,b=.18+l*.52,y=r*.22%1,w=a+(y-.5)*i*2.1,S=6+l*12;t.fillStyle="#04060d",t.strokeStyle=f,t.lineWidth=1.4,t.beginPath(),t.arc(w,m+4,S,0,Z),t.fill(),t.stroke();const x=i*2.6,k=i*.88,M=a-x*.5,I=o+i*.02;t.strokeStyle=p,t.strokeRect(M,I,x,k),t.strokeStyle=h,t.lineWidth=2.2,t.beginPath();for(let _=0;_<=180;_++){const A=_/180,B=(A+r*.04)%g/g,ie=Math.abs(B-.5)<.12?b*Math.cos((B-.5)/.12*Math.PI*.5):0,N=M+A*x,D=I+k*.22+ie*k*.62;_===0?t.moveTo(N,D):t.lineTo(N,D)}return t.stroke(),!0}case"binary_mass_scale":{const m=.35+l*.55,u=a-i*.44*(1-m*.45),v=a+i*.44*(.55+m*.45);for(let y=0;y<5;y++){t.strokeStyle=y===2?f:p,t.lineWidth=y===2?1.5:.9;const w=i*(.28+y*.12),S=i*(.22+y*.11);t.beginPath(),t.ellipse(u,o,w,w*.78,0,0,Z),t.stroke(),t.beginPath(),t.ellipse(v,o,S,S*.78,0,0,Z),t.stroke()}const g=[[(u+v)*.5,o,"L1"],[a,o-i*.72,"L4"],[a,o+i*.72,"L5"]];t.font="500 9.5px ui-monospace, monospace",g.forEach(([y,w,S])=>{t.strokeStyle="#8be9c0",t.beginPath(),t.arc(y,w,4.5,0,Z),t.stroke(),t.fillStyle="#8be9c0",t.fillText(S,y+8,w+3)});const b=(n-l)*.42;return t.save(),t.translate(a,o),t.rotate(b),t.strokeStyle=h,t.lineWidth=3,t.beginPath(),t.moveTo(-i*.95,0),t.lineTo(i*.95,0),t.stroke(),t.fillStyle=h,t.beginPath(),t.arc(-i*(.35+n*.45),0,14+l*10,0,Z),t.fill(),t.fillStyle=f,t.beginPath(),t.arc(i*(.35+(1-n)*.45),0,20-l*9,0,Z),t.fill(),t.restore(),t.strokeStyle="#fff3d6",t.lineWidth=1.6,t.beginPath(),t.moveTo(a,o+8),t.lineTo(a-16,o+42),t.lineTo(a+16,o+42),t.closePath(),t.stroke(),!0}case"einstein_cross":{const m=a-i*.98;t.strokeStyle=p,t.beginPath(),t.arc(m,o,i*.48,0,Z),t.stroke(),t.fillStyle="rgba(244,189,120,0.22)",t.beginPath(),t.arc(m,o,i*.14,0,Z),t.fill();const u=[0,.18,.34,.54],v=[0,Math.PI*.5,Math.PI,Math.PI*1.5];return["IMG A · 0.0d","IMG B · +11.4d","IMG C · +18.7d","IMG D · +31.2d"].forEach((b,y)=>{const w=y===0?0:(n-.66)*.4+u[y]*(1-c),S=Math.exp(-Math.pow(((-w-r*.08)*3%1+1)%1-.5,2)*38),x=m+Math.cos(v[y])*i*.38,k=o+Math.sin(v[y])*i*.38;t.fillStyle=y===0?h:f,t.beginPath(),t.arc(x,k,4.5+S*7.5,0,Z),t.fill();const M=o-i*.78+y*(i*.52),I=a-i*.28,_=i*1.65;t.strokeStyle=p,t.strokeRect(I,M-20,_,40),t.fillStyle=h,t.font="500 9.5px ui-monospace, monospace",t.fillText(b,I+8,M-6),t.strokeStyle=y===0?h:f,t.lineWidth=1.8,t.beginPath();for(let A=0;A<=90;A++){const B=A/90,ie=B-w-r*.05,N=Math.exp(-Math.pow((ie*3%1+1)%1-.5,2)*48),D=I+B*_,q=M+11-N*22;A===0?t.moveTo(D,q):t.lineTo(D,q)}t.stroke()}),!0}case"pulsar_echo":{t.strokeStyle=p;for(let u=1;u<=4;u++)t.beginPath(),t.arc(a,o,u/4*i,0,Z),t.stroke();const m=(r*(1.2+l*1.6)+n*Z)%Z;for(let u=0;u<28;u++){const v=m-u*.045;t.strokeStyle=d>.38?`rgba(244,189,120,${(1-u/28)*.52})`:`rgba(116,238,210,${(1-u/28)*.56})`,t.lineWidth=2.2,t.beginPath(),t.moveTo(a,o),t.lineTo(a+Math.cos(v)*i,o+Math.sin(v)*i),t.stroke()}return t.fillStyle="#8be9c0",t.beginPath(),t.arc(a+Math.cos(1.1)*i*.78,o+Math.sin(1.1)*i*.78,8.5,0,Z),t.fill(),!0}case"multiband_loupe":{const m=i*(.84+l*.24),u=n*Z;return[{bg:"rgba(84, 126, 212, 0.26)",title:"OPTICAL 550nm · DUST"},{bg:"rgba(235, 134, 62, 0.26)",title:"NEAR-IR 2.1µm · PROTOSTARS"},{bg:"rgba(82, 224, 198, 0.24)",title:"X-RAY 4 keV · JET CORE"}].forEach((g,b)=>{const y=u+b*Z/3,w=y+Z/3;if(t.save(),t.beginPath(),t.moveTo(a,o),t.arc(a,o,m,y,w),t.closePath(),t.fillStyle=g.bg,t.fill(),t.clip(),b===0)for(let x=0;x<6;x++)t.fillStyle="rgba(145, 186, 255, 0.24)",t.beginPath(),t.arc(a+Math.cos(x*1.1)*m*.45,o+Math.sin(x*1.1)*m*.45,m*.28,0,Z),t.fill();else if(b===1)for(let x=0;x<14;x++){const k=a+Math.cos(x*2.1)*m*(.2+x%4*.17),M=o+Math.sin(x*2.1)*m*(.2+x%3*.2);t.fillStyle="#ffd27a",t.beginPath(),t.arc(k,M,3.5+x%3,0,Z),t.fill()}else t.strokeStyle="#98ffe6",t.lineWidth=5,t.beginPath(),t.moveTo(a-m*.7,o-m*.45),t.lineTo(a+m*.7,o+m*.45),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.arc(a,o,12,0,Z),t.fill();t.restore(),t.strokeStyle=h,t.lineWidth=1.6,t.beginPath(),t.moveTo(a,o),t.arc(a,o,m,y,w),t.closePath(),t.stroke();const S=(y+w)*.5;t.fillStyle="#fff6e4",t.font="600 9.5px ui-monospace, monospace",t.textAlign="center",t.fillText(g.title,a+Math.cos(S)*m*.62,o+Math.sin(S)*m*.62)}),t.textAlign="left",!0}default:return!1}}const js=Math.PI*2,Lr={wave_shaper:"CHLADNI NODAL LAW · cos(nπx)cos(mπy) − cos(mπx)cos(nπy) = 0",light_dispersion:"CAUCHY DISPERSION · n(λ) = A + B / λ²",spectral_prism:"DOPPLER REDSHIFT · 1 + z = λ_obs / λ_emit",michelson_fringe:"INTERFEROMETRIC PATH · ΔL = m · λ / 2",polarization_filter:"MALUS EXTINCTION · I(θ) = I₀ · cos²(θ)",lens_focus:"EINSTEIN RADIUS · θ_E = √(4GM / c² · D_LS / (D_L D_S))",gravity_slingshot:"VIS-VIVA EQUATION · v² = μ (2/r − 1/a)",exoplanet_transit:"TRANSIT DEPTH · ΔF / F ≈ (R_p / R_★)²",binary_mass_scale:"BARYCENTER BALANCE · M₁ r₁ = M₂ r₂",einstein_cross:"REFSDAL TIME DELAY · Δt = (1 + z_L) / c · D_Δt · Δφ",pulsar_echo:"DIPOLE SPIN-DOWN · P · Ṗ = 8π² B² R⁶ / (3 I c³)",constellation_recall:"CELESTIAL ASTROMETRY · cos θ = sin δ₁ sin δ₂ + cos δ₁ cos δ₂ cos Δα",blink_spotter:"PROPER MOTION · μ² = (μα cos δ)² + μδ²",radio_triangulation:"VLBI FRINGE PHASE · Φ = (2π / λ) · B⃗ · ŝ",coronagraph_mask:"LYOT AIRY NULL · I(θ) = I₀ [2 J₁(x) / x]²",exposure_stacker:"PHOTON STACK SNR · SNR_N = √N · SNR₁ (σ-clipped)",cepheid_ladder:"LEAVITT PERIOD-LUMINOSITY · M_V = −2.81 log₁₀(P) − 1.43",supernova_echoes:"PARABOLIC LIGHT ECHO · ρ² = 2 c t · z + (c t)²",horizon_seam_stitcher:"93-BLY ENCLOSURE PARITY · Ψ(r⃗, t) ≡ Ψ(−r⃗, t + Δτ)",multiband_loupe:"WIEN THERMAL BANDS · λ_max · T = 2.898 × 10⁻³ m·K",parallax_depth:"TRIGONOMETRIC PARALLAX · d (pc) = 1 / p (arcsec)"};function Z0(s,e,t,a,o){s.save();for(let i=0;i<64;i++){const r=(i*197.3+41)%1e3/1e3*e,n=(i*353.7+89)%1e3/1e3*t,l=.25+.55*(.5+.5*Math.sin(a*(.9+i%5*.35)+i*2.1));s.fillStyle=i%3===0?o>.38?`rgba(255, 224, 178, ${l.toFixed(2)})`:`rgba(182, 232, 255, ${l.toFixed(2)})`:`rgba(210, 228, 255, ${(l*.72).toFixed(2)})`;const c=i%7===0?1.7:1.05;s.beginPath(),s.arc(r,n,c,0,js),s.fill()}s.restore()}function K0(s,e,t,a,o,i,r,n,l,c,d,h,p){const f=Lr[i]??"ZEISS OPTICAL PLATE";if(s.save(),s.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",s.fillStyle="rgba(186, 214, 240, 0.72)",s.fillText(f,24,o-84),s.fillStyle=p>.78?"#8be9c0":d,s.fillText(`CALIBRATION LOCK ${Math.round(p*100)}%`,24,o-68),s.restore(),!l||a<640)return;const m=(r*.5+.5)*a,u=(n*.5+.5)*o,v=74,g=2.05;s.save(),s.beginPath(),s.arc(m,u,v,0,js),s.clip();const b=v*2/g*t,y=v*2/g*t,w=Math.max(0,Math.min(e.width-b,m*t-b*.5)),S=Math.max(0,Math.min(e.height-y,u*t-y*.5));s.drawImage(e,w,S,b,y,m-v,u-v,v*2,v*2);const x=s.createRadialGradient(m-v*.28,u-v*.28,6,m,u,v);x.addColorStop(0,"rgba(255, 255, 255, 0.08)"),x.addColorStop(.78,"rgba(130, 210, 255, 0.04)"),x.addColorStop(1,"rgba(142, 226, 255, 0.24)"),s.fillStyle=x,s.fillRect(m-v,u-v,v*2,v*2),s.strokeStyle="rgba(244, 189, 120, 0.45)",s.lineWidth=.85,s.beginPath(),s.moveTo(m-14,u),s.lineTo(m-4,u),s.moveTo(m+4,u),s.lineTo(m+14,u),s.moveTo(m,u-14),s.lineTo(m,u-4),s.moveTo(m,u+4),s.lineTo(m,u+14),s.stroke(),s.restore(),s.save(),s.strokeStyle=d,s.lineWidth=1.8,s.beginPath(),s.arc(m,u,v,0,js),s.stroke(),s.strokeStyle=h,s.lineWidth=.8,s.beginPath(),s.arc(m,u,v+6,0,js),s.stroke();for(let k=0;k<36;k++){const M=k/36*js+c*.14,I=k%9===0?7:3.5;s.strokeStyle=k%9===0?d:"rgba(154, 218, 250, 0.55)",s.beginPath(),s.moveTo(m+Math.cos(M)*(v+1),u+Math.sin(M)*(v+1)),s.lineTo(m+Math.cos(M)*(v+1+I),u+Math.sin(M)*(v+1+I)),s.stroke()}s.restore()}const zt=Math.PI*2,Q0=.86,J0=.72,ed=5,Ti=.78,td=3.5,Ai=["I","II","III","IV","V"],bo=s=>Number.isFinite(s)?Math.max(0,Math.min(1,s)):0;function Bo(s,e,t,a,o){if(!a.active&&!a.failed&&a.burst01<=.01)return;const i=bo((o-.18)/.72),r="#8be9c0",n="#ff7c7c",l=i>.38?"#f4bd78":"#8ee2ff",c=i>.38?"244, 189, 120":"142, 226, 255",d=e*.5,h=t*.49,p=Math.min(e,t)*.34,f=(u,v,g,b,y,w=0,S=zt)=>{s.strokeStyle=b,s.lineWidth=y,s.beginPath(),s.arc(u,v,g,w,S),s.stroke()},m=(u,v,g,b,y,w,S,x=1.3)=>{s.fillStyle=y,s.fillRect(u,v,g,b),s.strokeStyle=w,s.lineWidth=x,s.strokeRect(u,v,g,b),s.fillStyle=w,s.fillText(S,u+g*.5,v+b*.65)};if(s.save(),s.textAlign="center",a.mode==="drift_pursuit"&&a.active){const u=p*.94,v=Math.PI*.78,g=Math.PI*1.44;s.lineCap="round",f(d,h,u,`rgba(${c}, 0.22)`,5,v,v+g),f(d,h,u,a.lastLock01>=.72?r:a.lastLock01<.54?n:l,5.5,v,v+g*a.progress01),s.font="600 10.5px ui-monospace, monospace",s.fillStyle=l,s.fillText(`STABILITY ${Math.round(a.progress01*100)}% · GRADE ${a.grade}`,d,h+u+18);const b=e-84,y=t-144,w=34,S=Math.atan2(a.driftVy,a.driftVx),x=8+a.driftSpeed01*(w-11),k=b+Math.cos(S)*x,M=y+Math.sin(S)*x;s.fillStyle="rgba(4, 9, 17, 0.72)",s.beginPath(),s.arc(b,y,w,0,zt),s.fill(),f(b,y,w,`rgba(${c}, 0.45)`,1.2),s.strokeStyle=`rgba(${c}, 0.22)`,s.lineWidth=.8,s.beginPath(),s.moveTo(b-w+6,y),s.lineTo(b+w-6,y),s.moveTo(b,y-w+6),s.lineTo(b,y+w-6),s.stroke(),s.strokeStyle=r,s.lineWidth=2,s.beginPath(),s.moveTo(b,y),s.lineTo(k,M),s.stroke(),s.fillStyle=r,s.beginPath(),s.arc(k,M,3,0,zt),s.fill(),s.fillStyle=`rgba(${c}, 0.85)`,s.font="600 9px ui-monospace, monospace",s.fillText(`DRIFT ${Math.round(a.driftSpeed01*100)}%`,b,y+w+13)}else if(a.mode==="pulse_rhythm"&&a.active){const u=p*.56,v=a.pulseWindowOpen&&a.lastLock01>=J0;if(f(d,h,u,v?"rgba(139, 233, 192, 0.22)":`rgba(${c}, 0.14)`,p*.16),f(d,h,u,v?r:l,v?2.4:1.4),!a.completed){const b=Math.max(8,p*(1.38-a.pulsePhase01*.94));f(d,h,b,a.pulseWindowOpen?r:`rgba(${c}, ${(.35+a.pulsePhase01*.6).toFixed(2)})`,a.pulseWindowOpen?3.2:2)}s.font="700 11px ui-monospace, monospace",s.fillStyle=a.combo>=3?r:l;const g=Math.round(a.progress01*4);s.fillText(`SYZYGY ${g}/4 · ×${Math.max(1,a.combo)} · ${a.score} PTS`,d,h-u-22);for(let b=0;b<4;b++)s.fillStyle=b<g?r:`rgba(${c}, 0.25)`,s.beginPath(),s.arc(d+(b-1.5)*14,h-u-11,3.2,0,zt),s.fill();a.pulseWindowOpen&&m(d-84,h+u+14,168,24,v?"rgba(12, 34, 28, 0.88)":"rgba(28, 18, 10, 0.84)",v?r:l,v?"PRESS SPACE · CAPTURE":"ALIGN ≥72% · WINDOW OPEN",1.4)}else if(a.mode==="three_pass"&&a.active)f(d,h,p*.86,`rgba(${c}, 0.2)`,3),f(d,h,p*.86,a.lastLock01>=Q0?r:l,3.5,-Math.PI*.5,-Math.PI*.5+zt*a.progress01),s.font="600 10.5px ui-monospace, monospace",s.fillStyle=l,s.fillText(a.completed?`3-PASS LOCKED · GRADE ${a.grade}`:`PASS ${a.passIndex}/${a.passCount} · ${Math.round(a.progress01*100)}%`,d,h+p*.86+18);else if(a.mode==="harmonic_cascade"&&a.active){const u=p*.84,v=a.harmonicLocked,g=a.passIndex-1;f(d,h,u,`rgba(${c}, 0.16)`,2.5),f(d,h,u,a.lastLock01>=Ti?r:l,3.6,-Math.PI*.5,-Math.PI*.5+zt*a.progress01);const b=h-u-22;s.font="700 10px ui-monospace, monospace";for(let M=0;M<ed;M++){const I=d+(M-2)*34,_=M<v,A=M===g&&!a.completed;s.fillStyle=_?"rgba(139, 233, 192, 0.26)":A?`rgba(${c}, 0.2)`:"rgba(6, 12, 22, 0.65)",s.beginPath(),s.arc(I,b,11,0,zt),s.fill(),f(I,b,11,_?r:A?l:`rgba(${c}, 0.3)`,A?2:1.1),A&&a.progress01>.01&&f(I,b,13.5,r,1.8,-Math.PI*.5,-Math.PI*.5+zt*a.progress01),s.fillStyle=_?r:A?"#fff7e8":`rgba(${c}, 0.55)`,s.fillText(Ai[M],I,b+3.5)}const y=Math.min(e*.52,p*2.1),w=d-y*.5,S=h+u+18,x=Math.max(1,a.passIndex),k=4+a.lastLock01*13;for(let M=0;M<2;M++){s.strokeStyle=M===0?a.lastLock01>=Ti?r:l:`rgba(${c}, 0.36)`,s.lineWidth=M===0?1.9:1.1,s.beginPath();for(let I=0;I<=56;I++){const _=I/56,A=Math.sin(_*Math.PI*(x+M)+a.harmonicPhase*(M===0?1:-.7))*k*Math.sin(_*Math.PI)*(M===0?1:.65);I===0?s.moveTo(w+_*y,S+A):s.lineTo(w+_*y,S+A)}s.stroke()}s.font="700 10.5px ui-monospace, monospace",s.fillStyle=a.completed?r:l,s.fillText(a.completed?`HARMONIC CASCADE · ×${a.combo} · ${a.score} PTS · GRADE ${a.grade}`:`OVERTONE ${Ai[g]} · ×${Math.max(1,a.combo)} · ${a.score} PTS`,d,S+24)}else if(a.mode==="anomaly_bleed_rush"&&(a.active||a.failed)){const u=p*.88,v=a.suppressSec>0,g=a.timeLeftSec<6&&!a.completed;f(d,h,u,`rgba(${c}, 0.18)`,3.5),f(d,h,u,v?r:a.bleed01>.6?n:l,4.5,-Math.PI*.5,-Math.PI*.5+zt*a.progress01),!v&&a.bleed01>.25&&!a.completed&&(s.setLineDash([7,9]),f(d,h,u+7,`rgba(255, 118, 146, ${(a.bleed01*.72).toFixed(2)})`,1.8,a.bleed01*4,a.bleed01*4+Math.PI*1.45),s.setLineDash([])),s.font="700 12px ui-monospace, monospace",s.fillStyle=a.completed?r:g||a.failed?n:l,s.fillText(a.completed?`BLEED CONTAINED · GRADE ${a.grade} · ${a.score} PTS`:`SHIFT-5 SURGE · T-${a.timeLeftSec.toFixed(1)}s · ${Math.round(a.progress01*100)}%`,d,h-u-16);const b=Math.min(220,e*.44),y=8,w=d-b*.5,S=h+u+10;s.fillStyle="rgba(8, 12, 22, 0.82)",s.fillRect(w,S,b,y),s.fillStyle=v?r:a.bleed01>.55?n:l,s.fillRect(w,S,b*bo(v?a.suppressSec/td:a.bleed01),y),s.strokeStyle=`rgba(${c}, 0.45)`,s.lineWidth=1,s.strokeRect(w,S,b,y),s.font="600 9.5px ui-monospace, monospace",s.fillStyle=v?r:`rgba(${c}, 0.9)`,s.fillText(v?`BLEED SUPPRESSED · ${a.suppressSec.toFixed(1)}s`:`MEMORY-DREAM BLEED ${Math.round(a.bleed01*100)}%`,d,S+20);const x=a.counterReady;m(d-108,S+27,216,22,a.failed?"rgba(42, 12, 16, 0.9)":x?"rgba(12, 34, 28, 0.88)":v?"rgba(14, 30, 42, 0.86)":"rgba(12, 16, 26, 0.78)",a.failed?n:x?r:v?"#8ee2ff":`rgba(${c}, 0.55)`,a.failed?"BLEED OVERFLOW · REPLAY TO RETRY":x?"[SPACE] ZEISS COUNTER-PULSE · READY":v?`COUNTER-PULSE ACTIVE · ${a.suppressSec.toFixed(1)}s`:"COUNTER-PULSE RECHARGING…",x?1.5:1)}if(a.burst01>.01){const u=p*(.58+(1-a.burst01)*.82);f(d,h,u,`rgba(${c}, ${(a.burst01*.92).toFixed(2)})`,1.5+a.burst01*3.5),f(d,h,u*.9,`rgba(255, 240, 210, ${(a.burst01*.55).toFixed(2)})`,1)}s.restore()}const xa=[{id:"obsidian",label:"Obsidian Darkroom",bg0:"#101522",bg1:"#03050a",grid:"rgba(160, 200, 235, 0.08)",accent:"#f4bd78",second:"#78e6c8"},{id:"palomar",label:"Palomar Prussian",bg0:"#0a2042",bg1:"#030a18",grid:"rgba(130, 212, 255, 0.12)",accent:"#9ae2ff",second:"#e8f6ff"},{id:"parchment",label:"Bronze Folio",bg0:"#1d140c",bg1:"#090604",grid:"rgba(244, 189, 120, 0.11)",accent:"#ffcb80",second:"#e08e52"},{id:"solaris",label:"Solaris Opal",bg0:"#0b1c24",bg1:"#04090f",grid:"rgba(114, 238, 212, 0.11)",accent:"#62f0d4",second:"#e298ff"},{id:"chiaroscuro",label:"Candle Chiaroscuro",bg0:"#1b1116",bg1:"#050307",grid:"rgba(242, 178, 108, 0.09)",accent:"#f6b96d",second:"#d7849c"},{id:"sophon_cyan",label:"Unfolded Circuit",bg0:"#06182c",bg1:"#020710",grid:"rgba(72, 224, 255, 0.14)",accent:"#4ce8ff",second:"#f4c474"}];class sd{constructor(e,t,a){this.host=e,this.onLockChange=t,this.onDialDrag=a,this.canvas=document.createElement("canvas"),Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block",cursor:"crosshair"}),this.ctx=this.canvas.getContext("2d"),this.host.appendChild(this.canvas),this.themeBtn=document.createElement("button"),this.themeBtn.type="button",this.themeBtn.className="mgs-choice-btn",this.themeBtn.style.cssText="position:absolute;right:22px;top:94px;z-index:5;font-size:10px;padding:4px 8px",this.themeBtn.textContent=`🎨 Plate: ${xa[0].label}`,this.themeBtn.title="Cycle 6 archival 2D illustration paper/ink themes",this.themeBtn.onclick=()=>{this.themeIdx=(this.themeIdx+1)%xa.length,this.themeBtn.textContent=`🎨 Plate: ${xa[this.themeIdx].label}`},this.host.appendChild(this.themeBtn),this.onResizeBound=()=>this.resize(),this.onDownBound=o=>{const i=this.canvas.getBoundingClientRect();i.width<=0||i.height<=0||(this.dragging=!0,this.lastDragX=o.clientX,this.lastDragY=o.clientY,this.rippleX=(o.clientX-i.left)/i.width,this.rippleY=(o.clientY-i.top)/i.height,this.rippleAge=0,this.canvas.setPointerCapture?.(o.pointerId))},this.onPointerBound=o=>{const i=this.canvas.getBoundingClientRect();if(!(i.width<=0||i.height<=0)&&(this.pointerInside=!0,this.pointerX=(o.clientX-i.left)/i.width*2-1,this.pointerY=(o.clientY-i.top)/i.height*2-1,this.dragging&&this.onDialDrag)){const r=o.clientX-this.lastDragX,n=o.clientY-this.lastDragY;this.lastDragX=o.clientX,this.lastDragY=o.clientY,this.onDialDrag(r*.0026,-n*.0026)}},this.onUpBound=()=>{this.dragging=!1},this.onLeaveBound=()=>{this.pointerInside=!1,this.dragging=!1},this.canvas.addEventListener("pointerdown",this.onDownBound),this.canvas.addEventListener("pointermove",this.onPointerBound),window.addEventListener("pointerup",this.onUpBound),this.canvas.addEventListener("pointerleave",this.onLeaveBound),window.addEventListener("resize",this.onResizeBound),this.resize()}canvas;ctx;minigameId="wave_shaper";tune01=.35;tuneB01=.55;warmth01=.85;gameplaySnap=null;pointerX=0;pointerY=0;pointerInside=!1;dragging=!1;lastDragX=0;lastDragY=0;rippleX=.5;rippleY=.5;rippleAge=1;themeIdx=0;themeBtn;elapsed=0;lastMs=0;rafId=0;active=!1;disposed=!1;onLockChange;onDialDrag;onResizeBound;onDownBound;onPointerBound;onUpBound;onLeaveBound;setInstrument(e){this.minigameId=e}setParams(e,t,a){this.tune01=e,this.tuneB01=t,this.warmth01=a}setGameplaySnapshot(e){this.gameplaySnap=e}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const e=Math.max(1,this.host.clientWidth||1280),t=Math.max(1,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(e*a),this.canvas.height=Math.round(t*a)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.06,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const a=Math.min(window.devicePixelRatio||1,2),o=this.canvas.width/a,i=this.canvas.height/a,r=this.ctx;r.setTransform(a,0,0,a,0,0);const n=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),l=xa[this.themeIdx],c=this.themeIdx===0?n>.38?"#f4bd78":"#8ee2ff":l.accent,d=n>.38?"rgba(244, 189, 120, 0.28)":"rgba(142, 226, 255, 0.28)",h=this.themeIdx===0?n>.38?"#78e6c8":"#b2a8ff":l.second,p=r.createRadialGradient(o*.5,i*.5,20,o*.5,i*.5,Math.max(o,i)*.65);p.addColorStop(0,this.themeIdx===0?n>.38?"#101522":"#091322":l.bg0),p.addColorStop(1,l.bg1),r.fillStyle=p,r.fillRect(0,0,o,i),Z0(r,o,i,this.elapsed,n),r.strokeStyle=l.grid,r.lineWidth=1;for(let b=80;b<o;b+=80)r.beginPath(),r.moveTo(b,0),r.lineTo(b,i),r.stroke();for(let b=80;b<i;b+=80)r.beginPath(),r.moveTo(0,b),r.lineTo(o,b),r.stroke();this.rippleAge<1&&(this.rippleAge=Math.min(1,this.rippleAge+t*2.4));const f=o*.5,m=i*.5,u=Math.min(o,i)*.33,v=Math.max(0,1-Math.hypot(this.tune01-.66,this.tuneB01-.52)*1.9),g={c:r,cx:f,cy:m,R:u,t:this.elapsed,u:this.tune01,v:this.tuneB01,lock:v,warm:n,accent:c,accentSoft:d,second:h,pointerX:this.pointerX,pointerY:this.pointerY};r.save(),X0(this.minigameId,g)||Y0(this.minigameId,g),r.restore(),K0(r,this.canvas,a,o,i,this.minigameId,this.pointerX,this.pointerY,this.pointerInside&&!this.dragging,this.elapsed,c,h,v),this.rippleAge<1&&(r.save(),r.strokeStyle=c,r.globalAlpha=(1-this.rippleAge)*.72,r.lineWidth=1.6,r.beginPath(),r.arc(this.rippleX*o,this.rippleY*i,10+this.rippleAge*44,0,Math.PI*2),r.stroke(),r.restore()),this.gameplaySnap&&Bo(r,o,i,this.gameplaySnap,this.warmth01),this.onLockChange?.(v)};dispose(){this.disposed=!0,this.setActive(!1),this.canvas.removeEventListener("pointerdown",this.onDownBound),this.canvas.removeEventListener("pointermove",this.onPointerBound),window.removeEventListener("pointerup",this.onUpBound),this.canvas.removeEventListener("pointerleave",this.onLeaveBound),window.removeEventListener("resize",this.onResizeBound),this.themeBtn.remove(),this.canvas.remove()}}const{attach:ks,additive:Oo,casting:ad,ring:Xs,vernier:od}=ia,{PI:_t,sin:Ot,cos:ms,exp:Dr}=Math,be=_t/2,ke=(s,e=0,t=0,a=0)=>ks(s,new H,e,t,a),zi=`
  uniform float A,B,T,L,C;
  varying vec2 st;
  varying vec3 P,N,V;
  const float pi=3.14159265;
  vec3 hue(){return mix(vec3(1.,.51,.135),vec3(.13,.64,1.),C);}
  vec3 spectrum(float x){return .54+.46*cos(6.283*(vec3(.0,.68,.34)+x));}
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
`;function Bs(){const s=new H,e=Ko(),t=[],a={A:{value:0},B:{value:0},T:{value:0},L:{value:0},C:{value:0}};function o(v,g="",b=!1){return new Oe({...b?{toneMapped:!1}:Oo,side:mt,forceSinglePass:!0,uniforms:a,vertexShader:`${zi} void main(){
        st=uv; P=position; N=normalMatrix*normal;
        float x=uv.x,y=uv.y,d=2.*y-1.;
        ${g}
        vec4 mv=modelViewMatrix*vec4(P,1.); V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${zi}
        float rule(float w){
          float dx=max(.0001,fwidth(w));
          return (1.-smoothstep(.07,1.,abs(fract(w+.5)-.5)/dx))*(1.-smoothstep(.38,.85,dx));
        }
        void main(){
        vec3 h=hue(),n=unit(N),v=unit(V);
        float x=st.x,y=st.y,d=2.*y-1.,rim=1.-min(1.,abs(dot(n,v)));
        ${v}
      }`})}function i(v,g,b){return ks(v,new U(g,b))}function r(v,g,b,y,w,S=!1){const x=i(v,new W(1,1,g,b),o(w,y,S));return x.frustumCulled=!1,x}function n(v){return o(`vec3 r=reflect(-v,n);
      float bands=pow(abs(dot(unit(vec3(P.xy,0.)),vec3(.85,.526,0.))),9.);
      float key=line(r.y-.54+.31*r.x,8.)+.77*line(r.x+.79,17.);
      float grain=.92+.08*sin(521.*length(P.xy)+17.*P.z);
      vec3 alloy=mix(vec3(.94,.59,.26),vec3(.62,.78,.97),C);
      vec3 base=${v?"vec3(.09,.13,.18)":"alloy"};
      gl_FragColor=vec4(grain*(base*(.19+.23*(1.-rim)+.89*bands+key)+.44*key*key+.21*rim*rim*alloy),1.);`,"",!0)}const l=n(!1),c=n(!0),d=o(`vec3 r=reflect(-v,n),q=refract(-v,faceforward(n,-v,n),.656);
    float shine=line(r.y+.35*r.x-.47,19.)+.64*line(r.x+.66,26.);
    float path=q.x+.3*q.y+.22*P.x+.12*P.y;
    vec3 film=mix(mix(h,vec3(.29,.64,1.),.54),spectrum(.54+path*.26),.28);
    gl_FragColor=vec4(film*(.053+.61*rim*rim+.27*line(path+.24,18.))+.57*shine,1.);`);function h(v,g,b=120){const y=ke(v);ad(y,c,12,g,g+.18,.105,.027,.012,0,!1),Xs(y,g,.026,l),Xs(y,g+.18,.018,l),t.push(od(y,g+.155,b,.125,.071).material.color);for(const S of[-.066,.066])Xs(y,g+.02,.012,l).position.z=S;const w=new _e(.024,10,8);for(let S=0;S<12;S++){const x=(S+.5)*_t/6;i(y,w,l).position.set((g+.095)*ms(x),(g+.095)*Ot(x),-.06)}return y}function p(v,g,b,y,w="1.",S="h"){const x=new Be().setAttribute("position",new Ne(Array.from({length:g},(M,I)=>b(I)).flat(),3)),k=o(`vec2 q=gl_PointCoord-.5; float r=length(q);
      float spike=(line(q.x,95.)+line(abs(q.y)-.577*abs(q.x),110.))*exp(-r*9.);
      gl_FragColor=vec4(${S},(${w})*(1.-smoothstep(.38,.5,r))*(exp(-r*r*760.)+spike+.27*exp(-r*10.)));`,`gl_PointSize=max(1.,${y.toFixed(2)}/max(.01,-(modelViewMatrix*vec4(P,1.)).z));`);return ks(v,new Ee(x,k))}const f=(v,g,b="1.")=>p(v,1,()=>[0,0,0],g,b,"mix(h,vec3(1.),.32)");function m(v,g,b,y){const w=[];for(let x=0;x<=b;x++){const k=g*(x/b-.5);w.push(k,0,0,k,y*(x%10===0?1:x%5===0?.62:.32),0)}const S=new $t({...Oo,opacity:.8});return t.push(S.color),ks(v,new Yt(new Be().setAttribute("position",new Ne(w,3)),S))}function u(v,g,b=11,y=[.68,.42],w=(S,x)=>Dr(-17*(S*S+x*x))){const S=new L(16764040),x=new L(9168127);return{root:s,cameraPos:[0,0,b],cameraLookAt:[0,0,0],fov:34,tuneLabel:v[0],tuneBLabel:v[1],update({tune01:k,tuneB01:M,warmth01:I,t:_,reducedMotion:A,pointerX:B,pointerY:ie}){const N=a.A.value=k-y[0],D=a.B.value=M-y[1],q=a.L.value=w(N,D);return a.C.value=te.smoothstep(.9-I,0,.68),t.forEach(j=>j.lerpColors(S,x,a.C.value)),s.rotation.set(ie*.07,B*.1,0),g(N,D,a.T.value=A?0:_,q),q},dispose(){const k=new Set([l,c,d]);s.traverse(M=>{(M instanceof U||M instanceof Ls||M instanceof Ee)&&(k.add(M.geometry),k.add(M.material))}),k.forEach(M=>M.dispose()),t.length=0,s.clear()}}}return p(s,1600,()=>[e()*24-12,e()*16-8,-4-e()*6],72,".52"),{root:s,rand:e,shader:o,mesh:i,sheet:r,brass:l,black:c,glass:d,dial:h,dust:p,star:f,ruled:m,finish:u}}const qa=`float f=1.7*line(d,39.)+.42*line(d,3.)+.31*line(abs(d)-.73,87.);
  gl_FragColor=vec4(h+.38*L,f*(1.+.38*sq(cos(16.*x-2.*T))));`;function id({root:s,rand:e,sheet:t,dial:a,mesh:o,glass:i,dust:r,star:n,finish:l}){const c=ke(s);c.rotation.set(.16,-.24,-.075);for(const d of[-1,1]){const h=a(c,1.49);h.position.x=d*4.12,h.rotation.y=-be,o(h,new Ye(1.48,96),i),n(h,1250),r(c,3600,()=>{const p=e()*10-5,f=e();return[p,d*(1.97+.24*Ot(3*p+d)+.21*ms(5*p)+f*f*1.6),e()*1.6-1.8]},148,".31","mix(h,vec3(.39,.55,1.),smoothstep(2.,3.,abs(P.y)))"),t(c,140,16,`float q=10.*x-5.;
      P=vec3(q,${d}.0*(1.85+1.6*y+.25*sin(q*3.+y)+.15*sin(8.*q+3.*y)),y-1.6);`,"gl_FragColor=vec4(h,(.23+.07*sin(P.x*42.+y*4.))*exp(-4.*y));")}for(const d of[-1,0,1]){const h=d===-1;t(c,320,32,`
    vec2 err=${h?"vec2(0.)":"vec2(A,B)"};
    float a=(x-.5)*(20.+14.*err.x)+4.*err.y, bend=.24*sin(2.*a+err.y*5.+T*.83);
    float env=sin(pi*x), twist=.84*cos(a)+.21*T;
    float w=.12+.48*env, f=pi*d;
    vec2 section=${d===1?"vec2(.73*cos(f),.46*sin(f))":"vec2(d,0.)"};
    P=vec3(8.24*(x-.5),env*(sin(a)+bend),.6*env*cos(a));
    P.yz+=w*mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*section;`,h?"gl_FragColor=vec4(vec3(.64,.87,1.),(1.-L)*(.08+.94*step(.4,fract(x*54.))*line(d,17.)));":d===0?qa:`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
     float thread=rule(16.*y+1.4*sin(17.*x+T));
     vec3 silk=mix(h,spectrum(.6+.32*edge+.09*sin(11.*x-T)),.29+.17*edge);
     gl_FragColor=vec4(silk,.055+.35*sq(edge)+(.11+.23*edge)*thread+.045*sq(sin(29.*x-T)));`)}return l(["Frequency","Phase"],()=>{})}function rd({root:s,sheet:e,dial:t,finish:a}){const o=ke(s,0,-.62);o.rotation.x=.44,t(o,3.78,300).rotation.x=-be,e(o,320,1,`float q=2.*pi*x;
    float gain=exp(-(3.4+B*7.)*sq(sin((12.+6.*A)*sin(q))));
    P=vec3(3.65*sin(q),y*(.17+.59*gain),3.65*cos(q));`,`float rule=line(fract(x*160.)-.5,8.);
    gl_FragColor=vec4(h,(.11+.45*rule)*(1.-y)+.26*line(y-1.,24.));`);for(const i of[!1,!0])e(o,240,90,`vec2 err=${i?"vec2(0.)":"vec2(A,B)"};
      float q=(x-.5)*6.8,z=d*2.42*sqrt(max(.08,1.-.082*q*q)),phase=q*(5.+err.x*3.)+.66*sin(z*2.+T*.38);
      float comb=exp(-(3.4+err.y*7.)*sq(sin(phase*.5)));
      float amp=exp(-.23*q*q-.23*z*z);
      P=vec3(q,.08+amp*(.31+2.18*comb)+.035*sin(16.*q+4.*z),z+.057*q*q-.25);`,`float ridge=rule(y*30.), wire=rule(x*96.);
      float fade=smoothstep(0.,.09,min(x,1.-x));
      ${i?"gl_FragColor=vec4(vec3(.61,.85,1.),fade*(1.-L)*step(.3,fract(48.*x))*ridge*.65);":`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
       vec3 tone=mix(h,vec3(.87,.98,1.),smoothstep(.6,2.6,P.y)*(.6+.26*L));
       gl_FragColor=vec4(tone*fade*(.052+.21*sq(edge)+(.97+.41*L)*ridge+.12*wire+.36*line(fract(y*30.+.5)-.5,9.)),1.);`}`,!i);return a(["Peak spacing","Sharpness"],(i,r,n)=>{o.rotation.y=-.25+.09*Ot(n*.23)})}function Er(s,e,t,a=0){for(const o of[-t,-t+.28]){const i=s.dial(e,.34,60);i.position.x=o,i.rotation.y=be}s.sheet(e,1,1,`P=vec3(mix(-${t.toFixed(2)},${a.toFixed(3)},x),.35*d,0.);`,qa),s.star(e,1560).position.x=a,s.star(e,840).position.x=-t}function nd(s){const{root:e,mesh:t,glass:a,dial:o,sheet:i,star:r,dust:n,rand:l,finish:c}=s,d=ke(e,-1.32);d.rotation.set(.21,-.18,.04),Er(s,d,3.08,-.733);const h=ke(d),p=new V(1.27,1.27,1.63,3).rotateX(-be);t(h,p,a);for(const m of[-.79,.79]){const u=t(h,new bt(1.19,1.26,3,1,be),s.brass);u.position.z=m}ks(h,new Yt(new ji(p),new $t({...Oo,color:12577279})));const f=[-1,1].map(m=>{const u=o(d,.49,80);u.position.set(4.87,m*1.41,-.32),u.rotation.y=-1.11,t(u,new Ye(.49,60),a),r(u,1820,".18+L");const v=n(d,1550,g=>{const b=l()**2,y=b*6+g%3*2.094+l()*.74;return[b*ms(y),b*Ot(y),l()*.64]},169,".23");return v.position.set(2.78,m*1.85,-.48),v});for(const m of[!0,!1])for(const u of[-1,0,1])i(d,1,144,`
    float slope=.15*d+.27*A, exitX=(1.27-.733*slope)/(1.73205+slope);
    vec3 hit=vec3(exitX,1.27-1.73205*exitX,.23*${u}.0+.13*d);
    vec3 target=vec3(4.87,1.84*A+d*(1.41+B*1.72),-.32*d*d+.29*${u}.0);
    P=${m?"mix(vec3(-.733,0.,0.),hit,x)":"mix(hit,target,x)"};`,`vec3 band=spectrum(.764*y-.026);
    float ray=rule(y*29.)+.53*rule(y*87.);
    float hot=line(abs(d)-.985,58.)+line(d,52.);
    float flux=${m?".24+.81*line(1.-x,16.)":".094+.23*line(x,7.)+.22*line(1.-x,22.)"};
    gl_FragColor=vec4(mix(band*band,h,.085),(${u?".43":"1."}*flux+.21*ray+.49*hot)*(1.+.41*L));`);return c(["Prism aim","Spread"],(m,u,v)=>{d.rotation.y=-.18+.085*Ot(.63*v)+.3*m,f.forEach((g,b)=>{g.rotation.z=v*(b?.21:-.25)})})}function ld(s){const{root:e,sheet:t,dial:a,mesh:o,glass:i,brass:r,ruled:n,finish:l}=s,c=ke(e,-1.75);c.rotation.set(-.17,.24,.04),Er(s,c,2.73);const d=a(c,1.46,180);o(d,new V(1.43,1.43,.14,96).rotateX(be),i),t(d,1,1,"P=vec3(2.8*x-1.4,d*1.4,.08);",`float r=length(P.xy), grooves=rule(96.*y)+.35*rule(48.*y);
     vec3 opal=mix(h,spectrum(.8*y+.21*A+rim),.6);
     gl_FragColor=vec4(opal,step(r,1.4)*(.47*grooves+.16*rule(9.*r)+.32*line(r-1.32,38.)));`);const h=ke(c);for(const p of[4.93,5.12])o(h,new Ae(p,.024,8,144,1.37),r).rotation.z=-.685;for(let p=-8;p<=8;p++){const f=ke(h);f.rotation.z=p*.078;const m=n(f,.3,10,.14);m.rotation.z=-be,m.position.x=5;const u=o(f,new V(.038,.017,.38,8),r);u.rotation.z=be,u.position.x=5.13,t(c,48,1,`float order=${p}.0, angle=.27*A+order*(.078+.028*B)+d*.035;
      float r=x*5.;
      P=vec3(r*cos(angle),r*sin(angle),.47*sin(x*pi+order*.24)*sin(pi*x));`,`vec3 band=spectrum(.36+${p}.0*.045+.021*d);
      float comb=.28*rule(4.*d)+.23*rule(x*29.-T*.34)*sq(d);
      gl_FragColor=vec4(mix(band*band,h,.24),(.36+.64*x)*(.16+comb+1.37*line(d,13.)+(.67+L)*line(1.-x,36.)));`)}return l(["Incidence","Groove pitch"],(p,f)=>{d.rotation.set(.18*f,-.97+p*.55,0)},13.5)}function cd({root:s,mesh:e,shader:t,dial:a,dust:o,rand:i,star:r,finish:n}){const l=ke(s),c=a(s,3.03,360);c.rotation.set(1.13,.13,-.3),r(l,2170);for(const[d,h]of[.414,-.016,.105].entries()){const p=1.03+d*.51;e(l,new Ae(p,.46,56,240),t(`
      float q=x*2.*pi,f=y*2.*pi;
      float w=sin(21.*q+sin(7.*f+q*11.))+.55*cos(43.*q-7.*f);
      float gas=.5+.5*sin(9.*f+4.*w+sin(39.*q+3.*w));
      float veins=.5+.5*cos(q*187.+w*8.+sin(13.*f));
      float gain=1.+A*${d-1}.0;
      vec3 ion=spectrum(${h}-B*.146);
      gl_FragColor=vec4(mix(ion,h,.43),gain*(.028+.22*rim*rim+.16*sq(gas))*(.36+.54*veins+.23*L));`,`float q=2.*pi*x,f=2.*pi*y;
      P+=normal*(.083*sin(q*13.+f*4.)+.042*sin(q*38.-f*7.)+.023*cos(q*103.+f*3.));
      P.z+=.23*sin(5.*q)+.14*cos(3.*q+f); P.xy*=1.+.12*A*${d-1}.0;`)),o(l,2800,f=>{const m=Math.floor(f/26)*2.4+i()*.028,u=p+.22+i()**3*.61;return[ms(m)*u,Ot(m)*u,i()*.64-.32]},99,".26+.14*L",`spectrum(${h}-B*.146)`)}return n(["Element mix","Redshift z"],(d,h,p)=>{l.rotation.set(.52+.24*d,.31+.27*h,p*.052),c.rotation.z=.19*p+2*h},10)}function dd({root:s,sheet:e,ruled:t,dial:a,finish:o}){const i=ke(s);i.rotation.set(-.21,-.19,.09);for(const r of[-1,1]){const n=a(i,1.22);n.rotation.y=-be,n.position.x=r*4.12,e(i,300,6,`float f=15.*x+T*.38+pi*B,r=${r}.0*(1.+d*.21+.21*A);
      P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,`float bars=step(.16,fract(83.*x))*step(.15,fract(31.*x));
      gl_FragColor=vec4(mix(spectrum(.74-.74*x+.1*B),h,.34),.41*bars+.9*line(abs(d)-.91,28.)+.21+.31*rule(6.*d));`)}e(i,280,18,`float f=15.*x+T*.38+pi*B,r=d*(1.+.21*A);
    P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,"gl_FragColor=vec4(mix(h,spectrum(.74-.74*x+.1*B),.41),.046+.24*rule(94.*x)+.18*rule(11.*y)+.42*line(d,18.));"),t(i,8.24,200,.23).position.y=-1.78;for(const r of[!1,!0])for(const n of[.096,.148,.233,.249,.393,.485,.502,.654,.715,.84,.858,.912])e(i,1,1,`float u=${n}${r?"":"+.119*B+.072*A*sin(23.*"+n+")"};
        float f=u*15.+T*.38${r?"":"+pi*B"},r=(2.*x-1.)*${r?"1.":"(1.+.21*A)"};
        P=vec3(8.24*u-4.12+.071*d,r*cos(f),r*sin(f));`,r?"gl_FragColor=vec4(h,(1.-L)*step(.45,fract(x*17.))*line(d,4.));":`gl_FragColor=vec4(mix(spectrum(.74-.74*${n}),vec3(1.),.24+.54*L),(1.6+A*cos(23.*${n}))*line(d,5.));`);return o(["Line strength","Doppler shift"],()=>{})}function hd({root:s,mesh:e,glass:t,brass:a,black:o,shader:i,dial:r,ruled:n,sheet:l,star:c,finish:d}){const h=ke(s,0,.13);h.rotation.set(-.81,.02,-.68),e(h,new V(3.92,3.84,.22,128).rotateX(be),i(`
    vec2 grid=fract(P.xy*3.6+.5)-.5;
    float r=length(grid);
    gl_FragColor=vec4(vec3(.05,.074,.098)*smoothstep(.056,.114,r)+h*(.06*line(r-.11,42.)+.095*line(length(P.xy)-3.79,18.)),1.);`,"",!0)).position.z=-.63,r(h,3.9,300).position.z=-.55;const p=[0,be].map(v=>{const g=ke(h);g.rotation.z=v;for(const S of[-1,1]){const x=e(g,new V(.053,.053,3.46,20),a);x.rotation.z=be,x.position.set(1.86,S*.26,-.4)}n(g,3,80,.16).position.set(1.91,.39,-.48);const b=ke(g),y=r(b,.42,60);y.rotation.y=-be,e(y,new V(.416,.416,.19,64).rotateX(be),a).position.z=-.1,e(b,new V(.51,.51,.19,36).rotateX(be),o).position.z=-.365,c(b,820).position.x=-.06;const w=ke(g);return e(w,new V(.018,.018,1,12).rotateZ(be).translate(.5,0,0),i("gl_FragColor=vec4(h+vec3(.4),1.);")),l(w,1,1,"P=vec3(x,d*.18,0.);",qa),{cart:b,laser:w}}),f=new J(.83,.83,.83);e(h,f,t),e(h,new W(1.16,.83).rotateX(be).rotateZ(_t/4),i(`
    gl_FragColor=vec4(mix(h,spectrum(.41+.23*x),.63),.19+.41*rule(x*21.)+.51*line(d,6.));`)),c(h,1470),ks(h,new Yt(new ji(f),new $t({color:12839935})));const m=r(h,.19,40);m.position.x=-2.31,m.rotation.y=be;const u=r(h,.94);u.position.y=-2.31,u.rotation.x=.55,e(u,new Ye(.94,90),i(`
    float r=length(P.xy), phase=r*r*69.+(A-B)*31.;
    float airy=1./(1.+(9.+23.*L)*sq(sin(.5*phase)));
    gl_FragColor=vec4(vec3(.016,.03,.051)+h*(.09+.31*sq(cos(.5*phase))+airy*(.84+.81*L))+.31*airy,1.);`,"",!0));for(const v of[_t,-be]){const g=ke(h);g.rotation.z=v,l(g,1,1,"P=vec3(2.31*x,d*.13,0.);",qa),c(g,990).position.x=2.31}return d(["Mirror X","Mirror Y"],(v,g)=>{p.forEach(({cart:b,laser:y},w)=>{b.position.x=y.scale.x=2.38+1.65*(w?g:v)})},12,[.5,.5],(v,g)=>Dr(-27*(v-g)**2))}function pd({root:s,sheet:e,dial:t,mesh:a,brass:o,star:i,finish:r}){const n=ke(s,0,.28);n.rotation.x=-.99,t(n,3.78,360),Xs(n,3.68,.067,o);const l=[-1,1].map(c=>{const d=ke(n,2.98*c);return a(d,new V(.13,.045,.55,24).rotateX(be),o).position.z=.29,Xs(d,.245,.031,o),i(d,1290),d});return e(n,256,150,`
    vec2 p=3.78*y*vec2(cos(2.*pi*x),sin(2.*pi*x));
    float l=length(p+vec2(2.98,0.)),r=length(p-vec2(2.98,0.));
    float z=sin(l*(14.+A*6.)-T*3.+A*5.)+sin(r*(14.+B*6.)-T*3.+B*5.);
    P=vec3(p,mix(.07*z,.11*cos(y*57.),L));`,`vec3 slope=unit(cross(dFdx(V),dFdy(V))), ray=reflect(-v,slope);
    float caustic=line(ray.x+.31*ray.y,8.)+.7*line(ray.y-.27,14.);
    float ridge=line(P.z-.108,110.)+.32*line(P.z+.109,106.);
    float fringe=rule(9.*y+.37*(A-B)+.46*P.z);
    vec3 sky=mix(vec3(.026,.046,.071),vec3(.18,.28,.37),sq(ray.z));
    gl_FragColor=vec4(sky+h*(caustic*.46+.23*fringe+ridge*(.2+.67*L))+.31*sq(caustic),1.);`,!0),r(["Left drive","Right drive"],(c,d,h,p)=>{l.forEach((f,m)=>{f.position.z=.07+.066*(1-p)*Ot(h*3-(m?d:c)*5)})},11,[.5,.5])}function Rr({dust:s,rand:e},t){for(const[a,o]of[[1080,98],[69,320],[12,1510]])s(t,a,()=>{const i=e()**.67,r=e()*2*_t;return[i*3.8*ms(r),i*2.15*Ot(r),e()-.5]},o,".015+1.55*L*L","mix(vec3(1.,.72,.31),vec3(.77,.91,1.),.3+.3*sin(P.x*42.))")}function md(s){const{root:e,sheet:t,mesh:a,glass:o,dial:i,brass:r,finish:n}=s,l=ke(e);l.rotation.set(.16,-.43,-.13),Rr(s,ke(e,0,0,-1.88));const c=[-1,1].map(d=>{const h=i(l,1.77,180);return h.position.x=d*3.04,a(h,new V(1.74,1.74,.41,12).rotateX(be),o),a(h,new V(.028,.028,3.54,12),r).position.z=.21,t(h,1,1,"P=vec3(3.5*x-1.75,1.75*d,.23);",`float r=length(P.xy);
       float split=rule(x*26.)+.6*rule(26.*x+.48+.83*y);
       gl_FragColor=vec4(mix(h,spectrum(.4*x+.37),.39),step(r,1.69)*(.31*split+.42*line(r-1.57,41.)));`),h});for(const d of[0,1,2])t(l,280,12,`
    float inputAngle=pi*(A+.25), outputAngle=pi*(B+.75), turn=outputAngle-inputAngle;
    float theta=${d===2?"outputAngle":"inputAngle"}+${d===1?"pi*.5":"0."};
    float u=${d===2?"1.+x*.25":"x"}, gain=${d===2?"cos(turn)":d?".49":"1."};
    float w=1.24*gain*sin(23.*u-2.*T+${d===1?"1.46":"0."})+.36*d;
    P=vec3(u*6.08-3.04,w*cos(theta),-w*sin(theta));
    P.y+=${d===1?".42":"-.11"}*sin(pi*x);`,`float flux=${d===2?"sq(cos(pi*(A-B-.5)))":"1."};
   gl_FragColor=vec4(${d===1?"vec3(.38,.63,1.)":"h+.14"},flux*(1.6*line(d,18.)+.31*line(d,2.)+.24*rule(y*6.)));`);return n(["Polarizer","Analyzer"],(d,h)=>{c.forEach((p,f)=>p.rotation.set(0,-be,_t*(f?h+.75:d+.25),"YXZ"))},11,[.25,.75],(d,h)=>ms(_t*(d-h))**2)}function ud(s){const{root:e,rand:t,sheet:a,dial:o,dust:i,finish:r}=s,n=ke(e);n.rotation.z=.24,Rr(s,ke(e,0,0,-1.1));const l=o(e,3.46,240);l.rotation.x=-.83,a(l,1,1,"P=vec3(6.88*x-3.44,3.44*d,0.);",`float r=length(P.xy);
     gl_FragColor=vec4(h,step(r,3.42)*(.1*rule(56.*x)+.54*line(r-3.31,55.)+.26*line(P.x,58.)));`);for(const c of[-1,1])s.star(l,1250).position.x=c*3.4;a(n,1,1,"P=vec3(10.*x-5.,3.2*d,-1.7);",`vec2 p=P.xy;
      float plume=exp(-sq(p.x+.6-.32*sin(3.*p.y))*2.)*(1.-smoothstep(.2,1.3,p.y));
      float halo=exp(-.27*sq(p.x)-.62*sq(p.y-.52));
      vec3 sky=mix(vec3(.99,.31,.095),vec3(.11,.46,.91),C);
      gl_FragColor=vec4(sky,(1.-L)*halo*(.86-.75*plume));`);for(let c=0;c<26;c++){const d=(c-12.5)*.153,h=t().toFixed(3);a(n,152,8,`float f=${h},q=9.*x-4.5;
      float curl=sin(1.45*q+f+.23*T)+.31*sin(3.6*q+3.*f+.37*T);
      float bend=exp(-sq(q+.75))*1.17-.61*exp(-sq(q-.47)*3.);
      P=vec3(q+.27*curl,${d.toFixed(3)}+.32*curl+.74*bend+.29*d,(f-.5)*1.4+.37*cos(q+f+d));`,`float hair=sq(sin(37.*y+3.*sin(18.*x)+.5*sin(79.*x)));
      float alpha=sq(cos(pi*(A-B+.5)));
      vec3 tint=mix(h,vec3(.33,.51,.89),${h});
      gl_FragColor=vec4(tint,alpha*sin(pi*x)*(.16*hair+.96*line(d,42.)+.19*line(d,3.))); `)}return i(n,3800,()=>{const c=t()*9-4.5;return[c,.48*Ot(c*1.4)+(t()-.5)*3.87,t()]},93,".81*(1.-L)"),r(["Filter angle","Field axis"],(c,d)=>{n.rotation.z=.24+_t*d,l.rotation.z=_t*c},11,[.5,.5],(c,d)=>ms(_t*(c-d))**2)}function fd(s,e){const t=e==="b";switch(s){case"wave_shaper":return(t?id:rd)(Bs());case"light_dispersion":return(t?nd:ld)(Bs());case"spectral_prism":return(t?cd:dd)(Bs());case"michelson_fringe":return(t?hd:pd)(Bs());case"polarization_filter":return(t?md:ud)(Bs());default:return null}}const{additive:Li,attach:Wo,casting:$r,ring:qt}=ia,{PI:et,sin:xt,cos:ei,exp:vd}=Math,Za=et*2,xe=(s,e=0,t=0,a=0)=>Wo(s,new H,e,t,a),wa=`
  uniform float time,cold,a,b,lock;
  varying vec2 st;
  varying vec3 local,N,V;
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  vec3 accent(){return mix(vec3(1.,.53,.17),vec3(.18,.75,1.),cold);}
  vec3 mint(){return mix(vec3(.27,1.,.69),vec3(.49,1.,.93),cold);}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
  float hash3(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  float noise3(vec3 p){
    vec3 i=floor(p),f=fract(p),e=vec3(1,0,0); f=f*f*(3.-2.*f);
    return mix(mix(mix(hash3(i),hash3(i+e),f.x),mix(hash3(i+e.yxz),hash3(i+e+e.yxz),f.x),f.y),
      mix(mix(hash3(i+e.zyx),hash3(i+e+e.zyx),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+1.),f.x),f.y),f.z);
  }
  float cloud(vec3 p){
    float w=noise3(p);
    return .48*w+.28*noise3(p*2.7+w)+.16*noise3(p*7.9+2.*w)+.08*noise3(p*22.);
  }`,gd=`
  float ruling(float x){
    float w=max(.0001,fwidth(x));
    return (1.-smoothstep(.15,.94,abs(fract(x+.5)-.5)/w))*(1.-smoothstep(.32,.84,w));
  }
  float spiral(vec2 q){
    float r=length(q),u=atan(q.y,q.x+.00001)+3.6*log(.19+r);
    float dust=cloud(vec3(q*9.,2.));
    float lanes=exp(-sq(3.2*sin(u+.74*dust)))*smoothstep(.24,.74,dust);
    return (1.-smoothstep(.55,1.,r))*(1.9*exp(-r*11.)+.16*dust+lanes+.9*exp(-sq(r*29.)));
  }`;function yd(){const s=new H,e=Ko(),t={time:{value:0},cold:{value:0},a:{value:0},b:{value:0},lock:{value:0}};function a(u,v=!1,g="",b=!1){return new Oe({...v?{}:Li,side:mt,forceSinglePass:!0,uniforms:t,vertexShader:`${wa} void main(){
        st=uv; vec3 p=position; ${g}
        local=p; N=normalMatrix*normal;
        vec4 mv=${b?"modelViewMatrix[3]+vec4(p.xy*length(modelViewMatrix[0].xyz),0.,0.)":"modelViewMatrix*vec4(p,1.)"};
        V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${wa} ${gd} void main(){
        vec3 n=unit(N),v=unit(V),h=accent(),m=mint();
        float face=clamp(abs(dot(n,v)),0.,1.),rim=1.-face;
        ${u}
      }`})}function o(u){return a(`vec3 r=reflect(-v,n);
      float strip=line(r.y+.4*r.x-.46,9.)+.8*line(r.x+.68,18.);
      float lobe=pow(abs(dot(unit(vec3(local.xy,0.)),vec3(.84,.54,0.))),9.);
      float brush=.93+.07*sin(length(local.xy)*730.+95.*local.z);
      vec3 alloy=${u?"vec3(.069,.096,.137)":"mix(h,vec3(1.),.21)"};
      gl_FragColor=vec4(alloy*brush*(.22+.27*face+.83*lobe+strip)+.43*strip*strip+.17*h*rim*rim,1.);`,!0)}const i=o(!1),r=o(!0),n=a(`vec3 r=reflect(-v,n),q=refract(-v,n,.662);
    float glare=line(r.y+.32*r.x-.62,17.)+.52*line(r.x+.61,28.);
    float caustic=line(q.x-.24*q.y+.25,17.);
    gl_FragColor=vec4(mix(h,vec3(.39,.75,1.),.65),.027+.48*pow(rim,3.)+.32*glare+.065*caustic);`);function l(u,v,g){return Wo(u,new U(v,g))}function c(u,v,g=0,b=180){const y=xe(u,0,0,g),w=Math.min(.18,v*.19);return $r(y,r,12,v-w,v,.074,.022,.009,0,!1),qt(y,v+.005,.021,i),qt(y,v-w,.015,i),l(y,new bt(v-w,v,192),a(`
      float x=(atan(local.y,local.x)/6.2831853+.5)*${b.toFixed(1)};
      float y=(${v.toFixed(5)}-length(local.xy))/${w.toFixed(5)};
      float scale=ruling(x)*step(y,.4)+ruling(x/5.)*step(y,.71)+ruling(x/10.)*step(y,.91);
      gl_FragColor=vec4(mix(h,vec3(1.),.35),.86*scale+.32*line(y-.88,24.));`)).position.z=.05,y}const d=new W;function h(u,v,g="h",b="1."){const y=l(u,d,a(`vec2 q=st-.5; float d=length(q);
      float spike=(line(q.y,290.)+.64*line(q.x,280.)+.44*line(abs(q.x)-abs(q.y),260.)*exp(-d*6.))*exp(-d*6.);
      vec3 glow=mix(${g},vec3(1.),.86*exp(-d*21.));
      gl_FragColor=vec4(glow*(${b}),(1.-smoothstep(.32,.5,d))*(2.5*exp(-sq(49.*d))+.63*exp(-14.*d)+spike));`,!1,"",!0));return y.scale.setScalar(v),y}function p(u,v,g,b,y="mix(accent(),vec3(.65,.83,1.),f)",w=""){const S=new Be().setAttribute("position",new Ne(Array.from({length:v},(k,M)=>b(M)).flat(),3)),x=Wo(u,new Ee(S,new Oe({...Li,uniforms:t,vertexShader:`${wa} varying float f; void main(){
        f=hash3(position*1.7+.3); vec3 p=position; ${w} local=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,${g.toFixed(1)}*(.25+.75*f*f)/max(.25,gl_Position.w)); }`,fragmentShader:`${wa} varying float f; void main(){
        vec2 q=gl_PointCoord-.5; float d=length(q);
        gl_FragColor=vec4(${y},.85*exp(-64.*d*d)+.14*exp(-16.*d*d)); }`})));return w&&(x.frustumCulled=!1),x}function f(u,v,g,b,y=""){const w=xe(u,0,0,b);l(w,new W(v,g),a(`
      vec2 q=2.*st-1.,e=1.-abs(q);
      float edge=min(e.x,e.y), grid=ruling(st.x*10.)+ruling(st.y*8.);
      float ticks=ruling(st.x*100.)*step(e.y,.046)+ruling(st.y*80.)*step(e.x,.036);
      vec3 col=mix(vec3(.33,.68,1.),h,.31)*(.034+.09*rim+.046*grid+.72*ticks+
        .76*line(edge,165.)+.24*line(edge-.027,185.)+.06*line(q.x+.34*q.y-.67,6.));
      ${y}
      gl_FragColor=vec4(col,1.);`));const S=new J(v*.084,.065,.093);for(const x of[-1,1])for(const k of[-1,1])l(w,S,i).position.set(x*v*.46,k*g*.5,0);return w}p(s,2200,55,()=>[(e()-.5)*24,(e()-.5)*15,-4-e()*7]);function m(u,v,g,b,y){t.time.value=u,t.a.value=v,t.b.value=g,t.lock.value=b,t.cold.value=y}return{root:s,rand:e,brass:i,obsidian:r,glass:n,shader:a,mesh:l,dial:c,halo:h,dust:p,plate:f,frame:m}}function Fr(s,e){const t=xe(s.root),a=xe(t),{rand:o}=s;if(e){s.mesh(t,new _e(1.94,80,56),s.glass);for(let l=0;l<6;l++)qt(t,1.94,.006,s.brass).rotation.y=l*et/6;s.dial(t,2.77,0,240).rotation.y=.32,s.dial(t,2.22).rotation.set(1.24,.45,-.22)}else{t.scale.setScalar(.9);const l=1.83,c=new J(2*l,2*l,2*l);s.mesh(t,c,s.shader(`vec2 q=min(st,1.-st);
      float e=min(q.x,q.y),frost=hash3(floor(local*186.));
      gl_FragColor=vec4(mix(h,vec3(.39,.8,1.),.67),(.02+.19*rim*rim+.39*line(e,55.))*(.55+.58*frost)
        +.73*line(e,440.)+.37*line(e-.024,320.)+.58*step(e,.018)*(ruling(st.x*80.)+ruling(st.y*80.)));`));const d=new J(.49,.105,.11),h=new Ke(.143,1);for(const p of[-1,1])for(const f of[-1,1])for(const m of[-1,1]){const u=xe(t,p*l,f*l,m*l);s.mesh(u,h,s.brass),s.mesh(u,d,s.brass).position.x=-.24*p;const v=s.mesh(u,d,s.brass);v.rotation.z=et/2,v.position.y=-.24*f;const g=s.mesh(u,d,s.brass);g.rotation.y=et/2,g.position.z=-.24*m}}const i=e?s.dial(t,2.49,0,220):null;s.mesh(a,new W(4.5,4.5),s.shader(`
    vec2 q=st*2.-1.; float w=cloud(vec3(q*4.,1.+.04*time));
    float neb=exp(-sq((q.y-.53*q.x+w-.48)*3.))*(1.-smoothstep(.42,.98,length(q)));
    gl_FragColor=vec4(mix(vec3(.23,.39,1.),h,w*w),neb*(.22+.65*smoothstep(.35,.8,w)));`)).position.z=-.44,s.dust(a,620,69,()=>{const l=o()*2-1;return[1.52*l,.7*l+(o()-.5)*1.6,o()*1.64-.82]});const r=[[-1.42,.51,-.26],[-.87,1.15,.42],[-.17,.43,-.68],[.96,.89,.53],[1.35,-.18,-.34],[.24,-.82,.68],[-.66,-.41,.2]].map(l=>new Q(...l)),n=s.shader("gl_FragColor=vec4(mix(h,m,lock),.43+.32*lock);");return r.forEach((l,c)=>{s.halo(a,c%3?1.28:2.15,"mix(h,m,lock)","1.65").position.copy(l),s.mesh(a,new Ve(new Xo(l,r[(c+1)%r.length]),1,.011,6),n)}),(l,c,d)=>{t.rotation.set((e?-.16:.29)+d*1.14,(e?.21:-.48)+c*1.63+.057*xt(l*.4),-.09),i&&i.rotation.set(.33+d,1.16+.22*xt(l*.24)+c,l*.12)}}const bd=s=>Fr(s,!1),xd=s=>Fr(s,!0),wd=`float d=st.y-.5;
  gl_FragColor=vec4(mix(h,m,lock)+.26,(.36*line(d,6.)+1.6*line(d,37.))*(1.+.62*line(st.x-fract(time*.21),21.)));`;function Sd(s){const e=xe(s.root);e.scale.setScalar(.9);for(let a=0;a<4;a++){const o=a/3,i=s.plate(e,3.92,3.1,o*5.4-2.7,`
      col+=.56*vec3(.5,.71,1.)*spiral((q+vec2(.45,-.49))*vec2(2.7,3.8))
          +.49*h*spiral((q-vec2(.48,-.44))*vec2(3.2,5.));`);s.dust(i,220,49,()=>[(s.rand()-.5)*3.8,(s.rand()-.5)*3,0]);const r=xe(i,o*2.35-1.17,-.74+1.28*o+.71*xt(et*o));s.halo(r,1.42,"mix(h,m,lock)","1.6"),a===3&&s.dial(r,.38,0,50)}const t=s.mesh(e,new W(1,1,128,1),s.shader(wd,!1,`
    float s=st.x; p=vec3(s*(2.35+1.6*b)-1.17,-.74+1.28*s+(.71+1.7*a)*sin(3.141593*s)+p.y*.32,s*5.4-2.7);`));return t.frustumCulled=!1,a=>{e.rotation.set(.31,.88+.043*xt(a*.35),-.13)}}function Md(s){const e=xe(s.root);s.dial(e,2.74,-.86,220).rotation.y=-.75;const t=s.shader(`float pulse=line(fract(st.x*2.7-time*.23)-.5,12.);
    gl_FragColor=vec4(mix(vec3(.21,.56,1.),h,st.x),(.12+.61*rim*rim+.55*pulse)*sin(3.14159*st.x));`);for(let l=-5;l<=5;l++){if(!l)continue;const c=new Ct(Array.from({length:18},(d,h)=>{const p=h/17;return new Q(p*9-4.5,l*.42+.61*xt(5*p+l*.37)+.19*ei(11*p+l),-.6+.75*xt(4*p+l))}));s.mesh(e,new Ve(c,100,.033+.04*s.rand(),10),t)}const a=new Ct([[-4,-1,-.1],[-1.7,.36,.19],[.62,.94,.33],[3.3,.16,.55]].map(l=>new Q(...l)));s.mesh(e,new Ve(a,96,.023,8),s.shader("gl_FragColor=vec4(h+.4,.93);"));const o=s.halo(e,2.6,"h","1.7"),i=xe(e),r=s.mesh(i,new aa(.92,2.4,64,1,!0),s.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.046+.53*rim*rim+.24*line(fract(st.y*7.+time*.42)-.5,13.));`));r.position.x=-1.2,r.rotation.z=-et/2;const n=s.dial(i,.98,0,100);return n.position.x=-2.4,n.rotation.y=et/2,s.halo(i,1.8,"m"),(l,c,d)=>{a.getPoint(l*.16%1,o.position),i.position.set(3.3+c*2,.16+d*2,.55),i.rotation.set(0,-.16,-.37)}}function kd(s){const e=xe(s.root,0,-.11);e.rotation.x=.55,e.scale.setScalar(.94),s.dial(e,2.98,0,240);const t=new Ps(Array.from({length:17},(c,d)=>new rt(d/29,(d/29)**2*.81)),64),a=new aa(.48,1,56,1,!0).translate(0,.5,0),o=s.shader(`float wave=line(fract(st.y*5.-time*.84)-.5,9.);
    gl_FragColor=vec4(mix(h,m,lock*.58),.054+.2*rim*rim+.24*wave+.34*pow(st.y,7.));`),i=Array.from({length:6},(c,d)=>{const h=d*et/3,p=xe(e,2.67*ei(h),2.67*xt(h));s.mesh(p,t,s.brass);const f=qt(p,.55,.027,s.obsidian);f.rotation.x=et/2,f.position.y=.247;for(let m=0;m<3;m++){const u=xe(p);u.rotation.y=m*Za/3;const v=new Xo(new Q(.5,.21,0),new Q(0,.64,0));s.mesh(u,new Ve(v,1,.016,7),s.brass)}return s.mesh(p,new V(.061,.08,.17,16),s.obsidian).position.y=.63,s.halo(p,.7,"h").position.y=.72,{mount:p,beam:s.mesh(p,a,o)}}),r=s.halo(e,3,"mix(h,m,lock)","1.65"),n=new Q(0,1,0),l=n.clone();return(c,d,h)=>{e.rotation.z=c*.068,r.position.set(d*2.2,h*2,1.53),i.forEach(({mount:p,beam:f})=>{l.subVectors(r.position,p.position),f.scale.y=l.length(),p.quaternion.setFromUnitVectors(n,l.normalize())})}}function Pd(s){const e=xe(s.root);return e.position.y=-.61,s.dial(e,3.16,0,240).rotation.x=-et/2,s.mesh(e,new _e(2.95,96,56,0,Za,0,et/2),s.shader(`
    vec3 dir=unit(local),target=unit(vec3(.26,.65,.56)),q=dir-target;
    float x=17.*q.x+a*19.,y=17.*dot(q,vec3(-.5,0,.866))+b*19.;
    float wave=(cos(x)+cos(y)+cos(x+y))/3.,gain=sq(.5+.5*wave);
    float spot=exp(-24.*dot(q,q)),grid=ruling(st.x*36.)+ruling(st.y*12.);
    float fringe=line(wave-.46,18.)*(.6+.4*sin(time*2.+q.y*24.));
    vec3 col=mix(vec3(.17,.48,1.),h,gain);
    gl_FragColor=vec4(col*(.045+.39*gain*gain+.27*fringe+.19*grid+.4*rim*rim)+m*spot*(.4+gain),1.);`)),s.halo(e,2.4,"m").position.set(.26,.65,.56).setLength(2.97),t=>{e.rotation.set(.39,.12*xt(t*.28),0)}}function _d(s){const e=xe(s.root);s.dial(e,2.92,-.2,240),s.mesh(e,new Ye(3.21,128),s.shader(`
    float r=length(local.xy),d=max(0.,r-.79);
    vec2 dir=local.xy/max(.001,r);
    vec3 stream=vec3(dir*9.,r*.47-time*.064);
    float wind=cloud(stream),wisps=noise3(vec3(dir*134.,wind*4.+r));
    float rays=pow(wind+.27*wisps,4.)*6.+.34*wisps;
    float veil=(.32+rays)*exp(-1.68*d)+1.55*exp(-9.*d)+1.42*line(r-.82,64.);
    vec3 light=mix(h,vec3(1.,.96,.89),exp(-5.*d));
    gl_FragColor=vec4(light*veil*(1.-smoothstep(2.4,3.2,r))*(1.4-.54*lock),1.);`));const t=xe(e,0,0,.26);s.mesh(t,new V(.81,.85,.11,128),s.obsidian).rotation.x=et/2,qt(t,.813,.016,s.brass).position.z=.056,qt(t,.746,.008,s.obsidian).position.z=.06,s.halo(t,3.5,"mix(h,vec3(1.),.43)","1.9-.83*lock").position.set(.626,.53,.092);for(let o=0;o<3;o++){const i=xe(t);i.rotation.z=o*Za/3-.17,s.mesh(i,new J(2.14,.033,.036),s.obsidian).position.x=1.84}const a=[1.32,1.96,2.52].map((o,i)=>{const r=xe(e,0,0,.06);return qt(r,o,.007,s.shader("gl_FragColor=vec4(m,.23*lock);")),s.halo(r,1.27,"m","1.75*lock*lock").position.x=o,{orbit:r,i}});return(o,i,r)=>{t.position.set(i*2.35,r*2.35,.26),a.forEach(({orbit:n,i:l})=>{n.rotation.z=.4+l*2.24+o*(.24-.061*l)})}}function Cd(s){const e=xe(s.root),{rand:t}=s;e.scale.setScalar(.91),s.dial(e,3.72,0,300),s.halo(e,6.3,"mix(h,vec3(1.,.81,.49),.31)","2.1-.65*lock").position.x=-.35,s.dust(e,16800,57,o=>{const i=t()*Za,r=o%7,n=t()+t()-1,l=r<4?2.66+n*.32:r<6?3.17+n*.14:1.79+n*.45;return[l*ei(i),l*xt(i)*.94,(t()-.5)*.24]},"mix(accent(),vec3(.62,.85,1.),f*f)*.68"),s.mesh(e,new bt(1,3.54,160),s.shader(`
    float r=length(local.xy*vec2(1.,1.064)),w=cloud(local*3.);
    float belts=.47*line(r-2.66,4.)+.24*line(r-3.17,11.)+.13*line(r-1.79,4.);
    gl_FragColor=vec4(h,belts*(.58+w)*(.78+.22*sin(r*82.+w*6.)));`));const a=xe(e);return s.halo(a,1.85,"m","1.+lock").position.set(2.2,0,.16),qt(a,.14,.012,s.brass).position.set(2.2,0,.16),(o,i,r)=>{e.rotation.set(.95+r*.83,.21,-.33+i*1.52,"ZXY"),a.rotation.z=.34+o*.21}}function Id(s){const e=xe(s.root);e.rotation.set(.19,-.24,.15),s.dial(e,2.79,.08,240),$r(e,s.brass,12,2.34,2.59,.094,.035,.017,0,!1),qt(e,2.3,.047,s.obsidian),s.mesh(e,new Ye(2.4,128),s.shader(`
    vec2 q=local.xy*vec2(.52,.63); float r=length(q);
    gl_FragColor=vec4(mix(h+.24,vec3(.34,.58,1.),smoothstep(.06,.68,r))*spiral(q)*1.8,1.);`)).position.z=-.29,s.halo(e,2.55,"h","1.5").position.z=-.21;const t=new W(1,1,16,40),a=s.shader(`float bevel=min(st.x,1.-st.x),edge=min(bevel,st.y);
    float grain=.93+.07*sin(845.*length(local.xy)+17.*st.x);
    float polish=line(st.x-.72+.38*st.y,6.)+.4*line(st.y-.1,7.);
    vec3 slate=vec3(.063,.093,.14)*(.53+st.x+polish);
    vec3 trim=mix(h,vec3(1.),.23)*(.46+.49*polish)*smoothstep(.84,.99,st.x);
    gl_FragColor=vec4(grain*(slate+trim)+h*(.56*line(st.y,82.)+.31*line(edge,76.)),1.);`,!0,`
      float aperture=clamp(1.38+1.53*a+.29*lock,.26,2.03);
      float ang=st.x*.52359878+.8*st.y-.19*st.y*st.y-.42*a;
      float r=mix(aperture,2.36,st.y);
      p=vec3(r*cos(ang),r*sin(ang),.015+.043*st.x);`),o=new V(.046,.046,.09,18);for(let i=0;i<12;i++){const r=xe(e);r.rotation.z=(i+.5)*et/6,s.mesh(r,t,a).frustumCulled=!1;const n=s.mesh(r,o,s.obsidian);n.rotation.x=et/2,n.position.x=2.46}return s.dust(e,590,86,()=>[(s.rand()-.5)*4.4,s.rand()*5,s.rand()*1.34+.1],"mix(accent(),mint(),f)*smoothstep(0.,.6,2.45-length(local.xy))","p.y=mod(p.y-time*(.57+f)+b,5.)-2.5;"),(i,r)=>{e.rotation.z=.15+r*.42+.024*xt(i*.4)}}function Td(s){const e=xe(s.root);e.scale.setScalar(.81),e.position.y=-.29;const t=Array.from({length:5},(a,o)=>{const i=s.plate(e,3.65,3.16,0,`
      col+=mix(h,vec3(.45,.7,1.),length(q)*.72)*spiral(q*vec2(1.,1.19))*1.28;
      ${o===2?`float ray=q.y-.6*q.x+.17;
        col+=vec3(1.,.067,.14)*(.096+1.9*line(ray,124.)+.5*line(ray,15.)+.67*line(edge,52.));`:""}`);return s.halo(i,1.42,o===2?"vec3(1.,.12,.21)":"h"),s.dust(i,180,51,()=>[(s.rand()-.5)*3.58,(s.rand()-.5)*3.1,0]),i});return(a,o,i,r)=>{e.rotation.set(.34,.81+.04*xt(a*.32),-.09),t.forEach((n,l)=>{const c=l===2?Math.max(0,.64-i)+.34*r:0;n.position.set((l-2)*o*.79,c*1.91,(l-2)*(1.12-.43*r)),n.rotation.z=c*.38})}}const Ad=new Map([["constellation_recall",[["Viewing Azimuth","Depth Focus",.58,.46,bd],["Meridian Yaw","Ecliptic Tilt",.44,.64,xd]]],["blink_spotter",[["Curvature Fit","Target Aim",.64,.5,Sd],["Intercept X","Intercept Y",.42,.58,Md]]],["radio_triangulation",[["Array Azimuth","Beam Elevation",.62,.48,kd],["Phase Delay A","Phase Delay B",.52,.6,Pd]]],["coronagraph_mask",[["Occulter X","Occulter Y",.5,.5,_d],["Null Phase","Disk Tilt",.6,.44,Cd]]],["exposure_stacker",[["Shutter Aperture","Sigma Clip",.66,.52,Id],["Stack Align","Eject Bad Frame",.54,.22,Td]]]]);function zd(s,e){return ti(Ad.get(s)?.[e==="b"?0:1],.35)}function ti(s,e){if(!s)return null;const[t,a,o,i,r]=s,n=yd(),l=r(n);return{root:n.root,cameraPos:[0,e,8.8],cameraLookAt:[0,0,0],fov:40,tuneLabel:t,tuneBLabel:a,update(c){const d=c.tune01-o,h=c.tuneB01-i,p=c.reducedMotion?0:c.t,f=vd(-14*(d*d+h*h));return n.frame(p,d,h,f,1-te.smoothstep(c.warmth01,.22,.9)),n.root.rotation.set(-c.pointerY*.05,c.pointerX*.08,0),l(p,d,h,f),f},dispose(){const c=new Set([n.brass,n.obsidian,n.glass]);n.root.traverse(d=>{(d instanceof U||d instanceof Ee||d instanceof Ls)&&(c.add(d.geometry),Array.isArray(d.material)?d.material.forEach(h=>c.add(h)):c.add(d.material))}),c.forEach(d=>d.dispose()),n.root.clear()}}}const{attach:qr,casting:Ba,ring:ct}=ia,{PI:Xe,sin:Pe,cos:dt}=Math,Qt=Xe*2,Wt=(s,e)=>Array.from({length:s},(t,a)=>e(a)),ne=(s,e=0,t=0,a=0)=>qr(s,new H,e,t,a);function Ld(s){const{mesh:e,shader:t,halo:a}=s;let o;function i(l,c,d){const h=e(l,o??=new _e(1,64,40),d);return h.scale.setScalar(c),h}function r(l,c,d=!1){const h=ne(l),p=d?"vec3(.39,.73,1.)":"h";return i(h,c,t(`vec3 q=local*5.+time*.13; float s=noise3(q+noise3(q*1.7));
      float cell=cloud(6.*q+2.*s), heat=.61*s+.83*cell+.21*noise3(q*22.);
      vec3 fire=mix(${p}*vec3(.54,.24,.14),${p},smoothstep(.41,.89,heat));
      fire+=vec3(1.,.94,.83)*smoothstep(.82,1.17,heat);
      gl_FragColor=vec4(fire*(.42+.73*sqrt(face))+.52*pow(rim,3.)*${p},1.);`,!0)),e(h,new W(2,2),t(`vec2 q=local.xy;
      float d=length(q),u=atan(q.y,q.x+.00001),e=abs(d-.4);
      float plume=cloud(vec3(q/max(.01,d)*9.,d*5.-time*.31));
      float rays=sq(sin(53.*u+plume*5.))+.5*sq(sin(127.*u));
      gl_FragColor=vec4(${p},(.29+sq(plume)*rays*1.93)*line(e,14.)+.68*line(e,76.));`,!1,"",!0)).scale.setScalar(c*2.5),a(h,1.15+c*7.6,p,"1.46"),h}function n(l,c,d=160){const h=e(l,new W(1,1,d,1),t(`float d=abs(st.y-.5);
      float wake=line(st.x-fract(.23*time),27.);
      gl_FragColor=vec4(h+.32,(.46*exp(-6.*d)+1.7*exp(-28.*d))*(.81+.42*lock+.54*wake));`));h.frustumCulled=!1;const p=h.geometry.attributes.position;return f=>{for(let m=0;m<=d;m++){const{x:u,y:v,z:g}=f(m/d);p.setXYZ(m,u,v+c,g),p.setXYZ(m+d+1,u,v-c,g)}p.needsUpdate=!0}}return{...s,ball:i,star:r,ribbon:n}}function Br(s,e){const t=ne(s.root,0,e?.53:.42);t.rotation.set(-.98,0,e?.14:0,"ZXY");const a=(r,n)=>e?-1.02/Math.hypot(r+.89,n,.43)-.81/Math.hypot(r-1.17,n,.38):-1.32/Math.hypot(r,n,.48),o=new W(1,1,192,112),i=o.attributes.position;for(let r=0;r<i.count;r++){const n=i.getX(r),l=i.getY(r),c=.1+4.1*(l+.5),d=e?n*9:c*dt(n*Qt),h=e?l*6.7:c*Pe(n*Qt);i.setXYZ(r,d,h,a(d,h))}return o.computeVertexNormals(),s.mesh(t,o,s.shader(`vec2 q=st*vec2(${e?"42.,32.":"72.,24."});
    float grid=max(ruling(q.x),ruling(q.y));
    float fall=1.-smoothstep(3.55,4.52,length(local.xy));
    float wave=line(fract(-local.z*3.-time*.21)-.5,9.);
    float contour=ruling(local.z*8.);
    gl_FragColor=vec4(mix(h,vec3(.32,.54,1.),.43*rim),fall*(.03+.16*rim*rim+.35*grid+.17*contour+.21*wave));`)),{bed:t,potential:a}}function Dd(s){const{bed:e}=Br(s,!1);s.dial(e,4.12,-.35,320),s.mesh(e,new _e(1,96,48),s.glass).scale.set(1.73,1.73,.42),s.star(e,.31).position.z=-2.35,s.dust(e,2700,76,()=>{const a=s.rand()**2,o=s.rand()*Qt;return[a*dt(o),a*Pe(o),-2.35+s.rand()*a]});const t=Wt(3,()=>s.mesh(e,new W(1,1,256,1),s.shader(`
      float d=abs(st.y-.5), caustic=.5+.5*sin(st.x*25.13274+time*.31);
      float focus=exp(-abs(b)*10.), ray=ruling(st.x*140.);
      float l=exp(-d*(7.+focus*58.))*(.48+focus*1.6)+.26*exp(-d*6.);
      gl_FragColor=vec4(h+.31,(l+.17*ray)*mix(.21+.79*smoothstep(.22,.6,caustic),1.,lock));`,!1,`float t=st.x*6.2831853,r=1.38+p.y*.46+a*.39*cos(3.*t)+b*.47*sin(t*2.);
      p=vec3(r*cos(t),r*sin(t),b*.6*cos(t*3.));`)));return(a,o,i,r)=>t.forEach((n,l)=>{n.rotation.z=a*.053+(l-1)*o*4,n.scale.setScalar(1.36+(l-1)*(.57*(1-r)+.32*i)),n.position.z=(l-1)*(.47*(1-r)+i)})}function Ed(s){const e=ne(s.root);e.rotation.set(.24,.99,-.17,"ZXY"),s.star(e,.13).position.z=-3.1;const t=Wt(3,o=>{const i=1.16+o*.29,r=ne(e);Ba(r,s.obsidian,16,i,i+.22,.32,.014,.022,0,!1),Ba(r,s.brass,8,i+.02,i+.15,.36,.088,.013,0,!1);for(const l of[-.21,.21])ct(r,i,.034,s.brass).position.z=l;s.dial(r,i+.21,.21),s.star(r,.046).position.set(0,i+.2,.22);const n=Wt(50,l=>{const c=Math.min(l,49-l)/24,d=o===1?c*c:1-c*c;return new rt(c*i,(l<25?1:-1)*(.034+.29*d))});if(s.mesh(r,new Ps(n,96).rotateX(Xe/2),s.glass),o===2){const l=n.map(({x:c,y:d},h)=>new rt(c,h<25?.45-.07*(c/i)**2:-d+.012));s.mesh(r,new Ps(l,96).rotateX(Xe/2),s.glass),ct(r,i,.024,s.brass).position.z=.38}return r}),a=s.dial(e,.84,3.25,100);return s.mesh(a,new Ye(.77,90),s.shader(`
    float r=length(local.xy),d=r-abs(b*1.8);
    gl_FragColor=vec4(h+.19,.13*ruling(8.*r)+line(d,54.)+.43*line(d,9.));`)),s.halo(a,2.71,"h",".1+1.6*lock"),s.mesh(e,new W(1,1,96,4),s.shader(`
    float ray=ruling(st.x*18.), shoulder=line(fract(st.x*18.+.5)-.5,13.);
    gl_FragColor=vec4(h+.21,.035+.086*ruling(st.x*72.)+.93*ray+.39*shoulder);`,!1,`float i=st.y*4., phi=st.x*6.2831853+st.y*a*3., rack=1.84+b*1.25;
    float r=i<.5?0.:i<1.5?.86:i<2.5?1.17:i<3.5?.73:b*1.8;
    p=vec3(r*cos(phi),r*sin(phi),i<.5?-3.1:i>3.5?3.25:(i-2.)*rack);`)),(o,i,r)=>{const n=1.84+r*1.25;t.forEach((l,c)=>{l.position.z=(c-1)*n,l.rotation.z=i*(c-1)*5+o*.05})}}function Or(s,e,t){s.dust(e,16500,63,a=>{const o=s.rand(),i=t*o,r=s.rand()+s.rand()-1,n=Xe*(a%2)+6.7*Math.log(1+o*2.4)+r*(a%5?.68:4);return[i*dt(n),i*Pe(n),(s.rand()-.5)*(.09+.24*(1-o)**4)]}),s.mesh(e,new W(2,2),s.shader(`float r=length(local.xy);
    vec2 q=local.xy/max(.0001,r); float angle=6.7*log(1.+r*2.4);
    float lane=dot(q,vec2(-sin(angle),cos(angle)));
    float gas=noise3(vec3(local.xy*15.,time*.04));
    gl_FragColor=vec4(mix(h,vec3(.44,.55,1.),r),
      (1.-smoothstep(.72,1.,r))*(.36*exp(-19.*lane*lane)*gas+.27*exp(-5.*r)));`)).scale.setScalar(t),s.star(e,t*.087)}function Di(s,e){const{bed:t,potential:a}=e?{bed:ne(s.root),potential:()=>0}:Br(s,!0);if(e){t.rotation.set(-1.06,0,.19,"ZXY"),Or(s,t,4.05);for(const d of[-2.32,1.94]){const h=ne(t,d,-.46,.22);s.dust(h,880,97,()=>Wt(3,()=>.48*(s.rand()+s.rand()-1))),s.ball(h,.51,s.glass)}}else s.star(t,.32).position.set(-.89,0,-2.42),s.star(t,.23,!0).position.set(1.17,0,-2.3);const o=s.star(t,.091),i=s.ribbon(t,.25),r=ne(t),n=ne(t),l=new Q(1,0,0);s.dust(n,485,92,()=>[s.rand(),s.rand()-.5,s.rand()-.5],"mix(accent(),vec3(1.),.53)*(1.-abs(local.x))",`
      float age=fract(position.x+time*1.51);
      p=vec3(-age,position.y*age*.54,position.z*age*.54);`),s.mesh(o,new aa(.134,.44,8).rotateZ(-Xe/2),s.brass),s.halo(o,2.87,"h","1.8"),r.rotation.set(.36,-.72,0),s.dial(r,.5,0,50),ct(r,.31,.024,s.shader("gl_FragColor=vec4(mix(h,m,lock),1.);")),s.mesh(r,new Ye(.39,64),s.glass);const c=new Q;return(d,h,p,f)=>{const m=b=>{const y=7.6*(b-.5),w=-1.54+2.95*b+3.5*h*b+(e?0:1.34*Pe(Qt*b));return c.set(y,w,a(y,w)+.16+(e?1.97:.17)*Pe(Xe*b)+p*b*2.48)},u=(.42+d*(.16+.14*p))%1,v=u-.043*Pe(Qt*u);i(m),o.position.copy(m(v)),n.position.copy(o.position);const g=m(v+.001).sub(o.position).normalize();n.quaternion.setFromUnitVectors(l,g),o.quaternion.copy(n.quaternion),n.scale.setScalar(.32+1.37*Math.exp(-64*(v-.5)**2)),r.position.set(3.8,1.41,a(3.8,1.41)+.16),r.rotation.z=d*.54,r.scale.setScalar(1+f*.14)}}function Ei(s,e){const t=ne(s.root,0,e?0:.46),a=s.star(t,e?.79:1.77),o=Wt(2,n=>{const l=2.43+.82*n,c=ne(t),d=ne(c);if(s.ball(d,1,s.shader(`float band=noise3(local*vec3(4.,4.,19.)+time*.09);
      gl_FragColor=vec4(vec3(.008,.015,.035)+h*(.057*band+.63*pow(rim,4.)),1.);`,!0)),n||(s.mesh(d,new bt(1.21,2.13,144),s.shader(`
      float r=length(local.xy);
      float dust=.41+.28*sin(r*43.)+.14*sin(r*91.);
      if (abs(r-1.74)<.047) discard;
      gl_FragColor=vec4(mix(h,vec3(1.),.29)*dust,1.);`)).rotation.x=.55),e){ct(c,l,.033,s.brass),ct(c,l-.11,.069,s.glass),s.dial(c,l+.14);for(const h of[-1,1])s.star(c,.051).position.x=h*l}else ct(c,l,.009,s.glass);return{radius:l,world:d,track:c,tilt:.17-.32*n,size:n?.68:1,offset:(n?-1:1)*(e?Math.asin(.54/l):.32),period:(l/2.43)**1.5}});if(e){t.scale.setScalar(.85);const n=ne(t);n.rotation.set(-.83,.31,-.52),Ba(n,s.brass,12,3.55,3.64,.082,.049,.016,0,!1),s.dial(n,3.52);for(const l of[-.54,.54])s.star(t,.043,!0).position.set(l,0,.85)}if(!e){const n=s.plate(s.root,7.76,1.37,.21,`
      col+=h*(.3*line(q.x,95.)+.24*line(q.y-.51,42.));`);n.position.y=-2.18}const i=e?null:s.ribbon(s.root,.124,384),r=new Q;return(n,l,c)=>{a.rotation.y=n*.084;const d=.45/(1+.85*l),h=n*d+l*3.5,p=.225+c*.235;o.forEach(({radius:f,world:m,track:u,tilt:v,period:g,offset:b,size:y},w)=>{u.rotation.set(Xe/2+(e?1.93*c:v),0,w?-.16:.08,"ZXY");const S=h/g+b;m.position.set(f*Pe(S),f*dt(S),0),m.scale.setScalar(p*y)}),i?.(f=>{let m=0;for(const{radius:u,tilt:v,period:g,offset:b,size:y}of o){const w=(h+(f-.5)*40*d)/g+b;if(dt(w)<=0)continue;const S=u*Math.hypot(Pe(w),dt(w)*Pe(v)),x=p*y,k=1-te.smoothstep(S,1.77-x,1.77+x),M=y===1?.35*(1-te.smoothstep(S,1.77-2*x,1.77+2*x)):0;m+=(k+M)*x*x*(.48+.52*Math.sqrt(Math.max(0,1-(S/1.77)**2)))}return r.set(7.5*(f-.5),-1.83-.89*(1-Math.exp(-8*m)),.25)})}}function Rd(s){const e=ne(s.root,0,.32);e.rotation.x=-.72,s.dial(e,3.29);const t=ne(e),a=s.star(t,.78),o=s.star(t,.36,!0),i=ne(s.root,0,.32,.45);ct(t,.11,.018,s.brass),ct(i,.18,.023,s.brass);for(const c of[0,Xe/2])s.mesh(i,new V(.013,.013,.68),s.brass).rotation.z=c;const r=s.mesh(t,new W(1,1,160,80),s.shader(`
    vec3 normalView=unit(cross(dFdx(V),dFdy(V)));
    float edge=1.-min(1.,abs(dot(normalView,unit(V))));
    float filament=pow(.5+.5*cos(st.y*94.24778+st.x*16.-time*2.),6.);
    gl_FragColor=vec4(mix(h,vec3(.32,.68,1.),st.x),.048+.74*edge*edge+.23*filament);`,!1,`float x=p.x*2.,r=sqrt(max(0.,1.-x*x))*(.12+1.62*abs(x))*(1.-x*.32);
    p=vec3(x*2.,r*cos(st.y*6.2831853),r*sin(st.y*6.2831853));`)),n=s.mesh(t,new W(1,1,144,40),s.shader(`
    float x=st.x,u=st.y*6.2831853, wind=5.*u-29.*x+time*4.;
    float knot=pow(.5+.5*cos(wind+sin(11.*x-time)),6.);
    float core=line(x-.51,5.);
    gl_FragColor=vec4(mix(h,vec3(.34,.67,1.),smoothstep(.34,.91,x))+.21,.13+.47*knot+.19*core);`,!1,`float x=st.x,u=st.y*6.2831853, r=.069+.13*sq(2.*x-1.);
    p=vec3(x,r*cos(u)+.25*sin(6.2831853*x)*x,r*sin(u)+.09);`));s.dust(n,1300,53,()=>[s.rand(),s.rand()-.5,s.rand()-.5],"mix(accent(),vec3(.46,.79,1.),local.x)",`
    float x=fract(position.x+time*.38), angle=x*17.+time;
    p=vec3(x,.26*sin(6.2831853*x)*x+.12*cos(angle),.12*sin(angle)+.09);
    p.yz+=.18*position.yz;`);const l=ne(t);return l.rotation.x=.27,s.dust(l,2600,57,()=>{const c=s.rand()*Qt,d=.41+s.rand()*.39;return[d*dt(c),d*Pe(c),s.rand()*.08]}),(c,d,h)=>{const p=2.77+d*1.36,f=.61+h*.81,m=-p*f/(1+f),u=p+m;t.position.set(d*.84,h*1.13,0),t.rotation.z=c*.38+.24,n.position.x=m,n.scale.x=p,a.position.x=m,o.position.x=l.position.x=u,l.rotation.z=c*1.34,o.scale.setScalar(Math.cbrt(f/.61)),r.scale.x=p/2.52,r.position.x=m+.58*p}}function $d(s){const e=ne(s.root,0,-1.41);e.rotation.x=-1.39,s.dial(e,3.13,.1,360),Ba(e,s.obsidian,12,2.81,3.23,.14,.02,.014,0,!1);for(const i of[2.78,3.23])ct(e,i,.038,s.brass);const t=ne(s.root,0,1.27),a=ne(s.root,0,1.27,.18);s.dial(a,.54,0,60),s.ball(a,.18,s.brass),s.mesh(s.root,new V(.044,.24,2.81),s.brass).position.y=-.1;for(const i of[-.081,.081]){const r=s.mesh(t,new V(.032,.032,6.32),s.brass);r.rotation.z=Xe/2,r.position.y=i}const o=[-1,1].map(i=>{const r=ne(t),n=ne(r,0,-1.58);return s.ball(r,.127,s.brass),s.mesh(r,new V(.014,.014,1.58),s.brass).position.y=-.79,s.dial(n,.86,0,90),s.star(n,.49,i>0),ct(n,.73,.028,s.brass),s.ball(n,.72,s.glass),ct(n,.74,.017,s.brass).rotation.y=.97,{joint:r,pan:n,side:i}});return(i,r,n,l)=>{const d=-.16*((2.22-1.17*r)*(1+.53*n)-(2.22+1.17*r)*(1-.53*n))+.036*(1-l)*Pe(i*2);t.rotation.z=d;for(const{joint:h,pan:p,side:f}of o)h.position.x=f*2.22-1.17*r,h.rotation.z=-d,p.scale.setScalar(Math.cbrt(1+.53*f*n)),p.rotation.y=.37*Pe(i*.41)}}function Wr(s,e,t,a){s.mesh(e,new W(2,2),s.shader(`
    float r=length(local.xy),beat=fract(${a}),d=fract(3.*r-beat+.5)-.5;
    float fade=1.-smoothstep(.21,1.,r);
    gl_FragColor=vec4(mix(h,vec3(.45,.72,1.),${t%2}.0),fade*(.91*line(d,14.)+.17*line(d,3.)));`))}function Fd(s){const e=ne(s.root);e.rotation.set(-1.04,-.11,-.36,"ZXY"),Or(s,e,1.74);const t=new Q(-3.41,-.36,-3.2);s.star(s.root,.16,!0).position.copy(t);const a=Wt(4,o=>{const i=o*Xe/2+.46,r=dt(i),n=Pe(i),l=new Q(1.33+1.84*r,1.8*n,2.04),c=new In(t,new Q(-2,n*(2+o*.46),-2),new Q(r*2.68,n*2.84,.71),l),d=c.getLength()/10,h=d*Pe(2*o),p=s.star(s.root,.103);p.position.copy(l),s.dial(p,.24,0,30);const f=`.38*time+.53+${(o*.54).toFixed(3)}*a+(${h.toFixed(5)})*b`;return Wr(s,ne(s.root,l.x,l.y,l.z),o,f),s.mesh(s.root,new Ve(c,128,.074,12),s.shader(`
      float d=abs(st.x-fract(${f}));
      gl_FragColor=vec4(h+.19,.072+.52*pow(face,12.)+.83*exp(-31.*d));`)),s.mesh(s.root,new Ve(c,128,.014,6),s.shader("gl_FragColor=vec4(h+.25,.82);")),{arc:c,image:p,bead:s.star(s.root,.057),skew:h}});return(o,i,r,n)=>{e.rotation.z=-.36+.051*o,a.forEach(({arc:l,bead:c,image:d,skew:h},p)=>{const f=(.38*o+.53+i*p*.54+r*h+2)%1;l.getPointAt(f,c.position),d.scale.setScalar(.81+(.64+n)*f**10)})}}function qd(s){const e=ne(s.root);e.rotation.x=-.44,s.ball(e,.73,s.obsidian);const t=s.mesh(e,new W(1,1,320,64),s.shader(`
    float fold=pow(.5+.5*cos(st.y*119.38+time),8.);
    float edge=exp(-abs(st.y-.5)*67.);
    gl_FragColor=vec4(mix(h,vec3(.38,.57,1.),st.y),.046+.19*fold+edge+.19*pow(abs(cos(st.x*12.566)),28.));`,!1,`float t=st.x*6.2831853,d=p.y*3.141593,r=2.69*cos(d);
    vec2 q=vec2(cos(t),sin(t)); p=vec3(q*q*q*r,sin(d)*1.44);`)),a=Wt(4,o=>{const i=ne(e);return Wr(s,i,o,`(time*3.1+${o}.0*b*3.6)/6.2831853`),{image:i,light:s.star(i,.133)}});return s.dial(e,3.04,0,300),s.mesh(e,new _e(.92,80,48),s.glass),s.halo(e,4.51,"h",".86+lock"),(o,i,r)=>{t.rotation.z=o*.16+.34,a.forEach(({image:n,light:l},c)=>{const d=t.rotation.z+c*Xe/2+i*1.58,h=o*3.1+c*r*3.6;n.position.set(2.69*dt(d),2.69*Pe(d),.49*Pe(r*4+c*Xe)),l.scale.setScalar(.69+1.16*(.5+.5*dt(h))**4)})}}function Bd(s){const e=ne(s.root),t=ne(e),a=ne(s.root);e.rotation.z=-.38,t.rotation.z=.47,a.rotation.set(-1.15,0,.34,"ZXY"),s.star(e,.48,!0),s.dial(a,2.96,0,240),ct(a,2.69,.031,s.brass);for(const n of[-1,1]){const l=ne(t,0,n*.47);s.halo(l,2.13,"mix(h,vec3(1.),.61)","1.29"),ct(l,.147,.018,s.glass).rotation.x=Xe/2}const o=s.star(a,.096),i=s.star(a,.052,!0);s.mesh(a,new bt(.62,2.67,144),s.shader(`
    float r=length(local.xy),q=atan(local.y,local.x);
    float wave=fract(r*2.-time*(.8+.51*b)-a-.74*b);
    gl_FragColor=vec4(h,(.23+.46*sq(cos(q-time*2.12)))*line(wave-.5,14.)+.09*ruling(q*18.));`));const r=s.shader("gl_FragColor=vec4(mix(h,vec3(.24,.56,1.),.42),.11+.42*face*face);");for(const n of[1.32,2.11]){const l=new Ct(Wt(65,d=>{const h=.32+(Xe-.64)*d/64;return new Q(n*Pe(h)**3,n*Pe(h)**2*dt(h),0)})),c=new Ve(l,80,.009,5);Wt(12,d=>s.mesh(t,c,r).rotation.y=Qt*d/12)}for(const n of[-1,1]){const l=ne(t);l.rotation.z=n>0?0:Xe;for(const c of[.085,.34,.82]){const d=s.mesh(l,new V(c,.042,3.12,72,1,!0),s.shader(`
        float wave=.5+.5*sin(st.y*49.-time*(7.+b*6.));
        float strands=ruling(43.*st.x+st.y*1.6-time*.29);
        float shock=pow(wave,9.);
        gl_FragColor=vec4(mix(vec3(.23,.58,1.),h,st.y),(.14+.44*rim*rim+.28*strands+.46*shock)*(1.-st.y*st.y));`));d.position.y=1.56}}return(n,l,c,d)=>{e.rotation.y=n*2.12+.36,t.rotation.z=.47+l*.64;const h=e.rotation.y+l*Qt+c*(1.35*n+1.2);o.position.set(2.72*dt(h),2.72*Pe(h),0),i.position.set(2.91*dt(e.rotation.y),2.91*Pe(e.rotation.y),0),o.scale.setScalar(1+.68*d)}}function Od(s){const e=ne(s.root,0,-.36);e.scale.setScalar(.88),e.rotation.set(.47,-.16,-.045);const t=s.plate(e,7.53,5.23,0);t.rotation.x=-Xe/2,t.position.y=-1.31;for(const i of[-1,1]){const r=s.dial(e,.32,0,40);r.position.set(i*3.58,-.37,2.44),s.halo(r,1.42)}const a=s.shader(`float d=1.-st.y;
    vec3 glow=mix(h,vec3(.47,.74,1.),smoothstep(-2.,2.,local.z));
    float crest=exp(-d*91.)+.43*exp(-d*17.);
    float echo=line(d-.14,114.)+.51*line(d-.24,93.);
    glow*=.86+.44*sq(cos(local.z*2.-time*1.7));
    gl_FragColor=vec4(vec3(.012,.029,.048)+glow*(.018+.38*echo+crest*(.83+.41*lock))+.19*crest,1.);`,!0,`float j=float(gl_InstanceID), z=j/47.-.5, x=p.x*7.1;
    float dx=x-3.5*a-6.*b*z-.36*(1.-lock)*sin(time*2.+j*.87);
    float pulse=exp(-sq(dx*2.7))+.37*exp(-sq((dx+.43)*2.1));
    float ripple=noise3(vec3(x*9.,j,time*.74))-.5;
    float height=pulse*(1.39+.34*cos(j*.46-time*2.)+.56*ripple)+.12*ripple+.38*exp(-sq((dx-1.14-.35*b)*3.2));
    p=vec3(x,height+(st.y-1.)*1.94-z*1.29,z*4.86);`),o=qr(e,new ge(new W(1,1,320,1),a,48));return o.frustumCulled=!1,o.geometry.addEventListener("dispose",()=>o.dispose()),(i,r,n)=>{e.rotation.y=-.16+.23*n,e.rotation.z=.061*r+.031*Pe(i*.31)}}const Wd=new Map([["lens_focus",[["Caustic angle","Focal plane",.68,.39,Dd],["Ring phase","Focus distance",.37,.72,Ed]]],["gravity_slingshot",[["Launch angle","Thrust",.61,.44,s=>Di(s,!1)],["Azimuth","Speed",.42,.69,s=>Di(s,!0)]]],["exoplanet_transit",[["Period","Radius ratio",.69,.55,s=>Ei(s,!1)],["Phase","Inclination",.32,.74,s=>Ei(s,!0)]]],["binary_mass_scale",[["Orbit radius","Mass ratio",.56,.36,Rd],["Lever arm","Counterweight",.64,.48,$d]]],["einstein_cross",[["Time delay","Cadence",.43,.73,Fd],["Caustic phase","Flash delay",.71,.44,qd]]],["pulsar_echo",[["Detector phase","Beat rate",.39,.62,Bd],["Phase","Period",.66,.34,Od]]]]);function Hd(s,e){const t=Wd.get(s)?.[e==="b"?0:1];if(!t)return null;const[a,o,i,r,n]=t,l=ti([a,o,i,r,c=>n(Ld(c))],0);return l&&{...l,cameraPos:[0,0,10],fov:37}}const{attach:Gd,ring:Hr}=ia,{PI:Pt,sin:tt,cos:cs}=Math,zs=Pt*2,we=(s,e=0,t=0,a=0)=>Gd(s,new H,e,t,a),yt="vec3(.21,.72,1.)",Ho="vec3(1.,.073,.17)";function Gr(s,e,t){const a=we(e);return s.mesh(a,new _e(t,72,48),s.shader(`
    vec3 q=unit(local)*5.7+time*.12;
    float cell=noise3(q+noise3(q*1.6)),boil=cloud(q*4.6+cell*3.);
    float flux=.56*cell+.79*boil+.2*noise3(q*18.);
    vec3 fire=mix(h*vec3(.66,.27,.15),h,smoothstep(.35,.91,flux));
    fire+=vec3(1.,.92,.8)*smoothstep(.72,1.19,flux);
    gl_FragColor=vec4(fire*(.43+.75*sqrt(face))+.47*pow(rim,2.4)*h,1.);`,!0)),s.halo(a,t*6.8,"h","1.65"),a}function Nd(s){const e=we(s.root,0,-.17);e.rotation.set(-.12,1.14,.12,"ZXY");const t=Gr(s,e,1.17);t.position.z=-3.1,s.dial(e,1.69,-3.1,130);const a=s.shader(`float d=length(local.xy)-1.;
    gl_FragColor=vec4(mix(h,m,lock*.58),.41*line(d,13.)+1.6*line(d,106.));`),o=Array.from({length:6},(i,r)=>{const n=r*1.01-2.12,l=s.dial(e,1.48+r*.082,n,120),c=s.mesh(l,new bt(.65,1.31,128),a);return c.position.z=.08,c});return s.dust(e,2100,57,()=>{const i=s.rand()*6.2-3.1,r=s.rand()*zs,n=.61+s.rand()*.67;return[n*cs(r),n*tt(r),i]},"accent()*(.19+.78*sq(cos(.5*(time*(2.6+a*3.)-(local.z+3.1)*(1.26+b)))))"),(i,r,n)=>{const l=i*(2.6+r*3);t.scale.setScalar(1+.124*cs(l)),o.forEach((c,d)=>{const h=.5+.5*cs(l-(d+1)*(1.26+n));c.scale.setScalar(.68+d*.061+.51*h)})}}function Ud(s){const e=we(s.root,0,.078),t=l=>Math.log2(1+l*.36)*3.54-2.41,a=l=>1.24*l,o=l=>.58*l,i=l=>-.49*l;for(const l of[-1,1]){const c=h=>new Q(a(h),o(h)+l*.56,i(h)-.12),d=new Xo(c(t(0)),c(t(5)));s.mesh(e,new Ve(d,1,.028,10),s.brass)}const r=Array.from({length:6},(l,c)=>{const d=t(c),h=1.04-c*.081,p=s.plate(e,1.68*h,1.94*h,i(d),`
      float r=length(q*vec2(.88,1.)),pulse=fract(time*.46);
      col+=h*(.68*line(r-pulse,26.)*(1.-pulse)+.16*line(r-.57,74.));`);p.position.set(a(d),o(d),i(d)),p.rotation.y=-.37;const f=Gr(s,p,h*.19);return s.halo(p,h*2.7,"h","1.2"),s.dial(p,h*.57,0,70),f}),n=s.dial(e,.89,.1,100);return n.rotation.y=-.37,(l,c,d)=>{const h=t(3+c*4.2);n.position.set(a(h),o(h),i(h)+.13),n.scale.setScalar(1+d*.62),r.forEach((p,f)=>p.scale.setScalar(1+.15*tt(l*2.6+f*.94)))}}function Vd(s){const e=we(s.root);e.rotation.set(.16,.91,.17,"ZXY");const t=we(e,0,0,-1.34),a=s.halo(t,4.7,"mix(h,vec3(1.),.36)","1.91"),o="clamp(1.02+a*1.3+.38*sin(time*1.16),.15,1.9)",i=s.mesh(t,new W(1,1,152,52),s.shader(`
    gl_FragColor=vec4(h,(.042+.14*ruling(st.x*40.)+.11*ruling(st.y*14.))*(1.-st.y));`,!1,`
      float D=${o},theta=st.x*6.2831853,r=st.y*sqrt(D*D+6.6*D);
      p=vec3(r*cos(theta),r*sin(theta),(r*r-D*D)/(2.*D));`));return i.frustumCulled=!1,[-.35,.49,1.54,2.55].forEach((r,n)=>{const l=r.toFixed(2),c=s.mesh(t,new W(5.5,5.5,40,40),s.shader(`
      float D=${o},r=length(local.xy),d=length(local)-local.z-D;
      float w=cloud(local*2.6+2.3),grain=noise3(local*32.);
      float env=1.-smoothstep(2.27,2.75,r);
      vec3 tint=mix(h,${yt},smoothstep(0.,2.8,local.z)*.81);
      float echo=.68*line(d,8.)+1.64*line(d,67.);
      gl_FragColor=vec4(tint,env*(.094*w+.21*smoothstep(.42,.8,w)+echo*(.26+w*grain*2.)));`,!1,`p.z=${l}+p.y*b*${(n*.27-.38).toFixed(2)};`));c.frustumCulled=!1}),s.dial(t,2.41,-.56,200),(r,n,l,c)=>{a.scale.setScalar(3.2+c*1.5+.18*tt(r*2.32))}}function jd(s){const e=we(s.root);e.rotation.z=.29;const t=we(e),a=new _e(1,144,104),o=s.shader(`
    vec3 p=local*2.17;
    float w=cloud(p),f=cloud(p*2.43+w*2.4),lane=abs(w+.21*f-.594);
    float filament=exp(-lane*94.)+.31*line(lane-.044,126.);
    float knots=smoothstep(.37,.73,f),heat=.12+filament*(.49+1.39*knots);
    vec3 col=mix(vec3(1.,.18,.066),h,.37+f*.59);
    gl_FragColor=vec4(col,heat*(.19+rim*.88)*(.36+.77*knots));`,!1,`
      float warp=cloud(p*3.+1.42); p*=1.53+warp*1.1;
      p.x*=1.24; p.y*=.87;`);for(let n=0;n<3;n++){const l=s.mesh(t,a,o);l.rotation.y=n*2.13,l.scale.setScalar(1-n*.125)}s.dust(t,5500,66,()=>{const n=zs*s.rand(),l=2*s.rand()-1,c=Math.sqrt(1-l*l),d=1.48+s.rand()*.76;return[c*d*cs(n)*1.24,l*d*.87,c*d*tt(n)]},"mix(accent(),vec3(1.,.28,.19),.54)*.6"),s.mesh(e,a,s.shader(`float w=cloud(local*3.+time*.07);
    gl_FragColor=vec4(${yt},face*face*(.09+.81*w*w));`)).scale.set(2.03,1.49,1.65);const i=we(e);i.rotation.set(.46,0,.39);for(let n=1;n<=5;n++){const l=Hr(i,.17+n*.092,.016,s.shader(`gl_FragColor=vec4(${yt},.21+.42*rim);`));l.rotation.x=Pt/2}s.mesh(i,new W(.72,3.8),s.shader(`
    float w=abs(st.x-.5)/(.19+abs(st.y-.5));
    gl_FragColor=vec4(${yt},(.83*line(w,19.)+.34*line(w,5.))*sin(st.y*3.141593));`));const r=s.halo(i,2.8,yt,"2.1");return(n,l,c,d)=>{t.rotation.y=c*2.3+n*.074,t.scale.setScalar(1+l*.46),r.scale.setScalar(2.1+d+.22*tt(n*5.6))}}const Nr=`float field=spiral(q*vec2(1.71,2.1))+.81*spiral((q+vec2(.54,-.48))*vec2(3.2,4.1))
  +.75*spiral((q-vec2(.48,-.51))*vec2(3.,4.7))+.67*spiral((q+vec2(.56,.54))*4.)
  +.81*spiral((q-vec2(.56,.48))*4.);
  float speck=hash3(vec3(floor(q*134.),1.));
  field+=.055*cloud(vec3(q*6.,1.))+.57*smoothstep(.991,1.,speck);`;function Yd(s){const e=we(s.root),t=s.dial(e,2.53,0,220);t.rotation.x=-Pt/2,t.position.y=-1.32,s.mesh(e,new _e(2.46,112,72),s.shader(`
    float mer=ruling(st.x*36.),par=ruling(st.y*18.);
    vec3 col=mix(vec3(.29,.64,1.),h,.32);
    gl_FragColor=vec4(col,.021+.19*(mer+par)+.47*pow(rim,2.7));`));const a=new _e(2.49,48,36,Pt/2-.53,1.06,Pt/2-.42,.84),o=[-1,1].map(i=>{const r=s.mesh(e,a,s.shader(`
      vec2 q=2.*st-1.; ${Nr}
      float edge=1.-max(abs(q.x),abs(q.y));
      vec3 tint=mix(${i===1?yt:"vec3(1.,.51,.13)"},vec3(1.),lock);
      gl_FragColor=vec4(tint*(.94*field+.68*line(edge,76.)+.24*line(edge-.036,130.)+.052),1.);`));return{side:i,tile:r}});return(i,r,n)=>{e.rotation.set(.16+.058*tt(i*.4),.087*tt(i*.3),-.19),o.forEach(({tile:l,side:c})=>{l.rotation.set(c*n*.73,c*Pt*r,c*n*.94,"YXZ")})}}function si(s,e,t="mix(h,m,lock)",a=.01){const o=we(e),i=new Q(0,1,0),r=i.clone();for(const n of[!0,!1]){const l=n?a:a*6;s.mesh(o,new V(l,l,1,8,1,!0).translate(0,.5,0),s.shader(`
      float pulse=line(fract(st.y-time*.43)-.5,23.);
      gl_FragColor=vec4(${t},${n?".49+.5*pulse":"(.047+.074*pulse)*face"});`))}return(n,l)=>{r.subVectors(l,n),o.position.copy(n),o.scale.y=r.length(),o.quaternion.setFromUnitVectors(i,r.normalize())}}function Xd(s){const e=we(s.root,0,.14);e.scale.setScalar(.91);const t=[[0,0],[-.54,.48],[.48,-.51],[-.56,-.54],[.56,.48]],a=[-1,1].map(i=>{const r=i===1?yt:"vec3(1.,.54,.2)",n=s.plate(e,4.1,3.54,i*2.39,`${Nr} col+=${r}*field;`);return t.forEach(([l,c])=>s.halo(n,1.09,r,"1.47").position.set(l*2.05,c*1.77,0)),n}),o=t.map(([i,r])=>{const n=new Q(i*2.05,r*1.77,0),l=n.clone(),c=l.clone(),d=si(s,e);return()=>d(l.copy(n).applyMatrix4(a[0].matrix),c.copy(n).applyMatrix4(a[1].matrix))});return(i,r,n)=>{e.rotation.set(.19,.89+.07*tt(i*.34),-.16),a[1].position.x=r*1.45,a[1].rotation.z=n*1.3,a.forEach(l=>l.updateMatrix()),o.forEach(l=>l())}}function Zd(s){const e=we(s.root,-.35,.09);e.scale.setScalar(.95);const a=[`float w=cloud(vec3(q*3.6,.24));
      float ridge=exp(-sq((q.y+.51*q.x+w-.52)*3.));
      col+=vec3(.39,.55,1.)*ridge*(.15+.94*w*w)+h*.32*line(w-.61,25.);`,`float w=cloud(vec3(q*4.2,3.5));
      col+=vec3(1.,.42,.079)*(.08+.78*w*w)*exp(-sq((q.y-.72*q.x+.8*w-.44)*3.));`,`float w=cloud(vec3(q*5.,1.));
      float jet=abs(q.x+.52*q.y+.061*sin(q.y*8.))/(.086+abs(q.y));
      col+=vec3(.06,1.,.58)*(.9*line(jet,18.)+.83*w*line(jet,2.)+.56*exp(-dot(q,q)*8.));`].map((r,n)=>{const l=s.plate(e,3.74,3.63,(n-1)*1.99,r);if(s.dust(l,350,55,()=>[(s.rand()-.5)*3.66,(s.rand()-.5)*3.58,0]),n===1)for(let c=0;c<9;c++){const d=s.rand()*2.57-1.28;s.halo(l,1+s.rand()*1.08,"vec3(1.,.47,.1)","1.8").position.set(d,d*.65+s.rand()-.5,0)}return n===2&&s.halo(l,2.75,"m","1.65"),l}),o=we(e,0,0,3.54);s.dial(o,1.14,0,120),s.dial(o,1.06,-.22,100),s.mesh(o,new _e(.97,64,32),s.glass).scale.z=.24;const i=s.mesh(o,new aa(.93,1,64,1,!0).translate(0,.5,0),s.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.059+.16*rim*rim+.25*line(st.y-.96,22.)+.16*ruling(st.x*28.));`));return i.rotation.x=-Pt/2,(r,n,l)=>{e.rotation.set(.19,.99+.04*tt(r*.3),-.097),o.position.x=l*2.3,i.scale.y=3.54-n*3.6,a.forEach((c,d)=>{c.position.x=(d-1)*n*.77})}}function Kd(s){const e=we(s.root);e.rotation.set(.19,0,-.17),e.scale.setScalar(.91);const t=we(e),a=s.shader(`
    vec3 p=local*vec3(2.6,1.3,2.6);
    float w=cloud(p*2.3+cloud(p)*2.1),f=noise3(p*15.+w*3.);
    float edge=line(w-.58,17.),hit=line(local.y-a*3.2,17.);
    vec3 tone=mix(vec3(.12,.28,.59),h,smoothstep(.26,.69,w+.16*f));
    vec3 cut=mix(h,m,smoothstep(-.44,.34,b));
    float density=(.057+.17*rim+.094*edge)*(.28+w);
    gl_FragColor=vec4(tone*density+cut*hit*(.12+w*.45),1.);`,!1,`
      float y=p.y,w=cloud(p*vec3(2.6,1.5,2.6)),f=noise3(p*8.);
      p.xz*=.38+.96*w+.26*f;
      p.x+=.22*sin(y*2.3)+.09*cos(6.*y); p.z+=.14*cos(3.*y);
      p.y+=.36*w-.18;`),o=new V(.53,1.1,4.17,128,100,!1);for(let r=0;r<3;r++){const n=s.mesh(t,o,a);n.rotation.y=r*1.93,n.scale.set(1-r*.15,1,1-r*.15)}s.dust(t,4e3,61,()=>{const r=s.rand()*4.25-2.125,n=(1-r*.23)*(.55+.55*s.rand()),l=s.rand()*zs;return[.22*tt(r*2.3)+n*cs(l),r,n*tt(l)]},"mix(accent(),mint(),f)*(.38+.6*line(local.y-a*3.2,7.))");for(const r of[-1,1]){const n=s.dial(e,1.62-r*.33,0,150);n.position.y=r*2.21,n.rotation.x=-Pt/2}const i=we(e);return i.rotation.x=-Pt/2,s.dial(i,1.91,0,180),s.mesh(i,new Ye(1.74,128),s.shader(`
    float r=length(local.xy); gl_FragColor=vec4(mix(h,m,lock),.07+.31*ruling(r*6.)+.73*line(r-1.67,39.));`)),s.halo(e,2.45,"m","1.13+lock").position.set(-.32,0,.72),(r,n)=>{t.rotation.y=r*.12,i.position.y=n*3.2}}function Qd(s){const e=we(s.root);e.rotation.set(.21,-.37,.043);const t=we(e,0,-1.23,0);t.rotation.x=-Pt/2,s.dial(t,2.77,0,240),Hr(t,2.51,.017,s.shader("gl_FragColor=vec4(m,.83);"));const a=we(e);s.halo(a,2.1,"m","1.75"),s.dial(a,.23,0,40);const i=[[-1.42,.85,1.3],[1.36,.74,.38],[-.48,.08,-.63],[1.76,-.22,-1.7],[-1.88,.27,-2.16]].map(([l,c,d],h)=>{const p=s.halo(e,1.61-h*.12,h%2?yt:"h","1.54");p.position.set(l,c,d);const f=si(s,e,h%2?yt:"h");return()=>f(a.position,p.position)}),r=s.shader(`float r=length(local.xy);
    gl_FragColor=vec4(mix(h,${yt},.59),.74*line(r-1.,171.)+.14*line(r-1.,30.));`);[-2.16,-.63,1.3].forEach((l,c)=>{const d=we(e,0,.24,l);s.mesh(d,new bt(.9,1.1,144),r).scale.set(2.84-c*.28,1.92-c*.21,1),s.dust(d,370,54,()=>[(s.rand()-.5)*4.34,(s.rand()-.5)*2.59,0])});const n=s.halo(e,2.52,Ho,"1.7");return(l,c,d)=>{const h=c*zs+l*.58,p=te.euclideanModulo(l*.12+d+.38,1);a.position.set(2.51*cs(h),-1.23,2.51*tt(h)),i.forEach(f=>f()),n.position.set(-2.31+p*4.62,-.54+p*1.83,.48),e.rotation.y=-.37+.22*tt(h)}}function Jd(s){const e=we(s.root);for(let n=0;n<6;n++)s.dial(e,1.43+n*.139,-3.18+n*1.02,120+n*20);const a=[[-.88,.64,1.14,.63],[.89,.52,.32,.49],[-.74,-.62,-.79,.38],[.73,-.69,-1.78,.31]].map(([n,l,c,d],h)=>{const p=we(e,n,l,c),f=h%2?yt:"h",m=(g,b)=>b.set(cs(g)*d,tt(g*2)*d*.59,0),u=new Ct(Array.from({length:96},(g,b)=>m(b*zs/96,new Q)),!0);for(const g of[!0,!1])s.mesh(p,new Ve(u,128,g?.012:.049,6,!0),s.shader(`
        gl_FragColor=vec4(${f},${g?".65":".09*face"});`));const v=s.halo(p,1.85-h*.18,f,"1.86");return g=>m(g,v.position)}),o=new Q(-1.59,-1.13,.91),i=new Q(1.69,1.21,-1.43);si(s,e,Ho,.014)(o,i);const r=s.halo(e,1.95,Ho,"1.8");return(n,l,c)=>{e.rotation.set(.081,.24+c*.64,.052),a.forEach(d=>d(n*1.16+l*zs)),r.position.lerpVectors(o,i,te.euclideanModulo(n*.16+c+.17,1))}}const eh=new Map([["cepheid_ladder",[["Pulse Period","Dust Extinction",.56,.48,Nd],["Distance Rung","Leavitt Scale",.62,.44,Ud]]],["supernova_echoes",[["Time Rewind","Dust Tilt",.72,.5,Vd],["Collapse Time","Filament Yaw",.68,.46,jd]]],["horizon_seam_stitcher",[["Seam Shift","Parity Angle",.5,.5,Yd],["Tile Align","Parity Rotation",.58,.44,Xd]]],["multiband_loupe",[["Focal Depth","Lateral Scan",.52,.5,Zd],["Tomogram Height","Spectral Band",.54,.62,Kd]]],["parallax_depth",[["Orbital Phase","Rogue Track",.6,.48,Qd],["Baseline Sweep","Depth Lock",.46,.56,Jd]]]]);function th(s,e){return ti(eh.get(s)?.[e==="b"?0:1],.3)}const sh=[fd,Hd,zd,th];function ah(s,e){for(const t of sh){const a=t(s,e);if(a)return a}return oh(s,e)}function oh(s,e){const t=new H,a=s.split("").reduce((h,p)=>h+p.charCodeAt(0),0),o=e==="b"?3:5,i=[],r=[],n=[],l=new Ke(.62,e==="b"?2:0),c=new nt({color:e==="b"?16039288:8838399,emissive:e==="b"?7028498:1461368,emissiveIntensity:.75,metalness:.72,roughness:.22,wireframe:e==="c"});i.push(l),r.push(c);const d=new U(l,c);t.add(d);for(let h=0;h<o;h++){const p=new Ae(1.15+h*.36,.025,14,96),f=new nt({color:h%2===0?15318652:9033471,emissive:h%2===0?3876107:1061455,emissiveIntensity:.45,metalness:.85,roughness:.2});i.push(p),r.push(f);const m=new U(p,f);m.rotation.set((a+h*29)%100*.03,h*.6,0),t.add(m),n.push(m)}return{root:t,cameraPos:[0,1.8,5.4],cameraLookAt:[0,0,0],fov:46,tuneLabel:"Primary Axis",tuneBLabel:"Phase Coupling",update(h){const p=Math.max(0,1-Math.hypot(h.tune01-.65,h.tuneB01-.5)*1.85),f=h.reducedMotion?0:h.t;return d.rotation.y=f*.55+h.tune01*Math.PI*2,d.rotation.x=h.tuneB01*Math.PI,c.emissiveIntensity=.5+p*1.2,n.forEach((m,u)=>{const v=u%2===0?1:-1;m.rotation.y=f*.22*v+h.tune01*Math.PI*(u+1)*.35,m.rotation.x=(1-p)*(.4+u*.25)+h.tuneB01*.5}),p},dispose(){i.forEach(h=>h.dispose()),r.forEach(h=>h.dispose())}}}const ih=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,rh=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uScene;
uniform vec2 uResolution;
uniform float uTime;
uniform float uWarmth;
uniform float uLock;
uniform int uMode;
uniform int uModeB;
uniform float uBlend;

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 tap(vec2 uv) {
  return texture2D(uScene, clamp(uv, 0.001, 0.999)).rgb;
}

vec3 softBloom(vec2 uv, vec2 px) {
  vec3 b = vec3(0.0);
  b += tap(uv + vec2(3.0, 0.0) * px) + tap(uv - vec2(3.0, 0.0) * px);
  b += tap(uv + vec2(0.0, 3.0) * px) + tap(uv - vec2(0.0, 3.0) * px);
  b += tap(uv + vec2(5.5, 4.0) * px) + tap(uv - vec2(5.5, 4.0) * px);
  b += tap(uv + vec2(-5.5, 4.0) * px) + tap(uv + vec2(5.5, -4.0) * px);
  return b * 0.125;
}

vec3 jwstPalette(float x) {
  vec3 c0 = vec3(0.015, 0.012, 0.045);
  vec3 c1 = vec3(0.18, 0.05, 0.42);
  vec3 c2 = vec3(0.76, 0.12, 0.42);
  vec3 c3 = vec3(1.0, 0.56, 0.14);
  vec3 c4 = vec3(1.0, 0.97, 0.86);
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.24, x));
  col = mix(col, c2, smoothstep(0.20, 0.48, x));
  col = mix(col, c3, smoothstep(0.44, 0.76, x));
  return mix(col, c4, smoothstep(0.72, 1.0, x));
}

// Keep midtones linear and leave headroom for the final film grain.
vec3 shoulder(vec3 color) {
  vec3 excess = max(color - 0.68, 0.0);
  return min(color, 0.68) + excess / (1.0 + excess * 3.3);
}

vec3 evalLens(int mode, vec2 uv, vec2 px, float aspect, vec2 centered, float rad, vec3 src, vec3 bloom) {
  vec3 col = src;
  if (mode == 0) {
    vec3 anam = (tap(uv + vec2(8.0 * px.x, 0.0)) + tap(uv - vec2(8.0 * px.x, 0.0))) * 0.5;
    float hi = smoothstep(0.48, 1.1, luma(anam));
    vec3 flareTint = mix(vec3(0.55, 0.86, 1.0), vec3(1.0, 0.78, 0.48), uWarmth);
    col = src + bloom * 0.16 + flareTint * hi * (0.14 + 0.16 * uLock);
  } else if (mode == 1) {
    float tl = luma(tap(uv + vec2(-1.4, 1.4) * px));
    float tr = luma(tap(uv + vec2(1.4, 1.4) * px));
    float bl = luma(tap(uv + vec2(-1.4, -1.4) * px));
    float br = luma(tap(uv + vec2(1.4, -1.4) * px));
    float gx = (tr + br) - (tl + bl);
    float gy = (tl + tr) - (bl + br);
    float edge = clamp(length(vec2(gx, gy)) * 3.8, 0.0, 1.0);
    float y = clamp(luma(src) * 1.15, 0.0, 1.0);
    vec2 gridUv = uv * vec2(24.0 * aspect, 24.0);
    float grid = (exp(-abs(fract(gridUv.x) - 0.5) * 44.0) + exp(-abs(fract(gridUv.y) - 0.5) * 44.0)) * 0.11;
    float tooth = (hash21(floor(gl_FragCoord.xy * 0.8)) - 0.5) * 0.045;
    vec3 paper = vec3(0.025, 0.088, 0.21) + tooth;
    vec3 cyanInk = vec3(0.52, 0.86, 1.0);
    vec3 chalk = vec3(0.92, 0.98, 1.0);
    col = mix(paper, cyanInk, smoothstep(0.04, 0.65, y) * 0.78) + chalk * (edge * 0.95 + smoothstep(0.58, 1.0, y) * 0.65) + cyanInk * grid;
  } else if (mode == 2) {
    float y = clamp(luma(src) * 1.18 + luma(bloom) * 0.34, 0.0, 1.0);
    col = jwstPalette(pow(y, 0.84)) + vec3(0.18, 0.04, 0.22) * smoothstep(0.12, 0.75, luma(bloom));
  } else if (mode == 3) {
    vec2 dir = centered / max(0.001, rad);
    float spread = (0.0045 + 0.014 * smoothstep(0.08, 0.65, rad)) * (1.0 + 0.28 * uLock);
    vec2 stepUv = (dir * spread) / vec2(aspect, 1.0);
    vec3 cR = tap(uv + stepUv * 1.45) * vec3(1.18, 0.16, 0.05);
    vec3 cO = tap(uv + stepUv * 0.90) * vec3(1.05, 0.55, 0.08);
    vec3 cG = tap(uv + stepUv * 0.15) * vec3(0.16, 1.08, 0.42);
    vec3 cC = tap(uv - stepUv * 0.55) * vec3(0.08, 0.88, 1.12);
    vec3 cB = tap(uv - stepUv * 1.15) * vec3(0.22, 0.28, 1.24);
    vec3 cV = tap(uv - stepUv * 1.65) * vec3(0.76, 0.16, 1.12);
    vec3 prism = (cR + cO + cG + cC + cB + cV) * 0.44;
    col = mix(src, prism, 0.82) + bloom * 0.22;
  } else if (mode == 4) {
    float ang = atan(centered.y, centered.x);
    vec2 drift = vec2(sin(uv.y * 10.0 + uTime * 0.7), cos(uv.x * 10.0 - uTime * 0.55)) * (0.0042 * smoothstep(0.08, 0.55, rad));
    vec3 wSrc = vec3(tap(uv + drift * 1.3).r, tap(uv + drift * 0.5).g, tap(uv - drift * 1.2).b);
    vec3 wBloom = softBloom(uv + drift, px * 1.65);
    vec3 dreamTint = mix(vec3(0.68, 0.42, 1.0), vec3(1.0, 0.72, 0.42), 0.5 + 0.5 * sin(ang * 2.0 + uTime * 0.35));
    col = mix(wSrc, wSrc * 1.1 + wBloom * dreamTint * 0.88, 0.65);
    col += dreamTint * smoothstep(0.18, 0.85, luma(wBloom)) * 0.26;
  } else if (mode == 15) {
    // 15 · Chagall Cobalt Night Gouache: impasto ultramarine brushstrokes + cadmium-gold glow
    vec2 brushUv = uv + vec2(sin(uv.y * 68.0 + uTime * 0.25), cos(uv.x * 54.0 - uTime * 0.2)) * 0.0024;
    vec3 p0 = tap(brushUv);
    vec3 p1 = tap(brushUv + vec2(3.5, 1.5) * px);
    vec3 p2 = tap(brushUv - vec2(3.5, 1.5) * px);
    vec3 dab = (p0 * 0.5 + (p1 + p2) * 0.25) + bloom * 0.34;
    float y = clamp(luma(dab) * 1.24, 0.0, 1.2);
    float weave = 0.94 + 0.06 * sin(gl_FragCoord.x * 1.7) * cos(gl_FragCoord.y * 1.7);
    vec3 cobalt = vec3(0.05, 0.11, 0.34);
    vec3 ultramarine = vec3(0.16, 0.34, 0.78);
    vec3 cadmium = mix(vec3(1.0, 0.76, 0.26), vec3(1.0, 0.46, 0.58), smoothstep(0.3, 0.9, rad));
    vec3 painted = mix(cobalt, ultramarine, smoothstep(0.04, 0.42, y));
    painted = mix(painted, cadmium * 1.18, smoothstep(0.32, 0.86, y));
    col = mix(painted, painted + vec3(1.0, 0.96, 0.84) * smoothstep(0.75, 1.15, y), 0.75) * weave;
  } else if (mode == 17) {
    // Two rising thermal layers, with a quiet axial region.
    float heat = smoothstep(0.17, 0.82, uWarmth);
    float field = smoothstep(0.07, 0.62, rad);
    vec2 p = centered * vec2(13.0, 22.0) - vec2(0.17, 1.24) * uTime;
    float air = sin(p.y + 1.8 * sin(p.x + p.y * 0.23)) + 0.48 * sin(2.4 * p.y - p.x);
    vec2 wave = vec2(air, sin(p.y * 1.6 + cos(p.x * 2.0) + air) + 0.4 * sin(p.y * 4.0));
    vec3 ray = tap(uv + wave * (0.0038 * field) / vec2(aspect, 1.0));
    vec3 sun = mix(vec3(0.43, 0.73, 1.0), vec3(1.0, 0.54, 0.17), heat);
    float y = luma(ray);
    vec3 sand = mix(sun * 1.5, vec3(1.24, 1.17, 1.11), smoothstep(0.22, 1.0, y));
    vec3 grade = mix(ray, sand * y, 0.74) + sun * bloom * 0.28;
    float haze = exp(-abs(centered.y + 0.13 + 0.02 * air) * 4.2);
    grade += sun * (0.028 + 0.12 * haze) * field;

    // One suspended glint per cell. Keep its halo clear of the cell boundary.
    vec2 dust = centered * 14.0 - vec2(0.085, 0.15) * uTime;
    vec2 id = floor(dust);
    float seed = hash21(id);
    vec2 offset = vec2(seed, hash21(id + 7.2)) - 0.5;
    offset += 0.13 * sin(vec2(0.83, 0.51) * uTime + seed * 43.0);
    float d = length(fract(dust) - 0.5 - offset * 0.57) * uResolution.y / 14.0;
    float blink = 0.5 + 0.5 * cos(seed * 71.0 + uTime * (0.9 + seed));
    float spark = 1.0 - smoothstep(0.08, 0.85 + seed, d);
    grade += sun * (spark + 0.22 * exp(-0.65 * d)) * (0.13 + blink * blink) * (0.24 + field);
    col = shoulder(grade);
  }
  return col;
}

void main() {
  vec2 px = 1.0 / max(vec2(1.0), uResolution);
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 centered = (vUv - 0.5) * vec2(aspect, 1.0);
  float rad = length(centered);
  vec3 src = tap(vUv);
  vec3 bloom = softBloom(vUv, px);
  vec3 col = evalLens(uMode, vUv, px, aspect, centered, rad, src, bloom);
  if (uBlend > 0.001 && uModeB != uMode) {
    vec3 colB = evalLens(uModeB, vUv, px, aspect, centered, rad, src, bloom);
    col = mix(col, colB, clamp(uBlend, 0.0, 1.0));
  }

  // Subtle Zeiss optical vignette & film grain
  float vig = 1.0 - smoothstep(0.52, 1.12, rad) * 0.26;
  float grain = (hash21(floor(gl_FragCoord.xy) + floor(uTime * 18.0) * 7.3) - 0.5) * 0.024;
  gl_FragColor = vec4(max(vec3(0.0), col * vig + grain), 1.0);
}
`;class nh{root=new H;domeGroup=new H;domeMat;mode="dome";frozenTime=0;constructor(){this.domeMat=new $t({color:14264428,transparent:!0,opacity:.24,blending:Bt,depthWrite:!1});const e=[],t=11.5;for(let o=0;o<12;o++){const i=o/12*Math.PI*2;for(let r=0;r<24;r++){const n=-.25+r/24*(Math.PI*.5+.25),l=-.25+(r+1)/24*(Math.PI*.5+.25);e.push(Math.cos(n)*Math.cos(i)*t,Math.sin(n)*t-1.5,Math.cos(n)*Math.sin(i)*t,Math.cos(l)*Math.cos(i)*t,Math.sin(l)*t-1.5,Math.cos(l)*Math.sin(i)*t)}}this.domeGroup.add(new Yt(new Be().setAttribute("position",new Ne(e,3)),this.domeMat));const a=new U(new bt(t*.98,t*1,96),new Aa({color:16039288,transparent:!0,opacity:.22,side:mt,blending:Bt,depthWrite:!1}));a.rotation.x=Math.PI*.5,a.position.y=-3.4,this.domeGroup.add(a),this.domeGroup.visible=!0,this.root.add(this.domeGroup)}setMode(e){this.mode=e,this.domeGroup.visible=e==="dome"}getMode(){return this.mode}update(e,t,a=!1){const o=a?this.frozenTime:this.frozenTime=e,i=Math.max(0,Math.min(1,(t-.18)/.72));this.domeMat.color.setHex(i>.38?14264428:7522549),this.domeGroup.visible&&(this.domeGroup.rotation.y=o*.025)}dispose(){this.root.traverse(e=>{(e instanceof U||e instanceof Ls||e instanceof Ee)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}),this.root.clear()}}const Ta=Math.PI*2;class lh{constructor(e){this.host=e,this.canvas=document.createElement("canvas"),this.canvas.className="mgs-3d-vector-hud",Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block"}),this.canvas.hidden=!0,this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize()}canvas;ctx;enabled=!1;history=[];setEnabled(e){this.enabled=e,this.canvas.hidden=!e,e&&this.resize()}isEnabled(){return this.enabled}resize(){const e=Math.max(2,this.host.clientWidth||1280),t=Math.max(2,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(e*a),this.canvas.height=Math.round(t*a)}render(e){const t=!!(e.gameplaySnap&&(e.gameplaySnap.active||e.gameplaySnap.burst01>.01)),a=!!(e.tactile&&(e.tactile.shiftTuning||e.tactile.rippleAge01<1));if(!this.enabled&&!t&&!a){this.canvas.hidden||(this.canvas.hidden=!0);return}this.canvas.hidden&&(this.canvas.hidden=!1,this.resize());const o=Math.min(window.devicePixelRatio||1,2),i=this.canvas.width/o,r=this.canvas.height/o,n=this.ctx;if(n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,i,r),!this.enabled){e.gameplaySnap&&Bo(n,i,r,e.gameplaySnap,e.warmth01),e.tactile&&Ri(n,i,r,e.tactile,e.tuneA,e.tuneB,e.warmth01);return}this.history.push(e.lock01),this.history.length>72&&this.history.shift();const l=Math.max(0,Math.min(1,(e.warmth01-.18)/.72)),c=l>.38?"#f4bd78":"#8ee2ff",d=l>.38?"rgba(244, 189, 120, 0.30)":"rgba(142, 226, 255, 0.30)",h="#8be9c0",p=i*.5,f=r*.49,m=Math.min(i,r)*.35;n.save(),n.strokeStyle=d,n.lineWidth=1,n.beginPath(),n.arc(p,f,m,-.55,.55),n.stroke(),n.beginPath(),n.arc(p,f,m,Math.PI-.55,Math.PI+.55),n.stroke();const u=(e.orbitYaw*180/Math.PI%360+360)%360,v=e.orbitPitch*180/Math.PI;for(let I=-8;I<=8;I++){const _=I*.068,A=I%4===0,B=A?10:5;n.strokeStyle=A?c:d,n.beginPath(),n.moveTo(p+Math.cos(_)*(m+2),f+Math.sin(_)*(m+2)),n.lineTo(p+Math.cos(_)*(m+2+B),f+Math.sin(_)*(m+2+B)),n.moveTo(p-Math.cos(_)*(m+2),f+Math.sin(_)*(m+2)),n.lineTo(p-Math.cos(_)*(m+2+B),f+Math.sin(_)*(m+2+B)),n.stroke()}const g=-Math.PI*.5+(e.tuneA-.5)*1.8,b=Math.PI*.5+(e.tuneB-.5)*1.8,y=(I,_,A)=>{const B=p+Math.cos(I)*(m-6),ie=f+Math.sin(I)*(m-6),N=p+Math.cos(I)*(m+22),D=f+Math.sin(I)*(m+22);n.strokeStyle=A,n.lineWidth=1.6,n.beginPath(),n.moveTo(B,ie),n.lineTo(N,D),n.stroke(),n.fillStyle=A,n.beginPath(),n.arc(N,D,3,0,Ta),n.fill(),n.font="600 9.5px ui-monospace, monospace",n.fillText(_,N+(Math.cos(I)>=0?7:-58),D+3)};y(g,`A ${(e.tuneA*100).toFixed(0)}%`,c),y(b,`B ${(e.tuneB*100).toFixed(0)}%`,h);const w=i-210,S=92,x=186,k=54;n.fillStyle="rgba(4, 9, 17, 0.72)",n.fillRect(w,S,x,k),n.strokeStyle=d,n.lineWidth=1,n.strokeRect(w,S,x,k),n.font="600 9px ui-monospace, monospace",n.fillStyle=c,n.fillText(`AZ ${u.toFixed(1)}° · EL ${v.toFixed(1)}°`,w+8,S+13),n.strokeStyle=e.lock01>.8?h:c,n.lineWidth=1.5,n.beginPath(),this.history.forEach((I,_)=>{const A=w+8+_/71*(x-16),B=S+k-8-I*28;_===0?n.moveTo(A,B):n.lineTo(A,B)}),n.stroke();const M=Lr[e.minigameId]??"ZEISS 3D INSTRUMENT TELEMETRY";n.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="rgba(196, 224, 248, 0.84)",n.fillText(M,24,r-86),n.fillStyle=e.lock01>.82?h:c,n.fillText(`LIVE RESONANCE ${(e.lock01*100).toFixed(1)}% · VECTOR OVERLAY ACTIVE`,24,r-70),n.restore(),e.gameplaySnap&&Bo(n,i,r,e.gameplaySnap,e.warmth01),e.tactile&&Ri(n,i,r,e.tactile,e.tuneA,e.tuneB,e.warmth01)}dispose(){this.canvas.remove()}}function Ri(s,e,t,a,o,i,r){const n=Math.max(0,Math.min(1,(r-.18)/.72)),l=n>.38?"244, 189, 120":"142, 226, 255";if(s.save(),a.rippleAge01<1){const c=1-a.rippleAge01,d=a.rippleX01*e,h=a.rippleY01*t,p=10+a.rippleAge01*48;s.strokeStyle=`rgba(${l}, ${(c*.78).toFixed(2)})`,s.lineWidth=1.6,s.beginPath(),s.arc(d,h,p,0,Ta),s.stroke(),s.strokeStyle=`rgba(139, 233, 192, ${(c*.45).toFixed(2)})`,s.lineWidth=1,s.beginPath(),s.arc(d,h,p*.56,0,Ta),s.stroke()}if(a.shiftTuning){const c=a.pointerX01*e,d=a.pointerY01*t;s.strokeStyle=`rgba(${l}, 0.72)`,s.lineWidth=1.2,s.beginPath(),s.arc(c,d,24,0,Ta),s.moveTo(c-36,d),s.lineTo(c-10,d),s.moveTo(c+10,d),s.lineTo(c+36,d),s.moveTo(c,d-36),s.lineTo(c,d-10),s.moveTo(c,d+10),s.lineTo(c,d+36),s.stroke(),s.font="600 9.5px ui-monospace, monospace",s.fillStyle=n>.38?"#f4bd78":"#8ee2ff",s.fillText(`TUNE A ${Math.round(o*100)}% · B ${Math.round(i*100)}%`,c+30,d-14)}s.restore()}const xo={zeiss:0,cyanotype:1,infrared:2,prism_chromatic:3,oneiric_dream:4,chagall_gouache:15,spice_mirage:17};class ch{constructor(e,t={}){this.host=e,this.cb=t,this.reducedMotionQuery=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,this.renderer=new Oa({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(263951,1),this.renderer.toneMapping=Wa,this.renderer.toneMappingExposure=1.12,Object.assign(this.renderer.domElement.style,{width:"100%",height:"100%",display:"block"}),this.host.appendChild(this.renderer.domElement),this.scene=new Ut,this.scene.fog=new Yo(263951,.036),this.camera=new Ha(46,16/9,.1,160),this.renderTarget=new Ma(1280,720,{minFilter:kt,magFilter:kt,format:Tn,type:Sa,depthBuffer:!0}),this.postScene=new Ut,this.postCam=new Vi(-1,1,1,-1,0,1),this.postMat=new Oe({vertexShader:ih,fragmentShader:rh,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.renderTarget.texture},uResolution:{value:new rt(1280,720)},uTime:{value:0},uWarmth:{value:.85},uLock:{value:0},uMode:{value:0},uModeB:{value:0},uBlend:{value:0}}}),this.postQuad=new U(new W(2,2),this.postMat),this.postScene.add(this.postQuad);const a=1400,o=new Float32Array(a*3),i=new Float32Array(a*3);for(let c=0;c<a;c++){const d=24+c*73%58,h=c*2.39996%(Math.PI*2),p=Math.acos(1-2*((c+.5)/a));o[c*3]=d*Math.sin(p)*Math.cos(h),o[c*3+1]=d*Math.cos(p),o[c*3+2]=d*Math.sin(p)*Math.sin(h);const f=c%3===0;i[c*3]=f?1:.72,i[c*3+1]=f?.88:.86,i[c*3+2]=f?.72:1}const r=new Be;r.setAttribute("position",new ds(o,3)),r.setAttribute("color",new ds(i,3));const n=new Po({size:.16,vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1,blending:Bt});this.starPoints=new Ee(r,n),this.scene.add(this.starPoints),this.backdrop=new nh,this.scene.add(this.backdrop.root),this.vectorHud=new lh(this.host),this.ambientLight=new An(7177384,.75),this.keyLight=new is(16768944,1.85),this.keyLight.position.set(5,7,6),this.rimLight=new ko(7657727,2.2,28,1.4),this.rimLight.position.set(-5,3,-5),this.fillLight=new ko(15906155,1.4,24,1.5),this.fillLight.position.set(4,-3,3),this.scene.add(this.ambientLight,this.keyLight,this.rimLight,this.fillLight);const l=this.renderer.domElement;l.style.cursor="grab",this.onResizeBound=()=>this.resize(),this.onPointerDownBound=c=>{this.dragging=!0,this.shiftDrag=c.shiftKey||c.button===2,this.lastPtrX=c.clientX,this.lastPtrY=c.clientY;const d=l.getBoundingClientRect();d.width>0&&d.height>0&&(this.rippleX01=(c.clientX-d.left)/d.width,this.rippleY01=(c.clientY-d.top)/d.height,this.rippleAge01=0),l.style.cursor=this.shiftDrag?"crosshair":"grabbing",l.setPointerCapture?.(c.pointerId)},this.onPointerMoveBound=c=>{const d=l.getBoundingClientRect();if(d.width>0&&d.height>0&&(this.pointerX=(c.clientX-d.left)/d.width*2-1,this.pointerY=(c.clientY-d.top)/d.height*2-1),!this.dragging)return;const h=c.clientX-this.lastPtrX,p=c.clientY-this.lastPtrY;this.lastPtrX=c.clientX,this.lastPtrY=c.clientY,this.shiftDrag||c.shiftKey?this.cb.onDialDrag?.(h*.0028,-p*.0028):(this.orbitYaw-=h*.0065,this.orbitPitch=Math.max(-.95,Math.min(.95,this.orbitPitch+p*.0055)))},this.onPointerUpBound=()=>{this.dragging=!1,this.shiftDrag=!1,l.style.cursor="grab"},this.onWheelBound=c=>{c.preventDefault(),this.zoomScale=Math.max(.55,Math.min(1.85,this.zoomScale*(1+c.deltaY*.001)))},l.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),l.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("resize",this.onResizeBound),this.resize()}renderer;scene;camera;renderTarget;postScene;postCam;postMat;postQuad;starPoints;backdrop;vectorHud;ambientLight;keyLight;rimLight;fillLight;activeRig=null;minigameId="wave_shaper";slot="b";tune01=.38;tuneB01=.54;warmth01=.85;opticalGrade="zeiss";gameplaySnap=null;lastLock=0;pointerX=0;pointerY=0;rippleX01=.5;rippleY01=.5;rippleAge01=1;baseCamPos=new Q(0,1.8,5.4);lookAtPos=new Q(0,0,0);orbitYaw=0;orbitPitch=0;zoomScale=1;autoOrbit=!1;dragging=!1;shiftDrag=!1;lastPtrX=0;lastPtrY=0;active=!1;disposed=!1;rafId=0;elapsed=0;lastMs=0;reducedMotionQuery;onResizeBound;onPointerDownBound;onPointerMoveBound;onPointerUpBound;onWheelBound;loadConcept(e,t){this.disposeActiveRig(),this.minigameId=e,this.slot=t;const a=ah(e,t);return this.activeRig=a,this.scene.add(a.root),this.baseCamPos.set(a.cameraPos[0],a.cameraPos[1],a.cameraPos[2]),this.lookAtPos.set(a.cameraLookAt[0],a.cameraLookAt[1],a.cameraLookAt[2]),this.camera.fov=a.fov,this.camera.updateProjectionMatrix(),this.orbitYaw=0,this.orbitPitch=0,this.zoomScale=1,this.elapsed=0,{tuneLabel:a.tuneLabel,tuneBLabel:a.tuneBLabel}}getActiveKey(){return`${this.minigameId}:${this.slot}`}setParams(e,t,a){this.tune01=e,this.tuneB01=t,this.warmth01=a}setOpticalGrade(e){this.opticalGrade=e,this.postMat.uniforms.uMode.value=xo[e]??0}setOpticalAlchemy(e,t){this.postMat.uniforms.uModeB.value=xo[e]??0,this.postMat.uniforms.uBlend.value=Math.max(0,Math.min(1,t))}setBackdrop(e){this.backdrop.setMode(e)}setVectorsVisible(e){this.vectorHud.setEnabled(e)}setGameplaySnapshot(e){this.gameplaySnap=e}setAutoOrbit(e){this.autoOrbit=e}setCameraPreset(e){e==="hero"?this.setOrbit(0,0,1):e==="top"?this.setOrbit(.15,-.78,1.08):e==="macro"?this.setOrbit(.32,-.1,.64):e==="side"&&this.setOrbit(1.18,-.12,1.02)}setOrbit(e,t,a=1){this.orbitYaw=e,this.orbitPitch=Math.max(-.95,Math.min(.95,t)),this.zoomScale=Math.max(.55,Math.min(1.85,a))}findLockTarget(){if(!this.activeRig)return[.66,.52];let e=.5,t=.5,a=-1;const o=(i,r)=>this.activeRig.update({t:this.elapsed,tune01:i,tuneB01:r,warmth01:this.warmth01,pointerX:0,pointerY:0,reducedMotion:!0});for(let i=0;i<=10;i++)for(let r=0;r<=10;r++){const n=i/10,l=r/10,c=o(n,l);c>a&&(a=c,e=n,t=l)}for(let i=.05;i>=.008;i*=.45)for(let r=-2;r<=2;r++)for(let n=-2;n<=2;n++){const l=Math.max(0,Math.min(1,e+r*i)),c=Math.max(0,Math.min(1,t+n*i)),d=o(l,c);d>a&&(a=d,e=l,t=c)}return[e,t]}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const e=Math.max(2,this.host.clientWidth||1280),t=Math.max(2,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1);const o=Math.max(2,Math.round(e*a)),i=Math.max(2,Math.round(t*a));this.renderTarget.setSize(o,i),this.postMat.uniforms.uResolution.value.set(o,i),this.vectorHud.resize()}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.06,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e;const a=!!this.reducedMotionQuery?.matches;a||(this.elapsed+=t,this.autoOrbit&&!this.dragging&&(this.orbitYaw+=t*.34)),this.rippleAge01<1&&(this.rippleAge01=Math.min(1,this.rippleAge01+t*2.4));const o=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));this.keyLight.color.setRGB(.68+o*.32,.84+o*.04,1-o*.28),this.fillLight.color.setRGB(.42+o*.54,.68+o*.06,.96-o*.52),this.rimLight.color.setRGB(.45+o*.12,.84,1);const i=this.baseCamPos.clone().sub(this.lookAtPos).multiplyScalar(this.zoomScale),r=new zn().setFromVector3(i);if(r.theta+=this.orbitYaw+(a?0:Math.sin(this.elapsed*.22)*.05),r.phi=Math.max(.18,Math.min(Math.PI-.18,r.phi+this.orbitPitch)),i.setFromSpherical(r),this.camera.position.copy(this.lookAtPos).add(i),this.camera.lookAt(this.lookAtPos),this.starPoints.rotation.y=this.elapsed*.012,this.backdrop.update(this.elapsed,this.warmth01),this.activeRig){const n=this.activeRig.update({t:this.elapsed,tune01:this.tune01,tuneB01:this.tuneB01,warmth01:this.warmth01,pointerX:this.pointerX,pointerY:this.pointerY,reducedMotion:a});this.lastLock=Math.max(0,Math.min(1,n)),this.cb.onLockChange?.(this.lastLock)}this.renderer.setRenderTarget(this.renderTarget),this.renderer.render(this.scene,this.camera),this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uWarmth.value=o,this.postMat.uniforms.uLock.value=this.lastLock,this.postMat.uniforms.uMode.value=xo[this.opticalGrade]??0,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam),this.vectorHud.render({minigameId:this.minigameId,tuneA:this.tune01,tuneB:this.tuneB01,lock01:this.lastLock,warmth01:this.warmth01,orbitYaw:this.orbitYaw,orbitPitch:this.orbitPitch,elapsed:this.elapsed,gameplaySnap:this.gameplaySnap,tactile:{pointerX01:(this.pointerX+1)*.5,pointerY01:(this.pointerY+1)*.5,shiftTuning:this.dragging&&this.shiftDrag,rippleX01:this.rippleX01,rippleY01:this.rippleY01,rippleAge01:this.rippleAge01}})};disposeActiveRig(){this.activeRig&&(this.scene.remove(this.activeRig.root),this.activeRig.dispose(),this.activeRig=null)}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0,this.disposeActiveRig(),this.vectorHud.dispose(),this.backdrop.dispose(),this.renderTarget.dispose(),this.postQuad.geometry.dispose(),this.postMat.dispose(),this.starPoints.geometry.dispose(),this.starPoints.material.dispose();const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),e.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("resize",this.onResizeBound),this.renderer.dispose(),e.remove()}}const Mt=Math.PI*2;function dh(s,e){const{shell:t,w:a,h:o,elapsed:i,warm:r,accent:n,subtle:l,prog:c}=e;if(t==="telemetry_arc"){const d=a*.5,h=o*.5,p=Math.min(a*.45,o*.56);s.save(),s.translate(d,h),s.strokeStyle=l,s.lineWidth=2,s.beginPath(),s.arc(0,0,p,Math.PI*.68,Math.PI*1.32),s.stroke(),s.strokeStyle=n,s.lineWidth=4,s.beginPath(),s.arc(0,0,p,Math.PI*1.32-Math.PI*.64*r,Math.PI*1.32),s.stroke(),s.strokeStyle=l,s.lineWidth=2,s.beginPath(),s.arc(0,0,p,-Math.PI*.32,Math.PI*.32),s.stroke(),s.strokeStyle="#8be9c0",s.lineWidth=4,s.beginPath(),s.arc(0,0,p,-Math.PI*.32,-Math.PI*.32+Math.PI*.64*c),s.stroke();for(let f=0;f<=16;f++){const m=Math.PI*.68+f/16*Math.PI*.64,u=-Math.PI*.32+f/16*Math.PI*.64,v=f%4===0?10:5;s.strokeStyle=f%4===0?n:l,s.lineWidth=1,s.beginPath(),s.moveTo(Math.cos(m)*(p+5),Math.sin(m)*(p+5)),s.lineTo(Math.cos(m)*(p+5+v),Math.sin(m)*(p+5+v)),s.moveTo(Math.cos(u)*(p+5),Math.sin(u)*(p+5)),s.lineTo(Math.cos(u)*(p+5+v),Math.sin(u)*(p+5+v)),s.stroke()}s.font="600 9.5px ui-monospace, monospace",s.textAlign="right",s.fillStyle=n,s.fillText(`H ${Math.round(e.warmth)}%`,Math.cos(Math.PI*1.18)*(p+16),Math.sin(Math.PI*1.18)*(p+16)),s.textAlign="left",s.fillStyle="#8be9c0",s.fillText(`LOCK ${Math.round(c*100)}%`,Math.cos(-Math.PI*.18)*(p+16),Math.sin(-Math.PI*.18)*(p+16)),s.restore();return}if(t==="polar_radar"){const d=a*.5,h=o*.5,p=Math.min(a,o)*.45,f=i*.55%Mt;s.save(),s.translate(d,h);for(let m=1;m<=3;m++)s.strokeStyle=l,s.lineWidth=.8,s.beginPath(),s.arc(0,0,p*(.72+m*.1),0,Mt),s.stroke();for(let m=0;m<18;m++){const u=f-m*.032,v=u-.035;s.strokeStyle=r>.38?`rgba(244, 189, 120, ${((1-m/18)*.28).toFixed(3)})`:`rgba(116, 224, 255, ${((1-m/18)*.3).toFixed(3)})`,s.lineWidth=24,s.beginPath(),s.arc(0,0,p*.96,v,u),s.stroke()}s.font="600 9px ui-monospace, monospace";for(let m=0;m<12;m++){const u=m/12*Mt-Math.PI*.5,v=m*30;s.fillStyle=m%3===0?n:l,s.fillText(`${String(v).padStart(3,"0")}°`,Math.cos(u)*(p+14)-10,Math.sin(u)*(p+14)+3);const g=Math.abs(((f-u)%Mt+Mt)%Mt);if(g<.7){const b=1-g/.7;s.fillStyle=`rgba(139, 233, 192, ${(b*.9).toFixed(2)})`,s.beginPath(),s.arc(Math.cos(u)*p*.96,Math.sin(u)*p*.96,3.6+b*2.5,0,Mt),s.fill()}}s.restore();return}if(t==="synesthesia_ring"){const d=a*.5,h=o*.5,p=Math.min(a,o)*.43;s.save(),s.translate(d,h);const f=72;for(let m=0;m<f;m++){const u=m/f*Mt,g=8+(.5+.5*Math.sin(u*6+i*2.4)*Math.cos(u*3-i*1.4))*(22+c*18),b=r>.38?32+Math.sin(u*2+i)*28+260*(1-c)*.25:188+Math.sin(u*3+i)*36;s.strokeStyle=`hsla(${b.toFixed(0)}, 88%, 72%, ${(.35+c*.52).toFixed(2)})`,s.lineWidth=2.2,s.beginPath(),s.moveTo(Math.cos(u)*p,Math.sin(u)*p),s.lineTo(Math.cos(u)*(p+g),Math.sin(u)*(p+g)),s.stroke()}s.strokeStyle=c>.78?"#8be9c0":n,s.lineWidth=1.6,s.beginPath(),s.arc(0,0,p-3,0,Mt),s.stroke(),s.restore();return}if(t==="monolith_slit"){const d=Math.min(72,a*.068);s.save();for(const h of[-1,1]){const p=h<0?0:a-d,f=s.createLinearGradient(p,0,p+d,0);f.addColorStop(0,h<0?"rgba(9, 7, 10, 0.96)":"rgba(24, 16, 12, 0.78)"),f.addColorStop(1,h<0?"rgba(24, 16, 12, 0.78)":"rgba(9, 7, 10, 0.96)"),s.fillStyle=f,s.fillRect(p,0,d,o);const m=h<0?d-14:a-d+14;s.strokeStyle=r>.38?"rgba(244, 174, 88, 0.85)":"rgba(136, 218, 255, 0.85)",s.lineWidth=2.2,s.beginPath(),s.moveTo(m,54),s.lineTo(m,o-54),s.stroke();const u=(o-108)*(h<0?r:c);s.strokeStyle=h<0?n:"#8be9c0",s.lineWidth=4.2,s.beginPath(),s.moveTo(m,o-54),s.lineTo(m,o-54-u),s.stroke()}for(let h=0;h<28;h++){const p=(h*197+i*(22+h%5*7))%a,f=((h*89+Math.sin(i+h)*26)%o+o)%o;p>d*1.4&&p<a-d*1.4&&f>64&&f<o-64||(s.fillStyle=r>.38?"rgba(255, 206, 128, 0.55)":"rgba(168, 232, 255, 0.55)",s.beginPath(),s.arc(p,f,1.4+h%3*.6,0,Mt),s.fill())}s.font="600 9.5px ui-monospace, monospace",s.fillStyle=n,s.fillText(`${e.code} · MONOLITH APERTURE · LOCK ${Math.round(c*100)}%`,d+14,o-18),s.restore()}}const Os=Math.PI*2;class $i{constructor(e){this.stageFrame=e,this.overlayEl=document.createElement("div"),this.overlayEl.className="mgs-shell-overlay",this.overlayCanvas=document.createElement("canvas"),Object.assign(this.overlayCanvas.style,{width:"100%",height:"100%",display:"block"}),this.overlayEl.appendChild(this.overlayCanvas),this.overlayCtx=this.overlayCanvas.getContext("2d"),this.stageFrame.appendChild(this.overlayEl),this.onResizeBound=()=>this.resize(),window.addEventListener("resize",this.onResizeBound),this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)}shell="fullbleed";overlayEl;overlayCanvas;overlayCtx;onResizeBound;telemetry={code:"WAV-01",title:"Carina Wave Tuner",subtitle:"Harmonic Waveform Shaping",principle:"",warmth:85,clarity:.72,stageIndex:1,stageCount:3,stageProgress:.25};rafId=0;elapsed=0;lastMs=0;active=!0;disposed=!1;setShell(e){this.shell=e,this.stageFrame.dataset.layoutShell=e,this.resize(),window.dispatchEvent(new Event("resize"))}getShell(){return this.shell}setActive(e){this.active=e}updateTelemetry(e){this.telemetry={...this.telemetry,...e}}resize(){const e=Math.max(1,this.stageFrame.clientWidth||1280),t=Math.max(1,this.stageFrame.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.overlayCanvas.width=Math.round(e*a),this.overlayCanvas.height=Math.round(t*a)}loop=e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.06,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.active&&(this.elapsed+=t,this.shell!=="fullbleed"&&this.drawFrameOverlay())};drawFrameOverlay(){const e=this.overlayCtx,t=Math.min(window.devicePixelRatio||1,2),a=this.overlayCanvas.width/t,o=this.overlayCanvas.height/t;e.setTransform(t,0,0,t,0,0),e.clearRect(0,0,a,o);const i=Math.max(0,Math.min(1,(this.telemetry.warmth-18)/72)),r=i>.38?"#f4bd78":"#94e4ff",n=i>.38?"rgba(244, 189, 120, 0.34)":"rgba(148, 228, 255, 0.34)",l=Math.max(.05,Math.min(1,this.telemetry.stageProgress));if(this.shell==="brass_ocular"){const c=a*.5,d=o*.5,h=Math.min(a,o)*.42;e.save(),e.fillStyle="rgba(2, 4, 9, 0.72)",e.beginPath(),e.rect(0,0,a,o),e.arc(c,d,h*1.03,0,Os,!0),e.fill("evenodd"),e.translate(c,d),e.strokeStyle=n,e.lineWidth=1.4,e.beginPath(),e.arc(0,0,h,0,Os),e.stroke(),e.beginPath(),e.arc(0,0,h*1.075,0,Os),e.stroke();for(let p=0;p<180;p++){const f=p/180*Os,m=p%15===0,u=p%5===0,v=m?13:u?7.5:3.5;e.strokeStyle=m?r:n,e.lineWidth=m?1.4:.8,e.beginPath(),e.moveTo(Math.cos(f)*(h*1.005),Math.sin(f)*(h*1.005)),e.lineTo(Math.cos(f)*(h*1.005+v),Math.sin(f)*(h*1.005+v)),e.stroke()}e.strokeStyle=r,e.lineWidth=3.2,e.lineCap="round",e.beginPath(),e.arc(0,0,h*1.075,-Math.PI/2,-Math.PI/2+Os*l),e.stroke(),e.restore()}else if(this.shell==="blueprint_plate"){e.save(),e.strokeStyle=n,e.lineWidth=1,e.strokeRect(26,64,a-52,o-52-58);const d=64,h=o-26-20,p=26,f=a-26;for(let m=0;m<=32;m++){const u=p+(f-p)*m/32,v=m%4===0?9:4;e.strokeStyle=m%4===0?r:n,e.beginPath(),e.moveTo(u,d),e.lineTo(u,d+v),e.moveTo(u,h),e.lineTo(u,h-v),e.stroke()}for(let m=0;m<=16;m++){const u=d+(h-d)*m/16,v=m%4===0?9:4;e.strokeStyle=m%4===0?r:n,e.beginPath(),e.moveTo(p,u),e.lineTo(p+v,u),e.moveTo(f,u),e.lineTo(f-v,u),e.stroke()}e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=r,e.fillText(`PLATE ${this.telemetry.code} · PALOMAR ASTROMETRIC GRID · EPOCH +41,802 YR`,p+10,h-8),e.restore()}else this.shell!=="fullbleed"&&dh(e,{shell:this.shell,w:a,h:o,elapsed:this.elapsed,warm:i,accent:r,subtle:n,prog:l,code:this.telemetry.code,title:this.telemetry.title,warmth:this.telemetry.warmth,stageIndex:this.telemetry.stageIndex,stageCount:this.telemetry.stageCount})}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.onResizeBound),this.overlayEl.remove()}}function hh(s,e){const t=s<720||e<460;return{compact:t,cx:t?s*.36:s*.33,cy:e*.5,r:Math.min(s*(t?.27:.24),e*.34)}}function ph(s,e,t,a,o,i){const{cx:r,cy:n,r:l}=hh(e,t);s.fillStyle="rgba(3, 6, 12, 0.84)",s.fillRect(0,0,e,t),s.strokeStyle="rgba(170, 206, 236, 0.08)",s.lineWidth=1,s.beginPath(),s.moveTo(r-l*1.42,n),s.lineTo(r+l*1.42,n),s.moveTo(r,n-l*1.32),s.lineTo(r,n+l*1.32),s.stroke(),rn(s,r,n,l,a,o,i,!0);const c=Math.max(24,e*.035),d=t-Math.max(26,t*.05);s.textAlign="left",s.font="10px ui-monospace, SFMono-Regular, Menlo, monospace",s.fillStyle="rgba(126, 200, 232, 0.85)",s.fillText("02 // DEEP TIME",c,d-15),s.fillStyle="rgba(226, 236, 246, 0.92)",s.fillText("41,802 YEARS ELAPSED · 1,417 PRIOR COPIES",c,d)}const Fi=Math.PI*2,Dt={transparent:!0,depthWrite:!1,blending:Bt,toneMapped:!1};function mh(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return[1,.52,.22,.09,.03,0].forEach((a,o)=>t.addColorStop(o/5,`rgba(255,255,255,${a})`)),e.fillStyle=t,e.fillRect(0,0,128,128),new Mo(s)}function wo(s,e,t){const a=new H;a.position.x=t;const o=new U(new _e(.32,28,20),new Aa({color:16770224})),i=new Yi({...Dt,map:s,color:16758878,opacity:.85}),r=new No(i);r.scale.setScalar(2.25),o.add(r),a.add(o);const n=new U(new Ae(.84,.02,8,96,Math.PI*1.45),e),l=new U(new Ae(1.06,.014,8,96,Math.PI*1.65),new Aa({...Dt,color:16040052,opacity:.72})),c=new Yt(pr(1.22,72,.1,0),new $t({...Dt,color:8308968,opacity:.5}));return a.add(n,l,c),{group:a,glow:r,update(d){n.rotation.set(d*.24,d*.18,d*.32),l.rotation.set(-d*.19,d*.28,-d*.16),c.rotation.z=-d*.12,r.scale.setScalar(2.2+Math.sin(d*2.1)*.22)}}}function uh(s){const e=new H,t=new H,a=new H,o=new H;e.add(t,a,o);const i=new nt({color:1712947,metalness:.76,roughness:.3}),r=new nt({color:1054500,metalness:.82,roughness:.36}),n=new nt({color:15119468,metalness:.78,roughness:.25}),l=new U(new V(2.14,2.14,.24,56),i);l.rotation.z=Math.PI/2,l.position.x=-.15,t.add(l);const c=new U(new Ae(2.18,.052,12,96),n);c.rotation.y=Math.PI/2,c.position.x=-.15;const d=new U(new Ae(1.94,.025,8,96),n);d.rotation.y=Math.PI/2,d.position.x=-.28,t.add(c,d);for(let D=0;D<12;D++){const q=D/12*Fi,j=new U(new V(.055,.055,.08,6),n);j.rotation.z=Math.PI/2,j.position.set(-.29,Math.sin(q)*2.06,Math.cos(q)*2.06),t.add(j)}const h=[];for(let D=-5;D<=5;D++){const q=D*.34,j=2*Math.sqrt(Math.max(.08,1.9*1.9-q*q)),oe=new U(new J(.18,.075,j),r);oe.position.set(-.34,q,0),oe.rotation.z=.34,t.add(oe),h.push(oe)}const p=[],f=22,m=[];for(let D=0;D<f;D++){const j=-1.68+D/(f-1)*3.36,oe=Math.sin(D*2.35)*1.08;m.push({y:j,z:oe,phase:D*.37%1,speed:.45+D%4*.08}),D%2===0&&p.push(-3.7,j,oe,-.46,j*.92,oe*.92)}t.add(new Yt(new Be().setAttribute("position",new Ne(p,3)),new $t({...Dt,color:9229048,opacity:.34})));const u=new Float32Array(f*3),v=new Be().setAttribute("position",new ds(u,3));t.add(new Ee(v,new Po({...Dt,map:s,size:.24,color:12446463,opacity:.9})));const g=[];for(let D=0;D<6;D++){const q=new Yi({...Dt,map:s,color:12774655,opacity:.5}),j=new No(q),oe=D*1.04+.3,le=.65+D%3*.45;j.position.set(-.44,Math.sin(oe)*le,Math.cos(oe)*le),j.scale.setScalar(.35),t.add(j),g.push({sp:j,mat:q,phase:D*1.1})}const b=wo(s,n,1.92);t.add(b.group);const y=[-.95,-.22,.5],w=[2.1,1.98,1.88];y.forEach((D,q)=>{const j=new U(q===0?new Ae(w[q]*.72,.46,10,48):new V(w[q],w[q],.14,48),q===2?r:i);q===0?j.rotation.y=Math.PI/2:j.rotation.z=Math.PI/2,j.position.x=D,a.add(j);const oe=new U(new Ae(w[q],q===1?.04:.03,10,96),n);oe.rotation.y=Math.PI/2,oe.position.x=D,a.add(oe)});for(let D=0;D<4;D++){const q=D/4*Fi+Math.PI*.25,j=new U(new V(.035,.035,1.65,10),n);j.rotation.z=Math.PI/2,j.position.set(-.22,Math.sin(q)*1.86,Math.cos(q)*1.86),a.add(j)}const S=[],x=16,k=[];for(let D=0;D<x;D++){const q=-.82+D/(x-1)*1.64,j=Math.sin(D*1.9)*.62;k.push({y:q,z:j,phase:D*.29%1}),S.push(-3.6,q*1.15,j*1.15,-.32,q*.72,j*.72)}a.add(new Yt(new Be().setAttribute("position",new Ne(S,3)),new $t({...Dt,color:9098490,opacity:.4})));const M=new Float32Array(x*3),I=new Be().setAttribute("position",new ds(M,3));a.add(new Ee(I,new Po({...Dt,map:s,size:.22,color:12445951,opacity:.88})));const _=wo(s,n,1.98);a.add(_.group);const A=new U(new _e(2.05,48,32,Math.PI*.5,Math.PI),new nt({color:1449774,metalness:.78,roughness:.32,side:mt}));A.rotation.y=Math.PI,A.position.x=.75,o.add(A);const B=new U(new Ae(2.05,.055,12,96),n);B.rotation.y=Math.PI/2,B.position.x=.75,o.add(B);for(let D=-2;D<=2;D++){const q=new U(new Ae(2.08,.018,6,48,Math.PI),n);q.rotation.set(D*.42,Math.PI*.5,0),q.rotation.order="XYZ",q.position.x=.75,o.add(q)}for(let D=0;D<9;D++){const q=-1.55+D/8*3.1,j=q>=0?1:-1,oe=new Ui(new Q(-3.7,q*.8,Math.sin(D*1.4)*.8),new Q(-1.35,q*.85,Math.sin(D*1.4)*.8),new Q(-.35,q*1.1+j*1.25,Math.sin(D*1.4)*1.1));o.add(new Ls(new Be().setFromPoints(oe.getPoints(28)),new $t({...Dt,color:9492218,opacity:.42})))}const ie=wo(s,n,1.32);o.add(ie.group);const N={left:new Q,barrier:new Q,core:new Q};return{root:e,anchors:N,update(D,q,j,oe){if(t.visible=q==="baffle",a.visible=q==="vault",o.visible=q==="hemisphere",t.visible){t.rotation.set(.16+oe*.3,.46+j*.4+Math.sin(D*.24)*.08,.03),h.forEach((le,ye)=>{le.rotation.z=.34+Math.sin(D*1.1+ye*.18)*.075});for(let le=0;le<f;le++){const ye=m[le],We=(D*ye.speed+ye.phase)%1;u[le*3]=-3.7+We*3.24,u[le*3+1]=ye.y*(1-We*.08),u[le*3+2]=ye.z*(1-We*.08)}v.attributes.position.needsUpdate=!0;for(const le of g){const ye=Math.pow(Math.max(0,Math.sin(D*2.6+le.phase)),4);le.mat.opacity=.12+ye*.78,le.sp.scale.setScalar(.24+ye*.34)}b.update(D),t.updateMatrixWorld(!0),N.left.set(-2.5,-1.1,0).applyMatrix4(t.matrixWorld),N.barrier.set(-.15,2.35,0).applyMatrix4(t.matrixWorld),N.core.set(1.92,-1.45,0).applyMatrix4(t.matrixWorld)}else if(a.visible){a.rotation.set(.16+oe*.3,-.42+j*.4+Math.sin(D*.22)*.08,.03);for(let le=0;le<x;le++){const ye=k[le],We=(D*.5+ye.phase)%1;M[le*3]=-3.6+We*3.28,M[le*3+1]=ye.y*(1.15-We*.43),M[le*3+2]=ye.z*(1.15-We*.43)}I.attributes.position.needsUpdate=!0,_.update(D),a.updateMatrixWorld(!0),N.left.set(-2.55,-1.15,0).applyMatrix4(a.matrixWorld),N.barrier.set(-.22,2.25,0).applyMatrix4(a.matrixWorld),N.core.set(1.98,-1.45,0).applyMatrix4(a.matrixWorld)}else o.rotation.set(.18+oe*.3,-.42+j*.4+Math.sin(D*.2)*.08,.04),ie.update(D),o.updateMatrixWorld(!0),N.left.set(-2.6,1.35,0).applyMatrix4(o.matrixWorld),N.barrier.set(-.2,2.2,0).applyMatrix4(o.matrixWorld),N.core.set(1.32,-1.5,0).applyMatrix4(o.matrixWorld)}}}class fh{host;renderer;c2dCanvas;c2d;scene=new Ut;camera=new Ha(34,16/9,.2,120);glowMap;epochMatrix;boundaryRig;proposal="original";active=!1;disposed=!1;rafId=0;lastMs=0;elapsed=0;epochRunStartMs=0;timeScale=1;dragging=!1;dragX=0;dragY=0;az=0;el=0;targetAz=0;targetEl=0;width=1280;height=720;dpr=1;_proj=new Q;onResizeBound=()=>this.resize();onDownBound=e=>{!this.active||!this.isBoundary()||(this.dragging=!0,this.dragX=e.clientX,this.dragY=e.clientY)};onMoveBound=e=>{this.dragging&&(this.targetAz+=(e.clientX-this.dragX)*.0065,this.targetEl=te.clamp(this.targetEl+(e.clientY-this.dragY)*.0055,-.8,.8),this.dragX=e.clientX,this.dragY=e.clientY)};onUpBound=()=>{this.dragging=!1};constructor(e){this.host=e,this.renderer=new Oa({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Wa,this.renderer.toneMappingExposure=1.1,this.renderer.setClearColor(0,0),Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.c2dCanvas=document.createElement("canvas"),Object.assign(this.c2dCanvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.c2d=this.c2dCanvas.getContext("2d"),this.host.append(this.renderer.domElement,this.c2dCanvas),this.scene.add(new Vo(16772825,6056066,1.35));const t=new is(16772041,3.8);t.position.set(4,6,4.5),this.scene.add(t);const a=new is(8965360,2.2);a.position.set(-5,2,3),this.scene.add(a),this.glowMap=mh(),this.epochMatrix=nn(),this.boundaryRig=uh(this.glowMap),this.scene.add(this.boundaryRig.root),window.addEventListener("resize",this.onResizeBound),window.addEventListener("pointerdown",this.onDownBound),window.addEventListener("pointermove",this.onMoveBound),window.addEventListener("pointerup",this.onUpBound),this.resize()}setProposal(e){const t=this.proposal!==e;this.proposal=e,t&&(this.epochRunStartMs=performance.now(),this.targetAz=0,this.targetEl=0,this.az=0,this.el=0),this.setActive(e!=="original")}setTimeScale(e){this.timeScale=Number.isFinite(e)?te.clamp(e,.1,2.5):1}replayEpochs(){this.epochRunStartMs=performance.now()}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.epochRunStartMs===0&&(this.epochRunStartMs=this.lastMs),this.rafId=requestAnimationFrame(this.loop)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.host.style.background="",this.c2d.clearRect(0,0,this.width,this.height),this.renderer.clear()))}resize(){if(this.disposed)return;const e=Math.max(1,this.host.clientWidth||window.innerWidth||1280),t=Math.max(1,this.host.clientHeight||window.innerHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=t,this.dpr=a,this.renderer.setDrawingBufferSize(e,t,a),this.c2dCanvas.width=Math.round(e*a),this.c2dCanvas.height=Math.round(t*a),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}isBoundary(){return this.proposal==="boundary_baffle_wall"||this.proposal==="boundary_baffle_vault"||this.proposal==="boundary_baffle_hemisphere"}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t*this.timeScale;const a=1-Math.exp(-6*t);this.az+=(this.targetAz-this.az)*a,this.el+=(this.targetEl-this.el)*a;const o=this.width<720||this.height<460,i=this.isBoundary(),r=o?.36:.33;this.camera.position.set(0,0,14.4),this.camera.aspect=this.width/Math.max(1,this.height),this.camera.updateProjectionMatrix(),this.camera.projectionMatrix.elements[8]=1-2*r,this.boundaryRig.root.visible=i;const n=this.c2d;if(n.setTransform(this.dpr,0,0,this.dpr,0,0),n.clearRect(0,0,this.width,this.height),this.proposal==="epochs_matrix_breath"){this.host.style.background="";const l=Math.max(0,(e-this.epochRunStartMs)/1e3*this.timeScale);ph(n,this.width,this.height,this.elapsed,l,this.epochMatrix)}else if(i){this.host.style.background="rgba(3, 6, 12, 0.90)";const l=this.proposal==="boundary_baffle_wall"?"baffle":this.proposal==="boundary_baffle_vault"?"vault":"hemisphere";this.boundaryRig.update(this.elapsed,l,this.az,this.el),this.drawBoundaryAnnotations(n,l)}else this.host.style.background="";this.renderer.render(this.scene,this.camera)};project(e){return this._proj.copy(e).project(this.camera),{x:(this._proj.x+1)*.5*this.width,y:(1-this._proj.y)*.5*this.height}}drawTag(e,t,a,o,i,r,n="left",l=1){if(l<=.04)return;const c=this.width*.64,d=this.project(t),h=Math.min(c-(n==="left"?124:10),Math.max(24,d.x+i)),p=Math.min(this.height-48,Math.max(36,d.y+r));e.save(),e.globalAlpha=l,e.strokeStyle=o.replace("1)","0.45)"),e.lineWidth=.95,e.beginPath(),e.moveTo(d.x,d.y),e.lineTo(h+(n==="right"?4:-4),p-3),e.stroke(),e.font="600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign=n,e.fillStyle="rgba(2, 6, 12, 0.88)",e.fillText(a,h+1,p+1),e.fillStyle=o,e.fillText(a,h,p),e.restore()}drawCaption(e,t,a){const o=Math.max(24,this.width*.035),i=this.height-Math.max(26,this.height*.05);e.textAlign="left",e.font="10px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(126, 200, 232, 0.82)",e.fillText(t,o,i-15),e.fillStyle="rgba(226, 236, 246, 0.92)",e.fillText(a,o,i)}drawBoundaryAnnotations(e,t){const{anchors:a}=this.boundaryRig;t==="baffle"?(this.drawTag(e,a.left,"OUTSIDE SKY · BLOCKED","rgba(148, 214, 248, 1)",-12,18,"center"),this.drawTag(e,a.barrier,"SEALED BULKHEAD","rgba(235, 198, 138, 1)",0,-14,"center"),this.drawTag(e,a.core,"INWARD ONLY","rgba(255, 224, 162, 1)",10,14,"center")):t==="vault"?(this.drawTag(e,a.left,"OUTSIDE SKY · BLOCKED","rgba(148, 214, 248, 1)",-12,18,"center"),this.drawTag(e,a.barrier,"3-STAGE BAFFLE","rgba(235, 198, 138, 1)",0,-14,"center"),this.drawTag(e,a.core,"INWARD CORE","rgba(255, 224, 162, 1)",10,14,"center")):(this.drawTag(e,a.left,"OUTSIDE SKY · SHIELDED","rgba(148, 214, 248, 1)",-16,-12,"center"),this.drawTag(e,a.barrier,"BLACKOUT SHELL","rgba(235, 198, 138, 1)",0,-14,"center"),this.drawTag(e,a.core,"INWARD ONLY","rgba(255, 224, 162, 1)",0,18,"center")),this.drawCaption(e,"04 // CARETAKER BOUNDARY","OVERSEER BLIND OUTSIDE HULL")}dispose(){this.disposed||(this.setActive(!1),this.disposed=!0,window.removeEventListener("resize",this.onResizeBound),window.removeEventListener("pointerdown",this.onDownBound),window.removeEventListener("pointermove",this.onMoveBound),window.removeEventListener("pointerup",this.onUpBound),this.scene.traverse(e=>{(e instanceof U||e instanceof Ls||e instanceof Ee)&&(e.geometry?.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(a=>a?.dispose()))}),this.glowMap.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove(),this.c2dCanvas.remove())}}class vh{constructor(e,t,a,o,i,r){this.appRoot=e,this.optics=a,this.minigameHost=o,this.wakeupCanvas=i,this.dreamWorld=r}cosmicHost=null;cosmic=null;proposalHost=null;proposals=null;overlayHost=null;overlay=null;siblingHost=null;siblingRenderer=null;walkHost=null;walk=null;mgShell=null;mg3dHost=null;mg3d=null;mg2dHost=null;mg2d=null;mgConceptPaused=!1;transitions=null;lastBiome=null;lastCosmicMount=null;apertureTransitionActive=!1;sync(e,t){this.syncTitleLiveControls(e,t),this.syncOverseerProposals(e,t),this.syncSiblingProposals(e,t),this.syncCosmic(e,t),this.syncOverlay(e,t),this.syncMinigame(e,t),this.syncDreamWalk(e,t),t.imageGrade!=="original"?(this.appRoot.dataset.ltImageGrade=t.imageGrade,this.appRoot.style.setProperty("--lt-grade-strength",String(t.gradeStrength/100))):(delete this.appRoot.dataset.ltImageGrade,this.appRoot.style.removeProperty("--lt-grade-strength"))}syncTitleLiveControls(e,t){if(e.id!=="title"){delete this.appRoot.dataset.ltTitleStyle;return}this.optics?.updateTitleHorizonOptions({scale:t.titleHorizonScale,offsetYawDeg:t.titleHorizonOffset,zeissTint:t.cosmicZeissTint/100,speed:t.cosmicSpeed}),this.appRoot.dataset.ltTitleStyle=t.titleStyle}ensureProposals(e){if(this.proposalHost||(this.proposalHost=document.createElement("div"),this.proposalHost.className="lt-proposal-host"),this.proposalHost.parentElement!==e){const t=e.querySelector("#wakeup-canvas-mount");t&&t.nextSibling?e.insertBefore(this.proposalHost,t.nextSibling):e.appendChild(this.proposalHost)}return this.proposals||(this.proposals=new fh(this.proposalHost)),this.proposals}setWakeupCanvasOpacity(e){const t=this.appRoot.querySelector("#wakeup-canvas-mount");t&&(t.style.opacity=e?"0":"")}syncOverseerProposals(e,t){if(this.apertureTransitionActive)return;const a=this.appRoot.querySelector("#boot-screen"),o=e.id==="overseer_briefing",i=o?t.overseerProposal:"original";if(!o||i==="original"||!a){this.proposals?.setProposal("original"),this.proposalHost&&(this.proposalHost.style.display="none",this.proposalHost.classList.remove("is-screen-blend","is-transition-top")),this.setWakeupCanvasOpacity(!1),o&&e.briefingPhase==="anim_aperture"&&(this.appRoot.querySelector("#optics-layer")?.classList.remove("hidden"),this.optics?.setAmbientDrift(!0),this.optics?.setTitleHorizonActive?.(!1),this.optics?.setActive(!0));return}const r=this.ensureProposals(a),n=Wn(i),l=Hn(i);this.setWakeupCanvasOpacity(n),this.proposalHost&&(this.proposalHost.style.display="block",this.proposalHost.style.opacity=String(t.cosmicOpacity/100),this.proposalHost.classList.toggle("is-screen-blend",l),this.proposalHost.classList.remove("is-transition-top")),r.setTimeScale(t.cosmicSpeed),r.setProposal(i)}previewApertureToTitle(e,t){const a=this.appRoot.querySelector("#prologue-convo-ribbon");a?.classList.add("is-dissolving"),this.setWakeupCanvasOpacity(!1),this.appRoot.querySelector("#optics-layer")?.classList.remove("hidden"),this.optics?.setAmbientDrift(!0),this.optics?.setTitleHorizonActive?.(!1),this.optics?.setActive(!0),this.apertureTransitionActive=!0,this.wakeupCanvas?.triggerApertureDismiss(),this.wakeupCanvas?.setActive(!0),window.setTimeout(()=>{this.apertureTransitionActive=!1,a?.classList.remove("is-dissolving"),t()},1850)}ensureCosmic(e){return this.cosmicHost||(this.cosmicHost=document.createElement("div"),this.cosmicHost.className="lt-live-cosmic-host"),this.lastCosmicMount!==e&&(e.prepend(this.cosmicHost),this.lastCosmicMount=e,this.cosmic?.resize(!0)),this.cosmic||(this.cosmic=new ec(this.cosmicHost)),this.cosmic}syncCosmic(e,t){let a="original",o=null;if(e.id==="hibernation"&&(a=t.cryoSubject,o=this.appRoot.querySelector(".hibernation-interlude")),a==="original"||!o){this.cosmic?.setActive(!1),this.cosmicHost&&(this.cosmicHost.style.display="none");return}const i=this.ensureCosmic(o);this.cosmicHost&&(this.cosmicHost.style.display="block",this.cosmicHost.style.opacity=String(t.cosmicOpacity/100)),i.configure({subject:a,mode:"hibernation",transparentBg:!0,frameAlignment:"center",zeissTint:.85},!1),i.setTimeScale(t.cosmicSpeed),i.setActive(!0)}syncSiblingProposals(e,t){const a=this.appRoot.querySelector("#optics-layer"),o=e.id==="sibling_comms",i=o?t.siblingOverlay:"none";if(!o||i==="none"||!a){this.siblingRenderer?.setProposal("none"),this.siblingHost&&(this.siblingHost.style.display="none");return}this.siblingHost||(this.siblingHost=document.createElement("div"),this.siblingHost.className="lt-sibling-host"),this.siblingHost.parentElement!==a&&a.appendChild(this.siblingHost),this.siblingRenderer||(this.siblingRenderer=new Gn(this.siblingHost,this.appRoot)),this.siblingHost.style.display="block",this.siblingRenderer.setWarmth(e.warmthPct),this.siblingRenderer.setSpeed(t.cosmicSpeed),this.siblingRenderer.setOpacity(t.overlayOpacity/100),this.siblingRenderer.setProposal(i)}syncOverlay(e,t){const o={intake:t.dreamPortraitOverlay,overseer_audit:t.overseerOverlay,sky_optics:t.skyOverlay,dream_dialogue:t.dreamPortraitOverlay,hibernation:t.cryoOverlay}[e.id]??"none";if(o==="none"){this.overlay?.setKind("none"),this.overlayHost&&(this.overlayHost.style.display="none");return}this.overlayHost||(this.overlayHost=document.createElement("div"),this.overlayHost.className="lt-live-overlay-host",(this.appRoot.querySelector(".stage")??this.appRoot).appendChild(this.overlayHost),this.overlay=new j0(this.overlayHost,!1)),this.overlayHost.style.display="block",this.overlayHost.style.opacity=String(t.overlayOpacity/100),this.overlayHost.dataset.section=e.id,this.overlay.setWarmth(e.warmthPct),this.overlay.setKind(o)}hideMinigameConcepts(){this.mg3d?.setActive(!1),this.mg3dHost&&(this.mg3dHost.style.display="none"),this.mg2d?.setActive(!1),this.mg2dHost&&(this.mg2dHost.style.display="none"),this.mgConceptPaused&&(this.mgConceptPaused=!1,this.minigameHost?.setPaused(!1))}syncMinigame(e,t){const a=this.appRoot.querySelector("#minigame-layer");if(!a||e.id!=="minigame"||!e.activeMinigameId){this.hideMinigameConcepts(),this.clearMinigameShell();return}const o=e.activeMinigameId,i=Ga(o),r=this.minigameHost?.getActiveMinigame();if(t.minigameView==="hybrid"&&i.hybrid){if(this.hideMinigameConcepts(),r?.setVisualMode?.("3d_hybrid"),t.minigameShell==="fullbleed"){this.clearMinigameShell();return}this.mgShell||(this.mgShell=new $i(a)),a.style.setProperty("--lt-shell-opacity",String(t.minigameShellOpacity/100));const n=r?.getSolvabilityHarness?.().getDiagnostics();this.mgShell.updateTelemetry({code:i.code,title:i.title,group:i.group,warmth:e.warmthPct,stageIndex:n?.stage??1,stageCount:n?.stageCount??3,stageProgress:n?.stageProgress??0}),this.mgShell.setShell(t.minigameShell);return}if(r?.setVisualMode?.("classic"),t.minigameView==="b"||t.minigameView==="c"){this.clearMinigameShell(),this.mg2d?.setActive(!1),this.mg2dHost&&(this.mg2dHost.style.display="none"),this.mgConceptPaused||(this.mgConceptPaused=!0,this.minigameHost?.setPaused(!0)),this.mg3dHost||(this.mg3dHost=document.createElement("div"),this.mg3dHost.className="lt-mg-concept-host",a.appendChild(this.mg3dHost)),this.mg3dHost.style.display="block",this.mg3d||(this.mg3d=new ch(this.mg3dHost)),this.mg3d.getActiveKey()!==`${o}:${t.minigameView}`&&this.mg3d.loadConcept(o,t.minigameView),this.mg3d.setParams(.42,.54,e.warmthPct/100),this.mg3d.setOpticalGrade(t.minigameGrade),this.mg3d.setAutoOrbit(!1),this.mg3d.setActive(!0),this.mg3d.resize();return}if(t.minigameView==="d"){this.clearMinigameShell(),this.mg3d?.setActive(!1),this.mg3dHost&&(this.mg3dHost.style.display="none"),this.mgConceptPaused||(this.mgConceptPaused=!0,this.minigameHost?.setPaused(!0)),this.mg2dHost||(this.mg2dHost=document.createElement("div"),this.mg2dHost.className="lt-mg-concept-2d-host",a.appendChild(this.mg2dHost)),this.mg2dHost.style.display="block",this.mg2d||(this.mg2d=new sd(this.mg2dHost)),this.mg2d.setInstrument(o),this.mg2d.setParams(.42,.54,e.warmthPct/100),this.mg2d.setActive(!0);return}if(this.hideMinigameConcepts(),t.minigameShell==="fullbleed"){this.clearMinigameShell();return}this.mgShell||(this.mgShell=new $i(a)),a.style.setProperty("--lt-shell-opacity",String(t.minigameShellOpacity/100)),this.mgShell.updateTelemetry({code:i.code,title:i.title,group:i.group,warmth:e.warmthPct}),this.mgShell.setShell(t.minigameShell)}clearMinigameShell(){const e=this.appRoot.querySelector("#minigame-layer");e?.style.removeProperty("--lt-shell-opacity"),this.mgShell&&(this.mgShell.setShell("fullbleed"),e?.removeAttribute("data-layout-shell"),this.mgShell.dispose(),this.mgShell=null)}syncDreamWalk(e,t){const a=this.appRoot.querySelector("#dream-layer");if(e.id!=="dream_hub"||!a){this.dreamWorld?.setTemplePreview(null),this.appRoot.removeAttribute("data-lt-dream-3d"),this.walk?.setActive(!1),this.walkHost&&(this.walkHost.style.display="none");return}if(t.dreamBiome==="original_2d"&&t.dreamAtmosphere==="none"&&t.dreamLens===0&&!t.dreamSplitCompare&&(t.dreamFilter==="filmic_clean"||t.dreamFilter==="velvet_phosphene")){this.appRoot.removeAttribute("data-lt-dream-3d"),this.walk?.setActive(!1),this.walkHost&&(this.walkHost.style.display="none"),this.dreamWorld?.setTemplePreview({effectId:t.dreamFilter==="filmic_clean"?"none":"velvet_phosphene",intensity:t.dreamFilterIntensity/100,autoGlide:t.dreamAutoGlide,timeScale:t.dreamSpeed});return}this.dreamWorld?.setTemplePreview(null);const i=t.dreamBiome==="original_2d"?"floating_cloud_temple":t.dreamBiome;this.appRoot.setAttribute("data-lt-dream-3d","1"),this.walkHost||(this.walkHost=document.createElement("div"),this.walkHost.className="lt-live-walk-host",a.prepend(this.walkHost),this.walk=new V0(this.walkHost)),this.walkHost.style.display="block",this.lastBiome!==i&&(this.lastBiome=i,this.walk.loadScene("open_hub",i,!1)),this.walk.setFilter(t.dreamFilter),this.walk.setIntensity(t.dreamFilterIntensity/100),this.walk.setSplitCompare(t.dreamSplitCompare?.5:0),this.walk.setAtmosphereFx(t.dreamAtmosphere),this.walk.setPrismFold(t.dreamLens),this.walk.setAutoGlide(t.dreamAutoGlide),this.walk.setTimeScale(t.dreamSpeed),this.walk.setWarmth(e.warmthPct),this.walk.setActive(!0)}playTransition(e){this.transitions||(this.transitions=new $n(document.body,{switchStage:()=>{}})),this.transitions.play(e)}replayAnimation(e,t){if(e.id==="overseer_briefing"&&e.briefingPhase==="anim_epochs"){t.overseerProposal==="original"?this.wakeupCanvas?.replayCurrentPhase():this.proposals?.replayEpochs();return}if(e.id==="overseer_briefing"&&e.briefingPhase==="anim_shell"){this.wakeupCanvas?.replayCurrentPhase();return}e.id==="hibernation"&&t.cryoTransition!=="original"&&this.playTransition(t.cryoTransition)}dispose(){delete this.appRoot.dataset.ltImageGrade,delete this.appRoot.dataset.ltTitleStyle,this.appRoot.removeAttribute("data-lt-dream-3d"),this.appRoot.style.removeProperty("--lt-grade-strength"),this.dreamWorld?.setTemplePreview(null),this.setWakeupCanvasOpacity(!1),this.transitions?.dispose(),this.proposals?.dispose(),this.siblingRenderer?.dispose(),this.cosmic?.dispose(),this.overlay?.dispose(),this.walk?.dispose(),this.minigameHost?.getActiveMinigame()?.setVisualMode?.("classic"),this.hideMinigameConcepts(),this.mg3d?.dispose(),this.mg2d?.dispose(),this.mg3d=null,this.mg2d=null,this.clearMinigameShell(),this.mg3dHost?.remove(),this.mg2dHost?.remove(),this.proposalHost?.remove(),this.siblingHost?.remove(),this.cosmicHost?.remove(),this.overlayHost?.remove(),this.walkHost?.remove()}}const gh=new Map(Go.map(s=>[s.id,s.label])),qi="0.4.0 (director-studio)";function Bi(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`ds-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}async function Oi(s){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(s),!0}catch{}try{const e=document.createElement("textarea");e.value=s,e.style.cssText="position:fixed;opacity:0",document.body.appendChild(e),e.select();const t=document.execCommand("copy");return e.remove(),t}catch{return!1}}class yh{constructor(e,t,a,o){this.root=e,this.store=t,this.ui=o,this.bridge=new vh(e,a,o?.parts.r.optics,o?.parts.minigameHost,o?.parts.wakeupCanvas,o?.parts.dreamWorld),this.nav=o?new Cl(o):null;const i=o?.getFeedbackServices();this.feedbackStore=i?.store??new ln,this.getContextFn=i?.getContext??(async()=>this.buildFallbackContext()),this.captureShotFn=i?.captureScreenshot??(async()=>null),this.getTelemetryFn=i?.getTelemetrySummary??(()=>({})),this.openF8Fn=i?.openFeedbackOverlay??(()=>{});const r=hl(window.location.search),n=r&&this.nav?this.nav.jumpToScene(r.sceneId):void 0;n&&(this.lastSceneId=n.id),this.ctx=ma(e,t.getState());const l=this.activeSceneSpec();this.expandedAreas.add(l?.typeId??Hs(this.ctx.id)),this.cfg=He(this.ctx.id,{},this.ctx.briefingPhase),this.lod=window.innerWidth>=1024?"director":"cinema",this.store.setPersistenceSuppressed(this.previewIsolated),this.topbar.className="ds-topbar",this.topbar.setAttribute("aria-label","Director Studio toolbar"),this.rail.className="ds-rail",this.rail.setAttribute("aria-label","Scene browser and Visual Vault"),this.transport.className="ds-transport",this.panel.id="live-tune-panel",this.panel.className="lt-panel",this.panel.setAttribute("aria-labelledby","live-tune-scene"),this.trigger.type="button",this.trigger.className="lt-pill",this.trigger.setAttribute("aria-controls","live-tune-panel"),this.trigger.title="Open Director Studio (Shift+T)",this.trigger.textContent="Director Studio [Shift+T]",this.trigger.onclick=()=>this.setLod("director"),document.body.prepend(this.topbar,this.rail,this.transport),document.body.append(this.panel,this.trigger),this.bindGlobalEvents(),this.unsubFeedback=this.feedbackStore.subscribe(()=>{this.refreshNotesCache()}),this.migrateLegacyPicks(),this.refreshNotesCache(),this.probeWorkspaceEndpoint(),this.timer=window.setInterval(()=>this.followScene(),180),this.applyBodyClasses(),this.syncPreview(),n?.transitionId&&this.bridge.playTransition(n.transitionId),this.render(),this.requestViewportResize()}bridge;nav;feedbackStore;vaultStore=new vl;getContextFn;captureShotFn;getTelemetryFn;openF8Fn;topbar=document.createElement("header");rail=document.createElement("aside");transport=document.createElement("div");panel=document.createElement("aside");trigger=document.createElement("button");timer;unsubFeedback;ctx;cfg;lastSceneId=null;lastActiveMgRef=null;lod;frameMode="fit";railOpen=!0;railTab="scenes";queueOpen=!1;advancedOpen=!1;previewIsolated=!0;comparing=!1;compareBackupCfg=null;sceneSearch="";expandedAreas=new Set;draftNotesByScene=new Map;vaultFilter={mode:"parked",category:"all",query:""};editingVaultNoteId=null;notesCache=[];editingQueueId=null;queueStatus="";queueThumbUrls=new Map;workspaceAvailable=!1;toast="";lastUndoNoteId=null;toastTimer=null;buildFallbackContext(){const e=this.store.getState();return{capturedAtIso:new Date().toISOString(),url:window.location.href,viewport:{width:window.innerWidth,height:window.innerHeight,dpr:window.devicePixelRatio||1},screenSummary:this.ctx.label,gameState:{...e},activeSurfaces:{},dialogue:null,optics:null,minigame:null,audio:{activeMusicCueLabel:"",muted:!1,voiceEnabled:!0,dialoguePacing:"normal"},perf:null,recentConsole:[],recentTelemetryEvents:[]}}bindGlobalEvents(){window.addEventListener("keydown",this.handleShortcut),window.addEventListener("i1419:qa-drawer-state",this.handleQaState),this.panel.addEventListener("keydown",e=>{const t=e.target instanceof HTMLElement?e.target:null,a=!!t?.closest('input, textarea, select, [contenteditable="true"]');if(a&&(e.metaKey||e.ctrlKey)&&e.key==="Enter"&&t?.matches("[data-tune-scene-note]")){e.preventDefault(),this.recordDecision();return}if(e.key==="Escape"){if(a&&t){t.blur();return}e.preventDefault(),this.setLod("cinema");return}!a&&this.isShortcut(e)&&(e.preventDefault(),this.setLod(this.lod==="cinema"?"director":"cinema"))})}isShortcut(e){return e.shiftKey&&e.key.toLowerCase()==="t"&&!e.repeat}handleShortcut=e=>{(e.target instanceof HTMLElement?e.target:null)?.closest('input, textarea, select, [contenteditable="true"]')||this.isShortcut(e)&&(e.preventDefault(),this.setLod(this.lod==="cinema"?"director":"cinema"))};handleQaState=e=>{const t=!!e.detail?.open;t&&this.lod==="director"?(this.lod="qa",this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize()):!t&&this.lod==="qa"&&(this.lod="director",this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize())};applyBodyClasses(){const e=this.lod!=="cinema";document.body.classList.toggle("ds-studio-active",e),document.body.classList.toggle("ds-lod-director",this.lod==="director"),document.body.classList.toggle("ds-lod-qa",this.lod==="qa"),document.body.classList.toggle("ds-rail-collapsed",!this.railOpen),document.body.classList.toggle("ds-queue-open",this.queueOpen),document.body.dataset.dsFrame=this.frameMode,this.panel.hidden=!e,this.trigger.hidden=e}requestViewportResize(){requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")))}setLod(e){this.lod!==e&&(this.lod=e,this.applyBodyClasses(),e==="qa"?window.dispatchEvent(new CustomEvent("i1419:qa-drawer",{detail:{open:!0}})):window.dispatchEvent(new CustomEvent("i1419:qa-drawer",{detail:{open:!1}})),this.render(),this.requestViewportResize())}toggle(e){e===!0?this.setLod(this.lod==="cinema"?"director":this.lod):e===!1?this.setLod("cinema"):this.setLod(this.lod==="cinema"?"director":"cinema")}async migrateLegacyPicks(){const e=jn(),t=Object.keys(e);if(!t.length)return;const a=await this.feedbackStore.listNotes(),o=new Set(a.map(i=>i.directorReview?.sceneId).filter(Boolean));for(const i of t){const r=e[i],n=r.specificSceneId??i;if(o.has(n))continue;const l=r.sceneTypeId??"opening",c=ws.find(h=>h.id===l),d=r.updatedAt??new Date().toISOString();await this.feedbackStore.saveNote({id:Bi(),sessionId:this.feedbackStore.getSessionId(),createdAtIso:d,updatedAtIso:d,comment:r.note??"",categories:["visual"],pin:null,screenshotBlob:null,screenshotMime:null,screenshotWidth:0,screenshotHeight:0,context:await this.getContextFn(),directorReview:{kind:"decision",sceneId:n,areaId:l,areaTitle:c?.title??l,sceneLabel:r.sceneLabel??n,sectionKey:i,lookLabel:r.lookLabel??"Saved Pick",settingsDiff:[],warmthPct:r.warmthPct,configSnapshot:{...r}}})}Yn()}async refreshNotesCache(){this.notesCache=await this.feedbackStore.listNotes(),this.renderTopBar(),this.renderRail(),this.queueOpen?this.renderQueue():this.renderInspector()}async probeWorkspaceEndpoint(){try{const e=await fetch("/__dev/feedback/status",{method:"GET"});if(e.ok){const t=await e.json();this.workspaceAvailable=!!t?.ok}}catch{this.workspaceAvailable=!1}this.queueOpen&&this.renderQueue()}activeSceneSpec(){return pl(this.ctx,this.store.getState().shift,this.lastSceneId)}activeSceneId(){return this.activeSceneSpec()?.id??this.ctx.key}recordedDecisionFor(e){for(let t=this.notesCache.length-1;t>=0;t--){const a=this.notesCache[t];if(a.directorReview?.kind==="decision"&&a.directorReview.sceneId===e)return a}}recordedSceneIds(){const e=new Set;for(const t of this.notesCache)t.directorReview?.kind==="decision"&&e.add(t.directorReview.sceneId);return e}recordedCfgFor(e){const a=this.recordedDecisionFor(e)?.directorReview?.configSnapshot;return a?He(this.ctx.id,a,this.ctx.briefingPhase):null}followScene(){const e=ma(this.root,this.store.getState()),t=this.ui?.parts.minigameHost.getActiveMinigame()??null,a=t!==this.lastActiveMgRef;if(this.lastActiveMgRef=t,e.key===this.ctx.key&&e.briefingPhase===this.ctx.briefingPhase&&e.warmthPct===this.ctx.warmthPct){a&&e.id==="minigame"&&this.syncPreview();return}const o=e.key!==this.ctx.key||e.briefingPhase!==this.ctx.briefingPhase;if(this.ctx=e,o){this.comparing=!1,this.compareBackupCfg=null;const i=this.activeSceneSpec();i&&this.expandedAreas.add(i.typeId);const r=this.recordedCfgFor(this.activeSceneId());this.cfg=r??He(e.id,{},e.briefingPhase),this.syncPreview(),this.render()}else{this.syncPreview();const i=this.panel.querySelector("[data-tune-warmth-out]");i&&(i.textContent=`${e.warmthPct}%`)}}curatedLooks(){if(this.ctx.id==="overseer_briefing")return Na(this.ctx.briefingPhase).map((e,t)=>({id:String(t),label:e.label,cfg:He(this.ctx.id,{overseerProposal:e.id},this.ctx.briefingPhase),vaultId:void 0}));if(this.ctx.id==="minigame"){const e=this.ctx.activeMinigameId??"wave_shaper",t=Ga(e),a=t.choices.map(o=>{const i={minigameView:o.key};return o.key==="0"?i.minigameShell="fullbleed":o.key==="a"&&(i.minigameShell=o.recommendedShell??"telemetry_arc"),{id:o.key,label:o.key==="0"?"0 · Current Build (Live Reticle)":`${o.badge} · ${o.name}`,cfg:He(this.ctx.id,i,this.ctx.briefingPhase),vaultId:o.key==="0"?void 0:`mg_concept:${e}:${o.key}`}});return t.hybrid&&a.splice(1,0,{id:"hybrid",label:`${t.hybrid.badge} · ${t.hybrid.name}`,cfg:He(this.ctx.id,{minigameView:"hybrid",minigameShell:t.hybrid.recommendedShell??"fullbleed"},this.ctx.briefingPhase),vaultId:`mg_concept:${e}:hybrid`}),a}return[{label:"0 · Current Build",values:{}},...oa[this.ctx.id].looks].map(({label:e,values:t},a)=>({id:String(a),label:e,cfg:He(this.ctx.id,t,this.ctx.briefingPhase),vaultId:void 0}))}currentLook(){return this.curatedLooks().find(({cfg:t})=>gs(this.ctx.id,t,this.cfg))??{id:"custom",label:"Custom",cfg:this.cfg,vaultId:void 0}}syncPreview(){const e=this.comparing?He(this.ctx.id,{},this.ctx.briefingPhase):this.cfg;this.bridge.sync(this.ctx,e)}computeSettingsDiff(e){const t=ir(),a=[];for(const o of Cs(this.ctx.id,e))if(e[o]!==t[o]){const i=xi(o,e,this.ctx.briefingPhase,this.ctx.activeMinigameId).find(r=>r.id===e[o]);a.push({label:Ks[o].label,value:i?.label??String(e[o]),code:String(e[o])})}for(const o of Vt(this.ctx.id,e))e[o.key]!==t[o.key]&&a.push({label:o.label,value:_o(o,e[o.key]),code:o.key});return a}async saveReviewRecord(e,t){const a=this.activeSceneId(),o=this.activeSceneSpec(),i=o?.typeId??Hs(this.ctx.id),r=ws.find(f=>f.id===i),n=await this.getContextFn(),l=await this.captureShotFn(),c=new Date().toISOString(),d=this.currentLook(),h={id:Bi(),sessionId:this.feedbackStore.getSessionId(),createdAtIso:c,updatedAtIso:c,comment:t.comment,categories:["visual"],pin:null,screenshotBlob:l?.blob??null,screenshotMime:l?.mime??null,screenshotWidth:l?.width??0,screenshotHeight:l?.height??0,context:n,directorReview:{kind:e,sceneId:a,areaId:i,areaTitle:r?.title??i,sceneLabel:o?.label??this.ctx.label,sectionKey:this.ctx.key,lookLabel:t.lookLabel??d.label,proposalId:this.ctx.id==="overseer_briefing"?this.cfg.overseerProposal:void 0,settingsDiff:this.computeSettingsDiff(this.cfg),warmthPct:this.ctx.warmthPct,pruneAlternatives:t.pruneAlternatives,vaultItemId:t.vaultItem?.id,vaultItemLabel:t.vaultItem?.label,sourceSceneId:t.sourceSceneId,targetSceneId:t.targetSceneId,configSnapshot:Xn(this.ctx.id,this.cfg)}},p=e==="decision"?this.recordedDecisionFor(a):void 0;return p?(await this.feedbackStore.updateNote(p.id,{comment:h.comment,directorReview:h.directorReview}),p):(await this.feedbackStore.saveNote(h),h)}flashToast(e,t=null){this.toast=e,this.lastUndoNoteId=t,this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toast="",this.lastUndoNoteId=null,this.toastTimer=null,this.queueOpen||this.renderInspector()},4500),this.queueOpen||this.renderInspector()}async recordDecision(){const e=this.activeSceneId(),t=(this.draftNotesByScene.get(e)??"").trim(),a=!!this.recordedDecisionFor(e),o=await this.saveReviewRecord("decision",{comment:t,pruneAlternatives:!0});this.flashToast(a?"✓ Decision updated":"✓ Decision recorded",a?null:o.id)}async addNoteOnly(){const e=this.activeSceneId(),t=(this.draftNotesByScene.get(e)??"").trim();if(!t){this.panel.querySelector("[data-tune-scene-note]")?.focus();return}const a=await this.saveReviewRecord("note",{comment:t});this.draftNotesByScene.set(e,""),this.flashToast("✓ Note added to queue",a.id)}async parkActiveItem(e){const t=e?ho(e):po(this.ctx,this.cfg);if(!t)return;const a=this.activeSceneId(),o=(this.draftNotesByScene.get(a)??"").trim();this.vaultStore.parkItem(t.id,{sourceSceneId:a,note:o}),await this.saveReviewRecord("vault_park",{comment:o||`Park and unassign from ${this.activeSceneSpec()?.label??a}.`,vaultItem:t,sourceSceneId:a}),e||(this.cfg=He(this.ctx.id,{},this.ctx.briefingPhase),this.syncPreview()),this.flashToast(`✓ Parked "${t.label}" in Vault`),this.render()}async assignVaultItemHere(e){const t=ho(e);if(!t)return;const a=this.activeSceneId();this.vaultStore.assignItem(t.id,a),t.previewSectionId===this.ctx.id&&(this.cfg=He(this.ctx.id,{...this.cfg,...t.previewPatch},this.ctx.briefingPhase),this.syncPreview()),await this.saveReviewRecord("vault_assign",{comment:`Assign/adapt "${t.label}" for ${this.activeSceneSpec()?.label??a}.`,vaultItem:t,targetSceneId:a}),this.flashToast(`✓ Assigned "${t.label}" here`),this.render()}previewVaultItem(e){const t=ho(e);if(t){if(t.previewSectionId!==this.ctx.id&&this.nav){const a=t.originSceneId??(t.previewSectionId==="minigame"?"mg_wave_shaper":t.previewSectionId==="dream_hub"?"dream_hub_s1":t.previewSectionId==="sibling_comms"?"comms_hub":t.previewSectionId==="sky_optics"?"sky_s1":t.previewSectionId==="hibernation"?"cryo_sleep":void 0);a&&(this.lastSceneId=a,this.nav.jumpToScene(a),this.ctx=ma(this.root,this.store.getState()))}this.cfg=He(this.ctx.id,{...this.cfg,...t.previewPatch},this.ctx.briefingPhase),this.syncPreview(),this.render()}}jumpToScene(e){if(!this.nav)return;const t=this.nav.jumpToScene(e);t&&(this.lastSceneId=t.id,this.expandedAreas.add(t.typeId),this.ctx=ma(this.root,this.store.getState()),this.cfg=this.recordedCfgFor(t.id)??He(this.ctx.id,{},this.ctx.briefingPhase),this.comparing=!1,this.syncPreview(),t.transitionId&&this.bridge.playTransition(t.transitionId),this.render())}stepScene(e){const t=this.activeSceneSpec(),a=Is(t?.typeId??Hs(this.ctx.id));if(!a.length)return;const o=Math.max(0,a.findIndex(r=>r.id===t?.id)),i=a[(o+e+a.length)%a.length];i&&this.jumpToScene(i.id)}render(){this.renderTopBar(),this.renderRail(),this.renderTransport(),this.queueOpen?this.renderQueue():this.renderInspector()}renderTopBar(){this.topbar.innerHTML=yl({lod:this.lod,frameMode:this.frameMode,previewIsolated:this.previewIsolated,railOpen:this.railOpen,railTab:this.railTab,parkedCount:this.vaultStore.parkedCount(),queueCount:this.notesCache.length,queueOpen:this.queueOpen}),this.topbar.querySelectorAll("[data-ds-lod]").forEach(e=>{e.onclick=()=>this.setLod(e.dataset.dsLod)}),this.topbar.querySelectorAll("[data-ds-frame-mode]").forEach(e=>{e.onclick=()=>{this.frameMode=e.dataset.dsFrameMode,this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize()}}),this.topbar.querySelector("[data-ds-toggle-rail]").onclick=()=>{this.railOpen=!this.railOpen,this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize()},this.topbar.querySelector("[data-ds-toggle-isolated]").onclick=()=>{this.previewIsolated=!this.previewIsolated,this.store.setPersistenceSuppressed(this.previewIsolated),this.renderTopBar()},this.topbar.querySelector("[data-ds-open-vault]").onclick=()=>{this.railOpen=!0,this.railTab="vault",this.applyBodyClasses(),this.renderTopBar(),this.renderRail(),this.requestViewportResize()},this.topbar.querySelector("[data-ds-toggle-queue]").onclick=()=>{this.queueOpen=!this.queueOpen,this.applyBodyClasses(),this.renderTopBar(),this.queueOpen?this.renderQueue():this.renderInspector(),this.requestViewportResize()}}renderRail(){const e=this.activeSceneSpec(),t=this.vaultStore.parkedCount(),a=`<div class="ds-rail-tabs" role="tablist">
      <button type="button" class="ds-seg-btn ${this.railTab==="scenes"?"is-active":""}" data-ds-rail-tab="scenes">Scenes (62)</button>
      <button type="button" class="ds-seg-btn ${this.railTab==="vault"?"is-active":""}" data-ds-rail-tab="vault">Vault (${t})</button>
    </div>`,o=this.railTab==="scenes"?bl({activeSceneId:e?.id??"",searchQuery:this.sceneSearch,expandedAreas:this.expandedAreas,recordedSceneIds:this.recordedSceneIds(),parkedCountByScene:n=>this.vaultStore.parkedCountForScene(n)}):gl({filter:this.vaultFilter,entries:this.vaultStore.listAll(this.vaultFilter),parkedCount:t,activeSceneId:this.activeSceneId(),activeSceneLabel:e?.label??this.ctx.label,editingNoteId:this.editingVaultNoteId});this.rail.innerHTML=`${a}<div class="ds-rail-body">${o}</div>`,this.rail.querySelectorAll("[data-ds-rail-tab]").forEach(n=>{n.onclick=()=>{this.railTab=n.dataset.dsRailTab,this.renderRail(),this.renderTopBar()}});const i=this.rail.querySelector("[data-ds-scene-search]");i&&(i.oninput=()=>{this.sceneSearch=i.value,this.renderRail();const n=this.rail.querySelector("[data-ds-scene-search]");n&&(n.focus(),n.setSelectionRange(n.value.length,n.value.length))}),this.rail.querySelectorAll("[data-ds-toggle-area]").forEach(n=>{n.onclick=()=>{const l=n.dataset.dsToggleArea;this.expandedAreas.has(l)?this.expandedAreas.delete(l):this.expandedAreas.add(l),this.renderRail()}}),this.rail.querySelectorAll("[data-ds-jump-scene]").forEach(n=>{n.onclick=()=>this.jumpToScene(n.dataset.dsJumpScene)}),this.rail.querySelectorAll("[data-vault-mode]").forEach(n=>{n.onclick=()=>{this.vaultFilter.mode=n.dataset.vaultMode,this.renderRail()}}),this.rail.querySelectorAll("[data-vault-cat]").forEach(n=>{n.onclick=()=>{this.vaultFilter.category=n.dataset.vaultCat,this.renderRail()}});const r=this.rail.querySelector("[data-vault-search]");r&&(r.oninput=()=>{this.vaultFilter.query=r.value,this.renderRail();const n=this.rail.querySelector("[data-vault-search]");n&&(n.focus(),n.setSelectionRange(n.value.length,n.value.length))}),this.rail.querySelectorAll("[data-vault-preview]").forEach(n=>{n.onclick=()=>this.previewVaultItem(n.dataset.vaultPreview)}),this.rail.querySelectorAll("[data-vault-park]").forEach(n=>{n.onclick=()=>void this.parkActiveItem(n.dataset.vaultPark)}),this.rail.querySelectorAll("[data-vault-assign]").forEach(n=>{n.onclick=()=>void this.assignVaultItemHere(n.dataset.vaultAssign)}),this.rail.querySelectorAll("[data-vault-restore]").forEach(n=>{n.onclick=()=>{this.vaultStore.restoreToOrigin(n.dataset.vaultRestore),this.render()}}),this.rail.querySelectorAll("[data-vault-note-edit]").forEach(n=>{n.onclick=()=>{this.editingVaultNoteId=n.dataset.vaultNoteEdit,this.renderRail()}}),this.rail.querySelectorAll("[data-vault-note-cancel]").forEach(n=>{n.onclick=()=>{this.editingVaultNoteId=null,this.renderRail()}}),this.rail.querySelectorAll("[data-vault-note-save]").forEach(n=>{n.onclick=()=>{const l=n.dataset.vaultNoteSave,c=this.rail.querySelector(`[data-vault-note-input="${l}"]`)?.value??"";this.vaultStore.updateNote(l,c),this.editingVaultNoteId=null,this.renderRail()}})}renderTransport(){const e=this.activeSceneId(),t=this.recordedCfgFor(e),a=gs(this.ctx.id,this.cfg,He(this.ctx.id,{},this.ctx.briefingPhase)),o=t?gs(this.ctx.id,this.cfg,t):!1,i=o?"recorded":a?"live":"preview",r=this.comparing?"LIVE · COMPARING":o?"RECORDED":a?"LIVE":"PREVIEW",n=po(this.ctx,this.cfg);this.transport.innerHTML=xl({statusKind:i,statusText:r,sceneLabel:this.activeSceneSpec()?.label??this.ctx.label,canCompare:!a,comparing:this.comparing,canReplay:Kn(this.ctx.id,this.cfg,this.ctx.briefingPhase),parkableLabel:n?.label??null});const l=this.transport.querySelector("[data-ds-compare]");if(l){const c=()=>{this.compareBackupCfg=this.cfg,this.comparing=!0,this.syncPreview(),this.renderTransport()},d=()=>{this.comparing&&(this.comparing=!1,this.compareBackupCfg&&(this.cfg=this.compareBackupCfg),this.syncPreview(),this.renderTransport())};l.onpointerdown=c,l.onpointerup=d,l.onpointerleave=d,l.onpointercancel=d}this.transport.querySelector("[data-ds-replay]")?.addEventListener("click",()=>{this.bridge.replayAnimation(this.ctx,this.cfg)}),this.transport.querySelector("[data-ds-park-active]")?.addEventListener("click",()=>{this.parkActiveItem()}),this.transport.querySelector("[data-ds-quick-f8]")?.addEventListener("click",()=>{this.openF8Fn("capture")})}renderInspector(){const e=this.activeSceneSpec(),t=e?.typeId??Hs(this.ctx.id),a=ws.find(x=>x.id===t),o=Is(t),i=Math.max(0,o.findIndex(x=>x.id===e?.id)),r=this.activeSceneId(),n=this.recordedDecisionFor(r),l=this.recordedCfgFor(r),c=this.currentLook(),d=gs(this.ctx.id,this.cfg,He(this.ctx.id,{},this.ctx.briefingPhase)),h=l?gs(this.ctx.id,this.cfg,l):!1,p=h?"recorded":d?"live":"preview",f=n?h?`RECORDED · ${n.directorReview?.lookLabel??c.label}`:`PREVIEWING ${c.label} · ${n.directorReview?.lookLabel} recorded`:d?"LIVE · Current build default":`PREVIEW · ${c.label}`,m=n?h?"Update Decision Note":`Replace Decision with ${c.label.split(" · ")[0]}`:"Record Decision",u=Zn(this.ctx.id),v=Cs(this.ctx.id,this.cfg).filter(x=>!u.includes(x)),g=Vt(this.ctx.id,this.cfg),b=po(this.ctx,this.cfg)??null,y=this.store.getState().activeDreamPersonaId,w=this.store.getState().prunedPersonas.includes(y);this.panel.innerHTML=wl({areaTitle:a?.title??this.ctx.id,sceneLabel:e?.label??this.ctx.label,sceneIndex:i,sceneCount:Math.max(1,o.length),ctx:this.ctx,cfg:this.cfg,statusLine:f,statusTone:p,looks:this.curatedLooks().map(x=>({id:x.id,label:x.label,isSelected:c.id===x.id,isRecorded:!!(l&&gs(this.ctx.id,x.cfg,l)),isParked:!!(x.vaultId&&this.vaultStore.isParked(x.vaultId)),vaultId:x.vaultId})),primaryFields:u,advancedFields:v,fineControls:g,fieldOptionsHtml:x=>xi(x,this.cfg,this.ctx.briefingPhase,this.ctx.activeMinigameId).map(M=>`<option value="${G(String(M.id))}" ${this.cfg[x]===M.id?"selected":""}>${G(M.label)}</option>`).join(""),advancedOpen:this.advancedOpen,warmthPct:this.ctx.warmthPct,showWarmth:["sky","comms","dream_dialogue","dream_hub","minigames"].includes(t),activePruned:w,showPruned:t==="dream_dialogue",skyTargets:t==="sky"?[...gh.entries()].map(([x,k])=>({id:x,label:k})):[],showTransitions:t==="cryo",noteDraft:this.draftNotesByScene.get(r)??n?.comment??"",primaryCtaLabel:m,hasRecordedDecision:!!n,recordedNoteMatches:!0,parkableItem:b,toast:this.toast,canUndo:!!this.lastUndoNoteId}),this.panel.querySelectorAll("[data-tune-look]").forEach(x=>{x.onclick=()=>{const k=this.curatedLooks().find(M=>M.id===x.dataset.tuneLook);k&&(this.cfg=k.cfg,this.syncPreview(),this.renderTransport(),this.renderInspector())}}),this.panel.querySelectorAll("[data-tune-field]").forEach(x=>{x.onchange=()=>{const k=x.dataset.tuneField,M=x.value,I=k==="dreamLens"?Number(M):M;this.cfg=He(this.ctx.id,{...this.cfg,[k]:I},this.ctx.briefingPhase),this.syncPreview(),this.renderTransport(),this.renderInspector()}}),this.panel.querySelectorAll("[data-tune-fine]").forEach(x=>{x.oninput=()=>{const k=x.dataset.tuneFine;this.cfg=He(this.ctx.id,{...this.cfg,[k]:Number(x.value)},this.ctx.briefingPhase);const M=Vt(this.ctx.id,this.cfg).find(_=>_.key===k),I=this.panel.querySelector(`[data-tune-fine-out="${k}"]`);M&&I&&(I.textContent=_o(M,this.cfg[k])),this.syncPreview(),this.renderTransport()}}),this.panel.querySelectorAll("[data-tune-toggle]").forEach(x=>{x.onclick=()=>{const k=x.dataset.tuneToggle;this.cfg=He(this.ctx.id,{...this.cfg,[k]:!this.cfg[k]},this.ctx.briefingPhase),this.syncPreview(),this.renderTransport(),this.renderInspector()}}),this.panel.querySelector("[data-ds-toggle-adv]")?.addEventListener("click",()=>{this.advancedOpen=!this.advancedOpen,this.renderInspector()});const S=this.panel.querySelector("[data-tune-scene-note]");S&&(S.oninput=()=>{this.draftNotesByScene.set(r,S.value)}),this.panel.querySelector("[data-tune-warmth]")?.addEventListener("input",x=>{const k=Number(x.target.value);this.nav?.setWarmth(k);const M=this.panel.querySelector("[data-tune-warmth-out]");M&&(M.textContent=`${k}%`)}),this.panel.querySelector("[data-tune-pruned]")?.addEventListener("click",()=>{this.nav?.setDreamPersona(y,!w),this.renderInspector()}),this.panel.querySelector("[data-tune-sky-target]")?.addEventListener("change",x=>{const k=x.target.value;k&&this.nav?.slewToSkyTarget(k)}),this.panel.querySelectorAll("[data-tune-transition]").forEach(x=>{x.onclick=()=>this.bridge.playTransition(x.dataset.tuneTransition)}),this.panel.querySelector("[data-ds-record-decision]")?.addEventListener("click",()=>void this.recordDecision()),this.panel.querySelector("[data-ds-add-note]")?.addEventListener("click",()=>void this.addNoteOnly()),this.panel.querySelector("[data-ds-park-active]")?.addEventListener("click",()=>void this.parkActiveItem()),this.panel.querySelector("[data-ds-undo]")?.addEventListener("click",()=>{if(!this.lastUndoNoteId)return;const x=this.lastUndoNoteId;this.lastUndoNoteId=null,this.toast="",this.feedbackStore.deleteNote(x)}),this.panel.querySelectorAll("[data-tune-scene-step]").forEach(x=>{x.onclick=()=>this.stepScene(Number(x.dataset.tuneSceneStep))})}revokeQueueThumbs(){for(const e of this.queueThumbUrls.values())URL.revokeObjectURL(e);this.queueThumbUrls.clear()}renderQueue(){this.revokeQueueThumbs();for(const e of this.notesCache)e.screenshotBlob&&e.screenshotBlob.size>0&&this.queueThumbUrls.set(e.id,URL.createObjectURL(e.screenshotBlob));this.panel.innerHTML=Sl({items:this.notesCache,thumbUrls:this.queueThumbUrls,workspaceAvailable:this.workspaceAvailable,editingId:this.editingQueueId,statusBanner:this.queueStatus}),this.panel.querySelector("[data-ds-toggle-queue]")?.addEventListener("click",()=>{this.queueOpen=!1,this.applyBodyClasses(),this.renderTopBar(),this.renderInspector(),this.requestViewportResize()}),this.panel.querySelectorAll("[data-ds-q-jump]").forEach(e=>{e.onclick=()=>{const t=e.dataset.dsQJump;dr(t)&&this.jumpToScene(t)}}),this.panel.querySelectorAll("[data-ds-q-del]").forEach(e=>{e.onclick=()=>void this.feedbackStore.deleteNote(e.dataset.dsQDel)}),this.panel.querySelectorAll("[data-ds-q-edit]").forEach(e=>{e.onclick=()=>{this.editingQueueId=e.dataset.dsQEdit,this.renderQueue()}}),this.panel.querySelectorAll("[data-ds-q-cancel]").forEach(e=>{e.onclick=()=>{this.editingQueueId=null,this.renderQueue()}}),this.panel.querySelectorAll("[data-ds-q-save]").forEach(e=>{e.onclick=()=>{const t=e.dataset.dsQSave,a=this.panel.querySelector(`[data-ds-q-input="${t}"]`)?.value??"";this.editingQueueId=null,this.feedbackStore.updateNote(t,{comment:a.trim()})}}),this.panel.querySelector("[data-ds-export-prompt]")?.addEventListener("click",async()=>{const e=En(this.notesCache),t=await Oi(e);this.queueStatus=t?`Copied prompt (${this.notesCache.length} item${this.notesCache.length===1?"":"s"})! Queue unchanged.`:"Clipboard blocked — use Download .zip instead.",this.renderQueue()}),this.panel.querySelector("[data-ds-export-zip]")?.addEventListener("click",async()=>{const{filename:e,blob:t}=await cn(this.notesCache,{sessionId:this.feedbackStore.getSessionId(),appVersion:qi,telemetrySummary:this.getTelemetryFn()});Wi.exportBlobFile(e,t),this.queueStatus=`Downloaded ${e}.`,this.renderQueue()}),this.panel.querySelector("[data-ds-export-workspace]")?.addEventListener("click",async()=>{const e=await dn(this.notesCache,{sessionId:this.feedbackStore.getSessionId(),appVersion:qi,telemetrySummary:this.getTelemetryFn()}),t=await Promise.all(e.screenshots.map(async r=>({filename:r.filename,dataUrl:await hn(r.blob)}))),a=await fetch("/__dev/feedback/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sessionId:e.sessionId,markdown:e.markdown,json:e.jsonText,screenshots:t})});if(!a.ok){this.queueStatus=`Workspace save failed (${a.status}).`,this.renderQueue();return}const i=(await a.json()).markdownPath??`.feedback-sessions/${e.sessionId}/FEEDBACK.md`;await Oi(pn(i,this.notesCache.length)),this.queueStatus=`Saved to ${i} & prompt copied!`,this.renderQueue()})}dispose(){this.toastTimer!==null&&window.clearTimeout(this.toastTimer),window.clearInterval(this.timer),window.removeEventListener("keydown",this.handleShortcut),window.removeEventListener("i1419:qa-drawer-state",this.handleQaState),this.unsubFeedback(),this.revokeQueueThumbs(),this.store.setPersistenceSuppressed(!1),document.body.classList.remove("ds-studio-active","ds-lod-director","ds-lod-qa","ds-rail-collapsed","ds-queue-open"),this.bridge.dispose(),this.topbar.remove(),this.rail.remove(),this.transport.remove(),this.panel.remove(),this.trigger.remove()}}function Ph(s,e,t,a){return new yh(s,e,t,a)}export{yh as LiveGameTuner,Ph as mountLiveGameTuner};
