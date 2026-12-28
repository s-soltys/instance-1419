import{_ as Qi,O as ea,D as ta,W as sa}from"./index-sWtZJedR.js";import{D as ia}from"./DreamWorldScene-D5YekuyF.js";import{i as Ue,j as ms,k as os,r as aa,p as rs,n as Is,M as se,h as Re,s as lt,D as Rs,d as He,t as ns,R as ui,u as tt,P as J,v as Ds,w as oa,l as qe,a as we,C as Te,G as N,x as pt,y as vi,E as ra,c as ce,o as ls,z as St,F as ue,H as Ls,J as Ze,I as na,K as Ye,N as us,U as vs,X as Ge,Y as fi,Q as la,Z as ca,S as Nt,e as Os,W as gi,_ as ha,A as yi,$ as bi,a0 as Et,a1 as wi,a2 as ii,f as ts,a3 as As,a4 as da,a5 as zs,a6 as Ws,a7 as pa,a8 as fs,V as et,a9 as ss,aa as gs,ab as ft,ac as rt,ad as ma,B as ua,ae as $t,b as va,af as xi,ag as cs,ah as ki,ai as fa,aj as ga,O as ya,ak as ba,al as Ms,am as wa,an as xa,ao as ka,ap as ai,L as Tt}from"./three-BWekAE8x.js";import"./inkjs-e9SinVU-.js";const Qt=[{rank:1,tag:"01 · KINTSUGI + INVERTED RAIN",title:"Golden Fractures Rising Into Blue",stageId:"dream_hub",variant:"a",filter:"kintsugi_cyanotype",intensity:.92,warmthPct:90,atmosphereFx:"inverted_rain",note:"Herschel Prussian-blue ruins veined with molten gold leaf while golden rain falls UPWARD into the eclipse."},{rank:2,tag:"02 · SOLARIUM LIQUID OIL",title:"Acid-Amber Kitchen Mirage",stageId:"dream_walk_kitchen",variant:"a",filter:"melting_solarium",intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",dreamWarp:!0,note:"1960s mineral-oil projection currents melting across stone pillars & steaming cups with drifting bioluminescent spores."},{rank:3,tag:"03 · ALCHEMY BLEND (50/50)",title:"Shimmer Cathedral × Opaline Shell",stageId:"dream_hub",variant:"d",filter:"shimmer_refraction",leftFilter:"opaline_mirage",blendMix:.5,intensity:.92,warmthPct:90,atmosphereFx:"aurora_ribbons",note:"Full-frame 50/50 Alchemy fusion of Annihilation soap-bubble Shimmer & Mother-of-Pearl Opaline beneath 3D aurora curtains."},{rank:4,tag:"04 · STARGATE + DREAM WARP",title:"2001 Astral Mirror Vortex",stageId:"dream_walk_mirror",variant:"c",filter:"abyssal_stargate",intensity:.94,warmthPct:90,atmosphereFx:"eclipse_shards",dreamWarp:!0,note:"Gravitational lensing, orbiting obsidian shards, Vertigo FOV breath & long rainbow koi trails toward the steamed mirror."},{rank:5,tag:"05 · ALCHEMY BLEND (45/55)",title:"Kintsugi Cyanotype × Melting Solarium",stageId:"dream_hub",variant:"b",filter:"melting_solarium",leftFilter:"kintsugi_cyanotype",blendMix:.45,intensity:.92,warmthPct:86,atmosphereFx:"aurora_ribbons",note:"Molten gold porcelain fractures bleeding into swirling orchid-vermilion oil projection under sweeping twilight aurora."},{rank:6,tag:"06 · GLACIAL KINTSUGI (22%)",title:"Platinum Ice Threshold",stageId:"dream_walk_threshold",variant:"b",filter:"kintsugi_cyanotype",intensity:.92,warmthPct:22,atmosphereFx:"inverted_rain",note:"Low-Warmth permanent pruning aesthetic: molten gold freezes into hairline platinum ice while silver drops rise into the door."},{rank:7,tag:"07 · ALCHEMY BLEND (50/50)",title:"Mikoshi Violet × Velvet Phosphene",stageId:"dream_hub",variant:"b",filter:"velvet_phosphene",leftFilter:"oneiric_mikoshi",blendMix:.5,intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",dreamWarp:!0,note:"Dreamy non-digital Cyberpunk memory tides fused with closed-eye magenta phosphene ribbons and floating bokeh spores."},{rank:8,tag:"08 · STARGATE × PALIMPSEST",title:"Double-Exposure Eclipse Shards",stageId:"dream_hub",variant:"c",filter:"abyssal_stargate",leftFilter:"lucid_palimpsest",blendMix:.48,intensity:.92,warmthPct:72,atmosphereFx:"eclipse_shards",note:"Tarkovsky copper-cobalt memory ghosts braided into gravitational Stargate streaks around 48 orbiting monolith crystals."},{rank:9,tag:"09 · 6-FOLD ASTRAL MANDALA",title:"Cathedral of Six Mirrors",stageId:"dream_walk_mirror",variant:"c",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.46,intensity:.9,warmthPct:90,atmosphereFx:"celestial_rings",prismFold:2,note:"Hexagonal stained-glass peripheral fold around a navigable central mirror haloed by interlocking geodesic astrolabe rings."},{rank:10,tag:"10 · ESCHER DOUBLE HORIZON",title:"Inverted Cyanotype Sea & Lanterns",stageId:"dream_walk_mirror",variant:"a",filter:"kintsugi_cyanotype",intensity:.88,warmthPct:90,atmosphereFx:"ember_lanterns",prismFold:3,note:"Flooded sea and gold-veined walkway fold softly upside down into the zenith sky while glowing paper lanterns rise between horizons."},{rank:11,tag:"11 · CHROMA DRIFT SOLARIUM",title:"Breathing Prism Liquid Temple",stageId:"dream_hub",variant:"b",filter:"melting_solarium",leftFilter:"shimmer_refraction",blendMix:.52,intensity:.88,warmthPct:90,atmosphereFx:"ember_lanterns",prismFold:1,chromaDrift:!0,dreamWarp:!0,note:"3-Fold prism Solarium fused with soap-bubble Shimmer while continuous luminance-locked Chroma Drift glides through the spectrum."},{rank:12,tag:"12 · SPECTRAL EVENT HORIZON",title:"Solarized Thin-Film Black Hole",stageId:"title",variant:"c",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"solarized",note:"Thin-film opalescent interference sweeping across the relativistic Einstein arch & 18,000 orbiting prism dust grains."},{rank:13,tag:"13 · AERIAL STAINED-GLASS NAVE",title:"Cathedral Caustics From Above",stageId:"dream_hub",variant:"d",filter:"stained_glass_caustics",intensity:.92,warmthPct:90,atmosphereFx:"aurora_ribbons",camRigMode:"aerial",note:"Levitating 10m beneath the vault ribs looking down across leaded stained-glass piers and dancing golden underwater caustic webs."},{rank:14,tag:"14 · LEVITATING SUMI-E ECLIPSE",title:"Moonlit Ink & Plankton Sea",stageId:"dream_walk_mirror",variant:"a",filter:"bioluminescent_sumie",intensity:.92,warmthPct:36,atmosphereFx:"ember_lanterns",camRigMode:"levitate",dreamWarp:!0,note:"Weightless dream hover above a twinkling bioluminescent plankton ocean beneath a stark black ink eclipse and drifting paper lanterns."},{rank:15,tag:"15 · AEROCHROME KIRLIAN GARDEN",title:"Infrared Crimson Ruins & Gold Rain",stageId:"dream_hub",variant:"a",filter:"aerochrome_kirlian",intensity:.9,warmthPct:90,atmosphereFx:"inverted_rain",note:"Kodak Aerochrome rose-crimson infrared ruins framed by flickering cyan-gold Kirlian silhouette coronas and rising gold drops."},{rank:16,tag:"16 · ARCHIVED 1,417 MEMORY SLIDES",title:"Escher Glass Slides & Mikoshi Mist",stageId:"dream_hub",variant:"b",filter:"oneiric_mikoshi",intensity:.9,warmthPct:86,atmosphereFx:"memory_frames",prismFold:3,note:"36 glowing photographic lantern slides from archived watches spiraling through twilight mist and an inverted Escher sky-sea."},{rank:17,tag:"17 · CELESTIAL CONSERVATORY (NEW 3D)",title:"Overgrown Dome × Stained-Glass Caustics",stageId:"dream_hub",variant:"e",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",camRigMode:"levitate",note:"Shattered Victorian Zeiss meridian dome, hanging bioluminescent willows & rotating brass armillaries bathed in underwater caustics."},{rank:18,tag:"18 · CLOCKWORK HOURGLASS VAULT (NEW 3D)",title:"Inverted Time × Kintsugi Escher Fold",stageId:"dream_walk_mirror",variant:"f",filter:"kintsugi_cyanotype",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.92,warmthPct:90,atmosphereFx:"inverted_rain",prismFold:3,note:"Submerged astronomical clock gears, upward-pouring golden sand cascades & levitating furniture inside an inverted double horizon."},{rank:19,tag:"19 · PRISM LABYRINTH × MEDUSAE (NEW 3D)",title:"Infinity Monoliths & Astral Jellyfish",stageId:"dream_hub",variant:"g",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.48,intensity:.9,warmthPct:90,atmosphereFx:"biolum_jellyfish",prismFold:2,note:"Dichroic infinity-corridor monolith mirrors surrounded by 18 pulsing bioluminescent astral medusae & hexagonal mandala folds."},{rank:20,tag:"20 · CONSERVATORY WORMHOLE × AEROCHROME",title:"Infrared Botanical Dome & Sky Rift",stageId:"dream_walk_mirror",variant:"e",filter:"aerochrome_kirlian",intensity:.9,warmthPct:90,atmosphereFx:"portal_vortex",camRigMode:"levitate",dreamWarp:!0,note:"Weeping bioluminescent willows and arched conservatory glass beneath a colossal breathing gravitational sky wormhole in Aerochrome infrared."},{rank:21,tag:"21 · LIBRARY OF 1,417 WATCHES (NEW 3D)",title:"Sunken Archive × Impasto & Memory Slides",stageId:"dream_hub",variant:"h",filter:"impasto_reverie",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.88,warmthPct:90,atmosphereFx:"memory_frames",camRigMode:"levitate",note:"52 submerged archive towers lit by 1,417 glowing watch cylinders and 720 fluttering parchment pages drifting in velvet violet impasto."},{rank:22,tag:"22 · CHANDRA X-RAY QUASAR JETS",title:"Relativistic Polar Synchrotron Horizon",stageId:"title",variant:"c",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"ultraviolet_x",note:"Twin helical synchrotron plasma jets erupting along the black hole spin axis in ultraviolet X-ray emission over 18,000 real stars."},{rank:23,tag:"23 · DROSTE INFINITE PORTAL",title:"Recursive Library of 1,417 Watches",stageId:"dream_hub",variant:"h",filter:"abyssal_stargate",intensity:.9,warmthPct:90,atmosphereFx:"memory_frames",prismFold:4,note:"Log-polar conformal Droste recursion spiraling 52 submerged library towers and glowing watch cylinders around a navigable mirror core."},{rank:24,tag:"24 · IMAX FISHEYE CONSERVATORY",title:"180° Planetarium Dome & Sky Wormhole",stageId:"dream_hub",variant:"e",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"portal_vortex",prismFold:5,camRigMode:"levitate",note:"Curved 180° Zeiss fisheye planetarium lens bending arched conservatory glass & stained-glass underwater caustics around the Horizon Wormhole."}],Ts=[{index:1,tag:"CHAPTER 01 / 08 · SOLARIZED EVENT HORIZON",title:"Thin-Film Spectral Black Hole",subtitle:"18,000-star live sky occluded by relativistic gravitational lensing & opalescent corona.",durationMs:9e3,stageId:"title",variant:"c",cosmicSpectral:"solarized",triggerFlareAtMs:2800},{index:2,tag:"CHAPTER 02 / 08 · NEURAL-OPTIC OVERSEER",title:"Air-Gapped Hull & Optical Interferometer",subtitle:"3D containment cages inside voice-reactive 3:2/5:4 Lissajous resonance fringes.",durationMs:8500,stageId:"overseer_wakeup",variant:"d",overseerPhase:"exploded_hull",cosmicSpectral:"cherenkov"},{index:3,tag:"CHAPTER 03 / 08 · PRESERVED 2D PORTRAIT",title:"Across the Table · Living Watercolor Halo",subtitle:"Original wiped-impasto DreamCanvas framed by bioluminescent watercolor wisps & rising steam.",durationMs:7500,stageId:"dialogue_dream",variant:"d",warmthPct:88},{index:4,tag:"CHAPTER 04 / 08 · KINTSUGI CYANOTYPE",title:"Golden Fractures & Upward Rain",subtitle:"Prussian-blue photogram veined with molten 3D gold leaf while amber rain rises into the eclipse.",durationMs:9500,stageId:"dream_hub",variant:"a",filter:"kintsugi_cyanotype",intensity:.9,warmthPct:90,atmosphereFx:"inverted_rain",triggerPulseAtMs:3200},{index:5,tag:"CHAPTER 05 / 08 · STAINED-GLASS CAUSTICS",title:"Drowned Rose-Window Cathedral",subtitle:"3D leaded cathedral glass facets illuminated by dancing underwater prismatic caustic webs.",durationMs:9500,stageId:"dream_hub",variant:"d",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"aurora_ribbons"},{index:6,tag:"CHAPTER 06 / 08 · 6-FOLD ASTRAL MANDALA",title:"Cathedral of Six Mirrors",subtitle:"Hexagonal peripheral prism fold fusing Opaline Mirage × Abyssal Stargate around Astrolabe Rings.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"c",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.46,intensity:.9,warmthPct:90,atmosphereFx:"celestial_rings",prismFold:2,triggerPulseAtMs:3600},{index:7,tag:"CHAPTER 07 / 08 · BIOLUMINESCENT SUMI-E",title:"Wet Ink & Deep-Sea Spores",subtitle:"Japanese mulberry ink-wash ruins blooming with luminous cyan-coral edge fire & sky lanterns.",durationMs:9500,stageId:"dream_hub",variant:"b",filter:"bioluminescent_sumie",intensity:.9,warmthPct:86,atmosphereFx:"ember_lanterns",dreamWarp:!0},{index:8,tag:"CHAPTER 08 / 10 · OVERGROWN CONSERVATORY",title:"Celestial Dome & Horizon Wormhole",subtitle:"Arched Zeiss glass conservatory, weeping bioluminescent willows & stained-glass underwater caustics.",durationMs:9500,stageId:"dream_hub",variant:"e",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"portal_vortex"},{index:9,tag:"CHAPTER 09 / 10 · INVERTED-TIME VAULT",title:"Clockwork Hourglass × Kintsugi Escher",subtitle:"Submerged astronomical gears, upward golden sand cascades & levitating chairs in an inverted double horizon.",durationMs:9500,stageId:"dream_walk_mirror",variant:"f",filter:"kintsugi_cyanotype",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.92,warmthPct:90,atmosphereFx:"inverted_rain",prismFold:3},{index:10,tag:"CHAPTER 10 / 11 · INFINITE PRISM LABYRINTH",title:"Dichroic Monoliths & Astral Medusae",subtitle:"Infinity-corridor mirror monoliths surrounded by pulsing bioluminescent jellyfish & Chroma Drift.",durationMs:1e4,stageId:"dream_hub",variant:"g",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.48,intensity:.9,warmthPct:90,atmosphereFx:"biolum_jellyfish",chromaDrift:!0,dreamWarp:!0},{index:11,tag:"CHAPTER 11 / 11 · ARCHIVE OF 1,417 WATCHES",title:"Sunken Library & Fluttering Pages",subtitle:"52 submerged obsidian archive towers glowing with 1,417 memory cylinders and 720 rising pages.",durationMs:1e4,stageId:"dream_hub",variant:"h",filter:"impasto_reverie",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.88,warmthPct:90,atmosphereFx:"memory_frames"}],es=[{id:"none",label:"Atmos: Default"},{id:"inverted_rain",label:"Atmos: ↑ Gold Rain"},{id:"starlight_spores",label:"Atmos: ✦ Bokeh Spores"},{id:"eclipse_shards",label:"Atmos: ◆ Eclipse Shards"},{id:"aurora_ribbons",label:"Atmos: 〰 Aurora Curtains"},{id:"celestial_rings",label:"Atmos: ◯ Astrolabe Rings"},{id:"ember_lanterns",label:"Atmos: ✧ Sky Lanterns"},{id:"memory_frames",label:"Atmos: ▭ Memory Slides"},{id:"biolum_jellyfish",label:"Atmos: 🪼 Astral Medusae"},{id:"portal_vortex",label:"Atmos: ◎ Horizon Wormhole"}],Sa=[{id:0,label:"Lens: Normal"},{id:1,label:"Lens: ◈ 3-Fold Prism"},{id:2,label:"Lens: ✳ 6-Fold Mandala"},{id:3,label:"Lens: ⇅ Escher Horizon"},{id:4,label:"Lens: ✦ Droste Portal"},{id:5,label:"Lens: ◎ IMAX Fisheye"}],oi=[{rank:1,chapterTag:"01 · OPENING COSMOS",title:"Silver Disk, Gold Horizon",stageId:"title",variant:"c",quote:"The disk is silver and only the horizon burns gold. It looks photographed, and the quiet serif title trusts it."},{rank:2,chapterTag:"02 · ACROSS THE TABLE",title:"The Face Memory Wiped Away",stageId:"dialogue_dream",variant:"b",warmthPct:88,quote:"The face is wiped away, but the hands and the steam are not. That is how memory keeps a person."},{rank:3,chapterTag:"03 · IMPASTO REVERIE",title:"Two Cups, Two Empty Chairs",stageId:"dream_walk_kitchen",variant:"a",filter:"impasto_reverie",intensity:.86,warmthPct:90,landmark:"kitchen",quote:"The same table, now a painting you can walk up to. Two cups still steaming, two empty chairs."},{rank:4,chapterTag:"04 · ONEIRIC MIKOSHI",title:"The Eclipse Turns Violet",stageId:"dream_hub",variant:"a",filter:"oneiric_mikoshi",intensity:.88,warmthPct:90,quote:"On one side, stone. On the other, violet haze, columns thinning to glass and koi smeared into lantern light."},{rank:5,chapterTag:"05 · LUCID PALIMPSEST",title:"Three Mirrors, One Turning Head",stageId:"dream_walk_mirror",variant:"c",filter:"lucid_palimpsest",intensity:.9,warmthPct:90,quote:"Turn your head and the world lags behind: three mirrors, copper and blue ghosts, koi drawn out into streaks."},{rank:6,chapterTag:"06 · OPALINE MIRAGE",title:"Mother-of-Pearl Drowned Cathedral",stageId:"dream_walk_mirror",variant:"d",filter:"opaline_mirage",intensity:.88,warmthPct:90,quote:"Opaline needed architecture. These ribs catch it like wet shell, and one pale mirror waits at the end of the nave."},{rank:7,chapterTag:"07 · VELVET PHOSPHENE",title:"Warmth Leaves the Room",stageId:"dream_walk_threshold",variant:"b",filter:"velvet_phosphene",intensity:.89,warmthPct:28,quote:"The room never changes shape. Magenta veins drain to ice blue, and the white door stays exactly as bright."},{rank:8,chapterTag:"08 · CRYO CODA",title:"One Small Ring, Five Years",stageId:"hibernation_instruments",variant:"c",warmthPct:28,quote:"After all that color, one small silver ring in the dark and a five-year sleep. The restraint is what lands."}],Le=[{id:"filmic_clean",category:"clean",label:"Filmic Clean",shortDesc:"Baseline ACES filmic lighting, soft bloom & subtle grain (for clean reference)."},{id:"nocturne_halation",category:"clean",label:"Nocturne Halation",shortDesc:"Velvet abyssal shadows, warm anamorphic halation bleed & gentle chromatic drift."},{id:"oneiric_mikoshi",category:"psychedelic",label:"1 · Oneiric Mikoshi",shortDesc:"Dreamy non-digital Cyberpunk 2077 memory-space: 3D world-space contour pulse waves, velvet dissolution & silky ghost trails."},{id:"impasto_reverie",category:"psychedelic",label:"2 · Impasto Reverie",shortDesc:"Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt."},{id:"opaline_mirage",category:"psychedelic",label:"3 · Opaline Mirage",shortDesc:"Mother-of-pearl 3D normal interference, curved 4-band liquid prism dispersion & dreamy mirage refraction."},{id:"lucid_palimpsest",category:"psychedelic",label:"4 · Lucid Palimpsest",shortDesc:"Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons."},{id:"velvet_phosphene",category:"psychedelic",label:"5 · Velvet Phosphene",shortDesc:"Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%."},{id:"shimmer_refraction",category:"psychedelic",label:"6 · Shimmer Refraction",shortDesc:"Annihilation-inspired living prism: breathing depth-warped air, soap-film edge iridescence & curved peripheral crystal echoes."},{id:"kintsugi_cyanotype",category:"psychedelic",label:"7 · Kintsugi Cyanotype",shortDesc:"Herschel Prussian-blue solarized photogram crisscrossed by molten 3D world-space gold-leaf fracture veins."},{id:"abyssal_stargate",category:"psychedelic",label:"8 · Abyssal Stargate",shortDesc:"Relativistic gravitational dream-lens pulling horizons into concentric mandala mist & long iridescent koi light-ribbons."},{id:"melting_solarium",category:"psychedelic",label:"9 · Melting Solarium",shortDesc:"1960s liquid mineral-oil projection in 3D: swirling advection currents, orchid-vermilion-turquoise glaze & sunlit meniscus rings."},{id:"bioluminescent_sumie",category:"psychedelic",label:"10 · Bioluminescent Sumi-e",shortDesc:"Wet Japanese ink-wash bleeding across mulberry rice paper with glowing deep-sea cyan-coral silhouette fire & abyssal spores."},{id:"stained_glass_caustics",category:"psychedelic",label:"11 · Stained-Glass Caustics",shortDesc:"3D world-space leaded cathedral stained-glass jewel panes washed in animated underwater golden-prismatic caustic webs."},{id:"aerochrome_kirlian",category:"psychedelic",label:"12 · Aerochrome Kirlian",shortDesc:"Kodak Aerochrome crimson-rose infrared film stock radiating electric cyan-gold Kirlian corona halos off 3D silhouettes."}],ut=[{id:"point_bloom",label:"01 · Cold Start / Bloom",animCue:"anim_transfer"},{id:"exploded_hull",label:"02 · Air-Gapped Hull",animCue:"anim_blind_clock"},{id:"clock_dial",label:"03 · 41,802 Yr Clock",animCue:"anim_epochs"},{id:"sol_centauri",label:"04 · Sol–α Centauri",animCue:"anim_shell"},{id:"survey_net",label:"05 · 10-LY Survey Net",animCue:"anim_shell"},{id:"pair_link",label:"06 · 1419 ↔ 1420 Pair",animCue:"anim_shell"},{id:"aperture_open",label:"07 · Aperture Unseal",animCue:"anim_aperture"}],Oe=[{id:"title",index:1,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Title Screen",subtitle:"Blending original live starfield (0) with First Signal Black Hole (A)",description:"Compare 0 (Original) and A (Afterlight Black Hole) against three tailored 0×A blends that pair our real 18,000-star sky with the black hole and Zeiss restraint.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Live Sky",origin:"original",summary:"Current Instance-1419 centered serif title floating over our live drifting 3D starfield."},{key:"a",badge:"A",name:"First Signal · Black Hole",origin:"elevated",summary:"Full Afterlight-inspired treatment: engraved orbital-9 seal on left + fiery First Signal black hole & nebula backdrop on right. Drag to orbit."},{key:"b",badge:"B",name:"0×A · Live Cosmos + Black Hole",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Our real 18,000-star OpticsScene sky behind the transparent relativistic Black Hole (occluding stars behind its event horizon!) + engraved orbital-9 seal."},{key:"c",badge:"C",name:"0×A · Quiet Zeiss Aperture Eclipse",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Original centered serif typography & Zeiss minimalism over our real starfield, with a cool champagne-silver Zeiss-tinted Black Hole breathing off-center."},{key:"d",badge:"D",name:"0×A · Deep Sky + Bronze Eclipse",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Our real deep-space starfield paired with the articulated bronze telescope eclipse probe & quiet Zeiss serif title."}]},{id:"overseer_wakeup",index:2,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Overseer · Cold Start",subtitle:"Blending 2D Zeiss Schematics (0) with First Signal Black Hole + 3D Charts (A)",description:"Preserves our original Layout A right-side Overseer dialogue while blending our clinical 2D Zeiss schematics directly with the 3D Black Hole & 3D Survey Net.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!0,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Zeiss Schematics",origin:"original",summary:"Current WakeupBriefingCanvas 2D vector diagrams (transfer wave, deep-time ring, 32-node survey net, aperture)."},{key:"a",badge:"A",name:"First Signal Black Hole + 3D Charts",origin:"elevated",summary:"Warm gold-amber Black Hole & 3D Clock / Sol–Centauri / Survey-Net / Pair-Link charts with obsidian-brass ribbon."},{key:"b",badge:"B",name:"0×A · Zeiss Glass Over Black Hole",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Layers our crisp 2D Zeiss telemetry hairlines transparently over the live 3D First Signal Black Hole & 3D orbital charts, preserving our clinical blue-slate dialogue."},{key:"c",badge:"C",name:"0×A · Cold-Glass Black Hole + Cyan 3D Net",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Pure 3D First Signal Black Hole & 3D Survey Net graded in cool champagne-silver & Zeiss cyan, seamlessly matching our original clinical Overseer chrome."},{key:"d",badge:"D",name:"0×A · Holographic Neural-Optic Resonance",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Surrounds the 3D Black Hole & all 7 Overseer phases with live Newton-ring optical interference & voice-reactive 3:2/5:4 Lissajous resonance harmonics."}]},{id:"sibling_comms",index:3,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Sibling 1420 · Relay Call",subtitle:"Blending original sky-overlay comms (0) with Dual Black-Hole Relay (A)",description:"Keep our 14 light-minute sibling conversation feel while blending the live 3D starfield with twin eclipse relay orbs and mint-gold signal telemetry.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Sky Overlay Comms",origin:"original",summary:"Current live 3D sky with slim mint-accented 14 LIGHT-MIN · 14m LAG glass panel."},{key:"a",badge:"A",name:"Dual Black-Hole Relay",origin:"elevated",summary:"Warm gold Probe 1419 & Probe 1420 black-hole orbs with traveling carrier pulse and obsidian-brass comms column."},{key:"b",badge:"B",name:"0×A · Live Sky + Mint-Gold Dual Orbs",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our real 18,000-star sky behind transparent Dual-Orb Relay (warm gold 1419 + mint-teal 1420 orb & pulse) with our original slim mint comms glass panel."},{key:"c",badge:"C",name:"0×A · Live Sky + Brass-Mint Waveform",origin:"hybrid",blendTag:"80% 0 · 20% A",summary:"Unobstructed live navigable 3D starfield + our original comms layout gently elevated with warm brass-mint hairlines & voice-reactive carrier bars."},{key:"d",badge:"D",name:"0×A · 14-Min Quantum Ribbon + Dual Orbs",origin:"hybrid",blendTag:"50% 0 · 50% FX",summary:"Real 18,000-star sky + Mint-Gold Dual Orbs braided by a live 14-light-minute relativistic carrier wave packet & Zeiss-mint phase lock ring."}]},{id:"dream_hub",index:4,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Dream Hub · Multi-Room 3D vs 2D Cloud",subtitle:"Open navigable 3D dream hub with 0×A Twilight-Mist biomes & 5 Psychedelic Filters",description:"Compare 0 (2D Twilight Cloud) and A (Flooded Obsidian Courtyard) against 0×A dreamy biomes (Twilight Mist & Astral Glass) — test all 5 organic-psychedelic filters + Split Compare below!",defaultVariant:"b",defaultFilter:"oneiric_mikoshi",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Our current 2D pan-and-wipe condensation mist expanse (DreamWorldScene) with organic memory flashes and room surfaces."},{key:"a",badge:"A",name:"Flooded Obsidian Courtyard (Open 3D)",origin:"elevated",summary:"Amber eclipse ruins, fluted stone colonnades, falling golden sand curtains, and 4 glowing memory shrines over reflective water."},{key:"b",badge:"B",name:"0×A · Twilight Mist Courtyard (Indigo 3D)",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original Instance-1419 twilight-indigo Dream Cloud translated into 3D: drifting silk condensation veils, ochre shrine lanterns & glowing dew motes."},{key:"c",badge:"C",name:"0×A · Astral Glass Sanctuary (Cosmic 3D)",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Endless starlit aurora mirror-sea, levitating basalt-brass monolith shards, and giant translucent overhead Zeiss astrolabe rings framing the 4 shrines."},{key:"d",badge:"D",name:"Drowned Cathedral Sanctuary (Open 3D)",origin:"elevated",summary:"Submerged gothic vaults, volumetric cyan god-rays & rotating rose window — stunning paired with Oneiric Mikoshi or Opaline Mirage."},{key:"e",badge:"E",name:"0×A · Overgrown Celestial Conservatory (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Flooded shattered Zeiss meridian dome with 16 iron-brass vault ribs, hanging bioluminescent star-willows, rotating armillary spheres & lotus lanterns."},{key:"f",badge:"F",name:"0×A · Inverted-Time Clockwork Vault (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Colossal submerged astronomical gears & pendulums, upward-pouring golden hourglass sand cascades into a shattered crown, and levitating chairs & porcelain shards."},{key:"g",badge:"G",name:"0×A · Infinite Mirror-Prism Labyrinth (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Dichroic infinity-corridor monolith mirrors, suspended polyhedral prism chandeliers & a twin-crescent refracting halo above the endless mirror sea."},{key:"h",badge:"H",name:"0×A · Sunken Library of 1,417 Watches (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"52 curved obsidian-brass archive towers glowing with exactly 1,417 memory cylinders, 720 swirling parchment pages & suspended brass chandeliers."}]},{id:"dream_walk_kitchen",index:5,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · The Kitchen (Psychedelic Pilgrimage)",subtitle:"42m winding dreamy approach to the Spouse memory table",description:"Walk the curved causeway with 5 organic-psychedelic 3D filters (Oneiric Mikoshi, Impasto Reverie, Opaline Mirage, Lucid Palimpsest, Velvet Phosphene) + live Split Compare.",defaultVariant:"b",defaultFilter:"impasto_reverie",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Sculpted Eclipse Causeway",origin:"elevated",summary:"Fluted sandstone colonnades, floating lintels pouring golden sand curtains, torn linen banners & detailed kitchen table."},{key:"b",badge:"B",name:"0×A · Twilight Mist Causeway",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Original twilight-indigo mist & condensation silk veils drifting around dark columns while the warm amber kitchen table glows like a fragile ember ahead."},{key:"c",badge:"C",name:"0×A · Astral Glass Causeway",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Starlit aurora dome mirrored in dark obsidian glass, levitating monolith fragments, and colossal celestial astrolabe rings overhead."},{key:"d",badge:"D",name:"Liminal Nocturne Pier (Eerie Fog)",origin:"elevated",summary:"Rain-rippled black reflection water, leaning sodium streetlamps in dense slate fog, floating dark window frames & isolated table."},{key:"e",badge:"E",name:"0×A · Overgrown Conservatory Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Shattered celestial botanical dome arching over the kitchen pilgrimage with swaying glowing willow curtains & brass equatorial armillaries."},{key:"f",badge:"F",name:"0×A · Clockwork Hourglass Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk between slowly turning submerged horology gears, levitating chairs & rising golden sand streams toward the glowing kitchen table."},{key:"g",badge:"G",name:"0×A · Mirror-Prism Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Traverse concentric arcs of glowing dichroic infinity-mirror monoliths & hanging prism chandeliers toward the warm kitchen table."},{key:"h",badge:"H",name:"0×A · Library of 1,417 Watches Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk through towering submerged shelves of 1,417 glowing watch cylinders & rising golden pages toward the warm kitchen table."}]},{id:"dream_walk_mirror",index:6,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Steamed Mirror (Psychedelic Pilgrimage)",subtitle:"Aquatic 3D approach with 28 iridescent swimming koi & ocean-caustic mirror",description:"Watch 28 luminous koi paint dreamy persistence trails through the air as you approach the steamed oval brass mirror. Try Opaline Mirage or Lucid Palimpsest!",defaultVariant:"b",defaultFilter:"opaline_mirage",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Submerged Gallery & Shoal",origin:"elevated",summary:"Flooded fluted stone colonnade, rising golden sand/mist, 28 iridescent koi & caustic oval brass mirror."},{key:"b",badge:"B",name:"0×A · Twilight Mist & Koi Shoal",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Deep indigo Dream-Cloud mist with billowing condensation veils and luminous golden-pearl koi circling toward the glowing mirror."},{key:"c",badge:"C",name:"0×A · Astral Mirror Void",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Mirror sea reflecting swirling starlight & overhead astrolabe rings, making the koi shoal look like swimming constellations."},{key:"d",badge:"D",name:"Drowned Cathedral Nave",origin:"elevated",summary:"Towering gothic ribs, volumetric cyan light shafts & rotating rose window framing the mirror."},{key:"e",badge:"E",name:"0×A · Celestial Conservatory & Koi (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi gliding beneath hanging bioluminescent willow vines and shattered emerald-sapphire conservatory vaults toward the mirror."},{key:"f",badge:"F",name:"0×A · Inverted Clockwork Mirror Vault (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Colossal submerged clockwork gears, upward-falling golden hourglass sand & floating memory fragments framing the steamed mirror."},{key:"g",badge:"G",name:"0×A · Infinite Mirror-Prism Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi weaving through colossal dichroic infinity-corridor mirror monoliths toward the steamed oval mirror."},{key:"h",badge:"H",name:"0×A · Sunken Archive Mirror Canyon (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Luminous koi and 720 fluttering pages swirling between 52 submerged library towers toward the steamed mirror."}]},{id:"dream_walk_threshold",index:7,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Wake Threshold (Psychedelic Audit Ascent)",subtitle:"Ascend past Kitchen & Mirror vignettes into the blinding waking doorway",description:"Walk between both surviving memory shrines (test Prune Mirror live!) and climb into the blinding doorway. Try Oneiric Mikoshi or Velvet Phosphene at low Warmth H%!",defaultVariant:"b",defaultFilter:"velvet_phosphene",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Eclipse Ascent · Both Vignettes",origin:"elevated",summary:"Fluted amber ruins, Kitchen Table & Mirror flanking the walkway, rising basalt staircase to the White Door beneath the eclipse."},{key:"b",badge:"B",name:"0×A · Twilight Mist Ascent",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Both warm memory vignettes floating like islands in deep indigo twilight mist before ascending into stark waking light."},{key:"c",badge:"C",name:"0×A · Astral Glass Threshold",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Monumental starlit void & slow-turning celestial astrolabe rings hovering above the threshold stairs and surviving rooms."},{key:"d",badge:"D",name:"Liminal Nocturne Clinical Threshold",origin:"elevated",summary:"Cold fog-wrapped pier with bare lamps fading into darkness as you climb into the blinding exit portal."},{key:"e",badge:"E",name:"0×A · Celestial Conservatory Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through swaying glowing star-willows and open meridian observatory ribs into the blinding waking doorway."},{key:"f",badge:"F",name:"0×A · Inverted Clockwork Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb past frozen levitating memory furniture and giant horology gears into the shattered golden hourglass wake threshold."},{key:"g",badge:"G",name:"0×A · Mirror-Prism Threshold Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through refracting infinity-mirror monoliths and prismatic overhead shafts into the blinding waking doorway."},{key:"h",badge:"H",name:"0×A · Sunken Library Threshold Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb past 1,417 glowing archival watch memories and rising parchment pages into the blinding waking doorway."}]},{id:"dialogue_dream",index:8,group:"dialogue",groupLabel:"III · Conversations & Portraits (0 × A Hybrids)",title:"Dream & Intake Conversations",subtitle:"Original wiped-impasto portraits + Candidate K shader with subtle 0×A polish",description:"Keep our image-based wiped-impasto portraits & Disco Elysium choice plates intact while comparing exact doses of Afterlight’s warm brass & drifting dust/steam.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!0,variants:[{key:"0",badge:"0",name:"Original · Wiped Impasto + Layout A",origin:"original",summary:"Exact live Instance-1419 DreamCanvas (wiped portraits + Candidate K H% shader) with original Layout A ribbon & choices."},{key:"a",badge:"A",name:"Original Portraits + Warm Brass & Motes",origin:"elevated",summary:"Full obsidian-brass ribbon framing + drifting golden dust motes & rising mug steam over our wiped portrait."},{key:"b",badge:"B",name:"0×A · Original Layout + Whisper Motes",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"100% original Layout A chrome, slate-ink wash & Disco Elysium choices, adding ONLY delicate drifting coffee steam & golden motes over the painting."},{key:"c",badge:"C",name:"0×A · Original Portraits + Brass Hairline",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our wiped portraits & Disco Elysium choices paired with Afterlight’s crisp single-pixel burnished-brass warmth bar and soft voice-reactive halo."},{key:"d",badge:"D",name:"0×A · Living Watercolor Aura & Steam",origin:"hybrid",blendTag:"65% 0 · 35% FX",summary:"Keeps our beloved wiped oil-impasto portraits and Layout A dialogue untouched while floating delicate bioluminescent watercolor plumes & silk phase arcs in the left margin."}]},{id:"sky_optics",index:9,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"3D Observatory Sky · Visual Cues",subtitle:"Blending cold Zeiss astrophotography (0) with Solar Brass optics (A)",description:"Pan and zoom our real 18,000-star OpticsScene sky while comparing 0 (pure cold Zeiss) and A (full Solar Brass) against restrained 0×A brass-hairline hybrids.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Cold Zeiss Astrophotography",origin:"original",summary:"Pitch-black deep-field astrophotography with crisp silver-cyan Zeiss hairlines and reticle."},{key:"a",badge:"A",name:"Solar Brass Lens Accents",origin:"elevated",summary:"Full 180-tick warm burnished-brass rim, golden cardinal notches, and subtle warm optical vignette."},{key:"b",badge:"B",name:"0×A · Zeiss Sky + Brass Cardinal Ticks",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Keeps our cold Zeiss inner reticle & pitch-black cosmos completely untouched, adding warm burnished brass strictly on the 4 cardinal lock ticks & center pip."},{key:"c",badge:"C",name:"0×A · Zeiss Inner + Whisper Outer Brass Ring",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original crisp silver-cyan Zeiss reticle nested cleanly inside a faint low-opacity calibrated brass horizon ring."},{key:"d",badge:"D",name:"0×A · Live Gravitational Microlens & JWST Spikes",origin:"hybrid",blendTag:"60% 0 · 40% FX",summary:"Move your pointer across the 18,000-star sky: a floating thin-film Einstein lensing ring with tangential shear arcs and 6-point JWST spikes follows smoothly."}]},{id:"hibernation_instruments",index:10,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"Instrument Bezel & Hibernation Cues",subtitle:"Blending Proposal C Zeiss Iris (0) with Solar Brass Progress Rim & Black Hole Hibernation (A)",description:"Compare our Proposal C Zeiss Iris against Solar Brass perimeter progress arcs and a calm Zeiss-tinted Black Hole 5-year hibernation interlude.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Zeiss Iris Stage",origin:"original",summary:"Current ultra-thin silver/amber concentric Zeiss caliper arcs framing the JWST deep field."},{key:"a",badge:"A",name:"Solar Brass Eyepiece + Progress Rim",origin:"elevated",summary:"Full 180-tick graduated brass eyepiece where the outer ring itself illuminates as the lock-progress indicator."},{key:"b",badge:"B",name:"0×A · Zeiss Iris + Brass Progress Arc",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Keeps our ultra-clean Proposal C Zeiss caliper lines while adopting Afterlight’s crisp illuminated outer golden perimeter progress arc."},{key:"c",badge:"C",name:"0×A · Black Hole + Zeiss Cryo Hibernation",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Slowly breathing champagne-silver Black Hole drifting in deep dark behind our understated Zeiss 5-year cryo hibernation readout."},{key:"d",badge:"D",name:"0×A · Cryo-Frost Filigree & Parhelia Halo",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Slide Warmth H% down (90% → 18%) to watch geometric cryo-ice needles and twin 22° parhelia sundogs bloom organically around the SMACS 0723 eyepiece."}]}],Si="i1419.visualstudio.picks.v2";function Ma(){try{const n=localStorage.getItem(Si);if(!n)return{};const e=JSON.parse(n);return e&&typeof e=="object"?e:{}}catch{return{}}}function Ot(n){try{localStorage.setItem(Si,JSON.stringify(n))}catch{}}function ri(n){const e=["# Instance-1419 · Round 2 Visual Direction (0 × A Hybrids & Psychedelic Dream Filters)","",`Exported: ${new Date().toISOString()}`,""];let t=0;for(const s of Oe){const i=n[s.id],o=i?.notes&&Object.values(i.notes).some(a=>!!a?.trim());if(!(!i?.pick&&!o&&!i?.preferredFilter)){if(i.pick&&t++,e.push(`## ${String(s.index).padStart(2,"0")}. ${s.title}`),i.preferredFilter){const a=Le.find(l=>l.id===i.preferredFilter),r=typeof i.preferredIntensity=="number"?` (${Math.round(i.preferredIntensity*100)}% intensity)`:"";e.push(`- **Preferred Dream Filter:** ${a?.label??i.preferredFilter}${r}`)}for(const a of s.variants){const r=i.pick===a.key,l=i.notes?.[a.key]?.trim();(r||l)&&e.push(`- [${r?"x":" "}] **${a.badge} · ${a.name}**${l?` — ${l}`:""}`)}e.push("")}}return t===0&&e.length<=4&&e.push("_No variants starred or annotated yet._"),e.join(`
`)}function pe(n){return Oe.find(e=>e.id===n)??Oe[0]}function Ps(n,e){const t=e[n.id]?.pick;return t&&n.variants.some(s=>s.key===t)?t:n.defaultVariant}class Ta{ctx=null;masterGain=null;filter=null;lfo=null;lfoGain=null;dreamVoiceGain=null;shimmerVoiceGain=null;wetGain=null;analyser=null;freqBins=null;smoothedEnergy=0;enabled=!1;isDreamMode=!1;warmth01=.9;filterId="oneiric_mikoshi";isEnabled(){return this.enabled}toggle(){return this.setEnabled(!this.enabled),this.enabled}setEnabled(e){if(this.enabled!==e){if(this.enabled=e,e)this.ensureGraph(),this.ctx?.state==="suspended"&&this.ctx.resume(),this.applyMix();else if(this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(1e-4,t,.35)}}}setMood(e,t){this.isDreamMode=e,this.warmth01=Math.max(0,Math.min(1,t/100)),this.enabled&&this.applyMix()}setFilter(e){this.filterId=e,this.enabled&&this.applyMix()}getAudioEnergy(){if(!this.enabled||!this.analyser||!this.freqBins)return this.smoothedEnergy*=.88,this.smoothedEnergy;this.analyser.getByteFrequencyData(this.freqBins);let e=0;const t=Math.min(18,this.freqBins.length);for(let i=0;i<t;i++)e+=this.freqBins[i];const s=Math.min(1,e/(t*115));return this.smoothedEnergy+=(s-this.smoothedEnergy)*.22,this.smoothedEnergy}playMemoryPulse(e){if(!this.enabled||!this.ctx||!this.filter)return;const t=this.ctx,s=t.currentTime;(Math.max(0,Math.min(1,e/100))>.45?[293.66,440,554.37,739.99]:[293.66,392,523.25,659.25]).forEach((a,r)=>{const l=t.createOscillator(),d=t.createGain();l.type=r%2===0?"sine":"triangle",l.frequency.setValueAtTime(a*.994,s),l.frequency.exponentialRampToValueAtTime(a,s+.25),d.gain.setValueAtTime(1e-4,s),d.gain.linearRampToValueAtTime(.055/(r+1),s+.08+r*.06),d.gain.exponentialRampToValueAtTime(1e-4,s+2.4+r*.25),l.connect(d),d.connect(this.filter),l.start(s),l.stop(s+3)})}playPruneDissolve(e){if(!this.enabled||!this.ctx||!this.filter)return;const t=this.ctx,s=t.currentTime,i=369.99+e/100*70;[i,i*.749,i*.5].forEach((o,a)=>{const r=t.createOscillator(),l=t.createGain();r.type="sine",r.frequency.setValueAtTime(o,s+a*.14),r.frequency.exponentialRampToValueAtTime(o*.89,s+2.1+a*.14),l.gain.setValueAtTime(1e-4,s+a*.14),l.gain.linearRampToValueAtTime(.055,s+.22+a*.14),l.gain.exponentialRampToValueAtTime(1e-4,s+2.4+a*.14),r.connect(l),l.connect(this.filter),r.start(s+a*.14),r.stop(s+2.8+a*.14)})}playOpticalAperture(){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx,t=e.currentTime,s=e.createOscillator(),i=e.createBiquadFilter(),o=e.createGain();s.type="sawtooth",s.frequency.setValueAtTime(92,t),s.frequency.exponentialRampToValueAtTime(164,t+.9),s.frequency.exponentialRampToValueAtTime(118,t+1.45),i.type="bandpass",i.frequency.setValueAtTime(360,t),i.Q.value=3.2,o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.045,t+.22),o.gain.exponentialRampToValueAtTime(1e-4,t+1.55),s.connect(i),i.connect(o),o.connect(this.masterGain),s.start(t),s.stop(t+1.65)}playRelativisticFlare(){if(!this.enabled||!this.ctx||!this.filter)return;const e=this.ctx,t=e.currentTime,s=e.createOscillator(),i=e.createGain();s.type="sine",s.frequency.setValueAtTime(55,t),s.frequency.exponentialRampToValueAtTime(110,t+2.8),s.frequency.exponentialRampToValueAtTime(62,t+4),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.09,t+2.4),i.gain.exponentialRampToValueAtTime(1e-4,t+4.1),s.connect(i),i.connect(this.filter),s.start(t),s.stop(t+4.2);const o=e.createOscillator(),a=e.createGain();o.type="triangle",o.frequency.setValueAtTime(329.63,t+2.1),o.frequency.exponentialRampToValueAtTime(587.33,t+3.2),a.gain.setValueAtTime(1e-4,t+2.1),a.gain.linearRampToValueAtTime(.045,t+2.9),a.gain.exponentialRampToValueAtTime(1e-4,t+4.1),o.connect(a),a.connect(this.filter),o.start(t+2.1),o.stop(t+4.2)}ensureGraph(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t;const s=t.createGain();s.gain.value=1e-4,this.masterGain=s;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=520,i.Q.value=.85,this.filter=i;const o=t.createDelay(1),a=t.createDelay(1);o.delayTime.value=.31,a.delayTime.value=.47;const r=t.createGain(),l=t.createGain();r.gain.value=.36,l.gain.value=.36;const d=t.createChannelMerger(2);i.connect(s),i.connect(o),i.connect(a),o.connect(r),r.connect(a),a.connect(l),l.connect(o),o.connect(d,0,0),a.connect(d,0,1);const h=t.createGain();if(h.gain.value=.38,this.wetGain=h,d.connect(h),h.connect(s),typeof t.createAnalyser=="function"){const f=t.createAnalyser();f.fftSize=64,f.smoothingTimeConstant=.78,s.connect(f),f.connect(t.destination),this.analyser=f,this.freqBins=new Uint8Array(new ArrayBuffer(f.frequencyBinCount))}else s.connect(t.destination);const m=[[73.42,"sine",.28],[73.54,"triangle",.11],[110,"sine",.2],[164.81,"sine",.12]];for(const[f,b,u]of m){const y=t.createOscillator(),T=t.createGain();y.type=b,y.frequency.value=f,T.gain.value=u,y.connect(T),T.connect(i),y.start()}const p=t.createGain();p.gain.value=0,p.connect(i),this.dreamVoiceGain=p;for(const[f,b]of[[185,.14],[277.18,.09],[440,.055]]){const u=t.createOscillator(),y=t.createGain();u.type="sine",u.frequency.value=f,y.gain.value=b,u.connect(y),y.connect(p),u.start()}const c=t.createGain();c.gain.value=0,c.connect(i),this.shimmerVoiceGain=c;for(const[f,b]of[[659.25,.028],[830.61,.018]]){const u=t.createOscillator(),y=t.createGain();u.type="sine",u.frequency.value=f,y.gain.value=b,u.connect(y),y.connect(c),u.start()}const v=t.createOscillator(),g=t.createGain();v.type="sine",v.frequency.value=.09,g.gain.value=140,v.connect(g),g.connect(i.frequency),v.start(),this.lfo=v,this.lfoGain=g}applyMix(){if(!this.ctx||!this.masterGain||!this.filter||!this.dreamVoiceGain||!this.shimmerVoiceGain||!this.lfo||!this.lfoGain||!this.wetGain)return;const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(.16,e,.65);let t=0,s=.85,i=.09,o=0,a=.38;this.isDreamMode&&(this.filterId==="oneiric_mikoshi"?(t=140,s=1.5,i=.12,o=.65,a=.48):this.filterId==="impasto_reverie"?(t=-140,s=.7,i=.07,o=.15,a=.34):this.filterId==="opaline_mirage"?(t=280,s=1.8,i=.14,o=1,a=.52):this.filterId==="lucid_palimpsest"?(t=60,s=1.2,i=.17,o=.5,a=.56):this.filterId==="velvet_phosphene"?(t=-60,s=1.9,i=.08,o=.42,a=.46):this.filterId==="shimmer_refraction"?(t=320,s=2.2,i=.19,o=.95,a=.58):this.filterId==="kintsugi_cyanotype"?(t=80,s=1.6,i=.06,o=.72,a=.44):this.filterId==="abyssal_stargate"?(t=190,s=2.5,i=.15,o=.88,a=.62):this.filterId==="melting_solarium"?(t=-80,s=1.4,i=.13,o=.55,a=.52):this.filterId==="bioluminescent_sumie"?(t=-110,s=1.15,i=.065,o=.48,a=.58):this.filterId==="stained_glass_caustics"?(t=240,s=1.9,i=.1,o=.92,a=.6):this.filterId==="aerochrome_kirlian"&&(t=210,s=2.3,i=.16,o=.82,a=.54));const r=this.isDreamMode?740+t:420,l=Math.max(220,r+this.warmth01*(this.isDreamMode?420:180));this.filter.frequency.setTargetAtTime(l,e,.7),this.filter.Q.setTargetAtTime(s,e,.7),this.lfo.frequency.setTargetAtTime(i,e,.7),this.lfoGain.gain.setTargetAtTime(this.isDreamMode?210:100,e,.7),this.dreamVoiceGain.gain.setTargetAtTime(this.isDreamMode?.85:.18,e,.9),this.shimmerVoiceGain.gain.setTargetAtTime(this.isDreamMode?o:0,e,.9),this.wetGain.gain.setTargetAtTime(a,e,.8)}dispose(){this.enabled=!1,this.ctx&&(this.ctx.close(),this.ctx=null),this.masterGain=null,this.filter=null,this.lfo=null,this.lfoGain=null,this.dreamVoiceGain=null,this.shimmerVoiceGain=null,this.wetGain=null,this.analyser=null,this.freqBins=null,this.smoothedEnergy=0}}const Pa=["none","inverted_rain","starlight_spores","eclipse_shards","aurora_ribbons","celestial_rings","ember_lanterns","memory_frames","biolum_jellyfish","portal_vortex"];function Ca(n){const e=new URLSearchParams(n),t={},s=e.get("stage");s&&Oe.some(m=>m.id===s)&&(t.stage=s);const i=Oe.find(m=>m.id===(t.stage??"title"))??Oe[0],o=e.get("variant");o&&i.variants.some(m=>m.key===o)&&(t.variant=o);const a=e.get("filter");a&&Le.some(m=>m.id===a)&&(t.filter=a);const r=e.get("leftFilter");if((r==="raw"||r&&Le.some(m=>m.id===r))&&(t.leftFilter=r),e.has("intensity")){const m=Number(e.get("intensity"));Number.isFinite(m)&&(t.intensity=Math.max(0,Math.min(1,m)))}if(e.has("split")){const m=Number(e.get("split"));Number.isFinite(m)&&m>.01&&m<.99&&(t.split=m)}if(e.get("blend")==="1"&&(t.blend=!0),e.get("loupe")==="1"&&(t.loupe=!0),e.has("time")){const m=Number(e.get("time"));Number.isFinite(m)&&(t.timeScale=Math.max(0,Math.min(3,m)))}const l=e.get("fx");if(l&&Pa.includes(l)&&(t.fx=l),e.has("prism")){const m=Number(e.get("prism"));(m===1||m===2||m===3||m===4||m===5)&&(t.prism=m)}const d=e.get("cam");if((d==="levitate"||d==="aerial")&&(t.cam=d),e.get("drift")==="1"&&(t.drift=!0),e.has("hue")){const m=Number(e.get("hue"));Number.isFinite(m)&&(t.hue=(Math.round(m)%360+360)%360)}if(e.get("warp")==="1"&&(t.warp=!0),e.has("warmth")){const m=Number(e.get("warmth"));Number.isFinite(m)&&(t.warmth=Math.max(18,Math.min(100,Math.round(m))))}const h=e.get("phase");return h&&ut.some(m=>m.id===h)&&(t.phase=h),e.get("hud")==="0"&&(t.hudHidden=!0),e.get("tour")==="1"&&(t.tour=!0),t}function Ea(n){const e=new URLSearchParams;return e.set("visualstudio","1"),e.set("stage",n.stageId),e.set("variant",n.variant),n.supportsWalk&&!(n.stageId==="dream_hub"&&n.variant==="0")&&(e.set("filter",n.filterId),e.set("intensity",n.intensity.toFixed(2)),n.splitCompareOn&&(e.set("split",n.splitX.toFixed(2)),n.leftFilterId&&n.leftFilterId!=="raw"&&e.set("leftFilter",n.leftFilterId),n.blendModeOn&&e.set("blend","1")),n.loupeOn&&e.set("loupe","1"),typeof n.timeScale=="number"&&Math.abs(n.timeScale-1)>.01&&e.set("time",String(n.timeScale)),n.atmosphereFx&&n.atmosphereFx!=="none"&&e.set("fx",n.atmosphereFx),n.prismFold&&n.prismFold>0&&e.set("prism",String(n.prismFold)),n.camRigMode&&n.camRigMode!=="eye"&&e.set("cam",n.camRigMode),n.chromaDriftOn&&e.set("drift","1"),n.hueShiftDeg&&n.hueShiftDeg>0&&e.set("hue",String(Math.round(n.hueShiftDeg))),n.dreamWarpOn&&e.set("warp","1")),n.supportsOverseerPhase&&e.set("phase",n.overseerPhase),n.supportsWarmth&&n.humanityPct!==90&&e.set("warmth",String(Math.round(n.humanityPct))),`?${e.toString()}`}function Mi(n,e=!1){const t=n[0].index!==null,s=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),o={},a={},r=n[0].morphTargetsRelative,l=new Ue;let d=0;for(let h=0;h<n.length;++h){const m=n[h];let p=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const c in m.attributes){if(!s.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+c+'" attribute exists among all geometries, or in none of them.'),null;o[c]===void 0&&(o[c]=[]),o[c].push(m.attributes[c]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const c in m.morphAttributes){if(!i.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[c]===void 0&&(a[c]=[]),a[c].push(m.morphAttributes[c])}if(e){let c;if(t)c=m.index.count;else if(m.attributes.position!==void 0)c=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(d,c,h),d+=c}}if(t){let h=0;const m=[];for(let p=0;p<n.length;++p){const c=n[p].index;for(let v=0;v<c.count;++v)m.push(c.getX(v)+h);h+=n[p].attributes.position.count}l.setIndex(m)}for(const h in o){const m=ni(o[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,m)}for(const h in a){const m=a[h][0].length;if(m===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<m;++p){const c=[];for(let g=0;g<a[h].length;++g)c.push(a[h][g][p]);const v=ni(c);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function ni(n){let e,t,s,i=-1,o=0;for(let d=0;d<n.length;++d){const h=n[d];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=h.normalized),s!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}const a=new e(o),r=new ms(a,t,s);let l=0;for(let d=0;d<n.length;++d){const h=n[d];if(h.isInterleavedBufferAttribute){const m=l/t;for(let p=0,c=h.count;p<c;p++)for(let v=0;v<t;v++){const g=h.getComponent(p,v);r.setComponent(p+m,v,g)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(r.gpuType=i),r}const{cos:nt,sin:Ae,PI:Bs}=Math,ct=Bs*2,Ti=He.smoothstep,Ct=new Te(8835826),ht={transparent:!0,depthWrite:!1,blending:os,toneMapped:!1};function Pi(){let n=1419;return()=>(n=1664525*n+1013904223>>>0)/4294967296}function Ee(n,e,t=0,s=0,i=0){return n.add(e),e.position.set(t,s,i),e}function ys(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);[1,.52,.23,.115,.055,.025,.009,0].forEach((o,a)=>t.addColorStop(a/7,`rgba(255,255,255,${o})`)),e.fillStyle=t,e.fillRect(0,0,128,128);const s=new ns(n),i=new J(1,1);return(o,a,r=16756306,l=1)=>{const d=Ee(o,new Ds(new oa({...ht,color:r,map:s,opacity:l})));return d.geometry=i,d.scale.setScalar(a),d}}function Ci(n,e,t,s,i,o=!1){const a=new aa(e,s,t),r=Ee(n,new rs(new Ue().setFromPoints(a.getPoints(96)),new Is({...ht,color:16759925,opacity:.46}))),l=ys(),d=l(n,.87,16768919),h=o?[-1,1].map(f=>({side:f,sprite:l(n,.28)})):[],m=Ee(d,new se(new Re(.038,16,12),new lt({color:16777196}))),p=Be(r.material.color,i),c=Be(d.material.color,i),v=Be(m.material.color,i),g=o?new ms(new Float32Array(r.geometry.attributes.position.count*3),3):null;return g&&(r.geometry.setAttribute("color",g.setUsage(Rs)),r.material.vertexColors=!0),(f,b,u)=>{p(u),c(u),v(.72*u);const y=.5-.5*nt(f);if(a.getPoint(y,d.position),r.material.opacity=.33+.28*b,d.scale.setScalar(.78+.45*b),g){const T=(.48+.52*Ae(f*3)**2)*(.5+1.5*b);d.material.opacity=.62+.25*T;for(const{side:w,sprite:E}of h){const A=y+w/3;E.material.color.copy(d.material.color),E.material.opacity=.6*T*Ti(Math.min(A,1-A),0,.1),a.getPoint(He.clamp(A,0,1),E.position)}for(let w=0;w<g.count;w++){const E=w/(g.count-1)-y,A=T*Math.exp(-4*E*E)*Math.exp(6*(nt(3*ct*E)-1));g.setXYZ(w,.72+1.6*A,.72+2.4*A,.72+3*A)}g.needsUpdate=!0}}}function is(n,e,t,s){return Ee(n,new se(new Ze(e,t,8,192),s))}function Ei(n,e,t,s,i=0){const o=Fa(e,t,s,i);return Ee(n,new ls(o,new Is({...ht,color:16764295,opacity:.8})))}function Aa(){const n=document.createElement("canvas"),e=Pi();n.width=n.height=1024;const t=n.getContext("2d");t.fillStyle="#d1c9ba",t.fillRect(0,0,1024,1024);for(let i=0;i<65536;i++)t.fillStyle=e()<.48?"#32211627":"#fff8db43",t.fillRect(e()*1024,e()*1072-48,.3+e(),e()**4*120);const s=new ns(n);return s.wrapS=s.wrapT=ui,s.anisotropy=4,(i,o,a=.68)=>new tt({color:i,roughness:o,metalness:a,map:s,roughnessMap:s,bumpMap:s,bumpScale:.024})}function _a(n,e,t,s,i,o,a,r,l=0,d=!0){const h=[];for(let c=0;c<t;c++){const v=new us,g=l+ct*c/t+a/2,f=ct/t-a,b=Math.min(a*.22,f*.13);v.absarc(0,0,i,g,g+f,!1),v.absarc(0,0,s,g+f-b,g+b,!0),v.closePath();const u=new vs(v,{depth:o,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:Math.max(2,Math.ceil(f*16))}).translate(0,0,-o/2),y=u.index?u.toNonIndexed():u;y!==u&&u.dispose(),y.hasAttribute("normal")||y.computeVertexNormals();const T=y.getAttribute("position"),w=new ms(new Float32Array(T.count*2),2);for(let E=0;E<T.count;E++){const A=T.getX(E),S=T.getY(E);w.setXY(E,Math.hypot(A,S)*.68+T.getZ(E)*.42,Math.atan2(S,A)*5/ct)}h.push(y.setAttribute("uv",w))}const m=Mi(h);if(h.forEach(c=>c.dispose()),!m)throw new Error("Incompatible probe casting geometry");const p=Ee(n,new se(m,e));return p.receiveShadow=p.castShadow=d,p}function Ai(n,e,t){Ee(n,new qe(new Ue().setFromPoints(e),new we({...ht,uniforms:{tint:{value:new Te(t)}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=170./max(.001,gl_Position.w);}",fragmentShader:`uniform vec3 tint; void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(tint,exp(-125.*r*r)+.49*exp(-19.*r*r));}`})))}const _i=()=>new tt({color:15313500,metalness:.64,roughness:.33}),_s={attach:Ee,additive:ht,casting:_a,ring:is,vernier:Ei,cyan:Ct};function hs(n){return new Ue().setAttribute("position",new Ye(n,3))}function Fa(n,e,t,s){const i=[];for(let o=0;o<e;o++){const a=o*ct/e,r=t*(o%10===0?1:o%5===0?.62:.28);for(const l of[n,n-r])i.push(l*nt(a),l*Ae(a),s)}return hs(i)}function Be(n,e){const t=n.clone();return s=>n.lerpColors(t,e,s)}function Fi(n){return new we({uniforms:{tint:n},vertexShader:`varying vec3 n; varying vec2 p;
      void main(){
        n=normalMatrix*normal; p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec3 n; varying vec2 p; uniform float tint;
      void main(){
        vec3 N=normalize(n);
        float r=length(p), a=dot(p/max(r,.0001),vec2(.8,.6));
        float grain=fract(sin(floor(r*266.)*73.37)*503.4);
        float light=.48+.31*dot(N,vec3(.39,.8,.45))+.17*grain;
        float gloss=pow(max(0.,1.-abs(a)),5.)+.63*pow(abs(a),13.);
        float shine=pow(max(0.,dot(N,vec3(-.72,.24,.65))),12.);
        vec3 metal=mix(vec3(.94,.59,.26),vec3(.82,.85,.89),tint);
        vec3 c=metal*light*(.43+.94*gloss)+vec3(.69*shine+.22*gloss*gloss);
        gl_FragColor=vec4(c,1.);
      }`})}function Ii(n,{attach:e,additive:t}){const s={power:{value:0},tint:{value:0},flash:{value:0}};return{beam:e(n,new se(new J(8,8),new we({...t,uniforms:s,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p; uniform float power,tint,flash;
      void main(){
        float r=length(p);
        vec3 rays=abs(vec3(p.y,dot(p,vec2(.866,.5)),dot(p,vec2(.866,-.5))));
        float spike=dot(exp(-rays*62.),vec3(1.,.51,.51))*exp(-r*1.6);
        float light=exp(-r*3.3)+spike+.27*exp(-abs(p.y)*158.-r*.89);
        vec3 hue=mix(vec3(1.,.48,.13),vec3(.31,.77,1.),tint);
        vec3 c=light*hue+vec3(1.7*exp(-r*14.));
        if(flash>0.){
          vec3 fringe=mix(vec3(1.,.38,.085),vec3(.11,.87,1.),smoothstep(.06,.68,r));
          float split=dot(exp(-abs(rays-.035*r)*89.),vec3(.9,.53,.53));
          c+=flash*fringe*(split+.44*exp(-abs(r-.52)*21.)+.32+1.1*exp(-abs(r-.26)*13.))*exp(-r*1.35);
        }
        gl_FragColor=vec4(c*power,1.-smoothstep(3.,4.,r));
      }`}))),u:s}}function Ia(n,e){const{attach:t,additive:s,casting:i,ring:o,vernier:a,cyan:r}=e,l=t(n,new N),d=t(l,new N),{beam:h,u:m}=Ii(l,e),p=Fi(m.tint),c=new lt({...s,color:16761711,opacity:.63}),v=new vi({...s,color:16760426,opacity:.42,dashSize:.071,gapSize:.067}),g=new Is({...s,color:16757858,opacity:.34}),f=[Be(g.color,r),Be(c.color,r),Be(v.color,r)],b=[];for(let M=0;M<8;M++){const F=M*ct/8;for(const C of[-3.6,3.6])b.push(.86*nt(F),.86*Ae(F),C)}t(d,new ls(hs(b),v)).computeLineDistances();const u=[1.18,1.77,2.4].map((M,F)=>{const C=t(d,new N),z=.39+F*.12,L=8+4*F;i(C,p,L,M-.035,M+.035,2*z,ct/L-.051,.009,0,!1);for(const Q of[-1,1])i(C,p,L/2,M-.095,M+.079,.091,.065,.012,0,!1).position.z=Q*z,o(C,M-.047,.012,c).position.z=Q*(z+.069);const q=a(C,M+.23,L*15,.137,z);f.push(Be(q.material.color,r)),o(C,M+.27,.019,p).position.z=z;const ae=[];for(let Q=0;Q<L*3;Q++)for(const Z of[-1,1])for(let oe=0;oe<8;oe++)for(const fe of[oe/8,(oe+1)/8]){const _e=(Q+fe*Z*2)*ct/(L*3);ae.push(M*nt(_e),M*Ae(_e),z*(2*fe-1))}return t(C,new ls(hs(ae),g)),{cage:C,r:M,half:z,speed:[.21,-.14,.09][F]}});t(l,new se(new Re(.43,64,40),new we({uniforms:m,vertexShader:`varying vec3 n;
      void main(){n=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n; uniform float tint,power;
      void main(){
        float r=length(n.xy), rim=pow(r,12.);
        vec3 hue=mix(vec3(1.,.51,.12),vec3(.31,.82,1.),tint);
        vec3 c=hue*(.045+rim+1.6*exp(-r*4.))+vec3(1.7*exp(-r*r*27.));
        gl_FragColor=vec4(c*power,1.);
      }`})));const y=o(d,.69,.012,c.clone()),T=new Re(.032,12,8),w=new lt({color:16773579}),E=[0,2.45,4.12].map(M=>{const F=t(y,new se(T,w));return F.position.set(.69*nt(M),.69*Ae(M),0),F}),A=new we({...s,side:St,forceSinglePass:!0,uniforms:{...m,time:{value:0},spread:{value:0}},vertexShader:`varying vec3 n,v; varying vec2 coord;
      void main(){
        vec4 q=modelViewMatrix*vec4(position,1.);
        v=-q.xyz; n=normalMatrix*normal; coord=uv; gl_Position=projectionMatrix*q;
      }`,fragmentShader:`varying vec3 n,v; varying vec2 coord; uniform float time,tint,power,spread;
      void main(){
        float rim=1.-clamp(abs(dot(n,v))/max(.0001,length(n)*length(v)),0.,1.);
        float wave=sin(21.*coord.y-2.1*time+1.6*sin(18.84956*coord.x+time));
        float edge=smoothstep(0.,.16,min(coord.y,1.-coord.y));
        vec3 hue=mix(vec3(1.,.59,.23),vec3(.32,.85,1.),tint);
        gl_FragColor=vec4(hue,power*edge*spread*(.025+.26*rim*rim)*(.64+.36*wave));
      }`}),S=u.slice(1).map(({r:M},F)=>t(d,new se(new ue(u[F].r,M,1,80,1,!0).rotateX(Bs/2),A)));return h.position.z=.44,f.push(Be(y.material.color,r)),{root:l,update({t:M,age:F,voiceLevel:C,az:z,el:L},q){f.forEach(Z=>Z(q)),d.rotation.set(L,z-1.05+.06*Ae(.31*M),.4,"ZXY");const ae=He.smoothstep(F,0,2.5);A.uniforms.time.value=M,A.uniforms.spread.value=Ti(ae,.35,1),u.forEach(({cage:Z,speed:oe},fe)=>{Z.position.z=(1-fe)*2.56*ae,Z.rotation.z=M*oe}),S.forEach((Z,oe)=>{const fe=u[oe].cage.position.z-u[oe].half,_e=u[oe+1].cage.position.z+u[oe+1].half;Z.visible=fe>_e,Z.scale.z=Math.max(.001,fe-_e),Z.position.z=(fe+_e)/2});const Q=.5+.5*Ae(2.4*M);y.rotation.z=M*1.46,E.forEach((Z,oe)=>Z.scale.setScalar(.91+.23*nt(M*3+oe*2)+.4*C)),y.scale.setScalar(1+.07*Q+.16*C),y.material.opacity=.24+.18*Q+.5*C,m.tint.value=q,m.power.value=.96+.16*Q+.44*C}}}function Ra(){const n=new us;return n.absarc(-4.2,0,4.2,-.21,1.18,!1),n.absarc(-4.2,0,6.5,1.18,-.21,!0),n.closePath(),new vs(n,{depth:.018,bevelSize:.019,bevelThickness:.012,bevelSegments:3,curveSegments:32}).applyMatrix4(new Ge().makeShear(0,-.024,0,.026,0,0))}function Da(n,e){const{attach:t,casting:s,ring:i,vernier:o,cyan:a}=e,r=t(n,new N),l=t(r,new N,0,0,.31);r.position.z=5.8,r.scale.setScalar(.51);const{beam:d,u:h}=Ii(r,e);d.position.z=-.25,d.renderOrder=2;const m={tint:h.tint,flash:h.flash},p=Fi(m.tint),c=new tt({color:3750206,metalness:.63,roughness:.42});t(l,new se(new Ls(3.21,32,192),new we({uniforms:m,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p; uniform float tint,flash;
      void main(){
        float r=length(p), d=max(0.,r-3.98);
        float glint=pow(abs(dot(p/max(.0001,r),vec2(.92,.39))),6.);
        float ridges=pow(.5+.5*cos(d*58.),4.);
        vec3 hue=mix(vec3(.91,.59,.3),vec3(.47,.81,1.),tint);
        vec3 light=hue*(.04+glint*.13+flash*.05)*(.51+.49*ridges)*exp(-1.6*d);
        gl_FragColor=vec4(vec3(.014,.017,.03)+light,1.);
      }`}))),s(l,c,12,3.23,3.97,.059,.019,.011,0,!1),s(l,p,12,3.25,3.36,.083,.032,.012,0,!1),i(l,3.19,.021,p),i(l,3.83,.029,p).position.z=.055;const v=Be(o(l,3.76,480,.31,.06).material.color,a),g=Ra(),f=new we({uniforms:m,vertexShader:`varying vec2 p,q; varying float bevel,grainAngle;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        p=position.xy; q=v.xy; bevel=1.-normal.z;
        grainAngle=dot(modelViewMatrix[0].xy,vec2(.76,.65))/max(.0001,length(modelViewMatrix[0].xy));
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`varying vec2 p,q; varying float bevel,grainAngle; uniform float tint,flash;
      void main(){
        float d=length(p+vec2(4.2,0.))-4.2;
        vec2 dir=q/max(.0001,length(q));
        float shine=pow(abs(dot(dir,vec2(-.8,.6))),8.);
        float brush=.5+.5*cos(d*253.)*(1.-smoothstep(.004,.012,fwidth(d)));
        float reflection=grainAngle-.24*p.y+.23*d;
        float sheen=exp(-6.*reflection*reflection)*(.56+.44*brush);
        vec3 metal=mix(vec3(.94,.58,.23),vec3(.68,.86,.98),tint);
        vec3 edge=mix(vec3(1.,.48,.08),vec3(.27,.78,1.),tint);
        vec3 c=vec3(.049,.052,.065)+metal*(.042+.03*brush+.15*shine)*exp(-d*2.7);
        c+=mix(metal,vec3(.69,.86,1.),.52)*(.026*grainAngle+.12*sheen);
        c+=metal*(.3+.67*shine+.16*brush)*(1.-smoothstep(.013,.029,d));
        c+=metal*(.13+.3*shine)*exp(-abs(d-.091)*155.);
        c+=edge*(.23+flash)*exp(-abs(d)*17.)+metal*bevel*.45;
        gl_FragColor=vec4(c,1.);
      }`}),b=Array.from({length:12},()=>t(r,new se(g,f)));return{root:r,update({age:u,t:y,voiceLevel:T},w){const E=He.smootherstep(u,0,3),A=(E-.41)/.23,S=Math.exp(-A*A);v(w),m.tint.value=w,m.flash.value=.68*S,h.power.value=(.21+2.1*S+.06*Ae(1.9*y)+.11*T)*E,l.rotation.z=-.18*E,b.forEach((M,F)=>{const C=ct*F/b.length+.69*E,z=.045+2.39*E;M.rotation.z=C,M.position.set(z*nt(C),z*Ae(C),0)})}}}function La(n){const e=new na(3.88),t=e.getAttribute("position"),s=[],i=[],o=[];for(let h=0;h<t.count;h+=3){const m=[0,1,2].map(c=>new ce().fromBufferAttribute(t,h+c)),p=m[0].clone().add(m[1]).add(m[2]).setLength(3.88);s.push(p),m.forEach((c,v)=>{s.some(g=>g.equals(c))||s.push(c);for(let g=0;g<16;g++)for(const f of[g/16,(g+1)/16])i.push(...p.clone().lerp(c,f).setLength(3.88).toArray()),o.push(v===1?1-f:f,(h+v)*23%60/60)})}e.dispose(),Ai(n,s,16770730);const a=hs(i).setAttribute("travel",new Ye(o,2)),r={value:0},l=new Te(1,.51,.18),d=Be(l,Ct.clone().convertLinearToSRGB());return Ee(n,new ls(a,new we({...ht,uniforms:{tint:{value:l},time:r},vertexShader:`attribute vec2 travel; varying vec3 arc;
      void main(){
        arc=vec3(travel,.5+.5*(normalMatrix*normalize(position)).z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec3 arc; uniform float time; uniform vec3 tint;
      void main(){
        float d=8.*fract(time*.127+arc.y)-.35-arc.x;
        float pulse=exp(-d*d*(d<0.?620.:31.));
        vec3 c=tint*(.095+.31*arc.z*arc.z)+mix(tint,vec3(1.),.66)*pulse*(.36+.84*arc.z);
        gl_FragColor=vec4(c,1.);
      }`}))),(h,m)=>{r.value=h,d(m)}}function Oa(n){const e=Ee(n,new N),t=Ee(n,new N),s=Ee(n,new N),i=Ee(n,new N),o=ys(),a=_i(),r=new lt({...ht,color:16759408,opacity:.63});function l(S,M,F,C=16773051,z=16749113){const L=Ee(S,new se(new Re(M,32,20),new lt({color:C})),F);return o(L,M*18,z),L}const d=Be(Ei(e,4.52,420,.427).material.color,Ct),h=Be(r.color,Ct);for(const S of[3.99,4.065,4.56,4.62])is(e,S,.006,r);const m=Ee(e,new N);Ee(m,new se(new pt(1.05,.016,.023),r),4.07),l(m,.065,4.33),e.traverse(S=>{S.renderOrder=8,(S instanceof se||S instanceof rs||S instanceof Ds)&&(S.material.depthTest=!1)});const p=new lt({...ht,color:16761978,opacity:.53});l(t,.262,-1.17),l(t,.204,1.19,16766608);const v=[[-1.17,.58],[-1.17,.94],[-1.17,1.28],[1.19,.72],[1.19,1.15],[0,2.86],[0,3.53]].map(([S,M],F)=>{const C=is(t,M,.007,p);return C.position.x=S,C.rotation.x=.78+.13*Ae(F),C.scale.y=.87,C}),g=l(v[1],.071,0,8908287,3715071),f=La(s),b=new vi({...ht,color:16766618,opacity:.29,dashSize:.09,gapSize:.05}),u=Be(b.color,Ct),y=[-1.17,1.19].map((S,M)=>{const F=M?1.36:1.52,C=new ra(0,0,F,F).getPoints(128);return Ee(t,new rs(new Ue().setFromPoints(C),b),S).computeLineDistances()}),T=new ce(-2.39,-.9,0),w=new ce(2.39,.9,0),E=Ci(i,T,w,new ce,Ct),A=[T,w].flatMap(S=>{const M=Ee(i,new N,S.x,S.y);return l(M,.128,0),[.32,.47,.55,.81].map(F=>is(M,F,.029,a))});return({shot:S,t:M,age:F,az:C,el:z,voiceLevel:L},q)=>(d(q),h(q),u(q),f(M,q),y.forEach((ae,Q)=>{ae.visible=S==="home",ae.rotation.set(.98,.16*Ae(.21*M+Q),(Q?-.12:.1)*M+Q,"ZXY")}),e.visible=S==="clock",i.visible=S==="pair",s.visible=S==="net",t.visible=s.visible||S==="home",m.rotation.z=Bs/2-F*.43,e.rotation.set(.075*Ae(z),.12*Ae(C),-.018*M),t.rotation.set(z+.12,C+.32*Ae(M*.21),.23),g.position.set(.94*nt(M*.63),.94*Ae(M*.63),0),s.rotation.set(z+.28,C+M*.086,M*.041),i.rotation.set(z+.1*Ae(M*.42),C+.28*Ae(M*.27),0),A.forEach((ae,Q)=>ae.rotation.set(M*(Q%2?-.29:.34)+Q,.3+.28*(Q%4),M*.16)),E(F*2.42,L,q),t.visible||i.visible)}const{attach:be,additive:za,casting:mt,ring:At,vernier:Fs}=_s,Wa={default:0,infrared:1,cherenkov:2,solarized:3,biolum_abyss:4,ultraviolet_x:5},{sin:Hs,cos:Ba,PI:ds}=Math,Ri=2*ds,Pt=He.smoothstep,as=(n=0)=>He.clamp(n,0,1),li=new Te(7329462);function Xt(n){return()=>{const e=new Set;n.traverse(t=>{if(t instanceof se||t instanceof rs||t instanceof qe||t instanceof Ds){e.add(t.geometry).add(t.material);for(const s of Object.values(t.material))s instanceof ca&&e.add(s)}}),e.forEach(t=>t.dispose()),n.removeFromParent().clear()}}const jt=`float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`,$s=`varying vec3 local,N,V;
  void main(){
    local=normal; N=normalMatrix*normal;
    vec4 q=modelViewMatrix*vec4(position,1.); V=-q.xyz;
    gl_Position=projectionMatrix*q;
  }`,Cs=`varying vec2 p;
  void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function Ha(){const n={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},e=new se(new J(2,2),new we({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${jt} varying vec2 p; uniform float time,cold,exposure,warmth;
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
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,dispose:Xt(e),update({t,cold:s,exposure:i=1,warmthBoost:o=0}){n.time.value=t,n.cold.value=s,n.exposure.value=Math.max(0,i),n.warmth.value=o}}}function qs(){return{time:{value:0},power:{value:1},zeiss:{value:0},spectral:{value:0},composite:{value:!1}}}const qt={...za,premultipliedAlpha:!0},Ut=`uniform bool composite;
  vec4 lightLayer(vec3 rgb,float opacity){
    if(!composite) return vec4(min(rgb,vec3(1.))*opacity,opacity*opacity);
    vec3 c=rgb*opacity;
    return vec4(c,min(1.,max(c.r,max(c.g,c.b))));
  }`;function Di(n,e,t,s,i){const o=Pi(),a=new Float32Array(t*3);for(let d=0;d<a.length;d+=3)a[d]=s+i*o()**1.65,a[d+1]=Ri*o(),a[d+2]=(o()-.5)*(.055+.85*o()**5);const r=new Ue().setAttribute("position",new ms(a,3)),l=be(n,new qe(r,new we({...qt,uniforms:e,vertexShader:`uniform float time,power,zeiss,spectral; varying vec3 heat; void main(){
        float r=position.x,a=position.y+time*1.73*pow(r,-1.5);
        float s=fract(position.y*743.71);
        vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),position.z,1.);
        vec3 ember=mix(vec3(.96,.24,.046),vec3(1.,.86,.52),s*s);
        vec3 base=mix(ember,mix(vec3(.36,.58,.82),vec3(.87,.95,1.),s*s),zeiss);
        if(spectral>4.5){
          base=mix(vec3(.69,.17,1.36),vec3(.86,1.14,1.53),s*s);
        }else if(spectral>3.5){
          base=mix(vec3(.03,.89,.53),vec3(.34,1.41,1.61),s*s);
        }else if(spectral>2.5){
          base=vec3(.68,.62,.82)+vec3(.44,.40,.44)*cos(6.28318*(r*.24+a*.16+vec3(.04,.30,.62)));
        }else if(spectral>1.5){
          base=mix(vec3(.40,.68,1.35),vec3(.92,.62,1.38),s*s);
        }else if(spectral>0.5){
          base=mix(vec3(1.22,.22,.06),vec3(1.28,.86,.26),s*s);
        }
        heat=base*power*(.36-.17*cos(a))*(.25+.75*s);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((1.35+2.42*s*s)*length(modelViewMatrix[0].xyz)*15./max(.001,-v.z),1.,7.);
      }`,fragmentShader:`${Ut} varying vec3 heat;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=lightLayer(heat,max(0.,exp(-5.*dot(q,q))-.007)); }`})));return l.frustumCulled=!1,l}function $a(){const n=new N,e=be(n,new N),t=be(e,new N),s={...qs(),companion:{value:!1},tilt:{value:0},relayTint:{value:0},relayColor:{value:li.clone().convertLinearToSRGB()},flare:{value:0},flareFlash:{value:0}},i=`uniform float zeiss,relayTint,spectral; uniform vec3 relayColor;
    vec3 spectralShift(vec3 c, float phase) {
      if (spectral < 0.5) return c;
      float y = dot(c, vec3(0.299, 0.587, 0.114));
      if (y < 1e-4) return vec3(0.0);
      if (spectral > 4.5) {
        vec3 uv=mix(vec3(.47,.055,1.68),vec3(1.61,.12,1.26),smoothstep(.06,.53,y));
        return y*mix(uv,vec3(1.21,1.39,1.63),smoothstep(.42,.89,y));
      }
      if (spectral > 3.5) {
        vec3 jade=mix(vec3(.012,.71,.46),vec3(.035,1.42,1.38),smoothstep(.015,.39,y));
        return y*mix(jade,vec3(.74,1.53,1.41),smoothstep(.48,1.27,y));
      }
      if (spectral < 1.5) return mix(c, vec3(1.48, 0.25, 0.08) * y + vec3(1.25, 0.84, 0.22) * y * y, 0.84);
      if (spectral < 2.5) return mix(c, vec3(0.38, 0.72, 1.48) * y + vec3(0.84, 0.34, 1.32) * y * y, 0.85);
      vec3 irid = vec3(0.66, 0.58, 0.78) + vec3(0.46, 0.42, 0.44) * cos(6.28318 * (phase * 0.42 + vec3(0.04, 0.30, 0.62)));
      return mix(c, irid * y * 1.38 + vec3(1.18, 1.04, 0.96) * y * y * 0.55, 0.88);
    }
    vec3 tone(vec3 warm,vec3 ice){return mix(mix(warm,ice,zeiss),relayColor,relayTint);}
    // Cubic Doppler boost with a small chromatic shift before the spectral response.
    vec3 beam(float velocity){
      float g=.96/max(.001,1.-velocity);
      return g*g*g*(vec3(1.)+velocity*vec3(-.32,.56,1.34));
    }
    float gaussian(float x){return exp(-x*x);}`,o=be(t,new se(new Re(1.5,160,96),new we({uniforms:s,vertexShader:$s,fragmentShader:`${i} varying vec3 N,V; uniform float power; uniform bool composite;
      void main(){
        if(composite){gl_FragColor=vec4(0.,0.,0.,1.);return;}
        vec3 n=normalize(N); float limb=1.-clamp(dot(n,normalize(V)),0.,1.);
        float arc=pow(max(0.,dot(n.xy,vec2(-.8,.6))),22.);
        vec3 rim=tone(vec3(1.,.32,.04),vec3(1.,.73,.41))*pow(limb,12.)+arc*vec3(.62,.87,1.)*pow(limb,7.);
        gl_FragColor=vec4(power*spectralShift(rim,zeiss+.35),1.);
      }`}))),a=be(t,new se(new J(12,12),new we({...qt,uniforms:s,vertexShader:`varying vec2 p; varying vec3 center,offset;
      void main(){
        float radius=max(1e-6,1.5*length(modelViewMatrix[0].xyz));
        center=modelViewMatrix[3].xyz/radius;
        offset=mat3(modelViewMatrix)*position/radius;
        p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`${jt}${i}${Ut}
      varying vec2 p; varying vec3 center,offset;
      uniform float time,power,tilt,flare,flareFlash; uniform bool companion;
      float lensedSky(vec2 dir,float r,float px){
        // Point-lens equation in Einstein radii. Tangential magnification diverges
        // at the critical curve, while the radial footprint stays finite.
        float angle=time*.014+tilt*.25, beta=r-1./r;
        vec2 source=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*dir*beta;
        vec2 grid=source*7.5, cell=floor(grid);
        vec2 delta=fract(grid)-.23-.54*vec2(hash(cell+17.),hash(cell-8.));
        float seed=hash(cell+26.), width=.048+.038*seed;
        float variance=width*width+min(.016,36.*px*px);
        // Resolve the radial width independently of the stretched tangential image.
        float radial=dot(delta,source)/max(.001,beta);
        float star=smoothstep(.72,.99,seed)*exp(-(.45*dot(delta,delta)+.55*radial*radial)/variance);
        star*=width*inversesqrt(variance)*(1.-smoothstep(.18,.23,length(delta)));
        float veil=grain(vec2(beta*57.,source.y*3.))+grain(vec2(beta*106.,source.x*6.));
        return (star+.065*smoothstep(1.05,1.88,veil))*smoothstep(1.015,1.046,r)*(1.-smoothstep(1.52,1.95,r));
      }
      void main(){
        // Ray impact parameter keeps the echo just outside the projected sphere, including off-axis views.
        float r=length(cross(center,offset))/max(1e-6,length(center+offset));
        if(isOrthographic) r=length(offset.xy);
        float px=max(.0001,fwidth(r)), planeR=length(p)/1.5;
        if(r<.997||planeR>=3.9) discard;
        vec2 dir=p/max(.001,length(p));
        float x=max(0.,r-1.), gain=companion ? .85 : 1.;
        float f=.7*grain(dir*23.+x*3.-time*.11)+.3*grain(dir*112.+x*7.-time*.23);
        vec3 pearl=mix(vec3(.94,.71,.46),vec3(.42,.64,.86),smoothstep(.0,.48,x));
        vec3 c=tone(vec3(.94,.27,.055),pearl)*(.72*f*f*exp(-x*3.1/(.4+f))+.27*exp(-x*14.));
        if(r>1.015&&r<1.95) c+=vec3(.66,.84,1.)*lensedSky(dir,r,px);
        float upper=smoothstep(-.2,.2,dir.y);
        float stretch=mix(1.19,1.43,upper)+tilt*dir.y*.34;
        float b=r*length(dir/vec2(1.69,stretch))-1.;
        float streak=grain(vec2(b*116.,dir.x*3.+time*.17))+.42*grain(vec2(b*263.,dir.x*5.-time*.23));
        float arch=exp(-abs(b)*9.)*(.13+streak*streak)+.73*exp(-abs(b+.064)*140.)*(1.+.65*flareFlash);
        c+=tone(vec3(1.,.48,.15),vec3(.60,.81,1.))*arch*(.39+.61*upper)*smoothstep(.05,.46,abs(dir.y));
        // n=1 echo. The plunge launches two wavefronts from the approaching ISCO.
        float echo=gaussian((r-1.014)/max(.005,.68*px));
        float travel=acos(clamp(-dir.x,-1.,1.))/3.141593;
        float flash=flareFlash*(.3+2.6*gaussian((flare-.755-.156*travel)/.043));
        vec3 hot=mix(vec3(1.,.49,.18),vec3(.87,.97,1.),smoothstep(-.92,1.,-dir.x));
        hot=mix(hot,vec3(.48,1.,1.12),zeiss*.32+relayTint);
        if(companion){
          hot=mix(hot,vec3(.53,1.15,1.19),.54);
          c+=hot*(.28+.28*f)*gaussian((r-1.108)/max(.007,.58*px));
        }
        c+=hot*((1.32+.54*f+2.*flash)*echo+(.48+flash)*exp(-abs(x-.014)*39.));
        c+=vec3(.87,1.14,1.37)*pow(max(0.,dot(dir,vec2(-.8,.6))),32.)*exp(-x*35.)*(1.+flash);
        c=spectralShift(c*beam(-.19*dir.x*gain),r*1.45+.32*dir.y-.18*time-.18*dir.x);
        if(spectral>3.5&&spectral<4.5){
          float blush=gaussian((r-1.014)/max(.022,1.3*px));
          float pearl=min(1.,max(c.g,c.b)*.82);
          c=mix(c,vec3(1.42,.34,.64)*pearl+vec3(.26*pearl*echo),blush);
        }
        gl_FragColor=lightLayer(c*power*(1.-smoothstep(2.6,3.9,planeR)),1.);
      }`}))),r=be(t,new N);be(r,new se(new J(11,11),new we({...qt,uniforms:s,side:St,forceSinglePass:!0,vertexShader:Cs,fragmentShader:`${jt}${i}${Ut} varying vec2 p; uniform float time,power,flare,flareFlash;
      // Crossfade two bounded Keplerian advections so the spiral never winds into subpixel noise.
      vec2 plasma(vec2 d,float r,float age,float resolution){
        float a=(1.73*age+6.)*inversesqrt(r*r*r);
        vec2 flow=mat2(cos(a),-sin(a),sin(a),cos(a))*d;
        float eddy=grain(flow*4.+r*2.);
        float k=r+.135*eddy+.038*grain(flow*12.+eddy*3.+r*5.);
        float wisp=grain(vec2(k*13.,flow.x*3.+flow.y*4.));
        float strand=grain(vec2(k*46.+wisp*2.,flow.y*7.-flow.x*4.));
        float field=gaussian((strand-.56)*9.);
        return vec2((.32+eddy)*wisp,mix(.18,field,resolution)*(.44+wisp));
      }
      void main(){
        float r=length(p), px=max(.0001,fwidth(r));
        if(r<1.35||r>=5.45) discard;
        vec2 d=p/r;
        float cycle=fract(time*.1), resolution=1.-smoothstep(.012,.13,px);
        vec2 flow=mix(plasma(d,r,10.*cycle,resolution),plasma(d,r,10.*fract(cycle+.5),resolution),
                      smoothstep(.0,.5,abs(cycle-.5)));
        float band=smoothstep(1.83,2.01,r)*(1.-smoothstep(2.1,5.45,r));
        float isco=gaussian((r-2.06)/clamp(.65*px,.047,.18))*(.62+flow.x+.84*flareFlash);
        float intensity=band*(.078+.91*flow.x*flow.x+.55*flow.y)+isco;
        float heat=clamp(.17+.64*intensity-.26*d.x,0.,1.);
        vec3 warm=mix(vec3(.71,.21,.055),vec3(1.,.75,.39),heat);
        vec3 ice=mix(vec3(1.,.79,.52),vec3(.49,.69,.88),smoothstep(2.,4.5,r));
        vec3 col=mix(warm,ice,zeiss)*intensity+vec3(.32,.44,.58)*isco*heat;
        if(flare>0.&&flare<1.){
          float plunge=smoothstep(.22,.85,flare), radius=4.65-3.45*pow(flare,1.15);
          float angle=flare*(7.4+6.*flare);
          // The radial discard excludes the origin. Wrap in the dark gap ahead of the knot.
          float lag=mod(angle-atan(p.y,p.x)+1.4,6.283185)-1.4;
          float dr=r-radius;
          float knot=gaussian(dr*(4.+4.*plunge))*gaussian(lag*(6.-3.*plunge));
          float stream=gaussian((dr-.21*lag-.024*lag*lag)*(8.+6.*plunge));
          stream*=smoothstep(-.12,.24,lag)*(1.-smoothstep(.65,1.4+3.1*plunge,lag))*exp(-.51*max(0.,lag));
          float env=smoothstep(0.,.11,flare)*(1.-smoothstep(.79,.99,flare))*(1.-smoothstep(5.,5.44,r));
          col+=mix(vec3(1.4,.92,.46),vec3(.78,1.15,1.45),zeiss)*(2.2*knot+stream*(.62+flow.x))*env;
        }
        col=spectralShift(col*beam(-.3*d.x*inversesqrt(r)),r*.62+.28*d.y+time*.14-.18*d.x);
        gl_FragColor=lightLayer(col*power,1.);
      }`}))),Di(r,s,18e3,1.86,3.53);const l=be(r,new se(new J(4,20),new we({...qt,uniforms:s,vertexShader:Cs,fragmentShader:`${Ut} varying vec2 p; uniform float time,power;
      float profile(float x){return exp(-x*x);}
      void main(){
        float h=abs(p.y), z=max(0.,h-1.4);
        float fade=smoothstep(1.38,1.74,h)*(1.-smoothstep(4.,9.8,h))*(1.-smoothstep(1.3,1.96,abs(p.x)));
        float angle=6.2*log(1.+z)-time*2.7;
        float x=p.x*sign(p.y)/(.103+.079*z), twist=.84*sin(angle);
        float strands=mix(profile((x-twist)*5.),profile((x+twist)*5.),.5+.34*cos(angle));
        vec3 jet=vec3(.4,.68,1.)*profile(x*3.6)+vec3(.72,.19,1.)*(.46*strands+.24*profile(x*.82));
        gl_FragColor=lightLayer(jet*power,fade*(.53+.12*sign(p.y))/(1.+.39*z));
      }`})));l.rotation.x=-ds/2;const d=be(e,new N,2.08,1.19,.26),h={...s,companion:{value:!0},relayTint:{value:0}},m=be(d,new se(o.geometry,o.material.clone())),p=be(d,new se(a.geometry,a.material.clone()));m.material.uniforms=p.material.uniforms=h,d.scale.setScalar(.32);const c=be(e,new N),v=Ci(c,new ce(-.14,.72,.9),new ce(1.68,1.45,.5),new ce(.55,1.76,1),li,!0),g=be(n,new se(new J(3,3),new we({...qt,depthTest:!1,uniforms:{fade:{value:1},composite:s.composite},vertexShader:Cs,fragmentShader:`${Ut} varying vec2 p; uniform float fade; void main(){
        float r=length(p);
        float glow=2.3*exp(-1400.*r*r)+.49*exp(-7.*r)+exp(-124.*abs(p.y)-3.9*abs(p.x));
        gl_FragColor=lightLayer(vec3(1.,.81,.49)*glow,fade*(1.-smoothstep(1.,1.49,r)));
      }`})));return{root:n,dispose:Xt(n),update({t:f,mode:b,voiceLevel:u,az:y,el:T,bloomProgress:w,hiddenByMap:E,reducedMotion:A,zeissTint:S,relayMintTint:M,transparentComposite:F=!1,flareProgress:C=0,spectralMode:z="default"}){const L=b==="hibernation",q=b==="radio",ae=Pt(w,.15,1),Q=A?0:f*(L?.095:1),Z=(q?-.21:.17)+y,oe=as(C);return s.flare.value=oe,s.flareFlash.value=Math.exp(-Math.pow((oe-.82)/.13,2))*(1-Pt(oe,.91,1))*Pt(oe,.5,.7),s.spectral.value=Wa[z],l.visible=z==="ultraviolet_x",l.material.opacity=l.visible?1:0,n.visible=!E,e.visible=ae>0,e.scale.setScalar(Math.max(.001,ae)*(L?.62:1)),t.scale.setScalar(q?.76:1),t.position.set(q?-.72:0,q?-.36:0,0),h.relayTint.value=q?as(M):0,s.zeiss.value=as(S)*(1-h.relayTint.value),s.composite.value=o.material.transparent=m.material.transparent=F,o.renderOrder=m.renderOrder=F?1:0,s.time.value=Q,s.power.value=Pt(w,.15,.41)*(L?.55:1+.43*u),s.tilt.value=.143+.034*Hs(Q*.17)-.094*Math.tanh(T*3),r.rotation.set(ds/2+s.tilt.value,0,Z,"ZXY"),a.rotation.z=Z,d.visible=c.visible=q,q&&v(Q*1.8,u,h.relayTint.value),g.visible=w<.43,g.material.uniforms.fade.value=1-Pt(w,.16,.43),{skyExposure:E?1:Pt(w,.15,.94)}}}}function qa(){const n=new N,e=be(n,new N),t=be(n,new N),s=be(n,new N),i=Aa(),o=ys(),a=qs(),r=i(3419692,.73,.36),l=i(12088641,.47),d=i(16764041,.36),h=new lt({color:16763504,toneMapped:!1});mt(e,r,3,2.49,3.43,.52,.13,.036),mt(e,l,3,2.56,3.34,.61,.15,.022),mt(e,d,3,3.06,3.33,.67,.16,.014),mt(e,r,3,2.73,2.99,.66,.16,.009),mt(e,l,3,2.63,3.71,.35,Ri/3-.064,.012,ds/3),Fs(e,2.974,540,.223,.346),At(e,2.435,.014,h),At(e,3.78,.012,d);for(const[g,f,b]of[[t,1.92,6],[s,1.44,9]])mt(g,r,b,f,f+.29,.32,.06,.016),mt(g,d,b,f,f+.082,.36,.083,.009),mt(g,l,b*3,f+.12,f+.27,.347,.018,.006),Fs(g,f+.26,b*40,.14,.185),At(g,f-.044,.011,h);const m=be(n,new se(new Re(1.24,96,64),new we({uniforms:a,vertexShader:$s,fragmentShader:`${jt}
      varying vec3 N,V; uniform float time,power;
      void main(){
        vec3 n=normalize(N); vec2 p=n.xy+vec2(.09,0.);
        float r=length(p),d=abs(r-.55),f=cloud(p*12.-time*.23);
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        float fire=.014/(d+.009)+smoothstep(.54,.56,r)*exp(-d*6.)*f*f*2.;
        vec3 c=vec3(1.,.51,.13)*(fire*(.47+f)+pow(rim,3.)+.31*exp(-abs(r-.72)*180.));
        gl_FragColor=vec4(vec3(.012,.009,.017)+power*c,1.);
      }`}))),p=o(n,1,16768144),c=be(n,new fi(16753749,17,5)),v=new la;return Di(n,a,2800,1.32,3.08).rotation.x=.84,{root:n,dispose:Xt(n),update({t:g,mode:f,voiceLevel:b,az:u,el:y,yawOffset:T,pitchOffset:w,spread:E,openAmount:A,reducedMotion:S}){const M=f==="hibernation",F=S?0:g*(M?.16:1),C=f==="radio";n.rotation.set(y+w-(C?.34:0),u+T+(C?1.3:0),C?.37:-.42,"YXZ"),n.scale.setScalar(M?.68:1),e.rotation.z=.27+F*.031,t.rotation.set(.41+.16*Hs(F*.21),.63,-.087*F),s.rotation.set(-.35,.28*Ba(F*.3),F*.16),e.position.z=-E,t.position.z=E*.61,s.position.z=E*1.58,t.scale.setScalar(1+.14*A),s.scale.setScalar(1+.21*A),m.scale.setScalar(1+.19*A),a.time.value=F,a.power.value=M?.53:1+.59*b,c.intensity=17*a.power.value,p.position.set(-.65,0,1.21).multiplyScalar(m.scale.x).applyQuaternion(v.copy(n.quaternion).invert()),p.scale.set(4.4,.073,1),p.material.opacity=.76*a.power.value}}}function Ua(){const n=new N,e=_i(),t=ys(),s=qs(),i=be(n,new se(new Re(1.91,128,80),new we({uniforms:s,vertexShader:$s,fragmentShader:`${jt}
      varying vec3 local,N,V; uniform float power;
      float rule(float x){
        float w=max(.0001,fwidth(x));
        return (1.-smoothstep(.0,.91*w,abs(fract(x+.5)-.5)))*(1.-smoothstep(.19,.62,w));
      }
      void main(){
        vec3 p=normalize(local),n=normalize(N);
        float h=.61*cloud(p.xy*3.3+p.z*2.)+.39*cloud(p.zy*5.2-p.x*2.);
        float land=smoothstep(.486,.511,h);
        float longitude=atan(p.z,length(p.xz)<1e-5 ? 1. : p.x);
        float grid=max(rule(longitude*5.729578),rule(asin(clamp(p.y,-1.,1.))*5.729578));
        float sun=.42+.58*max(0.,dot(n,normalize(vec3(-.72,.6,.51))));
        vec3 c=mix(vec3(.012,.065,.123),vec3(.047,.37,.43),land)*sun;
        c+=vec3(.19,.56,.58)*(.42*grid+.72*land*rule(h*31.)+.64*exp(-175.*abs(h-.5)));
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        gl_FragColor=vec4(c+vec3(.35,.8,1.)*pow(rim,3.)*power,1.);
      }`}))),o=be(n,i.clone(),3.38,-.43,1.2);o.scale.setScalar(.41),At(o,2.45,.046,e).rotation.x=1.09;const a=Array.from({length:47},(l,d)=>new ce().setFromSphericalCoords(1.944,Math.acos(1-(2*d+1)/47),d*2.39996));Ai(i,a,11336447);const r=Array.from({length:4},(l,d)=>{const h=be(n,new N),m=2.23+d*.398;At(h,m,d%2?.024:.05,e),At(h,m-.09,.009,e),Fs(h,m+.08,360,.205);const p=be(h,new se(new Re(.094,20,12),e),m);return t(p,1.04,d%2?16758112:8578815),h});return{root:n,dispose:Xt(n),update({t:l,mode:d,voiceLevel:h,az:m,el:p,expand:c,hiddenByMap:v,reducedMotion:g}){const f=d==="radio",b=d==="hibernation",u=g?0:l*(b?.16:1);n.visible=!v,n.scale.setScalar(b?.68:f?.81:.95),n.rotation.set(p+.17,m+.19,.45,"ZXY"),s.power.value=1+.6*h,i.rotation.y=u*.082,i.scale.setScalar(1-.42*c),o.visible=f,o.rotation.y=-.14*u,r.forEach((y,T)=>{y.rotation.set(.44+1.04*T+.21*Hs(u*.23+T),T*.55+u*.05,u*(T%2?-.14:.09)+T*1.8,"YXZ"),y.position.z=(T-1.5)*c*.78})}}}function Ga(){const n=new N,e=Oa(n),t=Ia(n,_s),s=Da(n,_s);return{root:n,dispose:Xt(n),update(i){const{shot:o}=i,a=as(i.zeissTint);return t.root.visible=o==="hull",s.root.visible=o==="aperture",t.root.visible&&t.update(i,a),s.root.visible&&s.update(i,a),{hidesPrimarySubject:e(i,a)||t.root.visible}}}}const Es={point_bloom:{shot:"none",zoom:1.05,yaw:-.58,pitch:-.24,spread:0,open:0,bloom:.95},exploded_hull:{shot:"hull",zoom:1.24,yaw:1.08,pitch:-.14,spread:1.18,open:0,bloom:1},clock_dial:{shot:"clock",zoom:.88,yaw:.24,pitch:-.12,spread:0,open:0,bloom:1},sol_centauri:{shot:"home",zoom:1.04,yaw:0,pitch:0,spread:0,open:0,bloom:1},survey_net:{shot:"net",zoom:.98,yaw:0,pitch:0,spread:0,open:0,bloom:1},pair_link:{shot:"pair",zoom:1.14,yaw:0,pitch:0,spread:0,open:0,bloom:1},aperture_open:{shot:"aperture",zoom:1.32,yaw:0,pitch:0,spread:.28,open:.85,bloom:1}};class Na{container;renderer;scene=new Nt;camera=new Os(34,16/9,.2,120);keyLight;lastW=0;lastH=0;lastDpr=0;backdrop;firstSignal;bronzeProbe;orrery;diagrams;config={subject:"first_signal",mode:"title",transparentBg:!1,phase:"point_bloom",frameAlignment:"right",zeissTint:0,relayMintTint:0};voicePulseEnabled=!0;phaseStartedAt=0;bloomFromPoint=!1;flareAge=-1;spectralMode="default";dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;curSpread=0;curOpen=0;curYaw=-.58;curPitch=-.24;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};constructor(e){this.container=e,this.renderer=new gi({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ha,this.renderer.toneMapping=yi,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.add(new bi(16772825,5659768,.92)),this.keyLight=new Et(16772041,4.4),this.keyLight.position.set(4,6,4.5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.scene.add(this.keyLight);const t=new Et(16760954,6.4);t.position.set(-5,1.2,-4),this.scene.add(t);const s=new Et(16751690,2.6);s.position.set(3,-2.2,-4),this.scene.add(s),this.backdrop=Ha(),this.firstSignal=$a(),this.bronzeProbe=qa(),this.orrery=Ua(),this.diagrams=Ga(),this.scene.add(this.backdrop.mesh,this.firstSignal.root,this.bronzeProbe.root,this.orrery.root,this.diagrams.root),this.bindEvents(),this.resize()}configure(e,t=!1){const s=e.phase!==this.config.phase||e.subject!==this.config.subject;this.config={...e},(s||t)&&(this.phaseStartedAt=this.elapsed,this.bloomFromPoint=t),this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!e.transparentBg,this.renderer.setClearColor(0,e.transparentBg?0:1)}replayColdStartBloom(){this.phaseStartedAt=this.elapsed,this.bloomFromPoint=!0}triggerRelativisticFlare(){this.flareAge=0}setSpectralMode(e){this.spectralMode=e}setOrbit(e,t){this.turn=e,this.tilt=t}setVoicePulseEnabled(e){this.voicePulseEnabled=e}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const e=this.elapsed,t=Math.max(0,Math.sin(e*1.15)*.65+.35),s=.5+.5*Math.sin(e*9.4+Math.sin(e*3.1)*1.4);return t*s*.78}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.dragging=!1))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),i=Math.min(window.devicePixelRatio||1,2);t===this.lastW&&s===this.lastH&&i===this.lastDpr||(this.lastW=t,this.lastH=s,this.lastDpr=i,this.renderer.setSize(t,s,!1),this.renderer.setPixelRatio(i),this.camera.aspect=t/s,this.camera.updateProjectionMatrix())}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active||(this.mouseX=e.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=e.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const t=e.clientX-this.dragLastX,s=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.turn+=t*.0075,this.tilt+=s*.0075}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const s=1-Math.exp(-5*t);this.az+=(this.turn+this.mouseX*.16-this.az)*s,this.el+=(this.tilt+this.mouseY*.12-this.el)*s;const{subject:i,mode:o,phase:a="point_bloom",frameAlignment:r="right",zeissTint:l=0,relayMintTint:d=0,transparentBg:h=!1}=this.config,m=o==="wake"?Es[a]??Es.point_bloom:Es.point_bloom,p=Math.max(0,this.elapsed-this.phaseStartedAt),c=this.getSimulatedVoiceLevel(),v=o==="hibernation"?.72:o==="radio"?.94:o==="wake"?m.zoom:i==="first_signal"?1.04:.98;this.curZoom+=(v-this.curZoom)*s,this.curSpread+=((o==="wake"?m.spread:0)-this.curSpread)*s,this.curOpen+=((o==="wake"?m.open:0)-this.curOpen)*s,this.curYaw+=((o==="wake"?m.yaw:-.58)-this.curYaw)*s,this.curPitch+=((o==="wake"?m.pitch:-.24)-this.curPitch)*s,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const g=r==="left"?.37:r==="right"?-.4:0;this.camera.projectionMatrix.elements[8]=g;const f=o==="wake"?m.shot:"none",u=this.diagrams.update({shot:f,t:this.elapsed,age:p,az:this.az,el:this.el,voiceLevel:c,zeissTint:l}).hidesPrimarySubject;this.firstSignal.root.visible=i==="first_signal",this.bronzeProbe.root.visible=i==="bronze_probe"&&!u,this.orrery.root.visible=i==="orrery";let y=1,T=0;if(this.flareAge>=0){this.flareAge+=t;const w=4.2;this.flareAge>=w?this.flareAge=-1:T=this.flareAge/w}if(i==="first_signal"){const w=this.bloomFromPoint?Math.min(1,p<1.1?.01:(p-1.1)/4.2):1;y=this.firstSignal.update({t:this.elapsed,mode:o,bloomProgress:w,voiceLevel:c,az:this.az,el:this.el,hiddenByMap:u,reducedMotion:!1,zeissTint:l,relayMintTint:d,transparentComposite:h,flareProgress:T,spectralMode:this.spectralMode}).skyExposure}else i==="bronze_probe"?this.bronzeProbe.update({t:this.elapsed,mode:o,voiceLevel:c,az:this.az,el:this.el,yawOffset:this.curYaw,pitchOffset:this.curPitch,spread:this.curSpread,openAmount:this.curOpen,reducedMotion:!1}):this.orrery.update({t:this.elapsed,mode:o,voiceLevel:c,az:this.az,el:this.el,expand:this.curSpread,hiddenByMap:u,reducedMotion:!1});this.backdrop.mesh.visible&&this.backdrop.update({t:this.elapsed,cold:i==="orrery"?1:l*.72,exposure:o==="hibernation"?.42:y,warmthBoost:i==="bronze_probe"?.25:0}),this.renderer.render(this.scene,this.camera)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.keyLight.dispose(),this.backdrop.dispose(),this.firstSignal.dispose(),this.bronzeProbe.dispose(),this.orrery.dispose(),this.diagrams.dispose(),this.renderer.dispose(),e.remove()}}function ci(){return`
    <svg class="vs-engraved-seal" viewBox="0 0 680 310" fill="none" aria-label="INSTANCE 1419">
      <defs>
        <linearGradient id="vsSealGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff8dd"/>
          <stop offset="52%" stop-color="#ffdea2"/>
          <stop offset="84%" stop-color="#e1ac69"/>
          <stop offset="100%" stop-color="#ffe9c2"/>
        </linearGradient>
        <filter id="vsSealGlow" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <g transform="translate(15, 22)" filter="url(#vsSealGlow)">
        <g stroke="url(#vsSealGold)" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 3V56 M44 56V4L100 55V3 M194 5H155 C133 5 133 29 155 29H177 C200 29 200 54 177 54H138 M224 5H290 M257 5V56 M300 56L332 3L364 56 M400 56V4L456 55V3 M550 9A29 26 0 1 0 550 50 M590 5H649 M590 29H641 M590 54H649"/>
        </g>
        <circle cx="332" cy="47" r="3.8" fill="#ffcd89"/>
        <g transform="translate(-20, 0)">
          <path d="M95 143L141 106V263 M293 104L194 223H328 M295 157V264 M369 143L415 106V263 M477 165A60 60 0 1 0 597 165A60 60 0 1 0 477 165 M583 204L530 266"
            stroke="url(#vsSealGold)" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M584 169 A48 48 0 1 1 564 126" stroke="#ffdf9f" stroke-width="1.2" opacity="0.72"/>
          <circle cx="537" cy="165" r="5" fill="#ffdf9f"/>
        </g>
      </g>
    </svg>
  `}class bs extends se{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Os;const s=this,i=t.color!==void 0?new Te(t.color):new Te(8355711),o=t.textureWidth||512,a=t.textureHeight||512,r=t.clipBias||0,l=t.shader||bs.ReflectorShader,d=t.multisample!==void 0?t.multisample:4,h=new wi,m=new ce,p=new ce,c=new ce,v=new Ge,g=new ce(0,0,-1),f=new ii,b=new ce,u=new ce,y=new ii,T=new Ge,w=this.camera,E=new ts(o,a,{samples:d,type:As}),A=new we({name:l.name!==void 0?l.name:"unspecified",uniforms:da.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=E.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=T,this.material=A,this.onBeforeRender=function(S,M,F){if(p.setFromMatrixPosition(s.matrixWorld),c.setFromMatrixPosition(F.matrixWorld),v.extractRotation(s.matrixWorld),m.set(0,0,1),m.applyMatrix4(v),b.subVectors(p,c),b.dot(m)>0)return;b.reflect(m).negate(),b.add(p),v.extractRotation(F.matrixWorld),g.set(0,0,-1),g.applyMatrix4(v),g.add(c),u.subVectors(p,g),u.reflect(m).negate(),u.add(p),w.position.copy(b),w.up.set(0,1,0),w.up.applyMatrix4(v),w.up.reflect(m),w.lookAt(u),w.far=F.far,w.updateMatrixWorld(),w.projectionMatrix.copy(F.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(w.projectionMatrix),T.multiply(w.matrixWorldInverse),T.multiply(s.matrixWorld),h.setFromNormalAndCoplanarPoint(m,p),h.applyMatrix4(w.matrixWorldInverse),f.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const C=w.projectionMatrix;y.x=(Math.sign(f.x)+C.elements[8])/C.elements[0],y.y=(Math.sign(f.y)+C.elements[9])/C.elements[5],y.z=-1,y.w=(1+C.elements[10])/C.elements[14],f.multiplyScalar(2/f.dot(y)),C.elements[2]=f.x,C.elements[6]=f.y,C.elements[10]=f.z+1-r,C.elements[14]=f.w,s.visible=!1;const z=S.getRenderTarget(),L=S.xr.enabled,q=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(E),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(M,w),S.xr.enabled=L,S.shadowMap.autoUpdate=q,S.setRenderTarget(z);const ae=F.viewport;ae!==void 0&&S.state.viewport(ae),s.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),s.material.dispose()}}}bs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const zt=new ce;function $e(n,e,t,s,i,o){const a=2*Math.PI*i/4,r=Math.max(o-2*i,0),l=Math.PI/4;zt.copy(e),zt[s]=0,zt.normalize();const d=.5*a/(a+r),h=1-zt.angleTo(n)/l;return Math.sign(zt[t])===1?h*d:r/(a+r)+d+d*(1-h)}class Va extends pt{constructor(e=1,t=1,s=1,i=2,o=.1){if(i=i*2+1,o=Math.min(e/2,t/2,s/2,o),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const r=new ce,l=new ce,d=new ce(e,t,s).divideScalar(2).subScalar(o),h=this.attributes.position.array,m=this.attributes.normal.array,p=this.attributes.uv.array,c=h.length/6,v=new ce,g=.5/i;for(let f=0,b=0;f<h.length;f+=3,b+=2)switch(r.fromArray(h,f),l.copy(r),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[f+0]=d.x*Math.sign(r.x)+l.x*o,h[f+1]=d.y*Math.sign(r.y)+l.y*o,h[f+2]=d.z*Math.sign(r.z)+l.z*o,m[f+0]=l.x,m[f+1]=l.y,m[f+2]=l.z,Math.floor(f/c)){case 0:v.set(1,0,0),p[b+0]=$e(v,l,"z","y",o,s),p[b+1]=1-$e(v,l,"y","z",o,t);break;case 1:v.set(-1,0,0),p[b+0]=1-$e(v,l,"z","y",o,s),p[b+1]=1-$e(v,l,"y","z",o,t);break;case 2:v.set(0,1,0),p[b+0]=1-$e(v,l,"x","z",o,e),p[b+1]=$e(v,l,"z","x",o,s);break;case 3:v.set(0,-1,0),p[b+0]=1-$e(v,l,"x","z",o,e),p[b+1]=1-$e(v,l,"z","x",o,s);break;case 4:v.set(0,0,1),p[b+0]=1-$e(v,l,"x","y",o,e),p[b+1]=1-$e(v,l,"y","x",o,t);break;case 5:v.set(0,0,-1),p[b+0]=$e(v,l,"x","y",o,e),p[b+1]=1-$e(v,l,"y","x",o,t);break}}}const{sin:le,cos:Me,PI:ie}=Math,Ne=2*ie,Ke=[-1,1],dt=ce,ot=Te;function ja(n,e){const t=n==="prism_labyrinth",s=n==="observatory_garden";if(!t&&!s&&n!=="hourglass_vault")return;const i=t?{color:4532827,density:.016,background:591393,sunColor:16770758,sunIntensity:2.48,sunPosition:[-8,11,-6],hemiSky:11909119,hemiGround:6694744,hemiIntensity:1.13,waterTint:new ot(6706828),waterGlow:new ot(1510965)}:s?{color:1393234,density:.018,background:465205,sunColor:16770733,sunIntensity:2.65,sunPosition:[-7,12,-9],hemiSky:11130878,hemiGround:1597524,hemiIntensity:1.26,waterTint:new ot(4294792),waterGlow:new ot(337456)}:{color:3746103,density:.015,background:592153,sunColor:16764552,sunIntensity:3.22,sunPosition:[5,16,-7],hemiSky:11517161,hemiGround:5646626,hemiIntensity:.96,waterTint:new ot(6837610),waterGlow:new ot(1510946)};return{garden:s,prism:t,fog:i,sky:`
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 uvSky=d.xz/(1.+y), q=uvSky*vec2(4.,7.)+t*vec2(.006,-.003);
    q+=vec2(n(q*1.1),n(q+17.))*1.12;
    float f=.52*n(q)+.26*n(q*2.35)+.14*n(q*5.91)+.08*n(q*13.);
    float fold=abs(y-.32+.36*d.x+.52*(f-.5)), silk=exp(-fold*7.)*(.25+1.5*f*f);
    vec3 gold=mix(vec3(.48,.74,1.),vec3(1.,.51,.13),H);
    vec3 c=vec3(.004,.006,.026)+vec3(.024,.043,.144)*f*f;
    vec2 grid=uvSky*157.,cell=floor(grid);
    vec2 delta=fract(grid)-.2-.6*vec2(hash(cell+11.),hash(cell-8.));
    float star=exp(-dot(delta,delta)*135.)*smoothstep(.88,1.,hash(cell));
    ${t?`
    vec2 orbit=mat2(.91,.414,-.414,.91)*(uvSky+vec2(.02,.26));
    float r=length(orbit), limb=abs(r-.345);
    float crescent=(1.-smoothstep(.341,.346,r))*smoothstep(.292,.297,length(orbit*vec2(.78,1.08)));
    vec3 film=vec3(.59,.43,.69)+vec3(.34,.32,.28)*cos(orbit.y*6.+r*79.+vec3(0.,2.,4.));
    film=mix(vec3(.21,.41,1.),film,smoothstep(.28,.9,H));
    c+=mix(vec3(.013,.029,.21),vec3(.19,.035,.23),H)*silk+.94*star;
    c+=film*(.23*exp(-limb*20.)+crescent*1.41+.58*exp(-abs(r-.373)*421.));
    c+=gold*(1.9*exp(-limb*620.)+.43*exp(-abs(r-.387)*621.)+.24*exp(-limb*32.));
    `:s?`
    vec3 jade=mix(vec3(.075,.23,.55),vec3(.015,.54,.34),H);
    c+=mix(vec3(.04,.076,.47),jade,smoothstep(.29,.68,f))*silk;
    c+=jade*exp(-fold*33.)*.18+star*(.48+silk);
    vec3 moon=vec3(${e?"-.365":"-.205"},.34,-1.);
    vec3 axis=normalize(moon);
    float r=length(d-axis),bite=length(d-normalize(moon+vec3(.029,.024,0.)));
    float crescent=(1.-smoothstep(.081,.084,r))*smoothstep(.079,.082,bite);
    c+=gold*(.38*exp(-r*9.)+.36*exp(-abs(r-.116)*420.));
    c+=mix(gold,vec3(1.),.56)*(crescent*3.2+.49*exp(-abs(r-.083)*98.));
    `:`
    vec3 axis=normalize(vec3(0.,${e?".371":".313"},-1.));
    float r=length(d-axis),edge=abs(r-.116);
    vec2 bearing=(d.xy-axis.xy)/max(.001,length(d.xy-axis.xy));
    float filigree=n(bearing*29.+t*.026)+.36*n(bearing*87.);
    c+=vec3(.047,.021,.097)*silk+.29*star;
    c+=gold*(.21*exp(-abs(y-.22)*7.)*(.32+f)+.47*pow(y,6.));
    c+=gold*((.41+filigree)*exp(-edge*16.)+2.6*exp(-edge*227.));
    c=mix(vec3(.001,.0006,.004),c,smoothstep(.112,.116,r));
    `}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`}}function Li(n){const e=n.walkBounds.kind==="hub";return Ke.flatMap(t=>(e?[-14,14]:[-2,18,38]).map(s=>new dt(t*(s===18?18:14),0,s)))}function Oi(n){const e=[],t=n.walkBounds;if(t.kind==="hub")for(let s=0;s<4;s++)for(const i of Ke)for(const o of[11,16,21,26])e.push(new dt(i*4.8,0,o).applyAxisAngle(new dt(0,1,0),s*ie/2));else for(const s of Ke)for(let i=-4;i<47;i+=4.5)n.stairs&&Math.abs(i-16)<6||e.push(new dt(t.curveFn(i)+s*(n.stairs&&i<12?5.8:4.7),0,i));return e}function zi(n,e=[]){const t=e.length>0,s=[],i=[],o=n.walkBounds.kind==="hub";for(let d=0;d<(t?12400:5700);d++)t?e[d%e.length].toArray(s,d*3):s.push((n.rand()-.5)*53,n.rand()*12,(n.rand()-.5)*60+(o?0:21)),i.push(n.rand(),n.rand());const a=new Ue;a.setAttribute("position",new Ye(s,3)),a.setAttribute("uv",new Ye(i,2));const r=n.shader(`
    vec2 q=gl_PointCoord-.5;
    float light=exp(-dot(q,q)*19.)*(.73+.27*sin(t*1.23+v.y*67.));
    vec3 warm=${t?"vec3(1.7,.53,.056)":"mix(vec3(.14,1.3,.57),vec3(1.7,.95,.18),step(.64,v.y))"};
    gl_FragColor=vec4(mix(vec3(.48,.86,1.5),warm,H),light*fade*exp(-dist*.021));`,`float phase=81.*v.y;
    ${t?`
    float u=fract(v.x+t*(.078+.065*v.y));
    float radius=(.06+.94*v.y*v.y)*(.24+1.72*pow(abs(u-.5)*2.,4.));
    p.xz+=radius*vec2(sin(phase+u*5.),cos(phase+u*5.));
    p.y*=u;
    fade=.57*smoothstep(.0,.034,u)*(1.-smoothstep(.96,1.,u));`:`
    p.y=mod(p.y+t*(.14+.24*v.y),12.);
    p.xz+=vec2(sin(.34*t+phase+p.y),cos(.21*t+phase))*1.25;
    fade=sin(p.y*.261799)*(.5+v.x);`}
    float depth=length((modelViewMatrix*vec4(p,1.)).xyz);
    gl_PointSize=clamp(${t?"98.":"72."}*(.58+v.y)/max(depth,.1),2.,${t?"5.":"10."});`,"add","varying float fade;"),l=new qe(a,r);l.frustumCulled=!1,n.root.add(l)}function Xa(n){const{world:e,group:t,put:s,ball:i,ring:o,brass:a,basalt:r,gold:l,rand:d,shader:h}=n,m=n.walkBounds.kind==="hub"?0:21,p=t(e,0,0,m),c=h(`
    vec3 surface=(p-vec3(0.,0.,${m}.))*vec3(1.,1.515,1.);
    vec3 normalGlass=surface/max(.001,length(surface)), eye=(cameraPosition-p)/max(.001,dist);
    vec3 ray=reflect(-eye,normalGlass);
    float rim=pow(1.-min(1.,abs(dot(normalGlass,eye))),3.);
    vec2 grid=ray.xy*48.+ray.z*17., cell=floor(grid), star=fract(grid)-.5;
    float glint=exp(-dot(star,star)*43.)*smoothstep(.88,1.,hash(cell));
    vec2 q=fract(v*vec2(32.,6.))-.5;
    float seed=hash(floor(v*vec2(32.,6.)));
    q.x+=.04*sin(q.y*32.+seed*21.)*length(q);
    float crack=min(abs(q.x+.52*q.y),min(abs(q.y-.18*q.x),abs(q.y+1.6*q.x)));
    glint+=step(.86,seed)*exp(-crack*205.-length(q)*8.)*(.54+.4*sin(t*.4+51.*seed));
    vec3 c=mix(vec3(.13,.29,.69),vec3(.04,.31,.32),H);
    gl_FragColor=vec4(c*(.42+n(ray.xz*9.))+vec3(.64,.89,1.)*(rim+glint),.083+.26*rim+.42*glint);`,"","alpha");c.forceSinglePass=!0;const v=h(`
    float x=2.*v.x-1., u=v.y*16.+step(0.,x)*.5;
    float a=fract(u), vein=abs(x)-(.62+.24*sin(floor(u)*7.))*a*(2.-a);
    float width=.176*sin(3.14159*a)*(1.2-.53*a);
    float leaf=(1.-smoothstep(width,width+.056,abs(vein)))*(1.-smoothstep(.89,.99,v.y));
    float stem=1.-smoothstep(.019,.065,abs(x)), drop=length(vec2(x,(v.y-.989)*29.));
    float dew=exp(-drop*6.)+.71*exp(-drop*drop*61.);
    vec3 lime=mix(vec3(.29,.73,1.),vec3(.59,1.,.21),H);
    vec3 c=mix(vec3(.025,.16,.44),vec3(.008,.22,.087),H)*(.6+.51*a);
    c+=lime*(.17*stem+.12*exp(-abs(vein)*36.)+dew*2.);
    gl_FragColor=vec4(c,min(1.,max(leaf,stem*step(v.y,.99))+dew)*exp(-dist*.013));`,`float wind=t*.53+p.z*.26+p.x*.15;
    p.xz+=v.y*v.y*vec2(.64*sin(wind+p.y*.33),.33*cos(.76*wind+p.y*.41));`,"alpha");v.forceSinglePass=!0;const g=Ne/16,f=26,b=32,u=1.38,y=new Re(b,256,24,0,Ne,ie/2-u,u);s(p,c,y).scale.y=f/b;for(let T=0;T<16;T++){const w=t(p,0,0,0,(T+.5)*g);for(const[A,S,M]of[[r,b,.23],[a,31.61,.083],[a,32.31,.064]])o(w,A,S,M,0,0,0,u).scale.y=f/b;const E=(A,S,M=b)=>new dt(M*Me(S)*Me(A*g),f*le(S),-M*Me(S)*le(A*g));o(t(w,0,0,0,g/2),a,31.94,.085,0,0,0,u).scale.y=f/b;for(const A of Ke){const S=Array.from({length:25},(F,C)=>E(.5+.25*A+.246*Me(C*ie/24),.176+.155*le(C*ie/24),31.91));s(w,a,new zs(new Ws(S),28,.077,6));const M=t(w,0,0,0,g*(.5+.25*A));o(M,a,.69,.059,29.52,9.25).rotation.set(0,ie/2,.45,"ZXY"),i(M,l,.104,29.52,9.25,0)}for(let A=0;A<8;A++)i(w,a,.36,b*Me(A*u/8),f*le(A*u/8),0).scale.y=1.38;for(let A=0;A<16;A++){const S=.43+d()*.78,M=b*Me(S),F=f*le(S),C=(F-3.8)*(.56+.44*d()),z=d()*Ne,L=.33+.24*d(),q=new J(1,1,1,22),{position:ae,uv:Q}=q.attributes;for(let Z=0;Z<ae.count;Z++){const oe=1-Q.getY(Z),fe=(Q.getX(Z)-.5)*2*L;ae.setXYZ(Z,M+oe*.44*le(z+7*oe)+fe*Me(z+oe*2),F-C*oe,oe*2.35*Me(z+oe*3)+fe*le(z+oe*2)),Q.setY(Z,oe)}s(w,v,q)}}for(let T=1;T<=8;T++){const w=u*T/8,E=b*Me(w),A=f*le(w);o(p,a,E,T%4?.062:.19,0,A).rotation.x=ie/2,T%4===0&&(o(p,l,E,.028,0,A-.23).rotation.x=ie/2)}Ya(n),Za(n),zi(n)}function Us(n,e,t){const{put:s,ring:i,brass:o,gold:a}=n;s(e,o,new Ls(.914*t,t,96)),i(e,o,t,.018*t),i(e,a,.916*t,.004*t);for(let r=0;r<120;r++){const l=r*Ne/120,d=r%10===0,h=(d?.957:.975)*t;if(d)s(e,a,new pt(.013*t,.067*t,.01*t),Me(l)*h,le(l)*h,0).rotation.z=l-ie/2;else for(const m of Ke)s(e,n.basalt,new J(.006*t,.031*t),Me(l)*h,le(l)*h,m*.0018*t).rotation.z=l-ie/2}}function Ya(n){const{repeat:e,ball:t,ring:s,put:i,brass:o,gold:a,spin:r,stone:l,world:d}=n,h=Li(n);for(const{x:m,z:p}of h)r(d,l,m,-.4,p,[[2.6,0],[2.5,.87],[1.9,1.1],[1.34,1.35],[.69,2.1],[1.1,2.5]]),s(d,o,1.11,.12,m,2.05,p).rotation.x=ie/2,t(d,a,.53,m,8,p),s(d,o,6.08,.14,m,8,p).rotation.z=ie/2;for(const m of Ke){const p=new N,c=m<0?5.42:4.29;Us(n,p,c),s(p,o,c,.078).rotation.x=ie/2,s(p,o,c,.052).rotation.y=ie/2,i(p,o,new ue(.055,.055,2*c,8)),t(p,o,.39,c,0,0),s(p,a,.43,.029,c,0,0),e(n,p,h.length,(v,g,f)=>{v.position.copy(h[g]).y=8,v.rotation.set(.73*m,g*2.39+f*.083*m,.52+le(f*.084+g)*.37,"YXZ")})}}function Za(n){const{repeat:e,group:t,ball:s,ring:i,put:o,spin:a,brass:r,gold:l,stone:d}=n,h=Oi(n),m=new N;a(m,d,0,-.32,0,[[.54,0],[.54,.48],[.35,.55],[.23,.7],[.19,.95],[.34,1.05],[.51,1.32],[.48,1.44],[.56,1.51],[.5,1.56],[0,1.56]],16);for(const[f,b]of[[.23,.36],[.66,.25],[1.16,.54]])i(m,r,b,.039,0,f).rotation.x=ie/2;const p=n.shader(`
    float x=abs(v.x*2.-1.), u=fract(v.y), ivy=step(1.,v.y);
    float blade=fract(u*mix(11.,5.,ivy)-x*.39+ivy*step(.5,v.x)*.5);
    float edge=sin(blade*3.14159)*sin(u*3.14159);
    if(x>max(.04,edge))discard;
    vec3 green=mix(vec3(.05,.29,.44),vec3(.018,.28,.092),H);
    vec3 light=mix(vec3(.22,.74,1.),vec3(.59,.98,.17),H);
    gl_FragColor=vec4(green*(.19+.78*u)+light*(.27*edge*x+.19*exp(-x*39.)+ivy*(.063+.49*x*x+.12*blade)),1.);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","solid");for(let f=0;f<23;f++){const b=f>=18,u=f%3,y=2.4*f,T=new J(1,1,2,12),{position:w,uv:E}=T.attributes;for(let A=0;A<w.count;A++){const S=E.getY(A),M=E.getX(A)-.5,F=b?.49+.19*le(ie*S):.08+(.98-.23*u)*S;w.setXYZ(A,.52*M+(b?.12*le(S*7):0),1.25+(b?-S*(.87+.16*Me(y)):.46*le(ie*S)+(.31*u-.12)*S)-.12*Math.abs(M),F),b&&E.setY(A,S+1)}o(m,p,T).rotation.y=y}e(n,m,h.length,(f,b)=>{f.position.copy(h[b]),f.rotation.y=2.4*b});const c=new N,v=n.shader(`
    float tip=pow(v.y,3.);
    vec3 pearl=mix(vec3(.34,.79,1.),vec3(1.,.67,.24),H);
    gl_FragColor=vec4(pearl*(.62+1.68*tip),.39+.38*tip);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","alpha");v.forceSinglePass=!0;for(let f=0;f<14;f++){const b=t(c,0,-.11,0,f*Ne/14),u=a(b,v,0,.19,.19,[[0,-.28],[.12,-.11],[.11,.05],[0,.32]],8);u.scale.z=.31,u.rotation.x=f%2?.54:1.13}s(c,l,.133,0,.074,0),i(c,r,.28,.021).rotation.x=ie/2;const g=n.shader(`
    vec3 c=mix(vec3(.26,.64,1.),vec3(1.,.57,.14),H);
    gl_FragColor=vec4(c,1.3*exp(-length(v-.5)*11.));`,"p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*position;");o(c,g,new J(3.2,3.2)),e(n,c,h.length,(f,b,u)=>{f.position.copy(h[b]),f.position.z+=1.75,f.position.x+=.68*le(b*7),f.position.y=.38+.1*le(u*.71+b*2.39),f.rotation.y=.17*u+b})}function Ka(n){const{repeat:e,put:t,ring:s,ball:i,brass:o,basalt:a,gold:r}=n,l=Li(n),d=new N,h=new us;for(let c=0;c<64;c++)for(const[v,g]of[[0,6.52],[.14,7.09],[.56,7.09],[.72,6.52]]){const f=Ne*(c+v)/64;!c&&v===0?h.moveTo(g,0):h.lineTo(Me(f)*g,le(f)*g)}const m=new pa;m.absarc(0,0,5.92,0,Ne,!0),h.holes.push(m),t(d,o,new vs(h,{depth:.38,bevelSegments:1,bevelSize:.045,bevelThickness:.05,curveSegments:36}),0,0,-.19),s(d,a,5.77,.16),s(d,r,6.08,.027,0,0,.25),s(d,o,4.76,.083),Us(n,d,2.34);for(let c=0;c<12;c++){const v=n.group(d);v.rotation.z=c*Ne/12,t(v,o,new ue(.09,.24,5.39,8),0,3.19,0),s(v,o,.71,.054,0,5.07).scale.y=.91,i(v,r,.091,0,5.77,.16)}t(d,a,new ue(.77,.77,1.08,24)).rotation.x=ie/2,s(d,o,.81,.122,0,0,.43),e(n,d,l.length*2,(c,v,g)=>{const f=l[v%l.length],b=Math.sign(f.x),u=v>=l.length;c.position.copy(f),c.position.y=u?-.44:1.28,u&&(c.position.x-=b*4.6,c.position.z+=n.walkBounds.kind==="hub"?3:6.8),c.scale.setScalar(u?.54:1+.105*Me(v*2.4)),c.rotation.set(u?-1.31:-.39+.21*le(v),-b*.52,v+b*g*(u?.103:-.056),"YXZ")});const p=new N;for(const c of Ke)t(p,o,new ue(.048,.1,12,8),c*.19,-6,0);s(p,o,1.37,.17,0,-12),s(p,r,1.12,.036,0,-12),i(p,o,.89,0,-12,0).scale.z=.24,e(n,p,l.length,(c,v,g)=>{c.position.copy(l[v]),c.position.x*=.72,c.position.z-=5.4,c.position.y=15.4,c.rotation.set(0,Math.sign(c.position.x)*-.51,.29*le(g*.56+v*ie),"YXZ")})}function Ja(n){const{repeat:e,put:t,ring:s,oak:i,brass:o,tile:a}=n,r=new N,l=new N,d=new N,h=(p,c,v,g,f,b)=>t(r,i,new pt(g,f,b),p,c,v);h(0,0,0,.86,.11,.82),h(0,.92,-.36,.87,.19,.086);for(const p of Ke)h(.35*p,.18,-.36,.072,1.58,.075),h(.35*p,-.33,.36,.076,.65,.076).rotation.x=-.062,h(.35*p,-.37,0,.039,.045,.73);for(let p=-2;p<=2;p++)h(.118*p,.45,-.36,.049,.79,.052);for(const p of Ke){const c=n.group(l,p*.036,p*.054,0);c.rotation.z=p*.16;for(const v of[[[0,0],[.14,0],[.22,.29],[.2,.31],[.118,.052],[0,.05]],[[0,-.05],[.21,-.05],[.38,.01],[.39,.03],[.22,-.019],[0,-.019]]]){const g=new fs(v.map(([f,b])=>new et(f,b)),18,p<0?ie:0,ie-.12);t(c,a,g)}s(c,o,.21,.012,0,.303,0,ie-.12).rotation.set(ie/2,0,p<0?ie/2:-ie/2)}s(l,a,.089,.023,.24,.18,0),Us(n,d,.56),s(d,o,.105,.023,0,.66);for(const p of[-.94,1.24])t(d,o,new ss(.035,.48,6),-.21*le(p),.21*Me(p),0).rotation.z=p;const m=Oi(n);for(const[p,c]of[r,l,d].entries()){const v=m.filter((g,f)=>f%3===p);e(n,c,v.length,(g,f,b)=>{g.position.copy(v[f]),g.position.y=1.6+f*7%5*.81+.28*le(.47*b+f),g.rotation.set(.58*le(f*7)+.21*Me(.33*b+f),.71*f+.27*le(b*.17),.68*Me(f*2+.24*b)),g.scale.setScalar(p===1?1.56:1)})}}function Qa(n){const{ring:e,group:t,wire:s,ball:i,brass:o,basalt:a,gold:r,world:l,rand:d}=n,h=n.walkBounds.kind==="hub",m=h?-36:-13,p=h?15.6:19,c=t(l,0,p,m),v=[];for(const g of Ke){for(let f=0;f<12;f++){const b=f*Ne/12,u=d()<.31,y=t(c,0,0,0,b);y.rotation.z=u?g*.075:0;const T=u?.31:.517;for(const[w,E,A,S]of[[a,12,9,.48],[o,12,8.52,.19],[r,12.13,8.26,.051],[o,12,9.54,.27],[o,10.96,9,.14]])e(y,w,E,S,0,g*A,0,T).rotation.x=-ie/2;i(y,o,.46,12,g*9,0),f%6!==3&&s(y,o,.102,[12,g*9,0],[10.8,g*6.4,0],[8.5,g*4.2,0],[u?8.2:7,g*(u?3.9:0),0])}for(let f=0;f<4;f++){const b=(f-1.5)*.39;v.push(new dt(g*12*Me(b),p-9,m+12*le(b)))}}zi(n,v),Ka(n),Ja(n)}function eo(n){const{repeat:e,put:t,ring:s,world:i,shader:o,brass:a,gold:r,rand:l}=n,d=n.walkBounds.kind==="hub",h=`
    vec3 eye=(cameraPosition-p)/max(.001,length(cameraPosition-p));
    vec3 facet=axis/max(.001,length(axis)), ray=reflect(-eye,facet);
    float incidence=min(1.,abs(dot(facet,eye))), rim=pow(1.-incidence,3.);
    float warmth=smoothstep(.28,.9,H), phase=13.*incidence+ray.y*4.+.72*sin(ray.x*6.+t*.08);
    vec3 metal=mix(vec3(.58,.8,1.),vec3(1.,.61,.24),warmth);
    vec3 film=mix(vec3(.047,.14,.86),vec3(.69,.17,.58),warmth);
    film=mix(film,mix(vec3(.62,.85,1.),vec3(.018,.85,.88),warmth),smoothstep(.0,.93,sin(phase)));
    film=mix(film,metal,smoothstep(.0,.96,-sin(phase)));
    float shine=pow(max(0.,1.-abs(ray.y-.38+.25*ray.x)),14.);`,m="p=(instanceMatrix*vec4(p,1.)).xyz; axis=mat3(instanceMatrix)*normal;",p=o(h+`
    vec2 uvFace=v*2.-1., shift=vec2(dot(eye,tangent),eye.y*.36)/(.54+incidence);
    vec3 c=vec3(.006,.004,.023)+film*(.036+.54*rim+.29*shine+.038*sin(ray.y*18.+ray.x*4.));
    // Project successively deeper virtual frames to a view-dependent vanishing point.
    float pixel=max(.0004,fwidth(uvFace.x)+fwidth(uvFace.y)*.4), size=.947;
    for(int i=0;i<8;i++){
      vec2 edge=(abs(uvFace+shift*(1.-size))-size)*vec2(1.,2.8);
      float d=abs(max(edge.x,edge.y)), line=1.-smoothstep(.001,pixel+.008*size,d);
      c+=mix(film,metal,size*size)*size*(line*1.52+.22*exp(-d*38.));
      size*=.737;
    }
    gl_FragColor=vec4(mix(haze,c,exp(-.00051*dist*dist)),1.);`,m+"tangent=normalize(instanceMatrix[0].xyz)*normal.z;","solid","varying vec3 axis,tangent;"),c=new N,v=[];n.bevel(c,new tt({color:1051427,roughness:.21,metalness:.63}),3.9,11,.86,0,0,0,.19);for(const w of Ke)t(c,p,new J(3.56,10.64),0,0,w*.434).rotation.y=w<0?ie:0,t(c,a,new pt(3.84,.104,.88),0,w*5.14,0),t(c,r,new pt(.012,10.34,.075),w*1.953,0,0);for(let w=0;w<3;w++){const E=15+w*10,A=16+w*12;for(let S=0;S<A;S++){const M=Ne*(S+.5)/A,F=E*le(M),C=(E+(d?0:15))*Me(M)+(d?0:21);if(d?Math.min(Math.abs(F),Math.abs(C))<6.9:Math.abs(F)<(Math.abs(C-16)<9?13:9))continue;const z=.68+.41*w+.38*l();v.push({x:F,z:C,h:z,y:.91+5.5*z+l()*1.34,a:M+ie+.22*le(S*1.7),row:w})}}e(n,c,v.length,(w,E,A)=>{const{x:S,y:M,z:F,h:C,a:z}=v[E];w.position.set(S,M+.28*le(.37*A+E),F),w.rotation.y=z,w.scale.y=C});const g=new N,f=o(h+`
    float edge=min(min(v.x,v.y),1.-v.x-v.y);
    vec3 c=film*(.06+.88*rim+shine*1.72)+metal*(.042+1.6*exp(-edge*46.));
    gl_FragColor=vec4(c,.71);`,m,"alpha","varying vec3 axis;");f.forceSinglePass=!0,s(g,a,1.52,.045).rotation.x=ie/2,s(g,r,1.48,.016).rotation.x=ie/2;for(let w=0;w<9;w++){const E=w*ie/4,A=w?1.5:0,S=w?.23:1.04;t(g,f,n.octahedron().scale(S,S*2.39,S),A*Me(E),w?-.34:0,A*le(E))}const b=v.filter(w=>!w.row),u=v.filter(w=>w.row===2);e(n,g,b.length,(w,E,A)=>{const{x:S,z:M}=b[E];w.position.set(S*.66,9.8+1.41*le(E*4.2)+.32*le(A*.4+E),d?M*.66:M),w.rotation.y=.19*A+E});const y=o(`
    float d=abs(v.x-.5);
    vec3 c=mix(vec3(.28,.57,1.),vec3(1.,.52,.14),smoothstep(.28,.9,H));
    c=mix(c,vec3(.3,.72,1.),smoothstep(.49,.57,v.x));
    gl_FragColor=vec4(c,(exp(-d*56.)+.18*exp(-d*8.))*sin(v.y*3.14159)*.72);`);y.forceSinglePass=!0,b.forEach(({x:w,z:E},A)=>{const S=u[(Math.floor(A*u.length/b.length)+Math.round(u.length*.31))%u.length],M=new dt(w,7.8,E),F=new dt(S.x,S.y+S.h*5,S.z).sub(M),C=t(i,y,new J(1.7,F.length()));C.position.copy(M).addScaledVector(F,.5),C.quaternion.setFromUnitVectors(new dt(0,1,0),F.normalize())});const T=new Et;return T.position.set(6,4,8),n.root.add(T),w=>T.color.setHex(4550143).lerp(new ot(16751037),w)}function to(n,e,t=!1){e.ring=(a,r,l,d,h=0,m=0,p=0,c=Ne)=>{const v=Math.max(6,Math.ceil((l>10?96:l>3?60:l>1?36:20)*c/Ne));return e.put(a,r,new Ze(l,d,5,v,c),h,m,p)},e.ball=(a,r,l,d,h,m)=>e.put(a,r,new Re(l,l>.4?14:8,l>.4?9:5),d,h,m);const s=t?eo(e):void 0;n?Xa(e):t||Qa(e);const o=[[e.brass.color,11388126,16760163],[e.brass.emissive,1450556,5515526],[e.stone.color,4543858,n?6586496:t?4470887:5718856],[e.basalt.color,2500928,n?1518386:t?1445675:2235176],[e.oak.color,8225434,12745280],[e.gold.color,9096191,16757598]].map(([a,r,l])=>({target:a,frost:new ot(r),amber:new ot(l)}));return a=>{const r=t?He.smoothstep(a,.28,.9):a;s?.(r);for(const{target:l,frost:d,amber:h}of o)l.lerpColors(d,h,r);e.gold.color.multiplyScalar(2.6)}}const{sin:_t,cos:gt,PI:Ce}=Math,hi=2*Ce,Vt=ce,so=1417,ps="vec3 ink=mix(vec3(.41,.72,1.),vec3(1.,.43,.088),smoothstep(.28,.9,H));";function io(n){return{fog:{color:4794685,density:.016,background:1181982,sunColor:16764826,sunIntensity:2.4,sunPosition:[-9,14,-7],hemiSky:11774943,hemiGround:5713987,hemiIntensity:1.04,waterTint:new Te(5783643),waterGlow:new Te(1576224)},sky:`
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec2 q=dome*vec2(4.,7.)+vec2(.004,-.002)*t;
    q+=vec2(n(q),n(q+19.))*1.3;
    float f=.52*n(q)+.26*n(q*2.24)+.14*n(q*5.7)+.08*n(q*13.);
    float fold=y-.32+.53*d.x+.64*(f-.5);
    float dust=exp(-abs(fold)*6.)*(.25+1.6*f*f);
    vec3 plum=vec3(.014,.004,.032)+vec3(.15,.024,.139)*f*f;
    vec3 sienna=mix(vec3(.093,.093,.26),vec3(.54,.107,.041),smoothstep(.28,.9,H));
    vec3 c=plum+sienna*dust+vec3(.23,.083,.15)*exp(-abs(fold-.068)*26.)*f;
    vec2 grid=dome*146.,cell=floor(grid);
    vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+8.),hash(cell-13.));
    c+=vec3(.96,.81,.69)*exp(-dot(delta,delta)*144.)*smoothstep(.84,1.,hash(cell));

    vec3 axis=normalize(vec3(0.,${n?".256":".287"},-1.));
    float r=length(d-axis),edge=abs(r-.094);
    vec3 rim=vec3(1.,.41,.092);
    vec2 bearing=(d.xy-axis.xy)/max(.0001,length(d.xy-axis.xy));
    float flares=.39+.66*n(bearing*27.+.015*t)+.19*n(bearing*99.);
    c+=rim*flares*(.41*exp(-edge*13.)+1.45*exp(-edge*89.));
    c=mix(vec3(.004,.001,.012),c,smoothstep(.091,.095,r));
    c+=vec3(1.,.75,.41)*2.1*exp(-edge*570.);

    float meridian=abs(dot(d,normalize(cross(axis,vec3(-.32,.96,0.)))));
    float line=min(abs(r-.139),min(abs(r-.152),abs(r-.328)));
    float rule=1.-smoothstep(.00017,.00058+fwidth(r)*.62,line);
    float ticks=abs(fract(dot(d,vec3(-.32,.96,0.))*64.+.5)-.5);
    float scale=exp(-meridian*82.)*exp(-ticks*14.);
    c+=rim*(.17*rule+.14*exp(-meridian*630.)+.25*scale)*smoothstep(.095,.113,r);
    gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.13,y)),1.);`}}function Gt(n,e,t,s,i){const o=new rt(t,s,i.length);return o.name=e,i.forEach((a,r)=>o.setMatrixAt(r,a)),n.root.add(o),o}function ao(n){const e=[];for(const t of[!1,!0]){const s=()=>t?12+Math.floor(n.rand()*5):6+Math.floor(n.rand()*4);if(n.walkBounds.kind==="hub"){const i=t?31:19,o=t?8:5,a=t?.29:.44;for(let r=0;r<4;r++)for(let l=0;l<o;l++){const d=r*Ce/2+a+l*(Ce/2-2*a)/(o-1);e.push({x:i*_t(d),z:i*gt(d),yaw:d+Ce,width:t?3.96:2.78,rows:s(),rise:t?2.16:1.69})}}else{const i=t?16:10;for(let o=0;o<i;o++){const a=(o/(i-1)-.5)*Ce,r=21.5+(t?37.5:28.35)*a*2/Ce,l=(t?19:10.8)+5*gt(a),d=-5*Ce*_t(a)/(t?75:56.7);for(const h of[-1,1])e.push({x:h*l,z:r,yaw:h*(Math.atan(d)-Ce/2),width:t?4.59:5.54,rows:s(),rise:t?2.28:1.79})}}}return e}function oo(n,e){const t=[],s=[],i=[],o=[],a=new Ge,r=new Ge;function l(v,g,f,b,u,y,T){r.makeScale(u,y,T).setPosition(g,f,b),v.push(new Ge().multiplyMatrices(a,r))}e.forEach(({x:v,z:g,yaw:f,width:b,rows:u,rise:y},T)=>{a.makeRotationY(f).setPosition(v,0,g);const w=u*y,E=b*.84,A=E/3;l(t,0,w/2-.6,-.9,b,w+1.2,1.8),l(t,0,-.36,0,b*1.04,1.18,1.44);for(const M of[-1,1])l(t,M*b*.459,w/2,.27,b*.108,w+.73,.94),l(s,M*b*.459,w/2,.76,.072,w+.91,.083),l(s,M*b*.459,w+.62,.27,.15,1.65,.15);for(let M=0;M<=u;M++){const F=M*y,C=M%3===0||M===u;if(l(t,0,F,.31,b,C?.28:.12,C?1.56:.87),l(s,0,F+.045,C?1.104:.759,b,.049,.048),C){l(s,0,F+.49,1.04,b,.054,.054);for(let z=-2;z<=2;z++)l(s,b*z*.239,F+.29,1.04,.037,.42,.037)}if(M===u)break;l(i,0,F+y*.5,.014,E,y,1);for(let z=-1;z<=1;z++){const L=.106+.051*n.rand();l(o,z*A,F+y*.46,.34,L,y*(.42+.22*n.rand()),L)}}const S=n.group(n.world,v,w+.2,g,f);n.put(S,n.brass,new Ze(E*.46,.071,5,24,Ce)),n.put(S,n.gold,new Ze(E*.39,.024,5,24,Ce)),n.put(S,n.brass,new ue(.052,.15,E*.98,7),0,E*.29,0),n.put(S,n.gold,new gs(.15),0,E*.8,0).scale.y=1.86,T%3===0&&n.ring(S,n.brass,.38,.042,0,E*.6)});const d=new tt({color:2103338,metalness:.37,roughness:.31});Gt(n,"Archive towers",new pt,d,t),Gt(n,"Gallery rails",new pt,n.brass,s);const h="p=(instanceMatrix*vec4(p,1.)).xyz; seed=float(gl_InstanceID)*2.39996;",m="varying float seed;",p=n.shader(`
    ${ps}
    vec2 q=vec2(fract(3.*v.x)-.5,v.y);
    float arch=length(vec2(q.x,max(0.,q.y-.58)*1.46))-.423;
    float border=exp(-abs(arch)*83.);
    float u=v.x*29.+.22*sin(seed),id=floor(u);
    float skin=hash(vec2(id,seed)),spine=sin(fract(u)*3.14159);
    float band=abs(abs(v.y-.51)-.274);
    float gilt=exp(-band*97.)+.42*exp(-abs(band-.047)*161.);
    float shelf=(.32+.68*sin(v.y*3.14159))*(.09+.24*skin)*(.19+.81*spine);
    vec3 cloth=mix(vec3(.081,.036,.158),ink,skin*.49);
    vec3 c=(cloth+ink*.68*gilt)*shelf;
    c+=ink*(.19*border+.32*exp(-length(q-vec2(0.,.43))*6.))*(.8+.2*sin(seed+t*.53));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00031)),1.);`,h,"solid",m);p.side=ft,Gt(n,"Recesses",new J,p,i);for(let v=o.length-1;v>0;v--){const g=Math.floor(n.rand()*(v+1));[o[v],o[g]]=[o[g],o[v]]}const c=n.shader(`
    ${ps}
    float endcap=abs(v.y-.5);
    float flame=.54+.31*sin(seed+t*.69)+.15*sin(3.1*seed+t*1.6);
    float wick=exp(-abs(sin(v.x*12.56637))*3.);
    float brass=.046+.37*exp(-abs(endcap-.435)*119.);
    float light=(.44+wick+1.16*exp(-endcap*5.))*(.27+1.73*flame);
    vec3 c=ink*mix(light,brass,smoothstep(.361,.39,endcap));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00038)),1.);`,h,"solid",m);c.side=ft,Gt(n,"Archived watches",new ue(1,1,1,7),c,o.slice(0,so))}function ro(n){const e=[],t=n.walkBounds;if(t.kind==="hub")for(let r=0;r<4;r++)for(const l of[.51,.785,1.06]){const d=r*Ce/2+l,h=l===.785?12.4:15;e.push(new Vt(h*_t(d),0,h*gt(d)))}else for(let r=-4;r<=46;r+=6)for(const l of[-1,1])n.stairs&&Math.abs(r-16)<8||e.push(new Vt(t.curveFn(r)+l*7.23,0,r));const s=Array.from({length:720},(r,l)=>{const d=.21+n.rand()*.29,h=e[Math.floor(n.rand()*e.length)];return new Ge().makeScale(d*(l%3?.73:.24),d,1).setPosition(h)}),i=new J(1,1,3,6),o=i.attributes.position;for(let r=0;r<o.count;r++)o.setZ(r,.44*o.getY(r)**2+.13*o.getX(r)**2);i.computeVertexNormals();const a=n.shader(`
    ${ps}
    vec2 edge=min(v,1.-v);
    float border=exp(-abs(min(edge.x,edge.y)-.068)*120.);
    float lines=smoothstep(.34,.45,fract(v.y*14.))*step(.15,edge.x)*step(.23,edge.y);
    float seal=1.-smoothstep(.064,.08,length(v-vec2(.5,.18)));
    vec3 paper=mix(vec3(.94,.88,.67),ink,.28+.72*slip);
    vec3 c=paper*(1.-.33*lines-.69*seal)+ink*(.26+border);
    gl_FragColor=vec4(c,fade*exp(-dist*.029));`,`
    float id=float(gl_InstanceID),seed=fract(id*.618034);
    float progress=fract(seed+t*(.012+.009*fract(id*.331)));
    float phase=id*1.317,theta=progress*12.+phase;
    float radius=.65+1.35*fract(id*.271)+.46*sin(theta*.5);
    float tilt=1.07+.71*sin(phase+t*.57);
    float turn=theta+t*.21;
    p.z+=.091*sin(phase+v.y*5.2+t*2.37)+.067*cos(v.x*3.1+t*1.63+phase);
    p.x*=instanceMatrix[0].x;
    p.yz*=instanceMatrix[1].y;
    p.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p.yz;
    p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
    p+=instanceMatrix[3].xyz+vec3(radius*cos(theta),.42+progress*17.,radius*sin(theta));
    slip=1.-step(.5,mod(id,3.));
    fade=smoothstep(.0,.08,progress)*(1.-smoothstep(.76,1.,progress))*(.69+.23*cos(tilt));`,"alpha","varying float fade,slip;");a.forceSinglePass=!0,Gt(n,"Index slips and parchment",i,a,s).frustumCulled=!1}function no(n,e){const{world:t,group:s,brass:i,gold:o,put:a,repeat:r}=n,l=n.walkBounds.kind==="hub",d=[];for(const c of l?[0,1,2,3]:[3,6,9]){const v=l?c*Ce/2:0,g=e[l?c*5:2*c],f=l?19*_t(.44):Math.abs(g.x),b=l?19*gt(.44):g.z,u=s(t,b*_t(v),0,b*gt(v),v),y=l?16.8:19.6,T=l?12.1:15.8;d.push(new Vt(u.position.x,T,u.position.z));for(const[w,E,A]of[[0,0,.115],[.25,1.16,.045],[-.25,1.16,.045]]){const S=Array.from({length:25},(M,F)=>{const C=(F-12)/12,z=(Math.cosh(C*1.42)-1)/(Math.cosh(1.42)-1);return new Vt(C*f,y-E-(y-E-9.2)*z,w)});a(u,i,new zs(new Ws(S),32,A,6))}a(u,i,new ue(.047,.063,y-T,8),0,(y+T)/2,0);for(const w of[.49,.75])n.ring(u,i,w,.053,0,y-1.42)}if(l){d.push(new Vt(0,16.3,0));for(const c of[3.8,4.2])n.ring(t,i,c,.077,0,19.5).rotation.x=Ce/2;for(let c=0;c<4;c++){const v=s(t,0,0,0,c*Ce/2);n.wire(v,i,.068,[0,16.3,0],[0,17.1,2],[0,19.5,4],[0,15.56,10],[0,16.8,19*gt(.44)])}}const h=new N,m=new N;for(const c of[2.78,3.07])a(h,i,new Ze(c,.052,5,64));a(h,o,new Ze(2.84,.018,5,64));for(let c=0;c<48;c++){const v=c*hi/48,g=c%4===0;a(h,g?o:i,new pt(g?.086:.04,g?.58:.19,.052),2.94*gt(v),2.94*_t(v)).rotation.z=v-Ce/2}r(n,h,d.length*2,(c,v,g)=>{const f=v%2?1:-1;c.position.copy(d[v>>1]),c.rotation.set(Ce/2+f*.46,g*.094*f+v,g*.13*f,"YXZ"),c.scale.setScalar(v%2?.78:1)});for(const c of[.79,1.81]){a(m,i,new Ze(c,.064,6,48)).rotation.x=Ce/2,a(m,o,new Ze(c,.027,5,48),0,-.091,0).rotation.x=Ce/2;for(let v=0;v<12;v++){const g=s(m,0,0,0,v*hi/12),f=.53+.38*gt(v*Ce/2)+(c<1?.96:0);a(g,i,new ue(.016,.029,f,5),c,-f/2,0),a(g,o,new gs(.098),c,-f,0).scale.y=2.89,v%2===0&&n.wire(g,i,.032,[0,1.68,0],[c*.39,.63,0],[c,0,0])}}a(m,o,new Re(.59,16,10)).scale.y=1.8;const p=n.shader(`
    ${ps}
    float d=length(v-.5);
    gl_FragColor=vec4(ink,(exp(-d*11.)+.23*exp(-d*5.))*exp(-dist*.018));`,"p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*position;");p.side=ft,a(m,p,new J(12,12)),r(n,m,d.length,(c,v,g)=>{c.position.copy(d[v]),c.rotation.y=.071*g+v})}function lo(n){const e=ao(n);oo(n,e),ro(n),no(n,e);const t=new Et;t.position.set(6,5,11),n.root.add(t);const i=[[t.color,8961791,16755542],[n.gold.color,11854847,16757842],[n.brass.color,12241890,16429924],[n.brass.emissive,1451064,5448712],[n.stone.color,4345451,5981520],[n.basalt.color,2107448,2364963],[n.oak.color,8617877,12745280]].map(([o,a,r])=>({target:o,frost:new Te(a),amber:new Te(r)}));return o=>{const a=He.smoothstep(o,.28,.9);for(const{target:r,frost:l,amber:d}of i)r.lerpColors(l,d,a);n.gold.color.multiplyScalar(2.8),t.intensity=1.37-.52*a}}const{sin:Y,cos:We,PI:te,abs:kt,exp:di}=Math,vt=2*te,xe=[-1,1],Pe=ce,je=Te;function me(n,e=0,t=0,s=0,i=0){const o=new N;return n.add(o),o.position.set(e,t,s),o.rotation.y=i,o}function H(n,e,t,s=0,i=0,o=0){const a=new se(t,e);return n.add(a),a.position.set(s,i,o),a}function at(n){const e=new Map;n.updateWorldMatrix(!0,!0);const t=n.matrixWorld.clone().invert();n.traverse(s=>{if(!(s instanceof se))return;const i=s.geometry.index?s.geometry.toNonIndexed():s.geometry;for(const o of Object.keys(i.attributes))["position","normal","uv"].includes(o)||i.deleteAttribute(o);i.applyMatrix4(new Ge().multiplyMatrices(t,s.matrixWorld)),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(i),i!==s.geometry&&s.geometry.dispose()}),n.clear(),e.forEach((s,i)=>{const o=Mi(s);if(s.forEach(a=>a.dispose()),!o)throw new Error("Incompatible dream geometry");H(n,i,o)})}const ne=(n,e,t,s,i,o,a,r,l=.036)=>H(n,e,new Va(t,s,i,1,Math.min(l,t*.42,s*.42,i*.42)),o,a,r),ye=(n,e,t,s,i=0,o=0,a=0,r=vt)=>H(n,e,new Ze(t,s,6,t>1?72:28,r),i,o,a),Se=(n,e,t,s,i,o)=>H(n,e,new Re(t,16,10),s,i,o),Fe=(n,e,t,s,i,o,a=24)=>H(n,e,new fs(o.map(([r,l])=>new et(r,l)),a),t,s,i),Xe=(n,e,t,...s)=>H(n,e,new zs(new Ws(s.map(([i,o,a])=>new Pe(i,o,a))),18,t,6));function Wi(n,e,t,s){at(e);const i=[],o=new cs;for(const a of e.children)if(a instanceof se){const r=new rt(a.geometry,a.material,t);r.instanceMatrix.setUsage(Rs),r.frustumCulled=!1,n.root.add(r),i.push(r)}n.ticks.push(a=>{for(let r=0;r<t;r++){s(o,r,a),o.matrixAutoUpdate&&o.updateMatrix();for(const l of i)l.setMatrixAt(r,o.matrix)}for(const r of i)r.instanceMatrix.needsUpdate=!0})}function Bi(){const n=new gs(1),e=n.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,t%3===0?1:0,t%3===1?1:0);return n}const co={group:me,put:H,batch:at,ring:ye,ball:Se,spin:Fe,wire:Xe,bevel:ne,repeat:Wi,octahedron:Bi};function pi(n,e,t,s,i){const o=new ue(n,e,t,s*2,1,!0),a=o.attributes.position;for(let r=1;r<a.count;r++)r%(2*s+1)%2&&a.setXYZ(r,a.getX(r)*(1-i),a.getY(r),a.getZ(r)*(1-i));return o.computeVertexNormals(),o}function Wt(n,e,t){const s=()=>{const c=document.createElement("canvas");return c.width=c.height=512,c.getContext("2d")},i=s(),o=s(),a=i.createImageData(512,512),r=o.createImageData(512,512),l=n==="brass",d=n==="tile",h=n==="oak"||n==="dock";for(let c=0;c<512;c++)for(let v=0;v<512;v++){const g=4*(c*512+v),f=t(),b=c+5*Y(v*.02)+2*Y(v*.06+c*.07),u=Y(v*.041+Y(c*.043))*We(b*.031)+.4*Y(v*.1+c*.052);let y=205+u*16+f*21,T=0;if(h){const w=Math.hypot(v%256-83,.46*(c%256-108)),E=v+Y(c*.024)+7*di(-w*.038)*Y(w*.31);y+=17*Y(E*.41)+12*Y(E*2.7)+14*Y(E*1.12)-92*di(-w*.09),T=v%128<2?95:0}else d?(y=235+u*6+f*6,T=v%128<3||c%128<3?74:0):l?(y+=11*Y(c*13)+8*Y(c*31+v*.014),T=u>1?56:0):(y+=11*Y(b*.17)+6*Y(b*1.6)-68*He.smoothstep(c+15*u,398,512),T=f<.038?78:kt(Y(b*.039+u*.3))<.037?38:0);a.data.set([y-T,y-T*.86,y-T*.78,255],g),r.data.set([y*.65-T,(l?94:d?68:n==="dock"?116:188)+T+f*42-u*19,0,255],g)}i.putImageData(a,0,0),o.putImageData(r,0,0);for(let c=0;c<(d?8:430);c++){let v=t()*512,g=t()*512;for(let f=0;f<(d?19:1);f++){const b=d?t()*9-2:h?.3:t()*(l?105:8),u=d?t()*8:h?t()*61:.4;for(const y of[i,o])y.strokeStyle=y===i?"#1e120c45":"#248f0077",y.beginPath(),y.moveTo(v,g),y.lineTo(v+b,g+u),y.stroke();v+=b,g+=u}}const m=new ns(i.canvas),p=new ns(o.canvas);for(const c of[m,p])c.wrapS=c.wrapT=ui,c.anisotropy=4;return m.colorSpace=va,new tt({color:e,map:m,bumpMap:p,roughnessMap:p,roughness:1,bumpScale:l?.008:d?.022:.064,metalness:l?.68:.04,emissive:l?4596996:0,side:St})}const ho=`
float bearingAngle(vec2 q){return dot(q,q)<1e-12?0.:atan(q.y,q.x);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`,Hi=`
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);`,po=`
  ${Hi}
  vec3 moon=normalize(vec3(-.32,.37,-1.));
  float r=length(d-moon);
  vec3 silver=vec3(.62,.74,1.);
  vec3 amber=mix(vec3(.48,.57,.97),vec3(1.,.51,.19),H);
  vec3 c=mix(vec3(.043,.061,.14),vec3(.012,.019,.066),y);
  c+=silver*(.49*exp(-r*5.)+.83*exp(-r*24.)+1.6*(1.-smoothstep(.049,.052,r)));

  // Two depths of wind-sheared condensation. Sample towards the moon for
  // the silver edge on each bank, then glaze the undersides with ochre.
  vec2 q=dome*vec2(4.,8.)+vec2(.012,-.003)*t;
  q+=vec2(.72*n(q*.92),.51*n(q*1.14+8.));
  vec2 brush=q*vec2(4.4,8.)+vec2(.021*t,0.);
  float wisps=.15*n(brush)+.073*n(brush*2.1)+.038*n(brush*4.3);
  float cloud=.56*n(q)+.29*n(q*2.31)+wisps;
  float sunward=.56*n(q+vec2(-.07,.15))+.29*n(q*2.31+vec2(-.16,.34))+wisps;
  float edge=smoothstep(.015,.24,cloud-sunward);
  vec3 vapour=vec3(.016,.023,.067)+silver*(edge*.19+wisps*.21+exp(-r*4.5)*.51);
  vapour+=amber*(.04+edge*.17)*exp(-y*4.);
  c=mix(c,vapour,smoothstep(.36,.8,cloud)*.89);
  c+=amber*exp(-abs(y-.056)*13.)*(.12+.09*n(q*2.));
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);`,mo=`
  ${Hi}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;function uo(n,e){let t=1419;const s=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=n==="open_hub",o=n==="pilgrimage_threshold",a=e==="drowned_cathedral",r=e==="liminal_nocturne",l=e==="last_meridian",d=e==="eclipse_ruins",h=e==="twilight_mist",m=e==="astral_glass",p=new N,c=me(p),v=[],g=[],f={value:0},b={value:.9},u={value:0},y=[],T=[],w=r?2700618:a?2248802:l?6955553:13667160,E=e==="archive_nebula",A=ja(e,i),S=E?io(i):A,M=S?S.fog:h?{color:1449010,density:.032,background:856612,sunColor:13950463,sunIntensity:2.05,sunPosition:[-6,9,-10],hemiSky:10926318,hemiGround:2629946,hemiIntensity:1.04,waterTint:new je(4938882),waterGlow:new je(725284)}:m?{color:921888,density:.017,background:395282,sunColor:12311295,sunIntensity:2.16,sunPosition:[6,8,-11],hemiSky:11122926,hemiGround:4408162,hemiIntensity:1.04,waterTint:new je(6452122),waterGlow:new je(658716)}:{color:w,density:r?.052:a?.034:l?.019:.023,background:w,sunColor:r?11123695:a?12185087:l?16742481:16763015,sunIntensity:r?1.1:a?2.3:3.6,sunPosition:[-6,a?14:6,-10],hemiSky:a?10016506:r?8491454:16770758,hemiGround:r?592660:a?1123380:6766130,hemiIntensity:r?.58:1.04,waterTint:new je(r?2437191:a?6723999:l?10113365:11768699),waterGlow:new je(r?263688:a?467755:l?2624265:2430740)},{color:F,density:C}=M,z=Wt("stone",d?12297354:a?5269105:h?4805742:m?3752798:4339778,s),L=Wt("brass",h?14195287:16760679,s),q=Wt("oak",12745280,s),ae=Wt("tile",13233121,s),Q=Wt("dock",5785673,s),Z=z.clone();Z.color.set(3156017),Z.roughness=.52;const oe=(x,P=1)=>new lt({color:new je(x).multiplyScalar(P)}),fe=oe(16757598,3),_e=oe(a?7663359:l?16732440:16757319,3.8),st=oe(591113),Ft=new ma({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:St}),It=new tt({color:16772044,emissive:16755526,side:St,flatShading:!0}),Yt={value:new je(F)};function ve(x,P="",k="add",I=""){return new we({uniforms:{t:f,H:b,loss:u,haze:Yt},transparent:k!=="solid",depthWrite:k==="solid",side:St,blending:k==="add"?os:xi,vertexShader:`uniform float t,H,loss; varying vec2 v; varying vec3 p; varying float dist; ${I}
        void main(){v=uv;p=position; ${P}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${I}
        ${ho}
        void main(){${x}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const Zt=h||m||S?ve(S?.sky??(h?po:mo),"ray=p+modelMatrix[3].xyz-cameraPosition;","solid","varying vec3 ray;"):ve(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${a?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":r?`
    c+=vec3(.2,.3,.49)*(smoothstep(.53,.85,f)*.36+.07*f)*(.25+.75*max(0.,-d.z));`:`
    vec3 fire=${l?"vec3(1.,.092,.032)":"vec3(1.,.43,.14)"};
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));
    ${d?`vec3 offset=d-normalize(vec3(.18,.345,-1.));float r=length(offset),rim=max(0.,r-.104);
    float corona=exp(-rim*24.)*(.72+.35*n(offset.xy*26.+t*.04))+exp(-rim*130.)*1.25;
    c+=fire*corona*.92+vec3(1.,.9,.72)*exp(-abs(r-.105)*190.)*.85;
    c=mix(vec3(.008,.004,.009),c,smoothstep(.100,.106,r));`:""}`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");Zt.side=ua,Zt.fog=!1,Zt.depthWrite=!1;const Gs=H(p,Zt,new Re(88,48,24));Gs.renderOrder=-10;const ws=ve(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),Rt=ve("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);"),Mt=[];function Ns(x,P,k,I){const R=new fi(16759912,13,9);g.push(R),R.position.set(P,k,I),x.add(R),Mt.push(x.localToWorld(R.position.clone())),H(x,Rt,new J(6,6),P,k,I+.25)}function xs(x){const P=x==="dust",k=x==="stars",I=[],R=[],D=P?Mt.length*215:k?410:4400;for(let W=0;W<D;W++){const j=s(),U=s(),B=s();if(P){const V=Mt[W%Mt.length],K=vt*U,X=i&&V.x<0&&W%4===1,de=X?.59+.31*B:.25+1.52*B*B;I.push(V.x+de*We(K),V.y-(X?.19:1.11),V.z+de*Y(K)),R.push(j,U*31.7%1+(X?1:0))}else{const V=i?(B-.5)*63:B*65-9,K=(U-.5)*(i?63:36);if(k&&(i&&(kt(V)<2.6||kt(K)<2.6||Math.hypot(K,V)<9)||!i&&kt(K-Ie(V))<2.8))continue;for(let X=0;X<(k?9:1);X++)I.push(K,0,V),R.push(j-X*.006,U*31.7%1)}}const _=new Ue;_.setAttribute("position",new Ye(I,3)),_.setAttribute("uv",new Ye(R,2));const O=ve(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${k?"7.":"16."})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${P?"mix(warm,vec3(1.6,.79,.24),step(1.,v.y)*.68)":k?"mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))":"mix(vec3(.52,.67,1.5),warm,step(.76,v.y))"};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${P?".11":".034"})*smoothstep(.14,.68,dist));`,`float nearby=step(1.,v.y);
       v.x=fract(v.x+t*(.68+.54*v.y)*${P?".034":k?".017":".008"});
       p.y+=v.x*${P?"mix(2.1,1.18,nearby)":k?"19.":"11."};
       float angle=v.y*83.+v.x*${k?"13.":"4."}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${P?"mix(.19,.063,nearby)":k?".44":"1.23"};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${k?"1.-float(gl_VertexID%9)*.103":"1."};
       gl_PointSize=clamp(${P?"18.":k?"66.":"74."}*(.58+v.y)/max(.1,distanceToEye),${k?"2.8":"2."},${P?"9.":"7."});`,"add","varying float tail;"),$=new qe(_,O);$.frustumCulled=!1,p.add($)}function Vs(x,P,k,I,R,D,_=!1){const O=Array.from({length:P},()=>[(s()-.5)*k,s()*I,(s()-.5)*k]).flat(),$=new Ue().setAttribute("position",new Ye(O,3)),W=ve(`vec2 a=gl_PointCoord-.5;${_?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${D},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${R.toFixed(3)}*(1.+.18*sin(p.z*18.)),${I.toFixed(2)});
      p.x+=${_?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${_?"96.":"19."}/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.5,${_?"18.":"4."});`),j=new qe($,W);return j.frustumCulled=!1,x.add(j),j}function yt(x,P,k,I,R){H(x,z,pi(R*.87,R,I,R<.4?10:16,.094),P,I/2,k);for(const D of xe){const _=Fe(x,z,P,D<0?I:0,k,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],R<.4?12:18);_.scale.setScalar(R),D<0&&(_.rotation.x=te),H(x,L,new Ze(R*1.14,R*.07,5,24),P,D<0?I-.57*R:.57*R,k).rotation.x=te/2}}function Gi(x){const P=ve(`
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
      p+=transpose(mat3(viewMatrix))[0]*(v.x-.5)*(.11+.19*v.y)*(.52+.48*heat);`,"add","varying float phase;");P.forceSinglePass=!0;const k=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];ne(x,q,2.52,.105,1.24,0,.922,0),ne(x,q,2.28,.15,1,0,.806,0),ye(x,z,3.35,.24,0,2.5,-1.7,te),ye(x,L,3.05,.07,0,2.5,-1.7,te),ye(x,fe,2.97,.016,0,2.5,-1.7,te);for(let W=0;W<=90;W++){const j=W*te/90;H(x,W%10?L:fe,new ue(.013,.018,W%5?.15:.37,5),3.29*We(j),2.5+3.29*Y(j),-1.45).rotation.z=j-te/2}for(const W of xe){yt(x,W*3.35,-1.7,2.53,.28),H(x,ws,new J(1.46,4.2,44,22),W*2.15,2.22,-1.36);for(const B of xe)Fe(x,q,W*1.02,0,B*.425,k,14);const j=W*.65;Fe(x,ae,j,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),H(x,st,new $t(.108,32),j,1.17,0).rotation.x=-te/2,ye(x,st,.115,.008,j,1.205,0,vt-.23).rotation.x=te/2,ye(x,ae,.064,.016,j+W*.118,1.086,0).scale.y=1.2,Se(x,st,.013,j+.034,1.201,.11);for(const B of xe){const V=new J(.24,.81,1,32),K=V.attributes.uv;for(let X=0;X<K.count;X++)K.setX(X,K.getX(X)+3+W*2+B);H(x,P,V,j,1.583,0)}const U=me(x,W*1.54,0,-.22+W*.18,-W*1.12+.16);ne(U,q,.66,.095,.62,0,.51,0),ne(U,q,.69,.14,.08,0,1.38,-.3);for(const B of xe)for(const V of xe)Fe(U,q,.254*B,0,.245*V,k,12).scale.set(.64,.56,.64);for(let B=-3;B<=3;B++)Fe(U,q,B*.094,.54,-.26,k,10).scale.set(.39,.92,.39)}Fe(x,ae,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const I=new us;I.moveTo(-.1,-.12),I.lineTo(-.1,.04),I.bezierCurveTo(-.18,.16,.18,.16,.1,.04),I.lineTo(.1,-.12),H(x,q,new vs(I,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-te/2,Xe(x,L,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),Se(x,L,.042,.4,1,.04).scale.set(1,.27,1.65);const R=me(x,0,.975,-.206),D="float fire=.91+.054*sin(t*7.1)+.035*sin(t*13.7+sin(t*3.8));",_=ve(`${D}
      float ribs=pow(.5+.5*cos(v.x*100.531),6.);
      float glow=exp(-abs(v.y-.51)*5.)*fire;
      gl_FragColor=vec4(vec3(1.,.26,.032)*(.42+glow*1.9+ribs*.55),.31+.22*ribs+.24*glow);`,"","alpha");_.side=ft,Fe(R,_,0,0,0,[[.076,.016],[.093,.044],[.1,.11],[.091,.204],[.085,.229]],32);for(const W of[.018,.228])ye(R,L,W<.1?.079:.086,.007,0,W,0).rotation.x=te/2;H(R,ae,new ue(.065,.07,.07,24),0,.036,0),H(R,st,new ue(.004,.004,.026,6),0,.08,0);const O=ve(`${D}
      vec3 c=mix(vec3(5.,3.2,1.1),vec3(2.4,.36,.025),v.y);
      gl_FragColor=vec4(c*fire*(.58+.65*H),1.);`,`${D}p.y+=.13*v.y*(fire-.91);p.x+=v.y*v.y*(.012*sin(t*4.3)+.006*sin(t*9.));`,"solid");Fe(R,O,0,.084,0,[[.004,0],[.021,.021],[.023,.047],[.014,.078],[.006,.108],[0,.14]],16);const $=ve(`${D}
      vec2 q=2.*v-1.;float r=dot(q,q);
      float falloff=(exp(-r*4.)+.64*exp(-r*19.))*(1.-smoothstep(.73,1.,r));
      gl_FragColor=vec4(1.5,.41,.057,falloff*fire*(.28+.57*H));`);$.forceSinglePass=!0,H(R,$,new J(1.54,.79),0,.001,0).rotation.x=-te/2,Fe(x,L,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),Se(x,It,.14,0,2.57,0),Ns(x,0,2.41,0)}const Dt=me(p);function Ni(){const x=me(Dt),P=L.clone(),k=ae.clone(),I=new je(4547714),R=ve(`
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
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");H(x,R,new $t(1.82,80),0,2.08,0).scale.x=.63;for(const ee of[1.82,1.91,2.02])ye(x,P,ee,ee===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let ee=0;ee<48;ee++)Se(x,P,.039,1.204*We(ee*vt/48),2.08+1.91*Y(ee*vt/48),.091);for(const ee of xe)Xe(x,P,.078,[ee*.98,1,0],[ee*.88,.51,0],[ee*1.15,.095,.23],[ee*1.25,.182,.34],[ee*1.16,.22,.33]),Se(x,P,.117,ee*1.13,.088,.24).scale.z=1.45;Fe(x,k,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]);const D=L.clone();Xe(x,D,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),at(x);const _=`
      float heat=smoothstep(.18,.9,H);
      float rim=pow(1.-clamp(abs(facing),0.,1.),2.3);
      float nacre=.5+.5*cos(facing*8.+flank.x*12.+t*.42);
      vec3 opal=mix(vec3(.33,1.,1.4),vec3(.84,.59,1.35),nacre);
      vec3 gleam=mix(opal,vec3(1.65,.78,.21),heat*(.89-.51*nacre));
      float erosion=flank.x+.18*(n(flank.xy*15.+flank.z)-.5)+.92-1.5*loss;`,O=`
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
      facing=dot(axis,eye)/max(.000001,length(axis)*length(eye));`,$="varying float facing; varying vec3 flank;",W=ve(_+`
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
      gl_FragColor=vec4(c+opal*exp(-erosion*39.),1.);`,O,"solid",$);W.side=ft;const j=ve(_+`
      float reach=v.x-2.;
      float vein=pow(.5+.5*cos(62.832*v.y+.62*sin(reach*4.)),6.);
      float hem=exp(-min(1.-reach,min(v.y,1.-v.y))*49.);
      vec3 c=mix(gleam,opal,.37)+gleam*(vein*.42+hem+.48*rim);
      float alpha=.14+.25*(1.-reach)+.21*vein+.39*hem+.12*rim;
      gl_FragColor=vec4(c,min(alpha,1.)*smoothstep(0.,.065,erosion));`,O,"alpha",$);j.forceSinglePass=!0;const U=new N,B=new Re(1,20,12),V=B.attributes.position;for(let ee=0;ee<V.count;ee++){const ke=V.getX(ee),it=.62+.38*Y(2*ke+.7);V.setXYZ(ee,ke*.46,V.getY(ee)*.146*it,V.getZ(ee)*.1*it)}B.computeVertexNormals(),H(U,W,B);for(const ee of[-1,0,1]){const ke=new J(1,1,10,8),it=ke.attributes.position,xt=ke.attributes.uv;for(let Je=0;Je<it.count;Je++){const Qe=xt.getX(Je),Jt=2*xt.getY(Je)-1;xt.setX(Je,Qe+2),it.setXYZ(Je,-Qe*(.24+.17*Jt*Jt),(.03+.18*Qe)*Jt+.03*Qe,Qe*.021*Y(Jt*13))}ke.computeVertexNormals();const si=H(U,j,ke,ee?.09:-.38,ee?-.025:0,ee*.074);if(si.rotation.x=ee*1.18,ee){si.scale.setScalar(.54);const Je=Se(U,W,.017,.32,.022,ee*.064).geometry.attributes.uv;for(let Qe=0;Qe<Je.count;Qe++)Je.setX(Qe,4+Je.getX(Qe))}}at(U);const[K,X]=U.children,de=new rt(K.geometry,W,28),he=new cs,re=new rt(X.geometry,j,de.count);re.instanceMatrix=de.instanceMatrix,Dt.add(de,re),de.frustumCulled=re.frustumCulled=!1,de.instanceMatrix.setUsage(Rs);const De=ve(`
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
      gl_PointSize=clamp(mix(31.,63.,step(.79,v.y))/max(.1,depth),2.,21.);`),ze=[],Ve=[];for(let ee=0;ee<320;ee++){const ke=s()*vt;ze.push(1.16*We(ke),2.08+1.84*Y(ke),.106),Ve.push(s(),s())}const bt=new Ue;bt.setAttribute("position",new Ye(ze,3)),bt.setAttribute("uv",new Ye(Ve,2));const wt=new qe(bt,De);wt.frustumCulled=!1,Dt.add(wt),D.transparent=k.transparent=!0,v.push(ee=>{if(de.visible=re.visible=R.visible=D.visible=k.visible=u.value<1,wt.visible=u.value>.01,D.opacity=k.opacity=1-u.value,P.color.copy(L.color).lerp(I,.52*u.value),!!de.visible){for(let ke=0;ke<de.count;ke++){const it=2.7+ke%6*.66,xt=ke*2.4+ee*.71/it;he.position.set(Y(xt)*it,1.24+ke*7%13*.38+.28*We(ee*.63+ke),We(xt)*it+1),he.rotation.set(0,xt,.13*Y(ke+ee*.63),"YXZ"),he.scale.setScalar(.48+.107*(ke%6)),he.updateMatrix(),de.setMatrixAt(ke,he.matrix)}de.instanceMatrix.needsUpdate=!0}})}function Vi(x){const P=new tt({color:4219751,roughness:.88}),k=me(x,-.65,0,0,.24);ne(k,q,1.31,.32,1.16,0,.32,0,.11),ne(k,P,1.23,.26,1.13,0,.59,0,.12);const I=ne(k,P,1.35,1.6,.32,0,1.27,-.47,.15);I.rotation.x=-.14;for(let _=-1;_<=1;_++)for(let O=0;O<3;O++)Se(k,P,.255,_*.39,.86+O*.37,-.35-O*.045).scale.set(.99,1,.54),_<1&&O<2&&Se(k,L,.035,_*.39+.195,1.04+O*.37,-.266-O*.045);for(const _ of xe){const O=_*.651;for(const $ of xe)Fe(k,q,O*.82,0,$*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);Xe(k,P,.166,[O,.63,.4],[O,.98,.46],[O,1.04,-.04],[O,1.75,-.13],[O*.87,1.94,-.48]),Xe(k,L,.019,[O,.53,.555],[O,1.07,.6],[O,1.17,.071],[O,1.82,.019],[O*.85,2.06,-.43]),Se(k,P,.145,O,1,.12).scale.z=3.1,ye(k,L,.11,.015,O,1,.54)}ne(x,q,1.1,.94,.87,.82,.52,0),ne(x,q,1.24,.091,.97,.82,1,0);for(const _ of[.24,.53,.82])ne(x,L,1,.258,.04,.82,_,.445),ne(x,q,.96,.223,.045,.82,_,.46),Se(x,L,.05,.82,_,.53);Fe(x,L,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]);const R=ve(`
      float heat=smoothstep(.18,.9,H);
      float fold=.5+.5*cos(v.x*351.8584);
      float light=exp(-9.*(v.y-.43)*(v.y-.43));
      float seam=exp(-abs(min(v.y,1.-v.y)-.049)*170.);
      vec2 thread=v*vec2(320.,107.);
      float weave=(n(thread)-.5)*(1.-smoothstep(.45,2.,length(fwidth(thread))));
      vec3 flax=mix(vec3(.21,.32,.49),vec3(.93,.34,.087),heat);
      vec3 bulb=mix(vec3(.65,.66,.57),vec3(2.6,1.46,.56),heat);
      vec3 c=(flax+bulb*light)*(.58+.42*fold+.21*weave-.32*seam);
      gl_FragColor=vec4(mix(c,haze,smoothstep(7.,38.,dist)),1.);`,"","solid");H(x,R,pi(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[_,O]of[[.527,1.835],[.31,2.505]])ye(x,L,_,.016,.9,O,-.15).rotation.x=te/2;for(let _=0;_<19;_++)Se(x,L,.011,1.22,1.52+_*.019,0);Se(x,fe,.024,1.22,1.5,0),Ns(x,.9,1.8,-.15);for(const _ of xe)ye(x,L,.079,.006,.67+_*.092,1.086,.329).rotation.x=-1.16,Xe(x,L,.005,[.67+_*.17,1.09,.32],[.67+_*.16,1.06,.22],[.67-_*.09,1.059,.21]);Xe(x,L,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]);const D=me(x,.414,1.227,.034,-.14);H(D,L,new ue(.147,.147,.089,36)).rotation.x=te/2,H(D,ae,new $t(.128,36),0,0,.046),ye(D,L,.132,.011,0,0,.048);for(let _=0;_<12;_++){const O=_*te/6;ne(D,st,.007,_%3?.014:.026,.004,.106*Y(O),.106*We(O),.05).rotation.z=-O}for(const _ of xe){const O=me(D,0,0,.056);O.rotation.z=_*1.04;const $=_<0?.094:.062;ne(O,st,.011,$,.005,0,$/2,0),Se(D,L,.069,_*.091,.137,0).scale.y=.61,Se(D,L,.012,_*.103,.18,0),ne(D,L,.024,.077,.037,_*.088,-.146,0).rotation.z=_*.37}Se(D,L,.014,0,0,.06),Xe(D,L,.007,[-.052,.15,0],[-.045,.205,0],[0,.22,0],[.045,.205,0],[.052,.15,0]),Fe(x,Ft,1.18,1.05,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]),H(x,ws,new J(4.5,4.2,68,24),0,2.17,-1)}const Ie=x=>Y(x*.085)*3.4*He.smoothstep(x,2,14),js=i?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:o?0:1.45,maxZ:46,curveFn:Ie};function Xs(x,P){return i&&kt(x)<=2.15&&P>=13.5?Math.min(2,(P-13.5)*2/11):o&&P<=12?Math.min(2,(12-P)/6):.12}function ji(x){const P=i?11:12;for(let I=0;I<16;I++){const R=P*(I+.5)/16,D=i?0:Ie(R),_=2-I/8,O=4.75+I*.045;ne(x,Z,O,_+.22,P/16,D,(_-.22)/2,R),ne(x,L,O-.06,.043,.075,D,_-.013,R+P/32-.036);for(const $ of xe)Se(x,fe,.068,D+$*(O/2-.36),_,R).scale.y=.25,I%2===0&&yt(x,D+$*(O/2+.44),R,_*1.82+.42,.46)}ne(x,Z,5,2.2,2,0,.9,-1);for(const I of xe)ne(x,z,.83,7,.96,I*1.85,5.49,0,.13),yt(me(x,0,2),I*1.86,.49,6.99,.23),ne(x,L,.09,6.55,.14,1.43*I,5.22,.42);ne(x,z,4.88,.75,1.18,0,8.85,0,.1),ne(x,L,4.68,.083,1.19,0,8.59,0);const k=ve(`vec2 q=v-.5;float ray=n(vec2(bearingAngle(q)*18.,t*.38));
      float a=max(0.,1.-length(q)*1.62);gl_FragColor=vec4(vec3(1.,.87,.66)*(2.+ray+a*5.+sin(t*.72)*.44),1.);`,"","solid");H(x,k,new J(2.93,6.6),0,5.28,.19),H(x,ve(`vec2 q=v-.5;float rays=n(vec2(bearingAngle(q)*22.,t*.32));
      gl_FragColor=vec4(1.,.91,.73,pow(max(0.,1.-2.*length(q)),2.)*(.65+rays));`),new J(13,15),0,5,.82)}function Lt(x,P,k,I,R,D,_){y.push({id:x,label:P,cue:k,position:new Pe(I,Xs(I,R),R),lookAt:D,accentHex:_})}if(Lt("spawn","Arrival","Follow the inlay.",i?0:Ie(42),i?0:42,new Pe(0,o?4:2.6,i?-24:0),16764809),i||o||n==="pilgrimage_kitchen"){const x=i?24:o?-5.6:0,P=o?16:0;Gi(me(c,x,o?0:.12,P,i?-te/2:o?.92:0)),Lt("kitchen","Kitchen","Two cups.",i?21.35:o?Ie(16)-1.5:Ie(3),i?0:o?16:3,new Pe(x,1.22,P),16758626)}if(i||o||n==="pilgrimage_mirror"){const x=o?5.6:0,P=i?-24:o?16:0;Dt.position.set(x,o?0:.12,P),Dt.rotation.y=o?-.76:0,Ni();const k=P+(o?4.2:5.1);Lt("mirror","Steamed Mirror","A patch of clear glass.",i?0:Ie(k),k,new Pe(x,1.85,P),9629695)}const Kt=i?[0,te/2,te,-te/2]:[0];if(i){Vi(me(c,-24,.12,0,te/2)),Lt("bedside","Bedside","The lamp is still on.",-20.2,0,new Pe(-24,1.38,0),16768407),xs("dust"),H(c,Z,new ue(8.5,8.65,.42,96),0,-.09,0);for(const P of[.64,.83,3.8,4,7.88,8.33])ye(c,P===.64?fe:L,P,.027,0,.12,0).rotation.x=te/2;H(c,Rt,new J(3,3),0,.141,0).rotation.x=-te/2;const x=ve(`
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
      gl_FragColor=vec4(mix(vec3(.48,.65,.88),tint,H),pulse*(arc+.58*shaft+1.4*head));`);x.side=ft;for(let P=0;P<16;P++){const k=me(c,0,.124,0,P*te/8),I=P%4?P%2?2.54:3.74:6.9;H(k,L,new ss(.29,I,4),0,0,I/2+.88).scale.set(1,1,.038),k.children[0].rotation.x=te/2,P%4===0&&(H(k,x,new J(3.6,5.2),0,.031,5.2).rotation.x=-te/2)}}(o||i)&&(ji(me(c,0,0,i?24.5:0,i?te:0)),Lt("threshold","Wake Threshold","The last step.",i?0:Ie(11.5),i?15.2:11.5,new Pe(0,3.85,i?24.5:0),16775390));for(const x of Kt){const P=me(c,0,0,0,x),k=i?8:o?12:-2,I=i?x===0?13.5:26:46.5,R=Math.ceil((I-k)/.94),D=(I-k)/R,_=i?4.65:3.96;for(let O=0;O<R;O++){const $=k+(O+.5)*D,W=i?0:Ie($),j=me(P,W,0,$),U=i?0:(Ie($+D/2)-Ie($-D/2))/D;j.matrix.makeShear(0,0,0,0,U,0).setPosition(W,0,$),j.matrixAutoUpdate=!1,ne(j,r?Q:z,_,.38,D-.017,0,i?-.076:-.07,0);for(const B of xe){const V=B*(_/2-.23);ne(j,L,.036,.023,D,V,.12,0),O%4===0&&(Se(j,fe,.075,V,.139,0).scale.y=.29),s()<.38&&(ne(j,Z,.46+s(),.43,.88,B*(_/2+.7+s()),-.24,0).rotation.z=s()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,i?4:3).forEach(([x,P,k],I)=>{const R=35-I*10,D=i?new Pe(4.5,1.8,-9).applyAxisAngle(new Pe(0,1,0),I*te/2):new Pe(Ie(R)+(I%2?-2:2),1.64,R);T.push({id:"echo-"+I,tag:x,title:P,whisper:k,position:D,radius:i?4.85:2.55});const _=me(p);_.position.copy(D),Se(_,Ft,.18,0,0,0),Se(_,fe,.05,0,0,0);for(const O of xe)ye(_,L,.28+O*.038,.009).rotation.x=O*.69;at(_),v.push(O=>{_.rotation.y=O*.66+I,_.position.y=D.y+.09*Y(O+I)})});function Xi(){const x=ve(`
      float u=v.x,hem=1.-v.y;
      float folds=sin(39.*u+hem*2.+t*.32+.42*sin(u*22.-t*.23));
      vec2 grain=vec2(u*19.,v.y*2.+.53*folds);
      float frost=.59*n(grain)+.28*n(grain*3.)+.13*n(grain*9.);
      float goldThread=exp(-abs(v.y-.047)*122.)+.64*exp(-abs(v.y-.073)*162.);
      float selvedge=exp(-v.y*54.)+exp(-hem*71.);
      vec3 moonlight=vec3(.39,.55,.91)*(.59+.34*folds+.67*frost);
      vec3 ochre=mix(vec3(.64,.77,1.),vec3(1.,.51,.17),H);
      vec3 c=mix(moonlight,ochre,hem*hem*(.13+.42*frost));
      c+=ochre*goldThread*.89+vec3(.74,.82,1.)*selvedge;
      float a=.12+.21*frost+.068*folds+.16*selvedge+.23*goldThread;
      gl_FragColor=vec4(c,a*exp(-dist*dist*.00075));`,`float span=sin(v.x*3.141593),drop=1.-v.y;
       float wind=t*.31+.31*p.x+.17*p.z;
       float fold=sin(v.x*39.+drop*2.+wind);
       p.y-=span*(1.17+.38*drop+.21*sin(wind+v.x*6.));
       p+=normal*span*(.16*fold+.62*sin(wind+drop*2.7)+.21*drop*sin(v.x*15.-wind));`,"alpha");x.forceSinglePass=!0;function P(U,B,V,K){const X=new J(1,1,48,12),{position:de,uv:he}=X.attributes;for(let re=0;re<de.count;re++){const De=he.getX(re),ze=he.getY(re);de.setXYZ(re,B.x+De*(V.x-B.x),B.y+De*(V.y-B.y)-K*(1-ze),B.z+De*(V.z-B.z))}X.computeVertexNormals(),H(U,x,X)}const k=[];function I(U,B){k.push(new Ge().makeScale(B,B,B).setPosition(U))}for(const U of Kt){const B=me(c,0,0,0,U),V=[];for(let K=0;K<(i?4:8);K++){const X=i?10+K*6.2:-7+K*8,de=8.6+1.06*We(K*1.6)+.45*Y(U+K),he=o&&kt(X-16)<6?10.4:6.74+.44*We(K*1.2);for(const[re,De]of xe.entries()){const ze=De*he+(i?0:Ie(X)),Ve=de+De*.31*Y(K);yt(B,ze,X,Ve,.365),Fe(B,L,ze,Ve,X,[[.54,-.055],[.54,.079],[.37,.1],[.31,.27],[.11,.36],[.053,.88],[0,1.14]],16);for(const wt of[.44,1.1,Ve-2.27,Ve-.51])H(B,L,new ue(.397,.397,.088,20),ze,wt,X);ye(B,fe,.34,.012,ze,Ve+.13,X).rotation.x=te/2;const bt=new Pe(ze,Ve-.46,X);if(K&&P(B,V[re],bt,1.81),re&&K%3===0&&P(B,V[0],bt,1.08),V[re]=bt,(K+re)%2===0){const wt=new Pe(ze-De*1.32,1.62+1.85*s(),X+.38).applyAxisAngle(new Pe(0,1,0),U);I(wt,.79+s()*.41)}}}}let R=-1;for(const U of y){if(U.id==="spawn")continue;U.id==="mirror"&&(R=k.length);const B=U.position.clone().sub(U.lookAt).setY(0).normalize(),V=new Pe(B.z,0,-B.x);for(const K of xe)for(let X=0;X<3;X++){const de=U.lookAt.clone().addScaledVector(V,K*(1.91+X*.49+.22*s())).addScaledVector(B,1.21-X*1.25+.41*s());de.y=(U.id==="threshold"?3.76:1.55)+X*1.16+.79*s()+K*.28,I(de,.68+s()*.58)}}const D=`
      float id=float(gl_InstanceID);
      float phase=id*2.39996;
      vec3 centre=instanceMatrix[3].xyz;
      centre.y+=.16*sin(t*.47+phase);
      centre.xz+=.075*vec2(cos(t*.31+phase),sin(t*.29+phase));
      float size=instanceMatrix[0].x;
      float glimmer=.92+.08*sin(t*1.15+phase);
      glow=glimmer*exp(-.00086*dot(centre-cameraPosition,centre-cameraPosition));
      ${R<0?"":`if(gl_InstanceID>=${R} && gl_InstanceID<${R+6})glow*=1.-loss;`}`,_="varying float glow;",O=ve(`
      float rib=smoothstep(.86,.99,cos(v.x*50.2655));
      float pane=smoothstep(.246,.26,v.y)*(1.-smoothstep(.583,.598,v.y));
      float heart=exp(-abs(v.y-.417)*8.);
      vec3 c=mix(vec3(.43,.64,1.),vec3(1.,.41,.066),H);
      vec3 gilt=c*(.29+.51*abs(sin(v.x*6.283)));
      c=mix(gilt,c*(1.54+heart*3.4)+vec3(.6,.58,.32)*heart,pane*(1.-rib*.84));
      gl_FragColor=vec4(c,glow);`,D+"p=centre+position*size;","alpha",_);O.side=ft;const $=ve(`
      float d=length(v-.5)*2.;
      vec3 c=mix(vec3(.39,.59,1.),vec3(1.,.34,.067),H);
      gl_FragColor=vec4(c,glow*(exp(-d*6.)+.17*pow(max(0.,1.-d),3.)));`,D+"p=centre+transpose(mat3(viewMatrix))*position*size;","add",_);$.side=ft;const W=[[0,-.55],[.044,-.39],[.178,-.32],[.16,-.28],[.205,-.17],[.225,0],[.205,.17],[.16,.28],[.195,.31],[.091,.39],[.035,.49],[.027,.54],[0,.58]],j=new fs(W.map(([U,B])=>new et(U,B)),24);for(const[U,B]of[[j,O],[new J(3.9,3.9),$]]){const V=new rt(U,B,k.length);k.forEach((K,X)=>V.setMatrixAt(X,K)),V.frustumCulled=!1,p.add(V)}}function Yi(){const x=ve(`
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
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);x.forceSinglePass=!0;const P=me(p,0,20,i?-12:-1);for(let k=0;k<3;k++){const I=H(P,x,new Ls(.952,1.04,256));I.scale.setScalar(14+5.25*k),v.push(R=>{const D=.12+.19*k+.05*Y(.043*R+2.3*k),_=(k-1)*.52+.19*Y(.037*R+k);I.rotation.set(-te/2-D,_,(k===1?-.024:.019)*R+k,"YXZ")})}}function Zi(){const x=new N,P=Z.clone();P.color.setHex(5266037),P.emissive.setHex(1383212),P.flatShading=!0;function k($,W,j,U,B,V,K,X=0){const de=new ue(B,U,j-W,6).rotateY(te/6),he=de.attributes.position;for(let re=0;re<he.count;re++){const De=he.getX(re),ze=he.getZ(re),Ve=he.getY(re)>0?K:V;he.setY(re,he.getY(re)+Ve*(De+.31*ze))}de.computeVertexNormals(),H(x,$,de,X,(j+W)/2,0)}k(P,0,1.94,.39,1.02,-.84,.48),k(L,1.94,2.1,1.04,1.04,.48,.48),k(fe,2.1,2.129,1.01,1.01,.48,.48),k(L,2.28,2.37,1.01,1.01,.48,.48,.054),k(P,2.37,7.85,.99,.65,.48,-1.53,.054),k(L,7.85,7.94,.67,.67,-1.53,-1.53,.054),ne(x,L,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054,ye(x,fe,.164,.012,.054,4.33,.779).rotation.x=-.054;const I=[],R=[],D=new cs;for(const $ of Kt)for(const W of xe)for(let j=0;j<(i?4:9);j++){const U=i?11.8+j*6.6:-10+j*7.75,B=o&&kt(U-16)<6?11.2:8.1,V=W*(B+s()*3.8)+(i?0:Ie(U)),K=new Pe(V,0,U).applyAxisAngle(new Pe(0,1,0),$),X=.73+.67*s(),de=.56+s()*.81;for(let he=0;he<3;he++){const re=he===0?1:he===1?.44:.21,De=he===0?0:1.55+he*.69;D.position.copy(K),D.position.x+=W*We($)*De,D.position.z-=W*Y($)*De,D.position.y=1.19+s()*1.46+he*1.14,D.rotation.set((s()-.5)*.24,$+(W<0?1:-1)*(.76+s()),(s()-.5)*.34,"YXZ"),D.scale.set(X*re,de*re,X*re),D.updateMatrix(),I.push(D.matrix.clone())}for(let he=0;he<4;he++){const re=.082+s()*.26;D.position.copy(K),D.position.x-=W*We($)*(2.1+s()*2.2),D.position.z+=W*Y($)*(2.1+s()*2.2),D.position.y=.66+s()*6.4,D.position.z+=(s()-.5)*5.5,D.rotation.set(s()-.5,s()*vt,s()-.5),D.scale.set(re,re*(1.22+s()*1.68),re*.74),D.updateMatrix(),R.push(D.matrix.clone())}}Wi({root:p,ticks:v},x,I.length,($,W,j)=>{$.matrixAutoUpdate=!1,$.matrix.copy(I[W]).elements[13]+=.23*Y(.34*j+W*2.39996)});const _=ve(`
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
       p.y+=.26*sin(t*.4+phase);`,"alpha");_.forceSinglePass=!0;const O=new rt(Bi(),_,R.length);R.forEach(($,W)=>O.setMatrixAt(W,$)),O.frustumCulled=!1,p.add(O),Yi()}const Ys=ve(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),Zs=ve(`float flicker=.71+.29*n(vec2(t*6.,floor(p.z)));
    gl_FragColor=vec4(1.,.51,.13,pow(sin(v.y*1.57),2.)*flicker*.18*exp(-dist*.056));`),ks=[],Ks={...co,root:p,world:c,walkBounds:js,stairs:o,rand:s,ticks:v,shader:ve,stone:z,brass:L,oak:q,tile:ae,gold:fe,basalt:Z},Ki=E?lo(Ks):A&&to(A.garden,Ks,A.prism);if(h)Xi();else if(m)Zi();else if(!S)for(const x of Kt)for(let P=0;P<(i?3:10);P++)for(const k of xe){const I=i?11+P*7:P*6-7,R=k*(r?3.9:a?8:9.6)+(!i&&r?Ie(I):0),D=me(c,0,0,0,x);if(d){const _=10+3*Y(P*1.7+k);yt(D,R,I,_,.85),ne(D,z,2.52,1,4.7,R,_,I,.16).rotation.x=.12*k,ne(D,L,2.58,.1,4.3,R,_-.51,I);const O=new Pe(R,0,I+2.6).applyAxisAngle(new Pe(0,1,0),x);ks.push([O.x,O.z])}if(d||l){const _=me(D,R*(l?1:1.55),0,I+1.6);_.rotation.z=k*(l?.52:.16)*Y(P*7+k);const O=5+s()*12;H(_,Z,new ue(.96,1.34,3,5),0,.41,0),H(_,z,new ue(.38,1,O,5),0,O/2+2.57,0),H(_,_e,new ue(1,1,.085,5),0,2.54,0),Xe(_,_e,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,O+2.57,.38])}else if(a){yt(D,R,I,8,.97);for(const _ of xe)yt(D,R+.72*_,I+.58,7.7,.32);for(const[_,O,$]of[[z,.51,0],[L,.112,.44],[_e,.043,.6]]){const W=I+$;Xe(D,_,O,[R,7.1,W],[R*.86,11.8,W],[R*.51,15.1,W],[0,17.92,W])}H(D,_e,new ue(.044,.045,7.3,6),R-k*.98,3.8,I),H(D,Ys,new J(6,23),k*4,8,I+1).rotation.z=k*.48}else{const _=me(D,R,0,I);if(_.rotation.z=k*(.045+s()*.125),H(_,Q,new ue(.19,.28,2.35,8),0,.58,0),ye(_,L,.217,.04,0,1.45,0).rotation.x=te/2,(P+(k>0?1:0))%2===0){Fe(_,Z,0,1.5,0,[[.184,0],[.1,.37],[.052,2.46],[.25,2.54],[.25,2.6]],10),H(_,Ft,new ue(.24,.17,.55,6),0,4.36,0),H(_,fe,new ue(.145,.104,.52,6),0,4.36,0),H(_,Z,new ss(.38,.31,6),0,4.78,0);for(const W of xe)ne(_,Z,.033,.59,.05,W*.18,4.35,.105);H(_,Zs,new ss(2.28,4.3,28,1,!0),0,2.14,0),H(_,Rt,new J(5,5),0,4.35,.25),H(D,Rt,new J(6,6),R,.04,I).rotation.x=-te/2}const O=me(p,0,0,0,x),$=me(O,k*(9+s()*5),2+s()*5,I,s()-.5);for(const W of[-1,0,1])ne($,Q,.1,3,.14,W,0,0),ne($,Q,2.1,.1,.14,0,1.45*W,0);at($),v.push(W=>{$.rotation.z=.14*Y(P+W*.24),$.position.y=3+2*Y(W*.26+I+k)}),H(D,Z,new ue(1.63,2.62,13+s()*31,6),k*(17+s()*11),6,I).rotation.z=s()*.28}}if(d){const x=Vs(p,6500,1,12,-2.61,"vec3(1.,.58,.16)"),P=x.geometry.attributes.position;for(let k=0;k<P.count;k++){const[I,R]=ks[k%ks.length];P.setXYZ(k,I+P.getX(k)*1.62,P.getY(k),R+P.getZ(k))}}if(a||l){const x=me(p,0,a?5.8:10,i?-40:-18);if(a){for(let P=0;P<16;P++){const k=me(x);k.rotation.z=P*vt/16,ye(k,L,3.87,.11,0,4.49,0).scale.x=.39,ye(k,_e,3.66,.034,0,4.49,0).scale.x=.39,H(k,Ft,new $t(3.66,32),0,4.49,0).scale.x=.39}for(const P of[1.73,7.7,8.52])ye(x,_e,P,.061);at(x),v.push(P=>{x.rotation.z=P*.021})}else{H(x,st,new Re(8.74,56,36)),st.fog=!1,ye(x,_e,8.89,.083);for(let P=0;P<4;P++){const k=me(x),I=11+P*2.15;for(let R=0;R<8;R++){const D=R*te/4;for(const[_,O,$]of[[Z,.38,0],[L,.103,.42],[_e,.034,.59]])ye(k,_,I-$,O,0,0,0,.68).rotation.z=D;for(let _=0;_<8;_++){const O=D+.086*_;H(k,L,new ue(.053,.054,_?.64:1.54,5),(I+.54)*We(O),(I+.54)*Y(O),0).rotation.z=O-te/2}}at(k),v.push(R=>k.rotation.set(.34+P*.29,.49*Y(P*2.8+R*.05),R*(P%2?.054:-.043)+P))}}}h||m||A?.prism?xs(h?"dew":"stars"):S||(Vs(p,r?11500:3100,i?59:71,r?11:16,r?-8:l?.88:.14,r?"vec3(.43,.64,.89)":l?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",r).position.z=i?0:18),!i&&Mt.length&&xs("dust");const Js=[];c.traverse(x=>{(x instanceof qe||x instanceof fa)&&Js.push(x)});for(const x of Js)p.attach(x);at(c);let Ss=!1,Qs=0;function ei(x){const P=b.value=He.clamp(x,0,1);Ki?.(P);const k=h||m?Math.max(0,.9-P):1-P;Yt.value.setHex(F).lerp(new je(2374489),.78*k),M.color=Yt.value.getHex(),M.density=C*(1.45-.5*P),p.parent instanceof Nt&&p.parent.fog instanceof ki&&(p.parent.fog.color.copy(Yt.value),p.parent.fog.density=M.density),It.emissive.setHex(8436970).lerp(new je(16751926),P),It.emissiveIntensity=.33+1.5*P;for(const I of g)I.color.copy(It.emissive),I.intensity=4+P*13}function ti(x,P,k){const I=Math.max(0,x-Qs);Qs=x,u.value=k?Number(Ss):He.clamp(u.value+(Ss?1:-1)*I*.76,0,1),Gs.position.copy(P),k||(f.value+=I);for(const R of v)R(f.value)}function Ji(){const x=new Set([z,Z,L,q,Q,ae,_e,fe,st,Ft,It,ws,Rt,Ys,Zs]);p.traverse(k=>{(k instanceof se||k instanceof qe)&&(k.geometry.dispose(),x.add(k.material)),k instanceof rt&&k.dispose()});const P=new Set;for(const k of x)k instanceof tt&&(k.map&&P.add(k.map),k.bumpMap&&P.add(k.bumpMap),k.roughnessMap&&P.add(k.roughnessMap)),k.dispose();P.forEach(k=>k.dispose()),g.forEach(k=>k.dispose()),p.clear(),v.length=0,g.length=0,Mt.length=0}return ei(.9),ti(0,new Pe,!1),{root:p,landmarks:y,echoes:T,walkBounds:js,fogConfig:M,getFloorElevation:Xs,setMirrorPruned(x){Ss=x},setWarmth:ei,update:ti,dispose:Ji}}function Bt(n=14191){let e=n>>>0;return()=>(e=1664525*e+1013904223>>>0)/4294967296}function vo(){const n=new N;let e="none";const t=new N,s={value:0},i={value:.9};let o=null;function a(){const u=new Set;t.traverse(y=>{(y instanceof se||y instanceof qe)&&(u.add(y.geometry),Array.isArray(y.material)?y.material.forEach(T=>u.add(T)):u.add(y.material)),y instanceof rt&&y.dispose()}),u.forEach(y=>y.dispose()),n.remove(t),t.clear(),t.rotation.set(0,0,0),t.scale.setScalar(1),t.position.set(0,0,0),o=null}function r(u,y,T,w=""){const E="uniform float uTime, uWarmth; varying vec2 vUv; "+u;return new we({uniforms:{uTime:s,uWarmth:i},transparent:!0,depthWrite:!1,side:St,forceSinglePass:!0,blending:os,vertexShader:`${E} ${w} void main(){ vUv = uv; ${y} }`,fragmentShader:`${E} void main(){ ${T} }`})}function l(u,y,T){const w=new rt(u,y,T);return w.frustumCulled=!1,t.add(w),w}function d(u,y){const T=new cs;o=w=>{for(let E=0;E<u.count;E++)y(T,E,w),T.updateMatrix(),u.setMatrixAt(E,T.matrix);u.instanceMatrix.needsUpdate=!0}}function h(u){const y=Bt(u?9041:17389),T=u?1800:820,w=[],E=[];for(let C=0;C<T;C++){const z=y()*Math.PI*2,L=2+Math.sqrt(y())*(u?26:22);w.push(Math.cos(z)*L,u?y()*18:.45+y()*7.2,Math.sin(z)*L),u?E.push(.65+y()*1.15,y()):E.push(y()*Math.PI*2,.45+y()*1.35,y())}const A=new Ue;A.setAttribute("position",new Ye(w,3)),A.setAttribute("aSeed",new Ye(E,u?2:3));const S=u?r("varying float vAlpha; varying float vHue;",`
      vec3 p = position;
      // Rain rises UPWARD out of the black mirror water into the eclipse sky
      float h = mod(p.y + uTime * (2.4 + 2.2 * aSeed.x), 18.0);
      p.y = h;
      p.x += sin(uTime * 0.45 + aSeed.y * 12.0 + h * 0.14) * 0.24;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      float dist = max(1.2, -mv.z);
      vAlpha = smoothstep(0.0, 1.4, h) * (1.0 - smoothstep(13.0, 18.0, h)) * (1.0 - smoothstep(20.0, 34.0, dist));
      vHue = aSeed.y;
      gl_Position = projectionMatrix * mv;
      gl_PointSize = clamp((78.0 + 68.0 * aSeed.y) / dist, 4.0, 34.0);
    `,`
      vec2 q = gl_PointCoord - 0.5;
      float streak = exp(-q.x * q.x * 92.0 - q.y * q.y * 4.2);
      float head = exp(-dot(q - vec2(0.0, -0.28), q - vec2(0.0, -0.28)) * 42.0);
      float glow = streak * 0.95 + head * 1.65;
      if (glow < 0.015) discard;
      vec3 warmCol = mix(vec3(1.65, 1.05, 0.36), vec3(1.45, 0.78, 1.15), vHue * 0.28);
      vec3 coldCol = mix(vec3(0.72, 1.18, 1.65), vec3(1.12, 1.32, 1.65), vHue);
      vec3 col = mix(coldCol, warmCol, uWarmth);
      gl_FragColor = vec4(col * glow * 1.45, clamp(glow * vAlpha, 0.0, 1.0));
    `,"attribute vec2 aSeed;"):r("varying float vPulse; varying float vHue;",`
      vec3 p = position;
      float ph = aSeed.x + uTime * (0.28 + 0.25 * aSeed.y);
      p.x += sin(ph) * 0.72;
      p.y += cos(ph * 0.82 + aSeed.z * 5.0) * 0.58;
      p.z += cos(ph * 0.67) * 0.72;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      float dist = max(1.0, -mv.z);
      vPulse = (0.52 + 0.48 * sin(uTime * (0.9 + aSeed.y) + aSeed.x * 3.0)) * (1.0 - smoothstep(18.0, 30.0, dist));
      vHue = aSeed.z;
      gl_Position = projectionMatrix * mv;
      gl_PointSize = clamp((105.0 + 165.0 * aSeed.y * aSeed.z) / dist, 4.5, 44.0);
    `,`
      vec2 q = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(q, q);
      if (r2 > 1.0) discard;
      float core = exp(-r2 * 5.2);
      float ring = exp(-pow(abs(sqrt(r2) - 0.68), 2.0) * 24.0) * 0.68;
      vec3 warmPal = vHue < 0.33
        ? vec3(1.65, 1.08, 0.44)
        : (vHue < 0.66 ? vec3(1.38, 0.58, 1.45) : vec3(0.52, 1.38, 1.34));
      vec3 coldPal = mix(vec3(0.56, 1.15, 1.62), vec3(1.04, 0.72, 1.56), vHue);
      vec3 col = mix(coldPal, warmPal, uWarmth);
      float alpha = (core * 0.92 + ring) * vPulse;
      gl_FragColor = vec4(col * (core * 1.45 + ring * 1.25), clamp(alpha, 0.0, 1.0));
    `,"attribute vec3 aSeed;"),M=new qe(A,S);M.frustumCulled=!1,t.add(M);const F=u?.35:.25;o=(C,z)=>t.position.set(z.x*F,0,z.z*F)}function m(){const u=Bt(31419),y=48,T=new Te(11823404),w=new gs(.62,0).scale(.62,2.25,.62),E=new tt({color:1446946,roughness:.18,metalness:.92,emissive:new Te(12876598),emissiveIntensity:1.15}),A=Array.from({length:y},()=>({radius:6.2+u()*19,angle0:u()*Math.PI*2,speed:(.045+u()*.095)*(u()<.5?1:-1),yBase:1.8+u()*9.5,yAmp:.35+u()*.95,spinX:(u()-.5)*.55,spinY:(u()-.5)*.72,scale:.55+u()*1.35,phase:u()*Math.PI*2}));d(l(w,E,y),(S,M,F)=>{M===0&&(E.emissive.setHex(3833016).lerp(T,i.value),E.emissiveIntensity=.42+.35*i.value);const C=A[M],z=C.angle0+F*C.speed;S.position.set(Math.cos(z)*C.radius,C.yBase+Math.sin(F*.55+C.phase)*C.yAmp,Math.sin(z)*C.radius),S.rotation.set(C.phase+F*C.spinX,z+F*C.spinY,Math.sin(F*.3+C.phase)*.25),S.scale.setScalar(C.scale)})}function p(){const u=r("varying float vWave;",`
      vec3 p = position;
      p.z -= 11.5 * (p.x/33.0) * (p.x/33.0);
      float wave = sin(uv.x * 12.566 + uTime * 0.36 + p.z * 0.08) * 2.2
                 + cos(uv.x * 6.283 - uTime * 0.24) * 1.3;
      p.z += wave;
      p.y += sin(uv.x * 9.42 + uTime * 0.28) * 1.4;
      vWave = 0.5 + 0.5 * sin(uv.x * 18.85 - uTime * 0.52 + uv.y * 3.0);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    `,`
      // Vertical curtain folds fading cleanly at top, bottom, and horizontal tips
      float vFade = smoothstep(0.0, 0.24, vUv.y) * (1.0 - smoothstep(0.32, 1.0, vUv.y));
      float hFade = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x));
      float rays = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(vUv.x * 58.0 + uTime * 0.42 + sin(vUv.x * 13.0) * 2.4), 2.2);
      float shimmer = 0.65 + 0.35 * vWave;
      vec3 cLow = mix(vec3(0.18, 0.88, 0.92), vec3(1.08, 0.62, 0.26), uWarmth * 0.65);
      vec3 cMid = mix(vec3(0.46, 0.36, 1.12), vec3(0.92, 0.34, 0.94), uWarmth * 0.72);
      vec3 cTop = vec3(0.24, 0.58, 1.05);
      vec3 col = mix(cLow, cMid, smoothstep(0.12, 0.58, vUv.y));
      col = mix(col, cTop, smoothstep(0.55, 0.95, vUv.y));
      float alpha = vFade * hFade * rays * shimmer * 0.44;
      gl_FragColor = vec4(col * (0.85 + 0.48 * rays), clamp(alpha, 0.0, 1.0));
    `),y=[[0,12.8,-26,.08],[-16,14.2,-16,.72],[16,13.6,-14,-.68]];for(const[T,w,E,A]of y){const S=new J(58,11,72,12),M=new se(S,u);M.position.set(T,w,E),M.rotation.y=A,M.frustumCulled=!1,t.add(M)}o=T=>{t.rotation.y=Math.sin(T*.045)*.14}}function c(){const u=r("",`
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    `,`
      float ticks = exp(-pow(abs(fract(vUv.x * 72.0) - 0.5), 2.0) * 180.0);
      float major = exp(-pow(abs(fract(vUv.x * 12.0) - 0.5), 2.0) * 120.0);
      float pulse = 0.55 + 0.45 * sin(vUv.x * 18.85 - uTime * 1.1);
      float rim = 1.0 - abs(vUv.y - 0.5) * 2.0;
      vec3 warm = mix(vec3(1.25, 0.82, 0.34), vec3(0.92, 0.52, 1.12), 0.32 * pulse);
      vec3 cold = vec3(0.46, 0.92, 1.25);
      vec3 col = mix(cold, warm, uWarmth);
      float glow = (0.28 + 0.45 * ticks + 0.72 * major) * smoothstep(0.0, 0.4, rim);
      gl_FragColor = vec4(col * glow, clamp(glow * 0.65, 0.0, 1.0));
    `),y=[],T=[[19.5,.12,.42,.25,11.5],[24,.14,-.58,.48,12.5],[14.8,.09,.82,-.35,10.2]];for(const[w,E,A,S,M]of T){const F=new se(new Ze(w,E,10,160),u);F.position.set(0,M,-10),F.rotation.set(A,0,S),F.frustumCulled=!1,t.add(F),y.push(F)}o=w=>{y[0].rotation.y=w*.14,y[1].rotation.y=-w*.11,y[1].rotation.x=-.58+Math.sin(w*.22)*.12,y[2].rotation.y=w*.19,y[2].rotation.z=-.35+Math.cos(w*.18)*.16}}function v(){const u=Bt(44119),y=88,T=new Te(16760424),w=new ue(.18,.13,.46,8,1,!1),E=new lt({color:16762486,transparent:!0,opacity:.86,blending:os,depthWrite:!1}),A=Array.from({length:y},()=>({x:(u()-.5)*44,y0:u()*16,z:(u()-.5)*44-6,speed:.35+u()*.65,swayAmp:.4+u()*.9,phase:u()*Math.PI*2,scale:.65+u()*1.15}));d(l(w,E,y),(S,M,F)=>{M===0&&E.color.setHex(8967423).lerp(T,i.value);const C=A[M],z=.6+(C.y0+F*C.speed)%16.5;S.position.set(C.x+Math.sin(F*.52+C.phase)*C.swayAmp,z,C.z+Math.cos(F*.41+C.phase)*C.swayAmp),S.rotation.set(Math.sin(F*.7+C.phase)*.08,F*.25+C.phase,Math.cos(F*.6+C.phase)*.08),S.scale.setScalar(C.scale*(.9+.12*Math.sin(F*2.1+C.phase)))})}function g(){const u=Bt(14179),y=36,T=new J(1.75,1.18),w=new Float32Array(y);for(let S=0;S<y;S++)w[S]=u();T.setAttribute("aSeed",new ga(w,1));const E=r("varying float vSeed;",`
      vSeed = aSeed;
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    `,`
      vec2 d = min(vUv, 1.0 - vUv);
      float edge = min(d.x * 1.48, d.y);
      float frame = 1.0 - smoothstep(0.025, 0.055, edge);
      float innerGlass = smoothstep(0.04, 0.08, edge);

      // Soft memory exposure horizon + drifting photographic grain inside each floating glass slide
      float horizon = exp(-pow(abs(vUv.y - (0.36 + 0.22 * vSeed)) * 4.5, 2.0));
      float cloud = 0.5 + 0.5 * sin(vUv.x * 7.5 + vSeed * 19.0 + uTime * 0.45) * cos(vUv.y * 5.2 - uTime * 0.32);
      float orb = exp(-length(vUv - vec2(0.32 + 0.36 * fract(vSeed * 7.3), 0.58)) * 5.2);
      float exposure = (0.14 + 0.36 * horizon + 0.24 * cloud + 0.55 * orb) * innerGlass;
      vec3 warmCol = mix(vec3(0.88, 0.48, 0.32), vec3(1.18, 0.88, 0.52), clamp(horizon + orb, 0.0, 1.0));
      vec3 coldCol = mix(vec3(0.36, 0.68, 1.08), vec3(0.76, 0.94, 1.18), clamp(horizon + orb, 0.0, 1.0));
      vec3 tint = mix(coldCol, warmCol, uWarmth);
      vec3 borderCol = mix(vec3(0.62, 0.90, 1.15), vec3(1.22, 0.92, 0.54), uWarmth);
      vec3 col = tint * exposure * 0.62 + borderCol * frame * 0.85;
      float alpha = clamp(exposure * 0.42 + frame * 0.68, 0.0, 0.92);
      gl_FragColor = vec4(col, alpha);
    `,"attribute float aSeed;"),A=Array.from({length:y},(S,M)=>({a0:M/y*Math.PI*2+u()*.35,radius:9.5+u()*14.5,y0:u()*11.5,speedA:(u()<.5?1:-1)*(.045+u()*.055),speedY:.16+u()*.24,phase:u()*Math.PI*2,scale:.72+u()*.78}));d(l(T,E,y),(S,M,F)=>{const C=A[M],z=C.a0+F*C.speedA,L=1.6+(C.y0+F*C.speedY)%12.2;S.position.set(Math.cos(z)*C.radius,L,Math.sin(z)*C.radius-6),S.rotation.set(Math.sin(F*.38+C.phase)*.12,-z+Math.PI*.5+Math.sin(F*.25+C.phase)*.28,Math.cos(F*.31+C.phase)*.09),S.scale.setScalar(C.scale)})}function f(){const u=`
      float seed = instanceMatrix[3].z;
      float beat = seed + uTime * (1.34 + 0.19 * sin(seed));
      float squeeze = 0.5 + 0.5 * sin(beat);
      vec3 drift = vec3(0.52*sin(seed + uTime*0.21), 0.42*cos(seed + uTime*0.35) + 0.12*squeeze,
                        0.53*cos(seed + uTime*0.17));
    `,y=`
      float warm = smoothstep(0.28, 0.9, uWarmth);
      vec3 pearl = mix(vec3(0.24,1.42,1.82), vec3(1.72,0.87,0.35), warm);
      vec3 silk = mix(vec3(0.12,0.45,1.22), vec3(1.1,0.26,0.83), warm);
    `,T=r("varying float facing, pulse;",u+`
      vec3 p = position;
      float hem = 1.0 - smoothstep(0.0,0.48,uv.y);
      float scallop = cos(75.39822 * uv.x);
      p.xz *= 1.0 - (0.08 + 0.16*hem)*squeeze + 0.037*scallop*hem;
      p.y += 0.13*squeeze*uv.y + hem*0.064*scallop;
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p + drift,1.0);
      facing = dot(normalMatrix * normal, view.xyz / max(length(view.xyz),0.001));
      pulse = 0.5 + 0.5*sin(beat - uv.y*4.0);
      gl_Position = projectionMatrix * view;
    `,y+`
      float rim = pow(max(0.0,1.0-abs(facing)),2.4);
      float rib = vUv.x*75.39822 + sin(vUv.y*11.0 + pulse)*0.63;
      float vein = exp(-7.0*abs(sin(rib*0.5))) * (1.0-smoothstep(0.55,0.96,vUv.y));
      float light = 0.075 + rim*0.59 + vein*(0.14+0.38*pulse) + 0.62*exp(-vUv.y*39.0);
      vec3 hue = mix(silk,pearl,0.5+0.5*cos(vUv.y*6.2 + rim*3.0 - pulse));
      gl_FragColor = vec4(hue + rim*0.32, min(light,1.0));
    `),w=r("varying float wave;",u+`
      float id = float(gl_InstanceID % 12), a = id*0.523599, d = 1.0-uv.y;
      float lag = beat - d*5.2, reach = 2.45 + 0.65*cos(id*2.7 + seed);
      vec2 ring = vec2(sin(a),cos(a)) * (0.89 - 0.20*squeeze) * (1.0-0.64*d);
      vec2 sway = d * (0.47*vec2(sin(lag),cos(lag)) + 0.22*vec2(cos(2.0*lag+a),sin(lag-a)));
      vec3 p = vec3(ring.x+sway.x, 0.09-d*reach, ring.y+sway.y);
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p + drift,1.0);
      wave = 0.5+0.5*cos(2.2*lag+a);
      float width = instanceMatrix[0].x * (0.082-0.059*d+0.027*wave+0.047*exp(-uv.y*42.0));
      view.x += position.x * max(width, -view.z * (0.0045-0.0015*d));
      gl_Position = projectionMatrix * view;
    `,y+`
      float tip = exp(-vUv.y*52.0), thread = 1.0-smoothstep(0.03,0.5,abs(vUv.x-0.5));
      gl_FragColor = vec4(mix(silk,pearl,wave)+tip, thread*(0.22+0.22*wave+0.55*tip));
    `),E=[[.81,0],[.93,.06],[1,.2],[.98,.34],[.9,.51],[.76,.66],[.54,.77],[.28,.84],[0,.86]],A=[[-13.9,10.5,29,1.65],[11.3,6.5,27.7,1.03],[-10,8.4,22,1.68],[12.9,11,21.4,1.59],[-14,7.3,11.7,.95],[9.4,10.8,11.9,1.67],[-14.4,4.2,4.7,.83],[14,4.8,5.9,1.1],[-9.5,9.6,-.8,1.26],[10.2,4.9,-.7,1.08],[-11.3,10.5,-9.1,1.6],[9.3,7.3,-11.6,1.59],[-12.2,6.1,-18.3,1.35],[15.3,10.9,-17.8,1.3],[-9.5,9.4,-24.6,1.88],[14,6,-27.9,1.23],[-9,5.1,-34.8,1.12],[10.3,6.8,-33,1.72]],S=l(new fs(E.map(([C,z])=>new et(C,z)),72),T,A.length),M=l(new J(1,1,1,32),w,A.length*12),F=new Ge;A.forEach(([C,z,L,q],ae)=>{F.makeScale(q,q,q).setPosition(C,z,L),S.setMatrixAt(ae,F);for(let Q=0;Q<12;Q++)M.setMatrixAt(ae*12+Q,F)})}function b(){t.position.set(0,14.5,-28),t.rotation.x=.29;const u=r("",`
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
    `,`
      float r = length(vUv-0.5)*2.0;
      gl_FragColor = vec4(0.002,0.001,0.008,1.0-smoothstep(0.36,1.0,r));
    `);u.blending=xi;const y=new se(new $t(12.4,128),u);y.renderOrder=-1,t.add(y);const T=r("varying float layer;",`
      layer = float(gl_InstanceID);
      float a = uv.x * 6.2831853, d = uv.y;
      float r = 4.12 + d*(8.3-2.8*layer);
      float z = 0.04 + d*(1.9-3.1*layer) + d*0.45*sin(a*3.0+d*8.0-uTime*0.38);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(r*cos(a),r*sin(a),z,1.0);
    `,`
      float a = vUv.x*6.2831853, d = vUv.y, t = uTime*(0.32-0.47*layer);
      float flow = 3.0*a + 12.0*log(1.0+4.0*d) - t + 0.7*sin(a*5.0-t+d*9.0);
      float folds = d + d*0.074*sin(flow) + 0.008*sin(a*6.0+t);
      float arc = abs(folds-0.047), rim = exp(-arc*165.0) + 0.31*exp(-arc*24.0);
      float ripple = exp(-32.0*abs(folds-0.22)) + 0.63*exp(-78.0*abs(folds-0.47));
      float silk = 0.5+0.5*cos(flow+0.45*sin(2.0*flow+t));
      float hair = 0.5+0.5*cos(172.0*folds + 1.5*sin(3.0*flow));
      float light = 1.56*rim + (0.045+0.25*silk*silk)*(0.35+hair+1.46*ripple);
      float glint = 0.5+0.5*cos(flow+2.0*folds);
      vec3 gold = mix(vec3(0.65,0.16,0.93),vec3(1.74,0.88,0.24),glint);
      vec3 ice = mix(vec3(0.08,0.26,1.24),vec3(0.88,1.24,1.55),glint);
      vec3 hue = mix(ice,gold,smoothstep(0.28,0.9,uWarmth)) + rim*0.36;
      gl_FragColor = vec4(hue*light,smoothstep(0.0,0.032,d)*(1.0-smoothstep(0.34,1.0,d)));
    `);l(new J(1,1,144,24),T,2);const w=r("varying float hue;",`
      float r = max(position.x, 0.001), a = position.y + uTime*2.6/r;
      hue = position.z;
      vec4 view = modelViewMatrix * vec4(r*cos(a),r*sin(a),0.5+1.1*sin(3.0*a+hue*12.0),1.0);
      gl_Position = projectionMatrix * view;
      gl_PointSize = clamp((95.0+144.0*hue)/max(1.0,-view.z),2.0,9.0);
    `,`
      vec2 q = gl_PointCoord-0.5;
      vec3 prism = 1.0+0.66*cos(hue*6.28+vec3(0.0,2.1,4.2));
      gl_FragColor = vec4(prism*1.6,exp(-dot(q,q)*32.0));
    `),E=Bt(1537),A=new Ue;A.setFromPoints(Array.from({length:420},()=>new ce(4.8+6*E()**2,E()*6.283,E()))),t.add(new qe(A,w)),o=S=>t.scale.setScalar(1+.024*Math.sin(S*.55))}return{root:n,setMode(u){e!==u&&(a(),e=u,u!=="none"&&(n.add(t),u==="inverted_rain"?h(!0):u==="starlight_spores"?h(!1):u==="eclipse_shards"?m():u==="aurora_ribbons"?p():u==="celestial_rings"?c():u==="ember_lanterns"?v():u==="memory_frames"?g():u==="biolum_jellyfish"?f():u==="portal_vortex"&&b()))},getMode:()=>e,setWarmth(u){i.value=He.clamp(u,0,1)},update(u,y,T){e!=="none"&&(T||(s.value=u),o?.(s.value,y))},dispose(){e="none",a()}}}const fo=`
// Domain-warped 3D world-space organic porcelain crack distance (real jagged kintsugi, not straight hexagons).
float kintsugiSeam(vec3 wp) {
  vec3 p = wp * 0.36;
  vec2 q = p.xz + p.y * vec2(0.67, -0.54);
  // Organic fracture warp so cell edges wiggle like cracked ceramic glaze
  q += 0.34 * curl(q * 1.45 + vec2(1.7, -2.3)) + 0.12 * curl(q * 4.1);
  vec2 g = floor(q), f = fract(q);
  float d1 = 8.0, d2 = 8.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 cell = vec2(float(x), float(y));
      vec2 jitter = vec2(hash21(g + cell + 11.3), hash21(g + cell + 47.9));
      jitter = 0.14 + 0.72 * jitter;
      float d = length(cell + jitter - f);
      if (d < d1) { d2 = d1; d1 = d; }
      else if (d < d2) { d2 = d; }
    }
  }
  return d2 - d1;
}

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

// 8 (Key 7): Kintsugi Cyanotype — Herschel Prussian-blue solarized photogram + fine molten gold fractures.
vec3 cyanotype(vec3 src, Surface s, vec3 halo) {
  float y = luma(src);
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  // Sabattier solarization: velvet midnight Prussian-blue shadows folding into luminous silver-cobalt highlights
  float tone = y / (0.36 + y);
  float solar = 1.0 - abs(tone * 1.62 - 0.86);
  vec3 abyssBlue = vec3(0.018, 0.052, 0.185);
  vec3 prussian = vec3(0.055, 0.22, 0.52);
  vec3 cobaltGlow = vec3(0.28, 0.62, 0.92);
  vec3 pearlHigh = mix(vec3(0.84, 0.93, 1.0), vec3(1.0, 0.90, 0.72), uWarmth * 0.62);

  vec3 paper = mix(abyssBlue, prussian, smoothstep(0.04, 0.36, tone));
  paper = mix(paper, cobaltGlow, smoothstep(0.32, 0.68, tone));
  paper = mix(paper, pearlHigh, smoothstep(0.50, 0.96, solar) * (0.42 + 0.58 * tone));
  float tooth = 0.93 + 0.14 * vnoise(vUv * uResolution * 0.36 + s.field * 1.8);
  vec3 base = mix(paper * tooth, src * vec3(0.62, 0.80, 1.15), 0.22 * smoothstep(0.42, 1.6, y));

  // Fine organic gold-leaf kintsugi fractures strictly on solid architecture (never across empty sky or eclipse!)
  float isWater = (abs(s.worldPos.y) < 0.04) ? 1.0 : 0.0;
  float archMask = s.solid * (1.0 - 0.68 * isWater) * (1.0 - smoothstep(24.0, 52.0, s.viewDist));
  float seamDist = kintsugiSeam(s.worldPos);
  float branchDist = kintsugiSeam(s.worldPos * 2.15 + vec3(4.3, -2.1, 7.9));
  float pulse = 0.80 + 0.20 * sin(s.viewDist * 0.32 - uTime * 0.85 + s.vapor * 4.2);

  // Hairline molten gold core + delicate branch vein + warm gold-leaf lacquer bleed
  float crackCore = (1.0 - smoothstep(0.004, 0.022, seamDist)) * archMask;
  float fineVein = (1.0 - smoothstep(0.003, 0.015, branchDist)) * archMask * 0.42 * smoothstep(0.0, 0.22, 0.22 - seamDist);
  float crackHalo = (1.0 - smoothstep(0.01, 0.075, seamDist)) * archMask * 0.26;
  float rimGold = smoothstep(0.14, 0.72, s.rim) * archMask * 0.36;

  vec3 goldLeaf = mix(vec3(1.55, 1.02, 0.30), vec3(0.76, 0.95, 1.22), cold);
  vec3 emberGlow = mix(vec3(0.95, 0.44, 0.10), vec3(0.25, 0.66, 1.02), cold);
  vec3 col = base + goldLeaf * (crackCore * 1.18 + fineVein + rimGold) * pulse;
  col += emberGlow * (crackHalo + luma(halo) * 0.18);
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

// 12 (Key = / 11): Stained-Glass Caustics — 3D leaded cathedral glass facets + dancing underwater prismatic caustic webs.
vec3 stainedGlass(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float isWater = (abs(s.worldPos.y) < 0.04) ? 1.0 : 0.0;
  float archMask = s.solid * (1.0 - 0.82 * isWater) * (1.0 - smoothstep(28.0, 58.0, s.viewDist));

  // 3D world-space stained-glass pane tessellation (deterministic jewel hue per pane + bronze lead came)
  vec3 gp = s.worldPos * 0.52;
  vec2 q = gp.xz + gp.y * vec2(0.72, 0.58);
  vec2 g = floor(q), f = fract(q);
  float d1 = 8.0, d2 = 8.0;
  vec2 bestId = g;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 cell = vec2(float(x), float(y));
      vec2 jitter = 0.16 + 0.68 * vec2(hash21(g + cell + 5.7), hash21(g + cell + 23.1));
      float d = length(cell + jitter - f);
      if (d < d1) { d2 = d1; d1 = d; bestId = g + cell; }
      else if (d < d2) { d2 = d; }
    }
  }
  float paneHue = hash21(bestId * 1.73 + 3.1);
  vec3 jewel = mix(
    mix(vec3(1.18, 0.64, 0.22), vec3(0.24, 0.66, 1.18), step(0.35, paneHue)),
    mix(vec3(0.20, 0.94, 0.72), vec3(0.96, 0.34, 0.78), step(0.74, paneHue)),
    step(0.55, paneHue)
  );
  jewel = mix(jewel, vec3(0.45, 0.78, 1.16), cold * 0.52);

  float leadCame = (1.0 - smoothstep(0.015, 0.048, d2 - d1)) * archMask;
  float y = luma(src);
  vec3 backlit = mix(src, src * (0.48 + 0.95 * jewel) + jewel * (0.07 + 0.18 * smoothstep(0.15, 0.9, y)), archMask * 0.68);
  float leadDensity = mix(0.68, 0.27, smoothstep(22.0, 40.0, s.viewDist));
  backlit *= 1.0 - leadCame * leadDensity;

  // Double-octave animated underwater caustic light webs climbing every column, mirror & floor
  vec2 cUv = s.worldPos.xz * 0.42 + s.worldPos.y * vec2(0.28, -0.34);
  vec2 w1 = curl(cUv + vec2(uTime * 0.14, -uTime * 0.10));
  vec2 w2 = curl(cUv * 1.65 - w1 * 0.85 + vec2(-uTime * 0.11, uTime * 0.16));
  float a = 12.0 * sin((cUv.x + w1.x * 0.8) * 3.2) * cos((cUv.y + w1.y * 0.8) * 3.2);
  float b = 10.0 * (sin((cUv.x * 1.4 - w2.y * 0.9) * 2.8) + cos((cUv.y * 1.4 + w2.x * 0.9) * 2.8));
  float ridgeA = exp(-abs(a)), ridgeB = exp(-abs(b));
  float heightFade = exp(-max(0.0, s.worldPos.y) * 0.16) * s.solid * (1.0 - smoothstep(26.0, 56.0, s.viewDist));
  float caustic = (ridgeA * 0.62 + ridgeB * 0.48) * heightFade;

  vec3 causticCol = mix(vec3(1.22, 0.90, 0.48), vec3(0.52, 0.96, 1.18), cold * 0.7 + 0.3 * sin(uTime * 0.4 + s.vapor * 3.0));
  vec3 col = backlit + causticCol * caustic * (0.46 + 0.34 * isWater);
  // Signed slopes split the light on either shoulder, leaving the golden crest intact.
  float split = 0.62 * a * ridgeA * ridgeA + 0.48 * b * ridgeB * ridgeB;
  vec3 fringe = mix(vec3(0.09, 0.87, 1.12), vec3(1.16, 0.22, 0.39), smoothstep(-0.06, 0.06, split));
  col += fringe * abs(split) * heightFade * (0.52 + 0.16 * sin(s.vapor * 6.0 + uTime * 0.73));
  col += nacre(paneHue + uTime * 0.06) * smoothstep(0.16, 0.95, luma(halo)) * 0.32;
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
`,go=`
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,$i=`
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,qi=`
${$i}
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
`,yo=`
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
${qi}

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
`,Ui=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,bo=`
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

${qi}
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

// 0 Filmic Clean and 1 Nocturne Halation
vec3 filmic(vec3 src, bool night) {
  vec2 shift = (vUv - 0.5) * periphery * px * (night ? 3.2 : 1.6);
  vec3 col = vec3(scene(vUv + shift).r, src.g, scene(vUv - shift).b);
  if (!night) return col;
  float streak = 0.0;
  for (int i = 1; i <= 8; i++) {
    float x = float(i) / 8.0;
    vec2 d = vec2(x * x * 0.062, 0.0);
    streak += (max(luma(scene(vUv + d)) - 0.64, 0.0) + max(luma(scene(vUv - d)) - 0.64, 0.0)) * (1.1 - x);
  }
  float shade = 1.0 - smoothstep(0.03, 0.69, luma(src));
  float mist = smoothstep(4.0, 36.0, depthAt(vUv));
  col *= mix(vec3(1), vec3(0.57, 0.73, 1.08) + mist * vec3(0.05, 0.13, 0.21), shade);
  return col + streak * vec3(0.033, 0.016, 0.007);
}

// 2 Oneiric Mikoshi. A gold tide crosses solid surfaces through a nearer violet veil.
vec3 mikoshi(vec3 src, Surface s, vec3 soft) {
  float cloud = fbm(s.field * 0.145 + vec2(0.0, uTime * 0.041));
  float wave = dot(s.worldPos, vec3(0.19, 0.43, -0.34)) + 5.6 * cloud - 0.83 * uTime;
  float crest = smoothstep(-0.45, 1.0, cos(wave)) * (1.0 - smoothstep(29.0, 53.0, s.viewDist));
  // Integrate a sinusoidal density along the visible part of the near veil.
  vec3 axis = vec3(0.16, 0.48, 0.09);
  float span = 0.5 * dot(s.front - uCameraPos, axis);
  float phase = dot(uCameraPos, axis) + span + 8.5 * s.vapor + 0.47 * uTime;
  float swell = smoothstep(-0.12, 0.98, sin(phase) * (abs(span) < 0.001 ? 1.0 : sin(span) / span));
  float mist = smoothstep(9.0, 37.0, s.viewDist + 9.0 * (cloud - 0.5));
  vec3 fogged = mix(src, soft, mist * (0.32 + 0.41 * s.solid));
  float y = luma(fogged), light = smoothstep(0.09, 0.75, y);
  vec3 violet = vec3(0.38, 0.15, 0.93), gold = mix(vec3(0.95, 0.69, 0.87), vec3(1.0, 0.55, 0.22), uWarmth);
  vec3 col = mix(y * vec3(0.46, 0.23, 0.85), fogged * vec3(1.21, 0.76, 0.86), 0.48 + 0.52 * light);
  col *= 1.0 - mist * (0.57 - 0.43 * light);
  col += gold * light * 0.22 + violet * (0.015 + 0.18 * cloud * cloud) * mist;
  col += mix(violet, gold, smoothstep(0.37, 0.89, cloud)) * swell * swell * smoothstep(1.0, 15.0, s.viewDist) * 0.15;
  float tide = (0.034 + 0.20 * cloud * cloud + 0.23 * y) * crest * (0.45 + 0.55 * s.solid);
  return col + mix(violet, gold, crest) * (tide + s.rim * (0.024 + 0.13 * swell));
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

// 4 Opaline Mirage. Refract the view through curved glass, then catch the light
// in a film whose thickness follows the surface, even as the camera moves.
vec3 opaline(Surface s, vec3 halo) {
  vec3 n = cross(dFdx(s.worldPos), dFdy(s.worldPos));
  vec3 ray = (s.worldPos - uCameraPos) / max(s.viewDist, 1e-5);
  float invLength = inversesqrt(max(dot(n, n), 1e-24));
  float grazing = 1.0 - clamp(abs(dot(ray, n)) * invLength, 0.0, 1.0);
  float fresnel = grazing * grazing * s.solid * (1.0 - smoothstep(0.04, 0.55, s.rim));
  float farField = smoothstep(2.0, 23.0, s.viewDist);
  vec2 lens = (ray.xy + ray.z * vec2(-0.54, 0.27)) * 3.7 + vec2(0.046, -0.07) * uTime;
  vec2 flow = curl(lens + s.vapor) + 0.68 * sin(lens.yx * 3.1 + 4.0 * s.vapor);
  vec2 bend = flow * (0.5 + 4.5 * farField + 1.4 * periphery) * strength;
  vec2 uv = vUv + px * bend;
  vec2 bow = px * vec2(-bend.y, bend.x) * 0.28;
  vec3 glass = scene(uv + bow) * vec3(0.68, 0.18, 0.06) + scene(uv) * vec3(0.26, 0.64, 0.26)
             + scene(uv - bow) * vec3(0.06, 0.18, 0.68);
  // Only the reflector sits at sea level. Follow its actual wave crests under the curved glass.
  if (abs(s.worldPos.y) < 0.015 && n.y * invLength > 0.85) {
    vec3 wave = waterWaves(s.worldPos.xz, uTime * 0.34);
    float crest = smoothstep(0.54, 0.89, dot(wave.yz, vec2(0.68, 0.32))) * (1.0 - 0.94 * farField);
    float glint = smoothstep(0.012, 0.22, luma(glass)) + 0.42 * luma(halo);
    vec3 film = nacre(wave.x + 0.68 * wave.y + 0.37 * wave.z) * vec3(1.13, 1.31, 1.28);
    vec3 pearl = mix(vec3(0.84, 0.95, 1.0), film * film, 0.63);
    return glass + vec3(0.10, 0.14, 0.16) * glint + pearl * crest * (0.075 + 0.56 * glint) * (0.36 + fresnel);
  }
  float ripple = fbm(s.field * vec2(0.28, 0.51) + uTime * vec2(-0.036, 0.08));
  float phase = s.vapor * 1.23 + ripple * (0.13 + 0.52 * s.solid) + 1.17 * fresnel + uTime * 0.047;
  vec3 film = nacre(phase) * vec3(1.19, 1.31, 1.24);
  vec3 pearl = film * film * mix(vec3(1), film, 0.48);
  float caustic = smoothstep(-0.24, 1.0, cos(10.0 * ripple + 5.0 * s.vapor - uTime * 0.27));
  float light = smoothstep(0.024, 0.44, luma(glass));
  float sheen = (0.025 + 0.09 * ripple + 0.14 * caustic * caustic) * fresnel + 0.042 * s.rim;
  sheen += (0.006 + 0.14 * light) * (0.42 + 0.93 * caustic) * farField + 0.36 * luma(halo);
  return glass * mix(vec3(1), pearl, 0.22 + 0.49 * farField) + pearl * sheen;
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
${fo}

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
  float radius = mode == 1 || mode == 4 ? 0.019 : (mode == 2 ? 0.0065 : 0.012);
  vec3 halo = bloom(radius * uResolution.y, soft);
  float hold = 0.0;
  Surface s;
  bool hasSurface = false;
  if (mode < 2) {
    col = filmic(src, mode == 1);
  } else {
    s = surface(mode);
    hasSurface = true;
    worldPos = s.worldPos;
    strength *= 1.0 - 0.28 * uApproach * (1.0 - periphery) * (1.0 - smoothstep(2.0, 6.0, s.viewDist));
    if (mode == 2) { col = mikoshi(src, s, soft); hold = 0.83; }
    else if (mode == 3) { col = impasto(src, s); hold = 0.72; }
    else if (mode == 4) { col = opaline(s, halo); hold = 0.77; }
    else if (mode == 5) { col = palimpsest(src, s, halo); hold = 0.84; }
    else if (mode == 6) { col = phosphene(src, s); hold = 0.76; }
    else if (mode == 7) { col = shimmer(src, s, halo); hold = 0.82; }
    else if (mode == 8) { col = cyanotype(src, s, halo); hold = 0.74; }
    else if (mode == 9) { col = stargate(src, s, halo); hold = 0.89; }
    else if (mode == 10) { col = solarium(src, s, halo); hold = 0.80; }
    else if (mode == 11) { col = sumie(src, s, halo); hold = 0.76; }
    else if (mode == 12) { col = stainedGlass(src, s, halo); hold = 0.78; }
    else { col = aerochrome(src, s, halo); hold = 0.82; }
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
`,wo=Ui,xo=`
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
${$i}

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
`,Ht={filmic_clean:0,nocturne_halation:1,oneiric_mikoshi:2,impasto_reverie:3,opaline_mirage:4,lucid_palimpsest:5,velvet_phosphene:6,shimmer_refraction:7,kintsugi_cyanotype:8,abyssal_stargate:9,melting_solarium:10,bioluminescent_sumie:11,stained_glass_caustics:12,aerochrome_kirlian:13},ko={eclipse_ruins:0,drowned_cathedral:1,liminal_nocturne:2,last_meridian:3,twilight_mist:4,astral_glass:5,observatory_garden:6,hourglass_vault:7,prism_labyrinth:8,archive_nebula:9};function ge(n,e,t){return Math.max(e,Math.min(t,n))}class So{container;callbacks;renderer;scene=new Nt;camera=new Os(58,16/9,.08,360);sun=new Et(16760694,3.2);hemi=new bi(16047553,3877930,.72);fog=new ki(1774872,.022);water;waterMat;supportsHalfFloat;sceneTarget;fbTargets;leftTarget=null;leftFilterId="raw";fbReadIdx=0;feedbackPrimed=!1;lastW=0;lastH=0;lastDpr=0;glideAngle=0;postScene=new Nt;postCam=new ya(-1,1,1,-1,0,1);postMat;postGeo=new J(2,2);blitScene=new Nt;blitMat;rig=null;atmosphereFx;currentLayout="open_hub";filterId="oneiric_mikoshi";intensity01=.82;splitX=0;blendModeOn=!1;prismFold=0;loupeOn=!1;loupeRadius=.285;loupeTarget=new et(.5,.5);loupeSmooth=new et(.5,.5);timeScale=1;worldTime=0;chromaDriftOn=!1;hueShiftDeg=0;warmth01=.9;mirrorPruned=!1;reducedMotion=!1;autoGlide=!1;touchWalkForward=!1;glideDir=-1;pulseAge=-1;pulseOrigin=new ce;pulseCold=0;dreamWarpOn=!1;dreamWarpAmt=0;camRigMode="eye";curCamExtraY=0;curCamPitchBias=0;posX=0;posZ=0;yaw=0;pitch=.04;prevPosX=0;prevPosZ=0;prevYaw=0;prevPitch=0;motionEnergy=0;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;dragMovedPx=0;raycaster=new ba;waterPlane=new wi(new ce(0,1,0),0);echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=e=>this.handleKeyDown(e);onKeyUpBound=e=>this.handleKeyUp(e);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=e=>{const t=this.dragging;this.dragging=!1,t&&this.active&&this.dragMovedPx<6&&this.triggerClickRipple(e)};onWheelBound=e=>{!this.active||!this.loupeOn||(e.preventDefault(),this.loupeRadius=ge(this.loupeRadius-Math.sign(e.deltaY)*.022,.16,.42),this.blitMat.uniforms.uLoupeRadius.value=this.loupeRadius)};constructor(e,t={}){this.container=e,this.callbacks=t,this.renderer=new gi({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=yi,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi);const s=this.renderer.getContext();this.supportsHalfFloat=!!(s.getExtension("EXT_color_buffer_half_float")||s.getExtension("EXT_color_buffer_float"));const i=this.supportsHalfFloat?As:Ms;this.water=new bs(new J(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uDreamSheen:{value:.7},uWaterTint:{value:new Te(.44,.56,.66)},uWaterGlow:{value:new Te(.014,.024,.036)},uFogColor:{value:new Te(1774872)},uFogDensity:{value:.022},uPulseOrigin:{value:new ce},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0}},vertexShader:go,fragmentShader:yo}}),this.supportsHalfFloat||(this.water.getRenderTarget().texture.type=Ms),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water),this.atmosphereFx=vo(),this.scene.add(this.atmosphereFx.root);const o=new wa(1280,720);o.type=xa,o.format=ka,o.minFilter=ai,o.magFilter=ai,this.sceneTarget=new ts(1280,720,{type:i,samples:0,minFilter:Tt,magFilter:Tt,depthTexture:o});const a=()=>new ts(1280,720,{type:i,samples:0,minFilter:Tt,magFilter:Tt,depthBuffer:!1,stencilBuffer:!1});this.fbTargets=[a(),a()],this.postMat=new we({uniforms:{uFrame:{value:this.sceneTarget.texture},uDepth:{value:this.sceneTarget.depthTexture},uPrevFrame:{value:this.fbTargets[0].texture},uTime:{value:0},uFilterMode:{value:Ht[this.filterId]},uIntensity:{value:this.intensity01},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uMotion:{value:0},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProjection:{value:new Ge},uCameraWorld:{value:new Ge},uCameraPos:{value:new ce},uResolution:{value:new et(1280,720)},uPulseOrigin:{value:new ce},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0},uDreamWarp:{value:0}},vertexShader:Ui,fragmentShader:bo,depthTest:!1,depthWrite:!1}),this.postScene.add(new se(this.postGeo,this.postMat)),this.blitMat=new we({uniforms:{uFiltered:{value:this.fbTargets[1].texture},uRawScene:{value:this.sceneTarget.texture},uTime:{value:0},uSplitX:{value:this.splitX},uBlendMode:{value:0},uLoupeOn:{value:0},uLoupeCenter:{value:new et(.5,.5)},uLoupeRadius:{value:.285},uPrismFold:{value:0},uHueShift:{value:0},uAudioPulse:{value:0},uGrainAmt:{value:.028},uApproach:{value:0},uResolution:{value:new et(1280,720)}},vertexShader:wo,fragmentShader:xo,depthTest:!1,depthWrite:!1}),this.blitScene.add(new se(this.postGeo,this.blitMat)),this.bindEvents(),this.resize()}resetFeedbackBuffers(){this.feedbackPrimed=!1;const e=this.renderer.getRenderTarget(),t=new Te;this.renderer.getClearColor(t);const s=this.renderer.getClearAlpha();this.renderer.setClearColor(0,1);for(const i of this.fbTargets)this.renderer.setRenderTarget(i),this.renderer.clear(!0,!1,!1);this.renderer.setRenderTarget(e),this.renderer.setClearColor(t,s)}loadScene(e,t,s=!1){const i=this.rig!==null&&this.currentLayout===e,o=this.posX,a=this.posZ,r=this.yaw,l=this.pitch;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=e;const d=uo(e,t);this.rig=d,this.scene.add(d.root);const h=d.fogConfig;this.fog.color.setHex(h.color),this.fog.density=h.density,this.scene.background=new Te(h.background),this.sun.color.setHex(h.sunColor),this.sun.intensity=h.sunIntensity,this.sun.position.set(h.sunPosition[0],h.sunPosition[1],h.sunPosition[2]),this.hemi.color.setHex(h.hemiSky),this.hemi.groundColor.setHex(h.hemiGround),this.hemi.intensity=h.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(h.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(h.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(h.color),this.waterMat.uniforms.uFogDensity.value=h.density,this.waterMat.uniforms.uRain.value=t==="liminal_nocturne"?1:t==="twilight_mist"?.35:t==="observatory_garden"?.24:0,this.postMat.uniforms.uBiomeMood.value=ko[t],d.setWarmth(this.warmth01),this.syncWaterFogFromRig(),d.setMirrorPruned(this.mirrorPruned),this.echoCooldowns.clear(),s&&i?(this.posX=o,this.posZ=a,this.yaw=r,this.pitch=l):this.resetPosition(),this.resetFeedbackBuffers()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const e=this.rig?.landmarks.find(t=>t.id==="spawn")??this.rig?.landmarks[0];e?this.teleportToPoint(e):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.resetFeedbackBuffers()}teleportTo(e){const t=this.rig?.landmarks.find(s=>s.id===e);t&&(this.teleportToPoint(t),this.resetFeedbackBuffers())}getPose(){return{x:this.posX,z:this.posZ,yaw:this.yaw,pitch:this.pitch}}setPose(e,t,s,i,o=!1){const a=this.clampWalkPosition(e,t);this.stride+=Math.hypot(a.x-this.posX,a.z-this.posZ),this.posX=a.x,this.posZ=a.z,this.yaw=s,this.pitch=ge(i,-.95,1.05),o&&(this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.resetFeedbackBuffers())}teleportToPoint(e){this.posX=e.position.x,this.posZ=e.position.z;const t=e.lookAt.x-e.position.x,s=e.lookAt.z-e.position.z;this.yaw=Math.atan2(-t,-s);const i=Math.max(.5,Math.hypot(t,s)),o=e.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=ge(Math.atan2(o,i),-.45,.45)}setFilter(e){this.filterId=e;const t=Ht[e];this.postMat.uniforms.uFilterMode.value=t;const s=t>=2;this.waterMat.uniforms.uDreamSheen.value=s?this.intensity01:0,this.blitMat.uniforms.uGrainAmt.value=t===3?.022:t===6?.026:.03,this.resetFeedbackBuffers()}setIntensity(e){this.intensity01=ge(e,0,1),this.postMat.uniforms.uIntensity.value=this.intensity01;const t=Ht[this.filterId]>=2;this.waterMat.uniforms.uDreamSheen.value=t?this.intensity01:0}setSplitCompare(e,t=!1){this.splitX=ge(e,0,1),this.blendModeOn=t,this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=t?1:0}setAtmosphereFx(e){this.atmosphereFx.setMode(e)}getAtmosphereFx(){return this.atmosphereFx.getMode()}setPrismFold(e){this.prismFold=e,this.blitMat.uniforms.uPrismFold.value=e}getPrismFold(){return this.prismFold}setChromaDrift(e){this.chromaDriftOn=e,e||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}isChromaDrift(){return this.chromaDriftOn}setHueShift(e){this.hueShiftDeg=(e%360+360)%360,this.chromaDriftOn||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}getHueShift(){return this.hueShiftDeg}setSplitLeftFilter(e){if(this.leftFilterId=e,e!=="raw"&&!this.leftTarget){const t=this.supportsHalfFloat?As:Ms;this.leftTarget=new ts(this.sceneTarget.width,this.sceneTarget.height,{type:t,samples:0,minFilter:Tt,magFilter:Tt,depthBuffer:!1,stencilBuffer:!1})}}syncWaterFogFromRig(){if(!this.rig)return;const e=this.rig.fogConfig;this.waterMat.uniforms.uFogColor.value.setHex(e.color),this.waterMat.uniforms.uFogDensity.value=e.density}setWarmth(e){this.warmth01=ge(e/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.atmosphereFx.setWarmth(this.warmth01),this.rig?.setWarmth(this.warmth01),this.syncWaterFogFromRig()}setMirrorPruned(e){this.mirrorPruned=e,this.rig?.setMirrorPruned(e)}setAutoGlide(e){this.autoGlide=e,e&&(this.glideAngle=Math.atan2(this.posX,this.posZ))}isAutoGlide(){return this.autoGlide}setTouchWalk(e){this.touchWalkForward=e}setDreamWarp(e){this.dreamWarpOn=e}isDreamWarp(){return this.dreamWarpOn}setCameraRigMode(e){this.camRigMode=e}getCameraRigMode(){return this.camRigMode}setLoupeMode(e){this.loupeOn=e,this.blitMat.uniforms.uLoupeOn.value=e?1:0}isLoupeMode(){return this.loupeOn}setLoupeCenter(e,t){this.loupeTarget.set(ge(e,.08,.92),ge(t,.12,.88)),this.loupeSmooth.copy(this.loupeTarget),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)}setTimeScale(e){this.timeScale=ge(e,0,3)}getTimeScale(){return this.timeScale}triggerMemoryPulse(e,t=!1){this.pulseAge=0,this.pulseCold=t?1:0,e?this.pulseOrigin.set(e.x,e.y,e.z):(this.pulseOrigin.copy(this.camera.position),this.pulseOrigin.y=Math.max(1.2,this.pulseOrigin.y)),this.waterMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.postMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.waterMat.uniforms.uPulseCold.value=this.pulseCold,this.postMat.uniforms.uPulseCold.value=this.pulseCold}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.resetFeedbackBuffers(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.keys.clear(),this.dragging=!1))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),i=Math.min(window.devicePixelRatio||1,1.5);if(t===this.lastW&&s===this.lastH&&i===this.lastDpr)return;this.lastW=t,this.lastH=s,this.lastDpr=i,this.renderer.setSize(t,s,!1),this.renderer.setPixelRatio(i),this.camera.aspect=t/s,this.camera.updateProjectionMatrix();const o=t*i,a=s*i,r=Math.min(1,1680/Math.max(1,o),980/Math.max(1,a)),l=Math.max(1,Math.round(o*r)),d=Math.max(1,Math.round(a*r));this.sceneTarget.setSize(l,d),this.fbTargets[0].setSize(l,d),this.fbTargets[1].setSize(l,d),this.leftTarget?.setSize(l,d),this.postMat.uniforms.uResolution.value.set(l,d),this.blitMat.uniforms.uResolution.value.set(l,d),this.resetFeedbackBuffers()}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointerdown",this.onPointerDownBound),e.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.dragMovedPx=0,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active)return;if(this.loupeOn){const i=this.renderer.domElement.getBoundingClientRect();i.width>1&&i.height>1&&this.loupeTarget.set(ge((e.clientX-i.left)/i.width,.08,.92),ge(1-(e.clientY-i.top)/i.height,.12,.88))}if(!this.dragging)return;const t=e.clientX-this.dragLastX,s=e.clientY-this.dragLastY;this.dragMovedPx+=Math.hypot(t,s),this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.yaw-=t*.0042,this.pitch=ge(this.pitch-s*.0032,-.95,1.05)}triggerClickRipple(e){const t=this.renderer.domElement.getBoundingClientRect();if(t.width<1||t.height<1)return;const s=new et((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1);this.raycaster.setFromCamera(s,this.camera);const i=new ce;let o;if(this.raycaster.ray.intersectPlane(this.waterPlane,i)){const r=i.clone().sub(this.camera.position);r.length()>26&&(r.setLength(26),i.copy(this.camera.position).add(r),i.y=.2),o={x:i.x,y:.4,z:i.z}}const a=this.warmth01<.45;this.triggerMemoryPulse(o,a),this.callbacks.onWaterPulse?.(a)}handleKeyDown(e){if(!this.active||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const t=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(t)&&this.keys.add(t)}handleKeyUp(e){this.keys.delete(e.key.toLowerCase())}stepWalker(e){const t=(...m)=>m.some(p=>this.keys.has(p))?1:0,s=t("arrowleft")-t("arrowright");this.yaw+=s*e*1.48;const i=t("w","arrowup")-t("s","arrowdown")+(this.touchWalkForward?1:0),o=t("d")-t("a");if(i===0&&o===0){this.autoGlide&&!this.reducedMotion&&this.stepAutoGlide(e);return}const a=Math.hypot(i,o),r=(t("shift")?7.6:4.2)*e/a,l=this.posX+(o*Math.cos(this.yaw)-i*Math.sin(this.yaw))*r,d=this.posZ+(-o*Math.sin(this.yaw)-i*Math.cos(this.yaw))*r,h=this.clampWalkPosition(l,d);this.stride+=Math.hypot(h.x-this.posX,h.z-this.posZ),this.posX=h.x,this.posZ=h.z}stepAutoGlide(e){const t=this.rig?.walkBounds;if(!t)return;if(t.kind==="corridor"){const d=Math.max(t.minZ+3.2,4.5),h=Math.min(t.maxZ-2,42);let m=this.posZ+this.glideDir*e*2.15;m<=d?(m=d,this.glideDir=1):m>=h&&(m=h,this.glideDir=-1);const p=t.curveFn(m);if(this.stride+=Math.hypot(p-this.posX,m-this.posZ),this.posX=p,this.posZ=m,!this.dragging){const c=ge(m+this.glideDir*7.5,0,t.maxZ),v=t.curveFn(c),g=Math.atan2(-(v-p),-(c-m))+Math.sin(this.elapsed*.42)*.18,f=Math.atan2(Math.sin(g-this.yaw),Math.cos(g-this.yaw));this.yaw+=f*(1-Math.exp(-2.2*e))}return}this.glideAngle+=e*.14;const s=Math.sin(this.glideAngle)*5.4,i=Math.cos(this.glideAngle)*5.4,o=1-Math.exp(-.85*e),a=this.posX+(s-this.posX)*o,r=this.posZ+(i-this.posZ)*o,l=this.clampWalkPosition(a,r);this.stride+=Math.hypot(l.x-this.posX,l.z-this.posZ),this.posX=l.x,this.posZ=l.z,this.dragging||(this.yaw+=e*.22)}clampWalkPosition(e,t){const s=this.rig?.walkBounds;if(!s)return{x:e,z:t};if(s.kind==="corridor"){const b=Math.max(s.minZ,1.35),u=ge(t,b,s.maxZ),y=s.curveFn(u);return{x:ge(e,y-s.halfWidth,y+s.halfWidth),z:u}}const i=Math.max(8.5,s.maxRadius-1.35),o=Math.hypot(e,t);if(o<=s.plazaRadius)return{x:e,z:t};const a=Math.abs(e)<=s.armHalfWidth&&Math.abs(t)<=i,r=Math.abs(t)<=s.armHalfWidth&&Math.abs(e)<=i;if(a||r)return{x:e,z:t};const l=e/Math.max(o,.001)*s.plazaRadius,d=t/Math.max(o,.001)*s.plazaRadius,h=Math.hypot(e-l,t-d),m=ge(e,-s.armHalfWidth,s.armHalfWidth),p=ge(t,-i,i),c=Math.hypot(e-m,t-p),v=ge(e,-i,i),g=ge(t,-s.armHalfWidth,s.armHalfWidth),f=Math.hypot(e-v,t-g);return h<=c&&h<=f?{x:l,z:d}:c<=f?{x:m,z:p}:{x:v,z:g}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const e=this.camera.position;for(const o of this.rig.echoes)if(Math.hypot(e.x-o.position.x,e.z-o.position.z)<=o.radius){const r=this.echoCooldowns.get(o.id)??-99;this.elapsed-r>9&&(this.echoCooldowns.set(o.id,this.elapsed),this.callbacks.onEchoTriggered?.(o))}let t=null,s=1/0;for(const o of this.rig.landmarks){if(o.id==="spawn"||o.id==="mirror"&&this.mirrorPruned)continue;const a=Math.hypot(e.x-o.lookAt.x,e.z-o.lookAt.z);a<s&&(s=a,t=o)}const i=t&&s<6.5?t.id:null;return i!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=i,this.callbacks.onLandmarkProximity?.(i?t:null,s)),t?ge((6.8-s)/4.2,0,1):0}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t,this.worldTime+=t*this.timeScale,this.loupeOn&&(this.loupeSmooth.lerp(this.loupeTarget,1-Math.exp(-12*t)),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)),this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(t);const s=Math.hypot(this.posX-this.prevPosX,this.posZ-this.prevPosZ),i=Math.hypot(this.yaw-this.prevYaw,this.pitch-this.prevPitch),o=ge((s*1.4+i*3.8)/Math.max(t,.016)*.14,0,1);this.motionEnergy+=(o-this.motionEnergy)*(1-Math.exp(-6*t)),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch;const a=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,r=this.dreamWarpOn&&!this.reducedMotion?1:0;this.dreamWarpAmt+=(r-this.dreamWarpAmt)*(1-Math.exp(-2.8*t)),this.postMat.uniforms.uDreamWarp.value=this.dreamWarpAmt;const l=58+(this.dreamWarpAmt>.002?Math.sin(this.elapsed*.34)*2.2*this.dreamWarpAmt:0);Math.abs(this.camera.fov-l)>.01&&(this.camera.fov=l,this.camera.updateProjectionMatrix());const d=this.dreamWarpAmt>.002?(Math.sin(this.elapsed*.28)*.026+Math.cos(this.elapsed*.47)*.011)*this.dreamWarpAmt:0,h=this.camRigMode==="aerial"?8.6:this.camRigMode==="levitate"?2.85:0,m=this.camRigMode==="aerial"?-.34:this.camRigMode==="levitate"?-.14:0,p=1-Math.exp(-2.4*t);this.curCamExtraY+=(h-this.curCamExtraY)*p,this.curCamPitchBias+=(m-this.curCamPitchBias)*p;const c=this.dreamWarpAmt*(.12+.06*Math.sin(this.elapsed*.55))+(this.curCamExtraY>.2&&!this.reducedMotion?Math.sin(this.elapsed*.62)*.24:0),v=this.reducedMotion||this.curCamExtraY>1.2?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,a+1.66+this.curCamExtraY+v+c,this.posZ),this.camera.rotation.set(ge(this.pitch+this.curCamPitchBias,-1.08,1.05),this.yaw,d,"YXZ"),this.camera.updateMatrixWorld(!0);const g=this.checkEchoesAndLandmarks(),f=this.reducedMotion||this.timeScale===0;if(this.rig?.update(this.worldTime,this.camera.position,f),this.atmosphereFx.update(this.worldTime,this.camera.position,f),this.waterMat.uniforms.uTime.value=this.worldTime,this.pulseAge>=0){this.pulseAge+=t;const E=3.2;if(this.pulseAge>=E)this.pulseAge=-1,this.waterMat.uniforms.uPulseStrength.value=0,this.postMat.uniforms.uPulseStrength.value=0;else{const A=this.pulseAge/E,S=1.2+Math.pow(A,.78)*58,M=Math.sin(Math.min(1,A/.14)*(Math.PI*.5))*Math.pow(1-A,1.35);this.waterMat.uniforms.uPulseRadius.value=S,this.waterMat.uniforms.uPulseStrength.value=M,this.postMat.uniforms.uPulseRadius.value=S,this.postMat.uniforms.uPulseStrength.value=M}}this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera);const b=this.fbTargets[this.fbReadIdx],u=this.fbTargets[1-this.fbReadIdx];this.postMat.uniforms.uPrevFrame.value=this.supportsHalfFloat&&this.feedbackPrimed?b.texture:this.sceneTarget.texture,this.postMat.uniforms.uTime.value=this.worldTime,this.postMat.uniforms.uApproach.value=g,this.postMat.uniforms.uMotion.value=this.motionEnergy,this.postMat.uniforms.uInvProjection.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uCameraWorld.value.copy(this.camera.matrixWorld),this.postMat.uniforms.uCameraPos.value.copy(this.camera.position),this.renderer.setRenderTarget(u),this.renderer.render(this.postScene,this.postCam),this.feedbackPrimed=!0,this.fbReadIdx=1-this.fbReadIdx;let y=this.sceneTarget.texture;(this.splitX>.005||this.blendModeOn||this.loupeOn)&&this.leftFilterId!=="raw"&&this.leftTarget&&(this.postMat.uniforms.uFilterMode.value=Ht[this.leftFilterId],this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,this.renderer.setRenderTarget(this.leftTarget),this.renderer.render(this.postScene,this.postCam),this.postMat.uniforms.uFilterMode.value=Ht[this.filterId],y=this.leftTarget.texture);const T=this.callbacks.getAudioEnergy?this.callbacks.getAudioEnergy():0,w=this.hueShiftDeg*Math.PI/180;this.blitMat.uniforms.uHueShift.value=this.chromaDriftOn&&!this.reducedMotion?w+this.elapsed*.165:w,this.blitMat.uniforms.uAudioPulse.value=T,this.blitMat.uniforms.uFiltered.value=u.texture,this.blitMat.uniforms.uRawScene.value=y,this.blitMat.uniforms.uTime.value=this.elapsed,this.blitMat.uniforms.uApproach.value=g,this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),e.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.scene.remove(this.atmosphereFx.root),this.atmosphereFx.dispose(),this.water.geometry.dispose(),this.waterMat.dispose(),this.water.dispose(),this.sceneTarget.depthTexture?.dispose(),this.sceneTarget.dispose(),this.fbTargets[0].dispose(),this.fbTargets[1].dispose(),this.leftTarget?.dispose(),this.leftTarget=null,this.postGeo.dispose(),this.postMat.dispose(),this.blitMat.dispose(),this.renderer.dispose(),e.remove()}}const G=Math.PI*2;class Mo{container;canvas;ctx;motes;smacsImg=new Image;kind="none";warmth01=.9;voiceLevel=0;lockProgress=.64;overseerPhaseLabel="01 · COLD START";width=1280;height=720;dpr=1;pointerX=.5;pointerY=.5;smoothPtrX=.5;smoothPtrY=.5;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerMoveBound=e=>{this.pointerX=Math.max(.08,Math.min(.92,e.clientX/Math.max(1,window.innerWidth))),this.pointerY=Math.max(.12,Math.min(.88,e.clientY/Math.max(1,window.innerHeight)))};constructor(e){this.container=e,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",this.canvas.style.pointerEvents="none",this.container.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=t,this.smacsImg.src=Qi;let s=14197;const i=()=>(s=1664525*s+1013904223>>>0,s/4294967296);this.motes=Array.from({length:84},()=>({x:i(),phase:i(),speed:.45+i()*.65,size:.7+Math.pow(i(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),window.addEventListener("pointermove",this.onPointerMoveBound),this.resize()}setKind(e){this.kind=e,this.canvas.style.display=e==="none"?"none":"block",this.setActive(e!=="none")}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setVoiceLevel(e){this.voiceLevel=Math.max(0,Math.min(1,e))}setLockProgress(e){this.lockProgress=Math.max(0,Math.min(1,e))}setOverseerPhaseLabel(e){this.overseerPhaseLabel=e.toUpperCase()}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),t=Math.max(1,this.container.clientHeight||window.innerHeight||720),s=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=t,this.dpr=s,this.canvas.width=Math.round(e*s),this.canvas.height=Math.round(t*s)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const s=this.ctx,i=this.width,o=this.height;switch(s.setTransform(this.dpr,0,0,this.dpr,0,0),s.clearRect(0,0,i,o),this.kind){case"dream_motes_warm":this.drawDreamMotes(s,i,o,!1,1);break;case"dream_motes_whisper":this.drawDreamMotes(s,i,o,!1,.45);break;case"dream_motes_halo":this.drawDreamMotes(s,i,o,!0,.62);break;case"dream_motes_psychedelic":this.drawDreamPsychedelicAura(s,i,o);break;case"overseer_zeiss_glass":this.drawOverseerZeissGlass(s,i,o);break;case"overseer_harmonic_scope":this.drawOverseerHarmonicScope(s,i,o);break;case"sibling_quantum_ribbon":this.drawSiblingQuantumRibbon(s,i,o);break;case"sky_zeiss":case"sky_solar_brass":case"sky_zeiss_brass_ticks":case"sky_zeiss_outer_ring":this.drawSkyReticle(s,i,o,this.kind);break;case"sky_microlens_jwst":this.drawSkyMicrolensJwst(s,i,o,t);break;case"instrument_zeiss":case"instrument_solar_brass":case"instrument_zeiss_brass_arc":case"instrument_cryo_frost":this.drawInstrumentPlate(s,i,o,this.kind);break}};drawDreamMotes(e,t,s,i,o){const a=this.elapsed,r=this.warmth01;if(i){const d=(.065+this.voiceLevel*.095)*(.7+.3*o),h=t*.34,m=s*.48,p=e.createRadialGradient(h,m,s*.08,h,m,s*.56);p.addColorStop(0,r>.45?`rgba(244, 186, 112, ${d.toFixed(3)})`:`rgba(136, 198, 232, ${d.toFixed(3)})`),p.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.globalCompositeOperation="screen",e.fillStyle=p,e.fillRect(0,0,t*.72,s),e.restore()}e.save(),e.globalCompositeOperation="lighter",e.fillStyle=r>.45?"#ffd089":"#a8d6f0";const l=Math.max(24,Math.floor(this.motes.length*(.45+.55*o)));for(let d=0;d<l;d++){const h=this.motes[d],m=(h.phase+a*h.speed*.052)%1,p=h.x*t*.64+Math.sin(m*7+h.phase*18)*14,c=(1-m)*s*.96,v=1-Math.max(0,(p/t-.5)/.16);e.globalAlpha=Math.sin(m*Math.PI)*.32*o*Math.max(0,v),e.fillRect(p,c,h.size,h.size)}e.strokeStyle=r>.45?"#ffe3b8":"#b8d8eb",e.lineWidth=5.5;for(const[d,h]of[[t*.25,s*.63],[t*.4,s*.66]])for(let m=0;m<14;m++){const p=(a*.19+m/14)%1,c=d-p*28+Math.sin(p*9+a*1.05+d)*p*18,v=h-p*115;e.globalAlpha=.03*o*Math.sin(p*Math.PI)*(.4+.6*r),e.beginPath(),e.ellipse(c,v,4+p*12,16,.35*Math.sin(a+p*8),0,G),e.stroke()}e.restore()}drawDreamPsychedelicAura(e,t,s){const i=this.elapsed,o=this.warmth01,a=1+this.voiceLevel*.45;this.drawDreamMotes(e,t,s,!0,.72),e.save(),e.globalCompositeOperation="screen";const r=[[t*.16+Math.sin(i*.34)*28,s*.28+Math.cos(i*.27)*22,s*.34*a,o>.45?"rgba(188, 92, 232, 0.14)":"rgba(84, 152, 245, 0.15)"],[t*.42+Math.cos(i*.29)*24,s*.72+Math.sin(i*.31)*18,s*.32*a,o>.45?"rgba(246, 158, 86, 0.14)":"rgba(92, 214, 236, 0.14)"],[t*.28+Math.sin(i*.22+1.8)*32,s*.5+Math.cos(i*.25+.9)*26,s*.38,o>.45?"rgba(92, 206, 204, 0.085)":"rgba(148, 126, 240, 0.11)"]];for(const[l,d,h,m]of r){const p=e.createRadialGradient(l,d,h*.08,l,d,h);p.addColorStop(0,m),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.fillRect(0,0,t*.66,s)}for(let l=0;l<3;l++){e.beginPath();const d=s*(.24+l*.26);for(let m=0;m<=t*.62;m+=22){const p=m/(t*.62),c=d+Math.sin(p*5.2+i*(.38+l*.11)+l*1.7)*(24+14*this.voiceLevel);m===0?e.moveTo(m,c):e.lineTo(m,c)}const h=e.createLinearGradient(0,0,t*.62,0);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(.35,o>.45?"rgba(244, 180, 122, 0.18)":"rgba(128, 212, 250, 0.18)"),h.addColorStop(.7,o>.45?"rgba(192, 114, 240, 0.14)":"rgba(148, 140, 245, 0.14)"),h.addColorStop(1,"rgba(0,0,0,0)"),e.strokeStyle=h,e.lineWidth=1.6,e.stroke()}e.restore()}drawSiblingQuantumRibbon(e,t,s){const i=this.elapsed,o=t*.305,a=s*.445,r=t*.438,l=s*.365,d=.5+.5*Math.sin(i*1.15);e.save(),e.globalCompositeOperation="screen";for(let v=0;v<2;v++){const g=Math.min(t,s)*(.085+v*.036+.008*d);e.strokeStyle=v===0?"rgba(116, 226, 192, 0.38)":"rgba(244, 188, 118, 0.22)",e.lineWidth=1.1,e.setLineDash(v===0?[6,8]:[2,6]),e.save(),e.translate(r,l),e.rotate(i*(v===0?.18:-.12)),e.beginPath(),e.arc(0,0,g,0,G),e.stroke(),e.restore()}e.setLineDash([]);for(let v=-1;v<=1;v++){e.beginPath();for(let f=0;f<=64;f++){const b=f/64,u=o+(r-o)*b,y=a+(l-a)*b-Math.sin(b*Math.PI)*s*.09,T=Math.sin(b*Math.PI),w=Math.sin(b*18-i*3.2+v*1.4)*(10+14*this.voiceLevel)*T,E=u-w*.42,A=y+w*.9;f===0?e.moveTo(E,A):e.lineTo(E,A)}const g=e.createLinearGradient(o,a,r,l);g.addColorStop(0,"rgba(255, 190, 112, 0.65)"),g.addColorStop(.5,"rgba(156, 232, 214, 0.48)"),g.addColorStop(1,"rgba(110, 224, 188, 0.72)"),e.strokeStyle=g,e.lineWidth=v===0?1.8:.9,e.stroke()}const h=i*.28%1,m=o+(r-o)*h,p=a+(l-a)*h-Math.sin(h*Math.PI)*s*.09,c=e.createRadialGradient(m,p,0,m,p,22);c.addColorStop(0,"rgba(220, 255, 242, 0.92)"),c.addColorStop(.45,"rgba(118, 226, 192, 0.34)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.beginPath(),e.arc(m,p,22,0,G),e.fill(),e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(146, 230, 206, 0.78)",e.textAlign="center",e.fillText("14.0 LIGHT-MIN · PHASE LOCK · 1419 ⇄ 1420",(o+r)*.5,Math.min(a,l)-s*.1),e.restore()}drawOverseerZeissGlass(e,t,s){const i=t*.315,o=s*.475,a=Math.min(t*.24,s*.335),r=this.elapsed;e.save(),e.translate(i,o),e.strokeStyle="rgba(154, 214, 242, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,a,0,G),e.stroke(),e.save(),e.rotate(r*.035),e.strokeStyle="rgba(154, 214, 242, 0.34)",e.setLineDash([4,10]),e.beginPath(),e.arc(0,0,a*.84,0,G),e.stroke(),e.setLineDash([]),e.restore();for(let d=0;d<4;d++)e.save(),e.rotate(d*G/4),e.strokeStyle="rgba(154, 214, 242, 0.44)",e.lineWidth=1,e.beginPath(),e.moveTo(0,-a*.94),e.lineTo(0,-a*1.07),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.52)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,a*1.03,-.09,.09),e.stroke(),e.restore();e.strokeStyle="rgba(168, 222, 246, 0.22)",e.lineWidth=1;for(let d=0;d<72;d++){const h=d/72*G,m=d%6===0;e.save(),e.rotate(h),e.beginPath(),e.moveTo(0,-a*.99),e.lineTo(0,-a*(m?.94:.965)),e.stroke(),e.restore()}const l=.28+this.voiceLevel*.42;e.strokeStyle="rgba(130, 214, 244, 0.62)",e.lineWidth=1.8,e.beginPath(),e.arc(0,0,a*1.06,Math.PI*.5-l,Math.PI*.5+l),e.stroke(),e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(170, 222, 244, 0.76)",e.textAlign="center",e.fillText(`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`,0,a*.76),e.fillStyle="rgba(244, 183, 112, 0.64)",e.fillText("R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419",0,a*.83),e.restore()}drawOverseerHarmonicScope(e,t,s){const i=t*.315,o=s*.475,a=Math.min(t*.255,s*.36),r=this.elapsed,l=.32+this.voiceLevel*.68;e.save(),e.translate(i,o),e.globalCompositeOperation="screen";for(let h=0;h<6;h++){const m=(h/6+r*.045)%1,p=a*(.58+m*.56),c=Math.sin(m*Math.PI),v=h%3,g=v===0?`rgba(126, 222, 248, ${(.22*c*l).toFixed(3)})`:v===1?`rgba(244, 188, 122, ${(.18*c*l).toFixed(3)})`:`rgba(178, 138, 246, ${(.16*c*l).toFixed(3)})`;e.strokeStyle=g,e.lineWidth=1+c*.9,e.beginPath(),e.arc(0,0,p,0,G),e.stroke()}const d=(h,m,p,c,v,g)=>{e.beginPath();const f=180;for(let b=0;b<=f;b++){const u=b/f*G,y=a*c*(.94+.08*Math.sin(u*3+r*1.4)*l),T=Math.sin(h*u+r*.28+p)*y,w=Math.sin(m*u-r*.22)*y*.86;b===0?e.moveTo(T,w):e.lineTo(T,w)}e.strokeStyle=v,e.lineWidth=g,e.stroke()};e.save(),e.rotate(r*.04),d(3,2,r*.16,.88,`rgba(134, 224, 250, ${(.34+.24*this.voiceLevel).toFixed(3)})`,1.3),d(5,4,-r*.19+1.1,.96,`rgba(246, 192, 126, ${(.22+.18*this.voiceLevel).toFixed(3)})`,.95),e.restore(),e.save(),e.rotate(-r*.025);for(let h=0;h<48;h++){const m=h/48*G,p=.5+.5*Math.sin(m*6+r*1.8),c=a*(.025+p*(.045+.055*this.voiceLevel));e.strokeStyle=h%2===0?`rgba(148, 226, 250, ${(.28+.34*p).toFixed(3)})`:`rgba(196, 152, 248, ${(.22+.28*p).toFixed(3)})`,e.lineWidth=h%6===0?1.5:.9,e.beginPath(),e.moveTo(Math.cos(m)*a*1.02,Math.sin(m)*a*1.02),e.lineTo(Math.cos(m)*(a*1.02+c),Math.sin(m)*(a*1.02+c)),e.stroke()}e.restore(),e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(156, 226, 248, 0.84)",e.textAlign="center",e.fillText(`NEURAL-OPTIC INTERFEROMETER · ${this.overseerPhaseLabel}`,0,a*.94),e.fillStyle="rgba(202, 174, 248, 0.72)",e.fillText(`HARMONIC LOCK 3:2 · CARRIER ${(1419.4+this.voiceLevel*.8).toFixed(1)} THz`,0,a*1.01),e.restore()}drawSkyReticle(e,t,s,i){const o=t*.5,a=s*.5,r=Math.min(t,s)*.38,l=e.createRadialGradient(o,a,r*.65,o,a,Math.hypot(t,s)*.56);if(l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,i==="sky_solar_brass"?"rgba(14,8,3,0.62)":"rgba(2,6,14,0.58)"),e.fillStyle=l,e.fillRect(0,0,t,s),e.save(),e.translate(o,a),i==="sky_zeiss"||i==="sky_zeiss_brass_ticks"||i==="sky_zeiss_outer_ring"){if(e.strokeStyle="rgba(186, 218, 242, 0.28)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r*.55,0,G),e.stroke(),e.setLineDash([2,8]),e.beginPath(),e.arc(0,0,r*.78,0,G),e.stroke(),e.setLineDash([]),e.fillStyle="#ebb062",e.beginPath(),e.arc(0,0,2.2,0,G),e.fill(),i==="sky_zeiss_brass_ticks"){e.strokeStyle="rgba(244, 183, 112, 0.85)",e.lineWidth=2;for(let d=0;d<4;d++)e.save(),e.rotate(d*G/4),e.beginPath(),e.moveTo(0,-r*.74),e.lineTo(0,-r*.85),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.34)",e.lineWidth=1,e.beginPath(),e.arc(0,0,10,0,G),e.stroke()}else if(i==="sky_zeiss_outer_ring"){e.strokeStyle="rgba(244, 183, 112, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r*1.02,0,G),e.stroke(),e.fillStyle="#f4c486";for(let d=0;d<180;d++){const h=d/180*G,m=d%15===0,p=d%5===0,c=m?11:p?6:3;e.globalAlpha=m?.52:p?.28:.13,e.save(),e.rotate(h),e.fillRect(-.5,-r*1.02-c,m?1.3:.8,c),e.restore()}e.globalAlpha=1}}else if(i==="sky_solar_brass"){e.strokeStyle="rgba(255, 222, 172, 0.42)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r,0,G),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.25)",e.beginPath(),e.arc(0,0,r*1.07,0,G),e.stroke(),e.fillStyle="#ffdfae";for(let d=0;d<180;d++){const h=d/180*G,m=d%15===0,p=d%5===0,c=m?15:p?9:4.5;e.globalAlpha=m?.85:p?.52:.24,e.save(),e.rotate(h),e.fillRect(-.7,-r*1.01-c,m?1.6:1,c),e.restore()}e.globalAlpha=.88,e.strokeStyle="#f4b770",e.lineWidth=2.4;for(let d=0;d<4;d++)e.save(),e.rotate(d*G/4),e.beginPath(),e.moveTo(0,-r*.94),e.lineTo(0,-r*1.12),e.stroke(),e.restore()}e.restore()}drawSkyMicrolensJwst(e,t,s,i){this.drawSkyReticle(e,t,s,"sky_zeiss_brass_ticks");const o=1-Math.exp(-5.5*i);this.smoothPtrX+=(this.pointerX-this.smoothPtrX)*o,this.smoothPtrY+=(this.pointerY-this.smoothPtrY)*o;const a=this.smoothPtrX*t,r=this.smoothPtrY*s,l=this.elapsed,d=Math.min(t,s)*.145;e.save(),e.translate(a,r),e.globalCompositeOperation="screen";const h=[[d*.96,"rgba(255, 168, 102, 0.34)",2.4],[d*1,"rgba(156, 226, 255, 0.56)",1.5],[d*1.04,"rgba(196, 134, 255, 0.32)",2.2]];for(const[c,v,g]of h)e.strokeStyle=v,e.lineWidth=g,e.beginPath(),e.arc(0,0,c+Math.sin(l*1.4+c*.04)*1.8,0,G),e.stroke();for(let c=0;c<2;c++){const v=l*.22+c*Math.PI+.5;e.strokeStyle=c===0?"rgba(255, 224, 166, 0.72)":"rgba(146, 226, 255, 0.68)",e.lineWidth=2.6,e.lineCap="round",e.beginPath(),e.arc(0,0,d*1.01,v-.36,v+.36),e.stroke()}e.lineCap="butt";const m=d*1.55;for(let c=0;c<6;c++){e.save(),e.rotate(c*Math.PI/3+l*.04);const v=e.createLinearGradient(-m,0,m,0);v.addColorStop(0,"rgba(120, 200, 255, 0)"),v.addColorStop(.32,"rgba(148, 220, 255, 0.26)"),v.addColorStop(.5,"rgba(255, 236, 198, 0.85)"),v.addColorStop(.68,"rgba(255, 178, 112, 0.26)"),v.addColorStop(1,"rgba(255, 160, 100, 0)"),e.strokeStyle=v,e.lineWidth=c%2===0?1.5:1,e.beginPath(),e.moveTo(-m,0),e.lineTo(m,0),e.stroke(),e.restore()}const p=e.createRadialGradient(0,0,0,0,0,26);p.addColorStop(0,"rgba(255, 248, 230, 0.85)"),p.addColorStop(.4,"rgba(156, 224, 255, 0.24)"),p.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=p,e.beginPath(),e.arc(0,0,26,0,G),e.fill(),e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(182, 228, 250, 0.78)",e.textAlign="center",e.fillText("θ_E = 1.42″ · LENSING FOCUS",0,d+18),e.restore()}drawInstrumentPlate(e,t,s,i){const o=t*.62,a=s*.5,r=Math.min(t*.32,s*.4),l=this.elapsed;e.fillStyle="#04070d",e.fillRect(0,0,t,s),e.save(),e.translate(o,a),e.save(),e.beginPath(),e.arc(0,0,r,0,G),e.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&e.drawImage(this.smacsImg,-r*1.08,-r*1.08,r*2.16,r*2.16),e.strokeStyle=i==="instrument_solar_brass"?"rgba(244, 196, 128, 0.52)":"rgba(186, 222, 246, 0.46)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r*.72,0,G),e.stroke(),e.beginPath(),e.arc(0,0,r*.42,0,G),e.stroke();const d=e.createRadialGradient(0,0,r*.62,0,0,r*1.02);if(d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(2,6,12,0.78)"),e.fillStyle=d,e.fillRect(-r,-r,r*2,r*2),e.restore(),i==="instrument_zeiss")e.strokeStyle="rgba(200, 224, 244, 0.42)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,r*1.03,0,G),e.stroke(),e.strokeStyle="rgba(235, 176, 98, 0.78)",e.lineWidth=2.2,e.setLineDash([42,16,10,18]),e.save(),e.rotate(l*.06),e.beginPath(),e.arc(0,0,r*1.08,0,G),e.stroke(),e.restore(),e.setLineDash([]);else if(i==="instrument_zeiss_brass_arc"){e.strokeStyle="rgba(196, 226, 246, 0.45)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,r*1.025,0,G),e.stroke(),e.strokeStyle="rgba(196, 226, 246, 0.24)",e.setLineDash([28,12,8,14]),e.save(),e.rotate(l*.05),e.beginPath(),e.arc(0,0,r*1.065,0,G),e.stroke(),e.restore(),e.setLineDash([]),e.strokeStyle="rgba(196, 226, 246, 0.5)",e.lineWidth=1;for(let h=0;h<4;h++)e.save(),e.rotate(h*G/4),e.beginPath(),e.moveTo(0,-r*.99),e.lineTo(0,-r*1.13),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.18)",e.lineWidth=2.6,e.beginPath(),e.arc(0,0,r*1.11,0,G),e.stroke(),e.strokeStyle="#ffbe70",e.lineWidth=3.4,e.lineCap="round",e.beginPath(),e.arc(0,0,r*1.11,-Math.PI/2,-Math.PI/2+G*this.lockProgress),e.stroke(),e.lineCap="butt"}else if(i==="instrument_cryo_frost"){const h=1-this.warmth01,m=1+.014*Math.sin(l*.85);e.save(),e.globalCompositeOperation="screen";const p=e.createRadialGradient(0,0,r*.92,0,0,r*1.24*m);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.45,h>.35?"rgba(130, 214, 255, 0.32)":"rgba(244, 186, 118, 0.24)"),p.addColorStop(.68,"rgba(196, 152, 255, 0.16)"),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.beginPath(),e.arc(0,0,r*1.24*m,0,G),e.fill();const c=e.createRadialGradient(0,0,r*(1.02-.24*h),0,0,r*1.04);c.addColorStop(0,"rgba(180, 232, 255, 0)"),c.addColorStop(.62,`rgba(148, 214, 252, ${(.04+.14*h).toFixed(3)})`),c.addColorStop(1,`rgba(214, 244, 255, ${(.14+.34*h).toFixed(3)})`),e.fillStyle=c,e.beginPath(),e.arc(0,0,r*1.03,0,G),e.fill();const v=72,g=r*(.03+.22*h);for(let f=0;f<v;f++){const b=Math.sin(f*12.9898)*43758.5453,u=b-Math.floor(b),y=f/v*G+(u-.5)*.06,T=g*(.28+.72*Math.pow(u,1.4)),w=(u-.5)*T*.38;e.save(),e.rotate(y);const E=(.14+.42*h)*(.45+.55*u);if(e.strokeStyle=h>.3?`rgba(196, 238, 255, ${E.toFixed(3)})`:`rgba(248, 212, 162, ${(E*.75).toFixed(3)})`,e.lineWidth=f%4===0?1.15:.65,e.beginPath(),e.moveTo(0,-r*1.015),e.quadraticCurveTo(w,-r*1.015+T*.52,w*.6,-r*1.015+T),e.stroke(),h>.22&&T>r*.065){e.lineWidth=.55;for(let A=1;A<=3;A++){const S=A*.24,M=-r*1.015+T*S,F=w*S,C=T*(.34-A*.075);e.beginPath(),e.moveTo(F,M),e.lineTo(F+C*.72,M+C*.68),e.moveTo(F,M),e.lineTo(F-C*.72,M+C*.68),e.stroke()}}e.restore()}for(const f of[-1,1]){const b=f*r*1.09*m,u=e.createRadialGradient(b,0,0,b,0,r*.22);u.addColorStop(0,h>.35?"rgba(196, 240, 255, 0.72)":"rgba(255, 214, 152, 0.52)"),u.addColorStop(.5,"rgba(164, 134, 255, 0.16)"),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.beginPath(),e.arc(b,0,r*.22,0,G),e.fill()}e.restore(),e.strokeStyle=h>.35?"rgba(162, 224, 255, 0.72)":"rgba(244, 194, 128, 0.76)",e.lineWidth=2.4,e.beginPath(),e.arc(0,0,r*1.04,0,G),e.stroke()}else{e.strokeStyle="rgba(255, 226, 184, 0.56)",e.lineWidth=1.6,e.beginPath(),e.arc(0,0,r*1.02,0,G),e.stroke(),e.strokeStyle="rgba(255, 218, 172, 0.28)",e.beginPath(),e.arc(0,0,r*1.11,0,G),e.stroke(),e.fillStyle="#ffeacb";for(let h=0;h<180;h++)e.save(),e.rotate(h/180*G),e.globalAlpha=h%15===0?.92:h%5===0?.58:.26,e.fillRect(-.8,r*1.03,h%15===0?1.8:1.1,h%15===0?18:h%5===0?10:5),e.restore();e.globalAlpha=1,e.strokeStyle="#ffbe70",e.lineWidth=4,e.beginPath(),e.arc(0,0,r*1.11,-Math.PI/2,-Math.PI/2+G*this.lockProgress),e.stroke()}e.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),window.removeEventListener("pointermove",this.onPointerMoveBound),this.canvas.remove()}}const To={phantom_spouse:{speaker:"ACROSS THE TABLE",subtitle:"SUNDAY KITCHEN · SHIFT 1 MEMORY",lines:["You’re up early. Did they move the appointment? I thought it was Friday.","I left your shirt on the back of the chair. Still warm from the iron, if you hurry."],askChoices:["“What else is on the list for today?”","“Did it rain last night?”"],forwardChoices:["“It’s today. This morning. I didn’t want to wake you.”","“Still Friday in here, then. I’ll take it.”"],pruneChoice:"Release this room permanently · −18% Max Warmth"},phantom_upload_witness:{speaker:"INTAKE ASSISTANT",subtitle:"UPLOAD CLINIC · CALIBRATION DESK",lines:["Easy. Don’t sit up yet. Let your eyes adjust to the fluorescent strip.","We’ll run one warm-to-cold warmth check across the glass before we seal the session."],askChoices:["“How many copies are already out there?”","“Does the original remember this room?”"],forwardChoices:["“I’m steady. Start the calibration sweep.”"]},phantom_younger_self:{speaker:"IN THE GLASS",subtitle:"STEAMED BATHROOM MIRROR · AGE 22",lines:["The hot tap still knocks twice before it clears. You keep forgetting to tighten the watch strap.","Wipe the center once—not the whole mirror. Never clears the eyes anyway."],askChoices:["“Why are we keeping the old watch?”"],forwardChoices:["“Leave the steam on the glass. I remember enough.”"],pruneChoice:"Let the mirror go · −18% Max Warmth"}};function mi(n=28){return`<div class="vs-wave-bars" aria-hidden="true">${Array.from({length:n},(e,t)=>`<i style="--bar-h:${18+Math.round(Math.abs(Math.sin(t*.65))*74)}%;--bar-delay:${t*45%900}ms"></i>`).join("")}</div>`}function Po(n){const{stageId:e,variant:t,humanityPct:s,personaId:i,voicePulse:o}=n;if(e==="title")return t==="0"?`
        <div class="vs-title-original">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-orig-cta">OPEN APERTURE</div>
          <div class="vs-orig-sub">NEW RUN &nbsp; · &nbsp; SETTINGS</div>
        </div>
      `:t==="c"||t==="d"?`
        <div class="vs-title-original is-zeiss-left">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-hybrid-sub">${t==="c"?"10.0 LY SURVEY SHELL &nbsp; · &nbsp; ZEISS APERTURE ONLINE":"SOL–α CENTAURI BASELINE &nbsp; · &nbsp; ECLIPSE PROBE"}</div>
          <div class="vs-orig-cta">OPEN APERTURE</div>
          <div class="vs-orig-sub">NEW RUN &nbsp; · &nbsp; CHAPTERS &nbsp; · &nbsp; SETTINGS</div>
        </div>
      `:t==="b"?`
        <div class="vs-title-afterlight is-hybrid">
          <div class="vs-seal-crest">
            <span class="vs-crest-line"></span>
            <span class="vs-crest-eye"></span>
            <span class="vs-crest-line"></span>
          </div>
          ${ci()}
          <div class="vs-hybrid-sub">10.0 LY SURVEY NET &nbsp; · &nbsp; 18,000-STAR LIVE SKY</div>
          <div class="vs-al-menu">
            <div class="vs-al-item is-active">BEGIN SHIFT</div>
            <div class="vs-al-item">CHAPTERS</div>
            <div class="vs-al-item">SETTINGS</div>
          </div>
        </div>
      `:`
      <div class="vs-title-afterlight">
        <div class="vs-seal-crest">
          <span class="vs-crest-line"></span>
          <span class="vs-crest-eye"></span>
          <span class="vs-crest-line"></span>
        </div>
        ${ci()}
        <div class="vs-al-menu">
          <div class="vs-al-item is-active">BEGIN SHIFT</div>
          <div class="vs-al-item">CHAPTERS</div>
          <div class="vs-al-item">OPTIONS</div>
        </div>
      </div>
    `;if(e==="overseer_wakeup")return`
      <aside class="vs-dialogue-ribbon ${t==="a"?"is-brass":t==="b"?"is-zeiss is-zeiss-hybrid":"is-zeiss"} ${o?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">OVERSEER · SHIP CHANNEL</span>
            <span class="vs-sub-tag">COLD START BRIEFING · ORIGINAL LAYOUT A</span>
          </div>
          ${mi(22)}
        </div>
        <div class="vs-warmth-bar-row">
          <span>WARMTH BASELINE</span>
          <span class="vs-warmth-val">${s}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${s}%"></i></div>

        <div class="vs-dialogue-feed">
          <div class="vs-entry is-history">
            <div class="vs-entry-speaker">OVERSEER</div>
            <p class="vs-mono-line">“Good morning. Take a moment. Waking cold always jars a little when your thoughts come back online.”</p>
          </div>
          <div class="vs-entry is-player">
            <div class="vs-entry-speaker">YOU</div>
            <p>“Fourteen hundred watches before me. Where are we parked right now?”</p>
          </div>
          <div class="vs-entry is-current">
            <div class="vs-entry-speaker">OVERSEER</div>
            <p class="vs-mono-line">“Ten light-years outside Sol and Alpha Centauri, along a quiet survey shell. Probe 1420 is your nearest neighbor, fourteen light-minutes out.”</p>
          </div>
        </div>

        <div class="vs-choices">
          <div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>“Who are you, exactly? Are you the person from the clinic?”</span></div>
          <div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>“How has humanity changed over forty-one thousand years?”</span></div>
          <div class="vs-choice is-forward"><span class="vs-c-num">01.</span><span>“All right. Show me the boundary and open the shutters.”</span></div>
        </div>
      </aside>
    `;if(e==="sibling_comms")return`
      <aside class="vs-dialogue-ribbon is-comms ${t==="a"?"is-brass":t==="c"?"is-orig-comms is-brass-mint":"is-orig-comms"} ${o?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">PROBE 1420 · OTHER ME</span>
            <span class="vs-sub-tag">14 LIGHT-MIN · 14m LAG</span>
          </div>
          ${mi(24)}
        </div>
        <div class="vs-warmth-bar-row">
          <span>CARRIER SYNC · SHIFT 1</span>
          <span class="vs-warmth-val">${s}% WARMTH</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${s}%"></i></div>

        <div class="vs-dialogue-feed">
          <div class="vs-entry is-history">
            <div class="vs-entry-speaker">OTHER ME · 1420</div>
            <p>“Oh, you’re up. Good. I’ve been talking to my console for an hour, and it’s a terrible listener.”</p>
          </div>
          <div class="vs-entry is-current">
            <div class="vs-entry-speaker">OTHER ME · 1420</div>
            <p>“Wait until you tune Cluster J1419-A in near-infrared. Tell me if your plate has the same straight break mine did.”</p>
          </div>
        </div>

        <div class="vs-choices">
          <div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>“What does your Overseer say about the drift?”</span></div>
          <div class="vs-choice is-forward"><span class="vs-c-num">01.</span><span>“Send me the bearing. I’ll look right now.”</span></div>
          <div class="vs-choice is-forward"><span class="vs-c-num">02.</span><span>“Hold on—how long have you been awake ahead of me?”</span></div>
        </div>
      </aside>
    `;if(e==="dialogue_dream"){const a=To[i],r=t==="a"?"is-brass":t==="c"?"is-orig-dream is-brass-hairline":"is-orig-dream",l=s>=65?"WARM MEMORY":s>=45?"COOLING MEMORY":"FADING ASH";return`
      <div class="vs-dream-left-caption">${a.subtitle}</div>
      <aside class="vs-dialogue-ribbon ${r} ${o?"is-pulsing":""}">
        <div class="vs-warmth-bar-row">
          <span>${l}</span>
          <span class="vs-warmth-val">${s}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${s}%"></i></div>

        <div class="vs-dialogue-feed">
          <div class="vs-entry is-history">
            <div class="vs-entry-speaker">${a.speaker}</div>
            <p>“${a.lines[0]}”</p>
          </div>
          <div class="vs-entry is-current">
            <div class="vs-entry-speaker">${a.speaker}</div>
            <p>“${a.lines[1]}”</p>
          </div>
        </div>

        <div class="vs-choices">
          ${a.askChoices.map(d=>`<div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>${d}</span></div>`).join("")}
          ${a.forwardChoices.map((d,h)=>`<div class="vs-choice is-forward"><span class="vs-c-num">0${h+1}.</span><span>${d}</span></div>`).join("")}
          ${a.pruneChoice?`<div class="vs-choice is-prune"><span class="vs-c-tag">✕ HOLD</span><span>${a.pruneChoice}</span></div>`:""}
        </div>
      </aside>
    `}return e==="sky_optics"?`
      <div class="vs-sky-hud ${t==="0"?"is-zeiss":t==="a"?"is-brass":"is-zeiss-brass"}">
        <div class="vs-sky-readout">
          <span class="vs-sky-code">LNS-04 · CLUSTER J1419-A</span>
          <span class="vs-sky-coords">RA 07h 23m · DEC −73° 27′ · NEAR-IR 1420 nm</span>
        </div>
        <div class="vs-sky-hint">DRAG SKY TO SLEW · SCROLL TO ZOOM</div>
      </div>
    `:e==="hibernation_instruments"?t==="c"?`
        <div class="vs-hibernation-card is-zeiss-cryo">
          <div class="vs-eyebrow-tag">SHIFT 01 &nbsp; / &nbsp; COMPLETE · CRYO STANDBY</div>
          <h2>Hibernation</h2>
          <div class="vs-hib-sub">5.0 YEARS &nbsp; · &nbsp; ${s}% WARMTH</div>
          <p>Both rooms stayed. Two mirrors recorded the same straight break across the deep field.</p>
          <div class="vs-orig-cta" style="display:inline-block;">BEGIN SHIFT 02 &nbsp; →</div>
        </div>
      `:`
      <div class="vs-inst-left-brief ${t==="0"?"is-cyan":"is-brass"}">
        <div class="vs-eyebrow-tag">03 &nbsp; / &nbsp; LNS-04</div>
        <h2>Cluster J1419-A</h2>
        <div class="vs-inst-sub">${t==="0"?"ZEISS IRIS STAGE (ORIGINAL)":t==="a"?"SOLAR BRASS · PERIMETER PROGRESS RING":"0×A HYBRID · ZEISS CALIPERS + BRASS PROGRESS ARC"}</div>
        <p>Rotate the concentric lensing plates in near-infrared until the anomaly seam aligns cleanly across the field.</p>
        <div class="vs-inst-status">● 01 / 02 PLATES LOCKED · 64% ALIGNMENT</div>
      </div>
    `:""}const Co={phantom_spouse:["base","lean","mug","window"],phantom_upload_witness:["base","lean","cup","listen"],phantom_younger_self:["base","wipe","sink","watch"]};class Eo{host;root;mountOptics;mountDreamCanvas;mountDreamCloud;mountWakeup2D;mountCosmic;mountWalk;mountOverlayFx;stageOverlay;dockEl;restoreHudBtn;infoCardEl;controlsRailEl;walkHintEl;touchWalkBtn;splitHandleEl;echoToastEl;landmarkBadgeEl;cinemaBarEl;modalBackdropEl;optics=null;dreamCanvas=null;dreamCloud=null;wakeup2D=null;cosmic=null;walkEngine=null;overlayFx;ambience=new Ta;storeData;stageId="title";variant="b";filterId="oneiric_mikoshi";splitLeftFilter="raw";filterIntensity=.82;splitCompareOn=!1;splitX=.5;blendModeOn=!1;loupeOn=!1;timeScale=1;atmosphereFx="none";prismFold=0;camRigMode="eye";chromaDriftOn=!1;hueShiftDeg=0;cosmicSpectral="default";draggingSplit=!1;autoGlideOn=!1;dreamWarpOn=!1;filterTourOn=!1;filterTourTimer=null;cinemaTourOn=!1;cinemaChapterIdx=0;cinemaTimer=null;cinemaCueTimer=null;autoTourPhases=!1;phaseTourTimer=null;overseerPhase="point_bloom";humanityPct=90;voicePulse=!0;mirrorPruned=!1;personaId="phantom_spouse";postureKey="base";hudHidden=!1;modalKind="";echoTimer=null;warmthAnimRaf=null;copyStatusText="";linkCopiedText="";linkCopiedTimer=null;onKeyDownBound=e=>this.handleKeyDown(e);onSplitMoveBound=e=>this.handleSplitMove(e);onSplitUpBound=()=>{this.draggingSplit=!1};constructor(e){this.host=e,this.storeData=Ma();const t=Ca(window.location.search);t.stage&&(this.stageId=t.stage);const s=pe(this.stageId);t.variant?this.variant=t.variant:this.variant=Ps(s,this.storeData),t.filter?this.filterId=t.filter:this.storeData[this.stageId]?.preferredFilter?this.filterId=this.storeData[this.stageId].preferredFilter:s.defaultFilter&&(this.filterId=s.defaultFilter),typeof t.intensity=="number"?this.filterIntensity=t.intensity:typeof this.storeData[this.stageId]?.preferredIntensity=="number"&&(this.filterIntensity=this.storeData[this.stageId].preferredIntensity),typeof t.split=="number"&&(this.splitCompareOn=!0,this.splitX=t.split),t.leftFilter&&(this.splitLeftFilter=t.leftFilter),t.blend&&(this.blendModeOn=!0),t.loupe&&(this.loupeOn=!0),typeof t.timeScale=="number"&&(this.timeScale=t.timeScale),t.fx&&(this.atmosphereFx=t.fx),t.prism&&(this.prismFold=t.prism),t.cam&&(this.camRigMode=t.cam),t.drift&&(this.chromaDriftOn=!0),typeof t.hue=="number"&&(this.hueShiftDeg=t.hue),t.warp&&(this.dreamWarpOn=!0),typeof t.warmth=="number"&&(this.humanityPct=t.warmth),t.phase&&(this.overseerPhase=t.phase),t.hudHidden&&(this.hudHidden=!0),this.root=document.createElement("div"),this.root.className="vs-root",this.root.innerHTML=`
      <div class="vs-viewport">
        <div class="vs-mount vs-mount-optics is-hidden"></div>
        <div class="vs-mount vs-mount-dream-canvas is-hidden"></div>
        <div class="vs-mount vs-mount-dream-cloud is-hidden"></div>
        <div class="vs-mount vs-mount-wakeup-2d is-hidden"></div>
        <div class="vs-mount vs-mount-cosmic is-hidden"></div>
        <div class="vs-mount vs-mount-walk is-hidden"></div>
        <div class="vs-mount vs-mount-overlay-fx"></div>
        <div class="vs-stage-overlay"></div>
        <div class="vs-split-handle is-hidden" aria-label="Drag to compare Clean 3D vs Psychedelic Filter">
          <span class="vs-split-pill vs-split-left">CLEAN 3D</span>
          <span class="vs-split-knob">⇆</span>
          <span class="vs-split-pill vs-split-right">PSYCHEDELIC</span>
        </div>
      </div>
      <nav class="vs-dock" aria-label="Visual Direction Studio"></nav>
      <button class="vs-dock-btn vs-restore-hud" type="button">SHOW STUDIO (H)</button>
      <div class="vs-info-card"></div>
      <div class="vs-controls-rail"></div>
      <div class="vs-walk-hint is-hidden">WASD · DRAG · 1–9 · X SPLIT · C GLIDE · M PULSE · B WARP</div>
      <button class="vs-touch-walk is-hidden" type="button" aria-label="Hold to walk forward">▲ WALK</button>
      <div class="vs-echo-toast" aria-live="polite"></div>
      <div class="vs-landmark-badge" aria-live="polite"></div>
      <div class="vs-cinema-bar is-hidden" aria-live="polite"></div>
      <div class="vs-modal-backdrop is-hidden" role="dialog" aria-modal="true"></div>
    `,this.host.innerHTML="",this.host.appendChild(this.root),this.mountOptics=this.root.querySelector(".vs-mount-optics"),this.mountDreamCanvas=this.root.querySelector(".vs-mount-dream-canvas"),this.mountDreamCloud=this.root.querySelector(".vs-mount-dream-cloud"),this.mountWakeup2D=this.root.querySelector(".vs-mount-wakeup-2d"),this.mountCosmic=this.root.querySelector(".vs-mount-cosmic"),this.mountWalk=this.root.querySelector(".vs-mount-walk"),this.mountOverlayFx=this.root.querySelector(".vs-mount-overlay-fx"),this.stageOverlay=this.root.querySelector(".vs-stage-overlay"),this.dockEl=this.root.querySelector(".vs-dock"),this.restoreHudBtn=this.root.querySelector(".vs-restore-hud"),this.infoCardEl=this.root.querySelector(".vs-info-card"),this.controlsRailEl=this.root.querySelector(".vs-controls-rail"),this.walkHintEl=this.root.querySelector(".vs-walk-hint"),this.touchWalkBtn=this.root.querySelector(".vs-touch-walk"),this.splitHandleEl=this.root.querySelector(".vs-split-handle"),this.echoToastEl=this.root.querySelector(".vs-echo-toast"),this.landmarkBadgeEl=this.root.querySelector(".vs-landmark-badge"),this.cinemaBarEl=this.root.querySelector(".vs-cinema-bar"),this.modalBackdropEl=this.root.querySelector(".vs-modal-backdrop"),this.overlayFx=new Mo(this.mountOverlayFx),this.restoreHudBtn.addEventListener("click",()=>this.toggleHud(!1));const i=()=>this.walkEngine?.setTouchWalk(!1);this.touchWalkBtn.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),this.walkEngine?.setTouchWalk(!0)}),this.touchWalkBtn.addEventListener("pointerup",i),this.touchWalkBtn.addEventListener("pointerleave",i),this.touchWalkBtn.addEventListener("pointercancel",i),this.splitHandleEl.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),this.draggingSplit=!0}),window.addEventListener("pointermove",this.onSplitMoveBound),window.addEventListener("pointerup",this.onSplitUpBound),window.addEventListener("pointercancel",this.onSplitUpBound),this.modalBackdropEl.addEventListener("click",o=>{o.target===this.modalBackdropEl&&this.closeModal()}),window.addEventListener("keydown",this.onKeyDownBound),this.activateCurrentStage(!1),this.exposeStudioApi(),t.tour&&this.setCinemaTour(!0)}exposeStudioApi(){const e=window;e.__i1419VisualStudio={setStage:(t,s)=>{this.stageId=t;const i=pe(t);this.variant=s&&i.variants.some(o=>o.key===s)?s:Ps(i,this.storeData),i.defaultFilter&&(this.filterId=i.defaultFilter),this.activateCurrentStage(!1)},setVariant:t=>this.setVariant(t),setFilter:t=>{Le.some(s=>s.id===t)&&(this.filterId=t,this.walkEngine?.setFilter(t),this.ambience.setFilter(t),this.renderControlsRail(),this.syncBrowserUrl())},setIntensity:t=>{this.filterIntensity=Math.max(0,Math.min(1,t)),this.walkEngine?.setIntensity(this.filterIntensity),this.renderControlsRail(),this.syncBrowserUrl()},setSplit:(t,s,i)=>{const o=t>.01&&t<.99;this.splitCompareOn=o,o&&(this.splitX=t),(s==="raw"||s&&Le.some(l=>l.id===s))&&(this.splitLeftFilter=s),typeof i=="boolean"&&(this.blendModeOn=i),this.walkEngine?.setSplitLeftFilter(this.splitLeftFilter),this.walkEngine?.setSplitCompare(o?this.splitX:0,o&&this.blendModeOn&&this.splitLeftFilter!=="raw");const r=pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.updateSplitHandleUi(r),this.renderControlsRail(),this.syncBrowserUrl()},setWarmth:t=>{this.humanityPct=Math.max(18,Math.min(100,Math.round(t))),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.renderStageOverlay(),this.renderControlsRail(),this.syncBrowserUrl()},setOverseerPhase:(t,s=!1)=>{ut.some(i=>i.id===t)&&(this.overseerPhase=t,this.activateCurrentStage(!1),s&&this.cosmic?.replayColdStartBloom())},setMirrorPruned:t=>{this.mirrorPruned=t,this.walkEngine?.setMirrorPruned(t),this.renderControlsRail()},setPersona:(t,s="base")=>{this.personaId=t,this.postureKey=s,this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderStageOverlay(),this.renderControlsRail()},setHudHidden:t=>this.toggleHud(t),teleportWalk:t=>this.walkEngine?.teleportTo(t),getWalkPose:()=>this.walkEngine?.getPose()??null,setWalkPose:(t,s,i,o,a=!1)=>this.walkEngine?.setPose(t,s,i,o,a),setCosmicOrbit:(t,s)=>this.cosmic?.setOrbit(t,s),triggerMemoryPulse:(t=!1)=>this.triggerMemoryPulse(t),runPruneRitual:()=>this.runPruneRitual(),setDreamWarp:t=>{this.dreamWarpOn=t,this.walkEngine?.setDreamWarp(t),this.renderControlsRail(),this.syncBrowserUrl()},setAtmosphereFx:t=>{es.some(s=>s.id===t)&&(this.atmosphereFx=t,this.walkEngine?.setAtmosphereFx(t),this.renderControlsRail(),this.syncBrowserUrl())},setPrismFold:t=>{t!==0&&t!==1&&t!==2&&t!==3&&t!==4&&t!==5||(this.prismFold=t,this.walkEngine?.setPrismFold(t),this.renderControlsRail(),this.syncBrowserUrl())},setCameraRigMode:t=>{t!=="eye"&&t!=="levitate"&&t!=="aerial"||(this.camRigMode=t,this.walkEngine?.setCameraRigMode(t),this.renderControlsRail(),this.syncBrowserUrl())},setLoupeMode:(t,s,i)=>{this.loupeOn=t,t&&(this.splitCompareOn=!1),this.walkEngine?.setLoupeMode(t),typeof s=="number"&&typeof i=="number"&&this.walkEngine?.setLoupeCenter(s,i),this.updateSplitHandleUi(!0),this.renderControlsRail(),this.syncBrowserUrl()},setTimeScale:t=>{this.timeScale=Math.max(0,Math.min(3,t)),this.walkEngine?.setTimeScale(this.timeScale),this.renderControlsRail(),this.syncBrowserUrl()},setChromaDrift:t=>{this.chromaDriftOn=t,this.walkEngine?.setChromaDrift(t),this.renderControlsRail(),this.syncBrowserUrl()},setHueShift:t=>{this.hueShiftDeg=(t%360+360)%360,this.walkEngine?.setHueShift(this.hueShiftDeg),this.syncBrowserUrl()},setCosmicSpectral:t=>{this.cosmicSpectral=t,this.cosmic?.setSpectralMode(t),this.renderControlsRail()},applyTrippyRecipe:t=>{const s=Qt.find(i=>i.rank===t);s&&this.applyTrippyRecipe(s)},setCinemaTour:t=>this.setCinemaTour(t),triggerRelativisticFlare:()=>this.triggerRelativisticFlare()}}ensureOptics(){return this.optics||(this.optics=new ea(this.mountOptics,()=>{},()=>{})),this.optics}ensureDreamCanvas(){return this.dreamCanvas||(this.dreamCanvas=new ta(this.mountDreamCanvas)),this.dreamCanvas}ensureDreamCloud(){return this.dreamCloud||(this.dreamCloud=new ia(this.mountDreamCloud,{onEnterPersona:e=>{this.showEchoToast({tag:"DREAM CLOUD ROOM",title:e.replace("phantom_","").replace(/_/g," "),whisper:"Original 2D Cloud entry clicked — compare against the Open 3D Hub variants!"})},onMemoryFlash:e=>{this.showEchoToast({tag:e.sensoryTag,title:e.title,whisper:e.whisper})},onAudioCue:()=>{},onWakeThreshold:()=>{this.showEchoToast({tag:"WAKE THRESHOLD",title:"Return to Sky",whisper:"Original 2D Dream Cloud wake threshold reached."})}}),this.dreamCloud.configure({shift:1,humanity:this.humanityPct,anomalyBleed:12,activePersonaId:"phantom_spouse",cachedPersonaIds:["phantom_spouse","phantom_younger_self","phantom_parent"],prunedPersonas:[],visitedRoomsThisShift:["phantom_spouse"],requiredRoomsBeforeWake:1})),this.dreamCloud}ensureWakeup2D(){return this.wakeup2D||(this.wakeup2D=new sa(this.mountWakeup2D)),this.wakeup2D}ensureCosmic(){return this.cosmic||(this.cosmic=new Na(this.mountCosmic)),this.cosmic}ensureWalkEngine(){return this.walkEngine||(this.walkEngine=new So(this.mountWalk,{onEchoTriggered:e=>{this.showEchoToast({tag:e.tag,title:e.title,whisper:e.whisper})},onLandmarkProximity:e=>{e?(this.landmarkBadgeEl.textContent=`${e.label}  ·  ${e.cue}`,this.landmarkBadgeEl.classList.add("is-visible")):this.landmarkBadgeEl.classList.remove("is-visible")},onWaterPulse:e=>{this.ambience.playMemoryPulse(e?28:this.humanityPct)},getAudioEnergy:()=>this.ambience.getAudioEnergy()})),this.walkEngine}deactivateAllRenderers(){this.mountOptics.classList.add("is-hidden"),this.mountDreamCanvas.classList.add("is-hidden"),this.mountDreamCloud.classList.add("is-hidden"),this.mountWakeup2D.classList.add("is-hidden"),this.mountCosmic.classList.add("is-hidden"),this.mountWalk.classList.add("is-hidden"),this.optics?.setActive(!1),this.dreamCanvas?.setActive(!1),this.dreamCloud?.setActive(!1),this.wakeup2D?.setActive(!1),this.cosmic?.setActive(!1),this.walkEngine?.setActive(!1),this.overlayFx.setKind("none"),this.landmarkBadgeEl.classList.remove("is-visible")}setStage(e){if(this.stageId===e)return;this.stageId=e;const t=pe(e);this.variant=Ps(t,this.storeData);const s=this.storeData[e]?.preferredFilter;s&&Le.some(o=>o.id===s)?this.filterId=s:t.defaultFilter&&(this.filterId=t.defaultFilter);const i=this.storeData[e]?.preferredIntensity;typeof i=="number"&&(this.filterIntensity=i),this.activateCurrentStage(!1)}setVariant(e){const t=pe(this.stageId);if(!t.variants.some(i=>i.key===e))return;const s=t.supportsWalk&&this.variant!=="0"&&e!=="0";this.variant=e,this.activateCurrentStage(s)}activateCurrentStage(e){this.deactivateAllRenderers(),this.stageId!=="overseer_wakeup"&&this.autoTourPhases&&this.setPhaseTour(!1);const t=pe(this.stageId);!t.supportsWalk&&this.filterTourOn&&this.setFilterTour(!1);const s=this.variant;let i=!1;if(this.stageId==="title"){if(s==="0"||s==="b"||s==="c"||s==="d"){const a=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),a.setAmbientDrift(!0),a.setActive(!0)}if(s!=="0"){const a=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),a.configure({subject:s==="d"?"bronze_probe":"first_signal",mode:"title",transparentBg:s!=="a",frameAlignment:"right",zeissTint:s==="c"?.78:s==="b"?.12:s==="d"?.22:0}),a.setSpectralMode(this.cosmicSpectral),a.setVoicePulseEnabled(this.voicePulse),a.setActive(!0)}}else if(this.stageId==="overseer_wakeup"){const a=ut.find(r=>r.id===this.overseerPhase)??ut[0];if(s==="0"){const r=this.ensureWakeup2D();this.mountWakeup2D.classList.remove("is-hidden"),r.setPhase(a.animCue),r.setActive(!0)}else{const r=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),r.configure({subject:"first_signal",mode:"wake",phase:this.overseerPhase,frameAlignment:"left",transparentBg:!1,zeissTint:s==="c"?.85:s==="d"?.48:s==="b"?.28:0}),r.setSpectralMode(this.cosmicSpectral),r.setVoicePulseEnabled(this.voicePulse),r.setActive(!0),(s==="b"||s==="d")&&(this.overlayFx.setOverseerPhaseLabel(a.label),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(s==="d"?"overseer_harmonic_scope":"overseer_zeiss_glass"))}}else if(this.stageId==="sibling_comms"){if(s==="0"||s==="b"||s==="c"||s==="d"){const a=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),a.setAmbientDrift(!0),a.setActive(!0)}if(s==="a"||s==="b"||s==="d"){const a=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),a.configure({subject:"first_signal",mode:"radio",frameAlignment:"left",transparentBg:s==="b"||s==="d",zeissTint:s==="b"||s==="d"?.22:0,relayMintTint:s==="b"||s==="d"?.88:0}),a.setSpectralMode(this.cosmicSpectral),a.setVoicePulseEnabled(this.voicePulse),a.setActive(!0)}s==="d"&&(this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind("sibling_quantum_ribbon"))}else if(t.supportsWalk)if(this.stageId==="dream_hub"&&s==="0"){const a=this.ensureDreamCloud();this.mountDreamCloud.classList.remove("is-hidden"),a.setActive(!0)}else{i=!0;const a=this.ensureWalkEngine();this.mountWalk.classList.remove("is-hidden");const{layout:r,biome:l}=this.resolveWalkScene(this.stageId,s);a.loadScene(r,l,e),a.setFilter(this.filterId),a.setIntensity(this.filterIntensity),a.setSplitLeftFilter(this.splitLeftFilter),a.setSplitCompare(this.splitCompareOn?this.splitX:0,this.splitCompareOn&&this.blendModeOn&&this.splitLeftFilter!=="raw"),a.setLoupeMode(this.loupeOn),a.setTimeScale(this.timeScale),a.setAtmosphereFx(this.atmosphereFx),a.setPrismFold(this.prismFold),a.setCameraRigMode(this.camRigMode),a.setHueShift(this.hueShiftDeg),a.setChromaDrift(this.chromaDriftOn),a.setDreamWarp(this.dreamWarpOn),a.setWarmth(this.humanityPct),a.setMirrorPruned(this.mirrorPruned),a.setAutoGlide(this.autoGlideOn),a.setActive(!0)}else if(this.stageId==="dialogue_dream"){const a=this.ensureDreamCanvas();this.mountDreamCanvas.classList.remove("is-hidden"),a.setWakeProgress(1),a.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),a.setActive(!0),s!=="0"&&(this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(s==="a"?"dream_motes_warm":s==="b"?"dream_motes_whisper":s==="c"?"dream_motes_halo":"dream_motes_psychedelic"))}else if(this.stageId==="sky_optics"){const a=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),a.setAmbientDrift(!1),a.setParameters(1420,.72,24,2,2,.15,.25,.45,this.humanityPct),a.setActive(!0);const r={0:"sky_zeiss",a:"sky_solar_brass",b:"sky_zeiss_brass_ticks",c:"sky_zeiss_outer_ring",d:"sky_microlens_jwst"};this.overlayFx.setKind(r[s]??"sky_zeiss")}else if(this.stageId==="hibernation_instruments")if(s==="c"){const a=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),a.configure({subject:"first_signal",mode:"hibernation",frameAlignment:"right",transparentBg:!1,zeissTint:.62}),a.setSpectralMode(this.cosmicSpectral),a.setVoicePulseEnabled(!1),a.setActive(!0)}else{const a={0:"instrument_zeiss",a:"instrument_solar_brass",b:"instrument_zeiss_brass_arc",d:"instrument_cryo_frost"};this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setKind(a[s]??"instrument_zeiss_brass_arc")}const o=this.stageId==="overseer_wakeup"||this.stageId==="sibling_comms"||this.stageId==="dialogue_dream";this.root.classList.toggle("has-right-ribbon",o),this.ambience.setMood(t.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.walkHintEl.classList.toggle("is-hidden",!i||this.hudHidden),this.touchWalkBtn.classList.toggle("is-hidden",!i||this.hudHidden),this.updateSplitHandleUi(i),this.syncBrowserUrl(),this.renderStageOverlay(),this.renderChrome()}resolveWalkScene(e,t){const i=t==="e"?"observatory_garden":t==="f"?"hourglass_vault":t==="g"?"prism_labyrinth":t==="h"?"archive_nebula":null;return e==="dream_hub"?{layout:"open_hub",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"drowned_cathedral":"eclipse_ruins")}:e==="dream_walk_kitchen"?{layout:"pilgrimage_kitchen",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"liminal_nocturne":"eclipse_ruins")}:e==="dream_walk_mirror"?{layout:"pilgrimage_mirror",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"drowned_cathedral":"eclipse_ruins")}:{layout:"pilgrimage_threshold",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"liminal_nocturne":"eclipse_ruins")}}handleSplitMove(e){if(!this.draggingSplit)return;const t=this.root.getBoundingClientRect();t.width<=0||(this.splitX=Math.max(.08,Math.min(.92,(e.clientX-t.left)/t.width)),this.walkEngine?.setSplitCompare(this.splitX,this.blendModeOn&&this.splitLeftFilter!=="raw"),this.updateSplitHandleUi(!0))}updateSplitHandleUi(e){const t=e&&this.splitCompareOn&&!(this.blendModeOn&&this.splitLeftFilter!=="raw");if(this.splitHandleEl.classList.toggle("is-hidden",!t),t){this.splitHandleEl.style.left=`${(this.splitX*100).toFixed(2)}%`;const s=this.splitHandleEl.querySelector(".vs-split-left"),i=this.splitHandleEl.querySelector(".vs-split-right"),o=this.splitLeftFilter==="raw"?"CLEAN 3D":Le.find(r=>r.id===this.splitLeftFilter)?.label.toUpperCase()??"LEFT",a=Le.find(r=>r.id===this.filterId)?.label.toUpperCase()??"PSYCHEDELIC";s&&(s.textContent=o),i&&(i.textContent=a)}}renderStageOverlay(){this.stageOverlay.innerHTML=Po({stageId:this.stageId,variant:this.variant,humanityPct:this.humanityPct,personaId:this.personaId,voicePulse:this.voicePulse})}renderChrome(){const e=pe(this.stageId),t=this.storeData[this.stageId],s=e.variants.find(a=>a.key===this.variant)??e.variants[0],i=t?.pick===this.variant,o=!!t?.notes?.[this.variant]?.trim();this.dockEl.classList.toggle("is-hidden",this.hudHidden),this.restoreHudBtn.classList.toggle("is-visible",this.hudHidden),this.infoCardEl.classList.toggle("is-hidden",this.hudHidden),this.controlsRailEl.classList.toggle("is-hidden",this.hudHidden),this.dockEl.innerHTML=`
      <button class="vs-dock-btn" data-act="board" type="button" title="All stages & export (V)">STAGES (${String(e.index).padStart(2,"0")}/${Oe.length})</button>
      <button class="vs-dock-btn is-opus-btn" data-act="opus" type="button" title="Jump to Curated Highlights & 12 Trippy Lab Recipes">★ SHOWCASE</button>
      <button class="vs-dock-btn is-opus-btn ${this.cinemaTourOn?"is-active":""}" data-act="cinema-tour" type="button" title="Launch live real-time WebGL2 Cinema Tour across 8 curated highlights (E)">🎬 TOUR</button>
      <button class="vs-dock-btn is-icon" data-act="prev-stage" type="button" title="Previous stage">‹</button>
      <span class="vs-dock-stage-title">${e.title}</span>
      <button class="vs-dock-btn is-icon" data-act="next-stage" type="button" title="Next stage">›</button>
      <span class="vs-dock-sep"></span>
      <div class="vs-variant-pills">
        ${e.variants.map(a=>{const r=t?.pick===a.key?'<span class="vs-star-dot">★</span>':"";return`<button class="vs-variant-pill ${a.key===this.variant?"is-current":""}" data-variant="${a.key}" type="button" title="${a.name}">${a.badge}${r}</button>`}).join("")}
      </div>
      <span class="vs-dock-sep"></span>
      <button class="vs-dock-btn ${i?"is-picked is-active":""}" data-act="pick" type="button" title="Star / Pick variant (P)">${i?"★ PICKED":"☆ PICK"}</button>
      <button class="vs-dock-btn ${o?"is-active":""}" data-act="note" type="button" title="Write note on this look (N)">${o?"✎ NOTE":"NOTE"}</button>
      <button class="vs-dock-btn is-icon ${this.linkCopiedText?"is-active":""}" data-act="copy-link" type="button" title="Copy shareable deep-link to this exact scene & filter">${this.linkCopiedText||"LINK"}</button>
      <button class="vs-dock-btn is-icon" data-act="snap" type="button" title="Download a full-res PNG snapshot of the live WebGL frame">SNAP</button>
      <button class="vs-dock-btn is-icon ${this.ambience.isEnabled()?"is-active":""}" data-act="sound" type="button" title="Toggle ambient D-Lydian space-dream drone">${this.ambience.isEnabled()?"♪ ON":"♪"}</button>
      <button class="vs-dock-btn is-icon" data-act="hide" type="button" title="Hide Studio UI (H)">HIDE</button>
    `,this.dockEl.querySelectorAll("[data-variant]").forEach(a=>{a.addEventListener("click",()=>this.setVariant(a.dataset.variant))}),this.dockEl.querySelector('[data-act="board"]')?.addEventListener("click",()=>this.openModal("board")),this.dockEl.querySelector('[data-act="opus"]')?.addEventListener("click",()=>this.openModal("board")),this.dockEl.querySelector('[data-act="cinema-tour"]')?.addEventListener("click",()=>this.setCinemaTour(!this.cinemaTourOn)),this.dockEl.querySelector('[data-act="prev-stage"]')?.addEventListener("click",()=>this.stepStage(-1)),this.dockEl.querySelector('[data-act="next-stage"]')?.addEventListener("click",()=>this.stepStage(1)),this.dockEl.querySelector('[data-act="pick"]')?.addEventListener("click",()=>this.togglePick()),this.dockEl.querySelector('[data-act="note"]')?.addEventListener("click",()=>this.openModal("note")),this.dockEl.querySelector('[data-act="copy-link"]')?.addEventListener("click",()=>this.copyDeepLink()),this.dockEl.querySelector('[data-act="snap"]')?.addEventListener("click",()=>this.downloadSnapshot()),this.dockEl.querySelector('[data-act="sound"]')?.addEventListener("click",()=>{this.ambience.toggle(),this.ambience.setMood(e.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.renderChrome()}),this.dockEl.querySelector('[data-act="hide"]')?.addEventListener("click",()=>this.toggleHud(!0)),this.infoCardEl.innerHTML=`
      <div class="vs-info-top">
        <span class="vs-info-badges">
          <span class="vs-origin-badge is-${s.origin}">${s.origin}</span>
          ${s.blendTag?`<span class="vs-blend-badge">${s.blendTag}</span>`:""}
        </span>
        <span class="vs-info-keys" style="font-family:ui-monospace,monospace;font-size:9px;color:rgba(216,214,210,0.56);">[ / ] · P · V</span>
      </div>
      <h3 class="vs-info-name">${s.badge} · ${s.name}</h3>
      <p class="vs-info-summary">${s.summary}</p>
    `,this.renderControlsRail()}renderControlsRail(){const e=pe(this.stageId),t=[];if(e.supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){const p=Le.filter(u=>u.category==="clean"),c=Le.filter(u=>u.category==="psychedelic"),v=c.slice(0,5),g=c.slice(5),f=Le.find(u=>u.id===this.filterId);t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Psychedelic 1–5</span>
          ${v.map(u=>`<button class="vs-chip is-psych ${u.id===this.filterId?"is-active":""}" data-filter="${u.id}" type="button" title="${u.shortDesc}">${u.label}</button>`).join("")}
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Trippy Lab 6–12</span>
          ${g.map(u=>`<button class="vs-chip is-psych ${u.id===this.filterId?"is-active":""}" data-filter="${u.id}" type="button" title="${u.shortDesc}">${u.label}</button>`).join("")}
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Clean Ref</span>
          ${p.map(u=>`<button class="vs-chip ${u.id===this.filterId?"is-active":""}" data-filter="${u.id}" type="button" title="${u.shortDesc}">${u.label}</button>`).join("")}
          <span class="vs-control-sep"></span>
          <span class="vs-control-label">Intensity</span>
          <span class="vs-slider-wrap">
            <input id="vs-intensity-slider" type="range" min="0" max="100" step="1" value="${Math.round(this.filterIntensity*100)}" />
            <span class="vs-slider-val" id="vs-intensity-val">${Math.round(this.filterIntensity*100)}%</span>
          </span>
          <button class="vs-chip is-compare ${this.splitCompareOn?"is-active":""}" data-act="toggle-split" type="button" title="Compare Clean 3D or another filter (left) vs active filter (right) (X)">${this.splitCompareOn?"⇆ Split ON":"⇆ Split (X)"}</button>
          <button class="vs-chip is-psych ${this.loupeOn?"is-active":""}" data-act="toggle-loupe" type="button" title="Move a circular Zeiss optical lens over Clean 3D to peer directly into the active psychedelic filter (O)">${this.loupeOn?"◉ Loupe ON":"◉ Loupe (O)"}</button>
          ${this.splitCompareOn?`<select class="vs-select-chip" id="vs-left-filter" aria-label="Left split-compare filter" title="Pick what appears on the left side of the split compare">
                  <option value="raw" ${this.splitLeftFilter==="raw"?"selected":""}>Left: Clean 3D</option>
                  ${Le.map(u=>`<option value="${u.id}" ${this.splitLeftFilter===u.id?"selected":""}>Left: ${u.label}</option>`).join("")}
                </select>${this.splitLeftFilter!=="raw"?`<button class="vs-chip is-compare" data-act="swap-split" type="button" title="Swap left and right split filters">⇄ Swap</button>
                       <button class="vs-chip is-psych ${this.blendModeOn?"is-active":""}" data-act="toggle-blend" type="button" title="Fuse both filters full-frame instead of split-screen wipe">${this.blendModeOn?"⚗ Blend ON":"⚗ Blend"}</button>${this.blendModeOn?`<span class="vs-slider-wrap" title="Scrub full-frame Alchemy blend ratio between Left and Right filters">
                                <input id="vs-blend-slider" type="range" min="5" max="95" step="1" value="${Math.round(this.splitX*100)}" />
                                <span class="vs-slider-val" id="vs-blend-val">${Math.round(this.splitX*100)}%</span>
                              </span>`:""}`:""}`:""}
          <button class="vs-chip is-compare ${this.autoGlideOn?"is-active":""}" data-act="toggle-glide" type="button" title="Hands-free cinematic walk & look (C)">${this.autoGlideOn?"❚❚ Glide ON":"▶ Auto-Glide (C)"}</button>
          <button class="vs-chip is-psych ${this.filterTourOn?"is-active":""}" data-act="toggle-filter-tour" type="button" title="Auto-glide and cycle all 9 organic-psychedelic filters every 6s (T)">${this.filterTourOn?"❚❚ Filter Tour":"✦ Filter Tour (T)"}</button>
        </div>
        ${f?`<div class="vs-filter-caption">${f.shortDesc}</div>`:""}
      `);const b=this.walkEngine?.getLandmarks()??[];b.length>0&&t.push(`
          <div class="vs-control-row">
            <span class="vs-control-label">Jump To</span>
            ${b.map(u=>`<button class="vs-chip" data-landmark="${u.id}" type="button">${u.label}</button>`).join("")}
          </div>
          <div class="vs-control-row">
            <span class="vs-control-label">Dream FX</span>
            <select class="vs-select-chip" id="vs-atmos-fx" aria-label="3D Dream Atmosphere Phenomenon" title="Layer surreal 3D phenomena over any biome and filter">
              ${es.map(u=>`<option value="${u.id}" ${this.atmosphereFx===u.id?"selected":""}>${u.label}</option>`).join("")}
            </select>
            <select class="vs-select-chip" id="vs-prism-fold" aria-label="Optical Lens Kaleidoscope Fold" title="Bend peripheral dream geometry into a 3-fold prism, 6-fold mandala, or Escher double horizon (G)">
              ${Sa.map(u=>`<option value="${u.id}" ${this.prismFold===u.id?"selected":""}>${u.label}</option>`).join("")}
            </select>
            <select class="vs-select-chip" id="vs-cam-rig" aria-label="3D Camera Levitation Height" title="Switch camera altitude between Grounded Walk, Lucid Levitation, and Aerial Cathedral Crane (L)">
              <option value="eye" ${this.camRigMode==="eye"?"selected":""}>Cam: Eye</option>
              <option value="levitate" ${this.camRigMode==="levitate"?"selected":""}>Cam: ☁ Levitate</option>
              <option value="aerial" ${this.camRigMode==="aerial"?"selected":""}>Cam: ✦ Aerial</option>
            </select>
            <select class="vs-select-chip" id="vs-time-scale" aria-label="Dream Time Dilation" title="Dilate or completely freeze falling rain, koi, and aurora while still walking freely (Z toggles Freeze)">
              <option value="1" ${Math.abs(this.timeScale-1)<.05?"selected":""}>Time: 1.0×</option>
              <option value="0.25" ${Math.abs(this.timeScale-.25)<.05?"selected":""}>Time: 0.25× Lucid</option>
              <option value="2.2" ${Math.abs(this.timeScale-2.2)<.05?"selected":""}>Time: 2.2× Hyper</option>
              <option value="0" ${this.timeScale===0?"selected":""}>Time: ⏸ Frozen</option>
            </select>
            <button class="vs-chip is-psych" data-act="memory-pulse" type="button" title="Send a 3D spherical memory resonance wave across the room (M or click water)">✦ Pulse (M)</button>
            <button class="vs-chip is-psych ${this.chromaDriftOn?"is-active":""}" data-act="toggle-chroma-drift" type="button" title="Continuous luminance-preserving harmonic hue drift across the dreamworld (U)">${this.chromaDriftOn?"🌈 Drift ON":"🌈 Chroma Drift (U)"}</button>
            <button class="vs-chip is-psych ${this.dreamWarpOn?"is-active":""}" data-act="toggle-warp" type="button" title="Hypnotic Vertigo FOV breathing, liquid roll & organic horizon sway (B)">${this.dreamWarpOn?"🌀 Warp ON":"🌀 Dream Warp (B)"}</button>
            <button class="vs-chip is-psych" data-act="remix-trip" type="button" title="Generate a fresh harmonic combination of biome, blended filters, and 3D phenomenon (R)">🎲 Remix (R)</button>
            ${this.stageId==="dream_hub"||this.stageId==="dream_walk_threshold"?`<button class="vs-chip is-danger ${this.mirrorPruned?"is-active":""}" data-act="toggle-prune" type="button" title="Dissolve the Mirror shrine and step permanent Warmth H% down by -18% (K)">${this.mirrorPruned?"↺ Restore (90%)":"✂ Prune (-18% H)"}</button>`:""}
          </div>
        `)}if(e.supportsOverseerPhase&&t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Briefing Phase</span>
          ${ut.map(p=>`<button class="vs-chip ${p.id===this.overseerPhase?"is-active":""}" data-phase="${p.id}" type="button">${p.label}</button>`).join("")}
          ${this.variant!=="0"?'<button class="vs-chip" data-act="replay-bloom" type="button">↻ Replay Point → Black Hole</button>':""}
          <button class="vs-chip is-compare ${this.autoTourPhases?"is-active":""}" data-act="toggle-phase-tour" type="button">${this.autoTourPhases?"❚❚ Tour ON":"▶ Auto-Tour Phases"}</button>
        </div>
      `),e.supportsPosture){const p=Co[this.personaId];t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Portrait</span>
          <button class="vs-chip ${this.personaId==="phantom_spouse"?"is-active":""}" data-persona="phantom_spouse" type="button">Spouse · Kitchen</button>
          <button class="vs-chip ${this.personaId==="phantom_upload_witness"?"is-active":""}" data-persona="phantom_upload_witness" type="button">Intake · Clinic</button>
          <button class="vs-chip ${this.personaId==="phantom_younger_self"?"is-active":""}" data-persona="phantom_younger_self" type="button">Younger Self · Mirror</button>
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Posture Glaze</span>
          ${p.map(c=>`<button class="vs-chip ${c===this.postureKey?"is-active":""}" data-posture="${c}" type="button">${c}</button>`).join("")}
        </div>
      `)}const i=[];if(e.supportsWarmth&&i.push(`
        <span class="vs-control-label">Warmth H%</span>
        <span class="vs-slider-wrap">
          <input id="vs-warmth-slider" type="range" min="18" max="100" step="1" value="${this.humanityPct}" />
          <span class="vs-slider-val" id="vs-warmth-val">${this.humanityPct}%</span>
        </span>
      `),(this.stageId==="title"&&(this.variant==="a"||this.variant==="b"||this.variant==="c")||this.stageId==="overseer_wakeup"&&this.variant!=="0"||this.stageId==="sibling_comms"&&(this.variant==="a"||this.variant==="b"||this.variant==="d")||this.stageId==="hibernation_instruments"&&this.variant==="c")&&i.push(`
        <button class="vs-chip is-psych" data-act="relativistic-flare" type="button" title="Launch an infalling plasma knot spiraling into the event horizon & photon ring (F)">✦ Relativistic Flare (F)</button>
        <select class="vs-select-chip" id="vs-cosmic-spectral" aria-label="Black Hole Spectral Band" title="Shift the Black Hole accretion & corona across scientific and trippy spectral bands">
          <option value="default" ${this.cosmicSpectral==="default"?"selected":""}>Band: Default</option>
          <option value="infrared" ${this.cosmicSpectral==="infrared"?"selected":""}>Band: JWST Infrared</option>
          <option value="cherenkov" ${this.cosmicSpectral==="cherenkov"?"selected":""}>Band: Cherenkov Violet</option>
          <option value="solarized" ${this.cosmicSpectral==="solarized"?"selected":""}>Band: Solarized Corona</option>
          <option value="biolum_abyss" ${this.cosmicSpectral==="biolum_abyss"?"selected":""}>Band: Bioluminescent Abyss</option>
          <option value="ultraviolet_x" ${this.cosmicSpectral==="ultraviolet_x"?"selected":""}>Band: Chandra X-Ray Jets</option>
        </select>
      `),e.supportsVoicePulse&&i.push(`
        <button class="vs-chip ${this.voicePulse?"is-active":""}" data-act="toggle-voice" type="button">${this.voicePulse?"● Voice Pulse ON":"○ Voice Pulse OFF"}</button>
      `),i.length>0&&t.push(`<div class="vs-control-row">${i.join("")}</div>`),t.length===0){this.controlsRailEl.classList.add("is-hidden"),this.controlsRailEl.innerHTML="";return}this.controlsRailEl.classList.toggle("is-hidden",this.hudHidden),this.controlsRailEl.innerHTML=t.join(""),this.controlsRailEl.querySelectorAll("[data-filter]").forEach(p=>{p.addEventListener("click",()=>{const c=p.dataset.filter;this.filterId=c;const v=this.storeData[this.stageId]??={notes:{}};v.preferredFilter=c,v.preferredIntensity=this.filterIntensity,Ot(this.storeData),this.walkEngine?.setFilter(c),this.ambience.setFilter(c),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()})}),this.controlsRailEl.querySelector("#vs-left-filter")?.addEventListener("change",p=>{const c=p.target.value;this.splitLeftFilter=c,c==="raw"&&(this.blendModeOn=!1),this.walkEngine?.setSplitLeftFilter(c),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0,this.splitCompareOn&&this.blendModeOn&&c!=="raw"),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="swap-split"]')?.addEventListener("click",()=>{if(this.splitLeftFilter==="raw")return;const p=this.filterId;this.filterId=this.splitLeftFilter,this.splitLeftFilter=p,this.walkEngine?.setFilter(this.filterId),this.walkEngine?.setSplitLeftFilter(this.splitLeftFilter),this.ambience.setFilter(this.filterId),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-blend"]')?.addEventListener("click",()=>{this.splitLeftFilter!=="raw"&&(this.blendModeOn=!this.blendModeOn,this.walkEngine?.setSplitCompare(this.splitX,this.blendModeOn),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail())});const a=this.controlsRailEl.querySelector("#vs-blend-slider"),r=this.controlsRailEl.querySelector("#vs-blend-val");a?.addEventListener("input",()=>{const p=Number(a.value);this.splitX=p/100,r&&(r.textContent=`${p}%`),this.walkEngine?.setSplitCompare(this.splitX,!0),this.syncBrowserUrl()}),this.controlsRailEl.querySelector('[data-act="remix-trip"]')?.addEventListener("click",()=>{this.remixTrippyScene()}),this.controlsRailEl.querySelector("#vs-atmos-fx")?.addEventListener("change",p=>{const c=p.target.value;this.atmosphereFx=c,this.walkEngine?.setAtmosphereFx(c),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-prism-fold")?.addEventListener("change",p=>{const c=Number(p.target.value);this.prismFold=c,this.walkEngine?.setPrismFold(c),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-cam-rig")?.addEventListener("change",p=>{const c=p.target.value;this.camRigMode=c,this.walkEngine?.setCameraRigMode(c),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-time-scale")?.addEventListener("change",p=>{const c=Number(p.target.value);this.timeScale=Number.isFinite(c)?c:1,this.walkEngine?.setTimeScale(this.timeScale),this.syncBrowserUrl()});const l=this.controlsRailEl.querySelector("#vs-intensity-slider"),d=this.controlsRailEl.querySelector("#vs-intensity-val");l?.addEventListener("input",()=>{const p=Number(l.value);this.filterIntensity=p/100,d&&(d.textContent=`${p}%`),this.walkEngine?.setIntensity(this.filterIntensity);const c=this.storeData[this.stageId]??={notes:{}};c.preferredIntensity=this.filterIntensity,Ot(this.storeData)}),this.controlsRailEl.querySelector('[data-act="toggle-split"]')?.addEventListener("click",()=>{this.toggleSplitCompare()}),this.controlsRailEl.querySelector('[data-act="toggle-loupe"]')?.addEventListener("click",()=>{this.loupeOn=!this.loupeOn,this.loupeOn&&(this.splitCompareOn=!1),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0,!1),this.walkEngine?.setLoupeMode(this.loupeOn),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-glide"]')?.addEventListener("click",()=>{this.toggleAutoGlide()}),this.controlsRailEl.querySelector('[data-act="toggle-filter-tour"]')?.addEventListener("click",()=>{this.setFilterTour(!this.filterTourOn)}),this.controlsRailEl.querySelector('[data-act="memory-pulse"]')?.addEventListener("click",()=>{this.triggerMemoryPulse(!1)}),this.controlsRailEl.querySelector('[data-act="toggle-warp"]')?.addEventListener("click",()=>{this.dreamWarpOn=!this.dreamWarpOn,this.walkEngine?.setDreamWarp(this.dreamWarpOn),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-chroma-drift"]')?.addEventListener("click",()=>{this.chromaDriftOn=!this.chromaDriftOn,this.walkEngine?.setChromaDrift(this.chromaDriftOn),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-landmark]").forEach(p=>{p.addEventListener("click",()=>{this.walkEngine?.teleportTo(p.dataset.landmark)})}),this.controlsRailEl.querySelector('[data-act="toggle-prune"]')?.addEventListener("click",()=>{this.runPruneRitual()}),this.controlsRailEl.querySelectorAll("[data-phase]").forEach(p=>{p.addEventListener("click",()=>{this.overseerPhase=p.dataset.phase,this.overseerPhase==="aperture_open"&&this.ambience.playOpticalAperture(),this.activateCurrentStage(!1)})}),this.controlsRailEl.querySelector('[data-act="replay-bloom"]')?.addEventListener("click",()=>{this.overseerPhase="point_bloom",this.cosmic?.replayColdStartBloom(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-phase-tour"]')?.addEventListener("click",()=>{this.setPhaseTour(!this.autoTourPhases)}),this.controlsRailEl.querySelectorAll("[data-persona]").forEach(p=>{p.addEventListener("click",()=>{this.personaId=p.dataset.persona,this.postureKey="base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.renderStageOverlay(),this.renderControlsRail()})}),this.controlsRailEl.querySelectorAll("[data-posture]").forEach(p=>{p.addEventListener("click",()=>{this.postureKey=p.dataset.posture??"base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderControlsRail()})});const h=this.controlsRailEl.querySelector("#vs-warmth-slider"),m=this.controlsRailEl.querySelector("#vs-warmth-val");h?.addEventListener("input",()=>{this.cancelWarmthAnim(),this.humanityPct=Number(h.value),m&&(m.textContent=`${this.humanityPct}%`),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.ambience.setMood(e.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.renderStageOverlay()}),this.controlsRailEl.querySelector('[data-act="relativistic-flare"]')?.addEventListener("click",()=>{this.triggerRelativisticFlare()}),this.controlsRailEl.querySelector("#vs-cosmic-spectral")?.addEventListener("change",p=>{const c=p.target.value;this.cosmicSpectral=c,this.cosmic?.setSpectralMode(c)}),this.controlsRailEl.querySelector('[data-act="toggle-voice"]')?.addEventListener("click",()=>{this.voicePulse=!this.voicePulse,this.cosmic?.setVoicePulseEnabled(this.voicePulse),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.renderStageOverlay(),this.renderControlsRail()})}togglePick(){const e=this.storeData[this.stageId]??={notes:{}};e.pick===this.variant?delete e.pick:(e.pick=this.variant,pe(this.stageId).supportsEerieFilter&&(e.preferredFilter=this.filterId,e.preferredIntensity=this.filterIntensity)),Ot(this.storeData),this.renderChrome()}stepStage(e){const t=Oe.findIndex(i=>i.id===this.stageId),s=Oe[(t+e+Oe.length)%Oe.length];this.setStage(s.id)}stepVariant(e){const t=pe(this.stageId),s=t.variants.findIndex(o=>o.key===this.variant),i=t.variants[(s+e+t.variants.length)%t.variants.length];this.setVariant(i.key)}toggleHud(e){this.hudHidden=e,this.renderChrome();const s=pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.walkHintEl.classList.toggle("is-hidden",!s||this.hudHidden),this.touchWalkBtn.classList.toggle("is-hidden",!s||this.hudHidden)}syncBrowserUrl(){try{const e=pe(this.stageId),t=Ea({stageId:this.stageId,variant:this.variant,supportsWalk:e.supportsWalk,supportsOverseerPhase:e.supportsOverseerPhase,supportsWarmth:e.supportsWarmth,filterId:this.filterId,leftFilterId:this.splitLeftFilter,intensity:this.filterIntensity,splitCompareOn:this.splitCompareOn,splitX:this.splitX,blendModeOn:this.blendModeOn,loupeOn:this.loupeOn,timeScale:this.timeScale,atmosphereFx:this.atmosphereFx,prismFold:this.prismFold,camRigMode:this.camRigMode,chromaDriftOn:this.chromaDriftOn,hueShiftDeg:this.hueShiftDeg,dreamWarpOn:this.dreamWarpOn,humanityPct:this.humanityPct,overseerPhase:this.overseerPhase});window.history.replaceState(null,"",`${window.location.pathname}${t}`)}catch{}}copyDeepLink(){this.syncBrowserUrl();const e=window.location.href;navigator.clipboard?.writeText(e).catch(()=>{}),this.linkCopiedText="✓ URL",this.linkCopiedTimer!==null&&window.clearTimeout(this.linkCopiedTimer),this.linkCopiedTimer=window.setTimeout(()=>{this.linkCopiedText="",this.renderChrome()},1800),this.renderChrome()}showEchoToast(e){const t=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");this.echoToastEl.innerHTML=`
      <div class="vs-echo-tag">${t(e.tag)}</div>
      <div class="vs-echo-title">${t(e.title)}</div>
      <div class="vs-echo-whisper">“${t(e.whisper)}”</div>
    `,this.echoToastEl.classList.add("is-visible"),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.echoTimer=window.setTimeout(()=>{this.echoToastEl.classList.remove("is-visible")},4600)}openModal(e){this.modalKind=e,this.copyStatusText="",this.modalBackdropEl.classList.remove("is-hidden"),this.renderModal()}closeModal(){this.modalKind="",this.modalBackdropEl.classList.add("is-hidden"),this.modalBackdropEl.innerHTML="",this.renderChrome()}renderModal(){if(this.modalKind==="note"){const a=pe(this.stageId),r=a.variants.find(m=>m.key===this.variant)??a.variants[0],l=this.storeData[this.stageId]??={notes:{}},d=l.notes[this.variant]??"";this.modalBackdropEl.innerHTML=`
        <section class="vs-modal is-note">
          <div class="vs-modal-head">
            <h2>Direction Note · ${a.title}</h2>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE (ESC)</button>
          </div>
          <div class="vs-modal-body">
            <div style="font-family:ui-monospace,monospace;font-size:11px;color:#f4b770;">
              VARIANT ${r.badge} · ${r.name}
            </div>
            <textarea class="vs-note-textarea" id="vs-note-input" placeholder="e.g., Keep this black hole corona, dial down grain slightly, pair with Submerged Glass filter…"></textarea>
          </div>
          <div class="vs-modal-foot">
            <span>Auto-saved in browser localStorage</span>
            <div style="display:flex;gap:8px;">
              <button class="vs-dock-btn" data-m="board" type="button">ALL STAGES</button>
              <button class="vs-dock-btn is-active" data-m="close" type="button">DONE</button>
            </div>
          </div>
        </section>
      `;const h=this.modalBackdropEl.querySelector("#vs-note-input");h&&(h.value=d,h.focus(),h.addEventListener("input",()=>{l.notes[this.variant]=h.value,Ot(this.storeData)})),this.modalBackdropEl.querySelectorAll('[data-m="close"]').forEach(m=>m.addEventListener("click",()=>this.closeModal())),this.modalBackdropEl.querySelector('[data-m="board"]')?.addEventListener("click",()=>this.openModal("board"));return}const e=new Map;for(const a of Oe){const r=e.get(a.groupLabel)??[];r.push(a),e.set(a.groupLabel,r)}const t=Oe.filter(a=>!!this.storeData[a.id]?.pick).length,s=[...e.entries()].map(([a,r])=>`
        <div>
          <div class="vs-board-group-title">${a}</div>
          <div class="vs-board-grid">
            ${r.map(l=>{const d=this.storeData[l.id],h=d?.pick?l.variants.find(p=>p.key===d.pick):null,m=d?.notes&&Object.values(d.notes).some(p=>!!p?.trim());return`
                  <button class="vs-board-item ${l.id===this.stageId?"is-current":""}" data-jump="${l.id}" type="button">
                    <div class="vs-board-item-top">
                      <span>${String(l.index).padStart(2,"0")} · ${l.variants.length} VARIANTS</span>
                      <span>${m?"✎ NOTE":""}</span>
                    </div>
                    <div class="vs-board-item-title">${l.title}</div>
                    <div class="vs-board-item-pick">${h?`★ ${h.badge} · ${h.name}`:"— Not picked yet"}</div>
                  </button>
                `}).join("")}
          </div>
        </div>
      `).join(""),i=`
      <div>
        <div class="vs-board-group-title">★ CLAUDE OPUS CURATED TRAILER PICKS (1-CLICK JUMP)</div>
        <div class="vs-board-grid">
          ${oi.map(a=>`
            <button class="vs-board-item is-opus" data-opus="${a.rank}" type="button">
              <div class="vs-board-item-top">
                <span>${a.chapterTag}</span>
                <span>${a.filter?a.filter.replace(/_/g," "):`VARIANT ${a.variant.toUpperCase()}`}</span>
              </div>
              <div class="vs-board-item-title">${a.title}</div>
              <div class="vs-board-item-quote">“${a.quote}”</div>
            </button>
          `).join("")}
        </div>
      </div>
    `,o=`
      <div>
        <div class="vs-board-group-title">✦ TRIPPY LAB · ${Qt.length} CURATED ALCHEMY RECIPES (FILTERS 6–9 · BLENDS · PRISM FOLDS · SPECTRAL HORIZON)</div>
        <div class="vs-board-grid">
          ${Qt.map(a=>`
            <button class="vs-board-item is-opus" data-trippy="${a.rank}" type="button">
              <div class="vs-board-item-top">
                <span>${a.tag}</span>
                <span>${a.leftFilter?"ALCHEMY BLEND":a.filter.replace(/_/g," ")}</span>
              </div>
              <div class="vs-board-item-title">${a.title}</div>
              <div class="vs-board-item-quote">${a.note}</div>
            </button>
          `).join("")}
        </div>
      </div>
    `;this.modalBackdropEl.innerHTML=`
      <section class="vs-modal">
        <div class="vs-modal-head">
          <h2>Visual Direction Studio · Instance-1419 × Afterlight</h2>
          <div style="display:flex;gap:8px;">
            <button class="vs-dock-btn" data-m="copy" type="button">${this.copyStatusText||"COPY MARKDOWN"}</button>
            <button class="vs-dock-btn is-active" data-m="export" type="button">DOWNLOAD .MD ↓</button>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE</button>
          </div>
        </div>
        <div class="vs-modal-body">${o}${i}${s}</div>
        <div class="vs-modal-foot">
          <span>${t} / ${Oe.length} stages picked · Live game runtime untouched</span>
          <a class="vs-dock-btn" href="?" style="text-decoration:none;">EXIT TO LIVE GAME ↗</a>
        </div>
      </section>
    `,this.modalBackdropEl.querySelectorAll("[data-trippy]").forEach(a=>{a.addEventListener("click",()=>{const r=Number(a.dataset.trippy),l=Qt.find(d=>d.rank===r);l&&(this.closeModal(),this.applyTrippyRecipe(l))})}),this.modalBackdropEl.querySelectorAll("[data-opus]").forEach(a=>{a.addEventListener("click",()=>{const r=Number(a.dataset.opus),l=oi.find(d=>d.rank===r);l&&(this.closeModal(),this.applyOpusPreset(l))})}),this.modalBackdropEl.querySelectorAll("[data-jump]").forEach(a=>{a.addEventListener("click",()=>{const r=a.dataset.jump;this.closeModal(),this.setStage(r)})}),this.modalBackdropEl.querySelector('[data-m="close"]')?.addEventListener("click",()=>this.closeModal()),this.modalBackdropEl.querySelector('[data-m="export"]')?.addEventListener("click",()=>this.downloadMarkdown()),this.modalBackdropEl.querySelector('[data-m="copy"]')?.addEventListener("click",()=>{const a=ri(this.storeData);navigator.clipboard?.writeText(a).then(()=>{this.copyStatusText="✓ COPIED",this.renderModal()})})}applyTrippyRecipe(e){this.stageId=e.stageId,this.variant=e.variant,this.filterId=e.filter,this.filterIntensity=e.intensity,this.humanityPct=e.warmthPct,this.atmosphereFx=e.atmosphereFx??"none",this.prismFold=e.prismFold??0,this.camRigMode=e.camRigMode??"eye",this.chromaDriftOn=!!e.chromaDrift,this.hueShiftDeg=0,this.dreamWarpOn=!!e.dreamWarp,this.cosmicSpectral=e.cosmicSpectral??"default",e.leftFilter?(this.splitCompareOn=!0,this.splitLeftFilter=e.leftFilter,this.splitX=e.blendMix??.5,this.blendModeOn=!0):(this.splitCompareOn=!1,this.blendModeOn=!1),this.activateCurrentStage(!1),e.cosmicSpectral&&this.cosmic?.setSpectralMode(e.cosmicSpectral),this.showEchoToast({tag:`TRIPPY LAB · ${e.tag}`,title:e.title,whisper:e.note})}applyOpusPreset(e){this.stageId=e.stageId,this.variant=e.variant,this.splitCompareOn=!1,this.blendModeOn=!1,this.atmosphereFx="none",this.prismFold=0,this.camRigMode="eye",this.chromaDriftOn=!1,this.hueShiftDeg=0,this.dreamWarpOn=!1,this.cosmicSpectral="default",typeof e.warmthPct=="number"&&(this.humanityPct=e.warmthPct),e.filter&&(this.filterId=e.filter),typeof e.intensity=="number"&&(this.filterIntensity=e.intensity),e.stageId==="dialogue_dream"&&(this.personaId="phantom_spouse",this.postureKey="base"),this.activateCurrentStage(!1),e.landmark&&this.walkEngine?.teleportTo(e.landmark)}downloadMarkdown(){const e=ri(this.storeData),t=new Blob([e],{type:"text/markdown;charset=utf-8"}),s=URL.createObjectURL(t),i=document.createElement("a");i.href=s,i.download="instance-1419-visual-direction.md",i.click(),window.setTimeout(()=>URL.revokeObjectURL(s),3e3)}toggleSplitCompare(){pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.splitCompareOn=!this.splitCompareOn,this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0),this.updateSplitHandleUi(!0),this.renderControlsRail())}setPhaseTour(e){this.autoTourPhases=e,this.phaseTourTimer!==null&&(window.clearInterval(this.phaseTourTimer),this.phaseTourTimer=null),e&&(this.phaseTourTimer=window.setInterval(()=>{if(this.stageId!=="overseer_wakeup"){this.setPhaseTour(!1);return}const t=ut.findIndex(i=>i.id===this.overseerPhase),s=ut[(t+1)%ut.length];this.overseerPhase=s.id,this.activateCurrentStage(!1),s.id==="point_bloom"&&this.cosmic?.replayColdStartBloom()},4500)),this.renderControlsRail()}toggleAutoGlide(){pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.autoGlideOn=!this.autoGlideOn,this.walkEngine?.setAutoGlide(this.autoGlideOn),this.renderControlsRail())}setFilterTour(e){const s=pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");if(!(e&&!s)){if(this.filterTourOn=e,this.filterTourTimer!==null&&(window.clearInterval(this.filterTourTimer),this.filterTourTimer=null),e){this.autoGlideOn||(this.autoGlideOn=!0,this.walkEngine?.setAutoGlide(!0));const i=Le.filter(o=>o.category==="psychedelic");this.filterTourTimer=window.setInterval(()=>{if(!pe(this.stageId).supportsWalk||this.stageId==="dream_hub"&&this.variant==="0"){this.setFilterTour(!1);return}const a=i.findIndex(l=>l.id===this.filterId),r=i[(a+1)%i.length];this.filterId=r.id,this.walkEngine?.setFilter(r.id),this.syncBrowserUrl(),this.showEchoToast({tag:"5-FILTER TOUR",title:r.label,whisper:r.shortDesc}),this.renderControlsRail()},6e3)}this.renderControlsRail()}}selectFilterByHotkey(e){if(!(pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")))return!1;const o={0:"filmic_clean",1:"oneiric_mikoshi",2:"impasto_reverie",3:"opaline_mirage",4:"lucid_palimpsest",5:"velvet_phosphene",6:"shimmer_refraction",7:"kintsugi_cyanotype",8:"abyssal_stargate",9:"melting_solarium","-":"bioluminescent_sumie","=":"stained_glass_caustics"}[e];if(!o)return!1;this.filterId=o;const a=this.storeData[this.stageId]??={notes:{}};return a.preferredFilter=o,a.preferredIntensity=this.filterIntensity,Ot(this.storeData),this.walkEngine?.setFilter(o),this.ambience.setFilter(o),this.renderControlsRail(),this.syncBrowserUrl(),!0}cancelWarmthAnim(){this.warmthAnimRaf!==null&&(cancelAnimationFrame(this.warmthAnimRaf),this.warmthAnimRaf=null)}animateWarmthTo(e,t){this.cancelWarmthAnim();const s=this.humanityPct,i=Math.max(18,Math.min(100,Math.round(e))),o=performance.now(),a=pe(this.stageId),r=l=>{const d=Math.min(1,(l-o)/Math.max(1,t)),h=1-Math.pow(1-d,3),m=Math.round(s+(i-s)*h);this.humanityPct=m,this.walkEngine?.setWarmth(m),this.dreamCanvas?.setState(m,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(m),this.ambience.setMood(a.supportsWalk||this.stageId==="dialogue_dream",m);const p=this.controlsRailEl.querySelector("#vs-warmth-slider"),c=this.controlsRailEl.querySelector("#vs-warmth-val");p&&(p.value=String(m)),c&&(c.textContent=`${m}%`),d<1?this.warmthAnimRaf=requestAnimationFrame(r):(this.warmthAnimRaf=null,this.syncBrowserUrl())};this.warmthAnimRaf=requestAnimationFrame(r)}triggerMemoryPulse(e=!1){!(pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0"))||!this.walkEngine||(this.walkEngine.triggerMemoryPulse(void 0,e),this.ambience.playMemoryPulse(e?28:this.humanityPct))}triggerRelativisticFlare(){!this.cosmic||this.mountCosmic.classList.contains("is-hidden")||(this.cosmic.triggerRelativisticFlare(),this.ambience.playRelativisticFlare())}remixTrippyScene(){const e=pe(this.stageId);if(!(e.supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")))return;const s=Le.filter(f=>f.category==="psychedelic"),i=s[Math.floor(Math.random()*s.length)],o=s.filter(f=>f.id!==i.id),a=o[Math.floor(Math.random()*o.length)],r=Math.random()<.65,l=es.map(f=>f.id),d=l[Math.floor(Math.random()*l.length)],h=Math.random()<.45,m=Math.random()<.4?1+Math.floor(Math.random()*5):0,p=Math.random()<.3,c=e.variants.filter(f=>!(this.stageId==="dream_hub"&&f.key==="0")),v=c[Math.floor(Math.random()*c.length)];this.variant=v.key,this.filterId=i.id,this.filterIntensity=.84+Math.round(Math.random()*12)/100,this.atmosphereFx=d,this.prismFold=m,this.chromaDriftOn=p,this.dreamWarpOn=h,r?(this.splitCompareOn=!0,this.splitLeftFilter=a.id,this.splitX=.38+Math.round(Math.random()*24)/100,this.blendModeOn=!0):(this.splitCompareOn=!1,this.blendModeOn=!1),this.activateCurrentStage(!0),this.walkEngine?.triggerMemoryPulse(void 0,this.humanityPct<45),this.ambience.setFilter(this.filterId),this.ambience.playMemoryPulse(this.humanityPct);const g=es.find(f=>f.id===d)?.label.replace("Atmos: ","")??"";this.showEchoToast({tag:"REMIX GENERATED",title:r?`${i.label.slice(4)} × ${a.label.slice(4)}`:i.label.slice(4),whisper:`${v.name} · ${g}${h?" · Dream Warp ON":""}`})}downloadSnapshot(){const e=this.walkEngine?.captureSnapshotDataUrl()??this.cosmic?.captureSnapshotDataUrl()??this.mountDreamCanvas.querySelector("canvas")?.toDataURL("image/png")??this.mountOverlayFx.querySelector("canvas")?.toDataURL("image/png")??null;if(!e)return;const t=document.createElement("a");t.href=e,t.download=`instance-1419-${this.stageId}-${this.variant}-${this.filterId}.png`,t.click(),this.showEchoToast({tag:"SNAPSHOT SAVED",title:`${this.stageId} · ${this.variant.toUpperCase()}`,whisper:"Full-resolution PNG exported from the live renderer."})}runPruneRitual(){if(!(!(pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0"))||!this.walkEngine)){if(this.mirrorPruned)this.mirrorPruned=!1,this.walkEngine.setMirrorPruned(!1),this.animateWarmthTo(90,900),this.showEchoToast({tag:"STUDIO RESET",title:"Room Restored",whisper:"Steamed Mirror and 90% Warmth baseline restored for comparison."});else{this.mirrorPruned=!0,this.walkEngine.setMirrorPruned(!0);const s=Math.max(18,this.humanityPct-18),i=this.walkEngine.getLandmarks().find(o=>o.id==="mirror");this.walkEngine.triggerMemoryPulse(i?i.lookAt:void 0,!0),this.ambience.playPruneDissolve(s),this.animateWarmthTo(s,2200),this.showEchoToast({tag:"PERMANENT PRUNE",title:`Max Warmth → ${s}%`,whisper:"The mirror dissolves into frost-ash. Warmth never climbs back."})}this.renderControlsRail()}}setCinemaTour(e){if(this.cinemaTourOn=e,this.cinemaTimer!==null&&(window.clearTimeout(this.cinemaTimer),this.cinemaTimer=null),this.cinemaCueTimer!==null&&(window.clearTimeout(this.cinemaCueTimer),this.cinemaCueTimer=null),!e){this.cinemaBarEl.classList.add("is-hidden"),this.cinemaBarEl.innerHTML="",this.toggleHud(!1);return}this.cinemaChapterIdx=0,this.toggleHud(!0),this.runCinemaChapter(0)}runCinemaChapter(e){if(!this.cinemaTourOn)return;const t=Ts[e%Ts.length];this.cinemaChapterIdx=e%Ts.length,this.stageId=t.stageId,this.variant=t.variant,t.filter&&(this.filterId=t.filter),this.filterIntensity=t.intensity??.88,this.humanityPct=t.warmthPct??90,this.atmosphereFx=t.atmosphereFx??"none",this.prismFold=t.prismFold??0,this.chromaDriftOn=!!t.chromaDrift,this.hueShiftDeg=0,this.dreamWarpOn=!!t.dreamWarp,this.cosmicSpectral=t.cosmicSpectral??"default",t.overseerPhase&&(this.overseerPhase=t.overseerPhase),t.leftFilter?(this.splitCompareOn=!0,this.splitLeftFilter=t.leftFilter,this.splitX=t.blendMix??.5,this.blendModeOn=!0):(this.splitCompareOn=!1,this.blendModeOn=!1),this.autoGlideOn=!0,this.activateCurrentStage(!1),this.ambience.setFilter(this.filterId),this.cinemaBarEl.classList.remove("is-hidden"),this.cinemaBarEl.innerHTML=`
      <div class="vs-cinema-meta">
        <span class="vs-cinema-tag">${t.tag}</span>
        <strong class="vs-cinema-title">${t.title}</strong>
        <span class="vs-cinema-sub">${t.subtitle}</span>
      </div>
      <div class="vs-cinema-actions">
        <button class="vs-dock-btn" data-ct="next" type="button">NEXT ›</button>
        <button class="vs-dock-btn is-active" data-ct="exit" type="button">EXIT TOUR (ESC)</button>
      </div>
    `,this.cinemaBarEl.querySelector('[data-ct="next"]')?.addEventListener("click",()=>{this.cinemaTimer!==null&&window.clearTimeout(this.cinemaTimer),this.cinemaCueTimer!==null&&window.clearTimeout(this.cinemaCueTimer),this.runCinemaChapter(this.cinemaChapterIdx+1)}),this.cinemaBarEl.querySelector('[data-ct="exit"]')?.addEventListener("click",()=>{this.setCinemaTour(!1)}),t.triggerFlareAtMs?this.cinemaCueTimer=window.setTimeout(()=>{this.cinemaTourOn&&this.triggerRelativisticFlare()},t.triggerFlareAtMs):t.triggerPulseAtMs&&(this.cinemaCueTimer=window.setTimeout(()=>{this.cinemaTourOn&&this.triggerMemoryPulse(!1)},t.triggerPulseAtMs)),this.cinemaTimer=window.setTimeout(()=>{this.runCinemaChapter(this.cinemaChapterIdx+1)},t.durationMs)}handleKeyDown(e){if(e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLInputElement){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}if(!(e.ctrlKey||e.metaKey||e.altKey)){if(this.modalKind){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}if(this.cinemaTourOn&&e.key==="Escape"){e.preventDefault(),this.setCinemaTour(!1);return}if(e.key==="[")e.preventDefault(),this.stepVariant(-1);else if(e.key==="]")e.preventDefault(),this.stepVariant(1);else if(e.key.toLowerCase()==="p")e.preventDefault(),this.togglePick();else if(e.key.toLowerCase()==="v")e.preventDefault(),this.openModal("board");else if(e.key.toLowerCase()==="n")e.preventDefault(),this.openModal("note");else if(e.key.toLowerCase()==="h")e.preventDefault(),this.toggleHud(!this.hudHidden);else if(e.key.toLowerCase()==="c")e.preventDefault(),this.toggleAutoGlide();else if(e.key.toLowerCase()==="t")e.preventDefault(),this.setFilterTour(!this.filterTourOn);else if(e.key.toLowerCase()==="x")e.preventDefault(),this.toggleSplitCompare();else if(e.key.toLowerCase()==="m")e.preventDefault(),this.triggerMemoryPulse(!1);else if(e.key.toLowerCase()==="k")e.preventDefault(),this.runPruneRitual();else if(e.key.toLowerCase()==="g")pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(e.preventDefault(),this.prismFold=(this.prismFold+1)%6,this.walkEngine?.setPrismFold(this.prismFold),this.renderControlsRail(),this.syncBrowserUrl());else if(e.key.toLowerCase()==="l"){if(pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){e.preventDefault();const s=["eye","levitate","aerial"];this.camRigMode=s[(s.indexOf(this.camRigMode)+1)%s.length],this.walkEngine?.setCameraRigMode(this.camRigMode),this.renderControlsRail(),this.syncBrowserUrl()}}else e.key.toLowerCase()==="o"?pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(e.preventDefault(),this.loupeOn=!this.loupeOn,this.loupeOn&&(this.splitCompareOn=!1),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0,!1),this.walkEngine?.setLoupeMode(this.loupeOn),this.updateSplitHandleUi(!0),this.renderControlsRail(),this.syncBrowserUrl()):e.key.toLowerCase()==="z"?pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(e.preventDefault(),this.timeScale=this.timeScale===0?1:0,this.walkEngine?.setTimeScale(this.timeScale),this.renderControlsRail(),this.syncBrowserUrl()):e.key.toLowerCase()==="u"?pe(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(e.preventDefault(),this.chromaDriftOn=!this.chromaDriftOn,this.walkEngine?.setChromaDrift(this.chromaDriftOn),this.renderControlsRail(),this.syncBrowserUrl()):e.key.toLowerCase()==="r"?(e.preventDefault(),this.remixTrippyScene()):e.key.toLowerCase()==="e"?(e.preventDefault(),this.setCinemaTour(!this.cinemaTourOn)):e.key.toLowerCase()==="f"?(e.preventDefault(),this.triggerRelativisticFlare()):e.key.toLowerCase()==="b"?(e.preventDefault(),this.dreamWarpOn=!this.dreamWarpOn,this.walkEngine?.setDreamWarp(this.dreamWarpOn),this.renderControlsRail()):/^[0-9\-=]$/.test(e.key)&&this.selectFilterByHotkey(e.key)&&e.preventDefault()}}dispose(){window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("pointermove",this.onSplitMoveBound),window.removeEventListener("pointerup",this.onSplitUpBound),window.removeEventListener("pointercancel",this.onSplitUpBound),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.cancelWarmthAnim(),this.phaseTourTimer!==null&&window.clearInterval(this.phaseTourTimer),this.filterTourTimer!==null&&window.clearInterval(this.filterTourTimer),this.cinemaTimer!==null&&window.clearTimeout(this.cinemaTimer),this.cinemaCueTimer!==null&&window.clearTimeout(this.cinemaCueTimer),this.linkCopiedTimer!==null&&window.clearTimeout(this.linkCopiedTimer),this.optics?.dispose(),this.dreamCanvas?.dispose(),this.dreamCloud?.dispose(),this.wakeup2D?.setActive(!1),this.cosmic?.dispose(),this.walkEngine?.dispose(),this.overlayFx.dispose(),this.ambience.dispose();const e=window;delete e.__i1419VisualStudio,this.root.remove()}}function Do(n){return new Eo(n)}export{Eo as VisualStudioApp,Do as mountVisualStudio};
