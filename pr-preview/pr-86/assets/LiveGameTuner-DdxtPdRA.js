import{c as jr,p as $i,s as li,a as Oo,r as ci,m as Yr,b as Xr,d as Zr,e as Kr,F as Qr}from"./index-Bc8vPPka.js";import{b as Jr,a as en,c as tn,d as sn}from"./feedbackExporter-BVQbY2de.js";import{n as Lt,l as Re,F as qe,g as L,q as qt,r as as,H as Ht,J as Gt,m as os,M as N,u as Ie,P as H,a as $e,s as ks,o as Ce,z as Wo,K as an,G as O,f as ie,U as ht,X as ve,Y as Oe,Z as on,e as K,D as Fi,R as qi,c as Ho,L as xt,d as Bi,C as Qe,k as We,_ as Vt,$ as gs,V as ot,a0 as Ye,W as Da,a1 as rn,A as Ra,a2 as Go,a3 as Jt,S as Bt,h as $a,a4 as nn,a5 as ln,a6 as it,a7 as Be,a8 as j,a9 as Q,aa as ys,ab as Et,ac as je,x as Oi,I as bo,ad as cn,B as dn,ae as Fa,E as xo,b as hn,v as _a,N as pn,af as Vo,ag as No,ah as wo,ai as mn,O as Wi,aj as un,ak as fn,al as di,am as ya,an as vn,ao as gn,ap as yn,aq as hi,i as ba,ar as bn,as as Hi,at as xn,au as wn,p as So,av as Sn,aw as kn,y as Gi}from"./three-BGRw47GW.js";import{m as Uo,R as Mn,a as Pn}from"./RoundedBoxGeometry-pf1MGK8t.js";import"./inkjs-e9SinVU-.js";const Vi=[{id:"zeiss",label:"✦ Zeiss Optical Glass",shortDesc:"Anamorphic highlight flare, filmic clarity & subtle optical micro-grain."},{id:"cyanotype",label:"✦ Prussian Cyanotype",shortDesc:"Real-time GPU Sobel ink blueprint lines over textured Prussian drafting paper."},{id:"infrared",label:"✦ JWST Thermal IR",shortDesc:"Spitzer/Webb blackbody false-color colormap: indigo, crimson, solar gold & pearl."},{id:"prism_chromatic",label:"✦ 6-Band Cauchy Prism",shortDesc:"Physical 6-wavelength radial dispersion splitting starlight across every facet."},{id:"oneiric_dream",label:"✦ Oneiric Dream Haze",shortDesc:"Breathing organic silk drift & amethyst-gold dream aura bridging optics and sleep."},{id:"chagall_gouache",label:"✦ Chagall Cobalt Gouache",shortDesc:"Velvet ultramarine impasto brushstrokes & luminous cadmium-gold starlight echoing the dream paintings."},{id:"spice_mirage",label:"✦ Desert Spice Mirage",shortDesc:"Warm amber thermal convection heat-shimmer, velvety sandstone bronze grading & sparkling suspended spice motes."}],Ni=[{id:"fullbleed",badge:"L0",label:"Full-Bleed Zeiss",shortDesc:"Current borderless sky-first reticle with floating top/bottom whisper HUD."},{id:"brass_ocular",badge:"L2",label:"Brass Ocular Eyepiece",shortDesc:"Circular machined 180-tick refractor eyepiece framing the live optics with illuminated perimeter pass-lock arc."},{id:"blueprint_plate",badge:"L3",label:"Darkroom Plate Grid",shortDesc:"Palomar glass photographic plate border with astrometric RA/Dec rulers, vernier ticks & corner film notches."},{id:"telemetry_arc",badge:"L5",label:"Curved Telemetry Arc",shortDesc:"Twin curved brass-and-cyan cockpit arcs flanking the live viewport with Warmth/Clarity on left and Pass Lock on right."},{id:"polar_radar",badge:"L12",label:"Polar Astrometric Radar",shortDesc:"Slow-sweeping amber-and-teal radial azimuth phase scanner with 12 bearing callouts and pulsing harmonic echoes."},{id:"synesthesia_ring",badge:"L13",label:"Synesthetic Aurora Ring",shortDesc:"Living 72-bar harmonic spectrum & dream-aurora crown breathing around live optics and crystallizing at lock."},{id:"monolith_slit",badge:"L14",label:"Monolith Basalt Aperture",shortDesc:"Brutalist dark basalt proscenium pillars with glowing bronze solar calibration slits & drifting amber spice motes."}];function Xe(t,e,s,a,o,i,r,n,c){return{id:t,code:e,title:s,group:a,...c?{hybrid:c}:{},choices:[{key:"0",badge:"0",dimension:"2D LIVE",name:"Original · Live Full-Bleed Reticle",summary:"Current playable Instance-1419 optical instrument layout.",recommendedShell:"fullbleed"},{key:"a",badge:"A",dimension:"2D LAYOUT",name:o.name,summary:o.summary,recommendedShell:o.shell},{key:"b",badge:"B",dimension:"3D WEBGL",name:i.name,summary:i.summary},{key:"c",badge:"C",dimension:"3D WEBGL",name:r.name,summary:r.summary},{key:"d",badge:"D",dimension:"2D LAB",name:n.name,summary:n.summary}]}}const Vs=[{id:"wave_shaper",code:"WAV-01",title:"Carina Wave Tuner",group:"wave_spectrum",choices:[{key:"0",badge:"0",dimension:"2D LIVE",name:"Original · Live Full-Bleed Reticle",summary:"Current playable Instance-1419 optical instrument layout.",recommendedShell:"fullbleed"}],vaultConcepts:[{key:"c",badge:"C",dimension:"3D WEBGL",name:"3D Fourier Spectral Mountain Waterfall",summary:"Sculpted 3D frequency-ridge terrain hovering over a calibrated brass compass ring, locking peaks into crisp ridges."},{key:"d",badge:"D",dimension:"2D LAB",name:"2D Chladni Harmonic Nodal Plate",summary:"Acoustic Chladni sand-on-obsidian nodal plate crystallizing into symmetrical star geometry as frequency & phase lock."}]},{id:"light_dispersion",code:"DSP-05",title:"Chromatic Light Disperser",group:"wave_spectrum",choices:[{key:"0",badge:"0",dimension:"2D LIVE",name:"Original · Live Full-Bleed Reticle",summary:"Current playable Instance-1419 optical instrument layout.",recommendedShell:"fullbleed"}]},Xe("spectral_prism","PRM-09","Spectral Prism Mixer","wave_spectrum",{name:"Fraunhofer Plate Comparator (Live Playable)",summary:"Live Spectral Mixer inside a backlit Palomar glass-plate grid with live element emission channels & z-shift Vernier.",shell:"blueprint_plate"},{name:"3D Ionized M57 Nebula Shell Slicer",summary:"Nested translucent 3D planetary nebula shells (O-III emerald, H-alpha ruby, S-II amber) glowing & shifting with redshift."},{name:"3D Helical Quantum Absorption Ribbon",summary:"Sculpted glowing 3D double-helix barcode ribbon with Fraunhofer rungs gliding into alignment over a wavelength scale."},{name:"2D Alchemy Polar Ring Spectroscope",summary:"Concentric circular jewel-ring spectroscope where each ionized element illuminates a calibrated brass orbital band."}),Xe("michelson_fringe","INT-18","Michelson Fringe Tuner","wave_spectrum",{name:"Interferometer Optical Bench (Live Playable)",summary:"Live Michelson Fringe game paired with a split dark-glass delay-arm schematic & live white-light coherence envelope.",shell:"telemetry_arc"},{name:"3D Michelson Laser Optical Table",summary:"Precision 3D dark-anodized optical bench with central beamsplitter cube, sliding brass micrometer mirrors & Haidinger screen."},{name:"3D Liquid-Mercury Ripple Interferometer",summary:"Dark reflective mercury basin with twin opposing wave emitters locking into stationary luminous caustic rings."},{name:"2D Copperplate Moiré Interference Plate",summary:"Fine engraved concentric Moiré rings sharpening out of turbulent phase noise into luminous white-light fringes."}),Xe("polarization_filter","POL-12","Cosmic Polarization Filter","wave_spectrum",{name:"Nicol Brass Polarimeter (Live Playable)",summary:"Live Polarization Filter framed inside a circular 180-tick brass ocular with live Malus cos²θ extinction gauge.",shell:"brass_ocular"},{name:"3D Crossed Calcite Crystal & E-Field Waves",summary:"Two coaxial birefringent analyzer rings sandwiching live 3D transverse light waves extinguishing glare orthogonally."},{name:"3D Magnetized Horsehead Dust Veil",summary:"Layered 3D magnetically aligned dust ribbons fading transparent under Malus law to reveal hidden stars behind."},{name:"2D Photoelastic Soap-Film Stress Map",summary:"Iridescent birefringent stress contours draining cleanly to velvet-black space when the crossed analyzer locks."}),Xe("lens_focus","LNS-04","Gravitational Lens Focus","gravity_orbits",{name:"Zeiss Brass Caliper Ocular (Live Playable)",summary:"Live Lens Focus nested inside a machined 180-tick brass telescope ocular with perimeter lock-progress illumination.",shell:"brass_ocular"},{name:"3D Spacetime Funnel & Live Einstein Arcs",summary:"Warped 3D gravitational well mesh surrounded by rotating caustic rings that un-warp galaxies into clean Einstein rings."},{name:"3D Coaxial Zeiss Glass Lens Barrels",summary:"Three physical concave/convex optical corrector lenses rotating & racking focus coaxially in 3D space."},{name:"2D Astrometric Caustic Iso-Contour Map",summary:"Cyanotype gravitational-shear vector field and critical-curve iso-contours converging onto the lensing seam."}),Xe("gravity_slingshot","ORB-07","Gravity Slingshot","gravity_orbits",{name:"Orbital Flight Console (Live Playable)",summary:"Live Slingshot paired with a split Apollo × Zeiss orbital mechanics console showing periapsis speed & ∆v curve.",shell:"telemetry_arc"},{name:"3D Warped Gravity-Well Funnel & Geodesic",summary:"Sculpted 3D Roche potential funnel plunging around twin stars as the golden ballistic ribbon whips through the gate."},{name:"3D Inclined M51 Spiral Galaxy Plane",summary:"Tilted luminous 3D spiral galaxy star-disk with dust clouds and a glowing 3D probe trajectory weaving above the plane."},{name:"2D Brass Astrolabe Orrery Plotter",summary:"Engraved sepia-and-gold celestial mechanics chart plotting Keplerian ellipses and Roche equipotentials."}),Xe("exoplanet_transit","TRN-08","Exoplanet Transit Lab","gravity_orbits",{name:"Dual-Pane Photometer Bench (Live Playable)",summary:"Live Exoplanet Transit paired with a dedicated dark-glass photometric ingress/egress telemetry console.",shell:"telemetry_arc"},{name:"3D Convective Host Star & Transiting Worlds",summary:"Turbulent limb-darkened 3D host star eclipsed by silhouetted orbiting worlds with a glowing 3D dip ribbon below."},{name:"3D Tilted Keplerian Orrery Transit Ring",summary:"Machined 3D brass-and-glass orbital rings tilting from top-down view into edge-on transit alignment."},{name:"2D Observatory Strip-Chart Drum",summary:"Warm archival paper-and-ink drum recorder plotting rhythmic starlight transit dips in gold and Prussian indigo."},{badge:"H",name:"Playable 3D Star + Photometer Bench",summary:"Merged B + A live playable version: 3D Convective Host Star & ringed transiting worlds synced 1:1 with the playable Dual-Pane Photometer Bench & Curved Telemetry Arc.",recommendedShell:"telemetry_arc"}),Xe("binary_mass_scale","BIN-14","Binary Star Mass Scale","gravity_orbits",{name:"3D Gimballed Ephemeris Bay (Live Playable)",summary:"Live Binary Mass Scale mounted inside a subtle perspective-tilted Zeiss gimbal ring reacting to orbital balance.",shell:"synesthesia_ring"},{name:"3D Roche-Lobe Binary Accretion Dance",summary:"Amber giant & blue-white compact companion orbiting a visible brass barycenter inside a figure-8 Roche plasma bridge."},{name:"3D Kinetic Brass Orrery Balance Mobile",summary:"Calder × Zeiss counterweighted 3D brass astronomical balance beam leveling over a starfield degree compass."},{name:"2D Lagrange Equipotential Contour Map",summary:"Crisp L1–L5 gravitational potential contours with live apothecary fulcrum beam balancing companion mass ratio."}),Xe("einstein_cross","MIR-20","Einstein Cross Mirage","gravity_orbits",{name:"Quad-Channel Delay Console (Live Playable)",summary:"Live Einstein Cross paired with a split 4-channel Refsdal time-delay correlation drawer on the right.",shell:"telemetry_arc"},{name:"3D Quadruple Light-Path Geodesic Cage",summary:"Four unequal curved golden light paths wrapping around a dark-matter galaxy as flare pulses race & arrive staggered."},{name:"3D Rotating Gravitational Astroid Caustic",summary:"Floating crystalline 4-cusped diamond caustic envelope surrounding four time-shifted mirrored quasar beacons."},{name:"2D Quad Photometric Film-Strip Comparator",summary:"Four synchronized glass film strips blinking in staggered Refsdal cadence beside a cross-correlation peak bar."}),Xe("pulsar_echo","PLS-03","Pulsar Beacon Timing","gravity_orbits",{name:"Brass Chronometer Ocular (Live Playable)",summary:"Live Pulsar Timing housed in a circular 180-tick brass chronograph ocular with glowing beat-lock arc.",shell:"brass_ocular"},{name:"3D Magnetized Neutron Star & Twin Jets",summary:"Tilted spinning 3D pulsar wrapped in glowing dipole magnetic field loops sweeping twin volumetric lighthouse cones."},{name:"3D Joy-Division Stacked Pulse Ridges",summary:"Stacked 3D synchrotron pulse-profile mountain ridges snapping into razor central phase alignment."},{name:"2D Radar Persistence Phosphor Scope",summary:"Velvet-dark rotating sweep scope leaving luminous afterglow persistence arcs & glitch-recovery spikes."}),Xe("constellation_recall","CON-02","Stellar Constellation","deep_sky_optics",{name:"Hevelius Glass-Plate Atlas (Live Playable)",summary:"Live Constellation Recall framed inside an engraved celestial-coordinate glass plate with RA/Dec vernier borders.",shell:"blueprint_plate"},{name:"3D Parallax Constellation Depth Cube",summary:"True 3D star cluster spanning real Z-depths — orbiting reveals the true asterism while decoy stars drift apart."},{name:"3D Celestial Armillary Star-Globe",summary:"Translucent glass star-sphere encircled by engraved brass meridian rings where traced edges glow inside the globe."},{name:"2D Astrolabe Rete Blueprint",summary:"Zeiss cyanotype geometric triangle-mesh calibration chart with golden declination arcs and sidereal ticks."}),Xe("blink_spotter","BLK-06","Star Trajectory Predictor","deep_sky_optics",{name:"Blink-Comparator Glass Plate (Live Playable)",summary:"Live Trajectory Predictor framed in an archival Palomar photographic plate grid with epoch ticks & drift rulers.",shell:"blueprint_plate"},{name:"3D Stacked Glass Epoch Plates (Time-Slice)",summary:"Three glowing photographic plates stacked along a 3D time axis pierced by a curved trajectory arc to future plane t+1."},{name:"3D Proper-Motion Curvature Ribbon Field",summary:"Deep 3D starfield tracing luminous curved proper-motion arcs and an interactive volumetric target prediction cone."},{name:"2D Stroboscopic Chronophotograph Plate",summary:"Marey-inspired multi-exposure archival plate plotting exact epoch intervals, curvature radius & acceleration vector."}),Xe("radio_triangulation","TRI-10","Radio Dish Array","deep_sky_optics",{name:"VLBI Correlation Console (Live Playable)",summary:"Live Radio Array paired with a split interferometric baseline console showing cross-correlation fringe amplitude.",shell:"telemetry_arc"},{name:"3D Orbital Radio-Dish Ring & Signal Cones",summary:"Steerable 3D parabolic mesh dishes around an orbital ring projecting intersecting translucent beams to a glowing core."},{name:"3D Celestial Hemisphere Phase Heatmap",summary:"Translucent 3D sky dome lighting up with constructive interferometric phase lobes as dish baselines converge."},{name:"2D Polar Azimuth Compass Rose",summary:"Engraved brass-and-cyan bearing compass contrasting solid true-source vectors against dashed multipath ghost echoes."}),Xe("coronagraph_mask","COR-11","Solar Coronagraph Mask","deep_sky_optics",{name:"Lyot Brass Apodizer Ocular (Live Playable)",summary:"Live Coronagraph framed inside a circular brass telescope eyepiece with outer apodizer scale & contrast readout.",shell:"brass_ocular"},{name:"3D Volumetric Star Corona & Floating Occulter",summary:"Blazing 3D solar corona physically eclipsed by a floating obsidian Lyot disk, revealing faint orbiting worlds behind."},{name:"3D Tilted Fomalhaut Debris-Disk Belt",summary:"Inclined dusty 3D circumstellar ice belt & companion pips emerging out of deep infrared dark once glare is nulled."},{name:"2D High-Contrast X-Ray Mask Negative",summary:"Stark inverted darkroom negative with concentric Airy-ring nulling curves isolating faint planetary companions."}),Xe("exposure_stacker","EXP-13","Long-Exposure Stacker","deep_sky_optics",{name:"Darkroom Light-Table Console (Live Playable)",summary:"Live Exposure Stacker paired with a split darkroom shutter console & live photon SNR accumulation curve.",shell:"telemetry_arc"},{name:"3D Mechanical 12-Blade Shutter & Photon Rain",summary:"Beveled 3D metallic iris blades opening & snapping shut as golden photons build on a glass plate amid cosmic rays."},{name:"3D Layered Glass Sub-Frame Exposure Stack",summary:"Four translucent photographic plates hovering in 3D depth so you can spot & eject the cosmic-ray streaked plate."},{name:"2D Silver-Halide Amber Developing Tray",summary:"Warm safelight darkroom tray where faint deep-field galaxies emerge through liquid developer waves & sigma rejection."}),{id:"cepheid_ladder",code:"CEP-15",title:"Cepheid Distance Ladder",group:"horizon_survey",choices:[{key:"0",badge:"0",dimension:"2D LIVE",name:"Original · Live Full-Bleed Reticle",summary:"Current playable Cepheid Distance Ladder.",recommendedShell:"fullbleed"},{key:"a",badge:"V1",dimension:"2D LIVE",name:"Radiant Supergiant Coronas",summary:"Live Cepheid gameplay with expanding heartbeat wave rings pulsing in rhythm with every reference star.",recommendedShell:"fullbleed",liveVariantMode:"live_v1"},{key:"b",badge:"V2",dimension:"2D LIVE",name:"Photometric Prism Split",summary:"Live Cepheid gameplay with chromatic optical prism bevels framing the split-mirror comparator.",recommendedShell:"fullbleed",liveVariantMode:"live_v2"},{key:"d",badge:"V3",dimension:"2D LIVE",name:"Velvet Gold Distance Bridges",summary:"Live Cepheid gameplay with luminous golden bridge arcs linking selected reference stars to the scope.",recommendedShell:"fullbleed",liveVariantMode:"live_v3"}]},{id:"supernova_echoes",code:"ECH-16",title:"Supernova Light-Echoes",group:"horizon_survey",choices:[{key:"0",badge:"0",dimension:"2D LIVE",name:"Original · Live Full-Bleed Reticle",summary:"Current playable Light-Echoes with Step 1/2 guidance & resonance ring.",recommendedShell:"fullbleed"},{key:"a",badge:"V1",dimension:"2D LIVE",name:"Volumetric Dust-Shell Bloom",summary:"Live Light-Echoes with luminous nebula bloom and caustic interference ripples expanding from the origin.",recommendedShell:"fullbleed",liveVariantMode:"live_v1"},{key:"b",badge:"V2",dimension:"2D LIVE",name:"Chromatic Doppler Shockfront",summary:"Live Light-Echoes with dual blue/amber chromatic dispersion arcs and rotating pulsar beacon.",recommendedShell:"fullbleed",liveVariantMode:"live_v2"},{key:"d",badge:"V3",dimension:"2D LIVE",name:"Velvet Infrared Echo Rings",summary:"Live Light-Echoes with warm JWST ember dust bloom and silky afterglow echo ellipses.",recommendedShell:"fullbleed",liveVariantMode:"live_v3"}]},{id:"horizon_seam_stitcher",code:"SEM-17",title:"Horizon Seam Stitcher",group:"horizon_survey",choices:[{key:"0",badge:"0",dimension:"2D LIVE",name:"Original · Live Full-Bleed Reticle",summary:"Current playable Horizon Seam Stitcher.",recommendedShell:"fullbleed"},{key:"a",badge:"V1",dimension:"2D LIVE",name:"Golden Suture Filaments",summary:"Live Seam Stitcher with luminous threads softly linking paired galaxies as correlation rises.",recommendedShell:"fullbleed",liveVariantMode:"live_v1"},{key:"b",badge:"V2",dimension:"2D LIVE",name:"Chromatic Interferometric Plate",summary:"Live Seam Stitcher with cyan/amber plate refraction and moiré rings calming to crystal white.",recommendedShell:"fullbleed",liveVariantMode:"live_v2"},{key:"d",badge:"V3",dimension:"2D LIVE",name:"Deep Horizon Aurora Rim",summary:"Live Seam Stitcher framed by a volumetric 93-BLY horizon aurora halo blooming on lock.",recommendedShell:"fullbleed",liveVariantMode:"live_v3"}]},{id:"multiband_loupe",code:"BND-19",title:"Spectral Band Loupe",group:"horizon_survey",choices:[{key:"0",badge:"0",dimension:"2D LIVE",name:"Original · Live Liquid-Glass Loupe",summary:"Current playable Loupe with prominent stars, liquid-glass filter & 360° guidance signal.",recommendedShell:"fullbleed"},{key:"a",badge:"V1",dimension:"2D LIVE",name:"Sapphire Meniscus & Caustics",summary:"Live Loupe with richer triple-ribbon liquid glass dispersion and intensified rim guidance.",recommendedShell:"fullbleed",liveVariantMode:"live_v1"},{key:"b",badge:"V2",dimension:"2D LIVE",name:"Thermal JWST Starburst Glass",summary:"Live Loupe with 6-spike JWST starburst sources, hexagonal shimmer & amber-violet caustics.",recommendedShell:"fullbleed",liveVariantMode:"live_v2"},{key:"d",badge:"V3",dimension:"2D LIVE",name:"Cryo Mercury Ripple Dome",summary:"Live Loupe with concentric expanding glass ripples and cool liquid-mercury edge refraction.",recommendedShell:"fullbleed",liveVariantMode:"live_v3"}],vaultConcepts:[{key:"c",badge:"C",dimension:"3D WEBGL",name:"3D Volumetric Pillar Tomographic Slicer",summary:"Sweeping glowing spectral scan plane cutting cleanly through a sculpted 3D Pillar of Creation column."}]},{id:"parallax_depth",code:"PRX-21",title:"Orbital Parallax Depth",group:"horizon_survey",choices:[{key:"0",badge:"0",dimension:"2D LIVE",name:"Original · Live Full-Bleed Reticle",summary:"Current playable Orbital Parallax Depth.",recommendedShell:"fullbleed"},{key:"a",badge:"V1",dimension:"2D LIVE",name:"Luminous Ephemeris Trails",summary:"Live Parallax Depth with silky dual-pass motion ribbons and concentric astrometric rings.",recommendedShell:"fullbleed",liveVariantMode:"live_v1"},{key:"b",badge:"V2",dimension:"2D LIVE",name:"Chromatic Stereo Baseline",summary:"Live Parallax Depth with subtle velocity-coupled cyan/amber stereo parallax ghosting.",recommendedShell:"fullbleed",liveVariantMode:"live_v2"},{key:"d",badge:"V3",dimension:"2D LIVE",name:"Velvet Observatory Astrolabe",summary:"Live Parallax Depth framed with rotating orbital meridian ellipses and warm corona haze.",recommendedShell:"fullbleed",liveVariantMode:"live_v3"}]}];function Ks(t){return Vs.find(e=>e.id===t)??Vs[0]}function _n(t){const e=[...t].sort((c,l)=>c.createdAtIso.localeCompare(l.createdAtIso));if(e.length===0)return`# Instance-1419 · Director Review Queue

No recorded items yet.`;const s=e.filter(c=>c.directorReview?.kind==="decision"),a=e.filter(c=>c.directorReview?.kind==="vault_park"),o=e.filter(c=>c.directorReview?.kind==="vault_assign"),i=e.filter(c=>!c.directorReview||c.directorReview.kind==="note"),r=["# Instance-1419 · Director Studio Implementation Prompt","",`Apply the ${e.length} recorded review item${e.length===1?"":"s"} below (${s.length} decision${s.length===1?"":"s"}, ${a.length} vault park${a.length===1?"":"s"}, ${o.length} vault assign${o.length===1?"":"s"}, ${i.length} note${i.length===1?"":"s"}).`,"","Rules:","- Promote approved visual proposals cleanly into production code (no `src/studio/` imports in `src/engine/` or `src/ui/`).","- When a decision says to prune alternatives, remove rejected studio proposals & dead code in the same commit (`npm run check:hygiene`).","- When an item says **Park in Vault (Unassign)**, remove its assignment from the source minigame/scene while keeping the effect registered in the Freeform Visual Vault.",""],n=(c,l)=>{if(l.length){r.push(`## ${c}`),r.push("");for(const d of l){const h=d.directorReview,p=h?`${h.areaTitle} — ${h.sceneLabel} (\`${h.sceneId}\`)`:`${d.context.screenSummary}`;if(r.push(`### ${p}`),h)if(h.kind==="decision"){r.push(`- **Look:** ${h.lookLabel}${h.proposalId?` (\`${h.proposalId}\`)`:""}`),h.warmthPct!==void 0&&r.push(`- **Preview Warmth:** ${h.warmthPct}%`);for(const f of h.settingsDiff)r.push(`- **${f.label}:** ${f.value}${f.code?` (\`${f.code}\`)`:""}`);h.pruneAlternatives&&r.push("- **Action:** Apply this look and prune rejected alternatives.")}else h.kind==="vault_park"?(r.push(`- **Vault Item:** ${h.vaultItemLabel??h.vaultItemId} (\`${h.vaultItemId??""}\`)`),h.sourceSceneId?r.push(`- **Action:** Unassign from \`${h.sourceSceneId}\` and keep parked in the Freeform Visual Vault for future reuse.`):r.push("- **Action:** Keep parked in the Freeform Visual Vault.")):h.kind==="vault_assign"?(r.push(`- **Vault Item:** ${h.vaultItemLabel??h.vaultItemId} (\`${h.vaultItemId??""}\`)`),r.push(`- **Action:** Assign/adapt for scene \`${h.targetSceneId??h.sceneId}\` (${h.sceneLabel}).`)):r.push(`- **Preview Context:** ${h.lookLabel}`);else{const f=d.categories.length?d.categories.join(", ").toUpperCase():"NOTE";r.push(`- **Categories:** ${f}`),d.context.dialogue?.knot&&r.push(`- **Dialogue Knot:** \`${d.context.dialogue.knot}\``),d.context.minigame&&r.push(`- **Minigame:** \`${d.context.minigame.id}\` (${d.context.minigame.instrumentCode})`)}d.pin&&r.push(`- **Pinned Spot:** \`x=${d.pin.xPct}%, y=${d.pin.yPct}%\``),d.screenshotBlob&&d.screenshotBlob.size>0&&r.push(`- **Evidence:** Screenshot captured (${d.screenshotWidth}×${d.screenshotHeight}; included in .zip / workspace export)`),d.comment.trim()&&r.push(`- **Director Note:** ${d.comment.trim().replace(/\n/g," ")}`),r.push("")}}};return n("Visual Decisions",s),n("Freeform Visual Vault · Park / Unassign",a),n("Freeform Visual Vault · Assign / Reuse",o),n("Notes & Playtest Observations",i),r.join(`
`).trim()+`
`}const Ui=[{id:"none",label:"Atmos: Default"},{id:"prism_butterflies",label:"Atmos: 🦋 Morpho Star-Moths"},{id:"chrono_sand_vortex",label:"Atmos: ⏳ Rising Sand & Sundials"}],ji=[{id:0,label:"Lens: Normal"},{id:1,label:"Lens: ◈ 3-Fold Prism"},{id:2,label:"Lens: ✳ 6-Fold Mandala"},{id:3,label:"Lens: ⇅ Escher Horizon"},{id:4,label:"Lens: ✦ Droste Portal"},{id:5,label:"Lens: ◎ IMAX Fisheye"},{id:6,label:"Lens: ◐ Poincaré Disk"},{id:8,label:"Lens: ✺ 8-Fold Rose Mandala"},{id:9,label:"Lens: ◌ Einstein-Ring Warp"},{id:10,label:"Lens: ⧖ Möbius Spiral"},{id:11,label:"Lens: ✧ 12-Facet Prism"},{id:13,label:"Lens: ◈ Diamond Split-Prism"},{id:14,label:"Lens: 🫧 Mercury Mirror-Ball"}],Yi=[{id:"impasto_reverie",category:"psychedelic",label:"2 · Impasto Reverie",swatch:["#e0944c","#5878a8"],shortDesc:"Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt."},{id:"lucid_palimpsest",category:"psychedelic",label:"4 · Lucid Palimpsest",swatch:["#d98850","#589ce0"],shortDesc:"Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons."},{id:"velvet_phosphene",category:"psychedelic",label:"5 · Velvet Phosphene",swatch:["#e04ca8","#68c8ff"],shortDesc:"Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%."},{id:"shimmer_refraction",category:"psychedelic",label:"6 · Shimmer Refraction",swatch:["#6eead4","#e8a2ff"],shortDesc:"Annihilation-inspired living prism: breathing depth-warped air, soap-film edge iridescence & curved peripheral crystal echoes."},{id:"abyssal_stargate",category:"psychedelic",label:"8 · Abyssal Stargate",swatch:["#5b34e0","#38d8f0"],shortDesc:"Relativistic gravitational dream-lens pulling horizons into concentric mandala mist & long iridescent koi light-ribbons."},{id:"melting_solarium",category:"psychedelic",label:"9 · Melting Solarium",swatch:["#f05a32","#28d4c8"],shortDesc:"1960s liquid mineral-oil projection in 3D: swirling advection currents, orchid-vermilion-turquoise glaze & sunlit meniscus rings."},{id:"bioluminescent_sumie",category:"psychedelic",label:"10 · Bioluminescent Sumi-e",swatch:["#20e2c8","#f26a92"],shortDesc:"Wet Japanese ink-wash bleeding across mulberry rice paper with glowing deep-sea cyan-coral silhouette fire & abyssal spores."},{id:"aerochrome_kirlian",category:"psychedelic",label:"12 · Aerochrome Kirlian",swatch:["#f02e56","#4ce2f0"],shortDesc:"Kodak Aerochrome crimson-rose infrared film stock radiating electric cyan-gold Kirlian corona halos off 3D silhouettes."},{id:"copperplate_etching",category:"psychedelic",label:"17 · Copperplate Etching",swatch:["#d8c49e","#382418"],shortDesc:"17th-century Hevelius star atlas & Piranesi burin cross-hatching on antique vellum illuminated with delicate gilt celestial highlights."},{id:"turner_stormlight",category:"psychedelic",label:"18 · Turner Storm-Light",swatch:["#f4a842","#3a4c78"],shortDesc:"J.M.W. Turner incandescent romantic seascape glaze: diagonal painterly brushwork, crepuscular sky shafts & molten gold sea light."},{id:"batik_silk",category:"psychedelic",label:"19 · Psychedelic Batik Silk",swatch:["#f6a828","#c83496"],shortDesc:"Hand-dyed Art-Nouveau hot-wax tjanting crackle veins isolating glowing saffron, indigo, orchid & peacock-turquoise silk dyes."},{id:"thermal_aurora",category:"psychedelic",label:"20 · Velvet Thermal Aurora",swatch:["#3448f0","#ff6438"],shortDesc:"James Turrell × Olafur Eliasson radiant spectral heat-bloom mapping 3D depth & luminance into velvety glowing isotherm contours."},{id:"chagall_gouache",category:"psychedelic",label:"21 · Chagall Velvet Gouache",swatch:["#2954d6","#e8a246"],shortDesc:"Marc Chagall nocturnal lapis, plum & buttercup-ochre opaque gouache brushstrokes on cold-press cotton-rag paper with moonlit chalk haloes."},{id:"prismatic_soapfilm",category:"psychedelic",label:"22 · Prismatic Soap-Film",swatch:["#d438b8","#22d99b"],shortDesc:"Physical thin-film optical interference: jewel-like black-opal & peacock-feather iridescence drifting organically across obsidian shadows."},{id:"crystalline_borealis",category:"psychedelic",label:"24 · Crystalline Borealis",swatch:["#22e0a8","#8c54f0"],shortDesc:"Refractive diamond-quartz edge facets & 22° ice haloes bathed in flowing emerald, cyan & amethyst Northern Lights curtains."},{id:"arrival_ink_wash",category:"psychedelic",label:"31 · Arrival Ink-Mist Wash",swatch:["#c9bca8","#485a72"],shortDesc:"Monochrome calligraphic sumi-e mist & alpine fog contours edged in delicate warm gold or cryo-silver light."},{id:"bismuth_iridescent_prism",category:"psychedelic",label:"37 · Bismuth Hopper Iridescence",swatch:["#34e2b8","#e668c8"],shortDesc:"Physical Snell thin-film oxide iridescence growing in square metallic rainbow terraces across distant columns & water crests."},{id:"astral_gold_leaf_wash",category:"psychedelic",label:"38 · Sumi-e Gold-Leaf Wash",swatch:["#f2a82e","#1a3878"],shortDesc:"Midnight indigo sumi-e ink-wash skylines inlaid with shimmering 24k gold-leaf silhouette rims and drifting loose gold-leaf flakes."},{id:"hyper_chromatic_aurora",category:"psychedelic",label:"39 · Chromatic Liquid Aurora",swatch:["#3ef2c0","#e642b8"],shortDesc:"Psychedelic flowing teal, magenta, violet & molten-gold liquid aurora curtains draped across the sky & mirrored in dark water."}];function na(t,e=!1){const s=[];e&&s.push({key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Current 2D interactive dream cloud with floating room cards."});const a=[["a","A",`Last Meridian (${t})`,"elevated","Minimalist brass meridian compass & calm dark mirror water facing the eclipse."],["c","C",`Astral Glass Observatory (${t})`,"hybrid","Translucent glass colonnade, etched star arcs & deep twilight sky reflections."],["d","D",`Drowned Cathedral (${t})`,"elevated","Flooded gothic stone ribs rising out of obsidian mirror water toward the sanctuary."],["i","I",`Solaris Torii Atoll (${t})`,"hybrid","Lacquered obsidian-gold Torii gates encircling a serene Tarkovsky mirror sea."],["k","K",`Bioluminescent Mycelium Forest (${t})`,"hybrid","Glowing Miyazaki umbrella mushroom canopies & drifting luminescent spores over still water."],["l","L",`Escher Sky Aqueducts (${t})`,"hybrid","Gravity-defying Escher stone staircases & suspended sky arches over mirror pools."],["n","N",`Floating Cloud-Step Temple (${t})`,"hybrid","Sunlit rose-gold cumulus cloud banks, floating stone steps & rotating optical prisms."],["o","O",`Coral-Glass Biolum Reef (${t})`,"hybrid","Blown-glass bioluminescent coral fans & rising pearl bubbles beneath Snell’s ocean window."],["q","Q",`Amber Sakura Observatory (${t})`,"hybrid","Gnarled dusk sakura boughs, falling petals & suspended brass astrolabe rings."],["t","T",`Three-Sun Syzygy Plain (${t})`,"elevated","Three orbiting suns reflecting across endless salt-flat water & swinging obsidian pendulums."],["u","U",`Sky-Circuit Lattice (${t})`,"elevated","Translucent orbital geodesic lattice ribs arching overhead above mirror water."],["w","W",`Wind-Organ Basalt Cathedral (${t})`,"elevated","Monumental sloped basalt wind-organ colonnades & amber desert light shafts."],["x","X",`2D-Foil Horizon (${t})`,"elevated","Dimensional horizon collapse folding distant monoliths into luminous planar strata."],["y","Y",`Alpine Acoustic Monolith Fog (${t})`,"elevated","Matte-obsidian acoustic monoliths suspended in drifting alpine mountain mist."],["z","Z",`Relativistic Tidal Pier (${t})`,"elevated","Frozen crystalline tidal wave cresting beneath a colossal dual-arch black hole horizon."],["ab","AB",`Prismatic Shimmer Glade (${t})`,"elevated","Irridescent soap-film crystal reeds & breathing refracted light glade over dark water."],["ah","AH",`Iridescent Bismuth Sanctum (${t})`,"elevated","Stepped metallic hopper-crystal bismuth terraces glowing in thin-film rainbow iridescence."]];for(const[o,i,r,n,c]of a)s.push({key:o,badge:i,name:r,origin:n,summary:c});return s}na("Open Hub",!0),na("Kitchen Walk"),na("Mirror Nave"),na("Threshold Ascent");const xa=[{id:"sleep_dive",badge:"01 · IRIS",label:"Sleep Dive (Sky Optics → 3D Dream Hub)",shortDesc:"Zeiss golden-indigo optical aperture seals sky optics and dilates into active 3D dream.",durationMs:3400},{id:"memory_crossing",badge:"02 · CAUSTIC",label:"Memory Crossing (3D Dream → Wiped-Impasto)",shortDesc:"Golden water-ripple caustics dissolve 3D dream into wiped-impasto portrait.",durationMs:3600}],Ja="i1419-trans-lab-css",Cs=Math.PI*2,wa=t=>t<0?0:t>1?1:t,pi=t=>{const e=wa(t);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},In=[".vs-trans-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:9050;pointer-events:none}.vs-trans-caption[hidden],.vs-trans-panel[hidden],.vs-trans-canvas[hidden]{display:none!important}",".vs-trans-panel{position:fixed;top:50px;left:50%;transform:translateX(-50%);z-index:9100;width:min(620px,calc(100vw - 24px));background:rgba(7,12,22,.92);backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.44);border-radius:10px;box-shadow:0 18px 50px rgba(0,0,0,.72),inset 0 1px 0 rgba(255,232,190,.12);color:#f3eadc;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;overflow:hidden}",".vs-trans-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(239,189,124,.18);font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:#efbd7c;text-transform:uppercase}.vs-trans-list{display:flex;flex-direction:column;gap:6px;padding:10px}",".vs-trans-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 11px;border-radius:7px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);transition:border-color .16s,background .16s}.vs-trans-row:hover,.vs-trans-row.is-active{border-color:rgba(239,189,124,.45);background:rgba(239,189,124,.07)}",".vs-trans-info{min-width:0;flex:1}.vs-trans-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#f7f0e4}.vs-trans-badge{padding:2px 6px;border-radius:4px;background:rgba(239,189,124,.14);border:1px solid rgba(239,189,124,.32);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;white-space:nowrap}",".vs-trans-desc{margin:3px 0 0;font-size:11.5px;line-height:1.35;color:rgba(232,223,210,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vs-trans-acts{display:flex;align-items:center;gap:6px;flex-shrink:0}",".vs-trans-btn{appearance:none;border:1px solid rgba(239,189,124,.34);background:rgba(239,189,124,.1);color:#f6e8d0;border-radius:5px;padding:5px 9px;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;white-space:nowrap;transition:background .14s,border-color .14s}.vs-trans-btn:hover{background:rgba(239,189,124,.22);border-color:rgba(239,189,124,.7)}.vs-trans-btn.is-ghost{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4}.vs-trans-btn.is-ghost:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.35)}",".vs-trans-caption{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:9150;display:flex;align-items:center;gap:10px;padding:7px 10px 9px 14px;border-radius:999px;background:rgba(7,12,22,.9);backdrop-filter:blur(14px);border:1px solid rgba(239,189,124,.44);box-shadow:0 12px 34px rgba(0,0,0,.68);color:#f4eadb;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em;overflow:hidden}.vs-trans-dot{width:7px;height:7px;border-radius:50%;background:#efbd7c;box-shadow:0 0 10px rgba(239,189,124,.85);flex-shrink:0}.vs-trans-bar{position:absolute;left:0;bottom:0;height:2px;background:linear-gradient(90deg,rgba(128,176,245,.8),#efbd7c);width:0}"].join("");class Cn{constructor(e,s){if(this.host=e,this.cb=s,!document.getElementById(Ja)){const o=document.createElement("style");o.id=Ja,o.textContent=In,document.head.appendChild(o)}this.canvas=document.createElement("canvas"),this.canvas.className="vs-trans-canvas",this.canvas.hidden=!0,this.ctx=this.canvas.getContext("2d"),this.panel=document.createElement("section"),this.panel.className="vs-trans-panel",this.panel.hidden=!0,this.panel.setAttribute("aria-label","Cinematic Transition Seam Previewer"),this.panel.innerHTML='<div class="vs-trans-head"><span>✦ Cinematic Transition Seams</span><button type="button" class="vs-trans-btn is-ghost" data-close>✕</button></div><div class="vs-trans-list"></div>',this.panel.querySelector("[data-close]").onclick=()=>this.closeMenu();const a=this.panel.querySelector(".vs-trans-list");for(const o of xa){const i=document.createElement("div");i.className="vs-trans-row",i.innerHTML=`<div class="vs-trans-info"><div class="vs-trans-title"><span class="vs-trans-badge">${o.badge}</span><span>${o.label}</span></div><p class="vs-trans-desc">${o.shortDesc}</p></div><div class="vs-trans-acts"><button type="button" class="vs-trans-btn" data-play>▶ Play</button><button type="button" class="vs-trans-btn is-ghost" data-fb>📝 Feedback</button></div>`,i.querySelector("[data-play]").onclick=()=>this.play(o.id),i.querySelector("[data-fb]").onclick=()=>this.cb.onLogFeedback?.(o.label,`${o.badge} (${(o.durationMs/1e3).toFixed(1)}s) — ${o.shortDesc}`),this.rowEls.set(o.id,i),a.appendChild(i)}this.caption=document.createElement("div"),this.caption.className="vs-trans-caption",this.caption.hidden=!0,this.caption.innerHTML='<span class="vs-trans-dot"></span><span data-label></span><button type="button" class="vs-trans-btn" data-replay>↻ Replay</button><button type="button" class="vs-trans-btn is-ghost" data-stop>✕ Stop</button><i class="vs-trans-bar" data-bar></i>',this.captionText=this.caption.querySelector("[data-label]"),this.progressBar=this.caption.querySelector("[data-bar]"),this.caption.querySelector("[data-replay]").onclick=()=>{this.lastId&&this.play(this.lastId)},this.caption.querySelector("[data-stop]").onclick=()=>this.stop(),this.host.append(this.canvas,this.panel,this.caption),window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),this.resizeCanvas()}canvas;ctx;panel;caption;captionText;progressBar;rowEls=new Map;activeId=null;lastId=null;startMs=0;rafId=0;hideTimer=0;stepMask=0;reducedMotion=!1;disposed=!1;vw=1;vh=1;onResize=()=>this.resizeCanvas();onKeyDown=e=>{e.key==="Escape"&&(this.activeId?this.stop():this.panel.hidden||this.closeMenu())};openMenu(){this.disposed||(this.panel.hidden=!1)}closeMenu(){this.disposed||(this.panel.hidden=!0)}toggleMenu(){this.disposed||(this.panel.hidden=!this.panel.hidden)}isMenuOpen(){return!this.disposed&&!this.panel.hidden}isPlaying(){return!this.disposed&&this.activeId!==null}play(e){if(!(this.disposed||!xa.some(s=>s.id===e))){this.cancelTimers(),this.panel.hidden=!0,this.activeId=e,this.lastId=e,this.stepMask=0,this.reducedMotion=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;for(const[s,a]of this.rowEls)a.classList.toggle("is-active",s===e);this.resizeCanvas(),this.canvas.hidden=!1,this.caption.hidden=!1,this.startMs=performance.now(),e==="sleep_dive"?this.cb.switchStage("sky_optics",{autoGlide:!1}):this.cb.switchStage("dream_hub",{autoGlide:!0,triggerPulse:!0}),this.cb.onStateChange?.(e),this.tick(this.startMs)}}stop(){if(this.disposed)return;this.cancelTimers();const e=this.activeId!==null;this.activeId=null;for(const s of this.rowEls.values())s.classList.remove("is-active");this.ctx?.clearRect(0,0,this.vw,this.vh),this.canvas.hidden=!0,this.caption.hidden=!0,e&&this.cb.onStateChange?.(null)}dispose(){this.disposed||(this.stop(),this.disposed=!0,window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),this.canvas.remove(),this.panel.remove(),this.caption.remove(),document.querySelector(".vs-trans-panel")||document.getElementById(Ja)?.remove())}cancelTimers(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.hideTimer&&(window.clearTimeout(this.hideTimer),this.hideTimer=0)}resize(){this.disposed||this.resizeCanvas()}resizeCanvas(){const e=Math.min(window.devicePixelRatio||1,2);this.vw=Math.max(1,this.host.clientWidth||window.innerWidth),this.vh=Math.max(1,this.host.clientHeight||window.innerHeight),this.canvas.width=Math.round(this.vw*e),this.canvas.height=Math.round(this.vh*e),this.ctx?.setTransform(e,0,0,e,0,0)}once(e,s){this.stepMask&e||(this.stepMask|=e,s())}tick(e){const s=this.activeId;if(!s||this.disposed)return;const a=xa.find(i=>i.id===s),o=wa((e-this.startMs)/a.durationMs);if(this.progressBar.style.width=`${(o*100).toFixed(1)}%`,this.updateMilestones(s,o),this.renderFrame(s,o),o>=1){this.rafId=0,this.activeId=null;for(const i of this.rowEls.values())i.classList.remove("is-active");this.ctx?.clearRect(0,0,this.vw,this.vh),this.canvas.hidden=!0,this.captionText.textContent=`COMPLETE · ${a.label.toUpperCase()}`,this.cb.onStateChange?.(null),this.hideTimer=window.setTimeout(()=>{this.caption.hidden=!0,this.hideTimer=0},2800);return}this.rafId=requestAnimationFrame(i=>this.tick(i))}updateMilestones(e,s){e==="sleep_dive"?(this.captionText.textContent=s<.48?"TRANSITION · SKY OPTICS → ZEISS IRIS SEAL":"TRANSITION · SKY OPTICS → 3D DREAM HUB",s>=.48&&this.once(1,()=>this.cb.switchStage("dream_hub",{autoGlide:!0,triggerPulse:!0}))):(this.captionText.textContent=s<.48?"TRANSITION · 3D DREAM → GOLDEN CAUSTIC RIPPLE":"TRANSITION · 3D DREAM → WIPED-IMPASTO PORTRAIT",s>=.48&&this.once(1,()=>this.cb.switchStage("dialogue_dream")))}renderFrame(e,s){const a=this.ctx;if(!a)return;const o=this.vw,i=this.vh,r=o*.5,n=i*.5,c=Math.hypot(r,n)*1.14;if(a.clearRect(0,0,o,i),this.reducedMotion){const l=Math.sin(s*Math.PI);a.fillStyle=e==="memory_crossing"?`rgba(186,136,72,${(l*.94).toFixed(3)})`:`rgba(8,12,24,${(l*.98).toFixed(3)})`,a.fillRect(0,0,o,i);return}if(e==="sleep_dive"){const l=s<.45?1-pi(s/.45):s<.54?0:pi((s-.54)/.46),d=Math.max(.5,l*c),h=a.createRadialGradient(r,n,d*.85,r,n,Math.max(d+160,c));h.addColorStop(0,"rgba(18,26,52,0.96)"),h.addColorStop(.5,"rgba(8,11,24,0.985)"),h.addColorStop(1,"#04060d"),a.fillStyle=h,a.beginPath(),a.rect(0,0,o,i),a.arc(r,n,d,0,Cs),a.fill("evenodd");const p=.25+.65*Math.sin(s*Math.PI);a.strokeStyle=`rgba(96,138,236,${(p*.55).toFixed(3)})`,a.lineWidth=6,a.beginPath(),a.arc(r,n,d+3,0,Cs),a.stroke(),a.strokeStyle=`rgba(240,192,122,${p.toFixed(3)})`,a.lineWidth=2,a.beginPath(),a.arc(r,n,d,0,Cs),a.stroke(),a.save(),a.translate(r,n),a.rotate(s*.9),a.strokeStyle=`rgba(239,189,124,${(p*.5*wa(d/28)).toFixed(3)})`,a.lineWidth=1;for(let f=0;f<24;f++){const m=f/24*Cs,u=f%3===0?18:11;a.beginPath(),a.moveTo(Math.cos(m)*(d+5),Math.sin(m)*(d+5)),a.lineTo(Math.cos(m)*(d+u),Math.sin(m)*(d+u)),a.stroke()}a.restore()}else{const l=Math.pow(Math.sin(s*Math.PI),.72),d=a.createRadialGradient(r,n,10,r,n,c);d.addColorStop(0,`rgba(248,205,134,${(l*.94).toFixed(3)})`),d.addColorStop(.55,`rgba(148,94,40,${(l*.95).toFixed(3)})`),d.addColorStop(1,`rgba(16,11,8,${(l*.97).toFixed(3)})`),a.fillStyle=d,a.fillRect(0,0,o,i),a.save(),a.globalCompositeOperation="lighter";for(let h=0;h<7;h++){const p=s*1.48-h*.11;if(p<=0||p>=1.15)continue;const f=p*c*.96,m=Math.sin(wa(p/1.15)*Math.PI)*.52;a.beginPath();for(let u=0;u<=48;u++){const v=u/48*Cs,g=Math.sin(v*6+s*5+h)*7+Math.cos(v*11-s*3.5)*3.5,b=r+Math.cos(v)*(f+g),y=n+Math.sin(v)*(f+g);u===0?a.moveTo(b,y):a.lineTo(b,y)}a.strokeStyle=`rgba(255,224,158,${m.toFixed(3)})`,a.lineWidth=1.6+(1-p)*2.5,a.stroke()}a.restore()}}}const Xi=[{id:"original",label:"Original Game (No 3D Overlay)"},{id:"glass_nebula_eye",label:"Zeiss Optical Nebula Eye"},{id:"gargantua_tidal",label:"Relativistic Dual-Arch Horizon"}],Zi=[{id:"original_2d",label:"0 · Applied · Floating Cloud-Step Temple (Live 3D)"},{id:"brutalist_desert_cathedral",label:"3D · Wind-Organ Basalt Cathedral"},{id:"trisol_syzygy_plain",label:"3D · Three-Sun Syzygy Plain"},{id:"two_d_foil_horizon",label:"3D · 2D-Foil Horizon"},{id:"sophon_sky_lattice",label:"3D · Sky-Circuit Lattice"},{id:"acoustic_monolith_fog",label:"3D · Alpine Acoustic Monolith Fog"},{id:"gargantua_tidal_pier",label:"3D · Relativistic Tidal Pier"},{id:"bismuth_eclipse_sanctum",label:"3D · Iridescent Bismuth Sanctum"},{id:"prismatic_shimmer_glade",label:"3D · Prismatic Shimmer Glade"},{id:"astral_glass",label:"3D · Astral Glass Observatory"},{id:"drowned_cathedral",label:"3D · Drowned Cathedral"},{id:"solaris_mirror_atoll",label:"3D · Solaris Torii Atoll"},{id:"mycelium_star_forest",label:"3D · Bioluminescent Mycelium Forest"},{id:"sunken_aqueduct_escher",label:"3D · Escher Sky Aqueducts"},{id:"floating_cloud_temple",label:"3D · Floating Cloud-Step Temple"},{id:"coral_glass_reef",label:"3D · Coral-Glass Biolum Reef"},{id:"amber_sakura_observatory",label:"3D · Amber Sakura Observatory"},{id:"last_meridian",label:"3D · Last Meridian"}],Es={overseer_briefing:[{id:"none",label:"Original (No Extra Overlay)"},{id:"overseer_zeiss_glass",label:"Zeiss Glass Calipers"},{id:"overseer_orrery_rings",label:"Ephemeris Orrery Rings"}],sky_optics:[{id:"none",label:"Original Sky Reticle"},{id:"sky_zeiss",label:"Zeiss Minimal Ring"}],dream_dialogue:[{id:"none",label:"Original Wiped Portrait"},{id:"dream_motes_whisper",label:"Whisper Steam & Dust Motes"},{id:"dream_motes_warm",label:"Warm Candle Motes"},{id:"dream_motes_halo",label:"Living Watercolor Aura"}],hibernation:[{id:"none",label:"Original Cryo Screen"},{id:"instrument_quantum_interferometer",label:"Michelson Cryo-Interferometer"}]},Ki=[{id:"original",label:"Original (No Extra Transition)"},...xa.map(t=>({id:t.id,label:t.label}))],Tn={phantom_spouse:"Former Partner",phantom_younger_self:"Younger Self",phantom_parent:"Elder Parent",phantom_upload_witness:"Intake Assistant",phantom_afternoon_stranger:"Afternoon Stranger",phantom_rival:"Academic Rival",phantom_skeptic:"Old Skeptic",phantom_technician:"Lab Technician",phantom_waiting_room:"Clinic Acquaintance"},An={anim_transfer:"Archive Transfer",anim_epochs:"Deep Time",anim_shell:"Survey Baseline",anim_blind_clock:"Caretaker Boundary",anim_aperture:"Opening the Aperture"},zn={intro_sibling_first_call:"Sibling · First Call",intro_sibling_second_call:"Sibling · Second Call",sibling_comms_hub:"Sibling Comms Hub",shift2_wake:"Sibling · S2 Waking Call"},Ln={ending_sweet_spot:"Ending · Warm Sweet Spot",ending_cold_complete:"Ending · Cold Complete",ending_whole_incomplete:"Ending · Whole Incomplete"};function Ts(t,e){const s=Math.round(e.humanity),a=(n,c,l)=>({id:n,key:l?`${n}_${l}`:n,label:c,activeMinigameId:n==="minigame"?l??null:null,warmthPct:s}),o=n=>{const c=t.querySelector(n);return c&&!c.hidden&&!c.closest(".hidden")?c:null};if(o(".hibernation-interlude"))return a("hibernation","Cryo Sleep");if(o("#signal-composer-overlay"))return a("ending","Signal Composer","signal_composer");if(o("#endgame-cinema-overlay")){const n=e.endingId??"ending_sweet_spot";return a("ending",n==="ending_cold_complete"?"Cinema · Cold Complete":"Cinema · Warm Sweet Spot",`cinema_${n}`)}if(e.mode==="ending"||o("#ending-overlay")){const n=e.endingId??null,c=n&&Ln[n]||"Ending";return a("ending",c,n)}if(e.mode==="boot")switch(t.querySelector("#boot-screen")?.dataset.bootVisual){case"title":return a("title","Title Screen");case"prologue_assistant":return a("intake","Intake Assistant");case"prologue_handoff":return a("overseer_handoff","Transfer Standby");case"prologue_wakeup":{const n=t.querySelector("[data-wakeup-phase]")?.dataset.wakeupPhase??"anim_transfer",c=An[n];return{...a("overseer_briefing",c?"Overseer · "+c:"Overseer Briefing",c?n:null),briefingPhase:n}}default:return a("opening","Opening")}if(o("#overseer-panel"))return a("overseer_audit","Overseer Audit");if(e.mode==="waking_3d"){const n=o("#minigame-overlay");if(n){const l=n.dataset.minigameId,d=n.querySelector("#mg-instrument-title")?.textContent?.trim()||Vs.find(h=>h.id===l)?.title;return a("minigame",d||"Instrument",l)}if(o("#future-panel"))return a("sibling_comms","Future Humanity Echo","future_echo");const c=o("#comms-panel");if(c){const l=c.dataset.ltCommsKnot;return l?a("sibling_comms",zn[l]??"Sibling Comms",l):a("sibling_comms","Sibling Comms")}return a("sky_optics","Sky Optics")}if(t.querySelector("#dream-layer")?.getAttribute("data-dream-submode")==="cloud")return a("dream_hub","Dream Rooms");const i=e.activeDreamPersonaId,r=i?Tn[i]??jr[i]?.displayName:null;return a("dream_dialogue",r?`Dream Portrait · ${r}`:"Dream Portrait",i)}const ms={anim_handoff_static:[{id:"original",label:"0 · Original",hides2dCanvas:!1,screenBlend:!1,desc:"Original transfer standby."}],anim_transfer:[{id:"original",label:"0 · Applied · Tight Braided Harmonics",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game at 25% opacity and 2.0× speed. Add a note below if you want tweaks."}],anim_epochs:[{id:"original",label:"0 · Applied · 1,417-Dot Matrix (Smooth)",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game with smooth deceleration, continuous dot cool-down, and zero-click settle."},{id:"epochs_matrix_breath",label:"Proposal A · Smooth Matrix + Slow Radial Breath",hides2dCanvas:!0,screenBlend:!1,desc:"Same smooth zero-click 1,417-dot cascade plus a gentle outward shimmer wave after settling."}],anim_shell:[{id:"original",label:"0 · Applied · Slow-Spinning Constellation Reveal",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game with sphere-aligned probes, no vertical circle, and slower rotation."}],anim_blind_clock:[{id:"original",label:"0 · Original",hides2dCanvas:!1,screenBlend:!1,desc:"Original split Caretaker Boundary schematic."},{id:"boundary_baffle_wall",label:"Proposal A · Machined Louvered Bulkhead",hides2dCanvas:!0,screenBlend:!1,desc:"Animated louver slats & brass-rimmed bulkhead extinguishing incoming starlight glints on the outside face."},{id:"boundary_baffle_vault",label:"Proposal B · 3-Stage Optical Baffle Vault",hides2dCanvas:!0,screenBlend:!1,desc:"Three staggered stray-light baffle plates trapping outside rays before a calm inward brass core."},{id:"boundary_baffle_hemisphere",label:"Proposal C · Concave Eclipse Bulkhead Shell",hides2dCanvas:!0,screenBlend:!1,desc:"Curved ribbed blackout hemisphere cupping the inward core while deflecting outside starlight."}],anim_aperture:[{id:"original",label:"0 · Applied · Feathered Iris + Luminous Lock",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game with softer outer fade and 1.2× lock-arc motion."}]};function qa(t){return!t||!(t in ms)?ms.anim_transfer:ms[t]}function Qi(t,e){const a=qa(e).find(o=>o.id===t);if(a)return a;for(const o of Object.values(ms)){const i=o.find(r=>r.id===t);if(i)return i}return ms.anim_transfer[0]}function En(t){return Qi(t).hides2dCanvas}function Dn(t){return Qi(t).screenBlend}const Ji=[{id:"none",label:"0 · Original (No Extra Overlay)",desc:"Unmodified Sibling Comms view."},{id:"sibling_ribbon_anchored",label:"Proposal A · Anchored Orbital Relay Ribbon",desc:"Gently zooms the open sky into a rotating 3D Probe 1420 gimbal, flexing a 3-strand 14-min quantum ribbon dynamically into the live comms header rim."},{id:"sibling_ribbon_twin_orbit",label:"Proposal B · Deep-Zoom Twin Probe Tether",desc:"Deeper sky zoom framing both rotating Probe 1420 and Probe 1419 linked by an adaptive braided tether plus a fine bus into the live relay panel."},{id:"sibling_ribbon_carrier",label:"Proposal C · Precision Optical Carrier Lock",desc:"Minimalist Zeiss-etched rotating 1420 reticle with a razor-fine single-core phase-locked carrier wave and 14-minute tick beads docked to comms."}],kt=Math.PI*2,mi="ui-monospace, SFMono-Regular, Menlo, monospace";function eo(t,e){const s=Math.cos(e),a=Math.sin(e);return{x:t.x*s+t.z*a,y:t.y,z:-t.x*a+t.z*s}}function to(t,e){const s=Math.cos(e),a=Math.sin(e);return{x:t.x,y:t.y*s-t.z*a,z:t.y*a+t.z*s}}function so(t,e){const s=Math.cos(e),a=Math.sin(e);return{x:t.x*s-t.y*a,y:t.x*a+t.y*s,z:t.z}}function ao(t,e,s,a=240){const o=a/Math.max(40,a-t.z);return{x:e+t.x*o,y:s+t.y*o,scale:o}}function la(t,e,s){return[t[0]+(e[0]-t[0])*s,t[1]+(e[1]-t[1])*s,t[2]+(e[2]-t[2])*s]}function Ae(t,e){return`rgba(${Math.round(t[0])}, ${Math.round(t[1])}, ${Math.round(t[2])}, ${e.toFixed(3)})`}class Rn{constructor(e,s){this.host=e,this.appRoot=s,this.canvas=document.createElement("canvas"),Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize(),window.addEventListener("resize",this.onResizeBound)}canvas;ctx;proposal="none";warmth01=.84;speed=1;opacity=1;elapsed=0;lastMs=0;rafId=0;disposed=!1;lastEntryCount=-1;pulseStart=-10;currentZoom=1;width=0;height=0;onResizeBound=()=>this.resize();resize(){const e=this.host.getBoundingClientRect(),s=Math.max(1,Math.round(e.width||window.innerWidth)),a=Math.max(1,Math.round(e.height||window.innerHeight)),o=Math.min(window.devicePixelRatio||1,2);this.width=s,this.height=a,this.canvas.width=Math.round(s*o),this.canvas.height=Math.round(a*o),this.ctx.setTransform(o,0,0,o,0,0)}setProposal(e){if(this.proposal!==e){if(this.proposal=e,e==="none"){this.stopLoop(),this.resetOpticsZoom(),this.ctx.clearRect(0,0,this.width,this.height);return}this.resize(),this.lastEntryCount=this.countCommsEntries(),this.startLoop()}}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setSpeed(e){this.speed=Math.max(.2,Math.min(2,e))}setOpacity(e){this.opacity=Math.max(0,Math.min(1,e))}countCommsEntries(){return this.appRoot.querySelectorAll("#comms-scroll .dialogue-entry").length}targetZoom(){return this.proposal==="sibling_ribbon_twin_orbit"?1.24:this.proposal==="sibling_ribbon_anchored"?1.18:this.proposal==="sibling_ribbon_carrier"?1.15:1}applyOpticsZoom(e,s){const a=this.appRoot.querySelector("#optics-mount");if(!a)return;const o=this.targetZoom();this.currentZoom+=(o-this.currentZoom)*.08,this.currentZoom>1.002&&(a.dataset.ltSiblingZoom="1",a.style.transformOrigin=`${e.toFixed(1)}px ${s.toFixed(1)}px`,a.style.transform=`scale(${this.currentZoom.toFixed(4)})`)}resetOpticsZoom(){this.currentZoom=1;const e=this.appRoot.querySelector("#optics-mount");e&&(delete e.dataset.ltSiblingZoom,e.style.transform="",e.style.transformOrigin="")}startLoop(){if(this.rafId)return;this.lastMs=performance.now();const e=s=>{if(this.disposed||this.proposal==="none"){this.rafId=0;return}const a=Math.min(.25,Math.max(.001,(s-this.lastMs)/1e3));this.lastMs=s,this.elapsed+=a*this.speed,this.renderFrame(),this.rafId=window.requestAnimationFrame(e)};this.rafId=window.requestAnimationFrame(e)}stopLoop(){this.rafId&&(window.cancelAnimationFrame(this.rafId),this.rafId=0)}drawRing3D(e,s,a,o,i,r,n,c,l,d){e.save(),e.strokeStyle=c,e.lineWidth=l,d&&e.setLineDash(d),e.beginPath();const h=64;for(let p=0;p<=h;p++){const f=p/h*kt;let m={x:Math.cos(f)*o,y:Math.sin(f)*o,z:0};m=to(m,i),m=eo(m,r),m=so(m,n);const u=ao(m,s,a,280);p===0?e.moveTo(u.x,u.y):e.lineTo(u.x,u.y)}e.stroke(),e.restore()}drawRotatingProbe(e,s,a,o,i,r,n,c){const l=e.createRadialGradient(s,a,0,s,a,o*2.15);l.addColorStop(0,Ae(r,.34)),l.addColorStop(.45,Ae(n,.14)),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,a,o*2.15,0,kt),e.fill(),this.drawRing3D(e,s,a,o*1.16,.92+Math.sin(i*.35)*.2,i*.52,.24,Ae(r,c?.45:.66),c?1:1.35),this.drawRing3D(e,s,a,o*.86,.48+Math.cos(i*.41)*.24,-i*.72,i*.16,Ae(n,c?.38:.54),1,[6,7]),c||this.drawRing3D(e,s,a,o*.58,1.18,i*.92,-.5,Ae(r,.5),1),e.fillStyle=Ae(r,.8);for(let f=0;f<8;f++){const m=f/8*kt;let u={x:Math.cos(m)*o*1.16,y:Math.sin(m)*o*1.16,z:0};u=so(eo(to(u,.92+Math.sin(i*.35)*.2),i*.52),.24);const v=ao(u,s,a,280);e.beginPath(),e.arc(v.x,v.y,f%2===0?2.1:1.3,0,kt),e.fill()}const d=so(eo(to({x:o*1.05,y:0,z:0},.35+Math.sin(i*.48)*.22),i*.68),.15),h=ao(d,s,a,280);e.strokeStyle=Ae(r,.56),e.lineWidth=1.1,e.beginPath(),e.moveTo(s,a),e.lineTo(h.x,h.y),e.stroke();const p=e.createRadialGradient(s,a,0,s,a,12);return p.addColorStop(0,"rgba(244, 255, 250, 0.96)"),p.addColorStop(.5,Ae(r,.6)),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.beginPath(),e.arc(s,a,12,0,kt),e.fill(),e.fillStyle="rgba(240, 255, 248, 0.92)",e.beginPath(),e.arc(h.x,h.y,c?2.4:3.2,0,kt),e.fill(),{portX:h.x,portY:h.y}}drawAdaptiveRibbon(e,s,a,o,i,r,n,c,l,d){const h=o-s,p=i-a,f=Math.max(20,Math.hypot(h,p)),m=-p/f,u=h/f,v=72,g=(x,w)=>{const k=Math.sin(x*Math.PI)*d;return{x:s+h*x+m*(k+w),y:a+p*x+u*(k+w)}},b=e.createLinearGradient(s,a,o,i);b.addColorStop(0,Ae(n,.8)),b.addColorStop(.5,Ae(la(n,c,.5),.58)),b.addColorStop(1,Ae(c,.86)),e.save(),e.globalCompositeOperation="screen";for(let x=0;x<l;x++){const w=x*1.65,k=l===1||x===1;e.beginPath();for(let I=0;I<=v;I++){const P=I/v,T=Math.sin(P*Math.PI),S=Math.sin(P*15-r*2.8+w)*(k?5.5:12.5)*T,C=g(P,S);I===0?e.moveTo(C.x,C.y):e.lineTo(C.x,C.y)}e.strokeStyle=b,e.lineWidth=k?1.85:.95,e.stroke()}for(let x=2;x<=12;x+=2){const w=x/14,k=g(w,0),I=x===7?7:3.5;e.strokeStyle=Ae(la(n,c,w),x===7?.65:.32),e.lineWidth=1,e.beginPath(),e.moveTo(k.x-m*I,k.y-u*I),e.lineTo(k.x+m*I,k.y+u*I),e.stroke()}const y=r-this.pulseStart;for(const x of[1,-1]){const w=(r*.22+(x<0?.5:0))%1,k=x>0?w:1-w,I=g(k,Math.sin(k*15-r*2.8)*3.5*Math.sin(k*Math.PI)),P=e.createRadialGradient(I.x,I.y,0,I.x,I.y,18);P.addColorStop(0,"rgba(235, 255, 248, 0.92)"),P.addColorStop(.45,Ae(x>0?n:c,.36)),P.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=P,e.beginPath(),e.arc(I.x,I.y,18,0,kt),e.fill()}if(y>=0&&y<1.6){const x=1-y/1.6,w=g(x,0),k=Math.sin((1-x)*Math.PI),I=e.createRadialGradient(w.x,w.y,0,w.x,w.y,28);I.addColorStop(0,`rgba(255, 250, 232, ${(k*.95).toFixed(3)})`),I.addColorStop(.5,Ae(c,k*.42)),I.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=I,e.beginPath(),e.arc(w.x,w.y,28,0,kt),e.fill()}e.restore()}drawPanelCoupler(e,s,a,o,i){const r=.72+.28*Math.sin(i*2.1);e.save(),e.strokeStyle=Ae(o,.78*r),e.lineWidth=1.4,e.beginPath(),e.moveTo(s-10,a),e.lineTo(s+2,a),e.moveTo(s+2,a-16),e.lineTo(s+2,a+16),e.stroke(),e.fillStyle="rgba(232, 255, 246, 0.95)",e.beginPath(),e.arc(s-2,a,3.4,0,kt),e.fill(),e.restore()}renderFrame(){const e=this.width,s=this.height;if(e<10||s<10)return;const a=this.ctx;a.clearRect(0,0,e,s);const o=this.countCommsEntries();this.lastEntryCount>=0&&o>this.lastEntryCount&&(this.pulseStart=this.elapsed),this.lastEntryCount=o;const i=this.host.getBoundingClientRect(),r=this.appRoot.querySelector("#comms-panel:not(.hidden)"),n=r?.getBoundingClientRect(),l=r?.querySelector(".comms-header")?.getBoundingClientRect(),h=document.querySelector("#live-tune-panel:not([hidden])")?.getBoundingClientRect(),p=h&&h.left<e*.35?h.right+28:e*.08,f=n?n.left-24:e*.62,m=Math.max(220,f-p),u=p+m*.44,v=s*.44;this.applyOpticsZoom(u,v);const g=n?n.left-i.left:e*.66,b=l?l.top-i.top+l.height*.5:n?n.top-i.top+32:s*.28,y=this.elapsed,x=[118,228,198],I=la([132,206,250],[248,192,118],this.warmth01),P=la([112,214,240],x,Math.min(1,.45+this.warmth01*.55));if(a.save(),a.globalAlpha=this.opacity,this.proposal==="sibling_ribbon_twin_orbit"){const T=u+Math.sin(y*.26)*Math.min(34,m*.09),S=v-Math.min(72,s*.095)+Math.cos(y*.22)*14,C=Math.max(p+64,u-Math.min(82,m*.22))+Math.sin(y*.19+1.4)*10,R=v+Math.min(92,s*.125)+Math.cos(y*.24)*8,oe=this.drawRotatingProbe(a,T,S,38,y,P,I,!1),V=this.drawRotatingProbe(a,C,R,26,-y*.72,I,P,!0);this.drawAdaptiveRibbon(a,V.portX,V.portY,oe.portX,oe.portY,y,I,P,3,-36),this.drawAdaptiveRibbon(a,T+30,S-8,g,b,y*.9,P,x,1,-24),this.drawPanelCoupler(a,g,b,x,y),a.font=`600 9.5px ${mi}`,a.textAlign="center",a.shadowColor="rgba(4, 8, 16, 0.92)",a.shadowBlur=8,a.fillStyle=Ae(P,.92),a.fillText("OTHER ME · 14.0m",T,S-54),a.fillStyle=Ae(I,.88),a.fillText("LOCAL RELAY",C,R+46)}else{const T=this.proposal==="sibling_ribbon_carrier",S=u+Math.sin(y*.28)*Math.min(28,m*.08),C=v-Math.min(48,s*.06)+Math.cos(y*.22)*16,R=this.drawRotatingProbe(a,S,C,T?42:48,y,P,I,T);this.drawAdaptiveRibbon(a,R.portX,R.portY,g-2,b,y,P,I,T?1:3,T?-14:-22),this.drawPanelCoupler(a,g,b,I,y),a.font=`600 9.5px ${mi}`,a.textAlign="center",a.shadowColor="rgba(4, 8, 16, 0.92)",a.shadowBlur=8,a.fillStyle=Ae(P,.94),a.fillText(T?"CARRIER · 14.0 LIGHT-MIN":"OTHER ME · 14.0 LIGHT-MIN",S,C-(T?58:66))}a.restore()}dispose(){this.disposed=!0,this.stopLoop(),this.resetOpticsZoom(),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}function er(){return{imageGrade:"original",overseerProposal:"original",overseerOverlay:"none",skyOverlay:"none",siblingOverlay:"none",minigameView:"0",minigameShell:"fullbleed",minigameGrade:"zeiss",dreamBiome:"original_2d",dreamFilter:"velvet_phosphene",dreamAtmosphere:"none",dreamLens:0,dreamPortraitOverlay:"none",cryoSubject:"original",cryoOverlay:"none",cryoTransition:"original",gradeStrength:100,cosmicOpacity:100,cosmicSpeed:1.2,overlayOpacity:100,dreamFilterIntensity:85,dreamSplitCompare:!1,dreamAutoGlide:!0,dreamSpeed:1,minigameShellOpacity:100}}const $n=Object.values(ms).flat().filter((t,e,s)=>s.findIndex(a=>a.id===t.id)===e).map(({id:t,label:e})=>({id:t,label:e})),Ns={imageGrade:{label:"Image tone",options:[{id:"original",label:"Original"},{id:"warm",label:"Warm lamplight"},{id:"cool",label:"Cool dusk"}]},overseerProposal:{label:"Phase proposal",options:$n},overseerOverlay:{label:"Optical overlay",options:Es.overseer_briefing},skyOverlay:{label:"Reticle",options:Es.sky_optics},siblingOverlay:{label:"Signal overlay",options:Ji.map(({id:t,label:e})=>({id:t,label:e}))},minigameView:{label:"View proposal",options:[{id:"0",label:"0 · Original Live Reticle"},{id:"hybrid",label:"H · Playable 3D Hybrid (Live)"},{id:"a",label:"A · 2D Layout Shell (Live Playable)"},{id:"b",label:"B · 3D WebGL Concept"},{id:"c",label:"C · 3D WebGL Concept (Alt)"},{id:"d",label:"D · 2D Lab Plate"}]},minigameShell:{label:"Instrument frame",options:Ni},minigameGrade:{label:"Optical lens",options:Vi},dreamBiome:{label:"Environment",options:Zi},dreamFilter:{label:"Image filter",options:Yi},dreamAtmosphere:{label:"Atmosphere",options:Ui.map(({id:t,label:e})=>({id:t,label:e.replace("Atmos: ","")}))},dreamLens:{label:"Lens",options:ji.map(({id:t,label:e})=>({id:t,label:e.replace("Lens: ","")}))},dreamPortraitOverlay:{label:"Portrait atmosphere",options:Es.dream_dialogue},cryoSubject:{label:"Background",options:qn(Xi,["original","gargantua_tidal","glass_nebula_eye"])},cryoOverlay:{label:"Cryo overlay",options:Es.hibernation},cryoTransition:{label:"Transition preview",options:Ki}},Fn={gradeStrength:{kind:"range",key:"gradeStrength",label:"Tone strength",min:0,max:100,step:5,unit:"%"},cosmicOpacity:{kind:"range",key:"cosmicOpacity",label:"3D opacity",min:20,max:100,step:5,unit:"%"},cosmicSpeed:{kind:"range",key:"cosmicSpeed",label:"Motion speed",min:.2,max:2,step:.1,unit:"×"},overlayOpacity:{kind:"range",key:"overlayOpacity",label:"Overlay opacity",min:15,max:100,step:5,unit:"%"},dreamFilterIntensity:{kind:"range",key:"dreamFilterIntensity",label:"Filter intensity",min:0,max:100,step:5,unit:"%"},dreamSplitCompare:{kind:"toggle",key:"dreamSplitCompare",label:"Split Before / After"},dreamAutoGlide:{kind:"toggle",key:"dreamAutoGlide",label:"Auto-Glide"},dreamSpeed:{kind:"range",key:"dreamSpeed",label:"Motion speed",min:.2,max:2,step:.1,unit:"×"},minigameShellOpacity:{kind:"range",key:"minigameShellOpacity",label:"Frame opacity",min:20,max:100,step:5,unit:"%"}};function qn(t,e){return t.filter(({id:s})=>e.includes(s))}const Bn=[{label:"Whisper steam",values:{dreamPortraitOverlay:"dream_motes_whisper"}},{label:"Warm candle motes",values:{dreamPortraitOverlay:"dream_motes_warm"}},{label:"Watercolor aura",values:{dreamPortraitOverlay:"dream_motes_halo"}}],Qs={opening:{fields:[],looks:[]},intake:{fields:[],looks:[]},title:{fields:[],looks:[]},overseer_handoff:{fields:[],looks:[]},overseer_briefing:{fields:["overseerProposal"],looks:[]},overseer_audit:{fields:["overseerOverlay","imageGrade"],looks:[{label:"Glass calipers",values:{overseerOverlay:"overseer_zeiss_glass"}},{label:"Cool light",values:{imageGrade:"cool"}}]},sky_optics:{fields:["skyOverlay"],looks:[{label:"Zeiss minimal ring",values:{skyOverlay:"sky_zeiss"}}]},sibling_comms:{fields:["siblingOverlay"],looks:[{label:"Proposal A · Anchored Orbital Relay",values:{siblingOverlay:"sibling_ribbon_anchored"}},{label:"Proposal B · Deep-Zoom Twin Probe Tether",values:{siblingOverlay:"sibling_ribbon_twin_orbit"}},{label:"Proposal C · Precision Optical Carrier",values:{siblingOverlay:"sibling_ribbon_carrier"}}]},minigame:{fields:["minigameView","minigameShell","minigameGrade"],looks:[]},dream_hub:{fields:["dreamBiome","dreamFilter","dreamAtmosphere","dreamLens"],looks:[{label:"Sakura observatory",values:{dreamBiome:"amber_sakura_observatory"}},{label:"Cloud-step temple",values:{dreamBiome:"floating_cloud_temple",dreamAtmosphere:"none"}},{label:"Three-sun plain",values:{dreamBiome:"trisol_syzygy_plain",dreamAtmosphere:"none"}}]},dream_dialogue:{fields:["dreamPortraitOverlay"],looks:Bn},hibernation:{fields:["cryoSubject","cryoOverlay","cryoTransition"],looks:[{label:"Cryo interferometer",values:{cryoOverlay:"instrument_quantum_interferometer"}},{label:"Tidal horizon",values:{cryoSubject:"gargantua_tidal"}},{label:"Sleep Dive (Iris)",values:{cryoTransition:"sleep_dive"}}]},ending:{fields:[],looks:[]}},tr="i1419_live_tune_scenes_v3";function On(){try{const t=localStorage.getItem(tr);return t?JSON.parse(t)??{}:{}}catch{return{}}}function Wn(){try{localStorage.removeItem(tr)}catch{}}function ko(t,e){return t==="0"||t==="a"||t==="hybrid"?!0:e?!!Ks(e).choices.find(s=>s.key===t)?.liveVariantMode:!1}function bs(t,e,s){return Qs[t].fields.filter(a=>a==="cryoOverlay"?e.cryoSubject==="original":t==="minigame"?a==="minigameShell"?ko(e.minigameView,s):a==="minigameGrade"?(e.minigameView==="b"||e.minigameView==="c")&&!ko(e.minigameView,s):!0:!0)}function Ot(t,e,s){const a=[];switch(t){case"opening":case"title":break;case"overseer_briefing":e.overseerProposal!=="original"&&a.push("cosmicOpacity","cosmicSpeed");break;case"overseer_audit":e.overseerOverlay!=="none"&&a.push("overlayOpacity"),e.imageGrade!=="original"&&a.push("gradeStrength");break;case"overseer_handoff":e.imageGrade!=="original"&&a.push("gradeStrength");break;case"sky_optics":e.skyOverlay!=="none"&&a.push("overlayOpacity");break;case"sibling_comms":e.siblingOverlay!=="none"&&a.push("overlayOpacity","cosmicSpeed");break;case"dream_dialogue":e.dreamPortraitOverlay!=="none"&&a.push("overlayOpacity");break;case"dream_hub":a.push("dreamFilterIntensity","dreamSplitCompare","dreamAutoGlide","dreamSpeed");break;case"hibernation":e.cryoSubject!=="original"&&a.push("cosmicOpacity","cosmicSpeed"),e.cryoOverlay!=="none"&&a.push("overlayOpacity");break;case"minigame":ko(e.minigameView,s)&&e.minigameShell!=="fullbleed"&&a.push("minigameShellOpacity");break}return a.map(o=>Fn[o])}function Hn(t,e,s){const a={};for(const o of Qs[t].fields)a[o]=e[o];for(const o of Ot(t,e,s))a[o.key]=e[o.key];return a}function ds(t,e,s,a){const o=bs(t,e,a),i=bs(t,s,a);if(o.length!==i.length||o.some((c,l)=>c!==i[l])||!o.every(c=>e[c]===s[c]))return!1;const r=Ot(t,e,a),n=Ot(t,s,a);return r.length!==n.length||r.some((c,l)=>c.key!==n[l].key)?!1:r.every(c=>e[c.key]===s[c.key])}function Gn(t){return Qs[t].fields.slice(0,1)}function Vn(t,e,s){return t==="overseer_briefing"?s==="anim_aperture"||s==="anim_epochs"||s==="anim_shell":t==="hibernation"?e.cryoTransition!=="original":!1}function ca(t,e,s,a){if(t==="overseerProposal"&&s){const o=new Set(qa(s).map(i=>i.id));return Ns[t].options.filter(({id:i})=>o.has(String(i)))}if(t==="minigameView"){const o=Ks(a??"wave_shaper"),i=o.choices.map(r=>({id:r.key,label:r.key==="0"?"0 · Original Live Reticle":`${r.badge} · ${r.name} (${r.dimension})`}));return o.hybrid&&i.splice(1,0,{id:"hybrid",label:`${o.hybrid.badge} · ${o.hybrid.name} (3D LIVE)`}),i}return Ns[t].options}function sr(t){return t<.1?2:t<1?1:0}function Nn(t,e,s,a,o){const i=typeof t=="number"?t:Number(t);if(!Number.isFinite(i))return e;const r=Math.min(a,Math.max(s,i)),n=Math.round(r/o)*o;return Number(n.toFixed(sr(o)))}function Mo(t,e){return t.kind==="toggle"?e?"On":"Off":`${(typeof e=="number"?e:Number(e)).toFixed(sr(t.step))}${t.unit}`}function ze(t,e={},s,a){const o=er(),i=Object.fromEntries(Qs[t].fields.filter(l=>(l==="overseerProposal"&&s?qa(s).map(h=>h.id):Ns[l].options.map(h=>h.id)).includes(e[l])).map(l=>[l,e[l]])),r={...o,...i},n=bs(t,r,a),c={...o,...Object.fromEntries(n.map(l=>[l,r[l]]))};for(const l of Ot(t,c,a)){const d=e[l.key];l.kind==="range"?c[l.key]=Nn(d,o[l.key],l.min,l.max,l.step):c[l.key]=typeof d=="boolean"?d:o[l.key]}return c}const Un=[{id:"phantom_spouse",label:"Former Partner"},{id:"phantom_younger_self",label:"Younger Self"},{id:"phantom_parent",label:"Elder Parent"},{id:"phantom_afternoon_stranger",label:"Afternoon Stranger"},{id:"phantom_rival",label:"Academic Rival"},{id:"phantom_skeptic",label:"Old Skeptic"},{id:"phantom_technician",label:"Lab Technician"},{id:"phantom_waiting_room",label:"Clinic Acquaintance"}],jn={wave_spectrum:"Wave & Spectrum",gravity_orbits:"Gravity & Orbits",deep_sky_optics:"Deep-Sky Optics",horizon_survey:"Horizon & Survey"},Yn=[{id:"opening",typeId:"opening",label:"Opening Breath",shortLabel:"Opening Breath",sectionKey:"opening"},{id:"intake",typeId:"opening",label:"Intake Assistant",shortLabel:"Intake Assistant",sectionKey:"intake"},{id:"overseer_handoff",typeId:"opening",label:"Transfer Standby",shortLabel:"Transfer Standby",sectionKey:"overseer_handoff"},{id:"title",typeId:"opening",label:"Title Screen",shortLabel:"Title Screen",sectionKey:"title"}],Xn=[{id:"overseer_transfer",typeId:"overseer",label:"01 · Archive Transfer",shortLabel:"01 Transfer",sectionKey:"overseer_briefing_anim_transfer",briefingPhase:"anim_transfer"},{id:"overseer_epochs",typeId:"overseer",label:"02 · Deep Time",shortLabel:"02 Deep Time",sectionKey:"overseer_briefing_anim_epochs",briefingPhase:"anim_epochs"},{id:"overseer_shell",typeId:"overseer",label:"03 · Survey Baseline",shortLabel:"03 Survey Net",sectionKey:"overseer_briefing_anim_shell",briefingPhase:"anim_shell"},{id:"overseer_blind_clock",typeId:"overseer",label:"04 · Caretaker Boundary",shortLabel:"04 Boundary",sectionKey:"overseer_briefing_anim_blind_clock",briefingPhase:"anim_blind_clock"},{id:"overseer_aperture",typeId:"overseer",label:"05 · Opening the Aperture",shortLabel:"05 Aperture",sectionKey:"overseer_briefing_anim_aperture",briefingPhase:"anim_aperture"},{id:"overseer_audit",typeId:"overseer",label:"06 · Dream Audit Interrogation",shortLabel:"06 Dream Audit",sectionKey:"overseer_audit"}],Zn=[{id:"sky_s1",typeId:"sky",label:"Shift 1 · Local Cluster",shortLabel:"Shift 1",sectionKey:"sky_optics",shift:1},{id:"sky_s2",typeId:"sky",label:"Shift 2 · Dust Penetration",shortLabel:"Shift 2",sectionKey:"sky_optics",shift:2},{id:"sky_s3",typeId:"sky",label:"Shift 3 · Antipodal Facet",shortLabel:"Shift 3",sectionKey:"sky_optics",shift:3},{id:"sky_s4",typeId:"sky",label:"Shift 4 · Desynchronization",shortLabel:"Shift 4",sectionKey:"sky_optics",shift:4},{id:"sky_s5",typeId:"sky",label:"Shift 5 · Off-Center Proof",shortLabel:"Shift 5",sectionKey:"sky_optics",shift:5},{id:"sky_s6",typeId:"sky",label:"Shift 6 · Carrier & Freeze",shortLabel:"Shift 6",sectionKey:"sky_optics",shift:6}],Kn=[{id:"comms_s1_first",typeId:"comms",label:"Shift 1 · First Call",shortLabel:"S1 First Call",sectionKey:"sibling_comms_intro_sibling_first_call",commsKnot:"intro_sibling_first_call"},{id:"comms_s1_second",typeId:"comms",label:"Shift 1 · Second Call",shortLabel:"S1 Second Call",sectionKey:"sibling_comms_intro_sibling_second_call",commsKnot:"intro_sibling_second_call"},{id:"comms_hub",typeId:"comms",label:"Sibling Comms Hub",shortLabel:"Comms Hub",sectionKey:"sibling_comms_sibling_comms_hub",commsKnot:"sibling_comms_hub"},{id:"comms_s2_wake",typeId:"comms",label:"Shift 2 · Waking Call",shortLabel:"S2 Waking Call",sectionKey:"sibling_comms_shift2_wake",commsKnot:"shift2_wake"},{id:"comms_future_echo",typeId:"comms",label:"Future Humanity Echo",shortLabel:"Future Echo",sectionKey:"sibling_comms_future_echo"}],ar=Un.map(t=>({id:`dream_${t.id.replace(/^phantom_/,"")}`,typeId:"dream_dialogue",label:t.label,shortLabel:t.label,sectionKey:`dream_dialogue_${t.id}`,personaId:t.id})),Qn=[{id:"dream_hub_s1",typeId:"dream_hub",label:"Shift 1 · Calm Cloud",shortLabel:"S1 Calm Cloud",sectionKey:"dream_hub",shift:1},{id:"dream_hub_s3",typeId:"dream_hub",label:"Shift 3 · Mid Crack Bleed",shortLabel:"S3 Mid Bleed",sectionKey:"dream_hub",shift:3},{id:"dream_hub_s6",typeId:"dream_hub",label:"Shift 6 · Deep Anomaly Bleed",shortLabel:"S6 Deep Bleed",sectionKey:"dream_hub",shift:6}],Jn=Vs.map(t=>({id:`mg_${t.id}`,typeId:"minigames",label:`${t.code} · ${t.title}`,shortLabel:`${t.code} · ${t.title}`,sectionKey:`minigame_${t.id}`,groupLabel:jn[t.group],minigameId:t.id})),el=[{id:"cryo_sleep",typeId:"cryo",label:"Cryo Sleep Interlude",shortLabel:"Cryo Sleep",sectionKey:"hibernation"},{id:"transition_sleep_dive",typeId:"cryo",label:"Transition · Sleep Dive",shortLabel:"Sleep Dive",sectionKey:"hibernation",transitionId:"sleep_dive"},{id:"transition_memory_crossing",typeId:"cryo",label:"Transition · Memory Crossing",shortLabel:"Memory Crossing",sectionKey:"hibernation",transitionId:"memory_crossing"}],tl=[{id:"endgame_composer",typeId:"endgame",label:"Shift 6 · Signal Composer",shortLabel:"Signal Composer",sectionKey:"ending_signal_composer",endingMode:"composer"},{id:"endgame_cinema_warm",typeId:"endgame",label:"Cinema · Warm Sweet Spot",shortLabel:"Cinema · Warm",sectionKey:"ending_cinema_ending_sweet_spot",endingMode:"cinema_warm"},{id:"endgame_cinema_cold",typeId:"endgame",label:"Cinema · Cold Complete",shortLabel:"Cinema · Cold",sectionKey:"ending_cinema_ending_cold_complete",endingMode:"cinema_cold"},{id:"ending_sweet_spot",typeId:"endgame",label:"Ending · Warm Sweet Spot",shortLabel:"Ending · Warm",sectionKey:"ending_ending_sweet_spot",endingMode:"ending_sweet_spot"},{id:"ending_cold_complete",typeId:"endgame",label:"Ending · Cold Complete",shortLabel:"Ending · Cold",sectionKey:"ending_ending_cold_complete",endingMode:"ending_cold_complete"},{id:"ending_whole_incomplete",typeId:"endgame",label:"Ending · Whole Incomplete",shortLabel:"Ending · Incomplete",sectionKey:"ending_ending_whole_incomplete",endingMode:"ending_whole_incomplete"}],us=[{id:"opening",order:1,shortLabel:"1 · Prologue & Title",title:"1 · Prologue & Title",description:"Opening breath, intake assistant, transfer standby, and title screen.",scenes:Yn},{id:"overseer",order:2,shortLabel:"2 · Overseer",title:"2 · Overseer Briefing",description:"5 briefing phases plus dream audit interrogation.",scenes:Xn},{id:"sky",order:3,shortLabel:"3 · Sky Optics",title:"3 · Sky Optics",description:"Zeiss sky aperture across Shifts 1–6 and target slew preview.",scenes:Zn},{id:"comms",order:4,shortLabel:"4 · Sibling Comms",title:"4 · Sibling Comms",description:"14-light-minute relay calls and Future Humanity Echo.",scenes:Kn},{id:"dream_dialogue",order:5,shortLabel:"5 · Dream Portraits",title:"5 · Dream Portraits",description:"All 8 wiped-impasto personas, motes, warmth, and pruned state.",scenes:ar},{id:"dream_hub",order:6,shortLabel:"6 · Dream Worlds",title:"6 · Dream Worlds",description:"2D dream cloud vs 17 3D worlds across shift crack-bleed tiers.",scenes:Qn},{id:"minigames",order:7,shortLabel:"7 · Minigames (21)",title:"7 · Minigames (21)",description:"All 21 optical instruments with live 0 / A / B / C / D proposals.",scenes:Jn},{id:"cryo",order:8,shortLabel:"8 · Cryo & Transitions",title:"8 · Cryo & Transitions",description:"Hibernation backdrop, interferometer, and replayable transitions.",scenes:el},{id:"endgame",order:9,shortLabel:"9 · Endgame & Endings",title:"9 · Endgame & Endings",description:"Shift 6 Signal Composer, finale cinema, and all 3 ending cards.",scenes:tl}],or=us.flatMap(t=>t.scenes),De=new Map(or.map(t=>[t.id,t])),sl=new Map(us.map(t=>[t.id,t])),al={opening:{typeId:"opening",defaultSceneId:"opening"},wake:{typeId:"opening",defaultSceneId:"opening"},prologue:{typeId:"opening",defaultSceneId:"opening"},intake:{typeId:"opening",defaultSceneId:"intake"},title:{typeId:"opening",defaultSceneId:"title"},cosmos:{typeId:"opening",defaultSceneId:"title"},overseer:{typeId:"overseer",defaultSceneId:"overseer_transfer"},briefing:{typeId:"overseer",defaultSceneId:"overseer_transfer"},overseer_briefing:{typeId:"overseer",defaultSceneId:"overseer_transfer"},sky:{typeId:"sky",defaultSceneId:"sky_s1"},sky_optics:{typeId:"sky",defaultSceneId:"sky_s1"},optics:{typeId:"sky",defaultSceneId:"sky_s1"},reticles:{typeId:"sky",defaultSceneId:"sky_s1"},comms:{typeId:"comms",defaultSceneId:"comms_hub"},sibling:{typeId:"comms",defaultSceneId:"comms_hub"},sibling_comms:{typeId:"comms",defaultSceneId:"comms_hub"},1420:{typeId:"comms",defaultSceneId:"comms_hub"},dream_dialogue:{typeId:"dream_dialogue"},portraits:{typeId:"dream_dialogue"},dream_portraits:{typeId:"dream_dialogue"},dream_hub:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},dream_worlds:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},dreams:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},cloud:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},minigames:{typeId:"minigames"},minigame:{typeId:"minigames"},instruments:{typeId:"minigames"},cryo:{typeId:"cryo",defaultSceneId:"cryo_sleep"},hibernation:{typeId:"cryo",defaultSceneId:"cryo_sleep"},transitions:{typeId:"cryo",defaultSceneId:"transition_sleep_dive"},sleep:{typeId:"cryo",defaultSceneId:"cryo_sleep"},endgame:{typeId:"endgame",defaultSceneId:"endgame_composer"},ending:{typeId:"endgame",defaultSceneId:"ending_sweet_spot"},endings:{typeId:"endgame",defaultSceneId:"ending_sweet_spot"},composer:{typeId:"endgame",defaultSceneId:"endgame_composer"}};function ir(t){return De.get(t)}function xs(t){return sl.get(t)?.scenes??[]}function ol(t){const e=new URLSearchParams(t),s=e.get("scene")?.trim().toLowerCase()??"",a=e.get("area")?.trim().toLowerCase()??"",o=e.get("mg")?.trim().toLowerCase()??"";if(s&&De.has(s)){const i=De.get(s);return{typeId:i.typeId,sceneId:i.id}}if(a){const i=al[a];if(!i)return null;if(i.typeId==="minigames"&&o){const c=De.get(`mg_${o}`);if(c)return{typeId:"minigames",sceneId:c.id}}const r=xs(i.typeId),n=i.defaultSceneId&&De.has(i.defaultSceneId)?i.defaultSceneId:r[0]?.id;return n?{typeId:i.typeId,sceneId:n}:null}return o&&De.has(`mg_${o}`)?{typeId:"minigames",sceneId:`mg_${o}`}:null}function Ds(t){switch(t){case"opening":case"intake":case"title":case"overseer_handoff":return"opening";case"overseer_briefing":case"overseer_audit":return"overseer";case"sky_optics":return"sky";case"sibling_comms":return"comms";case"dream_dialogue":return"dream_dialogue";case"dream_hub":return"dream_hub";case"minigame":return"minigames";case"hibernation":return"cryo";case"ending":return"endgame"}}function il(t,e,s){if(t.id==="sky_optics"){const o=Math.max(1,Math.min(6,Math.round(e)));return De.get(`sky_s${o}`)}if(t.id==="dream_hub")return s&&De.get(s)?.typeId==="dream_hub"?De.get(s):e>=5?De.get("dream_hub_s6"):e>=3?De.get("dream_hub_s3"):De.get("dream_hub_s1");if(t.id==="hibernation")return s&&De.get(s)?.typeId==="cryo"?De.get(s):De.get("cryo_sleep");if(t.id==="minigame"&&t.activeMinigameId)return De.get(`mg_${t.activeMinigameId}`);const a=or.find(o=>o.sectionKey===t.key);return a||(t.id==="sibling_comms"?De.get("comms_hub"):t.id==="dream_dialogue"?ar[0]:t.id==="ending"?De.get("ending_sweet_spot"):xs(Ds(t.id))[0])}function G(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const rl=[{id:"minigame_concept",label:"Minigame Concepts"},{id:"minigame_shell",label:"Instrument Frames"},{id:"minigame_lens",label:"Optical Lenses"},{id:"dream_stage",label:"Dream Stages"},{id:"dream_effect",label:"Dream Effects"},{id:"optical_overlay",label:"Overlays & Transitions"}];function nl(){const t=[];t.push({id:"cosmic:title_black_hole",category:"optical_overlay",label:"Relativistic Black Hole (Title Event Horizon)",subtitle:"Parked from Title Screen (0.70×, 18° offset)",description:"Real-time relativistic gravitational-lensing black hole moved out of Title Screen for future reuse.",originSceneId:"title",originLabel:"Title Screen",dimensionBadge:"3D SHADER",previewPatch:{},previewSectionId:"title",defaultParked:!0,customPreviewAction:"title_black_hole"});for(const e of Vs){const s=`mg_${e.id}`;e.hybrid&&t.push({id:`mg_concept:${e.id}:hybrid`,category:"minigame_concept",label:`${e.code} · ${e.hybrid.name}`,subtitle:e.title,description:e.hybrid.summary,originSceneId:s,originLabel:`${e.code} · ${e.title}`,dimensionBadge:"3D LIVE",previewPatch:{minigameView:"hybrid",minigameShell:e.hybrid.recommendedShell??"fullbleed"},previewSectionId:"minigame"});for(const a of e.choices)a.key!=="0"&&t.push({id:`mg_concept:${e.id}:${a.key}`,category:"minigame_concept",label:`${e.code} ${a.badge} · ${a.name}`,subtitle:e.title,description:a.summary,originSceneId:s,originLabel:`${e.code} · ${e.title}`,dimensionBadge:a.dimension,previewPatch:{minigameView:a.key,...a.recommendedShell?{minigameShell:a.recommendedShell}:{}},previewSectionId:"minigame"});for(const a of e.vaultConcepts??[])t.push({id:`mg_concept:${e.id}:${a.key}`,category:"minigame_concept",label:`${e.code} ${a.badge} · ${a.name}`,subtitle:`${e.title} (Moved to Vault)`,description:a.summary,originSceneId:s,originLabel:`${e.code} · ${e.title}`,dimensionBadge:a.dimension,previewPatch:{minigameView:a.key,...a.recommendedShell?{minigameShell:a.recommendedShell}:{}},previewSectionId:"minigame",defaultParked:!0})}for(const e of Ni)e.id!=="fullbleed"&&t.push({id:`mg_shell:${e.id}`,category:"minigame_shell",label:`${e.badge} · ${e.label}`,subtitle:"Reusable Instrument Frame",description:e.shortDesc,originSceneId:null,originLabel:"Minigames (Shared Frame)",dimensionBadge:"FRAME",previewPatch:{minigameShell:e.id},previewSectionId:"minigame"});for(const e of Vi)e.id!=="zeiss"&&t.push({id:`mg_lens:${e.id}`,category:"minigame_lens",label:e.label.replace(/^✦\s*/,""),subtitle:"Minigame Optical Lens Shader",description:e.shortDesc,originSceneId:null,originLabel:"Minigames (3D Lens Grade)",dimensionBadge:"LENS",previewPatch:{minigameGrade:e.id},previewSectionId:"minigame"});for(const e of Zi)e.id!=="original_2d"&&t.push({id:`dream_stage:${e.id}`,category:"dream_stage",label:e.label.replace(/^3D\s*·\s*/,""),subtitle:"Decoupled 3D Dream Stage",description:"Standalone 3D environment geometry compatible with any Dream Effect.",originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"STAGE",previewPatch:{dreamBiome:e.id},previewSectionId:"dream_hub"});for(const e of Yi)t.push({id:`dream_filter:${e.id}`,category:"dream_effect",label:e.label,subtitle:"Decoupled Dream Post-Process Shader",description:e.shortDesc,originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"SHADER",previewPatch:{dreamFilter:e.id},previewSectionId:"dream_hub"});for(const e of Ui)e.id!=="none"&&t.push({id:`dream_atmo:${e.id}`,category:"dream_effect",label:e.label.replace(/^Atmos:\s*/,""),subtitle:"Dream Atmosphere Layer",description:"Floating environmental particle/phenomenon layer independent of stage.",originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"ATMOS",previewPatch:{dreamAtmosphere:e.id},previewSectionId:"dream_hub"});for(const e of ji)e.id!==0&&t.push({id:`dream_lens:${e.id}`,category:"dream_effect",label:e.label.replace(/^Lens:\s*/,""),subtitle:"Dream Camera Distortion Lens",description:"Standalone geometric lens warp decoupled from the 3D dream stage.",originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"LENS",previewPatch:{dreamLens:e.id},previewSectionId:"dream_hub"});for(const[e,s]of Object.entries(Es)){const a=e;for(const o of s){if(o.id==="none")continue;const i=a==="sky_optics"?{skyOverlay:o.id}:a==="dream_dialogue"?{dreamPortraitOverlay:o.id}:a==="hibernation"?{cryoOverlay:o.id}:{overseerOverlay:o.id};t.push({id:`overlay:${a}:${o.id}`,category:"optical_overlay",label:o.label,subtitle:`Overlay (${a})`,description:"Reusable canvas optical overlay layer.",originSceneId:a==="sky_optics"?"sky_s1":a==="hibernation"?"cryo_sleep":null,originLabel:a.replace(/_/g," "),dimensionBadge:"OVERLAY",previewPatch:i,previewSectionId:a})}}for(const e of Ji)e.id!=="none"&&t.push({id:`sibling:${e.id}`,category:"optical_overlay",label:e.label,subtitle:"Sibling Comms Signal Overlay",description:e.desc,originSceneId:"comms_hub",originLabel:"Sibling Comms",dimensionBadge:"SIGNAL",previewPatch:{siblingOverlay:e.id},previewSectionId:"sibling_comms"});for(const e of Xi)e.id!=="original"&&t.push({id:`cosmic:${e.id}`,category:"optical_overlay",label:e.label,subtitle:"3D Cosmic Background Subject",description:"Reusable 3D astronomical backdrop.",originSceneId:"cryo_sleep",originLabel:"Cryo & Transitions",dimensionBadge:"3D BG",previewPatch:{cryoSubject:e.id},previewSectionId:"hibernation"});for(const e of Ki)e.id!=="original"&&t.push({id:`transition:${e.id}`,category:"optical_overlay",label:e.label,subtitle:"Screen Transition Shader",description:"Reusable scene transition effect.",originSceneId:"cryo_sleep",originLabel:"Cryo & Transitions",dimensionBadge:"TRANSITION",previewPatch:{cryoTransition:e.id},previewSectionId:"hibernation"});return t}const Os=nl(),Ee=new Map(Os.map(t=>[t.id,t]));function oo(t){return Ee.get(t)}function io(t,e){if(t.id==="minigame"&&t.activeMinigameId){if(e.minigameView!=="0"){const s=Ee.get(`mg_concept:${t.activeMinigameId}:${e.minigameView}`);if(s)return s}return(e.minigameView==="b"||e.minigameView==="c")&&e.minigameGrade!=="zeiss"?Ee.get(`mg_lens:${e.minigameGrade}`):e.minigameShell!=="fullbleed"?Ee.get(`mg_shell:${e.minigameShell}`):void 0}if(t.id==="dream_hub")return e.dreamBiome!=="original_2d"?Ee.get(`dream_stage:${e.dreamBiome}`):e.dreamAtmosphere!=="none"?Ee.get(`dream_atmo:${e.dreamAtmosphere}`):e.dreamLens!==0?Ee.get(`dream_lens:${e.dreamLens}`):e.dreamFilter!=="velvet_phosphene"?Ee.get(`dream_filter:${e.dreamFilter}`):void 0;if(t.id==="sibling_comms"&&e.siblingOverlay!=="none")return Ee.get(`sibling:${e.siblingOverlay}`);if(t.id==="sky_optics"&&e.skyOverlay!=="none")return Ee.get(`overlay:sky_optics:${e.skyOverlay}`);if(t.id==="dream_dialogue"&&e.dreamPortraitOverlay!=="none")return Ee.get(`overlay:dream_dialogue:${e.dreamPortraitOverlay}`);if(t.id==="overseer_audit"&&e.overseerOverlay!=="none")return Ee.get(`overlay:overseer_briefing:${e.overseerOverlay}`);if(t.id==="hibernation"){if(e.cryoSubject!=="original")return Ee.get(`cosmic:${e.cryoSubject}`);if(e.cryoOverlay!=="none")return Ee.get(`overlay:hibernation:${e.cryoOverlay}`);if(e.cryoTransition!=="original")return Ee.get(`transition:${e.cryoTransition}`)}}const ll="i1419_visual_vault_v1";class cl{overrides;storageKey;constructor(e=ll){this.storageKey=$i.scopedStorageName(e),this.overrides=this.load()}load(){try{const e=localStorage.getItem(this.storageKey);if(!e)return{};const s=JSON.parse(e);return s&&typeof s=="object"?s:{}}catch{return{}}}save(){try{localStorage.setItem(this.storageKey,JSON.stringify(this.overrides))}catch{}}getItemState(e){const s=Ee.get(e);if(!s)return;const a=this.overrides[e],o=s.defaultParked?"parked":"assigned",i=s.defaultParked||!s.originSceneId?[]:[s.originSceneId];return{item:s,status:a?.status??o,assignedSceneIds:a?[...a.assignedSceneIds]:i,note:a?.note??"",tags:a?[...a.tags]:[],updatedAt:a?.updatedAt??null}}isParked(e){const s=this.overrides[e];return s?s.status==="parked":!!Ee.get(e)?.defaultParked}parkedCount(){let e=0;for(const s of Os)this.isParked(s.id)&&e++;return e}parkedCountForScene(e){let s=0;for(const a of Os)a.originSceneId===e&&this.isParked(a.id)&&s++;return s}listParked(){return this.listAll({mode:"parked"})}listAll(e={mode:"all"}){const s=(e.query??"").trim().toLowerCase(),a=[];for(const o of Os){const i=this.getItemState(o.id);e.mode==="parked"&&i.status!=="parked"||e.category&&e.category!=="all"&&o.category!==e.category||s&&!`${o.label} ${o.subtitle} ${o.description} ${o.originLabel} ${i.note} ${i.tags.join(" ")}`.toLowerCase().includes(s)||a.push(i)}return a}parkItem(e,s={}){const a=this.getItemState(e);if(!a)return;const o=s.sourceSceneId?a.assignedSceneIds.filter(i=>i!==s.sourceSceneId):[...a.assignedSceneIds];return this.overrides[e]={status:"parked",assignedSceneIds:o,note:s.note!==void 0?s.note:a.note,tags:s.tags!==void 0?[...s.tags]:a.tags,updatedAt:new Date().toISOString()},this.save(),this.getItemState(e)}assignItem(e,s,a){const o=this.getItemState(e);if(!o)return;const i=o.assignedSceneIds.includes(s)?o.assignedSceneIds:[...o.assignedSceneIds,s];return this.overrides[e]={status:"assigned",assignedSceneIds:i,note:a!==void 0?a:o.note,tags:o.tags,updatedAt:new Date().toISOString()},this.save(),this.getItemState(e)}restoreToOrigin(e){if(Ee.get(e))return delete this.overrides[e],this.save(),this.getItemState(e)}updateNote(e,s,a){const o=this.getItemState(e);if(o)return this.overrides[e]={status:o.status,assignedSceneIds:o.assignedSceneIds,note:s,tags:a!==void 0?[...a]:o.tags,updatedAt:new Date().toISOString()},this.save(),this.getItemState(e)}clearAll(){for(const e of Object.keys(this.overrides))delete this.overrides[e];try{localStorage.removeItem(this.storageKey)}catch{}}}function dl(t){const{filter:e,entries:s,parkedCount:a,activeSceneLabel:o,editingNoteId:i}=t,r=Os.length,n=`
    <div class="ds-vault-modes" role="tablist" aria-label="Vault filter mode">
      <button type="button" class="ds-seg-btn ${e.mode==="parked"?"is-active":""}" data-vault-mode="parked">
        Parked (${a})
      </button>
      <button type="button" class="ds-seg-btn ${e.mode==="all"?"is-active":""}" data-vault-mode="all">
        All (${r})
      </button>
    </div>`,c=`
    <div class="ds-vault-cats" role="group" aria-label="Vault categories">
      <button type="button" class="ds-chip ${!e.category||e.category==="all"?"is-active":""}" data-vault-cat="all">All</button>
      ${rl.map(h=>`<button type="button" class="ds-chip ${e.category===h.id?"is-active":""}" data-vault-cat="${h.id}">${G(h.label)}</button>`).join("")}
    </div>`,l=s.length===0?`<div class="ds-empty-box">
        ${e.mode==="parked"?"No parked effects yet. Preview any non-default visual on a minigame or scene and click <strong>Park in Vault</strong> to unassign it for later reuse.":"No visual effects match this filter."}
      </div>`:s.slice(0,80).map(h=>{const{item:p,status:f,note:m}=h,u=f==="parked",v=i===p.id;return`<article class="ds-vault-card ${u?"is-parked":""}" data-vault-card="${G(p.id)}">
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
        </article>`}).join(""),d=s.length>80?`<div class="ds-vault-trunc">Showing first 80 of ${s.length}. Narrow with search or category chips.</div>`:"";return`<div class="ds-vault-wrap">
    <div class="ds-vault-intro">Freeform registry for cool effects that don’t fit their current game yet.</div>
    ${n}
    <input type="search" class="ds-search" data-vault-search placeholder="Search effects, shaders, stages…" value="${G(e.query??"")}" aria-label="Search visual vault" />
    ${c}
    <div class="ds-vault-list">${l}${d}</div>
  </div>`}function hl(t){const e=(a,o)=>`<button type="button" class="ds-seg-btn ${t.lod===a?"is-active":""}" data-ds-lod="${a}" aria-pressed="${t.lod===a}">${o}</button>`,s=(a,o)=>`<button type="button" class="ds-seg-btn ${t.frameMode===a?"is-active":""}" data-ds-frame-mode="${a}" aria-pressed="${t.frameMode===a}">${o}</button>`;return`
    <div class="ds-top-left">
      <button type="button" class="ds-icon-toggle" data-ds-toggle-rail aria-pressed="${t.railOpen}" title="Toggle scene browser">☰</button>
      <span class="ds-brand">Director Studio</span>
      <button type="button" class="ds-iso-pill ${t.previewIsolated?"is-isolated":"is-live"}" data-ds-toggle-isolated aria-pressed="${t.previewIsolated}" title="Toggle isolated preview save (keeps real player save untouched)">
        ${t.previewIsolated?"Preview Save · Isolated":"Preview Save · Live"}
      </button>
    </div>
    <div class="ds-top-center">
      <div class="ds-seg" role="group" aria-label="Studio detail level">
        ${e("cinema","1 · Cinema")}
        ${e("director","2 · Director")}
        ${e("qa","3 · Deep QA")}
      </div>
      <div class="ds-seg ds-frame-seg" role="group" aria-label="Viewport framing">
        ${s("macbook","MacBook")}
        ${s("16x9","16:9")}
        ${s("phone","Phone")}
      </div>
    </div>
    <div class="ds-top-right">
      <button type="button" class="ds-top-btn ${t.railOpen&&t.railTab==="vault"?"is-active":""}" data-ds-open-vault>
        Vault · ${t.parkedCount}
      </button>
      <button type="button" class="ds-top-btn is-gold ${t.queueOpen?"is-active":""}" data-ds-toggle-queue aria-pressed="${t.queueOpen}">
        Review · ${t.queueCount}
      </button>
      <button type="button" class="ds-top-btn" data-ds-lod="cinema" title="Collapse to full-screen game (Shift+T)">Hide</button>
    </div>
  `}function pl(t){const e=t.searchQuery.trim().toLowerCase(),s=us.map(a=>{const o=e?a.scenes.filter(c=>`${c.label} ${c.shortLabel} ${c.groupLabel??""} ${a.title}`.toLowerCase().includes(e)):a.scenes;if(e&&o.length===0)return"";const i=e.length>0||t.expandedAreas.has(a.id),r=a.scenes.filter(c=>t.recordedSceneIds.has(c.id)).length,n=i?`<div class="ds-tree-items">${o.map(c=>{const l=c.id===t.activeSceneId,d=t.recordedSceneIds.has(c.id),h=t.parkedCountByScene(c.id);return`<button type="button" class="ds-tree-item ${l?"is-active":""}" data-ds-jump-scene="${G(c.id)}" aria-current="${l?"true":"false"}">
            <span class="ds-tree-dot">${d?"✓":"·"}</span>
            <span class="ds-tree-label">${G(c.shortLabel)}</span>
            ${h>0?`<span class="ds-tree-parked" title="${h} parked effect(s)">${h}P</span>`:""}
          </button>`}).join("")}</div>`:"";return`<div class="ds-tree-group">
      <button type="button" class="ds-tree-head" data-ds-toggle-area="${a.id}" aria-expanded="${i}">
        <span class="ds-tree-caret">${i?"▾":"▸"}</span>
        <span class="ds-tree-title">${G(a.shortLabel)}</span>
        ${r>0?`<span class="ds-tree-count">${r}</span>`:""}
      </button>
      ${n}
    </div>`}).join("");return`<div class="ds-scenes-wrap">
    <input type="search" class="ds-search" data-ds-scene-search placeholder="Jump to scene…" value="${G(t.searchQuery)}" aria-label="Jump to scene" />
    <div class="ds-tree-list">${s||'<div class="ds-empty-box">No scenes match.</div>'}</div>
  </div>`}function ml(t){return`
    <div class="ds-tr-left">
      <span class="ds-status-chip ${t.statusKind==="recorded"?"is-recorded":t.statusKind==="preview"?"is-preview":"is-live"}">${G(t.statusText)}</span>
      <span class="ds-tr-scene">${G(t.sceneLabel)}</span>
      <span class="ds-tr-scale">${G(t.frameReadout)}</span>
    </div>
    <div class="ds-tr-right">
      ${t.canCompare?`<button type="button" class="ds-tr-btn ${t.comparing?"is-active":""}" data-ds-compare title="Hold to reveal current live build">${t.comparing?"Showing LIVE":"Hold to compare"}</button>`:""}
      ${t.canReplay?'<button type="button" class="ds-tr-btn" data-ds-replay>↻ Replay</button>':""}
      ${t.parkableLabel?`<button type="button" class="ds-tr-btn is-vault" data-ds-park-active title="Unassign & park ${G(t.parkableLabel)} in Freeform Visual Vault">Park in Vault</button>`:""}
      <button type="button" class="ds-tr-btn" data-ds-quick-f8 title="Capture pinned screenshot note (F8)">Note (F8)</button>
    </div>
  `}function da(t,e,s){const a=G(Ns[t].label);return s&&s.count>=3?`<div class="ds-field">
      <div class="ds-field-head"><span>${a}</span><small class="ds-field-count">${s.selectedIndex+1} / ${s.count}</small></div>
      <div class="ds-select-row">
        <button type="button" class="ds-step-btn" data-tune-field-step="${t}:-1" aria-label="Previous ${a}">‹</button>
        <select class="ds-select" data-tune-field="${t}" data-tune-focus="field-${t}">${e}</select>
        <button type="button" class="ds-step-btn" data-tune-field-step="${t}:1" aria-label="Next ${a}">›</button>
      </div>
    </div>`:`<label class="ds-field">
    <span>${a}</span>
    <select class="ds-select" data-tune-field="${t}" data-tune-focus="field-${t}">${e}</select>
  </label>`}function ro(t,e){const s=e[t.key];if(t.kind==="range")return`<div class="ds-range-row">
      <div class="ds-range-head">
        <span>${G(t.label)}</span>
        <output data-tune-fine-out="${t.key}">${G(Mo(t,s))}</output>
      </div>
      <input type="range" class="ds-range" min="${t.min}" max="${t.max}" step="${t.step}" value="${Number(s)}" data-tune-fine="${t.key}" aria-label="${G(t.label)}" />
    </div>`;const a=!!s;return`<button type="button" class="ds-toggle-row" data-tune-toggle="${t.key}" aria-pressed="${a}">
    <span>${G(t.label)}</span>
    <strong>${a?"On":"Off"}</strong>
  </button>`}function ul(t){const e=t.ctx.id==="dream_hub",s=t.primaryFields.filter(l=>l==="dreamBiome"),a=[...t.primaryFields,...t.advancedFields].filter(l=>l!=="dreamBiome"),o=t.looks.length>0?`<section class="ds-section">
        <div class="ds-sec-title">Choose a look</div>
        <div class="ds-look-list" role="group" aria-label="Preview a look">
          ${t.looks.map(l=>`<button type="button" class="ds-look-card ${l.isSelected?"is-selected":""} ${l.isParked?"is-parked":""}" data-tune-look="${G(l.id)}" aria-pressed="${l.isSelected}">
            <span class="ds-radio">${l.isSelected?"●":"○"}</span>
            <span class="ds-look-name">${G(l.label)}</span>
            ${l.isRecorded?'<span class="ds-badge is-rec">Recorded</span>':l.isParked?'<span class="ds-badge is-parked">Parked</span>':""}
          </button>`).join("")}
        </div>
      </section>`:"";let i="";if(e)i=`
      <section class="ds-section">
        <div class="ds-sec-title">Stage · 3D World</div>
        ${s.map(l=>da(l,t.fieldOptionsHtml(l),t.fieldMeta?.(l))).join("")}
      </section>
      <section class="ds-section">
        <div class="ds-sec-title">Effects Pipeline <small>(Decoupled)</small></div>
        ${a.map(l=>da(l,t.fieldOptionsHtml(l),t.fieldMeta?.(l))).join("")}
        ${t.fineControls.map(l=>ro(l,t.cfg)).join("")}
      </section>`;else{const l=bs(t.ctx.id,t.cfg,t.ctx.activeMinigameId),d=t.primaryFields.filter(f=>l.includes(f)&&(t.ctx.id!=="minigame"||f!=="minigameView")),h=t.advancedFields.filter(f=>l.includes(f)),p=Ot(t.ctx.id,t.cfg,t.ctx.activeMinigameId);d.length&&(i+=`<section class="ds-section">${d.map(f=>da(f,t.fieldOptionsHtml(f),t.fieldMeta?.(f))).join("")}</section>`),p.length<=2&&h.length===0&&p.length>0?i+=`<section class="ds-section">${p.map(f=>ro(f,t.cfg)).join("")}</section>`:(h.length>0||p.length>0)&&(i+=`<section class="ds-section">
        <button type="button" class="ds-collapse-btn" data-ds-toggle-adv aria-expanded="${t.advancedOpen}">
          ${t.advancedOpen?"▾":"▸"} Advanced controls (${h.length+p.length})
        </button>
        ${t.advancedOpen?`<div class="ds-adv-body">${h.map(f=>da(f,t.fieldOptionsHtml(f),t.fieldMeta?.(f))).join("")}${p.map(f=>ro(f,t.cfg)).join("")}</div>`:""}
      </section>`)}const r=[];t.skyTargets.length&&r.push(`<div class="ds-field">
      <span>Slew to target</span>
      <div class="ds-select-row">
        <button type="button" class="ds-step-btn" data-tune-sky-target-step="-1" aria-label="Previous sky target">‹</button>
        <select class="ds-select" data-tune-sky-target>
          <option value="">— Choose target —</option>
          ${t.skyTargets.map(l=>`<option value="${G(l.id)}">${G(l.label)}</option>`).join("")}
        </select>
        <button type="button" class="ds-step-btn" data-tune-sky-target-step="1" aria-label="Next sky target">›</button>
      </div>
    </div>`),t.showPruned&&r.push(`<button type="button" class="ds-toggle-row" data-tune-pruned aria-pressed="${t.activePruned}"><span>Pruned persona state</span><strong>${t.activePruned?"On":"Off"}</strong></button>`),t.showTransitions&&r.push(`<div class="ds-chip-row">
      <button type="button" class="ds-chip" data-tune-transition="sleep_dive">▶ Sleep Dive</button>
      <button type="button" class="ds-chip" data-tune-transition="memory_crossing">▶ Memory Crossing</button>
    </div>`),t.showWarmth&&r.push(`<div class="ds-range-row">
      <div class="ds-range-head"><span>Preview Warmth (isolated)</span><output data-tune-warmth-out>${t.warmthPct}%</output></div>
      <input type="range" class="ds-range" min="10" max="90" step="2" value="${t.warmthPct}" data-tune-warmth />
    </div>`);const n=r.length?`<section class="ds-section"><div class="ds-sec-title">Scene Context</div>${r.join("")}</section>`:"",c=t.toast?`<div class="ds-toast" role="status">
        <span>${G(t.toast)}</span>
        ${t.canUndo?'<button type="button" class="ds-link-btn" data-ds-undo>Undo</button>':""}
        <button type="button" class="ds-link-btn" data-tune-scene-step="1">Next scene →</button>
      </div>`:"";return`
    <header class="ds-insp-head">
      <div class="ds-insp-eyebrow">
        <span>${G(t.areaTitle)}</span>
        <span>${t.sceneIndex+1} / ${t.sceneCount}</span>
      </div>
      <h2 id="live-tune-scene" class="ds-insp-title">${G(t.sceneLabel)}</h2>
      <div class="ds-insp-status is-${t.statusTone}">${G(t.statusLine)}</div>
    </header>
    <div class="ds-insp-scroll">
      ${o}
      ${i}
      ${n}
      <section class="ds-section">
        <label class="ds-sec-title" for="ds-note-input">What should change?</label>
        <textarea id="ds-note-input" class="ds-textarea" data-tune-scene-note rows="3" placeholder="Dictate or type feedback for this scene…">${G(t.noteDraft)}</textarea>
      </section>
      ${c}
    </div>
    <footer class="ds-insp-foot">
      <button type="button" class="ds-cta-primary" data-ds-record-decision>
        <span>${G(t.primaryCtaLabel)}</span>
        <kbd>⌘↵</kbd>
      </button>
      <div class="ds-foot-row">
        <button type="button" class="ds-cta-secondary" data-ds-add-note>Add note only</button>
        ${t.parkableItem?`<button type="button" class="ds-cta-vault" data-ds-park-active title="Unassign ${G(t.parkableItem.label)} & move to Freeform Visual Vault">Park in Vault</button>`:""}
      </div>
      <div class="ds-foot-hint">Saved for the agent. Current build stays unchanged.</div>
    </footer>
  `}function fl(t){const e=[...t.items].sort((a,o)=>o.createdAtIso.localeCompare(a.createdAtIso)),s=e.length===0?'<div class="ds-empty-box">No items in the review queue yet. Record visual decisions, park effects in the Vault, or press <strong>F8</strong> for a pinned screenshot note.</div>':e.map(a=>{const o=a.directorReview,i=o?.kind??"note",r=i==="decision"?"DECISION":i==="vault_park"?"VAULT PARK":i==="vault_assign"?"VAULT ASSIGN":"F8 NOTE",n=o?o.sceneLabel:a.context.screenSummary,c=o?o.vaultItemLabel??o.lookLabel:a.categories.join(", ").toUpperCase()||"NOTE",l=t.thumbUrls.get(a.id),d=t.editingId===a.id;return`<article class="ds-q-card">
          <div class="ds-q-head">
            <span class="ds-q-badge is-${i}">${r}</span>
            <span class="ds-q-acts">
              ${o?.sceneId?`<button type="button" class="ds-mini-btn" data-ds-q-jump="${G(o.sceneId)}" title="Open scene">↗</button>`:""}
              <button type="button" class="ds-mini-btn" data-ds-q-edit="${G(a.id)}" title="Edit note">✎</button>
              <button type="button" class="ds-mini-btn" data-ds-q-del="${G(a.id)}" title="Delete">×</button>
            </span>
          </div>
          <div class="ds-q-body">
            ${l?`<img class="ds-q-thumb" src="${l}" alt="Screenshot for ${G(n)}" />`:""}
            <div class="ds-q-meta">
              <div class="ds-q-title">${G(n)}</div>
              <div class="ds-q-sub">${G(c)}</div>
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
    <div class="ds-insp-scroll">${s}</div>
    <footer class="ds-insp-foot">
      ${t.statusBanner?`<div class="ds-q-status" role="status">${G(t.statusBanner)}</div>`:""}
      <button type="button" class="ds-cta-primary" data-ds-export-prompt ${e.length===0?"disabled":""}>
        Copy Prompt · ${e.length} item${e.length===1?"":"s"}
      </button>
      <div class="ds-foot-row">
        <button type="button" class="ds-cta-secondary" data-ds-export-zip ${e.length===0?"disabled":""}>Download .zip</button>
        ${t.workspaceAvailable?`<button type="button" class="ds-cta-secondary" data-ds-export-workspace ${e.length===0?"disabled":""}>Save to Workspace</button>`:""}
      </div>
      <div class="ds-foot-hint">Copying never clears or mutates your queue.</div>
    </footer>
  `}const vl=new Map(Oo.map(t=>[t.id,t])),gl=new Map(Yr.minigames.map(t=>[t.id,{instrumentCode:t.instrumentCode,physicalPrinciple:t.physicalPrinciple}])),yl=["carina_rift_nebula","fomalhaut_glare_well","compact_binary_scale","tycho_echo_shell","einstein_cross_quasar"];function bl(t){const e={},s=[],a=[];for(const o of t){const i=vl.get(o);if(!i)continue;const r=gl.get(i.minigameId),n=`proof_${i.id}`;e[i.id]="clean",s.push(n),a.push({id:n,targetId:i.id,instrumentCode:r?.instrumentCode??"OPT",title:i.label,principle:r?.physicalPrinciple??i.postScanEcho?.dossierFinding??i.description,snippet:i.postScanEcho?.dossierFinding??i.description,grade:"clean"})}return{decodedGrades:e,proofFragments:s,proofDossier:a}}class xl{constructor(e){this.ui=e}haltAllSurfaces(){const e=this.ui.parts;e.timers.cancelAll(),e.dialogueFeed.clearReplyBeatTimer(),e.prologue.clearTimers(),e.sky.clearTimers(),e.comms.cancelProactiveTimer(),e.dreamCtl.clearTimers(),e.voice.stop(),e.instrument.isDiving=!1,e.instrument.activeTargetId=null,e.instrument.tearDown(),e.instrument.hideBrief(),e.minigameHost.setPaused(!1),e.r.showcase.setMinigameBackdropMode(null),e.r.showcase.setActive(!1);const s=e.root.querySelector("#minigame-overlay");s&&(s.classList.add("hidden"),delete s.dataset.minigameId),e.comms.closeSiblingComms(),e.comms.hideCommsToast();const a=e.root.querySelector("#comms-panel");a&&delete a.dataset.ltCommsKnot,e.root.querySelector("#future-panel")?.classList.add("hidden"),e.dreamCtl.hideOverseerPanel(),e.wakeupCanvas.setActive(!1),e.hibernationInterlude.hide(),e.endgameCinema.hide(),e.endingView.hide(),e.signalComposerView.close(),e.dreamWorld.setActive(!1),e.r.dream.setActive(!1)}applyEndgameState(e){const s=this.ui.parts,a=li.shifts.flatMap(l=>l.requiredTargets),o=li.shifts.filter(l=>l.shift<=5).flatMap(l=>l.requiredTargets),i=e==="cold_complete"?{humanity:22,maxHumanity:36,prunedPersonas:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],anomalyProgress:96,opticalFidelity:.96,primarySiblingH:76,secondarySiblingFound:!0,targetIds:Oo.map(l=>l.id),endingId:"ending_cold_complete",variant:"cold_complete"}:e==="whole_incomplete"?{humanity:90,maxHumanity:90,prunedPersonas:[],anomalyProgress:56,opticalFidelity:.55,primarySiblingH:26,secondarySiblingFound:!1,targetIds:[...new Set([...o,"epoch_trajectory_seam"])],endingId:"ending_whole_incomplete",variant:"incomplete"}:{humanity:72,maxHumanity:72,prunedPersonas:["phantom_afternoon_stranger"],anomalyProgress:84,opticalFidelity:.72,primarySiblingH:48,secondarySiblingFound:!0,targetIds:[...new Set([...a,...yl])],endingId:"ending_sweet_spot",variant:"warm_complete"},{decodedGrades:r,proofFragments:n,proofDossier:c}=bl(i.targetIds);return s.store.devPatch({shift:6,mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1,elapsedRealYears:27.5,scannedAnomalyIds:[...i.targetIds],decodedMinigameTargets:[...i.targetIds],decodedGrades:r,proofFragments:n,proofDossier:c,dreamPersonaCache:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],prunedPersonas:i.prunedPersonas,humanity:i.humanity,maxHumanity:i.maxHumanity,opticalFidelity:i.opticalFidelity,anomalyProgress:i.anomalyProgress,primarySiblingH:i.primarySiblingH,secondarySiblingFound:i.secondarySiblingFound,wavelengthNm:1460,composedSignal:null,endingId:i.endingId,endingVariant:i.variant}),i.endingId}jumpToScene(e,s={}){const a=ir(e);if(!a)return;const o=this.ui.parts;if(a.typeId==="overseer"&&a.briefingPhase&&o.store.getState().mode==="boot"&&o.bootView.getVisualMode()==="prologue_wakeup")return o.wakeupCanvas.setPhase(a.briefingPhase),o.voice.stop(),a;switch(this.haltAllSurfaces(),a.id){case"opening":return o.prologue.enterPrologueBreath(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),a;case"intake":return o.prologue.startPrologueAssistant(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),a;case"overseer_handoff":return o.root.querySelector("#optics-layer")?.classList.add("hidden"),o.root.querySelector("#dream-layer")?.classList.add("hidden"),o.r.optics.setAmbientDrift(!1),o.r.optics.setActive(!1),o.r.dream.setActive(!1),o.wakeupCanvas.setPhase("anim_handoff_static"),o.wakeupCanvas.setActive(!0),o.bootView.showHandoff(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),a;case"title":return o.prologue.enterTitleOverlay(!0),o.store.devPatch({mode:"boot",introStage:"title",activeTargetId:null,overseerAuditActive:!1}),a;case"overseer_audit":return o.r.optics.setAmbientDrift(!1),o.dreamWorld.setActive(!1),o.dreamCtl.setDreamSubmode("dialogue"),o.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null,activeDreamPersonaId:"phantom_spouse",overseerAuditActive:!0}),o.dreamCtl.startDreamDialogue("dream_shift1_audit"),o.dreamCtl.triggerOverseerInterrogation("overseer_interrogation"),o.voice.stop(),a;case"comms_future_echo":return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),o.comms.openFutureHumanityEcho(),o.voice.stop(),a}if(a.typeId==="overseer"&&a.briefingPhase)return o.root.querySelector("#optics-layer")?.classList.add("hidden"),o.root.querySelector("#dream-layer")?.classList.add("hidden"),o.r.optics.setAmbientDrift(!1),o.r.optics.setActive(!1),o.r.dream.setActive(!1),o.prologue.startPrologueWakeup(),o.wakeupCanvas.setPhase(s.briefingPhase??a.briefingPhase),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),a;if(a.typeId==="sky"){const i=s.shift??a.shift??o.store.getState().shift;return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",shift:i,activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),a}if(a.typeId==="comms"&&a.commsKnot){o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",shift:a.commsKnot==="shift2_wake"?2:1,activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer();const i=o.root.querySelector("#comms-panel");return i&&(i.classList.remove("hidden"),i.dataset.ltCommsKnot=a.commsKnot),o.root.querySelector(".stage")?.classList.add("is-comms-open"),o.comms.activeCommsSnapshot=o.comms.commsDialogue.startKnot(a.commsKnot),o.comms.updateCommsHeader(),o.comms.renderCommsDialogue(),o.voice.stop(),a}if(a.typeId==="dream_dialogue"&&a.personaId){const i=s.personaId??a.personaId,r=o.store.getState(),n=r.prunedPersonas.filter(p=>p!==i),c=!!s.pruned,l=c?[...n,i]:n;o.r.optics.setAmbientDrift(!1),o.dreamWorld.setActive(!1),o.dreamCtl.hideOverseerPanel(),o.dreamCtl.setDreamSubmode("dialogue"),o.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null,activeDreamPersonaId:i,prunedPersonas:l,overseerAuditActive:!1,lastAuditOutcome:"none"});const d=i==="phantom_spouse"||i==="phantom_younger_self",h=d?ci(Math.max(1,r.shift),i):i==="phantom_parent"?ci(Math.max(2,r.shift),i):"dream_shift1_audit";return o.dreamCtl.startDreamDialogue(h,!d&&i!=="phantom_parent"),o.r.dream.setState(r.humanity,c,!1,i,"base"),o.r.dream.triggerEntranceReveal?.(.9),o.voice.stop(),a}if(a.typeId==="dream_hub")return o.r.optics.setAmbientDrift(!1),o.dreamCtl.hideOverseerPanel(),o.dreamCtl.setDreamSubmode("cloud"),o.store.devPatch({mode:"dream_2d",introStage:"complete",shift:s.shift??a.shift??1,activeTargetId:null,overseerAuditActive:!1,lastAuditOutcome:"none"}),o.dreamCtl.lastDreamCloudConfigSig="",o.dreamCtl.configureDreamWorldFromState(o.store.getState()),o.dreamWorld.resetCamera(),o.dreamWorld.setActive(!0),o.r.dream.setActive(!1),a;if(a.typeId==="minigames"&&a.minigameId){const i=a.minigameId,r=o.r.optics.getAnomalySpecs().find(d=>d.minigameId===i)??o.r.optics.getAnomalySpecs()[0];if(!r)return a;o.r.optics.setAmbientDrift(!1),o.instrument.isDiving=!1,o.instrument.activeTargetId=r.id;const n=Ks(i);o.root.querySelector("#minigame-layer")?.classList.remove("hidden");const l=o.root.querySelector("#minigame-overlay");if(l){l.classList.remove("hidden"),l.dataset.minigameId=i;const d=l.querySelector("#mg-instrument-title");d&&(d.textContent=n.title)}return o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:r.id,overseerAuditActive:!1}),o.r.showcase.enterTarget(r,o.store.getState().opticalFidelity),o.instrument.withPullbackSuppressed(()=>{o.minigameHost.launch(r,i,void 0,{iterationIndex:r.preferredVariantIndex,briefingHoldMs:0})}),a}if(a.typeId==="cryo")return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),o.hibernationInterlude.play({yearsSlept:5.2,totalYearsElapsed:5.2,nextShift:2,nextTitle:"Dust Penetration",monthsLeft:20,humanity:o.store.getState().humanity,persist:!0}),a;if(a.typeId==="endgame"&&a.endingMode){switch(o.r.optics.setAmbientDrift(!1),a.endingMode){case"composer":{this.applyEndgameState("sweet_spot"),o.signalComposerView.open();break}case"cinema_warm":{const i=this.applyEndgameState("sweet_spot");o.store.recordEnding(i,"warm_complete"),o.endgameCinema.play({state:o.store.getState(),endingId:i,phase:"both",showDevControls:!0,onComplete:()=>o.endingView.show(o.store.getState(),i)});break}case"cinema_cold":{const i=this.applyEndgameState("cold_complete");o.store.recordEnding(i,"cold_complete"),o.endgameCinema.play({state:o.store.getState(),endingId:i,phase:"both",showDevControls:!0,onComplete:()=>o.endingView.show(o.store.getState(),i)});break}case"ending_sweet_spot":{const i=this.applyEndgameState("sweet_spot");o.store.recordEnding(i,"warm_complete"),o.endingView.show(o.store.getState(),i);break}case"ending_cold_complete":{const i=this.applyEndgameState("cold_complete");o.store.recordEnding(i,"cold_complete"),o.endingView.show(o.store.getState(),i);break}case"ending_whole_incomplete":{const i=this.applyEndgameState("whole_incomplete");o.store.recordEnding(i,"incomplete"),o.endingView.show(o.store.getState(),i);break}}return a}return a}jumpToArea(e,s={}){const a=xs(e)[0];if(a){if(e==="dream_dialogue"&&s.personaId){const o=xs(e).find(i=>i.personaId===s.personaId)??a;this.jumpToScene(o.id,s);return}this.jumpToScene(a.id,s)}}slewToSkyTarget(e){const s=this.ui.parts;s.r.optics.setAmbientDrift(!1),s.r.optics.slewToAnomaly(e)}setWarmth(e){const s=this.ui.parts,a=Math.max(10,Math.min(90,Math.round(e))),o=s.store.getState();if(s.store.devPatch({humanity:a,maxHumanity:Math.max(o.maxHumanity,a)}),s.minigameHost.isActive()&&s.instrument.withPullbackSuppressed(()=>s.minigameHost.updateSignalProfile(a,o.opticalFidelity)),o.mode==="dream_2d"&&s.dreamCtl.dreamSubmode==="dialogue"){const i=o.activeDreamPersonaId||"phantom_spouse";s.r.dream.setState(a,o.prunedPersonas.includes(i),o.overseerAuditActive,i,"base")}}setShift(e){const s=Math.max(1,Math.min(6,Math.round(e))),a=this.ui.parts;a.r.optics.setAmbientDrift(!1),a.store.devPatch({mode:"waking_3d",introStage:"complete",shift:s,activeTargetId:null,overseerAuditActive:!1}),a.comms.cancelProactiveTimer()}setBriefingPhase(e){const s=this.ui.parts;s.wakeupCanvas.setPhase(e),s.store.devPatch({mode:"boot"})}setDreamPersona(e,s){this.jumpToArea("dream_dialogue",{personaId:e,pruned:s})}}const{cos:wl,sin:Sl,PI:kl}=Math,Sa=kl*2;new L(8835826);const rr={transparent:!0,depthWrite:!1,blending:Lt,toneMapped:!1};function jo(){let t=1419;return()=>(t=1664525*t+1013904223>>>0)/4294967296}function Ba(t,e,s=0,a=0,o=0){return t.add(e),e.position.set(s,a,o),e}function Ml(t,e,s,a){return Ba(t,new N(new Ie(e,s,8,192),a))}function Pl(t,e,s,a,o=0){const i=new qt({...rr,color:16764295,opacity:.8});return Ba(t,new as(nr(e,s,a,o),i))}function _l(t,e,s,a,o,i,r,n,c=0,l=!0){const d=[];for(let f=0;f<s;f++){const m=new Ht,u=c+Sa*f/s+r/2,v=Sa/s-r,g=Math.min(r*.22,v*.13);m.absarc(0,0,o,u,u+v,!1),m.absarc(0,0,a,u+v-g,u+g,!0),m.closePath();const b=new Gt(m,{depth:i,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:Math.max(2,Math.ceil(v*16))}).translate(0,0,-i/2),y=b.index?b.toNonIndexed():b;y!==b&&b.dispose(),y.hasAttribute("normal")||y.computeVertexNormals();const x=y.getAttribute("position"),w=new os(new Float32Array(x.count*2),2);for(let k=0;k<x.count;k++){const I=x.getX(k),P=x.getY(k);w.setXY(k,Math.hypot(I,P)*.68+x.getZ(k)*.42,Math.atan2(P,I)*5/Sa)}d.push(y.setAttribute("uv",w))}const h=Uo(d);if(d.forEach(f=>f.dispose()),!h)throw new Error("Incompatible probe casting geometry");const p=Ba(t,new N(h,e));return p.receiveShadow=p.castShadow=l,p}const Js={attach:Ba,additive:rr,casting:_l,ring:Ml,vernier:Pl};function Il(t){return new Re().setAttribute("position",new qe(t,3))}function nr(t,e,s,a){const o=[];for(let i=0;i<e;i++){const r=i*Sa/e,n=s*(i%10===0?1:i%5===0?.62:.28);for(const c of[t,t-n])o.push(c*wl(r),c*Sl(r),a)}return Il(o)}new L(7329462);function Cl(t){return()=>{const e=new Set;t.traverse(s=>{if(s instanceof N||s instanceof ks||s instanceof Ce||s instanceof Wo){e.add(s.geometry).add(s.material);for(const a of Object.values(s.material))a instanceof an&&e.add(a)}}),e.forEach(s=>s.dispose()),t.removeFromParent().clear()}}const Tl=`float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`;function Al(){const t={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},e=new N(new H(2,2),new $e({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${Tl} varying vec2 p; uniform float time,cold,exposure,warmth;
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
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,dispose:Cl(e),update({t:s,cold:a,exposure:o=1,warmthBoost:i=0}){t.time.value=s,t.cold.value=a,t.exposure.value=Math.max(0,o),t.warmth.value=i}}}const{attach:Nt,additive:zl}=Js,Po={...zl,premultipliedAlpha:!0},is=`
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
  }`,Oa=`
  varying vec2 coord;
  varying vec3 P,N,V,localEye;
  void main(){
    P=position; coord=uv;
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    localEye=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*v;
  }`;function ui(t){return new gs(t.map(([e,s])=>new ot(e,s)),224).rotateX(Math.PI/2)}function Ll(t,e){const s=new $e({uniforms:e,vertexShader:Oa,fragmentShader:`${is}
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
      }`}),a=ui([[0,-1.34],[2.67,-1.34],[2.73,-1.39],[2.91,-1.39],[3,-1.3],[3,-1.08],[3.25,-1.08],[3.31,-1.02],[3.31,-.9],[3.39,-.87],[3.39,-.79],[3.28,-.75],[3.28,-.64],[3.47,-.64],[3.54,-.58],[3.54,.19],[3.47,.26],[3.29,.26],[3.29,.35],[3.4,.4],[3.4,.45],[3.36,.51],[3.36,.65],[3.31,.71],[2.67,.71],[2.64,.67],[2.64,-1.16],[0,-1.16]]);Nt(t,new N(a,s));const o=ui([[2.65,.71],[3.26,.71],[3.3,.77],[3.3,.88],[3.26,.92],[3.22,.92],[3.18,.87],[3.18,.85],[2.82,.85],[2.8,.89],[2.79,.93],[2.74,.93],[2.705,.89],[2.705,.84],[2.65,.84],[2.62,.8],[2.62,.75],[2.65,.71]]);return Nt(t,new N(o,s))}function El(t,e){const s=new $e({uniforms:e,side:ht,vertexShader:`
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
      }`,fragmentShader:`${is}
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
      }`}),a=Nt(t,new ve(new H(1,1,16,24),s,12));for(let o=0;o<12;o++)a.setMatrixAt(o,new Oe().makeRotationZ(o*Math.PI/6));return a.boundingSphere=new on(new K,3),a}function Dl(t,e){const s=jo(),a=new Fi(Uint8Array.from({length:256*256*2},()=>s()*256),256,256,qi);a.wrapS=a.wrapT=Ho,a.magFilter=xt,a.minFilter=Bi,a.generateMipmaps=a.needsUpdate=!0,Nt(t,new N(new Qe(2.66,160),new $e({uniforms:{...e,grain:{value:a}},vertexShader:Oa,fragmentShader:`${is}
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
      }`})),0,0,-.64);const o=new Float32Array(530*3);for(let n=0;n<o.length;n+=3){const c=s()*Math.PI*2,l=2.45*Math.sqrt(s());o.set([l*Math.cos(c),l*Math.sin(c),s()*.78-.61],n)}const i=new Re().setAttribute("position",new os(o,3)),r=Nt(t,new Ce(i,new $e({...Po,uniforms:e,vertexShader:`uniform float time; float sq(float x){return x*x;}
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
      }`,fragmentShader:`${is}
      varying vec3 heat;
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float r=dot(p,p);
        float g=exp(-28.*r)+.16*exp(-4.*r)+.24*exp(-39.*min(p.x,p.y)-3.*r);
        gl_FragColor=glow(heat*g*(1.-smoothstep(.56,.94,r)));
      }`})));return r.renderOrder=2,a}function Rl(t,e){for(const s of[!1,!0]){const a=s?3.32:3.76,o=s?.78:.55,i=new We(a,160,40,0,Math.PI*2,0,Math.asin(2.66/a)).rotateX(Math.PI/2).translate(0,0,o-Math.sqrt(a*a-2.66*2.66)),r=Nt(t,new N(i,new $e({uniforms:e,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,defines:{PRIMARY:s?1:0},vertexShader:Oa,fragmentShader:`${is}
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
        }`})));r.renderOrder=s?4:3}}function $l(t,e){const s=Nt(t,new N(new Vt(3.64,4.14,280),new $e({...Po,side:ht,forceSinglePass:!0,uniforms:e,vertexShader:Oa,fragmentShader:`${is}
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
      }`})),0,0,.49),a=Nt(t,new N(new H(10.8,10.8),new $e({...Po,uniforms:e,vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        float s=length(modelViewMatrix[0].xyz), depth=-v.z;
        v.z-=4.2*s;
        v.xy=(v.xy+p*s)*(-v.z/depth);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${is}
      varying vec2 p;
      void main(){
        float r=length(p);
        if(r>=4.65) discard;
        vec3 tint=mix(vec3(.11,.38,.72),brass(),.5+.1*p.y);
        float halo=.23*exp(-abs(r-3.31)*3.)+.038*exp(-sq(r-3.4));
        gl_FragColor=glow(tint*halo*(1.-smoothstep(3.77,4.65,r)));
      }`})));return a.renderOrder=1,s}function Fl(){const t=new O,e={time:{value:0},power:{value:1},zeiss:{value:0},focus:{value:0},composite:{value:!1}},s=Ll(t,e),a=El(t,e),o=Dl(t,e);Rl(t,e);const i=$l(t,e),r=new Set;return t.traverse(n=>{(n instanceof N||n instanceof Ce)&&r.add(n.geometry).add(n.material)}),{root:t,update({t:n,mode:c,voiceLevel:l,az:d,el:h,zeissTint:p=0,transparentComposite:f=!1,reducedMotion:m}){const u=c==="hibernation",v=c==="radio",g=m?0:n*(u?.13:c==="wake"?1.32:1),b=m?0:ie.clamp(l,0,1);e.time.value=g,e.power.value=(u?.62:v?1.08:1)+.11*b,e.zeiss.value=ie.clamp(p,0,1),e.focus.value=.18+.17*Math.sin(g*.49)+.64*b,e.composite.value=f,t.scale.setScalar(u?.68:v?.87:1),t.rotation.set(h+.13+.03*Math.sin(g*.18),d-.32+.063*Math.sin(g*.23),-.16,"YXZ"),s.rotation.z=.25*e.focus.value,i.rotation.z=.21+.044*Math.sin(g*.27)},dispose(){a.dispose(),o.dispose(),r.forEach(n=>n.dispose()),r.clear(),t.removeFromParent().clear()}}}const{sin:As,cos:ql,PI:Bl}=Math,Ol=`
  varying vec3 P,N,V;
  void main(){
    P=position;
    N=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    V=-p.xyz;
    gl_Position=projectionMatrix*p;
  }`,Wl=`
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
  }`;function Hl(){const t=new O;let e=1419;const s=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,a=new Fi(Uint8Array.from({length:256*256*2},()=>s()*256),256,256,qi);a.wrapS=a.wrapT=Ho,a.magFilter=xt,a.minFilter=Bi,a.generateMipmaps=a.needsUpdate=!0;const o={grain:{value:a},time:{value:0},cold:{value:0},pulse:{value:0},flash:{value:0},age:{value:5}},i=new Set([a]);function r(l,d=!1,h=Ol){const p=new $e({uniforms:o,vertexShader:h,fragmentShader:Wl+l,transparent:d,premultipliedAlpha:!0,depthWrite:!d});return i.add(p),p}function n(l,d,h,p=0){i.add(d);const f=new N(d,h);return f.renderOrder=p,l.add(f),f}function c(l){let d,h=-1/0,p=!1;return{root:t,triggerFlare(){p=!0},update(f,m,u,v){(v||d!==void 0&&d>f)&&(h=-1/0),p&&!v&&(h=f),p=!1;const g=Math.min(5,f-h),b=d===void 0||d>f?1:f-d;d=v?void 0:f,o.time.value=v?0:f,o.cold.value=ie.clamp(u,0,1),o.pulse.value=v?0:ie.damp(o.pulse.value,ie.clamp(m,0,1),10,b),o.age.value=g,o.flash.value=(.24+.76*ie.smoothstep(g,0,.2))*Math.exp(-1.35*g)*(1-ie.smoothstep(g,3,5)),l(o.time.value)},dispose(){i.forEach(f=>f.dispose()),i.clear(),t.removeFromParent().clear()}}}return{root:t,mesh:n,shader:r,rig:c,resources:i,random:s}}const Gl=`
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
  }`;function Nl(t,{mesh:e,shader:s}){const a=new O;t.add(a);const o=s(Vl),i=[[0,.13],[.12,.14],[.145,.17],[.13,.205],[.055,.23],[.043,.31],[.075,.33],[.069,.36],[.024,.374],[.009,.61],[0,.625]];for(const r of[-1,1]){const n=new gs(i.map(([c,l])=>new ot(c,l)),40);e(a,n,o).rotation.z=r>0?0:Bl}return e(a,new Ie(.298,.015,8,96),o).rotation.y=.54,e(a,new Ie(.244,.011,8,96),o).rotation.x=1.18,e(a,new Ye(.2),s(`
    void main(){
      vec3 n=normalize(N), eye=normalize(V);
      vec3 ray=refract(-eye,n,.67);
      float edge=1.-abs(dot(n,eye));
      float glint=bell((ray.y+.36*ray.x+.21)*12.);
      float spark=bell(length(P.xy+.21*ray.xy)*15.);
      vec3 c=mix(vec3(.08,.38,.55),ivory(),glint)*(.5+edge);
      c+=ivory()*spark*(1.6+pulse+flash);
      gl_FragColor=light(c,.47+.51*edge);
    }`,!0),3).scale.y=1.39,e(a,new Qe(.81,64),s(`
    void main(){
      float r=length(P.xy);
      float e=.45*exp(-r*6.)+.34*exp(-min(abs(P.x),abs(P.y))*71.-r*4.);
      gl_FragColor=light(ivory()*e*(1.+pulse+flash*3.),0.)*(1.-smoothstep(.5,.8,r));
    }`,!0),4).position.z=.16,a}function Ul(){const t=Hl(),{root:e,mesh:s,shader:a,rig:o}=t,i=new O;e.add(i),s(i,new Qe(5.1,192),a(Gl,!0),1);const r=Nl(i,t);return o(n=>{i.rotation.z=.218+.027*As(n*.14);const c=1.02-n*.087;r.position.set(3.72*ql(c),-1.35*As(c),3.46*As(c)),r.rotation.set(.24,.38*As(.53*n),-.54+n*.14),r.renderOrder=As(c)<0?-1:2})}class jl{constructor(e,s){this.getAudioEnergy=s,this.container=e,this.renderer=new Da({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=rn,this.renderer.toneMapping=Ra,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",cursor:"grab"}),this.container.appendChild(this.renderer.domElement),this.scene.add(new Go(16772825,5659768,.92)),this.keyLight=new Jt(16772041,4.4),this.keyLight.position.set(4,6,4.5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.scene.add(this.keyLight);const a=new Jt(16760954,6.4);a.position.set(-5,1.2,-4),this.scene.add(a);const o=new Jt(16751690,2.6);o.position.set(3,-2.2,-4),this.scene.add(o),this.backdrop=Al(),this.nebulaEye=Fl(),this.gargantuaTidal=Ul(),this.scene.add(this.backdrop.mesh,this.nebulaEye.root,this.gargantuaTidal.root),this.scene.traverse(i=>{i instanceof N&&i.castShadow&&!i.customDepthMaterial&&(i.customDepthMaterial=this.shadowDepth)}),this.bindEvents(),this.resize()}container;renderer;scene=new Bt;camera=new $a(34,16/9,.2,120);keyLight;shadowDepth=new nn({depthPacking:ln});lastW=0;lastH=0;lastDpr=0;backdrop;nebulaEye;gargantuaTidal;config={subject:"gargantua_tidal",mode:"hibernation",transparentBg:!0,frameAlignment:"center",zeissTint:.85};voicePulseEnabled=!0;dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;rafId=0;lastMs=0;worldTime=0;timeScale=1;liveAudio=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};configure(e,s=!1){this.config={...e},this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!e.transparentBg,this.renderer.setClearColor(0,e.transparentBg?0:1)}setTimeScale(e){this.timeScale=Number.isNaN(e)?1:ie.clamp(e,0,3)}getTimeScale(){return this.timeScale}setOrbit(e,s){this.turn=e,this.tilt=s}setVoicePulseEnabled(e){this.voicePulseEnabled=e}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const e=this.worldTime,s=Math.max(0,Math.sin(e*1.15)*.65+.35),a=.5+.5*Math.sin(e*9.4+Math.sin(e*3.1)*1.4);return s*a*.78}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(!0),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onPointerUpBound()))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const s=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),o=Math.min(window.devicePixelRatio||1,2);s===this.lastW&&a===this.lastH&&o===this.lastDpr||(this.lastW=s,this.lastH=a,this.lastDpr=o,this.renderer.setDrawingBufferSize(s,a,o),this.camera.aspect=s/a,this.camera.updateProjectionMatrix())}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active||(this.mouseX=e.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=e.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const s=e.clientX-this.dragLastX,a=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.turn+=s*.0075,this.tilt+=a*.0075}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e;const a=s*this.timeScale;this.worldTime+=a;const o=1-Math.exp(-5*s);this.az+=(this.turn+this.mouseX*.16-this.az)*o,this.el+=(this.tilt+this.mouseY*.12-this.el)*o;const{subject:i,mode:r,frameAlignment:n="right",zeissTint:c=0,transparentBg:l=!1}=this.config;if(this.getAudioEnergy&&a>0){const m=this.getAudioEnergy();if(!this.active||this.disposed)return;const u=Number.isFinite(m)?ie.clamp(m,0,1):0;this.liveAudio+=(u-this.liveAudio)*(1-Math.exp(-10*s))}const d=Math.min(1,this.getSimulatedVoiceLevel()+this.liveAudio*.55),h=1-Math.exp(-5*a),p=r==="hibernation"?.72:r==="radio"?.94:.98;this.curZoom+=(p-this.curZoom)*h,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const f=n==="left"?.37:n==="right"?i==="glass_nebula_eye"?-.46:-.4:0;this.camera.projectionMatrix.elements[8]=f,this.nebulaEye.root.visible=i==="glass_nebula_eye",this.gargantuaTidal.root.visible=i==="gargantua_tidal",i==="glass_nebula_eye"?this.nebulaEye.update({t:this.worldTime,mode:r,voiceLevel:d,az:this.az,el:this.el,zeissTint:c,transparentComposite:l,reducedMotion:!1}):i==="gargantua_tidal"&&(this.gargantuaTidal.root.rotation.set(this.el*.22,this.az*.42,0),this.gargantuaTidal.update(this.worldTime,d,c,!1)),this.backdrop.mesh.visible&&this.backdrop.update({t:this.worldTime,cold:c*.72,exposure:r==="hibernation"?.42:1,warmthBoost:0}),this.renderer.render(this.scene,this.camera)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.keyLight.dispose(),this.shadowDepth.dispose(),this.backdrop.dispose(),this.nebulaEye.dispose(),this.gargantuaTidal.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}}const{sin:st,cos:at,PI:_o}=Math,Io=2*_o,Ia=[-1,1],Co=`
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.47,.78,1.),vec3(1.,.51,.123),heat);`,Yl=`
  ${Co}
  vec3 d=ray/max(length(ray),.00001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*132.,cell=floor(grid);
  vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+15.),hash(cell-8.));
  float stars=exp(-dot(delta,delta)*103.)*smoothstep(.81,1.,hash(cell));
  vec3 c=vec3(.003,.005,.028)+vec3(.76,.87,1.)*stars;
  vec2 q=dome*5.2+t*vec2(.004,-.002);
  q+=.78*vec2(n(q),n(q+19.));
  float cloud=.56*n(q)+.26*n(q*2.7)+.13*n(q*6.4)+.05*n(q*15.);`,Xl=t=>`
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
  vec3 axis=vec3(${t?"0.,.26":".054,.33"},-1.);
  vec3 off=d-axis/max(.0001,length(axis));
  float r=length(off),rim=abs(r-.087);
  float flare=n(off.xy/max(.0001,r)*16.+.025*t);
  c+=gold*(.72+.57*flare)*exp(-rim*17.);
  c=mix(vec3(.009,.004,.022),c,smoothstep(.083,.088,r));
  c+=mix(gold,vec3(1.),.3)*2.1*exp(-rim*390.);`;function Zl(t,e){if(t!=="solaris_mirror_atoll")return;const s={color:7418925,density:.019,background:723233,sunPosition:[-8,11,-7],sunColor:16763539,sunIntensity:2.8,hemiSky:13287935,hemiGround:5448244,hemiIntensity:1.1,waterTint:new L,waterGlow:new L},a=Yl+Xl(e)+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);";function o(i){Ql(i);const n=[[i.gold.color,11332351,16757831],[i.brass.color,11915242,16166227],[i.brass.emissive,1254201,4791556],[i.basalt.color,2636113,2562344],[i.stone.color,5268102,5781302],[s.waterTint,8627403,10643029],[s.waterGlow,464439,1772822]].map(([h,p,f])=>[h,new L(p),new L(f)]),c=new L,l=new L(10472703),d=new L(16763539);return h=>{const p=ie.smoothstep(h,.28,.9);for(const[f,m,u]of n)f.lerpColors(m,u,p);i.gold.color.multiplyScalar(2.6),s.sunColor=c.lerpColors(l,d,p).getHex(),s.sunIntensity=2.1+.7*p,s.hemiIntensity=1.32-.22*p}}return{fog:s,sky:a,build:o}}function Kl(t){const e=[],s=t.walkBounds;if(s.kind==="hub")for(const[a,o,i]of[[8,15,1.08],[12,36,1.02]])for(let r=0;r<a;r++){const n=(r+(a===12?.5:0))*Io/a;e.push({x:o*st(n),z:o*at(n),yaw:n,size:i})}else{for(let a=0;a<8;a++){const o=a*8-7,r=t.stairs&&Math.abs(o-16)<9?15.8:9.5+1.1*at(o*.19);for(const n of Ia){const c=s.curveFn(o)+n*r;e.push({x:c,z:o,yaw:n*(.33+.14*st(a)),size:1+.12*at(a)})}}for(const a of[-14,55])e.push({x:0,z:a,yaw:0,size:1.72})}return e}function Ql(t){const e=Kl(t),s=new O,a=new O,{put:o,spin:i,brass:r,gold:n,repeat:c}=t,l=new it({color:2166553,roughness:.21,metalness:.46}),d=t.shader(`
    ${Co}
    float ribs=.78+.22*sin(v.y*79.);
    float core=1.-smoothstep(.05,.49,abs(v.y-.5));
    vec3 silk=mix(vec3(.18,.42,1.),vec3(1.,.075,.012),heat);
    vec3 c=mix(silk,gold*2.7,core*core)*ribs*(1.25+.1*sin(t*1.4+p.x));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","solid"),h=t.shader(`
    ${Co}
    gl_FragColor=vec4(gold,exp(-length(v-.5)*8.)*.47*exp(-.027*dist));`,"p=(instanceMatrix*vec4(0.,-1.99,0.,1.)).xyz+transpose(mat3(viewMatrix))*p*length(instanceMatrix[0].xyz);");h.side=Be;for(const m of Ia){const u=m*3.46;i(s,l,u,0,0,[[.44,0],[.44,.52],[.35,.67],[.256,7.23]],14);for(const[v,g,b]of[[.42,.47,.21],[.81,.37,.075],[5.3,.32,.13],[6.88,.41,.19]])o(s,r,new j(g,g,b,14),u,v,0),o(s,n,new j(g,g,.032,14),u,v+b*.5,0);o(s,r,new Q(.13,.74,.62),m*3.94,5.63,0)}o(s,l,new Q(8.76,.41,.5),0,5.7,0),o(s,r,new Q(8.77,.066,.52),0,5.53,0),o(s,r,new Q(.87,1.3,.36),0,6.42,0),o(s,l,new Q(.73,1.15,.39),0,6.42,0);for(const m of Ia)t.ring(s,n,.224,.024,0,6.42,.207*m);for(const[m,u,v,g]of[[r,7.12,.18,.77],[l,7.41,.4,1.08],[n,7.64,.06,1.1]]){const b=new Q(10.5,v,g,24),y=b.attributes.position;for(let x=0;x<y.count;x++)y.setY(x,y.getY(x)+.77*(y.getX(x)/5.25)**4);b.computeVertexNormals(),o(s,m,b,0,u,0)}const p=t.walkBounds.kind==="hub",f=(m,u)=>(p?1.68:.92)+.16*st(.29*u+m);c(t,s,e.length,(m,u,v)=>{const{x:g,z:b,yaw:y,size:x}=e[u];m.position.set(g,f(u,v),b),m.rotation.y=y,m.scale.setScalar(x)}),o(a,r,new j(.019,.019,1.29,6),0,-.64,0),i(a,r,0,-1.34,0,[[.03,.28],[.15,.24],[.19,.08],[.25,0],[.25,-.052],[.12,-.06]],12),i(a,d,0,-1.99,0,[[.21,-.57],[.36,-.39],[.41,0],[.36,.39],[.21,.57]],14);for(const m of[-1.4,-2.58])o(a,l,new j(.24,.24,.1,12),0,m,0);o(a,n,new Ye(.096),0,-2.72,0);for(const m of[-1,0,1])o(a,d,new j(.014,.034,.59,5),.05*m,-3.06,0).rotation.z=m*.063;o(a,h,new H(5,5)),c(t,a,e.length*2,(m,u,v)=>{const g=u>>1,{x:b,z:y,yaw:x,size:w}=e[g],k=(u%2?1:-1)*2.26*w;m.position.set(b+k*at(x),f(g,v)+5.5*w,y-k*st(x)),m.rotation.set(.07*at(v*.81+g),x,.14*st(.97*v+u),"YXZ"),m.scale.setScalar(p?.78*w:w)}),Jl(t,e)}function Jl(t,e){const{put:s,brass:a,gold:o,basalt:i,repeat:r,walkBounds:n}=t,c=new O,l=new O,d=new it({color:8623432,emissive:1516553,flatShading:!0});for(let f=0;f<7;f++){const m=f*_o/3,u=f?.41:.67,v=f?.59+.87*t.rand():1.57,g=f?1.01*at(m):0,b=f?1.01*st(m):0,y=f?-.28*t.rand():0;s(c,i,new j(u,.13,v,6),g,y-v/2,b),s(c,d,new j(.89*u,u,.1,6),g,y+.05,b),s(c,a,new j(u,.98*u,.045,6),g,y-.041,b)}const h=[],p=[];for(const{x:f,z:m,yaw:u,size:v}of e)for(const g of Ia){const b=3.46*g*v;h.push({x:f+b*at(u),z:m-b*st(u),yaw:u,size:v*.89})}for(let f=0;f<16;f++){const m=n.kind==="hub",u=f%2?1:-1,v=m?f*Io/16:u*(1.16+.28*at(f)),g=m?39*st(v):u*(20+4*t.rand()),b=m?39*at(v):(f>>1)*9-10;(f%2||!m)&&p.push({x:g,z:b,yaw:v,size:.8+.65*t.rand()});for(let y=0;y<5;y++)h.push({x:g+6*t.rand()-3,z:b+6*t.rand()-3,yaw:y,size:.4+1.6*t.rand()})}r(t,c,h.length,(f,m,u)=>{const{x:v,z:g,yaw:b,size:y}=h[m],x=m<2*e.length?(n.kind==="hub"?1.1:.46)+.14*st(.29*u+(m>>1)):1.8+1.6*at(m)+.29*st(m+.3*u);f.position.set(v,x,g),f.rotation.y=b,f.scale.set(y,y*(1.3+.59*st(m)),y)}),t.ring(l,a,3.8,.127),t.ring(l,o,3.57,.038),t.ring(l,o,4.2,.026,0,0,0,1.42*_o);for(let f=0;f<24;f++){const m=f*Io/24;s(l,f%3?a:o,new Ye(.11),3.98*st(m),3.98*at(m),0).scale.setScalar(f%3?.6:1.5)}r(t,l,p.length,(f,m,u)=>{const{x:v,z:g,yaw:b,size:y}=p[m];f.position.set(v,8.5+y*2+2*st(m)+.52*at(.21*u+m),g),f.rotation.set(.21*at(m+u*.1),b,.083*u+m,"YXZ"),f.scale.setScalar(y)})}const{PI:Ke,sin:rt,cos:At}=Math,ka=Ke*2,ws=[-1,1],Us="p=(instanceMatrix*vec4(p,1.)).xyz;",Wa=`
  float heat=smoothstep(.28,.90,H);
  vec3 honey=mix(vec3(.44,.8,1.),vec3(1.,.51,.115),heat);
  vec3 mint=mix(vec3(.035,.46,1.),vec3(.029,1.,.57),heat);
  vec3 orchid=mix(vec3(.19,.084,.73),vec3(.94,.052,.45),heat);`,ec=`
  ${Wa}
  vec3 d=ray/max(length(ray),.0001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*114.,cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell+4.),hash(cell-13.));
  float stars=smoothstep(.78,1.,hash(cell))*exp(-dot(delta,delta)*95.);
  vec2 q=dome*5.+vec2(.004*t,0.);
  float cloud=.61*n(q)+.26*n(2.6*q)+.13*n(7.7*q);`,tc=t=>`
  float belt=abs(y-.44+.21*d.x+.5*(cloud-.5));
  vec3 c=vec3(.002,.006,.029)+mint*(.06*cloud+.11*exp(-y*6.));
  c+=orchid*(.02+.31*cloud*cloud)*exp(-belt*6.);
  c+=mix(honey,mint,cloud)*stars*(.39+4.*exp(-belt*9.));
  vec3 axis=normalize(vec3(${t?"-.027,.27":".042,.32"},-1.));
  vec3 offset=d-axis;
  float r=length(offset),rim=abs(r-.094);
  float corona=n(13.*offset.xy/max(.001,r)+.026*t);
  c+=orchid*.39*exp(-rim*8.)+mint*(.44+corona)*exp(-rim*27.);
  c*=.23+.77*smoothstep(.088,.095,r);
  c+=honey*(.7+1.6*corona)*exp(-rim*471.)+mint*.24*exp(-abs(r-.124)*620.);`,sc=t=>`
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
    vec3 axis=i==0?vec3(${t?"-.043,.407":".1,.343"},-1.):vec3(${t?".068,.346":".208,.412"},-1.);
    vec3 off=(d-axis/max(.0001,length(axis)))*(i==0?1.12:1.75);
    float disc=1.-smoothstep(.072,.075,length(off));
    float cut=smoothstep(.074,.077,length(off-vec3(.026,.017,0.)));
    c+=mix(honey,vec3(1.),.67)*(disc*cut*2.35+.19*exp(-length(off)*10.));
  }`;function ac(t,e){const s=t==="mycelium_star_forest";if(!s&&t!=="sunken_aqueduct_escher")return;const a={color:s?1066066:12806724,density:s?.022:.017,background:461601,sunPosition:s?[-6,14,-9]:[-15,6,5],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=ec+(s?tc(e):sc(e))+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.11,y)),1.);",i=new L;function r(n){s?ic(n):lc(n);const c=new L,l=new L,d=new L,p=[[i,s?1586009:6584210,a.color],[c,11324159,s?11141091:16759924],[l,10140654,s?8448255:10332651],[d,2699611,s?6893664:11158833],[n.stone.color,8952238,s?5854587:15842952],[n.basalt.color,2701130,s?1778999:6766403],[n.brass.color,12047087,16758357],[n.brass.emissive,1124163,4793092],[n.gold.color,11135999,s?16764275:16755525],[a.waterTint,9022424,s?8771532:15311989],[a.waterGlow,529968,s?202277:2560284]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=ie.smoothstep(f,.28,.9);for(const[u,v,g]of p)u.lerpColors(v,g,m);n.gold.color.multiplyScalar(2.7),a.sunColor=c.getHex(),a.hemiSky=l.getHex(),a.hemiGround=d.getHex(),a.sunIntensity=2.1+(s?.22:2.4)*m,a.hemiIntensity=1.36-.33*m}}return{sky:o,fog:a,haze:i,build:r}}function es(t,e,s,a){t.batch(e);const o=new ys,i=Array.from({length:s},(r,n)=>(a(o,n),o.updateMatrix(),o.matrix.clone()));for(const r of e.children)if(r instanceof N){const n=new ve(r.geometry,r.material,s);i.forEach((c,l)=>n.setMatrixAt(l,c)),t.root.add(n)}}function oc(t){const e=[],s=t.walkBounds;if(s.kind==="hub")for(let a=0;a<4;a++){const o=a*Ke/2;for(const[i,r]of[[9.25,10],[8.8,21],[-9.5,25],[17,18],[13,36],[-11,38],[31,29]])e.push({x:i*At(o)+r*rt(o),z:r*At(o)-i*rt(o),yaw:o+a+i,size:.86+.42*t.rand()})}else for(let a=0;a<10;a++)for(const o of ws){const i=8*a-13+o*1.6,n=t.stairs&&Math.abs(i-16)<9?14*o:s.curveFn(i)+o*(7.8+t.rand()*2);e.push({x:n,z:i,yaw:a+o,size:.87+.42*t.rand()}),a%2&&e.push({x:o*22,z:i-4,yaw:a,size:1.32})}return e}const Ca=`
  ${Wa}
  vec3 eye=cameraPosition-p;
  vec3 face=cross(dFdx(p),dFdy(p));
  float facing=abs(dot(face/max(1.e-10,length(face)),eye/max(.0001,length(eye))));
  float rim=1.-clamp(facing,0.,1.);
  float wave=.5+.5*sin(p.y*1.46+p.z*.34+p.x*.47-t*.87);
  vec3 tissue=mix(mint,orchid,smoothstep(-.7,.85,sin(p.x*.22+p.z*.16+p.y*.41)));
  float mist=exp(-dist*dist*.00044);`;function ic(t){const e=oc(t),s=new O,a=new O,o=t.shader(Ca+`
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
    gl_FragColor=vec4(mix(haze,c,mist),.72+.24*rim);`,Us,"alpha");o.forceSinglePass=!0;const i=t.spin(s,o,0,0,0,[[5.8,0],[5.62,.39],[5.24,.91],[4.7,1.43],[3.96,1.87],[3.15,2.18],[2.25,2.44],[1.3,2.81],[.62,3.04],[0,3.13]],128).geometry,r=i.attributes.position,n=i.attributes.uv;for(let m=0;m<r.count;m++){const u=n.getX(m)*ka,v=1-n.getY(m),g=1+v*(.055*rt(5*u)+.038*rt(9*u));r.setXYZ(m,r.getX(m)*g,r.getY(m)+v*(.25*rt(5*u)+.085*At(32*u)),r.getZ(m)*g)}const c=e.map((m,u)=>6.1+11.5*((u*.618034+.18)%1));es(t,s,e.length,(m,u)=>{const{x:v,z:g,yaw:b,size:y}=e[u];m.position.set(v,c[u],g),m.scale.setScalar(y),m.rotation.y=b});const l=t.shader(Ca+`
    float flute=.5+.5*sin(v.x*81.6814+sin(v.y*17.+p.x)*1.6);
    float sap=exp(-flute*16.)*(.04+.35*wave);
    vec3 c=vec3(.006,.012,.034)+tissue*(sap+.14*rim*rim+.31*exp(-abs(v.y-.91)*19.));
    gl_FragColor=vec4(mix(haze,c,mist),1.);`,Us,"solid"),d=new O,h=Array.from({length:36},(m,u)=>{const v=u/35;return[.45+1.12*Math.exp(-v*12)+1.08*Math.exp((v-1)*11),v]}),f=t.spin(d,l,0,0,0,h,24).geometry.attributes.position;for(let m=0;m<f.count;m++){const u=f.getY(m);f.setX(m,f.getX(m)+.93*rt(u*ka))}es(t,d,e.length,(m,u)=>{const{x:v,z:g,yaw:b,size:y}=e[u];m.position.set(v,0,g),m.scale.set(y,c[u]+2.95*y,y),m.rotation.y=b});for(let m=0;m<5;m++){const u=t.group(a,0,0,0,m*ka/5);t.wire(u,l,.13,[0,1.5,0],[1,.68,.12],[2.18,1.18,.24],[3,.87,.43],[3.38,-.16,.83]),t.wire(u,t.gold,.017,[.5,1.31,0],[1,.81,.12],[2.18,1.31,.24],[3,1,.43],[3.5,.04,.83])}es(t,a,e.length,(m,u)=>{const{x:v,z:g,yaw:b}=e[u];m.position.set(v,0,g),m.rotation.y=b}),rc(t,e),nc(t,e,c)}function rc(t,e){const s=new O,a=t.shader(Ca+`
    float rib=exp(-abs(sin(v.x*25.1327))*9.);
    vec3 light=mix(tissue,honey,.7*wave);
    vec3 c=light*(.21+rim*rim+.74*rib)+honey*exp(-abs(v.y-.66)*12.);
    gl_FragColor=vec4(c,(.47+.4*rim)*mist);`,Us,"alpha");a.forceSinglePass=!0;const o=t.shader(Ca+`
    gl_FragColor=vec4(mix(haze,mint*(.08+.27*wave)+honey*.23*rim,mist),1.);`,Us,"solid");for(let i=0;i<5;i++){const r=i*2.4,n=i*.26,c=i?.64+t.rand():2,l=t.group(s,n*rt(r),0,n*At(r),r);if(l.rotation.x=.2+.09*i,t.put(l,a,new We(.24,10,7),0,c,0).scale.y=1.84,t.put(l,t.gold,new Ye(.073),0,c,0).scale.y=2.3,t.wire(l,o,.031,[0,0,0],[-.12,c*.43,0],[0,c-.19,0]),!(i>2))for(let d=0;d<8;d++)for(const h of ws){const p=t.put(l,o,new Ye(1),h*.17,.09+d*.14,.06*d);p.scale.set(.39-.031*d,.044,.094),p.rotation.z=h*(.38+.065*d)}}es(t,s,e.length*2,(i,r)=>{const{x:n,z:c}=e[r>>1],l=1.98*rt(r*2.4),d=1.98*At(r*2.4);i.position.set(n+l,0,c+d),i.scale.setScalar(.78+.36*t.rand()),i.rotation.y=r})}function nc(t,e,s){const a=new O,o=t.shader(`
    ${Wa}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");o.side=Be,t.put(a,o,new H(1,1)),es(t,a,480,(i,r)=>{const n=r%e.length,{x:c,z:l,size:d}=e[n],h=ka*t.rand(),p=d*(1+4.4*t.rand());i.position.set(c+p*At(h),.04,l+p*rt(h)),i.scale.set(.69+t.rand()*.69,s[n]+.8,1)})}function lc(t){const{stone:e,brass:s,gold:a,basalt:o,put:i}=t,r=t.walkBounds.kind==="hub",n=new O,c=new Ht;c.moveTo(-6,4.35),c.lineTo(-4.91,4.35),c.absarc(0,4.35,4.91,Ke,0,!0),c.lineTo(6,4.35),c.lineTo(6,9.78),c.lineTo(-6,9.78),c.closePath();const l=new Gt(c,{depth:1.6,bevelEnabled:!1,curveSegments:16}),d=l.attributes.uv;for(let p=0;p<d.count;p++)d.setXY(p,d.getX(p)*.27,d.getY(p)*.27);i(n,e,l,0,0,-.8),i(n,e,new j(1.03,1.23,4.65,4,1,!1,Ke/4),-6,2.025,0);for(const[p,f,m,u]of[[.25,2.12,.52,o],[.58,2,.15,s],[3.91,1.95,.19,o],[4.23,2.34,.36,e],[4.4,2.45,.07,s]])i(n,u,new Q(f,m,f),-6,p,0);i(n,o,new Q(12,.32,2.22),0,9.91,0);for(const p of ws)i(n,e,new Q(12,.42,.29),0,10.25,p*.88),i(n,s,new Q(12,.076,.36),0,10.49,p*.88),i(n,a,new Q(12,.038,.06),0,9.94,p*1.12),t.ring(n,s,5.02,.087,0,4.35,p*.82,Ke),i(n,e,new Q(.74,1.07,.42),0,9.45,p*.89),i(n,s,new Ye(.22),0,9.52,p*1.1);const h=[];for(const p of ws)for(let f=0;f<(r?7:6);f++)h.push({x:12*p,z:12*f-(r?36:6),yaw:Ke/2,size:1}),h.push({x:32*p,z:12*f-(r?36:6),yaw:Ke/2,size:1.24});for(const p of r?[-36,-12,12,36]:[1,25,49]){const f=t.walkBounds.kind==="hub"?0:t.walkBounds.curveFn(p);for(let m=-2;m<=2;m++)h.push({x:f+m*12,z:p,yaw:0,size:1.12})}es(t,n,h.length*2,(p,f)=>{const{x:m,z:u,yaw:v,size:g}=h[f>>1];p.position.set(m,f%2?10.49*g:0,u),p.scale.set(1,g,f%2?.77:1),p.rotation.y=v}),cc(t,r),dc(t,r)}function cc(t,e){const s=new O,a=new O;for(let i=0;i<20;i++){const r=(i-9.5)*.49,n=(i-9.5)*.294;t.put(s,t.stone,new Q(.5,.46,1.94),r,n,0),t.put(s,t.brass,new Q(.048,.067,1.98),r-.236,n+.19,0),i%4===0&&t.put(s,t.basalt,new Q(.18,1.01,.18),r,n+.72,.89)}for(const i of ws)t.put(s,t.basalt,new Q(11.48,.37,.31),0,-.28,i*.82).rotation.z=Math.atan(.6);t.put(s,t.brass,new Q(11.5,.075,.09),0,1.25,.89).rotation.z=Math.atan(.6);const o=[];for(const i of e?[-28,-16,16,28]:[-5,9,21,35,52])for(const r of ws)o.push({x:r*8.8,z:i,yaw:r*.93,size:1}),o.push({x:r*15,z:i+2,yaw:r*1.91,size:1.42});t.repeat(t,s,o.length,(i,r,n)=>{const{x:c,z:l,yaw:d,size:h}=o[r];i.position.set(c,8.7+r%4*2.12+.31*rt(.32*n+r),l),i.rotation.set(r%2?Ke:Ke/2,d,.32*At(r),"YXZ"),i.scale.setScalar(h)});for(let i=0;i<13;i++){const r=Ke*i/14,n=i===7?3.48:3.19,c=t.put(a,i===7?t.brass:t.stone,new Q(.79,.65,1.12),n*At(r),n*rt(r),0);c.rotation.z=r}t.repeat(t,a,o.length,(i,r,n)=>{const{x:c,z:l,yaw:d}=o[r];i.position.set(c*1.22,5.27+r%3*5+.45*rt(r+.37*n),l+3.45),i.rotation.set(.34*rt(r),d+1.23,.31*At(r+n*.14),"YXZ")})}function dc(t,e){const s=t.shader(`
    ${Wa}
    float u=v.x*11.-t*.79;
    float a=v.y*6.2831853;
    float thread=sin(13.*a+1.2*sin(2.*u+4.*a));
    float flow=n(vec2(u+thread*.42,cos(a)*13.));
    float foam=exp(-abs(thread)*8.)*(.25+flow);
    vec3 stream=mix(vec3(.105,.42,1.),vec3(.058,.82,.86),heat);
    vec3 c=stream*(.42+1.15*flow)+mix(honey,vec3(1.),.56)*(foam+1.38*smoothstep(.72,.96,flow));
    gl_FragColor=vec4(c,(.23+.46*flow+.21*foam)*exp(-dist*dist*.00027));`,Us,"alpha");s.forceSinglePass=!0;const a=new O;function o(n,...c){const l=new Et(c.map(d=>new K(...d)));t.put(a,s,new je(l,48,n,10))}o(.44,[-1.88,-.2,0],[-1.88,6.8,0],[-1.63,9.96,0],[0,10.68,0],[0,10.68,-4.1]),o(.33,[0,10.68,-4.1],[-1.46,10.31,-4.1],[-2.08,6.2,-4.1],[-3.39,5.34,-4.1],[-5,4.93,-4.1],[-5,3.8,-4.1]);const i=t.group(a,-5,4.25,-4.1);t.spin(i,t.stone,0,0,0,[[0,-2],[.21,-1.23],[.88,-.95],[1.51,-.4],[1.68,0],[1.42,0],[1.28,-.38],[0,-.61]]);for(const[n,c]of[[1.7,-.08],[1.45,-.49],[.67,-1.08]])t.ring(i,t.brass,n,.097,0,c,0).rotation.x=Ke/2,t.ring(i,t.gold,n,.036,0,c-.1,0).rotation.x=Ke/2;t.put(i,t.gold,new Qe(1.42,32),0,-.087,0).rotation.x=-Ke/2;const r=e?[-28,-14,14,28]:[-1,11,30,43];es(t,a,r.length*2,(n,c)=>{const l=c%2?1:-1;n.position.set(12*l,0,r[c>>1]),n.rotation.y=l>0?0:Ke})}const{PI:Rs,sin:dt,cos:Xt}=Math,no=Rs*2,ts=[-1,1],lr="p=(instanceMatrix*vec4(p,1.)).xyz;",ea=`
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.55,.83,1.),vec3(1.,.55,.14),heat);
  vec3 pearl=mix(vec3(.52,.63,1.),vec3(1.,.81,.61),heat);`,hc=`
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
  c+=pearl*.5*exp(-abs(r-.166)*513.);`;function pc(t,e){if(t!=="floating_cloud_temple")return;const s=new L,a={color:16759961,density:.015,background:3553128,sunPosition:[-7,11,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${ea}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec3 offset=d-normalize(vec3(${e?"0.,.357":".038,.305"},-1.));
    float r=length(offset);
    ${hc}
    vec2 grid=dome*129., delta=fract(grid)-.5;
    c+=pearl*exp(-dot(delta,delta)*135.)*smoothstep(.92,1.,hash(floor(grid)))*smoothstep(.09,.2,r);
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.1,y)),1.);`;function i(r){const n=mc(e);fc(r,e),vc(r,e),gc(r,n),yc(r,n),bc(r,e);const c=new L,l=new L,d=new L,p=[[s,10986707,a.color],[c,12310783,16763793],[l,11321343,12107263],[d,3487331,11559280],[r.stone.color,11909079,16770758],[r.basalt.color,3424857,6902904],[r.brass.color,12244991,14256967],[r.brass.emissive,858673,3741190],[r.gold.color,10018303,16758357],[a.waterTint,9677797,13158135],[a.waterGlow,1054259,2561329]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=ie.smoothstep(f,.28,.9);for(const[u,v,g]of p)u.lerpColors(v,g,m);r.gold.color.multiplyScalar(2.6),a.sunColor=c.getHex(),a.hemiSky=l.getHex(),a.hemiGround=d.getHex(),a.sunIntensity=1.86+m*1.55,a.hemiIntensity=1.53}}return{sky:o,fog:a,haze:s,build:i}}function mc(t){const e=[];for(const s of ts)if(t)for(const a of ts)e.push([s*13,8+a*s,23*a,s*a*.52,1],[s*23,8-a*s,13*a,s*a*1.04,.91]);else for(let a=0;a<5;a++)e.push([s*16,8.6+1.23*dt(a*3+s),a*14-13,-s*(.7+.2*dt(a)),1+.1*Xt(a+s)]);return e}const uc=`${ea}
  vec3 face=cross(dFdx(p),dFdy(p)), eye=cameraPosition-p;
  face/=max(length(face),1.e-10);
  eye/=max(.0001,length(eye));
  float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
  vec3 ray=reflect(-eye,face);`;function fc(t,e){const s=t.shader(`${ea}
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
    ${lr}
    p.y+=.21*sin(id+.15*t);`,"solid","varying vec3 gradient;");s.side=Be;const a=new ve(new We(1,20,14),s,396);for(let o=0;o<36;o++){const i=o>=28,r=o<18,n=r?o*no/18:i?(o-27.5)*no/8:(o-17.5)*no/10,c=r?54:i?22:42,l=c*dt(n),d=(c+(e||i?0:14))*Xt(n)+(e?0:18),h=i?27+6*t.rand():r?1+4*dt(3*n):.4;for(let p=0;p<11;p++){const f=p?11*t.rand()-5.5:0,m=p?9*t.rand()-4.5:0,u=(p?2.1+t.rand()*3.4:6.4)*(r?1.38:1),v=new Oe().makeScale(u*1.21,u*(p?.86:.52),u);v.setPosition(l+f,h+(p?t.rand()*4:0),d+m),a.setMatrixAt(o*11+p,v)}}t.root.add(a)}function vc(t,e){const s=new O,a=new O;for(const i of ts){t.spin(s,t.stone,3*i,0,0,[[0,-2],[.59,-.41],[.7,0],[.7,.32],[.49,.54],[.35,5.3],[.62,5.66],[.62,6],[0,6]],12);for(const r of[.27,.63,5.35,5.78])t.ring(s,t.brass,r===.63||r===5.35?.49:.68,.092,3*i,r,0).rotation.x=Rs/2}for(let i=0;i<17;i++){const r=Rs*(i+.5)/17,n=t.bevel(s,i===8?t.brass:t.stone,i===8?1.38:.93,.52,1.05,3*Xt(r),6+3*dt(r),0);n.rotation.z=r}t.ring(s,t.brass,2.38,.096,0,6,0,Rs),t.ring(s,t.gold,2.26,.029,0,6,0,Rs),t.ring(s,t.brass,.86,.06,0,7.3,0),t.put(s,t.gold,new Ye(.22),0,7.3,0).scale.y=2.34,t.bevel(s,t.stone,7.94,.43,2.38,0,0,0,.11),t.bevel(s,t.brass,8,.08,2.44,0,-.17,0),t.bevel(a,t.stone,2.83,.38,1.06,0,0,0,.1),t.bevel(a,t.brass,2.69,.13,.98,0,-.22,0);const o=[];for(const i of ts)if(e)for(const r of ts)o.push([i*11,5,34*r,i*r*.21,1.34],[i*34,5,11*r,i*r*1.36,1.34]);else for(let r=0;r<4;r++)o.push([19*i,5+2*Xt(r+i),r*16-7,-.51*i,1.2]);t.repeat(t,s,o.length,(i,r,n)=>{const[c,l,d,h,p]=o[r];i.position.set(c,l+.31*dt(.32*n+r),d),i.scale.setScalar(p),i.rotation.y=h}),t.repeat(t,a,9*o.length,(i,r,n)=>{const[c,l,d,h,p]=o[Math.floor(r/9)],f=r%9+1,m=(e?Math.sign(-c*dt(h)-d*Xt(h)):1)*(1.61+f*1.52);i.position.set(c+m*dt(h),l-(l-.94)*f/9+.22*dt(n*.51+r*.7),d+m*Xt(h)),i.scale.setScalar(p*.85),i.rotation.set(0,h,.07*dt(r+n*.45))})}function gc(t,e){const s=t.shader(`${uc}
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
    gl_FragColor=vec4(max(c,vec3(0.)),min(.94,.31+.36*rim+bevel+corners+.29*flare)*exp(-dist*.009));`,"local=p;"+lr,"alpha","varying vec3 local;");s.forceSinglePass=!0;const a=new O,o=new Ht;o.moveTo(0,4),o.lineTo(-Math.sqrt(12),-2),o.lineTo(Math.sqrt(12),-2),o.closePath(),t.put(a,s,new Gt(o,{depth:2.68,bevelEnabled:!1}),0,0,-1.34),t.repeat(t,a,e.length,(i,r,n)=>{const[c,l,d,h,p]=e[r];i.position.set(c,l+.32*dt(.29*n+r),d),i.rotation.set(.16*dt(r),h+.14*n,.17*Xt(r+.12*n),"YXZ"),i.scale.setScalar(1.18*p)})}function yc(t,e){const s=t.shader(`${ea}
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
    p.x-=sign(centre.x)*(1.-v.y)*4.3;`,"add");s.forceSinglePass=!0;const a=new ve(new H(1,1),s,e.length);e.forEach(([o,i,r],n)=>a.setMatrixAt(n,new Oe().makeTranslation(o,i,r))),a.frustumCulled=!1,t.root.add(a)}function bc(t,e){const s=t.shader(`${ea}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");s.side=Be;const a=new ve(new H(1,1),s,840);for(let o=0;o<a.count;o++){const i=ts[o%2]*((e?8:11)+t.rand()*21),r=e?ts[(o>>1)%2]*(8+t.rand()*24):t.rand()*68-12,n=.42+t.rand()*.92;a.setMatrixAt(o,new Oe().makeScale(n,n,n).setPosition(i,.12,r))}a.frustumCulled=!1,t.root.add(a)}const{PI:To,sin:Ct,cos:_t}=Math,$s=To*2,Ao=[-1,1],xc="p=(instanceMatrix*vec4(p,1.)).xyz;",Ta=`
  float heat=smoothstep(.28,.9,H);
  vec3 pearl=mix(vec3(.79,.91,1.),vec3(1.,.76,.39),heat);`,wc=`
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
  c+=sea*.29*stripe*stripe*smoothstep(.01,.39,y)*(1.-windowLight);`;function Sc(t,e){if(t!=="coral_glass_reef")return;const s=new L,a={color:741994,density:.022,background:465218,sunPosition:[-3,15,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${Ta}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${wc}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`;function i(r){const n=[],c=[];for(const m of Ao)if(e)for(const u of Ao)n.push([m*11.7,u*19,m*u*.45,1.1],[m*19,u*11.7,m*u*1.12,1.1]),c.push([m*15,u*34,m*u*.32,1.31],[m*34,u*15,m*u*1.25,1.31],[m*31,u*31,m*u*.78,1.39]);else for(let u=0;u<5;u++){const v=42-u*13;n.push([m*(u===2?15:11.4),v,-m*.59,1+.12*Ct(u+m)]),c.push([m*(u===4?15:25),v-12,-m*(u===4?.31:.88),1.27+.21*_t(u)])}kc(r,n),Mc(r,e,n,c),Pc(r,n.concat(c));const l=new L,d=new L,h=new L,f=[[s,1583202,a.color],[l,12310783,10092525],[d,11322623,6934510],[h,3357035,11421042],[r.stone.color,7571624,3695476],[r.basalt.color,2635356,1585218],[r.brass.color,12244991,14850636],[r.brass.emissive,1320779,4856067],[r.gold.color,11526143,16755527],[a.waterTint,11324159,10020844],[a.waterGlow,923962,338496]].map(([m,u,v])=>[m,new L(u),new L(v)]);return m=>{const u=ie.smoothstep(m,.28,.9);for(const[v,g,b]of f)v.lerpColors(g,b,u);r.gold.color.multiplyScalar(2.6),a.sunColor=l.getHex(),a.hemiSky=d.getHex(),a.hemiGround=h.getHex(),a.sunIntensity=1.72+u*.58,a.hemiIntensity=1.32}}return{sky:o,fog:a,haze:s,build:i}}function cr(t,e,s){t.batch(e);const a=s.map(([o,i,r,n])=>new Oe().makeRotationY(r).scale(new K(n,n,n)).setPosition(o,0,i));for(const o of e.children)if(o instanceof N){const i=new ve(o.geometry,o.material,s.length);a.forEach((r,n)=>i.setMatrixAt(n,r)),t.root.add(i)}}function kc(t,e){const s=new O;for(const i of Ao){t.spin(s,t.brass,3.54*i,0,0,[[.68,-.2],[.6,.64],[.29,1.1],[.14,3.8],[.22,4.2],[0,4.2]],12);for(const[r,n,c]of[[t.brass,.13,0],[t.gold,.024,.13]])t.wire(s,r,n,[3.54*i,.4,c],[4*i,3,c],[3.6*i,5.1,c],[2*i,7.23,c],[0,8,c]);t.ring(s,t.gold,.52,.034,i*3.54,.79,0).rotation.x=To/2}t.wire(s,t.brass,.08,[-3.54,4.2,0],[-2.85,4.49,.18],[-2.11,4.2,.34]);function a(i){const r=3.54*Math.exp(-.164*i);return new K(r*_t(i),4.2+r*Ct(i),.34*Ct(i*.5))}const o=new Et(Array.from({length:105},(i,r)=>a(r*To/20)));t.put(s,t.brass,new je(o,142,.108,8)),t.put(s,t.gold,new je(o,142,.027,5),0,0,.104);for(let i=0;i<31;i++){const r=i*.32,n=a(r),c=a(r+$s),l=n.clone().lerp(c,.52).add(new K(-Ct(r),_t(r),.34).multiplyScalar(.69*Math.exp(-.16*r)));t.put(s,t.brass,new je(new Oi(n,l,c),6,.038,5))}t.ball(s,t.gold,.21,0,4.2,0),cr(t,s,e)}function Mc(t,e,s,a){const o=new O,i=[];for(const[h,p,f,m]of s)i.push([h,p,f+.31,m*.91],[h+Math.sign(h)*4,p+3,f-.82,m*.63]),e&&Math.abs(h)<Math.abs(p)&&i.push([Math.sign(h)*10,Math.sign(p)*10,f+.52,.74]);for(const[h,p,f,m]of a)i.push([h,p,f,m*1.52]);const r=t.shader(`${Ta}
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
     gradient=mat3(instanceMatrix)*normal;`+xc,"alpha","varying vec3 gradient; varying float seed;");r.forceSinglePass=!0;const n=new H(1,1,66,13),{position:c,uv:l}=n.attributes;function d(h,p){const f=2.55*(h-.5),m=_t(h*$s*11),u=.21+p*(4.68+.21*m+.44*Ct(18*h)+.36*_t(f*3));return[u*Ct(f)*.78,.23+u*_t(f),-.66+p*(.44*m+.67*Ct(f*5))]}for(let h=0;h<c.count;h++){const[p,f,m]=d(l.getX(h),l.getY(h));c.setXYZ(h,p,f,m)}n.computeVertexNormals(),t.put(o,r,n);for(let h=0;h<=11;h++){const p=h/11,[f,m,u]=d(p,1);t.put(o,t.gold,new bo(.081),f,m,u),t.put(o,r,new je(new Et([0,.3,.6,.81,1].map(v=>new K(...d(p+.025*Ct(8*v+h)*(1-v),v)))),9,.056,5))}for(let h=0;h<3;h++){const p=t.group(o,(h-1)*1.58,0,1.31+.46*_t(h));p.rotation.z=(1-h)*.37,p.scale.setScalar([.78,1,.59][h]);const f=t.spin(p,r,0,0,0,[[.6,0],[.26,.46],[.28,1.2],[.54,1.81],[1.04,2.14],[1.09,2.44],[.91,2.51]],40),m=f.geometry.attributes.position;for(let u=0;u<m.count;u++){const v=m.getY(u),g=_t(10*$s*f.geometry.attributes.uv.getX(u))*v*.064;m.setXYZ(u,m.getX(u)*(1+g),v+g,m.getZ(u)*(1+g))}f.geometry.computeVertexNormals(),t.ball(p,t.gold,.3,0,2.19,0);for(let u=0;u<10;u++)t.put(p,t.gold,new bo(.052),1.06*Ct(u*$s/10),2.68,1.06*_t(u*$s/10))}cr(t,o,i)}function Pc(t,e){const s=t.shader(`${Ta}
    float stripe=n(vec2(v.x*23.+t*.046,v.y*.56));
    float soft=sin(3.14159*v.x)*sin(3.14159*v.y);
    vec3 light=mix(vec3(.31,.44,1.),vec3(.16,.91,1.),heat);
    gl_FragColor=vec4(light,soft*soft*(.064+.36*stripe*stripe)*exp(-dist*.022));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    p=centre+side/max(.001,length(side))*p.x*(6.-4.*v.y);
    p.y=26.*v.y;
    p.x-=sign(centre.x)*3.4*v.y;`,"add");s.forceSinglePass=!0;const a=t.shader(`${Ta}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");a.side=Be;for(const o of[s,a]){const i=o===s?1:48,r=new ve(new H(1,1),o,e.length*i);e.forEach(([n,c],l)=>{for(let d=0;d<i;d++){const h=.09+.29*t.rand()**3,p=d%2?1.64:-1.64;r.setMatrixAt(l*i+d,new Oe().makeScale(h,h,h).setPosition(n+(i===1?0:p+.67*t.rand()),0,c+(i===1?0:2+t.rand())))}}),r.frustumCulled=!1,t.root.add(r)}}const{PI:Fs,sin:Zt,cos:Ma}=Math,dr=2*Fs,js=[-1,1],Ze=K,_c="p=(instanceMatrix*vec4(p,1.)).xyz;",Ha=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.48,.73,1.),vec3(1.,.51,.135),heat);
  vec3 pearl=mix(vec3(.76,.93,1.),vec3(1.,.81,.58),heat);`,Ic=`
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
  c+=pearl*(1.26*exp(-limb*419.)+hoop*step(.0,dot(d,axis))*max(step(orbit.y,0.),step(.105,r)));`;function Cc(t,e){if(t!=="amber_sakura_observatory")return;const s=new L,a={color:12941696,density:.017,background:592161,sunPosition:[-3,8,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${Ha}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${Ic}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.116,y)),1.);`;function i(r){const n=[];for(const f of js)if(e)for(const m of js)n.push([f*14,m*21,f>0?Fs:0],[f*21,m*14,m*Fs/2]);else for(let m=0;m<5;m++){const u=40-m*12+(r.stairs?1.55*Zt(m*Fs/2):0);n.push([f*(m===2&&r.stairs?17.6:14),u,f>0?Fs:0])}Tc(r,n),Lc(r,e);const c=new L,l=new L,d=new L,p=[[s,2637428,a.color],[c,12310783,16760204],[l,11322623,16370655],[d,3357035,12407648],[r.stone.color,7769262,7357005],[r.basalt.color,2306905,4334901],[r.brass.color,12244991,14850636],[r.brass.emissive,1320779,4856067],[r.gold.color,11526143,16759133],[a.waterTint,11853055,16766409],[a.waterGlow,726326,2952227]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=ie.smoothstep(f,.28,.9);for(const[u,v,g]of p)u.lerpColors(v,g,m);r.gold.color.multiplyScalar(2.6),a.sunColor=c.getHex(),a.hemiSky=l.getHex(),a.hemiGround=d.getHex(),a.sunIntensity=1.74+m*.66,a.hemiIntensity=1.14}}return{sky:o,fog:a,haze:s,build:i}}function zo(t,e,s,a){const o=new ve(e,s,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,t.root.add(o)}function Tc(t,e){const s=t.shader(`${Ha}
    vec3 face=gradient/max(.001,length(gradient));
    float grain=n(vec2(v.x*31.,v.y*6.))+.38*n(v*67.);
    float snow=smoothstep(.08,.54,face.y+.32*(grain-.6))*(1.-heat);
    vec3 wood=vec3(.022,.008,.016)*(.38+grain)+gilt*.12*max(0.,face.y);
    vec3 c=mix(wood,pearl*(.29+grain*.48),snow);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00036)),1.);`,"gradient=normal;","solid","varying vec3 gradient;"),a=new O,o=[],i=[],r=[];for(const[n,c,l]of e){let d=function(v,g,...b){const y=new Et(b),x=new je(y,b.length*3,1,8),{position:w,uv:k}=x.attributes,I=new Ze;for(let P=0;P<w.count;P++){const T=k.getX(P),S=y.getPointAt(T),C=g+(v-g)*(1-T)**1.4;I.fromBufferAttribute(w,P).sub(S).multiplyScalar(C*(1+.11*Zt(k.getY(P)*19+T*5))).add(S),w.setXYZ(P,I.x,I.y,I.z)}x.computeVertexNormals(),t.put(h,s,x)};const h=t.group(a,n,0,c,l),p=t.rand()*1.7;h.updateMatrix();for(let v=0;v<7;v++){const g=v*dr/7,b=Ma(g),y=Zt(g);d(.66,.09,new Ze(.45*b,1.52,.47*y),new Ze(1.44*b,.51,1.46*y),new Ze(3*b,-.31,3*y))}const f=new Ze(-.59,3.8,.26),m=new Ze(2.32,6.65+p,-.47),u=new Ze(4.96,7.23+p,.21);d(1.61,.12,new Ze(0,-.52,0),new Ze(.39,1.71,-.1),f,new Ze(.08,5.51,.17),m,u,new Ze(6,9.05+p,0)),r.push(u.clone().applyMatrix4(h.matrix));for(let v=0;v<9;v++){const g=v*2.4,b=v<4?f:v<7?m:u,y=new Ze(v>=7?5.9:1+4.92*Ma(g),6.32+v*.52+p,4.41*Zt(g)+t.rand()-.5),x=b.clone().lerp(y,.58).add(new Ze(-.67,.88,t.rand()-.48));d(v<4?.53:.29,.054,b,x,y);for(const w of js){const k=y.clone().add(new Ze(-1.32*t.rand(),w*.84,w*(1+t.rand())));d(.15,.021,x,y.clone().lerp(k,.5),k),k.applyMatrix4(h.matrix);const I=1.43+.81*t.rand();o.push(new Oe().makeScale(I,.56*I,I).setPosition(k));for(let P=0;P<72;P++){const T=t.rand()*2-1,S=I*Math.sqrt(1-T*T),C=P*2.4,R=.16+.39*t.rand();i.push(new Oe().makeScale(R,R,R).setPosition(k.x+S*Ma(C),k.y+T*I*.56,k.z+S*Zt(C)))}}}}t.batch(a),t.root.add(a),Ac(t,o,i),zc(t,r)}function Ac(t,e,s){const a=`${Ha}
    vec3 blush=mix(vec3(.32,.68,1.),vec3(1.,.092,.235),heat);
    vec3 ivory=mix(vec3(.84,.97,1.),vec3(1.,.72,.59),heat);`,o=t.shader(`${a}
    float grain=n(p.xz*4.8+p.y*2.);
    float lit=clamp(.27+.5*height+.5*grain,.0,1.);
    vec3 c=mix(blush*.36,ivory*1.25,lit*lit);
    gl_FragColor=vec4(mix(haze,c,exp(-.00046*dist*dist)),.54+.43*grain);`,"height=p.y;p*=.91+.08*sin(p.x*11.+p.z*8.);"+_c,"alpha","varying float height;");o.side=Be,zo(t,new bo(1,2),o,e);const i=t.shader(`${a}
    vec2 q=v*2.-1.;
    float r=length(q), a=bearingAngle(q)+seed*6.28;
    float lobe=mix(.56+.36*cos(6.*a),.73+.19*cos(5.*a),heat);
    float edge=1.-smoothstep(lobe-.12,lobe+.07,r);
    vec3 c=mix(blush,ivory,.62*seed+.38*r)+pearl*exp(-r*9.);
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),edge*.88);`,`
    seed=fract(float(gl_InstanceID)*.61803);
    p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float seed;");i.side=Be,zo(t,new H,i,s)}function zc(t,e){const s=new O;t.wire(s,t.brass,.028,[0,1.58,0],[0,3.54,0]),t.ring(s,t.brass,1.62,.092),t.ring(s,t.gold,1.51,.021),t.ring(s,t.brass,1.44,.064).rotation.y=1.13,t.ring(s,t.gold,1.38,.023).rotation.x=.93,t.ring(s,t.brass,1.21,.045).rotation.set(1.34,.04,-.54,"ZXY"),t.spin(s,t.brass,0,0,0,[[0,-2.14],[.16,-1.72],[.037,-1.49],[.037,1.52],[.18,1.69],[0,2.1]],12);for(let a=0;a<48;a++){const o=a*dr/48;t.put(s,t.gold,new Q(.032,a%4?.086:.24,.049),1.46*Zt(o),1.46*Ma(o),0).rotation.z=-o}t.ball(s,t.gold,.26,0,0,0),t.ball(s,t.gold,.12,0,-2.11,0),t.repeat(t,s,e.length,(a,o,i)=>{a.position.copy(e[o]),a.position.y-=3.52,a.rotation.y=.85*o+i*.086+.16*Zt(.26*i+o)})}function Lc(t,e){const s=t.shader(`${Ha}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float fade;");s.side=Be;const a=Array.from({length:1152},(o,i)=>{const r=e?js[i%2]*(8+22*t.rand()):58*t.rand()-10,n=t.stairs&&Math.abs(r-16)<7?11:7.3,c=js[(i>>1)%2]*(n+(e?21:10)*t.rand()),l=.085+.15*t.rand();return new Oe().makeScale(l,l,l).setPosition(c,0,r)});zo(t,new H,s,a)}const{PI:ct,sin:Tt,cos:Kt}=Math,Ec=ct*2,Wt=[-1,1],Lo="p=(instanceMatrix*vec4(p,1.)).xyz;",Ys=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.44,.76,1.),vec3(1.,.60,.18),heat);
  vec3 pearl=mix(vec3(.78,.94,1.),vec3(1.,.88,.66),heat);`,hr=`
  vec2 grid=dome*145., cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell-7.),hash(cell+42.));
  float starlight=smoothstep(.86,1.,hash(cell))*exp(-dot(delta,delta)*83.);`,pr=`
  vec3 axes[3]=vec3[3](normalize(vec3(-.19+.078*sin(t*.11),.245+.065*cos(t*.13),-1.)),
    normalize(vec3(.199+.083*cos(t*.091),.236+.073*sin(t*.14),-1.)),
    normalize(vec3(.037+.12*sin(t*.079),.413+.05*cos(t*.09),-1.)));
  vec3 light[3]=vec3[3](mix(pearl,gilt,.53),mix(vec3(.28,.69,1.),vec3(1.,.069,.012),heat),vec3(.073,.29,1.));`,Dc=`${hr}${pr}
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
  c+=pearl*sum*sum*.038;`,Rc=`
  float rho=length(d.xz);
  float turn=bearingAngle(d.xz)/6.283185307;
  float pixel=length(fwidth(d.xz))*.159155/max(.001,rho);`,$c=`${hr}${Rc}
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
  c+=gilt*exp(-iris*54.)*(.6+.38*cos(turn*150.79645+t*.46))*smoothstep(.04,.1,rho);`,fi={trisol_syzygy_plain:{body:Dc,sculpt:Oc,fogHex:8734562,warmSun:16764830,warmWater:16045764,warmGlow:1970468},sophon_sky_lattice:{body:$c,sculpt:Wc,fogHex:2374504,warmSun:11855103,warmWater:10935551,warmGlow:662582}};function Fc(t,e){if(!Object.hasOwn(fi,t))return;const{body:s,sculpt:a,fogHex:o,warmSun:i,warmWater:r,warmGlow:n}=fi[t],c=new L,l={color:o,density:.013,background:461336,sunPosition:[2,9,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},d=`${Ys}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${s}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.071,y)),1.);`;function h(p){const f=[];for(const x of Wt)if(e)for(const w of Wt)f.push([x*14,w*24,Math.atan2(-x*.83,-w)],[x*24,w*14,Math.atan2(-x,-w*.83)]);else for(let w=0;w<5;w++){const k=w===2&&p.stairs?19:w===4?18:14.8;f.push([x*k,43-14*w,-x*.94])}const m=f.map(([x,w,k])=>new Oe().makeRotationY(k).setPosition(x,0,w));a(p,m);const u=new L,v=new L,g=new L,y=[[c,2111072,o],[u,12115199,i],[v,11060991,12636920],[g,2503768,4338260],[p.stone.color,7111332,4213346],[p.basalt.color,1911624,1580078],[p.brass.color,11720959,15246420],[p.brass.emissive,1189960,4988166],[p.gold.color,11067647,16760418],[l.waterTint,10409215,r],[l.waterGlow,529454,n]].map(([x,w,k])=>[x,new L(w),new L(k)]);return x=>{const w=ie.smoothstep(x,.28,.9);for(const[k,I,P]of y)k.lerpColors(I,P,w);p.gold.color.multiplyScalar(2.6),l.sunColor=u.getHex(),l.hemiSky=v.getHex(),l.hemiGround=g.getHex(),l.sunIntensity=2.3+w*.82,l.hemiIntensity=1.15}}return{sky:d,fog:l,haze:c,build:h}}function mr(t,e,s,a){const o=new ve(e,s,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,t.root.add(o)}function qc(t,e,s){t.batch(e);for(const a of e.children)a instanceof N&&mr(t,a.geometry,a.material,s)}function Aa(t,e,s,a){t.repeat(t,e,s.length,(o,i,r)=>{o.matrixAutoUpdate=!1,a(o,i,r),o.updateMatrix(),o.matrix.premultiply(s[i])})}function Bc(t,e,s){const o=t.shader(`${Ys}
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
    p=(instanceMatrix*vec4(stream,1.)).xyz+transpose(mat3(viewMatrix))*p*(.55+seed);`,"add","varying float fade,seed;"),i=.26;mr(t,new H(i,i),o,Array.from({length:e.length*25},(r,n)=>e[n%e.length]))}function Oc(t,e){const s=new O;for(const c of Wt){for(const l of Wt)t.bevel(s,t.basalt,.85,11.6,.72,l*4,5.7,c,.12),t.bevel(s,t.brass,.13,11.5,.1,l*3.8,5.75,c+.38),t.bevel(s,t.stone,1.38,1.6,1.35,l*4,.7,c,.13);t.ring(s,t.basalt,4,.41,0,11.5,c,ct),t.ring(s,t.brass,3.66,.08,0,11.5,c+.23,ct),t.ring(s,t.gold,4.07,.037,0,11.5,c+.41,ct)}t.put(s,t.brass,new j(.42,.42,3.5,24),0,15.3).rotation.x=ct/2,t.ring(s,t.brass,1.4,.11,0,15.3,1.45),t.ring(s,t.gold,1.05,.044,0,15.3,1.45),t.ring(s,t.brass,1.23,.063,0,15.3,1.45).rotation.x=.94;for(let c=-8;c<=8;c++){const l=c*.036;t.bevel(s,t.brass,.067,c%4===0?.73:.36,.1,11.58*Tt(l),15.3-11.58*Kt(l),-.08).rotation.z=l}for(const c of[11.4,11.76])t.ring(s,t.gold,c,.028,0,15.3,0,.61).rotation.z=-ct/2-.305;qc(t,s,e);const a=new O;for(const c of Wt)t.bevel(a,t.brass,.08,11,.08,.14*c,-5.5,0);t.spin(a,t.brass,0,-11.55,0,[[0,-1.32],[.36,-.72],[.93,-.25],[.97,.1],[.55,.61],[.22,1],[0,1.02]],32),t.ring(a,t.gold,1.01,.04,0,-11.56).rotation.x=ct/2,t.ring(a,t.brass,1.36,.057,0,-11.55),t.ring(a,t.brass,1.18,.042,0,-11.55).rotation.y=.76,Aa(t,a,e,(c,l,d)=>{c.position.set(0,15.3,0),c.rotation.set(0,0,.186*Tt(d*(.68+.037*l)+l*1.4))});const o=t.shader(`${Ys}${pr}
    vec3 eye=normalize(cameraPosition-p), N=normalize(grad), R=reflect(-eye,N);
    float rim=pow(1.-clamp(abs(dot(N,eye)),0.,1.),2.7);
    vec3 c=mix(vec3(.013,.021,.063),vec3(.42,.65,.95),smoothstep(.0,.68,R.y));
    c+=pearl*(exp(-abs(R.y)*31.)+rim*.88)+gilt*.32*exp(-abs(R.y+.17)*16.);
    for(int j=0;j<3;j++){
      float r=length(R-axes[j]);
      c+=light[j]*(4.*exp(-r*r*166.)+.74*exp(-r*5.));
    }
    gl_FragColor=vec4(mix(haze,c,exp(-.00016*dist*dist)),1.);`,"grad=mat3(instanceMatrix)*normal;"+Lo,"solid","varying vec3 grad;"),i=new O,r=Array.from({length:25},(c,l)=>{const d=ct*l/24;return[Tt(d)*(.63+.32*Kt(d)),-1.52*Kt(d)]});t.spin(i,o,0,0,0,r,32).rotation.z=ct/2;const n=t.shader(`${Ys}
    gl_FragColor=vec4(pearl,pow(1.-v.x,2.)*.85*exp(-dist*.026));`,Lo);t.ring(i,n,2.1,.054,0,0,-2.1,2.45).rotation.set(-ct/2,0,-ct/2),Aa(t,i,e,(c,l,d)=>{const h=d*.31+l*2.39;c.position.set(2.1*Kt(h),6.4+.68*Tt(d*.47+l),4.3+2.1*Tt(h)),c.rotation.set(0,ct/2-h,0)})}function Wc(t,e){const s=new O,a=t.shader(`${Ys}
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
    gl_FragColor=vec4(c,clamp(.27+rim+trace,.0,.94)*exp(-.00018*dist*dist));`,"grad=mat3(instanceMatrix)*normal;"+Lo,"alpha","varying vec3 grad;");t.bevel(s,a,5,16,.34,0,9,0,.13);for(const o of Wt){t.bevel(s,t.basalt,.38,16.9,.61,o*2.56,9,0,.09),t.bevel(s,t.brass,.073,16.6,.1,o*2.5,9,.31),t.bevel(s,t.basalt,5.3,.41,.62,0,9+o*8,0,.09),t.bevel(s,t.gold,4.76,.05,.08,0,9+o*7.9,.32);for(const i of Wt)t.bevel(s,t.brass,.68,1.2,.73,o*2.53,9+i*7.59,0,.08)}Aa(t,s,e,(o,i,r)=>{o.position.set(0,.35*Tt(i+r*.36),0),o.rotation.set(-.057,.12*Tt(i*2.4),.065*Kt(i))});for(const o of Wt){const i=new O,r=2.14+o*.48;t.ring(i,t.brass,r,.087),t.ring(i,t.gold,r-.18,.032),t.ring(i,t.brass,r-.34,.052).rotation.y=.63;for(let n=0;n<12;n++){const c=Ec*n/12;t.bevel(i,t.gold,.06,n%3===0?.37:.16,.1,-r*Tt(c),r*Kt(c),0).rotation.z=c}o<0&&t.put(i,t.gold,new Ye(.58)),Aa(t,i,e,(n,c,l)=>{n.position.set(0,8.35+.47*Tt(c+l*.36),3.7),n.rotation.set(.55*o+.27*Kt(l*.27+c),o*l*.31+c*.66,o*l*.16)})}Bc(t,e)}const{PI:ta,sin:za,cos:ur}=Math,fr=ta*2,Ss=[-1,1],Xs=Oe,sa="p=(instanceMatrix*vec4(p,1.)).xyz;",ss=`
  float heat=smoothstep(.28,.90,H);
  vec3 brass=mix(vec3(.48,.74,1.),vec3(1.,.47,.108),heat);
  vec3 silver=mix(vec3(.72,.91,1.),vec3(1.,.85,.61),heat);`,Hc=`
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
  c+=silver*exp(-y*11.)*(.36+1.7*exp(-abs(d.x-.24)*7.));`,Gc=`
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
  c+=y*(silver*4.*exp(-cut*448.)+prism*1.53*exp(-cut*53.)+.12*exp(-cut*8.));`;function Vc(t,e){const s=t==="brutalist_desert_cathedral";if(!s&&t!=="two_d_foil_horizon")return;const a=new L,o={color:s?15042894:4668285,background:526621,density:s?.016:.011,sunPosition:[7,8,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},i=`${ss}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${s?Hc:Gc}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.078,y)),1.);`;function r(n){const c=[];for(const u of Ss)if(e)for(const v of Ss)c.push([u*13,v*24,Math.atan2(-u,-v*.76)],[u*24,v*13,Math.atan2(-u*.76,-v)]);else for(let v=0;v<5;v++){const g=v===2&&n.stairs?18:v===4?19:14;c.push([u*g,43-v*14,-u*(ta/2-.53)])}const l=c.map(([u,v,g])=>new Xs().makeRotationY(g).setPosition(u,0,v));s?Nc(n,l):Yc(n,l);const d=new L,h=new L,p=new L,m=[[a,s?9481153:1456484,o.color],[d,12772863,s?16760950:16768688],[h,13557487,s?16767916:11841267],[p,3229032,s?11881771:6894965],[n.stone.color,12241882,s?12416080:3355476],[n.basalt.color,3491683,s?4597555:1249574],[n.brass.color,11919359,16166484],[n.brass.emissive,858930,4200196],[n.gold.color,12318463,16757336],[o.waterTint,13033215,s?16766373:14734591],[o.waterGlow,397354,s?3477252:722467]].map(([u,v,g])=>[u,new L(v),new L(g)]);return u=>{const v=ie.smoothstep(u,.28,.9);for(const[g,b,y]of m)g.lerpColors(b,y,v);n.gold.color.multiplyScalar(2.4),o.sunColor=d.getHex(),o.hemiSky=h.getHex(),o.hemiGround=p.getHex(),o.sunIntensity=2.3+v*.8,o.hemiIntensity=1.21}}return{sky:i,fog:o,haze:a,build:r}}function fs(t,e,s,a){const o=new ve(e,s,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,t.root.add(o)}function vr(t,e,s){t.batch(e);for(const a of e.children)a instanceof N&&fs(t,a.geometry,a.material,s)}function Nc(t,e){const s=new O,a=[],{stone:o,basalt:i,brass:r,gold:n}=t;for(const c of Ss){for(const[d,h,p,f,m]of[[i,3.35,2.38,26,3.58],[o,3.66,1.52,24,4.03],[r,3.47,.09,21.8,4.15]]){const u=new Ht;u.moveTo(c*h,-.4),u.lineTo(c*h,9),u.quadraticCurveTo(c*h,14.7,0,18.3),u.lineTo(0,f-2.1),u.lineTo(c*1.45,f),u.lineTo(c*(h+p),10),u.lineTo(c*(h+p),-.4),u.closePath(),t.put(s,d,new Gt(u,{depth:m,bevelThickness:.045,bevelSize:.035,bevelSegments:1,curveSegments:12}),0,0,-m/2)}const l=new Ht;l.moveTo(-6,-.4),l.lineTo(-5.3,10),l.lineTo(-1.6,21.5),l.lineTo(-1,15),l.quadraticCurveTo(-4.6,10,-4.55,-.4),t.put(s,o,new Gt(l,{depth:.91,bevelEnabled:!1}),c*3.13+.455,0,0).rotation.y=-ta/2;for(let d=0;d<5;d++){const h=c*(2.83+d*.52),p=22.8-d*1.93,f=-2.69;t.put(s,i,new j(.23,.26,p,10),h,p/2,f),t.put(s,r,new j(.25,.25,.19,10),h,p-.14,f),t.put(s,n,new j(.247,.247,.07,10),h,p-.57,f),t.put(s,r,new Q(.046,p-.92,.04),h,p/2-.46,f+.24)}for(let d=0;d<5;d++){const h=7.6-d*.68,p=c*(3.52+d*.48);t.bevel(s,i,.34,h,1.3,p,h/2,1.96),t.bevel(s,r,.085,h-.15,.19,p,h/2,2.64)}for(let d=0;d<3;d++)t.bevel(s,i,.48,4.6+d,.42,c*(.42+.69*d),17.8-.84*d,2.04).rotation.z=-c*.18,t.bevel(s,n,.055,4+d,.08,c*(.42+.69*d),17.8-.84*d,2.27).rotation.z=-c*.18;t.bevel(s,r,1.8,.56,1.49,c*4.43,10.48,2.37),t.bevel(s,n,1.49,.098,.28,c*4.43,10.22,3.09);for(const d of e)a.push(d.clone().multiply(new Xs().makeTranslation(c*4.43,5.13,3.17)))}t.bevel(s,r,.26,9.3,.35,0,13.9,1);for(const[c,l,d]of[[r,3.32,.206],[i,3.08,.15],[n,3.03,.044]])t.ring(s,c,l,d,0,9.3,1);for(let c=0;c<72;c++){const l=c*fr/72;t.put(s,c%6?r:n,new Q(.044,c%6?.17:.36,.09),3.28*za(l),9.3+3.28*ur(l),1.207).rotation.z=-l}vr(t,s,e),Uc(t,e),jc(t,a)}function Uc(t,e){const s=new O,a=t.shader(`${ss}
    vec3 eye=normalize(cameraPosition-p);
    float shine=abs(dot(eye,normalize(facet)));
    float streak=n(vec2(v.x*8.,v.y*184.));
    float spec=exp(-abs(shine-.73)*17.)+.36*pow(shine,14.);
    vec3 c=brass*(.055+shine*shine*.46+streak*.14)+silver*spec*.85;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"facet=mat3(instanceMatrix)*normal;"+sa,"solid","varying vec3 facet;");for(let r=0;r<18;r++){const n=new Ht;n.moveTo(.04,.44),n.quadraticCurveTo(-.52,1.8,.12,2.92),n.lineTo(1,2.71),n.quadraticCurveTo(.14,1.8,.18,.44),t.put(s,a,new Gt(n,{depth:.058,bevelEnabled:!1,curveSegments:5})).rotation.set(0,.64,r*fr/18,"ZXY")}t.ring(s,t.brass,1.12,.048,0,0,.19),t.spin(s,t.brass,0,0,0,[[0,-.52],[.56,-.1],[.51,.39],[.21,.86],[0,1]],24).rotation.x=ta/2,t.ring(s,t.gold,.43,.036,0,0,.54);const o=e.map(r=>r.clone().multiply(new Xs().makeTranslation(0,9.3,1))),i=new Xs;t.repeat(t,s,e.length,(r,n,c)=>{r.matrixAutoUpdate=!1,r.matrix.multiplyMatrices(o[n],i.makeRotationZ(n+c*(.082+.034*za(n))))})}function jc(t,e){const s=t.shader(`${ss}
    float x=v.x+.009*sin(p.y*2.+t+seed)+.015*(1.-v.y)*sin(p.y*3.+t*2.);
    float fall=sqrt(1.02-v.y)*17.-t*3.1;
    float stream=n(vec2(x*19.+seed,fall*.41))+.52*n(vec2(x*93.,fall*2.7));
    float glint=smoothstep(.72,.93,n(vec2(x*201.,fall*21.)));
    float fade=smoothstep(0.,.16,min(x,1.-x))*smoothstep(0.,.12,v.y);
    vec3 c=brass*(.67+stream)+silver*(glint+stream*stream*.77);
    gl_FragColor=vec4(c,fade*stream*exp(-dist*.014));`,"seed=float(gl_InstanceID)*4.3;"+sa,"add","varying float seed;");fs(t,new H(1.69,10.22),s,e);const a=t.shader(`${ss}
    vec2 q=v*2.-1.;
    float dust=n(q*3.+vec2(seed,-t*.32))+.47*n(q*7.+t*.41);
    float density=exp(-dot(q,q)*4.9)*dust;
    gl_FragColor=vec4(brass+silver*.36,density*exp(-dist*.022));`,`
    seed=float(gl_InstanceID);
    vec3 centre=instanceMatrix[3].xyz;
    vec2 side=vec2(centre.z-cameraPosition.z,cameraPosition.x-centre.x);
    p.xz=side*p.x/max(.001,length(side));
    p+=centre;
    p.y-=4.6;`,"add","varying float seed;");fs(t,new H(5.1,3.8),a,e);const o=t.shader(`${ss}
    float spot=exp(-dot(v-.5,v-.5)*18.);
    gl_FragColor=vec4(silver*1.9,spot*fade*exp(-dist*.023));`,`
    float id=float(gl_InstanceID);
    float age=fract(id*.618+t*(.24+.09*sin(id)));
    fade=sin(age*3.14159);
    float x=sin(id*4.32)*(.64+age*1.3);
    vec3 drop=vec3(x,-5.+age*(1.-age)*(4.+3.*cos(id)),age*.51);
    p=(instanceMatrix*vec4(drop,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add","varying float fade;");fs(t,new H(.112,.112),o,e.flatMap(i=>Array(84).fill(i)))}function Yc(t,e){const s=new O,a=t.shader(`${ss}
    vec3 ray=reflect(normalize(p-cameraPosition),normalize(face));
    float gleam=abs(ray.y-.16-.39*ray.x*ray.x);
    float seam=abs(fract(p.y*1.13)-.5);
    float strut=abs(sin((ray.x-ray.z)*14.));
    vec3 c=vec3(.007,.009,.023)+vec3(.084,.15,.41)*exp(-gleam*6.);
    c+=silver*(.46*exp(-gleam*59.)+.12*exp(-strut*6.));
    c+=brass*.4*exp(-seam*41.);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00013)),1.);`,"face=mat3(instanceMatrix)*normal;"+sa,"solid","varying vec3 face;");t.bevel(s,t.basalt,6.6,1.1,5.9,0,.26,0,.14),t.bevel(s,t.brass,6.28,.13,5.58,0,.85,0),t.bevel(s,a,5,6.2,3,0,3,-.88,.17);for(const o of Ss){t.bevel(s,a,1.52,6.4,4.9,1.95*o,3.16,0,.14),t.bevel(s,t.brass,.18,6.24,5,1.28*o,3.24,0),t.bevel(s,t.gold,.046,5.9,.05,1.28*o,3.25,2.52);for(let i=0;i<5;i++){const r=4.8-.56*i;t.bevel(s,t.brass,.11,r,.31,o*(1.59+i*.21),r/2+.92,2.46)}}t.bevel(s,t.gold,.083,5.58,.16,0,3.41,1.61),t.ring(s,t.brass,1.37,.104,0,3.92,1.79),t.ring(s,t.gold,1.11,.031,0,3.92,1.8),t.ball(s,a,.83,0,3.92,1.8);for(let o=0;o<5;o++){const i=t.group(s,0,6.55+.45*o+.053*o*o,0,o*o*.021);t.bevel(i,a,5.43,.39-o*.05,5.04,0,0,0),t.bevel(i,t.brass,5.47,.046,5.08,0,.19-o*.025,0)}vr(t,s,e),Xc(t,e),Zc(t,e)}const gr=`${ss}
  vec3 eye=normalize(cameraPosition-p);
  float incidence=abs(dot(eye,normalize(face)));
  vec3 film=.54+.45*cos(vec3(.29,2.46,4.41)+incidence*8.+v.x*1.6+seed);
  film=mix(vec3(.16,.41,.76)+film*.29,film,heat);`;function Xc(t,e){const s=t.shader(`${gr}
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
    ${sa}`,"alpha","varying vec3 face; varying float seed;");s.forceSinglePass=!0,fs(t,new H(5.43,5.04),s,e.flatMap(a=>Array(13).fill(a)))}function Zc(t,e){const s=new O;for(const r of Ss){t.put(s,t.brass,new Q(.089,4,.09),r*2,0,0),t.put(s,t.brass,new Q(4,.086,.09),0,r*2,0),t.put(s,t.gold,new Q(.032,5.65,.032)).rotation.z=r*ta/4;for(const n of Ss)t.put(s,t.gold,new Q(.18,.18,.18),r*2,n*2,0)}const a=new Xs;t.repeat(t,s,e.length*3,(r,n,c)=>{const l=n%3,d=n*2.4+c*.097;r.position.set(3.9*ur(d),7.3+4.9*l+.5*za(d*2),3.9*za(d)),r.rotation.set(.44+l*.32,-d,.74+l*.62,"YXZ"),r.scale.setScalar(.54+l*.16),a.compose(r.position,r.quaternion,r.scale),r.matrixAutoUpdate=!1,r.matrix.multiplyMatrices(e[Math.floor(n/3)],a)});const o=t.shader(`${gr}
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
    ${sa}`,"add","varying vec3 face; varying float seed,fade;"),i=new Re;i.setAttribute("position",new qe([-.17,0,0,.17,0,0,0,.85,0],3)),i.setAttribute("uv",new qe([0,0,1,0,.5,1],2)),fs(t,i,o,e.flatMap(r=>Array(65).fill(r)))}const{PI:Qt,cos:Kc,sin:Qc}=Math,Ws=[-1,1],Yo=Oe,La="p=(instanceMatrix*vec4(p,1.)).xyz;",Zs=`
  float heat=smoothstep(.28,.90,H);
  vec3 pearl=mix(vec3(.64,.86,1.),vec3(1.,.84,.57),heat);
  vec3 fire=mix(vec3(.11,.38,1.),vec3(1.,.34,.056),heat);`,Jc=`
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
  c+=light*(.17+.39*bank+shaft)*exp(-y*16.);`,e0=`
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
  c+=haze*exp(-y*15.)*(.56+.51*n(vec2(d.x*11.+d.z*5.,y*84.)))*smoothstep(0.,.04,edge);`;function t0(t,e){const s=t==="acoustic_monolith_fog";if(!s&&t!=="gargantua_tidal_pier")return;const a=new L,o={color:s?12170928:9525059,density:s?.019:.011,background:725025,sunPosition:[-4,8,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},i=`${Zs}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    ${s?Jc:e0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.052,y)),1.);`;function r(n){s?s0(n,e):o0(n,e);const c=new L,l=new L,d=new L,p=[[a,s?9678790:3753845,o.color],[c,12839935,s?16768932:16755549],[l,11913711,s?14471101:16762257],[d,2635872,s?6908279:4532793],[n.stone.color,9743040,s?9668470:7688253],[n.basalt.color,1911881,s?3552058:2235174],[n.brass.color,11853055,15313239],[n.brass.emissive,794169,5514500],[n.gold.color,10675455,16760417],[o.waterTint,s?11852012:12901631,s?12109778:16768692],[o.waterGlow,s?1650497:660020,s?2437954:3152164]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=ie.smoothstep(f,.28,.9);for(const[u,v,g]of p)u.lerpColors(v,g,m);n.gold.color.multiplyScalar(2.6),o.sunColor=c.getHex(),o.hemiSky=l.getHex(),o.hemiGround=d.getHex(),o.sunIntensity=2.45+m*.58,o.hemiIntensity=1.27}}return{sky:i,fog:o,haze:a,build:r}}function rs(t,e,s,a){const o=new ve(e,s,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,t.root.add(o)}function Eo(t,e,s){t.batch(e);for(const a of e.children)a instanceof N&&rs(t,a.geometry,a.material,s)}function ft(t,e,s){return new Yo().makeRotationY(s).setPosition(t,0,e)}function s0(t,e){const s=[],a=[];for(const d of Ws)if(e)for(let h=0;h<4;h++){const p=new Yo().makeRotationY(h*Qt/2);s.push(p.clone().multiply(ft(d*9.24,-36,-d*.44))),d>0&&s.push(p.clone().multiply(ft(20,-20,-Qt/4))),a.push(p.multiply(ft(d*13.6,-24,-d*.5)))}else{for(const[h,p]of[[13,44],[15.8,27],[10.5,-1],[20,-24]])s.push(ft(d*h,p,-d*.76));a.push(ft(d*14,15,-d*.66),ft(d*13,39,-d*1.37))}const o=new We(1,64,56),i=o.attributes.position,r=d=>Math.sign(d)*Math.pow(Math.abs(d),.49);for(let d=0;d<i.count;d++){const h=i.getX(d),p=i.getY(d),f=i.getZ(d),m=r(h)*(2.68+.46*p),u=r(p);i.setXYZ(d,m+.67*(1-u*u),12.8*(1+u)+1.2,r(f)*1.24+.17*m*m+.62*u)}o.computeVertexNormals();const n=t.shader(`${Zs}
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
    ${La}`,"solid","varying vec3 face;");rs(t,o,n,s);const c=t.shader(`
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
    ${La}`,"alpha","varying float seed;");c.forceSinglePass=!0,rs(t,new H(6.7,4),c,s),a0(t,a);const l=new O;for(const d of Ws){t.ring(l,t.brass,1.3,.043,0,2.04,d*.078),t.ring(l,t.gold,1.23,.014,0,2.04,d*.078);for(let h=1;h<4;h++){const p=d*(1.22+.29*h),f=3.1-h*.62;t.spin(l,t.brass,p,2.38-f*.5,0,[[.079,0],[.062,.16],[.057,f],[.03,f+.18],[0,f+.2]],12),t.ring(l,t.gold,.067,.013,p,2.51-f*.5,0).rotation.x=Qt/2}}t.spin(l,t.brass,0,1.48,0,[[0,0],[.132,.29],[.024,.57],[.019,2.75],[0,2.76]],16),t.ball(l,t.gold,.09,0,1.76,.11),Eo(t,l,a)}function a0(t,e){const s=t.shader(`${Zs}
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
    ${La}`,"alpha","varying float seed;");s.forceSinglePass=!0,rs(t,new H(12,12),s,e);const a=t.shader(`
    float spot=1.-smoothstep(.23,.49,length(v-.5));
    gl_FragColor=vec4(.004,.006,.012,spot*fade*exp(-dist*.012));`,`
    float id=float(gl_InstanceID), seed=floor(id/172.)*1.71;
    float age=fract(id*.387+t*(.034+.016*sin(id)));
    fade=sin(age*3.14159);
    float a=id*2.4+.12*age;
    float r=3.59+age*(1.32*sin(id*3.12)+.41);
    vec3 loc=vec3(cos(a)*r,8.7+.23*sin(t*.23+seed)+sin(a)*r+age*age*.77,.48*sin(id));
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.62+.49*sin(id*4.));`,"alpha","varying float fade;");a.forceSinglePass=!0,rs(t,new H(.136,.136),a,e.flatMap(o=>Array(172).fill(o)))}function o0(t,e){const s=[],a=[];for(const n of Ws)if(e)for(const c of Ws)s.push(ft(21*n,21*c,Math.atan2(-n,-c))),a.push(ft(10*n,19*c,Math.atan2(-n,-c)),ft(19*n,10*c,Math.atan2(-n,-c)));else{for(const c of[-10,19,48])s.push(ft((t.stairs?17:15)*n,c,-n*Qt/2));for(const c of[-6,11,28,45])a.push(ft(n*(c===11?11:9),c,-n*.81))}i0(t,s);const o=new O,i=t.group(o);i.rotation.z=-.194,t.bevel(i,t.basalt,.71,8.9,.61,0,4.27,0,.11),t.bevel(i,t.brass,.116,8.79,.65,-.22,4.26,0),t.bevel(i,t.gold,.034,8.26,.04,-.22,4.41,.331);for(const n of Ws)t.bevel(i,t.brass,.074,2.4,.09,n*.24,9.12,0),t.bevel(i,t.gold,.046,.64,.058,n*.24,10.48,0);for(let n=0;n<11;n++)t.put(i,n%5?t.brass:t.gold,new Q(n%5?.21:.35,.038,.03),.088,6.51+n*.14,.308);t.ring(i,t.brass,.62,.067,0,9.53,0).rotation.y=.39,t.ring(i,t.gold,.47,.02,0,9.53,0).rotation.y=.39,t.ball(i,t.gold,.102,0,9.53,0),t.spin(o,t.basalt,0,0,0,[[1.34,-.21],[1.34,.44],[.74,1.05],[0,1.05]]),t.ring(o,t.gold,1.3,.048,0,.458,0).rotation.x=Qt/2,Eo(t,o,a);const r=new O;for(const[n,c]of[[22,.17],[22.46,.17],[25,-.25]]){const l=t.group(r);l.rotation.set(Qt/2+.24,.06,c,"ZYX"),t.put(l,t.gold,new Ie(n,.037,5,160)),t.put(l,t.brass,new Ie(n+.15,.085,6,160));for(let d=0;d<60;d++){const h=d*Qt/30;t.put(l,t.gold,new Q(.061,d%5?.44:.97,.06),n*Qc(h),n*Kc(h),0).rotation.z=-h}}Eo(t,r,[new Yo().makeTranslation(0,20,e?0:19)])}const vi=`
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
  }`;function i0(t,e){const s=t.shader(`${Zs}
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
    ${La}`,"alpha",vi);s.forceSinglePass=!0,rs(t,new H(29,15,192,42),s,e);const a=t.shader(`${Zs}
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
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add",vi+"varying float fade;");rs(t,new H(.168,.226),a,e.flatMap(o=>Array(384).fill(o)))}const{PI:qs,cos:$t,sin:ut}=Math,yr=[-1,1],Do=K,br=Oe,xr="p=(instanceMatrix*vec4(p,1.)).xyz;",Ga=`
  float heat=smoothstep(.28,.90,H);
  vec3 pearl=mix(vec3(.74,.83,1.),vec3(1.,.84,.61),heat);`,vs=t=>`mix(vec3(.49,.53,.85)+.31*(.52+.48*cos((${t})+vec3(0.,2.13,4.24))),
  .068+pow(.52+.48*cos((${t})+vec3(0.,2.13,4.24)),vec3(2.)),heat)`,r0=`
  vec2 q=dome+vec2(.09,.64);
  float r=length(q), a=bearingAngle(q);
  float spiral=3.*a+11.*r-.13*t;
  vec2 uv=4.*q+.42*vec2(cos(spiral),sin(spiral))*smoothstep(0.,.29,r);
  uv+=.51*sin(uv.yx*2.1+t*.036)+.21*cos(uv*5.-t*.047);
  float curl=n(uv*1.7)+.33*n(uv*4.3);
  float path=15.*r+2.1*sin(uv.x*2.+curl)+3.*curl+.08*t;
  vec3 opal=${vs("path")};
  float wave=sin(uv.y*3.1+curl)+cos(uv.x*2.-curl);
  float lace=exp(-abs(wave)*13.)+.38*exp(-abs(wave-.16)*19.);
  vec3 deep=mix(vec3(.081,.077,.21),vec3(.043,.008,.102),heat);
  vec3 c=deep+opal*(.09+.35*curl*curl)+${vs("path+1.3")}*lace*.59;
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
    vec3 shell=${vs("11.*f+2.*sin(angle+i)+t*.11")};
    c=mix(c,deep+shell*.13,.56*(1.-smoothstep(.75,1.,f)));
    c+=shell*(exp(-edge*9.)*(.45+glint)+.66*exp(-lip*118.));
    c+=pearl*(1.+3.*glint)*exp(-edge*134.);
  }`;function n0(t,e){if(t!=="prismatic_shimmer_glade")return;const s=new L,a={color:15187410,density:.016,background:725025,sunPosition:[-6,9,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${Ga}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${r0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.084,y)),1.);`;function i(r){const n=l0(e,r.stairs);c0(r,n),d0(r,n);const c=new L,l=new L,d=new L,p=[[s,12831468,a.color],[c,14020095,16765103],[l,11520762,15585791],[d,3160425,6706076],[r.stone.color,9742011,10980011],[r.basalt.color,2636115,4535129],[r.brass.color,13102079,15313239],[r.brass.emissive,794169,5514500],[r.gold.color,10675455,16755849],[a.waterTint,12836095,15785215],[a.waterGlow,1056576,3217993]].map(([f,m,u])=>[f,new L(m),new L(u)]);return f=>{const m=ie.smoothstep(f,.28,.9);for(const[u,v,g]of p)u.lerpColors(v,g,m);r.gold.color.multiplyScalar(2.6),a.sunColor=c.getHex(),a.hemiSky=l.getHex(),a.hemiGround=d.getHex(),a.sunIntensity=2.67,a.hemiIntensity=1.32}}return{sky:o,fog:a,haze:s,build:i}}function l0(t,e){const s=[];function a(o,i,r,n){s.push(new br().makeRotationY(r).scale(new Do(n,n,n)).setPosition(o,0,i))}for(const o of yr)if(t)for(let i=0;i<4;i++){const r=i*qs/2;for(const[n,c,l]of[[12.4,-23,.96],[15.8,-44,1.42],[25,-29,1.16]])a(o*n*$t(r)+c*ut(r),c*$t(r)-o*n*ut(r),r-o*.47,l)}else for(const[i,r,n]of[[16,-23,1.46],[11.9,-4,.93],[e?14.8:12.4,17,1.03],[11.4,35,.89],[14,53,1.27]])a(o*i,r+o*1.3,-o*.59,n);return s}function wr(t,e,s,a){const o=new ve(e,s,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,t.root.add(o)}function gi(t,e){const s=t.shader(`${Ga}
    vec3 V=normalize(cameraPosition-p);
    vec3 N=${e?"normalize(cross(dFdx(p),dFdy(p)))":"normalize(face)"};
    float facing=clamp(abs(dot(N,V)),0.,1.);
    float fresnel=pow(1.-facing,3.);
    vec3 R=reflect(-V,N), T=refract(-V,N,.69);
    float path=8.2*facing+.9*sin(p.y*1.65+t*.27)+dot(T,vec3(3.,1.,-2.));
    vec3 dye=${vs("path")};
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
    ${xr}`,"alpha","varying vec3 face;");return s.side=Be,s}function c0(t,e){const s=new O,a=gi(t,!1),o=t.shader(`${Ga}
    vec3 V=normalize(cameraPosition-p);
    float rim=1.-abs(dot(normalize(face),V));
    vec3 colour=${vs("seed+1.2*rim+v.y*2.")};
    float vein=exp(-abs(v.x-.5)*53.);
    vec3 c=colour*(1.34+.87*rim)+pearl*(.21+vein+.81*pow(1.-v.y,3.));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00023)),.86);`,`
    face=mat3(instanceMatrix)*normal;
    seed=position.y*1.41+position.x*.38;
    ${xr}`,"alpha","varying vec3 face; varying float seed;");o.forceSinglePass=!0;function i(l,d){const h=t.group(s,l.x,l.y,l.z,l.y*3);h.scale.setScalar(d);for(let p=0;p<5;p++){const f=new H(1,1,2,5),m=f.attributes.position,u=f.attributes.uv;for(let v=0;v<m.count;v++){const g=u.getX(v)-.5,b=u.getY(v);m.setXYZ(v,.52*g*ut(qs*b),b-.19*b*b,.56*b*b+.11*ut(qs*b)+g*g*.31*b)}f.computeVertexNormals(),t.put(h,o,f).rotation.y=p*qs*.4}t.put(h,t.gold,new Ye(.15),0,.31,0).scale.y=2.8}function r(l,d,...h){const p=new Et(h.map(([v,g,b])=>new Do(v,g,b))),f=h.length*3,m=new je(p,f,1,8),u=m.attributes.position;for(let v=0;v<=f;v++){const g=v/f,b=p.getPointAt(g),y=l*(.036+Math.pow(1-g,.69))*(1+.14*$t(g*qs*4));for(let x=0;x<=8;x++){const w=v*9+x,k=new Do().fromBufferAttribute(u,w).sub(b).multiplyScalar(y).add(b);u.setXYZ(w,k.x,k.y,k.z)}}m.computeVertexNormals(),t.put(s,a,m),d&&i(p.getPoint(1),d)}r(1.1,1.12,[0,-.8,0],[-.65,2.7,.3],[.58,5.7,0],[.1,8.3,.51],[1.24,11.4,0],[.49,14.2,-.81]);for(const l of yr){for(let d=0;d<3;d++){const h=d*2.1+l;r(.49,0,[-.5,2.9,.26],[1.21*$t(h),1.2,1.21*ut(h)],[3.1*$t(h),-.21,3.1*ut(h)])}for(let d=0;d<3;d++){const h=2.1+3.1*d+l*.45,p=ut(d*3.71+l)*1.6,f=l*(4.68-.79*d),m=d===0?-.47:d===1?.42:.21;r(.58-.112*d,1.12,[m,h,.2],[f*.5,h+1.73,p],[f*.89,h+2.55,p*1.24],[f,h+3.89,p],[f*.79,h+5.23,p*.73]),r(.27,.78,[f*.48,h+1.72,p],[f*.54,h+3.11,p*1.54],[f*.42,h+4.3,p*1.37]),r(.21,.62,[f*.88,h+2.5,p*1.24],[f*1.11,h+2.9,p+.6],[f*1.12,h+3.71,p+1.18])}r(.35,.91,[.14,4.62,.08],[l*.78,5.32,l*2.12],[l*.31,6.11,l*3.53],[l*.66,7.36,l*3.61])}t.batch(s);for(const l of s.children)l instanceof N&&wr(t,l.geometry,l.material,e);const n=new O;t.put(n,gi(t,!0),t.octahedron()).scale.set(1,1.72,1),t.put(n,t.gold,new Ye(.14)).scale.y=2.45;const c=new br;t.repeat(t,n,e.length*5,(l,d,h)=>{const p=2.4*d+h*.051,f=3.63+.42*ut(d);l.position.set($t(p)*f,2.34+2.24*(d%5)+.46*ut(h*.4+d),ut(p)*f),l.rotation.set(.28*ut(d),p+h*.21,.19*$t(d+h*.17)),l.scale.setScalar(.68+.25*$t(d*7)),l.matrixAutoUpdate=!1,l.matrix.multiplyMatrices(e[Math.floor(d/5)],c.compose(l.position,l.quaternion,l.scale))})}function d0(t,e){const s=t.shader(`${Ga}
    vec2 q=2.*v-1.;
    float r=dot(q,q);
    vec3 colour=${vs("seed")}*5.2+pearl*.7;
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
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.83+.37*cos(seed));`,"add","varying float seed,fade;");s.forceSinglePass=!0,wr(t,new H(.37,.37),s,e.flatMap(a=>Array(198).fill(a)))}const{PI:ha,sin:hs,cos:lo}=Math,co=K,ho=Oe,po=[-1,1],h0="p=(instanceMatrix*vec4(p,1.)).xyz;",Xo=`
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.045,.65,1.),vec3(1.,.39,.054),heat);
  vec3 pearl=mix(vec3(.56,.94,1.),vec3(1.,.82,.43),heat);
  vec3 base=mix(vec3(.002,.009,.068),vec3(.034,.006,.014),heat);`,p0=`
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
  c=mix(vec3(.0006,.0008,.003),c,smoothstep(.135,.137,r));`;function m0(t,e){if(t!=="bismuth_eclipse_sanctum")return;const s=new L,a={color:9787010,density:.012,background:395547,sunPosition:[-6,10,-8],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new L,waterGlow:new L},o=`${Xo}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec2 xy=dome*135., cell=floor(xy);
    vec2 point=fract(xy)-.15-.7*vec2(hash(cell-7.),hash(cell+4.));
    float stars=exp(-dot(point,point)*119.)*smoothstep(.78,1.,hash(cell));
    ${p0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.082,y)),1.);`;function i(r){f0(r,e);const n=new L,c=new L,l=new L,h=[[s,3761295,a.color],[n,12183807,16768698],[c,8568319,14204159],[l,1583976,5841206],[r.stone.color,4744836,6835563],[r.basalt.color,1055284,1774623],[r.brass.color,9624063,15312208],[r.brass.emissive,402246,4987395],[r.gold.color,7728639,16760663],[a.waterTint,8963327,14206719],[a.waterGlow,133156,1313064]].map(([p,f,m])=>[p,new L(f),new L(m)]);return p=>{const f=ie.smoothstep(p,.28,.9);for(const[m,u,v]of h)m.lerpColors(u,v,f);r.gold.color.multiplyScalar(2.8),a.sunColor=n.getHex(),a.hemiSky=c.getHex(),a.hemiGround=l.getHex(),a.sunIntensity=2.64,a.hemiIntensity=1.18}}return{sky:o,fog:a,haze:s,build:i}}function yi(t,e,s){t.batch(e);for(const a of e.children)if(a instanceof N){const o=new ve(a.geometry,a.material,s.length);s.forEach((i,r)=>o.setMatrixAt(r,i)),t.root.add(o)}}function u0(t){const e=t.shader(`${Xo}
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
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.000091)),1.);`,"facet=mat3(instanceMatrix)*normal;"+h0,"solid","varying vec3 facet;");return e.side=Be,e}function f0(t,e){const s=new O,a=u0(t),o=[],i=[];for(const d of e?[0,ha/2,ha,-ha/2]:[0])for(const h of po){const p=new ho().makeRotationY(d);(e?[-19,-35,-51]:[-34,-16,2,20,38,56]).forEach((m,u)=>{const v=h*((t.stairs&&m===20?16.4:13.9)+1.25*hs(u*1.84+h)),g=.93+.21*lo(u*2.51+h),b=new ho().makeRotationY(-h*(.64+.26*hs(u*4+h)));b.scale(new co(g,g,g)).setPosition(v,0,m+h*1.51),o.push(p.clone().multiply(b));const y=new ho().makeRotationY(-h*1.28);y.scale(new co(.79,1.52,.79)).setPosition(v*1.86,0,m-6),(!e||u>0)&&o.push(p.clone().multiply(y)),i.push(new co(h*11.44,6.63+2.6*hs(u*4),m+7).applyMatrix4(p))})}function r(d,h,p,f,m,u){const v=t.group(s,d,h,p);v.rotation.set(u,0,m),v.scale.setScalar(f);for(let g=0;g<7;g++){const b=2.84-.38*g,y=2.4-.31*g,x=.33,w=t.group(v,.034*g,-.028*g,y*.5);for(const k of po)t.put(w,a,new Q(b*2,x,y),0,k*(b-x*.5),0),t.put(w,a,new Q(x,b*2-x*2,y),k*(b-x*.5),0,0)}t.bevel(v,a,5.68,5.68,.54,0,0,-.27),t.put(v,t.gold,new Ye(.21),.22,-.17,.23)}for(const d of po){const h=d*1.31;t.bevel(s,a,2.51,13.2,3.8,h,6.18,-.87,.084),t.bevel(s,a,1.12,8.2,2.1,d*3.06,3.66,-1.14),t.bevel(s,t.gold,.043,11.9,.064,d*2.38,6.31,1.05)}r(-.63,12.58,.22,1.03,.22,-.07),r(.77,6.65,.84,.83,-.06,.08),r(-1.38,2.26,1.18,.62,-.25,-.17),r(2.68,2.41,.7,.41,.42,-.19),yi(t,s,o);const n=new O;t.ring(n,t.brass,2.61,.093),t.ring(n,t.gold,2.48,.022),t.ring(n,t.brass,2.32,.051).rotation.x=.94;for(let d=0;d<36;d++){const h=ha*d/18;t.put(n,d%9?t.brass:t.gold,new Q(.046,d%9?.21:.73,.059),2.64*hs(h),2.64*lo(h),0).rotation.z=-h}t.ball(n,t.gold,.19,0,2.62,0),t.repeat(t,n,i.length,(d,h,p)=>{d.position.copy(i[h]),d.position.y+=.32*hs(p*.27+h),d.rotation.set(.34+.22*lo(p*.13+h),-.61*Math.sign(d.position.x)+.31*hs(h+p*.12),p*.078+h,"YXZ")});const c=t.shader(`${Xo}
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
    p=(instanceMatrix*vec4(drift,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add","varying float phase,fade;");c.forceSinglePass=!0;const l=new O;t.put(l,c,new H(.42,.65)),yi(t,l,o.flatMap(d=>Array(94).fill(d)))}const{sin:ae,cos:pt,PI:se,abs:ps,exp:bi}=Math,Rt=2*se,_e=[-1,1],tt=K,Mt=L;function me(t,e=0,s=0,a=0,o=0){const i=new O;return t.add(i),i.position.set(e,s,a),i.rotation.y=o,i}function Z(t,e,s,a=0,o=0,i=0){const r=new N(s,e);return t.add(r),r.position.set(a,o,i),r}function Ft(t){const e=new Map;t.updateWorldMatrix(!0,!0);const s=t.matrixWorld.clone().invert();t.traverse(a=>{if(!(a instanceof N))return;const o=a.geometry.index?a.geometry.toNonIndexed():a.geometry;for(const i of Object.keys(o.attributes))["position","normal","uv"].includes(i)||o.deleteAttribute(i);o.applyMatrix4(new Oe().multiplyMatrices(s,a.matrixWorld)),e.has(a.material)||e.set(a.material,[]),e.get(a.material).push(o),o!==a.geometry&&a.geometry.dispose()}),t.clear(),e.forEach((a,o)=>{const i=Uo(a);if(a.forEach(r=>r.dispose()),!i)throw new Error("Incompatible dream geometry");Z(t,o,i)})}const de=(t,e,s,a,o,i,r,n,c=.036)=>Z(t,e,new Mn(s,a,o,1,Math.min(c,s*.42,a*.42,o*.42)),i,r,n),be=(t,e,s,a,o=0,i=0,r=0,n=Rt)=>Z(t,e,new Ie(s,a,6,s>1?72:28,n),o,i,r),ke=(t,e,s,a,o,i)=>Z(t,e,new We(s,16,10),a,o,i),Ve=(t,e,s,a,o,i,r=24)=>Z(t,e,new gs(i.map(([n,c])=>new ot(n,c)),r),s,a,o),mt=(t,e,s,...a)=>Z(t,e,new je(new Et(a.map(([o,i,r])=>new tt(o,i,r))),18,s,6));function Sr(t,e,s,a){Ft(e);const o=[],i=new ys;for(const r of e.children)if(r instanceof N){const n=new ve(r.geometry,r.material,s);n.instanceMatrix.setUsage(Vo),n.frustumCulled=!1,t.root.add(n),o.push(n)}t.ticks.push(r=>{for(let n=0;n<s;n++){a(i,n,r),i.matrixAutoUpdate&&i.updateMatrix();for(const c of o)c.setMatrixAt(n,i.matrix)}for(const n of o)n.instanceMatrix.needsUpdate=!0})}function kr(){const t=new Ye(1),e=t.attributes.uv;for(let s=0;s<e.count;s++)e.setXY(s,s%3===0?1:0,s%3===1?1:0);return t}const v0={group:me,put:Z,batch:Ft,ring:be,ball:ke,spin:Ve,wire:mt,bevel:de,repeat:Sr,octahedron:kr};function xi(t,e,s,a,o){const i=new j(t,e,s,a*2,1,!0),r=i.attributes.position;for(let n=1;n<r.count;n++)n%(2*a+1)%2&&r.setXYZ(n,r.getX(n)*(1-o),r.getY(n),r.getZ(n)*(1-o));return i.computeVertexNormals(),i}function zs(t,e,s){const a=()=>{const f=document.createElement("canvas");return f.width=f.height=512,f.getContext("2d")},o=a(),i=a(),r=o.createImageData(512,512),n=i.createImageData(512,512),c=t==="brass",l=t==="tile",d=t==="oak"||t==="dock";for(let f=0;f<512;f++)for(let m=0;m<512;m++){const u=4*(f*512+m),v=s(),g=f+5*ae(m*.02)+2*ae(m*.06+f*.07),b=ae(m*.041+ae(f*.043))*pt(g*.031)+.4*ae(m*.1+f*.052);let y=205+b*16+v*21,x=0;if(d){const w=Math.hypot(m%256-83,.46*(f%256-108)),k=m+ae(f*.024)+7*bi(-w*.038)*ae(w*.31);y+=17*ae(k*.41)+12*ae(k*2.7)+14*ae(k*1.12)-92*bi(-w*.09),x=m%128<2?95:0}else l?(y=235+b*6+v*6,x=m%128<3||f%128<3?74:0):c?(y+=11*ae(f*13)+8*ae(f*31+m*.014),x=b>1?56:0):(y+=11*ae(g*.17)+6*ae(g*1.6)-68*ie.smoothstep(f+15*b,398,512),x=v<.038?78:ps(ae(g*.039+b*.3))<.037?38:0);r.data.set([y-x,y-x*.86,y-x*.78,255],u),n.data.set([y*.65-x,(c?94:l?68:t==="dock"?116:188)+x+v*42-b*19,0,255],u)}o.putImageData(r,0,0),i.putImageData(n,0,0);for(let f=0;f<(l?8:430);f++){let m=s()*512,u=s()*512;for(let v=0;v<(l?19:1);v++){const g=l?s()*9-2:d?.3:s()*(c?105:8),b=l?s()*8:d?s()*61:.4;for(const y of[o,i])y.strokeStyle=y===o?"#1e120c45":"#248f0077",y.beginPath(),y.moveTo(m,u),y.lineTo(m+g,u+b),y.stroke();m+=g,u+=b}}const h=new xo(o.canvas),p=new xo(i.canvas);for(const f of[h,p])f.wrapS=f.wrapT=Ho,f.anisotropy=4;return h.colorSpace=hn,new it({color:e,map:h,bumpMap:p,roughnessMap:p,roughness:1,bumpScale:c?.008:l?.022:.064,metalness:c?.68:.04,emissive:c?4596996:0,side:ht})}const g0=`
float bearingAngle(vec2 q){return dot(q,q)<1e-12?0.:atan(q.y,q.x);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`,y0=`
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);`,b0=`
  ${y0}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;function x0(t,e){let s=1419;const a=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=t==="open_hub",i=t==="pilgrimage_threshold",r=e==="drowned_cathedral",n=e==="last_meridian",c=e==="astral_glass",l=new O,d=me(l),h=[],p=[],f={value:0},m={value:.9},u={value:0},v=[],g=[],b=r?2248802:n?6955553:13667160,y=ac(e,o)??pc(e,o)??Sc(e,o)??Cc(e,o)??Fc(e,o)??Vc(e,o)??t0(e,o)??n0(e,o)??m0(e,o),x=Zl(e,o)??y,w=x,k=w?w.fog:c?{color:921888,density:.017,background:395282,sunColor:12311295,sunIntensity:2.16,sunPosition:[6,8,-11],hemiSky:11122926,hemiGround:4408162,hemiIntensity:1.04,waterTint:new Mt(6452122),waterGlow:new Mt(658716)}:{color:b,density:r?.034:.019,background:b,sunColor:r?12185087:16742481,sunIntensity:r?2.3:3.6,sunPosition:[-6,r?14:6,-10],hemiSky:r?10016506:16770758,hemiGround:r?1123380:6766130,hemiIntensity:1.04,waterTint:new Mt(r?6723999:10113365),waterGlow:new Mt(r?467755:2624265)},{color:I,density:P}=k,T=zs("stone",r?5269105:c?3752798:4339778,a),S=zs("brass",16760679,a),C=zs("oak",12745280,a),R=zs("tile",13233121,a),oe=zs("dock",5785673,a),V=T.clone();V.color.set(3156017),V.roughness=.52;const E=(M,A=1)=>new _a({color:new Mt(M).multiplyScalar(A)}),W=E(16757598,3),U=E(r?7663359:n?16732440:16757319,3.8),ee=E(591113),le=new cn({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:ht}),ge=new it({color:16772044,emissive:16755526,side:ht,flatShading:!0}),Fe={value:new Mt(I)};function re(M,A="",_="add",q=""){return new $e({uniforms:{t:f,H:m,loss:u,haze:Fe},transparent:_!=="solid",depthWrite:_==="solid",side:ht,blending:_==="add"?Lt:pn,vertexShader:`uniform float t,H,loss; varying vec2 v; varying vec3 p; varying float dist; ${q}
        void main(){v=uv;p=position; ${A}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${q}
        ${g0}
        void main(){${M}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const ns=c||w?re(w?.sky??b0,"ray=p+modelMatrix[3].xyz-cameraPosition;","solid","varying vec3 ray;"):re(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${r?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":`
    vec3 fire=vec3(1.,.092,.032);
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");ns.side=dn,ns.fog=!1,ns.depthWrite=!1;const Qo=Z(l,ns,new We(88,48,24));Qo.renderOrder=-10;const Na=re(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),Ua=re("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);"),ls=[];function Jo(M,A,_,q){const F=new wo(16759912,13,9);p.push(F),F.position.set(A,_,q),M.add(F),ls.push(M.localToWorld(F.position.clone())),Z(M,Ua,new H(6,6),A,_,q+.25)}function ja(M){const A=M==="dust",_=M==="stars",q=[],F=[],D=A?ls.length*215:_?410:4400;for(let z=0;z<D;z++){const $=a(),ce=a(),pe=a();if(A){const he=ls[z%ls.length],Te=Rt*ce,Me=o&&he.x<0&&z%4===1,Pe=Me?.59+.31*pe:.25+1.52*pe*pe;q.push(he.x+Pe*pt(Te),he.y-(Me?.19:1.11),he.z+Pe*ae(Te)),F.push($,ce*31.7%1+(Me?1:0))}else{const he=o?(pe-.5)*63:pe*65-9,Te=(ce-.5)*(o?63:36);if(_&&(o&&(ps(he)<2.6||ps(Te)<2.6||Math.hypot(Te,he)<9)||!o&&ps(Te-et(he))<2.8))continue;for(let Me=0;Me<(_?9:1);Me++)q.push(Te,0,he),F.push($-Me*.006,ce*31.7%1)}}const B=new Re;B.setAttribute("position",new qe(q,3)),B.setAttribute("uv",new qe(F,2));const X=re(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${_?"7.":"16."})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${A?"mix(warm,vec3(1.6,.79,.24),step(1.,v.y)*.68)":_?"mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))":"mix(vec3(.52,.67,1.5),warm,step(.76,v.y))"};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${A?".11":".034"})*smoothstep(.14,.68,dist));`,`float nearby=step(1.,v.y);
       v.x=fract(v.x+t*(.68+.54*v.y)*${A?".034":_?".017":".008"});
       p.y+=v.x*${A?"mix(2.1,1.18,nearby)":_?"19.":"11."};
       float angle=v.y*83.+v.x*${_?"13.":"4."}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${A?"mix(.19,.063,nearby)":_?".44":"1.23"};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${_?"1.-float(gl_VertexID%9)*.103":"1."};
       gl_PointSize=clamp(${A?"18.":_?"66.":"74."}*(.58+v.y)/max(.1,distanceToEye),${_?"2.8":"2."},${A?"9.":"7."});`,"add","varying float tail;"),Y=new Ce(B,X);Y.frustumCulled=!1,l.add(Y)}function $r(M,A,_,q,F,D,B=!1){const X=Array.from({length:A},()=>[(a()-.5)*_,a()*q,(a()-.5)*_]).flat(),Y=new Re().setAttribute("position",new qe(X,3)),z=re(`vec2 a=gl_PointCoord-.5;${B?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${D},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${F.toFixed(3)}*(1.+.18*sin(p.z*18.)),${q.toFixed(2)});
      p.x+=${B?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${B?"96.":"19."}/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.5,${B?"18.":"4."});`),$=new Ce(Y,z);return $.frustumCulled=!1,M.add($),$}function Ps(M,A,_,q,F){Z(M,T,xi(F*.87,F,q,F<.4?10:16,.094),A,q/2,_);for(const D of _e){const B=Ve(M,T,A,D<0?q:0,_,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],F<.4?12:18);B.scale.setScalar(F),D<0&&(B.rotation.x=se),Z(M,S,new Ie(F*1.14,F*.07,5,24),A,D<0?q-.57*F:.57*F,_).rotation.x=se/2}}function Ya(M,A,_,q,F){const D=Array.from({length:A},(z,$)=>[($+.5)/A,$*.618034%1,$*.414214%1]).flat(),B=new Re().setAttribute("position",new qe(D,3)),X=re(`
      vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);
      float light=exp(-r*32.)+.23*exp(-r*5.);
      gl_FragColor=vec4(colour,light*fade*exp(-.044*dist));`,`
      float age=fract(position.x+t*(.038+.026*position.z));
      float a=position.y*6.283185, heat=smoothstep(.18,.9,H);
      float fadeIn=smoothstep(0.,.16,age)*(1.-smoothstep(.72,1.,age));
      ${_}
      float depth=-(modelViewMatrix*vec4(p,1.)).z;
      fade=fadeIn*smoothstep(.17,.61,depth)*(.81+.19*sin(a+t*1.14));
      colour=${q};
      gl_PointSize=clamp(${F}.0*(.73+.54*position.z)/max(.2,depth),3.,22.);`,"add","varying float fade; varying vec3 colour;"),Y=new Ce(B,X);Y.frustumCulled=!1,M.add(Y)}function Fr(M){const A=re(`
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
      gl_FragColor=vec4(1.35,.65,.22,light*span*(.002+.118*heat)*exp(-.06*dist));`,"ray=position-(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;","add","varying vec3 ray;");A.side=Be;const _=Z(M,A,new Q);_.matrixAutoUpdate=!1,_.matrix.set(2.6,-2.36,0,-.83,0,4,0,2.96,0,-1.12,.96,-.56,0,0,0,1),_.updateWorldMatrix(!0,!1),_.matrix.copy(_.matrixWorld),l.add(_),Ya(M,18,`
      float h=.26+1.93*age;
      p=vec3(.35-.59*h+.86*cos(a)+.07*sin(t*.46+a),.96+h,-.28*h+.27*sin(a+t*.22));
      fadeIn*=.06+.94*heat;`,"vec3(2.4,1.31,.43)",32)}function qr(M){Fr(M);const A=re(`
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
      p+=transpose(mat3(viewMatrix))[0]*(v.x-.5)*(.11+.19*v.y)*(.52+.48*heat);`,"add","varying float phase;");A.forceSinglePass=!0;const _=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];de(M,C,2.52,.105,1.24,0,.922,0),de(M,C,2.28,.15,1,0,.806,0),be(M,T,3.35,.24,0,2.5,-1.7,se),be(M,S,3.05,.07,0,2.5,-1.7,se),be(M,W,2.97,.016,0,2.5,-1.7,se);for(let z=0;z<=90;z++){const $=z*se/90;Z(M,z%10?S:W,new j(.013,.018,z%5?.15:.37,5),3.29*pt($),2.5+3.29*ae($),-1.45).rotation.z=$-se/2}for(const z of _e){Ps(M,z*3.35,-1.7,2.53,.28),Z(M,Na,new H(1.46,4.2,44,22),z*2.15,2.22,-1.36);for(const pe of _e)Ve(M,C,z*1.02,0,pe*.425,_,14);const $=z*.65;Ve(M,R,$,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),Z(M,ee,new Qe(.108,32),$,1.17,0).rotation.x=-se/2,be(M,ee,.115,.008,$,1.205,0,Rt-.23).rotation.x=se/2,be(M,R,.064,.016,$+z*.118,1.086,0).scale.y=1.2,ke(M,ee,.013,$+.034,1.201,.11);for(const pe of _e){const he=new H(.24,.81,1,32),Te=he.attributes.uv;for(let Me=0;Me<Te.count;Me++)Te.setX(Me,Te.getX(Me)+3+z*2+pe);Z(M,A,he,$,1.583,0)}const ce=me(M,z*1.54,0,-.22+z*.18,-z*1.12+.16);de(ce,C,.66,.095,.62,0,.51,0),de(ce,C,.69,.14,.08,0,1.38,-.3);for(const pe of _e)for(const he of _e)Ve(ce,C,.254*pe,0,.245*he,_,12).scale.set(.64,.56,.64);for(let pe=-3;pe<=3;pe++)Ve(ce,C,pe*.094,.54,-.26,_,10).scale.set(.39,.92,.39)}Ve(M,R,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const q=new Ht;q.moveTo(-.1,-.12),q.lineTo(-.1,.04),q.bezierCurveTo(-.18,.16,.18,.16,.1,.04),q.lineTo(.1,-.12),Z(M,C,new Gt(q,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-se/2,mt(M,S,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),ke(M,S,.042,.4,1,.04).scale.set(1,.27,1.65);const F=me(M,0,.975,-.206),D="float fire=.91+.054*sin(t*7.1)+.035*sin(t*13.7+sin(t*3.8));",B=re(`${D}
      float ribs=pow(.5+.5*cos(v.x*100.531),6.);
      float glow=exp(-abs(v.y-.51)*5.)*fire;
      gl_FragColor=vec4(vec3(1.,.26,.032)*(.42+glow*1.9+ribs*.55),.31+.22*ribs+.24*glow);`,"","alpha");B.side=Be,Ve(F,B,0,0,0,[[.076,.016],[.093,.044],[.1,.11],[.091,.204],[.085,.229]],32);for(const z of[.018,.228])be(F,S,z<.1?.079:.086,.007,0,z,0).rotation.x=se/2;Z(F,R,new j(.065,.07,.07,24),0,.036,0),Z(F,ee,new j(.004,.004,.026,6),0,.08,0);const X=re(`${D}
      vec3 c=mix(vec3(5.,3.2,1.1),vec3(2.4,.36,.025),v.y);
      gl_FragColor=vec4(c*fire*(.58+.65*H),1.);`,`${D}p.y+=.13*v.y*(fire-.91);p.x+=v.y*v.y*(.012*sin(t*4.3)+.006*sin(t*9.));`,"solid");Ve(F,X,0,.084,0,[[.004,0],[.021,.021],[.023,.047],[.014,.078],[.006,.108],[0,.14]],16);const Y=re(`${D}
      vec2 q=2.*v-1.;float r=dot(q,q);
      float falloff=(exp(-r*4.)+.64*exp(-r*19.))*(1.-smoothstep(.73,1.,r));
      gl_FragColor=vec4(1.5,.41,.057,falloff*fire*(.28+.57*H));`);Y.forceSinglePass=!0,Z(F,Y,new H(1.54,.79),0,.001,0).rotation.x=-se/2,Ve(M,S,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),ke(M,ge,.14,0,2.57,0),Jo(M,0,2.41,0)}const _s=me(l);function Br(){const M=me(_s),A=S.clone(),_=R.clone(),q=new Mt(4547714),F=re(`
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
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");Z(M,F,new Qe(1.82,80),0,2.08,0).scale.x=.63;for(const te of[1.82,1.91,2.02])be(M,A,te,te===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let te=0;te<48;te++)ke(M,A,.039,1.204*pt(te*Rt/48),2.08+1.91*ae(te*Rt/48),.091);for(const te of _e)mt(M,A,.078,[te*.98,1,0],[te*.88,.51,0],[te*1.15,.095,.23],[te*1.25,.182,.34],[te*1.16,.22,.33]),ke(M,A,.117,te*1.13,.088,.24).scale.z=1.45;Ve(M,_,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]);const D=S.clone();mt(M,D,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),Ft(M);const B=`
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
      facing=dot(axis,eye)/max(.000001,length(axis)*length(eye));`,Y="varying float facing; varying vec3 flank;",z=re(B+`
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
      gl_FragColor=vec4(c+opal*exp(-erosion*39.),1.);`,X,"solid",Y);z.side=Be;const $=re(B+`
      float reach=v.x-2.;
      float vein=pow(.5+.5*cos(62.832*v.y+.62*sin(reach*4.)),6.);
      float hem=exp(-min(1.-reach,min(v.y,1.-v.y))*49.);
      vec3 c=mix(gleam,opal,.37)+gleam*(vein*.42+hem+.48*rim);
      float alpha=.14+.25*(1.-reach)+.21*vein+.39*hem+.12*rim;
      gl_FragColor=vec4(c,min(alpha,1.)*smoothstep(0.,.065,erosion));`,X,"alpha",Y);$.forceSinglePass=!0;const ce=new O,pe=new We(1,20,12),he=pe.attributes.position;for(let te=0;te<he.count;te++){const Se=he.getX(te),St=.62+.38*ae(2*Se+.7);he.setXYZ(te,Se*.46,he.getY(te)*.146*St,he.getZ(te)*.1*St)}pe.computeVertexNormals(),Z(ce,z,pe);for(const te of[-1,0,1]){const Se=new H(1,1,10,8),St=Se.attributes.position,jt=Se.attributes.uv;for(let gt=0;gt<St.count;gt++){const yt=jt.getX(gt),ra=2*jt.getY(gt)-1;jt.setX(gt,yt+2),St.setXYZ(gt,-yt*(.24+.17*ra*ra),(.03+.18*yt)*ra+.03*yt,yt*.021*ae(ra*13))}Se.computeVertexNormals();const ni=Z(ce,$,Se,te?.09:-.38,te?-.025:0,te*.074);if(ni.rotation.x=te*1.18,te){ni.scale.setScalar(.54);const gt=ke(ce,z,.017,.32,.022,te*.064).geometry.attributes.uv;for(let yt=0;yt<gt.count;yt++)gt.setX(yt,4+gt.getX(yt))}}Ft(ce);const[Te,Me]=ce.children,Pe=new ve(Te.geometry,z,28),ue=new ys,we=new ve(Me.geometry,$,Pe.count);we.instanceMatrix=Pe.instanceMatrix,_s.add(Pe,we),Pe.frustumCulled=we.frustumCulled=!1,Pe.instanceMatrix.setUsage(Vo);const cs=re(`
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
      gl_PointSize=clamp(mix(31.,63.,step(.79,v.y))/max(.1,depth),2.,21.);`),oa=[],ia=[];for(let te=0;te<320;te++){const Se=a()*Rt;oa.push(1.16*pt(Se),2.08+1.84*ae(Se),.106),ia.push(a(),a())}const Ka=new Re;Ka.setAttribute("position",new qe(oa,3)),Ka.setAttribute("uv",new qe(ia,2));const Qa=new Ce(Ka,cs);Qa.frustumCulled=!1,_s.add(Qa),D.transparent=_.transparent=!0,h.push(te=>{if(Pe.visible=we.visible=F.visible=D.visible=_.visible=u.value<1,Qa.visible=u.value>.01,D.opacity=_.opacity=1-u.value,A.color.copy(S.color).lerp(q,.52*u.value),!!Pe.visible){for(let Se=0;Se<Pe.count;Se++){const St=2.7+Se%6*.66,jt=Se*2.4+te*.71/St;ue.position.set(ae(jt)*St,1.24+Se*7%13*.38+.28*pt(te*.63+Se),pt(jt)*St+1),ue.rotation.set(0,jt,.13*ae(Se+te*.63),"YXZ"),ue.scale.setScalar(.48+.107*(Se%6)),ue.updateMatrix(),Pe.setMatrixAt(Se,ue.matrix)}Pe.instanceMatrix.needsUpdate=!0}})}function Or(M){const A=new it({color:4219751,roughness:.88}),_=me(M,-.65,0,0,.24);de(_,C,1.31,.32,1.16,0,.32,0,.11),de(_,A,1.23,.26,1.13,0,.59,0,.12);const q=de(_,A,1.35,1.6,.32,0,1.27,-.47,.15);q.rotation.x=-.14;for(let z=-1;z<=1;z++)for(let $=0;$<3;$++)ke(_,A,.255,z*.39,.86+$*.37,-.35-$*.045).scale.set(.99,1,.54),z<1&&$<2&&ke(_,S,.035,z*.39+.195,1.04+$*.37,-.266-$*.045);for(const z of _e){const $=z*.651;for(const ce of _e)Ve(_,C,$*.82,0,ce*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);mt(_,A,.166,[$,.63,.4],[$,.98,.46],[$,1.04,-.04],[$,1.75,-.13],[$*.87,1.94,-.48]),mt(_,S,.019,[$,.53,.555],[$,1.07,.6],[$,1.17,.071],[$,1.82,.019],[$*.85,2.06,-.43]),ke(_,A,.145,$,1,.12).scale.z=3.1,be(_,S,.11,.015,$,1,.54)}de(M,C,1.1,.94,.87,.82,.52,0),de(M,C,1.24,.091,.97,.82,1,0);for(const z of[.24,.53,.82])de(M,S,1,.258,.04,.82,z,.445),de(M,C,.96,.223,.045,.82,z,.46),ke(M,S,.05,.82,z,.53);Ve(M,S,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]);const F=re(`
      float heat=smoothstep(.18,.9,H);
      float fold=.5+.5*cos(v.x*351.8584);
      float light=exp(-9.*(v.y-.43)*(v.y-.43));
      float seam=exp(-abs(min(v.y,1.-v.y)-.049)*170.);
      vec2 thread=v*vec2(320.,107.);
      float weave=(n(thread)-.5)*(1.-smoothstep(.45,2.,length(fwidth(thread))));
      vec3 flax=mix(vec3(.21,.32,.49),vec3(.93,.34,.087),heat);
      vec3 bulb=mix(vec3(.65,.66,.57),vec3(2.6,1.46,.56),heat);
      vec3 c=(flax+bulb*light)*(.58+.42*fold+.21*weave-.32*seam);
      gl_FragColor=vec4(mix(c,haze,smoothstep(7.,38.,dist)),1.);`,"","solid");Z(M,F,xi(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[z,$]of[[.527,1.835],[.31,2.505]])be(M,S,z,.016,.9,$,-.15).rotation.x=se/2;for(let z=0;z<19;z++)ke(M,S,.011,1.22,1.52+z*.019,0);ke(M,W,.024,1.22,1.5,0),Jo(M,.9,1.8,-.15);for(const z of _e)be(M,S,.079,.006,.67+z*.092,1.086,.329).rotation.x=-1.16,mt(M,S,.005,[.67+z*.17,1.09,.32],[.67+z*.16,1.06,.22],[.67-z*.09,1.059,.21]);mt(M,S,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]);const D=me(M,.414,1.227,.034,-.14);Z(D,S,new j(.147,.147,.089,36)).rotation.x=se/2,Z(D,R,new Qe(.128,36),0,0,.046),be(D,S,.132,.011,0,0,.048);for(let z=0;z<12;z++){const $=z*se/6;de(D,ee,.007,z%3?.014:.026,.004,.106*ae($),.106*pt($),.05).rotation.z=-$}for(const z of _e){const $=me(D,0,0,.056);$.rotation.z=z*1.04;const ce=z<0?.094:.062;de($,ee,.011,ce,.005,0,ce/2,0),ke(D,S,.069,z*.091,.137,0).scale.y=.61,ke(D,S,.012,z*.103,.18,0),de(D,S,.024,.077,.037,z*.088,-.146,0).rotation.z=z*.37}ke(D,S,.014,0,0,.06),mt(D,S,.007,[-.052,.15,0],[-.045,.205,0],[0,.22,0],[.045,.205,0],[.052,.15,0]);const B=new it({color:15321497,roughness:.94});for(let z=0;z<2;z++)de(M,B,.435,.034,.336,1.16+z*.011,1.061+z*.03,.254,.015).rotation.y=.06-z*.09;for(const z of[.118,.135])de(M,S,.39,.002,.005,1.175,1.094,z).rotation.y=-.03;Ve(M,le,1.18,1.094,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]);const X=re(`
      float heat=smoothstep(.18,.9,H);
      float edge=pow(1.-clamp(abs(facing),0.,1.),2.);
      float reed=pow(.5+.5*cos(v.x*100.531),4.);
      float milk=1.-smoothstep(.31,.38,v.y);
      float meniscus=exp(-abs(v.y-.43)*143.);
      vec3 tint=mix(vec3(.27,.56,.91),vec3(1.,.72,.38),heat);
      vec3 c=tint*(.45+.66*milk+.36*reed+1.4*meniscus)+vec3(.82,.98,1.)*edge*1.6;
      gl_FragColor=vec4(c,.32+.44*milk+.21*edge+.09*reed);`,"facing=dot(normalMatrix*normal,normalize(-(modelViewMatrix*vec4(p,1.)).xyz));","alpha","varying float facing;");X.side=Be;const Y=me(M,1.266,1.046,-.216);Ve(Y,X,0,0,0,[[0,0],[.099,0],[.123,.023],[.133,.086],[.129,.216],[.116,.27],[.077,.317],[.057,.342],[.052,.413],[.067,.45],[.072,.458],[.064,.46],[.052,.443]],64);for(const[z,$]of[[.113,.018],[.055,.377],[.072,.458]])be(Y,S,z,.004,0,$,0).rotation.x=se/2;Ya(M,16,`
      float orbit=a+t*.18;
      p=vec3(.81+.55*cos(orbit),1.45+.39*age+.055*sin(a+t*.71),.2+.22*sin(orbit));
      fadeIn*=.63+.27*sin(t*1.28);`,"mix(vec3(.56,1.,1.4),vec3(2.,1.23,.54),heat)",45),Z(M,Na,new H(4.5,4.2,68,24),0,2.17,-1)}const et=M=>ae(M*.085)*3.4*ie.smoothstep(M,2,14),ei=o?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:i?0:1.45,maxZ:46,curveFn:et};function ti(M,A){return o&&ps(M)<=2.15&&A>=13.5?Math.min(2,(A-13.5)*2/11):i&&A<=12?Math.min(2,(12-A)/6):.12}function Wr(M){const A=o?11:12;for(let D=0;D<16;D++){const B=A*(D+.5)/16,X=o?0:et(B),Y=2-D/8,z=4.75+D*.045;de(M,V,z,Y+.22,A/16,X,(Y-.22)/2,B),de(M,S,z-.06,.043,.075,X,Y-.013,B+A/32-.036);for(const $ of _e)ke(M,W,.068,X+$*(z/2-.36),Y,B).scale.y=.25,D%2===0&&Ps(M,X+$*(z/2+.44),B,Y*1.82+.42,.46)}de(M,V,5,2.2,2,0,.9,-1);for(const D of _e)de(M,T,.83,7,.96,D*1.85,5.49,0,.13),Ps(me(M,0,2),D*1.86,.49,6.99,.23),de(M,S,.09,6.55,.14,1.43*D,5.22,.42);de(M,T,4.88,.75,1.18,0,8.85,0,.1),de(M,S,4.68,.083,1.19,0,8.59,0);const _=re(`
      float x=abs(v.x-.5), y=v.y*36.;
      float lozenge=abs(1.37*x+abs(fract(y)-.5)-.38);
      float cut=1.-smoothstep(.012,.046+fwidth(lozenge),lozenge);
      float lip=exp(-abs(x-.39)*43.);
      vec3 metal=mix(vec3(.48,.71,.96),vec3(1.,.54,.17),smoothstep(.28,.9,H));
      gl_FragColor=vec4(metal*(.54+.33*sin(v.x*12.)+lip*1.6-.42*cut),1.);`,"","solid");for(const D of _e)Z(M,_,new H(.076,6.44),D*1.43,5.23,.491);const q=re(`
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
      gl_FragColor=vec4(c,1.);`,"ray=(p-cameraPosition)*vec3(normal.z,1.,normal.z);","solid","varying vec3 ray;");Z(M,q,new H(2.93,6.6),0,5.28,.03);const F=re(`vec2 q=v-.5;float rays=n(vec2(bearingAngle(q)*22.,t*.32));
      vec3 glow=mix(vec3(.52,.79,1.),vec3(1.,.79,.44),smoothstep(.28,.9,H));
      gl_FragColor=vec4(glow,pow(max(0.,1.-2.*length(q)),2.)*(.064+.115*rays));`);F.forceSinglePass=!0,Z(M,F,new H(13,15),0,5,.82),Ya(M,28,`
      p=vec3((position.y-.5)*(2.53+1.6*age)+.17*sin(a+t*.57),
        2.26+5.23*position.z+.62*age+.13*sin(t*.39+a),.16+4.3*age);
      fadeIn*=1.24;`,"mix(vec3(2.2,1.96,1.64),vec3(2.6,1.21,.26),heat*age)",78)}function Is(M,A,_,q,F,D,B){v.push({id:M,label:A,cue:_,position:new tt(q,ti(q,F),F),lookAt:D,accentHex:B})}if(Is("spawn","Arrival","Follow the inlay.",o?0:et(42),o?0:42,new tt(0,i?4:2.6,o?-24:0),16764809),o||i||t==="pilgrimage_kitchen"){const M=o?24:i?-5.6:0,A=i?16:0;qr(me(d,M,i?0:.12,A,o?-se/2:i?.92:0)),Is("kitchen","Kitchen","Two cups.",o?21.35:i?et(16)-1.5:et(3),o?0:i?16:3,new tt(M,1.22,A),16758626)}if(o||i||t==="pilgrimage_mirror"){const M=i?5.6:0,A=o?-24:i?16:0;_s.position.set(M,i?0:.12,A),_s.rotation.y=i?-.76:0,Br();const _=A+(i?4.2:5.1);Is("mirror","Steamed Mirror","A patch of clear glass.",o?0:et(_),_,new tt(M,1.85,A),9629695)}const Xa=o?[0,se/2,se,-se/2]:[0];if(o){Or(me(d,-24,.12,0,se/2)),Is("bedside","Bedside","The lamp is still on.",-20.2,0,new tt(-24,1.38,0),16768407),ja("dust"),Z(d,V,new j(8.5,8.65,.42,96),0,-.09,0);for(const _ of[.64,.83,3.8,4,7.88,8.33])be(d,_===.64?W:S,_,.027,0,.12,0).rotation.x=se/2;Z(d,Ua,new H(3,3),0,.141,0).rotation.x=-se/2;const M=re(`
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
      gl_FragColor=vec4(alloy*(.73+.94*catchLight),ink*min(.86,.012/aa));`);M.side=Be,Z(d,M,new Vt(3.07,3.77,128),0,.123,0).rotation.x=-se/2;const A=re(`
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
      gl_FragColor=vec4(enamel,pulse*(arc+.58*shaft+1.4*head)+bead*glint);`);A.side=Be;for(let _=0;_<16;_++){const q=me(d,0,.124,0,_*se/8),F=_%4?_%2?2.54:3.74:6.9;Z(q,S,new Fa(.29,F,4),0,0,F/2+.88).scale.set(1,1,.038),q.children[0].rotation.x=se/2,_%4===0&&(Z(q,A,new H(3.6,5.2),0,.031,5.2).rotation.x=-se/2)}}(i||o)&&(Wr(me(d,0,0,o?24.5:0,o?se:0)),Is("threshold","Wake Threshold","The last step.",o?0:et(11.5),o?15.2:11.5,new tt(0,3.85,o?24.5:0),16775390));for(const M of Xa){const A=me(d,0,0,0,M),_=o?8:i?12:-2,q=o?M===0?13.5:26:46.5,F=Math.ceil((q-_)/.94),D=(q-_)/F,B=o?4.65:3.96;for(let X=0;X<F;X++){const Y=_+(X+.5)*D,z=o?0:et(Y),$=me(A,z,0,Y),ce=o?0:(et(Y+D/2)-et(Y-D/2))/D;$.matrix.makeShear(0,0,0,0,ce,0).setPosition(z,0,Y),$.matrixAutoUpdate=!1,de($,T,B,.38,D-.017,0,o?-.076:-.07,0);for(const pe of _e){const he=pe*(B/2-.23);de($,S,.036,.023,D,he,.12,0),X%4===0&&(ke($,W,.075,he,.139,0).scale.y=.29),a()<.38&&(de($,V,.46+a(),.43,.88,pe*(B/2+.7+a()),-.24,0).rotation.z=a()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,o?4:3).forEach(([M,A,_],q)=>{const F=35-q*10,D=o?new tt(4.5,1.8,-9).applyAxisAngle(new tt(0,1,0),q*se/2):new tt(et(F)+(q%2?-2:2),1.64,F);g.push({id:"echo-"+q,tag:M,title:A,whisper:_,position:D,radius:o?4.85:2.55});const B=me(l);B.position.copy(D),ke(B,le,.18,0,0,0),ke(B,W,.05,0,0,0);for(const X of _e)be(B,S,.28+X*.038,.009).rotation.x=X*.69;Ft(B),h.push(X=>{B.rotation.y=X*.66+q,B.position.y=D.y+.09*ae(X+q)})});function Hr(){const M=re(`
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
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);M.forceSinglePass=!0;const A=me(l,0,20,o?-12:-1);for(let _=0;_<3;_++){const q=Z(A,M,new Vt(.952,1.04,256));q.scale.setScalar(14+5.25*_),h.push(F=>{const D=.12+.19*_+.05*ae(.043*F+2.3*_),B=(_-1)*.52+.19*ae(.037*F+_);q.rotation.set(-se/2-D,B,(_===1?-.024:.019)*F+_,"YXZ")})}}function Gr(){const M=new O,A=V.clone();A.color.setHex(5266037),A.emissive.setHex(1383212),A.flatShading=!0;function _(Y,z,$,ce,pe,he,Te,Me=0){const Pe=new j(pe,ce,$-z,6).rotateY(se/6),ue=Pe.attributes.position;for(let we=0;we<ue.count;we++){const cs=ue.getX(we),oa=ue.getZ(we),ia=ue.getY(we)>0?Te:he;ue.setY(we,ue.getY(we)+ia*(cs+.31*oa))}Pe.computeVertexNormals(),Z(M,Y,Pe,Me,($+z)/2,0)}_(A,0,1.94,.39,1.02,-.84,.48),_(S,1.94,2.1,1.04,1.04,.48,.48),_(W,2.1,2.129,1.01,1.01,.48,.48),_(S,2.28,2.37,1.01,1.01,.48,.48,.054),_(A,2.37,7.85,.99,.65,.48,-1.53,.054),_(S,7.85,7.94,.67,.67,-1.53,-1.53,.054),de(M,S,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054,be(M,W,.164,.012,.054,4.33,.779).rotation.x=-.054;const q=[],F=[],D=new ys;for(const Y of Xa)for(const z of _e)for(let $=0;$<(o?4:9);$++){const ce=o?11.8+$*6.6:-10+$*7.75,pe=i&&ps(ce-16)<6?11.2:8.1,he=z*(pe+a()*3.8)+(o?0:et(ce)),Te=new tt(he,0,ce).applyAxisAngle(new tt(0,1,0),Y),Me=.73+.67*a(),Pe=.56+a()*.81;for(let ue=0;ue<3;ue++){const we=ue===0?1:ue===1?.44:.21,cs=ue===0?0:1.55+ue*.69;D.position.copy(Te),D.position.x+=z*pt(Y)*cs,D.position.z-=z*ae(Y)*cs,D.position.y=1.19+a()*1.46+ue*1.14,D.rotation.set((a()-.5)*.24,Y+(z<0?1:-1)*(.76+a()),(a()-.5)*.34,"YXZ"),D.scale.set(Me*we,Pe*we,Me*we),D.updateMatrix(),q.push(D.matrix.clone())}for(let ue=0;ue<4;ue++){const we=.082+a()*.26;D.position.copy(Te),D.position.x-=z*pt(Y)*(2.1+a()*2.2),D.position.z+=z*ae(Y)*(2.1+a()*2.2),D.position.y=.66+a()*6.4,D.position.z+=(a()-.5)*5.5,D.rotation.set(a()-.5,a()*Rt,a()-.5),D.scale.set(we,we*(1.22+a()*1.68),we*.74),D.updateMatrix(),F.push(D.matrix.clone())}}Sr({root:l,ticks:h},M,q.length,(Y,z,$)=>{Y.matrixAutoUpdate=!1,Y.matrix.copy(q[z]).elements[13]+=.23*ae(.34*$+z*2.39996)});const B=re(`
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
       p.y+=.26*sin(t*.4+phase);`,"alpha");B.forceSinglePass=!0;const X=new ve(kr(),B,F.length);F.forEach((Y,z)=>X.setMatrixAt(z,Y)),X.frustumCulled=!1,l.add(X),Hr()}const si=re(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),Vr={...v0,root:l,world:d,walkBounds:ei,stairs:i,rand:a,ticks:h,shader:re,stone:T,brass:S,oak:C,tile:R,gold:W,basalt:V},Nr=x?.build(Vr);if(c)Gr();else if(!w)for(const M of Xa)for(let A=0;A<(o?3:10);A++)for(const _ of _e){const q=o?11+A*7:A*6-7,F=_*(r?8:9.6),D=me(d,0,0,0,M);if(n){const B=me(D,F,0,q+1.6);B.rotation.z=_*.52*ae(A*7+_);const X=5+a()*12;Z(B,V,new j(.96,1.34,3,5),0,.41,0),Z(B,T,new j(.38,1,X,5),0,X/2+2.57,0),Z(B,U,new j(1,1,.085,5),0,2.54,0),mt(B,U,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,X+2.57,.38])}else if(r){Ps(D,F,q,8,.97);for(const B of _e)Ps(D,F+.72*B,q+.58,7.7,.32);for(const[B,X,Y]of[[T,.51,0],[S,.112,.44],[U,.043,.6]]){const z=q+Y;mt(D,B,X,[F,7.1,z],[F*.86,11.8,z],[F*.51,15.1,z],[0,17.92,z])}Z(D,U,new j(.044,.045,7.3,6),F-_*.98,3.8,q),Z(D,si,new H(6,23),_*4,8,q+1).rotation.z=_*.48}}if(r||n){const M=me(l,0,r?5.8:10,o?-40:-18);if(r){for(let A=0;A<16;A++){const _=me(M);_.rotation.z=A*Rt/16,be(_,S,3.87,.11,0,4.49,0).scale.x=.39,be(_,U,3.66,.034,0,4.49,0).scale.x=.39,Z(_,le,new Qe(3.66,32),0,4.49,0).scale.x=.39}for(const A of[1.73,7.7,8.52])be(M,U,A,.061);Ft(M),h.push(A=>{M.rotation.z=A*.021})}else{Z(M,ee,new We(8.74,56,36)),ee.fog=!1,be(M,U,8.89,.083);for(let A=0;A<4;A++){const _=me(M),q=11+A*2.15;for(let F=0;F<8;F++){const D=F*se/4;for(const[B,X,Y]of[[V,.38,0],[S,.103,.42],[U,.034,.59]])be(_,B,q-Y,X,0,0,0,.68).rotation.z=D;for(let B=0;B<8;B++){const X=D+.086*B;Z(_,S,new j(.053,.054,B?.64:1.54,5),(q+.54)*pt(X),(q+.54)*ae(X),0).rotation.z=X-se/2}}Ft(_),h.push(F=>_.rotation.set(.34+A*.29,.49*ae(A*2.8+F*.05),F*(A%2?.054:-.043)+A))}}}c?ja("stars"):w||($r(l,3100,o?59:71,16,n?.88:.14,n?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",!1).position.z=o?0:18),!o&&ls.length&&ja("dust");const ai=[];d.traverse(M=>{(M instanceof Ce||M instanceof mn)&&ai.push(M)});for(const M of ai)l.attach(M);Ft(d);let Za=!1,oi=0;function ii(M){const A=m.value=ie.clamp(M,0,1);Nr?.(A);const _=c?Math.max(0,.9-A):1-A;y?Fe.value.copy(y.haze):Fe.value.setHex(I).lerp(new Mt(2374489),.78*_),k.color=Fe.value.getHex(),k.density=P*(1.45-.5*A),l.parent instanceof Bt&&l.parent.fog instanceof No&&(l.parent.fog.color.copy(Fe.value),l.parent.fog.density=k.density),ge.emissive.setHex(8436970).lerp(new Mt(16751926),A),ge.emissiveIntensity=.33+1.5*A;for(const q of p)q.color.copy(ge.emissive),q.intensity=4+A*13}function ri(M,A,_){const q=Math.max(0,M-oi);oi=M,u.value=_?Number(Za):ie.clamp(u.value+(Za?1:-1)*q*.76,0,1),Qo.position.copy(A),_||(f.value+=q);for(const F of h)F(f.value)}function Ur(){const M=new Set([T,V,S,C,oe,R,U,W,ee,le,ge,Na,Ua,si]);l.traverse(_=>{(_ instanceof N||_ instanceof Ce)&&(_.geometry.dispose(),M.add(_.material)),_ instanceof ve&&_.dispose()});const A=new Set;for(const _ of M)_ instanceof it&&(_.map&&A.add(_.map),_.bumpMap&&A.add(_.bumpMap),_.roughnessMap&&A.add(_.roughnessMap)),_.dispose();A.forEach(_=>_.dispose()),p.forEach(_=>_.dispose()),l.clear(),h.length=0,p.length=0,ls.length=0}return ii(.9),ri(0,new tt,!1),{root:l,landmarks:v,echoes:g,walkBounds:ei,fogConfig:k,getFloorElevation:ti,setMirrorPruned(M){Za=M},setWarmth:ii,update:ri,dispose:Ur}}function Ro(t,e,s,a,o=""){const i=`uniform float uTime, uWarmth;
    varying vec2 vUv;
    varying float vId;
    ${e}
  `;return new $e({uniforms:t,transparent:!0,depthWrite:!1,side:ht,forceSinglePass:!0,vertexShader:`${i} ${o}
      void main(){
        vUv = uv;
        vId = float(gl_InstanceID);
        ${s}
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
      }`})}function $o(t,e,s,a){const o=new ve(e,s,a);return o.frustumCulled=!1,t.add(o),o}const wi=`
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
`;function w0(t,e){const s=Ro(e,"",`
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
  `,wi);s.blending=Lt,$o(t,new H(1,1,6,100),s,8);const a=Ro(e,"varying float vGlow, vHue;",`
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
  `,wi);a.blending=Lt,$o(t,new H,a,640)}function S0(){const t=Math.PI*1.24,e=new Ht;e.absarc(0,0,1,0,t,!1),e.absarc(0,0,.79,t,0,!0),e.closePath();const s=[new Gt(e,{depth:.06,bevelSize:.018,bevelThickness:.018,bevelSegments:1,curveSegments:24}).translate(0,0,-.03),new Ie(.786,.038,6,40,t).toNonIndexed(),new Ie(1,.029,6,40,t).toNonIndexed(),new j(.085,.085,.27,10).rotateX(Math.PI/2).toNonIndexed(),new Q(1.71,.05,.06).translate(.135,0,0).toNonIndexed()];for(let i=0;i<=16;i++){const r=i%4===0?.4:.19;s.push(new Q(r,.033,.132).translate(.96-r/2,0,0).rotateZ(i*t/16).toNonIndexed())}const a=new Ye(1).scale(.21,1.18,.24).translate(0,-.25,0);s.push(a);for(const i of s){const r=new Float32Array(i.getAttribute("position").count);i===a&&r.fill(1),i.setAttribute("glass",new os(r,1))}const o=Uo(s);return s.forEach(i=>i.dispose()),o}function k0(t,e){const s=Ro(e,`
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
  `,"attribute float glass;");s.transparent=!1,s.depthWrite=!0,s.side=Be;const a=$o(t,S0(),s,36);a.instanceMatrix.setUsage(Vo);const o=new ys;return i=>{for(let r=0;r<a.count;r++){const n=Math.floor(r/9),c=r*2.39996,l=r%2?1:-1,d=10.1+4.3*Math.sin(c)+.62*Math.sin(i*.31+r);o.position.set(l*(13+5.4*Math.cos(c+.08*i)),d,-26+n*17+5*Math.sin(r*5)),o.rotation.set(c+.15*i,1.7*r+.21*i,r-.19*i),o.scale.setScalar(.68+.42*Math.cos(4*r)),o.updateMatrix(),a.setMatrixAt(r,o.matrix)}a.instanceMatrix.needsUpdate=!0}}function M0(){const t=new O,e={uTime:{value:0},uWarmth:{value:.9}};let s=null,a;function o(){for(const i of t.children)i instanceof ve&&(i.dispose(),i.geometry.dispose(),i.material.dispose());t.clear(),a=void 0,s=null}return{root:t,setMode(i){s!==i&&(o(),s=i,s==="chrono_sand_vortex"&&(w0(t,e),a=k0(t,e),a(e.uTime.value)))},setWarmth(i){e.uWarmth.value=ie.clamp(i,0,1)},update(i,r,n){!s||n||(e.uTime.value=i,a?.(i))},dispose:o}}function P0(t=14191){let e=t>>>0;return()=>(e=1664525*e+1013904223>>>0)/4294967296}function _0(){const t=new O;let e="none";const s=new O,a={value:0},o={value:.9},i=M0();let r=null;function n(){i.setMode(null),t.remove(i.root);const p=new Set;s.traverse(f=>{(f instanceof N||f instanceof Ce)&&(p.add(f.geometry),Array.isArray(f.material)?f.material.forEach(m=>p.add(m)):p.add(f.material)),f instanceof ve&&f.dispose()}),p.forEach(f=>f.dispose()),t.remove(s),s.clear(),s.rotation.set(0,0,0),s.scale.setScalar(1),s.position.set(0,0,0),r=null}function c(p,f,m,u=""){const v="uniform float uTime, uWarmth; varying vec2 vUv; "+p;return new $e({uniforms:{uTime:a,uWarmth:o},transparent:!0,depthWrite:!1,side:ht,forceSinglePass:!0,blending:Lt,vertexShader:`${v} ${u} void main(){ vUv = uv; ${f} }`,fragmentShader:`${v} void main(){ ${m} }`})}function l(p,f,m){const u=new ve(p,f,m);return u.frustumCulled=!1,s.add(u),u}function d(p,f){const m=new ys;r=u=>{for(let v=0;v<p.count;v++)f(m,v,u),m.updateMatrix(),p.setMatrixAt(v,m.matrix);p.instanceMatrix.needsUpdate=!0}}function h(){const p=[[.04,.26],[.38,.58],[.73,.74],[1,.76],[.96,.53],[1.01,.39],[.92,.28],[.94,.16],[.79,.09],[.55,.02],[.78,-.09],[.82,-.24],[.73,-.32],[.69,-.46],[.64,-.98],[.43,-.49],[.29,-.52],[.16,-.4],[.04,-.27]],f=[],m=[],u=[];function v(w,k,I,P,T){const S=f.length/3;f.push(w,k,0),m.push(I,P),T&&u.push(S-T-1,S-T,S,S,S-1,S-T-1)}for(const w of[-1,1]){const k=[0,.35,.72,1,1.36];p.forEach(([I,P],T)=>k.forEach((S,C)=>v(w*I*S,P*S,T,S,T&&C?k.length:0))),[[0,-.45],[.036,-.09],[.058,.12],[.032,.24],[0,.28]].forEach(([I,P],T)=>{v(0,P,-1,0,0),v(w*I,P,-1,1,T?2:0)}),[[0,.2],[.06,.39],[.18,.51]].forEach(([I,P],T)=>{v(w*I,P,-1,0,0),v(w*(I+.013),P,-1,1,T?2:0)})}const g=new Re;g.setIndex(u),g.setAttribute("position",new qe(f,3)),g.setAttribute("uv",new qe(m,2));const b=c("varying vec3 vView; varying float phase, fade;",`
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
    `),y=P0(3172),x=Array.from({length:72},(w,k)=>({a:k*2.39996,radius:5.65+21.2*y(),speed:(y()<.5?-1:1)*(.55+.84*y()),y:2.3+8*y()**1.6,phase:y()*6.283,size:.34+.43*y()}));d(l(g,b,x.length),(w,k,I)=>{const P=x[k],T=P.phase+I*.67,S=P.a+(I*P.speed+.48*Math.sin(T))/P.radius,C=P.radius+1.15*Math.cos(T);w.position.set(Math.sin(S)*C,P.y+.53*Math.sin(1.6*T)+.17*Math.sin(3.8*T),Math.cos(S)*C),w.rotation.set(-.49+.36*Math.cos(T),S+.53*Math.sin(T),-P.speed*.78,"YXZ"),w.scale.setScalar(P.size)})}return{root:t,setMode(p){if(p!==e&&(n(),e=p,p!=="none")){if(p==="chrono_sand_vortex"){i.setWarmth(o.value),i.setMode(p),t.add(i.root);return}p==="prism_butterflies"&&(t.add(s),h())}},getMode(){return e},setWarmth(p){const f=ie.clamp(p,0,1);o.value=f,i.setWarmth(f)},update(p,f,m){if(e!=="none"){if(e==="chrono_sand_vortex"){i.update(p,f,m);return}m||(a.value=p,r?.(p,f))}},dispose(){n(),i.dispose(),e="none"}}}const I0=`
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
`,C0=`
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
`,T0=`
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
`,A0=`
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
`,z0=`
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
`,L0=`
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Mr=`
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,Pr=`
${Mr}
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
`,E0=`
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
${Pr}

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
`,_r=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,D0=`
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

${Pr}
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
${I0}
${C0}
${T0}
${A0}
${z0}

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
`,R0=_r,$0=`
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
${Mr}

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
`,Yt={filmic_clean:0,impasto_reverie:3,lucid_palimpsest:5,velvet_phosphene:6,shimmer_refraction:7,abyssal_stargate:9,melting_solarium:10,bioluminescent_sumie:11,aerochrome_kirlian:13,copperplate_etching:18,turner_stormlight:19,batik_silk:20,thermal_aurora:21,chagall_gouache:22,prismatic_soapfilm:23,crystalline_borealis:25,arrival_ink_wash:32,bismuth_iridescent_prism:38,astral_gold_leaf_wash:39,hyper_chromatic_aurora:40},F0={drowned_cathedral:1,last_meridian:3,astral_glass:5,solaris_mirror_atoll:10,mycelium_star_forest:12,sunken_aqueduct_escher:13,floating_cloud_temple:15,coral_glass_reef:16,amber_sakura_observatory:18,trisol_syzygy_plain:21,sophon_sky_lattice:22,brutalist_desert_cathedral:24,two_d_foil_horizon:25,acoustic_monolith_fog:26,gargantua_tidal_pier:27,prismatic_shimmer_glade:29,bismuth_eclipse_sanctum:35},q0={blood_eclipse:{fogHex:2493460,bgHex:1246474,densityScale:1.08,sunHex:16734780,sunIntensity:3.4,hemiSkyHex:16752008,hemiGroundHex:3870744,hemiIntensity:.78,waterTintHex:1705741,waterGlowHex:16739914},ultraviolet_midnight:{fogHex:1183532,bgHex:460055,densityScale:.96,sunHex:9995007,sunIntensity:3.1,hemiSkyHex:10794239,hemiGroundHex:2036802,hemiIntensity:.84,waterTintHex:657698,waterGlowHex:8293631},golden_hour:{fogHex:3022614,bgHex:1642506,densityScale:.92,sunHex:16762478,sunIntensity:3.7,hemiSkyHex:16770232,hemiGroundHex:4992281,hemiIntensity:.92,waterTintHex:1970956,waterGlowHex:16763256},glacial_cryo:{fogHex:1122348,bgHex:463130,densityScale:1.05,sunHex:11067647,sunIntensity:3,hemiSkyHex:13168383,hemiGroundHex:1583930,hemiIntensity:.86,waterTintHex:595488,waterGlowHex:9099519},opalescent_dawn:{fogHex:2628652,bgHex:1314332,densityScale:.9,sunHex:16758996,sunIntensity:3.2,hemiSkyHex:16769776,hemiGroundHex:3680328,hemiIntensity:.96,waterTintHex:1577250,waterGlowHex:15120639}};function fe(t,e,s){return Math.max(e,Math.min(s,t))}class B0{container;callbacks;renderer;scene=new Bt;camera=new $a(58,16/9,.08,360);sun=new Jt(16760694,3.2);hemi=new Go(16047553,3877930,.72);fog=new No(1774872,.022);water;waterMat;supportsHalfFloat;sceneTarget;fbTargets;leftTarget=null;leftFilterId="raw";fbReadIdx=0;feedbackPrimed=!1;lastW=0;lastH=0;lastDpr=0;glideAngle=0;glideWeight=0;postScene=new Bt;postCam=new Wi(-1,1,1,-1,0,1);postMat;postGeo=new H(2,2);blitScene=new Bt;blitMat;rig=null;atmosphereFx;currentLayout="open_hub";filterId="velvet_phosphene";intensity01=.82;splitX=0;blendModeOn=!1;quadMatrixOn=!1;quadFilters=["filmic_clean","velvet_phosphene","thermal_aurora","hyper_chromatic_aurora"];prismFold=0;loupeOn=!1;loupeRadius=.285;loupeTarget=new ot(.5,.5);loupeSmooth=new ot(.5,.5);timeScale=1;worldTime=0;chromaDriftOn=!1;hueShiftDeg=0;lightMood="default";moodCycleOn=!1;moodCycleTimer=0;lightTarget={fogColor:new L(724504),bgColor:new L(461330),sunColor:new L(16768936),hemiSky:new L(10205400),hemiGround:new L(2629156),waterTint:new L(1317676),waterGlow:new L(2372680),fogDensity:.02,sunIntensity:2.2,hemiIntensity:.8};warmth01=.9;mirrorPruned=!1;reducedMotion=!1;autoGlide=!1;touchWalkForward=!1;glideDir=-1;pulseAge=-1;pulseOrigin=new K;pulseCold=0;dreamWarpOn=!1;dreamWarpAmt=0;camRigMode="eye";curCamExtraY=0;curCamPitchBias=0;posX=0;posZ=0;yaw=0;pitch=.04;prevPosX=0;prevPosZ=0;prevYaw=0;prevPitch=0;motionEnergy=0;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;dragMovedPx=0;raycaster=new un;waterPlane=new fn(new K(0,1,0),0);echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=e=>this.handleKeyDown(e);onKeyUpBound=e=>this.handleKeyUp(e);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=e=>{const s=this.dragging;this.dragging=!1,s&&this.active&&this.dragMovedPx<6&&this.triggerClickRipple(e)};onWheelBound=e=>{!this.active||!this.loupeOn||(e.preventDefault(),this.loupeRadius=fe(this.loupeRadius-Math.sign(e.deltaY)*.022,.16,.42),this.blitMat.uniforms.uLoupeRadius.value=this.loupeRadius)};constructor(e,s={}){this.container=e,this.callbacks=s,this.renderer=new Da({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=Ra,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",cursor:"grab"}),this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi);const a=this.renderer.getContext();this.supportsHalfFloat=!!(a.getExtension("EXT_color_buffer_half_float")||a.getExtension("EXT_color_buffer_float"));const o=this.supportsHalfFloat?di:ya;this.water=new Pn(new H(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uDreamSheen:{value:.7},uWaterTint:{value:new L(.44,.56,.66)},uWaterGlow:{value:new L(.014,.024,.036)},uFogColor:{value:new L(1774872)},uFogDensity:{value:.022},uPulseOrigin:{value:new K},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0}},vertexShader:L0,fragmentShader:E0}}),this.supportsHalfFloat||(this.water.getRenderTarget().texture.type=ya),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water),this.atmosphereFx=_0(),this.scene.add(this.atmosphereFx.root);const i=new vn(1280,720);i.type=gn,i.format=yn,i.minFilter=hi,i.magFilter=hi,this.sceneTarget=new ba(1280,720,{type:o,samples:0,minFilter:xt,magFilter:xt,depthTexture:i});const r=()=>new ba(1280,720,{type:o,samples:0,minFilter:xt,magFilter:xt,depthBuffer:!1,stencilBuffer:!1});this.fbTargets=[r(),r()],this.postMat=new $e({uniforms:{uFrame:{value:this.sceneTarget.texture},uDepth:{value:this.sceneTarget.depthTexture},uPrevFrame:{value:this.fbTargets[0].texture},uTime:{value:0},uFilterMode:{value:Yt[this.filterId]},uIntensity:{value:this.intensity01},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uMotion:{value:0},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProjection:{value:new Oe},uCameraWorld:{value:new Oe},uCameraPos:{value:new K},uResolution:{value:new ot(1280,720)},uPulseOrigin:{value:new K},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0},uDreamWarp:{value:0}},vertexShader:_r,fragmentShader:D0,depthTest:!1,depthWrite:!1}),this.postScene.add(new N(this.postGeo,this.postMat)),this.blitMat=new $e({uniforms:{uFiltered:{value:this.fbTargets[1].texture},uRawScene:{value:this.sceneTarget.texture},uTime:{value:0},uSplitX:{value:this.splitX},uBlendMode:{value:0},uLoupeOn:{value:0},uLoupeCenter:{value:new ot(.5,.5)},uLoupeRadius:{value:.285},uPrismFold:{value:0},uHueShift:{value:0},uAudioPulse:{value:0},uGrainAmt:{value:.028},uApproach:{value:0},uResolution:{value:new ot(1280,720)}},vertexShader:R0,fragmentShader:$0,depthTest:!1,depthWrite:!1}),this.blitScene.add(new N(this.postGeo,this.blitMat)),this.bindEvents(),this.resize()}resetFeedbackBuffers(){this.feedbackPrimed=!1}loadScene(e,s,a=!1){if(this.disposed)return;const o=a&&this.rig!==null&&this.currentLayout===e;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=e;const i=x0(e,s);this.rig=i,this.scene.add(i.root);const r=i.fogConfig;this.fog.color.setHex(r.color),this.fog.density=r.density,this.scene.background=new L(r.background),this.sun.color.setHex(r.sunColor),this.sun.intensity=r.sunIntensity,this.sun.position.set(r.sunPosition[0],r.sunPosition[1],r.sunPosition[2]),this.hemi.color.setHex(r.hemiSky),this.hemi.groundColor.setHex(r.hemiGround),this.hemi.intensity=r.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(r.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(r.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(r.color),this.waterMat.uniforms.uFogDensity.value=r.density,this.waterMat.uniforms.uRain.value=0,this.postMat.uniforms.uBiomeMood.value=F0[s],i.setWarmth(this.warmth01),this.applyLightMoodToScene(!0),i.setMirrorPruned(this.mirrorPruned),this.echoCooldowns.clear(),o?this.resetFeedbackBuffers():this.resetPosition()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const e=this.rig?.landmarks.find(s=>s.id==="spawn")??this.rig?.landmarks[0];e?this.teleportToPoint(e):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04),this.resetCameraHistory()}teleportTo(e){const s=this.rig?.landmarks.find(a=>a.id===e);s&&(this.teleportToPoint(s),this.resetCameraHistory())}getPose(){return{x:this.posX,z:this.posZ,yaw:this.yaw,pitch:this.pitch}}setPose(e,s,a,o,i=!1){const r=this.clampWalkPosition(e,s);this.stride+=Math.hypot(r.x-this.posX,r.z-this.posZ),this.posX=r.x,this.posZ=r.z,this.yaw=a,this.pitch=fe(o,-.95,1.05),i&&this.resetCameraHistory()}resetCameraHistory(){this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.motionEnergy=0,this.alignGlide(),this.resetFeedbackBuffers()}teleportToPoint(e){this.posX=e.position.x,this.posZ=e.position.z;const s=e.lookAt.x-e.position.x,a=e.lookAt.z-e.position.z;this.yaw=Math.atan2(-s,-a);const o=Math.max(.5,Math.hypot(s,a)),i=e.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=fe(Math.atan2(i,o),-.45,.45)}setFilter(e){this.filterId=e;const s=Yt[e];this.postMat.uniforms.uFilterMode.value=s;const a=s>=2;this.waterMat.uniforms.uDreamSheen.value=a?this.intensity01:0,this.blitMat.uniforms.uGrainAmt.value=s===3?.022:s===6?.026:.03,this.resetFeedbackBuffers()}setIntensity(e){this.intensity01=fe(e,0,1),this.postMat.uniforms.uIntensity.value=this.intensity01;const s=Yt[this.filterId]>=2;this.waterMat.uniforms.uDreamSheen.value=s?this.intensity01:0}setSplitCompare(e,s=!1){this.splitX=fe(e,0,1),this.blendModeOn=s,this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=s?1:0}setQuadMatrix(e,s){this.quadMatrixOn=e,s&&(this.quadFilters=[...s]),this.resetFeedbackBuffers()}isQuadMatrix(){return this.quadMatrixOn}getQuadFilters(){return[...this.quadFilters]}setAtmosphereFx(e){this.disposed||this.atmosphereFx.setMode(e)}getAtmosphereFx(){return this.atmosphereFx.getMode()}setPrismFold(e){this.prismFold=e,this.blitMat.uniforms.uPrismFold.value=e}getPrismFold(){return this.prismFold}setChromaDrift(e){this.chromaDriftOn=e,e||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}isChromaDrift(){return this.chromaDriftOn}setHueShift(e){this.hueShiftDeg=(e%360+360)%360,this.chromaDriftOn||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}getHueShift(){return this.hueShiftDeg}setSplitLeftFilter(e){if(!this.disposed&&(this.leftFilterId=e,e!=="raw"&&!this.leftTarget)){const s=this.supportsHalfFloat?di:ya;this.leftTarget=new ba(this.sceneTarget.width,this.sceneTarget.height,{type:s,samples:0,minFilter:xt,magFilter:xt,depthBuffer:!1,stencilBuffer:!1})}}setLightMood(e,s=!1){this.disposed||(this.lightMood=e,this.applyLightMoodToScene(s))}getLightMood(){return this.lightMood}setMoodCycle(e){this.moodCycleOn=e,e&&(this.moodCycleTimer=0)}isMoodCycle(){return this.moodCycleOn}applyLightMoodToScene(e=!1){if(!this.rig)return;const s=this.rig.fogConfig,a=this.lightTarget;if(this.lightMood==="default")a.fogColor.setHex(s.color),a.fogDensity=s.density,a.bgColor.setHex(s.background),a.sunColor.setHex(s.sunColor),a.sunIntensity=s.sunIntensity,a.hemiSky.setHex(s.hemiSky),a.hemiGround.setHex(s.hemiGround),a.hemiIntensity=s.hemiIntensity,a.waterTint.copy(s.waterTint),a.waterGlow.copy(s.waterGlow);else{const o=q0[this.lightMood];a.fogColor.setHex(o.fogHex),a.fogDensity=s.density*o.densityScale,a.bgColor.setHex(o.bgHex),a.sunColor.setHex(o.sunHex),a.sunIntensity=o.sunIntensity,a.hemiSky.setHex(o.hemiSkyHex),a.hemiGround.setHex(o.hemiGroundHex),a.hemiIntensity=o.hemiIntensity,a.waterTint.setHex(o.waterTintHex),a.waterGlow.setHex(o.waterGlowHex)}e&&(this.fog.color.copy(a.fogColor),this.fog.density=a.fogDensity,this.scene.background instanceof L?this.scene.background.copy(a.bgColor):this.scene.background=a.bgColor.clone(),this.sun.color.copy(a.sunColor),this.sun.intensity=a.sunIntensity,this.hemi.color.copy(a.hemiSky),this.hemi.groundColor.copy(a.hemiGround),this.hemi.intensity=a.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(a.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(a.waterGlow),this.waterMat.uniforms.uFogColor.value.copy(a.fogColor),this.waterMat.uniforms.uFogDensity.value=a.fogDensity)}stepLightMoodCrossfade(e){if(!this.rig)return;if(this.moodCycleOn&&!this.reducedMotion&&this.timeScale>0&&(this.moodCycleTimer+=e*this.timeScale,this.moodCycleTimer>=6.5)){this.moodCycleTimer-=6.5;const o=["default","opalescent_dawn","golden_hour","blood_eclipse","ultraviolet_midnight","glacial_cryo"],i=o.indexOf(this.lightMood);this.lightMood=o[(i+1)%o.length],this.applyLightMoodToScene(!1)}const s=this.lightTarget,a=1-Math.exp(-3.4*e);this.fog.color.lerp(s.fogColor,a),this.fog.density+=(s.fogDensity-this.fog.density)*a,this.scene.background instanceof L&&this.scene.background.lerp(s.bgColor,a),this.sun.color.lerp(s.sunColor,a),this.sun.intensity+=(s.sunIntensity-this.sun.intensity)*a,this.hemi.color.lerp(s.hemiSky,a),this.hemi.groundColor.lerp(s.hemiGround,a),this.hemi.intensity+=(s.hemiIntensity-this.hemi.intensity)*a,this.waterMat.uniforms.uWaterTint.value.lerp(s.waterTint,a),this.waterMat.uniforms.uWaterGlow.value.lerp(s.waterGlow,a),this.waterMat.uniforms.uFogColor.value.copy(this.fog.color),this.waterMat.uniforms.uFogDensity.value=this.fog.density}setWarmth(e){this.warmth01=fe(e/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.atmosphereFx.setWarmth(this.warmth01),this.rig?.setWarmth(this.warmth01),this.applyLightMoodToScene(!0)}setMirrorPruned(e){this.mirrorPruned=e,this.rig?.setMirrorPruned(e)}setAutoGlide(e){e&&!this.autoGlide&&this.alignGlide(),this.autoGlide=e}alignGlide(){this.glideAngle=Math.hypot(this.posX,this.posZ)<.1?this.yaw+Math.PI:Math.atan2(this.posX,this.posZ)}isAutoGlide(){return this.autoGlide}setTouchWalk(e){this.touchWalkForward=e}setDreamWarp(e){this.dreamWarpOn=e}isDreamWarp(){return this.dreamWarpOn}setCameraRigMode(e){this.camRigMode=e}getCameraRigMode(){return this.camRigMode}setLoupeMode(e){this.loupeOn=e,this.blitMat.uniforms.uLoupeOn.value=e?1:0}isLoupeMode(){return this.loupeOn}setLoupeCenter(e,s){this.loupeTarget.set(fe(e,.08,.92),fe(s,.12,.88)),this.loupeSmooth.copy(this.loupeTarget),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)}setTimeScale(e){this.timeScale=fe(e,0,3)}getTimeScale(){return this.timeScale}triggerMemoryPulse(e,s=!1){this.pulseAge=0,this.pulseCold=s?1:0,e?this.pulseOrigin.set(e.x,e.y,e.z):(this.pulseOrigin.copy(this.camera.position),this.pulseOrigin.y=Math.max(1.2,this.pulseOrigin.y)),this.waterMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.postMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.waterMat.uniforms.uPulseCold.value=this.pulseCold,this.postMat.uniforms.uPulseCold.value=this.pulseCold}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.resetFeedbackBuffers(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onBlurBound(),this.touchWalkForward=!1,this.renderer.domElement.style.cursor="grab"))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const s=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),o=Math.min(window.devicePixelRatio||1,1.5);if(s===this.lastW&&a===this.lastH&&o===this.lastDpr)return;this.lastW=s,this.lastH=a,this.lastDpr=o,this.renderer.setDrawingBufferSize(s,a,o),this.camera.aspect=s/a,this.camera.updateProjectionMatrix();const i=s*o,r=a*o,n=Math.min(1,1680/Math.max(1,i),980/Math.max(1,r)),c=Math.max(1,Math.round(i*n)),l=Math.max(1,Math.round(r*n));this.sceneTarget.setSize(c,l),this.fbTargets[0].setSize(c,l),this.fbTargets[1].setSize(c,l),this.leftTarget?.setSize(c,l),this.postMat.uniforms.uResolution.value.set(c,l),this.blitMat.uniforms.uResolution.value.set(c,l),this.resetFeedbackBuffers()}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointerdown",this.onPointerDownBound),e.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.dragMovedPx=0,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active)return;if(this.loupeOn){const o=this.renderer.domElement.getBoundingClientRect();o.width>1&&o.height>1&&this.loupeTarget.set(fe((e.clientX-o.left)/o.width,.08,.92),fe(1-(e.clientY-o.top)/o.height,.12,.88))}if(!this.dragging)return;const s=e.clientX-this.dragLastX,a=e.clientY-this.dragLastY;this.dragMovedPx+=Math.hypot(s,a),this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.yaw-=s*.0042,this.pitch=fe(this.pitch-a*.0032,-.95,1.05)}triggerClickRipple(e){const s=this.renderer.domElement.getBoundingClientRect();if(s.width<1||s.height<1)return;const a=new ot((e.clientX-s.left)/s.width*2-1,-((e.clientY-s.top)/s.height)*2+1);this.raycaster.setFromCamera(a,this.camera);const o=new K;let i;if(this.raycaster.ray.intersectPlane(this.waterPlane,o)){const n=o.clone().sub(this.camera.position);n.length()>26&&(n.setLength(26),o.copy(this.camera.position).add(n),o.y=.2),i={x:o.x,y:.4,z:o.z}}const r=this.warmth01<.45;this.triggerMemoryPulse(i,r),this.callbacks.onWaterPulse?.(r)}handleKeyDown(e){if(!this.active||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const s=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(s)&&this.keys.add(s)}handleKeyUp(e){this.keys.delete(e.key.toLowerCase())}stepWalker(e){const s=(...h)=>h.some(p=>this.keys.has(p))?1:0,a=s("arrowleft")-s("arrowright");this.yaw+=a*e*1.48;const o=s("w","arrowup")-s("s","arrowdown")+(this.touchWalkForward?1:0),i=s("d")-s("a");if(o===0&&i===0){this.autoGlide&&!this.reducedMotion&&this.stepAutoGlide(e);return}const r=Math.hypot(o,i),n=(s("shift")?7.6:4.2)*e/r,c=this.posX+(i*Math.cos(this.yaw)-o*Math.sin(this.yaw))*n,l=this.posZ+(-i*Math.sin(this.yaw)-o*Math.cos(this.yaw))*n,d=this.clampWalkPosition(c,l);this.stride+=Math.hypot(d.x-this.posX,d.z-this.posZ),this.posX=d.x,this.posZ=d.z,this.autoGlide&&this.alignGlide()}stepAutoGlide(e){const s=this.rig?.walkBounds;if(!s)return;if(s.kind==="corridor"){const h=Math.max(s.minZ+3.2,4.5),p=Math.min(s.maxZ-2,42);let f=this.posZ+this.glideDir*e*2.15;f<=h?(f=h,this.glideDir=1):f>=p&&(f=p,this.glideDir=-1);const m=s.curveFn(f);if(this.stride+=Math.hypot(m-this.posX,f-this.posZ),this.posX=m,this.posZ=f,!this.dragging){const u=fe(f+this.glideDir*7.5,0,s.maxZ),v=s.curveFn(u),g=Math.atan2(-(v-m),-(u-f))+Math.sin(this.elapsed*.42)*.18,b=Math.atan2(Math.sin(g-this.yaw),Math.cos(g-this.yaw));this.yaw+=b*(1-Math.exp(-2.2*e))}return}this.glideAngle+=e*.1;const a=Math.sin(this.glideAngle),o=Math.cos(this.glideAngle),i=5.6+5.9*Math.cos(2*this.glideAngle)**10,r=a*i-this.posX,n=o*i-this.posZ,c=Math.hypot(r,n),l=Math.min(1-Math.exp(-2*e),2.4*e/Math.max(c,.001)),d=this.clampWalkPosition(this.posX+r*l,this.posZ+n*l);this.stride+=Math.hypot(d.x-this.posX,d.z-this.posZ),this.posX=d.x,this.posZ=d.z,!this.dragging&&this.aimHubGlide(e,a,o,r,n)}aimHubGlide(e,s,a,o,i){let r=s*.25,n=a*.25,c=0;for(const m of this.getLandmarks()){if(m.id==="spawn"||m.id==="mirror"&&this.mirrorPruned)continue;const{x:u,y:v,z:g}=m.lookAt,y=Math.max(0,(s*u+a*g)/Math.max(.01,Math.hypot(u,g)))**4/Math.max(.1,Math.hypot(u-this.posX,g-this.posZ));r+=(u-this.posX)*y,n+=(g-this.posZ)*y,c+=(v-1.78)*y}const l=.22/Math.max(Math.hypot(o,i),.25),h=Math.atan2(-r-o*l,-n-i*l)-this.yaw,p=1-Math.exp(-1.35*e);this.yaw+=fe(Math.atan2(Math.sin(h),Math.cos(h)),-.42,.42)*p;const f=Math.atan2(c,Math.hypot(r,n))+.022*Math.sin(this.elapsed*.36);this.pitch+=(f-this.pitch)*p}clampWalkPosition(e,s){const a=this.rig?.walkBounds;if(!a)return{x:e,z:s};if(a.kind==="corridor"){const g=Math.max(a.minZ,1.35),b=fe(s,g,a.maxZ),y=a.curveFn(b);return{x:fe(e,y-a.halfWidth,y+a.halfWidth),z:b}}const o=Math.max(8.5,a.maxRadius-1.35),i=Math.hypot(e,s);if(i<=a.plazaRadius)return{x:e,z:s};const r=Math.abs(e)<=a.armHalfWidth&&Math.abs(s)<=o,n=Math.abs(s)<=a.armHalfWidth&&Math.abs(e)<=o;if(r||n)return{x:e,z:s};const c=e/Math.max(i,.001)*a.plazaRadius,l=s/Math.max(i,.001)*a.plazaRadius,d=Math.hypot(e-c,s-l),h=fe(e,-a.armHalfWidth,a.armHalfWidth),p=fe(s,-o,o),f=Math.hypot(e-h,s-p),m=fe(e,-o,o),u=fe(s,-a.armHalfWidth,a.armHalfWidth),v=Math.hypot(e-m,s-u);return d<=f&&d<=v?{x:c,z:l}:f<=v?{x:h,z:p}:{x:m,z:u}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const e=this.camera.position;for(const i of this.rig.echoes)if(Math.hypot(e.x-i.position.x,e.z-i.position.z)<=i.radius){const n=this.echoCooldowns.get(i.id)??-99;this.elapsed-n>9&&(this.echoCooldowns.set(i.id,this.elapsed),this.callbacks.onEchoTriggered?.(i))}let s=null,a=1/0;for(const i of this.rig.landmarks){if(i.id==="spawn"||i.id==="mirror"&&this.mirrorPruned)continue;const r=Math.hypot(e.x-i.lookAt.x,e.z-i.lookAt.z);r<a&&(a=r,s=i)}const o=s&&a<6.5?s.id:null;return o!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=o,this.callbacks.onLandmarkProximity?.(o?s:null,a)),s?fe((6.8-a)/4.2,0,1):0}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=s,this.worldTime+=s*this.timeScale,this.loupeOn&&(this.loupeSmooth.lerp(this.loupeTarget,1-Math.exp(-12*s)),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)),this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(s),this.stepLightMoodCrossfade(s);const a=Math.hypot(this.posX-this.prevPosX,this.posZ-this.prevPosZ),o=Math.hypot(this.yaw-this.prevYaw,this.pitch-this.prevPitch),i=fe((a*1.4+o*3.8)/Math.max(s,.016)*.14,0,1);this.motionEnergy+=(i-this.motionEnergy)*(1-Math.exp(-6*s)),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch;const r=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,n=this.dreamWarpOn&&!this.reducedMotion?1:0;this.dreamWarpAmt+=(n-this.dreamWarpAmt)*(1-Math.exp(-2.8*s)),this.postMat.uniforms.uDreamWarp.value=this.dreamWarpAmt;const c=58+(this.dreamWarpAmt>.002?Math.sin(this.elapsed*.34)*2.2*this.dreamWarpAmt:0);Math.abs(this.camera.fov-c)>.01&&(this.camera.fov=c,this.camera.updateProjectionMatrix());const l=this.autoGlide&&!this.reducedMotion?1:0;this.glideWeight+=(l-this.glideWeight)*(1-Math.exp(-1.6*s));const h=(this.dreamWarpAmt>.002?(Math.sin(this.elapsed*.28)*.026+Math.cos(this.elapsed*.47)*.011)*this.dreamWarpAmt:0)+this.glideWeight*.009*Math.sin(this.elapsed*.29),p=this.camRigMode==="aerial"?8.6:this.camRigMode==="levitate"?2.85:0,f=this.camRigMode==="aerial"?-.34:this.camRigMode==="levitate"?-.14:0,m=1-Math.exp(-2.4*s);this.curCamExtraY+=(p-this.curCamExtraY)*m,this.curCamPitchBias+=(f-this.curCamPitchBias)*m;const u=ie.lerp(Math.sin(this.elapsed*.62)*.24,Math.sin(this.elapsed*.24)*.6,this.glideWeight),v=this.dreamWarpAmt*(.12+.06*Math.sin(this.elapsed*.55))+(this.reducedMotion?0:u*ie.smoothstep(this.curCamExtraY,.2,1.2)),g=this.reducedMotion||this.curCamExtraY>1.2?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,r+1.66+this.curCamExtraY+g+v,this.posZ),this.camera.rotation.set(fe(this.pitch+this.curCamPitchBias,-1.08,1.05),this.yaw,h,"YXZ"),this.camera.updateMatrixWorld(!0);const b=this.checkEchoesAndLandmarks();if(!this.active||this.disposed)return;const y=this.reducedMotion||this.timeScale===0;if(this.rig?.update(this.worldTime,this.camera.position,y),this.atmosphereFx.update(this.worldTime,this.camera.position,y),this.waterMat.uniforms.uTime.value=this.worldTime,this.pulseAge>=0){this.pulseAge+=s;const T=3.2;if(this.pulseAge>=T)this.pulseAge=-1,this.waterMat.uniforms.uPulseStrength.value=0,this.postMat.uniforms.uPulseStrength.value=0;else{const S=this.pulseAge/T,C=1.2+Math.pow(S,.78)*58,R=Math.sin(Math.min(1,S/.14)*(Math.PI*.5))*Math.pow(1-S,1.35);this.waterMat.uniforms.uPulseRadius.value=C,this.waterMat.uniforms.uPulseStrength.value=R,this.postMat.uniforms.uPulseRadius.value=C,this.postMat.uniforms.uPulseStrength.value=R}}this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera);const x=this.fbTargets[this.fbReadIdx],w=this.fbTargets[1-this.fbReadIdx];this.postMat.uniforms.uTime.value=this.worldTime,this.postMat.uniforms.uApproach.value=b,this.postMat.uniforms.uMotion.value=this.motionEnergy,this.postMat.uniforms.uInvProjection.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uCameraWorld.value.copy(this.camera.matrixWorld),this.postMat.uniforms.uCameraPos.value.copy(this.camera.position);let k=this.sceneTarget.texture;if(this.quadMatrixOn){const T=w.width,S=w.height,C=Math.max(1,Math.floor(T/2)),R=Math.max(1,Math.floor(S/2)),oe=Math.max(1,T-C),V=Math.max(1,S-R),E=this.postMat.uniforms.uResolution.value,W=E.x,U=E.y,ee=[[0,R,C,V,this.quadFilters[0]],[C,R,oe,V,this.quadFilters[1]],[0,0,C,R,this.quadFilters[2]],[C,0,oe,R,this.quadFilters[3]]];this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,w.scissorTest=!0;for(const[le,ge,Fe,re,ns]of ee)this.postMat.uniforms.uFilterMode.value=Yt[ns],E.set(Fe,re),w.viewport.set(le,ge,Fe,re),w.scissor.set(le,ge,Fe,re),this.renderer.setRenderTarget(w),this.renderer.render(this.postScene,this.postCam);w.scissorTest=!1,w.viewport.set(0,0,T,S),w.scissor.set(0,0,T,S),E.set(W,U),this.postMat.uniforms.uFilterMode.value=Yt[this.filterId],this.feedbackPrimed=!1}else this.postMat.uniforms.uPrevFrame.value=this.supportsHalfFloat&&this.feedbackPrimed?x.texture:this.sceneTarget.texture,this.renderer.setRenderTarget(w),this.renderer.render(this.postScene,this.postCam),this.feedbackPrimed=!0,this.fbReadIdx=1-this.fbReadIdx,(this.splitX>.005||this.blendModeOn||this.loupeOn)&&this.leftFilterId!=="raw"&&this.leftTarget&&(this.postMat.uniforms.uFilterMode.value=Yt[this.leftFilterId],this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,this.renderer.setRenderTarget(this.leftTarget),this.renderer.render(this.postScene,this.postCam),this.postMat.uniforms.uFilterMode.value=Yt[this.filterId],k=this.leftTarget.texture);const I=this.callbacks.getAudioEnergy?this.callbacks.getAudioEnergy():0;if(!this.active||this.disposed)return;const P=this.hueShiftDeg*Math.PI/180;this.blitMat.uniforms.uHueShift.value=this.chromaDriftOn&&!this.reducedMotion?P+this.elapsed*.165:P,this.blitMat.uniforms.uAudioPulse.value=I,this.blitMat.uniforms.uFiltered.value=w.texture,this.blitMat.uniforms.uRawScene.value=k,this.blitMat.uniforms.uTime.value=this.elapsed,this.blitMat.uniforms.uApproach.value=b,this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=0,this.blitMat.uniforms.uBlendMode.value=0,this.blitMat.uniforms.uLoupeOn.value=0),this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=this.blendModeOn?1:0,this.blitMat.uniforms.uLoupeOn.value=this.loupeOn?1:0)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),e.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.scene.remove(this.atmosphereFx.root),this.atmosphereFx.dispose(),this.water.geometry.dispose(),this.water.dispose(),this.sceneTarget.dispose(),this.fbTargets[0].dispose(),this.fbTargets[1].dispose(),this.leftTarget?.dispose(),this.leftTarget=null,this.postGeo.dispose(),this.postMat.dispose(),this.blitMat.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}}const Le=Math.PI*2,pa="#95e3ff",ma="#ffd397";function ua(t,e,s=0,a=Le){t.beginPath(),t.arc(0,0,e,s,a),t.stroke()}class O0{constructor(e,s=!0){this.showReadouts=s,this.container=e,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",Object.assign(this.canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.container.appendChild(this.canvas);const a=this.canvas.getContext("2d");if(!a)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=a,this.smacsImg.src=Xr;let o=14197;const i=()=>(o=1664525*o+1013904223>>>0,o/4294967296);this.motes=Array.from({length:84},()=>({x:i(),phase:i(),speed:.45+i()*.65,size:.7+Math.pow(i(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),this.resize()}container;canvas;ctx;motes;smacsImg=new Image;kind="none";warmth01=.9;voiceLevel=0;overseerPhaseLabel="01 · COLD START";centeredLayout=!1;width=1280;height=720;dpr=1;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();fillText(e,s,a,o){this.showReadouts&&e.fillText(s,a,o)}readout(e,s,a,o,i){this.showReadouts&&(e.globalCompositeOperation="source-over",e.globalAlpha=1,e.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign="center",e.fillStyle="#bceaff",e.shadowColor="#020912",e.shadowBlur=4,e.fillText(s,a,o,i))}setKind(e){this.kind=e,this.canvas.style.display=e==="none"?"none":"block",this.setActive(e!=="none")}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setVoiceLevel(e){this.voiceLevel=Math.max(0,Math.min(1,e))}setLockProgress(e){}setOverseerPhaseLabel(e){this.overseerPhaseLabel=e.toUpperCase()}setCenteredLayout(e){this.centeredLayout=e}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=s,this.dpr=a,this.canvas.width=Math.round(e*a),this.canvas.height=Math.round(s*a)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=s;const a=this.ctx,o=this.width,i=this.height;switch(a.setTransform(this.dpr,0,0,this.dpr,0,0),a.clearRect(0,0,o,i),this.kind){case"dream_motes_warm":this.drawDreamMotes(a,o,i,!1,1);break;case"dream_motes_whisper":this.drawDreamMotes(a,o,i,!1,.45);break;case"dream_motes_halo":this.drawDreamMotes(a,o,i,!0,.62);break;case"overseer_zeiss_glass":this.drawOverseerZeissGlass(a,o,i);break;case"overseer_orrery_rings":this.drawOverseerOrrery(a,o,i);break;case"sky_zeiss":this.drawSkyZeissReticle(a,o,i);break;case"instrument_quantum_interferometer":this.drawInstrumentPlate(a,o,i);break}};drawDreamMotes(e,s,a,o,i){const r=this.elapsed,n=this.warmth01;if(o){const l=(.065+this.voiceLevel*.095)*(.7+.3*i),d=s*.34,h=a*.48,p=e.createRadialGradient(d,h,a*.08,d,h,a*.56);p.addColorStop(0,n>.45?`rgba(244, 186, 112, ${l.toFixed(3)})`:`rgba(136, 198, 232, ${l.toFixed(3)})`),p.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.globalCompositeOperation="screen",e.fillStyle=p,e.fillRect(0,0,s*.72,a),e.restore()}e.save(),e.globalCompositeOperation="lighter",e.fillStyle=n>.45?"#ffd089":"#a8d6f0";const c=Math.max(24,Math.floor(this.motes.length*(.45+.55*i)));for(let l=0;l<c;l++){const d=this.motes[l],h=(d.phase+r*d.speed*.052)%1,p=d.x*s*.64+Math.sin(h*7+d.phase*18)*14,f=(1-h)*a*.96,m=1-Math.max(0,(p/s-.5)/.16);e.globalAlpha=Math.sin(h*Math.PI)*.32*i*Math.max(0,m),e.fillRect(p,f,d.size,d.size)}e.strokeStyle=n>.45?"#ffe3b8":"#b8d8eb",e.lineWidth=5.5;for(const[l,d]of[[s*.25,a*.63],[s*.4,a*.66]])for(let h=0;h<14;h++){const p=(r*.19+h/14)%1,f=l-p*28+Math.sin(p*9+r*1.05+l)*p*18,m=d-p*115;e.globalAlpha=.03*i*Math.sin(p*Math.PI)*(.4+.6*n),e.beginPath(),e.ellipse(f,m,4+p*12,16,.35*Math.sin(r+p*8),0,Le),e.stroke()}e.restore()}drawOverseerZeissGlass(e,s,a){const o=this.centeredLayout?s*.5:s*.315,i=this.centeredLayout?a*.5:a*.475,r=Math.min(s*.24,a*.335),n=this.elapsed;e.save(),e.translate(o,i),e.strokeStyle="rgba(154, 214, 242, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r,0,Le),e.stroke(),e.save(),e.rotate(n*.035),e.strokeStyle="rgba(154, 214, 242, 0.34)",e.setLineDash([4,10]),e.beginPath(),e.arc(0,0,r*.84,0,Le),e.stroke(),e.setLineDash([]),e.restore();for(let l=0;l<4;l++)e.save(),e.rotate(l*Le/4),e.strokeStyle="rgba(154, 214, 242, 0.44)",e.lineWidth=1,e.beginPath(),e.moveTo(0,-r*.94),e.lineTo(0,-r*1.07),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.52)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r*1.03,-.09,.09),e.stroke(),e.restore();e.strokeStyle="rgba(168, 222, 246, 0.22)",e.lineWidth=1;for(let l=0;l<72;l++){const d=l/72*Le,h=l%6===0;e.save(),e.rotate(d),e.beginPath(),e.moveTo(0,-r*.99),e.lineTo(0,-r*(h?.94:.965)),e.stroke(),e.restore()}const c=.28+this.voiceLevel*.42;e.strokeStyle="rgba(130, 214, 244, 0.62)",e.lineWidth=1.8,e.beginPath(),e.arc(0,0,r*1.06,Math.PI*.5-c,Math.PI*.5+c),e.stroke(),e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(170, 222, 244, 0.76)",e.textAlign="center",this.fillText(e,`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`,0,r*.76),e.fillStyle="rgba(244, 183, 112, 0.64)",this.fillText(e,"R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419",0,r*.83),e.restore()}drawOverseerOrrery(e,s,a){const o=this.centeredLayout?s*.5:s*.315,i=this.centeredLayout?a*.5:a*.475,r=Math.min(s*.25,a*.36),n=this.elapsed,c=1+this.voiceLevel*.35;e.save(),e.translate(o,i),e.globalCompositeOperation="screen";const l=[{rad:r*.54,tilt:-.22,speed:.38,color:ma,label:"SOL"},{rad:r*.72,tilt:.18,speed:-.24,color:pa,label:"α CENTAURI",dash:[6,8]},{rad:r*.88,tilt:-.08,speed:.15,color:ma,label:"10.0 LY SHELL"},{rad:r*1.04,tilt:.28,speed:-.11,color:"#9cf0d4",label:"1419 ⇄ 1420",dash:[3,6]}];for(let d=0;d<l.length;d++){const h=l[d];e.save(),e.rotate(h.tilt),e.strokeStyle=h.color,e.globalAlpha=.24+(d===2?.14:0),e.lineWidth=d===2?1.3:.9,h.dash&&e.setLineDash(h.dash),e.beginPath(),e.ellipse(0,0,h.rad,h.rad*(.48+d*.13),0,0,Le),e.stroke(),e.setLineDash([]);const p=n*h.speed+d*1.7,f=Math.cos(p)*h.rad,m=Math.sin(p)*h.rad*(.48+d*.13),u=e.createRadialGradient(f,m,0,f,m,9*c);u.addColorStop(0,"#fff9ee"),u.addColorStop(.45,h.color),u.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.82,e.fillStyle=u,e.beginPath(),e.arc(f,m,9*c,0,Le),e.fill(),e.globalAlpha=.62,e.font="500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=h.color,e.textAlign="left",this.fillText(e,h.label,f+9,m+3),e.restore()}e.strokeStyle="rgba(154, 214, 242, 0.34)",e.lineWidth=.9;for(let d=0;d<24;d++){const h=d/24*Le;e.save(),e.rotate(h),e.beginPath(),e.moveTo(0,-r*1.07),e.lineTo(0,-r*(d%6===0?1.13:1.095)),e.stroke(),e.restore()}this.readout(e,`EPHEMERIS ORRERY · 41,802 YR · ${this.overseerPhaseLabel}`,0,r*.96,s*.56),e.restore()}drawSkyZeissReticle(e,s,a){const o=s*.5,i=a*.5,r=Math.min(s,a)*.38,n=e.createRadialGradient(o,i,r*.65,o,i,Math.hypot(s,a)*.56);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(2,6,14,0.58)"),e.fillStyle=n,e.fillRect(0,0,s,a),e.save(),e.translate(o,i),e.strokeStyle="rgba(186, 218, 242, 0.28)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r*.55,0,Le),e.stroke(),e.setLineDash([2,8]),e.beginPath(),e.arc(0,0,r*.78,0,Le),e.stroke(),e.setLineDash([]),e.fillStyle="#ebb062",e.beginPath(),e.arc(0,0,2.2,0,Le),e.fill(),e.restore()}drawInterferometer(e,s){const a=this.elapsed,o=1-this.warmth01,i=a*.065+.04*Math.sin(a*.86);e.globalCompositeOperation="screen";const r=e.createRadialGradient(0,0,s*.74,0,0,s*1.12);r.addColorStop(0,"#78caff00"),r.addColorStop(.7,"#73beff26"),r.addColorStop(.79,"#bfdeff40"),r.addColorStop(1,"#8799ff00"),e.fillStyle=r,e.fillRect(-s*1.12,-s*1.12,s*2.24,s*2.24);for(let n=0;n<16;n++){const c=(n/16+i)%1,l=Math.sin(c*Math.PI)**2,d=s*Math.sqrt(.48+.57*c);e.strokeStyle=n%2?ma:pa,e.globalAlpha=l*(n%2?.29:.48),e.lineWidth=n%2?.85:1.15,ua(e,d),e.lineWidth=s*.016,e.globalAlpha*=.24,e.stroke()}e.globalAlpha=.72,e.strokeStyle=pa,e.lineWidth=1.25,ua(e,s*1.03),e.globalAlpha=.32,e.lineWidth=.8,ua(e,s*1.075);for(let n=0;n<2;n++){e.save(),e.rotate(n*Le/4);const c=n?ma:pa;e.fillStyle=c,e.globalAlpha=.34,e.fillRect(-s*1.05,-.5,2.1*s,1),e.strokeStyle=c;for(let l=0;l<2;l++){e.rotate(Math.PI),e.lineWidth=2.2,e.globalAlpha=.9,ua(e,s*1.05,-.055,.055);const d=(a*.24+n*.25)%1;e.globalAlpha=Math.sin(d*Math.PI)*.84,e.fillRect(s*d,-1,s*.05,2)}e.restore()}e.fillStyle="#e0f9ff";for(let n=0;n<60;n++){const c=this.motes[n],l=(.5+.5*Math.sin(a*c.speed*1.8+Le*c.phase))**4,d=s*(.005+.014*o)*c.size*(.6+l);e.save(),e.rotate((n+c.x)*Le/60),e.translate(0,s*(1.025+.05*c.phase)),e.globalAlpha=(.24+.74*o)*(.28+.72*l),e.beginPath();for(let h=0;h<12;h++){const p=d*(h%2?.13:h%6?.58:1);e.lineTo(Math.cos(h*Le/12)*p,Math.sin(h*Le/12)*p)}e.fill(),e.restore()}this.readout(e,"MICHELSON CRYO-INTERFEROMETER · Δφ LOCK · SMACS 0723",0,s*1.17,this.width*.7)}drawInstrumentPlate(e,s,a){const o=this.centeredLayout?s*.5:s*.62,i=a*.5,r=Math.min(s*.32,a*.4);e.fillStyle="#04070d",e.fillRect(0,0,s,a),e.save(),e.translate(o,i),e.save(),e.beginPath(),e.arc(0,0,r,0,Le),e.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&e.drawImage(this.smacsImg,-r*1.08,-r*1.08,r*2.16,r*2.16);const n=e.createRadialGradient(0,0,r*.62,0,0,r*1.02);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(2,6,12,0.78)"),e.fillStyle=n,e.fillRect(-r,-r,r*2,r*2),e.restore(),this.drawInterferometer(e,r),e.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}const Ge=Math.PI*2;function W0(t,e){const{c:s,cx:a,cy:o,R:i,t:r,u:n,v:c,lock:l,warm:d,accent:h,accentSoft:p,second:f,pointerX:m,pointerY:u}=e;switch(t){case"constellation_recall":{const v=(n-.5)*Math.PI*1.1,g=(c-.5)*i*.34;s.strokeStyle=p;for(let y=1;y<=4;y++)s.beginPath(),s.arc(a,o,y/4*i*1.06,0,Ge),s.stroke();s.save(),s.translate(a,o),s.rotate(v),s.strokeStyle=h,s.lineWidth=1.6,s.beginPath(),s.arc(0,-i*.18+g*.35,i*.72,0,Ge),s.stroke();for(let y=0;y<48;y++){const x=y/48*Ge,w=y%4===0?i*.96:i*1.01;s.strokeStyle=y%4===0?h:p,s.lineWidth=y%4===0?1.3:.7,s.beginPath(),s.moveTo(Math.cos(x)*w,Math.sin(x)*w),s.lineTo(Math.cos(x)*i*1.06,Math.sin(x)*i*1.06),s.stroke()}const b=[[-.58,-.34,"α"],[-.18,-.46,"β"],[.22,-.22,"γ"],[.54,-.4,"δ"],[.42,.24,"ε"],[-.08,.38,"ζ"],[-.48,.16,"η"]];return s.strokeStyle=l>.7?"#8be9c0":f,s.lineWidth=1.3+l*1.2,s.beginPath(),b.forEach(([y,x],w)=>{const k=y*i,I=x*i+g*.25;w===0?s.moveTo(k,I):s.lineTo(k,I)}),s.closePath(),s.stroke(),s.setLineDash([4,4]),s.strokeStyle=p,s.beginPath(),s.moveTo(b[0][0]*i,b[0][1]*i+g*.25),s.lineTo(b[4][0]*i,b[4][1]*i+g*.25),s.moveTo(b[1][0]*i,b[1][1]*i+g*.25),s.lineTo(b[5][0]*i,b[5][1]*i+g*.25),s.stroke(),s.setLineDash([]),b.forEach(([y,x,w],k)=>{const I=y*i,P=x*i+g*.25;s.fillStyle=k%2===0?"#fff6e0":h,s.beginPath(),s.arc(I,P,3.6+l*1.8,0,Ge),s.fill(),s.font="500 10px ui-monospace, monospace",s.fillStyle=f,s.fillText(w,I+8,P-6)}),s.restore(),!0}case"blink_spotter":{const v=i*2.5,g=i*1.48;s.strokeStyle=p,s.strokeRect(a-v*.5,o-g*.5,v,g);const b=(c-.5)*.95,y=.72+n*.55,x=k=>[a-i*.95+k*i*1.9,o+i*.36-k*i*.48-Math.pow(k-.42,2)*i*(.55+b*.55)];s.setLineDash([5,4]),s.strokeStyle=f,s.lineWidth=1.4,s.beginPath();for(let k=0;k<=60;k++){const[I,P]=x(k/60);k===0?s.moveTo(I,P):s.lineTo(I,P)}return s.stroke(),s.setLineDash([]),["t−3","t−2","t−1","t0","t+1"].forEach((k,I)=>{const P=.1+I*.2*y,[T,S]=x(Math.min(1,P)),C=I===4,R=C?.55+.45*Math.sin(r*4.5):.35+I*.18;s.strokeStyle=C?"#8be9c0":h,s.lineWidth=C?2.2:1.3,s.globalAlpha=R,s.beginPath(),s.arc(T,S,C?15:8+I*1.2,0,Ge),s.stroke(),C||(s.fillStyle="#fff5e0",s.beginPath(),s.arc(T,S,3.2,0,Ge),s.fill()),s.globalAlpha=.9,s.font="500 10px ui-monospace, monospace",s.fillStyle=C?"#8be9c0":h,s.fillText(k,T-9,S-16)}),s.globalAlpha=1,!0}case"radio_triangulation":{s.strokeStyle=p;for(let y=1;y<=4;y++)s.beginPath(),s.arc(a,o,y/4*i*1.05,0,Ge),s.stroke();for(let y=0;y<72;y++){const x=y/72*Ge,w=y%6===0?11:4.5;s.strokeStyle=y%6===0?h:p,s.beginPath(),s.moveTo(a+Math.cos(x)*i*1.05,o+Math.sin(x)*i*1.05),s.lineTo(a+Math.cos(x)*(i*1.05+w),o+Math.sin(x)*(i*1.05+w)),s.stroke()}const v=a+Math.cos(.7)*i*.28,g=o+Math.sin(.7)*i*.24;return[.2,1.8,3.5,5].forEach((y,x)=>{const w=a+Math.cos(y)*i*1.05,k=o+Math.sin(y)*i*1.05,I=(1-l)*.42*(x%2===0?1:-1)+(n-.66)*.5,P=Math.atan2(g-k,v-w)+I;s.strokeStyle=l>.72?"#8be9c0":h,s.lineWidth=1.9,s.beginPath(),s.moveTo(w,k),s.lineTo(w+Math.cos(P)*i*1.7,k+Math.sin(P)*i*1.7),s.stroke(),s.setLineDash([5,5]),s.strokeStyle=`rgba(255, 118, 128, ${(.12+(1-c)*.48).toFixed(2)})`,s.lineWidth=1.1,s.beginPath(),s.moveTo(w,k),s.lineTo(w+Math.cos(P+.34)*i*1.5,k+Math.sin(P+.34)*i*1.5),s.stroke(),s.setLineDash([]),s.fillStyle="#fff5e0",s.beginPath(),s.arc(w,k,4.5,0,Ge),s.fill()}),s.strokeStyle="#8be9c0",s.lineWidth=2,s.beginPath(),s.arc(v,g,8+Math.sin(r*4)*2.5,0,Ge),s.stroke(),!0}case"coronagraph_mask":{const v=Math.max(.28,1.05-l*.62),g=s.createRadialGradient(a,o,i*.14,a,o,i*1.15);g.addColorStop(0,d>.38?`rgba(255, 224, 156, ${(v*.68).toFixed(3)})`:`rgba(154, 228, 255, ${(v*.68).toFixed(3)})`),g.addColorStop(.42,d>.38?`rgba(230, 138, 62, ${(v*.28).toFixed(3)})`:`rgba(68, 148, 226, ${(v*.28).toFixed(3)})`),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.beginPath(),s.arc(a,o,i*1.15,0,Ge),s.fill();for(let w=1;w<=7;w++)s.strokeStyle=d>.38?`rgba(255, 212, 146, ${(v*(.62-w*.06)).toFixed(3)})`:`rgba(156, 224, 255, ${(v*(.62-w*.06)).toFixed(3)})`,s.lineWidth=w===1?3:1.3,s.beginPath(),s.arc(a,o,w*i*.16,0,Ge),s.stroke();s.strokeStyle=`rgba(255, 240, 210, ${(v*.55).toFixed(3)})`,s.lineWidth=1.2;for(let w=0;w<4;w++){const k=w*(Math.PI/2)+Math.PI/4;s.beginPath(),s.moveTo(a-Math.cos(k)*i*1.15,o-Math.sin(k)*i*1.15),s.lineTo(a+Math.cos(k)*i*1.15,o+Math.sin(k)*i*1.15),s.stroke()}const b=a+(n-.66)*i*.75+m*18,y=o+(c-.52)*i*.55+u*14;return s.fillStyle="#03050a",s.strokeStyle=h,s.lineWidth=2,s.beginPath(),s.arc(b,y,i*.24,0,Ge),s.fill(),s.stroke(),[{a:r*.25+.6,d:i*.54,name:"FOM-b"},{a:r*.16+2.8,d:i*.76,name:"FOM-c"},{a:r*.11+4.7,d:i*.94,name:"BELT-1"}].forEach(w=>{const k=a+Math.cos(w.a)*w.d,I=o+Math.sin(w.a)*w.d;s.globalAlpha=.1+l*.9,s.fillStyle="#8be9c0",s.beginPath(),s.arc(k,I,3.6+l*1.5,0,Ge),s.fill(),s.strokeStyle="#8be9c0",s.lineWidth=1,s.beginPath(),s.arc(k,I,10,0,Ge),s.stroke(),s.font="500 9.5px ui-monospace, monospace",s.fillText(w.name,k+13,I+3)}),s.globalAlpha=1,!0}case"exposure_stacker":{const v=i*1.68,g=i*1.28,b=a+i*.26-v*.5,y=o-g*.5,x=s.createRadialGradient(b+v*.5,y+g*.5,16,b+v*.5,y+g*.5,v*.65);x.addColorStop(0,d>.38?"rgba(180, 96, 36, 0.26)":"rgba(64, 148, 212, 0.22)"),x.addColorStop(1,"rgba(10, 6, 4, 0.85)"),s.fillStyle=x,s.strokeStyle=h,s.lineWidth=1.6,s.fillRect(b,y,v,g),s.strokeRect(b,y,v,g);const w=b+v*.5,k=y+g*.5;for(let P=0;P<2;P++){s.strokeStyle=P===0?h:f,s.globalAlpha=.2+n*.72,s.lineWidth=2.2,s.beginPath();for(let T=0;T<=50;T++){const S=T/50,C=P*Math.PI+S*3.8+r*.08,R=S*i*.48,oe=w+Math.cos(C)*R,V=k+Math.sin(C)*R*.68;T===0?s.moveTo(oe,V):s.lineTo(oe,V)}s.stroke()}s.globalAlpha=.26,s.strokeStyle="#ffd29a",s.lineWidth=1;for(let P=0;P<4;P++){const T=y+24+P*(g/4)+Math.sin(r*1.4+P)*5;s.beginPath(),s.moveTo(b+8,T),s.quadraticCurveTo(w,T+Math.cos(r+P)*8,b+v-8,T),s.stroke()}s.globalAlpha=1;const I=b-i*.72;for(let P=0;P<4;P++){const T=y+P*(g*.255),S=g*.21,C=P===2,R=C&&c>.46;s.strokeStyle=R?"#ff707c":C?"#ffae64":p,s.lineWidth=R?1.8:1,s.strokeRect(I,T,i*.56,S),C&&(s.strokeStyle=R?"rgba(255, 96, 108, 0.35)":"#ff606c",s.lineWidth=2,s.beginPath(),s.moveTo(I+8,T+S-5),s.lineTo(I+i*.56-8,T+5),s.stroke()),s.font="500 9.5px ui-monospace, monospace",s.fillStyle=R?"#ff8b94":h,s.fillText(R?`SUB-0${P+1} REJECT`:`SUB-0${P+1} STACK`,I+6,T+14)}return!0}default:return!1}}const J=Math.PI*2;function H0(t,e){const{c:s,cx:a,cy:o,R:i,t:r,u:n,v:c,lock:l,warm:d,accent:h,accentSoft:p,second:f}=e;switch(t){case"wave_shaper":{const m=2+n*5,u=1+c*5;s.strokeStyle=h,s.lineWidth=1.6,s.beginPath(),s.arc(a,o,i,0,J),s.stroke(),s.strokeStyle=p,s.lineWidth=1,s.beginPath(),s.arc(a,o,i*1.09,0,J),s.stroke();for(let v=0;v<72;v++){const g=v/72*J,b=v%6===0?9:4;s.strokeStyle=v%6===0?h:p,s.beginPath(),s.moveTo(a+Math.cos(g)*i*1.02,o+Math.sin(g)*i*1.02),s.lineTo(a+Math.cos(g)*(i*1.02+b),o+Math.sin(g)*(i*1.02+b)),s.stroke()}for(let v=0;v<2800;v++){const g=v*2.39996%J,b=Math.sqrt(v/2800)*i*.96,y=Math.cos(g)*b/i,x=Math.sin(g)*b/i,w=Math.cos(m*Math.PI*y)*Math.cos(u*Math.PI*x)-Math.cos(u*Math.PI*y)*Math.cos(m*Math.PI*x),k=Math.exp(-Math.abs(w)*(4.2+l*9.5));k<.22||(s.fillStyle=k>.65?"#fff3d6":k>.44?h:f,s.globalAlpha=Math.min(1,k*1.15),s.fillRect(a+y*i-1.4,o+x*i-1.4,2.9,2.9))}return s.globalAlpha=1,!0}case"spectral_prism":{const m=[{r:i*.36,col:"#78b8ff",label:"He-II 468.6nm"},{r:i*.58,col:"#52e8b4",label:"O-III 500.7nm"},{r:i*.8,col:"#ff6472",label:"H-α 656.3nm"},{r:i*1.02,col:"#ffc966",label:"S-II 671.6nm"}];s.strokeStyle=p;for(let v=0;v<24;v++){const g=v/24*J;s.beginPath(),s.moveTo(a+Math.cos(g)*i*.24,o+Math.sin(g)*i*.24),s.lineTo(a+Math.cos(g)*i*1.12,o+Math.sin(g)*i*1.12),s.stroke()}m.forEach((v,g)=>{const b=Math.abs(n-(g+.5)/4)<.38?.95:.36;s.strokeStyle=v.col,s.globalAlpha=b,s.lineWidth=4+l*3.5;const y=c*J+g*.35;s.beginPath(),s.arc(a,o,v.r,y,y+J*(.64+.3*l)),s.stroke(),s.globalAlpha=.9,s.font="500 10px ui-monospace, monospace",s.fillStyle=v.col,s.fillText(v.label,a+v.r+10,o+(g-1.5)*16)});const u=s.createRadialGradient(a,o,2,a,o,i*.26);return u.addColorStop(0,"#ffffff"),u.addColorStop(.45,f),u.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha=1,s.fillStyle=u,s.beginPath(),s.arc(a,o,i*.26,0,J),s.fill(),!0}case"michelson_fringe":{const m=(n-.66)*i*.55,u=(c-.52)*i*.45;for(let v=1;v<=28;v++){const g=v/28*i*1.12;s.strokeStyle=h,s.globalAlpha=.32+.48*l,s.lineWidth=1.25,s.beginPath(),s.arc(a-m,o-u,g,0,J),s.stroke(),s.strokeStyle=f,s.beginPath(),s.arc(a+m,o+u,g,0,J),s.stroke()}if(s.globalAlpha=1,l>.45){const v=s.createRadialGradient(a,o,2,a,o,i*.32*l);v.addColorStop(0,"rgba(255,252,238,0.82)"),v.addColorStop(.45,"rgba(244,189,120,0.34)"),v.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=v,s.beginPath(),s.arc(a,o,i*.32*l,0,J),s.fill()}return!0}case"polarization_filter":{const m=Math.pow(Math.cos((n-.66)*Math.PI),2);s.strokeStyle=p,s.lineWidth=1.4,s.beginPath(),s.arc(a,o,i*1.08,0,J),s.stroke();const u=n*Math.PI;s.strokeStyle=h,s.setLineDash([6,4]),s.beginPath(),s.moveTo(a-Math.cos(u)*i*1.12,o-Math.sin(u)*i*1.12),s.lineTo(a+Math.cos(u)*i*1.12,o+Math.sin(u)*i*1.12),s.stroke(),s.setLineDash([]);for(let v=0;v<20;v++){const g=i*(.14+v*.048),b=Math.max(.18,(1-m)*.65);s.strokeStyle=`hsla(${(v*26+c*220+r*20)%360}, 86%, 66%, ${b.toFixed(3)})`,s.lineWidth=5.5,s.beginPath(),s.ellipse(a,o,g,g*(.62+.28*Math.sin(v*.5+r)),u,0,J),s.stroke()}for(let v=0;v<7;v++){const g=v*.92+.35,b=a+Math.cos(g)*i*(.28+v%3*.24),y=o+Math.sin(g)*i*(.32+(v+1)%2*.26),x=s.createRadialGradient(b,y,1,b,y,16);x.addColorStop(0,`rgba(255,248,225,${(.15+m*.85).toFixed(2)})`),x.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=x,s.beginPath(),s.arc(b,y,16,0,J),s.fill()}return!0}case"lens_focus":{const m=s.createRadialGradient(a,o,i*.15,a,o,i*.95);m.addColorStop(0,d>.38?"rgba(244,189,120,0.22)":"rgba(116,216,255,0.22)"),m.addColorStop(.55,"rgba(139,233,192,0.08)"),m.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=m,s.beginPath(),s.arc(a,o,i*.95,0,J),s.fill();for(let u=1;u<=8;u++){const v=u/8*i*1.12;s.strokeStyle=u===4?"#fff3d6":u%2===0?h:f,s.globalAlpha=.28+l*.62,s.lineWidth=u===4?2.6:1.1,s.beginPath();for(let g=0;g<=J+.05;g+=.07){const b=(1-l)*32*Math.cos(2*g+n*J),y=v+b,x=a+Math.cos(g)*y,w=o+Math.sin(g)*y;g===0?s.moveTo(x,w):s.lineTo(x,w)}s.stroke()}s.globalAlpha=.78,s.strokeStyle=h,s.lineWidth=1.2;for(let u=0;u<28;u++){const v=u/28*J,g=i*.78,b=a+Math.cos(v)*g,y=o+Math.sin(v)*g,x=v+Math.PI*.5+(1-l)*.55*Math.sin(v*2+n*J);s.beginPath(),s.moveTo(b-Math.cos(x)*10,y-Math.sin(x)*10),s.lineTo(b+Math.cos(x)*10,y+Math.sin(x)*10),s.stroke()}return s.globalAlpha=1,!0}case"gravity_slingshot":{const m=s.createRadialGradient(a,o,8,a,o,i*1.05);m.addColorStop(0,d>.38?"rgba(244,175,92,0.34)":"rgba(116,216,255,0.32)"),m.addColorStop(.5,"rgba(72,118,196,0.10)"),m.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=m,s.beginPath(),s.arc(a,o,i*1.05,0,J),s.fill(),s.strokeStyle=p;for(let y=1;y<=5;y++)s.beginPath(),s.arc(a,o,y/5*i,0,J),s.stroke();s.fillStyle="#fff3d6",s.beginPath(),s.arc(a,o,13,0,J),s.fill();const u=y=>[a-i*1.25+y*i*2.5,o+(n-.5)*i*.85-Math.exp(-Math.pow((y-.5)*3.1,2))*(i*(.88-c*.62))];s.strokeStyle=l>.7?"#8be9c0":h,s.lineWidth=2.4,s.beginPath();for(let y=0;y<=84;y++){const[x,w]=u(y/84);y===0?s.moveTo(x,w):s.lineTo(x,w)}s.stroke();const v=r*.24%1,[g,b]=u(v);return s.fillStyle="#ffffff",s.beginPath(),s.arc(g,b,5,0,J),s.fill(),s.strokeStyle="#8be9c0",s.lineWidth=2.6,s.beginPath(),s.arc(a+i*1.08,o-i*.14,18,0,J),s.stroke(),!0}case"exoplanet_transit":{const m=o-i*.66,u=i*.34,v=s.createRadialGradient(a-8,m-8,4,a,m,u);v.addColorStop(0,"#fff7de"),v.addColorStop(.65,d>.38?"#f2a44c":"#7ec8ff"),v.addColorStop(1,d>.38?"#8c3416":"#1b4a78"),s.fillStyle=v,s.beginPath(),s.arc(a,m,u,0,J),s.fill();const g=.22+n*.34,b=.18+c*.52,y=r*.22%1,x=a+(y-.5)*i*2.1,w=6+c*12;s.fillStyle="#04060d",s.strokeStyle=f,s.lineWidth=1.4,s.beginPath(),s.arc(x,m+4,w,0,J),s.fill(),s.stroke();const k=i*2.6,I=i*.88,P=a-k*.5,T=o+i*.02;s.strokeStyle=p,s.strokeRect(P,T,k,I),s.strokeStyle=h,s.lineWidth=2.2,s.beginPath();for(let S=0;S<=180;S++){const C=S/180,R=(C+r*.04)%g/g,oe=Math.abs(R-.5)<.12?b*Math.cos((R-.5)/.12*Math.PI*.5):0,V=P+C*k,E=T+I*.22+oe*I*.62;S===0?s.moveTo(V,E):s.lineTo(V,E)}return s.stroke(),!0}case"binary_mass_scale":{const m=.35+c*.55,u=a-i*.44*(1-m*.45),v=a+i*.44*(.55+m*.45);for(let y=0;y<5;y++){s.strokeStyle=y===2?f:p,s.lineWidth=y===2?1.5:.9;const x=i*(.28+y*.12),w=i*(.22+y*.11);s.beginPath(),s.ellipse(u,o,x,x*.78,0,0,J),s.stroke(),s.beginPath(),s.ellipse(v,o,w,w*.78,0,0,J),s.stroke()}const g=[[(u+v)*.5,o,"L1"],[a,o-i*.72,"L4"],[a,o+i*.72,"L5"]];s.font="500 9.5px ui-monospace, monospace",g.forEach(([y,x,w])=>{s.strokeStyle="#8be9c0",s.beginPath(),s.arc(y,x,4.5,0,J),s.stroke(),s.fillStyle="#8be9c0",s.fillText(w,y+8,x+3)});const b=(n-c)*.42;return s.save(),s.translate(a,o),s.rotate(b),s.strokeStyle=h,s.lineWidth=3,s.beginPath(),s.moveTo(-i*.95,0),s.lineTo(i*.95,0),s.stroke(),s.fillStyle=h,s.beginPath(),s.arc(-i*(.35+n*.45),0,14+c*10,0,J),s.fill(),s.fillStyle=f,s.beginPath(),s.arc(i*(.35+(1-n)*.45),0,20-c*9,0,J),s.fill(),s.restore(),s.strokeStyle="#fff3d6",s.lineWidth=1.6,s.beginPath(),s.moveTo(a,o+8),s.lineTo(a-16,o+42),s.lineTo(a+16,o+42),s.closePath(),s.stroke(),!0}case"einstein_cross":{const m=a-i*.98;s.strokeStyle=p,s.beginPath(),s.arc(m,o,i*.48,0,J),s.stroke(),s.fillStyle="rgba(244,189,120,0.22)",s.beginPath(),s.arc(m,o,i*.14,0,J),s.fill();const u=[0,.18,.34,.54],v=[0,Math.PI*.5,Math.PI,Math.PI*1.5];return["IMG A · 0.0d","IMG B · +11.4d","IMG C · +18.7d","IMG D · +31.2d"].forEach((b,y)=>{const x=y===0?0:(n-.66)*.4+u[y]*(1-l),w=Math.exp(-Math.pow(((-x-r*.08)*3%1+1)%1-.5,2)*38),k=m+Math.cos(v[y])*i*.38,I=o+Math.sin(v[y])*i*.38;s.fillStyle=y===0?h:f,s.beginPath(),s.arc(k,I,4.5+w*7.5,0,J),s.fill();const P=o-i*.78+y*(i*.52),T=a-i*.28,S=i*1.65;s.strokeStyle=p,s.strokeRect(T,P-20,S,40),s.fillStyle=h,s.font="500 9.5px ui-monospace, monospace",s.fillText(b,T+8,P-6),s.strokeStyle=y===0?h:f,s.lineWidth=1.8,s.beginPath();for(let C=0;C<=90;C++){const R=C/90,oe=R-x-r*.05,V=Math.exp(-Math.pow((oe*3%1+1)%1-.5,2)*48),E=T+R*S,W=P+11-V*22;C===0?s.moveTo(E,W):s.lineTo(E,W)}s.stroke()}),!0}case"pulsar_echo":{s.strokeStyle=p;for(let u=1;u<=4;u++)s.beginPath(),s.arc(a,o,u/4*i,0,J),s.stroke();const m=(r*(1.2+c*1.6)+n*J)%J;for(let u=0;u<28;u++){const v=m-u*.045;s.strokeStyle=d>.38?`rgba(244,189,120,${(1-u/28)*.52})`:`rgba(116,238,210,${(1-u/28)*.56})`,s.lineWidth=2.2,s.beginPath(),s.moveTo(a,o),s.lineTo(a+Math.cos(v)*i,o+Math.sin(v)*i),s.stroke()}return s.fillStyle="#8be9c0",s.beginPath(),s.arc(a+Math.cos(1.1)*i*.78,o+Math.sin(1.1)*i*.78,8.5,0,J),s.fill(),!0}default:return!1}}const Bs=Math.PI*2,Ir={wave_shaper:"CHLADNI NODAL LAW · cos(nπx)cos(mπy) − cos(mπx)cos(nπy) = 0",spectral_prism:"DOPPLER REDSHIFT · 1 + z = λ_obs / λ_emit",michelson_fringe:"INTERFEROMETRIC PATH · ΔL = m · λ / 2",polarization_filter:"MALUS EXTINCTION · I(θ) = I₀ · cos²(θ)",lens_focus:"EINSTEIN RADIUS · θ_E = √(4GM / c² · D_LS / (D_L D_S))",gravity_slingshot:"VIS-VIVA EQUATION · v² = μ (2/r − 1/a)",exoplanet_transit:"TRANSIT DEPTH · ΔF / F ≈ (R_p / R_★)²",binary_mass_scale:"BARYCENTER BALANCE · M₁ r₁ = M₂ r₂",einstein_cross:"REFSDAL TIME DELAY · Δt = (1 + z_L) / c · D_Δt · Δφ",pulsar_echo:"DIPOLE SPIN-DOWN · P · Ṗ = 8π² B² R⁶ / (3 I c³)",constellation_recall:"CELESTIAL ASTROMETRY · cos θ = sin δ₁ sin δ₂ + cos δ₁ cos δ₂ cos Δα",blink_spotter:"PROPER MOTION · μ² = (μα cos δ)² + μδ²",radio_triangulation:"VLBI FRINGE PHASE · Φ = (2π / λ) · B⃗ · ŝ",coronagraph_mask:"LYOT AIRY NULL · I(θ) = I₀ [2 J₁(x) / x]²",exposure_stacker:"PHOTON STACK SNR · SNR_N = √N · SNR₁ (σ-clipped)"};function G0(t,e,s,a,o){t.save();for(let i=0;i<64;i++){const r=(i*197.3+41)%1e3/1e3*e,n=(i*353.7+89)%1e3/1e3*s,c=.25+.55*(.5+.5*Math.sin(a*(.9+i%5*.35)+i*2.1));t.fillStyle=i%3===0?o>.38?`rgba(255, 224, 178, ${c.toFixed(2)})`:`rgba(182, 232, 255, ${c.toFixed(2)})`:`rgba(210, 228, 255, ${(c*.72).toFixed(2)})`;const l=i%7===0?1.7:1.05;t.beginPath(),t.arc(r,n,l,0,Bs),t.fill()}t.restore()}function V0(t,e,s,a,o,i,r,n,c,l,d,h,p){const f=Ir[i]??"ZEISS OPTICAL PLATE";if(t.save(),t.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle="rgba(186, 214, 240, 0.72)",t.fillText(f,24,o-84),t.fillStyle=p>.78?"#8be9c0":d,t.fillText(`CALIBRATION LOCK ${Math.round(p*100)}%`,24,o-68),t.restore(),!c||a<640)return;const m=(r*.5+.5)*a,u=(n*.5+.5)*o,v=74,g=2.05;t.save(),t.beginPath(),t.arc(m,u,v,0,Bs),t.clip();const b=v*2/g*s,y=v*2/g*s,x=Math.max(0,Math.min(e.width-b,m*s-b*.5)),w=Math.max(0,Math.min(e.height-y,u*s-y*.5));t.drawImage(e,x,w,b,y,m-v,u-v,v*2,v*2);const k=t.createRadialGradient(m-v*.28,u-v*.28,6,m,u,v);k.addColorStop(0,"rgba(255, 255, 255, 0.08)"),k.addColorStop(.78,"rgba(130, 210, 255, 0.04)"),k.addColorStop(1,"rgba(142, 226, 255, 0.24)"),t.fillStyle=k,t.fillRect(m-v,u-v,v*2,v*2),t.strokeStyle="rgba(244, 189, 120, 0.45)",t.lineWidth=.85,t.beginPath(),t.moveTo(m-14,u),t.lineTo(m-4,u),t.moveTo(m+4,u),t.lineTo(m+14,u),t.moveTo(m,u-14),t.lineTo(m,u-4),t.moveTo(m,u+4),t.lineTo(m,u+14),t.stroke(),t.restore(),t.save(),t.strokeStyle=d,t.lineWidth=1.8,t.beginPath(),t.arc(m,u,v,0,Bs),t.stroke(),t.strokeStyle=h,t.lineWidth=.8,t.beginPath(),t.arc(m,u,v+6,0,Bs),t.stroke();for(let I=0;I<36;I++){const P=I/36*Bs+l*.14,T=I%9===0?7:3.5;t.strokeStyle=I%9===0?d:"rgba(154, 218, 250, 0.55)",t.beginPath(),t.moveTo(m+Math.cos(P)*(v+1),u+Math.sin(P)*(v+1)),t.lineTo(m+Math.cos(P)*(v+1+T),u+Math.sin(P)*(v+1+T)),t.stroke()}t.restore()}const Pt=Math.PI*2,N0=.86,U0=.72,j0=5,Si=.78,Y0=3.5,ki=["I","II","III","IV","V"],mo=t=>Number.isFinite(t)?Math.max(0,Math.min(1,t)):0;function Fo(t,e,s,a,o){if(!a.active&&!a.failed&&a.burst01<=.01)return;const i=mo((o-.18)/.72),r="#8be9c0",n="#ff7c7c",c=i>.38?"#f4bd78":"#8ee2ff",l=i>.38?"244, 189, 120":"142, 226, 255",d=e*.5,h=s*.49,p=Math.min(e,s)*.34,f=(u,v,g,b,y,x=0,w=Pt)=>{t.strokeStyle=b,t.lineWidth=y,t.beginPath(),t.arc(u,v,g,x,w),t.stroke()},m=(u,v,g,b,y,x,w,k=1.3)=>{t.fillStyle=y,t.fillRect(u,v,g,b),t.strokeStyle=x,t.lineWidth=k,t.strokeRect(u,v,g,b),t.fillStyle=x,t.fillText(w,u+g*.5,v+b*.65)};if(t.save(),t.textAlign="center",a.mode==="drift_pursuit"&&a.active){const u=p*.94,v=Math.PI*.78,g=Math.PI*1.44;t.lineCap="round",f(d,h,u,`rgba(${l}, 0.22)`,5,v,v+g),f(d,h,u,a.lastLock01>=.72?r:a.lastLock01<.54?n:c,5.5,v,v+g*a.progress01),t.font="600 10.5px ui-monospace, monospace",t.fillStyle=c,t.fillText(`STABILITY ${Math.round(a.progress01*100)}% · GRADE ${a.grade}`,d,h+u+18);const b=e-84,y=s-144,x=34,w=Math.atan2(a.driftVy,a.driftVx),k=8+a.driftSpeed01*(x-11),I=b+Math.cos(w)*k,P=y+Math.sin(w)*k;t.fillStyle="rgba(4, 9, 17, 0.72)",t.beginPath(),t.arc(b,y,x,0,Pt),t.fill(),f(b,y,x,`rgba(${l}, 0.45)`,1.2),t.strokeStyle=`rgba(${l}, 0.22)`,t.lineWidth=.8,t.beginPath(),t.moveTo(b-x+6,y),t.lineTo(b+x-6,y),t.moveTo(b,y-x+6),t.lineTo(b,y+x-6),t.stroke(),t.strokeStyle=r,t.lineWidth=2,t.beginPath(),t.moveTo(b,y),t.lineTo(I,P),t.stroke(),t.fillStyle=r,t.beginPath(),t.arc(I,P,3,0,Pt),t.fill(),t.fillStyle=`rgba(${l}, 0.85)`,t.font="600 9px ui-monospace, monospace",t.fillText(`DRIFT ${Math.round(a.driftSpeed01*100)}%`,b,y+x+13)}else if(a.mode==="pulse_rhythm"&&a.active){const u=p*.56,v=a.pulseWindowOpen&&a.lastLock01>=U0;if(f(d,h,u,v?"rgba(139, 233, 192, 0.22)":`rgba(${l}, 0.14)`,p*.16),f(d,h,u,v?r:c,v?2.4:1.4),!a.completed){const b=Math.max(8,p*(1.38-a.pulsePhase01*.94));f(d,h,b,a.pulseWindowOpen?r:`rgba(${l}, ${(.35+a.pulsePhase01*.6).toFixed(2)})`,a.pulseWindowOpen?3.2:2)}t.font="700 11px ui-monospace, monospace",t.fillStyle=a.combo>=3?r:c;const g=Math.round(a.progress01*4);t.fillText(`SYZYGY ${g}/4 · ×${Math.max(1,a.combo)} · ${a.score} PTS`,d,h-u-22);for(let b=0;b<4;b++)t.fillStyle=b<g?r:`rgba(${l}, 0.25)`,t.beginPath(),t.arc(d+(b-1.5)*14,h-u-11,3.2,0,Pt),t.fill();a.pulseWindowOpen&&m(d-84,h+u+14,168,24,v?"rgba(12, 34, 28, 0.88)":"rgba(28, 18, 10, 0.84)",v?r:c,v?"PRESS SPACE · CAPTURE":"ALIGN ≥72% · WINDOW OPEN",1.4)}else if(a.mode==="three_pass"&&a.active)f(d,h,p*.86,`rgba(${l}, 0.2)`,3),f(d,h,p*.86,a.lastLock01>=N0?r:c,3.5,-Math.PI*.5,-Math.PI*.5+Pt*a.progress01),t.font="600 10.5px ui-monospace, monospace",t.fillStyle=c,t.fillText(a.completed?`3-PASS LOCKED · GRADE ${a.grade}`:`PASS ${a.passIndex}/${a.passCount} · ${Math.round(a.progress01*100)}%`,d,h+p*.86+18);else if(a.mode==="harmonic_cascade"&&a.active){const u=p*.84,v=a.harmonicLocked,g=a.passIndex-1;f(d,h,u,`rgba(${l}, 0.16)`,2.5),f(d,h,u,a.lastLock01>=Si?r:c,3.6,-Math.PI*.5,-Math.PI*.5+Pt*a.progress01);const b=h-u-22;t.font="700 10px ui-monospace, monospace";for(let P=0;P<j0;P++){const T=d+(P-2)*34,S=P<v,C=P===g&&!a.completed;t.fillStyle=S?"rgba(139, 233, 192, 0.26)":C?`rgba(${l}, 0.2)`:"rgba(6, 12, 22, 0.65)",t.beginPath(),t.arc(T,b,11,0,Pt),t.fill(),f(T,b,11,S?r:C?c:`rgba(${l}, 0.3)`,C?2:1.1),C&&a.progress01>.01&&f(T,b,13.5,r,1.8,-Math.PI*.5,-Math.PI*.5+Pt*a.progress01),t.fillStyle=S?r:C?"#fff7e8":`rgba(${l}, 0.55)`,t.fillText(ki[P],T,b+3.5)}const y=Math.min(e*.52,p*2.1),x=d-y*.5,w=h+u+18,k=Math.max(1,a.passIndex),I=4+a.lastLock01*13;for(let P=0;P<2;P++){t.strokeStyle=P===0?a.lastLock01>=Si?r:c:`rgba(${l}, 0.36)`,t.lineWidth=P===0?1.9:1.1,t.beginPath();for(let T=0;T<=56;T++){const S=T/56,C=Math.sin(S*Math.PI*(k+P)+a.harmonicPhase*(P===0?1:-.7))*I*Math.sin(S*Math.PI)*(P===0?1:.65);T===0?t.moveTo(x+S*y,w+C):t.lineTo(x+S*y,w+C)}t.stroke()}t.font="700 10.5px ui-monospace, monospace",t.fillStyle=a.completed?r:c,t.fillText(a.completed?`HARMONIC CASCADE · ×${a.combo} · ${a.score} PTS · GRADE ${a.grade}`:`OVERTONE ${ki[g]} · ×${Math.max(1,a.combo)} · ${a.score} PTS`,d,w+24)}else if(a.mode==="anomaly_bleed_rush"&&(a.active||a.failed)){const u=p*.88,v=a.suppressSec>0,g=a.timeLeftSec<6&&!a.completed;f(d,h,u,`rgba(${l}, 0.18)`,3.5),f(d,h,u,v?r:a.bleed01>.6?n:c,4.5,-Math.PI*.5,-Math.PI*.5+Pt*a.progress01),!v&&a.bleed01>.25&&!a.completed&&(t.setLineDash([7,9]),f(d,h,u+7,`rgba(255, 118, 146, ${(a.bleed01*.72).toFixed(2)})`,1.8,a.bleed01*4,a.bleed01*4+Math.PI*1.45),t.setLineDash([])),t.font="700 12px ui-monospace, monospace",t.fillStyle=a.completed?r:g||a.failed?n:c,t.fillText(a.completed?`BLEED CONTAINED · GRADE ${a.grade} · ${a.score} PTS`:`SHIFT-5 SURGE · T-${a.timeLeftSec.toFixed(1)}s · ${Math.round(a.progress01*100)}%`,d,h-u-16);const b=Math.min(220,e*.44),y=8,x=d-b*.5,w=h+u+10;t.fillStyle="rgba(8, 12, 22, 0.82)",t.fillRect(x,w,b,y),t.fillStyle=v?r:a.bleed01>.55?n:c,t.fillRect(x,w,b*mo(v?a.suppressSec/Y0:a.bleed01),y),t.strokeStyle=`rgba(${l}, 0.45)`,t.lineWidth=1,t.strokeRect(x,w,b,y),t.font="600 9.5px ui-monospace, monospace",t.fillStyle=v?r:`rgba(${l}, 0.9)`,t.fillText(v?`BLEED SUPPRESSED · ${a.suppressSec.toFixed(1)}s`:`MEMORY-DREAM BLEED ${Math.round(a.bleed01*100)}%`,d,w+20);const k=a.counterReady;m(d-108,w+27,216,22,a.failed?"rgba(42, 12, 16, 0.9)":k?"rgba(12, 34, 28, 0.88)":v?"rgba(14, 30, 42, 0.86)":"rgba(12, 16, 26, 0.78)",a.failed?n:k?r:v?"#8ee2ff":`rgba(${l}, 0.55)`,a.failed?"BLEED OVERFLOW · REPLAY TO RETRY":k?"[SPACE] ZEISS COUNTER-PULSE · READY":v?`COUNTER-PULSE ACTIVE · ${a.suppressSec.toFixed(1)}s`:"COUNTER-PULSE RECHARGING…",k?1.5:1)}if(a.burst01>.01){const u=p*(.58+(1-a.burst01)*.82);f(d,h,u,`rgba(${l}, ${(a.burst01*.92).toFixed(2)})`,1.5+a.burst01*3.5),f(d,h,u*.9,`rgba(255, 240, 210, ${(a.burst01*.55).toFixed(2)})`,1)}t.restore()}const fa=[{id:"obsidian",label:"Obsidian Darkroom",bg0:"#101522",bg1:"#03050a",grid:"rgba(160, 200, 235, 0.08)",accent:"#f4bd78",second:"#78e6c8"},{id:"palomar",label:"Palomar Prussian",bg0:"#0a2042",bg1:"#030a18",grid:"rgba(130, 212, 255, 0.12)",accent:"#9ae2ff",second:"#e8f6ff"},{id:"parchment",label:"Bronze Folio",bg0:"#1d140c",bg1:"#090604",grid:"rgba(244, 189, 120, 0.11)",accent:"#ffcb80",second:"#e08e52"},{id:"solaris",label:"Solaris Opal",bg0:"#0b1c24",bg1:"#04090f",grid:"rgba(114, 238, 212, 0.11)",accent:"#62f0d4",second:"#e298ff"},{id:"chiaroscuro",label:"Candle Chiaroscuro",bg0:"#1b1116",bg1:"#050307",grid:"rgba(242, 178, 108, 0.09)",accent:"#f6b96d",second:"#d7849c"},{id:"sophon_cyan",label:"Unfolded Circuit",bg0:"#06182c",bg1:"#020710",grid:"rgba(72, 224, 255, 0.14)",accent:"#4ce8ff",second:"#f4c474"}];class X0{constructor(e,s,a){this.host=e,this.onLockChange=s,this.onDialDrag=a,this.canvas=document.createElement("canvas"),Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block",cursor:"crosshair"}),this.ctx=this.canvas.getContext("2d"),this.host.appendChild(this.canvas),this.themeBtn=document.createElement("button"),this.themeBtn.type="button",this.themeBtn.className="mgs-choice-btn",this.themeBtn.style.cssText="position:absolute;right:22px;top:94px;z-index:5;font-size:10px;padding:4px 8px",this.themeBtn.textContent=`🎨 Plate: ${fa[0].label}`,this.themeBtn.title="Cycle 6 archival 2D illustration paper/ink themes",this.themeBtn.onclick=()=>{this.themeIdx=(this.themeIdx+1)%fa.length,this.themeBtn.textContent=`🎨 Plate: ${fa[this.themeIdx].label}`},this.host.appendChild(this.themeBtn),this.onResizeBound=()=>this.resize(),this.onDownBound=o=>{const i=this.canvas.getBoundingClientRect();i.width<=0||i.height<=0||(this.dragging=!0,this.lastDragX=o.clientX,this.lastDragY=o.clientY,this.rippleX=(o.clientX-i.left)/i.width,this.rippleY=(o.clientY-i.top)/i.height,this.rippleAge=0,this.canvas.setPointerCapture?.(o.pointerId))},this.onPointerBound=o=>{const i=this.canvas.getBoundingClientRect();if(!(i.width<=0||i.height<=0)&&(this.pointerInside=!0,this.pointerX=(o.clientX-i.left)/i.width*2-1,this.pointerY=(o.clientY-i.top)/i.height*2-1,this.dragging&&this.onDialDrag)){const r=o.clientX-this.lastDragX,n=o.clientY-this.lastDragY;this.lastDragX=o.clientX,this.lastDragY=o.clientY,this.onDialDrag(r*.0026,-n*.0026)}},this.onUpBound=()=>{this.dragging=!1},this.onLeaveBound=()=>{this.pointerInside=!1,this.dragging=!1},this.canvas.addEventListener("pointerdown",this.onDownBound),this.canvas.addEventListener("pointermove",this.onPointerBound),window.addEventListener("pointerup",this.onUpBound),this.canvas.addEventListener("pointerleave",this.onLeaveBound),window.addEventListener("resize",this.onResizeBound),this.resize()}canvas;ctx;minigameId="wave_shaper";tune01=.35;tuneB01=.55;warmth01=.85;gameplaySnap=null;pointerX=0;pointerY=0;pointerInside=!1;dragging=!1;lastDragX=0;lastDragY=0;rippleX=.5;rippleY=.5;rippleAge=1;themeIdx=0;themeBtn;elapsed=0;lastMs=0;rafId=0;active=!1;disposed=!1;onLockChange;onDialDrag;onResizeBound;onDownBound;onPointerBound;onUpBound;onLeaveBound;setInstrument(e){this.minigameId=e}setParams(e,s,a){this.tune01=e,this.tuneB01=s,this.warmth01=a}setGameplaySnapshot(e){this.gameplaySnap=e}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const e=Math.max(1,this.host.clientWidth||1280),s=Math.max(1,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(e*a),this.canvas.height=Math.round(s*a)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.06,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=s;const a=Math.min(window.devicePixelRatio||1,2),o=this.canvas.width/a,i=this.canvas.height/a,r=this.ctx;r.setTransform(a,0,0,a,0,0);const n=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),c=fa[this.themeIdx],l=this.themeIdx===0?n>.38?"#f4bd78":"#8ee2ff":c.accent,d=n>.38?"rgba(244, 189, 120, 0.28)":"rgba(142, 226, 255, 0.28)",h=this.themeIdx===0?n>.38?"#78e6c8":"#b2a8ff":c.second,p=r.createRadialGradient(o*.5,i*.5,20,o*.5,i*.5,Math.max(o,i)*.65);p.addColorStop(0,this.themeIdx===0?n>.38?"#101522":"#091322":c.bg0),p.addColorStop(1,c.bg1),r.fillStyle=p,r.fillRect(0,0,o,i),G0(r,o,i,this.elapsed,n),r.strokeStyle=c.grid,r.lineWidth=1;for(let b=80;b<o;b+=80)r.beginPath(),r.moveTo(b,0),r.lineTo(b,i),r.stroke();for(let b=80;b<i;b+=80)r.beginPath(),r.moveTo(0,b),r.lineTo(o,b),r.stroke();this.rippleAge<1&&(this.rippleAge=Math.min(1,this.rippleAge+s*2.4));const f=o*.5,m=i*.5,u=Math.min(o,i)*.33,v=Math.max(0,1-Math.hypot(this.tune01-.66,this.tuneB01-.52)*1.9),g={c:r,cx:f,cy:m,R:u,t:this.elapsed,u:this.tune01,v:this.tuneB01,lock:v,warm:n,accent:l,accentSoft:d,second:h,pointerX:this.pointerX,pointerY:this.pointerY};r.save(),H0(this.minigameId,g)||W0(this.minigameId,g),r.restore(),V0(r,this.canvas,a,o,i,this.minigameId,this.pointerX,this.pointerY,this.pointerInside&&!this.dragging,this.elapsed,l,h,v),this.rippleAge<1&&(r.save(),r.strokeStyle=l,r.globalAlpha=(1-this.rippleAge)*.72,r.lineWidth=1.6,r.beginPath(),r.arc(this.rippleX*o,this.rippleY*i,10+this.rippleAge*44,0,Math.PI*2),r.stroke(),r.restore()),this.gameplaySnap&&Fo(r,o,i,this.gameplaySnap,this.warmth01),this.onLockChange?.(v)};dispose(){this.disposed=!0,this.setActive(!1),this.canvas.removeEventListener("pointerdown",this.onDownBound),this.canvas.removeEventListener("pointermove",this.onPointerBound),window.removeEventListener("pointerup",this.onUpBound),this.canvas.removeEventListener("pointerleave",this.onLeaveBound),window.removeEventListener("resize",this.onResizeBound),this.themeBtn.remove(),this.canvas.remove()}}const{attach:Hs,additive:Mi,casting:Z0,ring:Gs,vernier:K0}=Js,{PI:wt,sin:Ms,cos:aa,exp:Cr}=Math,Ne=wt/2,Ue=(t,e=0,s=0,a=0)=>Hs(t,new O,e,s,a),Pi=`
  uniform float A,B,T,L,C;
  varying vec2 st;
  varying vec3 P,N,V;
  const float pi=3.14159265;
  vec3 hue(){return mix(vec3(1.,.51,.135),vec3(.13,.64,1.),C);}
  vec3 spectrum(float x){return .54+.46*cos(6.283*(vec3(.0,.68,.34)+x));}
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
`;function va(){const t=new O,e=jo(),s=[],a={A:{value:0},B:{value:0},T:{value:0},L:{value:0},C:{value:0}};function o(v,g="",b=!1){return new $e({...b?{toneMapped:!1}:Mi,side:ht,forceSinglePass:!0,uniforms:a,vertexShader:`${Pi} void main(){
        st=uv; P=position; N=normalMatrix*normal;
        float x=uv.x,y=uv.y,d=2.*y-1.;
        ${g}
        vec4 mv=modelViewMatrix*vec4(P,1.); V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${Pi}
        float rule(float w){
          float dx=max(.0001,fwidth(w));
          return (1.-smoothstep(.07,1.,abs(fract(w+.5)-.5)/dx))*(1.-smoothstep(.38,.85,dx));
        }
        void main(){
        vec3 h=hue(),n=unit(N),v=unit(V);
        float x=st.x,y=st.y,d=2.*y-1.,rim=1.-min(1.,abs(dot(n,v)));
        ${v}
      }`})}function i(v,g,b){return Hs(v,new N(g,b))}function r(v,g,b,y,x,w=!1){const k=i(v,new H(1,1,g,b),o(x,y,w));return k.frustumCulled=!1,k}function n(v){return o(`vec3 r=reflect(-v,n);
      float bands=pow(abs(dot(unit(vec3(P.xy,0.)),vec3(.85,.526,0.))),9.);
      float key=line(r.y-.54+.31*r.x,8.)+.77*line(r.x+.79,17.);
      float grain=.92+.08*sin(521.*length(P.xy)+17.*P.z);
      vec3 alloy=mix(vec3(.94,.59,.26),vec3(.62,.78,.97),C);
      vec3 base=${v?"vec3(.09,.13,.18)":"alloy"};
      gl_FragColor=vec4(grain*(base*(.19+.23*(1.-rim)+.89*bands+key)+.44*key*key+.21*rim*rim*alloy),1.);`,"",!0)}const c=n(!1),l=n(!0),d=o(`vec3 r=reflect(-v,n),q=refract(-v,faceforward(n,-v,n),.656);
    float shine=line(r.y+.35*r.x-.47,19.)+.64*line(r.x+.66,26.);
    float path=q.x+.3*q.y+.22*P.x+.12*P.y;
    vec3 film=mix(mix(h,vec3(.29,.64,1.),.54),spectrum(.54+path*.26),.28);
    gl_FragColor=vec4(film*(.053+.61*rim*rim+.27*line(path+.24,18.))+.57*shine,1.);`);function h(v,g,b=120){const y=Ue(v);Z0(y,l,12,g,g+.18,.105,.027,.012,0,!1),Gs(y,g,.026,c),Gs(y,g+.18,.018,c),s.push(K0(y,g+.155,b,.125,.071).material.color);for(const w of[-.066,.066])Gs(y,g+.02,.012,c).position.z=w;const x=new We(.024,10,8);for(let w=0;w<12;w++){const k=(w+.5)*wt/6;i(y,x,c).position.set((g+.095)*aa(k),(g+.095)*Ms(k),-.06)}return y}function p(v,g,b,y,x="1.",w="h"){const k=new Re().setAttribute("position",new qe(Array.from({length:g},(P,T)=>b(T)).flat(),3)),I=o(`vec2 q=gl_PointCoord-.5; float r=length(q);
      float spike=(line(q.x,95.)+line(abs(q.y)-.577*abs(q.x),110.))*exp(-r*9.);
      gl_FragColor=vec4(${w},(${x})*(1.-smoothstep(.38,.5,r))*(exp(-r*r*760.)+spike+.27*exp(-r*10.)));`,`gl_PointSize=max(1.,${y.toFixed(2)}/max(.01,-(modelViewMatrix*vec4(P,1.)).z));`);return Hs(v,new Ce(k,I))}const f=(v,g,b="1.")=>p(v,1,()=>[0,0,0],g,b,"mix(h,vec3(1.),.32)");function m(v,g,b,y){const x=[];for(let k=0;k<=b;k++){const I=g*(k/b-.5);x.push(I,0,0,I,y*(k%10===0?1:k%5===0?.62:.32),0)}const w=new qt({...Mi,opacity:.8});return s.push(w.color),Hs(v,new as(new Re().setAttribute("position",new qe(x,3)),w))}function u(v,g,b=11,y=[.68,.42],x=(w,k)=>Cr(-17*(w*w+k*k))){const w=new L(16764040),k=new L(9168127);return{root:t,cameraPos:[0,0,b],cameraLookAt:[0,0,0],fov:34,tuneLabel:v[0],tuneBLabel:v[1],update({tune01:I,tuneB01:P,warmth01:T,t:S,reducedMotion:C,pointerX:R,pointerY:oe}){const V=a.A.value=I-y[0],E=a.B.value=P-y[1],W=a.L.value=x(V,E);return a.C.value=ie.smoothstep(.9-T,0,.68),s.forEach(U=>U.lerpColors(w,k,a.C.value)),t.rotation.set(oe*.07,R*.1,0),g(V,E,a.T.value=C?0:S,W),W},dispose(){const I=new Set([c,l,d]);t.traverse(P=>{(P instanceof N||P instanceof ks||P instanceof Ce)&&(I.add(P.geometry),I.add(P.material))}),I.forEach(P=>P.dispose()),s.length=0,t.clear()}}}return p(t,1600,()=>[e()*24-12,e()*16-8,-4-e()*6],72,".52"),{root:t,rand:e,shader:o,mesh:i,sheet:r,brass:c,black:l,glass:d,dial:h,dust:p,star:f,ruled:m,finish:u}}const _i=`float f=1.7*line(d,39.)+.42*line(d,3.)+.31*line(abs(d)-.73,87.);
  gl_FragColor=vec4(h+.38*L,f*(1.+.38*sq(cos(16.*x-2.*T))));`;function Q0({root:t,sheet:e,dial:s,finish:a}){const o=Ue(t,0,-.62);o.rotation.x=.44,s(o,3.78,300).rotation.x=-Ne,e(o,320,1,`float q=2.*pi*x;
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
       gl_FragColor=vec4(tone*fade*(.052+.21*sq(edge)+(.97+.41*L)*ridge+.12*wire+.36*line(fract(y*30.+.5)-.5,9.)),1.);`}`,!i);return a(["Peak spacing","Sharpness"],(i,r,n)=>{o.rotation.y=-.25+.09*Ms(n*.23)})}function J0({root:t,mesh:e,shader:s,dial:a,dust:o,rand:i,star:r,finish:n}){const c=Ue(t),l=a(t,3.03,360);l.rotation.set(1.13,.13,-.3),r(c,2170);for(const[d,h]of[.414,-.016,.105].entries()){const p=1.03+d*.51;e(c,new Ie(p,.46,56,240),s(`
      float q=x*2.*pi,f=y*2.*pi;
      float w=sin(21.*q+sin(7.*f+q*11.))+.55*cos(43.*q-7.*f);
      float gas=.5+.5*sin(9.*f+4.*w+sin(39.*q+3.*w));
      float veins=.5+.5*cos(q*187.+w*8.+sin(13.*f));
      float gain=1.+A*${d-1}.0;
      vec3 ion=spectrum(${h}-B*.146);
      gl_FragColor=vec4(mix(ion,h,.43),gain*(.028+.22*rim*rim+.16*sq(gas))*(.36+.54*veins+.23*L));`,`float q=2.*pi*x,f=2.*pi*y;
      P+=normal*(.083*sin(q*13.+f*4.)+.042*sin(q*38.-f*7.)+.023*cos(q*103.+f*3.));
      P.z+=.23*sin(5.*q)+.14*cos(3.*q+f); P.xy*=1.+.12*A*${d-1}.0;`)),o(c,2800,f=>{const m=Math.floor(f/26)*2.4+i()*.028,u=p+.22+i()**3*.61;return[aa(m)*u,Ms(m)*u,i()*.64-.32]},99,".26+.14*L",`spectrum(${h}-B*.146)`)}return n(["Element mix","Redshift z"],(d,h,p)=>{c.rotation.set(.52+.24*d,.31+.27*h,p*.052),l.rotation.z=.19*p+2*h},10)}function ed({root:t,sheet:e,ruled:s,dial:a,finish:o}){const i=Ue(t);i.rotation.set(-.21,-.19,.09);for(const r of[-1,1]){const n=a(i,1.22);n.rotation.y=-Ne,n.position.x=r*4.12,e(i,300,6,`float f=15.*x+T*.38+pi*B,r=${r}.0*(1.+d*.21+.21*A);
      P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,`float bars=step(.16,fract(83.*x))*step(.15,fract(31.*x));
      gl_FragColor=vec4(mix(spectrum(.74-.74*x+.1*B),h,.34),.41*bars+.9*line(abs(d)-.91,28.)+.21+.31*rule(6.*d));`)}e(i,280,18,`float f=15.*x+T*.38+pi*B,r=d*(1.+.21*A);
    P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,"gl_FragColor=vec4(mix(h,spectrum(.74-.74*x+.1*B),.41),.046+.24*rule(94.*x)+.18*rule(11.*y)+.42*line(d,18.));"),s(i,8.24,200,.23).position.y=-1.78;for(const r of[!1,!0])for(const n of[.096,.148,.233,.249,.393,.485,.502,.654,.715,.84,.858,.912])e(i,1,1,`float u=${n}${r?"":"+.119*B+.072*A*sin(23.*"+n+")"};
        float f=u*15.+T*.38${r?"":"+pi*B"},r=(2.*x-1.)*${r?"1.":"(1.+.21*A)"};
        P=vec3(8.24*u-4.12+.071*d,r*cos(f),r*sin(f));`,r?"gl_FragColor=vec4(h,(1.-L)*step(.45,fract(x*17.))*line(d,4.));":`gl_FragColor=vec4(mix(spectrum(.74-.74*${n}),vec3(1.),.24+.54*L),(1.6+A*cos(23.*${n}))*line(d,5.));`);return o(["Line strength","Doppler shift"],()=>{})}function td({root:t,mesh:e,glass:s,brass:a,black:o,shader:i,dial:r,ruled:n,sheet:c,star:l,finish:d}){const h=Ue(t,0,.13);h.rotation.set(-.81,.02,-.68),e(h,new j(3.92,3.84,.22,128).rotateX(Ne),i(`
    vec2 grid=fract(P.xy*3.6+.5)-.5;
    float r=length(grid);
    gl_FragColor=vec4(vec3(.05,.074,.098)*smoothstep(.056,.114,r)+h*(.06*line(r-.11,42.)+.095*line(length(P.xy)-3.79,18.)),1.);`,"",!0)).position.z=-.63,r(h,3.9,300).position.z=-.55;const p=[0,Ne].map(v=>{const g=Ue(h);g.rotation.z=v;for(const w of[-1,1]){const k=e(g,new j(.053,.053,3.46,20),a);k.rotation.z=Ne,k.position.set(1.86,w*.26,-.4)}n(g,3,80,.16).position.set(1.91,.39,-.48);const b=Ue(g),y=r(b,.42,60);y.rotation.y=-Ne,e(y,new j(.416,.416,.19,64).rotateX(Ne),a).position.z=-.1,e(b,new j(.51,.51,.19,36).rotateX(Ne),o).position.z=-.365,l(b,820).position.x=-.06;const x=Ue(g);return e(x,new j(.018,.018,1,12).rotateZ(Ne).translate(.5,0,0),i("gl_FragColor=vec4(h+vec3(.4),1.);")),c(x,1,1,"P=vec3(x,d*.18,0.);",_i),{cart:b,laser:x}}),f=new Q(.83,.83,.83);e(h,f,s),e(h,new H(1.16,.83).rotateX(Ne).rotateZ(wt/4),i(`
    gl_FragColor=vec4(mix(h,spectrum(.41+.23*x),.63),.19+.41*rule(x*21.)+.51*line(d,6.));`)),l(h,1470),Hs(h,new as(new bn(f),new qt({color:12839935})));const m=r(h,.19,40);m.position.x=-2.31,m.rotation.y=Ne;const u=r(h,.94);u.position.y=-2.31,u.rotation.x=.55,e(u,new Qe(.94,90),i(`
    float r=length(P.xy), phase=r*r*69.+(A-B)*31.;
    float airy=1./(1.+(9.+23.*L)*sq(sin(.5*phase)));
    gl_FragColor=vec4(vec3(.016,.03,.051)+h*(.09+.31*sq(cos(.5*phase))+airy*(.84+.81*L))+.31*airy,1.);`,"",!0));for(const v of[wt,-Ne]){const g=Ue(h);g.rotation.z=v,c(g,1,1,"P=vec3(2.31*x,d*.13,0.);",_i),l(g,990).position.x=2.31}return d(["Mirror X","Mirror Y"],(v,g)=>{p.forEach(({cart:b,laser:y},x)=>{b.position.x=y.scale.x=2.38+1.65*(x?g:v)})},12,[.5,.5],(v,g)=>Cr(-27*(v-g)**2))}function sd({root:t,sheet:e,dial:s,mesh:a,brass:o,star:i,finish:r}){const n=Ue(t,0,.28);n.rotation.x=-.99,s(n,3.78,360),Gs(n,3.68,.067,o);const c=[-1,1].map(l=>{const d=Ue(n,2.98*l);return a(d,new j(.13,.045,.55,24).rotateX(Ne),o).position.z=.29,Gs(d,.245,.031,o),i(d,1290),d});return e(n,256,150,`
    vec2 p=3.78*y*vec2(cos(2.*pi*x),sin(2.*pi*x));
    float l=length(p+vec2(2.98,0.)),r=length(p-vec2(2.98,0.));
    float z=sin(l*(14.+A*6.)-T*3.+A*5.)+sin(r*(14.+B*6.)-T*3.+B*5.);
    P=vec3(p,mix(.07*z,.11*cos(y*57.),L));`,`vec3 slope=unit(cross(dFdx(V),dFdy(V))), ray=reflect(-v,slope);
    float caustic=line(ray.x+.31*ray.y,8.)+.7*line(ray.y-.27,14.);
    float ridge=line(P.z-.108,110.)+.32*line(P.z+.109,106.);
    float fringe=rule(9.*y+.37*(A-B)+.46*P.z);
    vec3 sky=mix(vec3(.026,.046,.071),vec3(.18,.28,.37),sq(ray.z));
    gl_FragColor=vec4(sky+h*(caustic*.46+.23*fringe+ridge*(.2+.67*L))+.31*sq(caustic),1.);`,!0),r(["Left drive","Right drive"],(l,d,h,p)=>{c.forEach((f,m)=>{f.position.z=.07+.066*(1-p)*Ms(h*3-(m?d:l)*5)})},11,[.5,.5])}function Tr({dust:t,rand:e},s){for(const[a,o]of[[1080,98],[69,320],[12,1510]])t(s,a,()=>{const i=e()**.67,r=e()*2*wt;return[i*3.8*aa(r),i*2.15*Ms(r),e()-.5]},o,".015+1.55*L*L","mix(vec3(1.,.72,.31),vec3(.77,.91,1.),.3+.3*sin(P.x*42.))")}function ad(t){const{root:e,sheet:s,mesh:a,glass:o,dial:i,brass:r,finish:n}=t,c=Ue(e);c.rotation.set(.16,-.43,-.13),Tr(t,Ue(e,0,0,-1.88));const l=[-1,1].map(d=>{const h=i(c,1.77,180);return h.position.x=d*3.04,a(h,new j(1.74,1.74,.41,12).rotateX(Ne),o),a(h,new j(.028,.028,3.54,12),r).position.z=.21,s(h,1,1,"P=vec3(3.5*x-1.75,1.75*d,.23);",`float r=length(P.xy);
       float split=rule(x*26.)+.6*rule(26.*x+.48+.83*y);
       gl_FragColor=vec4(mix(h,spectrum(.4*x+.37),.39),step(r,1.69)*(.31*split+.42*line(r-1.57,41.)));`),h});for(const d of[0,1,2])s(c,280,12,`
    float inputAngle=pi*(A+.25), outputAngle=pi*(B+.75), turn=outputAngle-inputAngle;
    float theta=${d===2?"outputAngle":"inputAngle"}+${d===1?"pi*.5":"0."};
    float u=${d===2?"1.+x*.25":"x"}, gain=${d===2?"cos(turn)":d?".49":"1."};
    float w=1.24*gain*sin(23.*u-2.*T+${d===1?"1.46":"0."})+.36*d;
    P=vec3(u*6.08-3.04,w*cos(theta),-w*sin(theta));
    P.y+=${d===1?".42":"-.11"}*sin(pi*x);`,`float flux=${d===2?"sq(cos(pi*(A-B-.5)))":"1."};
   gl_FragColor=vec4(${d===1?"vec3(.38,.63,1.)":"h+.14"},flux*(1.6*line(d,18.)+.31*line(d,2.)+.24*rule(y*6.)));`);return n(["Polarizer","Analyzer"],(d,h)=>{l.forEach((p,f)=>p.rotation.set(0,-Ne,wt*(f?h+.75:d+.25),"YXZ"))},11,[.25,.75],(d,h)=>aa(wt*(d-h))**2)}function od(t){const{root:e,rand:s,sheet:a,dial:o,dust:i,finish:r}=t,n=Ue(e);n.rotation.z=.24,Tr(t,Ue(e,0,0,-1.1));const c=o(e,3.46,240);c.rotation.x=-.83,a(c,1,1,"P=vec3(6.88*x-3.44,3.44*d,0.);",`float r=length(P.xy);
     gl_FragColor=vec4(h,step(r,3.42)*(.1*rule(56.*x)+.54*line(r-3.31,55.)+.26*line(P.x,58.)));`);for(const l of[-1,1])t.star(c,1250).position.x=l*3.4;a(n,1,1,"P=vec3(10.*x-5.,3.2*d,-1.7);",`vec2 p=P.xy;
      float plume=exp(-sq(p.x+.6-.32*sin(3.*p.y))*2.)*(1.-smoothstep(.2,1.3,p.y));
      float halo=exp(-.27*sq(p.x)-.62*sq(p.y-.52));
      vec3 sky=mix(vec3(.99,.31,.095),vec3(.11,.46,.91),C);
      gl_FragColor=vec4(sky,(1.-L)*halo*(.86-.75*plume));`);for(let l=0;l<26;l++){const d=(l-12.5)*.153,h=s().toFixed(3);a(n,152,8,`float f=${h},q=9.*x-4.5;
      float curl=sin(1.45*q+f+.23*T)+.31*sin(3.6*q+3.*f+.37*T);
      float bend=exp(-sq(q+.75))*1.17-.61*exp(-sq(q-.47)*3.);
      P=vec3(q+.27*curl,${d.toFixed(3)}+.32*curl+.74*bend+.29*d,(f-.5)*1.4+.37*cos(q+f+d));`,`float hair=sq(sin(37.*y+3.*sin(18.*x)+.5*sin(79.*x)));
      float alpha=sq(cos(pi*(A-B+.5)));
      vec3 tint=mix(h,vec3(.33,.51,.89),${h});
      gl_FragColor=vec4(tint,alpha*sin(pi*x)*(.16*hair+.96*line(d,42.)+.19*line(d,3.))); `)}return i(n,3800,()=>{const l=s()*9-4.5;return[l,.48*Ms(l*1.4)+(s()-.5)*3.87,s()]},93,".81*(1.-L)"),r(["Filter angle","Field axis"],(l,d)=>{n.rotation.z=.24+wt*d,c.rotation.z=wt*l},11,[.5,.5],(l,d)=>aa(wt*(l-d))**2)}function id(t,e){const s=e==="b";switch(t){case"wave_shaper":return e==="c"?Q0(va()):null;case"spectral_prism":return(s?J0:ed)(va());case"michelson_fringe":return(s?td:sd)(va());case"polarization_filter":return(s?ad:od)(va());default:return null}}const{additive:Ii,attach:qo,casting:Ar,ring:zt}=Js,{PI:Je,sin:vt,cos:Zo,exp:rd}=Math,Va=Je*2,ye=(t,e=0,s=0,a=0)=>qo(t,new O,e,s,a),ga=`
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
  }`,nd=`
  float ruling(float x){
    float w=max(.0001,fwidth(x));
    return (1.-smoothstep(.15,.94,abs(fract(x+.5)-.5)/w))*(1.-smoothstep(.32,.84,w));
  }
  float spiral(vec2 q){
    float r=length(q),u=atan(q.y,q.x+.00001)+3.6*log(.19+r);
    float dust=cloud(vec3(q*9.,2.));
    float lanes=exp(-sq(3.2*sin(u+.74*dust)))*smoothstep(.24,.74,dust);
    return (1.-smoothstep(.55,1.,r))*(1.9*exp(-r*11.)+.16*dust+lanes+.9*exp(-sq(r*29.)));
  }`;function ld(){const t=new O,e=jo(),s={time:{value:0},cold:{value:0},a:{value:0},b:{value:0},lock:{value:0}};function a(u,v=!1,g="",b=!1){return new $e({...v?{}:Ii,side:ht,forceSinglePass:!0,uniforms:s,vertexShader:`${ga} void main(){
        st=uv; vec3 p=position; ${g}
        local=p; N=normalMatrix*normal;
        vec4 mv=${b?"modelViewMatrix[3]+vec4(p.xy*length(modelViewMatrix[0].xyz),0.,0.)":"modelViewMatrix*vec4(p,1.)"};
        V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${ga} ${nd} void main(){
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
    gl_FragColor=vec4(mix(h,vec3(.39,.75,1.),.65),.027+.48*pow(rim,3.)+.32*glare+.065*caustic);`);function c(u,v,g){return qo(u,new N(v,g))}function l(u,v,g=0,b=180){const y=ye(u,0,0,g),x=Math.min(.18,v*.19);return Ar(y,r,12,v-x,v,.074,.022,.009,0,!1),zt(y,v+.005,.021,i),zt(y,v-x,.015,i),c(y,new Vt(v-x,v,192),a(`
      float x=(atan(local.y,local.x)/6.2831853+.5)*${b.toFixed(1)};
      float y=(${v.toFixed(5)}-length(local.xy))/${x.toFixed(5)};
      float scale=ruling(x)*step(y,.4)+ruling(x/5.)*step(y,.71)+ruling(x/10.)*step(y,.91);
      gl_FragColor=vec4(mix(h,vec3(1.),.35),.86*scale+.32*line(y-.88,24.));`)).position.z=.05,y}const d=new H;function h(u,v,g="h",b="1."){const y=c(u,d,a(`vec2 q=st-.5; float d=length(q);
      float spike=(line(q.y,290.)+.64*line(q.x,280.)+.44*line(abs(q.x)-abs(q.y),260.)*exp(-d*6.))*exp(-d*6.);
      vec3 glow=mix(${g},vec3(1.),.86*exp(-d*21.));
      gl_FragColor=vec4(glow*(${b}),(1.-smoothstep(.32,.5,d))*(2.5*exp(-sq(49.*d))+.63*exp(-14.*d)+spike));`,!1,"",!0));return y.scale.setScalar(v),y}function p(u,v,g,b,y="mix(accent(),vec3(.65,.83,1.),f)",x=""){const w=new Re().setAttribute("position",new qe(Array.from({length:v},(I,P)=>b(P)).flat(),3)),k=qo(u,new Ce(w,new $e({...Ii,uniforms:s,vertexShader:`${ga} varying float f; void main(){
        f=hash3(position*1.7+.3); vec3 p=position; ${x} local=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,${g.toFixed(1)}*(.25+.75*f*f)/max(.25,gl_Position.w)); }`,fragmentShader:`${ga} varying float f; void main(){
        vec2 q=gl_PointCoord-.5; float d=length(q);
        gl_FragColor=vec4(${y},.85*exp(-64.*d*d)+.14*exp(-16.*d*d)); }`})));return x&&(k.frustumCulled=!1),k}function f(u,v,g,b,y=""){const x=ye(u,0,0,b);c(x,new H(v,g),a(`
      vec2 q=2.*st-1.,e=1.-abs(q);
      float edge=min(e.x,e.y), grid=ruling(st.x*10.)+ruling(st.y*8.);
      float ticks=ruling(st.x*100.)*step(e.y,.046)+ruling(st.y*80.)*step(e.x,.036);
      vec3 col=mix(vec3(.33,.68,1.),h,.31)*(.034+.09*rim+.046*grid+.72*ticks+
        .76*line(edge,165.)+.24*line(edge-.027,185.)+.06*line(q.x+.34*q.y-.67,6.));
      ${y}
      gl_FragColor=vec4(col,1.);`));const w=new Q(v*.084,.065,.093);for(const k of[-1,1])for(const I of[-1,1])c(x,w,i).position.set(k*v*.46,I*g*.5,0);return x}p(t,2200,55,()=>[(e()-.5)*24,(e()-.5)*15,-4-e()*7]);function m(u,v,g,b,y){s.time.value=u,s.a.value=v,s.b.value=g,s.lock.value=b,s.cold.value=y}return{root:t,rand:e,brass:i,obsidian:r,glass:n,shader:a,mesh:c,dial:l,halo:h,dust:p,plate:f,frame:m}}function zr(t,e){const s=ye(t.root),a=ye(s),{rand:o}=t;if(e){t.mesh(s,new We(1.94,80,56),t.glass);for(let c=0;c<6;c++)zt(s,1.94,.006,t.brass).rotation.y=c*Je/6;t.dial(s,2.77,0,240).rotation.y=.32,t.dial(s,2.22).rotation.set(1.24,.45,-.22)}else{s.scale.setScalar(.9);const c=1.83,l=new Q(2*c,2*c,2*c);t.mesh(s,l,t.shader(`vec2 q=min(st,1.-st);
      float e=min(q.x,q.y),frost=hash3(floor(local*186.));
      gl_FragColor=vec4(mix(h,vec3(.39,.8,1.),.67),(.02+.19*rim*rim+.39*line(e,55.))*(.55+.58*frost)
        +.73*line(e,440.)+.37*line(e-.024,320.)+.58*step(e,.018)*(ruling(st.x*80.)+ruling(st.y*80.)));`));const d=new Q(.49,.105,.11),h=new Ye(.143,1);for(const p of[-1,1])for(const f of[-1,1])for(const m of[-1,1]){const u=ye(s,p*c,f*c,m*c);t.mesh(u,h,t.brass),t.mesh(u,d,t.brass).position.x=-.24*p;const v=t.mesh(u,d,t.brass);v.rotation.z=Je/2,v.position.y=-.24*f;const g=t.mesh(u,d,t.brass);g.rotation.y=Je/2,g.position.z=-.24*m}}const i=e?t.dial(s,2.49,0,220):null;t.mesh(a,new H(4.5,4.5),t.shader(`
    vec2 q=st*2.-1.; float w=cloud(vec3(q*4.,1.+.04*time));
    float neb=exp(-sq((q.y-.53*q.x+w-.48)*3.))*(1.-smoothstep(.42,.98,length(q)));
    gl_FragColor=vec4(mix(vec3(.23,.39,1.),h,w*w),neb*(.22+.65*smoothstep(.35,.8,w)));`)).position.z=-.44,t.dust(a,620,69,()=>{const c=o()*2-1;return[1.52*c,.7*c+(o()-.5)*1.6,o()*1.64-.82]});const r=[[-1.42,.51,-.26],[-.87,1.15,.42],[-.17,.43,-.68],[.96,.89,.53],[1.35,-.18,-.34],[.24,-.82,.68],[-.66,-.41,.2]].map(c=>new K(...c)),n=t.shader("gl_FragColor=vec4(mix(h,m,lock),.43+.32*lock);");return r.forEach((c,l)=>{t.halo(a,l%3?1.28:2.15,"mix(h,m,lock)","1.65").position.copy(c),t.mesh(a,new je(new Hi(c,r[(l+1)%r.length]),1,.011,6),n)}),(c,l,d)=>{s.rotation.set((e?-.16:.29)+d*1.14,(e?.21:-.48)+l*1.63+.057*vt(c*.4),-.09),i&&i.rotation.set(.33+d,1.16+.22*vt(c*.24)+l,c*.12)}}const cd=t=>zr(t,!1),dd=t=>zr(t,!0),hd=`float d=st.y-.5;
  gl_FragColor=vec4(mix(h,m,lock)+.26,(.36*line(d,6.)+1.6*line(d,37.))*(1.+.62*line(st.x-fract(time*.21),21.)));`;function pd(t){const e=ye(t.root);e.scale.setScalar(.9);for(let a=0;a<4;a++){const o=a/3,i=t.plate(e,3.92,3.1,o*5.4-2.7,`
      col+=.56*vec3(.5,.71,1.)*spiral((q+vec2(.45,-.49))*vec2(2.7,3.8))
          +.49*h*spiral((q-vec2(.48,-.44))*vec2(3.2,5.));`);t.dust(i,220,49,()=>[(t.rand()-.5)*3.8,(t.rand()-.5)*3,0]);const r=ye(i,o*2.35-1.17,-.74+1.28*o+.71*vt(Je*o));t.halo(r,1.42,"mix(h,m,lock)","1.6"),a===3&&t.dial(r,.38,0,50)}const s=t.mesh(e,new H(1,1,128,1),t.shader(hd,!1,`
    float s=st.x; p=vec3(s*(2.35+1.6*b)-1.17,-.74+1.28*s+(.71+1.7*a)*sin(3.141593*s)+p.y*.32,s*5.4-2.7);`));return s.frustumCulled=!1,a=>{e.rotation.set(.31,.88+.043*vt(a*.35),-.13)}}function md(t){const e=ye(t.root);t.dial(e,2.74,-.86,220).rotation.y=-.75;const s=t.shader(`float pulse=line(fract(st.x*2.7-time*.23)-.5,12.);
    gl_FragColor=vec4(mix(vec3(.21,.56,1.),h,st.x),(.12+.61*rim*rim+.55*pulse)*sin(3.14159*st.x));`);for(let c=-5;c<=5;c++){if(!c)continue;const l=new Et(Array.from({length:18},(d,h)=>{const p=h/17;return new K(p*9-4.5,c*.42+.61*vt(5*p+c*.37)+.19*Zo(11*p+c),-.6+.75*vt(4*p+c))}));t.mesh(e,new je(l,100,.033+.04*t.rand(),10),s)}const a=new Et([[-4,-1,-.1],[-1.7,.36,.19],[.62,.94,.33],[3.3,.16,.55]].map(c=>new K(...c)));t.mesh(e,new je(a,96,.023,8),t.shader("gl_FragColor=vec4(h+.4,.93);"));const o=t.halo(e,2.6,"h","1.7"),i=ye(e),r=t.mesh(i,new Fa(.92,2.4,64,1,!0),t.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.046+.53*rim*rim+.24*line(fract(st.y*7.+time*.42)-.5,13.));`));r.position.x=-1.2,r.rotation.z=-Je/2;const n=t.dial(i,.98,0,100);return n.position.x=-2.4,n.rotation.y=Je/2,t.halo(i,1.8,"m"),(c,l,d)=>{a.getPoint(c*.16%1,o.position),i.position.set(3.3+l*2,.16+d*2,.55),i.rotation.set(0,-.16,-.37)}}function ud(t){const e=ye(t.root,0,-.11);e.rotation.x=.55,e.scale.setScalar(.94),t.dial(e,2.98,0,240);const s=new gs(Array.from({length:17},(l,d)=>new ot(d/29,(d/29)**2*.81)),64),a=new Fa(.48,1,56,1,!0).translate(0,.5,0),o=t.shader(`float wave=line(fract(st.y*5.-time*.84)-.5,9.);
    gl_FragColor=vec4(mix(h,m,lock*.58),.054+.2*rim*rim+.24*wave+.34*pow(st.y,7.));`),i=Array.from({length:6},(l,d)=>{const h=d*Je/3,p=ye(e,2.67*Zo(h),2.67*vt(h));t.mesh(p,s,t.brass);const f=zt(p,.55,.027,t.obsidian);f.rotation.x=Je/2,f.position.y=.247;for(let m=0;m<3;m++){const u=ye(p);u.rotation.y=m*Va/3;const v=new Hi(new K(.5,.21,0),new K(0,.64,0));t.mesh(u,new je(v,1,.016,7),t.brass)}return t.mesh(p,new j(.061,.08,.17,16),t.obsidian).position.y=.63,t.halo(p,.7,"h").position.y=.72,{mount:p,beam:t.mesh(p,a,o)}}),r=t.halo(e,3,"mix(h,m,lock)","1.65"),n=new K(0,1,0),c=n.clone();return(l,d,h)=>{e.rotation.z=l*.068,r.position.set(d*2.2,h*2,1.53),i.forEach(({mount:p,beam:f})=>{c.subVectors(r.position,p.position),f.scale.y=c.length(),p.quaternion.setFromUnitVectors(n,c.normalize())})}}function fd(t){const e=ye(t.root);return e.position.y=-.61,t.dial(e,3.16,0,240).rotation.x=-Je/2,t.mesh(e,new We(2.95,96,56,0,Va,0,Je/2),t.shader(`
    vec3 dir=unit(local),target=unit(vec3(.26,.65,.56)),q=dir-target;
    float x=17.*q.x+a*19.,y=17.*dot(q,vec3(-.5,0,.866))+b*19.;
    float wave=(cos(x)+cos(y)+cos(x+y))/3.,gain=sq(.5+.5*wave);
    float spot=exp(-24.*dot(q,q)),grid=ruling(st.x*36.)+ruling(st.y*12.);
    float fringe=line(wave-.46,18.)*(.6+.4*sin(time*2.+q.y*24.));
    vec3 col=mix(vec3(.17,.48,1.),h,gain);
    gl_FragColor=vec4(col*(.045+.39*gain*gain+.27*fringe+.19*grid+.4*rim*rim)+m*spot*(.4+gain),1.);`)),t.halo(e,2.4,"m").position.set(.26,.65,.56).setLength(2.97),s=>{e.rotation.set(.39,.12*vt(s*.28),0)}}function vd(t){const e=ye(t.root);t.dial(e,2.92,-.2,240),t.mesh(e,new Qe(3.21,128),t.shader(`
    float r=length(local.xy),d=max(0.,r-.79);
    vec2 dir=local.xy/max(.001,r);
    vec3 stream=vec3(dir*9.,r*.47-time*.064);
    float wind=cloud(stream),wisps=noise3(vec3(dir*134.,wind*4.+r));
    float rays=pow(wind+.27*wisps,4.)*6.+.34*wisps;
    float veil=(.32+rays)*exp(-1.68*d)+1.55*exp(-9.*d)+1.42*line(r-.82,64.);
    vec3 light=mix(h,vec3(1.,.96,.89),exp(-5.*d));
    gl_FragColor=vec4(light*veil*(1.-smoothstep(2.4,3.2,r))*(1.4-.54*lock),1.);`));const s=ye(e,0,0,.26);t.mesh(s,new j(.81,.85,.11,128),t.obsidian).rotation.x=Je/2,zt(s,.813,.016,t.brass).position.z=.056,zt(s,.746,.008,t.obsidian).position.z=.06,t.halo(s,3.5,"mix(h,vec3(1.),.43)","1.9-.83*lock").position.set(.626,.53,.092);for(let o=0;o<3;o++){const i=ye(s);i.rotation.z=o*Va/3-.17,t.mesh(i,new Q(2.14,.033,.036),t.obsidian).position.x=1.84}const a=[1.32,1.96,2.52].map((o,i)=>{const r=ye(e,0,0,.06);return zt(r,o,.007,t.shader("gl_FragColor=vec4(m,.23*lock);")),t.halo(r,1.27,"m","1.75*lock*lock").position.x=o,{orbit:r,i}});return(o,i,r)=>{s.position.set(i*2.35,r*2.35,.26),a.forEach(({orbit:n,i:c})=>{n.rotation.z=.4+c*2.24+o*(.24-.061*c)})}}function gd(t){const e=ye(t.root),{rand:s}=t;e.scale.setScalar(.91),t.dial(e,3.72,0,300),t.halo(e,6.3,"mix(h,vec3(1.,.81,.49),.31)","2.1-.65*lock").position.x=-.35,t.dust(e,16800,57,o=>{const i=s()*Va,r=o%7,n=s()+s()-1,c=r<4?2.66+n*.32:r<6?3.17+n*.14:1.79+n*.45;return[c*Zo(i),c*vt(i)*.94,(s()-.5)*.24]},"mix(accent(),vec3(.62,.85,1.),f*f)*.68"),t.mesh(e,new Vt(1,3.54,160),t.shader(`
    float r=length(local.xy*vec2(1.,1.064)),w=cloud(local*3.);
    float belts=.47*line(r-2.66,4.)+.24*line(r-3.17,11.)+.13*line(r-1.79,4.);
    gl_FragColor=vec4(h,belts*(.58+w)*(.78+.22*sin(r*82.+w*6.)));`));const a=ye(e);return t.halo(a,1.85,"m","1.+lock").position.set(2.2,0,.16),zt(a,.14,.012,t.brass).position.set(2.2,0,.16),(o,i,r)=>{e.rotation.set(.95+r*.83,.21,-.33+i*1.52,"ZXY"),a.rotation.z=.34+o*.21}}function yd(t){const e=ye(t.root);e.rotation.set(.19,-.24,.15),t.dial(e,2.79,.08,240),Ar(e,t.brass,12,2.34,2.59,.094,.035,.017,0,!1),zt(e,2.3,.047,t.obsidian),t.mesh(e,new Qe(2.4,128),t.shader(`
    vec2 q=local.xy*vec2(.52,.63); float r=length(q);
    gl_FragColor=vec4(mix(h+.24,vec3(.34,.58,1.),smoothstep(.06,.68,r))*spiral(q)*1.8,1.);`)).position.z=-.29,t.halo(e,2.55,"h","1.5").position.z=-.21;const s=new H(1,1,16,40),a=t.shader(`float bevel=min(st.x,1.-st.x),edge=min(bevel,st.y);
    float grain=.93+.07*sin(845.*length(local.xy)+17.*st.x);
    float polish=line(st.x-.72+.38*st.y,6.)+.4*line(st.y-.1,7.);
    vec3 slate=vec3(.063,.093,.14)*(.53+st.x+polish);
    vec3 trim=mix(h,vec3(1.),.23)*(.46+.49*polish)*smoothstep(.84,.99,st.x);
    gl_FragColor=vec4(grain*(slate+trim)+h*(.56*line(st.y,82.)+.31*line(edge,76.)),1.);`,!0,`
      float aperture=clamp(1.38+1.53*a+.29*lock,.26,2.03);
      float ang=st.x*.52359878+.8*st.y-.19*st.y*st.y-.42*a;
      float r=mix(aperture,2.36,st.y);
      p=vec3(r*cos(ang),r*sin(ang),.015+.043*st.x);`),o=new j(.046,.046,.09,18);for(let i=0;i<12;i++){const r=ye(e);r.rotation.z=(i+.5)*Je/6,t.mesh(r,s,a).frustumCulled=!1;const n=t.mesh(r,o,t.obsidian);n.rotation.x=Je/2,n.position.x=2.46}return t.dust(e,590,86,()=>[(t.rand()-.5)*4.4,t.rand()*5,t.rand()*1.34+.1],"mix(accent(),mint(),f)*smoothstep(0.,.6,2.45-length(local.xy))","p.y=mod(p.y-time*(.57+f)+b,5.)-2.5;"),(i,r)=>{e.rotation.z=.15+r*.42+.024*vt(i*.4)}}function bd(t){const e=ye(t.root);e.scale.setScalar(.81),e.position.y=-.29;const s=Array.from({length:5},(a,o)=>{const i=t.plate(e,3.65,3.16,0,`
      col+=mix(h,vec3(.45,.7,1.),length(q)*.72)*spiral(q*vec2(1.,1.19))*1.28;
      ${o===2?`float ray=q.y-.6*q.x+.17;
        col+=vec3(1.,.067,.14)*(.096+1.9*line(ray,124.)+.5*line(ray,15.)+.67*line(edge,52.));`:""}`);return t.halo(i,1.42,o===2?"vec3(1.,.12,.21)":"h"),t.dust(i,180,51,()=>[(t.rand()-.5)*3.58,(t.rand()-.5)*3.1,0]),i});return(a,o,i,r)=>{e.rotation.set(.34,.81+.04*vt(a*.32),-.09),s.forEach((n,c)=>{const l=c===2?Math.max(0,.64-i)+.34*r:0;n.position.set((c-2)*o*.79,l*1.91,(c-2)*(1.12-.43*r)),n.rotation.z=l*.38})}}const xd=new Map([["constellation_recall",[["Viewing Azimuth","Depth Focus",.58,.46,cd],["Meridian Yaw","Ecliptic Tilt",.44,.64,dd]]],["blink_spotter",[["Curvature Fit","Target Aim",.64,.5,pd],["Intercept X","Intercept Y",.42,.58,md]]],["radio_triangulation",[["Array Azimuth","Beam Elevation",.62,.48,ud],["Phase Delay A","Phase Delay B",.52,.6,fd]]],["coronagraph_mask",[["Occulter X","Occulter Y",.5,.5,vd],["Null Phase","Disk Tilt",.6,.44,gd]]],["exposure_stacker",[["Shutter Aperture","Sigma Clip",.66,.52,yd],["Stack Align","Eject Bad Frame",.54,.22,bd]]]]);function wd(t,e){return Ko(xd.get(t)?.[e==="b"?0:1],.35)}function Ko(t,e){if(!t)return null;const[s,a,o,i,r]=t,n=ld(),c=r(n);return{root:n.root,cameraPos:[0,e,8.8],cameraLookAt:[0,0,0],fov:40,tuneLabel:s,tuneBLabel:a,update(l){const d=l.tune01-o,h=l.tuneB01-i,p=l.reducedMotion?0:l.t,f=rd(-14*(d*d+h*h));return n.frame(p,d,h,f,1-ie.smoothstep(l.warmth01,.22,.9)),n.root.rotation.set(-l.pointerY*.05,l.pointerX*.08,0),c(p,d,h,f),f},dispose(){const l=new Set([n.brass,n.obsidian,n.glass]);n.root.traverse(d=>{(d instanceof N||d instanceof Ce||d instanceof ks)&&(l.add(d.geometry),Array.isArray(d.material)?d.material.forEach(h=>l.add(h)):l.add(d.material))}),l.forEach(d=>d.dispose()),n.root.clear()}}}const{attach:Lr,casting:Ea,ring:nt}=Js,{PI:He,sin:xe,cos:lt}=Math,Ut=He*2,Dt=(t,e)=>Array.from({length:t},(s,a)=>e(a)),ne=(t,e=0,s=0,a=0)=>Lr(t,new O,e,s,a);function Sd(t){const{mesh:e,shader:s,halo:a}=t;let o;function i(c,l,d){const h=e(c,o??=new We(1,64,40),d);return h.scale.setScalar(l),h}function r(c,l,d=!1){const h=ne(c),p=d?"vec3(.39,.73,1.)":"h";return i(h,l,s(`vec3 q=local*5.+time*.13; float s=noise3(q+noise3(q*1.7));
      float cell=cloud(6.*q+2.*s), heat=.61*s+.83*cell+.21*noise3(q*22.);
      vec3 fire=mix(${p}*vec3(.54,.24,.14),${p},smoothstep(.41,.89,heat));
      fire+=vec3(1.,.94,.83)*smoothstep(.82,1.17,heat);
      gl_FragColor=vec4(fire*(.42+.73*sqrt(face))+.52*pow(rim,3.)*${p},1.);`,!0)),e(h,new H(2,2),s(`vec2 q=local.xy;
      float d=length(q),u=atan(q.y,q.x+.00001),e=abs(d-.4);
      float plume=cloud(vec3(q/max(.01,d)*9.,d*5.-time*.31));
      float rays=sq(sin(53.*u+plume*5.))+.5*sq(sin(127.*u));
      gl_FragColor=vec4(${p},(.29+sq(plume)*rays*1.93)*line(e,14.)+.68*line(e,76.));`,!1,"",!0)).scale.setScalar(l*2.5),a(h,1.15+l*7.6,p,"1.46"),h}function n(c,l,d=160){const h=e(c,new H(1,1,d,1),s(`float d=abs(st.y-.5);
      float wake=line(st.x-fract(.23*time),27.);
      gl_FragColor=vec4(h+.32,(.46*exp(-6.*d)+1.7*exp(-28.*d))*(.81+.42*lock+.54*wake));`));h.frustumCulled=!1;const p=h.geometry.attributes.position;return f=>{for(let m=0;m<=d;m++){const{x:u,y:v,z:g}=f(m/d);p.setXYZ(m,u,v+l,g),p.setXYZ(m+d+1,u,v-l,g)}p.needsUpdate=!0}}return{...t,ball:i,star:r,ribbon:n}}function Er(t,e){const s=ne(t.root,0,e?.53:.42);s.rotation.set(-.98,0,e?.14:0,"ZXY");const a=(r,n)=>e?-1.02/Math.hypot(r+.89,n,.43)-.81/Math.hypot(r-1.17,n,.38):-1.32/Math.hypot(r,n,.48),o=new H(1,1,192,112),i=o.attributes.position;for(let r=0;r<i.count;r++){const n=i.getX(r),c=i.getY(r),l=.1+4.1*(c+.5),d=e?n*9:l*lt(n*Ut),h=e?c*6.7:l*xe(n*Ut);i.setXYZ(r,d,h,a(d,h))}return o.computeVertexNormals(),t.mesh(s,o,t.shader(`vec2 q=st*vec2(${e?"42.,32.":"72.,24."});
    float grid=max(ruling(q.x),ruling(q.y));
    float fall=1.-smoothstep(3.55,4.52,length(local.xy));
    float wave=line(fract(-local.z*3.-time*.21)-.5,9.);
    float contour=ruling(local.z*8.);
    gl_FragColor=vec4(mix(h,vec3(.32,.54,1.),.43*rim),fall*(.03+.16*rim*rim+.35*grid+.17*contour+.21*wave));`)),{bed:s,potential:a}}function kd(t){const{bed:e}=Er(t,!1);t.dial(e,4.12,-.35,320),t.mesh(e,new We(1,96,48),t.glass).scale.set(1.73,1.73,.42),t.star(e,.31).position.z=-2.35,t.dust(e,2700,76,()=>{const a=t.rand()**2,o=t.rand()*Ut;return[a*lt(o),a*xe(o),-2.35+t.rand()*a]});const s=Dt(3,()=>t.mesh(e,new H(1,1,256,1),t.shader(`
      float d=abs(st.y-.5), caustic=.5+.5*sin(st.x*25.13274+time*.31);
      float focus=exp(-abs(b)*10.), ray=ruling(st.x*140.);
      float l=exp(-d*(7.+focus*58.))*(.48+focus*1.6)+.26*exp(-d*6.);
      gl_FragColor=vec4(h+.31,(l+.17*ray)*mix(.21+.79*smoothstep(.22,.6,caustic),1.,lock));`,!1,`float t=st.x*6.2831853,r=1.38+p.y*.46+a*.39*cos(3.*t)+b*.47*sin(t*2.);
      p=vec3(r*cos(t),r*sin(t),b*.6*cos(t*3.));`)));return(a,o,i,r)=>s.forEach((n,c)=>{n.rotation.z=a*.053+(c-1)*o*4,n.scale.setScalar(1.36+(c-1)*(.57*(1-r)+.32*i)),n.position.z=(c-1)*(.47*(1-r)+i)})}function Md(t){const e=ne(t.root);e.rotation.set(.24,.99,-.17,"ZXY"),t.star(e,.13).position.z=-3.1;const s=Dt(3,o=>{const i=1.16+o*.29,r=ne(e);Ea(r,t.obsidian,16,i,i+.22,.32,.014,.022,0,!1),Ea(r,t.brass,8,i+.02,i+.15,.36,.088,.013,0,!1);for(const c of[-.21,.21])nt(r,i,.034,t.brass).position.z=c;t.dial(r,i+.21,.21),t.star(r,.046).position.set(0,i+.2,.22);const n=Dt(50,c=>{const l=Math.min(c,49-c)/24,d=o===1?l*l:1-l*l;return new ot(l*i,(c<25?1:-1)*(.034+.29*d))});if(t.mesh(r,new gs(n,96).rotateX(He/2),t.glass),o===2){const c=n.map(({x:l,y:d},h)=>new ot(l,h<25?.45-.07*(l/i)**2:-d+.012));t.mesh(r,new gs(c,96).rotateX(He/2),t.glass),nt(r,i,.024,t.brass).position.z=.38}return r}),a=t.dial(e,.84,3.25,100);return t.mesh(a,new Qe(.77,90),t.shader(`
    float r=length(local.xy),d=r-abs(b*1.8);
    gl_FragColor=vec4(h+.19,.13*ruling(8.*r)+line(d,54.)+.43*line(d,9.));`)),t.halo(a,2.71,"h",".1+1.6*lock"),t.mesh(e,new H(1,1,96,4),t.shader(`
    float ray=ruling(st.x*18.), shoulder=line(fract(st.x*18.+.5)-.5,13.);
    gl_FragColor=vec4(h+.21,.035+.086*ruling(st.x*72.)+.93*ray+.39*shoulder);`,!1,`float i=st.y*4., phi=st.x*6.2831853+st.y*a*3., rack=1.84+b*1.25;
    float r=i<.5?0.:i<1.5?.86:i<2.5?1.17:i<3.5?.73:b*1.8;
    p=vec3(r*cos(phi),r*sin(phi),i<.5?-3.1:i>3.5?3.25:(i-2.)*rack);`)),(o,i,r)=>{const n=1.84+r*1.25;s.forEach((c,l)=>{c.position.z=(l-1)*n,c.rotation.z=i*(l-1)*5+o*.05})}}function Dr(t,e,s){t.dust(e,16500,63,a=>{const o=t.rand(),i=s*o,r=t.rand()+t.rand()-1,n=He*(a%2)+6.7*Math.log(1+o*2.4)+r*(a%5?.68:4);return[i*lt(n),i*xe(n),(t.rand()-.5)*(.09+.24*(1-o)**4)]}),t.mesh(e,new H(2,2),t.shader(`float r=length(local.xy);
    vec2 q=local.xy/max(.0001,r); float angle=6.7*log(1.+r*2.4);
    float lane=dot(q,vec2(-sin(angle),cos(angle)));
    float gas=noise3(vec3(local.xy*15.,time*.04));
    gl_FragColor=vec4(mix(h,vec3(.44,.55,1.),r),
      (1.-smoothstep(.72,1.,r))*(.36*exp(-19.*lane*lane)*gas+.27*exp(-5.*r)));`)).scale.setScalar(s),t.star(e,s*.087)}function Ci(t,e){const{bed:s,potential:a}=e?{bed:ne(t.root),potential:()=>0}:Er(t,!0);if(e){s.rotation.set(-1.06,0,.19,"ZXY"),Dr(t,s,4.05);for(const d of[-2.32,1.94]){const h=ne(s,d,-.46,.22);t.dust(h,880,97,()=>Dt(3,()=>.48*(t.rand()+t.rand()-1))),t.ball(h,.51,t.glass)}}else t.star(s,.32).position.set(-.89,0,-2.42),t.star(s,.23,!0).position.set(1.17,0,-2.3);const o=t.star(s,.091),i=t.ribbon(s,.25),r=ne(s),n=ne(s),c=new K(1,0,0);t.dust(n,485,92,()=>[t.rand(),t.rand()-.5,t.rand()-.5],"mix(accent(),vec3(1.),.53)*(1.-abs(local.x))",`
      float age=fract(position.x+time*1.51);
      p=vec3(-age,position.y*age*.54,position.z*age*.54);`),t.mesh(o,new Fa(.134,.44,8).rotateZ(-He/2),t.brass),t.halo(o,2.87,"h","1.8"),r.rotation.set(.36,-.72,0),t.dial(r,.5,0,50),nt(r,.31,.024,t.shader("gl_FragColor=vec4(mix(h,m,lock),1.);")),t.mesh(r,new Qe(.39,64),t.glass);const l=new K;return(d,h,p,f)=>{const m=b=>{const y=7.6*(b-.5),x=-1.54+2.95*b+3.5*h*b+(e?0:1.34*xe(Ut*b));return l.set(y,x,a(y,x)+.16+(e?1.97:.17)*xe(He*b)+p*b*2.48)},u=(.42+d*(.16+.14*p))%1,v=u-.043*xe(Ut*u);i(m),o.position.copy(m(v)),n.position.copy(o.position);const g=m(v+.001).sub(o.position).normalize();n.quaternion.setFromUnitVectors(c,g),o.quaternion.copy(n.quaternion),n.scale.setScalar(.32+1.37*Math.exp(-64*(v-.5)**2)),r.position.set(3.8,1.41,a(3.8,1.41)+.16),r.rotation.z=d*.54,r.scale.setScalar(1+f*.14)}}function Ti(t,e){const s=ne(t.root,0,e?0:.46),a=t.star(s,e?.79:1.77),o=Dt(2,n=>{const c=2.43+.82*n,l=ne(s),d=ne(l);if(t.ball(d,1,t.shader(`float band=noise3(local*vec3(4.,4.,19.)+time*.09);
      gl_FragColor=vec4(vec3(.008,.015,.035)+h*(.057*band+.63*pow(rim,4.)),1.);`,!0)),n||(t.mesh(d,new Vt(1.21,2.13,144),t.shader(`
      float r=length(local.xy);
      float dust=.41+.28*sin(r*43.)+.14*sin(r*91.);
      if (abs(r-1.74)<.047) discard;
      gl_FragColor=vec4(mix(h,vec3(1.),.29)*dust,1.);`)).rotation.x=.55),e){nt(l,c,.033,t.brass),nt(l,c-.11,.069,t.glass),t.dial(l,c+.14);for(const h of[-1,1])t.star(l,.051).position.x=h*c}else nt(l,c,.009,t.glass);return{radius:c,world:d,track:l,tilt:.17-.32*n,size:n?.68:1,offset:(n?-1:1)*(e?Math.asin(.54/c):.32),period:(c/2.43)**1.5}});if(e){s.scale.setScalar(.85);const n=ne(s);n.rotation.set(-.83,.31,-.52),Ea(n,t.brass,12,3.55,3.64,.082,.049,.016,0,!1),t.dial(n,3.52);for(const c of[-.54,.54])t.star(s,.043,!0).position.set(c,0,.85)}if(!e){const n=t.plate(t.root,7.76,1.37,.21,`
      col+=h*(.3*line(q.x,95.)+.24*line(q.y-.51,42.));`);n.position.y=-2.18}const i=e?null:t.ribbon(t.root,.124,384),r=new K;return(n,c,l)=>{a.rotation.y=n*.084;const d=.45/(1+.85*c),h=n*d+c*3.5,p=.225+l*.235;o.forEach(({radius:f,world:m,track:u,tilt:v,period:g,offset:b,size:y},x)=>{u.rotation.set(He/2+(e?1.93*l:v),0,x?-.16:.08,"ZXY");const w=h/g+b;m.position.set(f*xe(w),f*lt(w),0),m.scale.setScalar(p*y)}),i?.(f=>{let m=0;for(const{radius:u,tilt:v,period:g,offset:b,size:y}of o){const x=(h+(f-.5)*40*d)/g+b;if(lt(x)<=0)continue;const w=u*Math.hypot(xe(x),lt(x)*xe(v)),k=p*y,I=1-ie.smoothstep(w,1.77-k,1.77+k),P=y===1?.35*(1-ie.smoothstep(w,1.77-2*k,1.77+2*k)):0;m+=(I+P)*k*k*(.48+.52*Math.sqrt(Math.max(0,1-(w/1.77)**2)))}return r.set(7.5*(f-.5),-1.83-.89*(1-Math.exp(-8*m)),.25)})}}function Pd(t){const e=ne(t.root,0,.32);e.rotation.x=-.72,t.dial(e,3.29);const s=ne(e),a=t.star(s,.78),o=t.star(s,.36,!0),i=ne(t.root,0,.32,.45);nt(s,.11,.018,t.brass),nt(i,.18,.023,t.brass);for(const l of[0,He/2])t.mesh(i,new j(.013,.013,.68),t.brass).rotation.z=l;const r=t.mesh(s,new H(1,1,160,80),t.shader(`
    vec3 normalView=unit(cross(dFdx(V),dFdy(V)));
    float edge=1.-min(1.,abs(dot(normalView,unit(V))));
    float filament=pow(.5+.5*cos(st.y*94.24778+st.x*16.-time*2.),6.);
    gl_FragColor=vec4(mix(h,vec3(.32,.68,1.),st.x),.048+.74*edge*edge+.23*filament);`,!1,`float x=p.x*2.,r=sqrt(max(0.,1.-x*x))*(.12+1.62*abs(x))*(1.-x*.32);
    p=vec3(x*2.,r*cos(st.y*6.2831853),r*sin(st.y*6.2831853));`)),n=t.mesh(s,new H(1,1,144,40),t.shader(`
    float x=st.x,u=st.y*6.2831853, wind=5.*u-29.*x+time*4.;
    float knot=pow(.5+.5*cos(wind+sin(11.*x-time)),6.);
    float core=line(x-.51,5.);
    gl_FragColor=vec4(mix(h,vec3(.34,.67,1.),smoothstep(.34,.91,x))+.21,.13+.47*knot+.19*core);`,!1,`float x=st.x,u=st.y*6.2831853, r=.069+.13*sq(2.*x-1.);
    p=vec3(x,r*cos(u)+.25*sin(6.2831853*x)*x,r*sin(u)+.09);`));t.dust(n,1300,53,()=>[t.rand(),t.rand()-.5,t.rand()-.5],"mix(accent(),vec3(.46,.79,1.),local.x)",`
    float x=fract(position.x+time*.38), angle=x*17.+time;
    p=vec3(x,.26*sin(6.2831853*x)*x+.12*cos(angle),.12*sin(angle)+.09);
    p.yz+=.18*position.yz;`);const c=ne(s);return c.rotation.x=.27,t.dust(c,2600,57,()=>{const l=t.rand()*Ut,d=.41+t.rand()*.39;return[d*lt(l),d*xe(l),t.rand()*.08]}),(l,d,h)=>{const p=2.77+d*1.36,f=.61+h*.81,m=-p*f/(1+f),u=p+m;s.position.set(d*.84,h*1.13,0),s.rotation.z=l*.38+.24,n.position.x=m,n.scale.x=p,a.position.x=m,o.position.x=c.position.x=u,c.rotation.z=l*1.34,o.scale.setScalar(Math.cbrt(f/.61)),r.scale.x=p/2.52,r.position.x=m+.58*p}}function _d(t){const e=ne(t.root,0,-1.41);e.rotation.x=-1.39,t.dial(e,3.13,.1,360),Ea(e,t.obsidian,12,2.81,3.23,.14,.02,.014,0,!1);for(const i of[2.78,3.23])nt(e,i,.038,t.brass);const s=ne(t.root,0,1.27),a=ne(t.root,0,1.27,.18);t.dial(a,.54,0,60),t.ball(a,.18,t.brass),t.mesh(t.root,new j(.044,.24,2.81),t.brass).position.y=-.1;for(const i of[-.081,.081]){const r=t.mesh(s,new j(.032,.032,6.32),t.brass);r.rotation.z=He/2,r.position.y=i}const o=[-1,1].map(i=>{const r=ne(s),n=ne(r,0,-1.58);return t.ball(r,.127,t.brass),t.mesh(r,new j(.014,.014,1.58),t.brass).position.y=-.79,t.dial(n,.86,0,90),t.star(n,.49,i>0),nt(n,.73,.028,t.brass),t.ball(n,.72,t.glass),nt(n,.74,.017,t.brass).rotation.y=.97,{joint:r,pan:n,side:i}});return(i,r,n,c)=>{const d=-.16*((2.22-1.17*r)*(1+.53*n)-(2.22+1.17*r)*(1-.53*n))+.036*(1-c)*xe(i*2);s.rotation.z=d;for(const{joint:h,pan:p,side:f}of o)h.position.x=f*2.22-1.17*r,h.rotation.z=-d,p.scale.setScalar(Math.cbrt(1+.53*f*n)),p.rotation.y=.37*xe(i*.41)}}function Rr(t,e,s,a){t.mesh(e,new H(2,2),t.shader(`
    float r=length(local.xy),beat=fract(${a}),d=fract(3.*r-beat+.5)-.5;
    float fade=1.-smoothstep(.21,1.,r);
    gl_FragColor=vec4(mix(h,vec3(.45,.72,1.),${s%2}.0),fade*(.91*line(d,14.)+.17*line(d,3.)));`))}function Id(t){const e=ne(t.root);e.rotation.set(-1.04,-.11,-.36,"ZXY"),Dr(t,e,1.74);const s=new K(-3.41,-.36,-3.2);t.star(t.root,.16,!0).position.copy(s);const a=Dt(4,o=>{const i=o*He/2+.46,r=lt(i),n=xe(i),c=new K(1.33+1.84*r,1.8*n,2.04),l=new xn(s,new K(-2,n*(2+o*.46),-2),new K(r*2.68,n*2.84,.71),c),d=l.getLength()/10,h=d*xe(2*o),p=t.star(t.root,.103);p.position.copy(c),t.dial(p,.24,0,30);const f=`.38*time+.53+${(o*.54).toFixed(3)}*a+(${h.toFixed(5)})*b`;return Rr(t,ne(t.root,c.x,c.y,c.z),o,f),t.mesh(t.root,new je(l,128,.074,12),t.shader(`
      float d=abs(st.x-fract(${f}));
      gl_FragColor=vec4(h+.19,.072+.52*pow(face,12.)+.83*exp(-31.*d));`)),t.mesh(t.root,new je(l,128,.014,6),t.shader("gl_FragColor=vec4(h+.25,.82);")),{arc:l,image:p,bead:t.star(t.root,.057),skew:h}});return(o,i,r,n)=>{e.rotation.z=-.36+.051*o,a.forEach(({arc:c,bead:l,image:d,skew:h},p)=>{const f=(.38*o+.53+i*p*.54+r*h+2)%1;c.getPointAt(f,l.position),d.scale.setScalar(.81+(.64+n)*f**10)})}}function Cd(t){const e=ne(t.root);e.rotation.x=-.44,t.ball(e,.73,t.obsidian);const s=t.mesh(e,new H(1,1,320,64),t.shader(`
    float fold=pow(.5+.5*cos(st.y*119.38+time),8.);
    float edge=exp(-abs(st.y-.5)*67.);
    gl_FragColor=vec4(mix(h,vec3(.38,.57,1.),st.y),.046+.19*fold+edge+.19*pow(abs(cos(st.x*12.566)),28.));`,!1,`float t=st.x*6.2831853,d=p.y*3.141593,r=2.69*cos(d);
    vec2 q=vec2(cos(t),sin(t)); p=vec3(q*q*q*r,sin(d)*1.44);`)),a=Dt(4,o=>{const i=ne(e);return Rr(t,i,o,`(time*3.1+${o}.0*b*3.6)/6.2831853`),{image:i,light:t.star(i,.133)}});return t.dial(e,3.04,0,300),t.mesh(e,new We(.92,80,48),t.glass),t.halo(e,4.51,"h",".86+lock"),(o,i,r)=>{s.rotation.z=o*.16+.34,a.forEach(({image:n,light:c},l)=>{const d=s.rotation.z+l*He/2+i*1.58,h=o*3.1+l*r*3.6;n.position.set(2.69*lt(d),2.69*xe(d),.49*xe(r*4+l*He)),c.scale.setScalar(.69+1.16*(.5+.5*lt(h))**4)})}}function Td(t){const e=ne(t.root),s=ne(e),a=ne(t.root);e.rotation.z=-.38,s.rotation.z=.47,a.rotation.set(-1.15,0,.34,"ZXY"),t.star(e,.48,!0),t.dial(a,2.96,0,240),nt(a,2.69,.031,t.brass);for(const n of[-1,1]){const c=ne(s,0,n*.47);t.halo(c,2.13,"mix(h,vec3(1.),.61)","1.29"),nt(c,.147,.018,t.glass).rotation.x=He/2}const o=t.star(a,.096),i=t.star(a,.052,!0);t.mesh(a,new Vt(.62,2.67,144),t.shader(`
    float r=length(local.xy),q=atan(local.y,local.x);
    float wave=fract(r*2.-time*(.8+.51*b)-a-.74*b);
    gl_FragColor=vec4(h,(.23+.46*sq(cos(q-time*2.12)))*line(wave-.5,14.)+.09*ruling(q*18.));`));const r=t.shader("gl_FragColor=vec4(mix(h,vec3(.24,.56,1.),.42),.11+.42*face*face);");for(const n of[1.32,2.11]){const c=new Et(Dt(65,d=>{const h=.32+(He-.64)*d/64;return new K(n*xe(h)**3,n*xe(h)**2*lt(h),0)})),l=new je(c,80,.009,5);Dt(12,d=>t.mesh(s,l,r).rotation.y=Ut*d/12)}for(const n of[-1,1]){const c=ne(s);c.rotation.z=n>0?0:He;for(const l of[.085,.34,.82]){const d=t.mesh(c,new j(l,.042,3.12,72,1,!0),t.shader(`
        float wave=.5+.5*sin(st.y*49.-time*(7.+b*6.));
        float strands=ruling(43.*st.x+st.y*1.6-time*.29);
        float shock=pow(wave,9.);
        gl_FragColor=vec4(mix(vec3(.23,.58,1.),h,st.y),(.14+.44*rim*rim+.28*strands+.46*shock)*(1.-st.y*st.y));`));d.position.y=1.56}}return(n,c,l,d)=>{e.rotation.y=n*2.12+.36,s.rotation.z=.47+c*.64;const h=e.rotation.y+c*Ut+l*(1.35*n+1.2);o.position.set(2.72*lt(h),2.72*xe(h),0),i.position.set(2.91*lt(e.rotation.y),2.91*xe(e.rotation.y),0),o.scale.setScalar(1+.68*d)}}function Ad(t){const e=ne(t.root,0,-.36);e.scale.setScalar(.88),e.rotation.set(.47,-.16,-.045);const s=t.plate(e,7.53,5.23,0);s.rotation.x=-He/2,s.position.y=-1.31;for(const i of[-1,1]){const r=t.dial(e,.32,0,40);r.position.set(i*3.58,-.37,2.44),t.halo(r,1.42)}const a=t.shader(`float d=1.-st.y;
    vec3 glow=mix(h,vec3(.47,.74,1.),smoothstep(-2.,2.,local.z));
    float crest=exp(-d*91.)+.43*exp(-d*17.);
    float echo=line(d-.14,114.)+.51*line(d-.24,93.);
    glow*=.86+.44*sq(cos(local.z*2.-time*1.7));
    gl_FragColor=vec4(vec3(.012,.029,.048)+glow*(.018+.38*echo+crest*(.83+.41*lock))+.19*crest,1.);`,!0,`float j=float(gl_InstanceID), z=j/47.-.5, x=p.x*7.1;
    float dx=x-3.5*a-6.*b*z-.36*(1.-lock)*sin(time*2.+j*.87);
    float pulse=exp(-sq(dx*2.7))+.37*exp(-sq((dx+.43)*2.1));
    float ripple=noise3(vec3(x*9.,j,time*.74))-.5;
    float height=pulse*(1.39+.34*cos(j*.46-time*2.)+.56*ripple)+.12*ripple+.38*exp(-sq((dx-1.14-.35*b)*3.2));
    p=vec3(x,height+(st.y-1.)*1.94-z*1.29,z*4.86);`),o=Lr(e,new ve(new H(1,1,320,1),a,48));return o.frustumCulled=!1,o.geometry.addEventListener("dispose",()=>o.dispose()),(i,r,n)=>{e.rotation.y=-.16+.23*n,e.rotation.z=.061*r+.031*xe(i*.31)}}const zd=new Map([["lens_focus",[["Caustic angle","Focal plane",.68,.39,kd],["Ring phase","Focus distance",.37,.72,Md]]],["gravity_slingshot",[["Launch angle","Thrust",.61,.44,t=>Ci(t,!1)],["Azimuth","Speed",.42,.69,t=>Ci(t,!0)]]],["exoplanet_transit",[["Period","Radius ratio",.69,.55,t=>Ti(t,!1)],["Phase","Inclination",.32,.74,t=>Ti(t,!0)]]],["binary_mass_scale",[["Orbit radius","Mass ratio",.56,.36,Pd],["Lever arm","Counterweight",.64,.48,_d]]],["einstein_cross",[["Time delay","Cadence",.43,.73,Id],["Caustic phase","Flash delay",.71,.44,Cd]]],["pulsar_echo",[["Detector phase","Beat rate",.39,.62,Td],["Phase","Period",.66,.34,Ad]]]]);function Ld(t,e){const s=zd.get(t)?.[e==="b"?0:1];if(!s)return null;const[a,o,i,r,n]=s,c=Ko([a,o,i,r,l=>n(Sd(l))],0);return c&&{...c,cameraPos:[0,0,10],fov:37}}const{attach:Ed}=Js,{PI:Bo,sin:Ai,cos:Dd}=Math,Rd=Bo*2,uo=(t,e=0,s=0,a=0)=>Ed(t,new O,e,s,a);function $d(t){const e=uo(t.root);e.rotation.set(.19,0,-.17),e.scale.setScalar(.91);const s=uo(e),a=t.shader(`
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
      p.y+=.36*w-.18;`),o=new j(.53,1.1,4.17,128,100,!1);for(let r=0;r<3;r++){const n=t.mesh(s,o,a);n.rotation.y=r*1.93,n.scale.set(1-r*.15,1,1-r*.15)}t.dust(s,4e3,61,()=>{const r=t.rand()*4.25-2.125,n=(1-r*.23)*(.55+.55*t.rand()),c=t.rand()*Rd;return[.22*Ai(r*2.3)+n*Dd(c),r,n*Ai(c)]},"mix(accent(),mint(),f)*(.38+.6*line(local.y-a*3.2,7.))");for(const r of[-1,1]){const n=t.dial(e,1.62-r*.33,0,150);n.position.y=r*2.21,n.rotation.x=-Bo/2}const i=uo(e);return i.rotation.x=-Bo/2,t.dial(i,1.91,0,180),t.mesh(i,new Qe(1.74,128),t.shader(`
    float r=length(local.xy); gl_FragColor=vec4(mix(h,m,lock),.07+.31*ruling(r*6.)+.73*line(r-1.67,39.));`)),t.halo(e,2.45,"m","1.13+lock").position.set(-.32,0,.72),(r,n)=>{s.rotation.y=r*.12,i.position.y=n*3.2}}const Fd=new Map([["multiband_loupe",{c:["Tomogram Height","Spectral Band",.54,.62,$d]}]]);function qd(t,e){return Ko(Fd.get(t)?.[e],.3)}const Bd=[id,Ld,wd,qd];function Od(t,e){for(const s of Bd){const a=s(t,e);if(a)return a}return Wd(t,e)}function Wd(t,e){const s=new O,a=t.split("").reduce((h,p)=>h+p.charCodeAt(0),0),o=e==="b"?3:5,i=[],r=[],n=[],c=new Ye(.62,e==="b"?2:0),l=new it({color:e==="b"?16039288:8838399,emissive:e==="b"?7028498:1461368,emissiveIntensity:.75,metalness:.72,roughness:.22,wireframe:e==="c"});i.push(c),r.push(l);const d=new N(c,l);s.add(d);for(let h=0;h<o;h++){const p=new Ie(1.15+h*.36,.025,14,96),f=new it({color:h%2===0?15318652:9033471,emissive:h%2===0?3876107:1061455,emissiveIntensity:.45,metalness:.85,roughness:.2});i.push(p),r.push(f);const m=new N(p,f);m.rotation.set((a+h*29)%100*.03,h*.6,0),s.add(m),n.push(m)}return{root:s,cameraPos:[0,1.8,5.4],cameraLookAt:[0,0,0],fov:46,tuneLabel:"Primary Axis",tuneBLabel:"Phase Coupling",update(h){const p=Math.max(0,1-Math.hypot(h.tune01-.65,h.tuneB01-.5)*1.85),f=h.reducedMotion?0:h.t;return d.rotation.y=f*.55+h.tune01*Math.PI*2,d.rotation.x=h.tuneB01*Math.PI,l.emissiveIntensity=.5+p*1.2,n.forEach((m,u)=>{const v=u%2===0?1:-1;m.rotation.y=f*.22*v+h.tune01*Math.PI*(u+1)*.35,m.rotation.x=(1-p)*(.4+u*.25)+h.tuneB01*.5}),p},dispose(){i.forEach(h=>h.dispose()),r.forEach(h=>h.dispose())}}}const Hd=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Gd=`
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
`;class Vd{root=new O;domeGroup=new O;domeMat;mode="dome";frozenTime=0;constructor(){this.domeMat=new qt({color:14264428,transparent:!0,opacity:.24,blending:Lt,depthWrite:!1});const e=[],s=11.5;for(let o=0;o<12;o++){const i=o/12*Math.PI*2;for(let r=0;r<24;r++){const n=-.25+r/24*(Math.PI*.5+.25),c=-.25+(r+1)/24*(Math.PI*.5+.25);e.push(Math.cos(n)*Math.cos(i)*s,Math.sin(n)*s-1.5,Math.cos(n)*Math.sin(i)*s,Math.cos(c)*Math.cos(i)*s,Math.sin(c)*s-1.5,Math.cos(c)*Math.sin(i)*s)}}this.domeGroup.add(new as(new Re().setAttribute("position",new qe(e,3)),this.domeMat));const a=new N(new Vt(s*.98,s*1,96),new _a({color:16039288,transparent:!0,opacity:.22,side:ht,blending:Lt,depthWrite:!1}));a.rotation.x=Math.PI*.5,a.position.y=-3.4,this.domeGroup.add(a),this.domeGroup.visible=!0,this.root.add(this.domeGroup)}setMode(e){this.mode=e,this.domeGroup.visible=e==="dome"}getMode(){return this.mode}update(e,s,a=!1){const o=a?this.frozenTime:this.frozenTime=e,i=Math.max(0,Math.min(1,(s-.18)/.72));this.domeMat.color.setHex(i>.38?14264428:7522549),this.domeGroup.visible&&(this.domeGroup.rotation.y=o*.025)}dispose(){this.root.traverse(e=>{(e instanceof N||e instanceof ks||e instanceof Ce)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(s=>s.dispose()):e.material.dispose())}),this.root.clear()}}const Pa=Math.PI*2;class Nd{constructor(e){this.host=e,this.canvas=document.createElement("canvas"),this.canvas.className="mgs-3d-vector-hud",Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block"}),this.canvas.hidden=!0,this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize()}canvas;ctx;enabled=!1;history=[];setEnabled(e){this.enabled=e,this.canvas.hidden=!e,e&&this.resize()}isEnabled(){return this.enabled}resize(){const e=Math.max(2,this.host.clientWidth||1280),s=Math.max(2,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(e*a),this.canvas.height=Math.round(s*a)}render(e){const s=!!(e.gameplaySnap&&(e.gameplaySnap.active||e.gameplaySnap.burst01>.01)),a=!!(e.tactile&&(e.tactile.shiftTuning||e.tactile.rippleAge01<1));if(!this.enabled&&!s&&!a){this.canvas.hidden||(this.canvas.hidden=!0);return}this.canvas.hidden&&(this.canvas.hidden=!1,this.resize());const o=Math.min(window.devicePixelRatio||1,2),i=this.canvas.width/o,r=this.canvas.height/o,n=this.ctx;if(n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,i,r),!this.enabled){e.gameplaySnap&&Fo(n,i,r,e.gameplaySnap,e.warmth01),e.tactile&&zi(n,i,r,e.tactile,e.tuneA,e.tuneB,e.warmth01);return}this.history.push(e.lock01),this.history.length>72&&this.history.shift();const c=Math.max(0,Math.min(1,(e.warmth01-.18)/.72)),l=c>.38?"#f4bd78":"#8ee2ff",d=c>.38?"rgba(244, 189, 120, 0.30)":"rgba(142, 226, 255, 0.30)",h="#8be9c0",p=i*.5,f=r*.49,m=Math.min(i,r)*.35;n.save(),n.strokeStyle=d,n.lineWidth=1,n.beginPath(),n.arc(p,f,m,-.55,.55),n.stroke(),n.beginPath(),n.arc(p,f,m,Math.PI-.55,Math.PI+.55),n.stroke();const u=(e.orbitYaw*180/Math.PI%360+360)%360,v=e.orbitPitch*180/Math.PI;for(let T=-8;T<=8;T++){const S=T*.068,C=T%4===0,R=C?10:5;n.strokeStyle=C?l:d,n.beginPath(),n.moveTo(p+Math.cos(S)*(m+2),f+Math.sin(S)*(m+2)),n.lineTo(p+Math.cos(S)*(m+2+R),f+Math.sin(S)*(m+2+R)),n.moveTo(p-Math.cos(S)*(m+2),f+Math.sin(S)*(m+2)),n.lineTo(p-Math.cos(S)*(m+2+R),f+Math.sin(S)*(m+2+R)),n.stroke()}const g=-Math.PI*.5+(e.tuneA-.5)*1.8,b=Math.PI*.5+(e.tuneB-.5)*1.8,y=(T,S,C)=>{const R=p+Math.cos(T)*(m-6),oe=f+Math.sin(T)*(m-6),V=p+Math.cos(T)*(m+22),E=f+Math.sin(T)*(m+22);n.strokeStyle=C,n.lineWidth=1.6,n.beginPath(),n.moveTo(R,oe),n.lineTo(V,E),n.stroke(),n.fillStyle=C,n.beginPath(),n.arc(V,E,3,0,Pa),n.fill(),n.font="600 9.5px ui-monospace, monospace",n.fillText(S,V+(Math.cos(T)>=0?7:-58),E+3)};y(g,`A ${(e.tuneA*100).toFixed(0)}%`,l),y(b,`B ${(e.tuneB*100).toFixed(0)}%`,h);const x=i-210,w=92,k=186,I=54;n.fillStyle="rgba(4, 9, 17, 0.72)",n.fillRect(x,w,k,I),n.strokeStyle=d,n.lineWidth=1,n.strokeRect(x,w,k,I),n.font="600 9px ui-monospace, monospace",n.fillStyle=l,n.fillText(`AZ ${u.toFixed(1)}° · EL ${v.toFixed(1)}°`,x+8,w+13),n.strokeStyle=e.lock01>.8?h:l,n.lineWidth=1.5,n.beginPath(),this.history.forEach((T,S)=>{const C=x+8+S/71*(k-16),R=w+I-8-T*28;S===0?n.moveTo(C,R):n.lineTo(C,R)}),n.stroke();const P=Ir[e.minigameId]??"ZEISS 3D INSTRUMENT TELEMETRY";n.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="rgba(196, 224, 248, 0.84)",n.fillText(P,24,r-86),n.fillStyle=e.lock01>.82?h:l,n.fillText(`LIVE RESONANCE ${(e.lock01*100).toFixed(1)}% · VECTOR OVERLAY ACTIVE`,24,r-70),n.restore(),e.gameplaySnap&&Fo(n,i,r,e.gameplaySnap,e.warmth01),e.tactile&&zi(n,i,r,e.tactile,e.tuneA,e.tuneB,e.warmth01)}dispose(){this.canvas.remove()}}function zi(t,e,s,a,o,i,r){const n=Math.max(0,Math.min(1,(r-.18)/.72)),c=n>.38?"244, 189, 120":"142, 226, 255";if(t.save(),a.rippleAge01<1){const l=1-a.rippleAge01,d=a.rippleX01*e,h=a.rippleY01*s,p=10+a.rippleAge01*48;t.strokeStyle=`rgba(${c}, ${(l*.78).toFixed(2)})`,t.lineWidth=1.6,t.beginPath(),t.arc(d,h,p,0,Pa),t.stroke(),t.strokeStyle=`rgba(139, 233, 192, ${(l*.45).toFixed(2)})`,t.lineWidth=1,t.beginPath(),t.arc(d,h,p*.56,0,Pa),t.stroke()}if(a.shiftTuning){const l=a.pointerX01*e,d=a.pointerY01*s;t.strokeStyle=`rgba(${c}, 0.72)`,t.lineWidth=1.2,t.beginPath(),t.arc(l,d,24,0,Pa),t.moveTo(l-36,d),t.lineTo(l-10,d),t.moveTo(l+10,d),t.lineTo(l+36,d),t.moveTo(l,d-36),t.lineTo(l,d-10),t.moveTo(l,d+10),t.lineTo(l,d+36),t.stroke(),t.font="600 9.5px ui-monospace, monospace",t.fillStyle=n>.38?"#f4bd78":"#8ee2ff",t.fillText(`TUNE A ${Math.round(o*100)}% · B ${Math.round(i*100)}%`,l+30,d-14)}t.restore()}const fo={zeiss:0,cyanotype:1,infrared:2,prism_chromatic:3,oneiric_dream:4,chagall_gouache:15,spice_mirage:17};class Ud{constructor(e,s={}){this.host=e,this.cb=s,this.reducedMotionQuery=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,this.renderer=new Da({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(263951,1),this.renderer.toneMapping=Ra,this.renderer.toneMappingExposure=1.12,Object.assign(this.renderer.domElement.style,{width:"100%",height:"100%",display:"block"}),this.host.appendChild(this.renderer.domElement),this.scene=new Bt,this.scene.fog=new No(263951,.036),this.camera=new $a(46,16/9,.1,160),this.renderTarget=new ba(1280,720,{minFilter:xt,magFilter:xt,format:wn,type:ya,depthBuffer:!0}),this.postScene=new Bt,this.postCam=new Wi(-1,1,1,-1,0,1),this.postMat=new $e({vertexShader:Hd,fragmentShader:Gd,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.renderTarget.texture},uResolution:{value:new ot(1280,720)},uTime:{value:0},uWarmth:{value:.85},uLock:{value:0},uMode:{value:0},uModeB:{value:0},uBlend:{value:0}}}),this.postQuad=new N(new H(2,2),this.postMat),this.postScene.add(this.postQuad);const a=1400,o=new Float32Array(a*3),i=new Float32Array(a*3);for(let l=0;l<a;l++){const d=24+l*73%58,h=l*2.39996%(Math.PI*2),p=Math.acos(1-2*((l+.5)/a));o[l*3]=d*Math.sin(p)*Math.cos(h),o[l*3+1]=d*Math.cos(p),o[l*3+2]=d*Math.sin(p)*Math.sin(h);const f=l%3===0;i[l*3]=f?1:.72,i[l*3+1]=f?.88:.86,i[l*3+2]=f?.72:1}const r=new Re;r.setAttribute("position",new os(o,3)),r.setAttribute("color",new os(i,3));const n=new So({size:.16,vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1,blending:Lt});this.starPoints=new Ce(r,n),this.scene.add(this.starPoints),this.backdrop=new Vd,this.scene.add(this.backdrop.root),this.vectorHud=new Nd(this.host),this.ambientLight=new Sn(7177384,.75),this.keyLight=new Jt(16768944,1.85),this.keyLight.position.set(5,7,6),this.rimLight=new wo(7657727,2.2,28,1.4),this.rimLight.position.set(-5,3,-5),this.fillLight=new wo(15906155,1.4,24,1.5),this.fillLight.position.set(4,-3,3),this.scene.add(this.ambientLight,this.keyLight,this.rimLight,this.fillLight);const c=this.renderer.domElement;c.style.cursor="grab",this.onResizeBound=()=>this.resize(),this.onPointerDownBound=l=>{this.dragging=!0,this.shiftDrag=l.shiftKey||l.button===2,this.lastPtrX=l.clientX,this.lastPtrY=l.clientY;const d=c.getBoundingClientRect();d.width>0&&d.height>0&&(this.rippleX01=(l.clientX-d.left)/d.width,this.rippleY01=(l.clientY-d.top)/d.height,this.rippleAge01=0),c.style.cursor=this.shiftDrag?"crosshair":"grabbing",c.setPointerCapture?.(l.pointerId)},this.onPointerMoveBound=l=>{const d=c.getBoundingClientRect();if(d.width>0&&d.height>0&&(this.pointerX=(l.clientX-d.left)/d.width*2-1,this.pointerY=(l.clientY-d.top)/d.height*2-1),!this.dragging)return;const h=l.clientX-this.lastPtrX,p=l.clientY-this.lastPtrY;this.lastPtrX=l.clientX,this.lastPtrY=l.clientY,this.shiftDrag||l.shiftKey?this.cb.onDialDrag?.(h*.0028,-p*.0028):(this.orbitYaw-=h*.0065,this.orbitPitch=Math.max(-.95,Math.min(.95,this.orbitPitch+p*.0055)))},this.onPointerUpBound=()=>{this.dragging=!1,this.shiftDrag=!1,c.style.cursor="grab"},this.onWheelBound=l=>{l.preventDefault(),this.zoomScale=Math.max(.55,Math.min(1.85,this.zoomScale*(1+l.deltaY*.001)))},c.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),c.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("resize",this.onResizeBound),this.resize()}renderer;scene;camera;renderTarget;postScene;postCam;postMat;postQuad;starPoints;backdrop;vectorHud;ambientLight;keyLight;rimLight;fillLight;activeRig=null;minigameId="wave_shaper";slot="b";tune01=.38;tuneB01=.54;warmth01=.85;opticalGrade="zeiss";gameplaySnap=null;lastLock=0;pointerX=0;pointerY=0;rippleX01=.5;rippleY01=.5;rippleAge01=1;baseCamPos=new K(0,1.8,5.4);lookAtPos=new K(0,0,0);orbitYaw=0;orbitPitch=0;zoomScale=1;autoOrbit=!1;dragging=!1;shiftDrag=!1;lastPtrX=0;lastPtrY=0;active=!1;disposed=!1;rafId=0;elapsed=0;lastMs=0;reducedMotionQuery;onResizeBound;onPointerDownBound;onPointerMoveBound;onPointerUpBound;onWheelBound;loadConcept(e,s){this.disposeActiveRig(),this.minigameId=e,this.slot=s;const a=Od(e,s);return this.activeRig=a,this.scene.add(a.root),this.baseCamPos.set(a.cameraPos[0],a.cameraPos[1],a.cameraPos[2]),this.lookAtPos.set(a.cameraLookAt[0],a.cameraLookAt[1],a.cameraLookAt[2]),this.camera.fov=a.fov,this.camera.updateProjectionMatrix(),this.orbitYaw=0,this.orbitPitch=0,this.zoomScale=1,this.elapsed=0,{tuneLabel:a.tuneLabel,tuneBLabel:a.tuneBLabel}}getActiveKey(){return`${this.minigameId}:${this.slot}`}setParams(e,s,a){this.tune01=e,this.tuneB01=s,this.warmth01=a}setOpticalGrade(e){this.opticalGrade=e,this.postMat.uniforms.uMode.value=fo[e]??0}setOpticalAlchemy(e,s){this.postMat.uniforms.uModeB.value=fo[e]??0,this.postMat.uniforms.uBlend.value=Math.max(0,Math.min(1,s))}setBackdrop(e){this.backdrop.setMode(e)}setVectorsVisible(e){this.vectorHud.setEnabled(e)}setGameplaySnapshot(e){this.gameplaySnap=e}setAutoOrbit(e){this.autoOrbit=e}setCameraPreset(e){e==="hero"?this.setOrbit(0,0,1):e==="top"?this.setOrbit(.15,-.78,1.08):e==="macro"?this.setOrbit(.32,-.1,.64):e==="side"&&this.setOrbit(1.18,-.12,1.02)}setOrbit(e,s,a=1){this.orbitYaw=e,this.orbitPitch=Math.max(-.95,Math.min(.95,s)),this.zoomScale=Math.max(.55,Math.min(1.85,a))}findLockTarget(){if(!this.activeRig)return[.66,.52];let e=.5,s=.5,a=-1;const o=(i,r)=>this.activeRig.update({t:this.elapsed,tune01:i,tuneB01:r,warmth01:this.warmth01,pointerX:0,pointerY:0,reducedMotion:!0});for(let i=0;i<=10;i++)for(let r=0;r<=10;r++){const n=i/10,c=r/10,l=o(n,c);l>a&&(a=l,e=n,s=c)}for(let i=.05;i>=.008;i*=.45)for(let r=-2;r<=2;r++)for(let n=-2;n<=2;n++){const c=Math.max(0,Math.min(1,e+r*i)),l=Math.max(0,Math.min(1,s+n*i)),d=o(c,l);d>a&&(a=d,e=c,s=l)}return[e,s]}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const e=Math.max(2,this.host.clientWidth||1280),s=Math.max(2,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=e/s,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,s,!1);const o=Math.max(2,Math.round(e*a)),i=Math.max(2,Math.round(s*a));this.renderTarget.setSize(o,i),this.postMat.uniforms.uResolution.value.set(o,i),this.vectorHud.resize()}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.06,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e;const a=!!this.reducedMotionQuery?.matches;a||(this.elapsed+=s,this.autoOrbit&&!this.dragging&&(this.orbitYaw+=s*.34)),this.rippleAge01<1&&(this.rippleAge01=Math.min(1,this.rippleAge01+s*2.4));const o=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));this.keyLight.color.setRGB(.68+o*.32,.84+o*.04,1-o*.28),this.fillLight.color.setRGB(.42+o*.54,.68+o*.06,.96-o*.52),this.rimLight.color.setRGB(.45+o*.12,.84,1);const i=this.baseCamPos.clone().sub(this.lookAtPos).multiplyScalar(this.zoomScale),r=new kn().setFromVector3(i);if(r.theta+=this.orbitYaw+(a?0:Math.sin(this.elapsed*.22)*.05),r.phi=Math.max(.18,Math.min(Math.PI-.18,r.phi+this.orbitPitch)),i.setFromSpherical(r),this.camera.position.copy(this.lookAtPos).add(i),this.camera.lookAt(this.lookAtPos),this.starPoints.rotation.y=this.elapsed*.012,this.backdrop.update(this.elapsed,this.warmth01),this.activeRig){const n=this.activeRig.update({t:this.elapsed,tune01:this.tune01,tuneB01:this.tuneB01,warmth01:this.warmth01,pointerX:this.pointerX,pointerY:this.pointerY,reducedMotion:a});this.lastLock=Math.max(0,Math.min(1,n)),this.cb.onLockChange?.(this.lastLock)}this.renderer.setRenderTarget(this.renderTarget),this.renderer.render(this.scene,this.camera),this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uWarmth.value=o,this.postMat.uniforms.uLock.value=this.lastLock,this.postMat.uniforms.uMode.value=fo[this.opticalGrade]??0,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam),this.vectorHud.render({minigameId:this.minigameId,tuneA:this.tune01,tuneB:this.tuneB01,lock01:this.lastLock,warmth01:this.warmth01,orbitYaw:this.orbitYaw,orbitPitch:this.orbitPitch,elapsed:this.elapsed,gameplaySnap:this.gameplaySnap,tactile:{pointerX01:(this.pointerX+1)*.5,pointerY01:(this.pointerY+1)*.5,shiftTuning:this.dragging&&this.shiftDrag,rippleX01:this.rippleX01,rippleY01:this.rippleY01,rippleAge01:this.rippleAge01}})};disposeActiveRig(){this.activeRig&&(this.scene.remove(this.activeRig.root),this.activeRig.dispose(),this.activeRig=null)}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0,this.disposeActiveRig(),this.vectorHud.dispose(),this.backdrop.dispose(),this.renderTarget.dispose(),this.postQuad.geometry.dispose(),this.postMat.dispose(),this.starPoints.geometry.dispose(),this.starPoints.material.dispose();const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),e.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("resize",this.onResizeBound),this.renderer.dispose(),e.remove()}}const bt=Math.PI*2;function jd(t,e){const{shell:s,w:a,h:o,elapsed:i,warm:r,accent:n,subtle:c,prog:l}=e;if(s==="telemetry_arc"){const d=a*.5,h=o*.5,p=Math.min(a*.45,o*.56);t.save(),t.translate(d,h),t.strokeStyle=c,t.lineWidth=2,t.beginPath(),t.arc(0,0,p,Math.PI*.68,Math.PI*1.32),t.stroke(),t.strokeStyle=n,t.lineWidth=4,t.beginPath(),t.arc(0,0,p,Math.PI*1.32-Math.PI*.64*r,Math.PI*1.32),t.stroke(),t.strokeStyle=c,t.lineWidth=2,t.beginPath(),t.arc(0,0,p,-Math.PI*.32,Math.PI*.32),t.stroke(),t.strokeStyle="#8be9c0",t.lineWidth=4,t.beginPath(),t.arc(0,0,p,-Math.PI*.32,-Math.PI*.32+Math.PI*.64*l),t.stroke();for(let f=0;f<=16;f++){const m=Math.PI*.68+f/16*Math.PI*.64,u=-Math.PI*.32+f/16*Math.PI*.64,v=f%4===0?10:5;t.strokeStyle=f%4===0?n:c,t.lineWidth=1,t.beginPath(),t.moveTo(Math.cos(m)*(p+5),Math.sin(m)*(p+5)),t.lineTo(Math.cos(m)*(p+5+v),Math.sin(m)*(p+5+v)),t.moveTo(Math.cos(u)*(p+5),Math.sin(u)*(p+5)),t.lineTo(Math.cos(u)*(p+5+v),Math.sin(u)*(p+5+v)),t.stroke()}t.font="600 9.5px ui-monospace, monospace",t.textAlign="right",t.fillStyle=n,t.fillText(`H ${Math.round(e.warmth)}%`,Math.cos(Math.PI*1.18)*(p+16),Math.sin(Math.PI*1.18)*(p+16)),t.textAlign="left",t.fillStyle="#8be9c0",t.fillText(`LOCK ${Math.round(l*100)}%`,Math.cos(-Math.PI*.18)*(p+16),Math.sin(-Math.PI*.18)*(p+16)),t.restore();return}if(s==="polar_radar"){const d=a*.5,h=o*.5,p=Math.min(a,o)*.45,f=i*.55%bt;t.save(),t.translate(d,h);for(let m=1;m<=3;m++)t.strokeStyle=c,t.lineWidth=.8,t.beginPath(),t.arc(0,0,p*(.72+m*.1),0,bt),t.stroke();for(let m=0;m<18;m++){const u=f-m*.032,v=u-.035;t.strokeStyle=r>.38?`rgba(244, 189, 120, ${((1-m/18)*.28).toFixed(3)})`:`rgba(116, 224, 255, ${((1-m/18)*.3).toFixed(3)})`,t.lineWidth=24,t.beginPath(),t.arc(0,0,p*.96,v,u),t.stroke()}t.font="600 9px ui-monospace, monospace";for(let m=0;m<12;m++){const u=m/12*bt-Math.PI*.5,v=m*30;t.fillStyle=m%3===0?n:c,t.fillText(`${String(v).padStart(3,"0")}°`,Math.cos(u)*(p+14)-10,Math.sin(u)*(p+14)+3);const g=Math.abs(((f-u)%bt+bt)%bt);if(g<.7){const b=1-g/.7;t.fillStyle=`rgba(139, 233, 192, ${(b*.9).toFixed(2)})`,t.beginPath(),t.arc(Math.cos(u)*p*.96,Math.sin(u)*p*.96,3.6+b*2.5,0,bt),t.fill()}}t.restore();return}if(s==="synesthesia_ring"){const d=a*.5,h=o*.5,p=Math.min(a,o)*.43;t.save(),t.translate(d,h);const f=72;for(let m=0;m<f;m++){const u=m/f*bt,g=8+(.5+.5*Math.sin(u*6+i*2.4)*Math.cos(u*3-i*1.4))*(22+l*18),b=r>.38?32+Math.sin(u*2+i)*28+260*(1-l)*.25:188+Math.sin(u*3+i)*36;t.strokeStyle=`hsla(${b.toFixed(0)}, 88%, 72%, ${(.35+l*.52).toFixed(2)})`,t.lineWidth=2.2,t.beginPath(),t.moveTo(Math.cos(u)*p,Math.sin(u)*p),t.lineTo(Math.cos(u)*(p+g),Math.sin(u)*(p+g)),t.stroke()}t.strokeStyle=l>.78?"#8be9c0":n,t.lineWidth=1.6,t.beginPath(),t.arc(0,0,p-3,0,bt),t.stroke(),t.restore();return}if(s==="monolith_slit"){const d=Math.min(72,a*.068);t.save();for(const h of[-1,1]){const p=h<0?0:a-d,f=t.createLinearGradient(p,0,p+d,0);f.addColorStop(0,h<0?"rgba(9, 7, 10, 0.96)":"rgba(24, 16, 12, 0.78)"),f.addColorStop(1,h<0?"rgba(24, 16, 12, 0.78)":"rgba(9, 7, 10, 0.96)"),t.fillStyle=f,t.fillRect(p,0,d,o);const m=h<0?d-14:a-d+14;t.strokeStyle=r>.38?"rgba(244, 174, 88, 0.85)":"rgba(136, 218, 255, 0.85)",t.lineWidth=2.2,t.beginPath(),t.moveTo(m,54),t.lineTo(m,o-54),t.stroke();const u=(o-108)*(h<0?r:l);t.strokeStyle=h<0?n:"#8be9c0",t.lineWidth=4.2,t.beginPath(),t.moveTo(m,o-54),t.lineTo(m,o-54-u),t.stroke()}for(let h=0;h<28;h++){const p=(h*197+i*(22+h%5*7))%a,f=((h*89+Math.sin(i+h)*26)%o+o)%o;p>d*1.4&&p<a-d*1.4&&f>64&&f<o-64||(t.fillStyle=r>.38?"rgba(255, 206, 128, 0.55)":"rgba(168, 232, 255, 0.55)",t.beginPath(),t.arc(p,f,1.4+h%3*.6,0,bt),t.fill())}t.font="600 9.5px ui-monospace, monospace",t.fillStyle=n,t.fillText(`${e.code} · MONOLITH APERTURE · LOCK ${Math.round(l*100)}%`,d+14,o-18),t.restore()}}const Ls=Math.PI*2;class vo{constructor(e){this.stageFrame=e,this.overlayEl=document.createElement("div"),this.overlayEl.className="mgs-shell-overlay",this.overlayCanvas=document.createElement("canvas"),Object.assign(this.overlayCanvas.style,{width:"100%",height:"100%",display:"block"}),this.overlayEl.appendChild(this.overlayCanvas),this.overlayCtx=this.overlayCanvas.getContext("2d"),this.stageFrame.appendChild(this.overlayEl),this.onResizeBound=()=>this.resize(),window.addEventListener("resize",this.onResizeBound),this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)}shell="fullbleed";overlayEl;overlayCanvas;overlayCtx;onResizeBound;telemetry={code:"WAV-01",title:"Carina Wave Tuner",subtitle:"Harmonic Waveform Shaping",principle:"",warmth:85,clarity:.72,stageIndex:1,stageCount:3,stageProgress:.25};rafId=0;elapsed=0;lastMs=0;active=!0;disposed=!1;setShell(e){this.shell=e,this.stageFrame.dataset.layoutShell=e,this.resize(),window.dispatchEvent(new Event("resize"))}getShell(){return this.shell}setActive(e){this.active=e}updateTelemetry(e){this.telemetry={...this.telemetry,...e}}resize(){const e=Math.max(1,this.stageFrame.clientWidth||1280),s=Math.max(1,this.stageFrame.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.overlayCanvas.width=Math.round(e*a),this.overlayCanvas.height=Math.round(s*a)}loop=e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.06,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.active&&(this.elapsed+=s,this.shell!=="fullbleed"&&this.drawFrameOverlay())};drawFrameOverlay(){const e=this.overlayCtx,s=Math.min(window.devicePixelRatio||1,2),a=this.overlayCanvas.width/s,o=this.overlayCanvas.height/s;e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,a,o);const i=Math.max(0,Math.min(1,(this.telemetry.warmth-18)/72)),r=i>.38?"#f4bd78":"#94e4ff",n=i>.38?"rgba(244, 189, 120, 0.34)":"rgba(148, 228, 255, 0.34)",c=Math.max(.05,Math.min(1,this.telemetry.stageProgress));if(this.shell==="brass_ocular"){const l=a*.5,d=o*.5,h=Math.min(a,o)*.42;e.save(),e.fillStyle="rgba(2, 4, 9, 0.72)",e.beginPath(),e.rect(0,0,a,o),e.arc(l,d,h*1.03,0,Ls,!0),e.fill("evenodd"),e.translate(l,d),e.strokeStyle=n,e.lineWidth=1.4,e.beginPath(),e.arc(0,0,h,0,Ls),e.stroke(),e.beginPath(),e.arc(0,0,h*1.075,0,Ls),e.stroke();for(let p=0;p<180;p++){const f=p/180*Ls,m=p%15===0,u=p%5===0,v=m?13:u?7.5:3.5;e.strokeStyle=m?r:n,e.lineWidth=m?1.4:.8,e.beginPath(),e.moveTo(Math.cos(f)*(h*1.005),Math.sin(f)*(h*1.005)),e.lineTo(Math.cos(f)*(h*1.005+v),Math.sin(f)*(h*1.005+v)),e.stroke()}e.strokeStyle=r,e.lineWidth=3.2,e.lineCap="round",e.beginPath(),e.arc(0,0,h*1.075,-Math.PI/2,-Math.PI/2+Ls*c),e.stroke(),e.restore()}else if(this.shell==="blueprint_plate"){e.save(),e.strokeStyle=n,e.lineWidth=1,e.strokeRect(26,64,a-52,o-52-58);const d=64,h=o-26-20,p=26,f=a-26;for(let m=0;m<=32;m++){const u=p+(f-p)*m/32,v=m%4===0?9:4;e.strokeStyle=m%4===0?r:n,e.beginPath(),e.moveTo(u,d),e.lineTo(u,d+v),e.moveTo(u,h),e.lineTo(u,h-v),e.stroke()}for(let m=0;m<=16;m++){const u=d+(h-d)*m/16,v=m%4===0?9:4;e.strokeStyle=m%4===0?r:n,e.beginPath(),e.moveTo(p,u),e.lineTo(p+v,u),e.moveTo(f,u),e.lineTo(f-v,u),e.stroke()}e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=r,e.fillText(`PLATE ${this.telemetry.code} · PALOMAR ASTROMETRIC GRID · EPOCH +41,802 YR`,p+10,h-8),e.restore()}else this.shell!=="fullbleed"&&jd(e,{shell:this.shell,w:a,h:o,elapsed:this.elapsed,warm:i,accent:r,subtle:n,prog:c,code:this.telemetry.code,title:this.telemetry.title,warmth:this.telemetry.warmth,stageIndex:this.telemetry.stageIndex,stageCount:this.telemetry.stageCount})}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.onResizeBound),this.overlayEl.remove()}}function Yd(t,e){const s=t<720||e<460;return{compact:s,cx:s?t*.36:t*.33,cy:e*.5,r:Math.min(t*(s?.27:.24),e*.34)}}function Xd(t,e,s,a,o,i){const{cx:r,cy:n,r:c}=Yd(e,s);t.fillStyle="rgba(3, 6, 12, 0.84)",t.fillRect(0,0,e,s),t.strokeStyle="rgba(170, 206, 236, 0.08)",t.lineWidth=1,t.beginPath(),t.moveTo(r-c*1.42,n),t.lineTo(r+c*1.42,n),t.moveTo(r,n-c*1.32),t.lineTo(r,n+c*1.32),t.stroke(),Zr(t,r,n,c,a,o,i,!0);const l=Math.max(24,e*.035),d=s-Math.max(26,s*.05);t.textAlign="left",t.font="10px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle="rgba(126, 200, 232, 0.85)",t.fillText("02 // DEEP TIME",l,d-15),t.fillStyle="rgba(226, 236, 246, 0.92)",t.fillText("41,802 YEARS ELAPSED · 1,417 PRIOR COPIES",l,d)}const Li=Math.PI*2,It={transparent:!0,depthWrite:!1,blending:Lt,toneMapped:!1};function Zd(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),s=e.createRadialGradient(64,64,0,64,64,64);return[1,.52,.22,.09,.03,0].forEach((a,o)=>s.addColorStop(o/5,`rgba(255,255,255,${a})`)),e.fillStyle=s,e.fillRect(0,0,128,128),new xo(t)}function go(t,e,s){const a=new O;a.position.x=s;const o=new N(new We(.32,28,20),new _a({color:16770224})),i=new Gi({...It,map:t,color:16758878,opacity:.85}),r=new Wo(i);r.scale.setScalar(2.25),o.add(r),a.add(o);const n=new N(new Ie(.84,.02,8,96,Math.PI*1.45),e),c=new N(new Ie(1.06,.014,8,96,Math.PI*1.65),new _a({...It,color:16040052,opacity:.72})),l=new as(nr(1.22,72,.1,0),new qt({...It,color:8308968,opacity:.5}));return a.add(n,c,l),{group:a,glow:r,update(d){n.rotation.set(d*.24,d*.18,d*.32),c.rotation.set(-d*.19,d*.28,-d*.16),l.rotation.z=-d*.12,r.scale.setScalar(2.2+Math.sin(d*2.1)*.22)}}}function Kd(t){const e=new O,s=new O,a=new O,o=new O;e.add(s,a,o);const i=new it({color:1712947,metalness:.76,roughness:.3}),r=new it({color:1054500,metalness:.82,roughness:.36}),n=new it({color:15119468,metalness:.78,roughness:.25}),c=new N(new j(2.14,2.14,.24,56),i);c.rotation.z=Math.PI/2,c.position.x=-.15,s.add(c);const l=new N(new Ie(2.18,.052,12,96),n);l.rotation.y=Math.PI/2,l.position.x=-.15;const d=new N(new Ie(1.94,.025,8,96),n);d.rotation.y=Math.PI/2,d.position.x=-.28,s.add(l,d);for(let E=0;E<12;E++){const W=E/12*Li,U=new N(new j(.055,.055,.08,6),n);U.rotation.z=Math.PI/2,U.position.set(-.29,Math.sin(W)*2.06,Math.cos(W)*2.06),s.add(U)}const h=[];for(let E=-5;E<=5;E++){const W=E*.34,U=2*Math.sqrt(Math.max(.08,1.9*1.9-W*W)),ee=new N(new Q(.18,.075,U),r);ee.position.set(-.34,W,0),ee.rotation.z=.34,s.add(ee),h.push(ee)}const p=[],f=22,m=[];for(let E=0;E<f;E++){const U=-1.68+E/(f-1)*3.36,ee=Math.sin(E*2.35)*1.08;m.push({y:U,z:ee,phase:E*.37%1,speed:.45+E%4*.08}),E%2===0&&p.push(-3.7,U,ee,-.46,U*.92,ee*.92)}s.add(new as(new Re().setAttribute("position",new qe(p,3)),new qt({...It,color:9229048,opacity:.34})));const u=new Float32Array(f*3),v=new Re().setAttribute("position",new os(u,3));s.add(new Ce(v,new So({...It,map:t,size:.24,color:12446463,opacity:.9})));const g=[];for(let E=0;E<6;E++){const W=new Gi({...It,map:t,color:12774655,opacity:.5}),U=new Wo(W),ee=E*1.04+.3,le=.65+E%3*.45;U.position.set(-.44,Math.sin(ee)*le,Math.cos(ee)*le),U.scale.setScalar(.35),s.add(U),g.push({sp:U,mat:W,phase:E*1.1})}const b=go(t,n,1.92);s.add(b.group);const y=[-.95,-.22,.5],x=[2.1,1.98,1.88];y.forEach((E,W)=>{const U=new N(W===0?new Ie(x[W]*.72,.46,10,48):new j(x[W],x[W],.14,48),W===2?r:i);W===0?U.rotation.y=Math.PI/2:U.rotation.z=Math.PI/2,U.position.x=E,a.add(U);const ee=new N(new Ie(x[W],W===1?.04:.03,10,96),n);ee.rotation.y=Math.PI/2,ee.position.x=E,a.add(ee)});for(let E=0;E<4;E++){const W=E/4*Li+Math.PI*.25,U=new N(new j(.035,.035,1.65,10),n);U.rotation.z=Math.PI/2,U.position.set(-.22,Math.sin(W)*1.86,Math.cos(W)*1.86),a.add(U)}const w=[],k=16,I=[];for(let E=0;E<k;E++){const W=-.82+E/(k-1)*1.64,U=Math.sin(E*1.9)*.62;I.push({y:W,z:U,phase:E*.29%1}),w.push(-3.6,W*1.15,U*1.15,-.32,W*.72,U*.72)}a.add(new as(new Re().setAttribute("position",new qe(w,3)),new qt({...It,color:9098490,opacity:.4})));const P=new Float32Array(k*3),T=new Re().setAttribute("position",new os(P,3));a.add(new Ce(T,new So({...It,map:t,size:.22,color:12445951,opacity:.88})));const S=go(t,n,1.98);a.add(S.group);const C=new N(new We(2.05,48,32,Math.PI*.5,Math.PI),new it({color:1449774,metalness:.78,roughness:.32,side:ht}));C.rotation.y=Math.PI,C.position.x=.75,o.add(C);const R=new N(new Ie(2.05,.055,12,96),n);R.rotation.y=Math.PI/2,R.position.x=.75,o.add(R);for(let E=-2;E<=2;E++){const W=new N(new Ie(2.08,.018,6,48,Math.PI),n);W.rotation.set(E*.42,Math.PI*.5,0),W.rotation.order="XYZ",W.position.x=.75,o.add(W)}for(let E=0;E<9;E++){const W=-1.55+E/8*3.1,U=W>=0?1:-1,ee=new Oi(new K(-3.7,W*.8,Math.sin(E*1.4)*.8),new K(-1.35,W*.85,Math.sin(E*1.4)*.8),new K(-.35,W*1.1+U*1.25,Math.sin(E*1.4)*1.1));o.add(new ks(new Re().setFromPoints(ee.getPoints(28)),new qt({...It,color:9492218,opacity:.42})))}const oe=go(t,n,1.32);o.add(oe.group);const V={left:new K,barrier:new K,core:new K};return{root:e,anchors:V,update(E,W,U,ee){if(s.visible=W==="baffle",a.visible=W==="vault",o.visible=W==="hemisphere",s.visible){s.rotation.set(.16+ee*.3,.46+U*.4+Math.sin(E*.24)*.08,.03),h.forEach((le,ge)=>{le.rotation.z=.34+Math.sin(E*1.1+ge*.18)*.075});for(let le=0;le<f;le++){const ge=m[le],Fe=(E*ge.speed+ge.phase)%1;u[le*3]=-3.7+Fe*3.24,u[le*3+1]=ge.y*(1-Fe*.08),u[le*3+2]=ge.z*(1-Fe*.08)}v.attributes.position.needsUpdate=!0;for(const le of g){const ge=Math.pow(Math.max(0,Math.sin(E*2.6+le.phase)),4);le.mat.opacity=.12+ge*.78,le.sp.scale.setScalar(.24+ge*.34)}b.update(E),s.updateMatrixWorld(!0),V.left.set(-2.5,-1.1,0).applyMatrix4(s.matrixWorld),V.barrier.set(-.15,2.35,0).applyMatrix4(s.matrixWorld),V.core.set(1.92,-1.45,0).applyMatrix4(s.matrixWorld)}else if(a.visible){a.rotation.set(.16+ee*.3,-.42+U*.4+Math.sin(E*.22)*.08,.03);for(let le=0;le<k;le++){const ge=I[le],Fe=(E*.5+ge.phase)%1;P[le*3]=-3.6+Fe*3.28,P[le*3+1]=ge.y*(1.15-Fe*.43),P[le*3+2]=ge.z*(1.15-Fe*.43)}T.attributes.position.needsUpdate=!0,S.update(E),a.updateMatrixWorld(!0),V.left.set(-2.55,-1.15,0).applyMatrix4(a.matrixWorld),V.barrier.set(-.22,2.25,0).applyMatrix4(a.matrixWorld),V.core.set(1.98,-1.45,0).applyMatrix4(a.matrixWorld)}else o.rotation.set(.18+ee*.3,-.42+U*.4+Math.sin(E*.2)*.08,.04),oe.update(E),o.updateMatrixWorld(!0),V.left.set(-2.6,1.35,0).applyMatrix4(o.matrixWorld),V.barrier.set(-.2,2.2,0).applyMatrix4(o.matrixWorld),V.core.set(1.32,-1.5,0).applyMatrix4(o.matrixWorld)}}}class Qd{host;renderer;c2dCanvas;c2d;scene=new Bt;camera=new $a(34,16/9,.2,120);glowMap;epochMatrix;boundaryRig;proposal="original";active=!1;disposed=!1;rafId=0;lastMs=0;elapsed=0;epochRunStartMs=0;timeScale=1;dragging=!1;dragX=0;dragY=0;az=0;el=0;targetAz=0;targetEl=0;width=1280;height=720;dpr=1;_proj=new K;onResizeBound=()=>this.resize();onDownBound=e=>{!this.active||!this.isBoundary()||(this.dragging=!0,this.dragX=e.clientX,this.dragY=e.clientY)};onMoveBound=e=>{this.dragging&&(this.targetAz+=(e.clientX-this.dragX)*.0065,this.targetEl=ie.clamp(this.targetEl+(e.clientY-this.dragY)*.0055,-.8,.8),this.dragX=e.clientX,this.dragY=e.clientY)};onUpBound=()=>{this.dragging=!1};constructor(e){this.host=e,this.renderer=new Da({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Ra,this.renderer.toneMappingExposure=1.1,this.renderer.setClearColor(0,0),Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.c2dCanvas=document.createElement("canvas"),Object.assign(this.c2dCanvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.c2d=this.c2dCanvas.getContext("2d"),this.host.append(this.renderer.domElement,this.c2dCanvas),this.scene.add(new Go(16772825,6056066,1.35));const s=new Jt(16772041,3.8);s.position.set(4,6,4.5),this.scene.add(s);const a=new Jt(8965360,2.2);a.position.set(-5,2,3),this.scene.add(a),this.glowMap=Zd(),this.epochMatrix=Kr(),this.boundaryRig=Kd(this.glowMap),this.scene.add(this.boundaryRig.root),window.addEventListener("resize",this.onResizeBound),window.addEventListener("pointerdown",this.onDownBound),window.addEventListener("pointermove",this.onMoveBound),window.addEventListener("pointerup",this.onUpBound),this.resize()}setProposal(e){const s=this.proposal!==e;this.proposal=e,s&&(this.epochRunStartMs=performance.now(),this.targetAz=0,this.targetEl=0,this.az=0,this.el=0),this.setActive(e!=="original")}setTimeScale(e){this.timeScale=Number.isFinite(e)?ie.clamp(e,.1,2.5):1}replayEpochs(){this.epochRunStartMs=performance.now()}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.epochRunStartMs===0&&(this.epochRunStartMs=this.lastMs),this.rafId=requestAnimationFrame(this.loop)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.host.style.background="",this.c2d.clearRect(0,0,this.width,this.height),this.renderer.clear()))}resize(){if(this.disposed)return;const e=Math.max(1,this.host.clientWidth||window.innerWidth||1280),s=Math.max(1,this.host.clientHeight||window.innerHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=s,this.dpr=a,this.renderer.setDrawingBufferSize(e,s,a),this.c2dCanvas.width=Math.round(e*a),this.c2dCanvas.height=Math.round(s*a),this.camera.aspect=e/s,this.camera.updateProjectionMatrix()}isBoundary(){return this.proposal==="boundary_baffle_wall"||this.proposal==="boundary_baffle_vault"||this.proposal==="boundary_baffle_hemisphere"}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.05,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=s*this.timeScale;const a=1-Math.exp(-6*s);this.az+=(this.targetAz-this.az)*a,this.el+=(this.targetEl-this.el)*a;const o=this.width<720||this.height<460,i=this.isBoundary(),r=o?.36:.33;this.camera.position.set(0,0,14.4),this.camera.aspect=this.width/Math.max(1,this.height),this.camera.updateProjectionMatrix(),this.camera.projectionMatrix.elements[8]=1-2*r,this.boundaryRig.root.visible=i;const n=this.c2d;if(n.setTransform(this.dpr,0,0,this.dpr,0,0),n.clearRect(0,0,this.width,this.height),this.proposal==="epochs_matrix_breath"){this.host.style.background="";const c=Math.max(0,(e-this.epochRunStartMs)/1e3*this.timeScale);Xd(n,this.width,this.height,this.elapsed,c,this.epochMatrix)}else if(i){this.host.style.background="rgba(3, 6, 12, 0.90)";const c=this.proposal==="boundary_baffle_wall"?"baffle":this.proposal==="boundary_baffle_vault"?"vault":"hemisphere";this.boundaryRig.update(this.elapsed,c,this.az,this.el),this.drawBoundaryAnnotations(n,c)}else this.host.style.background="";this.renderer.render(this.scene,this.camera)};project(e){return this._proj.copy(e).project(this.camera),{x:(this._proj.x+1)*.5*this.width,y:(1-this._proj.y)*.5*this.height}}drawTag(e,s,a,o,i,r,n="left",c=1){if(c<=.04)return;const l=this.width*.64,d=this.project(s),h=Math.min(l-(n==="left"?124:10),Math.max(24,d.x+i)),p=Math.min(this.height-48,Math.max(36,d.y+r));e.save(),e.globalAlpha=c,e.strokeStyle=o.replace("1)","0.45)"),e.lineWidth=.95,e.beginPath(),e.moveTo(d.x,d.y),e.lineTo(h+(n==="right"?4:-4),p-3),e.stroke(),e.font="600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign=n,e.fillStyle="rgba(2, 6, 12, 0.88)",e.fillText(a,h+1,p+1),e.fillStyle=o,e.fillText(a,h,p),e.restore()}drawCaption(e,s,a){const o=Math.max(24,this.width*.035),i=this.height-Math.max(26,this.height*.05);e.textAlign="left",e.font="10px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(126, 200, 232, 0.82)",e.fillText(s,o,i-15),e.fillStyle="rgba(226, 236, 246, 0.92)",e.fillText(a,o,i)}drawBoundaryAnnotations(e,s){const{anchors:a}=this.boundaryRig;s==="baffle"?(this.drawTag(e,a.left,"OUTSIDE SKY · BLOCKED","rgba(148, 214, 248, 1)",-12,18,"center"),this.drawTag(e,a.barrier,"SEALED BULKHEAD","rgba(235, 198, 138, 1)",0,-14,"center"),this.drawTag(e,a.core,"INWARD ONLY","rgba(255, 224, 162, 1)",10,14,"center")):s==="vault"?(this.drawTag(e,a.left,"OUTSIDE SKY · BLOCKED","rgba(148, 214, 248, 1)",-12,18,"center"),this.drawTag(e,a.barrier,"3-STAGE BAFFLE","rgba(235, 198, 138, 1)",0,-14,"center"),this.drawTag(e,a.core,"INWARD CORE","rgba(255, 224, 162, 1)",10,14,"center")):(this.drawTag(e,a.left,"OUTSIDE SKY · SHIELDED","rgba(148, 214, 248, 1)",-16,-12,"center"),this.drawTag(e,a.barrier,"BLACKOUT SHELL","rgba(235, 198, 138, 1)",0,-14,"center"),this.drawTag(e,a.core,"INWARD ONLY","rgba(255, 224, 162, 1)",0,18,"center")),this.drawCaption(e,"04 // CARETAKER BOUNDARY","OVERSEER BLIND OUTSIDE HULL")}dispose(){this.disposed||(this.setActive(!1),this.disposed=!0,window.removeEventListener("resize",this.onResizeBound),window.removeEventListener("pointerdown",this.onDownBound),window.removeEventListener("pointermove",this.onMoveBound),window.removeEventListener("pointerup",this.onUpBound),this.scene.traverse(e=>{(e instanceof N||e instanceof ks||e instanceof Ce)&&(e.geometry?.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(a=>a?.dispose()))}),this.glowMap.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove(),this.c2dCanvas.remove())}}class Jd{constructor(e,s,a,o,i,r){this.appRoot=e,this.optics=a,this.minigameHost=o,this.wakeupCanvas=i,this.dreamWorld=r}cosmicHost=null;cosmic=null;proposalHost=null;proposals=null;overlayHost=null;overlay=null;siblingHost=null;siblingRenderer=null;walkHost=null;walk=null;mgShell=null;mg3dHost=null;mg3d=null;mg2dHost=null;mg2d=null;mgConceptPaused=!1;transitions=null;lastBiome=null;lastCosmicMount=null;apertureTransitionActive=!1;titleBlackHolePreview=!1;sync(e,s){this.syncTitleBlackHole(e),this.syncOverseerProposals(e,s),this.syncSiblingProposals(e,s),this.syncCosmic(e,s),this.syncOverlay(e,s),this.syncMinigame(e,s),this.syncDreamWalk(e,s),s.imageGrade!=="original"?(this.appRoot.dataset.ltImageGrade=s.imageGrade,this.appRoot.style.setProperty("--lt-grade-strength",String(s.gradeStrength/100))):(delete this.appRoot.dataset.ltImageGrade,this.appRoot.style.removeProperty("--lt-grade-strength"))}setTitleBlackHolePreview(e){this.titleBlackHolePreview=e,this.optics?.setTitleHorizonActive?.(e,{scale:.7,offsetYawDeg:18,zeissTint:.42,speed:1.2})}syncTitleBlackHole(e){e.id!=="title"&&this.titleBlackHolePreview&&(this.titleBlackHolePreview=!1,this.optics?.setTitleHorizonActive?.(!1))}ensureProposals(e){if(this.proposalHost||(this.proposalHost=document.createElement("div"),this.proposalHost.className="lt-proposal-host"),this.proposalHost.parentElement!==e){const s=e.querySelector("#wakeup-canvas-mount");s&&s.nextSibling?e.insertBefore(this.proposalHost,s.nextSibling):e.appendChild(this.proposalHost)}return this.proposals||(this.proposals=new Qd(this.proposalHost)),this.proposals}setWakeupCanvasOpacity(e){const s=this.appRoot.querySelector("#wakeup-canvas-mount");s&&(s.style.opacity=e?"0":"")}syncOverseerProposals(e,s){if(this.apertureTransitionActive)return;const a=this.appRoot.querySelector("#boot-screen"),o=e.id==="overseer_briefing",i=o?s.overseerProposal:"original";if(!o||i==="original"||!a){this.proposals?.setProposal("original"),this.proposalHost&&(this.proposalHost.style.display="none",this.proposalHost.classList.remove("is-screen-blend","is-transition-top")),this.setWakeupCanvasOpacity(!1),o&&e.briefingPhase==="anim_aperture"&&(this.appRoot.querySelector("#optics-layer")?.classList.remove("hidden"),this.optics?.setAmbientDrift(!0),this.optics?.setTitleHorizonActive?.(!1),this.optics?.setActive(!0));return}const r=this.ensureProposals(a),n=En(i),c=Dn(i);this.setWakeupCanvasOpacity(n),this.proposalHost&&(this.proposalHost.style.display="block",this.proposalHost.style.opacity=String(s.cosmicOpacity/100),this.proposalHost.classList.toggle("is-screen-blend",c),this.proposalHost.classList.remove("is-transition-top")),r.setTimeScale(s.cosmicSpeed),r.setProposal(i)}previewApertureToTitle(e,s){const a=this.appRoot.querySelector("#prologue-convo-ribbon");a?.classList.add("is-dissolving"),this.setWakeupCanvasOpacity(!1),this.appRoot.querySelector("#optics-layer")?.classList.remove("hidden"),this.optics?.setAmbientDrift(!0),this.optics?.setTitleHorizonActive?.(!1),this.optics?.setActive(!0),this.apertureTransitionActive=!0,this.wakeupCanvas?.triggerApertureDismiss(),this.wakeupCanvas?.setActive(!0),window.setTimeout(()=>{this.apertureTransitionActive=!1,a?.classList.remove("is-dissolving"),s()},1850)}ensureCosmic(e){return this.cosmicHost||(this.cosmicHost=document.createElement("div"),this.cosmicHost.className="lt-live-cosmic-host"),this.lastCosmicMount!==e&&(e.prepend(this.cosmicHost),this.lastCosmicMount=e,this.cosmic?.resize(!0)),this.cosmic||(this.cosmic=new jl(this.cosmicHost)),this.cosmic}syncCosmic(e,s){let a="original",o=null;if(e.id==="hibernation"&&(a=s.cryoSubject,o=this.appRoot.querySelector(".hibernation-interlude")),a==="original"||!o){this.cosmic?.setActive(!1),this.cosmicHost&&(this.cosmicHost.style.display="none");return}const i=this.ensureCosmic(o);this.cosmicHost&&(this.cosmicHost.style.display="block",this.cosmicHost.style.opacity=String(s.cosmicOpacity/100)),i.configure({subject:a,mode:"hibernation",transparentBg:!0,frameAlignment:"center",zeissTint:.85},!1),i.setTimeScale(s.cosmicSpeed),i.setActive(!0)}syncSiblingProposals(e,s){const a=this.appRoot.querySelector("#optics-layer"),o=e.id==="sibling_comms",i=o?s.siblingOverlay:"none";if(!o||i==="none"||!a){this.siblingRenderer?.setProposal("none"),this.siblingHost&&(this.siblingHost.style.display="none");return}this.siblingHost||(this.siblingHost=document.createElement("div"),this.siblingHost.className="lt-sibling-host"),this.siblingHost.parentElement!==a&&a.appendChild(this.siblingHost),this.siblingRenderer||(this.siblingRenderer=new Rn(this.siblingHost,this.appRoot)),this.siblingHost.style.display="block",this.siblingRenderer.setWarmth(e.warmthPct),this.siblingRenderer.setSpeed(s.cosmicSpeed),this.siblingRenderer.setOpacity(s.overlayOpacity/100),this.siblingRenderer.setProposal(i)}syncOverlay(e,s){const o={intake:s.dreamPortraitOverlay,overseer_audit:s.overseerOverlay,sky_optics:s.skyOverlay,dream_dialogue:s.dreamPortraitOverlay,hibernation:s.cryoOverlay}[e.id]??"none";if(o==="none"){this.overlay?.setKind("none"),this.overlayHost&&(this.overlayHost.style.display="none");return}this.overlayHost||(this.overlayHost=document.createElement("div"),this.overlayHost.className="lt-live-overlay-host",(this.appRoot.querySelector(".stage")??this.appRoot).appendChild(this.overlayHost),this.overlay=new O0(this.overlayHost,!1)),this.overlayHost.style.display="block",this.overlayHost.style.opacity=String(s.overlayOpacity/100),this.overlayHost.dataset.section=e.id,this.overlay.setWarmth(e.warmthPct),this.overlay.setKind(o)}hideMinigameConcepts(){this.mg3d?.setActive(!1),this.mg3dHost&&(this.mg3dHost.style.display="none"),this.mg2d?.setActive(!1),this.mg2dHost&&(this.mg2dHost.style.display="none"),this.mgConceptPaused&&(this.mgConceptPaused=!1,this.minigameHost?.setPaused(!1))}syncMinigame(e,s){const a=this.appRoot.querySelector("#minigame-layer");if(!a||e.id!=="minigame"||!e.activeMinigameId){this.hideMinigameConcepts(),this.clearMinigameShell();return}const o=e.activeMinigameId,i=Ks(o),r=this.minigameHost?.getActiveMinigame(),n=i.choices.find(c=>c.key===s.minigameView);if(n?.liveVariantMode){if(this.hideMinigameConcepts(),r?.setVisualMode?.(n.liveVariantMode),s.minigameShell==="fullbleed"){this.clearMinigameShell();return}this.mgShell||(this.mgShell=new vo(a)),a.style.setProperty("--lt-shell-opacity",String(s.minigameShellOpacity/100)),this.mgShell.updateTelemetry({code:i.code,title:i.title,group:i.group,warmth:e.warmthPct}),this.mgShell.setShell(s.minigameShell);return}if(s.minigameView==="hybrid"&&i.hybrid){if(this.hideMinigameConcepts(),r?.setVisualMode?.("3d_hybrid"),s.minigameShell==="fullbleed"){this.clearMinigameShell();return}this.mgShell||(this.mgShell=new vo(a)),a.style.setProperty("--lt-shell-opacity",String(s.minigameShellOpacity/100));const c=r?.getSolvabilityHarness?.().getDiagnostics();this.mgShell.updateTelemetry({code:i.code,title:i.title,group:i.group,warmth:e.warmthPct,stageIndex:c?.stage??1,stageCount:c?.stageCount??3,stageProgress:c?.stageProgress??0}),this.mgShell.setShell(s.minigameShell);return}if(r?.setVisualMode?.("classic"),s.minigameView==="b"||s.minigameView==="c"){this.clearMinigameShell(),this.mg2d?.setActive(!1),this.mg2dHost&&(this.mg2dHost.style.display="none"),this.mgConceptPaused||(this.mgConceptPaused=!0,this.minigameHost?.setPaused(!0)),this.mg3dHost||(this.mg3dHost=document.createElement("div"),this.mg3dHost.className="lt-mg-concept-host",a.appendChild(this.mg3dHost)),this.mg3dHost.style.display="block",this.mg3d||(this.mg3d=new Ud(this.mg3dHost)),this.mg3d.getActiveKey()!==`${o}:${s.minigameView}`&&this.mg3d.loadConcept(o,s.minigameView),this.mg3d.setParams(.42,.54,e.warmthPct/100),this.mg3d.setOpticalGrade(s.minigameGrade),this.mg3d.setAutoOrbit(!1),this.mg3d.setActive(!0),this.mg3d.resize();return}if(s.minigameView==="d"){this.clearMinigameShell(),this.mg3d?.setActive(!1),this.mg3dHost&&(this.mg3dHost.style.display="none"),this.mgConceptPaused||(this.mgConceptPaused=!0,this.minigameHost?.setPaused(!0)),this.mg2dHost||(this.mg2dHost=document.createElement("div"),this.mg2dHost.className="lt-mg-concept-2d-host",a.appendChild(this.mg2dHost)),this.mg2dHost.style.display="block",this.mg2d||(this.mg2d=new X0(this.mg2dHost)),this.mg2d.setInstrument(o),this.mg2d.setParams(.42,.54,e.warmthPct/100),this.mg2d.setActive(!0);return}if(this.hideMinigameConcepts(),s.minigameShell==="fullbleed"){this.clearMinigameShell();return}this.mgShell||(this.mgShell=new vo(a)),a.style.setProperty("--lt-shell-opacity",String(s.minigameShellOpacity/100)),this.mgShell.updateTelemetry({code:i.code,title:i.title,group:i.group,warmth:e.warmthPct}),this.mgShell.setShell(s.minigameShell)}clearMinigameShell(){const e=this.appRoot.querySelector("#minigame-layer");e?.style.removeProperty("--lt-shell-opacity"),this.mgShell&&(this.mgShell.setShell("fullbleed"),e?.removeAttribute("data-layout-shell"),this.mgShell.dispose(),this.mgShell=null)}syncDreamWalk(e,s){const a=this.appRoot.querySelector("#dream-layer");if(e.id!=="dream_hub"||!a){this.dreamWorld?.setTemplePreview(null),this.appRoot.removeAttribute("data-lt-dream-3d"),this.walk?.setActive(!1),this.walkHost&&(this.walkHost.style.display="none");return}if(s.dreamBiome==="original_2d"&&s.dreamAtmosphere==="none"&&s.dreamLens===0&&!s.dreamSplitCompare&&(s.dreamFilter==="filmic_clean"||s.dreamFilter==="velvet_phosphene")){this.appRoot.removeAttribute("data-lt-dream-3d"),this.walk?.setActive(!1),this.walkHost&&(this.walkHost.style.display="none"),this.dreamWorld?.setTemplePreview({effectId:s.dreamFilter==="filmic_clean"?"none":"velvet_phosphene",intensity:s.dreamFilterIntensity/100,autoGlide:s.dreamAutoGlide,timeScale:s.dreamSpeed});return}this.dreamWorld?.setTemplePreview(null);const i=s.dreamBiome==="original_2d"?"floating_cloud_temple":s.dreamBiome;this.appRoot.setAttribute("data-lt-dream-3d","1"),this.walkHost||(this.walkHost=document.createElement("div"),this.walkHost.className="lt-live-walk-host",a.prepend(this.walkHost),this.walk=new B0(this.walkHost)),this.walkHost.style.display="block",this.lastBiome!==i&&(this.lastBiome=i,this.walk.loadScene("open_hub",i,!1)),this.walk.setFilter(s.dreamFilter),this.walk.setIntensity(s.dreamFilterIntensity/100),this.walk.setSplitCompare(s.dreamSplitCompare?.5:0),this.walk.setAtmosphereFx(s.dreamAtmosphere),this.walk.setPrismFold(s.dreamLens),this.walk.setAutoGlide(s.dreamAutoGlide),this.walk.setTimeScale(s.dreamSpeed),this.walk.setWarmth(e.warmthPct),this.walk.setActive(!0)}playTransition(e){this.transitions||(this.transitions=new Cn(document.body,{switchStage:()=>{}})),this.transitions.play(e)}replayAnimation(e,s){if(e.id==="overseer_briefing"&&e.briefingPhase==="anim_epochs"){s.overseerProposal==="original"?this.wakeupCanvas?.replayCurrentPhase():this.proposals?.replayEpochs();return}if(e.id==="overseer_briefing"&&e.briefingPhase==="anim_shell"){this.wakeupCanvas?.replayCurrentPhase();return}e.id==="hibernation"&&s.cryoTransition!=="original"&&this.playTransition(s.cryoTransition)}dispose(){delete this.appRoot.dataset.ltImageGrade,this.appRoot.removeAttribute("data-lt-dream-3d"),this.appRoot.style.removeProperty("--lt-grade-strength"),this.titleBlackHolePreview&&this.setTitleBlackHolePreview(!1),this.dreamWorld?.setTemplePreview(null),this.setWakeupCanvasOpacity(!1),this.transitions?.dispose(),this.proposals?.dispose(),this.siblingRenderer?.dispose(),this.cosmic?.dispose(),this.overlay?.dispose(),this.walk?.dispose(),this.minigameHost?.getActiveMinigame()?.setVisualMode?.("classic"),this.hideMinigameConcepts(),this.mg3d?.dispose(),this.mg2d?.dispose(),this.mg3d=null,this.mg2d=null,this.clearMinigameShell(),this.mg3dHost?.remove(),this.mg2dHost?.remove(),this.proposalHost?.remove(),this.siblingHost?.remove(),this.cosmicHost?.remove(),this.overlayHost?.remove(),this.walkHost?.remove()}}const yo=new Map(Oo.map(t=>[t.id,t.label])),Ei="0.4.0 (director-studio)";function Di(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`ds-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}async function Ri(t){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}try{const e=document.createElement("textarea");e.value=t,e.style.cssText="position:fixed;opacity:0",document.body.appendChild(e),e.select();const s=document.execCommand("copy");return e.remove(),s}catch{return!1}}class eh{constructor(e,s,a,o){this.root=e,this.store=s,this.ui=o,this.bridge=new Jd(e,a,o?.parts.r.optics,o?.parts.minigameHost,o?.parts.wakeupCanvas,o?.parts.dreamWorld),this.nav=o?new xl(o):null;const i=o?.getFeedbackServices();this.feedbackStore=i?.store??new Qr,this.getContextFn=i?.getContext??(async()=>this.buildFallbackContext()),this.captureShotFn=i?.captureScreenshot??(async()=>null),this.getTelemetryFn=i?.getTelemetrySummary??(()=>({})),this.openF8Fn=i?.openFeedbackOverlay??(()=>{});const r=ol(window.location.search),n=r&&this.nav?this.nav.jumpToScene(r.sceneId):void 0;n&&(this.lastSceneId=n.id),this.ctx=Ts(e,s.getState());const c=this.activeSceneSpec();this.expandedAreas.add(c?.typeId??Ds(this.ctx.id)),this.cfg=ze(this.ctx.id,{},this.ctx.briefingPhase),this.lod=window.innerWidth>=1024?"director":"cinema",this.store.setPersistenceSuppressed(this.previewIsolated),this.topbar.className="ds-topbar",this.topbar.setAttribute("aria-label","Director Studio toolbar"),this.rail.className="ds-rail",this.rail.setAttribute("aria-label","Scene browser and Visual Vault"),this.viewportSlot.className="ds-viewport-slot",this.viewportSlot.setAttribute("aria-hidden","true"),this.transport.className="ds-transport",this.panel.id="live-tune-panel",this.panel.className="lt-panel",this.panel.setAttribute("aria-labelledby","live-tune-scene"),this.trigger.type="button",this.trigger.className="lt-pill",this.trigger.setAttribute("aria-controls","live-tune-panel"),this.trigger.title="Open Director Studio (Shift+T)",this.trigger.textContent="Director Studio [Shift+T]",this.trigger.onclick=()=>this.setLod("director"),document.body.prepend(this.topbar,this.rail,this.viewportSlot,this.transport),document.body.append(this.panel,this.trigger),window.addEventListener("resize",this.onWindowResizeBound),typeof ResizeObserver<"u"&&(this.slotObserver=new ResizeObserver(()=>this.syncViewportScale()),this.slotObserver.observe(this.viewportSlot)),this.bindGlobalEvents(),this.unsubFeedback=this.feedbackStore.subscribe(()=>{this.refreshNotesCache()}),this.migrateLegacyPicks(),this.refreshNotesCache(),this.probeWorkspaceEndpoint(),this.timer=window.setInterval(()=>this.followScene(),180),this.applyBodyClasses(),this.syncPreview(),n?.transitionId&&this.bridge.playTransition(n.transitionId),this.render(),this.requestViewportResize()}bridge;nav;feedbackStore;vaultStore=new cl;getContextFn;captureShotFn;getTelemetryFn;openF8Fn;topbar=document.createElement("header");rail=document.createElement("aside");viewportSlot=document.createElement("div");transport=document.createElement("div");panel=document.createElement("aside");trigger=document.createElement("button");timer;unsubFeedback;slotObserver=null;onWindowResizeBound=()=>this.syncViewportScale();ctx;cfg;lastSceneId=null;lastActiveMgRef=null;lod;frameMode="macbook";railOpen=!0;railTab="scenes";queueOpen=!1;advancedOpen=!1;previewIsolated=!0;comparing=!1;compareBackupCfg=null;currentScale=1;lastRenderedInspectorSceneId=null;lastRenderedPanelMode=null;lastRenderedRailTab=null;sceneSearch="";expandedAreas=new Set;draftNotesByScene=new Map;vaultFilter={mode:"parked",category:"all",query:""};editingVaultNoteId=null;notesCache=[];editingQueueId=null;queueStatus="";queueThumbUrls=new Map;workspaceAvailable=!1;toast="";lastUndoNoteId=null;toastTimer=null;lastSkyTargetIndex=-1;buildFallbackContext(){const e=this.store.getState();return{capturedAtIso:new Date().toISOString(),url:window.location.href,viewport:{width:window.innerWidth,height:window.innerHeight,dpr:window.devicePixelRatio||1},screenSummary:this.ctx.label,gameState:{...e},activeSurfaces:{},dialogue:null,optics:null,minigame:null,audio:{activeMusicCueLabel:"",muted:!1,voiceEnabled:!0,dialoguePacing:"normal"},perf:null,recentConsole:[],recentTelemetryEvents:[]}}bindGlobalEvents(){window.addEventListener("keydown",this.handleShortcut),window.addEventListener("i1419:qa-drawer-state",this.handleQaState),this.panel.addEventListener("keydown",e=>{const s=e.target instanceof HTMLElement?e.target:null,a=!!s?.closest('input, textarea, select, [contenteditable="true"]');if(a&&(e.metaKey||e.ctrlKey)&&e.key==="Enter"&&s?.matches("[data-tune-scene-note]")){e.preventDefault(),this.recordDecision();return}if(e.key==="Escape"){if(a&&s){s.blur();return}e.preventDefault(),this.setLod("cinema");return}!a&&this.isShortcut(e)&&(e.preventDefault(),this.setLod(this.lod==="cinema"?"director":"cinema"))})}isShortcut(e){return e.shiftKey&&e.key.toLowerCase()==="t"&&!e.repeat}handleShortcut=e=>{(e.target instanceof HTMLElement?e.target:null)?.closest('input, textarea, select, [contenteditable="true"]')||this.isShortcut(e)&&(e.preventDefault(),this.setLod(this.lod==="cinema"?"director":"cinema"))};handleQaState=e=>{const s=!!e.detail?.open;s&&this.lod==="director"?(this.lod="qa",this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize()):!s&&this.lod==="qa"&&(this.lod="director",this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize())};applyBodyClasses(){const e=this.lod!=="cinema";document.body.classList.toggle("ds-studio-active",e),document.body.classList.toggle("ds-lod-director",this.lod==="director"),document.body.classList.toggle("ds-lod-qa",this.lod==="qa"),document.body.classList.toggle("ds-rail-collapsed",!this.railOpen),document.body.classList.toggle("ds-queue-open",this.queueOpen),document.body.dataset.dsFrame=this.frameMode,this.panel.hidden=!e,this.trigger.hidden=e}frameDimensions(){return this.frameMode==="16x9"?{width:1280,height:720}:this.frameMode==="phone"?{width:844,height:390}:{width:1440,height:900}}syncViewportScale(){if(this.lod==="cinema"){this.currentScale=1,document.body.style.removeProperty("--ds-virtual-w"),document.body.style.removeProperty("--ds-virtual-h"),document.body.style.removeProperty("--ds-stage-scale"),document.body.style.removeProperty("--ds-vp-cx"),document.body.style.removeProperty("--ds-vp-cy");return}const{width:e,height:s}=this.frameDimensions(),a=this.viewportSlot.getBoundingClientRect(),o=Math.max(200,a.width-16),i=Math.max(160,a.height-16),r=Math.min(o/e,i/s,1);this.currentScale=r;const n=a.left+a.width/2,c=a.top+a.height/2;document.body.style.setProperty("--ds-virtual-w",`${e}px`),document.body.style.setProperty("--ds-virtual-h",`${s}px`),document.body.style.setProperty("--ds-stage-scale",r.toFixed(4)),document.body.style.setProperty("--ds-vp-cx",`${n.toFixed(1)}px`),document.body.style.setProperty("--ds-vp-cy",`${c.toFixed(1)}px`);const l=this.transport.querySelector(".ds-tr-scale");l&&(l.textContent=`${e}×${s} · ${Math.round(r*100)}%`)}requestViewportResize(){requestAnimationFrame(()=>{this.syncViewportScale(),window.dispatchEvent(new Event("resize"))})}setLod(e){this.lod!==e&&(this.lod=e,this.applyBodyClasses(),e==="qa"?window.dispatchEvent(new CustomEvent("i1419:qa-drawer",{detail:{open:!0}})):window.dispatchEvent(new CustomEvent("i1419:qa-drawer",{detail:{open:!1}})),this.render(),this.requestViewportResize())}toggle(e){e===!0?this.setLod(this.lod==="cinema"?"director":this.lod):e===!1?this.setLod("cinema"):this.setLod(this.lod==="cinema"?"director":"cinema")}async migrateLegacyPicks(){const e=On(),s=Object.keys(e);if(!s.length)return;const a=await this.feedbackStore.listNotes(),o=new Set(a.map(i=>i.directorReview?.sceneId).filter(Boolean));for(const i of s){const r=e[i],n=r.specificSceneId??i;if(o.has(n))continue;const c=r.sceneTypeId??"opening",l=us.find(h=>h.id===c),d=r.updatedAt??new Date().toISOString();await this.feedbackStore.saveNote({id:Di(),sessionId:this.feedbackStore.getSessionId(),createdAtIso:d,updatedAtIso:d,comment:r.note??"",categories:["visual"],pin:null,screenshotBlob:null,screenshotMime:null,screenshotWidth:0,screenshotHeight:0,context:await this.getContextFn(),directorReview:{kind:"decision",sceneId:n,areaId:c,areaTitle:l?.title??c,sceneLabel:r.sceneLabel??n,sectionKey:i,lookLabel:r.lookLabel??"Saved Pick",settingsDiff:[],warmthPct:r.warmthPct,configSnapshot:{...r}}})}Wn()}async refreshNotesCache(){this.notesCache=await this.feedbackStore.listNotes(),this.renderTopBar(),this.renderRail(),this.queueOpen?this.renderQueue():this.renderInspector()}async probeWorkspaceEndpoint(){try{const e=await fetch("/__dev/feedback/status",{method:"GET"});if(e.ok){const s=await e.json();this.workspaceAvailable=!!s?.ok}}catch{this.workspaceAvailable=!1}this.queueOpen&&this.renderQueue()}activeSceneSpec(){return il(this.ctx,this.store.getState().shift,this.lastSceneId)}activeSceneId(){return this.activeSceneSpec()?.id??this.ctx.key}recordedDecisionFor(e){for(let s=this.notesCache.length-1;s>=0;s--){const a=this.notesCache[s];if(a.directorReview?.kind==="decision"&&a.directorReview.sceneId===e)return a}}recordedSceneIds(){const e=new Set;for(const s of this.notesCache)s.directorReview?.kind==="decision"&&e.add(s.directorReview.sceneId);return e}recordedCfgFor(e){const a=this.recordedDecisionFor(e)?.directorReview?.configSnapshot;return a?ze(this.ctx.id,a,this.ctx.briefingPhase,this.ctx.activeMinigameId):null}followScene(){const e=Ts(this.root,this.store.getState()),s=this.ui?.parts.minigameHost.getActiveMinigame()??null,a=s!==this.lastActiveMgRef;if(this.lastActiveMgRef=s,e.key===this.ctx.key&&e.briefingPhase===this.ctx.briefingPhase&&e.warmthPct===this.ctx.warmthPct){a&&e.id==="minigame"&&this.syncPreview();return}const o=e.key!==this.ctx.key||e.briefingPhase!==this.ctx.briefingPhase;if(this.ctx=e,o){this.comparing=!1,this.compareBackupCfg=null,this.bridge.setTitleBlackHolePreview(!1);const i=this.activeSceneSpec();i&&this.expandedAreas.add(i.typeId);const r=this.recordedCfgFor(this.activeSceneId());this.cfg=r??ze(e.id,{},e.briefingPhase,e.activeMinigameId),this.syncPreview(),this.render()}else{this.syncPreview();const i=this.panel.querySelector("[data-tune-warmth-out]");i&&(i.textContent=`${e.warmthPct}%`)}}curatedLooks(){if(this.ctx.id==="overseer_briefing")return qa(this.ctx.briefingPhase).map((e,s)=>({id:String(s),label:e.label,cfg:ze(this.ctx.id,{overseerProposal:e.id},this.ctx.briefingPhase),vaultId:void 0}));if(this.ctx.id==="minigame"){const e=this.ctx.activeMinigameId??"wave_shaper",s=Ks(e),a=s.choices.map(o=>{const i={minigameView:o.key};return o.key==="0"||o.liveVariantMode?i.minigameShell="fullbleed":o.key==="a"&&(i.minigameShell=o.recommendedShell??"telemetry_arc"),{id:o.key,label:o.key==="0"?"0 · Current Build (Live Reticle)":`${o.badge} · ${o.name}`,cfg:ze(this.ctx.id,i,this.ctx.briefingPhase,e),vaultId:o.key==="0"?void 0:`mg_concept:${e}:${o.key}`}});return s.hybrid&&a.splice(1,0,{id:"hybrid",label:`${s.hybrid.badge} · ${s.hybrid.name}`,cfg:ze(this.ctx.id,{minigameView:"hybrid",minigameShell:s.hybrid.recommendedShell??"fullbleed"},this.ctx.briefingPhase,e),vaultId:`mg_concept:${e}:hybrid`}),a}return[{label:"0 · Current Build",values:{}},...Qs[this.ctx.id].looks].map(({label:e,values:s},a)=>({id:String(a),label:e,cfg:ze(this.ctx.id,s,this.ctx.briefingPhase,this.ctx.activeMinigameId),vaultId:void 0}))}currentLook(){return this.curatedLooks().find(({cfg:s})=>ds(this.ctx.id,s,this.cfg,this.ctx.activeMinigameId))??{id:"custom",label:"Custom",cfg:this.cfg,vaultId:void 0}}syncPreview(){const e=this.comparing?ze(this.ctx.id,{},this.ctx.briefingPhase,this.ctx.activeMinigameId):this.cfg;this.bridge.sync(this.ctx,e)}computeSettingsDiff(e){const s=er(),a=[];for(const o of bs(this.ctx.id,e,this.ctx.activeMinigameId))if(e[o]!==s[o]){const i=ca(o,e,this.ctx.briefingPhase,this.ctx.activeMinigameId).find(r=>r.id===e[o]);a.push({label:Ns[o].label,value:i?.label??String(e[o]),code:String(e[o])})}for(const o of Ot(this.ctx.id,e,this.ctx.activeMinigameId))e[o.key]!==s[o.key]&&a.push({label:o.label,value:Mo(o,e[o.key]),code:o.key});return a}async saveReviewRecord(e,s){const a=this.activeSceneId(),o=this.activeSceneSpec(),i=o?.typeId??Ds(this.ctx.id),r=us.find(f=>f.id===i),n=await this.getContextFn(),c=await this.captureShotFn(),l=new Date().toISOString(),d=this.currentLook(),h={id:Di(),sessionId:this.feedbackStore.getSessionId(),createdAtIso:l,updatedAtIso:l,comment:s.comment,categories:["visual"],pin:null,screenshotBlob:c?.blob??null,screenshotMime:c?.mime??null,screenshotWidth:c?.width??0,screenshotHeight:c?.height??0,context:n,directorReview:{kind:e,sceneId:a,areaId:i,areaTitle:r?.title??i,sceneLabel:o?.label??this.ctx.label,sectionKey:this.ctx.key,lookLabel:s.lookLabel??d.label,proposalId:this.ctx.id==="overseer_briefing"?this.cfg.overseerProposal:void 0,settingsDiff:this.computeSettingsDiff(this.cfg),warmthPct:this.ctx.warmthPct,pruneAlternatives:s.pruneAlternatives,vaultItemId:s.vaultItem?.id,vaultItemLabel:s.vaultItem?.label,sourceSceneId:s.sourceSceneId,targetSceneId:s.targetSceneId,configSnapshot:Hn(this.ctx.id,this.cfg,this.ctx.activeMinigameId)}},p=e==="decision"?this.recordedDecisionFor(a):void 0;return p?(await this.feedbackStore.updateNote(p.id,{comment:h.comment,directorReview:h.directorReview}),p):(await this.feedbackStore.saveNote(h),h)}flashToast(e,s=null){this.toast=e,this.lastUndoNoteId=s,this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toast="",this.lastUndoNoteId=null,this.toastTimer=null,this.panel.querySelector(".ds-toast")?.remove()},4500),this.queueOpen||this.renderInspector()}async recordDecision(){const e=this.activeSceneId(),s=(this.draftNotesByScene.get(e)??"").trim(),a=!!this.recordedDecisionFor(e),o=await this.saveReviewRecord("decision",{comment:s,pruneAlternatives:!0});this.flashToast(a?"✓ Decision updated":"✓ Decision recorded",a?null:o.id)}async addNoteOnly(){const e=this.activeSceneId(),s=(this.draftNotesByScene.get(e)??"").trim();if(!s){this.panel.querySelector("[data-tune-scene-note]")?.focus();return}const a=await this.saveReviewRecord("note",{comment:s});this.draftNotesByScene.set(e,""),this.flashToast("✓ Note added to queue",a.id)}async parkActiveItem(e){const s=e?oo(e):io(this.ctx,this.cfg);if(!s)return;const a=this.activeSceneId(),o=(this.draftNotesByScene.get(a)??"").trim();this.vaultStore.parkItem(s.id,{sourceSceneId:a,note:o}),await this.saveReviewRecord("vault_park",{comment:o||`Park and unassign from ${this.activeSceneSpec()?.label??a}.`,vaultItem:s,sourceSceneId:a}),e||(this.cfg=ze(this.ctx.id,{},this.ctx.briefingPhase),this.syncPreview()),this.flashToast(`✓ Parked "${s.label}" in Vault`),this.render()}async assignVaultItemHere(e){const s=oo(e);if(!s)return;const a=this.activeSceneId();this.vaultStore.assignItem(s.id,a),s.previewSectionId===this.ctx.id&&(this.cfg=ze(this.ctx.id,{...this.cfg,...s.previewPatch},this.ctx.briefingPhase),this.syncPreview()),await this.saveReviewRecord("vault_assign",{comment:`Assign/adapt "${s.label}" for ${this.activeSceneSpec()?.label??a}.`,vaultItem:s,targetSceneId:a}),this.flashToast(`✓ Assigned "${s.label}" here`),this.render()}previewVaultItem(e){const s=oo(e);if(s){if(s.customPreviewAction==="title_black_hole"){this.ctx.id!=="title"&&this.nav&&(this.lastSceneId="title",this.nav.jumpToScene("title"),this.ctx=Ts(this.root,this.store.getState())),this.bridge.setTitleBlackHolePreview(!0),this.flashToast("✓ Previewing parked Black Hole on Title"),this.render();return}if(this.bridge.setTitleBlackHolePreview(!1),s.previewSectionId!==this.ctx.id&&this.nav){const a=s.originSceneId??(s.previewSectionId==="minigame"?"mg_wave_shaper":s.previewSectionId==="dream_hub"?"dream_hub_s1":s.previewSectionId==="sibling_comms"?"comms_hub":s.previewSectionId==="sky_optics"?"sky_s1":s.previewSectionId==="hibernation"?"cryo_sleep":void 0);a&&(this.lastSceneId=a,this.nav.jumpToScene(a),this.ctx=Ts(this.root,this.store.getState()))}this.cfg=ze(this.ctx.id,{...this.cfg,...s.previewPatch},this.ctx.briefingPhase),this.syncPreview(),this.render()}}jumpToScene(e){if(!this.nav)return;this.bridge.setTitleBlackHolePreview(!1);const s=this.nav.jumpToScene(e);s&&(this.lastSceneId=s.id,this.expandedAreas.add(s.typeId),this.ctx=Ts(this.root,this.store.getState()),this.cfg=this.recordedCfgFor(s.id)??ze(this.ctx.id,{},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.comparing=!1,this.syncPreview(),s.transitionId&&this.bridge.playTransition(s.transitionId),this.render())}stepScene(e){const s=this.activeSceneSpec(),a=xs(s?.typeId??Ds(this.ctx.id));if(!a.length)return;const o=Math.max(0,a.findIndex(r=>r.id===s?.id)),i=a[(o+e+a.length)%a.length];i&&this.jumpToScene(i.id)}render(){this.renderTopBar(),this.renderRail(),this.renderTransport(),this.queueOpen?this.renderQueue():this.renderInspector()}renderTopBar(){this.topbar.innerHTML=hl({lod:this.lod,frameMode:this.frameMode,previewIsolated:this.previewIsolated,railOpen:this.railOpen,railTab:this.railTab,parkedCount:this.vaultStore.parkedCount(),queueCount:this.notesCache.length,queueOpen:this.queueOpen}),this.topbar.querySelectorAll("[data-ds-lod]").forEach(e=>{e.onclick=()=>this.setLod(e.dataset.dsLod)}),this.topbar.querySelectorAll("[data-ds-frame-mode]").forEach(e=>{e.onclick=()=>{this.frameMode=e.dataset.dsFrameMode,this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize()}}),this.topbar.querySelector("[data-ds-toggle-rail]").onclick=()=>{this.railOpen=!this.railOpen,this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize()},this.topbar.querySelector("[data-ds-toggle-isolated]").onclick=()=>{this.previewIsolated=!this.previewIsolated,this.store.setPersistenceSuppressed(this.previewIsolated),this.renderTopBar()},this.topbar.querySelector("[data-ds-open-vault]").onclick=()=>{this.railOpen=!0,this.railTab="vault",this.applyBodyClasses(),this.renderTopBar(),this.renderRail(),this.requestViewportResize()},this.topbar.querySelector("[data-ds-toggle-queue]").onclick=()=>{this.queueOpen=!this.queueOpen,this.applyBodyClasses(),this.renderTopBar(),this.queueOpen?this.renderQueue():this.renderInspector(),this.requestViewportResize()}}renderRail(){const e=this.lastRenderedRailTab===this.railTab?this.rail.querySelector(".ds-rail-body")?.scrollTop??0:0,s=this.activeSceneSpec(),a=this.vaultStore.parkedCount(),o=`<div class="ds-rail-tabs" role="tablist">
      <button type="button" class="ds-seg-btn ${this.railTab==="scenes"?"is-active":""}" data-ds-rail-tab="scenes">Scenes (62)</button>
      <button type="button" class="ds-seg-btn ${this.railTab==="vault"?"is-active":""}" data-ds-rail-tab="vault">Vault (${a})</button>
    </div>`,i=this.railTab==="scenes"?pl({activeSceneId:s?.id??"",searchQuery:this.sceneSearch,expandedAreas:this.expandedAreas,recordedSceneIds:this.recordedSceneIds(),parkedCountByScene:l=>this.vaultStore.parkedCountForScene(l)}):dl({filter:this.vaultFilter,entries:this.vaultStore.listAll(this.vaultFilter),parkedCount:a,activeSceneId:this.activeSceneId(),activeSceneLabel:s?.label??this.ctx.label,editingNoteId:this.editingVaultNoteId});this.rail.innerHTML=`${o}<div class="ds-rail-body">${i}</div>`;const r=this.rail.querySelector(".ds-rail-body");r&&e>0&&(r.scrollTop=e),this.lastRenderedRailTab=this.railTab,this.rail.querySelectorAll("[data-ds-rail-tab]").forEach(l=>{l.onclick=()=>{this.railTab=l.dataset.dsRailTab,this.renderRail(),this.renderTopBar()}});const n=this.rail.querySelector("[data-ds-scene-search]");n&&(n.oninput=()=>{this.sceneSearch=n.value,this.renderRail();const l=this.rail.querySelector("[data-ds-scene-search]");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))}),this.rail.querySelectorAll("[data-ds-toggle-area]").forEach(l=>{l.onclick=()=>{const d=l.dataset.dsToggleArea;this.expandedAreas.has(d)?this.expandedAreas.delete(d):this.expandedAreas.add(d),this.renderRail()}}),this.rail.querySelectorAll("[data-ds-jump-scene]").forEach(l=>{l.onclick=()=>this.jumpToScene(l.dataset.dsJumpScene)}),this.rail.querySelectorAll("[data-vault-mode]").forEach(l=>{l.onclick=()=>{this.vaultFilter.mode=l.dataset.vaultMode,this.renderRail()}}),this.rail.querySelectorAll("[data-vault-cat]").forEach(l=>{l.onclick=()=>{this.vaultFilter.category=l.dataset.vaultCat,this.renderRail()}});const c=this.rail.querySelector("[data-vault-search]");c&&(c.oninput=()=>{this.vaultFilter.query=c.value,this.renderRail();const l=this.rail.querySelector("[data-vault-search]");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))}),this.rail.querySelectorAll("[data-vault-preview]").forEach(l=>{l.onclick=()=>this.previewVaultItem(l.dataset.vaultPreview)}),this.rail.querySelectorAll("[data-vault-park]").forEach(l=>{l.onclick=()=>void this.parkActiveItem(l.dataset.vaultPark)}),this.rail.querySelectorAll("[data-vault-assign]").forEach(l=>{l.onclick=()=>void this.assignVaultItemHere(l.dataset.vaultAssign)}),this.rail.querySelectorAll("[data-vault-restore]").forEach(l=>{l.onclick=()=>{this.vaultStore.restoreToOrigin(l.dataset.vaultRestore),this.render()}}),this.rail.querySelectorAll("[data-vault-note-edit]").forEach(l=>{l.onclick=()=>{this.editingVaultNoteId=l.dataset.vaultNoteEdit,this.renderRail()}}),this.rail.querySelectorAll("[data-vault-note-cancel]").forEach(l=>{l.onclick=()=>{this.editingVaultNoteId=null,this.renderRail()}}),this.rail.querySelectorAll("[data-vault-note-save]").forEach(l=>{l.onclick=()=>{const d=l.dataset.vaultNoteSave,h=this.rail.querySelector(`[data-vault-note-input="${d}"]`)?.value??"";this.vaultStore.updateNote(d,h),this.editingVaultNoteId=null,this.renderRail()}})}renderTransport(){const e=this.activeSceneId(),s=this.recordedCfgFor(e),a=ds(this.ctx.id,this.cfg,ze(this.ctx.id,{},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.ctx.activeMinigameId),o=s?ds(this.ctx.id,this.cfg,s,this.ctx.activeMinigameId):!1,i=o?"recorded":a?"live":"preview",r=this.comparing?"LIVE · COMPARING":o?"RECORDED":a?"LIVE":"PREVIEW",n=io(this.ctx,this.cfg),c=this.frameDimensions();this.transport.innerHTML=ml({statusKind:i,statusText:r,sceneLabel:this.activeSceneSpec()?.label??this.ctx.label,frameReadout:`${c.width}×${c.height} · ${Math.round(this.currentScale*100)}%`,canCompare:!a,comparing:this.comparing,canReplay:Vn(this.ctx.id,this.cfg,this.ctx.briefingPhase),parkableLabel:n?.label??null});const l=this.transport.querySelector("[data-ds-compare]");if(l){const d=()=>{this.compareBackupCfg=this.cfg,this.comparing=!0,this.syncPreview(),this.renderTransport()},h=()=>{this.comparing&&(this.comparing=!1,this.compareBackupCfg&&(this.cfg=this.compareBackupCfg),this.syncPreview(),this.renderTransport())};l.onpointerdown=d,l.onpointerup=h,l.onpointerleave=h,l.onpointercancel=h}this.transport.querySelector("[data-ds-replay]")?.addEventListener("click",()=>{this.bridge.replayAnimation(this.ctx,this.cfg)}),this.transport.querySelector("[data-ds-park-active]")?.addEventListener("click",()=>{this.parkActiveItem()}),this.transport.querySelector("[data-ds-quick-f8]")?.addEventListener("click",()=>{this.openF8Fn("capture")})}renderInspector(){const e=this.activeSceneSpec(),s=e?.typeId??Ds(this.ctx.id),a=us.find(S=>S.id===s),o=xs(s),i=Math.max(0,o.findIndex(S=>S.id===e?.id)),r=this.activeSceneId(),c=this.lastRenderedPanelMode==="inspector"&&this.lastRenderedInspectorSceneId===r?this.panel.querySelector(".ds-insp-scroll")?.scrollTop??0:0,l=document.activeElement instanceof HTMLTextAreaElement&&document.activeElement.matches("[data-tune-scene-note]")&&this.panel.contains(document.activeElement)?{start:document.activeElement.selectionStart,end:document.activeElement.selectionEnd}:null,d=this.recordedDecisionFor(r),h=this.recordedCfgFor(r),p=this.currentLook(),f=ds(this.ctx.id,this.cfg,ze(this.ctx.id,{},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.ctx.activeMinigameId),m=h?ds(this.ctx.id,this.cfg,h,this.ctx.activeMinigameId):!1,u=m?"recorded":f?"live":"preview",v=d?m?`RECORDED · ${d.directorReview?.lookLabel??p.label}`:`PREVIEWING ${p.label} · ${d.directorReview?.lookLabel} recorded`:f?"LIVE · Current build default":`PREVIEW · ${p.label}`,g=d?m?"Update Decision Note":`Replace Decision with ${p.label.split(" · ")[0]}`:"Record Decision",b=Gn(this.ctx.id),y=bs(this.ctx.id,this.cfg,this.ctx.activeMinigameId).filter(S=>!b.includes(S)),x=Ot(this.ctx.id,this.cfg,this.ctx.activeMinigameId),w=io(this.ctx,this.cfg)??null,k=this.store.getState().activeDreamPersonaId,I=this.store.getState().prunedPersonas.includes(k);this.panel.innerHTML=ul({areaTitle:a?.title??this.ctx.id,sceneLabel:e?.label??this.ctx.label,sceneIndex:i,sceneCount:Math.max(1,o.length),ctx:this.ctx,cfg:this.cfg,statusLine:v,statusTone:u,looks:this.curatedLooks().map(S=>({id:S.id,label:S.label,isSelected:p.id===S.id,isRecorded:!!(h&&ds(this.ctx.id,S.cfg,h,this.ctx.activeMinigameId)),isParked:!!(S.vaultId&&this.vaultStore.isParked(S.vaultId)),vaultId:S.vaultId})),primaryFields:b,advancedFields:y,fineControls:x,fieldOptionsHtml:S=>ca(S,this.cfg,this.ctx.briefingPhase,this.ctx.activeMinigameId).map(R=>`<option value="${G(String(R.id))}" ${this.cfg[S]===R.id?"selected":""}>${G(R.label)}</option>`).join(""),fieldMeta:S=>{const C=ca(S,this.cfg,this.ctx.briefingPhase,this.ctx.activeMinigameId);return{count:C.length,selectedIndex:Math.max(0,C.findIndex(R=>R.id===this.cfg[S]))}},advancedOpen:this.advancedOpen,warmthPct:this.ctx.warmthPct,showWarmth:["sky","comms","dream_dialogue","dream_hub","minigames"].includes(s),activePruned:I,showPruned:s==="dream_dialogue",skyTargets:s==="sky"?[...yo.entries()].map(([S,C])=>({id:S,label:C})):[],showTransitions:s==="cryo",noteDraft:this.draftNotesByScene.get(r)??d?.comment??"",primaryCtaLabel:g,hasRecordedDecision:!!d,recordedNoteMatches:!0,parkableItem:w,toast:this.toast,canUndo:!!this.lastUndoNoteId});const P=this.panel.querySelector(".ds-insp-scroll");if(P&&c>0&&(P.scrollTop=c),l){const S=this.panel.querySelector("[data-tune-scene-note]");S&&(S.focus(),S.setSelectionRange(l.start,l.end))}this.lastRenderedInspectorSceneId=r,this.lastRenderedPanelMode="inspector",this.panel.querySelectorAll("[data-tune-look]").forEach(S=>{S.onclick=()=>{const C=this.curatedLooks().find(R=>R.id===S.dataset.tuneLook);C&&(this.cfg=C.cfg,this.syncPreview(),this.renderTransport(),this.renderInspector())}}),this.panel.querySelectorAll("[data-tune-field]").forEach(S=>{S.onchange=()=>{const C=S.dataset.tuneField,R=S.value,oe=C==="dreamLens"?Number(R):R;this.cfg=ze(this.ctx.id,{...this.cfg,[C]:oe},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.syncPreview(),this.renderTransport(),this.renderInspector()}}),this.panel.querySelectorAll("[data-tune-field-step]").forEach(S=>{S.onclick=()=>{const[C,R]=(S.dataset.tuneFieldStep??"").split(":"),oe=C,V=Number(R),E=ca(oe,this.cfg,this.ctx.briefingPhase,this.ctx.activeMinigameId);if(E.length===0||!Number.isFinite(V))return;const U=(Math.max(0,E.findIndex(ee=>ee.id===this.cfg[oe]))+V+E.length)%E.length;this.cfg=ze(this.ctx.id,{...this.cfg,[oe]:E[U].id},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.syncPreview(),this.renderTransport(),this.renderInspector()}}),this.panel.querySelectorAll("[data-tune-fine]").forEach(S=>{S.oninput=()=>{const C=S.dataset.tuneFine;this.cfg=ze(this.ctx.id,{...this.cfg,[C]:Number(S.value)},this.ctx.briefingPhase,this.ctx.activeMinigameId);const R=Ot(this.ctx.id,this.cfg,this.ctx.activeMinigameId).find(V=>V.key===C),oe=this.panel.querySelector(`[data-tune-fine-out="${C}"]`);R&&oe&&(oe.textContent=Mo(R,this.cfg[C])),this.syncPreview(),this.renderTransport()}}),this.panel.querySelectorAll("[data-tune-toggle]").forEach(S=>{S.onclick=()=>{const C=S.dataset.tuneToggle;this.cfg=ze(this.ctx.id,{...this.cfg,[C]:!this.cfg[C]},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.syncPreview(),this.renderTransport(),this.renderInspector()}}),this.panel.querySelector("[data-ds-toggle-adv]")?.addEventListener("click",()=>{this.advancedOpen=!this.advancedOpen,this.renderInspector()});const T=this.panel.querySelector("[data-tune-scene-note]");T&&(T.oninput=()=>{this.draftNotesByScene.set(r,T.value)}),this.panel.querySelector("[data-tune-warmth]")?.addEventListener("input",S=>{const C=Number(S.target.value);this.nav?.setWarmth(C);const R=this.panel.querySelector("[data-tune-warmth-out]");R&&(R.textContent=`${C}%`)}),this.panel.querySelector("[data-tune-pruned]")?.addEventListener("click",()=>{this.nav?.setDreamPersona(k,!I),this.renderInspector()}),this.panel.querySelector("[data-tune-sky-target]")?.addEventListener("change",S=>{const C=S.target.value;C&&(this.lastSkyTargetIndex=[...yo.keys()].indexOf(C),this.nav?.slewToSkyTarget(C))}),this.panel.querySelectorAll("[data-tune-sky-target-step]").forEach(S=>{S.onclick=()=>{const C=[...yo.keys()];if(C.length===0)return;const R=Number(S.dataset.tuneSkyTargetStep);if(!Number.isFinite(R))return;const oe=this.lastSkyTargetIndex<0?R>0?0:C.length-1:(this.lastSkyTargetIndex+R+C.length)%C.length;this.lastSkyTargetIndex=oe;const V=C[oe],E=this.panel.querySelector("[data-tune-sky-target]");E&&(E.value=V),this.nav?.slewToSkyTarget(V)}}),this.panel.querySelectorAll("[data-tune-transition]").forEach(S=>{S.onclick=()=>this.bridge.playTransition(S.dataset.tuneTransition)}),this.panel.querySelector("[data-ds-record-decision]")?.addEventListener("click",()=>void this.recordDecision()),this.panel.querySelector("[data-ds-add-note]")?.addEventListener("click",()=>void this.addNoteOnly()),this.panel.querySelector("[data-ds-park-active]")?.addEventListener("click",()=>void this.parkActiveItem()),this.panel.querySelector("[data-ds-undo]")?.addEventListener("click",()=>{if(!this.lastUndoNoteId)return;const S=this.lastUndoNoteId;this.lastUndoNoteId=null,this.toast="",this.feedbackStore.deleteNote(S)}),this.panel.querySelectorAll("[data-tune-scene-step]").forEach(S=>{S.onclick=()=>this.stepScene(Number(S.dataset.tuneSceneStep))})}revokeQueueThumbs(){for(const e of this.queueThumbUrls.values())URL.revokeObjectURL(e);this.queueThumbUrls.clear()}renderQueue(){const e=this.lastRenderedPanelMode==="queue"?this.panel.querySelector(".ds-insp-scroll")?.scrollTop??0:0;this.revokeQueueThumbs();for(const a of this.notesCache)a.screenshotBlob&&a.screenshotBlob.size>0&&this.queueThumbUrls.set(a.id,URL.createObjectURL(a.screenshotBlob));this.panel.innerHTML=fl({items:this.notesCache,thumbUrls:this.queueThumbUrls,workspaceAvailable:this.workspaceAvailable,editingId:this.editingQueueId,statusBanner:this.queueStatus});const s=this.panel.querySelector(".ds-insp-scroll");s&&e>0&&(s.scrollTop=e),this.lastRenderedPanelMode="queue",this.panel.querySelector("[data-ds-toggle-queue]")?.addEventListener("click",()=>{this.queueOpen=!1,this.applyBodyClasses(),this.renderTopBar(),this.renderInspector(),this.requestViewportResize()}),this.panel.querySelectorAll("[data-ds-q-jump]").forEach(a=>{a.onclick=()=>{const o=a.dataset.dsQJump;ir(o)&&this.jumpToScene(o)}}),this.panel.querySelectorAll("[data-ds-q-del]").forEach(a=>{a.onclick=()=>void this.feedbackStore.deleteNote(a.dataset.dsQDel)}),this.panel.querySelectorAll("[data-ds-q-edit]").forEach(a=>{a.onclick=()=>{this.editingQueueId=a.dataset.dsQEdit,this.renderQueue()}}),this.panel.querySelectorAll("[data-ds-q-cancel]").forEach(a=>{a.onclick=()=>{this.editingQueueId=null,this.renderQueue()}}),this.panel.querySelectorAll("[data-ds-q-save]").forEach(a=>{a.onclick=()=>{const o=a.dataset.dsQSave,i=this.panel.querySelector(`[data-ds-q-input="${o}"]`)?.value??"";this.editingQueueId=null,this.feedbackStore.updateNote(o,{comment:i.trim()})}}),this.panel.querySelector("[data-ds-export-prompt]")?.addEventListener("click",async()=>{const a=_n(this.notesCache),o=await Ri(a);this.queueStatus=o?`Copied prompt (${this.notesCache.length} item${this.notesCache.length===1?"":"s"})! Queue unchanged.`:"Clipboard blocked — use Download .zip instead.",this.renderQueue()}),this.panel.querySelector("[data-ds-export-zip]")?.addEventListener("click",async()=>{const{filename:a,blob:o}=await Jr(this.notesCache,{sessionId:this.feedbackStore.getSessionId(),appVersion:Ei,telemetrySummary:this.getTelemetryFn()});$i.exportBlobFile(a,o),this.queueStatus=`Downloaded ${a}.`,this.renderQueue()}),this.panel.querySelector("[data-ds-export-workspace]")?.addEventListener("click",async()=>{const a=await en(this.notesCache,{sessionId:this.feedbackStore.getSessionId(),appVersion:Ei,telemetrySummary:this.getTelemetryFn()}),o=await Promise.all(a.screenshots.map(async c=>({filename:c.filename,dataUrl:await tn(c.blob)}))),i=await fetch("/__dev/feedback/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sessionId:a.sessionId,markdown:a.markdown,json:a.jsonText,screenshots:o})});if(!i.ok){this.queueStatus=`Workspace save failed (${i.status}).`,this.renderQueue();return}const n=(await i.json()).markdownPath??`.feedback-sessions/${a.sessionId}/FEEDBACK.md`;await Ri(sn(n,this.notesCache.length)),this.queueStatus=`Saved to ${n} & prompt copied!`,this.renderQueue()})}dispose(){this.toastTimer!==null&&window.clearTimeout(this.toastTimer),window.clearInterval(this.timer),window.removeEventListener("keydown",this.handleShortcut),window.removeEventListener("resize",this.onWindowResizeBound),window.removeEventListener("i1419:qa-drawer-state",this.handleQaState),this.slotObserver?.disconnect(),this.unsubFeedback(),this.revokeQueueThumbs(),this.store.setPersistenceSuppressed(!1),document.body.classList.remove("ds-studio-active","ds-lod-director","ds-lod-qa","ds-rail-collapsed","ds-queue-open"),document.body.style.removeProperty("--ds-virtual-w"),document.body.style.removeProperty("--ds-virtual-h"),document.body.style.removeProperty("--ds-stage-scale"),document.body.style.removeProperty("--ds-vp-cx"),document.body.style.removeProperty("--ds-vp-cy"),this.bridge.dispose(),this.topbar.remove(),this.rail.remove(),this.viewportSlot.remove(),this.transport.remove(),this.panel.remove(),this.trigger.remove()}}function nh(t,e,s,a){return new eh(t,e,s,a)}export{eh as LiveGameTuner,nh as mountLiveGameTuner};
