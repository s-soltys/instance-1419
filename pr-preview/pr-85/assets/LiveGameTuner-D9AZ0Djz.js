import{s as Ho,a as co,r as Ri,m as nn,c as ln,b as cn,d as hn,e as dn}from"./index-BtmeyAtj.js";import{l as we,m as Wt,n as ss,F as Ue,g as L,q as Bt,r as as,u as vs,E as ys,M as U,v as Pe,P as G,a as ze,s as bs,o as Re,w as Ws,x as pn,G as W,f as se,y as Mt,z as _e,H as Xe,J as mn,e as O,D as dr,R as pr,c as mi,L as Rt,d as mr,C as tt,k as Se,K as At,U as Ns,V as ut,X as ot,W as ho,Y as un,A as po,Z as ui,_ as Is,S as fs,h as Sa,$ as fn,a0 as gn,a1 as ur,a2 as Fi,i as pa,a3 as Go,a4 as vn,a5 as Q,a6 as ft,a7 as Qe,a8 as j,a9 as js,aa as Ht,ab as et,ac as fi,I as Ka,ad as yn,B as bn,ae as Ma,af as Uo,b as xn,ag as Kt,N as wn,ah as gi,ai as vi,aj as Vo,ak as Sn,O as fr,al as Mn,am as Ga,an as kn,ao as Pn,ap as _n,aq as $i,ar as gr,as as yi,at as Cn,au as Tn,p as No,av as An,aw as In,ax as zn,ay as ma}from"./three-CLdMs8WN.js";import"./inkjs-e9SinVU-.js";const Ln=[{id:"zeiss",label:"✦ Zeiss Optical Glass",shortDesc:"Anamorphic highlight flare, filmic clarity & subtle optical micro-grain."},{id:"cyanotype",label:"✦ Prussian Cyanotype",shortDesc:"Real-time GPU Sobel ink blueprint lines over textured Prussian drafting paper."},{id:"infrared",label:"✦ JWST Thermal IR",shortDesc:"Spitzer/Webb blackbody false-color colormap: indigo, crimson, solar gold & pearl."},{id:"prism_chromatic",label:"✦ 6-Band Cauchy Prism",shortDesc:"Physical 6-wavelength radial dispersion splitting starlight across every facet."},{id:"oneiric_dream",label:"✦ Oneiric Dream Haze",shortDesc:"Breathing organic silk drift & amethyst-gold dream aura bridging optics and sleep."},{id:"chagall_gouache",label:"✦ Chagall Cobalt Gouache",shortDesc:"Velvet ultramarine impasto brushstrokes & luminous cadmium-gold starlight echoing the dream paintings."},{id:"spice_mirage",label:"✦ Desert Spice Mirage",shortDesc:"Warm amber thermal convection heat-shimmer, velvety sandstone bronze grading & sparkling suspended spice motes."}],Dn=[{id:"fullbleed",badge:"L0",label:"Full-Bleed Zeiss",shortDesc:"Current borderless sky-first reticle with floating top/bottom whisper HUD."},{id:"brass_ocular",badge:"L2",label:"Brass Ocular Eyepiece",shortDesc:"Circular machined 180-tick refractor eyepiece framing the live optics with illuminated perimeter pass-lock arc."},{id:"blueprint_plate",badge:"L3",label:"Darkroom Plate Grid",shortDesc:"Palomar glass photographic plate border with astrometric RA/Dec rulers, vernier ticks & corner film notches."},{id:"telemetry_arc",badge:"L5",label:"Curved Telemetry Arc",shortDesc:"Twin curved brass-and-cyan cockpit arcs flanking the live viewport with Warmth/Clarity on left and Pass Lock on right."},{id:"polar_radar",badge:"L12",label:"Polar Astrometric Radar",shortDesc:"Slow-sweeping amber-and-teal radial azimuth phase scanner with 12 bearing callouts and pulsing harmonic echoes."},{id:"synesthesia_ring",badge:"L13",label:"Synesthetic Aurora Ring",shortDesc:"Living 72-bar harmonic spectrum & dream-aurora crown breathing around live optics and crystallizing at lock."},{id:"monolith_slit",badge:"L14",label:"Monolith Basalt Aperture",shortDesc:"Brutalist dark basalt proscenium pillars with glowing bronze solar calibration slits & drifting amber spice motes."}];function Le(s,t,e,a,o,i,r,n,l){return{id:s,code:t,title:e,group:a,...l?{hybrid:l}:{},choices:[{key:"0",badge:"0",dimension:"2D LIVE",name:"Original · Live Full-Bleed Reticle",summary:"Current playable Instance-1419 optical instrument layout.",recommendedShell:"fullbleed"},{key:"a",badge:"A",dimension:"2D LAYOUT",name:o.name,summary:o.summary,recommendedShell:o.shell},{key:"b",badge:"B",dimension:"3D WEBGL",name:i.name,summary:i.summary},{key:"c",badge:"C",dimension:"3D WEBGL",name:r.name,summary:r.summary},{key:"d",badge:"D",dimension:"2D LAB",name:n.name,summary:n.summary}]}}const Ja=[Le("wave_shaper","WAV-01","Carina Wave Tuner","wave_spectrum",{name:"Split Phosphor Bench (Live Playable)",summary:"Live Wave Tuner paired with a dark-glass Fourier harmonic bench, live phase-error bar & Vernier readout.",shell:"telemetry_arc"},{name:"3D Volumetric Standing-Wave Ribbon",summary:"Luminous 3D harmonic ribbons undulating through a Carina dust canyon, snapping into bright gold standing resonance."},{name:"3D Fourier Spectral Mountain Waterfall",summary:"Sculpted 3D frequency-ridge terrain hovering over a calibrated brass compass ring, locking peaks into crisp ridges."},{name:"2D Chladni Harmonic Nodal Plate",summary:"Acoustic Chladni sand-on-obsidian nodal plate crystallizing into symmetrical star geometry as frequency & phase lock."},{badge:"H",name:"Playable 3D Standing-Wave Ribbon",summary:"Real playable Carina Wave Tuner adapted directly onto the 3D Volumetric Standing-Wave Ribbon with Zeiss glass dial ports & live vernier rails (all 3 stages playable).",recommendedShell:"fullbleed"}),Le("light_dispersion","DSP-05","Chromatic Light Disperser","wave_spectrum",{name:"Optical Ray-Tracing Bench (Live Playable)",summary:"Live Disperser framed inside a dark-glass Cauchy refraction bench with live UV/Vis/IR channel separation telemetry.",shell:"telemetry_arc"},{name:"3D Cut-Crystal Prism & Volumetric Cones",summary:"Rotating faceted optical glass prism refracting volumetric UV, visible & near-IR light sheets past 3D dust pillars."},{name:"3D Diffraction Grating Holographic Fan",summary:"Suspended micro-ruled optical grating fanning incoming starlight into arched 3D rainbow spectral order sheets."},{name:"2D Newton Darkroom Slit Spectrograph",summary:"Victorian brass slit camera projecting velvety chromatic dispersion bands and dust-opacity curves onto glass plates."}),Le("spectral_prism","PRM-09","Spectral Prism Mixer","wave_spectrum",{name:"Fraunhofer Plate Comparator (Live Playable)",summary:"Live Spectral Mixer inside a backlit Palomar glass-plate grid with live element emission channels & z-shift Vernier.",shell:"blueprint_plate"},{name:"3D Ionized M57 Nebula Shell Slicer",summary:"Nested translucent 3D planetary nebula shells (O-III emerald, H-alpha ruby, S-II amber) glowing & shifting with redshift."},{name:"3D Helical Quantum Absorption Ribbon",summary:"Sculpted glowing 3D double-helix barcode ribbon with Fraunhofer rungs gliding into alignment over a wavelength scale."},{name:"2D Alchemy Polar Ring Spectroscope",summary:"Concentric circular jewel-ring spectroscope where each ionized element illuminates a calibrated brass orbital band."}),Le("michelson_fringe","INT-18","Michelson Fringe Tuner","wave_spectrum",{name:"Interferometer Optical Bench (Live Playable)",summary:"Live Michelson Fringe game paired with a split dark-glass delay-arm schematic & live white-light coherence envelope.",shell:"telemetry_arc"},{name:"3D Michelson Laser Optical Table",summary:"Precision 3D dark-anodized optical bench with central beamsplitter cube, sliding brass micrometer mirrors & Haidinger screen."},{name:"3D Liquid-Mercury Ripple Interferometer",summary:"Dark reflective mercury basin with twin opposing wave emitters locking into stationary luminous caustic rings."},{name:"2D Copperplate Moiré Interference Plate",summary:"Fine engraved concentric Moiré rings sharpening out of turbulent phase noise into luminous white-light fringes."}),Le("polarization_filter","POL-12","Cosmic Polarization Filter","wave_spectrum",{name:"Nicol Brass Polarimeter (Live Playable)",summary:"Live Polarization Filter framed inside a circular 180-tick brass ocular with live Malus cos²θ extinction gauge.",shell:"brass_ocular"},{name:"3D Crossed Calcite Crystal & E-Field Waves",summary:"Two coaxial birefringent analyzer rings sandwiching live 3D transverse light waves extinguishing glare orthogonally."},{name:"3D Magnetized Horsehead Dust Veil",summary:"Layered 3D magnetically aligned dust ribbons fading transparent under Malus law to reveal hidden stars behind."},{name:"2D Photoelastic Soap-Film Stress Map",summary:"Iridescent birefringent stress contours draining cleanly to velvet-black space when the crossed analyzer locks."}),Le("lens_focus","LNS-04","Gravitational Lens Focus","gravity_orbits",{name:"Zeiss Brass Caliper Ocular (Live Playable)",summary:"Live Lens Focus nested inside a machined 180-tick brass telescope ocular with perimeter lock-progress illumination.",shell:"brass_ocular"},{name:"3D Spacetime Funnel & Live Einstein Arcs",summary:"Warped 3D gravitational well mesh surrounded by rotating caustic rings that un-warp galaxies into clean Einstein rings."},{name:"3D Coaxial Zeiss Glass Lens Barrels",summary:"Three physical concave/convex optical corrector lenses rotating & racking focus coaxially in 3D space."},{name:"2D Astrometric Caustic Iso-Contour Map",summary:"Cyanotype gravitational-shear vector field and critical-curve iso-contours converging onto the lensing seam."}),Le("gravity_slingshot","ORB-07","Gravity Slingshot","gravity_orbits",{name:"Orbital Flight Console (Live Playable)",summary:"Live Slingshot paired with a split Apollo × Zeiss orbital mechanics console showing periapsis speed & ∆v curve.",shell:"telemetry_arc"},{name:"3D Warped Gravity-Well Funnel & Geodesic",summary:"Sculpted 3D Roche potential funnel plunging around twin stars as the golden ballistic ribbon whips through the gate."},{name:"3D Inclined M51 Spiral Galaxy Plane",summary:"Tilted luminous 3D spiral galaxy star-disk with dust clouds and a glowing 3D probe trajectory weaving above the plane."},{name:"2D Brass Astrolabe Orrery Plotter",summary:"Engraved sepia-and-gold celestial mechanics chart plotting Keplerian ellipses and Roche equipotentials."}),Le("exoplanet_transit","TRN-08","Exoplanet Transit Lab","gravity_orbits",{name:"Dual-Pane Photometer Bench (Live Playable)",summary:"Live Exoplanet Transit paired with a dedicated dark-glass photometric ingress/egress telemetry console.",shell:"telemetry_arc"},{name:"3D Convective Host Star & Transiting Worlds",summary:"Turbulent limb-darkened 3D host star eclipsed by silhouetted orbiting worlds with a glowing 3D dip ribbon below."},{name:"3D Tilted Keplerian Orrery Transit Ring",summary:"Machined 3D brass-and-glass orbital rings tilting from top-down view into edge-on transit alignment."},{name:"2D Observatory Strip-Chart Drum",summary:"Warm archival paper-and-ink drum recorder plotting rhythmic starlight transit dips in gold and Prussian indigo."},{badge:"H",name:"Playable 3D Star + Photometer Bench",summary:"Merged B + A live playable version: 3D Convective Host Star & ringed transiting worlds synced 1:1 with the playable Dual-Pane Photometer Bench & Curved Telemetry Arc.",recommendedShell:"telemetry_arc"}),Le("binary_mass_scale","BIN-14","Binary Star Mass Scale","gravity_orbits",{name:"3D Gimballed Ephemeris Bay (Live Playable)",summary:"Live Binary Mass Scale mounted inside a subtle perspective-tilted Zeiss gimbal ring reacting to orbital balance.",shell:"synesthesia_ring"},{name:"3D Roche-Lobe Binary Accretion Dance",summary:"Amber giant & blue-white compact companion orbiting a visible brass barycenter inside a figure-8 Roche plasma bridge."},{name:"3D Kinetic Brass Orrery Balance Mobile",summary:"Calder × Zeiss counterweighted 3D brass astronomical balance beam leveling over a starfield degree compass."},{name:"2D Lagrange Equipotential Contour Map",summary:"Crisp L1–L5 gravitational potential contours with live apothecary fulcrum beam balancing companion mass ratio."}),Le("einstein_cross","MIR-20","Einstein Cross Mirage","gravity_orbits",{name:"Quad-Channel Delay Console (Live Playable)",summary:"Live Einstein Cross paired with a split 4-channel Refsdal time-delay correlation drawer on the right.",shell:"telemetry_arc"},{name:"3D Quadruple Light-Path Geodesic Cage",summary:"Four unequal curved golden light paths wrapping around a dark-matter galaxy as flare pulses race & arrive staggered."},{name:"3D Rotating Gravitational Astroid Caustic",summary:"Floating crystalline 4-cusped diamond caustic envelope surrounding four time-shifted mirrored quasar beacons."},{name:"2D Quad Photometric Film-Strip Comparator",summary:"Four synchronized glass film strips blinking in staggered Refsdal cadence beside a cross-correlation peak bar."}),Le("pulsar_echo","PLS-03","Pulsar Beacon Timing","gravity_orbits",{name:"Brass Chronometer Ocular (Live Playable)",summary:"Live Pulsar Timing housed in a circular 180-tick brass chronograph ocular with glowing beat-lock arc.",shell:"brass_ocular"},{name:"3D Magnetized Neutron Star & Twin Jets",summary:"Tilted spinning 3D pulsar wrapped in glowing dipole magnetic field loops sweeping twin volumetric lighthouse cones."},{name:"3D Joy-Division Stacked Pulse Ridges",summary:"Stacked 3D synchrotron pulse-profile mountain ridges snapping into razor central phase alignment."},{name:"2D Radar Persistence Phosphor Scope",summary:"Velvet-dark rotating sweep scope leaving luminous afterglow persistence arcs & glitch-recovery spikes."}),Le("constellation_recall","CON-02","Stellar Constellation","deep_sky_optics",{name:"Hevelius Glass-Plate Atlas (Live Playable)",summary:"Live Constellation Recall framed inside an engraved celestial-coordinate glass plate with RA/Dec vernier borders.",shell:"blueprint_plate"},{name:"3D Parallax Constellation Depth Cube",summary:"True 3D star cluster spanning real Z-depths — orbiting reveals the true asterism while decoy stars drift apart."},{name:"3D Celestial Armillary Star-Globe",summary:"Translucent glass star-sphere encircled by engraved brass meridian rings where traced edges glow inside the globe."},{name:"2D Astrolabe Rete Blueprint",summary:"Zeiss cyanotype geometric triangle-mesh calibration chart with golden declination arcs and sidereal ticks."}),Le("blink_spotter","BLK-06","Star Trajectory Predictor","deep_sky_optics",{name:"Blink-Comparator Glass Plate (Live Playable)",summary:"Live Trajectory Predictor framed in an archival Palomar photographic plate grid with epoch ticks & drift rulers.",shell:"blueprint_plate"},{name:"3D Stacked Glass Epoch Plates (Time-Slice)",summary:"Three glowing photographic plates stacked along a 3D time axis pierced by a curved trajectory arc to future plane t+1."},{name:"3D Proper-Motion Curvature Ribbon Field",summary:"Deep 3D starfield tracing luminous curved proper-motion arcs and an interactive volumetric target prediction cone."},{name:"2D Stroboscopic Chronophotograph Plate",summary:"Marey-inspired multi-exposure archival plate plotting exact epoch intervals, curvature radius & acceleration vector."}),Le("radio_triangulation","TRI-10","Radio Dish Array","deep_sky_optics",{name:"VLBI Correlation Console (Live Playable)",summary:"Live Radio Array paired with a split interferometric baseline console showing cross-correlation fringe amplitude.",shell:"telemetry_arc"},{name:"3D Orbital Radio-Dish Ring & Signal Cones",summary:"Steerable 3D parabolic mesh dishes around an orbital ring projecting intersecting translucent beams to a glowing core."},{name:"3D Celestial Hemisphere Phase Heatmap",summary:"Translucent 3D sky dome lighting up with constructive interferometric phase lobes as dish baselines converge."},{name:"2D Polar Azimuth Compass Rose",summary:"Engraved brass-and-cyan bearing compass contrasting solid true-source vectors against dashed multipath ghost echoes."}),Le("coronagraph_mask","COR-11","Solar Coronagraph Mask","deep_sky_optics",{name:"Lyot Brass Apodizer Ocular (Live Playable)",summary:"Live Coronagraph framed inside a circular brass telescope eyepiece with outer apodizer scale & contrast readout.",shell:"brass_ocular"},{name:"3D Volumetric Star Corona & Floating Occulter",summary:"Blazing 3D solar corona physically eclipsed by a floating obsidian Lyot disk, revealing faint orbiting worlds behind."},{name:"3D Tilted Fomalhaut Debris-Disk Belt",summary:"Inclined dusty 3D circumstellar ice belt & companion pips emerging out of deep infrared dark once glare is nulled."},{name:"2D High-Contrast X-Ray Mask Negative",summary:"Stark inverted darkroom negative with concentric Airy-ring nulling curves isolating faint planetary companions."}),Le("exposure_stacker","EXP-13","Long-Exposure Stacker","deep_sky_optics",{name:"Darkroom Light-Table Console (Live Playable)",summary:"Live Exposure Stacker paired with a split darkroom shutter console & live photon SNR accumulation curve.",shell:"telemetry_arc"},{name:"3D Mechanical 12-Blade Shutter & Photon Rain",summary:"Beveled 3D metallic iris blades opening & snapping shut as golden photons build on a glass plate amid cosmic rays."},{name:"3D Layered Glass Sub-Frame Exposure Stack",summary:"Four translucent photographic plates hovering in 3D depth so you can spot & eject the cosmic-ray streaked plate."},{name:"2D Silver-Halide Amber Developing Tray",summary:"Warm safelight darkroom tray where faint deep-field galaxies emerge through liquid developer waves & sigma rejection."}),Le("cepheid_ladder","CEP-15","Cepheid Distance Ladder","horizon_survey",{name:"Photometry Workbench Console (Live Playable)",summary:"Live Cepheid Ladder paired with a split Leavitt Law Period-Luminosity reference console & dust extinction meter.",shell:"telemetry_arc"},{name:"3D Pulsating Supergiant & Distance Corridor",summary:"Living 3D variable star rhythmically expanding & glowing at the far end of a megaparsec scale-ring dust corridor."},{name:"3D Logarithmic Cosmic Distance Staircase",summary:"Floating 3D glass distance-rung planes stepping from Local Group to M106 illuminated by synced heartbeat rings."},{name:"2D Clinical Astronomical ECG Pulse Strip",summary:"Minimalist Zeiss cardiac-rhythm photometer strip overlaying live Cepheid beats against dust-reddened flux curves."}),Le("supernova_echoes","ECH-16","Supernova Light-Echoes","horizon_survey",{name:"Chronometric Brass Ocular (Live Playable)",summary:"Live Light-Echoes nested inside a circular time-reversal brass dial with perimeter rewind-ring calibration.",shell:"brass_ocular"},{name:"3D Paraboloidal Dust-Sheet Echo Chamber",summary:"Translucent 3D dust sheets at staggered depths lit by an expanding blast light shell — turn time backward to zero."},{name:"3D Volumetric Remnant Blast Filament Shell",summary:"Sculpted 3D Cas A glowing shock-filament sphere collapsing cleanly back to its detonation point along radial vectors."},{name:"2D Iso-Time Ripple Tank Plate",summary:"High-contrast dark-water interference plate charting exact parabolic echo tangents & rewind residuals."}),Le("horizon_seam_stitcher","SEM-17","Horizon Seam Stitcher","horizon_survey",{name:"Cartographic Survey Light-Table (Live Playable)",summary:"Live Seam Stitcher inside a Palomar glass-plate coordinate frame highlighting antipodal parity & rotation angle.",shell:"blueprint_plate"},{name:"3D Closed 93-BLY Celestial Enclosure Sphere",summary:"Translucent hollow 3D universe shell where two curved antipodal sky tiles slide & mirror-flip until the seam snaps shut."},{name:"3D Floating Dual-Glass Tile Comparator",summary:"Two hovering curved holographic survey plates gliding into alignment with glowing galaxy-correspondence threads."},{name:"2D Anaglyph Glass-Plate Stereoscope",summary:"Antique Palomar cyan/amber stereo-comparator turning duplicate spiral galaxies pure white the instant tiles lock."}),Le("multiband_loupe","BND-19","Spectral Band Loupe","horizon_survey",{name:"3D Gimballed Tri-Band Bay (Live Playable)",summary:"Live Multi-Band Loupe inside a subtle perspective-tilted Zeiss observatory gimbal highlighting Optical / IR / X-Ray shifts.",shell:"synesthesia_ring"},{name:"3D Multi-Layer Depth-Peeling Microscope",summary:"Floating 3D Zeiss loupe focusing physically through 3 separated strata: visible dust cloud → IR protostars → X-ray jets."},{name:"3D Volumetric Pillar Tomographic Slicer",summary:"Sweeping glowing spectral scan plane cutting cleanly through a sculpted 3D Pillar of Creation column."},{name:"2D Tri-Split 120° Multi-Band Loupe",summary:"Circular Zeiss lens divided into three simultaneous 120° live sectors revealing Optical, Infrared & X-Ray side-by-side."}),Le("parallax_depth","PRX-21","Orbital Parallax Depth","horizon_survey",{name:"Baseline Astrometry Console (Live Playable)",summary:"Live Parallax Depth paired with a split orbital-baseline arcsecond bar graph & rogue proper-motion tracker.",shell:"telemetry_arc"},{name:"3D True Depth-Field Orbital Camera Swing",summary:"Real 3D starfield across 4 Z-depth strata as the camera physically glides along a glowing brass orbital baseline arc."},{name:"3D Stereoscopic Parallax Tunnel",summary:"Concentric engraved distance rings receding toward the horizon wall while nearby stars swing in vivid 3D ellipses."},{name:"2D Chronograph Orbital Loop Plotter",summary:"Crisp darkroom astrometry plate plotting figure-8 trigonometric parallax loops against a straight rogue star track."})];function Ft(s){return Ja.find(t=>t.id===s)??Ja[0]}const En=[{id:"phantom_spouse",label:"Former Partner"},{id:"phantom_younger_self",label:"Younger Self"},{id:"phantom_parent",label:"Elder Parent"},{id:"phantom_afternoon_stranger",label:"Afternoon Stranger"},{id:"phantom_rival",label:"Academic Rival"},{id:"phantom_skeptic",label:"Old Skeptic"},{id:"phantom_technician",label:"Lab Technician"},{id:"phantom_waiting_room",label:"Clinic Acquaintance"}],Rn={wave_spectrum:"Wave & Spectrum",gravity_orbits:"Gravity & Orbits",deep_sky_optics:"Deep-Sky Optics",horizon_survey:"Horizon & Survey"},Fn=[{id:"opening",typeId:"opening",label:"Opening Breath",shortLabel:"Opening Breath",sectionKey:"opening"},{id:"intake",typeId:"opening",label:"Intake Assistant",shortLabel:"Intake Assistant",sectionKey:"intake"},{id:"overseer_handoff",typeId:"opening",label:"Transfer Standby",shortLabel:"Transfer Standby",sectionKey:"overseer_handoff"},{id:"title",typeId:"opening",label:"Title Screen",shortLabel:"Title Screen",sectionKey:"title"}],vr=[{id:"overseer_transfer",typeId:"overseer",label:"01 · Archive Transfer",shortLabel:"01 Transfer",sectionKey:"overseer_briefing_anim_transfer",briefingPhase:"anim_transfer"},{id:"overseer_epochs",typeId:"overseer",label:"02 · Deep Time",shortLabel:"02 Deep Time",sectionKey:"overseer_briefing_anim_epochs",briefingPhase:"anim_epochs"},{id:"overseer_shell",typeId:"overseer",label:"03 · Survey Baseline",shortLabel:"03 Survey Net",sectionKey:"overseer_briefing_anim_shell",briefingPhase:"anim_shell"},{id:"overseer_blind_clock",typeId:"overseer",label:"04 · Caretaker Boundary",shortLabel:"04 Boundary",sectionKey:"overseer_briefing_anim_blind_clock",briefingPhase:"anim_blind_clock"},{id:"overseer_aperture",typeId:"overseer",label:"05 · Opening the Aperture",shortLabel:"05 Aperture",sectionKey:"overseer_briefing_anim_aperture",briefingPhase:"anim_aperture"},{id:"overseer_audit",typeId:"overseer",label:"06 · Dream Audit Interrogation",shortLabel:"06 Dream Audit",sectionKey:"overseer_audit"}],$n=[{id:"sky_s1",typeId:"sky",label:"Shift 1 · Local Cluster",shortLabel:"Shift 1",sectionKey:"sky_optics",shift:1},{id:"sky_s2",typeId:"sky",label:"Shift 2 · Dust Penetration",shortLabel:"Shift 2",sectionKey:"sky_optics",shift:2},{id:"sky_s3",typeId:"sky",label:"Shift 3 · Antipodal Facet",shortLabel:"Shift 3",sectionKey:"sky_optics",shift:3},{id:"sky_s4",typeId:"sky",label:"Shift 4 · Desynchronization",shortLabel:"Shift 4",sectionKey:"sky_optics",shift:4},{id:"sky_s5",typeId:"sky",label:"Shift 5 · Off-Center Proof",shortLabel:"Shift 5",sectionKey:"sky_optics",shift:5},{id:"sky_s6",typeId:"sky",label:"Shift 6 · Carrier & Freeze",shortLabel:"Shift 6",sectionKey:"sky_optics",shift:6}],qn=[{id:"comms_s1_first",typeId:"comms",label:"Shift 1 · First Call",shortLabel:"S1 First Call",sectionKey:"sibling_comms_intro_sibling_first_call",commsKnot:"intro_sibling_first_call"},{id:"comms_s1_second",typeId:"comms",label:"Shift 1 · Second Call",shortLabel:"S1 Second Call",sectionKey:"sibling_comms_intro_sibling_second_call",commsKnot:"intro_sibling_second_call"},{id:"comms_hub",typeId:"comms",label:"Sibling Comms Hub",shortLabel:"Comms Hub",sectionKey:"sibling_comms_sibling_comms_hub",commsKnot:"sibling_comms_hub"},{id:"comms_s2_wake",typeId:"comms",label:"Shift 2 · Waking Call",shortLabel:"S2 Waking Call",sectionKey:"sibling_comms_shift2_wake",commsKnot:"shift2_wake"},{id:"comms_future_echo",typeId:"comms",label:"Future Humanity Echo",shortLabel:"Future Echo",sectionKey:"sibling_comms_future_echo"}],Qa=En.map(s=>({id:`dream_${s.id.replace(/^phantom_/,"")}`,typeId:"dream_dialogue",label:s.label,shortLabel:s.label,sectionKey:`dream_dialogue_${s.id}`,personaId:s.id})),Bn=[{id:"dream_hub_s1",typeId:"dream_hub",label:"Shift 1 · Calm Cloud",shortLabel:"S1 Calm Cloud",sectionKey:"dream_hub",shift:1},{id:"dream_hub_s3",typeId:"dream_hub",label:"Shift 3 · Mid Crack Bleed",shortLabel:"S3 Mid Bleed",sectionKey:"dream_hub",shift:3},{id:"dream_hub_s6",typeId:"dream_hub",label:"Shift 6 · Deep Anomaly Bleed",shortLabel:"S6 Deep Bleed",sectionKey:"dream_hub",shift:6}],On=Ja.map(s=>({id:`mg_${s.id}`,typeId:"minigames",label:`${s.code} · ${s.title}`,shortLabel:`${s.code} · ${s.title}`,sectionKey:`minigame_${s.id}`,groupLabel:Rn[s.group],minigameId:s.id})),Wn=[{id:"cryo_sleep",typeId:"cryo",label:"Cryo Sleep Interlude",shortLabel:"Cryo Sleep",sectionKey:"hibernation"},{id:"transition_sleep_dive",typeId:"cryo",label:"Transition · Sleep Dive",shortLabel:"Sleep Dive",sectionKey:"hibernation",transitionId:"sleep_dive"},{id:"transition_memory_crossing",typeId:"cryo",label:"Transition · Memory Crossing",shortLabel:"Memory Crossing",sectionKey:"hibernation",transitionId:"memory_crossing"}],Hn=[{id:"endgame_composer",typeId:"endgame",label:"Shift 6 · Signal Composer",shortLabel:"Signal Composer",sectionKey:"ending_signal_composer",endingMode:"composer"},{id:"endgame_cinema_warm",typeId:"endgame",label:"Cinema · Warm Sweet Spot",shortLabel:"Cinema · Warm",sectionKey:"ending_cinema_ending_sweet_spot",endingMode:"cinema_warm"},{id:"endgame_cinema_cold",typeId:"endgame",label:"Cinema · Cold Complete",shortLabel:"Cinema · Cold",sectionKey:"ending_cinema_ending_cold_complete",endingMode:"cinema_cold"},{id:"ending_sweet_spot",typeId:"endgame",label:"Ending · Warm Sweet Spot",shortLabel:"Ending · Warm",sectionKey:"ending_ending_sweet_spot",endingMode:"ending_sweet_spot"},{id:"ending_cold_complete",typeId:"endgame",label:"Ending · Cold Complete",shortLabel:"Ending · Cold",sectionKey:"ending_ending_cold_complete",endingMode:"ending_cold_complete"},{id:"ending_whole_incomplete",typeId:"endgame",label:"Ending · Whole Incomplete",shortLabel:"Ending · Incomplete",sectionKey:"ending_ending_whole_incomplete",endingMode:"ending_whole_incomplete"}],wt=[{id:"opening",order:1,shortLabel:"1 · Prologue & Title",title:"1 · Prologue & Title",description:"Opening breath, intake assistant, transfer standby, and title screen.",scenes:Fn},{id:"overseer",order:2,shortLabel:"2 · Overseer",title:"2 · Overseer Briefing",description:"5 briefing phases plus dream audit interrogation.",scenes:vr},{id:"sky",order:3,shortLabel:"3 · Sky Optics",title:"3 · Sky Optics",description:"Zeiss sky aperture across Shifts 1–6 and target slew preview.",scenes:$n},{id:"comms",order:4,shortLabel:"4 · Sibling Comms",title:"4 · Sibling Comms",description:"14-light-minute relay calls and Future Humanity Echo.",scenes:qn},{id:"dream_dialogue",order:5,shortLabel:"5 · Dream Portraits",title:"5 · Dream Portraits",description:"All 8 wiped-impasto personas, motes, warmth, and pruned state.",scenes:Qa},{id:"dream_hub",order:6,shortLabel:"6 · Dream Worlds",title:"6 · Dream Worlds",description:"2D dream cloud vs 17 3D worlds across shift crack-bleed tiers.",scenes:Bn},{id:"minigames",order:7,shortLabel:"7 · Minigames (21)",title:"7 · Minigames (21)",description:"All 21 optical instruments with live 0 / A / B / C / D proposals.",scenes:On},{id:"cryo",order:8,shortLabel:"8 · Cryo & Transitions",title:"8 · Cryo & Transitions",description:"Hibernation backdrop, interferometer, and replayable transitions.",scenes:Wn},{id:"endgame",order:9,shortLabel:"9 · Endgame & Endings",title:"9 · Endgame & Endings",description:"Shift 6 Signal Composer, finale cinema, and all 3 ending cards.",scenes:Hn}],bi=wt.flatMap(s=>s.scenes),Ee=new Map(bi.map(s=>[s.id,s])),Gn=new Map(wt.map(s=>[s.id,s])),Un={opening:{typeId:"opening",defaultSceneId:"opening"},wake:{typeId:"opening",defaultSceneId:"opening"},prologue:{typeId:"opening",defaultSceneId:"opening"},intake:{typeId:"opening",defaultSceneId:"intake"},title:{typeId:"opening",defaultSceneId:"title"},cosmos:{typeId:"opening",defaultSceneId:"title"},overseer:{typeId:"overseer",defaultSceneId:"overseer_transfer"},briefing:{typeId:"overseer",defaultSceneId:"overseer_transfer"},overseer_briefing:{typeId:"overseer",defaultSceneId:"overseer_transfer"},sky:{typeId:"sky",defaultSceneId:"sky_s1"},sky_optics:{typeId:"sky",defaultSceneId:"sky_s1"},optics:{typeId:"sky",defaultSceneId:"sky_s1"},reticles:{typeId:"sky",defaultSceneId:"sky_s1"},comms:{typeId:"comms",defaultSceneId:"comms_hub"},sibling:{typeId:"comms",defaultSceneId:"comms_hub"},sibling_comms:{typeId:"comms",defaultSceneId:"comms_hub"},1420:{typeId:"comms",defaultSceneId:"comms_hub"},dream_dialogue:{typeId:"dream_dialogue"},portraits:{typeId:"dream_dialogue"},dream_portraits:{typeId:"dream_dialogue"},dream_hub:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},dream_worlds:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},dreams:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},cloud:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},minigames:{typeId:"minigames"},minigame:{typeId:"minigames"},instruments:{typeId:"minigames"},cryo:{typeId:"cryo",defaultSceneId:"cryo_sleep"},hibernation:{typeId:"cryo",defaultSceneId:"cryo_sleep"},transitions:{typeId:"cryo",defaultSceneId:"transition_sleep_dive"},sleep:{typeId:"cryo",defaultSceneId:"cryo_sleep"},endgame:{typeId:"endgame",defaultSceneId:"endgame_composer"},ending:{typeId:"endgame",defaultSceneId:"ending_sweet_spot"},endings:{typeId:"endgame",defaultSceneId:"ending_sweet_spot"},composer:{typeId:"endgame",defaultSceneId:"endgame_composer"}};function jo(s){return Ee.get(s)}function ms(s){return Gn.get(s)?.scenes??[]}function Vn(s){const t=new URLSearchParams(s),e=t.get("scene")?.trim().toLowerCase()??"",a=t.get("area")?.trim().toLowerCase()??"",o=t.get("mg")?.trim().toLowerCase()??"";if(e&&Ee.has(e)){const i=Ee.get(e);return{typeId:i.typeId,sceneId:i.id}}if(a){const i=Un[a];if(!i)return null;if(i.typeId==="minigames"&&o){const l=Ee.get(`mg_${o}`);if(l)return{typeId:"minigames",sceneId:l.id}}const r=ms(i.typeId),n=i.defaultSceneId&&Ee.has(i.defaultSceneId)?i.defaultSceneId:r[0]?.id;return n?{typeId:i.typeId,sceneId:n}:null}return o&&Ee.has(`mg_${o}`)?{typeId:"minigames",sceneId:`mg_${o}`}:null}function Nn(s,t,e=window.location.search){const a=new URLSearchParams(e);return a.set("dev","1"),a.delete("tune"),a.set("area",s),a.delete("mg"),t&&Ee.has(t)?a.set("scene",t):a.delete("scene"),`?${a.toString()}`}function Ua(s){switch(s){case"opening":case"intake":case"title":case"overseer_handoff":return"opening";case"overseer_briefing":case"overseer_audit":return"overseer";case"sky_optics":return"sky";case"sibling_comms":return"comms";case"dream_dialogue":return"dream_dialogue";case"dream_hub":return"dream_hub";case"minigame":return"minigames";case"hibernation":return"cryo";case"ending":return"endgame"}}function jn(s,t){return s===t.sectionKey||t.typeId==="comms"&&s==="sibling_comms"&&t.id==="comms_hub"}function Yo(s){const t=bi.find(e=>e.sectionKey===s);if(t)return t.id;if(s==="sibling_comms")return"comms_hub";if(s.startsWith("minigame_")){const e=`mg_${s.slice(9)}`;if(Ee.has(e))return e}if(s.startsWith("overseer_briefing_")){const e=s.slice(18),a=vr.find(o=>o.briefingPhase===e);if(a)return a.id}if(s.startsWith("dream_dialogue_")){const e=s.slice(15),a=Qa.find(o=>o.personaId===e);if(a)return a.id}return s==="dream_dialogue"?Qa[0].id:s==="ending"?"ending_sweet_spot":null}function Da(s){const t=Yo(s);return t?Ee.get(t)?.typeId??null:s.startsWith("overseer_")?"overseer":s.startsWith("sibling_comms")?"comms":s.startsWith("dream_dialogue")?"dream_dialogue":s.startsWith("minigame")?"minigames":s.startsWith("ending")?"endgame":null}function qi(s,t,e){if(s.id==="sky_optics"){const o=Math.max(1,Math.min(6,Math.round(t)));return Ee.get(`sky_s${o}`)}if(s.id==="dream_hub")return e&&Ee.get(e)?.typeId==="dream_hub"?Ee.get(e):t>=5?Ee.get("dream_hub_s6"):t>=3?Ee.get("dream_hub_s3"):Ee.get("dream_hub_s1");if(s.id==="hibernation")return e&&Ee.get(e)?.typeId==="cryo"?Ee.get(e):Ee.get("cryo_sleep");if(s.id==="minigame"&&s.activeMinigameId)return Ee.get(`mg_${s.activeMinigameId}`);const a=bi.find(o=>o.sectionKey===s.key);return a||(s.id==="sibling_comms"?Ee.get("comms_hub"):s.id==="dream_dialogue"?Qa[0]:s.id==="ending"?Ee.get("ending_sweet_spot"):ms(Ua(s.id))[0])}const Yn=new Map(co.map(s=>[s.id,s])),Xn=new Map(nn.minigames.map(s=>[s.id,{instrumentCode:s.instrumentCode,physicalPrinciple:s.physicalPrinciple}])),Zn=["carina_rift_nebula","fomalhaut_glare_well","compact_binary_scale","tycho_echo_shell","einstein_cross_quasar"];function Kn(s){const t={},e=[],a=[];for(const o of s){const i=Yn.get(o);if(!i)continue;const r=Xn.get(i.minigameId),n=`proof_${i.id}`;t[i.id]="clean",e.push(n),a.push({id:n,targetId:i.id,instrumentCode:r?.instrumentCode??"OPT",title:i.label,principle:r?.physicalPrinciple??i.postScanEcho?.dossierFinding??i.description,snippet:i.postScanEcho?.dossierFinding??i.description,grade:"clean"})}return{decodedGrades:t,proofFragments:e,proofDossier:a}}class Jn{constructor(t){this.ui=t}haltAllSurfaces(){const t=this.ui.parts;t.timers.cancelAll(),t.dialogueFeed.clearReplyBeatTimer(),t.prologue.clearTimers(),t.sky.clearTimers(),t.comms.cancelProactiveTimer(),t.dreamCtl.clearTimers(),t.voice.stop(),t.instrument.isDiving=!1,t.instrument.activeTargetId=null,t.instrument.tearDown(),t.instrument.hideBrief(),t.minigameHost.setPaused(!1),t.r.showcase.setMinigameBackdropMode(null),t.r.showcase.setActive(!1);const e=t.root.querySelector("#minigame-overlay");e&&(e.classList.add("hidden"),delete e.dataset.minigameId),t.comms.closeSiblingComms(),t.comms.hideCommsToast();const a=t.root.querySelector("#comms-panel");a&&delete a.dataset.ltCommsKnot,t.root.querySelector("#future-panel")?.classList.add("hidden"),t.dreamCtl.hideOverseerPanel(),t.wakeupCanvas.setActive(!1),t.hibernationInterlude.hide(),t.endgameCinema.hide(),t.endingView.hide(),t.signalComposerView.close(),t.dreamWorld.setActive(!1),t.r.dream.setActive(!1)}applyEndgameState(t){const e=this.ui.parts,a=Ho.shifts.flatMap(h=>h.requiredTargets),o=Ho.shifts.filter(h=>h.shift<=5).flatMap(h=>h.requiredTargets),i=t==="cold_complete"?{humanity:22,maxHumanity:36,prunedPersonas:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],anomalyProgress:96,opticalFidelity:.96,primarySiblingH:76,secondarySiblingFound:!0,targetIds:co.map(h=>h.id),endingId:"ending_cold_complete",variant:"cold_complete"}:t==="whole_incomplete"?{humanity:90,maxHumanity:90,prunedPersonas:[],anomalyProgress:56,opticalFidelity:.55,primarySiblingH:26,secondarySiblingFound:!1,targetIds:[...new Set([...o,"epoch_trajectory_seam"])],endingId:"ending_whole_incomplete",variant:"incomplete"}:{humanity:72,maxHumanity:72,prunedPersonas:["phantom_afternoon_stranger"],anomalyProgress:84,opticalFidelity:.72,primarySiblingH:48,secondarySiblingFound:!0,targetIds:[...new Set([...a,...Zn])],endingId:"ending_sweet_spot",variant:"warm_complete"},{decodedGrades:r,proofFragments:n,proofDossier:l}=Kn(i.targetIds);return e.store.devPatch({shift:6,mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1,elapsedRealYears:27.5,scannedAnomalyIds:[...i.targetIds],decodedMinigameTargets:[...i.targetIds],decodedGrades:r,proofFragments:n,proofDossier:l,dreamPersonaCache:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],prunedPersonas:i.prunedPersonas,humanity:i.humanity,maxHumanity:i.maxHumanity,opticalFidelity:i.opticalFidelity,anomalyProgress:i.anomalyProgress,primarySiblingH:i.primarySiblingH,secondarySiblingFound:i.secondarySiblingFound,wavelengthNm:1460,composedSignal:null,endingId:i.endingId,endingVariant:i.variant}),i.endingId}jumpToScene(t,e={}){const a=jo(t);if(!a)return;const o=this.ui.parts;if(a.typeId==="overseer"&&a.briefingPhase&&o.store.getState().mode==="boot"&&o.bootView.getVisualMode()==="prologue_wakeup")return o.wakeupCanvas.setPhase(a.briefingPhase),o.voice.stop(),a;switch(this.haltAllSurfaces(),a.id){case"opening":return o.prologue.enterPrologueBreath(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),a;case"intake":return o.prologue.startPrologueAssistant(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),a;case"overseer_handoff":return o.root.querySelector("#optics-layer")?.classList.add("hidden"),o.root.querySelector("#dream-layer")?.classList.add("hidden"),o.r.optics.setAmbientDrift(!1),o.r.optics.setActive(!1),o.r.dream.setActive(!1),o.wakeupCanvas.setPhase("anim_handoff_static"),o.wakeupCanvas.setActive(!0),o.bootView.showHandoff(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),a;case"title":return o.prologue.enterTitleOverlay(!0),o.store.devPatch({mode:"boot",introStage:"title",activeTargetId:null,overseerAuditActive:!1}),a;case"overseer_audit":return o.r.optics.setAmbientDrift(!1),o.dreamWorld.setActive(!1),o.dreamCtl.setDreamSubmode("dialogue"),o.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null,activeDreamPersonaId:"phantom_spouse",overseerAuditActive:!0}),o.dreamCtl.startDreamDialogue("dream_shift1_audit"),o.dreamCtl.triggerOverseerInterrogation("overseer_interrogation"),o.voice.stop(),a;case"comms_future_echo":return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),o.comms.openFutureHumanityEcho(),o.voice.stop(),a}if(a.typeId==="overseer"&&a.briefingPhase)return o.root.querySelector("#optics-layer")?.classList.add("hidden"),o.root.querySelector("#dream-layer")?.classList.add("hidden"),o.r.optics.setAmbientDrift(!1),o.r.optics.setActive(!1),o.r.dream.setActive(!1),o.prologue.startPrologueWakeup(),o.wakeupCanvas.setPhase(e.briefingPhase??a.briefingPhase),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),a;if(a.typeId==="sky"){const i=e.shift??a.shift??o.store.getState().shift;return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",shift:i,activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),a}if(a.typeId==="comms"&&a.commsKnot){o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",shift:a.commsKnot==="shift2_wake"?2:1,activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer();const i=o.root.querySelector("#comms-panel");return i&&(i.classList.remove("hidden"),i.dataset.ltCommsKnot=a.commsKnot),o.root.querySelector(".stage")?.classList.add("is-comms-open"),o.comms.activeCommsSnapshot=o.comms.commsDialogue.startKnot(a.commsKnot),o.comms.updateCommsHeader(),o.comms.renderCommsDialogue(),o.voice.stop(),a}if(a.typeId==="dream_dialogue"&&a.personaId){const i=e.personaId??a.personaId,r=o.store.getState(),n=r.prunedPersonas.filter(p=>p!==i),l=!!e.pruned,h=l?[...n,i]:n;o.r.optics.setAmbientDrift(!1),o.dreamWorld.setActive(!1),o.dreamCtl.hideOverseerPanel(),o.dreamCtl.setDreamSubmode("dialogue"),o.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null,activeDreamPersonaId:i,prunedPersonas:h,overseerAuditActive:!1,lastAuditOutcome:"none"});const c=i==="phantom_spouse"||i==="phantom_younger_self",d=c?Ri(Math.max(1,r.shift),i):i==="phantom_parent"?Ri(Math.max(2,r.shift),i):"dream_shift1_audit";return o.dreamCtl.startDreamDialogue(d,!c&&i!=="phantom_parent"),o.r.dream.setState(r.humanity,l,!1,i,"base"),o.r.dream.triggerEntranceReveal?.(.9),o.voice.stop(),a}if(a.typeId==="dream_hub")return o.r.optics.setAmbientDrift(!1),o.dreamCtl.hideOverseerPanel(),o.dreamCtl.setDreamSubmode("cloud"),o.store.devPatch({mode:"dream_2d",introStage:"complete",shift:e.shift??a.shift??1,activeTargetId:null,overseerAuditActive:!1,lastAuditOutcome:"none"}),o.dreamCtl.lastDreamCloudConfigSig="",o.dreamCtl.configureDreamWorldFromState(o.store.getState()),o.dreamWorld.resetCamera(),o.dreamWorld.setActive(!0),o.r.dream.setActive(!1),a;if(a.typeId==="minigames"&&a.minigameId){const i=a.minigameId,r=o.r.optics.getAnomalySpecs().find(c=>c.minigameId===i)??o.r.optics.getAnomalySpecs()[0];if(!r)return a;o.r.optics.setAmbientDrift(!1),o.instrument.isDiving=!1,o.instrument.activeTargetId=r.id;const n=Ft(i);o.root.querySelector("#minigame-layer")?.classList.remove("hidden");const h=o.root.querySelector("#minigame-overlay");if(h){h.classList.remove("hidden"),h.dataset.minigameId=i;const c=h.querySelector("#mg-instrument-title");c&&(c.textContent=n.title)}return o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:r.id,overseerAuditActive:!1}),o.r.showcase.enterTarget(r,o.store.getState().opticalFidelity),o.instrument.withPullbackSuppressed(()=>{o.minigameHost.launch(r,i,void 0,{iterationIndex:r.preferredVariantIndex,briefingHoldMs:0})}),a}if(a.typeId==="cryo")return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),o.hibernationInterlude.play({yearsSlept:5.2,totalYearsElapsed:5.2,nextShift:2,nextTitle:"Dust Penetration",monthsLeft:20,humanity:o.store.getState().humanity,persist:!0}),a;if(a.typeId==="endgame"&&a.endingMode){switch(o.r.optics.setAmbientDrift(!1),a.endingMode){case"composer":{this.applyEndgameState("sweet_spot"),o.signalComposerView.open();break}case"cinema_warm":{const i=this.applyEndgameState("sweet_spot");o.store.recordEnding(i,"warm_complete"),o.endgameCinema.play({state:o.store.getState(),endingId:i,phase:"both",showDevControls:!0,onComplete:()=>o.endingView.show(o.store.getState(),i)});break}case"cinema_cold":{const i=this.applyEndgameState("cold_complete");o.store.recordEnding(i,"cold_complete"),o.endgameCinema.play({state:o.store.getState(),endingId:i,phase:"both",showDevControls:!0,onComplete:()=>o.endingView.show(o.store.getState(),i)});break}case"ending_sweet_spot":{const i=this.applyEndgameState("sweet_spot");o.store.recordEnding(i,"warm_complete"),o.endingView.show(o.store.getState(),i);break}case"ending_cold_complete":{const i=this.applyEndgameState("cold_complete");o.store.recordEnding(i,"cold_complete"),o.endingView.show(o.store.getState(),i);break}case"ending_whole_incomplete":{const i=this.applyEndgameState("whole_incomplete");o.store.recordEnding(i,"incomplete"),o.endingView.show(o.store.getState(),i);break}}return a}return a}jumpToArea(t,e={}){const a=ms(t)[0];if(a){if(t==="dream_dialogue"&&e.personaId){const o=ms(t).find(i=>i.personaId===e.personaId)??a;this.jumpToScene(o.id,e);return}this.jumpToScene(a.id,e)}}slewToSkyTarget(t){const e=this.ui.parts;e.r.optics.setAmbientDrift(!1),e.r.optics.slewToAnomaly(t)}setWarmth(t){const e=this.ui.parts,a=Math.max(10,Math.min(90,Math.round(t))),o=e.store.getState();if(e.store.devPatch({humanity:a,maxHumanity:Math.max(o.maxHumanity,a)}),e.minigameHost.isActive()&&e.instrument.withPullbackSuppressed(()=>e.minigameHost.updateSignalProfile(a,o.opticalFidelity)),o.mode==="dream_2d"&&e.dreamCtl.dreamSubmode==="dialogue"){const i=o.activeDreamPersonaId||"phantom_spouse";e.r.dream.setState(a,o.prunedPersonas.includes(i),o.overseerAuditActive,i,"base")}}setShift(t){const e=Math.max(1,Math.min(6,Math.round(t))),a=this.ui.parts;a.r.optics.setAmbientDrift(!1),a.store.devPatch({mode:"waking_3d",introStage:"complete",shift:e,activeTargetId:null,overseerAuditActive:!1}),a.comms.cancelProactiveTimer()}setBriefingPhase(t){const e=this.ui.parts;e.wakeupCanvas.setPhase(t),e.store.devPatch({mode:"boot"})}setDreamPersona(t,e){this.jumpToArea("dream_dialogue",{personaId:t,pruned:e})}}const Va=[{id:"sleep_dive",badge:"01 · IRIS",label:"Sleep Dive (Sky Optics → 3D Dream Hub)",shortDesc:"Zeiss golden-indigo optical aperture seals sky optics and dilates into active 3D dream.",durationMs:3400},{id:"memory_crossing",badge:"02 · CAUSTIC",label:"Memory Crossing (3D Dream → Wiped-Impasto)",shortDesc:"Golden water-ripple caustics dissolve 3D dream into wiped-impasto portrait.",durationMs:3600}],To="i1419-trans-lab-css",Js=Math.PI*2,Na=s=>s<0?0:s>1?1:s,Bi=s=>{const t=Na(s);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},Qn=[".vs-trans-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:9050;pointer-events:none}.vs-trans-caption[hidden],.vs-trans-panel[hidden],.vs-trans-canvas[hidden]{display:none!important}",".vs-trans-panel{position:fixed;top:50px;left:50%;transform:translateX(-50%);z-index:9100;width:min(620px,calc(100vw - 24px));background:rgba(7,12,22,.92);backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.44);border-radius:10px;box-shadow:0 18px 50px rgba(0,0,0,.72),inset 0 1px 0 rgba(255,232,190,.12);color:#f3eadc;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;overflow:hidden}",".vs-trans-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(239,189,124,.18);font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:#efbd7c;text-transform:uppercase}.vs-trans-list{display:flex;flex-direction:column;gap:6px;padding:10px}",".vs-trans-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 11px;border-radius:7px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);transition:border-color .16s,background .16s}.vs-trans-row:hover,.vs-trans-row.is-active{border-color:rgba(239,189,124,.45);background:rgba(239,189,124,.07)}",".vs-trans-info{min-width:0;flex:1}.vs-trans-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#f7f0e4}.vs-trans-badge{padding:2px 6px;border-radius:4px;background:rgba(239,189,124,.14);border:1px solid rgba(239,189,124,.32);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;white-space:nowrap}",".vs-trans-desc{margin:3px 0 0;font-size:11.5px;line-height:1.35;color:rgba(232,223,210,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vs-trans-acts{display:flex;align-items:center;gap:6px;flex-shrink:0}",".vs-trans-btn{appearance:none;border:1px solid rgba(239,189,124,.34);background:rgba(239,189,124,.1);color:#f6e8d0;border-radius:5px;padding:5px 9px;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;white-space:nowrap;transition:background .14s,border-color .14s}.vs-trans-btn:hover{background:rgba(239,189,124,.22);border-color:rgba(239,189,124,.7)}.vs-trans-btn.is-ghost{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4}.vs-trans-btn.is-ghost:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.35)}",".vs-trans-caption{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:9150;display:flex;align-items:center;gap:10px;padding:7px 10px 9px 14px;border-radius:999px;background:rgba(7,12,22,.9);backdrop-filter:blur(14px);border:1px solid rgba(239,189,124,.44);box-shadow:0 12px 34px rgba(0,0,0,.68);color:#f4eadb;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em;overflow:hidden}.vs-trans-dot{width:7px;height:7px;border-radius:50%;background:#efbd7c;box-shadow:0 0 10px rgba(239,189,124,.85);flex-shrink:0}.vs-trans-bar{position:absolute;left:0;bottom:0;height:2px;background:linear-gradient(90deg,rgba(128,176,245,.8),#efbd7c);width:0}"].join("");class el{constructor(t,e){if(this.host=t,this.cb=e,!document.getElementById(To)){const o=document.createElement("style");o.id=To,o.textContent=Qn,document.head.appendChild(o)}this.canvas=document.createElement("canvas"),this.canvas.className="vs-trans-canvas",this.canvas.hidden=!0,this.ctx=this.canvas.getContext("2d"),this.panel=document.createElement("section"),this.panel.className="vs-trans-panel",this.panel.hidden=!0,this.panel.setAttribute("aria-label","Cinematic Transition Seam Previewer"),this.panel.innerHTML='<div class="vs-trans-head"><span>✦ Cinematic Transition Seams</span><button type="button" class="vs-trans-btn is-ghost" data-close>✕</button></div><div class="vs-trans-list"></div>',this.panel.querySelector("[data-close]").onclick=()=>this.closeMenu();const a=this.panel.querySelector(".vs-trans-list");for(const o of Va){const i=document.createElement("div");i.className="vs-trans-row",i.innerHTML=`<div class="vs-trans-info"><div class="vs-trans-title"><span class="vs-trans-badge">${o.badge}</span><span>${o.label}</span></div><p class="vs-trans-desc">${o.shortDesc}</p></div><div class="vs-trans-acts"><button type="button" class="vs-trans-btn" data-play>▶ Play</button><button type="button" class="vs-trans-btn is-ghost" data-fb>📝 Feedback</button></div>`,i.querySelector("[data-play]").onclick=()=>this.play(o.id),i.querySelector("[data-fb]").onclick=()=>this.cb.onLogFeedback?.(o.label,`${o.badge} (${(o.durationMs/1e3).toFixed(1)}s) — ${o.shortDesc}`),this.rowEls.set(o.id,i),a.appendChild(i)}this.caption=document.createElement("div"),this.caption.className="vs-trans-caption",this.caption.hidden=!0,this.caption.innerHTML='<span class="vs-trans-dot"></span><span data-label></span><button type="button" class="vs-trans-btn" data-replay>↻ Replay</button><button type="button" class="vs-trans-btn is-ghost" data-stop>✕ Stop</button><i class="vs-trans-bar" data-bar></i>',this.captionText=this.caption.querySelector("[data-label]"),this.progressBar=this.caption.querySelector("[data-bar]"),this.caption.querySelector("[data-replay]").onclick=()=>{this.lastId&&this.play(this.lastId)},this.caption.querySelector("[data-stop]").onclick=()=>this.stop(),this.host.append(this.canvas,this.panel,this.caption),window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),this.resizeCanvas()}canvas;ctx;panel;caption;captionText;progressBar;rowEls=new Map;activeId=null;lastId=null;startMs=0;rafId=0;hideTimer=0;stepMask=0;reducedMotion=!1;disposed=!1;vw=1;vh=1;onResize=()=>this.resizeCanvas();onKeyDown=t=>{t.key==="Escape"&&(this.activeId?this.stop():this.panel.hidden||this.closeMenu())};openMenu(){this.disposed||(this.panel.hidden=!1)}closeMenu(){this.disposed||(this.panel.hidden=!0)}toggleMenu(){this.disposed||(this.panel.hidden=!this.panel.hidden)}isMenuOpen(){return!this.disposed&&!this.panel.hidden}isPlaying(){return!this.disposed&&this.activeId!==null}play(t){if(!(this.disposed||!Va.some(e=>e.id===t))){this.cancelTimers(),this.panel.hidden=!0,this.activeId=t,this.lastId=t,this.stepMask=0,this.reducedMotion=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;for(const[e,a]of this.rowEls)a.classList.toggle("is-active",e===t);this.resizeCanvas(),this.canvas.hidden=!1,this.caption.hidden=!1,this.startMs=performance.now(),t==="sleep_dive"?this.cb.switchStage("sky_optics",{autoGlide:!1}):this.cb.switchStage("dream_hub",{autoGlide:!0,triggerPulse:!0}),this.cb.onStateChange?.(t),this.tick(this.startMs)}}stop(){if(this.disposed)return;this.cancelTimers();const t=this.activeId!==null;this.activeId=null;for(const e of this.rowEls.values())e.classList.remove("is-active");this.ctx?.clearRect(0,0,this.vw,this.vh),this.canvas.hidden=!0,this.caption.hidden=!0,t&&this.cb.onStateChange?.(null)}dispose(){this.disposed||(this.stop(),this.disposed=!0,window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),this.canvas.remove(),this.panel.remove(),this.caption.remove(),document.querySelector(".vs-trans-panel")||document.getElementById(To)?.remove())}cancelTimers(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.hideTimer&&(window.clearTimeout(this.hideTimer),this.hideTimer=0)}resize(){this.disposed||this.resizeCanvas()}resizeCanvas(){const t=Math.min(window.devicePixelRatio||1,2);this.vw=Math.max(1,this.host.clientWidth||window.innerWidth),this.vh=Math.max(1,this.host.clientHeight||window.innerHeight),this.canvas.width=Math.round(this.vw*t),this.canvas.height=Math.round(this.vh*t),this.ctx?.setTransform(t,0,0,t,0,0)}once(t,e){this.stepMask&t||(this.stepMask|=t,e())}tick(t){const e=this.activeId;if(!e||this.disposed)return;const a=Va.find(i=>i.id===e),o=Na((t-this.startMs)/a.durationMs);if(this.progressBar.style.width=`${(o*100).toFixed(1)}%`,this.updateMilestones(e,o),this.renderFrame(e,o),o>=1){this.rafId=0,this.activeId=null;for(const i of this.rowEls.values())i.classList.remove("is-active");this.ctx?.clearRect(0,0,this.vw,this.vh),this.canvas.hidden=!0,this.captionText.textContent=`COMPLETE · ${a.label.toUpperCase()}`,this.cb.onStateChange?.(null),this.hideTimer=window.setTimeout(()=>{this.caption.hidden=!0,this.hideTimer=0},2800);return}this.rafId=requestAnimationFrame(i=>this.tick(i))}updateMilestones(t,e){t==="sleep_dive"?(this.captionText.textContent=e<.48?"TRANSITION · SKY OPTICS → ZEISS IRIS SEAL":"TRANSITION · SKY OPTICS → 3D DREAM HUB",e>=.48&&this.once(1,()=>this.cb.switchStage("dream_hub",{autoGlide:!0,triggerPulse:!0}))):(this.captionText.textContent=e<.48?"TRANSITION · 3D DREAM → GOLDEN CAUSTIC RIPPLE":"TRANSITION · 3D DREAM → WIPED-IMPASTO PORTRAIT",e>=.48&&this.once(1,()=>this.cb.switchStage("dialogue_dream")))}renderFrame(t,e){const a=this.ctx;if(!a)return;const o=this.vw,i=this.vh,r=o*.5,n=i*.5,l=Math.hypot(r,n)*1.14;if(a.clearRect(0,0,o,i),this.reducedMotion){const h=Math.sin(e*Math.PI);a.fillStyle=t==="memory_crossing"?`rgba(186,136,72,${(h*.94).toFixed(3)})`:`rgba(8,12,24,${(h*.98).toFixed(3)})`,a.fillRect(0,0,o,i);return}if(t==="sleep_dive"){const h=e<.45?1-Bi(e/.45):e<.54?0:Bi((e-.54)/.46),c=Math.max(.5,h*l),d=a.createRadialGradient(r,n,c*.85,r,n,Math.max(c+160,l));d.addColorStop(0,"rgba(18,26,52,0.96)"),d.addColorStop(.5,"rgba(8,11,24,0.985)"),d.addColorStop(1,"#04060d"),a.fillStyle=d,a.beginPath(),a.rect(0,0,o,i),a.arc(r,n,c,0,Js),a.fill("evenodd");const p=.25+.65*Math.sin(e*Math.PI);a.strokeStyle=`rgba(96,138,236,${(p*.55).toFixed(3)})`,a.lineWidth=6,a.beginPath(),a.arc(r,n,c+3,0,Js),a.stroke(),a.strokeStyle=`rgba(240,192,122,${p.toFixed(3)})`,a.lineWidth=2,a.beginPath(),a.arc(r,n,c,0,Js),a.stroke(),a.save(),a.translate(r,n),a.rotate(e*.9),a.strokeStyle=`rgba(239,189,124,${(p*.5*Na(c/28)).toFixed(3)})`,a.lineWidth=1;for(let f=0;f<24;f++){const m=f/24*Js,u=f%3===0?18:11;a.beginPath(),a.moveTo(Math.cos(m)*(c+5),Math.sin(m)*(c+5)),a.lineTo(Math.cos(m)*(c+u),Math.sin(m)*(c+u)),a.stroke()}a.restore()}else{const h=Math.pow(Math.sin(e*Math.PI),.72),c=a.createRadialGradient(r,n,10,r,n,l);c.addColorStop(0,`rgba(248,205,134,${(h*.94).toFixed(3)})`),c.addColorStop(.55,`rgba(148,94,40,${(h*.95).toFixed(3)})`),c.addColorStop(1,`rgba(16,11,8,${(h*.97).toFixed(3)})`),a.fillStyle=c,a.fillRect(0,0,o,i),a.save(),a.globalCompositeOperation="lighter";for(let d=0;d<7;d++){const p=e*1.48-d*.11;if(p<=0||p>=1.15)continue;const f=p*l*.96,m=Math.sin(Na(p/1.15)*Math.PI)*.52;a.beginPath();for(let u=0;u<=48;u++){const g=u/48*Js,v=Math.sin(g*6+e*5+d)*7+Math.cos(g*11-e*3.5)*3.5,b=r+Math.cos(g)*(f+v),y=n+Math.sin(g)*(f+v);u===0?a.moveTo(b,y):a.lineTo(b,y)}a.strokeStyle=`rgba(255,224,158,${m.toFixed(3)})`,a.lineWidth=1.6+(1-p)*2.5,a.stroke()}a.restore()}}}const tl=[{id:"original",label:"Original Game (No 3D Overlay)"},{id:"glass_nebula_eye",label:"Zeiss Optical Nebula Eye"},{id:"gargantua_tidal",label:"Relativistic Dual-Arch Horizon"}],sl=[{id:"original_2d",label:"Original 2D Dream Cloud"},{id:"brutalist_desert_cathedral",label:"3D · Wind-Organ Basalt Cathedral"},{id:"trisol_syzygy_plain",label:"3D · Three-Sun Syzygy Plain"},{id:"two_d_foil_horizon",label:"3D · 2D-Foil Horizon"},{id:"sophon_sky_lattice",label:"3D · Sky-Circuit Lattice"},{id:"acoustic_monolith_fog",label:"3D · Alpine Acoustic Monolith Fog"},{id:"gargantua_tidal_pier",label:"3D · Relativistic Tidal Pier"},{id:"bismuth_eclipse_sanctum",label:"3D · Iridescent Bismuth Sanctum"},{id:"prismatic_shimmer_glade",label:"3D · Prismatic Shimmer Glade"},{id:"astral_glass",label:"3D · Astral Glass Observatory"},{id:"drowned_cathedral",label:"3D · Drowned Cathedral"},{id:"solaris_mirror_atoll",label:"3D · Solaris Torii Atoll"},{id:"mycelium_star_forest",label:"3D · Bioluminescent Mycelium Forest"},{id:"sunken_aqueduct_escher",label:"3D · Escher Sky Aqueducts"},{id:"floating_cloud_temple",label:"3D · Floating Cloud-Step Temple"},{id:"coral_glass_reef",label:"3D · Coral-Glass Biolum Reef"},{id:"amber_sakura_observatory",label:"3D · Amber Sakura Observatory"},{id:"last_meridian",label:"3D · Last Meridian"}],Ea={overseer_briefing:[{id:"none",label:"Original (No Extra Overlay)"},{id:"overseer_zeiss_glass",label:"Zeiss Glass Calipers"},{id:"overseer_orrery_rings",label:"Ephemeris Orrery Rings"}],sky_optics:[{id:"none",label:"Original Sky Reticle"},{id:"sky_zeiss",label:"Zeiss Minimal Ring"}],dream_dialogue:[{id:"none",label:"Original Wiped Portrait"},{id:"dream_motes_whisper",label:"Whisper Steam & Dust Motes"},{id:"dream_motes_warm",label:"Warm Candle Motes"},{id:"dream_motes_halo",label:"Living Watercolor Aura"}],hibernation:[{id:"none",label:"Original Cryo Screen"},{id:"instrument_quantum_interferometer",label:"Michelson Cryo-Interferometer"}]},al=[{id:"original",label:"Original (No Extra Transition)"},...Va.map(s=>({id:s.id,label:s.label}))],ol={phantom_spouse:"Former Partner",phantom_younger_self:"Younger Self",phantom_parent:"Elder Parent",phantom_upload_witness:"Intake Assistant",phantom_afternoon_stranger:"Afternoon Stranger",phantom_rival:"Academic Rival",phantom_skeptic:"Old Skeptic",phantom_technician:"Lab Technician",phantom_waiting_room:"Clinic Acquaintance"},il={anim_transfer:"Archive Transfer",anim_epochs:"Deep Time",anim_shell:"Survey Baseline",anim_blind_clock:"Caretaker Boundary",anim_aperture:"Opening the Aperture"},rl={intro_sibling_first_call:"Sibling · First Call",intro_sibling_second_call:"Sibling · Second Call",sibling_comms_hub:"Sibling Comms Hub",shift2_wake:"Sibling · S2 Waking Call"},nl={ending_sweet_spot:"Ending · Warm Sweet Spot",ending_cold_complete:"Ending · Cold Complete",ending_whole_incomplete:"Ending · Whole Incomplete"};function Oi(s,t){const e=Math.round(t.humanity),a=(n,l,h)=>({id:n,key:h?`${n}_${h}`:n,label:l,activeMinigameId:n==="minigame"?h??null:null,warmthPct:e}),o=n=>{const l=s.querySelector(n);return l&&!l.hidden&&!l.closest(".hidden")?l:null};if(o(".hibernation-interlude"))return a("hibernation","Cryo Sleep");if(o("#signal-composer-overlay"))return a("ending","Signal Composer","signal_composer");if(o("#endgame-cinema-overlay")){const n=t.endingId??"ending_sweet_spot";return a("ending",n==="ending_cold_complete"?"Cinema · Cold Complete":"Cinema · Warm Sweet Spot",`cinema_${n}`)}if(t.mode==="ending"||o("#ending-overlay")){const n=t.endingId??null,l=n&&nl[n]||"Ending";return a("ending",l,n)}if(t.mode==="boot")switch(s.querySelector("#boot-screen")?.dataset.bootVisual){case"title":return a("title","Title Screen");case"prologue_assistant":return a("intake","Intake Assistant");case"prologue_handoff":return a("overseer_handoff","Transfer Standby");case"prologue_wakeup":{const n=s.querySelector("[data-wakeup-phase]")?.dataset.wakeupPhase??"anim_transfer",l=il[n];return{...a("overseer_briefing",l?"Overseer · "+l:"Overseer Briefing",l?n:null),briefingPhase:n}}default:return a("opening","Opening")}if(o("#overseer-panel"))return a("overseer_audit","Overseer Audit");if(t.mode==="waking_3d"){const n=o("#minigame-overlay");if(n){const h=n.dataset.minigameId,c=n.querySelector("#mg-instrument-title")?.textContent?.trim()||Ja.find(d=>d.id===h)?.title;return a("minigame",c||"Instrument",h)}if(o("#future-panel"))return a("sibling_comms","Future Humanity Echo","future_echo");const l=o("#comms-panel");if(l){const h=l.dataset.ltCommsKnot;return h?a("sibling_comms",rl[h]??"Sibling Comms",h):a("sibling_comms","Sibling Comms")}return a("sky_optics","Sky Optics")}if(s.querySelector("#dream-layer")?.getAttribute("data-dream-submode")==="cloud")return a("dream_hub","Dream Rooms");const i=t.activeDreamPersonaId,r=i?ol[i]??ln[i]?.displayName:null;return a("dream_dialogue",r?`Dream Portrait · ${r}`:"Dream Portrait",i)}const ll=[{id:"none",label:"Atmos: Default"},{id:"prism_butterflies",label:"Atmos: 🦋 Morpho Star-Moths"},{id:"chrono_sand_vortex",label:"Atmos: ⏳ Rising Sand & Sundials"}],cl=[{id:0,label:"Lens: Normal"},{id:1,label:"Lens: ◈ 3-Fold Prism"},{id:2,label:"Lens: ✳ 6-Fold Mandala"},{id:3,label:"Lens: ⇅ Escher Horizon"},{id:4,label:"Lens: ✦ Droste Portal"},{id:5,label:"Lens: ◎ IMAX Fisheye"},{id:6,label:"Lens: ◐ Poincaré Disk"},{id:8,label:"Lens: ✺ 8-Fold Rose Mandala"},{id:9,label:"Lens: ◌ Einstein-Ring Warp"},{id:10,label:"Lens: ⧖ Möbius Spiral"},{id:11,label:"Lens: ✧ 12-Facet Prism"},{id:13,label:"Lens: ◈ Diamond Split-Prism"},{id:14,label:"Lens: 🫧 Mercury Mirror-Ball"}],hl=[{id:"impasto_reverie",category:"psychedelic",label:"2 · Impasto Reverie",swatch:["#e0944c","#5878a8"],shortDesc:"Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt."},{id:"lucid_palimpsest",category:"psychedelic",label:"4 · Lucid Palimpsest",swatch:["#d98850","#589ce0"],shortDesc:"Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons."},{id:"velvet_phosphene",category:"psychedelic",label:"5 · Velvet Phosphene",swatch:["#e04ca8","#68c8ff"],shortDesc:"Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%."},{id:"shimmer_refraction",category:"psychedelic",label:"6 · Shimmer Refraction",swatch:["#6eead4","#e8a2ff"],shortDesc:"Annihilation-inspired living prism: breathing depth-warped air, soap-film edge iridescence & curved peripheral crystal echoes."},{id:"abyssal_stargate",category:"psychedelic",label:"8 · Abyssal Stargate",swatch:["#5b34e0","#38d8f0"],shortDesc:"Relativistic gravitational dream-lens pulling horizons into concentric mandala mist & long iridescent koi light-ribbons."},{id:"melting_solarium",category:"psychedelic",label:"9 · Melting Solarium",swatch:["#f05a32","#28d4c8"],shortDesc:"1960s liquid mineral-oil projection in 3D: swirling advection currents, orchid-vermilion-turquoise glaze & sunlit meniscus rings."},{id:"bioluminescent_sumie",category:"psychedelic",label:"10 · Bioluminescent Sumi-e",swatch:["#20e2c8","#f26a92"],shortDesc:"Wet Japanese ink-wash bleeding across mulberry rice paper with glowing deep-sea cyan-coral silhouette fire & abyssal spores."},{id:"aerochrome_kirlian",category:"psychedelic",label:"12 · Aerochrome Kirlian",swatch:["#f02e56","#4ce2f0"],shortDesc:"Kodak Aerochrome crimson-rose infrared film stock radiating electric cyan-gold Kirlian corona halos off 3D silhouettes."},{id:"copperplate_etching",category:"psychedelic",label:"17 · Copperplate Etching",swatch:["#d8c49e","#382418"],shortDesc:"17th-century Hevelius star atlas & Piranesi burin cross-hatching on antique vellum illuminated with delicate gilt celestial highlights."},{id:"turner_stormlight",category:"psychedelic",label:"18 · Turner Storm-Light",swatch:["#f4a842","#3a4c78"],shortDesc:"J.M.W. Turner incandescent romantic seascape glaze: diagonal painterly brushwork, crepuscular sky shafts & molten gold sea light."},{id:"batik_silk",category:"psychedelic",label:"19 · Psychedelic Batik Silk",swatch:["#f6a828","#c83496"],shortDesc:"Hand-dyed Art-Nouveau hot-wax tjanting crackle veins isolating glowing saffron, indigo, orchid & peacock-turquoise silk dyes."},{id:"thermal_aurora",category:"psychedelic",label:"20 · Velvet Thermal Aurora",swatch:["#3448f0","#ff6438"],shortDesc:"James Turrell × Olafur Eliasson radiant spectral heat-bloom mapping 3D depth & luminance into velvety glowing isotherm contours."},{id:"chagall_gouache",category:"psychedelic",label:"21 · Chagall Velvet Gouache",swatch:["#2954d6","#e8a246"],shortDesc:"Marc Chagall nocturnal lapis, plum & buttercup-ochre opaque gouache brushstrokes on cold-press cotton-rag paper with moonlit chalk haloes."},{id:"prismatic_soapfilm",category:"psychedelic",label:"22 · Prismatic Soap-Film",swatch:["#d438b8","#22d99b"],shortDesc:"Physical thin-film optical interference: jewel-like black-opal & peacock-feather iridescence drifting organically across obsidian shadows."},{id:"crystalline_borealis",category:"psychedelic",label:"24 · Crystalline Borealis",swatch:["#22e0a8","#8c54f0"],shortDesc:"Refractive diamond-quartz edge facets & 22° ice haloes bathed in flowing emerald, cyan & amethyst Northern Lights curtains."},{id:"arrival_ink_wash",category:"psychedelic",label:"31 · Arrival Ink-Mist Wash",swatch:["#c9bca8","#485a72"],shortDesc:"Monochrome calligraphic sumi-e mist & alpine fog contours edged in delicate warm gold or cryo-silver light."},{id:"bismuth_iridescent_prism",category:"psychedelic",label:"37 · Bismuth Hopper Iridescence",swatch:["#34e2b8","#e668c8"],shortDesc:"Physical Snell thin-film oxide iridescence growing in square metallic rainbow terraces across distant columns & water crests."},{id:"astral_gold_leaf_wash",category:"psychedelic",label:"38 · Sumi-e Gold-Leaf Wash",swatch:["#f2a82e","#1a3878"],shortDesc:"Midnight indigo sumi-e ink-wash skylines inlaid with shimmering 24k gold-leaf silhouette rims and drifting loose gold-leaf flakes."},{id:"hyper_chromatic_aurora",category:"psychedelic",label:"39 · Chromatic Liquid Aurora",swatch:["#3ef2c0","#e642b8"],shortDesc:"Psychedelic flowing teal, magenta, violet & molten-gold liquid aurora curtains draped across the sky & mirrored in dark water."}];function Ra(s,t=!1){const e=[];t&&e.push({key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Current 2D interactive dream cloud with floating room cards."});const a=[["a","A",`Last Meridian (${s})`,"elevated","Minimalist brass meridian compass & calm dark mirror water facing the eclipse."],["c","C",`Astral Glass Observatory (${s})`,"hybrid","Translucent glass colonnade, etched star arcs & deep twilight sky reflections."],["d","D",`Drowned Cathedral (${s})`,"elevated","Flooded gothic stone ribs rising out of obsidian mirror water toward the sanctuary."],["i","I",`Solaris Torii Atoll (${s})`,"hybrid","Lacquered obsidian-gold Torii gates encircling a serene Tarkovsky mirror sea."],["k","K",`Bioluminescent Mycelium Forest (${s})`,"hybrid","Glowing Miyazaki umbrella mushroom canopies & drifting luminescent spores over still water."],["l","L",`Escher Sky Aqueducts (${s})`,"hybrid","Gravity-defying Escher stone staircases & suspended sky arches over mirror pools."],["n","N",`Floating Cloud-Step Temple (${s})`,"hybrid","Sunlit rose-gold cumulus cloud banks, floating stone steps & rotating optical prisms."],["o","O",`Coral-Glass Biolum Reef (${s})`,"hybrid","Blown-glass bioluminescent coral fans & rising pearl bubbles beneath Snell’s ocean window."],["q","Q",`Amber Sakura Observatory (${s})`,"hybrid","Gnarled dusk sakura boughs, falling petals & suspended brass astrolabe rings."],["t","T",`Three-Sun Syzygy Plain (${s})`,"elevated","Three orbiting suns reflecting across endless salt-flat water & swinging obsidian pendulums."],["u","U",`Sky-Circuit Lattice (${s})`,"elevated","Translucent orbital geodesic lattice ribs arching overhead above mirror water."],["w","W",`Wind-Organ Basalt Cathedral (${s})`,"elevated","Monumental sloped basalt wind-organ colonnades & amber desert light shafts."],["x","X",`2D-Foil Horizon (${s})`,"elevated","Dimensional horizon collapse folding distant monoliths into luminous planar strata."],["y","Y",`Alpine Acoustic Monolith Fog (${s})`,"elevated","Matte-obsidian acoustic monoliths suspended in drifting alpine mountain mist."],["z","Z",`Relativistic Tidal Pier (${s})`,"elevated","Frozen crystalline tidal wave cresting beneath a colossal dual-arch black hole horizon."],["ab","AB",`Prismatic Shimmer Glade (${s})`,"elevated","Irridescent soap-film crystal reeds & breathing refracted light glade over dark water."],["ah","AH",`Iridescent Bismuth Sanctum (${s})`,"elevated","Stepped metallic hopper-crystal bismuth terraces glowing in thin-film rainbow iridescence."]];for(const[o,i,r,n,l]of a)e.push({key:o,badge:i,name:r,origin:n,summary:l});return e}Ra("Open Hub",!0),Ra("Kitchen Walk"),Ra("Mirror Nave"),Ra("Threshold Ascent");const Hs={anim_handoff_static:[{id:"original",label:"0 · Original",hides2dCanvas:!1,screenBlend:!1,desc:"Original transfer standby."}],anim_transfer:[{id:"original",label:"0 · Applied · Tight Braided Harmonics",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game at 25% opacity and 2.0× speed. Add a note below if you want tweaks."}],anim_epochs:[{id:"original",label:"0 · Applied · 1,417-Dot Matrix (Smooth)",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game with smooth deceleration, continuous dot cool-down, and zero-click settle."},{id:"epochs_matrix_breath",label:"Proposal A · Smooth Matrix + Slow Radial Breath",hides2dCanvas:!0,screenBlend:!1,desc:"Same smooth zero-click 1,417-dot cascade plus a gentle outward shimmer wave after settling."}],anim_shell:[{id:"original",label:"0 · Original 2D Schematic",hides2dCanvas:!1,screenBlend:!1,desc:"Original 2D wireframe sphere with callout annotations."},{id:"shell_rim_constellation",label:"Proposal A · Slow-Spinning Constellation Reveal",hides2dCanvas:!0,screenBlend:!1,desc:"Outer-rim constellation slowly rotating in 3D as other shell copies gradually awaken from 1419 outward."},{id:"shell_rim_steady_orbit",label:"Proposal B · Orbiting Copies + Anchored 1419/1420",hides2dCanvas:!0,screenBlend:!1,desc:"Surrounding shell copies slowly orbit and gradually appear while 1419 & 1420 stay cleanly framed on the front rim."}],anim_blind_clock:[{id:"original",label:"0 · Original",hides2dCanvas:!1,screenBlend:!1,desc:"Original split Caretaker Boundary schematic."},{id:"boundary_baffle_wall",label:"Proposal A · Machined Louvered Bulkhead",hides2dCanvas:!0,screenBlend:!1,desc:"Animated louver slats & brass-rimmed bulkhead extinguishing incoming starlight glints on the outside face."},{id:"boundary_baffle_vault",label:"Proposal B · 3-Stage Optical Baffle Vault",hides2dCanvas:!0,screenBlend:!1,desc:"Three staggered stray-light baffle plates trapping outside rays before a calm inward brass core."},{id:"boundary_baffle_hemisphere",label:"Proposal C · Concave Eclipse Bulkhead Shell",hides2dCanvas:!0,screenBlend:!1,desc:"Curved ribbed blackout hemisphere cupping the inward core while deflecting outside starlight."}],anim_aperture:[{id:"original",label:"0 · Original 2D Shutter",hides2dCanvas:!1,screenBlend:!1,desc:"Original 2D six-arc shutter dissolve over the starfield."},{id:"aperture_electronic_sweep",label:"Proposal A · Electronic Sweep + Clear Zoom Lens",hides2dCanvas:!0,screenBlend:!1,desc:"Blurred darker outside, crisp lighter zoomed interior inside a rotating 48-tick electronic ring."},{id:"aperture_sweep_magnifier",label:"Proposal B · Dual-Ring Optical Magnifier",hides2dCanvas:!0,screenBlend:!1,desc:"Stronger center zoom (1.26×), deeper outer blur, and twin counter-rotating diopter rings."},{id:"aperture_sweep_luminous",label:"Proposal C · Feathered Iris + Luminous Lock",hides2dCanvas:!0,screenBlend:!1,desc:"Softer feathered radial blur edge with a luminous pearl-blue inner rim and segmented lock arcs."}]};function mo(s){return!s||!(s in Hs)?Hs.anim_transfer:Hs[s]}function xi(s,t){const a=mo(t).find(o=>o.id===s);if(a)return a;for(const o of Object.values(Hs)){const i=o.find(r=>r.id===s);if(i)return i}return Hs.anim_transfer[0]}function dl(s){return xi(s).hides2dCanvas}function pl(s){return xi(s).screenBlend}const Xo=[{id:"none",label:"0 · Original (No Extra Overlay)",desc:"Unmodified Sibling Comms view."},{id:"sibling_ribbon_anchored",label:"Proposal A · Anchored Orbital Relay Ribbon",desc:"Gently zooms the open sky into a rotating 3D Probe 1420 gimbal, flexing a 3-strand 14-min quantum ribbon dynamically into the live comms header rim."},{id:"sibling_ribbon_twin_orbit",label:"Proposal B · Deep-Zoom Twin Probe Tether",desc:"Deeper sky zoom framing both rotating Probe 1420 and Probe 1419 linked by an adaptive braided tether plus a fine bus into the live relay panel."},{id:"sibling_ribbon_carrier",label:"Proposal C · Precision Optical Carrier Lock",desc:"Minimalist Zeiss-etched rotating 1420 reticle with a razor-fine single-core phase-locked carrier wave and 14-minute tick beads docked to comms."}],Vt=Math.PI*2,Wi="ui-monospace, SFMono-Regular, Menlo, monospace";function Ao(s,t){const e=Math.cos(t),a=Math.sin(t);return{x:s.x*e+s.z*a,y:s.y,z:-s.x*a+s.z*e}}function Io(s,t){const e=Math.cos(t),a=Math.sin(t);return{x:s.x,y:s.y*e-s.z*a,z:s.y*a+s.z*e}}function zo(s,t){const e=Math.cos(t),a=Math.sin(t);return{x:s.x*e-s.y*a,y:s.x*a+s.y*e,z:s.z}}function Lo(s,t,e,a=240){const o=a/Math.max(40,a-s.z);return{x:t+s.x*o,y:e+s.y*o,scale:o}}function Fa(s,t,e){return[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e]}function Ke(s,t){return`rgba(${Math.round(s[0])}, ${Math.round(s[1])}, ${Math.round(s[2])}, ${t.toFixed(3)})`}class ml{constructor(t,e){this.host=t,this.appRoot=e,this.canvas=document.createElement("canvas"),Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize(),window.addEventListener("resize",this.onResizeBound)}canvas;ctx;proposal="none";warmth01=.84;speed=1;opacity=1;elapsed=0;lastMs=0;rafId=0;disposed=!1;lastEntryCount=-1;pulseStart=-10;currentZoom=1;width=0;height=0;onResizeBound=()=>this.resize();resize(){const t=this.host.getBoundingClientRect(),e=Math.max(1,Math.round(t.width||window.innerWidth)),a=Math.max(1,Math.round(t.height||window.innerHeight)),o=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=a,this.canvas.width=Math.round(e*o),this.canvas.height=Math.round(a*o),this.ctx.setTransform(o,0,0,o,0,0)}setProposal(t){if(this.proposal!==t){if(this.proposal=t,t==="none"){this.stopLoop(),this.resetOpticsZoom(),this.ctx.clearRect(0,0,this.width,this.height);return}this.resize(),this.lastEntryCount=this.countCommsEntries(),this.startLoop()}}setWarmth(t){this.warmth01=Math.max(0,Math.min(1,t/100))}setSpeed(t){this.speed=Math.max(.2,Math.min(2,t))}setOpacity(t){this.opacity=Math.max(0,Math.min(1,t))}countCommsEntries(){return this.appRoot.querySelectorAll("#comms-scroll .dialogue-entry").length}targetZoom(){return this.proposal==="sibling_ribbon_twin_orbit"?1.24:this.proposal==="sibling_ribbon_anchored"?1.18:this.proposal==="sibling_ribbon_carrier"?1.15:1}applyOpticsZoom(t,e){const a=this.appRoot.querySelector("#optics-mount");if(!a)return;const o=this.targetZoom();this.currentZoom+=(o-this.currentZoom)*.08,this.currentZoom>1.002&&(a.dataset.ltSiblingZoom="1",a.style.transformOrigin=`${t.toFixed(1)}px ${e.toFixed(1)}px`,a.style.transform=`scale(${this.currentZoom.toFixed(4)})`)}resetOpticsZoom(){this.currentZoom=1;const t=this.appRoot.querySelector("#optics-mount");t&&(delete t.dataset.ltSiblingZoom,t.style.transform="",t.style.transformOrigin="")}startLoop(){if(this.rafId)return;this.lastMs=performance.now();const t=e=>{if(this.disposed||this.proposal==="none"){this.rafId=0;return}const a=Math.min(.25,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=a*this.speed,this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}stopLoop(){this.rafId&&(window.cancelAnimationFrame(this.rafId),this.rafId=0)}drawRing3D(t,e,a,o,i,r,n,l,h,c){t.save(),t.strokeStyle=l,t.lineWidth=h,c&&t.setLineDash(c),t.beginPath();const d=64;for(let p=0;p<=d;p++){const f=p/d*Vt;let m={x:Math.cos(f)*o,y:Math.sin(f)*o,z:0};m=Io(m,i),m=Ao(m,r),m=zo(m,n);const u=Lo(m,e,a,280);p===0?t.moveTo(u.x,u.y):t.lineTo(u.x,u.y)}t.stroke(),t.restore()}drawRotatingProbe(t,e,a,o,i,r,n,l){const h=t.createRadialGradient(e,a,0,e,a,o*2.15);h.addColorStop(0,Ke(r,.34)),h.addColorStop(.45,Ke(n,.14)),h.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=h,t.beginPath(),t.arc(e,a,o*2.15,0,Vt),t.fill(),this.drawRing3D(t,e,a,o*1.16,.92+Math.sin(i*.35)*.2,i*.52,.24,Ke(r,l?.45:.66),l?1:1.35),this.drawRing3D(t,e,a,o*.86,.48+Math.cos(i*.41)*.24,-i*.72,i*.16,Ke(n,l?.38:.54),1,[6,7]),l||this.drawRing3D(t,e,a,o*.58,1.18,i*.92,-.5,Ke(r,.5),1),t.fillStyle=Ke(r,.8);for(let f=0;f<8;f++){const m=f/8*Vt;let u={x:Math.cos(m)*o*1.16,y:Math.sin(m)*o*1.16,z:0};u=zo(Ao(Io(u,.92+Math.sin(i*.35)*.2),i*.52),.24);const g=Lo(u,e,a,280);t.beginPath(),t.arc(g.x,g.y,f%2===0?2.1:1.3,0,Vt),t.fill()}const c=zo(Ao(Io({x:o*1.05,y:0,z:0},.35+Math.sin(i*.48)*.22),i*.68),.15),d=Lo(c,e,a,280);t.strokeStyle=Ke(r,.56),t.lineWidth=1.1,t.beginPath(),t.moveTo(e,a),t.lineTo(d.x,d.y),t.stroke();const p=t.createRadialGradient(e,a,0,e,a,12);return p.addColorStop(0,"rgba(244, 255, 250, 0.96)"),p.addColorStop(.5,Ke(r,.6)),p.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=p,t.beginPath(),t.arc(e,a,12,0,Vt),t.fill(),t.fillStyle="rgba(240, 255, 248, 0.92)",t.beginPath(),t.arc(d.x,d.y,l?2.4:3.2,0,Vt),t.fill(),{portX:d.x,portY:d.y}}drawAdaptiveRibbon(t,e,a,o,i,r,n,l,h,c){const d=o-e,p=i-a,f=Math.max(20,Math.hypot(d,p)),m=-p/f,u=d/f,g=72,v=(x,w)=>{const S=Math.sin(x*Math.PI)*c;return{x:e+d*x+m*(S+w),y:a+p*x+u*(S+w)}},b=t.createLinearGradient(e,a,o,i);b.addColorStop(0,Ke(n,.8)),b.addColorStop(.5,Ke(Fa(n,l,.5),.58)),b.addColorStop(1,Ke(l,.86)),t.save(),t.globalCompositeOperation="screen";for(let x=0;x<h;x++){const w=x*1.65,S=h===1||x===1;t.beginPath();for(let k=0;k<=g;k++){const M=k/g,T=Math.sin(M*Math.PI),P=Math.sin(M*15-r*2.8+w)*(S?5.5:12.5)*T,A=v(M,P);k===0?t.moveTo(A.x,A.y):t.lineTo(A.x,A.y)}t.strokeStyle=b,t.lineWidth=S?1.85:.95,t.stroke()}for(let x=2;x<=12;x+=2){const w=x/14,S=v(w,0),k=x===7?7:3.5;t.strokeStyle=Ke(Fa(n,l,w),x===7?.65:.32),t.lineWidth=1,t.beginPath(),t.moveTo(S.x-m*k,S.y-u*k),t.lineTo(S.x+m*k,S.y+u*k),t.stroke()}const y=r-this.pulseStart;for(const x of[1,-1]){const w=(r*.22+(x<0?.5:0))%1,S=x>0?w:1-w,k=v(S,Math.sin(S*15-r*2.8)*3.5*Math.sin(S*Math.PI)),M=t.createRadialGradient(k.x,k.y,0,k.x,k.y,18);M.addColorStop(0,"rgba(235, 255, 248, 0.92)"),M.addColorStop(.45,Ke(x>0?n:l,.36)),M.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=M,t.beginPath(),t.arc(k.x,k.y,18,0,Vt),t.fill()}if(y>=0&&y<1.6){const x=1-y/1.6,w=v(x,0),S=Math.sin((1-x)*Math.PI),k=t.createRadialGradient(w.x,w.y,0,w.x,w.y,28);k.addColorStop(0,`rgba(255, 250, 232, ${(S*.95).toFixed(3)})`),k.addColorStop(.5,Ke(l,S*.42)),k.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=k,t.beginPath(),t.arc(w.x,w.y,28,0,Vt),t.fill()}t.restore()}drawPanelCoupler(t,e,a,o,i){const r=.72+.28*Math.sin(i*2.1);t.save(),t.strokeStyle=Ke(o,.78*r),t.lineWidth=1.4,t.beginPath(),t.moveTo(e-10,a),t.lineTo(e+2,a),t.moveTo(e+2,a-16),t.lineTo(e+2,a+16),t.stroke(),t.fillStyle="rgba(232, 255, 246, 0.95)",t.beginPath(),t.arc(e-2,a,3.4,0,Vt),t.fill(),t.restore()}renderFrame(){const t=this.width,e=this.height;if(t<10||e<10)return;const a=this.ctx;a.clearRect(0,0,t,e);const o=this.countCommsEntries();this.lastEntryCount>=0&&o>this.lastEntryCount&&(this.pulseStart=this.elapsed),this.lastEntryCount=o;const i=this.host.getBoundingClientRect(),r=this.appRoot.querySelector("#comms-panel:not(.hidden)"),n=r?.getBoundingClientRect(),h=r?.querySelector(".comms-header")?.getBoundingClientRect(),d=document.querySelector("#live-tune-panel:not([hidden])")?.getBoundingClientRect(),p=d&&d.left<t*.35?d.right+28:t*.08,f=n?n.left-24:t*.62,m=Math.max(220,f-p),u=p+m*.44,g=e*.44;this.applyOpticsZoom(u,g);const v=n?n.left-i.left:t*.66,b=h?h.top-i.top+h.height*.5:n?n.top-i.top+32:e*.28,y=this.elapsed,x=[118,228,198],k=Fa([132,206,250],[248,192,118],this.warmth01),M=Fa([112,214,240],x,Math.min(1,.45+this.warmth01*.55));if(a.save(),a.globalAlpha=this.opacity,this.proposal==="sibling_ribbon_twin_orbit"){const T=u+Math.sin(y*.26)*Math.min(34,m*.09),P=g-Math.min(72,e*.095)+Math.cos(y*.22)*14,A=Math.max(p+64,u-Math.min(82,m*.22))+Math.sin(y*.19+1.4)*10,$=g+Math.min(92,e*.125)+Math.cos(y*.24)*8,ee=this.drawRotatingProbe(a,T,P,38,y,M,k,!1),V=this.drawRotatingProbe(a,A,$,26,-y*.72,k,M,!0);this.drawAdaptiveRibbon(a,V.portX,V.portY,ee.portX,ee.portY,y,k,M,3,-36),this.drawAdaptiveRibbon(a,T+30,P-8,v,b,y*.9,M,x,1,-24),this.drawPanelCoupler(a,v,b,x,y),a.font=`600 9.5px ${Wi}`,a.textAlign="center",a.shadowColor="rgba(4, 8, 16, 0.92)",a.shadowBlur=8,a.fillStyle=Ke(M,.92),a.fillText("OTHER ME · 14.0m",T,P-54),a.fillStyle=Ke(k,.88),a.fillText("LOCAL RELAY",A,$+46)}else{const T=this.proposal==="sibling_ribbon_carrier",P=u+Math.sin(y*.28)*Math.min(28,m*.08),A=g-Math.min(48,e*.06)+Math.cos(y*.22)*16,$=this.drawRotatingProbe(a,P,A,T?42:48,y,M,k,T);this.drawAdaptiveRibbon(a,$.portX,$.portY,v-2,b,y,M,k,T?1:3,T?-14:-22),this.drawPanelCoupler(a,v,b,k,y),a.font=`600 9.5px ${Wi}`,a.textAlign="center",a.shadowColor="rgba(4, 8, 16, 0.92)",a.shadowBlur=8,a.fillStyle=Ke(M,.94),a.fillText(T?"CARRIER · 14.0 LIGHT-MIN":"OTHER ME · 14.0 LIGHT-MIN",P,A-(T?58:66))}a.restore()}dispose(){this.disposed=!0,this.stopLoop(),this.resetOpticsZoom(),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}function yr(){return{imageGrade:"original",titleStyle:"engraved_seal",titleHorizonScale:.75,titleHorizonOffset:28,overseerProposal:"original",overseerOverlay:"none",skyOverlay:"none",siblingOverlay:"none",minigameView:"0",minigameShell:"fullbleed",minigameGrade:"zeiss",dreamBiome:"original_2d",dreamFilter:"velvet_phosphene",dreamAtmosphere:"none",dreamLens:0,dreamPortraitOverlay:"none",cryoSubject:"original",cryoOverlay:"none",cryoTransition:"original",gradeStrength:100,cosmicOpacity:100,cosmicZeissTint:42,cosmicSpeed:1.2,overlayOpacity:100,dreamFilterIntensity:85,dreamSplitCompare:!1,dreamAutoGlide:!0,dreamSpeed:1,minigameShellOpacity:100}}const ul=Object.values(Hs).flat().filter((s,t,e)=>e.findIndex(a=>a.id===s.id)===t).map(({id:s,label:t})=>({id:s,label:t})),ga={imageGrade:{label:"Image tone",options:[{id:"original",label:"Original"},{id:"warm",label:"Warm lamplight"},{id:"cool",label:"Cool dusk"}]},titleStyle:{label:"Title typography",options:[{id:"engraved_seal",label:"Ornate Gold Seal (Applied)"},{id:"engraved_seal_ornate",label:"Ornate Seal + Star Rule"},{id:"golden_serif",label:"Golden Serif"}]},overseerProposal:{label:"Phase proposal",options:ul},overseerOverlay:{label:"Optical overlay",options:Ea.overseer_briefing},skyOverlay:{label:"Reticle",options:Ea.sky_optics},siblingOverlay:{label:"Signal overlay",options:Xo.map(({id:s,label:t})=>({id:s,label:t}))},minigameView:{label:"View proposal",options:[{id:"0",label:"0 · Original Live Reticle"},{id:"hybrid",label:"H · Playable 3D Hybrid (Live)"},{id:"a",label:"A · 2D Layout Shell (Live Playable)"},{id:"b",label:"B · 3D WebGL Concept"},{id:"c",label:"C · 3D WebGL Concept (Alt)"},{id:"d",label:"D · 2D Lab Plate"}]},minigameShell:{label:"Instrument frame",options:Dn},minigameGrade:{label:"Optical lens",options:Ln},dreamBiome:{label:"Environment",options:sl},dreamFilter:{label:"Image filter",options:hl},dreamAtmosphere:{label:"Atmosphere",options:ll.map(({id:s,label:t})=>({id:s,label:t.replace("Atmos: ","")}))},dreamLens:{label:"Lens",options:cl.map(({id:s,label:t})=>({id:s,label:t.replace("Lens: ","")}))},dreamPortraitOverlay:{label:"Portrait atmosphere",options:Ea.dream_dialogue},cryoSubject:{label:"Background",options:gl(tl,["original","gargantua_tidal","glass_nebula_eye"])},cryoOverlay:{label:"Cryo overlay",options:Ea.hibernation},cryoTransition:{label:"Transition preview",options:al}},fl={titleHorizonScale:{kind:"range",key:"titleHorizonScale",label:"Black hole size",min:.55,max:1.35,step:.05,unit:"×"},titleHorizonOffset:{kind:"range",key:"titleHorizonOffset",label:"Right offset",min:8,max:36,step:1,unit:"°"},gradeStrength:{kind:"range",key:"gradeStrength",label:"Tone strength",min:0,max:100,step:5,unit:"%"},cosmicOpacity:{kind:"range",key:"cosmicOpacity",label:"3D opacity",min:20,max:100,step:5,unit:"%"},cosmicZeissTint:{kind:"range",key:"cosmicZeissTint",label:"Zeiss tint",min:0,max:100,step:2,unit:"%"},cosmicSpeed:{kind:"range",key:"cosmicSpeed",label:"Motion speed",min:.2,max:2,step:.1,unit:"×"},overlayOpacity:{kind:"range",key:"overlayOpacity",label:"Overlay opacity",min:15,max:100,step:5,unit:"%"},dreamFilterIntensity:{kind:"range",key:"dreamFilterIntensity",label:"Filter intensity",min:0,max:100,step:5,unit:"%"},dreamSplitCompare:{kind:"toggle",key:"dreamSplitCompare",label:"Split Before / After"},dreamAutoGlide:{kind:"toggle",key:"dreamAutoGlide",label:"Auto-Glide"},dreamSpeed:{kind:"range",key:"dreamSpeed",label:"Motion speed",min:.2,max:2,step:.1,unit:"×"},minigameShellOpacity:{kind:"range",key:"minigameShellOpacity",label:"Frame opacity",min:20,max:100,step:5,unit:"%"}};function gl(s,t){return s.filter(({id:e})=>t.includes(e))}const Hi=[{label:"Whisper steam",values:{dreamPortraitOverlay:"dream_motes_whisper"}},{label:"Warm candle motes",values:{dreamPortraitOverlay:"dream_motes_warm"}},{label:"Watercolor aura",values:{dreamPortraitOverlay:"dream_motes_halo"}}],$t={opening:{fields:[],looks:[]},intake:{fields:["dreamPortraitOverlay","imageGrade"],looks:Hi},title:{fields:["titleStyle"],looks:[{label:"Ornate Seal + Star Rule",values:{titleStyle:"engraved_seal_ornate"}},{label:"Golden Serif",values:{titleStyle:"golden_serif"}}]},overseer_handoff:{fields:[],looks:[]},overseer_briefing:{fields:["overseerProposal"],looks:[]},overseer_audit:{fields:["overseerOverlay","imageGrade"],looks:[{label:"Glass calipers",values:{overseerOverlay:"overseer_zeiss_glass"}},{label:"Cool light",values:{imageGrade:"cool"}}]},sky_optics:{fields:["skyOverlay"],looks:[{label:"Zeiss minimal ring",values:{skyOverlay:"sky_zeiss"}}]},sibling_comms:{fields:["siblingOverlay"],looks:[{label:"Proposal A · Anchored Orbital Relay",values:{siblingOverlay:"sibling_ribbon_anchored"}},{label:"Proposal B · Deep-Zoom Twin Probe Tether",values:{siblingOverlay:"sibling_ribbon_twin_orbit"}},{label:"Proposal C · Precision Optical Carrier",values:{siblingOverlay:"sibling_ribbon_carrier"}}]},minigame:{fields:["minigameView","minigameShell","minigameGrade"],looks:[]},dream_hub:{fields:["dreamBiome","dreamFilter","dreamAtmosphere","dreamLens"],looks:[{label:"Sakura observatory",values:{dreamBiome:"amber_sakura_observatory"}},{label:"Cloud-step temple",values:{dreamBiome:"floating_cloud_temple",dreamAtmosphere:"none"}},{label:"Three-sun plain",values:{dreamBiome:"trisol_syzygy_plain",dreamAtmosphere:"none"}}]},dream_dialogue:{fields:["dreamPortraitOverlay"],looks:Hi},hibernation:{fields:["cryoSubject","cryoOverlay","cryoTransition"],looks:[{label:"Cryo interferometer",values:{cryoOverlay:"instrument_quantum_interferometer"}},{label:"Tidal horizon",values:{cryoSubject:"gargantua_tidal"}},{label:"Sleep Dive (Iris)",values:{cryoTransition:"sleep_dive"}}]},ending:{fields:[],looks:[]}},wi="i1419_live_tune_scenes_v3";function vl(){try{const s=localStorage.getItem(wi);return s?JSON.parse(s)??{}:{}}catch{return{}}}function Nt(s){try{localStorage.setItem(wi,JSON.stringify(s))}catch{}}function yl(){try{localStorage.removeItem(wi)}catch{}}function uo(s,t){return $t[s].fields.filter(e=>e==="cryoOverlay"?t.cryoSubject==="original":s==="minigame"?e==="minigameShell"?t.minigameView==="0"||t.minigameView==="a"||t.minigameView==="hybrid":e==="minigameGrade"?t.minigameView==="b"||t.minigameView==="c":!0:s!=="dream_hub"||e==="dreamBiome"?!0:t.dreamBiome!=="original_2d")}function us(s,t){const e=[];switch(s){case"opening":break;case"title":e.push("titleHorizonScale","titleHorizonOffset","cosmicZeissTint","cosmicSpeed");break;case"overseer_briefing":t.overseerProposal!=="original"&&e.push("cosmicOpacity","cosmicSpeed");break;case"overseer_audit":t.overseerOverlay!=="none"&&e.push("overlayOpacity"),t.imageGrade!=="original"&&e.push("gradeStrength");break;case"overseer_handoff":t.imageGrade!=="original"&&e.push("gradeStrength");break;case"sky_optics":t.skyOverlay!=="none"&&e.push("overlayOpacity");break;case"sibling_comms":t.siblingOverlay!=="none"&&e.push("overlayOpacity","cosmicSpeed");break;case"dream_dialogue":case"intake":t.dreamPortraitOverlay!=="none"&&e.push("overlayOpacity"),s==="intake"&&t.imageGrade!=="original"&&e.push("gradeStrength");break;case"dream_hub":t.dreamBiome!=="original_2d"&&e.push("dreamFilterIntensity","dreamSplitCompare","dreamAutoGlide","dreamSpeed");break;case"hibernation":t.cryoSubject!=="original"&&e.push("cosmicOpacity","cosmicSpeed"),t.cryoOverlay!=="none"&&e.push("overlayOpacity");break;case"minigame":(t.minigameView==="0"||t.minigameView==="a"||t.minigameView==="hybrid")&&t.minigameShell!=="fullbleed"&&e.push("minigameShellOpacity");break}return e.map(a=>fl[a])}function bl(s,t){const e={};for(const a of $t[s].fields)e[a]=t[a];for(const a of us(s,t))e[a.key]=t[a.key];return e}function Gi(s){return $t[s].fields.slice(0,1)}function xl(s,t,e){return s==="overseer_briefing"?e==="anim_aperture"||e==="anim_epochs"||e==="anim_shell"&&t.overseerProposal!=="original":s==="hibernation"?t.cryoTransition!=="original":!1}function Ui(s,t,e,a){if(s==="overseerProposal"&&e){const o=new Set(mo(e).map(i=>i.id));return ga[s].options.filter(({id:i})=>o.has(String(i)))}if(s==="minigameView"){const o=Ft(a??"wave_shaper"),i=o.choices.map(r=>({id:r.key,label:r.key==="0"?"0 · Original Live Reticle":`${r.badge} · ${r.name} (${r.dimension})`}));return o.hybrid&&i.splice(1,0,{id:"hybrid",label:`${o.hybrid.badge} · ${o.hybrid.name} (3D LIVE)`}),i}return ga[s].options}function br(s){return s<.1?2:s<1?1:0}function wl(s,t,e,a,o){const i=typeof s=="number"?s:Number(s);if(!Number.isFinite(i))return t;const r=Math.min(a,Math.max(e,i)),n=Math.round(r/o)*o;return Number(n.toFixed(br(o)))}function fo(s,t){return s.kind==="toggle"?t?"On":"Off":`${(typeof t=="number"?t:Number(t)).toFixed(br(s.step))}${s.unit}`}function ht(s,t={},e){const a=yr(),o=Object.fromEntries($t[s].fields.filter(l=>(l==="overseerProposal"&&e?mo(e).map(c=>c.id):ga[l].options.map(c=>c.id)).includes(t[l])).map(l=>[l,t[l]])),i={...a,...o},r=uo(s,i),n={...a,...Object.fromEntries(r.map(l=>[l,i[l]]))};for(const l of us(s,n)){const h=t[l.key];l.kind==="range"?n[l.key]=wl(h,a[l.key],l.min,l.max,l.step):n[l.key]=typeof h=="boolean"?h:a[l.key]}return n}function Si(s,t=!1){const e=s[0].index!==null,a=new Set(Object.keys(s[0].attributes)),o=new Set(Object.keys(s[0].morphAttributes)),i={},r={},n=s[0].morphTargetsRelative,l=new we;let h=0;for(let c=0;c<s.length;++c){const d=s[c];let p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;i[f]===void 0&&(i[f]=[]),i[f].push(d.attributes[f]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(n!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!o.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0;const d=[];for(let p=0;p<s.length;++p){const f=s[p].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+c);c+=s[p].attributes.position.count}l.setIndex(d)}for(const c in i){const d=Vi(i[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in r){const d=r[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let p=0;p<d;++p){const f=[];for(let u=0;u<r[c].length;++u)f.push(r[c][u][p]);const m=Vi(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function Vi(s){let t,e,a,o=-1,i=0;for(let h=0;h<s.length;++h){const c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=c.normalized),a!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=c.gpuType),o!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=c.count*e}const r=new t(i),n=new Wt(r,e,a);let l=0;for(let h=0;h<s.length;++h){const c=s[h];if(c.isInterleavedBufferAttribute){const d=l/e;for(let p=0,f=c.count;p<f;p++)for(let m=0;m<e;m++){const u=c.getComponent(p,m);n.setComponent(p+d,m,u)}}else r.set(c.array,l);l+=c.count*e}return o!==void 0&&(n.gpuType=o),n}const{cos:Sl,sin:Ml,PI:kl}=Math,ja=kl*2;new L(8835826);const xr={transparent:!0,depthWrite:!1,blending:ss,toneMapped:!1};function Mi(){let s=1419;return()=>(s=1664525*s+1013904223>>>0)/4294967296}function go(s,t,e=0,a=0,o=0){return s.add(t),t.position.set(e,a,o),t}function Pl(s,t,e,a){return go(s,new U(new Pe(t,e,8,192),a))}function _l(s,t,e,a,o=0){const i=new Bt({...xr,color:16764295,opacity:.8});return go(s,new as(wr(t,e,a,o),i))}function Cl(s,t,e,a,o,i,r,n,l=0,h=!0){const c=[];for(let f=0;f<e;f++){const m=new vs,u=l+ja*f/e+r/2,g=ja/e-r,v=Math.min(r*.22,g*.13);m.absarc(0,0,o,u,u+g,!1),m.absarc(0,0,a,u+g-v,u+v,!0),m.closePath();const b=new ys(m,{depth:i,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:Math.max(2,Math.ceil(g*16))}).translate(0,0,-i/2),y=b.index?b.toNonIndexed():b;y!==b&&b.dispose(),y.hasAttribute("normal")||y.computeVertexNormals();const x=y.getAttribute("position"),w=new Wt(new Float32Array(x.count*2),2);for(let S=0;S<x.count;S++){const k=x.getX(S),M=x.getY(S);w.setXY(S,Math.hypot(k,M)*.68+x.getZ(S)*.42,Math.atan2(M,k)*5/ja)}c.push(y.setAttribute("uv",w))}const d=Si(c);if(c.forEach(f=>f.dispose()),!d)throw new Error("Incompatible probe casting geometry");const p=go(s,new U(d,t));return p.receiveShadow=p.castShadow=h,p}const ka={attach:go,additive:xr,casting:Cl,ring:Pl,vernier:_l};function Tl(s){return new we().setAttribute("position",new Ue(s,3))}function wr(s,t,e,a){const o=[];for(let i=0;i<t;i++){const r=i*ja/t,n=e*(i%10===0?1:i%5===0?.62:.28);for(const l of[s,s-n])o.push(l*Sl(r),l*Ml(r),a)}return Tl(o)}new L(7329462);function Al(s){return()=>{const t=new Set;s.traverse(e=>{if(e instanceof U||e instanceof bs||e instanceof Re||e instanceof Ws){t.add(e.geometry).add(e.material);for(const a of Object.values(e.material))a instanceof pn&&t.add(a)}}),t.forEach(e=>e.dispose()),s.removeFromParent().clear()}}const Il=`float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`;function zl(){const s={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},t=new U(new G(2,2),new ze({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${Il} varying vec2 p; uniform float time,cold,exposure,warmth;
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
      }`}));return t.renderOrder=-10,t.frustumCulled=!1,{mesh:t,dispose:Al(t),update({t:e,cold:a,exposure:o=1,warmthBoost:i=0}){s.time.value=e,s.cold.value=a,s.exposure.value=Math.max(0,o),s.warmth.value=i}}}const{attach:xs,additive:Ll}=ka,Zo={...Ll,premultipliedAlpha:!0},Rs=`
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
  }`,vo=`
  varying vec2 coord;
  varying vec3 P,N,V,localEye;
  void main(){
    P=position; coord=uv;
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    localEye=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*v;
  }`;function Ni(s){return new Ns(s.map(([t,e])=>new ut(t,e)),224).rotateX(Math.PI/2)}function Dl(s,t){const e=new ze({uniforms:t,vertexShader:vo,fragmentShader:`${Rs}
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
      }`}),a=Ni([[0,-1.34],[2.67,-1.34],[2.73,-1.39],[2.91,-1.39],[3,-1.3],[3,-1.08],[3.25,-1.08],[3.31,-1.02],[3.31,-.9],[3.39,-.87],[3.39,-.79],[3.28,-.75],[3.28,-.64],[3.47,-.64],[3.54,-.58],[3.54,.19],[3.47,.26],[3.29,.26],[3.29,.35],[3.4,.4],[3.4,.45],[3.36,.51],[3.36,.65],[3.31,.71],[2.67,.71],[2.64,.67],[2.64,-1.16],[0,-1.16]]);xs(s,new U(a,e));const o=Ni([[2.65,.71],[3.26,.71],[3.3,.77],[3.3,.88],[3.26,.92],[3.22,.92],[3.18,.87],[3.18,.85],[2.82,.85],[2.8,.89],[2.79,.93],[2.74,.93],[2.705,.89],[2.705,.84],[2.65,.84],[2.62,.8],[2.62,.75],[2.65,.71]]);return xs(s,new U(o,e))}function El(s,t){const e=new ze({uniforms:t,side:Mt,vertexShader:`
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
      }`,fragmentShader:`${Rs}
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
      }`}),a=xs(s,new _e(new G(1,1,16,24),e,12));for(let o=0;o<12;o++)a.setMatrixAt(o,new Xe().makeRotationZ(o*Math.PI/6));return a.boundingSphere=new mn(new O,3),a}function Rl(s,t){const e=Mi(),a=new dr(Uint8Array.from({length:256*256*2},()=>e()*256),256,256,pr);a.wrapS=a.wrapT=mi,a.magFilter=Rt,a.minFilter=mr,a.generateMipmaps=a.needsUpdate=!0,xs(s,new U(new tt(2.66,160),new ze({uniforms:{...t,grain:{value:a}},vertexShader:vo,fragmentShader:`${Rs}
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
      }`})),0,0,-.64);const o=new Float32Array(530*3);for(let n=0;n<o.length;n+=3){const l=e()*Math.PI*2,h=2.45*Math.sqrt(e());o.set([h*Math.cos(l),h*Math.sin(l),e()*.78-.61],n)}const i=new we().setAttribute("position",new Wt(o,3)),r=xs(s,new Re(i,new ze({...Zo,uniforms:t,vertexShader:`uniform float time; float sq(float x){return x*x;}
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
      }`,fragmentShader:`${Rs}
      varying vec3 heat;
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float r=dot(p,p);
        float g=exp(-28.*r)+.16*exp(-4.*r)+.24*exp(-39.*min(p.x,p.y)-3.*r);
        gl_FragColor=glow(heat*g*(1.-smoothstep(.56,.94,r)));
      }`})));return r.renderOrder=2,a}function Fl(s,t){for(const e of[!1,!0]){const a=e?3.32:3.76,o=e?.78:.55,i=new Se(a,160,40,0,Math.PI*2,0,Math.asin(2.66/a)).rotateX(Math.PI/2).translate(0,0,o-Math.sqrt(a*a-2.66*2.66)),r=xs(s,new U(i,new ze({uniforms:t,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,defines:{PRIMARY:e?1:0},vertexShader:vo,fragmentShader:`${Rs}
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
        }`})));r.renderOrder=e?4:3}}function $l(s,t){const e=xs(s,new U(new At(3.64,4.14,280),new ze({...Zo,side:Mt,forceSinglePass:!0,uniforms:t,vertexShader:vo,fragmentShader:`${Rs}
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
      }`})),0,0,.49),a=xs(s,new U(new G(10.8,10.8),new ze({...Zo,uniforms:t,vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        float s=length(modelViewMatrix[0].xyz), depth=-v.z;
        v.z-=4.2*s;
        v.xy=(v.xy+p*s)*(-v.z/depth);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${Rs}
      varying vec2 p;
      void main(){
        float r=length(p);
        if(r>=4.65) discard;
        vec3 tint=mix(vec3(.11,.38,.72),brass(),.5+.1*p.y);
        float halo=.23*exp(-abs(r-3.31)*3.)+.038*exp(-sq(r-3.4));
        gl_FragColor=glow(tint*halo*(1.-smoothstep(3.77,4.65,r)));
      }`})));return a.renderOrder=1,e}function ql(){const s=new W,t={time:{value:0},power:{value:1},zeiss:{value:0},focus:{value:0},composite:{value:!1}},e=Dl(s,t),a=El(s,t),o=Rl(s,t);Fl(s,t);const i=$l(s,t),r=new Set;return s.traverse(n=>{(n instanceof U||n instanceof Re)&&r.add(n.geometry).add(n.material)}),{root:s,update({t:n,mode:l,voiceLevel:h,az:c,el:d,zeissTint:p=0,transparentComposite:f=!1,reducedMotion:m}){const u=l==="hibernation",g=l==="radio",v=m?0:n*(u?.13:l==="wake"?1.32:1),b=m?0:se.clamp(h,0,1);t.time.value=v,t.power.value=(u?.62:g?1.08:1)+.11*b,t.zeiss.value=se.clamp(p,0,1),t.focus.value=.18+.17*Math.sin(v*.49)+.64*b,t.composite.value=f,s.scale.setScalar(u?.68:g?.87:1),s.rotation.set(d+.13+.03*Math.sin(v*.18),c-.32+.063*Math.sin(v*.23),-.16,"YXZ"),e.rotation.z=.25*t.focus.value,i.rotation.z=.21+.044*Math.sin(v*.27)},dispose(){a.dispose(),o.dispose(),r.forEach(n=>n.dispose()),r.clear(),s.removeFromParent().clear()}}}const{sin:Qs,cos:Bl,PI:Ol}=Math,Wl=`
  varying vec3 P,N,V;
  void main(){
    P=position;
    N=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    V=-p.xyz;
    gl_Position=projectionMatrix*p;
  }`,Hl=`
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
  }`;function Gl(){const s=new W;let t=1419;const e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,a=new dr(Uint8Array.from({length:256*256*2},()=>e()*256),256,256,pr);a.wrapS=a.wrapT=mi,a.magFilter=Rt,a.minFilter=mr,a.generateMipmaps=a.needsUpdate=!0;const o={grain:{value:a},time:{value:0},cold:{value:0},pulse:{value:0},flash:{value:0},age:{value:5}},i=new Set([a]);function r(h,c=!1,d=Wl){const p=new ze({uniforms:o,vertexShader:d,fragmentShader:Hl+h,transparent:c,premultipliedAlpha:!0,depthWrite:!c});return i.add(p),p}function n(h,c,d,p=0){i.add(c);const f=new U(c,d);return f.renderOrder=p,h.add(f),f}function l(h){let c,d=-1/0,p=!1;return{root:s,triggerFlare(){p=!0},update(f,m,u,g){(g||c!==void 0&&c>f)&&(d=-1/0),p&&!g&&(d=f),p=!1;const v=Math.min(5,f-d),b=c===void 0||c>f?1:f-c;c=g?void 0:f,o.time.value=g?0:f,o.cold.value=se.clamp(u,0,1),o.pulse.value=g?0:se.damp(o.pulse.value,se.clamp(m,0,1),10,b),o.age.value=v,o.flash.value=(.24+.76*se.smoothstep(v,0,.2))*Math.exp(-1.35*v)*(1-se.smoothstep(v,3,5)),h(o.time.value)},dispose(){i.forEach(f=>f.dispose()),i.clear(),s.removeFromParent().clear()}}}return{root:s,mesh:n,shader:r,rig:l,resources:i,random:e}}const Ul=`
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
  }`,Vl=`
  void main(){
    vec3 n=normalize(N), eye=normalize(V), ref=reflect(-eye,n);
    float brush=.066*sin(P.y*246.)/(1.+60.*fwidth(P.y));
    float key=bell(3.1*(ref.x+.54*ref.y+.26));
    float strip=bell(11.*(ref.y-.28*ref.x-.36));
    float rim=sq(1.-clamp(dot(n,eye),0.,1.));
    vec3 brass=mix(vec3(.94,.61,.23),vec3(.71,.61,.43),cold);
    vec3 c=brass*(.16+.75*key+brush+.47*rim)+ivory()*(1.17*strip+.36*rim);
    gl_FragColor=vec4(c,1.);
  }`;function Nl(s,{mesh:t,shader:e}){const a=new W;s.add(a);const o=e(Vl),i=[[0,.13],[.12,.14],[.145,.17],[.13,.205],[.055,.23],[.043,.31],[.075,.33],[.069,.36],[.024,.374],[.009,.61],[0,.625]];for(const r of[-1,1]){const n=new Ns(i.map(([l,h])=>new ut(l,h)),40);t(a,n,o).rotation.z=r>0?0:Ol}return t(a,new Pe(.298,.015,8,96),o).rotation.y=.54,t(a,new Pe(.244,.011,8,96),o).rotation.x=1.18,t(a,new ot(.2),e(`
    void main(){
      vec3 n=normalize(N), eye=normalize(V);
      vec3 ray=refract(-eye,n,.67);
      float edge=1.-abs(dot(n,eye));
      float glint=bell((ray.y+.36*ray.x+.21)*12.);
      float spark=bell(length(P.xy+.21*ray.xy)*15.);
      vec3 c=mix(vec3(.08,.38,.55),ivory(),glint)*(.5+edge);
      c+=ivory()*spark*(1.6+pulse+flash);
      gl_FragColor=light(c,.47+.51*edge);
    }`,!0),3).scale.y=1.39,t(a,new tt(.81,64),e(`
    void main(){
      float r=length(P.xy);
      float e=.45*exp(-r*6.)+.34*exp(-min(abs(P.x),abs(P.y))*71.-r*4.);
      gl_FragColor=light(ivory()*e*(1.+pulse+flash*3.),0.)*(1.-smoothstep(.5,.8,r));
    }`,!0),4).position.z=.16,a}function jl(){const s=Gl(),{root:t,mesh:e,shader:a,rig:o}=s,i=new W;t.add(i),e(i,new tt(5.1,192),a(Ul,!0),1);const r=Nl(i,s);return o(n=>{i.rotation.z=.218+.027*Qs(n*.14);const l=1.02-n*.087;r.position.set(3.72*Bl(l),-1.35*Qs(l),3.46*Qs(l)),r.rotation.set(.24,.38*Qs(.53*n),-.54+n*.14),r.renderOrder=Qs(l)<0?-1:2})}class Yl{constructor(t,e){this.getAudioEnergy=e,this.container=t,this.renderer=new ho({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=un,this.renderer.toneMapping=po,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",cursor:"grab"}),this.container.appendChild(this.renderer.domElement),this.scene.add(new ui(16772825,5659768,.92)),this.keyLight=new Is(16772041,4.4),this.keyLight.position.set(4,6,4.5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.scene.add(this.keyLight);const a=new Is(16760954,6.4);a.position.set(-5,1.2,-4),this.scene.add(a);const o=new Is(16751690,2.6);o.position.set(3,-2.2,-4),this.scene.add(o),this.backdrop=zl(),this.nebulaEye=ql(),this.gargantuaTidal=jl(),this.scene.add(this.backdrop.mesh,this.nebulaEye.root,this.gargantuaTidal.root),this.scene.traverse(i=>{i instanceof U&&i.castShadow&&!i.customDepthMaterial&&(i.customDepthMaterial=this.shadowDepth)}),this.bindEvents(),this.resize()}container;renderer;scene=new fs;camera=new Sa(34,16/9,.2,120);keyLight;shadowDepth=new fn({depthPacking:gn});lastW=0;lastH=0;lastDpr=0;backdrop;nebulaEye;gargantuaTidal;config={subject:"gargantua_tidal",mode:"hibernation",transparentBg:!0,frameAlignment:"center",zeissTint:.85};voicePulseEnabled=!0;dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;rafId=0;lastMs=0;worldTime=0;timeScale=1;liveAudio=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=t=>this.handlePointerDown(t);onPointerMoveBound=t=>this.handlePointerMove(t);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};configure(t,e=!1){this.config={...t},this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!t.transparentBg,this.renderer.setClearColor(0,t.transparentBg?0:1)}setTimeScale(t){this.timeScale=Number.isNaN(t)?1:se.clamp(t,0,3)}getTimeScale(){return this.timeScale}setOrbit(t,e){this.turn=t,this.tilt=e}setVoicePulseEnabled(t){this.voicePulseEnabled=t}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const t=this.worldTime,e=Math.max(0,Math.sin(t*1.15)*.65+.35),a=.5+.5*Math.sin(t*9.4+Math.sin(t*3.1)*1.4);return e*a*.78}setActive(t){this.disposed||this.active===t||(this.active=t,t?(this.resize(!0),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onPointerUpBound()))}resize(t=!1){if(this.disposed||!t&&!this.active&&this.lastW>0)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),o=Math.min(window.devicePixelRatio||1,2);e===this.lastW&&a===this.lastH&&o===this.lastDpr||(this.lastW=e,this.lastH=a,this.lastDpr=o,this.renderer.setDrawingBufferSize(e,a,o),this.camera.aspect=e/a,this.camera.updateProjectionMatrix())}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(t){!this.active||t.button!==0||(this.dragging=!0,this.dragLastX=t.clientX,this.dragLastY=t.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(t){if(!this.active||(this.mouseX=t.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=t.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const e=t.clientX-this.dragLastX,a=t.clientY-this.dragLastY;this.dragLastX=t.clientX,this.dragLastY=t.clientY,this.turn+=e*.0075,this.tilt+=a*.0075}loop=t=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.08,Math.max(.001,(t-this.lastMs)/1e3));this.lastMs=t;const a=e*this.timeScale;this.worldTime+=a;const o=1-Math.exp(-5*e);this.az+=(this.turn+this.mouseX*.16-this.az)*o,this.el+=(this.tilt+this.mouseY*.12-this.el)*o;const{subject:i,mode:r,frameAlignment:n="right",zeissTint:l=0,transparentBg:h=!1}=this.config;if(this.getAudioEnergy&&a>0){const m=this.getAudioEnergy();if(!this.active||this.disposed)return;const u=Number.isFinite(m)?se.clamp(m,0,1):0;this.liveAudio+=(u-this.liveAudio)*(1-Math.exp(-10*e))}const c=Math.min(1,this.getSimulatedVoiceLevel()+this.liveAudio*.55),d=1-Math.exp(-5*a),p=r==="hibernation"?.72:r==="radio"?.94:.98;this.curZoom+=(p-this.curZoom)*d,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const f=n==="left"?.37:n==="right"?i==="glass_nebula_eye"?-.46:-.4:0;this.camera.projectionMatrix.elements[8]=f,this.nebulaEye.root.visible=i==="glass_nebula_eye",this.gargantuaTidal.root.visible=i==="gargantua_tidal",i==="glass_nebula_eye"?this.nebulaEye.update({t:this.worldTime,mode:r,voiceLevel:c,az:this.az,el:this.el,zeissTint:l,transparentComposite:h,reducedMotion:!1}):i==="gargantua_tidal"&&(this.gargantuaTidal.root.rotation.set(this.el*.22,this.az*.42,0),this.gargantuaTidal.update(this.worldTime,c,l,!1)),this.backdrop.mesh.visible&&this.backdrop.update({t:this.worldTime,cold:l*.72,exposure:r==="hibernation"?.42:1,warmthBoost:0}),this.renderer.render(this.scene,this.camera)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.keyLight.dispose(),this.shadowDepth.dispose(),this.backdrop.dispose(),this.nebulaEye.dispose(),this.gargantuaTidal.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),t.remove()}}class yo extends U{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Sa;const a=this,o=e.color!==void 0?new L(e.color):new L(8355711),i=e.textureWidth||512,r=e.textureHeight||512,n=e.clipBias||0,l=e.shader||yo.ReflectorShader,h=e.multisample!==void 0?e.multisample:4,c=new ur,d=new O,p=new O,f=new O,m=new Xe,u=new O(0,0,-1),g=new Fi,v=new O,b=new O,y=new Fi,x=new Xe,w=this.camera,S=new pa(i,r,{samples:h,type:Go}),k=new ze({name:l.name!==void 0?l.name:"unspecified",uniforms:vn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});k.uniforms.tDiffuse.value=S.texture,k.uniforms.color.value=o,k.uniforms.textureMatrix.value=x,this.material=k,this.onBeforeRender=function(M,T,P){if(p.setFromMatrixPosition(a.matrixWorld),f.setFromMatrixPosition(P.matrixWorld),m.extractRotation(a.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(p,f),v.dot(d)>0)return;v.reflect(d).negate(),v.add(p),m.extractRotation(P.matrixWorld),u.set(0,0,-1),u.applyMatrix4(m),u.add(f),b.subVectors(p,u),b.reflect(d).negate(),b.add(p),w.position.copy(v),w.up.set(0,1,0),w.up.applyMatrix4(m),w.up.reflect(d),w.lookAt(b),w.far=P.far,w.updateMatrixWorld(),w.projectionMatrix.copy(P.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(w.projectionMatrix),x.multiply(w.matrixWorldInverse),x.multiply(a.matrixWorld),c.setFromNormalAndCoplanarPoint(d,p),c.applyMatrix4(w.matrixWorldInverse),g.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const A=w.projectionMatrix;y.x=(Math.sign(g.x)+A.elements[8])/A.elements[0],y.y=(Math.sign(g.y)+A.elements[9])/A.elements[5],y.z=-1,y.w=(1+A.elements[10])/A.elements[14],g.multiplyScalar(2/g.dot(y)),A.elements[2]=g.x,A.elements[6]=g.y,A.elements[10]=g.z+1-n,A.elements[14]=g.w,a.visible=!1;const $=M.getRenderTarget(),ee=M.xr.enabled,V=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(S),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(T,w),M.xr.enabled=ee,M.shadowMap.autoUpdate=V,M.setRenderTarget($);const D=P.viewport;D!==void 0&&M.state.viewport(D),a.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),a.material.dispose()}}}yo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const ea=new O;function bt(s,t,e,a,o,i){const r=2*Math.PI*o/4,n=Math.max(i-2*o,0),l=Math.PI/4;ea.copy(t),ea[a]=0,ea.normalize();const h=.5*r/(r+n),c=1-ea.angleTo(s)/l;return Math.sign(ea[e])===1?c*h:n/(r+n)+h+h*(1-c)}class Xl extends Q{constructor(t=1,e=1,a=1,o=2,i=.1){if(o=o*2+1,i=Math.min(t/2,e/2,a/2,i),super(1,1,1,o,o,o),o===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const n=new O,l=new O,h=new O(t,e,a).divideScalar(2).subScalar(i),c=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=c.length/6,m=new O,u=.5/o;for(let g=0,v=0;g<c.length;g+=3,v+=2)switch(n.fromArray(c,g),l.copy(n),l.x-=Math.sign(l.x)*u,l.y-=Math.sign(l.y)*u,l.z-=Math.sign(l.z)*u,l.normalize(),c[g+0]=h.x*Math.sign(n.x)+l.x*i,c[g+1]=h.y*Math.sign(n.y)+l.y*i,c[g+2]=h.z*Math.sign(n.z)+l.z*i,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),p[v+0]=bt(m,l,"z","y",i,a),p[v+1]=1-bt(m,l,"y","z",i,e);break;case 1:m.set(-1,0,0),p[v+0]=1-bt(m,l,"z","y",i,a),p[v+1]=1-bt(m,l,"y","z",i,e);break;case 2:m.set(0,1,0),p[v+0]=1-bt(m,l,"x","z",i,t),p[v+1]=bt(m,l,"z","x",i,a);break;case 3:m.set(0,-1,0),p[v+0]=1-bt(m,l,"x","z",i,t),p[v+1]=1-bt(m,l,"z","x",i,a);break;case 4:m.set(0,0,1),p[v+0]=1-bt(m,l,"x","y",i,t),p[v+1]=1-bt(m,l,"y","x",i,e);break;case 5:m.set(0,0,-1),p[v+0]=bt(m,l,"x","y",i,t),p[v+1]=1-bt(m,l,"y","x",i,e);break}}}const{sin:pt,cos:mt,PI:Ko}=Math,Jo=2*Ko,eo=[-1,1],Qo=`
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.47,.78,1.),vec3(1.,.51,.123),heat);`,Zl=`
  ${Qo}
  vec3 d=ray/max(length(ray),.00001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*132.,cell=floor(grid);
  vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+15.),hash(cell-8.));
  float stars=exp(-dot(delta,delta)*103.)*smoothstep(.81,1.,hash(cell));
  vec3 c=vec3(.003,.005,.028)+vec3(.76,.87,1.)*stars;
  vec2 q=dome*5.2+t*vec2(.004,-.002);
  q+=.78*vec2(n(q),n(q+19.));
  float cloud=.56*n(q)+.26*n(q*2.7)+.13*n(q*6.4)+.05*n(q*15.);`,Kl=s=>`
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
  c+=mix(gold,vec3(1.),.3)*2.1*exp(-rim*390.);`;function Jl(s,t){if(s!=="solaris_mirror_atoll")return;const e={color:7418925,density:.019,background:723233,sunPosition:[-8,11,-7],sunColor:16763539,sunIntensity:2.8,hemiSky:13287935,hemiGround:5448244,hemiIntensity:1.1,waterTint:new L,waterGlow:new L},a=Zl+Kl(t)+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);";function o(i){ec(i);const n=[[i.gold.color,11332351,16757831],[i.brass.color,11915242,16166227],[i.brass.emissive,1254201,4791556],[i.basalt.color,2636113,2562344],[i.stone.color,5268102,5781302],[e.waterTint,8627403,10643029],[e.waterGlow,464439,1772822]].map(([d,p,f])=>[d,new L(p),new L(f)]),l=new L,h=new L(10472703),c=new L(16763539);return d=>{const p=se.smoothstep(d,.28,.9);for(const[f,m,u]of n)f.lerpColors(m,u,p);i.gold.color.multiplyScalar(2.6),e.sunColor=l.lerpColors(h,c,p).getHex(),e.sunIntensity=2.1+.7*p,e.hemiIntensity=1.32-.22*p}}return{fog:e,sky:a,build:o}}function Ql(s){const t=[],e=s.walkBounds;if(e.kind==="hub")for(const[a,o,i]of[[8,15,1.08],[12,36,1.02]])for(let r=0;r<a;r++){const n=(r+(a===12?.5:0))*Jo/a;t.push({x:o*pt(n),z:o*mt(n),yaw:n,size:i})}else{for(let a=0;a<8;a++){const o=a*8-7,r=s.stairs&&Math.abs(o-16)<9?15.8:9.5+1.1*mt(o*.19);for(const n of eo){const l=e.curveFn(o)+n*r;t.push({x:l,z:o,yaw:n*(.33+.14*pt(a)),size:1+.12*mt(a)})}}for(const a of[-14,55])t.push({x:0,z:a,yaw:0,size:1.72})}return t}function ec(s){const t=Ql(s),e=new W,a=new W,{put:o,spin:i,brass:r,gold:n,repeat:l}=s,h=new ft({color:2166553,roughness:.21,metalness:.46}),c=s.shader(`
    ${Qo}
    float ribs=.78+.22*sin(v.y*79.);
    float core=1.-smoothstep(.05,.49,abs(v.y-.5));
    vec3 silk=mix(vec3(.18,.42,1.),vec3(1.,.075,.012),heat);
    vec3 c=mix(silk,gold*2.7,core*core)*ribs*(1.25+.1*sin(t*1.4+p.x));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","solid"),d=s.shader(`
    ${Qo}
    gl_FragColor=vec4(gold,exp(-length(v-.5)*8.)*.47*exp(-.027*dist));`,"p=(instanceMatrix*vec4(0.,-1.99,0.,1.)).xyz+transpose(mat3(viewMatrix))*p*length(instanceMatrix[0].xyz);");d.side=Qe;for(const m of eo){const u=m*3.46;i(e,h,u,0,0,[[.44,0],[.44,.52],[.35,.67],[.256,7.23]],14);for(const[g,v,b]of[[.42,.47,.21],[.81,.37,.075],[5.3,.32,.13],[6.88,.41,.19]])o(e,r,new j(v,v,b,14),u,g,0),o(e,n,new j(v,v,.032,14),u,g+b*.5,0);o(e,r,new Q(.13,.74,.62),m*3.94,5.63,0)}o(e,h,new Q(8.76,.41,.5),0,5.7,0),o(e,r,new Q(8.77,.066,.52),0,5.53,0),o(e,r,new Q(.87,1.3,.36),0,6.42,0),o(e,h,new Q(.73,1.15,.39),0,6.42,0);for(const m of eo)s.ring(e,n,.224,.024,0,6.42,.207*m);for(const[m,u,g,v]of[[r,7.12,.18,.77],[h,7.41,.4,1.08],[n,7.64,.06,1.1]]){const b=new Q(10.5,g,v,24),y=b.attributes.position;for(let x=0;x<y.count;x++)y.setY(x,y.getY(x)+.77*(y.getX(x)/5.25)**4);b.computeVertexNormals(),o(e,m,b,0,u,0)}const p=s.walkBounds.kind==="hub",f=(m,u)=>(p?1.68:.92)+.16*pt(.29*u+m);l(s,e,t.length,(m,u,g)=>{const{x:v,z:b,yaw:y,size:x}=t[u];m.position.set(v,f(u,g),b),m.rotation.y=y,m.scale.setScalar(x)}),o(a,r,new j(.019,.019,1.29,6),0,-.64,0),i(a,r,0,-1.34,0,[[.03,.28],[.15,.24],[.19,.08],[.25,0],[.25,-.052],[.12,-.06]],12),i(a,c,0,-1.99,0,[[.21,-.57],[.36,-.39],[.41,0],[.36,.39],[.21,.57]],14);for(const m of[-1.4,-2.58])o(a,h,new j(.24,.24,.1,12),0,m,0);o(a,n,new ot(.096),0,-2.72,0);for(const m of[-1,0,1])o(a,c,new j(.014,.034,.59,5),.05*m,-3.06,0).rotation.z=m*.063;o(a,d,new G(5,5)),l(s,a,t.length*2,(m,u,g)=>{const v=u>>1,{x:b,z:y,yaw:x,size:w}=t[v],S=(u%2?1:-1)*2.26*w;m.position.set(b+S*mt(x),f(v,g)+5.5*w,y-S*pt(x)),m.rotation.set(.07*mt(g*.81+v),x,.14*pt(.97*g+u),"YXZ"),m.scale.setScalar(p?.78*w:w)}),tc(s,t)}function tc(s,t){const{put:e,brass:a,gold:o,basalt:i,repeat:r,walkBounds:n}=s,l=new W,h=new W,c=new ft({color:8623432,emissive:1516553,flatShading:!0});for(let f=0;f<7;f++){const m=f*Ko/3,u=f?.41:.67,g=f?.59+.87*s.rand():1.57,v=f?1.01*mt(m):0,b=f?1.01*pt(m):0,y=f?-.28*s.rand():0;e(l,i,new j(u,.13,g,6),v,y-g/2,b),e(l,c,new j(.89*u,u,.1,6),v,y+.05,b),e(l,a,new j(u,.98*u,.045,6),v,y-.041,b)}const d=[],p=[];for(const{x:f,z:m,yaw:u,size:g}of t)for(const v of eo){const b=3.46*v*g;d.push({x:f+b*mt(u),z:m-b*pt(u),yaw:u,size:g*.89})}for(let f=0;f<16;f++){const m=n.kind==="hub",u=f%2?1:-1,g=m?f*Jo/16:u*(1.16+.28*mt(f)),v=m?39*pt(g):u*(20+4*s.rand()),b=m?39*mt(g):(f>>1)*9-10;(f%2||!m)&&p.push({x:v,z:b,yaw:g,size:.8+.65*s.rand()});for(let y=0;y<5;y++)d.push({x:v+6*s.rand()-3,z:b+6*s.rand()-3,yaw:y,size:.4+1.6*s.rand()})}r(s,l,d.length,(f,m,u)=>{const{x:g,z:v,yaw:b,size:y}=d[m],x=m<2*t.length?(n.kind==="hub"?1.1:.46)+.14*pt(.29*u+(m>>1)):1.8+1.6*mt(m)+.29*pt(m+.3*u);f.position.set(g,x,v),f.rotation.y=b,f.scale.set(y,y*(1.3+.59*pt(m)),y)}),s.ring(h,a,3.8,.127),s.ring(h,o,3.57,.038),s.ring(h,o,4.2,.026,0,0,0,1.42*Ko);for(let f=0;f<24;f++){const m=f*Jo/24;e(h,f%3?a:o,new ot(.11),3.98*pt(m),3.98*mt(m),0).scale.setScalar(f%3?.6:1.5)}r(s,h,p.length,(f,m,u)=>{const{x:g,z:v,yaw:b,size:y}=p[m];f.position.set(g,8.5+y*2+2*pt(m)+.52*mt(.21*u+m),v),f.rotation.set(.21*mt(m+u*.1),b,.083*u+m,"YXZ"),f.scale.setScalar(y)})}const{PI:nt,sin:gt,cos:es}=Math,Ya=nt*2,Ys=[-1,1],va="p=(instanceMatrix*vec4(p,1.)).xyz;",bo=`
  float heat=smoothstep(.28,.90,H);
  vec3 honey=mix(vec3(.44,.8,1.),vec3(1.,.51,.115),heat);
  vec3 mint=mix(vec3(.035,.46,1.),vec3(.029,1.,.57),heat);
  vec3 orchid=mix(vec3(.19,.084,.73),vec3(.94,.052,.45),heat);`,sc=`
  ${bo}
  vec3 d=ray/max(length(ray),.0001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*114.,cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell+4.),hash(cell-13.));
  float stars=smoothstep(.78,1.,hash(cell))*exp(-dot(delta,delta)*95.);
  vec2 q=dome*5.+vec2(.004*t,0.);
  float cloud=.61*n(q)+.26*n(2.6*q)+.13*n(7.7*q);`,ac=s=>`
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
  c+=honey*(.7+1.6*corona)*exp(-rim*471.)+mint*.24*exp(-abs(r-.124)*620.);`,oc=s=>`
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
  }`;function ic(s,t){const e=s==="mycelium_star_forest";if(!e&&s!=="sunken_aqueduct_escher")return;const a={color:e?1066066:12806724,density:e?.022:.017,background:461601,sunPosition:e?[-6,14,-9]:[-15,6,5],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=sc+(e?ac(t):oc(t))+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.11,y)),1.);",i=new L;function r(n){e?nc(n):hc(n);const l=new L,h=new L,c=new L,p=[[i,e?1586009:6584210,a.color],[l,11324159,e?11141091:16759924],[h,10140654,e?8448255:10332651],[c,2699611,e?6893664:11158833],[n.stone.color,8952238,e?5854587:15842952],[n.basalt.color,2701130,e?1778999:6766403],[n.brass.color,12047087,16758357],[n.brass.emissive,1124163,4793092],[n.gold.color,11135999,e?16764275:16755525],[a.waterTint,9022424,e?8771532:15311989],[a.waterGlow,529968,e?202277:2560284]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=se.smoothstep(f,.28,.9);for(const[u,g,v]of p)u.lerpColors(g,v,m);n.gold.color.multiplyScalar(2.7),a.sunColor=l.getHex(),a.hemiSky=h.getHex(),a.hemiGround=c.getHex(),a.sunIntensity=2.1+(e?.22:2.4)*m,a.hemiIntensity=1.36-.33*m}}return{sky:o,fog:a,haze:i,build:r}}function zs(s,t,e,a){s.batch(t);const o=new js,i=Array.from({length:e},(r,n)=>(a(o,n),o.updateMatrix(),o.matrix.clone()));for(const r of t.children)if(r instanceof U){const n=new _e(r.geometry,r.material,e);i.forEach((l,h)=>n.setMatrixAt(h,l)),s.root.add(n)}}function rc(s){const t=[],e=s.walkBounds;if(e.kind==="hub")for(let a=0;a<4;a++){const o=a*nt/2;for(const[i,r]of[[9.25,10],[8.8,21],[-9.5,25],[17,18],[13,36],[-11,38],[31,29]])t.push({x:i*es(o)+r*gt(o),z:r*es(o)-i*gt(o),yaw:o+a+i,size:.86+.42*s.rand()})}else for(let a=0;a<10;a++)for(const o of Ys){const i=8*a-13+o*1.6,n=s.stairs&&Math.abs(i-16)<9?14*o:e.curveFn(i)+o*(7.8+s.rand()*2);t.push({x:n,z:i,yaw:a+o,size:.87+.42*s.rand()}),a%2&&t.push({x:o*22,z:i-4,yaw:a,size:1.32})}return t}const to=`
  ${bo}
  vec3 eye=cameraPosition-p;
  vec3 face=cross(dFdx(p),dFdy(p));
  float facing=abs(dot(face/max(1.e-10,length(face)),eye/max(.0001,length(eye))));
  float rim=1.-clamp(facing,0.,1.);
  float wave=.5+.5*sin(p.y*1.46+p.z*.34+p.x*.47-t*.87);
  vec3 tissue=mix(mint,orchid,smoothstep(-.7,.85,sin(p.x*.22+p.z*.16+p.y*.41)));
  float mist=exp(-dist*dist*.00044);`;function nc(s){const t=rc(s),e=new W,a=new W,o=s.shader(to+`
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
    gl_FragColor=vec4(mix(haze,c,mist),.72+.24*rim);`,va,"alpha");o.forceSinglePass=!0;const i=s.spin(e,o,0,0,0,[[5.8,0],[5.62,.39],[5.24,.91],[4.7,1.43],[3.96,1.87],[3.15,2.18],[2.25,2.44],[1.3,2.81],[.62,3.04],[0,3.13]],128).geometry,r=i.attributes.position,n=i.attributes.uv;for(let m=0;m<r.count;m++){const u=n.getX(m)*Ya,g=1-n.getY(m),v=1+g*(.055*gt(5*u)+.038*gt(9*u));r.setXYZ(m,r.getX(m)*v,r.getY(m)+g*(.25*gt(5*u)+.085*es(32*u)),r.getZ(m)*v)}const l=t.map((m,u)=>6.1+11.5*((u*.618034+.18)%1));zs(s,e,t.length,(m,u)=>{const{x:g,z:v,yaw:b,size:y}=t[u];m.position.set(g,l[u],v),m.scale.setScalar(y),m.rotation.y=b});const h=s.shader(to+`
    float flute=.5+.5*sin(v.x*81.6814+sin(v.y*17.+p.x)*1.6);
    float sap=exp(-flute*16.)*(.04+.35*wave);
    vec3 c=vec3(.006,.012,.034)+tissue*(sap+.14*rim*rim+.31*exp(-abs(v.y-.91)*19.));
    gl_FragColor=vec4(mix(haze,c,mist),1.);`,va,"solid"),c=new W,d=Array.from({length:36},(m,u)=>{const g=u/35;return[.45+1.12*Math.exp(-g*12)+1.08*Math.exp((g-1)*11),g]}),f=s.spin(c,h,0,0,0,d,24).geometry.attributes.position;for(let m=0;m<f.count;m++){const u=f.getY(m);f.setX(m,f.getX(m)+.93*gt(u*Ya))}zs(s,c,t.length,(m,u)=>{const{x:g,z:v,yaw:b,size:y}=t[u];m.position.set(g,0,v),m.scale.set(y,l[u]+2.95*y,y),m.rotation.y=b});for(let m=0;m<5;m++){const u=s.group(a,0,0,0,m*Ya/5);s.wire(u,h,.13,[0,1.5,0],[1,.68,.12],[2.18,1.18,.24],[3,.87,.43],[3.38,-.16,.83]),s.wire(u,s.gold,.017,[.5,1.31,0],[1,.81,.12],[2.18,1.31,.24],[3,1,.43],[3.5,.04,.83])}zs(s,a,t.length,(m,u)=>{const{x:g,z:v,yaw:b}=t[u];m.position.set(g,0,v),m.rotation.y=b}),lc(s,t),cc(s,t,l)}function lc(s,t){const e=new W,a=s.shader(to+`
    float rib=exp(-abs(sin(v.x*25.1327))*9.);
    vec3 light=mix(tissue,honey,.7*wave);
    vec3 c=light*(.21+rim*rim+.74*rib)+honey*exp(-abs(v.y-.66)*12.);
    gl_FragColor=vec4(c,(.47+.4*rim)*mist);`,va,"alpha");a.forceSinglePass=!0;const o=s.shader(to+`
    gl_FragColor=vec4(mix(haze,mint*(.08+.27*wave)+honey*.23*rim,mist),1.);`,va,"solid");for(let i=0;i<5;i++){const r=i*2.4,n=i*.26,l=i?.64+s.rand():2,h=s.group(e,n*gt(r),0,n*es(r),r);if(h.rotation.x=.2+.09*i,s.put(h,a,new Se(.24,10,7),0,l,0).scale.y=1.84,s.put(h,s.gold,new ot(.073),0,l,0).scale.y=2.3,s.wire(h,o,.031,[0,0,0],[-.12,l*.43,0],[0,l-.19,0]),!(i>2))for(let c=0;c<8;c++)for(const d of Ys){const p=s.put(h,o,new ot(1),d*.17,.09+c*.14,.06*c);p.scale.set(.39-.031*c,.044,.094),p.rotation.z=d*(.38+.065*c)}}zs(s,e,t.length*2,(i,r)=>{const{x:n,z:l}=t[r>>1],h=1.98*gt(r*2.4),c=1.98*es(r*2.4);i.position.set(n+h,0,l+c),i.scale.setScalar(.78+.36*s.rand()),i.rotation.y=r})}function cc(s,t,e){const a=new W,o=s.shader(`
    ${bo}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");o.side=Qe,s.put(a,o,new G(1,1)),zs(s,a,480,(i,r)=>{const n=r%t.length,{x:l,z:h,size:c}=t[n],d=Ya*s.rand(),p=c*(1+4.4*s.rand());i.position.set(l+p*es(d),.04,h+p*gt(d)),i.scale.set(.69+s.rand()*.69,e[n]+.8,1)})}function hc(s){const{stone:t,brass:e,gold:a,basalt:o,put:i}=s,r=s.walkBounds.kind==="hub",n=new W,l=new vs;l.moveTo(-6,4.35),l.lineTo(-4.91,4.35),l.absarc(0,4.35,4.91,nt,0,!0),l.lineTo(6,4.35),l.lineTo(6,9.78),l.lineTo(-6,9.78),l.closePath();const h=new ys(l,{depth:1.6,bevelEnabled:!1,curveSegments:16}),c=h.attributes.uv;for(let p=0;p<c.count;p++)c.setXY(p,c.getX(p)*.27,c.getY(p)*.27);i(n,t,h,0,0,-.8),i(n,t,new j(1.03,1.23,4.65,4,1,!1,nt/4),-6,2.025,0);for(const[p,f,m,u]of[[.25,2.12,.52,o],[.58,2,.15,e],[3.91,1.95,.19,o],[4.23,2.34,.36,t],[4.4,2.45,.07,e]])i(n,u,new Q(f,m,f),-6,p,0);i(n,o,new Q(12,.32,2.22),0,9.91,0);for(const p of Ys)i(n,t,new Q(12,.42,.29),0,10.25,p*.88),i(n,e,new Q(12,.076,.36),0,10.49,p*.88),i(n,a,new Q(12,.038,.06),0,9.94,p*1.12),s.ring(n,e,5.02,.087,0,4.35,p*.82,nt),i(n,t,new Q(.74,1.07,.42),0,9.45,p*.89),i(n,e,new ot(.22),0,9.52,p*1.1);const d=[];for(const p of Ys)for(let f=0;f<(r?7:6);f++)d.push({x:12*p,z:12*f-(r?36:6),yaw:nt/2,size:1}),d.push({x:32*p,z:12*f-(r?36:6),yaw:nt/2,size:1.24});for(const p of r?[-36,-12,12,36]:[1,25,49]){const f=s.walkBounds.kind==="hub"?0:s.walkBounds.curveFn(p);for(let m=-2;m<=2;m++)d.push({x:f+m*12,z:p,yaw:0,size:1.12})}zs(s,n,d.length*2,(p,f)=>{const{x:m,z:u,yaw:g,size:v}=d[f>>1];p.position.set(m,f%2?10.49*v:0,u),p.scale.set(1,v,f%2?.77:1),p.rotation.y=g}),dc(s,r),pc(s,r)}function dc(s,t){const e=new W,a=new W;for(let i=0;i<20;i++){const r=(i-9.5)*.49,n=(i-9.5)*.294;s.put(e,s.stone,new Q(.5,.46,1.94),r,n,0),s.put(e,s.brass,new Q(.048,.067,1.98),r-.236,n+.19,0),i%4===0&&s.put(e,s.basalt,new Q(.18,1.01,.18),r,n+.72,.89)}for(const i of Ys)s.put(e,s.basalt,new Q(11.48,.37,.31),0,-.28,i*.82).rotation.z=Math.atan(.6);s.put(e,s.brass,new Q(11.5,.075,.09),0,1.25,.89).rotation.z=Math.atan(.6);const o=[];for(const i of t?[-28,-16,16,28]:[-5,9,21,35,52])for(const r of Ys)o.push({x:r*8.8,z:i,yaw:r*.93,size:1}),o.push({x:r*15,z:i+2,yaw:r*1.91,size:1.42});s.repeat(s,e,o.length,(i,r,n)=>{const{x:l,z:h,yaw:c,size:d}=o[r];i.position.set(l,8.7+r%4*2.12+.31*gt(.32*n+r),h),i.rotation.set(r%2?nt:nt/2,c,.32*es(r),"YXZ"),i.scale.setScalar(d)});for(let i=0;i<13;i++){const r=nt*i/14,n=i===7?3.48:3.19,l=s.put(a,i===7?s.brass:s.stone,new Q(.79,.65,1.12),n*es(r),n*gt(r),0);l.rotation.z=r}s.repeat(s,a,o.length,(i,r,n)=>{const{x:l,z:h,yaw:c}=o[r];i.position.set(l*1.22,5.27+r%3*5+.45*gt(r+.37*n),h+3.45),i.rotation.set(.34*gt(r),c+1.23,.31*es(r+n*.14),"YXZ")})}function pc(s,t){const e=s.shader(`
    ${bo}
    float u=v.x*11.-t*.79;
    float a=v.y*6.2831853;
    float thread=sin(13.*a+1.2*sin(2.*u+4.*a));
    float flow=n(vec2(u+thread*.42,cos(a)*13.));
    float foam=exp(-abs(thread)*8.)*(.25+flow);
    vec3 stream=mix(vec3(.105,.42,1.),vec3(.058,.82,.86),heat);
    vec3 c=stream*(.42+1.15*flow)+mix(honey,vec3(1.),.56)*(foam+1.38*smoothstep(.72,.96,flow));
    gl_FragColor=vec4(c,(.23+.46*flow+.21*foam)*exp(-dist*dist*.00027));`,va,"alpha");e.forceSinglePass=!0;const a=new W;function o(n,...l){const h=new Ht(l.map(c=>new O(...c)));s.put(a,e,new et(h,48,n,10))}o(.44,[-1.88,-.2,0],[-1.88,6.8,0],[-1.63,9.96,0],[0,10.68,0],[0,10.68,-4.1]),o(.33,[0,10.68,-4.1],[-1.46,10.31,-4.1],[-2.08,6.2,-4.1],[-3.39,5.34,-4.1],[-5,4.93,-4.1],[-5,3.8,-4.1]);const i=s.group(a,-5,4.25,-4.1);s.spin(i,s.stone,0,0,0,[[0,-2],[.21,-1.23],[.88,-.95],[1.51,-.4],[1.68,0],[1.42,0],[1.28,-.38],[0,-.61]]);for(const[n,l]of[[1.7,-.08],[1.45,-.49],[.67,-1.08]])s.ring(i,s.brass,n,.097,0,l,0).rotation.x=nt/2,s.ring(i,s.gold,n,.036,0,l-.1,0).rotation.x=nt/2;s.put(i,s.gold,new tt(1.42,32),0,-.087,0).rotation.x=-nt/2;const r=t?[-28,-14,14,28]:[-1,11,30,43];zs(s,a,r.length*2,(n,l)=>{const h=l%2?1:-1;n.position.set(12*h,0,r[l>>1]),n.rotation.y=h>0?0:nt})}const{PI:na,sin:St,cos:_s}=Math,Do=na*2,Ls=[-1,1],Sr="p=(instanceMatrix*vec4(p,1.)).xyz;",Pa=`
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.55,.83,1.),vec3(1.,.55,.14),heat);
  vec3 pearl=mix(vec3(.52,.63,1.),vec3(1.,.81,.61),heat);`,mc=`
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
  c+=pearl*.5*exp(-abs(r-.166)*513.);`;function uc(s,t){if(s!=="floating_cloud_temple")return;const e=new L,a={color:16759961,density:.015,background:3553128,sunPosition:[-7,11,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${Pa}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec3 offset=d-normalize(vec3(${t?"0.,.357":".038,.305"},-1.));
    float r=length(offset);
    ${mc}
    vec2 grid=dome*129., delta=fract(grid)-.5;
    c+=pearl*exp(-dot(delta,delta)*135.)*smoothstep(.92,1.,hash(floor(grid)))*smoothstep(.09,.2,r);
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.1,y)),1.);`;function i(r){const n=fc(t);vc(r,t),yc(r,t),bc(r,n),xc(r,n),wc(r,t);const l=new L,h=new L,c=new L,p=[[e,10986707,a.color],[l,12310783,16763793],[h,11321343,12107263],[c,3487331,11559280],[r.stone.color,11909079,16770758],[r.basalt.color,3424857,6902904],[r.brass.color,12244991,14256967],[r.brass.emissive,858673,3741190],[r.gold.color,10018303,16758357],[a.waterTint,9677797,13158135],[a.waterGlow,1054259,2561329]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=se.smoothstep(f,.28,.9);for(const[u,g,v]of p)u.lerpColors(g,v,m);r.gold.color.multiplyScalar(2.6),a.sunColor=l.getHex(),a.hemiSky=h.getHex(),a.hemiGround=c.getHex(),a.sunIntensity=1.86+m*1.55,a.hemiIntensity=1.53}}return{sky:o,fog:a,haze:e,build:i}}function fc(s){const t=[];for(const e of Ls)if(s)for(const a of Ls)t.push([e*13,8+a*e,23*a,e*a*.52,1],[e*23,8-a*e,13*a,e*a*1.04,.91]);else for(let a=0;a<5;a++)t.push([e*16,8.6+1.23*St(a*3+e),a*14-13,-e*(.7+.2*St(a)),1+.1*_s(a+e)]);return t}const gc=`${Pa}
  vec3 face=cross(dFdx(p),dFdy(p)), eye=cameraPosition-p;
  face/=max(length(face),1.e-10);
  eye/=max(.0001,length(eye));
  float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
  vec3 ray=reflect(-eye,face);`;function vc(s,t){const e=s.shader(`${Pa}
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
    ${Sr}
    p.y+=.21*sin(id+.15*t);`,"solid","varying vec3 gradient;");e.side=Qe;const a=new _e(new Se(1,20,14),e,396);for(let o=0;o<36;o++){const i=o>=28,r=o<18,n=r?o*Do/18:i?(o-27.5)*Do/8:(o-17.5)*Do/10,l=r?54:i?22:42,h=l*St(n),c=(l+(t||i?0:14))*_s(n)+(t?0:18),d=i?27+6*s.rand():r?1+4*St(3*n):.4;for(let p=0;p<11;p++){const f=p?11*s.rand()-5.5:0,m=p?9*s.rand()-4.5:0,u=(p?2.1+s.rand()*3.4:6.4)*(r?1.38:1),g=new Xe().makeScale(u*1.21,u*(p?.86:.52),u);g.setPosition(h+f,d+(p?s.rand()*4:0),c+m),a.setMatrixAt(o*11+p,g)}}s.root.add(a)}function yc(s,t){const e=new W,a=new W;for(const i of Ls){s.spin(e,s.stone,3*i,0,0,[[0,-2],[.59,-.41],[.7,0],[.7,.32],[.49,.54],[.35,5.3],[.62,5.66],[.62,6],[0,6]],12);for(const r of[.27,.63,5.35,5.78])s.ring(e,s.brass,r===.63||r===5.35?.49:.68,.092,3*i,r,0).rotation.x=na/2}for(let i=0;i<17;i++){const r=na*(i+.5)/17,n=s.bevel(e,i===8?s.brass:s.stone,i===8?1.38:.93,.52,1.05,3*_s(r),6+3*St(r),0);n.rotation.z=r}s.ring(e,s.brass,2.38,.096,0,6,0,na),s.ring(e,s.gold,2.26,.029,0,6,0,na),s.ring(e,s.brass,.86,.06,0,7.3,0),s.put(e,s.gold,new ot(.22),0,7.3,0).scale.y=2.34,s.bevel(e,s.stone,7.94,.43,2.38,0,0,0,.11),s.bevel(e,s.brass,8,.08,2.44,0,-.17,0),s.bevel(a,s.stone,2.83,.38,1.06,0,0,0,.1),s.bevel(a,s.brass,2.69,.13,.98,0,-.22,0);const o=[];for(const i of Ls)if(t)for(const r of Ls)o.push([i*11,5,34*r,i*r*.21,1.34],[i*34,5,11*r,i*r*1.36,1.34]);else for(let r=0;r<4;r++)o.push([19*i,5+2*_s(r+i),r*16-7,-.51*i,1.2]);s.repeat(s,e,o.length,(i,r,n)=>{const[l,h,c,d,p]=o[r];i.position.set(l,h+.31*St(.32*n+r),c),i.scale.setScalar(p),i.rotation.y=d}),s.repeat(s,a,9*o.length,(i,r,n)=>{const[l,h,c,d,p]=o[Math.floor(r/9)],f=r%9+1,m=(t?Math.sign(-l*St(d)-c*_s(d)):1)*(1.61+f*1.52);i.position.set(l+m*St(d),h-(h-.94)*f/9+.22*St(n*.51+r*.7),c+m*_s(d)),i.scale.setScalar(p*.85),i.rotation.set(0,d,.07*St(r+n*.45))})}function bc(s,t){const e=s.shader(`${gc}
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
    gl_FragColor=vec4(max(c,vec3(0.)),min(.94,.31+.36*rim+bevel+corners+.29*flare)*exp(-dist*.009));`,"local=p;"+Sr,"alpha","varying vec3 local;");e.forceSinglePass=!0;const a=new W,o=new vs;o.moveTo(0,4),o.lineTo(-Math.sqrt(12),-2),o.lineTo(Math.sqrt(12),-2),o.closePath(),s.put(a,e,new ys(o,{depth:2.68,bevelEnabled:!1}),0,0,-1.34),s.repeat(s,a,t.length,(i,r,n)=>{const[l,h,c,d,p]=t[r];i.position.set(l,h+.32*St(.29*n+r),c),i.rotation.set(.16*St(r),d+.14*n,.17*_s(r+.12*n),"YXZ"),i.scale.setScalar(1.18*p)})}function xc(s,t){const e=s.shader(`${Pa}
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
    p.x-=sign(centre.x)*(1.-v.y)*4.3;`,"add");e.forceSinglePass=!0;const a=new _e(new G(1,1),e,t.length);t.forEach(([o,i,r],n)=>a.setMatrixAt(n,new Xe().makeTranslation(o,i,r))),a.frustumCulled=!1,s.root.add(a)}function wc(s,t){const e=s.shader(`${Pa}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");e.side=Qe;const a=new _e(new G(1,1),e,840);for(let o=0;o<a.count;o++){const i=Ls[o%2]*((t?8:11)+s.rand()*21),r=t?Ls[(o>>1)%2]*(8+s.rand()*24):s.rand()*68-12,n=.42+s.rand()*.92;a.setMatrixAt(o,new Xe().makeScale(n,n,n).setPosition(i,.12,r))}a.frustumCulled=!1,s.root.add(a)}const{PI:ei,sin:Jt,cos:Zt}=Math,la=ei*2,ti=[-1,1],Sc="p=(instanceMatrix*vec4(p,1.)).xyz;",so=`
  float heat=smoothstep(.28,.9,H);
  vec3 pearl=mix(vec3(.79,.91,1.),vec3(1.,.76,.39),heat);`,Mc=`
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
  c+=sea*.29*stripe*stripe*smoothstep(.01,.39,y)*(1.-windowLight);`;function kc(s,t){if(s!=="coral_glass_reef")return;const e=new L,a={color:741994,density:.022,background:465218,sunPosition:[-3,15,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${so}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${Mc}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`;function i(r){const n=[],l=[];for(const m of ti)if(t)for(const u of ti)n.push([m*11.7,u*19,m*u*.45,1.1],[m*19,u*11.7,m*u*1.12,1.1]),l.push([m*15,u*34,m*u*.32,1.31],[m*34,u*15,m*u*1.25,1.31],[m*31,u*31,m*u*.78,1.39]);else for(let u=0;u<5;u++){const g=42-u*13;n.push([m*(u===2?15:11.4),g,-m*.59,1+.12*Jt(u+m)]),l.push([m*(u===4?15:25),g-12,-m*(u===4?.31:.88),1.27+.21*Zt(u)])}Pc(r,n),_c(r,t,n,l),Cc(r,n.concat(l));const h=new L,c=new L,d=new L,f=[[e,1583202,a.color],[h,12310783,10092525],[c,11322623,6934510],[d,3357035,11421042],[r.stone.color,7571624,3695476],[r.basalt.color,2635356,1585218],[r.brass.color,12244991,14850636],[r.brass.emissive,1320779,4856067],[r.gold.color,11526143,16755527],[a.waterTint,11324159,10020844],[a.waterGlow,923962,338496]].map(([m,u,g])=>[m,new L(u),new L(g)]);return m=>{const u=se.smoothstep(m,.28,.9);for(const[g,v,b]of f)g.lerpColors(v,b,u);r.gold.color.multiplyScalar(2.6),a.sunColor=h.getHex(),a.hemiSky=c.getHex(),a.hemiGround=d.getHex(),a.sunIntensity=1.72+u*.58,a.hemiIntensity=1.32}}return{sky:o,fog:a,haze:e,build:i}}function Mr(s,t,e){s.batch(t);const a=e.map(([o,i,r,n])=>new Xe().makeRotationY(r).scale(new O(n,n,n)).setPosition(o,0,i));for(const o of t.children)if(o instanceof U){const i=new _e(o.geometry,o.material,e.length);a.forEach((r,n)=>i.setMatrixAt(n,r)),s.root.add(i)}}function Pc(s,t){const e=new W;for(const i of ti){s.spin(e,s.brass,3.54*i,0,0,[[.68,-.2],[.6,.64],[.29,1.1],[.14,3.8],[.22,4.2],[0,4.2]],12);for(const[r,n,l]of[[s.brass,.13,0],[s.gold,.024,.13]])s.wire(e,r,n,[3.54*i,.4,l],[4*i,3,l],[3.6*i,5.1,l],[2*i,7.23,l],[0,8,l]);s.ring(e,s.gold,.52,.034,i*3.54,.79,0).rotation.x=ei/2}s.wire(e,s.brass,.08,[-3.54,4.2,0],[-2.85,4.49,.18],[-2.11,4.2,.34]);function a(i){const r=3.54*Math.exp(-.164*i);return new O(r*Zt(i),4.2+r*Jt(i),.34*Jt(i*.5))}const o=new Ht(Array.from({length:105},(i,r)=>a(r*ei/20)));s.put(e,s.brass,new et(o,142,.108,8)),s.put(e,s.gold,new et(o,142,.027,5),0,0,.104);for(let i=0;i<31;i++){const r=i*.32,n=a(r),l=a(r+la),h=n.clone().lerp(l,.52).add(new O(-Jt(r),Zt(r),.34).multiplyScalar(.69*Math.exp(-.16*r)));s.put(e,s.brass,new et(new fi(n,h,l),6,.038,5))}s.ball(e,s.gold,.21,0,4.2,0),Mr(s,e,t)}function _c(s,t,e,a){const o=new W,i=[];for(const[d,p,f,m]of e)i.push([d,p,f+.31,m*.91],[d+Math.sign(d)*4,p+3,f-.82,m*.63]),t&&Math.abs(d)<Math.abs(p)&&i.push([Math.sign(d)*10,Math.sign(p)*10,f+.52,.74]);for(const[d,p,f,m]of a)i.push([d,p,f,m*1.52]);const r=s.shader(`${so}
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
     gradient=mat3(instanceMatrix)*normal;`+Sc,"alpha","varying vec3 gradient; varying float seed;");r.forceSinglePass=!0;const n=new G(1,1,66,13),{position:l,uv:h}=n.attributes;function c(d,p){const f=2.55*(d-.5),m=Zt(d*la*11),u=.21+p*(4.68+.21*m+.44*Jt(18*d)+.36*Zt(f*3));return[u*Jt(f)*.78,.23+u*Zt(f),-.66+p*(.44*m+.67*Jt(f*5))]}for(let d=0;d<l.count;d++){const[p,f,m]=c(h.getX(d),h.getY(d));l.setXYZ(d,p,f,m)}n.computeVertexNormals(),s.put(o,r,n);for(let d=0;d<=11;d++){const p=d/11,[f,m,u]=c(p,1);s.put(o,s.gold,new Ka(.081),f,m,u),s.put(o,r,new et(new Ht([0,.3,.6,.81,1].map(g=>new O(...c(p+.025*Jt(8*g+d)*(1-g),g)))),9,.056,5))}for(let d=0;d<3;d++){const p=s.group(o,(d-1)*1.58,0,1.31+.46*Zt(d));p.rotation.z=(1-d)*.37,p.scale.setScalar([.78,1,.59][d]);const f=s.spin(p,r,0,0,0,[[.6,0],[.26,.46],[.28,1.2],[.54,1.81],[1.04,2.14],[1.09,2.44],[.91,2.51]],40),m=f.geometry.attributes.position;for(let u=0;u<m.count;u++){const g=m.getY(u),v=Zt(10*la*f.geometry.attributes.uv.getX(u))*g*.064;m.setXYZ(u,m.getX(u)*(1+v),g+v,m.getZ(u)*(1+v))}f.geometry.computeVertexNormals(),s.ball(p,s.gold,.3,0,2.19,0);for(let u=0;u<10;u++)s.put(p,s.gold,new Ka(.052),1.06*Jt(u*la/10),2.68,1.06*Zt(u*la/10))}Mr(s,o,i)}function Cc(s,t){const e=s.shader(`${so}
    float stripe=n(vec2(v.x*23.+t*.046,v.y*.56));
    float soft=sin(3.14159*v.x)*sin(3.14159*v.y);
    vec3 light=mix(vec3(.31,.44,1.),vec3(.16,.91,1.),heat);
    gl_FragColor=vec4(light,soft*soft*(.064+.36*stripe*stripe)*exp(-dist*.022));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    p=centre+side/max(.001,length(side))*p.x*(6.-4.*v.y);
    p.y=26.*v.y;
    p.x-=sign(centre.x)*3.4*v.y;`,"add");e.forceSinglePass=!0;const a=s.shader(`${so}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");a.side=Qe;for(const o of[e,a]){const i=o===e?1:48,r=new _e(new G(1,1),o,t.length*i);t.forEach(([n,l],h)=>{for(let c=0;c<i;c++){const d=.09+.29*s.rand()**3,p=c%2?1.64:-1.64;r.setMatrixAt(h*i+c,new Xe().makeScale(d,d,d).setPosition(n+(i===1?0:p+.67*s.rand()),0,l+(i===1?0:2+s.rand())))}}),r.frustumCulled=!1,s.root.add(r)}}const{PI:ca,sin:Cs,cos:Xa}=Math,kr=2*ca,ya=[-1,1],rt=O,Tc="p=(instanceMatrix*vec4(p,1.)).xyz;",xo=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.48,.73,1.),vec3(1.,.51,.135),heat);
  vec3 pearl=mix(vec3(.76,.93,1.),vec3(1.,.81,.58),heat);`,Ac=`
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
  c+=pearl*(1.26*exp(-limb*419.)+hoop*step(.0,dot(d,axis))*max(step(orbit.y,0.),step(.105,r)));`;function Ic(s,t){if(s!=="amber_sakura_observatory")return;const e=new L,a={color:12941696,density:.017,background:592161,sunPosition:[-3,8,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${xo}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${Ac}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.116,y)),1.);`;function i(r){const n=[];for(const f of ya)if(t)for(const m of ya)n.push([f*14,m*21,f>0?ca:0],[f*21,m*14,m*ca/2]);else for(let m=0;m<5;m++){const u=40-m*12+(r.stairs?1.55*Cs(m*ca/2):0);n.push([f*(m===2&&r.stairs?17.6:14),u,f>0?ca:0])}zc(r,n),Ec(r,t);const l=new L,h=new L,c=new L,p=[[e,2637428,a.color],[l,12310783,16760204],[h,11322623,16370655],[c,3357035,12407648],[r.stone.color,7769262,7357005],[r.basalt.color,2306905,4334901],[r.brass.color,12244991,14850636],[r.brass.emissive,1320779,4856067],[r.gold.color,11526143,16759133],[a.waterTint,11853055,16766409],[a.waterGlow,726326,2952227]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=se.smoothstep(f,.28,.9);for(const[u,g,v]of p)u.lerpColors(g,v,m);r.gold.color.multiplyScalar(2.6),a.sunColor=l.getHex(),a.hemiSky=h.getHex(),a.hemiGround=c.getHex(),a.sunIntensity=1.74+m*.66,a.hemiIntensity=1.14}}return{sky:o,fog:a,haze:e,build:i}}function si(s,t,e,a){const o=new _e(t,e,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,s.root.add(o)}function zc(s,t){const e=s.shader(`${xo}
    vec3 face=gradient/max(.001,length(gradient));
    float grain=n(vec2(v.x*31.,v.y*6.))+.38*n(v*67.);
    float snow=smoothstep(.08,.54,face.y+.32*(grain-.6))*(1.-heat);
    vec3 wood=vec3(.022,.008,.016)*(.38+grain)+gilt*.12*max(0.,face.y);
    vec3 c=mix(wood,pearl*(.29+grain*.48),snow);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00036)),1.);`,"gradient=normal;","solid","varying vec3 gradient;"),a=new W,o=[],i=[],r=[];for(const[n,l,h]of t){let c=function(g,v,...b){const y=new Ht(b),x=new et(y,b.length*3,1,8),{position:w,uv:S}=x.attributes,k=new rt;for(let M=0;M<w.count;M++){const T=S.getX(M),P=y.getPointAt(T),A=v+(g-v)*(1-T)**1.4;k.fromBufferAttribute(w,M).sub(P).multiplyScalar(A*(1+.11*Cs(S.getY(M)*19+T*5))).add(P),w.setXYZ(M,k.x,k.y,k.z)}x.computeVertexNormals(),s.put(d,e,x)};const d=s.group(a,n,0,l,h),p=s.rand()*1.7;d.updateMatrix();for(let g=0;g<7;g++){const v=g*kr/7,b=Xa(v),y=Cs(v);c(.66,.09,new rt(.45*b,1.52,.47*y),new rt(1.44*b,.51,1.46*y),new rt(3*b,-.31,3*y))}const f=new rt(-.59,3.8,.26),m=new rt(2.32,6.65+p,-.47),u=new rt(4.96,7.23+p,.21);c(1.61,.12,new rt(0,-.52,0),new rt(.39,1.71,-.1),f,new rt(.08,5.51,.17),m,u,new rt(6,9.05+p,0)),r.push(u.clone().applyMatrix4(d.matrix));for(let g=0;g<9;g++){const v=g*2.4,b=g<4?f:g<7?m:u,y=new rt(g>=7?5.9:1+4.92*Xa(v),6.32+g*.52+p,4.41*Cs(v)+s.rand()-.5),x=b.clone().lerp(y,.58).add(new rt(-.67,.88,s.rand()-.48));c(g<4?.53:.29,.054,b,x,y);for(const w of ya){const S=y.clone().add(new rt(-1.32*s.rand(),w*.84,w*(1+s.rand())));c(.15,.021,x,y.clone().lerp(S,.5),S),S.applyMatrix4(d.matrix);const k=1.43+.81*s.rand();o.push(new Xe().makeScale(k,.56*k,k).setPosition(S));for(let M=0;M<72;M++){const T=s.rand()*2-1,P=k*Math.sqrt(1-T*T),A=M*2.4,$=.16+.39*s.rand();i.push(new Xe().makeScale($,$,$).setPosition(S.x+P*Xa(A),S.y+T*k*.56,S.z+P*Cs(A)))}}}}s.batch(a),s.root.add(a),Lc(s,o,i),Dc(s,r)}function Lc(s,t,e){const a=`${xo}
    vec3 blush=mix(vec3(.32,.68,1.),vec3(1.,.092,.235),heat);
    vec3 ivory=mix(vec3(.84,.97,1.),vec3(1.,.72,.59),heat);`,o=s.shader(`${a}
    float grain=n(p.xz*4.8+p.y*2.);
    float lit=clamp(.27+.5*height+.5*grain,.0,1.);
    vec3 c=mix(blush*.36,ivory*1.25,lit*lit);
    gl_FragColor=vec4(mix(haze,c,exp(-.00046*dist*dist)),.54+.43*grain);`,"height=p.y;p*=.91+.08*sin(p.x*11.+p.z*8.);"+Tc,"alpha","varying float height;");o.side=Qe,si(s,new Ka(1,2),o,t);const i=s.shader(`${a}
    vec2 q=v*2.-1.;
    float r=length(q), a=bearingAngle(q)+seed*6.28;
    float lobe=mix(.56+.36*cos(6.*a),.73+.19*cos(5.*a),heat);
    float edge=1.-smoothstep(lobe-.12,lobe+.07,r);
    vec3 c=mix(blush,ivory,.62*seed+.38*r)+pearl*exp(-r*9.);
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),edge*.88);`,`
    seed=fract(float(gl_InstanceID)*.61803);
    p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float seed;");i.side=Qe,si(s,new G,i,e)}function Dc(s,t){const e=new W;s.wire(e,s.brass,.028,[0,1.58,0],[0,3.54,0]),s.ring(e,s.brass,1.62,.092),s.ring(e,s.gold,1.51,.021),s.ring(e,s.brass,1.44,.064).rotation.y=1.13,s.ring(e,s.gold,1.38,.023).rotation.x=.93,s.ring(e,s.brass,1.21,.045).rotation.set(1.34,.04,-.54,"ZXY"),s.spin(e,s.brass,0,0,0,[[0,-2.14],[.16,-1.72],[.037,-1.49],[.037,1.52],[.18,1.69],[0,2.1]],12);for(let a=0;a<48;a++){const o=a*kr/48;s.put(e,s.gold,new Q(.032,a%4?.086:.24,.049),1.46*Cs(o),1.46*Xa(o),0).rotation.z=-o}s.ball(e,s.gold,.26,0,0,0),s.ball(e,s.gold,.12,0,-2.11,0),s.repeat(s,e,t.length,(a,o,i)=>{a.position.copy(t[o]),a.position.y-=3.52,a.rotation.y=.85*o+i*.086+.16*Cs(.26*i+o)})}function Ec(s,t){const e=s.shader(`${xo}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float fade;");e.side=Qe;const a=Array.from({length:1152},(o,i)=>{const r=t?ya[i%2]*(8+22*s.rand()):58*s.rand()-10,n=s.stairs&&Math.abs(r-16)<7?11:7.3,l=ya[(i>>1)%2]*(n+(t?21:10)*s.rand()),h=.085+.15*s.rand();return new Xe().makeScale(h,h,h).setPosition(l,0,r)});si(s,new G,e,a)}const{PI:xt,sin:Qt,cos:Ts}=Math,Rc=xt*2,gs=[-1,1],ai="p=(instanceMatrix*vec4(p,1.)).xyz;",ba=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.44,.76,1.),vec3(1.,.60,.18),heat);
  vec3 pearl=mix(vec3(.78,.94,1.),vec3(1.,.88,.66),heat);`,Pr=`
  vec2 grid=dome*145., cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell-7.),hash(cell+42.));
  float starlight=smoothstep(.86,1.,hash(cell))*exp(-dot(delta,delta)*83.);`,_r=`
  vec3 axes[3]=vec3[3](normalize(vec3(-.19+.078*sin(t*.11),.245+.065*cos(t*.13),-1.)),
    normalize(vec3(.199+.083*cos(t*.091),.236+.073*sin(t*.14),-1.)),
    normalize(vec3(.037+.12*sin(t*.079),.413+.05*cos(t*.09),-1.)));
  vec3 light[3]=vec3[3](mix(pearl,gilt,.53),mix(vec3(.28,.69,1.),vec3(1.,.069,.012),heat),vec3(.073,.29,1.));`,Fc=`${Pr}${_r}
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
  c+=pearl*sum*sum*.038;`,$c=`
  float rho=length(d.xz);
  float turn=bearingAngle(d.xz)/6.283185307;
  float pixel=length(fwidth(d.xz))*.159155/max(.001,rho);`,qc=`${Pr}${$c}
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
  c+=gilt*exp(-iris*54.)*(.6+.38*cos(turn*150.79645+t*.46))*smoothstep(.04,.1,rho);`,ji={trisol_syzygy_plain:{body:Fc,sculpt:Hc,fogHex:8734562,warmSun:16764830,warmWater:16045764,warmGlow:1970468},sophon_sky_lattice:{body:qc,sculpt:Gc,fogHex:2374504,warmSun:11855103,warmWater:10935551,warmGlow:662582}};function Bc(s,t){if(!Object.hasOwn(ji,s))return;const{body:e,sculpt:a,fogHex:o,warmSun:i,warmWater:r,warmGlow:n}=ji[s],l=new L,h={color:o,density:.013,background:461336,sunPosition:[2,9,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},c=`${ba}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${e}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.071,y)),1.);`;function d(p){const f=[];for(const x of gs)if(t)for(const w of gs)f.push([x*14,w*24,Math.atan2(-x*.83,-w)],[x*24,w*14,Math.atan2(-x,-w*.83)]);else for(let w=0;w<5;w++){const S=w===2&&p.stairs?19:w===4?18:14.8;f.push([x*S,43-14*w,-x*.94])}const m=f.map(([x,w,S])=>new Xe().makeRotationY(S).setPosition(x,0,w));a(p,m);const u=new L,g=new L,v=new L,y=[[l,2111072,o],[u,12115199,i],[g,11060991,12636920],[v,2503768,4338260],[p.stone.color,7111332,4213346],[p.basalt.color,1911624,1580078],[p.brass.color,11720959,15246420],[p.brass.emissive,1189960,4988166],[p.gold.color,11067647,16760418],[h.waterTint,10409215,r],[h.waterGlow,529454,n]].map(([x,w,S])=>[x,new L(w),new L(S)]);return x=>{const w=se.smoothstep(x,.28,.9);for(const[S,k,M]of y)S.lerpColors(k,M,w);p.gold.color.multiplyScalar(2.6),h.sunColor=u.getHex(),h.hemiSky=g.getHex(),h.hemiGround=v.getHex(),h.sunIntensity=2.3+w*.82,h.hemiIntensity=1.15}}return{sky:c,fog:h,haze:l,build:d}}function Cr(s,t,e,a){const o=new _e(t,e,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,s.root.add(o)}function Oc(s,t,e){s.batch(t);for(const a of t.children)a instanceof U&&Cr(s,a.geometry,a.material,e)}function ao(s,t,e,a){s.repeat(s,t,e.length,(o,i,r)=>{o.matrixAutoUpdate=!1,a(o,i,r),o.updateMatrix(),o.matrix.premultiply(e[i])})}function Wc(s,t,e){const o=s.shader(`${ba}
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
    p=(instanceMatrix*vec4(stream,1.)).xyz+transpose(mat3(viewMatrix))*p*(.55+seed);`,"add","varying float fade,seed;"),i=.26;Cr(s,new G(i,i),o,Array.from({length:t.length*25},(r,n)=>t[n%t.length]))}function Hc(s,t){const e=new W;for(const l of gs){for(const h of gs)s.bevel(e,s.basalt,.85,11.6,.72,h*4,5.7,l,.12),s.bevel(e,s.brass,.13,11.5,.1,h*3.8,5.75,l+.38),s.bevel(e,s.stone,1.38,1.6,1.35,h*4,.7,l,.13);s.ring(e,s.basalt,4,.41,0,11.5,l,xt),s.ring(e,s.brass,3.66,.08,0,11.5,l+.23,xt),s.ring(e,s.gold,4.07,.037,0,11.5,l+.41,xt)}s.put(e,s.brass,new j(.42,.42,3.5,24),0,15.3).rotation.x=xt/2,s.ring(e,s.brass,1.4,.11,0,15.3,1.45),s.ring(e,s.gold,1.05,.044,0,15.3,1.45),s.ring(e,s.brass,1.23,.063,0,15.3,1.45).rotation.x=.94;for(let l=-8;l<=8;l++){const h=l*.036;s.bevel(e,s.brass,.067,l%4===0?.73:.36,.1,11.58*Qt(h),15.3-11.58*Ts(h),-.08).rotation.z=h}for(const l of[11.4,11.76])s.ring(e,s.gold,l,.028,0,15.3,0,.61).rotation.z=-xt/2-.305;Oc(s,e,t);const a=new W;for(const l of gs)s.bevel(a,s.brass,.08,11,.08,.14*l,-5.5,0);s.spin(a,s.brass,0,-11.55,0,[[0,-1.32],[.36,-.72],[.93,-.25],[.97,.1],[.55,.61],[.22,1],[0,1.02]],32),s.ring(a,s.gold,1.01,.04,0,-11.56).rotation.x=xt/2,s.ring(a,s.brass,1.36,.057,0,-11.55),s.ring(a,s.brass,1.18,.042,0,-11.55).rotation.y=.76,ao(s,a,t,(l,h,c)=>{l.position.set(0,15.3,0),l.rotation.set(0,0,.186*Qt(c*(.68+.037*h)+h*1.4))});const o=s.shader(`${ba}${_r}
    vec3 eye=normalize(cameraPosition-p), N=normalize(grad), R=reflect(-eye,N);
    float rim=pow(1.-clamp(abs(dot(N,eye)),0.,1.),2.7);
    vec3 c=mix(vec3(.013,.021,.063),vec3(.42,.65,.95),smoothstep(.0,.68,R.y));
    c+=pearl*(exp(-abs(R.y)*31.)+rim*.88)+gilt*.32*exp(-abs(R.y+.17)*16.);
    for(int j=0;j<3;j++){
      float r=length(R-axes[j]);
      c+=light[j]*(4.*exp(-r*r*166.)+.74*exp(-r*5.));
    }
    gl_FragColor=vec4(mix(haze,c,exp(-.00016*dist*dist)),1.);`,"grad=mat3(instanceMatrix)*normal;"+ai,"solid","varying vec3 grad;"),i=new W,r=Array.from({length:25},(l,h)=>{const c=xt*h/24;return[Qt(c)*(.63+.32*Ts(c)),-1.52*Ts(c)]});s.spin(i,o,0,0,0,r,32).rotation.z=xt/2;const n=s.shader(`${ba}
    gl_FragColor=vec4(pearl,pow(1.-v.x,2.)*.85*exp(-dist*.026));`,ai);s.ring(i,n,2.1,.054,0,0,-2.1,2.45).rotation.set(-xt/2,0,-xt/2),ao(s,i,t,(l,h,c)=>{const d=c*.31+h*2.39;l.position.set(2.1*Ts(d),6.4+.68*Qt(c*.47+h),4.3+2.1*Qt(d)),l.rotation.set(0,xt/2-d,0)})}function Gc(s,t){const e=new W,a=s.shader(`${ba}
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
    gl_FragColor=vec4(c,clamp(.27+rim+trace,.0,.94)*exp(-.00018*dist*dist));`,"grad=mat3(instanceMatrix)*normal;"+ai,"alpha","varying vec3 grad;");s.bevel(e,a,5,16,.34,0,9,0,.13);for(const o of gs){s.bevel(e,s.basalt,.38,16.9,.61,o*2.56,9,0,.09),s.bevel(e,s.brass,.073,16.6,.1,o*2.5,9,.31),s.bevel(e,s.basalt,5.3,.41,.62,0,9+o*8,0,.09),s.bevel(e,s.gold,4.76,.05,.08,0,9+o*7.9,.32);for(const i of gs)s.bevel(e,s.brass,.68,1.2,.73,o*2.53,9+i*7.59,0,.08)}ao(s,e,t,(o,i,r)=>{o.position.set(0,.35*Qt(i+r*.36),0),o.rotation.set(-.057,.12*Qt(i*2.4),.065*Ts(i))});for(const o of gs){const i=new W,r=2.14+o*.48;s.ring(i,s.brass,r,.087),s.ring(i,s.gold,r-.18,.032),s.ring(i,s.brass,r-.34,.052).rotation.y=.63;for(let n=0;n<12;n++){const l=Rc*n/12;s.bevel(i,s.gold,.06,n%3===0?.37:.16,.1,-r*Qt(l),r*Ts(l),0).rotation.z=l}o<0&&s.put(i,s.gold,new ot(.58)),ao(s,i,t,(n,l,h)=>{n.position.set(0,8.35+.47*Qt(l+h*.36),3.7),n.rotation.set(.55*o+.27*Ts(h*.27+l),o*h*.31+l*.66,o*h*.16)})}Wc(s,t)}const{PI:_a,sin:oo,cos:Tr}=Math,Ar=_a*2,Xs=[-1,1],xa=Xe,Ca="p=(instanceMatrix*vec4(p,1.)).xyz;",Ds=`
  float heat=smoothstep(.28,.90,H);
  vec3 brass=mix(vec3(.48,.74,1.),vec3(1.,.47,.108),heat);
  vec3 silver=mix(vec3(.72,.91,1.),vec3(1.,.85,.61),heat);`,Uc=`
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
  c+=silver*exp(-y*11.)*(.36+1.7*exp(-abs(d.x-.24)*7.));`,Vc=`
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
  c+=y*(silver*4.*exp(-cut*448.)+prism*1.53*exp(-cut*53.)+.12*exp(-cut*8.));`;function Nc(s,t){const e=s==="brutalist_desert_cathedral";if(!e&&s!=="two_d_foil_horizon")return;const a=new L,o={color:e?15042894:4668285,background:526621,density:e?.016:.011,sunPosition:[7,8,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},i=`${Ds}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${e?Uc:Vc}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.078,y)),1.);`;function r(n){const l=[];for(const u of Xs)if(t)for(const g of Xs)l.push([u*13,g*24,Math.atan2(-u,-g*.76)],[u*24,g*13,Math.atan2(-u*.76,-g)]);else for(let g=0;g<5;g++){const v=g===2&&n.stairs?18:g===4?19:14;l.push([u*v,43-g*14,-u*(_a/2-.53)])}const h=l.map(([u,g,v])=>new xa().makeRotationY(v).setPosition(u,0,g));e?jc(n,h):Zc(n,h);const c=new L,d=new L,p=new L,m=[[a,e?9481153:1456484,o.color],[c,12772863,e?16760950:16768688],[d,13557487,e?16767916:11841267],[p,3229032,e?11881771:6894965],[n.stone.color,12241882,e?12416080:3355476],[n.basalt.color,3491683,e?4597555:1249574],[n.brass.color,11919359,16166484],[n.brass.emissive,858930,4200196],[n.gold.color,12318463,16757336],[o.waterTint,13033215,e?16766373:14734591],[o.waterGlow,397354,e?3477252:722467]].map(([u,g,v])=>[u,new L(g),new L(v)]);return u=>{const g=se.smoothstep(u,.28,.9);for(const[v,b,y]of m)v.lerpColors(b,y,g);n.gold.color.multiplyScalar(2.4),o.sunColor=c.getHex(),o.hemiSky=d.getHex(),o.hemiGround=p.getHex(),o.sunIntensity=2.3+g*.8,o.hemiIntensity=1.21}}return{sky:i,fog:o,haze:a,build:r}}function Gs(s,t,e,a){const o=new _e(t,e,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,s.root.add(o)}function Ir(s,t,e){s.batch(t);for(const a of t.children)a instanceof U&&Gs(s,a.geometry,a.material,e)}function jc(s,t){const e=new W,a=[],{stone:o,basalt:i,brass:r,gold:n}=s;for(const l of Xs){for(const[c,d,p,f,m]of[[i,3.35,2.38,26,3.58],[o,3.66,1.52,24,4.03],[r,3.47,.09,21.8,4.15]]){const u=new vs;u.moveTo(l*d,-.4),u.lineTo(l*d,9),u.quadraticCurveTo(l*d,14.7,0,18.3),u.lineTo(0,f-2.1),u.lineTo(l*1.45,f),u.lineTo(l*(d+p),10),u.lineTo(l*(d+p),-.4),u.closePath(),s.put(e,c,new ys(u,{depth:m,bevelThickness:.045,bevelSize:.035,bevelSegments:1,curveSegments:12}),0,0,-m/2)}const h=new vs;h.moveTo(-6,-.4),h.lineTo(-5.3,10),h.lineTo(-1.6,21.5),h.lineTo(-1,15),h.quadraticCurveTo(-4.6,10,-4.55,-.4),s.put(e,o,new ys(h,{depth:.91,bevelEnabled:!1}),l*3.13+.455,0,0).rotation.y=-_a/2;for(let c=0;c<5;c++){const d=l*(2.83+c*.52),p=22.8-c*1.93,f=-2.69;s.put(e,i,new j(.23,.26,p,10),d,p/2,f),s.put(e,r,new j(.25,.25,.19,10),d,p-.14,f),s.put(e,n,new j(.247,.247,.07,10),d,p-.57,f),s.put(e,r,new Q(.046,p-.92,.04),d,p/2-.46,f+.24)}for(let c=0;c<5;c++){const d=7.6-c*.68,p=l*(3.52+c*.48);s.bevel(e,i,.34,d,1.3,p,d/2,1.96),s.bevel(e,r,.085,d-.15,.19,p,d/2,2.64)}for(let c=0;c<3;c++)s.bevel(e,i,.48,4.6+c,.42,l*(.42+.69*c),17.8-.84*c,2.04).rotation.z=-l*.18,s.bevel(e,n,.055,4+c,.08,l*(.42+.69*c),17.8-.84*c,2.27).rotation.z=-l*.18;s.bevel(e,r,1.8,.56,1.49,l*4.43,10.48,2.37),s.bevel(e,n,1.49,.098,.28,l*4.43,10.22,3.09);for(const c of t)a.push(c.clone().multiply(new xa().makeTranslation(l*4.43,5.13,3.17)))}s.bevel(e,r,.26,9.3,.35,0,13.9,1);for(const[l,h,c]of[[r,3.32,.206],[i,3.08,.15],[n,3.03,.044]])s.ring(e,l,h,c,0,9.3,1);for(let l=0;l<72;l++){const h=l*Ar/72;s.put(e,l%6?r:n,new Q(.044,l%6?.17:.36,.09),3.28*oo(h),9.3+3.28*Tr(h),1.207).rotation.z=-h}Ir(s,e,t),Yc(s,t),Xc(s,a)}function Yc(s,t){const e=new W,a=s.shader(`${Ds}
    vec3 eye=normalize(cameraPosition-p);
    float shine=abs(dot(eye,normalize(facet)));
    float streak=n(vec2(v.x*8.,v.y*184.));
    float spec=exp(-abs(shine-.73)*17.)+.36*pow(shine,14.);
    vec3 c=brass*(.055+shine*shine*.46+streak*.14)+silver*spec*.85;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"facet=mat3(instanceMatrix)*normal;"+Ca,"solid","varying vec3 facet;");for(let r=0;r<18;r++){const n=new vs;n.moveTo(.04,.44),n.quadraticCurveTo(-.52,1.8,.12,2.92),n.lineTo(1,2.71),n.quadraticCurveTo(.14,1.8,.18,.44),s.put(e,a,new ys(n,{depth:.058,bevelEnabled:!1,curveSegments:5})).rotation.set(0,.64,r*Ar/18,"ZXY")}s.ring(e,s.brass,1.12,.048,0,0,.19),s.spin(e,s.brass,0,0,0,[[0,-.52],[.56,-.1],[.51,.39],[.21,.86],[0,1]],24).rotation.x=_a/2,s.ring(e,s.gold,.43,.036,0,0,.54);const o=t.map(r=>r.clone().multiply(new xa().makeTranslation(0,9.3,1))),i=new xa;s.repeat(s,e,t.length,(r,n,l)=>{r.matrixAutoUpdate=!1,r.matrix.multiplyMatrices(o[n],i.makeRotationZ(n+l*(.082+.034*oo(n))))})}function Xc(s,t){const e=s.shader(`${Ds}
    float x=v.x+.009*sin(p.y*2.+t+seed)+.015*(1.-v.y)*sin(p.y*3.+t*2.);
    float fall=sqrt(1.02-v.y)*17.-t*3.1;
    float stream=n(vec2(x*19.+seed,fall*.41))+.52*n(vec2(x*93.,fall*2.7));
    float glint=smoothstep(.72,.93,n(vec2(x*201.,fall*21.)));
    float fade=smoothstep(0.,.16,min(x,1.-x))*smoothstep(0.,.12,v.y);
    vec3 c=brass*(.67+stream)+silver*(glint+stream*stream*.77);
    gl_FragColor=vec4(c,fade*stream*exp(-dist*.014));`,"seed=float(gl_InstanceID)*4.3;"+Ca,"add","varying float seed;");Gs(s,new G(1.69,10.22),e,t);const a=s.shader(`${Ds}
    vec2 q=v*2.-1.;
    float dust=n(q*3.+vec2(seed,-t*.32))+.47*n(q*7.+t*.41);
    float density=exp(-dot(q,q)*4.9)*dust;
    gl_FragColor=vec4(brass+silver*.36,density*exp(-dist*.022));`,`
    seed=float(gl_InstanceID);
    vec3 centre=instanceMatrix[3].xyz;
    vec2 side=vec2(centre.z-cameraPosition.z,cameraPosition.x-centre.x);
    p.xz=side*p.x/max(.001,length(side));
    p+=centre;
    p.y-=4.6;`,"add","varying float seed;");Gs(s,new G(5.1,3.8),a,t);const o=s.shader(`${Ds}
    float spot=exp(-dot(v-.5,v-.5)*18.);
    gl_FragColor=vec4(silver*1.9,spot*fade*exp(-dist*.023));`,`
    float id=float(gl_InstanceID);
    float age=fract(id*.618+t*(.24+.09*sin(id)));
    fade=sin(age*3.14159);
    float x=sin(id*4.32)*(.64+age*1.3);
    vec3 drop=vec3(x,-5.+age*(1.-age)*(4.+3.*cos(id)),age*.51);
    p=(instanceMatrix*vec4(drop,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add","varying float fade;");Gs(s,new G(.112,.112),o,t.flatMap(i=>Array(84).fill(i)))}function Zc(s,t){const e=new W,a=s.shader(`${Ds}
    vec3 ray=reflect(normalize(p-cameraPosition),normalize(face));
    float gleam=abs(ray.y-.16-.39*ray.x*ray.x);
    float seam=abs(fract(p.y*1.13)-.5);
    float strut=abs(sin((ray.x-ray.z)*14.));
    vec3 c=vec3(.007,.009,.023)+vec3(.084,.15,.41)*exp(-gleam*6.);
    c+=silver*(.46*exp(-gleam*59.)+.12*exp(-strut*6.));
    c+=brass*.4*exp(-seam*41.);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00013)),1.);`,"face=mat3(instanceMatrix)*normal;"+Ca,"solid","varying vec3 face;");s.bevel(e,s.basalt,6.6,1.1,5.9,0,.26,0,.14),s.bevel(e,s.brass,6.28,.13,5.58,0,.85,0),s.bevel(e,a,5,6.2,3,0,3,-.88,.17);for(const o of Xs){s.bevel(e,a,1.52,6.4,4.9,1.95*o,3.16,0,.14),s.bevel(e,s.brass,.18,6.24,5,1.28*o,3.24,0),s.bevel(e,s.gold,.046,5.9,.05,1.28*o,3.25,2.52);for(let i=0;i<5;i++){const r=4.8-.56*i;s.bevel(e,s.brass,.11,r,.31,o*(1.59+i*.21),r/2+.92,2.46)}}s.bevel(e,s.gold,.083,5.58,.16,0,3.41,1.61),s.ring(e,s.brass,1.37,.104,0,3.92,1.79),s.ring(e,s.gold,1.11,.031,0,3.92,1.8),s.ball(e,a,.83,0,3.92,1.8);for(let o=0;o<5;o++){const i=s.group(e,0,6.55+.45*o+.053*o*o,0,o*o*.021);s.bevel(i,a,5.43,.39-o*.05,5.04,0,0,0),s.bevel(i,s.brass,5.47,.046,5.08,0,.19-o*.025,0)}Ir(s,e,t),Kc(s,t),Jc(s,t)}const zr=`${Ds}
  vec3 eye=normalize(cameraPosition-p);
  float incidence=abs(dot(eye,normalize(face)));
  vec3 film=.54+.45*cos(vec3(.29,2.46,4.41)+incidence*8.+v.x*1.6+seed);
  film=mix(vec3(.16,.41,.76)+film*.29,film,heat);`;function Kc(s,t){const e=s.shader(`${zr}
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
    ${Ca}`,"alpha","varying vec3 face; varying float seed;");e.forceSinglePass=!0,Gs(s,new G(5.43,5.04),e,t.flatMap(a=>Array(13).fill(a)))}function Jc(s,t){const e=new W;for(const r of Xs){s.put(e,s.brass,new Q(.089,4,.09),r*2,0,0),s.put(e,s.brass,new Q(4,.086,.09),0,r*2,0),s.put(e,s.gold,new Q(.032,5.65,.032)).rotation.z=r*_a/4;for(const n of Xs)s.put(e,s.gold,new Q(.18,.18,.18),r*2,n*2,0)}const a=new xa;s.repeat(s,e,t.length*3,(r,n,l)=>{const h=n%3,c=n*2.4+l*.097;r.position.set(3.9*Tr(c),7.3+4.9*h+.5*oo(c*2),3.9*oo(c)),r.rotation.set(.44+h*.32,-c,.74+h*.62,"YXZ"),r.scale.setScalar(.54+h*.16),a.compose(r.position,r.quaternion,r.scale),r.matrixAutoUpdate=!1,r.matrix.multiplyMatrices(t[Math.floor(n/3)],a)});const o=s.shader(`${zr}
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
    ${Ca}`,"add","varying vec3 face; varying float seed,fade;"),i=new we;i.setAttribute("position",new Ue([-.17,0,0,.17,0,0,0,.85,0],3)),i.setAttribute("uv",new Ue([0,0,1,0,.5,1],2)),Gs(s,i,o,t.flatMap(r=>Array(65).fill(r)))}const{PI:As,cos:Qc,sin:e0}=Math,ua=[-1,1],ki=Xe,io="p=(instanceMatrix*vec4(p,1.)).xyz;",wa=`
  float heat=smoothstep(.28,.90,H);
  vec3 pearl=mix(vec3(.64,.86,1.),vec3(1.,.84,.57),heat);
  vec3 fire=mix(vec3(.11,.38,1.),vec3(1.,.34,.056),heat);`,t0=`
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
  c+=light*(.17+.39*bank+shaft)*exp(-y*16.);`,s0=`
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
  c+=haze*exp(-y*15.)*(.56+.51*n(vec2(d.x*11.+d.z*5.,y*84.)))*smoothstep(0.,.04,edge);`;function a0(s,t){const e=s==="acoustic_monolith_fog";if(!e&&s!=="gargantua_tidal_pier")return;const a=new L,o={color:e?12170928:9525059,density:e?.019:.011,background:725025,sunPosition:[-4,8,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},i=`${wa}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    ${e?t0:s0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.052,y)),1.);`;function r(n){e?o0(n,t):r0(n,t);const l=new L,h=new L,c=new L,p=[[a,e?9678790:3753845,o.color],[l,12839935,e?16768932:16755549],[h,11913711,e?14471101:16762257],[c,2635872,e?6908279:4532793],[n.stone.color,9743040,e?9668470:7688253],[n.basalt.color,1911881,e?3552058:2235174],[n.brass.color,11853055,15313239],[n.brass.emissive,794169,5514500],[n.gold.color,10675455,16760417],[o.waterTint,e?11852012:12901631,e?12109778:16768692],[o.waterGlow,e?1650497:660020,e?2437954:3152164]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=se.smoothstep(f,.28,.9);for(const[u,g,v]of p)u.lerpColors(g,v,m);n.gold.color.multiplyScalar(2.6),o.sunColor=l.getHex(),o.hemiSky=h.getHex(),o.hemiGround=c.getHex(),o.sunIntensity=2.45+m*.58,o.hemiIntensity=1.27}}return{sky:i,fog:o,haze:a,build:r}}function Fs(s,t,e,a){const o=new _e(t,e,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,s.root.add(o)}function oi(s,t,e){s.batch(t);for(const a of t.children)a instanceof U&&Fs(s,a.geometry,a.material,e)}function Ct(s,t,e){return new ki().makeRotationY(e).setPosition(s,0,t)}function o0(s,t){const e=[],a=[];for(const c of ua)if(t)for(let d=0;d<4;d++){const p=new ki().makeRotationY(d*As/2);e.push(p.clone().multiply(Ct(c*9.24,-36,-c*.44))),c>0&&e.push(p.clone().multiply(Ct(20,-20,-As/4))),a.push(p.multiply(Ct(c*13.6,-24,-c*.5)))}else{for(const[d,p]of[[13,44],[15.8,27],[10.5,-1],[20,-24]])e.push(Ct(c*d,p,-c*.76));a.push(Ct(c*14,15,-c*.66),Ct(c*13,39,-c*1.37))}const o=new Se(1,64,56),i=o.attributes.position,r=c=>Math.sign(c)*Math.pow(Math.abs(c),.49);for(let c=0;c<i.count;c++){const d=i.getX(c),p=i.getY(c),f=i.getZ(c),m=r(d)*(2.68+.46*p),u=r(p);i.setXYZ(c,m+.67*(1-u*u),12.8*(1+u)+1.2,r(f)*1.24+.17*m*m+.62*u)}o.computeVertexNormals();const n=s.shader(`${wa}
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
    ${io}`,"solid","varying vec3 face;");Fs(s,o,n,e);const l=s.shader(`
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
    ${io}`,"alpha","varying float seed;");l.forceSinglePass=!0,Fs(s,new G(6.7,4),l,e),i0(s,a);const h=new W;for(const c of ua){s.ring(h,s.brass,1.3,.043,0,2.04,c*.078),s.ring(h,s.gold,1.23,.014,0,2.04,c*.078);for(let d=1;d<4;d++){const p=c*(1.22+.29*d),f=3.1-d*.62;s.spin(h,s.brass,p,2.38-f*.5,0,[[.079,0],[.062,.16],[.057,f],[.03,f+.18],[0,f+.2]],12),s.ring(h,s.gold,.067,.013,p,2.51-f*.5,0).rotation.x=As/2}}s.spin(h,s.brass,0,1.48,0,[[0,0],[.132,.29],[.024,.57],[.019,2.75],[0,2.76]],16),s.ball(h,s.gold,.09,0,1.76,.11),oi(s,h,a)}function i0(s,t){const e=s.shader(`${wa}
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
    ${io}`,"alpha","varying float seed;");e.forceSinglePass=!0,Fs(s,new G(12,12),e,t);const a=s.shader(`
    float spot=1.-smoothstep(.23,.49,length(v-.5));
    gl_FragColor=vec4(.004,.006,.012,spot*fade*exp(-dist*.012));`,`
    float id=float(gl_InstanceID), seed=floor(id/172.)*1.71;
    float age=fract(id*.387+t*(.034+.016*sin(id)));
    fade=sin(age*3.14159);
    float a=id*2.4+.12*age;
    float r=3.59+age*(1.32*sin(id*3.12)+.41);
    vec3 loc=vec3(cos(a)*r,8.7+.23*sin(t*.23+seed)+sin(a)*r+age*age*.77,.48*sin(id));
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.62+.49*sin(id*4.));`,"alpha","varying float fade;");a.forceSinglePass=!0,Fs(s,new G(.136,.136),a,t.flatMap(o=>Array(172).fill(o)))}function r0(s,t){const e=[],a=[];for(const n of ua)if(t)for(const l of ua)e.push(Ct(21*n,21*l,Math.atan2(-n,-l))),a.push(Ct(10*n,19*l,Math.atan2(-n,-l)),Ct(19*n,10*l,Math.atan2(-n,-l)));else{for(const l of[-10,19,48])e.push(Ct((s.stairs?17:15)*n,l,-n*As/2));for(const l of[-6,11,28,45])a.push(Ct(n*(l===11?11:9),l,-n*.81))}n0(s,e);const o=new W,i=s.group(o);i.rotation.z=-.194,s.bevel(i,s.basalt,.71,8.9,.61,0,4.27,0,.11),s.bevel(i,s.brass,.116,8.79,.65,-.22,4.26,0),s.bevel(i,s.gold,.034,8.26,.04,-.22,4.41,.331);for(const n of ua)s.bevel(i,s.brass,.074,2.4,.09,n*.24,9.12,0),s.bevel(i,s.gold,.046,.64,.058,n*.24,10.48,0);for(let n=0;n<11;n++)s.put(i,n%5?s.brass:s.gold,new Q(n%5?.21:.35,.038,.03),.088,6.51+n*.14,.308);s.ring(i,s.brass,.62,.067,0,9.53,0).rotation.y=.39,s.ring(i,s.gold,.47,.02,0,9.53,0).rotation.y=.39,s.ball(i,s.gold,.102,0,9.53,0),s.spin(o,s.basalt,0,0,0,[[1.34,-.21],[1.34,.44],[.74,1.05],[0,1.05]]),s.ring(o,s.gold,1.3,.048,0,.458,0).rotation.x=As/2,oi(s,o,a);const r=new W;for(const[n,l]of[[22,.17],[22.46,.17],[25,-.25]]){const h=s.group(r);h.rotation.set(As/2+.24,.06,l,"ZYX"),s.put(h,s.gold,new Pe(n,.037,5,160)),s.put(h,s.brass,new Pe(n+.15,.085,6,160));for(let c=0;c<60;c++){const d=c*As/30;s.put(h,s.gold,new Q(.061,c%5?.44:.97,.06),n*e0(d),n*Qc(d),0).rotation.z=-d}}oi(s,r,[new ki().makeTranslation(0,20,t?0:19)])}const Yi=`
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
  }`;function n0(s,t){const e=s.shader(`${wa}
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
    ${io}`,"alpha",Yi);e.forceSinglePass=!0,Fs(s,new G(29,15,192,42),e,t);const a=s.shader(`${wa}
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
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add",Yi+"varying float fade;");Fs(s,new G(.168,.226),a,t.flatMap(o=>Array(384).fill(o)))}const{PI:ha,cos:ds,sin:_t}=Math,Lr=[-1,1],ii=O,Dr=Xe,Er="p=(instanceMatrix*vec4(p,1.)).xyz;",wo=`
  float heat=smoothstep(.28,.90,H);
  vec3 pearl=mix(vec3(.74,.83,1.),vec3(1.,.84,.61),heat);`,Us=s=>`mix(vec3(.49,.53,.85)+.31*(.52+.48*cos((${s})+vec3(0.,2.13,4.24))),
  .068+pow(.52+.48*cos((${s})+vec3(0.,2.13,4.24)),vec3(2.)),heat)`,l0=`
  vec2 q=dome+vec2(.09,.64);
  float r=length(q), a=bearingAngle(q);
  float spiral=3.*a+11.*r-.13*t;
  vec2 uv=4.*q+.42*vec2(cos(spiral),sin(spiral))*smoothstep(0.,.29,r);
  uv+=.51*sin(uv.yx*2.1+t*.036)+.21*cos(uv*5.-t*.047);
  float curl=n(uv*1.7)+.33*n(uv*4.3);
  float path=15.*r+2.1*sin(uv.x*2.+curl)+3.*curl+.08*t;
  vec3 opal=${Us("path")};
  float wave=sin(uv.y*3.1+curl)+cos(uv.x*2.-curl);
  float lace=exp(-abs(wave)*13.)+.38*exp(-abs(wave-.16)*19.);
  vec3 deep=mix(vec3(.081,.077,.21),vec3(.043,.008,.102),heat);
  vec3 c=deep+opal*(.09+.35*curl*curl)+${Us("path+1.3")}*lace*.59;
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
    vec3 shell=${Us("11.*f+2.*sin(angle+i)+t*.11")};
    c=mix(c,deep+shell*.13,.56*(1.-smoothstep(.75,1.,f)));
    c+=shell*(exp(-edge*9.)*(.45+glint)+.66*exp(-lip*118.));
    c+=pearl*(1.+3.*glint)*exp(-edge*134.);
  }`;function c0(s,t){if(s!=="prismatic_shimmer_glade")return;const e=new L,a={color:15187410,density:.016,background:725025,sunPosition:[-6,9,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${wo}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${l0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.084,y)),1.);`;function i(r){const n=h0(t,r.stairs);d0(r,n),p0(r,n);const l=new L,h=new L,c=new L,p=[[e,12831468,a.color],[l,14020095,16765103],[h,11520762,15585791],[c,3160425,6706076],[r.stone.color,9742011,10980011],[r.basalt.color,2636115,4535129],[r.brass.color,13102079,15313239],[r.brass.emissive,794169,5514500],[r.gold.color,10675455,16755849],[a.waterTint,12836095,15785215],[a.waterGlow,1056576,3217993]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=se.smoothstep(f,.28,.9);for(const[u,g,v]of p)u.lerpColors(g,v,m);r.gold.color.multiplyScalar(2.6),a.sunColor=l.getHex(),a.hemiSky=h.getHex(),a.hemiGround=c.getHex(),a.sunIntensity=2.67,a.hemiIntensity=1.32}}return{sky:o,fog:a,haze:e,build:i}}function h0(s,t){const e=[];function a(o,i,r,n){e.push(new Dr().makeRotationY(r).scale(new ii(n,n,n)).setPosition(o,0,i))}for(const o of Lr)if(s)for(let i=0;i<4;i++){const r=i*ha/2;for(const[n,l,h]of[[12.4,-23,.96],[15.8,-44,1.42],[25,-29,1.16]])a(o*n*ds(r)+l*_t(r),l*ds(r)-o*n*_t(r),r-o*.47,h)}else for(const[i,r,n]of[[16,-23,1.46],[11.9,-4,.93],[t?14.8:12.4,17,1.03],[11.4,35,.89],[14,53,1.27]])a(o*i,r+o*1.3,-o*.59,n);return e}function Rr(s,t,e,a){const o=new _e(t,e,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,s.root.add(o)}function Xi(s,t){const e=s.shader(`${wo}
    vec3 V=normalize(cameraPosition-p);
    vec3 N=${t?"normalize(cross(dFdx(p),dFdy(p)))":"normalize(face)"};
    float facing=clamp(abs(dot(N,V)),0.,1.);
    float fresnel=pow(1.-facing,3.);
    vec3 R=reflect(-V,N), T=refract(-V,N,.69);
    float path=8.2*facing+.9*sin(p.y*1.65+t*.27)+dot(T,vec3(3.,1.,-2.));
    vec3 dye=${Us("path")};
    float glint=exp(-abs(R.y+.41*R.x-.17)*24.);
    float caustics=exp(-abs(T.y+.27*sin(T.z*7.+.34*p.y))*16.);
    float stripe=${t?"min(min(v.x,v.y),1.-v.x-v.y)":"abs(fract(v.y*6.+v.x*.64)-.5)"};
    float wire=exp(-abs(stripe)*${t?"61.":"32."});
    vec3 base=mix(vec3(.032,.044,.123),vec3(.039,.008,.072),heat);
    vec3 c=base+dye*(.13+1.6*fresnel+.63*caustics+.43*wire);
    c+=pearl*(1.71*glint+.54*fresnel+${t?"1.5":".15"}*wire);
    float alpha=.69+.31*min(1.,fresnel+wire+glint);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00019)),alpha);`,`
    face=mat3(instanceMatrix)*normal;
    ${Er}`,"alpha","varying vec3 face;");return e.side=Qe,e}function d0(s,t){const e=new W,a=Xi(s,!1),o=s.shader(`${wo}
    vec3 V=normalize(cameraPosition-p);
    float rim=1.-abs(dot(normalize(face),V));
    vec3 colour=${Us("seed+1.2*rim+v.y*2.")};
    float vein=exp(-abs(v.x-.5)*53.);
    vec3 c=colour*(1.34+.87*rim)+pearl*(.21+vein+.81*pow(1.-v.y,3.));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00023)),.86);`,`
    face=mat3(instanceMatrix)*normal;
    seed=position.y*1.41+position.x*.38;
    ${Er}`,"alpha","varying vec3 face; varying float seed;");o.forceSinglePass=!0;function i(h,c){const d=s.group(e,h.x,h.y,h.z,h.y*3);d.scale.setScalar(c);for(let p=0;p<5;p++){const f=new G(1,1,2,5),m=f.attributes.position,u=f.attributes.uv;for(let g=0;g<m.count;g++){const v=u.getX(g)-.5,b=u.getY(g);m.setXYZ(g,.52*v*_t(ha*b),b-.19*b*b,.56*b*b+.11*_t(ha*b)+v*v*.31*b)}f.computeVertexNormals(),s.put(d,o,f).rotation.y=p*ha*.4}s.put(d,s.gold,new ot(.15),0,.31,0).scale.y=2.8}function r(h,c,...d){const p=new Ht(d.map(([g,v,b])=>new ii(g,v,b))),f=d.length*3,m=new et(p,f,1,8),u=m.attributes.position;for(let g=0;g<=f;g++){const v=g/f,b=p.getPointAt(v),y=h*(.036+Math.pow(1-v,.69))*(1+.14*ds(v*ha*4));for(let x=0;x<=8;x++){const w=g*9+x,S=new ii().fromBufferAttribute(u,w).sub(b).multiplyScalar(y).add(b);u.setXYZ(w,S.x,S.y,S.z)}}m.computeVertexNormals(),s.put(e,a,m),c&&i(p.getPoint(1),c)}r(1.1,1.12,[0,-.8,0],[-.65,2.7,.3],[.58,5.7,0],[.1,8.3,.51],[1.24,11.4,0],[.49,14.2,-.81]);for(const h of Lr){for(let c=0;c<3;c++){const d=c*2.1+h;r(.49,0,[-.5,2.9,.26],[1.21*ds(d),1.2,1.21*_t(d)],[3.1*ds(d),-.21,3.1*_t(d)])}for(let c=0;c<3;c++){const d=2.1+3.1*c+h*.45,p=_t(c*3.71+h)*1.6,f=h*(4.68-.79*c),m=c===0?-.47:c===1?.42:.21;r(.58-.112*c,1.12,[m,d,.2],[f*.5,d+1.73,p],[f*.89,d+2.55,p*1.24],[f,d+3.89,p],[f*.79,d+5.23,p*.73]),r(.27,.78,[f*.48,d+1.72,p],[f*.54,d+3.11,p*1.54],[f*.42,d+4.3,p*1.37]),r(.21,.62,[f*.88,d+2.5,p*1.24],[f*1.11,d+2.9,p+.6],[f*1.12,d+3.71,p+1.18])}r(.35,.91,[.14,4.62,.08],[h*.78,5.32,h*2.12],[h*.31,6.11,h*3.53],[h*.66,7.36,h*3.61])}s.batch(e);for(const h of e.children)h instanceof U&&Rr(s,h.geometry,h.material,t);const n=new W;s.put(n,Xi(s,!0),s.octahedron()).scale.set(1,1.72,1),s.put(n,s.gold,new ot(.14)).scale.y=2.45;const l=new Dr;s.repeat(s,n,t.length*5,(h,c,d)=>{const p=2.4*c+d*.051,f=3.63+.42*_t(c);h.position.set(ds(p)*f,2.34+2.24*(c%5)+.46*_t(d*.4+c),_t(p)*f),h.rotation.set(.28*_t(c),p+d*.21,.19*ds(c+d*.17)),h.scale.setScalar(.68+.25*ds(c*7)),h.matrixAutoUpdate=!1,h.matrix.multiplyMatrices(t[Math.floor(c/5)],l.compose(h.position,h.quaternion,h.scale))})}function p0(s,t){const e=s.shader(`${wo}
    vec2 q=2.*v-1.;
    float r=dot(q,q);
    vec3 colour=${Us("seed")}*5.2+pearl*.7;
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
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.83+.37*cos(seed));`,"add","varying float seed,fade;");e.forceSinglePass=!0,Rr(s,new G(.37,.37),e,t.flatMap(a=>Array(198).fill(a)))}const{PI:$a,sin:Bs,cos:Eo}=Math,Ro=O,Fo=Xe,$o=[-1,1],m0="p=(instanceMatrix*vec4(p,1.)).xyz;",Pi=`
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.045,.65,1.),vec3(1.,.39,.054),heat);
  vec3 pearl=mix(vec3(.56,.94,1.),vec3(1.,.82,.43),heat);
  vec3 base=mix(vec3(.002,.009,.068),vec3(.034,.006,.014),heat);`,u0=`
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
  c=mix(vec3(.0006,.0008,.003),c,smoothstep(.135,.137,r));`;function f0(s,t){if(s!=="bismuth_eclipse_sanctum")return;const e=new L,a={color:9787010,density:.012,background:395547,sunPosition:[-6,10,-8],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${Pi}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec2 xy=dome*135., cell=floor(xy);
    vec2 point=fract(xy)-.15-.7*vec2(hash(cell-7.),hash(cell+4.));
    float stars=exp(-dot(point,point)*119.)*smoothstep(.78,1.,hash(cell));
    ${u0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.082,y)),1.);`;function i(r){v0(r,t);const n=new L,l=new L,h=new L,d=[[e,3761295,a.color],[n,12183807,16768698],[l,8568319,14204159],[h,1583976,5841206],[r.stone.color,4744836,6835563],[r.basalt.color,1055284,1774623],[r.brass.color,9624063,15312208],[r.brass.emissive,402246,4987395],[r.gold.color,7728639,16760663],[a.waterTint,8963327,14206719],[a.waterGlow,133156,1313064]].map(([p,f,m])=>[p,new L(f),new L(m)]);return p=>{const f=se.smoothstep(p,.28,.9);for(const[m,u,g]of d)m.lerpColors(u,g,f);r.gold.color.multiplyScalar(2.8),a.sunColor=n.getHex(),a.hemiSky=l.getHex(),a.hemiGround=h.getHex(),a.sunIntensity=2.64,a.hemiIntensity=1.18}}return{sky:o,fog:a,haze:e,build:i}}function Zi(s,t,e){s.batch(t);for(const a of t.children)if(a instanceof U){const o=new _e(a.geometry,a.material,e.length);e.forEach((i,r)=>o.setMatrixAt(r,i)),s.root.add(o)}}function g0(s){const t=s.shader(`${Pi}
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
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.000091)),1.);`,"facet=mat3(instanceMatrix)*normal;"+m0,"solid","varying vec3 facet;");return t.side=Qe,t}function v0(s,t){const e=new W,a=g0(s),o=[],i=[];for(const c of t?[0,$a/2,$a,-$a/2]:[0])for(const d of $o){const p=new Fo().makeRotationY(c);(t?[-19,-35,-51]:[-34,-16,2,20,38,56]).forEach((m,u)=>{const g=d*((s.stairs&&m===20?16.4:13.9)+1.25*Bs(u*1.84+d)),v=.93+.21*Eo(u*2.51+d),b=new Fo().makeRotationY(-d*(.64+.26*Bs(u*4+d)));b.scale(new Ro(v,v,v)).setPosition(g,0,m+d*1.51),o.push(p.clone().multiply(b));const y=new Fo().makeRotationY(-d*1.28);y.scale(new Ro(.79,1.52,.79)).setPosition(g*1.86,0,m-6),(!t||u>0)&&o.push(p.clone().multiply(y)),i.push(new Ro(d*11.44,6.63+2.6*Bs(u*4),m+7).applyMatrix4(p))})}function r(c,d,p,f,m,u){const g=s.group(e,c,d,p);g.rotation.set(u,0,m),g.scale.setScalar(f);for(let v=0;v<7;v++){const b=2.84-.38*v,y=2.4-.31*v,x=.33,w=s.group(g,.034*v,-.028*v,y*.5);for(const S of $o)s.put(w,a,new Q(b*2,x,y),0,S*(b-x*.5),0),s.put(w,a,new Q(x,b*2-x*2,y),S*(b-x*.5),0,0)}s.bevel(g,a,5.68,5.68,.54,0,0,-.27),s.put(g,s.gold,new ot(.21),.22,-.17,.23)}for(const c of $o){const d=c*1.31;s.bevel(e,a,2.51,13.2,3.8,d,6.18,-.87,.084),s.bevel(e,a,1.12,8.2,2.1,c*3.06,3.66,-1.14),s.bevel(e,s.gold,.043,11.9,.064,c*2.38,6.31,1.05)}r(-.63,12.58,.22,1.03,.22,-.07),r(.77,6.65,.84,.83,-.06,.08),r(-1.38,2.26,1.18,.62,-.25,-.17),r(2.68,2.41,.7,.41,.42,-.19),Zi(s,e,o);const n=new W;s.ring(n,s.brass,2.61,.093),s.ring(n,s.gold,2.48,.022),s.ring(n,s.brass,2.32,.051).rotation.x=.94;for(let c=0;c<36;c++){const d=$a*c/18;s.put(n,c%9?s.brass:s.gold,new Q(.046,c%9?.21:.73,.059),2.64*Bs(d),2.64*Eo(d),0).rotation.z=-d}s.ball(n,s.gold,.19,0,2.62,0),s.repeat(s,n,i.length,(c,d,p)=>{c.position.copy(i[d]),c.position.y+=.32*Bs(p*.27+d),c.rotation.set(.34+.22*Eo(p*.13+d),-.61*Math.sign(c.position.x)+.31*Bs(d+p*.12),p*.078+d,"YXZ")});const l=s.shader(`${Pi}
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
    p=(instanceMatrix*vec4(drift,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add","varying float phase,fade;");l.forceSinglePass=!0;const h=new W;s.put(h,l,new G(.42,.65)),Zi(s,h,o.flatMap(c=>Array(94).fill(c)))}const{sin:re,cos:kt,PI:ie,abs:Os,exp:Ki}=Math,hs=2*ie,Ye=[-1,1],dt=O,jt=L;function xe(s,t=0,e=0,a=0,o=0){const i=new W;return s.add(i),i.position.set(t,e,a),i.rotation.y=o,i}function J(s,t,e,a=0,o=0,i=0){const r=new U(e,t);return s.add(r),r.position.set(a,o,i),r}function ps(s){const t=new Map;s.updateWorldMatrix(!0,!0);const e=s.matrixWorld.clone().invert();s.traverse(a=>{if(!(a instanceof U))return;const o=a.geometry.index?a.geometry.toNonIndexed():a.geometry;for(const i of Object.keys(o.attributes))["position","normal","uv"].includes(i)||o.deleteAttribute(i);o.applyMatrix4(new Xe().multiplyMatrices(e,a.matrixWorld)),t.has(a.material)||t.set(a.material,[]),t.get(a.material).push(o),o!==a.geometry&&a.geometry.dispose()}),s.clear(),t.forEach((a,o)=>{const i=Si(a);if(a.forEach(r=>r.dispose()),!i)throw new Error("Incompatible dream geometry");J(s,o,i)})}const pe=(s,t,e,a,o,i,r,n,l=.036)=>J(s,t,new Xl(e,a,o,1,Math.min(l,e*.42,a*.42,o*.42)),i,r,n),De=(s,t,e,a,o=0,i=0,r=0,n=hs)=>J(s,t,new Pe(e,a,6,e>1?72:28,n),o,i,r),He=(s,t,e,a,o,i)=>J(s,t,new Se(e,16,10),a,o,i),at=(s,t,e,a,o,i,r=24)=>J(s,t,new Ns(i.map(([n,l])=>new ut(n,l)),r),e,a,o),Pt=(s,t,e,...a)=>J(s,t,new et(new Ht(a.map(([o,i,r])=>new dt(o,i,r))),18,e,6));function Fr(s,t,e,a){ps(t);const o=[],i=new js;for(const r of t.children)if(r instanceof U){const n=new _e(r.geometry,r.material,e);n.instanceMatrix.setUsage(gi),n.frustumCulled=!1,s.root.add(n),o.push(n)}s.ticks.push(r=>{for(let n=0;n<e;n++){a(i,n,r),i.matrixAutoUpdate&&i.updateMatrix();for(const l of o)l.setMatrixAt(n,i.matrix)}for(const n of o)n.instanceMatrix.needsUpdate=!0})}function $r(){const s=new ot(1),t=s.attributes.uv;for(let e=0;e<t.count;e++)t.setXY(e,e%3===0?1:0,e%3===1?1:0);return s}const y0={group:xe,put:J,batch:ps,ring:De,ball:He,spin:at,wire:Pt,bevel:pe,repeat:Fr,octahedron:$r};function Ji(s,t,e,a,o){const i=new j(s,t,e,a*2,1,!0),r=i.attributes.position;for(let n=1;n<r.count;n++)n%(2*a+1)%2&&r.setXYZ(n,r.getX(n)*(1-o),r.getY(n),r.getZ(n)*(1-o));return i.computeVertexNormals(),i}function ta(s,t,e){const a=()=>{const f=document.createElement("canvas");return f.width=f.height=512,f.getContext("2d")},o=a(),i=a(),r=o.createImageData(512,512),n=i.createImageData(512,512),l=s==="brass",h=s==="tile",c=s==="oak"||s==="dock";for(let f=0;f<512;f++)for(let m=0;m<512;m++){const u=4*(f*512+m),g=e(),v=f+5*re(m*.02)+2*re(m*.06+f*.07),b=re(m*.041+re(f*.043))*kt(v*.031)+.4*re(m*.1+f*.052);let y=205+b*16+g*21,x=0;if(c){const w=Math.hypot(m%256-83,.46*(f%256-108)),S=m+re(f*.024)+7*Ki(-w*.038)*re(w*.31);y+=17*re(S*.41)+12*re(S*2.7)+14*re(S*1.12)-92*Ki(-w*.09),x=m%128<2?95:0}else h?(y=235+b*6+g*6,x=m%128<3||f%128<3?74:0):l?(y+=11*re(f*13)+8*re(f*31+m*.014),x=b>1?56:0):(y+=11*re(v*.17)+6*re(v*1.6)-68*se.smoothstep(f+15*b,398,512),x=g<.038?78:Os(re(v*.039+b*.3))<.037?38:0);r.data.set([y-x,y-x*.86,y-x*.78,255],u),n.data.set([y*.65-x,(l?94:h?68:s==="dock"?116:188)+x+g*42-b*19,0,255],u)}o.putImageData(r,0,0),i.putImageData(n,0,0);for(let f=0;f<(h?8:430);f++){let m=e()*512,u=e()*512;for(let g=0;g<(h?19:1);g++){const v=h?e()*9-2:c?.3:e()*(l?105:8),b=h?e()*8:c?e()*61:.4;for(const y of[o,i])y.strokeStyle=y===o?"#1e120c45":"#248f0077",y.beginPath(),y.moveTo(m,u),y.lineTo(m+v,u+b),y.stroke();m+=v,u+=b}}const d=new Uo(o.canvas),p=new Uo(i.canvas);for(const f of[d,p])f.wrapS=f.wrapT=mi,f.anisotropy=4;return d.colorSpace=xn,new ft({color:t,map:d,bumpMap:p,roughnessMap:p,roughness:1,bumpScale:l?.008:h?.022:.064,metalness:l?.68:.04,emissive:l?4596996:0,side:Mt})}const b0=`
float bearingAngle(vec2 q){return dot(q,q)<1e-12?0.:atan(q.y,q.x);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`,x0=`
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);`,w0=`
  ${x0}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;function S0(s,t){let e=1419;const a=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,o=s==="open_hub",i=s==="pilgrimage_threshold",r=t==="drowned_cathedral",n=t==="last_meridian",l=t==="astral_glass",h=new W,c=xe(h),d=[],p=[],f={value:0},m={value:.9},u={value:0},g=[],v=[],b=r?2248802:n?6955553:13667160,y=ic(t,o)??uc(t,o)??kc(t,o)??Ic(t,o)??Bc(t,o)??Nc(t,o)??a0(t,o)??c0(t,o)??f0(t,o),x=Jl(t,o)??y,w=x,S=w?w.fog:l?{color:921888,density:.017,background:395282,sunColor:12311295,sunIntensity:2.16,sunPosition:[6,8,-11],hemiSky:11122926,hemiGround:4408162,hemiIntensity:1.04,waterTint:new jt(6452122),waterGlow:new jt(658716)}:{color:b,density:r?.034:.019,background:b,sunColor:r?12185087:16742481,sunIntensity:r?2.3:3.6,sunPosition:[-6,r?14:6,-10],hemiSky:r?10016506:16770758,hemiGround:r?1123380:6766130,hemiIntensity:1.04,waterTint:new jt(r?6723999:10113365),waterGlow:new jt(r?467755:2624265)},{color:k,density:M}=S,T=ta("stone",r?5269105:l?3752798:4339778,a),P=ta("brass",16760679,a),A=ta("oak",12745280,a),$=ta("tile",13233121,a),ee=ta("dock",5785673,a),V=T.clone();V.color.set(3156017),V.roughness=.52;const D=(_,I=1)=>new Kt({color:new jt(_).multiplyScalar(I)}),q=D(16757598,3),N=D(r?7663359:n?16732440:16757319,3.8),te=D(591113),ne=new yn({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:Mt}),ue=new ft({color:16772044,emissive:16755526,side:Mt,flatShading:!0}),qe={value:new jt(k)};function oe(_,I="",C="add",B=""){return new ze({uniforms:{t:f,H:m,loss:u,haze:qe},transparent:C!=="solid",depthWrite:C==="solid",side:Mt,blending:C==="add"?ss:wn,vertexShader:`uniform float t,H,loss; varying vec2 v; varying vec3 p; varying float dist; ${B}
        void main(){v=uv;p=position; ${I}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${B}
        ${b0}
        void main(){${_}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const rs=l||w?oe(w?.sky??w0,"ray=p+modelMatrix[3].xyz-cameraPosition;","solid","varying vec3 ray;"):oe(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${r?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":`
    vec3 fire=vec3(1.,.092,.032);
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");rs.side=bn,rs.fog=!1,rs.depthWrite=!1;const Ks=J(h,rs,new Se(88,48,24));Ks.renderOrder=-10;const Ss=oe(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),Be=oe("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);"),ns=[];function Ta(_,I,C,B){const F=new Vo(16759912,13,9);p.push(F),F.position.set(I,C,B),_.add(F),ns.push(_.localToWorld(F.position.clone())),J(_,Be,new G(6,6),I,C,B+.25)}function Y(_){const I=_==="dust",C=_==="stars",B=[],F=[],E=I?ns.length*215:C?410:4400;for(let z=0;z<E;z++){const R=a(),de=a(),fe=a();if(I){const me=ns[z%ns.length],Ze=hs*de,Ne=o&&me.x<0&&z%4===1,je=Ne?.59+.31*fe:.25+1.52*fe*fe;B.push(me.x+je*kt(Ze),me.y-(Ne?.19:1.11),me.z+je*re(Ze)),F.push(R,de*31.7%1+(Ne?1:0))}else{const me=o?(fe-.5)*63:fe*65-9,Ze=(de-.5)*(o?63:36);if(C&&(o&&(Os(me)<2.6||Os(Ze)<2.6||Math.hypot(Ze,me)<9)||!o&&Os(Ze-Ve(me))<2.8))continue;for(let Ne=0;Ne<(C?9:1);Ne++)B.push(Ze,0,me),F.push(R-Ne*.006,de*31.7%1)}}const H=new we;H.setAttribute("position",new Ue(B,3)),H.setAttribute("uv",new Ue(F,2));const Z=oe(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${C?"7.":"16."})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${I?"mix(warm,vec3(1.6,.79,.24),step(1.,v.y)*.68)":C?"mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))":"mix(vec3(.52,.67,1.5),warm,step(.76,v.y))"};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${I?".11":".034"})*smoothstep(.14,.68,dist));`,`float nearby=step(1.,v.y);
       v.x=fract(v.x+t*(.68+.54*v.y)*${I?".034":C?".017":".008"});
       p.y+=v.x*${I?"mix(2.1,1.18,nearby)":C?"19.":"11."};
       float angle=v.y*83.+v.x*${C?"13.":"4."}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${I?"mix(.19,.063,nearby)":C?".44":"1.23"};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${C?"1.-float(gl_VertexID%9)*.103":"1."};
       gl_PointSize=clamp(${I?"18.":C?"66.":"74."}*(.58+v.y)/max(.1,distanceToEye),${C?"2.8":"2."},${I?"9.":"7."});`,"add","varying float tail;"),X=new Re(H,Z);X.frustumCulled=!1,h.add(X)}function ge(_,I,C,B,F,E,H=!1){const Z=Array.from({length:I},()=>[(a()-.5)*C,a()*B,(a()-.5)*C]).flat(),X=new we().setAttribute("position",new Ue(Z,3)),z=oe(`vec2 a=gl_PointCoord-.5;${H?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${E},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${F.toFixed(3)}*(1.+.18*sin(p.z*18.)),${B.toFixed(2)});
      p.x+=${H?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${H?"96.":"19."}/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.5,${H?"18.":"4."});`),R=new Re(X,z);return R.frustumCulled=!1,_.add(R),R}function he(_,I,C,B,F){J(_,T,Ji(F*.87,F,B,F<.4?10:16,.094),I,B/2,C);for(const E of Ye){const H=at(_,T,I,E<0?B:0,C,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],F<.4?12:18);H.scale.setScalar(F),E<0&&(H.rotation.x=ie),J(_,P,new Pe(F*1.14,F*.07,5,24),I,E<0?B-.57*F:.57*F,C).rotation.x=ie/2}}function ye(_,I,C,B,F){const E=Array.from({length:I},(z,R)=>[(R+.5)/I,R*.618034%1,R*.414214%1]).flat(),H=new we().setAttribute("position",new Ue(E,3)),Z=oe(`
      vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);
      float light=exp(-r*32.)+.23*exp(-r*5.);
      gl_FragColor=vec4(colour,light*fade*exp(-.044*dist));`,`
      float age=fract(position.x+t*(.038+.026*position.z));
      float a=position.y*6.283185, heat=smoothstep(.18,.9,H);
      float fadeIn=smoothstep(0.,.16,age)*(1.-smoothstep(.72,1.,age));
      ${C}
      float depth=-(modelViewMatrix*vec4(p,1.)).z;
      fade=fadeIn*smoothstep(.17,.61,depth)*(.81+.19*sin(a+t*1.14));
      colour=${B};
      gl_PointSize=clamp(${F}.0*(.73+.54*position.z)/max(.2,depth),3.,22.);`,"add","varying float fade; varying vec3 colour;"),X=new Re(H,Z);X.frustumCulled=!1,_.add(X)}function it(_){const I=oe(`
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
      gl_FragColor=vec4(1.35,.65,.22,light*span*(.002+.118*heat)*exp(-.06*dist));`,"ray=position-(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;","add","varying vec3 ray;");I.side=Qe;const C=J(_,I,new Q);C.matrixAutoUpdate=!1,C.matrix.set(2.6,-2.36,0,-.83,0,4,0,2.96,0,-1.12,.96,-.56,0,0,0,1),C.updateWorldMatrix(!0,!1),C.matrix.copy(C.matrixWorld),h.add(C),ye(_,18,`
      float h=.26+1.93*age;
      p=vec3(.35-.59*h+.86*cos(a)+.07*sin(t*.46+a),.96+h,-.28*h+.27*sin(a+t*.22));
      fadeIn*=.06+.94*heat;`,"vec3(2.4,1.31,.43)",32)}function Ce(_){it(_);const I=oe(`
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
      p+=transpose(mat3(viewMatrix))[0]*(v.x-.5)*(.11+.19*v.y)*(.52+.48*heat);`,"add","varying float phase;");I.forceSinglePass=!0;const C=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];pe(_,A,2.52,.105,1.24,0,.922,0),pe(_,A,2.28,.15,1,0,.806,0),De(_,T,3.35,.24,0,2.5,-1.7,ie),De(_,P,3.05,.07,0,2.5,-1.7,ie),De(_,q,2.97,.016,0,2.5,-1.7,ie);for(let z=0;z<=90;z++){const R=z*ie/90;J(_,z%10?P:q,new j(.013,.018,z%5?.15:.37,5),3.29*kt(R),2.5+3.29*re(R),-1.45).rotation.z=R-ie/2}for(const z of Ye){he(_,z*3.35,-1.7,2.53,.28),J(_,Ss,new G(1.46,4.2,44,22),z*2.15,2.22,-1.36);for(const fe of Ye)at(_,A,z*1.02,0,fe*.425,C,14);const R=z*.65;at(_,$,R,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),J(_,te,new tt(.108,32),R,1.17,0).rotation.x=-ie/2,De(_,te,.115,.008,R,1.205,0,hs-.23).rotation.x=ie/2,De(_,$,.064,.016,R+z*.118,1.086,0).scale.y=1.2,He(_,te,.013,R+.034,1.201,.11);for(const fe of Ye){const me=new G(.24,.81,1,32),Ze=me.attributes.uv;for(let Ne=0;Ne<Ze.count;Ne++)Ze.setX(Ne,Ze.getX(Ne)+3+z*2+fe);J(_,I,me,R,1.583,0)}const de=xe(_,z*1.54,0,-.22+z*.18,-z*1.12+.16);pe(de,A,.66,.095,.62,0,.51,0),pe(de,A,.69,.14,.08,0,1.38,-.3);for(const fe of Ye)for(const me of Ye)at(de,A,.254*fe,0,.245*me,C,12).scale.set(.64,.56,.64);for(let fe=-3;fe<=3;fe++)at(de,A,fe*.094,.54,-.26,C,10).scale.set(.39,.92,.39)}at(_,$,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const B=new vs;B.moveTo(-.1,-.12),B.lineTo(-.1,.04),B.bezierCurveTo(-.18,.16,.18,.16,.1,.04),B.lineTo(.1,-.12),J(_,A,new ys(B,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-ie/2,Pt(_,P,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),He(_,P,.042,.4,1,.04).scale.set(1,.27,1.65);const F=xe(_,0,.975,-.206),E="float fire=.91+.054*sin(t*7.1)+.035*sin(t*13.7+sin(t*3.8));",H=oe(`${E}
      float ribs=pow(.5+.5*cos(v.x*100.531),6.);
      float glow=exp(-abs(v.y-.51)*5.)*fire;
      gl_FragColor=vec4(vec3(1.,.26,.032)*(.42+glow*1.9+ribs*.55),.31+.22*ribs+.24*glow);`,"","alpha");H.side=Qe,at(F,H,0,0,0,[[.076,.016],[.093,.044],[.1,.11],[.091,.204],[.085,.229]],32);for(const z of[.018,.228])De(F,P,z<.1?.079:.086,.007,0,z,0).rotation.x=ie/2;J(F,$,new j(.065,.07,.07,24),0,.036,0),J(F,te,new j(.004,.004,.026,6),0,.08,0);const Z=oe(`${E}
      vec3 c=mix(vec3(5.,3.2,1.1),vec3(2.4,.36,.025),v.y);
      gl_FragColor=vec4(c*fire*(.58+.65*H),1.);`,`${E}p.y+=.13*v.y*(fire-.91);p.x+=v.y*v.y*(.012*sin(t*4.3)+.006*sin(t*9.));`,"solid");at(F,Z,0,.084,0,[[.004,0],[.021,.021],[.023,.047],[.014,.078],[.006,.108],[0,.14]],16);const X=oe(`${E}
      vec2 q=2.*v-1.;float r=dot(q,q);
      float falloff=(exp(-r*4.)+.64*exp(-r*19.))*(1.-smoothstep(.73,1.,r));
      gl_FragColor=vec4(1.5,.41,.057,falloff*fire*(.28+.57*H));`);X.forceSinglePass=!0,J(F,X,new G(1.54,.79),0,.001,0).rotation.x=-ie/2,at(_,P,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),He(_,ue,.14,0,2.57,0),Ta(_,0,2.41,0)}const be=xe(h);function zt(){const _=xe(be),I=P.clone(),C=$.clone(),B=new jt(4547714),F=oe(`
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
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");J(_,F,new tt(1.82,80),0,2.08,0).scale.x=.63;for(const ae of[1.82,1.91,2.02])De(_,I,ae,ae===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let ae=0;ae<48;ae++)He(_,I,.039,1.204*kt(ae*hs/48),2.08+1.91*re(ae*hs/48),.091);for(const ae of Ye)Pt(_,I,.078,[ae*.98,1,0],[ae*.88,.51,0],[ae*1.15,.095,.23],[ae*1.25,.182,.34],[ae*1.16,.22,.33]),He(_,I,.117,ae*1.13,.088,.24).scale.z=1.45;at(_,C,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]);const E=P.clone();Pt(_,E,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),ps(_);const H=`
      float heat=smoothstep(.18,.9,H);
      float rim=pow(1.-clamp(abs(facing),0.,1.),2.3);
      float nacre=.5+.5*cos(facing*8.+flank.x*12.+t*.42);
      vec3 opal=mix(vec3(.33,1.,1.4),vec3(.84,.59,1.35),nacre);
      vec3 gleam=mix(opal,vec3(1.65,.78,.21),heat*(.89-.51*nacre));
      float erosion=flank.x+.18*(n(flank.xy*15.+flank.z)-.5)+.92-1.5*loss;`,Z=`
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
      facing=dot(axis,eye)/max(.000001,length(axis)*length(eye));`,X="varying float facing; varying vec3 flank;",z=oe(H+`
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
      gl_FragColor=vec4(c+opal*exp(-erosion*39.),1.);`,Z,"solid",X);z.side=Qe;const R=oe(H+`
      float reach=v.x-2.;
      float vein=pow(.5+.5*cos(62.832*v.y+.62*sin(reach*4.)),6.);
      float hem=exp(-min(1.-reach,min(v.y,1.-v.y))*49.);
      vec3 c=mix(gleam,opal,.37)+gleam*(vein*.42+hem+.48*rim);
      float alpha=.14+.25*(1.-reach)+.21*vein+.39*hem+.12*rim;
      gl_FragColor=vec4(c,min(alpha,1.)*smoothstep(0.,.065,erosion));`,Z,"alpha",X);R.forceSinglePass=!0;const de=new W,fe=new Se(1,20,12),me=fe.attributes.position;for(let ae=0;ae<me.count;ae++){const We=me.getX(ae),Ut=.62+.38*re(2*We+.7);me.setXYZ(ae,We*.46,me.getY(ae)*.146*Ut,me.getZ(ae)*.1*Ut)}fe.computeVertexNormals(),J(de,z,fe);for(const ae of[-1,0,1]){const We=new G(1,1,10,8),Ut=We.attributes.position,ks=We.attributes.uv;for(let Lt=0;Lt<Ut.count;Lt++){const Dt=ks.getX(Lt),La=2*ks.getY(Lt)-1;ks.setX(Lt,Dt+2),Ut.setXYZ(Lt,-Dt*(.24+.17*La*La),(.03+.18*Dt)*La+.03*Dt,Dt*.021*re(La*13))}We.computeVertexNormals();const Ei=J(de,R,We,ae?.09:-.38,ae?-.025:0,ae*.074);if(Ei.rotation.x=ae*1.18,ae){Ei.scale.setScalar(.54);const Lt=He(de,z,.017,.32,.022,ae*.064).geometry.attributes.uv;for(let Dt=0;Dt<Lt.count;Dt++)Lt.setX(Dt,4+Lt.getX(Dt))}}ps(de);const[Ze,Ne]=de.children,je=new _e(Ze.geometry,z,28),Me=new js,Oe=new _e(Ne.geometry,R,je.count);Oe.instanceMatrix=je.instanceMatrix,be.add(je,Oe),je.frustumCulled=Oe.frustumCulled=!1,je.instanceMatrix.setUsage(gi);const qs=oe(`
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
      gl_PointSize=clamp(mix(31.,63.,step(.79,v.y))/max(.1,depth),2.,21.);`),Ia=[],za=[];for(let ae=0;ae<320;ae++){const We=a()*hs;Ia.push(1.16*kt(We),2.08+1.84*re(We),.106),za.push(a(),a())}const _o=new we;_o.setAttribute("position",new Ue(Ia,3)),_o.setAttribute("uv",new Ue(za,2));const Co=new Re(_o,qs);Co.frustumCulled=!1,be.add(Co),E.transparent=C.transparent=!0,d.push(ae=>{if(je.visible=Oe.visible=F.visible=E.visible=C.visible=u.value<1,Co.visible=u.value>.01,E.opacity=C.opacity=1-u.value,I.color.copy(P.color).lerp(B,.52*u.value),!!je.visible){for(let We=0;We<je.count;We++){const Ut=2.7+We%6*.66,ks=We*2.4+ae*.71/Ut;Me.position.set(re(ks)*Ut,1.24+We*7%13*.38+.28*kt(ae*.63+We),kt(ks)*Ut+1),Me.rotation.set(0,ks,.13*re(We+ae*.63),"YXZ"),Me.scale.setScalar(.48+.107*(We%6)),Me.updateMatrix(),je.setMatrixAt(We,Me.matrix)}je.instanceMatrix.needsUpdate=!0}})}function Ms(_){const I=new ft({color:4219751,roughness:.88}),C=xe(_,-.65,0,0,.24);pe(C,A,1.31,.32,1.16,0,.32,0,.11),pe(C,I,1.23,.26,1.13,0,.59,0,.12);const B=pe(C,I,1.35,1.6,.32,0,1.27,-.47,.15);B.rotation.x=-.14;for(let z=-1;z<=1;z++)for(let R=0;R<3;R++)He(C,I,.255,z*.39,.86+R*.37,-.35-R*.045).scale.set(.99,1,.54),z<1&&R<2&&He(C,P,.035,z*.39+.195,1.04+R*.37,-.266-R*.045);for(const z of Ye){const R=z*.651;for(const de of Ye)at(C,A,R*.82,0,de*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);Pt(C,I,.166,[R,.63,.4],[R,.98,.46],[R,1.04,-.04],[R,1.75,-.13],[R*.87,1.94,-.48]),Pt(C,P,.019,[R,.53,.555],[R,1.07,.6],[R,1.17,.071],[R,1.82,.019],[R*.85,2.06,-.43]),He(C,I,.145,R,1,.12).scale.z=3.1,De(C,P,.11,.015,R,1,.54)}pe(_,A,1.1,.94,.87,.82,.52,0),pe(_,A,1.24,.091,.97,.82,1,0);for(const z of[.24,.53,.82])pe(_,P,1,.258,.04,.82,z,.445),pe(_,A,.96,.223,.045,.82,z,.46),He(_,P,.05,.82,z,.53);at(_,P,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]);const F=oe(`
      float heat=smoothstep(.18,.9,H);
      float fold=.5+.5*cos(v.x*351.8584);
      float light=exp(-9.*(v.y-.43)*(v.y-.43));
      float seam=exp(-abs(min(v.y,1.-v.y)-.049)*170.);
      vec2 thread=v*vec2(320.,107.);
      float weave=(n(thread)-.5)*(1.-smoothstep(.45,2.,length(fwidth(thread))));
      vec3 flax=mix(vec3(.21,.32,.49),vec3(.93,.34,.087),heat);
      vec3 bulb=mix(vec3(.65,.66,.57),vec3(2.6,1.46,.56),heat);
      vec3 c=(flax+bulb*light)*(.58+.42*fold+.21*weave-.32*seam);
      gl_FragColor=vec4(mix(c,haze,smoothstep(7.,38.,dist)),1.);`,"","solid");J(_,F,Ji(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[z,R]of[[.527,1.835],[.31,2.505]])De(_,P,z,.016,.9,R,-.15).rotation.x=ie/2;for(let z=0;z<19;z++)He(_,P,.011,1.22,1.52+z*.019,0);He(_,q,.024,1.22,1.5,0),Ta(_,.9,1.8,-.15);for(const z of Ye)De(_,P,.079,.006,.67+z*.092,1.086,.329).rotation.x=-1.16,Pt(_,P,.005,[.67+z*.17,1.09,.32],[.67+z*.16,1.06,.22],[.67-z*.09,1.059,.21]);Pt(_,P,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]);const E=xe(_,.414,1.227,.034,-.14);J(E,P,new j(.147,.147,.089,36)).rotation.x=ie/2,J(E,$,new tt(.128,36),0,0,.046),De(E,P,.132,.011,0,0,.048);for(let z=0;z<12;z++){const R=z*ie/6;pe(E,te,.007,z%3?.014:.026,.004,.106*re(R),.106*kt(R),.05).rotation.z=-R}for(const z of Ye){const R=xe(E,0,0,.056);R.rotation.z=z*1.04;const de=z<0?.094:.062;pe(R,te,.011,de,.005,0,de/2,0),He(E,P,.069,z*.091,.137,0).scale.y=.61,He(E,P,.012,z*.103,.18,0),pe(E,P,.024,.077,.037,z*.088,-.146,0).rotation.z=z*.37}He(E,P,.014,0,0,.06),Pt(E,P,.007,[-.052,.15,0],[-.045,.205,0],[0,.22,0],[.045,.205,0],[.052,.15,0]);const H=new ft({color:15321497,roughness:.94});for(let z=0;z<2;z++)pe(_,H,.435,.034,.336,1.16+z*.011,1.061+z*.03,.254,.015).rotation.y=.06-z*.09;for(const z of[.118,.135])pe(_,P,.39,.002,.005,1.175,1.094,z).rotation.y=-.03;at(_,ne,1.18,1.094,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]);const Z=oe(`
      float heat=smoothstep(.18,.9,H);
      float edge=pow(1.-clamp(abs(facing),0.,1.),2.);
      float reed=pow(.5+.5*cos(v.x*100.531),4.);
      float milk=1.-smoothstep(.31,.38,v.y);
      float meniscus=exp(-abs(v.y-.43)*143.);
      vec3 tint=mix(vec3(.27,.56,.91),vec3(1.,.72,.38),heat);
      vec3 c=tint*(.45+.66*milk+.36*reed+1.4*meniscus)+vec3(.82,.98,1.)*edge*1.6;
      gl_FragColor=vec4(c,.32+.44*milk+.21*edge+.09*reed);`,"facing=dot(normalMatrix*normal,normalize(-(modelViewMatrix*vec4(p,1.)).xyz));","alpha","varying float facing;");Z.side=Qe;const X=xe(_,1.266,1.046,-.216);at(X,Z,0,0,0,[[0,0],[.099,0],[.123,.023],[.133,.086],[.129,.216],[.116,.27],[.077,.317],[.057,.342],[.052,.413],[.067,.45],[.072,.458],[.064,.46],[.052,.443]],64);for(const[z,R]of[[.113,.018],[.055,.377],[.072,.458]])De(X,P,z,.004,0,R,0).rotation.x=ie/2;ye(_,16,`
      float orbit=a+t*.18;
      p=vec3(.81+.55*cos(orbit),1.45+.39*age+.055*sin(a+t*.71),.2+.22*sin(orbit));
      fadeIn*=.63+.27*sin(t*1.28);`,"mix(vec3(.56,1.,1.4),vec3(2.,1.23,.54),heat)",45),J(_,Ss,new G(4.5,4.2,68,24),0,2.17,-1)}const Ve=_=>re(_*.085)*3.4*se.smoothstep(_,2,14),ls=o?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:i?0:1.45,maxZ:46,curveFn:Ve};function Gt(_,I){return o&&Os(_)<=2.15&&I>=13.5?Math.min(2,(I-13.5)*2/11):i&&I<=12?Math.min(2,(12-I)/6):.12}function Aa(_){const I=o?11:12;for(let E=0;E<16;E++){const H=I*(E+.5)/16,Z=o?0:Ve(H),X=2-E/8,z=4.75+E*.045;pe(_,V,z,X+.22,I/16,Z,(X-.22)/2,H),pe(_,P,z-.06,.043,.075,Z,X-.013,H+I/32-.036);for(const R of Ye)He(_,q,.068,Z+R*(z/2-.36),X,H).scale.y=.25,E%2===0&&he(_,Z+R*(z/2+.44),H,X*1.82+.42,.46)}pe(_,V,5,2.2,2,0,.9,-1);for(const E of Ye)pe(_,T,.83,7,.96,E*1.85,5.49,0,.13),he(xe(_,0,2),E*1.86,.49,6.99,.23),pe(_,P,.09,6.55,.14,1.43*E,5.22,.42);pe(_,T,4.88,.75,1.18,0,8.85,0,.1),pe(_,P,4.68,.083,1.19,0,8.59,0);const C=oe(`
      float x=abs(v.x-.5), y=v.y*36.;
      float lozenge=abs(1.37*x+abs(fract(y)-.5)-.38);
      float cut=1.-smoothstep(.012,.046+fwidth(lozenge),lozenge);
      float lip=exp(-abs(x-.39)*43.);
      vec3 metal=mix(vec3(.48,.71,.96),vec3(1.,.54,.17),smoothstep(.28,.9,H));
      gl_FragColor=vec4(metal*(.54+.33*sin(v.x*12.)+lip*1.6-.42*cut),1.);`,"","solid");for(const E of Ye)J(_,C,new G(.076,6.44),E*1.43,5.23,.491);const B=oe(`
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
      gl_FragColor=vec4(c,1.);`,"ray=(p-cameraPosition)*vec3(normal.z,1.,normal.z);","solid","varying vec3 ray;");J(_,B,new G(2.93,6.6),0,5.28,.03);const F=oe(`vec2 q=v-.5;float rays=n(vec2(bearingAngle(q)*22.,t*.32));
      vec3 glow=mix(vec3(.52,.79,1.),vec3(1.,.79,.44),smoothstep(.28,.9,H));
      gl_FragColor=vec4(glow,pow(max(0.,1.-2.*length(q)),2.)*(.064+.115*rays));`);F.forceSinglePass=!0,J(_,F,new G(13,15),0,5,.82),ye(_,28,`
      p=vec3((position.y-.5)*(2.53+1.6*age)+.17*sin(a+t*.57),
        2.26+5.23*position.z+.62*age+.13*sin(t*.39+a),.16+4.3*age);
      fadeIn*=1.24;`,"mix(vec3(2.2,1.96,1.64),vec3(2.6,1.21,.26),heat*age)",78)}function cs(_,I,C,B,F,E,H){g.push({id:_,label:I,cue:C,position:new dt(B,Gt(B,F),F),lookAt:E,accentHex:H})}if(cs("spawn","Arrival","Follow the inlay.",o?0:Ve(42),o?0:42,new dt(0,i?4:2.6,o?-24:0),16764809),o||i||s==="pilgrimage_kitchen"){const _=o?24:i?-5.6:0,I=i?16:0;Ce(xe(c,_,i?0:.12,I,o?-ie/2:i?.92:0)),cs("kitchen","Kitchen","Two cups.",o?21.35:i?Ve(16)-1.5:Ve(3),o?0:i?16:3,new dt(_,1.22,I),16758626)}if(o||i||s==="pilgrimage_mirror"){const _=i?5.6:0,I=o?-24:i?16:0;be.position.set(_,i?0:.12,I),be.rotation.y=i?-.76:0,zt();const C=I+(i?4.2:5.1);cs("mirror","Steamed Mirror","A patch of clear glass.",o?0:Ve(C),C,new dt(_,1.85,I),9629695)}const ko=o?[0,ie/2,ie,-ie/2]:[0];if(o){Ms(xe(c,-24,.12,0,ie/2)),cs("bedside","Bedside","The lamp is still on.",-20.2,0,new dt(-24,1.38,0),16768407),Y("dust"),J(c,V,new j(8.5,8.65,.42,96),0,-.09,0);for(const C of[.64,.83,3.8,4,7.88,8.33])De(c,C===.64?q:P,C,.027,0,.12,0).rotation.x=ie/2;J(c,Be,new G(3,3),0,.141,0).rotation.x=-ie/2;const _=oe(`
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
      gl_FragColor=vec4(alloy*(.73+.94*catchLight),ink*min(.86,.012/aa));`);_.side=Qe,J(c,_,new At(3.07,3.77,128),0,.123,0).rotation.x=-ie/2;const I=oe(`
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
      gl_FragColor=vec4(enamel,pulse*(arc+.58*shaft+1.4*head)+bead*glint);`);I.side=Qe;for(let C=0;C<16;C++){const B=xe(c,0,.124,0,C*ie/8),F=C%4?C%2?2.54:3.74:6.9;J(B,P,new Ma(.29,F,4),0,0,F/2+.88).scale.set(1,1,.038),B.children[0].rotation.x=ie/2,C%4===0&&(J(B,I,new G(3.6,5.2),0,.031,5.2).rotation.x=-ie/2)}}(i||o)&&(Aa(xe(c,0,0,o?24.5:0,o?ie:0)),cs("threshold","Wake Threshold","The last step.",o?0:Ve(11.5),o?15.2:11.5,new dt(0,3.85,o?24.5:0),16775390));for(const _ of ko){const I=xe(c,0,0,0,_),C=o?8:i?12:-2,B=o?_===0?13.5:26:46.5,F=Math.ceil((B-C)/.94),E=(B-C)/F,H=o?4.65:3.96;for(let Z=0;Z<F;Z++){const X=C+(Z+.5)*E,z=o?0:Ve(X),R=xe(I,z,0,X),de=o?0:(Ve(X+E/2)-Ve(X-E/2))/E;R.matrix.makeShear(0,0,0,0,de,0).setPosition(z,0,X),R.matrixAutoUpdate=!1,pe(R,T,H,.38,E-.017,0,o?-.076:-.07,0);for(const fe of Ye){const me=fe*(H/2-.23);pe(R,P,.036,.023,E,me,.12,0),Z%4===0&&(He(R,q,.075,me,.139,0).scale.y=.29),a()<.38&&(pe(R,V,.46+a(),.43,.88,fe*(H/2+.7+a()),-.24,0).rotation.z=a()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,o?4:3).forEach(([_,I,C],B)=>{const F=35-B*10,E=o?new dt(4.5,1.8,-9).applyAxisAngle(new dt(0,1,0),B*ie/2):new dt(Ve(F)+(B%2?-2:2),1.64,F);v.push({id:"echo-"+B,tag:_,title:I,whisper:C,position:E,radius:o?4.85:2.55});const H=xe(h);H.position.copy(E),He(H,ne,.18,0,0,0),He(H,q,.05,0,0,0);for(const Z of Ye)De(H,P,.28+Z*.038,.009).rotation.x=Z*.69;ps(H),d.push(Z=>{H.rotation.y=Z*.66+B,H.position.y=E.y+.09*re(Z+B)})});function tn(){const _=oe(`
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
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);_.forceSinglePass=!0;const I=xe(h,0,20,o?-12:-1);for(let C=0;C<3;C++){const B=J(I,_,new At(.952,1.04,256));B.scale.setScalar(14+5.25*C),d.push(F=>{const E=.12+.19*C+.05*re(.043*F+2.3*C),H=(C-1)*.52+.19*re(.037*F+C);B.rotation.set(-ie/2-E,H,(C===1?-.024:.019)*F+C,"YXZ")})}}function sn(){const _=new W,I=V.clone();I.color.setHex(5266037),I.emissive.setHex(1383212),I.flatShading=!0;function C(X,z,R,de,fe,me,Ze,Ne=0){const je=new j(fe,de,R-z,6).rotateY(ie/6),Me=je.attributes.position;for(let Oe=0;Oe<Me.count;Oe++){const qs=Me.getX(Oe),Ia=Me.getZ(Oe),za=Me.getY(Oe)>0?Ze:me;Me.setY(Oe,Me.getY(Oe)+za*(qs+.31*Ia))}je.computeVertexNormals(),J(_,X,je,Ne,(R+z)/2,0)}C(I,0,1.94,.39,1.02,-.84,.48),C(P,1.94,2.1,1.04,1.04,.48,.48),C(q,2.1,2.129,1.01,1.01,.48,.48),C(P,2.28,2.37,1.01,1.01,.48,.48,.054),C(I,2.37,7.85,.99,.65,.48,-1.53,.054),C(P,7.85,7.94,.67,.67,-1.53,-1.53,.054),pe(_,P,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054,De(_,q,.164,.012,.054,4.33,.779).rotation.x=-.054;const B=[],F=[],E=new js;for(const X of ko)for(const z of Ye)for(let R=0;R<(o?4:9);R++){const de=o?11.8+R*6.6:-10+R*7.75,fe=i&&Os(de-16)<6?11.2:8.1,me=z*(fe+a()*3.8)+(o?0:Ve(de)),Ze=new dt(me,0,de).applyAxisAngle(new dt(0,1,0),X),Ne=.73+.67*a(),je=.56+a()*.81;for(let Me=0;Me<3;Me++){const Oe=Me===0?1:Me===1?.44:.21,qs=Me===0?0:1.55+Me*.69;E.position.copy(Ze),E.position.x+=z*kt(X)*qs,E.position.z-=z*re(X)*qs,E.position.y=1.19+a()*1.46+Me*1.14,E.rotation.set((a()-.5)*.24,X+(z<0?1:-1)*(.76+a()),(a()-.5)*.34,"YXZ"),E.scale.set(Ne*Oe,je*Oe,Ne*Oe),E.updateMatrix(),B.push(E.matrix.clone())}for(let Me=0;Me<4;Me++){const Oe=.082+a()*.26;E.position.copy(Ze),E.position.x-=z*kt(X)*(2.1+a()*2.2),E.position.z+=z*re(X)*(2.1+a()*2.2),E.position.y=.66+a()*6.4,E.position.z+=(a()-.5)*5.5,E.rotation.set(a()-.5,a()*hs,a()-.5),E.scale.set(Oe,Oe*(1.22+a()*1.68),Oe*.74),E.updateMatrix(),F.push(E.matrix.clone())}}Fr({root:h,ticks:d},_,B.length,(X,z,R)=>{X.matrixAutoUpdate=!1,X.matrix.copy(B[z]).elements[13]+=.23*re(.34*R+z*2.39996)});const H=oe(`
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
       p.y+=.26*sin(t*.4+phase);`,"alpha");H.forceSinglePass=!0;const Z=new _e($r(),H,F.length);F.forEach((X,z)=>Z.setMatrixAt(z,X)),Z.frustumCulled=!1,h.add(Z),tn()}const Ai=oe(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),an={...y0,root:h,world:c,walkBounds:ls,stairs:i,rand:a,ticks:d,shader:oe,stone:T,brass:P,oak:A,tile:$,gold:q,basalt:V},on=x?.build(an);if(l)sn();else if(!w)for(const _ of ko)for(let I=0;I<(o?3:10);I++)for(const C of Ye){const B=o?11+I*7:I*6-7,F=C*(r?8:9.6),E=xe(c,0,0,0,_);if(n){const H=xe(E,F,0,B+1.6);H.rotation.z=C*.52*re(I*7+C);const Z=5+a()*12;J(H,V,new j(.96,1.34,3,5),0,.41,0),J(H,T,new j(.38,1,Z,5),0,Z/2+2.57,0),J(H,N,new j(1,1,.085,5),0,2.54,0),Pt(H,N,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,Z+2.57,.38])}else if(r){he(E,F,B,8,.97);for(const H of Ye)he(E,F+.72*H,B+.58,7.7,.32);for(const[H,Z,X]of[[T,.51,0],[P,.112,.44],[N,.043,.6]]){const z=B+X;Pt(E,H,Z,[F,7.1,z],[F*.86,11.8,z],[F*.51,15.1,z],[0,17.92,z])}J(E,N,new j(.044,.045,7.3,6),F-C*.98,3.8,B),J(E,Ai,new G(6,23),C*4,8,B+1).rotation.z=C*.48}}if(r||n){const _=xe(h,0,r?5.8:10,o?-40:-18);if(r){for(let I=0;I<16;I++){const C=xe(_);C.rotation.z=I*hs/16,De(C,P,3.87,.11,0,4.49,0).scale.x=.39,De(C,N,3.66,.034,0,4.49,0).scale.x=.39,J(C,ne,new tt(3.66,32),0,4.49,0).scale.x=.39}for(const I of[1.73,7.7,8.52])De(_,N,I,.061);ps(_),d.push(I=>{_.rotation.z=I*.021})}else{J(_,te,new Se(8.74,56,36)),te.fog=!1,De(_,N,8.89,.083);for(let I=0;I<4;I++){const C=xe(_),B=11+I*2.15;for(let F=0;F<8;F++){const E=F*ie/4;for(const[H,Z,X]of[[V,.38,0],[P,.103,.42],[N,.034,.59]])De(C,H,B-X,Z,0,0,0,.68).rotation.z=E;for(let H=0;H<8;H++){const Z=E+.086*H;J(C,P,new j(.053,.054,H?.64:1.54,5),(B+.54)*kt(Z),(B+.54)*re(Z),0).rotation.z=Z-ie/2}}ps(C),d.push(F=>C.rotation.set(.34+I*.29,.49*re(I*2.8+F*.05),F*(I%2?.054:-.043)+I))}}}l?Y("stars"):w||(ge(h,3100,o?59:71,16,n?.88:.14,n?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",!1).position.z=o?0:18),!o&&ns.length&&Y("dust");const Ii=[];c.traverse(_=>{(_ instanceof Re||_ instanceof Sn)&&Ii.push(_)});for(const _ of Ii)h.attach(_);ps(c);let Po=!1,zi=0;function Li(_){const I=m.value=se.clamp(_,0,1);on?.(I);const C=l?Math.max(0,.9-I):1-I;y?qe.value.copy(y.haze):qe.value.setHex(k).lerp(new jt(2374489),.78*C),S.color=qe.value.getHex(),S.density=M*(1.45-.5*I),h.parent instanceof fs&&h.parent.fog instanceof vi&&(h.parent.fog.color.copy(qe.value),h.parent.fog.density=S.density),ue.emissive.setHex(8436970).lerp(new jt(16751926),I),ue.emissiveIntensity=.33+1.5*I;for(const B of p)B.color.copy(ue.emissive),B.intensity=4+I*13}function Di(_,I,C){const B=Math.max(0,_-zi);zi=_,u.value=C?Number(Po):se.clamp(u.value+(Po?1:-1)*B*.76,0,1),Ks.position.copy(I),C||(f.value+=B);for(const F of d)F(f.value)}function rn(){const _=new Set([T,V,P,A,ee,$,N,q,te,ne,ue,Ss,Be,Ai]);h.traverse(C=>{(C instanceof U||C instanceof Re)&&(C.geometry.dispose(),_.add(C.material)),C instanceof _e&&C.dispose()});const I=new Set;for(const C of _)C instanceof ft&&(C.map&&I.add(C.map),C.bumpMap&&I.add(C.bumpMap),C.roughnessMap&&I.add(C.roughnessMap)),C.dispose();I.forEach(C=>C.dispose()),p.forEach(C=>C.dispose()),h.clear(),d.length=0,p.length=0,ns.length=0}return Li(.9),Di(0,new dt,!1),{root:h,landmarks:g,echoes:v,walkBounds:ls,fogConfig:S,getFloorElevation:Gt,setMirrorPruned(_){Po=_},setWarmth:Li,update:Di,dispose:rn}}function ri(s,t,e,a,o=""){const i=`uniform float uTime, uWarmth;
    varying vec2 vUv;
    varying float vId;
    ${t}
  `;return new ze({uniforms:s,transparent:!0,depthWrite:!1,side:Mt,forceSinglePass:!0,vertexShader:`${i} ${o}
      void main(){
        vUv = uv;
        vId = float(gl_InstanceID);
        ${e}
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
      }`})}function ni(s,t,e,a){const o=new _e(t,e,a);return o.frustumCulled=!1,s.add(o),o}const Qi=`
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
`;function M0(s,t){const e=ri(t,"",`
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
  `,Qi);e.blending=ss,ni(s,new G(1,1,6,100),e,8);const a=ri(t,"varying float vGlow, vHue;",`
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
  `,Qi);a.blending=ss,ni(s,new G,a,640)}function k0(){const s=Math.PI*1.24,t=new vs;t.absarc(0,0,1,0,s,!1),t.absarc(0,0,.79,s,0,!0),t.closePath();const e=[new ys(t,{depth:.06,bevelSize:.018,bevelThickness:.018,bevelSegments:1,curveSegments:24}).translate(0,0,-.03),new Pe(.786,.038,6,40,s).toNonIndexed(),new Pe(1,.029,6,40,s).toNonIndexed(),new j(.085,.085,.27,10).rotateX(Math.PI/2).toNonIndexed(),new Q(1.71,.05,.06).translate(.135,0,0).toNonIndexed()];for(let i=0;i<=16;i++){const r=i%4===0?.4:.19;e.push(new Q(r,.033,.132).translate(.96-r/2,0,0).rotateZ(i*s/16).toNonIndexed())}const a=new ot(1).scale(.21,1.18,.24).translate(0,-.25,0);e.push(a);for(const i of e){const r=new Float32Array(i.getAttribute("position").count);i===a&&r.fill(1),i.setAttribute("glass",new Wt(r,1))}const o=Si(e);return e.forEach(i=>i.dispose()),o}function P0(s,t){const e=ri(t,`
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
  `,"attribute float glass;");e.transparent=!1,e.depthWrite=!0,e.side=Qe;const a=ni(s,k0(),e,36);a.instanceMatrix.setUsage(gi);const o=new js;return i=>{for(let r=0;r<a.count;r++){const n=Math.floor(r/9),l=r*2.39996,h=r%2?1:-1,c=10.1+4.3*Math.sin(l)+.62*Math.sin(i*.31+r);o.position.set(h*(13+5.4*Math.cos(l+.08*i)),c,-26+n*17+5*Math.sin(r*5)),o.rotation.set(l+.15*i,1.7*r+.21*i,r-.19*i),o.scale.setScalar(.68+.42*Math.cos(4*r)),o.updateMatrix(),a.setMatrixAt(r,o.matrix)}a.instanceMatrix.needsUpdate=!0}}function _0(){const s=new W,t={uTime:{value:0},uWarmth:{value:.9}};let e=null,a;function o(){for(const i of s.children)i instanceof _e&&(i.dispose(),i.geometry.dispose(),i.material.dispose());s.clear(),a=void 0,e=null}return{root:s,setMode(i){e!==i&&(o(),e=i,e==="chrono_sand_vortex"&&(M0(s,t),a=P0(s,t),a(t.uTime.value)))},setWarmth(i){t.uWarmth.value=se.clamp(i,0,1)},update(i,r,n){!e||n||(t.uTime.value=i,a?.(i))},dispose:o}}function C0(s=14191){let t=s>>>0;return()=>(t=1664525*t+1013904223>>>0)/4294967296}function T0(){const s=new W;let t="none";const e=new W,a={value:0},o={value:.9},i=_0();let r=null;function n(){i.setMode(null),s.remove(i.root);const p=new Set;e.traverse(f=>{(f instanceof U||f instanceof Re)&&(p.add(f.geometry),Array.isArray(f.material)?f.material.forEach(m=>p.add(m)):p.add(f.material)),f instanceof _e&&f.dispose()}),p.forEach(f=>f.dispose()),s.remove(e),e.clear(),e.rotation.set(0,0,0),e.scale.setScalar(1),e.position.set(0,0,0),r=null}function l(p,f,m,u=""){const g="uniform float uTime, uWarmth; varying vec2 vUv; "+p;return new ze({uniforms:{uTime:a,uWarmth:o},transparent:!0,depthWrite:!1,side:Mt,forceSinglePass:!0,blending:ss,vertexShader:`${g} ${u} void main(){ vUv = uv; ${f} }`,fragmentShader:`${g} void main(){ ${m} }`})}function h(p,f,m){const u=new _e(p,f,m);return u.frustumCulled=!1,e.add(u),u}function c(p,f){const m=new js;r=u=>{for(let g=0;g<p.count;g++)f(m,g,u),m.updateMatrix(),p.setMatrixAt(g,m.matrix);p.instanceMatrix.needsUpdate=!0}}function d(){const p=[[.04,.26],[.38,.58],[.73,.74],[1,.76],[.96,.53],[1.01,.39],[.92,.28],[.94,.16],[.79,.09],[.55,.02],[.78,-.09],[.82,-.24],[.73,-.32],[.69,-.46],[.64,-.98],[.43,-.49],[.29,-.52],[.16,-.4],[.04,-.27]],f=[],m=[],u=[];function g(w,S,k,M,T){const P=f.length/3;f.push(w,S,0),m.push(k,M),T&&u.push(P-T-1,P-T,P,P,P-1,P-T-1)}for(const w of[-1,1]){const S=[0,.35,.72,1,1.36];p.forEach(([k,M],T)=>S.forEach((P,A)=>g(w*k*P,M*P,T,P,T&&A?S.length:0))),[[0,-.45],[.036,-.09],[.058,.12],[.032,.24],[0,.28]].forEach(([k,M],T)=>{g(0,M,-1,0,0),g(w*k,M,-1,1,T?2:0)}),[[0,.2],[.06,.39],[.18,.51]].forEach(([k,M],T)=>{g(w*k,M,-1,0,0),g(w*(k+.013),M,-1,1,T?2:0)})}const v=new we;v.setIndex(u),v.setAttribute("position",new Ue(f,3)),v.setAttribute("uv",new Ue(m,2));const b=l("varying vec3 vView; varying float phase, fade;",`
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
    `),y=C0(3172),x=Array.from({length:72},(w,S)=>({a:S*2.39996,radius:5.65+21.2*y(),speed:(y()<.5?-1:1)*(.55+.84*y()),y:2.3+8*y()**1.6,phase:y()*6.283,size:.34+.43*y()}));c(h(v,b,x.length),(w,S,k)=>{const M=x[S],T=M.phase+k*.67,P=M.a+(k*M.speed+.48*Math.sin(T))/M.radius,A=M.radius+1.15*Math.cos(T);w.position.set(Math.sin(P)*A,M.y+.53*Math.sin(1.6*T)+.17*Math.sin(3.8*T),Math.cos(P)*A),w.rotation.set(-.49+.36*Math.cos(T),P+.53*Math.sin(T),-M.speed*.78,"YXZ"),w.scale.setScalar(M.size)})}return{root:s,setMode(p){if(p!==t&&(n(),t=p,p!=="none")){if(p==="chrono_sand_vortex"){i.setWarmth(o.value),i.setMode(p),s.add(i.root);return}p==="prism_butterflies"&&(s.add(e),d())}},getMode(){return t},setWarmth(p){const f=se.clamp(p,0,1);o.value=f,i.setWarmth(f)},update(p,f,m){if(t!=="none"){if(t==="chrono_sand_vortex"){i.update(p,f,m);return}m||(a.value=p,r?.(p,f))}},dispose(){n(),i.dispose(),t="none"}}}const A0=`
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
`,I0=`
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
`,z0=`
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
`,L0=`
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
`,D0=`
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
`,E0=`
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,qr=`
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,Br=`
${qr}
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
`,R0=`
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
${Br}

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
`,Or=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,F0=`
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

${Br}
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
${A0}
${I0}
${z0}
${L0}
${D0}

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
`,$0=Or,q0=`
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
${qr}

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
`,Ps={filmic_clean:0,impasto_reverie:3,lucid_palimpsest:5,velvet_phosphene:6,shimmer_refraction:7,abyssal_stargate:9,melting_solarium:10,bioluminescent_sumie:11,aerochrome_kirlian:13,copperplate_etching:18,turner_stormlight:19,batik_silk:20,thermal_aurora:21,chagall_gouache:22,prismatic_soapfilm:23,crystalline_borealis:25,arrival_ink_wash:32,bismuth_iridescent_prism:38,astral_gold_leaf_wash:39,hyper_chromatic_aurora:40},B0={drowned_cathedral:1,last_meridian:3,astral_glass:5,solaris_mirror_atoll:10,mycelium_star_forest:12,sunken_aqueduct_escher:13,floating_cloud_temple:15,coral_glass_reef:16,amber_sakura_observatory:18,trisol_syzygy_plain:21,sophon_sky_lattice:22,brutalist_desert_cathedral:24,two_d_foil_horizon:25,acoustic_monolith_fog:26,gargantua_tidal_pier:27,prismatic_shimmer_glade:29,bismuth_eclipse_sanctum:35},O0={blood_eclipse:{fogHex:2493460,bgHex:1246474,densityScale:1.08,sunHex:16734780,sunIntensity:3.4,hemiSkyHex:16752008,hemiGroundHex:3870744,hemiIntensity:.78,waterTintHex:1705741,waterGlowHex:16739914},ultraviolet_midnight:{fogHex:1183532,bgHex:460055,densityScale:.96,sunHex:9995007,sunIntensity:3.1,hemiSkyHex:10794239,hemiGroundHex:2036802,hemiIntensity:.84,waterTintHex:657698,waterGlowHex:8293631},golden_hour:{fogHex:3022614,bgHex:1642506,densityScale:.92,sunHex:16762478,sunIntensity:3.7,hemiSkyHex:16770232,hemiGroundHex:4992281,hemiIntensity:.92,waterTintHex:1970956,waterGlowHex:16763256},glacial_cryo:{fogHex:1122348,bgHex:463130,densityScale:1.05,sunHex:11067647,sunIntensity:3,hemiSkyHex:13168383,hemiGroundHex:1583930,hemiIntensity:.86,waterTintHex:595488,waterGlowHex:9099519},opalescent_dawn:{fogHex:2628652,bgHex:1314332,densityScale:.9,sunHex:16758996,sunIntensity:3.2,hemiSkyHex:16769776,hemiGroundHex:3680328,hemiIntensity:.96,waterTintHex:1577250,waterGlowHex:15120639}};function ke(s,t,e){return Math.max(t,Math.min(e,s))}class W0{container;callbacks;renderer;scene=new fs;camera=new Sa(58,16/9,.08,360);sun=new Is(16760694,3.2);hemi=new ui(16047553,3877930,.72);fog=new vi(1774872,.022);water;waterMat;supportsHalfFloat;sceneTarget;fbTargets;leftTarget=null;leftFilterId="raw";fbReadIdx=0;feedbackPrimed=!1;lastW=0;lastH=0;lastDpr=0;glideAngle=0;glideWeight=0;postScene=new fs;postCam=new fr(-1,1,1,-1,0,1);postMat;postGeo=new G(2,2);blitScene=new fs;blitMat;rig=null;atmosphereFx;currentLayout="open_hub";filterId="velvet_phosphene";intensity01=.82;splitX=0;blendModeOn=!1;quadMatrixOn=!1;quadFilters=["filmic_clean","velvet_phosphene","thermal_aurora","hyper_chromatic_aurora"];prismFold=0;loupeOn=!1;loupeRadius=.285;loupeTarget=new ut(.5,.5);loupeSmooth=new ut(.5,.5);timeScale=1;worldTime=0;chromaDriftOn=!1;hueShiftDeg=0;lightMood="default";moodCycleOn=!1;moodCycleTimer=0;lightTarget={fogColor:new L(724504),bgColor:new L(461330),sunColor:new L(16768936),hemiSky:new L(10205400),hemiGround:new L(2629156),waterTint:new L(1317676),waterGlow:new L(2372680),fogDensity:.02,sunIntensity:2.2,hemiIntensity:.8};warmth01=.9;mirrorPruned=!1;reducedMotion=!1;autoGlide=!1;touchWalkForward=!1;glideDir=-1;pulseAge=-1;pulseOrigin=new O;pulseCold=0;dreamWarpOn=!1;dreamWarpAmt=0;camRigMode="eye";curCamExtraY=0;curCamPitchBias=0;posX=0;posZ=0;yaw=0;pitch=.04;prevPosX=0;prevPosZ=0;prevYaw=0;prevPitch=0;motionEnergy=0;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;dragMovedPx=0;raycaster=new Mn;waterPlane=new ur(new O(0,1,0),0);echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=t=>this.handleKeyDown(t);onKeyUpBound=t=>this.handleKeyUp(t);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=t=>this.handlePointerDown(t);onPointerMoveBound=t=>this.handlePointerMove(t);onPointerUpBound=t=>{const e=this.dragging;this.dragging=!1,e&&this.active&&this.dragMovedPx<6&&this.triggerClickRipple(t)};onWheelBound=t=>{!this.active||!this.loupeOn||(t.preventDefault(),this.loupeRadius=ke(this.loupeRadius-Math.sign(t.deltaY)*.022,.16,.42),this.blitMat.uniforms.uLoupeRadius.value=this.loupeRadius)};constructor(t,e={}){this.container=t,this.callbacks=e,this.renderer=new ho({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=po,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",cursor:"grab"}),this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi);const a=this.renderer.getContext();this.supportsHalfFloat=!!(a.getExtension("EXT_color_buffer_half_float")||a.getExtension("EXT_color_buffer_float"));const o=this.supportsHalfFloat?Go:Ga;this.water=new yo(new G(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uDreamSheen:{value:.7},uWaterTint:{value:new L(.44,.56,.66)},uWaterGlow:{value:new L(.014,.024,.036)},uFogColor:{value:new L(1774872)},uFogDensity:{value:.022},uPulseOrigin:{value:new O},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0}},vertexShader:E0,fragmentShader:R0}}),this.supportsHalfFloat||(this.water.getRenderTarget().texture.type=Ga),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water),this.atmosphereFx=T0(),this.scene.add(this.atmosphereFx.root);const i=new kn(1280,720);i.type=Pn,i.format=_n,i.minFilter=$i,i.magFilter=$i,this.sceneTarget=new pa(1280,720,{type:o,samples:0,minFilter:Rt,magFilter:Rt,depthTexture:i});const r=()=>new pa(1280,720,{type:o,samples:0,minFilter:Rt,magFilter:Rt,depthBuffer:!1,stencilBuffer:!1});this.fbTargets=[r(),r()],this.postMat=new ze({uniforms:{uFrame:{value:this.sceneTarget.texture},uDepth:{value:this.sceneTarget.depthTexture},uPrevFrame:{value:this.fbTargets[0].texture},uTime:{value:0},uFilterMode:{value:Ps[this.filterId]},uIntensity:{value:this.intensity01},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uMotion:{value:0},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProjection:{value:new Xe},uCameraWorld:{value:new Xe},uCameraPos:{value:new O},uResolution:{value:new ut(1280,720)},uPulseOrigin:{value:new O},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0},uDreamWarp:{value:0}},vertexShader:Or,fragmentShader:F0,depthTest:!1,depthWrite:!1}),this.postScene.add(new U(this.postGeo,this.postMat)),this.blitMat=new ze({uniforms:{uFiltered:{value:this.fbTargets[1].texture},uRawScene:{value:this.sceneTarget.texture},uTime:{value:0},uSplitX:{value:this.splitX},uBlendMode:{value:0},uLoupeOn:{value:0},uLoupeCenter:{value:new ut(.5,.5)},uLoupeRadius:{value:.285},uPrismFold:{value:0},uHueShift:{value:0},uAudioPulse:{value:0},uGrainAmt:{value:.028},uApproach:{value:0},uResolution:{value:new ut(1280,720)}},vertexShader:$0,fragmentShader:q0,depthTest:!1,depthWrite:!1}),this.blitScene.add(new U(this.postGeo,this.blitMat)),this.bindEvents(),this.resize()}resetFeedbackBuffers(){this.feedbackPrimed=!1}loadScene(t,e,a=!1){if(this.disposed)return;const o=a&&this.rig!==null&&this.currentLayout===t;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=t;const i=S0(t,e);this.rig=i,this.scene.add(i.root);const r=i.fogConfig;this.fog.color.setHex(r.color),this.fog.density=r.density,this.scene.background=new L(r.background),this.sun.color.setHex(r.sunColor),this.sun.intensity=r.sunIntensity,this.sun.position.set(r.sunPosition[0],r.sunPosition[1],r.sunPosition[2]),this.hemi.color.setHex(r.hemiSky),this.hemi.groundColor.setHex(r.hemiGround),this.hemi.intensity=r.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(r.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(r.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(r.color),this.waterMat.uniforms.uFogDensity.value=r.density,this.waterMat.uniforms.uRain.value=0,this.postMat.uniforms.uBiomeMood.value=B0[e],i.setWarmth(this.warmth01),this.applyLightMoodToScene(!0),i.setMirrorPruned(this.mirrorPruned),this.echoCooldowns.clear(),o?this.resetFeedbackBuffers():this.resetPosition()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const t=this.rig?.landmarks.find(e=>e.id==="spawn")??this.rig?.landmarks[0];t?this.teleportToPoint(t):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04),this.resetCameraHistory()}teleportTo(t){const e=this.rig?.landmarks.find(a=>a.id===t);e&&(this.teleportToPoint(e),this.resetCameraHistory())}getPose(){return{x:this.posX,z:this.posZ,yaw:this.yaw,pitch:this.pitch}}setPose(t,e,a,o,i=!1){const r=this.clampWalkPosition(t,e);this.stride+=Math.hypot(r.x-this.posX,r.z-this.posZ),this.posX=r.x,this.posZ=r.z,this.yaw=a,this.pitch=ke(o,-.95,1.05),i&&this.resetCameraHistory()}resetCameraHistory(){this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.motionEnergy=0,this.alignGlide(),this.resetFeedbackBuffers()}teleportToPoint(t){this.posX=t.position.x,this.posZ=t.position.z;const e=t.lookAt.x-t.position.x,a=t.lookAt.z-t.position.z;this.yaw=Math.atan2(-e,-a);const o=Math.max(.5,Math.hypot(e,a)),i=t.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=ke(Math.atan2(i,o),-.45,.45)}setFilter(t){this.filterId=t;const e=Ps[t];this.postMat.uniforms.uFilterMode.value=e;const a=e>=2;this.waterMat.uniforms.uDreamSheen.value=a?this.intensity01:0,this.blitMat.uniforms.uGrainAmt.value=e===3?.022:e===6?.026:.03,this.resetFeedbackBuffers()}setIntensity(t){this.intensity01=ke(t,0,1),this.postMat.uniforms.uIntensity.value=this.intensity01;const e=Ps[this.filterId]>=2;this.waterMat.uniforms.uDreamSheen.value=e?this.intensity01:0}setSplitCompare(t,e=!1){this.splitX=ke(t,0,1),this.blendModeOn=e,this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=e?1:0}setQuadMatrix(t,e){this.quadMatrixOn=t,e&&(this.quadFilters=[...e]),this.resetFeedbackBuffers()}isQuadMatrix(){return this.quadMatrixOn}getQuadFilters(){return[...this.quadFilters]}setAtmosphereFx(t){this.disposed||this.atmosphereFx.setMode(t)}getAtmosphereFx(){return this.atmosphereFx.getMode()}setPrismFold(t){this.prismFold=t,this.blitMat.uniforms.uPrismFold.value=t}getPrismFold(){return this.prismFold}setChromaDrift(t){this.chromaDriftOn=t,t||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}isChromaDrift(){return this.chromaDriftOn}setHueShift(t){this.hueShiftDeg=(t%360+360)%360,this.chromaDriftOn||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}getHueShift(){return this.hueShiftDeg}setSplitLeftFilter(t){if(!this.disposed&&(this.leftFilterId=t,t!=="raw"&&!this.leftTarget)){const e=this.supportsHalfFloat?Go:Ga;this.leftTarget=new pa(this.sceneTarget.width,this.sceneTarget.height,{type:e,samples:0,minFilter:Rt,magFilter:Rt,depthBuffer:!1,stencilBuffer:!1})}}setLightMood(t,e=!1){this.disposed||(this.lightMood=t,this.applyLightMoodToScene(e))}getLightMood(){return this.lightMood}setMoodCycle(t){this.moodCycleOn=t,t&&(this.moodCycleTimer=0)}isMoodCycle(){return this.moodCycleOn}applyLightMoodToScene(t=!1){if(!this.rig)return;const e=this.rig.fogConfig,a=this.lightTarget;if(this.lightMood==="default")a.fogColor.setHex(e.color),a.fogDensity=e.density,a.bgColor.setHex(e.background),a.sunColor.setHex(e.sunColor),a.sunIntensity=e.sunIntensity,a.hemiSky.setHex(e.hemiSky),a.hemiGround.setHex(e.hemiGround),a.hemiIntensity=e.hemiIntensity,a.waterTint.copy(e.waterTint),a.waterGlow.copy(e.waterGlow);else{const o=O0[this.lightMood];a.fogColor.setHex(o.fogHex),a.fogDensity=e.density*o.densityScale,a.bgColor.setHex(o.bgHex),a.sunColor.setHex(o.sunHex),a.sunIntensity=o.sunIntensity,a.hemiSky.setHex(o.hemiSkyHex),a.hemiGround.setHex(o.hemiGroundHex),a.hemiIntensity=o.hemiIntensity,a.waterTint.setHex(o.waterTintHex),a.waterGlow.setHex(o.waterGlowHex)}t&&(this.fog.color.copy(a.fogColor),this.fog.density=a.fogDensity,this.scene.background instanceof L?this.scene.background.copy(a.bgColor):this.scene.background=a.bgColor.clone(),this.sun.color.copy(a.sunColor),this.sun.intensity=a.sunIntensity,this.hemi.color.copy(a.hemiSky),this.hemi.groundColor.copy(a.hemiGround),this.hemi.intensity=a.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(a.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(a.waterGlow),this.waterMat.uniforms.uFogColor.value.copy(a.fogColor),this.waterMat.uniforms.uFogDensity.value=a.fogDensity)}stepLightMoodCrossfade(t){if(!this.rig)return;if(this.moodCycleOn&&!this.reducedMotion&&this.timeScale>0&&(this.moodCycleTimer+=t*this.timeScale,this.moodCycleTimer>=6.5)){this.moodCycleTimer-=6.5;const o=["default","opalescent_dawn","golden_hour","blood_eclipse","ultraviolet_midnight","glacial_cryo"],i=o.indexOf(this.lightMood);this.lightMood=o[(i+1)%o.length],this.applyLightMoodToScene(!1)}const e=this.lightTarget,a=1-Math.exp(-3.4*t);this.fog.color.lerp(e.fogColor,a),this.fog.density+=(e.fogDensity-this.fog.density)*a,this.scene.background instanceof L&&this.scene.background.lerp(e.bgColor,a),this.sun.color.lerp(e.sunColor,a),this.sun.intensity+=(e.sunIntensity-this.sun.intensity)*a,this.hemi.color.lerp(e.hemiSky,a),this.hemi.groundColor.lerp(e.hemiGround,a),this.hemi.intensity+=(e.hemiIntensity-this.hemi.intensity)*a,this.waterMat.uniforms.uWaterTint.value.lerp(e.waterTint,a),this.waterMat.uniforms.uWaterGlow.value.lerp(e.waterGlow,a),this.waterMat.uniforms.uFogColor.value.copy(this.fog.color),this.waterMat.uniforms.uFogDensity.value=this.fog.density}setWarmth(t){this.warmth01=ke(t/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.atmosphereFx.setWarmth(this.warmth01),this.rig?.setWarmth(this.warmth01),this.applyLightMoodToScene(!0)}setMirrorPruned(t){this.mirrorPruned=t,this.rig?.setMirrorPruned(t)}setAutoGlide(t){t&&!this.autoGlide&&this.alignGlide(),this.autoGlide=t}alignGlide(){this.glideAngle=Math.hypot(this.posX,this.posZ)<.1?this.yaw+Math.PI:Math.atan2(this.posX,this.posZ)}isAutoGlide(){return this.autoGlide}setTouchWalk(t){this.touchWalkForward=t}setDreamWarp(t){this.dreamWarpOn=t}isDreamWarp(){return this.dreamWarpOn}setCameraRigMode(t){this.camRigMode=t}getCameraRigMode(){return this.camRigMode}setLoupeMode(t){this.loupeOn=t,this.blitMat.uniforms.uLoupeOn.value=t?1:0}isLoupeMode(){return this.loupeOn}setLoupeCenter(t,e){this.loupeTarget.set(ke(t,.08,.92),ke(e,.12,.88)),this.loupeSmooth.copy(this.loupeTarget),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)}setTimeScale(t){this.timeScale=ke(t,0,3)}getTimeScale(){return this.timeScale}triggerMemoryPulse(t,e=!1){this.pulseAge=0,this.pulseCold=e?1:0,t?this.pulseOrigin.set(t.x,t.y,t.z):(this.pulseOrigin.copy(this.camera.position),this.pulseOrigin.y=Math.max(1.2,this.pulseOrigin.y)),this.waterMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.postMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.waterMat.uniforms.uPulseCold.value=this.pulseCold,this.postMat.uniforms.uPulseCold.value=this.pulseCold}setActive(t){this.disposed||this.active===t||(this.active=t,t?(this.resize(),this.resetFeedbackBuffers(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onBlurBound(),this.touchWalkForward=!1,this.renderer.domElement.style.cursor="grab"))}resize(t=!1){if(this.disposed||!t&&!this.active&&this.lastW>0)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),o=Math.min(window.devicePixelRatio||1,1.5);if(e===this.lastW&&a===this.lastH&&o===this.lastDpr)return;this.lastW=e,this.lastH=a,this.lastDpr=o,this.renderer.setDrawingBufferSize(e,a,o),this.camera.aspect=e/a,this.camera.updateProjectionMatrix();const i=e*o,r=a*o,n=Math.min(1,1680/Math.max(1,i),980/Math.max(1,r)),l=Math.max(1,Math.round(i*n)),h=Math.max(1,Math.round(r*n));this.sceneTarget.setSize(l,h),this.fbTargets[0].setSize(l,h),this.fbTargets[1].setSize(l,h),this.leftTarget?.setSize(l,h),this.postMat.uniforms.uResolution.value.set(l,h),this.blitMat.uniforms.uResolution.value.set(l,h),this.resetFeedbackBuffers()}bindEvents(){const t=this.renderer.domElement;t.addEventListener("pointerdown",this.onPointerDownBound),t.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(t){!this.active||t.button!==0||(this.dragging=!0,this.dragLastX=t.clientX,this.dragLastY=t.clientY,this.dragMovedPx=0,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(t){if(!this.active)return;if(this.loupeOn){const o=this.renderer.domElement.getBoundingClientRect();o.width>1&&o.height>1&&this.loupeTarget.set(ke((t.clientX-o.left)/o.width,.08,.92),ke(1-(t.clientY-o.top)/o.height,.12,.88))}if(!this.dragging)return;const e=t.clientX-this.dragLastX,a=t.clientY-this.dragLastY;this.dragMovedPx+=Math.hypot(e,a),this.dragLastX=t.clientX,this.dragLastY=t.clientY,this.yaw-=e*.0042,this.pitch=ke(this.pitch-a*.0032,-.95,1.05)}triggerClickRipple(t){const e=this.renderer.domElement.getBoundingClientRect();if(e.width<1||e.height<1)return;const a=new ut((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1);this.raycaster.setFromCamera(a,this.camera);const o=new O;let i;if(this.raycaster.ray.intersectPlane(this.waterPlane,o)){const n=o.clone().sub(this.camera.position);n.length()>26&&(n.setLength(26),o.copy(this.camera.position).add(n),o.y=.2),i={x:o.x,y:.4,z:o.z}}const r=this.warmth01<.45;this.triggerMemoryPulse(i,r),this.callbacks.onWaterPulse?.(r)}handleKeyDown(t){if(!this.active||t.target instanceof HTMLInputElement||t.target instanceof HTMLTextAreaElement)return;const e=t.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(e)&&this.keys.add(e)}handleKeyUp(t){this.keys.delete(t.key.toLowerCase())}stepWalker(t){const e=(...d)=>d.some(p=>this.keys.has(p))?1:0,a=e("arrowleft")-e("arrowright");this.yaw+=a*t*1.48;const o=e("w","arrowup")-e("s","arrowdown")+(this.touchWalkForward?1:0),i=e("d")-e("a");if(o===0&&i===0){this.autoGlide&&!this.reducedMotion&&this.stepAutoGlide(t);return}const r=Math.hypot(o,i),n=(e("shift")?7.6:4.2)*t/r,l=this.posX+(i*Math.cos(this.yaw)-o*Math.sin(this.yaw))*n,h=this.posZ+(-i*Math.sin(this.yaw)-o*Math.cos(this.yaw))*n,c=this.clampWalkPosition(l,h);this.stride+=Math.hypot(c.x-this.posX,c.z-this.posZ),this.posX=c.x,this.posZ=c.z,this.autoGlide&&this.alignGlide()}stepAutoGlide(t){const e=this.rig?.walkBounds;if(!e)return;if(e.kind==="corridor"){const d=Math.max(e.minZ+3.2,4.5),p=Math.min(e.maxZ-2,42);let f=this.posZ+this.glideDir*t*2.15;f<=d?(f=d,this.glideDir=1):f>=p&&(f=p,this.glideDir=-1);const m=e.curveFn(f);if(this.stride+=Math.hypot(m-this.posX,f-this.posZ),this.posX=m,this.posZ=f,!this.dragging){const u=ke(f+this.glideDir*7.5,0,e.maxZ),g=e.curveFn(u),v=Math.atan2(-(g-m),-(u-f))+Math.sin(this.elapsed*.42)*.18,b=Math.atan2(Math.sin(v-this.yaw),Math.cos(v-this.yaw));this.yaw+=b*(1-Math.exp(-2.2*t))}return}this.glideAngle+=t*.1;const a=Math.sin(this.glideAngle),o=Math.cos(this.glideAngle),i=5.6+5.9*Math.cos(2*this.glideAngle)**10,r=a*i-this.posX,n=o*i-this.posZ,l=Math.hypot(r,n),h=Math.min(1-Math.exp(-2*t),2.4*t/Math.max(l,.001)),c=this.clampWalkPosition(this.posX+r*h,this.posZ+n*h);this.stride+=Math.hypot(c.x-this.posX,c.z-this.posZ),this.posX=c.x,this.posZ=c.z,!this.dragging&&this.aimHubGlide(t,a,o,r,n)}aimHubGlide(t,e,a,o,i){let r=e*.25,n=a*.25,l=0;for(const m of this.getLandmarks()){if(m.id==="spawn"||m.id==="mirror"&&this.mirrorPruned)continue;const{x:u,y:g,z:v}=m.lookAt,y=Math.max(0,(e*u+a*v)/Math.max(.01,Math.hypot(u,v)))**4/Math.max(.1,Math.hypot(u-this.posX,v-this.posZ));r+=(u-this.posX)*y,n+=(v-this.posZ)*y,l+=(g-1.78)*y}const h=.22/Math.max(Math.hypot(o,i),.25),d=Math.atan2(-r-o*h,-n-i*h)-this.yaw,p=1-Math.exp(-1.35*t);this.yaw+=ke(Math.atan2(Math.sin(d),Math.cos(d)),-.42,.42)*p;const f=Math.atan2(l,Math.hypot(r,n))+.022*Math.sin(this.elapsed*.36);this.pitch+=(f-this.pitch)*p}clampWalkPosition(t,e){const a=this.rig?.walkBounds;if(!a)return{x:t,z:e};if(a.kind==="corridor"){const v=Math.max(a.minZ,1.35),b=ke(e,v,a.maxZ),y=a.curveFn(b);return{x:ke(t,y-a.halfWidth,y+a.halfWidth),z:b}}const o=Math.max(8.5,a.maxRadius-1.35),i=Math.hypot(t,e);if(i<=a.plazaRadius)return{x:t,z:e};const r=Math.abs(t)<=a.armHalfWidth&&Math.abs(e)<=o,n=Math.abs(e)<=a.armHalfWidth&&Math.abs(t)<=o;if(r||n)return{x:t,z:e};const l=t/Math.max(i,.001)*a.plazaRadius,h=e/Math.max(i,.001)*a.plazaRadius,c=Math.hypot(t-l,e-h),d=ke(t,-a.armHalfWidth,a.armHalfWidth),p=ke(e,-o,o),f=Math.hypot(t-d,e-p),m=ke(t,-o,o),u=ke(e,-a.armHalfWidth,a.armHalfWidth),g=Math.hypot(t-m,e-u);return c<=f&&c<=g?{x:l,z:h}:f<=g?{x:d,z:p}:{x:m,z:u}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const t=this.camera.position;for(const i of this.rig.echoes)if(Math.hypot(t.x-i.position.x,t.z-i.position.z)<=i.radius){const n=this.echoCooldowns.get(i.id)??-99;this.elapsed-n>9&&(this.echoCooldowns.set(i.id,this.elapsed),this.callbacks.onEchoTriggered?.(i))}let e=null,a=1/0;for(const i of this.rig.landmarks){if(i.id==="spawn"||i.id==="mirror"&&this.mirrorPruned)continue;const r=Math.hypot(t.x-i.lookAt.x,t.z-i.lookAt.z);r<a&&(a=r,e=i)}const o=e&&a<6.5?e.id:null;return o!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=o,this.callbacks.onLandmarkProximity?.(o?e:null,a)),e?ke((6.8-a)/4.2,0,1):0}loop=t=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.08,Math.max(.001,(t-this.lastMs)/1e3));this.lastMs=t,this.elapsed+=e,this.worldTime+=e*this.timeScale,this.loupeOn&&(this.loupeSmooth.lerp(this.loupeTarget,1-Math.exp(-12*e)),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)),this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(e),this.stepLightMoodCrossfade(e);const a=Math.hypot(this.posX-this.prevPosX,this.posZ-this.prevPosZ),o=Math.hypot(this.yaw-this.prevYaw,this.pitch-this.prevPitch),i=ke((a*1.4+o*3.8)/Math.max(e,.016)*.14,0,1);this.motionEnergy+=(i-this.motionEnergy)*(1-Math.exp(-6*e)),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch;const r=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,n=this.dreamWarpOn&&!this.reducedMotion?1:0;this.dreamWarpAmt+=(n-this.dreamWarpAmt)*(1-Math.exp(-2.8*e)),this.postMat.uniforms.uDreamWarp.value=this.dreamWarpAmt;const l=58+(this.dreamWarpAmt>.002?Math.sin(this.elapsed*.34)*2.2*this.dreamWarpAmt:0);Math.abs(this.camera.fov-l)>.01&&(this.camera.fov=l,this.camera.updateProjectionMatrix());const h=this.autoGlide&&!this.reducedMotion?1:0;this.glideWeight+=(h-this.glideWeight)*(1-Math.exp(-1.6*e));const d=(this.dreamWarpAmt>.002?(Math.sin(this.elapsed*.28)*.026+Math.cos(this.elapsed*.47)*.011)*this.dreamWarpAmt:0)+this.glideWeight*.009*Math.sin(this.elapsed*.29),p=this.camRigMode==="aerial"?8.6:this.camRigMode==="levitate"?2.85:0,f=this.camRigMode==="aerial"?-.34:this.camRigMode==="levitate"?-.14:0,m=1-Math.exp(-2.4*e);this.curCamExtraY+=(p-this.curCamExtraY)*m,this.curCamPitchBias+=(f-this.curCamPitchBias)*m;const u=se.lerp(Math.sin(this.elapsed*.62)*.24,Math.sin(this.elapsed*.24)*.6,this.glideWeight),g=this.dreamWarpAmt*(.12+.06*Math.sin(this.elapsed*.55))+(this.reducedMotion?0:u*se.smoothstep(this.curCamExtraY,.2,1.2)),v=this.reducedMotion||this.curCamExtraY>1.2?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,r+1.66+this.curCamExtraY+v+g,this.posZ),this.camera.rotation.set(ke(this.pitch+this.curCamPitchBias,-1.08,1.05),this.yaw,d,"YXZ"),this.camera.updateMatrixWorld(!0);const b=this.checkEchoesAndLandmarks();if(!this.active||this.disposed)return;const y=this.reducedMotion||this.timeScale===0;if(this.rig?.update(this.worldTime,this.camera.position,y),this.atmosphereFx.update(this.worldTime,this.camera.position,y),this.waterMat.uniforms.uTime.value=this.worldTime,this.pulseAge>=0){this.pulseAge+=e;const T=3.2;if(this.pulseAge>=T)this.pulseAge=-1,this.waterMat.uniforms.uPulseStrength.value=0,this.postMat.uniforms.uPulseStrength.value=0;else{const P=this.pulseAge/T,A=1.2+Math.pow(P,.78)*58,$=Math.sin(Math.min(1,P/.14)*(Math.PI*.5))*Math.pow(1-P,1.35);this.waterMat.uniforms.uPulseRadius.value=A,this.waterMat.uniforms.uPulseStrength.value=$,this.postMat.uniforms.uPulseRadius.value=A,this.postMat.uniforms.uPulseStrength.value=$}}this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera);const x=this.fbTargets[this.fbReadIdx],w=this.fbTargets[1-this.fbReadIdx];this.postMat.uniforms.uTime.value=this.worldTime,this.postMat.uniforms.uApproach.value=b,this.postMat.uniforms.uMotion.value=this.motionEnergy,this.postMat.uniforms.uInvProjection.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uCameraWorld.value.copy(this.camera.matrixWorld),this.postMat.uniforms.uCameraPos.value.copy(this.camera.position);let S=this.sceneTarget.texture;if(this.quadMatrixOn){const T=w.width,P=w.height,A=Math.max(1,Math.floor(T/2)),$=Math.max(1,Math.floor(P/2)),ee=Math.max(1,T-A),V=Math.max(1,P-$),D=this.postMat.uniforms.uResolution.value,q=D.x,N=D.y,te=[[0,$,A,V,this.quadFilters[0]],[A,$,ee,V,this.quadFilters[1]],[0,0,A,$,this.quadFilters[2]],[A,0,ee,$,this.quadFilters[3]]];this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,w.scissorTest=!0;for(const[ne,ue,qe,oe,rs]of te)this.postMat.uniforms.uFilterMode.value=Ps[rs],D.set(qe,oe),w.viewport.set(ne,ue,qe,oe),w.scissor.set(ne,ue,qe,oe),this.renderer.setRenderTarget(w),this.renderer.render(this.postScene,this.postCam);w.scissorTest=!1,w.viewport.set(0,0,T,P),w.scissor.set(0,0,T,P),D.set(q,N),this.postMat.uniforms.uFilterMode.value=Ps[this.filterId],this.feedbackPrimed=!1}else this.postMat.uniforms.uPrevFrame.value=this.supportsHalfFloat&&this.feedbackPrimed?x.texture:this.sceneTarget.texture,this.renderer.setRenderTarget(w),this.renderer.render(this.postScene,this.postCam),this.feedbackPrimed=!0,this.fbReadIdx=1-this.fbReadIdx,(this.splitX>.005||this.blendModeOn||this.loupeOn)&&this.leftFilterId!=="raw"&&this.leftTarget&&(this.postMat.uniforms.uFilterMode.value=Ps[this.leftFilterId],this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,this.renderer.setRenderTarget(this.leftTarget),this.renderer.render(this.postScene,this.postCam),this.postMat.uniforms.uFilterMode.value=Ps[this.filterId],S=this.leftTarget.texture);const k=this.callbacks.getAudioEnergy?this.callbacks.getAudioEnergy():0;if(!this.active||this.disposed)return;const M=this.hueShiftDeg*Math.PI/180;this.blitMat.uniforms.uHueShift.value=this.chromaDriftOn&&!this.reducedMotion?M+this.elapsed*.165:M,this.blitMat.uniforms.uAudioPulse.value=k,this.blitMat.uniforms.uFiltered.value=w.texture,this.blitMat.uniforms.uRawScene.value=S,this.blitMat.uniforms.uTime.value=this.elapsed,this.blitMat.uniforms.uApproach.value=b,this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=0,this.blitMat.uniforms.uBlendMode.value=0,this.blitMat.uniforms.uLoupeOn.value=0),this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=this.blendModeOn?1:0,this.blitMat.uniforms.uLoupeOn.value=this.loupeOn?1:0)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onPointerDownBound),t.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.scene.remove(this.atmosphereFx.root),this.atmosphereFx.dispose(),this.water.geometry.dispose(),this.water.dispose(),this.sceneTarget.dispose(),this.fbTargets[0].dispose(),this.fbTargets[1].dispose(),this.leftTarget?.dispose(),this.leftTarget=null,this.postGeo.dispose(),this.postMat.dispose(),this.blitMat.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),t.remove()}}const Je=Math.PI*2,qa="#95e3ff",Ba="#ffd397";function Oa(s,t,e=0,a=Je){s.beginPath(),s.arc(0,0,t,e,a),s.stroke()}class H0{constructor(t,e=!0){this.showReadouts=e,this.container=t,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",Object.assign(this.canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.container.appendChild(this.canvas);const a=this.canvas.getContext("2d");if(!a)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=a,this.smacsImg.src=cn;let o=14197;const i=()=>(o=1664525*o+1013904223>>>0,o/4294967296);this.motes=Array.from({length:84},()=>({x:i(),phase:i(),speed:.45+i()*.65,size:.7+Math.pow(i(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),this.resize()}container;canvas;ctx;motes;smacsImg=new Image;kind="none";warmth01=.9;voiceLevel=0;overseerPhaseLabel="01 · COLD START";centeredLayout=!1;width=1280;height=720;dpr=1;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();fillText(t,e,a,o){this.showReadouts&&t.fillText(e,a,o)}readout(t,e,a,o,i){this.showReadouts&&(t.globalCompositeOperation="source-over",t.globalAlpha=1,t.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",t.textAlign="center",t.fillStyle="#bceaff",t.shadowColor="#020912",t.shadowBlur=4,t.fillText(e,a,o,i))}setKind(t){this.kind=t,this.canvas.style.display=t==="none"?"none":"block",this.setActive(t!=="none")}setWarmth(t){this.warmth01=Math.max(0,Math.min(1,t/100))}setVoiceLevel(t){this.voiceLevel=Math.max(0,Math.min(1,t))}setLockProgress(t){}setOverseerPhaseLabel(t){this.overseerPhaseLabel=t.toUpperCase()}setCenteredLayout(t){this.centeredLayout=t}setActive(t){this.disposed||this.active===t||(this.active=t,t?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),e=Math.max(1,this.container.clientHeight||window.innerHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.width=t,this.height=e,this.dpr=a,this.canvas.width=Math.round(t*a),this.canvas.height=Math.round(e*a)}loop=t=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.08,Math.max(.001,(t-this.lastMs)/1e3));this.lastMs=t,this.elapsed+=e;const a=this.ctx,o=this.width,i=this.height;switch(a.setTransform(this.dpr,0,0,this.dpr,0,0),a.clearRect(0,0,o,i),this.kind){case"dream_motes_warm":this.drawDreamMotes(a,o,i,!1,1);break;case"dream_motes_whisper":this.drawDreamMotes(a,o,i,!1,.45);break;case"dream_motes_halo":this.drawDreamMotes(a,o,i,!0,.62);break;case"overseer_zeiss_glass":this.drawOverseerZeissGlass(a,o,i);break;case"overseer_orrery_rings":this.drawOverseerOrrery(a,o,i);break;case"sky_zeiss":this.drawSkyZeissReticle(a,o,i);break;case"instrument_quantum_interferometer":this.drawInstrumentPlate(a,o,i);break}};drawDreamMotes(t,e,a,o,i){const r=this.elapsed,n=this.warmth01;if(o){const h=(.065+this.voiceLevel*.095)*(.7+.3*i),c=e*.34,d=a*.48,p=t.createRadialGradient(c,d,a*.08,c,d,a*.56);p.addColorStop(0,n>.45?`rgba(244, 186, 112, ${h.toFixed(3)})`:`rgba(136, 198, 232, ${h.toFixed(3)})`),p.addColorStop(1,"rgba(0,0,0,0)"),t.save(),t.globalCompositeOperation="screen",t.fillStyle=p,t.fillRect(0,0,e*.72,a),t.restore()}t.save(),t.globalCompositeOperation="lighter",t.fillStyle=n>.45?"#ffd089":"#a8d6f0";const l=Math.max(24,Math.floor(this.motes.length*(.45+.55*i)));for(let h=0;h<l;h++){const c=this.motes[h],d=(c.phase+r*c.speed*.052)%1,p=c.x*e*.64+Math.sin(d*7+c.phase*18)*14,f=(1-d)*a*.96,m=1-Math.max(0,(p/e-.5)/.16);t.globalAlpha=Math.sin(d*Math.PI)*.32*i*Math.max(0,m),t.fillRect(p,f,c.size,c.size)}t.strokeStyle=n>.45?"#ffe3b8":"#b8d8eb",t.lineWidth=5.5;for(const[h,c]of[[e*.25,a*.63],[e*.4,a*.66]])for(let d=0;d<14;d++){const p=(r*.19+d/14)%1,f=h-p*28+Math.sin(p*9+r*1.05+h)*p*18,m=c-p*115;t.globalAlpha=.03*i*Math.sin(p*Math.PI)*(.4+.6*n),t.beginPath(),t.ellipse(f,m,4+p*12,16,.35*Math.sin(r+p*8),0,Je),t.stroke()}t.restore()}drawOverseerZeissGlass(t,e,a){const o=this.centeredLayout?e*.5:e*.315,i=this.centeredLayout?a*.5:a*.475,r=Math.min(e*.24,a*.335),n=this.elapsed;t.save(),t.translate(o,i),t.strokeStyle="rgba(154, 214, 242, 0.26)",t.lineWidth=1,t.beginPath(),t.arc(0,0,r,0,Je),t.stroke(),t.save(),t.rotate(n*.035),t.strokeStyle="rgba(154, 214, 242, 0.34)",t.setLineDash([4,10]),t.beginPath(),t.arc(0,0,r*.84,0,Je),t.stroke(),t.setLineDash([]),t.restore();for(let h=0;h<4;h++)t.save(),t.rotate(h*Je/4),t.strokeStyle="rgba(154, 214, 242, 0.44)",t.lineWidth=1,t.beginPath(),t.moveTo(0,-r*.94),t.lineTo(0,-r*1.07),t.stroke(),t.strokeStyle="rgba(244, 183, 112, 0.52)",t.lineWidth=1.4,t.beginPath(),t.arc(0,0,r*1.03,-.09,.09),t.stroke(),t.restore();t.strokeStyle="rgba(168, 222, 246, 0.22)",t.lineWidth=1;for(let h=0;h<72;h++){const c=h/72*Je,d=h%6===0;t.save(),t.rotate(c),t.beginPath(),t.moveTo(0,-r*.99),t.lineTo(0,-r*(d?.94:.965)),t.stroke(),t.restore()}const l=.28+this.voiceLevel*.42;t.strokeStyle="rgba(130, 214, 244, 0.62)",t.lineWidth=1.8,t.beginPath(),t.arc(0,0,r*1.06,Math.PI*.5-l,Math.PI*.5+l),t.stroke(),t.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle="rgba(170, 222, 244, 0.76)",t.textAlign="center",this.fillText(t,`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`,0,r*.76),t.fillStyle="rgba(244, 183, 112, 0.64)",this.fillText(t,"R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419",0,r*.83),t.restore()}drawOverseerOrrery(t,e,a){const o=this.centeredLayout?e*.5:e*.315,i=this.centeredLayout?a*.5:a*.475,r=Math.min(e*.25,a*.36),n=this.elapsed,l=1+this.voiceLevel*.35;t.save(),t.translate(o,i),t.globalCompositeOperation="screen";const h=[{rad:r*.54,tilt:-.22,speed:.38,color:Ba,label:"SOL"},{rad:r*.72,tilt:.18,speed:-.24,color:qa,label:"α CENTAURI",dash:[6,8]},{rad:r*.88,tilt:-.08,speed:.15,color:Ba,label:"10.0 LY SHELL"},{rad:r*1.04,tilt:.28,speed:-.11,color:"#9cf0d4",label:"1419 ⇄ 1420",dash:[3,6]}];for(let c=0;c<h.length;c++){const d=h[c];t.save(),t.rotate(d.tilt),t.strokeStyle=d.color,t.globalAlpha=.24+(c===2?.14:0),t.lineWidth=c===2?1.3:.9,d.dash&&t.setLineDash(d.dash),t.beginPath(),t.ellipse(0,0,d.rad,d.rad*(.48+c*.13),0,0,Je),t.stroke(),t.setLineDash([]);const p=n*d.speed+c*1.7,f=Math.cos(p)*d.rad,m=Math.sin(p)*d.rad*(.48+c*.13),u=t.createRadialGradient(f,m,0,f,m,9*l);u.addColorStop(0,"#fff9ee"),u.addColorStop(.45,d.color),u.addColorStop(1,"rgba(0,0,0,0)"),t.globalAlpha=.82,t.fillStyle=u,t.beginPath(),t.arc(f,m,9*l,0,Je),t.fill(),t.globalAlpha=.62,t.font="500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle=d.color,t.textAlign="left",this.fillText(t,d.label,f+9,m+3),t.restore()}t.strokeStyle="rgba(154, 214, 242, 0.34)",t.lineWidth=.9;for(let c=0;c<24;c++){const d=c/24*Je;t.save(),t.rotate(d),t.beginPath(),t.moveTo(0,-r*1.07),t.lineTo(0,-r*(c%6===0?1.13:1.095)),t.stroke(),t.restore()}this.readout(t,`EPHEMERIS ORRERY · 41,802 YR · ${this.overseerPhaseLabel}`,0,r*.96,e*.56),t.restore()}drawSkyZeissReticle(t,e,a){const o=e*.5,i=a*.5,r=Math.min(e,a)*.38,n=t.createRadialGradient(o,i,r*.65,o,i,Math.hypot(e,a)*.56);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(2,6,14,0.58)"),t.fillStyle=n,t.fillRect(0,0,e,a),t.save(),t.translate(o,i),t.strokeStyle="rgba(186, 218, 242, 0.28)",t.lineWidth=1,t.beginPath(),t.arc(0,0,r*.55,0,Je),t.stroke(),t.setLineDash([2,8]),t.beginPath(),t.arc(0,0,r*.78,0,Je),t.stroke(),t.setLineDash([]),t.fillStyle="#ebb062",t.beginPath(),t.arc(0,0,2.2,0,Je),t.fill(),t.restore()}drawInterferometer(t,e){const a=this.elapsed,o=1-this.warmth01,i=a*.065+.04*Math.sin(a*.86);t.globalCompositeOperation="screen";const r=t.createRadialGradient(0,0,e*.74,0,0,e*1.12);r.addColorStop(0,"#78caff00"),r.addColorStop(.7,"#73beff26"),r.addColorStop(.79,"#bfdeff40"),r.addColorStop(1,"#8799ff00"),t.fillStyle=r,t.fillRect(-e*1.12,-e*1.12,e*2.24,e*2.24);for(let n=0;n<16;n++){const l=(n/16+i)%1,h=Math.sin(l*Math.PI)**2,c=e*Math.sqrt(.48+.57*l);t.strokeStyle=n%2?Ba:qa,t.globalAlpha=h*(n%2?.29:.48),t.lineWidth=n%2?.85:1.15,Oa(t,c),t.lineWidth=e*.016,t.globalAlpha*=.24,t.stroke()}t.globalAlpha=.72,t.strokeStyle=qa,t.lineWidth=1.25,Oa(t,e*1.03),t.globalAlpha=.32,t.lineWidth=.8,Oa(t,e*1.075);for(let n=0;n<2;n++){t.save(),t.rotate(n*Je/4);const l=n?Ba:qa;t.fillStyle=l,t.globalAlpha=.34,t.fillRect(-e*1.05,-.5,2.1*e,1),t.strokeStyle=l;for(let h=0;h<2;h++){t.rotate(Math.PI),t.lineWidth=2.2,t.globalAlpha=.9,Oa(t,e*1.05,-.055,.055);const c=(a*.24+n*.25)%1;t.globalAlpha=Math.sin(c*Math.PI)*.84,t.fillRect(e*c,-1,e*.05,2)}t.restore()}t.fillStyle="#e0f9ff";for(let n=0;n<60;n++){const l=this.motes[n],h=(.5+.5*Math.sin(a*l.speed*1.8+Je*l.phase))**4,c=e*(.005+.014*o)*l.size*(.6+h);t.save(),t.rotate((n+l.x)*Je/60),t.translate(0,e*(1.025+.05*l.phase)),t.globalAlpha=(.24+.74*o)*(.28+.72*h),t.beginPath();for(let d=0;d<12;d++){const p=c*(d%2?.13:d%6?.58:1);t.lineTo(Math.cos(d*Je/12)*p,Math.sin(d*Je/12)*p)}t.fill(),t.restore()}this.readout(t,"MICHELSON CRYO-INTERFEROMETER · Δφ LOCK · SMACS 0723",0,e*1.17,this.width*.7)}drawInstrumentPlate(t,e,a){const o=this.centeredLayout?e*.5:e*.62,i=a*.5,r=Math.min(e*.32,a*.4);t.fillStyle="#04070d",t.fillRect(0,0,e,a),t.save(),t.translate(o,i),t.save(),t.beginPath(),t.arc(0,0,r,0,Je),t.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&t.drawImage(this.smacsImg,-r*1.08,-r*1.08,r*2.16,r*2.16);const n=t.createRadialGradient(0,0,r*.62,0,0,r*1.02);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(2,6,12,0.78)"),t.fillStyle=n,t.fillRect(-r,-r,r*2,r*2),t.restore(),this.drawInterferometer(t,r),t.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}const ve=Math.PI*2;function G0(s,t){const{c:e,cx:a,cy:o,R:i,t:r,u:n,v:l,lock:h,warm:c,accent:d,accentSoft:p,second:f,pointerX:m,pointerY:u}=t;switch(s){case"constellation_recall":{const g=(n-.5)*Math.PI*1.1,v=(l-.5)*i*.34;e.strokeStyle=p;for(let y=1;y<=4;y++)e.beginPath(),e.arc(a,o,y/4*i*1.06,0,ve),e.stroke();e.save(),e.translate(a,o),e.rotate(g),e.strokeStyle=d,e.lineWidth=1.6,e.beginPath(),e.arc(0,-i*.18+v*.35,i*.72,0,ve),e.stroke();for(let y=0;y<48;y++){const x=y/48*ve,w=y%4===0?i*.96:i*1.01;e.strokeStyle=y%4===0?d:p,e.lineWidth=y%4===0?1.3:.7,e.beginPath(),e.moveTo(Math.cos(x)*w,Math.sin(x)*w),e.lineTo(Math.cos(x)*i*1.06,Math.sin(x)*i*1.06),e.stroke()}const b=[[-.58,-.34,"α"],[-.18,-.46,"β"],[.22,-.22,"γ"],[.54,-.4,"δ"],[.42,.24,"ε"],[-.08,.38,"ζ"],[-.48,.16,"η"]];return e.strokeStyle=h>.7?"#8be9c0":f,e.lineWidth=1.3+h*1.2,e.beginPath(),b.forEach(([y,x],w)=>{const S=y*i,k=x*i+v*.25;w===0?e.moveTo(S,k):e.lineTo(S,k)}),e.closePath(),e.stroke(),e.setLineDash([4,4]),e.strokeStyle=p,e.beginPath(),e.moveTo(b[0][0]*i,b[0][1]*i+v*.25),e.lineTo(b[4][0]*i,b[4][1]*i+v*.25),e.moveTo(b[1][0]*i,b[1][1]*i+v*.25),e.lineTo(b[5][0]*i,b[5][1]*i+v*.25),e.stroke(),e.setLineDash([]),b.forEach(([y,x,w],S)=>{const k=y*i,M=x*i+v*.25;e.fillStyle=S%2===0?"#fff6e0":d,e.beginPath(),e.arc(k,M,3.6+h*1.8,0,ve),e.fill(),e.font="500 10px ui-monospace, monospace",e.fillStyle=f,e.fillText(w,k+8,M-6)}),e.restore(),!0}case"blink_spotter":{const g=i*2.5,v=i*1.48;e.strokeStyle=p,e.strokeRect(a-g*.5,o-v*.5,g,v);const b=(l-.5)*.95,y=.72+n*.55,x=S=>[a-i*.95+S*i*1.9,o+i*.36-S*i*.48-Math.pow(S-.42,2)*i*(.55+b*.55)];e.setLineDash([5,4]),e.strokeStyle=f,e.lineWidth=1.4,e.beginPath();for(let S=0;S<=60;S++){const[k,M]=x(S/60);S===0?e.moveTo(k,M):e.lineTo(k,M)}return e.stroke(),e.setLineDash([]),["t−3","t−2","t−1","t0","t+1"].forEach((S,k)=>{const M=.1+k*.2*y,[T,P]=x(Math.min(1,M)),A=k===4,$=A?.55+.45*Math.sin(r*4.5):.35+k*.18;e.strokeStyle=A?"#8be9c0":d,e.lineWidth=A?2.2:1.3,e.globalAlpha=$,e.beginPath(),e.arc(T,P,A?15:8+k*1.2,0,ve),e.stroke(),A||(e.fillStyle="#fff5e0",e.beginPath(),e.arc(T,P,3.2,0,ve),e.fill()),e.globalAlpha=.9,e.font="500 10px ui-monospace, monospace",e.fillStyle=A?"#8be9c0":d,e.fillText(S,T-9,P-16)}),e.globalAlpha=1,!0}case"radio_triangulation":{e.strokeStyle=p;for(let y=1;y<=4;y++)e.beginPath(),e.arc(a,o,y/4*i*1.05,0,ve),e.stroke();for(let y=0;y<72;y++){const x=y/72*ve,w=y%6===0?11:4.5;e.strokeStyle=y%6===0?d:p,e.beginPath(),e.moveTo(a+Math.cos(x)*i*1.05,o+Math.sin(x)*i*1.05),e.lineTo(a+Math.cos(x)*(i*1.05+w),o+Math.sin(x)*(i*1.05+w)),e.stroke()}const g=a+Math.cos(.7)*i*.28,v=o+Math.sin(.7)*i*.24;return[.2,1.8,3.5,5].forEach((y,x)=>{const w=a+Math.cos(y)*i*1.05,S=o+Math.sin(y)*i*1.05,k=(1-h)*.42*(x%2===0?1:-1)+(n-.66)*.5,M=Math.atan2(v-S,g-w)+k;e.strokeStyle=h>.72?"#8be9c0":d,e.lineWidth=1.9,e.beginPath(),e.moveTo(w,S),e.lineTo(w+Math.cos(M)*i*1.7,S+Math.sin(M)*i*1.7),e.stroke(),e.setLineDash([5,5]),e.strokeStyle=`rgba(255, 118, 128, ${(.12+(1-l)*.48).toFixed(2)})`,e.lineWidth=1.1,e.beginPath(),e.moveTo(w,S),e.lineTo(w+Math.cos(M+.34)*i*1.5,S+Math.sin(M+.34)*i*1.5),e.stroke(),e.setLineDash([]),e.fillStyle="#fff5e0",e.beginPath(),e.arc(w,S,4.5,0,ve),e.fill()}),e.strokeStyle="#8be9c0",e.lineWidth=2,e.beginPath(),e.arc(g,v,8+Math.sin(r*4)*2.5,0,ve),e.stroke(),!0}case"coronagraph_mask":{const g=Math.max(.28,1.05-h*.62),v=e.createRadialGradient(a,o,i*.14,a,o,i*1.15);v.addColorStop(0,c>.38?`rgba(255, 224, 156, ${(g*.68).toFixed(3)})`:`rgba(154, 228, 255, ${(g*.68).toFixed(3)})`),v.addColorStop(.42,c>.38?`rgba(230, 138, 62, ${(g*.28).toFixed(3)})`:`rgba(68, 148, 226, ${(g*.28).toFixed(3)})`),v.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=v,e.beginPath(),e.arc(a,o,i*1.15,0,ve),e.fill();for(let w=1;w<=7;w++)e.strokeStyle=c>.38?`rgba(255, 212, 146, ${(g*(.62-w*.06)).toFixed(3)})`:`rgba(156, 224, 255, ${(g*(.62-w*.06)).toFixed(3)})`,e.lineWidth=w===1?3:1.3,e.beginPath(),e.arc(a,o,w*i*.16,0,ve),e.stroke();e.strokeStyle=`rgba(255, 240, 210, ${(g*.55).toFixed(3)})`,e.lineWidth=1.2;for(let w=0;w<4;w++){const S=w*(Math.PI/2)+Math.PI/4;e.beginPath(),e.moveTo(a-Math.cos(S)*i*1.15,o-Math.sin(S)*i*1.15),e.lineTo(a+Math.cos(S)*i*1.15,o+Math.sin(S)*i*1.15),e.stroke()}const b=a+(n-.66)*i*.75+m*18,y=o+(l-.52)*i*.55+u*14;return e.fillStyle="#03050a",e.strokeStyle=d,e.lineWidth=2,e.beginPath(),e.arc(b,y,i*.24,0,ve),e.fill(),e.stroke(),[{a:r*.25+.6,d:i*.54,name:"FOM-b"},{a:r*.16+2.8,d:i*.76,name:"FOM-c"},{a:r*.11+4.7,d:i*.94,name:"BELT-1"}].forEach(w=>{const S=a+Math.cos(w.a)*w.d,k=o+Math.sin(w.a)*w.d;e.globalAlpha=.1+h*.9,e.fillStyle="#8be9c0",e.beginPath(),e.arc(S,k,3.6+h*1.5,0,ve),e.fill(),e.strokeStyle="#8be9c0",e.lineWidth=1,e.beginPath(),e.arc(S,k,10,0,ve),e.stroke(),e.font="500 9.5px ui-monospace, monospace",e.fillText(w.name,S+13,k+3)}),e.globalAlpha=1,!0}case"exposure_stacker":{const g=i*1.68,v=i*1.28,b=a+i*.26-g*.5,y=o-v*.5,x=e.createRadialGradient(b+g*.5,y+v*.5,16,b+g*.5,y+v*.5,g*.65);x.addColorStop(0,c>.38?"rgba(180, 96, 36, 0.26)":"rgba(64, 148, 212, 0.22)"),x.addColorStop(1,"rgba(10, 6, 4, 0.85)"),e.fillStyle=x,e.strokeStyle=d,e.lineWidth=1.6,e.fillRect(b,y,g,v),e.strokeRect(b,y,g,v);const w=b+g*.5,S=y+v*.5;for(let M=0;M<2;M++){e.strokeStyle=M===0?d:f,e.globalAlpha=.2+n*.72,e.lineWidth=2.2,e.beginPath();for(let T=0;T<=50;T++){const P=T/50,A=M*Math.PI+P*3.8+r*.08,$=P*i*.48,ee=w+Math.cos(A)*$,V=S+Math.sin(A)*$*.68;T===0?e.moveTo(ee,V):e.lineTo(ee,V)}e.stroke()}e.globalAlpha=.26,e.strokeStyle="#ffd29a",e.lineWidth=1;for(let M=0;M<4;M++){const T=y+24+M*(v/4)+Math.sin(r*1.4+M)*5;e.beginPath(),e.moveTo(b+8,T),e.quadraticCurveTo(w,T+Math.cos(r+M)*8,b+g-8,T),e.stroke()}e.globalAlpha=1;const k=b-i*.72;for(let M=0;M<4;M++){const T=y+M*(v*.255),P=v*.21,A=M===2,$=A&&l>.46;e.strokeStyle=$?"#ff707c":A?"#ffae64":p,e.lineWidth=$?1.8:1,e.strokeRect(k,T,i*.56,P),A&&(e.strokeStyle=$?"rgba(255, 96, 108, 0.35)":"#ff606c",e.lineWidth=2,e.beginPath(),e.moveTo(k+8,T+P-5),e.lineTo(k+i*.56-8,T+5),e.stroke()),e.font="500 9.5px ui-monospace, monospace",e.fillStyle=$?"#ff8b94":d,e.fillText($?`SUB-0${M+1} REJECT`:`SUB-0${M+1} STACK`,k+6,T+14)}return!0}case"cepheid_ladder":{const g=.2+n*.36,v=(1-l)*.35,b=r*.06%g/g,y=b<.22?b/.22:Math.exp(-(b-.22)*3.2),x=a-i*1.02,w=i*(.24+y*.14),S=e.createRadialGradient(x,o,4,x,o,w*1.9);S.addColorStop(0,"#fff9e6"),S.addColorStop(.45,d),S.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=S,e.beginPath(),e.arc(x,o,w*1.9,0,ve),e.fill(),e.strokeStyle=p,e.beginPath(),e.arc(x,o,i*.44,0,ve),e.stroke();const k=i*1.78,M=i*1.18,T=a-i*.38,P=o-M*.5;e.strokeStyle=p,e.strokeRect(T,P,k,M),e.strokeStyle=d,e.lineWidth=2.2,e.beginPath();for(let A=0;A<=150;A++){const $=A/150,ee=($+r*.06)%g/g,V=ee<.22?ee/.22:Math.exp(-(ee-.22)*3.2),D=T+$*k,q=P+M*.68-V*M*.44;A===0?e.moveTo(D,q):e.lineTo(D,q)}e.stroke(),e.setLineDash([4,4]),e.strokeStyle=f,e.lineWidth=1.4,e.beginPath();for(let A=0;A<=150;A++){const $=A/150,ee=($+r*.06)%g/g,V=ee<.22?ee/.22:Math.exp(-(ee-.22)*3.2),D=T+$*k,q=P+M*(.76+v*.14)-V*M*(.36-v*.15);A===0?e.moveTo(D,q):e.lineTo(D,q)}return e.stroke(),e.setLineDash([]),e.font="500 10px ui-monospace, monospace",e.fillStyle=d,e.fillText(`LEAVITT LAW · P = ${(3.4+n*28).toFixed(1)}d · D = ${(7.2+h*.4).toFixed(2)} Mpc`,T+12,P+18),!0}case"supernova_echoes":{const g=Math.max(.06,1.05-n*.96),v=(l-.5)*i*.45;for(let x=0;x<3;x++){const w=i*(.28+x*.26)*g,S=a+(x-1)*v*.35,k=o+(x-1)*14;e.strokeStyle=x===1?d:f,e.lineWidth=x===1?2.4:1.4,e.globalAlpha=.45+h*.5,e.beginPath(),e.ellipse(S,k,w,w*.86,.2*x,0,ve),e.stroke(),e.setLineDash([3,5]),e.beginPath(),e.moveTo(a-i*1.1,k+w*.6),e.quadraticCurveTo(S,k-w*1.1,a+i*1.1,k+w*.6),e.stroke(),e.setLineDash([])}const b=Math.max(0,1-g);e.globalAlpha=1;const y=e.createRadialGradient(a,o,2,a,o,24+b*58);return y.addColorStop(0,"#ffffff"),y.addColorStop(.35,d),y.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=y,e.beginPath(),e.arc(a,o,24+b*58,0,ve),e.fill(),!0}case"horizon_seam_stitcher":{const g=(n-.66)*i*.9,v=(l-.52)*i*.52,b=(l-.52)*.35,y=[[-.55,-.32,9],[-.14,.22,13],[.28,-.26,11],[.58,.28,8],[.05,-.04,15]];e.setLineDash([6,4]),e.strokeStyle=h>.78?"#ffffff":p,e.lineWidth=h>.78?2:1.1,e.beginPath(),e.moveTo(a,o-i*.95),e.lineTo(a,o+i*.95),e.stroke(),e.setLineDash([]);const x=(w,S,k,M)=>{e.save(),e.translate(a+w,o+S),e.rotate(k),e.strokeStyle=M,e.lineWidth=1.4,e.strokeRect(-i*.92,-i*.62,i*1.84,i*1.24),y.forEach(([T,P,A])=>{e.beginPath(),e.ellipse(T*i,P*i,A*1.35,A*.72,.4,0,ve),e.stroke(),e.fillStyle=M,e.beginPath(),e.arc(T*i,P*i,2.5,0,ve),e.fill()}),e.restore()};return e.globalCompositeOperation="lighter",x(-g*.5,-v*.5,-b*.5,"#5ad6ff"),x(g*.5,v*.5,b*.5,"#ffb45a"),e.globalCompositeOperation="source-over",!0}case"parallax_depth":{const g=n*ve+r*.7,v=l;e.strokeStyle=p,e.beginPath(),e.moveTo(a-i*1.15,o),e.lineTo(a+i*1.15,o),e.moveTo(a,o-i*.85),e.lineTo(a,o+i*.85),e.stroke(),[{x:-.62,y:-.34,amp:.24,label:"12 pc"},{x:.48,y:-.28,amp:.16,label:"28 pc"},{x:-.36,y:.36,amp:.1,label:"64 pc"},{x:.54,y:.34,amp:.05,label:"180 pc"}].forEach((S,k)=>{const M=a+S.x*i,T=o+S.y*i,P=S.amp*i*(.7+v*.6),A=P*.46;e.strokeStyle=k===0?d:f,e.lineWidth=k===0?1.8:1.1,e.beginPath();for(let V=0;V<=48;V++){const D=V/48*ve,q=M+Math.cos(D)*P,N=T+Math.sin(D*2)*A*.65;V===0?e.moveTo(q,N):e.lineTo(q,N)}e.stroke();const $=M+Math.cos(g)*P,ee=T+Math.sin(g*2)*A*.65;e.fillStyle="#fff5e0",e.beginPath(),e.arc($,ee,3.8,0,ve),e.fill(),e.font="500 9.5px ui-monospace, monospace",e.fillStyle=d,e.fillText(S.label,M+P+6,T+3)}),e.setLineDash([5,4]),e.strokeStyle="#ff7280",e.lineWidth=1.6,e.beginPath(),e.moveTo(a-i*.85,o+i*.58),e.lineTo(a+i*.88,o-i*.46),e.stroke(),e.setLineDash([]);const y=(n+r*.08)%1,x=a-i*.85+y*i*1.73,w=o+i*.58-y*i*1.04;return e.fillStyle="#ff7280",e.beginPath(),e.arc(x,w,4.5,0,ve),e.fill(),!0}default:return!1}}const K=Math.PI*2;function U0(s,t){const{c:e,cx:a,cy:o,R:i,t:r,u:n,v:l,lock:h,warm:c,accent:d,accentSoft:p,second:f}=t;switch(s){case"wave_shaper":{const m=2+n*5,u=1+l*5;e.strokeStyle=d,e.lineWidth=1.6,e.beginPath(),e.arc(a,o,i,0,K),e.stroke(),e.strokeStyle=p,e.lineWidth=1,e.beginPath(),e.arc(a,o,i*1.09,0,K),e.stroke();for(let g=0;g<72;g++){const v=g/72*K,b=g%6===0?9:4;e.strokeStyle=g%6===0?d:p,e.beginPath(),e.moveTo(a+Math.cos(v)*i*1.02,o+Math.sin(v)*i*1.02),e.lineTo(a+Math.cos(v)*(i*1.02+b),o+Math.sin(v)*(i*1.02+b)),e.stroke()}for(let g=0;g<2800;g++){const v=g*2.39996%K,b=Math.sqrt(g/2800)*i*.96,y=Math.cos(v)*b/i,x=Math.sin(v)*b/i,w=Math.cos(m*Math.PI*y)*Math.cos(u*Math.PI*x)-Math.cos(u*Math.PI*y)*Math.cos(m*Math.PI*x),S=Math.exp(-Math.abs(w)*(4.2+h*9.5));S<.22||(e.fillStyle=S>.65?"#fff3d6":S>.44?d:f,e.globalAlpha=Math.min(1,S*1.15),e.fillRect(a+y*i-1.4,o+x*i-1.4,2.9,2.9))}return e.globalAlpha=1,!0}case"light_dispersion":{const m=a-i*1.25;e.strokeStyle=d,e.lineWidth=3,e.beginPath(),e.moveTo(m,o-i*.55),e.lineTo(m,o-10),e.stroke(),e.beginPath(),e.moveTo(m,o+10),e.lineTo(m,o+i*.55),e.stroke();const u=e.createLinearGradient(m-40,o,a-i*.14,o);u.addColorStop(0,"rgba(255,244,218,0.15)"),u.addColorStop(1,"rgba(255,248,230,0.95)"),e.strokeStyle=u,e.lineWidth=5,e.beginPath(),e.moveTo(m-30,o),e.lineTo(a-i*.12,o),e.stroke();const g=(n-.5)*.68;e.save(),e.translate(a-i*.08,o),e.rotate(g),e.fillStyle="rgba(130, 198, 255, 0.16)",e.strokeStyle="#e8f5ff",e.lineWidth=1.8,e.beginPath(),e.moveTo(0,-i*.38),e.lineTo(i*.36,i*.28),e.lineTo(-i*.36,i*.28),e.closePath(),e.fill(),e.stroke(),e.restore();const v=[{col:"#8d5cff",nm:"380nm"},{col:"#3b8aff",nm:"450nm"},{col:"#34e0d8",nm:"500nm"},{col:"#6ce87a",nm:"540nm"},{col:"#ffd25a",nm:"590nm"},{col:"#ff7e3a",nm:"640nm"},{col:"#ff4252",nm:"710nm"}],b=i*1.32;return e.strokeStyle=p,e.lineWidth=1.2,e.beginPath(),e.arc(a,o,b,-.75,.75),e.stroke(),v.forEach((y,x)=>{const w=(x-3)*(.065+l*.085)+g*.85,S=a+Math.cos(w)*b,k=o+Math.sin(w)*b,M=e.createLinearGradient(a+i*.08,o,S,k);M.addColorStop(0,y.col),M.addColorStop(1,"rgba(0,0,0,0.08)"),e.strokeStyle=M,e.lineWidth=11,e.globalAlpha=.68,e.beginPath(),e.moveTo(a+i*.08,o),e.lineTo(S,k),e.stroke(),e.globalAlpha=.92,e.fillStyle=y.col,e.beginPath(),e.arc(S,k,3.2,0,K),e.fill(),e.font="500 9px ui-monospace, monospace",e.fillText(y.nm,S+8,k+3)}),e.globalAlpha=1,!0}case"spectral_prism":{const m=[{r:i*.36,col:"#78b8ff",label:"He-II 468.6nm"},{r:i*.58,col:"#52e8b4",label:"O-III 500.7nm"},{r:i*.8,col:"#ff6472",label:"H-α 656.3nm"},{r:i*1.02,col:"#ffc966",label:"S-II 671.6nm"}];e.strokeStyle=p;for(let g=0;g<24;g++){const v=g/24*K;e.beginPath(),e.moveTo(a+Math.cos(v)*i*.24,o+Math.sin(v)*i*.24),e.lineTo(a+Math.cos(v)*i*1.12,o+Math.sin(v)*i*1.12),e.stroke()}m.forEach((g,v)=>{const b=Math.abs(n-(v+.5)/4)<.38?.95:.36;e.strokeStyle=g.col,e.globalAlpha=b,e.lineWidth=4+h*3.5;const y=l*K+v*.35;e.beginPath(),e.arc(a,o,g.r,y,y+K*(.64+.3*h)),e.stroke(),e.globalAlpha=.9,e.font="500 10px ui-monospace, monospace",e.fillStyle=g.col,e.fillText(g.label,a+g.r+10,o+(v-1.5)*16)});const u=e.createRadialGradient(a,o,2,a,o,i*.26);return u.addColorStop(0,"#ffffff"),u.addColorStop(.45,f),u.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=1,e.fillStyle=u,e.beginPath(),e.arc(a,o,i*.26,0,K),e.fill(),!0}case"michelson_fringe":{const m=(n-.66)*i*.55,u=(l-.52)*i*.45;for(let g=1;g<=28;g++){const v=g/28*i*1.12;e.strokeStyle=d,e.globalAlpha=.32+.48*h,e.lineWidth=1.25,e.beginPath(),e.arc(a-m,o-u,v,0,K),e.stroke(),e.strokeStyle=f,e.beginPath(),e.arc(a+m,o+u,v,0,K),e.stroke()}if(e.globalAlpha=1,h>.45){const g=e.createRadialGradient(a,o,2,a,o,i*.32*h);g.addColorStop(0,"rgba(255,252,238,0.82)"),g.addColorStop(.45,"rgba(244,189,120,0.34)"),g.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=g,e.beginPath(),e.arc(a,o,i*.32*h,0,K),e.fill()}return!0}case"polarization_filter":{const m=Math.pow(Math.cos((n-.66)*Math.PI),2);e.strokeStyle=p,e.lineWidth=1.4,e.beginPath(),e.arc(a,o,i*1.08,0,K),e.stroke();const u=n*Math.PI;e.strokeStyle=d,e.setLineDash([6,4]),e.beginPath(),e.moveTo(a-Math.cos(u)*i*1.12,o-Math.sin(u)*i*1.12),e.lineTo(a+Math.cos(u)*i*1.12,o+Math.sin(u)*i*1.12),e.stroke(),e.setLineDash([]);for(let g=0;g<20;g++){const v=i*(.14+g*.048),b=Math.max(.18,(1-m)*.65);e.strokeStyle=`hsla(${(g*26+l*220+r*20)%360}, 86%, 66%, ${b.toFixed(3)})`,e.lineWidth=5.5,e.beginPath(),e.ellipse(a,o,v,v*(.62+.28*Math.sin(g*.5+r)),u,0,K),e.stroke()}for(let g=0;g<7;g++){const v=g*.92+.35,b=a+Math.cos(v)*i*(.28+g%3*.24),y=o+Math.sin(v)*i*(.32+(g+1)%2*.26),x=e.createRadialGradient(b,y,1,b,y,16);x.addColorStop(0,`rgba(255,248,225,${(.15+m*.85).toFixed(2)})`),x.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=x,e.beginPath(),e.arc(b,y,16,0,K),e.fill()}return!0}case"lens_focus":{const m=e.createRadialGradient(a,o,i*.15,a,o,i*.95);m.addColorStop(0,c>.38?"rgba(244,189,120,0.22)":"rgba(116,216,255,0.22)"),m.addColorStop(.55,"rgba(139,233,192,0.08)"),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.beginPath(),e.arc(a,o,i*.95,0,K),e.fill();for(let u=1;u<=8;u++){const g=u/8*i*1.12;e.strokeStyle=u===4?"#fff3d6":u%2===0?d:f,e.globalAlpha=.28+h*.62,e.lineWidth=u===4?2.6:1.1,e.beginPath();for(let v=0;v<=K+.05;v+=.07){const b=(1-h)*32*Math.cos(2*v+n*K),y=g+b,x=a+Math.cos(v)*y,w=o+Math.sin(v)*y;v===0?e.moveTo(x,w):e.lineTo(x,w)}e.stroke()}e.globalAlpha=.78,e.strokeStyle=d,e.lineWidth=1.2;for(let u=0;u<28;u++){const g=u/28*K,v=i*.78,b=a+Math.cos(g)*v,y=o+Math.sin(g)*v,x=g+Math.PI*.5+(1-h)*.55*Math.sin(g*2+n*K);e.beginPath(),e.moveTo(b-Math.cos(x)*10,y-Math.sin(x)*10),e.lineTo(b+Math.cos(x)*10,y+Math.sin(x)*10),e.stroke()}return e.globalAlpha=1,!0}case"gravity_slingshot":{const m=e.createRadialGradient(a,o,8,a,o,i*1.05);m.addColorStop(0,c>.38?"rgba(244,175,92,0.34)":"rgba(116,216,255,0.32)"),m.addColorStop(.5,"rgba(72,118,196,0.10)"),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.beginPath(),e.arc(a,o,i*1.05,0,K),e.fill(),e.strokeStyle=p;for(let y=1;y<=5;y++)e.beginPath(),e.arc(a,o,y/5*i,0,K),e.stroke();e.fillStyle="#fff3d6",e.beginPath(),e.arc(a,o,13,0,K),e.fill();const u=y=>[a-i*1.25+y*i*2.5,o+(n-.5)*i*.85-Math.exp(-Math.pow((y-.5)*3.1,2))*(i*(.88-l*.62))];e.strokeStyle=h>.7?"#8be9c0":d,e.lineWidth=2.4,e.beginPath();for(let y=0;y<=84;y++){const[x,w]=u(y/84);y===0?e.moveTo(x,w):e.lineTo(x,w)}e.stroke();const g=r*.24%1,[v,b]=u(g);return e.fillStyle="#ffffff",e.beginPath(),e.arc(v,b,5,0,K),e.fill(),e.strokeStyle="#8be9c0",e.lineWidth=2.6,e.beginPath(),e.arc(a+i*1.08,o-i*.14,18,0,K),e.stroke(),!0}case"exoplanet_transit":{const m=o-i*.66,u=i*.34,g=e.createRadialGradient(a-8,m-8,4,a,m,u);g.addColorStop(0,"#fff7de"),g.addColorStop(.65,c>.38?"#f2a44c":"#7ec8ff"),g.addColorStop(1,c>.38?"#8c3416":"#1b4a78"),e.fillStyle=g,e.beginPath(),e.arc(a,m,u,0,K),e.fill();const v=.22+n*.34,b=.18+l*.52,y=r*.22%1,x=a+(y-.5)*i*2.1,w=6+l*12;e.fillStyle="#04060d",e.strokeStyle=f,e.lineWidth=1.4,e.beginPath(),e.arc(x,m+4,w,0,K),e.fill(),e.stroke();const S=i*2.6,k=i*.88,M=a-S*.5,T=o+i*.02;e.strokeStyle=p,e.strokeRect(M,T,S,k),e.strokeStyle=d,e.lineWidth=2.2,e.beginPath();for(let P=0;P<=180;P++){const A=P/180,$=(A+r*.04)%v/v,ee=Math.abs($-.5)<.12?b*Math.cos(($-.5)/.12*Math.PI*.5):0,V=M+A*S,D=T+k*.22+ee*k*.62;P===0?e.moveTo(V,D):e.lineTo(V,D)}return e.stroke(),!0}case"binary_mass_scale":{const m=.35+l*.55,u=a-i*.44*(1-m*.45),g=a+i*.44*(.55+m*.45);for(let y=0;y<5;y++){e.strokeStyle=y===2?f:p,e.lineWidth=y===2?1.5:.9;const x=i*(.28+y*.12),w=i*(.22+y*.11);e.beginPath(),e.ellipse(u,o,x,x*.78,0,0,K),e.stroke(),e.beginPath(),e.ellipse(g,o,w,w*.78,0,0,K),e.stroke()}const v=[[(u+g)*.5,o,"L1"],[a,o-i*.72,"L4"],[a,o+i*.72,"L5"]];e.font="500 9.5px ui-monospace, monospace",v.forEach(([y,x,w])=>{e.strokeStyle="#8be9c0",e.beginPath(),e.arc(y,x,4.5,0,K),e.stroke(),e.fillStyle="#8be9c0",e.fillText(w,y+8,x+3)});const b=(n-l)*.42;return e.save(),e.translate(a,o),e.rotate(b),e.strokeStyle=d,e.lineWidth=3,e.beginPath(),e.moveTo(-i*.95,0),e.lineTo(i*.95,0),e.stroke(),e.fillStyle=d,e.beginPath(),e.arc(-i*(.35+n*.45),0,14+l*10,0,K),e.fill(),e.fillStyle=f,e.beginPath(),e.arc(i*(.35+(1-n)*.45),0,20-l*9,0,K),e.fill(),e.restore(),e.strokeStyle="#fff3d6",e.lineWidth=1.6,e.beginPath(),e.moveTo(a,o+8),e.lineTo(a-16,o+42),e.lineTo(a+16,o+42),e.closePath(),e.stroke(),!0}case"einstein_cross":{const m=a-i*.98;e.strokeStyle=p,e.beginPath(),e.arc(m,o,i*.48,0,K),e.stroke(),e.fillStyle="rgba(244,189,120,0.22)",e.beginPath(),e.arc(m,o,i*.14,0,K),e.fill();const u=[0,.18,.34,.54],g=[0,Math.PI*.5,Math.PI,Math.PI*1.5];return["IMG A · 0.0d","IMG B · +11.4d","IMG C · +18.7d","IMG D · +31.2d"].forEach((b,y)=>{const x=y===0?0:(n-.66)*.4+u[y]*(1-h),w=Math.exp(-Math.pow(((-x-r*.08)*3%1+1)%1-.5,2)*38),S=m+Math.cos(g[y])*i*.38,k=o+Math.sin(g[y])*i*.38;e.fillStyle=y===0?d:f,e.beginPath(),e.arc(S,k,4.5+w*7.5,0,K),e.fill();const M=o-i*.78+y*(i*.52),T=a-i*.28,P=i*1.65;e.strokeStyle=p,e.strokeRect(T,M-20,P,40),e.fillStyle=d,e.font="500 9.5px ui-monospace, monospace",e.fillText(b,T+8,M-6),e.strokeStyle=y===0?d:f,e.lineWidth=1.8,e.beginPath();for(let A=0;A<=90;A++){const $=A/90,ee=$-x-r*.05,V=Math.exp(-Math.pow((ee*3%1+1)%1-.5,2)*48),D=T+$*P,q=M+11-V*22;A===0?e.moveTo(D,q):e.lineTo(D,q)}e.stroke()}),!0}case"pulsar_echo":{e.strokeStyle=p;for(let u=1;u<=4;u++)e.beginPath(),e.arc(a,o,u/4*i,0,K),e.stroke();const m=(r*(1.2+l*1.6)+n*K)%K;for(let u=0;u<28;u++){const g=m-u*.045;e.strokeStyle=c>.38?`rgba(244,189,120,${(1-u/28)*.52})`:`rgba(116,238,210,${(1-u/28)*.56})`,e.lineWidth=2.2,e.beginPath(),e.moveTo(a,o),e.lineTo(a+Math.cos(g)*i,o+Math.sin(g)*i),e.stroke()}return e.fillStyle="#8be9c0",e.beginPath(),e.arc(a+Math.cos(1.1)*i*.78,o+Math.sin(1.1)*i*.78,8.5,0,K),e.fill(),!0}case"multiband_loupe":{const m=i*(.84+l*.24),u=n*K;return[{bg:"rgba(84, 126, 212, 0.26)",title:"OPTICAL 550nm · DUST"},{bg:"rgba(235, 134, 62, 0.26)",title:"NEAR-IR 2.1µm · PROTOSTARS"},{bg:"rgba(82, 224, 198, 0.24)",title:"X-RAY 4 keV · JET CORE"}].forEach((v,b)=>{const y=u+b*K/3,x=y+K/3;if(e.save(),e.beginPath(),e.moveTo(a,o),e.arc(a,o,m,y,x),e.closePath(),e.fillStyle=v.bg,e.fill(),e.clip(),b===0)for(let S=0;S<6;S++)e.fillStyle="rgba(145, 186, 255, 0.24)",e.beginPath(),e.arc(a+Math.cos(S*1.1)*m*.45,o+Math.sin(S*1.1)*m*.45,m*.28,0,K),e.fill();else if(b===1)for(let S=0;S<14;S++){const k=a+Math.cos(S*2.1)*m*(.2+S%4*.17),M=o+Math.sin(S*2.1)*m*(.2+S%3*.2);e.fillStyle="#ffd27a",e.beginPath(),e.arc(k,M,3.5+S%3,0,K),e.fill()}else e.strokeStyle="#98ffe6",e.lineWidth=5,e.beginPath(),e.moveTo(a-m*.7,o-m*.45),e.lineTo(a+m*.7,o+m*.45),e.stroke(),e.fillStyle="#ffffff",e.beginPath(),e.arc(a,o,12,0,K),e.fill();e.restore(),e.strokeStyle=d,e.lineWidth=1.6,e.beginPath(),e.moveTo(a,o),e.arc(a,o,m,y,x),e.closePath(),e.stroke();const w=(y+x)*.5;e.fillStyle="#fff6e4",e.font="600 9.5px ui-monospace, monospace",e.textAlign="center",e.fillText(v.title,a+Math.cos(w)*m*.62,o+Math.sin(w)*m*.62)}),e.textAlign="left",!0}default:return!1}}const da=Math.PI*2,Wr={wave_shaper:"CHLADNI NODAL LAW · cos(nπx)cos(mπy) − cos(mπx)cos(nπy) = 0",light_dispersion:"CAUCHY DISPERSION · n(λ) = A + B / λ²",spectral_prism:"DOPPLER REDSHIFT · 1 + z = λ_obs / λ_emit",michelson_fringe:"INTERFEROMETRIC PATH · ΔL = m · λ / 2",polarization_filter:"MALUS EXTINCTION · I(θ) = I₀ · cos²(θ)",lens_focus:"EINSTEIN RADIUS · θ_E = √(4GM / c² · D_LS / (D_L D_S))",gravity_slingshot:"VIS-VIVA EQUATION · v² = μ (2/r − 1/a)",exoplanet_transit:"TRANSIT DEPTH · ΔF / F ≈ (R_p / R_★)²",binary_mass_scale:"BARYCENTER BALANCE · M₁ r₁ = M₂ r₂",einstein_cross:"REFSDAL TIME DELAY · Δt = (1 + z_L) / c · D_Δt · Δφ",pulsar_echo:"DIPOLE SPIN-DOWN · P · Ṗ = 8π² B² R⁶ / (3 I c³)",constellation_recall:"CELESTIAL ASTROMETRY · cos θ = sin δ₁ sin δ₂ + cos δ₁ cos δ₂ cos Δα",blink_spotter:"PROPER MOTION · μ² = (μα cos δ)² + μδ²",radio_triangulation:"VLBI FRINGE PHASE · Φ = (2π / λ) · B⃗ · ŝ",coronagraph_mask:"LYOT AIRY NULL · I(θ) = I₀ [2 J₁(x) / x]²",exposure_stacker:"PHOTON STACK SNR · SNR_N = √N · SNR₁ (σ-clipped)",cepheid_ladder:"LEAVITT PERIOD-LUMINOSITY · M_V = −2.81 log₁₀(P) − 1.43",supernova_echoes:"PARABOLIC LIGHT ECHO · ρ² = 2 c t · z + (c t)²",horizon_seam_stitcher:"93-BLY ENCLOSURE PARITY · Ψ(r⃗, t) ≡ Ψ(−r⃗, t + Δτ)",multiband_loupe:"WIEN THERMAL BANDS · λ_max · T = 2.898 × 10⁻³ m·K",parallax_depth:"TRIGONOMETRIC PARALLAX · d (pc) = 1 / p (arcsec)"};function V0(s,t,e,a,o){s.save();for(let i=0;i<64;i++){const r=(i*197.3+41)%1e3/1e3*t,n=(i*353.7+89)%1e3/1e3*e,l=.25+.55*(.5+.5*Math.sin(a*(.9+i%5*.35)+i*2.1));s.fillStyle=i%3===0?o>.38?`rgba(255, 224, 178, ${l.toFixed(2)})`:`rgba(182, 232, 255, ${l.toFixed(2)})`:`rgba(210, 228, 255, ${(l*.72).toFixed(2)})`;const h=i%7===0?1.7:1.05;s.beginPath(),s.arc(r,n,h,0,da),s.fill()}s.restore()}function N0(s,t,e,a,o,i,r,n,l,h,c,d,p){const f=Wr[i]??"ZEISS OPTICAL PLATE";if(s.save(),s.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",s.fillStyle="rgba(186, 214, 240, 0.72)",s.fillText(f,24,o-84),s.fillStyle=p>.78?"#8be9c0":c,s.fillText(`CALIBRATION LOCK ${Math.round(p*100)}%`,24,o-68),s.restore(),!l||a<640)return;const m=(r*.5+.5)*a,u=(n*.5+.5)*o,g=74,v=2.05;s.save(),s.beginPath(),s.arc(m,u,g,0,da),s.clip();const b=g*2/v*e,y=g*2/v*e,x=Math.max(0,Math.min(t.width-b,m*e-b*.5)),w=Math.max(0,Math.min(t.height-y,u*e-y*.5));s.drawImage(t,x,w,b,y,m-g,u-g,g*2,g*2);const S=s.createRadialGradient(m-g*.28,u-g*.28,6,m,u,g);S.addColorStop(0,"rgba(255, 255, 255, 0.08)"),S.addColorStop(.78,"rgba(130, 210, 255, 0.04)"),S.addColorStop(1,"rgba(142, 226, 255, 0.24)"),s.fillStyle=S,s.fillRect(m-g,u-g,g*2,g*2),s.strokeStyle="rgba(244, 189, 120, 0.45)",s.lineWidth=.85,s.beginPath(),s.moveTo(m-14,u),s.lineTo(m-4,u),s.moveTo(m+4,u),s.lineTo(m+14,u),s.moveTo(m,u-14),s.lineTo(m,u-4),s.moveTo(m,u+4),s.lineTo(m,u+14),s.stroke(),s.restore(),s.save(),s.strokeStyle=c,s.lineWidth=1.8,s.beginPath(),s.arc(m,u,g,0,da),s.stroke(),s.strokeStyle=d,s.lineWidth=.8,s.beginPath(),s.arc(m,u,g+6,0,da),s.stroke();for(let k=0;k<36;k++){const M=k/36*da+h*.14,T=k%9===0?7:3.5;s.strokeStyle=k%9===0?c:"rgba(154, 218, 250, 0.55)",s.beginPath(),s.moveTo(m+Math.cos(M)*(g+1),u+Math.sin(M)*(g+1)),s.lineTo(m+Math.cos(M)*(g+1+T),u+Math.sin(M)*(g+1+T)),s.stroke()}s.restore()}const Yt=Math.PI*2,j0=.86,Y0=.72,X0=5,er=.78,Z0=3.5,tr=["I","II","III","IV","V"],qo=s=>Number.isFinite(s)?Math.max(0,Math.min(1,s)):0;function li(s,t,e,a,o){if(!a.active&&!a.failed&&a.burst01<=.01)return;const i=qo((o-.18)/.72),r="#8be9c0",n="#ff7c7c",l=i>.38?"#f4bd78":"#8ee2ff",h=i>.38?"244, 189, 120":"142, 226, 255",c=t*.5,d=e*.49,p=Math.min(t,e)*.34,f=(u,g,v,b,y,x=0,w=Yt)=>{s.strokeStyle=b,s.lineWidth=y,s.beginPath(),s.arc(u,g,v,x,w),s.stroke()},m=(u,g,v,b,y,x,w,S=1.3)=>{s.fillStyle=y,s.fillRect(u,g,v,b),s.strokeStyle=x,s.lineWidth=S,s.strokeRect(u,g,v,b),s.fillStyle=x,s.fillText(w,u+v*.5,g+b*.65)};if(s.save(),s.textAlign="center",a.mode==="drift_pursuit"&&a.active){const u=p*.94,g=Math.PI*.78,v=Math.PI*1.44;s.lineCap="round",f(c,d,u,`rgba(${h}, 0.22)`,5,g,g+v),f(c,d,u,a.lastLock01>=.72?r:a.lastLock01<.54?n:l,5.5,g,g+v*a.progress01),s.font="600 10.5px ui-monospace, monospace",s.fillStyle=l,s.fillText(`STABILITY ${Math.round(a.progress01*100)}% · GRADE ${a.grade}`,c,d+u+18);const b=t-84,y=e-144,x=34,w=Math.atan2(a.driftVy,a.driftVx),S=8+a.driftSpeed01*(x-11),k=b+Math.cos(w)*S,M=y+Math.sin(w)*S;s.fillStyle="rgba(4, 9, 17, 0.72)",s.beginPath(),s.arc(b,y,x,0,Yt),s.fill(),f(b,y,x,`rgba(${h}, 0.45)`,1.2),s.strokeStyle=`rgba(${h}, 0.22)`,s.lineWidth=.8,s.beginPath(),s.moveTo(b-x+6,y),s.lineTo(b+x-6,y),s.moveTo(b,y-x+6),s.lineTo(b,y+x-6),s.stroke(),s.strokeStyle=r,s.lineWidth=2,s.beginPath(),s.moveTo(b,y),s.lineTo(k,M),s.stroke(),s.fillStyle=r,s.beginPath(),s.arc(k,M,3,0,Yt),s.fill(),s.fillStyle=`rgba(${h}, 0.85)`,s.font="600 9px ui-monospace, monospace",s.fillText(`DRIFT ${Math.round(a.driftSpeed01*100)}%`,b,y+x+13)}else if(a.mode==="pulse_rhythm"&&a.active){const u=p*.56,g=a.pulseWindowOpen&&a.lastLock01>=Y0;if(f(c,d,u,g?"rgba(139, 233, 192, 0.22)":`rgba(${h}, 0.14)`,p*.16),f(c,d,u,g?r:l,g?2.4:1.4),!a.completed){const b=Math.max(8,p*(1.38-a.pulsePhase01*.94));f(c,d,b,a.pulseWindowOpen?r:`rgba(${h}, ${(.35+a.pulsePhase01*.6).toFixed(2)})`,a.pulseWindowOpen?3.2:2)}s.font="700 11px ui-monospace, monospace",s.fillStyle=a.combo>=3?r:l;const v=Math.round(a.progress01*4);s.fillText(`SYZYGY ${v}/4 · ×${Math.max(1,a.combo)} · ${a.score} PTS`,c,d-u-22);for(let b=0;b<4;b++)s.fillStyle=b<v?r:`rgba(${h}, 0.25)`,s.beginPath(),s.arc(c+(b-1.5)*14,d-u-11,3.2,0,Yt),s.fill();a.pulseWindowOpen&&m(c-84,d+u+14,168,24,g?"rgba(12, 34, 28, 0.88)":"rgba(28, 18, 10, 0.84)",g?r:l,g?"PRESS SPACE · CAPTURE":"ALIGN ≥72% · WINDOW OPEN",1.4)}else if(a.mode==="three_pass"&&a.active)f(c,d,p*.86,`rgba(${h}, 0.2)`,3),f(c,d,p*.86,a.lastLock01>=j0?r:l,3.5,-Math.PI*.5,-Math.PI*.5+Yt*a.progress01),s.font="600 10.5px ui-monospace, monospace",s.fillStyle=l,s.fillText(a.completed?`3-PASS LOCKED · GRADE ${a.grade}`:`PASS ${a.passIndex}/${a.passCount} · ${Math.round(a.progress01*100)}%`,c,d+p*.86+18);else if(a.mode==="harmonic_cascade"&&a.active){const u=p*.84,g=a.harmonicLocked,v=a.passIndex-1;f(c,d,u,`rgba(${h}, 0.16)`,2.5),f(c,d,u,a.lastLock01>=er?r:l,3.6,-Math.PI*.5,-Math.PI*.5+Yt*a.progress01);const b=d-u-22;s.font="700 10px ui-monospace, monospace";for(let M=0;M<X0;M++){const T=c+(M-2)*34,P=M<g,A=M===v&&!a.completed;s.fillStyle=P?"rgba(139, 233, 192, 0.26)":A?`rgba(${h}, 0.2)`:"rgba(6, 12, 22, 0.65)",s.beginPath(),s.arc(T,b,11,0,Yt),s.fill(),f(T,b,11,P?r:A?l:`rgba(${h}, 0.3)`,A?2:1.1),A&&a.progress01>.01&&f(T,b,13.5,r,1.8,-Math.PI*.5,-Math.PI*.5+Yt*a.progress01),s.fillStyle=P?r:A?"#fff7e8":`rgba(${h}, 0.55)`,s.fillText(tr[M],T,b+3.5)}const y=Math.min(t*.52,p*2.1),x=c-y*.5,w=d+u+18,S=Math.max(1,a.passIndex),k=4+a.lastLock01*13;for(let M=0;M<2;M++){s.strokeStyle=M===0?a.lastLock01>=er?r:l:`rgba(${h}, 0.36)`,s.lineWidth=M===0?1.9:1.1,s.beginPath();for(let T=0;T<=56;T++){const P=T/56,A=Math.sin(P*Math.PI*(S+M)+a.harmonicPhase*(M===0?1:-.7))*k*Math.sin(P*Math.PI)*(M===0?1:.65);T===0?s.moveTo(x+P*y,w+A):s.lineTo(x+P*y,w+A)}s.stroke()}s.font="700 10.5px ui-monospace, monospace",s.fillStyle=a.completed?r:l,s.fillText(a.completed?`HARMONIC CASCADE · ×${a.combo} · ${a.score} PTS · GRADE ${a.grade}`:`OVERTONE ${tr[v]} · ×${Math.max(1,a.combo)} · ${a.score} PTS`,c,w+24)}else if(a.mode==="anomaly_bleed_rush"&&(a.active||a.failed)){const u=p*.88,g=a.suppressSec>0,v=a.timeLeftSec<6&&!a.completed;f(c,d,u,`rgba(${h}, 0.18)`,3.5),f(c,d,u,g?r:a.bleed01>.6?n:l,4.5,-Math.PI*.5,-Math.PI*.5+Yt*a.progress01),!g&&a.bleed01>.25&&!a.completed&&(s.setLineDash([7,9]),f(c,d,u+7,`rgba(255, 118, 146, ${(a.bleed01*.72).toFixed(2)})`,1.8,a.bleed01*4,a.bleed01*4+Math.PI*1.45),s.setLineDash([])),s.font="700 12px ui-monospace, monospace",s.fillStyle=a.completed?r:v||a.failed?n:l,s.fillText(a.completed?`BLEED CONTAINED · GRADE ${a.grade} · ${a.score} PTS`:`SHIFT-5 SURGE · T-${a.timeLeftSec.toFixed(1)}s · ${Math.round(a.progress01*100)}%`,c,d-u-16);const b=Math.min(220,t*.44),y=8,x=c-b*.5,w=d+u+10;s.fillStyle="rgba(8, 12, 22, 0.82)",s.fillRect(x,w,b,y),s.fillStyle=g?r:a.bleed01>.55?n:l,s.fillRect(x,w,b*qo(g?a.suppressSec/Z0:a.bleed01),y),s.strokeStyle=`rgba(${h}, 0.45)`,s.lineWidth=1,s.strokeRect(x,w,b,y),s.font="600 9.5px ui-monospace, monospace",s.fillStyle=g?r:`rgba(${h}, 0.9)`,s.fillText(g?`BLEED SUPPRESSED · ${a.suppressSec.toFixed(1)}s`:`MEMORY-DREAM BLEED ${Math.round(a.bleed01*100)}%`,c,w+20);const S=a.counterReady;m(c-108,w+27,216,22,a.failed?"rgba(42, 12, 16, 0.9)":S?"rgba(12, 34, 28, 0.88)":g?"rgba(14, 30, 42, 0.86)":"rgba(12, 16, 26, 0.78)",a.failed?n:S?r:g?"#8ee2ff":`rgba(${h}, 0.55)`,a.failed?"BLEED OVERFLOW · REPLAY TO RETRY":S?"[SPACE] ZEISS COUNTER-PULSE · READY":g?`COUNTER-PULSE ACTIVE · ${a.suppressSec.toFixed(1)}s`:"COUNTER-PULSE RECHARGING…",S?1.5:1)}if(a.burst01>.01){const u=p*(.58+(1-a.burst01)*.82);f(c,d,u,`rgba(${h}, ${(a.burst01*.92).toFixed(2)})`,1.5+a.burst01*3.5),f(c,d,u*.9,`rgba(255, 240, 210, ${(a.burst01*.55).toFixed(2)})`,1)}s.restore()}const Wa=[{id:"obsidian",label:"Obsidian Darkroom",bg0:"#101522",bg1:"#03050a",grid:"rgba(160, 200, 235, 0.08)",accent:"#f4bd78",second:"#78e6c8"},{id:"palomar",label:"Palomar Prussian",bg0:"#0a2042",bg1:"#030a18",grid:"rgba(130, 212, 255, 0.12)",accent:"#9ae2ff",second:"#e8f6ff"},{id:"parchment",label:"Bronze Folio",bg0:"#1d140c",bg1:"#090604",grid:"rgba(244, 189, 120, 0.11)",accent:"#ffcb80",second:"#e08e52"},{id:"solaris",label:"Solaris Opal",bg0:"#0b1c24",bg1:"#04090f",grid:"rgba(114, 238, 212, 0.11)",accent:"#62f0d4",second:"#e298ff"},{id:"chiaroscuro",label:"Candle Chiaroscuro",bg0:"#1b1116",bg1:"#050307",grid:"rgba(242, 178, 108, 0.09)",accent:"#f6b96d",second:"#d7849c"},{id:"sophon_cyan",label:"Unfolded Circuit",bg0:"#06182c",bg1:"#020710",grid:"rgba(72, 224, 255, 0.14)",accent:"#4ce8ff",second:"#f4c474"}];class K0{constructor(t,e,a){this.host=t,this.onLockChange=e,this.onDialDrag=a,this.canvas=document.createElement("canvas"),Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block",cursor:"crosshair"}),this.ctx=this.canvas.getContext("2d"),this.host.appendChild(this.canvas),this.themeBtn=document.createElement("button"),this.themeBtn.type="button",this.themeBtn.className="mgs-choice-btn",this.themeBtn.style.cssText="position:absolute;right:22px;top:94px;z-index:5;font-size:10px;padding:4px 8px",this.themeBtn.textContent=`🎨 Plate: ${Wa[0].label}`,this.themeBtn.title="Cycle 6 archival 2D illustration paper/ink themes",this.themeBtn.onclick=()=>{this.themeIdx=(this.themeIdx+1)%Wa.length,this.themeBtn.textContent=`🎨 Plate: ${Wa[this.themeIdx].label}`},this.host.appendChild(this.themeBtn),this.onResizeBound=()=>this.resize(),this.onDownBound=o=>{const i=this.canvas.getBoundingClientRect();i.width<=0||i.height<=0||(this.dragging=!0,this.lastDragX=o.clientX,this.lastDragY=o.clientY,this.rippleX=(o.clientX-i.left)/i.width,this.rippleY=(o.clientY-i.top)/i.height,this.rippleAge=0,this.canvas.setPointerCapture?.(o.pointerId))},this.onPointerBound=o=>{const i=this.canvas.getBoundingClientRect();if(!(i.width<=0||i.height<=0)&&(this.pointerInside=!0,this.pointerX=(o.clientX-i.left)/i.width*2-1,this.pointerY=(o.clientY-i.top)/i.height*2-1,this.dragging&&this.onDialDrag)){const r=o.clientX-this.lastDragX,n=o.clientY-this.lastDragY;this.lastDragX=o.clientX,this.lastDragY=o.clientY,this.onDialDrag(r*.0026,-n*.0026)}},this.onUpBound=()=>{this.dragging=!1},this.onLeaveBound=()=>{this.pointerInside=!1,this.dragging=!1},this.canvas.addEventListener("pointerdown",this.onDownBound),this.canvas.addEventListener("pointermove",this.onPointerBound),window.addEventListener("pointerup",this.onUpBound),this.canvas.addEventListener("pointerleave",this.onLeaveBound),window.addEventListener("resize",this.onResizeBound),this.resize()}canvas;ctx;minigameId="wave_shaper";tune01=.35;tuneB01=.55;warmth01=.85;gameplaySnap=null;pointerX=0;pointerY=0;pointerInside=!1;dragging=!1;lastDragX=0;lastDragY=0;rippleX=.5;rippleY=.5;rippleAge=1;themeIdx=0;themeBtn;elapsed=0;lastMs=0;rafId=0;active=!1;disposed=!1;onLockChange;onDialDrag;onResizeBound;onDownBound;onPointerBound;onUpBound;onLeaveBound;setInstrument(t){this.minigameId=t}setParams(t,e,a){this.tune01=t,this.tuneB01=e,this.warmth01=a}setGameplaySnapshot(t){this.gameplaySnap=t}setActive(t){this.disposed||this.active===t||(this.active=t,t?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const t=Math.max(1,this.host.clientWidth||1280),e=Math.max(1,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(t*a),this.canvas.height=Math.round(e*a)}loop=t=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.06,Math.max(.001,(t-this.lastMs)/1e3));this.lastMs=t,this.elapsed+=e;const a=Math.min(window.devicePixelRatio||1,2),o=this.canvas.width/a,i=this.canvas.height/a,r=this.ctx;r.setTransform(a,0,0,a,0,0);const n=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),l=Wa[this.themeIdx],h=this.themeIdx===0?n>.38?"#f4bd78":"#8ee2ff":l.accent,c=n>.38?"rgba(244, 189, 120, 0.28)":"rgba(142, 226, 255, 0.28)",d=this.themeIdx===0?n>.38?"#78e6c8":"#b2a8ff":l.second,p=r.createRadialGradient(o*.5,i*.5,20,o*.5,i*.5,Math.max(o,i)*.65);p.addColorStop(0,this.themeIdx===0?n>.38?"#101522":"#091322":l.bg0),p.addColorStop(1,l.bg1),r.fillStyle=p,r.fillRect(0,0,o,i),V0(r,o,i,this.elapsed,n),r.strokeStyle=l.grid,r.lineWidth=1;for(let b=80;b<o;b+=80)r.beginPath(),r.moveTo(b,0),r.lineTo(b,i),r.stroke();for(let b=80;b<i;b+=80)r.beginPath(),r.moveTo(0,b),r.lineTo(o,b),r.stroke();this.rippleAge<1&&(this.rippleAge=Math.min(1,this.rippleAge+e*2.4));const f=o*.5,m=i*.5,u=Math.min(o,i)*.33,g=Math.max(0,1-Math.hypot(this.tune01-.66,this.tuneB01-.52)*1.9),v={c:r,cx:f,cy:m,R:u,t:this.elapsed,u:this.tune01,v:this.tuneB01,lock:g,warm:n,accent:h,accentSoft:c,second:d,pointerX:this.pointerX,pointerY:this.pointerY};r.save(),U0(this.minigameId,v)||G0(this.minigameId,v),r.restore(),N0(r,this.canvas,a,o,i,this.minigameId,this.pointerX,this.pointerY,this.pointerInside&&!this.dragging,this.elapsed,h,d,g),this.rippleAge<1&&(r.save(),r.strokeStyle=h,r.globalAlpha=(1-this.rippleAge)*.72,r.lineWidth=1.6,r.beginPath(),r.arc(this.rippleX*o,this.rippleY*i,10+this.rippleAge*44,0,Math.PI*2),r.stroke(),r.restore()),this.gameplaySnap&&li(r,o,i,this.gameplaySnap,this.warmth01),this.onLockChange?.(g)};dispose(){this.disposed=!0,this.setActive(!1),this.canvas.removeEventListener("pointerdown",this.onDownBound),this.canvas.removeEventListener("pointermove",this.onPointerBound),window.removeEventListener("pointerup",this.onUpBound),this.canvas.removeEventListener("pointerleave",this.onLeaveBound),window.removeEventListener("resize",this.onResizeBound),this.themeBtn.remove(),this.canvas.remove()}}const{attach:Vs,additive:ci,casting:J0,ring:fa,vernier:Q0}=ka,{PI:Ot,sin:os,cos:$s,exp:Hr}=Math,Te=Ot/2,Fe=(s,t=0,e=0,a=0)=>Vs(s,new W,t,e,a),sr=`
  uniform float A,B,T,L,C;
  varying vec2 st;
  varying vec3 P,N,V;
  const float pi=3.14159265;
  vec3 hue(){return mix(vec3(1.,.51,.135),vec3(.13,.64,1.),C);}
  vec3 spectrum(float x){return .54+.46*cos(6.283*(vec3(.0,.68,.34)+x));}
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
`;function sa(){const s=new W,t=Mi(),e=[],a={A:{value:0},B:{value:0},T:{value:0},L:{value:0},C:{value:0}};function o(g,v="",b=!1){return new ze({...b?{toneMapped:!1}:ci,side:Mt,forceSinglePass:!0,uniforms:a,vertexShader:`${sr} void main(){
        st=uv; P=position; N=normalMatrix*normal;
        float x=uv.x,y=uv.y,d=2.*y-1.;
        ${v}
        vec4 mv=modelViewMatrix*vec4(P,1.); V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${sr}
        float rule(float w){
          float dx=max(.0001,fwidth(w));
          return (1.-smoothstep(.07,1.,abs(fract(w+.5)-.5)/dx))*(1.-smoothstep(.38,.85,dx));
        }
        void main(){
        vec3 h=hue(),n=unit(N),v=unit(V);
        float x=st.x,y=st.y,d=2.*y-1.,rim=1.-min(1.,abs(dot(n,v)));
        ${g}
      }`})}function i(g,v,b){return Vs(g,new U(v,b))}function r(g,v,b,y,x,w=!1){const S=i(g,new G(1,1,v,b),o(x,y,w));return S.frustumCulled=!1,S}function n(g){return o(`vec3 r=reflect(-v,n);
      float bands=pow(abs(dot(unit(vec3(P.xy,0.)),vec3(.85,.526,0.))),9.);
      float key=line(r.y-.54+.31*r.x,8.)+.77*line(r.x+.79,17.);
      float grain=.92+.08*sin(521.*length(P.xy)+17.*P.z);
      vec3 alloy=mix(vec3(.94,.59,.26),vec3(.62,.78,.97),C);
      vec3 base=${g?"vec3(.09,.13,.18)":"alloy"};
      gl_FragColor=vec4(grain*(base*(.19+.23*(1.-rim)+.89*bands+key)+.44*key*key+.21*rim*rim*alloy),1.);`,"",!0)}const l=n(!1),h=n(!0),c=o(`vec3 r=reflect(-v,n),q=refract(-v,faceforward(n,-v,n),.656);
    float shine=line(r.y+.35*r.x-.47,19.)+.64*line(r.x+.66,26.);
    float path=q.x+.3*q.y+.22*P.x+.12*P.y;
    vec3 film=mix(mix(h,vec3(.29,.64,1.),.54),spectrum(.54+path*.26),.28);
    gl_FragColor=vec4(film*(.053+.61*rim*rim+.27*line(path+.24,18.))+.57*shine,1.);`);function d(g,v,b=120){const y=Fe(g);J0(y,h,12,v,v+.18,.105,.027,.012,0,!1),fa(y,v,.026,l),fa(y,v+.18,.018,l),e.push(Q0(y,v+.155,b,.125,.071).material.color);for(const w of[-.066,.066])fa(y,v+.02,.012,l).position.z=w;const x=new Se(.024,10,8);for(let w=0;w<12;w++){const S=(w+.5)*Ot/6;i(y,x,l).position.set((v+.095)*$s(S),(v+.095)*os(S),-.06)}return y}function p(g,v,b,y,x="1.",w="h"){const S=new we().setAttribute("position",new Ue(Array.from({length:v},(M,T)=>b(T)).flat(),3)),k=o(`vec2 q=gl_PointCoord-.5; float r=length(q);
      float spike=(line(q.x,95.)+line(abs(q.y)-.577*abs(q.x),110.))*exp(-r*9.);
      gl_FragColor=vec4(${w},(${x})*(1.-smoothstep(.38,.5,r))*(exp(-r*r*760.)+spike+.27*exp(-r*10.)));`,`gl_PointSize=max(1.,${y.toFixed(2)}/max(.01,-(modelViewMatrix*vec4(P,1.)).z));`);return Vs(g,new Re(S,k))}const f=(g,v,b="1.")=>p(g,1,()=>[0,0,0],v,b,"mix(h,vec3(1.),.32)");function m(g,v,b,y){const x=[];for(let S=0;S<=b;S++){const k=v*(S/b-.5);x.push(k,0,0,k,y*(S%10===0?1:S%5===0?.62:.32),0)}const w=new Bt({...ci,opacity:.8});return e.push(w.color),Vs(g,new as(new we().setAttribute("position",new Ue(x,3)),w))}function u(g,v,b=11,y=[.68,.42],x=(w,S)=>Hr(-17*(w*w+S*S))){const w=new L(16764040),S=new L(9168127);return{root:s,cameraPos:[0,0,b],cameraLookAt:[0,0,0],fov:34,tuneLabel:g[0],tuneBLabel:g[1],update({tune01:k,tuneB01:M,warmth01:T,t:P,reducedMotion:A,pointerX:$,pointerY:ee}){const V=a.A.value=k-y[0],D=a.B.value=M-y[1],q=a.L.value=x(V,D);return a.C.value=se.smoothstep(.9-T,0,.68),e.forEach(N=>N.lerpColors(w,S,a.C.value)),s.rotation.set(ee*.07,$*.1,0),v(V,D,a.T.value=A?0:P,q),q},dispose(){const k=new Set([l,h,c]);s.traverse(M=>{(M instanceof U||M instanceof bs||M instanceof Re)&&(k.add(M.geometry),k.add(M.material))}),k.forEach(M=>M.dispose()),e.length=0,s.clear()}}}return p(s,1600,()=>[t()*24-12,t()*16-8,-4-t()*6],72,".52"),{root:s,rand:t,shader:o,mesh:i,sheet:r,brass:l,black:h,glass:c,dial:d,dust:p,star:f,ruled:m,finish:u}}const ro=`float f=1.7*line(d,39.)+.42*line(d,3.)+.31*line(abs(d)-.73,87.);
  gl_FragColor=vec4(h+.38*L,f*(1.+.38*sq(cos(16.*x-2.*T))));`;function eh({root:s,rand:t,sheet:e,dial:a,mesh:o,glass:i,dust:r,star:n,finish:l}){const h=Fe(s);h.rotation.set(.16,-.24,-.075);for(const c of[-1,1]){const d=a(h,1.49);d.position.x=c*4.12,d.rotation.y=-Te,o(d,new tt(1.48,96),i),n(d,1250),r(h,3600,()=>{const p=t()*10-5,f=t();return[p,c*(1.97+.24*os(3*p+c)+.21*$s(5*p)+f*f*1.6),t()*1.6-1.8]},148,".31","mix(h,vec3(.39,.55,1.),smoothstep(2.,3.,abs(P.y)))"),e(h,140,16,`float q=10.*x-5.;
      P=vec3(q,${c}.0*(1.85+1.6*y+.25*sin(q*3.+y)+.15*sin(8.*q+3.*y)),y-1.6);`,"gl_FragColor=vec4(h,(.23+.07*sin(P.x*42.+y*4.))*exp(-4.*y));")}for(const c of[-1,0,1]){const d=c===-1;e(h,320,32,`
    vec2 err=${d?"vec2(0.)":"vec2(A,B)"};
    float a=(x-.5)*(20.+14.*err.x)+4.*err.y, bend=.24*sin(2.*a+err.y*5.+T*.83);
    float env=sin(pi*x), twist=.84*cos(a)+.21*T;
    float w=.12+.48*env, f=pi*d;
    vec2 section=${c===1?"vec2(.73*cos(f),.46*sin(f))":"vec2(d,0.)"};
    P=vec3(8.24*(x-.5),env*(sin(a)+bend),.6*env*cos(a));
    P.yz+=w*mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*section;`,d?"gl_FragColor=vec4(vec3(.64,.87,1.),(1.-L)*(.08+.94*step(.4,fract(x*54.))*line(d,17.)));":c===0?ro:`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
     float thread=rule(16.*y+1.4*sin(17.*x+T));
     vec3 silk=mix(h,spectrum(.6+.32*edge+.09*sin(11.*x-T)),.29+.17*edge);
     gl_FragColor=vec4(silk,.055+.35*sq(edge)+(.11+.23*edge)*thread+.045*sq(sin(29.*x-T)));`)}return l(["Frequency","Phase"],()=>{})}function th({root:s,sheet:t,dial:e,finish:a}){const o=Fe(s,0,-.62);o.rotation.x=.44,e(o,3.78,300).rotation.x=-Te,t(o,320,1,`float q=2.*pi*x;
    float gain=exp(-(3.4+B*7.)*sq(sin((12.+6.*A)*sin(q))));
    P=vec3(3.65*sin(q),y*(.17+.59*gain),3.65*cos(q));`,`float rule=line(fract(x*160.)-.5,8.);
    gl_FragColor=vec4(h,(.11+.45*rule)*(1.-y)+.26*line(y-1.,24.));`);for(const i of[!1,!0])t(o,240,90,`vec2 err=${i?"vec2(0.)":"vec2(A,B)"};
      float q=(x-.5)*6.8,z=d*2.42*sqrt(max(.08,1.-.082*q*q)),phase=q*(5.+err.x*3.)+.66*sin(z*2.+T*.38);
      float comb=exp(-(3.4+err.y*7.)*sq(sin(phase*.5)));
      float amp=exp(-.23*q*q-.23*z*z);
      P=vec3(q,.08+amp*(.31+2.18*comb)+.035*sin(16.*q+4.*z),z+.057*q*q-.25);`,`float ridge=rule(y*30.), wire=rule(x*96.);
      float fade=smoothstep(0.,.09,min(x,1.-x));
      ${i?"gl_FragColor=vec4(vec3(.61,.85,1.),fade*(1.-L)*step(.3,fract(48.*x))*ridge*.65);":`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
       vec3 tone=mix(h,vec3(.87,.98,1.),smoothstep(.6,2.6,P.y)*(.6+.26*L));
       gl_FragColor=vec4(tone*fade*(.052+.21*sq(edge)+(.97+.41*L)*ridge+.12*wire+.36*line(fract(y*30.+.5)-.5,9.)),1.);`}`,!i);return a(["Peak spacing","Sharpness"],(i,r,n)=>{o.rotation.y=-.25+.09*os(n*.23)})}function Gr(s,t,e,a=0){for(const o of[-e,-e+.28]){const i=s.dial(t,.34,60);i.position.x=o,i.rotation.y=Te}s.sheet(t,1,1,`P=vec3(mix(-${e.toFixed(2)},${a.toFixed(3)},x),.35*d,0.);`,ro),s.star(t,1560).position.x=a,s.star(t,840).position.x=-e}function sh(s){const{root:t,mesh:e,glass:a,dial:o,sheet:i,star:r,dust:n,rand:l,finish:h}=s,c=Fe(t,-1.32);c.rotation.set(.21,-.18,.04),Gr(s,c,3.08,-.733);const d=Fe(c),p=new j(1.27,1.27,1.63,3).rotateX(-Te);e(d,p,a);for(const m of[-.79,.79]){const u=e(d,new At(1.19,1.26,3,1,Te),s.brass);u.position.z=m}Vs(d,new as(new gr(p),new Bt({...ci,color:12577279})));const f=[-1,1].map(m=>{const u=o(c,.49,80);u.position.set(4.87,m*1.41,-.32),u.rotation.y=-1.11,e(u,new tt(.49,60),a),r(u,1820,".18+L");const g=n(c,1550,v=>{const b=l()**2,y=b*6+v%3*2.094+l()*.74;return[b*$s(y),b*os(y),l()*.64]},169,".23");return g.position.set(2.78,m*1.85,-.48),g});for(const m of[!0,!1])for(const u of[-1,0,1])i(c,1,144,`
    float slope=.15*d+.27*A, exitX=(1.27-.733*slope)/(1.73205+slope);
    vec3 hit=vec3(exitX,1.27-1.73205*exitX,.23*${u}.0+.13*d);
    vec3 target=vec3(4.87,1.84*A+d*(1.41+B*1.72),-.32*d*d+.29*${u}.0);
    P=${m?"mix(vec3(-.733,0.,0.),hit,x)":"mix(hit,target,x)"};`,`vec3 band=spectrum(.764*y-.026);
    float ray=rule(y*29.)+.53*rule(y*87.);
    float hot=line(abs(d)-.985,58.)+line(d,52.);
    float flux=${m?".24+.81*line(1.-x,16.)":".094+.23*line(x,7.)+.22*line(1.-x,22.)"};
    gl_FragColor=vec4(mix(band*band,h,.085),(${u?".43":"1."}*flux+.21*ray+.49*hot)*(1.+.41*L));`);return h(["Prism aim","Spread"],(m,u,g)=>{c.rotation.y=-.18+.085*os(.63*g)+.3*m,f.forEach((v,b)=>{v.rotation.z=g*(b?.21:-.25)})})}function ah(s){const{root:t,sheet:e,dial:a,mesh:o,glass:i,brass:r,ruled:n,finish:l}=s,h=Fe(t,-1.75);h.rotation.set(-.17,.24,.04),Gr(s,h,2.73);const c=a(h,1.46,180);o(c,new j(1.43,1.43,.14,96).rotateX(Te),i),e(c,1,1,"P=vec3(2.8*x-1.4,d*1.4,.08);",`float r=length(P.xy), grooves=rule(96.*y)+.35*rule(48.*y);
     vec3 opal=mix(h,spectrum(.8*y+.21*A+rim),.6);
     gl_FragColor=vec4(opal,step(r,1.4)*(.47*grooves+.16*rule(9.*r)+.32*line(r-1.32,38.)));`);const d=Fe(h);for(const p of[4.93,5.12])o(d,new Pe(p,.024,8,144,1.37),r).rotation.z=-.685;for(let p=-8;p<=8;p++){const f=Fe(d);f.rotation.z=p*.078;const m=n(f,.3,10,.14);m.rotation.z=-Te,m.position.x=5;const u=o(f,new j(.038,.017,.38,8),r);u.rotation.z=Te,u.position.x=5.13,e(h,48,1,`float order=${p}.0, angle=.27*A+order*(.078+.028*B)+d*.035;
      float r=x*5.;
      P=vec3(r*cos(angle),r*sin(angle),.47*sin(x*pi+order*.24)*sin(pi*x));`,`vec3 band=spectrum(.36+${p}.0*.045+.021*d);
      float comb=.28*rule(4.*d)+.23*rule(x*29.-T*.34)*sq(d);
      gl_FragColor=vec4(mix(band*band,h,.24),(.36+.64*x)*(.16+comb+1.37*line(d,13.)+(.67+L)*line(1.-x,36.)));`)}return l(["Incidence","Groove pitch"],(p,f)=>{c.rotation.set(.18*f,-.97+p*.55,0)},13.5)}function oh({root:s,mesh:t,shader:e,dial:a,dust:o,rand:i,star:r,finish:n}){const l=Fe(s),h=a(s,3.03,360);h.rotation.set(1.13,.13,-.3),r(l,2170);for(const[c,d]of[.414,-.016,.105].entries()){const p=1.03+c*.51;t(l,new Pe(p,.46,56,240),e(`
      float q=x*2.*pi,f=y*2.*pi;
      float w=sin(21.*q+sin(7.*f+q*11.))+.55*cos(43.*q-7.*f);
      float gas=.5+.5*sin(9.*f+4.*w+sin(39.*q+3.*w));
      float veins=.5+.5*cos(q*187.+w*8.+sin(13.*f));
      float gain=1.+A*${c-1}.0;
      vec3 ion=spectrum(${d}-B*.146);
      gl_FragColor=vec4(mix(ion,h,.43),gain*(.028+.22*rim*rim+.16*sq(gas))*(.36+.54*veins+.23*L));`,`float q=2.*pi*x,f=2.*pi*y;
      P+=normal*(.083*sin(q*13.+f*4.)+.042*sin(q*38.-f*7.)+.023*cos(q*103.+f*3.));
      P.z+=.23*sin(5.*q)+.14*cos(3.*q+f); P.xy*=1.+.12*A*${c-1}.0;`)),o(l,2800,f=>{const m=Math.floor(f/26)*2.4+i()*.028,u=p+.22+i()**3*.61;return[$s(m)*u,os(m)*u,i()*.64-.32]},99,".26+.14*L",`spectrum(${d}-B*.146)`)}return n(["Element mix","Redshift z"],(c,d,p)=>{l.rotation.set(.52+.24*c,.31+.27*d,p*.052),h.rotation.z=.19*p+2*d},10)}function ih({root:s,sheet:t,ruled:e,dial:a,finish:o}){const i=Fe(s);i.rotation.set(-.21,-.19,.09);for(const r of[-1,1]){const n=a(i,1.22);n.rotation.y=-Te,n.position.x=r*4.12,t(i,300,6,`float f=15.*x+T*.38+pi*B,r=${r}.0*(1.+d*.21+.21*A);
      P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,`float bars=step(.16,fract(83.*x))*step(.15,fract(31.*x));
      gl_FragColor=vec4(mix(spectrum(.74-.74*x+.1*B),h,.34),.41*bars+.9*line(abs(d)-.91,28.)+.21+.31*rule(6.*d));`)}t(i,280,18,`float f=15.*x+T*.38+pi*B,r=d*(1.+.21*A);
    P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,"gl_FragColor=vec4(mix(h,spectrum(.74-.74*x+.1*B),.41),.046+.24*rule(94.*x)+.18*rule(11.*y)+.42*line(d,18.));"),e(i,8.24,200,.23).position.y=-1.78;for(const r of[!1,!0])for(const n of[.096,.148,.233,.249,.393,.485,.502,.654,.715,.84,.858,.912])t(i,1,1,`float u=${n}${r?"":"+.119*B+.072*A*sin(23.*"+n+")"};
        float f=u*15.+T*.38${r?"":"+pi*B"},r=(2.*x-1.)*${r?"1.":"(1.+.21*A)"};
        P=vec3(8.24*u-4.12+.071*d,r*cos(f),r*sin(f));`,r?"gl_FragColor=vec4(h,(1.-L)*step(.45,fract(x*17.))*line(d,4.));":`gl_FragColor=vec4(mix(spectrum(.74-.74*${n}),vec3(1.),.24+.54*L),(1.6+A*cos(23.*${n}))*line(d,5.));`);return o(["Line strength","Doppler shift"],()=>{})}function rh({root:s,mesh:t,glass:e,brass:a,black:o,shader:i,dial:r,ruled:n,sheet:l,star:h,finish:c}){const d=Fe(s,0,.13);d.rotation.set(-.81,.02,-.68),t(d,new j(3.92,3.84,.22,128).rotateX(Te),i(`
    vec2 grid=fract(P.xy*3.6+.5)-.5;
    float r=length(grid);
    gl_FragColor=vec4(vec3(.05,.074,.098)*smoothstep(.056,.114,r)+h*(.06*line(r-.11,42.)+.095*line(length(P.xy)-3.79,18.)),1.);`,"",!0)).position.z=-.63,r(d,3.9,300).position.z=-.55;const p=[0,Te].map(g=>{const v=Fe(d);v.rotation.z=g;for(const w of[-1,1]){const S=t(v,new j(.053,.053,3.46,20),a);S.rotation.z=Te,S.position.set(1.86,w*.26,-.4)}n(v,3,80,.16).position.set(1.91,.39,-.48);const b=Fe(v),y=r(b,.42,60);y.rotation.y=-Te,t(y,new j(.416,.416,.19,64).rotateX(Te),a).position.z=-.1,t(b,new j(.51,.51,.19,36).rotateX(Te),o).position.z=-.365,h(b,820).position.x=-.06;const x=Fe(v);return t(x,new j(.018,.018,1,12).rotateZ(Te).translate(.5,0,0),i("gl_FragColor=vec4(h+vec3(.4),1.);")),l(x,1,1,"P=vec3(x,d*.18,0.);",ro),{cart:b,laser:x}}),f=new Q(.83,.83,.83);t(d,f,e),t(d,new G(1.16,.83).rotateX(Te).rotateZ(Ot/4),i(`
    gl_FragColor=vec4(mix(h,spectrum(.41+.23*x),.63),.19+.41*rule(x*21.)+.51*line(d,6.));`)),h(d,1470),Vs(d,new as(new gr(f),new Bt({color:12839935})));const m=r(d,.19,40);m.position.x=-2.31,m.rotation.y=Te;const u=r(d,.94);u.position.y=-2.31,u.rotation.x=.55,t(u,new tt(.94,90),i(`
    float r=length(P.xy), phase=r*r*69.+(A-B)*31.;
    float airy=1./(1.+(9.+23.*L)*sq(sin(.5*phase)));
    gl_FragColor=vec4(vec3(.016,.03,.051)+h*(.09+.31*sq(cos(.5*phase))+airy*(.84+.81*L))+.31*airy,1.);`,"",!0));for(const g of[Ot,-Te]){const v=Fe(d);v.rotation.z=g,l(v,1,1,"P=vec3(2.31*x,d*.13,0.);",ro),h(v,990).position.x=2.31}return c(["Mirror X","Mirror Y"],(g,v)=>{p.forEach(({cart:b,laser:y},x)=>{b.position.x=y.scale.x=2.38+1.65*(x?v:g)})},12,[.5,.5],(g,v)=>Hr(-27*(g-v)**2))}function nh({root:s,sheet:t,dial:e,mesh:a,brass:o,star:i,finish:r}){const n=Fe(s,0,.28);n.rotation.x=-.99,e(n,3.78,360),fa(n,3.68,.067,o);const l=[-1,1].map(h=>{const c=Fe(n,2.98*h);return a(c,new j(.13,.045,.55,24).rotateX(Te),o).position.z=.29,fa(c,.245,.031,o),i(c,1290),c});return t(n,256,150,`
    vec2 p=3.78*y*vec2(cos(2.*pi*x),sin(2.*pi*x));
    float l=length(p+vec2(2.98,0.)),r=length(p-vec2(2.98,0.));
    float z=sin(l*(14.+A*6.)-T*3.+A*5.)+sin(r*(14.+B*6.)-T*3.+B*5.);
    P=vec3(p,mix(.07*z,.11*cos(y*57.),L));`,`vec3 slope=unit(cross(dFdx(V),dFdy(V))), ray=reflect(-v,slope);
    float caustic=line(ray.x+.31*ray.y,8.)+.7*line(ray.y-.27,14.);
    float ridge=line(P.z-.108,110.)+.32*line(P.z+.109,106.);
    float fringe=rule(9.*y+.37*(A-B)+.46*P.z);
    vec3 sky=mix(vec3(.026,.046,.071),vec3(.18,.28,.37),sq(ray.z));
    gl_FragColor=vec4(sky+h*(caustic*.46+.23*fringe+ridge*(.2+.67*L))+.31*sq(caustic),1.);`,!0),r(["Left drive","Right drive"],(h,c,d,p)=>{l.forEach((f,m)=>{f.position.z=.07+.066*(1-p)*os(d*3-(m?c:h)*5)})},11,[.5,.5])}function Ur({dust:s,rand:t},e){for(const[a,o]of[[1080,98],[69,320],[12,1510]])s(e,a,()=>{const i=t()**.67,r=t()*2*Ot;return[i*3.8*$s(r),i*2.15*os(r),t()-.5]},o,".015+1.55*L*L","mix(vec3(1.,.72,.31),vec3(.77,.91,1.),.3+.3*sin(P.x*42.))")}function lh(s){const{root:t,sheet:e,mesh:a,glass:o,dial:i,brass:r,finish:n}=s,l=Fe(t);l.rotation.set(.16,-.43,-.13),Ur(s,Fe(t,0,0,-1.88));const h=[-1,1].map(c=>{const d=i(l,1.77,180);return d.position.x=c*3.04,a(d,new j(1.74,1.74,.41,12).rotateX(Te),o),a(d,new j(.028,.028,3.54,12),r).position.z=.21,e(d,1,1,"P=vec3(3.5*x-1.75,1.75*d,.23);",`float r=length(P.xy);
       float split=rule(x*26.)+.6*rule(26.*x+.48+.83*y);
       gl_FragColor=vec4(mix(h,spectrum(.4*x+.37),.39),step(r,1.69)*(.31*split+.42*line(r-1.57,41.)));`),d});for(const c of[0,1,2])e(l,280,12,`
    float inputAngle=pi*(A+.25), outputAngle=pi*(B+.75), turn=outputAngle-inputAngle;
    float theta=${c===2?"outputAngle":"inputAngle"}+${c===1?"pi*.5":"0."};
    float u=${c===2?"1.+x*.25":"x"}, gain=${c===2?"cos(turn)":c?".49":"1."};
    float w=1.24*gain*sin(23.*u-2.*T+${c===1?"1.46":"0."})+.36*d;
    P=vec3(u*6.08-3.04,w*cos(theta),-w*sin(theta));
    P.y+=${c===1?".42":"-.11"}*sin(pi*x);`,`float flux=${c===2?"sq(cos(pi*(A-B-.5)))":"1."};
   gl_FragColor=vec4(${c===1?"vec3(.38,.63,1.)":"h+.14"},flux*(1.6*line(d,18.)+.31*line(d,2.)+.24*rule(y*6.)));`);return n(["Polarizer","Analyzer"],(c,d)=>{h.forEach((p,f)=>p.rotation.set(0,-Te,Ot*(f?d+.75:c+.25),"YXZ"))},11,[.25,.75],(c,d)=>$s(Ot*(c-d))**2)}function ch(s){const{root:t,rand:e,sheet:a,dial:o,dust:i,finish:r}=s,n=Fe(t);n.rotation.z=.24,Ur(s,Fe(t,0,0,-1.1));const l=o(t,3.46,240);l.rotation.x=-.83,a(l,1,1,"P=vec3(6.88*x-3.44,3.44*d,0.);",`float r=length(P.xy);
     gl_FragColor=vec4(h,step(r,3.42)*(.1*rule(56.*x)+.54*line(r-3.31,55.)+.26*line(P.x,58.)));`);for(const h of[-1,1])s.star(l,1250).position.x=h*3.4;a(n,1,1,"P=vec3(10.*x-5.,3.2*d,-1.7);",`vec2 p=P.xy;
      float plume=exp(-sq(p.x+.6-.32*sin(3.*p.y))*2.)*(1.-smoothstep(.2,1.3,p.y));
      float halo=exp(-.27*sq(p.x)-.62*sq(p.y-.52));
      vec3 sky=mix(vec3(.99,.31,.095),vec3(.11,.46,.91),C);
      gl_FragColor=vec4(sky,(1.-L)*halo*(.86-.75*plume));`);for(let h=0;h<26;h++){const c=(h-12.5)*.153,d=e().toFixed(3);a(n,152,8,`float f=${d},q=9.*x-4.5;
      float curl=sin(1.45*q+f+.23*T)+.31*sin(3.6*q+3.*f+.37*T);
      float bend=exp(-sq(q+.75))*1.17-.61*exp(-sq(q-.47)*3.);
      P=vec3(q+.27*curl,${c.toFixed(3)}+.32*curl+.74*bend+.29*d,(f-.5)*1.4+.37*cos(q+f+d));`,`float hair=sq(sin(37.*y+3.*sin(18.*x)+.5*sin(79.*x)));
      float alpha=sq(cos(pi*(A-B+.5)));
      vec3 tint=mix(h,vec3(.33,.51,.89),${d});
      gl_FragColor=vec4(tint,alpha*sin(pi*x)*(.16*hair+.96*line(d,42.)+.19*line(d,3.))); `)}return i(n,3800,()=>{const h=e()*9-4.5;return[h,.48*os(h*1.4)+(e()-.5)*3.87,e()]},93,".81*(1.-L)"),r(["Filter angle","Field axis"],(h,c)=>{n.rotation.z=.24+Ot*c,l.rotation.z=Ot*h},11,[.5,.5],(h,c)=>$s(Ot*(h-c))**2)}function hh(s,t){const e=t==="b";switch(s){case"wave_shaper":return(e?eh:th)(sa());case"light_dispersion":return(e?sh:ah)(sa());case"spectral_prism":return(e?oh:ih)(sa());case"michelson_fringe":return(e?rh:nh)(sa());case"polarization_filter":return(e?lh:ch)(sa());default:return null}}const{additive:ar,attach:hi,casting:Vr,ring:ts}=ka,{PI:lt,sin:It,cos:_i,exp:dh}=Math,So=lt*2,Ae=(s,t=0,e=0,a=0)=>hi(s,new W,t,e,a),Ha=`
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
  }`,ph=`
  float ruling(float x){
    float w=max(.0001,fwidth(x));
    return (1.-smoothstep(.15,.94,abs(fract(x+.5)-.5)/w))*(1.-smoothstep(.32,.84,w));
  }
  float spiral(vec2 q){
    float r=length(q),u=atan(q.y,q.x+.00001)+3.6*log(.19+r);
    float dust=cloud(vec3(q*9.,2.));
    float lanes=exp(-sq(3.2*sin(u+.74*dust)))*smoothstep(.24,.74,dust);
    return (1.-smoothstep(.55,1.,r))*(1.9*exp(-r*11.)+.16*dust+lanes+.9*exp(-sq(r*29.)));
  }`;function mh(){const s=new W,t=Mi(),e={time:{value:0},cold:{value:0},a:{value:0},b:{value:0},lock:{value:0}};function a(u,g=!1,v="",b=!1){return new ze({...g?{}:ar,side:Mt,forceSinglePass:!0,uniforms:e,vertexShader:`${Ha} void main(){
        st=uv; vec3 p=position; ${v}
        local=p; N=normalMatrix*normal;
        vec4 mv=${b?"modelViewMatrix[3]+vec4(p.xy*length(modelViewMatrix[0].xyz),0.,0.)":"modelViewMatrix*vec4(p,1.)"};
        V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${Ha} ${ph} void main(){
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
    gl_FragColor=vec4(mix(h,vec3(.39,.75,1.),.65),.027+.48*pow(rim,3.)+.32*glare+.065*caustic);`);function l(u,g,v){return hi(u,new U(g,v))}function h(u,g,v=0,b=180){const y=Ae(u,0,0,v),x=Math.min(.18,g*.19);return Vr(y,r,12,g-x,g,.074,.022,.009,0,!1),ts(y,g+.005,.021,i),ts(y,g-x,.015,i),l(y,new At(g-x,g,192),a(`
      float x=(atan(local.y,local.x)/6.2831853+.5)*${b.toFixed(1)};
      float y=(${g.toFixed(5)}-length(local.xy))/${x.toFixed(5)};
      float scale=ruling(x)*step(y,.4)+ruling(x/5.)*step(y,.71)+ruling(x/10.)*step(y,.91);
      gl_FragColor=vec4(mix(h,vec3(1.),.35),.86*scale+.32*line(y-.88,24.));`)).position.z=.05,y}const c=new G;function d(u,g,v="h",b="1."){const y=l(u,c,a(`vec2 q=st-.5; float d=length(q);
      float spike=(line(q.y,290.)+.64*line(q.x,280.)+.44*line(abs(q.x)-abs(q.y),260.)*exp(-d*6.))*exp(-d*6.);
      vec3 glow=mix(${v},vec3(1.),.86*exp(-d*21.));
      gl_FragColor=vec4(glow*(${b}),(1.-smoothstep(.32,.5,d))*(2.5*exp(-sq(49.*d))+.63*exp(-14.*d)+spike));`,!1,"",!0));return y.scale.setScalar(g),y}function p(u,g,v,b,y="mix(accent(),vec3(.65,.83,1.),f)",x=""){const w=new we().setAttribute("position",new Ue(Array.from({length:g},(k,M)=>b(M)).flat(),3)),S=hi(u,new Re(w,new ze({...ar,uniforms:e,vertexShader:`${Ha} varying float f; void main(){
        f=hash3(position*1.7+.3); vec3 p=position; ${x} local=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,${v.toFixed(1)}*(.25+.75*f*f)/max(.25,gl_Position.w)); }`,fragmentShader:`${Ha} varying float f; void main(){
        vec2 q=gl_PointCoord-.5; float d=length(q);
        gl_FragColor=vec4(${y},.85*exp(-64.*d*d)+.14*exp(-16.*d*d)); }`})));return x&&(S.frustumCulled=!1),S}function f(u,g,v,b,y=""){const x=Ae(u,0,0,b);l(x,new G(g,v),a(`
      vec2 q=2.*st-1.,e=1.-abs(q);
      float edge=min(e.x,e.y), grid=ruling(st.x*10.)+ruling(st.y*8.);
      float ticks=ruling(st.x*100.)*step(e.y,.046)+ruling(st.y*80.)*step(e.x,.036);
      vec3 col=mix(vec3(.33,.68,1.),h,.31)*(.034+.09*rim+.046*grid+.72*ticks+
        .76*line(edge,165.)+.24*line(edge-.027,185.)+.06*line(q.x+.34*q.y-.67,6.));
      ${y}
      gl_FragColor=vec4(col,1.);`));const w=new Q(g*.084,.065,.093);for(const S of[-1,1])for(const k of[-1,1])l(x,w,i).position.set(S*g*.46,k*v*.5,0);return x}p(s,2200,55,()=>[(t()-.5)*24,(t()-.5)*15,-4-t()*7]);function m(u,g,v,b,y){e.time.value=u,e.a.value=g,e.b.value=v,e.lock.value=b,e.cold.value=y}return{root:s,rand:t,brass:i,obsidian:r,glass:n,shader:a,mesh:l,dial:h,halo:d,dust:p,plate:f,frame:m}}function Nr(s,t){const e=Ae(s.root),a=Ae(e),{rand:o}=s;if(t){s.mesh(e,new Se(1.94,80,56),s.glass);for(let l=0;l<6;l++)ts(e,1.94,.006,s.brass).rotation.y=l*lt/6;s.dial(e,2.77,0,240).rotation.y=.32,s.dial(e,2.22).rotation.set(1.24,.45,-.22)}else{e.scale.setScalar(.9);const l=1.83,h=new Q(2*l,2*l,2*l);s.mesh(e,h,s.shader(`vec2 q=min(st,1.-st);
      float e=min(q.x,q.y),frost=hash3(floor(local*186.));
      gl_FragColor=vec4(mix(h,vec3(.39,.8,1.),.67),(.02+.19*rim*rim+.39*line(e,55.))*(.55+.58*frost)
        +.73*line(e,440.)+.37*line(e-.024,320.)+.58*step(e,.018)*(ruling(st.x*80.)+ruling(st.y*80.)));`));const c=new Q(.49,.105,.11),d=new ot(.143,1);for(const p of[-1,1])for(const f of[-1,1])for(const m of[-1,1]){const u=Ae(e,p*l,f*l,m*l);s.mesh(u,d,s.brass),s.mesh(u,c,s.brass).position.x=-.24*p;const g=s.mesh(u,c,s.brass);g.rotation.z=lt/2,g.position.y=-.24*f;const v=s.mesh(u,c,s.brass);v.rotation.y=lt/2,v.position.z=-.24*m}}const i=t?s.dial(e,2.49,0,220):null;s.mesh(a,new G(4.5,4.5),s.shader(`
    vec2 q=st*2.-1.; float w=cloud(vec3(q*4.,1.+.04*time));
    float neb=exp(-sq((q.y-.53*q.x+w-.48)*3.))*(1.-smoothstep(.42,.98,length(q)));
    gl_FragColor=vec4(mix(vec3(.23,.39,1.),h,w*w),neb*(.22+.65*smoothstep(.35,.8,w)));`)).position.z=-.44,s.dust(a,620,69,()=>{const l=o()*2-1;return[1.52*l,.7*l+(o()-.5)*1.6,o()*1.64-.82]});const r=[[-1.42,.51,-.26],[-.87,1.15,.42],[-.17,.43,-.68],[.96,.89,.53],[1.35,-.18,-.34],[.24,-.82,.68],[-.66,-.41,.2]].map(l=>new O(...l)),n=s.shader("gl_FragColor=vec4(mix(h,m,lock),.43+.32*lock);");return r.forEach((l,h)=>{s.halo(a,h%3?1.28:2.15,"mix(h,m,lock)","1.65").position.copy(l),s.mesh(a,new et(new yi(l,r[(h+1)%r.length]),1,.011,6),n)}),(l,h,c)=>{e.rotation.set((t?-.16:.29)+c*1.14,(t?.21:-.48)+h*1.63+.057*It(l*.4),-.09),i&&i.rotation.set(.33+c,1.16+.22*It(l*.24)+h,l*.12)}}const uh=s=>Nr(s,!1),fh=s=>Nr(s,!0),gh=`float d=st.y-.5;
  gl_FragColor=vec4(mix(h,m,lock)+.26,(.36*line(d,6.)+1.6*line(d,37.))*(1.+.62*line(st.x-fract(time*.21),21.)));`;function vh(s){const t=Ae(s.root);t.scale.setScalar(.9);for(let a=0;a<4;a++){const o=a/3,i=s.plate(t,3.92,3.1,o*5.4-2.7,`
      col+=.56*vec3(.5,.71,1.)*spiral((q+vec2(.45,-.49))*vec2(2.7,3.8))
          +.49*h*spiral((q-vec2(.48,-.44))*vec2(3.2,5.));`);s.dust(i,220,49,()=>[(s.rand()-.5)*3.8,(s.rand()-.5)*3,0]);const r=Ae(i,o*2.35-1.17,-.74+1.28*o+.71*It(lt*o));s.halo(r,1.42,"mix(h,m,lock)","1.6"),a===3&&s.dial(r,.38,0,50)}const e=s.mesh(t,new G(1,1,128,1),s.shader(gh,!1,`
    float s=st.x; p=vec3(s*(2.35+1.6*b)-1.17,-.74+1.28*s+(.71+1.7*a)*sin(3.141593*s)+p.y*.32,s*5.4-2.7);`));return e.frustumCulled=!1,a=>{t.rotation.set(.31,.88+.043*It(a*.35),-.13)}}function yh(s){const t=Ae(s.root);s.dial(t,2.74,-.86,220).rotation.y=-.75;const e=s.shader(`float pulse=line(fract(st.x*2.7-time*.23)-.5,12.);
    gl_FragColor=vec4(mix(vec3(.21,.56,1.),h,st.x),(.12+.61*rim*rim+.55*pulse)*sin(3.14159*st.x));`);for(let l=-5;l<=5;l++){if(!l)continue;const h=new Ht(Array.from({length:18},(c,d)=>{const p=d/17;return new O(p*9-4.5,l*.42+.61*It(5*p+l*.37)+.19*_i(11*p+l),-.6+.75*It(4*p+l))}));s.mesh(t,new et(h,100,.033+.04*s.rand(),10),e)}const a=new Ht([[-4,-1,-.1],[-1.7,.36,.19],[.62,.94,.33],[3.3,.16,.55]].map(l=>new O(...l)));s.mesh(t,new et(a,96,.023,8),s.shader("gl_FragColor=vec4(h+.4,.93);"));const o=s.halo(t,2.6,"h","1.7"),i=Ae(t),r=s.mesh(i,new Ma(.92,2.4,64,1,!0),s.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.046+.53*rim*rim+.24*line(fract(st.y*7.+time*.42)-.5,13.));`));r.position.x=-1.2,r.rotation.z=-lt/2;const n=s.dial(i,.98,0,100);return n.position.x=-2.4,n.rotation.y=lt/2,s.halo(i,1.8,"m"),(l,h,c)=>{a.getPoint(l*.16%1,o.position),i.position.set(3.3+h*2,.16+c*2,.55),i.rotation.set(0,-.16,-.37)}}function bh(s){const t=Ae(s.root,0,-.11);t.rotation.x=.55,t.scale.setScalar(.94),s.dial(t,2.98,0,240);const e=new Ns(Array.from({length:17},(h,c)=>new ut(c/29,(c/29)**2*.81)),64),a=new Ma(.48,1,56,1,!0).translate(0,.5,0),o=s.shader(`float wave=line(fract(st.y*5.-time*.84)-.5,9.);
    gl_FragColor=vec4(mix(h,m,lock*.58),.054+.2*rim*rim+.24*wave+.34*pow(st.y,7.));`),i=Array.from({length:6},(h,c)=>{const d=c*lt/3,p=Ae(t,2.67*_i(d),2.67*It(d));s.mesh(p,e,s.brass);const f=ts(p,.55,.027,s.obsidian);f.rotation.x=lt/2,f.position.y=.247;for(let m=0;m<3;m++){const u=Ae(p);u.rotation.y=m*So/3;const g=new yi(new O(.5,.21,0),new O(0,.64,0));s.mesh(u,new et(g,1,.016,7),s.brass)}return s.mesh(p,new j(.061,.08,.17,16),s.obsidian).position.y=.63,s.halo(p,.7,"h").position.y=.72,{mount:p,beam:s.mesh(p,a,o)}}),r=s.halo(t,3,"mix(h,m,lock)","1.65"),n=new O(0,1,0),l=n.clone();return(h,c,d)=>{t.rotation.z=h*.068,r.position.set(c*2.2,d*2,1.53),i.forEach(({mount:p,beam:f})=>{l.subVectors(r.position,p.position),f.scale.y=l.length(),p.quaternion.setFromUnitVectors(n,l.normalize())})}}function xh(s){const t=Ae(s.root);return t.position.y=-.61,s.dial(t,3.16,0,240).rotation.x=-lt/2,s.mesh(t,new Se(2.95,96,56,0,So,0,lt/2),s.shader(`
    vec3 dir=unit(local),target=unit(vec3(.26,.65,.56)),q=dir-target;
    float x=17.*q.x+a*19.,y=17.*dot(q,vec3(-.5,0,.866))+b*19.;
    float wave=(cos(x)+cos(y)+cos(x+y))/3.,gain=sq(.5+.5*wave);
    float spot=exp(-24.*dot(q,q)),grid=ruling(st.x*36.)+ruling(st.y*12.);
    float fringe=line(wave-.46,18.)*(.6+.4*sin(time*2.+q.y*24.));
    vec3 col=mix(vec3(.17,.48,1.),h,gain);
    gl_FragColor=vec4(col*(.045+.39*gain*gain+.27*fringe+.19*grid+.4*rim*rim)+m*spot*(.4+gain),1.);`)),s.halo(t,2.4,"m").position.set(.26,.65,.56).setLength(2.97),e=>{t.rotation.set(.39,.12*It(e*.28),0)}}function wh(s){const t=Ae(s.root);s.dial(t,2.92,-.2,240),s.mesh(t,new tt(3.21,128),s.shader(`
    float r=length(local.xy),d=max(0.,r-.79);
    vec2 dir=local.xy/max(.001,r);
    vec3 stream=vec3(dir*9.,r*.47-time*.064);
    float wind=cloud(stream),wisps=noise3(vec3(dir*134.,wind*4.+r));
    float rays=pow(wind+.27*wisps,4.)*6.+.34*wisps;
    float veil=(.32+rays)*exp(-1.68*d)+1.55*exp(-9.*d)+1.42*line(r-.82,64.);
    vec3 light=mix(h,vec3(1.,.96,.89),exp(-5.*d));
    gl_FragColor=vec4(light*veil*(1.-smoothstep(2.4,3.2,r))*(1.4-.54*lock),1.);`));const e=Ae(t,0,0,.26);s.mesh(e,new j(.81,.85,.11,128),s.obsidian).rotation.x=lt/2,ts(e,.813,.016,s.brass).position.z=.056,ts(e,.746,.008,s.obsidian).position.z=.06,s.halo(e,3.5,"mix(h,vec3(1.),.43)","1.9-.83*lock").position.set(.626,.53,.092);for(let o=0;o<3;o++){const i=Ae(e);i.rotation.z=o*So/3-.17,s.mesh(i,new Q(2.14,.033,.036),s.obsidian).position.x=1.84}const a=[1.32,1.96,2.52].map((o,i)=>{const r=Ae(t,0,0,.06);return ts(r,o,.007,s.shader("gl_FragColor=vec4(m,.23*lock);")),s.halo(r,1.27,"m","1.75*lock*lock").position.x=o,{orbit:r,i}});return(o,i,r)=>{e.position.set(i*2.35,r*2.35,.26),a.forEach(({orbit:n,i:l})=>{n.rotation.z=.4+l*2.24+o*(.24-.061*l)})}}function Sh(s){const t=Ae(s.root),{rand:e}=s;t.scale.setScalar(.91),s.dial(t,3.72,0,300),s.halo(t,6.3,"mix(h,vec3(1.,.81,.49),.31)","2.1-.65*lock").position.x=-.35,s.dust(t,16800,57,o=>{const i=e()*So,r=o%7,n=e()+e()-1,l=r<4?2.66+n*.32:r<6?3.17+n*.14:1.79+n*.45;return[l*_i(i),l*It(i)*.94,(e()-.5)*.24]},"mix(accent(),vec3(.62,.85,1.),f*f)*.68"),s.mesh(t,new At(1,3.54,160),s.shader(`
    float r=length(local.xy*vec2(1.,1.064)),w=cloud(local*3.);
    float belts=.47*line(r-2.66,4.)+.24*line(r-3.17,11.)+.13*line(r-1.79,4.);
    gl_FragColor=vec4(h,belts*(.58+w)*(.78+.22*sin(r*82.+w*6.)));`));const a=Ae(t);return s.halo(a,1.85,"m","1.+lock").position.set(2.2,0,.16),ts(a,.14,.012,s.brass).position.set(2.2,0,.16),(o,i,r)=>{t.rotation.set(.95+r*.83,.21,-.33+i*1.52,"ZXY"),a.rotation.z=.34+o*.21}}function Mh(s){const t=Ae(s.root);t.rotation.set(.19,-.24,.15),s.dial(t,2.79,.08,240),Vr(t,s.brass,12,2.34,2.59,.094,.035,.017,0,!1),ts(t,2.3,.047,s.obsidian),s.mesh(t,new tt(2.4,128),s.shader(`
    vec2 q=local.xy*vec2(.52,.63); float r=length(q);
    gl_FragColor=vec4(mix(h+.24,vec3(.34,.58,1.),smoothstep(.06,.68,r))*spiral(q)*1.8,1.);`)).position.z=-.29,s.halo(t,2.55,"h","1.5").position.z=-.21;const e=new G(1,1,16,40),a=s.shader(`float bevel=min(st.x,1.-st.x),edge=min(bevel,st.y);
    float grain=.93+.07*sin(845.*length(local.xy)+17.*st.x);
    float polish=line(st.x-.72+.38*st.y,6.)+.4*line(st.y-.1,7.);
    vec3 slate=vec3(.063,.093,.14)*(.53+st.x+polish);
    vec3 trim=mix(h,vec3(1.),.23)*(.46+.49*polish)*smoothstep(.84,.99,st.x);
    gl_FragColor=vec4(grain*(slate+trim)+h*(.56*line(st.y,82.)+.31*line(edge,76.)),1.);`,!0,`
      float aperture=clamp(1.38+1.53*a+.29*lock,.26,2.03);
      float ang=st.x*.52359878+.8*st.y-.19*st.y*st.y-.42*a;
      float r=mix(aperture,2.36,st.y);
      p=vec3(r*cos(ang),r*sin(ang),.015+.043*st.x);`),o=new j(.046,.046,.09,18);for(let i=0;i<12;i++){const r=Ae(t);r.rotation.z=(i+.5)*lt/6,s.mesh(r,e,a).frustumCulled=!1;const n=s.mesh(r,o,s.obsidian);n.rotation.x=lt/2,n.position.x=2.46}return s.dust(t,590,86,()=>[(s.rand()-.5)*4.4,s.rand()*5,s.rand()*1.34+.1],"mix(accent(),mint(),f)*smoothstep(0.,.6,2.45-length(local.xy))","p.y=mod(p.y-time*(.57+f)+b,5.)-2.5;"),(i,r)=>{t.rotation.z=.15+r*.42+.024*It(i*.4)}}function kh(s){const t=Ae(s.root);t.scale.setScalar(.81),t.position.y=-.29;const e=Array.from({length:5},(a,o)=>{const i=s.plate(t,3.65,3.16,0,`
      col+=mix(h,vec3(.45,.7,1.),length(q)*.72)*spiral(q*vec2(1.,1.19))*1.28;
      ${o===2?`float ray=q.y-.6*q.x+.17;
        col+=vec3(1.,.067,.14)*(.096+1.9*line(ray,124.)+.5*line(ray,15.)+.67*line(edge,52.));`:""}`);return s.halo(i,1.42,o===2?"vec3(1.,.12,.21)":"h"),s.dust(i,180,51,()=>[(s.rand()-.5)*3.58,(s.rand()-.5)*3.1,0]),i});return(a,o,i,r)=>{t.rotation.set(.34,.81+.04*It(a*.32),-.09),e.forEach((n,l)=>{const h=l===2?Math.max(0,.64-i)+.34*r:0;n.position.set((l-2)*o*.79,h*1.91,(l-2)*(1.12-.43*r)),n.rotation.z=h*.38})}}const Ph=new Map([["constellation_recall",[["Viewing Azimuth","Depth Focus",.58,.46,uh],["Meridian Yaw","Ecliptic Tilt",.44,.64,fh]]],["blink_spotter",[["Curvature Fit","Target Aim",.64,.5,vh],["Intercept X","Intercept Y",.42,.58,yh]]],["radio_triangulation",[["Array Azimuth","Beam Elevation",.62,.48,bh],["Phase Delay A","Phase Delay B",.52,.6,xh]]],["coronagraph_mask",[["Occulter X","Occulter Y",.5,.5,wh],["Null Phase","Disk Tilt",.6,.44,Sh]]],["exposure_stacker",[["Shutter Aperture","Sigma Clip",.66,.52,Mh],["Stack Align","Eject Bad Frame",.54,.22,kh]]]]);function _h(s,t){return Ci(Ph.get(s)?.[t==="b"?0:1],.35)}function Ci(s,t){if(!s)return null;const[e,a,o,i,r]=s,n=mh(),l=r(n);return{root:n.root,cameraPos:[0,t,8.8],cameraLookAt:[0,0,0],fov:40,tuneLabel:e,tuneBLabel:a,update(h){const c=h.tune01-o,d=h.tuneB01-i,p=h.reducedMotion?0:h.t,f=dh(-14*(c*c+d*d));return n.frame(p,c,d,f,1-se.smoothstep(h.warmth01,.22,.9)),n.root.rotation.set(-h.pointerY*.05,h.pointerX*.08,0),l(p,c,d,f),f},dispose(){const h=new Set([n.brass,n.obsidian,n.glass]);n.root.traverse(c=>{(c instanceof U||c instanceof Re||c instanceof bs)&&(h.add(c.geometry),Array.isArray(c.material)?c.material.forEach(d=>h.add(d)):h.add(c.material))}),h.forEach(c=>c.dispose()),n.root.clear()}}}const{attach:jr,casting:no,ring:vt}=ka,{PI:st,sin:$e,cos:yt}=Math,ws=st*2,is=(s,t)=>Array.from({length:s},(e,a)=>t(a)),ce=(s,t=0,e=0,a=0)=>jr(s,new W,t,e,a);function Ch(s){const{mesh:t,shader:e,halo:a}=s;let o;function i(l,h,c){const d=t(l,o??=new Se(1,64,40),c);return d.scale.setScalar(h),d}function r(l,h,c=!1){const d=ce(l),p=c?"vec3(.39,.73,1.)":"h";return i(d,h,e(`vec3 q=local*5.+time*.13; float s=noise3(q+noise3(q*1.7));
      float cell=cloud(6.*q+2.*s), heat=.61*s+.83*cell+.21*noise3(q*22.);
      vec3 fire=mix(${p}*vec3(.54,.24,.14),${p},smoothstep(.41,.89,heat));
      fire+=vec3(1.,.94,.83)*smoothstep(.82,1.17,heat);
      gl_FragColor=vec4(fire*(.42+.73*sqrt(face))+.52*pow(rim,3.)*${p},1.);`,!0)),t(d,new G(2,2),e(`vec2 q=local.xy;
      float d=length(q),u=atan(q.y,q.x+.00001),e=abs(d-.4);
      float plume=cloud(vec3(q/max(.01,d)*9.,d*5.-time*.31));
      float rays=sq(sin(53.*u+plume*5.))+.5*sq(sin(127.*u));
      gl_FragColor=vec4(${p},(.29+sq(plume)*rays*1.93)*line(e,14.)+.68*line(e,76.));`,!1,"",!0)).scale.setScalar(h*2.5),a(d,1.15+h*7.6,p,"1.46"),d}function n(l,h,c=160){const d=t(l,new G(1,1,c,1),e(`float d=abs(st.y-.5);
      float wake=line(st.x-fract(.23*time),27.);
      gl_FragColor=vec4(h+.32,(.46*exp(-6.*d)+1.7*exp(-28.*d))*(.81+.42*lock+.54*wake));`));d.frustumCulled=!1;const p=d.geometry.attributes.position;return f=>{for(let m=0;m<=c;m++){const{x:u,y:g,z:v}=f(m/c);p.setXYZ(m,u,g+h,v),p.setXYZ(m+c+1,u,g-h,v)}p.needsUpdate=!0}}return{...s,ball:i,star:r,ribbon:n}}function Yr(s,t){const e=ce(s.root,0,t?.53:.42);e.rotation.set(-.98,0,t?.14:0,"ZXY");const a=(r,n)=>t?-1.02/Math.hypot(r+.89,n,.43)-.81/Math.hypot(r-1.17,n,.38):-1.32/Math.hypot(r,n,.48),o=new G(1,1,192,112),i=o.attributes.position;for(let r=0;r<i.count;r++){const n=i.getX(r),l=i.getY(r),h=.1+4.1*(l+.5),c=t?n*9:h*yt(n*ws),d=t?l*6.7:h*$e(n*ws);i.setXYZ(r,c,d,a(c,d))}return o.computeVertexNormals(),s.mesh(e,o,s.shader(`vec2 q=st*vec2(${t?"42.,32.":"72.,24."});
    float grid=max(ruling(q.x),ruling(q.y));
    float fall=1.-smoothstep(3.55,4.52,length(local.xy));
    float wave=line(fract(-local.z*3.-time*.21)-.5,9.);
    float contour=ruling(local.z*8.);
    gl_FragColor=vec4(mix(h,vec3(.32,.54,1.),.43*rim),fall*(.03+.16*rim*rim+.35*grid+.17*contour+.21*wave));`)),{bed:e,potential:a}}function Th(s){const{bed:t}=Yr(s,!1);s.dial(t,4.12,-.35,320),s.mesh(t,new Se(1,96,48),s.glass).scale.set(1.73,1.73,.42),s.star(t,.31).position.z=-2.35,s.dust(t,2700,76,()=>{const a=s.rand()**2,o=s.rand()*ws;return[a*yt(o),a*$e(o),-2.35+s.rand()*a]});const e=is(3,()=>s.mesh(t,new G(1,1,256,1),s.shader(`
      float d=abs(st.y-.5), caustic=.5+.5*sin(st.x*25.13274+time*.31);
      float focus=exp(-abs(b)*10.), ray=ruling(st.x*140.);
      float l=exp(-d*(7.+focus*58.))*(.48+focus*1.6)+.26*exp(-d*6.);
      gl_FragColor=vec4(h+.31,(l+.17*ray)*mix(.21+.79*smoothstep(.22,.6,caustic),1.,lock));`,!1,`float t=st.x*6.2831853,r=1.38+p.y*.46+a*.39*cos(3.*t)+b*.47*sin(t*2.);
      p=vec3(r*cos(t),r*sin(t),b*.6*cos(t*3.));`)));return(a,o,i,r)=>e.forEach((n,l)=>{n.rotation.z=a*.053+(l-1)*o*4,n.scale.setScalar(1.36+(l-1)*(.57*(1-r)+.32*i)),n.position.z=(l-1)*(.47*(1-r)+i)})}function Ah(s){const t=ce(s.root);t.rotation.set(.24,.99,-.17,"ZXY"),s.star(t,.13).position.z=-3.1;const e=is(3,o=>{const i=1.16+o*.29,r=ce(t);no(r,s.obsidian,16,i,i+.22,.32,.014,.022,0,!1),no(r,s.brass,8,i+.02,i+.15,.36,.088,.013,0,!1);for(const l of[-.21,.21])vt(r,i,.034,s.brass).position.z=l;s.dial(r,i+.21,.21),s.star(r,.046).position.set(0,i+.2,.22);const n=is(50,l=>{const h=Math.min(l,49-l)/24,c=o===1?h*h:1-h*h;return new ut(h*i,(l<25?1:-1)*(.034+.29*c))});if(s.mesh(r,new Ns(n,96).rotateX(st/2),s.glass),o===2){const l=n.map(({x:h,y:c},d)=>new ut(h,d<25?.45-.07*(h/i)**2:-c+.012));s.mesh(r,new Ns(l,96).rotateX(st/2),s.glass),vt(r,i,.024,s.brass).position.z=.38}return r}),a=s.dial(t,.84,3.25,100);return s.mesh(a,new tt(.77,90),s.shader(`
    float r=length(local.xy),d=r-abs(b*1.8);
    gl_FragColor=vec4(h+.19,.13*ruling(8.*r)+line(d,54.)+.43*line(d,9.));`)),s.halo(a,2.71,"h",".1+1.6*lock"),s.mesh(t,new G(1,1,96,4),s.shader(`
    float ray=ruling(st.x*18.), shoulder=line(fract(st.x*18.+.5)-.5,13.);
    gl_FragColor=vec4(h+.21,.035+.086*ruling(st.x*72.)+.93*ray+.39*shoulder);`,!1,`float i=st.y*4., phi=st.x*6.2831853+st.y*a*3., rack=1.84+b*1.25;
    float r=i<.5?0.:i<1.5?.86:i<2.5?1.17:i<3.5?.73:b*1.8;
    p=vec3(r*cos(phi),r*sin(phi),i<.5?-3.1:i>3.5?3.25:(i-2.)*rack);`)),(o,i,r)=>{const n=1.84+r*1.25;e.forEach((l,h)=>{l.position.z=(h-1)*n,l.rotation.z=i*(h-1)*5+o*.05})}}function Xr(s,t,e){s.dust(t,16500,63,a=>{const o=s.rand(),i=e*o,r=s.rand()+s.rand()-1,n=st*(a%2)+6.7*Math.log(1+o*2.4)+r*(a%5?.68:4);return[i*yt(n),i*$e(n),(s.rand()-.5)*(.09+.24*(1-o)**4)]}),s.mesh(t,new G(2,2),s.shader(`float r=length(local.xy);
    vec2 q=local.xy/max(.0001,r); float angle=6.7*log(1.+r*2.4);
    float lane=dot(q,vec2(-sin(angle),cos(angle)));
    float gas=noise3(vec3(local.xy*15.,time*.04));
    gl_FragColor=vec4(mix(h,vec3(.44,.55,1.),r),
      (1.-smoothstep(.72,1.,r))*(.36*exp(-19.*lane*lane)*gas+.27*exp(-5.*r)));`)).scale.setScalar(e),s.star(t,e*.087)}function or(s,t){const{bed:e,potential:a}=t?{bed:ce(s.root),potential:()=>0}:Yr(s,!0);if(t){e.rotation.set(-1.06,0,.19,"ZXY"),Xr(s,e,4.05);for(const c of[-2.32,1.94]){const d=ce(e,c,-.46,.22);s.dust(d,880,97,()=>is(3,()=>.48*(s.rand()+s.rand()-1))),s.ball(d,.51,s.glass)}}else s.star(e,.32).position.set(-.89,0,-2.42),s.star(e,.23,!0).position.set(1.17,0,-2.3);const o=s.star(e,.091),i=s.ribbon(e,.25),r=ce(e),n=ce(e),l=new O(1,0,0);s.dust(n,485,92,()=>[s.rand(),s.rand()-.5,s.rand()-.5],"mix(accent(),vec3(1.),.53)*(1.-abs(local.x))",`
      float age=fract(position.x+time*1.51);
      p=vec3(-age,position.y*age*.54,position.z*age*.54);`),s.mesh(o,new Ma(.134,.44,8).rotateZ(-st/2),s.brass),s.halo(o,2.87,"h","1.8"),r.rotation.set(.36,-.72,0),s.dial(r,.5,0,50),vt(r,.31,.024,s.shader("gl_FragColor=vec4(mix(h,m,lock),1.);")),s.mesh(r,new tt(.39,64),s.glass);const h=new O;return(c,d,p,f)=>{const m=b=>{const y=7.6*(b-.5),x=-1.54+2.95*b+3.5*d*b+(t?0:1.34*$e(ws*b));return h.set(y,x,a(y,x)+.16+(t?1.97:.17)*$e(st*b)+p*b*2.48)},u=(.42+c*(.16+.14*p))%1,g=u-.043*$e(ws*u);i(m),o.position.copy(m(g)),n.position.copy(o.position);const v=m(g+.001).sub(o.position).normalize();n.quaternion.setFromUnitVectors(l,v),o.quaternion.copy(n.quaternion),n.scale.setScalar(.32+1.37*Math.exp(-64*(g-.5)**2)),r.position.set(3.8,1.41,a(3.8,1.41)+.16),r.rotation.z=c*.54,r.scale.setScalar(1+f*.14)}}function ir(s,t){const e=ce(s.root,0,t?0:.46),a=s.star(e,t?.79:1.77),o=is(2,n=>{const l=2.43+.82*n,h=ce(e),c=ce(h);if(s.ball(c,1,s.shader(`float band=noise3(local*vec3(4.,4.,19.)+time*.09);
      gl_FragColor=vec4(vec3(.008,.015,.035)+h*(.057*band+.63*pow(rim,4.)),1.);`,!0)),n||(s.mesh(c,new At(1.21,2.13,144),s.shader(`
      float r=length(local.xy);
      float dust=.41+.28*sin(r*43.)+.14*sin(r*91.);
      if (abs(r-1.74)<.047) discard;
      gl_FragColor=vec4(mix(h,vec3(1.),.29)*dust,1.);`)).rotation.x=.55),t){vt(h,l,.033,s.brass),vt(h,l-.11,.069,s.glass),s.dial(h,l+.14);for(const d of[-1,1])s.star(h,.051).position.x=d*l}else vt(h,l,.009,s.glass);return{radius:l,world:c,track:h,tilt:.17-.32*n,size:n?.68:1,offset:(n?-1:1)*(t?Math.asin(.54/l):.32),period:(l/2.43)**1.5}});if(t){e.scale.setScalar(.85);const n=ce(e);n.rotation.set(-.83,.31,-.52),no(n,s.brass,12,3.55,3.64,.082,.049,.016,0,!1),s.dial(n,3.52);for(const l of[-.54,.54])s.star(e,.043,!0).position.set(l,0,.85)}if(!t){const n=s.plate(s.root,7.76,1.37,.21,`
      col+=h*(.3*line(q.x,95.)+.24*line(q.y-.51,42.));`);n.position.y=-2.18}const i=t?null:s.ribbon(s.root,.124,384),r=new O;return(n,l,h)=>{a.rotation.y=n*.084;const c=.45/(1+.85*l),d=n*c+l*3.5,p=.225+h*.235;o.forEach(({radius:f,world:m,track:u,tilt:g,period:v,offset:b,size:y},x)=>{u.rotation.set(st/2+(t?1.93*h:g),0,x?-.16:.08,"ZXY");const w=d/v+b;m.position.set(f*$e(w),f*yt(w),0),m.scale.setScalar(p*y)}),i?.(f=>{let m=0;for(const{radius:u,tilt:g,period:v,offset:b,size:y}of o){const x=(d+(f-.5)*40*c)/v+b;if(yt(x)<=0)continue;const w=u*Math.hypot($e(x),yt(x)*$e(g)),S=p*y,k=1-se.smoothstep(w,1.77-S,1.77+S),M=y===1?.35*(1-se.smoothstep(w,1.77-2*S,1.77+2*S)):0;m+=(k+M)*S*S*(.48+.52*Math.sqrt(Math.max(0,1-(w/1.77)**2)))}return r.set(7.5*(f-.5),-1.83-.89*(1-Math.exp(-8*m)),.25)})}}function Ih(s){const t=ce(s.root,0,.32);t.rotation.x=-.72,s.dial(t,3.29);const e=ce(t),a=s.star(e,.78),o=s.star(e,.36,!0),i=ce(s.root,0,.32,.45);vt(e,.11,.018,s.brass),vt(i,.18,.023,s.brass);for(const h of[0,st/2])s.mesh(i,new j(.013,.013,.68),s.brass).rotation.z=h;const r=s.mesh(e,new G(1,1,160,80),s.shader(`
    vec3 normalView=unit(cross(dFdx(V),dFdy(V)));
    float edge=1.-min(1.,abs(dot(normalView,unit(V))));
    float filament=pow(.5+.5*cos(st.y*94.24778+st.x*16.-time*2.),6.);
    gl_FragColor=vec4(mix(h,vec3(.32,.68,1.),st.x),.048+.74*edge*edge+.23*filament);`,!1,`float x=p.x*2.,r=sqrt(max(0.,1.-x*x))*(.12+1.62*abs(x))*(1.-x*.32);
    p=vec3(x*2.,r*cos(st.y*6.2831853),r*sin(st.y*6.2831853));`)),n=s.mesh(e,new G(1,1,144,40),s.shader(`
    float x=st.x,u=st.y*6.2831853, wind=5.*u-29.*x+time*4.;
    float knot=pow(.5+.5*cos(wind+sin(11.*x-time)),6.);
    float core=line(x-.51,5.);
    gl_FragColor=vec4(mix(h,vec3(.34,.67,1.),smoothstep(.34,.91,x))+.21,.13+.47*knot+.19*core);`,!1,`float x=st.x,u=st.y*6.2831853, r=.069+.13*sq(2.*x-1.);
    p=vec3(x,r*cos(u)+.25*sin(6.2831853*x)*x,r*sin(u)+.09);`));s.dust(n,1300,53,()=>[s.rand(),s.rand()-.5,s.rand()-.5],"mix(accent(),vec3(.46,.79,1.),local.x)",`
    float x=fract(position.x+time*.38), angle=x*17.+time;
    p=vec3(x,.26*sin(6.2831853*x)*x+.12*cos(angle),.12*sin(angle)+.09);
    p.yz+=.18*position.yz;`);const l=ce(e);return l.rotation.x=.27,s.dust(l,2600,57,()=>{const h=s.rand()*ws,c=.41+s.rand()*.39;return[c*yt(h),c*$e(h),s.rand()*.08]}),(h,c,d)=>{const p=2.77+c*1.36,f=.61+d*.81,m=-p*f/(1+f),u=p+m;e.position.set(c*.84,d*1.13,0),e.rotation.z=h*.38+.24,n.position.x=m,n.scale.x=p,a.position.x=m,o.position.x=l.position.x=u,l.rotation.z=h*1.34,o.scale.setScalar(Math.cbrt(f/.61)),r.scale.x=p/2.52,r.position.x=m+.58*p}}function zh(s){const t=ce(s.root,0,-1.41);t.rotation.x=-1.39,s.dial(t,3.13,.1,360),no(t,s.obsidian,12,2.81,3.23,.14,.02,.014,0,!1);for(const i of[2.78,3.23])vt(t,i,.038,s.brass);const e=ce(s.root,0,1.27),a=ce(s.root,0,1.27,.18);s.dial(a,.54,0,60),s.ball(a,.18,s.brass),s.mesh(s.root,new j(.044,.24,2.81),s.brass).position.y=-.1;for(const i of[-.081,.081]){const r=s.mesh(e,new j(.032,.032,6.32),s.brass);r.rotation.z=st/2,r.position.y=i}const o=[-1,1].map(i=>{const r=ce(e),n=ce(r,0,-1.58);return s.ball(r,.127,s.brass),s.mesh(r,new j(.014,.014,1.58),s.brass).position.y=-.79,s.dial(n,.86,0,90),s.star(n,.49,i>0),vt(n,.73,.028,s.brass),s.ball(n,.72,s.glass),vt(n,.74,.017,s.brass).rotation.y=.97,{joint:r,pan:n,side:i}});return(i,r,n,l)=>{const c=-.16*((2.22-1.17*r)*(1+.53*n)-(2.22+1.17*r)*(1-.53*n))+.036*(1-l)*$e(i*2);e.rotation.z=c;for(const{joint:d,pan:p,side:f}of o)d.position.x=f*2.22-1.17*r,d.rotation.z=-c,p.scale.setScalar(Math.cbrt(1+.53*f*n)),p.rotation.y=.37*$e(i*.41)}}function Zr(s,t,e,a){s.mesh(t,new G(2,2),s.shader(`
    float r=length(local.xy),beat=fract(${a}),d=fract(3.*r-beat+.5)-.5;
    float fade=1.-smoothstep(.21,1.,r);
    gl_FragColor=vec4(mix(h,vec3(.45,.72,1.),${e%2}.0),fade*(.91*line(d,14.)+.17*line(d,3.)));`))}function Lh(s){const t=ce(s.root);t.rotation.set(-1.04,-.11,-.36,"ZXY"),Xr(s,t,1.74);const e=new O(-3.41,-.36,-3.2);s.star(s.root,.16,!0).position.copy(e);const a=is(4,o=>{const i=o*st/2+.46,r=yt(i),n=$e(i),l=new O(1.33+1.84*r,1.8*n,2.04),h=new Cn(e,new O(-2,n*(2+o*.46),-2),new O(r*2.68,n*2.84,.71),l),c=h.getLength()/10,d=c*$e(2*o),p=s.star(s.root,.103);p.position.copy(l),s.dial(p,.24,0,30);const f=`.38*time+.53+${(o*.54).toFixed(3)}*a+(${d.toFixed(5)})*b`;return Zr(s,ce(s.root,l.x,l.y,l.z),o,f),s.mesh(s.root,new et(h,128,.074,12),s.shader(`
      float d=abs(st.x-fract(${f}));
      gl_FragColor=vec4(h+.19,.072+.52*pow(face,12.)+.83*exp(-31.*d));`)),s.mesh(s.root,new et(h,128,.014,6),s.shader("gl_FragColor=vec4(h+.25,.82);")),{arc:h,image:p,bead:s.star(s.root,.057),skew:d}});return(o,i,r,n)=>{t.rotation.z=-.36+.051*o,a.forEach(({arc:l,bead:h,image:c,skew:d},p)=>{const f=(.38*o+.53+i*p*.54+r*d+2)%1;l.getPointAt(f,h.position),c.scale.setScalar(.81+(.64+n)*f**10)})}}function Dh(s){const t=ce(s.root);t.rotation.x=-.44,s.ball(t,.73,s.obsidian);const e=s.mesh(t,new G(1,1,320,64),s.shader(`
    float fold=pow(.5+.5*cos(st.y*119.38+time),8.);
    float edge=exp(-abs(st.y-.5)*67.);
    gl_FragColor=vec4(mix(h,vec3(.38,.57,1.),st.y),.046+.19*fold+edge+.19*pow(abs(cos(st.x*12.566)),28.));`,!1,`float t=st.x*6.2831853,d=p.y*3.141593,r=2.69*cos(d);
    vec2 q=vec2(cos(t),sin(t)); p=vec3(q*q*q*r,sin(d)*1.44);`)),a=is(4,o=>{const i=ce(t);return Zr(s,i,o,`(time*3.1+${o}.0*b*3.6)/6.2831853`),{image:i,light:s.star(i,.133)}});return s.dial(t,3.04,0,300),s.mesh(t,new Se(.92,80,48),s.glass),s.halo(t,4.51,"h",".86+lock"),(o,i,r)=>{e.rotation.z=o*.16+.34,a.forEach(({image:n,light:l},h)=>{const c=e.rotation.z+h*st/2+i*1.58,d=o*3.1+h*r*3.6;n.position.set(2.69*yt(c),2.69*$e(c),.49*$e(r*4+h*st)),l.scale.setScalar(.69+1.16*(.5+.5*yt(d))**4)})}}function Eh(s){const t=ce(s.root),e=ce(t),a=ce(s.root);t.rotation.z=-.38,e.rotation.z=.47,a.rotation.set(-1.15,0,.34,"ZXY"),s.star(t,.48,!0),s.dial(a,2.96,0,240),vt(a,2.69,.031,s.brass);for(const n of[-1,1]){const l=ce(e,0,n*.47);s.halo(l,2.13,"mix(h,vec3(1.),.61)","1.29"),vt(l,.147,.018,s.glass).rotation.x=st/2}const o=s.star(a,.096),i=s.star(a,.052,!0);s.mesh(a,new At(.62,2.67,144),s.shader(`
    float r=length(local.xy),q=atan(local.y,local.x);
    float wave=fract(r*2.-time*(.8+.51*b)-a-.74*b);
    gl_FragColor=vec4(h,(.23+.46*sq(cos(q-time*2.12)))*line(wave-.5,14.)+.09*ruling(q*18.));`));const r=s.shader("gl_FragColor=vec4(mix(h,vec3(.24,.56,1.),.42),.11+.42*face*face);");for(const n of[1.32,2.11]){const l=new Ht(is(65,c=>{const d=.32+(st-.64)*c/64;return new O(n*$e(d)**3,n*$e(d)**2*yt(d),0)})),h=new et(l,80,.009,5);is(12,c=>s.mesh(e,h,r).rotation.y=ws*c/12)}for(const n of[-1,1]){const l=ce(e);l.rotation.z=n>0?0:st;for(const h of[.085,.34,.82]){const c=s.mesh(l,new j(h,.042,3.12,72,1,!0),s.shader(`
        float wave=.5+.5*sin(st.y*49.-time*(7.+b*6.));
        float strands=ruling(43.*st.x+st.y*1.6-time*.29);
        float shock=pow(wave,9.);
        gl_FragColor=vec4(mix(vec3(.23,.58,1.),h,st.y),(.14+.44*rim*rim+.28*strands+.46*shock)*(1.-st.y*st.y));`));c.position.y=1.56}}return(n,l,h,c)=>{t.rotation.y=n*2.12+.36,e.rotation.z=.47+l*.64;const d=t.rotation.y+l*ws+h*(1.35*n+1.2);o.position.set(2.72*yt(d),2.72*$e(d),0),i.position.set(2.91*yt(t.rotation.y),2.91*$e(t.rotation.y),0),o.scale.setScalar(1+.68*c)}}function Rh(s){const t=ce(s.root,0,-.36);t.scale.setScalar(.88),t.rotation.set(.47,-.16,-.045);const e=s.plate(t,7.53,5.23,0);e.rotation.x=-st/2,e.position.y=-1.31;for(const i of[-1,1]){const r=s.dial(t,.32,0,40);r.position.set(i*3.58,-.37,2.44),s.halo(r,1.42)}const a=s.shader(`float d=1.-st.y;
    vec3 glow=mix(h,vec3(.47,.74,1.),smoothstep(-2.,2.,local.z));
    float crest=exp(-d*91.)+.43*exp(-d*17.);
    float echo=line(d-.14,114.)+.51*line(d-.24,93.);
    glow*=.86+.44*sq(cos(local.z*2.-time*1.7));
    gl_FragColor=vec4(vec3(.012,.029,.048)+glow*(.018+.38*echo+crest*(.83+.41*lock))+.19*crest,1.);`,!0,`float j=float(gl_InstanceID), z=j/47.-.5, x=p.x*7.1;
    float dx=x-3.5*a-6.*b*z-.36*(1.-lock)*sin(time*2.+j*.87);
    float pulse=exp(-sq(dx*2.7))+.37*exp(-sq((dx+.43)*2.1));
    float ripple=noise3(vec3(x*9.,j,time*.74))-.5;
    float height=pulse*(1.39+.34*cos(j*.46-time*2.)+.56*ripple)+.12*ripple+.38*exp(-sq((dx-1.14-.35*b)*3.2));
    p=vec3(x,height+(st.y-1.)*1.94-z*1.29,z*4.86);`),o=jr(t,new _e(new G(1,1,320,1),a,48));return o.frustumCulled=!1,o.geometry.addEventListener("dispose",()=>o.dispose()),(i,r,n)=>{t.rotation.y=-.16+.23*n,t.rotation.z=.061*r+.031*$e(i*.31)}}const Fh=new Map([["lens_focus",[["Caustic angle","Focal plane",.68,.39,Th],["Ring phase","Focus distance",.37,.72,Ah]]],["gravity_slingshot",[["Launch angle","Thrust",.61,.44,s=>or(s,!1)],["Azimuth","Speed",.42,.69,s=>or(s,!0)]]],["exoplanet_transit",[["Period","Radius ratio",.69,.55,s=>ir(s,!1)],["Phase","Inclination",.32,.74,s=>ir(s,!0)]]],["binary_mass_scale",[["Orbit radius","Mass ratio",.56,.36,Ih],["Lever arm","Counterweight",.64,.48,zh]]],["einstein_cross",[["Time delay","Cadence",.43,.73,Lh],["Caustic phase","Flash delay",.71,.44,Dh]]],["pulsar_echo",[["Detector phase","Beat rate",.39,.62,Eh],["Phase","Period",.66,.34,Rh]]]]);function $h(s,t){const e=Fh.get(s)?.[t==="b"?0:1];if(!e)return null;const[a,o,i,r,n]=e,l=Ci([a,o,i,r,h=>n(Ch(h))],0);return l&&{...l,cameraPos:[0,0,10],fov:37}}const{attach:qh,ring:Kr}=ka,{PI:qt,sin:ct,cos:Es}=Math,Zs=qt*2,Ie=(s,t=0,e=0,a=0)=>qh(s,new W,t,e,a),Tt="vec3(.21,.72,1.)",di="vec3(1.,.073,.17)";function Jr(s,t,e){const a=Ie(t);return s.mesh(a,new Se(e,72,48),s.shader(`
    vec3 q=unit(local)*5.7+time*.12;
    float cell=noise3(q+noise3(q*1.6)),boil=cloud(q*4.6+cell*3.);
    float flux=.56*cell+.79*boil+.2*noise3(q*18.);
    vec3 fire=mix(h*vec3(.66,.27,.15),h,smoothstep(.35,.91,flux));
    fire+=vec3(1.,.92,.8)*smoothstep(.72,1.19,flux);
    gl_FragColor=vec4(fire*(.43+.75*sqrt(face))+.47*pow(rim,2.4)*h,1.);`,!0)),s.halo(a,e*6.8,"h","1.65"),a}function Bh(s){const t=Ie(s.root,0,-.17);t.rotation.set(-.12,1.14,.12,"ZXY");const e=Jr(s,t,1.17);e.position.z=-3.1,s.dial(t,1.69,-3.1,130);const a=s.shader(`float d=length(local.xy)-1.;
    gl_FragColor=vec4(mix(h,m,lock*.58),.41*line(d,13.)+1.6*line(d,106.));`),o=Array.from({length:6},(i,r)=>{const n=r*1.01-2.12,l=s.dial(t,1.48+r*.082,n,120),h=s.mesh(l,new At(.65,1.31,128),a);return h.position.z=.08,h});return s.dust(t,2100,57,()=>{const i=s.rand()*6.2-3.1,r=s.rand()*Zs,n=.61+s.rand()*.67;return[n*Es(r),n*ct(r),i]},"accent()*(.19+.78*sq(cos(.5*(time*(2.6+a*3.)-(local.z+3.1)*(1.26+b)))))"),(i,r,n)=>{const l=i*(2.6+r*3);e.scale.setScalar(1+.124*Es(l)),o.forEach((h,c)=>{const d=.5+.5*Es(l-(c+1)*(1.26+n));h.scale.setScalar(.68+c*.061+.51*d)})}}function Oh(s){const t=Ie(s.root,0,.078),e=l=>Math.log2(1+l*.36)*3.54-2.41,a=l=>1.24*l,o=l=>.58*l,i=l=>-.49*l;for(const l of[-1,1]){const h=d=>new O(a(d),o(d)+l*.56,i(d)-.12),c=new yi(h(e(0)),h(e(5)));s.mesh(t,new et(c,1,.028,10),s.brass)}const r=Array.from({length:6},(l,h)=>{const c=e(h),d=1.04-h*.081,p=s.plate(t,1.68*d,1.94*d,i(c),`
      float r=length(q*vec2(.88,1.)),pulse=fract(time*.46);
      col+=h*(.68*line(r-pulse,26.)*(1.-pulse)+.16*line(r-.57,74.));`);p.position.set(a(c),o(c),i(c)),p.rotation.y=-.37;const f=Jr(s,p,d*.19);return s.halo(p,d*2.7,"h","1.2"),s.dial(p,d*.57,0,70),f}),n=s.dial(t,.89,.1,100);return n.rotation.y=-.37,(l,h,c)=>{const d=e(3+h*4.2);n.position.set(a(d),o(d),i(d)+.13),n.scale.setScalar(1+c*.62),r.forEach((p,f)=>p.scale.setScalar(1+.15*ct(l*2.6+f*.94)))}}function Wh(s){const t=Ie(s.root);t.rotation.set(.16,.91,.17,"ZXY");const e=Ie(t,0,0,-1.34),a=s.halo(e,4.7,"mix(h,vec3(1.),.36)","1.91"),o="clamp(1.02+a*1.3+.38*sin(time*1.16),.15,1.9)",i=s.mesh(e,new G(1,1,152,52),s.shader(`
    gl_FragColor=vec4(h,(.042+.14*ruling(st.x*40.)+.11*ruling(st.y*14.))*(1.-st.y));`,!1,`
      float D=${o},theta=st.x*6.2831853,r=st.y*sqrt(D*D+6.6*D);
      p=vec3(r*cos(theta),r*sin(theta),(r*r-D*D)/(2.*D));`));return i.frustumCulled=!1,[-.35,.49,1.54,2.55].forEach((r,n)=>{const l=r.toFixed(2),h=s.mesh(e,new G(5.5,5.5,40,40),s.shader(`
      float D=${o},r=length(local.xy),d=length(local)-local.z-D;
      float w=cloud(local*2.6+2.3),grain=noise3(local*32.);
      float env=1.-smoothstep(2.27,2.75,r);
      vec3 tint=mix(h,${Tt},smoothstep(0.,2.8,local.z)*.81);
      float echo=.68*line(d,8.)+1.64*line(d,67.);
      gl_FragColor=vec4(tint,env*(.094*w+.21*smoothstep(.42,.8,w)+echo*(.26+w*grain*2.)));`,!1,`p.z=${l}+p.y*b*${(n*.27-.38).toFixed(2)};`));h.frustumCulled=!1}),s.dial(e,2.41,-.56,200),(r,n,l,h)=>{a.scale.setScalar(3.2+h*1.5+.18*ct(r*2.32))}}function Hh(s){const t=Ie(s.root);t.rotation.z=.29;const e=Ie(t),a=new Se(1,144,104),o=s.shader(`
    vec3 p=local*2.17;
    float w=cloud(p),f=cloud(p*2.43+w*2.4),lane=abs(w+.21*f-.594);
    float filament=exp(-lane*94.)+.31*line(lane-.044,126.);
    float knots=smoothstep(.37,.73,f),heat=.12+filament*(.49+1.39*knots);
    vec3 col=mix(vec3(1.,.18,.066),h,.37+f*.59);
    gl_FragColor=vec4(col,heat*(.19+rim*.88)*(.36+.77*knots));`,!1,`
      float warp=cloud(p*3.+1.42); p*=1.53+warp*1.1;
      p.x*=1.24; p.y*=.87;`);for(let n=0;n<3;n++){const l=s.mesh(e,a,o);l.rotation.y=n*2.13,l.scale.setScalar(1-n*.125)}s.dust(e,5500,66,()=>{const n=Zs*s.rand(),l=2*s.rand()-1,h=Math.sqrt(1-l*l),c=1.48+s.rand()*.76;return[h*c*Es(n)*1.24,l*c*.87,h*c*ct(n)]},"mix(accent(),vec3(1.,.28,.19),.54)*.6"),s.mesh(t,a,s.shader(`float w=cloud(local*3.+time*.07);
    gl_FragColor=vec4(${Tt},face*face*(.09+.81*w*w));`)).scale.set(2.03,1.49,1.65);const i=Ie(t);i.rotation.set(.46,0,.39);for(let n=1;n<=5;n++){const l=Kr(i,.17+n*.092,.016,s.shader(`gl_FragColor=vec4(${Tt},.21+.42*rim);`));l.rotation.x=qt/2}s.mesh(i,new G(.72,3.8),s.shader(`
    float w=abs(st.x-.5)/(.19+abs(st.y-.5));
    gl_FragColor=vec4(${Tt},(.83*line(w,19.)+.34*line(w,5.))*sin(st.y*3.141593));`));const r=s.halo(i,2.8,Tt,"2.1");return(n,l,h,c)=>{e.rotation.y=h*2.3+n*.074,e.scale.setScalar(1+l*.46),r.scale.setScalar(2.1+c+.22*ct(n*5.6))}}const Qr=`float field=spiral(q*vec2(1.71,2.1))+.81*spiral((q+vec2(.54,-.48))*vec2(3.2,4.1))
  +.75*spiral((q-vec2(.48,-.51))*vec2(3.,4.7))+.67*spiral((q+vec2(.56,.54))*4.)
  +.81*spiral((q-vec2(.56,.48))*4.);
  float speck=hash3(vec3(floor(q*134.),1.));
  field+=.055*cloud(vec3(q*6.,1.))+.57*smoothstep(.991,1.,speck);`;function Gh(s){const t=Ie(s.root),e=s.dial(t,2.53,0,220);e.rotation.x=-qt/2,e.position.y=-1.32,s.mesh(t,new Se(2.46,112,72),s.shader(`
    float mer=ruling(st.x*36.),par=ruling(st.y*18.);
    vec3 col=mix(vec3(.29,.64,1.),h,.32);
    gl_FragColor=vec4(col,.021+.19*(mer+par)+.47*pow(rim,2.7));`));const a=new Se(2.49,48,36,qt/2-.53,1.06,qt/2-.42,.84),o=[-1,1].map(i=>{const r=s.mesh(t,a,s.shader(`
      vec2 q=2.*st-1.; ${Qr}
      float edge=1.-max(abs(q.x),abs(q.y));
      vec3 tint=mix(${i===1?Tt:"vec3(1.,.51,.13)"},vec3(1.),lock);
      gl_FragColor=vec4(tint*(.94*field+.68*line(edge,76.)+.24*line(edge-.036,130.)+.052),1.);`));return{side:i,tile:r}});return(i,r,n)=>{t.rotation.set(.16+.058*ct(i*.4),.087*ct(i*.3),-.19),o.forEach(({tile:l,side:h})=>{l.rotation.set(h*n*.73,h*qt*r,h*n*.94,"YXZ")})}}function Ti(s,t,e="mix(h,m,lock)",a=.01){const o=Ie(t),i=new O(0,1,0),r=i.clone();for(const n of[!0,!1]){const l=n?a:a*6;s.mesh(o,new j(l,l,1,8,1,!0).translate(0,.5,0),s.shader(`
      float pulse=line(fract(st.y-time*.43)-.5,23.);
      gl_FragColor=vec4(${e},${n?".49+.5*pulse":"(.047+.074*pulse)*face"});`))}return(n,l)=>{r.subVectors(l,n),o.position.copy(n),o.scale.y=r.length(),o.quaternion.setFromUnitVectors(i,r.normalize())}}function Uh(s){const t=Ie(s.root,0,.14);t.scale.setScalar(.91);const e=[[0,0],[-.54,.48],[.48,-.51],[-.56,-.54],[.56,.48]],a=[-1,1].map(i=>{const r=i===1?Tt:"vec3(1.,.54,.2)",n=s.plate(t,4.1,3.54,i*2.39,`${Qr} col+=${r}*field;`);return e.forEach(([l,h])=>s.halo(n,1.09,r,"1.47").position.set(l*2.05,h*1.77,0)),n}),o=e.map(([i,r])=>{const n=new O(i*2.05,r*1.77,0),l=n.clone(),h=l.clone(),c=Ti(s,t);return()=>c(l.copy(n).applyMatrix4(a[0].matrix),h.copy(n).applyMatrix4(a[1].matrix))});return(i,r,n)=>{t.rotation.set(.19,.89+.07*ct(i*.34),-.16),a[1].position.x=r*1.45,a[1].rotation.z=n*1.3,a.forEach(l=>l.updateMatrix()),o.forEach(l=>l())}}function Vh(s){const t=Ie(s.root,-.35,.09);t.scale.setScalar(.95);const a=[`float w=cloud(vec3(q*3.6,.24));
      float ridge=exp(-sq((q.y+.51*q.x+w-.52)*3.));
      col+=vec3(.39,.55,1.)*ridge*(.15+.94*w*w)+h*.32*line(w-.61,25.);`,`float w=cloud(vec3(q*4.2,3.5));
      col+=vec3(1.,.42,.079)*(.08+.78*w*w)*exp(-sq((q.y-.72*q.x+.8*w-.44)*3.));`,`float w=cloud(vec3(q*5.,1.));
      float jet=abs(q.x+.52*q.y+.061*sin(q.y*8.))/(.086+abs(q.y));
      col+=vec3(.06,1.,.58)*(.9*line(jet,18.)+.83*w*line(jet,2.)+.56*exp(-dot(q,q)*8.));`].map((r,n)=>{const l=s.plate(t,3.74,3.63,(n-1)*1.99,r);if(s.dust(l,350,55,()=>[(s.rand()-.5)*3.66,(s.rand()-.5)*3.58,0]),n===1)for(let h=0;h<9;h++){const c=s.rand()*2.57-1.28;s.halo(l,1+s.rand()*1.08,"vec3(1.,.47,.1)","1.8").position.set(c,c*.65+s.rand()-.5,0)}return n===2&&s.halo(l,2.75,"m","1.65"),l}),o=Ie(t,0,0,3.54);s.dial(o,1.14,0,120),s.dial(o,1.06,-.22,100),s.mesh(o,new Se(.97,64,32),s.glass).scale.z=.24;const i=s.mesh(o,new Ma(.93,1,64,1,!0).translate(0,.5,0),s.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.059+.16*rim*rim+.25*line(st.y-.96,22.)+.16*ruling(st.x*28.));`));return i.rotation.x=-qt/2,(r,n,l)=>{t.rotation.set(.19,.99+.04*ct(r*.3),-.097),o.position.x=l*2.3,i.scale.y=3.54-n*3.6,a.forEach((h,c)=>{h.position.x=(c-1)*n*.77})}}function Nh(s){const t=Ie(s.root);t.rotation.set(.19,0,-.17),t.scale.setScalar(.91);const e=Ie(t),a=s.shader(`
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
      p.y+=.36*w-.18;`),o=new j(.53,1.1,4.17,128,100,!1);for(let r=0;r<3;r++){const n=s.mesh(e,o,a);n.rotation.y=r*1.93,n.scale.set(1-r*.15,1,1-r*.15)}s.dust(e,4e3,61,()=>{const r=s.rand()*4.25-2.125,n=(1-r*.23)*(.55+.55*s.rand()),l=s.rand()*Zs;return[.22*ct(r*2.3)+n*Es(l),r,n*ct(l)]},"mix(accent(),mint(),f)*(.38+.6*line(local.y-a*3.2,7.))");for(const r of[-1,1]){const n=s.dial(t,1.62-r*.33,0,150);n.position.y=r*2.21,n.rotation.x=-qt/2}const i=Ie(t);return i.rotation.x=-qt/2,s.dial(i,1.91,0,180),s.mesh(i,new tt(1.74,128),s.shader(`
    float r=length(local.xy); gl_FragColor=vec4(mix(h,m,lock),.07+.31*ruling(r*6.)+.73*line(r-1.67,39.));`)),s.halo(t,2.45,"m","1.13+lock").position.set(-.32,0,.72),(r,n)=>{e.rotation.y=r*.12,i.position.y=n*3.2}}function jh(s){const t=Ie(s.root);t.rotation.set(.21,-.37,.043);const e=Ie(t,0,-1.23,0);e.rotation.x=-qt/2,s.dial(e,2.77,0,240),Kr(e,2.51,.017,s.shader("gl_FragColor=vec4(m,.83);"));const a=Ie(t);s.halo(a,2.1,"m","1.75"),s.dial(a,.23,0,40);const i=[[-1.42,.85,1.3],[1.36,.74,.38],[-.48,.08,-.63],[1.76,-.22,-1.7],[-1.88,.27,-2.16]].map(([l,h,c],d)=>{const p=s.halo(t,1.61-d*.12,d%2?Tt:"h","1.54");p.position.set(l,h,c);const f=Ti(s,t,d%2?Tt:"h");return()=>f(a.position,p.position)}),r=s.shader(`float r=length(local.xy);
    gl_FragColor=vec4(mix(h,${Tt},.59),.74*line(r-1.,171.)+.14*line(r-1.,30.));`);[-2.16,-.63,1.3].forEach((l,h)=>{const c=Ie(t,0,.24,l);s.mesh(c,new At(.9,1.1,144),r).scale.set(2.84-h*.28,1.92-h*.21,1),s.dust(c,370,54,()=>[(s.rand()-.5)*4.34,(s.rand()-.5)*2.59,0])});const n=s.halo(t,2.52,di,"1.7");return(l,h,c)=>{const d=h*Zs+l*.58,p=se.euclideanModulo(l*.12+c+.38,1);a.position.set(2.51*Es(d),-1.23,2.51*ct(d)),i.forEach(f=>f()),n.position.set(-2.31+p*4.62,-.54+p*1.83,.48),t.rotation.y=-.37+.22*ct(d)}}function Yh(s){const t=Ie(s.root);for(let n=0;n<6;n++)s.dial(t,1.43+n*.139,-3.18+n*1.02,120+n*20);const a=[[-.88,.64,1.14,.63],[.89,.52,.32,.49],[-.74,-.62,-.79,.38],[.73,-.69,-1.78,.31]].map(([n,l,h,c],d)=>{const p=Ie(t,n,l,h),f=d%2?Tt:"h",m=(v,b)=>b.set(Es(v)*c,ct(v*2)*c*.59,0),u=new Ht(Array.from({length:96},(v,b)=>m(b*Zs/96,new O)),!0);for(const v of[!0,!1])s.mesh(p,new et(u,128,v?.012:.049,6,!0),s.shader(`
        gl_FragColor=vec4(${f},${v?".65":".09*face"});`));const g=s.halo(p,1.85-d*.18,f,"1.86");return v=>m(v,g.position)}),o=new O(-1.59,-1.13,.91),i=new O(1.69,1.21,-1.43);Ti(s,t,di,.014)(o,i);const r=s.halo(t,1.95,di,"1.8");return(n,l,h)=>{t.rotation.set(.081,.24+h*.64,.052),a.forEach(c=>c(n*1.16+l*Zs)),r.position.lerpVectors(o,i,se.euclideanModulo(n*.16+h+.17,1))}}const Xh=new Map([["cepheid_ladder",[["Pulse Period","Dust Extinction",.56,.48,Bh],["Distance Rung","Leavitt Scale",.62,.44,Oh]]],["supernova_echoes",[["Time Rewind","Dust Tilt",.72,.5,Wh],["Collapse Time","Filament Yaw",.68,.46,Hh]]],["horizon_seam_stitcher",[["Seam Shift","Parity Angle",.5,.5,Gh],["Tile Align","Parity Rotation",.58,.44,Uh]]],["multiband_loupe",[["Focal Depth","Lateral Scan",.52,.5,Vh],["Tomogram Height","Spectral Band",.54,.62,Nh]]],["parallax_depth",[["Orbital Phase","Rogue Track",.6,.48,jh],["Baseline Sweep","Depth Lock",.46,.56,Yh]]]]);function Zh(s,t){return Ci(Xh.get(s)?.[t==="b"?0:1],.3)}const Kh=[hh,$h,_h,Zh];function Jh(s,t){for(const e of Kh){const a=e(s,t);if(a)return a}return Qh(s,t)}function Qh(s,t){const e=new W,a=s.split("").reduce((d,p)=>d+p.charCodeAt(0),0),o=t==="b"?3:5,i=[],r=[],n=[],l=new ot(.62,t==="b"?2:0),h=new ft({color:t==="b"?16039288:8838399,emissive:t==="b"?7028498:1461368,emissiveIntensity:.75,metalness:.72,roughness:.22,wireframe:t==="c"});i.push(l),r.push(h);const c=new U(l,h);e.add(c);for(let d=0;d<o;d++){const p=new Pe(1.15+d*.36,.025,14,96),f=new ft({color:d%2===0?15318652:9033471,emissive:d%2===0?3876107:1061455,emissiveIntensity:.45,metalness:.85,roughness:.2});i.push(p),r.push(f);const m=new U(p,f);m.rotation.set((a+d*29)%100*.03,d*.6,0),e.add(m),n.push(m)}return{root:e,cameraPos:[0,1.8,5.4],cameraLookAt:[0,0,0],fov:46,tuneLabel:"Primary Axis",tuneBLabel:"Phase Coupling",update(d){const p=Math.max(0,1-Math.hypot(d.tune01-.65,d.tuneB01-.5)*1.85),f=d.reducedMotion?0:d.t;return c.rotation.y=f*.55+d.tune01*Math.PI*2,c.rotation.x=d.tuneB01*Math.PI,h.emissiveIntensity=.5+p*1.2,n.forEach((m,u)=>{const g=u%2===0?1:-1;m.rotation.y=f*.22*g+d.tune01*Math.PI*(u+1)*.35,m.rotation.x=(1-p)*(.4+u*.25)+d.tuneB01*.5}),p},dispose(){i.forEach(d=>d.dispose()),r.forEach(d=>d.dispose())}}}const ed=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,td=`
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
`;class sd{root=new W;domeGroup=new W;domeMat;mode="dome";frozenTime=0;constructor(){this.domeMat=new Bt({color:14264428,transparent:!0,opacity:.24,blending:ss,depthWrite:!1});const t=[],e=11.5;for(let o=0;o<12;o++){const i=o/12*Math.PI*2;for(let r=0;r<24;r++){const n=-.25+r/24*(Math.PI*.5+.25),l=-.25+(r+1)/24*(Math.PI*.5+.25);t.push(Math.cos(n)*Math.cos(i)*e,Math.sin(n)*e-1.5,Math.cos(n)*Math.sin(i)*e,Math.cos(l)*Math.cos(i)*e,Math.sin(l)*e-1.5,Math.cos(l)*Math.sin(i)*e)}}this.domeGroup.add(new as(new we().setAttribute("position",new Ue(t,3)),this.domeMat));const a=new U(new At(e*.98,e*1,96),new Kt({color:16039288,transparent:!0,opacity:.22,side:Mt,blending:ss,depthWrite:!1}));a.rotation.x=Math.PI*.5,a.position.y=-3.4,this.domeGroup.add(a),this.domeGroup.visible=!0,this.root.add(this.domeGroup)}setMode(t){this.mode=t,this.domeGroup.visible=t==="dome"}getMode(){return this.mode}update(t,e,a=!1){const o=a?this.frozenTime:this.frozenTime=t,i=Math.max(0,Math.min(1,(e-.18)/.72));this.domeMat.color.setHex(i>.38?14264428:7522549),this.domeGroup.visible&&(this.domeGroup.rotation.y=o*.025)}dispose(){this.root.traverse(t=>{(t instanceof U||t instanceof bs||t instanceof Re)&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())}),this.root.clear()}}const Za=Math.PI*2;class ad{constructor(t){this.host=t,this.canvas=document.createElement("canvas"),this.canvas.className="mgs-3d-vector-hud",Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block"}),this.canvas.hidden=!0,this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize()}canvas;ctx;enabled=!1;history=[];setEnabled(t){this.enabled=t,this.canvas.hidden=!t,t&&this.resize()}isEnabled(){return this.enabled}resize(){const t=Math.max(2,this.host.clientWidth||1280),e=Math.max(2,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(t*a),this.canvas.height=Math.round(e*a)}render(t){const e=!!(t.gameplaySnap&&(t.gameplaySnap.active||t.gameplaySnap.burst01>.01)),a=!!(t.tactile&&(t.tactile.shiftTuning||t.tactile.rippleAge01<1));if(!this.enabled&&!e&&!a){this.canvas.hidden||(this.canvas.hidden=!0);return}this.canvas.hidden&&(this.canvas.hidden=!1,this.resize());const o=Math.min(window.devicePixelRatio||1,2),i=this.canvas.width/o,r=this.canvas.height/o,n=this.ctx;if(n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,i,r),!this.enabled){t.gameplaySnap&&li(n,i,r,t.gameplaySnap,t.warmth01),t.tactile&&rr(n,i,r,t.tactile,t.tuneA,t.tuneB,t.warmth01);return}this.history.push(t.lock01),this.history.length>72&&this.history.shift();const l=Math.max(0,Math.min(1,(t.warmth01-.18)/.72)),h=l>.38?"#f4bd78":"#8ee2ff",c=l>.38?"rgba(244, 189, 120, 0.30)":"rgba(142, 226, 255, 0.30)",d="#8be9c0",p=i*.5,f=r*.49,m=Math.min(i,r)*.35;n.save(),n.strokeStyle=c,n.lineWidth=1,n.beginPath(),n.arc(p,f,m,-.55,.55),n.stroke(),n.beginPath(),n.arc(p,f,m,Math.PI-.55,Math.PI+.55),n.stroke();const u=(t.orbitYaw*180/Math.PI%360+360)%360,g=t.orbitPitch*180/Math.PI;for(let T=-8;T<=8;T++){const P=T*.068,A=T%4===0,$=A?10:5;n.strokeStyle=A?h:c,n.beginPath(),n.moveTo(p+Math.cos(P)*(m+2),f+Math.sin(P)*(m+2)),n.lineTo(p+Math.cos(P)*(m+2+$),f+Math.sin(P)*(m+2+$)),n.moveTo(p-Math.cos(P)*(m+2),f+Math.sin(P)*(m+2)),n.lineTo(p-Math.cos(P)*(m+2+$),f+Math.sin(P)*(m+2+$)),n.stroke()}const v=-Math.PI*.5+(t.tuneA-.5)*1.8,b=Math.PI*.5+(t.tuneB-.5)*1.8,y=(T,P,A)=>{const $=p+Math.cos(T)*(m-6),ee=f+Math.sin(T)*(m-6),V=p+Math.cos(T)*(m+22),D=f+Math.sin(T)*(m+22);n.strokeStyle=A,n.lineWidth=1.6,n.beginPath(),n.moveTo($,ee),n.lineTo(V,D),n.stroke(),n.fillStyle=A,n.beginPath(),n.arc(V,D,3,0,Za),n.fill(),n.font="600 9.5px ui-monospace, monospace",n.fillText(P,V+(Math.cos(T)>=0?7:-58),D+3)};y(v,`A ${(t.tuneA*100).toFixed(0)}%`,h),y(b,`B ${(t.tuneB*100).toFixed(0)}%`,d);const x=i-210,w=92,S=186,k=54;n.fillStyle="rgba(4, 9, 17, 0.72)",n.fillRect(x,w,S,k),n.strokeStyle=c,n.lineWidth=1,n.strokeRect(x,w,S,k),n.font="600 9px ui-monospace, monospace",n.fillStyle=h,n.fillText(`AZ ${u.toFixed(1)}° · EL ${g.toFixed(1)}°`,x+8,w+13),n.strokeStyle=t.lock01>.8?d:h,n.lineWidth=1.5,n.beginPath(),this.history.forEach((T,P)=>{const A=x+8+P/71*(S-16),$=w+k-8-T*28;P===0?n.moveTo(A,$):n.lineTo(A,$)}),n.stroke();const M=Wr[t.minigameId]??"ZEISS 3D INSTRUMENT TELEMETRY";n.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="rgba(196, 224, 248, 0.84)",n.fillText(M,24,r-86),n.fillStyle=t.lock01>.82?d:h,n.fillText(`LIVE RESONANCE ${(t.lock01*100).toFixed(1)}% · VECTOR OVERLAY ACTIVE`,24,r-70),n.restore(),t.gameplaySnap&&li(n,i,r,t.gameplaySnap,t.warmth01),t.tactile&&rr(n,i,r,t.tactile,t.tuneA,t.tuneB,t.warmth01)}dispose(){this.canvas.remove()}}function rr(s,t,e,a,o,i,r){const n=Math.max(0,Math.min(1,(r-.18)/.72)),l=n>.38?"244, 189, 120":"142, 226, 255";if(s.save(),a.rippleAge01<1){const h=1-a.rippleAge01,c=a.rippleX01*t,d=a.rippleY01*e,p=10+a.rippleAge01*48;s.strokeStyle=`rgba(${l}, ${(h*.78).toFixed(2)})`,s.lineWidth=1.6,s.beginPath(),s.arc(c,d,p,0,Za),s.stroke(),s.strokeStyle=`rgba(139, 233, 192, ${(h*.45).toFixed(2)})`,s.lineWidth=1,s.beginPath(),s.arc(c,d,p*.56,0,Za),s.stroke()}if(a.shiftTuning){const h=a.pointerX01*t,c=a.pointerY01*e;s.strokeStyle=`rgba(${l}, 0.72)`,s.lineWidth=1.2,s.beginPath(),s.arc(h,c,24,0,Za),s.moveTo(h-36,c),s.lineTo(h-10,c),s.moveTo(h+10,c),s.lineTo(h+36,c),s.moveTo(h,c-36),s.lineTo(h,c-10),s.moveTo(h,c+10),s.lineTo(h,c+36),s.stroke(),s.font="600 9.5px ui-monospace, monospace",s.fillStyle=n>.38?"#f4bd78":"#8ee2ff",s.fillText(`TUNE A ${Math.round(o*100)}% · B ${Math.round(i*100)}%`,h+30,c-14)}s.restore()}const Bo={zeiss:0,cyanotype:1,infrared:2,prism_chromatic:3,oneiric_dream:4,chagall_gouache:15,spice_mirage:17};class od{constructor(t,e={}){this.host=t,this.cb=e,this.reducedMotionQuery=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,this.renderer=new ho({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(263951,1),this.renderer.toneMapping=po,this.renderer.toneMappingExposure=1.12,Object.assign(this.renderer.domElement.style,{width:"100%",height:"100%",display:"block"}),this.host.appendChild(this.renderer.domElement),this.scene=new fs,this.scene.fog=new vi(263951,.036),this.camera=new Sa(46,16/9,.1,160),this.renderTarget=new pa(1280,720,{minFilter:Rt,magFilter:Rt,format:Tn,type:Ga,depthBuffer:!0}),this.postScene=new fs,this.postCam=new fr(-1,1,1,-1,0,1),this.postMat=new ze({vertexShader:ed,fragmentShader:td,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.renderTarget.texture},uResolution:{value:new ut(1280,720)},uTime:{value:0},uWarmth:{value:.85},uLock:{value:0},uMode:{value:0},uModeB:{value:0},uBlend:{value:0}}}),this.postQuad=new U(new G(2,2),this.postMat),this.postScene.add(this.postQuad);const a=1400,o=new Float32Array(a*3),i=new Float32Array(a*3);for(let h=0;h<a;h++){const c=24+h*73%58,d=h*2.39996%(Math.PI*2),p=Math.acos(1-2*((h+.5)/a));o[h*3]=c*Math.sin(p)*Math.cos(d),o[h*3+1]=c*Math.cos(p),o[h*3+2]=c*Math.sin(p)*Math.sin(d);const f=h%3===0;i[h*3]=f?1:.72,i[h*3+1]=f?.88:.86,i[h*3+2]=f?.72:1}const r=new we;r.setAttribute("position",new Wt(o,3)),r.setAttribute("color",new Wt(i,3));const n=new No({size:.16,vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1,blending:ss});this.starPoints=new Re(r,n),this.scene.add(this.starPoints),this.backdrop=new sd,this.scene.add(this.backdrop.root),this.vectorHud=new ad(this.host),this.ambientLight=new An(7177384,.75),this.keyLight=new Is(16768944,1.85),this.keyLight.position.set(5,7,6),this.rimLight=new Vo(7657727,2.2,28,1.4),this.rimLight.position.set(-5,3,-5),this.fillLight=new Vo(15906155,1.4,24,1.5),this.fillLight.position.set(4,-3,3),this.scene.add(this.ambientLight,this.keyLight,this.rimLight,this.fillLight);const l=this.renderer.domElement;l.style.cursor="grab",this.onResizeBound=()=>this.resize(),this.onPointerDownBound=h=>{this.dragging=!0,this.shiftDrag=h.shiftKey||h.button===2,this.lastPtrX=h.clientX,this.lastPtrY=h.clientY;const c=l.getBoundingClientRect();c.width>0&&c.height>0&&(this.rippleX01=(h.clientX-c.left)/c.width,this.rippleY01=(h.clientY-c.top)/c.height,this.rippleAge01=0),l.style.cursor=this.shiftDrag?"crosshair":"grabbing",l.setPointerCapture?.(h.pointerId)},this.onPointerMoveBound=h=>{const c=l.getBoundingClientRect();if(c.width>0&&c.height>0&&(this.pointerX=(h.clientX-c.left)/c.width*2-1,this.pointerY=(h.clientY-c.top)/c.height*2-1),!this.dragging)return;const d=h.clientX-this.lastPtrX,p=h.clientY-this.lastPtrY;this.lastPtrX=h.clientX,this.lastPtrY=h.clientY,this.shiftDrag||h.shiftKey?this.cb.onDialDrag?.(d*.0028,-p*.0028):(this.orbitYaw-=d*.0065,this.orbitPitch=Math.max(-.95,Math.min(.95,this.orbitPitch+p*.0055)))},this.onPointerUpBound=()=>{this.dragging=!1,this.shiftDrag=!1,l.style.cursor="grab"},this.onWheelBound=h=>{h.preventDefault(),this.zoomScale=Math.max(.55,Math.min(1.85,this.zoomScale*(1+h.deltaY*.001)))},l.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),l.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("resize",this.onResizeBound),this.resize()}renderer;scene;camera;renderTarget;postScene;postCam;postMat;postQuad;starPoints;backdrop;vectorHud;ambientLight;keyLight;rimLight;fillLight;activeRig=null;minigameId="wave_shaper";slot="b";tune01=.38;tuneB01=.54;warmth01=.85;opticalGrade="zeiss";gameplaySnap=null;lastLock=0;pointerX=0;pointerY=0;rippleX01=.5;rippleY01=.5;rippleAge01=1;baseCamPos=new O(0,1.8,5.4);lookAtPos=new O(0,0,0);orbitYaw=0;orbitPitch=0;zoomScale=1;autoOrbit=!1;dragging=!1;shiftDrag=!1;lastPtrX=0;lastPtrY=0;active=!1;disposed=!1;rafId=0;elapsed=0;lastMs=0;reducedMotionQuery;onResizeBound;onPointerDownBound;onPointerMoveBound;onPointerUpBound;onWheelBound;loadConcept(t,e){this.disposeActiveRig(),this.minigameId=t,this.slot=e;const a=Jh(t,e);return this.activeRig=a,this.scene.add(a.root),this.baseCamPos.set(a.cameraPos[0],a.cameraPos[1],a.cameraPos[2]),this.lookAtPos.set(a.cameraLookAt[0],a.cameraLookAt[1],a.cameraLookAt[2]),this.camera.fov=a.fov,this.camera.updateProjectionMatrix(),this.orbitYaw=0,this.orbitPitch=0,this.zoomScale=1,this.elapsed=0,{tuneLabel:a.tuneLabel,tuneBLabel:a.tuneBLabel}}getActiveKey(){return`${this.minigameId}:${this.slot}`}setParams(t,e,a){this.tune01=t,this.tuneB01=e,this.warmth01=a}setOpticalGrade(t){this.opticalGrade=t,this.postMat.uniforms.uMode.value=Bo[t]??0}setOpticalAlchemy(t,e){this.postMat.uniforms.uModeB.value=Bo[t]??0,this.postMat.uniforms.uBlend.value=Math.max(0,Math.min(1,e))}setBackdrop(t){this.backdrop.setMode(t)}setVectorsVisible(t){this.vectorHud.setEnabled(t)}setGameplaySnapshot(t){this.gameplaySnap=t}setAutoOrbit(t){this.autoOrbit=t}setCameraPreset(t){t==="hero"?this.setOrbit(0,0,1):t==="top"?this.setOrbit(.15,-.78,1.08):t==="macro"?this.setOrbit(.32,-.1,.64):t==="side"&&this.setOrbit(1.18,-.12,1.02)}setOrbit(t,e,a=1){this.orbitYaw=t,this.orbitPitch=Math.max(-.95,Math.min(.95,e)),this.zoomScale=Math.max(.55,Math.min(1.85,a))}findLockTarget(){if(!this.activeRig)return[.66,.52];let t=.5,e=.5,a=-1;const o=(i,r)=>this.activeRig.update({t:this.elapsed,tune01:i,tuneB01:r,warmth01:this.warmth01,pointerX:0,pointerY:0,reducedMotion:!0});for(let i=0;i<=10;i++)for(let r=0;r<=10;r++){const n=i/10,l=r/10,h=o(n,l);h>a&&(a=h,t=n,e=l)}for(let i=.05;i>=.008;i*=.45)for(let r=-2;r<=2;r++)for(let n=-2;n<=2;n++){const l=Math.max(0,Math.min(1,t+r*i)),h=Math.max(0,Math.min(1,e+n*i)),c=o(l,h);c>a&&(a=c,t=l,e=h)}return[t,e]}setActive(t){this.disposed||this.active===t||(this.active=t,t?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const t=Math.max(2,this.host.clientWidth||1280),e=Math.max(2,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1);const o=Math.max(2,Math.round(t*a)),i=Math.max(2,Math.round(e*a));this.renderTarget.setSize(o,i),this.postMat.uniforms.uResolution.value.set(o,i),this.vectorHud.resize()}loop=t=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.06,Math.max(.001,(t-this.lastMs)/1e3));this.lastMs=t;const a=!!this.reducedMotionQuery?.matches;a||(this.elapsed+=e,this.autoOrbit&&!this.dragging&&(this.orbitYaw+=e*.34)),this.rippleAge01<1&&(this.rippleAge01=Math.min(1,this.rippleAge01+e*2.4));const o=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));this.keyLight.color.setRGB(.68+o*.32,.84+o*.04,1-o*.28),this.fillLight.color.setRGB(.42+o*.54,.68+o*.06,.96-o*.52),this.rimLight.color.setRGB(.45+o*.12,.84,1);const i=this.baseCamPos.clone().sub(this.lookAtPos).multiplyScalar(this.zoomScale),r=new In().setFromVector3(i);if(r.theta+=this.orbitYaw+(a?0:Math.sin(this.elapsed*.22)*.05),r.phi=Math.max(.18,Math.min(Math.PI-.18,r.phi+this.orbitPitch)),i.setFromSpherical(r),this.camera.position.copy(this.lookAtPos).add(i),this.camera.lookAt(this.lookAtPos),this.starPoints.rotation.y=this.elapsed*.012,this.backdrop.update(this.elapsed,this.warmth01),this.activeRig){const n=this.activeRig.update({t:this.elapsed,tune01:this.tune01,tuneB01:this.tuneB01,warmth01:this.warmth01,pointerX:this.pointerX,pointerY:this.pointerY,reducedMotion:a});this.lastLock=Math.max(0,Math.min(1,n)),this.cb.onLockChange?.(this.lastLock)}this.renderer.setRenderTarget(this.renderTarget),this.renderer.render(this.scene,this.camera),this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uWarmth.value=o,this.postMat.uniforms.uLock.value=this.lastLock,this.postMat.uniforms.uMode.value=Bo[this.opticalGrade]??0,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam),this.vectorHud.render({minigameId:this.minigameId,tuneA:this.tune01,tuneB:this.tuneB01,lock01:this.lastLock,warmth01:this.warmth01,orbitYaw:this.orbitYaw,orbitPitch:this.orbitPitch,elapsed:this.elapsed,gameplaySnap:this.gameplaySnap,tactile:{pointerX01:(this.pointerX+1)*.5,pointerY01:(this.pointerY+1)*.5,shiftTuning:this.dragging&&this.shiftDrag,rippleX01:this.rippleX01,rippleY01:this.rippleY01,rippleAge01:this.rippleAge01}})};disposeActiveRig(){this.activeRig&&(this.scene.remove(this.activeRig.root),this.activeRig.dispose(),this.activeRig=null)}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0,this.disposeActiveRig(),this.vectorHud.dispose(),this.backdrop.dispose(),this.renderTarget.dispose(),this.postQuad.geometry.dispose(),this.postMat.dispose(),this.starPoints.geometry.dispose(),this.starPoints.material.dispose();const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),t.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("resize",this.onResizeBound),this.renderer.dispose(),t.remove()}}const Et=Math.PI*2;function id(s,t){const{shell:e,w:a,h:o,elapsed:i,warm:r,accent:n,subtle:l,prog:h}=t;if(e==="telemetry_arc"){const c=a*.5,d=o*.5,p=Math.min(a*.45,o*.56);s.save(),s.translate(c,d),s.strokeStyle=l,s.lineWidth=2,s.beginPath(),s.arc(0,0,p,Math.PI*.68,Math.PI*1.32),s.stroke(),s.strokeStyle=n,s.lineWidth=4,s.beginPath(),s.arc(0,0,p,Math.PI*1.32-Math.PI*.64*r,Math.PI*1.32),s.stroke(),s.strokeStyle=l,s.lineWidth=2,s.beginPath(),s.arc(0,0,p,-Math.PI*.32,Math.PI*.32),s.stroke(),s.strokeStyle="#8be9c0",s.lineWidth=4,s.beginPath(),s.arc(0,0,p,-Math.PI*.32,-Math.PI*.32+Math.PI*.64*h),s.stroke();for(let f=0;f<=16;f++){const m=Math.PI*.68+f/16*Math.PI*.64,u=-Math.PI*.32+f/16*Math.PI*.64,g=f%4===0?10:5;s.strokeStyle=f%4===0?n:l,s.lineWidth=1,s.beginPath(),s.moveTo(Math.cos(m)*(p+5),Math.sin(m)*(p+5)),s.lineTo(Math.cos(m)*(p+5+g),Math.sin(m)*(p+5+g)),s.moveTo(Math.cos(u)*(p+5),Math.sin(u)*(p+5)),s.lineTo(Math.cos(u)*(p+5+g),Math.sin(u)*(p+5+g)),s.stroke()}s.font="600 9.5px ui-monospace, monospace",s.textAlign="right",s.fillStyle=n,s.fillText(`H ${Math.round(t.warmth)}%`,Math.cos(Math.PI*1.18)*(p+16),Math.sin(Math.PI*1.18)*(p+16)),s.textAlign="left",s.fillStyle="#8be9c0",s.fillText(`LOCK ${Math.round(h*100)}%`,Math.cos(-Math.PI*.18)*(p+16),Math.sin(-Math.PI*.18)*(p+16)),s.restore();return}if(e==="polar_radar"){const c=a*.5,d=o*.5,p=Math.min(a,o)*.45,f=i*.55%Et;s.save(),s.translate(c,d);for(let m=1;m<=3;m++)s.strokeStyle=l,s.lineWidth=.8,s.beginPath(),s.arc(0,0,p*(.72+m*.1),0,Et),s.stroke();for(let m=0;m<18;m++){const u=f-m*.032,g=u-.035;s.strokeStyle=r>.38?`rgba(244, 189, 120, ${((1-m/18)*.28).toFixed(3)})`:`rgba(116, 224, 255, ${((1-m/18)*.3).toFixed(3)})`,s.lineWidth=24,s.beginPath(),s.arc(0,0,p*.96,g,u),s.stroke()}s.font="600 9px ui-monospace, monospace";for(let m=0;m<12;m++){const u=m/12*Et-Math.PI*.5,g=m*30;s.fillStyle=m%3===0?n:l,s.fillText(`${String(g).padStart(3,"0")}°`,Math.cos(u)*(p+14)-10,Math.sin(u)*(p+14)+3);const v=Math.abs(((f-u)%Et+Et)%Et);if(v<.7){const b=1-v/.7;s.fillStyle=`rgba(139, 233, 192, ${(b*.9).toFixed(2)})`,s.beginPath(),s.arc(Math.cos(u)*p*.96,Math.sin(u)*p*.96,3.6+b*2.5,0,Et),s.fill()}}s.restore();return}if(e==="synesthesia_ring"){const c=a*.5,d=o*.5,p=Math.min(a,o)*.43;s.save(),s.translate(c,d);const f=72;for(let m=0;m<f;m++){const u=m/f*Et,v=8+(.5+.5*Math.sin(u*6+i*2.4)*Math.cos(u*3-i*1.4))*(22+h*18),b=r>.38?32+Math.sin(u*2+i)*28+260*(1-h)*.25:188+Math.sin(u*3+i)*36;s.strokeStyle=`hsla(${b.toFixed(0)}, 88%, 72%, ${(.35+h*.52).toFixed(2)})`,s.lineWidth=2.2,s.beginPath(),s.moveTo(Math.cos(u)*p,Math.sin(u)*p),s.lineTo(Math.cos(u)*(p+v),Math.sin(u)*(p+v)),s.stroke()}s.strokeStyle=h>.78?"#8be9c0":n,s.lineWidth=1.6,s.beginPath(),s.arc(0,0,p-3,0,Et),s.stroke(),s.restore();return}if(e==="monolith_slit"){const c=Math.min(72,a*.068);s.save();for(const d of[-1,1]){const p=d<0?0:a-c,f=s.createLinearGradient(p,0,p+c,0);f.addColorStop(0,d<0?"rgba(9, 7, 10, 0.96)":"rgba(24, 16, 12, 0.78)"),f.addColorStop(1,d<0?"rgba(24, 16, 12, 0.78)":"rgba(9, 7, 10, 0.96)"),s.fillStyle=f,s.fillRect(p,0,c,o);const m=d<0?c-14:a-c+14;s.strokeStyle=r>.38?"rgba(244, 174, 88, 0.85)":"rgba(136, 218, 255, 0.85)",s.lineWidth=2.2,s.beginPath(),s.moveTo(m,54),s.lineTo(m,o-54),s.stroke();const u=(o-108)*(d<0?r:h);s.strokeStyle=d<0?n:"#8be9c0",s.lineWidth=4.2,s.beginPath(),s.moveTo(m,o-54),s.lineTo(m,o-54-u),s.stroke()}for(let d=0;d<28;d++){const p=(d*197+i*(22+d%5*7))%a,f=((d*89+Math.sin(i+d)*26)%o+o)%o;p>c*1.4&&p<a-c*1.4&&f>64&&f<o-64||(s.fillStyle=r>.38?"rgba(255, 206, 128, 0.55)":"rgba(168, 232, 255, 0.55)",s.beginPath(),s.arc(p,f,1.4+d%3*.6,0,Et),s.fill())}s.font="600 9.5px ui-monospace, monospace",s.fillStyle=n,s.fillText(`${t.code} · MONOLITH APERTURE · LOCK ${Math.round(h*100)}%`,c+14,o-18),s.restore()}}const aa=Math.PI*2;class nr{constructor(t){this.stageFrame=t,this.overlayEl=document.createElement("div"),this.overlayEl.className="mgs-shell-overlay",this.overlayCanvas=document.createElement("canvas"),Object.assign(this.overlayCanvas.style,{width:"100%",height:"100%",display:"block"}),this.overlayEl.appendChild(this.overlayCanvas),this.overlayCtx=this.overlayCanvas.getContext("2d"),this.stageFrame.appendChild(this.overlayEl),this.onResizeBound=()=>this.resize(),window.addEventListener("resize",this.onResizeBound),this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)}shell="fullbleed";overlayEl;overlayCanvas;overlayCtx;onResizeBound;telemetry={code:"WAV-01",title:"Carina Wave Tuner",subtitle:"Harmonic Waveform Shaping",principle:"",warmth:85,clarity:.72,stageIndex:1,stageCount:3,stageProgress:.25};rafId=0;elapsed=0;lastMs=0;active=!0;disposed=!1;setShell(t){this.shell=t,this.stageFrame.dataset.layoutShell=t,this.resize(),window.dispatchEvent(new Event("resize"))}getShell(){return this.shell}setActive(t){this.active=t}updateTelemetry(t){this.telemetry={...this.telemetry,...t}}resize(){const t=Math.max(1,this.stageFrame.clientWidth||1280),e=Math.max(1,this.stageFrame.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.overlayCanvas.width=Math.round(t*a),this.overlayCanvas.height=Math.round(e*a)}loop=t=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.06,Math.max(.001,(t-this.lastMs)/1e3));this.lastMs=t,this.active&&(this.elapsed+=e,this.shell!=="fullbleed"&&this.drawFrameOverlay())};drawFrameOverlay(){const t=this.overlayCtx,e=Math.min(window.devicePixelRatio||1,2),a=this.overlayCanvas.width/e,o=this.overlayCanvas.height/e;t.setTransform(e,0,0,e,0,0),t.clearRect(0,0,a,o);const i=Math.max(0,Math.min(1,(this.telemetry.warmth-18)/72)),r=i>.38?"#f4bd78":"#94e4ff",n=i>.38?"rgba(244, 189, 120, 0.34)":"rgba(148, 228, 255, 0.34)",l=Math.max(.05,Math.min(1,this.telemetry.stageProgress));if(this.shell==="brass_ocular"){const h=a*.5,c=o*.5,d=Math.min(a,o)*.42;t.save(),t.fillStyle="rgba(2, 4, 9, 0.72)",t.beginPath(),t.rect(0,0,a,o),t.arc(h,c,d*1.03,0,aa,!0),t.fill("evenodd"),t.translate(h,c),t.strokeStyle=n,t.lineWidth=1.4,t.beginPath(),t.arc(0,0,d,0,aa),t.stroke(),t.beginPath(),t.arc(0,0,d*1.075,0,aa),t.stroke();for(let p=0;p<180;p++){const f=p/180*aa,m=p%15===0,u=p%5===0,g=m?13:u?7.5:3.5;t.strokeStyle=m?r:n,t.lineWidth=m?1.4:.8,t.beginPath(),t.moveTo(Math.cos(f)*(d*1.005),Math.sin(f)*(d*1.005)),t.lineTo(Math.cos(f)*(d*1.005+g),Math.sin(f)*(d*1.005+g)),t.stroke()}t.strokeStyle=r,t.lineWidth=3.2,t.lineCap="round",t.beginPath(),t.arc(0,0,d*1.075,-Math.PI/2,-Math.PI/2+aa*l),t.stroke(),t.restore()}else if(this.shell==="blueprint_plate"){t.save(),t.strokeStyle=n,t.lineWidth=1,t.strokeRect(26,64,a-52,o-52-58);const c=64,d=o-26-20,p=26,f=a-26;for(let m=0;m<=32;m++){const u=p+(f-p)*m/32,g=m%4===0?9:4;t.strokeStyle=m%4===0?r:n,t.beginPath(),t.moveTo(u,c),t.lineTo(u,c+g),t.moveTo(u,d),t.lineTo(u,d-g),t.stroke()}for(let m=0;m<=16;m++){const u=c+(d-c)*m/16,g=m%4===0?9:4;t.strokeStyle=m%4===0?r:n,t.beginPath(),t.moveTo(p,u),t.lineTo(p+g,u),t.moveTo(f,u),t.lineTo(f-g,u),t.stroke()}t.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle=r,t.fillText(`PLATE ${this.telemetry.code} · PALOMAR ASTROMETRIC GRID · EPOCH +41,802 YR`,p+10,d-8),t.restore()}else this.shell!=="fullbleed"&&id(t,{shell:this.shell,w:a,h:o,elapsed:this.elapsed,warm:i,accent:r,subtle:n,prog:l,code:this.telemetry.code,title:this.telemetry.title,warmth:this.telemetry.warmth,stageIndex:this.telemetry.stageIndex,stageCount:this.telemetry.stageCount})}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.onResizeBound),this.overlayEl.remove()}}const Xt=Math.PI*2;function Mo(s){return Math.max(0,Math.min(1,s))}function rd(s){const t=1-Mo(s);return 1-t*t*t}function pi(s,t,e){const a=Mo((e-s)/Math.max(1e-4,t-s));return a*a*a*(a*(a*6-15)+10)}function nd(s,t){const e=s<720||t<460;return{compact:e,cx:e?s*.36:s*.33,cy:t*.5,r:Math.min(s*(e?.27:.24),t*.34)}}function ld(s,t,e,a,o,i){const{cx:r,cy:n,r:l}=nd(t,e);s.fillStyle="rgba(3, 6, 12, 0.84)",s.fillRect(0,0,t,e),s.strokeStyle="rgba(170, 206, 236, 0.08)",s.lineWidth=1,s.beginPath(),s.moveTo(r-l*1.42,n),s.lineTo(r+l*1.42,n),s.moveTo(r,n-l*1.32),s.lineTo(r,n+l*1.32),s.stroke(),hn(s,r,n,l,a,o,i,!0);const h=Math.max(24,t*.035),c=e-Math.max(26,e*.05);s.textAlign="left",s.font="10px ui-monospace, SFMono-Regular, Menlo, monospace",s.fillStyle="rgba(126, 200, 232, 0.85)",s.fillText("02 // DEEP TIME",h,c-15),s.fillStyle="rgba(226, 236, 246, 0.92)",s.fillText("41,802 YEARS ELAPSED · 1,417 PRIOR COPIES",h,c)}function lr(s,t,e,a,o){const i=Mo(s),r=Math.min(t,e),n=Math.hypot(t,e)*.62,l=a==="sweep_magnifier"?{baseBlur:18,baseDim:.54,feather:18,innerBright:1.34,glow:.13,zoom:1.26,previewFrac:.31}:a==="sweep_luminous"?{baseBlur:15,baseDim:.42,feather:56,innerBright:1.28,glow:.11,zoom:1.15,previewFrac:.34}:{baseBlur:16,baseDim:.46,feather:24,innerBright:1.26,glow:.09,zoom:1.18,previewFrac:.33};if(!o){const f=Math.sin(i*Xt);return{sweepR:r*(l.previewFrac+f*.022),outerBlurPx:l.baseBlur,outerDim:l.baseDim,featherPx:l.feather,innerBrightness:l.innerBright,innerGlow:l.glow,centerZoom:l.zoom+f*.025}}const h=pi(.04,.94,i),c=1-pi(.68,1,i),d=r*.24+(n-r*.24)*Math.pow(h,1.18),p=rd(i);return{sweepR:d,outerBlurPx:l.baseBlur*(.35+.65*c),outerDim:l.baseDim*c,featherPx:l.feather+42*h,innerBrightness:1+(l.innerBright-1)*c,innerGlow:l.glow*c,centerZoom:1+(l.zoom-1)*(1-p)}}function cr(s,t,e,a,o,i,r){const n=Mo(a),l=1-pi(.76,1,n);if(l<=.01)return;const h=t*.5,c=e*.5,d=c+Math.min(e*.43,r+30);s.save(),s.globalAlpha=l;const p=s.createRadialGradient(h,c,Math.max(2,r-14),h,c,r+18);if(p.addColorStop(0,"rgba(164, 228, 255, 0)"),p.addColorStop(.45,i==="sweep_luminous"?"rgba(190, 236, 255, 0.26)":"rgba(150, 224, 248, 0.16)"),p.addColorStop(1,"rgba(164, 228, 255, 0)"),s.fillStyle=p,s.beginPath(),s.arc(h,c,r+18,0,Xt),s.fill(),s.strokeStyle=i==="sweep_luminous"?"rgba(202, 240, 255, 0.85)":"rgba(148, 226, 250, 0.78)",s.lineWidth=i==="sweep_luminous"?1.75:1.5,s.beginPath(),s.arc(h,c,r,0,Xt),s.stroke(),i==="electronic_sweep"){for(let m=0;m<48;m++){const u=m/48*Xt-o*.15,g=m%4===0,v=r+5,b=v+(g?11:5);s.strokeStyle=g?"rgba(244, 200, 126, 0.74)":"rgba(164, 214, 242, 0.36)",s.lineWidth=g?1.15:.8,s.beginPath(),s.moveTo(h+Math.cos(u)*v,c+Math.sin(u)*v),s.lineTo(h+Math.cos(u)*b,c+Math.sin(u)*b),s.stroke()}s.strokeStyle="rgba(220, 238, 252, 0.44)",s.lineWidth=1.05;for(let m=0;m<6;m++){const u=m*(Math.PI/3)+.18+(m%2===0?o*.11:-o*.11);s.beginPath(),s.arc(h,c,Math.max(12,r-14),u,u+.32),s.stroke()}Oo(s,h,c,r*.24,.42),s.textAlign="center",s.font="600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",s.fillStyle="rgba(164, 230, 250, 0.9)",s.fillText(n>.74?"VIEW CLEAR":"SIGNAL · TUNING",h,d)}else if(i==="sweep_magnifier"){const f=Math.max(24,r*.74);s.strokeStyle="rgba(244, 202, 130, 0.56)",s.lineWidth=1.1,s.beginPath(),s.arc(h,c,f,0,Xt),s.stroke();const m=36;for(let u=0;u<m;u++){const g=u/m*Xt+o*.12,v=u%3===0,b=r-3,y=b-(v?12:5);s.strokeStyle=v?"rgba(248, 212, 146, 0.72)":"rgba(176, 224, 248, 0.34)",s.lineWidth=v?1.15:.8,s.beginPath(),s.moveTo(h+Math.cos(g)*b,c+Math.sin(g)*b),s.lineTo(h+Math.cos(g)*y,c+Math.sin(g)*y),s.stroke()}s.strokeStyle="rgba(156, 224, 248, 0.55)",s.lineWidth=1.3;for(let u=0;u<4;u++){const g=u*(Math.PI/2)+.25-o*.18;s.beginPath(),s.arc(h,c,r+10,g,g+.58),s.stroke()}Oo(s,h,c,r*.28,.52),s.textAlign="center",s.font="600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",s.fillStyle="rgba(248, 216, 158, 0.9)",s.fillText(n>.74?"VIEW CLEAR":"ZOOM · ADJUSTING",h,d)}else{s.strokeStyle="rgba(198, 238, 255, 0.28)",s.lineWidth=8,s.beginPath(),s.arc(h,c,r+4,0,Xt),s.stroke(),s.strokeStyle="rgba(244, 206, 144, 0.76)",s.lineWidth=1.45;for(let f=0;f<6;f++){const m=f*(Math.PI/3)+.14+o*.14;s.beginPath(),s.arc(h,c,r+16,m,m+.42),s.stroke()}s.strokeStyle="rgba(176, 228, 252, 0.34)",s.setLineDash([2,8]),s.lineWidth=1,s.beginPath(),s.arc(h,c,r*.84,0,Xt),s.stroke(),s.setLineDash([]),Oo(s,h,c,r*.2,.36),s.textAlign="center",s.font="600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",s.fillStyle="rgba(206, 240, 255, 0.9)",s.fillText(n>.74?"VIEW CLEAR":"SIGNAL · TUNING",h,d)}s.restore()}function Oo(s,t,e,a,o){s.strokeStyle=`rgba(220, 242, 255, ${o.toFixed(3)})`,s.lineWidth=.95,s.beginPath(),s.moveTo(t-a,e),s.lineTo(t-10,e),s.moveTo(t+10,e),s.lineTo(t+a,e),s.moveTo(t,e-a),s.lineTo(t,e-10),s.moveTo(t,e+10),s.lineTo(t,e+a),s.stroke(),s.fillStyle=`rgba(255, 228, 174, ${(o*1.4).toFixed(3)})`,s.beginPath(),s.arc(t,e,2,0,Xt),s.fill()}const lo=Math.PI*2,Ge={transparent:!0,depthWrite:!1,blending:ss,toneMapped:!1};function cd(s){return Math.max(0,Math.min(1,s))}function oa(s,t,e){const a=cd((e-s)/Math.max(1e-4,t-s));return a*a*a*(a*(a*6-15)+10)}function hd(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return[1,.52,.22,.09,.03,0].forEach((a,o)=>e.addColorStop(o/5,`rgba(255,255,255,${a})`)),t.fillStyle=e,t.fillRect(0,0,128,128),new Uo(s)}function dd(s){const t=new W,e=new W,a=new W;t.add(e,a);const o=3.55,i=new O(3.16,1.56,.36).setLength(o),r=new O(3.46,-.66,.42).setLength(o),n=new O(-3.08,1.72,.28).setLength(o),l=new Ka(o),h=l.getAttribute("position"),c=[i.clone(),r.clone(),n.clone()],d=[],p=[],f=i.clone(),m=Y=>6*f.angleTo(Y)/Math.PI;for(let Y=0;Y<h.count;Y+=3){const ge=[0,1,2].map(ye=>new O().fromBufferAttribute(h,Y+ye)),he=ge[0].clone().add(ge[1]).add(ge[2]).setLength(o);c.push(he);for(const ye of ge){c.some(be=>be.distanceTo(ye)<.08)||c.push(ye);const it=m(he),Ce=m(ye);for(let be=0;be<12;be++)for(const zt of[be/12,(be+1)/12])d.push(...he.clone().lerp(ye,zt).setLength(o).toArray()),p.push(it+(Ce-it)*zt)}}l.dispose();for(const Y of[i,r,n]){const ge=c.filter(he=>he.distanceTo(Y)>.2).sort((he,ye)=>he.distanceTo(Y)-ye.distanceTo(Y)).slice(0,3);for(const he of ge){const ye=m(Y),it=m(he);for(let Ce=0;Ce<10;Ce++)for(const be of[Ce/10,(Ce+1)/10])d.push(...Y.clone().lerp(he,be).setLength(o).toArray()),p.push(ye+(it-ye)*be)}}const u={value:0},g={value:0},v=Y=>new ze({...Ge,uniforms:{time:u,reveal:g},vertexShader:`attribute float hop; varying vec2 arc; void main() {
      arc = vec2(hop, 0.5 + 0.5 * (normalMatrix * normalize(position)).z);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = 195.0 / gl_Position.w;
    }`,fragmentShader:`varying vec2 arc; uniform float time; uniform float reveal; void main() {
      float vis = smoothstep(arc.x * 0.72 - 0.55, arc.x * 0.72 + 0.35, reveal * 5.2);
      if (vis < 0.005) discard;
      float d = mod(time * 0.9 - arc.x + 1.0, 4.0) - 1.0;
      float pulse = exp(-d * d * (d < 0.0 ? 180.0 : 18.0));
      vec3 hue = vec3(0.42, 0.80, 0.96);
      vec3 c = hue * (0.12 + 0.25 * arc.y * arc.y) + mix(hue, vec3(1.0, 0.94, 0.82), 0.58) * pulse * (0.35 + 0.72 * arc.y);
      ${Y?"float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4((c + mix(hue, vec3(1.0), 0.45)) * vis, (exp(-120.0 * r * r) + (0.34 + pulse * 0.78) * exp(-20.0 * r * r)) * vis);":"gl_FragColor = vec4(c * vis, vis);"}
    }`}),b=new we().setAttribute("position",new Ue(d,3)).setAttribute("hop",new Ue(p,1)),y=new we().setFromPoints(c).setAttribute("hop",new Ue(c.map(m),1));e.add(new as(b,v(!1))),e.add(new Re(y,v(!0))),e.add(new U(new Se(o+.03,64,48),new ze({...Ge,vertexShader:"varying vec3 n, v; void main() { vec4 q = modelViewMatrix * vec4(position, 1.0); v = -q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }",fragmentShader:`varying vec3 n, v; void main() {
        float rim = 1.0 - clamp(dot(normalize(n), normalize(v)), 0.0, 1.0);
        gl_FragColor = vec4(vec3(0.45, 0.78, 0.96), 0.014 + 0.14 * rim * rim + 0.42 * pow(rim, 7.0));
      }`})));const x=new Kt({...Ge,color:9360626,opacity:.42}),w=new U(new Pe(o+.04,.0085,8,160),x);e.add(w);const S=24,k=new Float32Array(S*3),M=new Float32Array(S),T=Math.atan2(i.y,i.x);for(let Y=0;Y<S;Y++){const ge=Y/S*lo;k[Y*3]=Math.cos(ge)*(o+.04),k[Y*3+1]=Math.sin(ge)*(o+.04),k[Y*3+2]=.02;let he=Math.abs(ge-T);he>Math.PI&&(he=lo-he),M[Y]=he/Math.PI}const P=new Re(new we().setAttribute("position",new Wt(k,3)).setAttribute("aOrder",new Wt(M,1)),new ze({...Ge,uniforms:{time:u,reveal:g},vertexShader:`attribute float aOrder; varying float vOrder; void main() {
        vOrder = aOrder;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = 185.0 / gl_Position.w;
      }`,fragmentShader:`varying float vOrder; uniform float time; uniform float reveal; void main() {
        float vis = smoothstep(vOrder - 0.14, vOrder + 0.06, reveal * 1.16);
        if (vis < 0.01) discard;
        float r = length(gl_PointCoord - 0.5);
        float pulse = 0.72 + 0.28 * sin(time * 2.2 - vOrder * 6.0);
        float halo = exp(-28.0 * r * r) * 0.75 + exp(-110.0 * r * r) * 0.9;
        gl_FragColor = vec4(vec3(0.74, 0.91, 1.0) * pulse, halo * vis);
      }`}));e.add(P);const A=new W,$=(Y,ge,he,ye,it)=>{const Ce=new U(new Se(Y,20,14),new Kt({color:ye}));Ce.position.set(ge,he,0);const be=new Ws(new ma({...Ge,map:s,color:it,opacity:.7}));be.scale.setScalar(Y*5),Ce.add(be),A.add(Ce)};$(.048,-.11,.01,16773051,16756298),$(.036,.11,-.01,16767126,16747842),[.22,.3].forEach((Y,ge)=>{const he=new U(new Pe(Y,.0038,6,72),new Kt({...Ge,color:16765580,opacity:ge===0?.34:.2}));he.rotation.set(1.12,ge*.25,.18),A.add(he)}),t.add(A);const ee=(Y,ge,he,ye,it=.22)=>{const Ce=new W;Ce.position.copy(ge);const be=new Kt({color:he,transparent:!0,opacity:1});Ce.add(new U(new Se(.095,20,14),be));const zt=new ma({...Ge,map:s,color:ye,opacity:.9}),Ms=new Ws(zt);Ms.scale.setScalar(.68),Ce.add(Ms);const Ve=new Kt({...Ge,color:ye,opacity:.85}),ls=new U(new Pe(it,.01,8,64),Ve);return Ce.add(ls),Y.add(Ce),{group:Ce,ring:ls,setOpacity(Gt){be.opacity=Gt,zt.opacity=Gt*.9,Ve.opacity=Gt*.85}}},V=ee(a,i,16773324,16762480),D=ee(a,r,13238256,7529151),q=ee(e,n,14479615,8833256,.17),N=new zn({...Ge,color:16041082,opacity:.56,dashSize:.14,gapSize:.1}),te=new bs(new we().setFromPoints([new O(0,0,0),i.clone()]),N);te.computeLineDistances(),a.add(te);const ne=i.clone().add(r).multiplyScalar(.5).setLength(o+.24),ue=new fi(i,ne,r),qe=ue.getPoints(48),oe=new we().setFromPoints(qe),rs=new bs(oe,new Bt({...Ge,color:8316612,opacity:.92}));a.add(rs);const Ks=new ma({...Ge,map:s,color:14221298,opacity:.95}),Ss=new Ws(Ks);Ss.scale.setScalar(.36),a.add(Ss);const Be={sol:new O,probe1419:new O,probe1420:new O,otherCopy:new O,chordMid:new O,arcMid:new O,center:new O,otherReveal01:0,probe1420Reveal01:0,probe1419Depth:1,probe1420Depth:1,otherDepth:1},ns=ue.getPoint(.5),Ta=i.clone().multiplyScalar(.5);return{root:t,anchors:Be,update(Y,ge,he,ye,it){const Ce=oa(0,.85,ge),be=oa(.75,1.75,ge),zt=oa(1.35,1.95,ge),Ms=oa(1.6,5.2,ge),Ve=oa(2.6,4.1,ge);if(u.value=Y,g.value=Ms,x.opacity=.08+.34*Ms,V.setOpacity(Ce),D.setOpacity(zt),q.setOpacity(Ve),N.opacity=.56*Ce,oe.setDrawRange(0,Math.round(be*qe.length)),he)e.rotation.set(.11+it*.4,Y*.095+ye*.5,Math.sin(Y*.08)*.025),a.rotation.set(.08+it*.16,Math.sin(Y*.18)*.075+ye*.25,0);else{const Gt=Y*.085+ye*.55,Aa=.12+it*.4+Math.cos(Y*.14)*.035,cs=Math.sin(Y*.09)*.025;e.rotation.set(Aa,Gt,cs),a.rotation.set(Aa,Gt,cs)}A.rotation.y=Y*.18,V.ring.rotation.set(Y*.5,Y*.35,0),D.ring.rotation.set(-Y*.42,Y*.4,.2),q.ring.rotation.set(Y*.3,-Y*.45,.1);const ls=Y*.42%1;ue.getPoint(ls,Ss.position),Ks.opacity=be>.92?.25+.75*Math.sin(ls*Math.PI):0,t.updateMatrixWorld(!0),Be.center.set(0,0,0).applyMatrix4(t.matrixWorld),Be.sol.set(0,0,0).applyMatrix4(t.matrixWorld),Be.probe1419.copy(i).applyMatrix4(a.matrixWorld),Be.probe1420.copy(r).applyMatrix4(a.matrixWorld),Be.otherCopy.copy(n).applyMatrix4(e.matrixWorld),Be.chordMid.copy(Ta).applyMatrix4(a.matrixWorld),Be.arcMid.copy(ns).applyMatrix4(a.matrixWorld),Be.otherReveal01=Ve,Be.probe1420Reveal01=zt,Be.probe1419Depth=Be.probe1419.z,Be.probe1420Depth=Be.probe1420.z,Be.otherDepth=Be.otherCopy.z}}}function Wo(s,t,e){const a=new W;a.position.x=e;const o=new U(new Se(.32,28,20),new Kt({color:16770224})),i=new ma({...Ge,map:s,color:16758878,opacity:.85}),r=new Ws(i);r.scale.setScalar(2.25),o.add(r),a.add(o);const n=new U(new Pe(.84,.02,8,96,Math.PI*1.45),t),l=new U(new Pe(1.06,.014,8,96,Math.PI*1.65),new Kt({...Ge,color:16040052,opacity:.72})),h=new as(wr(1.22,72,.1,0),new Bt({...Ge,color:8308968,opacity:.5}));return a.add(n,l,h),{group:a,glow:r,update(c){n.rotation.set(c*.24,c*.18,c*.32),l.rotation.set(-c*.19,c*.28,-c*.16),h.rotation.z=-c*.12,r.scale.setScalar(2.2+Math.sin(c*2.1)*.22)}}}function pd(s){const t=new W,e=new W,a=new W,o=new W;t.add(e,a,o);const i=new ft({color:1712947,metalness:.76,roughness:.3}),r=new ft({color:1054500,metalness:.82,roughness:.36}),n=new ft({color:15119468,metalness:.78,roughness:.25}),l=new U(new j(2.14,2.14,.24,56),i);l.rotation.z=Math.PI/2,l.position.x=-.15,e.add(l);const h=new U(new Pe(2.18,.052,12,96),n);h.rotation.y=Math.PI/2,h.position.x=-.15;const c=new U(new Pe(1.94,.025,8,96),n);c.rotation.y=Math.PI/2,c.position.x=-.28,e.add(h,c);for(let D=0;D<12;D++){const q=D/12*lo,N=new U(new j(.055,.055,.08,6),n);N.rotation.z=Math.PI/2,N.position.set(-.29,Math.sin(q)*2.06,Math.cos(q)*2.06),e.add(N)}const d=[];for(let D=-5;D<=5;D++){const q=D*.34,N=2*Math.sqrt(Math.max(.08,1.9*1.9-q*q)),te=new U(new Q(.18,.075,N),r);te.position.set(-.34,q,0),te.rotation.z=.34,e.add(te),d.push(te)}const p=[],f=22,m=[];for(let D=0;D<f;D++){const N=-1.68+D/(f-1)*3.36,te=Math.sin(D*2.35)*1.08;m.push({y:N,z:te,phase:D*.37%1,speed:.45+D%4*.08}),D%2===0&&p.push(-3.7,N,te,-.46,N*.92,te*.92)}e.add(new as(new we().setAttribute("position",new Ue(p,3)),new Bt({...Ge,color:9229048,opacity:.34})));const u=new Float32Array(f*3),g=new we().setAttribute("position",new Wt(u,3));e.add(new Re(g,new No({...Ge,map:s,size:.24,color:12446463,opacity:.9})));const v=[];for(let D=0;D<6;D++){const q=new ma({...Ge,map:s,color:12774655,opacity:.5}),N=new Ws(q),te=D*1.04+.3,ne=.65+D%3*.45;N.position.set(-.44,Math.sin(te)*ne,Math.cos(te)*ne),N.scale.setScalar(.35),e.add(N),v.push({sp:N,mat:q,phase:D*1.1})}const b=Wo(s,n,1.92);e.add(b.group);const y=[-.95,-.22,.5],x=[2.1,1.98,1.88];y.forEach((D,q)=>{const N=new U(q===0?new Pe(x[q]*.72,.46,10,48):new j(x[q],x[q],.14,48),q===2?r:i);q===0?N.rotation.y=Math.PI/2:N.rotation.z=Math.PI/2,N.position.x=D,a.add(N);const te=new U(new Pe(x[q],q===1?.04:.03,10,96),n);te.rotation.y=Math.PI/2,te.position.x=D,a.add(te)});for(let D=0;D<4;D++){const q=D/4*lo+Math.PI*.25,N=new U(new j(.035,.035,1.65,10),n);N.rotation.z=Math.PI/2,N.position.set(-.22,Math.sin(q)*1.86,Math.cos(q)*1.86),a.add(N)}const w=[],S=16,k=[];for(let D=0;D<S;D++){const q=-.82+D/(S-1)*1.64,N=Math.sin(D*1.9)*.62;k.push({y:q,z:N,phase:D*.29%1}),w.push(-3.6,q*1.15,N*1.15,-.32,q*.72,N*.72)}a.add(new as(new we().setAttribute("position",new Ue(w,3)),new Bt({...Ge,color:9098490,opacity:.4})));const M=new Float32Array(S*3),T=new we().setAttribute("position",new Wt(M,3));a.add(new Re(T,new No({...Ge,map:s,size:.22,color:12445951,opacity:.88})));const P=Wo(s,n,1.98);a.add(P.group);const A=new U(new Se(2.05,48,32,Math.PI*.5,Math.PI),new ft({color:1449774,metalness:.78,roughness:.32,side:Mt}));A.rotation.y=Math.PI,A.position.x=.75,o.add(A);const $=new U(new Pe(2.05,.055,12,96),n);$.rotation.y=Math.PI/2,$.position.x=.75,o.add($);for(let D=-2;D<=2;D++){const q=new U(new Pe(2.08,.018,6,48,Math.PI),n);q.rotation.set(D*.42,Math.PI*.5,0),q.rotation.order="XYZ",q.position.x=.75,o.add(q)}for(let D=0;D<9;D++){const q=-1.55+D/8*3.1,N=q>=0?1:-1,te=new fi(new O(-3.7,q*.8,Math.sin(D*1.4)*.8),new O(-1.35,q*.85,Math.sin(D*1.4)*.8),new O(-.35,q*1.1+N*1.25,Math.sin(D*1.4)*1.1));o.add(new bs(new we().setFromPoints(te.getPoints(28)),new Bt({...Ge,color:9492218,opacity:.42})))}const ee=Wo(s,n,1.32);o.add(ee.group);const V={left:new O,barrier:new O,core:new O};return{root:t,anchors:V,update(D,q,N,te){if(e.visible=q==="baffle",a.visible=q==="vault",o.visible=q==="hemisphere",e.visible){e.rotation.set(.16+te*.3,.46+N*.4+Math.sin(D*.24)*.08,.03),d.forEach((ne,ue)=>{ne.rotation.z=.34+Math.sin(D*1.1+ue*.18)*.075});for(let ne=0;ne<f;ne++){const ue=m[ne],qe=(D*ue.speed+ue.phase)%1;u[ne*3]=-3.7+qe*3.24,u[ne*3+1]=ue.y*(1-qe*.08),u[ne*3+2]=ue.z*(1-qe*.08)}g.attributes.position.needsUpdate=!0;for(const ne of v){const ue=Math.pow(Math.max(0,Math.sin(D*2.6+ne.phase)),4);ne.mat.opacity=.12+ue*.78,ne.sp.scale.setScalar(.24+ue*.34)}b.update(D),e.updateMatrixWorld(!0),V.left.set(-2.5,-1.1,0).applyMatrix4(e.matrixWorld),V.barrier.set(-.15,2.35,0).applyMatrix4(e.matrixWorld),V.core.set(1.92,-1.45,0).applyMatrix4(e.matrixWorld)}else if(a.visible){a.rotation.set(.16+te*.3,-.42+N*.4+Math.sin(D*.22)*.08,.03);for(let ne=0;ne<S;ne++){const ue=k[ne],qe=(D*.5+ue.phase)%1;M[ne*3]=-3.6+qe*3.28,M[ne*3+1]=ue.y*(1.15-qe*.43),M[ne*3+2]=ue.z*(1.15-qe*.43)}T.attributes.position.needsUpdate=!0,P.update(D),a.updateMatrixWorld(!0),V.left.set(-2.55,-1.15,0).applyMatrix4(a.matrixWorld),V.barrier.set(-.22,2.25,0).applyMatrix4(a.matrixWorld),V.core.set(1.98,-1.45,0).applyMatrix4(a.matrixWorld)}else o.rotation.set(.18+te*.3,-.42+N*.4+Math.sin(D*.2)*.08,.04),ee.update(D),o.updateMatrixWorld(!0),V.left.set(-2.6,1.35,0).applyMatrix4(o.matrixWorld),V.barrier.set(-.2,2.2,0).applyMatrix4(o.matrixWorld),V.core.set(1.32,-1.5,0).applyMatrix4(o.matrixWorld)}}}class md{constructor(t,e){this.onApertureZoom=e,this.host=t,this.blurVeil=document.createElement("div"),this.blurVeil.className="lt-aperture-blur-veil",this.blurVeil.style.display="none",this.innerLens=document.createElement("div"),this.innerLens.className="lt-aperture-inner-lens",this.innerLens.style.display="none",this.renderer=new ho({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=po,this.renderer.toneMappingExposure=1.1,this.renderer.setClearColor(0,0),Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.c2dCanvas=document.createElement("canvas"),Object.assign(this.c2dCanvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.c2d=this.c2dCanvas.getContext("2d"),this.host.append(this.blurVeil,this.innerLens,this.renderer.domElement,this.c2dCanvas),this.scene.add(new ui(16772825,6056066,1.35));const a=new Is(16772041,3.8);a.position.set(4,6,4.5),this.scene.add(a);const o=new Is(8965360,2.2);o.position.set(-5,2,3),this.scene.add(o),this.glowMap=hd(),this.epochMatrix=dn(),this.surveyRig=dd(this.glowMap),this.boundaryRig=pd(this.glowMap),this.scene.add(this.surveyRig.root,this.boundaryRig.root),window.addEventListener("resize",this.onResizeBound),window.addEventListener("pointerdown",this.onDownBound),window.addEventListener("pointermove",this.onMoveBound),window.addEventListener("pointerup",this.onUpBound),this.resize()}host;blurVeil;innerLens;renderer;c2dCanvas;c2d;scene=new fs;camera=new Sa(34,16/9,.2,120);glowMap;epochMatrix;surveyRig;boundaryRig;proposal="original";active=!1;disposed=!1;rafId=0;lastMs=0;elapsed=0;epochRunStartMs=0;shellRunStartMs=0;timeScale=1;apertureStartMs=0;apertureTransitionCallback=null;apertureTransitioning=!1;apertureTransitionFired=!1;dragging=!1;dragX=0;dragY=0;az=0;el=0;targetAz=0;targetEl=0;width=1280;height=720;dpr=1;_proj=new O;onResizeBound=()=>this.resize();onDownBound=t=>{!this.active||!this.isSurvey()&&!this.isBoundary()||(this.dragging=!0,this.dragX=t.clientX,this.dragY=t.clientY)};onMoveBound=t=>{this.dragging&&(this.targetAz+=(t.clientX-this.dragX)*.0065,this.targetEl=se.clamp(this.targetEl+(t.clientY-this.dragY)*.0055,-.8,.8),this.dragX=t.clientX,this.dragY=t.clientY)};onUpBound=()=>{this.dragging=!1};setProposal(t){const e=this.proposal!==t;if(this.proposal=t,e){const a=performance.now();this.epochRunStartMs=a,this.shellRunStartMs=a,this.apertureTransitioning=!1,this.apertureTransitionFired=!1,this.apertureTransitionCallback=null,this.targetAz=0,this.targetEl=0,this.az=0,this.el=0,this.apertureVariant()||this.onApertureZoom?.(1)}this.setActive(t!=="original")}setTimeScale(t){this.timeScale=Number.isFinite(t)?se.clamp(t,.1,2.5):1}replayEpochs(){this.epochRunStartMs=performance.now()}replaySurvey(){this.shellRunStartMs=performance.now()}playApertureTransition(t){this.apertureStartMs=performance.now(),this.apertureTransitioning=!0,this.apertureTransitionFired=!1,this.apertureTransitionCallback=t,this.active||this.setActive(!0)}clearApertureVeils(){this.blurVeil.style.display="none",this.blurVeil.style.backdropFilter="",this.blurVeil.style.setProperty("-webkit-backdrop-filter",""),this.blurVeil.style.maskImage="",this.blurVeil.style.setProperty("-webkit-mask-image",""),this.innerLens.style.display="none",this.innerLens.style.backdropFilter="",this.innerLens.style.setProperty("-webkit-backdrop-filter",""),this.innerLens.style.maskImage="",this.innerLens.style.setProperty("-webkit-mask-image",""),this.onApertureZoom?.(1)}setActive(t){this.disposed||this.active===t||(this.active=t,t?(this.resize(),this.lastMs=performance.now(),this.epochRunStartMs===0&&(this.epochRunStartMs=this.lastMs),this.shellRunStartMs===0&&(this.shellRunStartMs=this.lastMs),this.rafId=requestAnimationFrame(this.loop)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.clearApertureVeils(),this.host.style.background="",this.c2d.clearRect(0,0,this.width,this.height),this.renderer.clear()))}resize(){if(this.disposed)return;const t=Math.max(1,this.host.clientWidth||window.innerWidth||1280),e=Math.max(1,this.host.clientHeight||window.innerHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.width=t,this.height=e,this.dpr=a,this.renderer.setDrawingBufferSize(t,e,a),this.c2dCanvas.width=Math.round(t*a),this.c2dCanvas.height=Math.round(e*a),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}isSurvey(){return this.proposal==="shell_rim_constellation"||this.proposal==="shell_rim_steady_orbit"}isBoundary(){return this.proposal==="boundary_baffle_wall"||this.proposal==="boundary_baffle_vault"||this.proposal==="boundary_baffle_hemisphere"}apertureVariant(){return this.proposal==="aperture_electronic_sweep"?"electronic_sweep":this.proposal==="aperture_sweep_magnifier"?"sweep_magnifier":this.proposal==="aperture_sweep_luminous"?"sweep_luminous":null}updateApertureLens(t){if(t.outerBlurPx<=.15&&t.outerDim<=.005&&t.innerGlow<=.005){this.clearApertureVeils();return}const e=Math.max(0,t.sweepR-t.featherPx*.45),a=t.sweepR+t.featherPx*.55,o=`radial-gradient(circle at 50% 50%, transparent ${e.toFixed(1)}px, black ${a.toFixed(1)}px)`,i=`radial-gradient(circle at 50% 50%, black 0px, black ${e.toFixed(1)}px, transparent ${a.toFixed(1)}px)`;this.blurVeil.style.display="block";const r=`blur(${t.outerBlurPx.toFixed(1)}px) brightness(0.74)`;this.blurVeil.style.backdropFilter=r,this.blurVeil.style.setProperty("-webkit-backdrop-filter",r),this.blurVeil.style.background=`rgba(2, 5, 13, ${t.outerDim.toFixed(3)})`,this.blurVeil.style.maskImage=o,this.blurVeil.style.setProperty("-webkit-mask-image",o),this.innerLens.style.display="block";const n=`brightness(${t.innerBrightness.toFixed(3)}) contrast(1.06)`;this.innerLens.style.backdropFilter=n,this.innerLens.style.setProperty("-webkit-backdrop-filter",n),this.innerLens.style.background=`radial-gradient(circle at 50% 50%, rgba(196, 232, 255, ${(t.innerGlow*1.15).toFixed(3)}) 0%, rgba(144, 212, 246, ${(t.innerGlow*.55).toFixed(3)}) 68%, rgba(0, 0, 0, 0) 100%)`,this.innerLens.style.maskImage=i,this.innerLens.style.setProperty("-webkit-mask-image",i),this.onApertureZoom?.(t.centerZoom)}loop=t=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.05,Math.max(.001,(t-this.lastMs)/1e3));this.lastMs=t,this.elapsed+=e*this.timeScale;const a=1-Math.exp(-6*e);this.az+=(this.targetAz-this.az)*a,this.el+=(this.targetEl-this.el)*a;const o=this.width<720||this.height<460,i=this.isSurvey(),r=this.isBoundary(),n=this.apertureVariant(),l=n?.5:i?o?.36:.34:o?.36:.33;this.camera.position.set(0,0,i?16.5:14.4),this.camera.aspect=this.width/Math.max(1,this.height),this.camera.updateProjectionMatrix(),this.camera.projectionMatrix.elements[8]=1-2*l,this.surveyRig.root.visible=i,this.boundaryRig.root.visible=r;const h=this.c2d;if(h.setTransform(this.dpr,0,0,this.dpr,0,0),h.clearRect(0,0,this.width,this.height),this.proposal==="epochs_matrix_breath"){this.host.style.background="",this.clearApertureVeils();const c=Math.max(0,(t-this.epochRunStartMs)/1e3*this.timeScale);ld(h,this.width,this.height,this.elapsed,c,this.epochMatrix)}else if(i){this.host.style.background="rgba(3, 6, 12, 0.88)",this.clearApertureVeils();const c=Math.max(0,(t-this.shellRunStartMs)/1e3*this.timeScale);this.surveyRig.update(this.elapsed,c,this.proposal==="shell_rim_steady_orbit",this.az,this.el),this.drawSurveyAnnotations(h)}else if(r){this.host.style.background="rgba(3, 6, 12, 0.90)",this.clearApertureVeils();const c=this.proposal==="boundary_baffle_wall"?"baffle":this.proposal==="boundary_baffle_vault"?"vault":"hemisphere";this.boundaryRig.update(this.elapsed,c,this.az,this.el),this.drawBoundaryAnnotations(h,c)}else if(n)if(this.host.style.background="",this.apertureTransitioning){const c=Math.max(0,(t-this.apertureStartMs)/1e3),d=2.25,p=Math.min(1,c/d),f=lr(p,this.width,this.height,n,!0);if(this.updateApertureLens(f),cr(h,this.width,this.height,p,this.elapsed,n,f.sweepR),!this.apertureTransitionFired&&c>=d){this.apertureTransitionFired=!0;const m=this.apertureTransitionCallback;this.apertureTransitionCallback=null,this.clearApertureVeils(),m?.()}}else{const c=this.elapsed*.22%1,d=lr(c,this.width,this.height,n,!1);this.updateApertureLens(d),cr(h,this.width,this.height,.42,this.elapsed,n,d.sweepR)}else this.host.style.background="",this.clearApertureVeils();this.renderer.render(this.scene,this.camera)};project(t){return this._proj.copy(t).project(this.camera),{x:(this._proj.x+1)*.5*this.width,y:(1-this._proj.y)*.5*this.height}}drawTag(t,e,a,o,i,r,n="left",l=1){if(l<=.04)return;const h=this.width*.64,c=this.project(e),d=Math.min(h-(n==="left"?124:10),Math.max(24,c.x+i)),p=Math.min(this.height-48,Math.max(36,c.y+r));t.save(),t.globalAlpha=l,t.strokeStyle=o.replace("1)","0.45)"),t.lineWidth=.95,t.beginPath(),t.moveTo(c.x,c.y),t.lineTo(d+(n==="right"?4:-4),p-3),t.stroke(),t.font="600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",t.textAlign=n,t.fillStyle="rgba(2, 6, 12, 0.88)",t.fillText(a,d+1,p+1),t.fillStyle=o,t.fillText(a,d,p),t.restore()}drawCaption(t,e,a){const o=Math.max(24,this.width*.035),i=this.height-Math.max(26,this.height*.05);t.textAlign="left",t.font="10px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle="rgba(126, 200, 232, 0.82)",t.fillText(e,o,i-15),t.fillStyle="rgba(226, 236, 246, 0.92)",t.fillText(a,o,i)}drawSurveyAnnotations(t){const{anchors:e}=this.surveyRig,a=this.project(e.center).x,o=h=>this.project(h).x>=a?{dx:18,align:"left"}:{dx:-18,align:"right"},i=h=>se.clamp(.45+(h+3.55)/5.2,.32,1),r=o(e.probe1419),n=o(e.probe1420),l=o(e.otherCopy);this.drawTag(t,e.sol,"SOL · α CENTAURI","rgba(255, 224, 162, 1)",0,28,"center",1),this.drawTag(t,e.chordMid,"10.0 LY","rgba(235, 198, 138, 1)",-14,-22,"right",i(e.probe1419Depth)),this.drawTag(t,e.probe1419,"PROBE 1419 (YOU)","rgba(255, 232, 180, 1)",r.dx,-16,r.align,i(e.probe1419Depth)),this.drawTag(t,e.arcMid,"14 LIGHT-MIN BASELINE","rgba(136, 238, 204, 1)",18,0,"left",e.probe1420Reveal01*i(e.probe1420Depth)),this.drawTag(t,e.probe1420,"PROBE 1420 (NEIGHBOR)","rgba(156, 244, 214, 1)",n.dx,18,n.align,e.probe1420Reveal01*i(e.probe1420Depth)),this.drawTag(t,e.otherCopy,"OTHER SHELL COPIES","rgba(174, 216, 244, 1)",l.dx,-18,l.align,e.otherReveal01*i(e.otherDepth)),this.drawCaption(t,"03 // SURVEY BASELINE","10.0 LY SURVEY NET · NEAREST NEIGHBOR 1420")}drawBoundaryAnnotations(t,e){const{anchors:a}=this.boundaryRig;e==="baffle"?(this.drawTag(t,a.left,"OUTSIDE SKY · BLOCKED","rgba(148, 214, 248, 1)",-12,18,"center"),this.drawTag(t,a.barrier,"SEALED BULKHEAD","rgba(235, 198, 138, 1)",0,-14,"center"),this.drawTag(t,a.core,"INWARD ONLY","rgba(255, 224, 162, 1)",10,14,"center")):e==="vault"?(this.drawTag(t,a.left,"OUTSIDE SKY · BLOCKED","rgba(148, 214, 248, 1)",-12,18,"center"),this.drawTag(t,a.barrier,"3-STAGE BAFFLE","rgba(235, 198, 138, 1)",0,-14,"center"),this.drawTag(t,a.core,"INWARD CORE","rgba(255, 224, 162, 1)",10,14,"center")):(this.drawTag(t,a.left,"OUTSIDE SKY · SHIELDED","rgba(148, 214, 248, 1)",-16,-12,"center"),this.drawTag(t,a.barrier,"BLACKOUT SHELL","rgba(235, 198, 138, 1)",0,-14,"center"),this.drawTag(t,a.core,"INWARD ONLY","rgba(255, 224, 162, 1)",0,18,"center")),this.drawCaption(t,"04 // CARETAKER BOUNDARY","OVERSEER BLIND OUTSIDE HULL")}dispose(){this.disposed||(this.setActive(!1),this.disposed=!0,window.removeEventListener("resize",this.onResizeBound),window.removeEventListener("pointerdown",this.onDownBound),window.removeEventListener("pointermove",this.onMoveBound),window.removeEventListener("pointerup",this.onUpBound),this.scene.traverse(t=>{(t instanceof U||t instanceof bs||t instanceof Re)&&(t.geometry?.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(a=>a?.dispose()))}),this.glowMap.dispose(),this.blurVeil.remove(),this.innerLens.remove(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove(),this.c2dCanvas.remove())}}class ud{constructor(t,e,a,o,i){this.appRoot=t,this.optics=a,this.minigameHost=o,this.wakeupCanvas=i}cosmicHost=null;cosmic=null;proposalHost=null;proposals=null;overlayHost=null;overlay=null;siblingHost=null;siblingRenderer=null;walkHost=null;walk=null;mgShell=null;mg3dHost=null;mg3d=null;mg2dHost=null;mg2d=null;mgConceptPaused=!1;transitions=null;lastBiome=null;lastCosmicMount=null;apertureTransitionActive=!1;applyApertureZoom(t){const e=this.appRoot.querySelector("#optics-layer");e&&(t>1.001?(e.style.transformOrigin="50% 50%",e.style.transform=`scale(${t.toFixed(4)})`):(e.style.transform="",e.style.transformOrigin=""))}sync(t,e){this.syncTitleLiveControls(t,e),this.syncOverseerProposals(t,e),this.syncSiblingProposals(t,e),this.syncCosmic(t,e),this.syncOverlay(t,e),this.syncMinigame(t,e),this.syncDreamWalk(t,e),e.imageGrade!=="original"?(this.appRoot.dataset.ltImageGrade=e.imageGrade,this.appRoot.style.setProperty("--lt-grade-strength",String(e.gradeStrength/100))):(delete this.appRoot.dataset.ltImageGrade,this.appRoot.style.removeProperty("--lt-grade-strength"))}syncTitleLiveControls(t,e){if(t.id!=="title"){delete this.appRoot.dataset.ltTitleStyle;return}this.optics?.updateTitleHorizonOptions({scale:e.titleHorizonScale,offsetYawDeg:e.titleHorizonOffset,zeissTint:e.cosmicZeissTint/100,speed:e.cosmicSpeed}),this.appRoot.dataset.ltTitleStyle=e.titleStyle}ensureProposals(t){if(this.proposalHost||(this.proposalHost=document.createElement("div"),this.proposalHost.className="lt-proposal-host"),this.proposalHost.parentElement!==t){const e=t.querySelector("#wakeup-canvas-mount");e&&e.nextSibling?t.insertBefore(this.proposalHost,e.nextSibling):t.appendChild(this.proposalHost)}return this.proposals||(this.proposals=new md(this.proposalHost,e=>this.applyApertureZoom(e))),this.proposals}setWakeupCanvasOpacity(t){const e=this.appRoot.querySelector("#wakeup-canvas-mount");e&&(e.style.opacity=t?"0":"")}syncOverseerProposals(t,e){if(this.apertureTransitionActive)return;const a=this.appRoot.querySelector("#boot-screen"),o=t.id==="overseer_briefing",i=o?e.overseerProposal:"original";if(!o||i==="original"||!a){this.proposals?.setProposal("original"),this.applyApertureZoom(1),this.proposalHost&&(this.proposalHost.style.display="none",this.proposalHost.classList.remove("is-screen-blend","is-transition-top")),this.setWakeupCanvasOpacity(!1),o&&t.briefingPhase==="anim_aperture"&&(this.appRoot.querySelector("#optics-layer")?.classList.remove("hidden"),this.optics?.setAmbientDrift(!0),this.optics?.setTitleHorizonActive?.(!1),this.optics?.setActive(!0));return}const r=this.ensureProposals(a),n=i==="aperture_electronic_sweep"||i==="aperture_sweep_magnifier"||i==="aperture_sweep_luminous",l=dl(i),h=pl(i);this.setWakeupCanvasOpacity(l),this.proposalHost&&(this.proposalHost.style.display="block",this.proposalHost.style.opacity=String(e.cosmicOpacity/100),this.proposalHost.classList.toggle("is-screen-blend",h),this.proposalHost.classList.remove("is-transition-top")),n?(this.appRoot.querySelector("#optics-layer")?.classList.remove("hidden"),this.optics?.setAmbientDrift(!0),this.optics?.setTitleHorizonActive?.(!1),this.optics?.setActive(!0)):this.applyApertureZoom(1),r.setTimeScale(e.cosmicSpeed),r.setProposal(i)}previewApertureToTitle(t,e){const a=this.appRoot.querySelector("#boot-screen");if(!a){this.applyApertureZoom(1),e();return}const o=t==="aperture_sweep_magnifier"||t==="aperture_sweep_luminous"?t:"aperture_electronic_sweep",i=this.appRoot.querySelector("#prologue-convo-ribbon");i?.classList.add("is-dissolving"),this.setWakeupCanvasOpacity(!0),this.appRoot.querySelector("#optics-layer")?.classList.remove("hidden"),this.optics?.setAmbientDrift(!0),this.optics?.setTitleHorizonActive?.(!1),this.optics?.setActive(!0);const r=this.ensureProposals(a);this.proposalHost&&(this.proposalHost.style.display="block",this.proposalHost.style.opacity="1",this.proposalHost.classList.remove("is-screen-blend"),this.proposalHost.classList.add("is-transition-top")),this.apertureTransitionActive=!0,r.setProposal(o),r.playApertureTransition(()=>{this.apertureTransitionActive=!1,this.applyApertureZoom(1),this.proposals?.setProposal("original"),this.proposalHost&&(this.proposalHost.style.display="none",this.proposalHost.classList.remove("is-transition-top")),this.setWakeupCanvasOpacity(!1),i?.classList.remove("is-dissolving"),e()})}ensureCosmic(t){return this.cosmicHost||(this.cosmicHost=document.createElement("div"),this.cosmicHost.className="lt-live-cosmic-host"),this.lastCosmicMount!==t&&(t.prepend(this.cosmicHost),this.lastCosmicMount=t,this.cosmic?.resize(!0)),this.cosmic||(this.cosmic=new Yl(this.cosmicHost)),this.cosmic}syncCosmic(t,e){let a="original",o=null;if(t.id==="hibernation"&&(a=e.cryoSubject,o=this.appRoot.querySelector(".hibernation-interlude")),a==="original"||!o){this.cosmic?.setActive(!1),this.cosmicHost&&(this.cosmicHost.style.display="none");return}const i=this.ensureCosmic(o);this.cosmicHost&&(this.cosmicHost.style.display="block",this.cosmicHost.style.opacity=String(e.cosmicOpacity/100)),i.configure({subject:a,mode:"hibernation",transparentBg:!0,frameAlignment:"center",zeissTint:.85},!1),i.setTimeScale(e.cosmicSpeed),i.setActive(!0)}syncSiblingProposals(t,e){const a=this.appRoot.querySelector("#optics-layer"),o=t.id==="sibling_comms",i=o?e.siblingOverlay:"none";if(!o||i==="none"||!a){this.siblingRenderer?.setProposal("none"),this.siblingHost&&(this.siblingHost.style.display="none");return}this.siblingHost||(this.siblingHost=document.createElement("div"),this.siblingHost.className="lt-sibling-host"),this.siblingHost.parentElement!==a&&a.appendChild(this.siblingHost),this.siblingRenderer||(this.siblingRenderer=new ml(this.siblingHost,this.appRoot)),this.siblingHost.style.display="block",this.siblingRenderer.setWarmth(t.warmthPct),this.siblingRenderer.setSpeed(e.cosmicSpeed),this.siblingRenderer.setOpacity(e.overlayOpacity/100),this.siblingRenderer.setProposal(i)}syncOverlay(t,e){const o={intake:e.dreamPortraitOverlay,overseer_audit:e.overseerOverlay,sky_optics:e.skyOverlay,dream_dialogue:e.dreamPortraitOverlay,hibernation:e.cryoOverlay}[t.id]??"none";if(o==="none"){this.overlay?.setKind("none"),this.overlayHost&&(this.overlayHost.style.display="none");return}this.overlayHost||(this.overlayHost=document.createElement("div"),this.overlayHost.className="lt-live-overlay-host",document.body.appendChild(this.overlayHost),this.overlay=new H0(this.overlayHost,!1)),this.overlayHost.style.display="block",this.overlayHost.style.opacity=String(e.overlayOpacity/100),this.overlayHost.dataset.section=t.id,this.overlay.setWarmth(t.warmthPct),this.overlay.setKind(o)}hideMinigameConcepts(){this.mg3d?.setActive(!1),this.mg3dHost&&(this.mg3dHost.style.display="none"),this.mg2d?.setActive(!1),this.mg2dHost&&(this.mg2dHost.style.display="none"),this.mgConceptPaused&&(this.mgConceptPaused=!1,this.minigameHost?.setPaused(!1))}syncMinigame(t,e){const a=this.appRoot.querySelector("#minigame-layer");if(!a||t.id!=="minigame"||!t.activeMinigameId){this.hideMinigameConcepts(),this.clearMinigameShell();return}const o=t.activeMinigameId,i=Ft(o),r=this.minigameHost?.getActiveMinigame();if(e.minigameView==="hybrid"&&i.hybrid){if(this.hideMinigameConcepts(),r?.setVisualMode?.("3d_hybrid"),e.minigameShell==="fullbleed"){this.clearMinigameShell();return}this.mgShell||(this.mgShell=new nr(a)),a.style.setProperty("--lt-shell-opacity",String(e.minigameShellOpacity/100));const n=r?.getSolvabilityHarness?.().getDiagnostics();this.mgShell.updateTelemetry({code:i.code,title:i.title,group:i.group,warmth:t.warmthPct,stageIndex:n?.stage??1,stageCount:n?.stageCount??3,stageProgress:n?.stageProgress??0}),this.mgShell.setShell(e.minigameShell);return}if(r?.setVisualMode?.("classic"),e.minigameView==="b"||e.minigameView==="c"){this.clearMinigameShell(),this.mg2d?.setActive(!1),this.mg2dHost&&(this.mg2dHost.style.display="none"),this.mgConceptPaused||(this.mgConceptPaused=!0,this.minigameHost?.setPaused(!0)),this.mg3dHost||(this.mg3dHost=document.createElement("div"),this.mg3dHost.className="lt-mg-concept-host",a.appendChild(this.mg3dHost)),this.mg3dHost.style.display="block",this.mg3d||(this.mg3d=new od(this.mg3dHost)),this.mg3d.getActiveKey()!==`${o}:${e.minigameView}`&&this.mg3d.loadConcept(o,e.minigameView),this.mg3d.setParams(.42,.54,t.warmthPct/100),this.mg3d.setOpticalGrade(e.minigameGrade),this.mg3d.setAutoOrbit(!1),this.mg3d.setActive(!0),this.mg3d.resize();return}if(e.minigameView==="d"){this.clearMinigameShell(),this.mg3d?.setActive(!1),this.mg3dHost&&(this.mg3dHost.style.display="none"),this.mgConceptPaused||(this.mgConceptPaused=!0,this.minigameHost?.setPaused(!0)),this.mg2dHost||(this.mg2dHost=document.createElement("div"),this.mg2dHost.className="lt-mg-concept-2d-host",a.appendChild(this.mg2dHost)),this.mg2dHost.style.display="block",this.mg2d||(this.mg2d=new K0(this.mg2dHost)),this.mg2d.setInstrument(o),this.mg2d.setParams(.42,.54,t.warmthPct/100),this.mg2d.setActive(!0);return}if(this.hideMinigameConcepts(),e.minigameShell==="fullbleed"){this.clearMinigameShell();return}this.mgShell||(this.mgShell=new nr(a)),a.style.setProperty("--lt-shell-opacity",String(e.minigameShellOpacity/100)),this.mgShell.updateTelemetry({code:i.code,title:i.title,group:i.group,warmth:t.warmthPct}),this.mgShell.setShell(e.minigameShell)}clearMinigameShell(){const t=this.appRoot.querySelector("#minigame-layer");t?.style.removeProperty("--lt-shell-opacity"),this.mgShell&&(this.mgShell.setShell("fullbleed"),t?.removeAttribute("data-layout-shell"),this.mgShell.dispose(),this.mgShell=null)}syncDreamWalk(t,e){const a=this.appRoot.querySelector("#dream-layer");if(t.id!=="dream_hub"||e.dreamBiome==="original_2d"||!a){this.appRoot.removeAttribute("data-lt-dream-3d"),this.walk?.setActive(!1),this.walkHost&&(this.walkHost.style.display="none");return}this.appRoot.setAttribute("data-lt-dream-3d","1"),this.walkHost||(this.walkHost=document.createElement("div"),this.walkHost.className="lt-live-walk-host",a.prepend(this.walkHost),this.walk=new W0(this.walkHost)),this.walkHost.style.display="block",this.lastBiome!==e.dreamBiome&&(this.lastBiome=e.dreamBiome,this.walk.loadScene("open_hub",e.dreamBiome,!1)),this.walk.setFilter(e.dreamFilter),this.walk.setIntensity(e.dreamFilterIntensity/100),this.walk.setSplitCompare(e.dreamSplitCompare?.5:0),this.walk.setAtmosphereFx(e.dreamAtmosphere),this.walk.setPrismFold(e.dreamLens),this.walk.setAutoGlide(e.dreamAutoGlide),this.walk.setTimeScale(e.dreamSpeed),this.walk.setWarmth(t.warmthPct),this.walk.setActive(!0)}playTransition(t){this.transitions||(this.transitions=new el(document.body,{switchStage:()=>{}})),this.transitions.play(t)}replayAnimation(t,e){if(t.id==="overseer_briefing"&&t.briefingPhase==="anim_epochs"){e.overseerProposal==="original"?this.wakeupCanvas?.replayCurrentPhase():this.proposals?.replayEpochs();return}if(t.id==="overseer_briefing"&&t.briefingPhase==="anim_shell"&&e.overseerProposal!=="original"){this.proposals?.replaySurvey();return}t.id==="hibernation"&&e.cryoTransition!=="original"&&this.playTransition(e.cryoTransition)}dispose(){delete this.appRoot.dataset.ltImageGrade,delete this.appRoot.dataset.ltTitleStyle,this.appRoot.removeAttribute("data-lt-dream-3d"),this.appRoot.style.removeProperty("--lt-grade-strength"),this.applyApertureZoom(1),this.setWakeupCanvasOpacity(!1),this.transitions?.dispose(),this.proposals?.dispose(),this.siblingRenderer?.dispose(),this.cosmic?.dispose(),this.overlay?.dispose(),this.walk?.dispose(),this.minigameHost?.getActiveMinigame()?.setVisualMode?.("classic"),this.hideMinigameConcepts(),this.mg3d?.dispose(),this.mg2d?.dispose(),this.mg3d=null,this.mg2d=null,this.clearMinigameShell(),this.mg3dHost?.remove(),this.mg2dHost?.remove(),this.proposalHost?.remove(),this.siblingHost?.remove(),this.cosmicHost?.remove(),this.overlayHost?.remove(),this.walkHost?.remove()}}function le(s){return s.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function fd(s,t,e){const a=s.some(r=>!!r.groupLabel),o=r=>{const n=e.has(r.id)?"✓ ":"";return`<option value="${le(r.id)}" ${r.id===t?"selected":""}>${le(n+r.label)}</option>`};if(!a)return s.map(o).join("");const i=[];for(const r of s){const n=r.groupLabel??"Other";let l=i.find(h=>h.label===n);l||(l={label:n,items:[]},i.push(l)),l.items.push(r)}return i.map(r=>`<optgroup label="${le(r.label)}">${r.items.map(o).join("")}</optgroup>`).join("")}function gd(s){const t=s.pickedAreas.size,e=Math.max(0,s.scenes.findIndex(a=>a.id===s.activeSceneId));return`<div class="lt-nav-stack" role="region" aria-label="Scene navigator">
    <div class="lt-area-bar">
      <button type="button" class="lt-icon-btn" data-tune-type-step="-1" title="Previous scene type" aria-label="Previous scene type">←</button>
      <select class="lt-area-select" data-tune-type aria-label="Scene type">
        ${wt.map(a=>{const o=s.pickedAreas.has(a.id)?"✓ ":"";return`<option value="${a.id}" ${a.id===s.activeTypeId?"selected":""}>${le(o+a.shortLabel)}</option>`}).join("")}
      </select>
      <button type="button" class="lt-icon-btn" data-tune-type-step="1" title="Next scene type" aria-label="Next scene type">→</button>
      <span class="lt-area-progress">${t}/${wt.length}</span>
    </div>
    <div class="lt-scene-bar">
      <button type="button" class="lt-icon-btn" data-tune-scene-step="-1" title="Previous scene" aria-label="Previous scene">←</button>
      <select class="lt-scene-select" data-tune-scene aria-label="Specific scene or minigame">
        ${fd(s.scenes,s.activeSceneId,s.pickedScenes)}
      </select>
      <button type="button" class="lt-icon-btn" data-tune-scene-step="1" title="Next scene" aria-label="Next scene">→</button>
      <span class="lt-area-progress">${e+1}/${s.scenes.length}</span>
    </div>
  </div>`}function ia(s,t=!1){const e=t?`<div class="lt-chip-row">
        ${[84,58,24].map(a=>`<button type="button" class="lt-chip" data-tune-warmth-chip="${a}" aria-pressed="${Math.abs(s-a)<=2}">${a}%</button>`).join("")}
      </div>`:"";return`<div class="lt-ctx-row">
    <label class="lt-range-label">
      <span>Warmth</span>
      <output data-tune-warmth-out>${s}%</output>
    </label>
    <input class="lt-range" type="range" min="10" max="90" step="2" value="${s}" data-tune-warmth aria-label="Preview warmth percentage" />
    ${e}
  </div>`}function vd(s){const{areaId:t,ctx:e}=s;if(!t)return"";switch(t){case"sky":return`<div class="lt-ctx-box" aria-label="Sky optics context">
        ${s.skyTargets.length?`<label class="lt-field"><span>Slew to target</span>
            <select class="lt-select" data-tune-sky-target aria-label="Slew telescope to target">
              <option value="">— Choose target —</option>
              ${s.skyTargets.map(o=>`<option value="${le(o.id)}">${le(o.label)}</option>`).join("")}
            </select>
          </label>`:""}
        ${ia(e.warmthPct)}
      </div>`;case"comms":return`<div class="lt-ctx-box" aria-label="Sibling comms context">
        ${ia(e.warmthPct,!0)}
      </div>`;case"dream_dialogue":return`<div class="lt-ctx-box" aria-label="Dream portrait context">
        <div class="lt-ctx-inline">
          <span class="lt-ctx-title">Persona state</span>
          <button type="button" class="lt-chip" data-tune-pruned aria-pressed="${s.activePruned}">Pruned</button>
        </div>
        ${ia(e.warmthPct)}
      </div>`;case"dream_hub":return`<div class="lt-ctx-box" aria-label="Dream hub context">
        ${ia(e.warmthPct)}
      </div>`;case"minigames":return`<div class="lt-ctx-box" aria-label="Minigame preview context">
        ${ia(e.warmthPct)}
      </div>`;case"cryo":return`<div class="lt-ctx-box" aria-label="Transition previews">
        <div class="lt-ctx-title">Play transition</div>
        <div class="lt-chip-row">
          <button type="button" class="lt-chip" data-tune-transition="sleep_dive">▶ Sleep Dive</button>
          <button type="button" class="lt-chip" data-tune-transition="memory_crossing">▶ Memory Crossing</button>
        </div>
      </div>`;default:return""}}function hr(s,t){return s.length?`<div class="lt-fine-list">${s.map(e=>{const a=t[e.key];if(e.kind==="range")return`<div class="lt-ctx-row">
        <label class="lt-range-label">
          <span>${le(e.label)}</span>
          <output data-tune-fine-out="${e.key}">${le(fo(e,a))}</output>
        </label>
        <input class="lt-range" type="range" min="${e.min}" max="${e.max}" step="${e.step}"
          value="${Number(a)}" data-tune-fine="${e.key}" aria-label="${le(e.label)}" />
      </div>`;const o=!!a;return`<button type="button" class="lt-toggle" data-tune-toggle="${e.key}" aria-pressed="${o}">
      <span>${le(e.label)}</span>
      <strong>${o?"On":"Off"}</strong>
    </button>`}).join("")}</div>`:""}function yd(s){return`<div class="lt-note-wrap">
    <textarea class="lt-note-input" data-tune-scene-note rows="2" aria-label="Comment or cross-reference note"
      placeholder="Comment / cross-reference (e.g. use Title black hole here, keep at 65%…)">${le(s)}</textarea>
  </div>`}function bd(s,t,e=!1){if(!s.length)return'<p class="lt-feedback-look">No feedback gathered yet. Browse any scenes, pick a look or type a comment, and click <strong>+ Add to Feedback</strong> — everything you gather appears here so you can copy it all together.</p>';const a=s.filter(i=>t.has(i.key)).length,o=s.filter(i=>i.logged).length;return`
    <div class="lt-batch-toolbar">
      <div class="lt-chip-row">
        <button type="button" class="lt-chip" data-tune-batch-sel="new">Select new</button>
        <button type="button" class="lt-chip" data-tune-batch-sel="all">All</button>
        <button type="button" class="lt-chip" data-tune-batch-sel="none">Clear</button>
      </div>
      <span class="lt-batch-count">${a} selected</span>
    </div>
    <div class="lt-batch-list">
      ${s.map(i=>{const r=t.has(i.key),n=i.logged?"is-logged":"is-new",l=i.logged?"LOGGED":"NEW";return`<div class="lt-batch-row">
          <label class="lt-batch-check">
            <input type="checkbox" data-tune-batch-check="${le(i.key)}" ${r?"checked":""} />
            <span class="lt-batch-meta">
              <span class="lt-batch-title-row">
                <strong>${le(i.sceneLabel)}</strong>
                <span class="lt-batch-badge ${n}">${l}</span>
              </span>
              <span class="lt-batch-look">${le(i.lookLabel)}</span>
              ${i.note.trim()?`<span class="lt-batch-note">${le(i.note.trim())}</span>`:""}
            </span>
          </label>
          <span class="lt-batch-row-acts">
            ${i.canJump?`<button type="button" class="lt-mini-btn" data-tune-batch-jump="${le(i.key)}" title="Open this scene" aria-label="Open ${le(i.sceneLabel)}">↗</button>`:""}
            <button type="button" class="lt-mini-btn" data-tune-batch-del="${le(i.key)}" title="Remove" aria-label="Remove ${le(i.sceneLabel)}">×</button>
          </span>
        </div>`}).join("")}
    </div>
    <div class="lt-batch-actions">
      <button type="button" class="df-btn is-primary" data-tune-batch-copy="all-log">
        Copy All Feedback (${s.length})
      </button>
      <button type="button" class="df-btn" data-tune-batch-copy="log" ${a===0?"disabled":""}>
        Copy Selected (${a}) &amp; Mark Logged
      </button>
      <button type="button" class="df-btn" data-tune-batch-copy="keep" ${a===0?"disabled":""}>
        Copy Selected Only
      </button>
    </div>
    <div class="lt-batch-clear-row" role="group" aria-label="Clear saved feedback">
      <button type="button" class="df-btn is-danger" data-tune-batch-clear="logged" ${o===0?"disabled":""}>
        Clear Logged (${o})
      </button>
      <button type="button" class="df-btn is-danger" data-tune-batch-clear="selected" ${a===0?"disabled":""}>
        Clear Selected (${a})
      </button>
      ${e?`<button type="button" class="df-btn is-danger is-confirm" data-tune-batch-clear="confirm-all">Confirm Clear All (${s.length})?</button>
           <button type="button" class="df-btn" data-tune-batch-clear="cancel">Cancel</button>`:'<button type="button" class="df-btn is-danger" data-tune-batch-clear="all">Clear All</button>'}
    </div>
  `}function en(s,t,e,a){const o=ga[t],i=e[t];if(s==="minigame"&&t==="minigameView"){const n=Ft(a??"wave_shaper");if(i==="hybrid"&&n.hybrid)return`- **${o.label}:** ${n.hybrid.badge} · ${n.hybrid.name} (3D LIVE) (\`${i}\`)`;const l=n.choices.find(c=>c.key===i),h=l?l.key==="0"?"0 · Original Live Reticle":`${l.badge} · ${l.name} (${l.dimension})`:String(i);return`- **${o.label}:** ${h} (\`${i}\`)`}const r=o.options.find(n=>n.id===i);return`- **${o.label}:** ${r?.label??i} (\`${i}\`)`}function xd(s,t,e,a,o){const r=[`### Area: ${s?s.title:t.label}`,`- **Scene:** ${t.label} (${t.key})`,`- **Look:** ${e}`];for(const n of uo(t.id,a))r.push(en(t.id,n,a,t.activeMinigameId));for(const n of us(t.id,a)){const l=a[n.key];r.push(`- **${n.label}:** ${fo(n,l)}`)}return r.push(`- **Preview Warmth:** ${t.warmthPct}%`),o.trim()&&r.push(`- **Director Note:** ${o.trim()}`),r.join(`
`)}function wd(s){if(!s.length)return`# Instance-1419 · Visual Direction Feedback

_No entries selected._`;const t=["# Instance-1419 · Visual Direction Feedback",""];for(const{key:e,pick:a,area:o}of s){const i=a.sectionId??(e.startsWith("overseer_briefing")?"overseer_briefing":e.startsWith("dream_dialogue")?"dream_dialogue":e.startsWith("minigame")?"minigame":e),r=ht(i,a,i==="overseer_briefing"?e.replace("overseer_briefing_",""):void 0),n=i==="minigame"?a.specificSceneId?.replace(/^mg_/,"")??e.replace(/^minigame_/,""):null,l=a.sceneLabel??o?.title??e;t.push(`### ${o?o.title:l}`),a.sceneLabel&&a.sceneLabel!==o?.title?t.push(`- **Scene:** ${a.sceneLabel} (\`${e}\`)`):t.push(`- **Scene Key:** \`${e}\``),t.push(`- **Look:** ${a.lookLabel??"Custom"}`),a.basedOn&&t.push(`- **Based on:** ${a.basedOn}`);for(const h of uo(i,r))t.push(en(i,h,r,n));for(const h of us(i,r))t.push(`- **${h.label}:** ${fo(h,r[h.key])}`);typeof a.warmthPct=="number"&&t.push(`- **Preview Warmth:** ${a.warmthPct}%`),a.note?.trim()&&t.push(`- **Director Note:** ${a.note.trim()}`),t.push("")}return t.join(`
`).trimEnd()}const ra=[["looks","Looks"],["fine","Fine-tune"],["batch","Feedback"]],Sd=new Map(co.map(s=>[s.id,s.label]));class Md{constructor(t,e,a,o){this.root=t,this.store=e,this.ui=o,this.bridge=new ud(t,a,o?.parts.r.optics,o?.parts.minigameHost,o?.parts.wakeupCanvas),this.nav=o?new Jn(o):null;for(const[n,l]of Object.entries(this.picks))l.logged||this.batchSelected.add(n);const i=Vn(window.location.search),r=i&&this.nav?this.nav.jumpToScene(i.sceneId):void 0;r&&(this.lastSceneId=r.id),this.ctx=Oi(t,e.getState()),this.cfg=this.pickedLook(),this.applyPendingUrlView(),this.view=this.reviewViews()[0][0],this.customBase=this.picks[this.ctx.key]?.basedOn,this.trigger.type="button",this.trigger.className="lt-pill",this.trigger.setAttribute("aria-controls","live-tune-panel"),this.trigger.title="Open Scene Tuner (Shift+T)",this.trigger.onclick=()=>this.setOpen(!0,!0),this.panel.id="live-tune-panel",this.panel.className="lt-panel",this.panel.setAttribute("aria-labelledby","live-tune-scene"),this.panel.addEventListener("keydown",n=>{(n.key==="Escape"||this.isShortcut(n))&&(n.preventDefault(),this.setOpen(!1,!0)),n.stopPropagation()}),this.trigger.addEventListener("keydown",n=>{this.isShortcut(n)||n.stopPropagation()}),document.body.append(this.trigger,this.panel),window.addEventListener("keydown",this.handleShortcut),this.timer=window.setInterval(()=>this.followScene(),160),this.syncPreview(),r?.transitionId&&this.bridge.playTransition(r.transitionId),this.render()}bridge;nav;trigger=document.createElement("button");panel=document.createElement("aside");picks=vl();batchSelected=new Set;timer;ctx;cfg;view="looks";open=!0;status="";custom=null;customBase;returnedFromAperture=!1;dockSide="auto";lastSceneId=null;lastActiveMgRef=null;pendingUrlView=new URLSearchParams(window.location.search).get("view");confirmClearAll=!1;clearAllTimer=null;isShortcut(t){return t.shiftKey&&t.key.toLowerCase()==="t"&&!t.repeat}handleShortcut=t=>{!this.isShortcut(t)||t.target instanceof HTMLElement&&t.target.closest('input, textarea, select, [contenteditable="true"]')||(t.preventDefault(),this.setOpen(!this.open,!0))};autoDockSide(){return window.innerWidth>=1050&&window.innerHeight>=580&&(this.ctx.id==="intake"||this.ctx.id==="dream_dialogue"||this.ctx.id==="overseer_briefing")?"right":"left"}effectiveDockSide(){return this.dockSide==="auto"?this.autoDockSide():this.dockSide}pickedLook(){return ht(this.ctx.id,this.picks[this.ctx.key]??this.picks[this.ctx.id],this.ctx.briefingPhase)}pickedAreas(){const t=Object.keys(this.picks),e=new Set;for(const a of t){const o=this.picks[a]?.sceneTypeId??Da(a);o&&e.add(o)}return e}pickedScenes(t){const e=new Set,a=ms(t);for(const[o,i]of Object.entries(this.picks)){if(i.specificSceneId&&a.some(n=>n.id===i.specificSceneId)){e.add(i.specificSceneId);continue}const r=a.find(n=>jn(o,n));r&&e.add(r.id)}return e}unloggedCount(){return Object.values(this.picks).filter(t=>!t.logged).length}totalSavedCount(){return Object.keys(this.picks).length}feedbackTabLabel(){const t=this.unloggedCount(),e=this.totalSavedCount();return t>0?`Feedback (${t})`:e>0?`Feedback (${e})`:"Feedback"}pickButtonLabel(){return this.picks[this.ctx.key]?this.sameLook(this.pickedLook(),this.cfg)?"✓ In Feedback":"Update Feedback":"+ Add to Feedback"}copyAllButtonLabel(){const t=this.unloggedCount(),e=this.totalSavedCount();return t>0?`Copy All (${t})`:`Copy All (${e})`}syncFooterAndTabCounters(){const t=this.panel.querySelector('[data-tune-view="batch"]');t&&(t.textContent=this.feedbackTabLabel());const e=this.panel.querySelector("[data-tune-pick]");e&&(e.textContent=this.pickButtonLabel(),e.classList.toggle("is-primary",!this.picks[this.ctx.key]));const a=this.panel.querySelector("[data-tune-copy-all]"),o=this.totalSavedCount(),i=this.unloggedCount();if(a)a.hidden=o===0,a.textContent=this.copyAllButtonLabel(),a.classList.toggle("is-primary",i>0);else if(o>0&&this.view!=="batch"){const r=this.panel.querySelector(".lt-foot-actions");if(r){const n=document.createElement("button");n.type="button",n.className=i>0?"df-btn is-primary":"df-btn",n.dataset.tuneCopyAll="",n.dataset.tuneFocus="copy-all",n.textContent=this.copyAllButtonLabel(),n.addEventListener("click",()=>void this.copyAllFeedback(!0));const l=r.querySelector("[data-tune-copy-area]");l?(l.textContent="Copy 1",r.insertBefore(n,l)):r.append(n)}}}clearAllConfirmReset(){this.confirmClearAll=!1,this.clearAllTimer!==null&&(window.clearTimeout(this.clearAllTimer),this.clearAllTimer=null)}applyPendingUrlView(){const t=this.pendingUrlView;if(t)if(this.ctx.id==="minigame"){if(t==="hybrid"){const e=Ft(this.ctx.activeMinigameId??"wave_shaper");e.hybrid&&(this.cfg=ht("minigame",{minigameView:"hybrid",minigameShell:e.hybrid.recommendedShell??"fullbleed"}))}this.pendingUrlView=null}else this.ctx.id==="sibling_comms"&&(Xo.some(e=>e.id===t)&&(this.cfg=ht("sibling_comms",{siblingOverlay:t})),this.pendingUrlView=null)}followScene(){const t=Oi(this.root,this.store.getState()),e=t.key!==this.ctx.key||t.label!==this.ctx.label,a=t.warmthPct!==this.ctx.warmthPct,o=this.ui?.parts.minigameHost.getActiveMinigame()??null,i=o!==this.lastActiveMgRef;this.lastActiveMgRef=o,this.ctx=t,e&&(this.cfg=this.pickedLook(),this.applyPendingUrlView(),this.view=this.reviewViews()[0][0],this.custom=null,this.customBase=this.picks[t.key]?.basedOn,this.status="",this.clearAllConfirmReset(),this.render()),(e||a||i||this.ctx.id==="minigame"&&this.cfg.minigameView==="hybrid"&&this.cfg.minigameShell!=="fullbleed")&&this.syncPreview()}jumpToScene(t){if(!this.nav)return;const e=this.nav.jumpToScene(t);e&&(this.lastSceneId=e.id,window.history.replaceState(null,"",Nn(e.typeId,e.id)),this.open=!0,this.clearAllConfirmReset(),this.followScene(),e.transitionId&&this.bridge.playTransition(e.transitionId),this.render())}jumpToArea(t){const e=ms(t)[0];e&&this.jumpToScene(e.id)}toggle(t){this.setOpen(t!==void 0?t:!this.open,!0)}setOpen(t,e){this.followScene(),this.open=t,this.syncPreview(),this.render(),e&&(t?this.panel.querySelector("[data-tune-view]")?.focus():this.trigger.focus())}syncPreview(){this.bridge.sync(this.ctx,this.cfg)}sameLook(t,e){return $t[this.ctx.id].fields.every(a=>t[a]===e[a])}curatedLooks(){if(this.ctx.id==="overseer_briefing")return mo(this.ctx.briefingPhase).map((t,e)=>({id:String(e),label:t.label,cfg:ht(this.ctx.id,{overseerProposal:t.id},this.ctx.briefingPhase)}));if(this.ctx.id==="minigame"){const t=Ft(this.ctx.activeMinigameId??"wave_shaper"),e=t.choices.map(a=>{const o={minigameView:a.key};return a.key==="0"?o.minigameShell="fullbleed":a.key==="a"&&(o.minigameShell=a.recommendedShell??"telemetry_arc"),{id:a.key,label:a.key==="0"?"0 · Original Live Reticle":`${a.badge} · ${a.name}`,cfg:ht(this.ctx.id,o,this.ctx.briefingPhase)}});return t.hybrid&&e.splice(1,0,{id:"hybrid",label:`${t.hybrid.badge} · ${t.hybrid.name}`,cfg:ht(this.ctx.id,{minigameView:"hybrid",minigameShell:t.hybrid.recommendedShell??"fullbleed"},this.ctx.briefingPhase)}),e}return[{label:"0 · Original",values:{}},...$t[this.ctx.id].looks].map(({label:t,values:e},a)=>({id:String(a),label:t,cfg:ht(this.ctx.id,e,this.ctx.briefingPhase)}))}currentLook(){return this.curatedLooks().find(({cfg:t})=>this.sameLook(t,this.cfg))??{id:"custom",label:"Custom",cfg:this.cfg}}setLook(t,e=!0){this.cfg=t,this.currentLook().id==="custom"&&(this.custom=t),this.picks[this.ctx.key]&&(this.picks[this.ctx.key]=this.buildSavedPick(),this.batchSelected.add(this.ctx.key),Nt(this.picks)),this.status="",this.syncPreview(),e?this.render():this.syncFooterAndTabCounters()}buildSavedPick(t){const e=this.currentLook(),a=this.picks[this.ctx.key],o=e.id==="custom"?this.customBase??a?.basedOn:void 0,i=t!==void 0?t:a?.note??"",r=qi(this.ctx,this.store.getState().shift,this.lastSceneId);return{...bl(this.ctx.id,this.cfg),basedOn:o,lookLabel:e.label,sceneLabel:this.ctx.label,sectionId:this.ctx.id,sceneTypeId:r?.typeId??Ua(this.ctx.id),specificSceneId:r?.id,warmthPct:this.ctx.warmthPct,note:i,logged:!1,updatedAt:new Date().toISOString()}}pickCurrentLook(){const t=this.currentLook();this.picks[this.ctx.key]=this.buildSavedPick(),this.batchSelected.add(this.ctx.key),Nt(this.picks);const e=this.totalSavedCount();this.status=`${t.label} added (${e} scene${e===1?"":"s"} gathered).`,this.render()}clearCurrentFeedback(){this.picks[this.ctx.key]&&(delete this.picks[this.ctx.key],this.batchSelected.delete(this.ctx.key),Nt(this.picks),this.custom=null,this.customBase=void 0,this.cfg=ht(this.ctx.id,{},this.ctx.briefingPhase),this.status="Cleared this scene.",this.syncPreview(),this.render())}renderLooks(){const t=this.currentLook().id,e=this.curatedLooks(),a=this.custom??(t==="custom"?this.cfg:null);return a&&e.push({id:"custom",label:"Custom",cfg:a}),`<div class="lt-looks" role="group" aria-label="Preview a look">
      ${e.map(({id:o,label:i,cfg:r})=>`<button type="button" class="lt-look"
        data-tune-look="${o}" data-tune-focus="look-${o}" aria-pressed="${t===o}">
        ${le(i)}${this.picks[this.ctx.key]&&this.sameLook(r,this.pickedLook())?"<small>Saved</small>":""}
      </button>`).join("")}
    </div>`}renderField(t){const e=$t[this.ctx.id].fields.length===1,a=yr()[t],o=Ui(t,this.cfg,this.ctx.briefingPhase,this.ctx.activeMinigameId);return`<label class="lt-field"><span>${le(ga[t].label)}</span>
      <select class="lt-select" data-tune-field="${t}" data-tune-focus="field-${t}">
        ${o.map(({id:i,label:r})=>`<option value="${i}" ${this.cfg[t]===i?"selected":""}>
          ${le(e&&i===a&&t!=="titleStyle"&&t!=="overseerProposal"?"0 · Original":r)}
        </option>`).join("")}
      </select>
    </label>`}fineFields(){const t=Gi(this.ctx.id);return uo(this.ctx.id,this.cfg).filter(e=>!t.includes(e))}reviewViews(){return this.ctx.id==="opening"||!$t[this.ctx.id].fields.length?[ra[0],ra[2]]:this.fineFields().length>0||us(this.ctx.id,this.cfg).length>0?ra:[ra[0],ra[2]]}renderLookControls(){if(this.ctx.id==="opening")return'<p class="lt-feedback-look">Locked to <strong>0 · Original</strong> (approved). Add a note below only if you want to reopen it.</p>';if(!$t[this.ctx.id].fields.length)return'<p class="lt-feedback-look">No alternate presets for this scene yet. Add a note below to log feedback or cross-reference another area.</p>';const t=Gi(this.ctx.id).map(l=>this.renderField(l)).join(""),e=this.ctx.id==="overseer_briefing"&&this.ctx.briefingPhase==="anim_aperture"?"▶ Preview Transition → Title":this.ctx.id==="overseer_briefing"&&this.ctx.briefingPhase==="anim_epochs"?"▶ Replay Count (0 → 41,802)":this.ctx.id==="overseer_briefing"&&this.ctx.briefingPhase==="anim_shell"?"▶ Replay Copy Reveal":"Replay transition",a=xl(this.ctx.id,this.cfg,this.ctx.briefingPhase)?`<button type="button" class="df-btn" data-tune-replay>${e}</button>`:"",o=this.ctx.id==="title"&&this.returnedFromAperture?'<button type="button" class="df-btn" data-tune-back-aperture>↺ Return to 05 Aperture</button>':"",i=$t[this.ctx.id].fields.length>1||this.ctx.id==="overseer_briefing"||this.ctx.id==="minigame",r=this.ctx.id==="overseer_briefing"?`<p class="lt-proposal-desc">${le(xi(this.cfg.overseerProposal,this.ctx.briefingPhase).desc)}</p>`:this.ctx.id==="sibling_comms"?`<p class="lt-proposal-desc">${le(Xo.find(l=>l.id===this.cfg.siblingOverlay)?.desc??"")}</p>`:this.ctx.id==="minigame"?`<p class="lt-proposal-desc">${le(this.cfg.minigameView==="hybrid"?Ft(this.ctx.activeMinigameId??"wave_shaper").hybrid?.summary??"":Ft(this.ctx.activeMinigameId??"wave_shaper").choices.find(l=>l.key===this.cfg.minigameView)?.summary??"")}</p>`:"",n=this.fineFields().length===0?hr(us(this.ctx.id,this.cfg),this.cfg):"";return t+r+a+o+(i?this.renderLooks():"")+n}renderFields(){const t=this.currentLook(),e=t.id==="custom"&&this.customBase?"Custom from "+this.customBase:t.label,a=this.fineFields().map(i=>this.renderField(i)).join(""),o=hr(us(this.ctx.id,this.cfg),this.cfg);return`<p class="lt-feedback-look">${le(e)}</p>${a}${o}`}buildBatchItems(){const t=Object.entries(this.picks);return t.sort(([e,a],[o,i])=>{const r=a.sceneTypeId??Da(e),n=i.sceneTypeId??Da(o),l=wt.find(c=>c.id===r)?.order??99,h=wt.find(c=>c.id===n)?.order??99;return l!==h?l-h:(a.updatedAt??"").localeCompare(i.updatedAt??"")}),t.map(([e,a])=>({key:e,sceneLabel:a.sceneLabel??e,lookLabel:a.lookLabel??"Custom",note:a.note??"",logged:!!a.logged,canJump:!!(this.nav&&(a.specificSceneId&&jo(a.specificSceneId)||Yo(e)))}))}resolveSkyTargets(t){const a=Ho.shifts.find(o=>o.shift===t)?.targetAnomalies??[];return a.length?a.map(o=>({id:o,label:Sd.get(o)??o})):co.map(o=>({id:o.id,label:o.label}))}render(){if(this.trigger.hidden=this.open,this.trigger.setAttribute("aria-expanded",String(this.open)),this.trigger.textContent=`Tune ${this.ctx.label}`,this.panel.hidden=!this.open,this.panel.dataset.scene=this.ctx.id,this.dockSide==="auto"?delete this.panel.dataset.dock:this.panel.dataset.dock=this.dockSide,!this.open)return;const t=document.activeElement,e=this.panel.contains(t)?t?.dataset.tuneFocus:void 0,a=this.reviewViews();a.some(([y])=>y===this.view)||(this.view=a[0][0]);const o=this.store.getState(),i=qi(this.ctx,o.shift,this.lastSceneId),r=i?.typeId??Ua(this.ctx.id),n=ms(r),l=i?.id??n[0]?.id??"",h=this.unloggedCount(),c=this.totalSavedCount(),d=this.ctx.id==="dream_hub"&&this.cfg.dreamBiome!=="original_2d",p=this.ctx.id==="intake"?"phantom_upload_witness":o.activeDreamPersonaId||"phantom_spouse",f=o.prunedPersonas.includes(p),m=this.picks[this.ctx.key]?.note??"",u=!!this.picks[this.ctx.key],g=this.view==="batch"?this.buildBatchItems():[],v=r==="sky"?this.resolveSkyTargets(o.shift):[],b=this.status||(this.view!=="batch"&&c>0?`${c} scene${c===1?"":"s"} gathered · open Feedback tab to review`:"");this.panel.innerHTML=`
      <header class="lt-head">
        <div>
          <div class="lt-head-eyebrow">Scene Tuner</div>
          <h2 class="lt-head-title" id="live-tune-scene">${le(this.ctx.label)}</h2>
        </div>
        <div class="lt-head-actions">
          <button type="button" class="lt-icon-btn" data-tune-dock-flip data-tune-focus="dock-flip"
            title="Move sidebar to other side" aria-label="Move sidebar to other side">⇄</button>
          <button type="button" class="df-btn" data-tune-close data-tune-focus="close">${d?"Back to rooms":"Hide"}</button>
        </div>
      </header>
      ${this.nav?gd({activeTypeId:r,activeSceneId:l,scenes:n,pickedAreas:this.pickedAreas(),pickedScenes:this.pickedScenes(r)}):""}
      ${this.nav&&this.view!=="batch"?vd({areaId:r,ctx:this.ctx,skyTargets:v,activePruned:f}):""}
      <nav class="lt-nav" aria-label="Scene tuning">
        ${a.map(([y,x])=>{const w=y==="batch"?this.feedbackTabLabel():x;return`<button type="button" class="df-btn" data-tune-view="${y}"
            data-tune-focus="view-${y}" aria-pressed="${this.view===y}">${le(w)}</button>`}).join("")}
      </nav>
      <div class="lt-body">
        ${this.view==="looks"?this.renderLookControls():this.view==="fine"?this.renderFields():bd(g,this.batchSelected,this.confirmClearAll)}
      </div>
      ${this.view!=="batch"?yd(m):""}
      <footer class="lt-foot">
        ${this.view!=="batch"?`<div class="lt-foot-actions">
          <button type="button" class="df-btn ${u?"":"is-primary"}" data-tune-pick data-tune-focus="pick">${le(this.pickButtonLabel())}</button>
          ${c>0?`<button type="button" class="df-btn ${h>0?"is-primary":""}" data-tune-copy-all data-tune-focus="copy-all">${le(this.copyAllButtonLabel())}</button>`:""}
          <button type="button" class="df-btn" data-tune-copy-area data-tune-focus="copy-area">${c>0?"Copy 1":"Copy This"}</button>
          ${u?'<button type="button" class="df-btn is-danger" data-tune-clear-current data-tune-focus="clear-current">Clear</button>':""}
        </div>`:""}
        ${b?`<span class="lt-status ${this.status?"":"is-hint"}" role="status">${le(b)}</span>`:""}
      </footer>`,this.bindPanelEvents(r,l,p,f),this.view==="batch"&&this.bindBatchEvents(),e&&this.panel.querySelector(`[data-tune-focus="${e}"]`)?.focus({preventScroll:!0})}bindPanelEvents(t,e,a,o){this.panel.querySelector("[data-tune-close]").onclick=()=>this.setOpen(!1,!0),this.panel.querySelector("[data-tune-dock-flip]")?.addEventListener("click",()=>{const h=this.effectiveDockSide()==="right"?"left":"right";this.dockSide=h===this.autoDockSide()?"auto":h,this.render()}),this.panel.querySelector("[data-tune-pick]")?.addEventListener("click",()=>this.pickCurrentLook()),this.panel.querySelector("[data-tune-copy-all]")?.addEventListener("click",()=>void this.copyAllFeedback(!0)),this.panel.querySelector("[data-tune-copy-area]")?.addEventListener("click",()=>void this.copyAreaConfig()),this.panel.querySelector("[data-tune-clear-current]")?.addEventListener("click",()=>this.clearCurrentFeedback()),this.panel.querySelector("[data-tune-replay]")?.addEventListener("click",()=>{if(this.ctx.id==="overseer_briefing"&&this.ctx.briefingPhase==="anim_aperture"){this.status="Opening iris → Title…";const h=this.panel.querySelector(".lt-status");h&&(h.textContent=this.status),this.bridge.previewApertureToTitle(this.cfg.overseerProposal,()=>{this.returnedFromAperture=!0,this.jumpToScene("title")});return}this.bridge.replayAnimation(this.ctx,this.cfg)}),this.panel.querySelector("[data-tune-back-aperture]")?.addEventListener("click",()=>{this.returnedFromAperture=!1,this.jumpToScene("overseer_aperture")});const i=this.panel.querySelector("[data-tune-scene-note]");i?.addEventListener("input",()=>{this.picks[this.ctx.key]=this.buildSavedPick(i.value),this.batchSelected.add(this.ctx.key),Nt(this.picks),this.syncFooterAndTabCounters();const h=this.panel.querySelector(".lt-foot");let c=this.panel.querySelector(".lt-status");if(!c&&h&&(c=document.createElement("span"),c.className="lt-status",c.setAttribute("role","status"),h.append(c)),c){c.classList.remove("is-hint");const d=this.totalSavedCount();c.textContent=`Saved to Feedback (${d} scene${d===1?"":"s"})`}}),this.panel.querySelector("[data-tune-type]")?.addEventListener("change",h=>{this.jumpToArea(h.currentTarget.value)}),this.panel.querySelectorAll("[data-tune-type-step]").forEach(h=>{h.onclick=()=>{const c=Math.max(0,wt.findIndex(f=>f.id===t)),d=Number(h.dataset.tuneTypeStep??"0"),p=(c+d+wt.length)%wt.length;this.jumpToArea(wt[p].id)}}),this.panel.querySelector("[data-tune-scene]")?.addEventListener("change",h=>{this.jumpToScene(h.currentTarget.value)}),this.panel.querySelectorAll("[data-tune-scene-step]").forEach(h=>{h.onclick=()=>{const c=ms(t);if(!c.length)return;const d=Math.max(0,c.findIndex(m=>m.id===e)),p=Number(h.dataset.tuneSceneStep??"0"),f=(d+p+c.length)%c.length;this.jumpToScene(c[f].id)}}),this.panel.querySelector("[data-tune-sky-target]")?.addEventListener("change",h=>{const c=h.currentTarget.value;c&&this.nav?.slewToSkyTarget(c)}),this.panel.querySelector("[data-tune-pruned]")?.addEventListener("click",()=>{this.nav?.setDreamPersona(a,!o),this.followScene(),this.render()}),this.panel.querySelectorAll("[data-tune-transition]").forEach(h=>{h.onclick=()=>{const c=h.dataset.tuneTransition;c!=="original"&&this.bridge.playTransition(c)}});const r=this.panel.querySelector("[data-tune-warmth]"),n=this.panel.querySelector("[data-tune-warmth-out]");r?.addEventListener("input",()=>{const h=Number(r.value);this.nav?.setWarmth(h),this.ctx={...this.ctx,warmthPct:h},n&&(n.textContent=`${h}%`),this.syncPreview()}),this.panel.querySelectorAll("[data-tune-warmth-chip]").forEach(h=>{h.onclick=()=>{const c=Number(h.dataset.tuneWarmthChip??"84");this.nav?.setWarmth(c),this.ctx={...this.ctx,warmthPct:c},this.syncPreview(),this.render()}}),this.panel.querySelectorAll("[data-tune-view]").forEach(h=>{h.onclick=()=>{this.view=h.dataset.tuneView,this.status="",this.clearAllConfirmReset(),this.render()}});const l=this.curatedLooks();this.panel.querySelectorAll("[data-tune-look]").forEach(h=>{h.onclick=()=>{const c=h.dataset.tuneLook;if(c==="custom"){this.setLook(this.custom??this.cfg);return}const d=l.find(p=>p.id===c);d&&this.setLook(d.cfg)}}),this.panel.querySelectorAll("[data-tune-field]").forEach(h=>{h.onchange=()=>{const c=h.dataset.tuneField,d=Ui(c,this.cfg,this.ctx.briefingPhase,this.ctx.activeMinigameId).find(({id:m})=>String(m)===h.value);if(!d)return;const p=this.currentLook();p.id!=="custom"&&(this.customBase=p.label);const f={...this.cfg,[c]:d.id};if(this.ctx.id==="minigame"&&c==="minigameView"){if(d.id==="0")f.minigameShell="fullbleed";else if(d.id==="hybrid"){const m=Ft(this.ctx.activeMinigameId??"wave_shaper");f.minigameShell=m.hybrid?.recommendedShell??"fullbleed"}else if(d.id==="a"){const m=Ft(this.ctx.activeMinigameId??"wave_shaper");f.minigameShell=m.choices[1].recommendedShell??"telemetry_arc"}}this.setLook(ht(this.ctx.id,f,this.ctx.briefingPhase))}}),this.panel.querySelectorAll("[data-tune-fine]").forEach(h=>{h.addEventListener("input",()=>{const c=h.dataset.tuneFine,d=ht(this.ctx.id,{...this.cfg,[c]:Number(h.value)},this.ctx.briefingPhase),p=us(this.ctx.id,d).find(m=>m.key===c),f=this.panel.querySelector(`[data-tune-fine-out="${c}"]`);p&&f&&(f.textContent=fo(p,d[c])),this.setLook(d,!1)})}),this.panel.querySelectorAll("[data-tune-toggle]").forEach(h=>{h.onclick=()=>{const c=h.dataset.tuneToggle;this.setLook(ht(this.ctx.id,{...this.cfg,[c]:!this.cfg[c]}))}})}bindBatchEvents(){this.panel.querySelectorAll("[data-tune-batch-check]").forEach(t=>{t.onchange=()=>{const e=t.dataset.tuneBatchCheck;t.checked?this.batchSelected.add(e):this.batchSelected.delete(e),this.render()}}),this.panel.querySelectorAll("[data-tune-batch-sel]").forEach(t=>{t.onclick=()=>{const e=t.dataset.tuneBatchSel;this.batchSelected.clear(),e==="all"?Object.keys(this.picks).forEach(a=>this.batchSelected.add(a)):e==="new"&&Object.entries(this.picks).forEach(([a,o])=>{o.logged||this.batchSelected.add(a)}),this.render()}}),this.panel.querySelectorAll("[data-tune-batch-jump]").forEach(t=>{t.onclick=()=>{const e=t.dataset.tuneBatchJump,a=this.picks[e],o=a?.specificSceneId&&jo(a.specificSceneId)?a.specificSceneId:Yo(e);o&&this.jumpToScene(o)}}),this.panel.querySelectorAll("[data-tune-batch-del]").forEach(t=>{t.onclick=()=>{const e=t.dataset.tuneBatchDel;delete this.picks[e],this.batchSelected.delete(e),Nt(this.picks),this.render()}}),this.panel.querySelectorAll("[data-tune-batch-copy]").forEach(t=>{t.onclick=()=>{const e=t.dataset.tuneBatchCopy;if(e==="all-log"){this.copyAllFeedback(!0,!0);return}this.copySelectedBatch(e==="log")}}),this.panel.querySelectorAll("[data-tune-batch-clear]").forEach(t=>{t.onclick=()=>{const e=t.dataset.tuneBatchClear;if(e==="logged"){let a=0;for(const o of Object.keys(this.picks))this.picks[o]?.logged&&(delete this.picks[o],this.batchSelected.delete(o),a++);Nt(this.picks),this.status=`Cleared ${a} logged.`,this.render();return}if(e==="selected"){let a=0;for(const o of[...this.batchSelected])this.picks[o]&&(delete this.picks[o],a++),this.batchSelected.delete(o);Nt(this.picks),this.status=`Cleared ${a} selected.`,this.render();return}if(e==="all"){this.clearAllConfirmReset(),this.confirmClearAll=!0,this.clearAllTimer=window.setTimeout(()=>{this.confirmClearAll=!1,this.clearAllTimer=null,this.render()},4e3),this.render();return}if(e==="cancel"){this.clearAllConfirmReset(),this.render();return}if(e==="confirm-all"){this.clearAllConfirmReset(),yl();for(const a of Object.keys(this.picks))delete this.picks[a];this.batchSelected.clear(),this.custom=null,this.customBase=void 0,this.cfg=ht(this.ctx.id,{},this.ctx.briefingPhase),this.syncPreview(),this.status="All feedback cleared.",this.render()}}})}async copyText(t,e){try{return await navigator.clipboard.writeText(t),this.status=e,this.render(),!0}catch{const a=document.createElement("textarea");a.className="df-textarea",a.readOnly=!0,a.setAttribute("aria-label","Config text"),a.value=t,this.panel.querySelector(".lt-body")?.append(a),a.select(),this.status="Select and copy below";const o=this.panel.querySelector(".lt-status");return o&&(o.textContent=this.status),!1}}async copyAreaConfig(){const t=Ua(this.ctx.id),e=wt.find(r=>r.id===t),a=this.picks[this.ctx.key]?.note??"",o=xd(e,this.ctx,this.currentLook().label,this.cfg,a);await this.copyText(o,"Config copied!")&&this.picks[this.ctx.key]&&(this.picks[this.ctx.key].logged=!0,this.batchSelected.delete(this.ctx.key),Nt(this.picks),this.render())}async copyAllFeedback(t,e=!1){const a=this.buildBatchItems(),o=a.filter(r=>!r.logged).map(r=>r.key),i=e||o.length===0?a.map(r=>r.key):o;i.length&&await this.copyKeys(i,t)}async copySelectedBatch(t){const e=this.buildBatchItems().map(a=>a.key).filter(a=>this.batchSelected.has(a)&&this.picks[a]);e.length&&await this.copyKeys(e,t)}async copyKeys(t,e){const a=t.map(r=>{const n=this.picks[r]?.sceneTypeId??Da(r);return{key:r,pick:this.picks[r],area:wt.find(l=>l.id===n)}}),o=wd(a);if(e){for(const r of t)this.picks[r].logged=!0,this.batchSelected.delete(r);Nt(this.picks)}const i=`${t.length} scene${t.length===1?"":"s"}`;await this.copyText(o,e?`Copied ${i} & marked logged!`:`Copied ${i}!`)}dispose(){this.clearAllConfirmReset(),window.clearInterval(this.timer),window.removeEventListener("keydown",this.handleShortcut),this.bridge.dispose(),this.trigger.remove(),this.panel.remove()}}function Td(s,t,e,a){return new Md(s,t,e,a)}export{Md as LiveGameTuner,Td as mountLiveGameTuner};
