import{_ as Sl,O as Ml,D as Cl,W as Tl}from"./index-Ct3oUPgF.js";import{D as El}from"./DreamWorldScene-BukdF_Y6.js";import{G as O,M as Q,p as Ro,l as _e,d as te,a as oe,r as Qe,h as Ne,P as N,I as Ei,c as J,o as Pl,i as Fe,j as fa,V as De,s as Ze,F as ze,C as D,D as it,t as Fo,u as an,Q as sn,v as Al,w as _l,x as ne,y as ga,z as we,E as Bi,H as on,J as Nt,K as Il,N as be,U as rn,X as nn,R as Do,L as Ma,Y as ln,Z as $t,_ as Wt,$ as va,a0 as Ie,W as cn,a1 as zl,A as dn,a2 as hn,a3 as ys,S as ei,e as Lo,a4 as Rl,a5 as Fl,a6 as pn,a7 as hr,f as ki,a8 as yo,a9 as Dl,aa as Kt,ab as ce,ac as _t,ad as Ll,ae as Ht,af as xs,ag as Pe,ah as Ol,ai as ql,aj as Pi,k as Fa,ak as $l,B as Wl,al as pr,b as Bl,am as xo,an as mn,ao as Nl,ap as un,O as Hl,aq as Gl,ar as Ji,as as Ul,at as Vl,au as jl,av as mr}from"./three-BU9HewEJ.js";import{m as Zt,d as ss,r as Ds,c as Yl,b as Xl,l as fn,a as Kl,e as Zl,f as Ql,g as Jl,h as ec,i as gn,F as tc,u as eo,j as ur,k as vn,V as tt,M as fr,n as gr,G as vr,o as bn,p as Ys,D as ac,q as sc,s as ic}from"./MinigameGameplayLab-CbmGg6B4.js";import"./inkjs-e9SinVU-.js";const yi=[{rank:1,tag:"01 · KINTSUGI + INVERTED RAIN",title:"Golden Fractures Rising Into Blue",stageId:"dream_hub",variant:"a",filter:"kintsugi_cyanotype",intensity:.92,warmthPct:90,atmosphereFx:"inverted_rain",note:"Herschel Prussian-blue ruins veined with molten gold leaf while golden rain falls UPWARD into the eclipse."},{rank:2,tag:"02 · SOLARIUM LIQUID OIL",title:"Acid-Amber Kitchen Mirage",stageId:"dream_walk_kitchen",variant:"a",filter:"melting_solarium",intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",dreamWarp:!0,note:"1960s mineral-oil projection currents melting across stone pillars & steaming cups with drifting bioluminescent spores."},{rank:3,tag:"03 · ALCHEMY BLEND (50/50)",title:"Shimmer Cathedral × Opaline Shell",stageId:"dream_hub",variant:"d",filter:"shimmer_refraction",leftFilter:"opaline_mirage",blendMix:.5,intensity:.92,warmthPct:90,atmosphereFx:"aurora_ribbons",note:"Full-frame 50/50 Alchemy fusion of Annihilation soap-bubble Shimmer & Mother-of-Pearl Opaline beneath 3D aurora curtains."},{rank:4,tag:"04 · STARGATE + DREAM WARP",title:"2001 Astral Mirror Vortex",stageId:"dream_walk_mirror",variant:"c",filter:"abyssal_stargate",intensity:.94,warmthPct:90,atmosphereFx:"eclipse_shards",dreamWarp:!0,note:"Gravitational lensing, orbiting obsidian shards, Vertigo FOV breath & long rainbow koi trails toward the steamed mirror."},{rank:5,tag:"05 · ALCHEMY BLEND (45/55)",title:"Kintsugi Cyanotype × Melting Solarium",stageId:"dream_hub",variant:"b",filter:"melting_solarium",leftFilter:"kintsugi_cyanotype",blendMix:.45,intensity:.92,warmthPct:86,atmosphereFx:"aurora_ribbons",note:"Molten gold porcelain fractures bleeding into swirling orchid-vermilion oil projection under sweeping twilight aurora."},{rank:6,tag:"06 · GLACIAL KINTSUGI (22%)",title:"Platinum Ice Threshold",stageId:"dream_walk_threshold",variant:"b",filter:"kintsugi_cyanotype",intensity:.92,warmthPct:22,atmosphereFx:"inverted_rain",note:"Low-Warmth permanent pruning aesthetic: molten gold freezes into hairline platinum ice while silver drops rise into the door."},{rank:7,tag:"07 · ALCHEMY BLEND (50/50)",title:"Mikoshi Violet × Velvet Phosphene",stageId:"dream_hub",variant:"b",filter:"velvet_phosphene",leftFilter:"oneiric_mikoshi",blendMix:.5,intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",dreamWarp:!0,note:"Dreamy non-digital Cyberpunk memory tides fused with closed-eye magenta phosphene ribbons and floating bokeh spores."},{rank:8,tag:"08 · STARGATE × PALIMPSEST",title:"Double-Exposure Eclipse Shards",stageId:"dream_hub",variant:"c",filter:"abyssal_stargate",leftFilter:"lucid_palimpsest",blendMix:.48,intensity:.92,warmthPct:72,atmosphereFx:"eclipse_shards",note:"Tarkovsky copper-cobalt memory ghosts braided into gravitational Stargate streaks around 48 orbiting monolith crystals."},{rank:9,tag:"09 · 6-FOLD ASTRAL MANDALA",title:"Cathedral of Six Mirrors",stageId:"dream_walk_mirror",variant:"c",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.46,intensity:.9,warmthPct:90,atmosphereFx:"celestial_rings",prismFold:2,note:"Hexagonal stained-glass peripheral fold around a navigable central mirror haloed by interlocking geodesic astrolabe rings."},{rank:10,tag:"10 · ESCHER DOUBLE HORIZON",title:"Inverted Cyanotype Sea & Lanterns",stageId:"dream_walk_mirror",variant:"a",filter:"kintsugi_cyanotype",intensity:.88,warmthPct:90,atmosphereFx:"ember_lanterns",prismFold:3,note:"Flooded sea and gold-veined walkway fold softly upside down into the zenith sky while glowing paper lanterns rise between horizons."},{rank:11,tag:"11 · CHROMA DRIFT SOLARIUM",title:"Breathing Prism Liquid Temple",stageId:"dream_hub",variant:"b",filter:"melting_solarium",leftFilter:"shimmer_refraction",blendMix:.52,intensity:.88,warmthPct:90,atmosphereFx:"ember_lanterns",prismFold:1,chromaDrift:!0,dreamWarp:!0,note:"3-Fold prism Solarium fused with soap-bubble Shimmer while continuous luminance-locked Chroma Drift glides through the spectrum."},{rank:12,tag:"12 · SPECTRAL EVENT HORIZON",title:"Solarized Thin-Film Black Hole",stageId:"title",variant:"c",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"solarized",note:"Thin-film opalescent interference sweeping across the relativistic Einstein arch & 18,000 orbiting prism dust grains."},{rank:13,tag:"13 · AERIAL STAINED-GLASS NAVE",title:"Cathedral Caustics From Above",stageId:"dream_hub",variant:"d",filter:"stained_glass_caustics",intensity:.92,warmthPct:90,atmosphereFx:"aurora_ribbons",camRigMode:"aerial",note:"Levitating 10m beneath the vault ribs looking down across leaded stained-glass piers and dancing golden underwater caustic webs."},{rank:14,tag:"14 · LEVITATING SUMI-E ECLIPSE",title:"Moonlit Ink & Plankton Sea",stageId:"dream_walk_mirror",variant:"a",filter:"bioluminescent_sumie",intensity:.92,warmthPct:36,atmosphereFx:"ember_lanterns",camRigMode:"levitate",dreamWarp:!0,note:"Weightless dream hover above a twinkling bioluminescent plankton ocean beneath a stark black ink eclipse and drifting paper lanterns."},{rank:15,tag:"15 · AEROCHROME KIRLIAN GARDEN",title:"Infrared Crimson Ruins & Gold Rain",stageId:"dream_hub",variant:"a",filter:"aerochrome_kirlian",intensity:.9,warmthPct:90,atmosphereFx:"inverted_rain",note:"Kodak Aerochrome rose-crimson infrared ruins framed by flickering cyan-gold Kirlian silhouette coronas and rising gold drops."},{rank:16,tag:"16 · ARCHIVED 1,417 MEMORY SLIDES",title:"Escher Glass Slides & Mikoshi Mist",stageId:"dream_hub",variant:"b",filter:"oneiric_mikoshi",intensity:.9,warmthPct:86,atmosphereFx:"memory_frames",prismFold:3,note:"36 glowing photographic lantern slides from archived watches spiraling through twilight mist and an inverted Escher sky-sea."},{rank:17,tag:"17 · CELESTIAL CONSERVATORY (NEW 3D)",title:"Overgrown Dome × Stained-Glass Caustics",stageId:"dream_hub",variant:"e",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",camRigMode:"levitate",note:"Shattered Victorian Zeiss meridian dome, hanging bioluminescent willows & rotating brass armillaries bathed in underwater caustics."},{rank:18,tag:"18 · CLOCKWORK HOURGLASS VAULT (NEW 3D)",title:"Inverted Time × Kintsugi Escher Fold",stageId:"dream_walk_mirror",variant:"f",filter:"kintsugi_cyanotype",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.92,warmthPct:90,atmosphereFx:"inverted_rain",prismFold:3,note:"Submerged astronomical clock gears, upward-pouring golden sand cascades & levitating furniture inside an inverted double horizon."},{rank:19,tag:"19 · PRISM LABYRINTH × MEDUSAE (NEW 3D)",title:"Infinity Monoliths & Astral Jellyfish",stageId:"dream_hub",variant:"g",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.48,intensity:.9,warmthPct:90,atmosphereFx:"biolum_jellyfish",prismFold:2,note:"Dichroic infinity-corridor monolith mirrors surrounded by 18 pulsing bioluminescent astral medusae & hexagonal mandala folds."},{rank:20,tag:"20 · CONSERVATORY WORMHOLE × AEROCHROME",title:"Infrared Botanical Dome & Sky Rift",stageId:"dream_walk_mirror",variant:"e",filter:"aerochrome_kirlian",intensity:.9,warmthPct:90,atmosphereFx:"portal_vortex",camRigMode:"levitate",dreamWarp:!0,note:"Weeping bioluminescent willows and arched conservatory glass beneath a colossal breathing gravitational sky wormhole in Aerochrome infrared."},{rank:21,tag:"21 · LIBRARY OF 1,417 WATCHES (NEW 3D)",title:"Sunken Archive × Impasto & Memory Slides",stageId:"dream_hub",variant:"h",filter:"impasto_reverie",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.88,warmthPct:90,atmosphereFx:"memory_frames",camRigMode:"levitate",note:"52 submerged archive towers lit by 1,417 glowing watch cylinders and 720 fluttering parchment pages drifting in velvet violet impasto."},{rank:22,tag:"22 · CHANDRA X-RAY QUASAR JETS",title:"Relativistic Polar Synchrotron Horizon",stageId:"title",variant:"c",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"ultraviolet_x",note:"Twin helical synchrotron plasma jets erupting along the black hole spin axis in ultraviolet X-ray emission over 18,000 real stars."},{rank:23,tag:"23 · DROSTE INFINITE PORTAL",title:"Recursive Library of 1,417 Watches",stageId:"dream_hub",variant:"h",filter:"abyssal_stargate",intensity:.9,warmthPct:90,atmosphereFx:"memory_frames",prismFold:4,note:"Log-polar conformal Droste recursion spiraling 52 submerged library towers and glowing watch cylinders around a navigable mirror core."},{rank:24,tag:"24 · IMAX FISHEYE CONSERVATORY",title:"180° Planetarium Dome & Sky Wormhole",stageId:"dream_hub",variant:"e",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"portal_vortex",prismFold:5,camRigMode:"levitate",note:"Curved 180° Zeiss fisheye planetarium lens bending arched conservatory glass & stained-glass underwater caustics around the Horizon Wormhole."},{rank:25,tag:"25 · BLOOD ECLIPSE HOROLOGY",title:"Crimson Quicksilver Clockwork Vault",stageId:"dream_hub",variant:"f",filter:"liquid_mercury",intensity:.92,warmthPct:90,atmosphereFx:"eclipse_shards",lightMood:"blood_eclipse",note:"Submerged astronomical clock gears and upward golden sand refracted through molten liquid mercury under a deep crimson Blood Eclipse."},{rank:26,tag:"26 · MOEBIUS RISOGRAPH LIBRARY",title:"Hand-Printed Archive of 1,417 Watches",stageId:"dream_hub",variant:"h",filter:"solar_risograph",intensity:.92,warmthPct:90,atmosphereFx:"memory_frames",lightMood:"opalescent_dawn",note:"3-plate fluorescent coral, harvest gold & midnight indigo Risograph silkscreen print across 52 submerged library towers and 720 fluttering pages."},{rank:27,tag:"27 · GOLDEN-HOUR CONSERVATORY",title:"Sunlit Painted Greenhouse & Spores",stageId:"dream_hub",variant:"e",filter:"impasto_reverie",intensity:.88,warmthPct:90,atmosphereFx:"starlight_spores",lightMood:"golden_hour",camRigMode:"levitate",note:"Warm afternoon golden hour pouring across arched Zeiss conservatory glass and weeping willows in wet oil impasto."},{rank:28,tag:"28 · UV MIDNIGHT QUICKSILVER",title:"Droste Liquid-Mirror Prism Labyrinth",stageId:"dream_hub",variant:"g",filter:"liquid_mercury",intensity:.92,warmthPct:86,atmosphereFx:"biolum_jellyfish",lightMood:"ultraviolet_midnight",prismFold:4,note:"Infinite Droste portal bending liquid chrome monoliths and pulsing bioluminescent medusae under ultraviolet midnight fog."},{rank:29,tag:"29 · GLACIAL RISOGRAPH CATHEDRAL",title:"Prussian Cyanotype × Ice-Paper Print",stageId:"dream_walk_mirror",variant:"d",filter:"solar_risograph",leftFilter:"kintsugi_cyanotype",blendMix:.48,intensity:.92,warmthPct:36,atmosphereFx:"inverted_rain",lightMood:"glacial_cryo",note:"Full-frame Alchemy fusion of Glacial Cryo Risograph printmaking and Prussian-blue Kintsugi fractures beneath rising silver rain."},{rank:30,tag:"30 · MINKOWSKI QUASAR HORIZON",title:"Chandra X-Ray Jets Over 18,000 Stars",stageId:"title",variant:"e",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"ultraviolet_x",note:"Twin helical synchrotron polar quasar jets occluding our live 18,000-star sky behind crisp Zeiss title restraint."},{rank:31,tag:"31 · HOKUSAI WOODBLOCK OBSERVATORY",title:"Carved Cherrywood Conservatory & Lanterns",stageId:"dream_hub",variant:"e",filter:"ukiyoe_woodblock",intensity:.92,warmthPct:90,atmosphereFx:"ember_lanterns",lightMood:"golden_hour",note:"Edo-period carved black woodblock keylines, bokashi vermilion-indigo sky wash and stylized sea crests inside the glass conservatory."},{rank:32,tag:"32 · KLIMT GOLD-LEAF CATHEDRAL",title:"Byzantine Smalti Tesserae & Aurora",stageId:"dream_walk_mirror",variant:"d",filter:"klimt_mosaic",intensity:.92,warmthPct:90,atmosphereFx:"aurora_ribbons",lightMood:"opalescent_dawn",note:"Drowned gothic ribs and floor transformed into shimmering 24k gold-leaf, lapis lazuli & emerald Byzantine mosaic tiles."},{rank:33,tag:"33 · PIRANESI COPPERPLATE LIBRARY",title:"17th-Century Star Atlas of 1,417 Watches",stageId:"dream_hub",variant:"h",filter:"copperplate_etching",intensity:.92,warmthPct:90,atmosphereFx:"celestial_rings",note:"Hand-engraved 4-angle sepia burin cross-hatching on antique vellum with gilt highlights across 52 archive towers & astrolabe rings."},{rank:34,tag:"34 · TURNER POINCARÉ STORM-LIGHT",title:"Non-Euclidean Romantic Eclipse Horizon",stageId:"dream_hub",variant:"a",filter:"turner_stormlight",intensity:.92,warmthPct:90,atmosphereFx:"aurora_ribbons",lightMood:"golden_hour",prismFold:6,note:"J.M.W. Turner incandescent sulfur-gold & rose-slate sea glaze curved cleanly inside a breathing Hyperbolic Poincaré Disk."},{rank:35,tag:"35 · SOLARIS TORII × SKY-WHALES (NEW 3D)",title:"Levitating Shrines & Astral Leviathans",stageId:"dream_hub",variant:"i",filter:"oneiric_mikoshi",intensity:.9,warmthPct:90,atmosphereFx:"nebula_whales",camRigMode:"levitate",note:"Tarkovsky Solaris mirror ocean ringed by lacquered obsidian-gold Torii gates while 5 bioluminescent Astral Sky-Whales glide overhead."},{rank:36,tag:"36 · ORIGAMI CATHEDRAL × WIND CHIMES (NEW 3D)",title:"Folded Washi Vault & Prismatic Chimes",stageId:"dream_walk_mirror",variant:"j",filter:"opaline_mirage",leftFilter:"solar_risograph",blendMix:.44,intensity:.9,warmthPct:90,atmosphereFx:"crystal_chimes",note:"Backlit folded origami cathedral ribs, 64 floating constellation cranes & 36 swaying glass-brass optical wind chimes."},{rank:37,tag:"37 · OPALINE PRISM BLACK HOLE",title:"Mother-of-Pearl Relativistic Horizon",stageId:"title",variant:"c",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"opal_prism",note:"Thin-film opalescent prism dispersion sweeping across the gravitational lens arcs & photon ring over 18,000 real stars."},{rank:38,tag:"38 · BLOOD EVENT HORIZON",title:"Volcanic Crimson Relativistic Accretion",stageId:"title",variant:"b",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"crimson_horizon",note:"Deep volcanic ruby-scarlet plasma swirl & molten copper-gold photon ring occluding our live deep-field starfield."},{rank:39,tag:"39 · MYCELIUM FOREST × MORPHO MOTHS (NEW 3D)",title:"Bioluminescent Canopy & Thermal Aurora",stageId:"dream_hub",variant:"k",filter:"thermal_aurora",intensity:.88,warmthPct:90,atmosphereFx:"prism_butterflies",note:"Glowing Miyazaki umbrella mushroom canopies & 72 fluttering iridescent morpho star-moths bathed in James Turrell velvet thermal aurora."},{rank:40,tag:"40 · ESCHER AQUEDUCTS × LIQUID RIBBONS (NEW 3D)",title:"Impossible Stairwells & Batik Silk Sky",stageId:"dream_walk_mirror",variant:"l",filter:"batik_silk",intensity:.9,warmthPct:90,atmosphereFx:"gravity_fountains",lightMood:"golden_hour",note:"Gravity-defying Escher stone staircases, upward-spiraling anti-gravity water ribbons & Art-Nouveau hot-wax batik silk veins."},{rank:41,tag:"41 · 8-FOLD CATHEDRAL ROSE MANDALA",title:"Octagonal Gold-Leaf Origami Rosette",stageId:"dream_hub",variant:"j",filter:"klimt_mosaic",intensity:.9,warmthPct:90,atmosphereFx:"crystal_chimes",lightMood:"opalescent_dawn",prismFold:8,note:"Octagonal cathedral rose-window kaleidoscope framing backlit origami arches, prismatic glass chimes & Byzantine 24k gold tesserae."},{rank:42,tag:"42 · GRAVITATIONAL EINSTEIN-RING WARP",title:"Relativistic Lensed Sky-Whale Atoll",stageId:"dream_hub",variant:"i",filter:"oneiric_mikoshi",leftFilter:"abyssal_stargate",blendMix:.44,intensity:.9,warmthPct:90,atmosphereFx:"nebula_whales",prismFold:9,note:"Relativistic Schwarzschild Einstein-ring lens bending Solaris Torii shrines & gliding astral sky-whales into a golden tangential arc."},{rank:43,tag:"43 · CHAGALL VELVET GOUACHE",title:"Moonlit Conservatory Storybook Wash",stageId:"dream_hub",variant:"e",filter:"chagall_gouache",intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",note:"Marc Chagall nocturnal lapis-and-plum gouache brushwork on cotton-rag paper illuminating weeping conservatory willows & moonlit chalk haloes."},{rank:44,tag:"44 · PRISMATIC SOAP-FILM ABYSS",title:"Liquid Black-Opal Labyrinth & Medusae",stageId:"dream_hub",variant:"g",filter:"prismatic_soapfilm",intensity:.92,warmthPct:90,atmosphereFx:"biolum_jellyfish",lightMood:"ultraviolet_midnight",note:"Physical Snell-law thin-film soap-bubble interference gliding over velvet-obsidian monoliths & 18 pulsing bioluminescent astral medusae."},{rank:45,tag:"45 · OBSIDIAN SINGULARITY MONOLITH",title:"2001 × Tarkovsky Dichroic Monolith",stageId:"title",variant:"g",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,note:"Precision-beveled 1:4:9 obsidian slab housing a refracted starfield & glowing horizon seam, encircled by a thin-film dichroic halo & 24 quartz shards."},{rank:46,tag:"46 · TIFFANY ROSE-WINDOW ABYSS (NEW 3D)",title:"Sunken Stained-Glass & Rose Petals",stageId:"dream_hub",variant:"m",filter:"prismatic_soapfilm",intensity:.88,warmthPct:90,atmosphereFx:"stained_rose_petals",note:"Sweeping Art-Nouveau bronze ribs & backlit Tiffany rose-window medallions hovering over midnight abyssal water with 96 tumbling dichroic glass petals."},{rank:47,tag:"47 · FLOATING CLOUD OBSERVATORY (NEW 3D)",title:"Cumulus Sun-Catcher Prisms & Pendulums",stageId:"dream_hub",variant:"n",filter:"chagall_gouache",intensity:.86,warmthPct:90,atmosphereFx:"foucault_pendulums",camRigMode:"levitate",note:"Magritte × Miyazaki sunlit rose-gold cumulus cloud banks, rotating rainbow optical prisms & 7 colossal swinging brass Foucault pendulums."},{rank:48,tag:"48 · OTTOMAN EBRU LIQUID MARBLING",title:"Combed Cobalt-Saffron Escher Aqueducts",stageId:"dream_hub",variant:"l",filter:"ebru_marbling",intensity:.9,warmthPct:90,atmosphereFx:"gravity_fountains",note:"Swirling Turkish Ebru marbled-paper ribbons of cobalt, peacock turquoise, saffron & crimson flowing across Escher staircases & rising water."},{rank:49,tag:"49 · CRYSTALLINE BOREALIS ROSE ABYSS",title:"Diamond Quartz Facets & Polar Aurora",stageId:"dream_walk_mirror",variant:"m",filter:"crystalline_borealis",intensity:.9,warmthPct:90,atmosphereFx:"stained_rose_petals",prismFold:8,note:"Refractive ice-crystal edge facets & emerald-violet aurora curtains illuminating Tiffany stained-glass rose windows inside an 8-fold mandala."},{rank:50,tag:"50 · ZEISS OPTICAL NEBULA EYE (NEW 3D)",title:"12-Blade Aperture & Living Helix Chamber",stageId:"title",variant:"h",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,note:"Machined Zeiss objective barrel, voice-reactive 12-blade mechanical iris & MgF2 multi-coated lens housing a glowing 3D nebula over 18,000 stars."},{rank:51,tag:"51 · CORAL-GLASS REEF × 12-FACET PRISM",title:"Bioluminescent Atoll & Diamond Eyepiece",stageId:"dream_walk_mirror",variant:"o",filter:"crystalline_borealis",intensity:.88,warmthPct:90,atmosphereFx:"biolum_jellyfish",prismFold:11,note:"Blown-glass bioluminescent coral fans & rising pearl bubbles beneath Snell’s ocean window framed inside an antique 12-facet crystal prism."},{rank:52,tag:"52 · NIGHT-SEA LANTERN PAVILION × MÖBIUS",title:"192 Floating Lanterns & Harvest Moon Spiral",stageId:"dream_walk_mirror",variant:"p",filter:"turner_stormlight",intensity:.88,warmthPct:90,atmosphereFx:"ember_lanterns",prismFold:10,note:"192 gently bobbing rice-paper water lanterns & vermilion moon-arches beneath a golden harvest moon curving through a Möbius spiral lens."},{rank:53,tag:"53 · SAKURA OBSERVATORY × REDON VELOUR (NEW 3D)",title:"Nocturnal Chalk Blossoms & Hanging Meridians",stageId:"dream_hub",variant:"q",filter:"redon_pastel_velour",intensity:.9,warmthPct:90,atmosphereFx:"stained_rose_petals",note:"Gnarled dusk sakura boughs, 1,152 falling petals & suspended brass astrolabe rings rubbed in Odilon Redon dry pastel velour."},{rank:54,tag:"54 · MIRROR ORB SANCTUM × CLOISONNÉ GOLD (NEW 3D)",title:"Infinity Mirrors & Grand-Feu Enamel Orbs",stageId:"dream_walk_mirror",variant:"r",filter:"cloisonne_enamel",intensity:.9,warmthPct:90,atmosphereFx:"foucault_pendulums",prismFold:11,note:"Arched basalt infinity mirrors, golden silk light filaments & hovering mercury-opal orbs fused in bent-gold Cloisonné enamel."},{rank:55,tag:"55 · WINTER SAKURA FROST PRUNE",title:"28% Warmth Snow-Dusted Blossom Observatory",stageId:"dream_walk_threshold",variant:"q",filter:"redon_pastel_velour",intensity:.88,warmthPct:28,atmosphereFx:"inverted_rain",note:"At 28% Warmth, snow settles onto the sakura bark and crimson petals freeze into pale silver frost-blossoms beneath rising rain."},{rank:56,tag:"56 · CLOISONNÉ TIFFANY ROSE MANDALA",title:"8-Fold Jewel Enamel Cathedral",stageId:"dream_hub",variant:"m",filter:"cloisonne_enamel",intensity:.9,warmthPct:90,atmosphereFx:"crystal_chimes",prismFold:8,note:"Grand-Feu lapis, jade, ruby & amber fused glass enamel multiplying colossal Tiffany rose windows inside an 8-fold lens."},{rank:57,tag:"57 · SINGING BASALT & SPICE MIRAGE",title:"Monumental Desert Ziggurats Under Bronze Sun",stageId:"dream_hub",variant:"s",filter:"dune_spice_mirage",intensity:.88,warmthPct:88,atmosphereFx:"spice_sand_ribbons",lightMood:"golden_hour",note:"Dune-inspired cyclopean sloped basalt megaliths, wind-rippled golden dunes, heat-shimmer refraction & swirling amber spice ribbons."},{rank:58,tag:"58 · THREE-SUN SYZYGY & DROPLET FLEET",title:"Chaotic Triple-Sun Flats & Chrome Teardrops",stageId:"dream_hub",variant:"t",filter:"sophon_sky_circuit",intensity:.86,warmthPct:76,atmosphereFx:"droplet_fleet",note:"Three orbiting suns reflecting in salt-flat water beneath swinging obsidian pendulums, gliding mirror-chrome teardrop probes & unfolded sky circuits."},{rank:59,tag:"59 · UNFOLDED DIMENSION DUAL-VECTOR FOIL",title:"2D-Folding Peripheral Sky-Vault",stageId:"dream_walk_mirror",variant:"u",filter:"dimensional_foil_fold",intensity:.9,warmthPct:62,atmosphereFx:"droplet_fleet",prismFold:4,note:"Luminous 180° circuit sky-vault with tilted glass monoliths flattening dramatically into sharp 2D graphic planar strata at the horizon."},{rank:60,tag:"60 · SENTIENT OCEAN TIME-TESSERACT",title:"5D Memory-String Library & Liquid Glass",stageId:"dream_walk_kitchen",variant:"v",filter:"solaris_liquid_prism",intensity:.9,warmthPct:84,atmosphereFx:"memory_frames",note:"Infinite amber bookshelf light-columns standing in a sentient liquid-glass ocean with swirling oil-on-mercury caustics."},{rank:61,tag:"61 · WIND-ORGAN DESERT CATHEDRAL (NEW 3D)",title:"Cyclopean Turbine Arches, Ringed Gas Giant & Sand Falls",stageId:"dream_hub",variant:"w",filter:"dune_spice_mirage",intensity:.88,warmthPct:90,atmosphereFx:"spice_sand_ribbons",note:"Towering split basalt-and-brass wind-organ cathedrals pouring golden sand curtains beneath a massive ringed planet & crescent moon."},{rank:62,tag:"62 · DUAL-VECTOR 2D FOIL HORIZON (NEW 3D)",title:"Prismatic Sky-Fracture & Dissolving Glass Folios",stageId:"dream_walk_mirror",variant:"x",filter:"dimensional_foil_fold",intensity:.88,warmthPct:90,atmosphereFx:"droplet_fleet",note:"Cosmic iridescent crease peeling the sky into luminous wireframe geometry while obsidian observatories dissolve into floating nacre folios."},{rank:63,tag:"63 · SILENT INK-RING MONOLITHS (NEW 3D)",title:"Alpine Mist Obsidian Slabs & Calligraphic Smoke Rings",stageId:"dream_hub",variant:"y",filter:"bioluminescent_sumie",intensity:.72,warmthPct:90,atmosphereFx:"calligraphic_ink_rings",note:"Levitating matte-obsidian monoliths in alpine dawn mist framed by hovering calligraphic smoke-ink circular logograms & brass acoustic chimes."},{rank:64,tag:"64 · RELATIVISTIC TIDAL HORIZON (NEW 3D)",title:"Colossal Horizon Accretion Arch & Glass Tidal Crests",stageId:"dream_walk_mirror",variant:"z",filter:"nocturne_halation",intensity:.78,warmthPct:90,atmosphereFx:"starlight_spores",note:"A monumental spinning accretion-disk black hole rising directly off the mirror sea between frozen crystalline glass tidal waves & telemetry pylons."},{rank:65,tag:"65 · CHRONO JADE OBELISKS (NEW 3D)",title:"Inverse-Entropy Emerald Monoliths & Giant Sundial Ring",stageId:"dream_hub",variant:"aa",filter:"cloisonne_enamel",intensity:.76,warmthPct:90,atmosphereFx:"chrono_sand_vortex",note:"Canted emerald-jade obelisks ringed by rotating brass horology bands & upward-falling golden sand rivers beneath a glowing celestial sundial."},{rank:66,tag:"66 · PRISMATIC SHIMMER GLADE (NEW 3D)",title:"Blown-Glass Crystal Trees & Soap-Film Rainbow Sky",stageId:"dream_walk_mirror",variant:"ab",filter:"shimmer_refraction_bloom",intensity:.84,warmthPct:90,atmosphereFx:"prism_butterflies",note:"Sculpted iridescent blown-glass flora & floating refractive prisms shimmering beneath a swirling soap-film rainbow dome (bleaching to diamond ice at 28%)."},{rank:67,tag:"67 · ARRIVAL CALLIGRAPHIC INK-WASH",title:"Monochrome Sumi-e Mist Monoliths & Gold Contours",stageId:"dream_hub",variant:"y",filter:"arrival_ink_wash",intensity:.86,warmthPct:86,atmosphereFx:"calligraphic_ink_rings",note:"Levitating alpine obsidian monoliths washed in living calligraphic ink-mist with delicate gold silhouette contours."},{rank:68,tag:"68 · GARGANTUA DOPPLER LENSING",title:"Schwarzschild Peripheral Warp & Red/Blue Shift",stageId:"dream_walk_mirror",variant:"z",filter:"gargantua_doppler_warp",intensity:.86,warmthPct:90,atmosphereFx:"chrono_sand_vortex",note:"Relativistic gravitational bending around the central sightline with warm approaching gold on the left and Cherenkov blueshift on the right."},{rank:69,tag:"69 · SHIMMER PRISM REEF (TRIPPY)",title:"Cellular Soap-Film Refraction Over Jade Obelisks",stageId:"dream_hub",variant:"aa",filter:"shimmer_refraction_bloom",intensity:.88,warmthPct:90,atmosphereFx:"chrono_sand_vortex",prismFold:9,note:"Living cellular prism-oil refraction rippling across emerald time-obelisks inside an Einstein-Ring gravitational lens."},{rank:70,tag:"70 · ROBED VIGIL PROCESSION (DREAM SEQUENCE)",title:"Faceless Hooded Silhouettes & Sovereign Eclipse",stageId:"dream_hub",variant:"ac",filter:"oneiric_mikoshi",intensity:.78,warmthPct:90,atmosphereFx:"starlight_spores",note:"Two solemn facing aisles of faceless robed silhouettes hovering over black mirror water beneath a veiled crescent eclipse & towering Sovereign memory figure."},{rank:71,tag:"71 · VEILED CHOIR AMPHITHEATER (DREAM SEQUENCE)",title:"36 Silent Robed Watchers & Incense Oculus",stageId:"dream_walk_mirror",variant:"ad",filter:"impasto_reverie",intensity:.82,warmthPct:86,atmosphereFx:"ember_lanterns",note:"Concentric obsidian water-steps ringed by 36 faceless hooded silhouettes turned silently toward the steamed mirror under spiraling incense light."},{rank:72,tag:"72 · ARRIVAL MONOLITHS × ROBED VIGIL CHOIR",title:"Alpine Mist Monoliths & Robed Memory Ring",stageId:"dream_hub",variant:"y",filter:"arrival_ink_wash",intensity:.86,warmthPct:82,atmosphereFx:"robed_vigil_choir",note:"Summons 14 tall hooded robed silhouettes with glowing memory halos directly into the Alpine Ink-Ring Monolith mist."},{rank:73,tag:"73 · VORTEX TUNNEL ROBED VIGIL (TRIPPY)",title:"Non-Euclidean Robed Procession Tunnel",stageId:"dream_hub",variant:"ac",filter:"oneiric_mikoshi",intensity:.86,warmthPct:90,atmosphereFx:"starlight_spores",prismFold:12,note:"Bends the candlelit Robed Vigil Procession into a conformal log-polar non-Euclidean vortex tunnel around the clear central eclipse."},{rank:74,tag:"74 · DIAMOND PRISM TIDAL HORIZON (TRIPPY)",title:"Chromatic Split-Prism Relativistic Pier",stageId:"dream_hub",variant:"z",filter:"gargantua_doppler_warp",intensity:.9,warmthPct:88,atmosphereFx:"chrono_sand_vortex",prismFold:13,note:"Three-way refractive diamond split-prism fracturing crystal tidal waves around the clear blazing relativistic event horizon."},{rank:75,tag:"75 · DUNE WIND-ORGANS × DRIFTING ECHOES",title:"18 Translucent Robed Figures in Amber Sand Falls",stageId:"dream_hub",variant:"w",filter:"dune_spice_mirage",intensity:.86,warmthPct:90,atmosphereFx:"robed_drifting_echoes",note:"Merges monumental Dune wind-organ turbines with 18 floating hooded memory silhouettes drifting between pouring golden sand curtains."},{rank:76,tag:"76 · PRISMATIC SHIMMER × ROBED CHOIR",title:"Iridescent Soap-Film Glade & 36 Silent Watchers",stageId:"dream_walk_mirror",variant:"ad",filter:"shimmer_refraction_bloom",intensity:.86,warmthPct:88,atmosphereFx:"prism_butterflies",prismFold:12,note:"Cellular rainbow soap-film refraction blooming over 36 silent robed amphitheater figures inside a hypnotic vortex lens."}],to=[{index:1,tag:"CHAPTER 01 / 08 · SOLARIZED EVENT HORIZON",title:"Thin-Film Spectral Black Hole",subtitle:"18,000-star live sky occluded by relativistic gravitational lensing & opalescent corona.",durationMs:9e3,stageId:"title",variant:"c",cosmicSpectral:"solarized",triggerFlareAtMs:2800},{index:2,tag:"CHAPTER 02 / 08 · NEURAL-OPTIC OVERSEER",title:"Air-Gapped Hull & Optical Interferometer",subtitle:"3D containment cages inside voice-reactive 3:2/5:4 Lissajous resonance fringes.",durationMs:8500,stageId:"overseer_wakeup",variant:"d",overseerPhase:"exploded_hull",cosmicSpectral:"cherenkov"},{index:3,tag:"CHAPTER 03 / 08 · PRESERVED 2D PORTRAIT",title:"Across the Table · Living Watercolor Halo",subtitle:"Original wiped-impasto DreamCanvas framed by bioluminescent watercolor wisps & rising steam.",durationMs:7500,stageId:"dialogue_dream",variant:"d",warmthPct:88},{index:4,tag:"CHAPTER 04 / 08 · KINTSUGI CYANOTYPE",title:"Golden Fractures & Upward Rain",subtitle:"Prussian-blue photogram veined with molten 3D gold leaf while amber rain rises into the eclipse.",durationMs:9500,stageId:"dream_hub",variant:"a",filter:"kintsugi_cyanotype",intensity:.9,warmthPct:90,atmosphereFx:"inverted_rain",triggerPulseAtMs:3200},{index:5,tag:"CHAPTER 05 / 08 · STAINED-GLASS CAUSTICS",title:"Drowned Rose-Window Cathedral",subtitle:"3D leaded cathedral glass facets illuminated by dancing underwater prismatic caustic webs.",durationMs:9500,stageId:"dream_hub",variant:"d",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"aurora_ribbons"},{index:6,tag:"CHAPTER 06 / 08 · 6-FOLD ASTRAL MANDALA",title:"Cathedral of Six Mirrors",subtitle:"Hexagonal peripheral prism fold fusing Opaline Mirage × Abyssal Stargate around Astrolabe Rings.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"c",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.46,intensity:.9,warmthPct:90,atmosphereFx:"celestial_rings",prismFold:2,triggerPulseAtMs:3600},{index:7,tag:"CHAPTER 07 / 08 · BIOLUMINESCENT SUMI-E",title:"Wet Ink & Deep-Sea Spores",subtitle:"Japanese mulberry ink-wash ruins blooming with luminous cyan-coral edge fire & sky lanterns.",durationMs:9500,stageId:"dream_hub",variant:"b",filter:"bioluminescent_sumie",intensity:.9,warmthPct:86,atmosphereFx:"ember_lanterns",dreamWarp:!0},{index:8,tag:"CHAPTER 08 / 10 · OVERGROWN CONSERVATORY",title:"Celestial Dome & Horizon Wormhole",subtitle:"Arched Zeiss glass conservatory, weeping bioluminescent willows & stained-glass underwater caustics.",durationMs:9500,stageId:"dream_hub",variant:"e",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"portal_vortex"},{index:9,tag:"CHAPTER 09 / 10 · INVERTED-TIME VAULT",title:"Clockwork Hourglass × Kintsugi Escher",subtitle:"Submerged astronomical gears, upward golden sand cascades & levitating chairs in an inverted double horizon.",durationMs:9500,stageId:"dream_walk_mirror",variant:"f",filter:"kintsugi_cyanotype",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.92,warmthPct:90,atmosphereFx:"inverted_rain",prismFold:3},{index:10,tag:"CHAPTER 10 / 11 · INFINITE PRISM LABYRINTH",title:"Dichroic Monoliths & Astral Medusae",subtitle:"Infinity-corridor mirror monoliths surrounded by pulsing bioluminescent jellyfish & Chroma Drift.",durationMs:1e4,stageId:"dream_hub",variant:"g",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.48,intensity:.9,warmthPct:90,atmosphereFx:"biolum_jellyfish",chromaDrift:!0,dreamWarp:!0},{index:11,tag:"CHAPTER 11 / 13 · ARCHIVE OF 1,417 WATCHES",title:"Sunken Library & Fluttering Pages",subtitle:"52 submerged obsidian archive towers glowing with 1,417 memory cylinders and 720 rising pages.",durationMs:1e4,stageId:"dream_hub",variant:"h",filter:"impasto_reverie",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.88,warmthPct:90,atmosphereFx:"memory_frames"},{index:12,tag:"CHAPTER 12 / 13 · LIQUID MERCURY VAULT",title:"Blood Eclipse Quicksilver Horology",subtitle:"Molten chrome-opal reflections pooling across turning clockwork gears under crimson Blood Eclipse lighting.",durationMs:9500,stageId:"dream_hub",variant:"f",filter:"liquid_mercury",intensity:.92,warmthPct:90,atmosphereFx:"eclipse_shards",lightMood:"blood_eclipse"},{index:13,tag:"CHAPTER 13 / 15 · SOLAR RISOGRAPH PRINT",title:"Hand-Printed Archive & Droste Portal",subtitle:"3-plate coral, gold & midnight-indigo silkscreen print spiraling through conformal Droste recursion.",durationMs:1e4,stageId:"dream_hub",variant:"h",filter:"solar_risograph",intensity:.92,warmthPct:90,atmosphereFx:"memory_frames",lightMood:"opalescent_dawn",prismFold:4},{index:14,tag:"CHAPTER 14 / 15 · SOLARIS TORII ATOLL",title:"Living Ocean & Astral Sky-Whales",subtitle:"Floating obsidian-gold Torii sanctuaries & mossy basalt islets beneath 5 gliding bioluminescent sky-leviathans.",durationMs:1e4,stageId:"dream_hub",variant:"i",filter:"oneiric_mikoshi",intensity:.9,warmthPct:90,atmosphereFx:"nebula_whales"},{index:15,tag:"CHAPTER 15 / 17 · ORIGAMI CONSTELLATION VAULT",title:"Folded Washi Cathedral & Glass Chimes",subtitle:"Backlit Japanese folded-paper arches, 64 floating origami cranes & 36 swaying prismatic optical wind chimes.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"j",filter:"opaline_mirage",intensity:.9,warmthPct:90,atmosphereFx:"crystal_chimes"},{index:16,tag:"CHAPTER 16 / 17 · MYCELIUM STAR-FOREST",title:"Glowing Fungal Canopy & Morpho Star-Moths",subtitle:"Giant translucent bioluminescent mushroom umbrellas, 72 iridescent morpho moths & Velvet Thermal Aurora.",durationMs:1e4,stageId:"dream_hub",variant:"k",filter:"thermal_aurora",intensity:.88,warmthPct:90,atmosphereFx:"prism_butterflies"},{index:17,tag:"CHAPTER 17 / 18 · ESCHER SKY AQUEDUCTS",title:"Impossible Stairwells & Anti-Gravity Ribbons",subtitle:"Gravity-defying metaphysical arches, upward-spiraling liquid fountains & hand-dyed Batik Silk tapestries.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"l",filter:"batik_silk",intensity:.9,warmthPct:90,atmosphereFx:"gravity_fountains",lightMood:"golden_hour"},{index:18,tag:"CHAPTER 18 / 20 · EINSTEIN-RING ROSE PORTAL",title:"Gravitational Lens & 8-Fold Cathedral Mandala",subtitle:"Relativistic Einstein-ring optical refraction bending Solaris Torii shrines & gliding astral sky-whales.",durationMs:1e4,stageId:"dream_hub",variant:"i",filter:"oneiric_mikoshi",leftFilter:"abyssal_stargate",blendMix:.44,intensity:.9,warmthPct:90,atmosphereFx:"nebula_whales",prismFold:9},{index:19,tag:"CHAPTER 19 / 20 · CHAGALL VELVET GOUACHE",title:"Nocturnal Storybook Conservatory",subtitle:"Deep lapis-ultramarine & plum gouache strokes on cotton-rag paper with chalk starlight haloes.",durationMs:9500,stageId:"dream_hub",variant:"e",filter:"chagall_gouache",intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores"},{index:20,tag:"CHAPTER 20 / 22 · PRISMATIC SOAP-FILM",title:"Liquid Black-Opal Dichroic Abyss",subtitle:"Snell-law thin-film iridescent membrane gliding over obsidian monoliths & bioluminescent astral medusae.",durationMs:1e4,stageId:"dream_hub",variant:"g",filter:"prismatic_soapfilm",intensity:.92,warmthPct:90,atmosphereFx:"biolum_jellyfish",lightMood:"ultraviolet_midnight"},{index:21,tag:"CHAPTER 21 / 22 · TIFFANY ROSE-WINDOW ABYSS",title:"Sunken Stained-Glass & Dichroic Petals",subtitle:"Colossal backlit Art-Nouveau rose windows over abyssal water with 96 tumbling stained-glass petals.",durationMs:1e4,stageId:"dream_hub",variant:"m",filter:"prismatic_soapfilm",intensity:.88,warmthPct:90,atmosphereFx:"stained_rose_petals"},{index:22,tag:"CHAPTER 22 / 24 · FLOATING CLOUD TEMPLE",title:"Cumulus Prisms & Golden Foucault Pendulums",subtitle:"Sunlit peach-lavender cloud banks, levitating rainbow prisms & 7 colossal swinging brass pendulums.",durationMs:1e4,stageId:"dream_hub",variant:"n",filter:"chagall_gouache",intensity:.86,warmthPct:90,atmosphereFx:"foucault_pendulums"},{index:23,tag:"CHAPTER 23 / 24 · EBRU LIQUID MARBLING",title:"Ottoman Combed-Ink Escher Aqueducts",subtitle:"Cobalt, turquoise, saffron & crimson Ebru marbled paper veins gliding across gravity-defying arches.",durationMs:9500,stageId:"dream_hub",variant:"l",filter:"ebru_marbling",intensity:.9,warmthPct:90,atmosphereFx:"gravity_fountains"},{index:24,tag:"CHAPTER 24 / 30 · CRYSTALLINE BOREALIS",title:"Refractive Ice-Crystal Aurora Sanctuary",subtitle:"Cut-quartz rim refractions & silky emerald-amethyst borealis curtains over Tiffany rose windows.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"m",filter:"crystalline_borealis",intensity:.9,warmthPct:90,atmosphereFx:"stained_rose_petals"},{index:25,tag:"CHAPTER 25 / 30 · WIND-ORGAN DESERT CATHEDRAL",title:"Singing Basalt Megastructures & Spice Mirage",subtitle:"Towering split-basalt wind-organ turbines pouring golden sand curtains beneath a ringed planet.",durationMs:1e4,stageId:"dream_hub",variant:"w",filter:"dune_spice_mirage",intensity:.86,warmthPct:90,atmosphereFx:"spice_sand_ribbons"},{index:26,tag:"CHAPTER 26 / 30 · ALPINE INK-RING MONOLITHS",title:"Calligraphic Smoke Rings & Robed Vigil",subtitle:"Floating matte-obsidian monoliths in alpine cloud mist surrounded by silent hooded figures.",durationMs:1e4,stageId:"dream_hub",variant:"y",filter:"arrival_ink_wash",intensity:.84,warmthPct:84,atmosphereFx:"robed_vigil_choir"},{index:27,tag:"CHAPTER 27 / 30 · RELATIVISTIC TIDAL HORIZON",title:"Dual-Arch Event Horizon & Crystal Surf",subtitle:"Doppler-beamed Kerr accretion arch rising above frozen glass tidal crests & inverse-entropy sand.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"z",filter:"gargantua_doppler_warp",intensity:.86,warmthPct:90,atmosphereFx:"chrono_sand_vortex"},{index:28,tag:"CHAPTER 28 / 30 · ROBED VIGIL PROCESSION",title:"Faceless Hooded Silhouettes Under Eclipse",subtitle:"Slender legless robed silhouettes dissolving into mirror-water mist beneath a veiled crescent.",durationMs:1e4,stageId:"dream_hub",variant:"ac",filter:"oneiric_mikoshi",intensity:.8,warmthPct:90,atmosphereFx:"starlight_spores",triggerPulseAtMs:3600},{index:29,tag:"CHAPTER 29 / 30 · VEILED CHOIR AMPHITHEATER",title:"Thirty-Six Silent Watchers & Incense Oculus",subtitle:"Concentric obsidian water-steps ringed by 36 draped silhouettes under spiraling incense light.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"ad",filter:"impasto_reverie",intensity:.82,warmthPct:86,atmosphereFx:"ember_lanterns"},{index:30,tag:"CHAPTER 30 / 30 · NON-EUCLIDEAN VORTEX CODA",title:"Prismatic Shimmer Glade & Vortex Tunnel",subtitle:"Cellular soap-film crystal trees bending into our new Non-Euclidean Vortex Tunnel optical lens.",durationMs:1e4,stageId:"dream_hub",variant:"ab",filter:"shimmer_refraction_bloom",intensity:.88,warmthPct:88,atmosphereFx:"prism_butterflies",prismFold:12}],ja=[{id:"none",label:"Atmos: Default"},{id:"inverted_rain",label:"Atmos: ↑ Gold Rain"},{id:"starlight_spores",label:"Atmos: ✦ Bokeh Spores"},{id:"eclipse_shards",label:"Atmos: ◆ Eclipse Shards"},{id:"aurora_ribbons",label:"Atmos: 〰 Aurora Curtains"},{id:"celestial_rings",label:"Atmos: ◯ Astrolabe Rings"},{id:"ember_lanterns",label:"Atmos: ✧ Sky Lanterns"},{id:"memory_frames",label:"Atmos: ▭ Memory Slides"},{id:"biolum_jellyfish",label:"Atmos: 🪼 Astral Medusae"},{id:"portal_vortex",label:"Atmos: ◎ Horizon Wormhole"},{id:"crystal_chimes",label:"Atmos: ✧ Glass Wind Chimes"},{id:"nebula_whales",label:"Atmos: 🐋 Astral Sky-Whales"},{id:"prism_butterflies",label:"Atmos: 🦋 Morpho Star-Moths"},{id:"gravity_fountains",label:"Atmos: ✦ Liquid Ribbons"},{id:"stained_rose_petals",label:"Atmos: ❀ Rose-Glass Petals"},{id:"foucault_pendulums",label:"Atmos: ⌖ Foucault Pendulums"},{id:"droplet_fleet",label:"Atmos: 💧 Mirror Teardrop Fleet"},{id:"spice_sand_ribbons",label:"Atmos: 🏜️ Amber Spice Ribbons"},{id:"calligraphic_ink_rings",label:"Atmos: ⭕ Calligraphic Ink-Rings"},{id:"chrono_sand_vortex",label:"Atmos: ⏳ Rising Sand & Sundials"},{id:"robed_vigil_choir",label:"Atmos: 🕯️ Robed Vigil Silhouettes"},{id:"robed_drifting_echoes",label:"Atmos: 👤 Drifting Robed Echoes"}],wo=[{id:0,label:"Lens: Normal"},{id:1,label:"Lens: ◈ 3-Fold Prism"},{id:2,label:"Lens: ✳ 6-Fold Mandala"},{id:3,label:"Lens: ⇅ Escher Horizon"},{id:4,label:"Lens: ✦ Droste Portal"},{id:5,label:"Lens: ◎ IMAX Fisheye"},{id:6,label:"Lens: ◐ Poincaré Disk"},{id:7,label:"Lens: ≋ Anamorphic Mirage"},{id:8,label:"Lens: ✺ 8-Fold Rose Mandala"},{id:9,label:"Lens: ◌ Einstein-Ring Warp"},{id:10,label:"Lens: ⧖ Möbius Spiral"},{id:11,label:"Lens: ✧ 12-Facet Prism"},{id:12,label:"Lens: 🌀 Vortex Tunnel"},{id:13,label:"Lens: ◈ Diamond Split-Prism"}],jt=[{id:0,label:"1/7 · Signature Classics",filters:["filmic_clean","oneiric_mikoshi","impasto_reverie","opaline_mirage"]},{id:1,label:"2/7 · Optical & Surreal",filters:["kintsugi_cyanotype","abyssal_stargate","melting_solarium","prismatic_soapfilm"]},{id:2,label:"3/7 · Fine Art & Gouache",filters:["ukiyoe_woodblock","klimt_mosaic","copperplate_etching","chagall_gouache"]},{id:3,label:"4/7 · Light & Atmosphere",filters:["turner_stormlight","stained_glass_caustics","aerochrome_kirlian","thermal_aurora"]},{id:4,label:"5/7 · Print & Silk",filters:["solar_risograph","liquid_mercury","bioluminescent_sumie","batik_silk"]},{id:5,label:"6/7 · Ethereal & Marbled",filters:["ebru_marbling","crystalline_borealis","lucid_palimpsest","velvet_phosphene"]},{id:6,label:"7/8 · Velvet, Enamel & Jewel",filters:["redon_pastel_velour","cloisonne_enamel","ebru_marbling","chagall_gouache"]},{id:7,label:"8/9 · Sci-Fi Megastructures",filters:["sophon_sky_circuit","dune_spice_mirage","dimensional_foil_fold","solaris_liquid_prism"]},{id:8,label:"9/9 · Arrival / Horizon / Shimmer",filters:["arrival_ink_wash","gargantua_doppler_warp","shimmer_refraction_bloom","solaris_liquid_prism"]}],Lt=[{id:"default",label:"Light: Biome Default"},{id:"blood_eclipse",label:"Light: Blood Eclipse"},{id:"ultraviolet_midnight",label:"Light: UV Midnight"},{id:"golden_hour",label:"Light: Golden Hour"},{id:"glacial_cryo",label:"Light: Glacial Cryo"},{id:"opalescent_dawn",label:"Light: Opalescent Dawn"}],br=[{rank:1,chapterTag:"01 · OPENING COSMOS",title:"Silver Disk, Gold Horizon",stageId:"title",variant:"c",quote:"The disk is silver and only the horizon burns gold. It looks photographed, and the quiet serif title trusts it."},{rank:2,chapterTag:"02 · ACROSS THE TABLE",title:"The Face Memory Wiped Away",stageId:"dialogue_dream",variant:"b",warmthPct:88,quote:"The face is wiped away, but the hands and the steam are not. That is how memory keeps a person."},{rank:3,chapterTag:"03 · IMPASTO REVERIE",title:"Two Cups, Two Empty Chairs",stageId:"dream_walk_kitchen",variant:"a",filter:"impasto_reverie",intensity:.86,warmthPct:90,landmark:"kitchen",quote:"The same table, now a painting you can walk up to. Two cups still steaming, two empty chairs."},{rank:4,chapterTag:"04 · ONEIRIC MIKOSHI",title:"The Eclipse Turns Violet",stageId:"dream_hub",variant:"a",filter:"oneiric_mikoshi",intensity:.88,warmthPct:90,quote:"On one side, stone. On the other, violet haze, columns thinning to glass and koi smeared into lantern light."},{rank:5,chapterTag:"05 · LUCID PALIMPSEST",title:"Three Mirrors, One Turning Head",stageId:"dream_walk_mirror",variant:"c",filter:"lucid_palimpsest",intensity:.9,warmthPct:90,quote:"Turn your head and the world lags behind: three mirrors, copper and blue ghosts, koi drawn out into streaks."},{rank:6,chapterTag:"06 · OPALINE MIRAGE",title:"Mother-of-Pearl Drowned Cathedral",stageId:"dream_walk_mirror",variant:"d",filter:"opaline_mirage",intensity:.88,warmthPct:90,quote:"Opaline needed architecture. These ribs catch it like wet shell, and one pale mirror waits at the end of the nave."},{rank:7,chapterTag:"07 · VELVET PHOSPHENE",title:"Warmth Leaves the Room",stageId:"dream_walk_threshold",variant:"b",filter:"velvet_phosphene",intensity:.89,warmthPct:28,quote:"The room never changes shape. Magenta veins drain to ice blue, and the white door stays exactly as bright."},{rank:8,chapterTag:"08 · CRYO CODA",title:"One Small Ring, Five Years",stageId:"hibernation_instruments",variant:"c",warmthPct:28,quote:"After all that color, one small silver ring in the dark and a five-year sleep. The restraint is what lands."}],He=[{id:"filmic_clean",category:"clean",label:"Filmic Clean",shortDesc:"Baseline ACES filmic lighting, soft bloom & subtle grain (for clean reference)."},{id:"nocturne_halation",category:"clean",label:"Nocturne Halation",shortDesc:"Velvet abyssal shadows, warm anamorphic halation bleed & gentle chromatic drift."},{id:"oneiric_mikoshi",category:"psychedelic",label:"1 · Oneiric Mikoshi",swatch:["#9b6cff","#f6b868"],shortDesc:"Dreamy non-digital Cyberpunk 2077 memory-space: 3D world-space contour pulse waves, velvet dissolution & silky ghost trails."},{id:"impasto_reverie",category:"psychedelic",label:"2 · Impasto Reverie",swatch:["#e0944c","#5878a8"],shortDesc:"Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt."},{id:"opaline_mirage",category:"psychedelic",label:"3 · Opaline Mirage",swatch:["#9cf0e8","#f2b8e8"],shortDesc:"Mother-of-pearl 3D normal interference, curved 4-band liquid prism dispersion & dreamy mirage refraction."},{id:"lucid_palimpsest",category:"psychedelic",label:"4 · Lucid Palimpsest",swatch:["#d98850","#589ce0"],shortDesc:"Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons."},{id:"velvet_phosphene",category:"psychedelic",label:"5 · Velvet Phosphene",swatch:["#e04ca8","#68c8ff"],shortDesc:"Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%."},{id:"shimmer_refraction",category:"psychedelic",label:"6 · Shimmer Refraction",swatch:["#6eead4","#e8a2ff"],shortDesc:"Annihilation-inspired living prism: breathing depth-warped air, soap-film edge iridescence & curved peripheral crystal echoes."},{id:"kintsugi_cyanotype",category:"psychedelic",label:"7 · Kintsugi Cyanotype",swatch:["#1e5ea8","#ffbd4a"],shortDesc:"Herschel Prussian-blue solarized photogram crisscrossed by molten 3D world-space gold-leaf fracture veins."},{id:"abyssal_stargate",category:"psychedelic",label:"8 · Abyssal Stargate",swatch:["#5b34e0","#38d8f0"],shortDesc:"Relativistic gravitational dream-lens pulling horizons into concentric mandala mist & long iridescent koi light-ribbons."},{id:"melting_solarium",category:"psychedelic",label:"9 · Melting Solarium",swatch:["#f05a32","#28d4c8"],shortDesc:"1960s liquid mineral-oil projection in 3D: swirling advection currents, orchid-vermilion-turquoise glaze & sunlit meniscus rings."},{id:"bioluminescent_sumie",category:"psychedelic",label:"10 · Bioluminescent Sumi-e",swatch:["#20e2c8","#f26a92"],shortDesc:"Wet Japanese ink-wash bleeding across mulberry rice paper with glowing deep-sea cyan-coral silhouette fire & abyssal spores."},{id:"stained_glass_caustics",category:"psychedelic",label:"11 · Stained-Glass Caustics",swatch:["#f4a438","#34c4e8"],shortDesc:"3D world-space leaded cathedral stained-glass jewel panes washed in animated underwater golden-prismatic caustic webs."},{id:"aerochrome_kirlian",category:"psychedelic",label:"12 · Aerochrome Kirlian",swatch:["#f02e56","#4ce2f0"],shortDesc:"Kodak Aerochrome crimson-rose infrared film stock radiating electric cyan-gold Kirlian corona halos off 3D silhouettes."},{id:"solar_risograph",category:"psychedelic",label:"13 · Solar Risograph",swatch:["#ff5062","#263a88"],shortDesc:"Hand-printed 3-plate Japanese Risograph art-book print: misregistered indigo, fluorescent coral & harvest gold soy inks on cotton paper."},{id:"liquid_mercury",category:"psychedelic",label:"14 · Liquid Mercury Opal",swatch:["#d6e4f2","#c090e8"],shortDesc:"Cocteau-inspired molten obsidian & rippling liquid quicksilver world reflecting a shimmering petrol-opal sky dome."},{id:"ukiyoe_woodblock",category:"psychedelic",label:"15 · Ukiyo-e Woodblock",swatch:["#1e3e82","#e85838"],shortDesc:"Hokusai/Hiroshige carved cherrywood block print: crisp sumi outlines, bokashi indigo-vermilion pigment wash & stylized sea crests."},{id:"klimt_mosaic",category:"psychedelic",label:"16 · Klimt Gold Mosaic",swatch:["#f5be3e","#2650c4"],shortDesc:"Gustav Klimt & Ravenna Byzantine hammered 24k gold-leaf tesserae inlaid with shimmering lapis lazuli, emerald & garnet tiles."},{id:"copperplate_etching",category:"psychedelic",label:"17 · Copperplate Etching",swatch:["#d8c49e","#382418"],shortDesc:"17th-century Hevelius star atlas & Piranesi burin cross-hatching on antique vellum illuminated with delicate gilt celestial highlights."},{id:"turner_stormlight",category:"psychedelic",label:"18 · Turner Storm-Light",swatch:["#f4a842","#3a4c78"],shortDesc:"J.M.W. Turner incandescent romantic seascape glaze: diagonal painterly brushwork, crepuscular sky shafts & molten gold sea light."},{id:"batik_silk",category:"psychedelic",label:"19 · Psychedelic Batik Silk",swatch:["#f6a828","#c83496"],shortDesc:"Hand-dyed Art-Nouveau hot-wax tjanting crackle veins isolating glowing saffron, indigo, orchid & peacock-turquoise silk dyes."},{id:"thermal_aurora",category:"psychedelic",label:"20 · Velvet Thermal Aurora",swatch:["#3448f0","#ff6438"],shortDesc:"James Turrell × Olafur Eliasson radiant spectral heat-bloom mapping 3D depth & luminance into velvety glowing isotherm contours."},{id:"chagall_gouache",category:"psychedelic",label:"21 · Chagall Velvet Gouache",swatch:["#2954d6","#e8a246"],shortDesc:"Marc Chagall nocturnal lapis, plum & buttercup-ochre opaque gouache brushstrokes on cold-press cotton-rag paper with moonlit chalk haloes."},{id:"prismatic_soapfilm",category:"psychedelic",label:"22 · Prismatic Soap-Film",swatch:["#d438b8","#22d99b"],shortDesc:"Physical thin-film optical interference: jewel-like black-opal & peacock-feather iridescence drifting organically across obsidian shadows."},{id:"ebru_marbling",category:"psychedelic",label:"23 · Ebru Liquid Marbling",swatch:["#1e5cd4","#e88b3a"],shortDesc:"Living Ottoman Ebru paper marbling: combed cobalt, turquoise, saffron & crimson fluid pigment bands flowing organically across cotton-rag grain."},{id:"crystalline_borealis",category:"psychedelic",label:"24 · Crystalline Borealis",swatch:["#22e0a8","#8c54f0"],shortDesc:"Refractive diamond-quartz edge facets & 22° ice haloes bathed in flowing emerald, cyan & amethyst Northern Lights curtains."},{id:"redon_pastel_velour",category:"psychedelic",label:"25 · Redon Pastel Velour",swatch:["#6f4be0","#f0a668"],shortDesc:"Odilon Redon nocturnal dry-pastel chalk rubbed over toothed velvet paper — luminous indigo, lilac, rose & peach dust halos."},{id:"cloisonne_enamel",category:"psychedelic",label:"26 · Cloisonné Gold Enamel",swatch:["#1c7ed6","#e8a232"],shortDesc:"Grand-Feu Japanese/Byzantine cloisonné: bent 24k gold filigree wires enclosing glowing convex lapis, jade, ruby & amber glass wells."},{id:"sophon_sky_circuit",category:"psychedelic",label:"27 · Unfolded Sky-Circuit",swatch:["#2ec8f0","#f0b652"],shortDesc:"Counter-rotating logarithmic celestial circuit-mandalas etched across sky & mirror water while preserving crisp foreground architecture."},{id:"dune_spice_mirage",category:"psychedelic",label:"28 · Desert Spice Mirage",swatch:["#e88c34","#f8d288"],shortDesc:"Rising atmospheric heat-shimmer refraction & luminous wind-borne golden dust ribbons — cooling to frozen arctic salt-mirage at 28% Warmth."},{id:"dimensional_foil_fold",category:"psychedelic",label:"29 · 2D Dimensional Foil",swatch:["#6c54f0","#58e8ff"],shortDesc:"Dual-vector dimensional collapse: immediate foreground stays rich 3D while distant architecture folds into stark graphic 2D planar strata."},{id:"solaris_liquid_prism",category:"psychedelic",label:"30 · Sentient Liquid Prism",swatch:["#18c8b8","#f09440"],shortDesc:"Living liquid-glass ocean refraction with sinuous optical caustic webs, oil-on-mercury pearlescence & bioluminescent teal-amber rims."},{id:"arrival_ink_wash",category:"psychedelic",label:"31 · Arrival Ink-Mist Wash",swatch:["#c9bca8","#485a72"],shortDesc:"Monochrome calligraphic sumi-e mist & alpine fog contours edged in delicate warm gold or cryo-silver light."},{id:"gargantua_doppler_warp",category:"psychedelic",label:"32 · Relativistic Doppler Warp",swatch:["#f2a442","#48a4ff"],shortDesc:"Schwarzschild peripheral Einstein-ring bend with warm approaching amber redshift on one side and receding Cherenkov blueshift on the other."},{id:"shimmer_refraction_bloom",category:"psychedelic",label:"33 · Prismatic Shimmer Bloom",swatch:["#e062ff","#42f2d2"],shortDesc:"Living cellular iridescent soap-film refraction waves rippling gently across distant architecture while keeping warm shrines crisp."}],ka=[{id:"point_bloom",label:"01 · Cold Start / Bloom",animCue:"anim_transfer"},{id:"exploded_hull",label:"02 · Air-Gapped Hull",animCue:"anim_blind_clock"},{id:"clock_dial",label:"03 · 41,802 Yr Clock",animCue:"anim_epochs"},{id:"sol_centauri",label:"04 · Sol–α Centauri",animCue:"anim_shell"},{id:"survey_net",label:"05 · 10-LY Survey Net",animCue:"anim_shell"},{id:"pair_link",label:"06 · 1419 ↔ 1420 Pair",animCue:"anim_shell"},{id:"aperture_open",label:"07 · Aperture Unseal",animCue:"anim_aperture"}],dt=[{id:"title",index:1,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Title Screen",subtitle:"Blending original live starfield (0) with First Signal Black Hole (A)",description:"Compare 0 (Original) and A (Afterlight Black Hole) against three tailored 0×A blends that pair our real 18,000-star sky with the black hole and Zeiss restraint.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Live Sky",origin:"original",summary:"Current Instance-1419 centered serif title floating over our live drifting 3D starfield."},{key:"a",badge:"A",name:"First Signal · Black Hole",origin:"elevated",summary:"Full Afterlight-inspired treatment: engraved orbital-9 seal on left + fiery First Signal black hole & nebula backdrop on right. Drag to orbit."},{key:"b",badge:"B",name:"0×A · Live Cosmos + Black Hole",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Our real 18,000-star OpticsScene sky behind the transparent relativistic Black Hole (occluding stars behind its event horizon!) + engraved orbital-9 seal."},{key:"c",badge:"C",name:"0×A · Quiet Zeiss Aperture Eclipse",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Original centered serif typography & Zeiss minimalism over our real starfield, with a cool champagne-silver Zeiss-tinted Black Hole breathing off-center."},{key:"d",badge:"D",name:"0×A · Deep Sky + Bronze Eclipse",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Our real deep-space starfield paired with the articulated bronze telescope eclipse probe & quiet Zeiss serif title."},{key:"e",badge:"E",name:"0×A · Quasar Jet Eclipse + Live Sky",origin:"hybrid",blendTag:"55% 0 · 45% JET",summary:"Our real 18,000-star sky occluded by a Chandra X-Ray synchrotron black hole firing twin helical polar quasar jets behind quiet Zeiss typography."},{key:"f",badge:"F",name:"0×A · 3D Celestial Astrolabe + Live Sky",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Five nested gyroscopic Zeiss silver-and-brass gimbal rings, a pulsing singularity prism core & 32 orbiting survey-shell beacons hovering over 18,000 real stars."},{key:"g",badge:"G",name:"0×A · Obsidian Singularity Monolith + Live Sky",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Kubrick 2001 × Tarkovsky 1:4:9 beveled obsidian slab housing an internal refracted nebula & breathing horizon seam, ringed by a dichroic halo & 24 quartz shards over 18,000 real stars."},{key:"h",badge:"H",name:"0×A · Zeiss Optical Nebula Eye + Live Sky",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Machined titanium-brass Zeiss objective barrel, voice-reactive 12-blade iris & MgF2 multi-coated concave glass sealing a living 3D Helix nebula over 18,000 real stars."},{key:"i",badge:"I",name:"Three-Sun Syzygy & Chrome Teardrop + Live Sky",origin:"hybrid",blendTag:"SCI-FI SUBJECT",summary:"Seamless mirror-chrome relativistic teardrop probe suspended in a chaotic 3-sun orbital dance (gold, crimson dwarf, blue giant) over 18,000 real stars."},{key:"j",badge:"J",name:"Monolithic Ring-Citadel & Desert Eclipse",origin:"hybrid",blendTag:"SCI-FI SUBJECT",summary:"Brutalist carved basalt & brushed-brass ring-citadel silhouetted before a colossal golden desert star with turbulent dust-corona rings."},{key:"k",badge:"K",name:"Acoustic Obsidian Monolith & Ink-Ring Halo",origin:"hybrid",blendTag:"ARRIVAL 3D",summary:"Curved matte-obsidian monolithic stone slab suspended inside a luminous rotating calligraphic smoke-ink ring over 18,000 real stars."},{key:"l",badge:"L",name:"Dual-Arch Relativistic Horizon & Tidal Beacon",origin:"hybrid",blendTag:"HORIZON 3D",summary:"Photorealistic spinning Kerr black hole with blazing asymmetric Doppler-beamed upper & lower accretion arches & orbiting brass tidal beacon."}]},{id:"overseer_wakeup",index:2,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Overseer · Cold Start",subtitle:"Blending 2D Zeiss Schematics (0) with First Signal Black Hole + 3D Charts (A)",description:"Preserves our original Layout A right-side Overseer dialogue while blending our clinical 2D Zeiss schematics directly with the 3D Black Hole & 3D Survey Net.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!0,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Zeiss Schematics",origin:"original",summary:"Current WakeupBriefingCanvas 2D vector diagrams (transfer wave, deep-time ring, 32-node survey net, aperture)."},{key:"a",badge:"A",name:"First Signal Black Hole + 3D Charts",origin:"elevated",summary:"Warm gold-amber Black Hole & 3D Clock / Sol–Centauri / Survey-Net / Pair-Link charts with obsidian-brass ribbon."},{key:"b",badge:"B",name:"0×A · Zeiss Glass Over Black Hole",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Layers our crisp 2D Zeiss telemetry hairlines transparently over the live 3D First Signal Black Hole & 3D orbital charts, preserving our clinical blue-slate dialogue."},{key:"c",badge:"C",name:"0×A · Cold-Glass Black Hole + Cyan 3D Net",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Pure 3D First Signal Black Hole & 3D Survey Net graded in cool champagne-silver & Zeiss cyan, seamlessly matching our original clinical Overseer chrome."},{key:"d",badge:"D",name:"0×A · Holographic Neural-Optic Resonance",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Surrounds the 3D Black Hole & all 7 Overseer phases with live Newton-ring optical interference & voice-reactive 3:2/5:4 Lissajous resonance harmonics."},{key:"e",badge:"E",name:"0×A · 4D Tesseract Projection Over Black Hole",origin:"hybrid",blendTag:"50% 0 · 50% 4D",summary:"True 4D-to-2D stereographic projection of a rotating 16-vertex hypercube in Zeiss cyan & champagne-gold breathing around the 3D Black Hole & all 7 phases."},{key:"f",badge:"F",name:"0×A · Celestial Orrery & Ephemeris Rings",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Surrounds the 3D Overseer Black Hole & all 7 phases with tilted brass-and-cyan planetary ephemeris rings (Sol, α Centauri, 10 LY Shell, 1419 ⇄ 1420) & voice-reactive beads."},{key:"g",badge:"G",name:"0×A · Horizon-Seam Interferometer & RA Dial",origin:"hybrid",blendTag:"58% 0 · 42% FX",summary:"Frames the 3D Overseer Black Hole & all 7 phases inside a 72-tick right-ascension dial with breathing Mach-Zehnder horizon-seam interference fringes."},{key:"h",badge:"H",name:"0×A · Robed Memory Bleed Behind Black Hole",origin:"hybrid",blendTag:"SILHOUETTES",summary:"Layers crisp Zeiss clinical telemetry over the 3D Black Hole while faint translucent hooded silhouettes breathe quietly in the outer peripheral shadow."}]},{id:"sibling_comms",index:3,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Sibling 1420 · Relay Call",subtitle:"Blending original sky-overlay comms (0) with Dual Black-Hole Relay (A)",description:"Keep our 14 light-minute sibling conversation feel while blending the live 3D starfield with twin eclipse relay orbs and mint-gold signal telemetry.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Sky Overlay Comms",origin:"original",summary:"Current live 3D sky with slim mint-accented 14 LIGHT-MIN · 14m LAG glass panel."},{key:"a",badge:"A",name:"Dual Black-Hole Relay",origin:"elevated",summary:"Warm gold Probe 1419 & Probe 1420 black-hole orbs with traveling carrier pulse and obsidian-brass comms column."},{key:"b",badge:"B",name:"0×A · Live Sky + Mint-Gold Dual Orbs",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our real 18,000-star sky behind transparent Dual-Orb Relay (warm gold 1419 + mint-teal 1420 orb & pulse) with our original slim mint comms glass panel."},{key:"c",badge:"C",name:"0×A · Live Sky + Brass-Mint Waveform",origin:"hybrid",blendTag:"80% 0 · 20% A",summary:"Unobstructed live navigable 3D starfield + our original comms layout gently elevated with warm brass-mint hairlines & voice-reactive carrier bars."},{key:"d",badge:"D",name:"0×A · 14-Min Quantum Ribbon + Dual Orbs",origin:"hybrid",blendTag:"50% 0 · 50% FX",summary:"Real 18,000-star sky + Mint-Gold Dual Orbs braided by a live 14-light-minute relativistic carrier wave packet & Zeiss-mint phase lock ring."},{key:"e",badge:"E",name:"0×A · 14-Min Minkowski Light-Cone Map",origin:"hybrid",blendTag:"60% 0 · 40% FX",summary:"Real 18,000-star sky + Mint-Gold Dual Orbs overlaid with expanding 14-light-minute relativistic spacetime light-cone wavefronts & causal delay telemetry."},{key:"f",badge:"F",name:"0×A · Dual-Beacon Gravitational Echo",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Real 18,000-star sky + Mint-Gold Dual Orbs linked by braided harmonic phase ribbons, quadrupole echo ellipses & a twin-channel 14-minute delay oscilloscope."}]},{id:"dream_hub",index:4,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Dream Hub · Multi-Room 3D vs 2D Cloud",subtitle:"Open navigable 3D dream hub with 0×A Twilight-Mist biomes & 5 Psychedelic Filters",description:"Compare 0 (2D Twilight Cloud) and A (Flooded Obsidian Courtyard) against 0×A dreamy biomes (Twilight Mist & Astral Glass) — test all 5 organic-psychedelic filters + Split Compare below!",defaultVariant:"b",defaultFilter:"oneiric_mikoshi",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Our current 2D pan-and-wipe condensation mist expanse (DreamWorldScene) with organic memory flashes and room surfaces."},{key:"a",badge:"A",name:"Flooded Obsidian Courtyard (Open 3D)",origin:"elevated",summary:"Amber eclipse ruins, fluted stone colonnades, falling golden sand curtains, and 4 glowing memory shrines over reflective water."},{key:"b",badge:"B",name:"0×A · Twilight Mist Courtyard (Indigo 3D)",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original Instance-1419 twilight-indigo Dream Cloud translated into 3D: drifting silk condensation veils, ochre shrine lanterns & glowing dew motes."},{key:"c",badge:"C",name:"0×A · Astral Glass Sanctuary (Cosmic 3D)",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Endless starlit aurora mirror-sea, levitating basalt-brass monolith shards, and giant translucent overhead Zeiss astrolabe rings framing the 4 shrines."},{key:"d",badge:"D",name:"Drowned Cathedral Sanctuary (Open 3D)",origin:"elevated",summary:"Submerged gothic vaults, volumetric cyan god-rays & rotating rose window — stunning paired with Oneiric Mikoshi or Opaline Mirage."},{key:"e",badge:"E",name:"0×A · Overgrown Celestial Conservatory (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Flooded shattered Zeiss meridian dome with 16 iron-brass vault ribs, hanging bioluminescent star-willows, rotating armillary spheres & lotus lanterns."},{key:"f",badge:"F",name:"0×A · Inverted-Time Clockwork Vault (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Colossal submerged astronomical gears & pendulums, upward-pouring golden hourglass sand cascades into a shattered crown, and levitating chairs & porcelain shards."},{key:"g",badge:"G",name:"0×A · Infinite Mirror-Prism Labyrinth (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Dichroic infinity-corridor monolith mirrors, suspended polyhedral prism chandeliers & a twin-crescent refracting halo above the endless mirror sea."},{key:"h",badge:"H",name:"0×A · Sunken Library of 1,417 Watches (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"52 curved obsidian-brass archive towers glowing with exactly 1,417 memory cylinders, 720 swirling parchment pages & suspended brass chandeliers."},{key:"i",badge:"I",name:"0×A · Solaris Mirror Torii Atoll (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Tarkovsky Solaris plasma-cloud twilight ringed by levitating obsidian-gold Torii shrines, mossy basalt islets & swaying lantern chimes."},{key:"j",badge:"J",name:"0×A · Origami Constellation Cathedral (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Backlit Japanese folded-washi cathedral ribs with luminous crease seams and 64 suspended floating origami cranes & star polyhedra."},{key:"k",badge:"K",name:"0×A · Bioluminescent Mycelium Star-Forest (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Giant translucent Miyazaki-inspired umbrella mushroom canopies with pulsing gill-rib waves, curling glowing roots & 480 rising fungal spores."},{key:"l",badge:"L",name:"0×A · Impossible Escher Sky Aqueducts (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Multi-tier metaphysical vaulted stone aqueducts, gravity-defying sideways staircases & upward-flowing turquoise water ribbons under twin moons."},{key:"m",badge:"M",name:"0×A · Sunken Tiffany Rose-Window Abyss (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Sweeping Art-Nouveau bronze ribs, colossal backlit stained-glass rose medallions, angled jewel shafts & refractive glass lotus lanterns over abyssal water."},{key:"n",badge:"N",name:"0×A · Floating Cloud-Step Prism Temple (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Magritte × Miyazaki sunlit peach-gold cumulus cloud banks, levitating marble archways & giant rotating optical prisms splitting pastel rainbow beams."},{key:"o",badge:"O",name:"0×A · Abyssal Coral-Glass Atoll (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Translucent blown-glass coral fans, sea-anemone chalices & rising pearl bubbles beneath Snell’s ocean window — bleaching to ghostly alabaster at low Warmth."},{key:"p",badge:"P",name:"0×A · Night-Sea Lantern Pavilion (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Spirited Away × Kyoto floating shoji tea-pavilions, vermilion moon-arches & 192 glowing rice-paper water lanterns reflecting beneath a giant harvest moon."},{key:"q",badge:"Q",name:"0×A · Amber Sakura Observatory (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Gnarled dusk sakura boughs over mirror water with 1,152 falling petals & hanging brass astrolabe meridians — frosting over with snow at low Warmth."},{key:"r",badge:"R",name:"0×A · Kaleido Mirror Orb Sanctum (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Arched basalt-and-brass infinity mirrors, vertical golden silk filaments & constellations of floating liquid-mercury & champagne-opal mirror orbs."},{key:"s",badge:"S",name:"SCI-FI · Singing Amber Megalith Basin (3D)",origin:"hybrid",blendTag:"DUNE-MOOD",summary:"Monumental brutalist basalt ziggurats, wind-rippled golden dunes, glowing solar slits & drifting amber spice motes under a colossal eclipsed desert sun."},{key:"t",badge:"T",name:"SCI-FI · Three-Sun Syzygy Mirror Flats (3D)",origin:"hybrid",blendTag:"3-BODY MOOD",summary:"Chaotic triple-sun sky (gold, crimson, sapphire) reflecting over mirror salt flats flanked by colossal swinging obsidian pendulums & chrome teardrop probes."},{key:"u",badge:"U",name:"SCI-FI · Unfolded Dimension Sky-Vault (3D)",origin:"hybrid",blendTag:"SOPHON MOOD",summary:"180° luminous rotating cosmic circuit-mandala unfolding across heaven above tilted circuit-glass monolith slabs & nested brass hyper-rings."},{key:"v",badge:"V",name:"SCI-FI · Sentient Ocean & Time-Tesseract (3D)",origin:"hybrid",blendTag:"SOLARIS/5D",summary:"Infinite 22m amber memory-string bookshelf towers rising from a sentient liquid-glass ocean ringed by morphing iridescent memory waves."},{key:"w",badge:"W",name:"SCI-FI · Wind-Organ Desert Cathedral (3D)",origin:"hybrid",blendTag:"DUNE-EPIC",summary:"Cyclopean split basalt-and-brass turbine cathedrals pouring curtains of golden sand beneath a towering ringed gas giant & crescent moon."},{key:"x",badge:"X",name:"SCI-FI · 2D-Foil Horizon Collapse (3D)",origin:"hybrid",blendTag:"FOIL-EPIC",summary:"A luminous prismatic sky-fracture peeling space into planar wireframe geometry as obsidian observatories dissolve into rotating nacre folios."},{key:"y",badge:"Y",name:"SCI-FI · Acoustic Ink-Ring Monoliths (3D)",origin:"hybrid",blendTag:"ARRIVAL",summary:"Levitating smooth matte-obsidian monoliths emerging from alpine cloud mist beside hovering calligraphic smoke-ink circular logograms & brass chimes."},{key:"z",badge:"Z",name:"SCI-FI · Relativistic Tidal Horizon (3D)",origin:"hybrid",blendTag:"HORIZON",summary:"Colossal horizon-spanning gravitational-lensing accretion disk towering over mirror water flanked by translucent crystalline glass tidal-wave crests."},{key:"aa",badge:"AA",name:"SCI-FI · Chrono Jade Obelisks (3D)",origin:"hybrid",blendTag:"CHRONO-3D",summary:"Canted emerald-jade crystalline monoliths wrapped in rotating brass horology rings, upward-flowing golden sand & an immense glowing celestial sundial."},{key:"ab",badge:"AB",name:"TRIPPY · Prismatic Shimmer Glade (3D)",origin:"hybrid",blendTag:"SHIMMER-3D",summary:"Branching blown-glass crystal trees & flowering glass-antler arches beneath a swirling soap-film rainbow dome that freezes into diamond frost at 28%."},{key:"ac",badge:"AC",name:"DREAM · Robed Vigil Procession (3D)",origin:"hybrid",blendTag:"SILHOUETTES",summary:"Solemn faceless hooded robed silhouettes (no legs, dissolving misty hems) lining the mirror-water causeway beneath a veiled crescent eclipse & towering Sovereign figure."},{key:"ad",badge:"AD",name:"DREAM · Veiled Choir Amphitheater (3D)",origin:"hybrid",blendTag:"SILHOUETTES",summary:"Concentric sunken obsidian water-steps ringed by 36 silent faceless hooded figures turned inward beneath an opalescent twilight incense oculus."},{key:"ae",badge:"AE",name:"DREAM · Infinite Mirror-Hall of Robed Figures (3D)",origin:"hybrid",blendTag:"ROBED-MIRROR",summary:"Tall obsidian-and-brass infinity-mirror portals receding down black reflective water, flanked by slender legless faceless robed silhouettes holding levitating candle-chalices under a twin-crescent eclipse."},{key:"af",badge:"AF",name:"DREAM · Dune Pilgrimage of Veiled Monoliths (3D)",origin:"hybrid",blendTag:"DUNE-ROBED",summary:"Colossal ringed desert planet & tilted brutalist compass-monoliths framing a solemn wind-whipped pilgrimage of slender legless hooded figures gliding across amber/ice mirror water."}]},{id:"dream_walk_kitchen",index:5,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · The Kitchen (Psychedelic Pilgrimage)",subtitle:"42m winding dreamy approach to the Spouse memory table",description:"Walk the curved causeway with 5 organic-psychedelic 3D filters (Oneiric Mikoshi, Impasto Reverie, Opaline Mirage, Lucid Palimpsest, Velvet Phosphene) + live Split Compare.",defaultVariant:"b",defaultFilter:"impasto_reverie",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Sculpted Eclipse Causeway",origin:"elevated",summary:"Fluted sandstone colonnades, floating lintels pouring golden sand curtains, torn linen banners & detailed kitchen table."},{key:"b",badge:"B",name:"0×A · Twilight Mist Causeway",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Original twilight-indigo mist & condensation silk veils drifting around dark columns while the warm amber kitchen table glows like a fragile ember ahead."},{key:"c",badge:"C",name:"0×A · Astral Glass Causeway",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Starlit aurora dome mirrored in dark obsidian glass, levitating monolith fragments, and colossal celestial astrolabe rings overhead."},{key:"d",badge:"D",name:"Liminal Nocturne Pier (Eerie Fog)",origin:"elevated",summary:"Rain-rippled black reflection water, leaning sodium streetlamps in dense slate fog, floating dark window frames & isolated table."},{key:"e",badge:"E",name:"0×A · Overgrown Conservatory Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Shattered celestial botanical dome arching over the kitchen pilgrimage with swaying glowing willow curtains & brass equatorial armillaries."},{key:"f",badge:"F",name:"0×A · Clockwork Hourglass Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk between slowly turning submerged horology gears, levitating chairs & rising golden sand streams toward the glowing kitchen table."},{key:"g",badge:"G",name:"0×A · Mirror-Prism Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Traverse concentric arcs of glowing dichroic infinity-mirror monoliths & hanging prism chandeliers toward the warm kitchen table."},{key:"h",badge:"H",name:"0×A · Library of 1,417 Watches Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk through towering submerged shelves of 1,417 glowing watch cylinders & rising golden pages toward the warm kitchen table."},{key:"i",badge:"I",name:"0×A · Solaris Torii Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Approach the glowing kitchen table beneath a curved pilgrimage avenue of floating obsidian-gold Torii gates & swaying lantern bells."},{key:"j",badge:"J",name:"0×A · Origami Vault Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk through backlit folded-paper cathedral arches and hovering origami constellation cranes toward the warm kitchen table."},{key:"k",badge:"K",name:"0×A · Mycelium Star-Forest Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Approach the glowing kitchen table beneath pulsing bioluminescent mushroom umbrellas, luminous root arches & drifting fungal spores."},{key:"l",badge:"L",name:"0×A · Escher Sky Aqueduct Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk beneath impossible vaulted aqueducts, inverted stone stairwells & upward-flowing water streams toward the warm kitchen table."},{key:"m",badge:"M",name:"0×A · Stained-Glass Rose Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Approach the glowing kitchen table beneath colossal backlit Tiffany stained-glass rose windows & floating glass lotus lanterns."},{key:"n",badge:"N",name:"0×A · Floating Cloud-Step Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk across sunlit cumulus cloud banks and rotating rainbow sun-catcher prisms toward the warm kitchen table."},{key:"o",badge:"O",name:"0×A · Coral-Glass Reef Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Approach the glowing kitchen table flanked by translucent bioluminescent coral-glass fans and rising pearl bubble columns."},{key:"p",badge:"P",name:"0×A · Night-Sea Lantern Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk across a quiet midnight ocean lined with 192 floating rice-paper lanterns and vermilion moon-arches toward the kitchen table."},{key:"q",badge:"Q",name:"0×A · Amber Sakura Orchard Walk (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Approach the warm kitchen table beneath gnarled sakura boughs, falling rose petals and gently swaying brass astrolabe rings."},{key:"r",badge:"R",name:"0×A · Infinity Mirror Orb Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk between basalt-and-brass infinity mirror arches and levitating mercury-opal sphere constellations toward the kitchen table."},{key:"s",badge:"S",name:"SCI-FI · Singing Amber Megalith Walk (3D)",origin:"hybrid",blendTag:"DUNE-MOOD",summary:"Walk past monumental basalt ziggurats, golden sand dunes & drifting amber spice motes toward the warm kitchen table."},{key:"t",badge:"T",name:"SCI-FI · Three-Sun Syzygy Flats Walk (3D)",origin:"hybrid",blendTag:"3-BODY MOOD",summary:"Walk beneath three orbiting suns, colossal swinging obsidian pendulums & silent mirror-chrome teardrop probes toward the kitchen table."},{key:"u",badge:"U",name:"SCI-FI · Unfolded Dimension Vault Walk (3D)",origin:"hybrid",blendTag:"SOPHON MOOD",summary:"Approach the warm kitchen table beneath a 180° rotating cosmic circuit sky-vault & tilted glass monolith slabs."},{key:"v",badge:"V",name:"SCI-FI · Sentient Ocean Tesseract Walk (3D)",origin:"hybrid",blendTag:"SOLARIS/5D",summary:"Walk between 22m golden memory-bookshelf light towers rising out of a living liquid-glass ocean toward the kitchen table."},{key:"w",badge:"W",name:"SCI-FI · Wind-Organ Cathedral Walk (3D)",origin:"hybrid",blendTag:"DUNE-EPIC",summary:"Approach the kitchen table through towering split-basalt wind-organ turbines pouring golden sand beneath a giant ringed planet."},{key:"x",badge:"X",name:"SCI-FI · 2D-Foil Horizon Walk (3D)",origin:"hybrid",blendTag:"FOIL-EPIC",summary:"Walk toward the kitchen table beneath a prismatic sky-fracture as obsidian observatories unwind into luminous rotating folios."},{key:"y",badge:"Y",name:"SCI-FI · Alpine Ink-Ring Monolith Walk (3D)",origin:"hybrid",blendTag:"ARRIVAL",summary:"Walk across misty alpine mirror water between levitating obsidian monoliths & floating smoke-ink circular logograms toward the kitchen table."},{key:"z",badge:"Z",name:"SCI-FI · Relativistic Tidal Pier Walk (3D)",origin:"hybrid",blendTag:"HORIZON",summary:"Approach the warm kitchen table between frozen crystalline glass tidal waves beneath a blazing horizon-spanning black-hole accretion arch."},{key:"aa",badge:"AA",name:"SCI-FI · Chrono Jade Obelisk Walk (3D)",origin:"hybrid",blendTag:"CHRONO-3D",summary:"Walk between canted emerald-jade time obelisks, rising golden sand curtains & rotating brass sundials toward the kitchen table."},{key:"ab",badge:"AB",name:"TRIPPY · Prismatic Shimmer Glade Walk (3D)",origin:"hybrid",blendTag:"SHIMMER-3D",summary:"Approach the warm kitchen table through translucent rainbow-refracting glass trees & drifting prism fireflies."},{key:"ac",badge:"AC",name:"DREAM · Robed Vigil Kitchen Procession (3D)",origin:"hybrid",blendTag:"SILHOUETTES",summary:"Walk between facing aisles of tall faceless hooded robed silhouettes holding suspended brass lantern halos toward the glowing kitchen table."},{key:"ad",badge:"AD",name:"DREAM · Veiled Choir Kitchen Amphitheater (3D)",origin:"hybrid",blendTag:"SILHOUETTES",summary:"Approach the steaming kitchen table inside a tiered obsidian amphitheater watched silently by 36 draped robed silhouettes."},{key:"ae",badge:"AE",name:"DREAM · Infinite Mirror-Hall Kitchen Aisle (3D)",origin:"hybrid",blendTag:"ROBED-MIRROR",summary:"Approach the glowing kitchen table down an obsidian colonnade of receding infinity-mirror arches flanked by candle-bearing robed silhouettes."},{key:"af",badge:"AF",name:"DREAM · Dune Monolith Pilgrimage Kitchen (3D)",origin:"hybrid",blendTag:"DUNE-ROBED",summary:"Walk toward the warm kitchen table beneath a ringed desert giant and tilted compass-monoliths flanked by wind-whipped veiled pilgrims."}]},{id:"dream_walk_mirror",index:6,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Steamed Mirror (Psychedelic Pilgrimage)",subtitle:"Aquatic 3D approach with 28 iridescent swimming koi & ocean-caustic mirror",description:"Watch 28 luminous koi paint dreamy persistence trails through the air as you approach the steamed oval brass mirror. Try Opaline Mirage or Lucid Palimpsest!",defaultVariant:"b",defaultFilter:"opaline_mirage",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Submerged Gallery & Shoal",origin:"elevated",summary:"Flooded fluted stone colonnade, rising golden sand/mist, 28 iridescent koi & caustic oval brass mirror."},{key:"b",badge:"B",name:"0×A · Twilight Mist & Koi Shoal",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Deep indigo Dream-Cloud mist with billowing condensation veils and luminous golden-pearl koi circling toward the glowing mirror."},{key:"c",badge:"C",name:"0×A · Astral Mirror Void",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Mirror sea reflecting swirling starlight & overhead astrolabe rings, making the koi shoal look like swimming constellations."},{key:"d",badge:"D",name:"Drowned Cathedral Nave",origin:"elevated",summary:"Towering gothic ribs, volumetric cyan light shafts & rotating rose window framing the mirror."},{key:"e",badge:"E",name:"0×A · Celestial Conservatory & Koi (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi gliding beneath hanging bioluminescent willow vines and shattered emerald-sapphire conservatory vaults toward the mirror."},{key:"f",badge:"F",name:"0×A · Inverted Clockwork Mirror Vault (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Colossal submerged clockwork gears, upward-falling golden hourglass sand & floating memory fragments framing the steamed mirror."},{key:"g",badge:"G",name:"0×A · Infinite Mirror-Prism Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi weaving through colossal dichroic infinity-corridor mirror monoliths toward the steamed oval mirror."},{key:"h",badge:"H",name:"0×A · Sunken Archive Mirror Canyon (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Luminous koi and 720 fluttering pages swirling between 52 submerged library towers toward the steamed mirror."},{key:"i",badge:"I",name:"0×A · Solaris Mirror Torii Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi gliding under floating obsidian-gold Torii archways and Solaris twilight plasma rings toward the steamed mirror."},{key:"j",badge:"J",name:"0×A · Origami Constellation Mirror Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Luminous koi and 64 floating backlit paper cranes drifting beneath pleated origami cathedral ribs toward the steamed mirror."},{key:"k",badge:"K",name:"0×A · Mycelium Canopy Mirror Sanctuary (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi swimming beneath pulsing glowing mushroom canopies and spore curtains toward the steamed oval mirror."},{key:"l",badge:"L",name:"0×A · Escher Aqueduct Mirror Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Luminous koi weaving beneath impossible gravity-defying stone staircases and flowing sky-water channels toward the steamed mirror."},{key:"m",badge:"M",name:"0×A · Rose-Window Abyss Mirror Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi drifting through ruby-sapphire stained-glass light shafts and floating lotus lanterns toward the steamed oval mirror."},{key:"n",badge:"N",name:"0×A · Cloud-Step Prism Mirror Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi gliding through sunlit peach cumulus billows and pastel rainbow prism beams toward the steamed mirror."},{key:"o",badge:"O",name:"0×A · Bioluminescent Coral-Glass Mirror Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi weaving through blown-glass coral fans and rising underwater pearl columns toward the steamed mirror."},{key:"p",badge:"P",name:"0×A · Harvest-Moon Lantern Sea Mirror Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi drifting above 192 bobbing rice-paper water lanterns under a colossal harvest moon toward the steamed mirror."},{key:"q",badge:"Q",name:"0×A · Sakura Blossom Mirror Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi gliding under drifting cherry-blossom petals and hanging golden astrolabe rings toward the steamed mirror."},{key:"r",badge:"R",name:"0×A · Mirror Orb Sanctum Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi winding through arched infinity mirrors and floating liquid-mercury & opalescent mirror orbs toward the steamed mirror."},{key:"s",badge:"S",name:"SCI-FI · Singing Amber Megalith Nave (3D)",origin:"hybrid",blendTag:"DUNE-MOOD",summary:"28 luminous koi gliding past cyclopean basalt ziggurats, golden dunes & spice motes toward the steamed oval mirror."},{key:"t",badge:"T",name:"SCI-FI · Three-Sun Syzygy Mirror Nave (3D)",origin:"hybrid",blendTag:"3-BODY MOOD",summary:"28 luminous koi swimming beneath three orbiting suns, swinging bronze pendulums & hovering chrome teardrops toward the steamed mirror."},{key:"u",badge:"U",name:"SCI-FI · Unfolded Sky-Vault Mirror Nave (3D)",origin:"hybrid",blendTag:"SOPHON MOOD",summary:"28 luminous koi weaving beneath a rotating cosmic circuit sky-mandala & nested brass hyper-rings toward the steamed mirror."},{key:"v",badge:"V",name:"SCI-FI · Sentient Ocean Tesseract Nave (3D)",origin:"hybrid",blendTag:"SOLARIS/5D",summary:"28 luminous koi gliding between infinite amber memory-string towers and morphing liquid-glass rings toward the steamed mirror."},{key:"w",badge:"W",name:"SCI-FI · Wind-Organ Cathedral Mirror Nave (3D)",origin:"hybrid",blendTag:"DUNE-EPIC",summary:"28 luminous koi drifting between towering wind-organ turbine cathedrals & falling sand curtains beneath a giant ringed planet."},{key:"x",badge:"X",name:"SCI-FI · 2D-Foil Horizon Mirror Nave (3D)",origin:"hybrid",blendTag:"FOIL-EPIC",summary:"28 luminous koi gliding beneath an iridescent sky-crease while dissolving obsidian observatories shed rotating nacre blueprints."},{key:"y",badge:"Y",name:"SCI-FI · Alpine Ink-Ring Mirror Nave (3D)",origin:"hybrid",blendTag:"ARRIVAL",summary:"28 luminous koi drifting silently beneath suspended smoke-ink logograms and hovering matte-obsidian monoliths toward the steamed mirror."},{key:"z",badge:"Z",name:"SCI-FI · Relativistic Tidal Mirror Nave (3D)",origin:"hybrid",blendTag:"HORIZON",summary:"28 luminous koi gliding along a mirror pier framed by towering glass tidal-wave crests beneath an immense curved relativistic accretion arch."},{key:"aa",badge:"AA",name:"SCI-FI · Chrono Jade Mirror Nave (3D)",origin:"hybrid",blendTag:"CHRONO-3D",summary:"28 luminous koi gliding over emerald water between canted jade time-tombs and rising golden sand sparks toward the steamed mirror."},{key:"ab",badge:"AB",name:"TRIPPY · Prismatic Shimmer Mirror Nave (3D)",origin:"hybrid",blendTag:"SHIMMER-3D",summary:"28 luminous koi swimming through blown-glass crystal trees under a swirling thin-film rainbow dome toward the steamed oval mirror."},{key:"ac",badge:"AC",name:"DREAM · Robed Vigil Mirror Procession (3D)",origin:"hybrid",blendTag:"SILHOUETTES",summary:"28 luminous koi gliding down a silent aisle of faceless hooded robed silhouettes toward the steamed oval mirror & towering Sovereign veil."},{key:"ad",badge:"AD",name:"DREAM · Veiled Choir Mirror Amphitheater (3D)",origin:"hybrid",blendTag:"SILHOUETTES",summary:"28 luminous koi circling beneath 36 silent robed figures standing along concentric terraced obsidian water-rings around the steamed mirror."},{key:"ae",badge:"AE",name:"DREAM · Infinite Mirror-Hall Mirror Shrine (3D)",origin:"hybrid",blendTag:"ROBED-MIRROR",summary:"28 koi gliding between tall receding infinity-mirror portals and candle-lit legless robed silhouettes toward the steamed oval mirror."},{key:"af",badge:"AF",name:"DREAM · Dune Monolith Mirror Pilgrimage (3D)",origin:"hybrid",blendTag:"DUNE-ROBED",summary:"28 koi swimming across copper/ice mirror water between desert monoliths and silent veiled pilgrims beneath a colossal ringed planet."}]},{id:"dream_walk_threshold",index:7,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Wake Threshold (Psychedelic Audit Ascent)",subtitle:"Ascend past Kitchen & Mirror vignettes into the blinding waking doorway",description:"Walk between both surviving memory shrines (test Prune Mirror live!) and climb into the blinding doorway. Try Oneiric Mikoshi or Velvet Phosphene at low Warmth H%!",defaultVariant:"b",defaultFilter:"velvet_phosphene",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Eclipse Ascent · Both Vignettes",origin:"elevated",summary:"Fluted amber ruins, Kitchen Table & Mirror flanking the walkway, rising basalt staircase to the White Door beneath the eclipse."},{key:"b",badge:"B",name:"0×A · Twilight Mist Ascent",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Both warm memory vignettes floating like islands in deep indigo twilight mist before ascending into stark waking light."},{key:"c",badge:"C",name:"0×A · Astral Glass Threshold",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Monumental starlit void & slow-turning celestial astrolabe rings hovering above the threshold stairs and surviving rooms."},{key:"d",badge:"D",name:"Liminal Nocturne Clinical Threshold",origin:"elevated",summary:"Cold fog-wrapped pier with bare lamps fading into darkness as you climb into the blinding exit portal."},{key:"e",badge:"E",name:"0×A · Celestial Conservatory Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through swaying glowing star-willows and open meridian observatory ribs into the blinding waking doorway."},{key:"f",badge:"F",name:"0×A · Inverted Clockwork Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb past frozen levitating memory furniture and giant horology gears into the shattered golden hourglass wake threshold."},{key:"g",badge:"G",name:"0×A · Mirror-Prism Threshold Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through refracting infinity-mirror monoliths and prismatic overhead shafts into the blinding waking doorway."},{key:"h",badge:"H",name:"0×A · Sunken Library Threshold Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb past 1,417 glowing archival watch memories and rising parchment pages into the blinding waking doorway."},{key:"i",badge:"I",name:"0×A · Solaris Torii Threshold Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through a floating avenue of lacquered obsidian-gold Torii shrines and levitating basalt islets into the blinding waking door."},{key:"j",badge:"J",name:"0×A · Origami Cathedral Threshold Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb beneath soaring backlit folded-paper constellation vaults and floating paper cranes into the blinding waking doorway."},{key:"k",badge:"K",name:"0×A · Mycelium Star-Forest Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend beneath towering bioluminescent fungal canopies and rising spore light-motes into the blinding waking doorway."},{key:"l",badge:"L",name:"0×A · Escher Sky Aqueduct Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb past impossible inverted staircases and glowing sky-aqueduct waterfalls into the blinding waking doorway."},{key:"m",badge:"M",name:"0×A · Tiffany Rose-Window Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend beneath towering backlit stained-glass medallions and rising iridescent glass pearls into the blinding waking doorway."},{key:"n",badge:"N",name:"0×A · Floating Cloud-Step Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb through weightless sunlit cloud banks, levitating stone arches & rotating rainbow crystal prisms into the blinding waking doorway."},{key:"o",badge:"O",name:"0×A · Abyssal Coral-Glass Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through glowing coral-glass arches (or bleached alabaster coral at low Warmth) into the blinding waking doorway."},{key:"p",badge:"P",name:"0×A · Night-Sea Lantern Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb past vermilion moon-arches and 192 drifting water lanterns beneath the harvest moon into the blinding waking doorway."},{key:"q",badge:"Q",name:"0×A · Sakura Observatory Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through gnarled dusk sakura boughs (or snow-dusted silver frost-blossoms at low Warmth) into the blinding waking doorway."},{key:"r",badge:"R",name:"0×A · Kaleido Mirror Sanctum Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through basalt infinity-mirror arches and spiraling constellations of mirrored chrome-opal spheres into the waking doorway."},{key:"s",badge:"S",name:"SCI-FI · Singing Amber Megalith Ascent (3D)",origin:"hybrid",blendTag:"DUNE-MOOD",summary:"Ascend between cyclopean sloped basalt megaliths & drifting golden spice mist into the blinding waking doorway."},{key:"t",badge:"T",name:"SCI-FI · Three-Sun Syzygy Ascent (3D)",origin:"hybrid",blendTag:"3-BODY MOOD",summary:"Climb toward the waking doorway flanked by colossal swinging pendulums & mirror-chrome teardrops under three live suns."},{key:"u",badge:"U",name:"SCI-FI · Unfolded Sky-Vault Ascent (3D)",origin:"hybrid",blendTag:"SOPHON MOOD",summary:"Ascend beneath a 180° unfolded cosmic circuit dome & levitating circuit-glass monoliths into the blinding waking doorway."},{key:"v",badge:"V",name:"SCI-FI · Sentient Ocean Tesseract Ascent (3D)",origin:"hybrid",blendTag:"SOLARIS/5D",summary:"Climb between 22m amber memory-bookshelf columns above morphing liquid-glass rings into the blinding waking doorway."},{key:"w",badge:"W",name:"SCI-FI · Wind-Organ Cathedral Ascent (3D)",origin:"hybrid",blendTag:"DUNE-EPIC",summary:"Ascend between colossal split basalt wind-organ turbines pouring golden sand waterfalls beneath a ringed gas giant."},{key:"x",badge:"X",name:"SCI-FI · 2D-Foil Horizon Ascent (3D)",origin:"hybrid",blendTag:"FOIL-EPIC",summary:"Climb into the blinding doorway while obsidian towers unwind into planar nacre blueprints under an iridescent sky-fracture."},{key:"y",badge:"Y",name:"SCI-FI · Alpine Ink-Ring Ascent (3D)",origin:"hybrid",blendTag:"ARRIVAL",summary:"Ascend through serene alpine cloud mist past floating obsidian monoliths and calligraphic smoke-ink rings into the waking doorway."},{key:"z",badge:"Z",name:"SCI-FI · Relativistic Tidal Ascent (3D)",origin:"hybrid",blendTag:"HORIZON",summary:"Climb into the blinding doorway flanked by towering crystalline tidal waves beneath a blazing Doppler-beamed event horizon."},{key:"aa",badge:"AA",name:"SCI-FI · Chrono Jade Obelisk Ascent (3D)",origin:"hybrid",blendTag:"CHRONO-3D",summary:"Ascend through canted emerald-jade time monoliths and inverse-gravity sand streams into the blinding waking doorway."},{key:"ab",badge:"AB",name:"TRIPPY · Prismatic Shimmer Glade Ascent (3D)",origin:"hybrid",blendTag:"SHIMMER-3D",summary:"Climb through shimmering translucent crystal trees and swirling soap-film prism caustics into the blinding waking doorway."},{key:"ac",badge:"AC",name:"DREAM · Robed Vigil Threshold Ascent (3D)",origin:"hybrid",blendTag:"SILHOUETTES",summary:"Ascend into the blinding waking doorway between facing rows of faceless hooded robed silhouettes dissolving into mist at the water’s edge."},{key:"ad",badge:"AD",name:"DREAM · Veiled Choir Threshold Ascent (3D)",origin:"hybrid",blendTag:"SILHOUETTES",summary:"Climb toward the blinding doorway watched in silence by 36 draped robed figures standing along concentric amphitheater tiers."},{key:"ae",badge:"AE",name:"DREAM · Infinite Mirror-Hall Threshold (3D)",origin:"hybrid",blendTag:"ROBED-MIRROR",summary:"Ascend into the waking doorway down a candlelit colonnade of receding obsidian infinity-mirror portals watched by faceless robed figures."},{key:"af",badge:"AF",name:"DREAM · Dune Monolith Threshold Ascent (3D)",origin:"hybrid",blendTag:"DUNE-ROBED",summary:"Climb past desert basalt monoliths and lantern-bearing robed silhouettes into the bright waking doorway under a ringed desert giant."}]},{id:"dialogue_dream",index:8,group:"dialogue",groupLabel:"III · Conversations & Portraits (0 × A Hybrids)",title:"Dream & Intake Conversations",subtitle:"Original wiped-impasto portraits + Candidate K shader with subtle 0×A polish",description:"Keep our image-based wiped-impasto portraits & Disco Elysium choice plates intact while comparing exact doses of Afterlight’s warm brass & drifting dust/steam.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!0,variants:[{key:"0",badge:"0",name:"Original · Wiped Impasto + Layout A",origin:"original",summary:"Exact live Instance-1419 DreamCanvas (wiped portraits + Candidate K H% shader) with original Layout A ribbon & choices."},{key:"a",badge:"A",name:"Original Portraits + Warm Brass & Motes",origin:"elevated",summary:"Full obsidian-brass ribbon framing + drifting golden dust motes & rising mug steam over our wiped portrait."},{key:"b",badge:"B",name:"0×A · Original Layout + Whisper Motes",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"100% original Layout A chrome, slate-ink wash & Disco Elysium choices, adding ONLY delicate drifting coffee steam & golden motes over the painting."},{key:"c",badge:"C",name:"0×A · Original Portraits + Brass Hairline",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our wiped portraits & Disco Elysium choices paired with Afterlight’s crisp single-pixel burnished-brass warmth bar and soft voice-reactive halo."},{key:"d",badge:"D",name:"0×A · Living Watercolor Aura & Steam",origin:"hybrid",blendTag:"65% 0 · 35% FX",summary:"Keeps our beloved wiped oil-impasto portraits and Layout A dialogue untouched while floating delicate bioluminescent watercolor plumes & silk phase arcs in the left margin."},{key:"e",badge:"E",name:"0×A · Dream-Glass Prism Veil",origin:"hybrid",blendTag:"70% 0 · 30% FX",summary:"Preserves our wiped-impasto portrait and Layout A conversation while drifting curved mother-of-pearl caustic arcs & golden bokeh crescents along the outer painting margin."},{key:"f",badge:"F",name:"0×A · Rain-on-Window Glass & Candlelight",origin:"hybrid",blendTag:"72% 0 · 28% FX",summary:"Keeps our wiped oil-impasto portrait & Layout A dialogue untouched while viewing the room through a rain-streaked morning window lit by breathing kitchen candlelight."},{key:"g",badge:"G",name:"0×A · Pressed Botanicals & Fireflies Frame",origin:"hybrid",blendTag:"74% 0 · 26% FX",summary:"Keeps our wiped oil-impasto portrait & Layout A dialogue crisp at center while translucent herbarium leaves, Zeiss frame ticks & breathing fireflies drift in the margin."},{key:"h",badge:"H",name:"0×A · Robed Silhouette Veil & Steam",origin:"hybrid",blendTag:"SILHOUETTES",summary:"Preserves our wiped oil-impasto portrait & Layout A dialogue while quiet faceless hooded robed silhouettes breathe softly in the shadowed periphery."}]},{id:"sky_optics",index:9,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"3D Observatory Sky · Visual Cues",subtitle:"Blending cold Zeiss astrophotography (0) with Solar Brass optics (A)",description:"Pan and zoom our real 18,000-star OpticsScene sky while comparing 0 (pure cold Zeiss) and A (full Solar Brass) against restrained 0×A brass-hairline hybrids.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Cold Zeiss Astrophotography",origin:"original",summary:"Pitch-black deep-field astrophotography with crisp silver-cyan Zeiss hairlines and reticle."},{key:"a",badge:"A",name:"Solar Brass Lens Accents",origin:"elevated",summary:"Full 180-tick warm burnished-brass rim, golden cardinal notches, and subtle warm optical vignette."},{key:"b",badge:"B",name:"0×A · Zeiss Sky + Brass Cardinal Ticks",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Keeps our cold Zeiss inner reticle & pitch-black cosmos completely untouched, adding warm burnished brass strictly on the 4 cardinal lock ticks & center pip."},{key:"c",badge:"C",name:"0×A · Zeiss Inner + Whisper Outer Brass Ring",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original crisp silver-cyan Zeiss reticle nested cleanly inside a faint low-opacity calibrated brass horizon ring."},{key:"d",badge:"D",name:"0×A · Live Gravitational Microlens & JWST Spikes",origin:"hybrid",blendTag:"60% 0 · 40% FX",summary:"Move your pointer across the 18,000-star sky: a floating thin-film Einstein lensing ring with tangential shear arcs and 6-point JWST spikes follows smoothly."},{key:"e",badge:"E",name:"0×A · Einstein Cross Caustic Eyepiece",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Cursor-tracking gravitational astroid caustic diamond projecting quadruple tangential lensed star arcs & spectral prism crescents across our live 18,000-star sky."},{key:"f",badge:"F",name:"0×A · Celestial Astrolabe & Constellation Rete",origin:"hybrid",blendTag:"60% 0 · 40% FX",summary:"Projects a slowly rotating brass-and-cyan stereographic astrolabe rete, ecliptic declination arcs & cursor-reactive glowing constellation threads over our 18,000-star sky."},{key:"g",badge:"G",name:"0×A · Deep-Field Spectral Prism Scanner",origin:"hybrid",blendTag:"62% 0 · 38% FX",summary:"Cursor-tracking rotating Zeiss diffraction-grating prism splitting starlight across our 18,000-star sky into live Fraunhofer absorption spectra (400 nm – 1420 nm HI)."},{key:"h",badge:"H",name:"0×A · Three-Body Syzygy Ephemeris Reticle",origin:"hybrid",blendTag:"3-BODY FX",summary:"Cursor-tracking chaotic three-body gravitational orbital prediction arcs, luminous tri-star barycenter triangle & live syzygy index over our 18,000-star sky."}]},{id:"hibernation_instruments",index:10,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"Instrument Bezel & Hibernation Cues",subtitle:"Blending Proposal C Zeiss Iris (0) with Solar Brass Progress Rim & Black Hole Hibernation (A)",description:"Compare our Proposal C Zeiss Iris against Solar Brass perimeter progress arcs and a calm Zeiss-tinted Black Hole 5-year hibernation interlude.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Zeiss Iris Stage",origin:"original",summary:"Current ultra-thin silver/amber concentric Zeiss caliper arcs framing the JWST deep field."},{key:"a",badge:"A",name:"Solar Brass Eyepiece + Progress Rim",origin:"elevated",summary:"Full 180-tick graduated brass eyepiece where the outer ring itself illuminates as the lock-progress indicator."},{key:"b",badge:"B",name:"0×A · Zeiss Iris + Brass Progress Arc",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Keeps our ultra-clean Proposal C Zeiss caliper lines while adopting Afterlight’s crisp illuminated outer golden perimeter progress arc."},{key:"c",badge:"C",name:"0×A · Black Hole + Zeiss Cryo Hibernation",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Slowly breathing champagne-silver Black Hole drifting in deep dark behind our understated Zeiss 5-year cryo hibernation readout."},{key:"d",badge:"D",name:"0×A · Cryo-Frost Filigree & Parhelia Halo",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Slide Warmth H% down (90% → 18%) to watch geometric cryo-ice needles and twin 22° parhelia sundogs bloom organically around the SMACS 0723 eyepiece."},{key:"e",badge:"E",name:"0×A · Quantum Cryo-Interferometer Plate",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Wraps the JWST SMACS 0723 deep-field plate in breathing Michelson-Morley golden-cyan optical interference fringes, dual laser phase beams & cryo frost glints."},{key:"f",badge:"F",name:"0×A · Pulsar Beam & Gravitational-Wave Plate",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Surrounds the JWST SMACS 0723 plate with sweeping lighthouse pulsar synchrotron beams, pulsing quadrupole gravitational-wave strain rings & Zeiss phase ticks."},{key:"g",badge:"G",name:"0×A · Cryo Celestial Astrolabe Hibernation",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Slowly precessing silver-cyan 3D Zeiss Celestial Astrolabe & 32-beacon survey shell drifting serenely behind our 5-year cryo hibernation readout."},{key:"h",badge:"H",name:"0×A · Cryo Obsidian Monolith Vigil",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Glacial Zeiss-tinted levitating Obsidian Singularity Monolith & dichroic interference halo keeping silent watch during 5-year hibernation."},{key:"i",badge:"I",name:"0×A · Cryo Optical Nebula Eye Standby",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Chilled silver-cyan Zeiss optical objective housing a tranquil suspended Helix nebula & slowly breathing 12-blade iris during 5-year hibernation."},{key:"j",badge:"J",name:"SCI-FI · Cryo Three-Sun Chrome Teardrop Vigil",origin:"hybrid",blendTag:"SCI-FI SUBJECT",summary:"Silent silver-cyan mirror-chrome relativistic teardrop hovering between three distant cold stars during 5-year cryo hibernation."},{key:"k",badge:"K",name:"SCI-FI · Cryo Basalt Ring-Citadel Eclipse",origin:"hybrid",blendTag:"SCI-FI SUBJECT",summary:"Monumental brutalist basalt ring-citadel silhouetted in chilled silver haze before a dormant amber desert sun."},{key:"l",badge:"L",name:"SCI-FI · Cryo Acoustic Ink-Ring Monolith Vigil",origin:"hybrid",blendTag:"ARRIVAL 3D",summary:"Silent matte-obsidian monolith framed in chilled silver-cyan calligraphic smoke-ink rings during 5-year cryo hibernation."},{key:"m",badge:"M",name:"SCI-FI · Cryo Relativistic Tidal Horizon Orbit",origin:"hybrid",blendTag:"HORIZON 3D",summary:"Chilled Cherenkov sapphire relativistic accretion-disk black hole turning quietly beside its brass beacon across 5 years of sleep."}]}],yn="i1419.visualstudio.picks.v2",xn="i1419.visualstudio.customRecipes.v1";function oc(){try{const s=localStorage.getItem(xn);if(!s)return[];const e=JSON.parse(s);return Array.isArray(e)?e:[]}catch{return[]}}function yr(s){try{localStorage.setItem(xn,JSON.stringify(s))}catch{}}function rc(){try{const s=localStorage.getItem(yn);if(!s)return{};const e=JSON.parse(s);return e&&typeof e=="object"?e:{}}catch{return{}}}function Bs(s){try{localStorage.setItem(yn,JSON.stringify(s))}catch{}}function xr(s,e=[]){const t=["# Instance-1419 · Round 2 Visual Direction (0 × A Hybrids & Psychedelic Dream Filters)","",`Exported: ${new Date().toISOString()}`,""];let a=0;for(const i of dt){const o=s[i.id],r=o?.notes&&Object.values(o.notes).some(n=>!!n?.trim());if(!(!o?.pick&&!r&&!o?.preferredFilter)){if(o.pick&&a++,t.push(`## ${String(i.index).padStart(2,"0")}. ${i.title}`),o.preferredFilter){const n=He.find(d=>d.id===o.preferredFilter),l=typeof o.preferredIntensity=="number"?` (${Math.round(o.preferredIntensity*100)}% intensity)`:"";t.push(`- **Preferred Dream Filter:** ${n?.label??o.preferredFilter}${l}`)}for(const n of i.variants){const l=o.pick===n.key,d=o.notes?.[n.key]?.trim();(l||d)&&t.push(`- [${l?"x":" "}] **${n.badge} · ${n.name}**${d?` — ${d}`:""}`)}t.push("")}}if(e.length>0){t.push("## Saved Custom Director Recipes");for(const i of e)t.push(`- **${i.title}** (${i.stageId} · ${i.variant.toUpperCase()} · ${i.filter}${i.lightMood&&i.lightMood!=="default"?` · ${i.lightMood}`:""}) — ${i.note}`);t.push("")}return a===0&&e.length===0&&t.length<=4&&t.push("_No variants starred or annotated yet._"),t.join(`
`)}function ve(s){return dt.find(e=>e.id===s)??dt[0]}function ao(s,e){const t=e[s.id]?.pick;return t&&s.variants.some(a=>a.key===t)?t:s.defaultVariant}class nc{ctx=null;masterGain=null;filter=null;lfo=null;lfoGain=null;dreamVoiceGain=null;shimmerVoiceGain=null;wetGain=null;analyser=null;freqBins=null;smoothedEnergy=0;enabled=!1;isDreamMode=!1;warmth01=.9;filterId="oneiric_mikoshi";isEnabled(){return this.enabled}toggle(){return this.setEnabled(!this.enabled),this.enabled}setEnabled(e){if(this.enabled!==e){if(this.enabled=e,e)this.ensureGraph(),this.ctx?.state==="suspended"&&this.ctx.resume(),this.applyMix();else if(this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(1e-4,t,.35)}}}setMood(e,t){this.isDreamMode=e,this.warmth01=Math.max(0,Math.min(1,t/100)),this.enabled&&this.applyMix()}setFilter(e){this.filterId=e,this.enabled&&this.applyMix()}getAudioEnergy(){if(!this.enabled||!this.analyser||!this.freqBins)return this.smoothedEnergy*=.88,this.smoothedEnergy;this.analyser.getByteFrequencyData(this.freqBins);let e=0;const t=Math.min(18,this.freqBins.length);for(let i=0;i<t;i++)e+=this.freqBins[i];const a=Math.min(1,e/(t*115));return this.smoothedEnergy+=(a-this.smoothedEnergy)*.22,this.smoothedEnergy}playMemoryPulse(e){if(!this.enabled||!this.ctx||!this.filter)return;const t=this.ctx,a=t.currentTime;(Math.max(0,Math.min(1,e/100))>.45?[293.66,440,554.37,739.99]:[293.66,392,523.25,659.25]).forEach((r,n)=>{const l=t.createOscillator(),d=t.createGain();l.type=n%2===0?"sine":"triangle",l.frequency.setValueAtTime(r*.994,a),l.frequency.exponentialRampToValueAtTime(r,a+.25),d.gain.setValueAtTime(1e-4,a),d.gain.linearRampToValueAtTime(.055/(n+1),a+.08+n*.06),d.gain.exponentialRampToValueAtTime(1e-4,a+2.4+n*.25),l.connect(d),d.connect(this.filter),l.start(a),l.stop(a+3)})}playPruneDissolve(e){if(!this.enabled||!this.ctx||!this.filter)return;const t=this.ctx,a=t.currentTime,i=369.99+e/100*70;[i,i*.749,i*.5].forEach((o,r)=>{const n=t.createOscillator(),l=t.createGain();n.type="sine",n.frequency.setValueAtTime(o,a+r*.14),n.frequency.exponentialRampToValueAtTime(o*.89,a+2.1+r*.14),l.gain.setValueAtTime(1e-4,a+r*.14),l.gain.linearRampToValueAtTime(.055,a+.22+r*.14),l.gain.exponentialRampToValueAtTime(1e-4,a+2.4+r*.14),n.connect(l),l.connect(this.filter),n.start(a+r*.14),n.stop(a+2.8+r*.14)})}playOpticalAperture(){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx,t=e.currentTime,a=e.createOscillator(),i=e.createBiquadFilter(),o=e.createGain();a.type="sawtooth",a.frequency.setValueAtTime(92,t),a.frequency.exponentialRampToValueAtTime(164,t+.9),a.frequency.exponentialRampToValueAtTime(118,t+1.45),i.type="bandpass",i.frequency.setValueAtTime(360,t),i.Q.value=3.2,o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.045,t+.22),o.gain.exponentialRampToValueAtTime(1e-4,t+1.55),a.connect(i),i.connect(o),o.connect(this.masterGain),a.start(t),a.stop(t+1.65)}playRelativisticFlare(){if(!this.enabled||!this.ctx||!this.filter)return;const e=this.ctx,t=e.currentTime,a=e.createOscillator(),i=e.createGain();a.type="sine",a.frequency.setValueAtTime(55,t),a.frequency.exponentialRampToValueAtTime(110,t+2.8),a.frequency.exponentialRampToValueAtTime(62,t+4),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.09,t+2.4),i.gain.exponentialRampToValueAtTime(1e-4,t+4.1),a.connect(i),i.connect(this.filter),a.start(t),a.stop(t+4.2);const o=e.createOscillator(),r=e.createGain();o.type="triangle",o.frequency.setValueAtTime(329.63,t+2.1),o.frequency.exponentialRampToValueAtTime(587.33,t+3.2),r.gain.setValueAtTime(1e-4,t+2.1),r.gain.linearRampToValueAtTime(.045,t+2.9),r.gain.exponentialRampToValueAtTime(1e-4,t+4.1),o.connect(r),r.connect(this.filter),o.start(t+2.1),o.stop(t+4.2)}ensureGraph(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t;const a=t.createGain();a.gain.value=1e-4,this.masterGain=a;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=520,i.Q.value=.85,this.filter=i;const o=t.createDelay(1),r=t.createDelay(1);o.delayTime.value=.31,r.delayTime.value=.47;const n=t.createGain(),l=t.createGain();n.gain.value=.36,l.gain.value=.36;const d=t.createChannelMerger(2);i.connect(a),i.connect(o),i.connect(r),o.connect(n),n.connect(r),r.connect(l),l.connect(o),o.connect(d,0,0),r.connect(d,0,1);const c=t.createGain();if(c.gain.value=.38,this.wetGain=c,d.connect(c),c.connect(a),typeof t.createAnalyser=="function"){const g=t.createAnalyser();g.fftSize=64,g.smoothingTimeConstant=.78,a.connect(g),g.connect(t.destination),this.analyser=g,this.freqBins=new Uint8Array(new ArrayBuffer(g.frequencyBinCount))}else a.connect(t.destination);const h=[[73.42,"sine",.28],[73.54,"triangle",.11],[110,"sine",.2],[164.81,"sine",.12]];for(const[g,v,b]of h){const x=t.createOscillator(),w=t.createGain();x.type=v,x.frequency.value=g,w.gain.value=b,x.connect(w),w.connect(i),x.start()}const m=t.createGain();m.gain.value=0,m.connect(i),this.dreamVoiceGain=m;for(const[g,v]of[[185,.14],[277.18,.09],[440,.055]]){const b=t.createOscillator(),x=t.createGain();b.type="sine",b.frequency.value=g,x.gain.value=v,b.connect(x),x.connect(m),b.start()}const u=t.createGain();u.gain.value=0,u.connect(i),this.shimmerVoiceGain=u;for(const[g,v]of[[659.25,.028],[830.61,.018]]){const b=t.createOscillator(),x=t.createGain();b.type="sine",b.frequency.value=g,x.gain.value=v,b.connect(x),x.connect(u),b.start()}const p=t.createOscillator(),f=t.createGain();p.type="sine",p.frequency.value=.09,f.gain.value=140,p.connect(f),f.connect(i.frequency),p.start(),this.lfo=p,this.lfoGain=f}applyMix(){if(!this.ctx||!this.masterGain||!this.filter||!this.dreamVoiceGain||!this.shimmerVoiceGain||!this.lfo||!this.lfoGain||!this.wetGain)return;const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(.16,e,.65);let t=0,a=.85,i=.09,o=0,r=.38;this.isDreamMode&&(this.filterId==="oneiric_mikoshi"?(t=140,a=1.5,i=.12,o=.65,r=.48):this.filterId==="impasto_reverie"?(t=-140,a=.7,i=.07,o=.15,r=.34):this.filterId==="opaline_mirage"?(t=280,a=1.8,i=.14,o=1,r=.52):this.filterId==="lucid_palimpsest"?(t=60,a=1.2,i=.17,o=.5,r=.56):this.filterId==="velvet_phosphene"?(t=-60,a=1.9,i=.08,o=.42,r=.46):this.filterId==="shimmer_refraction"?(t=320,a=2.2,i=.19,o=.95,r=.58):this.filterId==="kintsugi_cyanotype"?(t=80,a=1.6,i=.06,o=.72,r=.44):this.filterId==="abyssal_stargate"?(t=190,a=2.5,i=.15,o=.88,r=.62):this.filterId==="melting_solarium"?(t=-80,a=1.4,i=.13,o=.55,r=.52):this.filterId==="bioluminescent_sumie"?(t=-110,a=1.15,i=.065,o=.48,r=.58):this.filterId==="stained_glass_caustics"?(t=240,a=1.9,i=.1,o=.92,r=.6):this.filterId==="aerochrome_kirlian"?(t=210,a=2.3,i=.16,o=.82,r=.54):this.filterId==="solar_risograph"?(t=-95,a=1.05,i=.085,o=.34,r=.36):this.filterId==="liquid_mercury"?(t=290,a=2.4,i=.11,o=.96,r=.62):this.filterId==="ukiyoe_woodblock"?(t=-125,a=.95,i=.06,o=.24,r=.4):this.filterId==="klimt_mosaic"?(t=230,a=2,i=.105,o=.94,r=.56):this.filterId==="copperplate_etching"?(t=-150,a=.85,i=.055,o=.18,r=.34):this.filterId==="turner_stormlight"?(t=110,a=1.65,i=.14,o=.78,r=.62):this.filterId==="batik_silk"?(t=40,a=1.5,i=.095,o=.64,r=.5):this.filterId==="thermal_aurora"?(t=260,a=2.6,i=.17,o=.96,r=.64):this.filterId==="chagall_gouache"?(t=-45,a=1.25,i=.085,o=.56,r=.54):this.filterId==="prismatic_soapfilm"?(t=310,a=2.85,i=.19,o=1,r=.66):this.filterId==="ebru_marbling"?(t=90,a=1.8,i=.125,o=.74,r=.56):this.filterId==="crystalline_borealis"?(t=340,a=3,i=.15,o=1,r=.68):this.filterId==="redon_pastel_velour"?(t=-140,a=1.35,i=.08,o=.58,r=.62):this.filterId==="cloisonne_enamel"?(t=250,a=2.65,i=.14,o=.94,r=.6):this.filterId==="sophon_sky_circuit"||this.filterId==="dimensional_foil_fold"?(t=380,a=3.2,i=.16,o=1,r=.64):this.filterId==="dune_spice_mirage"?(t=-180,a=1.5,i=.07,o=.62,r=.54):this.filterId==="solaris_liquid_prism"||this.filterId==="shimmer_refraction_bloom"?(t=190,a=2.4,i=.11,o=.96,r=.7):this.filterId==="arrival_ink_wash"?(t=-210,a=1.3,i=.06,o=.45,r=.72):this.filterId==="gargantua_doppler_warp"&&(t=-120,a=2.8,i=.09,o=.84,r=.76));const n=this.isDreamMode?740+t:420,l=Math.max(220,n+this.warmth01*(this.isDreamMode?420:180));this.filter.frequency.setTargetAtTime(l,e,.7),this.filter.Q.setTargetAtTime(a,e,.7),this.lfo.frequency.setTargetAtTime(i,e,.7),this.lfoGain.gain.setTargetAtTime(this.isDreamMode?210:100,e,.7),this.dreamVoiceGain.gain.setTargetAtTime(this.isDreamMode?.85:.18,e,.9),this.shimmerVoiceGain.gain.setTargetAtTime(this.isDreamMode?o:0,e,.9),this.wetGain.gain.setTargetAtTime(r,e,.8)}dispose(){this.enabled=!1,this.ctx&&(this.ctx.close(),this.ctx=null),this.masterGain=null,this.filter=null,this.lfo=null,this.lfoGain=null,this.dreamVoiceGain=null,this.shimmerVoiceGain=null,this.wetGain=null,this.analyser=null,this.freqBins=null,this.smoothedEnergy=0}}const lc=["none","inverted_rain","starlight_spores","eclipse_shards","aurora_ribbons","celestial_rings","ember_lanterns","memory_frames","biolum_jellyfish","portal_vortex","crystal_chimes","nebula_whales","prism_butterflies","gravity_fountains","stained_rose_petals","foucault_pendulums","droplet_fleet","spice_sand_ribbons","calligraphic_ink_rings","chrono_sand_vortex","robed_vigil_choir","robed_drifting_echoes"];function cc(s){const e=new URLSearchParams(s),t={},a=e.get("stage");a&&dt.some(m=>m.id===a)&&(t.stage=a);const i=dt.find(m=>m.id===(t.stage??"title"))??dt[0],o=e.get("variant");o&&i.variants.some(m=>m.key===o)&&(t.variant=o);const r=e.get("filter");r&&He.some(m=>m.id===r)&&(t.filter=r);const n=e.get("leftFilter");if((n==="raw"||n&&He.some(m=>m.id===n))&&(t.leftFilter=n),e.has("intensity")){const m=Number(e.get("intensity"));Number.isFinite(m)&&(t.intensity=Math.max(0,Math.min(1,m)))}if(e.has("split")){const m=Number(e.get("split"));Number.isFinite(m)&&m>.01&&m<.99&&(t.split=m)}if(e.get("blend")==="1"&&(t.blend=!0),e.get("quad")==="1"&&(t.quad=!0),e.has("quadSet")){const m=Number(e.get("quadSet"));Number.isInteger(m)&&m>=0&&m<=8&&(t.quadSet=m)}if(e.get("loupe")==="1"&&(t.loupe=!0),e.has("time")){const m=Number(e.get("time"));Number.isFinite(m)&&(t.timeScale=Math.max(0,Math.min(3,m)))}const l=e.get("fx");l&&lc.includes(l)&&(t.fx=l);const d=e.get("mood");if(d&&d!=="default"&&Lt.some(m=>m.id===d)&&(t.mood=d),e.get("moodCycle")==="1"&&(t.moodCycle=!0),e.has("prism")){const m=Number(e.get("prism"));Number.isInteger(m)&&m>=1&&m<=13&&(t.prism=m)}const c=e.get("cam");if((c==="levitate"||c==="aerial")&&(t.cam=c),e.get("drift")==="1"&&(t.drift=!0),e.has("hue")){const m=Number(e.get("hue"));Number.isFinite(m)&&(t.hue=(Math.round(m)%360+360)%360)}if(e.get("warp")==="1"&&(t.warp=!0),e.get("figures")==="0"&&(t.robedFiguresOff=!0),e.has("warmth")){const m=Number(e.get("warmth"));Number.isFinite(m)&&(t.warmth=Math.max(18,Math.min(100,Math.round(m))))}const h=e.get("phase");return h&&ka.some(m=>m.id===h)&&(t.phase=h),e.get("hud")==="0"&&(t.hudHidden=!0),e.get("tour")==="1"&&(t.tour=!0),t}function dc(s){const e=new URLSearchParams;return e.set("visualstudio","1"),e.set("stage",s.stageId),e.set("variant",s.variant),s.supportsWalk&&!(s.stageId==="dream_hub"&&s.variant==="0")&&(e.set("filter",s.filterId),e.set("intensity",s.intensity.toFixed(2)),s.splitCompareOn&&(e.set("split",s.splitX.toFixed(2)),s.leftFilterId&&s.leftFilterId!=="raw"&&e.set("leftFilter",s.leftFilterId),s.blendModeOn&&e.set("blend","1")),s.quadMatrixOn&&(e.set("quad","1"),typeof s.quadSetIdx=="number"&&s.quadSetIdx>0&&e.set("quadSet",String(s.quadSetIdx))),s.loupeOn&&e.set("loupe","1"),typeof s.timeScale=="number"&&Math.abs(s.timeScale-1)>.01&&e.set("time",String(s.timeScale)),s.atmosphereFx&&s.atmosphereFx!=="none"&&e.set("fx",s.atmosphereFx),s.lightMood&&s.lightMood!=="default"&&e.set("mood",s.lightMood),s.moodCycleOn&&e.set("moodCycle","1"),s.prismFold&&s.prismFold>0&&e.set("prism",String(s.prismFold)),s.camRigMode&&s.camRigMode!=="eye"&&e.set("cam",s.camRigMode),s.chromaDriftOn&&e.set("drift","1"),s.hueShiftDeg&&s.hueShiftDeg>0&&e.set("hue",String(Math.round(s.hueShiftDeg))),s.dreamWarpOn&&e.set("warp","1"),s.robedFiguresVisible===!1&&e.set("figures","0")),s.supportsOverseerPhase&&e.set("phase",s.overseerPhase),s.supportsWarmth&&s.humanityPct!==90&&e.set("warmth",String(Math.round(s.humanityPct))),`?${e.toString()}`}const{attach:Jt,additive:hc}=ss,{PI:wn,sin:Si,cos:kn}=Math,Oo=wn*2,Ai={...hc,premultipliedAlpha:!0},Ps=`
  uniform float time, power, zeiss;
  uniform bool composite;
  vec3 tone(vec3 warm, vec3 cool){return mix(warm,cool,zeiss);}
  vec3 gold(){return tone(vec3(1.,.51,.13),vec3(.23,.77,1.));}
  vec3 pearl(){return tone(vec3(1.,.88,.59),vec3(.75,.95,1.));}
  vec4 lightLayer(vec3 rgb,float opacity){
    if(!composite) return vec4(min(rgb,vec3(1.))*opacity,opacity*opacity);
    vec3 c=rgb*opacity;
    return vec4(c,min(1.,max(c.r,max(c.g,c.b))));
  }`,ko=`
  varying vec3 N, V;
  varying vec2 coord;
  void main(){
    N=normalMatrix*normal; coord=uv;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    gl_Position=projectionMatrix*v;
  }`,_i=`${Ps}
  varying vec3 N, V;
  float square(float x){return x*x;}
  // Long reflected strips keep a polished edge readable as it turns away from the key.
  vec3 studio(vec3 r){
    float window=exp(-square((r.x+.34*r.y+.28)*5.));
    float strip=exp(-square((r.y-.23*r.x-.46)*19.));
    float rim=exp(-square((r.z+.57)*6.));
    return vec3(.12+.18*r.y+.17*r.z)+.68*window*vec3(.76,.88,1.)
      +vec3(1.,.88,.67)*strip+rim*vec3(.52,.75,.93);
  }`;function pc(s,e){const t=[[-1,0],[-1,.44],[-.91,.54],[-.77,.54],[-.71,.43],[.71,.43],[.77,.54],[.91,.54],[1,.44],[1,0]],a=t.slice(1,-1).reverse().map(([o,r])=>[o,-r]),i=[...t,...a,t[0]].reverse().map(([o,r])=>new De(s+o*e,r*e));return new Ze(i,224).rotateX(wn/2)}function mc(s,e){const t=new oe({uniforms:e,vertexShader:ko,fragmentShader:`${_i}
      varying vec2 coord;
      // Integrate narrow cuts over a pixel, then fade the minor divisions at grazing angles.
      float notch(float turns,float count,float thickness){
        float x=turns*count;
        float px=max(fwidth(x),.001);
        float d=abs(fract(x+.5)-.5);
        return (1.-smoothstep(thickness-.5*px,thickness+.5*px,d))*(1.-smoothstep(.55,1.3,px));
      }
      void main(){
        vec3 n=normalize(N), eye=normalize(V);
        float face=abs(coord.y-.5)*18.;
        float edge=abs(face-4.5);
        float lip=smoothstep(.47,1.38,edge);
        float x=fract(face);
        float ticks=notch(coord.x,360.,.087)*smoothstep(.64,.74,x);
        ticks=max(ticks,notch(coord.x,72.,.033)*smoothstep(.37,.45,x));
        ticks=max(ticks,notch(coord.x,36.,.031)*smoothstep(.04,.12,x));
        ticks*=1.-smoothstep(.44,.55,edge);
        vec3 titanium=tone(vec3(.74,.49,.3),vec3(.54,.69,.79));
        vec3 brass=tone(vec3(1.,.66,.25),vec3(.86,.81,.64));
        float brush=sin(face*58.+.42*sin(coord.x*1256.637)) / (1.+fwidth(face)*34.);
        float key=.41+.28*dot(n,normalize(vec3(-.72,.8,.44)));
        vec3 chrome=studio(reflect(-eye,n));
        vec3 body=mix(titanium,brass,lip)*(key*.6+chrome+.14*brush);
        float channel=1.-smoothstep(.08,.38,abs(edge-1.));
        body*=1.-.72*channel;
        body=mix(body,vec3(.026,.02,.018),ticks);
        body+=pearl()*(.38*ticks+.34*lip)*square(1.-abs(dot(n,eye)));
        gl_FragColor=vec4(body*(.58+.42*power),1.);
      }`}),a=new oe({uniforms:e,vertexShader:ko,fragmentShader:`${_i}
      void main(){
        vec3 n=normalize(N),eye=normalize(V);
        float fresnel=square(1.-abs(dot(n,eye)));
        vec3 fire=mix(vec3(.2,.82,1.),vec3(1.,.67,.17),smoothstep(-.4,.4,n.x-zeiss+.5));
        vec3 flash=studio(reflect(-eye,n));
        gl_FragColor=vec4(fire*(.31+1.4*fresnel)+flash*flash+power*.22*pearl(),1.);
      }`});return Array.from({length:5},(i,o)=>{const r=3.69-.55*o,n=o%2?.092:.134,l=Jt(s,new O);Jt(l,new Q(pc(r,n),t));const d=Array.from({length:12},(c,h)=>{const m=h*Oo/12,u=n*(h%3?.68:1.48);return new Qe(u).scale(1.22,.72,.92).translate(r,0,0).rotateZ(m)});return Jt(l,new Q(Zt(d),a)),d.forEach(c=>c.dispose()),l})}function uc(){const s=[],e=[],t=[[0,-1.16],[.74,-.39],[.91,-.08],[.91,.08],[.74,.39],[0,1.16]];function a(o,r){const[n,l]=t[o],d=(r+(o===1||o===4?.5:0))*Oo/10;s.push(n*kn(d),l,n*Si(d))}for(let o=0;o<t.length-1;o++)for(let r=0;r<10;r++)o>0&&(a(o,r),a(o+1,r),a(o,r+1),e.push(1,0,0,0,1,0,0,0,1)),o<t.length-2&&(a(o,r+1),a(o+1,r),a(o+1,r+1),e.push(1,0,0,0,1,0,0,0,1));const i=new Fe;return i.setAttribute("position",new ze(s,3)),i.setAttribute("edge",new ze(e,3)),i.computeVertexNormals(),i}function fc(s,e){const t=Jt(s,new Q(uc(),new oe({uniforms:e,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,vertexShader:`attribute vec3 edge; varying vec3 bary, N, V, offset;
      void main(){
        bary=edge; N=normalMatrix*normal;
        offset=mat3(modelViewMatrix)*position/length(modelViewMatrix[0].xyz);
        vec4 v=modelViewMatrix*vec4(position,1.);
        V=-v.xyz; gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${_i} varying vec3 bary, offset;
      void main(){
        vec3 n=normalize(N), eye=normalize(V);
        float rim=pow(1.-clamp(dot(n,eye),0.,1.),2.);
        vec3 flash=max(vec3(0.),studio(reflect(-eye,n)));
        vec3 dist=bary/max(fwidth(bary),vec3(.0001));
        float edge=1.-smoothstep(0.,.86,min(dist.x,min(dist.y,dist.z)));
        vec3 c=gold()*(.04+.48*rim)+pearl()*(edge*.51+.33*flash*flash);
        c+=vec3(.041,.15,.23)*(.5+.5*n.x);
        float alpha=.22+.4*rim+.26*edge;
        float aperture=smoothstep(.26,.55,length(cross(eye,offset)));
        gl_FragColor=vec4(min(c*power,vec3(alpha)),alpha)*aperture;
      }`})));t.renderOrder=3;const a=Jt(s,new Q(new Ne(.31,48,32),new oe({uniforms:e,vertexShader:ko,fragmentShader:`${_i}
      void main(){
        float rim=1.-clamp(dot(normalize(N),normalize(V)),0.,1.);
        gl_FragColor=vec4(vec3(.006,.009,.017)+gold()*power*pow(rim,5.),1.);
      }`}))),i=Jt(s,new Q(new N(4,4),new oe({...Ai,uniforms:e,vertexShader:`varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        v.xy+=p*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${Ps} varying vec2 p;
      void main(){
        float r=length(p);
        if(r>=1.97) discard;
        vec2 d=p/max(.001,r);
        float pulse=.91+.09*sin(time*2.7);
        float a=atan(d.y,d.x)+time*.56;
        float bend=.047*sin(3.*a+sin(7.*a-time))+.026*cos(5.*a+time*1.3);
        float strand=abs(r-.48-bend);
        float braid=abs(r-.48+.57*bend+.06*sin(2.*a));
        float glow=.47*exp(-abs(r-.42)*3.9);
        float lens=exp(-abs(p.y)*93.-abs(p.x)*2.6);
        vec3 col=pearl()*(1.6*exp(-strand*92.)+.51*exp(-braid*112.)+lens);
        col+=gold()*(glow+.72*exp(-strand*21.)+.96*exp(-abs(r-.34)*79.));
        gl_FragColor=lightLayer(col*power*pulse,1.-smoothstep(1.25,1.97,r));
      }`})));return i.renderOrder=2,{crystal:t,pupil:a}}const Sn=`${Ps}
  varying vec3 heat;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=dot(p,p);
    #ifdef BEACON
      float glow=exp(-78.*r)+.32*exp(-9.*r)+.37*exp(-78.*min(abs(p.x),abs(p.y))-3.*r);
    #else
      float glow=exp(-5.*r);
    #endif
    gl_FragColor=lightLayer(heat,glow*(1.-smoothstep(.59,1.,r)));
  }`;function gc(s,e){const t=Jt(s,new O),a=4.12,i=new Ei(a),o=i.getAttribute("position"),r=[],n=[];for(let l=0;l<o.count;l+=3){const d=[0,1,2].map(h=>new J().fromBufferAttribute(o,l+h)),c=d.reduce((h,m)=>h.add(m),new J).setLength(a);r.push(c);for(const h of d){r.some(u=>u.equals(h))||r.push(h);let m=c;for(let u=1;u<=12;u++){const p=c.clone().lerp(h,u/12).setLength(a);n.push(m,p),m=p}}}return i.dispose(),Jt(t,new Pl(new Fe().setFromPoints(n),new oe({...Ai,uniforms:e,vertexShader:`varying float facing;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*position),normalize(-v.xyz));
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${Ps} varying float facing;
      void main(){
        gl_FragColor=lightLayer(mix(pearl(),gold(),.46)*power,.095+.061*facing);
      }`}))),Jt(t,new _e(new Fe().setFromPoints(r),new oe({...Ai,uniforms:e,defines:{BEACON:1},vertexShader:`${Ps} varying vec3 heat;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        float pulse=.9+.3*sin(time*1.72+position.x*3.+position.y);
        heat=mix(pearl(),gold(),.33)*power*pulse*1.65;
        gl_PointSize=clamp(335.*length(modelViewMatrix[0].xyz)/max(.01,-v.z),7.,37.);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:Sn}))),t}function vc(s,e){const t=Ds(),a=new Float32Array(3600*3);for(let r=0;r<a.length;r+=3)a[r]=1.08+3.28*t()**.67,a[r+1]=Oo*t(),a[r+2]=(t()-.5)*(.13+1.39*t()**3);const i=new Fe().setAttribute("position",new fa(a,3)),o=Jt(s,new _e(i,new oe({...Ai,uniforms:e,vertexShader:`${Ps} varying vec3 heat;
      void main(){
        float r=position.x, a=position.y+time*.97*pow(r,-1.5);
        float s=fract(713.11*position.y);
        vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),position.z,1.);
        vec3 hue=mix(vec3(1.,.61,.21),vec3(.29,.83,1.),smoothstep(.57,1.43,s+zeiss));
        heat=hue*power*(.21+.51*s)*(.84+.16*sin(a*7.+time));
        gl_PointSize=clamp((25.+30.*s*s)*length(modelViewMatrix[0].xyz)/max(.01,-v.z),1.,6.);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:Sn})));return o.frustumCulled=!1,o}function bc(){const s=new O,e={time:{value:0},power:{value:1},zeiss:{value:0},composite:{value:!1}},t=mc(s,e),{crystal:a,pupil:i}=fc(s,e),o=gc(s,e),r=vc(s,e),n=new Set;return s.traverse(l=>{(l instanceof Q||l instanceof Ro||l instanceof _e)&&n.add(l.geometry).add(l.material)}),{root:s,update({t:l,mode:d,voiceLevel:c,az:h,el:m,zeissTint:u=0,transparentComposite:p=!1,reducedMotion:f}){const g=d==="hibernation",v=d==="radio",x=f?0:l*(g?.13:d==="wake"?1.32:1),w=f?0:te.clamp(c,0,1);e.time.value=x,e.power.value=(g?.58:v?1.13:1)+w*.52,e.zeiss.value=te.clamp(u,0,1),e.composite.value=p,s.scale.setScalar(g?.68:v?.87:1),s.rotation.set(m+.13,h-.16,v?.49:-.28,"YXZ"),t.forEach((y,M)=>{const C=(M%2?-1:1)*(.049+.023*M)*x,T=.31+.21*M+.17*Si(x*.19+M)+.065*w;y.rotation.set(T,.17*kn(x*.14+M),M*2.35+C,"ZXY")}),a.rotation.set(.19*Si(x*.4),.29*x,.23),i.scale.setScalar(1+.036*Si(x*2.7)+.08*w),o.rotation.set(.38+x*.024,-.52-x*.046,-.31),r.rotation.set(1.09,.21,.76,"ZXY")},dispose(){n.forEach(l=>l.dispose()),n.clear(),s.removeFromParent().clear()}}}const{attach:Be,additive:yc,casting:ba,ring:ws,vernier:So}=ss,xc={default:0,infrared:1,cherenkov:2,solarized:3,biolum_abyss:4,ultraviolet_x:5,opal_prism:6,crimson_horizon:7},{sin:qo,cos:wc,PI:Ii}=Math,Mn=2*Ii,ds=te.smoothstep,Mi=(s=0)=>te.clamp(s,0,1),wr=new D(7329462);function pi(s){return()=>{const e=new Set;s.traverse(t=>{if(t instanceof Q||t instanceof Ro||t instanceof _e||t instanceof Al){e.add(t.geometry).add(t.material);for(const a of Object.values(t.material))a instanceof _l&&e.add(a)}}),e.forEach(t=>t.dispose()),s.removeFromParent().clear()}}const oi=`float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`,$o=`varying vec3 local,N,V;
  void main(){
    local=normal; N=normalMatrix*normal;
    vec4 q=modelViewMatrix*vec4(position,1.); V=-q.xyz;
    gl_Position=projectionMatrix*q;
  }`,so=`varying vec2 p;
  void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function kc(){const s={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},e=new Q(new N(2,2),new oe({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${oi} varying vec2 p; uniform float time,cold,exposure,warmth;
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
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,dispose:pi(e),update({t,cold:a,exposure:i=1,warmthBoost:o=0}){s.time.value=t,s.cold.value=a,s.exposure.value=Math.max(0,i),s.warmth.value=o}}}function Wo(){return{time:{value:0},power:{value:1},zeiss:{value:0},spectral:{value:0},composite:{value:!1}}}const Xs={...yc,premultipliedAlpha:!0},Ks=`uniform bool composite;
  vec4 lightLayer(vec3 rgb,float opacity){
    if(!composite) return vec4(min(rgb,vec3(1.))*opacity,opacity*opacity);
    vec3 c=rgb*opacity;
    return vec4(c,min(1.,max(c.r,max(c.g,c.b))));
  }`;function Cn(s,e,t,a,i){const o=Ds(),r=new Float32Array(t*3);for(let d=0;d<r.length;d+=3)r[d]=a+i*o()**1.65,r[d+1]=Mn*o(),r[d+2]=(o()-.5)*(.055+.85*o()**5);const n=new Fe().setAttribute("position",new fa(r,3)),l=Be(s,new _e(n,new oe({...Xs,uniforms:e,vertexShader:`uniform float time,power,zeiss,spectral; varying vec3 heat; void main(){
        float r=position.x,a=position.y+time*1.73*pow(r,-1.5);
        float s=fract(position.y*743.71);
        vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),position.z,1.);
        vec3 ember=mix(vec3(.96,.24,.046),vec3(1.,.86,.52),s*s);
        vec3 base=mix(ember,mix(vec3(.36,.58,.82),vec3(.87,.95,1.),s*s),zeiss);
        if(spectral>6.5){
          base=mix(vec3(1.54,.035,.038),vec3(1.65,.58,.092),s*s*s);
        }else if(spectral>5.5){
          base=vec3(.98,.92,1.16)+.39*cos(2.8*r+.9*sin(a)+vec3(0.,2.1,4.2));
        }else if(spectral>4.5){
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
      }`,fragmentShader:`${Ks} varying vec3 heat;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=lightLayer(heat,max(0.,exp(-5.*dot(q,q))-.007)); }`})));return l.frustumCulled=!1,l}function Sc(){const s=new O,e=Be(s,new O),t=Be(e,new O),a={...Wo(),companion:{value:!1},tilt:{value:0},relayTint:{value:0},relayColor:{value:wr.clone().convertLinearToSRGB()},flare:{value:0},flareFlash:{value:0}},i=`uniform float zeiss,relayTint,spectral; uniform vec3 relayColor;
    vec3 spectralShift(vec3 c, float phase) {
      if (spectral < 0.5) return c;
      float y = dot(c, vec3(0.299, 0.587, 0.114));
      if (y < 1e-4) return vec3(0.0);
      if (spectral > 6.5) {
        vec3 ruby=mix(vec3(1.51,.018,.081),vec3(1.94,.37,.068),smoothstep(.07,.55,y));
        return y*mix(ruby,vec3(1.86,.94,.33),smoothstep(.54,1.35,y));
      }
      if (spectral > 5.5) {
        vec3 film=vec3(.98,1.04,1.17)+vec3(.49,.39,.33)*cos(4.2*phase+2.6*y+vec3(.2,2.38,4.4));
        return y*mix(film,vec3(1.31,1.24,1.46),smoothstep(.54,1.48,y));
      }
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
    float gaussian(float x){return exp(-x*x);}`,o=Be(t,new Q(new Ne(1.5,160,96),new oe({uniforms:a,vertexShader:$o,fragmentShader:`${i} varying vec3 N,V; uniform float power; uniform bool composite;
      void main(){
        if(composite){gl_FragColor=vec4(0.,0.,0.,1.);return;}
        vec3 n=normalize(N); float limb=1.-clamp(dot(n,normalize(V)),0.,1.);
        float arc=pow(max(0.,dot(n.xy,vec2(-.8,.6))),22.);
        vec3 rim=tone(vec3(1.,.32,.04),vec3(1.,.73,.41))*pow(limb,12.)+arc*vec3(.62,.87,1.)*pow(limb,7.);
        gl_FragColor=vec4(power*spectralShift(rim,zeiss+.35),1.);
      }`}))),r=Be(t,new Q(new N(12,12),new oe({...Xs,uniforms:a,vertexShader:`varying vec2 p; varying vec3 center,offset;
      void main(){
        float radius=max(1e-6,1.5*length(modelViewMatrix[0].xyz));
        center=modelViewMatrix[3].xyz/radius;
        offset=mat3(modelViewMatrix)*position/radius;
        p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`${oi}${i}${Ks}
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
      }`}))),n=Be(t,new O);Be(n,new Q(new N(11,11),new oe({...Xs,uniforms:a,side:it,forceSinglePass:!0,vertexShader:so,fragmentShader:`${oi}${i}${Ks} varying vec2 p; uniform float time,power,flare,flareFlash;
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
      }`}))),Cn(n,a,18e3,1.86,3.53);const l=Be(n,new Q(new N(4,20),new oe({...Xs,uniforms:a,vertexShader:so,fragmentShader:`${Ks} varying vec2 p; uniform float time,power;
      float profile(float x){return exp(-x*x);}
      void main(){
        float h=abs(p.y), z=max(0.,h-1.4);
        float fade=smoothstep(1.38,1.74,h)*(1.-smoothstep(4.,9.8,h))*(1.-smoothstep(1.3,1.96,abs(p.x)));
        float angle=6.2*log(1.+z)-time*2.7;
        float x=p.x*sign(p.y)/(.103+.079*z), twist=.84*sin(angle);
        float strands=mix(profile((x-twist)*5.),profile((x+twist)*5.),.5+.34*cos(angle));
        vec3 jet=vec3(.4,.68,1.)*profile(x*3.6)+vec3(.72,.19,1.)*(.46*strands+.24*profile(x*.82));
        gl_FragColor=lightLayer(jet*power,fade*(.53+.12*sign(p.y))/(1.+.39*z));
      }`})));l.rotation.x=-Ii/2;const d=Be(e,new O,2.08,1.19,.26),c={...a,companion:{value:!0},relayTint:{value:0}},h=Be(d,new Q(o.geometry,o.material.clone())),m=Be(d,new Q(r.geometry,r.material.clone()));h.material.uniforms=m.material.uniforms=c,d.scale.setScalar(.32);const u=Be(e,new O),p=Yl(u,new J(-.14,.72,.9),new J(1.68,1.45,.5),new J(.55,1.76,1),wr,!0),f=Be(s,new Q(new N(3,3),new oe({...Xs,depthTest:!1,uniforms:{fade:{value:1},composite:a.composite},vertexShader:so,fragmentShader:`${Ks} varying vec2 p; uniform float fade; void main(){
        float r=length(p);
        float glow=2.3*exp(-1400.*r*r)+.49*exp(-7.*r)+exp(-124.*abs(p.y)-3.9*abs(p.x));
        gl_FragColor=lightLayer(vec3(1.,.81,.49)*glow,fade*(1.-smoothstep(1.,1.49,r)));
      }`})));return{root:s,dispose:pi(s),update({t:g,mode:v,voiceLevel:b,az:x,el:w,bloomProgress:y,hiddenByMap:M,reducedMotion:C,zeissTint:T,relayMintTint:z,transparentComposite:k=!1,flareProgress:S=0,spectralMode:_="default"}){const B=v==="hibernation",$=v==="radio",A=ds(y,.15,1),H=C?0:g*(B?.095:1),q=($?-.21:.17)+x,L=Mi(S);return a.flare.value=L,a.flareFlash.value=Math.exp(-Math.pow((L-.82)/.13,2))*(1-ds(L,.91,1))*ds(L,.5,.7),a.spectral.value=xc[_],l.visible=_==="ultraviolet_x",l.material.opacity=l.visible?1:0,s.visible=!M,e.visible=A>0,e.scale.setScalar(Math.max(.001,A)*(B?.62:1)),t.scale.setScalar($?.76:1),t.position.set($?-.72:0,$?-.36:0,0),c.relayTint.value=$?Mi(z):0,a.zeiss.value=Mi(T)*(1-c.relayTint.value),a.composite.value=o.material.transparent=h.material.transparent=k,o.renderOrder=h.renderOrder=k?1:0,a.time.value=H,a.power.value=ds(y,.15,.41)*(B?.55:1+.43*b),a.tilt.value=.143+.034*qo(H*.17)-.094*Math.tanh(w*3),n.rotation.set(Ii/2+a.tilt.value,0,q,"ZXY"),r.rotation.z=q,d.visible=u.visible=$,$&&p(H*1.8,b,c.relayTint.value),f.visible=y<.43,f.material.uniforms.fade.value=1-ds(y,.16,.43),{skyExposure:M?1:ds(y,.15,.94)}}}}function Mc(){const s=new O,e=Be(s,new O),t=Be(s,new O),a=Be(s,new O),i=Xl(),o=fn(),r=Wo(),n=i(3419692,.73,.36),l=i(12088641,.47),d=i(16764041,.36),c=new Fo({color:16763504,toneMapped:!1});ba(e,n,3,2.49,3.43,.52,.13,.036),ba(e,l,3,2.56,3.34,.61,.15,.022),ba(e,d,3,3.06,3.33,.67,.16,.014),ba(e,n,3,2.73,2.99,.66,.16,.009),ba(e,l,3,2.63,3.71,.35,Mn/3-.064,.012,Ii/3),So(e,2.974,540,.223,.346),ws(e,2.435,.014,c),ws(e,3.78,.012,d);for(const[f,g,v]of[[t,1.92,6],[a,1.44,9]])ba(f,n,v,g,g+.29,.32,.06,.016),ba(f,d,v,g,g+.082,.36,.083,.009),ba(f,l,v*3,g+.12,g+.27,.347,.018,.006),So(f,g+.26,v*40,.14,.185),ws(f,g-.044,.011,c);const h=Be(s,new Q(new Ne(1.24,96,64),new oe({uniforms:r,vertexShader:$o,fragmentShader:`${oi}
      varying vec3 N,V; uniform float time,power;
      void main(){
        vec3 n=normalize(N); vec2 p=n.xy+vec2(.09,0.);
        float r=length(p),d=abs(r-.55),f=cloud(p*12.-time*.23);
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        float fire=.014/(d+.009)+smoothstep(.54,.56,r)*exp(-d*6.)*f*f*2.;
        vec3 c=vec3(1.,.51,.13)*(fire*(.47+f)+pow(rim,3.)+.31*exp(-abs(r-.72)*180.));
        gl_FragColor=vec4(vec3(.012,.009,.017)+power*c,1.);
      }`}))),m=o(s,1,16768144),u=Be(s,new an(16753749,17,5)),p=new sn;return Cn(s,r,2800,1.32,3.08).rotation.x=.84,{root:s,dispose:pi(s),update({t:f,mode:g,voiceLevel:v,az:b,el:x,yawOffset:w,pitchOffset:y,spread:M,openAmount:C,reducedMotion:T}){const z=g==="hibernation",k=T?0:f*(z?.16:1),S=g==="radio";s.rotation.set(x+y-(S?.34:0),b+w+(S?1.3:0),S?.37:-.42,"YXZ"),s.scale.setScalar(z?.68:1),e.rotation.z=.27+k*.031,t.rotation.set(.41+.16*qo(k*.21),.63,-.087*k),a.rotation.set(-.35,.28*wc(k*.3),k*.16),e.position.z=-M,t.position.z=M*.61,a.position.z=M*1.58,t.scale.setScalar(1+.14*C),a.scale.setScalar(1+.21*C),h.scale.setScalar(1+.19*C),r.time.value=k,r.power.value=z?.53:1+.59*v,u.intensity=17*r.power.value,m.position.set(-.65,0,1.21).multiplyScalar(h.scale.x).applyQuaternion(p.copy(s.quaternion).invert()),m.scale.set(4.4,.073,1),m.material.opacity=.76*r.power.value}}}function Cc(){const s=new O,e=Kl(),t=fn(),a=Wo(),i=Be(s,new Q(new Ne(1.91,128,80),new oe({uniforms:a,vertexShader:$o,fragmentShader:`${oi}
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
      }`}))),o=Be(s,i.clone(),3.38,-.43,1.2);o.scale.setScalar(.41),ws(o,2.45,.046,e).rotation.x=1.09;const r=Array.from({length:47},(l,d)=>new J().setFromSphericalCoords(1.944,Math.acos(1-(2*d+1)/47),d*2.39996));Zl(i,r,11336447);const n=Array.from({length:4},(l,d)=>{const c=Be(s,new O),h=2.23+d*.398;ws(c,h,d%2?.024:.05,e),ws(c,h-.09,.009,e),So(c,h+.08,360,.205);const m=Be(c,new Q(new Ne(.094,20,12),e),h);return t(m,1.04,d%2?16758112:8578815),c});return{root:s,dispose:pi(s),update({t:l,mode:d,voiceLevel:c,az:h,el:m,expand:u,hiddenByMap:p,reducedMotion:f}){const g=d==="radio",v=d==="hibernation",b=f?0:l*(v?.16:1);s.visible=!p,s.scale.setScalar(v?.68:g?.81:.95),s.rotation.set(m+.17,h+.19,.45,"ZXY"),a.power.value=1+.6*c,i.rotation.y=b*.082,i.scale.setScalar(1-.42*u),o.visible=g,o.rotation.y=-.14*b,n.forEach((x,w)=>{x.rotation.set(.44+1.04*w+.21*qo(b*.23+w),w*.55+b*.05,b*(w%2?-.14:.09)+w*1.8,"YXZ"),x.position.z=(w-1.5)*u*.78})}}}function Tc(){const s=new O,e=Ql(s),t=Jl(s,ss),a=ec(s,ss);return{root:s,dispose:pi(s),update(i){const{shot:o}=i,r=Mi(i.zeissTint);return t.root.visible=o==="hull",a.root.visible=o==="aperture",t.root.visible&&t.update(i,r),a.root.visible&&a.update(i,r),{hidesPrimarySubject:e(i,r)||t.root.visible}}}}const Ns=new J;function Mt(s,e,t,a,i,o){const r=2*Math.PI*i/4,n=Math.max(o-2*i,0),l=Math.PI/4;Ns.copy(e),Ns[a]=0,Ns.normalize();const d=.5*r/(r+n),c=1-Ns.angleTo(s)/l;return Math.sign(Ns[t])===1?c*d:n/(r+n)+d+d*(1-c)}class Tn extends ne{constructor(e=1,t=1,a=1,i=2,o=.1){if(i=i*2+1,o=Math.min(e/2,t/2,a/2,o),super(1,1,1,i,i,i),i===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const n=new J,l=new J,d=new J(e,t,a).divideScalar(2).subScalar(o),c=this.attributes.position.array,h=this.attributes.normal.array,m=this.attributes.uv.array,u=c.length/6,p=new J,f=.5/i;for(let g=0,v=0;g<c.length;g+=3,v+=2)switch(n.fromArray(c,g),l.copy(n),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),c[g+0]=d.x*Math.sign(n.x)+l.x*o,c[g+1]=d.y*Math.sign(n.y)+l.y*o,c[g+2]=d.z*Math.sign(n.z)+l.z*o,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/u)){case 0:p.set(1,0,0),m[v+0]=Mt(p,l,"z","y",o,a),m[v+1]=1-Mt(p,l,"y","z",o,t);break;case 1:p.set(-1,0,0),m[v+0]=1-Mt(p,l,"z","y",o,a),m[v+1]=1-Mt(p,l,"y","z",o,t);break;case 2:p.set(0,1,0),m[v+0]=1-Mt(p,l,"x","z",o,e),m[v+1]=Mt(p,l,"z","x",o,a);break;case 3:p.set(0,-1,0),m[v+0]=1-Mt(p,l,"x","z",o,e),m[v+1]=1-Mt(p,l,"z","x",o,a);break;case 4:p.set(0,0,1),m[v+0]=1-Mt(p,l,"x","y",o,e),m[v+1]=1-Mt(p,l,"y","x",o,t);break;case 5:p.set(0,0,-1),m[v+0]=Mt(p,l,"x","y",o,e),m[v+1]=1-Mt(p,l,"y","x",o,t);break}}}const{attach:Xa,additive:Ec}=ss,{PI:En,sin:Pa,cos:Ca}=Math,io=En*2,Mo={...Ec,premultipliedAlpha:!0},ks=`
  uniform float time, power, zeiss, voice;
  uniform bool composite;
  float sq(float x){return x*x;}
  vec3 unit(vec3 v){return v*inversesqrt(max(.0001,dot(v,v)));}
  vec3 gold(){return mix(vec3(1.,.51,.14),vec3(.13,.74,1.),zeiss);}
  vec3 pearl(){return mix(vec3(1.,.87,.64),vec3(.68,.95,1.),zeiss);}
  vec4 emitLight(vec3 rgb){
    vec3 c=clamp(rgb*power,0.,1.);
    return vec4(c,composite?max(c.r,max(c.g,c.b)):1.);
  }
  float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  // Opposed warm and cold softboxes with a narrow strip along the rear wall.
  vec3 studio(vec3 r){
    float key=exp(-sq(3.8*(r.x+.46*r.y+.31)));
    float strip=exp(-sq(17.*(r.y-.24*r.x-.47)));
    float rim=exp(-sq(7.*(r.z+.52)));
    return pearl()*(.09+.78*key+1.6*strip)+vec3(.49,.74,1.)*(rim+.09*(r.y+1.));
  }`,Co=`
  varying vec3 P, N, V, localEye;
  varying vec2 coord;
  void main(){
    P=position; coord=uv;
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    localEye=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*v;
  }`,Pc=`${ks}
  varying vec3 localEye;
  varying vec3 P,N,V;
  float cloud(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float stars(vec2 p){
    vec2 id=floor(p);
    vec2 d=(fract(p)-.2-.6*vec2(hash(id+9.),hash(id-7.)))/max(vec2(.051),fwidth(p));
    return smoothstep(.87,1.,hash(id))*(exp(-2.2*dot(d,d))+.06*exp(-.27*dot(d,d)));
  }
  void main(){
    vec3 n=unit(N), eye=unit(V);
    vec3 r=reflect(-eye,n);
    vec3 flash=studio(r);
    float grazing=sq(1.-clamp(dot(n,eye),0.,1.));
    vec3 face=vec3(.006,.009,.019)+flash*(.037+.23*grazing);
    // Refract the view into two different depths in local space, including on the reverse face.
    vec3 ray=refract(-unit(localEye),vec3(0.,0.,sign(P.z)),.64);
    vec2 q=P.xy+unit(ray).xy*1.72;
    float fold=cloud(q*1.7);
    float fog=cloud(q*4.2+fold)*.7+cloud(q*13.+fold)*.3;
    float band=exp(-sq(.93*(q.y-1.6*q.x+fold*2.-.72)));
    float dust=stars(q*13.)+.78*stars((P.xy+ray.xy*.47)*6.8);
    float pane=smoothstep(.376,.394,abs(P.z));
    face+=pane*(vec3(.11,.18,.31)*band*sq(fog)+pearl()*dust*(.32+.51*band));
    // The polish rolls over the corners, leaving a silver hairline inside each bevel.
    vec3 gap=vec3(1.58,3.555,.395)-abs(P);
    float edge=min(max(gap.x,gap.y),max(gap.z,min(gap.x,gap.y)));
    float bevel=1.-smoothstep(.006,.058,edge);
    face=mix(face,flash*(.43+.58*abs(r.x))+gold()*.13,bevel);
    face+=pearl()*.22*exp(-160.*abs(edge-.062));
    float x=abs(P.x), y=abs(P.y);
    float px=max(.009,fwidth(P.x));
    float core=exp(-sq(x/(px*.65)));
    float pulse=.91+.09*sin(time*.78)+voice*.48;
    float spark=exp(-17.*y-3.1*x);
    vec3 seam=pearl()*(1.15*core+1.8*spark+exp(-y*154.-x*1.8));
    seam+=gold()*(.48*exp(-x*31.)+.17*exp(-x*5.))*(.62+exp(-y*1.6));
    face+=seam*pulse*pane*(1.-smoothstep(2.62,3.51,y));
    gl_FragColor=vec4(face*power,1.);
  }`;function Ac(s,e){const t=Xa(s,new O),a=Xa(t,new Q(new ga(2.87,3.64,256),new oe({...Mo,side:it,forceSinglePass:!0,uniforms:e,vertexShader:Co,fragmentShader:`${ks}
      varying vec3 P,N,V;
      void main(){
        float r=length(P.xy);
        vec2 d=P.xy/max(.0001,r);
        float w=clamp((r-2.87)/.77,0.,1.);
        float incidence=abs(dot(unit(N),unit(V)));
        // A shallow wedge of coating shifts the three reflection peaks across the aperture.
        float thickness=1.6+.43*w+.21*d.x+.08*d.y+.023*sin(time*.32+5.*d.x);
        thickness+=.15*w*w+.071*sin(4.*w+3.*d.y+time*.12);
        float path=thickness*sqrt(max(.0001,1.31+incidence*incidence));
        vec3 phase=.5+.5*cos(path*vec3(14.1,17.4,20.2)+vec3(.3,1.6,.7));
        vec3 color=mix(vec3(.13,.23,.83),vec3(.65,.29,.97),phase.r);
        color=mix(color,vec3(.32,1.,.83),phase.g*phase.b);
        color=mix(color,pearl(),sq(1.-phase.b)*phase.r);
        float beam=exp(-sq(6.*(d.x-.44*d.y-.84)));
        float glint=exp(-sq(11.*(d.y+.27*d.x+.37)));
        float edge=min(w,1.-w);
        float fringe=.48*exp(-edge*39.)+.22*exp(-abs(w-.086)*84.);
        float shade=.42+.42*sq(d.x)+.16*d.y;
        float striae=.5+.5*cos(147.*w+6.*d.y);
        float polish=1.-smoothstep(.015,.05,fwidth(w));
        vec3 c=color*(.095+.28*phase.b+.39*beam+.07*striae*polish)*shade;
        c+=mix(color,pearl(),.5)*(fringe+.49*glint+.32*beam)*(.61+shade);
        gl_FragColor=emitLight(c);
      }`})));a.renderOrder=2;const i=[[3.72,-.019],[3.86,-.019],[3.875,0],[3.86,.024],[3.845,.024],[3.836,.009],[3.747,.009],[3.738,.024],[3.72,.024],[3.707,0],[3.72,-.019]],o=new Ze(i.map(([d,c])=>new De(d,c)),256).rotateX(En/2),r=Xa(t,new Q(o,new oe({uniforms:e,vertexShader:Co,fragmentShader:`${ks}
      varying vec2 coord;
      varying vec3 P,N,V;
      float cut(float count,float width){
        float x=coord.x*count;
        float px=max(.0001,fwidth(x));
        float d=abs(fract(x+.5)-.5);
        return (1.-smoothstep(width-.5*px,width+.5*px,d))*(1.-smoothstep(.57,1.1,px));
      }
      void main(){
        float r=length(P.xy), off=abs(r-3.792);
        float lip=smoothstep(.043,.056,off);
        float tick=max(cut(360.,.093)*smoothstep(3.79,3.82,r),cut(72.,.032));
        tick=max(tick,cut(12.,.011)*1.8);
        vec3 flash=studio(reflect(-unit(V),unit(N)));
        vec3 alloy=mix(vec3(.83,.56,.27),vec3(.47,.67,.78),zeiss);
        vec3 c=alloy*(.14+.62*flash)+lip*(pearl()*.21+.4*flash);
        c=mix(c,pearl()*(.88+.21*flash),min(1.,tick)*(1.-lip));
        gl_FragColor=vec4(c*power,1.);
      }`}))),n=new Fe().setFromPoints([.13,3.51].map(d=>new J(3.79*Ca(d),3.79*Pa(d),.04))),l=Xa(t,new _e(n,new oe({...Mo,uniforms:e,vertexShader:`
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        v.z+=.12;
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(780.*length(modelViewMatrix[0].xyz)/max(.0001,-v.z),12.,66.);
      }`,fragmentShader:`${ks}
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float r=dot(p,p);
        float rays=exp(-min(p.x,p.y)*66.-r*3.);
        vec3 c=pearl()*(2.*exp(-r*133.)+.61*rays)+gold()*.59*exp(-r*8.);
        gl_FragColor=emitLight(c*(1.-smoothstep(.53,.92,r)));
      }`})));return l.renderOrder=3,d=>{t.rotation.set(1.11+.074*Pa(d*.17),.06,.36+.044*Ca(d*.23),"ZXY"),r.rotation.z=-.031*d,l.rotation.z=d*.098}}function _c(s,e){const t=Ds(),a=[],i=[];for(let c=0;c<6;c++){const h=c*io/6,m=(c+1)*io/6,u=[.38*Ca(h),.18*Ca(3*h),.26*Pa(h)],p=[.38*Ca(m),.18*Ca(3*m),.26*Pa(m)];a.push(...u,.12,1.32,-.05,...p,...p,-.24,-.91,.1,...u);for(let f=0;f<2;f++)i.push(1,0,0,0,1,0,0,0,1)}const o=new Fe().setAttribute("position",new ze(a,3));o.setAttribute("edge",new ze(i,3)),o.computeVertexNormals();const r=new oe({uniforms:e,vertexShader:`
      attribute vec3 edge;
      varying vec3 bary,N,V;
      void main(){
        bary=edge;
        N=normalMatrix*mat3(instanceMatrix)*normal;
        vec4 v=modelViewMatrix*instanceMatrix*vec4(position,1.);
        V=-v.xyz;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${ks}
      varying vec3 bary,N,V;
      void main(){
        vec3 n=unit(N), eye=unit(V);
        float rim=sq(1.-clamp(dot(n,eye),0.,1.));
        vec3 flash=studio(reflect(-eye,n));
        vec3 c=vec3(.035,.058,.099)+.63*flash*flash+rim*(.37*pearl()+.38*gold());
        vec3 d=bary/max(vec3(.0001),fwidth(bary));
        c+=pearl()*(.27+.18*n.y)*(1.-smoothstep(.0,.68,min(d.x,min(d.y,d.z))));
        gl_FragColor=vec4(c*power,1.);
      }`}),n=Xa(s,new we(o,r,24));n.instanceMatrix.setUsage(Bi),n.boundingSphere=new on(new J,4.62);const l=new Nt,d=Array.from({length:n.count},(c,h)=>({radius:3.09+t()*1.16,start:(h+t()*.81)*io/24,speed:(h%2?1:-1)*(.054+.026*t()),size:.087+.172*t()**2,plane:new Il((h%2?.72:1.14)+t()*.31,t()*.28,h%2?-.59:.61,"ZXY")}));return{shards:n,orbit(c){d.forEach(({radius:h,start:m,speed:u,size:p,plane:f},g)=>{const v=m+c*u;l.position.set(h*Ca(v),h*Pa(v),.21*Pa(3*v)).applyEuler(f),l.rotation.set(3*v+g,.24*c+g*1.7,v+.63*g),l.scale.setScalar(p),l.updateMatrix(),n.setMatrixAt(g,l.matrix)}),n.instanceMatrix.needsUpdate=!0}}}function Ic(s,e){const t=Xa(s,new Q(new N(10.4,10.4),new oe({...Mo,uniforms:e,vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        float scale=length(modelViewMatrix[0].xyz);
        float depth=max(.0001,-v.z);
        v.z-=4.7*scale;
        v.xy=(v.xy+p*scale)*(-v.z/depth);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${ks}
      varying vec2 p;
      void main(){
        float r=length(p);
        if(r>=4.47) discard;
        vec2 d=p/max(.0001,r);
        float arc=dot(d,vec2(.81,.586));
        float bend=r-2.38-.03*d.x;
        float crescent=sq(arc)*sq(arc);
        float caustic=exp(-abs(bend)*5.2)+.32*exp(-abs(bend)*28.);
        float arclet=exp(-abs(bend-.086)*87.)+.48*exp(-abs(bend+.12)*71.);
        vec3 c=mix(vec3(.18,.31,.59),gold(),.46+.33*arc)*(.19*exp(-sq((r-2.)*.69)));
        c+=gold()*(.049+.26*crescent)*caustic;
        c+=pearl()*arclet*crescent*.51;
        float fade=1.-smoothstep(3.1,4.47,r);
        gl_FragColor=emitLight(max(c+(hash(gl_FragCoord.xy)-.5)*.0039,vec3(0.))*fade);
      }`})));t.renderOrder=1}function zc(){const s=new O,e={time:{value:0},power:{value:1},zeiss:{value:0},voice:{value:0},composite:{value:!1}},t=Xa(s,new Q(new Tn(3.16,7.11,.79,4,.048),new oe({uniforms:e,vertexShader:Co,fragmentShader:Pc}))),a=Ac(s,e),{shards:i,orbit:o}=_c(s,e);Ic(s,e);const r=new Set;return s.traverse(n=>{(n instanceof Q||n instanceof _e)&&r.add(n.geometry).add(n.material)}),{root:s,update({t:n,mode:l,voiceLevel:d,az:c,el:h,zeissTint:m=0,transparentComposite:u=!1,reducedMotion:p}){const f=l==="hibernation",g=l==="radio",v=p?0:n*(f?.13:l==="wake"?1.32:1);e.time.value=v,e.voice.value=p?0:te.clamp(d,0,1),e.power.value=(f?.61:g?1.08:1)+.09*e.voice.value,e.zeiss.value=te.clamp(m,0,1),e.composite.value=u,s.scale.setScalar(f?.68:g?.87:1),s.rotation.set(h,c,0,"YXZ"),t.position.y=.057*Pa(v*.48),t.rotation.set(-.117+.016*Ca(v*.18),-.38+.074*Pa(v*.21),.018,"YXZ"),a(v),o(v)},dispose(){i.dispose(),r.forEach(n=>n.dispose()),r.clear(),s.removeFromParent().clear()}}}const{attach:Da,additive:Rc}=ss,To={...Rc,premultipliedAlpha:!0},is=`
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
  }`,Ni=`
  varying vec2 coord;
  varying vec3 P,N,V,localEye;
  void main(){
    P=position; coord=uv;
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    localEye=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*v;
  }`;function kr(s){return new Ze(s.map(([e,t])=>new De(e,t)),224).rotateX(Math.PI/2)}function Fc(s,e){const t=new oe({uniforms:e,vertexShader:Ni,fragmentShader:`${is}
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
      }`}),a=kr([[0,-1.34],[2.67,-1.34],[2.73,-1.39],[2.91,-1.39],[3,-1.3],[3,-1.08],[3.25,-1.08],[3.31,-1.02],[3.31,-.9],[3.39,-.87],[3.39,-.79],[3.28,-.75],[3.28,-.64],[3.47,-.64],[3.54,-.58],[3.54,.19],[3.47,.26],[3.29,.26],[3.29,.35],[3.4,.4],[3.4,.45],[3.36,.51],[3.36,.65],[3.31,.71],[2.67,.71],[2.64,.67],[2.64,-1.16],[0,-1.16]]);Da(s,new Q(a,t));const i=kr([[2.65,.71],[3.26,.71],[3.3,.77],[3.3,.88],[3.26,.92],[3.22,.92],[3.18,.87],[3.18,.85],[2.82,.85],[2.8,.89],[2.79,.93],[2.74,.93],[2.705,.89],[2.705,.84],[2.65,.84],[2.62,.8],[2.62,.75],[2.65,.71]]);return Da(s,new Q(i,t))}function Dc(s,e){const t=new oe({uniforms:e,side:it,vertexShader:`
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
      }`}),a=Da(s,new we(new N(1,1,16,24),t,12));for(let i=0;i<12;i++)a.setMatrixAt(i,new be().makeRotationZ(i*Math.PI/6));return a.boundingSphere=new on(new J,3),a}function Lc(s,e){const t=Ds(),a=new rn(Uint8Array.from({length:256*256*2},()=>t()*256),256,256,nn);a.wrapS=a.wrapT=Do,a.magFilter=Ma,a.minFilter=ln,a.generateMipmaps=a.needsUpdate=!0,Da(s,new Q(new $t(2.66,160),new oe({uniforms:{...e,grain:{value:a}},vertexShader:Ni,fragmentShader:`${is}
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
      }`})),0,0,-.64);const i=new Float32Array(530*3);for(let n=0;n<i.length;n+=3){const l=t()*Math.PI*2,d=2.45*Math.sqrt(t());i.set([d*Math.cos(l),d*Math.sin(l),t()*.78-.61],n)}const o=new Fe().setAttribute("position",new fa(i,3)),r=Da(s,new _e(o,new oe({...To,uniforms:e,vertexShader:`uniform float time; float sq(float x){return x*x;}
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
      }`})));return r.renderOrder=2,a}function Oc(s,e){for(const t of[!1,!0]){const a=t?3.32:3.76,i=t?.78:.55,o=new Ne(a,160,40,0,Math.PI*2,0,Math.asin(2.66/a)).rotateX(Math.PI/2).translate(0,0,i-Math.sqrt(a*a-2.66*2.66)),r=Da(s,new Q(o,new oe({uniforms:e,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,defines:{PRIMARY:t?1:0},vertexShader:Ni,fragmentShader:`${is}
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
        }`})));r.renderOrder=t?4:3}}function qc(s,e){const t=Da(s,new Q(new ga(3.64,4.14,280),new oe({...To,side:it,forceSinglePass:!0,uniforms:e,vertexShader:Ni,fragmentShader:`${is}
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
      }`})),0,0,.49),a=Da(s,new Q(new N(10.8,10.8),new oe({...To,uniforms:e,vertexShader:`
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
      }`})));return a.renderOrder=1,t}function $c(){const s=new O,e={time:{value:0},power:{value:1},zeiss:{value:0},focus:{value:0},composite:{value:!1}},t=Fc(s,e),a=Dc(s,e),i=Lc(s,e);Oc(s,e);const o=qc(s,e),r=new Set;return s.traverse(n=>{(n instanceof Q||n instanceof _e)&&r.add(n.geometry).add(n.material)}),{root:s,update({t:n,mode:l,voiceLevel:d,az:c,el:h,zeissTint:m=0,transparentComposite:u=!1,reducedMotion:p}){const f=l==="hibernation",g=l==="radio",v=p?0:n*(f?.13:l==="wake"?1.32:1),b=p?0:te.clamp(d,0,1);e.time.value=v,e.power.value=(f?.62:g?1.08:1)+.11*b,e.zeiss.value=te.clamp(m,0,1),e.focus.value=.18+.17*Math.sin(v*.49)+.64*b,e.composite.value=u,s.scale.setScalar(f?.68:g?.87:1),s.rotation.set(h+.13+.03*Math.sin(v*.18),c-.32+.063*Math.sin(v*.23),-.16,"YXZ"),t.rotation.z=.25*e.focus.value,o.rotation.z=.21+.044*Math.sin(v*.27)},dispose(){a.dispose(),i.dispose(),r.forEach(n=>n.dispose()),r.clear(),s.removeFromParent().clear()}}}const{attach:Ke,additive:Wc}=ss,{PI:ri,sin:Ee,cos:nt}=Math,Eo=ri*2,Ka={...Wc,premultipliedAlpha:!0},Pt=`
  uniform float time, power, zeiss, voice;
  uniform bool composite;
  float sq(float x){return x*x;}
  vec3 unit(vec3 v){return v*inversesqrt(max(1e-5,dot(v,v)));}
  vec3 warmGold(){return mix(vec3(1.,.64,.24),vec3(.24,.78,1.),zeiss);}
  vec3 warmPearl(){return mix(vec3(1.,.90,.68),vec3(.74,.94,1.),zeiss);}
  vec4 emitGlow(vec3 rgb){
    vec3 c=clamp(rgb*power,0.,1.);
    return vec4(c,composite?min(1.,max(c.r,max(c.g,c.b))):0.);
  }
  float hash2(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float noise2(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+1.),f.x),f.y);
  }
  float fbm2(vec2 p){
    float v=.54*noise2(p); p=mat2(1.62,1.24,-1.24,1.62)*p;
    v+=.28*noise2(p); p=mat2(1.62,1.24,-1.24,1.62)*p;
    return v+.13*noise2(p)+.05*noise2(p*2.1);
  }
  float lineAA(float d,float w){
    float px=max(1e-4,.65*fwidth(d));
    return 1.-smoothstep(w-px,w+px,abs(d));
  }
  float tickAA(float x,float w){
    float px=max(1e-3,fwidth(x));
    return (1.-smoothstep(w-.5*px,w+.5*px,abs(fract(x+.5)-.5)))*(1.-smoothstep(.55,1.15,px));
  }`,Aa=`
  varying vec3 P,N,V,localN,localV;
  varying vec2 coord;
  void main(){
    P=position; coord=uv; localN=normal;
    N=normalMatrix*normal;
    vec4 mv=modelViewMatrix*vec4(position,1.);
    V=-mv.xyz;
    localV=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*mv;
  }`,Pn=`
  uniform float bSize, bZShift;
  varying vec2 bp;
  void main(){
    bp=position.xy;
    vec4 c=modelViewMatrix[3];
    float s=length(modelViewMatrix[0].xyz), d=max(1e-4,-c.z);
    c.z+=bZShift*s;
    c.xy=(c.xy+position.xy*bSize*s)*(-c.z/d);
    gl_Position=projectionMatrix*c;
  }`;function Zs(s,e=160,t=!0){const a=new Ze(s.map(([i,o])=>new De(i,o)),e);return t?a.rotateX(ri/2):a}function An(s){const e=new Set;return s.traverse(t=>{(t instanceof Q||t instanceof _e||t instanceof Ro)&&(e.add(t.geometry),Array.isArray(t.material)?t.material.forEach(a=>e.add(a)):e.add(t.material))}),()=>{e.forEach(t=>t.dispose()),e.clear(),s.removeFromParent().clear()}}function Bc(){const s=new O,e=[new J,new J,new J],t=[new J,new J,new J],a={time:{value:0},power:{value:1},zeiss:{value:0},voice:{value:0},composite:{value:!1},uSunPos:{value:e},uSunCol:{value:t}},i=[];for(let v=0;v<=96;v++){const b=v/96*ri;i.push([Math.max(4e-4,1.38*Ee(b)*Math.pow(Ee(b*.5),1.52)),-.36-2.02*nt(b)])}const o=Ke(s,new O,0,-.06,.35);Ke(o,new Q(Zs(i,180,!1),new oe({uniforms:a,vertexShader:Aa,fragmentShader:`${Pt}
      uniform vec3 uSunPos[3], uSunCol[3];
      varying vec3 P, localN, localV;
      void main(){
        vec3 n=unit(localN), v=unit(localV), r=reflect(-v,n);
        float ndv=clamp(dot(n,v),0.,1.), fres=.58+.42*pow(1.-ndv,2.6);
        // High-contrast liquid-mercury chrome reflection dome (silver sky-arc + dark space horizon band).
        float eq=r.y+.24*r.x-.12*r.z;
        float skyArc=smoothstep(-.08,.48,eq), groundRef=smoothstep(.16,-.62,eq);
        float horizonLine=exp(-sq(11.*(eq+.02)));
        float studioRibbon=exp(-sq(6.5*(r.y-.42*r.x-.34)))*.95+exp(-sq(9.5*(r.x+.58*r.z-.46)))*.58;
        float neb=fbm2(r.xy*2.6+vec2(time*.025,r.z*1.4));
        vec3 chromeTop=mix(vec3(.62,.69,.78),vec3(.76,.88,.98),zeiss);
        vec3 chromeMid=mix(vec3(.07,.09,.13),vec3(.06,.11,.17),zeiss);
        vec3 env=mix(chromeMid,chromeTop*(.55+.52*neb),skyArc);
        env+=mix(vec3(.24,.14,.11),vec3(.12,.22,.34),zeiss)*groundRef*(.45+.55*neb);
        env=mix(env,vec3(.02,.025,.04),exp(-sq(4.8*(eq+.14)))*.78);
        env+=warmPearl()*(.68*horizonLine+.62*studioRibbon);
        // Reflected pinpoint starlight glints skating across the mirror hull.
        vec2 sc=vec2(atan(r.z,r.x)*5.2,asin(clamp(r.y,-1.,1.))*10.4);
        vec2 sf=fract(sc)-.5;
        env+=warmPearl()*smoothstep(.88,1.,hash2(floor(sc)+11.7))*exp(-36.*dot(sf,sf))*1.15;
        // Analytical mirror reflections of all 3 orbiting suns + grazing chromatic wrap around the liquid hull.
        vec3 suns=vec3(0.);
        for(int i=0;i<3;i++){
          vec3 L=unit(uSunPos[i]-P);
          vec3 Lm=unit(vec3(L.x,L.y,abs(L.z)+.28)); // Front-hemisphere optical wrap for foreground reflection readability
          float rd=max(0.,dot(r,L)), rm=max(0.,dot(r,Lm));
          float disk=(smoothstep(.962,.994,rd)+.78*smoothstep(.955,.992,rm))*1.75;
          float sheen=(pow(rd,26.)+.72*pow(rm,18.))*.88+(pow(rd,5.)+.55*pow(rm,5.))*.36;
          float rimBounce=pow(1.-ndv,2.4)*max(0.,dot(n,L)+.48)*.72;
          suns+=uSunCol[i]*(disk+sheen+rimBounce);
        }
        float film=pow(1.-ndv,4.6);
        vec3 irid=mix(vec3(.34,.86,1.),warmGold(),.5+.5*sin(6.*ndv+P.y*2.2+time*.5));
        float noseKiss=smoothstep(.95,1.66,P.y)*(.24+.58*voice);
        vec3 c=env*fres+suns*(.56+.44*fres)+irid*film*.46;
        c+=mix(vec3(.24,.90,1.),warmGold(),.44*(1.-zeiss))*noseKiss*(.42+.58*film);
        gl_FragColor=vec4(c*power,1.);
      }`}))).renderOrder=1;const r=Ke(o,new Q(new N(2.6,2.6),new oe({...Ka,side:it,forceSinglePass:!0,uniforms:a,vertexShader:Aa,fragmentShader:`${Pt}
      varying vec3 P;
      void main(){
        float r=length(P.xy), a=atan(P.y,P.x);
        float rad=.54+.065*voice+.016*sin(time*1.8);
        float ring1=exp(-sq((r-rad)/.024))*(.95+.55*voice);
        float ring2=exp(-sq((r-rad*1.36)/.015))*(.36+.38*voice);
        float ticks=tickAA(a*48./6.283185,.08)*exp(-sq((r-rad*1.18)/.032))*.45;
        float shimmer=.78+.22*sin(a*6.-time*2.2)+.14*cos(a*12.+time*3.1);
        float core=exp(-r*r*7.5)*(.22+.36*voice);
        vec3 cyan=vec3(.24,.90,1.), gld=mix(vec3(1.,.74,.32),vec3(.78,.95,1.),zeiss);
        vec3 col=mix(cyan,gld,.46+.32*sin(a*2.+time*.9))*ring1*shimmer+cyan*(ring2+ticks)+gld*core;
        gl_FragColor=emitGlow(col*(1.-smoothstep(.96,1.28,r)));
      }`})),0,1.72,0);r.rotation.x=ri/2,r.renderOrder=4;const l=[{r:.56,warmCore:[1,.92,.66],warmEdge:[.98,.48,.08],coolCore:[1,.94,.84],coolEdge:[.46,.78,.98],seed:1.3},{r:.44,warmCore:[1,.36,.1],warmEdge:[.64,.04,.03],coolCore:[.58,.74,.96],coolEdge:[.14,.24,.58],seed:4.7},{r:.48,warmCore:[.76,.92,1],warmEdge:[.14,.46,.98],coolCore:[.72,.96,1],coolEdge:[.08,.64,.94],seed:8.1}].map(v=>{const b=Ke(s,new O),x=new J(...v.warmCore),w=new J(...v.warmEdge),y={...a,uCore:{value:x},uEdge:{value:w},uSeed:{value:v.seed},bSize:{value:v.r*6.4},bZShift:{value:-.08}};return Ke(b,new Q(new Ne(v.r,48,36),new oe({uniforms:y,vertexShader:Aa,fragmentShader:`${Pt}
        uniform vec3 uCore, uEdge; uniform float uSeed;
        varying vec3 P, N, V;
        void main(){
          vec3 n=unit(N), v=unit(V), q=unit(P);
          float ndv=clamp(dot(n,v),0.,1.);
          vec2 uvS=vec2(atan(q.z,q.x)*2.4+time*.16,asin(clamp(q.y,-1.,1.))*3.2)+uSeed;
          float g1=fbm2(uvS*2.6+vec2(fbm2(uvS*4.6-time*.24)*1.35));
          float spot=smoothstep(.24,.56,g1);
          vec3 c=mix(uEdge*.92,uCore*1.28,clamp(pow(ndv,.68)*.72+spot*.48-.16,0.,1.));
          c+=uEdge*pow(1.-ndv,2.6)*.72+uCore*pow(ndv,4.)*.35;
          gl_FragColor=vec4(c*power,1.);
        }`}))),Ke(b,new Q(new N(2,2),new oe({...Ka,uniforms:y,vertexShader:Pn,fragmentShader:`${Pt}
        uniform vec3 uCore, uEdge; uniform float uSeed;
        varying vec2 bp;
        void main(){
          float r=length(bp); if(r>=1.) discard;
          float a=atan(bp.y,bp.x);
          float rays=.55+.45*fbm2(vec2(a*2.8+uSeed,r*4.2-time*.35));
          float bloom=exp(-r*3.8)*rays*1.2+exp(-r*10.)*.88;
          vec2 ap=abs(bp);
          float spikes=(exp(-min(ap.x,ap.y)*48.-r*3.4)+.44*exp(-abs(ap.x-ap.y)*38.-r*4.6))*.62;
          vec3 c=mix(uEdge,uCore,exp(-r*3.2))*(bloom+spikes)*(1.-smoothstep(.62,1.,r));
          gl_FragColor=emitGlow(c*(1.+.16*voice));
        }`}))).renderOrder=3,{g:b,spec:v,coreCol:x,edgeCol:w}});[v=>new J(3.65*nt(v),1.62*Ee(v)+.36*nt(v*2),-.45+1.48*Ee(v+.6)),v=>new J(3.22*nt(v),1.88*Ee(v)-.28*Ee(v*2),-.25+1.55*nt(v-.4)),v=>new J(3.85*nt(v),2.08*Ee(v)+.24*Ee(v*3),-1.05+1.42*Ee(v*.9))].forEach((v,b)=>{const x=Array.from({length:120},(y,M)=>v(M/120*Eo)),w=new Wt(new va(x,!0),140,.015,6,!0);Ke(s,new Q(w,new oe({...Ka,uniforms:{...a,uIdx:{value:b}},vertexShader:Aa,fragmentShader:`${Pt}
        uniform float uIdx; uniform vec3 uSunCol[3]; varying vec2 coord;
        void main(){
          float wave=.28+.72*pow(.5+.5*sin(coord.x*12.56637-time*(.55+.18*uIdx)+uIdx*2.1),3.);
          vec3 col=uIdx<.5?uSunCol[0]:(uIdx<1.5?uSunCol[1]:uSunCol[2]);
          gl_FragColor=emitGlow(col*wave*.48);
        }`}))).renderOrder=2});const c=Ds(),h=new Float32Array(900*3);for(let v=0;v<h.length;v+=3)h.set([1.8+c()*3.1,c()*Eo,(c()-.5)*3],v);const m=new Fe().setAttribute("position",new fa(h,3)),u=Ke(s,new _e(m,new oe({...Ka,uniforms:a,vertexShader:`
      uniform float time, zeiss; varying vec3 vCol;
      void main(){
        float r=position.x, a=position.y+time*(.14/max(.6,r*.55)), s=fract(a*93.17);
        vec3 p=vec3(r*cos(a),r*sin(a)*.56+.35*sin(a*2.+s*6.28),position.z*.65-.7);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((1.4+2.5*s*s)*length(modelViewMatrix[0].xyz)*15./max(.1,-mv.z),1.5,6.5);
        vec3 warm=s<.33?vec3(1.,.78,.42):(s<.66?vec3(1.,.36,.18):vec3(.54,.82,1.));
        vCol=mix(warm,vec3(.68,.90,1.),zeiss)*(.25+.65*s);
      }`,fragmentShader:`${Pt}
      varying vec3 vCol;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=emitGlow(vCol*max(0.,exp(-5.5*dot(q,q))-.02)); }`})));u.frustumCulled=!1;const p=new sn,f=new J,g=An(s);return{root:s,update({t:v,mode:b,voiceLevel:x,az:w,el:y,zeissTint:M=0,transparentComposite:C=!1,reducedMotion:T}){const z=b==="hibernation",k=b==="radio",S=T?0:v*(z?.14:b==="wake"?1.25:1),_=T?0:te.clamp(x,0,1),B=te.clamp(M,0,1);a.time.value=S,a.voice.value=_,a.zeiss.value=B,a.power.value=(z?.62:k?1.06:1)+.14*_,a.composite.value=C,s.scale.setScalar(z?.68:k?.88:1),s.rotation.set(y+.08+.025*Ee(S*.18),w-.14+.045*Ee(S*.15),0,"YXZ"),o.position.y=-.06+.065*Ee(S*.55),o.rotation.set(.36+.04*Ee(S*.34),.18+.07*nt(S*.27),-.82+.03*Ee(S*.41),"YXZ"),r.rotation.y=S*.45,p.copy(o.quaternion).invert();const $=.42+S*.24+.24*Ee(S*.19),A=3.62-S*.3+.22*nt(S*.23),H=2.02+S*.18-.25*Ee(S*.17);l[0].g.position.set(3.65*nt($),1.62*Ee($)+.38*nt(S*.31),-.45+1.48*Ee($+.6)),l[1].g.position.set(3.22*nt(A),1.88*Ee(A)-.28*Ee(S*.29),-.25+1.55*nt(A-.4)),l[2].g.position.set(3.85*nt(H),2.08*Ee(H)+.24*Ee(S*.37),-1.05+1.42*Ee(H*.9));for(let q=0;q<3;q++){const L=l[q];L.coreCol.set(te.lerp(L.spec.warmCore[0],L.spec.coolCore[0],B),te.lerp(L.spec.warmCore[1],L.spec.coolCore[1],B),te.lerp(L.spec.warmCore[2],L.spec.coolCore[2],B)),L.edgeCol.set(te.lerp(L.spec.warmEdge[0],L.spec.coolEdge[0],B),te.lerp(L.spec.warmEdge[1],L.spec.coolEdge[1],B),te.lerp(L.spec.warmEdge[2],L.spec.coolEdge[2],B)),t[q].copy(L.coreCol).lerp(L.edgeCol,.38),e[q].copy(f.copy(L.g.position).sub(o.position).applyQuaternion(p))}},dispose:g}}function Nc(){const s=new O,e={time:{value:0},power:{value:1},zeiss:{value:0},voice:{value:0},composite:{value:!1}},t=Ke(s,new O,.24,-.78,-3.35);Ke(t,new Q(new Ne(2.95,96,64),new oe({uniforms:e,vertexShader:Aa,fragmentShader:`${Pt}
      varying vec3 P, N, V;
      void main(){
        vec3 n=unit(N), v=unit(V);
        float ndv=clamp(dot(n,v),0.,1.), limb=1.-ndv;
        float crest=smoothstep(-.25,.96,dot(n.xy,vec2(-.28,.96)));
        float haze=fbm2(P.xy*.95+vec2(time*.032,-time*.016));
        vec3 dark=mix(vec3(.028,.018,.012),vec3(.012,.019,.030),zeiss)+warmGold()*(.045*haze*crest);
        vec3 rayleigh=mix(vec3(.96,.32,.05),vec3(.18,.58,.98),zeiss);
        vec3 fire=warmPearl()*(pow(limb,9.)*(1.65+1.35*crest))+rayleigh*(pow(limb,3.8)*(.82+.95*crest));
        float diamond=exp(-sq(4.4*(n.x+.28))-sq(4.4*(n.y-.96)))*pow(limb,2.6)*2.1;
        gl_FragColor=vec4((dark+fire+warmPearl()*diamond)*power,1.);
      }`}))),Ke(t,new Q(new N(2,2),new oe({...Ka,uniforms:{...e,bSize:{value:6.7},bZShift:{value:-.22}},vertexShader:Pn,fragmentShader:`${Pt}
      varying vec2 bp;
      void main(){
        float r=length(bp); if(r>=1.) discard;
        float edge=r-.432, a=atan(bp.y,bp.x);
        float swirl1=fbm2(vec2(a*2.4+r*4.8-time*.11,r*7.2-time*.06));
        float swirl2=fbm2(vec2(a*4.8-r*6.2+time*.08,r*11.5+swirl1*1.4));
        float ringA=exp(-sq((r-.528)/.068))*(.45+.90*swirl1);
        float ringB=exp(-sq((r-.665)/.095))*(.26+.70*swirl2);
        float crest=.45+.72*smoothstep(-.35,.95,dot(bp/max(1e-4,r),vec2(-.28,.96)));
        float innerRim=exp(-max(0.,edge)*17.)*(1.45+.55*swirl1)*smoothstep(.405,.438,r);
        float shafts=pow(.5+.5*sin(a*9.+swirl1*2.4-time*.14),4.)*exp(-max(0.,edge)*3.8)*.36;
        vec3 bronze=mix(vec3(.96,.46,.11),vec3(.24,.70,1.),zeiss);
        vec3 c=bronze*(ringA*.96+ringB*.58+shafts)*crest+warmPearl()*(innerRim*crest);
        gl_FragColor=emitGlow(c*(1.-smoothstep(.76,1.,r))*(1.+.12*voice));
      }`}))).renderOrder=1;const a=Ke(s,new O,0,.22,.56),i=[],r=Zs([[1.42,-.34],[1.62,-.45],[1.98,-.36],[2.06,-.22],[2.06,.22],[1.98,.36],[1.62,.45],[1.42,.34],[1.42,-.34]],128,!0);i.push(r.index?r.toNonIndexed():r),r.index&&r.dispose();const n=(b,x,w,y,M,C,T)=>{const z=new ne(b,x,w);z.translate(y,M,C),z.rotateZ(T),i.push(z.toNonIndexed()),z.dispose()};for(let b=0;b<4;b++){const x=b/4*Eo;n(.76,.66,.72,0,2.2,0,x);for(const y of[-.26,.26])n(.24,.92,.52,y,2.74,.05,x),n(.14,.62,.32,y*.92,3.24,.09,x);const w=x+ri/4;n(.46,.5,.54,0,2.12,-.02,w),n(.28,.54,.36,0,2.52,.02,w)}const l=Zt(i);if(i.forEach(b=>b.dispose()),!l)throw new Error("Failed to merge brutalist citadel basalt geometry");Ke(a,new Q(l,new oe({uniforms:e,vertexShader:Aa,fragmentShader:`${Pt}
      varying vec3 P, N, V;
      void main(){
        vec3 n=unit(N), v=unit(V);
        float r=length(P.xy), a=atan(P.y,P.x);
        float ndv=clamp(dot(n,v),0.,1.), rim=pow(1.-ndv,2.5);
        float flute=lineAA(fract(r*3.8)-.5,.055)*.38+lineAA(fract(P.z*5.8)-.5,.048)*.28;
        float stone=fbm2(vec2(r*4.2+P.z*3.1,a*6.0));
        float backRim=rim*(.55+.55*smoothstep(-.3,.9,dot(n.xy,vec2(-.22,.97))));
        float key=max(0.,dot(n,unit(vec3(-.52,.72,.45))));
        vec3 rock=mix(vec3(.048,.040,.035),vec3(.040,.052,.068),zeiss)*(.72+.55*stone)*(1.-flute*.44);
        vec3 brassRim=mix(vec3(1.,.54,.15),vec3(.34,.82,1.),zeiss);
        vec3 c=rock*(.64+.85*key)+brassRim*backRim*.92+warmPearl()*pow(rim,4.8)*.58;
        // Microscopic sanctuary slit windows along stepped monolith ledges for colossal architectural scale.
        float slits=tickAA(r*11.,0.06)*tickAA(a*48./6.283185,0.14)*smoothstep(1.52,2.95,r)*step(abs(P.z),.24);
        float slitMask=smoothstep(.42,.66,noise2(floor(vec2(r*11.,a*16.))));
        c+=warmGold()*slits*slitMask*(1.45+.9*voice)*(.5+.5*ndv);
        gl_FragColor=vec4(c*power,1.);
      }`}))).renderOrder=2;const d=new oe({uniforms:e,vertexShader:Aa,fragmentShader:`${Pt}
      varying vec3 P, N, V; varying vec2 coord;
      void main(){
        vec3 n=unit(N), v=unit(V), ref=reflect(-v,n);
        float r=length(P.xy), a=coord.x;
        float brush=.045*sin(r*310.+P.z*190.)/(1.+fwidth(r)*50.);
        float spec=exp(-sq(3.8*(ref.x+.36*ref.y+.24)))+1.25*exp(-sq(11.*(ref.y-.22*ref.x-.40)));
        float fres=sq(1.-clamp(dot(n,v),0.,1.));
        float bevelBand=smoothstep(.022,.042,abs(P.z));
        float ticks=tickAA(a*72.,.026)*bevelBand*.42;
        vec3 alloy=mix(vec3(.82,.52,.20),vec3(.48,.68,.82),zeiss);
        vec3 c=alloy*(.26+.92*spec+brush)+warmPearl()*(.30*fres+.38*spec*fres)+warmGold()*ticks*(.8+.3*voice);
        gl_FragColor=vec4(c*power,1.);
      }`}),c=Ke(a,new Q(Zs([[1.34,-.14],[1.43,-.18],[1.43,.18],[1.34,.14],[1.34,-.14]],160,!0),d)),h=Ke(a,new Q(Zs([[2.5,-.045],[2.64,-.06],[2.66,0],[2.64,.06],[2.5,.045],[2.48,0],[2.5,-.045]],180,!0),d)),m=Ke(a,new Q(Zs([[3.12,-.032],[3.22,-.042],[3.24,0],[3.22,.042],[3.12,.032],[3.1,0],[3.12,-.032]],180,!0),d));c.renderOrder=h.renderOrder=m.renderOrder=2,Ke(a,new Q(new ga(1.22,1.46,160),new oe({...Ka,side:it,forceSinglePass:!0,uniforms:e,vertexShader:Aa,fragmentShader:`${Pt}
      varying vec3 P;
      void main(){
        float r=length(P.xy), a=atan(P.y,P.x);
        float ring=exp(-sq((r-1.34)/.026))*(.55+.55*voice);
        float marks=tickAA(a*72./6.283185,.055)*exp(-sq((r-1.30)/.036))*.42;
        gl_FragColor=emitGlow(warmGold()*ring+warmPearl()*marks);
      }`}))).renderOrder=3;const u=Ds(),p=new Float32Array(2200*3);for(let b=0;b<p.length;b+=3)p.set([(u()-.5)*9.8,(u()-.5)*6.2,u()],b);const f=new Fe().setAttribute("position",new fa(p,3)),g=Ke(s,new _e(f,new oe({...Ka,uniforms:e,vertexShader:`
      uniform float time, voice, zeiss; varying vec3 vCol;
      void main(){
        float s=position.z, speed=.28+.44*s+.16*voice;
        float x=mod(position.x+time*speed+4.9,9.8)-4.9;
        float ribbon=floor(s*4.)*.92-1.38;
        float y=mix(position.y,ribbon+.48*sin(x*.58+s*6.28+time*.24),.42)+.22*cos(x*1.3-time*.2);
        vec3 p=vec3(x,y,-1.1+2.5*fract(s*7.31));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((1.3+2.8*s*s)*length(modelViewMatrix[0].xyz)*14./max(.1,-mv.z),1.4,6.4);
        float rimLit=.38+1.15*exp(-dot(p.xy-vec2(.12,.38),p.xy-vec2(.12,.38))*.16);
        float fade=1.-smoothstep(3.5,4.9,abs(x));
        vec3 amber=mix(vec3(1.,.54,.14),vec3(1.,.88,.54),s);
        vCol=mix(amber,vec3(.56,.88,1.),zeiss)*rimLit*fade*(.30+.70*s);
      }`,fragmentShader:`${Pt}
      varying vec3 vCol;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=emitGlow(vCol*max(0.,exp(-5.6*dot(q,q))-.02)); }`})));g.frustumCulled=!1,g.renderOrder=4;const v=An(s);return{root:s,update({t:b,mode:x,voiceLevel:w,az:y,el:M,zeissTint:C=0,transparentComposite:T=!1,reducedMotion:z}){const k=x==="hibernation",S=x==="radio",_=z?0:b*(k?.14:x==="wake"?1.2:1),B=z?0:te.clamp(w,0,1);e.time.value=_,e.voice.value=B,e.zeiss.value=te.clamp(C,0,1),e.power.value=(k?.62:S?1.06:1)+.12*B,e.composite.value=T,s.scale.setScalar(k?.68:S?.88:1),s.rotation.set(M+.04+.018*Ee(_*.16),y-.08+.035*Ee(_*.13),0,"YXZ"),a.position.y=.22+.055*Ee(_*.36),a.rotation.set(-.22+.024*nt(_*.21),.26+.042*Ee(_*.18),-.06+_*.018,"YXZ"),c.rotation.z=-_*.075,h.rotation.set(1.18+.05*Ee(_*.14),.22,_*.055,"YXZ"),m.rotation.set(-.92+.04*nt(_*.17),-.34,-_*.042,"YXZ")},dispose:v}}const{sin:ca,cos:_n,PI:In}=Math,Hc=2*In,Gc=`
  varying vec3 P,N,V;
  void main(){
    P=position;
    N=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    V=-p.xyz;
    gl_Position=projectionMatrix*p;
  }`,Uc=`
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
  }`;function zn(){const s=new O;let e=1419;const t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,a=new rn(Uint8Array.from({length:256*256*2},()=>t()*256),256,256,nn);a.wrapS=a.wrapT=Do,a.magFilter=Ma,a.minFilter=ln,a.generateMipmaps=a.needsUpdate=!0;const i={grain:{value:a},time:{value:0},cold:{value:0},pulse:{value:0},flash:{value:0},age:{value:5}},o=new Set([a]);function r(d,c=!1,h=Gc){const m=new oe({uniforms:i,vertexShader:h,fragmentShader:Uc+d,transparent:c,premultipliedAlpha:!0,depthWrite:!c});return o.add(m),m}function n(d,c,h,m=0){o.add(c);const u=new Q(c,h);return u.renderOrder=m,d.add(u),u}function l(d){let c,h=-1/0,m=!1;return{root:s,triggerFlare(){m=!0},update(u,p,f,g){(g||c!==void 0&&c>u)&&(h=-1/0),m&&!g&&(h=u),m=!1;const v=Math.min(5,u-h),b=c===void 0||c>u?1:u-c;c=g?void 0:u,i.time.value=g?0:u,i.cold.value=te.clamp(f,0,1),i.pulse.value=g?0:te.damp(i.pulse.value,te.clamp(p,0,1),10,b),i.age.value=v,i.flash.value=(.24+.76*te.smoothstep(v,0,.2))*Math.exp(-1.35*v)*(1-te.smoothstep(v,3,5)),d(i.time.value)},dispose(){o.forEach(u=>u.dispose()),o.clear(),s.removeFromParent().clear()}}}return{root:s,mesh:n,shader:r,rig:l,resources:o,random:t}}function Vc(){const s=new ne(2,2,2,48,96,24),e=s.attributes.position,t=new J,a=new J,i=new J(.98,3.28,.39),o=i.clone().subScalar(.145),r=o.clone().negate();for(let n=0;n<e.count;n++){t.fromBufferAttribute(e,n).multiply(i),a.copy(t).clamp(r,o),t.sub(a).setLength(.145).add(a);const{x:l,y:d,z:c}=t,h=d/i.y;e.setXYZ(n,l*(1-.16*h*h+.072*h)+.21*h*h,d+l*(.21+.12*h),c+.34*h*h-.11*l*l)}return s.computeVertexNormals(),s}const jc=`
  void main(){
    vec3 n=normalize(N), eye=normalize(V);
    float rim=1.-clamp(dot(n,eye),0.,1.);
    vec2 uv=vec2(P.x+.61*P.z-.019*P.y*P.y,P.y);
    vec2 drift=mist(uv*vec2(4.,1.1));
    float seam=uv.x+.041*drift.x+.009*field(uv*12.).x;
    float fibre=mist(vec2(seam*53.,uv.y*3.)).x;
    float glint=field(uv*vec2(99.,29.)).y;
    float face=.76+.36*n.x+.16*n.y;
    float vein=smoothstep(.22,.38,fibre+.28*drift.y);
    float rake=bell((seam-.25+.053*P.y)*2.)+.5*bell((seam+.67)*6.);
    vec3 c=vec3(.018,.021,.028)+vec3(.16,.17,.19)*face*(.38+drift.x+fibre+.25*glint)*(.22+rake);
    vec3 edge=mix(gold(),ivory(),.23+.18*n.y);
    c+=edge*(.08+.21*vein+.055*drift.x)*sq(rim)*(.8+.24*P.y);
    c+=edge*(.21+.74*sq(rim)+.36*drift.y)*sq(sq(rim));
    c+=gold()*(.075+.13*pulse+.3*flash)*vein*(.16+rake);
    float lip=abs(P.x-.0195*P.y*P.y)/(.98-.014*P.y*P.y+.021*P.y);
    c+=edge*pow(smoothstep(.86,1.,lip),2.)*(.12+.075*glint+.024*P.y);
    c+=ivory()*.37*smoothstep(.47,.95,n.y);
    gl_FragColor=vec4(c,1.);
  }`,Yc=`
  void main(){
    float r=length(P.xy), a=atan(P.y,P.x)+time*.047;
    vec2 dir=vec2(cos(a),sin(a));
    // Integer Fourier modes close the stroke. Sample the turbulence on a circle
    // so the angular branch cut never runs through the ink.
    float swell=.48*sin(3.*a+.4)+.32*sin(7.*a-.8)+.20*cos(13.*a+time*.26);
    float nib=.5+.5*sin(5.*a+.7*sin(9.*a)+.15*time);
    float stroke=r-2.85-.15*swell-.056*cos(4.*a-time*.38)-.08*pulse-.18*flash;
    vec2 p=dir*(7.+stroke*4.);
    vec2 warp=mist(p+vec2(.12,-.09)*time);
    vec2 curl=mist(p*2.7+3.4*warp-.16*time);
    vec2 vapour=mist(6.6*p+3.1*curl+4.*warp);
    float d=stroke+.37*warp.x+.13*curl.y+.061*vapour.x;
    float width=.065+.31*sq(nib)+.09*(1.+swell);
    float load=smoothstep(-.36,.41,.42+swell+.64*warp.y);
    float strand=abs(d+.14*sin(6.*a+3.*warp.x)+.07*curl.x);
    float wash=bell(d/(width+.09))*(.73+warp.y+.51*curl.x);
    float soot=(1.-smoothstep(.24,.91,abs(d)/width+.32*vapour.y))*load;
    float lace=bell((strand-.24*width)*36.)+.47*bell((d-width)*56.);
    float smoke=bell((d+.19*curl.x)*2.3)*sq(.67+curl.x+.62*vapour.y);
    float lit=.56+.44*cos(a*3.+1.4*warp.y-time*.18);
    float echo=bell((stroke+.26+.047*warp.y)*48.)*(.25+.75*lit);
    float u=1.+.62*pulse+1.35*flash;
    vec3 c=gold()*(.37*smoke+.32*wash+.19*bell(stroke*2.))*u;
    c+=ivory()*(.64*lace*load+.49*echo+.52*smoke*lit)*u;
    c*=1.-.91*soot;
    c+=ivory()*bell((d+.59*width)*44.)*(.31+lit)*load*u;
    float fade=smoothstep(1.42,1.89,r)*(1.-smoothstep(3.77,4.27,r));
    gl_FragColor=light(c,.87*soot+.18*wash)*fade;
  }`,Xc=`
  void main(){
    float r=length(P.xy), a=atan(P.y,P.x);
    float span=abs(sin(a+.42));
    float arm=line(r-3.77,.006)+.4*line(r-3.94,.004);
    float tick=line(sin(72.*a),.12)*line(r-3.83,.028);
    float post=line(sin(12.*a),.022)*line(r-3.85,.092);
    float gate=1.-smoothstep(.57,.61,span);
    vec3 c=gold()*(.57*arm+.56*tick)+ivory()*.85*post;
    gl_FragColor=light(c*gate,0.);
  }`;function Kc(){const{root:s,mesh:e,shader:t,rig:a,resources:i,random:o}=zn(),r=e(s,Vc(),t(jc)),n=new O;s.add(n),e(n,new ga(1.4,4.3,192),t(Yc,!0),2);const l=e(s,new ga(3.65,4.05,256),t(Xc,!0),3),d=e(s,new $t(4.8,128),t(`
    void main(){
      float r=length(P.xy);
      vec2 haze=mist(P.xy*.83+time*.036);
      float e=bell((r-2.85)*1.1)*(.18+.21*haze.x+.09*pulse+.24*flash);
      vec3 c=mix(gold(),ivory(),.45)*e+gold()*.085*bell(P.x*.66);
      gl_FragColor=light(c,0.)*(1.-smoothstep(3.6,4.75,r));
    }`,!0),1);d.position.z=-1.6;const c=new Fe,h=new Float32Array(1500*3);for(let u=0;u<h.length;u+=3){const p=o()-.5;h.set([Hc*o(),2.85+p*(u%4?1.4:3.6),o()],u)}c.setAttribute("position",new fa(h,3)),i.add(c);const m=new _e(c,t(`
    varying float seed;
    void main(){
      float d=length(gl_PointCoord-.5)*2.;
      float soot=step(.92,seed);
      vec3 c=mix(gold(),ivory(),seed)*(.45+.55*seed)*(1.+pulse+flash);
      c*=mix(bell(d*2.4),.85*bell((d-.7)*7.),soot);
      gl_FragColor=light(c,soot)*(1.-smoothstep(.65,1.,d));
    }`,!0,`
    uniform float time, pulse, flash;
    varying float seed;
    void main(){
      seed=position.z;
      float a=position.x-time*(.039+.017*seed);
      float r=position.y+.13*sin(6.*a+time*.34)+.18*flash+.08*pulse;
      vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),.33*sin(a*7.+seed*62.+time*.31),1.);
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp((27.+98.*pow(seed,18.))/-v.z,1.5,10.);
    }`));return m.renderOrder=4,m.frustumCulled=!1,n.add(m),a(u=>{r.rotation.set(.105+.034*ca(u*.23),-.46+.12*ca(u*.17),-.09,"YXZ"),r.position.y=.07*ca(u*.46),n.rotation.set(-.69+.08*ca(u*.12),.24*_n(u*.16),.12,"YXZ"),l.rotation.set(-.22,-.15,.16+u*.026)})}const Zc=`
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
  }`,Qc=`
  void main(){
    vec3 n=normalize(N), eye=normalize(V), ref=reflect(-eye,n);
    float brush=.066*sin(P.y*246.)/(1.+60.*fwidth(P.y));
    float key=bell(3.1*(ref.x+.54*ref.y+.26));
    float strip=bell(11.*(ref.y-.28*ref.x-.36));
    float rim=sq(1.-clamp(dot(n,eye),0.,1.));
    vec3 brass=mix(vec3(.94,.61,.23),vec3(.71,.61,.43),cold);
    vec3 c=brass*(.16+.75*key+brush+.47*rim)+ivory()*(1.17*strip+.36*rim);
    gl_FragColor=vec4(c,1.);
  }`;function Jc(s,{mesh:e,shader:t}){const a=new O;s.add(a);const i=t(Qc),o=[[0,.13],[.12,.14],[.145,.17],[.13,.205],[.055,.23],[.043,.31],[.075,.33],[.069,.36],[.024,.374],[.009,.61],[0,.625]];for(const r of[-1,1]){const n=new Ze(o.map(([l,d])=>new De(l,d)),40);e(a,n,i).rotation.z=r>0?0:In}return e(a,new Ie(.298,.015,8,96),i).rotation.y=.54,e(a,new Ie(.244,.011,8,96),i).rotation.x=1.18,e(a,new Qe(.2),t(`
    void main(){
      vec3 n=normalize(N), eye=normalize(V);
      vec3 ray=refract(-eye,n,.67);
      float edge=1.-abs(dot(n,eye));
      float glint=bell((ray.y+.36*ray.x+.21)*12.);
      float spark=bell(length(P.xy+.21*ray.xy)*15.);
      vec3 c=mix(vec3(.08,.38,.55),ivory(),glint)*(.5+edge);
      c+=ivory()*spark*(1.6+pulse+flash);
      gl_FragColor=light(c,.47+.51*edge);
    }`,!0),3).scale.y=1.39,e(a,new $t(.81,64),t(`
    void main(){
      float r=length(P.xy);
      float e=.45*exp(-r*6.)+.34*exp(-min(abs(P.x),abs(P.y))*71.-r*4.);
      gl_FragColor=light(ivory()*e*(1.+pulse+flash*3.),0.)*(1.-smoothstep(.5,.8,r));
    }`,!0),4).position.z=.16,a}function e0(){const s=zn(),{root:e,mesh:t,shader:a,rig:i}=s,o=new O;e.add(o),t(o,new $t(5.1,192),a(Zc,!0),1);const r=Jc(o,s);return i(n=>{o.rotation.z=.218+.027*ca(n*.14);const l=1.02-n*.087;r.position.set(3.72*_n(l),-1.35*ca(l),3.46*ca(l)),r.rotation.set(.24,.38*ca(.53*n),-.54+n*.14),r.renderOrder=ca(l)<0?-1:2})}const oo={point_bloom:{shot:"none",zoom:1.05,yaw:-.58,pitch:-.24,spread:0,open:0,bloom:.95},exploded_hull:{shot:"hull",zoom:1.24,yaw:1.08,pitch:-.14,spread:1.18,open:0,bloom:1},clock_dial:{shot:"clock",zoom:.88,yaw:.24,pitch:-.12,spread:0,open:0,bloom:1},sol_centauri:{shot:"home",zoom:1.04,yaw:0,pitch:0,spread:0,open:0,bloom:1},survey_net:{shot:"net",zoom:.98,yaw:0,pitch:0,spread:0,open:0,bloom:1},pair_link:{shot:"pair",zoom:1.14,yaw:0,pitch:0,spread:0,open:0,bloom:1},aperture_open:{shot:"aperture",zoom:1.32,yaw:0,pitch:0,spread:.28,open:.85,bloom:1}};class t0{constructor(e,t){this.getAudioEnergy=t,this.container=e,this.renderer=new cn({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=zl,this.renderer.toneMapping=dn,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.add(new hn(16772825,5659768,.92)),this.keyLight=new ys(16772041,4.4),this.keyLight.position.set(4,6,4.5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.scene.add(this.keyLight);const a=new ys(16760954,6.4);a.position.set(-5,1.2,-4),this.scene.add(a);const i=new ys(16751690,2.6);i.position.set(3,-2.2,-4),this.scene.add(i),this.backdrop=kc(),this.firstSignal=Sc(),this.bronzeProbe=Mc(),this.orrery=Cc(),this.astrolabe=bc(),this.monolith=zc(),this.nebulaEye=$c(),this.trisolDroplet=Bc(),this.duneCitadel=Nc(),this.acousticMonolith=Kc(),this.gargantuaTidal=e0(),this.diagrams=Tc(),this.scene.add(this.backdrop.mesh,this.firstSignal.root,this.bronzeProbe.root,this.orrery.root,this.astrolabe.root,this.monolith.root,this.nebulaEye.root,this.trisolDroplet.root,this.duneCitadel.root,this.acousticMonolith.root,this.gargantuaTidal.root,this.diagrams.root),this.scene.traverse(o=>{o instanceof Q&&o.castShadow&&!o.customDepthMaterial&&(o.customDepthMaterial=this.shadowDepth)}),this.bindEvents(),this.resize()}container;renderer;scene=new ei;camera=new Lo(34,16/9,.2,120);keyLight;shadowDepth=new Rl({depthPacking:Fl});lastW=0;lastH=0;lastDpr=0;backdrop;firstSignal;bronzeProbe;orrery;astrolabe;monolith;nebulaEye;trisolDroplet;duneCitadel;acousticMonolith;gargantuaTidal;diagrams;config={subject:"first_signal",mode:"title",transparentBg:!1,phase:"point_bloom",frameAlignment:"right",zeissTint:0,relayMintTint:0};voicePulseEnabled=!0;phaseStartedAt=0;bloomFromPoint=!1;flareAge=-1;spectralMode="default";dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;curSpread=0;curOpen=0;curYaw=-.58;curPitch=-.24;rafId=0;lastMs=0;worldTime=0;timeScale=1;liveAudio=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};configure(e,t=!1){const a=e.phase!==this.config.phase||e.subject!==this.config.subject;this.config={...e},(a||t)&&(this.phaseStartedAt=this.worldTime,this.bloomFromPoint=t),this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!e.transparentBg,this.renderer.setClearColor(0,e.transparentBg?0:1)}replayColdStartBloom(){this.phaseStartedAt=this.worldTime,this.bloomFromPoint=!0}triggerRelativisticFlare(){this.flareAge=0,this.config.subject==="acoustic_monolith"&&this.acousticMonolith.triggerFlare?.(),this.config.subject==="gargantua_tidal"&&this.gargantuaTidal.triggerFlare?.()}setSpectralMode(e){this.spectralMode=e}setTimeScale(e){this.timeScale=Number.isNaN(e)?1:te.clamp(e,0,3)}getTimeScale(){return this.timeScale}setOrbit(e,t){this.turn=e,this.tilt=t}setVoicePulseEnabled(e){this.voicePulseEnabled=e}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const e=this.worldTime,t=Math.max(0,Math.sin(e*1.15)*.65+.35),a=.5+.5*Math.sin(e*9.4+Math.sin(e*3.1)*1.4);return t*a*.78}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onPointerUpBound()))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),i=Math.min(window.devicePixelRatio||1,2);t===this.lastW&&a===this.lastH&&i===this.lastDpr||(this.lastW=t,this.lastH=a,this.lastDpr=i,this.renderer.setDrawingBufferSize(t,a,i),this.camera.aspect=t/a,this.camera.updateProjectionMatrix())}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active||(this.mouseX=e.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=e.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const t=e.clientX-this.dragLastX,a=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.turn+=t*.0075,this.tilt+=a*.0075}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e;const a=t*this.timeScale;this.worldTime+=a;const i=1-Math.exp(-5*t);this.az+=(this.turn+this.mouseX*.16-this.az)*i,this.el+=(this.tilt+this.mouseY*.12-this.el)*i;const{subject:o,mode:r,phase:n="point_bloom",frameAlignment:l="right",zeissTint:d=0,relayMintTint:c=0,transparentBg:h=!1}=this.config,m=r==="wake"?oo[n]??oo.point_bloom:oo.point_bloom,u=Math.max(0,this.worldTime-this.phaseStartedAt);if(this.getAudioEnergy&&a>0){const C=this.getAudioEnergy();if(!this.active||this.disposed)return;const T=Number.isFinite(C)?te.clamp(C,0,1):0;this.liveAudio+=(T-this.liveAudio)*(1-Math.exp(-10*t))}const p=Math.min(1,this.getSimulatedVoiceLevel()+this.liveAudio*.55),f=1-Math.exp(-5*a),g=r==="hibernation"?.72:r==="radio"?.94:r==="wake"?m.zoom:o==="first_signal"?1.04:.98;this.curZoom+=(g-this.curZoom)*f,this.curSpread+=((r==="wake"?m.spread:0)-this.curSpread)*f,this.curOpen+=((r==="wake"?m.open:0)-this.curOpen)*f,this.curYaw+=((r==="wake"?m.yaw:-.58)-this.curYaw)*f,this.curPitch+=((r==="wake"?m.pitch:-.24)-this.curPitch)*f,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const v=l==="left"?.37:l==="right"?o==="celestial_astrolabe"||o==="quantum_monolith"||o==="glass_nebula_eye"?-.46:-.4:0;this.camera.projectionMatrix.elements[8]=v;const b=r==="wake"?m.shot:"none",w=this.diagrams.update({shot:b,t:this.worldTime,age:u,az:this.az,el:this.el,voiceLevel:p,zeissTint:d}).hidesPrimarySubject;this.firstSignal.root.visible=o==="first_signal",this.bronzeProbe.root.visible=o==="bronze_probe"&&!w,this.orrery.root.visible=o==="orrery",this.astrolabe.root.visible=o==="celestial_astrolabe"&&!w,this.monolith.root.visible=o==="quantum_monolith"&&!w,this.nebulaEye.root.visible=o==="glass_nebula_eye"&&!w,this.trisolDroplet.root.visible=o==="trisol_droplet"&&!w,this.duneCitadel.root.visible=o==="dune_citadel"&&!w,this.acousticMonolith.root.visible=o==="acoustic_monolith"&&!w,this.gargantuaTidal.root.visible=o==="gargantua_tidal"&&!w;let y=1,M=0;if(this.flareAge>=0){this.flareAge+=a;const C=4.2;this.flareAge>=C?this.flareAge=-1:M=this.flareAge/C}if(o==="first_signal"){const C=this.bloomFromPoint?Math.min(1,u<1.1?.01:(u-1.1)/4.2):1;y=this.firstSignal.update({t:this.worldTime,mode:r,bloomProgress:C,voiceLevel:p,az:this.az,el:this.el,hiddenByMap:w,reducedMotion:!1,zeissTint:d,relayMintTint:c,transparentComposite:h,flareProgress:M,spectralMode:this.spectralMode}).skyExposure}else o==="bronze_probe"?this.bronzeProbe.update({t:this.worldTime,mode:r,voiceLevel:p,az:this.az,el:this.el,yawOffset:this.curYaw,pitchOffset:this.curPitch,spread:this.curSpread,openAmount:this.curOpen,reducedMotion:!1}):o==="celestial_astrolabe"?this.astrolabe.update({t:this.worldTime,mode:r,voiceLevel:p,az:this.az,el:this.el,zeissTint:d,transparentComposite:h,reducedMotion:!1}):o==="quantum_monolith"?this.monolith.update({t:this.worldTime,mode:r,voiceLevel:p,az:this.az,el:this.el,zeissTint:d,transparentComposite:h,reducedMotion:!1}):o==="glass_nebula_eye"?this.nebulaEye.update({t:this.worldTime,mode:r,voiceLevel:p,az:this.az,el:this.el,zeissTint:d,transparentComposite:h,reducedMotion:!1}):o==="trisol_droplet"?this.trisolDroplet.update({t:this.worldTime,mode:r,voiceLevel:p,az:this.az,el:this.el,zeissTint:d,transparentComposite:h,reducedMotion:!1}):o==="dune_citadel"?this.duneCitadel.update({t:this.worldTime,mode:r,voiceLevel:p,az:this.az,el:this.el,zeissTint:d,transparentComposite:h,reducedMotion:!1}):o==="acoustic_monolith"?(this.acousticMonolith.root.rotation.set(this.el*.25,this.az*.45,0),this.acousticMonolith.update(this.worldTime,p,d,!1)):o==="gargantua_tidal"?(this.gargantuaTidal.root.rotation.set(this.el*.22,this.az*.42,0),this.gargantuaTidal.update(this.worldTime,p,d,!1)):this.orrery.update({t:this.worldTime,mode:r,voiceLevel:p,az:this.az,el:this.el,expand:this.curSpread,hiddenByMap:w,reducedMotion:!1});this.backdrop.mesh.visible&&this.backdrop.update({t:this.worldTime,cold:o==="orrery"?1:d*.72,exposure:r==="hibernation"?.42:y,warmthBoost:o==="bronze_probe"?.25:0}),this.renderer.render(this.scene,this.camera)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.keyLight.dispose(),this.shadowDepth.dispose(),this.backdrop.dispose(),this.firstSignal.dispose(),this.bronzeProbe.dispose(),this.orrery.dispose(),this.astrolabe.dispose(),this.monolith.dispose(),this.nebulaEye.dispose(),this.trisolDroplet.dispose(),this.duneCitadel.dispose(),this.acousticMonolith.dispose(),this.gargantuaTidal.dispose(),this.diagrams.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}}function Sr(){return`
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
  `}class Hi extends Q{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Lo;const a=this,i=t.color!==void 0?new D(t.color):new D(8355711),o=t.textureWidth||512,r=t.textureHeight||512,n=t.clipBias||0,l=t.shader||Hi.ReflectorShader,d=t.multisample!==void 0?t.multisample:4,c=new pn,h=new J,m=new J,u=new J,p=new be,f=new J(0,0,-1),g=new hr,v=new J,b=new J,x=new hr,w=new be,y=this.camera,M=new ki(o,r,{samples:d,type:yo}),C=new oe({name:l.name!==void 0?l.name:"unspecified",uniforms:Dl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=M.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=w,this.material=C,this.onBeforeRender=function(T,z,k){if(m.setFromMatrixPosition(a.matrixWorld),u.setFromMatrixPosition(k.matrixWorld),p.extractRotation(a.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),v.subVectors(m,u),v.dot(h)>0)return;v.reflect(h).negate(),v.add(m),p.extractRotation(k.matrixWorld),f.set(0,0,-1),f.applyMatrix4(p),f.add(u),b.subVectors(m,f),b.reflect(h).negate(),b.add(m),y.position.copy(v),y.up.set(0,1,0),y.up.applyMatrix4(p),y.up.reflect(h),y.lookAt(b),y.far=k.far,y.updateMatrixWorld(),y.projectionMatrix.copy(k.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(y.projectionMatrix),w.multiply(y.matrixWorldInverse),w.multiply(a.matrixWorld),c.setFromNormalAndCoplanarPoint(h,m),c.applyMatrix4(y.matrixWorldInverse),g.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const S=y.projectionMatrix;x.x=(Math.sign(g.x)+S.elements[8])/S.elements[0],x.y=(Math.sign(g.y)+S.elements[9])/S.elements[5],x.z=-1,x.w=(1+S.elements[10])/S.elements[14],g.multiplyScalar(2/g.dot(x)),S.elements[2]=g.x,S.elements[6]=g.y,S.elements[10]=g.z+1-n,S.elements[14]=g.w,a.visible=!1;const _=T.getRenderTarget(),B=T.xr.enabled,$=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(M),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(z,y),T.xr.enabled=B,T.shadowMap.autoUpdate=$,T.setRenderTarget(_);const A=k.viewport;A!==void 0&&T.state.viewport(A),a.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),a.material.dispose()}}}Hi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const{sin:Me,cos:je,PI:xe}=Math,At=2*xe,Gt=[-1,1],pa=J,na=D;function a0(s,e){const t=s==="prism_labyrinth",a=s==="observatory_garden";if(!t&&!a&&s!=="hourglass_vault")return;const i=t?{color:4532827,density:.016,background:591393,sunColor:16770758,sunIntensity:2.48,sunPosition:[-8,11,-6],hemiSky:11909119,hemiGround:6694744,hemiIntensity:1.13,waterTint:new na(6706828),waterGlow:new na(1510965)}:a?{color:1393234,density:.018,background:465205,sunColor:16770733,sunIntensity:2.65,sunPosition:[-7,12,-9],hemiSky:11130878,hemiGround:1597524,hemiIntensity:1.26,waterTint:new na(4294792),waterGlow:new na(337456)}:{color:3746103,density:.015,background:592153,sunColor:16764552,sunIntensity:3.22,sunPosition:[5,16,-7],hemiSky:11517161,hemiGround:5646626,hemiIntensity:.96,waterTint:new na(6837610),waterGlow:new na(1510946)};return{garden:a,prism:t,fog:i,sky:`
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
    `:a?`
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
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`}}function Rn(s){const e=s.walkBounds.kind==="hub";return Gt.flatMap(t=>(e?[-14,14]:[-2,18,38]).map(a=>new pa(t*(a===18?18:14),0,a)))}function Fn(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(let a=0;a<4;a++)for(const i of Gt)for(const o of[11,16,21,26])e.push(new pa(i*4.8,0,o).applyAxisAngle(new pa(0,1,0),a*xe/2));else for(const a of Gt)for(let i=-4;i<47;i+=4.5)s.stairs&&Math.abs(i-16)<6||e.push(new pa(t.curveFn(i)+a*(s.stairs&&i<12?5.8:4.7),0,i));return e}function Dn(s,e=[]){const t=e.length>0,a=[],i=[],o=s.walkBounds.kind==="hub";for(let d=0;d<(t?12400:5700);d++)t?e[d%e.length].toArray(a,d*3):a.push((s.rand()-.5)*53,s.rand()*12,(s.rand()-.5)*60+(o?0:21)),i.push(s.rand(),s.rand());const r=new Fe;r.setAttribute("position",new ze(a,3)),r.setAttribute("uv",new ze(i,2));const n=s.shader(`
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
    gl_PointSize=clamp(${t?"98.":"72."}*(.58+v.y)/max(depth,.1),2.,${t?"5.":"10."});`,"add","varying float fade;"),l=new _e(r,n);l.frustumCulled=!1,s.root.add(l)}function s0(s){const{world:e,group:t,put:a,ball:i,ring:o,brass:r,basalt:n,gold:l,rand:d,shader:c}=s,h=s.walkBounds.kind==="hub"?0:21,m=t(e,0,0,h),u=c(`
    vec3 surface=(p-vec3(0.,0.,${h}.))*vec3(1.,1.515,1.);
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
    gl_FragColor=vec4(c*(.42+n(ray.xz*9.))+vec3(.64,.89,1.)*(rim+glint),.083+.26*rim+.42*glint);`,"","alpha");u.forceSinglePass=!0;const p=c(`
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
    p.xz+=v.y*v.y*vec2(.64*sin(wind+p.y*.33),.33*cos(.76*wind+p.y*.41));`,"alpha");p.forceSinglePass=!0;const f=At/16,g=26,v=32,b=1.38,x=new Ne(v,256,24,0,At,xe/2-b,b);a(m,u,x).scale.y=g/v;for(let w=0;w<16;w++){const y=t(m,0,0,0,(w+.5)*f);for(const[C,T,z]of[[n,v,.23],[r,31.61,.083],[r,32.31,.064]])o(y,C,T,z,0,0,0,b).scale.y=g/v;const M=(C,T,z=v)=>new pa(z*je(T)*je(C*f),g*Me(T),-z*je(T)*Me(C*f));o(t(y,0,0,0,f/2),r,31.94,.085,0,0,0,b).scale.y=g/v;for(const C of Gt){const T=Array.from({length:25},(k,S)=>M(.5+.25*C+.246*je(S*xe/24),.176+.155*Me(S*xe/24),31.91));a(y,r,new Wt(new va(T),28,.077,6));const z=t(y,0,0,0,f*(.5+.25*C));o(z,r,.69,.059,29.52,9.25).rotation.set(0,xe/2,.45,"ZXY"),i(z,l,.104,29.52,9.25,0)}for(let C=0;C<8;C++)i(y,r,.36,v*je(C*b/8),g*Me(C*b/8),0).scale.y=1.38;for(let C=0;C<16;C++){const T=.43+d()*.78,z=v*je(T),k=g*Me(T),S=(k-3.8)*(.56+.44*d()),_=d()*At,B=.33+.24*d(),$=new N(1,1,1,22),{position:A,uv:H}=$.attributes;for(let q=0;q<A.count;q++){const L=1-H.getY(q),R=(H.getX(q)-.5)*2*B;A.setXYZ(q,z+L*.44*Me(_+7*L)+R*je(_+L*2),k-S*L,L*2.35*je(_+L*3)+R*Me(_+L*2)),H.setY(q,L)}a(y,p,$)}}for(let w=1;w<=8;w++){const y=b*w/8,M=v*je(y),C=g*Me(y);o(m,r,M,w%4?.062:.19,0,C).rotation.x=xe/2,w%4===0&&(o(m,l,M,.028,0,C-.23).rotation.x=xe/2)}i0(s),o0(s),Dn(s)}function Bo(s,e,t){const{put:a,ring:i,brass:o,gold:r}=s;a(e,o,new ga(.914*t,t,96)),i(e,o,t,.018*t),i(e,r,.916*t,.004*t);for(let n=0;n<120;n++){const l=n*At/120,d=n%10===0,c=(d?.957:.975)*t;if(d)a(e,r,new ne(.013*t,.067*t,.01*t),je(l)*c,Me(l)*c,0).rotation.z=l-xe/2;else for(const h of Gt)a(e,s.basalt,new N(.006*t,.031*t),je(l)*c,Me(l)*c,h*.0018*t).rotation.z=l-xe/2}}function i0(s){const{repeat:e,ball:t,ring:a,put:i,brass:o,gold:r,spin:n,stone:l,world:d}=s,c=Rn(s);for(const{x:h,z:m}of c)n(d,l,h,-.4,m,[[2.6,0],[2.5,.87],[1.9,1.1],[1.34,1.35],[.69,2.1],[1.1,2.5]]),a(d,o,1.11,.12,h,2.05,m).rotation.x=xe/2,t(d,r,.53,h,8,m),a(d,o,6.08,.14,h,8,m).rotation.z=xe/2;for(const h of Gt){const m=new O,u=h<0?5.42:4.29;Bo(s,m,u),a(m,o,u,.078).rotation.x=xe/2,a(m,o,u,.052).rotation.y=xe/2,i(m,o,new ce(.055,.055,2*u,8)),t(m,o,.39,u,0,0),a(m,r,.43,.029,u,0,0),e(s,m,c.length,(p,f,g)=>{p.position.copy(c[f]).y=8,p.rotation.set(.73*h,f*2.39+g*.083*h,.52+Me(g*.084+f)*.37,"YXZ")})}}function o0(s){const{repeat:e,group:t,ball:a,ring:i,put:o,spin:r,brass:n,gold:l,stone:d}=s,c=Fn(s),h=new O;r(h,d,0,-.32,0,[[.54,0],[.54,.48],[.35,.55],[.23,.7],[.19,.95],[.34,1.05],[.51,1.32],[.48,1.44],[.56,1.51],[.5,1.56],[0,1.56]],16);for(const[g,v]of[[.23,.36],[.66,.25],[1.16,.54]])i(h,n,v,.039,0,g).rotation.x=xe/2;const m=s.shader(`
    float x=abs(v.x*2.-1.), u=fract(v.y), ivy=step(1.,v.y);
    float blade=fract(u*mix(11.,5.,ivy)-x*.39+ivy*step(.5,v.x)*.5);
    float edge=sin(blade*3.14159)*sin(u*3.14159);
    if(x>max(.04,edge))discard;
    vec3 green=mix(vec3(.05,.29,.44),vec3(.018,.28,.092),H);
    vec3 light=mix(vec3(.22,.74,1.),vec3(.59,.98,.17),H);
    gl_FragColor=vec4(green*(.19+.78*u)+light*(.27*edge*x+.19*exp(-x*39.)+ivy*(.063+.49*x*x+.12*blade)),1.);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","solid");for(let g=0;g<23;g++){const v=g>=18,b=g%3,x=2.4*g,w=new N(1,1,2,12),{position:y,uv:M}=w.attributes;for(let C=0;C<y.count;C++){const T=M.getY(C),z=M.getX(C)-.5,k=v?.49+.19*Me(xe*T):.08+(.98-.23*b)*T;y.setXYZ(C,.52*z+(v?.12*Me(T*7):0),1.25+(v?-T*(.87+.16*je(x)):.46*Me(xe*T)+(.31*b-.12)*T)-.12*Math.abs(z),k),v&&M.setY(C,T+1)}o(h,m,w).rotation.y=x}e(s,h,c.length,(g,v)=>{g.position.copy(c[v]),g.rotation.y=2.4*v});const u=new O,p=s.shader(`
    float tip=pow(v.y,3.);
    vec3 pearl=mix(vec3(.34,.79,1.),vec3(1.,.67,.24),H);
    gl_FragColor=vec4(pearl*(.62+1.68*tip),.39+.38*tip);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","alpha");p.forceSinglePass=!0;for(let g=0;g<14;g++){const v=t(u,0,-.11,0,g*At/14),b=r(v,p,0,.19,.19,[[0,-.28],[.12,-.11],[.11,.05],[0,.32]],8);b.scale.z=.31,b.rotation.x=g%2?.54:1.13}a(u,l,.133,0,.074,0),i(u,n,.28,.021).rotation.x=xe/2;const f=s.shader(`
    vec3 c=mix(vec3(.26,.64,1.),vec3(1.,.57,.14),H);
    gl_FragColor=vec4(c,1.3*exp(-length(v-.5)*11.));`,"p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*position;");o(u,f,new N(3.2,3.2)),e(s,u,c.length,(g,v,b)=>{g.position.copy(c[v]),g.position.z+=1.75,g.position.x+=.68*Me(v*7),g.position.y=.38+.1*Me(b*.71+v*2.39),g.rotation.y=.17*b+v})}function r0(s){const{repeat:e,put:t,ring:a,ball:i,brass:o,basalt:r,gold:n}=s,l=Rn(s),d=new O,c=new _t;for(let u=0;u<64;u++)for(const[p,f]of[[0,6.52],[.14,7.09],[.56,7.09],[.72,6.52]]){const g=At*(u+p)/64;!u&&p===0?c.moveTo(f,0):c.lineTo(je(g)*f,Me(g)*f)}const h=new Ll;h.absarc(0,0,5.92,0,At,!0),c.holes.push(h),t(d,o,new Ht(c,{depth:.38,bevelSegments:1,bevelSize:.045,bevelThickness:.05,curveSegments:36}),0,0,-.19),a(d,r,5.77,.16),a(d,n,6.08,.027,0,0,.25),a(d,o,4.76,.083),Bo(s,d,2.34);for(let u=0;u<12;u++){const p=s.group(d);p.rotation.z=u*At/12,t(p,o,new ce(.09,.24,5.39,8),0,3.19,0),a(p,o,.71,.054,0,5.07).scale.y=.91,i(p,n,.091,0,5.77,.16)}t(d,r,new ce(.77,.77,1.08,24)).rotation.x=xe/2,a(d,o,.81,.122,0,0,.43),e(s,d,l.length*2,(u,p,f)=>{const g=l[p%l.length],v=Math.sign(g.x),b=p>=l.length;u.position.copy(g),u.position.y=b?-.44:1.28,b&&(u.position.x-=v*4.6,u.position.z+=s.walkBounds.kind==="hub"?3:6.8),u.scale.setScalar(b?.54:1+.105*je(p*2.4)),u.rotation.set(b?-1.31:-.39+.21*Me(p),-v*.52,p+v*f*(b?.103:-.056),"YXZ")});const m=new O;for(const u of Gt)t(m,o,new ce(.048,.1,12,8),u*.19,-6,0);a(m,o,1.37,.17,0,-12),a(m,n,1.12,.036,0,-12),i(m,o,.89,0,-12,0).scale.z=.24,e(s,m,l.length,(u,p,f)=>{u.position.copy(l[p]),u.position.x*=.72,u.position.z-=5.4,u.position.y=15.4,u.rotation.set(0,Math.sign(u.position.x)*-.51,.29*Me(f*.56+p*xe),"YXZ")})}function n0(s){const{repeat:e,put:t,ring:a,oak:i,brass:o,tile:r}=s,n=new O,l=new O,d=new O,c=(m,u,p,f,g,v)=>t(n,i,new ne(f,g,v),m,u,p);c(0,0,0,.86,.11,.82),c(0,.92,-.36,.87,.19,.086);for(const m of Gt)c(.35*m,.18,-.36,.072,1.58,.075),c(.35*m,-.33,.36,.076,.65,.076).rotation.x=-.062,c(.35*m,-.37,0,.039,.045,.73);for(let m=-2;m<=2;m++)c(.118*m,.45,-.36,.049,.79,.052);for(const m of Gt){const u=s.group(l,m*.036,m*.054,0);u.rotation.z=m*.16;for(const p of[[[0,0],[.14,0],[.22,.29],[.2,.31],[.118,.052],[0,.05]],[[0,-.05],[.21,-.05],[.38,.01],[.39,.03],[.22,-.019],[0,-.019]]]){const f=new Ze(p.map(([g,v])=>new De(g,v)),18,m<0?xe:0,xe-.12);t(u,r,f)}a(u,o,.21,.012,0,.303,0,xe-.12).rotation.set(xe/2,0,m<0?xe/2:-xe/2)}a(l,r,.089,.023,.24,.18,0),Bo(s,d,.56),a(d,o,.105,.023,0,.66);for(const m of[-.94,1.24])t(d,o,new xs(.035,.48,6),-.21*Me(m),.21*je(m),0).rotation.z=m;const h=Fn(s);for(const[m,u]of[n,l,d].entries()){const p=h.filter((f,g)=>g%3===m);e(s,u,p.length,(f,g,v)=>{f.position.copy(p[g]),f.position.y=1.6+g*7%5*.81+.28*Me(.47*v+g),f.rotation.set(.58*Me(g*7)+.21*je(.33*v+g),.71*g+.27*Me(v*.17),.68*je(g*2+.24*v)),f.scale.setScalar(m===1?1.56:1)})}}function l0(s){const{ring:e,group:t,wire:a,ball:i,brass:o,basalt:r,gold:n,world:l,rand:d}=s,c=s.walkBounds.kind==="hub",h=c?-36:-13,m=c?15.6:19,u=t(l,0,m,h),p=[];for(const f of Gt){for(let g=0;g<12;g++){const v=g*At/12,b=d()<.31,x=t(u,0,0,0,v);x.rotation.z=b?f*.075:0;const w=b?.31:.517;for(const[y,M,C,T]of[[r,12,9,.48],[o,12,8.52,.19],[n,12.13,8.26,.051],[o,12,9.54,.27],[o,10.96,9,.14]])e(x,y,M,T,0,f*C,0,w).rotation.x=-xe/2;i(x,o,.46,12,f*9,0),g%6!==3&&a(x,o,.102,[12,f*9,0],[10.8,f*6.4,0],[8.5,f*4.2,0],[b?8.2:7,f*(b?3.9:0),0])}for(let g=0;g<4;g++){const v=(g-1.5)*.39;p.push(new pa(f*12*je(v),m-9,h+12*Me(v)))}}Dn(s,p),r0(s),n0(s)}function c0(s){const{repeat:e,put:t,ring:a,world:i,shader:o,brass:r,gold:n,rand:l}=s,d=s.walkBounds.kind==="hub",c=`
    vec3 eye=(cameraPosition-p)/max(.001,length(cameraPosition-p));
    vec3 facet=axis/max(.001,length(axis)), ray=reflect(-eye,facet);
    float incidence=min(1.,abs(dot(facet,eye))), rim=pow(1.-incidence,3.);
    float warmth=smoothstep(.28,.9,H), phase=13.*incidence+ray.y*4.+.72*sin(ray.x*6.+t*.08);
    vec3 metal=mix(vec3(.58,.8,1.),vec3(1.,.61,.24),warmth);
    vec3 film=mix(vec3(.047,.14,.86),vec3(.69,.17,.58),warmth);
    film=mix(film,mix(vec3(.62,.85,1.),vec3(.018,.85,.88),warmth),smoothstep(.0,.93,sin(phase)));
    film=mix(film,metal,smoothstep(.0,.96,-sin(phase)));
    float shine=pow(max(0.,1.-abs(ray.y-.38+.25*ray.x)),14.);`,h="p=(instanceMatrix*vec4(p,1.)).xyz; axis=mat3(instanceMatrix)*normal;",m=o(c+`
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
    gl_FragColor=vec4(mix(haze,c,exp(-.00051*dist*dist)),1.);`,h+"tangent=normalize(instanceMatrix[0].xyz)*normal.z;","solid","varying vec3 axis,tangent;"),u=new O,p=[];s.bevel(u,new Kt({color:1051427,roughness:.21,metalness:.63}),3.9,11,.86,0,0,0,.19);for(const y of Gt)t(u,m,new N(3.56,10.64),0,0,y*.434).rotation.y=y<0?xe:0,t(u,r,new ne(3.84,.104,.88),0,y*5.14,0),t(u,n,new ne(.012,10.34,.075),y*1.953,0,0);for(let y=0;y<3;y++){const M=15+y*10,C=16+y*12;for(let T=0;T<C;T++){const z=At*(T+.5)/C,k=M*Me(z),S=(M+(d?0:15))*je(z)+(d?0:21);if(d?Math.min(Math.abs(k),Math.abs(S))<6.9:Math.abs(k)<(Math.abs(S-16)<9?13:9))continue;const _=.68+.41*y+.38*l();p.push({x:k,z:S,h:_,y:.91+5.5*_+l()*1.34,a:z+xe+.22*Me(T*1.7),row:y})}}e(s,u,p.length,(y,M,C)=>{const{x:T,y:z,z:k,h:S,a:_}=p[M];y.position.set(T,z+.28*Me(.37*C+M),k),y.rotation.y=_,y.scale.y=S});const f=new O,g=o(c+`
    float edge=min(min(v.x,v.y),1.-v.x-v.y);
    vec3 c=film*(.06+.88*rim+shine*1.72)+metal*(.042+1.6*exp(-edge*46.));
    gl_FragColor=vec4(c,.71);`,h,"alpha","varying vec3 axis;");g.forceSinglePass=!0,a(f,r,1.52,.045).rotation.x=xe/2,a(f,n,1.48,.016).rotation.x=xe/2;for(let y=0;y<9;y++){const M=y*xe/4,C=y?1.5:0,T=y?.23:1.04;t(f,g,s.octahedron().scale(T,T*2.39,T),C*je(M),y?-.34:0,C*Me(M))}const v=p.filter(y=>!y.row),b=p.filter(y=>y.row===2);e(s,f,v.length,(y,M,C)=>{const{x:T,z}=v[M];y.position.set(T*.66,9.8+1.41*Me(M*4.2)+.32*Me(C*.4+M),d?z*.66:z),y.rotation.y=.19*C+M});const x=o(`
    float d=abs(v.x-.5);
    vec3 c=mix(vec3(.28,.57,1.),vec3(1.,.52,.14),smoothstep(.28,.9,H));
    c=mix(c,vec3(.3,.72,1.),smoothstep(.49,.57,v.x));
    gl_FragColor=vec4(c,(exp(-d*56.)+.18*exp(-d*8.))*sin(v.y*3.14159)*.72);`);x.forceSinglePass=!0,v.forEach(({x:y,z:M},C)=>{const T=b[(Math.floor(C*b.length/v.length)+Math.round(b.length*.31))%b.length],z=new pa(y,7.8,M),k=new pa(T.x,T.y+T.h*5,T.z).sub(z),S=t(i,x,new N(1.7,k.length()));S.position.copy(z).addScaledVector(k,.5),S.quaternion.setFromUnitVectors(new pa(0,1,0),k.normalize())});const w=new ys;return w.position.set(6,4,8),s.root.add(w),y=>w.color.setHex(4550143).lerp(new na(16751037),y)}function d0(s,e,t=!1){e.ring=(r,n,l,d,c=0,h=0,m=0,u=At)=>{const p=Math.max(6,Math.ceil((l>10?96:l>3?60:l>1?36:20)*u/At));return e.put(r,n,new Ie(l,d,5,p,u),c,h,m)},e.ball=(r,n,l,d,c,h)=>e.put(r,n,new Ne(l,l>.4?14:8,l>.4?9:5),d,c,h);const a=t?c0(e):void 0;s?s0(e):t||l0(e);const o=[[e.brass.color,11388126,16760163],[e.brass.emissive,1450556,5515526],[e.stone.color,4543858,s?6586496:t?4470887:5718856],[e.basalt.color,2500928,s?1518386:t?1445675:2235176],[e.oak.color,8225434,12745280],[e.gold.color,9096191,16757598]].map(([r,n,l])=>({target:r,frost:new na(n),amber:new na(l)}));return r=>{const n=t?te.smoothstep(r,.28,.9):r;a?.(n);for(const{target:l,frost:d,amber:c}of o)l.lerpColors(d,c,n);e.gold.color.multiplyScalar(2.6)}}const{sin:Ss,cos:Ta,PI:Xe}=Math,Mr=2*Xe,ti=J,h0=1417,zi="vec3 ink=mix(vec3(.41,.72,1.),vec3(1.,.43,.088),smoothstep(.28,.9,H));";function p0(s){return{fog:{color:4794685,density:.016,background:1181982,sunColor:16764826,sunIntensity:2.4,sunPosition:[-9,14,-7],hemiSky:11774943,hemiGround:5713987,hemiIntensity:1.04,waterTint:new D(5783643),waterGlow:new D(1576224)},sky:`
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

    vec3 axis=normalize(vec3(0.,${s?".256":".287"},-1.));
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
    gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.13,y)),1.);`}}function Qs(s,e,t,a,i){const o=new we(t,a,i.length);return o.name=e,i.forEach((r,n)=>o.setMatrixAt(n,r)),s.root.add(o),o}function m0(s){const e=[];for(const t of[!1,!0]){const a=()=>t?12+Math.floor(s.rand()*5):6+Math.floor(s.rand()*4);if(s.walkBounds.kind==="hub"){const i=t?31:19,o=t?8:5,r=t?.29:.44;for(let n=0;n<4;n++)for(let l=0;l<o;l++){const d=n*Xe/2+r+l*(Xe/2-2*r)/(o-1);e.push({x:i*Ss(d),z:i*Ta(d),yaw:d+Xe,width:t?3.96:2.78,rows:a(),rise:t?2.16:1.69})}}else{const i=t?16:10;for(let o=0;o<i;o++){const r=(o/(i-1)-.5)*Xe,n=21.5+(t?37.5:28.35)*r*2/Xe,l=(t?19:10.8)+5*Ta(r),d=-5*Xe*Ss(r)/(t?75:56.7);for(const c of[-1,1])e.push({x:c*l,z:n,yaw:c*(Math.atan(d)-Xe/2),width:t?4.59:5.54,rows:a(),rise:t?2.28:1.79})}}}return e}function u0(s,e){const t=[],a=[],i=[],o=[],r=new be,n=new be;function l(p,f,g,v,b,x,w){n.makeScale(b,x,w).setPosition(f,g,v),p.push(new be().multiplyMatrices(r,n))}e.forEach(({x:p,z:f,yaw:g,width:v,rows:b,rise:x},w)=>{r.makeRotationY(g).setPosition(p,0,f);const y=b*x,M=v*.84,C=M/3;l(t,0,y/2-.6,-.9,v,y+1.2,1.8),l(t,0,-.36,0,v*1.04,1.18,1.44);for(const z of[-1,1])l(t,z*v*.459,y/2,.27,v*.108,y+.73,.94),l(a,z*v*.459,y/2,.76,.072,y+.91,.083),l(a,z*v*.459,y+.62,.27,.15,1.65,.15);for(let z=0;z<=b;z++){const k=z*x,S=z%3===0||z===b;if(l(t,0,k,.31,v,S?.28:.12,S?1.56:.87),l(a,0,k+.045,S?1.104:.759,v,.049,.048),S){l(a,0,k+.49,1.04,v,.054,.054);for(let _=-2;_<=2;_++)l(a,v*_*.239,k+.29,1.04,.037,.42,.037)}if(z===b)break;l(i,0,k+x*.5,.014,M,x,1);for(let _=-1;_<=1;_++){const B=.106+.051*s.rand();l(o,_*C,k+x*.46,.34,B,x*(.42+.22*s.rand()),B)}}const T=s.group(s.world,p,y+.2,f,g);s.put(T,s.brass,new Ie(M*.46,.071,5,24,Xe)),s.put(T,s.gold,new Ie(M*.39,.024,5,24,Xe)),s.put(T,s.brass,new ce(.052,.15,M*.98,7),0,M*.29,0),s.put(T,s.gold,new Qe(.15),0,M*.8,0).scale.y=1.86,w%3===0&&s.ring(T,s.brass,.38,.042,0,M*.6)});const d=new Kt({color:2103338,metalness:.37,roughness:.31});Qs(s,"Archive towers",new ne,d,t),Qs(s,"Gallery rails",new ne,s.brass,a);const c="p=(instanceMatrix*vec4(p,1.)).xyz; seed=float(gl_InstanceID)*2.39996;",h="varying float seed;",m=s.shader(`
    ${zi}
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
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00031)),1.);`,c,"solid",h);m.side=Pe,Qs(s,"Recesses",new N,m,i);for(let p=o.length-1;p>0;p--){const f=Math.floor(s.rand()*(p+1));[o[p],o[f]]=[o[f],o[p]]}const u=s.shader(`
    ${zi}
    float endcap=abs(v.y-.5);
    float flame=.54+.31*sin(seed+t*.69)+.15*sin(3.1*seed+t*1.6);
    float wick=exp(-abs(sin(v.x*12.56637))*3.);
    float brass=.046+.37*exp(-abs(endcap-.435)*119.);
    float light=(.44+wick+1.16*exp(-endcap*5.))*(.27+1.73*flame);
    vec3 c=ink*mix(light,brass,smoothstep(.361,.39,endcap));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00038)),1.);`,c,"solid",h);u.side=Pe,Qs(s,"Archived watches",new ce(1,1,1,7),u,o.slice(0,h0))}function f0(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(let n=0;n<4;n++)for(const l of[.51,.785,1.06]){const d=n*Xe/2+l,c=l===.785?12.4:15;e.push(new ti(c*Ss(d),0,c*Ta(d)))}else for(let n=-4;n<=46;n+=6)for(const l of[-1,1])s.stairs&&Math.abs(n-16)<8||e.push(new ti(t.curveFn(n)+l*7.23,0,n));const a=Array.from({length:720},(n,l)=>{const d=.21+s.rand()*.29,c=e[Math.floor(s.rand()*e.length)];return new be().makeScale(d*(l%3?.73:.24),d,1).setPosition(c)}),i=new N(1,1,3,6),o=i.attributes.position;for(let n=0;n<o.count;n++)o.setZ(n,.44*o.getY(n)**2+.13*o.getX(n)**2);i.computeVertexNormals();const r=s.shader(`
    ${zi}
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
    fade=smoothstep(.0,.08,progress)*(1.-smoothstep(.76,1.,progress))*(.69+.23*cos(tilt));`,"alpha","varying float fade,slip;");r.forceSinglePass=!0,Qs(s,"Index slips and parchment",i,r,a).frustumCulled=!1}function g0(s,e){const{world:t,group:a,brass:i,gold:o,put:r,repeat:n}=s,l=s.walkBounds.kind==="hub",d=[];for(const u of l?[0,1,2,3]:[3,6,9]){const p=l?u*Xe/2:0,f=e[l?u*5:2*u],g=l?19*Ss(.44):Math.abs(f.x),v=l?19*Ta(.44):f.z,b=a(t,v*Ss(p),0,v*Ta(p),p),x=l?16.8:19.6,w=l?12.1:15.8;d.push(new ti(b.position.x,w,b.position.z));for(const[y,M,C]of[[0,0,.115],[.25,1.16,.045],[-.25,1.16,.045]]){const T=Array.from({length:25},(z,k)=>{const S=(k-12)/12,_=(Math.cosh(S*1.42)-1)/(Math.cosh(1.42)-1);return new ti(S*g,x-M-(x-M-9.2)*_,y)});r(b,i,new Wt(new va(T),32,C,6))}r(b,i,new ce(.047,.063,x-w,8),0,(x+w)/2,0);for(const y of[.49,.75])s.ring(b,i,y,.053,0,x-1.42)}if(l){d.push(new ti(0,16.3,0));for(const u of[3.8,4.2])s.ring(t,i,u,.077,0,19.5).rotation.x=Xe/2;for(let u=0;u<4;u++){const p=a(t,0,0,0,u*Xe/2);s.wire(p,i,.068,[0,16.3,0],[0,17.1,2],[0,19.5,4],[0,15.56,10],[0,16.8,19*Ta(.44)])}}const c=new O,h=new O;for(const u of[2.78,3.07])r(c,i,new Ie(u,.052,5,64));r(c,o,new Ie(2.84,.018,5,64));for(let u=0;u<48;u++){const p=u*Mr/48,f=u%4===0;r(c,f?o:i,new ne(f?.086:.04,f?.58:.19,.052),2.94*Ta(p),2.94*Ss(p)).rotation.z=p-Xe/2}n(s,c,d.length*2,(u,p,f)=>{const g=p%2?1:-1;u.position.copy(d[p>>1]),u.rotation.set(Xe/2+g*.46,f*.094*g+p,f*.13*g,"YXZ"),u.scale.setScalar(p%2?.78:1)});for(const u of[.79,1.81]){r(h,i,new Ie(u,.064,6,48)).rotation.x=Xe/2,r(h,o,new Ie(u,.027,5,48),0,-.091,0).rotation.x=Xe/2;for(let p=0;p<12;p++){const f=a(h,0,0,0,p*Mr/12),g=.53+.38*Ta(p*Xe/2)+(u<1?.96:0);r(f,i,new ce(.016,.029,g,5),u,-g/2,0),r(f,o,new Qe(.098),u,-g,0).scale.y=2.89,p%2===0&&s.wire(f,i,.032,[0,1.68,0],[u*.39,.63,0],[u,0,0])}}r(h,o,new Ne(.59,16,10)).scale.y=1.8;const m=s.shader(`
    ${zi}
    float d=length(v-.5);
    gl_FragColor=vec4(ink,(exp(-d*11.)+.23*exp(-d*5.))*exp(-dist*.018));`,"p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*position;");m.side=Pe,r(h,m,new N(12,12)),n(s,h,d.length,(u,p,f)=>{u.position.copy(d[p]),u.rotation.y=.071*f+p})}function v0(s){const e=m0(s);u0(s,e),f0(s),g0(s,e);const t=new ys;t.position.set(6,5,11),s.root.add(t);const i=[[t.color,8961791,16755542],[s.gold.color,11854847,16757842],[s.brass.color,12241890,16429924],[s.brass.emissive,1451064,5448712],[s.stone.color,4345451,5981520],[s.basalt.color,2107448,2364963],[s.oak.color,8617877,12745280]].map(([o,r,n])=>({target:o,frost:new D(r),amber:new D(n)}));return o=>{const r=te.smoothstep(o,.28,.9);for(const{target:n,frost:l,amber:d}of i)n.lerpColors(l,d,r);s.gold.color.multiplyScalar(2.8),t.intensity=1.37-.52*r}}const{sin:Ge,cos:$e,PI:ma}=Math,Po=2*ma,os=[-1,1],ni=`
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.47,.78,1.),vec3(1.,.51,.123),heat);`,b0=`
  ${ni}
  vec3 d=ray/max(length(ray),.00001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*132.,cell=floor(grid);
  vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+15.),hash(cell-8.));
  float stars=exp(-dot(delta,delta)*103.)*smoothstep(.81,1.,hash(cell));
  vec3 c=vec3(.003,.005,.028)+vec3(.76,.87,1.)*stars;
  vec2 q=dome*5.2+t*vec2(.004,-.002);
  q+=.78*vec2(n(q),n(q+19.));
  float cloud=.56*n(q)+.26*n(q*2.7)+.13*n(q*6.4)+.05*n(q*15.);`,y0=s=>`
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
  c+=mix(gold,vec3(1.),.3)*2.1*exp(-rim*390.);`,x0=`
  vec3 dye=mix(vec3(.05,.37,.84),vec3(.56,.064,.23),heat);
  vec2 sheet=mat2(.82,.572,-.572,.82)*dome;
  float ridge=sheet.y+.41+.085*sin(sheet.x*8.+.04*t);
  float pleat=abs(fract(ridge*6.+.44*cloud)-.5);
  c+=exp(-abs(ridge)*3.1)*(dye*cloud*(.34+pleat)+gold*.21*exp(-pleat*14.));
  c+=dye*(.011+.14*cloud*cloud)+gold*.17*exp(-y*12.);
  vec2 map=sheet*vec2(11.,5.);
  map.y+=.24*sin(map.x*1.14)+.13*sin(map.x*2.31);
  vec2 id=floor(map),s=fract(map);
  vec2 a=vec2(0.,.21+.58*hash(id)),b=vec2(1.,.21+.58*hash(id+vec2(1.,0.)));
  vec2 ab=b-a;
  vec2 ds=s-a-ab*clamp(dot(s-a,ab)/max(.0001,dot(ab,ab)),0.,1.);
  float width=max(.003,length(fwidth(map))*.46);
  float line=1.-smoothstep(.001,width+.002,length(ds));
  float node=min(length((s-a)*vec2(1.,2.2)),length((s-b)*vec2(1.,2.2)));
  c+=gold*(line*.33*step(.41,hash(id+17.))+.67*exp(-node*27.));
  c+=vec3(1.,.93,.75)*2.6*exp(-node*node*1310.);`;function w0(s,e){const t=s==="origami_star_cathedral";if(!t&&s!=="solaris_mirror_atoll")return;const a={color:t?4465474:7418925,density:t?.016:.019,background:723233,sunPosition:[-8,11,-7],sunColor:16763539,sunIntensity:2.8,hemiSky:13287935,hemiGround:5448244,hemiIntensity:1.1,waterTint:new D,waterGlow:new D},i=b0+(t?x0:y0(e))+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);";function o(r){t?C0(r):S0(r);const l=[[r.gold.color,11332351,16757831],[r.brass.color,11915242,16166227],[r.brass.emissive,1254201,4791556],[r.basalt.color,2636113,2562344],[r.stone.color,5268102,t?8545396:5781302],[a.waterTint,8627403,t?11571888:10643029],[a.waterGlow,464439,t?2101037:1772822]].map(([m,u,p])=>[m,new D(u),new D(p)]),d=new D,c=new D(10472703),h=new D(16763539);return m=>{const u=te.smoothstep(m,.28,.9);for(const[p,f,g]of l)p.lerpColors(f,g,u);r.gold.color.multiplyScalar(2.6),a.sunColor=d.lerpColors(c,h,u).getHex(),a.sunIntensity=2.1+.7*u,a.hemiIntensity=1.32-.22*u}}return{fog:a,sky:i,build:o}}function k0(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(const[a,i,o]of[[8,15,1.08],[12,36,1.02]])for(let r=0;r<a;r++){const n=(r+(a===12?.5:0))*Po/a;e.push({x:i*Ge(n),z:i*$e(n),yaw:n,size:o})}else{for(let a=0;a<8;a++){const i=a*8-7,r=s.stairs&&Math.abs(i-16)<9?15.8:9.5+1.1*$e(i*.19);for(const n of os){const l=t.curveFn(i)+n*r;e.push({x:l,z:i,yaw:n*(.33+.14*Ge(a)),size:1+.12*$e(a)})}}for(const a of[-14,55])e.push({x:0,z:a,yaw:0,size:1.72})}return e}function S0(s){const e=k0(s),t=new O,a=new O,{put:i,spin:o,brass:r,gold:n,repeat:l}=s,d=new Kt({color:2166553,roughness:.21,metalness:.46}),c=s.shader(`
    ${ni}
    float ribs=.78+.22*sin(v.y*79.);
    float core=1.-smoothstep(.05,.49,abs(v.y-.5));
    vec3 silk=mix(vec3(.18,.42,1.),vec3(1.,.075,.012),heat);
    vec3 c=mix(silk,gold*2.7,core*core)*ribs*(1.25+.1*sin(t*1.4+p.x));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","solid"),h=s.shader(`
    ${ni}
    gl_FragColor=vec4(gold,exp(-length(v-.5)*8.)*.47*exp(-.027*dist));`,"p=(instanceMatrix*vec4(0.,-1.99,0.,1.)).xyz+transpose(mat3(viewMatrix))*p*length(instanceMatrix[0].xyz);");h.side=Pe;for(const p of os){const f=p*3.46;o(t,d,f,0,0,[[.44,0],[.44,.52],[.35,.67],[.256,7.23]],14);for(const[g,v,b]of[[.42,.47,.21],[.81,.37,.075],[5.3,.32,.13],[6.88,.41,.19]])i(t,r,new ce(v,v,b,14),f,g,0),i(t,n,new ce(v,v,.032,14),f,g+b*.5,0);i(t,r,new ne(.13,.74,.62),p*3.94,5.63,0)}i(t,d,new ne(8.76,.41,.5),0,5.7,0),i(t,r,new ne(8.77,.066,.52),0,5.53,0),i(t,r,new ne(.87,1.3,.36),0,6.42,0),i(t,d,new ne(.73,1.15,.39),0,6.42,0);for(const p of os)s.ring(t,n,.224,.024,0,6.42,.207*p);for(const[p,f,g,v]of[[r,7.12,.18,.77],[d,7.41,.4,1.08],[n,7.64,.06,1.1]]){const b=new ne(10.5,g,v,24),x=b.attributes.position;for(let w=0;w<x.count;w++)x.setY(w,x.getY(w)+.77*(x.getX(w)/5.25)**4);b.computeVertexNormals(),i(t,p,b,0,f,0)}const m=s.walkBounds.kind==="hub",u=(p,f)=>(m?1.68:.92)+.16*Ge(.29*f+p);l(s,t,e.length,(p,f,g)=>{const{x:v,z:b,yaw:x,size:w}=e[f];p.position.set(v,u(f,g),b),p.rotation.y=x,p.scale.setScalar(w)}),i(a,r,new ce(.019,.019,1.29,6),0,-.64,0),o(a,r,0,-1.34,0,[[.03,.28],[.15,.24],[.19,.08],[.25,0],[.25,-.052],[.12,-.06]],12),o(a,c,0,-1.99,0,[[.21,-.57],[.36,-.39],[.41,0],[.36,.39],[.21,.57]],14);for(const p of[-1.4,-2.58])i(a,d,new ce(.24,.24,.1,12),0,p,0);i(a,n,new Qe(.096),0,-2.72,0);for(const p of[-1,0,1])i(a,c,new ce(.014,.034,.59,5),.05*p,-3.06,0).rotation.z=p*.063;i(a,h,new N(5,5)),l(s,a,e.length*2,(p,f,g)=>{const v=f>>1,{x:b,z:x,yaw:w,size:y}=e[v],M=(f%2?1:-1)*2.26*y;p.position.set(b+M*$e(w),u(v,g)+5.5*y,x-M*Ge(w)),p.rotation.set(.07*$e(g*.81+v),w,.14*Ge(.97*g+f),"YXZ"),p.scale.setScalar(m?.78*y:y)}),M0(s,e)}function M0(s,e){const{put:t,brass:a,gold:i,basalt:o,repeat:r,walkBounds:n}=s,l=new O,d=new O,c=new Kt({color:8623432,emissive:1516553,flatShading:!0});for(let u=0;u<7;u++){const p=u*ma/3,f=u?.41:.67,g=u?.59+.87*s.rand():1.57,v=u?1.01*$e(p):0,b=u?1.01*Ge(p):0,x=u?-.28*s.rand():0;t(l,o,new ce(f,.13,g,6),v,x-g/2,b),t(l,c,new ce(.89*f,f,.1,6),v,x+.05,b),t(l,a,new ce(f,.98*f,.045,6),v,x-.041,b)}const h=[],m=[];for(const{x:u,z:p,yaw:f,size:g}of e)for(const v of os){const b=3.46*v*g;h.push({x:u+b*$e(f),z:p-b*Ge(f),yaw:f,size:g*.89})}for(let u=0;u<16;u++){const p=n.kind==="hub",f=u%2?1:-1,g=p?u*Po/16:f*(1.16+.28*$e(u)),v=p?39*Ge(g):f*(20+4*s.rand()),b=p?39*$e(g):(u>>1)*9-10;(u%2||!p)&&m.push({x:v,z:b,yaw:g,size:.8+.65*s.rand()});for(let x=0;x<5;x++)h.push({x:v+6*s.rand()-3,z:b+6*s.rand()-3,yaw:x,size:.4+1.6*s.rand()})}r(s,l,h.length,(u,p,f)=>{const{x:g,z:v,yaw:b,size:x}=h[p],w=p<2*e.length?(n.kind==="hub"?1.1:.46)+.14*Ge(.29*f+(p>>1)):1.8+1.6*$e(p)+.29*Ge(p+.3*f);u.position.set(g,w,v),u.rotation.y=b,u.scale.set(x,x*(1.3+.59*Ge(p)),x)}),s.ring(d,a,3.8,.127),s.ring(d,i,3.57,.038),s.ring(d,i,4.2,.026,0,0,0,1.42*ma);for(let u=0;u<24;u++){const p=u*Po/24;t(d,u%3?a:i,new Qe(.11),3.98*Ge(p),3.98*$e(p),0).scale.setScalar(u%3?.6:1.5)}r(s,d,m.length,(u,p,f)=>{const{x:g,z:v,yaw:b,size:x}=m[p];u.position.set(g,8.5+x*2+2*Ge(p)+.52*$e(.21*f+p),v),u.rotation.set(.21*$e(p+f*.1),b,.083*f+p,"YXZ"),u.scale.setScalar(x)})}class No{positions=[];uv=[];face(e,t,a){this.positions.push(...e,...t,...a),this.uv.push(1,0,0,1,0,0)}panel(e,t,a,i){this.face(e,t,a),this.face(e,a,i)}geometry(){const e=new Fe;return e.setAttribute("position",new ze(this.positions,3)),e.setAttribute("uv",new ze(this.uv,2)),e.computeVertexNormals(),e}}function Ln(s,e=!1){return s.shader(`
    ${ni}
    vec3 face=cross(dFdx(p),dFdy(p));
    vec3 eye=cameraPosition-p;
    float facing=abs(dot(face/max(1.e-10,length(face)),eye/max(.0001,length(eye))));
    float rim=1.-clamp(facing,0.,1.);
    vec3 edges=vec3(v,1.-v.x-v.y);
    vec3 pixels=edges/max(fwidth(edges),vec3(.00001));
    float seam=exp(-max(0.,min(pixels.x,min(pixels.y,pixels.z)))*1.5);
    float grain=hash(floor(p.xy*93.+p.z*37.));
    float wash=.38+.21*sin(p.y*.51+p.z*.21+t*.12)+.07*grain;
    vec3 paper=mix(vec3(.21,.49,.93),vec3(.94,.31,.19),heat);
    vec3 fibre=mix(paper,gold,.3+.29*rim);
    vec3 c=fibre*wash*(.28+rim*rim*1.35)+mix(gold,vec3(1.),.36)*(seam*.83+.03);
    ${e?"c+=mix(gold,vec3(1.),.44)*(.69+rim*.61);":""}
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00027)),1.);`,`
    ${e?`float phase=float(gl_InstanceID)*2.39996;
      p.y+=max(0.,abs(p.x)-.24)*.27*sin(t*1.23+phase);`:""}
    p=(instanceMatrix*vec4(p,1.)).xyz;`,"solid")}function C0(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(let o=0;o<4;o++){const r=o*ma/2;for(const[n,l]of[[13,.86],[22,1.14],[33,1.53]])e.push({x:n*Ge(r),z:n*$e(r),yaw:r,size:l})}else for(let o=-9;o<=55;o+=8){const r=s.stairs&&Math.abs(o-16)<9;e.push({x:r?0:t.curveFn(o),z:o,yaw:0,size:r?1.72:1+.12*$e(o*.31)})}const a=new No,i=new O;for(const o of os){let r=function(d,c,h){const m=d*ma/10,u=(d%2?.54:1)*h;return[o*(7.2+u*$e(m)),c,u*Ge(m)]},n=function(d,c,h){return[o*c,h+(d%2?.66:0),(d-4)*.37]};const l=d=>r(d,13+3*$e(d*ma/5),1.83);for(let d=0;d<20;d++)a.panel(r(d,-.4,1.63),r(d+1,-.4,1.63),r(d+1,6,.72),r(d,6,.72)),a.panel(r(d,6,.72),r(d+1,6,.72),l(d+1),l(d));for(let d=0;d<8;d++)a.panel(n(d,7.2,6),n(d+1,7.2,6),n(d+1,4.1,13),n(d,4.1,13)),a.panel(n(d,4.1,13),n(d+1,4.1,13),n(d+1,0,18),n(d,0,18)),a.panel(n(d,4.1,13),n(d+1,4.1,13),n(d+1,0,9.3),n(d,0,9.3));for(const d of[-1.51,1.51])s.wire(i,s.gold,.025,[0,18,d],[4.1*o,13,d]),s.wire(i,s.gold,.025,[4.1*o,13,d],[0,9.3,d])}s.put(i,Ln(s),a.geometry()),s.repeat(s,i,e.length,(o,r)=>{const{x:n,z:l,yaw:d,size:c}=e[r];o.position.set(n,0,l),o.rotation.y=d,o.scale.set(c,Math.sqrt(c),1)}),P0(s)}function T0(){const s=new No,e=[0,-.21,.26],t=[0,.28,-.04],a=[0,.59,-1.05],i=[0,.8,.66],o=[0,.57,.99];for(const r of os){const n=[.24*r,0,.23],l=[.16*r,0,-.31],d=[1.32*r,.37,-.43],c=[.39*r,.19,-.45];s.face(n,t,l),s.face(n,l,e),s.face(l,t,a),s.face(l,a,e),s.face(n,e,i),s.face(n,i,t),s.face(n,d,c),s.face(n,c,l),s.face(i,o,[r*.072,.59,.56])}return s.geometry()}function E0(){const s=new No;for(const e of os)for(let t=0;t<10;t++){const a=i=>{const o=i%2?.38:.95;return[o*Ge(i*ma/5),o*$e(i*ma/5),0]};s.face([0,0,.59*e],a(t),a(t+1))}return s.geometry()}function P0(s){const e=s.walkBounds,t=Ln(s,!0),a=s.shader(`
    ${ni}
    float line=exp(-abs(v.x-.5)*8.);
    gl_FragColor=vec4(gold,.69*line*exp(-dist*.016));`,`
    vec3 anchor=instanceMatrix[3].xyz;
    float span=max(.049,length(anchor-cameraPosition)*.004);
    p=anchor+vec3(0.,p.y*instanceMatrix[1].y,0.)+transpose(mat3(viewMatrix))*vec3(p.x*span,0.,0.);`);a.forceSinglePass=!0;const i=Array.from({length:64},(r,n)=>{const l=e.kind==="hub",d=Math.floor(n/4),c=(n+d+(d>>2))%4*ma/2,h=[7,17.5,27.5,3.8][d%4],m=((d>>2)-1.5)*(h<5?.96:2.64),u=l?h*$e(c)-m*Ge(c):-5+8*Math.floor(n/8)+.94*$e(n*2.4),p=l?h*Ge(c)+m*$e(c):e.curveFn(u)+1.46*(n%8-3.5),f=6.5+10*((n*.618034+.07*s.rand())%1);return{x:p,z:u,y:f,size:.46+s.rand()*.49}});for(const r of[!0,!1]){const n=new O,l=r?48:16;s.put(n,t,r?T0():E0()),s.repeat(s,n,l,(d,c,h)=>{const m=r?c+1+Math.floor(c/3):c*4,{x:u,y:p,z:f,size:g}=i[m];d.position.set(u,p+.21*Ge(m+h*.49),f),d.rotation.set(.12*Ge(m+h*.36),m*2.39+h*(.12+.05*$e(m)),.12*$e(m+h*.54),"YXZ"),d.scale.setScalar(g)})}const o=new O;s.put(o,a,new N(1,1)),s.repeat(s,o,i.length,(r,n,l)=>{const{x:d,y:c,z:h}=i[n],m=c+.21*Ge(n+l*.49);r.position.set(d,(m+27)/2,h),r.scale.y=27-m})}const{PI:ft,sin:St,cos:ua}=Math,Ci=ft*2,As=[-1,1],li="p=(instanceMatrix*vec4(p,1.)).xyz;",Gi=`
  float heat=smoothstep(.28,.90,H);
  vec3 honey=mix(vec3(.44,.8,1.),vec3(1.,.51,.115),heat);
  vec3 mint=mix(vec3(.035,.46,1.),vec3(.029,1.,.57),heat);
  vec3 orchid=mix(vec3(.19,.084,.73),vec3(.94,.052,.45),heat);`,A0=`
  ${Gi}
  vec3 d=ray/max(length(ray),.0001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*114.,cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell+4.),hash(cell-13.));
  float stars=smoothstep(.78,1.,hash(cell))*exp(-dot(delta,delta)*95.);
  vec2 q=dome*5.+vec2(.004*t,0.);
  float cloud=.61*n(q)+.26*n(2.6*q)+.13*n(7.7*q);`,_0=s=>`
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
  c+=honey*(.7+1.6*corona)*exp(-rim*471.)+mint*.24*exp(-abs(r-.124)*620.);`,I0=s=>`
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
  }`;function z0(s,e){const t=s==="mycelium_star_forest";if(!t&&s!=="sunken_aqueduct_escher")return;const a={color:t?1066066:12806724,density:t?.022:.017,background:461601,sunPosition:t?[-6,14,-9]:[-15,6,5],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new D,waterGlow:new D},i=A0+(t?_0(e):I0(e))+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.11,y)),1.);",o=new D;function r(n){t?F0(n):O0(n);const l=new D,d=new D,c=new D,m=[[o,t?1586009:6584210,a.color],[l,11324159,t?11141091:16759924],[d,10140654,t?8448255:10332651],[c,2699611,t?6893664:11158833],[n.stone.color,8952238,t?5854587:15842952],[n.basalt.color,2701130,t?1778999:6766403],[n.brass.color,12047087,16758357],[n.brass.emissive,1124163,4793092],[n.gold.color,11135999,t?16764275:16755525],[a.waterTint,9022424,t?8771532:15311989],[a.waterGlow,529968,t?202277:2560284]].map(([u,p,f])=>[u,new D(p),new D(f)]);return u=>{const p=te.smoothstep(u,.28,.9);for(const[f,g,v]of m)f.lerpColors(g,v,p);n.gold.color.multiplyScalar(2.7),a.sunColor=l.getHex(),a.hemiSky=d.getHex(),a.hemiGround=c.getHex(),a.sunIntensity=2.1+(t?.22:2.4)*p,a.hemiIntensity=1.36-.33*p}}return{sky:i,fog:a,haze:o,build:r}}function es(s,e,t,a){s.batch(e);const i=new Nt,o=Array.from({length:t},(r,n)=>(a(i,n),i.updateMatrix(),i.matrix.clone()));for(const r of e.children)if(r instanceof Q){const n=new we(r.geometry,r.material,t);o.forEach((l,d)=>n.setMatrixAt(d,l)),s.root.add(n)}}function R0(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(let a=0;a<4;a++){const i=a*ft/2;for(const[o,r]of[[9.25,10],[8.8,21],[-9.5,25],[17,18],[13,36],[-11,38],[31,29]])e.push({x:o*ua(i)+r*St(i),z:r*ua(i)-o*St(i),yaw:i+a+o,size:.86+.42*s.rand()})}else for(let a=0;a<10;a++)for(const i of As){const o=8*a-13+i*1.6,n=s.stairs&&Math.abs(o-16)<9?14*i:t.curveFn(o)+i*(7.8+s.rand()*2);e.push({x:n,z:o,yaw:a+i,size:.87+.42*s.rand()}),a%2&&e.push({x:i*22,z:o-4,yaw:a,size:1.32})}return e}const Ri=`
  ${Gi}
  vec3 eye=cameraPosition-p;
  vec3 face=cross(dFdx(p),dFdy(p));
  float facing=abs(dot(face/max(1.e-10,length(face)),eye/max(.0001,length(eye))));
  float rim=1.-clamp(facing,0.,1.);
  float wave=.5+.5*sin(p.y*1.46+p.z*.34+p.x*.47-t*.87);
  vec3 tissue=mix(mint,orchid,smoothstep(-.7,.85,sin(p.x*.22+p.z*.16+p.y*.41)));
  float mist=exp(-dist*dist*.00044);`;function F0(s){const e=R0(s),t=new O,a=new O,i=s.shader(Ri+`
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
    gl_FragColor=vec4(mix(haze,c,mist),.72+.24*rim);`,li,"alpha");i.forceSinglePass=!0;const o=s.spin(t,i,0,0,0,[[5.8,0],[5.62,.39],[5.24,.91],[4.7,1.43],[3.96,1.87],[3.15,2.18],[2.25,2.44],[1.3,2.81],[.62,3.04],[0,3.13]],128).geometry,r=o.attributes.position,n=o.attributes.uv;for(let p=0;p<r.count;p++){const f=n.getX(p)*Ci,g=1-n.getY(p),v=1+g*(.055*St(5*f)+.038*St(9*f));r.setXYZ(p,r.getX(p)*v,r.getY(p)+g*(.25*St(5*f)+.085*ua(32*f)),r.getZ(p)*v)}const l=e.map((p,f)=>6.1+11.5*((f*.618034+.18)%1));es(s,t,e.length,(p,f)=>{const{x:g,z:v,yaw:b,size:x}=e[f];p.position.set(g,l[f],v),p.scale.setScalar(x),p.rotation.y=b});const d=s.shader(Ri+`
    float flute=.5+.5*sin(v.x*81.6814+sin(v.y*17.+p.x)*1.6);
    float sap=exp(-flute*16.)*(.04+.35*wave);
    vec3 c=vec3(.006,.012,.034)+tissue*(sap+.14*rim*rim+.31*exp(-abs(v.y-.91)*19.));
    gl_FragColor=vec4(mix(haze,c,mist),1.);`,li,"solid"),c=new O,h=Array.from({length:36},(p,f)=>{const g=f/35;return[.45+1.12*Math.exp(-g*12)+1.08*Math.exp((g-1)*11),g]}),u=s.spin(c,d,0,0,0,h,24).geometry.attributes.position;for(let p=0;p<u.count;p++){const f=u.getY(p);u.setX(p,u.getX(p)+.93*St(f*Ci))}es(s,c,e.length,(p,f)=>{const{x:g,z:v,yaw:b,size:x}=e[f];p.position.set(g,0,v),p.scale.set(x,l[f]+2.95*x,x),p.rotation.y=b});for(let p=0;p<5;p++){const f=s.group(a,0,0,0,p*Ci/5);s.wire(f,d,.13,[0,1.5,0],[1,.68,.12],[2.18,1.18,.24],[3,.87,.43],[3.38,-.16,.83]),s.wire(f,s.gold,.017,[.5,1.31,0],[1,.81,.12],[2.18,1.31,.24],[3,1,.43],[3.5,.04,.83])}es(s,a,e.length,(p,f)=>{const{x:g,z:v,yaw:b}=e[f];p.position.set(g,0,v),p.rotation.y=b}),D0(s,e),L0(s,e,l)}function D0(s,e){const t=new O,a=s.shader(Ri+`
    float rib=exp(-abs(sin(v.x*25.1327))*9.);
    vec3 light=mix(tissue,honey,.7*wave);
    vec3 c=light*(.21+rim*rim+.74*rib)+honey*exp(-abs(v.y-.66)*12.);
    gl_FragColor=vec4(c,(.47+.4*rim)*mist);`,li,"alpha");a.forceSinglePass=!0;const i=s.shader(Ri+`
    gl_FragColor=vec4(mix(haze,mint*(.08+.27*wave)+honey*.23*rim,mist),1.);`,li,"solid");for(let o=0;o<5;o++){const r=o*2.4,n=o*.26,l=o?.64+s.rand():2,d=s.group(t,n*St(r),0,n*ua(r),r);if(d.rotation.x=.2+.09*o,s.put(d,a,new Ne(.24,10,7),0,l,0).scale.y=1.84,s.put(d,s.gold,new Qe(.073),0,l,0).scale.y=2.3,s.wire(d,i,.031,[0,0,0],[-.12,l*.43,0],[0,l-.19,0]),!(o>2))for(let c=0;c<8;c++)for(const h of As){const m=s.put(d,i,new Qe(1),h*.17,.09+c*.14,.06*c);m.scale.set(.39-.031*c,.044,.094),m.rotation.z=h*(.38+.065*c)}}es(s,t,e.length*2,(o,r)=>{const{x:n,z:l}=e[r>>1],d=1.98*St(r*2.4),c=1.98*ua(r*2.4);o.position.set(n+d,0,l+c),o.scale.setScalar(.78+.36*s.rand()),o.rotation.y=r})}function L0(s,e,t){const a=new O,i=s.shader(`
    ${Gi}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");i.side=Pe,s.put(a,i,new N(1,1)),es(s,a,480,(o,r)=>{const n=r%e.length,{x:l,z:d,size:c}=e[n],h=Ci*s.rand(),m=c*(1+4.4*s.rand());o.position.set(l+m*ua(h),.04,d+m*St(h)),o.scale.set(.69+s.rand()*.69,t[n]+.8,1)})}function O0(s){const{stone:e,brass:t,gold:a,basalt:i,put:o}=s,r=s.walkBounds.kind==="hub",n=new O,l=new _t;l.moveTo(-6,4.35),l.lineTo(-4.91,4.35),l.absarc(0,4.35,4.91,ft,0,!0),l.lineTo(6,4.35),l.lineTo(6,9.78),l.lineTo(-6,9.78),l.closePath();const d=new Ht(l,{depth:1.6,bevelEnabled:!1,curveSegments:16}),c=d.attributes.uv;for(let m=0;m<c.count;m++)c.setXY(m,c.getX(m)*.27,c.getY(m)*.27);o(n,e,d,0,0,-.8),o(n,e,new ce(1.03,1.23,4.65,4,1,!1,ft/4),-6,2.025,0);for(const[m,u,p,f]of[[.25,2.12,.52,i],[.58,2,.15,t],[3.91,1.95,.19,i],[4.23,2.34,.36,e],[4.4,2.45,.07,t]])o(n,f,new ne(u,p,u),-6,m,0);o(n,i,new ne(12,.32,2.22),0,9.91,0);for(const m of As)o(n,e,new ne(12,.42,.29),0,10.25,m*.88),o(n,t,new ne(12,.076,.36),0,10.49,m*.88),o(n,a,new ne(12,.038,.06),0,9.94,m*1.12),s.ring(n,t,5.02,.087,0,4.35,m*.82,ft),o(n,e,new ne(.74,1.07,.42),0,9.45,m*.89),o(n,t,new Qe(.22),0,9.52,m*1.1);const h=[];for(const m of As)for(let u=0;u<(r?7:6);u++)h.push({x:12*m,z:12*u-(r?36:6),yaw:ft/2,size:1}),h.push({x:32*m,z:12*u-(r?36:6),yaw:ft/2,size:1.24});for(const m of r?[-36,-12,12,36]:[1,25,49]){const u=s.walkBounds.kind==="hub"?0:s.walkBounds.curveFn(m);for(let p=-2;p<=2;p++)h.push({x:u+p*12,z:m,yaw:0,size:1.12})}es(s,n,h.length*2,(m,u)=>{const{x:p,z:f,yaw:g,size:v}=h[u>>1];m.position.set(p,u%2?10.49*v:0,f),m.scale.set(1,v,u%2?.77:1),m.rotation.y=g}),q0(s,r),$0(s,r)}function q0(s,e){const t=new O,a=new O;for(let o=0;o<20;o++){const r=(o-9.5)*.49,n=(o-9.5)*.294;s.put(t,s.stone,new ne(.5,.46,1.94),r,n,0),s.put(t,s.brass,new ne(.048,.067,1.98),r-.236,n+.19,0),o%4===0&&s.put(t,s.basalt,new ne(.18,1.01,.18),r,n+.72,.89)}for(const o of As)s.put(t,s.basalt,new ne(11.48,.37,.31),0,-.28,o*.82).rotation.z=Math.atan(.6);s.put(t,s.brass,new ne(11.5,.075,.09),0,1.25,.89).rotation.z=Math.atan(.6);const i=[];for(const o of e?[-28,-16,16,28]:[-5,9,21,35,52])for(const r of As)i.push({x:r*8.8,z:o,yaw:r*.93,size:1}),i.push({x:r*15,z:o+2,yaw:r*1.91,size:1.42});s.repeat(s,t,i.length,(o,r,n)=>{const{x:l,z:d,yaw:c,size:h}=i[r];o.position.set(l,8.7+r%4*2.12+.31*St(.32*n+r),d),o.rotation.set(r%2?ft:ft/2,c,.32*ua(r),"YXZ"),o.scale.setScalar(h)});for(let o=0;o<13;o++){const r=ft*o/14,n=o===7?3.48:3.19,l=s.put(a,o===7?s.brass:s.stone,new ne(.79,.65,1.12),n*ua(r),n*St(r),0);l.rotation.z=r}s.repeat(s,a,i.length,(o,r,n)=>{const{x:l,z:d,yaw:c}=i[r];o.position.set(l*1.22,5.27+r%3*5+.45*St(r+.37*n),d+3.45),o.rotation.set(.34*St(r),c+1.23,.31*ua(r+n*.14),"YXZ")})}function $0(s,e){const t=s.shader(`
    ${Gi}
    float u=v.x*11.-t*.79;
    float a=v.y*6.2831853;
    float thread=sin(13.*a+1.2*sin(2.*u+4.*a));
    float flow=n(vec2(u+thread*.42,cos(a)*13.));
    float foam=exp(-abs(thread)*8.)*(.25+flow);
    vec3 stream=mix(vec3(.105,.42,1.),vec3(.058,.82,.86),heat);
    vec3 c=stream*(.42+1.15*flow)+mix(honey,vec3(1.),.56)*(foam+1.38*smoothstep(.72,.96,flow));
    gl_FragColor=vec4(c,(.23+.46*flow+.21*foam)*exp(-dist*dist*.00027));`,li,"alpha");t.forceSinglePass=!0;const a=new O;function i(n,...l){const d=new va(l.map(c=>new J(...c)));s.put(a,t,new Wt(d,48,n,10))}i(.44,[-1.88,-.2,0],[-1.88,6.8,0],[-1.63,9.96,0],[0,10.68,0],[0,10.68,-4.1]),i(.33,[0,10.68,-4.1],[-1.46,10.31,-4.1],[-2.08,6.2,-4.1],[-3.39,5.34,-4.1],[-5,4.93,-4.1],[-5,3.8,-4.1]);const o=s.group(a,-5,4.25,-4.1);s.spin(o,s.stone,0,0,0,[[0,-2],[.21,-1.23],[.88,-.95],[1.51,-.4],[1.68,0],[1.42,0],[1.28,-.38],[0,-.61]]);for(const[n,l]of[[1.7,-.08],[1.45,-.49],[.67,-1.08]])s.ring(o,s.brass,n,.097,0,l,0).rotation.x=ft/2,s.ring(o,s.gold,n,.036,0,l-.1,0).rotation.x=ft/2;s.put(o,s.gold,new $t(1.42,32),0,-.087,0).rotation.x=-ft/2;const r=e?[-28,-14,14,28]:[-1,11,30,43];es(s,a,r.length*2,(n,l)=>{const d=l%2?1:-1;n.position.set(12*d,0,r[l>>1]),n.rotation.y=d>0?0:ft})}const{PI:yt,sin:ut,cos:_a}=Math,ai=yt*2,ea=[-1,1],Ui="p=(instanceMatrix*vec4(p,1.)).xyz;",Ls=`
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.55,.83,1.),vec3(1.,.55,.14),heat);
  vec3 pearl=mix(vec3(.52,.63,1.),vec3(1.,.81,.61),heat);`,W0=`
  vec2 sea=dome*6.+t*.026;
  float lace=caustic(sea)+caustic(sea.yx*1.63+3.);
  vec3 c=vec3(.002,.004,.026)+vec3(.017,.048,.12)*exp(-y*7.);
  c+=mix(vec3(.14,.28,.59),vec3(.022,.31,.39),heat)*y*y*(.21+.34*lace);
  float edge=abs(r-.081);
  float flame=n(18.*offset.xy/max(.001,r)+t*.048);
  float wire=exp(-abs(r-.118)*530.)+.47*exp(-abs(r-.129)*590.);
  float dial=abs(sin(24.*bearingAngle(offset.xy)));
  c+=vec3(.18,.58,1.)*(.35+flame)*exp(-edge*22.);
  c=mix(vec3(.001,.002,.013),c,smoothstep(.078,.082,r));
  c+=vec3(.61,.91,1.)*(2.4*exp(-edge*378.)+.13*wire);
  c+=gilt*.3*exp(-dial*11.-abs(r-.123)*106.);`,B0=`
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
  c+=pearl*.5*exp(-abs(r-.166)*513.);`;function N0(s,e){const t=s==="stained_glass_abyss";if(!t&&s!=="floating_cloud_temple")return;const a=new D,i={color:t?1193040:16759961,density:t?.019:.015,background:t?527402:3553128,sunPosition:[-7,11,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new D,waterGlow:new D},o=`${Ls}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec3 offset=d-normalize(vec3(${e?"0.,.357":".038,.305"},-1.));
    float r=length(offset);
    ${t?W0:B0}
    vec2 grid=dome*129., delta=fract(grid)-.5;
    c+=pearl*exp(-dot(delta,delta)*135.)*smoothstep(.92,1.,hash(floor(grid)))*smoothstep(.09,.2,r);
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.1,y)),1.);`;function r(n){const l=H0(e,t);t?(G0(n,e),U0(n,l),V0(n,e)):(j0(n,e),Y0(n,e),X0(n,l)),K0(n,l,t),Z0(n,e,t);const d=new D,c=new D,h=new D,u=[[a,t?2440553:10986707,i.color],[d,12310783,t?16760454:16763793],[c,11321343,t?8370930:12107263],[h,3487331,t?6038597:11559280],[n.stone.color,t?6980254:11909079,t?4472146:16770758],[n.basalt.color,3424857,t?2103082:6902904],[n.brass.color,12244991,14256967],[n.brass.emissive,858673,3741190],[n.gold.color,10018303,16758357],[i.waterTint,9677797,t?7910879:13158135],[i.waterGlow,1054259,t?198945:2561329]].map(([p,f,g])=>[p,new D(f),new D(g)]);return p=>{const f=te.smoothstep(p,.28,.9);for(const[g,v,b]of u)g.lerpColors(v,b,f);n.gold.color.multiplyScalar(2.6),i.sunColor=d.getHex(),i.hemiSky=c.getHex(),i.hemiGround=h.getHex(),i.sunIntensity=1.86+f*(t?.58:1.55),i.hemiIntensity=t?1.13:1.53}}return{sky:o,fog:i,haze:a,build:r}}function H0(s,e){const t=[];for(const a of ea)if(s)for(const i of ea)t.push([a*13,8+i*a,23*i,a*i*.52,1],[a*23,8-i*a,13*i,a*i*1.04,.91]);else for(let i=0;i<5;i++)t.push([a*16,8.6+1.23*ut(i*3+a),i*14-13,-a*(.7+.2*ut(i)),1+.1*_a(i+a)]);return e&&t.push([0,5.75,s?-48:-28,0,.8]),t}function On(s,e,t,a=!1){s.batch(e);const i=new Nt,o=t.map(([r,n,l,d,c])=>(i.position.set(r,n,l),i.scale.set(c,a&&l<0?1.32:c,c),i.rotation.y=d,i.updateMatrix(),i.matrix.clone()));for(const r of e.children)if(r instanceof Q){const n=new we(r.geometry,r.material,t.length);o.forEach((l,d)=>n.setMatrixAt(d,l)),s.root.add(n)}}function G0(s,e){const t=new O;for(const i of ea){const o=s.group(t,0,0,0,i===1?0:yt);s.spin(o,s.basalt,11.8,0,0,[[1.25,-.2],[1.23,.54],[.74,1.08],[.46,2.1],[.3,6.6]],16);for(const[r,n]of[[.45,1.24],[.77,1.05],[1.25,.72]])s.ring(o,s.brass,n,.08,11.8,r,0).rotation.x=yt/2;for(const[r,n,l]of[[s.basalt,.41,0],[s.brass,.12,.43],[s.gold,.027,.58]])s.wire(o,r,n,[11.8-l,0,0],[11.8-l,5,0],[10.78-l,10,0],[7,14.4-l,0],[0,17-l,0]);for(const r of ea)s.wire(o,s.brass,.097,[11.8,1,0],[11.7,5,r*1.23],[10.7,10,r*2.18],[6,14,r*1.52],[0,17,0]),s.wire(o,s.brass,.074,[11.8,4,0],[12.72,8,r*1.47],[12,10,r*2.03],[10.8,9.7,r*2.15],[11.4,9,r*2]),s.ball(o,s.gold,.14,11.4,9,r*2)}const a=e?[[0,0,0,yt/4,1.23],[0,0,0,-yt/4,1.23]]:[-6,7,21,35,49].map(i=>[0,0,i,0,1]);if(e)for(let i=0;i<4;i++)a.push([30*ut(i*yt/2),0,30*_a(i*yt/2),i*yt/2,1.13]);On(s,t,a,!e)}function U0(s,e){const t=new O,a=s.shader(`${Ls}
    vec2 q=2.*v-1.;
    float r=length(q), a=bearingAngle(q);
    // Fold twelve sectors into a single lancet. Two intersecting arcs cut
    // each petal, with a second tier of smaller quatrefoils in the border.
    float fold=abs(fract(a*1.909859+.5)-.5);
    vec2 leaf=r*vec2(cos(fold*.523599),sin(fold*.523599));
    float arch=length(leaf-vec2(.445,-.236))-.353;
    float bud=length(leaf-vec2(.466,.0))-.083;
    float lobe=length(leaf-vec2(.66,.174))-.119;
    float veins=min(abs(arch),min(abs(bud),abs(lobe)));
    float cut=r+.038*cos(12.*a);
    float seam=abs(fract(cut*6.+.08)-.5)/6.;
    float lead=min(min(abs(r-.137),abs(r-.823)),abs(r-.954));
    float spoke=r*(.5-fold)*.524;
    float tracery=min(min(veins,spoke),seam*.94);
    if(r>.823) tracery=min(abs(abs(r-.886)-.022),abs(sin(a*36.))*.026);
    float gap=min(lead*.58,r<.137?abs(r-.086):tracery);
    float aa=max(.0004,fwidth(r));
    float pane=smoothstep(.003,.006+aa*.68,gap);
    float cell=hash(vec2(floor(a*1.909859+.5),floor(cut*6.+.58)));
    vec3 ruby=vec3(1.,.017,.041), blue=vec3(.018,.075,1.);
    vec3 dye=arch<0.?ruby:blue;
    if(arch<0. && r<.39) dye=vec3(.56,.032,.87);
    if(lobe<0. || (r>.823 && cos(a*24.)<0.)) dye=vec3(.014,.73,.38);
    if(bud<0. || r<.137 || (r>.823 && abs(r-.886)<.022)) dye=gilt;
    float fire=.36*n(q*23.)+.4*n(q*63.)+.24*n(q*133.);
    vec3 ice=mix(vec3(.051,.28,.91),vec3(.28,.92,1.),.52*cell+.45*dye.r);
    vec3 c=mix(ice,dye,heat)*(.15+fire*fire*2.4+.54*cell+2.2*exp(-r*7.));
    c+=pearl*(.34*exp(-gap*94.)+smoothstep(.76,.97,fire));
    c=mix(vec3(.006,.004,.013),c,pane);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00022)),1.);`,Ui,"solid");s.put(t,a,new $t(6.12,80));for(const[i,o,r]of[[6.2,.17,s.basalt],[6.02,.08,s.brass],[6.44,.05,s.brass],[6.54,.02,s.gold]])s.ring(t,r,i,o);for(let i=0;i<24;i++){const o=s.group(t);o.rotation.z=i*ai/24,s.put(o,s.brass,new Qe(.2),0,6.32,0).scale.y=i%2?1.7:3}On(s,t,e)}const qn=`${Ls}
  vec3 face=cross(dFdx(p),dFdy(p)), eye=cameraPosition-p;
  face/=max(length(face),1.e-10);
  eye/=max(.0001,length(eye));
  float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
  vec3 ray=reflect(-eye,face);`;function V0(s,e){const t=new O,a=s.shader(`${qn}
    vec3 film=.54+.45*cos(ray.y*7.+rim*4.+.39*t+vec3(.1,2.2,4.4));
    vec3 c=mix(vec3(.25,.68,1.),film,heat)*(.25+rim*rim*2.);
    c+=gilt*(.54+2.1*exp(-v.y*6.))+pearl*3.*smoothstep(.86,.99,ray.y);
    gl_FragColor=vec4(c,(.37+.55*rim)*exp(-dist*.013));`,Ui,"alpha");a.side=Pe;for(let o=0;o<12;o++){const r=s.group(t,0,0,0,o*ai/12),n=s.put(r,a,new Ne(1,8,6),0,o%2?.43:.22,o%2?.39:.51);n.rotation.x=o%2?.58:1.15,n.scale.set(.24,.62,.094)}s.ball(t,s.gold,.245,0,.4,0),s.ring(t,s.brass,.39,.046).rotation.x=yt/2;for(const[o,r,n]of[[.25,1.65,.32],[-.32,2.15,.146],[.18,2.65,.08]])s.put(t,a,new Ne(n,24,16),o,r,0);const i=[];for(const o of ea)for(let r=0;r<12;r++){const n=e?(r%2?1:-1)*(8+4*(r>>1)):r*5-6,l=e?8:10;i.push([o*(l+s.rand()*3),.28+s.rand()*.67,n,r,.54+s.rand()*.67]),e&&Math.abs(n)>12&&i.push([n,.35,o*l,r,.88])}s.repeat(s,t,i.length,(o,r,n)=>{const[l,d,c,h,m]=i[r];o.position.set(l,d+.13*ut(.63*n+r),c),o.rotation.y=h+.12*n,o.scale.setScalar(m)})}function j0(s,e){const t=s.shader(`${Ls}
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
    ${Ui}
    p.y+=.21*sin(id+.15*t);`,"solid","varying vec3 gradient;");t.side=Pe;const a=new we(new Ne(1,20,14),t,396);for(let i=0;i<36;i++){const o=i>=28,r=i<18,n=r?i*ai/18:o?(i-27.5)*ai/8:(i-17.5)*ai/10,l=r?54:o?22:42,d=l*ut(n),c=(l+(e||o?0:14))*_a(n)+(e?0:18),h=o?27+6*s.rand():r?1+4*ut(3*n):.4;for(let m=0;m<11;m++){const u=m?11*s.rand()-5.5:0,p=m?9*s.rand()-4.5:0,f=(m?2.1+s.rand()*3.4:6.4)*(r?1.38:1),g=new be().makeScale(f*1.21,f*(m?.86:.52),f);g.setPosition(d+u,h+(m?s.rand()*4:0),c+p),a.setMatrixAt(i*11+m,g)}}s.root.add(a)}function Y0(s,e){const t=new O,a=new O;for(const o of ea){s.spin(t,s.stone,3*o,0,0,[[0,-2],[.59,-.41],[.7,0],[.7,.32],[.49,.54],[.35,5.3],[.62,5.66],[.62,6],[0,6]],12);for(const r of[.27,.63,5.35,5.78])s.ring(t,s.brass,r===.63||r===5.35?.49:.68,.092,3*o,r,0).rotation.x=yt/2}for(let o=0;o<17;o++){const r=yt*(o+.5)/17,n=s.bevel(t,o===8?s.brass:s.stone,o===8?1.38:.93,.52,1.05,3*_a(r),6+3*ut(r),0);n.rotation.z=r}s.ring(t,s.brass,2.38,.096,0,6,0,yt),s.ring(t,s.gold,2.26,.029,0,6,0,yt),s.ring(t,s.brass,.86,.06,0,7.3,0),s.put(t,s.gold,new Qe(.22),0,7.3,0).scale.y=2.34,s.bevel(t,s.stone,7.94,.43,2.38,0,0,0,.11),s.bevel(t,s.brass,8,.08,2.44,0,-.17,0),s.bevel(a,s.stone,2.83,.38,1.06,0,0,0,.1),s.bevel(a,s.brass,2.69,.13,.98,0,-.22,0);const i=[];for(const o of ea)if(e)for(const r of ea)i.push([o*11,5,34*r,o*r*.21,1.34],[o*34,5,11*r,o*r*1.36,1.34]);else for(let r=0;r<4;r++)i.push([19*o,5+2*_a(r+o),r*16-7,-.51*o,1.2]);s.repeat(s,t,i.length,(o,r,n)=>{const[l,d,c,h,m]=i[r];o.position.set(l,d+.31*ut(.32*n+r),c),o.scale.setScalar(m),o.rotation.y=h}),s.repeat(s,a,9*i.length,(o,r,n)=>{const[l,d,c,h,m]=i[Math.floor(r/9)],u=r%9+1,p=(e?Math.sign(-l*ut(h)-c*_a(h)):1)*(1.61+u*1.52);o.position.set(l+p*ut(h),d-(d-.94)*u/9+.22*ut(n*.51+r*.7),c+p*_a(h)),o.scale.setScalar(m*.85),o.rotation.set(0,h,.07*ut(r+n*.45))})}function X0(s,e){const t=s.shader(`${qn}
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
    gl_FragColor=vec4(max(c,vec3(0.)),min(.94,.31+.36*rim+bevel+corners+.29*flare)*exp(-dist*.009));`,"local=p;"+Ui,"alpha","varying vec3 local;");t.forceSinglePass=!0;const a=new O,i=new _t;i.moveTo(0,4),i.lineTo(-Math.sqrt(12),-2),i.lineTo(Math.sqrt(12),-2),i.closePath(),s.put(a,t,new Ht(i,{depth:2.68,bevelEnabled:!1}),0,0,-1.34),s.repeat(s,a,e.length,(o,r,n)=>{const[l,d,c,h,m]=e[r];o.position.set(l,d+.32*ut(.29*n+r),c),o.rotation.set(.16*ut(r),h+.14*n,.17*_a(r+.12*n),"YXZ"),o.scale.setScalar(1.18*m)})}function K0(s,e,t){const a=s.shader(`${Ls}
    float stripe=n(vec2(v.x*34.+.021*t,v.y*.33));
    vec3 band=.51+.49*cos(v.x*${t?"13.":"7.1"}+vec3(0.,2.1,4.2));
    vec3 light=mix(vec3(.29,.64,1.),band,heat);
    float soft=sin(3.1415926*v.x);
    float ends=smoothstep(0.,.39,v.y)*(1.-smoothstep(.72,1.,v.y));
    gl_FragColor=vec4(light,soft*soft*ends*(.19+.31*stripe)*exp(-dist*.021));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    side/=max(.001,length(side));
    p=centre+side*p.x*(6.-3.8*v.y);
    p.y-=centre.y*(1.-v.y);
    p.x-=sign(centre.x)*(1.-v.y)*4.3;`,"add");a.forceSinglePass=!0;const i=new we(new N(1,1),a,e.length);e.forEach(([o,r,n],l)=>i.setMatrixAt(l,new be().makeTranslation(o,r,n))),i.frustumCulled=!1,s.root.add(i)}function Z0(s,e,t){const a=s.shader(`${Ls}
    vec2 q=v-.5;
    float r=length(q);
    float silk=exp(-abs(r-.17)*39.)*smoothstep(.4,1.,cos(11.*bearingAngle(q)));
    float star=2.4*exp(-r*r*620.)+.43*exp(-r*9.);
    vec3 light=${t?"mix(vec3(.06,.91,1.),pearl,.29)":"gilt"};
    gl_FragColor=vec4(light,(star+${t?"0.":".27"}*silk)*life*exp(-.027*dist));`,`
    float id=float(gl_InstanceID);
    float h=fract(id*.618034+t*(.014+.007*sin(id)));
    life=smoothstep(0.,.13,h)*(1.-smoothstep(.79,1.,h));
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.61*vec2(sin(id+t*.31),cos(id+t*.19));
    centre.y+=h*17.;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");a.side=Pe;const i=new we(new N(1,1),a,840);for(let o=0;o<i.count;o++){const r=ea[o%2]*((e?8:11)+s.rand()*21),n=e?ea[(o>>1)%2]*(8+s.rand()*24):s.rand()*68-12,l=.42+s.rand()*.92;i.setMatrixAt(o,new be().makeScale(l,l,l).setPosition(r,.12,n))}i.frustumCulled=!1,s.root.add(i)}const{PI:_s,sin:da,cos:la}=Math,gs=_s*2,Is=[-1,1],Ho="p=(instanceMatrix*vec4(p,1.)).xyz;",La=`
  float heat=smoothstep(.28,.9,H);
  vec3 flame=mix(vec3(.51,.76,1.),vec3(1.,.39,.064),heat);
  vec3 pearl=mix(vec3(.79,.91,1.),vec3(1.,.76,.39),heat);`,Q0=`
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
  c+=sea*.29*stripe*stripe*smoothstep(.01,.39,y)*(1.-windowLight);`,J0=`
  vec3 axis=normalize(vec3(0.,.306,-1.));
  float r=length(d-axis)/.165;
  vec3 moon=mix(vec3(.64,.83,1.),vec3(1.,.61,.215),heat);
  vec3 c=vec3(.002,.003,.025)+vec3(.045,.048,.155)*exp(-y*4.2);
  vec2 grid=dome*106., cell=floor(grid);
  vec2 star=fract(grid)-.16-.68*vec2(hash(cell-7.),hash(cell+3.));
  float size=hash(cell);
  c+=pearl*smoothstep(.86,1.,size)*exp(-dot(star,star)*121.)*2.;
  float limb=abs(r-1.);
  c+=moon*(.39*exp(-limb*3.)+.13*exp(-limb*.82)+.7*exp(-limb*49.));
  if(r<1.01){
    vec2 uv=vec2(d.x,dot(d,vec3(0.,-axis.z,axis.y)))/.165;
    uv*=1.+.32*r*r;
    float maria=.56*n(uv*3.)+.29*n(uv*8.)+.15*n(uv*32.);
    vec2 spot=uv*7., centre=fract(spot)-.5;
    float crater=length(centre)-.3*hash(floor(spot));
    float relief=.13*exp(-abs(crater)*51.)-.11*(1.-smoothstep(-.09,.0,crater));
    vec3 disc=moon*(1.44+.95*smoothstep(.32,.68,maria)+relief+.4*exp(-limb*14.));
    c=mix(c,disc,1.-smoothstep(.991,1.008,r));
  }
  vec2 cloud=vec2(d.x*3.+d.z*2.+t*.004,y*41.+1.8*n(dome*6.));
  float silk=smoothstep(.58,.93,.68*n(cloud)+.32*n(cloud*3.))*exp(-y*4.);
  c=mix(c,vec3(.17,.14,.27)+moon*.41*exp(-limb),silk*.67);
  // Only the submerged Reflector camera sees the broken column of moonlight.
  if(cameraPosition.y<0. && d.z<0.){
    float glitter=n(vec2(d.x*17.,y*184.-.46*t));
    c+=moon*2.9*smoothstep(.35,.91,glitter)*exp(-abs(d.x)*8.-abs(y-.24)*3.2);
  }`;function ed(s,e){const t=s==="coral_glass_reef";if(!t&&s!=="sunlit_paper_lantern_sea")return;const a=new D,i={color:t?741994:4798045,density:t?.022:.014,background:t?465218:592169,sunPosition:[-3,t?15:7,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new D,waterGlow:new D},o=`${La}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t?Q0:J0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`;function r(n){const l=[],d=[];for(const f of Is)if(e)for(const g of Is)l.push([f*11.7,g*19,f*g*.45,1.1],[f*19,g*11.7,f*g*1.12,1.1]),d.push([f*15,g*34,f*g*.32,1.31],[f*34,g*15,f*g*1.25,1.31],[f*31,g*31,f*g*.78,1.39]);else for(let g=0;g<5;g++){const v=42-g*13;l.push([f*(g===2?15:11.4),v,-f*.59,1+.12*da(g+f)]),d.push([f*(g===4?15:25),v-12,-f*(g===4?.31:.88),1.27+.21*la(g)])}t?(td(n,l),ad(n,e,l,d),sd(n,l.concat(d))):(id(n,l),od(n,d),rd(n,e));const c=new D,h=new D,m=new D,p=[[a,t?1583202:2505063,i.color],[c,12310783,t?10092525:16760182],[h,11322623,t?6934510:11974891],[m,3357035,t?11421042:9520198],[n.stone.color,7571624,t?3695476:5583415],[n.basalt.color,2635356,t?1585218:2496812],[n.brass.color,12244991,14850636],[n.brass.emissive,1320779,4856067],[n.gold.color,11526143,16755527],[i.waterTint,11324159,t?10020844:16767690],[i.waterGlow,923962,t?338496:1051427]].map(([f,g,v])=>[f,new D(g),new D(v)]);return f=>{const g=te.smoothstep(f,.28,.9);for(const[v,b,x]of p)v.lerpColors(b,x,g);n.gold.color.multiplyScalar(2.6),i.sunColor=c.getHex(),i.hemiSky=h.getHex(),i.hemiGround=m.getHex(),i.sunIntensity=1.72+g*.58,i.hemiIntensity=t?1.32:1.04}}return{sky:o,fog:i,haze:a,build:r}}function Vi(s,e,t){s.batch(e);const a=t.map(([i,o,r,n])=>new be().makeRotationY(r).scale(new J(n,n,n)).setPosition(i,0,o));for(const i of e.children)if(i instanceof Q){const o=new we(i.geometry,i.material,t.length);a.forEach((r,n)=>o.setMatrixAt(n,r)),s.root.add(o)}}function td(s,e){const t=new O;for(const o of Is){s.spin(t,s.brass,3.54*o,0,0,[[.68,-.2],[.6,.64],[.29,1.1],[.14,3.8],[.22,4.2],[0,4.2]],12);for(const[r,n,l]of[[s.brass,.13,0],[s.gold,.024,.13]])s.wire(t,r,n,[3.54*o,.4,l],[4*o,3,l],[3.6*o,5.1,l],[2*o,7.23,l],[0,8,l]);s.ring(t,s.gold,.52,.034,o*3.54,.79,0).rotation.x=_s/2}s.wire(t,s.brass,.08,[-3.54,4.2,0],[-2.85,4.49,.18],[-2.11,4.2,.34]);function a(o){const r=3.54*Math.exp(-.164*o);return new J(r*la(o),4.2+r*da(o),.34*da(o*.5))}const i=new va(Array.from({length:105},(o,r)=>a(r*_s/20)));s.put(t,s.brass,new Wt(i,142,.108,8)),s.put(t,s.gold,new Wt(i,142,.027,5),0,0,.104);for(let o=0;o<31;o++){const r=o*.32,n=a(r),l=a(r+gs),d=n.clone().lerp(l,.52).add(new J(-da(r),la(r),.34).multiplyScalar(.69*Math.exp(-.16*r)));s.put(t,s.brass,new Wt(new Ol(n,d,l),6,.038,5))}s.ball(t,s.gold,.21,0,4.2,0),Vi(s,t,e)}function ad(s,e,t,a){const i=new O,o=[];for(const[h,m,u,p]of t)o.push([h,m,u+.31,p*.91],[h+Math.sign(h)*4,m+3,u-.82,p*.63]),e&&Math.abs(h)<Math.abs(m)&&o.push([Math.sign(h)*10,Math.sign(m)*10,u+.52,.74]);for(const[h,m,u,p]of a)o.push([h,m,u,p*1.52]);const r=s.shader(`${La}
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
     gradient=mat3(instanceMatrix)*normal;`+Ho,"alpha","varying vec3 gradient; varying float seed;");r.forceSinglePass=!0;const n=new N(1,1,66,13),{position:l,uv:d}=n.attributes;function c(h,m){const u=2.55*(h-.5),p=la(h*gs*11),f=.21+m*(4.68+.21*p+.44*da(18*h)+.36*la(u*3));return[f*da(u)*.78,.23+f*la(u),-.66+m*(.44*p+.67*da(u*5))]}for(let h=0;h<l.count;h++){const[m,u,p]=c(d.getX(h),d.getY(h));l.setXYZ(h,m,u,p)}n.computeVertexNormals(),s.put(i,r,n);for(let h=0;h<=11;h++){const m=h/11,[u,p,f]=c(m,1);s.put(i,s.gold,new Ei(.081),u,p,f),s.put(i,r,new Wt(new va([0,.3,.6,.81,1].map(g=>new J(...c(m+.025*da(8*g+h)*(1-g),g)))),9,.056,5))}for(let h=0;h<3;h++){const m=s.group(i,(h-1)*1.58,0,1.31+.46*la(h));m.rotation.z=(1-h)*.37,m.scale.setScalar([.78,1,.59][h]);const u=s.spin(m,r,0,0,0,[[.6,0],[.26,.46],[.28,1.2],[.54,1.81],[1.04,2.14],[1.09,2.44],[.91,2.51]],40),p=u.geometry.attributes.position;for(let f=0;f<p.count;f++){const g=p.getY(f),v=la(10*gs*u.geometry.attributes.uv.getX(f))*g*.064;p.setXYZ(f,p.getX(f)*(1+v),g+v,p.getZ(f)*(1+v))}u.geometry.computeVertexNormals(),s.ball(m,s.gold,.3,0,2.19,0);for(let f=0;f<10;f++)s.put(m,s.gold,new Ei(.052),1.06*da(f*gs/10),2.68,1.06*la(f*gs/10))}Vi(s,i,o)}function sd(s,e){const t=s.shader(`${La}
    float stripe=n(vec2(v.x*23.+t*.046,v.y*.56));
    float soft=sin(3.14159*v.x)*sin(3.14159*v.y);
    vec3 light=mix(vec3(.31,.44,1.),vec3(.16,.91,1.),heat);
    gl_FragColor=vec4(light,soft*soft*(.064+.36*stripe*stripe)*exp(-dist*.022));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    p=centre+side/max(.001,length(side))*p.x*(6.-4.*v.y);
    p.y=26.*v.y;
    p.x-=sign(centre.x)*3.4*v.y;`,"add");t.forceSinglePass=!0;const a=s.shader(`${La}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");a.side=Pe;for(const i of[t,a]){const o=i===t?1:48,r=new we(new N(1,1),i,e.length*o);e.forEach(([n,l],d)=>{for(let c=0;c<o;c++){const h=.09+.29*s.rand()**3,m=c%2?1.64:-1.64;r.setMatrixAt(d*o+c,new be().makeScale(h,h,h).setPosition(n+(o===1?0:m+.67*s.rand()),0,l+(o===1?0:2+s.rand())))}}),r.frustumCulled=!1,s.root.add(r)}}function id(s,e){const t=new O,a=s.shader(`${La}
    vec3 silk=mix(vec3(.073,.135,.32),vec3(.66,.042,.009),heat);
    vec3 eye=cameraPosition-p;
    vec3 ray=reflect(-eye/max(.001,length(eye)),face/max(.001,length(face)));
    vec3 c=silk*(.36+.7*abs(face.z))+pearl*.43*exp(-abs(ray.y-.42)*28.);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00028)),1.);`,"face=mat3(instanceMatrix)*normal;"+Ho,"solid","varying vec3 face;");s.ring(t,a,3.54,.33,0,3.19,0);for(const i of Is){s.ring(t,s.brass,3.54,.053,0,3.19,i*.328),s.spin(t,a,3.59*i,0,0,[[.42,-.22],[.42,.51],[.23,.68],[.19,6.38],[.35,6.47],[.35,6.74]],16);for(const o of[.42,.65,5.63,6.43])s.ring(t,s.brass,o<1?.39:.26,.066,i*3.59,o,0).rotation.x=_s/2;s.wire(t,s.gold,.015,[i*2.83,6.83,0],[i*2.83,5.59,0]),s.spin(t,s.gold,i*2.83,5.61,0,[[0,-.52],[.24,-.38],[.31,0],[.24,.38],[0,.51]],12)}for(const[i,o,r]of[[s.basalt,.21,7.14],[a,.15,6.81],[s.gold,.033,6.65]])s.wire(t,i,o,[-4.91,r+.61,0],[-3.4,r+.13,0],[0,r,0],[3.4,r+.13,0],[4.91,r+.61,0]).scale.z=2.3;Vi(s,t,e)}function od(s,e){const t=new O,a=s.shader(`${La}
    vec2 grid=fract(v*vec2(16.,6.));
    float bars=min(grid.x,grid.y);
    float pane=smoothstep(.018,.087,bars);
    float candle=exp(-length(vec2(fract(4.*v.x)-.5,v.y-.32))*3.8);
    float shade=.56+.44*sin(13.*v.x+.4*sin(.41*t+p.z));
    vec3 c=flame*(.28+1.63*candle+.44*shade)*(.14+.86*pane);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00046)),1.);`,Ho,"solid");function i(o,r,n,l,d,c){s.put(t,s.basalt,new ne(l,d,c),o,r,n)}i(0,1.43,0,8.52,.42,8.52);for(let o=0;o<4;o++){const r=s.group(t,0,0,0,o*_s/2);s.put(r,a,new N(6.6,2.52),0,3,3.29);for(let n=-2;n<=2;n++)s.put(r,s.basalt,new ne(.185,5.41,.2),n*1.65,2.34,3.37),s.put(r,s.basalt,new ne(.1,.88,.1),n*1.95,2,4.07);for(const n of[2.4,4.23,4.61])s.put(r,s.basalt,new ne(8.35,.15,.19),0,n,n===2.4?4.07:3.72)}for(const o of[0,1]){const r=s.group(t,0,4.48+o*2.02,0);r.scale.setScalar(o?.59:1);const n=new ne(2,1,2,12,6,12),l=n.attributes.position;for(let d=0;d<l.count;d++){const c=l.getX(d),h=l.getZ(d),m=l.getY(d)+.5,u=5.13-m*4.86;l.setXYZ(d,c*(u+1.57*m),2.29*m*m+.69*(c*h)**4*(1-m),h*u)}n.computeVertexNormals(),s.put(r,s.basalt,n);for(let d=0;d<4;d++){const c=s.group(r,0,0,0,d*_s/2);s.wire(c,s.brass,.07,[-5.13,.69,5.13],[-3,.08,5.13],[0,0,5.13],[3,.08,5.13],[5.13,.69,5.13])}}s.spin(t,s.brass,0,7.77,0,[[.37,0],[.19,.25],[.26,.46],[.12,.72],[0,1.74]],12),Vi(s,t,e)}function rd(s,e){const t=`
    float id=float(gl_InstanceID);
    float phase=id*2.39996;
    float scale=length(instanceMatrix[0].xyz);
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.29*vec2(sin(t*.19+phase),cos(t*.16+phase));
    centre.y+=.038*sin(t*.71+phase)*scale;
    glow=(1.+.09*sin(phase+t*1.71))*exp(-length(cameraPosition-centre)*.023);`,a=s.shader(`${La}
    vec2 q=abs(v-.5);
    float frame=max(q.x,q.y);
    float edge=smoothstep(.437,.474,frame);
    float fibre=.92+.18*n(v*vec2(41.,78.));
    float wick=exp(-length(v-vec2(.5,.31))*5.);
    float ribs=smoothstep(.91,1.,cos(v.y*50.265));
    vec3 light=(flame*(1.68+3.1*wick)+pearl*wick)*glow*fibre*(1.-.24*ribs);
    vec3 c=mix(light,vec3(.032,.014,.028),max(edge,cap));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00029)),1.);`,t+"cap=abs(normal.y);p=centre+mat3(instanceMatrix)*p;","solid","varying float glow,cap;"),i=s.shader(`${La}
    float r=length(v-.5);
    gl_FragColor=vec4(flame,glow*(.71*exp(-r*9.)+.36*exp(-r*r*38.)));`,t+"p=centre+vec3(0.,.44*scale,0.)+transpose(mat3(viewMatrix))*p*scale;","add","varying float glow;");i.side=a.side=Pe;const o=192,r=new we(new ne(.58,.87,.58).translate(0,.41,0),a,o),n=new we(new N(3.69,3.69),i,o);for(let l=0;l<o;l++){const d=Is[l%2],c=Math.floor(l/12),h=Math.floor(l/2)%6,m=e?Is[c%2]*(8.1+3.9*Math.floor(c/2)+2*s.rand()):4.28*c-13+2.6*s.rand(),u=(e?8.1:s.stairs&&Math.abs(m-16)<6?11:7.8)+h*4.8+3*s.rand(),p=.54+.76*s.rand(),f=new be().makeRotationY(gs*s.rand());f.scale(new J(p,p,p)).setPosition(u*d,0,m),r.setMatrixAt(l,f),n.setMatrixAt(l,f)}s.root.add(r,n)}const{PI:Xt,sin:Qt,cos:Ms}=Math,$n=2*Xt,rs=[-1,1],at=J,Go="p=(instanceMatrix*vec4(p,1.)).xyz;",Os=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.48,.73,1.),vec3(1.,.51,.135),heat);
  vec3 pearl=mix(vec3(.76,.93,1.),vec3(1.,.81,.58),heat);`,nd=`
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
  c+=pearl*(1.26*exp(-limb*419.)+hoop*step(.0,dot(d,axis))*max(step(orbit.y,0.),step(.105,r)));`,ld=`
  vec3 c=vec3(.006,.006,.038)+vec3(.075,.067,.21)*exp(-y*4.);
  float a=bearingAngle(d.xz);
  vec2 lines=abs(sin(vec2(a*12.)+vec2(1.,-1.)*y*19.));
  c+=gilt*.48*exp(-min(lines.x,lines.y)*19.-y*6.);
  float split=smoothstep(.004,.012,abs(d.x));
  float ring=length(dome)-.69+.043*sign(d.x);
  float inlay=exp(-abs(ring)*382.)+.38*exp(-abs(ring-.018)*648.);
  float etch=exp(-abs(sin(a*96.))*7.-abs(ring+.022)*51.);
  c+=gilt*split*(1.74*inlay+.39*etch+.44*exp(-abs(ring)*24.));
  c+=pearl*exp(-abs(d.x)*371.-abs(d.z)*1.8)*y*1.8;`;function cd(s,e){const t=s==="amber_sakura_observatory";if(!t&&s!=="kaleido_mirror_sanctum")return;const a=new D,i={color:t?12941696:4798047,density:t?.017:.014,background:592161,sunPosition:[-3,8,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new D,waterGlow:new D},o=`${Os}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t?nd:ld}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.116,y)),1.);`;function r(n){const l=[];for(const p of rs)if(e)for(const f of rs)l.push([p*14,f*21,p>0?Xt:0],[p*21,f*14,f*Xt/2]);else for(let f=0;f<5;f++){const g=40-f*12+(n.stairs?1.55*Qt(f*Xt/2):0);l.push([p*(f===2&&n.stairs?17.6:14),g,p>0?Xt:0])}t?(dd(n,l),md(n,e)):(ud(n,l),fd(n,l));const d=new D,c=new D,h=new D,u=[[a,2637428,i.color],[d,12310783,t?16760204:16768936],[c,11322623,t?16370655:11315425],[h,3357035,t?12407648:6895468],[n.stone.color,7769262,t?7357005:3418436],[n.basalt.color,2306905,t?4334901:1446702],[n.brass.color,12244991,14850636],[n.brass.emissive,1320779,4856067],[n.gold.color,11526143,16759133],[i.waterTint,11853055,t?16766409:16770780],[i.waterGlow,726326,t?2952227:1050913]].map(([p,f,g])=>[p,new D(f),new D(g)]);return p=>{const f=te.smoothstep(p,.28,.9);for(const[g,v,b]of u)g.lerpColors(v,b,f);n.gold.color.multiplyScalar(2.6),i.sunColor=d.getHex(),i.hemiSky=c.getHex(),i.hemiGround=h.getHex(),i.sunIntensity=1.74+f*.66,i.hemiIntensity=1.14}}return{sky:o,fog:i,haze:a,build:r}}function zs(s,e,t,a){const i=new we(e,t,a.length);a.forEach((o,r)=>i.setMatrixAt(r,o)),i.frustumCulled=!1,s.root.add(i)}function dd(s,e){const t=s.shader(`${Os}
    vec3 face=gradient/max(.001,length(gradient));
    float grain=n(vec2(v.x*31.,v.y*6.))+.38*n(v*67.);
    float snow=smoothstep(.08,.54,face.y+.32*(grain-.6))*(1.-heat);
    vec3 wood=vec3(.022,.008,.016)*(.38+grain)+gilt*.12*max(0.,face.y);
    vec3 c=mix(wood,pearl*(.29+grain*.48),snow);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00036)),1.);`,"gradient=normal;","solid","varying vec3 gradient;"),a=new O,i=[],o=[],r=[];for(const[n,l,d]of e){let c=function(g,v,...b){const x=new va(b),w=new Wt(x,b.length*3,1,8),{position:y,uv:M}=w.attributes,C=new at;for(let T=0;T<y.count;T++){const z=M.getX(T),k=x.getPointAt(z),S=v+(g-v)*(1-z)**1.4;C.fromBufferAttribute(y,T).sub(k).multiplyScalar(S*(1+.11*Qt(M.getY(T)*19+z*5))).add(k),y.setXYZ(T,C.x,C.y,C.z)}w.computeVertexNormals(),s.put(h,t,w)};const h=s.group(a,n,0,l,d),m=s.rand()*1.7;h.updateMatrix();for(let g=0;g<7;g++){const v=g*$n/7,b=Ms(v),x=Qt(v);c(.66,.09,new at(.45*b,1.52,.47*x),new at(1.44*b,.51,1.46*x),new at(3*b,-.31,3*x))}const u=new at(-.59,3.8,.26),p=new at(2.32,6.65+m,-.47),f=new at(4.96,7.23+m,.21);c(1.61,.12,new at(0,-.52,0),new at(.39,1.71,-.1),u,new at(.08,5.51,.17),p,f,new at(6,9.05+m,0)),r.push(f.clone().applyMatrix4(h.matrix));for(let g=0;g<9;g++){const v=g*2.4,b=g<4?u:g<7?p:f,x=new at(g>=7?5.9:1+4.92*Ms(v),6.32+g*.52+m,4.41*Qt(v)+s.rand()-.5),w=b.clone().lerp(x,.58).add(new at(-.67,.88,s.rand()-.48));c(g<4?.53:.29,.054,b,w,x);for(const y of rs){const M=x.clone().add(new at(-1.32*s.rand(),y*.84,y*(1+s.rand())));c(.15,.021,w,x.clone().lerp(M,.5),M),M.applyMatrix4(h.matrix);const C=1.43+.81*s.rand();i.push(new be().makeScale(C,.56*C,C).setPosition(M));for(let T=0;T<72;T++){const z=s.rand()*2-1,k=C*Math.sqrt(1-z*z),S=T*2.4,_=.16+.39*s.rand();o.push(new be().makeScale(_,_,_).setPosition(M.x+k*Ms(S),M.y+z*C*.56,M.z+k*Qt(S)))}}}}s.batch(a),s.root.add(a),hd(s,i,o),pd(s,r)}function hd(s,e,t){const a=`${Os}
    vec3 blush=mix(vec3(.32,.68,1.),vec3(1.,.092,.235),heat);
    vec3 ivory=mix(vec3(.84,.97,1.),vec3(1.,.72,.59),heat);`,i=s.shader(`${a}
    float grain=n(p.xz*4.8+p.y*2.);
    float lit=clamp(.27+.5*height+.5*grain,.0,1.);
    vec3 c=mix(blush*.36,ivory*1.25,lit*lit);
    gl_FragColor=vec4(mix(haze,c,exp(-.00046*dist*dist)),.54+.43*grain);`,"height=p.y;p*=.91+.08*sin(p.x*11.+p.z*8.);"+Go,"alpha","varying float height;");i.side=Pe,zs(s,new Ei(1,2),i,e);const o=s.shader(`${a}
    vec2 q=v*2.-1.;
    float r=length(q), a=bearingAngle(q)+seed*6.28;
    float lobe=mix(.56+.36*cos(6.*a),.73+.19*cos(5.*a),heat);
    float edge=1.-smoothstep(lobe-.12,lobe+.07,r);
    vec3 c=mix(blush,ivory,.62*seed+.38*r)+pearl*exp(-r*9.);
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),edge*.88);`,`
    seed=fract(float(gl_InstanceID)*.61803);
    p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float seed;");o.side=Pe,zs(s,new N,o,t)}function pd(s,e){const t=new O;s.wire(t,s.brass,.028,[0,1.58,0],[0,3.54,0]),s.ring(t,s.brass,1.62,.092),s.ring(t,s.gold,1.51,.021),s.ring(t,s.brass,1.44,.064).rotation.y=1.13,s.ring(t,s.gold,1.38,.023).rotation.x=.93,s.ring(t,s.brass,1.21,.045).rotation.set(1.34,.04,-.54,"ZXY"),s.spin(t,s.brass,0,0,0,[[0,-2.14],[.16,-1.72],[.037,-1.49],[.037,1.52],[.18,1.69],[0,2.1]],12);for(let a=0;a<48;a++){const i=a*$n/48;s.put(t,s.gold,new ne(.032,a%4?.086:.24,.049),1.46*Qt(i),1.46*Ms(i),0).rotation.z=-i}s.ball(t,s.gold,.26,0,0,0),s.ball(t,s.gold,.12,0,-2.11,0),s.repeat(s,t,e.length,(a,i,o)=>{a.position.copy(e[i]),a.position.y-=3.52,a.rotation.y=.85*i+o*.086+.16*Qt(.26*o+i)})}function md(s,e){const t=s.shader(`${Os}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float fade;");t.side=Pe;const a=Array.from({length:1152},(i,o)=>{const r=e?rs[o%2]*(8+22*s.rand()):58*s.rand()-10,n=s.stairs&&Math.abs(r-16)<7?11:7.3,l=rs[(o>>1)%2]*(n+(e?21:10)*s.rand()),d=.085+.15*s.rand();return new be().makeScale(d,d,d).setPosition(l,0,r)});zs(s,new N,t,a)}const Wn=`${Os}
  vec3 eye=(cameraPosition-p)/max(.001,length(cameraPosition-p));
  vec3 face=gradient/max(.001,length(gradient));
  vec3 ray=reflect(-eye,face);
  float a=bearingAngle(ray.xz);
  float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
  float panels=abs(sin(a*3.+.54*cos(a*5.)));
  float strip=exp(-panels*7.-abs(ray.y-.41)*4.2);
  float halo=exp(-abs(ray.y-.36+.037*sign(ray.x))*43.);
  float horizon=exp(-abs(ray.y)*13.);
  float shine=pow(max(0.,dot(ray,vec3(-.44,.72,-.535))),94.);
  vec3 studio=vec3(.009,.014,.049)+vec3(.25,.36,.67)*max(0.,ray.y);
  studio+=pearl*(.58*horizon+2.2*strip+halo)+vec3(.21,.17,.22)*max(.0,-ray.y);`;function ud(s,e){const t=new O,a=[],i=s.shader(`${Wn}
    vec2 q=vec2(local.x,max(0.,local.y-7.6));
    float radius=length(q);
    float depth=fract(radius*.92+.18*ray.x);
    float arch=exp(-abs(depth-.5)*53.);
    vec3 c=studio*.32+gilt*(.35*arch+.58*strip)+pearl*.17*rim;
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),1.);`,"local=p;gradient=mat3(instanceMatrix)*normal;"+Go,"solid","varying vec3 gradient,local;"),o=new _t;o.moveTo(-3.4,-.23),o.lineTo(-3.4,7.6),o.absarc(0,7.6,3.4,Xt,0,!0),o.lineTo(3.4,-.23),s.put(t,i,new Ht(o,{depth:.12,bevelSize:.14,bevelThickness:.14,bevelSegments:1}));for(const[l,d,c]of[[s.basalt,3.93,.48],[s.brass,3.53,.125],[s.gold,3.36,.027],[s.brass,4.42,.09]]){s.ring(t,l,d,c,0,7.6,0,Xt);for(const h of rs)s.bevel(t,l,2*c,7.8,2*c,h*d,3.7,0,c*.39)}for(const l of rs)s.spin(t,s.brass,3.93*l,0,0,[[.8,-.25],[.8,.37],[.54,.56],[.54,.74],[0,.74]],12),s.bevel(t,s.gold,.028,7,.035,l*3.93,4,.49);for(let l=0;l<31;l++){const d=Xt*l/30-Xt/2;s.bevel(t,s.brass,.09,l%5?.28:.72,.19,3.97*Qt(d),7.6+3.97*Ms(d),.44).rotation.z=-d}const r=[];for(const[l,[d,c,h]]of e.entries()){const m=new be().makeRotationY(h+Xt/2+.24*Qt(l*2.3)).setPosition(d,0,c);a.push(m);for(let u=0;u<27;u++){const p=new at((s.rand()-.5)*12,0,-2-s.rand()*5).applyMatrix4(m);r.push(new be().makeScale(.16,12+18*s.rand(),1).setPosition(p))}}s.batch(t);for(const l of t.children)l instanceof Q&&zs(s,l.geometry,l.material,a);const n=s.shader(`${Os}
    float y=sin(v.y*3.14159), x=abs(v.x-.5);
    float beam=exp(-x*16.)+.13*exp(-x*5.);
    gl_FragColor=vec4(gilt,y*beam*(.78+.22*sin(t*.4+p.x))*exp(-dist*.021));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    p=centre+.16*p.x*side/max(.001,length(side));
    p.y=v.y*instanceMatrix[1].y;`,"add");n.forceSinglePass=!0,zs(s,new N,n,r)}function fd(s,e){const t=s.shader(`${Wn}
    vec3 mercury=mix(vec3(.13,.33,.79),vec3(.8,.96,1.),seed);
    vec3 champagne=mix(vec3(1.,.49,.082),vec3(1.,.89,.71),smoothstep(.29,.55,seed));
    vec3 opal=.64+.33*cos(vec3(.48,2.6,4.8)+rim*6.+ray.y*2.);
    vec3 alloy=mix(mercury,mix(champagne,opal,smoothstep(.62,.85,seed)),heat);
    vec3 c=alloy*(studio*1.89+.027)+pearl*(shine*3.8+.79*rim*rim*rim);
    c+=alloy*.38*exp(-abs(ray.y+.55)*11.);
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),1.);`,`
    float id=float(gl_InstanceID);
    seed=fract(id*.61803);
    gradient=normal;
    ${Go}
    p.y+=.23*sin(.46*t+id*.53)+.071*cos(.83*t-id*.26);`,"solid","varying vec3 gradient; varying float seed;");t.side=Pe;const a=[];for(const[i,[o,r,n]]of e.entries()){const l=new be().makeRotationY(n).setPosition(o,0,r);for(let d=0;d<26;d++){const c=d*.54,h=1.56*Math.exp(.05*c),m=(d%6===0?.73:.15+.21*s.rand())*(.87+.28*s.rand()),u=c+i*2.4,p=new at(4.52+h*Ms(u),1.23+d*.409,1.55*h*Qt(u)).applyMatrix4(l);a.push(new be().makeScale(m,m,m).setPosition(p))}}zs(s,new Ne(1,24,16),t,a)}const{PI:ct,sin:pt,cos:Za}=Math,gd=ct*2,Bt=[-1,1],za="p=(instanceMatrix*vec4(p,1.)).xyz;",ta=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.44,.76,1.),vec3(1.,.60,.18),heat);
  vec3 pearl=mix(vec3(.78,.94,1.),vec3(1.,.88,.66),heat);`,Uo=`
  vec2 grid=dome*145., cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell-7.),hash(cell+42.));
  float starlight=smoothstep(.86,1.,hash(cell))*exp(-dot(delta,delta)*83.);`,vd=`
  vec3 ember=mix(vec3(.24,.56,.98),vec3(1.,.31,.052),heat);
  vec3 night=mix(vec3(.011,.026,.097),vec3(.044,.018,.062),heat);
  vec3 pole=normalize(vec3(-.058,.312,-1.));
  vec3 east=normalize(cross(pole,vec3(0,1,0)));
  vec2 q=mat2(.966,-.259,.259,.966)*vec2(dot(d,east),dot(d,cross(east,pole)))/max(.1,dot(d,pole));
  float r=length(q), edge=abs(r-.184), mu=dot(d,pole);
  vec3 extinction=exp(-mix(vec3(.12,.22,.46),vec3(.075,.24,.63),heat)/(y+.072));
  vec3 c=night+extinction*(.52+.48*mu*mu)*exp(-4.3*y)+ember*exp(-6.*y);
  float az=bearingAngle(q), rays=.74+.26*n(q*53.+t*.04);
  c+=mix(ember,gilt,.32)*(.35*exp(-r*3.)+rays*exp(-edge*18.));
  float crescent=1.-smoothstep(.187,.19,length(q-vec2(.009,.004)));
  float latitude=q.y*36.-sqrt(max(0.,.034-r*r))*6.;
  vec3 bronze=night*.55+ember*(.09+.13*n(vec2(2.*q.x,latitude)))*smoothstep(-.16,.19,q.x);
  bronze+=gilt*(.43+.28*cos(az))*exp(-edge*36.);
  c=mix(bronze,c+pearl*3.2*crescent,smoothstep(.182,.185,r))+pearl*exp(-edge*355.)*2.7;
  float orbit=length(q*vec2(1.,5.7));
  float bands=smoothstep(.222,.248,orbit)*(1.-smoothstep(.372,.38,orbit));
  bands*=smoothstep(.004,.01,abs(orbit-.315))*(.48+.29*sin(orbit*307.)+.21*sin(orbit*498.));
  float wire=exp(-abs(orbit-.402)*192.)+.65*exp(-abs(orbit-.216)*233.);
  c+=max(step(q.y,0.),step(.184,r))*(gilt*bands+pearl*wire)*(1.11+.43*cos(az));
  vec3 moon=d-normalize(vec3(.223,.499,-1.));
  float limb=smoothstep(.034,.036,length(moon+vec3(-.011,-.006,0.)));
  c=mix(night+pearl*limb*1.8,c,smoothstep(.033,.036,length(moon)));
  vec2 wind=vec2(4.*d.x+1.6*d.z-.024*t,28.*y);
  wind.y+=n(dome*8.)*1.7+n(wind*.67);
  float plume=.48*n(wind)+.32*n(wind*2.6)+.2*n(wind*6.2+vec2(t*.06,0.));
  float veil=smoothstep(.28,.78,plume)*exp(-4.2*y);
  float mirror=cameraPosition.y<0.?1.:0.;
  c=mix(c,ember+gilt*plume,veil*(.84-.68*mirror)*(.34+.66*smoothstep(.15,.23,r)));
  c+=pearl*(.35+mirror*.16)*exp(-y*10.);`,Bn=`
  vec3 axes[3]=vec3[3](normalize(vec3(-.19+.078*sin(t*.11),.245+.065*cos(t*.13),-1.)),
    normalize(vec3(.199+.083*cos(t*.091),.236+.073*sin(t*.14),-1.)),
    normalize(vec3(.037+.12*sin(t*.079),.413+.05*cos(t*.09),-1.)));
  vec3 light[3]=vec3[3](mix(pearl,gilt,.53),mix(vec3(.28,.69,1.),vec3(1.,.069,.012),heat),vec3(.073,.29,1.));`,bd=`${Uo}${Bn}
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
  c+=pearl*sum*sum*.038;`,Nn=`
  float rho=length(d.xz);
  float turn=bearingAngle(d.xz)/6.283185307;
  float pixel=length(fwidth(d.xz))*.159155/max(.001,rho);`,yd=`${Uo}${Nn}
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
  c+=gilt*exp(-iris*54.)*(.6+.38*cos(turn*150.79645+t*.46))*smoothstep(.04,.1,rho);`,xd=`${Uo}${Nn}
  vec3 c=vec3(.002,.005,.021)+haze*.85*exp(-y*4.8)+pearl*starlight*.83;
  float twist=exp(-rho*5.);
  for(int j=0;j<2;j++){
    float f=float(j), count=104.+f*136.;
    float u=(turn+.055*f+twist*(1.15+.26*f)+.003*sin(y*5.+t*.13+f))*count;
    float id=mod(floor(u),count), key=hash(vec2(id,f));
    float deltaU=abs(fract(u)-.5), w=max(.014,pixel*count+fwidth(twist)*count*1.5);
    float cord=(1.-smoothstep(.0,w,deltaU))*(1.-smoothstep(.27,.65,w));
    float fall=y*4.+key*17.-t*(.047+.056*key);
    float note=exp(-abs(fract(fall)-.5)*27.);
    float flux=.35+.33*sin(fall*3.)+note*1.9;
    vec3 tone=mix(vec3(.056,.57,1.),gilt,smoothstep(.35,.68,key));
    c+=tone*(flux*cord+.081*exp(-deltaU*5.)+.019)*(.14+key*key)*smoothstep(.04,.18,rho);
  }
  float spiral=turn*7.+1.8*log(.03+rho)-.036*t;
  float foam=pow(max(0.,.5+.5*cos(6.2831853*spiral)),4.)*smoothstep(.025,.081,rho);
  c+=gilt*exp(-rho*6.)*(.42+foam*2.1)+pearl*(exp(-abs(rho-.079)*121.)+4.*exp(-rho*38.));`,Cr={dune_monolith_sea:{body:vd,sculpt:kd,fogHex:13925952,warmSun:16760436,warmWater:16764830,warmGlow:3676424},trisol_syzygy_plain:{body:bd,sculpt:Sd,fogHex:8734562,warmSun:16764830,warmWater:16045764,warmGlow:1970468},sophon_sky_lattice:{body:yd,sculpt:Md,fogHex:2374504,warmSun:11855103,warmWater:10935551,warmGlow:662582},solaris_memory_tesseract:{body:xd,sculpt:Cd,fogHex:3482689,warmSun:16765576,warmWater:16045764,warmGlow:1970468}};function wd(s,e){if(!Object.hasOwn(Cr,s))return;const{body:t,sculpt:a,fogHex:i,warmSun:o,warmWater:r,warmGlow:n}=Cr[s],l=s==="dune_monolith_sea",d=new D,c={color:i,density:l?.017:.013,background:461336,sunPosition:l?[-4,6,-12]:[2,9,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new D,waterGlow:new D},h=`${ta}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.071,y)),1.);`;function m(u){const p=[];for(const y of Bt)if(e)for(const M of Bt)p.push([y*14,M*24,Math.atan2(-y*.83,-M)],[y*24,M*14,Math.atan2(-y,-M*.83)]);else for(let M=0;M<5;M++){const C=M===2&&u.stairs?19:M===4?18:14.8;p.push([y*C,43-14*M,-y*.94])}const f=p.map(([y,M,C])=>new be().makeRotationY(C).setPosition(y,0,M));a(u,f);const g=new D,v=new D,b=new D,w=[[d,2111072,i],[g,12115199,o],[v,11060991,l?16303764:12636920],[b,2503768,l?9062434:4338260],[u.stone.color,7111332,l?9397826:4213346],[u.basalt.color,1911624,l?3679256:1580078],[u.brass.color,11720959,15246420],[u.brass.emissive,1189960,4988166],[u.gold.color,11067647,16760418],[c.waterTint,10409215,r],[c.waterGlow,529454,n]].map(([y,M,C])=>[y,new D(M),new D(C)]);return y=>{const M=te.smoothstep(y,.28,.9);for(const[C,T,z]of w)C.lerpColors(T,z,M);u.gold.color.multiplyScalar(2.6),c.sunColor=g.getHex(),c.hemiSky=v.getHex(),c.hemiGround=b.getHex(),c.sunIntensity=2.3+M*.82,c.hemiIntensity=1.15}}return{sky:h,fog:c,haze:d,build:m}}function Vo(s,e,t,a){const i=new we(e,t,a.length);a.forEach((o,r)=>i.setMatrixAt(r,o)),i.frustumCulled=!1,s.root.add(i)}function jo(s,e,t){s.batch(e);for(const a of e.children)a instanceof Q&&Vo(s,a.geometry,a.material,t)}function ci(s,e,t,a){s.repeat(s,e,t.length,(i,o,r)=>{i.matrixAutoUpdate=!1,a(i,o,r),i.updateMatrix(),i.matrix.premultiply(t[o])})}function Hn(s,e,t){const a=t?`
    float stroke=min(abs(length(q)-.59),abs(q.x)+max(0.,abs(q.y)-.9));
    float glow=1.-smoothstep(.028,.029+fwidth(stroke),stroke);`:`
    float glow=exp(-dot(q,q)*7.);`,i=s.shader(`${ta}
    vec2 q=2.*v-1.;${a}
    gl_FragColor=vec4(mix(gilt,pearl,seed)*2.,glow*fade*exp(-.00035*dist*dist));`,`
    float id=float(gl_InstanceID);
    seed=fract(id*.618);
    float age=fract(id*.373+t*(.034+.011*seed));
    float a=age*8.+floor(seed*4.)*1.57+sin(id)*.29+t*.18;
    fade=sin(age*3.14159);
    vec3 stream=vec3((3.+seed*2.)*cos(a),.7+age*12.+.48*sin(id),3.+2.6*sin(a));
    p=(instanceMatrix*vec4(stream,1.)).xyz+transpose(mat3(viewMatrix))*p*(.55+seed);`,"add","varying float fade,seed;"),o=t?.26:.16;Vo(s,new N(o,o),i,Array.from({length:e.length*(t?25:128)},(r,n)=>e[n%e.length]))}function kd(s,e){const t=new O,a=s.group(t,0,1.3,0);a.rotation.x=-.105;const i=s.shader(`${ta}
    float flare=exp(-abs(v.x-.5)*8.)*(1.9+.43*sin(p.y*1.7-t));
    gl_FragColor=vec4((gilt+pearl*flare)*exp(-.0002*dist*dist),1.);`,za,"solid");for(let d=0;d<3;d++){s.bevel(t,s.basalt,6.6-d*.68,.69,5.2-d*.51,0,.24+d*.64,0,.11);const c=2.15-.38*d,h=3.35+6*d;for(const m of Bt){s.bevel(a,s.basalt,c,6.1,3.55-d*.5,m*(c*.5+.27),h,0,.13),s.bevel(a,s.brass,.07,6,.12,m*.29,h,1.7-d*.25);for(let u=0;u<4;u++){const p=5.65-.35*u,f=m*(.57+u*(c-.48)/3);s.bevel(a,s.stone,.19,p,.29,f,h-.14*u,1.82-d*.25,.07),s.bevel(a,s.brass,.19,.16,.3,f,h+p*.5-.14*u,1.82-d*.25)}}s.bevel(a,i,.55,6.02,.18,0,h,1.35-d*.25),s.ring(a,s.brass,3.21-d*.44,.119,0,h+2.84).rotation.x=ct/2,s.ring(a,s.gold,3.18-d*.44,.029,0,h+2.61).rotation.x=ct/2}s.ring(a,s.brass,1.53,.1,0,19.86),s.ring(a,s.gold,1.28,.031,0,19.86),jo(s,t,e.map((d,c)=>d.clone().scale(new J(1,.72+.18*(c%3),1))));const o=new N(14,10,56,36).rotateX(-ct/2),r=o.attributes.position;for(let d=0;d<r.count;d++){const c=r.getX(d),h=r.getZ(d),m=h-.88*pt(c*.61),u=(1-c*c/49)*(1-h*h/25)*(1+.31*pt(.82*c+.43*h));r.setY(d,-.18+u*(3.92-Math.abs(m)*.57-m*.23+.065*pt(m*6+c)))}const n=s.shader(`${ta}
    float ridge=local.z-.88*sin(local.x*.61);
    float silk=.5+.5*cos(ridge*16.+n(local.xz*1.5)*2.);
    vec3 ochre=mix(vec3(.18,.37,.63),vec3(.93,.36,.078),heat);
    vec3 c=ochre*(.13+.47*smoothstep(-.16,.06,ridge)+.12*silk+.09*local.y);
    c+=pearl*exp(-abs(ridge)*8.)*(.44+1.6*hash(floor(local.xz*24.)));
    gl_FragColor=vec4(mix(haze,c,exp(-.00023*dist*dist)),1.);`,"local=p;"+za,"solid","varying vec3 local;"),l=e.flatMap((d,c)=>Bt.map(h=>{const m=new be().makeTranslation(h*2,0,-2.65);return d.clone().multiply(m).scale(new J(1,.83+.27*pt(c*3+h),1))}));Vo(s,o,n,l),Hn(s,e,!1)}function Sd(s,e){const t=new O;for(const l of Bt){for(const d of Bt)s.bevel(t,s.basalt,.85,11.6,.72,d*4,5.7,l,.12),s.bevel(t,s.brass,.13,11.5,.1,d*3.8,5.75,l+.38),s.bevel(t,s.stone,1.38,1.6,1.35,d*4,.7,l,.13);s.ring(t,s.basalt,4,.41,0,11.5,l,ct),s.ring(t,s.brass,3.66,.08,0,11.5,l+.23,ct),s.ring(t,s.gold,4.07,.037,0,11.5,l+.41,ct)}s.put(t,s.brass,new ce(.42,.42,3.5,24),0,15.3).rotation.x=ct/2,s.ring(t,s.brass,1.4,.11,0,15.3,1.45),s.ring(t,s.gold,1.05,.044,0,15.3,1.45),s.ring(t,s.brass,1.23,.063,0,15.3,1.45).rotation.x=.94;for(let l=-8;l<=8;l++){const d=l*.036;s.bevel(t,s.brass,.067,l%4===0?.73:.36,.1,11.58*pt(d),15.3-11.58*Za(d),-.08).rotation.z=d}for(const l of[11.4,11.76])s.ring(t,s.gold,l,.028,0,15.3,0,.61).rotation.z=-ct/2-.305;jo(s,t,e);const a=new O;for(const l of Bt)s.bevel(a,s.brass,.08,11,.08,.14*l,-5.5,0);s.spin(a,s.brass,0,-11.55,0,[[0,-1.32],[.36,-.72],[.93,-.25],[.97,.1],[.55,.61],[.22,1],[0,1.02]],32),s.ring(a,s.gold,1.01,.04,0,-11.56).rotation.x=ct/2,s.ring(a,s.brass,1.36,.057,0,-11.55),s.ring(a,s.brass,1.18,.042,0,-11.55).rotation.y=.76,ci(s,a,e,(l,d,c)=>{l.position.set(0,15.3,0),l.rotation.set(0,0,.186*pt(c*(.68+.037*d)+d*1.4))});const i=s.shader(`${ta}${Bn}
    vec3 eye=normalize(cameraPosition-p), N=normalize(grad), R=reflect(-eye,N);
    float rim=pow(1.-clamp(abs(dot(N,eye)),0.,1.),2.7);
    vec3 c=mix(vec3(.013,.021,.063),vec3(.42,.65,.95),smoothstep(.0,.68,R.y));
    c+=pearl*(exp(-abs(R.y)*31.)+rim*.88)+gilt*.32*exp(-abs(R.y+.17)*16.);
    for(int j=0;j<3;j++){
      float r=length(R-axes[j]);
      c+=light[j]*(4.*exp(-r*r*166.)+.74*exp(-r*5.));
    }
    gl_FragColor=vec4(mix(haze,c,exp(-.00016*dist*dist)),1.);`,"grad=mat3(instanceMatrix)*normal;"+za,"solid","varying vec3 grad;"),o=new O,r=Array.from({length:25},(l,d)=>{const c=ct*d/24;return[pt(c)*(.63+.32*Za(c)),-1.52*Za(c)]});s.spin(o,i,0,0,0,r,32).rotation.z=ct/2;const n=s.shader(`${ta}
    gl_FragColor=vec4(pearl,pow(1.-v.x,2.)*.85*exp(-dist*.026));`,za);s.ring(o,n,2.1,.054,0,0,-2.1,2.45).rotation.set(-ct/2,0,-ct/2),ci(s,o,e,(l,d,c)=>{const h=c*.31+d*2.39;l.position.set(2.1*Za(h),6.4+.68*pt(c*.47+d),4.3+2.1*pt(h)),l.rotation.set(0,ct/2-h,0)})}function Md(s,e){const t=new O,a=s.shader(`${ta}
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
    gl_FragColor=vec4(c,clamp(.27+rim+trace,.0,.94)*exp(-.00018*dist*dist));`,"grad=mat3(instanceMatrix)*normal;"+za,"alpha","varying vec3 grad;");s.bevel(t,a,5,16,.34,0,9,0,.13);for(const i of Bt){s.bevel(t,s.basalt,.38,16.9,.61,i*2.56,9,0,.09),s.bevel(t,s.brass,.073,16.6,.1,i*2.5,9,.31),s.bevel(t,s.basalt,5.3,.41,.62,0,9+i*8,0,.09),s.bevel(t,s.gold,4.76,.05,.08,0,9+i*7.9,.32);for(const o of Bt)s.bevel(t,s.brass,.68,1.2,.73,i*2.53,9+o*7.59,0,.08)}ci(s,t,e,(i,o,r)=>{i.position.set(0,.35*pt(o+r*.36),0),i.rotation.set(-.057,.12*pt(o*2.4),.065*Za(o))});for(const i of Bt){const o=new O,r=2.14+i*.48;s.ring(o,s.brass,r,.087),s.ring(o,s.gold,r-.18,.032),s.ring(o,s.brass,r-.34,.052).rotation.y=.63;for(let n=0;n<12;n++){const l=gd*n/12;s.bevel(o,s.gold,.06,n%3===0?.37:.16,.1,-r*pt(l),r*Za(l),0).rotation.z=l}i<0&&s.put(o,s.gold,new Qe(.58)),ci(s,o,e,(n,l,d)=>{n.position.set(0,8.35+.47*pt(l+d*.36),3.7),n.rotation.set(.55*i+.27*Za(d*.27+l),i*d*.31+l*.66,i*d*.16)})}Hn(s,e,!0)}function Cd(s,e){const t=new O,a=s.shader(`${ta}
    vec2 grid=v*vec2(13.,35.);
    vec2 id=floor(grid), q=abs(fract(grid)-.5);
    float seed=hash(id);
    float window=(1.-smoothstep(.29,.48,q.x))*(1.-smoothstep(.32,.49,q.y));
    float pulse=.68+.32*cos(seed*21.+t*.69+p.y*.41);
    vec3 lamp=mix(vec3(.078,.52,1.),gilt,smoothstep(.31,.52,hash(id+73.)));
    vec3 c=vec3(.008,.015,.037)+lamp*(.054+pow(seed,4.)*2.4)*pulse*window;
    gl_FragColor=vec4(mix(haze,c,exp(-.00024*dist*dist)),1.);`,za,"solid"),i=s.shader(`${ta}
    float thread=v.x*19.+.31*sin(v.y*6.+t*.24+p.x);
    float flicker=n(vec2(floor(thread),v.y*3.+t*.19));
    float beam=exp(-abs(fract(thread)-.5)*8.);
    gl_FragColor=vec4(mix(gilt,pearl,flicker),beam*flicker*flicker*exp(-dist*.019));`,za);for(const n of[-1,0,1]){const l=n===0?24:17,d=n*2.38,c=n===0?0:-.92;s.bevel(t,s.basalt,2.4,l,.68,d,l/2,c,.085),s.put(t,a,new N(2.2,l-.8),d,l/2,c+.35),s.put(t,i,new N(2.24,l),d,l/2,c+1.23);for(const h of Bt)s.bevel(t,s.brass,.13,l,.75,d+h*1.12,l/2,c+.48),s.bevel(t,s.gold,.036,l,.06,d+h*1.12,l/2,c+.87),s.bevel(t,s.brass,.18,2.71,.56,d+h*.54,l+1.08,c).rotation.z=h*.425;for(let h=0;h<=7;h++)s.bevel(t,s.brass,2.32,.093,.65,d,.4+(l-.8)*h/7,c+.58)}jo(s,t,e);const o=s.shader(`${ta}
    vec3 N=normalize(grad), eye=normalize(cameraPosition-p);
    vec3 R=reflect(-eye,N);
    float rim=pow(1.-clamp(abs(dot(N,eye)),0.,1.),2.);
    float film=dot(R,vec3(3.,6.,2.))+p.y*1.3;
    vec3 opal=.5+.46*cos(film+vec3(0.,2.1,4.2));
    vec3 c=mix(vec3(.08,.51,.89),opal,.24+.53*heat)*(.28+rim);
    c+=gilt*exp(-abs(R.y-.19)*22.)+pearl*(rim*1.8+.35*pow(abs(R.x),22.));
    gl_FragColor=vec4(mix(haze,c,exp(-.00028*dist*dist)),.79);`,`
    float a=v.x*6.2831853, b=v.y*6.2831853;
    float phase=3.*a-t*.65+float(gl_InstanceID);
    float r=2.45+.32*cos(b)+.21*cos(phase)+.1*sin(phase*2.+b);
    float curl=2.*a+b+t*.43;
    vec3 radial=vec3(cos(a),0.,sin(a)), up=vec3(0.,1.,0.);
    vec3 da=r*cross(radial,up)+radial*(-.63*sin(phase)+.6*cos(phase*2.+b))
            +up*(2.04*cos(phase)-.44*sin(curl));
    vec3 db=radial*(-.32*sin(b)+.1*cos(phase*2.+b))+up*(.39*cos(b)-.22*sin(curl));
    grad=mat3(instanceMatrix)*cross(da,db);
    p=r*radial+up*(.68*sin(phase)+.39*sin(b)+.22*cos(curl));
    ${za}`,"alpha","varying vec3 grad;"),r=new O;s.put(r,o,new Ie(2.45,.32,20,96)),ci(s,r,e,(n,l,d)=>{n.position.set(0,2.98+.35*pt(d*.4+l),4.6),n.rotation.set(.37*pt(l+.3*d),d*.12,.16)})}const{PI:mi,sin:Fi,cos:Gn}=Math,Un=mi*2,Rs=[-1,1],di=be,ui="p=(instanceMatrix*vec4(p,1.)).xyz;",ts=`
  float heat=smoothstep(.28,.90,H);
  vec3 brass=mix(vec3(.48,.74,1.),vec3(1.,.47,.108),heat);
  vec3 silver=mix(vec3(.72,.91,1.),vec3(1.,.85,.61),heat);`,Td=`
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
  c+=silver*exp(-y*11.)*(.36+1.7*exp(-abs(d.x-.24)*7.));`,Ed=`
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
  c+=y*(silver*4.*exp(-cut*448.)+prism*1.53*exp(-cut*53.)+.12*exp(-cut*8.));`;function Pd(s,e){const t=s==="brutalist_desert_cathedral";if(!t&&s!=="two_d_foil_horizon")return;const a=new D,i={color:t?15042894:4668285,background:526621,density:t?.016:.011,sunPosition:[7,8,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new D,waterGlow:new D},o=`${ts}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t?Td:Ed}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.078,y)),1.);`;function r(n){const l=[];for(const f of Rs)if(e)for(const g of Rs)l.push([f*13,g*24,Math.atan2(-f,-g*.76)],[f*24,g*13,Math.atan2(-f*.76,-g)]);else for(let g=0;g<5;g++){const v=g===2&&n.stairs?18:g===4?19:14;l.push([f*v,43-g*14,-f*(mi/2-.53)])}const d=l.map(([f,g,v])=>new di().makeRotationY(v).setPosition(f,0,g));t?Ad(n,d):zd(n,d);const c=new D,h=new D,m=new D,p=[[a,t?9481153:1456484,i.color],[c,12772863,t?16760950:16768688],[h,13557487,t?16767916:11841267],[m,3229032,t?11881771:6894965],[n.stone.color,12241882,t?12416080:3355476],[n.basalt.color,3491683,t?4597555:1249574],[n.brass.color,11919359,16166484],[n.brass.emissive,858930,4200196],[n.gold.color,12318463,16757336],[i.waterTint,13033215,t?16766373:14734591],[i.waterGlow,397354,t?3477252:722467]].map(([f,g,v])=>[f,new D(g),new D(v)]);return f=>{const g=te.smoothstep(f,.28,.9);for(const[v,b,x]of p)v.lerpColors(b,x,g);n.gold.color.multiplyScalar(2.4),i.sunColor=c.getHex(),i.hemiSky=h.getHex(),i.hemiGround=m.getHex(),i.sunIntensity=2.3+g*.8,i.hemiIntensity=1.21}}return{sky:o,fog:i,haze:a,build:r}}function Cs(s,e,t,a){const i=new we(e,t,a.length);a.forEach((o,r)=>i.setMatrixAt(r,o)),i.frustumCulled=!1,s.root.add(i)}function Vn(s,e,t){s.batch(e);for(const a of e.children)a instanceof Q&&Cs(s,a.geometry,a.material,t)}function Ad(s,e){const t=new O,a=[],{stone:i,basalt:o,brass:r,gold:n}=s;for(const l of Rs){for(const[c,h,m,u,p]of[[o,3.35,2.38,26,3.58],[i,3.66,1.52,24,4.03],[r,3.47,.09,21.8,4.15]]){const f=new _t;f.moveTo(l*h,-.4),f.lineTo(l*h,9),f.quadraticCurveTo(l*h,14.7,0,18.3),f.lineTo(0,u-2.1),f.lineTo(l*1.45,u),f.lineTo(l*(h+m),10),f.lineTo(l*(h+m),-.4),f.closePath(),s.put(t,c,new Ht(f,{depth:p,bevelThickness:.045,bevelSize:.035,bevelSegments:1,curveSegments:12}),0,0,-p/2)}const d=new _t;d.moveTo(-6,-.4),d.lineTo(-5.3,10),d.lineTo(-1.6,21.5),d.lineTo(-1,15),d.quadraticCurveTo(-4.6,10,-4.55,-.4),s.put(t,i,new Ht(d,{depth:.91,bevelEnabled:!1}),l*3.13+.455,0,0).rotation.y=-mi/2;for(let c=0;c<5;c++){const h=l*(2.83+c*.52),m=22.8-c*1.93,u=-2.69;s.put(t,o,new ce(.23,.26,m,10),h,m/2,u),s.put(t,r,new ce(.25,.25,.19,10),h,m-.14,u),s.put(t,n,new ce(.247,.247,.07,10),h,m-.57,u),s.put(t,r,new ne(.046,m-.92,.04),h,m/2-.46,u+.24)}for(let c=0;c<5;c++){const h=7.6-c*.68,m=l*(3.52+c*.48);s.bevel(t,o,.34,h,1.3,m,h/2,1.96),s.bevel(t,r,.085,h-.15,.19,m,h/2,2.64)}for(let c=0;c<3;c++)s.bevel(t,o,.48,4.6+c,.42,l*(.42+.69*c),17.8-.84*c,2.04).rotation.z=-l*.18,s.bevel(t,n,.055,4+c,.08,l*(.42+.69*c),17.8-.84*c,2.27).rotation.z=-l*.18;s.bevel(t,r,1.8,.56,1.49,l*4.43,10.48,2.37),s.bevel(t,n,1.49,.098,.28,l*4.43,10.22,3.09);for(const c of e)a.push(c.clone().multiply(new di().makeTranslation(l*4.43,5.13,3.17)))}s.bevel(t,r,.26,9.3,.35,0,13.9,1);for(const[l,d,c]of[[r,3.32,.206],[o,3.08,.15],[n,3.03,.044]])s.ring(t,l,d,c,0,9.3,1);for(let l=0;l<72;l++){const d=l*Un/72;s.put(t,l%6?r:n,new ne(.044,l%6?.17:.36,.09),3.28*Fi(d),9.3+3.28*Gn(d),1.207).rotation.z=-d}Vn(s,t,e),_d(s,e),Id(s,a)}function _d(s,e){const t=new O,a=s.shader(`${ts}
    vec3 eye=normalize(cameraPosition-p);
    float shine=abs(dot(eye,normalize(facet)));
    float streak=n(vec2(v.x*8.,v.y*184.));
    float spec=exp(-abs(shine-.73)*17.)+.36*pow(shine,14.);
    vec3 c=brass*(.055+shine*shine*.46+streak*.14)+silver*spec*.85;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"facet=mat3(instanceMatrix)*normal;"+ui,"solid","varying vec3 facet;");for(let r=0;r<18;r++){const n=new _t;n.moveTo(.04,.44),n.quadraticCurveTo(-.52,1.8,.12,2.92),n.lineTo(1,2.71),n.quadraticCurveTo(.14,1.8,.18,.44),s.put(t,a,new Ht(n,{depth:.058,bevelEnabled:!1,curveSegments:5})).rotation.set(0,.64,r*Un/18,"ZXY")}s.ring(t,s.brass,1.12,.048,0,0,.19),s.spin(t,s.brass,0,0,0,[[0,-.52],[.56,-.1],[.51,.39],[.21,.86],[0,1]],24).rotation.x=mi/2,s.ring(t,s.gold,.43,.036,0,0,.54);const i=e.map(r=>r.clone().multiply(new di().makeTranslation(0,9.3,1))),o=new di;s.repeat(s,t,e.length,(r,n,l)=>{r.matrixAutoUpdate=!1,r.matrix.multiplyMatrices(i[n],o.makeRotationZ(n+l*(.082+.034*Fi(n))))})}function Id(s,e){const t=s.shader(`${ts}
    float x=v.x+.009*sin(p.y*2.+t+seed)+.015*(1.-v.y)*sin(p.y*3.+t*2.);
    float fall=sqrt(1.02-v.y)*17.-t*3.1;
    float stream=n(vec2(x*19.+seed,fall*.41))+.52*n(vec2(x*93.,fall*2.7));
    float glint=smoothstep(.72,.93,n(vec2(x*201.,fall*21.)));
    float fade=smoothstep(0.,.16,min(x,1.-x))*smoothstep(0.,.12,v.y);
    vec3 c=brass*(.67+stream)+silver*(glint+stream*stream*.77);
    gl_FragColor=vec4(c,fade*stream*exp(-dist*.014));`,"seed=float(gl_InstanceID)*4.3;"+ui,"add","varying float seed;");Cs(s,new N(1.69,10.22),t,e);const a=s.shader(`${ts}
    vec2 q=v*2.-1.;
    float dust=n(q*3.+vec2(seed,-t*.32))+.47*n(q*7.+t*.41);
    float density=exp(-dot(q,q)*4.9)*dust;
    gl_FragColor=vec4(brass+silver*.36,density*exp(-dist*.022));`,`
    seed=float(gl_InstanceID);
    vec3 centre=instanceMatrix[3].xyz;
    vec2 side=vec2(centre.z-cameraPosition.z,cameraPosition.x-centre.x);
    p.xz=side*p.x/max(.001,length(side));
    p+=centre;
    p.y-=4.6;`,"add","varying float seed;");Cs(s,new N(5.1,3.8),a,e);const i=s.shader(`${ts}
    float spot=exp(-dot(v-.5,v-.5)*18.);
    gl_FragColor=vec4(silver*1.9,spot*fade*exp(-dist*.023));`,`
    float id=float(gl_InstanceID);
    float age=fract(id*.618+t*(.24+.09*sin(id)));
    fade=sin(age*3.14159);
    float x=sin(id*4.32)*(.64+age*1.3);
    vec3 drop=vec3(x,-5.+age*(1.-age)*(4.+3.*cos(id)),age*.51);
    p=(instanceMatrix*vec4(drop,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add","varying float fade;");Cs(s,new N(.112,.112),i,e.flatMap(o=>Array(84).fill(o)))}function zd(s,e){const t=new O,a=s.shader(`${ts}
    vec3 ray=reflect(normalize(p-cameraPosition),normalize(face));
    float gleam=abs(ray.y-.16-.39*ray.x*ray.x);
    float seam=abs(fract(p.y*1.13)-.5);
    float strut=abs(sin((ray.x-ray.z)*14.));
    vec3 c=vec3(.007,.009,.023)+vec3(.084,.15,.41)*exp(-gleam*6.);
    c+=silver*(.46*exp(-gleam*59.)+.12*exp(-strut*6.));
    c+=brass*.4*exp(-seam*41.);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00013)),1.);`,"face=mat3(instanceMatrix)*normal;"+ui,"solid","varying vec3 face;");s.bevel(t,s.basalt,6.6,1.1,5.9,0,.26,0,.14),s.bevel(t,s.brass,6.28,.13,5.58,0,.85,0),s.bevel(t,a,5,6.2,3,0,3,-.88,.17);for(const i of Rs){s.bevel(t,a,1.52,6.4,4.9,1.95*i,3.16,0,.14),s.bevel(t,s.brass,.18,6.24,5,1.28*i,3.24,0),s.bevel(t,s.gold,.046,5.9,.05,1.28*i,3.25,2.52);for(let o=0;o<5;o++){const r=4.8-.56*o;s.bevel(t,s.brass,.11,r,.31,i*(1.59+o*.21),r/2+.92,2.46)}}s.bevel(t,s.gold,.083,5.58,.16,0,3.41,1.61),s.ring(t,s.brass,1.37,.104,0,3.92,1.79),s.ring(t,s.gold,1.11,.031,0,3.92,1.8),s.ball(t,a,.83,0,3.92,1.8);for(let i=0;i<5;i++){const o=s.group(t,0,6.55+.45*i+.053*i*i,0,i*i*.021);s.bevel(o,a,5.43,.39-i*.05,5.04,0,0,0),s.bevel(o,s.brass,5.47,.046,5.08,0,.19-i*.025,0)}Vn(s,t,e),Rd(s,e),Fd(s,e)}const jn=`${ts}
  vec3 eye=normalize(cameraPosition-p);
  float incidence=abs(dot(eye,normalize(face)));
  vec3 film=.54+.45*cos(vec3(.29,2.46,4.41)+incidence*8.+v.x*1.6+seed);
  film=mix(vec3(.16,.41,.76)+film*.29,film,heat);`;function Rd(s,e){const t=s.shader(`${jn}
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
    ${ui}`,"alpha","varying vec3 face; varying float seed;");t.forceSinglePass=!0,Cs(s,new N(5.43,5.04),t,e.flatMap(a=>Array(13).fill(a)))}function Fd(s,e){const t=new O;for(const r of Rs){s.put(t,s.brass,new ne(.089,4,.09),r*2,0,0),s.put(t,s.brass,new ne(4,.086,.09),0,r*2,0),s.put(t,s.gold,new ne(.032,5.65,.032)).rotation.z=r*mi/4;for(const n of Rs)s.put(t,s.gold,new ne(.18,.18,.18),r*2,n*2,0)}const a=new di;s.repeat(s,t,e.length*3,(r,n,l)=>{const d=n%3,c=n*2.4+l*.097;r.position.set(3.9*Gn(c),7.3+4.9*d+.5*Fi(c*2),3.9*Fi(c)),r.rotation.set(.44+d*.32,-c,.74+d*.62,"YXZ"),r.scale.setScalar(.54+d*.16),a.compose(r.position,r.quaternion,r.scale),r.matrixAutoUpdate=!1,r.matrix.multiplyMatrices(e[Math.floor(n/3)],a)});const i=s.shader(`${jn}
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
    ${ui}`,"add","varying vec3 face; varying float seed,fade;"),o=new Fe;o.setAttribute("position",new ze([-.17,0,0,.17,0,0,0,.85,0],3)),o.setAttribute("uv",new ze([0,0,1,0,.5,1],2)),Cs(s,o,i,e.flatMap(r=>Array(65).fill(r)))}const{PI:Qa,cos:Dd,sin:Ld}=Math,si=[-1,1],Yo=be,Di="p=(instanceMatrix*vec4(p,1.)).xyz;",hi=`
  float heat=smoothstep(.28,.90,H);
  vec3 pearl=mix(vec3(.64,.86,1.),vec3(1.,.84,.57),heat);
  vec3 fire=mix(vec3(.11,.38,1.),vec3(1.,.34,.056),heat);`,Od=`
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
  c+=light*(.17+.39*bank+shaft)*exp(-y*16.);`,qd=`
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
  c+=haze*exp(-y*15.)*(.56+.51*n(vec2(d.x*11.+d.z*5.,y*84.)))*smoothstep(0.,.04,edge);`;function $d(s,e){const t=s==="acoustic_monolith_fog";if(!t&&s!=="gargantua_tidal_pier")return;const a=new D,i={color:t?12170928:9525059,density:t?.019:.011,background:725025,sunPosition:[-4,8,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new D,waterGlow:new D},o=`${hi}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    ${t?Od:qd}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.052,y)),1.);`;function r(n){t?Wd(n,e):Nd(n,e);const l=new D,d=new D,c=new D,m=[[a,t?9678790:3753845,i.color],[l,12839935,t?16768932:16755549],[d,11913711,t?14471101:16762257],[c,2635872,t?6908279:4532793],[n.stone.color,9743040,t?9668470:7688253],[n.basalt.color,1911881,t?3552058:2235174],[n.brass.color,11853055,15313239],[n.brass.emissive,794169,5514500],[n.gold.color,10675455,16760417],[i.waterTint,t?11852012:12901631,t?12109778:16768692],[i.waterGlow,t?1650497:660020,t?2437954:3152164]].map(([u,p,f])=>[u,new D(p),new D(f)]);return u=>{const p=te.smoothstep(u,.28,.9);for(const[f,g,v]of m)f.lerpColors(g,v,p);n.gold.color.multiplyScalar(2.6),i.sunColor=l.getHex(),i.hemiSky=d.getHex(),i.hemiGround=c.getHex(),i.sunIntensity=2.45+p*.58,i.hemiIntensity=1.27}}return{sky:o,fog:i,haze:a,build:r}}function ns(s,e,t,a){const i=new we(e,t,a.length);a.forEach((o,r)=>i.setMatrixAt(r,o)),i.frustumCulled=!1,s.root.add(i)}function Ao(s,e,t){s.batch(e);for(const a of e.children)a instanceof Q&&ns(s,a.geometry,a.material,t)}function Ot(s,e,t){return new Yo().makeRotationY(t).setPosition(s,0,e)}function Wd(s,e){const t=[],a=[];for(const c of si)if(e)for(let h=0;h<4;h++){const m=new Yo().makeRotationY(h*Qa/2);t.push(m.clone().multiply(Ot(c*9.24,-36,-c*.44))),c>0&&t.push(m.clone().multiply(Ot(20,-20,-Qa/4))),a.push(m.multiply(Ot(c*13.6,-24,-c*.5)))}else{for(const[h,m]of[[13,44],[15.8,27],[10.5,-1],[20,-24]])t.push(Ot(c*h,m,-c*.76));a.push(Ot(c*14,15,-c*.66),Ot(c*13,39,-c*1.37))}const i=new Ne(1,64,56),o=i.attributes.position,r=c=>Math.sign(c)*Math.pow(Math.abs(c),.49);for(let c=0;c<o.count;c++){const h=o.getX(c),m=o.getY(c),u=o.getZ(c),p=r(h)*(2.68+.46*m),f=r(m);o.setXYZ(c,p+.67*(1-f*f),12.8*(1+f)+1.2,r(u)*1.24+.17*p*p+.62*f)}i.computeVertexNormals();const n=s.shader(`${hi}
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
    ${Di}`,"solid","varying vec3 face;");ns(s,i,n,t);const l=s.shader(`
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
    ${Di}`,"alpha","varying float seed;");l.forceSinglePass=!0,ns(s,new N(6.7,4),l,t),Bd(s,a);const d=new O;for(const c of si){s.ring(d,s.brass,1.3,.043,0,2.04,c*.078),s.ring(d,s.gold,1.23,.014,0,2.04,c*.078);for(let h=1;h<4;h++){const m=c*(1.22+.29*h),u=3.1-h*.62;s.spin(d,s.brass,m,2.38-u*.5,0,[[.079,0],[.062,.16],[.057,u],[.03,u+.18],[0,u+.2]],12),s.ring(d,s.gold,.067,.013,m,2.51-u*.5,0).rotation.x=Qa/2}}s.spin(d,s.brass,0,1.48,0,[[0,0],[.132,.29],[.024,.57],[.019,2.75],[0,2.76]],16),s.ball(d,s.gold,.09,0,1.76,.11),Ao(s,d,a)}function Bd(s,e){const t=s.shader(`${hi}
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
    ${Di}`,"alpha","varying float seed;");t.forceSinglePass=!0,ns(s,new N(12,12),t,e);const a=s.shader(`
    float spot=1.-smoothstep(.23,.49,length(v-.5));
    gl_FragColor=vec4(.004,.006,.012,spot*fade*exp(-dist*.012));`,`
    float id=float(gl_InstanceID), seed=floor(id/172.)*1.71;
    float age=fract(id*.387+t*(.034+.016*sin(id)));
    fade=sin(age*3.14159);
    float a=id*2.4+.12*age;
    float r=3.59+age*(1.32*sin(id*3.12)+.41);
    vec3 loc=vec3(cos(a)*r,8.7+.23*sin(t*.23+seed)+sin(a)*r+age*age*.77,.48*sin(id));
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.62+.49*sin(id*4.));`,"alpha","varying float fade;");a.forceSinglePass=!0,ns(s,new N(.136,.136),a,e.flatMap(i=>Array(172).fill(i)))}function Nd(s,e){const t=[],a=[];for(const n of si)if(e)for(const l of si)t.push(Ot(21*n,21*l,Math.atan2(-n,-l))),a.push(Ot(10*n,19*l,Math.atan2(-n,-l)),Ot(19*n,10*l,Math.atan2(-n,-l)));else{for(const l of[-10,19,48])t.push(Ot((s.stairs?17:15)*n,l,-n*Qa/2));for(const l of[-6,11,28,45])a.push(Ot(n*(l===11?11:9),l,-n*.81))}Hd(s,t);const i=new O,o=s.group(i);o.rotation.z=-.194,s.bevel(o,s.basalt,.71,8.9,.61,0,4.27,0,.11),s.bevel(o,s.brass,.116,8.79,.65,-.22,4.26,0),s.bevel(o,s.gold,.034,8.26,.04,-.22,4.41,.331);for(const n of si)s.bevel(o,s.brass,.074,2.4,.09,n*.24,9.12,0),s.bevel(o,s.gold,.046,.64,.058,n*.24,10.48,0);for(let n=0;n<11;n++)s.put(o,n%5?s.brass:s.gold,new ne(n%5?.21:.35,.038,.03),.088,6.51+n*.14,.308);s.ring(o,s.brass,.62,.067,0,9.53,0).rotation.y=.39,s.ring(o,s.gold,.47,.02,0,9.53,0).rotation.y=.39,s.ball(o,s.gold,.102,0,9.53,0),s.spin(i,s.basalt,0,0,0,[[1.34,-.21],[1.34,.44],[.74,1.05],[0,1.05]]),s.ring(i,s.gold,1.3,.048,0,.458,0).rotation.x=Qa/2,Ao(s,i,a);const r=new O;for(const[n,l]of[[22,.17],[22.46,.17],[25,-.25]]){const d=s.group(r);d.rotation.set(Qa/2+.24,.06,l,"ZYX"),s.put(d,s.gold,new Ie(n,.037,5,160)),s.put(d,s.brass,new Ie(n+.15,.085,6,160));for(let c=0;c<60;c++){const h=c*Qa/30;s.put(d,s.gold,new ne(.061,c%5?.44:.97,.06),n*Ld(h),n*Dd(h),0).rotation.z=-h}}Ao(s,r,[new Yo().makeTranslation(0,20,e?0:19)])}const Tr=`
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
  }`;function Hd(s,e){const t=s.shader(`${hi}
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
    ${Di}`,"alpha",Tr);t.forceSinglePass=!0,ns(s,new N(29,15,192,42),t,e);const a=s.shader(`${hi}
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
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add",Tr+"varying float fade;");ns(s,new N(.168,.226),a,e.flatMap(i=>Array(384).fill(i)))}const{PI:Ja,cos:Yt,sin:bt}=Math,Xo=[-1,1],Li=J,ii=be,Ko="p=(instanceMatrix*vec4(p,1.)).xyz;",fi=`
  float heat=smoothstep(.28,.90,H);
  vec3 metal=mix(vec3(.64,.86,1.),vec3(1.,.51,.094),heat);
  vec3 jade=mix(vec3(.054,.58,.88),vec3(.008,.66,.31),heat);
  vec3 pearl=mix(vec3(.74,.83,1.),vec3(1.,.84,.61),heat);`,Gd=`
  vec3 c=vec3(.001,.006,.014)+jade*(.016+.24*exp(-y*6.));
  vec2 stars=dome*142., cell=floor(stars);
  vec2 delta=fract(stars)-.16-.68*vec2(hash(cell+7.),hash(cell-2.));
  float dust=exp(-dot(delta,delta)*77.)*smoothstep(.77,1.,hash(cell));
  vec3 axis=normalize(vec3(0.,.327,-1.));
  vec2 q=vec2(d.x,dot(d,cross(vec3(1,0,0),axis)))/max(.01,dot(axis,d));
  float r=length(q);
  c+=pearl*dust*(1.12+3.*exp(-abs(r-.225)*23.));
  float x=d.x+.23*(d.z+1.);
  for(int j=0;j<2;j++){
    float s=2.*float(j)-1.;
    float wave=.32+.14*sin(x*5.+s*.27)+.14*x+s*(.06+.23*sin(x*3.1));
    float flow=x*8.+s*t*.18;
    float fold=y-wave+abs(x)*.13*(n(vec2(flow*.68,s))-.5);
    float warp=n(vec2(flow,fold*12.))+.38*n(vec2(flow*3.,fold*42.));
    float h=fold+.038*(warp-.68);
    float comb=n(vec2(flow*17.+h*31.,h*3.));
    float curtain=exp(-abs(h)*(h<0.?58.:10.))*(.21+comb*comb);
    float strand=exp(-abs(h)*71.)*(.44+.56*sin(470.*h+warp*5.));
    vec3 dye=j==0?metal:jade*1.63;
    c+=dye*(.13*exp(-abs(h)*6.)+curtain*.68+1.31*strand)*(.27+warp);
  }
  c+=jade*exp(-abs(y-.087)*18.)*(.29+.48*n(dome*24.));
  if(r<.91){
    float a=bearingAngle(q), edge=abs(r-.177);
    float minute=abs(fract(a*15.278875+t*.014+.5)-.5);
    float hour=abs(fract(a*1.909859+t*.00175+.5)-.5);
    float ticks=(1.-smoothstep(.042,.135,minute))*smoothstep(.151,.167,r);
    ticks+=1.-smoothstep(.009,.027,hour);
    ticks*=smoothstep(.126,.131,r)*(1.-smoothstep(.171,.173,r));
    float shine=.52+.39*sin(3.*a-.4)+.13*cos(8.*a);
    c*=.14+.86*smoothstep(.168,.181,r);
    c+=metal*(.35*exp(-edge*16.)+.76*exp(-edge*87.))*(.55+shine);
    vec3 alloy=metal*(.11+shine*1.51)+pearl*pow(max(0.,shine),8.);
    c=mix(c,alloy,1.-smoothstep(.004,.006,edge));
    float hair=min(abs(r-.188),min(abs(r-.144),abs(r-.206)));
    c+=metal*(ticks*2.+exp(-hair*726.)+2.6*exp(-abs(r-.181)*930.));
    vec2 g=mat2(.982,.189,-.189,.982)*q;
    float needle=abs(g.x)-.034*max(0.,g.y+.237);
    if(g.y<.175 && g.y>-.237){
      c=mix(g.x<0.?alloy:vec3(.015,.021,.022),c,smoothstep(-.001,.001,needle));
      c+=pearl*exp(-abs(needle)*796.);
    }
    c+=pearl*(exp(-abs(r-.029)*708.)*2.+4.*exp(-r*85.));
    c+=metal*exp(-length(g+vec2(0.,.237))*65.)*3.;
  }`,Ts=s=>`mix(vec3(.49,.53,.85)+.31*(.52+.48*cos((${s})+vec3(0.,2.13,4.24))),
  .068+pow(.52+.48*cos((${s})+vec3(0.,2.13,4.24)),vec3(2.)),heat)`,Ud=`
  vec2 q=dome+vec2(.09,.64);
  float r=length(q), a=bearingAngle(q);
  float spiral=3.*a+11.*r-.13*t;
  vec2 uv=4.*q+.42*vec2(cos(spiral),sin(spiral))*smoothstep(0.,.29,r);
  uv+=.51*sin(uv.yx*2.1+t*.036)+.21*cos(uv*5.-t*.047);
  float curl=n(uv*1.7)+.33*n(uv*4.3);
  float path=15.*r+2.1*sin(uv.x*2.+curl)+3.*curl+.08*t;
  vec3 opal=${Ts("path")};
  float wave=sin(uv.y*3.1+curl)+cos(uv.x*2.-curl);
  float lace=exp(-abs(wave)*13.)+.38*exp(-abs(wave-.16)*19.);
  vec3 deep=mix(vec3(.081,.077,.21),vec3(.043,.008,.102),heat);
  vec3 c=deep+opal*(.09+.35*curl*curl)+${Ts("path+1.3")}*lace*.59;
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
    vec3 shell=${Ts("11.*f+2.*sin(angle+i)+t*.11")};
    c=mix(c,deep+shell*.13,.56*(1.-smoothstep(.75,1.,f)));
    c+=shell*(exp(-edge*9.)*(.45+glint)+.66*exp(-lip*118.));
    c+=pearl*(1.+3.*glint)*exp(-edge*134.);
  }`;function Vd(s,e){const t=s==="chrono_jade_obelisks";if(!t&&s!=="prismatic_shimmer_glade")return;const a=new D,i={color:t?4291688:15187410,density:t?.013:.016,background:725025,sunPosition:[-6,9,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new D,waterGlow:new D},o=`${fi}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t?Gd:Ud}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.084,y)),1.);`;function r(n){const l=jd(e,n.stairs);t?Yd(n,l):Xd(n,l),Kd(n,l,t);const d=new D,c=new D,h=new D,u=[[a,t?7580862:12831468,i.color],[d,14020095,t?16770730:16765103],[c,11520762,t?11203278:15585791],[h,3160425,t?1132601:6706076],[n.stone.color,9742011,t?5273449:10980011],[n.basalt.color,2636115,t?929835:4535129],[n.brass.color,13102079,15313239],[n.brass.emissive,794169,5514500],[n.gold.color,10675455,t?16761181:16755849],[i.waterTint,12836095,t?11134926:15785215],[i.waterGlow,1056576,t?139805:3217993]].map(([p,f,g])=>[p,new D(f),new D(g)]);return p=>{const f=te.smoothstep(p,.28,.9);for(const[g,v,b]of u)g.lerpColors(v,b,f);n.gold.color.multiplyScalar(2.6),i.sunColor=d.getHex(),i.hemiSky=c.getHex(),i.hemiGround=h.getHex(),i.sunIntensity=2.67,i.hemiIntensity=1.32}}return{sky:o,fog:i,haze:a,build:r}}function jd(s,e){const t=[];function a(i,o,r,n){t.push(new ii().makeRotationY(r).scale(new Li(n,n,n)).setPosition(i,0,o))}for(const i of Xo)if(s)for(let o=0;o<4;o++){const r=o*Ja/2;for(const[n,l,d]of[[12.4,-23,.96],[15.8,-44,1.42],[25,-29,1.16]])a(i*n*Yt(r)+l*bt(r),l*Yt(r)-i*n*bt(r),r-i*.47,d)}else for(const[o,r,n]of[[16,-23,1.46],[11.9,-4,.93],[e?14.8:12.4,17,1.03],[11.4,35,.89],[14,53,1.27]])a(i*o,r+i*1.3,-i*.59,n);return t}function Zo(s,e,t,a){const i=new we(e,t,a.length);a.forEach((o,r)=>i.setMatrixAt(r,o)),i.frustumCulled=!1,s.root.add(i)}function Yd(s,e){const t=s.shader(`${fi}
    vec3 N=normalize(cross(dFdx(p),dFdy(p))), V=normalize(cameraPosition-p);
    float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);
    vec3 ray=refract(-V,N,.61), R=reflect(-V,N);
    vec2 uv=vec2(36.*v.x,5.*v.y);
    vec2 depth=uv+ray.xy*1.35;
    depth.y+=.49*depth.x;
    float cloud=n(depth*1.6)+.52*n(depth*4.3)+.19*n(depth*12.);
    float seam=abs(cloud-.82+.13*sin(uv.y*5.));
    float glow=exp(-seam*22.)+.13*exp(-seam*142.);
    float side=.3+.7*abs(N.x+.42*N.z);
    float flash=exp(-abs(R.y-.33*R.x-.17)*17.);
    vec3 c=vec3(.001,.008,.013)+jade*(.022+.19*glow+.071*cloud*cloud)*side;
    c+=jade*(.39*rim+.32*flash)+pearl*(.14*flash+.21*rim);
    vec2 band=vec2(v.x*40.,v.y*4.+.39);
    vec2 g=fract(band)-.5;
    float id=hash(floor(band));
    g.y*=7.4;
    float glyph=abs(length(g)-.275);
    if(id>.35)glyph=abs(abs(g.x)+abs(g.y)*.71-.31);
    if(id>.68)glyph=min(glyph,abs(g.x));
    float groove=min(abs(abs(g.y)-.54),abs(abs(g.y)-.67));
    if(abs(g.y)<.46)groove=min(groove,glyph);
    float rib=abs(fract(v.x*8.)-.5);
    float vein=min(abs(rib-.456),abs(rib-.482))*6.;
    float etch=min(groove,vein);
    c*=smoothstep(.021,.11,etch);
    c+=metal*(1.9*exp(-etch*27.)+.29*exp(-etch*7.))*(.8+.21*sin(p.y-t*.48));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.000105)),.92+.08*rim);`,Ko,"alpha");t.side=Pe,t.depthWrite=!0;const a=new Ze([[0,-.6],[2.12,.81],[1.68,15.2],[0,20.8]].map(([l,d])=>new De(l,d)),8),i=a.attributes.position;for(let l=0;l<i.count;l++)a.attributes.uv.setY(l,i.getY(l)/20.8);const o=[];for(const[l,d]of e.entries()){const c=.115*bt(l*7.3+.89);o.push(d.clone().multiply(new ii().makeRotationZ(c)));for(const h of Xo){const m=.31+.11*Yt(l*3.4+h),u=new ii().makeRotationZ(-h*.22).scale(new Li(m,m,m)).setPosition(h*2.35,0,-.48);o.push(d.clone().multiply(u))}}Zo(s,a,t,o);const r=new O;s.ring(r,s.brass,4.08,.087),s.ring(r,s.gold,4.18,.021),s.ring(r,s.gold,3.8,.024);for(let l=0;l<64;l++){const d=Ja*l/32,c=l%8===0;s.put(r,c?s.gold:s.brass,new ne(c?.095:.055,c?.59:.22,.07),3.91*bt(d),3.91*Yt(d),0).rotation.z=-d}s.ball(r,s.gold,.18,0,4.09,0);const n=new ii;s.repeat(s,r,e.length*2,(l,d,c)=>{const h=d%2?1:-1;l.rotation.set(Ja/2+h*.49,d*.87+c*.083,h*c*.16,"YXZ"),l.position.set(0,5.3+.91*h,0),l.scale.setScalar(d%2?.87:1.04),l.matrixAutoUpdate=!1,l.matrix.multiplyMatrices(e[d>>1],n.compose(l.position,l.quaternion,l.scale))})}function Er(s,e){const t=s.shader(`${fi}
    vec3 V=normalize(cameraPosition-p);
    vec3 N=${e?"normalize(cross(dFdx(p),dFdy(p)))":"normalize(face)"};
    float facing=clamp(abs(dot(N,V)),0.,1.);
    float fresnel=pow(1.-facing,3.);
    vec3 R=reflect(-V,N), T=refract(-V,N,.69);
    float path=8.2*facing+.9*sin(p.y*1.65+t*.27)+dot(T,vec3(3.,1.,-2.));
    vec3 dye=${Ts("path")};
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
    ${Ko}`,"alpha","varying vec3 face;");return t.side=Pe,t}function Xd(s,e){const t=new O,a=Er(s,!1),i=s.shader(`${fi}
    vec3 V=normalize(cameraPosition-p);
    float rim=1.-abs(dot(normalize(face),V));
    vec3 colour=${Ts("seed+1.2*rim+v.y*2.")};
    float vein=exp(-abs(v.x-.5)*53.);
    vec3 c=colour*(1.34+.87*rim)+pearl*(.21+vein+.81*pow(1.-v.y,3.));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00023)),.86);`,`
    face=mat3(instanceMatrix)*normal;
    seed=position.y*1.41+position.x*.38;
    ${Ko}`,"alpha","varying vec3 face; varying float seed;");i.forceSinglePass=!0;function o(d,c){const h=s.group(t,d.x,d.y,d.z,d.y*3);h.scale.setScalar(c);for(let m=0;m<5;m++){const u=new N(1,1,2,5),p=u.attributes.position,f=u.attributes.uv;for(let g=0;g<p.count;g++){const v=f.getX(g)-.5,b=f.getY(g);p.setXYZ(g,.52*v*bt(Ja*b),b-.19*b*b,.56*b*b+.11*bt(Ja*b)+v*v*.31*b)}u.computeVertexNormals(),s.put(h,i,u).rotation.y=m*Ja*.4}s.put(h,s.gold,new Qe(.15),0,.31,0).scale.y=2.8}function r(d,c,...h){const m=new va(h.map(([g,v,b])=>new Li(g,v,b))),u=h.length*3,p=new Wt(m,u,1,8),f=p.attributes.position;for(let g=0;g<=u;g++){const v=g/u,b=m.getPointAt(v),x=d*(.036+Math.pow(1-v,.69))*(1+.14*Yt(v*Ja*4));for(let w=0;w<=8;w++){const y=g*9+w,M=new Li().fromBufferAttribute(f,y).sub(b).multiplyScalar(x).add(b);f.setXYZ(y,M.x,M.y,M.z)}}p.computeVertexNormals(),s.put(t,a,p),c&&o(m.getPoint(1),c)}r(1.1,1.12,[0,-.8,0],[-.65,2.7,.3],[.58,5.7,0],[.1,8.3,.51],[1.24,11.4,0],[.49,14.2,-.81]);for(const d of Xo){for(let c=0;c<3;c++){const h=c*2.1+d;r(.49,0,[-.5,2.9,.26],[1.21*Yt(h),1.2,1.21*bt(h)],[3.1*Yt(h),-.21,3.1*bt(h)])}for(let c=0;c<3;c++){const h=2.1+3.1*c+d*.45,m=bt(c*3.71+d)*1.6,u=d*(4.68-.79*c),p=c===0?-.47:c===1?.42:.21;r(.58-.112*c,1.12,[p,h,.2],[u*.5,h+1.73,m],[u*.89,h+2.55,m*1.24],[u,h+3.89,m],[u*.79,h+5.23,m*.73]),r(.27,.78,[u*.48,h+1.72,m],[u*.54,h+3.11,m*1.54],[u*.42,h+4.3,m*1.37]),r(.21,.62,[u*.88,h+2.5,m*1.24],[u*1.11,h+2.9,m+.6],[u*1.12,h+3.71,m+1.18])}r(.35,.91,[.14,4.62,.08],[d*.78,5.32,d*2.12],[d*.31,6.11,d*3.53],[d*.66,7.36,d*3.61])}s.batch(t);for(const d of t.children)d instanceof Q&&Zo(s,d.geometry,d.material,e);const n=new O;s.put(n,Er(s,!0),s.octahedron()).scale.set(1,1.72,1),s.put(n,s.gold,new Qe(.14)).scale.y=2.45;const l=new ii;s.repeat(s,n,e.length*5,(d,c,h)=>{const m=2.4*c+h*.051,u=3.63+.42*bt(c);d.position.set(Yt(m)*u,2.34+2.24*(c%5)+.46*bt(h*.4+c),bt(m)*u),d.rotation.set(.28*bt(c),m+h*.21,.19*Yt(c+h*.17)),d.scale.setScalar(.68+.25*Yt(c*7)),d.matrixAutoUpdate=!1,d.matrix.multiplyMatrices(e[Math.floor(c/5)],l.compose(d.position,d.quaternion,d.scale))})}function Kd(s,e,t){const a=s.shader(`${fi}
    vec2 q=2.*v-1.;
    float r=dot(q,q);
    vec3 colour=${t?"metal*3.6+pearl*.72":Ts("seed")+"*5.2+pearl*.7"};
    float light=exp(-r*18.)+.24*exp(-r*3.8);
    gl_FragColor=vec4(colour,light*fade*exp(-dist*.019));`,`
    float id=float(gl_InstanceID);
    seed=id*2.39996;
    float age=fract(id*.47821+t*(.044+.016*sin(id*3.)));
    fade=smoothstep(.0,.11,age)*(1.-smoothstep(.76,1.,age));
    float a=seed+.42*sin(4.*age+seed);
    ${t?`
    float lane=floor(fract(id*.71283)*9.);
    a=lane*.69813+.062*sin(seed)+age*.9;
    float r=3.63+.27*sin(seed*3.)+.39*cos(age*7.+lane);
    vec3 loc=vec3(r*cos(a),age*16.,r*sin(a));`:`
    float r=2.21+2.93*fract(id*.67384);
    vec3 loc=vec3(r*cos(a),.28+age*10.+.24*sin(seed+t),r*sin(a));
    fade*=.68+.32*cos(seed+t*1.7);`}
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.83+.37*cos(seed));`,"add","varying float seed,fade;");a.forceSinglePass=!0;const i=t?new N(.126,.37):new N(.37,.37);Zo(s,i,a,e.flatMap(o=>Array(t?780:198).fill(o)))}const{PI:ht,cos:xt,sin:et,abs:Yn,asin:Zd,atan2:as,max:Qd,min:Xn,pow:Jd}=Math,Js=[-1,1],eh=J,Kn=be,ro=te.clamp,Ra=`
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.56,.84,1.06),vec3(1.14,.74,.34),heat);
  vec3 pearl=mix(vec3(.76,.90,1.06),vec3(1.04,.88,.68),heat);`,th=`
  vec3 zenith=mix(vec3(.006,.012,.028),vec3(.014,.009,.018),heat);
  vec3 lowGlow=mix(vec3(.042,.082,.152),vec3(.145,.068,.044),heat);
  vec3 c=zenith+lowGlow*exp(-y*4.2);
  vec2 sGrid=dome*152., sCell=floor(sGrid), sOff=fract(sGrid)-.18-.64*vec2(hash(sCell+5.),hash(sCell-9.));
  c+=pearl*smoothstep(.88,1.,hash(sCell))*exp(-dot(sOff,sOff)*96.)*smoothstep(.08,.45,y)*1.25;
  vec3 axis=normalize(vec3(0.,.245,-1.)), biteAxis=normalize(vec3(.036,.264,-1.));
  float r=length(d-axis), bite=length(d-biteAxis), az=bearingAngle(vec2(d.x,d.y-axis.y));
  float veilRay=.62+.42*n(vec2(az*10.,r*16.-t*.035));
  float crescent=(1.-smoothstep(.111,.118,r))*smoothstep(.095,.106,bite);
  c+=gold*(.32*exp(-abs(r-.118)*13.)*veilRay+.88*exp(-abs(r-.116)*82.));
  c=mix(vec3(.005,.006,.012),c,smoothstep(.110,.118,r));
  c+=pearl*crescent*2.35+gold*exp(-abs(r-.116)*260.)*1.15;
  vec2 str=vec2(d.x*3.1+d.z*1.5+t*.014,y*17.);
  str+=.42*vec2(n(str*.85),n(str*.9+13.));
  float bank=.54*n(str)+.30*n(str*2.4+t*.009)+.16*n(str*5.8);
  float strata=smoothstep(.34,.80,bank)*smoothstep(.01,.16,y)*(1.-smoothstep(.36,.74,y));
  vec3 cloudCol=mix(vec3(.014,.022,.042),vec3(.032,.020,.026),heat)+gold*(.18+.72*exp(-r*3.6))*bank;
  c=mix(c,cloudCol,strata*.78);
  vec2 eg=vec2(bearingAngle(d.xz)*24.,y*28.-t*.085), ec=floor(eg);
  vec2 ed=fract(eg)-.2-.6*vec2(hash(ec+3.),hash(ec-7.));
  float ember=exp(-dot(ed,ed)*72.)*smoothstep(.79,1.,hash(ec))*exp(-y*4.5);
  c+=gold*ember*(.95+.6*sin(t*1.6+hash(ec)*24.));
  if(cameraPosition.y<0. && d.z<0.){
    float sheen=n(vec2(d.x*16.,y*150.-t*.38));
    c+=gold*1.8*smoothstep(.38,.90,sheen)*exp(-abs(d.x)*8.-abs(y-.22)*3.8);
  }`,ah=`
  vec3 indigo=mix(vec3(.016,.032,.068),vec3(.034,.022,.056),heat);
  vec3 opal=mix(vec3(.10,.20,.34),vec3(.24,.16,.24),heat);
  vec3 sheen=.5+.5*cos(y*7.+n(dome*4.+t*.02)*3.2+vec3(0.,1.7,3.4));
  vec3 c=mix(indigo,opal*(.68+.42*sheen),exp(-y*2.4));
  vec2 sGrid=dome*138., sCell=floor(sGrid), sOff=fract(sGrid)-.18-.64*vec2(hash(sCell+11.),hash(sCell-4.));
  c+=pearl*smoothstep(.87,1.,hash(sCell))*exp(-dot(sOff,sOff)*92.)*smoothstep(.10,.55,y);
  vec3 axis=normalize(vec3(0.,.74,-.67)), side=vec3(1.,0.,0.), upO=cross(axis,side);
  vec2 oq=vec2(dot(d,side),dot(d,upO));
  float orad=length(d-axis), oaz=bearingAngle(oq);
  float curl=n(vec2(oaz*3.2+t*.03,orad*6.5-t*.09))+.45*n(vec2(oaz*7.,orad*14.-t*.15));
  float rib1=exp(-abs(sin(oaz*5.+orad*11.-t*.22+curl*2.2))*9.5);
  float rib2=exp(-abs(sin(oaz*3.-orad*8.+t*.14+curl*1.8))*11.5);
  float env=smoothstep(.11,.28,orad)*smoothstep(.02,.20,y)*exp(-orad*1.12);
  c+=mix(pearl,gold,.5+.5*sin(oaz*2.+orad*5.))*(rib1*.52+rib2*.34)*(.46+.54*curl)*env;
  c*=.28+.72*smoothstep(.134,.148,orad);
  c+=pearl*(1.85*exp(-abs(orad-.145)*210.)+.36*exp(-abs(orad-.145)*26.));
  c+=gold*(.92*exp(-abs(orad-.192)*270.)+.22*exp(-abs(orad-.192)*32.))*(.72+.28*sin(oaz*6.-t*.18));`;function sh(s,e){const t=s==="robed_vigil_procession";if(!t&&s!=="veiled_choir_amphitheater")return;const a=new D,i={color:t?2826281:3616068,density:t?.014:.013,background:t?460559:658200,sunPosition:t?[-3,9,-16]:[2,14,-10],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new D,waterGlow:new D},o=`${Ra}
    vec3 d=normalize(ray); float y=max(0.,d.y); vec2 dome=d.xz/(1.+y);
    ${t?th:ah}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.085,y)),1.);`;function r(n){t?ih(n,e):oh(n,e);const l=new D,d=new D,c=new D,m=[[a,t?1714237:1847111,i.color],[l,t?11919103:12773119,t?16763269:16768941],[d,t?10665950:11586792,t?13350095:14470376],[c,t?1516858:1583424,t?3283992:3416886],[n.stone.color,t?5794690:6584980,t?5391690:6181992],[n.basalt.color,t?1384499:1318962,t?1775392:1709604],[n.brass.color,t?10405608:11129584,t?15247190:15448693],[n.brass.emissive,t?662582:728888,t?5251845:4860171],[n.gold.color,t?9426687:10281215,t?16760412:16765568],[i.waterTint,t?9021896:10205400,t?10259353:11970764],[i.waterGlow,t?529190:595499,t?1445144:1446184]].map(([u,p,f])=>[u,new D(p),new D(f)]);return u=>{const p=te.smoothstep(u,.28,.9);for(const[f,g,v]of m)f.lerpColors(g,v,p);n.gold.color.multiplyScalar(2.6),i.sunColor=l.getHex(),i.hemiSky=d.getHex(),i.hemiGround=c.getHex(),i.sunIntensity=(t?2.15:2.35)+p*.52,i.hemiIntensity=t?1.08:1.18}}return{sky:o,fog:i,haze:a,build:r}}function Zn(s,e,t,a){const i=new we(e,t,a.length);a.forEach((o,r)=>i.setMatrixAt(r,o)),i.frustumCulled=!1,s.root.add(i)}function vs(s,e,t){s.batch(e);for(const a of e.children)a instanceof Q&&Zn(s,a.geometry,a.material,t)}function qt(s,e,t,a,i,o=i,r=i){return new Kn().makeRotationY(a).scale(new eh(i,o,r)).setPosition(s,e,t)}function Qn(s,e){const t=new O,a=(i,o,r)=>{const n=new Ze(i.map(([c,h])=>new De(c,h)),o),l=n.attributes.position,d=n.attributes.uv;for(let c=0;c<l.count;c++){const[h,m,u,p]=r(l.getX(c),l.getY(c),l.getZ(c));l.setXYZ(c,h,m,u),d.setXY(c,p,ro(m,0,1))}n.computeVertexNormals(),s.put(t,e,n)};return a([[.182,0],[.162,.09],[.136,.22],[.112,.39],[.098,.55],[.126,.69],[.134,.76],[.088,.81],[.054,.845]],32,(i,o,r)=>{const n=as(r,i),l=Jd(1-Xn(1,o/.78),1.35),d=1+(.098*et(n*6+o*2.6)+.052*et(n*10-o*3.8)+.024*xt(n*14+o*2.1))*(.24+.76*l);return[i*d,o,r*d*(.74+.28*l)+(r<0?-.105*l*l:0),.15]}),a([[.162,.52],[.156,.6],[.15,.68],[.14,.76],[.088,.812],[.056,.84]],26,(i,o,r)=>{const n=as(r,i),l=-.068*xt(n-.28)*(1-ro((o-.52)/.32,0,1)),d=1+.064*et(n*7+.8);return[i*d*1.04,o+l,r*d*.76,.54]}),a([[.058,.8],[.082,.855],[.086,.912],[.07,.96],[.042,.988],[.016,.998],[.002,1]],24,(i,o,r)=>{const n=ro((o-.8)/.2,0,1),l=.034*et(n*ht)-.028*n*n,d=r>.022&&o>.832&&o<.952&&Yn(i)<.058;return[i*.88,o,(d?r*.44:r*1.12)+l,d?.92:.38]}),t}function Jn(s){const e=s.shader(`${Ra}
    float h=clamp(v.y,0.,1.), hemFade=smoothstep(0.,.22,h);
    if(hemFade<.015)discard;
    vec3 N=normalize(gl_FrontFacing?face:-face), V=normalize(cameraPosition-p);
    float fres=pow(1.-abs(dot(N,V)),3.1);
    vec3 core=mix(vec3(.014,.022,.042),vec3(.032,.019,.016),heat);
    float cloth=.84+.16*n(vec2((p.x+p.z)*5.2+seed,h*16.));
    float key=max(0.,dot(N,normalize(vec3(-.25,.62,-.74)))*.55+.45);
    float trim=smoothstep(.46,.52,v.x)*(1.-smoothstep(.58,.66,v.x))*exp(-abs(h-.52)*46.);
    float isVoid=smoothstep(.84,.91,v.x);
    vec3 voidCol=mix(vec3(.006,.010,.020),vec3(.012,.007,.007),heat)+gold*fres*.24;
    vec3 c=mix(core*cloth*(.44+.62*key)+gold*(fres*1.38+trim*.56)+pearl*fres*fres*.46,voidCol,isVoid);
    c=mix(c,haze*1.12+gold*.22,(1.-smoothstep(0.,.24,h))*hemFade*.62);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),clamp(hemFade*(.94+.06*fres),0.,.98));`,`
    float hem=pow(1.-clamp(v.y,0.,1.),2.);
    vec3 wp=(instanceMatrix*vec4(p,1.)).xyz;
    wp.x+=sin(t*1.3+wp.x*1.6+wp.z*.85+wp.y*3.5)*hem*.08;
    wp.z+=cos(t*.92+wp.z*1.3-wp.x*.7+wp.y*2.6)*hem*.055;
    wp.y+=sin(t*.65+float(gl_InstanceID)*1.73)*.022;
    p=wp; face=mat3(instanceMatrix)*normal; seed=float(gl_InstanceID)*1.618;`,"alpha","varying vec3 face; varying float seed;");return e.side=it,e.depthWrite=!0,e.forceSinglePass=!0,e}function el(s,e){const t=e.filter(o=>o.halo);if(!t.length)return;const a=s.shader(`${Ra}
    float taper=sin(v.x*3.14159), pulse=.74+.26*sin(t*1.15+v.x*8.+seed);
    gl_FragColor=vec4(mix(gold,pearl,.45)*pulse,taper*.58*exp(-dist*.016));`,`
    seed=float(gl_InstanceID)*1.91; p.y+=sin(t*.65+seed)*.02; p=(instanceMatrix*vec4(p,1.)).xyz;`,"add","varying float seed;");a.forceSinglePass=!0;const i=new Ie(.16,.0045,6,36,ht*1.32);Zn(s,i,a,t.map(o=>qt(o.x-et(o.yaw)*.09*o.h,o.y+o.h*.92,o.z-xt(o.yaw)*.09*o.h,o.yaw,o.h).multiply(new Kn().makeRotationZ(-ht*.16))))}function tl(s,e,t){const a=[],i=[];for(let l=0;l<(t?1400:1650);l++){const d=s.rand()*ht*2,c=(t?10:6.5)+s.rand()*(e?24:18);a.push(e?xt(d)*c:(s.rand()<.5?-1:1)*(5.8+s.rand()*17),.25+s.rand()*13,e?et(d)*c:-32+s.rand()*88),i.push(s.rand(),s.rand())}const o=new Fe;o.setAttribute("position",new ze(a,3)),o.setAttribute("uv",new ze(i,2));const r=s.shader(`${Ra}
    vec2 q=gl_PointCoord-.5;
    float dotGlow=exp(-dot(q,q)*22.)*(.68+.32*sin(t*1.5+v.y*48.));
    gl_FragColor=vec4(mix(gold,pearl,step(.58,v.y))*1.45,dotGlow*fade*exp(-dist*.018));`,`
    float ph=v.y*62.83, cyc=fract(v.x+t*(.028+.022*v.y));
    p.y=mod(p.y+t*(.22+.26*v.y),13.5);
    p.xz+=vec2(sin(t*.32+ph+p.y*.35),cos(t*.27+ph))*${t?".85":".52"};
    fade=sin(p.y*.232)*(.42+.58*sin(cyc*3.14159));
    gl_PointSize=clamp(54.*(.55+v.y)/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.8,6.5);`,"add","varying float fade;"),n=new _e(o,r);n.frustumCulled=!1,s.root.add(n)}function ih(s,e){const t=[],a=[],i=[];if(e)for(let h=0;h<4;h++){const m=h*ht/2;for(const u of Js){for(const[p,f,g,v]of[[5.8,-12.4,2.32,!1],[6.4,-18.8,2.82,!0],[7.1,-25.4,3.38,!0]]){const b=u*p,x=b*xt(m)+f*et(m),w=f*xt(m)-b*et(m);t.push({x,y:.08,z:w,yaw:as(f*et(m)-x,f*xt(m)-w)-u*.14,h:g,halo:v})}for(const[p,f,g]of[[10.8,-15.5,.86],[12.4,-27.5,1.12]]){const v=u*p,b=v*xt(m)+f*et(m),x=f*xt(m)-v*et(m);i.push(qt(b,0,x,as(-b,-x),1,g,1))}}}else{for(let h=0;h<10;h++){const m=-18+h*8,u=s.walkBounds.kind==="corridor"&&m>=0&&m<=46?s.walkBounds.curveFn(m):0,p=s.stairs&&Yn(m-16)<7?9.8:6.2+h%3*.55,f=3.45-h/9*1.15;for(const g of Js){const v=g>0?Qd(u+p,p):Xn(u-p,-p);t.push({x:v,y:.08,z:m,yaw:as(u-v,2.2),h:f,halo:h%2===0})}}for(let h=0;h<7;h++){const m=-22+h*12,u=.82+.34*(1-h/6);for(const p of Js)i.push(qt(p*(13.4+h%2*2.2),0,m,-p*ht*.45,1,u,1))}}for(const h of t)a.push(qt(h.x+et(h.yaw)*.52+xt(h.yaw)*.32,h.y+h.h*.68,h.z+xt(h.yaw)*.52-et(h.yaw)*.32,h.yaw,1));const o=e?-34:-36;t.push({x:0,y:.08,z:o,yaw:0,h:7.5,halo:!0}),vs(s,Qn(s,Jn(s)),t.map(h=>qt(h.x,h.y,h.z,h.yaw,h.h))),el(s,t);const r=new O;s.ring(r,s.brass,.19,.018,0,0,0).rotation.y=.4,s.ring(r,s.brass,.15,.012,0,0,0).rotation.x=ht/2,s.ball(r,s.gold,.075,0,0,0);const n=s.shader(`${Ra}
    float d=length(v-.5)*2., glow=exp(-d*d*9.)+.24*pow(max(0.,1.-d),3.);
    gl_FragColor=vec4(mix(gold,pearl,.35)*1.45,glow*(.76+.24*sin(t*1.4+seed))*exp(-dist*.018));`,`
    seed=float(gl_InstanceID)*2.31; p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*position;`,"add","varying float seed;");n.forceSinglePass=!0,s.put(r,n,new N(1.55,1.55)),s.repeat(s,r,a.length,(h,m,u)=>{h.position.setFromMatrixPosition(a[m]),h.position.y+=.1*et(u*.75+m*2.31),h.rotation.y=u*.28+m});const l=s.shader(`${Ra}
    float edge=exp(-abs(v.x-.5)*14.)*smoothstep(0.,.06,v.y)*(1.-smoothstep(.94,1.,v.y));
    gl_FragColor=vec4(mix(gold,pearl,.4)*2.1*(.82+.18*sin(t*.85+p.y*.55+seed)),edge*exp(-dist*.014));`,`
    seed=float(gl_InstanceID)*1.7; p=(instanceMatrix*vec4(p,1.)).xyz;`,"add","varying float seed;");l.forceSinglePass=!0;const d=new O;s.bevel(d,s.basalt,1.32,11.4,.92,0,5.5,0,.06),s.bevel(d,s.brass,1.44,.16,1.04,0,.35,0,.03),s.bevel(d,s.brass,1.38,.12,.98,0,11.15,0,.02),s.put(d,l,new N(.16,9.8),0,5.8,.48),vs(s,d,i);const c=s.shader(`${Ra}
    float silk=.55+.45*sin(v.x*34.+v.y*6.-t*.38+n(v*6.)*2.4);
    float edge=sin(v.x*3.14159)*smoothstep(0.,.18,v.y)*(1.-smoothstep(.65,1.,v.y));
    gl_FragColor=vec4(mix(gold,pearl,v.y*.65)*(exp(-abs(v.x-.5)*9.)+.35*silk),edge*(.22+.36*silk)*exp(-dist*.011));`,`
    float lift=smoothstep(.08,1.,v.y);
    p.z+=sin(t*.55+v.y*4.+p.x*.9)*.34*lift; p.x+=cos(t*.42+v.y*3.)*.22*lift;`,"add");c.forceSinglePass=!0;for(const h of Js){const m=new N(3.2,12.6,12,28),u=m.attributes.position,p=m.attributes.uv;for(let f=0;f<u.count;f++){const g=p.getY(f);u.setXYZ(f,u.getX(f)+h*(.65*g+.45*g*g),u.getY(f),u.getZ(f)-.9*et(g*ht))}m.computeVertexNormals(),s.put(s.root,c,m,h*2.15,6.7,o-1.25).rotation.y=-h*.28}tl(s,e,!1)}function oh(s,e){const t=[.28,.92,1.66,2.48],a=[],i=[];if(e){const n=[14.5,18.4,22.4,26.5],l=new O;for(let c=0;c<4;c++){const h=n[c],m=h-1.92,u=Zd(5.3/m),p=ht/2-u,f=new _t;f.absarc(0,0,h+1.92,u,p,!1),f.absarc(0,0,m,p,u,!0),f.closePath();const g=new Ht(f,{depth:t[c]+.28,bevelEnabled:!1,curveSegments:32}).rotateX(-ht/2);s.put(l,s.basalt,g,0,-.28,0),s.put(l,s.gold,new Ie(m+.04,.032,5,36,p-u).rotateZ(u).rotateX(-ht/2),0,t[c]+.02,0)}vs(s,l,[0,1,2,3].map(c=>qt(0,0,0,c*ht/2,1)));const d=[[.58,.99],[.48,1.09],[.4,1.17],[.34,.785,1.23]];for(let c=0;c<4;c++){const h=c*ht/2;for(let m=0;m<4;m++)d[m].forEach((u,p)=>{const f=h+u,g=xt(f)*n[m],v=-et(f)*n[m];a.push({x:g,y:t[m]+.04,z:v,yaw:as(-g,-v)+(p-.5)*.05,h:1.88+m*.34+p%2*.16,halo:m>=2})});for(let m=0;m<4;m++)i.push(qt(xt(h+.28+m*.33)*29.2,7.2,-et(h+.28+m*.33)*29.2,h+.28+m*.33,1))}}else{const n=[10.2,13.4,16.8,20.2],l=new O;for(let c=0;c<4;c++){const h=t[c]+.28;s.bevel(l,s.basalt,3.25,h,68,n[c],-.28+h/2,0,.05),s.bevel(l,s.gold,.055,.045,67.8,n[c]-1.58,t[c]+.02,0,.01)}vs(s,l,[qt(0,0,18,0,1),qt(0,0,18,ht,1)]);const d=[[-6,9,25,41],[-12,1,14,28,42],[-14,-1,13,27,44],[-10,6,23,39]];for(const c of Js){for(let h=0;h<4;h++)d[h].forEach((m,u)=>{a.push({x:c*n[h],y:t[h]+.04,z:m,yaw:as(-c*n[h],m>18?-3:3),h:1.86+h*.36+u%2*.14,halo:h>=2})});for(let h=0;h<8;h++)i.push(qt(c*22.8,7.2,-14+h*9,c*.4,1))}}vs(s,Qn(s,Jn(s)),a.map(n=>qt(n.x,n.y,n.z,n.yaw,n.h))),el(s,a);const o=s.shader(`${Ra}
    vec2 uvM=vec2(v.x*3.2+seed,v.y*4.5-t*.13);
    float wisp=.58*n(uvM+n(uvM*.85))+.42*n(uvM*2.6-t*.08);
    float shape=pow(sin(v.x*3.14159),2.)*smoothstep(0.,.18,v.y)*(1.-smoothstep(.52,1.,v.y));
    gl_FragColor=vec4(mix(haze*1.2,mix(pearl,gold,.45),.42+.35*wisp),shape*(.12+.26*wisp)*exp(-dist*.015));`,`
    seed=float(gl_InstanceID)*2.17; p.x+=sin(t*.4+v.y*3.2+seed)*.26*v.y; p=(instanceMatrix*vec4(p,1.)).xyz;`,"add","varying float seed;");o.forceSinglePass=!0;const r=new O;s.put(r,o,new N(4.4,15.2,4,16)),s.put(r,o,new N(4.4,15.2,4,16)).rotation.y=ht/2,vs(s,r,i),tl(s,e,!0)}const{PI:Ea,sin:st,cos:wt,abs:Oi,min:rh}=Math,ha=[-1,1],_o=be,Fs=te.smoothstep,Qo="p=(instanceMatrix*vec4(p,1.)).xyz;",ls=`
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.26,.74,1.),vec3(1.,.47,.112),heat);
  vec3 pearl=mix(vec3(.68,.92,1.),vec3(1.,.83,.56),heat);`,nh=`
  vec3 c=vec3(.006,.009,.023)+mix(vec3(.055,.105,.21),vec3(.17,.067,.057),heat)*exp(-4.*y);
  vec3 axis=normalize(vec3(0.,.475,-1.));
  float r=length(d-axis), rim=abs(r-.094);
  vec2 q=vec2(d.x,dot(d,vec3(0.,-axis.z,axis.y)));
  float a=bearingAngle(q), raylet=n(vec2(cos(a),sin(a))*32.+r*21.-t*.07);
  float lunar=smoothstep(.119,.122,length(vec2(q.x,abs(q.y)+.053)));
  c+=gold*(.18+raylet*.38)*exp(-rim*14.);
  c=mix(vec3(.004,.006,.014)+pearl*lunar*2.7,c,smoothstep(.092,.095,r));
  c+=gold*((.029+1.4*lunar)*exp(-rim*435.)+.23*exp(-rim*64.));
  c+=pearl*.72*exp(-abs(q.x)*590.-r*6.)*smoothstep(.085,.108,r)*step(0.,dot(axis,d));
  vec2 st=dome*168.+vec2(.09,-.24)*t, cell=floor(st);
  vec2 pt=fract(st)-.16-.68*vec2(hash(cell+8.),hash(cell-2.));
  c+=gold*1.72*exp(-dot(pt,pt)*106.)*smoothstep(.86,1.,hash(cell))*smoothstep(.094,.10,r);
  if(cameraPosition.y<0. && d.z<0.){
    float glitter=smoothstep(.48,.84,n(vec2(d.x*27.,y*260.-t*.43)));
    c+=pearl*glitter*1.5*exp(-abs(d.x)*13.-abs(y-axis.y)*3.);
  }`,lh=`
  vec3 dusk=mix(vec3(.019,.032,.105),vec3(.046,.024,.084),heat);
  vec3 ochre=mix(vec3(.32,.54,.79),vec3(1.,.32,.06),heat);
  vec3 c=dusk+ochre*exp(-y*4.4);
  vec3 axis=normalize(vec3(-.054,.369,-1.)), right=normalize(cross(axis,vec3(0,1,0)));
  vec2 q=vec2(dot(d,right),dot(d,cross(right,axis)))/max(.1,dot(d,axis));
  q=mat2(.963,-.27,.27,.963)*q;
  float r=length(q), rim=abs(r-.223);
  c+=gold*exp(-rim*12.)*.66;
  if(r<.227){
    vec3 sphere=vec3(q/.223,sqrt(max(0.,1.-r*r/.049729)));
    float lat=sphere.y-.19*sphere.z;
    vec2 jets=vec2(sphere.x*4.-t*.014,lat*19.);
    jets.y+=.8*n(jets*.64)+.22*n(jets*3.);
    float bands=.47*n(jets)+.28*n(jets*3.)+.15*n(jets*9.)+.10*sin(jets.y*7.);
    float key=smoothstep(-.23,.86,dot(sphere,vec3(.89,.38,.07)));
    vec3 body=dusk+mix(ochre*.26,pearl,bands)*key*(.29+gold);
    body*=.47+.53*smoothstep(.018,.04,abs(lat+.16));
    c=mix(body+gold*exp(-sphere.z*5.),c,smoothstep(.221,.225,r));
  }
  c+=pearl*exp(-rim*402.)*(.65+smoothstep(-.12,.15,q.x));
  float orbit=length(vec2(q.x,5.25*q.y));
  float bands=smoothstep(.267,.28,orbit)*(1.-smoothstep(.415,.424,orbit));
  bands*=.28+.72*smoothstep(.003,.009,abs(orbit-.356));
  float rings=bands*(.73+.16*cos(orbit*307.)+.11*sin(orbit*929.))+exp(-abs(orbit-.449)*392.);
  c+=pearl*rings*(.38+smoothstep(-.37,.28,q.x))*max(step(.223,r),step(q.y,0.));
  vec3 sun=d-normalize(vec3(.204,.408,-1.));
  float cres=smoothstep(.044,.047,length(sun+vec3(.015,.006,0.)));
  c=mix(dusk+pearl*4.*cres,c,smoothstep(.044,.047,length(sun)));
  c+=gold*.86*exp(-abs(length(sun)-.046)*25.);
  vec2 wind=vec2(d.x*3.+d.z*2.-t*.021,y*29.-d.x*2.);
  wind.y+=n(dome*6.)*1.7+n(wind*.83);
  float dust=.52*n(wind)+.32*n(wind*2.57)+.16*n(wind*7.);
  c=mix(c,ochre*(.18+2.6*dust),smoothstep(.24,.77,dust)*exp(-y*4.1));
  c+=pearl*.55*exp(-y*10.);`;function ch(s,e){const t=s==="robed_dunes_monolith_pilgrimage";if(!t&&s!=="mirror_hall_robed_endless")return;const a=new D,i={color:t?14649424:3746103,density:t?.013:.0095,background:592925,sunPosition:[6,9,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new D,waterGlow:new D},o=`${ls}
    vec3 d=normalize(ray); float y=max(0.,d.y); vec2 dome=d.xz/(1.+y);
    ${t?lh:nh}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.086,y)),1.);`;function r(n){t?hh(n,e):dh(n,e),mh(n,e,t),uh(n,e,t);const l=new D,d=new D,c=new D,m=[[a,t?9021128:1781834,i.color],[l,12049663,t?16762243:16767912],[d,11389423,t?16767932:11974891],[c,2110546,t?11225136:3940650],[n.stone.color,t?8625077:4413812,t?12086853:4405061],[n.basalt.color,1517117,t?3678762:1446431],[n.brass.color,9031416,16168023],[n.brass.emissive,597564,4332292],[n.gold.color,9823231,16759383],[i.waterTint,10339563,t?16763798:12164522],[i.waterGlow,397349,t?3214857:919572]].map(([u,p,f])=>[u,new D(p),new D(f)]);return u=>{const p=Fs(u,.28,.9);for(const[f,g,v]of m)f.lerpColors(g,v,p);n.gold.color.multiplyScalar(2.6),i.sunColor=l.getHex(),i.hemiSky=d.getHex(),i.hemiGround=c.getHex(),i.sunIntensity=2.25+.64*p,i.hemiIntensity=t?1.24:1.04}}return{sky:o,fog:i,haze:a,build:r}}function Ya(s,e,t,a=1){return new _o().makeRotationY(t).scale(new J().setScalar(a)).setPosition(s,0,e)}function al(s,e,t){s.batch(e);for(const a of e.children)if(a instanceof Q){const i=new we(a.geometry,a.material,t.length);t.forEach((o,r)=>i.setMatrixAt(r,o)),s.root.add(i)}}function dh(s,e){const t=new O,a=[Ya(0,-46,0,1.62)];for(const r of ha)if(a.push(Ya(r*10.6,-44,-r*.29,1.13)),e)for(const n of ha){for(const l of[11,20,29,38])a.push(Ya(10*r,n*l,-r*1.21));for(const l of[19,28,37])a.push(Ya(l*r,n*10,n<0?-r*.36:Ea+r*.36))}else for(let n=-33;n<=57;n+=9)a.push(Ya(r*11,n,-r*1.22));const i=s.shader(`${ls}
    vec3 eye=normalize(cameraPosition-p);
    float incidence=abs(dot(eye,axis));
    float fres=pow(max(0.,1.-incidence),3.);
    vec2 focus=vec2(dot(eye,vec3(axis.z,0.,-axis.x))*1.65,1.67+eye.y*2.);
    vec3 c=vec3(.008,.015,.037)+vec3(.057,.118,.185)*fres;
    float depth=1., glow=1.;
    for(int i=0;i<8;i++){
      vec2 q=focus+(v-focus)*depth;
      float x=abs(q.x), roof=max(0.,q.y-6.);
      float edge=3.-x-.1875*roof*roof;
      float rib=min(abs(edge),abs(edge-.23));
      float wick=length(vec2(x-2.37,(q.y-1.94)*.68));
      float ray=exp(-abs(x-2.37)*11.)*(1.-smoothstep(.88,1.08,abs(q.y-.9)));
      float light=.82+.18*sin(float(i)*2.1+t*3.1);
      c+=gold*glow*(.42*exp(-rib*13.)+.052*exp(-abs(edge)*1.9)+.15*ray);
      c+=pearl*light*glow*(3.6*exp(-wick*10.)+.17*exp(-wick*1.84));
      glow*=.807; depth*=1.43;
    }
    vec3 refl=reflect(-eye,axis);
    float band=abs(refl.y-.29+.19*sin(4.*refl.x+refl.z));
    c+=pearl*(.09+.62*fres)*exp(-band*7.)*(.8+.2*n(v*vec2(36.,.89)));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.000078)),1.);`,"axis=normalize(instanceMatrix[2].xyz);"+Qo,"solid","varying vec3 axis;"),o=new _t;o.moveTo(-3,-.25),o.lineTo(-3,6),o.quadraticCurveTo(-3,8,0,10),o.quadraticCurveTo(3,8,3,6),o.lineTo(3,-.25),o.closePath(),s.put(t,i,new ql(o));for(const r of ha){for(const[l,d,c,h]of[[s.basalt,3,.94,1.14],[s.brass,3,.13,1.3],[s.brass,3.7,.1,1.25],[s.gold,3.24,.033,1.17]]){const m=new _t;m.moveTo(r*d,-.3),m.lineTo(r*d,6),m.quadraticCurveTo(r*d,8,0,7+d),m.lineTo(0,7+d+c),m.quadraticCurveTo(r*(d+c),8,r*(d+c),6),m.lineTo(r*(d+c),-.3),m.closePath(),s.put(t,l,new Ht(m,{depth:h,bevelEnabled:!1}),0,0,-h/2)}const n=r*3.48;s.put(t,s.basalt,new ce(.28,.39,7.6,10),n,3.6,.64);for(const l of[.31,.55,5.9,6.14,7.38])s.put(t,s.brass,new ce(.41,.44,.14,10),n,l,.64);s.put(t,s.brass,new xs(.29,1.98,6),n,8.39,.64),s.bevel(t,s.gold,.039,5.14,.046,n,3.24,1.01)}s.ring(t,s.brass,.54,.055,0,9.3,.73),s.put(t,s.gold,new Qe(.15),0,9.3,.73).scale.y=2.85,al(s,t,a)}function hh(s,e){const t=new O,a=[];for(const r of ha)a.push(Ya(r*7.9,-46,-r*.25,.79).multiply(new _o().makeRotationZ(-r*.16))),(e?[-26,-14,14,29]:[-26,-7,11,30,49]).forEach((l,d)=>{const c=-r*(1.07+.24*wt(d*4));a.push(Ya(r*(17+d%2*3),l,c,.86+.22*st(d*2.7+r)).multiply(new _o().makeRotationZ(-r*(.17+.12*wt(d)))))});for(const r of ha){s.bevel(t,s.basalt,2.77,20.5,3.18,r*1.55,9,0,.105),s.bevel(t,s.brass,.12,20.46,3.19,r*.17,9,0);for(let n=0;n<4;n++){const l=17.6-n*2.18;s.bevel(t,s.basalt,.45,l,3.41,r*(3.23+n*.51),l/2-.62,0),s.bevel(t,n===1?s.gold:s.brass,.046,l-.6,.09,r*(3.23+n*.51),l/2-.62,1.71)}}s.bevel(t,s.gold,.24,19.5,.64,0,9.45,1.01);for(const[r,n,l]of[[4.92,.17,s.brass],[4.58,.037,s.gold],[3.92,.066,s.brass]])s.ring(t,l,r,n,0,9,1.95);for(let r=0;r<48;r++){const n=Ea*r/24;s.put(t,r%6?s.brass:s.gold,new ne(.061,r%6?.26:1.04,.095),4.37*st(n),9+4.37*wt(n),1.96).rotation.z=-n}const i=s.shader(`${ls}
    float g=exp(-abs(v.x-.5)*8.)*(.82+.18*sin(t+p.y*.7));
    gl_FragColor=vec4(gold,g*exp(-dist*.018));`,Qo,"add");i.forceSinglePass=!0,s.put(t,i,new N(3.2,19),0,9.5,1.67),al(s,t,a);const o=s.shader(`${ls}
    vec2 q=p.xz;
    float ripple=sin(q.x*8.+q.y*2.6+n(q*.71)*5.+n(q*.12)*14.);
    float light=dot(normalize(facet),normalize(vec3(.49,.53,-.76)));
    float grain=hash(floor(q*144.));
    vec3 shade=mix(vec3(.036,.054,.147),vec3(.155,.043,.039),heat);
    vec3 c=mix(shade,gold*(.61+.28*light),smoothstep(.07,.87,light+.045*ripple));
    c*=.93+.09*grain+.05*ripple;
    c+=pearl*pow(max(0.,light),8.)*.34;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00039)),1.);`,"facet=normal;","solid","varying vec3 facet;");for(const r of ha)for(const n of e?ha:[1]){const l=new N(1,1,86,e?94:164),{position:d,uv:c}=l.attributes;for(let h=0;h<d.count;h++){const m=c.getX(h),u=e?n*(6+55*c.getY(h)):108*c.getY(h)-46,p=m*42,f=p*.46+st(u*.19+r)*1.7+.17*u,v=(1.3+(1-Oi(st(f+.48*st(f))))*(1.9+1.6*st(.16*u+p*.09))+1.09*st(u*.24+.34*p))*Fs(p,0,13);d.setXYZ(h,r*(9.6+p+1.2*st(u*.32)),v*(e?Fs(Oi(u),6,12):1)-.37,u)}if(l.computeVertexNormals(),r*n>0){const h=l.attributes.normal;for(let m=0;m<h.count;m++)h.setXYZ(m,-h.getX(m),-h.getY(m),-h.getZ(m))}s.put(s.root,o,l)}}function ph(s,e){const t=new O,a=s.shader(`${ls}
    float h=clamp(v.y,0.,1.), fade=smoothstep(0.0, 0.24, h);
    if(fade<.006) discard;
    vec3 N=normalize(facet), eye=normalize(cameraPosition-p);
    float fres=pow(max(0.,1.-abs(dot(N,eye))),3.8);
    float key=clamp(.5+.5*dot(N,normalize(vec3(.58,.42,-.72))),0.,1.);
    float nap=.74+.26*n(vec2((p.x+p.z)*22.,p.y*6.));
    vec3 dye=mix(vec3(.011,.026,.057),vec3(.039,.015,.022),heat);
    vec3 c=dye*nap*(.32+key*1.35)+gold*(.065*pow(key,5.)+fres*(.22+.78*key));
    c+=pearl*(.42*fres*fres+.35*smoothstep(.58,.98,v.x));
    c=mix(c,vec3(.0006,.0007,.001),smoothstep(.04,.44,-v.x));
    c=mix(c,haze+.19*gold,1.-fade);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*${e?".00027":".00013"})),fade);`,`
    float h=clamp(v.y,0.,1.), trail=pow(1.-h,2.);
    float phase=float(gl_InstanceID)*2.399+p.y*7.+p.x*4.;
    p.x+=trail*sin(t*1.6+phase)*${e?".089":".012"};
    p.z-=trail*${e?"(.19+.067*cos(t*1.37+phase))":".036"};
    facet=mat3(instanceMatrix)*normal; ${Qo}`,"alpha","varying vec3 facet;");a.depthWrite=!0,a.forceSinglePass=!0;const i=(o,r)=>{const n=new Ze(o.map(([c,h])=>new De(c,h)),40),{position:l,uv:d}=n.attributes;for(let c=0;c<l.count;c++){const h=c%o.length,m=d.getX(c)*Ea*2,[u,p]=o[h],f=1+.088*st(9*m+2*p)+.044*wt(13*m-3*p)+.039*st(5*m+r);if(r===3){const g=-wt(m),v=Fs(p,.014,.115),b=.904+g*u*1.34+.012*v;l.setXYZ(c,st(m)*u*(.89-.17*g),b,p+.029*v*g),d.setXY(c,h>=7?-1:h===5?1:0,b)}else{const g=r?(1-d.getY(c))*(.044*wt(m)+.045*wt(2*m+r*.38)):0;l.setXYZ(c,st(m)*u*f,p-g,wt(m)*u*f*.76-.07*(1-p)**3),d.setXY(c,r&&!h?1:0,p-g)}}n.computeVertexNormals(),s.put(t,a,n)};return i([[.184,0],[.176,.085],[.143,.21],[.115,.38],[.101,.55],[.118,.72],[.107,.78],[.046,.85]],0),i([[.157,.55],[.156,.57],[.142,.682],[.131,.753],[.094,.8],[.052,.84]],1),i([[.152,.685],[.151,.702],[.136,.767],[.091,.813],[.054,.85],[.025,.88]],2),i([[0,-.087],[.044,-.076],[.072,-.044],[.076,.016],[.071,.071],[.066,.092],[.058,.08],[.049,.055],[0,.041]],3),t}function mh(s,e,t){const a=[];for(const l of ha)if(t)for(const d of e?ha:[1])for(let c=0;c<(e?6:17);c++){const h=e?d*(8+c*4.4):50-c*4.91;a.push({x:l*(7.62+.31*wt(c*2.7)),z:h,yaw:Ea+l*.17,size:c%3===0?3.68:2.44+.38*wt(c)})}else if(e)for(let d=0;d<4;d++)for(const c of[-10.4,-17.5,-25,-33]){const h=d*Ea/2,m=l*7.58;a.push({x:m*wt(h)+c*st(h),z:c*wt(h)-m*st(h),yaw:h-l*1.19,size:2.46-c*.064})}else for(let d=0;d<12;d++){const c=48-d*7.1,h=s.stairs&&Oi(c-16)<8?9.72:7.22;a.push({x:l*h,z:c,yaw:-l*1.22,size:2.82+.58*wt(d*2.6)})}t||a.push({x:0,z:-37,yaw:0,size:8.7});function i(l,d,c){const h=a[d],{yaw:m,size:u}=h;let{x:p,z:f}=h,g=.026;if(t){const v=e&&f>0?7.4:-35,b=e?27.6:89,x=te.euclideanModulo(f-v-c*.31,b);f=v+x,g-=u*1.4*(1-Fs(rh(x,b-x),0,2.1)),s.stairs&&(p+=Math.sign(p)*2.87*(1-Fs(Oi(f-16),7,12)))}l.position.set(p,g+.033*st(c*.71+d*2.3),f),l.rotation.set(0,m,0),l.scale.setScalar(u)}s.repeat(s,ph(s,t),a.length,i);const o=new O,r=new O,n=s.shader(`${ls}
    vec2 q=v-.5;
    float flicker=.84+.1*sin(t*6.+seed)+.06*sin(t*13.+seed);
    q.x+=sin(t*5.+seed)*q.y*.12;
    float core=length(q*vec2(2.36,flicker));
    vec3 fire=mix(vec3(.51,.89,1.),vec3(1.,.38,.06),heat);
    vec3 c=fire*exp(-dot(q,q)*24.)+pearl*5.*exp(-core*29.);
    gl_FragColor=vec4(c,flicker*exp(-dist*.012));`,`
    seed=float(gl_InstanceID)*2.37;
    p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*p*length(instanceMatrix[0].xyz);`,"add","varying float seed;");if(n.forceSinglePass=!0,s.put(o,n,new N(1.14,1.14)),s.spin(o,s.brass,0,0,0,[[0,-.56],[.056,-.36],[.026,-.21],[.163,-.134],[.172,-.085],[0,-.09]],14),s.ball(o,s.gold,.047,0,-.009,0).scale.y=2.27,t){for(const d of[0,Ea/2])s.ring(o,s.brass,.206,.014).rotation.y=d;s.put(o,s.brass,new xs(.136,.22,8),0,.237,0);for(const[d,c,h]of[[.157,.006,s.brass],[.14,.0027,s.gold]])s.ring(r,h,d,c,0,.967,-.109,Ea*1.31).rotation.z=Ea*.845;const l=a.map((d,c)=>c).filter(d=>a[d].size>3.4);s.repeat(s,r,l.length,(d,c,h)=>i(d,l[c],h))}s.repeat(s,o,a.length,(l,d,c)=>{i(l,d,c);const h=a[d].size;l.translateZ(h*(t?.095:.238)),l.translateX(h*(t?.236:.071)*Math.sign(a[d].x)),l.position.y+=h*.638+.088*st(1.15*c+d),l.scale.setScalar(h*.365),l.rotation.y+=c*.32})}function uh(s,e,t){const a=s.shader(`${ls}
    vec2 q=gl_PointCoord-.5;
    ${t?"q.y=(q.y+.13*q.x)*5.;":""}
    float light=exp(-dot(q,q)*19.)*(.69+.31*sin(t*2.+v.x*59.));
    gl_FragColor=vec4(gold*1.9,light*fade*exp(-dist*.033));`,`
    float age=fract(v.x+t*(.036+.024*v.y));
    fade=sin(age*3.14159);
    ${t?"p.x+=age*14.-7.; p.y+=age*1.34;":"p.y+=age*7.; p.x+=.38*sin(t*.44+v.y*51.);"}
    gl_PointSize=clamp(${t?"163.":"79."}*(.41+v.y)/max(.4,distance(p,cameraPosition)),2.,9.);`,"add","varying float fade;"),i=new Fe,o=[],r=[];for(let n=0;n<2250;n++)o.push(s.rand()*52-26,s.rand()*(t?5:10),e?s.rand()*64-32:s.rand()*86-32),r.push(s.rand(),s.rand());i.setAttribute("position",new ze(o,3)),i.setAttribute("uv",new ze(r,2)),s.root.add(new _e(i,a))}const{sin:kt,cos:Ia,PI:Es}=Math;function fh(){const s=[],e=[[.37,0],[.33,.18],[.27,.48],[.22,.84],[.195,1.16],[.245,1.46],[.255,1.62],[.165,1.74],[.105,1.81]],t=new Ze(e.map(([p,f])=>new De(p,f)),32),a=t.attributes.position,i=t.attributes.uv;for(let p=0;p<a.count;p++){const f=a.getX(p),g=a.getY(p),v=a.getZ(p),b=Math.atan2(v,f),x=te.clamp(g/2.2,0,1),w=Math.pow(1-Math.min(1,g/1.66),1.35),y=1+(.098*kt(b*6+g*1.15)+.052*kt(b*10-g*1.8))*(.25+.75*w),M=.74+.28*w,C=v<0?-.22*w*w:0;a.setXYZ(p,f*y,g,v*y*M+C),i.setXY(p,.15,x)}t.computeVertexNormals(),s.push(t.index?t.toNonIndexed():t),t.index&&t.dispose();const o=[[.31,1.16],[.3,1.34],[.29,1.5],[.275,1.64],[.165,1.75],[.105,1.79]],r=new Ze(o.map(([p,f])=>new De(p,f)),26),n=r.attributes.position,l=r.attributes.uv;for(let p=0;p<n.count;p++){const f=n.getX(p),g=n.getY(p),v=n.getZ(p),b=Math.atan2(v,f),x=-.15*Ia(b-.28)*(1-te.clamp((g-1.16)/.62,0,1)),w=1+.068*kt(b*7+.7);n.setXYZ(p,f*w*1.04,g+x,v*w*.76),l.setXY(p,.55,te.clamp((g+x)/2.2,0,1))}r.computeVertexNormals(),s.push(r.index?r.toNonIndexed():r),r.index&&r.dispose();const d=[[.115,1.73],[.158,1.84],[.162,1.98],[.125,2.09],[.068,2.16],[.004,2.2]],c=new Ze(d.map(([p,f])=>new De(p,f)),24),h=c.attributes.position,m=c.attributes.uv;for(let p=0;p<h.count;p++){const f=h.getX(p),g=h.getY(p),v=h.getZ(p),b=te.clamp((g-1.73)/.47,0,1),x=.055*kt(b*Es)-.042*b*b,w=v>.045&&g>1.8&&g<2.06&&Math.abs(f)<.115;h.setXYZ(p,f*.88,g,(w?v*.52:v*1.12)+x),m.setXY(p,w?.9:.42,te.clamp(g/2.2,0,1))}c.computeVertexNormals(),s.push(c.index?c.toNonIndexed():c),c.index&&c.dispose();for(const p of s)for(const f of Object.keys(p.attributes))["position","normal","uv"].includes(f)||p.deleteAttribute(f);const u=Zt(s,!1);if(s.forEach(p=>p.dispose()),!u)throw new Error("Failed to merge robed silhouette geometry");return u}const gh=`
  uniform float uTime;
  uniform float uWarmth;
  uniform vec3 uCamPos;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec2 vMeta;
  varying float vFade;
  varying float vEthereal;
  varying float vLocalY;

  attribute vec4 aInfo; // x = phase, y = ethereal, z = mirrorBound, w = unused
  uniform float uPruneLoss;

  void main() {
    float h = clamp(uv.y, 0.0, 1.0);
    float hemWeight = pow(1.0 - min(1.0, h * 1.35), 2.1);
    float phase = aInfo.x;
    vec3 p = position;
    // Gentle liquid wind ripple along the lower robe hem (never robotic walking!)
    float gust = sin(uTime * 1.15 + phase + p.y * 3.4) * 0.055 + cos(uTime * 0.72 + phase * 1.7 + p.x * 4.0) * 0.032;
    p.x += gust * hemWeight;
    p.z += cos(uTime * 0.94 + phase * 1.3 + p.y * 2.8) * 0.048 * hemWeight;
    // Barely perceptible breathing lift in upper mantle
    p.y += sin(uTime * 0.85 + phase) * 0.018 * smoothstep(0.18, 0.92, h);

    vec4 worldPos = modelMatrix * instanceMatrix * vec4(p, 1.0);
    // Gentle levitation drift when ethereal > 0.5
    worldPos.y += sin(uTime * 0.68 + phase) * (0.04 + 0.14 * aInfo.y);

    vec3 nWorld = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
    vNormalW = nWorld;
    vViewDir = normalize(uCamPos - worldPos.xyz);
    vMeta = uv;
    vLocalY = h;
    vEthereal = aInfo.y;

    float camDist = length(uCamPos.xz - worldPos.xz);
    // Proximity shyness: figure softens gracefully if player walks right up to it
    float shy = mix(0.28, 1.0, smoothstep(1.35, 3.6, camDist));
    // Distant horizon fog softness
    float farFade = 1.0 - smoothstep(42.0, 74.0, camDist);
    float pruneFade = 1.0 - aInfo.z * uPruneLoss;
    vFade = shy * farFade * pruneFade;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,vh=`
  uniform float uTime;
  uniform float uWarmth;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec2 vMeta;
  varying float vFade;
  varying float vEthereal;
  varying float vLocalY;

  void main() {
    if (vFade < 0.015) discard;
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    float ndv = abs(dot(N, V));
    float fresnel = pow(1.0 - ndv, 3.05);
    float warm = smoothstep(0.26, 0.90, uWarmth);

    // Deep chiaroscuro velvet silhouette core (warm dark-umber -> deep indigo shadow)
    vec3 coldCore = vec3(0.015, 0.026, 0.052);
    vec3 warmCore = vec3(0.034, 0.021, 0.018);
    vec3 baseCore = mix(coldCore, warmCore, warm);

    // Subtle directional rim light & top zenith sheen
    vec3 lightDir = normalize(vec3(-0.35, 0.72, -0.58));
    float wrapLight = max(0.0, dot(N, lightDir) * 0.55 + 0.45);
    vec3 rimCol = mix(vec3(0.58, 0.88, 1.18), vec3(1.32, 0.84, 0.40), warm);
    vec3 ghostTint = mix(vec3(0.32, 0.62, 0.90), vec3(0.88, 0.64, 0.42), warm);

    // Mantle trim shimmer near shawl lower edge
    float isMantle = smoothstep(0.46, 0.54, vMeta.x) * (1.0 - smoothstep(0.62, 0.72, vMeta.x));
    float shawlEdge = isMantle * exp(-abs(vLocalY - 0.54) * 38.0);

    // Wiped-memory void inside the hood (vMeta.x > 0.82): deep velvety shadow with faint oil-chalk breath
    float isFaceVoid = smoothstep(0.82, 0.89, vMeta.x);
    float wipeBreath = 0.5 + 0.5 * sin(uTime * 0.95 + vLocalY * 8.0);
    vec3 voidColor = mix(vec3(0.008, 0.014, 0.026), vec3(0.015, 0.010, 0.009), warm)
      + rimCol * (0.12 + 0.08 * wipeBreath) * pow(1.0 - ndv, 1.6);

    vec3 col = baseCore * (0.45 + 0.65 * wrapLight);
    col = mix(col, ghostTint * 0.24, vEthereal * 0.48);
    col += rimCol * (fresnel * (1.28 + 0.72 * vEthereal) + shawlEdge * 0.68);
    col = mix(col, voidColor, isFaceVoid);

    // Soft misty hem dissolution (zero feet, zero hard floor line!)
    float hemDissolve = smoothstep(0.01, 0.23, vLocalY);
    float mistRibbon = (1.0 - smoothstep(0.02, 0.26, vLocalY)) * (0.32 + 0.30 * sin(uTime * 1.2 + vLocalY * 22.0));
    col += rimCol * mistRibbon * 0.32;

    float baseAlpha = mix(0.95, 0.62, vEthereal) * (0.72 + 0.28 * fresnel);
    float alpha = clamp(baseAlpha * hemDissolve * vFade, 0.0, 0.96);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function sl(s){const e=new O,t=s.length,a={value:0},i={value:.9},o={value:0},r={value:new J(0,1.7,12)},n=fh(),l=new Float32Array(t*4);s.forEach((C,T)=>{l[T*4+0]=C.phase,l[T*4+1]=C.ethereal,l[T*4+2]=C.mirrorBound?1:0,l[T*4+3]=0}),n.setAttribute("aInfo",new Pi(l,4));const d=new oe({uniforms:{uTime:a,uWarmth:i,uPruneLoss:o,uCamPos:r},vertexShader:gh,fragmentShader:vh,transparent:!0,depthWrite:!0,side:it}),c=new we(n,d,Math.max(1,t));c.frustumCulled=!1,c.renderOrder=3,t>0&&e.add(c);const h=s.filter(C=>C.halo);let m=null,u=null,p=null;h.length>0&&(u=new Ie(.32,.0085,8,42,Es*1.35),p=new oe({uniforms:{uTime:a,uWarmth:i,uPruneLoss:o},transparent:!0,depthWrite:!1,blending:Fa,side:it,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uWarmth;
        varying vec2 vUv;
        void main() {
          float warm = smoothstep(0.28, 0.90, uWarmth);
          vec3 c = mix(vec3(0.55, 0.86, 1.15), vec3(1.25, 0.84, 0.36), warm);
          float taper = sin(vUv.x * 3.14159);
          float shimmer = 0.72 + 0.28 * sin(uTime * 1.4 + vUv.x * 9.0);
          gl_FragColor = vec4(c * shimmer, taper * 0.62);
        }
      `}),m=new we(u,p,h.length),m.frustumCulled=!1,e.add(m));const f=8,g=t*f;let v=null,b=null,x=null;if(g>0){const C=new Float32Array(g*3),T=new Float32Array(g*3);s.forEach((z,k)=>{const S=z.height/2.04;for(let _=0;_<f;_++){const B=k*f+_,$=_/f*Es*2+z.phase,A=(.28+_%3*.14)*S;C[B*3+0]=z.x+Ia($)*A,C[B*3+1]=z.y+(.25+_/f*1.65)*S,C[B*3+2]=z.z+kt($)*A,T[B*3+0]=z.phase+_*.91,T[B*3+1]=z.height,T[B*3+2]=z.mirrorBound?1:0}}),b=new Fe,b.setAttribute("position",new fa(C,3)),b.setAttribute("aSeed",new fa(T,3)),x=new oe({uniforms:{uTime:a,uWarmth:i,uPruneLoss:o},transparent:!0,depthWrite:!1,blending:Fa,vertexShader:`
        uniform float uTime;
        uniform float uPruneLoss;
        attribute vec3 aSeed;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          float cyc = fract(uTime * 0.11 + aSeed.x * 0.37);
          p.y += cyc * 0.95;
          p.x += sin(uTime * 0.7 + aSeed.x) * 0.11;
          p.z += cos(uTime * 0.65 + aSeed.x * 1.3) * 0.11;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = clamp(18.0 / max(1.2, -mv.z), 1.6, 5.2);
          vAlpha = sin(cyc * 3.14159) * (1.0 - aSeed.z * uPruneLoss) * 0.58;
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uWarmth;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          float warm = smoothstep(0.28, 0.90, uWarmth);
          vec3 c = mix(vec3(0.62, 0.90, 1.15), vec3(1.25, 0.85, 0.42), warm);
          gl_FragColor = vec4(c, smoothstep(0.5, 0.05, d) * vAlpha);
        }
      `}),v=new _e(b,x),v.frustumCulled=!1,e.add(v)}const w=new Nt,y=s.map(C=>C.yaw);function M(C,T,z){let k=0;for(let S=0;S<t;S++){const _=s[S],B=_.height/2.2;let $=_.yaw;if(_.attentive&&!z){const H=T.x-_.x,q=T.z-_.z,L=Math.hypot(H,q);if(L>2.2&&L<24){const R=Math.atan2(H,q),Z=Math.atan2(kt(R-_.yaw),Ia(R-_.yaw)),K=_.yaw+te.clamp(Z,-.58,.58);y[S]=y[S]+(K-y[S])*.04,$=y[S]}}const A=z?0:kt(C*.55+_.phase)*.022;w.position.set(_.x,_.y,_.z),w.rotation.set(0,$,A),w.scale.set(B,B,B),w.updateMatrix(),c.setMatrixAt(S,w.matrix),_.halo&&m&&(w.position.set(_.x-kt($)*.12*B,_.y+2.02*B,_.z-Ia($)*.12*B),w.rotation.set(0,$,-Es*.18+(z?0:kt(C*.35+_.phase)*.05)),w.scale.setScalar(B),w.updateMatrix(),m.setMatrixAt(k++,w.matrix))}t>0&&(c.instanceMatrix.needsUpdate=!0),m&&(m.instanceMatrix.needsUpdate=!0)}return M(0,r.value,!0),{root:e,setVisible(C){e.visible=C},isVisible:()=>e.visible,setWarmth(C){i.value=te.clamp(C,0,1)},setPruneProgress(C){o.value=te.clamp(C,0,1)},update(C,T,z){e.visible&&(r.value.copy(T),z||(a.value=C),M(a.value,T,z))},dispose(){n.dispose(),d.dispose(),c.dispose(),u?.dispose(),p?.dispose(),m?.dispose(),b?.dispose(),x?.dispose(),e.clear()}}}function bh(s,e){const t=[];return s==="open_hub"?(t.push({x:-16.8,y:.14,z:-2.4,yaw:1.05,height:1.92,phase:.4,ethereal:.25,attentive:!0}),t.push({x:17.4,y:.14,z:-2.6,yaw:-1.12,height:1.96,phase:1.9,ethereal:.52,attentive:!0,mirrorBound:!0}),t.push({x:2.8,y:.14,z:16.4,yaw:-2.4,height:1.9,phase:3.1,ethereal:.35,attentive:!0}),t.push({x:-2.9,y:.14,z:-17.2,yaw:.38,height:2.18,phase:4.5,ethereal:.42,halo:!0,attentive:!0}),e||t.push({x:-13.5,y:.08,z:-13.5,yaw:.78,height:2.55,phase:1.1,ethereal:.62,halo:!0},{x:13.5,y:.08,z:-13.5,yaw:-.78,height:2.55,phase:2.7,ethereal:.62,halo:!0},{x:-15.5,y:.08,z:14.5,yaw:2.35,height:2.35,phase:4.2,ethereal:.68},{x:15.5,y:.08,z:14.5,yaw:-2.35,height:2.35,phase:5.4,ethereal:.68})):s==="pilgrimage_kitchen"?t.push({x:-2.45,y:.14,z:4.6,yaw:.85,height:1.94,phase:.6,ethereal:.22,attentive:!0},{x:5.8,y:.08,z:16,yaw:-1.15,height:2.35,phase:2.3,ethereal:.58,halo:!0},{x:-6.4,y:.08,z:24.5,yaw:1.1,height:2.48,phase:3.9,ethereal:.66},{x:5.4,y:.08,z:-4.8,yaw:-.55,height:2.65,phase:5.1,ethereal:.55,halo:!0}):s==="pilgrimage_mirror"?t.push({x:-2.55,y:.14,z:4.4,yaw:.92,height:1.98,phase:1.3,ethereal:.48,attentive:!0,mirrorBound:!0},{x:5.9,y:.08,z:14.8,yaw:-1.2,height:2.42,phase:2.8,ethereal:.62,halo:!0},{x:-6.2,y:.08,z:22.4,yaw:1.25,height:2.52,phase:4.4,ethereal:.72},{x:0,y:.06,z:-9.5,yaw:0,height:2.95,phase:.2,ethereal:.52,halo:!0}):t.push({x:-2.75,y:.14,z:4.2,yaw:.72,height:2.08,phase:.9,ethereal:.38,halo:!0,attentive:!0},{x:2.85,y:.14,z:4.8,yaw:-.78,height:2.04,phase:2.4,ethereal:.45,attentive:!0},{x:-6.1,y:.08,z:15.5,yaw:1.15,height:2.45,phase:3.7,ethereal:.64},{x:6.1,y:.08,z:15.5,yaw:-1.15,height:2.45,phase:5,ethereal:.64}),sl(t)}function yh(s){const e=[];if(s==="robed_vigil_choir")for(let a=0;a<14;a++){const i=a/14*Es*2+.22,o=11.2+a%2*3.8;e.push({x:Ia(i)*o,y:.08+a%3*.06,z:kt(i)*o,yaw:Math.atan2(-Ia(i),-kt(i)),height:2.25+a%3*.42,phase:a*.67,ethereal:.34+a%2*.22,halo:a%2===0,attentive:!0})}else for(let a=0;a<18;a++){const i=a/18*Es*2,o=8.5+a%4*4.4;e.push({x:Ia(i)*o,y:.6+a%5*1.45,z:kt(i)*o,yaw:Math.atan2(-Ia(i),-kt(i)),height:2.1+a%4*.45,phase:a*.91,ethereal:.78,halo:a%3===0,attentive:!1})}return sl(e)}const{sin:me,cos:vt,PI:fe,abs:Va,exp:Pr}=Math,Sa=2*fe,We=[-1,1],Ye=J,zt=D;function Te(s,e=0,t=0,a=0,i=0){const o=new O;return s.add(o),o.position.set(e,t,a),o.rotation.y=i,o}function se(s,e,t,a=0,i=0,o=0){const r=new Q(t,e);return s.add(r),r.position.set(a,i,o),r}function ra(s){const e=new Map;s.updateWorldMatrix(!0,!0);const t=s.matrixWorld.clone().invert();s.traverse(a=>{if(!(a instanceof Q))return;const i=a.geometry.index?a.geometry.toNonIndexed():a.geometry;for(const o of Object.keys(i.attributes))["position","normal","uv"].includes(o)||i.deleteAttribute(o);i.applyMatrix4(new be().multiplyMatrices(t,a.matrixWorld)),e.has(a.material)||e.set(a.material,[]),e.get(a.material).push(i),i!==a.geometry&&a.geometry.dispose()}),s.clear(),e.forEach((a,i)=>{const o=Zt(a);if(a.forEach(r=>r.dispose()),!o)throw new Error("Incompatible dream geometry");se(s,i,o)})}const ye=(s,e,t,a,i,o,r,n,l=.036)=>se(s,e,new Tn(t,a,i,1,Math.min(l,t*.42,a*.42,i*.42)),o,r,n),qe=(s,e,t,a,i=0,o=0,r=0,n=Sa)=>se(s,e,new Ie(t,a,6,t>1?72:28,n),i,o,r),Ve=(s,e,t,a,i,o)=>se(s,e,new Ne(t,16,10),a,i,o),Je=(s,e,t,a,i,o,r=24)=>se(s,e,new Ze(o.map(([n,l])=>new De(n,l)),r),t,a,i),Ft=(s,e,t,...a)=>se(s,e,new Wt(new va(a.map(([i,o,r])=>new Ye(i,o,r))),18,t,6));function il(s,e,t,a){ra(e);const i=[],o=new Nt;for(const r of e.children)if(r instanceof Q){const n=new we(r.geometry,r.material,t);n.instanceMatrix.setUsage(Bi),n.frustumCulled=!1,s.root.add(n),i.push(n)}s.ticks.push(r=>{for(let n=0;n<t;n++){a(o,n,r),o.matrixAutoUpdate&&o.updateMatrix();for(const l of i)l.setMatrixAt(n,o.matrix)}for(const n of i)n.instanceMatrix.needsUpdate=!0})}function ol(){const s=new Qe(1),e=s.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,t%3===0?1:0,t%3===1?1:0);return s}const xh={group:Te,put:se,batch:ra,ring:qe,ball:Ve,spin:Je,wire:Ft,bevel:ye,repeat:il,octahedron:ol};function Ar(s,e,t,a,i){const o=new ce(s,e,t,a*2,1,!0),r=o.attributes.position;for(let n=1;n<r.count;n++)n%(2*a+1)%2&&r.setXYZ(n,r.getX(n)*(1-i),r.getY(n),r.getZ(n)*(1-i));return o.computeVertexNormals(),o}function Hs(s,e,t){const a=()=>{const u=document.createElement("canvas");return u.width=u.height=512,u.getContext("2d")},i=a(),o=a(),r=i.createImageData(512,512),n=o.createImageData(512,512),l=s==="brass",d=s==="tile",c=s==="oak"||s==="dock";for(let u=0;u<512;u++)for(let p=0;p<512;p++){const f=4*(u*512+p),g=t(),v=u+5*me(p*.02)+2*me(p*.06+u*.07),b=me(p*.041+me(u*.043))*vt(v*.031)+.4*me(p*.1+u*.052);let x=205+b*16+g*21,w=0;if(c){const y=Math.hypot(p%256-83,.46*(u%256-108)),M=p+me(u*.024)+7*Pr(-y*.038)*me(y*.31);x+=17*me(M*.41)+12*me(M*2.7)+14*me(M*1.12)-92*Pr(-y*.09),w=p%128<2?95:0}else d?(x=235+b*6+g*6,w=p%128<3||u%128<3?74:0):l?(x+=11*me(u*13)+8*me(u*31+p*.014),w=b>1?56:0):(x+=11*me(v*.17)+6*me(v*1.6)-68*te.smoothstep(u+15*b,398,512),w=g<.038?78:Va(me(v*.039+b*.3))<.037?38:0);r.data.set([x-w,x-w*.86,x-w*.78,255],f),n.data.set([x*.65-w,(l?94:d?68:s==="dock"?116:188)+w+g*42-b*19,0,255],f)}i.putImageData(r,0,0),o.putImageData(n,0,0);for(let u=0;u<(d?8:430);u++){let p=t()*512,f=t()*512;for(let g=0;g<(d?19:1);g++){const v=d?t()*9-2:c?.3:t()*(l?105:8),b=d?t()*8:c?t()*61:.4;for(const x of[i,o])x.strokeStyle=x===i?"#1e120c45":"#248f0077",x.beginPath(),x.moveTo(p,f),x.lineTo(p+v,f+b),x.stroke();p+=v,f+=b}}const h=new pr(i.canvas),m=new pr(o.canvas);for(const u of[h,m])u.wrapS=u.wrapT=Do,u.anisotropy=4;return h.colorSpace=Bl,new Kt({color:e,map:h,bumpMap:m,roughnessMap:m,roughness:1,bumpScale:l?.008:d?.022:.064,metalness:l?.68:.04,emissive:l?4596996:0,side:it})}const wh=`
float bearingAngle(vec2 q){return dot(q,q)<1e-12?0.:atan(q.y,q.x);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`,rl=`
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);`,kh=`
  ${rl}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);`,Sh=`
  ${rl}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;function Mh(s,e){let t=1419;const a=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=s==="open_hub",o=s==="pilgrimage_threshold",r=e==="drowned_cathedral",n=e==="liminal_nocturne",l=e==="last_meridian",d=e==="eclipse_ruins",c=e==="twilight_mist",h=e==="astral_glass",m=new O,u=Te(m),p=[],f=[],g={value:0},v={value:.9},b={value:0},x=[],w=[],y=n?2700618:r?2248802:l?6955553:13667160,M=e==="archive_nebula",C=a0(e,i),T=z0(e,i)??N0(e,i)??ed(e,i)??cd(e,i)??wd(e,i)??Pd(e,i)??$d(e,i)??Vd(e,i)??sh(e,i)??ch(e,i),z=w0(e,i)??T,k=M?p0(i):C??z,S=k?k.fog:c?{color:1449010,density:.032,background:856612,sunColor:13950463,sunIntensity:2.05,sunPosition:[-6,9,-10],hemiSky:10926318,hemiGround:2629946,hemiIntensity:1.04,waterTint:new zt(4938882),waterGlow:new zt(725284)}:h?{color:921888,density:.017,background:395282,sunColor:12311295,sunIntensity:2.16,sunPosition:[6,8,-11],hemiSky:11122926,hemiGround:4408162,hemiIntensity:1.04,waterTint:new zt(6452122),waterGlow:new zt(658716)}:{color:y,density:n?.052:r?.034:l?.019:.023,background:y,sunColor:n?11123695:r?12185087:l?16742481:16763015,sunIntensity:n?1.1:r?2.3:3.6,sunPosition:[-6,r?14:6,-10],hemiSky:r?10016506:n?8491454:16770758,hemiGround:n?592660:r?1123380:6766130,hemiIntensity:n?.58:1.04,waterTint:new zt(n?2437191:r?6723999:l?10113365:11768699),waterGlow:new zt(n?263688:r?467755:l?2624265:2430740)},{color:_,density:B}=S,$=Hs("stone",d?12297354:r?5269105:c?4805742:h?3752798:4339778,a),A=Hs("brass",c?14195287:16760679,a),H=Hs("oak",12745280,a),q=Hs("tile",13233121,a),L=Hs("dock",5785673,a),R=$.clone();R.color.set(3156017),R.roughness=.52;const Z=(E,I=1)=>new Fo({color:new zt(E).multiplyScalar(I)}),K=Z(16757598,3),j=Z(r?7663359:l?16732440:16757319,3.8),ee=Z(591113),de=new $l({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:it}),Le=new Kt({color:16772044,emissive:16755526,side:it,flatShading:!0}),aa={value:new zt(_)};function ke(E,I="",P="add",G=""){return new oe({uniforms:{t:g,H:v,loss:b,haze:aa},transparent:P!=="solid",depthWrite:P==="solid",side:it,blending:P==="add"?Fa:xo,vertexShader:`uniform float t,H,loss; varying vec2 v; varying vec3 p; varying float dist; ${G}
        void main(){v=uv;p=position; ${I}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${G}
        ${wh}
        void main(){${E}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const gi=c||h||k?ke(k?.sky??(c?kh:Sh),"ray=p+modelMatrix[3].xyz-cameraPosition;","solid","varying vec3 ray;"):ke(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${r?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":n?`
    c+=vec3(.2,.3,.49)*(smoothstep(.53,.85,f)*.36+.07*f)*(.25+.75*max(0.,-d.z));`:`
    vec3 fire=${l?"vec3(1.,.092,.032)":"vec3(1.,.43,.14)"};
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));
    ${d?`vec3 offset=d-normalize(vec3(.18,.345,-1.));float r=length(offset),rim=max(0.,r-.104);
    float corona=exp(-rim*24.)*(.72+.35*n(offset.xy*26.+t*.04))+exp(-rim*130.)*1.25;
    c+=fire*corona*.92+vec3(1.,.9,.72)*exp(-abs(r-.105)*190.)*.85;
    c=mix(vec3(.008,.004,.009),c,smoothstep(.100,.106,r));`:""}`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");gi.side=Wl,gi.fog=!1,gi.depthWrite=!1;const Jo=se(m,gi,new Ne(88,48,24));Jo.renderOrder=-10;const ji=ke(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),qs=ke("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);"),cs=[];function er(E,I,P,G){const U=new an(16759912,13,9);f.push(U),U.position.set(I,P,G),E.add(U),cs.push(E.localToWorld(U.position.clone())),se(E,qs,new N(6,6),I,P,G+.25)}function Yi(E){const I=E==="dust",P=E==="stars",G=[],U=[],W=I?cs.length*215:P?410:4400;for(let F=0;F<W;F++){const Y=a(),le=a(),re=a();if(I){const he=cs[F%cs.length],ue=Sa*le,pe=i&&he.x<0&&F%4===1,Ae=pe?.59+.31*re:.25+1.52*re*re;G.push(he.x+Ae*vt(ue),he.y-(pe?.19:1.11),he.z+Ae*me(ue)),U.push(Y,le*31.7%1+(pe?1:0))}else{const he=i?(re-.5)*63:re*65-9,ue=(le-.5)*(i?63:36);if(P&&(i&&(Va(he)<2.6||Va(ue)<2.6||Math.hypot(ue,he)<9)||!i&&Va(ue-ot(he))<2.8))continue;for(let pe=0;pe<(P?9:1);pe++)G.push(ue,0,he),U.push(Y-pe*.006,le*31.7%1)}}const V=new Fe;V.setAttribute("position",new ze(G,3)),V.setAttribute("uv",new ze(U,2));const ie=ke(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${P?"7.":"16."})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${I?"mix(warm,vec3(1.6,.79,.24),step(1.,v.y)*.68)":P?"mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))":"mix(vec3(.52,.67,1.5),warm,step(.76,v.y))"};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${I?".11":".034"})*smoothstep(.14,.68,dist));`,`float nearby=step(1.,v.y);
       v.x=fract(v.x+t*(.68+.54*v.y)*${I?".034":P?".017":".008"});
       p.y+=v.x*${I?"mix(2.1,1.18,nearby)":P?"19.":"11."};
       float angle=v.y*83.+v.x*${P?"13.":"4."}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${I?"mix(.19,.063,nearby)":P?".44":"1.23"};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${P?"1.-float(gl_VertexID%9)*.103":"1."};
       gl_PointSize=clamp(${I?"18.":P?"66.":"74."}*(.58+v.y)/max(.1,distanceToEye),${P?"2.8":"2."},${I?"9.":"7."});`,"add","varying float tail;"),ae=new _e(V,ie);ae.frustumCulled=!1,m.add(ae)}function tr(E,I,P,G,U,W,V=!1){const ie=Array.from({length:I},()=>[(a()-.5)*P,a()*G,(a()-.5)*P]).flat(),ae=new Fe().setAttribute("position",new ze(ie,3)),F=ke(`vec2 a=gl_PointCoord-.5;${V?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${W},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${U.toFixed(3)}*(1.+.18*sin(p.z*18.)),${G.toFixed(2)});
      p.x+=${V?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${V?"96.":"19."}/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.5,${V?"18.":"4."});`),Y=new _e(ae,F);return Y.frustumCulled=!1,E.add(Y),Y}function Oa(E,I,P,G,U){se(E,$,Ar(U*.87,U,G,U<.4?10:16,.094),I,G/2,P);for(const W of We){const V=Je(E,$,I,W<0?G:0,P,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],U<.4?12:18);V.scale.setScalar(U),W<0&&(V.rotation.x=fe),se(E,A,new Ie(U*1.14,U*.07,5,24),I,W<0?G-.57*U:.57*U,P).rotation.x=fe/2}}function Xi(E,I,P,G,U){const W=Array.from({length:I},(F,Y)=>[(Y+.5)/I,Y*.618034%1,Y*.414214%1]).flat(),V=new Fe().setAttribute("position",new ze(W,3)),ie=ke(`
      vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);
      float light=exp(-r*32.)+.23*exp(-r*5.);
      gl_FragColor=vec4(colour,light*fade*exp(-.044*dist));`,`
      float age=fract(position.x+t*(.038+.026*position.z));
      float a=position.y*6.283185, heat=smoothstep(.18,.9,H);
      float fadeIn=smoothstep(0.,.16,age)*(1.-smoothstep(.72,1.,age));
      ${P}
      float depth=-(modelViewMatrix*vec4(p,1.)).z;
      fade=fadeIn*smoothstep(.17,.61,depth)*(.81+.19*sin(a+t*1.14));
      colour=${G};
      gl_PointSize=clamp(${U}.0*(.73+.54*position.z)/max(.2,depth),3.,22.);`,"add","varying float fade; varying vec3 colour;"),ae=new _e(V,ie);ae.frustumCulled=!1,E.add(ae)}function ml(E){const I=ke(`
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
      gl_FragColor=vec4(1.35,.65,.22,light*span*(.002+.118*heat)*exp(-.06*dist));`,"ray=position-(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;","add","varying vec3 ray;");I.side=Pe;const P=se(E,I,new ne);P.matrixAutoUpdate=!1,P.matrix.set(2.6,-2.36,0,-.83,0,4,0,2.96,0,-1.12,.96,-.56,0,0,0,1),P.updateWorldMatrix(!0,!1),P.matrix.copy(P.matrixWorld),m.add(P),Xi(E,18,`
      float h=.26+1.93*age;
      p=vec3(.35-.59*h+.86*cos(a)+.07*sin(t*.46+a),.96+h,-.28*h+.27*sin(a+t*.22));
      fadeIn*=.06+.94*heat;`,"vec3(2.4,1.31,.43)",32)}function ul(E){ml(E);const I=ke(`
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
      p+=transpose(mat3(viewMatrix))[0]*(v.x-.5)*(.11+.19*v.y)*(.52+.48*heat);`,"add","varying float phase;");I.forceSinglePass=!0;const P=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];ye(E,H,2.52,.105,1.24,0,.922,0),ye(E,H,2.28,.15,1,0,.806,0),qe(E,$,3.35,.24,0,2.5,-1.7,fe),qe(E,A,3.05,.07,0,2.5,-1.7,fe),qe(E,K,2.97,.016,0,2.5,-1.7,fe);for(let F=0;F<=90;F++){const Y=F*fe/90;se(E,F%10?A:K,new ce(.013,.018,F%5?.15:.37,5),3.29*vt(Y),2.5+3.29*me(Y),-1.45).rotation.z=Y-fe/2}for(const F of We){Oa(E,F*3.35,-1.7,2.53,.28),se(E,ji,new N(1.46,4.2,44,22),F*2.15,2.22,-1.36);for(const re of We)Je(E,H,F*1.02,0,re*.425,P,14);const Y=F*.65;Je(E,q,Y,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),se(E,ee,new $t(.108,32),Y,1.17,0).rotation.x=-fe/2,qe(E,ee,.115,.008,Y,1.205,0,Sa-.23).rotation.x=fe/2,qe(E,q,.064,.016,Y+F*.118,1.086,0).scale.y=1.2,Ve(E,ee,.013,Y+.034,1.201,.11);for(const re of We){const he=new N(.24,.81,1,32),ue=he.attributes.uv;for(let pe=0;pe<ue.count;pe++)ue.setX(pe,ue.getX(pe)+3+F*2+re);se(E,I,he,Y,1.583,0)}const le=Te(E,F*1.54,0,-.22+F*.18,-F*1.12+.16);ye(le,H,.66,.095,.62,0,.51,0),ye(le,H,.69,.14,.08,0,1.38,-.3);for(const re of We)for(const he of We)Je(le,H,.254*re,0,.245*he,P,12).scale.set(.64,.56,.64);for(let re=-3;re<=3;re++)Je(le,H,re*.094,.54,-.26,P,10).scale.set(.39,.92,.39)}Je(E,q,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const G=new _t;G.moveTo(-.1,-.12),G.lineTo(-.1,.04),G.bezierCurveTo(-.18,.16,.18,.16,.1,.04),G.lineTo(.1,-.12),se(E,H,new Ht(G,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-fe/2,Ft(E,A,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),Ve(E,A,.042,.4,1,.04).scale.set(1,.27,1.65);const U=Te(E,0,.975,-.206),W="float fire=.91+.054*sin(t*7.1)+.035*sin(t*13.7+sin(t*3.8));",V=ke(`${W}
      float ribs=pow(.5+.5*cos(v.x*100.531),6.);
      float glow=exp(-abs(v.y-.51)*5.)*fire;
      gl_FragColor=vec4(vec3(1.,.26,.032)*(.42+glow*1.9+ribs*.55),.31+.22*ribs+.24*glow);`,"","alpha");V.side=Pe,Je(U,V,0,0,0,[[.076,.016],[.093,.044],[.1,.11],[.091,.204],[.085,.229]],32);for(const F of[.018,.228])qe(U,A,F<.1?.079:.086,.007,0,F,0).rotation.x=fe/2;se(U,q,new ce(.065,.07,.07,24),0,.036,0),se(U,ee,new ce(.004,.004,.026,6),0,.08,0);const ie=ke(`${W}
      vec3 c=mix(vec3(5.,3.2,1.1),vec3(2.4,.36,.025),v.y);
      gl_FragColor=vec4(c*fire*(.58+.65*H),1.);`,`${W}p.y+=.13*v.y*(fire-.91);p.x+=v.y*v.y*(.012*sin(t*4.3)+.006*sin(t*9.));`,"solid");Je(U,ie,0,.084,0,[[.004,0],[.021,.021],[.023,.047],[.014,.078],[.006,.108],[0,.14]],16);const ae=ke(`${W}
      vec2 q=2.*v-1.;float r=dot(q,q);
      float falloff=(exp(-r*4.)+.64*exp(-r*19.))*(1.-smoothstep(.73,1.,r));
      gl_FragColor=vec4(1.5,.41,.057,falloff*fire*(.28+.57*H));`);ae.forceSinglePass=!0,se(U,ae,new N(1.54,.79),0,.001,0).rotation.x=-fe/2,Je(E,A,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),Ve(E,Le,.14,0,2.57,0),er(E,0,2.41,0)}const $s=Te(m);function fl(){const E=Te($s),I=A.clone(),P=q.clone(),G=new zt(4547714),U=ke(`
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
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");se(E,U,new $t(1.82,80),0,2.08,0).scale.x=.63;for(const ge of[1.82,1.91,2.02])qe(E,I,ge,ge===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let ge=0;ge<48;ge++)Ve(E,I,.039,1.204*vt(ge*Sa/48),2.08+1.91*me(ge*Sa/48),.091);for(const ge of We)Ft(E,I,.078,[ge*.98,1,0],[ge*.88,.51,0],[ge*1.15,.095,.23],[ge*1.25,.182,.34],[ge*1.16,.22,.33]),Ve(E,I,.117,ge*1.13,.088,.24).scale.z=1.45;Je(E,P,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]);const W=A.clone();Ft(E,W,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),ra(E);const V=`
      float heat=smoothstep(.18,.9,H);
      float rim=pow(1.-clamp(abs(facing),0.,1.),2.3);
      float nacre=.5+.5*cos(facing*8.+flank.x*12.+t*.42);
      vec3 opal=mix(vec3(.33,1.,1.4),vec3(.84,.59,1.35),nacre);
      vec3 gleam=mix(opal,vec3(1.65,.78,.21),heat*(.89-.51*nacre));
      float erosion=flank.x+.18*(n(flank.xy*15.+flank.z)-.5)+.92-1.5*loss;`,ie=`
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
      facing=dot(axis,eye)/max(.000001,length(axis)*length(eye));`,ae="varying float facing; varying vec3 flank;",F=ke(V+`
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
      gl_FragColor=vec4(c+opal*exp(-erosion*39.),1.);`,ie,"solid",ae);F.side=Pe;const Y=ke(V+`
      float reach=v.x-2.;
      float vein=pow(.5+.5*cos(62.832*v.y+.62*sin(reach*4.)),6.);
      float hem=exp(-min(1.-reach,min(v.y,1.-v.y))*49.);
      vec3 c=mix(gleam,opal,.37)+gleam*(vein*.42+hem+.48*rim);
      float alpha=.14+.25*(1.-reach)+.21*vein+.39*hem+.12*rim;
      gl_FragColor=vec4(c,min(alpha,1.)*smoothstep(0.,.065,erosion));`,ie,"alpha",ae);Y.forceSinglePass=!0;const le=new O,re=new Ne(1,20,12),he=re.attributes.position;for(let ge=0;ge<he.count;ge++){const Ue=he.getX(ge),sa=.62+.38*me(2*Ue+.7);he.setXYZ(ge,Ue*.46,he.getY(ge)*.146*sa,he.getZ(ge)*.1*sa)}re.computeVertexNormals(),se(le,F,re);for(const ge of[-1,0,1]){const Ue=new N(1,1,10,8),sa=Ue.attributes.position,Ba=Ue.attributes.uv;for(let Ut=0;Ut<sa.count;Ut++){const Vt=Ba.getX(Ut),bi=2*Ba.getY(Ut)-1;Ba.setX(Ut,Vt+2),sa.setXYZ(Ut,-Vt*(.24+.17*bi*bi),(.03+.18*Vt)*bi+.03*Vt,Vt*.021*me(bi*13))}Ue.computeVertexNormals();const dr=se(le,Y,Ue,ge?.09:-.38,ge?-.025:0,ge*.074);if(dr.rotation.x=ge*1.18,ge){dr.scale.setScalar(.54);const Ut=Ve(le,F,.017,.32,.022,ge*.064).geometry.attributes.uv;for(let Vt=0;Vt<Ut.count;Vt++)Ut.setX(Vt,4+Ut.getX(Vt))}}ra(le);const[ue,pe]=le.children,Ae=new we(ue.geometry,F,28),Ce=new Nt,Se=new we(pe.geometry,Y,Ae.count);Se.instanceMatrix=Ae.instanceMatrix,$s.add(Ae,Se),Ae.frustumCulled=Se.frustumCulled=!1,Ae.instanceMatrix.setUsage(Bi);const mt=ke(`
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
      gl_PointSize=clamp(mix(31.,63.,step(.79,v.y))/max(.1,depth),2.,21.);`),gt=[],It=[];for(let ge=0;ge<320;ge++){const Ue=a()*Sa;gt.push(1.16*vt(Ue),2.08+1.84*me(Ue),.106),It.push(a(),a())}const $a=new Fe;$a.setAttribute("position",new ze(gt,3)),$a.setAttribute("uv",new ze(It,2));const Wa=new _e($a,mt);Wa.frustumCulled=!1,$s.add(Wa),W.transparent=P.transparent=!0,p.push(ge=>{if(Ae.visible=Se.visible=U.visible=W.visible=P.visible=b.value<1,Wa.visible=b.value>.01,W.opacity=P.opacity=1-b.value,I.color.copy(A.color).lerp(G,.52*b.value),!!Ae.visible){for(let Ue=0;Ue<Ae.count;Ue++){const sa=2.7+Ue%6*.66,Ba=Ue*2.4+ge*.71/sa;Ce.position.set(me(Ba)*sa,1.24+Ue*7%13*.38+.28*vt(ge*.63+Ue),vt(Ba)*sa+1),Ce.rotation.set(0,Ba,.13*me(Ue+ge*.63),"YXZ"),Ce.scale.setScalar(.48+.107*(Ue%6)),Ce.updateMatrix(),Ae.setMatrixAt(Ue,Ce.matrix)}Ae.instanceMatrix.needsUpdate=!0}})}function gl(E){const I=new Kt({color:4219751,roughness:.88}),P=Te(E,-.65,0,0,.24);ye(P,H,1.31,.32,1.16,0,.32,0,.11),ye(P,I,1.23,.26,1.13,0,.59,0,.12);const G=ye(P,I,1.35,1.6,.32,0,1.27,-.47,.15);G.rotation.x=-.14;for(let F=-1;F<=1;F++)for(let Y=0;Y<3;Y++)Ve(P,I,.255,F*.39,.86+Y*.37,-.35-Y*.045).scale.set(.99,1,.54),F<1&&Y<2&&Ve(P,A,.035,F*.39+.195,1.04+Y*.37,-.266-Y*.045);for(const F of We){const Y=F*.651;for(const le of We)Je(P,H,Y*.82,0,le*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);Ft(P,I,.166,[Y,.63,.4],[Y,.98,.46],[Y,1.04,-.04],[Y,1.75,-.13],[Y*.87,1.94,-.48]),Ft(P,A,.019,[Y,.53,.555],[Y,1.07,.6],[Y,1.17,.071],[Y,1.82,.019],[Y*.85,2.06,-.43]),Ve(P,I,.145,Y,1,.12).scale.z=3.1,qe(P,A,.11,.015,Y,1,.54)}ye(E,H,1.1,.94,.87,.82,.52,0),ye(E,H,1.24,.091,.97,.82,1,0);for(const F of[.24,.53,.82])ye(E,A,1,.258,.04,.82,F,.445),ye(E,H,.96,.223,.045,.82,F,.46),Ve(E,A,.05,.82,F,.53);Je(E,A,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]);const U=ke(`
      float heat=smoothstep(.18,.9,H);
      float fold=.5+.5*cos(v.x*351.8584);
      float light=exp(-9.*(v.y-.43)*(v.y-.43));
      float seam=exp(-abs(min(v.y,1.-v.y)-.049)*170.);
      vec2 thread=v*vec2(320.,107.);
      float weave=(n(thread)-.5)*(1.-smoothstep(.45,2.,length(fwidth(thread))));
      vec3 flax=mix(vec3(.21,.32,.49),vec3(.93,.34,.087),heat);
      vec3 bulb=mix(vec3(.65,.66,.57),vec3(2.6,1.46,.56),heat);
      vec3 c=(flax+bulb*light)*(.58+.42*fold+.21*weave-.32*seam);
      gl_FragColor=vec4(mix(c,haze,smoothstep(7.,38.,dist)),1.);`,"","solid");se(E,U,Ar(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[F,Y]of[[.527,1.835],[.31,2.505]])qe(E,A,F,.016,.9,Y,-.15).rotation.x=fe/2;for(let F=0;F<19;F++)Ve(E,A,.011,1.22,1.52+F*.019,0);Ve(E,K,.024,1.22,1.5,0),er(E,.9,1.8,-.15);for(const F of We)qe(E,A,.079,.006,.67+F*.092,1.086,.329).rotation.x=-1.16,Ft(E,A,.005,[.67+F*.17,1.09,.32],[.67+F*.16,1.06,.22],[.67-F*.09,1.059,.21]);Ft(E,A,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]);const W=Te(E,.414,1.227,.034,-.14);se(W,A,new ce(.147,.147,.089,36)).rotation.x=fe/2,se(W,q,new $t(.128,36),0,0,.046),qe(W,A,.132,.011,0,0,.048);for(let F=0;F<12;F++){const Y=F*fe/6;ye(W,ee,.007,F%3?.014:.026,.004,.106*me(Y),.106*vt(Y),.05).rotation.z=-Y}for(const F of We){const Y=Te(W,0,0,.056);Y.rotation.z=F*1.04;const le=F<0?.094:.062;ye(Y,ee,.011,le,.005,0,le/2,0),Ve(W,A,.069,F*.091,.137,0).scale.y=.61,Ve(W,A,.012,F*.103,.18,0),ye(W,A,.024,.077,.037,F*.088,-.146,0).rotation.z=F*.37}Ve(W,A,.014,0,0,.06),Ft(W,A,.007,[-.052,.15,0],[-.045,.205,0],[0,.22,0],[.045,.205,0],[.052,.15,0]);const V=new Kt({color:15321497,roughness:.94});for(let F=0;F<2;F++)ye(E,V,.435,.034,.336,1.16+F*.011,1.061+F*.03,.254,.015).rotation.y=.06-F*.09;for(const F of[.118,.135])ye(E,A,.39,.002,.005,1.175,1.094,F).rotation.y=-.03;Je(E,de,1.18,1.094,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]);const ie=ke(`
      float heat=smoothstep(.18,.9,H);
      float edge=pow(1.-clamp(abs(facing),0.,1.),2.);
      float reed=pow(.5+.5*cos(v.x*100.531),4.);
      float milk=1.-smoothstep(.31,.38,v.y);
      float meniscus=exp(-abs(v.y-.43)*143.);
      vec3 tint=mix(vec3(.27,.56,.91),vec3(1.,.72,.38),heat);
      vec3 c=tint*(.45+.66*milk+.36*reed+1.4*meniscus)+vec3(.82,.98,1.)*edge*1.6;
      gl_FragColor=vec4(c,.32+.44*milk+.21*edge+.09*reed);`,"facing=dot(normalMatrix*normal,normalize(-(modelViewMatrix*vec4(p,1.)).xyz));","alpha","varying float facing;");ie.side=Pe;const ae=Te(E,1.266,1.046,-.216);Je(ae,ie,0,0,0,[[0,0],[.099,0],[.123,.023],[.133,.086],[.129,.216],[.116,.27],[.077,.317],[.057,.342],[.052,.413],[.067,.45],[.072,.458],[.064,.46],[.052,.443]],64);for(const[F,Y]of[[.113,.018],[.055,.377],[.072,.458]])qe(ae,A,F,.004,0,Y,0).rotation.x=fe/2;Xi(E,16,`
      float orbit=a+t*.18;
      p=vec3(.81+.55*cos(orbit),1.45+.39*age+.055*sin(a+t*.71),.2+.22*sin(orbit));
      fadeIn*=.63+.27*sin(t*1.28);`,"mix(vec3(.56,1.,1.4),vec3(2.,1.23,.54),heat)",45),se(E,ji,new N(4.5,4.2,68,24),0,2.17,-1)}const ot=E=>me(E*.085)*3.4*te.smoothstep(E,2,14),ar=i?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:o?0:1.45,maxZ:46,curveFn:ot};function sr(E,I){return i&&Va(E)<=2.15&&I>=13.5?Math.min(2,(I-13.5)*2/11):o&&I<=12?Math.min(2,(12-I)/6):.12}function vl(E){const I=i?11:12;for(let W=0;W<16;W++){const V=I*(W+.5)/16,ie=i?0:ot(V),ae=2-W/8,F=4.75+W*.045;ye(E,R,F,ae+.22,I/16,ie,(ae-.22)/2,V),ye(E,A,F-.06,.043,.075,ie,ae-.013,V+I/32-.036);for(const Y of We)Ve(E,K,.068,ie+Y*(F/2-.36),ae,V).scale.y=.25,W%2===0&&Oa(E,ie+Y*(F/2+.44),V,ae*1.82+.42,.46)}ye(E,R,5,2.2,2,0,.9,-1);for(const W of We)ye(E,$,.83,7,.96,W*1.85,5.49,0,.13),Oa(Te(E,0,2),W*1.86,.49,6.99,.23),ye(E,A,.09,6.55,.14,1.43*W,5.22,.42);ye(E,$,4.88,.75,1.18,0,8.85,0,.1),ye(E,A,4.68,.083,1.19,0,8.59,0);const P=ke(`
      float x=abs(v.x-.5), y=v.y*36.;
      float lozenge=abs(1.37*x+abs(fract(y)-.5)-.38);
      float cut=1.-smoothstep(.012,.046+fwidth(lozenge),lozenge);
      float lip=exp(-abs(x-.39)*43.);
      vec3 metal=mix(vec3(.48,.71,.96),vec3(1.,.54,.17),smoothstep(.28,.9,H));
      gl_FragColor=vec4(metal*(.54+.33*sin(v.x*12.)+lip*1.6-.42*cut),1.);`,"","solid");for(const W of We)se(E,P,new N(.076,6.44),W*1.43,5.23,.491);const G=ke(`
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
      gl_FragColor=vec4(c,1.);`,"ray=(p-cameraPosition)*vec3(normal.z,1.,normal.z);","solid","varying vec3 ray;");se(E,G,new N(2.93,6.6),0,5.28,.03);const U=ke(`vec2 q=v-.5;float rays=n(vec2(bearingAngle(q)*22.,t*.32));
      vec3 glow=mix(vec3(.52,.79,1.),vec3(1.,.79,.44),smoothstep(.28,.9,H));
      gl_FragColor=vec4(glow,pow(max(0.,1.-2.*length(q)),2.)*(.064+.115*rays));`);U.forceSinglePass=!0,se(E,U,new N(13,15),0,5,.82),Xi(E,28,`
      p=vec3((position.y-.5)*(2.53+1.6*age)+.17*sin(a+t*.57),
        2.26+5.23*position.z+.62*age+.13*sin(t*.39+a),.16+4.3*age);
      fadeIn*=1.24;`,"mix(vec3(2.2,1.96,1.64),vec3(2.6,1.21,.26),heat*age)",78)}function Ws(E,I,P,G,U,W,V){x.push({id:E,label:I,cue:P,position:new Ye(G,sr(G,U),U),lookAt:W,accentHex:V})}if(Ws("spawn","Arrival","Follow the inlay.",i?0:ot(42),i?0:42,new Ye(0,o?4:2.6,i?-24:0),16764809),i||o||s==="pilgrimage_kitchen"){const E=i?24:o?-5.6:0,I=o?16:0;ul(Te(u,E,o?0:.12,I,i?-fe/2:o?.92:0)),Ws("kitchen","Kitchen","Two cups.",i?21.35:o?ot(16)-1.5:ot(3),i?0:o?16:3,new Ye(E,1.22,I),16758626)}if(i||o||s==="pilgrimage_mirror"){const E=o?5.6:0,I=i?-24:o?16:0;$s.position.set(E,o?0:.12,I),$s.rotation.y=o?-.76:0,fl();const P=I+(o?4.2:5.1);Ws("mirror","Steamed Mirror","A patch of clear glass.",i?0:ot(P),P,new Ye(E,1.85,I),9629695)}const vi=i?[0,fe/2,fe,-fe/2]:[0];if(i){gl(Te(u,-24,.12,0,fe/2)),Ws("bedside","Bedside","The lamp is still on.",-20.2,0,new Ye(-24,1.38,0),16768407),Yi("dust"),se(u,R,new ce(8.5,8.65,.42,96),0,-.09,0);for(const P of[.64,.83,3.8,4,7.88,8.33])qe(u,P===.64?K:A,P,.027,0,.12,0).rotation.x=fe/2;se(u,qs,new N(3,3),0,.141,0).rotation.x=-fe/2;const E=ke(`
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
      gl_FragColor=vec4(alloy*(.73+.94*catchLight),ink*min(.86,.012/aa));`);E.side=Pe,se(u,E,new ga(3.07,3.77,128),0,.123,0).rotation.x=-fe/2;const I=ke(`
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
      gl_FragColor=vec4(enamel,pulse*(arc+.58*shaft+1.4*head)+bead*glint);`);I.side=Pe;for(let P=0;P<16;P++){const G=Te(u,0,.124,0,P*fe/8),U=P%4?P%2?2.54:3.74:6.9;se(G,A,new xs(.29,U,4),0,0,U/2+.88).scale.set(1,1,.038),G.children[0].rotation.x=fe/2,P%4===0&&(se(G,I,new N(3.6,5.2),0,.031,5.2).rotation.x=-fe/2)}}(o||i)&&(vl(Te(u,0,0,i?24.5:0,i?fe:0)),Ws("threshold","Wake Threshold","The last step.",i?0:ot(11.5),i?15.2:11.5,new Ye(0,3.85,i?24.5:0),16775390));for(const E of vi){const I=Te(u,0,0,0,E),P=i?8:o?12:-2,G=i?E===0?13.5:26:46.5,U=Math.ceil((G-P)/.94),W=(G-P)/U,V=i?4.65:3.96;for(let ie=0;ie<U;ie++){const ae=P+(ie+.5)*W,F=i?0:ot(ae),Y=Te(I,F,0,ae),le=i?0:(ot(ae+W/2)-ot(ae-W/2))/W;Y.matrix.makeShear(0,0,0,0,le,0).setPosition(F,0,ae),Y.matrixAutoUpdate=!1,ye(Y,n?L:$,V,.38,W-.017,0,i?-.076:-.07,0);for(const re of We){const he=re*(V/2-.23);ye(Y,A,.036,.023,W,he,.12,0),ie%4===0&&(Ve(Y,K,.075,he,.139,0).scale.y=.29),a()<.38&&(ye(Y,R,.46+a(),.43,.88,re*(V/2+.7+a()),-.24,0).rotation.z=a()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,i?4:3).forEach(([E,I,P],G)=>{const U=35-G*10,W=i?new Ye(4.5,1.8,-9).applyAxisAngle(new Ye(0,1,0),G*fe/2):new Ye(ot(U)+(G%2?-2:2),1.64,U);w.push({id:"echo-"+G,tag:E,title:I,whisper:P,position:W,radius:i?4.85:2.55});const V=Te(m);V.position.copy(W),Ve(V,de,.18,0,0,0),Ve(V,K,.05,0,0,0);for(const ie of We)qe(V,A,.28+ie*.038,.009).rotation.x=ie*.69;ra(V),p.push(ie=>{V.rotation.y=ie*.66+G,V.position.y=W.y+.09*me(ie+G)})});function bl(){const E=ke(`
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
       p+=normal*span*(.16*fold+.62*sin(wind+drop*2.7)+.21*drop*sin(v.x*15.-wind));`,"alpha");E.forceSinglePass=!0;function I(le,re,he,ue){const pe=new N(1,1,48,12),{position:Ae,uv:Ce}=pe.attributes;for(let Se=0;Se<Ae.count;Se++){const mt=Ce.getX(Se),gt=Ce.getY(Se);Ae.setXYZ(Se,re.x+mt*(he.x-re.x),re.y+mt*(he.y-re.y)-ue*(1-gt),re.z+mt*(he.z-re.z))}pe.computeVertexNormals(),se(le,E,pe)}const P=[];function G(le,re){P.push(new be().makeScale(re,re,re).setPosition(le))}for(const le of vi){const re=Te(u,0,0,0,le),he=[];for(let ue=0;ue<(i?4:8);ue++){const pe=i?10+ue*6.2:-7+ue*8,Ae=8.6+1.06*vt(ue*1.6)+.45*me(le+ue),Ce=o&&Va(pe-16)<6?10.4:6.74+.44*vt(ue*1.2);for(const[Se,mt]of We.entries()){const gt=mt*Ce+(i?0:ot(pe)),It=Ae+mt*.31*me(ue);Oa(re,gt,pe,It,.365),Je(re,A,gt,It,pe,[[.54,-.055],[.54,.079],[.37,.1],[.31,.27],[.11,.36],[.053,.88],[0,1.14]],16);for(const Wa of[.44,1.1,It-2.27,It-.51])se(re,A,new ce(.397,.397,.088,20),gt,Wa,pe);qe(re,K,.34,.012,gt,It+.13,pe).rotation.x=fe/2;const $a=new Ye(gt,It-.46,pe);if(ue&&I(re,he[Se],$a,1.81),Se&&ue%3===0&&I(re,he[0],$a,1.08),he[Se]=$a,(ue+Se)%2===0){const Wa=new Ye(gt-mt*1.32,1.62+1.85*a(),pe+.38).applyAxisAngle(new Ye(0,1,0),le);G(Wa,.79+a()*.41)}}}}let U=-1;for(const le of x){if(le.id==="spawn")continue;le.id==="mirror"&&(U=P.length);const re=le.position.clone().sub(le.lookAt).setY(0).normalize(),he=new Ye(re.z,0,-re.x);for(const ue of We)for(let pe=0;pe<3;pe++){const Ae=le.lookAt.clone().addScaledVector(he,ue*(1.91+pe*.49+.22*a())).addScaledVector(re,1.21-pe*1.25+.41*a());Ae.y=(le.id==="threshold"?3.76:1.55)+pe*1.16+.79*a()+ue*.28,G(Ae,.68+a()*.58)}}const W=`
      float id=float(gl_InstanceID);
      float phase=id*2.39996;
      vec3 centre=instanceMatrix[3].xyz;
      centre.y+=.16*sin(t*.47+phase);
      centre.xz+=.075*vec2(cos(t*.31+phase),sin(t*.29+phase));
      float size=instanceMatrix[0].x;
      float glimmer=.92+.08*sin(t*1.15+phase);
      glow=glimmer*exp(-.00086*dot(centre-cameraPosition,centre-cameraPosition));
      ${U<0?"":`if(gl_InstanceID>=${U} && gl_InstanceID<${U+6})glow*=1.-loss;`}`,V="varying float glow;",ie=ke(`
      float rib=smoothstep(.86,.99,cos(v.x*50.2655));
      float pane=smoothstep(.246,.26,v.y)*(1.-smoothstep(.583,.598,v.y));
      float heart=exp(-abs(v.y-.417)*8.);
      vec3 c=mix(vec3(.43,.64,1.),vec3(1.,.41,.066),H);
      vec3 gilt=c*(.29+.51*abs(sin(v.x*6.283)));
      c=mix(gilt,c*(1.54+heart*3.4)+vec3(.6,.58,.32)*heart,pane*(1.-rib*.84));
      gl_FragColor=vec4(c,glow);`,W+"p=centre+position*size;","alpha",V);ie.side=Pe;const ae=ke(`
      float d=length(v-.5)*2.;
      vec3 c=mix(vec3(.39,.59,1.),vec3(1.,.34,.067),H);
      gl_FragColor=vec4(c,glow*(exp(-d*6.)+.17*pow(max(0.,1.-d),3.)));`,W+"p=centre+transpose(mat3(viewMatrix))*position*size;","add",V);ae.side=Pe;const F=[[0,-.55],[.044,-.39],[.178,-.32],[.16,-.28],[.205,-.17],[.225,0],[.205,.17],[.16,.28],[.195,.31],[.091,.39],[.035,.49],[.027,.54],[0,.58]],Y=new Ze(F.map(([le,re])=>new De(le,re)),24);for(const[le,re]of[[Y,ie],[new N(3.9,3.9),ae]]){const he=new we(le,re,P.length);P.forEach((ue,pe)=>he.setMatrixAt(pe,ue)),he.frustumCulled=!1,m.add(he)}}function yl(){const E=ke(`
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
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);E.forceSinglePass=!0;const I=Te(m,0,20,i?-12:-1);for(let P=0;P<3;P++){const G=se(I,E,new ga(.952,1.04,256));G.scale.setScalar(14+5.25*P),p.push(U=>{const W=.12+.19*P+.05*me(.043*U+2.3*P),V=(P-1)*.52+.19*me(.037*U+P);G.rotation.set(-fe/2-W,V,(P===1?-.024:.019)*U+P,"YXZ")})}}function xl(){const E=new O,I=R.clone();I.color.setHex(5266037),I.emissive.setHex(1383212),I.flatShading=!0;function P(ae,F,Y,le,re,he,ue,pe=0){const Ae=new ce(re,le,Y-F,6).rotateY(fe/6),Ce=Ae.attributes.position;for(let Se=0;Se<Ce.count;Se++){const mt=Ce.getX(Se),gt=Ce.getZ(Se),It=Ce.getY(Se)>0?ue:he;Ce.setY(Se,Ce.getY(Se)+It*(mt+.31*gt))}Ae.computeVertexNormals(),se(E,ae,Ae,pe,(Y+F)/2,0)}P(I,0,1.94,.39,1.02,-.84,.48),P(A,1.94,2.1,1.04,1.04,.48,.48),P(K,2.1,2.129,1.01,1.01,.48,.48),P(A,2.28,2.37,1.01,1.01,.48,.48,.054),P(I,2.37,7.85,.99,.65,.48,-1.53,.054),P(A,7.85,7.94,.67,.67,-1.53,-1.53,.054),ye(E,A,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054,qe(E,K,.164,.012,.054,4.33,.779).rotation.x=-.054;const G=[],U=[],W=new Nt;for(const ae of vi)for(const F of We)for(let Y=0;Y<(i?4:9);Y++){const le=i?11.8+Y*6.6:-10+Y*7.75,re=o&&Va(le-16)<6?11.2:8.1,he=F*(re+a()*3.8)+(i?0:ot(le)),ue=new Ye(he,0,le).applyAxisAngle(new Ye(0,1,0),ae),pe=.73+.67*a(),Ae=.56+a()*.81;for(let Ce=0;Ce<3;Ce++){const Se=Ce===0?1:Ce===1?.44:.21,mt=Ce===0?0:1.55+Ce*.69;W.position.copy(ue),W.position.x+=F*vt(ae)*mt,W.position.z-=F*me(ae)*mt,W.position.y=1.19+a()*1.46+Ce*1.14,W.rotation.set((a()-.5)*.24,ae+(F<0?1:-1)*(.76+a()),(a()-.5)*.34,"YXZ"),W.scale.set(pe*Se,Ae*Se,pe*Se),W.updateMatrix(),G.push(W.matrix.clone())}for(let Ce=0;Ce<4;Ce++){const Se=.082+a()*.26;W.position.copy(ue),W.position.x-=F*vt(ae)*(2.1+a()*2.2),W.position.z+=F*me(ae)*(2.1+a()*2.2),W.position.y=.66+a()*6.4,W.position.z+=(a()-.5)*5.5,W.rotation.set(a()-.5,a()*Sa,a()-.5),W.scale.set(Se,Se*(1.22+a()*1.68),Se*.74),W.updateMatrix(),U.push(W.matrix.clone())}}il({root:m,ticks:p},E,G.length,(ae,F,Y)=>{ae.matrixAutoUpdate=!1,ae.matrix.copy(G[F]).elements[13]+=.23*me(.34*Y+F*2.39996)});const V=ke(`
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
       p.y+=.26*sin(t*.4+phase);`,"alpha");V.forceSinglePass=!0;const ie=new we(ol(),V,U.length);U.forEach((ae,F)=>ie.setMatrixAt(F,ae)),ie.frustumCulled=!1,m.add(ie),yl()}const ir=ke(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),or=ke(`float flicker=.71+.29*n(vec2(t*6.,floor(p.z)));
    gl_FragColor=vec4(1.,.51,.13,pow(sin(v.y*1.57),2.)*flicker*.18*exp(-dist*.056));`),Ki=[],Zi={...xh,root:m,world:u,walkBounds:ar,stairs:o,rand:a,ticks:p,shader:ke,stone:$,brass:A,oak:H,tile:q,gold:K,basalt:R},wl=M?v0(Zi):C?d0(C.garden,Zi,C.prism):z?.build(Zi);if(c)bl();else if(h)xl();else if(!k)for(const E of vi)for(let I=0;I<(i?3:10);I++)for(const P of We){const G=i?11+I*7:I*6-7,U=P*(n?3.9:r?8:9.6)+(!i&&n?ot(G):0),W=Te(u,0,0,0,E);if(d){const V=10+3*me(I*1.7+P);Oa(W,U,G,V,.85),ye(W,$,2.52,1,4.7,U,V,G,.16).rotation.x=.12*P,ye(W,A,2.58,.1,4.3,U,V-.51,G);const ie=new Ye(U,0,G+2.6).applyAxisAngle(new Ye(0,1,0),E);Ki.push([ie.x,ie.z])}if(d||l){const V=Te(W,U*(l?1:1.55),0,G+1.6);V.rotation.z=P*(l?.52:.16)*me(I*7+P);const ie=5+a()*12;se(V,R,new ce(.96,1.34,3,5),0,.41,0),se(V,$,new ce(.38,1,ie,5),0,ie/2+2.57,0),se(V,j,new ce(1,1,.085,5),0,2.54,0),Ft(V,j,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,ie+2.57,.38])}else if(r){Oa(W,U,G,8,.97);for(const V of We)Oa(W,U+.72*V,G+.58,7.7,.32);for(const[V,ie,ae]of[[$,.51,0],[A,.112,.44],[j,.043,.6]]){const F=G+ae;Ft(W,V,ie,[U,7.1,F],[U*.86,11.8,F],[U*.51,15.1,F],[0,17.92,F])}se(W,j,new ce(.044,.045,7.3,6),U-P*.98,3.8,G),se(W,ir,new N(6,23),P*4,8,G+1).rotation.z=P*.48}else{const V=Te(W,U,0,G);if(V.rotation.z=P*(.045+a()*.125),se(V,L,new ce(.19,.28,2.35,8),0,.58,0),qe(V,A,.217,.04,0,1.45,0).rotation.x=fe/2,(I+(P>0?1:0))%2===0){Je(V,R,0,1.5,0,[[.184,0],[.1,.37],[.052,2.46],[.25,2.54],[.25,2.6]],10),se(V,de,new ce(.24,.17,.55,6),0,4.36,0),se(V,K,new ce(.145,.104,.52,6),0,4.36,0),se(V,R,new xs(.38,.31,6),0,4.78,0);for(const F of We)ye(V,R,.033,.59,.05,F*.18,4.35,.105);se(V,or,new xs(2.28,4.3,28,1,!0),0,2.14,0),se(V,qs,new N(5,5),0,4.35,.25),se(W,qs,new N(6,6),U,.04,G).rotation.x=-fe/2}const ie=Te(m,0,0,0,E),ae=Te(ie,P*(9+a()*5),2+a()*5,G,a()-.5);for(const F of[-1,0,1])ye(ae,L,.1,3,.14,F,0,0),ye(ae,L,2.1,.1,.14,0,1.45*F,0);ra(ae),p.push(F=>{ae.rotation.z=.14*me(I+F*.24),ae.position.y=3+2*me(F*.26+G+P)}),se(W,R,new ce(1.63,2.62,13+a()*31,6),P*(17+a()*11),6,G).rotation.z=a()*.28}}if(d){const E=tr(m,6500,1,12,-2.61,"vec3(1.,.58,.16)"),I=E.geometry.attributes.position;for(let P=0;P<I.count;P++){const[G,U]=Ki[P%Ki.length];I.setXYZ(P,G+I.getX(P)*1.62,I.getY(P),U+I.getZ(P))}}if(r||l){const E=Te(m,0,r?5.8:10,i?-40:-18);if(r){for(let I=0;I<16;I++){const P=Te(E);P.rotation.z=I*Sa/16,qe(P,A,3.87,.11,0,4.49,0).scale.x=.39,qe(P,j,3.66,.034,0,4.49,0).scale.x=.39,se(P,de,new $t(3.66,32),0,4.49,0).scale.x=.39}for(const I of[1.73,7.7,8.52])qe(E,j,I,.061);ra(E),p.push(I=>{E.rotation.z=I*.021})}else{se(E,ee,new Ne(8.74,56,36)),ee.fog=!1,qe(E,j,8.89,.083);for(let I=0;I<4;I++){const P=Te(E),G=11+I*2.15;for(let U=0;U<8;U++){const W=U*fe/4;for(const[V,ie,ae]of[[R,.38,0],[A,.103,.42],[j,.034,.59]])qe(P,V,G-ae,ie,0,0,0,.68).rotation.z=W;for(let V=0;V<8;V++){const ie=W+.086*V;se(P,A,new ce(.053,.054,V?.64:1.54,5),(G+.54)*vt(ie),(G+.54)*me(ie),0).rotation.z=ie-fe/2}}ra(P),p.push(U=>P.rotation.set(.34+I*.29,.49*me(I*2.8+U*.05),U*(I%2?.054:-.043)+I))}}}c||h||C?.prism?Yi(c?"dew":"stars"):k||(tr(m,n?11500:3100,i?59:71,n?11:16,n?-8:l?.88:.14,n?"vec3(.43,.64,.89)":l?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",n).position.z=i?0:18),!i&&cs.length&&Yi("dust");const rr=[];u.traverse(E=>{(E instanceof _e||E instanceof Nl)&&rr.push(E)});for(const E of rr)m.attach(E);ra(u);const qa=bh(s,e==="robed_vigil_procession"||e==="veiled_choir_amphitheater"||e==="mirror_hall_robed_endless"||e==="robed_dunes_monolith_pilgrimage");m.add(qa.root);let Qi=!1,nr=0;function lr(E){const I=v.value=te.clamp(E,0,1);wl?.(I),qa.setWarmth(I);const P=c||h?Math.max(0,.9-I):1-I;T?aa.value.copy(T.haze):aa.value.setHex(_).lerp(new zt(2374489),.78*P),S.color=aa.value.getHex(),S.density=B*(1.45-.5*I),m.parent instanceof ei&&m.parent.fog instanceof mn&&(m.parent.fog.color.copy(aa.value),m.parent.fog.density=S.density),Le.emissive.setHex(8436970).lerp(new zt(16751926),I),Le.emissiveIntensity=.33+1.5*I;for(const G of f)G.color.copy(Le.emissive),G.intensity=4+I*13}function cr(E,I,P){const G=Math.max(0,E-nr);nr=E,b.value=P?Number(Qi):te.clamp(b.value+(Qi?1:-1)*G*.76,0,1),Jo.position.copy(I),P||(g.value+=G);for(const U of p)U(g.value);qa.setPruneProgress(b.value),qa.update(g.value,I,P)}function kl(){m.remove(qa.root),qa.dispose();const E=new Set([$,R,A,H,L,q,j,K,ee,de,Le,ji,qs,ir,or]);m.traverse(P=>{(P instanceof Q||P instanceof _e)&&(P.geometry.dispose(),E.add(P.material)),P instanceof we&&P.dispose()});const I=new Set;for(const P of E)P instanceof Kt&&(P.map&&I.add(P.map),P.bumpMap&&I.add(P.bumpMap),P.roughnessMap&&I.add(P.roughnessMap)),P.dispose();I.forEach(P=>P.dispose()),f.forEach(P=>P.dispose()),m.clear(),p.length=0,f.length=0,cs.length=0}return lr(.9),cr(0,new Ye,!1),{root:m,landmarks:x,echoes:w,walkBounds:ar,fogConfig:S,getFloorElevation:sr,setMirrorPruned(E){Qi=E},setRobedFiguresVisible(E){qa.setVisible(E)},setWarmth:lr,update:cr,dispose:kl}}function nl(s=28141){let e=s>>>0;return()=>(e=1664525*e+1013904223>>>0)/4294967296}function ll(s,e){return(t,a,i,o="")=>{const r="uniform float uTime, uWarmth; varying vec2 vUv; "+t;return new oe({uniforms:{uTime:s,uWarmth:e},transparent:!0,depthWrite:!1,side:it,forceSinglePass:!0,blending:Fa,vertexShader:`${r} ${o} void main(){ vUv = uv; ${a} }`,fragmentShader:`${r} void main(){ ${i} }`})}}function cl(s){return(e,t,a)=>{const i=new we(e,t,a);return i.frustumCulled=!1,s.add(i),i}}function Ch(s){const e=s.glow??ll(s.uTime,s.uWarmth),t=s.instances??cl(s.g),a=11,i=[];for(let x=0;x<=32;x++){const w=x/32*Math.PI,y=Math.cos(w)*1.68,M=Math.max(4e-4,.58*Math.sin(w)*Math.pow(.5*(1+Math.cos(w)),.56));i.push(new De(x===0||x===32?0:M,y))}const o=new Ze(i,44);o.rotateX(Math.PI/2),o.computeVertexNormals();const r=e("varying vec3 vWorldPos, vWorldNorm; varying float vLocalZ, vId;",`
    vLocalZ = clamp(position.z / 1.68, -1.0, 1.0);
    vId = float(gl_InstanceID);
    mat4 wm = modelMatrix * instanceMatrix;
    vec4 wp = wm * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(wm) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  `,`
    float warm = smoothstep(0.28, 0.90, uWarmth);
    vec3 N = normalize(vWorldNorm), V = normalize(cameraPosition - vWorldPos);
    vec3 R = reflect(-V, N);
    float fresnel = pow(1.0 - max(0.0, dot(N, V)), 3.0);

    // Procedural vault reflection: twilight sky, horizon band, solar corona ring & dark mirror sea.
    vec3 sunDir = normalize(vec3(0.18, 0.345, -1.0));
    float skyY = clamp(R.y, -1.0, 1.0);
    vec3 zenith = mix(vec3(0.04, 0.08, 0.22), vec3(0.08, 0.07, 0.16), warm);
    vec3 horizon = mix(vec3(0.46, 0.86, 1.24), vec3(1.42, 0.88, 0.42), warm);
    vec3 sea = mix(vec3(0.02, 0.05, 0.11), vec3(0.06, 0.04, 0.07), warm);
    vec3 env = skyY >= 0.0
      ? mix(horizon, zenith, pow(skyY, 0.55))
      : mix(horizon * 0.65, sea, pow(-skyY, 0.48));
    env += horizon * exp(-abs(skyY - 0.04) * 5.8) * 0.85;

    float sunDot = max(0.0, dot(R, sunDir));
    float spec = pow(sunDot, 42.0) * 2.4 + pow(sunDot, 7.0) * 0.55;
    float glint = exp(-abs(length(R - sunDir) - 0.11) * 48.0) * 1.15;
    vec3 chrome = mix(vec3(0.84, 0.94, 1.06), vec3(1.04, 0.96, 0.88), warm);
    vec3 col = env * chrome * (0.45 + 0.95 * fresnel) + mix(vec3(0.68, 0.94, 1.28), vec3(1.55, 1.26, 0.82), warm) * (spec + glint);

    vec3 shift = mix(vec3(0.24, 0.96, 1.48), vec3(1.46, 0.96, 0.44), 0.35 + 0.45 * warm * smoothstep(-0.2, 0.9, vLocalZ));
    float tailFire = smoothstep(-0.52, -0.98, vLocalZ) * (0.72 + 0.28 * sin(uTime * 5.4 + vId * 2.1));
    col += shift * fresnel * 0.72 + vec3(0.28, 0.96, 1.45) * tailFire * 1.35;
    gl_FragColor = vec4(col, 1.0);
  `);r.transparent=!1,r.depthWrite=!0,r.side=Pe,r.blending=un;const n=new N(1,1,40,1),l=new N(1,1,40,1);l.rotateX(Math.PI/2);const d=Zt([n,l]);if(n.dispose(),l.dispose(),!d)throw new Error("Failed to merge wake geometry");const c=e("varying float vId;",`
    vId = float(gl_InstanceID);
    float u = uv.x;
    float w = (uv.y - 0.5) * (0.14 + 0.95 * pow(u, 0.75)) * (1.0 - 0.32 * u);
    float sway = sin(u * 5.2 - uTime * 4.2 + vId * 1.9) * u * u * 0.42;
    float lift = cos(u * 3.8 - uTime * 3.1 + vId * 2.7) * u * u * 0.24;
    vec3 p = vec3((abs(position.y) > 0.1 ? w : 0.0) + sway, (abs(position.z) > 0.1 ? w : 0.0) + lift, -1.56 - u * 11.4);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
  `,`
    float warm = smoothstep(0.28, 0.90, uWarmth);
    float u = vUv.x, across = abs(vUv.y - 0.5) * 2.0;
    float core = exp(-across * across * 16.0), sheath = exp(-across * across * 3.4) * 0.52;
    float pulse = 0.65 + 0.35 * cos(u * 26.0 - uTime * 7.2 + vId * 2.3);
    float lengthFade = smoothstep(0.0, 0.045, u) * pow(max(0.0, 1.0 - u), 1.65);
    float ignition = exp(-u * 8.5) * exp(-across * across * 10.0);

    vec3 cyan = vec3(0.20, 0.96, 1.52);
    vec3 gold = mix(vec3(0.68, 1.12, 1.54), vec3(1.56, 0.92, 0.32), warm);
    vec3 col = mix(cyan, gold, smoothstep(0.14, 0.82, u)) * (core * 1.25 + sheath) * pulse;
    col += mix(vec3(0.95, 1.35, 1.65), vec3(1.65, 1.38, 0.88), warm * 0.45) * ignition * 1.5;
    float alpha = clamp((core + sheath * 0.85) * lengthFade * (0.68 + 0.32 * pulse) + ignition * 0.8, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha * 0.84);
  `),h=t(o,r,a),m=t(d,c,a),u=nl(41802),p=Array.from({length:a},(x,w)=>{const y=w<5?0:w<8?1:2,M=y===0?w-2:(y===1?w-5:w-8)-1;return{rx:y===0?18.5+Math.abs(M)*3.4:23.5+y*3.2+u()*3,rz:y===0?22+Math.abs(M)*2.6:19+Math.abs(M)*4.5,cx:y===0?0:y===1?-4.5:4.5,cz:-8.5-y*2.5,y0:y===0?7.8+Math.abs(M)*1.35:11.4+y*1.6+M*1.1,ampY:1.1+u()*.85,phase:y===0?-1.45-Math.abs(M)*.16+M*.06:-2.1+y*2.1+M*.42,speed:(y===2?-1:1)*(.14+(y===0?.03:.025*(w%3))),scale:y===0?1.12-Math.abs(M)*.08:.78+u()*.28}}),f=new Nt,g=new J,v=(x,w,y)=>{const M=x.phase+w*x.speed;return y.set(x.cx+Math.cos(M)*x.rx,x.y0+Math.sin(M*2+x.phase)*x.ampY,x.cz+Math.sin(M)*x.rz)},b=x=>{for(let w=0;w<a;w++){const y=p[w];v(y,x,f.position),v(y,x+.06,g),f.lookAt(g),f.rotateZ(Math.sin(y.phase+x*y.speed)*(y.speed>0?-.26:.26)),f.scale.setScalar(y.scale),f.updateMatrix(),h.setMatrixAt(w,f.matrix),m.setMatrixAt(w,f.matrix)}h.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0};return b(s.uTime.value),b}function Th(s){const e=s.glow??ll(s.uTime,s.uWarmth),t=s.instances??cl(s.g),a=nl(91419),i=14,o=new N(1,1,72,10),r=new Float32Array(i*4),n=new Float32Array(i*4);for(let v=0;v<i;v++){const b=10.5+v%3*6.8+a()*5.2,x=v/i*Math.PI*2+a()*.45;r.set([b,1.05+a()*.95,1.45+a()*1.65,x],v*4),n.set([(a()-.5)*6,2.2+v/i*12.2+a()*1.2,-7+(a()-.5)*8,.16+a()*.14],v*4)}o.setAttribute("aSpec",new Pi(r,4)),o.setAttribute("aAnchor",new Pi(n,4));const l=e("varying float vPhase, vCrest, vDist;",`
    float radius = aSpec.x, arcSpan = aSpec.y, h = aSpec.z, phase = aSpec.w, spd = aAnchor.w;
    float ang = phase + (uv.x - 0.5) * arcSpan + uTime * spd * 0.42;
    float billow = sin(uv.x * 7.5 - uTime * (1.15 + spd * 2.0) + phase * 3.0);
    float swell = cos(uv.x * 4.2 + uv.y * 2.6 - uTime * 0.72 + phase);
    float r = radius + billow * (1.05 + 0.55 * uv.y);
    float yOff = (uv.y - 0.5) * h + sin(uv.x * 5.4 - uTime * 0.85 + phase) * 0.95 + billow * 0.28;
    vec3 p = vec3(aAnchor.x + cos(ang) * r, aAnchor.y + yOff, aAnchor.z + sin(ang) * r);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vPhase = phase;
    vCrest = 0.5 + 0.5 * (billow * 0.65 + swell * 0.35);
    vDist = max(1.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  `,`
    float warm = smoothstep(0.28, 0.90, uWarmth);
    float edgeX = smoothstep(0.0, 0.16, vUv.x) * (1.0 - smoothstep(0.84, 1.0, vUv.x));
    float edgeY = smoothstep(0.0, 0.26, vUv.y) * (1.0 - smoothstep(0.74, 1.0, vUv.y));
    float flow = vUv.x * 16.0 - uTime * 1.45 + vPhase * 2.0;
    float streamA = 0.5 + 0.5 * sin(vUv.y * 22.0 + sin(flow * 0.55) * 2.4 + flow * 0.25);
    float streamB = 0.5 + 0.5 * cos(vUv.y * 41.0 - flow * 0.42 + vPhase * 5.0);
    float threads = pow(streamA, 2.6) * 0.78 + pow(streamB, 4.0) * 0.52;

    // Embedded sparkling micro-grains dancing inside the translucent ribbon veil.
    vec2 cell = vec2(vUv.x * 78.0 - uTime * 4.2 + vPhase * 11.0, vUv.y * 14.0);
    vec2 id = floor(cell), f = fract(cell) - 0.5;
    float rnd = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453);
    float grain = step(0.82, rnd) * exp(-dot(f, f) * 32.0) * (0.45 + 0.55 * sin(uTime * 5.5 + rnd * 40.0));

    vec3 cDeep = mix(vec3(0.18, 0.64, 1.18), vec3(1.18, 0.44, 0.11), warm);
    vec3 cBright = mix(vec3(0.72, 1.12, 1.48), vec3(1.58, 1.08, 0.36), warm);
    vec3 cGlint = mix(vec3(1.38, 1.56, 1.76), vec3(1.75, 1.44, 0.86), warm);
    float nearFade = smoothstep(2.2, 5.2, vDist) * (1.0 - smoothstep(32.0, 48.0, vDist));
    vec3 col = mix(cDeep, cBright, 0.35 + 0.65 * vCrest) * (0.28 + 0.92 * threads) + cGlint * grain * 1.65;
    gl_FragColor = vec4(col, clamp(edgeX * edgeY * nearFade * (0.14 + 0.32 * threads + 0.45 * grain), 0.0, 0.92));
  `,"attribute vec4 aSpec; attribute vec4 aAnchor;"),d=t(o,l,i),c=new be;for(let v=0;v<i;v++)d.setMatrixAt(v,c);d.instanceMatrix.needsUpdate=!0;const h=900,m=[],u=[];for(let v=0;v<h;v++)m.push(a()*Math.PI*2,.65+a()*14.8,3.8+Math.sqrt(a())*29),u.push(.14+a()*.24,a()*Math.PI*2,a());const p=new Fe;p.setAttribute("position",new ze(m,3)),p.setAttribute("aSeed",new ze(u,3));const f=e("varying float vTwinkle, vHue, vFade;",`
    float a = position.x + uTime * aSeed.x;
    float r = position.z + sin(uTime * 0.48 + aSeed.y * 2.0) * 1.45;
    float y = 0.55 + mod(position.y + uTime * (0.28 + 0.42 * aSeed.z) + sin(a * 2.0 + aSeed.y) * 0.65, 15.2);
    vec3 p = vec3(cos(a) * r, y, -6.5 + sin(a) * r);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float dist = max(1.0, -mv.z);
    vTwinkle = 0.30 + 0.70 * pow(0.5 + 0.5 * sin(uTime * (2.6 + 2.8 * aSeed.z) + aSeed.y * 9.0), 3.0);
    vHue = aSeed.z;
    vFade = smoothstep(0.55, 1.8, y) * (1.0 - smoothstep(13.2, 15.7, y)) * smoothstep(2.0, 4.4, dist) * (1.0 - smoothstep(24.0, 38.0, dist));
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp((58.0 + 78.0 * aSeed.z) / dist, 2.5, 22.0);
  `,`
    vec2 q = gl_PointCoord - 0.5;
    float r2 = dot(q, q);
    if (r2 > 0.25) discard;
    float core = exp(-r2 * 44.0);
    float star = exp(-abs(q.x) * 28.0 - abs(q.y) * 6.5) + exp(-abs(q.y) * 28.0 - abs(q.x) * 6.5);
    float spark = core * 1.2 + star * 0.55 * vTwinkle;
    float warm = smoothstep(0.28, 0.90, uWarmth);
    vec3 col = mix(mix(vec3(0.42, 0.96, 1.52), vec3(1.36, 1.56, 1.78), vHue), mix(vec3(1.52, 0.72, 0.16), vec3(1.76, 1.32, 0.62), vHue), warm);
    gl_FragColor = vec4(col * spark * (0.75 + 0.95 * vTwinkle), clamp(spark * vFade * 0.92, 0.0, 1.0));
  `,"attribute vec3 aSeed;"),g=new _e(p,f);return g.frustumCulled=!1,s.g.add(g),v=>{s.g.rotation.y=Math.sin(v*.065)*.12}}function Eh(s,e){let t=null;return s==="droplet_fleet"?t=Ch(e):s==="spice_sand_ribbons"&&(t=Th(e)),t&&e.setUpdater?.(t),t}function qi(s,e,t,a,i=""){const o=`uniform float uTime, uWarmth;
    varying vec2 vUv;
    varying float vId;
    ${e}
  `;return new oe({uniforms:s,transparent:!0,depthWrite:!1,side:it,forceSinglePass:!0,vertexShader:`${o} ${i}
      void main(){
        vUv = uv;
        vId = float(gl_InstanceID);
        ${t}
      }`,fragmentShader:`${o}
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
      }`})}function $i(s,e,t,a){const i=new we(e,t,a);return i.frustumCulled=!1,s.add(i),i}function Ph(s,e){const t=qi(e,"",`
    vec3 p = position;
    p.z += .06 * p.x * sin(.21*uTime + vId*3.4);
    vec4 center = instanceMatrix * vec4(p,1.);
    center.y += .26*sin(vId*2.7 + .31*uTime);
    gl_Position = projectionMatrix * modelViewMatrix * center;
  `,`
    vec2 p = vUv*2.-1.;
    float r = length(p);
    float t = uTime*.19;
    float a = atan(p.y,p.x) + 2.4*vId + .13*sin(t+vId);
    float b = a + .061*sin(4.*a+t) + .038*cos(7.*a-t);
    // Variable brush pressure and capillary breaks. Integer frequencies close the seam.
    float pulse = .48 + .26*sin(3.*b+t) + .21*cos(5.*b+vId) + .18*sin(9.*b-t);
    float width = .007 + .125*smoothstep(.11,.96,pulse);
    float flume = sin(13.*b+t+sin(7.*a-t)) + .52*cos(21.*a-2.*t);
    float tooth = .003*sin(47.*a+flume) + .002*cos(78.*b-t);
    float d = r - .65 + .039*cos(3.*b+vId) + .021*sin(6.*b-t) + .009*flume + tooth;
    float aa = max(.0015, fwidth(r)*.74);
    float edge = d + width*.81;
    float twist = 153.*d+5.*flume+sin(19.*b)+2.4*sin(44.*d-8.*b+t);
    float bristle = .5+.5*sin(twist+sin(2.4*twist-9.*a));
    float pressure = smoothstep(-.05,.26,pulse);
    float stroke = (1.-smoothstep(width-aa,width+aa+.011,abs(d))) * (.59+.41*pressure);
    float rim = exp(-abs(edge)/(.003+aa))*(.15+.85*pressure);
    // Ink floats off in a second, torn whorl with long fine tails.
    float plume = d - .112*sin(4.*b+vId+t) - .052*flume;
    float smoke = exp(-abs(plume)*12.) * (.36+.64*bristle);
    float curl = exp(-abs(plume-.033*cos(8.*b+t))*79.);
    float hair = exp(-abs(d+.123+.062*sin(3.*b-t)+.014*flume)/(.003+aa));
    float mist = exp(-abs(d)*9.) * (.14+.34*bristle);
    // Stagger the bead locations inside polar cells and drift the entire field.
    vec2 grid = vec2((a+.18*t)*11.459156, r*11.+.45*sin(t+5.*b));
    vec2 id = floor(grid);
    id.x = mod(id.x,72.);
    float seed = hash(id+vId);
    vec2 bead = fract(grid)-.5 + .55*(vec2(seed,hash(id+7.))-.5);
    float drop = (1.-smoothstep(.028,.075+aa*6.,length(bead))) * step(.74,seed);
    float pooling = smoothstep(.08,.64,pulse);
    float grain = .5+.5*sin(137.*r+31.*b+3.*flume+sin(28.*b-t));
    float dye = stroke*(.71+.27*grain) + smoke*.62 + curl*.58 + mist + drop;
    float light = rim + .42*hair*(1.-pooling) + .28*curl + .54*drop*seed;
    vec3 soot = mix(vec3(.002,.006,.014),vec3(.009,.003,.006),heat);
    vec3 shade = soot + metal*(.026*bristle + .11*smoke)*(1.-stroke*.88);
    vec3 col = mix(shade,pearl,clamp(light,0.,1.)) + metal*(.26*rim+.055*mist*(1.-stroke));
    float mask = smoothstep(.30,.43,r)*(1.-smoothstep(.86,.99,r));
    gl_FragColor = vec4(col, min(.96,dye+light)*mask);
  `),a=[[-13,8,-24,7.6],[14,7,-21,6.7],[-11,6,-12,5.5],[12,8,-10,6.4],[-10,5.9,3,5.1],[10,5.7,4,5.2],[-14,7.6,16,7.1],[14,7.5,17,7.1],[-14,8,32,7.5],[12,6,34,5.8]],i=$i(s,new ga(.29,1,96),t,a.length),o=new Nt;a.forEach(([r,n,l,d],c)=>{o.position.set(r,n,l),o.rotation.y=Math.atan2(-r,l>26?-10:14),o.scale.setScalar(d),o.updateMatrix(),i.setMatrixAt(c,o.matrix)})}const _r=`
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
`;function Ah(s,e){const t=qi(e,"",`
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
  `,_r);t.blending=Fa,$i(s,new N(1,1,6,100),t,8);const a=qi(e,"varying float vGlow, vHue;",`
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
  `,_r);a.blending=Fa,$i(s,new N,a,640)}function _h(){const s=Math.PI*1.24,e=new _t;e.absarc(0,0,1,0,s,!1),e.absarc(0,0,.79,s,0,!0),e.closePath();const t=[new Ht(e,{depth:.06,bevelSize:.018,bevelThickness:.018,bevelSegments:1,curveSegments:24}).translate(0,0,-.03),new Ie(.786,.038,6,40,s).toNonIndexed(),new Ie(1,.029,6,40,s).toNonIndexed(),new ce(.085,.085,.27,10).rotateX(Math.PI/2).toNonIndexed(),new ne(1.71,.05,.06).translate(.135,0,0).toNonIndexed()];for(let o=0;o<=16;o++){const r=o%4===0?.4:.19;t.push(new ne(r,.033,.132).translate(.96-r/2,0,0).rotateZ(o*s/16).toNonIndexed())}const a=new Qe(1).scale(.21,1.18,.24).translate(0,-.25,0);t.push(a);for(const o of t){const r=new Float32Array(o.getAttribute("position").count);o===a&&r.fill(1),o.setAttribute("glass",new fa(r,1))}const i=Zt(t);return t.forEach(o=>o.dispose()),i}function Ih(s,e){const t=qi(e,`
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
  `,"attribute float glass;");t.transparent=!1,t.depthWrite=!0,t.side=Pe;const a=$i(s,_h(),t,36);a.instanceMatrix.setUsage(Bi);const i=new Nt;return o=>{for(let r=0;r<a.count;r++){const n=Math.floor(r/9),l=r*2.39996,d=r%2?1:-1,c=10.1+4.3*Math.sin(l)+.62*Math.sin(o*.31+r);i.position.set(d*(13+5.4*Math.cos(l+.08*o)),c,-26+n*17+5*Math.sin(r*5)),i.rotation.set(l+.15*o,1.7*r+.21*o,r-.19*o),i.scale.setScalar(.68+.42*Math.cos(4*r)),i.updateMatrix(),a.setMatrixAt(r,i.matrix)}a.instanceMatrix.needsUpdate=!0}}function zh(){const s=new O,e={uTime:{value:0},uWarmth:{value:.9}};let t=null,a;function i(){for(const o of s.children)o instanceof we&&(o.dispose(),o.geometry.dispose(),o.material.dispose());s.clear(),a=void 0,t=null}return{root:s,setMode(o){t!==o&&(i(),t=o,t==="calligraphic_ink_rings"&&Ph(s,e),t==="chrono_sand_vortex"&&(Ah(s,e),a=Ih(s,e),a(e.uTime.value)))},setWarmth(o){e.uWarmth.value=te.clamp(o,0,1)},update(o,r,n){!t||n||(e.uTime.value=o,a?.(o))},dispose:i}}function ia(s=14191){let e=s>>>0;return()=>(e=1664525*e+1013904223>>>0)/4294967296}function Rh(){const s=new O;let e="none";const t=new O,a={value:0},i={value:.9},o=zh();let r=null,n=null;function l(){o.setMode(null),s.remove(o.root),r&&(s.remove(r.root),r.dispose(),r=null);const k=new Set;t.traverse(S=>{(S instanceof Q||S instanceof _e)&&(k.add(S.geometry),Array.isArray(S.material)?S.material.forEach(_=>k.add(_)):k.add(S.material)),S instanceof we&&S.dispose()}),k.forEach(S=>S.dispose()),s.remove(t),t.clear(),t.rotation.set(0,0,0),t.scale.setScalar(1),t.position.set(0,0,0),n=null}function d(k,S,_,B=""){const $="uniform float uTime, uWarmth; varying vec2 vUv; "+k;return new oe({uniforms:{uTime:a,uWarmth:i},transparent:!0,depthWrite:!1,side:it,forceSinglePass:!0,blending:Fa,vertexShader:`${$} ${B} void main(){ vUv = uv; ${S} }`,fragmentShader:`${$} void main(){ ${_} }`})}function c(k,S,_){const B=new we(k,S,_);return B.frustumCulled=!1,t.add(B),B}function h(k,S){const _=new Nt;n=B=>{for(let $=0;$<k.count;$++)S(_,$,B),_.updateMatrix(),k.setMatrixAt($,_.matrix);k.instanceMatrix.needsUpdate=!0}}function m(k){const S=ia(k?9041:17389),_=k?1800:820,B=[],$=[];for(let R=0;R<_;R++){const Z=S()*Math.PI*2,K=2+Math.sqrt(S())*(k?26:22);B.push(Math.cos(Z)*K,k?S()*18:.45+S()*7.2,Math.sin(Z)*K),k?$.push(.65+S()*1.15,S()):$.push(S()*Math.PI*2,.45+S()*1.35,S())}const A=new Fe;A.setAttribute("position",new ze(B,3)),A.setAttribute("aSeed",new ze($,k?2:3));const H=k?d("varying float vAlpha; varying float vHue;",`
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
    `,"attribute vec2 aSeed;"):d("varying float vPulse; varying float vHue;",`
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
    `,"attribute vec3 aSeed;"),q=new _e(A,H);q.frustumCulled=!1,t.add(q);const L=k?.35:.25;n=(R,Z)=>t.position.set(Z.x*L,0,Z.z*L)}function u(){const k=ia(31419),S=48,_=new D(11823404),B=new Qe(.62,0).scale(.62,2.25,.62),$=new Kt({color:1446946,roughness:.18,metalness:.92,emissive:new D(12876598),emissiveIntensity:1.15}),A=Array.from({length:S},()=>({radius:6.2+k()*19,angle0:k()*Math.PI*2,speed:(.045+k()*.095)*(k()<.5?1:-1),yBase:1.8+k()*9.5,yAmp:.35+k()*.95,spinX:(k()-.5)*.55,spinY:(k()-.5)*.72,scale:.55+k()*1.35,phase:k()*Math.PI*2}));h(c(B,$,S),(H,q,L)=>{q===0&&($.emissive.setHex(3833016).lerp(_,i.value),$.emissiveIntensity=.42+.35*i.value);const R=A[q],Z=R.angle0+L*R.speed;H.position.set(Math.cos(Z)*R.radius,R.yBase+Math.sin(L*.55+R.phase)*R.yAmp,Math.sin(Z)*R.radius),H.rotation.set(R.phase+L*R.spinX,Z+L*R.spinY,Math.sin(L*.3+R.phase)*.25),H.scale.setScalar(R.scale)})}function p(){const k=d("varying float vWave;",`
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
    `),S=[[0,12.8,-26,.08],[-16,14.2,-16,.72],[16,13.6,-14,-.68]];for(const[_,B,$,A]of S){const H=new N(58,11,72,12),q=new Q(H,k);q.position.set(_,B,$),q.rotation.y=A,q.frustumCulled=!1,t.add(q)}n=_=>{t.rotation.y=Math.sin(_*.045)*.14}}function f(){const k=d("",`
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
    `),S=[],_=[[19.5,.12,.42,.25,11.5],[24,.14,-.58,.48,12.5],[14.8,.09,.82,-.35,10.2]];for(const[B,$,A,H,q]of _){const L=new Q(new Ie(B,$,10,160),k);L.position.set(0,q,-10),L.rotation.set(A,0,H),L.frustumCulled=!1,t.add(L),S.push(L)}n=B=>{S[0].rotation.y=B*.14,S[1].rotation.y=-B*.11,S[1].rotation.x=-.58+Math.sin(B*.22)*.12,S[2].rotation.y=B*.19,S[2].rotation.z=-.35+Math.cos(B*.18)*.16}}function g(){const k=ia(44119),S=88,_=new D(16760424),B=new ce(.18,.13,.46,8,1,!1),$=new Fo({color:16762486,transparent:!0,opacity:.86,blending:Fa,depthWrite:!1}),A=Array.from({length:S},()=>({x:(k()-.5)*44,y0:k()*16,z:(k()-.5)*44-6,speed:.35+k()*.65,swayAmp:.4+k()*.9,phase:k()*Math.PI*2,scale:.65+k()*1.15}));h(c(B,$,S),(H,q,L)=>{q===0&&$.color.setHex(8967423).lerp(_,i.value);const R=A[q],Z=.6+(R.y0+L*R.speed)%16.5;H.position.set(R.x+Math.sin(L*.52+R.phase)*R.swayAmp,Z,R.z+Math.cos(L*.41+R.phase)*R.swayAmp),H.rotation.set(Math.sin(L*.7+R.phase)*.08,L*.25+R.phase,Math.cos(L*.6+R.phase)*.08),H.scale.setScalar(R.scale*(.9+.12*Math.sin(L*2.1+R.phase)))})}function v(){const k=ia(14179),S=36,_=new N(1.75,1.18),B=new Float32Array(S);for(let H=0;H<S;H++)B[H]=k();_.setAttribute("aSeed",new Pi(B,1));const $=d("varying float vSeed;",`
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
    `,"attribute float aSeed;"),A=Array.from({length:S},(H,q)=>({a0:q/S*Math.PI*2+k()*.35,radius:9.5+k()*14.5,y0:k()*11.5,speedA:(k()<.5?1:-1)*(.045+k()*.055),speedY:.16+k()*.24,phase:k()*Math.PI*2,scale:.72+k()*.78}));h(c(_,$,S),(H,q,L)=>{const R=A[q],Z=R.a0+L*R.speedA,K=1.6+(R.y0+L*R.speedY)%12.2;H.position.set(Math.cos(Z)*R.radius,K,Math.sin(Z)*R.radius-6),H.rotation.set(Math.sin(L*.38+R.phase)*.12,-Z+Math.PI*.5+Math.sin(L*.25+R.phase)*.28,Math.cos(L*.31+R.phase)*.09),H.scale.setScalar(R.scale)})}function b(){const k=`
      float seed = instanceMatrix[3].z;
      float beat = seed + uTime * (1.34 + 0.19 * sin(seed));
      float squeeze = 0.5 + 0.5 * sin(beat);
      vec3 drift = vec3(0.52*sin(seed + uTime*0.21), 0.42*cos(seed + uTime*0.35) + 0.12*squeeze,
                        0.53*cos(seed + uTime*0.17));
    `,S=`
      float warm = smoothstep(0.28, 0.9, uWarmth);
      vec3 pearl = mix(vec3(0.24,1.42,1.82), vec3(1.72,0.87,0.35), warm);
      vec3 silk = mix(vec3(0.12,0.45,1.22), vec3(1.1,0.26,0.83), warm);
    `,_=d("varying float facing, pulse;",k+`
      vec3 p = position;
      float hem = 1.0 - smoothstep(0.0,0.48,uv.y);
      float scallop = cos(75.39822 * uv.x);
      p.xz *= 1.0 - (0.08 + 0.16*hem)*squeeze + 0.037*scallop*hem;
      p.y += 0.13*squeeze*uv.y + hem*0.064*scallop;
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p + drift,1.0);
      facing = dot(normalMatrix * normal, view.xyz / max(length(view.xyz),0.001));
      pulse = 0.5 + 0.5*sin(beat - uv.y*4.0);
      gl_Position = projectionMatrix * view;
    `,S+`
      float rim = pow(max(0.0,1.0-abs(facing)),2.4);
      float rib = vUv.x*75.39822 + sin(vUv.y*11.0 + pulse)*0.63;
      float vein = exp(-7.0*abs(sin(rib*0.5))) * (1.0-smoothstep(0.55,0.96,vUv.y));
      float light = 0.075 + rim*0.59 + vein*(0.14+0.38*pulse) + 0.62*exp(-vUv.y*39.0);
      vec3 hue = mix(silk,pearl,0.5+0.5*cos(vUv.y*6.2 + rim*3.0 - pulse));
      gl_FragColor = vec4(hue + rim*0.32, min(light,1.0));
    `),B=d("varying float wave;",k+`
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
    `,S+`
      float tip = exp(-vUv.y*52.0), thread = 1.0-smoothstep(0.03,0.5,abs(vUv.x-0.5));
      gl_FragColor = vec4(mix(silk,pearl,wave)+tip, thread*(0.22+0.22*wave+0.55*tip));
    `),$=[[.81,0],[.93,.06],[1,.2],[.98,.34],[.9,.51],[.76,.66],[.54,.77],[.28,.84],[0,.86]],A=[[-13.9,10.5,29,1.65],[11.3,6.5,27.7,1.03],[-10,8.4,22,1.68],[12.9,11,21.4,1.59],[-14,7.3,11.7,.95],[9.4,10.8,11.9,1.67],[-14.4,4.2,4.7,.83],[14,4.8,5.9,1.1],[-9.5,9.6,-.8,1.26],[10.2,4.9,-.7,1.08],[-11.3,10.5,-9.1,1.6],[9.3,7.3,-11.6,1.59],[-12.2,6.1,-18.3,1.35],[15.3,10.9,-17.8,1.3],[-9.5,9.4,-24.6,1.88],[14,6,-27.9,1.23],[-9,5.1,-34.8,1.12],[10.3,6.8,-33,1.72]],H=c(new Ze($.map(([R,Z])=>new De(R,Z)),72),_,A.length),q=c(new N(1,1,1,32),B,A.length*12),L=new be;A.forEach(([R,Z,K,j],ee)=>{L.makeScale(j,j,j).setPosition(R,Z,K),H.setMatrixAt(ee,L);for(let de=0;de<12;de++)q.setMatrixAt(ee*12+de,L)})}function x(){t.position.set(0,14.5,-28),t.rotation.x=.29;const k=d("",`
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
    `,`
      float r = length(vUv-0.5)*2.0;
      gl_FragColor = vec4(0.002,0.001,0.008,1.0-smoothstep(0.36,1.0,r));
    `);k.blending=xo;const S=new Q(new $t(12.4,128),k);S.renderOrder=-1,t.add(S);const _=d("varying float layer;",`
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
    `);c(new N(1,1,144,24),_,2);const B=d("varying float hue;",`
      float r = max(position.x, 0.001), a = position.y + uTime*2.6/r;
      hue = position.z;
      vec4 view = modelViewMatrix * vec4(r*cos(a),r*sin(a),0.5+1.1*sin(3.0*a+hue*12.0),1.0);
      gl_Position = projectionMatrix * view;
      gl_PointSize = clamp((95.0+144.0*hue)/max(1.0,-view.z),2.0,9.0);
    `,`
      vec2 q = gl_PointCoord-0.5;
      vec3 prism = 1.0+0.66*cos(hue*6.28+vec3(0.0,2.1,4.2));
      gl_FragColor = vec4(prism*1.6,exp(-dot(q,q)*32.0));
    `),$=ia(1537),A=new Fe;A.setFromPoints(Array.from({length:420},()=>new J(4.8+6*$()**2,$()*6.283,$()))),t.add(new _e(A,B)),n=H=>t.scale.setScalar(1+.024*Math.sin(H*.55))}function w(){const k=[];function S(q){const L=q.getAttribute("uv");for(let R=0;R<L.count;R++)L.setY(R,L.getY(R)+2);k.push(q.toNonIndexed())}S(new Ie(.23,.024,6,32)),S(new Ie(.76,.028,6,48).rotateX(Math.PI/2).translate(0,-.83,0)),S(new Ie(.6,.014,6,48).rotateX(Math.PI/2).translate(0,-.7,0));const _=[[0,0],[.132,.14],[.132,.9],[.079,.977],[0,1]];for(let q=0;q<6;q++){const L=q*Math.PI/3,R=.76*Math.sin(L),Z=.76*Math.cos(L),K=.24+q*.085,j=1.16+q*.21;q%2===0&&S(new ce(.011,.011,.97,5).rotateX(-.9).rotateY(L).translate(R/2,-.53,Z/2)),S(new ce(.012,.012,K,5).translate(R,-.83-K/2,Z));const ee=new Ze(_.map(([de,Le])=>new De(de,Le*j)),6).translate(R,-.83-K-j,Z).toNonIndexed();ee.computeVertexNormals(),k.push(ee)}const B=d("varying float incidence, phase;",`
      vec4 view = modelViewMatrix * instanceMatrix * vec4(position,1.0);
      vec3 n = normalize(normalMatrix * mat3(instanceMatrix) * normal);
      incidence = abs(dot(n,normalize(view.xyz)));
      phase = 0.52 * dot(instanceMatrix[3].xz,vec2(0.6,0.8)) + position.y*3.1 - uTime*1.35;
      gl_Position = projectionMatrix * view;
    `,`
      float warm = smoothstep(0.28,0.9,uWarmth);
      float wave = phase + 0.42*sin(phase*2.0 + uTime*0.52);
      float focus = pow(0.5+0.5*cos(wave),9.0);
      vec3 gold = mix(vec3(0.58,0.86,1.25),vec3(1.48,0.84,0.27),warm);
      if (vUv.y > 1.5) {
        float brush = 0.76 + 0.08*cos(94.25*vUv.y) + 0.64*pow(incidence,8.0);
        gl_FragColor = vec4(gold*brush,0.38 + 0.24*focus);
      } else {
        float edge = exp(-24.0*abs(fract(vUv.x*6.0+0.5)-0.5));
        float rim = pow(max(1.0-incidence,0.0),3.0);
        vec3 film = 0.55+0.45*cos((incidence+0.09*sin(wave))*vec3(13.0,16.0,19.0));
        vec3 prism = mix(vec3(0.08,0.91,1.32),gold,0.5+0.5*sin(wave*0.62+incidence*4.0));
        gl_FragColor = vec4(prism*(0.46+film)+0.34*edge,0.13+0.32*rim+0.36*edge+0.46*focus);
      }
    `),$=Zt(k),A=ia(1914);k.forEach(q=>q.dispose());const H=Array.from({length:36},(q,L)=>({a:(L+.5*A())*Math.PI/18,radius:10+6*(L%3)+6*A(),y:9.7+4.7*A(),scale:.78+.42*A()}));h(c($,B,H.length),(q,L,R)=>{const{a:Z,radius:K,y:j,scale:ee}=H[L],de=R*.58-Z*3;q.position.set(K*Math.cos(Z),j+.18*Math.sin(de),K*Math.sin(Z)),q.rotation.set(.09*Math.sin(de),Z+.28*Math.cos(de*.65),.12*Math.cos(de)),q.scale.setScalar(ee)})}function y(){const k=[[72,48],[20,64],[16,48],[48,12]].map(([A,H],q)=>new N(1,1,A,H).translate(0,0,q)),S=Zt(k);k.forEach(A=>A.dispose());const _=d("varying vec3 vView; varying float part, beat;",`
      part = position.z;
      beat = 0.71*uTime + float(gl_InstanceID)*2.4;
      float u = uv.x, side = 2.0*uv.y-1.0, s = abs(side);
      vec3 p;
      if (part < 0.5) {
        float a = uv.y*6.2831853;
        float girth = sqrt(max(0.0,1.0-pow(2.0*abs(u-0.5),2.0))) * (0.32+4.4*(1.0-u)*(1.0-u));
        p = vec3(girth*cos(a)*1.24, girth*sin(a), 10.0-19.0*u);
      } else if (part < 1.5) {
        float chord = 8.6*pow(1.0-s,0.68);
        p = vec3(10.4*side, 0.5*sin(3.14159*u)*(1.0-s), 6.4-10.2*s*s-u*chord);
        p.y += 3.2*s*s*sin(beat-3.1*s-u*0.68*(1.0-s));
      } else if (part < 2.5) {
        float chord = (1.0-s)*(1.7+8.8*s);
        p = vec3(5.2*side, 0.68*s*s, -7.6-4.1*s*s-u*chord);
      } else {
        p = vec3(side*(4.4+1.8*u), 0.55*side+u*sin(beat-7.0*u), -9.0-15.0*u);
      }
      float spine = (10.0-p.z)/19.0;
      p.y += 0.54*cos(5.2*spine) + min(1.0,spine*spine)*1.65*sin(beat-5.8*spine);
      p.x -= 0.011*p.z*p.z;
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p,1.0);
      vView = view.xyz;
      gl_Position = projectionMatrix * view;
    `,`
      float warm = smoothstep(0.28,0.9,uWarmth);
      vec3 deep = mix(vec3(0.11,0.16,0.92),vec3(0.92,0.19,1.18),warm);
      vec3 sea = mix(vec3(0.06,0.83,1.59),vec3(0.08,1.08,0.92),warm);
      vec3 star = mix(vec3(0.58,1.56,1.84),vec3(1.86,1.24,0.59),warm);
      float u = vUv.x, s = abs(2.0*vUv.y-1.0);
      float pulse = 0.5+0.5*cos(beat-8.0*u-3.0*s);
      vec3 n = normalize(cross(dFdx(vView),dFdy(vView)));
      float fresnel = pow(max(0.0,1.0-abs(dot(normalize(vView),n))),2.4);
      if (part > 2.5) {
        float d = s-0.56-0.13*sin(9.0*u-beat);
        float mist = exp(-24.0*d*d) + 0.45*exp(-16.0*s*s);
        vec2 cell = vec2(u*46.0-uTime*2.7,vUv.y*23.0);
        float seed = fract(sin(dot(floor(cell),vec2(12.98,78.23)))*4375.5);
        float dust = step(0.78,seed)*exp(-23.0*pow(length(fract(cell)-0.5),2.0));
        float fade = smoothstep(0.0,0.13,u)*(1.0-smoothstep(0.12,1.0,u));
        gl_FragColor = vec4(mix(deep,sea,pulse)*0.22+star*(dust+0.3*exp(-70.0*abs(d))),mist*fade);
      } else {
        bool body = part < 0.5;
        float arc = body ? cos(6.2831853*vUv.y) : s;
        float rib = body ? u*17.0-0.65*arc*arc : (u+0.18*sin(s*3.14))*9.0;
        float line = abs(fract(rib+0.5)-0.5);
        float thread = exp(-line*20.0);
        float knots = exp(-15.0*abs(sin(arc*12.56+sin(floor(rib+0.5)*7.0))));
        float border = body ? 0.0 : exp(-48.0*min(u,1.0-u));
        float rim = fresnel + 0.64*border;
        vec3 hue = mix(deep,sea,0.43+0.43*sin(5.4*u+arc*2.1+beat*0.48));
        vec3 light = hue*(0.14+0.09*pulse) + mix(sea,star,0.32*warm*pulse)*rim*0.52;
        light += star*(thread*(0.15+0.37*pulse+1.42*knots)+0.29*rim*rim);
        // A paired beacon just above the throat. Fade the fins inside the rib cage.
        float eye = length(vec2((u-0.132)*2.8,abs(vUv.y-0.75)-0.21));
        if (body) light += star*(exp(-eye*58.0)+1.4*exp(-eye*eye*18000.0));
        float opacity = body ? 0.81 : (part < 1.5 ? smoothstep(0.09,0.34,s) : 0.96);
        gl_FragColor = vec4(light,opacity);
      }
    `),B=[[39,44,20.5,1.12],[34,40,26,.86],[45,39,27.5,1.03],[39,35,21,.92],[40,44,24,1.08]],$=new J;h(c(S,_,B.length),(A,H,q)=>{const[L,R,Z,K]=B[H],j=-1.73+H*2*Math.PI/B.length+q*.034,ee=2*j+H;A.position.set(L*Math.cos(j),Z+1.4*Math.sin(ee),R*Math.sin(j)),$.set(-L*Math.sin(j),2.8*Math.cos(ee),R*Math.cos(j)).add(A.position),A.lookAt($),A.scale.setScalar(K)})}function M(){const k=[[.04,.26],[.38,.58],[.73,.74],[1,.76],[.96,.53],[1.01,.39],[.92,.28],[.94,.16],[.79,.09],[.55,.02],[.78,-.09],[.82,-.24],[.73,-.32],[.69,-.46],[.64,-.98],[.43,-.49],[.29,-.52],[.16,-.4],[.04,-.27]],S=[],_=[],B=[];function $(R,Z,K,j,ee){const de=S.length/3;S.push(R,Z,0),_.push(K,j),ee&&B.push(de-ee-1,de-ee,de,de,de-1,de-ee-1)}for(const R of[-1,1]){const Z=[0,.35,.72,1,1.36];k.forEach(([K,j],ee)=>Z.forEach((de,Le)=>$(R*K*de,j*de,ee,de,ee&&Le?Z.length:0))),[[0,-.45],[.036,-.09],[.058,.12],[.032,.24],[0,.28]].forEach(([K,j],ee)=>{$(0,j,-1,0,0),$(R*K,j,-1,1,ee?2:0)}),[[0,.2],[.06,.39],[.18,.51]].forEach(([K,j],ee)=>{$(R*K,j,-1,0,0),$(R*(K+.013),j,-1,1,ee?2:0)})}const A=new Fe;A.setIndex(B),A.setAttribute("position",new ze(S,3)),A.setAttribute("uv",new ze(_,2));const H=d("varying vec3 vView; varying float phase, fade;",`
      phase = float(gl_InstanceID)*2.39996;
      float beat = phase + uTime*(10.2+3.1*sin(3.2*phase)) - 0.48*abs(position.x);
      float flap = 0.34 + 0.79*sin(beat) + 0.16*sin(2.0*beat+0.6);
      vec3 p = vec3(position.x*cos(flap),position.y,abs(position.x)*sin(flap));
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p,1.0);
      vView = view.xyz;
      // Fade the entire animal before even the dust band can touch the near plane.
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
    `),q=ia(3172),L=Array.from({length:72},(R,Z)=>({a:Z*2.39996,radius:5.65+21.2*q(),speed:(q()<.5?-1:1)*(.55+.84*q()),y:2.3+8*q()**1.6,phase:q()*6.283,size:.34+.43*q()}));h(c(A,H,L.length),(R,Z,K)=>{const j=L[Z],ee=j.phase+K*.67,de=j.a+(K*j.speed+.48*Math.sin(ee))/j.radius,Le=j.radius+1.15*Math.cos(ee);R.position.set(Math.sin(de)*Le,j.y+.53*Math.sin(1.6*ee)+.17*Math.sin(3.8*ee),Math.cos(de)*Le),R.rotation.set(-.49+.36*Math.cos(ee),de+.53*Math.sin(ee),-j.speed*.78,"YXZ"),R.scale.setScalar(j.size)})}function C(){const k=`
      vec3 base = instanceMatrix[3].xyz;
      float seed = dot(base.xz,vec2(1.7,2.4));
      float clock = (0.53+0.12*cos(seed))*uTime;
      float height = instanceMatrix[1].y + 0.19*sin(clock+seed);
      float a = seed + sign(base.x)*((8.4+1.6*sin(seed))*h-clock);
      vec2 radial = vec2(cos(a),sin(a));
      float waist = sin(3.14159*h);
      vec2 axis = (0.26+0.82*waist)*radial;
      vec3 p = base + vec3(axis.x,h*height,axis.y);
    `,S=`
      float warm = smoothstep(0.28,0.9,uWarmth);
      vec3 water = mix(vec3(0.06,0.29,1.08),vec3(0.06,0.89,0.92),warm);
      vec3 pearl = mix(vec3(0.65,1.23,1.86),vec3(1.77,0.94,0.31),warm);
    `,_=d("varying float flow; varying vec3 vView;",`
      float h = uv.y, x = uv.x*2.0-1.0;
    `+k+`
      flow = h*23.0-clock*4.3+seed;
      float width = 0.11+0.35*waist+0.29*exp(-h*24.0)+0.05*sin(flow);
      float curl = 2.8*h+0.43*sin(flow*0.49)+0.48*x;
      p.xz += x*width*vec2(cos(a+curl),sin(a+curl));
      vec4 view = modelViewMatrix * vec4(p,1.0);
      vView = view.xyz;
      gl_Position = projectionMatrix * view;
    `,S+`
      float x = 2.0*vUv.x-1.0;
      vec3 n = normalize(cross(dFdx(vView),dFdy(vView)));
      float rim = pow(max(0.0,1.0-abs(dot(normalize(vView),n))),3.0);
      float wave = flow+0.8*x*x+0.28*sin(flow*2.0+x);
      float pulse = pow(0.5+0.5*cos(wave),8.0);
      float ripple = sin(5.0*wave+4.0*x);
      float meniscus = exp(-17.0*abs(abs(x)-0.9-0.045*ripple));
      float streak = exp(-15.0*abs(x-0.38*sin(wave*0.64)-0.07*ripple));
      vec3 light = water*(0.21+0.41*rim+0.14*ripple+0.33*pulse);
      light += pearl*(0.13+0.68*meniscus+0.45*streak+0.32*rim)*(0.58+1.14*pulse);
      gl_FragColor = vec4(light,0.86);
    `),B=12,$=B+1,A=d("varying vec3 vNormal, vView; varying float flash;",`
      float id = float(gl_InstanceID % ${$});
      bool crown = id == 0.0;
      float h = crown ? 1.0 : fract(id/${B}.0+uTime*0.074+instanceMatrix[3].x);
    `+k+`
      float orbit = id*2.4+clock+h*4.0;
      float size = crown ? 0.38+0.05*sin(orbit) : (0.045+0.066*fract(id*0.62))*smoothstep(0.0,0.16,waist);
      if (!crown) p.xz += (0.43+0.33*waist)*vec2(sin(orbit),cos(orbit));
      float stretch = crown ? 1.0+0.08*cos(orbit) : 1.38;
      p += position*size*vec3(1.0,stretch,1.0);
      vNormal = normalMatrix * vec3(normal.x,normal.y/stretch,normal.z);
      flash = 0.5+0.5*cos(orbit*2.0+seed);
      vec4 view = modelViewMatrix * vec4(p,1.0);
      vView = view.xyz;
      gl_Position = projectionMatrix * view;
    `,S+`
      vec3 n = normalize(vNormal);
      vec3 ray = reflect(normalize(vView),n);
      float rim = pow(max(0.0,1.0-abs(dot(n,normalize(vView)))),2.0);
      float horizon = exp(-7.0*abs(ray.y+0.17*sin(5.0*ray.x+flash)));
      float glint = pow(max(0.0,dot(ray,normalize(vec3(-0.4,0.7,0.5)))),16.0);
      vec3 light = mix(water,pearl,0.5+0.5*ray.y)*(0.28+0.32*flash);
      gl_FragColor = vec4(light+pearl*(1.3*rim+horizon)+2.4*glint,0.96);
    `);A.side=Pe;const H=[[9,6.8],[8.2,15],[10.7,22.6],[15.2,9.3],[17.6,18.1],[23.6,6.7]],q=c(new N(1,1,6,96),_,H.length*4),L=c(new Ne(1,20,12),A,q.count*$),R=new be,Z=ia(6541);for(let K=0;K<q.count;K++){const j=Math.floor(K/H.length),[ee,de]=H[K%H.length],Le=de>22?13.29:6.5+6.7*Z();R.makeScale(1,Le,1).setPosition(j%2?-ee:ee,.05,j<2?de:-de),q.setMatrixAt(K,R);for(let aa=0;aa<$;aa++)L.setMatrixAt(K*$+aa,R)}}function T(){const k=[0,.26,.51,.74,.91,.96,1],S=new N(1,1,32,k.length-1),_=S.getAttribute("uv"),B=S.getAttribute("position");for(let q=0;q<B.count;q++){const L=_.getX(q)*2*Math.PI,R=k[Math.round(_.getY(q)*(k.length-1))],Z=Math.cos(L),K=R*Math.sin(L)*(.56+.22*Z),j=R*(.78*Z-.13*Math.max(0,Z)**24+.035*Math.sin(3*L)),ee=.53*K*K+.21*j*j+.18*K*j+.05*R*R*Math.cos(5*L);B.setXYZ(q,K,j,ee-.95*Math.max(0,R-.96)),_.setY(q,R)}const $=d("varying vec3 vView; varying vec2 petal; varying float phase, fade;",`
      vec4 view = modelViewMatrix * instanceMatrix * vec4(position,1.0);
      vView = view.xyz;
      petal = position.xy;
      phase = float(gl_InstanceID)*2.39996;
      float y = instanceMatrix[3].y;
      fade = smoothstep(0.9,2.4,y)*(1.0-smoothstep(14.0,18.0,y));
      fade *= smoothstep(2.4,4.2,length((modelViewMatrix * instanceMatrix[3]).xyz));
      gl_Position = projectionMatrix * view;
    `,`
      float warm = smoothstep(0.28,0.9,uWarmth), r = vUv.y;
      vec3 n = normalize(cross(dFdx(vView),dFdy(vView)));
      vec3 eye = normalize(vView), ray = reflect(eye,n);
      float incidence = abs(dot(eye,n));
      float rib = atan(petal.x,petal.y+0.83)*6.0+0.32*petal.y;
      float vein = exp(-24.0*abs(fract(rib+0.5)-0.5))*smoothstep(0.0,0.45,0.72-petal.y);
      float thickness = 1.0+0.07*sin(phase+petal.y*5.0)+0.04*cos(6.283*floor(rib+0.5)*0.37);
      vec3 film = 0.5+0.5*cos(vec3(16.0,19.5,23.0)*thickness*sqrt(0.55+0.45*incidence*incidence));
      float tint = 0.5+0.5*sin(phase+2.6*incidence+petal.y*1.6);
      vec3 rose = mix(vec3(0.74,0.06,1.04),vec3(1.37,0.035,0.16),smoothstep(0.0,0.55,tint));
      rose = mix(rose,vec3(1.48,0.61,0.045),smoothstep(0.78,1.0,tint));
      vec3 ice = mix(vec3(0.05,0.28,1.35),vec3(0.71,1.12,1.36),tint);
      vec3 glass = mix(ice,rose,warm)*(0.68+0.54*film);
      vec3 rim = mix(vec3(0.11,0.31,1.68),vec3(0.06,1.48,0.93),film.g);
      glass = mix(glass,rim,0.8*smoothstep(0.66,0.95,r)*(1.0-0.6*incidence));
      vec3 lead = mix(vec3(0.87,1.18,1.5),vec3(1.64,0.91,0.23),warm);
      float bevel = smoothstep(0.95-fwidth(r)*0.5,0.98,r);
      float flash = pow(max(0.0,dot(ray,normalize(vec3(-0.45,0.74,0.51)))),48.0);
      vec3 light = mix(glass,lead*(0.63+0.57*film.r),bevel)+0.28*lead*vein+2.6*flash;
      gl_FragColor = vec4(light,fade*(0.53+0.18*warm+0.27*bevel));
    `);$.blending=xo;const A=ia(15491),H=Array.from({length:96},(q,L)=>({x:(L%2?-1:1)*(10.6+11*A()),z:(L%4<2?-1:1)*(10.6+21*A()),height:17.1*A(),lift:.24+.29*A(),phase:6.283*A(),radius:1.2+1.55*A(),spin:(A()<.5?-1:1)*(.16+.17*A()),size:.56+.92*A()}));h(c(S,$,H.length),(q,L,R)=>{const Z=H[L],K=Z.phase+Z.spin*R,j=.9+(Z.height+R*Z.lift)%17.1;q.position.set(Z.x+Z.radius*Math.cos(K),j,Z.z+Z.radius*Math.sin(K)),q.rotation.set(.78*Math.sin(K*1.4)+Z.phase,K*1.17,K+.44*Math.sin(j)),q.scale.setScalar(Z.size)})}function z(){const k=[[-15,-22,21],[15,-22,19],[-29,-15,23],[29,-15,20],[-15,17,18],[15,17,22],[15,34,24]],S=`
      float id = float(gl_InstanceID);
      float lengthM = 21.0*instanceMatrix[1].y;
      float phase = uTime*sqrt(9.81/lengthM)+id*3.141593;
      const float amplitude = 0.255;
      float angle = amplitude*sin(phase);
      float yaw = 0.018*uTime;
      mat2 plane = mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
      mat2 tilt = mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
    `,_=[[0,-1.47],[.24,-1.12],[.79,-.36],[.86,0],[.79,.36],[.24,1.12],[0,1.47]],B=new Ze(_.map(([j,ee])=>new De(j,ee)),16).toNonIndexed();B.computeVertexNormals();const $=[B];function A(j,ee=2){const de=j.getAttribute("uv");for(let Le=0;Le<de.count;Le++)de.setY(Le,de.getY(Le)+ee);$.push(j.toNonIndexed())}A(new ce(.94,.94,.3,64,1,!0),4);for(const j of[-1,1])A(new Ie(.94,.044,8,64).rotateX(Math.PI/2).translate(0,j*.15,0)),A(new Ie(.62,.029,8,48).rotateX(Math.PI/2).translate(0,j*.68,0)),A(new ce(.25-.15*j,.25+.15*j,.54,24).translate(0,j*1.23,0)),A(new Ie(1.13,.021,6,64).rotateX(Math.PI/2+j*.36));const H=d("varying vec3 vView, vNormal;",S+`
      vec3 p = position-vec3(0.0,21.0,0.0), n = normal;
      p.xy = tilt*p.xy; n.xy = tilt*n.xy;
      p.xz = plane*p.xz; n.xz = plane*n.xz;
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p,1.0);
      vView = view.xyz;
      vNormal = normalMatrix * mat3(instanceMatrix) * n;
      gl_Position = projectionMatrix * view;
    `,`
      float warm = smoothstep(0.28,0.9,uWarmth);
      vec3 n = normalize(vNormal), eye = normalize(vView), ray = reflect(eye,n);
      float edge = pow(max(0.0,1.0-abs(dot(eye,n))),2.0);
      float sky = 0.5+0.5*ray.y;
      float line = exp(-12.0*abs(ray.y+0.14*ray.x));
      float sun = pow(max(0.0,dot(ray,normalize(vec3(-0.35,0.61,0.71)))),24.0);
      vec3 brass = mix(vec3(0.68,0.82,1.0),vec3(1.0,0.59,0.19),warm);
      vec3 crystal = mix(vec3(0.12,0.83,1.36),vec3(1.54,0.87,0.34),warm);
      vec3 light = brass*(0.16+0.84*sky*sky+line+0.45*edge);
      if (vUv.y < 1.5) {
        float facet = 0.5+0.5*cos(31.0*ray.y+4.0*ray.x);
        float heart = exp(-4.2*abs(vUv.y-0.5));
        light = crystal*(0.14+0.39*facet+0.56*edge+0.78*heart)+vec3(0.63*heart*heart);
      } else if (vUv.y > 3.5) {
        float h = vUv.y-4.0;
        float major = step(0.92,cos(vUv.x*75.398));
        float tick = smoothstep(0.45,0.98,cos(vUv.x*301.593))*step(h,0.43+0.43*major);
        light = light*0.48+brass*tick*1.5;
      }
      gl_FragColor = vec4(light+2.4*sun,1.0);
    `);H.transparent=!1,H.depthWrite=!0,H.side=Pe,H.blending=un;const q=c(Zt($),H,k.length);$.forEach(j=>j.dispose());const L=d("varying float strength;",S+`
      float x = 2.0*uv.x-1.0;
      mat4 frame = modelViewMatrix * instanceMatrix;
      vec4 view;
      if (position.z > 0.5) {
        float a = amplitude*x, radius = 22.56+0.36*(uv.y-0.5);
        vec3 p = vec3(sin(a)*radius,-cos(a)*radius,0.0);
        p.xz = plane*p.xz;
        view = frame * vec4(p,1.0);
        float wake = exp(-3.4*abs(x-sin(phase-0.26)));
        strength = (0.32+0.78*wake)*(1.0-smoothstep(0.91,1.0,abs(x)));
      } else {
        // Face the filament toward the active camera, including the water pass.
        vec3 axis = vec3(tilt*vec2(0.0,-1.0),0.0);
        axis.xz = plane*axis.xz;
        vec3 down = mat3(frame)*axis;
        view = frame[3]+vec4(down*19.55*(1.0-uv.y),0.0);
        vec3 across = cross(down,frame[3].xyz);
        view.xyz += across/max(length(across),0.001)*x*max(0.012,-view.z*0.00094);
        strength = (0.71+0.21*cos(uv.y*26.0-phase*3.0))*(1.0-smoothstep(0.63,1.0,uv.y));
        vUv.y = -1.0;
      }
      gl_Position = projectionMatrix * view;
    `,`
      vec3 hue = mix(vec3(0.44,0.87,1.36),vec3(1.56,0.85,0.25),smoothstep(0.28,0.9,uWarmth));
      float d = abs(vUv.y-0.5);
      float line = vUv.y < 0.0 ? 1.0 : exp(-24.0*d)+0.21*exp(-7.0*d);
      gl_FragColor = vec4(hue,strength*line);
    `),R=[new N(1,1,1,48),new N(1,1,80,1).translate(0,0,1)],Z=c(Zt(R),L,k.length);R.forEach(j=>j.dispose());const K=new be;k.forEach(([j,ee,de],Le)=>{K.makeRotationY(Math.atan2(j,ee)).scale(new J().setScalar(de/21)),K.setPosition(j,de+8+Le%3*.8,ee),q.setMatrixAt(Le,K),Z.setMatrixAt(Le,K)})}return{root:s,setMode(k){e!==k&&(l(),e=k,k!=="none"&&(s.add(t),k==="inverted_rain"?m(!0):k==="starlight_spores"?m(!1):k==="eclipse_shards"?u():k==="aurora_ribbons"?p():k==="celestial_rings"?f():k==="ember_lanterns"?g():k==="memory_frames"?v():k==="biolum_jellyfish"?b():k==="portal_vortex"?x():k==="crystal_chimes"?w():k==="nebula_whales"?y():k==="prism_butterflies"?M():k==="gravity_fountains"?C():k==="stained_rose_petals"?T():k==="foucault_pendulums"?z():k==="droplet_fleet"||k==="spice_sand_ribbons"?Eh(k,{g:t,uTime:a,uWarmth:i,glow:d,instances:c,animate:h,setUpdater:S=>{n=S}}):k==="calligraphic_ink_rings"||k==="chrono_sand_vortex"?(s.remove(t),o.setWarmth(i.value),o.setMode(k),s.add(o.root)):(k==="robed_vigil_choir"||k==="robed_drifting_echoes")&&(s.remove(t),r=yh(k),r.setWarmth(i.value),s.add(r.root))))},getMode:()=>e,setWarmth(k){i.value=te.clamp(k,0,1),o.setWarmth(i.value),r?.setWarmth(i.value)},update(k,S,_){if(e!=="none"){if(e==="calligraphic_ink_rings"||e==="chrono_sand_vortex"){o.update(k,S,_);return}if(r){r.update(k,S,_);return}_||(a.value=k),n?.(a.value,S)}},dispose(){e="none",o.dispose(),l()}}}const Fh=`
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

// 14 (13 · Solar Risograph): Japanese 3-plate soy-ink Risograph art-book print with living misregistration & halftone grain.
vec3 risograph(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float farMask = smoothstep(3.5, 28.0, s.viewDist);
  // Gentle breathing mechanical print-drum misregistration between the 3 translucent ink plates
  vec2 drift = curl(s.field * 0.24 + vec2(uTime * 0.045, -uTime * 0.032));
  vec2 offCoral = px * (vec2(4.2, -2.6) + drift * 2.6 + vec2(3.0 * farMask, -2.0 * periphery)) * strength;
  vec2 offGold = px * (vec2(-3.0, 3.2) - drift * 2.1) * strength;

  float yIndigo = luma(src);
  float yCoral = luma(scene(vUv + offCoral));
  float yGold = luma(scene(vUv + offGold));

  float toneI = pow(clamp(yIndigo / (0.32 + yIndigo), 0.0, 1.0), 1.15);
  float toneC = yCoral / (0.30 + yCoral);
  float toneG = yGold / (0.38 + yGold);

  // Crisp rotated Risograph dot halftone screen + uncoated cotton art-paper tooth
  vec2 screenPx = gl_FragCoord.xy * 0.54;
  mat2 rot30 = mat2(0.866, -0.5, 0.5, 0.866);
  vec2 dotCell = fract(rot30 * screenPx) - 0.5;
  float dotVal = 1.0 - smoothstep(0.14, 0.46, length(dotCell));
  float grain = vnoise(vUv * uResolution * 0.42 + s.field * 1.1) * 0.65 +
                vnoise(vUv * uResolution * 0.16) * 0.35;

  // Uncoated warm ivory / cold ice-cotton paper stock
  vec3 paper = mix(vec3(0.97, 0.89, 0.74), vec3(0.79, 0.87, 0.94), cold) * (0.90 + 0.18 * grain);
  // Three rich soy-ink overprint colors: deep velvet navy, fluorescent coral-pink, luminous harvest gold
  vec3 indigoInk = mix(vec3(0.025, 0.048, 0.215), vec3(0.018, 0.045, 0.175), cold);
  vec3 coralInk = mix(vec3(1.12, 0.19, 0.34), vec3(0.18, 0.64, 1.08), cold);
  vec3 goldInk = mix(vec3(1.18, 0.76, 0.12), vec3(0.46, 0.98, 0.88), cold);

  // Deep velvet indigo ink plate for architectural shadows & halftone gradients
  float indigoCov = clamp((1.0 - smoothstep(0.05, 0.58, toneI)) * (0.84 + 0.24 * dotVal) + s.rim * s.solid * 0.52, 0.0, 0.98);
  // Vivid fluorescent coral midtone & misregistered halo plate
  float coralBand = smoothstep(0.08, 0.46, toneC) * (1.0 - 0.35 * smoothstep(0.68, 0.98, toneC));
  float coralCov = clamp((coralBand * (0.76 + 0.30 * dotVal) + smoothstep(0.14, 0.68, s.rim) * 0.58) * (0.90 + 0.16 * grain), 0.0, 0.96);
  // Harvest gold / cryo-mint ink plate illuminating lanterns, mirrors & sunlit edges
  float goldCov = clamp(smoothstep(0.32, 0.88, toneG) * 0.92 + smoothstep(0.18, 0.95, luma(halo)) * 0.48, 0.0, 1.0);

  // Subtractive-feeling gallery overprint stack: paper -> gold -> fluorescent coral -> midnight indigo
  vec3 col = mix(paper, paper * mix(vec3(1.0), goldInk * 1.06, 0.78) + goldInk * 0.08, goldCov * 0.80);
  col = mix(col, col * mix(vec3(1.0), coralInk, 0.92) + coralInk * 0.22, coralCov * 0.84);
  col = mix(col, indigoInk * (0.76 + 0.32 * grain), indigoCov * 0.93);

  // Punchy fluorescent ink glow on lanterns, koi, candle & mirror highlights
  float bright = smoothstep(0.48, 1.45, max(yIndigo, yGold));
  col += mix(goldInk, coralInk, 0.36) * (bright * 0.62 + smoothstep(0.16, 0.95, luma(halo)) * 0.30);
  // Rich velvet midnight indigo eclipse void
  float eclipseMask = (1.0 - s.solid) * (1.0 - smoothstep(0.008, 0.038, yIndigo));
  return mix(col, indigoInk * 0.26, eclipseMask * 0.90);
}

// 15 (14 · Liquid Mercury Opal): Molten obsidian-quicksilver mirror world with rippling chrome reflections & petrol-opal rims.
vec3 liquidMercury(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;
  float farMask = smoothstep(4.0, 32.0, s.viewDist);

  // Smooth 3D surface normal reconstructed from worldPos derivatives (singularity-safe)
  vec3 nCross = cross(dFdx(s.worldPos), dFdy(s.worldPos));
  float nLenSq = dot(nCross, nCross);
  vec3 wn = nLenSq > 1e-10 ? nCross * inversesqrt(nLenSq) : vec3(0.0, 1.0, 0.0);
  vec3 viewDir = normalize(uCameraPos - s.worldPos + vec3(0.0, 1e-4, 0.0));

  // Domain-warped slow molten mercury ripple perturbation across architecture & mirror sea
  vec2 mFlow = curl(s.field * 0.34 + vec2(uTime * 0.055, -uTime * 0.042));
  vec2 mFine = curl(s.field * 1.15 - mFlow * 0.95 + vec2(-uTime * 0.07, uTime * 0.06));
  vec2 warpUv = vUv + px * (mFlow * 2.2 + mFine * 1.4) * (0.45 + 0.85 * isWater + 0.65 * farMask) * strength;
  vec3 warped = scene(warpUv);

  vec3 mercNorm = normalize(wn + vec3(mFlow.x + mFine.x * 0.45, 0.22 * mFine.y, mFlow.y - mFine.x * 0.35) * (0.32 * s.solid + 0.14));
  float ndv = clamp(abs(dot(mercNorm, viewDir)), 0.0, 1.0);
  float fresnel = pow(1.0 - ndv, 2.55);
  vec3 reflDir = reflect(-viewDir, mercNorm);

  // Deep obsidian-mercury environment dome: velvet dark shadows, bright specular chrome band, rich oil-slick petrol opal
  float horizonBand = exp(-pow(reflDir.y * 4.6, 2.0));
  float skyArc = 0.5 + 0.5 * sin(reflDir.x * 4.8 + reflDir.z * 3.4 + uTime * 0.20 + s.vapor * 2.9);
  vec3 chromeSilver = mix(vec3(0.74, 0.85, 0.98), vec3(0.96, 0.88, 0.78), uWarmth * 0.62);
  vec3 petrolOpal = nacre(ndv * 2.15 + skyArc * 0.82 + uTime * 0.08 + cold * 0.34) * vec3(1.12, 0.96, 1.18);

  // Deeper obsidian-to-quicksilver metallic S-curve (prevents glowing foliage blowouts while deepening obsidian pools!)
  float y = luma(warped);
  float highlightClamp = 1.0 - 0.52 * smoothstep(0.55, 1.45, y);
  float chromeCurve = pow(clamp(y / (0.38 + y), 0.0, 1.0), 1.65);
  float mercurySheen = (0.28 + 0.72 * horizonBand) * (0.24 + 0.76 * fresnel) * s.solid * highlightClamp;
  vec3 baseObsidian = mix(warped * vec3(0.32, 0.38, 0.48), chromeSilver * (0.09 + 1.04 * chromeCurve), 0.64 * s.solid + 0.18);

  // Chromatic specular dispersion along grazing chrome curves & silhouette beads
  vec2 rimDisp = px * vec2(-mFlow.y, mFlow.x) * (2.8 + 4.8 * fresnel) * strength;
  vec3 specSplit = vec3(
    scene(warpUv + rimDisp).r,
    warped.g,
    scene(warpUv - rimDisp).b
  );
  float glint = pow(max(0.0, horizonBand * skyArc), 2.6) * s.solid * (0.50 + 0.50 * isWater) * highlightClamp;
  float edgeBead = smoothstep(0.14, 0.76, s.rim) * (0.52 + 0.48 * fresnel) * (0.55 + 0.45 * highlightClamp);

  vec3 col = mix(baseObsidian, specSplit * (0.76 + 0.38 * chromeSilver), 0.30 + 0.32 * smoothstep(0.35, 1.25, y));
  col += mix(chromeSilver * 0.85, petrolOpal, 0.54 + 0.34 * fresnel) * (mercurySheen * 0.44 + glint * 0.60);
  col += mix(petrolOpal, chromeSilver * 1.18, 0.32) * edgeBead * 0.58;
  col += mix(petrolOpal, chromeSilver, 0.42) * smoothstep(0.20, 1.10, luma(halo)) * 0.28;
  return col;
}
`,Dh=`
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

// 16 (15 · Ukiyo-e Woodblock): Hokusai/Hiroshige carved woodblock keylines, bokashi pigment wash & cherrywood grain.
vec3 ukiyoeWoodblock(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;
  float y = luma(src);
  float tone = y / (0.34 + y);

  // Subtle hand-carved cherrywood horizontal woodblock grain & washi fibers
  float woodGrain = vnoise(vec2(vUv.x * 18.0 + s.vapor * 0.4, vUv.y * 165.0 + sin(vUv.x * 9.0) * 1.6));
  float gouge = smoothstep(0.36, 0.68, woodGrain) - 0.5;
  float washi = 0.90 + 0.14 * woodGrain + 0.055 * gouge + 0.06 * vnoise(vUv * uResolution * 0.28);

  // Traditional Edo-period bokashi hand-rubbed mineral pigment bands:
  // Prussian indigo zenith -> warm persimmon/ochre horizon -> celadon-jade sea
  vec3 indigoEdo = mix(vec3(0.06, 0.14, 0.34), vec3(0.03, 0.09, 0.24), cold);
  vec3 celadonSea = mix(vec3(0.18, 0.42, 0.48), vec3(0.14, 0.34, 0.52), cold);
  vec3 ochrePaper = mix(vec3(0.94, 0.84, 0.66), vec3(0.78, 0.86, 0.92), cold);
  vec3 vermilion = mix(vec3(0.94, 0.31, 0.20), vec3(0.28, 0.62, 0.92), cold);

  // Soft posterized woodblock ink tone steps (4 smooth hand-inked plates)
  float stepTone = mix(tone, floor(tone * 4.5 + 0.35) / 4.5, 0.46);
  float elevation = (s.worldPos.y - uCameraPos.y) / max(0.001, s.viewDist);
  float band = (elevation - 0.065) * 4.2;
  float skyHorizon = exp(-band * band) * (1.0 - s.solid);
  vec3 pigment = mix(indigoEdo, celadonSea, smoothstep(0.08, 0.44, stepTone));
  pigment = mix(pigment, mix(ochrePaper, vermilion, 0.36 * (1.0 - cold)), smoothstep(0.38, 0.78, stepTone));
  pigment = mix(pigment, ochrePaper * 1.12, smoothstep(0.74, 0.98, stepTone));
  vec3 sunset = mix(vermilion, ochrePaper, 0.28 + 0.27 * skyHorizon);
  pigment = mix(pigment, sunset, skyHorizon * 0.60);
  pigment += vec3(0.14, 0.045, 0.0) * skyHorizon * skyHorizon * (1.0 - cold);
  pigment *= washi;

  // Stylized Ukiyo-e rhythmic curved wave crests & white foam curls along the reflective sea
  vec2 waveP = s.worldPos.xz * vec2(0.55, 0.85) + vec2(uTime * 0.12, -uTime * 0.08);
  float waveArc = sin(waveP.x * 2.8 + sin(waveP.y * 2.2) * 1.45);
  float crest = smoothstep(0.84, 0.97, waveArc) * isWater * (1.0 - smoothstep(14.0, 42.0, s.viewDist));
  pigment = mix(pigment, ochrePaper * 1.06, crest * 0.58);

  // Crisp carved black sumi woodblock outline tracing 3D architectural edges & luminance ridges
  float lumGrad = abs(luma(scene(vUv + vec2(px.x * 1.6, 0.0))) - luma(scene(vUv - vec2(px.x * 1.6, 0.0)))) +
                  abs(luma(scene(vUv + vec2(0.0, px.y * 1.6))) - luma(scene(vUv - vec2(0.0, px.y * 1.6))));
  float keyline = clamp(smoothstep(0.11, 0.48, s.rim) * s.solid * 0.92 + smoothstep(0.12, 0.42, lumGrad) * 0.52, 0.0, 1.0);
  vec3 sumiLine = vec3(0.032, 0.035, 0.062);

  vec3 col = mix(pigment, src * vec3(0.95, 0.86, 0.72), 0.16 * smoothstep(0.50, 1.45, y));
  col = mix(col, sumiLine, keyline * 0.82);
  col += mix(vermilion, ochrePaper, 0.55) * (smoothstep(0.55, 1.45, y) * 0.38 + smoothstep(0.18, 1.05, luma(halo)) * 0.24);

  return artisanSky(col, src, s, halo);
}

// 17 (16 · Klimt Gold Mosaic): Gustav Klimt & Byzantine hammered gold-leaf tesserae with inlaid lapis, emerald & ruby tiles.
vec3 klimtMosaic(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;
  float archMask = s.solid * (1.0 - 0.35 * isWater) * (1.0 - smoothstep(28.0, 60.0, s.viewDist));

  // World-space Byzantine tesserae mosaic grid (gentle organic hand-laid jitter & tilt per tile)
  vec3 tp = s.worldPos * (isWater > 0.5 ? 2.1 : 3.2);
  vec2 tileUv = tp.xz + tp.y * vec2(0.84, 0.62);
  tileUv += 0.22 * curl(tileUv * 0.28);
  vec2 cell = floor(tileUv);
  vec2 local = fract(tileUv);
  float tileRnd = hash21(cell + 19.4);
  float tileRnd2 = hash21(cell * 1.37 + 71.2);
  float groutDist = min(min(local.x, 1.0 - local.x), min(local.y, 1.0 - local.y));
  float grout = 1.0 - smoothstep(0.04, 0.12, groutDist);

  // Hand-tilted tile specular flash catching camera movement like real Venetian gold-glass smalti
  vec3 viewDir = (uCameraPos - s.worldPos) / max(0.001, s.viewDist);
  float tiltPhase = tileRnd * 6.28318 + dot(viewDir.xz, vec2(4.2, -3.6)) + uTime * (0.28 + 0.35 * tileRnd2);
  float goldShimmer = pow(0.5 + 0.5 * sin(tiltPhase), 3.0);

  // Byzantine palette: hammered 24k gold leaf (cooling to antique silver at low Warmth H%) + jewel inlays
  vec3 goldLeaf = mix(vec3(1.22, 0.88, 0.28), vec3(0.76, 0.86, 1.02), cold);
  vec3 bronzeLeaf = mix(vec3(0.68, 0.42, 0.14), vec3(0.32, 0.48, 0.68), cold);
  vec3 jewel = tileRnd < 0.16
    ? vec3(0.14, 0.32, 0.88) // Lapis lazuli
    : tileRnd < 0.28
      ? vec3(0.14, 0.66, 0.54) // Malachite emerald
      : tileRnd < 0.36
        ? mix(vec3(0.88, 0.22, 0.30), vec3(0.48, 0.36, 0.92), cold) // Garnet / amethyst
        : mix(bronzeLeaf, goldLeaf, 0.42 + 0.58 * tileRnd2);

  // Concentric Klimt ornamental golden spirals softly traced in distant architectural stone
  float spiralAng = atan(local.y - 0.5, local.x == 0.5 ? 1e-5 : local.x - 0.5);
  float spiralR = length(local - 0.5);
  float scroll = exp(-14.0 * abs(fract(spiralR * 3.0 + spiralAng / 6.28318) - 0.5)) * step(0.62, tileRnd2);

  float y = luma(src);
  float tone = y / (0.36 + y);
  vec3 mosaicFill = mix(src * 0.45 + jewel * (0.18 + 0.95 * tone), goldLeaf * (0.35 + 1.15 * tone), 0.35 + 0.42 * goldShimmer);
  mosaicFill += goldLeaf * (scroll * 0.34 + goldShimmer * 0.42 * smoothstep(0.12, 0.9, y));
  // Dark umber-obsidian mortar lines between tesserae (softening cleanly with distance so zero aliasing!)
  float groutFade = (1.0 - smoothstep(14.0, 36.0, s.viewDist)) * archMask;
  // A tilted face and a narrow, oppositely lit bevel catch the turning eye.
  vec2 light = vec2(-0.54, 0.64) + 0.58 * viewDir.xz;
  vec2 tilt = vec2(tileRnd, tileRnd2) - 0.5;
  float bevel = dot(local - 0.5, light) * (1.0 - smoothstep(0.06, 0.23, groutDist));
  mosaicFill *= 1.0 + groutFade * (0.17 * dot(tilt, light) + 0.32 * bevel);
  mosaicFill *= (1.0 - grout * 0.58 * groutFade);

  // Warm gilded sky incense wash & crisp gold-leaf architectural rims
  vec3 skyGild = mix(src, src * mix(vec3(1.12, 0.92, 0.68), vec3(0.76, 0.88, 1.08), cold), 0.55);
  vec3 col = mix(skyGild, mosaicFill, archMask * 0.82);
  col += goldLeaf * (smoothstep(0.14, 0.74, s.rim) * archMask * 0.55 + smoothstep(0.20, 1.1, luma(halo)) * 0.30);

  return artisanSky(col, src, s, halo);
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
`,Lh=`
// 24 (23 · Ottoman Ebru). Pull a comb through floating colours, then turn
// individual whorls with a stylus. Trace the displacements in reverse.
vec3 ebruMarbling(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float nearStone = s.solid * (1.0 - smoothstep(1.0, 5.0, s.viewDist));
  float t = uTime * 0.13;
  vec3 p = mix(ray * 10.5, s.worldPos, s.solid);
  vec2 q = (p.xy + p.z * vec2(0.39, -0.74)) * 0.37;
  q += 0.35 * curl(q * 0.64 + vec2(0.14, -0.09) * t);
  q += 0.16 * sin(q.yx * 1.84 + vec2(t, -0.68 * t));

  // Give each turn its own centre and handedness. The angle and its slope
  // both reach zero before the stylus touches a neighbouring pool.
  vec2 pool = q * 0.58;
  vec2 cell = floor(pool);
  float seed = hash21(cell + 7.8);
  vec2 tip = fract(pool) - 0.5 - 0.16 * (vec2(seed, hash21(cell)) - 0.5);
  float turn = 1.0 - smoothstep(0.0, 0.17, dot(tip, tip));
  float angle = (seed < 0.5 ? -1.0 : 1.0) * (3.3 + 0.85 * sin(t + 12.0 * seed)) * turn;
  float ca = cos(angle), sa = sin(angle);
  q += (mat2(ca, sa, -sa, ca) * tip - tip) / 0.58;

  // Return the comb slightly off register to draw long, tapered feathers.
  float pull = 1.0 - 0.34 * nearStone;
  q.x += 0.29 * pull * sin(3.35 * q.y + 0.55 * sin(q.y * 1.8 + t));
  float tooth = 5.6 * q.x + 0.37 * sin(2.4 * q.x - t);
  q.y += pull * (0.46 * sin(tooth) + 0.11 * sin(2.0 * tooth + 0.48 * t));
  float bath = vnoise(q * 1.24 + 0.11 * t);
  float phase = 0.88 * q.y + 0.26 * q.x + 0.89 * bath + 0.09 * sin(q.x * 4.1 + t);

  // Measure the pixel before wrapping. The comb compresses a complete
  // sequence into hairlines at the tips, where the colours optically mix.
  float span = fwidth(phase);
  float aa = clamp(0.56 * span, 0.005, 0.14);
  float band = fract(phase);
  vec3 cobalt = mix(vec3(0.013, 0.067, 0.34), vec3(0.017, 0.041, 0.19), cold);
  vec3 peacock = mix(vec3(0.012, 0.53, 0.50), vec3(0.042, 0.39, 0.54), cold);
  vec3 ochre = mix(vec3(1.20, 0.49, 0.036), vec3(0.56, 0.74, 0.96), cold);
  vec3 madder = mix(vec3(0.66, 0.024, 0.055), vec3(0.24, 0.18, 0.43), cold);
  vec3 rag = mix(vec3(1.27, 1.05, 0.72), vec3(0.97, 1.12, 1.26), cold);
  float seam = 0.54 + 0.11 * (bath - 0.5);
  vec3 dye = mix(cobalt, peacock, smoothstep(0.17 - aa, 0.17 + aa, band));
  dye = mix(dye, rag, smoothstep(seam - aa, seam + aa, band));
  dye = mix(dye, ochre, smoothstep(seam + 0.061 - aa, seam + 0.061 + aa, band));
  dye = mix(dye, madder, smoothstep(0.71 - aa, 0.71 + aa, band));
  dye = mix(dye, cobalt, smoothstep(0.85 - aa, 0.85 + aa, band));
  float tracer = thread(phase - 0.09, 0.022) + thread(phase - 0.81, 0.012);
  dye = mix(dye, rag, 0.84 * tracer);
  dye *= 1.0 - 0.62 * thread(phase - seam + 0.036, 0.018);
  vec3 wash = mix(cobalt, peacock, bath) * 0.68 + 0.12 * (ochre + madder) + 0.08 * rag;
  dye = mix(dye, wash, smoothstep(0.10, 0.50, span));

  // Crossed cotton fibres sit on the sheet above the moving ink.
  vec2 paper = vUv * uResolution;
  float pulp = vnoise(paper * 0.32);
  float fibre = vnoise(vec2(paper.x * 0.12, paper.y * 0.78 + pulp));
  float nap = vnoise(vec2(paper.y - paper.x, paper.x + paper.y) * vec2(0.11, 0.51));
  float y = max(0.0, luma(src));
  float light = y / (0.31 + y);
  float rim = s.solid * smoothstep(0.05, 0.73, s.rim);
  vec3 relief = mix(cobalt * 0.16, rag, light * light) + 0.28 * src;
  vec3 col = mix(dye * (0.055 + 1.56 * light), relief, s.solid * (0.48 + 0.31 * nearStone));
  // The steamed mirror is translucent and leaves the sky depth behind it.
  // Keep the cool highlights in the glass and on the swimming fish.
  float frost = smoothstep(0.32, 0.74, src.b) * smoothstep(-0.04, 0.19, src.b - src.r);
  col = mix(col, src * 0.84 + rag * 0.12, 0.79 * frost);
  col *= 0.79 + 0.13 * pulp + 0.17 * fibre + 0.12 * nap;
  col += rag * (rim * (0.052 + 0.25 * light) + 0.73 * smoothstep(0.68, 2.4, y));
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}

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

// 26 (25 · Redon Nocturnal Pastel Velour). Rub the broad side of the
// stick along the light, then catch the raised nap with its broken tip.
vec3 redonPastelVelour(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.02, 0.07, abs(s.worldPos.y)));
  vec3 p = mix(ray * 9.0, s.front, s.solid);
  vec2 ground = p.xy + p.z * vec2(0.42, -0.63);
  float cloud = fbm(ground * 0.83 + curl(ground * 0.41) * 0.54);

  // Two overlapping passes of dry pigment. The paper stays still as the
  // picture moves across it. Loose grains lodge between the longer fibres.
  vec2 paper = vUv * uResolution;
  float tooth = hash21(floor(paper)) - 0.5;
  float flock = vnoise(paper * vec2(0.37, 0.64)) - 0.5;
  vec2 rub = mat2(0.8, -0.6, 0.6, 0.8) * paper;
  rub.y += 15.0 * sin(rub.x * 0.013 + rub.y * 0.009) + 6.0 * vnoise(rub * 0.023);
  float stroke = vnoise(rub * vec2(0.034, 0.31)) - 0.5;
  float scuff = vnoise((rub + vec2(0.0, 0.48 * rub.x)) * vec2(0.064, 0.18)) - 0.5;
  float powder = 0.48 * tooth + 0.41 * flock + 0.29 * stroke + 0.25 * scuff;

  // A soft stump follows the light contours. Flatten its drag on the sea.
  vec2 dx = vec2(3.0, 0.0);
  vec2 grad = vec2(relief(dx) - relief(-dx), relief(dx.yx) - relief(-dx.yx));
  vec2 tangent = vec2(-grad.y, grad.x) + 0.065 * vec2(1.0, 0.62 + stroke);
  tangent *= inversesqrt(0.0004 + dot(tangent, tangent));
  vec2 drag = mix(tangent, vec2(1.28, 0.0), water) * px * (3.4 + 2.4 * scuff);
  vec3 dust = 0.32 * (scene(vUv + drag) + scene(vUv - drag))
            + 0.18 * (scene(vUv + 2.3 * drag) + scene(vUv - 2.3 * drag));
  vec3 rubbed = mix(src, dust, 0.38 + 0.21 * stroke);
  float y = max(0.0, luma(rubbed));
  float light = y / (0.30 + y);
  float spill = max(0.0, luma(halo) - 0.43 * y);
  float haze = spill / (0.43 + spill);
  float pressure = smoothstep(0.055, 0.91, light + 0.13 * powder + 0.14 * (cloud - 0.5));

  vec3 blue = mix(vec3(0.045, 0.32, 0.83), vec3(0.055, 0.105, 0.41), cold);
  vec3 lilac = mix(vec3(0.51, 0.24, 0.79), vec3(0.39, 0.42, 0.86), cold);
  vec3 rose = mix(vec3(0.89, 0.19, 0.32), vec3(0.55, 0.48, 0.78), cold);
  vec3 peach = mix(vec3(1.34, 0.53, 0.25), vec3(0.62, 0.79, 1.12), cold);
  vec3 chalk = mix(vec3(1.52, 1.27, 0.63), vec3(1.13, 1.23, 1.47), cold);
  float heat = (rubbed.r - rubbed.b) / (0.18 + y);
  float stain = cloud + 0.095 * heat + 0.12 * scuff;
  vec3 pigment = mix(blue, lilac, smoothstep(0.27, 0.55, stain));
  pigment = mix(pigment, rose, smoothstep(0.50, 0.77, stain));
  pigment = mix(pigment, peach, smoothstep(0.39, 0.86, light + 0.24 * heat + 0.14 * stroke));
  pigment = mix(pigment, chalk, smoothstep(0.61, 0.89, light));

  vec3 col = vec3(0.0042, 0.0032, 0.0068) * (1.0 + powder);
  col += pigment * pressure * (0.20 + 0.96 * light) * (1.0 + powder);
  col += mix(lilac, peach, cloud) * (0.23 * haze + 0.08 * water * light);
  col += rubbed * (0.10 + 0.13 * light);
  float rim = smoothstep(0.055, 0.78, s.rim);
  col += mix(lilac, chalk, light) * rim * (0.1 + 0.28 * light) * (1.0 + 1.2 * powder);
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}

// 27 (26 · Grand-Feu Cloisonné). Bend the wires before filling the wells.
// The fused glass pools against the metal and bulges toward the light.
vec3 cloisonneEnamel(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec3 p = mix(ray * 12.0, s.worldPos, s.solid);
  vec2 q = (p.xy + p.z * vec2(-0.56, 0.77)) * vec2(0.72, 1.12);
  q += 0.65 * sin(q.yx * 0.92 + vec2(0.8, 2.3));
  q += 0.21 * sin(q.yx * 2.12 + 0.58 * sin(q * 1.6));
  vec2 dx = dFdx(q), dy = dFdy(q);
  float span = length(fwidth(q));
  float resolved = 1.0 - smoothstep(0.065, 0.24, span);

  // Two closest pins on a staggered bed. Carry their separation through
  // the fold so the wire footprint never collapses at the bisector.
  vec2 base = floor(q);
  vec2 first = vec2(0.0), second = vec2(0.0);
  float d1 = 9.0, d2 = 9.0, seed = 0.0;
  for (int j = -1; j <= 1; ++j) {
    for (int i = -1; i <= 1; ++i) {
      vec2 id = base + vec2(i, j);
      vec2 pin = id + 0.5 + 0.41 * (vec2(hash21(id), hash21(id + 5.7)) - 0.5);
      pin.x += 0.23 * (2.0 * mod(id.y, 2.0) - 1.0);
      vec2 offset = q - pin;
      float d = dot(offset, offset);
      if (d < d1) {
        second = first; d2 = d1;
        first = offset; d1 = d; seed = hash21(id + 17.1);
      } else if (d < d2) {
        second = offset; d2 = d;
      }
    }
  }
  vec2 normal = first - second;
  float edge = 0.5 * (d2 - d1) / max(length(normal), 0.001);
  float pixels = 0.5 * (d2 - d1) / max(0.0001, length(vec2(dot(normal, dx), dot(normal, dy))));
  float wire = 1.0 - smoothstep(0.12, 1.15, pixels);
  float rim = smoothstep(0.32, 0.92, s.rim);
  float y = max(0.0, luma(src));
  float light = y / (0.30 + y);

  vec3 lapis = mix(vec3(0.012, 0.042, 0.47), vec3(0.012, 0.064, 0.39), cold);
  vec3 peacock = mix(vec3(0.009, 0.58, 0.64), vec3(0.027, 0.38, 0.64), cold);
  vec3 jade = mix(vec3(0.01, 0.46, 0.21), vec3(0.053, 0.57, 0.55), cold);
  vec3 ruby = mix(vec3(0.62, 0.008, 0.09), vec3(0.13, 0.16, 0.53), cold);
  vec3 amber = mix(vec3(1.16, 0.19, 0.014), vec3(0.38, 0.69, 0.94), cold);
  vec3 gold = mix(vec3(1.38, 0.66, 0.092), vec3(0.80, 1.04, 1.27), cold);
  vec3 jewel = mix(lapis, peacock, smoothstep(0.14, 0.35, seed));
  jewel = mix(jewel, jade, smoothstep(0.42, 0.55, seed));
  jewel = mix(jewel, lapis, smoothstep(0.56, 0.68, seed));
  jewel = mix(jewel, ruby, smoothstep(0.67, 0.81, seed));
  jewel = mix(jewel, amber, smoothstep(0.83, 0.99, seed));

  // A dark meniscus, a bank of transmitted colour and a narrow reflection
  // of the kiln mouth on the opposite shoulder of the curved glaze.
  vec2 lamp = vec2(-0.46, 0.89);
  float tilt = dot(first, lamp);
  float bank = smoothstep(-0.04, 0.18, edge) * (0.86 - 0.85 * tilt);
  float arc = tilt - 0.31 + 0.72 * d1 + 0.075 * ray.y;
  float width = 0.018 + 0.42 * span;
  float glaze = exp(-abs(arc) / width) * (0.018 / width);
  glaze *= smoothstep(0.0, 0.14, edge) * (1.0 - smoothstep(0.05, 0.24, d1));
  vec3 glass = jewel * (0.22 + bank) + 0.16 * jewel * jewel;
  float mirror = smoothstep(0.24, 0.68, src.b) * smoothstep(0.0, 0.20, src.b - src.r);
  float inlay = resolved * (1.0 - 0.86 * mirror);
  vec3 col = mix(mix(lapis, peacock, light), glass, inlay) * (0.042 + light * light * 1.45);
  col += src * (0.20 + 0.39 * mirror + 0.21 * light);
  col += vec3(0.73, 0.86, 1.0) * glaze * inlay * (0.052 + 0.57 * light) * (0.54 + seed);
  float glint = sin(dot(ray, vec3(12.0, -7.0, 5.0)) + 0.18 * uTime);
  float flash = smoothstep(0.77, 1.0, glint);
  float metal = max(wire * inlay, rim);
  vec3 reflection = gold * (0.25 + 0.91 * light + 0.18 * glint);
  reflection += mix(gold, vec3(1.0), 0.48) * flash * (0.48 + light);
  col = mix(col, reflection, metal);
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}
`,Oh=`
// Keep the eclipse disk interior strictly dark while leaving dark night skies open for vault optics.
vec3 scifiEclipse(vec3 col, vec3 src, Surface s, vec3 halo, vec3 ray) {
  col *= coronaCoverage(ray, s.solid);
  if (uBiomeMood != 0.0) return col;
  float disk = (1.0 - smoothstep(0.099, 0.102, length(ray - eclipseAxis))) * (1.0 - s.solid);
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool) + vec3(0.08, 0.01, -0.04);
  vec3 dark = min(src, vec3(0.008, 0.004, 0.010)) - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  return mix(col, dark, disk);
}

// Anti-aliased periodic trace using an explicit pixel footprint (avoids polar atan branch seams).
float arcTrace(float phase, float span, float width) {
  float d = abs(fract(phase + 0.5) - 0.5);
  return (1.0 - smoothstep(0.0, width + max(0.006, span), d)) * (1.0 - smoothstep(0.15, 0.46, span));
}

// 28 · Unfolded Dimension Sky-Vault. Concentric logarithmic celestial circuits projected onto sky & water.
vec3 sophonSkyCircuit(vec3 src, Surface s, vec3 halo) {
  const float TAU = 6.2831853;
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.015, 0.06, abs(s.worldPos.y)));
  float nearArch = s.solid * (1.0 - water) * (1.0 - smoothstep(2.0, 12.5, s.viewDist));

  // Mirror the viewing ray across sea level with live wave perturbation so the water reflects the vault.
  vec3 wv = waterWaves(s.worldPos.xz, uTime * 0.34);
  vec3 reflRay = vec3(ray.x, -ray.y, ray.z) + vec3(wv.x - 0.5, 0.0, wv.y - 0.5) * 0.06;
  vec3 skyRay = normalize(mix(ray, reflRay, water));
  vec3 tx = normalize(cross(vec3(0.0, 1.0, 0.0), eclipseAxis));
  vec3 ty = cross(eclipseAxis, tx);
  float facing = dot(skyRay, eclipseAxis);
  vec2 plane = vec2(dot(skyRay, tx), dot(skyRay, ty)) / (1.0 + max(-0.55, facing));

  float r = length(plane);
  float logR = log(max(r, 0.018));
  float ang = atan(plane.y, abs(plane.x) < 1e-5 ? 1e-5 : plane.x);
  float dPlane = length(fwidth(plane));
  float dAng = dPlane / max(r, 0.025);
  float dLogR = dPlane / max(r, 0.025);

  // Two counter-rotating unfolded orbital shells plus logarithmic bus traces.
  float a1 = ang + uTime * 0.032;
  float a2 = ang - uTime * 0.054;
  float ringPhase = logR * 2.55;
  float ringId = floor(ringPhase);
  float sec12 = floor(mod(a1, TAU) * (12.0 / TAU));
  float sec24 = floor(mod(a2, TAU) * (24.0 / TAU));
  float cellA = hash21(vec2(ringId + 19.0, sec12 + 3.1));
  float cellB = hash21(vec2(ringId * 1.7 - 4.0, sec24 + 11.4));

  float majorRing = arcTrace(ringPhase, dLogR * 2.55, 0.022) * (0.45 + 0.55 * step(0.24, cellA));
  float vernierRing = arcTrace(logR * 7.65 + 0.5, dLogR * 7.65, 0.016) * step(0.42, cellB);
  float spokePhase = a1 * (24.0 / TAU);
  float radialBus = arcTrace(spokePhase, dAng * (24.0 / TAU), 0.018) * step(0.36, cellA);
  float spiralPhase = a2 * (12.0 / TAU) + logR * 1.85;
  float spiralSpan = (12.0 / TAU) * dAng + 1.85 * dLogR;
  float spiralBus = arcTrace(spiralPhase, spiralSpan, 0.019) * step(0.34, cellB);

  // Crisp stepped circuit-trace ribs inside alternating orbital bands.
  float ca = cos(0.7854 + uTime * 0.032), sa = sin(0.7854 + uTime * 0.032);
  vec2 rotP = mat2(ca, -sa, sa, ca) * plane;
  float etch = arcTrace(rotP.x * 11.0 + ringId * 0.37, length(fwidth(rotP)) * 11.0, 0.015) * step(0.66, cellA);

  // Pulsing geometric junction nodes at orbital ring and radial bus intersections.
  float dr = abs(fract(ringPhase + 0.5) - 0.5);
  float da = abs(fract(spokePhase + 0.5) - 0.5);
  float nodeDist = dr + da * 0.55;
  float nodeMask = (1.0 - smoothstep(0.03, 0.095 + dLogR * 1.8, nodeDist)) * step(0.48, cellA);
  float pulse = 0.45 + 0.55 * sin(logR * 4.8 - uTime * 1.65 + sec12 * 0.72);
  float nodeGlow = nodeMask * (0.65 + 1.15 * pulse);

  // Horizon veil and inner corona clearance so traces frame the eclipse without cluttering near stone.
  float elev = smoothstep(0.008, 0.14, skyRay.y);
  float innerClear = smoothstep(0.058, 0.088, r);
  float vaultVis = (1.0 - s.solid) * elev + water * (0.58 + 0.32 * (1.0 - abs(ray.y))) * smoothstep(-0.02, 0.12, skyRay.y);
  vaultVis *= innerClear;

  vec3 gold = mix(vec3(1.52, 1.08, 0.48), vec3(0.86, 0.98, 1.22), cold);
  vec3 cyan = mix(vec3(0.24, 0.94, 1.24), vec3(0.14, 0.82, 1.44), cold);
  vec3 ivory = mix(vec3(1.62, 1.46, 1.18), vec3(1.24, 1.44, 1.62), cold);
  vec3 vaultTint = mix(vec3(0.028, 0.042, 0.082), vec3(0.016, 0.048, 0.105), cold);

  float shimmer = 0.78 + 0.22 * sin(ringPhase * 6.283 + uTime * 0.9 + cellB * 6.0);
  vec3 traces = gold * (majorRing * 1.05 + etch * 0.36) * shimmer
              + cyan * (radialBus * 0.78 + spiralBus * 0.84 + vernierRing * 0.44)
              + mix(cyan, ivory, pulse) * nodeGlow * 1.35;
  float haloField = (0.045 + 0.075 * sin(logR * 5.0 - uTime * 0.55) * 0.5) * smoothstep(0.14, 0.55, r);

  // Preserve crisp close-up stone & shrine readability with only subtle rim bounce from the sky-vault.
  vec3 graded = mix(src * mix(vec3(0.92, 0.95, 1.04), vec3(0.82, 0.94, 1.10), cold), src, nearArch * 0.82);
  vec3 col = graded + (vaultTint * 0.55 + mix(gold, cyan, 0.5) * haloField + traces) * vaultVis;
  float rimBounce = s.solid * (1.0 - water) * smoothstep(0.08, 0.78, s.rim);
  col += mix(gold, cyan, 0.45 + 0.35 * sin(s.worldPos.y * 0.8 - uTime * 0.7)) * rimBounce * (0.20 + 0.16 * (1.0 - nearArch));
  col += mix(gold, cyan, 0.5) * smoothstep(0.28, 1.6, luma(halo)) * 0.18 * (1.0 - nearArch * 0.7);
  return scifiEclipse(col, src, s, halo, ray);
}

// 29 · Desert Heat-Shimmer & Amber Dust Mirage. Rising mirage convection & sweeping luminous sand ribbons.
vec3 duneSpiceMirage(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.015, 0.06, abs(s.worldPos.y)));
  float diskSafe = uBiomeMood == 0.0 ? smoothstep(0.106, 0.148, length(ray - eclipseAxis)) : 1.0;

  // Upward-drifting thermal convection columns refracting the horizon and mid-distance monoliths.
  vec2 conv = vec2(vUv.x * 16.0 + ray.x * 3.4, vUv.y * 8.5 - uTime * 1.18);
  vec2 heatFlow = curl(conv) * 0.66 + vec2(sin(conv.y * 3.2 + conv.x * 1.6), 0.72 + 0.28 * cos(conv.x * 3.1 - uTime * 2.0)) * 0.34;
  float horizonBand = 0.26 + 0.74 * exp(-abs(ray.y - 0.025) * 6.4);
  float distWeight = smoothstep(2.4, 17.5, s.viewDist) * (1.0 - 0.35 * water);
  vec2 heatOff = px * heatFlow * vec2(2.8, 4.8) * horizonBand * distWeight * diskSafe * strength;
  vec3 refr = vec3(
    scene(vUv + heatOff * 1.18).r,
    scene(vUv + heatOff * 0.84).g,
    scene(vUv + heatOff * 0.50).b
  );

  // Monumental sunlit-sandstone warm grade at 90% Warmth -> frozen silver-blue salt-mirage at 28% Warmth.
  float y = max(0.0, luma(refr));
  float tone = y / (0.33 + y);
  vec3 umber = mix(vec3(0.075, 0.032, 0.014), vec3(0.018, 0.044, 0.092), cold);
  vec3 sandstone = mix(vec3(1.16, 0.66, 0.28), vec3(0.56, 0.78, 1.04), cold);
  vec3 molten = mix(vec3(1.56, 1.10, 0.52), vec3(1.12, 1.32, 1.54), cold);
  vec3 hazeCol = mix(vec3(0.98, 0.52, 0.17), vec3(0.38, 0.70, 0.98), cold);

  vec3 graded = mix(umber, sandstone, smoothstep(0.04, 0.56, tone));
  graded = mix(graded, molten, smoothstep(0.46, 0.94, tone));
  vec3 col = mix(refr * mix(vec3(1.12, 0.88, 0.62), vec3(0.76, 0.92, 1.12), cold), graded * (0.24 + 1.05 * y), 0.56);

  // Sweeping translucent luminous amber-gold dust ribbons catching forward-scattered light.
  vec3 wp = mix(ray * 15.5, s.worldPos, s.solid);
  vec2 wind = vec2(wp.x * 0.15 - uTime * 0.36, wp.y * 0.36 - wp.z * 0.085 + sin(wp.x * 0.11 - uTime * 0.24) * 0.82);
  float cloud = fbm(wind + 0.56 * curl(wind * 0.72 + vec2(uTime * 0.16, -uTime * 0.06)));
  float strata = fbm(wind * vec2(1.9, 3.1) - vec2(uTime * 0.48, 0.0) + cloud * 1.4);
  float ribbonWave = 0.5 + 0.5 * sin(wind.y * 4.4 + cloud * 6.2 - uTime * 0.65);
  float ribbon = pow(smoothstep(0.34, 0.92, ribbonWave), 2.2) * smoothstep(0.28, 0.78, strata);
  float veilMask = (0.34 + 0.66 * horizonBand) * (0.25 + 0.75 * smoothstep(2.0, 22.0, s.viewDist));

  // Forward-scattered sun-glint + sparkling suspended dust/salt grains (anti-aliased via fwidth).
  float sunScatter = 0.42 + 0.88 * pow(max(0.0, dot(ray, eclipseAxis)), 3.0);
  vec2 gritCoord = wind * 9.5 + vec2(-uTime * 1.4, cloud * 3.0);
  float gritNoise = vnoise(gritCoord) * vnoise(gritCoord * 2.13 + 7.4);
  float glintFade = 1.0 - smoothstep(0.18, 0.62, length(fwidth(gritCoord)));
  float sparkle = smoothstep(0.56, 0.86, gritNoise) * glintFade * ribbon * (0.55 + 0.9 * sunScatter);

  // Horizon atmospheric heat veil + specular ribbon bloom + crisp backlit architectural rims.
  float mirageHaze = exp(-abs(ray.y - 0.015) * 9.5) * smoothstep(5.0, 34.0, s.viewDist) * (0.36 + 0.24 * cloud);
  col = mix(col, hazeCol * (0.42 + 0.65 * tone) + col * 0.45, mirageHaze * 0.68);
  col += mix(hazeCol, molten, 0.52) * ribbon * veilMask * (0.32 + 0.46 * sunScatter);
  col += molten * sparkle * 1.15;
  float rim = s.solid * smoothstep(0.06, 0.74, s.rim);
  col += molten * (rim * (0.24 + 0.34 * tone) + smoothstep(0.24, 1.5, luma(halo)) * 0.22);
  // Soft filmic shoulder rolloff so bright sunlit desert skies & ringed giants stay velvety bronze-amber.
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.84)) * 0.68);
  return scifiEclipse(col, src, s, halo, ray);
}

// 30 · Dual-Vector 2D Collapse Foil. Lush 3D foreground folding into crisp graphic 2D copperplate planes.
vec3 dimensionalFoilFold(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec2 centered = (vUv - 0.5) * vec2(1.36, 1.0);
  float rad = length(centered);

  // Sweeping diagonal fold crease dividing intact 3D foreground from flattened 2D planar space.
  float diag = dot(vUv - 0.5, vec2(0.76, -0.65));
  float waveFront = 0.06 * sin(vUv.y * 5.2 + uTime * 0.38) + 0.04 * cos(vUv.x * 4.1 - uTime * 0.26);
  float foldCoord = max(smoothstep(0.22, 0.54, rad + waveFront), smoothstep(5.5, 22.0, s.viewDist));
  float nearKeep = s.solid * (1.0 - smoothstep(1.8, 7.2, s.viewDist)) * (1.0 - smoothstep(0.18, 0.42, rad));
  float fold = clamp(foldCoord * (1.0 - 0.88 * nearKeep), 0.0, 1.0);

  // 3x3 Sobel luminance contour detector combined with 3D depth-break silhouette edges.
  vec2 e = vec2(1.25, 0.0);
  float tl = relief(vec2(-e.x,  e.x)), tm = relief(vec2(0.0,  e.x)), tr = relief(vec2( e.x,  e.x));
  float ml = relief(vec2(-e.x,  0.0)),                              mr = relief(vec2( e.x,  0.0));
  float bl = relief(vec2(-e.x, -e.x)), bm = relief(vec2(0.0, -e.x)), br = relief(vec2( e.x, -e.x));
  float gx = tl + 2.0 * ml + bl - (tr + 2.0 * mr + br);
  float gy = tl + 2.0 * tm + tr - (bl + 2.0 * bm + br);
  float sobel = length(vec2(gx, gy));
  float contour = clamp(smoothstep(0.14, 0.56, sobel) + smoothstep(0.10, 0.52, s.rim) * 0.88, 0.0, 1.0);

  // High-contrast stepped flat-space ink bands + engraved copperplate shadow hatching.
  float y = max(0.0, luma(src));
  float tone = y / (0.33 + y);
  float steps = 5.0;
  float banded = (floor(tone * steps) + smoothstep(0.36, 0.64, fract(tone * steps))) / steps;
  float hatchCoord = (vUv.x * 0.76 + vUv.y * 0.65) * uResolution.y * 0.24;
  float hatch = thread(hatchCoord * 0.5, 0.14) * (1.0 - smoothstep(0.16, 0.52, tone));
  float depthStrata = thread(s.viewDist * 0.26 - uTime * 0.055, 0.026) * s.solid;

  vec3 ink = mix(vec3(0.015, 0.020, 0.078), vec3(0.009, 0.024, 0.072), cold);
  vec3 indigo = mix(vec3(0.052, 0.115, 0.34), vec3(0.032, 0.145, 0.38), cold);
  vec3 copper = mix(vec3(0.94, 0.40, 0.16), vec3(0.22, 0.58, 0.88), cold);
  vec3 foil = mix(vec3(1.36, 1.16, 0.86), vec3(0.98, 1.22, 1.42), cold);

  vec3 flatCol = mix(ink, indigo, smoothstep(0.06, 0.36, banded));
  flatCol = mix(flatCol, copper, smoothstep(0.34, 0.68, banded));
  flatCol = mix(flatCol, foil, smoothstep(0.66, 0.94, banded));
  flatCol *= 1.0 - 0.34 * hatch;
  flatCol = mix(flatCol, mix(copper, foil, 0.5), depthStrata * 0.35);

  // Iridescent copperplate-indigo Sobel outlines and diagonal dimensional-fold light seams.
  vec3 irid = nacre(diag * 2.4 + tone * 0.8 + uTime * 0.11) * mix(vec3(1.24, 0.94, 0.72), vec3(0.68, 1.12, 1.38), cold);
  vec3 edgeCol = mix(ink * 0.7, irid * 1.45, smoothstep(0.18, 0.72, tone + 0.35 * s.rim));
  flatCol = mix(flatCol, edgeCol, contour * 0.88);

  // Primary luminous collapse front crease + delicate secondary diagonal sheet seams in 2D zone.
  float crease = exp(-abs(fold - 0.48) * 18.0) * (0.65 + 0.35 * sin(diag * 18.0 - uTime * 1.8));
  float sheetLines = thread((diag + waveFront * 0.45) * 4.5 - uTime * 0.04, 0.014) * smoothstep(0.35, 0.85, fold);
  vec3 seamLight = mix(foil, irid * 1.5, 0.55) * (crease * 0.92 + sheetLines * 0.58);

  // Rich slightly heightened 3D center seamlessly creased into flat graphic 2D outer space.
  vec3 core3D = src * mix(vec3(1.04, 0.99, 0.94), vec3(0.88, 0.98, 1.10), cold) + irid * contour * 0.14;
  vec3 col = mix(core3D, flatCol, smoothstep(0.14, 0.86, fold)) + seamLight;
  col += irid * smoothstep(0.30, 1.6, luma(halo)) * (0.16 + 0.18 * fold);
  return scifiEclipse(col, src, s, halo, ray);
}

// 31 · Sentient Liquid-Glass Ocean Refraction. Sinuous caustic webs, oil-on-mercury dispersion & biolum glow.
vec3 solarisLiquidPrism(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.015, 0.06, abs(s.worldPos.y)));
  float diskSafe = uBiomeMood == 0.0 ? smoothstep(0.106, 0.148, length(ray - eclipseAxis)) : 1.0;

  // Sinuous world-anchored living fluid wave field with two interacting curl octaves.
  vec3 wp = mix(ray * 11.5, s.worldPos, s.solid);
  vec2 q = wp.xz * 0.34 + wp.y * vec2(0.24, -0.32);
  float t = uTime * 0.28;
  vec2 swellA = curl(q * 0.62 + vec2(t * 0.44, -t * 0.30));
  vec2 swellB = curl(q * 1.48 + swellA * 0.82 - vec2(t * 0.34, t * 0.46));
  vec2 wave = swellA * 0.68 + swellB * 0.44;

  // Liquid-glass refraction + pearlescent oil-on-mercury orthogonal chromatic dispersion.
  float refractAmt = (0.34 + 0.66 * water + 0.42 * smoothstep(4.0, 24.0, s.viewDist) + 0.36 * s.rim) * diskSafe * strength;
  vec2 uvBase = vUv + px * wave * 5.0 * refractAmt;
  vec2 disp = px * vec2(-wave.y, wave.x) * (3.2 + 4.8 * water + 3.4 * s.rim) * diskSafe * strength;
  vec3 refr = vec3(scene(uvBase + disp).r, scene(uvBase).g, scene(uvBase - disp).b);

  // Shimmering dual-frequency optical caustic webs filtered against far-field aliasing.
  vec2 cq1 = q * 2.05 + swellA * 1.15 + vec2(t * 0.48, -t * 0.34);
  float f1 = sin(cq1.x * 2.5 + sin(cq1.y * 2.1 + t)) + cos(cq1.y * 2.3 - sin(cq1.x * 1.9 - t * 0.78));
  vec2 cq2 = q * 4.15 + swellB * 0.88 - vec2(t * 0.38, t * 0.56);
  float f2 = sin(cq2.x * 2.0 - cos(cq2.y * 2.2 + t * 1.05)) + cos(cq2.y * 2.1 + sin(cq2.x * 2.0));
  float web1 = (1.0 / (1.0 + 26.0 * f1 * f1)) * (1.0 - smoothstep(0.18, 0.74, fwidth(f1)));
  float web2 = (1.0 / (1.0 + 40.0 * f2 * f2)) * (1.0 - smoothstep(0.22, 0.86, fwidth(f2)));
  float caustic = (web1 * 0.82 + web2 * 0.56) * (0.28 + 0.86 * water + 0.44 * s.solid * (1.0 - water));

  // Oil-on-mercury thin-film pearlescence + deep dark-glass mercury contrast.
  float y = max(0.0, luma(refr));
  float tone = y / (0.31 + y);
  float filmPhase = dot(wave, vec2(0.75, 0.55)) + tone * 0.65 + ray.y * 1.15 + uTime * 0.095;
  vec3 pearl = nacre(filmPhase) * mix(vec3(1.12, 1.16, 1.08), vec3(0.76, 1.10, 1.32), cold);
  vec3 mercury = mix(vec3(0.028, 0.072, 0.115), vec3(0.58, 0.76, 0.88), tone * tone) * (0.38 + 0.68 * pearl);

  float liquidMix = 0.28 + 0.44 * water + 0.20 * (1.0 - s.solid);
  vec3 col = mix(refr * 0.84 + mercury * 0.26, refr * 0.48 + mercury * 0.72, liquidMix);

  // Subtle living bioluminescent teal-amber aura tracing silhouettes, water crests & caustic cusps.
  vec3 bioTeal = mix(vec3(0.06, 0.96, 0.90), vec3(0.12, 0.84, 1.36), cold);
  vec3 bioAmber = mix(vec3(1.42, 0.74, 0.24), vec3(0.62, 0.96, 1.24), cold);
  float bioWave = 0.5 + 0.5 * sin(dot(wp.xz, vec2(0.32, -0.27)) + f1 * 0.7 + uTime * 0.85);
  vec3 bio = mix(bioTeal, bioAmber, bioWave * (1.0 - 0.55 * cold));
  float rim = smoothstep(0.05, 0.76, s.rim);

  col += mix(pearl, bio, 0.58) * caustic * (0.38 + 0.72 * tone + 0.42 * water);
  col += bio * (rim * (0.30 + 0.36 * tone) + water * smoothstep(0.45, 0.92, length(wave)) * 0.22);
  col += pearl * smoothstep(0.24, 1.55, luma(halo)) * 0.28;
  return scifiEclipse(col, src, s, halo, ray);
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
  // Subtle swirling calligraphy smoke contours hugging architecture
  float ringContour = exp(-abs(fract(tone * 4.5 + mist * 0.85) - 0.5) * 26.0) * (0.28 + 0.72 * edge);
  col = mix(col, soot * 0.6, ringContour * 0.42 * s.solid);
  col += goldRim * (edge * 0.36 + smoothstep(0.28, 1.6, luma(halo)) * 0.24);
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.92)) * 0.48);
  return scifiEclipse(col, src, s, halo, ray);
}

// 33 · Relativistic Doppler Lens (Interstellar-mood): Schwarzschild peripheral bend + warm/blue Doppler shift.
vec3 gargantuaDopplerWarp(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec2 centered = (vUv - 0.5) * vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
  float r = length(centered);
  vec2 dir = centered / max(0.001, r);
  // Gentle relativistic Einstein-ring deflection in peripheral sky & water
  float einstein = exp(-abs(r - 0.38) * 14.0) * 0.016 * strength;
  vec2 bendUv = vUv - (dir * einstein) / vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
  vec2 tang = vec2(-dir.y, dir.x) * (0.0045 * smoothstep(0.14, 0.65, r) * strength);
  vec3 bent = vec3(scene(bendUv + tang).r, scene(bendUv).g, scene(bendUv - tang).b);
  // Asymmetric Doppler shift: warm gold-amber approaching side (left) -> sapphire blueshift receding (right)
  float dopp = clamp(centered.x * 1.35 + sin(uTime * 0.22) * 0.14, -1.0, 1.0);
  vec3 approachCol = mix(vec3(1.26, 0.86, 0.52), vec3(0.86, 0.96, 1.18), cold);
  vec3 recedeCol = mix(vec3(0.54, 0.82, 1.24), vec3(0.42, 0.72, 1.34), cold);
  vec3 shift = mix(approachCol, recedeCol, 0.5 + 0.5 * dopp);
  float photonRing = exp(-abs(r - 0.38) * 48.0) * (0.45 + 0.55 * smoothstep(0.05, 0.9, luma(bent + halo)));
  vec3 col = mix(src, bent * shift, 0.68) + mix(approachCol, vec3(1.4, 1.3, 1.15), 0.5) * photonRing * 0.58;
  col += shift * smoothstep(0.22, 1.5, luma(halo)) * 0.26;
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.88)) * 0.55);
  return scifiEclipse(col, src, s, halo, ray);
}

// 34 · Prismatic Shimmer Bloom (Annihilation-mood): living cellular soap-film refraction waves across space.
vec3 shimmerRefractionBloom(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec2 q = vUv * 6.0 + vec2(uTime * 0.14, -uTime * 0.11);
  vec2 w = curl(q + 0.65 * curl(q * 1.4 - uTime * 0.08));
  float distFade = smoothstep(2.6, 16.0, s.viewDist);
  vec2 shift = px * w * (4.6 * (0.35 + 0.65 * distFade)) * strength;
  vec3 refr = vec3(
    scene(vUv + shift * 1.35).r,
    scene(vUv + shift * 0.45).g,
    scene(vUv - shift * 1.15).b
  );
  float y = max(0.0, luma(refr));
  float cell = 0.5 + 0.5 * sin(dot(w, vec2(5.2, 4.4)) + s.viewDist * 0.24 - uTime * 0.55);
  vec3 irid = nacre(cell * 1.4 + y * 0.6 + uTime * 0.07);
  vec3 opal = mix(irid * vec3(1.18, 1.08, 1.24), vec3(0.74, 0.92, 1.18) * (0.7 + 0.4 * irid), cold);
  float rim = smoothstep(0.08, 0.78, s.rim);
  vec3 col = mix(refr, refr * (0.72 + 0.62 * opal) + opal * pow(cell, 3.0) * 0.24, 0.55 + 0.28 * distFade);
  col += opal * (rim * 0.46 + smoothstep(0.24, 1.5, luma(halo)) * 0.30);
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.86)) * 0.58);
  return scifiEclipse(col, src, s, halo, ray);
}
`,qh=`
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,dl=`
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,hl=`
${dl}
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
`,$h=`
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
${hl}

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
`,pl=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Wh=`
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

${hl}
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
${Fh}
${Dh}
${Lh}
${Oh}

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
    else if (mode == 13) { col = aerochrome(src, s, halo); hold = 0.82; }
    else if (mode == 14) { col = risograph(src, s, halo); hold = 0.72; }
    else if (mode == 15) { col = liquidMercury(src, s, halo); hold = 0.84; }
    else if (mode == 16) { col = ukiyoeWoodblock(src, s, halo); hold = 0.70; }
    else if (mode == 17) { col = klimtMosaic(src, s, halo); hold = 0.78; }
    else if (mode == 18) { col = copperplateEtching(src, s, halo); hold = 0.68; }
    else if (mode == 19) { col = turnerStormlight(src, s, halo); hold = 0.80; }
    else if (mode == 20) { col = batikSilk(src, s, halo); hold = 0.76; }
    else if (mode == 21) { col = thermalAurora(src, s, halo); hold = 0.84; }
    else if (mode == 22) { col = chagallGouache(src, s, halo); hold = 0.74; }
    else if (mode == 23) { col = prismaticOilSlick(src, s, halo); hold = 0.85; }
    else if (mode == 24) { col = ebruMarbling(src, s, halo); hold = 0.72; }
    else if (mode == 26) { col = redonPastelVelour(src, s, halo); hold = 0.74; }
    else if (mode == 27) { col = cloisonneEnamel(src, s, halo); hold = 0.71; }
    else if (mode == 28) { col = sophonSkyCircuit(src, s, halo); hold = 0.76; }
    else if (mode == 29) { col = duneSpiceMirage(src, s, halo); hold = 0.74; }
    else if (mode == 30) { col = dimensionalFoilFold(src, s, halo); hold = 0.70; }
    else if (mode == 31) { col = solarisLiquidPrism(src, s, halo); hold = 0.82; }
    else if (mode == 32) { col = arrivalInkWash(src, s, halo); hold = 0.76; }
    else if (mode == 33) { col = gargantuaDopplerWarp(src, s, halo); hold = 0.80; }
    else if (mode == 34) { col = shimmerRefractionBloom(src, s, halo); hold = 0.84; }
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
`,Bh=pl,Nh=`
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
${dl}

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
  if (foldMode == 7) {
    // Liquid Water-Mirror Anamorphosis: 35mm Panavision dream horizon rippled at zenith & nadir.
    float edgeBand = smoothstep(0.24, 0.48, abs(uv.y - 0.5));
    float rippleX = 0.014 * edgeBand * sin(uv.y * 28.0 - uTime * 1.45 + sin(uv.x * 7.0) * 1.2);
    float rippleY = 0.009 * edgeBand * cos(uv.x * 16.0 + uTime * 1.15);
    vec2 anaUv = vec2(uv.x + rippleX, uv.y + rippleY);
    vec2 anaFringe = disp + vec2(0.0046 * edgeBand, 0.0);
    vec3 base = glassTap(frame, anaUv, anaFringe);
    vec3 streakL = glassTap(frame, anaUv + vec2(0.018, 0.0), vec2(0.0));
    vec3 streakR = glassTap(frame, anaUv - vec2(0.018, 0.0), vec2(0.0));
    vec3 shoulder = glassTap(frame, anaUv + vec2(0.008, 0.0), vec2(0.0))
                  + glassTap(frame, anaUv - vec2(0.008, 0.0), vec2(0.0));
    vec3 streak = 0.16 * (streakL + streakR) + 0.34 * shoulder;
    float flare = smoothstep(0.38, 1.65, dot(streak, vec3(0.2126, 0.7152, 0.0722)));
    vec3 coating = mix(vec3(0.69, 0.87, 1.12), vec3(1.11, 0.90, 0.69), smoothstep(0.0, 1.0, uApproach));
    return base + streak * coating * flare * 0.17;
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
  } else if (foldMode == 12) {
    // 12 · Non-Euclidean Vortex Tunnel: hypnotic log-polar conformal swirl framing a clear central shrine
    float mask = smoothstep(0.20, 0.44, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    float ang = atan(p.y, p.x);
    float logR = log(max(r, 0.02));
    float twist = ang + logR * 1.45 - uTime * 0.24;
    float tunnelR = 0.24 + 0.34 * fract(logR * 0.55 - uTime * 0.14);
    vec2 vUv2 = clamp(0.5 + vec2(cos(twist), sin(twist)) * tunnelR / aspect, 0.002, 0.998);
    vec2 disp2 = vec2(-sin(twist), cos(twist)) * (0.0042 * mask) / aspect;
    vec3 tun = glassTap(frame, vUv2, disp + disp2);
    float ringGlow = exp(-abs(fract(logR * 0.55 - uTime * 0.14) - 0.5) * 28.0);
    tun += vec3(0.86, 0.72, 1.0) * ringGlow * 0.14 * mask;
    return mix(glassTap(frame, uv, disp), tun, mask * 0.90);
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
`,Na={filmic_clean:0,nocturne_halation:1,oneiric_mikoshi:2,impasto_reverie:3,opaline_mirage:4,lucid_palimpsest:5,velvet_phosphene:6,shimmer_refraction:7,kintsugi_cyanotype:8,abyssal_stargate:9,melting_solarium:10,bioluminescent_sumie:11,stained_glass_caustics:12,aerochrome_kirlian:13,solar_risograph:14,liquid_mercury:15,ukiyoe_woodblock:16,klimt_mosaic:17,copperplate_etching:18,turner_stormlight:19,batik_silk:20,thermal_aurora:21,chagall_gouache:22,prismatic_soapfilm:23,ebru_marbling:24,crystalline_borealis:25,redon_pastel_velour:26,cloisonne_enamel:27,sophon_sky_circuit:28,dune_spice_mirage:29,dimensional_foil_fold:30,solaris_liquid_prism:31,arrival_ink_wash:32,gargantua_doppler_warp:33,shimmer_refraction_bloom:34},Hh={eclipse_ruins:0,drowned_cathedral:1,liminal_nocturne:2,last_meridian:3,twilight_mist:4,astral_glass:5,observatory_garden:6,hourglass_vault:7,prism_labyrinth:8,archive_nebula:9,solaris_mirror_atoll:10,origami_star_cathedral:11,mycelium_star_forest:12,sunken_aqueduct_escher:13,stained_glass_abyss:14,floating_cloud_temple:15,coral_glass_reef:16,sunlit_paper_lantern_sea:17,amber_sakura_observatory:18,kaleido_mirror_sanctum:19,dune_monolith_sea:20,trisol_syzygy_plain:21,sophon_sky_lattice:22,solaris_memory_tesseract:23,brutalist_desert_cathedral:24,two_d_foil_horizon:25,acoustic_monolith_fog:26,gargantua_tidal_pier:27,chrono_jade_obelisks:28,prismatic_shimmer_glade:29,robed_vigil_procession:30,veiled_choir_amphitheater:31,mirror_hall_robed_endless:32,robed_dunes_monolith_pilgrimage:33},Gh={blood_eclipse:{fogHex:2493460,bgHex:1246474,densityScale:1.08,sunHex:16734780,sunIntensity:3.4,hemiSkyHex:16752008,hemiGroundHex:3870744,hemiIntensity:.78,waterTintHex:1705741,waterGlowHex:16739914},ultraviolet_midnight:{fogHex:1183532,bgHex:460055,densityScale:.96,sunHex:9995007,sunIntensity:3.1,hemiSkyHex:10794239,hemiGroundHex:2036802,hemiIntensity:.84,waterTintHex:657698,waterGlowHex:8293631},golden_hour:{fogHex:3022614,bgHex:1642506,densityScale:.92,sunHex:16762478,sunIntensity:3.7,hemiSkyHex:16770232,hemiGroundHex:4992281,hemiIntensity:.92,waterTintHex:1970956,waterGlowHex:16763256},glacial_cryo:{fogHex:1122348,bgHex:463130,densityScale:1.05,sunHex:11067647,sunIntensity:3,hemiSkyHex:13168383,hemiGroundHex:1583930,hemiIntensity:.86,waterTintHex:595488,waterGlowHex:9099519},opalescent_dawn:{fogHex:2628652,bgHex:1314332,densityScale:.9,sunHex:16758996,sunIntensity:3.2,hemiSkyHex:16769776,hemiGroundHex:3680328,hemiIntensity:.96,waterTintHex:1577250,waterGlowHex:15120639}};function Oe(s,e,t){return Math.max(e,Math.min(t,s))}class Uh{container;callbacks;renderer;scene=new ei;camera=new Lo(58,16/9,.08,360);sun=new ys(16760694,3.2);hemi=new hn(16047553,3877930,.72);fog=new mn(1774872,.022);water;waterMat;supportsHalfFloat;sceneTarget;fbTargets;leftTarget=null;leftFilterId="raw";fbReadIdx=0;feedbackPrimed=!1;lastW=0;lastH=0;lastDpr=0;glideAngle=0;glideWeight=0;postScene=new ei;postCam=new Hl(-1,1,1,-1,0,1);postMat;postGeo=new N(2,2);blitScene=new ei;blitMat;rig=null;atmosphereFx;currentLayout="open_hub";currentBiome=null;filterId="oneiric_mikoshi";intensity01=.82;splitX=0;blendModeOn=!1;quadMatrixOn=!1;quadFilters=["filmic_clean","oneiric_mikoshi","kintsugi_cyanotype","liquid_mercury"];prismFold=0;loupeOn=!1;loupeRadius=.285;loupeTarget=new De(.5,.5);loupeSmooth=new De(.5,.5);timeScale=1;worldTime=0;chromaDriftOn=!1;hueShiftDeg=0;lightMood="default";moodCycleOn=!1;moodCycleTimer=0;lightTarget={fogColor:new D(724504),bgColor:new D(461330),sunColor:new D(16768936),hemiSky:new D(10205400),hemiGround:new D(2629156),waterTint:new D(1317676),waterGlow:new D(2372680),fogDensity:.02,sunIntensity:2.2,hemiIntensity:.8};warmth01=.9;mirrorPruned=!1;robedFiguresVisible=!0;reducedMotion=!1;autoGlide=!1;touchWalkForward=!1;glideDir=-1;pulseAge=-1;pulseOrigin=new J;pulseCold=0;dreamWarpOn=!1;dreamWarpAmt=0;camRigMode="eye";curCamExtraY=0;curCamPitchBias=0;posX=0;posZ=0;yaw=0;pitch=.04;prevPosX=0;prevPosZ=0;prevYaw=0;prevPitch=0;motionEnergy=0;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;dragMovedPx=0;raycaster=new Gl;waterPlane=new pn(new J(0,1,0),0);echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=e=>this.handleKeyDown(e);onKeyUpBound=e=>this.handleKeyUp(e);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=e=>{const t=this.dragging;this.dragging=!1,t&&this.active&&this.dragMovedPx<6&&this.triggerClickRipple(e)};onWheelBound=e=>{!this.active||!this.loupeOn||(e.preventDefault(),this.loupeRadius=Oe(this.loupeRadius-Math.sign(e.deltaY)*.022,.16,.42),this.blitMat.uniforms.uLoupeRadius.value=this.loupeRadius)};constructor(e,t={}){this.container=e,this.callbacks=t,this.renderer=new cn({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=dn,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi);const a=this.renderer.getContext();this.supportsHalfFloat=!!(a.getExtension("EXT_color_buffer_half_float")||a.getExtension("EXT_color_buffer_float"));const i=this.supportsHalfFloat?yo:Ji;this.water=new Hi(new N(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uDreamSheen:{value:.7},uWaterTint:{value:new D(.44,.56,.66)},uWaterGlow:{value:new D(.014,.024,.036)},uFogColor:{value:new D(1774872)},uFogDensity:{value:.022},uPulseOrigin:{value:new J},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0}},vertexShader:qh,fragmentShader:$h}}),this.supportsHalfFloat||(this.water.getRenderTarget().texture.type=Ji),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water),this.atmosphereFx=Rh(),this.scene.add(this.atmosphereFx.root);const o=new Ul(1280,720);o.type=Vl,o.format=jl,o.minFilter=mr,o.magFilter=mr,this.sceneTarget=new ki(1280,720,{type:i,samples:0,minFilter:Ma,magFilter:Ma,depthTexture:o});const r=()=>new ki(1280,720,{type:i,samples:0,minFilter:Ma,magFilter:Ma,depthBuffer:!1,stencilBuffer:!1});this.fbTargets=[r(),r()],this.postMat=new oe({uniforms:{uFrame:{value:this.sceneTarget.texture},uDepth:{value:this.sceneTarget.depthTexture},uPrevFrame:{value:this.fbTargets[0].texture},uTime:{value:0},uFilterMode:{value:Na[this.filterId]},uIntensity:{value:this.intensity01},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uMotion:{value:0},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProjection:{value:new be},uCameraWorld:{value:new be},uCameraPos:{value:new J},uResolution:{value:new De(1280,720)},uPulseOrigin:{value:new J},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0},uDreamWarp:{value:0}},vertexShader:pl,fragmentShader:Wh,depthTest:!1,depthWrite:!1}),this.postScene.add(new Q(this.postGeo,this.postMat)),this.blitMat=new oe({uniforms:{uFiltered:{value:this.fbTargets[1].texture},uRawScene:{value:this.sceneTarget.texture},uTime:{value:0},uSplitX:{value:this.splitX},uBlendMode:{value:0},uLoupeOn:{value:0},uLoupeCenter:{value:new De(.5,.5)},uLoupeRadius:{value:.285},uPrismFold:{value:0},uHueShift:{value:0},uAudioPulse:{value:0},uGrainAmt:{value:.028},uApproach:{value:0},uResolution:{value:new De(1280,720)}},vertexShader:Bh,fragmentShader:Nh,depthTest:!1,depthWrite:!1}),this.blitScene.add(new Q(this.postGeo,this.blitMat)),this.bindEvents(),this.resize()}resetFeedbackBuffers(){this.feedbackPrimed=!1}loadScene(e,t,a=!1){if(this.disposed)return;const i=a&&this.rig!==null&&this.currentLayout===e;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=e,this.currentBiome=t;const o=Mh(e,t);this.rig=o,this.scene.add(o.root);const r=o.fogConfig;this.fog.color.setHex(r.color),this.fog.density=r.density,this.scene.background=new D(r.background),this.sun.color.setHex(r.sunColor),this.sun.intensity=r.sunIntensity,this.sun.position.set(r.sunPosition[0],r.sunPosition[1],r.sunPosition[2]),this.hemi.color.setHex(r.hemiSky),this.hemi.groundColor.setHex(r.hemiGround),this.hemi.intensity=r.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(r.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(r.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(r.color),this.waterMat.uniforms.uFogDensity.value=r.density,this.waterMat.uniforms.uRain.value=t==="liminal_nocturne"?1:t==="twilight_mist"?.35:t==="observatory_garden"?.24:0,this.postMat.uniforms.uBiomeMood.value=Hh[t],o.setWarmth(this.warmth01),this.applyLightMoodToScene(!0),o.setMirrorPruned(this.mirrorPruned),o.setRobedFiguresVisible?.(this.robedFiguresVisible),this.echoCooldowns.clear(),i?this.resetFeedbackBuffers():this.resetPosition()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const e=this.rig?.landmarks.find(t=>t.id==="spawn")??this.rig?.landmarks[0];e?this.teleportToPoint(e):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04),this.resetCameraHistory()}teleportTo(e){const t=this.rig?.landmarks.find(a=>a.id===e);t&&(this.teleportToPoint(t),this.resetCameraHistory())}getPose(){return{x:this.posX,z:this.posZ,yaw:this.yaw,pitch:this.pitch}}setPose(e,t,a,i,o=!1){const r=this.clampWalkPosition(e,t);this.stride+=Math.hypot(r.x-this.posX,r.z-this.posZ),this.posX=r.x,this.posZ=r.z,this.yaw=a,this.pitch=Oe(i,-.95,1.05),o&&this.resetCameraHistory()}resetCameraHistory(){this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.motionEnergy=0,this.alignGlide(),this.resetFeedbackBuffers()}teleportToPoint(e){this.posX=e.position.x,this.posZ=e.position.z;const t=e.lookAt.x-e.position.x,a=e.lookAt.z-e.position.z;this.yaw=Math.atan2(-t,-a);const i=Math.max(.5,Math.hypot(t,a)),o=e.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=Oe(Math.atan2(o,i),-.45,.45)}setFilter(e){this.filterId=e;const t=Na[e];this.postMat.uniforms.uFilterMode.value=t;const a=t>=2;this.waterMat.uniforms.uDreamSheen.value=a?this.intensity01:0,this.blitMat.uniforms.uGrainAmt.value=t===3?.022:t===6?.026:.03,this.resetFeedbackBuffers()}setIntensity(e){this.intensity01=Oe(e,0,1),this.postMat.uniforms.uIntensity.value=this.intensity01;const t=Na[this.filterId]>=2;this.waterMat.uniforms.uDreamSheen.value=t?this.intensity01:0}setSplitCompare(e,t=!1){this.splitX=Oe(e,0,1),this.blendModeOn=t,this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=t?1:0}setQuadMatrix(e,t){this.quadMatrixOn=e,t&&(this.quadFilters=[...t]),this.resetFeedbackBuffers()}isQuadMatrix(){return this.quadMatrixOn}getQuadFilters(){return[...this.quadFilters]}setAtmosphereFx(e){this.disposed||this.atmosphereFx.setMode(e)}getAtmosphereFx(){return this.atmosphereFx.getMode()}setPrismFold(e){this.prismFold=e,this.blitMat.uniforms.uPrismFold.value=e}getPrismFold(){return this.prismFold}setChromaDrift(e){this.chromaDriftOn=e,e||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}isChromaDrift(){return this.chromaDriftOn}setHueShift(e){this.hueShiftDeg=(e%360+360)%360,this.chromaDriftOn||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}getHueShift(){return this.hueShiftDeg}setSplitLeftFilter(e){if(!this.disposed&&(this.leftFilterId=e,e!=="raw"&&!this.leftTarget)){const t=this.supportsHalfFloat?yo:Ji;this.leftTarget=new ki(this.sceneTarget.width,this.sceneTarget.height,{type:t,samples:0,minFilter:Ma,magFilter:Ma,depthBuffer:!1,stencilBuffer:!1})}}setLightMood(e,t=!1){this.disposed||(this.lightMood=e,this.applyLightMoodToScene(t))}getLightMood(){return this.lightMood}setMoodCycle(e){this.moodCycleOn=e,e&&(this.moodCycleTimer=0)}isMoodCycle(){return this.moodCycleOn}applyLightMoodToScene(e=!1){if(!this.rig)return;const t=this.rig.fogConfig,a=this.lightTarget;if(this.lightMood==="default")a.fogColor.setHex(t.color),a.fogDensity=t.density,a.bgColor.setHex(t.background),a.sunColor.setHex(t.sunColor),a.sunIntensity=t.sunIntensity,a.hemiSky.setHex(t.hemiSky),a.hemiGround.setHex(t.hemiGround),a.hemiIntensity=t.hemiIntensity,a.waterTint.copy(t.waterTint),a.waterGlow.copy(t.waterGlow);else{const i=Gh[this.lightMood];a.fogColor.setHex(i.fogHex),a.fogDensity=t.density*i.densityScale,a.bgColor.setHex(i.bgHex),a.sunColor.setHex(i.sunHex),a.sunIntensity=i.sunIntensity,a.hemiSky.setHex(i.hemiSkyHex),a.hemiGround.setHex(i.hemiGroundHex),a.hemiIntensity=i.hemiIntensity,a.waterTint.setHex(i.waterTintHex),a.waterGlow.setHex(i.waterGlowHex)}e&&(this.fog.color.copy(a.fogColor),this.fog.density=a.fogDensity,this.scene.background instanceof D?this.scene.background.copy(a.bgColor):this.scene.background=a.bgColor.clone(),this.sun.color.copy(a.sunColor),this.sun.intensity=a.sunIntensity,this.hemi.color.copy(a.hemiSky),this.hemi.groundColor.copy(a.hemiGround),this.hemi.intensity=a.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(a.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(a.waterGlow),this.waterMat.uniforms.uFogColor.value.copy(a.fogColor),this.waterMat.uniforms.uFogDensity.value=a.fogDensity)}stepLightMoodCrossfade(e){if(!this.rig)return;if(this.moodCycleOn&&!this.reducedMotion&&this.timeScale>0&&(this.moodCycleTimer+=e*this.timeScale,this.moodCycleTimer>=6.5)){this.moodCycleTimer-=6.5;const i=["default","opalescent_dawn","golden_hour","blood_eclipse","ultraviolet_midnight","glacial_cryo"],o=i.indexOf(this.lightMood);this.lightMood=i[(o+1)%i.length],this.applyLightMoodToScene(!1)}const t=this.lightTarget,a=1-Math.exp(-3.4*e);this.fog.color.lerp(t.fogColor,a),this.fog.density+=(t.fogDensity-this.fog.density)*a,this.scene.background instanceof D&&this.scene.background.lerp(t.bgColor,a),this.sun.color.lerp(t.sunColor,a),this.sun.intensity+=(t.sunIntensity-this.sun.intensity)*a,this.hemi.color.lerp(t.hemiSky,a),this.hemi.groundColor.lerp(t.hemiGround,a),this.hemi.intensity+=(t.hemiIntensity-this.hemi.intensity)*a,this.waterMat.uniforms.uWaterTint.value.lerp(t.waterTint,a),this.waterMat.uniforms.uWaterGlow.value.lerp(t.waterGlow,a),this.waterMat.uniforms.uFogColor.value.copy(this.fog.color),this.waterMat.uniforms.uFogDensity.value=this.fog.density}setWarmth(e){this.warmth01=Oe(e/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.atmosphereFx.setWarmth(this.warmth01),this.rig?.setWarmth(this.warmth01),this.applyLightMoodToScene(!0)}setMirrorPruned(e){this.mirrorPruned=e,this.rig?.setMirrorPruned(e)}setAutoGlide(e){e&&!this.autoGlide&&this.alignGlide(),this.autoGlide=e}alignGlide(){this.glideAngle=Math.hypot(this.posX,this.posZ)<.1?this.yaw+Math.PI:Math.atan2(this.posX,this.posZ)}isAutoGlide(){return this.autoGlide}setTouchWalk(e){this.touchWalkForward=e}setDreamWarp(e){this.dreamWarpOn=e}isDreamWarp(){return this.dreamWarpOn}setCameraRigMode(e){this.camRigMode=e}getCameraRigMode(){return this.camRigMode}setLoupeMode(e){this.loupeOn=e,this.blitMat.uniforms.uLoupeOn.value=e?1:0}isLoupeMode(){return this.loupeOn}setLoupeCenter(e,t){this.loupeTarget.set(Oe(e,.08,.92),Oe(t,.12,.88)),this.loupeSmooth.copy(this.loupeTarget),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)}setTimeScale(e){this.timeScale=Oe(e,0,3)}setRobedFiguresVisible(e){this.robedFiguresVisible=e,this.rig?.setRobedFiguresVisible?.(e)}isRobedFiguresVisible(){return this.robedFiguresVisible}getTimeScale(){return this.timeScale}triggerMemoryPulse(e,t=!1){this.pulseAge=0,this.pulseCold=t?1:0,e?this.pulseOrigin.set(e.x,e.y,e.z):(this.pulseOrigin.copy(this.camera.position),this.pulseOrigin.y=Math.max(1.2,this.pulseOrigin.y)),this.waterMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.postMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.waterMat.uniforms.uPulseCold.value=this.pulseCold,this.postMat.uniforms.uPulseCold.value=this.pulseCold}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.resetFeedbackBuffers(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onBlurBound(),this.touchWalkForward=!1,this.renderer.domElement.style.cursor="grab"))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),i=Math.min(window.devicePixelRatio||1,1.5);if(t===this.lastW&&a===this.lastH&&i===this.lastDpr)return;this.lastW=t,this.lastH=a,this.lastDpr=i,this.renderer.setDrawingBufferSize(t,a,i),this.camera.aspect=t/a,this.camera.updateProjectionMatrix();const o=t*i,r=a*i,n=Math.min(1,1680/Math.max(1,o),980/Math.max(1,r)),l=Math.max(1,Math.round(o*n)),d=Math.max(1,Math.round(r*n));this.sceneTarget.setSize(l,d),this.fbTargets[0].setSize(l,d),this.fbTargets[1].setSize(l,d),this.leftTarget?.setSize(l,d),this.postMat.uniforms.uResolution.value.set(l,d),this.blitMat.uniforms.uResolution.value.set(l,d),this.resetFeedbackBuffers()}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointerdown",this.onPointerDownBound),e.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.dragMovedPx=0,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active)return;if(this.loupeOn){const i=this.renderer.domElement.getBoundingClientRect();i.width>1&&i.height>1&&this.loupeTarget.set(Oe((e.clientX-i.left)/i.width,.08,.92),Oe(1-(e.clientY-i.top)/i.height,.12,.88))}if(!this.dragging)return;const t=e.clientX-this.dragLastX,a=e.clientY-this.dragLastY;this.dragMovedPx+=Math.hypot(t,a),this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.yaw-=t*.0042,this.pitch=Oe(this.pitch-a*.0032,-.95,1.05)}triggerClickRipple(e){const t=this.renderer.domElement.getBoundingClientRect();if(t.width<1||t.height<1)return;const a=new De((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1);this.raycaster.setFromCamera(a,this.camera);const i=new J;let o;if(this.raycaster.ray.intersectPlane(this.waterPlane,i)){const n=i.clone().sub(this.camera.position);n.length()>26&&(n.setLength(26),i.copy(this.camera.position).add(n),i.y=.2),o={x:i.x,y:.4,z:i.z}}const r=this.warmth01<.45;this.triggerMemoryPulse(o,r),this.callbacks.onWaterPulse?.(r)}handleKeyDown(e){if(!this.active||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const t=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(t)&&this.keys.add(t)}handleKeyUp(e){this.keys.delete(e.key.toLowerCase())}stepWalker(e){const t=(...h)=>h.some(m=>this.keys.has(m))?1:0,a=t("arrowleft")-t("arrowright");this.yaw+=a*e*1.48;const i=t("w","arrowup")-t("s","arrowdown")+(this.touchWalkForward?1:0),o=t("d")-t("a");if(i===0&&o===0){this.autoGlide&&!this.reducedMotion&&this.stepAutoGlide(e);return}const r=Math.hypot(i,o),n=(t("shift")?7.6:4.2)*e/r,l=this.posX+(o*Math.cos(this.yaw)-i*Math.sin(this.yaw))*n,d=this.posZ+(-o*Math.sin(this.yaw)-i*Math.cos(this.yaw))*n,c=this.clampWalkPosition(l,d);this.stride+=Math.hypot(c.x-this.posX,c.z-this.posZ),this.posX=c.x,this.posZ=c.z,this.autoGlide&&this.alignGlide()}stepAutoGlide(e){const t=this.rig?.walkBounds;if(!t)return;if(t.kind==="corridor"){const h=Math.max(t.minZ+3.2,4.5),m=Math.min(t.maxZ-2,42);let u=this.posZ+this.glideDir*e*2.15;u<=h?(u=h,this.glideDir=1):u>=m&&(u=m,this.glideDir=-1);const p=t.curveFn(u);if(this.stride+=Math.hypot(p-this.posX,u-this.posZ),this.posX=p,this.posZ=u,!this.dragging){const f=Oe(u+this.glideDir*7.5,0,t.maxZ),g=t.curveFn(f),v=Math.atan2(-(g-p),-(f-u))+Math.sin(this.elapsed*.42)*.18,b=Math.atan2(Math.sin(v-this.yaw),Math.cos(v-this.yaw));this.yaw+=b*(1-Math.exp(-2.2*e))}return}this.glideAngle+=e*.1;const a=Math.sin(this.glideAngle),i=Math.cos(this.glideAngle),o=5.6+5.9*Math.cos(2*this.glideAngle)**10,r=a*o-this.posX,n=i*o-this.posZ,l=Math.hypot(r,n),d=Math.min(1-Math.exp(-2*e),2.4*e/Math.max(l,.001)),c=this.clampWalkPosition(this.posX+r*d,this.posZ+n*d);this.stride+=Math.hypot(c.x-this.posX,c.z-this.posZ),this.posX=c.x,this.posZ=c.z,!this.dragging&&this.aimHubGlide(e,a,i,r,n)}aimHubGlide(e,t,a,i,o){let r=t*.25,n=a*.25,l=0;if(this.currentBiome==="eclipse_ruins"){const p=Math.max(0,(.18*t-a)/Math.hypot(.18,1))**12;r+=.18*p,l+=.345*p,n-=p}for(const p of this.getLandmarks()){if(p.id==="spawn"||p.id==="mirror"&&this.mirrorPruned)continue;const{x:f,y:g,z:v}=p.lookAt,x=Math.max(0,(t*f+a*v)/Math.max(.01,Math.hypot(f,v)))**4/Math.max(.1,Math.hypot(f-this.posX,v-this.posZ));r+=(f-this.posX)*x,n+=(v-this.posZ)*x,l+=(g-1.78)*x}const d=.22/Math.max(Math.hypot(i,o),.25),h=Math.atan2(-r-i*d,-n-o*d)-this.yaw,m=1-Math.exp(-1.35*e);this.yaw+=Oe(Math.atan2(Math.sin(h),Math.cos(h)),-.42,.42)*m;const u=Math.atan2(l,Math.hypot(r,n))+.022*Math.sin(this.elapsed*.36);this.pitch+=(u-this.pitch)*m}clampWalkPosition(e,t){const a=this.rig?.walkBounds;if(!a)return{x:e,z:t};if(a.kind==="corridor"){const v=Math.max(a.minZ,1.35),b=Oe(t,v,a.maxZ),x=a.curveFn(b);return{x:Oe(e,x-a.halfWidth,x+a.halfWidth),z:b}}const i=Math.max(8.5,a.maxRadius-1.35),o=Math.hypot(e,t);if(o<=a.plazaRadius)return{x:e,z:t};const r=Math.abs(e)<=a.armHalfWidth&&Math.abs(t)<=i,n=Math.abs(t)<=a.armHalfWidth&&Math.abs(e)<=i;if(r||n)return{x:e,z:t};const l=e/Math.max(o,.001)*a.plazaRadius,d=t/Math.max(o,.001)*a.plazaRadius,c=Math.hypot(e-l,t-d),h=Oe(e,-a.armHalfWidth,a.armHalfWidth),m=Oe(t,-i,i),u=Math.hypot(e-h,t-m),p=Oe(e,-i,i),f=Oe(t,-a.armHalfWidth,a.armHalfWidth),g=Math.hypot(e-p,t-f);return c<=u&&c<=g?{x:l,z:d}:u<=g?{x:h,z:m}:{x:p,z:f}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const e=this.camera.position;for(const o of this.rig.echoes)if(Math.hypot(e.x-o.position.x,e.z-o.position.z)<=o.radius){const n=this.echoCooldowns.get(o.id)??-99;this.elapsed-n>9&&(this.echoCooldowns.set(o.id,this.elapsed),this.callbacks.onEchoTriggered?.(o))}let t=null,a=1/0;for(const o of this.rig.landmarks){if(o.id==="spawn"||o.id==="mirror"&&this.mirrorPruned)continue;const r=Math.hypot(e.x-o.lookAt.x,e.z-o.lookAt.z);r<a&&(a=r,t=o)}const i=t&&a<6.5?t.id:null;return i!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=i,this.callbacks.onLandmarkProximity?.(i?t:null,a)),t?Oe((6.8-a)/4.2,0,1):0}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t,this.worldTime+=t*this.timeScale,this.loupeOn&&(this.loupeSmooth.lerp(this.loupeTarget,1-Math.exp(-12*t)),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)),this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(t),this.stepLightMoodCrossfade(t);const a=Math.hypot(this.posX-this.prevPosX,this.posZ-this.prevPosZ),i=Math.hypot(this.yaw-this.prevYaw,this.pitch-this.prevPitch),o=Oe((a*1.4+i*3.8)/Math.max(t,.016)*.14,0,1);this.motionEnergy+=(o-this.motionEnergy)*(1-Math.exp(-6*t)),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch;const r=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,n=this.dreamWarpOn&&!this.reducedMotion?1:0;this.dreamWarpAmt+=(n-this.dreamWarpAmt)*(1-Math.exp(-2.8*t)),this.postMat.uniforms.uDreamWarp.value=this.dreamWarpAmt;const l=58+(this.dreamWarpAmt>.002?Math.sin(this.elapsed*.34)*2.2*this.dreamWarpAmt:0);Math.abs(this.camera.fov-l)>.01&&(this.camera.fov=l,this.camera.updateProjectionMatrix());const d=this.autoGlide&&!this.reducedMotion?1:0;this.glideWeight+=(d-this.glideWeight)*(1-Math.exp(-1.6*t));const h=(this.dreamWarpAmt>.002?(Math.sin(this.elapsed*.28)*.026+Math.cos(this.elapsed*.47)*.011)*this.dreamWarpAmt:0)+this.glideWeight*.009*Math.sin(this.elapsed*.29),m=this.camRigMode==="aerial"?8.6:this.camRigMode==="levitate"?2.85:0,u=this.camRigMode==="aerial"?-.34:this.camRigMode==="levitate"?-.14:0,p=1-Math.exp(-2.4*t);this.curCamExtraY+=(m-this.curCamExtraY)*p,this.curCamPitchBias+=(u-this.curCamPitchBias)*p;const f=te.lerp(Math.sin(this.elapsed*.62)*.24,Math.sin(this.elapsed*.24)*.6,this.glideWeight),g=this.dreamWarpAmt*(.12+.06*Math.sin(this.elapsed*.55))+(this.reducedMotion?0:f*te.smoothstep(this.curCamExtraY,.2,1.2)),v=this.reducedMotion||this.curCamExtraY>1.2?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,r+1.66+this.curCamExtraY+v+g,this.posZ),this.camera.rotation.set(Oe(this.pitch+this.curCamPitchBias,-1.08,1.05),this.yaw,h,"YXZ"),this.camera.updateMatrixWorld(!0);const b=this.checkEchoesAndLandmarks();if(!this.active||this.disposed)return;const x=this.reducedMotion||this.timeScale===0;if(this.rig?.update(this.worldTime,this.camera.position,x),this.atmosphereFx.update(this.worldTime,this.camera.position,x),this.waterMat.uniforms.uTime.value=this.worldTime,this.pulseAge>=0){this.pulseAge+=t;const z=3.2;if(this.pulseAge>=z)this.pulseAge=-1,this.waterMat.uniforms.uPulseStrength.value=0,this.postMat.uniforms.uPulseStrength.value=0;else{const k=this.pulseAge/z,S=1.2+Math.pow(k,.78)*58,_=Math.sin(Math.min(1,k/.14)*(Math.PI*.5))*Math.pow(1-k,1.35);this.waterMat.uniforms.uPulseRadius.value=S,this.waterMat.uniforms.uPulseStrength.value=_,this.postMat.uniforms.uPulseRadius.value=S,this.postMat.uniforms.uPulseStrength.value=_}}this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera);const w=this.fbTargets[this.fbReadIdx],y=this.fbTargets[1-this.fbReadIdx];this.postMat.uniforms.uTime.value=this.worldTime,this.postMat.uniforms.uApproach.value=b,this.postMat.uniforms.uMotion.value=this.motionEnergy,this.postMat.uniforms.uInvProjection.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uCameraWorld.value.copy(this.camera.matrixWorld),this.postMat.uniforms.uCameraPos.value.copy(this.camera.position);let M=this.sceneTarget.texture;if(this.quadMatrixOn){const z=y.width,k=y.height,S=Math.max(1,Math.floor(z/2)),_=Math.max(1,Math.floor(k/2)),B=Math.max(1,z-S),$=Math.max(1,k-_),A=this.postMat.uniforms.uResolution.value,H=A.x,q=A.y,L=[[0,_,S,$,this.quadFilters[0]],[S,_,B,$,this.quadFilters[1]],[0,0,S,_,this.quadFilters[2]],[S,0,B,_,this.quadFilters[3]]];this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,this.renderer.setRenderTarget(y),this.renderer.setScissorTest(!0);for(const[R,Z,K,j,ee]of L)this.postMat.uniforms.uFilterMode.value=Na[ee],A.set(K,j),this.renderer.setViewport(R,Z,K,j),this.renderer.setScissor(R,Z,K,j),this.renderer.render(this.postScene,this.postCam);this.renderer.setScissorTest(!1),this.renderer.setViewport(0,0,z,k),A.set(H,q),this.postMat.uniforms.uFilterMode.value=Na[this.filterId],this.feedbackPrimed=!1}else this.postMat.uniforms.uPrevFrame.value=this.supportsHalfFloat&&this.feedbackPrimed?w.texture:this.sceneTarget.texture,this.renderer.setRenderTarget(y),this.renderer.render(this.postScene,this.postCam),this.feedbackPrimed=!0,this.fbReadIdx=1-this.fbReadIdx,(this.splitX>.005||this.blendModeOn||this.loupeOn)&&this.leftFilterId!=="raw"&&this.leftTarget&&(this.postMat.uniforms.uFilterMode.value=Na[this.leftFilterId],this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,this.renderer.setRenderTarget(this.leftTarget),this.renderer.render(this.postScene,this.postCam),this.postMat.uniforms.uFilterMode.value=Na[this.filterId],M=this.leftTarget.texture);const C=this.callbacks.getAudioEnergy?this.callbacks.getAudioEnergy():0;if(!this.active||this.disposed)return;const T=this.hueShiftDeg*Math.PI/180;this.blitMat.uniforms.uHueShift.value=this.chromaDriftOn&&!this.reducedMotion?T+this.elapsed*.165:T,this.blitMat.uniforms.uAudioPulse.value=C,this.blitMat.uniforms.uFiltered.value=y.texture,this.blitMat.uniforms.uRawScene.value=M,this.blitMat.uniforms.uTime.value=this.elapsed,this.blitMat.uniforms.uApproach.value=b,this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=0,this.blitMat.uniforms.uBlendMode.value=0,this.blitMat.uniforms.uLoupeOn.value=0),this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=this.blendModeOn?1:0,this.blitMat.uniforms.uLoupeOn.value=this.loupeOn?1:0)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),e.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.scene.remove(this.atmosphereFx.root),this.atmosphereFx.dispose(),this.water.geometry.dispose(),this.water.dispose(),this.sceneTarget.dispose(),this.fbTargets[0].dispose(),this.fbTargets[1].dispose(),this.leftTarget?.dispose(),this.leftTarget=null,this.postGeo.dispose(),this.postMat.dispose(),this.blitMat.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}}const X=Math.PI*2,Rt="#95e3ff",Ct="#ffd397";function Re(s,e,t=0,a=X){s.beginPath(),s.arc(0,0,e,t,a),s.stroke()}function oa(s,e,t,a,i){s.globalCompositeOperation="source-over",s.globalAlpha=1,s.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",s.textAlign="center",s.fillStyle="#bceaff",s.shadowColor="#020912",s.shadowBlur=4,s.fillText(e,t,a,i)}class Vh{container;canvas;ctx;motes;smacsImg=new Image;projected=new Float32Array(32);kind="none";warmth01=.9;voiceLevel=0;lockProgress=.64;overseerPhaseLabel="01 · COLD START";width=1280;height=720;dpr=1;pointerX=.5;pointerY=.5;smoothPtrX=.5;smoothPtrY=.5;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerMoveBound=e=>{this.pointerX=Math.max(.08,Math.min(.92,e.clientX/Math.max(1,window.innerWidth))),this.pointerY=Math.max(.12,Math.min(.88,e.clientY/Math.max(1,window.innerHeight)))};constructor(e){this.container=e,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",this.canvas.style.pointerEvents="none",this.container.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=t,this.smacsImg.src=Sl;let a=14197;const i=()=>(a=1664525*a+1013904223>>>0,a/4294967296);this.motes=Array.from({length:84},()=>({x:i(),phase:i(),speed:.45+i()*.65,size:.7+Math.pow(i(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),window.addEventListener("pointermove",this.onPointerMoveBound),this.resize()}setKind(e){this.kind=e,this.canvas.style.display=e==="none"?"none":"block",this.setActive(e!=="none")}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setVoiceLevel(e){this.voiceLevel=Math.max(0,Math.min(1,e))}setLockProgress(e){this.lockProgress=Math.max(0,Math.min(1,e))}setOverseerPhaseLabel(e){this.overseerPhaseLabel=e.toUpperCase()}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),t=Math.max(1,this.container.clientHeight||window.innerHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=t,this.dpr=a,this.canvas.width=Math.round(e*a),this.canvas.height=Math.round(t*a)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const a=this.ctx,i=this.width,o=this.height;switch(a.setTransform(this.dpr,0,0,this.dpr,0,0),a.clearRect(0,0,i,o),this.kind){case"dream_motes_warm":this.drawDreamMotes(a,i,o,!1,1);break;case"dream_motes_whisper":this.drawDreamMotes(a,i,o,!1,.45);break;case"dream_motes_halo":this.drawDreamMotes(a,i,o,!0,.62);break;case"dream_motes_psychedelic":this.drawDreamPsychedelicAura(a,i,o);break;case"dream_motes_prism_veil":this.drawPrismVeil(a,i,o);break;case"dream_motes_rain_glass":this.drawDreamRainGlass(a,i,o);break;case"dream_motes_botanical_frame":this.drawDreamBotanicalFrame(a,i,o);break;case"dream_motes_robed_veil":this.drawDreamRobedVeil(a,i,o);break;case"overseer_zeiss_glass":this.drawOverseerZeissGlass(a,i,o);break;case"overseer_harmonic_scope":this.drawOverseerHarmonicScope(a,i,o);break;case"overseer_tesseract_halo":this.drawTesseract(a,i,o);break;case"overseer_orrery_rings":this.drawOverseerOrrery(a,i,o);break;case"overseer_seam_interferometer":this.drawOverseerSeamInterferometer(a,i,o);break;case"overseer_robed_echo":this.drawOverseerRobedEcho(a,i,o);break;case"sibling_quantum_ribbon":this.drawSiblingQuantumRibbon(a,i,o);break;case"sibling_light_cone":this.drawSiblingLightCone(a,i,o);break;case"sibling_gravitational_echo":this.drawSiblingGravitationalEcho(a,i,o);break;case"sky_zeiss":case"sky_solar_brass":case"sky_zeiss_brass_ticks":case"sky_zeiss_outer_ring":this.drawSkyReticle(a,i,o,this.kind);break;case"sky_microlens_jwst":this.drawSkyMicrolensJwst(a,i,o,t);break;case"sky_einstein_cross":this.drawEinsteinCross(a,i,o,t);break;case"sky_astrolabe_constellations":this.drawSkyAstrolabe(a,i,o,t);break;case"sky_spectral_prism_scanner":this.drawSkySpectralPrismScanner(a,i,o,t);break;case"sky_three_body_ephemeris":this.drawSkyThreeBodyEphemeris(a,i,o,t);break;case"instrument_zeiss":case"instrument_solar_brass":case"instrument_zeiss_brass_arc":case"instrument_cryo_frost":case"instrument_quantum_interferometer":case"instrument_pulsar_ripples":this.drawInstrumentPlate(a,i,o,this.kind);break}};drawDreamMotes(e,t,a,i,o,r){const n=this.elapsed,l=this.warmth01;if(i){const c=(.065+this.voiceLevel*.095)*(.7+.3*o),h=t*.34,m=a*.48,u=e.createRadialGradient(h,m,a*.08,h,m,a*.56);u.addColorStop(0,l>.45?`rgba(244, 186, 112, ${c.toFixed(3)})`:`rgba(136, 198, 232, ${c.toFixed(3)})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.globalCompositeOperation="screen",e.fillStyle=u,e.fillRect(0,0,t*.72,a),e.restore()}e.save(),e.globalCompositeOperation="lighter",e.fillStyle=r??(l>.45?"#ffd089":"#a8d6f0");const d=Math.max(24,Math.floor(this.motes.length*(.45+.55*o)));for(let c=0;c<d;c++){const h=this.motes[c],m=(h.phase+n*h.speed*.052)%1,u=h.x*t*.64+Math.sin(m*7+h.phase*18)*14,p=(1-m)*a*.96,f=1-Math.max(0,(u/t-.5)/.16);e.globalAlpha=Math.sin(m*Math.PI)*.32*o*Math.max(0,f),e.fillRect(u,p,h.size,h.size)}e.strokeStyle=r??(l>.45?"#ffe3b8":"#b8d8eb"),e.lineWidth=5.5;for(const[c,h]of[[t*.25,a*.63],[t*.4,a*.66]])for(let m=0;m<14;m++){const u=(n*.19+m/14)%1,p=c-u*28+Math.sin(u*9+n*1.05+c)*u*18,f=h-u*115;e.globalAlpha=.03*o*Math.sin(u*Math.PI)*(.4+.6*l),e.beginPath(),e.ellipse(p,f,4+u*12,16,.35*Math.sin(n+u*8),0,X),e.stroke()}e.restore()}drawPrismVeil(e,t,a){const i=this.elapsed,o=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),r=`rgb(${154+101*o} ${232-19*o} ${255-101*o})`,n=`rgb(${132+123*o} ${191-33*o} ${255-109*o})`;e.save(),e.beginPath(),e.rect(0,0,Math.floor(t*.64),a),e.clip(),this.drawDreamMotes(e,t,a,!1,.58,r),e.globalCompositeOperation="screen";const l=e.createLinearGradient(0,a*.83,t*.39,0);l.addColorStop(0,"transparent"),l.addColorStop(.26,n),l.addColorStop(.43,r),l.addColorStop(.51,"#fff9ee"),l.addColorStop(.62,"#c2ebf5"),l.addColorStop(.79,n),l.addColorStop(1,"transparent");for(let d=0;d<3;d++){const c=Math.sin(i*(.18+d*.03)+d*2.1),h=.025+d*.057+.021*c;for(let m=-1;m<=1;m++)e.beginPath(),e.moveTo(-t*.02,a*(.88-d*.14+m*.04)),e.bezierCurveTo(t*(h+m*.012),a*.33,t*.04,a*(h-m*.012),t*(.52-d*.06),-a*.015),e.strokeStyle=m===0?l:m<0?n:r,e.lineWidth=m===0?1:2.4,e.globalAlpha=m===0?.26+.1*c:.08,e.stroke(),e.lineWidth=a*.022,e.globalAlpha=.023+this.voiceLevel*.012,e.stroke()}e.lineCap="round";for(let d=0;d<22;d++){const c=this.motes[d],h=(c.phase+i*c.speed*.024)%1,m=t*(.02+c.x*.105+h**6*.32),u=a*(1-h)*.87,p=a*.013*c.size**2,f=c.phase*X+i*.12;e.save(),e.translate(m,u),e.fillStyle=r,e.globalAlpha=Math.sin(h*Math.PI)*.055,e.beginPath(),e.arc(0,0,p,0,X),e.fill(),e.strokeStyle=n,e.lineWidth=p*.22,Re(e,p,f-1.1,f+1.1),e.globalAlpha*=6,e.strokeStyle=r,e.lineWidth=.95,Re(e,p,f-.85,f+.55),e.restore()}e.restore()}drawDreamPsychedelicAura(e,t,a){const i=this.elapsed,o=this.warmth01,r=1+this.voiceLevel*.45;this.drawDreamMotes(e,t,a,!0,.72),e.save(),e.globalCompositeOperation="screen";const n=[[t*.16+Math.sin(i*.34)*28,a*.28+Math.cos(i*.27)*22,a*.34*r,o>.45?"rgba(188, 92, 232, 0.14)":"rgba(84, 152, 245, 0.15)"],[t*.42+Math.cos(i*.29)*24,a*.72+Math.sin(i*.31)*18,a*.32*r,o>.45?"rgba(246, 158, 86, 0.14)":"rgba(92, 214, 236, 0.14)"],[t*.28+Math.sin(i*.22+1.8)*32,a*.5+Math.cos(i*.25+.9)*26,a*.38,o>.45?"rgba(92, 206, 204, 0.085)":"rgba(148, 126, 240, 0.11)"]];for(const[l,d,c,h]of n){const m=e.createRadialGradient(l,d,c*.08,l,d,c);m.addColorStop(0,h),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.fillRect(0,0,t*.66,a)}for(let l=0;l<3;l++){e.beginPath();const d=a*(.24+l*.26);for(let h=0;h<=t*.62;h+=22){const m=h/(t*.62),u=d+Math.sin(m*5.2+i*(.38+l*.11)+l*1.7)*(24+14*this.voiceLevel);h===0?e.moveTo(h,u):e.lineTo(h,u)}const c=e.createLinearGradient(0,0,t*.62,0);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.35,o>.45?"rgba(244, 180, 122, 0.18)":"rgba(128, 212, 250, 0.18)"),c.addColorStop(.7,o>.45?"rgba(192, 114, 240, 0.14)":"rgba(148, 140, 245, 0.14)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.strokeStyle=c,e.lineWidth=1.6,e.stroke()}e.restore()}drawDreamRainGlass(e,t,a){const i=this.elapsed,o=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));e.save(),e.beginPath(),e.rect(0,0,Math.floor(t*.64),a),e.clip(),this.drawDreamMotes(e,t,a,!1,.52),e.globalCompositeOperation="screen";const r=.9+.06*Math.sin(i*4.3)+.04*Math.sin(i*7.9+1.3),n=t*.14,l=a*.74,d=a*(.44+.06*this.voiceLevel)*r,c=e.createRadialGradient(n,l,a*.03,n,l,d);c.addColorStop(0,o>.35?`rgba(255, 196, 114, ${(.16*r*o).toFixed(3)})`:`rgba(142, 204, 244, ${(.11*r).toFixed(3)})`),c.addColorStop(.55,o>.35?`rgba(218, 124, 68, ${(.065*o).toFixed(3)})`:"rgba(92, 148, 212, 0.055)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(0,0,t*.64,a);const h=e.createLinearGradient(0,0,t*.24,0);h.addColorStop(0,o>.35?"rgba(220, 198, 174, 0.085)":"rgba(164, 206, 236, 0.095)"),h.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=h,e.fillRect(0,0,t*.26,a);const m=o>.35?"#ffe7c2":"#c6ebff",u=o>.35?"rgba(255, 208, 142, 0.38)":"rgba(154, 220, 255, 0.42)";for(let p=0;p<32;p++){const f=this.motes[p],g=p%3===0?.03+f.x*.48:.02+Math.pow(f.x,1.7)*.24,v=(f.phase+i*(.028+.034*f.speed))%1,b=v*(a+90)-45,x=Math.sin(b*.022+f.phase*17)*4.5+Math.cos(b*.055+p)*1.6,w=g*t+x,y=1.4+f.size*1.45,M=Math.sin(v*Math.PI)*(1-Math.max(0,(g-.42)/.22));if(!(M<=.02)){e.strokeStyle=u,e.lineWidth=Math.max(.7,y*.36),e.globalAlpha=M*.32,e.beginPath(),e.moveTo(w,b-y*.6);for(let C=1;C<=5;C++){const T=b-C*(14+f.speed*10),z=g*t+Math.sin(T*.022+f.phase*17)*4.5+Math.cos(T*.055+p)*1.6;e.lineTo(z,T)}e.stroke(),e.globalAlpha=M*.28,e.fillStyle=m,e.beginPath(),e.ellipse(w,b,y*.82,y*1.18,0,0,X),e.fill(),e.globalAlpha=M*.72,e.fillStyle="#fff9ee",e.beginPath(),e.arc(w-y*.22,b-y*.35,Math.max(.65,y*.28),0,X),e.fill()}}for(let p=0;p<9;p++){const f=this.motes[40+p],g=t*(.04+f.x*.22),v=a*(.08+(f.phase+i*.008)%1*.54),b=a*(.014+.016*(f.size/2.6)),x=e.createRadialGradient(g,v,b*.1,g,v,b);x.addColorStop(0,o>.35?"rgba(255, 224, 174, 0.09)":"rgba(176, 228, 255, 0.09)"),x.addColorStop(.72,o>.35?"rgba(246, 174, 102, 0.06)":"rgba(128, 198, 245, 0.065)"),x.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.75+.25*Math.sin(i*.9+p*2.1),e.fillStyle=x,e.beginPath(),e.arc(g,v,b,0,X),e.fill()}e.restore()}drawDreamRobedVeil(e,t,a){this.drawDreamMotes(e,t,a,!0,.55);const i=this.elapsed,o=Math.max(0,Math.min(1,(this.warmth01-.25)/.65)),r=o>.35?"rgba(248, 194, 122,":"rgba(148, 212, 248,",n=o>.35?"rgba(20, 14, 12,":"rgba(10, 18, 30,",l=[{cx:t*.12,baseY:a*.99,scale:a*.62,phase:.4,alpha:.88},{cx:t*.515,baseY:a*.99,scale:a*.54,phase:2.3,alpha:.72}];e.save();for(const d of l){const c=Math.sin(i*.62+d.phase)*d.scale*.012,h=Math.sin(i*.85+d.phase)*d.scale*.008,m=d.cx+c,u=d.baseY-d.scale+h,p=d.scale,f=e.createRadialGradient(m,u+p*.15,p*.02,m,u+p*.18,p*.34);f.addColorStop(0,`${r} ${(.38*d.alpha).toFixed(3)})`),f.addColorStop(.5,`${r} ${(.14*d.alpha).toFixed(3)})`),f.addColorStop(1,"rgba(0,0,0,0)"),e.globalCompositeOperation="screen",e.fillStyle=f,e.beginPath(),e.arc(m,u+p*.18,p*.34,0,X),e.fill();const g=e.createLinearGradient(m,u,m,d.baseY);g.addColorStop(0,`${n} ${(.92*d.alpha).toFixed(3)})`),g.addColorStop(.72,`${n} ${(.72*d.alpha).toFixed(3)})`),g.addColorStop(.93,`${n} ${(.2*d.alpha).toFixed(3)})`),g.addColorStop(1,"rgba(0,0,0,0)"),e.globalCompositeOperation="source-over",e.fillStyle=g,e.beginPath(),e.moveTo(m,u),e.bezierCurveTo(m+p*.062,u+p*.015,m+p*.075,u+p*.11,m+p*.056,u+p*.175),e.bezierCurveTo(m+p*.145,u+p*.22,m+p*.165,u+p*.48,m+p*.195+c*.6,d.baseY),e.lineTo(m-p*.195+c*.6,d.baseY),e.bezierCurveTo(m-p*.165,u+p*.48,m-p*.145,u+p*.22,m-p*.056,u+p*.175),e.bezierCurveTo(m-p*.075,u+p*.11,m-p*.062,u+p*.015,m,u),e.closePath(),e.fill(),e.globalCompositeOperation="screen",e.strokeStyle=`${r} ${(.68*d.alpha).toFixed(3)})`,e.lineWidth=1.6,e.stroke(),e.strokeStyle=`${r} ${(.54*d.alpha).toFixed(3)})`,e.lineWidth=1.1,e.beginPath(),e.arc(m,u+p*.1,p*.105,-Math.PI*.88,-Math.PI*.12),e.stroke()}e.restore()}drawSiblingQuantumRibbon(e,t,a){const i=this.elapsed,o=t*.305,r=a*.445,n=t*.438,l=a*.365,d=.5+.5*Math.sin(i*1.15);e.save(),e.globalCompositeOperation="screen";for(let p=0;p<2;p++){const f=Math.min(t,a)*(.085+p*.036+.008*d);e.strokeStyle=p===0?"rgba(116, 226, 192, 0.38)":"rgba(244, 188, 118, 0.22)",e.lineWidth=1.1,e.setLineDash(p===0?[6,8]:[2,6]),e.save(),e.translate(n,l),e.rotate(i*(p===0?.18:-.12)),e.beginPath(),e.arc(0,0,f,0,X),e.stroke(),e.restore()}e.setLineDash([]);for(let p=-1;p<=1;p++){e.beginPath();for(let g=0;g<=64;g++){const v=g/64,b=o+(n-o)*v,x=r+(l-r)*v-Math.sin(v*Math.PI)*a*.09,w=Math.sin(v*Math.PI),y=Math.sin(v*18-i*3.2+p*1.4)*(10+14*this.voiceLevel)*w,M=b-y*.42,C=x+y*.9;g===0?e.moveTo(M,C):e.lineTo(M,C)}const f=e.createLinearGradient(o,r,n,l);f.addColorStop(0,"rgba(255, 190, 112, 0.65)"),f.addColorStop(.5,"rgba(156, 232, 214, 0.48)"),f.addColorStop(1,"rgba(110, 224, 188, 0.72)"),e.strokeStyle=f,e.lineWidth=p===0?1.8:.9,e.stroke()}const c=i*.28%1,h=o+(n-o)*c,m=r+(l-r)*c-Math.sin(c*Math.PI)*a*.09,u=e.createRadialGradient(h,m,0,h,m,22);u.addColorStop(0,"rgba(220, 255, 242, 0.92)"),u.addColorStop(.45,"rgba(118, 226, 192, 0.34)"),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.beginPath(),e.arc(h,m,22,0,X),e.fill(),e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(146, 230, 206, 0.78)",e.textAlign="center",e.fillText("14.0 LIGHT-MIN · PHASE LOCK · 1419 ⇄ 1420",(o+n)*.5,Math.min(r,l)-a*.1),e.restore()}drawSiblingLightCone(e,t,a){const i=this.elapsed,o=t*.276,r=a*.528,n=t*.438,l=a*.378,d=Math.hypot(n-o,l-r),c=Math.atan2(l-r,n-o),h=1+this.voiceLevel*.4;e.save(),e.globalCompositeOperation="screen";for(let y=0;y<5;y++){const M=(i*.17+y/5)%1,C=Math.max(8,M*d*1.38),T=Math.sin(M*Math.PI)*.34*h;e.strokeStyle=`rgba(255, 198, 122, ${T.toFixed(3)})`,e.lineWidth=1.1,e.beginPath(),e.arc(o,r,C,0,X),e.stroke();const z=(i*.17+y/5+.5)%1,k=Math.max(8,z*d*1.38),S=Math.sin(z*Math.PI)*.36*h;e.strokeStyle=`rgba(116, 232, 200, ${S.toFixed(3)})`,e.lineWidth=1.1,e.beginPath(),e.arc(n,l,k,0,X),e.stroke()}const m=(o+n)*.5,u=(r+l)*.5,p=-Math.sin(c),f=Math.cos(c),g=d*.56,v=m+p*g,b=u+f*g,x=m-p*g,w=u-f*g;e.strokeStyle="rgba(154, 218, 240, 0.28)",e.lineWidth=1,e.setLineDash([4,6]),e.beginPath(),e.moveTo(o,r),e.lineTo(v,b),e.lineTo(n,l),e.lineTo(x,w),e.closePath(),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(220, 240, 248, 0.42)",e.lineWidth=1,e.beginPath(),e.moveTo(o,r),e.lineTo(n,l),e.stroke();for(let y=0;y<=14;y++){const M=y/14,C=o+(n-o)*M,T=r+(l-r)*M,z=y===0||y===7||y===14?8:3.5;e.strokeStyle=y<=7?"rgba(255, 206, 134, 0.62)":"rgba(122, 232, 202, 0.62)",e.beginPath(),e.moveTo(C-p*z,T-f*z),e.lineTo(C+p*z,T+f*z),e.stroke()}for(const y of[1,-1]){const M=(i*.21+(y<0?.5:0))%1,C=y>0?M:1-M,T=o+(n-o)*C,z=r+(l-r)*C,k=e.createRadialGradient(T,z,0,T,z,16);k.addColorStop(0,y>0?"rgba(255, 232, 182, 0.92)":"rgba(196, 255, 236, 0.92)"),k.addColorStop(.5,y>0?"rgba(244, 174, 96, 0.32)":"rgba(98, 224, 192, 0.34)"),k.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=k,e.beginPath(),e.arc(T,z,16,0,X),e.fill()}e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#02060d",e.shadowBlur=6,e.fillStyle="rgba(255, 212, 148, 0.86)",e.fillText("PROBE 1419 · t₀",o,r+a*.175),e.fillStyle="rgba(132, 234, 206, 0.88)",e.fillText("PROBE 1420 · t₀ − 14.0m",n,l-a*.088),e.fillStyle="rgba(182, 224, 246, 0.78)",e.fillText("MINKOWSKI CAUSAL CONE · Δs² = 0 · 2.52 × 10⁸ km",m,Math.max(r+a*.225,w+20)),e.restore()}drawDreamBotanicalFrame(e,t,a){const i=this.elapsed,o=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));e.save(),e.beginPath(),e.rect(0,0,Math.floor(t*.64),a),e.clip(),this.drawDreamMotes(e,t,a,!1,.42);const r=28,n=44,l=Math.floor(t*.6),d=o>.35?`rgba(244, 206, 146, ${(.18+.16*o).toFixed(3)})`:"rgba(164, 218, 250, 0.28)";e.strokeStyle=d,e.lineWidth=1;const c=22,h=[[r,n,1,1],[l,n,-1,1],[r,a-n,1,-1],[l,a-n,-1,-1]];for(const[u,p,f,g]of h)e.beginPath(),e.moveTo(u+f*c,p),e.lineTo(u,p),e.lineTo(u,p+g*c),e.stroke();e.globalCompositeOperation="screen";const m=[{ox:t*.015,oy:a*.88,ang:-1.16,len:a*.48,leaves:9},{ox:t*.04,oy:a*.14,ang:.42,len:a*.34,leaves:7},{ox:t*.008,oy:a*.54,ang:-.52,len:a*.3,leaves:6}];for(let u=0;u<m.length;u++){const p=m[u],f=Math.sin(i*.52+u*1.9)*.045;e.save(),e.translate(p.ox,p.oy),e.rotate(p.ang+f);const g=o>.35?`rgba(232, 192, 134, ${(.16+.12*o).toFixed(3)})`:"rgba(164, 218, 248, 0.22)";e.strokeStyle=g,e.lineWidth=1.1,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(p.len*.5,-14,p.len,0),e.stroke();for(let v=1;v<=p.leaves;v++){const b=v/(p.leaves+.6),x=p.len*b,w=-56*b*(1-b)*.5,y=(18+(1-Math.abs(b-.45))*22)*(.78+.22*o);for(const M of[-1,1]){e.save(),e.translate(x,w),e.rotate(M*(.55+.12*Math.sin(i*.8+v+u)));const C=e.createLinearGradient(0,0,y,0);C.addColorStop(0,o>.35?`rgba(250, 210, 146, ${(.13*o).toFixed(3)})`:"rgba(154, 216, 255, 0.14)"),C.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=C,e.strokeStyle=g,e.lineWidth=.7,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(y*.5,M*y*.28,y,0),e.quadraticCurveTo(y*.5,-M*y*.16,0,0),e.fill(),e.stroke(),e.restore()}}e.restore()}for(let u=0;u<26;u++){const p=this.motes[u+12],g=(u%3===0?.04+p.x*.54:.02+Math.pow(p.x,1.5)*.26)*t+Math.sin(i*(.45+p.speed*.35)+p.phase*14)*18,v=(p.phase+i*.018*(.6+p.speed))%1*a,b=.28+.72*Math.pow(.5+.5*Math.sin(i*(1.8+p.speed*1.4)+u*2.3),2),x=(5+p.size*8)*(.75+.35*b),w=e.createRadialGradient(g,v,0,g,v,x);o>.35?(w.addColorStop(0,`rgba(255, 240, 194, ${(.72*b*o).toFixed(3)})`),w.addColorStop(.35,`rgba(248, 188, 102, ${(.28*b*o).toFixed(3)})`)):(w.addColorStop(0,`rgba(220, 246, 255, ${(.68*b).toFixed(3)})`),w.addColorStop(.35,`rgba(132, 206, 250, ${(.24*b).toFixed(3)})`)),w.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=w,e.beginPath(),e.arc(g,v,x,0,X),e.fill()}e.restore()}drawOverseerZeissGlass(e,t,a){const i=t*.315,o=a*.475,r=Math.min(t*.24,a*.335),n=this.elapsed;e.save(),e.translate(i,o),e.strokeStyle="rgba(154, 214, 242, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r,0,X),e.stroke(),e.save(),e.rotate(n*.035),e.strokeStyle="rgba(154, 214, 242, 0.34)",e.setLineDash([4,10]),e.beginPath(),e.arc(0,0,r*.84,0,X),e.stroke(),e.setLineDash([]),e.restore();for(let d=0;d<4;d++)e.save(),e.rotate(d*X/4),e.strokeStyle="rgba(154, 214, 242, 0.44)",e.lineWidth=1,e.beginPath(),e.moveTo(0,-r*.94),e.lineTo(0,-r*1.07),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.52)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r*1.03,-.09,.09),e.stroke(),e.restore();e.strokeStyle="rgba(168, 222, 246, 0.22)",e.lineWidth=1;for(let d=0;d<72;d++){const c=d/72*X,h=d%6===0;e.save(),e.rotate(c),e.beginPath(),e.moveTo(0,-r*.99),e.lineTo(0,-r*(h?.94:.965)),e.stroke(),e.restore()}const l=.28+this.voiceLevel*.42;e.strokeStyle="rgba(130, 214, 244, 0.62)",e.lineWidth=1.8,e.beginPath(),e.arc(0,0,r*1.06,Math.PI*.5-l,Math.PI*.5+l),e.stroke(),e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(170, 222, 244, 0.76)",e.textAlign="center",e.fillText(`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`,0,r*.76),e.fillStyle="rgba(244, 183, 112, 0.64)",e.fillText("R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419",0,r*.83),e.restore()}drawOverseerHarmonicScope(e,t,a){const i=t*.315,o=a*.475,r=Math.min(t*.255,a*.36),n=this.elapsed,l=.32+this.voiceLevel*.68;e.save(),e.translate(i,o),e.globalCompositeOperation="screen";for(let c=0;c<6;c++){const h=(c/6+n*.045)%1,m=r*(.58+h*.56),u=Math.sin(h*Math.PI),p=c%3,f=p===0?`rgba(126, 222, 248, ${(.22*u*l).toFixed(3)})`:p===1?`rgba(244, 188, 122, ${(.18*u*l).toFixed(3)})`:`rgba(178, 138, 246, ${(.16*u*l).toFixed(3)})`;e.strokeStyle=f,e.lineWidth=1+u*.9,e.beginPath(),e.arc(0,0,m,0,X),e.stroke()}const d=(c,h,m,u,p,f)=>{e.beginPath();const g=180;for(let v=0;v<=g;v++){const b=v/g*X,x=r*u*(.94+.08*Math.sin(b*3+n*1.4)*l),w=Math.sin(c*b+n*.28+m)*x,y=Math.sin(h*b-n*.22)*x*.86;v===0?e.moveTo(w,y):e.lineTo(w,y)}e.strokeStyle=p,e.lineWidth=f,e.stroke()};e.save(),e.rotate(n*.04),d(3,2,n*.16,.88,`rgba(134, 224, 250, ${(.34+.24*this.voiceLevel).toFixed(3)})`,1.3),d(5,4,-n*.19+1.1,.96,`rgba(246, 192, 126, ${(.22+.18*this.voiceLevel).toFixed(3)})`,.95),e.restore(),e.save(),e.rotate(-n*.025);for(let c=0;c<48;c++){const h=c/48*X,m=.5+.5*Math.sin(h*6+n*1.8),u=r*(.025+m*(.045+.055*this.voiceLevel));e.strokeStyle=c%2===0?`rgba(148, 226, 250, ${(.28+.34*m).toFixed(3)})`:`rgba(196, 152, 248, ${(.22+.28*m).toFixed(3)})`,e.lineWidth=c%6===0?1.5:.9,e.beginPath(),e.moveTo(Math.cos(h)*r*1.02,Math.sin(h)*r*1.02),e.lineTo(Math.cos(h)*(r*1.02+u),Math.sin(h)*(r*1.02+u)),e.stroke()}e.restore(),e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(156, 226, 248, 0.84)",e.textAlign="center",e.fillText(`NEURAL-OPTIC INTERFEROMETER · ${this.overseerPhaseLabel}`,0,r*.94),e.fillStyle="rgba(202, 174, 248, 0.72)",e.fillText(`HARMONIC LOCK 3:2 · CARRIER ${(1419.4+this.voiceLevel*.8).toFixed(1)} THz`,0,r*1.01),e.restore()}drawTesseract(e,t,a){const i=Math.min(t*.24,a*.34),o=this.elapsed,r=.72+.07*Math.sin(o*1.4)+.2*this.voiceLevel,n=.19*Math.sin(o*.31),l=.16*Math.sin(o*.23+.7),d=.14*Math.sin(o*.37-.5),c=Math.sin(n),h=Math.cos(n),m=Math.sin(l),u=Math.cos(l),p=Math.sin(d),f=Math.cos(d),g=.51+.28*Math.sin(o*.16),v=Math.sin(g),b=Math.cos(g),x=this.projected;let w=0;for(let T=0;T<16;T++){const z=T&1?1:-1,k=T&2?1:-1,S=T&4?1:-1,_=T&8?1:-1,B=z*c+_*h,$=k*m+B*u,A=2/(2-(S*p+$*f)),H=(z*h-_*c)*A,q=(k*u-B*m)*A,L=(S*f-$*p)*A,R=L*b-H*v,Z=H*b+L*v,K=(12*q-5*R)/13,j=9-(5*q+12*R)/13,ee=1/(Math.hypot(Z,K,j)+j);x[2*T]=Z*ee,x[2*T+1]=K*ee,w+=((Z*Z+K*K)*ee*ee)**8}e.save(),e.translate(t*.315,a*.475),e.globalCompositeOperation="screen";const y=i*.86/w**(1/16),M=e.createRadialGradient(0,0,0,0,0,i*.85);M.addColorStop(0,"#b992ff"),M.addColorStop(.52,"#eeeaff"),M.addColorStop(1,"#a98bff");for(let T=0;T<3;T++){const z=T===2?8:0;e.beginPath();for(let k=z;k<z+8;k++)for(let S=T===0?8:1;S<=(T===0?8:4);S*=2){if(k&S)continue;const _=k|S;e.moveTo(x[k*2]*y,x[k*2+1]*y),e.lineTo(x[_*2]*y,x[_*2+1]*y)}e.strokeStyle=T===0?M:T===1?Ct:Rt,e.globalAlpha=r*.09,e.lineWidth=4,e.stroke(),e.globalAlpha=r*(T===0?.63:.94),e.lineWidth=T===0?.85:1.15,e.stroke()}const C=e.createRadialGradient(0,0,0,0,0,8);C.addColorStop(0,"#fff"),C.addColorStop(.25,"#d7efff66"),C.addColorStop(1,"#98caff00");for(let T=0;T<16;T++)e.save(),e.translate(x[T*2]*y,x[T*2+1]*y),e.fillStyle=C,e.fillRect(-8,-8,16,16),e.fillStyle=T<8?Ct:Rt,e.beginPath(),e.arc(0,0,1.9,0,X),e.fill(),e.restore();oa(e,`4D TESSERACT PROJECTION · ${this.overseerPhaseLabel}`,0,i*.94,t*.54),e.restore()}drawOverseerOrrery(e,t,a){const i=t*.315,o=a*.475,r=Math.min(t*.25,a*.36),n=this.elapsed,l=1+this.voiceLevel*.35;e.save(),e.translate(i,o),e.globalCompositeOperation="screen";const d=[{rad:r*.54,tilt:-.22,speed:.38,color:Ct,label:"SOL"},{rad:r*.72,tilt:.18,speed:-.24,color:Rt,label:"α CENTAURI",dash:[6,8]},{rad:r*.88,tilt:-.08,speed:.15,color:Ct,label:"10.0 LY SHELL"},{rad:r*1.04,tilt:.28,speed:-.11,color:"#9cf0d4",label:"1419 ⇄ 1420",dash:[3,6]}];for(let c=0;c<d.length;c++){const h=d[c];e.save(),e.rotate(h.tilt),e.strokeStyle=h.color,e.globalAlpha=.24+(c===2?.14:0),e.lineWidth=c===2?1.3:.9,h.dash&&e.setLineDash(h.dash),e.beginPath(),e.ellipse(0,0,h.rad,h.rad*(.48+c*.13),0,0,X),e.stroke(),e.setLineDash([]);const m=n*h.speed+c*1.7,u=Math.cos(m)*h.rad,p=Math.sin(m)*h.rad*(.48+c*.13),f=e.createRadialGradient(u,p,0,u,p,9*l);f.addColorStop(0,"#fff9ee"),f.addColorStop(.45,h.color),f.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.82,e.fillStyle=f,e.beginPath(),e.arc(u,p,9*l,0,X),e.fill(),e.globalAlpha=.62,e.font="500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=h.color,e.textAlign="left",e.fillText(h.label,u+9,p+3),e.restore()}e.strokeStyle="rgba(154, 214, 242, 0.34)",e.lineWidth=.9;for(let c=0;c<24;c++){const h=c/24*X;e.save(),e.rotate(h),e.beginPath(),e.moveTo(0,-r*1.07),e.lineTo(0,-r*(c%6===0?1.13:1.095)),e.stroke(),e.restore()}oa(e,`EPHEMERIS ORRERY · 41,802 YR · ${this.overseerPhaseLabel}`,0,r*.96,t*.56),e.restore()}drawOverseerSeamInterferometer(e,t,a){const i=this.elapsed,o=t*.315,r=a*.5,n=Math.min(t*.28,a*.4),l=1+this.voiceLevel*.52;e.save(),e.translate(o,r),e.globalCompositeOperation="screen",e.strokeStyle="rgba(154, 218, 250, 0.30)",e.lineWidth=1,Re(e,n*1.02),e.strokeStyle="rgba(248, 206, 146, 0.22)",Re(e,n*.94);for(let u=0;u<72;u++){const p=u/72*X+i*.015,f=u%3===0,g=n*(f?.955:.985),v=n*1.02;e.strokeStyle=f?"rgba(255, 214, 152, 0.52)":"rgba(148, 216, 250, 0.28)",e.lineWidth=f?1.1:.7,e.beginPath(),e.moveTo(Math.cos(p)*g,Math.sin(p)*g),e.lineTo(Math.cos(p)*v,Math.sin(p)*v),e.stroke()}for(let u=0;u<5;u++){const p=(u-2)*(10+4*Math.sin(i*1.35+u*.8))*l,f=(.34-Math.abs(u-2)*.09)*Math.min(1.25,l);e.strokeStyle=u%2===0?`rgba(146, 224, 255, ${f.toFixed(3)})`:`rgba(255, 208, 138, ${f.toFixed(3)})`,e.lineWidth=u===2?1.2:.85,e.beginPath(),e.moveTo(-n*.88,p-n*.24),e.quadraticCurveTo(0,p*.35,n*.88,p+n*.24),e.stroke()}const d=i*.28-.6;e.strokeStyle="rgba(255, 214, 146, 0.78)",e.lineWidth=2,Re(e,n*1.02,d-.16,d+.16);const c=Math.cos(d)*n*1.02,h=Math.sin(d)*n*1.02,m=e.createRadialGradient(c,h,0,c,h,14);m.addColorStop(0,"rgba(255, 244, 216, 0.92)"),m.addColorStop(.5,"rgba(136, 218, 255, 0.34)"),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.beginPath(),e.arc(c,h,14,0,X),e.fill(),oa(e,`SEAM INTERFEROMETER · 41,802 YR · ${this.overseerPhaseLabel}`,0,n*1.12,t*.56),e.restore()}drawSkySpectralPrismScanner(e,t,a,i){this.drawSkyReticle(e,t,a,"sky_zeiss_brass_ticks");const o=1-Math.exp(-8*i);this.smoothPtrX+=(this.pointerX-this.smoothPtrX)*o,this.smoothPtrY+=(this.pointerY-this.smoothPtrY)*o;const r=this.elapsed,n=this.smoothPtrX*t,l=this.smoothPtrY*a,d=Math.min(t,a)*.135;e.save(),e.translate(n,l),e.globalCompositeOperation="screen",e.strokeStyle="rgba(154, 220, 252, 0.62)",e.lineWidth=1.15,Re(e,d),e.strokeStyle="rgba(255, 214, 148, 0.38)",e.lineWidth=.8,Re(e,d*1.14,r*.2,r*.2+1.4),Re(e,d*1.14,r*.2+Math.PI,r*.2+Math.PI+1.4),e.save(),e.rotate(r*.14),e.strokeStyle="rgba(232, 246, 255, 0.56)",e.lineWidth=1,e.beginPath();for(let v=0;v<3;v++){const b=v/3*X-Math.PI/2,x=Math.cos(b)*d*.42,w=Math.sin(b)*d*.42;v===0?e.moveTo(x,w):e.lineTo(x,w)}e.closePath(),e.stroke(),e.restore();const c=d*1.85;for(const v of[-1,1]){const b=e.createLinearGradient(0,0,v*c,0);b.addColorStop(0,"rgba(255, 244, 220, 0.34)"),b.addColorStop(.24,"rgba(130, 186, 255, 0.26)"),b.addColorStop(.46,"rgba(98, 232, 198, 0.22)"),b.addColorStop(.68,"rgba(255, 206, 118, 0.22)"),b.addColorStop(.86,"rgba(242, 102, 128, 0.14)"),b.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=b,e.beginPath(),e.moveTo(v*d*.24,-4),e.lineTo(v*c,-d*.22),e.lineTo(v*c,d*.22),e.lineTo(v*d*.24,4),e.closePath(),e.fill()}const h=Math.min(220,d*2.35),m=9,u=-h*.5,p=d+16,f=e.createLinearGradient(u,0,u+h,0);f.addColorStop(0,"rgba(116, 86, 238, 0.85)"),f.addColorStop(.22,"rgba(72, 168, 255, 0.88)"),f.addColorStop(.45,"rgba(92, 234, 186, 0.88)"),f.addColorStop(.68,"rgba(255, 214, 110, 0.90)"),f.addColorStop(.88,"rgba(248, 108, 92, 0.86)"),f.addColorStop(1,"rgba(170, 56, 88, 0.72)"),e.globalCompositeOperation="source-over",e.fillStyle="rgba(6, 10, 18, 0.76)",e.fillRect(u-3,p-3,h+6,m+6),e.fillStyle=f,e.fillRect(u,p,h,m);const g=[.11,.21,.36,.58,.78,.91];e.fillStyle="rgba(4, 7, 14, 0.88)";for(const v of g){const b=u+h*((v+.015*Math.sin(r*.6+v*9))%1);e.fillRect(b,p,1.5,m)}e.strokeStyle="rgba(186, 228, 248, 0.46)",e.lineWidth=.8,e.strokeRect(u-3,p-3,h+6,m+6),oa(e,"SPECTRAL GRATING · 400 nm — 1420 nm HI",0,p+m+15,h+40),e.restore()}drawOverseerRobedEcho(e,t,a){this.drawOverseerZeissGlass(e,t,a);const i=this.elapsed,o=.42+.36*Math.sin(i*.72)+this.voiceLevel*.22,r=[{cx:t*.085,baseY:a*.96,s:a*.44,ph:.3},{cx:t*.47,baseY:a*.96,s:a*.36,ph:2.1}];e.save();for(const n of r){const l=n.cx+Math.sin(i*.55+n.ph)*6,d=n.baseY-n.s,c=n.s,h=e.createLinearGradient(l,d,l,n.baseY);h.addColorStop(0,`rgba(142, 212, 248, ${(.22*o).toFixed(3)})`),h.addColorStop(.55,`rgba(244, 186, 118, ${(.12*o).toFixed(3)})`),h.addColorStop(1,"rgba(0,0,0,0)"),e.globalCompositeOperation="screen",e.strokeStyle=h,e.lineWidth=1.4,e.beginPath(),e.moveTo(l,d),e.bezierCurveTo(l+c*.06,d+c*.02,l+c*.072,d+c*.11,l+c*.052,d+c*.18),e.bezierCurveTo(l+c*.14,d+c*.23,l+c*.16,d+c*.5,l+c*.18,n.baseY),e.moveTo(l,d),e.bezierCurveTo(l-c*.06,d+c*.02,l-c*.072,d+c*.11,l-c*.052,d+c*.18),e.bezierCurveTo(l-c*.14,d+c*.23,l-c*.16,d+c*.5,l-c*.18,n.baseY),e.stroke(),e.strokeStyle=`rgba(164, 224, 255, ${(.28*o).toFixed(3)})`,e.lineWidth=.85,e.beginPath(),e.arc(l,d+c*.1,c*.095,-Math.PI*.86,-Math.PI*.14),e.stroke()}e.restore()}drawSkyThreeBodyEphemeris(e,t,a,i){const o=1-Math.exp(-i*7.5);this.smoothPtrX+=(this.pointerX-this.smoothPtrX)*o,this.smoothPtrY+=(this.pointerY-this.smoothPtrY)*o;const r=this.elapsed,n=this.smoothPtrX*t,l=this.smoothPtrY*a,d=Math.min(t,a)*.175;e.save(),e.translate(n,l),e.globalCompositeOperation="screen",e.strokeStyle="rgba(156, 212, 248, 0.34)",e.lineWidth=.9,Re(e,d*1.18),e.setLineDash([4,7]),Re(e,d*.82),e.setLineDash([]);const c=[{col:"#ffd28a",fx:.72,fy:1.08,ph:0,rad:4.5},{col:"#ff7a52",fx:1.14,fy:.64,ph:2.09,rad:3.6},{col:"#84d8ff",fx:.88,fy:1.32,ph:4.18,rad:4}],h=[];for(const u of c){e.strokeStyle=u.col,e.globalAlpha=.28,e.lineWidth=1,e.beginPath();for(let g=0;g<=48;g++){const v=r-g/48*3.8,b=Math.cos(v*u.fx+u.ph)*d*.88+Math.sin(v*u.fy*.5)*d*.22,x=Math.sin(v*u.fy+u.ph)*d*.64;g===0?e.moveTo(b,x):e.lineTo(b,x)}e.stroke();const p=Math.cos(r*u.fx+u.ph)*d*.88+Math.sin(r*u.fy*.5)*d*.22,f=Math.sin(r*u.fy+u.ph)*d*.64;h.push([p,f]),e.globalAlpha=.94,e.fillStyle=u.col,e.beginPath(),e.arc(p,f,u.rad,0,X),e.fill(),e.globalAlpha=.34,e.beginPath(),e.arc(p,f,u.rad*2.8,0,X),e.fill()}e.globalAlpha=.45,e.strokeStyle=Ct,e.lineWidth=1,e.beginPath(),e.moveTo(h[0][0],h[0][1]),e.lineTo(h[1][0],h[1][1]),e.lineTo(h[2][0],h[2][1]),e.closePath(),e.stroke();const m=Math.max(0,1-Math.abs(Math.sin(r*.55)));oa(e,`3-BODY SYZYGY EPHEMERIS · CHAOS INDEX ${(m*100).toFixed(0)}%`,0,d*1.18+20,260),e.restore()}drawSiblingGravitationalEcho(e,t,a){const i=this.elapsed,o=t*.276,r=a*.528,n=t*.438,l=a*.378,d=(o+n)*.5,c=(r+l)*.5,h=Math.hypot(n-o,l-r),m=Math.atan2(l-r,n-o),u=1+this.voiceLevel*.48;e.save(),e.globalCompositeOperation="screen",e.save(),e.translate(d,c),e.rotate(m);for(let v=0;v<6;v++){const b=(i*.14+v/6)%1,x=h*(.28+b*1.15),w=x*(.48+.16*Math.sin(i*.7+v)),y=Math.sin(b*Math.PI)*.28*u;e.strokeStyle=v%2===0?`rgba(255, 206, 134, ${y.toFixed(3)})`:`rgba(118, 232, 206, ${y.toFixed(3)})`,e.lineWidth=1.05,e.beginPath(),e.ellipse(0,0,x,w,0,0,X),e.stroke()}for(let v=0;v<3;v++){const b=2+v*1,x=(14+v*9)*(.75+.25*u);e.strokeStyle=v===0?"rgba(255, 214, 146, 0.52)":v===1?"rgba(116, 236, 204, 0.54)":"rgba(176, 218, 255, 0.34)",e.lineWidth=v===2?.9:1.3,e.beginPath();for(let w=0;w<=64;w++){const y=w/64,M=Math.sin(y*Math.PI),C=(y-.5)*h,T=Math.sin(y*X*b-i*(1.8+v*.45)+v*1.2)*x*M;w===0?e.moveTo(C,T):e.lineTo(C,T)}e.stroke()}e.restore();const p=Math.min(340,t*.34),f=t*.06,g=a*.8;e.strokeStyle="rgba(164, 214, 234, 0.26)",e.lineWidth=1,e.beginPath(),e.moveTo(f,g),e.lineTo(f+p,g),e.stroke();for(let v=0;v<2;v++){e.strokeStyle=v===0?"rgba(255, 208, 136, 0.72)":"rgba(116, 234, 204, 0.76)",e.lineWidth=1.25,e.beginPath();for(let b=0;b<=80;b++){const x=b/80,w=Math.sin(x*Math.PI),y=x*16-i*(v===0?3.2:-2.8),C=Math.sin(y)*Math.cos(y*.37+v*1.4)*16*w*u,T=f+x*p,z=g+C;b===0?e.moveTo(T,z):e.lineTo(T,z)}e.stroke()}e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(176, 224, 240, 0.78)",e.textAlign="left",e.fillText("1419 ↔ 1420 · GRAVITATIONAL PHASE ECHO · Δt = 14m 00s",f,g+26),e.restore()}drawSkyReticle(e,t,a,i){const o=t*.5,r=a*.5,n=Math.min(t,a)*.38,l=e.createRadialGradient(o,r,n*.65,o,r,Math.hypot(t,a)*.56);if(l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,i==="sky_solar_brass"?"rgba(14,8,3,0.62)":"rgba(2,6,14,0.58)"),e.fillStyle=l,e.fillRect(0,0,t,a),e.save(),e.translate(o,r),i==="sky_zeiss"||i==="sky_zeiss_brass_ticks"||i==="sky_zeiss_outer_ring"){if(e.strokeStyle="rgba(186, 218, 242, 0.28)",e.lineWidth=1,e.beginPath(),e.arc(0,0,n*.55,0,X),e.stroke(),e.setLineDash([2,8]),e.beginPath(),e.arc(0,0,n*.78,0,X),e.stroke(),e.setLineDash([]),e.fillStyle="#ebb062",e.beginPath(),e.arc(0,0,2.2,0,X),e.fill(),i==="sky_zeiss_brass_ticks"){e.strokeStyle="rgba(244, 183, 112, 0.85)",e.lineWidth=2;for(let d=0;d<4;d++)e.save(),e.rotate(d*X/4),e.beginPath(),e.moveTo(0,-n*.74),e.lineTo(0,-n*.85),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.34)",e.lineWidth=1,e.beginPath(),e.arc(0,0,10,0,X),e.stroke()}else if(i==="sky_zeiss_outer_ring"){e.strokeStyle="rgba(244, 183, 112, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,n*1.02,0,X),e.stroke(),e.fillStyle="#f4c486";for(let d=0;d<180;d++){const c=d/180*X,h=d%15===0,m=d%5===0,u=h?11:m?6:3;e.globalAlpha=h?.52:m?.28:.13,e.save(),e.rotate(c),e.fillRect(-.5,-n*1.02-u,h?1.3:.8,u),e.restore()}e.globalAlpha=1}}else if(i==="sky_solar_brass"){e.strokeStyle="rgba(255, 222, 172, 0.42)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,n,0,X),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.25)",e.beginPath(),e.arc(0,0,n*1.07,0,X),e.stroke(),e.fillStyle="#ffdfae";for(let d=0;d<180;d++){const c=d/180*X,h=d%15===0,m=d%5===0,u=h?15:m?9:4.5;e.globalAlpha=h?.85:m?.52:.24,e.save(),e.rotate(c),e.fillRect(-.7,-n*1.01-u,h?1.6:1,u),e.restore()}e.globalAlpha=.88,e.strokeStyle="#f4b770",e.lineWidth=2.4;for(let d=0;d<4;d++)e.save(),e.rotate(d*X/4),e.beginPath(),e.moveTo(0,-n*.94),e.lineTo(0,-n*1.12),e.stroke(),e.restore()}e.restore()}followPointer(e){const t=1-Math.exp(-5.5*e);this.smoothPtrX+=(this.pointerX-this.smoothPtrX)*t,this.smoothPtrY+=(this.pointerY-this.smoothPtrY)*t}drawEinsteinCross(e,t,a,i){this.followPointer(i);const o=t*this.smoothPtrX,r=a*this.smoothPtrY,n=Math.min(t,a)*.19,l=this.elapsed;e.save(),e.translate(o,r),e.globalCompositeOperation="screen",e.strokeStyle=Rt,e.lineWidth=.9,e.globalAlpha=.35,Re(e,n);for(let g=0;g<180;g++){const v=g%15===0,b=g%5===0;e.fillStyle=v?Ct:Rt,e.globalAlpha=v?.9:b?.55:.28,e.fillRect(-.5,n,v?1.4:.9,n*(v?.087:b?.053:.024)),e.rotate(X/180)}e.save(),e.rotate(.16+.08*Math.sin(l*.25));const d=n*.32,c=e.createLinearGradient(-d,0,d,0);c.addColorStop(0,Ct),c.addColorStop(.5,Rt),c.addColorStop(1,Ct),e.strokeStyle=c,e.beginPath();for(let g=0;g<=128;g++){const v=g*X/128;e.lineTo(d*Math.cos(v)**3,d*Math.sin(v)**3)}e.closePath(),e.lineWidth=3.5,e.globalAlpha=.12,e.stroke(),e.lineWidth=1,e.globalAlpha=.86,e.stroke();const h=e.createLinearGradient(0,-n*.2,0,n*.2);h.addColorStop(0,"#9ccaff00"),h.addColorStop(.36,Rt),h.addColorStop(.5,"#fffefa"),h.addColorStop(.64,Ct),h.addColorStop(1,"#ffb18300");const m=e.createRadialGradient(0,0,0,0,0,n*.16);m.addColorStop(0,"#fff"),m.addColorStop(.12,"#fffae8"),m.addColorStop(.35,"#a3e6ff5e"),m.addColorStop(1,"#9cafff00");for(let g=0;g<4;g++){const v=n*(g%2?.59:.66),b=.4+.05*Math.sin(l*.75+g*1.5);e.strokeStyle=h,e.globalAlpha=.19,e.lineWidth=n*.075,Re(e,v,-b,b),e.lineWidth=2,e.globalAlpha=.92,e.stroke(),e.globalAlpha=.38,e.lineWidth=.85,e.strokeStyle=g%2?Rt:"#bc9aff",Re(e,v+3.2,-b,b*.64),e.strokeStyle=Ct,Re(e,v-3.2,-b*.64,b),e.save(),e.translate(v,0),e.globalAlpha=1,e.fillStyle=m,e.fillRect(-n*.16,-n*.16,n*.32,n*.32),e.globalAlpha=.48,e.fillStyle="#fff",e.fillRect(-n*.105,-.5,n*.21,1),e.restore(),e.rotate(X/4)}e.restore();const u=Math.min(163,t*.47),p=Math.max(u,Math.min(t-u,o))-o,f=r+n*1.1+24>a?-n*1.1-10:n*1.1+18;oa(e,"EINSTEIN CROSS CAUSTIC · θ_E = 1.42″ · QUAD-IMAGE LOCK",p,f,u*2),e.restore()}drawSkyMicrolensJwst(e,t,a,i){this.drawSkyReticle(e,t,a,"sky_zeiss_brass_ticks"),this.followPointer(i);const o=this.smoothPtrX*t,r=this.smoothPtrY*a,n=this.elapsed,l=Math.min(t,a)*.145;e.save(),e.translate(o,r),e.globalCompositeOperation="screen";const d=[[l*.96,"rgba(255, 168, 102, 0.34)",2.4],[l*1,"rgba(156, 226, 255, 0.56)",1.5],[l*1.04,"rgba(196, 134, 255, 0.32)",2.2]];for(const[m,u,p]of d)e.strokeStyle=u,e.lineWidth=p,e.beginPath(),e.arc(0,0,m+Math.sin(n*1.4+m*.04)*1.8,0,X),e.stroke();for(let m=0;m<2;m++){const u=n*.22+m*Math.PI+.5;e.strokeStyle=m===0?"rgba(255, 224, 166, 0.72)":"rgba(146, 226, 255, 0.68)",e.lineWidth=2.6,e.lineCap="round",e.beginPath(),e.arc(0,0,l*1.01,u-.36,u+.36),e.stroke()}e.lineCap="butt";const c=l*1.55;for(let m=0;m<6;m++){e.save(),e.rotate(m*Math.PI/3+n*.04);const u=e.createLinearGradient(-c,0,c,0);u.addColorStop(0,"rgba(120, 200, 255, 0)"),u.addColorStop(.32,"rgba(148, 220, 255, 0.26)"),u.addColorStop(.5,"rgba(255, 236, 198, 0.85)"),u.addColorStop(.68,"rgba(255, 178, 112, 0.26)"),u.addColorStop(1,"rgba(255, 160, 100, 0)"),e.strokeStyle=u,e.lineWidth=m%2===0?1.5:1,e.beginPath(),e.moveTo(-c,0),e.lineTo(c,0),e.stroke(),e.restore()}const h=e.createRadialGradient(0,0,0,0,0,26);h.addColorStop(0,"rgba(255, 248, 230, 0.85)"),h.addColorStop(.4,"rgba(156, 224, 255, 0.24)"),h.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=h,e.beginPath(),e.arc(0,0,26,0,X),e.fill(),e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(182, 228, 250, 0.78)",e.textAlign="center",e.fillText("θ_E = 1.42″ · LENSING FOCUS",0,l+18),e.restore()}drawInterferometer(e,t){const a=this.elapsed,i=1-this.warmth01,o=a*.065+.04*Math.sin(a*.86);e.globalCompositeOperation="screen";const r=e.createRadialGradient(0,0,t*.74,0,0,t*1.12);r.addColorStop(0,"#78caff00"),r.addColorStop(.7,"#73beff26"),r.addColorStop(.79,"#bfdeff40"),r.addColorStop(1,"#8799ff00"),e.fillStyle=r,e.fillRect(-t*1.12,-t*1.12,t*2.24,t*2.24);for(let n=0;n<16;n++){const l=(n/16+o)%1,d=Math.sin(l*Math.PI)**2,c=t*Math.sqrt(.48+.57*l);e.strokeStyle=n%2?Ct:Rt,e.globalAlpha=d*(n%2?.29:.48),e.lineWidth=n%2?.85:1.15,Re(e,c),e.lineWidth=t*.016,e.globalAlpha*=.24,e.stroke()}e.globalAlpha=.72,e.strokeStyle=Rt,e.lineWidth=1.25,Re(e,t*1.03),e.globalAlpha=.32,e.lineWidth=.8,Re(e,t*1.075);for(let n=0;n<2;n++){e.save(),e.rotate(n*X/4);const l=n?Ct:Rt;e.fillStyle=l,e.globalAlpha=.34,e.fillRect(-t*1.05,-.5,2.1*t,1),e.strokeStyle=l;for(let d=0;d<2;d++){e.rotate(Math.PI),e.lineWidth=2.2,e.globalAlpha=.9,Re(e,t*1.05,-.055,.055);const c=(a*.24+n*.25)%1;e.globalAlpha=Math.sin(c*Math.PI)*.84,e.fillRect(t*c,-1,t*.05,2)}e.restore()}e.fillStyle="#e0f9ff";for(let n=0;n<60;n++){const l=this.motes[n],d=(.5+.5*Math.sin(a*l.speed*1.8+X*l.phase))**4,c=t*(.005+.014*i)*l.size*(.6+d);e.save(),e.rotate((n+l.x)*X/60),e.translate(0,t*(1.025+.05*l.phase)),e.globalAlpha=(.24+.74*i)*(.28+.72*d),e.beginPath();for(let h=0;h<12;h++){const m=c*(h%2?.13:h%6?.58:1);e.lineTo(Math.cos(h*X/12)*m,Math.sin(h*X/12)*m)}e.fill(),e.restore()}oa(e,"MICHELSON CRYO-INTERFEROMETER · Δφ LOCK · SMACS 0723",0,t*1.17,this.width*.7)}drawSkyAstrolabe(e,t,a,i){const o=this.elapsed,r=1-Math.exp(-8*i);this.smoothPtrX+=(this.pointerX-this.smoothPtrX)*r,this.smoothPtrY+=(this.pointerY-this.smoothPtrY)*r;const n=t*.5,l=a*.5,d=Math.min(t,a)*.42,c=this.smoothPtrX*t,h=this.smoothPtrY*a,m=e.createRadialGradient(n,l,d*.7,n,l,Math.hypot(t,a)*.56);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(1,"rgba(2, 6, 14, 0.54)"),e.fillStyle=m,e.fillRect(0,0,t,a),e.save(),e.translate(n,l),e.globalCompositeOperation="screen",e.strokeStyle="rgba(244, 196, 128, 0.34)",e.lineWidth=1.1,Re(e,d),e.strokeStyle="rgba(154, 214, 242, 0.24)",Re(e,d*.94);for(let p=0;p<72;p++){const f=p/72*X,g=p%3===0;e.save(),e.rotate(f),e.strokeStyle=g?"rgba(244, 196, 128, 0.58)":"rgba(154, 214, 242, 0.24)",e.lineWidth=g?1.2:.7,e.beginPath(),e.moveTo(0,-d*.94),e.lineTo(0,-d*(g?1.03:.99)),e.stroke(),e.restore()}e.save(),e.rotate(o*.032),e.strokeStyle="rgba(246, 194, 118, 0.42)",e.lineWidth=1.4,e.beginPath(),e.arc(d*.14,-d*.08,d*.64,0,X),e.stroke(),e.strokeStyle="rgba(140, 216, 248, 0.28)",e.setLineDash([4,8]),e.beginPath(),e.arc(-d*.12,d*.1,d*.48,0,X),e.stroke(),e.setLineDash([]);for(let p=-2;p<=2;p++)e.strokeStyle="rgba(162, 216, 244, 0.14)",e.lineWidth=.85,e.beginPath(),e.ellipse(0,0,d*.92,Math.max(12,d*(.18+Math.abs(p)*.19)),p*Math.PI/9,0,X),e.stroke();const u=[];for(let p=0;p<14;p++){const f=this.motes[p*3],g=p/14*X+f.phase*.45,v=d*(.24+.62*f.x),b=Math.cos(g)*v,x=Math.sin(g)*v;u.push([b,x]);const w=n+b*Math.cos(o*.032)-x*Math.sin(o*.032),y=l+b*Math.sin(o*.032)+x*Math.cos(o*.032),M=Math.max(0,1-Math.hypot(w-c,y-h)/(d*.72)),C=e.createRadialGradient(b,x,0,b,x,7+M*10);C.addColorStop(0,M>.2?"rgba(255, 232, 178, 0.92)":"rgba(182, 230, 255, 0.68)"),C.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=C,e.beginPath(),e.arc(b,x,7+M*10,0,X),e.fill()}for(let p=0;p<u.length;p++){const[f,g]=u[p],[v,b]=u[(p+1)%u.length];e.strokeStyle=p%2===0?"rgba(244, 198, 128, 0.22)":"rgba(136, 214, 248, 0.20)",e.lineWidth=.85,e.beginPath(),e.moveTo(f,g),e.lineTo(v,b),e.stroke()}e.restore(),oa(e,"CELESTIAL ASTROLABE RETE · EPOCH J43828 · RA / DEC LOCK",0,-d*.84,t*.62),e.restore()}drawPulsarRipples(e,t){const a=this.elapsed,i=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),o=i>.35?"rgba(244, 176, 108, 0.38)":"rgba(126, 216, 255, 0.42)";e.save(),e.globalCompositeOperation="screen";for(let r=0;r<4;r++){const n=(a*.26+r*.25)%1,l=t*(.98+n*.28),d=.055*Math.sin(a*2.2+r*1.5),c=Math.sin(n*Math.PI)*.55;e.save(),e.rotate(a*.12+r*.4),e.scale(1+d,1-d),e.strokeStyle=o,e.globalAlpha=c,e.lineWidth=1.3,Re(e,l),e.restore()}e.save(),e.rotate(a*.42);for(let r=0;r<2;r++){e.rotate(Math.PI);for(const[n,l]of[[.24,.28],[.14,.48],[.06,.75]]){const d=e.createRadialGradient(0,0,t*.98,0,0,t*1.36);d.addColorStop(0,i>.35?`rgba(255, 212, 142, ${(.34*l).toFixed(3)})`:`rgba(146, 228, 255, ${(.36*l).toFixed(3)})`),d.addColorStop(.55,`rgba(176, 148, 255, ${(.14*l).toFixed(3)})`),d.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=d,e.beginPath(),e.arc(0,0,t*1.36,-n,n),e.arc(0,0,t*1.01,n,-n,!0),e.closePath(),e.fill()}}e.restore(),e.strokeStyle="rgba(196, 228, 248, 0.46)",e.lineWidth=1.2,Re(e,t*1.03),e.strokeStyle=i>.35?"#ffc478":"#94e2ff",e.lineWidth=3,e.lineCap="round",Re(e,t*1.09,-Math.PI/2,-Math.PI/2+X*this.lockProgress),e.lineCap="butt";for(let r=0;r<36;r++){const n=r/36*X,l=Math.pow(.5+.5*Math.cos(n-a*.42*2),8);e.save(),e.rotate(n),e.fillStyle=l>.4?"#fff4d8":"rgba(164, 218, 246, 0.55)",e.globalAlpha=.25+.72*l,e.fillRect(-.8,-t*1.06,1.6,5+l*8),e.restore()}e.restore(),oa(e,"PULSAR SYNCHROTRON · QUADRUPOLE GW STRAIN h₊ / hₓ · SMACS 0723",0,t*1.18,this.width*.72)}drawInstrumentPlate(e,t,a,i){const o=t*.62,r=a*.5,n=Math.min(t*.32,a*.4),l=this.elapsed;e.fillStyle="#04070d",e.fillRect(0,0,t,a),e.save(),e.translate(o,r),e.save(),e.beginPath(),e.arc(0,0,n,0,X),e.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&e.drawImage(this.smacsImg,-n*1.08,-n*1.08,n*2.16,n*2.16),i!=="instrument_quantum_interferometer"&&(e.strokeStyle=i==="instrument_solar_brass"?"rgba(244, 196, 128, 0.52)":"rgba(186, 222, 246, 0.46)",e.lineWidth=1.4,Re(e,n*.72),Re(e,n*.42));const d=e.createRadialGradient(0,0,n*.62,0,0,n*1.02);if(d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(2,6,12,0.78)"),e.fillStyle=d,e.fillRect(-n,-n,n*2,n*2),e.restore(),i==="instrument_quantum_interferometer")this.drawInterferometer(e,n);else if(i==="instrument_pulsar_ripples")this.drawPulsarRipples(e,n);else if(i==="instrument_zeiss")e.strokeStyle="rgba(200, 224, 244, 0.42)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,n*1.03,0,X),e.stroke(),e.strokeStyle="rgba(235, 176, 98, 0.78)",e.lineWidth=2.2,e.setLineDash([42,16,10,18]),e.save(),e.rotate(l*.06),e.beginPath(),e.arc(0,0,n*1.08,0,X),e.stroke(),e.restore(),e.setLineDash([]);else if(i==="instrument_zeiss_brass_arc"){e.strokeStyle="rgba(196, 226, 246, 0.45)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,n*1.025,0,X),e.stroke(),e.strokeStyle="rgba(196, 226, 246, 0.24)",e.setLineDash([28,12,8,14]),e.save(),e.rotate(l*.05),e.beginPath(),e.arc(0,0,n*1.065,0,X),e.stroke(),e.restore(),e.setLineDash([]),e.strokeStyle="rgba(196, 226, 246, 0.5)",e.lineWidth=1;for(let c=0;c<4;c++)e.save(),e.rotate(c*X/4),e.beginPath(),e.moveTo(0,-n*.99),e.lineTo(0,-n*1.13),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.18)",e.lineWidth=2.6,e.beginPath(),e.arc(0,0,n*1.11,0,X),e.stroke(),e.strokeStyle="#ffbe70",e.lineWidth=3.4,e.lineCap="round",e.beginPath(),e.arc(0,0,n*1.11,-Math.PI/2,-Math.PI/2+X*this.lockProgress),e.stroke(),e.lineCap="butt"}else if(i==="instrument_cryo_frost"){const c=1-this.warmth01,h=1+.014*Math.sin(l*.85);e.save(),e.globalCompositeOperation="screen";const m=e.createRadialGradient(0,0,n*.92,0,0,n*1.24*h);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(.45,c>.35?"rgba(130, 214, 255, 0.32)":"rgba(244, 186, 118, 0.24)"),m.addColorStop(.68,"rgba(196, 152, 255, 0.16)"),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.beginPath(),e.arc(0,0,n*1.24*h,0,X),e.fill();const u=e.createRadialGradient(0,0,n*(1.02-.24*c),0,0,n*1.04);u.addColorStop(0,"rgba(180, 232, 255, 0)"),u.addColorStop(.62,`rgba(148, 214, 252, ${(.04+.14*c).toFixed(3)})`),u.addColorStop(1,`rgba(214, 244, 255, ${(.14+.34*c).toFixed(3)})`),e.fillStyle=u,e.beginPath(),e.arc(0,0,n*1.03,0,X),e.fill();const p=72,f=n*(.03+.22*c);for(let g=0;g<p;g++){const v=Math.sin(g*12.9898)*43758.5453,b=v-Math.floor(v),x=g/p*X+(b-.5)*.06,w=f*(.28+.72*Math.pow(b,1.4)),y=(b-.5)*w*.38;e.save(),e.rotate(x);const M=(.14+.42*c)*(.45+.55*b);if(e.strokeStyle=c>.3?`rgba(196, 238, 255, ${M.toFixed(3)})`:`rgba(248, 212, 162, ${(M*.75).toFixed(3)})`,e.lineWidth=g%4===0?1.15:.65,e.beginPath(),e.moveTo(0,-n*1.015),e.quadraticCurveTo(y,-n*1.015+w*.52,y*.6,-n*1.015+w),e.stroke(),c>.22&&w>n*.065){e.lineWidth=.55;for(let C=1;C<=3;C++){const T=C*.24,z=-n*1.015+w*T,k=y*T,S=w*(.34-C*.075);e.beginPath(),e.moveTo(k,z),e.lineTo(k+S*.72,z+S*.68),e.moveTo(k,z),e.lineTo(k-S*.72,z+S*.68),e.stroke()}}e.restore()}for(const g of[-1,1]){const v=g*n*1.09*h,b=e.createRadialGradient(v,0,0,v,0,n*.22);b.addColorStop(0,c>.35?"rgba(196, 240, 255, 0.72)":"rgba(255, 214, 152, 0.52)"),b.addColorStop(.5,"rgba(164, 134, 255, 0.16)"),b.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=b,e.beginPath(),e.arc(v,0,n*.22,0,X),e.fill()}e.restore(),e.strokeStyle=c>.35?"rgba(162, 224, 255, 0.72)":"rgba(244, 194, 128, 0.76)",e.lineWidth=2.4,e.beginPath(),e.arc(0,0,n*1.04,0,X),e.stroke()}else{e.strokeStyle="rgba(255, 226, 184, 0.56)",e.lineWidth=1.6,e.beginPath(),e.arc(0,0,n*1.02,0,X),e.stroke(),e.strokeStyle="rgba(255, 218, 172, 0.28)",e.beginPath(),e.arc(0,0,n*1.11,0,X),e.stroke(),e.fillStyle="#ffeacb";for(let c=0;c<180;c++)e.save(),e.rotate(c/180*X),e.globalAlpha=c%15===0?.92:c%5===0?.58:.26,e.fillRect(-.8,n*1.03,c%15===0?1.8:1.1,c%15===0?18:c%5===0?10:5),e.restore();e.globalAlpha=1,e.strokeStyle="#ffbe70",e.lineWidth=4,e.beginPath(),e.arc(0,0,n*1.11,-Math.PI/2,-Math.PI/2+X*this.lockProgress),e.stroke()}e.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),window.removeEventListener("pointermove",this.onPointerMoveBound),this.canvas.remove()}}const xi=[{id:"kitchen",title:"Kitchen Figure",whisper:"A draped silhouette stands across the steaming mugs. No face turns toward you."},{id:"mirror",title:"Mirror Figure",whisper:"A veiled shape lingers beside the fogged glass—still, faceless, listening to the tap."},{id:"threshold",title:"Threshold Sentinel",whisper:"A silent robed watcher waits beside the blinding doorway into waking space."}];class jh{constructor(e,t){this.host=e,this.cb=t,this.hudEl=document.createElement("aside"),this.hudEl.className="vs-dream-gameplay-hud",this.hudEl.hidden=!0,this.hudEl.innerHTML=`
      <div class="vs-dg-top">
        <span class="vs-dg-tag" data-dg-mode>DREAM GAMEPLAY PROTOTYPE</span>
        <span class="vs-dg-era" data-dg-era>STABLE ERA</span>
      </div>
      <div class="vs-dg-row">
        <strong data-dg-prog>0 / 4 ATTUNED</strong>
        <button type="button" class="vs-btn vs-dg-act" data-dg-pulse>◎ Pulse [Space]</button>
        <button type="button" class="vs-btn vs-dg-act" data-dg-attune>✦ Hold Attune [E]</button>
        <button type="button" class="vs-btn vs-dg-act" data-dg-prune hidden>✂ Hold Prune −18% [X]</button>
        <button type="button" class="vs-btn vs-dg-act" data-dg-jump hidden>↳ Next Figure</button>
      </div>
      <div class="vs-dg-meter"><i data-dg-bar style="width:0%"></i></div>
      <p class="vs-dg-cue" data-dg-cue>Walk near any glowing shrine and hold [E] to attune a memory fragment.</p>
    `,this.host.appendChild(this.hudEl),this.modeLabelEl=this.hudEl.querySelector("[data-dg-mode]"),this.eraBadgeEl=this.hudEl.querySelector("[data-dg-era]"),this.progressEl=this.hudEl.querySelector("[data-dg-prog]"),this.barFillEl=this.hudEl.querySelector("[data-dg-bar]"),this.cueEl=this.hudEl.querySelector("[data-dg-cue]"),this.attuneBtn=this.hudEl.querySelector("[data-dg-attune]"),this.pruneBtn=this.hudEl.querySelector("[data-dg-prune]"),this.jumpBtn=this.hudEl.querySelector("[data-dg-jump]"),this.hudEl.querySelector("[data-dg-pulse]").onclick=()=>this.fireAnchorPulse(),this.attuneBtn.addEventListener("pointerdown",()=>{this.holdingAttune=!0}),this.pruneBtn.addEventListener("pointerdown",()=>{this.holdingPrune=!0}),this.jumpBtn.onclick=()=>{const a=xi.find(i=>!this.keptIds.has(i.id)&&!this.prunedIds.has(i.id));a?this.cb.teleportTo?.(a.id):this.setMode("robed_encounter")},window.addEventListener("pointerup",this.onPtrUpBound),this.onKeyDownBound=a=>{this.mode==="off"||a.target instanceof HTMLInputElement||a.target instanceof HTMLTextAreaElement||(a.code==="KeyE"?this.holdingAttune=!0:a.code==="KeyX"&&this.mode==="robed_encounter"?(a.preventDefault(),this.holdingPrune=!0):a.code==="Space"&&!a.repeat&&(a.preventDefault(),this.fireAnchorPulse()))},this.onKeyUpBound=a=>{a.code==="KeyE"&&(this.holdingAttune=!1),a.code==="KeyX"&&(this.holdingPrune=!1)},window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound)}hudEl;modeLabelEl;progressEl;barFillEl;cueEl;eraBadgeEl;attuneBtn;pruneBtn;jumpBtn;mode="off";holdingAttune=!1;holdingPrune=!1;attuneHold=0;pruneHold=0;attunedIds=new Set;keptIds=new Set;prunedIds=new Set;nearLandmark=null;nearDist=99;eraElapsed=0;anchorStability=1;rafId=0;lastMs=0;disposed=!1;onKeyDownBound;onKeyUpBound;onPtrUpBound=()=>{this.holdingAttune=!1,this.holdingPrune=!1};setMode(e){this.mode=e,this.attunedIds.clear(),this.keptIds.clear(),this.prunedIds.clear(),this.attuneHold=0,this.pruneHold=0,this.holdingAttune=!1,this.holdingPrune=!1,this.eraElapsed=0,this.anchorStability=1,this.hudEl.hidden=e==="off";const t=e==="robed_encounter";if(this.pruneBtn.hidden=!t,this.jumpBtn.hidden=!t,this.attuneBtn.textContent=t?"✦ Keep Memory [E]":"✦ Hold Attune [E]",e==="off"){cancelAnimationFrame(this.rafId),this.cb.setTimeScale(1);return}t&&(this.cb.setRobedFiguresVisible?.(!0),this.cb.setMirrorPruned?.(!1)),this.modeLabelEl.textContent=e==="attunement"?"PLAYABLE PROTOTYPE · MEMORY ATTUNEMENT":e==="chaotic_era"?"PLAYABLE PROTOTYPE · THREE-SUN CHAOTIC ERA":"PLAYABLE DREAM SEQUENCE · SILENT VIGIL ENCOUNTER",this.syncUi(),this.lastMs=performance.now(),cancelAnimationFrame(this.rafId),this.loop(this.lastMs)}getMode(){return this.mode}onLandmarkProximity(e,t){this.nearLandmark=e,this.nearDist=t}onEchoTriggered(e){this.mode!=="off"&&(this.attunedIds.has(e.id)||(this.attunedIds.add(e.id),this.cb.triggerPulse(!1),this.cueEl.textContent=`Echo captured: "${e.title}" — water pulse rippling outward.`,this.syncUi()))}fireAnchorPulse(){this.cb.triggerPulse(!1),this.mode==="chaotic_era"&&(this.anchorStability=Math.min(1,this.anchorStability+.36),this.cueEl.textContent="Dimensional Anchor pulsed — horizon stabilized against Chaotic Era drift.")}loop=e=>{if(this.disposed||this.mode==="off")return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));if(this.lastMs=e,this.mode==="attunement"){const a=this.nearLandmark&&this.nearDist<6.4&&!this.attunedIds.has(this.nearLandmark.id);a&&this.holdingAttune?(this.attuneHold=Math.min(1,this.attuneHold+t*.9),this.attuneHold>=1&&(this.attunedIds.add(this.nearLandmark.id),this.attuneHold=0,this.cb.triggerPulse(!1),this.cueEl.textContent=`Attuned ${this.nearLandmark.label}! Memory resonance locked (${this.attunedIds.size}/4).`)):(this.attuneHold=Math.max(0,this.attuneHold-t*1.6),a?this.cueEl.textContent=`Near ${this.nearLandmark.label} (${this.nearDist.toFixed(1)}m) — hold [E] or Attune button!`:this.attunedIds.size>=4?this.cueEl.textContent="All 4 Sanctuary Memories Attuned — Threshold fully awakened.":this.cueEl.textContent="Explore shrines & floating echoes (WASD / Auto-Glide). Press [Space] to send sonar ripples."),this.syncUi()}else if(this.mode==="robed_encounter"){const a=xi.find(i=>this.nearLandmark?.id===i.id&&this.nearDist<7.2&&!this.keptIds.has(i.id)&&!this.prunedIds.has(i.id));if(a&&this.holdingAttune)this.attuneHold=Math.min(1,this.attuneHold+t*1.15),this.pruneHold=0,this.attuneHold>=1&&(this.keptIds.add(a.id),this.attuneHold=0,this.cb.triggerPulse(!1),this.cueEl.textContent=`Remembered ${a.title} — Warmth ceiling preserved (${this.cb.getWarmth()}%).`);else if(a&&this.holdingPrune){if(this.pruneHold=Math.min(1,this.pruneHold+t*1.05),this.attuneHold=0,this.pruneHold>=1){this.prunedIds.add(a.id),this.pruneHold=0;const i=Math.max(18,this.cb.getWarmth()-18);this.cb.setWarmth(i),a.id==="mirror"&&this.cb.setMirrorPruned?.(!0),this.cb.triggerPulse(!0),this.cueEl.textContent=`Released ${a.title} — permanent Max Warmth stepped down to ${i}%.`}}else{this.attuneHold=Math.max(0,this.attuneHold-t*1.8),this.pruneHold=Math.max(0,this.pruneHold-t*1.8);const i=this.keptIds.size+this.prunedIds.size;if(a)this.cueEl.textContent=`${a.whisper} Hold [E] Keep or [X] Prune −18%.`;else if(i>=xi.length)this.cueEl.textContent=`Vigil Complete · ${this.keptIds.size} Kept, ${this.prunedIds.size} Pruned · Final Warmth ${this.cb.getWarmth()}%. Click Next Figure to replay.`;else{const o=xi.find(r=>!this.keptIds.has(r.id)&&!this.prunedIds.has(r.id));this.cueEl.textContent=`Approach the robed silhouette at ${o?.title??"the next shrine"} (or click ↳ Next Figure).`}}this.syncUi()}else if(this.mode==="chaotic_era"){this.eraElapsed+=t;const i=Math.sin(this.eraElapsed*.32)<-.15,o=this.nearLandmark!==null&&this.nearDist<6;i&&!o?this.anchorStability=Math.max(.15,this.anchorStability-t*.14):this.anchorStability=Math.min(1,this.anchorStability+t*(o?.24:.08));const r=Math.round(24+this.anchorStability*66);Math.abs(r-this.cb.getWarmth())>=2&&this.cb.setWarmth(r),this.cb.setTimeScale(i?1.85:.85),this.eraBadgeEl.textContent=i?"⚡ CHAOTIC SYZYGY":"☀ STABLE ERA",this.eraBadgeEl.dataset.state=i?"chaotic":"stable",this.cueEl.textContent=i?o?`Sheltered inside ${this.nearLandmark.label} — Warmth holding during Chaotic Syzygy.`:"CHAOTIC ERA: Sky accelerating & Warmth dropping! Press [Space] to Anchor or shelter at a shrine!":"STABLE ERA: Three suns in calm alignment — explore the mirror water & attune echoes.",this.syncUi()}};syncUi(){if(this.mode==="attunement"){const e=Math.min(4,this.attunedIds.size);this.eraBadgeEl.textContent=e>=4?"✦ SANCTUARY COMPLETE":"◎ RESONANCE WALK",this.eraBadgeEl.dataset.state=e>=4?"stable":"calm",this.progressEl.textContent=this.attuneHold>.02?`ATTUNING ${Math.round(this.attuneHold*100)}%`:`${e} / 4 MEMORIES ATTUNED`,this.barFillEl.style.width=`${Math.round((this.attuneHold>.02?this.attuneHold:e/4)*100)}%`}else if(this.mode==="robed_encounter"){const e=this.keptIds.size+this.prunedIds.size;this.eraBadgeEl.textContent=e>=3?"🕯️ VIGIL SEALED":`🕯️ ${this.keptIds.size} KEPT · ${this.prunedIds.size} PRUNED`,this.eraBadgeEl.dataset.state=this.prunedIds.size>0?"chaotic":"stable";const t=Math.max(this.attuneHold,this.pruneHold);this.progressEl.textContent=this.pruneHold>.02?`PRUNING ROOM ${Math.round(this.pruneHold*100)}%`:this.attuneHold>.02?`REMEMBERING ${Math.round(this.attuneHold*100)}%`:`${e} / 3 SILHOUETTES MET · ${this.cb.getWarmth()}% H`,this.barFillEl.style.width=`${Math.round((t>.02?t:e/3)*100)}%`,this.jumpBtn.textContent=e>=3?"↻ Replay Vigil":"↳ Next Figure"}else this.mode==="chaotic_era"&&(this.progressEl.textContent=`ANCHOR STABILITY ${Math.round(this.anchorStability*100)}%`,this.barFillEl.style.width=`${Math.round(this.anchorStability*100)}%`)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("pointerup",this.onPtrUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),this.hudEl.remove()}}const Ir=[{id:"love",label:"★ Love"},{id:"keep",label:"✓ Keep"},{id:"tweak",label:"~ Tweak"},{id:"cut",label:"✕ Cut"}];class Yh{constructor(e,t){this.concepts=e,this.cb=t,this.el=document.createElement("section"),this.el.className="df-guided-bar",this.el.hidden=!0,document.body.appendChild(this.el),window.addEventListener("keydown",this.onKeyBound)}el;conceptIdx=0;stepIdx=0;open=!1;detailsOpen=!1;controlsVisible=!1;onKeyBound=e=>{!this.open||!e.altKey||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||(e.key==="ArrowRight"?(e.preventDefault(),this.stepForward()):e.key==="ArrowLeft"&&(e.preventDefault(),this.stepBackward()))};isOpen(){return this.open}start(e,t=0){if(e){const i=this.concepts.findIndex(o=>o.id===e);i>=0&&(this.conceptIdx=i)}const a=this.concepts[this.conceptIdx];this.stepIdx=Math.max(0,Math.min(a.steps.length-1,t)),this.open=!0,this.el.hidden=!1,this.applyCurrent()}close(){this.open=!1,this.el.hidden=!0,this.cb.onClose?.()}toggle(){this.open?this.close():this.start()}applyCurrent(){const e=this.concepts[this.conceptIdx],t=e.steps[this.stepIdx];this.cb.onApplyStep(e.id,t.id),this.render()}stepBackward(){this.stepIdx>0?this.stepIdx-=1:this.conceptIdx>0&&(this.conceptIdx-=1,this.stepIdx=this.concepts[this.conceptIdx].steps.length-1),this.applyCurrent()}stepForward(){const e=this.concepts[this.conceptIdx];if(this.stepIdx<e.steps.length-1)this.stepIdx+=1;else if(this.conceptIdx<this.concepts.length-1)this.conceptIdx+=1,this.stepIdx=0;else{this.cb.onOpenExportDrawer();return}this.applyCurrent()}render(){const e=this.concepts[this.conceptIdx],t=e.steps[this.stepIdx],a=gn(),i=a.conceptSummaries[e.id],o=a.aspectNotes[`${e.id}::${t.id}`],r=new Set(o?.tags??[]);this.el.innerHTML=`
      <div class="df-guided-row">
        <div class="df-guided-concepts">
          ${this.concepts.map((n,l)=>{const d=a.conceptSummaries[n.id]?.verdict,c=d==="love"?" ★":d==="keep"?" ✓":d==="tweak"?" ~":d==="cut"?" ✕":"";return`<button type="button" class="df-btn" data-g-concept="${l}" aria-pressed="${l===this.conceptIdx}" title="${hs(`${n.badge} · ${n.name} — ${n.tagline}`)}">${n.badge} ${n.shortName??n.name}${c}</button>`}).join("")}
        </div>
        <div style="display:flex;gap:4px;align-items:center">
          <button type="button" class="df-btn" data-g-ctrl aria-pressed="${this.controlsVisible}" title="Toggle full Studio controls rail">⚙ Controls</button>
          <button type="button" class="df-btn" data-g-more aria-pressed="${this.detailsOpen}" title="Expand quick tags &amp; overall concept rating">${this.detailsOpen?"▾ Tags":"▸ Tags & Rate"}</button>
          <button type="button" class="df-btn is-primary" data-g-export>📋 Export</button>
          <button type="button" class="df-btn" data-g-close>✕</button>
        </div>
      </div>
      <div class="df-guided-row">
        <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap">
          <button type="button" class="df-btn" data-g-prev title="Previous aspect (Alt+←)">←</button>
          <div class="df-step-dots" role="group" aria-label="Aspect steps">
            ${e.steps.map((n,l)=>{const d=a.aspectNotes[`${e.id}::${n.id}`]?.verdict??"";return`<button type="button" class="df-step-dot ${l===this.stepIdx?"is-cur":""} ${d?`is-${d}`:""}" data-g-step="${l}" title="${l+1}/${e.steps.length} · ${hs(n.label)}"></button>`}).join("")}
          </div>
          <strong style="font:600 10.5px ui-monospace,monospace;color:#f6cb86">${e.badge} · ${this.stepIdx+1}/${e.steps.length} ${t.label.toUpperCase()}</strong>
          <button type="button" class="df-btn is-primary" data-g-next title="Next aspect (Alt+→)">${this.stepIdx<e.steps.length-1?"Next →":this.conceptIdx<this.concepts.length-1?"Next Concept →":"Export ✓"}</button>
          ${t.minigameLink?`<a class="df-btn is-primary" href="${t.minigameLink}">Open Minigames ↗</a>`:""}
        </div>
        <div class="df-verdicts">
          ${Ir.map(n=>`<button type="button" class="df-btn" data-g-av="${n.id}" data-v="${n.id}" aria-pressed="${o?.verdict===n.id}">${n.label}</button>`).join("")}
        </div>
        <input class="df-guided-input" data-g-anote value="${hs(o?.note??"")}" placeholder="${hs(t.lookFor)}" />
      </div>
      <div class="df-guided-extras" ${this.detailsOpen?"":"hidden"}>
        <div class="df-guided-row">
          <div class="df-tags">
            ${tc.map(n=>`<button type="button" class="df-btn" data-g-tag="${n}" aria-pressed="${r.has(n)}">${n}</button>`).join("")}
          </div>
        </div>
        <div class="df-guided-row" style="border-top:1px solid rgba(182,218,254,0.12);padding-top:6px">
          <div class="df-verdicts">
            <span style="font:600 9.5px ui-monospace,monospace;color:#efbd7c;align-self:center;margin-right:2px">OVERALL ${e.badge}:</span>
            ${Ir.map(n=>`<button type="button" class="df-btn" data-g-cv="${n.id}" data-v="${n.id}" aria-pressed="${i?.verdict===n.id}">${n.label}</button>`).join("")}
          </div>
          <input class="df-guided-input" data-g-cnote value="${hs(i?.note??"")}" placeholder="Overall take on ${hs(e.name)}..." />
        </div>
      </div>
    `,this.el.querySelectorAll("[data-g-concept]").forEach(n=>{n.onclick=()=>{this.conceptIdx=Number(n.dataset.gConcept),this.stepIdx=0,this.applyCurrent()}}),this.el.querySelectorAll("[data-g-step]").forEach(n=>{n.onclick=()=>{this.stepIdx=Number(n.dataset.gStep),this.applyCurrent()}}),this.el.querySelector("[data-g-ctrl]").onclick=()=>{this.controlsVisible=this.cb.onToggleControls?this.cb.onToggleControls():!this.controlsVisible,this.render()},this.el.querySelector("[data-g-more]").onclick=()=>{this.detailsOpen=!this.detailsOpen,this.render()},this.el.querySelector("[data-g-close]").onclick=()=>this.close(),this.el.querySelector("[data-g-export]").onclick=()=>this.cb.onOpenExportDrawer(),this.el.querySelector("[data-g-prev]").onclick=()=>this.stepBackward(),this.el.querySelector("[data-g-next]").onclick=()=>this.stepForward(),this.el.querySelectorAll("[data-g-av]").forEach(n=>{n.onclick=()=>{eo(e.id,t.id,t.label,{verdict:n.dataset.gAv,deepLink:this.cb.getCurrentDeepLink()}),this.cb.onFeedbackUpdated(),this.render()}}),this.el.querySelectorAll("[data-g-tag]").forEach(n=>{n.onclick=()=>{const l=n.dataset.gTag;r.has(l)?r.delete(l):r.add(l),eo(e.id,t.id,t.label,{tags:Array.from(r),deepLink:this.cb.getCurrentDeepLink()}),this.cb.onFeedbackUpdated(),this.render()}}),this.el.querySelector("[data-g-anote]").oninput=n=>{eo(e.id,t.id,t.label,{note:n.target.value,deepLink:this.cb.getCurrentDeepLink()}),this.cb.onFeedbackUpdated()},this.el.querySelectorAll("[data-g-cv]").forEach(n=>{n.onclick=()=>{ur(e.id,e.name,{verdict:n.dataset.gCv}),this.cb.onFeedbackUpdated(),this.render()}}),this.el.querySelector("[data-g-cnote]").oninput=n=>{ur(e.id,e.name,{note:n.target.value}),this.cb.onFeedbackUpdated()}}dispose(){window.removeEventListener("keydown",this.onKeyBound),this.el.remove()}}function hs(s){return s.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const Xh={love:"★ LOVE",keep:"✓ KEEP",tweak:"~ TWEAK",cut:"✕ CUT"},zr="i1419-variants-overview-css";function Kh(){if(typeof document>"u"||document.getElementById(zr))return;const s=document.createElement("style");s.id=zr,s.textContent=`
    .vo-backdrop{position:fixed;inset:0;z-index:9350;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(3,6,13,.86);backdrop-filter:blur(12px)}
    .vo-backdrop[hidden]{display:none!important}
    .vo-sheet{width:min(1260px,100%);max-height:90vh;display:flex;flex-direction:column;background:linear-gradient(180deg,#0c1422,#060b14);border:1px solid rgba(239,189,124,.44);border-radius:8px;box-shadow:0 32px 96px rgba(0,0,0,.78);overflow:hidden;color:#e8f1fa;font-family:system-ui,-apple-system,sans-serif}
    .vo-head{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:14px 20px;border-bottom:1px solid rgba(239,189,124,.22);background:rgba(14,22,36,.95)}
    .vo-head small{display:block;font:600 10px ui-monospace,monospace;letter-spacing:.18em;color:#efbd7c;text-transform:uppercase}
    .vo-head h2{margin:3px 0 0;font:400 20px/1.2 Georgia,serif;color:#fff7e8}
    .vo-grid{padding:16px 20px;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:14px}
    .vo-card{display:flex;flex-direction:column;gap:9px;padding:14px 16px;background:rgba(4,8,16,.84);border:1px solid rgba(182,218,254,.18);border-radius:6px;transition:border-color .16s}
    .vo-card:hover{border-color:rgba(239,189,124,.56)}
    .vo-card-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
    .vo-swatch{display:inline-flex;align-items:center;gap:6px;font:700 11px ui-monospace,monospace;letter-spacing:.1em}
    .vo-dot{width:11px;height:11px;border-radius:50%;border:1px solid rgba(255,255,255,.35)}
    .vo-card h3{margin:0;font:400 17px/1.2 Georgia,serif;color:#fff6e4}
    .vo-card p{margin:0;font-size:12px;line-height:1.45;color:#bfd1e4}
    .vo-meta{display:grid;grid-template-columns:1fr 1fr;gap:5px 10px;padding:8px 10px;background:rgba(12,20,34,.75);border:1px solid rgba(182,218,254,.12);border-radius:4px;font:500 10.5px/1.38 ui-monospace,monospace;color:#9fc4e6}
    .vo-meta b{color:#f5d093;font-weight:600}
    .vo-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;padding-top:4px}
    .vo-badge{padding:2px 7px;border-radius:3px;font:600 10px ui-monospace,monospace;background:rgba(139,233,192,.14);color:#8be9c0;border:1px solid rgba(139,233,192,.35)}
  `,document.head.appendChild(s)}class Zh{constructor(e){this.cb=e,Kh(),this.el=document.createElement("aside"),this.el.className="vo-backdrop",this.el.hidden=!0,this.el.addEventListener("click",t=>{t.target===this.el&&this.close()}),document.body.appendChild(this.el),window.addEventListener("keydown",this.onKeyBound)}el;open=!1;onKeyBound=e=>{e.key==="Escape"&&this.open&&this.close()};isOpen(){return this.open}show(){this.open=!0,this.el.hidden=!1,this.render()}close(){this.open=!1,this.el.hidden=!0}toggle(){this.open?this.close():this.show()}render(){const e=gn(),t=vn(e);this.el.innerHTML=`
      <div class="vo-sheet">
        <header class="vo-head">
          <div>
            <small>CREATIVE DIRECTOR REVIEW · STEP 1: HIGH-LEVEL CURATED GAME VARIANTS</small>
            <h2>Cohesive Full-Game Aesthetic Directions (${tt.length} Curated Concepts · ${t.total} Notes Logged)</h2>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="df-btn is-primary" data-vo-guided="0">▶ Start Full Guided Walkthrough (Concept 1 → ${tt.length})</button>
            <button type="button" class="df-btn" data-vo-export>📋 Feedback &amp; Export (${t.total})</button>
            <button type="button" class="df-btn" data-vo-close>Close (Esc)</button>
          </div>
        </header>
        <div class="vo-grid">
          ${tt.map(a=>{const i=e.conceptSummaries[a.id],o=Object.values(e.aspectNotes).filter(r=>r.conceptId===a.id&&(r.verdict||r.note.trim()||r.tags.length)).length;return`
              <article class="vo-card">
                <div class="vo-card-top">
                  <span class="vo-swatch" style="color:${a.swatch[0]}">
                    <span class="vo-dot" style="background:${a.swatch[0]}"></span>
                    <span class="vo-dot" style="background:${a.swatch[1]}"></span>
                    ${a.badge}
                  </span>
                  <span class="vo-badge">${i?.verdict?Xh[i.verdict]:`${o}/9 ASPECTS NOTED`}</span>
                </div>
                <h3>${a.name}</h3>
                <p>${a.tagline}</p>
                <div class="vo-meta">
                  <div><b>COSMOS</b> ${a.cosmicSubject}</div>
                  <div><b>DREAM HUB</b> ${a.dreamBiome}</div>
                  <div><b>SHADER</b> ${a.dreamFilter}</div>
                  <div><b>ATMOS</b> ${a.dreamAtmosphere}</div>
                  <div><b>MINIGAME</b> ${a.minigamePack.grade}</div>
                  <div><b>GAMEPLAY</b> ${a.minigamePack.gameplayMode}</div>
                </div>
                <div class="vo-actions">
                  <button type="button" class="df-btn is-primary" data-vo-start="${a.id}">▶ Walk All 9 Aspects</button>
                  <button type="button" class="df-btn" data-vo-hub="${a.id}">Jump Dream Hub</button>
                  <button type="button" class="df-btn" data-vo-duel="${a.id}">${a.id==="hybrid_0xa"?"⚔ Duel vs V9":"⚔ Duel vs V1"}</button>
                  <a class="df-btn" href="?minigamestudio=1&pack=${a.id}&guided=1">Minigame Pack ↗</a>
                </div>
              </article>
            `}).join("")}
        </div>
      </div>
    `,this.el.querySelector("[data-vo-close]").onclick=()=>this.close(),this.el.querySelector("[data-vo-export]").onclick=()=>{this.close(),this.cb.onOpenFeedbackDrawer()},this.el.querySelector('[data-vo-guided="0"]').onclick=()=>{this.close(),this.cb.onStartGuided(tt[0].id,0)},this.el.querySelectorAll("[data-vo-start]").forEach(a=>{a.onclick=()=>{this.close(),this.cb.onStartGuided(a.dataset.voStart,0)}}),this.el.querySelectorAll("[data-vo-hub]").forEach(a=>{a.onclick=()=>{this.close(),this.cb.onPreviewPack(a.dataset.voHub)}}),this.el.querySelectorAll("[data-vo-duel]").forEach(a=>{a.onclick=()=>{const i=a.dataset.voDuel;this.close();const o=i==="hybrid_0xa"?"veiled_vigil_robed":"hybrid_0xa";this.cb.onDuelPack?.(o,i)}})}dispose(){window.removeEventListener("keydown",this.onKeyBound),this.el.remove()}}const no=[{id:"sleep_dive",badge:"01 · IRIS",label:"Sleep Dive (Sky Optics → 3D Dream Hub)",shortDesc:"Zeiss golden-indigo optical aperture seals sky optics and dilates into active 3D dream.",durationMs:3400},{id:"memory_crossing",badge:"02 · CAUSTIC",label:"Memory Crossing (3D Dream → Wiped-Impasto)",shortDesc:"Golden water-ripple caustics dissolve 3D dream into wiped-impasto portrait.",durationMs:3600},{id:"prune_wake",badge:"03 · PRUNE",label:"Prune Wake (Mirror 90% → 28% → Cryo Coda)",shortDesc:"Frost-cyan warmth drain 90→28%, white waking doorway flash, quiet cryo settle.",durationMs:4600},{id:"optical_entry",badge:"04 · BLADES",label:"Optical Lock Entry (Sky Optics → 3D Cosmos)",shortDesc:"12 machined brass diaphragm blades lock shut with rim glint and snap open to 3D cosmos.",durationMs:3200},{id:"robed_veil_parting",badge:"05 · VIGIL",label:"Robed Vigil Drift (Sky Optics → Robed Dream Hub)",shortDesc:"Faceless hooded silhouette veils rise from velvet mist and part smoothly into the dream sea.",durationMs:3800},{id:"foil_prism_fold",badge:"06 · FOIL",label:"Dimensional Foil Fold (3D Dream → Cryo Coda)",shortDesc:"Prismatic horizontal crease flattens the dream into a silver Zeiss telemetry plate.",durationMs:3600}],lo="i1419-trans-lab-css",Ha=Math.PI*2,bs=s=>s<0?0:s>1?1:s,Gs=s=>{const e=bs(s);return e*e*(3-2*e)},ya=s=>{const e=bs(s);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},Qh=[".vs-trans-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:9050;pointer-events:none}.vs-trans-caption[hidden],.vs-trans-panel[hidden],.vs-trans-canvas[hidden]{display:none!important}",".vs-trans-panel{position:fixed;top:50px;left:50%;transform:translateX(-50%);z-index:9100;width:min(620px,calc(100vw - 24px));background:rgba(7,12,22,.92);backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.44);border-radius:10px;box-shadow:0 18px 50px rgba(0,0,0,.72),inset 0 1px 0 rgba(255,232,190,.12);color:#f3eadc;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;overflow:hidden}",".vs-trans-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(239,189,124,.18);font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:#efbd7c;text-transform:uppercase}.vs-trans-list{display:flex;flex-direction:column;gap:6px;padding:10px}",".vs-trans-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 11px;border-radius:7px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);transition:border-color .16s,background .16s}.vs-trans-row:hover,.vs-trans-row.is-active{border-color:rgba(239,189,124,.45);background:rgba(239,189,124,.07)}",".vs-trans-info{min-width:0;flex:1}.vs-trans-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#f7f0e4}.vs-trans-badge{padding:2px 6px;border-radius:4px;background:rgba(239,189,124,.14);border:1px solid rgba(239,189,124,.32);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;white-space:nowrap}",".vs-trans-desc{margin:3px 0 0;font-size:11.5px;line-height:1.35;color:rgba(232,223,210,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vs-trans-acts{display:flex;align-items:center;gap:6px;flex-shrink:0}",".vs-trans-btn{appearance:none;border:1px solid rgba(239,189,124,.34);background:rgba(239,189,124,.1);color:#f6e8d0;border-radius:5px;padding:5px 9px;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;white-space:nowrap;transition:background .14s,border-color .14s}.vs-trans-btn:hover{background:rgba(239,189,124,.22);border-color:rgba(239,189,124,.7)}.vs-trans-btn.is-ghost{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4}.vs-trans-btn.is-ghost:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.35)}",".vs-trans-caption{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:9150;display:flex;align-items:center;gap:10px;padding:7px 10px 9px 14px;border-radius:999px;background:rgba(7,12,22,.9);backdrop-filter:blur(14px);border:1px solid rgba(239,189,124,.44);box-shadow:0 12px 34px rgba(0,0,0,.68);color:#f4eadb;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em;overflow:hidden}.vs-trans-dot{width:7px;height:7px;border-radius:50%;background:#efbd7c;box-shadow:0 0 10px rgba(239,189,124,.85);flex-shrink:0}.vs-trans-bar{position:absolute;left:0;bottom:0;height:2px;background:linear-gradient(90deg,rgba(128,176,245,.8),#efbd7c);width:0}"].join("");class Jh{constructor(e,t){if(this.host=e,this.cb=t,!document.getElementById(lo)){const i=document.createElement("style");i.id=lo,i.textContent=Qh,document.head.appendChild(i)}this.canvas=document.createElement("canvas"),this.canvas.className="vs-trans-canvas",this.canvas.hidden=!0,this.ctx=this.canvas.getContext("2d"),this.panel=document.createElement("section"),this.panel.className="vs-trans-panel",this.panel.hidden=!0,this.panel.setAttribute("aria-label","Cinematic Transition Seam Previewer"),this.panel.innerHTML='<div class="vs-trans-head"><span>✦ Cinematic Transition Seams</span><button type="button" class="vs-trans-btn is-ghost" data-close>✕</button></div><div class="vs-trans-list"></div>',this.panel.querySelector("[data-close]").onclick=()=>this.closeMenu();const a=this.panel.querySelector(".vs-trans-list");for(const i of no){const o=document.createElement("div");o.className="vs-trans-row",o.innerHTML=`<div class="vs-trans-info"><div class="vs-trans-title"><span class="vs-trans-badge">${i.badge}</span><span>${i.label}</span></div><p class="vs-trans-desc">${i.shortDesc}</p></div><div class="vs-trans-acts"><button type="button" class="vs-trans-btn" data-play>▶ Play</button><button type="button" class="vs-trans-btn is-ghost" data-fb>📝 Feedback</button></div>`,o.querySelector("[data-play]").onclick=()=>this.play(i.id),o.querySelector("[data-fb]").onclick=()=>this.cb.onLogFeedback?.(i.label,`${i.badge} (${(i.durationMs/1e3).toFixed(1)}s) — ${i.shortDesc}`),this.rowEls.set(i.id,o),a.appendChild(o)}this.caption=document.createElement("div"),this.caption.className="vs-trans-caption",this.caption.hidden=!0,this.caption.innerHTML='<span class="vs-trans-dot"></span><span data-label></span><button type="button" class="vs-trans-btn" data-replay>↻ Replay</button><button type="button" class="vs-trans-btn is-ghost" data-stop>✕ Stop</button><i class="vs-trans-bar" data-bar></i>',this.captionText=this.caption.querySelector("[data-label]"),this.progressBar=this.caption.querySelector("[data-bar]"),this.caption.querySelector("[data-replay]").onclick=()=>{this.lastId&&this.play(this.lastId)},this.caption.querySelector("[data-stop]").onclick=()=>this.stop(),this.host.append(this.canvas,this.panel,this.caption),window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),this.resizeCanvas()}canvas;ctx;panel;caption;captionText;progressBar;rowEls=new Map;activeId=null;lastId=null;startMs=0;rafId=0;hideTimer=0;stepMask=0;reducedMotion=!1;disposed=!1;vw=1;vh=1;onResize=()=>this.resizeCanvas();onKeyDown=e=>{e.key==="Escape"&&(this.activeId?this.stop():this.panel.hidden||this.closeMenu())};openMenu(){this.disposed||(this.panel.hidden=!1)}closeMenu(){this.disposed||(this.panel.hidden=!0)}toggleMenu(){this.disposed||(this.panel.hidden=!this.panel.hidden)}isMenuOpen(){return!this.disposed&&!this.panel.hidden}isPlaying(){return!this.disposed&&this.activeId!==null}play(e){if(!(this.disposed||!no.some(t=>t.id===e))){this.cancelTimers(),this.panel.hidden=!0,this.activeId=e,this.lastId=e,this.stepMask=0,this.reducedMotion=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;for(const[t,a]of this.rowEls)a.classList.toggle("is-active",t===e);this.resizeCanvas(),this.canvas.hidden=!1,this.caption.hidden=!1,this.startMs=performance.now(),e==="sleep_dive"||e==="optical_entry"||e==="robed_veil_parting"?this.cb.switchStage("sky_optics",{autoGlide:!1}):e==="memory_crossing"||e==="foil_prism_fold"?this.cb.switchStage("dream_hub",{autoGlide:!0,triggerPulse:!0}):this.cb.switchStage("dream_walk_mirror",{warmthPct:90,autoGlide:!0}),this.cb.onStateChange?.(e),this.tick(this.startMs)}}stop(){if(this.disposed)return;this.cancelTimers();const e=this.activeId!==null;this.activeId=null;for(const t of this.rowEls.values())t.classList.remove("is-active");this.ctx?.clearRect(0,0,this.vw,this.vh),this.canvas.hidden=!0,this.caption.hidden=!0,e&&this.cb.onStateChange?.(null)}dispose(){this.disposed||(this.stop(),this.disposed=!0,window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),this.canvas.remove(),this.panel.remove(),this.caption.remove(),document.querySelector(".vs-trans-panel")||document.getElementById(lo)?.remove())}cancelTimers(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.hideTimer&&(window.clearTimeout(this.hideTimer),this.hideTimer=0)}resizeCanvas(){const e=Math.min(window.devicePixelRatio||1,2);this.vw=Math.max(1,window.innerWidth),this.vh=Math.max(1,window.innerHeight),this.canvas.width=Math.round(this.vw*e),this.canvas.height=Math.round(this.vh*e),this.ctx?.setTransform(e,0,0,e,0,0)}once(e,t){this.stepMask&e||(this.stepMask|=e,t())}tick(e){const t=this.activeId;if(!t||this.disposed)return;const a=no.find(o=>o.id===t),i=bs((e-this.startMs)/a.durationMs);if(this.progressBar.style.width=`${(i*100).toFixed(1)}%`,this.updateMilestones(t,i),this.renderFrame(t,i),i>=1){this.rafId=0,this.activeId=null;for(const o of this.rowEls.values())o.classList.remove("is-active");this.ctx?.clearRect(0,0,this.vw,this.vh),this.canvas.hidden=!0,this.captionText.textContent=`COMPLETE · ${a.label.toUpperCase()}`,this.cb.onStateChange?.(null),this.hideTimer=window.setTimeout(()=>{this.caption.hidden=!0,this.hideTimer=0},2800);return}this.rafId=requestAnimationFrame(o=>this.tick(o))}updateMilestones(e,t){if(e==="sleep_dive")this.captionText.textContent=t<.48?"TRANSITION · SKY OPTICS → ZEISS IRIS SEAL":"TRANSITION · SKY OPTICS → 3D DREAM HUB",t>=.48&&this.once(1,()=>this.cb.switchStage("dream_hub",{autoGlide:!0,triggerPulse:!0}));else if(e==="memory_crossing")this.captionText.textContent=t<.48?"TRANSITION · 3D DREAM → GOLDEN CAUSTIC RIPPLE":"TRANSITION · 3D DREAM → WIPED-IMPASTO PORTRAIT",t>=.48&&this.once(1,()=>this.cb.switchStage("dialogue_dream"));else if(e==="prune_wake"){for(const[a,i,o]of[[.13,1,72],[.25,2,54],[.37,4,36],[.48,8,28]])t>=a&&this.once(i,()=>this.cb.switchStage("dream_walk_mirror",{warmthPct:o,autoGlide:!0}));t>=.72&&this.once(16,()=>this.cb.switchStage("hibernation_instruments",{warmthPct:28})),this.captionText.textContent=t<.54?"TRANSITION · MIRROR 90% → COOLING TO 28%":t<.76?"TRANSITION · WAKING WHITE DOORWAY":"TRANSITION · SETTLING ON CRYO CODA"}else e==="robed_veil_parting"?(this.captionText.textContent=t<.5?"TRANSITION · ROBED SILHOUETTE VEIL RISING":"TRANSITION · VEILS PARTING INTO 3D DREAM HUB",t>=.5&&this.once(1,()=>this.cb.switchStage("dream_hub",{warmthPct:86,autoGlide:!0,triggerPulse:!0}))):e==="foil_prism_fold"?(this.captionText.textContent=t<.52?"TRANSITION · DIMENSIONAL FOIL HORIZON CREASE":"TRANSITION · FLATTENED INTO CRYO CODA",t>=.52&&this.once(1,()=>this.cb.switchStage("hibernation_instruments",{warmthPct:36}))):(this.captionText.textContent=t<.49?"TRANSITION · SKY OPTICS → 12-BLADE BRASS IRIS":"TRANSITION · 12-BLADE IRIS → 3D COSMOS",t>=.49&&this.once(1,()=>this.cb.switchStage("title",{triggerPulse:!0})))}renderFrame(e,t){const a=this.ctx;if(!a)return;const i=this.vw,o=this.vh,r=i*.5,n=o*.5,l=Math.hypot(r,n)*1.14;if(a.clearRect(0,0,i,o),this.reducedMotion){const d=e==="prune_wake"?t<.72?Gs((t-.36)/.36):1-Gs((t-.72)/.28):Math.sin(t*Math.PI);a.fillStyle=e==="prune_wake"?`rgba(225,244,255,${(d*.96).toFixed(3)})`:e==="memory_crossing"?`rgba(186,136,72,${(d*.94).toFixed(3)})`:`rgba(8,12,24,${(d*.98).toFixed(3)})`,a.fillRect(0,0,i,o);return}if(e==="sleep_dive"){const d=t<.45?1-ya(t/.45):t<.54?0:ya((t-.54)/.46),c=Math.max(.5,d*l),h=a.createRadialGradient(r,n,c*.85,r,n,Math.max(c+160,l));h.addColorStop(0,"rgba(18,26,52,0.96)"),h.addColorStop(.5,"rgba(8,11,24,0.985)"),h.addColorStop(1,"#04060d"),a.fillStyle=h,a.beginPath(),a.rect(0,0,i,o),a.arc(r,n,c,0,Ha),a.fill("evenodd");const m=.25+.65*Math.sin(t*Math.PI);a.strokeStyle=`rgba(96,138,236,${(m*.55).toFixed(3)})`,a.lineWidth=6,a.beginPath(),a.arc(r,n,c+3,0,Ha),a.stroke(),a.strokeStyle=`rgba(240,192,122,${m.toFixed(3)})`,a.lineWidth=2,a.beginPath(),a.arc(r,n,c,0,Ha),a.stroke(),a.save(),a.translate(r,n),a.rotate(t*.9),a.strokeStyle=`rgba(239,189,124,${(m*.5*bs(c/28)).toFixed(3)})`,a.lineWidth=1;for(let u=0;u<24;u++){const p=u/24*Ha,f=u%3===0?18:11;a.beginPath(),a.moveTo(Math.cos(p)*(c+5),Math.sin(p)*(c+5)),a.lineTo(Math.cos(p)*(c+f),Math.sin(p)*(c+f)),a.stroke()}a.restore()}else if(e==="memory_crossing"){const d=Math.pow(Math.sin(t*Math.PI),.72),c=a.createRadialGradient(r,n,10,r,n,l);c.addColorStop(0,`rgba(248,205,134,${(d*.94).toFixed(3)})`),c.addColorStop(.55,`rgba(148,94,40,${(d*.95).toFixed(3)})`),c.addColorStop(1,`rgba(16,11,8,${(d*.97).toFixed(3)})`),a.fillStyle=c,a.fillRect(0,0,i,o),a.save(),a.globalCompositeOperation="lighter";for(let h=0;h<7;h++){const m=t*1.48-h*.11;if(m<=0||m>=1.15)continue;const u=m*l*.96,p=Math.sin(bs(m/1.15)*Math.PI)*.52;a.beginPath();for(let f=0;f<=48;f++){const g=f/48*Ha,v=Math.sin(g*6+t*5+h)*7+Math.cos(g*11-t*3.5)*3.5,b=r+Math.cos(g)*(u+v),x=n+Math.sin(g)*(u+v);f===0?a.moveTo(b,x):a.lineTo(b,x)}a.strokeStyle=`rgba(255,224,158,${p.toFixed(3)})`,a.lineWidth=1.6+(1-m)*2.5,a.stroke()}a.restore()}else if(e==="prune_wake"){const d=Gs(t/.54)*(1-Gs((t-.72)/.28));if(d>.01){const c=.5+.5*Math.sin(t*Math.PI*10),h=a.createRadialGradient(r,n,l*.22,r,n,l);h.addColorStop(0,"rgba(120,214,240,0)"),h.addColorStop(.62,`rgba(110,204,234,${(d*(.24+.14*c)).toFixed(3)})`),h.addColorStop(1,`rgba(10,32,48,${(d*.78).toFixed(3)})`),a.fillStyle=h,a.fillRect(0,0,i,o)}if(t>=.52&&t<=.76){const c=Gs((t-.52)/.2),h=i*(.03+.99*c*c),m=o*(.56+.48*c);a.save(),a.shadowColor="#d8f4ff",a.shadowBlur=42*(1-c*.4),a.fillStyle=`rgba(246,251,255,${(.35+.65*c).toFixed(3)})`,a.fillRect(r-h*.5,n-m*.5,h,m),a.restore()}else t>.76&&(a.fillStyle=`rgba(235,248,255,${(1-ya((t-.76)/.24)).toFixed(3)})`,a.fillRect(0,0,i,o))}else{const d=t<.43?ya(t/.43):t<.55?1:1-ya((t-.55)/.45),c=(1-d)*l*1.04,h=c*Math.tan(Math.PI/12)+2;for(let m=0;m<12;m++){a.save(),a.translate(r,n),a.rotate(m/12*Ha+d*.42);const u=a.createLinearGradient(c,0,c+l*.55,l*.25);u.addColorStop(0,"#5a4424"),u.addColorStop(.14,"#241e16"),u.addColorStop(1,"#0b0d14"),a.fillStyle=u,a.beginPath(),a.moveTo(c,-h),a.lineTo(c,l*1.4),a.lineTo(l*1.6,l*1.15),a.lineTo(l*1.6,-l*.45),a.closePath(),a.fill(),a.strokeStyle=`rgba(242,198,124,${(.32+.52*d).toFixed(3)})`,a.lineWidth=1.4,a.beginPath(),a.moveTo(c,-h),a.lineTo(c,l*1.4),a.stroke(),a.restore()}if(d>.88){const m=Math.sin(bs((t-.42)/.14)*Math.PI),u=a.createRadialGradient(r,n,0,r,n,l*.35);u.addColorStop(0,`rgba(255,228,168,${(m*.55).toFixed(3)})`),u.addColorStop(1,"rgba(255,228,168,0)"),a.fillStyle=u,a.beginPath(),a.arc(r,n,l*.35,0,Ha),a.fill()}}if(e==="robed_veil_parting"){a.clearRect(0,0,i,o);const d=Math.pow(Math.sin(t*Math.PI),.78),c=t<.48?0:ya((t-.48)/.52),h=a.createLinearGradient(0,0,0,o);h.addColorStop(0,`rgba(6,8,18,${(d*.94).toFixed(3)})`),h.addColorStop(.65,`rgba(18,12,24,${(d*.96).toFixed(3)})`),h.addColorStop(1,`rgba(42,24,18,${(d*.92).toFixed(3)})`),a.fillStyle=h,a.fillRect(0,0,i,o);for(const m of[-1,1])for(let u=0;u<3;u++){const p=r+m*(i*(.06+u*.11)+c*i*(.58+u*.08)),f=o*(.28+u*.05)+(1-d)*44,g=Math.min(i,o)*(.14-u*.018);a.save(),a.beginPath(),a.moveTo(p,f),a.bezierCurveTo(p+g*.45,f+o*.05,p+g*.95,f+o*.25,p+g*1.15,o+12),a.lineTo(p-g*1.15,o+12),a.bezierCurveTo(p-g*.95,f+o*.25,p-g*.45,f+o*.05,p,f),a.closePath();const v=a.createLinearGradient(p,f,p,o);v.addColorStop(0,`rgba(10,10,18,${(d*.95).toFixed(3)})`),v.addColorStop(.75,`rgba(18,14,22,${(d*.85).toFixed(3)})`),v.addColorStop(1,"rgba(24,16,22,0)"),a.fillStyle=v,a.fill(),a.strokeStyle=`rgba(244,190,118,${(d*(.52-u*.12)).toFixed(3)})`,a.lineWidth=1.6,a.stroke(),a.restore()}}else if(e==="foil_prism_fold"){a.clearRect(0,0,i,o);const d=t<.5?ya(t/.5):1-ya((t-.5)/.5),c=Math.max(2,o*(1-d*.96)),h=(o-c)*.5;a.fillStyle=`rgba(5,9,18,${(.96*Math.pow(d,.45)).toFixed(3)})`,a.fillRect(0,0,i,h),a.fillRect(0,o-h,i,h);const m=[h,o-h];a.save(),a.globalCompositeOperation="lighter";for(const u of m){const p=a.createLinearGradient(0,u-14,0,u+14);p.addColorStop(0,"rgba(110,210,255,0)"),p.addColorStop(.45,`rgba(128,220,255,${(d*.72).toFixed(3)})`),p.addColorStop(.55,`rgba(248,196,120,${(d*.85).toFixed(3)})`),p.addColorStop(1,"rgba(248,196,120,0)"),a.fillStyle=p,a.fillRect(0,u-14,i,28)}a.restore()}}}const Rr="i1419-dlg-interactive-css",ep=900,tp=230,co=["standard","editorial","compact"],Fr=["pointerup","pointercancel","lostpointercapture"],Dr="The room thins. Only the steam remains on the glass.",ho={OVERSEER:[[["clinic","No. That memory belongs to your upload morning. I am the ship’s caretaker, here to keep your mind steady for the watch."],["forty-one","I only receive timing beacons from Sol and Alpha Centauri, so I know people are still there. Beyond that, the hull carries no cultural feed."],["shutters","Shutters are unsealing now. Take your time with the sky—if anything feels off, tell me in plain words."]],"Noted. Take a breath before we move on; the hull is in no hurry."],"OTHER ME · 1420":[[["overseer","Mine calls it early wake-up fatigue and offers to tidy a memory room. Politest threat I have heard all morning."],["bearing","Sent. Tell me it is just a smudge on my mirror and I can go back to pretending this is an easy shift."],["awake","About forty minutes. Long enough to lose an argument with my own chair and wonder if you were going to answer."]],"Fourteen minutes each way and we still talk over each other. Give me a second and check that field."],"ACROSS THE TABLE":[[["list","Drop the extra ladder back at your sister’s, pick up the dry cleaning, and tighten that loose hinge under the sink."],["rain","Just enough to rattle the downspout over the porch. You slept straight through it, which means you needed the rest."],["wake you","You always think moving quietly makes it easier. Sit down for five minutes; the toast is not even cold yet."],["friday","Good. Then you still owe me a walk to the bakery before the rain starts back up."]],"You are staring past my shoulder again. Eat before the kettle boils dry."],"INTAKE ASSISTANT":[[["copies","None from your scan yet. You are still in the chair; nothing leaves this floor until you sign off on the baseline."],["original","Yes—up to the moment the cap lifts. After that, the two of you walk out into very different afternoons."],["calibration","Hold your eyes on the amber mark on the far wall. Names drop out of the index first; let them go without chasing them."]],"Keep your breathing even. Two minutes left on the sweep, then you can sit up."],"IN THE GLASS":[[["watch","Because the second hand still jumps half a beat slow, and you hate throwing away things that still mostly work."],["steam","Suit yourself. Just do not blame me when you walk out with shaving soap still behind your ear."]],"Water is going lukewarm anyway. Turn the tap off before the landlord knocks."]},ap=[".vs-stage-overlay .vs-dialogue-ribbon{pointer-events:auto;max-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;transition:width .22s ease,padding .22s ease}.vs-stage-overlay .vs-warmth-track i{transition:width .55s ease-out}",".vs-stage-overlay .vs-dialogue-feed{flex:1 1 auto;min-height:0;overflow-y:auto;justify-content:flex-start;scrollbar-width:thin;scrollbar-color:rgba(244,183,112,.34) transparent}.vs-stage-overlay .vs-dialogue-feed>:first-child{margin-top:auto}.vs-stage-overlay .vs-choices{flex:0 0 auto}",".vs-stage-overlay .vs-entry.is-player.is-audition{display:block}.vs-stage-overlay .vs-entry.is-new{animation:vsDlgFadeIn .28s ease-out both}",".vs-stage-overlay .vs-entry.is-silence{border-left-color:rgba(164,214,236,.68);background:rgba(140,192,220,.05);padding:6px 10px 6px 12px;border-radius:0 4px 4px 0}.vs-stage-overlay .vs-entry.is-silence .vs-entry-speaker{color:#9fd3e8}.vs-stage-overlay .vs-entry.is-silence p{color:#d8e7f0;font-style:italic}",".vs-stage-overlay .vs-choice{position:relative;overflow:hidden;cursor:pointer;user-select:none;touch-action:manipulation;border-radius:3px;transition:background .16s ease,border-color .16s ease,opacity .2s ease,transform .14s ease}.vs-stage-overlay .vs-choice>*{position:relative;z-index:1}.vs-stage-overlay .vs-choice:focus-visible{outline:1px solid rgba(244,183,112,.82);outline-offset:2px}",".vs-stage-overlay .vs-choice.is-ask:hover:not(.is-visited){background:rgba(128,194,219,.14);border-left-color:#a8ddf2;transform:translateX(2px)}.vs-stage-overlay .vs-choice.is-forward:hover:not(.is-visited){background:rgba(235,176,98,.18);border-left-color:#ffd08a;transform:translateX(2px)}",'.vs-stage-overlay .vs-choice.is-prune::before{content:"";position:absolute;inset:0 auto 0 0;width:var(--vs-prune-pct,0%);pointer-events:none;z-index:0;background:linear-gradient(90deg,rgba(164,214,236,.26) 0%,rgba(226,120,128,.44) 72%,rgba(255,168,176,.62) 100%);box-shadow:inset -2px 0 0 rgba(255,204,210,.88);transition:width .22s ease-out}',".vs-stage-overlay .vs-choice.is-prune:hover:not(.is-pruned){background:rgba(226,120,128,.16);border-left-color:#f49da4}.vs-stage-overlay .vs-choice.is-prune.is-holding{border-left-color:#ffb2b9;box-shadow:0 0 18px rgba(226,120,128,.24)}.vs-stage-overlay .vs-choice.is-prune.is-holding::before{transition:none}.vs-stage-overlay .vs-choice.is-prune.is-hold-hint{animation:vsDlgNudge .28s ease}",'.vs-stage-overlay .vs-choice.is-visited{opacity:.52;cursor:default;transform:none}.vs-stage-overlay .vs-choice.is-visited .vs-c-tag::after,.vs-stage-overlay .vs-choice.is-visited .vs-c-num::after{content:" ✓";opacity:.85}.vs-stage-overlay .vs-choice.is-pruned{opacity:.56;border-left-color:rgba(164,214,236,.52);color:#c7d8e4}',".vs-stage-overlay .vs-dlg-reset-row{display:flex;justify-content:flex-end;margin-bottom:6px}.vs-stage-overlay .vs-dlg-reset{appearance:none;border:1px solid rgba(244,183,112,.34);background:rgba(10,14,24,.76);color:#f0d6ad;border-radius:999px;padding:3px 10px;font:600 9.5px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:background .15s,border-color .15s,color .15s}.vs-stage-overlay .vs-dlg-reset:hover{background:rgba(244,183,112,.2);border-color:#f4b770;color:#fff6e6}",'.vs-stage-overlay[data-dialogue-density="compact"] .vs-dialogue-ribbon{width:min(396px,34vw);padding:56px 20px 18px 30px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-dialogue-ribbon.is-orig-comms{padding:13px 16px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-ribbon-head{margin-bottom:8px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-warmth-track{margin-bottom:10px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-dialogue-feed{gap:8px;padding-bottom:10px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-entry p{font-size:13.4px;line-height:1.4}.vs-stage-overlay[data-dialogue-density="compact"] .vs-entry p.vs-mono-line{font-size:11.4px;line-height:1.5}.vs-stage-overlay[data-dialogue-density="compact"] .vs-choices{gap:4px;padding-top:8px}.vs-stage-overlay[data-dialogue-density="compact"] .vs-choice{padding:5px 8px;font-size:12.2px;line-height:1.3}','.vs-stage-overlay[data-dialogue-density="editorial"] .vs-dialogue-ribbon{width:min(516px,43vw);padding:56px 28px 18px 44px}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-dialogue-ribbon.is-orig-comms{padding:20px 24px}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-dialogue-feed{gap:13px;padding-bottom:14px}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-entry{padding-left:14px}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-entry p{font-size:15.8px;line-height:1.54;letter-spacing:.006em}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-entry p.vs-mono-line{font-size:12.8px;line-height:1.65}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-choices{gap:6px;padding-top:10px}.vs-stage-overlay[data-dialogue-density="editorial"] .vs-choice{padding:7px 11px;font-size:13.8px;line-height:1.36}',"@keyframes vsDlgFadeIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}@keyframes vsDlgNudge{0%,100%{transform:translateX(0)}35%{transform:translateX(4px)}70%{transform:translateX(-2px)}}"].join("");class sp{constructor(e,t){if(this.stageOverlayEl=e,this.cb=t,!document.getElementById(Rr)){const a=document.createElement("style");a.id=Rr,a.textContent=ap,document.head.appendChild(a)}this.stageOverlayEl.dataset.dialogueDensity=this.density,this.stageOverlayEl.addEventListener("click",this.onClick),this.stageOverlayEl.addEventListener("pointerdown",this.onPointerDown),Fr.forEach(a=>this.stageOverlayEl.addEventListener(a,this.onPointerEnd)),window.addEventListener("blur",this.onWindowBlur)}density="standard";audioCtx=null;holdEl=null;holdPointerId=null;holdStartMs=0;holdRaf=0;timers=new Set;disposed=!1;onClick=e=>this.handleClick(e);onPointerDown=e=>this.handlePointerDown(e);onPointerEnd=e=>{this.holdEl&&(this.holdPointerId===null||e.pointerId===this.holdPointerId)&&this.cancelHold(!0)};onWindowBlur=()=>this.cancelHold(!0);getDensity(){return this.density}setDensity(e){this.disposed||(this.density=e,this.stageOverlayEl.dataset.dialogueDensity=e)}cycleDensity(){const e=co[(co.indexOf(this.density)+1)%co.length];return this.setDensity(e),e}resetExchange(){if(this.disposed)return;this.clearTimers(),this.cancelHold(!0),this.stageOverlayEl.querySelectorAll(".vs-entry.is-audition, .vs-dlg-reset-row").forEach(a=>a.remove()),this.stageOverlayEl.querySelectorAll(".vs-choice").forEach(a=>{a.classList.remove("is-visited","is-pruned","is-holding","is-hold-hint"),a.style.removeProperty("--vs-prune-pct")});const e=this.stageOverlayEl.querySelectorAll(".vs-dialogue-feed .vs-entry"),t=e[e.length-1];t&&(t.classList.remove("is-history"),t.classList.add("is-current")),this.cb.onResetRequested()}dispose(){this.disposed||(this.disposed=!0,this.clearTimers(),this.cancelHold(!0),this.stageOverlayEl.removeEventListener("click",this.onClick),this.stageOverlayEl.removeEventListener("pointerdown",this.onPointerDown),Fr.forEach(e=>this.stageOverlayEl.removeEventListener(e,this.onPointerEnd)),window.removeEventListener("blur",this.onWindowBlur),this.audioCtx&&(this.audioCtx.close().catch(()=>{}),this.audioCtx=null))}handleClick(e){const t=this.disposed?null:e.target;if(!t)return;if(t.closest("[data-dlg-reset]")){e.preventDefault(),this.resetExchange();return}const a=t.closest(".vs-choice");if(!a||!this.stageOverlayEl.contains(a))return;if(a.classList.contains("is-prune")){a.classList.contains("is-pruned")||(a.classList.remove("is-hold-hint"),a.offsetWidth,a.classList.add("is-hold-hint"));return}if(a.classList.contains("is-visited")||!a.classList.contains("is-ask")&&!a.classList.contains("is-forward"))return;const i=this.stageOverlayEl.querySelector(".vs-dialogue-feed"),o=a.querySelectorAll("span"),r=(o[o.length-1]?.textContent??a.textContent??"").trim();if(!i||!r)return;a.classList.add("is-visited"),this.demoteCurrent(i),this.appendEntry(i,"YOU",r.startsWith("“")?r:`“${r}”`,["is-player","is-audition","is-new"],!1),this.ensureResetPill(),this.playChime(a.classList.contains("is-ask")?"ask":"forward");const n=this.cb.getStageId(),l=this.resolveSpeaker(n),[d,c]=ho[l]??ho["ACROSS THE TABLE"],h=r.toLowerCase(),m=d.find(([p])=>h.includes(p))?.[1]??c,u=window.setTimeout(()=>{this.timers.delete(u),!(this.disposed||!i.isConnected)&&(this.demoteCurrent(i),this.appendEntry(i,l,`“${m}”`,["is-current","is-audition","is-new"],n==="overseer_wakeup"),this.cb.onChoiceAuditioned?.(l,m))},tp);this.timers.add(u)}handlePointerDown(e){if(this.disposed||e.pointerType==="mouse"&&e.button!==0)return;const t=e.target?.closest(".vs-choice.is-prune");if(!t||!this.stageOverlayEl.contains(t)||t.classList.contains("is-pruned"))return;e.preventDefault(),this.cancelHold(!0),this.holdEl=t,this.holdPointerId=e.pointerId,this.holdStartMs=performance.now(),t.classList.remove("is-hold-hint"),t.classList.add("is-holding"),t.style.setProperty("--vs-prune-pct","0%");try{t.setPointerCapture(e.pointerId)}catch{}const a=i=>{if(this.disposed||this.holdEl!==t||!t.isConnected){this.cancelHold(!0);return}const o=Math.min(1,(i-this.holdStartMs)/ep);t.style.setProperty("--vs-prune-pct",`${(o*100).toFixed(1)}%`),o>=1?(this.cancelHold(!1),this.completePrune()):this.holdRaf=requestAnimationFrame(a)};this.holdRaf=requestAnimationFrame(a)}cancelHold(e){if(this.holdRaf&&(cancelAnimationFrame(this.holdRaf),this.holdRaf=0),this.holdEl){if(this.holdPointerId!==null)try{this.holdEl.releasePointerCapture(this.holdPointerId)}catch{}this.holdEl.classList.remove("is-holding"),e&&this.holdEl.style.setProperty("--vs-prune-pct","0%")}this.holdEl=null,this.holdPointerId=null}completePrune(){const e=this.readRibbonWarmth();this.playChime("prune"),this.cb.onTriggerPrune();const t=this.readRibbonWarmth();e!==null&&t===e&&this.syncRibbonWarmth(Math.max(18,e-18));const a=this.stageOverlayEl.querySelector(".vs-choice.is-prune");a&&(a.classList.add("is-visited","is-pruned"),a.style.setProperty("--vs-prune-pct","100%"));const i=this.stageOverlayEl.querySelector(".vs-dialogue-feed");i&&(this.demoteCurrent(i),this.appendEntry(i,"ROOM RELEASED · −18% MAX WARMTH",`“${Dr}”`,["is-current","is-silence","is-audition","is-new"],!0),this.ensureResetPill()),this.cb.onChoiceAuditioned?.("SILENCE",Dr)}resolveSpeaker(e){const t=this.stageOverlayEl.querySelector(".vs-entry:not(.is-player):not(.is-silence) .vs-entry-speaker")?.textContent?.trim();return t&&ho[t]?t:e==="overseer_wakeup"?"OVERSEER":e==="sibling_comms"?"OTHER ME · 1420":"ACROSS THE TABLE"}demoteCurrent(e){e.querySelectorAll(".vs-entry.is-current").forEach(t=>{t.classList.remove("is-current"),t.classList.add("is-history")})}appendEntry(e,t,a,i,o){const r=document.createElement("div");r.className=["vs-entry",...i].join(" ");const n=document.createElement("div");n.className="vs-entry-speaker",n.textContent=t;const l=document.createElement("p");o&&(l.className="vs-mono-line"),l.textContent=a,r.append(n,l),e.appendChild(r),e.scrollTop=e.scrollHeight}ensureResetPill(){const e=this.stageOverlayEl.querySelector(".vs-choices");if(!e||this.stageOverlayEl.querySelector("[data-dlg-reset]"))return;const t=document.createElement("div");t.className="vs-dlg-reset-row",t.innerHTML='<button type="button" class="vs-dlg-reset" data-dlg-reset="1">↻ Reset Exchange</button>',e.parentElement?.insertBefore(t,e)}readRibbonWarmth(){const e=(this.stageOverlayEl.querySelector(".vs-warmth-val")?.textContent??"").match(/(\d+)/);return e?Number(e[1]):null}syncRibbonWarmth(e){const t=this.stageOverlayEl.querySelector(".vs-warmth-val");t&&(t.textContent=(t.textContent??"").replace(/\d+/,String(e)));const a=this.stageOverlayEl.querySelector(".vs-warmth-track i");a&&(a.style.width=`${e}%`);const i=this.stageOverlayEl.querySelector(".vs-warmth-bar-row span:first-child");i&&/MEMORY|ASH/.test(i.textContent??"")&&(i.textContent=e>=65?"WARM MEMORY":e>=45?"COOLING MEMORY":"FADING ASH")}playChime(e){try{const t=window.AudioContext??window.webkitAudioContext;if(!t)return;this.audioCtx??=new t,this.audioCtx.state==="suspended"&&this.audioCtx.resume();const a=this.audioCtx.currentTime,i=e==="ask"?[528,660]:e==="forward"?[392,587.33]:[440,293.66],o=e==="prune"?.65:.2;i.forEach((r,n)=>{const l=this.audioCtx.createOscillator(),d=this.audioCtx.createGain(),c=a+n*.055;l.type="sine",l.frequency.setValueAtTime(r,c),d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(e==="prune"?.028:.02,c+.02),d.gain.exponentialRampToValueAtTime(1e-4,c+o),l.connect(d),d.connect(this.audioCtx.destination),l.start(c),l.stop(c+o+.02)})}catch{}}clearTimers(){this.timers.forEach(e=>window.clearTimeout(e)),this.timers.clear()}}const Lr="i1419-sky-game-css",Ga=Math.PI*2,ip=1.1,xa=[139,233,192],po="600 10px ui-monospace,SFMono-Regular,Menlo,monospace",ps=[{id:"visible",label:"Visible",key:"1",rgb:[240,196,130]},{id:"nir",label:"Near-IR",key:"2",rgb:[255,162,114]},{id:"radio",label:"1420 MHz",key:"3",rgb:[126,232,255]}],wa=[{title:"LNS-04 · Cluster J1419-A Straight Seam",band:"nir",bandLabel:"Near-IR 1420 nm",glyph:"seam",cx:.64,cy:.36,ax:.11,ay:.08,fx:.31,fy:.23,ph:.5},{title:"SIG-1420 · Sibling Probe Carrier Echo",band:"radio",bandLabel:"Radio 1420 MHz",glyph:"carrier",cx:.34,cy:.42,ax:.09,ay:.09,fx:.27,fy:.37,ph:1.9},{title:"HRZ-93 · 93-Bly Boundary Parity Break",band:"visible",bandLabel:"Optical Deep-Field",glyph:"horizon",cx:.56,cy:.52,ax:.12,ay:.08,fx:.22,fy:.33,ph:3.1}],Tt=(s,e,t)=>s<e?e:s>t?t:s,rt=(s,e)=>`rgba(${Math.round(s[0])},${Math.round(s[1])},${Math.round(s[2])},${e.toFixed(3)})`,op=".vs-sky-game-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:410;pointer-events:none}.vs-sky-game-canvas[hidden],.vs-sky-game-hud[hidden]{display:none!important}.vs-sky-game-hud{position:fixed;left:18px;bottom:76px;z-index:420;width:min(368px,calc(100vw - 36px));padding:10px 12px;pointer-events:auto;background:rgba(6,11,20,.88);backdrop-filter:blur(12px);border:1px solid rgba(239,189,124,.42);border-radius:6px;box-shadow:0 14px 38px rgba(0,0,0,.68),inset 0 1px 0 rgba(255,236,200,.1);color:#f3ebde;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif}.vs-sg-row{display:flex;align-items:center;justify-content:space-between;gap:6px}.vs-sg-kicker{font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;color:#efbd7c;text-transform:uppercase}.vs-sg-pill{font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;padding:3px 6px;border-radius:3px;border:1px solid rgba(239,189,124,.32);background:rgba(239,189,124,.1);color:#f6e6cb}.vs-sg-pill.is-done{border-color:rgba(139,233,192,.55);background:rgba(139,233,192,.14);color:#8be9c0}.vs-sg-title{margin:6px 0 2px;font:600 12px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;color:#fff7e8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vs-sg-meta{display:flex;justify-content:space-between;gap:8px;font:500 10px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;color:rgba(202,220,238,.78)}.vs-sg-snr.is-high{color:#8be9c0}.vs-sg-snr.is-low{color:#efbd7c}.vs-sg-bands{display:flex;align-items:center;gap:5px;margin-top:8px;flex-wrap:wrap}.vs-sg-btn{appearance:none;border:1px solid rgba(186,216,246,.24);background:rgba(14,23,38,.86);color:#d7e7f8;border-radius:4px;padding:4px 7px;font:600 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;transition:border-color .14s,background .14s,color .14s}.vs-sg-btn:hover{border-color:rgba(239,189,124,.65);color:#fff6e6}.vs-sg-btn.is-active{border-color:rgba(239,189,124,.82);background:rgba(239,189,124,.18);color:#fff5e2}.vs-sg-btn.is-match{border-color:rgba(139,233,192,.85);background:rgba(139,233,192,.16);color:#a7f5d2}.vs-sg-btn.is-icon{padding:3px 6px}.vs-sg-btn.is-replay{margin-left:auto;border-color:rgba(139,233,192,.55);background:rgba(139,233,192,.14);color:#b7f7d8}.vs-sg-meter{height:3px;margin-top:8px;background:rgba(182,218,254,.15);border-radius:2px;overflow:hidden}.vs-sg-meter i{display:block;height:100%;width:0;background:linear-gradient(90deg,#efbd7c,#8be9c0);transition:width .08s linear}.vs-sg-cue{margin:6px 0 0;font:500 10.5px/1.35 -apple-system,BlinkMacSystemFont,Inter,sans-serif;color:#bfd4e8}";class rp{constructor(e,t){if(this.cb=t,!document.getElementById(Lr)){const o=document.createElement("style");o.id=Lr,o.textContent=op,document.head.appendChild(o)}this.canvas=document.createElement("canvas"),this.canvas.className="vs-sky-game-canvas",this.canvas.hidden=!0,this.ctx=this.canvas.getContext("2d"),this.hudEl=document.createElement("aside"),this.hudEl.className="vs-sky-game-hud",this.hudEl.hidden=!0,this.hudEl.setAttribute("aria-label","Deep-Sky Optical Anomaly Hunt");const a=ps.map(o=>`<button type="button" class="vs-sg-btn" data-band="${o.id}">[${o.key}] ${o.label}</button>`).join("");this.hudEl.innerHTML=`<div class="vs-sg-row"><span class="vs-sg-kicker">◎ Deep-Sky Anomaly Hunt</span><div class="vs-sg-row"><span class="vs-sg-pill" data-count>0/3</span><button type="button" class="vs-sg-btn is-icon" data-audio title="Toggle harmonic audio">🔊</button><button type="button" class="vs-sg-btn is-icon" data-close title="Hide anomaly hunt">✕</button></div></div><div class="vs-sg-title" data-title></div><div class="vs-sg-meta"><span data-req></span><span class="vs-sg-snr" data-snr>SNR 0%</span></div><div class="vs-sg-bands">${a}<button type="button" class="vs-sg-btn is-replay" data-replay hidden>↻ Replay Hunt</button></div><div class="vs-sg-meter"><i data-bar></i></div><p class="vs-sg-cue" data-cue></p>`,e.append(this.canvas,this.hudEl);const i=o=>this.hudEl.querySelector(o);this.ui={count:i("[data-count]"),title:i("[data-title]"),req:i("[data-req]"),snr:i("[data-snr]"),bar:i("[data-bar]"),cue:i("[data-cue]"),audio:i("[data-audio]"),replay:i("[data-replay]")};for(const o of ps){const r=i(`[data-band="${o.id}"]`);r.onclick=()=>this.setBand(o.id,!0),this.bandBtns.set(o.id,r)}this.ui.audio.onclick=()=>{this.st.audioOn=!this.st.audioOn,this.ui.audio.textContent=this.st.audioOn?"🔊":"🔇",this.st.audioOn&&this.tone(660,.06,.035)},this.ui.replay.onclick=()=>this.resetHunt(!0),i("[data-close]").onclick=()=>this.setActive(!1),this.bindEvents(!0),this.resize(),this.view.rx=this.view.w*.5,this.view.ry=this.view.h*.5,this.syncHud()}canvas;ctx;hudEl;ui;bandBtns=new Map;navKeys=new Set;audioCtx=null;st={active:!1,disposed:!1,reduced:!1,warmth:90,band:"visible",idx:0,lock:0,snr:0,audioOn:!0,pingCd:0,t:0,lastMs:0,raf:0,flash:0};view={w:1280,h:720,rx:640,ry:360,tx:800,ty:260};hold={ptr:!1,space:!1};burst={x:0,y:0,t:1,tag:""};isActive(){return this.st.active}toggle(){return this.setActive(!this.st.active),this.st.active}setWarmth(e){this.st.warmth=Tt(e,0,100),this.hudEl.style.borderColor=rt(this.goldRgb(),.44)}setActive(e){const t=this.st;t.disposed||t.active===e||(t.active=e,this.canvas.hidden=!e,this.hudEl.hidden=!e,this.clearInputs(),e?(t.reduced=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,this.resize(),t.idx>=wa.length&&this.resetHunt(!1),t.lastMs=performance.now(),this.syncHud(),cancelAnimationFrame(t.raf),t.raf=requestAnimationFrame(this.loop)):cancelAnimationFrame(t.raf),this.cb?.onActiveChange?.(e))}dispose(){const e=this.st;e.disposed||(e.disposed=!0,e.active=!1,cancelAnimationFrame(e.raf),this.bindEvents(!1),this.audioCtx&&(this.audioCtx.close().catch(()=>{}),this.audioCtx=null),this.canvas.remove(),this.hudEl.remove())}goldRgb(){const e=this.st.warmth/100;return[142+97*e,208-19*e,240-116*e]}bindEvents(e){const t=e?window.addEventListener.bind(window):window.removeEventListener.bind(window);t("resize",this.onResize),t("pointermove",this.onPointerMove),t("pointerdown",this.onPointerDown),t("pointerup",this.onPointerUp),t("pointercancel",this.onPointerUp),t("keydown",this.onKeyDown,!0),t("keyup",this.onKeyUp,!0),t("blur",this.clearInputs)}resetHunt(e){Object.assign(this.st,{idx:0,lock:0,snr:0,band:"visible",flash:0}),this.burst.t=1,e&&this.tone(520,.08,.035),this.syncHud()}setBand(e,t){this.st.band!==e&&(this.st.band=e,t&&this.tone(wa[this.st.idx]?.band===e?820:540,.055,.03),this.syncHud())}resize(){const e=Math.min(2,window.devicePixelRatio||1),t=this.view;t.w=Math.max(1,window.innerWidth),t.h=Math.max(1,window.innerHeight),this.canvas.width=Math.round(t.w*e),this.canvas.height=Math.round(t.h*e),this.ctx?.setTransform(e,0,0,e,0,0),t.rx=Tt(t.rx,24,t.w-24),t.ry=Tt(t.ry,24,t.h-24)}onResize=()=>{this.st.disposed||this.resize()};onPointerMove=e=>{this.st.active&&(this.view.rx=e.clientX,this.view.ry=e.clientY)};onPointerUp=()=>{this.hold.ptr=!1};clearInputs=()=>{this.hold.ptr=!1,this.hold.space=!1,this.navKeys.clear()};onPointerDown=e=>{!this.st.active||e.button!==0||e.target?.closest(".vs-sky-game-hud,.vs-dock,.vs-drawer,button,input,select,a")||(this.view.rx=e.clientX,this.view.ry=e.clientY,this.hold.ptr=!0,this.unlockAudio())};onKeyDown=e=>{!this.st.active||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||(e.key==="1"||e.key==="2"||e.key==="3"?(e.preventDefault(),e.stopImmediatePropagation(),this.unlockAudio(),this.setBand(ps[Number(e.key)-1].id,!0)):e.code==="Space"?(e.preventDefault(),e.stopImmediatePropagation(),this.hold.space=!0,this.unlockAudio()):e.key.startsWith("Arrow")&&(e.preventDefault(),this.navKeys.add(e.key)))};onKeyUp=e=>{e.code==="Space"&&(this.hold.space=!1),this.navKeys.delete(e.key)};unlockAudio(){if(!(!this.st.audioOn||this.st.disposed))try{const e=window.AudioContext||window.webkitAudioContext;!this.audioCtx&&e&&(this.audioCtx=new e),this.audioCtx?.state==="suspended"&&this.audioCtx.resume().catch(()=>{})}catch{}}tone(e,t,a,i=0){if(!this.st.audioOn||this.st.disposed)return;this.unlockAudio();const o=this.audioCtx;if(!(!o||o.state!=="running"))try{const r=o.currentTime+i,n=o.createOscillator(),l=o.createGain();n.type="sine",n.frequency.setValueAtTime(e,r),l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(a,r+.014),l.gain.exponentialRampToValueAtTime(1e-4,r+t),n.connect(l),l.connect(o.destination),n.start(r),n.stop(r+t+.02)}catch{}}loop=e=>{const t=this.st,a=this.view;if(t.disposed||!t.active)return;t.raf=requestAnimationFrame(this.loop);const i=Tt((e-t.lastMs)/1e3,.001,.08);t.lastMs=e,t.t+=i,t.pingCd=Math.max(0,t.pingCd-i),this.burst.t<1&&(this.burst.t=Math.min(1,this.burst.t+i/(t.reduced?.5:.95))),t.flash>0&&(t.flash=Math.max(0,t.flash-i*.65));const o=360*i;a.rx=Tt(a.rx+((this.navKeys.has("ArrowRight")?1:0)-(this.navKeys.has("ArrowLeft")?1:0))*o,20,a.w-20),a.ry=Tt(a.ry+((this.navKeys.has("ArrowDown")?1:0)-(this.navKeys.has("ArrowUp")?1:0))*o,20,a.h-20);const r=wa[t.idx];if(r){const n=t.reduced?0:t.t;a.tx=Tt((r.cx+Math.sin(n*r.fx+r.ph)*r.ax)*a.w,72,a.w-72),a.ty=Tt((r.cy+Math.cos(n*r.fy+r.ph*1.4)*r.ay)*a.h,72,a.h-132);const l=Math.min(a.w,a.h),d=Math.hypot(a.tx-a.rx,a.ty-a.ry),c=t.band===r.band;t.snr=Tt(Tt(1-d/(l*.34),0,1)*(c?1:.36)+(c?.08:.02),0,1),(this.hold.ptr||this.hold.space)&&d<=Math.max(84,l*.14)?(t.lock=Tt(t.lock+i*((c?1:.42)/ip),0,1),t.pingCd<=0&&(this.tone(360+t.lock*300,.12,c?.042:.024),t.pingCd=c?.17:.28),t.lock>=1&&this.completeAnomaly(r)):t.lock=Math.max(0,t.lock-i*1.45)}else t.snr=1,t.lock=1;this.syncHud(),this.render()};completeAnomaly(e){const t=this.st;this.burst={x:this.view.tx,y:this.view.ty,t:0,tag:e.title.split("·")[0].trim()},t.idx+=1,t.lock=0,t.idx>=wa.length?(t.flash=1,[528,660,792,1056].forEach((a,i)=>this.tone(a,.48,.055,i*.075))):(this.tone(528,.42,.06),this.tone(792,.48,.045,.04)),this.cb?.onLockComplete?.(e.title,t.idx,wa.length)}syncHud(){const e=this.st,t=wa[e.idx],a=!t,i=this.ui;i.count.textContent=a?"3/3 COMPLETE":`${e.idx}/${wa.length}`,i.count.classList.toggle("is-done",a),i.replay.hidden=!a;for(const l of ps){const d=this.bandBtns.get(l.id),c=e.band===l.id;d.classList.toggle("is-active",c),d.classList.toggle("is-match",c&&!!(t&&t.band===l.id))}if(a){i.title.textContent="3/3 ANOMALIES LOGGED · SURVEY COMPLETE",i.req.textContent="ALL BANDS VERIFIED",i.snr.textContent="SNR 100%",i.snr.className="vs-sg-snr is-high",i.bar.style.width="100%",i.cue.textContent="Optical survey sealed. Click Replay Hunt to run another sweep.";return}const o=e.band===t.band,r=Math.round(e.snr*100),n=Math.hypot(this.view.tx-this.view.rx,this.view.ty-this.view.ry)<=Math.max(84,Math.min(this.view.w,this.view.h)*.14);i.title.textContent=t.title,i.req.textContent=`Band: ${t.bandLabel}`,i.snr.textContent=`SNR ${r}%`,i.snr.className=`vs-sg-snr ${o&&r>=55?"is-high":"is-low"}`,i.bar.style.width=`${Math.round(e.lock*100)}%`,i.cue.textContent=e.lock>.03?`Integrating Zeiss lock ${Math.round(e.lock*100)}%${o?" · Optimal band":` · Tune ${t.bandLabel} for full SNR`}`:n?o?"Target in aperture · Hold Click or [Space] to lock.":`Near target · Tune ${t.bandLabel} then hold Click / [Space].`:`Follow gold bearing chevron · Tune ${t.bandLabel} ([1]/[2]/[3]).`}render(){const e=this.ctx;if(!e)return;const t=this.st,a=this.view;e.clearRect(0,0,a.w,a.h);const i=this.goldRgb(),o=(ps.find(l=>l.id===t.band)??ps[0]).rgb,r=(l,d,c,h=0,m=Ga)=>{e.beginPath(),e.arc(l,d,c,h,m),e.stroke()},n=wa[t.idx];if(n){const l=Math.hypot(a.tx-a.rx,a.ty-a.ry),d=t.band===n.band,c=Tt((t.snr-.14)/.72,0,1);if(c>.02){e.save(),e.translate(a.tx,a.ty);const p=(18+c*14)*(t.reduced?1:1+Math.sin(t.t*3.2)*.07);if(e.strokeStyle=rt(d?xa:o,c*(d?.85:.48)),e.lineWidth=1.25,n.glyph==="seam")r(0,0,p*.78,.25,Math.PI-.25),r(0,0,p*.78,Math.PI+.25,Ga-.25),e.beginPath(),e.moveTo(-p*1.15,0),e.lineTo(p*1.15,0),e.stroke();else if(n.glyph==="carrier")r(0,0,p*.62,-.9,.9),r(0,0,p*.96,Math.PI-.9,Math.PI+.9);else{e.beginPath();for(let f=0;f<6;f++){const g=f/6*Ga-Math.PI/6;e[f?"lineTo":"moveTo"](Math.cos(g)*p,Math.sin(g)*p)}e.closePath(),e.stroke()}e.restore()}const h=t.lock,m=36-h*4,u=9-h*3;e.save(),e.translate(a.rx,a.ry),e.strokeStyle=rt(h>.02?xa:i,.52+h*.35),e.lineWidth=1.1,e.beginPath(),e.arc(0,0,m,0,Ga);for(let p=0;p<24;p++){const f=p/24*Ga,g=p%6?3:6;e.moveTo(Math.cos(f)*(m-g),Math.sin(f)*(m-g)),e.lineTo(Math.cos(f)*m,Math.sin(f)*m)}if(e.moveTo(-22,0),e.lineTo(-u,0),e.moveTo(u,0),e.lineTo(22,0),e.moveTo(0,-22),e.lineTo(0,-u),e.moveTo(0,u),e.lineTo(0,22),e.stroke(),e.save(),e.strokeStyle=rt(d?xa:o,.8),e.lineWidth=1.8,d||e.setLineDash([3,4]),r(0,0,m+7,Math.PI*.65,Math.PI*.65+t.snr*Math.PI*.7),e.restore(),l>30){const p=m+18;e.save(),e.rotate(Math.atan2(a.ty-a.ry,a.tx-a.rx)),e.strokeStyle=rt(i,.92),e.lineWidth=1.6,e.beginPath(),e.moveTo(p+8,0),e.lineTo(p-3,-5.5),e.moveTo(p+8,0),e.lineTo(p-3,5.5),e.stroke(),e.strokeStyle=rt(i,.45),e.lineWidth=1,r(0,0,p-2,-.32,.32),e.restore()}if(h>.01){const p=m+12+h*14,f=t.reduced?0:t.t*1.4;e.strokeStyle=rt(xa,.95),e.lineWidth=2.4,r(0,0,m+3,-Math.PI/2,-Math.PI/2+h*Ga),e.strokeStyle=rt(i,.55+h*.35),e.lineWidth=1.1;for(let g=0;g<3;g++){const v=f+g/3*Ga;r(0,0,p,v,v+1.15)}e.fillStyle=rt(xa,.95),e.font=po,e.textAlign="center",e.fillText(`LOCK ${Math.round(h*100)}%`,0,m+28)}e.restore()}else{const l=a.w*.5,d=a.h*.44,c=72+(t.reduced?0:Math.sin(t.t*1.4)*3)+t.flash*28;e.save(),e.strokeStyle=rt(xa,.68+t.flash*.25),e.lineWidth=1.4,r(l,d,c),e.strokeStyle=rt(i,.48),r(l,d,c+10,-Math.PI*.75,Math.PI*.25),e.fillStyle=rt([255,247,232],.95),e.font=po,e.textAlign="center",e.fillText("3/3 ANOMALIES LOGGED · SURVEY COMPLETE",l,d+c+28),e.restore()}if(this.burst.t<1){const l=1-Math.pow(1-this.burst.t,3),d=1-this.burst.t;e.save(),e.translate(this.burst.x,this.burst.y),e.strokeStyle=rt(xa,d*.92),e.lineWidth=1.8,r(0,0,20+l*86),e.strokeStyle=rt(i,d*.72),e.lineWidth=1,r(0,0,12+l*50),e.fillStyle=rt(xa,d*.95),e.font=po,e.textAlign="center",e.fillText(`✓ ${this.burst.tag} LOCKED`,0,-24-l*18),e.restore()}}}const Or="i1419-hybrid-mixer-css",qr="📝 Save Mix to Director Feedback Export",np=[28,36,54,68,74,84,90],$r=[{id:"0",label:"0 · Live"},{id:"a",label:"A · Layout"},{id:"b",label:"B · 3D I"},{id:"c",label:"C · 3D II"},{id:"d",label:"D · 2D Lab"}],Wr=["name","titleVariant","dreamBiomeVariant","robedFiguresOn","dreamFilter","dreamAtmosphere","lightMood","prismFold","warmthPct","minigameShell","minigameGrade","gameplayMode","note"],Us=s=>s.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Et=s=>s[Math.floor(Math.random()*s.length)],Io=s=>Math.max(18,Math.min(100,Math.round(Number.isFinite(s)?s:90)));function Br(s,e){return{name:`${s.shortName} Custom`,basePackId:s.id,titleVariant:s.stagePicks.title,dreamBiomeVariant:s.stagePicks.dream_hub,dreamFilter:s.dreamFilter,dreamAtmosphere:s.dreamAtmosphere,lightMood:s.lightMood,prismFold:s.lens,warmthPct:Io(s.warmth),robedFiguresOn:e?.robedFiguresOn??!1,minigameChoice:s.minigamePack.choice,minigameShell:s.minigamePack.shell,minigameGrade:s.minigamePack.grade,gameplayMode:s.minigamePack.gameplayMode,note:e?.note??""}}function Nr(s){return`?${new URLSearchParams({minigamestudio:"1",view:s.minigameChoice,shell:s.minigameShell,grade:s.minigameGrade,gmode:s.gameplayMode}).toString()}`}function lp(s){const e=new URLSearchParams({visualstudio:"1",stage:"dream_hub",variant:s.dreamBiomeVariant,filter:s.dreamFilter,warmth:String(s.warmthPct)});return s.dreamAtmosphere!=="none"&&e.set("fx",s.dreamAtmosphere),s.lightMood!=="default"&&e.set("mood",s.lightMood),s.prismFold>0&&e.set("prism",String(s.prismFold)),`?${e.toString()}`}function cp(){if(typeof document>"u"||document.getElementById(Or))return;const s=document.createElement("style");s.id=Or,s.textContent=`
    .hm-backdrop{position:fixed;inset:0;z-index:9360;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(3,5,11,.80);backdrop-filter:blur(10px)}
    .hm-backdrop[hidden]{display:none!important}
    .hm-sheet{width:min(1120px,100%);max-height:94vh;display:flex;flex-direction:column;background:rgba(7,10,18,.95);backdrop-filter:blur(18px);border:1px solid #f4b770;border-radius:8px;box-shadow:0 32px 96px rgba(0,0,0,.84);color:#e8f1fa;font-family:system-ui,-apple-system,sans-serif;overflow:hidden}
    .hm-head,.hm-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:9px 16px}
    .hm-head{border-bottom:1px solid rgba(244,183,112,.26);background:rgba(12,18,30,.92)}
    .hm-head small,.hm-sec,.hm-quick-lbl{font:600 9.5px ui-monospace,monospace;letter-spacing:.15em;text-transform:uppercase;color:#f4b770}
    .hm-head h2{margin:2px 0 0;font:400 17px/1.2 Georgia,serif;color:#fff7e8}
    .hm-quick{display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:8px 16px;border-bottom:1px solid rgba(182,218,254,.14);background:rgba(10,15,26,.74)}
    .hm-quick-lbl{color:#9fc4e6;margin-right:2px}
    .hm-pack-dot{width:8px;height:8px;border-radius:50%;display:inline-block;border:1px solid rgba(255,255,255,.35)}
    .hm-body{flex:1;min-height:0;overflow-y:auto;padding:11px 16px;display:grid;grid-template-columns:1fr 1fr;gap:14px}
    @media (max-width:820px){.hm-body{grid-template-columns:1fr}}
    .hm-col,.hm-field{display:flex;flex-direction:column}
    .hm-col{gap:10px}
    .hm-field{gap:4px}
    .hm-sec{padding-bottom:4px;border-bottom:1px solid rgba(244,183,112,.22)}
    .hm-field label{display:flex;align-items:center;justify-content:space-between;font:600 10.5px ui-monospace,monospace;letter-spacing:.06em;color:#b8d1ea}
    .hm-field label em{font-style:normal;color:#f4b770}
    .hm-input,.hm-select,.hm-note{width:100%;box-sizing:border-box;padding:7px 9px;background:rgba(4,7,14,.92);border:1px solid rgba(182,218,254,.24);border-radius:4px;color:#f4eee2;font:400 12.5px/1.35 system-ui,-apple-system,sans-serif}
    .hm-input:focus,.hm-select:focus,.hm-note:focus{outline:none;border-color:#f4b770}
    .hm-note{min-height:92px;resize:vertical}
    .hm-check{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 10px;background:rgba(14,22,36,.65);border:1px solid rgba(182,218,254,.2);border-radius:4px;cursor:pointer;font-size:12px;color:#d8e8f8}
    .hm-check span{display:flex;align-items:center;gap:8px}
    .hm-check input,.hm-range{accent-color:#f4b770;cursor:pointer}
    .hm-check input{width:15px;height:15px}
    .hm-check b{font:600 10px ui-monospace,monospace;letter-spacing:.08em;padding:2px 6px;border-radius:3px;background:rgba(182,218,254,.12);color:#9fc4e6}
    .hm-check b.is-on{background:rgba(244,183,112,.22);color:#f4b770}
    .hm-range{width:100%}
    .hm-choices{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
    .hm-summary{padding:8px 10px;border-radius:4px;background:rgba(12,20,34,.75);border:1px solid rgba(182,218,254,.16);border-left:2px solid #f4b770;font:500 10.5px/1.45 ui-monospace,monospace;color:#a9cde8;word-break:break-word}
    .hm-foot{border-top:1px solid rgba(244,183,112,.24);background:rgba(6,9,17,.96)}
    .hm-foot-grp{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
    .hm-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 10px;border-radius:4px;border:1px solid rgba(182,218,254,.24);background:rgba(8,14,24,.9);color:#cde0f2;font:600 11px/1.2 ui-monospace,monospace;letter-spacing:.04em;cursor:pointer;text-decoration:none;transition:border-color .14s,background .14s,color .14s}
    .hm-btn:hover,.hm-btn[aria-pressed='true'],.hm-btn.is-gold{border-color:#f4b770;color:#fff8ea}
    .hm-btn[aria-pressed='true'],.hm-btn.is-gold{background:rgba(244,183,112,.22)}
    .hm-btn.is-mint{background:rgba(139,233,192,.16);border-color:#8be9c0;color:#e8fff5}
  `,document.head.appendChild(s)}class dp{constructor(e){this.cb=e,cp(),this.mix=Br(tt[0]),this.el=document.createElement("aside"),this.el.className="hm-backdrop",this.el.hidden=!0,this.el.innerHTML=this.renderTemplate(),this.el.addEventListener("click",t=>{t.target===this.el&&this.hide()}),document.body.appendChild(this.el),this.bindEvents(),this.syncControls(),window.addEventListener("keydown",this.onKeyBound)}el;mix;open=!1;saveTimer=null;titleVariants=ve("title").variants;dreamVariants=ve("dream_hub").variants;onKeyBound=e=>{e.key==="Escape"&&this.open&&(e.preventDefault(),this.hide())};isOpen(){return this.open}hide(){this.open=!1,this.el.hidden=!0}toggle(){this.open?this.hide():this.show()}show(){this.applyPartial(this.cb.getCurrentMix()),this.open=!0,this.el.hidden=!1,this.syncControls()}dispose(){this.saveTimer!==null&&(window.clearTimeout(this.saveTimer),this.saveTimer=null),window.removeEventListener("keydown",this.onKeyBound),this.el.remove()}renderTemplate(){const e=(t,a,i,o)=>`<div class="hm-field"><label for="${t}">${i}</label><select id="${t}" class="hm-select" data-hm="${a}">${o.map(r=>`<option value="${Us(r.value)}">${Us(r.label)}</option>`).join("")}</select></div>`;return`
      <div class="hm-sheet" role="dialog" aria-modal="true" aria-label="Hybrid Variant Mixer">
        <header class="hm-head">
          <div><small>PHASE 2 CHERRY-PICKING · CUSTOM HYBRID BLUEPRINT</small><h2>⚗ Hybrid Variant Mixer</h2></div>
          <button type="button" class="hm-btn" data-hm-close>Close (Esc)</button>
        </header>
        <div class="hm-quick">
          <span class="hm-quick-lbl">Quick Start:</span>
          ${tt.map(t=>`<button type="button" class="hm-btn" data-hm-pack="${t.id}" aria-pressed="false"><span class="hm-pack-dot" style="background:${t.swatch[0]}"></span>${Us(t.badge)} ${Us(t.shortName)}</button>`).join("")}
          <button type="button" class="hm-btn" data-hm-capture>◎ Capture Current Live Scene</button>
          <button type="button" class="hm-btn" data-hm-random>🎲 Randomize 0×A Mix</button>
        </div>
        <div class="hm-body">
          <section class="hm-col">
            <div class="hm-sec">Cosmos, Dream World &amp; Atmosphere</div>
            <div class="hm-field"><label for="hm-name">Mix Name</label><input id="hm-name" class="hm-input" type="text" data-hm="name" placeholder="e.g. Palomar Optics × Ink Monolith 0×A" /></div>
            ${e("hm-title","titleVariant","Title / Cosmic Subject",this.titleVariants.map(t=>({value:t.key,label:`${t.badge} · ${t.name}`})))}
            ${e("hm-biome","dreamBiomeVariant","Dream World Biome",this.dreamVariants.map(t=>({value:t.key,label:`${t.badge} · ${t.name}`})))}
            <label class="hm-check"><span><input type="checkbox" data-hm="robedFiguresOn" />Ambient Robed Silhouettes</span><b data-hm-robed-badge>OFF</b></label>
            ${e("hm-filter","dreamFilter","Dream Shader",He.map(t=>({value:t.id,label:t.label})))}
            ${e("hm-atmos","dreamAtmosphere","3D Phenomenon",ja.map(t=>({value:t.id,label:t.label})))}
            ${e("hm-mood","lightMood","Lighting Mood",Lt.map(t=>({value:t.id,label:t.label})))}
            ${e("hm-lens","prismFold","Optical Lens",wo.map(t=>({value:String(t.id),label:t.label})))}
            <div class="hm-field"><label for="hm-warmth">Warmth H% <em data-hm-warmth-val>90%</em></label><input id="hm-warmth" class="hm-range" type="range" min="18" max="100" step="1" data-hm="warmthPct" /></div>
          </section>
          <section class="hm-col">
            <div class="hm-sec">Minigames, Gameplay Feel &amp; Director Notes</div>
            <div class="hm-field"><label>View Choice</label><div class="hm-choices">${$r.map(t=>`<button type="button" class="hm-btn" data-hm-choice="${t.id}" aria-pressed="false">${Us(t.label)}</button>`).join("")}</div></div>
            ${e("hm-shell","minigameShell","Layout Shell",fr.map(t=>({value:t.id,label:`${t.badge} · ${t.label}`})))}
            ${e("hm-grade","minigameGrade","GPU Optical Lens",gr.map(t=>({value:t.id,label:t.label})))}
            ${e("hm-gmode","gameplayMode","Gameplay Loop",vr.map(t=>({value:t.id,label:`${t.badge} · ${t.label}`})))}
            <div class="hm-field"><label for="hm-note">Director Note</label><textarea id="hm-note" class="hm-note" data-hm="note" placeholder="Why these pieces belong together, balance tweaks, or transitions to keep..."></textarea></div>
            <div class="hm-summary" data-hm-summary></div>
          </section>
        </div>
        <footer class="hm-foot">
          <div class="hm-foot-grp">
            <button type="button" class="hm-btn is-gold" data-hm-preview>▶ Preview Live in Visual Studio</button>
            <a class="hm-btn" target="_blank" rel="noopener noreferrer" data-hm-mg-link>↗ Open Minigame Side in New Tab</a>
          </div>
          <button type="button" class="hm-btn is-mint" data-hm-save>${qr}</button>
        </footer>
      </div>`}bindEvents(){const e=t=>this.el.querySelector(t);e("[data-hm-close]").onclick=()=>this.hide(),e("[data-hm-capture]").onclick=()=>{this.applyPartial(this.cb.getCurrentMix()),this.syncControls()},e("[data-hm-random]").onclick=()=>{this.randomizeMix(),this.syncControls()},e("[data-hm-preview]").onclick=()=>{this.cb.onPreviewLive({...this.mix}),this.hide()},e("[data-hm-save]").onclick=()=>this.saveToFeedback(),this.el.querySelectorAll("[data-hm-pack]").forEach(t=>{t.onclick=()=>{const a=tt.find(i=>i.id===t.dataset.hmPack);a&&(this.mix=Br(a,{robedFiguresOn:this.mix.robedFiguresOn,note:this.mix.note}),this.syncControls())}}),this.el.querySelectorAll("[data-hm-choice]").forEach(t=>{t.onclick=()=>{this.mix.minigameChoice=t.dataset.hmChoice,this.syncControls()}});for(const t of Wr){const a=e(`[data-hm="${t}"]`);a.addEventListener(a.tagName==="SELECT"||a.type==="checkbox"?"change":"input",()=>{const i=this.mix;t==="robedFiguresOn"?i[t]=a.checked:t==="prismFold"?i[t]=Number(a.value):t==="warmthPct"?i[t]=Io(Number(a.value)):i[t]=a.value,this.syncControls()})}}applyPartial(e){const t=this.mix;for(const[a,i]of Object.entries(e))i===void 0||(a==="name"||a==="note")&&typeof i=="string"&&!i.trim()||(t[a]=a==="warmthPct"?Io(Number(i)):i)}randomizeMix(){const e=Et(tt),t=Et(this.titleVariants),a=Et(this.dreamVariants);this.mix={name:`0×A Mix · ${e.shortName} (${t.badge}/${a.badge})`,basePackId:e.id,titleVariant:t.key,dreamBiomeVariant:a.key,dreamFilter:Et(He).id,dreamAtmosphere:Et(ja).id,lightMood:Et(Lt).id,prismFold:Math.random()<.55?0:Et(wo).id,warmthPct:Et(np),robedFiguresOn:Math.random()<.45,minigameChoice:Et($r).id,minigameShell:Et(fr).id,minigameGrade:Et(gr).id,gameplayMode:Et(vr).id,note:this.mix.note}}syncControls(){const e=this.mix;for(const a of Wr){const i=this.el.querySelector(`[data-hm="${a}"]`);i&&(a==="robedFiguresOn"?i.checked=e.robedFiguresOn:i.value!==String(e[a])&&(i.value=String(e[a])))}const t=this.el.querySelector("[data-hm-robed-badge]");t.textContent=e.robedFiguresOn?"ON":"OFF",t.classList.toggle("is-on",e.robedFiguresOn),this.el.querySelector("[data-hm-warmth-val]").textContent=`${e.warmthPct}%`,this.el.querySelectorAll("[data-hm-pack]").forEach(a=>a.setAttribute("aria-pressed",String(a.dataset.hmPack===e.basePackId))),this.el.querySelectorAll("[data-hm-choice]").forEach(a=>a.setAttribute("aria-pressed",String(a.dataset.hmChoice===e.minigameChoice))),this.el.querySelector("[data-hm-mg-link]").href=Nr(e),this.el.querySelector("[data-hm-summary]").textContent=this.formatStateSummary(e)}formatStateSummary(e){return[`Base:${e.basePackId}`,`Title:${e.titleVariant.toUpperCase()}`,`Dream:${e.dreamBiomeVariant.toUpperCase()}`,`Robed:${e.robedFiguresOn?"ON":"OFF"}`,`Shader:${e.dreamFilter}`,`Atmos:${e.dreamAtmosphere}`,`Light:${e.lightMood}`,`Lens:${e.prismFold}`,`Warmth:${e.warmthPct}%`,`MG:${e.minigameChoice.toUpperCase()}/${e.minigameShell}/${e.minigameGrade}/${e.gameplayMode}`].join(" · ")}saveToFeedback(){const e={...this.mix};bn({studio:"visual",title:e.name.trim()||`Custom Hybrid (${e.basePackId})`,stateSummary:`${this.formatStateSummary(e)} · MGLink:${Nr(e)}`,verdict:"love",tags:["Custom Hybrid","Combine w/ 0×A"],note:e.note.trim(),deepLink:lp(e)});const t=this.el.querySelector("[data-hm-save]");t.textContent="✓ Saved to Feedback Export!",this.saveTimer!==null&&window.clearTimeout(this.saveTimer),this.saveTimer=window.setTimeout(()=>{t.textContent=qr,this.saveTimer=null},2200),this.cb.onSavedToFeedback()}}const Dt=[{shift:"Shift 1",warmthPct:90,label:"Warm Memory",tone:"Candle amber, intact kitchen & steam",swatch:"#f0b35e"},{shift:"Shift 2",warmthPct:72,label:"First Prune",tone:"Twilight brass, first room released",swatch:"#c79464"},{shift:"Shift 3",warmthPct:54,label:"Cooling Glass",tone:"Muted sepia-slate, contours sharpen",swatch:"#8e9fb2"},{shift:"Shift 4",warmthPct:36,label:"Frost & Ash",tone:"Ice-cobalt shadow, mirror dissolves",swatch:"#5a96d6"},{shift:"Shift 5–6",warmthPct:18,label:"Cryo Restraint",tone:"Glacial silver-indigo, final watch",swatch:"#9bbde8"}],Hr="i1419-shift-arc-css",Gr=2400,hp=650,Ur=450,pp=1800,Vr=36,ms=s=>s.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function jr(s){let e=0,t=1/0;for(let a=0;a<Dt.length;a+=1){const i=Math.abs(Dt[a].warmthPct-s);i<t&&(t=i,e=a)}return e}function mp(){if(typeof document>"u"||document.getElementById(Hr))return;const s=document.createElement("style");s.id=Hr,s.textContent=`
    .sa-ribbon{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9340;width:min(980px,calc(100vw - 32px));padding:11px 14px 13px;background:linear-gradient(180deg,rgba(8,13,24,.76),rgba(4,8,16,.84));backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.34);border-radius:10px;box-shadow:0 20px 58px rgba(0,0,0,.64),inset 0 1px 0 rgba(255,244,224,.08);color:#e8f1fa;font-family:system-ui,-apple-system,sans-serif;pointer-events:auto;box-sizing:border-box}
    .sa-ribbon *,.sa-ribbon *::before,.sa-ribbon *::after{box-sizing:border-box}
    .sa-ribbon[hidden]{display:none!important}
    .sa-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:9px}
    .sa-title-wrap{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap}
    .sa-title{font:700 10.5px/1.25 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.13em;color:#efbd7c;text-transform:uppercase}
    .sa-live{padding:2px 7px;border-radius:999px;font:600 10px ui-monospace,monospace;letter-spacing:.08em;background:rgba(240,179,94,.14);color:#f5d093;border:1px solid rgba(240,179,94,.34)}
    .sa-live.is-cold{background:rgba(107,158,212,.18);color:#b7dbf8;border-color:rgba(130,192,255,.45)}
    .sa-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
    .sa-select,.sa-btn{height:28px;padding:0 10px;border-radius:5px;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;color:#e8f1fa;background:rgba(14,22,38,.78);border:1px solid rgba(182,218,254,.24);cursor:pointer;transition:border-color .16s,background .16s,color .16s}
    .sa-select{max-width:210px;padding-right:22px}
    .sa-select:hover,.sa-btn:hover{border-color:rgba(239,189,124,.62);background:rgba(22,33,54,.92)}
    .sa-btn.is-play{border-color:rgba(239,189,124,.52);color:#fff2d8;background:linear-gradient(180deg,rgba(239,189,124,.22),rgba(199,148,100,.14))}
    .sa-btn.is-play:hover{border-color:#efbd7c;background:linear-gradient(180deg,rgba(239,189,124,.32),rgba(199,148,100,.22))}
    .sa-btn.is-stop{border-color:rgba(130,192,255,.68);color:#d7eeff;background:linear-gradient(180deg,rgba(90,150,214,.32),rgba(58,104,162,.24))}
    .sa-track{position:relative;height:14px;margin:2px 0 8px}
    .sa-line{position:absolute;left:10%;right:10%;top:50%;height:2px;transform:translateY(-50%);border-radius:999px;background:linear-gradient(90deg,#f0b35e 0%,#c79464 25%,#8e9fb2 50%,#5a96d6 75%,#9bbde8 100%);box-shadow:0 0 12px rgba(240,179,94,.42),0 0 16px rgba(107,158,212,.4)}
    .sa-fill{position:absolute;left:0;top:-1px;height:4px;width:0;border-radius:999px;background:linear-gradient(90deg,rgba(240,179,94,.95),rgba(155,189,232,.98));box-shadow:0 0 14px rgba(130,192,255,.78);transition:width .55s cubic-bezier(.22,1,.36,1)}
    .sa-nodes{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);align-items:center;pointer-events:none}
    .sa-node{justify-self:center;width:9px;height:9px;border-radius:50%;border:1.5px solid rgba(255,255,255,.78);background:var(--sw);box-shadow:0 0 10px var(--sw);opacity:.55;transition:transform .24s ease,opacity .24s ease,box-shadow .24s ease}
    .sa-node.is-passed{opacity:.88}
    .sa-node.is-active{opacity:1;transform:scale(1.42);box-shadow:0 0 0 3px rgba(255,255,255,.18),0 0 14px var(--sw)}
    .sa-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
    .sa-card{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:8px 10px;text-align:left;background:rgba(7,12,22,.62);border:1px solid rgba(182,218,254,.17);border-radius:7px;color:#e8f1fa;cursor:pointer;transition:border-color .18s,background .18s,transform .18s,box-shadow .18s,opacity .18s}
    .sa-card:hover{transform:translateY(-1px);border-color:var(--sw);background:rgba(14,22,38,.82)}
    .sa-card.is-passed{opacity:.76}
    .sa-card.is-active{opacity:1;border-color:var(--sw);background:rgba(14,23,40,.9);box-shadow:0 0 0 1px var(--sw),0 8px 22px rgba(0,0,0,.44),inset 0 0 20px rgba(155,189,232,.1)}
    .sa-ribbon.is-playing .sa-card.is-active{animation:saPulse 1.2s ease-in-out infinite}
    .sa-card-top{display:flex;align-items:center;gap:6px;width:100%;font:700 10.5px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;color:var(--sw)}
    .sa-dot{width:8px;height:8px;border-radius:50%;flex:0 0 auto;background:var(--sw);box-shadow:0 0 8px var(--sw)}
    .sa-label{font:400 13.5px/1.2 Georgia,serif;color:#fff7e8}
    .sa-tone{font:400 10.5px/1.35 system-ui,-apple-system,sans-serif;color:#b4c7dc}
    @keyframes saPulse{0%,100%{box-shadow:0 0 0 1px var(--sw),0 8px 22px rgba(0,0,0,.44)}50%{box-shadow:0 0 0 2px var(--sw),0 0 20px rgba(130,192,255,.35)}}
    @media (max-width:760px){.sa-cards{grid-template-columns:repeat(5,minmax(148px,1fr));overflow-x:auto;padding-bottom:2px}}
  `,document.head.appendChild(s)}class up{constructor(e){this.cb=e,mp(),this.el=document.createElement("aside"),this.el.className="sa-ribbon",this.el.hidden=!0,this.el.setAttribute("role","region"),this.el.setAttribute("aria-label","2-Hour Permanent Pruning Arc"),this.el.innerHTML=this.buildMarkup(),document.body.appendChild(this.el),this.liveEl=this.el.querySelector("[data-sa-live]"),this.fillEl=this.el.querySelector("[data-sa-fill]"),this.playBtn=this.el.querySelector("[data-sa-play]"),this.packSelect=this.el.querySelector("[data-sa-pack]"),this.nodeEls=Array.from(this.el.querySelectorAll("[data-sa-node]")),this.cardEls=Array.from(this.el.querySelectorAll("[data-sa-idx]")),this.bindEvents(),window.addEventListener("keydown",this.onKeyBound)}el;liveEl;fillEl;playBtn;packSelect;nodeEls;cardEls;open=!1;playing=!1;activeIndex=0;timers=[];onKeyBound=e=>{e.key==="Escape"&&this.open&&this.hide()};isOpen(){return this.open}isPlaying(){return this.playing}show(){if(this.open=!0,this.el.hidden=!1,this.playing)this.syncUi();else{const e=this.cb.getWarmthPct();this.activeIndex=jr(e),this.syncUi(e)}this.cb.onVisibilityChange?.(!0)}hide(){this.stopPlayback(),this.open=!1,this.el.hidden=!0,this.cb.onVisibilityChange?.(!1)}toggle(){this.open?this.hide():this.show()}stopPlayback(){for(const e of this.timers)window.clearTimeout(e);this.timers=[],this.playing&&(this.playing=!1,this.syncUi())}dispose(){this.stopPlayback(),this.open=!1,window.removeEventListener("keydown",this.onKeyBound),this.el.remove()}buildMarkup(){const e=tt.map(i=>`<option value="${ms(i.id)}">${ms(i.badge)} · ${ms(i.name)}</option>`).join(""),t=Dt.map((i,o)=>`<span class="sa-node" data-sa-node="${o}" style="--sw:${i.swatch}"></span>`).join(""),a=Dt.map((i,o)=>`<button type="button" class="sa-card" data-sa-idx="${o}" style="--sw:${i.swatch}">
        <span class="sa-card-top"><span class="sa-dot"></span>${ms(i.shift)} · ${i.warmthPct}%</span>
        <strong class="sa-label">${ms(i.label)}</strong>
        <span class="sa-tone">${ms(i.tone)}</span>
      </button>`).join("");return`
      <header class="sa-head">
        <div class="sa-title-wrap">
          <span class="sa-title">⧖ 2-HOUR PERMANENT PRUNING ARC (90% → 72% → 54% → 36% → 18% MAX WARMTH)</span>
          <span class="sa-live" data-sa-live>MAX 90%</span>
        </div>
        <div class="sa-controls">
          <select class="sa-select" data-sa-pack aria-label="Theme variant pack">
            <option value="">Keep Current Scene</option>${e}
          </select>
          <button type="button" class="sa-btn is-play" data-sa-play>▶ Play 12s Cooling Arc</button>
          <button type="button" class="sa-btn" data-sa-close>✕ Close (Esc)</button>
        </div>
      </header>
      <div class="sa-track" aria-hidden="true">
        <div class="sa-line"><div class="sa-fill" data-sa-fill></div></div>
        <div class="sa-nodes">${t}</div>
      </div>
      <div class="sa-cards">${a}</div>`}bindEvents(){this.el.querySelector("[data-sa-close]").onclick=()=>this.hide(),this.playBtn.onclick=()=>{this.playing?this.stopPlayback():this.startPlayback()},this.packSelect.onchange=()=>{const e=this.packSelect.value;if(e)if(this.cb.onApplyPack?.(e),this.playing)this.applyMilestone(this.activeIndex,Ur,!1);else{const t=this.cb.getWarmthPct();this.activeIndex=jr(t),this.syncUi(t)}},this.cardEls.forEach((e,t)=>{e.onclick=()=>this.selectMilestone(t)})}selectMilestone(e){this.stopPlayback();const t=Dt[e];t&&this.applyMilestone(e,hp,t.warmthPct<this.cb.getWarmthPct())}startPlayback(){this.stopPlayback(),this.playing=!0,this.applyMilestone(0,Ur,!1);for(let e=1;e<Dt.length;e+=1)this.timers.push(window.setTimeout(()=>{this.playing&&this.applyMilestone(e,pp,!0)},e*Gr));this.timers.push(window.setTimeout(()=>this.stopPlayback(),Dt.length*Gr))}applyMilestone(e,t,a){const i=Dt[e];i&&(this.activeIndex=e,this.cb.onSetWarmthPct(i.warmthPct,t),this.cb.onSetMirrorPruned?.(i.warmthPct<=Vr),a&&this.cb.onTriggerColdPulse?.(),this.syncUi(i.warmthPct))}syncUi(e){const t=Dt[this.activeIndex]??Dt[0],a=Math.round(e??t.warmthPct);this.fillEl.style.width=`${this.activeIndex/(Dt.length-1)*100}%`,this.el.classList.toggle("is-playing",this.playing),this.liveEl.textContent=this.playing?`COOLING · ${a}%`:`MAX ${a}%`,this.liveEl.classList.toggle("is-cold",a<=Vr),this.playBtn.textContent=this.playing?"❚❚ Stop":"▶ Play 12s Cooling Arc",this.playBtn.classList.toggle("is-stop",this.playing),this.playBtn.classList.toggle("is-play",!this.playing),this.cardEls.forEach((i,o)=>{i.classList.toggle("is-active",o===this.activeIndex),i.classList.toggle("is-passed",o<this.activeIndex),i.setAttribute("aria-pressed",String(o===this.activeIndex))}),this.nodeEls.forEach((i,o)=>{i.classList.toggle("is-active",o===this.activeIndex),i.classList.toggle("is-passed",o<this.activeIndex)})}}const mo=[{id:"kitchen_vigil",badge:"SEQ 01",title:"The Table That Stayed Warm",subtitle:"Robed vigil procession · mirror-water kitchen aisle · impasto reverie",durationSec:15,stageId:"dream_walk_kitchen",variant:"ac",filter:"impasto_reverie",intensity:.78,atmosphereFx:"starlight_spores",startWarmth:90,endWarmth:86,pulseAtNorm:.45,whispers:["Two cups on the wood. Steam still rising into the dark.","Nobody turns when you step closer. The robe holds its breath.","Keep what survives the glass. Leave the rest to the tide."]},{id:"mirror_prune_choir",badge:"SEQ 02",title:"The Glass That Never Cleared",subtitle:"Veiled choir amphitheater · permanent mirror prune · 90% → 28% warmth",durationSec:16,stageId:"dream_walk_mirror",variant:"ad",filter:"opaline_mirage",intensity:.8,atmosphereFx:"ember_lanterns",startWarmth:90,endWarmth:28,pruneAtNorm:.56,pulseAtNorm:.58,whispers:["Thirty-six silent shapes on the water-steps, facing inward.","Wipe the center once—never clears the eyes anyway.","One room released. The warmth ceiling settles lower for good."]},{id:"syzygy_echoes",badge:"SEQ 03",title:"Drifting Under Three Suns",subtitle:"Three-sun syzygy plain · levitating orbital crane · 18 drifting echoes",durationSec:15,stageId:"dream_hub",variant:"t",filter:"sophon_sky_circuit",intensity:.82,atmosphereFx:"robed_drifting_echoes",startWarmth:84,endWarmth:62,camRigMode:"levitate",pulseAtNorm:.4,whispers:["Three lights cross the horizon. Nothing casts a single shadow.","Archived figures drift overhead—quiet silhouettes from earlier watches.","The sky folds open like paper before the shift bell sounds."]},{id:"arrival_mist_vigil",badge:"SEQ 04",title:"Vigil in Alpine Mist",subtitle:"Acoustic obsidian monoliths · calligraphic ink-rings · vigil choir",durationSec:15,stageId:"dream_hub",variant:"y",filter:"arrival_ink_wash",intensity:.84,atmosphereFx:"robed_vigil_choir",startWarmth:86,endWarmth:74,pulseAtNorm:.5,whispers:["Stone suspended in mountain cloud. Ink rings turning without sound.","A circle of hooded shapes turns gently as the water ripples.","Some signals are meant to be stood beneath, not decoded."]},{id:"sovereign_horizon",badge:"SEQ 05",title:"The Sovereign Horizon",subtitle:"Relativistic tidal pier · Doppler warp · reverse-entropy sand & vigil figures",durationSec:16,stageId:"dream_walk_mirror",variant:"z",filter:"gargantua_doppler_warp",intensity:.84,atmosphereFx:"chrono_sand_vortex",startWarmth:90,endWarmth:48,pulseAtNorm:.52,whispers:["A double arch of bent light hangs low above the frozen surf.","Sand climbs upward out of the glass while the pier stays still.","Five years between breaths—and the horizon looks closer every shift."]},{id:"desert_wind_pilgrimage",badge:"SEQ 06",title:"Wind-Organ Pilgrimage",subtitle:"Cyclopean desert cathedral · spice mirage · drifting robed echoes",durationSec:15,stageId:"dream_hub",variant:"w",filter:"dune_spice_mirage",intensity:.84,atmosphereFx:"robed_drifting_echoes",startWarmth:90,endWarmth:78,camRigMode:"levitate",pulseAtNorm:.44,whispers:["Basalt ribs hum low in the amber wind beneath a ringed giant.","Veiled silhouettes drift slowly between the pouring sand curtains.","Nothing out here asks for a name. Only that you stay awake."]},{id:"infinite_mirror_hall",badge:"SEQ 07",title:"The Infinite Mirror-Hall",subtitle:"Infinity-mirror colonnade · candle-chalice figures · permanent cooling 90% → 34%",durationSec:16,stageId:"dream_walk_mirror",variant:"ae",filter:"nocturne_halation",intensity:.78,atmosphereFx:"ember_lanterns",startWarmth:90,endWarmth:34,pruneAtNorm:.54,pulseAtNorm:.56,whispers:["Every arch repeats the hallway behind you, dimmer each time.","Hooded silhouettes hold small flames steady as the floor turns to ice.","One glass wipes clear. The rest of the hall remembers for you."]},{id:"ringed_dune_pilgrimage",badge:"SEQ 08",title:"Pilgrimage Beneath the Ringed Sun",subtitle:"Veiled desert monoliths · ringed giant eclipse · levitating pilgrimage crane",durationSec:15,stageId:"dream_hub",variant:"af",filter:"dune_spice_mirage",intensity:.8,atmosphereFx:"robed_vigil_choir",startWarmth:90,endWarmth:72,camRigMode:"levitate",pulseAtNorm:.46,whispers:["A ringed giant hangs low behind tilted monoliths of black basalt.","Silent robed shapes glide across the copper tide with floating lanterns.","Warmth holds along the dunes—long enough to cross one last bridge."]}],uo="i1419-dream-seq-css",Wi=s=>s<0?0:s>1?1:s,lt=(s,e,t)=>s+(e-s)*t,Ti=s=>{const e=Wi(s);return e*e*(3-2*e)},Yr=s=>{const e=Wi(s);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},fo=s=>Math.sin(s*.085)*3.4*Ti((s-2)/12),fp=[".vs-dseq-panel[hidden],.vs-dseq-cinema[hidden]{display:none!important}.vs-dseq-panel{position:fixed;top:56px;right:16px;z-index:9320;width:min(468px,calc(100vw - 24px));background:rgba(7,12,22,.93);backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.42);border-radius:10px;box-shadow:0 18px 50px rgba(0,0,0,.74),inset 0 1px 0 rgba(255,232,190,.12);color:#f3eadc;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;overflow:hidden}",".vs-dseq-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(239,189,124,.18);font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:#efbd7c;text-transform:uppercase}.vs-dseq-list{display:flex;flex-direction:column;gap:6px;padding:10px}.vs-dseq-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border-radius:7px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);transition:border-color .16s,background .16s}.vs-dseq-row:hover,.vs-dseq-row.is-active{border-color:rgba(239,189,124,.48);background:rgba(239,189,124,.08)}",".vs-dseq-info{min-width:0;flex:1}.vs-dseq-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#f7f0e4}.vs-dseq-badge{padding:2px 6px;border-radius:4px;background:rgba(239,189,124,.14);border:1px solid rgba(239,189,124,.34);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;white-space:nowrap}.vs-dseq-dur{margin-left:auto;color:rgba(239,189,124,.78);font:600 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap}.vs-dseq-sub{margin:3px 0 0;font-size:11.5px;line-height:1.35;color:rgba(232,223,210,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",".vs-dseq-btn{appearance:none;border:1px solid rgba(239,189,124,.36);background:rgba(239,189,124,.11);color:#f6e8d0;border-radius:5px;padding:5px 9px;font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;white-space:nowrap;transition:background .14s,border-color .14s,color .14s}.vs-dseq-btn:hover{background:rgba(239,189,124,.24);border-color:rgba(239,189,124,.72)}.vs-dseq-btn.is-ghost{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4}.vs-dseq-btn.is-ghost:hover{background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.36);color:#f7f0e4}",".vs-dseq-cinema{position:fixed;inset:0;z-index:9310;pointer-events:none;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif}.vs-dseq-bar{position:absolute;left:0;right:0;height:7.5vh;background:rgba(4,6,11,.94);opacity:0;transition:opacity .45s ease}.vs-dseq-cinema.is-live .vs-dseq-bar{opacity:1}.vs-dseq-bar.is-top{top:0;min-height:34px;border-bottom:1px solid rgba(239,189,124,.16);display:flex;align-items:center;justify-content:space-between;padding:0 20px;color:rgba(243,234,220,.72);font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.11em;text-transform:uppercase}.vs-dseq-bar.is-bot{bottom:0;min-height:46px;border-top:1px solid rgba(239,189,124,.16);display:flex;align-items:center;justify-content:center;padding:0 16px;pointer-events:auto}",".vs-dseq-prog{position:absolute;top:-1px;left:0;height:2px;width:0;background:linear-gradient(90deg,rgba(136,196,240,.82),#efbd7c);box-shadow:0 0 10px rgba(239,189,124,.65)}.vs-dseq-strip{display:flex;align-items:center;gap:8px;max-width:100%;overflow-x:auto;scrollbar-width:none}.vs-dseq-pills{display:inline-flex;align-items:center;gap:4px;margin-right:4px}.vs-dseq-pill{appearance:none;min-width:30px;height:24px;padding:0 7px;border-radius:4px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:rgba(232,223,210,.72);font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;transition:background .14s,border-color .14s,color .14s}.vs-dseq-pill:hover{border-color:rgba(239,189,124,.52);color:#f7f0e4}.vs-dseq-pill.is-active{background:rgba(239,189,124,.22);border-color:rgba(239,189,124,.78);color:#f9ecd6}",'.vs-dseq-whisper{position:absolute;left:50%;bottom:calc(max(7.5vh,46px) + 22px);transform:translateX(-50%);width:min(760px,88vw);text-align:center;color:#f6efe2;font:400 clamp(15px,1.9vw,21px)/1.42 Georgia,"Iowan Old Style","Times New Roman",serif;font-style:italic;letter-spacing:.015em;text-shadow:0 2px 14px rgba(0,0,0,.92),0 0 28px rgba(4,7,14,.85);opacity:0}'].join("");function gp(s,e,t){if(s==="kitchen_vigil"){const o=lt(28,7.2,t),r=fo(o)+Math.sin(t*Math.PI)*.55;return[r,o,Math.atan2(r,o)+Math.sin(t*Math.PI*1.5)*.045,lt(-.015,.078,t)+Math.sin(e*Math.PI)*.018]}if(s==="mirror_prune_choir"){const o=lt(26,8,t),r=fo(o)-Math.sin(t*Math.PI)*.45;return[r,o,Math.atan2(r,o)+Math.sin(e*Math.PI*2)*(1-t)*.14,lt(.055,.026,t)+Math.sin(e*Math.PI)*.018]}if(s==="syzygy_echoes"){const o=lt(-.62,.88,t),r=8.25+2.35*Math.pow(Math.cos(2*o),18);return[Math.sin(o)*r,Math.cos(o)*r,o+Math.sin(t*Math.PI)*.18-.06,lt(.17,.25,t)+Math.sin(e*Math.PI)*.025]}if(s==="sovereign_horizon"){const o=lt(29,8.6,t),r=fo(o)+Math.sin(t*Math.PI)*.4;return[r,o,Math.atan2(r,o),lt(.06,.14,t)+Math.sin(e*Math.PI)*.02]}if(s==="desert_wind_pilgrimage"){const o=lt(-.55,.72,t),r=8.4+1.8*Math.pow(Math.cos(2*o),14);return[Math.sin(o)*r,Math.cos(o)*r,o-Math.sin(t*Math.PI)*.12,lt(.14,.22,t)]}const a=lt(.58,-.76,t),i=8.32+.52*Math.pow(Math.cos(2*a),16);return[Math.sin(a)*i,Math.cos(a)*i,a-Math.sin(t*Math.PI)*.16,lt(.11,.24,t)]}class vp{constructor(e,t){if(this.host=e,this.cb=t,!document.getElementById(uo)){const o=document.createElement("style");o.id=uo,o.textContent=fp,document.head.appendChild(o)}this.panel=document.createElement("section"),this.panel.className="vs-dseq-panel",this.panel.hidden=!0,this.panel.setAttribute("aria-label","Choreographed 3D Dream Sequences"),this.panel.innerHTML='<div class="vs-dseq-head"><span>🎞️ Dream Sequences</span><button type="button" class="vs-dseq-btn is-ghost" data-close>✕</button></div><div class="vs-dseq-list"></div>',this.panel.querySelector("[data-close]").onclick=()=>this.closeMenu();const a=this.panel.querySelector(".vs-dseq-list");for(const o of mo){const r=document.createElement("div");r.className="vs-dseq-row",r.innerHTML=`<div class="vs-dseq-info"><div class="vs-dseq-title"><span class="vs-dseq-badge">${o.badge}</span><span>${o.title}</span><span class="vs-dseq-dur">${o.durationSec}s</span></div><p class="vs-dseq-sub">${o.subtitle}</p></div><button type="button" class="vs-dseq-btn" data-watch>▶ Watch</button>`,r.querySelector("[data-watch]").onclick=()=>this.play(o.id),this.rowEls.set(o.id,r),a.appendChild(r)}this.cinema=document.createElement("div"),this.cinema.className="vs-dseq-cinema",this.cinema.hidden=!0,this.cinema.innerHTML='<div class="vs-dseq-bar is-top"><span data-title></span><span data-meta></span></div><p class="vs-dseq-whisper" data-whisper></p><div class="vs-dseq-bar is-bot"><i class="vs-dseq-prog" data-prog></i><div class="vs-dseq-strip"><div class="vs-dseq-pills" data-pills></div><button type="button" class="vs-dseq-btn" data-replay>↻ Replay</button><button type="button" class="vs-dseq-btn is-ghost" data-fb>📝 Feedback</button><button type="button" class="vs-dseq-btn is-ghost" data-exit>✕ Exit (Esc)</button></div></div>',this.topTitle=this.cinema.querySelector("[data-title]"),this.topMeta=this.cinema.querySelector("[data-meta]"),this.whisperEl=this.cinema.querySelector("[data-whisper]"),this.progressBar=this.cinema.querySelector("[data-prog]");const i=this.cinema.querySelector("[data-pills]");mo.forEach((o,r)=>{const n=document.createElement("button");n.type="button",n.className="vs-dseq-pill",n.textContent=String(r+1).padStart(2,"0"),n.title=`${o.badge} · ${o.title}`,n.onclick=()=>this.play(o.id),this.pillEls.set(o.id,n),i.appendChild(n)}),this.cinema.querySelector("[data-replay]").onclick=()=>{this.activeSeq&&this.play(this.activeSeq.id)},this.cinema.querySelector("[data-fb]").onclick=()=>this.cb.onLogFeedback(),this.cinema.querySelector("[data-exit]").onclick=()=>this.stop(),this.host.append(this.cinema,this.panel),window.addEventListener("keydown",this.onKeyDown)}panel;cinema;topTitle;topMeta;whisperEl;progressBar;rowEls=new Map;pillEls=new Map;activeSeq=null;startMs=0;rafId=0;fadeRafId=0;prunedFired=!1;pulseFired=!1;lastWarmth=-1;lastWhisperIdx=-1;disposed=!1;onKeyDown=e=>{e.key==="Escape"&&(this.activeSeq?this.stop():this.panel.hidden||this.closeMenu())};isMenuOpen(){return!this.disposed&&!this.panel.hidden}isPlaying(){return!this.disposed&&this.activeSeq!==null}getActiveSequence(){return this.disposed?null:this.activeSeq}toggleMenu(){this.disposed||(this.panel.hidden=!this.panel.hidden)}closeMenu(){this.disposed||(this.panel.hidden=!0)}play(e){const t=mo.find(a=>a.id===e);if(!(this.disposed||!t)){this.cancelFrames(),this.panel.hidden=!0,this.activeSeq=t,this.prunedFired=!1,this.pulseFired=!1,this.lastWarmth=-1,this.lastWhisperIdx=-1;for(const[a,i]of this.rowEls)i.classList.toggle("is-active",a===e);for(const[a,i]of this.pillEls)i.classList.toggle("is-active",a===e);this.topTitle.textContent=`${t.badge} · ${t.title}`,this.cinema.hidden=!1,this.fadeRafId=requestAnimationFrame(()=>{this.fadeRafId=0,!this.disposed&&this.activeSeq&&this.cinema.classList.add("is-live")}),this.cb.onSetupScene(t),this.cb.onSetMirrorPruned(!1),this.cb.onStateChange(!0),this.startMs=performance.now(),this.applyFrame(t,0),this.rafId=requestAnimationFrame(a=>this.tick(a))}}stop(){if(this.disposed)return;this.cancelFrames();const e=this.activeSeq!==null;this.activeSeq=null;for(const t of this.rowEls.values())t.classList.remove("is-active");for(const t of this.pillEls.values())t.classList.remove("is-active");this.cinema.classList.remove("is-live"),this.cinema.hidden=!0,this.whisperEl.style.opacity="0",this.progressBar.style.width="0%",e&&this.cb.onStateChange(!1)}dispose(){this.disposed||(this.stop(),this.disposed=!0,window.removeEventListener("keydown",this.onKeyDown),this.cinema.remove(),this.panel.remove(),document.querySelector(".vs-dseq-panel")||document.getElementById(uo)?.remove())}cancelFrames(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.fadeRafId&&(cancelAnimationFrame(this.fadeRafId),this.fadeRafId=0)}tick(e){const t=this.activeSeq;if(!t||this.disposed)return;const a=Wi((e-this.startMs)/(t.durationSec*1e3));if(this.applyFrame(t,a),a>=1){this.rafId=0;return}this.rafId=requestAnimationFrame(i=>this.tick(i))}applyFrame(e,t){const a=Yr(t),[i,o,r,n]=gp(e.id,t,a);this.cb.onSetPose(i,o,r,n);const l=e.pruneAtNorm,d=Math.max(e.endWarmth,e.startWarmth-4),c=l===void 0?lt(e.startWarmth,e.endWarmth,a):t<l?lt(e.startWarmth,d,Ti(t/Math.max(.05,l))):lt(d,e.endWarmth,Yr((t-l)/Math.max(.05,.94-l))),h=Math.round(c);h!==this.lastWarmth&&(this.lastWarmth=h,this.cb.onSetWarmth(h)),l!==void 0&&!this.prunedFired&&t>=l&&(this.prunedFired=!0,this.cb.onSetMirrorPruned(!0)),e.pulseAtNorm!==void 0&&!this.pulseFired&&t>=e.pulseAtNorm&&(this.pulseFired=!0,this.cb.onTriggerPulse(l!==void 0||e.endWarmth<45));const m=t<1/3?0:t<2/3?1:2;m!==this.lastWhisperIdx&&(this.lastWhisperIdx=m,this.whisperEl.textContent=e.whispers[m]);const u=Wi((t-m/3)*3);this.whisperEl.style.opacity=(Ti(u/.16)*(m<2?1-Ti((u-.84)/.16):1)).toFixed(3),this.progressBar.style.width=`${(t*100).toFixed(2)}%`,this.topMeta.textContent=t>=1?`COMPLETE · ${h}% WARMTH`:`${(t*e.durationSec).toFixed(1)}s / ${e.durationSec}s · ${h}% WARMTH`}}const go=[{id:"zeiss_silence",label:"Zeiss Silence",hint:"55Hz cryo hum & glass",cutBase:320,cutSpan:1150,q:.9,wet:.28},{id:"lydian_memory",label:"Lydian Memory",hint:"D-Lydian analog pad",cutBase:310,cutSpan:1450,q:1.1,wet:.44},{id:"dune_wind_organ",label:"Dune Wind Organ",hint:"C2/G2 drone & grit wind",cutBase:290,cutSpan:1400,q:1.35,wet:.48},{id:"syzygy_metallic",label:"Syzygy Metallic",hint:"FM bell-glass intervals",cutBase:440,cutSpan:2100,q:1.9,wet:.56},{id:"robed_vigil_choir",label:"Robed Vigil Choir",hint:"Twin-formant dark choir",cutBase:380,cutSpan:1550,q:1.15,wet:.64}],bp=[{id:"aperture_unseal",label:"Aperture Unseal",glyph:"◎"},{id:"relativistic_flare",label:"Relativistic Flare",glyph:"✦"},{id:"memory_pulse",label:"Memory Pulse",glyph:"◈"},{id:"prune_dissolve",label:"Prune Dissolve",glyph:"✂"},{id:"sibling_ping",label:"Sibling Ping",glyph:"◇"},{id:"reticle_lock",label:"Reticle Lock",glyph:"⌖"}],Xr="i1419-audio-lab-css",Vs=(s,e,t)=>Math.max(e,Math.min(t,s));function yp(){if(typeof document>"u"||document.getElementById(Xr))return;const s=document.createElement("style");s.id=Xr,s.textContent=`.al-pop{position:fixed;top:68px;right:16px;z-index:9330;width:min(390px,calc(100vw - 32px));padding:11px 13px 13px;background:linear-gradient(180deg,rgba(8,13,24,.84),rgba(4,8,16,.92));backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.34);border-radius:10px;box-shadow:0 20px 54px rgba(0,0,0,.68),inset 0 1px 0 rgba(255,244,224,.08);color:#e8f1fa;font-family:system-ui,-apple-system,sans-serif;pointer-events:auto;box-sizing:border-box}.al-pop *,.al-pop *::before,.al-pop *::after{box-sizing:border-box}.al-pop[hidden]{display:none!important}
.al-head,.al-transport{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}.al-title-wrap{display:flex;align-items:center;gap:7px}.al-title{font:700 10.5px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.13em;color:#efbd7c;text-transform:uppercase}.al-warmth{padding:2px 6px;border-radius:999px;font:600 9.5px ui-monospace,monospace;letter-spacing:.07em;background:rgba(240,179,94,.15);color:#f5d093;border:1px solid rgba(240,179,94,.34)}.al-warmth.is-cold{background:rgba(107,158,212,.18);color:#b7dbf8;border-color:rgba(130,192,255,.45)}.al-btn{height:26px;padding:0 9px;border-radius:5px;font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;color:#e8f1fa;background:rgba(14,22,38,.8);border:1px solid rgba(182,218,254,.24);cursor:pointer;transition:border-color .15s,background .15s}.al-btn:hover{border-color:rgba(239,189,124,.65);background:rgba(22,33,54,.94)}.al-btn.is-on{border-color:rgba(239,189,124,.68);color:#fff2d8;background:linear-gradient(180deg,rgba(239,189,124,.26),rgba(199,148,100,.14))}
.al-vol-wrap{display:flex;align-items:center;gap:6px;flex:1;font:600 10px ui-monospace,monospace;color:#b4c7dc}.al-vol{flex:1;accent-color:#efbd7c;cursor:pointer;height:4px}.al-scope{display:block;width:100%;height:50px;margin-bottom:10px;border-radius:6px;background:rgba(3,7,14,.74);border:1px solid rgba(182,218,254,.16)}.al-sec{margin:0 0 5px;font:700 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;color:#8fa6bf;text-transform:uppercase}.al-presets{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px}.al-pill{flex:1 1 calc(50% - 5px);display:flex;flex-direction:column;gap:2px;padding:6px 8px;text-align:left;border-radius:6px;background:rgba(8,14,26,.68);border:1px solid rgba(182,218,254,.18);color:#e8f1fa;cursor:pointer;transition:border-color .15s,background .15s}.al-pill:hover{border-color:rgba(239,189,124,.55);background:rgba(15,24,42,.86)}.al-pill.is-active{border-color:#efbd7c;background:rgba(239,189,124,.14);box-shadow:inset 0 0 14px rgba(239,189,124,.12)}.al-pill strong{font:600 11px/1.2 system-ui,-apple-system,sans-serif;color:#fff6e6}.al-pill span{font:400 9.5px/1.2 ui-monospace,monospace;color:#9ab0c8}
.al-cues{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.al-cue{display:flex;align-items:center;justify-content:center;gap:4px;min-height:30px;padding:4px 6px;border-radius:6px;background:rgba(9,16,29,.76);border:1px solid rgba(130,192,255,.22);color:#d7e9fa;font:600 10px/1.15 system-ui,-apple-system,sans-serif;cursor:pointer;transition:border-color .14s,background .14s,transform .1s}.al-cue:hover{border-color:rgba(239,189,124,.66);background:rgba(18,28,48,.92);color:#fff6e6}.al-cue:active,.al-cue.is-hit{transform:scale(.97);border-color:#efbd7c;background:rgba(239,189,124,.22)}`,document.head.appendChild(s)}class xp{constructor(e){if(this.cb=e,this.st.warmthPct=Vs(e.getWarmthPct(),0,100),typeof document>"u")return;yp();const t=document.createElement("aside");t.className="al-pop",t.hidden=!0,t.setAttribute("role","region"),t.setAttribute("aria-label","Sound Lab"),t.innerHTML=`<header class="al-head"><div class="al-title-wrap"><span class="al-title">♪ SOUND LAB</span><span class="al-warmth" data-al-warmth>90% H</span></div><button type="button" class="al-btn" data-al-close>✕ Close (Esc)</button></header><div class="al-transport"><button type="button" class="al-btn" data-al-play>▶ Play</button><label class="al-vol-wrap">VOL<input class="al-vol" data-al-vol type="range" min="0" max="100" value="65"><span data-al-vol-txt>65%</span></label></div><canvas class="al-scope" data-al-scope></canvas><div class="al-sec">SOUNDSCAPE PRESETS</div><div class="al-presets">${go.map(r=>`<button type="button" class="al-pill" data-al-preset="${r.id}"><strong>${r.label}</strong><span>${r.hint}</span></button>`).join("")}</div><div class="al-sec">TACTILE CUES</div><div class="al-cues">${bp.map(r=>`<button type="button" class="al-cue" data-al-cue="${r.id}"><span>${r.glyph}</span>${r.label}</button>`).join("")}</div>`,document.body.appendChild(t);const a=t.querySelector("[data-al-play]");this.ui={el:t,playBtn:a,warmthEl:t.querySelector("[data-al-warmth]"),canvas:t.querySelector("[data-al-scope]")};const i=t.querySelector("[data-al-vol]"),o=t.querySelector("[data-al-vol-txt]");t.querySelector("[data-al-close]").onclick=()=>this.hide(),a.onclick=()=>this.st.playing?this.stopAudio():this.startAudio(),i.oninput=()=>{this.st.volume=Vs(Number(i.value)/100,0,1),o.textContent=`${Math.round(this.st.volume*100)}%`,this.g&&this.g.master.gain.setTargetAtTime(this.st.volume*.34,this.g.ctx.currentTime,.05)},t.querySelectorAll("[data-al-preset]").forEach(r=>{const n=r.dataset.alPreset;this.presetBtns.set(n,r),r.onclick=()=>{this.setPreset(n),this.st.playing||this.startAudio()}}),t.querySelectorAll("[data-al-cue]").forEach(r=>{const n=r.dataset.alCue;this.cueBtns.set(n,r),r.onclick=()=>this.playCue(n)}),typeof window<"u"&&window.addEventListener("keydown",this.onKeyBound),this.syncUi()}ui=null;presetBtns=new Map;cueBtns=new Map;g=null;bedNodes=[];bedSources=[];hitTimers=[];st={open:!1,playing:!1,preset:"lydian_memory",warmthPct:90,volume:.65,rafId:0,cuePulse:0};onKeyBound=e=>{e.key==="Escape"&&this.st.open&&this.hide()};isOpen(){return this.st.open}isPlaying(){return this.st.playing}getPreset(){return this.st.preset}toggle(){this.st.open?this.hide():this.show()}setWarmthPct(e){this.st.warmthPct=Vs(e,0,100),this.applyWarmthFilter(),this.syncUi()}show(){this.st.open||(this.st.open=!0,this.st.warmthPct=Vs(this.cb.getWarmthPct(),0,100),this.ui&&(this.ui.el.hidden=!1),this.applyWarmthFilter(),this.syncUi(),this.startVis(),this.cb.onStateChange?.())}hide(){this.st.open&&(this.st.open=!1,this.ui&&(this.ui.el.hidden=!0),this.stopVis(),this.cb.onStateChange?.())}setPreset(e){const t=this.st.preset!==e;if(this.st.preset=e,this.st.playing&&(this.buildBed(e),this.applyWarmthFilter(),this.g)){const a=this.g.ctx.currentTime;this.g.bed.gain.setValueAtTime(.001,a),this.g.bed.gain.setTargetAtTime(.85,a,.14)}this.syncUi(),t&&this.cb.onStateChange?.()}playCue(e){this.st.cuePulse=1;const t=this.cueBtns.get(e);t&&typeof window<"u"&&(t.classList.add("is-hit"),this.hitTimers.push(window.setTimeout(()=>t.classList.remove("is-hit"),240)));const a=this.ensureAudio();a&&(a.ctx.state==="suspended"&&a.ctx.resume(),this.synthCue(e,a.ctx,a.cue,this.st.warmthPct/100))}stopAudio(){const e=this.st.playing;this.st.playing=!1,this.g&&(this.g.bed.gain.cancelScheduledValues(this.g.ctx.currentTime),this.g.bed.gain.setTargetAtTime(1e-4,this.g.ctx.currentTime,.12)),this.clearBed(),this.syncUi(),e&&this.cb.onStateChange?.()}dispose(){if(this.stopVis(),this.clearBed(),this.st.playing=this.st.open=!1,typeof window<"u"){for(const e of this.hitTimers)window.clearTimeout(e);window.removeEventListener("keydown",this.onKeyBound)}this.hitTimers=[],this.g&&(this.g.ctx.close(),this.g=null),this.ui?.el.remove()}startAudio(){this.st.playing=!0;const e=this.ensureAudio();e&&(e.ctx.state==="suspended"&&e.ctx.resume(),this.buildBed(this.st.preset),this.applyWarmthFilter(),e.bed.gain.cancelScheduledValues(e.ctx.currentTime),e.bed.gain.setTargetAtTime(.85,e.ctx.currentTime,.35)),this.syncUi(),this.cb.onStateChange?.()}ensureAudio(){if(this.g)return this.g;if(typeof window>"u")return null;const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;const t=new e,a=t.createGain(),i=t.createGain(),o=t.createGain(),r=t.createGain(),n=t.createBiquadFilter(),l=t.createDelay(1),d=t.createDelay(1),c=t.createGain(),h=t.createGain(),m=t.createChannelMerger(2);a.gain.value=this.st.volume*.34,i.gain.value=1e-4,o.gain.value=.92,r.gain.value=.42,n.type="lowpass",n.frequency.value=1100,l.delayTime.value=.29,d.delayTime.value=.43,c.gain.value=h.gain.value=.34,i.connect(n),n.connect(a),o.connect(a),n.connect(l),n.connect(d),o.connect(l),o.connect(d),l.connect(c),c.connect(d),d.connect(h),h.connect(l),l.connect(m,0,0),d.connect(m,0,1),m.connect(r),r.connect(a);let u=null,p=null;typeof t.createAnalyser=="function"?(u=t.createAnalyser(),u.fftSize=256,u.smoothingTimeConstant=.8,a.connect(u),u.connect(t.destination),p=new Uint8Array(new ArrayBuffer(u.fftSize))):a.connect(t.destination);const f=Math.floor(t.sampleRate*2.5),g=t.createBuffer(1,f,t.sampleRate),v=g.getChannelData(0);for(let b=0,x=0,w=0,y=0;b<f;b+=1){const M=Math.random()*2-1;x=.997*x+M*.029,w=.985*w+M*.032,y=.95*y+M*.048,v[b]=Vs((x+w+y+M*.06)*2.4,-1,1)}return this.g={ctx:t,master:a,bed:i,cue:o,filter:n,wet:r,analyser:u,wave:p,noise:g}}applyWarmthFilter(){if(!this.g)return;const e=go.find(a=>a.id===this.st.preset)??go[1],t=this.g.ctx.currentTime;this.g.filter.frequency.setTargetAtTime(e.cutBase+this.st.warmthPct/100*e.cutSpan,t,.28),this.g.filter.Q.setTargetAtTime(e.q,t,.28),this.g.wet.gain.setTargetAtTime(e.wet,t,.35)}clearBed(){for(const e of this.bedSources)try{e.stop()}catch{}for(const e of this.bedNodes)try{e.disconnect()}catch{}this.bedSources=[],this.bedNodes=[]}buildBed(e){if(this.clearBed(),!this.g)return;const{ctx:t,bed:a,filter:i,noise:o}=this.g,r=(d,c,h,m=a,u=0)=>{const p=t.createOscillator(),f=t.createGain();return p.type=c,p.frequency.value=d,p.detune.value=u,f.gain.value=h,p.connect(f),f.connect(m),p.start(),this.bedSources.push(p),this.bedNodes.push(p,f),p},n=(d,c,h)=>{const m=t.createOscillator(),u=t.createGain();m.frequency.value=d,u.gain.value=c,m.connect(u),u.connect(h),m.start(),this.bedSources.push(m),this.bedNodes.push(m,u)},l=(d,c,h)=>{const m=t.createBufferSource(),u=t.createBiquadFilter(),p=t.createGain();return m.buffer=o,m.loop=!0,u.type="bandpass",u.frequency.value=d,u.Q.value=c,p.gain.value=h,m.connect(u),u.connect(p),p.connect(a),m.start(),this.bedSources.push(m),this.bedNodes.push(m,u,p),u};if(e==="zeiss_silence"){r(55,"sine",.16),r(110.12,"sine",.036),l(250,.85,.042);const d=t.createGain();d.gain.value=.55,d.connect(a),this.bedNodes.push(d),r(1760,"sine",.012,d),r(2637,"sine",.007,d),n(.11,.4,d.gain)}else if(e==="lydian_memory")[73.42,110,164.81,185,207.65].forEach((d,c)=>{r(d,"sine",.17/(1+c*.28),a,-5),r(d,c<2?"triangle":"sine",.075/(1+c*.25),a,5.5)}),n(.085,135,i.frequency);else if(e==="dune_wind_organ")r(65.41,"sine",.22),r(65.41,"sawtooth",.052,a,-4),r(98,"triangle",.13),r(98.24,"sine",.085),n(.065,185,l(360,5.4,.24).frequency),l(1520,1.5,.046);else if(e==="syzygy_metallic"){const d=r(146.83,"sine",.14),c=r(220.42,"sine",.1);r(329.18,"sine",.07),r(881.4,"sine",.016);const h=t.createOscillator(),m=t.createGain(),u=t.createOscillator(),p=t.createGain();h.frequency.value=404.6,m.gain.value=48,h.connect(m),m.connect(d.frequency),h.start(),u.frequency.value=311.7,p.gain.value=62,u.connect(p),p.connect(c.frequency),u.start(),n(.13,28,m.gain),this.bedSources.push(h,u),this.bedNodes.push(h,m,u,p)}else{const d=t.createGain();d.gain.value=.55,this.bedNodes.push(d),r(55,"sine",.11),[110,164.81,246.94].forEach((c,h)=>{r(c,"sawtooth",.12/(1+h*.22),d,-4.5),r(c,"sawtooth",.11/(1+h*.22),d,4.5)});for(const[c,h,m,u,p]of[[380,6.2,.62,.06,48],[880,7.4,.42,.052,95]]){const f=t.createBiquadFilter(),g=t.createGain();f.type="bandpass",f.frequency.value=c,f.Q.value=h,g.gain.value=m,d.connect(f),f.connect(g),g.connect(a),n(u,p,f.frequency),this.bedNodes.push(f,g)}}}synthCue(e,t,a,i){const o=t.currentTime,r=(n,l,d,c,h,m,u,p)=>{const f=t.createOscillator(),g=t.createGain();if(f.type=n,f.frequency.setValueAtTime(l,c),d!==l&&f.frequency.exponentialRampToValueAtTime(d,c+m*.85),g.gain.setValueAtTime(1e-4,c),g.gain.linearRampToValueAtTime(u,c+h),g.gain.exponentialRampToValueAtTime(1e-4,c+m),p){const v=t.createBiquadFilter();v.type="bandpass",v.frequency.value=p,v.Q.value=3,f.connect(v),v.connect(g)}else f.connect(g);g.connect(a),f.start(c),f.stop(c+m+.05)};if(e==="aperture_unseal")r("sawtooth",88,174,o,.16,1.15,.14,380),r("sine",2160,1940,o+.04,.005,.06,.09);else if(e==="relativistic_flare")r("sine",52,116,o,1.1,2.5,.24),r("triangle",329.6,659.2,o+.7,.55,1.8,.12);else if(e==="memory_pulse")(i>.45?[293.66,440,554.37,739.99]:[293.66,392,523.25,659.25]).forEach((n,l)=>r(l%2?"triangle":"sine",n*.994,n,o+l*.05,.09,1.9+l*.2,.12/(l+1)));else if(e==="prune_dissolve"){const n=370+i*70;[n,n*.749,n*.5].forEach((l,d)=>r("sine",l,l*.87,o+d*.13,.14,1.95,.11))}else e==="sibling_ping"?(r("sine",587.33,587.33,o,.012,.75,.16),r("sine",880,880,o+.12,.012,.95,.14),r("triangle",1760,1760,o+.12,.01,.45,.035)):(r("triangle",1320,1240,o,.004,.04,.16,1400),r("sine",1980,2060,o+.06,.004,.075,.15))}startVis(){if(this.st.rafId||typeof requestAnimationFrame!="function")return;const e=()=>{if(!this.st.open){this.st.rafId=0;return}this.drawScope(),this.st.rafId=requestAnimationFrame(e)};this.st.rafId=requestAnimationFrame(e)}stopVis(){this.st.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(this.st.rafId),this.st.rafId=0}drawScope(){const e=this.ui?.canvas,t=e?.getContext("2d");if(!e||!t)return;const a=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),i=Math.max(200,Math.floor(e.clientWidth||360)),o=Math.max(40,Math.floor(e.clientHeight||50));(e.width!==i*a||e.height!==o*a)&&(e.width=i*a,e.height=o*a),t.setTransform(a,0,0,a,0,0),t.clearRect(0,0,i,o);const r=this.st.warmthPct/100,n=Math.round(132+r*107),l=Math.round(190+r*2),d=Math.round(244-r*120);if(this.st.cuePulse=Math.max(0,this.st.cuePulse*.9),t.strokeStyle=`rgba(${n},${l},${d},0.16)`,t.lineWidth=1,t.beginPath(),t.moveTo(0,o/2),t.lineTo(i,o/2),t.stroke(),t.strokeStyle=`rgba(${n},${l},${d},${.55+this.st.cuePulse*.45})`,t.lineWidth=1.4+this.st.cuePulse*1.4,t.beginPath(),this.g?.analyser&&this.g.wave){this.g.analyser.getByteTimeDomainData(this.g.wave);for(let c=0,h=this.g.wave.length;c<h;c+=1){const m=c/(h-1)*i,u=o/2+(this.g.wave[c]-128)/128*(o*.44);c===0?t.moveTo(m,u):t.lineTo(m,u)}}else{const c=Date.now()*.015,h=this.st.cuePulse*10+(this.st.playing?2.5:0);for(let m=0;m<=48;m+=1){const u=m/48,p=o/2+Math.sin(u*Math.PI*6+c)*(h*Math.sin(u*Math.PI));m===0?t.moveTo(u*i,p):t.lineTo(u*i,p)}}t.stroke()}syncUi(){const e=Math.round(this.st.warmthPct);this.ui&&(this.ui.warmthEl.textContent=`${e}% H`,this.ui.warmthEl.classList.toggle("is-cold",e<=36),this.ui.playBtn.textContent=this.st.playing?"❚❚ Mute":"▶ Play",this.ui.playBtn.classList.toggle("is-on",this.st.playing)),this.presetBtns.forEach((t,a)=>{t.classList.toggle("is-active",a===this.st.preset),t.setAttribute("aria-pressed",String(a===this.st.preset))})}}const Kr="i1419-variant-duel-css",wp=1800,zo=[{id:"title",label:"Title & Cosmos"},{id:"overseer_wakeup",label:"Overseer Briefing"},{id:"sky_optics",label:"Sky Optics"},{id:"sibling_comms",label:"Sibling Comms"},{id:"dialogue_dream",label:"Dream Portrait"},{id:"dream_hub",label:"Dream Hub"},{id:"dream_walk_mirror",label:"Pilgrimage Walk"},{id:"hibernation_instruments",label:"Cryo Coda"}],js=s=>s.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),wi=s=>!!(s&&tt.some(e=>e.id===s)),Zr=s=>zo.some(e=>e.id===s)?s:s.startsWith("dream_walk_")?"dream_walk_mirror":"dream_hub";function kp(){if(typeof document>"u"||document.getElementById(Kr))return;const s=document.createElement("style");s.id=Kr,s.textContent=`
    .vc-bar{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:9335;width:min(1020px,calc(100vw - 28px));padding:10px 14px 12px;background:linear-gradient(180deg,rgba(8,13,24,.78),rgba(4,8,16,.87));backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.34);border-radius:10px;box-shadow:0 20px 58px rgba(0,0,0,.64),inset 0 1px 0 rgba(255,244,224,.08);color:#e8f1fa;font-family:system-ui,-apple-system,sans-serif;pointer-events:auto;box-sizing:border-box}
    .vc-bar *,.vc-bar *::before,.vc-bar *::after{box-sizing:border-box}
    .vc-bar[hidden]{display:none!important}
    .vc-row1,.vc-title-wrap,.vc-actions,.vc-card-top,.vc-card-btns{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
    .vc-row1{justify-content:space-between;margin-bottom:9px}
    .vc-card-top{flex-wrap:nowrap;min-width:0}
    .vc-kicker{font:700 10.5px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;color:#efbd7c;text-transform:uppercase}
    .vc-live{padding:2px 8px;border-radius:999px;font:600 10px/1.3 ui-monospace,monospace;letter-spacing:.07em;background:rgba(239,189,124,.16);color:#fce0b2;border:1px solid rgba(239,189,124,.4)}
    .vc-live.is-b{background:rgba(125,211,252,.16);color:#c7ebff;border-color:rgba(125,211,252,.45)}
    .vc-select,.vc-btn{height:28px;padding:0 10px;border-radius:5px;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;color:#e8f1fa;background:rgba(12,20,34,.84);border:1px solid rgba(182,218,254,.24);cursor:pointer;transition:border-color .15s,background .15s,color .15s,box-shadow .15s}
    .vc-select{padding-right:22px;max-width:240px}
    .vc-select:hover,.vc-btn:hover{border-color:rgba(239,189,124,.66);background:rgba(20,31,50,.94)}
    .vc-select:focus,.vc-btn:focus-visible{outline:none;border-color:#efbd7c}
    .vc-btn.is-flip{border-color:rgba(239,189,124,.56);color:#fff3dc;background:linear-gradient(180deg,rgba(239,189,124,.24),rgba(199,148,100,.14))}
    .vc-btn.is-flip:hover{border-color:#efbd7c;background:linear-gradient(180deg,rgba(239,189,124,.34),rgba(199,148,100,.22))}
    .vc-row2{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:10px;align-items:stretch}
    .vc-card{display:flex;flex-direction:column;gap:7px;padding:9px 11px;border-radius:8px;background:rgba(7,12,22,.66);border:1px solid rgba(182,218,254,.18);transition:border-color .18s,background .18s,box-shadow .18s}
    .vc-card[data-vc-card="a"]{--vc-accent:#f4b770;--vc-glow:rgba(244,183,112,.34);--vc-tint:rgba(244,183,112,.10)}
    .vc-card[data-vc-card="b"]{--vc-accent:#7dd3fc;--vc-glow:rgba(125,211,252,.34);--vc-tint:rgba(125,211,252,.10)}
    .vc-card.is-active{background:rgba(14,23,40,.92);border-color:var(--vc-accent);box-shadow:0 0 0 1px var(--vc-accent),0 0 22px var(--vc-glow),inset 0 0 18px var(--vc-tint)}
    .vc-side-tag{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;padding:3px 7px;border-radius:4px;font:700 10px/1 ui-monospace,monospace;letter-spacing:.1em;color:var(--vc-accent);background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14)}
    .vc-card.is-active .vc-side-tag{background:var(--vc-tint);border-color:var(--vc-accent);color:#fff8ec}
    .vc-swatch{width:13px;height:13px;border-radius:50%;flex:0 0 auto;border:1px solid rgba(255,255,255,.45);background:linear-gradient(135deg,var(--sw0) 50%,var(--sw1) 50%)}
    .vc-pack-sel{flex:1;min-width:0;max-width:none}
    .vc-tagline{font:400 11px/1.35 system-ui,-apple-system,sans-serif;color:#aec3da;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .vc-btn.is-view[aria-pressed="true"]{border-color:var(--vc-accent);background:var(--vc-tint);color:#fff8ec}
    .vc-btn.is-win{margin-left:auto;border-color:rgba(244,183,112,.45);color:#ffecc8;background:rgba(244,183,112,.14)}
    .vc-btn.is-win:hover{border-color:#f4b770;background:rgba(244,183,112,.26)}
    .vc-btn.is-flash{border-color:#8be9c0!important;background:rgba(139,233,192,.24)!important;color:#ebfff6!important}
    .vc-mid{display:flex;align-items:center;justify-content:center}
    .vc-btn.is-blend{height:100%;min-height:42px;padding:6px 12px;border-color:rgba(182,218,254,.34);background:linear-gradient(180deg,rgba(244,183,112,.16),rgba(125,211,252,.16));color:#f4f8ff;white-space:nowrap}
    .vc-btn.is-blend:hover{border-color:#efbd7c;background:linear-gradient(180deg,rgba(244,183,112,.28),rgba(125,211,252,.26))}
    @media (max-width:780px){.vc-row2{grid-template-columns:1fr}.vc-btn.is-blend{width:100%;min-height:32px}}
  `,document.head.appendChild(s)}class Sp{constructor(e){this.cb=e,kp(),this.el=document.createElement("aside"),this.el.className="vc-bar",this.el.hidden=!0,this.el.setAttribute("role","region"),this.el.setAttribute("aria-label","Live A/B Variant Duel"),this.el.innerHTML=this.buildMarkup(),document.body.appendChild(this.el),this.aspectSelect=this.el.querySelector("[data-vc-aspect]"),this.liveEl=this.el.querySelector("[data-vc-live]"),this.sideEls={a:this.querySide("a"),b:this.querySide("b")},this.bindEvents(),this.syncUi(),window.addEventListener("keydown",this.onKeyBound)}el;aspectSelect;liveEl;sideEls;open=!1;side="a";aspect="dream_hub";packs={a:tt[0].id,b:tt[1]?.id??tt[0].id};flashTimers=new Map;onKeyBound=e=>{if(this.open){if(e.key==="Escape"){e.preventDefault(),this.hide();return}if((e.code==="Space"||e.key===" ")&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t instanceof HTMLElement&&t.isContentEditable)return;e.preventDefault(),this.flip()}}};isOpen(){return this.open}getSide(){return this.side}show(e,t,a){wi(e)&&(this.packs.a=e),wi(t)?this.packs.b=t:wi(e)&&this.packs.b===this.packs.a&&(this.packs.b=tt.find(i=>i.id!==this.packs.a)?.id??this.packs.b),a&&(this.aspect=Zr(a)),this.side="a",this.open=!0,this.el.hidden=!1,this.applyActive(),this.cb.onVisibilityChange?.(!0)}hide(){const e=this.open;this.open=!1,this.el.hidden=!0,e&&this.cb.onVisibilityChange?.(!1)}toggle(){this.open?this.hide():this.show()}flip(){this.side=this.side==="a"?"b":"a",this.applyActive()}dispose(){for(const e of this.flashTimers.values())window.clearTimeout(e);this.flashTimers.clear(),this.open=!1,window.removeEventListener("keydown",this.onKeyBound),this.el.remove()}querySide(e){const t=this.el.querySelector(`[data-vc-card="${e}"]`);return{card:t,select:t.querySelector(`[data-vc-pack="${e}"]`),swatch:t.querySelector("[data-vc-swatch]"),tagline:t.querySelector("[data-vc-tagline]"),viewBtn:t.querySelector(`[data-vc-view="${e}"]`),winBtn:t.querySelector(`[data-vc-win="${e}"]`)}}buildMarkup(){const e=zo.map(i=>`<option value="${js(i.id)}">${js(i.label)}</option>`).join(""),t=tt.map(i=>`<option value="${js(i.id)}">${js(i.badge)} · ${js(i.name)}</option>`).join(""),a=(i,o)=>`<div class="vc-card" data-vc-card="${i}">
      <div class="vc-card-top"><span class="vc-side-tag"><span class="vc-swatch" data-vc-swatch></span>SIDE ${o}</span><select class="vc-select vc-pack-sel" data-vc-pack="${i}" aria-label="Side ${o} Variant">${t}</select></div>
      <div class="vc-tagline" data-vc-tagline></div>
      <div class="vc-card-btns"><button type="button" class="vc-btn is-view" data-vc-view="${i}">View ${o}</button><button type="button" class="vc-btn is-win" data-vc-win="${i}">★ ${o} Wins</button></div>
    </div>`;return`<header class="vc-row1">
      <div class="vc-title-wrap"><span class="vc-kicker">⚔ LIVE A/B DUEL</span><span class="vc-live" data-vc-live>LIVE · SIDE A</span></div>
      <div class="vc-actions"><select class="vc-select" data-vc-aspect aria-label="Comparison aspect">${e}</select><button type="button" class="vc-btn is-flip" data-vc-flip>⇄ Flip A/B [Space]</button><button type="button" class="vc-btn" data-vc-close>✕ Close (Esc)</button></div>
    </header>
    <div class="vc-row2">${a("a","A")}<div class="vc-mid"><button type="button" class="vc-btn is-blend" data-vc-blend>⚗ Blend Both</button></div>${a("b","B")}</div>`}bindEvents(){this.el.querySelector("[data-vc-close]").onclick=()=>this.hide(),this.el.querySelector("[data-vc-flip]").onclick=()=>this.flip(),this.el.querySelector("[data-vc-blend]").onclick=()=>this.cb.onOpenHybridMixer?.(),this.aspectSelect.onchange=()=>{this.aspect=Zr(this.aspectSelect.value),this.applyActive()},["a","b"].forEach(e=>{const t=this.sideEls[e];t.select.onchange=()=>{const a=t.select.value;wi(a)&&(this.packs[e]=a,this.side=e,this.applyActive())},t.viewBtn.onclick=()=>{this.side=e,this.applyActive()},t.winBtn.onclick=()=>this.logWinner(e)})}applyActive(){this.cb.onApplyPackAspect(this.packs[this.side],this.aspect),this.syncUi()}syncUi(){this.aspectSelect.value=this.aspect;const e=Ys(this.packs[this.side]);this.liveEl.textContent=`LIVE · SIDE ${this.side.toUpperCase()} (${e.badge} ${e.shortName})`,this.liveEl.classList.toggle("is-b",this.side==="b"),["a","b"].forEach(t=>{const a=Ys(this.packs[t]),i=this.sideEls[t],o=this.side===t;i.card.classList.toggle("is-active",o),i.select.value!==a.id&&(i.select.value=a.id),i.swatch.style.setProperty("--sw0",a.swatch[0]),i.swatch.style.setProperty("--sw1",a.swatch[1]),i.tagline.textContent=a.tagline,i.tagline.title=a.tagline,i.viewBtn.setAttribute("aria-pressed",String(o))})}logWinner(e){this.side!==e&&(this.side=e,this.applyActive());const t=e==="a"?"b":"a",a=Ys(this.packs[e]),i=Ys(this.packs[t]),o=zo.find(l=>l.id===this.aspect)?.label??this.aspect;bn({studio:"visual",title:`A/B Duel Winner: ${a.badge} ${a.shortName} vs ${i.badge} ${i.shortName}`,stateSummary:`Winner:${a.badge} ${a.id} · RunnerUp:${i.badge} ${i.id} · Aspect:${this.aspect}`,verdict:"love",tags:["A/B Winner"],note:`Preferred ${a.badge} (${a.name}) over ${i.badge} (${i.name}) on ${o}.`,deepLink:this.cb.getCurrentDeepLink()});const r=this.sideEls[e].winBtn,n=this.flashTimers.get(e);n!==void 0&&window.clearTimeout(n),r.textContent="✓ Logged Winner!",r.classList.add("is-flash"),this.flashTimers.set(e,window.setTimeout(()=>{r.textContent=e==="a"?"★ A Wins":"★ B Wins",r.classList.remove("is-flash"),this.flashTimers.delete(e)},wp)),this.cb.onFeedbackSaved()}}const Qr="i1419-cryo-drift-css",Mp=6,vo=5,Ua=6,us=[90,72,54,36,18,18],Jr=["The kettle cools. Five years of dark settle across the outer glass.","One room folds shut behind the frost. The stars hold still while you drift.","Clock rates flatten toward zero. Only the hull hum remembers the kitchen.","Another five years slip past in silence. Cold leaves the lens clearer than before.","Almost nothing left to shed now. Out past the glass, the quiet waits.","Twenty-five years spent in five slow breaths. One final watch remains."],fs=(s,e,t)=>s<e?e:s>t?t:s,bo=s=>{const e=fs(s,0,1);return e*e*(3-2*e)},en=Array.from({length:48},(s,e)=>{const t=(e*37+13)%97/97*2-1;return{edge:e%4,pos:.5+Math.sign(t)*Math.pow(Math.abs(t),.58)*.48,len:.055+(e*29+7)%19/19*.095,tilt:((e*17+5)%23/23-.5)*.58,phase:e*43%628/100}}),Cp=[".vs-cryo-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:30;pointer-events:none}.vs-cryo-canvas[hidden],.vs-cryo-bar[hidden]{display:none!important}",".vs-cryo-bar{position:fixed;bottom:84px;left:50%;transform:translateX(-50%);z-index:35;width:min(640px,calc(100vw - 24px));padding:9px 13px 10px;background:rgba(6,11,20,.84);backdrop-filter:blur(14px);border:1px solid rgba(154,212,245,.34);border-radius:6px;box-shadow:0 16px 42px rgba(0,0,0,.66),inset 0 1px 0 rgba(210,236,255,.12);color:#e8f2fc;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;pointer-events:auto}",".vs-cryo-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font:600 10px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;text-transform:uppercase}.vs-cryo-kicker{color:#9ad4f5;display:inline-flex;align-items:center;gap:6px}.vs-cryo-clock{color:#f2e7d4}",".vs-cryo-ceil{padding:2px 7px;border-radius:3px;border:1px solid rgba(239,189,124,.38);background:rgba(239,189,124,.1);color:#f5d5a2;white-space:nowrap}.vs-cryo-ceil.is-cold{border-color:rgba(142,208,248,.46);background:rgba(142,208,248,.12);color:#b7e3ff}",".vs-cryo-track{height:2px;margin:7px 0;background:rgba(176,220,252,.14);border-radius:1px;overflow:hidden}.vs-cryo-track i{display:block;height:100%;width:0;background:linear-gradient(90deg,#efbd7c,#9ad4f5);transition:width .06s linear}",'.vs-cryo-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.vs-cryo-whisper{margin:0;flex:1;min-width:190px;font:italic 12px/1.38 Georgia,"Times New Roman",serif;color:rgba(226,236,247,.84)}.vs-cryo-acts{display:flex;align-items:center;gap:6px;flex-shrink:0}',".vs-cryo-btn{appearance:none;border:1px solid rgba(154,212,245,.34);background:rgba(18,32,52,.78);color:#e4f2ff;border-radius:4px;padding:5px 9px;font:600 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.05em;cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s,color .15s}.vs-cryo-btn:hover:not(:disabled){background:rgba(154,212,245,.2);border-color:rgba(186,230,255,.72);color:#fff}",".vs-cryo-btn.is-primary{border-color:rgba(154,212,245,.58);background:rgba(120,192,240,.18);color:#eef8ff}.vs-cryo-btn.is-running{border-color:rgba(239,189,124,.7);background:rgba(239,189,124,.18);color:#fff2dc}.vs-cryo-btn.is-ghost{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#cbd6e4}.vs-cryo-btn:disabled{opacity:.44;cursor:default}"].join("");class Tp{constructor(e,t){this.cb=t;let a=document.getElementById(Qr);a||(a=document.createElement("style"),a.id=Qr,a.textContent=Cp,document.head.appendChild(a)),this.styleEl=a,this.canvas=document.createElement("canvas"),this.canvas.className="vs-cryo-canvas",this.canvas.hidden=!0,this.ctx=this.canvas.getContext("2d"),this.barEl=document.createElement("aside"),this.barEl.className="vs-cryo-bar",this.barEl.hidden=!0,this.barEl.setAttribute("aria-label","5-Year Cryo Hibernation & Drift Audition"),this.barEl.innerHTML='<div class="vs-cryo-top"><span class="vs-cryo-kicker">❄ <span data-shift>SHIFT 1 / 6</span></span><span class="vs-cryo-clock" data-year>YEAR 0.00 / +5.00 YRS</span><span class="vs-cryo-ceil" data-ceil>MAX_H CEILING 90%</span></div><div class="vs-cryo-track"><i data-fill></i></div><div class="vs-cryo-foot"><p class="vs-cryo-whisper" data-whisper></p><div class="vs-cryo-acts"><button type="button" class="vs-cryo-btn is-primary" data-engage title="Advance 5-year cryo transit (or hold Space)">❄ Engage 5-Year Sleep</button><button type="button" class="vs-cryo-btn is-ghost" data-reset>↺ Reset Shift 1</button><button type="button" class="vs-cryo-btn is-ghost" data-exit>✕ Exit</button></div></div>',e.append(this.canvas,this.barEl);const i=o=>this.barEl.querySelector(o);this.ui={shift:i("[data-shift]"),year:i("[data-year]"),ceil:i("[data-ceil]"),fill:i("[data-fill]"),whisper:i("[data-whisper]"),engage:i("[data-engage]")},this.ui.engage.onclick=()=>{this.ui.engage.blur(),this.toggleTransit()},i("[data-reset]").onclick=o=>{o.currentTarget.blur(),this.resetShift()},i("[data-exit]").onclick=()=>this.setActive(!1),this.bindEvents(!0),this.resize(),this.syncUi()}canvas;ctx;barEl;ui;styleEl=null;audioCtx=null;st={active:!1,disposed:!1,reduced:!1,shift:1,progress:0,legDone:!1,auto:!1,space:!1,spaceLock:!1,warmth:90,depth:0,t:0,beatCd:0,raf:0,lastMs:0,w:1280,h:720};isActive(){return this.st.active}toggle(){return this.setActive(!this.st.active),this.st.active}setWarmthPct(e){this.st.disposed||(this.st.warmth=Math.round(fs(e,0,100)),this.syncUi())}setActive(e){const t=this.st;t.disposed||t.active===e||(t.active=e,this.canvas.hidden=!e,this.barEl.hidden=!e,t.auto=!1,t.space=!1,t.spaceLock=!1,cancelAnimationFrame(t.raf),t.raf=0,e&&(t.reduced=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,this.resize(),t.lastMs=performance.now(),this.syncUi(),this.renderFrost(),t.raf=requestAnimationFrame(this.tick)),this.cb?.onActiveChange?.(e))}dispose(){const e=this.st;e.disposed||(e.disposed=!0,e.active=!1,cancelAnimationFrame(e.raf),e.raf=0,this.bindEvents(!1),this.audioCtx&&(this.audioCtx.close().catch(()=>{}),this.audioCtx=null),this.canvas.remove(),this.barEl.remove(),this.styleEl?.remove(),this.styleEl=null)}bindEvents(e){const t=e?window.addEventListener.bind(window):window.removeEventListener.bind(window);t("resize",this.onResize),t("blur",this.onBlur),t("keydown",this.onKeyDown,!0),t("keyup",this.onKeyUp,!0)}toggleTransit(){const e=this.st;e.disposed||e.shift>=Ua||(this.unlockAudio(),e.auto?e.auto=!1:(e.legDone&&(e.progress=0,e.legDone=!1),e.auto=!0,e.beatCd=Math.min(e.beatCd,.08)),this.syncUi())}resetShift(){Object.assign(this.st,{shift:1,progress:0,legDone:!1,auto:!1,space:!1,spaceLock:!1,warmth:us[0],depth:0}),this.cb?.onSetWarmthPct?.(us[0]),this.syncUi(),this.st.active&&this.renderFrost()}onResize=()=>{this.st.disposed||this.resize()};onBlur=()=>{this.st.space=!1,this.st.spaceLock=!1};onKeyUp=e=>{e.code==="Space"&&(this.st.space=!1,this.st.spaceLock=!1,this.st.active&&this.syncUi())};onKeyDown=e=>{const t=this.st;!t.active||t.disposed||e.code!=="Space"||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLSelectElement||(e.preventDefault(),e.stopImmediatePropagation(),!(t.spaceLock||t.shift>=Ua)&&(t.legDone&&(t.progress=0,t.legDone=!1),t.space||(t.space=!0,this.unlockAudio(),t.beatCd=Math.min(t.beatCd,.08),this.syncUi())))};resize(){const e=Math.min(2,window.devicePixelRatio||1);this.st.w=Math.max(1,window.innerWidth),this.st.h=Math.max(1,window.innerHeight),this.canvas.width=Math.round(this.st.w*e),this.canvas.height=Math.round(this.st.h*e),this.ctx?.setTransform(e,0,0,e,0,0)}unlockAudio(){if(!(this.st.disposed||typeof window>"u"))try{const e=window.AudioContext||window.webkitAudioContext;!this.audioCtx&&e&&(this.audioCtx=new e),this.audioCtx?.state==="suspended"&&this.audioCtx.resume().catch(()=>{})}catch{}}tone(e,t,a,i=0){const o=this.audioCtx;if(!(!o||o.state!=="running"))try{const r=o.currentTime+i,n=o.createOscillator(),l=o.createGain();n.type="sine",n.frequency.setValueAtTime(e,r),l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(a,r+.018),l.gain.exponentialRampToValueAtTime(1e-4,r+t),n.connect(l),l.connect(o.destination),n.start(r),n.stop(r+t+.03)}catch{}}tick=e=>{const t=this.st;if(t.disposed||!t.active)return;t.raf=requestAnimationFrame(this.tick);const a=fs((e-t.lastMs)/1e3,.001,.08);if(t.lastMs=e,t.t+=a,t.beatCd=Math.max(0,t.beatCd-a),(t.auto||t.space)&&t.shift<Ua){t.progress=Math.min(1,t.progress+a/Mp);const r=Math.round(us[t.shift-1]+(us[t.shift]-us[t.shift-1])*bo(t.progress));if(r!==t.warmth&&(t.warmth=r,this.cb?.onSetWarmthPct?.(r)),t.beatCd<=0&&t.progress<.84){const n=.042*(1-t.progress*.84);n>=.004&&(this.tone(56-t.progress*12,.2,n,0),this.tone(44-t.progress*9,.24,n*.72,.2+t.progress*.14)),t.beatCd=.92+t.progress*t.progress*1.95}if(t.progress>=1){t.shift+=1,t.auto=!1,t.legDone=!0,t.space&&(t.spaceLock=!0,t.space=!1);const n=us[t.shift-1];n!==t.warmth&&(t.warmth=n,this.cb?.onSetWarmthPct?.(n)),this.tone(261.6,.9,.02,0),this.tone(392,1.1,.015,.08)}this.syncUi()}const i=Math.max(.06+(t.shift-1)/(Ua-1)*.3,fs((90-t.warmth)/72,0,1)*.28),o=!t.legDone&&t.progress>0?t.progress<.8?bo(t.progress/.8):1-.58*bo((t.progress-.8)/.2):0;t.depth+=(fs(i+o*(1-i),0,1)-t.depth)*Math.min(1,a*4.5),this.renderFrost()};syncUi(){const e=this.st,t=this.ui,a=(e.auto||e.space)&&e.shift<Ua,i=e.legDone?vo:e.progress*vo,o=(e.shift-1)*vo+(e.legDone?0:i),r=e.shift>=Ua;t.shift.textContent=a?`SHIFT ${e.shift} → ${e.shift+1}`:`SHIFT ${e.shift} / ${Ua}`,t.year.textContent=`YEAR ${i>0?`+${i.toFixed(2)}`:"0.00"} / +5.00 YRS · Σ ${o.toFixed(1)} YRS`,t.ceil.textContent=`MAX_H CEILING ${e.warmth}%`,t.ceil.classList.toggle("is-cold",e.warmth<=54),t.fill.style.width=`${Math.round((e.legDone?1:e.progress)*100)}%`,t.whisper.textContent=Jr[Math.min(e.shift-1,Jr.length-1)],t.engage.disabled=r,t.engage.classList.toggle("is-running",a),t.engage.textContent=r?"❄ Shift 6 Reached":a?"❄ Sleeping… (Pause)":"❄ Engage 5-Year Sleep";const n=e.warmth/100;this.barEl.style.borderColor=`rgba(${Math.round(142+97*n)},${Math.round(212-23*n)},${Math.round(246-120*n)},0.42)`}renderFrost(){const e=this.ctx;if(!e)return;const{w:t,h:a,depth:i,reduced:o,t:r}=this.st;e.clearRect(0,0,t,a);const n=fs(i,0,1);if(n<.008)return;const l=Math.min(t,a),d=e.createRadialGradient(t*.5,a*.5,l*(.48-n*.09),t*.5,a*.5,Math.hypot(t,a)*.54);d.addColorStop(0,"rgba(130,198,242,0)"),d.addColorStop(.72,`rgba(128,196,240,${(n*.08).toFixed(3)})`),d.addColorStop(1,`rgba(98,172,228,${(n*.3).toFixed(3)})`),e.fillStyle=d,e.fillRect(0,0,t,a);const c=o?0:r;e.lineWidth=1;for(let u=0;u<en.length;u++){const p=en[u],f=.78+.22*Math.sin(c*1.3+p.phase),g=l*p.len*(.2+.8*n),v=p.edge===0||p.edge===2?p.pos*t:p.edge===1?t:0,b=p.edge===1||p.edge===3?p.pos*a:p.edge===0?0:a,x=(p.edge===0?Math.PI*.5:p.edge===1?Math.PI:p.edge===2?-Math.PI*.5:0)+p.tilt,w=v+Math.cos(x)*g,y=b+Math.sin(x)*g;if(e.strokeStyle=`rgba(196,232,255,${(n*.42*f).toFixed(3)})`,e.beginPath(),e.moveTo(v,b),e.lineTo(w,y),n>.14){const M=g*.36,C=v+(w-v)*.58,T=b+(y-b)*.58;e.moveTo(C,T),e.lineTo(C+Math.cos(x+1.047)*M,T+Math.sin(x+1.047)*M),e.moveTo(C,T),e.lineTo(C+Math.cos(x-1.047)*M,T+Math.sin(x-1.047)*M)}e.stroke(),n>.28&&(e.fillStyle=`rgba(220,244,255,${(n*.45*f).toFixed(3)})`,e.fillRect(w-1,y-1,2,2))}e.strokeStyle=`rgba(176,222,252,${(.14+n*.3).toFixed(3)})`;const h=18,m=22+n*12;e.beginPath(),e.moveTo(h,h+m),e.lineTo(h,h),e.lineTo(h+m,h),e.moveTo(t-h-m,h),e.lineTo(t-h,h),e.lineTo(t-h,h+m),e.moveTo(h,a-h-m),e.lineTo(h,a-h),e.lineTo(h+m,a-h),e.moveTo(t-h-m,a-h),e.lineTo(t-h,a-h),e.lineTo(t-h,a-h-m),e.stroke()}}const Ep={phantom_spouse:{speaker:"ACROSS THE TABLE",subtitle:"SUNDAY KITCHEN · SHIFT 1 MEMORY",lines:["You’re up early. Did they move the appointment? I thought it was Friday.","I left your shirt on the back of the chair. Still warm from the iron, if you hurry."],askChoices:["“What else is on the list for today?”","“Did it rain last night?”"],forwardChoices:["“It’s today. This morning. I didn’t want to wake you.”","“Still Friday in here, then. I’ll take it.”"],pruneChoice:"Release this room permanently · −18% Max Warmth"},phantom_upload_witness:{speaker:"INTAKE ASSISTANT",subtitle:"UPLOAD CLINIC · CALIBRATION DESK",lines:["Easy. Don’t sit up yet. Let your eyes adjust to the fluorescent strip.","We’ll run one warm-to-cold warmth check across the glass before we seal the session."],askChoices:["“How many copies are already out there?”","“Does the original remember this room?”"],forwardChoices:["“I’m steady. Start the calibration sweep.”"]},phantom_younger_self:{speaker:"IN THE GLASS",subtitle:"STEAMED BATHROOM MIRROR · AGE 22",lines:["The hot tap still knocks twice before it clears. You keep forgetting to tighten the watch strap.","Wipe the center once—not the whole mirror. Never clears the eyes anyway."],askChoices:["“Why are we keeping the old watch?”"],forwardChoices:["“Leave the steam on the glass. I remember enough.”"],pruneChoice:"Let the mirror go · −18% Max Warmth"}};function tn(s=28){return`<div class="vs-wave-bars" aria-hidden="true">${Array.from({length:s},(e,t)=>`<i style="--bar-h:${18+Math.round(Math.abs(Math.sin(t*.65))*74)}%;--bar-delay:${t*45%900}ms"></i>`).join("")}</div>`}function Pp(s){const{stageId:e,variant:t,humanityPct:a,personaId:i,voicePulse:o}=s;if(e==="title")return t==="0"?`
        <div class="vs-title-original">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-orig-cta">OPEN APERTURE</div>
          <div class="vs-orig-sub">NEW RUN &nbsp; · &nbsp; SETTINGS</div>
        </div>
      `:t==="c"||t==="d"||t==="e"||t==="f"||t==="g"||t==="h"||t==="i"||t==="j"||t==="k"||t==="l"?`
        <div class="${t==="i"||t==="k"?"vs-title-original is-zeiss-left is-silver-mercury":t==="j"||t==="l"?"vs-title-original is-zeiss-left is-dune-amber":"vs-title-original is-zeiss-left"}">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-hybrid-sub">${t==="c"?"10.0 LY SURVEY SHELL &nbsp; · &nbsp; ZEISS APERTURE ONLINE":t==="e"?"CHANDRA X-RAY SYNCHROTRON JETS &nbsp; · &nbsp; 18,000-STAR SKY":t==="f"?"ZEISS DYSON-RING ASTROLABE &nbsp; · &nbsp; 32-BEACON SURVEY SHELL":t==="g"?"OBSIDIAN SINGULARITY MONOLITH &nbsp; · &nbsp; 18,000-STAR SKY":t==="h"?"ZEISS OPTICAL NEBULA EYE &nbsp; · &nbsp; 12-BLADE IRIS":t==="i"?"THREE-SUN SYZYGY &nbsp; · &nbsp; MIRROR-CHROME RELATIVISTIC PROBE":t==="j"?"SINGING BASALT &nbsp; · &nbsp; SOLAR CITADEL ECLIPSE":t==="k"?"ACOUSTIC MONOLITH &nbsp; · &nbsp; CALLIGRAPHIC INK-RING SIGNAL":t==="l"?"RELATIVISTIC HORIZON &nbsp; · &nbsp; DUAL-ARCH ACCRETION SINGULARITY":"SOL–α CENTAURI BASELINE &nbsp; · &nbsp; ECLIPSE PROBE"}</div>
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
          ${Sr()}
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
        ${Sr()}
        <div class="vs-al-menu">
          <div class="vs-al-item is-active">BEGIN SHIFT</div>
          <div class="vs-al-item">CHAPTERS</div>
          <div class="vs-al-item">OPTIONS</div>
        </div>
      </div>
    `;if(e==="overseer_wakeup")return`
      <aside class="vs-dialogue-ribbon ${t==="a"||t==="f"?"is-brass is-dune-ribbon":t==="b"?"is-zeiss is-zeiss-hybrid":t==="c"?"is-zeiss is-mercury-ribbon":t==="e"?"is-zeiss is-foil-ribbon":t==="d"||t==="g"?"is-zeiss is-nacre-ribbon":"is-zeiss"} ${o?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">OVERSEER · SHIP CHANNEL</span>
            <span class="vs-sub-tag">COLD START BRIEFING · ORIGINAL LAYOUT A</span>
          </div>
          ${tn(22)}
        </div>
        <div class="vs-warmth-bar-row">
          <span>WARMTH BASELINE</span>
          <span class="vs-warmth-val">${a}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${a}%"></i></div>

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
      <aside class="vs-dialogue-ribbon is-comms ${t==="a"?"is-brass is-dune-ribbon":t==="c"?"is-orig-comms is-brass-mint":t==="d"?"is-orig-comms is-mercury-ribbon":t==="e"?"is-orig-comms is-foil-ribbon":t==="f"?"is-orig-comms is-nacre-ribbon":"is-orig-comms"} ${o?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">PROBE 1420 · OTHER ME</span>
            <span class="vs-sub-tag">14 LIGHT-MIN · 14m LAG</span>
          </div>
          ${tn(24)}
        </div>
        <div class="vs-warmth-bar-row">
          <span>CARRIER SYNC · SHIFT 1</span>
          <span class="vs-warmth-val">${a}% WARMTH</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${a}%"></i></div>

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
    `;if(e==="dialogue_dream"){const r=Ep[i],n=t==="a"?"is-brass is-dune-ribbon":t==="c"?"is-orig-dream is-mercury-ribbon":t==="d"?"is-orig-dream is-nacre-ribbon":t==="e"?"is-orig-dream is-foil-ribbon":t==="f"?"is-orig-dream is-palomar-ribbon":"is-orig-dream",l=a>=65?"WARM MEMORY":a>=45?"COOLING MEMORY":"FADING ASH";return`
      <div class="vs-dream-left-caption">${r.subtitle}</div>
      <aside class="vs-dialogue-ribbon ${n} ${o?"is-pulsing":""}">
        <div class="vs-warmth-bar-row">
          <span>${l}</span>
          <span class="vs-warmth-val">${a}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${a}%"></i></div>

        <div class="vs-dialogue-feed">
          <div class="vs-entry is-history">
            <div class="vs-entry-speaker">${r.speaker}</div>
            <p>“${r.lines[0]}”</p>
          </div>
          <div class="vs-entry is-current">
            <div class="vs-entry-speaker">${r.speaker}</div>
            <p>“${r.lines[1]}”</p>
          </div>
        </div>

        <div class="vs-choices">
          ${r.askChoices.map(d=>`<div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>${d}</span></div>`).join("")}
          ${r.forwardChoices.map((d,c)=>`<div class="vs-choice is-forward"><span class="vs-c-num">0${c+1}.</span><span>${d}</span></div>`).join("")}
          ${r.pruneChoice?`<div class="vs-choice is-prune"><span class="vs-c-tag">✕ HOLD</span><span>${r.pruneChoice}</span></div>`:""}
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
    `:e==="hibernation_instruments"?t==="c"||t==="g"||t==="h"||t==="i"||t==="j"||t==="k"||t==="l"||t==="m"?`
        <div class="${t==="j"||t==="l"?"vs-hibernation-card is-zeiss-cryo is-mercury-ribbon":t==="k"||t==="m"?"vs-hibernation-card is-zeiss-cryo is-dune-ribbon":t==="h"?"vs-hibernation-card is-zeiss-cryo is-foil-ribbon":"vs-hibernation-card is-zeiss-cryo"}">
          <div class="vs-eyebrow-tag">SHIFT 01 &nbsp; / &nbsp; COMPLETE · ${t==="g"?"CRYO ASTROLABE STANDBY":t==="h"?"CRYO MONOLITH VIGIL":t==="i"?"CRYO NEBULA EYE STANDBY":t==="j"?"THREE-SUN SYZYGY CRYO":t==="k"?"SOLAR CITADEL CRYO STANDBY":t==="l"?"INK-RING MONOLITH VIGIL":t==="m"?"TIDAL HORIZON CRYO ORBIT":"CRYO STANDBY"}</div>
          <h2>Hibernation</h2>
          <div class="vs-hib-sub">5.0 YEARS &nbsp; · &nbsp; ${a}% WARMTH</div>
          <p>Both rooms stayed. Two mirrors recorded the same straight break across the deep field.</p>
          <div class="vs-orig-cta" style="display:inline-block;">BEGIN SHIFT 02 &nbsp; →</div>
        </div>
      `:`
      <div class="vs-inst-left-brief ${t==="0"?"is-cyan":"is-brass"}">
        <div class="vs-eyebrow-tag">03 &nbsp; / &nbsp; LNS-04</div>
        <h2>Cluster J1419-A</h2>
        <div class="vs-inst-sub">${t==="0"?"ZEISS IRIS STAGE (ORIGINAL)":t==="a"?"SOLAR BRASS · PERIMETER PROGRESS RING":t==="d"?"0×A HYBRID · CRYO-FROST FILIGREE & 22° PARHELIA":t==="e"?"0×A HYBRID · MICHELSON CRYO-INTERFEROMETER":t==="f"?"0×A HYBRID · PULSAR SYNCHROTRON & GW STRAIN":"0×A HYBRID · ZEISS CALIPERS + BRASS PROGRESS ARC"}</div>
        <p>Rotate the concentric lensing plates in near-infrared until the anomaly seam aligns cleanly across the field.</p>
        <div class="vs-inst-status">● 01 / 02 PLATES LOCKED · 64% ALIGNMENT</div>
      </div>
    `:""}const Ap={phantom_spouse:["base","lean","mug","window"],phantom_upload_witness:["base","lean","cup","listen"],phantom_younger_self:["base","wipe","sink","watch"]};class _p{host;root;mountOptics;mountDreamCanvas;mountDreamCloud;mountWakeup2D;mountCosmic;mountWalk;mountOverlayFx;stageOverlay;dockEl;restoreHudBtn;infoCardEl;controlsRailEl;walkHintEl;touchWalkBtn;splitHandleEl;quadOverlayEl;echoToastEl;landmarkBadgeEl;cinemaBarEl;modalBackdropEl;optics=null;dreamCanvas=null;dreamCloud=null;wakeup2D=null;cosmic=null;walkEngine=null;overlayFx;ambience=new nc;storeData;customRecipes;stageId="title";variant="b";filterId="oneiric_mikoshi";splitLeftFilter="raw";filterIntensity=.82;splitCompareOn=!1;splitX=.5;blendModeOn=!1;quadMatrixOn=!1;quadSetIdx=0;loupeOn=!1;timeScale=1;atmosphereFx="none";lightMood="default";moodCycleOn=!1;prismFold=0;camRigMode="eye";chromaDriftOn=!1;hueShiftDeg=0;cosmicSpectral="default";draggingSplit=!1;autoGlideOn=!1;dreamWarpOn=!1;filterTourOn=!1;filterTourTimer=null;cinemaTourOn=!1;cinemaChapterIdx=0;cinemaTimer=null;cinemaCueTimer=null;autoTourPhases=!1;phaseTourTimer=null;overseerPhase="point_bloom";humanityPct=90;voicePulse=!0;mirrorPruned=!1;robedFiguresVisible=!0;personaId="phantom_spouse";postureKey="base";hudHidden=!1;modalKind="";echoTimer=null;warmthAnimRaf=null;copyStatusText="";linkCopiedText="";linkCopiedTimer=null;dreamGameplay;feedbackDrawer;guidedTour;variantsModal;transitionLab;dialogueLab;skyGameplay;hybridMixer;shiftArcModal;dreamSequences;audioLab;variantDuel;cryoDrift;guidedControlsOpen=!1;feedbackCount=0;onKeyDownBound=e=>this.handleKeyDown(e);onSplitMoveBound=e=>this.handleSplitMove(e);onSplitUpBound=()=>{this.draggingSplit=!1};constructor(e){this.host=e,this.storeData=rc(),this.customRecipes=oc();const t=new URLSearchParams(window.location.search),a=t.get("guided")==="1",i=t.get("variants")==="1",o=t.get("pack"),r=Number(t.get("step")??0)||0,n=cc(window.location.search);n.stage&&(this.stageId=n.stage);const l=ve(this.stageId);n.variant?this.variant=n.variant:this.variant=ao(l,this.storeData),n.filter?this.filterId=n.filter:this.storeData[this.stageId]?.preferredFilter?this.filterId=this.storeData[this.stageId].preferredFilter:l.defaultFilter&&(this.filterId=l.defaultFilter),typeof n.intensity=="number"?this.filterIntensity=n.intensity:typeof this.storeData[this.stageId]?.preferredIntensity=="number"&&(this.filterIntensity=this.storeData[this.stageId].preferredIntensity),typeof n.split=="number"&&(this.splitCompareOn=!0,this.splitX=n.split),n.leftFilter&&(this.splitLeftFilter=n.leftFilter),n.blend&&(this.blendModeOn=!0),n.quad&&(this.quadMatrixOn=!0),typeof n.quadSet=="number"&&(this.quadSetIdx=n.quadSet),n.loupe&&(this.loupeOn=!0),typeof n.timeScale=="number"&&(this.timeScale=n.timeScale),n.fx&&(this.atmosphereFx=n.fx),n.mood&&(this.lightMood=n.mood),n.moodCycle&&(this.moodCycleOn=!0),n.prism&&(this.prismFold=n.prism),n.cam&&(this.camRigMode=n.cam),n.drift&&(this.chromaDriftOn=!0),typeof n.hue=="number"&&(this.hueShiftDeg=n.hue),n.warp&&(this.dreamWarpOn=!0),n.robedFiguresOff&&(this.robedFiguresVisible=!1),typeof n.warmth=="number"&&(this.humanityPct=n.warmth),n.phase&&(this.overseerPhase=n.phase),n.hudHidden&&(this.hudHidden=!0),this.root=document.createElement("div"),this.root.className="vs-root",this.root.innerHTML=`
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
        <div class="vs-quad-overlay is-hidden" aria-label="4-Up Live Filter Matrix"></div>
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
    `,this.host.innerHTML="",this.host.appendChild(this.root),this.mountOptics=this.root.querySelector(".vs-mount-optics"),this.mountDreamCanvas=this.root.querySelector(".vs-mount-dream-canvas"),this.mountDreamCloud=this.root.querySelector(".vs-mount-dream-cloud"),this.mountWakeup2D=this.root.querySelector(".vs-mount-wakeup-2d"),this.mountCosmic=this.root.querySelector(".vs-mount-cosmic"),this.mountWalk=this.root.querySelector(".vs-mount-walk"),this.mountOverlayFx=this.root.querySelector(".vs-mount-overlay-fx"),this.stageOverlay=this.root.querySelector(".vs-stage-overlay"),this.dockEl=this.root.querySelector(".vs-dock"),this.restoreHudBtn=this.root.querySelector(".vs-restore-hud"),this.infoCardEl=this.root.querySelector(".vs-info-card"),this.controlsRailEl=this.root.querySelector(".vs-controls-rail"),this.walkHintEl=this.root.querySelector(".vs-walk-hint"),this.touchWalkBtn=this.root.querySelector(".vs-touch-walk"),this.splitHandleEl=this.root.querySelector(".vs-split-handle"),this.quadOverlayEl=this.root.querySelector(".vs-quad-overlay"),this.echoToastEl=this.root.querySelector(".vs-echo-toast"),this.landmarkBadgeEl=this.root.querySelector(".vs-landmark-badge"),this.cinemaBarEl=this.root.querySelector(".vs-cinema-bar"),this.modalBackdropEl=this.root.querySelector(".vs-modal-backdrop"),this.overlayFx=new Vh(this.mountOverlayFx),this.dreamGameplay=new jh(this.root,{triggerPulse:c=>this.triggerMemoryPulse(c??this.humanityPct<45),setWarmth:c=>{this.humanityPct=c,this.walkEngine?.setWarmth(c),this.dreamCanvas?.setState(c,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(c),this.skyGameplay?.setWarmth(c)},getWarmth:()=>this.humanityPct,setTimeScale:c=>{this.timeScale=c,this.walkEngine?.setTimeScale(c)},setRobedFiguresVisible:c=>{this.robedFiguresVisible=c,this.walkEngine?.setRobedFiguresVisible(c)},setMirrorPruned:c=>{this.mirrorPruned=c,this.walkEngine?.setMirrorPruned(c)},teleportTo:c=>{this.walkEngine?.teleportTo(c)}}),this.feedbackCount=vn().total,this.feedbackDrawer=new ac({getLiveSnapshot:()=>{this.syncBrowserUrl();const c=ve(this.stageId),h=c.variants.find(u=>u.key===this.variant)??c.variants[0],m=[`Stage: ${c.title}`,`Variant: ${h.badge} (${h.name})`];return c.supportsEerieFilter&&m.push(`Filter: ${this.filterId} (${Math.round(this.filterIntensity*100)}%)`),c.supportsWalk&&m.push(`Atmos: ${this.atmosphereFx}`,`Lens: ${this.prismFold}`,`Light: ${this.lightMood}`),c.supportsWarmth&&m.push(`Warmth: ${this.humanityPct}%`),this.dreamGameplay.getMode()!=="off"&&m.push(`Gameplay: ${this.dreamGameplay.getMode()}`),this.skyGameplay?.isActive()&&m.push("Gameplay: sky_anomaly_hunt"),(this.stageId==="overseer_wakeup"||this.stageId==="sibling_comms"||this.stageId==="dialogue_dream")&&m.push(`Dialogue: ${this.dialogueLab?.getDensity()??"standard"}`),{studio:"visual",title:`${c.title} · ${h.badge} ${h.name}`,stateSummary:m.join(" · "),deepLink:window.location.href}},conceptOrder:tt.map(c=>({id:c.id,name:`${c.badge} · ${c.name}`})),onCountChanged:c=>{this.feedbackCount=c,this.guidedTour&&this.renderChrome()}}),this.guidedTour=new Yh(sc(),{onApplyStep:(c,h)=>this.applyThemePackStep(c,h),getCurrentDeepLink:()=>(this.syncBrowserUrl(),window.location.href),onFeedbackUpdated:()=>this.feedbackDrawer.notifyCount(),onOpenExportDrawer:()=>this.feedbackDrawer.show(),onToggleControls:()=>(this.guidedControlsOpen=!this.guidedControlsOpen,this.renderChrome(),this.guidedControlsOpen),onClose:()=>{this.guidedControlsOpen=!1,this.renderChrome()}}),this.variantsModal=new Zh({onStartGuided:(c,h=0)=>{this.variantsModal.close(),this.shiftArcModal?.hide(),this.hybridMixer?.hide(),this.variantDuel?.hide(),this.guidedTour.start(c,h),this.renderChrome()},onPreviewPack:c=>{this.applyThemePackStep(c,"dream_hub")},onOpenFeedbackDrawer:()=>this.feedbackDrawer.show(),onDuelPack:(c,h)=>{this.shiftArcModal?.hide(),this.hybridMixer?.hide(),this.variantDuel?.show(c,h,"dream_hub")}}),this.transitionLab=new Jh(this.root,{switchStage:(c,h)=>{this.stageId=c,h?.warmthPct!==void 0&&(this.humanityPct=h.warmthPct),h?.autoGlide!==void 0&&(this.autoGlideOn=h.autoGlide),this.activateCurrentStage(!1),h?.triggerPulse&&this.triggerMemoryPulse(this.humanityPct<45)},onLogFeedback:()=>this.feedbackDrawer.show(),onStateChange:()=>this.renderChrome()}),this.audioLab=new xp({getWarmthPct:()=>this.humanityPct,onStateChange:()=>this.renderChrome()}),this.dialogueLab=new sp(this.stageOverlay,{getStageId:()=>this.stageId,onTriggerPrune:()=>{const c=Math.max(18,this.humanityPct-18);this.ambience.playPruneDissolve(c),this.animateWarmthTo(c,1600),this.showEchoToast({tag:"PERMANENT PRUNE",title:`Max Warmth → ${c}%`,whisper:"The room thins. Warmth never climbs back."})},onResetRequested:()=>{this.animateWarmthTo(90,550)}}),this.skyGameplay=new rp(this.root,{onLockComplete:(c,h,m)=>{this.showEchoToast({tag:`ANOMALY LOCKED (${h}/${m})`,title:c,whisper:h>=m?"All three deep-sky anomalies logged. Optical survey sealed.":"Bearing logged. Follow the gold bearing chevron to the next anomaly."})},onActiveChange:()=>this.renderControlsRail()}),this.hybridMixer=new dp({getCurrentMix:()=>({titleVariant:this.stageId==="title"?this.variant:"c",dreamBiomeVariant:ve(this.stageId).supportsWalk?this.variant:"ac",dreamFilter:this.filterId,dreamAtmosphere:this.atmosphereFx,lightMood:this.lightMood,prismFold:this.prismFold,warmthPct:this.humanityPct,robedFiguresOn:this.robedFiguresVisible}),onPreviewLive:c=>{this.stageId="dream_hub",this.variant=c.dreamBiomeVariant,this.filterId=c.dreamFilter,this.atmosphereFx=c.dreamAtmosphere,this.lightMood=c.lightMood,this.prismFold=c.prismFold,this.humanityPct=c.warmthPct,this.robedFiguresVisible=c.robedFiguresOn,this.quadMatrixOn=!1,this.splitCompareOn=!1,this.activateCurrentStage(!1),this.showEchoToast({tag:"CUSTOM HYBRID PREVIEW",title:c.name||"Custom 0×A Hybrid",whisper:`${c.dreamFilter} · ${c.dreamAtmosphere} · ${c.warmthPct}% Warmth`})},onSavedToFeedback:()=>{this.feedbackDrawer.notifyCount()}}),this.shiftArcModal=new up({getWarmthPct:()=>this.humanityPct,onSetWarmthPct:(c,h)=>{h&&h>0?this.animateWarmthTo(c,h):(this.humanityPct=c,this.walkEngine?.setWarmth(c),this.dreamCanvas?.setState(c,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(c),this.skyGameplay?.setWarmth(c))},onApplyPack:c=>{this.applyThemePackStep(c,this.stageId)},onTriggerColdPulse:()=>{this.triggerMemoryPulse(!0)},onSetMirrorPruned:c=>{this.mirrorPruned=c,this.walkEngine?.setMirrorPruned(c)},onVisibilityChange:()=>this.renderChrome()}),this.dreamSequences=new vp(this.root,{onSetupScene:c=>{this.variantsModal.close(),this.shiftArcModal.hide(),this.hybridMixer.hide(),this.audioLab.hide(),this.variantDuel.hide(),this.echoToastEl.classList.remove("is-visible"),this.landmarkBadgeEl.classList.remove("is-visible"),this.stageId=c.stageId,this.variant=c.variant,this.filterId=c.filter,this.filterIntensity=c.intensity,this.atmosphereFx=c.atmosphereFx,this.humanityPct=c.startWarmth,this.camRigMode=c.camRigMode??"eye",this.robedFiguresVisible=!0,this.mirrorPruned=!1,this.quadMatrixOn=!1,this.splitCompareOn=!1,this.autoGlideOn=!1,this.activateCurrentStage(!1)},onSetPose:(c,h,m,u)=>{this.walkEngine?.setPose(c,h,m,u,!1)},onSetWarmth:c=>{this.humanityPct=c,this.walkEngine?.setWarmth(c),this.overlayFx.setWarmth(c)},onSetMirrorPruned:c=>{this.mirrorPruned=c,this.walkEngine?.setMirrorPruned(c)},onTriggerPulse:c=>this.triggerMemoryPulse(c),onLogFeedback:()=>this.feedbackDrawer.show(),onStateChange:()=>this.renderChrome()}),this.variantDuel=new Sp({onApplyPackAspect:(c,h)=>{this.applyThemePackStep(c,h)},getCurrentDeepLink:()=>(this.syncBrowserUrl(),window.location.href),onFeedbackSaved:()=>{this.feedbackDrawer.notifyCount()},onOpenHybridMixer:()=>{this.variantDuel.hide(),this.hybridMixer.show()},onVisibilityChange:()=>this.renderChrome()}),this.cryoDrift=new Tp(this.root,{onSetWarmthPct:c=>{this.humanityPct=c,this.walkEngine?.setWarmth(c),this.overlayFx.setWarmth(c),this.audioLab?.setWarmthPct(c),this.renderStageOverlay()},onActiveChange:()=>this.renderControlsRail()}),this.restoreHudBtn.addEventListener("click",()=>this.toggleHud(!1));const d=()=>this.walkEngine?.setTouchWalk(!1);this.touchWalkBtn.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),this.walkEngine?.setTouchWalk(!0)}),this.touchWalkBtn.addEventListener("pointerup",d),this.touchWalkBtn.addEventListener("pointerleave",d),this.touchWalkBtn.addEventListener("pointercancel",d),this.splitHandleEl.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),this.draggingSplit=!0}),window.addEventListener("pointermove",this.onSplitMoveBound),window.addEventListener("pointerup",this.onSplitUpBound),window.addEventListener("pointercancel",this.onSplitUpBound),this.modalBackdropEl.addEventListener("click",c=>{c.target===this.modalBackdropEl&&this.closeModal()}),window.addEventListener("keydown",this.onKeyDownBound),this.activateCurrentStage(!1),this.exposeStudioApi(),a?this.guidedTour.start(o??void 0,r):i?this.variantsModal.show():o&&tt.some(c=>c.id===o)?this.applyThemePackStep(o,"title"):n.tour&&this.setCinemaTour(!0)}exposeStudioApi(){const e=window;e.__i1419VisualStudio={setStage:(t,a)=>{this.stageId=t;const i=ve(t);this.variant=a&&i.variants.some(o=>o.key===a)?a:ao(i,this.storeData),i.defaultFilter&&(this.filterId=i.defaultFilter),this.activateCurrentStage(!1)},setVariant:t=>this.setVariant(t),setFilter:t=>{He.some(a=>a.id===t)&&(this.filterId=t,this.walkEngine?.setFilter(t),this.ambience.setFilter(t),this.renderControlsRail(),this.syncBrowserUrl())},setIntensity:t=>{this.filterIntensity=Math.max(0,Math.min(1,t)),this.walkEngine?.setIntensity(this.filterIntensity),this.renderControlsRail(),this.syncBrowserUrl()},setSplit:(t,a,i)=>{const o=t>.01&&t<.99;this.splitCompareOn=o,o&&(this.splitX=t),(a==="raw"||a&&He.some(l=>l.id===a))&&(this.splitLeftFilter=a),typeof i=="boolean"&&(this.blendModeOn=i),this.walkEngine?.setSplitLeftFilter(this.splitLeftFilter),this.walkEngine?.setSplitCompare(o?this.splitX:0,o&&this.blendModeOn&&this.splitLeftFilter!=="raw");const n=ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.updateSplitHandleUi(n),this.renderControlsRail(),this.syncBrowserUrl()},setWarmth:t=>{this.humanityPct=Math.max(18,Math.min(100,Math.round(t))),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.skyGameplay?.setWarmth(this.humanityPct),this.audioLab?.setWarmthPct(this.humanityPct),this.renderStageOverlay(),this.renderControlsRail(),this.syncBrowserUrl()},setOverseerPhase:(t,a=!1)=>{ka.some(i=>i.id===t)&&(this.overseerPhase=t,this.activateCurrentStage(!1),a&&this.cosmic?.replayColdStartBloom())},setMirrorPruned:t=>{this.mirrorPruned=t,this.walkEngine?.setMirrorPruned(t),this.renderControlsRail()},setPersona:(t,a="base")=>{this.personaId=t,this.postureKey=a,this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderStageOverlay(),this.renderControlsRail()},setHudHidden:t=>this.toggleHud(t),teleportWalk:t=>this.walkEngine?.teleportTo(t),getWalkPose:()=>this.walkEngine?.getPose()??null,setWalkPose:(t,a,i,o,r=!1)=>this.walkEngine?.setPose(t,a,i,o,r),setCosmicOrbit:(t,a)=>this.cosmic?.setOrbit(t,a),triggerMemoryPulse:(t=!1)=>this.triggerMemoryPulse(t),runPruneRitual:()=>this.runPruneRitual(),setDreamWarp:t=>{this.dreamWarpOn=t,this.walkEngine?.setDreamWarp(t),this.renderControlsRail(),this.syncBrowserUrl()},setAtmosphereFx:t=>{ja.some(a=>a.id===t)&&(this.atmosphereFx=t,this.walkEngine?.setAtmosphereFx(t),this.renderControlsRail(),this.syncBrowserUrl())},setLightMood:t=>{Lt.some(a=>a.id===t)&&(this.lightMood=t,this.moodCycleOn=!1,this.walkEngine?.setMoodCycle(!1),this.walkEngine?.setLightMood(t),this.renderControlsRail(),this.syncBrowserUrl())},setMoodCycle:t=>{this.moodCycleOn=t,this.walkEngine?.setMoodCycle(t),this.renderControlsRail(),this.syncBrowserUrl()},setQuadSet:t=>{const a=(Math.round(t)%jt.length+jt.length)%jt.length;this.quadSetIdx=a,this.quadMatrixOn&&(this.walkEngine?.setQuadMatrix(!0,this.resolveQuadFilters()),this.updateQuadOverlayUi(!0)),this.syncBrowserUrl()},setPrismFold:t=>{t<0||t>13||!Number.isInteger(t)||(this.prismFold=t,this.walkEngine?.setPrismFold(t),this.renderControlsRail(),this.syncBrowserUrl())},setCameraRigMode:t=>{t!=="eye"&&t!=="levitate"&&t!=="aerial"||(this.camRigMode=t,this.walkEngine?.setCameraRigMode(t),this.renderControlsRail(),this.syncBrowserUrl())},setLoupeMode:(t,a,i)=>{this.loupeOn=t,t&&(this.splitCompareOn=!1,this.quadMatrixOn=!1),this.walkEngine?.setQuadMatrix(!1),this.walkEngine?.setLoupeMode(t),typeof a=="number"&&typeof i=="number"&&this.walkEngine?.setLoupeCenter(a,i),this.updateSplitHandleUi(!0),this.updateQuadOverlayUi(!0),this.renderControlsRail(),this.syncBrowserUrl()},setQuadMatrix:(t,a)=>{this.quadMatrixOn=t,t&&(this.splitCompareOn=!1,this.loupeOn=!1,this.walkEngine?.setLoupeMode(!1),this.walkEngine?.setSplitCompare(0,!1));const i=a??this.resolveQuadFilters();this.walkEngine?.setQuadMatrix(t,i);const r=ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.updateSplitHandleUi(r),this.updateQuadOverlayUi(r),this.renderChrome(),this.syncBrowserUrl()},setTimeScale:t=>{this.timeScale=Math.max(0,Math.min(3,t)),this.walkEngine?.setTimeScale(this.timeScale),this.cosmic?.setTimeScale(this.timeScale),this.renderControlsRail(),this.syncBrowserUrl()},setChromaDrift:t=>{this.chromaDriftOn=t,this.walkEngine?.setChromaDrift(t),this.renderControlsRail(),this.syncBrowserUrl()},setHueShift:t=>{this.hueShiftDeg=(t%360+360)%360,this.walkEngine?.setHueShift(this.hueShiftDeg),this.syncBrowserUrl()},setCosmicSpectral:t=>{this.cosmicSpectral=t,this.cosmic?.setSpectralMode(t),this.renderControlsRail()},applyTrippyRecipe:t=>{const a=yi.find(i=>i.rank===t);a&&this.applyTrippyRecipe(a)},setCinemaTour:t=>this.setCinemaTour(t),triggerRelativisticFlare:()=>this.triggerRelativisticFlare(),saveCustomRecipe:t=>this.saveCurrentCustomRecipe(t),openGuidedReview:(t,a=0)=>{this.variantsModal.close(),this.shiftArcModal.hide(),this.hybridMixer.hide(),this.audioLab.hide(),this.variantDuel.hide(),this.guidedTour.start(t,a),this.renderChrome()},openVariantsOverview:()=>this.variantsModal.show(),playTransition:t=>this.transitionLab.play(t),openFeedbackDrawer:()=>this.feedbackDrawer.show(),setDreamGameplayMode:t=>{this.dreamGameplay.setMode(t),this.renderControlsRail()},setDialogueDensity:t=>{this.dialogueLab.setDensity(t),this.renderControlsRail()},setSkyGameplayActive:t=>{this.skyGameplay.setActive(t),this.renderControlsRail()},setCryoDriftActive:t=>{this.cryoDrift.setActive(t),this.renderControlsRail()},setRobedFiguresVisible:t=>{this.robedFiguresVisible=t,this.walkEngine?.setRobedFiguresVisible(t),this.renderControlsRail(),this.syncBrowserUrl()},openHybridMixer:()=>this.hybridMixer.show(),openShiftArc:()=>this.shiftArcModal.show(),playDreamSequence:t=>this.dreamSequences.play(t),stopDreamSequence:()=>this.dreamSequences.stop(),openAudioLab:()=>this.audioLab.show(),openVariantDuel:(t,a,i)=>{this.variantsModal.close(),this.shiftArcModal.hide(),this.hybridMixer.hide(),this.variantDuel.show(t,a,i)},applyThemePack:(t,a="dream_hub")=>this.applyThemePackStep(t,a)}}applyThemePackStep(e,t){const a=Ys(e),i=t==="minigames"?"sky_optics":dt.some(o=>o.id===t)?t:"title";this.stageId=i,this.variant=ic(a,i),this.humanityPct=a.warmth,this.filterId=a.dreamFilter,this.filterIntensity=.86,this.atmosphereFx=a.dreamAtmosphere,this.lightMood=a.lightMood,this.prismFold=a.lens,this.cosmicSpectral=a.spectralMode,this.quadMatrixOn=!1,this.splitCompareOn=!1,this.activateCurrentStage(!1)}ensureOptics(){return this.optics||(this.optics=new Ml(this.mountOptics,()=>{},()=>{})),this.optics}ensureDreamCanvas(){return this.dreamCanvas||(this.dreamCanvas=new Cl(this.mountDreamCanvas)),this.dreamCanvas}ensureDreamCloud(){return this.dreamCloud||(this.dreamCloud=new El(this.mountDreamCloud,{onEnterPersona:e=>{this.showEchoToast({tag:"DREAM CLOUD ROOM",title:e.replace("phantom_","").replace(/_/g," "),whisper:"Original 2D Cloud entry clicked — compare against the Open 3D Hub variants!"})},onMemoryFlash:e=>{this.showEchoToast({tag:e.sensoryTag,title:e.title,whisper:e.whisper})},onAudioCue:()=>{},onWakeThreshold:()=>{this.showEchoToast({tag:"WAKE THRESHOLD",title:"Return to Sky",whisper:"Original 2D Dream Cloud wake threshold reached."})}}),this.dreamCloud.configure({shift:1,humanity:this.humanityPct,anomalyBleed:12,activePersonaId:"phantom_spouse",cachedPersonaIds:["phantom_spouse","phantom_younger_self","phantom_parent"],prunedPersonas:[],visitedRoomsThisShift:["phantom_spouse"],requiredRoomsBeforeWake:1})),this.dreamCloud}ensureWakeup2D(){return this.wakeup2D||(this.wakeup2D=new Tl(this.mountWakeup2D)),this.wakeup2D}ensureCosmic(){return this.cosmic||(this.cosmic=new t0(this.mountCosmic,()=>this.ambience.getAudioEnergy())),this.cosmic}ensureWalkEngine(){return this.walkEngine||(this.walkEngine=new Uh(this.mountWalk,{onEchoTriggered:e=>{this.dreamSequences?.isPlaying()||this.showEchoToast({tag:e.tag,title:e.title,whisper:e.whisper}),this.dreamGameplay.onEchoTriggered(e)},onLandmarkProximity:(e,t)=>{this.dreamGameplay.onLandmarkProximity(e,t),e&&!this.dreamSequences?.isPlaying()?(this.landmarkBadgeEl.textContent=`${e.label}  ·  ${e.cue}`,this.landmarkBadgeEl.classList.add("is-visible")):this.landmarkBadgeEl.classList.remove("is-visible")},onWaterPulse:e=>{this.ambience.playMemoryPulse(e?28:this.humanityPct)},getAudioEnergy:()=>this.ambience.getAudioEnergy()})),this.walkEngine}deactivateAllRenderers(){this.mountOptics.classList.add("is-hidden"),this.mountDreamCanvas.classList.add("is-hidden"),this.mountDreamCloud.classList.add("is-hidden"),this.mountWakeup2D.classList.add("is-hidden"),this.mountCosmic.classList.add("is-hidden"),this.mountWalk.classList.add("is-hidden"),this.optics?.setActive(!1),this.dreamCanvas?.setActive(!1),this.dreamCloud?.setActive(!1),this.wakeup2D?.setActive(!1),this.cosmic?.setActive(!1),this.walkEngine?.setActive(!1),this.stageId!=="sky_optics"&&this.skyGameplay?.setActive(!1),this.stageId!=="hibernation_instruments"&&this.cryoDrift?.setActive(!1),this.overlayFx.setKind("none"),this.landmarkBadgeEl.classList.remove("is-visible")}setStage(e){if(this.stageId===e)return;this.stageId=e;const t=ve(e);this.variant=ao(t,this.storeData);const a=this.storeData[e]?.preferredFilter;a&&He.some(o=>o.id===a)?this.filterId=a:t.defaultFilter&&(this.filterId=t.defaultFilter);const i=this.storeData[e]?.preferredIntensity;typeof i=="number"&&(this.filterIntensity=i),this.activateCurrentStage(!1)}setVariant(e){const t=ve(this.stageId);if(!t.variants.some(i=>i.key===e))return;const a=t.supportsWalk&&this.variant!=="0"&&e!=="0";this.variant=e,this.activateCurrentStage(a)}activateCurrentStage(e){this.deactivateAllRenderers(),this.stageId!=="overseer_wakeup"&&this.autoTourPhases&&this.setPhaseTour(!1);const t=ve(this.stageId);!t.supportsWalk&&this.filterTourOn&&this.setFilterTour(!1);const a=this.variant;let i=!1;if(this.stageId==="title"){if(a==="0"||a==="b"||a==="c"||a==="d"||a==="e"||a==="f"||a==="g"||a==="h"||a==="i"||a==="j"){const r=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),r.setAmbientDrift(!0),r.setActive(!0)}if(a!=="0"){const r=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),r.configure({subject:a==="d"?"bronze_probe":a==="f"?"celestial_astrolabe":a==="g"?"quantum_monolith":a==="h"?"glass_nebula_eye":a==="i"?"trisol_droplet":a==="j"?"dune_citadel":a==="k"?"acoustic_monolith":a==="l"?"gargantua_tidal":"first_signal",mode:"title",transparentBg:a!=="a",frameAlignment:"right",zeissTint:a==="c"?.78:a==="i"?.56:a==="j"?.08:a==="k"?.22:a==="l"?.14:a==="f"?.48:a==="g"?.32:a==="h"?.36:a==="e"?.42:a==="b"?.12:a==="d"?.22:0}),r.setSpectralMode(a==="e"&&this.cosmicSpectral==="default"?"ultraviolet_x":this.cosmicSpectral),r.setTimeScale(this.timeScale),r.setVoicePulseEnabled(this.voicePulse),r.setActive(!0)}}else if(this.stageId==="overseer_wakeup"){const r=ka.find(n=>n.id===this.overseerPhase)??ka[0];if(a==="0"){const n=this.ensureWakeup2D();this.mountWakeup2D.classList.remove("is-hidden"),n.setPhase(r.animCue),n.setActive(!0)}else{const n=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),n.configure({subject:"first_signal",mode:"wake",phase:this.overseerPhase,frameAlignment:"left",transparentBg:!1,zeissTint:a==="c"?.85:a==="d"||a==="e"||a==="f"||a==="g"||a==="h"?.48:a==="b"?.28:0}),n.setSpectralMode(this.cosmicSpectral),n.setTimeScale(this.timeScale),n.setVoicePulseEnabled(this.voicePulse),n.setActive(!0),(a==="b"||a==="d"||a==="e"||a==="f"||a==="g"||a==="h")&&(this.overlayFx.setOverseerPhaseLabel(r.label),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(a==="h"?"overseer_robed_echo":a==="g"?"overseer_seam_interferometer":a==="f"?"overseer_orrery_rings":a==="e"?"overseer_tesseract_halo":a==="d"?"overseer_harmonic_scope":"overseer_zeiss_glass"))}}else if(this.stageId==="sibling_comms"){if(a==="0"||a==="b"||a==="c"||a==="d"||a==="e"||a==="f"){const r=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),r.setAmbientDrift(!0),r.setActive(!0)}if(a==="a"||a==="b"||a==="d"||a==="e"||a==="f"){const r=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),r.configure({subject:"first_signal",mode:"radio",frameAlignment:"left",transparentBg:a==="b"||a==="d"||a==="e"||a==="f",zeissTint:a==="b"||a==="d"||a==="e"||a==="f"?.22:0,relayMintTint:a==="b"||a==="d"||a==="e"||a==="f"?.88:0}),r.setSpectralMode(this.cosmicSpectral),r.setTimeScale(this.timeScale),r.setVoicePulseEnabled(this.voicePulse),r.setActive(!0)}(a==="d"||a==="e"||a==="f")&&(this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(a==="f"?"sibling_gravitational_echo":a==="e"?"sibling_light_cone":"sibling_quantum_ribbon"))}else if(t.supportsWalk)if(this.stageId==="dream_hub"&&a==="0"){const r=this.ensureDreamCloud();this.mountDreamCloud.classList.remove("is-hidden"),r.setActive(!0)}else{i=!0;const r=this.ensureWalkEngine();this.mountWalk.classList.remove("is-hidden");const{layout:n,biome:l}=this.resolveWalkScene(this.stageId,a);r.loadScene(n,l,e),r.setFilter(this.filterId),r.setIntensity(this.filterIntensity),r.setSplitLeftFilter(this.splitLeftFilter),r.setSplitCompare(this.splitCompareOn?this.splitX:0,this.splitCompareOn&&this.blendModeOn&&this.splitLeftFilter!=="raw"),r.setLoupeMode(this.loupeOn&&!this.quadMatrixOn),r.setQuadMatrix(this.quadMatrixOn,this.resolveQuadFilters()),r.setTimeScale(this.timeScale),r.setAtmosphereFx(this.atmosphereFx),r.setLightMood(this.lightMood,!0),r.setMoodCycle(this.moodCycleOn),r.setPrismFold(this.prismFold),r.setCameraRigMode(this.camRigMode),r.setHueShift(this.hueShiftDeg),r.setChromaDrift(this.chromaDriftOn),r.setDreamWarp(this.dreamWarpOn),r.setWarmth(this.humanityPct),r.setMirrorPruned(this.mirrorPruned),r.setRobedFiguresVisible(this.robedFiguresVisible),r.setAutoGlide(this.autoGlideOn),r.setActive(!0)}else if(this.stageId==="dialogue_dream"){const r=this.ensureDreamCanvas();this.mountDreamCanvas.classList.remove("is-hidden"),r.setWakeProgress(1),r.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),r.setActive(!0),a!=="0"&&(this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(a==="a"?"dream_motes_warm":a==="b"?"dream_motes_whisper":a==="c"?"dream_motes_halo":a==="e"?"dream_motes_prism_veil":a==="f"?"dream_motes_rain_glass":a==="g"?"dream_motes_botanical_frame":a==="h"?"dream_motes_robed_veil":"dream_motes_psychedelic"))}else if(this.stageId==="sky_optics"){const r=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),r.setAmbientDrift(!1),r.setParameters(1420,.72,24,2,2,.15,.25,.45,this.humanityPct),r.setActive(!0);const n={0:"sky_zeiss",a:"sky_solar_brass",b:"sky_zeiss_brass_ticks",c:"sky_zeiss_outer_ring",d:"sky_microlens_jwst",e:"sky_einstein_cross",f:"sky_astrolabe_constellations",g:"sky_spectral_prism_scanner",h:"sky_three_body_ephemeris"};this.overlayFx.setKind(n[a]??"sky_zeiss"),this.skyGameplay?.setWarmth(this.humanityPct)}else if(this.stageId==="hibernation_instruments")if(a==="c"||a==="g"||a==="h"||a==="i"||a==="j"||a==="k"||a==="l"||a==="m"){const r=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),r.configure({subject:a==="g"?"celestial_astrolabe":a==="h"?"quantum_monolith":a==="i"?"glass_nebula_eye":a==="j"?"trisol_droplet":a==="k"?"dune_citadel":a==="l"?"acoustic_monolith":a==="m"?"gargantua_tidal":"first_signal",mode:"hibernation",frameAlignment:"right",transparentBg:!1,zeissTint:a==="g"?.72:a==="h"?.68:a==="i"?.74:a==="j"?.76:a==="k"?.32:a==="l"?.72:a==="m"?.68:.62}),r.setSpectralMode(this.cosmicSpectral),r.setTimeScale(this.timeScale),r.setVoicePulseEnabled(!1),r.setActive(!0)}else{const r={0:"instrument_zeiss",a:"instrument_solar_brass",b:"instrument_zeiss_brass_arc",d:"instrument_cryo_frost",e:"instrument_quantum_interferometer",f:"instrument_pulsar_ripples"};this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setKind(r[a]??"instrument_zeiss_brass_arc")}const o=this.stageId==="overseer_wakeup"||this.stageId==="sibling_comms"||this.stageId==="dialogue_dream";this.root.classList.toggle("has-right-ribbon",o),this.ambience.setMood(t.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.walkHintEl.classList.toggle("is-hidden",!i||this.hudHidden),this.touchWalkBtn.classList.toggle("is-hidden",!i||this.hudHidden),this.updateSplitHandleUi(i),this.updateQuadOverlayUi(i),this.syncBrowserUrl(),this.renderStageOverlay(),this.renderChrome()}resolveWalkScene(e,t){const i=t==="e"?"observatory_garden":t==="f"?"hourglass_vault":t==="g"?"prism_labyrinth":t==="h"?"archive_nebula":t==="i"?"solaris_mirror_atoll":t==="j"?"origami_star_cathedral":t==="k"?"mycelium_star_forest":t==="l"?"sunken_aqueduct_escher":t==="m"?"stained_glass_abyss":t==="n"?"floating_cloud_temple":t==="o"?"coral_glass_reef":t==="p"?"sunlit_paper_lantern_sea":t==="q"?"amber_sakura_observatory":t==="r"?"kaleido_mirror_sanctum":t==="s"?"dune_monolith_sea":t==="t"?"trisol_syzygy_plain":t==="u"?"sophon_sky_lattice":t==="v"?"solaris_memory_tesseract":t==="w"?"brutalist_desert_cathedral":t==="x"?"two_d_foil_horizon":t==="y"?"acoustic_monolith_fog":t==="z"?"gargantua_tidal_pier":t==="aa"?"chrono_jade_obelisks":t==="ab"?"prismatic_shimmer_glade":t==="ac"?"robed_vigil_procession":t==="ad"?"veiled_choir_amphitheater":t==="ae"?"mirror_hall_robed_endless":t==="af"?"robed_dunes_monolith_pilgrimage":null;return e==="dream_hub"?{layout:"open_hub",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"drowned_cathedral":"eclipse_ruins")}:e==="dream_walk_kitchen"?{layout:"pilgrimage_kitchen",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"liminal_nocturne":"eclipse_ruins")}:e==="dream_walk_mirror"?{layout:"pilgrimage_mirror",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"drowned_cathedral":"eclipse_ruins")}:{layout:"pilgrimage_threshold",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"liminal_nocturne":"eclipse_ruins")}}handleSplitMove(e){if(!this.draggingSplit)return;const t=this.root.getBoundingClientRect();t.width<=0||(this.splitX=Math.max(.08,Math.min(.92,(e.clientX-t.left)/t.width)),this.walkEngine?.setSplitCompare(this.splitX,this.blendModeOn&&this.splitLeftFilter!=="raw"),this.updateSplitHandleUi(!0))}resolveQuadFilters(){return[...jt[this.quadSetIdx%jt.length].filters]}updateQuadOverlayUi(e){const t=e&&this.quadMatrixOn;if(this.quadOverlayEl.classList.toggle("is-hidden",!t),!t){this.quadOverlayEl.innerHTML="";return}const a=jt[this.quadSetIdx%jt.length],i=this.walkEngine?.getQuadFilters()??this.resolveQuadFilters(),o=["is-tl","is-tr","is-bl","is-br"],r=i.map((l,d)=>{const c=l==="filmic_clean"?"CLEAN 3D":He.find(h=>h.id===l)?.label??l;return`<button class="vs-quad-label ${o[d]}" data-qpick="${l}" type="button" title="Click to exit 4-Up Matrix and view ${c} full-screen">${c}</button>`}).join(""),n=`<button class="vs-quad-cycle" data-act="cycle-quad-set" type="button" title="Cycle through ${jt.length} curated 4-Up filter quartets (Shift+Q)">⊞ ${a.label} &nbsp;·&nbsp; ↻ Next Set &nbsp;·&nbsp; [Q] Exit</button>`;this.quadOverlayEl.innerHTML=`${r}${n}`,this.quadOverlayEl.querySelector('[data-act="cycle-quad-set"]')?.addEventListener("click",l=>{l.stopPropagation(),this.quadSetIdx=(this.quadSetIdx+1)%jt.length,this.walkEngine?.setQuadMatrix(!0,this.resolveQuadFilters()),this.updateQuadOverlayUi(!0),this.syncBrowserUrl()}),this.quadOverlayEl.querySelectorAll("[data-qpick]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const c=l.dataset.qpick;this.quadMatrixOn=!1,this.filterId=c,this.walkEngine?.setQuadMatrix(!1),this.walkEngine?.setFilter(c),this.ambience.setFilter(c),this.updateQuadOverlayUi(!0),this.renderControlsRail(),this.syncBrowserUrl()})})}updateSplitHandleUi(e){const t=e&&this.splitCompareOn&&!this.quadMatrixOn&&!(this.blendModeOn&&this.splitLeftFilter!=="raw");if(this.splitHandleEl.classList.toggle("is-hidden",!t),t){this.splitHandleEl.style.left=`${(this.splitX*100).toFixed(2)}%`;const a=this.splitHandleEl.querySelector(".vs-split-left"),i=this.splitHandleEl.querySelector(".vs-split-right"),o=this.splitLeftFilter==="raw"?"CLEAN 3D":He.find(n=>n.id===this.splitLeftFilter)?.label.toUpperCase()??"LEFT",r=He.find(n=>n.id===this.filterId)?.label.toUpperCase()??"PSYCHEDELIC";a&&(a.textContent=o),i&&(i.textContent=r)}}renderStageOverlay(){this.stageOverlay.innerHTML=Pp({stageId:this.stageId,variant:this.variant,humanityPct:this.humanityPct,personaId:this.personaId,voicePulse:this.voicePulse})}renderChrome(){const e=ve(this.stageId),t=this.storeData[this.stageId],a=e.variants.find(l=>l.key===this.variant)??e.variants[0],i=t?.pick===this.variant,o=!!t?.notes?.[this.variant]?.trim(),r=!!this.dreamSequences?.isPlaying(),n=this.hudHidden||r||this.quadMatrixOn||!!this.shiftArcModal?.isOpen()||!!this.variantDuel?.isOpen()||!!this.guidedTour?.isOpen()&&!this.guidedControlsOpen;this.dockEl.classList.toggle("is-hidden",this.hudHidden||r),this.restoreHudBtn.classList.toggle("is-visible",this.hudHidden&&!r),this.infoCardEl.classList.toggle("is-hidden",n),this.controlsRailEl.classList.toggle("is-hidden",n),this.dockEl.innerHTML=`
      <button class="vs-dock-btn" data-act="board" type="button" title="All stages & export (V)">STAGES (${String(e.index).padStart(2,"0")}/${dt.length})</button>
      <button class="vs-dock-btn is-opus-btn" data-act="opus" type="button" title="Jump to Curated Highlights & 12 Trippy Lab Recipes">★ SHOWCASE</button>
      <button class="vs-dock-btn is-opus-btn ${this.cinemaTourOn?"is-active":""}" data-act="cinema-tour" type="button" title="Launch live real-time WebGL2 Cinema Tour across 8 curated highlights (E)">🎬 TOUR</button>
      <button class="vs-dock-btn is-icon" data-act="prev-stage" type="button" title="Previous stage">‹</button>
      <span class="vs-dock-stage-title">${e.title}</span>
      <button class="vs-dock-btn is-icon" data-act="next-stage" type="button" title="Next stage">›</button>
      <span class="vs-dock-sep"></span>
      <div class="vs-variant-pills">
        ${e.variants.length>10?`<button class="vs-dock-btn is-icon" data-act="prev-variant" type="button" title="Previous variant">‹</button>
             <select class="vs-variant-select" data-variant-select aria-label="Select stage variant (${e.variants.length} options)">
               ${e.variants.map(l=>{const d=t?.pick===l.key?" ★":"";return`<option value="${l.key}" ${l.key===this.variant?"selected":""}>${l.badge} · ${l.name}${d}</option>`}).join("")}
             </select>
             <button class="vs-dock-btn is-icon" data-act="next-variant" type="button" title="Next variant">›</button>`:e.variants.map(l=>{const d=t?.pick===l.key?'<span class="vs-star-dot">★</span>':"";return`<button class="vs-variant-pill ${l.key===this.variant?"is-current":""}" data-variant="${l.key}" type="button" title="${l.name}">${l.badge}${d}</button>`}).join("")}
      </div>
      <span class="vs-dock-sep"></span>
      <button class="vs-dock-btn ${i?"is-picked is-active":""}" data-act="pick" type="button" title="Star / Pick variant (P)">${i?"★ PICKED":"☆ PICK"}</button>
      <button class="vs-dock-btn ${o?"is-active":""}" data-act="note" type="button" title="Write note on this look (N)">${o?"✎ NOTE":"NOTE"}</button>
      <button class="vs-dock-btn is-icon ${this.linkCopiedText?"is-active":""}" data-act="copy-link" type="button" title="Copy shareable deep-link to this exact scene & filter">${this.linkCopiedText||"LINK"}</button>
      <button class="vs-dock-btn is-icon" data-act="snap" type="button" title="Download a full-res PNG snapshot of the live WebGL frame">SNAP</button>
      <button class="vs-dock-btn is-icon ${this.ambience.isEnabled()?"is-active":""}" data-act="sound" type="button" title="Toggle ambient D-Lydian space-dream drone">${this.ambience.isEnabled()?"♪ ON":"♪"}</button>
      <button class="vs-dock-btn ${this.audioLab?.isOpen()||this.audioLab?.isPlaying()?"is-active":""}" data-act="audio-lab" type="button" title="Audition 5 procedural Web Audio soundscapes &amp; 6 tactile game cues">♫ SOUND</button>
      <button class="vs-dock-btn is-opus-btn" data-act="variants-overview" type="button" title="Compare all 10 Curated Full-Game Variants side-by-side">◈ VARIANTS</button>
      <button class="vs-dock-btn is-opus-btn ${this.variantDuel?.isOpen()?"is-active":""}" data-act="variant-duel" type="button" title="Live A/B Full-Game Variant Duel — flip [Space] &amp; log winners directly to Feedback">⚔ DUEL</button>
      <button class="vs-dock-btn is-opus-btn" data-act="hybrid-mixer" type="button" title="Cherry-pick &amp; combine elements across all variants into a custom hybrid blueprint">⚗ MIX</button>
      <button class="vs-dock-btn ${this.shiftArcModal?.isOpen()?"is-active":""}" data-act="shift-arc" type="button" title="Audition the 2-hour Permanent Pruning Warmth Arc (90% → 72% → 54% → 36% → 18%) live">⧖ ARC</button>
      <button class="vs-dock-btn is-opus-btn ${this.dreamSequences?.isMenuOpen()||this.dreamSequences?.isPlaying()?"is-active":""}" data-act="dream-sequences" type="button" title="Watch 8 choreographed real-time 3D Dream Sequences with robed silhouettes &amp; live pruning">🎞️ SEQUENCES</button>
      <button class="vs-dock-btn ${this.transitionLab?.isMenuOpen()||this.transitionLab?.isPlaying()?"is-active":""}" data-act="transitions" type="button" title="Audition 6 live animated game-loop screen transitions">✦ SEAMS</button>
      <button class="vs-dock-btn is-opus-btn ${this.guidedTour?.isOpen()?"is-active":""}" data-act="guided-review" type="button" title="Step-by-step review of all 10 Curated Game Variants across every aspect">✦ GUIDED</button>
      <button class="vs-dock-btn ${this.feedbackCount>0?"is-picked":""}" data-act="feedback-drawer" type="button" title="Log freeform feedback on the exact current state &amp; export full review (Shift+F)">📝 FEEDBACK (${this.feedbackCount})</button>
      <a class="vs-dock-btn" href="?minigamestudio=1" style="text-decoration:none" title="Open Minigame Views &amp; Layouts Studio (21 × 5 proposals)">MINIGAMES ↗</a>
      <button class="vs-dock-btn is-icon" data-act="hide" type="button" title="Hide Studio UI (H)">HIDE</button>
    `,this.dockEl.querySelectorAll("[data-variant]").forEach(l=>{l.addEventListener("click",()=>this.setVariant(l.dataset.variant))}),this.dockEl.querySelector("[data-variant-select]")?.addEventListener("change",l=>{const d=l.currentTarget.value;this.setVariant(d)}),this.dockEl.querySelector('[data-act="prev-variant"]')?.addEventListener("click",()=>{const l=e.variants.findIndex(c=>c.key===this.variant),d=e.variants[(l-1+e.variants.length)%e.variants.length];d&&this.setVariant(d.key)}),this.dockEl.querySelector('[data-act="next-variant"]')?.addEventListener("click",()=>{const l=e.variants.findIndex(c=>c.key===this.variant),d=e.variants[(l+1)%e.variants.length];d&&this.setVariant(d.key)}),this.dockEl.querySelector('[data-act="board"]')?.addEventListener("click",()=>this.openModal("board")),this.dockEl.querySelector('[data-act="opus"]')?.addEventListener("click",()=>this.openModal("board")),this.dockEl.querySelector('[data-act="cinema-tour"]')?.addEventListener("click",()=>this.setCinemaTour(!this.cinemaTourOn)),this.dockEl.querySelector('[data-act="prev-stage"]')?.addEventListener("click",()=>this.stepStage(-1)),this.dockEl.querySelector('[data-act="next-stage"]')?.addEventListener("click",()=>this.stepStage(1)),this.dockEl.querySelector('[data-act="pick"]')?.addEventListener("click",()=>this.togglePick()),this.dockEl.querySelector('[data-act="note"]')?.addEventListener("click",()=>this.openModal("note")),this.dockEl.querySelector('[data-act="copy-link"]')?.addEventListener("click",()=>this.copyDeepLink()),this.dockEl.querySelector('[data-act="snap"]')?.addEventListener("click",()=>this.downloadSnapshot()),this.dockEl.querySelector('[data-act="sound"]')?.addEventListener("click",()=>{this.ambience.toggle(),this.ambience.setMood(e.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.renderChrome()}),this.dockEl.querySelector('[data-act="audio-lab"]')?.addEventListener("click",()=>this.audioLab.toggle()),this.dockEl.querySelector('[data-act="variants-overview"]')?.addEventListener("click",()=>this.variantsModal.toggle()),this.dockEl.querySelector('[data-act="variant-duel"]')?.addEventListener("click",()=>this.variantDuel.toggle()),this.dockEl.querySelector('[data-act="hybrid-mixer"]')?.addEventListener("click",()=>this.hybridMixer.toggle()),this.dockEl.querySelector('[data-act="shift-arc"]')?.addEventListener("click",()=>this.shiftArcModal.toggle()),this.dockEl.querySelector('[data-act="dream-sequences"]')?.addEventListener("click",()=>{this.dreamSequences.toggleMenu(),this.renderChrome()}),this.dockEl.querySelector('[data-act="transitions"]')?.addEventListener("click",()=>{this.transitionLab.toggleMenu(),this.renderChrome()}),this.dockEl.querySelector('[data-act="guided-review"]')?.addEventListener("click",()=>{this.guidedTour.toggle(),this.renderChrome()}),this.dockEl.querySelector('[data-act="feedback-drawer"]')?.addEventListener("click",()=>this.feedbackDrawer.toggle()),this.feedbackDrawer?.isOpen()&&this.feedbackDrawer.refreshSnapshot(),this.dockEl.querySelector('[data-act="hide"]')?.addEventListener("click",()=>this.toggleHud(!0)),this.infoCardEl.innerHTML=`
      <div class="vs-info-top">
        <span class="vs-info-badges">
          <span class="vs-origin-badge is-${a.origin}">${a.origin}</span>
          ${a.blendTag?`<span class="vs-blend-badge">${a.blendTag}</span>`:""}
        </span>
        <span class="vs-info-keys" style="font-family:ui-monospace,monospace;font-size:9px;color:rgba(216,214,210,0.56);">[ / ] · P · V</span>
      </div>
      <h3 class="vs-info-name">${a.badge} · ${a.name}</h3>
      <p class="vs-info-summary">${a.summary}</p>
    `,this.renderControlsRail()}renderControlsRail(){const e=ve(this.stageId),t=[];if(e.supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){const p=He.filter(y=>y.category==="clean"),f=He.filter(y=>y.category==="psychedelic"),g=f.slice(0,5),v=f.slice(5),b=He.find(y=>y.id===this.filterId),x=y=>y.swatch?`<span class="vs-filter-swatch" style="background:linear-gradient(135deg,${y.swatch[0]},${y.swatch[1]});"></span>`:"";t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Psychedelic 1–5</span>
          ${g.map(y=>`<button class="vs-chip is-psych ${y.id===this.filterId?"is-active":""}" data-filter="${y.id}" type="button" title="${y.shortDesc}">${x(y)}${y.label}</button>`).join("")}
        </div>
        <div class="vs-control-row is-scroll-strip">
          <span class="vs-control-label">Trippy &amp; Sci-Fi Lab 6–${f.length}</span>
          ${v.map(y=>`<button class="vs-chip is-psych ${y.id===this.filterId?"is-active":""}" data-filter="${y.id}" type="button" title="${y.shortDesc}">${x(y)}${y.label}</button>`).join("")}
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Clean Ref</span>
          ${p.map(y=>`<button class="vs-chip ${y.id===this.filterId?"is-active":""}" data-filter="${y.id}" type="button" title="${y.shortDesc}">${y.label}</button>`).join("")}
          <span class="vs-control-sep"></span>
          <span class="vs-control-label">Intensity</span>
          <span class="vs-slider-wrap">
            <input id="vs-intensity-slider" type="range" min="0" max="100" step="1" value="${Math.round(this.filterIntensity*100)}" />
            <span class="vs-slider-val" id="vs-intensity-val">${Math.round(this.filterIntensity*100)}%</span>
          </span>
          <button class="vs-chip is-compare ${this.splitCompareOn?"is-active":""}" data-act="toggle-split" type="button" title="Compare Clean 3D or another filter (left) vs active filter (right) (X)">${this.splitCompareOn?"⇆ Split ON":"⇆ Split (X)"}</button>
          <button class="vs-chip is-psych ${this.quadMatrixOn?"is-active":""}" data-act="toggle-quad" type="button" title="Live 60 FPS 2×2 Quad Matrix comparing Clean 3D + 3 psychedelic filters simultaneously (Q)">${this.quadMatrixOn?"⊞ 4-Up ON":"⊞ 4-Up (Q)"}</button>
          <button class="vs-chip is-psych ${this.loupeOn?"is-active":""}" data-act="toggle-loupe" type="button" title="Move a circular Zeiss optical lens over Clean 3D to peer directly into the active psychedelic filter (O)">${this.loupeOn?"◉ Loupe ON":"◉ Loupe (O)"}</button>
          ${this.splitCompareOn?`<select class="vs-select-chip" id="vs-left-filter" aria-label="Left split-compare filter" title="Pick what appears on the left side of the split compare">
                  <option value="raw" ${this.splitLeftFilter==="raw"?"selected":""}>Left: Clean 3D</option>
                  ${He.map(y=>`<option value="${y.id}" ${this.splitLeftFilter===y.id?"selected":""}>Left: ${y.label}</option>`).join("")}
                </select>${this.splitLeftFilter!=="raw"?`<button class="vs-chip is-compare" data-act="swap-split" type="button" title="Swap left and right split filters">⇄ Swap</button>
                       <button class="vs-chip is-psych ${this.blendModeOn?"is-active":""}" data-act="toggle-blend" type="button" title="Fuse both filters full-frame instead of split-screen wipe">${this.blendModeOn?"⚗ Blend ON":"⚗ Blend"}</button>${this.blendModeOn?`<span class="vs-slider-wrap" title="Scrub full-frame Alchemy blend ratio between Left and Right filters">
                                <input id="vs-blend-slider" type="range" min="5" max="95" step="1" value="${Math.round(this.splitX*100)}" />
                                <span class="vs-slider-val" id="vs-blend-val">${Math.round(this.splitX*100)}%</span>
                              </span>`:""}`:""}`:""}
          <button class="vs-chip is-compare ${this.autoGlideOn?"is-active":""}" data-act="toggle-glide" type="button" title="Hands-free cinematic walk & look (C)">${this.autoGlideOn?"❚❚ Glide ON":"▶ Auto-Glide (C)"}</button>
          <button class="vs-chip is-psych ${this.filterTourOn?"is-active":""}" data-act="toggle-filter-tour" type="button" title="Auto-glide and cycle all 9 organic-psychedelic filters every 6s (T)">${this.filterTourOn?"❚❚ Filter Tour":"✦ Filter Tour (T)"}</button>
        </div>
        ${b?`<div class="vs-filter-caption">${b.shortDesc}</div>`:""}
      `);const w=this.walkEngine?.getLandmarks()??[];w.length>0&&t.push(`
          <div class="vs-control-row">
            <span class="vs-control-label">Jump To</span>
            ${w.map(y=>`<button class="vs-chip" data-landmark="${y.id}" type="button">${y.label}</button>`).join("")}
          </div>
          <div class="vs-control-row">
            <span class="vs-control-label">Dream FX</span>
            <select class="vs-select-chip" id="vs-atmos-fx" aria-label="3D Dream Atmosphere Phenomenon" title="Layer surreal 3D phenomena over any biome and filter">
              ${ja.map(y=>`<option value="${y.id}" ${this.atmosphereFx===y.id?"selected":""}>${y.label}</option>`).join("")}
            </select>
            <select class="vs-select-chip" id="vs-light-mood" aria-label="3D Atmospheric Lighting Mood" title="Smoothly crossfade any of the 14 3D dream biomes across 6 atmospheric lighting moods (I)">
              ${Lt.map(y=>`<option value="${y.id}" ${this.lightMood===y.id?"selected":""}>${y.label}</option>`).join("")}
            </select>
            <button class="vs-chip is-psych ${this.moodCycleOn?"is-active":""}" data-act="toggle-mood-cycle" type="button" title="Continuously crossfade atmospheric lighting moods every 6.5s across Dawn, Golden Hour, Blood Eclipse, UV Midnight & Cryo">${this.moodCycleOn?"☼ Mood Cycle ON":"☼ Mood Cycle"}</button>
            <select class="vs-select-chip" id="vs-prism-fold" aria-label="Optical Lens Kaleidoscope Fold" title="Bend peripheral dream geometry into a 3-fold prism, 6-fold mandala, or Escher double horizon (G)">
              ${wo.map(y=>`<option value="${y.id}" ${this.prismFold===y.id?"selected":""}>${y.label}</option>`).join("")}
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
            <button class="vs-chip is-compare ${this.robedFiguresVisible?"is-active":""}" data-act="toggle-robed-figures" type="button" title="Toggle ambient faceless robed silhouettes inside every 3D dream scene">${this.robedFiguresVisible?"👤 Figures ON":"👤 Figures OFF"}</button>
            <button class="vs-chip is-compare ${this.dreamGameplay.getMode()!=="off"?"is-active":""}" data-act="cycle-dream-gameplay" type="button" title="Playable Dream-Walk Gameplay Prototypes: cycle Off / Memory Attunement / Three-Sun Chaotic Era / Silent Vigil Encounter">${this.dreamGameplay.getMode()==="off"?"🎮 Play Dream":this.dreamGameplay.getMode()==="attunement"?"🎮 Attunement ON":this.dreamGameplay.getMode()==="chaotic_era"?"🎮 Chaotic Era ON":"🕯️ Vigil ON"}</button>
            <button class="vs-chip is-psych ${this.chromaDriftOn?"is-active":""}" data-act="toggle-chroma-drift" type="button" title="Continuous luminance-preserving harmonic hue drift across the dreamworld (U)">${this.chromaDriftOn?"🌈 Drift ON":"🌈 Chroma Drift (U)"}</button>
            <button class="vs-chip is-psych ${this.dreamWarpOn?"is-active":""}" data-act="toggle-warp" type="button" title="Hypnotic Vertigo FOV breathing, liquid roll & organic horizon sway (B)">${this.dreamWarpOn?"🌀 Warp ON":"🌀 Dream Warp (B)"}</button>
            <button class="vs-chip is-psych" data-act="remix-trip" type="button" title="Generate a fresh harmonic combination of biome, blended filters, and 3D phenomenon (R)">🎲 Remix (R)</button>
            <button class="vs-chip is-compare" data-act="save-recipe" type="button" title="Save this exact biome, filter, lighting mood & FX recipe into your Showcase board (Y)">💾 Save (Y)</button>
            ${this.stageId==="dream_hub"||this.stageId==="dream_walk_threshold"?`<button class="vs-chip is-danger ${this.mirrorPruned?"is-active":""}" data-act="toggle-prune" type="button" title="Dissolve the Mirror shrine and step permanent Warmth H% down by -18% (K)">${this.mirrorPruned?"↺ Restore (90%)":"✂ Prune (-18% H)"}</button>`:""}
          </div>
        `)}if(e.supportsOverseerPhase&&t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Briefing Phase</span>
          ${ka.map(p=>`<button class="vs-chip ${p.id===this.overseerPhase?"is-active":""}" data-phase="${p.id}" type="button">${p.label}</button>`).join("")}
          ${this.variant!=="0"?'<button class="vs-chip" data-act="replay-bloom" type="button">↻ Replay Point → Black Hole</button>':""}
          <button class="vs-chip is-compare ${this.autoTourPhases?"is-active":""}" data-act="toggle-phase-tour" type="button">${this.autoTourPhases?"❚❚ Tour ON":"▶ Auto-Tour Phases"}</button>
        </div>
      `),e.supportsPosture){const p=Ap[this.personaId];t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Portrait</span>
          <button class="vs-chip ${this.personaId==="phantom_spouse"?"is-active":""}" data-persona="phantom_spouse" type="button">Spouse · Kitchen</button>
          <button class="vs-chip ${this.personaId==="phantom_upload_witness"?"is-active":""}" data-persona="phantom_upload_witness" type="button">Intake · Clinic</button>
          <button class="vs-chip ${this.personaId==="phantom_younger_self"?"is-active":""}" data-persona="phantom_younger_self" type="button">Younger Self · Mirror</button>
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Posture Glaze</span>
          ${p.map(f=>`<button class="vs-chip ${f===this.postureKey?"is-active":""}" data-posture="${f}" type="button">${f}</button>`).join("")}
        </div>
      `)}if(this.stageId==="sky_optics"){const p=!!this.skyGameplay?.isActive();t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Sky Gameplay</span>
          <button class="vs-chip is-compare ${p?"is-active":""}" data-act="toggle-sky-hunt" type="button" title="Playable Deep-Sky Anomaly Hunt: pan Zeiss reticle, tune spectral band [1]/[2]/[3], hold Click or [Space] to lock 3 anomalies">${p?"🔭 Sky Hunt ON":"🔭 Play Sky Hunt"}</button>
        </div>
      `)}if(this.stageId==="hibernation_instruments"){const p=!!this.cryoDrift?.isActive();t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Cryo Coda</span>
          <button class="vs-chip is-compare ${p?"is-active":""}" data-act="toggle-cryo-drift" type="button" title="Audition the 5-Year Cryo Hibernation &amp; Permanent Pruning Shift Cycle live (hold Space or click Engage)">${p?"❄ 5-Year Cryo ON":"❄ Audition 5-Year Sleep"}</button>
        </div>
      `)}if(this.stageId==="overseer_wakeup"||this.stageId==="sibling_comms"||this.stageId==="dialogue_dream"){const p=this.dialogueLab?.getDensity()??"standard";t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Type Density</span>
          <button class="vs-chip ${p==="compact"?"is-active":""}" data-dlg-density="compact" type="button">Compact</button>
          <button class="vs-chip ${p==="standard"?"is-active":""}" data-dlg-density="standard" type="button">Standard</button>
          <button class="vs-chip ${p==="editorial"?"is-active":""}" data-dlg-density="editorial" type="button">Editorial</button>
          <button class="vs-chip" data-act="reset-dialogue" type="button" title="Reset auditioned dialogue choices & restore warmth">↻ Reset Exchange</button>
        </div>
      `)}const o=[];if(e.supportsWarmth&&o.push(`
        <span class="vs-control-label">Warmth H%</span>
        <span class="vs-slider-wrap">
          <input id="vs-warmth-slider" type="range" min="18" max="100" step="1" value="${this.humanityPct}" />
          <span class="vs-slider-val" id="vs-warmth-val">${this.humanityPct}%</span>
        </span>
      `),this.stageId==="title"&&(this.variant==="a"||this.variant==="b"||this.variant==="c"||this.variant==="e")||this.stageId==="overseer_wakeup"&&this.variant!=="0"||this.stageId==="sibling_comms"&&(this.variant==="a"||this.variant==="b"||this.variant==="d"||this.variant==="e")||this.stageId==="hibernation_instruments"&&this.variant==="c"){const p=this.stageId==="title"&&this.variant==="e"&&this.cosmicSpectral==="default"?"ultraviolet_x":this.cosmicSpectral;o.push(`
        <button class="vs-chip is-psych" data-act="relativistic-flare" type="button" title="Launch an infalling plasma knot spiraling into the event horizon & photon ring (F)">✦ Relativistic Flare (F)</button>
        <select class="vs-select-chip" id="vs-cosmic-spectral" aria-label="Black Hole Spectral Band" title="Shift the Black Hole accretion & corona across scientific and trippy spectral bands">
          <option value="default" ${p==="default"?"selected":""}>Band: Default</option>
          <option value="infrared" ${p==="infrared"?"selected":""}>Band: JWST Infrared</option>
          <option value="cherenkov" ${p==="cherenkov"?"selected":""}>Band: Cherenkov Violet</option>
          <option value="solarized" ${p==="solarized"?"selected":""}>Band: Solarized Corona</option>
          <option value="biolum_abyss" ${p==="biolum_abyss"?"selected":""}>Band: Bioluminescent Abyss</option>
          <option value="ultraviolet_x" ${p==="ultraviolet_x"?"selected":""}>Band: Chandra X-Ray Jets</option>
          <option value="opal_prism" ${p==="opal_prism"?"selected":""}>Band: Opaline Prism</option>
          <option value="crimson_horizon" ${p==="crimson_horizon"?"selected":""}>Band: Blood Event Horizon</option>
        </select>
        <select class="vs-select-chip" id="vs-cosmic-time" aria-label="Cosmic Time Dilation" title="Dilate or freeze the Black Hole accretion & flare while still orbiting freely in 3D (Z toggles Freeze)">
          <option value="1" ${Math.abs(this.timeScale-1)<.05?"selected":""}>Time: 1.0×</option>
          <option value="0.25" ${Math.abs(this.timeScale-.25)<.05?"selected":""}>Time: 0.25× Slow</option>
          <option value="2.2" ${Math.abs(this.timeScale-2.2)<.05?"selected":""}>Time: 2.2× Hyper</option>
          <option value="0" ${this.timeScale===0?"selected":""}>Time: ⏸ Frozen</option>
        </select>
      `)}if(e.supportsVoicePulse&&o.push(`
        <button class="vs-chip ${this.voicePulse?"is-active":""}" data-act="toggle-voice" type="button">${this.voicePulse?"● Voice Pulse ON":"○ Voice Pulse OFF"}</button>
      `),o.length>0&&t.push(`<div class="vs-control-row">${o.join("")}</div>`),t.length===0){this.controlsRailEl.classList.add("is-hidden"),this.controlsRailEl.innerHTML="";return}const n=this.hudHidden||!!this.dreamSequences?.isPlaying()||this.quadMatrixOn||!!this.shiftArcModal?.isOpen()||!!this.variantDuel?.isOpen()||!!this.guidedTour?.isOpen()&&!this.guidedControlsOpen;this.controlsRailEl.classList.toggle("is-hidden",n),this.controlsRailEl.innerHTML=t.join(""),this.controlsRailEl.querySelectorAll("[data-filter]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.filter;this.filterId=f;const g=this.storeData[this.stageId]??={notes:{}};g.preferredFilter=f,g.preferredIntensity=this.filterIntensity,Bs(this.storeData),this.walkEngine?.setFilter(f),this.quadMatrixOn&&(this.walkEngine?.setQuadMatrix(!0,this.resolveQuadFilters()),this.updateQuadOverlayUi(!0)),this.ambience.setFilter(f),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()})}),this.controlsRailEl.querySelector("#vs-left-filter")?.addEventListener("change",p=>{const f=p.target.value;this.splitLeftFilter=f,f==="raw"&&(this.blendModeOn=!1),this.walkEngine?.setSplitLeftFilter(f),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0,this.splitCompareOn&&this.blendModeOn&&f!=="raw"),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="swap-split"]')?.addEventListener("click",()=>{if(this.splitLeftFilter==="raw")return;const p=this.filterId;this.filterId=this.splitLeftFilter,this.splitLeftFilter=p,this.walkEngine?.setFilter(this.filterId),this.walkEngine?.setSplitLeftFilter(this.splitLeftFilter),this.ambience.setFilter(this.filterId),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-blend"]')?.addEventListener("click",()=>{this.splitLeftFilter!=="raw"&&(this.blendModeOn=!this.blendModeOn,this.walkEngine?.setSplitCompare(this.splitX,this.blendModeOn),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail())});const l=this.controlsRailEl.querySelector("#vs-blend-slider"),d=this.controlsRailEl.querySelector("#vs-blend-val");l?.addEventListener("input",()=>{const p=Number(l.value);this.splitX=p/100,d&&(d.textContent=`${p}%`),this.walkEngine?.setSplitCompare(this.splitX,!0),this.syncBrowserUrl()}),this.controlsRailEl.querySelector('[data-act="remix-trip"]')?.addEventListener("click",()=>{this.remixTrippyScene()}),this.controlsRailEl.querySelector('[data-act="save-recipe"]')?.addEventListener("click",()=>{this.saveCurrentCustomRecipe()}),this.controlsRailEl.querySelector("#vs-atmos-fx")?.addEventListener("change",p=>{const f=p.target.value;this.atmosphereFx=f,this.walkEngine?.setAtmosphereFx(f),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-light-mood")?.addEventListener("change",p=>{const f=p.target.value;this.lightMood=f,this.moodCycleOn=!1,this.walkEngine?.setMoodCycle(!1),this.walkEngine?.setLightMood(f),this.renderControlsRail(),this.syncBrowserUrl()}),this.controlsRailEl.querySelector('[data-act="toggle-mood-cycle"]')?.addEventListener("click",()=>{this.moodCycleOn=!this.moodCycleOn,this.walkEngine?.setMoodCycle(this.moodCycleOn),this.renderControlsRail(),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-prism-fold")?.addEventListener("change",p=>{const f=Number(p.target.value);this.prismFold=f,this.walkEngine?.setPrismFold(f),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-cam-rig")?.addEventListener("change",p=>{const f=p.target.value;this.camRigMode=f,this.walkEngine?.setCameraRigMode(f),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-time-scale")?.addEventListener("change",p=>{const f=Number(p.target.value);this.timeScale=Number.isFinite(f)?f:1,this.walkEngine?.setTimeScale(this.timeScale),this.syncBrowserUrl()});const c=this.controlsRailEl.querySelector("#vs-intensity-slider"),h=this.controlsRailEl.querySelector("#vs-intensity-val");c?.addEventListener("input",()=>{const p=Number(c.value);this.filterIntensity=p/100,h&&(h.textContent=`${p}%`),this.walkEngine?.setIntensity(this.filterIntensity);const f=this.storeData[this.stageId]??={notes:{}};f.preferredIntensity=this.filterIntensity,Bs(this.storeData)}),this.controlsRailEl.querySelector('[data-act="toggle-split"]')?.addEventListener("click",()=>{this.toggleSplitCompare()}),this.controlsRailEl.querySelector('[data-act="toggle-quad"]')?.addEventListener("click",()=>{this.toggleQuadMatrix()}),this.controlsRailEl.querySelector('[data-act="toggle-loupe"]')?.addEventListener("click",()=>{this.loupeOn=!this.loupeOn,this.loupeOn&&(this.splitCompareOn=!1,this.quadMatrixOn=!1,this.walkEngine?.setQuadMatrix(!1)),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0,!1),this.walkEngine?.setLoupeMode(this.loupeOn),this.updateSplitHandleUi(!0),this.updateQuadOverlayUi(!0),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-glide"]')?.addEventListener("click",()=>{this.toggleAutoGlide()}),this.controlsRailEl.querySelector('[data-act="toggle-filter-tour"]')?.addEventListener("click",()=>{this.setFilterTour(!this.filterTourOn)}),this.controlsRailEl.querySelector('[data-act="memory-pulse"]')?.addEventListener("click",()=>{this.triggerMemoryPulse(!1)}),this.controlsRailEl.querySelector('[data-act="toggle-robed-figures"]')?.addEventListener("click",()=>{this.robedFiguresVisible=!this.robedFiguresVisible,this.walkEngine?.setRobedFiguresVisible(this.robedFiguresVisible),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="cycle-dream-gameplay"]')?.addEventListener("click",()=>{const p=["off","attunement","chaotic_era","robed_encounter"],f=p[(p.indexOf(this.dreamGameplay.getMode())+1)%p.length];this.dreamGameplay.setMode(f),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-warp"]')?.addEventListener("click",()=>{this.dreamWarpOn=!this.dreamWarpOn,this.walkEngine?.setDreamWarp(this.dreamWarpOn),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-chroma-drift"]')?.addEventListener("click",()=>{this.chromaDriftOn=!this.chromaDriftOn,this.walkEngine?.setChromaDrift(this.chromaDriftOn),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-landmark]").forEach(p=>{p.addEventListener("click",()=>{this.walkEngine?.teleportTo(p.dataset.landmark)})}),this.controlsRailEl.querySelector('[data-act="toggle-prune"]')?.addEventListener("click",()=>{this.runPruneRitual()}),this.controlsRailEl.querySelectorAll("[data-phase]").forEach(p=>{p.addEventListener("click",()=>{this.overseerPhase=p.dataset.phase,this.overseerPhase==="aperture_open"&&this.ambience.playOpticalAperture(),this.activateCurrentStage(!1)})}),this.controlsRailEl.querySelector('[data-act="replay-bloom"]')?.addEventListener("click",()=>{this.overseerPhase="point_bloom",this.cosmic?.replayColdStartBloom(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-phase-tour"]')?.addEventListener("click",()=>{this.setPhaseTour(!this.autoTourPhases)}),this.controlsRailEl.querySelectorAll("[data-persona]").forEach(p=>{p.addEventListener("click",()=>{this.personaId=p.dataset.persona,this.postureKey="base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.renderStageOverlay(),this.renderControlsRail()})}),this.controlsRailEl.querySelectorAll("[data-posture]").forEach(p=>{p.addEventListener("click",()=>{this.postureKey=p.dataset.posture??"base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderControlsRail()})});const m=this.controlsRailEl.querySelector("#vs-warmth-slider"),u=this.controlsRailEl.querySelector("#vs-warmth-val");m?.addEventListener("input",()=>{this.cancelWarmthAnim(),this.humanityPct=Number(m.value),u&&(u.textContent=`${this.humanityPct}%`),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.skyGameplay?.setWarmth(this.humanityPct),this.audioLab?.setWarmthPct(this.humanityPct),this.ambience.setMood(e.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.renderStageOverlay()}),this.controlsRailEl.querySelector('[data-act="toggle-sky-hunt"]')?.addEventListener("click",()=>{this.skyGameplay?.toggle(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-cryo-drift"]')?.addEventListener("click",()=>{this.cryoDrift?.setWarmthPct(this.humanityPct),this.cryoDrift?.toggle(),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-dlg-density]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.dlgDensity;this.dialogueLab?.setDensity(f),this.renderControlsRail()})}),this.controlsRailEl.querySelector('[data-act="reset-dialogue"]')?.addEventListener("click",()=>{this.dialogueLab?.resetExchange()}),this.controlsRailEl.querySelector('[data-act="relativistic-flare"]')?.addEventListener("click",()=>{this.triggerRelativisticFlare()}),this.controlsRailEl.querySelector("#vs-cosmic-spectral")?.addEventListener("change",p=>{const f=p.target.value;this.cosmicSpectral=f,this.cosmic?.setSpectralMode(f)}),this.controlsRailEl.querySelector("#vs-cosmic-time")?.addEventListener("change",p=>{const f=Number(p.target.value);this.timeScale=Number.isFinite(f)?f:1,this.cosmic?.setTimeScale(this.timeScale),this.walkEngine?.setTimeScale(this.timeScale)}),this.controlsRailEl.querySelector('[data-act="toggle-voice"]')?.addEventListener("click",()=>{this.voicePulse=!this.voicePulse,this.cosmic?.setVoicePulseEnabled(this.voicePulse),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.renderStageOverlay(),this.renderControlsRail()})}togglePick(){const e=this.storeData[this.stageId]??={notes:{}};e.pick===this.variant?delete e.pick:(e.pick=this.variant,ve(this.stageId).supportsEerieFilter&&(e.preferredFilter=this.filterId,e.preferredIntensity=this.filterIntensity)),Bs(this.storeData),this.renderChrome()}stepStage(e){const t=dt.findIndex(i=>i.id===this.stageId),a=dt[(t+e+dt.length)%dt.length];this.setStage(a.id)}stepVariant(e){const t=ve(this.stageId),a=t.variants.findIndex(o=>o.key===this.variant),i=t.variants[(a+e+t.variants.length)%t.variants.length];this.setVariant(i.key)}toggleHud(e){this.hudHidden=e,this.renderChrome();const a=ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.walkHintEl.classList.toggle("is-hidden",!a||this.hudHidden),this.touchWalkBtn.classList.toggle("is-hidden",!a||this.hudHidden)}syncBrowserUrl(){try{const e=ve(this.stageId),t=dc({stageId:this.stageId,variant:this.variant,supportsWalk:e.supportsWalk,supportsOverseerPhase:e.supportsOverseerPhase,supportsWarmth:e.supportsWarmth,filterId:this.filterId,leftFilterId:this.splitLeftFilter,intensity:this.filterIntensity,splitCompareOn:this.splitCompareOn,splitX:this.splitX,blendModeOn:this.blendModeOn,quadMatrixOn:this.quadMatrixOn,quadSetIdx:this.quadSetIdx,loupeOn:this.loupeOn,timeScale:this.timeScale,atmosphereFx:this.atmosphereFx,lightMood:this.lightMood,moodCycleOn:this.moodCycleOn,prismFold:this.prismFold,camRigMode:this.camRigMode,chromaDriftOn:this.chromaDriftOn,hueShiftDeg:this.hueShiftDeg,dreamWarpOn:this.dreamWarpOn,robedFiguresVisible:this.robedFiguresVisible,humanityPct:this.humanityPct,overseerPhase:this.overseerPhase});window.history.replaceState(null,"",`${window.location.pathname}${t}`)}catch{}}copyDeepLink(){this.syncBrowserUrl();const e=window.location.href;navigator.clipboard?.writeText(e).catch(()=>{}),this.linkCopiedText="✓ URL",this.linkCopiedTimer!==null&&window.clearTimeout(this.linkCopiedTimer),this.linkCopiedTimer=window.setTimeout(()=>{this.linkCopiedText="",this.renderChrome()},1800),this.renderChrome()}showEchoToast(e){const t=a=>a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");this.echoToastEl.innerHTML=`
      <div class="vs-echo-tag">${t(e.tag)}</div>
      <div class="vs-echo-title">${t(e.title)}</div>
      <div class="vs-echo-whisper">“${t(e.whisper)}”</div>
    `,this.echoToastEl.classList.add("is-visible"),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.echoTimer=window.setTimeout(()=>{this.echoToastEl.classList.remove("is-visible")},4600)}openModal(e){this.modalKind=e,this.copyStatusText="",this.modalBackdropEl.classList.remove("is-hidden"),this.renderModal()}closeModal(){this.modalKind="",this.modalBackdropEl.classList.add("is-hidden"),this.modalBackdropEl.innerHTML="",this.renderChrome()}renderModal(){if(this.modalKind==="note"){const n=ve(this.stageId),l=n.variants.find(m=>m.key===this.variant)??n.variants[0],d=this.storeData[this.stageId]??={notes:{}},c=d.notes[this.variant]??"";this.modalBackdropEl.innerHTML=`
        <section class="vs-modal is-note">
          <div class="vs-modal-head">
            <h2>Direction Note · ${n.title}</h2>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE (ESC)</button>
          </div>
          <div class="vs-modal-body">
            <div style="font-family:ui-monospace,monospace;font-size:11px;color:#f4b770;">
              VARIANT ${l.badge} · ${l.name}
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
      `;const h=this.modalBackdropEl.querySelector("#vs-note-input");h&&(h.value=c,h.focus(),h.addEventListener("input",()=>{d.notes[this.variant]=h.value,Bs(this.storeData)})),this.modalBackdropEl.querySelectorAll('[data-m="close"]').forEach(m=>m.addEventListener("click",()=>this.closeModal())),this.modalBackdropEl.querySelector('[data-m="board"]')?.addEventListener("click",()=>this.openModal("board"));return}const e=new Map;for(const n of dt){const l=e.get(n.groupLabel)??[];l.push(n),e.set(n.groupLabel,l)}const t=dt.filter(n=>!!this.storeData[n.id]?.pick).length,a=[...e.entries()].map(([n,l])=>`
        <div>
          <div class="vs-board-group-title">${n}</div>
          <div class="vs-board-grid">
            ${l.map(d=>{const c=this.storeData[d.id],h=c?.pick?d.variants.find(u=>u.key===c.pick):null,m=c?.notes&&Object.values(c.notes).some(u=>!!u?.trim());return`
                  <button class="vs-board-item ${d.id===this.stageId?"is-current":""}" data-jump="${d.id}" type="button">
                    <div class="vs-board-item-top">
                      <span>${String(d.index).padStart(2,"0")} · ${d.variants.length} VARIANTS</span>
                      <span>${m?"✎ NOTE":""}</span>
                    </div>
                    <div class="vs-board-item-title">${d.title}</div>
                    <div class="vs-board-item-pick">${h?`★ ${h.badge} · ${h.name}`:"— Not picked yet"}</div>
                  </button>
                `}).join("")}
          </div>
        </div>
      `).join(""),i=`
      <div>
        <div class="vs-board-group-title">★ CLAUDE OPUS CURATED TRAILER PICKS (1-CLICK JUMP)</div>
        <div class="vs-board-grid">
          ${br.map(n=>`
            <button class="vs-board-item is-opus" data-opus="${n.rank}" type="button">
              <div class="vs-board-item-top">
                <span>${n.chapterTag}</span>
                <span>${n.filter?n.filter.replace(/_/g," "):`VARIANT ${n.variant.toUpperCase()}`}</span>
              </div>
              <div class="vs-board-item-title">${n.title}</div>
              <div class="vs-board-item-quote">“${n.quote}”</div>
            </button>
          `).join("")}
        </div>
      </div>
    `,o=this.customRecipes.length>0?`
      <div>
        <div class="vs-board-group-title">💾 YOUR SAVED DIRECTOR RECIPES (${this.customRecipes.length} · STORED LOCALLY)</div>
        <div class="vs-board-grid">
          ${this.customRecipes.map(n=>`
            <div class="vs-custom-card-wrap">
              <button class="vs-board-item is-opus" data-custom-recipe="${n.id}" type="button" style="width:100%;">
                <div class="vs-board-item-top">
                  <span>${n.tag}</span>
                  <span>${n.leftFilter?"ALCHEMY BLEND":n.filter.replace(/_/g," ")}</span>
                </div>
                <div class="vs-board-item-title">${n.title}</div>
                <div class="vs-board-item-quote">${n.note}</div>
              </button>
              <button class="vs-custom-del" data-del-recipe="${n.id}" type="button" title="Delete saved recipe">×</button>
            </div>
          `).join("")}
        </div>
      </div>
    `:"",r=`
      <div>
        <div class="vs-board-group-title">✦ TRIPPY LAB · ${yi.length} CURATED ALCHEMY RECIPES (${He.length} FILTERS · 32 BIOMES · 14 LENSES)</div>
        <div class="vs-board-grid">
          ${yi.map(n=>`
            <button class="vs-board-item is-opus" data-trippy="${n.rank}" type="button">
              <div class="vs-board-item-top">
                <span>${n.tag}</span>
                <span>${n.leftFilter?"ALCHEMY BLEND":n.filter.replace(/_/g," ")}</span>
              </div>
              <div class="vs-board-item-title">${n.title}</div>
              <div class="vs-board-item-quote">${n.note}</div>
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
        <div class="vs-modal-body">${o}${r}${i}${a}</div>
        <div class="vs-modal-foot">
          <span>${t} / ${dt.length} stages picked · ${this.customRecipes.length} custom recipes · Live game runtime untouched</span>
          <a class="vs-dock-btn" href="?" style="text-decoration:none;">EXIT TO LIVE GAME ↗</a>
        </div>
      </section>
    `,this.modalBackdropEl.querySelectorAll("[data-custom-recipe]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.customRecipe,d=this.customRecipes.find(c=>c.id===l);d&&(this.closeModal(),this.applyTrippyRecipe(d))})}),this.modalBackdropEl.querySelectorAll("[data-del-recipe]").forEach(n=>{n.addEventListener("click",l=>{l.stopPropagation();const d=n.dataset.delRecipe;this.customRecipes=this.customRecipes.filter(c=>c.id!==d),yr(this.customRecipes),this.renderModal()})}),this.modalBackdropEl.querySelectorAll("[data-trippy]").forEach(n=>{n.addEventListener("click",()=>{const l=Number(n.dataset.trippy),d=yi.find(c=>c.rank===l);d&&(this.closeModal(),this.applyTrippyRecipe(d))})}),this.modalBackdropEl.querySelectorAll("[data-opus]").forEach(n=>{n.addEventListener("click",()=>{const l=Number(n.dataset.opus),d=br.find(c=>c.rank===l);d&&(this.closeModal(),this.applyOpusPreset(d))})}),this.modalBackdropEl.querySelectorAll("[data-jump]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.jump;this.closeModal(),this.setStage(l)})}),this.modalBackdropEl.querySelector('[data-m="close"]')?.addEventListener("click",()=>this.closeModal()),this.modalBackdropEl.querySelector('[data-m="export"]')?.addEventListener("click",()=>this.downloadMarkdown()),this.modalBackdropEl.querySelector('[data-m="copy"]')?.addEventListener("click",()=>{const n=xr(this.storeData,this.customRecipes);navigator.clipboard?.writeText(n).then(()=>{this.copyStatusText="✓ COPIED",this.renderModal()})})}applyTrippyRecipe(e){this.stageId=e.stageId,this.variant=e.variant,this.filterId=e.filter,this.filterIntensity=e.intensity,this.humanityPct=e.warmthPct,this.atmosphereFx=e.atmosphereFx??"none",this.lightMood=e.lightMood??"default",this.prismFold=e.prismFold??0,this.camRigMode=e.camRigMode??"eye",this.chromaDriftOn=!!e.chromaDrift,this.hueShiftDeg=0,this.dreamWarpOn=!!e.dreamWarp,this.cosmicSpectral=e.cosmicSpectral??"default",e.leftFilter?(this.splitCompareOn=!0,this.splitLeftFilter=e.leftFilter,this.splitX=e.blendMix??.5,this.blendModeOn=!0):(this.splitCompareOn=!1,this.blendModeOn=!1),this.activateCurrentStage(!1),e.cosmicSpectral&&this.cosmic?.setSpectralMode(e.cosmicSpectral),this.showEchoToast({tag:`TRIPPY LAB · ${e.tag}`,title:e.title,whisper:e.note})}applyOpusPreset(e){this.stageId=e.stageId,this.variant=e.variant,this.splitCompareOn=!1,this.blendModeOn=!1,this.atmosphereFx="none",this.lightMood="default",this.prismFold=0,this.camRigMode="eye",this.chromaDriftOn=!1,this.hueShiftDeg=0,this.dreamWarpOn=!1,this.cosmicSpectral="default",typeof e.warmthPct=="number"&&(this.humanityPct=e.warmthPct),e.filter&&(this.filterId=e.filter),typeof e.intensity=="number"&&(this.filterIntensity=e.intensity),e.stageId==="dialogue_dream"&&(this.personaId="phantom_spouse",this.postureKey="base"),this.activateCurrentStage(!1),e.landmark&&this.walkEngine?.teleportTo(e.landmark)}downloadMarkdown(){const e=xr(this.storeData,this.customRecipes),t=new Blob([e],{type:"text/markdown;charset=utf-8"}),a=URL.createObjectURL(t),i=document.createElement("a");i.href=a,i.download="instance-1419-visual-direction.md",i.click(),window.setTimeout(()=>URL.revokeObjectURL(a),3e3)}toggleSplitCompare(){ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.splitCompareOn=!this.splitCompareOn,this.splitCompareOn&&(this.quadMatrixOn=!1,this.loupeOn=!1,this.walkEngine?.setQuadMatrix(!1),this.walkEngine?.setLoupeMode(!1)),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0),this.updateSplitHandleUi(!0),this.updateQuadOverlayUi(!0),this.renderControlsRail())}toggleQuadMatrix(){ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.quadMatrixOn=!this.quadMatrixOn,this.quadMatrixOn&&(this.splitCompareOn=!1,this.loupeOn=!1,this.walkEngine?.setSplitCompare(0,!1),this.walkEngine?.setLoupeMode(!1)),this.walkEngine?.setQuadMatrix(this.quadMatrixOn,this.resolveQuadFilters()),this.updateSplitHandleUi(!0),this.updateQuadOverlayUi(!0),this.renderChrome(),this.syncBrowserUrl())}setPhaseTour(e){this.autoTourPhases=e,this.phaseTourTimer!==null&&(window.clearInterval(this.phaseTourTimer),this.phaseTourTimer=null),e&&(this.phaseTourTimer=window.setInterval(()=>{if(this.stageId!=="overseer_wakeup"){this.setPhaseTour(!1);return}const t=ka.findIndex(i=>i.id===this.overseerPhase),a=ka[(t+1)%ka.length];this.overseerPhase=a.id,this.activateCurrentStage(!1),a.id==="point_bloom"&&this.cosmic?.replayColdStartBloom()},4500)),this.renderControlsRail()}toggleAutoGlide(){ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.autoGlideOn=!this.autoGlideOn,this.walkEngine?.setAutoGlide(this.autoGlideOn),this.renderControlsRail())}setFilterTour(e){const a=ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");if(!(e&&!a)){if(this.filterTourOn=e,this.filterTourTimer!==null&&(window.clearInterval(this.filterTourTimer),this.filterTourTimer=null),e){this.autoGlideOn||(this.autoGlideOn=!0,this.walkEngine?.setAutoGlide(!0));const i=He.filter(o=>o.category==="psychedelic");this.filterTourTimer=window.setInterval(()=>{if(!ve(this.stageId).supportsWalk||this.stageId==="dream_hub"&&this.variant==="0"){this.setFilterTour(!1);return}const r=i.findIndex(l=>l.id===this.filterId),n=i[(r+1)%i.length];this.filterId=n.id,this.walkEngine?.setFilter(n.id),this.syncBrowserUrl(),this.showEchoToast({tag:"5-FILTER TOUR",title:n.label,whisper:n.shortDesc}),this.renderControlsRail()},6e3)}this.renderControlsRail()}}selectFilterByHotkey(e){if(!(ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")))return!1;const o={0:"filmic_clean",1:"oneiric_mikoshi",2:"impasto_reverie",3:"opaline_mirage",4:"lucid_palimpsest",5:"velvet_phosphene",6:"shimmer_refraction",7:"kintsugi_cyanotype",8:"abyssal_stargate",9:"melting_solarium","-":"bioluminescent_sumie","=":"stained_glass_caustics"}[e];if(!o)return!1;this.filterId=o;const r=this.storeData[this.stageId]??={notes:{}};return r.preferredFilter=o,r.preferredIntensity=this.filterIntensity,Bs(this.storeData),this.walkEngine?.setFilter(o),this.ambience.setFilter(o),this.renderControlsRail(),this.syncBrowserUrl(),!0}cancelWarmthAnim(){this.warmthAnimRaf!==null&&(cancelAnimationFrame(this.warmthAnimRaf),this.warmthAnimRaf=null)}animateWarmthTo(e,t){this.cancelWarmthAnim();const a=this.humanityPct,i=Math.max(18,Math.min(100,Math.round(e))),o=performance.now(),r=ve(this.stageId),n=l=>{const d=Math.min(1,(l-o)/Math.max(1,t)),c=1-Math.pow(1-d,3),h=Math.round(a+(i-a)*c);this.humanityPct=h,this.walkEngine?.setWarmth(h),this.dreamCanvas?.setState(h,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(h),this.skyGameplay?.setWarmth(h),this.audioLab?.setWarmthPct(h),this.ambience.setMood(r.supportsWalk||this.stageId==="dialogue_dream",h);const m=this.controlsRailEl.querySelector("#vs-warmth-slider"),u=this.controlsRailEl.querySelector("#vs-warmth-val");m&&(m.value=String(h)),u&&(u.textContent=`${h}%`),d<1?this.warmthAnimRaf=requestAnimationFrame(n):(this.warmthAnimRaf=null,this.syncBrowserUrl())};this.warmthAnimRaf=requestAnimationFrame(n)}triggerMemoryPulse(e=!1){!(ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0"))||!this.walkEngine||(this.walkEngine.triggerMemoryPulse(void 0,e),this.ambience.playMemoryPulse(e?28:this.humanityPct))}triggerRelativisticFlare(){!this.cosmic||this.mountCosmic.classList.contains("is-hidden")||(this.cosmic.triggerRelativisticFlare(),this.ambience.playRelativisticFlare())}saveCurrentCustomRecipe(e){const t=ve(this.stageId),a=t.variants.find(c=>c.key===this.variant)??t.variants[0],i=He.find(c=>c.id===this.filterId),o=this.splitCompareOn&&this.blendModeOn&&this.splitLeftFilter!=="raw"?He.find(c=>c.id===this.splitLeftFilter):void 0,r=this.lightMood!=="default"?` · ${Lt.find(c=>c.id===this.lightMood)?.label.replace("Light: ","")}`:"",n=this.atmosphereFx!=="none"?` · ${ja.find(c=>c.id===this.atmosphereFx)?.label.replace("Atmos: ","")}`:"",l=e?.trim()||`${a.name.replace(/^0×A · /,"").replace(/ \(3D\)$/,"")} × ${i?.label.replace(/^\d+ · /,"")??this.filterId}`,d={id:`custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,createdAt:new Date().toISOString(),rank:100+this.customRecipes.length+1,tag:`SAVED #${this.customRecipes.length+1} · ${this.stageId.replace(/_/g," ").toUpperCase()}`,title:l,stageId:this.stageId,variant:this.variant,filter:this.filterId,leftFilter:o?o.id:void 0,blendMix:o?this.splitX:void 0,intensity:this.filterIntensity,warmthPct:this.humanityPct,atmosphereFx:this.atmosphereFx,lightMood:this.lightMood,prismFold:this.prismFold,camRigMode:this.camRigMode,chromaDrift:this.chromaDriftOn,dreamWarp:this.dreamWarpOn,cosmicSpectral:this.cosmicSpectral,note:`${t.title} (${a.badge})${r}${n} · ${this.humanityPct}% Warmth`};return this.customRecipes=[d,...this.customRecipes].slice(0,24),yr(this.customRecipes),this.showEchoToast({tag:"RECIPE SAVED (★ SHOWCASE)",title:d.title,whisper:`${d.note} — press V to open your saved gallery.`}),d}remixTrippyScene(){const e=ve(this.stageId);if(!(e.supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")))return;const a=He.filter(b=>b.category==="psychedelic"),i=a[Math.floor(Math.random()*a.length)],o=a.filter(b=>b.id!==i.id),r=o[Math.floor(Math.random()*o.length)],n=Math.random()<.65,l=ja.map(b=>b.id),d=l[Math.floor(Math.random()*l.length)],c=Lt.map(b=>b.id),h=Math.random()<.5?c[Math.floor(Math.random()*c.length)]:"default",m=Math.random()<.45,u=Math.random()<.4?1+Math.floor(Math.random()*13):0,p=Math.random()<.3,f=e.variants.filter(b=>!(this.stageId==="dream_hub"&&b.key==="0")),g=f[Math.floor(Math.random()*f.length)];this.variant=g.key,this.filterId=i.id,this.filterIntensity=.84+Math.round(Math.random()*12)/100,this.atmosphereFx=d,this.lightMood=h,this.prismFold=u,this.chromaDriftOn=p,this.dreamWarpOn=m,n?(this.splitCompareOn=!0,this.splitLeftFilter=r.id,this.splitX=.38+Math.round(Math.random()*24)/100,this.blendModeOn=!0):(this.splitCompareOn=!1,this.blendModeOn=!1),this.activateCurrentStage(!0),this.walkEngine?.triggerMemoryPulse(void 0,this.humanityPct<45),this.ambience.setFilter(this.filterId),this.ambience.playMemoryPulse(this.humanityPct);const v=ja.find(b=>b.id===d)?.label.replace("Atmos: ","")??"";this.showEchoToast({tag:"REMIX GENERATED",title:n?`${i.label.slice(4)} × ${r.label.slice(4)}`:i.label.slice(4),whisper:`${g.name} · ${v}${m?" · Dream Warp ON":""}`})}downloadSnapshot(){const e=this.walkEngine?.captureSnapshotDataUrl()??this.cosmic?.captureSnapshotDataUrl()??this.mountDreamCanvas.querySelector("canvas")?.toDataURL("image/png")??this.mountOverlayFx.querySelector("canvas")?.toDataURL("image/png")??null;if(!e)return;const t=`instance-1419-${this.stageId}-${this.variant}-${this.filterId}.png`,a=d=>{const c=document.createElement("a");c.href=d,c.download=t,c.click()},i=ve(this.stageId),o=i.variants.find(d=>d.key===this.variant),r=He.find(d=>d.id===this.filterId)?.label??this.filterId,n=Lt.find(d=>d.id===this.lightMood)?.label.replace("Light: ","")??"Default",l=new Image;l.onload=()=>{try{const d=document.createElement("canvas");d.width=l.width,d.height=l.height;const c=d.getContext("2d");if(!c){a(e);return}c.drawImage(l,0,0);const h=Math.round(Math.max(18,l.width*.018)),m=Math.round(Math.max(46,l.height*.068)),u=Math.min(l.width-h*2,Math.round(Math.max(420,l.width*.42))),p=h,f=l.height-h-m;c.fillStyle="rgba(6, 9, 16, 0.78)",c.fillRect(p,f,u,m),c.fillStyle="#f4b770",c.fillRect(p,f,3,m),c.strokeStyle="rgba(244, 183, 112, 0.32)",c.lineWidth=1,c.strokeRect(p+.5,f+.5,u-1,m-1);const g=Math.round(Math.max(11,m*.24)),v=Math.round(Math.max(13,m*.3));c.font=`600 ${g}px ui-monospace, SFMono-Regular, Menlo, monospace`,c.fillStyle="#f4b770",c.fillText(`INSTANCE-1419 · ${i.title.toUpperCase()} · VAR ${this.variant.toUpperCase()}`,p+14,f+Math.round(m*.4)),c.font=`500 ${v}px Georgia, serif`,c.fillStyle="#fff4e0";const b=i.supportsWalk?`${o?.name??this.variant}  ·  ${r}  ·  ${n}  ·  ${this.humanityPct}% Warmth`:`${o?.name??this.variant}  ·  ${this.humanityPct}% Warmth`;c.fillText(b,p+14,f+Math.round(m*.78),u-24),a(d.toDataURL("image/png"))}catch{a(e)}},l.onerror=()=>a(e),l.src=e,this.showEchoToast({tag:"POSTCARD EXPORTED",title:`${i.title} · ${this.variant.toUpperCase()}`,whisper:"Full-resolution editorial PNG stamped with active recipe metadata."})}runPruneRitual(){if(!(!(ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0"))||!this.walkEngine)){if(this.mirrorPruned)this.mirrorPruned=!1,this.walkEngine.setMirrorPruned(!1),this.animateWarmthTo(90,900),this.showEchoToast({tag:"STUDIO RESET",title:"Room Restored",whisper:"Steamed Mirror and 90% Warmth baseline restored for comparison."});else{this.mirrorPruned=!0,this.walkEngine.setMirrorPruned(!0);const a=Math.max(18,this.humanityPct-18),i=this.walkEngine.getLandmarks().find(o=>o.id==="mirror");this.walkEngine.triggerMemoryPulse(i?i.lookAt:void 0,!0),this.ambience.playPruneDissolve(a),this.animateWarmthTo(a,2200),this.showEchoToast({tag:"PERMANENT PRUNE",title:`Max Warmth → ${a}%`,whisper:"The mirror dissolves into frost-ash. Warmth never climbs back."})}this.renderControlsRail()}}setCinemaTour(e){if(this.cinemaTourOn=e,this.cinemaTimer!==null&&(window.clearTimeout(this.cinemaTimer),this.cinemaTimer=null),this.cinemaCueTimer!==null&&(window.clearTimeout(this.cinemaCueTimer),this.cinemaCueTimer=null),!e){this.cinemaBarEl.classList.add("is-hidden"),this.cinemaBarEl.innerHTML="",this.toggleHud(!1);return}this.cinemaChapterIdx=0,this.toggleHud(!0),this.runCinemaChapter(0)}runCinemaChapter(e){if(!this.cinemaTourOn)return;const t=to[e%to.length];this.cinemaChapterIdx=e%to.length,this.stageId=t.stageId,this.variant=t.variant,t.filter&&(this.filterId=t.filter),this.filterIntensity=t.intensity??.88,this.humanityPct=t.warmthPct??90,this.atmosphereFx=t.atmosphereFx??"none",this.lightMood=t.lightMood??"default",this.prismFold=t.prismFold??0,this.chromaDriftOn=!!t.chromaDrift,this.hueShiftDeg=0,this.dreamWarpOn=!!t.dreamWarp,this.cosmicSpectral=t.cosmicSpectral??"default",t.overseerPhase&&(this.overseerPhase=t.overseerPhase),t.leftFilter?(this.splitCompareOn=!0,this.splitLeftFilter=t.leftFilter,this.splitX=t.blendMix??.5,this.blendModeOn=!0):(this.splitCompareOn=!1,this.blendModeOn=!1),this.autoGlideOn=!0,this.activateCurrentStage(!1),this.ambience.setFilter(this.filterId),this.cinemaBarEl.classList.remove("is-hidden"),this.cinemaBarEl.innerHTML=`
      <div class="vs-cinema-meta">
        <span class="vs-cinema-tag">${t.tag}</span>
        <strong class="vs-cinema-title">${t.title}</strong>
        <span class="vs-cinema-sub">${t.subtitle}</span>
      </div>
      <div class="vs-cinema-actions">
        <button class="vs-dock-btn" data-ct="next" type="button">NEXT ›</button>
        <button class="vs-dock-btn is-active" data-ct="exit" type="button">EXIT TOUR (ESC)</button>
      </div>
    `,this.cinemaBarEl.querySelector('[data-ct="next"]')?.addEventListener("click",()=>{this.cinemaTimer!==null&&window.clearTimeout(this.cinemaTimer),this.cinemaCueTimer!==null&&window.clearTimeout(this.cinemaCueTimer),this.runCinemaChapter(this.cinemaChapterIdx+1)}),this.cinemaBarEl.querySelector('[data-ct="exit"]')?.addEventListener("click",()=>{this.setCinemaTour(!1)}),t.triggerFlareAtMs?this.cinemaCueTimer=window.setTimeout(()=>{this.cinemaTourOn&&this.triggerRelativisticFlare()},t.triggerFlareAtMs):t.triggerPulseAtMs&&(this.cinemaCueTimer=window.setTimeout(()=>{this.cinemaTourOn&&this.triggerMemoryPulse(!1)},t.triggerPulseAtMs)),this.cinemaTimer=window.setTimeout(()=>{this.runCinemaChapter(this.cinemaChapterIdx+1)},t.durationMs)}handleKeyDown(e){if(e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLInputElement){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}if(!(e.ctrlKey||e.metaKey||e.altKey)){if(this.modalKind){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}if(this.cinemaTourOn&&e.key==="Escape"){e.preventDefault(),this.setCinemaTour(!1);return}if(e.key==="[")e.preventDefault(),this.stepVariant(-1);else if(e.key==="]")e.preventDefault(),this.stepVariant(1);else if(e.key.toLowerCase()==="p")e.preventDefault(),this.togglePick();else if(e.key.toLowerCase()==="v")e.preventDefault(),this.openModal("board");else if(e.key.toLowerCase()==="n")e.preventDefault(),this.openModal("note");else if(e.key.toLowerCase()==="h")e.preventDefault(),this.toggleHud(!this.hudHidden);else if(e.key.toLowerCase()==="c")e.preventDefault(),this.toggleAutoGlide();else if(e.key.toLowerCase()==="t")e.preventDefault(),this.setFilterTour(!this.filterTourOn);else if(e.key.toLowerCase()==="x")e.preventDefault(),this.toggleSplitCompare();else if(e.key.toLowerCase()==="q")e.preventDefault(),e.shiftKey&&this.quadMatrixOn?(this.quadSetIdx=(this.quadSetIdx+1)%jt.length,this.walkEngine?.setQuadMatrix(!0,this.resolveQuadFilters()),this.updateQuadOverlayUi(!0),this.syncBrowserUrl()):this.toggleQuadMatrix();else if(e.key.toLowerCase()==="m")e.preventDefault(),this.triggerMemoryPulse(!1);else if(e.key.toLowerCase()==="k")e.preventDefault(),this.runPruneRitual();else if(e.key.toLowerCase()==="i"){if(ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){e.preventDefault();const a=Lt.findIndex(o=>o.id===this.lightMood),i=Lt[(a+1)%Lt.length];this.lightMood=i.id,this.walkEngine?.setLightMood(this.lightMood),this.renderControlsRail(),this.syncBrowserUrl()}}else if(e.key.toLowerCase()==="g")ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(e.preventDefault(),this.prismFold=(this.prismFold+1)%14,this.walkEngine?.setPrismFold(this.prismFold),this.renderControlsRail(),this.syncBrowserUrl());else if(e.key.toLowerCase()==="l"){if(ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){e.preventDefault();const a=["eye","levitate","aerial"];this.camRigMode=a[(a.indexOf(this.camRigMode)+1)%a.length],this.walkEngine?.setCameraRigMode(this.camRigMode),this.renderControlsRail(),this.syncBrowserUrl()}}else e.key.toLowerCase()==="o"?ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(e.preventDefault(),this.loupeOn=!this.loupeOn,this.loupeOn&&(this.splitCompareOn=!1),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0,!1),this.walkEngine?.setLoupeMode(this.loupeOn),this.updateSplitHandleUi(!0),this.renderControlsRail(),this.syncBrowserUrl()):e.key.toLowerCase()==="z"?(e.preventDefault(),this.timeScale=this.timeScale===0?1:0,this.walkEngine?.setTimeScale(this.timeScale),this.cosmic?.setTimeScale(this.timeScale),this.renderControlsRail(),this.syncBrowserUrl()):e.key.toLowerCase()==="u"?ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(e.preventDefault(),this.chromaDriftOn=!this.chromaDriftOn,this.walkEngine?.setChromaDrift(this.chromaDriftOn),this.renderControlsRail(),this.syncBrowserUrl()):e.key.toLowerCase()==="r"?(e.preventDefault(),this.remixTrippyScene()):e.key.toLowerCase()==="y"?(e.preventDefault(),this.saveCurrentCustomRecipe()):e.key.toLowerCase()==="e"?(e.preventDefault(),this.setCinemaTour(!this.cinemaTourOn)):e.key.toLowerCase()==="f"&&!e.shiftKey?(e.preventDefault(),this.triggerRelativisticFlare()):e.key.toLowerCase()==="b"?(e.preventDefault(),this.dreamWarpOn=!this.dreamWarpOn,this.walkEngine?.setDreamWarp(this.dreamWarpOn),this.renderControlsRail()):/^[0-9\-=]$/.test(e.key)&&this.selectFilterByHotkey(e.key)&&e.preventDefault()}}dispose(){window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("pointermove",this.onSplitMoveBound),window.removeEventListener("pointerup",this.onSplitUpBound),window.removeEventListener("pointercancel",this.onSplitUpBound),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.cancelWarmthAnim(),this.phaseTourTimer!==null&&window.clearInterval(this.phaseTourTimer),this.filterTourTimer!==null&&window.clearInterval(this.filterTourTimer),this.cinemaTimer!==null&&window.clearTimeout(this.cinemaTimer),this.cinemaCueTimer!==null&&window.clearTimeout(this.cinemaCueTimer),this.linkCopiedTimer!==null&&window.clearTimeout(this.linkCopiedTimer),this.optics?.dispose(),this.dreamCanvas?.dispose(),this.dreamCloud?.dispose(),this.wakeup2D?.setActive(!1),this.cosmic?.dispose(),this.walkEngine?.dispose(),this.dreamGameplay.dispose(),this.feedbackDrawer.dispose(),this.guidedTour.dispose(),this.variantsModal.dispose(),this.transitionLab.dispose(),this.dialogueLab.dispose(),this.skyGameplay.dispose(),this.hybridMixer.dispose(),this.shiftArcModal.dispose(),this.dreamSequences.dispose(),this.audioLab.dispose(),this.variantDuel.dispose(),this.cryoDrift.dispose(),this.overlayFx.dispose(),this.ambience.dispose();const e=window;delete e.__i1419VisualStudio,this.root.remove()}}function Op(s){return new _p(s)}export{_p as VisualStudioApp,Op as mountVisualStudio};
