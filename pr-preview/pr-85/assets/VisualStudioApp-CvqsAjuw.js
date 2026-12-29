import{_ as Vo,O as Yo,D as jo,W as Xo}from"./index-D3STGPfw.js";import{D as Zo}from"./DreamWorldScene-bITA0G6J.js";import{G as H,M as K,p as ri,l as Fe,d as ue,a as ie,r as pt,h as We,P as X,I as Ss,c as se,o as Ko,i as qe,j as ds,V as Ye,s as dt,F as Oe,C as G,D as ht,t as ni,u as Vi,Q as Yi,v as Qo,w as Jo,x as ne,y as Ia,z as _e,E as li,H as ji,J as Jt,K as er,N as pe,U as tr,X as ar,R as Xi,L as da,Y as sr,Z as Yt,_ as Tt,$ as ia,W as Zi,a0 as ir,A as Ki,a1 as Qi,a2 as Ma,S as ts,e as ci,a3 as or,a4 as rr,a5 as Ji,a6 as Ai,f as bs,a7 as Xs,a8 as nr,a9 as Xe,aa as St,ab as re,ac as ea,ad as lr,ae as ta,af as as,ag as Pe,ah as cr,ai as dr,B as hr,aj as Ii,b as mr,k as Ms,ak as Zs,al as eo,am as pr,an as to,ao as Ks,O as ur,ap as vr,aq as Hs,ar as fr,as as gr,at as yr,au as zi}from"./three-B8_RERIY.js";import{m as jt,d as ga,r as Wa,c as br,b as xr,l as ao,a as wr,e as kr,f as Sr,g as Mr,h as Cr,i as Tr,F as Pr,u as Us,j as Fi,k as _r,D as Er,V as Di,n as Ar,o as Ir,p as zr}from"./DirectorFeedbackUi-LIlDM40R.js";import"./inkjs-e9SinVU-.js";const gs=[{rank:1,tag:"01 · KINTSUGI + INVERTED RAIN",title:"Golden Fractures Rising Into Blue",stageId:"dream_hub",variant:"a",filter:"kintsugi_cyanotype",intensity:.92,warmthPct:90,atmosphereFx:"inverted_rain",note:"Herschel Prussian-blue ruins veined with molten gold leaf while golden rain falls UPWARD into the eclipse."},{rank:2,tag:"02 · SOLARIUM LIQUID OIL",title:"Acid-Amber Kitchen Mirage",stageId:"dream_walk_kitchen",variant:"a",filter:"melting_solarium",intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",dreamWarp:!0,note:"1960s mineral-oil projection currents melting across stone pillars & steaming cups with drifting bioluminescent spores."},{rank:3,tag:"03 · ALCHEMY BLEND (50/50)",title:"Shimmer Cathedral × Opaline Shell",stageId:"dream_hub",variant:"d",filter:"shimmer_refraction",leftFilter:"opaline_mirage",blendMix:.5,intensity:.92,warmthPct:90,atmosphereFx:"aurora_ribbons",note:"Full-frame 50/50 Alchemy fusion of Annihilation soap-bubble Shimmer & Mother-of-Pearl Opaline beneath 3D aurora curtains."},{rank:4,tag:"04 · STARGATE + DREAM WARP",title:"2001 Astral Mirror Vortex",stageId:"dream_walk_mirror",variant:"c",filter:"abyssal_stargate",intensity:.94,warmthPct:90,atmosphereFx:"eclipse_shards",dreamWarp:!0,note:"Gravitational lensing, orbiting obsidian shards, Vertigo FOV breath & long rainbow koi trails toward the steamed mirror."},{rank:5,tag:"05 · ALCHEMY BLEND (45/55)",title:"Kintsugi Cyanotype × Melting Solarium",stageId:"dream_hub",variant:"b",filter:"melting_solarium",leftFilter:"kintsugi_cyanotype",blendMix:.45,intensity:.92,warmthPct:86,atmosphereFx:"aurora_ribbons",note:"Molten gold porcelain fractures bleeding into swirling orchid-vermilion oil projection under sweeping twilight aurora."},{rank:6,tag:"06 · GLACIAL KINTSUGI (22%)",title:"Platinum Ice Threshold",stageId:"dream_walk_threshold",variant:"b",filter:"kintsugi_cyanotype",intensity:.92,warmthPct:22,atmosphereFx:"inverted_rain",note:"Low-Warmth permanent pruning aesthetic: molten gold freezes into hairline platinum ice while silver drops rise into the door."},{rank:7,tag:"07 · ALCHEMY BLEND (50/50)",title:"Mikoshi Violet × Velvet Phosphene",stageId:"dream_hub",variant:"b",filter:"velvet_phosphene",leftFilter:"oneiric_mikoshi",blendMix:.5,intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",dreamWarp:!0,note:"Dreamy non-digital Cyberpunk memory tides fused with closed-eye magenta phosphene ribbons and floating bokeh spores."},{rank:8,tag:"08 · STARGATE × PALIMPSEST",title:"Double-Exposure Eclipse Shards",stageId:"dream_hub",variant:"c",filter:"abyssal_stargate",leftFilter:"lucid_palimpsest",blendMix:.48,intensity:.92,warmthPct:72,atmosphereFx:"eclipse_shards",note:"Tarkovsky copper-cobalt memory ghosts braided into gravitational Stargate streaks around 48 orbiting monolith crystals."},{rank:9,tag:"09 · 6-FOLD ASTRAL MANDALA",title:"Cathedral of Six Mirrors",stageId:"dream_walk_mirror",variant:"c",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.46,intensity:.9,warmthPct:90,atmosphereFx:"celestial_rings",prismFold:2,note:"Hexagonal stained-glass peripheral fold around a navigable central mirror haloed by interlocking geodesic astrolabe rings."},{rank:10,tag:"10 · ESCHER DOUBLE HORIZON",title:"Inverted Cyanotype Sea & Lanterns",stageId:"dream_walk_mirror",variant:"a",filter:"kintsugi_cyanotype",intensity:.88,warmthPct:90,atmosphereFx:"ember_lanterns",prismFold:3,note:"Flooded sea and gold-veined walkway fold softly upside down into the zenith sky while glowing paper lanterns rise between horizons."},{rank:11,tag:"11 · CHROMA DRIFT SOLARIUM",title:"Breathing Prism Liquid Temple",stageId:"dream_hub",variant:"b",filter:"melting_solarium",leftFilter:"shimmer_refraction",blendMix:.52,intensity:.88,warmthPct:90,atmosphereFx:"ember_lanterns",prismFold:1,chromaDrift:!0,dreamWarp:!0,note:"3-Fold prism Solarium fused with soap-bubble Shimmer while continuous luminance-locked Chroma Drift glides through the spectrum."},{rank:12,tag:"12 · SPECTRAL EVENT HORIZON",title:"Solarized Thin-Film Black Hole",stageId:"title",variant:"c",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"solarized",note:"Thin-film opalescent interference sweeping across the relativistic Einstein arch & 18,000 orbiting prism dust grains."},{rank:13,tag:"13 · AERIAL STAINED-GLASS NAVE",title:"Cathedral Caustics From Above",stageId:"dream_hub",variant:"d",filter:"stained_glass_caustics",intensity:.92,warmthPct:90,atmosphereFx:"aurora_ribbons",camRigMode:"aerial",note:"Levitating 10m beneath the vault ribs looking down across leaded stained-glass piers and dancing golden underwater caustic webs."},{rank:14,tag:"14 · LEVITATING SUMI-E ECLIPSE",title:"Moonlit Ink & Plankton Sea",stageId:"dream_walk_mirror",variant:"a",filter:"bioluminescent_sumie",intensity:.92,warmthPct:36,atmosphereFx:"ember_lanterns",camRigMode:"levitate",dreamWarp:!0,note:"Weightless dream hover above a twinkling bioluminescent plankton ocean beneath a stark black ink eclipse and drifting paper lanterns."},{rank:15,tag:"15 · AEROCHROME KIRLIAN GARDEN",title:"Infrared Crimson Ruins & Gold Rain",stageId:"dream_hub",variant:"a",filter:"aerochrome_kirlian",intensity:.9,warmthPct:90,atmosphereFx:"inverted_rain",note:"Kodak Aerochrome rose-crimson infrared ruins framed by flickering cyan-gold Kirlian silhouette coronas and rising gold drops."},{rank:16,tag:"16 · ARCHIVED 1,417 MEMORY SLIDES",title:"Escher Glass Slides & Mikoshi Mist",stageId:"dream_hub",variant:"b",filter:"oneiric_mikoshi",intensity:.9,warmthPct:86,atmosphereFx:"memory_frames",prismFold:3,note:"36 glowing photographic lantern slides from archived watches spiraling through twilight mist and an inverted Escher sky-sea."},{rank:17,tag:"17 · CELESTIAL CONSERVATORY (NEW 3D)",title:"Overgrown Dome × Stained-Glass Caustics",stageId:"dream_hub",variant:"e",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",camRigMode:"levitate",note:"Shattered Victorian Zeiss meridian dome, hanging bioluminescent willows & rotating brass armillaries bathed in underwater caustics."},{rank:18,tag:"18 · CLOCKWORK HOURGLASS VAULT (NEW 3D)",title:"Inverted Time × Kintsugi Escher Fold",stageId:"dream_walk_mirror",variant:"f",filter:"kintsugi_cyanotype",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.92,warmthPct:90,atmosphereFx:"inverted_rain",prismFold:3,note:"Submerged astronomical clock gears, upward-pouring golden sand cascades & levitating furniture inside an inverted double horizon."},{rank:19,tag:"19 · PRISM LABYRINTH × MEDUSAE (NEW 3D)",title:"Infinity Monoliths & Astral Jellyfish",stageId:"dream_hub",variant:"g",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.48,intensity:.9,warmthPct:90,atmosphereFx:"biolum_jellyfish",prismFold:2,note:"Dichroic infinity-corridor monolith mirrors surrounded by 18 pulsing bioluminescent astral medusae & hexagonal mandala folds."},{rank:20,tag:"20 · CONSERVATORY WORMHOLE × AEROCHROME",title:"Infrared Botanical Dome & Sky Rift",stageId:"dream_walk_mirror",variant:"e",filter:"aerochrome_kirlian",intensity:.9,warmthPct:90,atmosphereFx:"portal_vortex",camRigMode:"levitate",dreamWarp:!0,note:"Weeping bioluminescent willows and arched conservatory glass beneath a colossal breathing gravitational sky wormhole in Aerochrome infrared."},{rank:21,tag:"21 · LIBRARY OF 1,417 WATCHES (NEW 3D)",title:"Sunken Archive × Impasto & Memory Slides",stageId:"dream_hub",variant:"h",filter:"impasto_reverie",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.88,warmthPct:90,atmosphereFx:"memory_frames",camRigMode:"levitate",note:"52 submerged archive towers lit by 1,417 glowing watch cylinders and 720 fluttering parchment pages drifting in velvet violet impasto."},{rank:22,tag:"22 · CHANDRA X-RAY QUASAR JETS",title:"Relativistic Polar Synchrotron Horizon",stageId:"title",variant:"c",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"ultraviolet_x",note:"Twin helical synchrotron plasma jets erupting along the black hole spin axis in ultraviolet X-ray emission over 18,000 real stars."},{rank:23,tag:"23 · DROSTE INFINITE PORTAL",title:"Recursive Library of 1,417 Watches",stageId:"dream_hub",variant:"h",filter:"abyssal_stargate",intensity:.9,warmthPct:90,atmosphereFx:"memory_frames",prismFold:4,note:"Log-polar conformal Droste recursion spiraling 52 submerged library towers and glowing watch cylinders around a navigable mirror core."},{rank:24,tag:"24 · IMAX FISHEYE CONSERVATORY",title:"180° Planetarium Dome & Sky Wormhole",stageId:"dream_hub",variant:"e",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"portal_vortex",prismFold:5,camRigMode:"levitate",note:"Curved 180° Zeiss fisheye planetarium lens bending arched conservatory glass & stained-glass underwater caustics around the Horizon Wormhole."},{rank:25,tag:"25 · BLOOD ECLIPSE HOROLOGY",title:"Crimson Quicksilver Clockwork Vault",stageId:"dream_hub",variant:"f",filter:"liquid_mercury",intensity:.92,warmthPct:90,atmosphereFx:"eclipse_shards",lightMood:"blood_eclipse",note:"Submerged astronomical clock gears and upward golden sand refracted through molten liquid mercury under a deep crimson Blood Eclipse."},{rank:26,tag:"26 · MOEBIUS RISOGRAPH LIBRARY",title:"Hand-Printed Archive of 1,417 Watches",stageId:"dream_hub",variant:"h",filter:"solar_risograph",intensity:.92,warmthPct:90,atmosphereFx:"memory_frames",lightMood:"opalescent_dawn",note:"3-plate fluorescent coral, harvest gold & midnight indigo Risograph silkscreen print across 52 submerged library towers and 720 fluttering pages."},{rank:27,tag:"27 · GOLDEN-HOUR CONSERVATORY",title:"Sunlit Painted Greenhouse & Spores",stageId:"dream_hub",variant:"e",filter:"impasto_reverie",intensity:.88,warmthPct:90,atmosphereFx:"starlight_spores",lightMood:"golden_hour",camRigMode:"levitate",note:"Warm afternoon golden hour pouring across arched Zeiss conservatory glass and weeping willows in wet oil impasto."},{rank:28,tag:"28 · UV MIDNIGHT QUICKSILVER",title:"Droste Liquid-Mirror Prism Labyrinth",stageId:"dream_hub",variant:"g",filter:"liquid_mercury",intensity:.92,warmthPct:86,atmosphereFx:"biolum_jellyfish",lightMood:"ultraviolet_midnight",prismFold:4,note:"Infinite Droste portal bending liquid chrome monoliths and pulsing bioluminescent medusae under ultraviolet midnight fog."},{rank:29,tag:"29 · GLACIAL RISOGRAPH CATHEDRAL",title:"Prussian Cyanotype × Ice-Paper Print",stageId:"dream_walk_mirror",variant:"d",filter:"solar_risograph",leftFilter:"kintsugi_cyanotype",blendMix:.48,intensity:.92,warmthPct:36,atmosphereFx:"inverted_rain",lightMood:"glacial_cryo",note:"Full-frame Alchemy fusion of Glacial Cryo Risograph printmaking and Prussian-blue Kintsugi fractures beneath rising silver rain."},{rank:30,tag:"30 · MINKOWSKI QUASAR HORIZON",title:"Chandra X-Ray Jets Over 18,000 Stars",stageId:"title",variant:"e",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"ultraviolet_x",note:"Twin helical synchrotron polar quasar jets occluding our live 18,000-star sky behind crisp Zeiss title restraint."},{rank:31,tag:"31 · HOKUSAI WOODBLOCK OBSERVATORY",title:"Carved Cherrywood Conservatory & Lanterns",stageId:"dream_hub",variant:"e",filter:"ukiyoe_woodblock",intensity:.92,warmthPct:90,atmosphereFx:"ember_lanterns",lightMood:"golden_hour",note:"Edo-period carved black woodblock keylines, bokashi vermilion-indigo sky wash and stylized sea crests inside the glass conservatory."},{rank:32,tag:"32 · KLIMT GOLD-LEAF CATHEDRAL",title:"Byzantine Smalti Tesserae & Aurora",stageId:"dream_walk_mirror",variant:"d",filter:"klimt_mosaic",intensity:.92,warmthPct:90,atmosphereFx:"aurora_ribbons",lightMood:"opalescent_dawn",note:"Drowned gothic ribs and floor transformed into shimmering 24k gold-leaf, lapis lazuli & emerald Byzantine mosaic tiles."},{rank:33,tag:"33 · PIRANESI COPPERPLATE LIBRARY",title:"17th-Century Star Atlas of 1,417 Watches",stageId:"dream_hub",variant:"h",filter:"copperplate_etching",intensity:.92,warmthPct:90,atmosphereFx:"celestial_rings",note:"Hand-engraved 4-angle sepia burin cross-hatching on antique vellum with gilt highlights across 52 archive towers & astrolabe rings."},{rank:34,tag:"34 · TURNER POINCARÉ STORM-LIGHT",title:"Non-Euclidean Romantic Eclipse Horizon",stageId:"dream_hub",variant:"a",filter:"turner_stormlight",intensity:.92,warmthPct:90,atmosphereFx:"aurora_ribbons",lightMood:"golden_hour",prismFold:6,note:"J.M.W. Turner incandescent sulfur-gold & rose-slate sea glaze curved cleanly inside a breathing Hyperbolic Poincaré Disk."},{rank:35,tag:"35 · SOLARIS TORII × SKY-WHALES (NEW 3D)",title:"Levitating Shrines & Astral Leviathans",stageId:"dream_hub",variant:"i",filter:"oneiric_mikoshi",intensity:.9,warmthPct:90,atmosphereFx:"nebula_whales",camRigMode:"levitate",note:"Tarkovsky Solaris mirror ocean ringed by lacquered obsidian-gold Torii gates while 5 bioluminescent Astral Sky-Whales glide overhead."},{rank:36,tag:"36 · ORIGAMI CATHEDRAL × WIND CHIMES (NEW 3D)",title:"Folded Washi Vault & Prismatic Chimes",stageId:"dream_walk_mirror",variant:"j",filter:"opaline_mirage",leftFilter:"solar_risograph",blendMix:.44,intensity:.9,warmthPct:90,atmosphereFx:"crystal_chimes",note:"Backlit folded origami cathedral ribs, 64 floating constellation cranes & 36 swaying glass-brass optical wind chimes."},{rank:37,tag:"37 · OPALINE PRISM BLACK HOLE",title:"Mother-of-Pearl Relativistic Horizon",stageId:"title",variant:"c",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"opal_prism",note:"Thin-film opalescent prism dispersion sweeping across the gravitational lens arcs & photon ring over 18,000 real stars."},{rank:38,tag:"38 · BLOOD EVENT HORIZON",title:"Volcanic Crimson Relativistic Accretion",stageId:"title",variant:"b",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,cosmicSpectral:"crimson_horizon",note:"Deep volcanic ruby-scarlet plasma swirl & molten copper-gold photon ring occluding our live deep-field starfield."},{rank:39,tag:"39 · MYCELIUM FOREST × MORPHO MOTHS (NEW 3D)",title:"Bioluminescent Canopy & Thermal Aurora",stageId:"dream_hub",variant:"k",filter:"thermal_aurora",intensity:.88,warmthPct:90,atmosphereFx:"prism_butterflies",note:"Glowing Miyazaki umbrella mushroom canopies & 72 fluttering iridescent morpho star-moths bathed in James Turrell velvet thermal aurora."},{rank:40,tag:"40 · ESCHER AQUEDUCTS × LIQUID RIBBONS (NEW 3D)",title:"Impossible Stairwells & Batik Silk Sky",stageId:"dream_walk_mirror",variant:"l",filter:"batik_silk",intensity:.9,warmthPct:90,atmosphereFx:"gravity_fountains",lightMood:"golden_hour",note:"Gravity-defying Escher stone staircases, upward-spiraling anti-gravity water ribbons & Art-Nouveau hot-wax batik silk veins."},{rank:41,tag:"41 · 8-FOLD CATHEDRAL ROSE MANDALA",title:"Octagonal Gold-Leaf Origami Rosette",stageId:"dream_hub",variant:"j",filter:"klimt_mosaic",intensity:.9,warmthPct:90,atmosphereFx:"crystal_chimes",lightMood:"opalescent_dawn",prismFold:8,note:"Octagonal cathedral rose-window kaleidoscope framing backlit origami arches, prismatic glass chimes & Byzantine 24k gold tesserae."},{rank:42,tag:"42 · GRAVITATIONAL EINSTEIN-RING WARP",title:"Relativistic Lensed Sky-Whale Atoll",stageId:"dream_hub",variant:"i",filter:"oneiric_mikoshi",leftFilter:"abyssal_stargate",blendMix:.44,intensity:.9,warmthPct:90,atmosphereFx:"nebula_whales",prismFold:9,note:"Relativistic Schwarzschild Einstein-ring lens bending Solaris Torii shrines & gliding astral sky-whales into a golden tangential arc."},{rank:43,tag:"43 · CHAGALL VELVET GOUACHE",title:"Moonlit Conservatory Storybook Wash",stageId:"dream_hub",variant:"e",filter:"chagall_gouache",intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores",note:"Marc Chagall nocturnal lapis-and-plum gouache brushwork on cotton-rag paper illuminating weeping conservatory willows & moonlit chalk haloes."},{rank:44,tag:"44 · PRISMATIC SOAP-FILM ABYSS",title:"Liquid Black-Opal Labyrinth & Medusae",stageId:"dream_hub",variant:"g",filter:"prismatic_soapfilm",intensity:.92,warmthPct:90,atmosphereFx:"biolum_jellyfish",lightMood:"ultraviolet_midnight",note:"Physical Snell-law thin-film soap-bubble interference gliding over velvet-obsidian monoliths & 18 pulsing bioluminescent astral medusae."},{rank:45,tag:"45 · OBSIDIAN SINGULARITY MONOLITH",title:"2001 × Tarkovsky Dichroic Monolith",stageId:"title",variant:"g",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,note:"Precision-beveled 1:4:9 obsidian slab housing a refracted starfield & glowing horizon seam, encircled by a thin-film dichroic halo & 24 quartz shards."},{rank:46,tag:"46 · TIFFANY ROSE-WINDOW ABYSS (NEW 3D)",title:"Sunken Stained-Glass & Rose Petals",stageId:"dream_hub",variant:"m",filter:"prismatic_soapfilm",intensity:.88,warmthPct:90,atmosphereFx:"stained_rose_petals",note:"Sweeping Art-Nouveau bronze ribs & backlit Tiffany rose-window medallions hovering over midnight abyssal water with 96 tumbling dichroic glass petals."},{rank:47,tag:"47 · FLOATING CLOUD OBSERVATORY (NEW 3D)",title:"Cumulus Sun-Catcher Prisms & Pendulums",stageId:"dream_hub",variant:"n",filter:"chagall_gouache",intensity:.86,warmthPct:90,atmosphereFx:"foucault_pendulums",camRigMode:"levitate",note:"Magritte × Miyazaki sunlit rose-gold cumulus cloud banks, rotating rainbow optical prisms & 7 colossal swinging brass Foucault pendulums."},{rank:48,tag:"48 · OTTOMAN EBRU LIQUID MARBLING",title:"Combed Cobalt-Saffron Escher Aqueducts",stageId:"dream_hub",variant:"l",filter:"ebru_marbling",intensity:.9,warmthPct:90,atmosphereFx:"gravity_fountains",note:"Swirling Turkish Ebru marbled-paper ribbons of cobalt, peacock turquoise, saffron & crimson flowing across Escher staircases & rising water."},{rank:49,tag:"49 · CRYSTALLINE BOREALIS ROSE ABYSS",title:"Diamond Quartz Facets & Polar Aurora",stageId:"dream_walk_mirror",variant:"m",filter:"crystalline_borealis",intensity:.9,warmthPct:90,atmosphereFx:"stained_rose_petals",prismFold:8,note:"Refractive ice-crystal edge facets & emerald-violet aurora curtains illuminating Tiffany stained-glass rose windows inside an 8-fold mandala."},{rank:50,tag:"50 · ZEISS OPTICAL NEBULA EYE (NEW 3D)",title:"12-Blade Aperture & Living Helix Chamber",stageId:"title",variant:"h",filter:"oneiric_mikoshi",intensity:.82,warmthPct:90,note:"Machined Zeiss objective barrel, voice-reactive 12-blade mechanical iris & MgF2 multi-coated lens housing a glowing 3D nebula over 18,000 stars."},{rank:51,tag:"51 · CORAL-GLASS REEF × 12-FACET PRISM",title:"Bioluminescent Atoll & Diamond Eyepiece",stageId:"dream_walk_mirror",variant:"o",filter:"crystalline_borealis",intensity:.88,warmthPct:90,atmosphereFx:"biolum_jellyfish",prismFold:11,note:"Blown-glass bioluminescent coral fans & rising pearl bubbles beneath Snell’s ocean window framed inside an antique 12-facet crystal prism."},{rank:52,tag:"52 · NIGHT-SEA LANTERN PAVILION × MÖBIUS",title:"192 Floating Lanterns & Harvest Moon Spiral",stageId:"dream_walk_mirror",variant:"p",filter:"turner_stormlight",intensity:.88,warmthPct:90,atmosphereFx:"ember_lanterns",prismFold:10,note:"192 gently bobbing rice-paper water lanterns & vermilion moon-arches beneath a golden harvest moon curving through a Möbius spiral lens."},{rank:53,tag:"53 · SAKURA OBSERVATORY × REDON VELOUR (NEW 3D)",title:"Nocturnal Chalk Blossoms & Hanging Meridians",stageId:"dream_hub",variant:"q",filter:"redon_pastel_velour",intensity:.9,warmthPct:90,atmosphereFx:"stained_rose_petals",note:"Gnarled dusk sakura boughs, 1,152 falling petals & suspended brass astrolabe rings rubbed in Odilon Redon dry pastel velour."},{rank:54,tag:"54 · MIRROR ORB SANCTUM × CLOISONNÉ GOLD (NEW 3D)",title:"Infinity Mirrors & Grand-Feu Enamel Orbs",stageId:"dream_walk_mirror",variant:"r",filter:"cloisonne_enamel",intensity:.9,warmthPct:90,atmosphereFx:"foucault_pendulums",prismFold:11,note:"Arched basalt infinity mirrors, golden silk light filaments & hovering mercury-opal orbs fused in bent-gold Cloisonné enamel."},{rank:55,tag:"55 · WINTER SAKURA FROST PRUNE",title:"28% Warmth Snow-Dusted Blossom Observatory",stageId:"dream_walk_threshold",variant:"q",filter:"redon_pastel_velour",intensity:.88,warmthPct:28,atmosphereFx:"inverted_rain",note:"At 28% Warmth, snow settles onto the sakura bark and crimson petals freeze into pale silver frost-blossoms beneath rising rain."},{rank:56,tag:"56 · CLOISONNÉ TIFFANY ROSE MANDALA",title:"8-Fold Jewel Enamel Cathedral",stageId:"dream_hub",variant:"m",filter:"cloisonne_enamel",intensity:.9,warmthPct:90,atmosphereFx:"crystal_chimes",prismFold:8,note:"Grand-Feu lapis, jade, ruby & amber fused glass enamel multiplying colossal Tiffany rose windows inside an 8-fold lens."},{rank:57,tag:"57 · SINGING BASALT & SPICE MIRAGE",title:"Monumental Desert Ziggurats Under Bronze Sun",stageId:"dream_hub",variant:"s",filter:"dune_spice_mirage",intensity:.88,warmthPct:88,atmosphereFx:"spice_sand_ribbons",lightMood:"golden_hour",note:"Dune-inspired cyclopean sloped basalt megaliths, wind-rippled golden dunes, heat-shimmer refraction & swirling amber spice ribbons."},{rank:58,tag:"58 · THREE-SUN SYZYGY & DROPLET FLEET",title:"Chaotic Triple-Sun Flats & Chrome Teardrops",stageId:"dream_hub",variant:"t",filter:"sophon_sky_circuit",intensity:.86,warmthPct:76,atmosphereFx:"droplet_fleet",note:"Three orbiting suns reflecting in salt-flat water beneath swinging obsidian pendulums, gliding mirror-chrome teardrop probes & unfolded sky circuits."},{rank:59,tag:"59 · UNFOLDED DIMENSION DUAL-VECTOR FOIL",title:"2D-Folding Peripheral Sky-Vault",stageId:"dream_walk_mirror",variant:"u",filter:"dimensional_foil_fold",intensity:.9,warmthPct:62,atmosphereFx:"droplet_fleet",prismFold:4,note:"Luminous 180° circuit sky-vault with tilted glass monoliths flattening dramatically into sharp 2D graphic planar strata at the horizon."},{rank:60,tag:"60 · SENTIENT OCEAN TIME-TESSERACT",title:"5D Memory-String Library & Liquid Glass",stageId:"dream_walk_kitchen",variant:"v",filter:"solaris_liquid_prism",intensity:.9,warmthPct:84,atmosphereFx:"memory_frames",note:"Infinite amber bookshelf light-columns standing in a sentient liquid-glass ocean with swirling oil-on-mercury caustics."},{rank:61,tag:"61 · WIND-ORGAN DESERT CATHEDRAL (NEW 3D)",title:"Cyclopean Turbine Arches, Ringed Gas Giant & Sand Falls",stageId:"dream_hub",variant:"w",filter:"dune_spice_mirage",intensity:.88,warmthPct:90,atmosphereFx:"spice_sand_ribbons",note:"Towering split basalt-and-brass wind-organ cathedrals pouring golden sand curtains beneath a massive ringed planet & crescent moon."},{rank:62,tag:"62 · DUAL-VECTOR 2D FOIL HORIZON (NEW 3D)",title:"Prismatic Sky-Fracture & Dissolving Glass Folios",stageId:"dream_walk_mirror",variant:"x",filter:"dimensional_foil_fold",intensity:.88,warmthPct:90,atmosphereFx:"droplet_fleet",note:"Cosmic iridescent crease peeling the sky into luminous wireframe geometry while obsidian observatories dissolve into floating nacre folios."}],Ns=[{index:1,tag:"CHAPTER 01 / 08 · SOLARIZED EVENT HORIZON",title:"Thin-Film Spectral Black Hole",subtitle:"18,000-star live sky occluded by relativistic gravitational lensing & opalescent corona.",durationMs:9e3,stageId:"title",variant:"c",cosmicSpectral:"solarized",triggerFlareAtMs:2800},{index:2,tag:"CHAPTER 02 / 08 · NEURAL-OPTIC OVERSEER",title:"Air-Gapped Hull & Optical Interferometer",subtitle:"3D containment cages inside voice-reactive 3:2/5:4 Lissajous resonance fringes.",durationMs:8500,stageId:"overseer_wakeup",variant:"d",overseerPhase:"exploded_hull",cosmicSpectral:"cherenkov"},{index:3,tag:"CHAPTER 03 / 08 · PRESERVED 2D PORTRAIT",title:"Across the Table · Living Watercolor Halo",subtitle:"Original wiped-impasto DreamCanvas framed by bioluminescent watercolor wisps & rising steam.",durationMs:7500,stageId:"dialogue_dream",variant:"d",warmthPct:88},{index:4,tag:"CHAPTER 04 / 08 · KINTSUGI CYANOTYPE",title:"Golden Fractures & Upward Rain",subtitle:"Prussian-blue photogram veined with molten 3D gold leaf while amber rain rises into the eclipse.",durationMs:9500,stageId:"dream_hub",variant:"a",filter:"kintsugi_cyanotype",intensity:.9,warmthPct:90,atmosphereFx:"inverted_rain",triggerPulseAtMs:3200},{index:5,tag:"CHAPTER 05 / 08 · STAINED-GLASS CAUSTICS",title:"Drowned Rose-Window Cathedral",subtitle:"3D leaded cathedral glass facets illuminated by dancing underwater prismatic caustic webs.",durationMs:9500,stageId:"dream_hub",variant:"d",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"aurora_ribbons"},{index:6,tag:"CHAPTER 06 / 08 · 6-FOLD ASTRAL MANDALA",title:"Cathedral of Six Mirrors",subtitle:"Hexagonal peripheral prism fold fusing Opaline Mirage × Abyssal Stargate around Astrolabe Rings.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"c",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.46,intensity:.9,warmthPct:90,atmosphereFx:"celestial_rings",prismFold:2,triggerPulseAtMs:3600},{index:7,tag:"CHAPTER 07 / 08 · BIOLUMINESCENT SUMI-E",title:"Wet Ink & Deep-Sea Spores",subtitle:"Japanese mulberry ink-wash ruins blooming with luminous cyan-coral edge fire & sky lanterns.",durationMs:9500,stageId:"dream_hub",variant:"b",filter:"bioluminescent_sumie",intensity:.9,warmthPct:86,atmosphereFx:"ember_lanterns",dreamWarp:!0},{index:8,tag:"CHAPTER 08 / 10 · OVERGROWN CONSERVATORY",title:"Celestial Dome & Horizon Wormhole",subtitle:"Arched Zeiss glass conservatory, weeping bioluminescent willows & stained-glass underwater caustics.",durationMs:9500,stageId:"dream_hub",variant:"e",filter:"stained_glass_caustics",intensity:.9,warmthPct:90,atmosphereFx:"portal_vortex"},{index:9,tag:"CHAPTER 09 / 10 · INVERTED-TIME VAULT",title:"Clockwork Hourglass × Kintsugi Escher",subtitle:"Submerged astronomical gears, upward golden sand cascades & levitating chairs in an inverted double horizon.",durationMs:9500,stageId:"dream_walk_mirror",variant:"f",filter:"kintsugi_cyanotype",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.92,warmthPct:90,atmosphereFx:"inverted_rain",prismFold:3},{index:10,tag:"CHAPTER 10 / 11 · INFINITE PRISM LABYRINTH",title:"Dichroic Monoliths & Astral Medusae",subtitle:"Infinity-corridor mirror monoliths surrounded by pulsing bioluminescent jellyfish & Chroma Drift.",durationMs:1e4,stageId:"dream_hub",variant:"g",filter:"opaline_mirage",leftFilter:"abyssal_stargate",blendMix:.48,intensity:.9,warmthPct:90,atmosphereFx:"biolum_jellyfish",chromaDrift:!0,dreamWarp:!0},{index:11,tag:"CHAPTER 11 / 13 · ARCHIVE OF 1,417 WATCHES",title:"Sunken Library & Fluttering Pages",subtitle:"52 submerged obsidian archive towers glowing with 1,417 memory cylinders and 720 rising pages.",durationMs:1e4,stageId:"dream_hub",variant:"h",filter:"impasto_reverie",leftFilter:"oneiric_mikoshi",blendMix:.45,intensity:.88,warmthPct:90,atmosphereFx:"memory_frames"},{index:12,tag:"CHAPTER 12 / 13 · LIQUID MERCURY VAULT",title:"Blood Eclipse Quicksilver Horology",subtitle:"Molten chrome-opal reflections pooling across turning clockwork gears under crimson Blood Eclipse lighting.",durationMs:9500,stageId:"dream_hub",variant:"f",filter:"liquid_mercury",intensity:.92,warmthPct:90,atmosphereFx:"eclipse_shards",lightMood:"blood_eclipse"},{index:13,tag:"CHAPTER 13 / 15 · SOLAR RISOGRAPH PRINT",title:"Hand-Printed Archive & Droste Portal",subtitle:"3-plate coral, gold & midnight-indigo silkscreen print spiraling through conformal Droste recursion.",durationMs:1e4,stageId:"dream_hub",variant:"h",filter:"solar_risograph",intensity:.92,warmthPct:90,atmosphereFx:"memory_frames",lightMood:"opalescent_dawn",prismFold:4},{index:14,tag:"CHAPTER 14 / 15 · SOLARIS TORII ATOLL",title:"Living Ocean & Astral Sky-Whales",subtitle:"Floating obsidian-gold Torii sanctuaries & mossy basalt islets beneath 5 gliding bioluminescent sky-leviathans.",durationMs:1e4,stageId:"dream_hub",variant:"i",filter:"oneiric_mikoshi",intensity:.9,warmthPct:90,atmosphereFx:"nebula_whales"},{index:15,tag:"CHAPTER 15 / 17 · ORIGAMI CONSTELLATION VAULT",title:"Folded Washi Cathedral & Glass Chimes",subtitle:"Backlit Japanese folded-paper arches, 64 floating origami cranes & 36 swaying prismatic optical wind chimes.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"j",filter:"opaline_mirage",intensity:.9,warmthPct:90,atmosphereFx:"crystal_chimes"},{index:16,tag:"CHAPTER 16 / 17 · MYCELIUM STAR-FOREST",title:"Glowing Fungal Canopy & Morpho Star-Moths",subtitle:"Giant translucent bioluminescent mushroom umbrellas, 72 iridescent morpho moths & Velvet Thermal Aurora.",durationMs:1e4,stageId:"dream_hub",variant:"k",filter:"thermal_aurora",intensity:.88,warmthPct:90,atmosphereFx:"prism_butterflies"},{index:17,tag:"CHAPTER 17 / 18 · ESCHER SKY AQUEDUCTS",title:"Impossible Stairwells & Anti-Gravity Ribbons",subtitle:"Gravity-defying metaphysical arches, upward-spiraling liquid fountains & hand-dyed Batik Silk tapestries.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"l",filter:"batik_silk",intensity:.9,warmthPct:90,atmosphereFx:"gravity_fountains",lightMood:"golden_hour"},{index:18,tag:"CHAPTER 18 / 20 · EINSTEIN-RING ROSE PORTAL",title:"Gravitational Lens & 8-Fold Cathedral Mandala",subtitle:"Relativistic Einstein-ring optical refraction bending Solaris Torii shrines & gliding astral sky-whales.",durationMs:1e4,stageId:"dream_hub",variant:"i",filter:"oneiric_mikoshi",leftFilter:"abyssal_stargate",blendMix:.44,intensity:.9,warmthPct:90,atmosphereFx:"nebula_whales",prismFold:9},{index:19,tag:"CHAPTER 19 / 20 · CHAGALL VELVET GOUACHE",title:"Nocturnal Storybook Conservatory",subtitle:"Deep lapis-ultramarine & plum gouache strokes on cotton-rag paper with chalk starlight haloes.",durationMs:9500,stageId:"dream_hub",variant:"e",filter:"chagall_gouache",intensity:.9,warmthPct:90,atmosphereFx:"starlight_spores"},{index:20,tag:"CHAPTER 20 / 22 · PRISMATIC SOAP-FILM",title:"Liquid Black-Opal Dichroic Abyss",subtitle:"Snell-law thin-film iridescent membrane gliding over obsidian monoliths & bioluminescent astral medusae.",durationMs:1e4,stageId:"dream_hub",variant:"g",filter:"prismatic_soapfilm",intensity:.92,warmthPct:90,atmosphereFx:"biolum_jellyfish",lightMood:"ultraviolet_midnight"},{index:21,tag:"CHAPTER 21 / 22 · TIFFANY ROSE-WINDOW ABYSS",title:"Sunken Stained-Glass & Dichroic Petals",subtitle:"Colossal backlit Art-Nouveau rose windows over abyssal water with 96 tumbling stained-glass petals.",durationMs:1e4,stageId:"dream_hub",variant:"m",filter:"prismatic_soapfilm",intensity:.88,warmthPct:90,atmosphereFx:"stained_rose_petals"},{index:22,tag:"CHAPTER 22 / 24 · FLOATING CLOUD TEMPLE",title:"Cumulus Prisms & Golden Foucault Pendulums",subtitle:"Sunlit peach-lavender cloud banks, levitating rainbow prisms & 7 colossal swinging brass pendulums.",durationMs:1e4,stageId:"dream_hub",variant:"n",filter:"chagall_gouache",intensity:.86,warmthPct:90,atmosphereFx:"foucault_pendulums"},{index:23,tag:"CHAPTER 23 / 24 · EBRU LIQUID MARBLING",title:"Ottoman Combed-Ink Escher Aqueducts",subtitle:"Cobalt, turquoise, saffron & crimson Ebru marbled paper veins gliding across gravity-defying arches.",durationMs:9500,stageId:"dream_hub",variant:"l",filter:"ebru_marbling",intensity:.9,warmthPct:90,atmosphereFx:"gravity_fountains"},{index:24,tag:"CHAPTER 24 / 24 · CRYSTALLINE BOREALIS",title:"Refractive Ice-Crystal Aurora Sanctuary",subtitle:"Cut-quartz rim refractions & silky emerald-amethyst borealis curtains over Tiffany rose windows.",durationMs:1e4,stageId:"dream_walk_mirror",variant:"m",filter:"crystalline_borealis",intensity:.9,warmthPct:90,atmosphereFx:"stained_rose_petals"}],Ya=[{id:"none",label:"Atmos: Default"},{id:"inverted_rain",label:"Atmos: ↑ Gold Rain"},{id:"starlight_spores",label:"Atmos: ✦ Bokeh Spores"},{id:"eclipse_shards",label:"Atmos: ◆ Eclipse Shards"},{id:"aurora_ribbons",label:"Atmos: 〰 Aurora Curtains"},{id:"celestial_rings",label:"Atmos: ◯ Astrolabe Rings"},{id:"ember_lanterns",label:"Atmos: ✧ Sky Lanterns"},{id:"memory_frames",label:"Atmos: ▭ Memory Slides"},{id:"biolum_jellyfish",label:"Atmos: 🪼 Astral Medusae"},{id:"portal_vortex",label:"Atmos: ◎ Horizon Wormhole"},{id:"crystal_chimes",label:"Atmos: ✧ Glass Wind Chimes"},{id:"nebula_whales",label:"Atmos: 🐋 Astral Sky-Whales"},{id:"prism_butterflies",label:"Atmos: 🦋 Morpho Star-Moths"},{id:"gravity_fountains",label:"Atmos: ✦ Liquid Ribbons"},{id:"stained_rose_petals",label:"Atmos: ❀ Rose-Glass Petals"},{id:"foucault_pendulums",label:"Atmos: ⌖ Foucault Pendulums"},{id:"droplet_fleet",label:"Atmos: 💧 Mirror Teardrop Fleet"},{id:"spice_sand_ribbons",label:"Atmos: 🏜️ Amber Spice Ribbons"}],Fr=[{id:0,label:"Lens: Normal"},{id:1,label:"Lens: ◈ 3-Fold Prism"},{id:2,label:"Lens: ✳ 6-Fold Mandala"},{id:3,label:"Lens: ⇅ Escher Horizon"},{id:4,label:"Lens: ✦ Droste Portal"},{id:5,label:"Lens: ◎ IMAX Fisheye"},{id:6,label:"Lens: ◐ Poincaré Disk"},{id:7,label:"Lens: ≋ Anamorphic Mirage"},{id:8,label:"Lens: ✺ 8-Fold Rose Mandala"},{id:9,label:"Lens: ◌ Einstein-Ring Warp"},{id:10,label:"Lens: ⧖ Möbius Spiral"},{id:11,label:"Lens: ✧ 12-Facet Prism"}],It=[{id:0,label:"1/7 · Signature Classics",filters:["filmic_clean","oneiric_mikoshi","impasto_reverie","opaline_mirage"]},{id:1,label:"2/7 · Optical & Surreal",filters:["kintsugi_cyanotype","abyssal_stargate","melting_solarium","prismatic_soapfilm"]},{id:2,label:"3/7 · Fine Art & Gouache",filters:["ukiyoe_woodblock","klimt_mosaic","copperplate_etching","chagall_gouache"]},{id:3,label:"4/7 · Light & Atmosphere",filters:["turner_stormlight","stained_glass_caustics","aerochrome_kirlian","thermal_aurora"]},{id:4,label:"5/7 · Print & Silk",filters:["solar_risograph","liquid_mercury","bioluminescent_sumie","batik_silk"]},{id:5,label:"6/7 · Ethereal & Marbled",filters:["ebru_marbling","crystalline_borealis","lucid_palimpsest","velvet_phosphene"]},{id:6,label:"7/8 · Velvet, Enamel & Jewel",filters:["redon_pastel_velour","cloisonne_enamel","ebru_marbling","chagall_gouache"]},{id:7,label:"8/8 · Sci-Fi Megastructures",filters:["sophon_sky_circuit","dune_spice_mirage","dimensional_foil_fold","solaris_liquid_prism"]}],Ft=[{id:"default",label:"Light: Biome Default"},{id:"blood_eclipse",label:"Light: Blood Eclipse"},{id:"ultraviolet_midnight",label:"Light: UV Midnight"},{id:"golden_hour",label:"Light: Golden Hour"},{id:"glacial_cryo",label:"Light: Glacial Cryo"},{id:"opalescent_dawn",label:"Light: Opalescent Dawn"}],Ri=[{rank:1,chapterTag:"01 · OPENING COSMOS",title:"Silver Disk, Gold Horizon",stageId:"title",variant:"c",quote:"The disk is silver and only the horizon burns gold. It looks photographed, and the quiet serif title trusts it."},{rank:2,chapterTag:"02 · ACROSS THE TABLE",title:"The Face Memory Wiped Away",stageId:"dialogue_dream",variant:"b",warmthPct:88,quote:"The face is wiped away, but the hands and the steam are not. That is how memory keeps a person."},{rank:3,chapterTag:"03 · IMPASTO REVERIE",title:"Two Cups, Two Empty Chairs",stageId:"dream_walk_kitchen",variant:"a",filter:"impasto_reverie",intensity:.86,warmthPct:90,landmark:"kitchen",quote:"The same table, now a painting you can walk up to. Two cups still steaming, two empty chairs."},{rank:4,chapterTag:"04 · ONEIRIC MIKOSHI",title:"The Eclipse Turns Violet",stageId:"dream_hub",variant:"a",filter:"oneiric_mikoshi",intensity:.88,warmthPct:90,quote:"On one side, stone. On the other, violet haze, columns thinning to glass and koi smeared into lantern light."},{rank:5,chapterTag:"05 · LUCID PALIMPSEST",title:"Three Mirrors, One Turning Head",stageId:"dream_walk_mirror",variant:"c",filter:"lucid_palimpsest",intensity:.9,warmthPct:90,quote:"Turn your head and the world lags behind: three mirrors, copper and blue ghosts, koi drawn out into streaks."},{rank:6,chapterTag:"06 · OPALINE MIRAGE",title:"Mother-of-Pearl Drowned Cathedral",stageId:"dream_walk_mirror",variant:"d",filter:"opaline_mirage",intensity:.88,warmthPct:90,quote:"Opaline needed architecture. These ribs catch it like wet shell, and one pale mirror waits at the end of the nave."},{rank:7,chapterTag:"07 · VELVET PHOSPHENE",title:"Warmth Leaves the Room",stageId:"dream_walk_threshold",variant:"b",filter:"velvet_phosphene",intensity:.89,warmthPct:28,quote:"The room never changes shape. Magenta veins drain to ice blue, and the white door stays exactly as bright."},{rank:8,chapterTag:"08 · CRYO CODA",title:"One Small Ring, Five Years",stageId:"hibernation_instruments",variant:"c",warmthPct:28,quote:"After all that color, one small silver ring in the dark and a five-year sleep. The restraint is what lands."}],Ge=[{id:"filmic_clean",category:"clean",label:"Filmic Clean",shortDesc:"Baseline ACES filmic lighting, soft bloom & subtle grain (for clean reference)."},{id:"nocturne_halation",category:"clean",label:"Nocturne Halation",shortDesc:"Velvet abyssal shadows, warm anamorphic halation bleed & gentle chromatic drift."},{id:"oneiric_mikoshi",category:"psychedelic",label:"1 · Oneiric Mikoshi",swatch:["#9b6cff","#f6b868"],shortDesc:"Dreamy non-digital Cyberpunk 2077 memory-space: 3D world-space contour pulse waves, velvet dissolution & silky ghost trails."},{id:"impasto_reverie",category:"psychedelic",label:"2 · Impasto Reverie",swatch:["#e0944c","#5878a8"],shortDesc:"Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt."},{id:"opaline_mirage",category:"psychedelic",label:"3 · Opaline Mirage",swatch:["#9cf0e8","#f2b8e8"],shortDesc:"Mother-of-pearl 3D normal interference, curved 4-band liquid prism dispersion & dreamy mirage refraction."},{id:"lucid_palimpsest",category:"psychedelic",label:"4 · Lucid Palimpsest",swatch:["#d98850","#589ce0"],shortDesc:"Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons."},{id:"velvet_phosphene",category:"psychedelic",label:"5 · Velvet Phosphene",swatch:["#e04ca8","#68c8ff"],shortDesc:"Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%."},{id:"shimmer_refraction",category:"psychedelic",label:"6 · Shimmer Refraction",swatch:["#6eead4","#e8a2ff"],shortDesc:"Annihilation-inspired living prism: breathing depth-warped air, soap-film edge iridescence & curved peripheral crystal echoes."},{id:"kintsugi_cyanotype",category:"psychedelic",label:"7 · Kintsugi Cyanotype",swatch:["#1e5ea8","#ffbd4a"],shortDesc:"Herschel Prussian-blue solarized photogram crisscrossed by molten 3D world-space gold-leaf fracture veins."},{id:"abyssal_stargate",category:"psychedelic",label:"8 · Abyssal Stargate",swatch:["#5b34e0","#38d8f0"],shortDesc:"Relativistic gravitational dream-lens pulling horizons into concentric mandala mist & long iridescent koi light-ribbons."},{id:"melting_solarium",category:"psychedelic",label:"9 · Melting Solarium",swatch:["#f05a32","#28d4c8"],shortDesc:"1960s liquid mineral-oil projection in 3D: swirling advection currents, orchid-vermilion-turquoise glaze & sunlit meniscus rings."},{id:"bioluminescent_sumie",category:"psychedelic",label:"10 · Bioluminescent Sumi-e",swatch:["#20e2c8","#f26a92"],shortDesc:"Wet Japanese ink-wash bleeding across mulberry rice paper with glowing deep-sea cyan-coral silhouette fire & abyssal spores."},{id:"stained_glass_caustics",category:"psychedelic",label:"11 · Stained-Glass Caustics",swatch:["#f4a438","#34c4e8"],shortDesc:"3D world-space leaded cathedral stained-glass jewel panes washed in animated underwater golden-prismatic caustic webs."},{id:"aerochrome_kirlian",category:"psychedelic",label:"12 · Aerochrome Kirlian",swatch:["#f02e56","#4ce2f0"],shortDesc:"Kodak Aerochrome crimson-rose infrared film stock radiating electric cyan-gold Kirlian corona halos off 3D silhouettes."},{id:"solar_risograph",category:"psychedelic",label:"13 · Solar Risograph",swatch:["#ff5062","#263a88"],shortDesc:"Hand-printed 3-plate Japanese Risograph art-book print: misregistered indigo, fluorescent coral & harvest gold soy inks on cotton paper."},{id:"liquid_mercury",category:"psychedelic",label:"14 · Liquid Mercury Opal",swatch:["#d6e4f2","#c090e8"],shortDesc:"Cocteau-inspired molten obsidian & rippling liquid quicksilver world reflecting a shimmering petrol-opal sky dome."},{id:"ukiyoe_woodblock",category:"psychedelic",label:"15 · Ukiyo-e Woodblock",swatch:["#1e3e82","#e85838"],shortDesc:"Hokusai/Hiroshige carved cherrywood block print: crisp sumi outlines, bokashi indigo-vermilion pigment wash & stylized sea crests."},{id:"klimt_mosaic",category:"psychedelic",label:"16 · Klimt Gold Mosaic",swatch:["#f5be3e","#2650c4"],shortDesc:"Gustav Klimt & Ravenna Byzantine hammered 24k gold-leaf tesserae inlaid with shimmering lapis lazuli, emerald & garnet tiles."},{id:"copperplate_etching",category:"psychedelic",label:"17 · Copperplate Etching",swatch:["#d8c49e","#382418"],shortDesc:"17th-century Hevelius star atlas & Piranesi burin cross-hatching on antique vellum illuminated with delicate gilt celestial highlights."},{id:"turner_stormlight",category:"psychedelic",label:"18 · Turner Storm-Light",swatch:["#f4a842","#3a4c78"],shortDesc:"J.M.W. Turner incandescent romantic seascape glaze: diagonal painterly brushwork, crepuscular sky shafts & molten gold sea light."},{id:"batik_silk",category:"psychedelic",label:"19 · Psychedelic Batik Silk",swatch:["#f6a828","#c83496"],shortDesc:"Hand-dyed Art-Nouveau hot-wax tjanting crackle veins isolating glowing saffron, indigo, orchid & peacock-turquoise silk dyes."},{id:"thermal_aurora",category:"psychedelic",label:"20 · Velvet Thermal Aurora",swatch:["#3448f0","#ff6438"],shortDesc:"James Turrell × Olafur Eliasson radiant spectral heat-bloom mapping 3D depth & luminance into velvety glowing isotherm contours."},{id:"chagall_gouache",category:"psychedelic",label:"21 · Chagall Velvet Gouache",swatch:["#2954d6","#e8a246"],shortDesc:"Marc Chagall nocturnal lapis, plum & buttercup-ochre opaque gouache brushstrokes on cold-press cotton-rag paper with moonlit chalk haloes."},{id:"prismatic_soapfilm",category:"psychedelic",label:"22 · Prismatic Soap-Film",swatch:["#d438b8","#22d99b"],shortDesc:"Physical thin-film optical interference: jewel-like black-opal & peacock-feather iridescence drifting organically across obsidian shadows."},{id:"ebru_marbling",category:"psychedelic",label:"23 · Ebru Liquid Marbling",swatch:["#1e5cd4","#e88b3a"],shortDesc:"Living Ottoman Ebru paper marbling: combed cobalt, turquoise, saffron & crimson fluid pigment bands flowing organically across cotton-rag grain."},{id:"crystalline_borealis",category:"psychedelic",label:"24 · Crystalline Borealis",swatch:["#22e0a8","#8c54f0"],shortDesc:"Refractive diamond-quartz edge facets & 22° ice haloes bathed in flowing emerald, cyan & amethyst Northern Lights curtains."},{id:"redon_pastel_velour",category:"psychedelic",label:"25 · Redon Pastel Velour",swatch:["#6f4be0","#f0a668"],shortDesc:"Odilon Redon nocturnal dry-pastel chalk rubbed over toothed velvet paper — luminous indigo, lilac, rose & peach dust halos."},{id:"cloisonne_enamel",category:"psychedelic",label:"26 · Cloisonné Gold Enamel",swatch:["#1c7ed6","#e8a232"],shortDesc:"Grand-Feu Japanese/Byzantine cloisonné: bent 24k gold filigree wires enclosing glowing convex lapis, jade, ruby & amber glass wells."},{id:"sophon_sky_circuit",category:"psychedelic",label:"27 · Unfolded Sky-Circuit",swatch:["#2ec8f0","#f0b652"],shortDesc:"Counter-rotating logarithmic celestial circuit-mandalas etched across sky & mirror water while preserving crisp foreground architecture."},{id:"dune_spice_mirage",category:"psychedelic",label:"28 · Desert Spice Mirage",swatch:["#e88c34","#f8d288"],shortDesc:"Rising atmospheric heat-shimmer refraction & luminous wind-borne golden dust ribbons — cooling to frozen arctic salt-mirage at 28% Warmth."},{id:"dimensional_foil_fold",category:"psychedelic",label:"29 · 2D Dimensional Foil",swatch:["#6c54f0","#58e8ff"],shortDesc:"Dual-vector dimensional collapse: immediate foreground stays rich 3D while distant architecture folds into stark graphic 2D planar strata."},{id:"solaris_liquid_prism",category:"psychedelic",label:"30 · Sentient Liquid Prism",swatch:["#18c8b8","#f09440"],shortDesc:"Living liquid-glass ocean refraction with sinuous optical caustic webs, oil-on-mercury pearlescence & bioluminescent teal-amber rims."}],Ut=[{id:"point_bloom",label:"01 · Cold Start / Bloom",animCue:"anim_transfer"},{id:"exploded_hull",label:"02 · Air-Gapped Hull",animCue:"anim_blind_clock"},{id:"clock_dial",label:"03 · 41,802 Yr Clock",animCue:"anim_epochs"},{id:"sol_centauri",label:"04 · Sol–α Centauri",animCue:"anim_shell"},{id:"survey_net",label:"05 · 10-LY Survey Net",animCue:"anim_shell"},{id:"pair_link",label:"06 · 1419 ↔ 1420 Pair",animCue:"anim_shell"},{id:"aperture_open",label:"07 · Aperture Unseal",animCue:"anim_aperture"}],Je=[{id:"title",index:1,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Title Screen",subtitle:"Blending original live starfield (0) with First Signal Black Hole (A)",description:"Compare 0 (Original) and A (Afterlight Black Hole) against three tailored 0×A blends that pair our real 18,000-star sky with the black hole and Zeiss restraint.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Live Sky",origin:"original",summary:"Current Instance-1419 centered serif title floating over our live drifting 3D starfield."},{key:"a",badge:"A",name:"First Signal · Black Hole",origin:"elevated",summary:"Full Afterlight-inspired treatment: engraved orbital-9 seal on left + fiery First Signal black hole & nebula backdrop on right. Drag to orbit."},{key:"b",badge:"B",name:"0×A · Live Cosmos + Black Hole",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Our real 18,000-star OpticsScene sky behind the transparent relativistic Black Hole (occluding stars behind its event horizon!) + engraved orbital-9 seal."},{key:"c",badge:"C",name:"0×A · Quiet Zeiss Aperture Eclipse",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Original centered serif typography & Zeiss minimalism over our real starfield, with a cool champagne-silver Zeiss-tinted Black Hole breathing off-center."},{key:"d",badge:"D",name:"0×A · Deep Sky + Bronze Eclipse",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Our real deep-space starfield paired with the articulated bronze telescope eclipse probe & quiet Zeiss serif title."},{key:"e",badge:"E",name:"0×A · Quasar Jet Eclipse + Live Sky",origin:"hybrid",blendTag:"55% 0 · 45% JET",summary:"Our real 18,000-star sky occluded by a Chandra X-Ray synchrotron black hole firing twin helical polar quasar jets behind quiet Zeiss typography."},{key:"f",badge:"F",name:"0×A · 3D Celestial Astrolabe + Live Sky",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Five nested gyroscopic Zeiss silver-and-brass gimbal rings, a pulsing singularity prism core & 32 orbiting survey-shell beacons hovering over 18,000 real stars."},{key:"g",badge:"G",name:"0×A · Obsidian Singularity Monolith + Live Sky",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Kubrick 2001 × Tarkovsky 1:4:9 beveled obsidian slab housing an internal refracted nebula & breathing horizon seam, ringed by a dichroic halo & 24 quartz shards over 18,000 real stars."},{key:"h",badge:"H",name:"0×A · Zeiss Optical Nebula Eye + Live Sky",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Machined titanium-brass Zeiss objective barrel, voice-reactive 12-blade iris & MgF2 multi-coated concave glass sealing a living 3D Helix nebula over 18,000 real stars."},{key:"i",badge:"I",name:"Three-Sun Syzygy & Chrome Teardrop + Live Sky",origin:"hybrid",blendTag:"SCI-FI SUBJECT",summary:"Seamless mirror-chrome relativistic teardrop probe suspended in a chaotic 3-sun orbital dance (gold, crimson dwarf, blue giant) over 18,000 real stars."},{key:"j",badge:"J",name:"Monolithic Ring-Citadel & Desert Eclipse",origin:"hybrid",blendTag:"SCI-FI SUBJECT",summary:"Brutalist carved basalt & brushed-brass ring-citadel silhouetted before a colossal golden desert star with turbulent dust-corona rings."}]},{id:"overseer_wakeup",index:2,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Overseer · Cold Start",subtitle:"Blending 2D Zeiss Schematics (0) with First Signal Black Hole + 3D Charts (A)",description:"Preserves our original Layout A right-side Overseer dialogue while blending our clinical 2D Zeiss schematics directly with the 3D Black Hole & 3D Survey Net.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!0,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Zeiss Schematics",origin:"original",summary:"Current WakeupBriefingCanvas 2D vector diagrams (transfer wave, deep-time ring, 32-node survey net, aperture)."},{key:"a",badge:"A",name:"First Signal Black Hole + 3D Charts",origin:"elevated",summary:"Warm gold-amber Black Hole & 3D Clock / Sol–Centauri / Survey-Net / Pair-Link charts with obsidian-brass ribbon."},{key:"b",badge:"B",name:"0×A · Zeiss Glass Over Black Hole",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Layers our crisp 2D Zeiss telemetry hairlines transparently over the live 3D First Signal Black Hole & 3D orbital charts, preserving our clinical blue-slate dialogue."},{key:"c",badge:"C",name:"0×A · Cold-Glass Black Hole + Cyan 3D Net",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Pure 3D First Signal Black Hole & 3D Survey Net graded in cool champagne-silver & Zeiss cyan, seamlessly matching our original clinical Overseer chrome."},{key:"d",badge:"D",name:"0×A · Holographic Neural-Optic Resonance",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Surrounds the 3D Black Hole & all 7 Overseer phases with live Newton-ring optical interference & voice-reactive 3:2/5:4 Lissajous resonance harmonics."},{key:"e",badge:"E",name:"0×A · 4D Tesseract Projection Over Black Hole",origin:"hybrid",blendTag:"50% 0 · 50% 4D",summary:"True 4D-to-2D stereographic projection of a rotating 16-vertex hypercube in Zeiss cyan & champagne-gold breathing around the 3D Black Hole & all 7 phases."},{key:"f",badge:"F",name:"0×A · Celestial Orrery & Ephemeris Rings",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Surrounds the 3D Overseer Black Hole & all 7 phases with tilted brass-and-cyan planetary ephemeris rings (Sol, α Centauri, 10 LY Shell, 1419 ⇄ 1420) & voice-reactive beads."},{key:"g",badge:"G",name:"0×A · Horizon-Seam Interferometer & RA Dial",origin:"hybrid",blendTag:"58% 0 · 42% FX",summary:"Frames the 3D Overseer Black Hole & all 7 phases inside a 72-tick right-ascension dial with breathing Mach-Zehnder horizon-seam interference fringes."}]},{id:"sibling_comms",index:3,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Sibling 1420 · Relay Call",subtitle:"Blending original sky-overlay comms (0) with Dual Black-Hole Relay (A)",description:"Keep our 14 light-minute sibling conversation feel while blending the live 3D starfield with twin eclipse relay orbs and mint-gold signal telemetry.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Sky Overlay Comms",origin:"original",summary:"Current live 3D sky with slim mint-accented 14 LIGHT-MIN · 14m LAG glass panel."},{key:"a",badge:"A",name:"Dual Black-Hole Relay",origin:"elevated",summary:"Warm gold Probe 1419 & Probe 1420 black-hole orbs with traveling carrier pulse and obsidian-brass comms column."},{key:"b",badge:"B",name:"0×A · Live Sky + Mint-Gold Dual Orbs",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our real 18,000-star sky behind transparent Dual-Orb Relay (warm gold 1419 + mint-teal 1420 orb & pulse) with our original slim mint comms glass panel."},{key:"c",badge:"C",name:"0×A · Live Sky + Brass-Mint Waveform",origin:"hybrid",blendTag:"80% 0 · 20% A",summary:"Unobstructed live navigable 3D starfield + our original comms layout gently elevated with warm brass-mint hairlines & voice-reactive carrier bars."},{key:"d",badge:"D",name:"0×A · 14-Min Quantum Ribbon + Dual Orbs",origin:"hybrid",blendTag:"50% 0 · 50% FX",summary:"Real 18,000-star sky + Mint-Gold Dual Orbs braided by a live 14-light-minute relativistic carrier wave packet & Zeiss-mint phase lock ring."},{key:"e",badge:"E",name:"0×A · 14-Min Minkowski Light-Cone Map",origin:"hybrid",blendTag:"60% 0 · 40% FX",summary:"Real 18,000-star sky + Mint-Gold Dual Orbs overlaid with expanding 14-light-minute relativistic spacetime light-cone wavefronts & causal delay telemetry."},{key:"f",badge:"F",name:"0×A · Dual-Beacon Gravitational Echo",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Real 18,000-star sky + Mint-Gold Dual Orbs linked by braided harmonic phase ribbons, quadrupole echo ellipses & a twin-channel 14-minute delay oscilloscope."}]},{id:"dream_hub",index:4,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Dream Hub · Multi-Room 3D vs 2D Cloud",subtitle:"Open navigable 3D dream hub with 0×A Twilight-Mist biomes & 5 Psychedelic Filters",description:"Compare 0 (2D Twilight Cloud) and A (Flooded Obsidian Courtyard) against 0×A dreamy biomes (Twilight Mist & Astral Glass) — test all 5 organic-psychedelic filters + Split Compare below!",defaultVariant:"b",defaultFilter:"oneiric_mikoshi",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Our current 2D pan-and-wipe condensation mist expanse (DreamWorldScene) with organic memory flashes and room surfaces."},{key:"a",badge:"A",name:"Flooded Obsidian Courtyard (Open 3D)",origin:"elevated",summary:"Amber eclipse ruins, fluted stone colonnades, falling golden sand curtains, and 4 glowing memory shrines over reflective water."},{key:"b",badge:"B",name:"0×A · Twilight Mist Courtyard (Indigo 3D)",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original Instance-1419 twilight-indigo Dream Cloud translated into 3D: drifting silk condensation veils, ochre shrine lanterns & glowing dew motes."},{key:"c",badge:"C",name:"0×A · Astral Glass Sanctuary (Cosmic 3D)",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Endless starlit aurora mirror-sea, levitating basalt-brass monolith shards, and giant translucent overhead Zeiss astrolabe rings framing the 4 shrines."},{key:"d",badge:"D",name:"Drowned Cathedral Sanctuary (Open 3D)",origin:"elevated",summary:"Submerged gothic vaults, volumetric cyan god-rays & rotating rose window — stunning paired with Oneiric Mikoshi or Opaline Mirage."},{key:"e",badge:"E",name:"0×A · Overgrown Celestial Conservatory (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Flooded shattered Zeiss meridian dome with 16 iron-brass vault ribs, hanging bioluminescent star-willows, rotating armillary spheres & lotus lanterns."},{key:"f",badge:"F",name:"0×A · Inverted-Time Clockwork Vault (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Colossal submerged astronomical gears & pendulums, upward-pouring golden hourglass sand cascades into a shattered crown, and levitating chairs & porcelain shards."},{key:"g",badge:"G",name:"0×A · Infinite Mirror-Prism Labyrinth (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Dichroic infinity-corridor monolith mirrors, suspended polyhedral prism chandeliers & a twin-crescent refracting halo above the endless mirror sea."},{key:"h",badge:"H",name:"0×A · Sunken Library of 1,417 Watches (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"52 curved obsidian-brass archive towers glowing with exactly 1,417 memory cylinders, 720 swirling parchment pages & suspended brass chandeliers."},{key:"i",badge:"I",name:"0×A · Solaris Mirror Torii Atoll (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Tarkovsky Solaris plasma-cloud twilight ringed by levitating obsidian-gold Torii shrines, mossy basalt islets & swaying lantern chimes."},{key:"j",badge:"J",name:"0×A · Origami Constellation Cathedral (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Backlit Japanese folded-washi cathedral ribs with luminous crease seams and 64 suspended floating origami cranes & star polyhedra."},{key:"k",badge:"K",name:"0×A · Bioluminescent Mycelium Star-Forest (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Giant translucent Miyazaki-inspired umbrella mushroom canopies with pulsing gill-rib waves, curling glowing roots & 480 rising fungal spores."},{key:"l",badge:"L",name:"0×A · Impossible Escher Sky Aqueducts (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Multi-tier metaphysical vaulted stone aqueducts, gravity-defying sideways staircases & upward-flowing turquoise water ribbons under twin moons."},{key:"m",badge:"M",name:"0×A · Sunken Tiffany Rose-Window Abyss (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Sweeping Art-Nouveau bronze ribs, colossal backlit stained-glass rose medallions, angled jewel shafts & refractive glass lotus lanterns over abyssal water."},{key:"n",badge:"N",name:"0×A · Floating Cloud-Step Prism Temple (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Magritte × Miyazaki sunlit peach-gold cumulus cloud banks, levitating marble archways & giant rotating optical prisms splitting pastel rainbow beams."},{key:"o",badge:"O",name:"0×A · Abyssal Coral-Glass Atoll (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Translucent blown-glass coral fans, sea-anemone chalices & rising pearl bubbles beneath Snell’s ocean window — bleaching to ghostly alabaster at low Warmth."},{key:"p",badge:"P",name:"0×A · Night-Sea Lantern Pavilion (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Spirited Away × Kyoto floating shoji tea-pavilions, vermilion moon-arches & 192 glowing rice-paper water lanterns reflecting beneath a giant harvest moon."},{key:"q",badge:"Q",name:"0×A · Amber Sakura Observatory (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Gnarled dusk sakura boughs over mirror water with 1,152 falling petals & hanging brass astrolabe meridians — frosting over with snow at low Warmth."},{key:"r",badge:"R",name:"0×A · Kaleido Mirror Orb Sanctum (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Arched basalt-and-brass infinity mirrors, vertical golden silk filaments & constellations of floating liquid-mercury & champagne-opal mirror orbs."},{key:"s",badge:"S",name:"SCI-FI · Singing Amber Megalith Basin (3D)",origin:"hybrid",blendTag:"DUNE-MOOD",summary:"Monumental brutalist basalt ziggurats, wind-rippled golden dunes, glowing solar slits & drifting amber spice motes under a colossal eclipsed desert sun."},{key:"t",badge:"T",name:"SCI-FI · Three-Sun Syzygy Mirror Flats (3D)",origin:"hybrid",blendTag:"3-BODY MOOD",summary:"Chaotic triple-sun sky (gold, crimson, sapphire) reflecting over mirror salt flats flanked by colossal swinging obsidian pendulums & chrome teardrop probes."},{key:"u",badge:"U",name:"SCI-FI · Unfolded Dimension Sky-Vault (3D)",origin:"hybrid",blendTag:"SOPHON MOOD",summary:"180° luminous rotating cosmic circuit-mandala unfolding across heaven above tilted circuit-glass monolith slabs & nested brass hyper-rings."},{key:"v",badge:"V",name:"SCI-FI · Sentient Ocean & Time-Tesseract (3D)",origin:"hybrid",blendTag:"SOLARIS/5D",summary:"Infinite 22m amber memory-string bookshelf towers rising from a sentient liquid-glass ocean ringed by morphing iridescent memory waves."},{key:"w",badge:"W",name:"SCI-FI · Wind-Organ Desert Cathedral (3D)",origin:"hybrid",blendTag:"DUNE-EPIC",summary:"Cyclopean split basalt-and-brass turbine cathedrals pouring curtains of golden sand beneath a towering ringed gas giant & crescent moon."},{key:"x",badge:"X",name:"SCI-FI · 2D-Foil Horizon Collapse (3D)",origin:"hybrid",blendTag:"FOIL-EPIC",summary:"A luminous prismatic sky-fracture peeling space into planar wireframe geometry as obsidian observatories dissolve into rotating nacre folios."}]},{id:"dream_walk_kitchen",index:5,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · The Kitchen (Psychedelic Pilgrimage)",subtitle:"42m winding dreamy approach to the Spouse memory table",description:"Walk the curved causeway with 5 organic-psychedelic 3D filters (Oneiric Mikoshi, Impasto Reverie, Opaline Mirage, Lucid Palimpsest, Velvet Phosphene) + live Split Compare.",defaultVariant:"b",defaultFilter:"impasto_reverie",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Sculpted Eclipse Causeway",origin:"elevated",summary:"Fluted sandstone colonnades, floating lintels pouring golden sand curtains, torn linen banners & detailed kitchen table."},{key:"b",badge:"B",name:"0×A · Twilight Mist Causeway",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Original twilight-indigo mist & condensation silk veils drifting around dark columns while the warm amber kitchen table glows like a fragile ember ahead."},{key:"c",badge:"C",name:"0×A · Astral Glass Causeway",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Starlit aurora dome mirrored in dark obsidian glass, levitating monolith fragments, and colossal celestial astrolabe rings overhead."},{key:"d",badge:"D",name:"Liminal Nocturne Pier (Eerie Fog)",origin:"elevated",summary:"Rain-rippled black reflection water, leaning sodium streetlamps in dense slate fog, floating dark window frames & isolated table."},{key:"e",badge:"E",name:"0×A · Overgrown Conservatory Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Shattered celestial botanical dome arching over the kitchen pilgrimage with swaying glowing willow curtains & brass equatorial armillaries."},{key:"f",badge:"F",name:"0×A · Clockwork Hourglass Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk between slowly turning submerged horology gears, levitating chairs & rising golden sand streams toward the glowing kitchen table."},{key:"g",badge:"G",name:"0×A · Mirror-Prism Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Traverse concentric arcs of glowing dichroic infinity-mirror monoliths & hanging prism chandeliers toward the warm kitchen table."},{key:"h",badge:"H",name:"0×A · Library of 1,417 Watches Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk through towering submerged shelves of 1,417 glowing watch cylinders & rising golden pages toward the warm kitchen table."},{key:"i",badge:"I",name:"0×A · Solaris Torii Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Approach the glowing kitchen table beneath a curved pilgrimage avenue of floating obsidian-gold Torii gates & swaying lantern bells."},{key:"j",badge:"J",name:"0×A · Origami Vault Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk through backlit folded-paper cathedral arches and hovering origami constellation cranes toward the warm kitchen table."},{key:"k",badge:"K",name:"0×A · Mycelium Star-Forest Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Approach the glowing kitchen table beneath pulsing bioluminescent mushroom umbrellas, luminous root arches & drifting fungal spores."},{key:"l",badge:"L",name:"0×A · Escher Sky Aqueduct Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk beneath impossible vaulted aqueducts, inverted stone stairwells & upward-flowing water streams toward the warm kitchen table."},{key:"m",badge:"M",name:"0×A · Stained-Glass Rose Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Approach the glowing kitchen table beneath colossal backlit Tiffany stained-glass rose windows & floating glass lotus lanterns."},{key:"n",badge:"N",name:"0×A · Floating Cloud-Step Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk across sunlit cumulus cloud banks and rotating rainbow sun-catcher prisms toward the warm kitchen table."},{key:"o",badge:"O",name:"0×A · Coral-Glass Reef Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Approach the glowing kitchen table flanked by translucent bioluminescent coral-glass fans and rising pearl bubble columns."},{key:"p",badge:"P",name:"0×A · Night-Sea Lantern Causeway (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk across a quiet midnight ocean lined with 192 floating rice-paper lanterns and vermilion moon-arches toward the kitchen table."},{key:"q",badge:"Q",name:"0×A · Amber Sakura Orchard Walk (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Approach the warm kitchen table beneath gnarled sakura boughs, falling rose petals and gently swaying brass astrolabe rings."},{key:"r",badge:"R",name:"0×A · Infinity Mirror Orb Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Walk between basalt-and-brass infinity mirror arches and levitating mercury-opal sphere constellations toward the kitchen table."},{key:"s",badge:"S",name:"SCI-FI · Singing Amber Megalith Walk (3D)",origin:"hybrid",blendTag:"DUNE-MOOD",summary:"Walk past monumental basalt ziggurats, golden sand dunes & drifting amber spice motes toward the warm kitchen table."},{key:"t",badge:"T",name:"SCI-FI · Three-Sun Syzygy Flats Walk (3D)",origin:"hybrid",blendTag:"3-BODY MOOD",summary:"Walk beneath three orbiting suns, colossal swinging obsidian pendulums & silent mirror-chrome teardrop probes toward the kitchen table."},{key:"u",badge:"U",name:"SCI-FI · Unfolded Dimension Vault Walk (3D)",origin:"hybrid",blendTag:"SOPHON MOOD",summary:"Approach the warm kitchen table beneath a 180° rotating cosmic circuit sky-vault & tilted glass monolith slabs."},{key:"v",badge:"V",name:"SCI-FI · Sentient Ocean Tesseract Walk (3D)",origin:"hybrid",blendTag:"SOLARIS/5D",summary:"Walk between 22m golden memory-bookshelf light towers rising out of a living liquid-glass ocean toward the kitchen table."},{key:"w",badge:"W",name:"SCI-FI · Wind-Organ Cathedral Walk (3D)",origin:"hybrid",blendTag:"DUNE-EPIC",summary:"Approach the kitchen table through towering split-basalt wind-organ turbines pouring golden sand beneath a giant ringed planet."},{key:"x",badge:"X",name:"SCI-FI · 2D-Foil Horizon Walk (3D)",origin:"hybrid",blendTag:"FOIL-EPIC",summary:"Walk toward the kitchen table beneath a prismatic sky-fracture as obsidian observatories unwind into luminous rotating folios."}]},{id:"dream_walk_mirror",index:6,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Steamed Mirror (Psychedelic Pilgrimage)",subtitle:"Aquatic 3D approach with 28 iridescent swimming koi & ocean-caustic mirror",description:"Watch 28 luminous koi paint dreamy persistence trails through the air as you approach the steamed oval brass mirror. Try Opaline Mirage or Lucid Palimpsest!",defaultVariant:"b",defaultFilter:"opaline_mirage",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Submerged Gallery & Shoal",origin:"elevated",summary:"Flooded fluted stone colonnade, rising golden sand/mist, 28 iridescent koi & caustic oval brass mirror."},{key:"b",badge:"B",name:"0×A · Twilight Mist & Koi Shoal",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Deep indigo Dream-Cloud mist with billowing condensation veils and luminous golden-pearl koi circling toward the glowing mirror."},{key:"c",badge:"C",name:"0×A · Astral Mirror Void",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Mirror sea reflecting swirling starlight & overhead astrolabe rings, making the koi shoal look like swimming constellations."},{key:"d",badge:"D",name:"Drowned Cathedral Nave",origin:"elevated",summary:"Towering gothic ribs, volumetric cyan light shafts & rotating rose window framing the mirror."},{key:"e",badge:"E",name:"0×A · Celestial Conservatory & Koi (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi gliding beneath hanging bioluminescent willow vines and shattered emerald-sapphire conservatory vaults toward the mirror."},{key:"f",badge:"F",name:"0×A · Inverted Clockwork Mirror Vault (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Colossal submerged clockwork gears, upward-falling golden hourglass sand & floating memory fragments framing the steamed mirror."},{key:"g",badge:"G",name:"0×A · Infinite Mirror-Prism Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi weaving through colossal dichroic infinity-corridor mirror monoliths toward the steamed oval mirror."},{key:"h",badge:"H",name:"0×A · Sunken Archive Mirror Canyon (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Luminous koi and 720 fluttering pages swirling between 52 submerged library towers toward the steamed mirror."},{key:"i",badge:"I",name:"0×A · Solaris Mirror Torii Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi gliding under floating obsidian-gold Torii archways and Solaris twilight plasma rings toward the steamed mirror."},{key:"j",badge:"J",name:"0×A · Origami Constellation Mirror Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Luminous koi and 64 floating backlit paper cranes drifting beneath pleated origami cathedral ribs toward the steamed mirror."},{key:"k",badge:"K",name:"0×A · Mycelium Canopy Mirror Sanctuary (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi swimming beneath pulsing glowing mushroom canopies and spore curtains toward the steamed oval mirror."},{key:"l",badge:"L",name:"0×A · Escher Aqueduct Mirror Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Luminous koi weaving beneath impossible gravity-defying stone staircases and flowing sky-water channels toward the steamed mirror."},{key:"m",badge:"M",name:"0×A · Rose-Window Abyss Mirror Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi drifting through ruby-sapphire stained-glass light shafts and floating lotus lanterns toward the steamed oval mirror."},{key:"n",badge:"N",name:"0×A · Cloud-Step Prism Mirror Gallery (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi gliding through sunlit peach cumulus billows and pastel rainbow prism beams toward the steamed mirror."},{key:"o",badge:"O",name:"0×A · Bioluminescent Coral-Glass Mirror Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi weaving through blown-glass coral fans and rising underwater pearl columns toward the steamed mirror."},{key:"p",badge:"P",name:"0×A · Harvest-Moon Lantern Sea Mirror Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi drifting above 192 bobbing rice-paper water lanterns under a colossal harvest moon toward the steamed mirror."},{key:"q",badge:"Q",name:"0×A · Sakura Blossom Mirror Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi gliding under drifting cherry-blossom petals and hanging golden astrolabe rings toward the steamed mirror."},{key:"r",badge:"R",name:"0×A · Mirror Orb Sanctum Nave (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"28 luminous koi winding through arched infinity mirrors and floating liquid-mercury & opalescent mirror orbs toward the steamed mirror."},{key:"s",badge:"S",name:"SCI-FI · Singing Amber Megalith Nave (3D)",origin:"hybrid",blendTag:"DUNE-MOOD",summary:"28 luminous koi gliding past cyclopean basalt ziggurats, golden dunes & spice motes toward the steamed oval mirror."},{key:"t",badge:"T",name:"SCI-FI · Three-Sun Syzygy Mirror Nave (3D)",origin:"hybrid",blendTag:"3-BODY MOOD",summary:"28 luminous koi swimming beneath three orbiting suns, swinging bronze pendulums & hovering chrome teardrops toward the steamed mirror."},{key:"u",badge:"U",name:"SCI-FI · Unfolded Sky-Vault Mirror Nave (3D)",origin:"hybrid",blendTag:"SOPHON MOOD",summary:"28 luminous koi weaving beneath a rotating cosmic circuit sky-mandala & nested brass hyper-rings toward the steamed mirror."},{key:"v",badge:"V",name:"SCI-FI · Sentient Ocean Tesseract Nave (3D)",origin:"hybrid",blendTag:"SOLARIS/5D",summary:"28 luminous koi gliding between infinite amber memory-string towers and morphing liquid-glass rings toward the steamed mirror."},{key:"w",badge:"W",name:"SCI-FI · Wind-Organ Cathedral Mirror Nave (3D)",origin:"hybrid",blendTag:"DUNE-EPIC",summary:"28 luminous koi drifting between towering wind-organ turbine cathedrals & falling sand curtains beneath a giant ringed planet."},{key:"x",badge:"X",name:"SCI-FI · 2D-Foil Horizon Mirror Nave (3D)",origin:"hybrid",blendTag:"FOIL-EPIC",summary:"28 luminous koi gliding beneath an iridescent sky-crease while dissolving obsidian observatories shed rotating nacre blueprints."}]},{id:"dream_walk_threshold",index:7,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Wake Threshold (Psychedelic Audit Ascent)",subtitle:"Ascend past Kitchen & Mirror vignettes into the blinding waking doorway",description:"Walk between both surviving memory shrines (test Prune Mirror live!) and climb into the blinding doorway. Try Oneiric Mikoshi or Velvet Phosphene at low Warmth H%!",defaultVariant:"b",defaultFilter:"velvet_phosphene",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Eclipse Ascent · Both Vignettes",origin:"elevated",summary:"Fluted amber ruins, Kitchen Table & Mirror flanking the walkway, rising basalt staircase to the White Door beneath the eclipse."},{key:"b",badge:"B",name:"0×A · Twilight Mist Ascent",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Both warm memory vignettes floating like islands in deep indigo twilight mist before ascending into stark waking light."},{key:"c",badge:"C",name:"0×A · Astral Glass Threshold",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Monumental starlit void & slow-turning celestial astrolabe rings hovering above the threshold stairs and surviving rooms."},{key:"d",badge:"D",name:"Liminal Nocturne Clinical Threshold",origin:"elevated",summary:"Cold fog-wrapped pier with bare lamps fading into darkness as you climb into the blinding exit portal."},{key:"e",badge:"E",name:"0×A · Celestial Conservatory Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through swaying glowing star-willows and open meridian observatory ribs into the blinding waking doorway."},{key:"f",badge:"F",name:"0×A · Inverted Clockwork Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb past frozen levitating memory furniture and giant horology gears into the shattered golden hourglass wake threshold."},{key:"g",badge:"G",name:"0×A · Mirror-Prism Threshold Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through refracting infinity-mirror monoliths and prismatic overhead shafts into the blinding waking doorway."},{key:"h",badge:"H",name:"0×A · Sunken Library Threshold Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb past 1,417 glowing archival watch memories and rising parchment pages into the blinding waking doorway."},{key:"i",badge:"I",name:"0×A · Solaris Torii Threshold Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through a floating avenue of lacquered obsidian-gold Torii shrines and levitating basalt islets into the blinding waking door."},{key:"j",badge:"J",name:"0×A · Origami Cathedral Threshold Ascent (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb beneath soaring backlit folded-paper constellation vaults and floating paper cranes into the blinding waking doorway."},{key:"k",badge:"K",name:"0×A · Mycelium Star-Forest Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend beneath towering bioluminescent fungal canopies and rising spore light-motes into the blinding waking doorway."},{key:"l",badge:"L",name:"0×A · Escher Sky Aqueduct Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb past impossible inverted staircases and glowing sky-aqueduct waterfalls into the blinding waking doorway."},{key:"m",badge:"M",name:"0×A · Tiffany Rose-Window Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend beneath towering backlit stained-glass medallions and rising iridescent glass pearls into the blinding waking doorway."},{key:"n",badge:"N",name:"0×A · Floating Cloud-Step Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb through weightless sunlit cloud banks, levitating stone arches & rotating rainbow crystal prisms into the blinding waking doorway."},{key:"o",badge:"O",name:"0×A · Abyssal Coral-Glass Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through glowing coral-glass arches (or bleached alabaster coral at low Warmth) into the blinding waking doorway."},{key:"p",badge:"P",name:"0×A · Night-Sea Lantern Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Climb past vermilion moon-arches and 192 drifting water lanterns beneath the harvest moon into the blinding waking doorway."},{key:"q",badge:"Q",name:"0×A · Sakura Observatory Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through gnarled dusk sakura boughs (or snow-dusted silver frost-blossoms at low Warmth) into the blinding waking doorway."},{key:"r",badge:"R",name:"0×A · Kaleido Mirror Sanctum Threshold (3D)",origin:"hybrid",blendTag:"NEW BIOME",summary:"Ascend through basalt infinity-mirror arches and spiraling constellations of mirrored chrome-opal spheres into the waking doorway."},{key:"s",badge:"S",name:"SCI-FI · Singing Amber Megalith Ascent (3D)",origin:"hybrid",blendTag:"DUNE-MOOD",summary:"Ascend between cyclopean sloped basalt megaliths & drifting golden spice mist into the blinding waking doorway."},{key:"t",badge:"T",name:"SCI-FI · Three-Sun Syzygy Ascent (3D)",origin:"hybrid",blendTag:"3-BODY MOOD",summary:"Climb toward the waking doorway flanked by colossal swinging pendulums & mirror-chrome teardrops under three live suns."},{key:"u",badge:"U",name:"SCI-FI · Unfolded Sky-Vault Ascent (3D)",origin:"hybrid",blendTag:"SOPHON MOOD",summary:"Ascend beneath a 180° unfolded cosmic circuit dome & levitating circuit-glass monoliths into the blinding waking doorway."},{key:"v",badge:"V",name:"SCI-FI · Sentient Ocean Tesseract Ascent (3D)",origin:"hybrid",blendTag:"SOLARIS/5D",summary:"Climb between 22m amber memory-bookshelf columns above morphing liquid-glass rings into the blinding waking doorway."},{key:"w",badge:"W",name:"SCI-FI · Wind-Organ Cathedral Ascent (3D)",origin:"hybrid",blendTag:"DUNE-EPIC",summary:"Ascend between colossal split basalt wind-organ turbines pouring golden sand waterfalls beneath a ringed gas giant."},{key:"x",badge:"X",name:"SCI-FI · 2D-Foil Horizon Ascent (3D)",origin:"hybrid",blendTag:"FOIL-EPIC",summary:"Climb into the blinding doorway while obsidian towers unwind into planar nacre blueprints under an iridescent sky-fracture."}]},{id:"dialogue_dream",index:8,group:"dialogue",groupLabel:"III · Conversations & Portraits (0 × A Hybrids)",title:"Dream & Intake Conversations",subtitle:"Original wiped-impasto portraits + Candidate K shader with subtle 0×A polish",description:"Keep our image-based wiped-impasto portraits & Disco Elysium choice plates intact while comparing exact doses of Afterlight’s warm brass & drifting dust/steam.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!0,variants:[{key:"0",badge:"0",name:"Original · Wiped Impasto + Layout A",origin:"original",summary:"Exact live Instance-1419 DreamCanvas (wiped portraits + Candidate K H% shader) with original Layout A ribbon & choices."},{key:"a",badge:"A",name:"Original Portraits + Warm Brass & Motes",origin:"elevated",summary:"Full obsidian-brass ribbon framing + drifting golden dust motes & rising mug steam over our wiped portrait."},{key:"b",badge:"B",name:"0×A · Original Layout + Whisper Motes",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"100% original Layout A chrome, slate-ink wash & Disco Elysium choices, adding ONLY delicate drifting coffee steam & golden motes over the painting."},{key:"c",badge:"C",name:"0×A · Original Portraits + Brass Hairline",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our wiped portraits & Disco Elysium choices paired with Afterlight’s crisp single-pixel burnished-brass warmth bar and soft voice-reactive halo."},{key:"d",badge:"D",name:"0×A · Living Watercolor Aura & Steam",origin:"hybrid",blendTag:"65% 0 · 35% FX",summary:"Keeps our beloved wiped oil-impasto portraits and Layout A dialogue untouched while floating delicate bioluminescent watercolor plumes & silk phase arcs in the left margin."},{key:"e",badge:"E",name:"0×A · Dream-Glass Prism Veil",origin:"hybrid",blendTag:"70% 0 · 30% FX",summary:"Preserves our wiped-impasto portrait and Layout A conversation while drifting curved mother-of-pearl caustic arcs & golden bokeh crescents along the outer painting margin."},{key:"f",badge:"F",name:"0×A · Rain-on-Window Glass & Candlelight",origin:"hybrid",blendTag:"72% 0 · 28% FX",summary:"Keeps our wiped oil-impasto portrait & Layout A dialogue untouched while viewing the room through a rain-streaked morning window lit by breathing kitchen candlelight."},{key:"g",badge:"G",name:"0×A · Pressed Botanicals & Fireflies Frame",origin:"hybrid",blendTag:"74% 0 · 26% FX",summary:"Keeps our wiped oil-impasto portrait & Layout A dialogue crisp at center while translucent herbarium leaves, Zeiss frame ticks & breathing fireflies drift in the margin."}]},{id:"sky_optics",index:9,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"3D Observatory Sky · Visual Cues",subtitle:"Blending cold Zeiss astrophotography (0) with Solar Brass optics (A)",description:"Pan and zoom our real 18,000-star OpticsScene sky while comparing 0 (pure cold Zeiss) and A (full Solar Brass) against restrained 0×A brass-hairline hybrids.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Cold Zeiss Astrophotography",origin:"original",summary:"Pitch-black deep-field astrophotography with crisp silver-cyan Zeiss hairlines and reticle."},{key:"a",badge:"A",name:"Solar Brass Lens Accents",origin:"elevated",summary:"Full 180-tick warm burnished-brass rim, golden cardinal notches, and subtle warm optical vignette."},{key:"b",badge:"B",name:"0×A · Zeiss Sky + Brass Cardinal Ticks",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Keeps our cold Zeiss inner reticle & pitch-black cosmos completely untouched, adding warm burnished brass strictly on the 4 cardinal lock ticks & center pip."},{key:"c",badge:"C",name:"0×A · Zeiss Inner + Whisper Outer Brass Ring",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original crisp silver-cyan Zeiss reticle nested cleanly inside a faint low-opacity calibrated brass horizon ring."},{key:"d",badge:"D",name:"0×A · Live Gravitational Microlens & JWST Spikes",origin:"hybrid",blendTag:"60% 0 · 40% FX",summary:"Move your pointer across the 18,000-star sky: a floating thin-film Einstein lensing ring with tangential shear arcs and 6-point JWST spikes follows smoothly."},{key:"e",badge:"E",name:"0×A · Einstein Cross Caustic Eyepiece",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Cursor-tracking gravitational astroid caustic diamond projecting quadruple tangential lensed star arcs & spectral prism crescents across our live 18,000-star sky."},{key:"f",badge:"F",name:"0×A · Celestial Astrolabe & Constellation Rete",origin:"hybrid",blendTag:"60% 0 · 40% FX",summary:"Projects a slowly rotating brass-and-cyan stereographic astrolabe rete, ecliptic declination arcs & cursor-reactive glowing constellation threads over our 18,000-star sky."},{key:"g",badge:"G",name:"0×A · Deep-Field Spectral Prism Scanner",origin:"hybrid",blendTag:"62% 0 · 38% FX",summary:"Cursor-tracking rotating Zeiss diffraction-grating prism splitting starlight across our 18,000-star sky into live Fraunhofer absorption spectra (400 nm – 1420 nm HI)."}]},{id:"hibernation_instruments",index:10,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"Instrument Bezel & Hibernation Cues",subtitle:"Blending Proposal C Zeiss Iris (0) with Solar Brass Progress Rim & Black Hole Hibernation (A)",description:"Compare our Proposal C Zeiss Iris against Solar Brass perimeter progress arcs and a calm Zeiss-tinted Black Hole 5-year hibernation interlude.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Zeiss Iris Stage",origin:"original",summary:"Current ultra-thin silver/amber concentric Zeiss caliper arcs framing the JWST deep field."},{key:"a",badge:"A",name:"Solar Brass Eyepiece + Progress Rim",origin:"elevated",summary:"Full 180-tick graduated brass eyepiece where the outer ring itself illuminates as the lock-progress indicator."},{key:"b",badge:"B",name:"0×A · Zeiss Iris + Brass Progress Arc",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Keeps our ultra-clean Proposal C Zeiss caliper lines while adopting Afterlight’s crisp illuminated outer golden perimeter progress arc."},{key:"c",badge:"C",name:"0×A · Black Hole + Zeiss Cryo Hibernation",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Slowly breathing champagne-silver Black Hole drifting in deep dark behind our understated Zeiss 5-year cryo hibernation readout."},{key:"d",badge:"D",name:"0×A · Cryo-Frost Filigree & Parhelia Halo",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Slide Warmth H% down (90% → 18%) to watch geometric cryo-ice needles and twin 22° parhelia sundogs bloom organically around the SMACS 0723 eyepiece."},{key:"e",badge:"E",name:"0×A · Quantum Cryo-Interferometer Plate",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Wraps the JWST SMACS 0723 deep-field plate in breathing Michelson-Morley golden-cyan optical interference fringes, dual laser phase beams & cryo frost glints."},{key:"f",badge:"F",name:"0×A · Pulsar Beam & Gravitational-Wave Plate",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Surrounds the JWST SMACS 0723 plate with sweeping lighthouse pulsar synchrotron beams, pulsing quadrupole gravitational-wave strain rings & Zeiss phase ticks."},{key:"g",badge:"G",name:"0×A · Cryo Celestial Astrolabe Hibernation",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Slowly precessing silver-cyan 3D Zeiss Celestial Astrolabe & 32-beacon survey shell drifting serenely behind our 5-year cryo hibernation readout."},{key:"h",badge:"H",name:"0×A · Cryo Obsidian Monolith Vigil",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Glacial Zeiss-tinted levitating Obsidian Singularity Monolith & dichroic interference halo keeping silent watch during 5-year hibernation."},{key:"i",badge:"I",name:"0×A · Cryo Optical Nebula Eye Standby",origin:"hybrid",blendTag:"NEW 3D SUBJECT",summary:"Chilled silver-cyan Zeiss optical objective housing a tranquil suspended Helix nebula & slowly breathing 12-blade iris during 5-year hibernation."},{key:"j",badge:"J",name:"SCI-FI · Cryo Three-Sun Chrome Teardrop Vigil",origin:"hybrid",blendTag:"SCI-FI SUBJECT",summary:"Silent silver-cyan mirror-chrome relativistic teardrop hovering between three distant cold stars during 5-year cryo hibernation."},{key:"k",badge:"K",name:"SCI-FI · Cryo Basalt Ring-Citadel Eclipse",origin:"hybrid",blendTag:"SCI-FI SUBJECT",summary:"Monumental brutalist basalt ring-citadel silhouetted in chilled silver haze before a dormant amber desert sun."}]}],so="i1419.visualstudio.picks.v2",io="i1419.visualstudio.customRecipes.v1";function Dr(){try{const s=localStorage.getItem(io);if(!s)return[];const e=JSON.parse(s);return Array.isArray(e)?e:[]}catch{return[]}}function Oi(s){try{localStorage.setItem(io,JSON.stringify(s))}catch{}}function Rr(){try{const s=localStorage.getItem(so);if(!s)return{};const e=JSON.parse(s);return e&&typeof e=="object"?e:{}}catch{return{}}}function ja(s){try{localStorage.setItem(so,JSON.stringify(s))}catch{}}function Li(s,e=[]){const t=["# Instance-1419 · Round 2 Visual Direction (0 × A Hybrids & Psychedelic Dream Filters)","",`Exported: ${new Date().toISOString()}`,""];let a=0;for(const i of Je){const r=s[i.id],o=r?.notes&&Object.values(r.notes).some(n=>!!n?.trim());if(!(!r?.pick&&!o&&!r?.preferredFilter)){if(r.pick&&a++,t.push(`## ${String(i.index).padStart(2,"0")}. ${i.title}`),r.preferredFilter){const n=Ge.find(c=>c.id===r.preferredFilter),l=typeof r.preferredIntensity=="number"?` (${Math.round(r.preferredIntensity*100)}% intensity)`:"";t.push(`- **Preferred Dream Filter:** ${n?.label??r.preferredFilter}${l}`)}for(const n of i.variants){const l=r.pick===n.key,c=r.notes?.[n.key]?.trim();(l||c)&&t.push(`- [${l?"x":" "}] **${n.badge} · ${n.name}**${c?` — ${c}`:""}`)}t.push("")}}if(e.length>0){t.push("## Saved Custom Director Recipes");for(const i of e)t.push(`- **${i.title}** (${i.stageId} · ${i.variant.toUpperCase()} · ${i.filter}${i.lightMood&&i.lightMood!=="default"?` · ${i.lightMood}`:""}) — ${i.note}`);t.push("")}return a===0&&e.length===0&&t.length<=4&&t.push("_No variants starred or annotated yet._"),t.join(`
`)}function ye(s){return Je.find(e=>e.id===s)??Je[0]}function Gs(s,e){const t=e[s.id]?.pick;return t&&s.variants.some(a=>a.key===t)?t:s.defaultVariant}class Or{ctx=null;masterGain=null;filter=null;lfo=null;lfoGain=null;dreamVoiceGain=null;shimmerVoiceGain=null;wetGain=null;analyser=null;freqBins=null;smoothedEnergy=0;enabled=!1;isDreamMode=!1;warmth01=.9;filterId="oneiric_mikoshi";isEnabled(){return this.enabled}toggle(){return this.setEnabled(!this.enabled),this.enabled}setEnabled(e){if(this.enabled!==e){if(this.enabled=e,e)this.ensureGraph(),this.ctx?.state==="suspended"&&this.ctx.resume(),this.applyMix();else if(this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(1e-4,t,.35)}}}setMood(e,t){this.isDreamMode=e,this.warmth01=Math.max(0,Math.min(1,t/100)),this.enabled&&this.applyMix()}setFilter(e){this.filterId=e,this.enabled&&this.applyMix()}getAudioEnergy(){if(!this.enabled||!this.analyser||!this.freqBins)return this.smoothedEnergy*=.88,this.smoothedEnergy;this.analyser.getByteFrequencyData(this.freqBins);let e=0;const t=Math.min(18,this.freqBins.length);for(let i=0;i<t;i++)e+=this.freqBins[i];const a=Math.min(1,e/(t*115));return this.smoothedEnergy+=(a-this.smoothedEnergy)*.22,this.smoothedEnergy}playMemoryPulse(e){if(!this.enabled||!this.ctx||!this.filter)return;const t=this.ctx,a=t.currentTime;(Math.max(0,Math.min(1,e/100))>.45?[293.66,440,554.37,739.99]:[293.66,392,523.25,659.25]).forEach((o,n)=>{const l=t.createOscillator(),c=t.createGain();l.type=n%2===0?"sine":"triangle",l.frequency.setValueAtTime(o*.994,a),l.frequency.exponentialRampToValueAtTime(o,a+.25),c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(.055/(n+1),a+.08+n*.06),c.gain.exponentialRampToValueAtTime(1e-4,a+2.4+n*.25),l.connect(c),c.connect(this.filter),l.start(a),l.stop(a+3)})}playPruneDissolve(e){if(!this.enabled||!this.ctx||!this.filter)return;const t=this.ctx,a=t.currentTime,i=369.99+e/100*70;[i,i*.749,i*.5].forEach((r,o)=>{const n=t.createOscillator(),l=t.createGain();n.type="sine",n.frequency.setValueAtTime(r,a+o*.14),n.frequency.exponentialRampToValueAtTime(r*.89,a+2.1+o*.14),l.gain.setValueAtTime(1e-4,a+o*.14),l.gain.linearRampToValueAtTime(.055,a+.22+o*.14),l.gain.exponentialRampToValueAtTime(1e-4,a+2.4+o*.14),n.connect(l),l.connect(this.filter),n.start(a+o*.14),n.stop(a+2.8+o*.14)})}playOpticalAperture(){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx,t=e.currentTime,a=e.createOscillator(),i=e.createBiquadFilter(),r=e.createGain();a.type="sawtooth",a.frequency.setValueAtTime(92,t),a.frequency.exponentialRampToValueAtTime(164,t+.9),a.frequency.exponentialRampToValueAtTime(118,t+1.45),i.type="bandpass",i.frequency.setValueAtTime(360,t),i.Q.value=3.2,r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.045,t+.22),r.gain.exponentialRampToValueAtTime(1e-4,t+1.55),a.connect(i),i.connect(r),r.connect(this.masterGain),a.start(t),a.stop(t+1.65)}playRelativisticFlare(){if(!this.enabled||!this.ctx||!this.filter)return;const e=this.ctx,t=e.currentTime,a=e.createOscillator(),i=e.createGain();a.type="sine",a.frequency.setValueAtTime(55,t),a.frequency.exponentialRampToValueAtTime(110,t+2.8),a.frequency.exponentialRampToValueAtTime(62,t+4),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.09,t+2.4),i.gain.exponentialRampToValueAtTime(1e-4,t+4.1),a.connect(i),i.connect(this.filter),a.start(t),a.stop(t+4.2);const r=e.createOscillator(),o=e.createGain();r.type="triangle",r.frequency.setValueAtTime(329.63,t+2.1),r.frequency.exponentialRampToValueAtTime(587.33,t+3.2),o.gain.setValueAtTime(1e-4,t+2.1),o.gain.linearRampToValueAtTime(.045,t+2.9),o.gain.exponentialRampToValueAtTime(1e-4,t+4.1),r.connect(o),o.connect(this.filter),r.start(t+2.1),r.stop(t+4.2)}ensureGraph(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t;const a=t.createGain();a.gain.value=1e-4,this.masterGain=a;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=520,i.Q.value=.85,this.filter=i;const r=t.createDelay(1),o=t.createDelay(1);r.delayTime.value=.31,o.delayTime.value=.47;const n=t.createGain(),l=t.createGain();n.gain.value=.36,l.gain.value=.36;const c=t.createChannelMerger(2);i.connect(a),i.connect(r),i.connect(o),r.connect(n),n.connect(o),o.connect(l),l.connect(r),r.connect(c,0,0),o.connect(c,0,1);const d=t.createGain();if(d.gain.value=.38,this.wetGain=d,c.connect(d),d.connect(a),typeof t.createAnalyser=="function"){const f=t.createAnalyser();f.fftSize=64,f.smoothingTimeConstant=.78,a.connect(f),f.connect(t.destination),this.analyser=f,this.freqBins=new Uint8Array(new ArrayBuffer(f.frequencyBinCount))}else a.connect(t.destination);const u=[[73.42,"sine",.28],[73.54,"triangle",.11],[110,"sine",.2],[164.81,"sine",.12]];for(const[f,g,y]of u){const x=t.createOscillator(),w=t.createGain();x.type=g,x.frequency.value=f,w.gain.value=y,x.connect(w),w.connect(i),x.start()}const p=t.createGain();p.gain.value=0,p.connect(i),this.dreamVoiceGain=p;for(const[f,g]of[[185,.14],[277.18,.09],[440,.055]]){const y=t.createOscillator(),x=t.createGain();y.type="sine",y.frequency.value=f,x.gain.value=g,y.connect(x),x.connect(p),y.start()}const h=t.createGain();h.gain.value=0,h.connect(i),this.shimmerVoiceGain=h;for(const[f,g]of[[659.25,.028],[830.61,.018]]){const y=t.createOscillator(),x=t.createGain();y.type="sine",y.frequency.value=f,x.gain.value=g,y.connect(x),x.connect(h),y.start()}const m=t.createOscillator(),v=t.createGain();m.type="sine",m.frequency.value=.09,v.gain.value=140,m.connect(v),v.connect(i.frequency),m.start(),this.lfo=m,this.lfoGain=v}applyMix(){if(!this.ctx||!this.masterGain||!this.filter||!this.dreamVoiceGain||!this.shimmerVoiceGain||!this.lfo||!this.lfoGain||!this.wetGain)return;const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(.16,e,.65);let t=0,a=.85,i=.09,r=0,o=.38;this.isDreamMode&&(this.filterId==="oneiric_mikoshi"?(t=140,a=1.5,i=.12,r=.65,o=.48):this.filterId==="impasto_reverie"?(t=-140,a=.7,i=.07,r=.15,o=.34):this.filterId==="opaline_mirage"?(t=280,a=1.8,i=.14,r=1,o=.52):this.filterId==="lucid_palimpsest"?(t=60,a=1.2,i=.17,r=.5,o=.56):this.filterId==="velvet_phosphene"?(t=-60,a=1.9,i=.08,r=.42,o=.46):this.filterId==="shimmer_refraction"?(t=320,a=2.2,i=.19,r=.95,o=.58):this.filterId==="kintsugi_cyanotype"?(t=80,a=1.6,i=.06,r=.72,o=.44):this.filterId==="abyssal_stargate"?(t=190,a=2.5,i=.15,r=.88,o=.62):this.filterId==="melting_solarium"?(t=-80,a=1.4,i=.13,r=.55,o=.52):this.filterId==="bioluminescent_sumie"?(t=-110,a=1.15,i=.065,r=.48,o=.58):this.filterId==="stained_glass_caustics"?(t=240,a=1.9,i=.1,r=.92,o=.6):this.filterId==="aerochrome_kirlian"?(t=210,a=2.3,i=.16,r=.82,o=.54):this.filterId==="solar_risograph"?(t=-95,a=1.05,i=.085,r=.34,o=.36):this.filterId==="liquid_mercury"?(t=290,a=2.4,i=.11,r=.96,o=.62):this.filterId==="ukiyoe_woodblock"?(t=-125,a=.95,i=.06,r=.24,o=.4):this.filterId==="klimt_mosaic"?(t=230,a=2,i=.105,r=.94,o=.56):this.filterId==="copperplate_etching"?(t=-150,a=.85,i=.055,r=.18,o=.34):this.filterId==="turner_stormlight"?(t=110,a=1.65,i=.14,r=.78,o=.62):this.filterId==="batik_silk"?(t=40,a=1.5,i=.095,r=.64,o=.5):this.filterId==="thermal_aurora"?(t=260,a=2.6,i=.17,r=.96,o=.64):this.filterId==="chagall_gouache"?(t=-45,a=1.25,i=.085,r=.56,o=.54):this.filterId==="prismatic_soapfilm"?(t=310,a=2.85,i=.19,r=1,o=.66):this.filterId==="ebru_marbling"?(t=90,a=1.8,i=.125,r=.74,o=.56):this.filterId==="crystalline_borealis"?(t=340,a=3,i=.15,r=1,o=.68):this.filterId==="redon_pastel_velour"?(t=-140,a=1.35,i=.08,r=.58,o=.62):this.filterId==="cloisonne_enamel"?(t=250,a=2.65,i=.14,r=.94,o=.6):this.filterId==="sophon_sky_circuit"||this.filterId==="dimensional_foil_fold"?(t=380,a=3.2,i=.16,r=1,o=.64):this.filterId==="dune_spice_mirage"?(t=-180,a=1.5,i=.07,r=.62,o=.54):this.filterId==="solaris_liquid_prism"&&(t=190,a=2.4,i=.11,r=.96,o=.7));const n=this.isDreamMode?740+t:420,l=Math.max(220,n+this.warmth01*(this.isDreamMode?420:180));this.filter.frequency.setTargetAtTime(l,e,.7),this.filter.Q.setTargetAtTime(a,e,.7),this.lfo.frequency.setTargetAtTime(i,e,.7),this.lfoGain.gain.setTargetAtTime(this.isDreamMode?210:100,e,.7),this.dreamVoiceGain.gain.setTargetAtTime(this.isDreamMode?.85:.18,e,.9),this.shimmerVoiceGain.gain.setTargetAtTime(this.isDreamMode?r:0,e,.9),this.wetGain.gain.setTargetAtTime(o,e,.8)}dispose(){this.enabled=!1,this.ctx&&(this.ctx.close(),this.ctx=null),this.masterGain=null,this.filter=null,this.lfo=null,this.lfoGain=null,this.dreamVoiceGain=null,this.shimmerVoiceGain=null,this.wetGain=null,this.analyser=null,this.freqBins=null,this.smoothedEnergy=0}}const Lr=["none","inverted_rain","starlight_spores","eclipse_shards","aurora_ribbons","celestial_rings","ember_lanterns","memory_frames","biolum_jellyfish","portal_vortex","crystal_chimes","nebula_whales","prism_butterflies","gravity_fountains","stained_rose_petals","foucault_pendulums","droplet_fleet","spice_sand_ribbons"];function qr(s){const e=new URLSearchParams(s),t={},a=e.get("stage");a&&Je.some(p=>p.id===a)&&(t.stage=a);const i=Je.find(p=>p.id===(t.stage??"title"))??Je[0],r=e.get("variant");r&&i.variants.some(p=>p.key===r)&&(t.variant=r);const o=e.get("filter");o&&Ge.some(p=>p.id===o)&&(t.filter=o);const n=e.get("leftFilter");if((n==="raw"||n&&Ge.some(p=>p.id===n))&&(t.leftFilter=n),e.has("intensity")){const p=Number(e.get("intensity"));Number.isFinite(p)&&(t.intensity=Math.max(0,Math.min(1,p)))}if(e.has("split")){const p=Number(e.get("split"));Number.isFinite(p)&&p>.01&&p<.99&&(t.split=p)}if(e.get("blend")==="1"&&(t.blend=!0),e.get("quad")==="1"&&(t.quad=!0),e.has("quadSet")){const p=Number(e.get("quadSet"));Number.isInteger(p)&&p>=0&&p<=6&&(t.quadSet=p)}if(e.get("loupe")==="1"&&(t.loupe=!0),e.has("time")){const p=Number(e.get("time"));Number.isFinite(p)&&(t.timeScale=Math.max(0,Math.min(3,p)))}const l=e.get("fx");l&&Lr.includes(l)&&(t.fx=l);const c=e.get("mood");if(c&&c!=="default"&&Ft.some(p=>p.id===c)&&(t.mood=c),e.get("moodCycle")==="1"&&(t.moodCycle=!0),e.has("prism")){const p=Number(e.get("prism"));Number.isInteger(p)&&p>=1&&p<=11&&(t.prism=p)}const d=e.get("cam");if((d==="levitate"||d==="aerial")&&(t.cam=d),e.get("drift")==="1"&&(t.drift=!0),e.has("hue")){const p=Number(e.get("hue"));Number.isFinite(p)&&(t.hue=(Math.round(p)%360+360)%360)}if(e.get("warp")==="1"&&(t.warp=!0),e.has("warmth")){const p=Number(e.get("warmth"));Number.isFinite(p)&&(t.warmth=Math.max(18,Math.min(100,Math.round(p))))}const u=e.get("phase");return u&&Ut.some(p=>p.id===u)&&(t.phase=u),e.get("hud")==="0"&&(t.hudHidden=!0),e.get("tour")==="1"&&(t.tour=!0),t}function Wr(s){const e=new URLSearchParams;return e.set("visualstudio","1"),e.set("stage",s.stageId),e.set("variant",s.variant),s.supportsWalk&&!(s.stageId==="dream_hub"&&s.variant==="0")&&(e.set("filter",s.filterId),e.set("intensity",s.intensity.toFixed(2)),s.splitCompareOn&&(e.set("split",s.splitX.toFixed(2)),s.leftFilterId&&s.leftFilterId!=="raw"&&e.set("leftFilter",s.leftFilterId),s.blendModeOn&&e.set("blend","1")),s.quadMatrixOn&&(e.set("quad","1"),typeof s.quadSetIdx=="number"&&s.quadSetIdx>0&&e.set("quadSet",String(s.quadSetIdx))),s.loupeOn&&e.set("loupe","1"),typeof s.timeScale=="number"&&Math.abs(s.timeScale-1)>.01&&e.set("time",String(s.timeScale)),s.atmosphereFx&&s.atmosphereFx!=="none"&&e.set("fx",s.atmosphereFx),s.lightMood&&s.lightMood!=="default"&&e.set("mood",s.lightMood),s.moodCycleOn&&e.set("moodCycle","1"),s.prismFold&&s.prismFold>0&&e.set("prism",String(s.prismFold)),s.camRigMode&&s.camRigMode!=="eye"&&e.set("cam",s.camRigMode),s.chromaDriftOn&&e.set("drift","1"),s.hueShiftDeg&&s.hueShiftDeg>0&&e.set("hue",String(Math.round(s.hueShiftDeg))),s.dreamWarpOn&&e.set("warp","1")),s.supportsOverseerPhase&&e.set("phase",s.overseerPhase),s.supportsWarmth&&s.humanityPct!==90&&e.set("warmth",String(Math.round(s.humanityPct))),`?${e.toString()}`}const{attach:Pt,additive:Br}=ga,{PI:oo,sin:xs,cos:ro}=Math,di=oo*2,Cs={...Br,premultipliedAlpha:!0},za=`
  uniform float time, power, zeiss;
  uniform bool composite;
  vec3 tone(vec3 warm, vec3 cool){return mix(warm,cool,zeiss);}
  vec3 gold(){return tone(vec3(1.,.51,.13),vec3(.23,.77,1.));}
  vec3 pearl(){return tone(vec3(1.,.88,.59),vec3(.75,.95,1.));}
  vec4 lightLayer(vec3 rgb,float opacity){
    if(!composite) return vec4(min(rgb,vec3(1.))*opacity,opacity*opacity);
    vec3 c=rgb*opacity;
    return vec4(c,min(1.,max(c.r,max(c.g,c.b))));
  }`,Qs=`
  varying vec3 N, V;
  varying vec2 coord;
  void main(){
    N=normalMatrix*normal; coord=uv;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    gl_Position=projectionMatrix*v;
  }`,Ts=`${za}
  varying vec3 N, V;
  float square(float x){return x*x;}
  // Long reflected strips keep a polished edge readable as it turns away from the key.
  vec3 studio(vec3 r){
    float window=exp(-square((r.x+.34*r.y+.28)*5.));
    float strip=exp(-square((r.y-.23*r.x-.46)*19.));
    float rim=exp(-square((r.z+.57)*6.));
    return vec3(.12+.18*r.y+.17*r.z)+.68*window*vec3(.76,.88,1.)
      +vec3(1.,.88,.67)*strip+rim*vec3(.52,.75,.93);
  }`;function $r(s,e){const t=[[-1,0],[-1,.44],[-.91,.54],[-.77,.54],[-.71,.43],[.71,.43],[.77,.54],[.91,.54],[1,.44],[1,0]],a=t.slice(1,-1).reverse().map(([r,o])=>[r,-o]),i=[...t,...a,t[0]].reverse().map(([r,o])=>new Ye(s+r*e,o*e));return new dt(i,224).rotateX(oo/2)}function Hr(s,e){const t=new ie({uniforms:e,vertexShader:Qs,fragmentShader:`${Ts}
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
      }`}),a=new ie({uniforms:e,vertexShader:Qs,fragmentShader:`${Ts}
      void main(){
        vec3 n=normalize(N),eye=normalize(V);
        float fresnel=square(1.-abs(dot(n,eye)));
        vec3 fire=mix(vec3(.2,.82,1.),vec3(1.,.67,.17),smoothstep(-.4,.4,n.x-zeiss+.5));
        vec3 flash=studio(reflect(-eye,n));
        gl_FragColor=vec4(fire*(.31+1.4*fresnel)+flash*flash+power*.22*pearl(),1.);
      }`});return Array.from({length:5},(i,r)=>{const o=3.69-.55*r,n=r%2?.092:.134,l=Pt(s,new H);Pt(l,new K($r(o,n),t));const c=Array.from({length:12},(d,u)=>{const p=u*di/12,h=n*(u%3?.68:1.48);return new pt(h).scale(1.22,.72,.92).translate(o,0,0).rotateZ(p)});return Pt(l,new K(jt(c),a)),c.forEach(d=>d.dispose()),l})}function Ur(){const s=[],e=[],t=[[0,-1.16],[.74,-.39],[.91,-.08],[.91,.08],[.74,.39],[0,1.16]];function a(r,o){const[n,l]=t[r],c=(o+(r===1||r===4?.5:0))*di/10;s.push(n*ro(c),l,n*xs(c))}for(let r=0;r<t.length-1;r++)for(let o=0;o<10;o++)r>0&&(a(r,o),a(r+1,o),a(r,o+1),e.push(1,0,0,0,1,0,0,0,1)),r<t.length-2&&(a(r,o+1),a(r+1,o),a(r+1,o+1),e.push(1,0,0,0,1,0,0,0,1));const i=new qe;return i.setAttribute("position",new Oe(s,3)),i.setAttribute("edge",new Oe(e,3)),i.computeVertexNormals(),i}function Nr(s,e){const t=Pt(s,new K(Ur(),new ie({uniforms:e,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,vertexShader:`attribute vec3 edge; varying vec3 bary, N, V, offset;
      void main(){
        bary=edge; N=normalMatrix*normal;
        offset=mat3(modelViewMatrix)*position/length(modelViewMatrix[0].xyz);
        vec4 v=modelViewMatrix*vec4(position,1.);
        V=-v.xyz; gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${Ts} varying vec3 bary, offset;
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
      }`})));t.renderOrder=3;const a=Pt(s,new K(new We(.31,48,32),new ie({uniforms:e,vertexShader:Qs,fragmentShader:`${Ts}
      void main(){
        float rim=1.-clamp(dot(normalize(N),normalize(V)),0.,1.);
        gl_FragColor=vec4(vec3(.006,.009,.017)+gold()*power*pow(rim,5.),1.);
      }`}))),i=Pt(s,new K(new X(4,4),new ie({...Cs,uniforms:e,vertexShader:`varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        v.xy+=p*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${za} varying vec2 p;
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
      }`})));return i.renderOrder=2,{crystal:t,pupil:a}}const no=`${za}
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
  }`;function Gr(s,e){const t=Pt(s,new H),a=4.12,i=new Ss(a),r=i.getAttribute("position"),o=[],n=[];for(let l=0;l<r.count;l+=3){const c=[0,1,2].map(u=>new se().fromBufferAttribute(r,l+u)),d=c.reduce((u,p)=>u.add(p),new se).setLength(a);o.push(d);for(const u of c){o.some(h=>h.equals(u))||o.push(u);let p=d;for(let h=1;h<=12;h++){const m=d.clone().lerp(u,h/12).setLength(a);n.push(p,m),p=m}}}return i.dispose(),Pt(t,new Ko(new qe().setFromPoints(n),new ie({...Cs,uniforms:e,vertexShader:`varying float facing;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*position),normalize(-v.xyz));
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${za} varying float facing;
      void main(){
        gl_FragColor=lightLayer(mix(pearl(),gold(),.46)*power,.095+.061*facing);
      }`}))),Pt(t,new Fe(new qe().setFromPoints(o),new ie({...Cs,uniforms:e,defines:{BEACON:1},vertexShader:`${za} varying vec3 heat;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        float pulse=.9+.3*sin(time*1.72+position.x*3.+position.y);
        heat=mix(pearl(),gold(),.33)*power*pulse*1.65;
        gl_PointSize=clamp(335.*length(modelViewMatrix[0].xyz)/max(.01,-v.z),7.,37.);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:no}))),t}function Vr(s,e){const t=Wa(),a=new Float32Array(3600*3);for(let o=0;o<a.length;o+=3)a[o]=1.08+3.28*t()**.67,a[o+1]=di*t(),a[o+2]=(t()-.5)*(.13+1.39*t()**3);const i=new qe().setAttribute("position",new ds(a,3)),r=Pt(s,new Fe(i,new ie({...Cs,uniforms:e,vertexShader:`${za} varying vec3 heat;
      void main(){
        float r=position.x, a=position.y+time*.97*pow(r,-1.5);
        float s=fract(713.11*position.y);
        vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),position.z,1.);
        vec3 hue=mix(vec3(1.,.61,.21),vec3(.29,.83,1.),smoothstep(.57,1.43,s+zeiss));
        heat=hue*power*(.21+.51*s)*(.84+.16*sin(a*7.+time));
        gl_PointSize=clamp((25.+30.*s*s)*length(modelViewMatrix[0].xyz)/max(.01,-v.z),1.,6.);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:no})));return r.frustumCulled=!1,r}function Yr(){const s=new H,e={time:{value:0},power:{value:1},zeiss:{value:0},composite:{value:!1}},t=Hr(s,e),{crystal:a,pupil:i}=Nr(s,e),r=Gr(s,e),o=Vr(s,e),n=new Set;return s.traverse(l=>{(l instanceof K||l instanceof ri||l instanceof Fe)&&n.add(l.geometry).add(l.material)}),{root:s,update({t:l,mode:c,voiceLevel:d,az:u,el:p,zeissTint:h=0,transparentComposite:m=!1,reducedMotion:v}){const f=c==="hibernation",g=c==="radio",x=v?0:l*(f?.13:c==="wake"?1.32:1),w=v?0:ue.clamp(d,0,1);e.time.value=x,e.power.value=(f?.58:g?1.13:1)+w*.52,e.zeiss.value=ue.clamp(h,0,1),e.composite.value=m,s.scale.setScalar(f?.68:g?.87:1),s.rotation.set(p+.13,u-.16,g?.49:-.28,"YXZ"),t.forEach((k,T)=>{const A=(T%2?-1:1)*(.049+.023*T)*x,b=.31+.21*T+.17*xs(x*.19+T)+.065*w;k.rotation.set(b,.17*ro(x*.14+T),T*2.35+A,"ZXY")}),a.rotation.set(.19*xs(x*.4),.29*x,.23),i.scale.setScalar(1+.036*xs(x*2.7)+.08*w),r.rotation.set(.38+x*.024,-.52-x*.046,-.31),o.rotation.set(1.09,.21,.76,"ZXY")},dispose(){n.forEach(l=>l.dispose()),n.clear(),s.removeFromParent().clear()}}}const{attach:Re,additive:jr,casting:$t,ring:Ca,vernier:Js}=ga,Xr={default:0,infrared:1,cherenkov:2,solarized:3,biolum_abyss:4,ultraviolet_x:5,opal_prism:6,crimson_horizon:7},{sin:hi,cos:Zr,PI:Ps}=Math,lo=2*Ps,ka=ue.smoothstep,ws=(s=0)=>ue.clamp(s,0,1),qi=new G(7329462);function hs(s){return()=>{const e=new Set;s.traverse(t=>{if(t instanceof K||t instanceof ri||t instanceof Fe||t instanceof Qo){e.add(t.geometry).add(t.material);for(const a of Object.values(t.material))a instanceof Jo&&e.add(a)}}),e.forEach(t=>t.dispose()),s.removeFromParent().clear()}}const os=`float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`,mi=`varying vec3 local,N,V;
  void main(){
    local=normal; N=normalMatrix*normal;
    vec4 q=modelViewMatrix*vec4(position,1.); V=-q.xyz;
    gl_Position=projectionMatrix*q;
  }`,Vs=`varying vec2 p;
  void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function Kr(){const s={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},e=new K(new X(2,2),new ie({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${os} varying vec2 p; uniform float time,cold,exposure,warmth;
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
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,dispose:hs(e),update({t,cold:a,exposure:i=1,warmthBoost:r=0}){s.time.value=t,s.cold.value=a,s.exposure.value=Math.max(0,i),s.warmth.value=r}}}function pi(){return{time:{value:0},power:{value:1},zeiss:{value:0},spectral:{value:0},composite:{value:!1}}}const Ka={...jr,premultipliedAlpha:!0},Qa=`uniform bool composite;
  vec4 lightLayer(vec3 rgb,float opacity){
    if(!composite) return vec4(min(rgb,vec3(1.))*opacity,opacity*opacity);
    vec3 c=rgb*opacity;
    return vec4(c,min(1.,max(c.r,max(c.g,c.b))));
  }`;function co(s,e,t,a,i){const r=Wa(),o=new Float32Array(t*3);for(let c=0;c<o.length;c+=3)o[c]=a+i*r()**1.65,o[c+1]=lo*r(),o[c+2]=(r()-.5)*(.055+.85*r()**5);const n=new qe().setAttribute("position",new ds(o,3)),l=Re(s,new Fe(n,new ie({...Ka,uniforms:e,vertexShader:`uniform float time,power,zeiss,spectral; varying vec3 heat; void main(){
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
      }`,fragmentShader:`${Qa} varying vec3 heat;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=lightLayer(heat,max(0.,exp(-5.*dot(q,q))-.007)); }`})));return l.frustumCulled=!1,l}function Qr(){const s=new H,e=Re(s,new H),t=Re(e,new H),a={...pi(),companion:{value:!1},tilt:{value:0},relayTint:{value:0},relayColor:{value:qi.clone().convertLinearToSRGB()},flare:{value:0},flareFlash:{value:0}},i=`uniform float zeiss,relayTint,spectral; uniform vec3 relayColor;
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
    float gaussian(float x){return exp(-x*x);}`,r=Re(t,new K(new We(1.5,160,96),new ie({uniforms:a,vertexShader:mi,fragmentShader:`${i} varying vec3 N,V; uniform float power; uniform bool composite;
      void main(){
        if(composite){gl_FragColor=vec4(0.,0.,0.,1.);return;}
        vec3 n=normalize(N); float limb=1.-clamp(dot(n,normalize(V)),0.,1.);
        float arc=pow(max(0.,dot(n.xy,vec2(-.8,.6))),22.);
        vec3 rim=tone(vec3(1.,.32,.04),vec3(1.,.73,.41))*pow(limb,12.)+arc*vec3(.62,.87,1.)*pow(limb,7.);
        gl_FragColor=vec4(power*spectralShift(rim,zeiss+.35),1.);
      }`}))),o=Re(t,new K(new X(12,12),new ie({...Ka,uniforms:a,vertexShader:`varying vec2 p; varying vec3 center,offset;
      void main(){
        float radius=max(1e-6,1.5*length(modelViewMatrix[0].xyz));
        center=modelViewMatrix[3].xyz/radius;
        offset=mat3(modelViewMatrix)*position/radius;
        p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`${os}${i}${Qa}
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
      }`}))),n=Re(t,new H);Re(n,new K(new X(11,11),new ie({...Ka,uniforms:a,side:ht,forceSinglePass:!0,vertexShader:Vs,fragmentShader:`${os}${i}${Qa} varying vec2 p; uniform float time,power,flare,flareFlash;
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
      }`}))),co(n,a,18e3,1.86,3.53);const l=Re(n,new K(new X(4,20),new ie({...Ka,uniforms:a,vertexShader:Vs,fragmentShader:`${Qa} varying vec2 p; uniform float time,power;
      float profile(float x){return exp(-x*x);}
      void main(){
        float h=abs(p.y), z=max(0.,h-1.4);
        float fade=smoothstep(1.38,1.74,h)*(1.-smoothstep(4.,9.8,h))*(1.-smoothstep(1.3,1.96,abs(p.x)));
        float angle=6.2*log(1.+z)-time*2.7;
        float x=p.x*sign(p.y)/(.103+.079*z), twist=.84*sin(angle);
        float strands=mix(profile((x-twist)*5.),profile((x+twist)*5.),.5+.34*cos(angle));
        vec3 jet=vec3(.4,.68,1.)*profile(x*3.6)+vec3(.72,.19,1.)*(.46*strands+.24*profile(x*.82));
        gl_FragColor=lightLayer(jet*power,fade*(.53+.12*sign(p.y))/(1.+.39*z));
      }`})));l.rotation.x=-Ps/2;const c=Re(e,new H,2.08,1.19,.26),d={...a,companion:{value:!0},relayTint:{value:0}},u=Re(c,new K(r.geometry,r.material.clone())),p=Re(c,new K(o.geometry,o.material.clone()));u.material.uniforms=p.material.uniforms=d,c.scale.setScalar(.32);const h=Re(e,new H),m=br(h,new se(-.14,.72,.9),new se(1.68,1.45,.5),new se(.55,1.76,1),qi,!0),v=Re(s,new K(new X(3,3),new ie({...Ka,depthTest:!1,uniforms:{fade:{value:1},composite:a.composite},vertexShader:Vs,fragmentShader:`${Qa} varying vec2 p; uniform float fade; void main(){
        float r=length(p);
        float glow=2.3*exp(-1400.*r*r)+.49*exp(-7.*r)+exp(-124.*abs(p.y)-3.9*abs(p.x));
        gl_FragColor=lightLayer(vec3(1.,.81,.49)*glow,fade*(1.-smoothstep(1.,1.49,r)));
      }`})));return{root:s,dispose:hs(s),update({t:f,mode:g,voiceLevel:y,az:x,el:w,bloomProgress:k,hiddenByMap:T,reducedMotion:A,zeissTint:b,relayMintTint:S,transparentComposite:E=!1,flareProgress:P=0,spectralMode:F="default"}){const q=g==="hibernation",W=g==="radio",_=ka(k,.15,1),O=A?0:f*(q?.095:1),z=(W?-.21:.17)+x,R=ws(P);return a.flare.value=R,a.flareFlash.value=Math.exp(-Math.pow((R-.82)/.13,2))*(1-ka(R,.91,1))*ka(R,.5,.7),a.spectral.value=Xr[F],l.visible=F==="ultraviolet_x",l.material.opacity=l.visible?1:0,s.visible=!T,e.visible=_>0,e.scale.setScalar(Math.max(.001,_)*(q?.62:1)),t.scale.setScalar(W?.76:1),t.position.set(W?-.72:0,W?-.36:0,0),d.relayTint.value=W?ws(S):0,a.zeiss.value=ws(b)*(1-d.relayTint.value),a.composite.value=r.material.transparent=u.material.transparent=E,r.renderOrder=u.renderOrder=E?1:0,a.time.value=O,a.power.value=ka(k,.15,.41)*(q?.55:1+.43*y),a.tilt.value=.143+.034*hi(O*.17)-.094*Math.tanh(w*3),n.rotation.set(Ps/2+a.tilt.value,0,z,"ZXY"),o.rotation.z=z,c.visible=h.visible=W,W&&m(O*1.8,y,d.relayTint.value),v.visible=k<.43,v.material.uniforms.fade.value=1-ka(k,.16,.43),{skyExposure:T?1:ka(k,.15,.94)}}}}function Jr(){const s=new H,e=Re(s,new H),t=Re(s,new H),a=Re(s,new H),i=xr(),r=ao(),o=pi(),n=i(3419692,.73,.36),l=i(12088641,.47),c=i(16764041,.36),d=new ni({color:16763504,toneMapped:!1});$t(e,n,3,2.49,3.43,.52,.13,.036),$t(e,l,3,2.56,3.34,.61,.15,.022),$t(e,c,3,3.06,3.33,.67,.16,.014),$t(e,n,3,2.73,2.99,.66,.16,.009),$t(e,l,3,2.63,3.71,.35,lo/3-.064,.012,Ps/3),Js(e,2.974,540,.223,.346),Ca(e,2.435,.014,d),Ca(e,3.78,.012,c);for(const[v,f,g]of[[t,1.92,6],[a,1.44,9]])$t(v,n,g,f,f+.29,.32,.06,.016),$t(v,c,g,f,f+.082,.36,.083,.009),$t(v,l,g*3,f+.12,f+.27,.347,.018,.006),Js(v,f+.26,g*40,.14,.185),Ca(v,f-.044,.011,d);const u=Re(s,new K(new We(1.24,96,64),new ie({uniforms:o,vertexShader:mi,fragmentShader:`${os}
      varying vec3 N,V; uniform float time,power;
      void main(){
        vec3 n=normalize(N); vec2 p=n.xy+vec2(.09,0.);
        float r=length(p),d=abs(r-.55),f=cloud(p*12.-time*.23);
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        float fire=.014/(d+.009)+smoothstep(.54,.56,r)*exp(-d*6.)*f*f*2.;
        vec3 c=vec3(1.,.51,.13)*(fire*(.47+f)+pow(rim,3.)+.31*exp(-abs(r-.72)*180.));
        gl_FragColor=vec4(vec3(.012,.009,.017)+power*c,1.);
      }`}))),p=r(s,1,16768144),h=Re(s,new Vi(16753749,17,5)),m=new Yi;return co(s,o,2800,1.32,3.08).rotation.x=.84,{root:s,dispose:hs(s),update({t:v,mode:f,voiceLevel:g,az:y,el:x,yawOffset:w,pitchOffset:k,spread:T,openAmount:A,reducedMotion:b}){const S=f==="hibernation",E=b?0:v*(S?.16:1),P=f==="radio";s.rotation.set(x+k-(P?.34:0),y+w+(P?1.3:0),P?.37:-.42,"YXZ"),s.scale.setScalar(S?.68:1),e.rotation.z=.27+E*.031,t.rotation.set(.41+.16*hi(E*.21),.63,-.087*E),a.rotation.set(-.35,.28*Zr(E*.3),E*.16),e.position.z=-T,t.position.z=T*.61,a.position.z=T*1.58,t.scale.setScalar(1+.14*A),a.scale.setScalar(1+.21*A),u.scale.setScalar(1+.19*A),o.time.value=E,o.power.value=S?.53:1+.59*g,h.intensity=17*o.power.value,p.position.set(-.65,0,1.21).multiplyScalar(u.scale.x).applyQuaternion(m.copy(s.quaternion).invert()),p.scale.set(4.4,.073,1),p.material.opacity=.76*o.power.value}}}function en(){const s=new H,e=wr(),t=ao(),a=pi(),i=Re(s,new K(new We(1.91,128,80),new ie({uniforms:a,vertexShader:mi,fragmentShader:`${os}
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
      }`}))),r=Re(s,i.clone(),3.38,-.43,1.2);r.scale.setScalar(.41),Ca(r,2.45,.046,e).rotation.x=1.09;const o=Array.from({length:47},(l,c)=>new se().setFromSphericalCoords(1.944,Math.acos(1-(2*c+1)/47),c*2.39996));kr(i,o,11336447);const n=Array.from({length:4},(l,c)=>{const d=Re(s,new H),u=2.23+c*.398;Ca(d,u,c%2?.024:.05,e),Ca(d,u-.09,.009,e),Js(d,u+.08,360,.205);const p=Re(d,new K(new We(.094,20,12),e),u);return t(p,1.04,c%2?16758112:8578815),d});return{root:s,dispose:hs(s),update({t:l,mode:c,voiceLevel:d,az:u,el:p,expand:h,hiddenByMap:m,reducedMotion:v}){const f=c==="radio",g=c==="hibernation",y=v?0:l*(g?.16:1);s.visible=!m,s.scale.setScalar(g?.68:f?.81:.95),s.rotation.set(p+.17,u+.19,.45,"ZXY"),a.power.value=1+.6*d,i.rotation.y=y*.082,i.scale.setScalar(1-.42*h),r.visible=f,r.rotation.y=-.14*y,n.forEach((x,w)=>{x.rotation.set(.44+1.04*w+.21*hi(y*.23+w),w*.55+y*.05,y*(w%2?-.14:.09)+w*1.8,"YXZ"),x.position.z=(w-1.5)*h*.78})}}}function tn(){const s=new H,e=Sr(s),t=Mr(s,ga),a=Cr(s,ga);return{root:s,dispose:hs(s),update(i){const{shot:r}=i,o=ws(i.zeissTint);return t.root.visible=r==="hull",a.root.visible=r==="aperture",t.root.visible&&t.update(i,o),a.root.visible&&a.update(i,o),{hidesPrimarySubject:e(i,o)||t.root.visible}}}}const Xa=new se;function lt(s,e,t,a,i,r){const o=2*Math.PI*i/4,n=Math.max(r-2*i,0),l=Math.PI/4;Xa.copy(e),Xa[a]=0,Xa.normalize();const c=.5*o/(o+n),d=1-Xa.angleTo(s)/l;return Math.sign(Xa[t])===1?d*c:n/(o+n)+c+c*(1-d)}class ho extends ne{constructor(e=1,t=1,a=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,a/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const n=new se,l=new se,c=new se(e,t,a).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,h=d.length/6,m=new se,v=.5/i;for(let f=0,g=0;f<d.length;f+=3,g+=2)switch(n.fromArray(d,f),l.copy(n),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),d[f+0]=c.x*Math.sign(n.x)+l.x*r,d[f+1]=c.y*Math.sign(n.y)+l.y*r,d[f+2]=c.z*Math.sign(n.z)+l.z*r,u[f+0]=l.x,u[f+1]=l.y,u[f+2]=l.z,Math.floor(f/h)){case 0:m.set(1,0,0),p[g+0]=lt(m,l,"z","y",r,a),p[g+1]=1-lt(m,l,"y","z",r,t);break;case 1:m.set(-1,0,0),p[g+0]=1-lt(m,l,"z","y",r,a),p[g+1]=1-lt(m,l,"y","z",r,t);break;case 2:m.set(0,1,0),p[g+0]=1-lt(m,l,"x","z",r,e),p[g+1]=lt(m,l,"z","x",r,a);break;case 3:m.set(0,-1,0),p[g+0]=1-lt(m,l,"x","z",r,e),p[g+1]=1-lt(m,l,"z","x",r,a);break;case 4:m.set(0,0,1),p[g+0]=1-lt(m,l,"x","y",r,e),p[g+1]=1-lt(m,l,"y","x",r,t);break;case 5:m.set(0,0,-1),p[g+0]=lt(m,l,"x","y",r,e),p[g+1]=1-lt(m,l,"y","x",r,t);break}}}const{attach:ma,additive:an}=ga,{PI:mo,sin:Xt,cos:Gt}=Math,Ys=mo*2,ei={...an,premultipliedAlpha:!0},Ta=`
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
  }`,ti=`
  varying vec3 P, N, V, localEye;
  varying vec2 coord;
  void main(){
    P=position; coord=uv;
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    localEye=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*v;
  }`,sn=`${Ta}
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
  }`;function on(s,e){const t=ma(s,new H),a=ma(t,new K(new Ia(2.87,3.64,256),new ie({...ei,side:ht,forceSinglePass:!0,uniforms:e,vertexShader:ti,fragmentShader:`${Ta}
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
      }`})));a.renderOrder=2;const i=[[3.72,-.019],[3.86,-.019],[3.875,0],[3.86,.024],[3.845,.024],[3.836,.009],[3.747,.009],[3.738,.024],[3.72,.024],[3.707,0],[3.72,-.019]],r=new dt(i.map(([c,d])=>new Ye(c,d)),256).rotateX(mo/2),o=ma(t,new K(r,new ie({uniforms:e,vertexShader:ti,fragmentShader:`${Ta}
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
      }`}))),n=new qe().setFromPoints([.13,3.51].map(c=>new se(3.79*Gt(c),3.79*Xt(c),.04))),l=ma(t,new Fe(n,new ie({...ei,uniforms:e,vertexShader:`
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        v.z+=.12;
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(780.*length(modelViewMatrix[0].xyz)/max(.0001,-v.z),12.,66.);
      }`,fragmentShader:`${Ta}
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float r=dot(p,p);
        float rays=exp(-min(p.x,p.y)*66.-r*3.);
        vec3 c=pearl()*(2.*exp(-r*133.)+.61*rays)+gold()*.59*exp(-r*8.);
        gl_FragColor=emitLight(c*(1.-smoothstep(.53,.92,r)));
      }`})));return l.renderOrder=3,c=>{t.rotation.set(1.11+.074*Xt(c*.17),.06,.36+.044*Gt(c*.23),"ZXY"),o.rotation.z=-.031*c,l.rotation.z=c*.098}}function rn(s,e){const t=Wa(),a=[],i=[];for(let d=0;d<6;d++){const u=d*Ys/6,p=(d+1)*Ys/6,h=[.38*Gt(u),.18*Gt(3*u),.26*Xt(u)],m=[.38*Gt(p),.18*Gt(3*p),.26*Xt(p)];a.push(...h,.12,1.32,-.05,...m,...m,-.24,-.91,.1,...h);for(let v=0;v<2;v++)i.push(1,0,0,0,1,0,0,0,1)}const r=new qe().setAttribute("position",new Oe(a,3));r.setAttribute("edge",new Oe(i,3)),r.computeVertexNormals();const o=new ie({uniforms:e,vertexShader:`
      attribute vec3 edge;
      varying vec3 bary,N,V;
      void main(){
        bary=edge;
        N=normalMatrix*mat3(instanceMatrix)*normal;
        vec4 v=modelViewMatrix*instanceMatrix*vec4(position,1.);
        V=-v.xyz;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${Ta}
      varying vec3 bary,N,V;
      void main(){
        vec3 n=unit(N), eye=unit(V);
        float rim=sq(1.-clamp(dot(n,eye),0.,1.));
        vec3 flash=studio(reflect(-eye,n));
        vec3 c=vec3(.035,.058,.099)+.63*flash*flash+rim*(.37*pearl()+.38*gold());
        vec3 d=bary/max(vec3(.0001),fwidth(bary));
        c+=pearl()*(.27+.18*n.y)*(1.-smoothstep(.0,.68,min(d.x,min(d.y,d.z))));
        gl_FragColor=vec4(c*power,1.);
      }`}),n=ma(s,new _e(r,o,24));n.instanceMatrix.setUsage(li),n.boundingSphere=new ji(new se,4.62);const l=new Jt,c=Array.from({length:n.count},(d,u)=>({radius:3.09+t()*1.16,start:(u+t()*.81)*Ys/24,speed:(u%2?1:-1)*(.054+.026*t()),size:.087+.172*t()**2,plane:new er((u%2?.72:1.14)+t()*.31,t()*.28,u%2?-.59:.61,"ZXY")}));return{shards:n,orbit(d){c.forEach(({radius:u,start:p,speed:h,size:m,plane:v},f)=>{const g=p+d*h;l.position.set(u*Gt(g),u*Xt(g),.21*Xt(3*g)).applyEuler(v),l.rotation.set(3*g+f,.24*d+f*1.7,g+.63*f),l.scale.setScalar(m),l.updateMatrix(),n.setMatrixAt(f,l.matrix)}),n.instanceMatrix.needsUpdate=!0}}}function nn(s,e){const t=ma(s,new K(new X(10.4,10.4),new ie({...ei,uniforms:e,vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        float scale=length(modelViewMatrix[0].xyz);
        float depth=max(.0001,-v.z);
        v.z-=4.7*scale;
        v.xy=(v.xy+p*scale)*(-v.z/depth);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${Ta}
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
      }`})));t.renderOrder=1}function ln(){const s=new H,e={time:{value:0},power:{value:1},zeiss:{value:0},voice:{value:0},composite:{value:!1}},t=ma(s,new K(new ho(3.16,7.11,.79,4,.048),new ie({uniforms:e,vertexShader:ti,fragmentShader:sn}))),a=on(s,e),{shards:i,orbit:r}=rn(s,e);nn(s,e);const o=new Set;return s.traverse(n=>{(n instanceof K||n instanceof Fe)&&o.add(n.geometry).add(n.material)}),{root:s,update({t:n,mode:l,voiceLevel:c,az:d,el:u,zeissTint:p=0,transparentComposite:h=!1,reducedMotion:m}){const v=l==="hibernation",f=l==="radio",g=m?0:n*(v?.13:l==="wake"?1.32:1);e.time.value=g,e.voice.value=m?0:ue.clamp(c,0,1),e.power.value=(v?.61:f?1.08:1)+.09*e.voice.value,e.zeiss.value=ue.clamp(p,0,1),e.composite.value=h,s.scale.setScalar(v?.68:f?.87:1),s.rotation.set(u,d,0,"YXZ"),t.position.y=.057*Xt(g*.48),t.rotation.set(-.117+.016*Gt(g*.18),-.38+.074*Xt(g*.21),.018,"YXZ"),a(g),r(g)},dispose(){i.dispose(),o.forEach(n=>n.dispose()),o.clear(),s.removeFromParent().clear()}}}const{attach:aa,additive:cn}=ga,ai={...cn,premultipliedAlpha:!0},ya=`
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
  }`,Is=`
  varying vec2 coord;
  varying vec3 P,N,V,localEye;
  void main(){
    P=position; coord=uv;
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    localEye=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*v;
  }`;function Wi(s){return new dt(s.map(([e,t])=>new Ye(e,t)),224).rotateX(Math.PI/2)}function dn(s,e){const t=new ie({uniforms:e,vertexShader:Is,fragmentShader:`${ya}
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
      }`}),a=Wi([[0,-1.34],[2.67,-1.34],[2.73,-1.39],[2.91,-1.39],[3,-1.3],[3,-1.08],[3.25,-1.08],[3.31,-1.02],[3.31,-.9],[3.39,-.87],[3.39,-.79],[3.28,-.75],[3.28,-.64],[3.47,-.64],[3.54,-.58],[3.54,.19],[3.47,.26],[3.29,.26],[3.29,.35],[3.4,.4],[3.4,.45],[3.36,.51],[3.36,.65],[3.31,.71],[2.67,.71],[2.64,.67],[2.64,-1.16],[0,-1.16]]);aa(s,new K(a,t));const i=Wi([[2.65,.71],[3.26,.71],[3.3,.77],[3.3,.88],[3.26,.92],[3.22,.92],[3.18,.87],[3.18,.85],[2.82,.85],[2.8,.89],[2.79,.93],[2.74,.93],[2.705,.89],[2.705,.84],[2.65,.84],[2.62,.8],[2.62,.75],[2.65,.71]]);return aa(s,new K(i,t))}function hn(s,e){const t=new ie({uniforms:e,side:ht,vertexShader:`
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
      }`,fragmentShader:`${ya}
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
      }`}),a=aa(s,new _e(new X(1,1,16,24),t,12));for(let i=0;i<12;i++)a.setMatrixAt(i,new pe().makeRotationZ(i*Math.PI/6));return a.boundingSphere=new ji(new se,3),a}function mn(s,e){const t=Wa(),a=new tr(Uint8Array.from({length:256*256*2},()=>t()*256),256,256,ar);a.wrapS=a.wrapT=Xi,a.magFilter=da,a.minFilter=sr,a.generateMipmaps=a.needsUpdate=!0,aa(s,new K(new Yt(2.66,160),new ie({uniforms:{...e,grain:{value:a}},vertexShader:Is,fragmentShader:`${ya}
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
      }`})),0,0,-.64);const i=new Float32Array(530*3);for(let n=0;n<i.length;n+=3){const l=t()*Math.PI*2,c=2.45*Math.sqrt(t());i.set([c*Math.cos(l),c*Math.sin(l),t()*.78-.61],n)}const r=new qe().setAttribute("position",new ds(i,3)),o=aa(s,new Fe(r,new ie({...ai,uniforms:e,vertexShader:`uniform float time; float sq(float x){return x*x;}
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
      }`,fragmentShader:`${ya}
      varying vec3 heat;
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float r=dot(p,p);
        float g=exp(-28.*r)+.16*exp(-4.*r)+.24*exp(-39.*min(p.x,p.y)-3.*r);
        gl_FragColor=glow(heat*g*(1.-smoothstep(.56,.94,r)));
      }`})));return o.renderOrder=2,a}function pn(s,e){for(const t of[!1,!0]){const a=t?3.32:3.76,i=t?.78:.55,r=new We(a,160,40,0,Math.PI*2,0,Math.asin(2.66/a)).rotateX(Math.PI/2).translate(0,0,i-Math.sqrt(a*a-2.66*2.66)),o=aa(s,new K(r,new ie({uniforms:e,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,defines:{PRIMARY:t?1:0},vertexShader:Is,fragmentShader:`${ya}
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
        }`})));o.renderOrder=t?4:3}}function un(s,e){const t=aa(s,new K(new Ia(3.64,4.14,280),new ie({...ai,side:ht,forceSinglePass:!0,uniforms:e,vertexShader:Is,fragmentShader:`${ya}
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
      }`})),0,0,.49),a=aa(s,new K(new X(10.8,10.8),new ie({...ai,uniforms:e,vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        float s=length(modelViewMatrix[0].xyz), depth=-v.z;
        v.z-=4.2*s;
        v.xy=(v.xy+p*s)*(-v.z/depth);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${ya}
      varying vec2 p;
      void main(){
        float r=length(p);
        if(r>=4.65) discard;
        vec3 tint=mix(vec3(.11,.38,.72),brass(),.5+.1*p.y);
        float halo=.23*exp(-abs(r-3.31)*3.)+.038*exp(-sq(r-3.4));
        gl_FragColor=glow(tint*halo*(1.-smoothstep(3.77,4.65,r)));
      }`})));return a.renderOrder=1,t}function vn(){const s=new H,e={time:{value:0},power:{value:1},zeiss:{value:0},focus:{value:0},composite:{value:!1}},t=dn(s,e),a=hn(s,e),i=mn(s,e);pn(s,e);const r=un(s,e),o=new Set;return s.traverse(n=>{(n instanceof K||n instanceof Fe)&&o.add(n.geometry).add(n.material)}),{root:s,update({t:n,mode:l,voiceLevel:c,az:d,el:u,zeissTint:p=0,transparentComposite:h=!1,reducedMotion:m}){const v=l==="hibernation",f=l==="radio",g=m?0:n*(v?.13:l==="wake"?1.32:1),y=m?0:ue.clamp(c,0,1);e.time.value=g,e.power.value=(v?.62:f?1.08:1)+.11*y,e.zeiss.value=ue.clamp(p,0,1),e.focus.value=.18+.17*Math.sin(g*.49)+.64*y,e.composite.value=h,s.scale.setScalar(v?.68:f?.87:1),s.rotation.set(u+.13+.03*Math.sin(g*.18),d-.32+.063*Math.sin(g*.23),-.16,"YXZ"),t.rotation.z=.25*e.focus.value,r.rotation.z=.21+.044*Math.sin(g*.27)},dispose(){a.dispose(),i.dispose(),o.forEach(n=>n.dispose()),o.clear(),s.removeFromParent().clear()}}}const{attach:Ve,additive:fn}=ga,{PI:rs,sin:Ce,cos:Qe}=Math,si=rs*2,pa={...fn,premultipliedAlpha:!0},ct=`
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
  }`,Zt=`
  varying vec3 P,N,V,localN,localV;
  varying vec2 coord;
  void main(){
    P=position; coord=uv; localN=normal;
    N=normalMatrix*normal;
    vec4 mv=modelViewMatrix*vec4(position,1.);
    V=-mv.xyz;
    localV=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*mv;
  }`,po=`
  uniform float bSize, bZShift;
  varying vec2 bp;
  void main(){
    bp=position.xy;
    vec4 c=modelViewMatrix[3];
    float s=length(modelViewMatrix[0].xyz), d=max(1e-4,-c.z);
    c.z+=bZShift*s;
    c.xy=(c.xy+position.xy*bSize*s)*(-c.z/d);
    gl_Position=projectionMatrix*c;
  }`;function Ja(s,e=160,t=!0){const a=new dt(s.map(([i,r])=>new Ye(i,r)),e);return t?a.rotateX(rs/2):a}function uo(s){const e=new Set;return s.traverse(t=>{(t instanceof K||t instanceof Fe||t instanceof ri)&&(e.add(t.geometry),Array.isArray(t.material)?t.material.forEach(a=>e.add(a)):e.add(t.material))}),()=>{e.forEach(t=>t.dispose()),e.clear(),s.removeFromParent().clear()}}function gn(){const s=new H,e=[new se,new se,new se],t=[new se,new se,new se],a={time:{value:0},power:{value:1},zeiss:{value:0},voice:{value:0},composite:{value:!1},uSunPos:{value:e},uSunCol:{value:t}},i=[];for(let g=0;g<=96;g++){const y=g/96*rs;i.push([Math.max(4e-4,1.38*Ce(y)*Math.pow(Ce(y*.5),1.52)),-.36-2.02*Qe(y)])}const r=Ve(s,new H,0,-.06,.35);Ve(r,new K(Ja(i,180,!1),new ie({uniforms:a,vertexShader:Zt,fragmentShader:`${ct}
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
      }`}))).renderOrder=1;const o=Ve(r,new K(new X(2.6,2.6),new ie({...pa,side:ht,forceSinglePass:!0,uniforms:a,vertexShader:Zt,fragmentShader:`${ct}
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
      }`})),0,1.72,0);o.rotation.x=rs/2,o.renderOrder=4;const l=[{r:.56,warmCore:[1,.92,.66],warmEdge:[.98,.48,.08],coolCore:[1,.94,.84],coolEdge:[.46,.78,.98],seed:1.3},{r:.44,warmCore:[1,.36,.1],warmEdge:[.64,.04,.03],coolCore:[.58,.74,.96],coolEdge:[.14,.24,.58],seed:4.7},{r:.48,warmCore:[.76,.92,1],warmEdge:[.14,.46,.98],coolCore:[.72,.96,1],coolEdge:[.08,.64,.94],seed:8.1}].map(g=>{const y=Ve(s,new H),x=new se(...g.warmCore),w=new se(...g.warmEdge),k={...a,uCore:{value:x},uEdge:{value:w},uSeed:{value:g.seed},bSize:{value:g.r*6.4},bZShift:{value:-.08}};return Ve(y,new K(new We(g.r,48,36),new ie({uniforms:k,vertexShader:Zt,fragmentShader:`${ct}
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
        }`}))),Ve(y,new K(new X(2,2),new ie({...pa,uniforms:k,vertexShader:po,fragmentShader:`${ct}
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
        }`}))).renderOrder=3,{g:y,spec:g,coreCol:x,edgeCol:w}});[g=>new se(3.65*Qe(g),1.62*Ce(g)+.36*Qe(g*2),-.45+1.48*Ce(g+.6)),g=>new se(3.22*Qe(g),1.88*Ce(g)-.28*Ce(g*2),-.25+1.55*Qe(g-.4)),g=>new se(3.85*Qe(g),2.08*Ce(g)+.24*Ce(g*3),-1.05+1.42*Ce(g*.9))].forEach((g,y)=>{const x=Array.from({length:120},(k,T)=>g(T/120*si)),w=new Tt(new ia(x,!0),140,.015,6,!0);Ve(s,new K(w,new ie({...pa,uniforms:{...a,uIdx:{value:y}},vertexShader:Zt,fragmentShader:`${ct}
        uniform float uIdx; uniform vec3 uSunCol[3]; varying vec2 coord;
        void main(){
          float wave=.28+.72*pow(.5+.5*sin(coord.x*12.56637-time*(.55+.18*uIdx)+uIdx*2.1),3.);
          vec3 col=uIdx<.5?uSunCol[0]:(uIdx<1.5?uSunCol[1]:uSunCol[2]);
          gl_FragColor=emitGlow(col*wave*.48);
        }`}))).renderOrder=2});const d=Wa(),u=new Float32Array(900*3);for(let g=0;g<u.length;g+=3)u.set([1.8+d()*3.1,d()*si,(d()-.5)*3],g);const p=new qe().setAttribute("position",new ds(u,3)),h=Ve(s,new Fe(p,new ie({...pa,uniforms:a,vertexShader:`
      uniform float time, zeiss; varying vec3 vCol;
      void main(){
        float r=position.x, a=position.y+time*(.14/max(.6,r*.55)), s=fract(a*93.17);
        vec3 p=vec3(r*cos(a),r*sin(a)*.56+.35*sin(a*2.+s*6.28),position.z*.65-.7);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((1.4+2.5*s*s)*length(modelViewMatrix[0].xyz)*15./max(.1,-mv.z),1.5,6.5);
        vec3 warm=s<.33?vec3(1.,.78,.42):(s<.66?vec3(1.,.36,.18):vec3(.54,.82,1.));
        vCol=mix(warm,vec3(.68,.90,1.),zeiss)*(.25+.65*s);
      }`,fragmentShader:`${ct}
      varying vec3 vCol;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=emitGlow(vCol*max(0.,exp(-5.5*dot(q,q))-.02)); }`})));h.frustumCulled=!1;const m=new Yi,v=new se,f=uo(s);return{root:s,update({t:g,mode:y,voiceLevel:x,az:w,el:k,zeissTint:T=0,transparentComposite:A=!1,reducedMotion:b}){const S=y==="hibernation",E=y==="radio",P=b?0:g*(S?.14:y==="wake"?1.25:1),F=b?0:ue.clamp(x,0,1),q=ue.clamp(T,0,1);a.time.value=P,a.voice.value=F,a.zeiss.value=q,a.power.value=(S?.62:E?1.06:1)+.14*F,a.composite.value=A,s.scale.setScalar(S?.68:E?.88:1),s.rotation.set(k+.08+.025*Ce(P*.18),w-.14+.045*Ce(P*.15),0,"YXZ"),r.position.y=-.06+.065*Ce(P*.55),r.rotation.set(.36+.04*Ce(P*.34),.18+.07*Qe(P*.27),-.82+.03*Ce(P*.41),"YXZ"),o.rotation.y=P*.45,m.copy(r.quaternion).invert();const W=.42+P*.24+.24*Ce(P*.19),_=3.62-P*.3+.22*Qe(P*.23),O=2.02+P*.18-.25*Ce(P*.17);l[0].g.position.set(3.65*Qe(W),1.62*Ce(W)+.38*Qe(P*.31),-.45+1.48*Ce(W+.6)),l[1].g.position.set(3.22*Qe(_),1.88*Ce(_)-.28*Ce(P*.29),-.25+1.55*Qe(_-.4)),l[2].g.position.set(3.85*Qe(O),2.08*Ce(O)+.24*Ce(P*.37),-1.05+1.42*Ce(O*.9));for(let z=0;z<3;z++){const R=l[z];R.coreCol.set(ue.lerp(R.spec.warmCore[0],R.spec.coolCore[0],q),ue.lerp(R.spec.warmCore[1],R.spec.coolCore[1],q),ue.lerp(R.spec.warmCore[2],R.spec.coolCore[2],q)),R.edgeCol.set(ue.lerp(R.spec.warmEdge[0],R.spec.coolEdge[0],q),ue.lerp(R.spec.warmEdge[1],R.spec.coolEdge[1],q),ue.lerp(R.spec.warmEdge[2],R.spec.coolEdge[2],q)),t[z].copy(R.coreCol).lerp(R.edgeCol,.38),e[z].copy(v.copy(R.g.position).sub(r.position).applyQuaternion(m))}},dispose:f}}function yn(){const s=new H,e={time:{value:0},power:{value:1},zeiss:{value:0},voice:{value:0},composite:{value:!1}},t=Ve(s,new H,.24,-.78,-3.35);Ve(t,new K(new We(2.95,96,64),new ie({uniforms:e,vertexShader:Zt,fragmentShader:`${ct}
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
      }`}))),Ve(t,new K(new X(2,2),new ie({...pa,uniforms:{...e,bSize:{value:6.7},bZShift:{value:-.22}},vertexShader:po,fragmentShader:`${ct}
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
      }`}))).renderOrder=1;const a=Ve(s,new H,0,.22,.56),i=[],o=Ja([[1.42,-.34],[1.62,-.45],[1.98,-.36],[2.06,-.22],[2.06,.22],[1.98,.36],[1.62,.45],[1.42,.34],[1.42,-.34]],128,!0);i.push(o.index?o.toNonIndexed():o),o.index&&o.dispose();const n=(y,x,w,k,T,A,b)=>{const S=new ne(y,x,w);S.translate(k,T,A),S.rotateZ(b),i.push(S.toNonIndexed()),S.dispose()};for(let y=0;y<4;y++){const x=y/4*si;n(.76,.66,.72,0,2.2,0,x);for(const k of[-.26,.26])n(.24,.92,.52,k,2.74,.05,x),n(.14,.62,.32,k*.92,3.24,.09,x);const w=x+rs/4;n(.46,.5,.54,0,2.12,-.02,w),n(.28,.54,.36,0,2.52,.02,w)}const l=jt(i);if(i.forEach(y=>y.dispose()),!l)throw new Error("Failed to merge brutalist citadel basalt geometry");Ve(a,new K(l,new ie({uniforms:e,vertexShader:Zt,fragmentShader:`${ct}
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
      }`}))).renderOrder=2;const c=new ie({uniforms:e,vertexShader:Zt,fragmentShader:`${ct}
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
      }`}),d=Ve(a,new K(Ja([[1.34,-.14],[1.43,-.18],[1.43,.18],[1.34,.14],[1.34,-.14]],160,!0),c)),u=Ve(a,new K(Ja([[2.5,-.045],[2.64,-.06],[2.66,0],[2.64,.06],[2.5,.045],[2.48,0],[2.5,-.045]],180,!0),c)),p=Ve(a,new K(Ja([[3.12,-.032],[3.22,-.042],[3.24,0],[3.22,.042],[3.12,.032],[3.1,0],[3.12,-.032]],180,!0),c));d.renderOrder=u.renderOrder=p.renderOrder=2,Ve(a,new K(new Ia(1.22,1.46,160),new ie({...pa,side:ht,forceSinglePass:!0,uniforms:e,vertexShader:Zt,fragmentShader:`${ct}
      varying vec3 P;
      void main(){
        float r=length(P.xy), a=atan(P.y,P.x);
        float ring=exp(-sq((r-1.34)/.026))*(.55+.55*voice);
        float marks=tickAA(a*72./6.283185,.055)*exp(-sq((r-1.30)/.036))*.42;
        gl_FragColor=emitGlow(warmGold()*ring+warmPearl()*marks);
      }`}))).renderOrder=3;const h=Wa(),m=new Float32Array(2200*3);for(let y=0;y<m.length;y+=3)m.set([(h()-.5)*9.8,(h()-.5)*6.2,h()],y);const v=new qe().setAttribute("position",new ds(m,3)),f=Ve(s,new Fe(v,new ie({...pa,uniforms:e,vertexShader:`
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
      }`,fragmentShader:`${ct}
      varying vec3 vCol;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=emitGlow(vCol*max(0.,exp(-5.6*dot(q,q))-.02)); }`})));f.frustumCulled=!1,f.renderOrder=4;const g=uo(s);return{root:s,update({t:y,mode:x,voiceLevel:w,az:k,el:T,zeissTint:A=0,transparentComposite:b=!1,reducedMotion:S}){const E=x==="hibernation",P=x==="radio",F=S?0:y*(E?.14:x==="wake"?1.2:1),q=S?0:ue.clamp(w,0,1);e.time.value=F,e.voice.value=q,e.zeiss.value=ue.clamp(A,0,1),e.power.value=(E?.62:P?1.06:1)+.12*q,e.composite.value=b,s.scale.setScalar(E?.68:P?.88:1),s.rotation.set(T+.04+.018*Ce(F*.16),k-.08+.035*Ce(F*.13),0,"YXZ"),a.position.y=.22+.055*Ce(F*.36),a.rotation.set(-.22+.024*Qe(F*.21),.26+.042*Ce(F*.18),-.06+F*.018,"YXZ"),d.rotation.z=-F*.075,u.rotation.set(1.18+.05*Ce(F*.14),.22,F*.055,"YXZ"),p.rotation.set(-.92+.04*Qe(F*.17),-.34,-F*.042,"YXZ")},dispose:g}}const js={point_bloom:{shot:"none",zoom:1.05,yaw:-.58,pitch:-.24,spread:0,open:0,bloom:.95},exploded_hull:{shot:"hull",zoom:1.24,yaw:1.08,pitch:-.14,spread:1.18,open:0,bloom:1},clock_dial:{shot:"clock",zoom:.88,yaw:.24,pitch:-.12,spread:0,open:0,bloom:1},sol_centauri:{shot:"home",zoom:1.04,yaw:0,pitch:0,spread:0,open:0,bloom:1},survey_net:{shot:"net",zoom:.98,yaw:0,pitch:0,spread:0,open:0,bloom:1},pair_link:{shot:"pair",zoom:1.14,yaw:0,pitch:0,spread:0,open:0,bloom:1},aperture_open:{shot:"aperture",zoom:1.32,yaw:0,pitch:0,spread:.28,open:.85,bloom:1}};class bn{constructor(e,t){this.getAudioEnergy=t,this.container=e,this.renderer=new Zi({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ir,this.renderer.toneMapping=Ki,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.add(new Qi(16772825,5659768,.92)),this.keyLight=new Ma(16772041,4.4),this.keyLight.position.set(4,6,4.5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.scene.add(this.keyLight);const a=new Ma(16760954,6.4);a.position.set(-5,1.2,-4),this.scene.add(a);const i=new Ma(16751690,2.6);i.position.set(3,-2.2,-4),this.scene.add(i),this.backdrop=Kr(),this.firstSignal=Qr(),this.bronzeProbe=Jr(),this.orrery=en(),this.astrolabe=Yr(),this.monolith=ln(),this.nebulaEye=vn(),this.trisolDroplet=gn(),this.duneCitadel=yn(),this.diagrams=tn(),this.scene.add(this.backdrop.mesh,this.firstSignal.root,this.bronzeProbe.root,this.orrery.root,this.astrolabe.root,this.monolith.root,this.nebulaEye.root,this.trisolDroplet.root,this.duneCitadel.root,this.diagrams.root),this.scene.traverse(r=>{r instanceof K&&r.castShadow&&!r.customDepthMaterial&&(r.customDepthMaterial=this.shadowDepth)}),this.bindEvents(),this.resize()}container;renderer;scene=new ts;camera=new ci(34,16/9,.2,120);keyLight;shadowDepth=new or({depthPacking:rr});lastW=0;lastH=0;lastDpr=0;backdrop;firstSignal;bronzeProbe;orrery;astrolabe;monolith;nebulaEye;trisolDroplet;duneCitadel;diagrams;config={subject:"first_signal",mode:"title",transparentBg:!1,phase:"point_bloom",frameAlignment:"right",zeissTint:0,relayMintTint:0};voicePulseEnabled=!0;phaseStartedAt=0;bloomFromPoint=!1;flareAge=-1;spectralMode="default";dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;curSpread=0;curOpen=0;curYaw=-.58;curPitch=-.24;rafId=0;lastMs=0;worldTime=0;timeScale=1;liveAudio=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};configure(e,t=!1){const a=e.phase!==this.config.phase||e.subject!==this.config.subject;this.config={...e},(a||t)&&(this.phaseStartedAt=this.worldTime,this.bloomFromPoint=t),this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!e.transparentBg,this.renderer.setClearColor(0,e.transparentBg?0:1)}replayColdStartBloom(){this.phaseStartedAt=this.worldTime,this.bloomFromPoint=!0}triggerRelativisticFlare(){this.flareAge=0}setSpectralMode(e){this.spectralMode=e}setTimeScale(e){this.timeScale=Number.isNaN(e)?1:ue.clamp(e,0,3)}getTimeScale(){return this.timeScale}setOrbit(e,t){this.turn=e,this.tilt=t}setVoicePulseEnabled(e){this.voicePulseEnabled=e}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const e=this.worldTime,t=Math.max(0,Math.sin(e*1.15)*.65+.35),a=.5+.5*Math.sin(e*9.4+Math.sin(e*3.1)*1.4);return t*a*.78}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onPointerUpBound()))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),i=Math.min(window.devicePixelRatio||1,2);t===this.lastW&&a===this.lastH&&i===this.lastDpr||(this.lastW=t,this.lastH=a,this.lastDpr=i,this.renderer.setDrawingBufferSize(t,a,i),this.camera.aspect=t/a,this.camera.updateProjectionMatrix())}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active||(this.mouseX=e.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=e.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const t=e.clientX-this.dragLastX,a=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.turn+=t*.0075,this.tilt+=a*.0075}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e;const a=t*this.timeScale;this.worldTime+=a;const i=1-Math.exp(-5*t);this.az+=(this.turn+this.mouseX*.16-this.az)*i,this.el+=(this.tilt+this.mouseY*.12-this.el)*i;const{subject:r,mode:o,phase:n="point_bloom",frameAlignment:l="right",zeissTint:c=0,relayMintTint:d=0,transparentBg:u=!1}=this.config,p=o==="wake"?js[n]??js.point_bloom:js.point_bloom,h=Math.max(0,this.worldTime-this.phaseStartedAt);if(this.getAudioEnergy&&a>0){const A=this.getAudioEnergy();if(!this.active||this.disposed)return;const b=Number.isFinite(A)?ue.clamp(A,0,1):0;this.liveAudio+=(b-this.liveAudio)*(1-Math.exp(-10*t))}const m=Math.min(1,this.getSimulatedVoiceLevel()+this.liveAudio*.55),v=1-Math.exp(-5*a),f=o==="hibernation"?.72:o==="radio"?.94:o==="wake"?p.zoom:r==="first_signal"?1.04:.98;this.curZoom+=(f-this.curZoom)*v,this.curSpread+=((o==="wake"?p.spread:0)-this.curSpread)*v,this.curOpen+=((o==="wake"?p.open:0)-this.curOpen)*v,this.curYaw+=((o==="wake"?p.yaw:-.58)-this.curYaw)*v,this.curPitch+=((o==="wake"?p.pitch:-.24)-this.curPitch)*v,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const g=l==="left"?.37:l==="right"?r==="celestial_astrolabe"||r==="quantum_monolith"||r==="glass_nebula_eye"?-.46:-.4:0;this.camera.projectionMatrix.elements[8]=g;const y=o==="wake"?p.shot:"none",w=this.diagrams.update({shot:y,t:this.worldTime,age:h,az:this.az,el:this.el,voiceLevel:m,zeissTint:c}).hidesPrimarySubject;this.firstSignal.root.visible=r==="first_signal",this.bronzeProbe.root.visible=r==="bronze_probe"&&!w,this.orrery.root.visible=r==="orrery",this.astrolabe.root.visible=r==="celestial_astrolabe"&&!w,this.monolith.root.visible=r==="quantum_monolith"&&!w,this.nebulaEye.root.visible=r==="glass_nebula_eye"&&!w,this.trisolDroplet.root.visible=r==="trisol_droplet"&&!w,this.duneCitadel.root.visible=r==="dune_citadel"&&!w;let k=1,T=0;if(this.flareAge>=0){this.flareAge+=a;const A=4.2;this.flareAge>=A?this.flareAge=-1:T=this.flareAge/A}if(r==="first_signal"){const A=this.bloomFromPoint?Math.min(1,h<1.1?.01:(h-1.1)/4.2):1;k=this.firstSignal.update({t:this.worldTime,mode:o,bloomProgress:A,voiceLevel:m,az:this.az,el:this.el,hiddenByMap:w,reducedMotion:!1,zeissTint:c,relayMintTint:d,transparentComposite:u,flareProgress:T,spectralMode:this.spectralMode}).skyExposure}else r==="bronze_probe"?this.bronzeProbe.update({t:this.worldTime,mode:o,voiceLevel:m,az:this.az,el:this.el,yawOffset:this.curYaw,pitchOffset:this.curPitch,spread:this.curSpread,openAmount:this.curOpen,reducedMotion:!1}):r==="celestial_astrolabe"?this.astrolabe.update({t:this.worldTime,mode:o,voiceLevel:m,az:this.az,el:this.el,zeissTint:c,transparentComposite:u,reducedMotion:!1}):r==="quantum_monolith"?this.monolith.update({t:this.worldTime,mode:o,voiceLevel:m,az:this.az,el:this.el,zeissTint:c,transparentComposite:u,reducedMotion:!1}):r==="glass_nebula_eye"?this.nebulaEye.update({t:this.worldTime,mode:o,voiceLevel:m,az:this.az,el:this.el,zeissTint:c,transparentComposite:u,reducedMotion:!1}):r==="trisol_droplet"?this.trisolDroplet.update({t:this.worldTime,mode:o,voiceLevel:m,az:this.az,el:this.el,zeissTint:c,transparentComposite:u,reducedMotion:!1}):r==="dune_citadel"?this.duneCitadel.update({t:this.worldTime,mode:o,voiceLevel:m,az:this.az,el:this.el,zeissTint:c,transparentComposite:u,reducedMotion:!1}):this.orrery.update({t:this.worldTime,mode:o,voiceLevel:m,az:this.az,el:this.el,expand:this.curSpread,hiddenByMap:w,reducedMotion:!1});this.backdrop.mesh.visible&&this.backdrop.update({t:this.worldTime,cold:r==="orrery"?1:c*.72,exposure:o==="hibernation"?.42:k,warmthBoost:r==="bronze_probe"?.25:0}),this.renderer.render(this.scene,this.camera)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.keyLight.dispose(),this.shadowDepth.dispose(),this.backdrop.dispose(),this.firstSignal.dispose(),this.bronzeProbe.dispose(),this.orrery.dispose(),this.astrolabe.dispose(),this.monolith.dispose(),this.nebulaEye.dispose(),this.trisolDroplet.dispose(),this.duneCitadel.dispose(),this.diagrams.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}}function Bi(){return`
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
  `}class zs extends K{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new ci;const a=this,i=t.color!==void 0?new G(t.color):new G(8355711),r=t.textureWidth||512,o=t.textureHeight||512,n=t.clipBias||0,l=t.shader||zs.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,d=new Ji,u=new se,p=new se,h=new se,m=new pe,v=new se(0,0,-1),f=new Ai,g=new se,y=new se,x=new Ai,w=new pe,k=this.camera,T=new bs(r,o,{samples:c,type:Xs}),A=new ie({name:l.name!==void 0?l.name:"unspecified",uniforms:nr.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=T.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=w,this.material=A,this.onBeforeRender=function(b,S,E){if(p.setFromMatrixPosition(a.matrixWorld),h.setFromMatrixPosition(E.matrixWorld),m.extractRotation(a.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),g.subVectors(p,h),g.dot(u)>0)return;g.reflect(u).negate(),g.add(p),m.extractRotation(E.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(h),y.subVectors(p,v),y.reflect(u).negate(),y.add(p),k.position.copy(g),k.up.set(0,1,0),k.up.applyMatrix4(m),k.up.reflect(u),k.lookAt(y),k.far=E.far,k.updateMatrixWorld(),k.projectionMatrix.copy(E.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(k.projectionMatrix),w.multiply(k.matrixWorldInverse),w.multiply(a.matrixWorld),d.setFromNormalAndCoplanarPoint(u,p),d.applyMatrix4(k.matrixWorldInverse),f.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const P=k.projectionMatrix;x.x=(Math.sign(f.x)+P.elements[8])/P.elements[0],x.y=(Math.sign(f.y)+P.elements[9])/P.elements[5],x.z=-1,x.w=(1+P.elements[10])/P.elements[14],f.multiplyScalar(2/f.dot(x)),P.elements[2]=f.x,P.elements[6]=f.y,P.elements[10]=f.z+1-n,P.elements[14]=f.w,a.visible=!1;const F=b.getRenderTarget(),q=b.xr.enabled,W=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(T),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(S,k),b.xr.enabled=q,b.shadowMap.autoUpdate=W,b.setRenderTarget(F);const _=E.viewport;_!==void 0&&b.state.viewport(_),a.visible=!0},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),a.material.dispose()}}}zs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const{sin:ke,cos:He,PI:be}=Math,mt=2*be,bt=[-1,1],qt=se,Rt=G;function xn(s,e){const t=s==="prism_labyrinth",a=s==="observatory_garden";if(!t&&!a&&s!=="hourglass_vault")return;const i=t?{color:4532827,density:.016,background:591393,sunColor:16770758,sunIntensity:2.48,sunPosition:[-8,11,-6],hemiSky:11909119,hemiGround:6694744,hemiIntensity:1.13,waterTint:new Rt(6706828),waterGlow:new Rt(1510965)}:a?{color:1393234,density:.018,background:465205,sunColor:16770733,sunIntensity:2.65,sunPosition:[-7,12,-9],hemiSky:11130878,hemiGround:1597524,hemiIntensity:1.26,waterTint:new Rt(4294792),waterGlow:new Rt(337456)}:{color:3746103,density:.015,background:592153,sunColor:16764552,sunIntensity:3.22,sunPosition:[5,16,-7],hemiSky:11517161,hemiGround:5646626,hemiIntensity:.96,waterTint:new Rt(6837610),waterGlow:new Rt(1510946)};return{garden:a,prism:t,fog:i,sky:`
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
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`}}function vo(s){const e=s.walkBounds.kind==="hub";return bt.flatMap(t=>(e?[-14,14]:[-2,18,38]).map(a=>new qt(t*(a===18?18:14),0,a)))}function fo(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(let a=0;a<4;a++)for(const i of bt)for(const r of[11,16,21,26])e.push(new qt(i*4.8,0,r).applyAxisAngle(new qt(0,1,0),a*be/2));else for(const a of bt)for(let i=-4;i<47;i+=4.5)s.stairs&&Math.abs(i-16)<6||e.push(new qt(t.curveFn(i)+a*(s.stairs&&i<12?5.8:4.7),0,i));return e}function go(s,e=[]){const t=e.length>0,a=[],i=[],r=s.walkBounds.kind==="hub";for(let c=0;c<(t?12400:5700);c++)t?e[c%e.length].toArray(a,c*3):a.push((s.rand()-.5)*53,s.rand()*12,(s.rand()-.5)*60+(r?0:21)),i.push(s.rand(),s.rand());const o=new qe;o.setAttribute("position",new Oe(a,3)),o.setAttribute("uv",new Oe(i,2));const n=s.shader(`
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
    gl_PointSize=clamp(${t?"98.":"72."}*(.58+v.y)/max(depth,.1),2.,${t?"5.":"10."});`,"add","varying float fade;"),l=new Fe(o,n);l.frustumCulled=!1,s.root.add(l)}function wn(s){const{world:e,group:t,put:a,ball:i,ring:r,brass:o,basalt:n,gold:l,rand:c,shader:d}=s,u=s.walkBounds.kind==="hub"?0:21,p=t(e,0,0,u),h=d(`
    vec3 surface=(p-vec3(0.,0.,${u}.))*vec3(1.,1.515,1.);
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
    gl_FragColor=vec4(c*(.42+n(ray.xz*9.))+vec3(.64,.89,1.)*(rim+glint),.083+.26*rim+.42*glint);`,"","alpha");h.forceSinglePass=!0;const m=d(`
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
    p.xz+=v.y*v.y*vec2(.64*sin(wind+p.y*.33),.33*cos(.76*wind+p.y*.41));`,"alpha");m.forceSinglePass=!0;const v=mt/16,f=26,g=32,y=1.38,x=new We(g,256,24,0,mt,be/2-y,y);a(p,h,x).scale.y=f/g;for(let w=0;w<16;w++){const k=t(p,0,0,0,(w+.5)*v);for(const[A,b,S]of[[n,g,.23],[o,31.61,.083],[o,32.31,.064]])r(k,A,b,S,0,0,0,y).scale.y=f/g;const T=(A,b,S=g)=>new qt(S*He(b)*He(A*v),f*ke(b),-S*He(b)*ke(A*v));r(t(k,0,0,0,v/2),o,31.94,.085,0,0,0,y).scale.y=f/g;for(const A of bt){const b=Array.from({length:25},(E,P)=>T(.5+.25*A+.246*He(P*be/24),.176+.155*ke(P*be/24),31.91));a(k,o,new Tt(new ia(b),28,.077,6));const S=t(k,0,0,0,v*(.5+.25*A));r(S,o,.69,.059,29.52,9.25).rotation.set(0,be/2,.45,"ZXY"),i(S,l,.104,29.52,9.25,0)}for(let A=0;A<8;A++)i(k,o,.36,g*He(A*y/8),f*ke(A*y/8),0).scale.y=1.38;for(let A=0;A<16;A++){const b=.43+c()*.78,S=g*He(b),E=f*ke(b),P=(E-3.8)*(.56+.44*c()),F=c()*mt,q=.33+.24*c(),W=new X(1,1,1,22),{position:_,uv:O}=W.attributes;for(let z=0;z<_.count;z++){const R=1-O.getY(z),V=(O.getX(z)-.5)*2*q;_.setXYZ(z,S+R*.44*ke(F+7*R)+V*He(F+R*2),E-P*R,R*2.35*He(F+R*3)+V*ke(F+R*2)),O.setY(z,R)}a(k,m,W)}}for(let w=1;w<=8;w++){const k=y*w/8,T=g*He(k),A=f*ke(k);r(p,o,T,w%4?.062:.19,0,A).rotation.x=be/2,w%4===0&&(r(p,l,T,.028,0,A-.23).rotation.x=be/2)}kn(s),Sn(s),go(s)}function ui(s,e,t){const{put:a,ring:i,brass:r,gold:o}=s;a(e,r,new Ia(.914*t,t,96)),i(e,r,t,.018*t),i(e,o,.916*t,.004*t);for(let n=0;n<120;n++){const l=n*mt/120,c=n%10===0,d=(c?.957:.975)*t;if(c)a(e,o,new ne(.013*t,.067*t,.01*t),He(l)*d,ke(l)*d,0).rotation.z=l-be/2;else for(const u of bt)a(e,s.basalt,new X(.006*t,.031*t),He(l)*d,ke(l)*d,u*.0018*t).rotation.z=l-be/2}}function kn(s){const{repeat:e,ball:t,ring:a,put:i,brass:r,gold:o,spin:n,stone:l,world:c}=s,d=vo(s);for(const{x:u,z:p}of d)n(c,l,u,-.4,p,[[2.6,0],[2.5,.87],[1.9,1.1],[1.34,1.35],[.69,2.1],[1.1,2.5]]),a(c,r,1.11,.12,u,2.05,p).rotation.x=be/2,t(c,o,.53,u,8,p),a(c,r,6.08,.14,u,8,p).rotation.z=be/2;for(const u of bt){const p=new H,h=u<0?5.42:4.29;ui(s,p,h),a(p,r,h,.078).rotation.x=be/2,a(p,r,h,.052).rotation.y=be/2,i(p,r,new re(.055,.055,2*h,8)),t(p,r,.39,h,0,0),a(p,o,.43,.029,h,0,0),e(s,p,d.length,(m,v,f)=>{m.position.copy(d[v]).y=8,m.rotation.set(.73*u,v*2.39+f*.083*u,.52+ke(f*.084+v)*.37,"YXZ")})}}function Sn(s){const{repeat:e,group:t,ball:a,ring:i,put:r,spin:o,brass:n,gold:l,stone:c}=s,d=fo(s),u=new H;o(u,c,0,-.32,0,[[.54,0],[.54,.48],[.35,.55],[.23,.7],[.19,.95],[.34,1.05],[.51,1.32],[.48,1.44],[.56,1.51],[.5,1.56],[0,1.56]],16);for(const[f,g]of[[.23,.36],[.66,.25],[1.16,.54]])i(u,n,g,.039,0,f).rotation.x=be/2;const p=s.shader(`
    float x=abs(v.x*2.-1.), u=fract(v.y), ivy=step(1.,v.y);
    float blade=fract(u*mix(11.,5.,ivy)-x*.39+ivy*step(.5,v.x)*.5);
    float edge=sin(blade*3.14159)*sin(u*3.14159);
    if(x>max(.04,edge))discard;
    vec3 green=mix(vec3(.05,.29,.44),vec3(.018,.28,.092),H);
    vec3 light=mix(vec3(.22,.74,1.),vec3(.59,.98,.17),H);
    gl_FragColor=vec4(green*(.19+.78*u)+light*(.27*edge*x+.19*exp(-x*39.)+ivy*(.063+.49*x*x+.12*blade)),1.);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","solid");for(let f=0;f<23;f++){const g=f>=18,y=f%3,x=2.4*f,w=new X(1,1,2,12),{position:k,uv:T}=w.attributes;for(let A=0;A<k.count;A++){const b=T.getY(A),S=T.getX(A)-.5,E=g?.49+.19*ke(be*b):.08+(.98-.23*y)*b;k.setXYZ(A,.52*S+(g?.12*ke(b*7):0),1.25+(g?-b*(.87+.16*He(x)):.46*ke(be*b)+(.31*y-.12)*b)-.12*Math.abs(S),E),g&&T.setY(A,b+1)}r(u,p,w).rotation.y=x}e(s,u,d.length,(f,g)=>{f.position.copy(d[g]),f.rotation.y=2.4*g});const h=new H,m=s.shader(`
    float tip=pow(v.y,3.);
    vec3 pearl=mix(vec3(.34,.79,1.),vec3(1.,.67,.24),H);
    gl_FragColor=vec4(pearl*(.62+1.68*tip),.39+.38*tip);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","alpha");m.forceSinglePass=!0;for(let f=0;f<14;f++){const g=t(h,0,-.11,0,f*mt/14),y=o(g,m,0,.19,.19,[[0,-.28],[.12,-.11],[.11,.05],[0,.32]],8);y.scale.z=.31,y.rotation.x=f%2?.54:1.13}a(h,l,.133,0,.074,0),i(h,n,.28,.021).rotation.x=be/2;const v=s.shader(`
    vec3 c=mix(vec3(.26,.64,1.),vec3(1.,.57,.14),H);
    gl_FragColor=vec4(c,1.3*exp(-length(v-.5)*11.));`,"p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*position;");r(h,v,new X(3.2,3.2)),e(s,h,d.length,(f,g,y)=>{f.position.copy(d[g]),f.position.z+=1.75,f.position.x+=.68*ke(g*7),f.position.y=.38+.1*ke(y*.71+g*2.39),f.rotation.y=.17*y+g})}function Mn(s){const{repeat:e,put:t,ring:a,ball:i,brass:r,basalt:o,gold:n}=s,l=vo(s),c=new H,d=new ea;for(let h=0;h<64;h++)for(const[m,v]of[[0,6.52],[.14,7.09],[.56,7.09],[.72,6.52]]){const f=mt*(h+m)/64;!h&&m===0?d.moveTo(v,0):d.lineTo(He(f)*v,ke(f)*v)}const u=new lr;u.absarc(0,0,5.92,0,mt,!0),d.holes.push(u),t(c,r,new ta(d,{depth:.38,bevelSegments:1,bevelSize:.045,bevelThickness:.05,curveSegments:36}),0,0,-.19),a(c,o,5.77,.16),a(c,n,6.08,.027,0,0,.25),a(c,r,4.76,.083),ui(s,c,2.34);for(let h=0;h<12;h++){const m=s.group(c);m.rotation.z=h*mt/12,t(m,r,new re(.09,.24,5.39,8),0,3.19,0),a(m,r,.71,.054,0,5.07).scale.y=.91,i(m,n,.091,0,5.77,.16)}t(c,o,new re(.77,.77,1.08,24)).rotation.x=be/2,a(c,r,.81,.122,0,0,.43),e(s,c,l.length*2,(h,m,v)=>{const f=l[m%l.length],g=Math.sign(f.x),y=m>=l.length;h.position.copy(f),h.position.y=y?-.44:1.28,y&&(h.position.x-=g*4.6,h.position.z+=s.walkBounds.kind==="hub"?3:6.8),h.scale.setScalar(y?.54:1+.105*He(m*2.4)),h.rotation.set(y?-1.31:-.39+.21*ke(m),-g*.52,m+g*v*(y?.103:-.056),"YXZ")});const p=new H;for(const h of bt)t(p,r,new re(.048,.1,12,8),h*.19,-6,0);a(p,r,1.37,.17,0,-12),a(p,n,1.12,.036,0,-12),i(p,r,.89,0,-12,0).scale.z=.24,e(s,p,l.length,(h,m,v)=>{h.position.copy(l[m]),h.position.x*=.72,h.position.z-=5.4,h.position.y=15.4,h.rotation.set(0,Math.sign(h.position.x)*-.51,.29*ke(v*.56+m*be),"YXZ")})}function Cn(s){const{repeat:e,put:t,ring:a,oak:i,brass:r,tile:o}=s,n=new H,l=new H,c=new H,d=(p,h,m,v,f,g)=>t(n,i,new ne(v,f,g),p,h,m);d(0,0,0,.86,.11,.82),d(0,.92,-.36,.87,.19,.086);for(const p of bt)d(.35*p,.18,-.36,.072,1.58,.075),d(.35*p,-.33,.36,.076,.65,.076).rotation.x=-.062,d(.35*p,-.37,0,.039,.045,.73);for(let p=-2;p<=2;p++)d(.118*p,.45,-.36,.049,.79,.052);for(const p of bt){const h=s.group(l,p*.036,p*.054,0);h.rotation.z=p*.16;for(const m of[[[0,0],[.14,0],[.22,.29],[.2,.31],[.118,.052],[0,.05]],[[0,-.05],[.21,-.05],[.38,.01],[.39,.03],[.22,-.019],[0,-.019]]]){const v=new dt(m.map(([f,g])=>new Ye(f,g)),18,p<0?be:0,be-.12);t(h,o,v)}a(h,r,.21,.012,0,.303,0,be-.12).rotation.set(be/2,0,p<0?be/2:-be/2)}a(l,o,.089,.023,.24,.18,0),ui(s,c,.56),a(c,r,.105,.023,0,.66);for(const p of[-.94,1.24])t(c,r,new as(.035,.48,6),-.21*ke(p),.21*He(p),0).rotation.z=p;const u=fo(s);for(const[p,h]of[n,l,c].entries()){const m=u.filter((v,f)=>f%3===p);e(s,h,m.length,(v,f,g)=>{v.position.copy(m[f]),v.position.y=1.6+f*7%5*.81+.28*ke(.47*g+f),v.rotation.set(.58*ke(f*7)+.21*He(.33*g+f),.71*f+.27*ke(g*.17),.68*He(f*2+.24*g)),v.scale.setScalar(p===1?1.56:1)})}}function Tn(s){const{ring:e,group:t,wire:a,ball:i,brass:r,basalt:o,gold:n,world:l,rand:c}=s,d=s.walkBounds.kind==="hub",u=d?-36:-13,p=d?15.6:19,h=t(l,0,p,u),m=[];for(const v of bt){for(let f=0;f<12;f++){const g=f*mt/12,y=c()<.31,x=t(h,0,0,0,g);x.rotation.z=y?v*.075:0;const w=y?.31:.517;for(const[k,T,A,b]of[[o,12,9,.48],[r,12,8.52,.19],[n,12.13,8.26,.051],[r,12,9.54,.27],[r,10.96,9,.14]])e(x,k,T,b,0,v*A,0,w).rotation.x=-be/2;i(x,r,.46,12,v*9,0),f%6!==3&&a(x,r,.102,[12,v*9,0],[10.8,v*6.4,0],[8.5,v*4.2,0],[y?8.2:7,v*(y?3.9:0),0])}for(let f=0;f<4;f++){const g=(f-1.5)*.39;m.push(new qt(v*12*He(g),p-9,u+12*ke(g)))}}go(s,m),Mn(s),Cn(s)}function Pn(s){const{repeat:e,put:t,ring:a,world:i,shader:r,brass:o,gold:n,rand:l}=s,c=s.walkBounds.kind==="hub",d=`
    vec3 eye=(cameraPosition-p)/max(.001,length(cameraPosition-p));
    vec3 facet=axis/max(.001,length(axis)), ray=reflect(-eye,facet);
    float incidence=min(1.,abs(dot(facet,eye))), rim=pow(1.-incidence,3.);
    float warmth=smoothstep(.28,.9,H), phase=13.*incidence+ray.y*4.+.72*sin(ray.x*6.+t*.08);
    vec3 metal=mix(vec3(.58,.8,1.),vec3(1.,.61,.24),warmth);
    vec3 film=mix(vec3(.047,.14,.86),vec3(.69,.17,.58),warmth);
    film=mix(film,mix(vec3(.62,.85,1.),vec3(.018,.85,.88),warmth),smoothstep(.0,.93,sin(phase)));
    film=mix(film,metal,smoothstep(.0,.96,-sin(phase)));
    float shine=pow(max(0.,1.-abs(ray.y-.38+.25*ray.x)),14.);`,u="p=(instanceMatrix*vec4(p,1.)).xyz; axis=mat3(instanceMatrix)*normal;",p=r(d+`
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
    gl_FragColor=vec4(mix(haze,c,exp(-.00051*dist*dist)),1.);`,u+"tangent=normalize(instanceMatrix[0].xyz)*normal.z;","solid","varying vec3 axis,tangent;"),h=new H,m=[];s.bevel(h,new St({color:1051427,roughness:.21,metalness:.63}),3.9,11,.86,0,0,0,.19);for(const k of bt)t(h,p,new X(3.56,10.64),0,0,k*.434).rotation.y=k<0?be:0,t(h,o,new ne(3.84,.104,.88),0,k*5.14,0),t(h,n,new ne(.012,10.34,.075),k*1.953,0,0);for(let k=0;k<3;k++){const T=15+k*10,A=16+k*12;for(let b=0;b<A;b++){const S=mt*(b+.5)/A,E=T*ke(S),P=(T+(c?0:15))*He(S)+(c?0:21);if(c?Math.min(Math.abs(E),Math.abs(P))<6.9:Math.abs(E)<(Math.abs(P-16)<9?13:9))continue;const F=.68+.41*k+.38*l();m.push({x:E,z:P,h:F,y:.91+5.5*F+l()*1.34,a:S+be+.22*ke(b*1.7),row:k})}}e(s,h,m.length,(k,T,A)=>{const{x:b,y:S,z:E,h:P,a:F}=m[T];k.position.set(b,S+.28*ke(.37*A+T),E),k.rotation.y=F,k.scale.y=P});const v=new H,f=r(d+`
    float edge=min(min(v.x,v.y),1.-v.x-v.y);
    vec3 c=film*(.06+.88*rim+shine*1.72)+metal*(.042+1.6*exp(-edge*46.));
    gl_FragColor=vec4(c,.71);`,u,"alpha","varying vec3 axis;");f.forceSinglePass=!0,a(v,o,1.52,.045).rotation.x=be/2,a(v,n,1.48,.016).rotation.x=be/2;for(let k=0;k<9;k++){const T=k*be/4,A=k?1.5:0,b=k?.23:1.04;t(v,f,s.octahedron().scale(b,b*2.39,b),A*He(T),k?-.34:0,A*ke(T))}const g=m.filter(k=>!k.row),y=m.filter(k=>k.row===2);e(s,v,g.length,(k,T,A)=>{const{x:b,z:S}=g[T];k.position.set(b*.66,9.8+1.41*ke(T*4.2)+.32*ke(A*.4+T),c?S*.66:S),k.rotation.y=.19*A+T});const x=r(`
    float d=abs(v.x-.5);
    vec3 c=mix(vec3(.28,.57,1.),vec3(1.,.52,.14),smoothstep(.28,.9,H));
    c=mix(c,vec3(.3,.72,1.),smoothstep(.49,.57,v.x));
    gl_FragColor=vec4(c,(exp(-d*56.)+.18*exp(-d*8.))*sin(v.y*3.14159)*.72);`);x.forceSinglePass=!0,g.forEach(({x:k,z:T},A)=>{const b=y[(Math.floor(A*y.length/g.length)+Math.round(y.length*.31))%y.length],S=new qt(k,7.8,T),E=new qt(b.x,b.y+b.h*5,b.z).sub(S),P=t(i,x,new X(1.7,E.length()));P.position.copy(S).addScaledVector(E,.5),P.quaternion.setFromUnitVectors(new qt(0,1,0),E.normalize())});const w=new Ma;return w.position.set(6,4,8),s.root.add(w),k=>w.color.setHex(4550143).lerp(new Rt(16751037),k)}function _n(s,e,t=!1){e.ring=(o,n,l,c,d=0,u=0,p=0,h=mt)=>{const m=Math.max(6,Math.ceil((l>10?96:l>3?60:l>1?36:20)*h/mt));return e.put(o,n,new Xe(l,c,5,m,h),d,u,p)},e.ball=(o,n,l,c,d,u)=>e.put(o,n,new We(l,l>.4?14:8,l>.4?9:5),c,d,u);const a=t?Pn(e):void 0;s?wn(e):t||Tn(e);const r=[[e.brass.color,11388126,16760163],[e.brass.emissive,1450556,5515526],[e.stone.color,4543858,s?6586496:t?4470887:5718856],[e.basalt.color,2500928,s?1518386:t?1445675:2235176],[e.oak.color,8225434,12745280],[e.gold.color,9096191,16757598]].map(([o,n,l])=>({target:o,frost:new Rt(n),amber:new Rt(l)}));return o=>{const n=t?ue.smoothstep(o,.28,.9):o;a?.(n);for(const{target:l,frost:c,amber:d}of r)l.lerpColors(c,d,n);e.gold.color.multiplyScalar(2.6)}}const{sin:Pa,cos:Vt,PI:Ne}=Math,$i=2*Ne,ss=se,En=1417,_s="vec3 ink=mix(vec3(.41,.72,1.),vec3(1.,.43,.088),smoothstep(.28,.9,H));";function An(s){return{fog:{color:4794685,density:.016,background:1181982,sunColor:16764826,sunIntensity:2.4,sunPosition:[-9,14,-7],hemiSky:11774943,hemiGround:5713987,hemiIntensity:1.04,waterTint:new G(5783643),waterGlow:new G(1576224)},sky:`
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
    gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.13,y)),1.);`}}function es(s,e,t,a,i){const r=new _e(t,a,i.length);return r.name=e,i.forEach((o,n)=>r.setMatrixAt(n,o)),s.root.add(r),r}function In(s){const e=[];for(const t of[!1,!0]){const a=()=>t?12+Math.floor(s.rand()*5):6+Math.floor(s.rand()*4);if(s.walkBounds.kind==="hub"){const i=t?31:19,r=t?8:5,o=t?.29:.44;for(let n=0;n<4;n++)for(let l=0;l<r;l++){const c=n*Ne/2+o+l*(Ne/2-2*o)/(r-1);e.push({x:i*Pa(c),z:i*Vt(c),yaw:c+Ne,width:t?3.96:2.78,rows:a(),rise:t?2.16:1.69})}}else{const i=t?16:10;for(let r=0;r<i;r++){const o=(r/(i-1)-.5)*Ne,n=21.5+(t?37.5:28.35)*o*2/Ne,l=(t?19:10.8)+5*Vt(o),c=-5*Ne*Pa(o)/(t?75:56.7);for(const d of[-1,1])e.push({x:d*l,z:n,yaw:d*(Math.atan(c)-Ne/2),width:t?4.59:5.54,rows:a(),rise:t?2.28:1.79})}}}return e}function zn(s,e){const t=[],a=[],i=[],r=[],o=new pe,n=new pe;function l(m,v,f,g,y,x,w){n.makeScale(y,x,w).setPosition(v,f,g),m.push(new pe().multiplyMatrices(o,n))}e.forEach(({x:m,z:v,yaw:f,width:g,rows:y,rise:x},w)=>{o.makeRotationY(f).setPosition(m,0,v);const k=y*x,T=g*.84,A=T/3;l(t,0,k/2-.6,-.9,g,k+1.2,1.8),l(t,0,-.36,0,g*1.04,1.18,1.44);for(const S of[-1,1])l(t,S*g*.459,k/2,.27,g*.108,k+.73,.94),l(a,S*g*.459,k/2,.76,.072,k+.91,.083),l(a,S*g*.459,k+.62,.27,.15,1.65,.15);for(let S=0;S<=y;S++){const E=S*x,P=S%3===0||S===y;if(l(t,0,E,.31,g,P?.28:.12,P?1.56:.87),l(a,0,E+.045,P?1.104:.759,g,.049,.048),P){l(a,0,E+.49,1.04,g,.054,.054);for(let F=-2;F<=2;F++)l(a,g*F*.239,E+.29,1.04,.037,.42,.037)}if(S===y)break;l(i,0,E+x*.5,.014,T,x,1);for(let F=-1;F<=1;F++){const q=.106+.051*s.rand();l(r,F*A,E+x*.46,.34,q,x*(.42+.22*s.rand()),q)}}const b=s.group(s.world,m,k+.2,v,f);s.put(b,s.brass,new Xe(T*.46,.071,5,24,Ne)),s.put(b,s.gold,new Xe(T*.39,.024,5,24,Ne)),s.put(b,s.brass,new re(.052,.15,T*.98,7),0,T*.29,0),s.put(b,s.gold,new pt(.15),0,T*.8,0).scale.y=1.86,w%3===0&&s.ring(b,s.brass,.38,.042,0,T*.6)});const c=new St({color:2103338,metalness:.37,roughness:.31});es(s,"Archive towers",new ne,c,t),es(s,"Gallery rails",new ne,s.brass,a);const d="p=(instanceMatrix*vec4(p,1.)).xyz; seed=float(gl_InstanceID)*2.39996;",u="varying float seed;",p=s.shader(`
    ${_s}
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
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00031)),1.);`,d,"solid",u);p.side=Pe,es(s,"Recesses",new X,p,i);for(let m=r.length-1;m>0;m--){const v=Math.floor(s.rand()*(m+1));[r[m],r[v]]=[r[v],r[m]]}const h=s.shader(`
    ${_s}
    float endcap=abs(v.y-.5);
    float flame=.54+.31*sin(seed+t*.69)+.15*sin(3.1*seed+t*1.6);
    float wick=exp(-abs(sin(v.x*12.56637))*3.);
    float brass=.046+.37*exp(-abs(endcap-.435)*119.);
    float light=(.44+wick+1.16*exp(-endcap*5.))*(.27+1.73*flame);
    vec3 c=ink*mix(light,brass,smoothstep(.361,.39,endcap));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00038)),1.);`,d,"solid",u);h.side=Pe,es(s,"Archived watches",new re(1,1,1,7),h,r.slice(0,En))}function Fn(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(let n=0;n<4;n++)for(const l of[.51,.785,1.06]){const c=n*Ne/2+l,d=l===.785?12.4:15;e.push(new ss(d*Pa(c),0,d*Vt(c)))}else for(let n=-4;n<=46;n+=6)for(const l of[-1,1])s.stairs&&Math.abs(n-16)<8||e.push(new ss(t.curveFn(n)+l*7.23,0,n));const a=Array.from({length:720},(n,l)=>{const c=.21+s.rand()*.29,d=e[Math.floor(s.rand()*e.length)];return new pe().makeScale(c*(l%3?.73:.24),c,1).setPosition(d)}),i=new X(1,1,3,6),r=i.attributes.position;for(let n=0;n<r.count;n++)r.setZ(n,.44*r.getY(n)**2+.13*r.getX(n)**2);i.computeVertexNormals();const o=s.shader(`
    ${_s}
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
    fade=smoothstep(.0,.08,progress)*(1.-smoothstep(.76,1.,progress))*(.69+.23*cos(tilt));`,"alpha","varying float fade,slip;");o.forceSinglePass=!0,es(s,"Index slips and parchment",i,o,a).frustumCulled=!1}function Dn(s,e){const{world:t,group:a,brass:i,gold:r,put:o,repeat:n}=s,l=s.walkBounds.kind==="hub",c=[];for(const h of l?[0,1,2,3]:[3,6,9]){const m=l?h*Ne/2:0,v=e[l?h*5:2*h],f=l?19*Pa(.44):Math.abs(v.x),g=l?19*Vt(.44):v.z,y=a(t,g*Pa(m),0,g*Vt(m),m),x=l?16.8:19.6,w=l?12.1:15.8;c.push(new ss(y.position.x,w,y.position.z));for(const[k,T,A]of[[0,0,.115],[.25,1.16,.045],[-.25,1.16,.045]]){const b=Array.from({length:25},(S,E)=>{const P=(E-12)/12,F=(Math.cosh(P*1.42)-1)/(Math.cosh(1.42)-1);return new ss(P*f,x-T-(x-T-9.2)*F,k)});o(y,i,new Tt(new ia(b),32,A,6))}o(y,i,new re(.047,.063,x-w,8),0,(x+w)/2,0);for(const k of[.49,.75])s.ring(y,i,k,.053,0,x-1.42)}if(l){c.push(new ss(0,16.3,0));for(const h of[3.8,4.2])s.ring(t,i,h,.077,0,19.5).rotation.x=Ne/2;for(let h=0;h<4;h++){const m=a(t,0,0,0,h*Ne/2);s.wire(m,i,.068,[0,16.3,0],[0,17.1,2],[0,19.5,4],[0,15.56,10],[0,16.8,19*Vt(.44)])}}const d=new H,u=new H;for(const h of[2.78,3.07])o(d,i,new Xe(h,.052,5,64));o(d,r,new Xe(2.84,.018,5,64));for(let h=0;h<48;h++){const m=h*$i/48,v=h%4===0;o(d,v?r:i,new ne(v?.086:.04,v?.58:.19,.052),2.94*Vt(m),2.94*Pa(m)).rotation.z=m-Ne/2}n(s,d,c.length*2,(h,m,v)=>{const f=m%2?1:-1;h.position.copy(c[m>>1]),h.rotation.set(Ne/2+f*.46,v*.094*f+m,v*.13*f,"YXZ"),h.scale.setScalar(m%2?.78:1)});for(const h of[.79,1.81]){o(u,i,new Xe(h,.064,6,48)).rotation.x=Ne/2,o(u,r,new Xe(h,.027,5,48),0,-.091,0).rotation.x=Ne/2;for(let m=0;m<12;m++){const v=a(u,0,0,0,m*$i/12),f=.53+.38*Vt(m*Ne/2)+(h<1?.96:0);o(v,i,new re(.016,.029,f,5),h,-f/2,0),o(v,r,new pt(.098),h,-f,0).scale.y=2.89,m%2===0&&s.wire(v,i,.032,[0,1.68,0],[h*.39,.63,0],[h,0,0])}}o(u,r,new We(.59,16,10)).scale.y=1.8;const p=s.shader(`
    ${_s}
    float d=length(v-.5);
    gl_FragColor=vec4(ink,(exp(-d*11.)+.23*exp(-d*5.))*exp(-dist*.018));`,"p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*position;");p.side=Pe,o(u,p,new X(12,12)),n(s,u,c.length,(h,m,v)=>{h.position.copy(c[m]),h.rotation.y=.071*v+m})}function Rn(s){const e=In(s);zn(s,e),Fn(s),Dn(s,e);const t=new Ma;t.position.set(6,5,11),s.root.add(t);const i=[[t.color,8961791,16755542],[s.gold.color,11854847,16757842],[s.brass.color,12241890,16429924],[s.brass.emissive,1451064,5448712],[s.stone.color,4345451,5981520],[s.basalt.color,2107448,2364963],[s.oak.color,8617877,12745280]].map(([r,o,n])=>({target:r,frost:new G(o),amber:new G(n)}));return r=>{const o=ue.smoothstep(r,.28,.9);for(const{target:n,frost:l,amber:c}of i)n.lerpColors(l,c,o);s.gold.color.multiplyScalar(2.8),t.intensity=1.37-.52*o}}const{sin:Le,cos:ze,PI:Wt}=Math,ii=2*Wt,ba=[-1,1],ns=`
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.47,.78,1.),vec3(1.,.51,.123),heat);`,On=`
  ${ns}
  vec3 d=ray/max(length(ray),.00001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*132.,cell=floor(grid);
  vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+15.),hash(cell-8.));
  float stars=exp(-dot(delta,delta)*103.)*smoothstep(.81,1.,hash(cell));
  vec3 c=vec3(.003,.005,.028)+vec3(.76,.87,1.)*stars;
  vec2 q=dome*5.2+t*vec2(.004,-.002);
  q+=.78*vec2(n(q),n(q+19.));
  float cloud=.56*n(q)+.26*n(q*2.7)+.13*n(q*6.4)+.05*n(q*15.);`,Ln=s=>`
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
  c+=mix(gold,vec3(1.),.3)*2.1*exp(-rim*390.);`,qn=`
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
  c+=vec3(1.,.93,.75)*2.6*exp(-node*node*1310.);`;function Wn(s,e){const t=s==="origami_star_cathedral";if(!t&&s!=="solaris_mirror_atoll")return;const a={color:t?4465474:7418925,density:t?.016:.019,background:723233,sunPosition:[-8,11,-7],sunColor:16763539,sunIntensity:2.8,hemiSky:13287935,hemiGround:5448244,hemiIntensity:1.1,waterTint:new G,waterGlow:new G},i=On+(t?qn:Ln(e))+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);";function r(o){t?Un(o):$n(o);const l=[[o.gold.color,11332351,16757831],[o.brass.color,11915242,16166227],[o.brass.emissive,1254201,4791556],[o.basalt.color,2636113,2562344],[o.stone.color,5268102,t?8545396:5781302],[a.waterTint,8627403,t?11571888:10643029],[a.waterGlow,464439,t?2101037:1772822]].map(([p,h,m])=>[p,new G(h),new G(m)]),c=new G,d=new G(10472703),u=new G(16763539);return p=>{const h=ue.smoothstep(p,.28,.9);for(const[m,v,f]of l)m.lerpColors(v,f,h);o.gold.color.multiplyScalar(2.6),a.sunColor=c.lerpColors(d,u,h).getHex(),a.sunIntensity=2.1+.7*h,a.hemiIntensity=1.32-.22*h}}return{fog:a,sky:i,build:r}}function Bn(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(const[a,i,r]of[[8,15,1.08],[12,36,1.02]])for(let o=0;o<a;o++){const n=(o+(a===12?.5:0))*ii/a;e.push({x:i*Le(n),z:i*ze(n),yaw:n,size:r})}else{for(let a=0;a<8;a++){const i=a*8-7,o=s.stairs&&Math.abs(i-16)<9?15.8:9.5+1.1*ze(i*.19);for(const n of ba){const l=t.curveFn(i)+n*o;e.push({x:l,z:i,yaw:n*(.33+.14*Le(a)),size:1+.12*ze(a)})}}for(const a of[-14,55])e.push({x:0,z:a,yaw:0,size:1.72})}return e}function $n(s){const e=Bn(s),t=new H,a=new H,{put:i,spin:r,brass:o,gold:n,repeat:l}=s,c=new St({color:2166553,roughness:.21,metalness:.46}),d=s.shader(`
    ${ns}
    float ribs=.78+.22*sin(v.y*79.);
    float core=1.-smoothstep(.05,.49,abs(v.y-.5));
    vec3 silk=mix(vec3(.18,.42,1.),vec3(1.,.075,.012),heat);
    vec3 c=mix(silk,gold*2.7,core*core)*ribs*(1.25+.1*sin(t*1.4+p.x));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","solid"),u=s.shader(`
    ${ns}
    gl_FragColor=vec4(gold,exp(-length(v-.5)*8.)*.47*exp(-.027*dist));`,"p=(instanceMatrix*vec4(0.,-1.99,0.,1.)).xyz+transpose(mat3(viewMatrix))*p*length(instanceMatrix[0].xyz);");u.side=Pe;for(const m of ba){const v=m*3.46;r(t,c,v,0,0,[[.44,0],[.44,.52],[.35,.67],[.256,7.23]],14);for(const[f,g,y]of[[.42,.47,.21],[.81,.37,.075],[5.3,.32,.13],[6.88,.41,.19]])i(t,o,new re(g,g,y,14),v,f,0),i(t,n,new re(g,g,.032,14),v,f+y*.5,0);i(t,o,new ne(.13,.74,.62),m*3.94,5.63,0)}i(t,c,new ne(8.76,.41,.5),0,5.7,0),i(t,o,new ne(8.77,.066,.52),0,5.53,0),i(t,o,new ne(.87,1.3,.36),0,6.42,0),i(t,c,new ne(.73,1.15,.39),0,6.42,0);for(const m of ba)s.ring(t,n,.224,.024,0,6.42,.207*m);for(const[m,v,f,g]of[[o,7.12,.18,.77],[c,7.41,.4,1.08],[n,7.64,.06,1.1]]){const y=new ne(10.5,f,g,24),x=y.attributes.position;for(let w=0;w<x.count;w++)x.setY(w,x.getY(w)+.77*(x.getX(w)/5.25)**4);y.computeVertexNormals(),i(t,m,y,0,v,0)}const p=s.walkBounds.kind==="hub",h=(m,v)=>(p?1.68:.92)+.16*Le(.29*v+m);l(s,t,e.length,(m,v,f)=>{const{x:g,z:y,yaw:x,size:w}=e[v];m.position.set(g,h(v,f),y),m.rotation.y=x,m.scale.setScalar(w)}),i(a,o,new re(.019,.019,1.29,6),0,-.64,0),r(a,o,0,-1.34,0,[[.03,.28],[.15,.24],[.19,.08],[.25,0],[.25,-.052],[.12,-.06]],12),r(a,d,0,-1.99,0,[[.21,-.57],[.36,-.39],[.41,0],[.36,.39],[.21,.57]],14);for(const m of[-1.4,-2.58])i(a,c,new re(.24,.24,.1,12),0,m,0);i(a,n,new pt(.096),0,-2.72,0);for(const m of[-1,0,1])i(a,d,new re(.014,.034,.59,5),.05*m,-3.06,0).rotation.z=m*.063;i(a,u,new X(5,5)),l(s,a,e.length*2,(m,v,f)=>{const g=v>>1,{x:y,z:x,yaw:w,size:k}=e[g],T=(v%2?1:-1)*2.26*k;m.position.set(y+T*ze(w),h(g,f)+5.5*k,x-T*Le(w)),m.rotation.set(.07*ze(f*.81+g),w,.14*Le(.97*f+v),"YXZ"),m.scale.setScalar(p?.78*k:k)}),Hn(s,e)}function Hn(s,e){const{put:t,brass:a,gold:i,basalt:r,repeat:o,walkBounds:n}=s,l=new H,c=new H,d=new St({color:8623432,emissive:1516553,flatShading:!0});for(let h=0;h<7;h++){const m=h*Wt/3,v=h?.41:.67,f=h?.59+.87*s.rand():1.57,g=h?1.01*ze(m):0,y=h?1.01*Le(m):0,x=h?-.28*s.rand():0;t(l,r,new re(v,.13,f,6),g,x-f/2,y),t(l,d,new re(.89*v,v,.1,6),g,x+.05,y),t(l,a,new re(v,.98*v,.045,6),g,x-.041,y)}const u=[],p=[];for(const{x:h,z:m,yaw:v,size:f}of e)for(const g of ba){const y=3.46*g*f;u.push({x:h+y*ze(v),z:m-y*Le(v),yaw:v,size:f*.89})}for(let h=0;h<16;h++){const m=n.kind==="hub",v=h%2?1:-1,f=m?h*ii/16:v*(1.16+.28*ze(h)),g=m?39*Le(f):v*(20+4*s.rand()),y=m?39*ze(f):(h>>1)*9-10;(h%2||!m)&&p.push({x:g,z:y,yaw:f,size:.8+.65*s.rand()});for(let x=0;x<5;x++)u.push({x:g+6*s.rand()-3,z:y+6*s.rand()-3,yaw:x,size:.4+1.6*s.rand()})}o(s,l,u.length,(h,m,v)=>{const{x:f,z:g,yaw:y,size:x}=u[m],w=m<2*e.length?(n.kind==="hub"?1.1:.46)+.14*Le(.29*v+(m>>1)):1.8+1.6*ze(m)+.29*Le(m+.3*v);h.position.set(f,w,g),h.rotation.y=y,h.scale.set(x,x*(1.3+.59*Le(m)),x)}),s.ring(c,a,3.8,.127),s.ring(c,i,3.57,.038),s.ring(c,i,4.2,.026,0,0,0,1.42*Wt);for(let h=0;h<24;h++){const m=h*ii/24;t(c,h%3?a:i,new pt(.11),3.98*Le(m),3.98*ze(m),0).scale.setScalar(h%3?.6:1.5)}o(s,c,p.length,(h,m,v)=>{const{x:f,z:g,yaw:y,size:x}=p[m];h.position.set(f,8.5+x*2+2*Le(m)+.52*ze(.21*v+m),g),h.rotation.set(.21*ze(m+v*.1),y,.083*v+m,"YXZ"),h.scale.setScalar(x)})}class vi{positions=[];uv=[];face(e,t,a){this.positions.push(...e,...t,...a),this.uv.push(1,0,0,1,0,0)}panel(e,t,a,i){this.face(e,t,a),this.face(e,a,i)}geometry(){const e=new qe;return e.setAttribute("position",new Oe(this.positions,3)),e.setAttribute("uv",new Oe(this.uv,2)),e.computeVertexNormals(),e}}function yo(s,e=!1){return s.shader(`
    ${ns}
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
    p=(instanceMatrix*vec4(p,1.)).xyz;`,"solid")}function Un(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(let r=0;r<4;r++){const o=r*Wt/2;for(const[n,l]of[[13,.86],[22,1.14],[33,1.53]])e.push({x:n*Le(o),z:n*ze(o),yaw:o,size:l})}else for(let r=-9;r<=55;r+=8){const o=s.stairs&&Math.abs(r-16)<9;e.push({x:o?0:t.curveFn(r),z:r,yaw:0,size:o?1.72:1+.12*ze(r*.31)})}const a=new vi,i=new H;for(const r of ba){let o=function(c,d,u){const p=c*Wt/10,h=(c%2?.54:1)*u;return[r*(7.2+h*ze(p)),d,h*Le(p)]},n=function(c,d,u){return[r*d,u+(c%2?.66:0),(c-4)*.37]};const l=c=>o(c,13+3*ze(c*Wt/5),1.83);for(let c=0;c<20;c++)a.panel(o(c,-.4,1.63),o(c+1,-.4,1.63),o(c+1,6,.72),o(c,6,.72)),a.panel(o(c,6,.72),o(c+1,6,.72),l(c+1),l(c));for(let c=0;c<8;c++)a.panel(n(c,7.2,6),n(c+1,7.2,6),n(c+1,4.1,13),n(c,4.1,13)),a.panel(n(c,4.1,13),n(c+1,4.1,13),n(c+1,0,18),n(c,0,18)),a.panel(n(c,4.1,13),n(c+1,4.1,13),n(c+1,0,9.3),n(c,0,9.3));for(const c of[-1.51,1.51])s.wire(i,s.gold,.025,[0,18,c],[4.1*r,13,c]),s.wire(i,s.gold,.025,[4.1*r,13,c],[0,9.3,c])}s.put(i,yo(s),a.geometry()),s.repeat(s,i,e.length,(r,o)=>{const{x:n,z:l,yaw:c,size:d}=e[o];r.position.set(n,0,l),r.rotation.y=c,r.scale.set(d,Math.sqrt(d),1)}),Vn(s)}function Nn(){const s=new vi,e=[0,-.21,.26],t=[0,.28,-.04],a=[0,.59,-1.05],i=[0,.8,.66],r=[0,.57,.99];for(const o of ba){const n=[.24*o,0,.23],l=[.16*o,0,-.31],c=[1.32*o,.37,-.43],d=[.39*o,.19,-.45];s.face(n,t,l),s.face(n,l,e),s.face(l,t,a),s.face(l,a,e),s.face(n,e,i),s.face(n,i,t),s.face(n,c,d),s.face(n,d,l),s.face(i,r,[o*.072,.59,.56])}return s.geometry()}function Gn(){const s=new vi;for(const e of ba)for(let t=0;t<10;t++){const a=i=>{const r=i%2?.38:.95;return[r*Le(i*Wt/5),r*ze(i*Wt/5),0]};s.face([0,0,.59*e],a(t),a(t+1))}return s.geometry()}function Vn(s){const e=s.walkBounds,t=yo(s,!0),a=s.shader(`
    ${ns}
    float line=exp(-abs(v.x-.5)*8.);
    gl_FragColor=vec4(gold,.69*line*exp(-dist*.016));`,`
    vec3 anchor=instanceMatrix[3].xyz;
    float span=max(.049,length(anchor-cameraPosition)*.004);
    p=anchor+vec3(0.,p.y*instanceMatrix[1].y,0.)+transpose(mat3(viewMatrix))*vec3(p.x*span,0.,0.);`);a.forceSinglePass=!0;const i=Array.from({length:64},(o,n)=>{const l=e.kind==="hub",c=Math.floor(n/4),d=(n+c+(c>>2))%4*Wt/2,u=[7,17.5,27.5,3.8][c%4],p=((c>>2)-1.5)*(u<5?.96:2.64),h=l?u*ze(d)-p*Le(d):-5+8*Math.floor(n/8)+.94*ze(n*2.4),m=l?u*Le(d)+p*ze(d):e.curveFn(h)+1.46*(n%8-3.5),v=6.5+10*((n*.618034+.07*s.rand())%1);return{x:m,z:h,y:v,size:.46+s.rand()*.49}});for(const o of[!0,!1]){const n=new H,l=o?48:16;s.put(n,t,o?Nn():Gn()),s.repeat(s,n,l,(c,d,u)=>{const p=o?d+1+Math.floor(d/3):d*4,{x:h,y:m,z:v,size:f}=i[p];c.position.set(h,m+.21*Le(p+u*.49),v),c.rotation.set(.12*Le(p+u*.36),p*2.39+u*(.12+.05*ze(p)),.12*ze(p+u*.54),"YXZ"),c.scale.setScalar(f)})}const r=new H;s.put(r,a,new X(1,1)),s.repeat(s,r,i.length,(o,n,l)=>{const{x:c,y:d,z:u}=i[n],p=d+.21*Le(n+l*.49);o.position.set(c,(p+27)/2,u),o.scale.y=27-p})}const{PI:at,sin:nt,cos:Bt}=Math,ks=at*2,Fa=[-1,1],ls="p=(instanceMatrix*vec4(p,1.)).xyz;",Fs=`
  float heat=smoothstep(.28,.90,H);
  vec3 honey=mix(vec3(.44,.8,1.),vec3(1.,.51,.115),heat);
  vec3 mint=mix(vec3(.035,.46,1.),vec3(.029,1.,.57),heat);
  vec3 orchid=mix(vec3(.19,.084,.73),vec3(.94,.052,.45),heat);`,Yn=`
  ${Fs}
  vec3 d=ray/max(length(ray),.0001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*114.,cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell+4.),hash(cell-13.));
  float stars=smoothstep(.78,1.,hash(cell))*exp(-dot(delta,delta)*95.);
  vec2 q=dome*5.+vec2(.004*t,0.);
  float cloud=.61*n(q)+.26*n(2.6*q)+.13*n(7.7*q);`,jn=s=>`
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
  c+=honey*(.7+1.6*corona)*exp(-rim*471.)+mint*.24*exp(-abs(r-.124)*620.);`,Xn=s=>`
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
  }`;function Zn(s,e){const t=s==="mycelium_star_forest";if(!t&&s!=="sunken_aqueduct_escher")return;const a={color:t?1066066:12806724,density:t?.022:.017,background:461601,sunPosition:t?[-6,14,-9]:[-15,6,5],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new G,waterGlow:new G},i=Yn+(t?jn(e):Xn(e))+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.11,y)),1.);",r=new G;function o(n){t?Qn(n):tl(n);const l=new G,c=new G,d=new G,p=[[r,t?1586009:6584210,a.color],[l,11324159,t?11141091:16759924],[c,10140654,t?8448255:10332651],[d,2699611,t?6893664:11158833],[n.stone.color,8952238,t?5854587:15842952],[n.basalt.color,2701130,t?1778999:6766403],[n.brass.color,12047087,16758357],[n.brass.emissive,1124163,4793092],[n.gold.color,11135999,t?16764275:16755525],[a.waterTint,9022424,t?8771532:15311989],[a.waterGlow,529968,t?202277:2560284]].map(([h,m,v])=>[h,new G(m),new G(v)]);return h=>{const m=ue.smoothstep(h,.28,.9);for(const[v,f,g]of p)v.lerpColors(f,g,m);n.gold.color.multiplyScalar(2.7),a.sunColor=l.getHex(),a.hemiSky=c.getHex(),a.hemiGround=d.getHex(),a.sunIntensity=2.1+(t?.22:2.4)*m,a.hemiIntensity=1.36-.33*m}}return{sky:i,fog:a,haze:r,build:o}}function ua(s,e,t,a){s.batch(e);const i=new Jt,r=Array.from({length:t},(o,n)=>(a(i,n),i.updateMatrix(),i.matrix.clone()));for(const o of e.children)if(o instanceof K){const n=new _e(o.geometry,o.material,t);r.forEach((l,c)=>n.setMatrixAt(c,l)),s.root.add(n)}}function Kn(s){const e=[],t=s.walkBounds;if(t.kind==="hub")for(let a=0;a<4;a++){const i=a*at/2;for(const[r,o]of[[9.25,10],[8.8,21],[-9.5,25],[17,18],[13,36],[-11,38],[31,29]])e.push({x:r*Bt(i)+o*nt(i),z:o*Bt(i)-r*nt(i),yaw:i+a+r,size:.86+.42*s.rand()})}else for(let a=0;a<10;a++)for(const i of Fa){const r=8*a-13+i*1.6,n=s.stairs&&Math.abs(r-16)<9?14*i:t.curveFn(r)+i*(7.8+s.rand()*2);e.push({x:n,z:r,yaw:a+i,size:.87+.42*s.rand()}),a%2&&e.push({x:i*22,z:r-4,yaw:a,size:1.32})}return e}const Es=`
  ${Fs}
  vec3 eye=cameraPosition-p;
  vec3 face=cross(dFdx(p),dFdy(p));
  float facing=abs(dot(face/max(1.e-10,length(face)),eye/max(.0001,length(eye))));
  float rim=1.-clamp(facing,0.,1.);
  float wave=.5+.5*sin(p.y*1.46+p.z*.34+p.x*.47-t*.87);
  vec3 tissue=mix(mint,orchid,smoothstep(-.7,.85,sin(p.x*.22+p.z*.16+p.y*.41)));
  float mist=exp(-dist*dist*.00044);`;function Qn(s){const e=Kn(s),t=new H,a=new H,i=s.shader(Es+`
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
    gl_FragColor=vec4(mix(haze,c,mist),.72+.24*rim);`,ls,"alpha");i.forceSinglePass=!0;const r=s.spin(t,i,0,0,0,[[5.8,0],[5.62,.39],[5.24,.91],[4.7,1.43],[3.96,1.87],[3.15,2.18],[2.25,2.44],[1.3,2.81],[.62,3.04],[0,3.13]],128).geometry,o=r.attributes.position,n=r.attributes.uv;for(let m=0;m<o.count;m++){const v=n.getX(m)*ks,f=1-n.getY(m),g=1+f*(.055*nt(5*v)+.038*nt(9*v));o.setXYZ(m,o.getX(m)*g,o.getY(m)+f*(.25*nt(5*v)+.085*Bt(32*v)),o.getZ(m)*g)}const l=e.map((m,v)=>6.1+11.5*((v*.618034+.18)%1));ua(s,t,e.length,(m,v)=>{const{x:f,z:g,yaw:y,size:x}=e[v];m.position.set(f,l[v],g),m.scale.setScalar(x),m.rotation.y=y});const c=s.shader(Es+`
    float flute=.5+.5*sin(v.x*81.6814+sin(v.y*17.+p.x)*1.6);
    float sap=exp(-flute*16.)*(.04+.35*wave);
    vec3 c=vec3(.006,.012,.034)+tissue*(sap+.14*rim*rim+.31*exp(-abs(v.y-.91)*19.));
    gl_FragColor=vec4(mix(haze,c,mist),1.);`,ls,"solid"),d=new H,u=Array.from({length:36},(m,v)=>{const f=v/35;return[.45+1.12*Math.exp(-f*12)+1.08*Math.exp((f-1)*11),f]}),h=s.spin(d,c,0,0,0,u,24).geometry.attributes.position;for(let m=0;m<h.count;m++){const v=h.getY(m);h.setX(m,h.getX(m)+.93*nt(v*ks))}ua(s,d,e.length,(m,v)=>{const{x:f,z:g,yaw:y,size:x}=e[v];m.position.set(f,0,g),m.scale.set(x,l[v]+2.95*x,x),m.rotation.y=y});for(let m=0;m<5;m++){const v=s.group(a,0,0,0,m*ks/5);s.wire(v,c,.13,[0,1.5,0],[1,.68,.12],[2.18,1.18,.24],[3,.87,.43],[3.38,-.16,.83]),s.wire(v,s.gold,.017,[.5,1.31,0],[1,.81,.12],[2.18,1.31,.24],[3,1,.43],[3.5,.04,.83])}ua(s,a,e.length,(m,v)=>{const{x:f,z:g,yaw:y}=e[v];m.position.set(f,0,g),m.rotation.y=y}),Jn(s,e),el(s,e,l)}function Jn(s,e){const t=new H,a=s.shader(Es+`
    float rib=exp(-abs(sin(v.x*25.1327))*9.);
    vec3 light=mix(tissue,honey,.7*wave);
    vec3 c=light*(.21+rim*rim+.74*rib)+honey*exp(-abs(v.y-.66)*12.);
    gl_FragColor=vec4(c,(.47+.4*rim)*mist);`,ls,"alpha");a.forceSinglePass=!0;const i=s.shader(Es+`
    gl_FragColor=vec4(mix(haze,mint*(.08+.27*wave)+honey*.23*rim,mist),1.);`,ls,"solid");for(let r=0;r<5;r++){const o=r*2.4,n=r*.26,l=r?.64+s.rand():2,c=s.group(t,n*nt(o),0,n*Bt(o),o);if(c.rotation.x=.2+.09*r,s.put(c,a,new We(.24,10,7),0,l,0).scale.y=1.84,s.put(c,s.gold,new pt(.073),0,l,0).scale.y=2.3,s.wire(c,i,.031,[0,0,0],[-.12,l*.43,0],[0,l-.19,0]),!(r>2))for(let d=0;d<8;d++)for(const u of Fa){const p=s.put(c,i,new pt(1),u*.17,.09+d*.14,.06*d);p.scale.set(.39-.031*d,.044,.094),p.rotation.z=u*(.38+.065*d)}}ua(s,t,e.length*2,(r,o)=>{const{x:n,z:l}=e[o>>1],c=1.98*nt(o*2.4),d=1.98*Bt(o*2.4);r.position.set(n+c,0,l+d),r.scale.setScalar(.78+.36*s.rand()),r.rotation.y=o})}function el(s,e,t){const a=new H,i=s.shader(`
    ${Fs}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");i.side=Pe,s.put(a,i,new X(1,1)),ua(s,a,480,(r,o)=>{const n=o%e.length,{x:l,z:c,size:d}=e[n],u=ks*s.rand(),p=d*(1+4.4*s.rand());r.position.set(l+p*Bt(u),.04,c+p*nt(u)),r.scale.set(.69+s.rand()*.69,t[n]+.8,1)})}function tl(s){const{stone:e,brass:t,gold:a,basalt:i,put:r}=s,o=s.walkBounds.kind==="hub",n=new H,l=new ea;l.moveTo(-6,4.35),l.lineTo(-4.91,4.35),l.absarc(0,4.35,4.91,at,0,!0),l.lineTo(6,4.35),l.lineTo(6,9.78),l.lineTo(-6,9.78),l.closePath();const c=new ta(l,{depth:1.6,bevelEnabled:!1,curveSegments:16}),d=c.attributes.uv;for(let p=0;p<d.count;p++)d.setXY(p,d.getX(p)*.27,d.getY(p)*.27);r(n,e,c,0,0,-.8),r(n,e,new re(1.03,1.23,4.65,4,1,!1,at/4),-6,2.025,0);for(const[p,h,m,v]of[[.25,2.12,.52,i],[.58,2,.15,t],[3.91,1.95,.19,i],[4.23,2.34,.36,e],[4.4,2.45,.07,t]])r(n,v,new ne(h,m,h),-6,p,0);r(n,i,new ne(12,.32,2.22),0,9.91,0);for(const p of Fa)r(n,e,new ne(12,.42,.29),0,10.25,p*.88),r(n,t,new ne(12,.076,.36),0,10.49,p*.88),r(n,a,new ne(12,.038,.06),0,9.94,p*1.12),s.ring(n,t,5.02,.087,0,4.35,p*.82,at),r(n,e,new ne(.74,1.07,.42),0,9.45,p*.89),r(n,t,new pt(.22),0,9.52,p*1.1);const u=[];for(const p of Fa)for(let h=0;h<(o?7:6);h++)u.push({x:12*p,z:12*h-(o?36:6),yaw:at/2,size:1}),u.push({x:32*p,z:12*h-(o?36:6),yaw:at/2,size:1.24});for(const p of o?[-36,-12,12,36]:[1,25,49]){const h=s.walkBounds.kind==="hub"?0:s.walkBounds.curveFn(p);for(let m=-2;m<=2;m++)u.push({x:h+m*12,z:p,yaw:0,size:1.12})}ua(s,n,u.length*2,(p,h)=>{const{x:m,z:v,yaw:f,size:g}=u[h>>1];p.position.set(m,h%2?10.49*g:0,v),p.scale.set(1,g,h%2?.77:1),p.rotation.y=f}),al(s,o),sl(s,o)}function al(s,e){const t=new H,a=new H;for(let r=0;r<20;r++){const o=(r-9.5)*.49,n=(r-9.5)*.294;s.put(t,s.stone,new ne(.5,.46,1.94),o,n,0),s.put(t,s.brass,new ne(.048,.067,1.98),o-.236,n+.19,0),r%4===0&&s.put(t,s.basalt,new ne(.18,1.01,.18),o,n+.72,.89)}for(const r of Fa)s.put(t,s.basalt,new ne(11.48,.37,.31),0,-.28,r*.82).rotation.z=Math.atan(.6);s.put(t,s.brass,new ne(11.5,.075,.09),0,1.25,.89).rotation.z=Math.atan(.6);const i=[];for(const r of e?[-28,-16,16,28]:[-5,9,21,35,52])for(const o of Fa)i.push({x:o*8.8,z:r,yaw:o*.93,size:1}),i.push({x:o*15,z:r+2,yaw:o*1.91,size:1.42});s.repeat(s,t,i.length,(r,o,n)=>{const{x:l,z:c,yaw:d,size:u}=i[o];r.position.set(l,8.7+o%4*2.12+.31*nt(.32*n+o),c),r.rotation.set(o%2?at:at/2,d,.32*Bt(o),"YXZ"),r.scale.setScalar(u)});for(let r=0;r<13;r++){const o=at*r/14,n=r===7?3.48:3.19,l=s.put(a,r===7?s.brass:s.stone,new ne(.79,.65,1.12),n*Bt(o),n*nt(o),0);l.rotation.z=o}s.repeat(s,a,i.length,(r,o,n)=>{const{x:l,z:c,yaw:d}=i[o];r.position.set(l*1.22,5.27+o%3*5+.45*nt(o+.37*n),c+3.45),r.rotation.set(.34*nt(o),d+1.23,.31*Bt(o+n*.14),"YXZ")})}function sl(s,e){const t=s.shader(`
    ${Fs}
    float u=v.x*11.-t*.79;
    float a=v.y*6.2831853;
    float thread=sin(13.*a+1.2*sin(2.*u+4.*a));
    float flow=n(vec2(u+thread*.42,cos(a)*13.));
    float foam=exp(-abs(thread)*8.)*(.25+flow);
    vec3 stream=mix(vec3(.105,.42,1.),vec3(.058,.82,.86),heat);
    vec3 c=stream*(.42+1.15*flow)+mix(honey,vec3(1.),.56)*(foam+1.38*smoothstep(.72,.96,flow));
    gl_FragColor=vec4(c,(.23+.46*flow+.21*foam)*exp(-dist*dist*.00027));`,ls,"alpha");t.forceSinglePass=!0;const a=new H;function i(n,...l){const c=new ia(l.map(d=>new se(...d)));s.put(a,t,new Tt(c,48,n,10))}i(.44,[-1.88,-.2,0],[-1.88,6.8,0],[-1.63,9.96,0],[0,10.68,0],[0,10.68,-4.1]),i(.33,[0,10.68,-4.1],[-1.46,10.31,-4.1],[-2.08,6.2,-4.1],[-3.39,5.34,-4.1],[-5,4.93,-4.1],[-5,3.8,-4.1]);const r=s.group(a,-5,4.25,-4.1);s.spin(r,s.stone,0,0,0,[[0,-2],[.21,-1.23],[.88,-.95],[1.51,-.4],[1.68,0],[1.42,0],[1.28,-.38],[0,-.61]]);for(const[n,l]of[[1.7,-.08],[1.45,-.49],[.67,-1.08]])s.ring(r,s.brass,n,.097,0,l,0).rotation.x=at/2,s.ring(r,s.gold,n,.036,0,l-.1,0).rotation.x=at/2;s.put(r,s.gold,new Yt(1.42,32),0,-.087,0).rotation.x=-at/2;const o=e?[-28,-14,14,28]:[-1,11,30,43];ua(s,a,o.length*2,(n,l)=>{const c=l%2?1:-1;n.position.set(12*c,0,o[l>>1]),n.rotation.y=c>0?0:at})}const{PI:ot,sin:tt,cos:Kt}=Math,is=ot*2,_t=[-1,1],Ds="p=(instanceMatrix*vec4(p,1.)).xyz;",Ba=`
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.55,.83,1.),vec3(1.,.55,.14),heat);
  vec3 pearl=mix(vec3(.52,.63,1.),vec3(1.,.81,.61),heat);`,il=`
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
  c+=gilt*.3*exp(-dial*11.-abs(r-.123)*106.);`,ol=`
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
  c+=pearl*.5*exp(-abs(r-.166)*513.);`;function rl(s,e){const t=s==="stained_glass_abyss";if(!t&&s!=="floating_cloud_temple")return;const a=new G,i={color:t?1193040:16759961,density:t?.019:.015,background:t?527402:3553128,sunPosition:[-7,11,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new G,waterGlow:new G},r=`${Ba}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec3 offset=d-normalize(vec3(${e?"0.,.357":".038,.305"},-1.));
    float r=length(offset);
    ${t?il:ol}
    vec2 grid=dome*129., delta=fract(grid)-.5;
    c+=pearl*exp(-dot(delta,delta)*135.)*smoothstep(.92,1.,hash(floor(grid)))*smoothstep(.09,.2,r);
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.1,y)),1.);`;function o(n){const l=nl(e,t);t?(ll(n,e),cl(n,l),dl(n,e)):(hl(n,e),ml(n,e),pl(n,l)),ul(n,l,t),vl(n,e,t);const c=new G,d=new G,u=new G,h=[[a,t?2440553:10986707,i.color],[c,12310783,t?16760454:16763793],[d,11321343,t?8370930:12107263],[u,3487331,t?6038597:11559280],[n.stone.color,t?6980254:11909079,t?4472146:16770758],[n.basalt.color,3424857,t?2103082:6902904],[n.brass.color,12244991,14256967],[n.brass.emissive,858673,3741190],[n.gold.color,10018303,16758357],[i.waterTint,9677797,t?7910879:13158135],[i.waterGlow,1054259,t?198945:2561329]].map(([m,v,f])=>[m,new G(v),new G(f)]);return m=>{const v=ue.smoothstep(m,.28,.9);for(const[f,g,y]of h)f.lerpColors(g,y,v);n.gold.color.multiplyScalar(2.6),i.sunColor=c.getHex(),i.hemiSky=d.getHex(),i.hemiGround=u.getHex(),i.sunIntensity=1.86+v*(t?.58:1.55),i.hemiIntensity=t?1.13:1.53}}return{sky:r,fog:i,haze:a,build:o}}function nl(s,e){const t=[];for(const a of _t)if(s)for(const i of _t)t.push([a*13,8+i*a,23*i,a*i*.52,1],[a*23,8-i*a,13*i,a*i*1.04,.91]);else for(let i=0;i<5;i++)t.push([a*16,8.6+1.23*tt(i*3+a),i*14-13,-a*(.7+.2*tt(i)),1+.1*Kt(i+a)]);return e&&t.push([0,5.75,s?-48:-28,0,.8]),t}function bo(s,e,t,a=!1){s.batch(e);const i=new Jt,r=t.map(([o,n,l,c,d])=>(i.position.set(o,n,l),i.scale.set(d,a&&l<0?1.32:d,d),i.rotation.y=c,i.updateMatrix(),i.matrix.clone()));for(const o of e.children)if(o instanceof K){const n=new _e(o.geometry,o.material,t.length);r.forEach((l,c)=>n.setMatrixAt(c,l)),s.root.add(n)}}function ll(s,e){const t=new H;for(const i of _t){const r=s.group(t,0,0,0,i===1?0:ot);s.spin(r,s.basalt,11.8,0,0,[[1.25,-.2],[1.23,.54],[.74,1.08],[.46,2.1],[.3,6.6]],16);for(const[o,n]of[[.45,1.24],[.77,1.05],[1.25,.72]])s.ring(r,s.brass,n,.08,11.8,o,0).rotation.x=ot/2;for(const[o,n,l]of[[s.basalt,.41,0],[s.brass,.12,.43],[s.gold,.027,.58]])s.wire(r,o,n,[11.8-l,0,0],[11.8-l,5,0],[10.78-l,10,0],[7,14.4-l,0],[0,17-l,0]);for(const o of _t)s.wire(r,s.brass,.097,[11.8,1,0],[11.7,5,o*1.23],[10.7,10,o*2.18],[6,14,o*1.52],[0,17,0]),s.wire(r,s.brass,.074,[11.8,4,0],[12.72,8,o*1.47],[12,10,o*2.03],[10.8,9.7,o*2.15],[11.4,9,o*2]),s.ball(r,s.gold,.14,11.4,9,o*2)}const a=e?[[0,0,0,ot/4,1.23],[0,0,0,-ot/4,1.23]]:[-6,7,21,35,49].map(i=>[0,0,i,0,1]);if(e)for(let i=0;i<4;i++)a.push([30*tt(i*ot/2),0,30*Kt(i*ot/2),i*ot/2,1.13]);bo(s,t,a,!e)}function cl(s,e){const t=new H,a=s.shader(`${Ba}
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
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00022)),1.);`,Ds,"solid");s.put(t,a,new Yt(6.12,80));for(const[i,r,o]of[[6.2,.17,s.basalt],[6.02,.08,s.brass],[6.44,.05,s.brass],[6.54,.02,s.gold]])s.ring(t,o,i,r);for(let i=0;i<24;i++){const r=s.group(t);r.rotation.z=i*is/24,s.put(r,s.brass,new pt(.2),0,6.32,0).scale.y=i%2?1.7:3}bo(s,t,e)}const xo=`${Ba}
  vec3 face=cross(dFdx(p),dFdy(p)), eye=cameraPosition-p;
  face/=max(length(face),1.e-10);
  eye/=max(.0001,length(eye));
  float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
  vec3 ray=reflect(-eye,face);`;function dl(s,e){const t=new H,a=s.shader(`${xo}
    vec3 film=.54+.45*cos(ray.y*7.+rim*4.+.39*t+vec3(.1,2.2,4.4));
    vec3 c=mix(vec3(.25,.68,1.),film,heat)*(.25+rim*rim*2.);
    c+=gilt*(.54+2.1*exp(-v.y*6.))+pearl*3.*smoothstep(.86,.99,ray.y);
    gl_FragColor=vec4(c,(.37+.55*rim)*exp(-dist*.013));`,Ds,"alpha");a.side=Pe;for(let r=0;r<12;r++){const o=s.group(t,0,0,0,r*is/12),n=s.put(o,a,new We(1,8,6),0,r%2?.43:.22,r%2?.39:.51);n.rotation.x=r%2?.58:1.15,n.scale.set(.24,.62,.094)}s.ball(t,s.gold,.245,0,.4,0),s.ring(t,s.brass,.39,.046).rotation.x=ot/2;for(const[r,o,n]of[[.25,1.65,.32],[-.32,2.15,.146],[.18,2.65,.08]])s.put(t,a,new We(n,24,16),r,o,0);const i=[];for(const r of _t)for(let o=0;o<12;o++){const n=e?(o%2?1:-1)*(8+4*(o>>1)):o*5-6,l=e?8:10;i.push([r*(l+s.rand()*3),.28+s.rand()*.67,n,o,.54+s.rand()*.67]),e&&Math.abs(n)>12&&i.push([n,.35,r*l,o,.88])}s.repeat(s,t,i.length,(r,o,n)=>{const[l,c,d,u,p]=i[o];r.position.set(l,c+.13*tt(.63*n+o),d),r.rotation.y=u+.12*n,r.scale.setScalar(p)})}function hl(s,e){const t=s.shader(`${Ba}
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
    ${Ds}
    p.y+=.21*sin(id+.15*t);`,"solid","varying vec3 gradient;");t.side=Pe;const a=new _e(new We(1,20,14),t,396);for(let i=0;i<36;i++){const r=i>=28,o=i<18,n=o?i*is/18:r?(i-27.5)*is/8:(i-17.5)*is/10,l=o?54:r?22:42,c=l*tt(n),d=(l+(e||r?0:14))*Kt(n)+(e?0:18),u=r?27+6*s.rand():o?1+4*tt(3*n):.4;for(let p=0;p<11;p++){const h=p?11*s.rand()-5.5:0,m=p?9*s.rand()-4.5:0,v=(p?2.1+s.rand()*3.4:6.4)*(o?1.38:1),f=new pe().makeScale(v*1.21,v*(p?.86:.52),v);f.setPosition(c+h,u+(p?s.rand()*4:0),d+m),a.setMatrixAt(i*11+p,f)}}s.root.add(a)}function ml(s,e){const t=new H,a=new H;for(const r of _t){s.spin(t,s.stone,3*r,0,0,[[0,-2],[.59,-.41],[.7,0],[.7,.32],[.49,.54],[.35,5.3],[.62,5.66],[.62,6],[0,6]],12);for(const o of[.27,.63,5.35,5.78])s.ring(t,s.brass,o===.63||o===5.35?.49:.68,.092,3*r,o,0).rotation.x=ot/2}for(let r=0;r<17;r++){const o=ot*(r+.5)/17,n=s.bevel(t,r===8?s.brass:s.stone,r===8?1.38:.93,.52,1.05,3*Kt(o),6+3*tt(o),0);n.rotation.z=o}s.ring(t,s.brass,2.38,.096,0,6,0,ot),s.ring(t,s.gold,2.26,.029,0,6,0,ot),s.ring(t,s.brass,.86,.06,0,7.3,0),s.put(t,s.gold,new pt(.22),0,7.3,0).scale.y=2.34,s.bevel(t,s.stone,7.94,.43,2.38,0,0,0,.11),s.bevel(t,s.brass,8,.08,2.44,0,-.17,0),s.bevel(a,s.stone,2.83,.38,1.06,0,0,0,.1),s.bevel(a,s.brass,2.69,.13,.98,0,-.22,0);const i=[];for(const r of _t)if(e)for(const o of _t)i.push([r*11,5,34*o,r*o*.21,1.34],[r*34,5,11*o,r*o*1.36,1.34]);else for(let o=0;o<4;o++)i.push([19*r,5+2*Kt(o+r),o*16-7,-.51*r,1.2]);s.repeat(s,t,i.length,(r,o,n)=>{const[l,c,d,u,p]=i[o];r.position.set(l,c+.31*tt(.32*n+o),d),r.scale.setScalar(p),r.rotation.y=u}),s.repeat(s,a,9*i.length,(r,o,n)=>{const[l,c,d,u,p]=i[Math.floor(o/9)],h=o%9+1,m=(e?Math.sign(-l*tt(u)-d*Kt(u)):1)*(1.61+h*1.52);r.position.set(l+m*tt(u),c-(c-.94)*h/9+.22*tt(n*.51+o*.7),d+m*Kt(u)),r.scale.setScalar(p*.85),r.rotation.set(0,u,.07*tt(o+n*.45))})}function pl(s,e){const t=s.shader(`${xo}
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
    gl_FragColor=vec4(max(c,vec3(0.)),min(.94,.31+.36*rim+bevel+corners+.29*flare)*exp(-dist*.009));`,"local=p;"+Ds,"alpha","varying vec3 local;");t.forceSinglePass=!0;const a=new H,i=new ea;i.moveTo(0,4),i.lineTo(-Math.sqrt(12),-2),i.lineTo(Math.sqrt(12),-2),i.closePath(),s.put(a,t,new ta(i,{depth:2.68,bevelEnabled:!1}),0,0,-1.34),s.repeat(s,a,e.length,(r,o,n)=>{const[l,c,d,u,p]=e[o];r.position.set(l,c+.32*tt(.29*n+o),d),r.rotation.set(.16*tt(o),u+.14*n,.17*Kt(o+.12*n),"YXZ"),r.scale.setScalar(1.18*p)})}function ul(s,e,t){const a=s.shader(`${Ba}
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
    p.x-=sign(centre.x)*(1.-v.y)*4.3;`,"add");a.forceSinglePass=!0;const i=new _e(new X(1,1),a,e.length);e.forEach(([r,o,n],l)=>i.setMatrixAt(l,new pe().makeTranslation(r,o,n))),i.frustumCulled=!1,s.root.add(i)}function vl(s,e,t){const a=s.shader(`${Ba}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");a.side=Pe;const i=new _e(new X(1,1),a,840);for(let r=0;r<i.count;r++){const o=_t[r%2]*((e?8:11)+s.rand()*21),n=e?_t[(r>>1)%2]*(8+s.rand()*24):s.rand()*68-12,l=.42+s.rand()*.92;i.setMatrixAt(r,new pe().makeScale(l,l,l).setPosition(o,.12,n))}i.frustumCulled=!1,s.root.add(i)}const{PI:Da,sin:Lt,cos:Ot}=Math,Sa=Da*2,Ra=[-1,1],fi="p=(instanceMatrix*vec4(p,1.)).xyz;",sa=`
  float heat=smoothstep(.28,.9,H);
  vec3 flame=mix(vec3(.51,.76,1.),vec3(1.,.39,.064),heat);
  vec3 pearl=mix(vec3(.79,.91,1.),vec3(1.,.76,.39),heat);`,fl=`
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
  c+=sea*.29*stripe*stripe*smoothstep(.01,.39,y)*(1.-windowLight);`,gl=`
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
  }`;function yl(s,e){const t=s==="coral_glass_reef";if(!t&&s!=="sunlit_paper_lantern_sea")return;const a=new G,i={color:t?741994:4798045,density:t?.022:.014,background:t?465218:592169,sunPosition:[-3,t?15:7,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new G,waterGlow:new G},r=`${sa}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t?fl:gl}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`;function o(n){const l=[],c=[];for(const v of Ra)if(e)for(const f of Ra)l.push([v*11.7,f*19,v*f*.45,1.1],[v*19,f*11.7,v*f*1.12,1.1]),c.push([v*15,f*34,v*f*.32,1.31],[v*34,f*15,v*f*1.25,1.31],[v*31,f*31,v*f*.78,1.39]);else for(let f=0;f<5;f++){const g=42-f*13;l.push([v*(f===2?15:11.4),g,-v*.59,1+.12*Lt(f+v)]),c.push([v*(f===4?15:25),g-12,-v*(f===4?.31:.88),1.27+.21*Ot(f)])}t?(bl(n,l),xl(n,e,l,c),wl(n,l.concat(c))):(kl(n,l),Sl(n,c),Ml(n,e));const d=new G,u=new G,p=new G,m=[[a,t?1583202:2505063,i.color],[d,12310783,t?10092525:16760182],[u,11322623,t?6934510:11974891],[p,3357035,t?11421042:9520198],[n.stone.color,7571624,t?3695476:5583415],[n.basalt.color,2635356,t?1585218:2496812],[n.brass.color,12244991,14850636],[n.brass.emissive,1320779,4856067],[n.gold.color,11526143,16755527],[i.waterTint,11324159,t?10020844:16767690],[i.waterGlow,923962,t?338496:1051427]].map(([v,f,g])=>[v,new G(f),new G(g)]);return v=>{const f=ue.smoothstep(v,.28,.9);for(const[g,y,x]of m)g.lerpColors(y,x,f);n.gold.color.multiplyScalar(2.6),i.sunColor=d.getHex(),i.hemiSky=u.getHex(),i.hemiGround=p.getHex(),i.sunIntensity=1.72+f*.58,i.hemiIntensity=t?1.32:1.04}}return{sky:r,fog:i,haze:a,build:o}}function Rs(s,e,t){s.batch(e);const a=t.map(([i,r,o,n])=>new pe().makeRotationY(o).scale(new se(n,n,n)).setPosition(i,0,r));for(const i of e.children)if(i instanceof K){const r=new _e(i.geometry,i.material,t.length);a.forEach((o,n)=>r.setMatrixAt(n,o)),s.root.add(r)}}function bl(s,e){const t=new H;for(const r of Ra){s.spin(t,s.brass,3.54*r,0,0,[[.68,-.2],[.6,.64],[.29,1.1],[.14,3.8],[.22,4.2],[0,4.2]],12);for(const[o,n,l]of[[s.brass,.13,0],[s.gold,.024,.13]])s.wire(t,o,n,[3.54*r,.4,l],[4*r,3,l],[3.6*r,5.1,l],[2*r,7.23,l],[0,8,l]);s.ring(t,s.gold,.52,.034,r*3.54,.79,0).rotation.x=Da/2}s.wire(t,s.brass,.08,[-3.54,4.2,0],[-2.85,4.49,.18],[-2.11,4.2,.34]);function a(r){const o=3.54*Math.exp(-.164*r);return new se(o*Ot(r),4.2+o*Lt(r),.34*Lt(r*.5))}const i=new ia(Array.from({length:105},(r,o)=>a(o*Da/20)));s.put(t,s.brass,new Tt(i,142,.108,8)),s.put(t,s.gold,new Tt(i,142,.027,5),0,0,.104);for(let r=0;r<31;r++){const o=r*.32,n=a(o),l=a(o+Sa),c=n.clone().lerp(l,.52).add(new se(-Lt(o),Ot(o),.34).multiplyScalar(.69*Math.exp(-.16*o)));s.put(t,s.brass,new Tt(new cr(n,c,l),6,.038,5))}s.ball(t,s.gold,.21,0,4.2,0),Rs(s,t,e)}function xl(s,e,t,a){const i=new H,r=[];for(const[u,p,h,m]of t)r.push([u,p,h+.31,m*.91],[u+Math.sign(u)*4,p+3,h-.82,m*.63]),e&&Math.abs(u)<Math.abs(p)&&r.push([Math.sign(u)*10,Math.sign(p)*10,h+.52,.74]);for(const[u,p,h,m]of a)r.push([u,p,h,m*1.52]);const o=s.shader(`${sa}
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
     gradient=mat3(instanceMatrix)*normal;`+fi,"alpha","varying vec3 gradient; varying float seed;");o.forceSinglePass=!0;const n=new X(1,1,66,13),{position:l,uv:c}=n.attributes;function d(u,p){const h=2.55*(u-.5),m=Ot(u*Sa*11),v=.21+p*(4.68+.21*m+.44*Lt(18*u)+.36*Ot(h*3));return[v*Lt(h)*.78,.23+v*Ot(h),-.66+p*(.44*m+.67*Lt(h*5))]}for(let u=0;u<l.count;u++){const[p,h,m]=d(c.getX(u),c.getY(u));l.setXYZ(u,p,h,m)}n.computeVertexNormals(),s.put(i,o,n);for(let u=0;u<=11;u++){const p=u/11,[h,m,v]=d(p,1);s.put(i,s.gold,new Ss(.081),h,m,v),s.put(i,o,new Tt(new ia([0,.3,.6,.81,1].map(f=>new se(...d(p+.025*Lt(8*f+u)*(1-f),f)))),9,.056,5))}for(let u=0;u<3;u++){const p=s.group(i,(u-1)*1.58,0,1.31+.46*Ot(u));p.rotation.z=(1-u)*.37,p.scale.setScalar([.78,1,.59][u]);const h=s.spin(p,o,0,0,0,[[.6,0],[.26,.46],[.28,1.2],[.54,1.81],[1.04,2.14],[1.09,2.44],[.91,2.51]],40),m=h.geometry.attributes.position;for(let v=0;v<m.count;v++){const f=m.getY(v),g=Ot(10*Sa*h.geometry.attributes.uv.getX(v))*f*.064;m.setXYZ(v,m.getX(v)*(1+g),f+g,m.getZ(v)*(1+g))}h.geometry.computeVertexNormals(),s.ball(p,s.gold,.3,0,2.19,0);for(let v=0;v<10;v++)s.put(p,s.gold,new Ss(.052),1.06*Lt(v*Sa/10),2.68,1.06*Ot(v*Sa/10))}Rs(s,i,r)}function wl(s,e){const t=s.shader(`${sa}
    float stripe=n(vec2(v.x*23.+t*.046,v.y*.56));
    float soft=sin(3.14159*v.x)*sin(3.14159*v.y);
    vec3 light=mix(vec3(.31,.44,1.),vec3(.16,.91,1.),heat);
    gl_FragColor=vec4(light,soft*soft*(.064+.36*stripe*stripe)*exp(-dist*.022));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    p=centre+side/max(.001,length(side))*p.x*(6.-4.*v.y);
    p.y=26.*v.y;
    p.x-=sign(centre.x)*3.4*v.y;`,"add");t.forceSinglePass=!0;const a=s.shader(`${sa}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");a.side=Pe;for(const i of[t,a]){const r=i===t?1:48,o=new _e(new X(1,1),i,e.length*r);e.forEach(([n,l],c)=>{for(let d=0;d<r;d++){const u=.09+.29*s.rand()**3,p=d%2?1.64:-1.64;o.setMatrixAt(c*r+d,new pe().makeScale(u,u,u).setPosition(n+(r===1?0:p+.67*s.rand()),0,l+(r===1?0:2+s.rand())))}}),o.frustumCulled=!1,s.root.add(o)}}function kl(s,e){const t=new H,a=s.shader(`${sa}
    vec3 silk=mix(vec3(.073,.135,.32),vec3(.66,.042,.009),heat);
    vec3 eye=cameraPosition-p;
    vec3 ray=reflect(-eye/max(.001,length(eye)),face/max(.001,length(face)));
    vec3 c=silk*(.36+.7*abs(face.z))+pearl*.43*exp(-abs(ray.y-.42)*28.);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00028)),1.);`,"face=mat3(instanceMatrix)*normal;"+fi,"solid","varying vec3 face;");s.ring(t,a,3.54,.33,0,3.19,0);for(const i of Ra){s.ring(t,s.brass,3.54,.053,0,3.19,i*.328),s.spin(t,a,3.59*i,0,0,[[.42,-.22],[.42,.51],[.23,.68],[.19,6.38],[.35,6.47],[.35,6.74]],16);for(const r of[.42,.65,5.63,6.43])s.ring(t,s.brass,r<1?.39:.26,.066,i*3.59,r,0).rotation.x=Da/2;s.wire(t,s.gold,.015,[i*2.83,6.83,0],[i*2.83,5.59,0]),s.spin(t,s.gold,i*2.83,5.61,0,[[0,-.52],[.24,-.38],[.31,0],[.24,.38],[0,.51]],12)}for(const[i,r,o]of[[s.basalt,.21,7.14],[a,.15,6.81],[s.gold,.033,6.65]])s.wire(t,i,r,[-4.91,o+.61,0],[-3.4,o+.13,0],[0,o,0],[3.4,o+.13,0],[4.91,o+.61,0]).scale.z=2.3;Rs(s,t,e)}function Sl(s,e){const t=new H,a=s.shader(`${sa}
    vec2 grid=fract(v*vec2(16.,6.));
    float bars=min(grid.x,grid.y);
    float pane=smoothstep(.018,.087,bars);
    float candle=exp(-length(vec2(fract(4.*v.x)-.5,v.y-.32))*3.8);
    float shade=.56+.44*sin(13.*v.x+.4*sin(.41*t+p.z));
    vec3 c=flame*(.28+1.63*candle+.44*shade)*(.14+.86*pane);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00046)),1.);`,fi,"solid");function i(r,o,n,l,c,d){s.put(t,s.basalt,new ne(l,c,d),r,o,n)}i(0,1.43,0,8.52,.42,8.52);for(let r=0;r<4;r++){const o=s.group(t,0,0,0,r*Da/2);s.put(o,a,new X(6.6,2.52),0,3,3.29);for(let n=-2;n<=2;n++)s.put(o,s.basalt,new ne(.185,5.41,.2),n*1.65,2.34,3.37),s.put(o,s.basalt,new ne(.1,.88,.1),n*1.95,2,4.07);for(const n of[2.4,4.23,4.61])s.put(o,s.basalt,new ne(8.35,.15,.19),0,n,n===2.4?4.07:3.72)}for(const r of[0,1]){const o=s.group(t,0,4.48+r*2.02,0);o.scale.setScalar(r?.59:1);const n=new ne(2,1,2,12,6,12),l=n.attributes.position;for(let c=0;c<l.count;c++){const d=l.getX(c),u=l.getZ(c),p=l.getY(c)+.5,h=5.13-p*4.86;l.setXYZ(c,d*(h+1.57*p),2.29*p*p+.69*(d*u)**4*(1-p),u*h)}n.computeVertexNormals(),s.put(o,s.basalt,n);for(let c=0;c<4;c++){const d=s.group(o,0,0,0,c*Da/2);s.wire(d,s.brass,.07,[-5.13,.69,5.13],[-3,.08,5.13],[0,0,5.13],[3,.08,5.13],[5.13,.69,5.13])}}s.spin(t,s.brass,0,7.77,0,[[.37,0],[.19,.25],[.26,.46],[.12,.72],[0,1.74]],12),Rs(s,t,e)}function Ml(s,e){const t=`
    float id=float(gl_InstanceID);
    float phase=id*2.39996;
    float scale=length(instanceMatrix[0].xyz);
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.29*vec2(sin(t*.19+phase),cos(t*.16+phase));
    centre.y+=.038*sin(t*.71+phase)*scale;
    glow=(1.+.09*sin(phase+t*1.71))*exp(-length(cameraPosition-centre)*.023);`,a=s.shader(`${sa}
    vec2 q=abs(v-.5);
    float frame=max(q.x,q.y);
    float edge=smoothstep(.437,.474,frame);
    float fibre=.92+.18*n(v*vec2(41.,78.));
    float wick=exp(-length(v-vec2(.5,.31))*5.);
    float ribs=smoothstep(.91,1.,cos(v.y*50.265));
    vec3 light=(flame*(1.68+3.1*wick)+pearl*wick)*glow*fibre*(1.-.24*ribs);
    vec3 c=mix(light,vec3(.032,.014,.028),max(edge,cap));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00029)),1.);`,t+"cap=abs(normal.y);p=centre+mat3(instanceMatrix)*p;","solid","varying float glow,cap;"),i=s.shader(`${sa}
    float r=length(v-.5);
    gl_FragColor=vec4(flame,glow*(.71*exp(-r*9.)+.36*exp(-r*r*38.)));`,t+"p=centre+vec3(0.,.44*scale,0.)+transpose(mat3(viewMatrix))*p*scale;","add","varying float glow;");i.side=a.side=Pe;const r=192,o=new _e(new ne(.58,.87,.58).translate(0,.41,0),a,r),n=new _e(new X(3.69,3.69),i,r);for(let l=0;l<r;l++){const c=Ra[l%2],d=Math.floor(l/12),u=Math.floor(l/2)%6,p=e?Ra[d%2]*(8.1+3.9*Math.floor(d/2)+2*s.rand()):4.28*d-13+2.6*s.rand(),h=(e?8.1:s.stairs&&Math.abs(p-16)<6?11:7.8)+u*4.8+3*s.rand(),m=.54+.76*s.rand(),v=new pe().makeRotationY(Sa*s.rand());v.scale(new se(m,m,m)).setPosition(h*c,0,p),o.setMatrixAt(l,v),n.setMatrixAt(l,v)}s.root.add(o,n)}const{PI:kt,sin:Mt,cos:_a}=Math,wo=2*kt,xa=[-1,1],Ze=se,gi="p=(instanceMatrix*vec4(p,1.)).xyz;",$a=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.48,.73,1.),vec3(1.,.51,.135),heat);
  vec3 pearl=mix(vec3(.76,.93,1.),vec3(1.,.81,.58),heat);`,Cl=`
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
  c+=pearl*(1.26*exp(-limb*419.)+hoop*step(.0,dot(d,axis))*max(step(orbit.y,0.),step(.105,r)));`,Tl=`
  vec3 c=vec3(.006,.006,.038)+vec3(.075,.067,.21)*exp(-y*4.);
  float a=bearingAngle(d.xz);
  vec2 lines=abs(sin(vec2(a*12.)+vec2(1.,-1.)*y*19.));
  c+=gilt*.48*exp(-min(lines.x,lines.y)*19.-y*6.);
  float split=smoothstep(.004,.012,abs(d.x));
  float ring=length(dome)-.69+.043*sign(d.x);
  float inlay=exp(-abs(ring)*382.)+.38*exp(-abs(ring-.018)*648.);
  float etch=exp(-abs(sin(a*96.))*7.-abs(ring+.022)*51.);
  c+=gilt*split*(1.74*inlay+.39*etch+.44*exp(-abs(ring)*24.));
  c+=pearl*exp(-abs(d.x)*371.-abs(d.z)*1.8)*y*1.8;`;function Pl(s,e){const t=s==="amber_sakura_observatory";if(!t&&s!=="kaleido_mirror_sanctum")return;const a=new G,i={color:t?12941696:4798047,density:t?.017:.014,background:592161,sunPosition:[-3,8,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new G,waterGlow:new G},r=`${$a}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t?Cl:Tl}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.116,y)),1.);`;function o(n){const l=[];for(const m of xa)if(e)for(const v of xa)l.push([m*14,v*21,m>0?kt:0],[m*21,v*14,v*kt/2]);else for(let v=0;v<5;v++){const f=40-v*12+(n.stairs?1.55*Mt(v*kt/2):0);l.push([m*(v===2&&n.stairs?17.6:14),f,m>0?kt:0])}t?(_l(n,l),Il(n,e)):(zl(n,l),Fl(n,l));const c=new G,d=new G,u=new G,h=[[a,2637428,i.color],[c,12310783,t?16760204:16768936],[d,11322623,t?16370655:11315425],[u,3357035,t?12407648:6895468],[n.stone.color,7769262,t?7357005:3418436],[n.basalt.color,2306905,t?4334901:1446702],[n.brass.color,12244991,14850636],[n.brass.emissive,1320779,4856067],[n.gold.color,11526143,16759133],[i.waterTint,11853055,t?16766409:16770780],[i.waterGlow,726326,t?2952227:1050913]].map(([m,v,f])=>[m,new G(v),new G(f)]);return m=>{const v=ue.smoothstep(m,.28,.9);for(const[f,g,y]of h)f.lerpColors(g,y,v);n.gold.color.multiplyScalar(2.6),i.sunColor=c.getHex(),i.hemiSky=d.getHex(),i.hemiGround=u.getHex(),i.sunIntensity=1.74+v*.66,i.hemiIntensity=1.14}}return{sky:r,fog:i,haze:a,build:o}}function Oa(s,e,t,a){const i=new _e(e,t,a.length);a.forEach((r,o)=>i.setMatrixAt(o,r)),i.frustumCulled=!1,s.root.add(i)}function _l(s,e){const t=s.shader(`${$a}
    vec3 face=gradient/max(.001,length(gradient));
    float grain=n(vec2(v.x*31.,v.y*6.))+.38*n(v*67.);
    float snow=smoothstep(.08,.54,face.y+.32*(grain-.6))*(1.-heat);
    vec3 wood=vec3(.022,.008,.016)*(.38+grain)+gilt*.12*max(0.,face.y);
    vec3 c=mix(wood,pearl*(.29+grain*.48),snow);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00036)),1.);`,"gradient=normal;","solid","varying vec3 gradient;"),a=new H,i=[],r=[],o=[];for(const[n,l,c]of e){let d=function(f,g,...y){const x=new ia(y),w=new Tt(x,y.length*3,1,8),{position:k,uv:T}=w.attributes,A=new Ze;for(let b=0;b<k.count;b++){const S=T.getX(b),E=x.getPointAt(S),P=g+(f-g)*(1-S)**1.4;A.fromBufferAttribute(k,b).sub(E).multiplyScalar(P*(1+.11*Mt(T.getY(b)*19+S*5))).add(E),k.setXYZ(b,A.x,A.y,A.z)}w.computeVertexNormals(),s.put(u,t,w)};const u=s.group(a,n,0,l,c),p=s.rand()*1.7;u.updateMatrix();for(let f=0;f<7;f++){const g=f*wo/7,y=_a(g),x=Mt(g);d(.66,.09,new Ze(.45*y,1.52,.47*x),new Ze(1.44*y,.51,1.46*x),new Ze(3*y,-.31,3*x))}const h=new Ze(-.59,3.8,.26),m=new Ze(2.32,6.65+p,-.47),v=new Ze(4.96,7.23+p,.21);d(1.61,.12,new Ze(0,-.52,0),new Ze(.39,1.71,-.1),h,new Ze(.08,5.51,.17),m,v,new Ze(6,9.05+p,0)),o.push(v.clone().applyMatrix4(u.matrix));for(let f=0;f<9;f++){const g=f*2.4,y=f<4?h:f<7?m:v,x=new Ze(f>=7?5.9:1+4.92*_a(g),6.32+f*.52+p,4.41*Mt(g)+s.rand()-.5),w=y.clone().lerp(x,.58).add(new Ze(-.67,.88,s.rand()-.48));d(f<4?.53:.29,.054,y,w,x);for(const k of xa){const T=x.clone().add(new Ze(-1.32*s.rand(),k*.84,k*(1+s.rand())));d(.15,.021,w,x.clone().lerp(T,.5),T),T.applyMatrix4(u.matrix);const A=1.43+.81*s.rand();i.push(new pe().makeScale(A,.56*A,A).setPosition(T));for(let b=0;b<72;b++){const S=s.rand()*2-1,E=A*Math.sqrt(1-S*S),P=b*2.4,F=.16+.39*s.rand();r.push(new pe().makeScale(F,F,F).setPosition(T.x+E*_a(P),T.y+S*A*.56,T.z+E*Mt(P)))}}}}s.batch(a),s.root.add(a),El(s,i,r),Al(s,o)}function El(s,e,t){const a=`${$a}
    vec3 blush=mix(vec3(.32,.68,1.),vec3(1.,.092,.235),heat);
    vec3 ivory=mix(vec3(.84,.97,1.),vec3(1.,.72,.59),heat);`,i=s.shader(`${a}
    float grain=n(p.xz*4.8+p.y*2.);
    float lit=clamp(.27+.5*height+.5*grain,.0,1.);
    vec3 c=mix(blush*.36,ivory*1.25,lit*lit);
    gl_FragColor=vec4(mix(haze,c,exp(-.00046*dist*dist)),.54+.43*grain);`,"height=p.y;p*=.91+.08*sin(p.x*11.+p.z*8.);"+gi,"alpha","varying float height;");i.side=Pe,Oa(s,new Ss(1,2),i,e);const r=s.shader(`${a}
    vec2 q=v*2.-1.;
    float r=length(q), a=bearingAngle(q)+seed*6.28;
    float lobe=mix(.56+.36*cos(6.*a),.73+.19*cos(5.*a),heat);
    float edge=1.-smoothstep(lobe-.12,lobe+.07,r);
    vec3 c=mix(blush,ivory,.62*seed+.38*r)+pearl*exp(-r*9.);
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),edge*.88);`,`
    seed=fract(float(gl_InstanceID)*.61803);
    p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float seed;");r.side=Pe,Oa(s,new X,r,t)}function Al(s,e){const t=new H;s.wire(t,s.brass,.028,[0,1.58,0],[0,3.54,0]),s.ring(t,s.brass,1.62,.092),s.ring(t,s.gold,1.51,.021),s.ring(t,s.brass,1.44,.064).rotation.y=1.13,s.ring(t,s.gold,1.38,.023).rotation.x=.93,s.ring(t,s.brass,1.21,.045).rotation.set(1.34,.04,-.54,"ZXY"),s.spin(t,s.brass,0,0,0,[[0,-2.14],[.16,-1.72],[.037,-1.49],[.037,1.52],[.18,1.69],[0,2.1]],12);for(let a=0;a<48;a++){const i=a*wo/48;s.put(t,s.gold,new ne(.032,a%4?.086:.24,.049),1.46*Mt(i),1.46*_a(i),0).rotation.z=-i}s.ball(t,s.gold,.26,0,0,0),s.ball(t,s.gold,.12,0,-2.11,0),s.repeat(s,t,e.length,(a,i,r)=>{a.position.copy(e[i]),a.position.y-=3.52,a.rotation.y=.85*i+r*.086+.16*Mt(.26*r+i)})}function Il(s,e){const t=s.shader(`${$a}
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
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float fade;");t.side=Pe;const a=Array.from({length:1152},(i,r)=>{const o=e?xa[r%2]*(8+22*s.rand()):58*s.rand()-10,n=s.stairs&&Math.abs(o-16)<7?11:7.3,l=xa[(r>>1)%2]*(n+(e?21:10)*s.rand()),c=.085+.15*s.rand();return new pe().makeScale(c,c,c).setPosition(l,0,o)});Oa(s,new X,t,a)}const ko=`${$a}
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
  studio+=pearl*(.58*horizon+2.2*strip+halo)+vec3(.21,.17,.22)*max(.0,-ray.y);`;function zl(s,e){const t=new H,a=[],i=s.shader(`${ko}
    vec2 q=vec2(local.x,max(0.,local.y-7.6));
    float radius=length(q);
    float depth=fract(radius*.92+.18*ray.x);
    float arch=exp(-abs(depth-.5)*53.);
    vec3 c=studio*.32+gilt*(.35*arch+.58*strip)+pearl*.17*rim;
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),1.);`,"local=p;gradient=mat3(instanceMatrix)*normal;"+gi,"solid","varying vec3 gradient,local;"),r=new ea;r.moveTo(-3.4,-.23),r.lineTo(-3.4,7.6),r.absarc(0,7.6,3.4,kt,0,!0),r.lineTo(3.4,-.23),s.put(t,i,new ta(r,{depth:.12,bevelSize:.14,bevelThickness:.14,bevelSegments:1}));for(const[l,c,d]of[[s.basalt,3.93,.48],[s.brass,3.53,.125],[s.gold,3.36,.027],[s.brass,4.42,.09]]){s.ring(t,l,c,d,0,7.6,0,kt);for(const u of xa)s.bevel(t,l,2*d,7.8,2*d,u*c,3.7,0,d*.39)}for(const l of xa)s.spin(t,s.brass,3.93*l,0,0,[[.8,-.25],[.8,.37],[.54,.56],[.54,.74],[0,.74]],12),s.bevel(t,s.gold,.028,7,.035,l*3.93,4,.49);for(let l=0;l<31;l++){const c=kt*l/30-kt/2;s.bevel(t,s.brass,.09,l%5?.28:.72,.19,3.97*Mt(c),7.6+3.97*_a(c),.44).rotation.z=-c}const o=[];for(const[l,[c,d,u]]of e.entries()){const p=new pe().makeRotationY(u+kt/2+.24*Mt(l*2.3)).setPosition(c,0,d);a.push(p);for(let h=0;h<27;h++){const m=new Ze((s.rand()-.5)*12,0,-2-s.rand()*5).applyMatrix4(p);o.push(new pe().makeScale(.16,12+18*s.rand(),1).setPosition(m))}}s.batch(t);for(const l of t.children)l instanceof K&&Oa(s,l.geometry,l.material,a);const n=s.shader(`${$a}
    float y=sin(v.y*3.14159), x=abs(v.x-.5);
    float beam=exp(-x*16.)+.13*exp(-x*5.);
    gl_FragColor=vec4(gilt,y*beam*(.78+.22*sin(t*.4+p.x))*exp(-dist*.021));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    p=centre+.16*p.x*side/max(.001,length(side));
    p.y=v.y*instanceMatrix[1].y;`,"add");n.forceSinglePass=!0,Oa(s,new X,n,o)}function Fl(s,e){const t=s.shader(`${ko}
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
    ${gi}
    p.y+=.23*sin(.46*t+id*.53)+.071*cos(.83*t-id*.26);`,"solid","varying vec3 gradient; varying float seed;");t.side=Pe;const a=[];for(const[i,[r,o,n]]of e.entries()){const l=new pe().makeRotationY(n).setPosition(r,0,o);for(let c=0;c<26;c++){const d=c*.54,u=1.56*Math.exp(.05*d),p=(c%6===0?.73:.15+.21*s.rand())*(.87+.28*s.rand()),h=d+i*2.4,m=new Ze(4.52+u*_a(h),1.23+c*.409,1.55*u*Mt(h)).applyMatrix4(l);a.push(new pe().makeScale(p,p,p).setPosition(m))}}Oa(s,new We(1,24,16),t,a)}const{PI:Ct,sin:rt,cos:oi,abs:Dl}=Math,Rl=Ct*2,va=[-1,1],La="p=(instanceMatrix*vec4(p,1.)).xyz;",Qt=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.44,.76,1.),vec3(1.,.60,.18),heat);
  vec3 pearl=mix(vec3(.78,.94,1.),vec3(1.,.88,.66),heat);`,Ol=`
  vec3 ochre=mix(vec3(.16,.30,.58),vec3(.96,.46,.14),heat);
  vec3 dusk=mix(vec3(.02,.04,.12),vec3(.14,.05,.02),heat);
  vec2 wind=vec2(d.x*2.4+t*.014,y*14.)+n(dome*5.5)*.6;
  float sandCloud=smoothstep(.32,.86,.65*n(wind)+.35*n(wind*2.8));
  vec3 c=mix(dusk,ochre,exp(-y*3.4)*(.68+.42*sandCloud))+gilt*.62*exp(-y*11.);
  vec3 sunDir=normalize(vec3(-.14,.26,-1.));
  float sr=length(d-sunDir), sLimb=abs(sr-.162);
  vec3 haloCol=mix(vec3(.52,.82,1.),vec3(1.,.58,.18),heat);
  c+=haloCol*(.88*exp(-sr*4.2)+.95*exp(-sLimb*28.));
  float disk=smoothstep(.159,.165,sr);
  vec3 core=mix(vec3(.08,.12,.22),vec3(.24,.09,.03),heat)+pearl*1.4*exp(-sLimb*95.);
  c=mix(core,c,disk)+pearl*1.65*exp(-sLimb*240.);
  vec3 moonDir=normalize(vec3(.34,.44,-.86));
  float mr=length(d-moonDir);
  c=mix(mix(vec3(.04,.07,.16),vec3(.32,.18,.12),heat)+pearl*.9*smoothstep(.046,.056,length(d-moonDir+vec3(-.014,.008,0.))),c,smoothstep(.048,.051,mr));`,Ll=`
  vec3 c=vec3(.008,.012,.038)+mix(vec3(.08,.16,.38),vec3(.24,.10,.16),heat)*exp(-y*4.2);
  vec3 s1=normalize(vec3(-.26+.11*sin(t*.12),.34+.06*cos(t*.09),-.92));
  vec3 s2=normalize(vec3(.24+.09*cos(t*.15),.28+.08*sin(t*.13),-.94));
  vec3 s3=normalize(vec3(.02+.16*sin(t*.08+1.8),.46+.07*cos(t*.11),-.88));
  float r1=length(d-s1), r2=length(d-s2), r3=length(d-s3);
  vec3 col1=mix(vec3(.78,.94,1.),vec3(1.,.86,.56),heat);
  vec3 col2=mix(vec3(.42,.66,1.),vec3(1.,.28,.14),heat);
  vec3 col3=vec3(.46,.82,1.);
  c+=col1*(.85*exp(-r1*7.5)+1.9*exp(-r1*42.)+2.2*(1.-smoothstep(.042,.047,r1)));
  c+=col2*(.72*exp(-r2*8.2)+1.6*exp(-r2*48.)+2.0*(1.-smoothstep(.032,.036,r2)));
  c+=col3*(.64*exp(-r3*9.0)+1.5*exp(-r3*54.)+1.9*(1.-smoothstep(.026,.030,r3)));
  float syz=exp(-abs(d.y-.34)*16.)*.32;
  c+=mix(col3,col1,.5)*syz;
  vec2 sg=dome*112., sc=floor(sg), sq=fract(sg)-.5;
  c+=pearl*smoothstep(.935,1.,hash(sc))*exp(-dot(sq,sq)*96.)*1.2;`,ql=`
  vec3 c=vec3(.004,.008,.028)+mix(vec3(.05,.15,.34),vec3(.12,.08,.22),heat)*exp(-y*3.8);
  float a=bearingAngle(d.xz)+t*.022;
  float rad=length(dome);
  float ring1=exp(-abs(fract(rad*9.5-t*.03)-.5)*48.);
  float ring2=exp(-abs(fract(rad*24.+t*.02)-.5)*64.)*.45;
  float spokes=exp(-abs(sin(a*18.))*36.)*smoothstep(.12,.85,rad);
  float micro=exp(-abs(sin(a*72.+floor(rad*14.)*.7))*44.)*.52;
  float node=smoothstep(.88,1.,hash(floor(vec2(a*18./6.283,rad*14.))))*ring1;
  vec3 traceCol=mix(vec3(.26,.82,1.),gilt,.5+.5*sin(rad*16.-t*.6));
  c+=traceCol*(ring1*.62+ring2*.38+spokes*.42+micro*.28)*smoothstep(.02,.28,y);
  c+=pearl*node*1.6;
  float eyeR=abs(rad-.34);
  c+=pearl*(1.5*exp(-eyeR*180.)+.45*exp(-eyeR*26.));`,Wl=`
  vec3 c=vec3(.005,.010,.032)+mix(vec3(.04,.16,.36),vec3(.18,.11,.06),heat)*exp(-y*3.6);
  float a=bearingAngle(d.xz);
  float str=exp(-abs(sin(a*36.+sin(y*6.+t*.2)*.4))*42.)*smoothstep(.05,.65,y);
  float bars=exp(-abs(fract(y*14.-t*.04)-.5)*46.)*.26;
  float vort=exp(-abs(length(dome)-.28)*24.)*(.5+.5*sin(a*8.-t*.5));
  vec3 oceanGlow=mix(vec3(.22,.78,1.),vec3(1.,.68,.26),heat);
  c+=oceanGlow*(str*.58+bars*.35+vort*.75)+pearl*exp(-y*12.)*.42;
  vec2 sg=dome*104., sc=floor(sg), sq=fract(sg)-.5;
  c+=pearl*smoothstep(.92,1.,hash(sc))*exp(-dot(sq,sq)*88.);`,Bl=new Set(["dune_monolith_sea","trisol_syzygy_plain","sophon_sky_lattice","solaris_memory_tesseract"]);function $l(s,e){if(!Bl.has(s))return;const t=s,a=new G,i=t==="dune_monolith_sea"?12744770:t==="trisol_syzygy_plain"?6046054:t==="sophon_sky_lattice"?1848408:3877956,r={color:i,density:t==="dune_monolith_sea"?.017:.013,background:461336,sunPosition:t==="dune_monolith_sea"?[-4,6,-12]:[2,9,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new G,waterGlow:new G},n=`${Qt}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t==="dune_monolith_sea"?Ol:t==="trisol_syzygy_plain"?Ll:t==="sophon_sky_lattice"?ql:Wl}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.11,y)),1.);`;function l(c){const d=[];for(const x of va)if(e)for(const w of va)d.push([x*15,w*21,x>0?Ct:0],[x*21,w*15,w*Ct/2]);else for(let w=0;w<5;w++){const k=40-w*12+(c.stairs?1.5*rt(w*Ct/2):0);d.push([x*(w===2&&c.stairs?17.8:14.4),k,x>0?Ct:0])}t==="dune_monolith_sea"?Hl(c,d,e):t==="trisol_syzygy_plain"?Ul(c,d,e):t==="sophon_sky_lattice"?Nl(c,d):Gl(c,d);const u=new G,p=new G,h=new G,m=t==="dune_monolith_sea"?16760436:t==="trisol_syzygy_plain"?16764830:t==="sophon_sky_lattice"?11855103:16765576,v=t==="dune_monolith_sea"?16764830:t==="sophon_sky_lattice"?10935551:16045764,f=t==="dune_monolith_sea"?3676424:t==="sophon_sky_lattice"?662582:1970468,y=[[a,2111072,i],[u,12115199,m],[p,11060991,t==="dune_monolith_sea"?16303764:12636920],[h,2503768,t==="dune_monolith_sea"?9062434:4338260],[c.stone.color,7111332,t==="dune_monolith_sea"?9397826:4213346],[c.basalt.color,1911624,t==="dune_monolith_sea"?3679256:1580078],[c.brass.color,11720959,15246420],[c.brass.emissive,1189960,4988166],[c.gold.color,11067647,16760418],[r.waterTint,10409215,v],[r.waterGlow,529454,f]].map(([x,w,k])=>[x,new G(w),new G(k)]);return x=>{const w=ue.smoothstep(x,.28,.9);for(const[k,T,A]of y)k.lerpColors(T,A,w);c.gold.color.multiplyScalar(2.6),r.sunColor=u.getHex(),r.hemiSky=p.getHex(),r.hemiGround=h.getHex(),r.sunIntensity=1.85+w*.65,r.hemiIntensity=1.15}}return{sky:n,fog:r,haze:a,build:l}}function Ea(s,e,t,a){const i=new _e(e,t,a.length);a.forEach((r,o)=>i.setMatrixAt(o,r)),i.frustumCulled=!1,s.root.add(i)}function Hl(s,e,t){const a=new H,i=s.shader(`${Qt}
    float pulse=.72+.28*sin(t*1.2-v.y*6.);
    gl_FragColor=vec4(mix(gilt,pearl,pulse*.5)*1.5,1.);`,La,"solid");s.bevel(a,s.basalt,4.4,2.2,4.8,0,1,0,.14),s.bevel(a,s.basalt,3.6,5.8,4,-.35,4.8,0,.12),s.bevel(a,s.basalt,2.7,7.6,3.1,-.75,11.2,0,.1),s.bevel(a,s.stone,2.1,4.8,2.5,-1,16.8,0,.08),s.put(a,i,new ne(.14,14.5,.34),1.48,9.2,0),s.ring(a,s.brass,2.15,.11,-1,19.6,0),s.ring(a,s.gold,1.82,.032,-1,19.6,0);for(const p of va)s.bevel(a,s.brass,.18,16.2,.18,1.32,8.6,p*1.45,.04);const r=e.map(([p,h,m],v)=>new pe().makeRotationY(m+.12*rt(v*1.7)).multiply(new pe().makeScale(1,.86+v%3*.16,1)).setPosition(p,0,h));s.batch(a);for(const p of a.children)p instanceof K&&Ea(s,p.geometry,p.material,r);const o=new as(8.5,3.4,24,6),n=o.attributes.position;for(let p=0;p<n.count;p++){const h=n.getX(p),m=n.getY(p),v=n.getZ(p);n.setY(p,m+.22*rt(h*1.4+v*.8)*(1-Dl(m)/2.2))}o.computeVertexNormals();const l=s.shader(`${Qt}
    float rip=.5+.5*sin(p.x*5.2+p.z*2.8+n(p.xz*.8)*3.);
    vec3 sand=mix(vec3(.24,.36,.58),vec3(.88,.54,.22),heat)*(.52+.48*rip);
    sand+=pearl*pow(rip,5.)*.42;
    gl_FragColor=vec4(mix(haze,sand,exp(-.00024*dist*dist)),1.);`,La,"solid"),c=e.map(([p,h,m],v)=>new pe().makeRotationY(m).setPosition(p+(p>0?7.5:-7.5),.7+v%2*.4,h+(v%3-1)*3));Ea(s,o,l,c);const d=s.shader(`${Qt}
    float d=length(v-.5);
    float a=(1.-smoothstep(.12,.5,d))*fade*exp(-.0004*dist*dist);
    gl_FragColor=vec4(mix(gilt,pearl,seed)*1.55,a);`,`
    float id=float(gl_InstanceID), age=fract(id*.618+t*(.06+.02*sin(id)));
    seed=fract(id*.3819); fade=smoothstep(0.,.12,age)*(1.-smoothstep(.88,1.,age));
    vec3 c0=instanceMatrix[3].xyz;
    c0.x+=sin(t*.42+id)*1.6+age*4.2; c0.y+=.6+age*9.5+sin(t*.9+id)*.6; c0.z+=cos(t*.36+id)*1.4;
    p=c0+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float fade,seed;"),u=Array.from({length:840},(p,h)=>{const m=t?va[h%2]*(8+22*s.rand()):56*s.rand()-8,v=va[(h>>1)%2]*(8.2+(t?18:11)*s.rand()),f=.08+.16*s.rand();return new pe().makeScale(f,f,f).setPosition(v,0,m)});Ea(s,new X,d,u)}function Ul(s,e,t){const a=new H;for(const d of va){const u=s.bevel(a,s.basalt,.72,17.5,.85,0,8.4,d*2.8,.08);u.rotation.x=-d*.14,s.bevel(a,s.brass,.12,16.5,.12,.36,8.4,d*2.4,.02)}s.bevel(a,s.basalt,1.1,.9,6.2,0,16.6,0,.08),s.ring(a,s.brass,1.15,.08,0,16.6,0),s.ring(a,s.gold,.92,.024,0,16.6,0);const i=e.map(([d,u,p])=>new pe().makeRotationY(p).setPosition(d,0,u));s.batch(a);for(const d of a.children)d instanceof K&&Ea(s,d.geometry,d.material,i);const r=new H;s.put(r,s.brass,new re(.035,.035,11.4,8),0,-5.7,0),s.spin(r,s.brass,0,-11.6,0,[[0,-1.1],[.95,-.2],[1.05,.1],[.42,.9],[0,1.15]],20),s.ring(r,s.gold,1.26,.04,0,-11.6,0),s.repeat(s,r,e.length,(d,u,p)=>{const[h,m,v]=e[u];d.position.set(h,16.4,m),d.rotation.set(0,v,.34*rt(p*(.58+u%4*.11)+u*1.4))});const o=s.shader(`${Qt}
    vec3 eye=normalize(cameraPosition-p), nrm=normalize(grad);
    vec3 ref=reflect(-eye,nrm);
    float rim=pow(1.-clamp(abs(dot(nrm,eye)),0.,1.),2.4);
    vec3 s1=vec3(1.,.86,.58)*pow(max(0.,dot(ref,normalize(vec3(-.25,.4,-.88)))),24.);
    vec3 s2=vec3(1.,.32,.18)*pow(max(0.,dot(ref,normalize(vec3(.28,.32,-.9)))),18.)*heat;
    vec3 s3=vec3(.45,.86,1.)*pow(max(0.,dot(ref,normalize(vec3(.0,.5,-.86)))),20.);
    vec3 env=mix(vec3(.08,.12,.22),vec3(.65,.78,.95),smoothstep(-.2,.7,ref.y));
    vec3 c=env*.55+s1*2.4+s2*1.9+s3*2.1+pearl*rim*1.1;
    gl_FragColor=vec4(mix(haze,c,exp(-.0002*dist*dist)),1.);`,"grad=mat3(instanceMatrix)*normal;"+La,"solid","varying vec3 grad;"),n=[];for(let d=0;d<=24;d++){const u=d/24,p=u*Ct,h=Math.pow(rt(p),.72)*(.68-.32*oi(p))*.72;n.push(new Ye(Math.max(.002,h),(.5-u)*2.8))}const l=new dt(n,28);l.rotateZ(Ct*.5);const c=new H;s.put(c,o,l),s.repeat(s,c,t?8:6,(d,u,p)=>{const h=u/(t?8:6)*Rl+p*.14,m=t?12.8:10.6,v=oi(h)*m,f=t?rt(h)*m:16+rt(h)*18;d.position.set(v,5.2+rt(p*.7+u*1.9)*.9,f),d.rotation.set(0,-h+Ct*.5,.08*rt(p+u))})}function Nl(s,e){const t=s.shader(`${Qt}
    vec2 q=v*2.-1.;
    float border=smoothstep(.90,.99,max(abs(q.x),abs(q.y)));
    float trX=exp(-abs(fract(v.x*10.+t*.06)-.5)*44.);
    float trY=exp(-abs(fract(v.y*22.-t*.08)-.5)*44.);
    float circ=exp(-abs(length(q*vec2(1.,2.1))-.52)*34.);
    vec3 col=mix(vec3(.24,.82,1.),gilt,.45+.45*sin(v.y*8.-t*.6));
    float a=.09+border*.72+(trX*trY*1.4+trX*.22+trY*.18+circ*.85)*(.65+.35*sin(t*1.4+p.x));
    gl_FragColor=vec4(col*(.85+border*.9),clamp(a*exp(-.00022*dist*dist),0.,.92));`,La,"add"),a=new ne(.18,17.5,4.6),i=new H;s.put(i,t,a,0,9.2,0),s.bevel(i,s.brass,.28,17.8,.16,0,9.2,2.34,.04),s.bevel(i,s.brass,.28,17.8,.16,0,9.2,-2.34,.04),s.bevel(i,s.gold,.24,.14,4.82,0,18.1,0,.03);const r=e.map(([n,l,c],d)=>new pe().makeRotationY(c+.28*rt(d*1.9)).multiply(new pe().makeRotationZ((d%2?1:-1)*.09)).setPosition(n,0,l));s.batch(i);for(const n of i.children)n instanceof K&&Ea(s,n.geometry,n.material,r);const o=new H;s.ring(o,s.brass,2.3,.06,0,0,0),s.ring(o,s.gold,1.85,.025,0,0,0).rotation.x=1.05,s.ring(o,s.brass,1.4,.04,0,0,0).rotation.y=.85,s.ball(o,s.gold,.26,0,0,0),s.repeat(s,o,e.length,(n,l,c)=>{const[d,u]=e[l];n.position.set(d*.82,8.8+rt(c*.55+l)*1.1,u),n.rotation.set(c*.22+l,c*.31+l*.7,c*.15)})}function Gl(s,e){const t=s.shader(`${Qt}
    float bands=exp(-abs(fract(v.y*18.)-.5)*28.);
    float slats=exp(-abs(fract(v.x*8.+floor(v.y*18.)*.37)-.5)*34.);
    float win=smoothstep(.45,.95,hash(floor(vec2(v.x*8.,v.y*18.))))*bands;
    vec3 col=mix(vec3(.22,.62,1.),vec3(1.,.64,.20),heat);
    vec3 c=col*(.35*bands+.45*slats)+pearl*win*1.55*(.7+.3*sin(t*1.2+p.y));
    gl_FragColor=vec4(c,clamp((.14+bands*.55+win*.82)*exp(-.00022*dist*dist),0.,.94));`,La,"add"),a=new H;for(const n of va)s.bevel(a,s.basalt,.55,22,.55,0,11,n*2.4,.06),s.bevel(a,s.brass,.12,22,.12,.32,11,n*2.4,.02);for(let n=0;n<7;n++)s.bevel(a,s.brass,.42,.1,4.9,0,2.2+n*2.9,0,.02);s.put(a,t,new X(4.7,21),.18,11,0).rotation.y=Ct*.5;const i=e.map(([n,l,c])=>new pe().makeRotationY(c).setPosition(n,0,l));s.batch(a);for(const n of a.children)n instanceof K&&Ea(s,n.geometry,n.material,i);const r=s.shader(`${Qt}
    vec3 eye=normalize(cameraPosition-p), nrm=normalize(grad);
    float rim=pow(1.-clamp(abs(dot(nrm,eye)),0.,1.),2.2);
    vec3 opal=.55+.45*cos(vec3(.2,2.2,4.4)+rim*5.+t*.4+p.y*.5);
    vec3 c=mix(gilt,opal,.55)*(rim*1.4+.35)+pearl*pow(rim,4.)*1.2;
    gl_FragColor=vec4(c,clamp((.22+rim*.72)*exp(-.00024*dist*dist),0.,.9));`,"grad=mat3(instanceMatrix)*normal; p.y+=.18*sin(p.x*2.4+t*1.4)+.14*cos(p.z*2.1-t*1.1);"+La,"add","varying vec3 grad;"),o=new H;s.put(o,r,new Xe(1.75,.24,16,48)),s.repeat(s,o,e.length,(n,l,c)=>{const[d,u]=e[l];n.position.set(d*.72,1.35+rt(c*.65+l*1.3)*.55,u),n.rotation.set(Ct*.5+.22*rt(c*.5+l),.2*oi(c*.4+l),c*.18)})}const{PI:ms,sin:As,cos:So}=Math,Mo=ms*2,qa=[-1,1],cs=pe,ps="p=(instanceMatrix*vec4(p,1.)).xyz;",fa=`
  float heat=smoothstep(.28,.90,H);
  vec3 brass=mix(vec3(.48,.74,1.),vec3(1.,.47,.108),heat);
  vec3 silver=mix(vec3(.72,.91,1.),vec3(1.,.85,.61),heat);`,Vl=`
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
  c+=silver*exp(-y*11.)*(.36+1.7*exp(-abs(d.x-.24)*7.));`,Yl=`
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
  c+=y*(silver*4.*exp(-cut*448.)+prism*1.53*exp(-cut*53.)+.12*exp(-cut*8.));`;function jl(s,e){const t=s==="brutalist_desert_cathedral";if(!t&&s!=="two_d_foil_horizon")return;const a=new G,i={color:t?15042894:4668285,background:526621,density:t?.016:.011,sunPosition:[7,8,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new G,waterGlow:new G},r=`${fa}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${t?Vl:Yl}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.078,y)),1.);`;function o(n){const l=[];for(const v of qa)if(e)for(const f of qa)l.push([v*13,f*24,Math.atan2(-v,-f*.76)],[v*24,f*13,Math.atan2(-v*.76,-f)]);else for(let f=0;f<5;f++){const g=f===2&&n.stairs?18:f===4?19:14;l.push([v*g,43-f*14,-v*(ms/2-.53)])}const c=l.map(([v,f,g])=>new cs().makeRotationY(g).setPosition(v,0,f));t?Xl(n,c):Ql(n,c);const d=new G,u=new G,p=new G,m=[[a,t?9481153:1456484,i.color],[d,12772863,t?16760950:16768688],[u,13557487,t?16767916:11841267],[p,3229032,t?11881771:6894965],[n.stone.color,12241882,t?12416080:3355476],[n.basalt.color,3491683,t?4597555:1249574],[n.brass.color,11919359,16166484],[n.brass.emissive,858930,4200196],[n.gold.color,12318463,16757336],[i.waterTint,13033215,t?16766373:14734591],[i.waterGlow,397354,t?3477252:722467]].map(([v,f,g])=>[v,new G(f),new G(g)]);return v=>{const f=ue.smoothstep(v,.28,.9);for(const[g,y,x]of m)g.lerpColors(y,x,f);n.gold.color.multiplyScalar(2.4),i.sunColor=d.getHex(),i.hemiSky=u.getHex(),i.hemiGround=p.getHex(),i.sunIntensity=2.3+f*.8,i.hemiIntensity=1.21}}return{sky:r,fog:i,haze:a,build:o}}function Aa(s,e,t,a){const i=new _e(e,t,a.length);a.forEach((r,o)=>i.setMatrixAt(o,r)),i.frustumCulled=!1,s.root.add(i)}function Co(s,e,t){s.batch(e);for(const a of e.children)a instanceof K&&Aa(s,a.geometry,a.material,t)}function Xl(s,e){const t=new H,a=[],{stone:i,basalt:r,brass:o,gold:n}=s;for(const l of qa){for(const[d,u,p,h,m]of[[r,3.35,2.38,26,3.58],[i,3.66,1.52,24,4.03],[o,3.47,.09,21.8,4.15]]){const v=new ea;v.moveTo(l*u,-.4),v.lineTo(l*u,9),v.quadraticCurveTo(l*u,14.7,0,18.3),v.lineTo(0,h-2.1),v.lineTo(l*1.45,h),v.lineTo(l*(u+p),10),v.lineTo(l*(u+p),-.4),v.closePath(),s.put(t,d,new ta(v,{depth:m,bevelThickness:.045,bevelSize:.035,bevelSegments:1,curveSegments:12}),0,0,-m/2)}const c=new ea;c.moveTo(-6,-.4),c.lineTo(-5.3,10),c.lineTo(-1.6,21.5),c.lineTo(-1,15),c.quadraticCurveTo(-4.6,10,-4.55,-.4),s.put(t,i,new ta(c,{depth:.91,bevelEnabled:!1}),l*3.13+.455,0,0).rotation.y=-ms/2;for(let d=0;d<5;d++){const u=l*(2.83+d*.52),p=22.8-d*1.93,h=-2.69;s.put(t,r,new re(.23,.26,p,10),u,p/2,h),s.put(t,o,new re(.25,.25,.19,10),u,p-.14,h),s.put(t,n,new re(.247,.247,.07,10),u,p-.57,h),s.put(t,o,new ne(.046,p-.92,.04),u,p/2-.46,h+.24)}for(let d=0;d<5;d++){const u=7.6-d*.68,p=l*(3.52+d*.48);s.bevel(t,r,.34,u,1.3,p,u/2,1.96),s.bevel(t,o,.085,u-.15,.19,p,u/2,2.64)}for(let d=0;d<3;d++)s.bevel(t,r,.48,4.6+d,.42,l*(.42+.69*d),17.8-.84*d,2.04).rotation.z=-l*.18,s.bevel(t,n,.055,4+d,.08,l*(.42+.69*d),17.8-.84*d,2.27).rotation.z=-l*.18;s.bevel(t,o,1.8,.56,1.49,l*4.43,10.48,2.37),s.bevel(t,n,1.49,.098,.28,l*4.43,10.22,3.09);for(const d of e)a.push(d.clone().multiply(new cs().makeTranslation(l*4.43,5.13,3.17)))}s.bevel(t,o,.26,9.3,.35,0,13.9,1);for(const[l,c,d]of[[o,3.32,.206],[r,3.08,.15],[n,3.03,.044]])s.ring(t,l,c,d,0,9.3,1);for(let l=0;l<72;l++){const c=l*Mo/72;s.put(t,l%6?o:n,new ne(.044,l%6?.17:.36,.09),3.28*As(c),9.3+3.28*So(c),1.207).rotation.z=-c}Co(s,t,e),Zl(s,e),Kl(s,a)}function Zl(s,e){const t=new H,a=s.shader(`${fa}
    vec3 eye=normalize(cameraPosition-p);
    float shine=abs(dot(eye,normalize(facet)));
    float streak=n(vec2(v.x*8.,v.y*184.));
    float spec=exp(-abs(shine-.73)*17.)+.36*pow(shine,14.);
    vec3 c=brass*(.055+shine*shine*.46+streak*.14)+silver*spec*.85;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"facet=mat3(instanceMatrix)*normal;"+ps,"solid","varying vec3 facet;");for(let o=0;o<18;o++){const n=new ea;n.moveTo(.04,.44),n.quadraticCurveTo(-.52,1.8,.12,2.92),n.lineTo(1,2.71),n.quadraticCurveTo(.14,1.8,.18,.44),s.put(t,a,new ta(n,{depth:.058,bevelEnabled:!1,curveSegments:5})).rotation.set(0,.64,o*Mo/18,"ZXY")}s.ring(t,s.brass,1.12,.048,0,0,.19),s.spin(t,s.brass,0,0,0,[[0,-.52],[.56,-.1],[.51,.39],[.21,.86],[0,1]],24).rotation.x=ms/2,s.ring(t,s.gold,.43,.036,0,0,.54);const i=e.map(o=>o.clone().multiply(new cs().makeTranslation(0,9.3,1))),r=new cs;s.repeat(s,t,e.length,(o,n,l)=>{o.matrixAutoUpdate=!1,o.matrix.multiplyMatrices(i[n],r.makeRotationZ(n+l*(.082+.034*As(n))))})}function Kl(s,e){const t=s.shader(`${fa}
    float x=v.x+.009*sin(p.y*2.+t+seed)+.015*(1.-v.y)*sin(p.y*3.+t*2.);
    float fall=sqrt(1.02-v.y)*17.-t*3.1;
    float stream=n(vec2(x*19.+seed,fall*.41))+.52*n(vec2(x*93.,fall*2.7));
    float glint=smoothstep(.72,.93,n(vec2(x*201.,fall*21.)));
    float fade=smoothstep(0.,.16,min(x,1.-x))*smoothstep(0.,.12,v.y);
    vec3 c=brass*(.67+stream)+silver*(glint+stream*stream*.77);
    gl_FragColor=vec4(c,fade*stream*exp(-dist*.014));`,"seed=float(gl_InstanceID)*4.3;"+ps,"add","varying float seed;");Aa(s,new X(1.69,10.22),t,e);const a=s.shader(`${fa}
    vec2 q=v*2.-1.;
    float dust=n(q*3.+vec2(seed,-t*.32))+.47*n(q*7.+t*.41);
    float density=exp(-dot(q,q)*4.9)*dust;
    gl_FragColor=vec4(brass+silver*.36,density*exp(-dist*.022));`,`
    seed=float(gl_InstanceID);
    vec3 centre=instanceMatrix[3].xyz;
    vec2 side=vec2(centre.z-cameraPosition.z,cameraPosition.x-centre.x);
    p.xz=side*p.x/max(.001,length(side));
    p+=centre;
    p.y-=4.6;`,"add","varying float seed;");Aa(s,new X(5.1,3.8),a,e);const i=s.shader(`${fa}
    float spot=exp(-dot(v-.5,v-.5)*18.);
    gl_FragColor=vec4(silver*1.9,spot*fade*exp(-dist*.023));`,`
    float id=float(gl_InstanceID);
    float age=fract(id*.618+t*(.24+.09*sin(id)));
    fade=sin(age*3.14159);
    float x=sin(id*4.32)*(.64+age*1.3);
    vec3 drop=vec3(x,-5.+age*(1.-age)*(4.+3.*cos(id)),age*.51);
    p=(instanceMatrix*vec4(drop,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add","varying float fade;");Aa(s,new X(.112,.112),i,e.flatMap(r=>Array(84).fill(r)))}function Ql(s,e){const t=new H,a=s.shader(`${fa}
    vec3 ray=reflect(normalize(p-cameraPosition),normalize(face));
    float gleam=abs(ray.y-.16-.39*ray.x*ray.x);
    float seam=abs(fract(p.y*1.13)-.5);
    float strut=abs(sin((ray.x-ray.z)*14.));
    vec3 c=vec3(.007,.009,.023)+vec3(.084,.15,.41)*exp(-gleam*6.);
    c+=silver*(.46*exp(-gleam*59.)+.12*exp(-strut*6.));
    c+=brass*.4*exp(-seam*41.);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00013)),1.);`,"face=mat3(instanceMatrix)*normal;"+ps,"solid","varying vec3 face;");s.bevel(t,s.basalt,6.6,1.1,5.9,0,.26,0,.14),s.bevel(t,s.brass,6.28,.13,5.58,0,.85,0),s.bevel(t,a,5,6.2,3,0,3,-.88,.17);for(const i of qa){s.bevel(t,a,1.52,6.4,4.9,1.95*i,3.16,0,.14),s.bevel(t,s.brass,.18,6.24,5,1.28*i,3.24,0),s.bevel(t,s.gold,.046,5.9,.05,1.28*i,3.25,2.52);for(let r=0;r<5;r++){const o=4.8-.56*r;s.bevel(t,s.brass,.11,o,.31,i*(1.59+r*.21),o/2+.92,2.46)}}s.bevel(t,s.gold,.083,5.58,.16,0,3.41,1.61),s.ring(t,s.brass,1.37,.104,0,3.92,1.79),s.ring(t,s.gold,1.11,.031,0,3.92,1.8),s.ball(t,a,.83,0,3.92,1.8);for(let i=0;i<5;i++){const r=s.group(t,0,6.55+.45*i+.053*i*i,0,i*i*.021);s.bevel(r,a,5.43,.39-i*.05,5.04,0,0,0),s.bevel(r,s.brass,5.47,.046,5.08,0,.19-i*.025,0)}Co(s,t,e),Jl(s,e),e0(s,e)}const To=`${fa}
  vec3 eye=normalize(cameraPosition-p);
  float incidence=abs(dot(eye,normalize(face)));
  vec3 film=.54+.45*cos(vec3(.29,2.46,4.41)+incidence*8.+v.x*1.6+seed);
  film=mix(vec3(.16,.41,.76)+film*.29,film,heat);`;function Jl(s,e){const t=s.shader(`${To}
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
    ${ps}`,"alpha","varying vec3 face; varying float seed;");t.forceSinglePass=!0,Aa(s,new X(5.43,5.04),t,e.flatMap(a=>Array(13).fill(a)))}function e0(s,e){const t=new H;for(const o of qa){s.put(t,s.brass,new ne(.089,4,.09),o*2,0,0),s.put(t,s.brass,new ne(4,.086,.09),0,o*2,0),s.put(t,s.gold,new ne(.032,5.65,.032)).rotation.z=o*ms/4;for(const n of qa)s.put(t,s.gold,new ne(.18,.18,.18),o*2,n*2,0)}const a=new cs;s.repeat(s,t,e.length*3,(o,n,l)=>{const c=n%3,d=n*2.4+l*.097;o.position.set(3.9*So(d),7.3+4.9*c+.5*As(d*2),3.9*As(d)),o.rotation.set(.44+c*.32,-d,.74+c*.62,"YXZ"),o.scale.setScalar(.54+c*.16),a.compose(o.position,o.quaternion,o.scale),o.matrixAutoUpdate=!1,o.matrix.multiplyMatrices(e[Math.floor(n/3)],a)});const i=s.shader(`${To}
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
    ${ps}`,"add","varying vec3 face; varying float seed,fade;"),r=new qe;r.setAttribute("position",new Oe([-.17,0,0,.17,0,0,0,.85,0],3)),r.setAttribute("uv",new Oe([0,0,1,0,.5,1],2)),Aa(s,r,i,e.flatMap(o=>Array(65).fill(o)))}const{sin:de,cos:it,PI:me,abs:ha,exp:Hi}=Math,Nt=2*me,De=[-1,1],Ue=se,vt=G;function Me(s,e=0,t=0,a=0,i=0){const r=new H;return s.add(r),r.position.set(e,t,a),r.rotation.y=i,r}function J(s,e,t,a=0,i=0,r=0){const o=new K(t,e);return s.add(o),o.position.set(a,i,r),o}function Dt(s){const e=new Map;s.updateWorldMatrix(!0,!0);const t=s.matrixWorld.clone().invert();s.traverse(a=>{if(!(a instanceof K))return;const i=a.geometry.index?a.geometry.toNonIndexed():a.geometry;for(const r of Object.keys(i.attributes))["position","normal","uv"].includes(r)||i.deleteAttribute(r);i.applyMatrix4(new pe().multiplyMatrices(t,a.matrixWorld)),e.has(a.material)||e.set(a.material,[]),e.get(a.material).push(i),i!==a.geometry&&a.geometry.dispose()}),s.clear(),e.forEach((a,i)=>{const r=jt(a);if(a.forEach(o=>o.dispose()),!r)throw new Error("Incompatible dream geometry");J(s,i,r)})}const ge=(s,e,t,a,i,r,o,n,l=.036)=>J(s,e,new ho(t,a,i,1,Math.min(l,t*.42,a*.42,i*.42)),r,o,n),Ie=(s,e,t,a,i=0,r=0,o=0,n=Nt)=>J(s,e,new Xe(t,a,6,t>1?72:28,n),i,r,o),$e=(s,e,t,a,i,r)=>J(s,e,new We(t,16,10),a,i,r),je=(s,e,t,a,i,r,o=24)=>J(s,e,new dt(r.map(([n,l])=>new Ye(n,l)),o),t,a,i),yt=(s,e,t,...a)=>J(s,e,new Tt(new ia(a.map(([i,r,o])=>new Ue(i,r,o))),18,t,6));function Po(s,e,t,a){Dt(e);const i=[],r=new Jt;for(const o of e.children)if(o instanceof K){const n=new _e(o.geometry,o.material,t);n.instanceMatrix.setUsage(li),n.frustumCulled=!1,s.root.add(n),i.push(n)}s.ticks.push(o=>{for(let n=0;n<t;n++){a(r,n,o),r.matrixAutoUpdate&&r.updateMatrix();for(const l of i)l.setMatrixAt(n,r.matrix)}for(const n of i)n.instanceMatrix.needsUpdate=!0})}function _o(){const s=new pt(1),e=s.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,t%3===0?1:0,t%3===1?1:0);return s}const t0={group:Me,put:J,batch:Dt,ring:Ie,ball:$e,spin:je,wire:yt,bevel:ge,repeat:Po,octahedron:_o};function Ui(s,e,t,a,i){const r=new re(s,e,t,a*2,1,!0),o=r.attributes.position;for(let n=1;n<o.count;n++)n%(2*a+1)%2&&o.setXYZ(n,o.getX(n)*(1-i),o.getY(n),o.getZ(n)*(1-i));return r.computeVertexNormals(),r}function Za(s,e,t){const a=()=>{const h=document.createElement("canvas");return h.width=h.height=512,h.getContext("2d")},i=a(),r=a(),o=i.createImageData(512,512),n=r.createImageData(512,512),l=s==="brass",c=s==="tile",d=s==="oak"||s==="dock";for(let h=0;h<512;h++)for(let m=0;m<512;m++){const v=4*(h*512+m),f=t(),g=h+5*de(m*.02)+2*de(m*.06+h*.07),y=de(m*.041+de(h*.043))*it(g*.031)+.4*de(m*.1+h*.052);let x=205+y*16+f*21,w=0;if(d){const k=Math.hypot(m%256-83,.46*(h%256-108)),T=m+de(h*.024)+7*Hi(-k*.038)*de(k*.31);x+=17*de(T*.41)+12*de(T*2.7)+14*de(T*1.12)-92*Hi(-k*.09),w=m%128<2?95:0}else c?(x=235+y*6+f*6,w=m%128<3||h%128<3?74:0):l?(x+=11*de(h*13)+8*de(h*31+m*.014),w=y>1?56:0):(x+=11*de(g*.17)+6*de(g*1.6)-68*ue.smoothstep(h+15*y,398,512),w=f<.038?78:ha(de(g*.039+y*.3))<.037?38:0);o.data.set([x-w,x-w*.86,x-w*.78,255],v),n.data.set([x*.65-w,(l?94:c?68:s==="dock"?116:188)+w+f*42-y*19,0,255],v)}i.putImageData(o,0,0),r.putImageData(n,0,0);for(let h=0;h<(c?8:430);h++){let m=t()*512,v=t()*512;for(let f=0;f<(c?19:1);f++){const g=c?t()*9-2:d?.3:t()*(l?105:8),y=c?t()*8:d?t()*61:.4;for(const x of[i,r])x.strokeStyle=x===i?"#1e120c45":"#248f0077",x.beginPath(),x.moveTo(m,v),x.lineTo(m+g,v+y),x.stroke();m+=g,v+=y}}const u=new Ii(i.canvas),p=new Ii(r.canvas);for(const h of[u,p])h.wrapS=h.wrapT=Xi,h.anisotropy=4;return u.colorSpace=mr,new St({color:e,map:u,bumpMap:p,roughnessMap:p,roughness:1,bumpScale:l?.008:c?.022:.064,metalness:l?.68:.04,emissive:l?4596996:0,side:ht})}const a0=`
float bearingAngle(vec2 q){return dot(q,q)<1e-12?0.:atan(q.y,q.x);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`,Eo=`
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);`,s0=`
  ${Eo}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);`,i0=`
  ${Eo}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;function o0(s,e){let t=1419;const a=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=s==="open_hub",r=s==="pilgrimage_threshold",o=e==="drowned_cathedral",n=e==="liminal_nocturne",l=e==="last_meridian",c=e==="eclipse_ruins",d=e==="twilight_mist",u=e==="astral_glass",p=new H,h=Me(p),m=[],v=[],f={value:0},g={value:.9},y={value:0},x=[],w=[],k=n?2700618:o?2248802:l?6955553:13667160,T=e==="archive_nebula",A=xn(e,i),b=Zn(e,i)??rl(e,i)??yl(e,i)??Pl(e,i)??$l(e,i)??jl(e,i),S=Wn(e,i)??b,E=T?An(i):A??S,P=E?E.fog:d?{color:1449010,density:.032,background:856612,sunColor:13950463,sunIntensity:2.05,sunPosition:[-6,9,-10],hemiSky:10926318,hemiGround:2629946,hemiIntensity:1.04,waterTint:new vt(4938882),waterGlow:new vt(725284)}:u?{color:921888,density:.017,background:395282,sunColor:12311295,sunIntensity:2.16,sunPosition:[6,8,-11],hemiSky:11122926,hemiGround:4408162,hemiIntensity:1.04,waterTint:new vt(6452122),waterGlow:new vt(658716)}:{color:k,density:n?.052:o?.034:l?.019:.023,background:k,sunColor:n?11123695:o?12185087:l?16742481:16763015,sunIntensity:n?1.1:o?2.3:3.6,sunPosition:[-6,o?14:6,-10],hemiSky:o?10016506:n?8491454:16770758,hemiGround:n?592660:o?1123380:6766130,hemiIntensity:n?.58:1.04,waterTint:new vt(n?2437191:o?6723999:l?10113365:11768699),waterGlow:new vt(n?263688:o?467755:l?2624265:2430740)},{color:F,density:q}=P,W=Za("stone",c?12297354:o?5269105:d?4805742:u?3752798:4339778,a),_=Za("brass",d?14195287:16760679,a),O=Za("oak",12745280,a),z=Za("tile",13233121,a),R=Za("dock",5785673,a),V=W.clone();V.color.set(3156017),V.roughness=.52;const Y=(C,I=1)=>new ni({color:new vt(C).multiplyScalar(I)}),Z=Y(16757598,3),ee=Y(o?7663359:l?16732440:16757319,3.8),fe=Y(591113),Et=new dr({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:ht}),Ha=new St({color:16772044,emissive:16755526,side:ht,flatShading:!0}),Ua={value:new vt(F)};function xe(C,I="",M="add",B=""){return new ie({uniforms:{t:f,H:g,loss:y,haze:Ua},transparent:M!=="solid",depthWrite:M==="solid",side:ht,blending:M==="add"?Ms:Zs,vertexShader:`uniform float t,H,loss; varying vec2 v; varying vec3 p; varying float dist; ${B}
        void main(){v=uv;p=position; ${I}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${B}
        ${a0}
        void main(){${C}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const us=d||u||E?xe(E?.sky??(d?s0:i0),"ray=p+modelMatrix[3].xyz-cameraPosition;","solid","varying vec3 ray;"):xe(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${o?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":n?`
    c+=vec3(.2,.3,.49)*(smoothstep(.53,.85,f)*.36+.07*f)*(.25+.75*max(0.,-d.z));`:`
    vec3 fire=${l?"vec3(1.,.092,.032)":"vec3(1.,.43,.14)"};
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));
    ${c?`vec3 offset=d-normalize(vec3(.18,.345,-1.));float r=length(offset),rim=max(0.,r-.104);
    float corona=exp(-rim*24.)*(.72+.35*n(offset.xy*26.+t*.04))+exp(-rim*130.)*1.25;
    c+=fire*corona*.92+vec3(1.,.9,.72)*exp(-abs(r-.105)*190.)*.85;
    c=mix(vec3(.008,.004,.009),c,smoothstep(.100,.106,r));`:""}`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");us.side=hr,us.fog=!1,us.depthWrite=!1;const yi=J(p,us,new We(88,48,24));yi.renderOrder=-10;const Os=xe(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),Na=xe("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);"),wa=[];function bi(C,I,M,B){const $=new Vi(16759912,13,9);v.push($),$.position.set(I,M,B),C.add($),wa.push(C.localToWorld($.position.clone())),J(C,Na,new X(6,6),I,M,B+.25)}function Ls(C){const I=C==="dust",M=C==="stars",B=[],$=[],L=I?wa.length*215:M?410:4400;for(let D=0;D<L;D++){const N=a(),oe=a(),ae=a();if(I){const le=wa[D%wa.length],he=Nt*oe,ce=i&&le.x<0&&D%4===1,Te=ce?.59+.31*ae:.25+1.52*ae*ae;B.push(le.x+Te*it(he),le.y-(ce?.19:1.11),le.z+Te*de(he)),$.push(N,oe*31.7%1+(ce?1:0))}else{const le=i?(ae-.5)*63:ae*65-9,he=(oe-.5)*(i?63:36);if(M&&(i&&(ha(le)<2.6||ha(he)<2.6||Math.hypot(he,le)<9)||!i&&ha(he-Ke(le))<2.8))continue;for(let ce=0;ce<(M?9:1);ce++)B.push(he,0,le),$.push(N-ce*.006,oe*31.7%1)}}const U=new qe;U.setAttribute("position",new Oe(B,3)),U.setAttribute("uv",new Oe($,2));const te=xe(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${M?"7.":"16."})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${I?"mix(warm,vec3(1.6,.79,.24),step(1.,v.y)*.68)":M?"mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))":"mix(vec3(.52,.67,1.5),warm,step(.76,v.y))"};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${I?".11":".034"})*smoothstep(.14,.68,dist));`,`float nearby=step(1.,v.y);
       v.x=fract(v.x+t*(.68+.54*v.y)*${I?".034":M?".017":".008"});
       p.y+=v.x*${I?"mix(2.1,1.18,nearby)":M?"19.":"11."};
       float angle=v.y*83.+v.x*${M?"13.":"4."}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${I?"mix(.19,.063,nearby)":M?".44":"1.23"};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${M?"1.-float(gl_VertexID%9)*.103":"1."};
       gl_PointSize=clamp(${I?"18.":M?"66.":"74."}*(.58+v.y)/max(.1,distanceToEye),${M?"2.8":"2."},${I?"9.":"7."});`,"add","varying float tail;"),Q=new Fe(U,te);Q.frustumCulled=!1,p.add(Q)}function xi(C,I,M,B,$,L,U=!1){const te=Array.from({length:I},()=>[(a()-.5)*M,a()*B,(a()-.5)*M]).flat(),Q=new qe().setAttribute("position",new Oe(te,3)),D=xe(`vec2 a=gl_PointCoord-.5;${U?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${L},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${$.toFixed(3)}*(1.+.18*sin(p.z*18.)),${B.toFixed(2)});
      p.x+=${U?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${U?"96.":"19."}/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.5,${U?"18.":"4."});`),N=new Fe(Q,D);return N.frustumCulled=!1,C.add(N),N}function oa(C,I,M,B,$){J(C,W,Ui($*.87,$,B,$<.4?10:16,.094),I,B/2,M);for(const L of De){const U=je(C,W,I,L<0?B:0,M,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],$<.4?12:18);U.scale.setScalar($),L<0&&(U.rotation.x=me),J(C,_,new Xe($*1.14,$*.07,5,24),I,L<0?B-.57*$:.57*$,M).rotation.x=me/2}}function qs(C,I,M,B,$){const L=Array.from({length:I},(D,N)=>[(N+.5)/I,N*.618034%1,N*.414214%1]).flat(),U=new qe().setAttribute("position",new Oe(L,3)),te=xe(`
      vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);
      float light=exp(-r*32.)+.23*exp(-r*5.);
      gl_FragColor=vec4(colour,light*fade*exp(-.044*dist));`,`
      float age=fract(position.x+t*(.038+.026*position.z));
      float a=position.y*6.283185, heat=smoothstep(.18,.9,H);
      float fadeIn=smoothstep(0.,.16,age)*(1.-smoothstep(.72,1.,age));
      ${M}
      float depth=-(modelViewMatrix*vec4(p,1.)).z;
      fade=fadeIn*smoothstep(.17,.61,depth)*(.81+.19*sin(a+t*1.14));
      colour=${B};
      gl_PointSize=clamp(${$}.0*(.73+.54*position.z)/max(.2,depth),3.,22.);`,"add","varying float fade; varying vec3 colour;"),Q=new Fe(U,te);Q.frustumCulled=!1,C.add(Q)}function Oo(C){const I=xe(`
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
      gl_FragColor=vec4(1.35,.65,.22,light*span*(.002+.118*heat)*exp(-.06*dist));`,"ray=position-(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;","add","varying vec3 ray;");I.side=Pe;const M=J(C,I,new ne);M.matrixAutoUpdate=!1,M.matrix.set(2.6,-2.36,0,-.83,0,4,0,2.96,0,-1.12,.96,-.56,0,0,0,1),M.updateWorldMatrix(!0,!1),M.matrix.copy(M.matrixWorld),p.add(M),qs(C,18,`
      float h=.26+1.93*age;
      p=vec3(.35-.59*h+.86*cos(a)+.07*sin(t*.46+a),.96+h,-.28*h+.27*sin(a+t*.22));
      fadeIn*=.06+.94*heat;`,"vec3(2.4,1.31,.43)",32)}function Lo(C){Oo(C);const I=xe(`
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
      p+=transpose(mat3(viewMatrix))[0]*(v.x-.5)*(.11+.19*v.y)*(.52+.48*heat);`,"add","varying float phase;");I.forceSinglePass=!0;const M=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];ge(C,O,2.52,.105,1.24,0,.922,0),ge(C,O,2.28,.15,1,0,.806,0),Ie(C,W,3.35,.24,0,2.5,-1.7,me),Ie(C,_,3.05,.07,0,2.5,-1.7,me),Ie(C,Z,2.97,.016,0,2.5,-1.7,me);for(let D=0;D<=90;D++){const N=D*me/90;J(C,D%10?_:Z,new re(.013,.018,D%5?.15:.37,5),3.29*it(N),2.5+3.29*de(N),-1.45).rotation.z=N-me/2}for(const D of De){oa(C,D*3.35,-1.7,2.53,.28),J(C,Os,new X(1.46,4.2,44,22),D*2.15,2.22,-1.36);for(const ae of De)je(C,O,D*1.02,0,ae*.425,M,14);const N=D*.65;je(C,z,N,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),J(C,fe,new Yt(.108,32),N,1.17,0).rotation.x=-me/2,Ie(C,fe,.115,.008,N,1.205,0,Nt-.23).rotation.x=me/2,Ie(C,z,.064,.016,N+D*.118,1.086,0).scale.y=1.2,$e(C,fe,.013,N+.034,1.201,.11);for(const ae of De){const le=new X(.24,.81,1,32),he=le.attributes.uv;for(let ce=0;ce<he.count;ce++)he.setX(ce,he.getX(ce)+3+D*2+ae);J(C,I,le,N,1.583,0)}const oe=Me(C,D*1.54,0,-.22+D*.18,-D*1.12+.16);ge(oe,O,.66,.095,.62,0,.51,0),ge(oe,O,.69,.14,.08,0,1.38,-.3);for(const ae of De)for(const le of De)je(oe,O,.254*ae,0,.245*le,M,12).scale.set(.64,.56,.64);for(let ae=-3;ae<=3;ae++)je(oe,O,ae*.094,.54,-.26,M,10).scale.set(.39,.92,.39)}je(C,z,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const B=new ea;B.moveTo(-.1,-.12),B.lineTo(-.1,.04),B.bezierCurveTo(-.18,.16,.18,.16,.1,.04),B.lineTo(.1,-.12),J(C,O,new ta(B,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-me/2,yt(C,_,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),$e(C,_,.042,.4,1,.04).scale.set(1,.27,1.65);const $=Me(C,0,.975,-.206),L="float fire=.91+.054*sin(t*7.1)+.035*sin(t*13.7+sin(t*3.8));",U=xe(`${L}
      float ribs=pow(.5+.5*cos(v.x*100.531),6.);
      float glow=exp(-abs(v.y-.51)*5.)*fire;
      gl_FragColor=vec4(vec3(1.,.26,.032)*(.42+glow*1.9+ribs*.55),.31+.22*ribs+.24*glow);`,"","alpha");U.side=Pe,je($,U,0,0,0,[[.076,.016],[.093,.044],[.1,.11],[.091,.204],[.085,.229]],32);for(const D of[.018,.228])Ie($,_,D<.1?.079:.086,.007,0,D,0).rotation.x=me/2;J($,z,new re(.065,.07,.07,24),0,.036,0),J($,fe,new re(.004,.004,.026,6),0,.08,0);const te=xe(`${L}
      vec3 c=mix(vec3(5.,3.2,1.1),vec3(2.4,.36,.025),v.y);
      gl_FragColor=vec4(c*fire*(.58+.65*H),1.);`,`${L}p.y+=.13*v.y*(fire-.91);p.x+=v.y*v.y*(.012*sin(t*4.3)+.006*sin(t*9.));`,"solid");je($,te,0,.084,0,[[.004,0],[.021,.021],[.023,.047],[.014,.078],[.006,.108],[0,.14]],16);const Q=xe(`${L}
      vec2 q=2.*v-1.;float r=dot(q,q);
      float falloff=(exp(-r*4.)+.64*exp(-r*19.))*(1.-smoothstep(.73,1.,r));
      gl_FragColor=vec4(1.5,.41,.057,falloff*fire*(.28+.57*H));`);Q.forceSinglePass=!0,J($,Q,new X(1.54,.79),0,.001,0).rotation.x=-me/2,je(C,_,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),$e(C,Ha,.14,0,2.57,0),bi(C,0,2.41,0)}const Ga=Me(p);function qo(){const C=Me(Ga),I=_.clone(),M=z.clone(),B=new vt(4547714),$=xe(`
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
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");J(C,$,new Yt(1.82,80),0,2.08,0).scale.x=.63;for(const ve of[1.82,1.91,2.02])Ie(C,I,ve,ve===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let ve=0;ve<48;ve++)$e(C,I,.039,1.204*it(ve*Nt/48),2.08+1.91*de(ve*Nt/48),.091);for(const ve of De)yt(C,I,.078,[ve*.98,1,0],[ve*.88,.51,0],[ve*1.15,.095,.23],[ve*1.25,.182,.34],[ve*1.16,.22,.33]),$e(C,I,.117,ve*1.13,.088,.24).scale.z=1.45;je(C,M,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]);const L=_.clone();yt(C,L,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),Dt(C);const U=`
      float heat=smoothstep(.18,.9,H);
      float rim=pow(1.-clamp(abs(facing),0.,1.),2.3);
      float nacre=.5+.5*cos(facing*8.+flank.x*12.+t*.42);
      vec3 opal=mix(vec3(.33,1.,1.4),vec3(.84,.59,1.35),nacre);
      vec3 gleam=mix(opal,vec3(1.65,.78,.21),heat*(.89-.51*nacre));
      float erosion=flank.x+.18*(n(flank.xy*15.+flank.z)-.5)+.92-1.5*loss;`,te=`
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
      facing=dot(axis,eye)/max(.000001,length(axis)*length(eye));`,Q="varying float facing; varying vec3 flank;",D=xe(U+`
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
      gl_FragColor=vec4(c+opal*exp(-erosion*39.),1.);`,te,"solid",Q);D.side=Pe;const N=xe(U+`
      float reach=v.x-2.;
      float vein=pow(.5+.5*cos(62.832*v.y+.62*sin(reach*4.)),6.);
      float hem=exp(-min(1.-reach,min(v.y,1.-v.y))*49.);
      vec3 c=mix(gleam,opal,.37)+gleam*(vein*.42+hem+.48*rim);
      float alpha=.14+.25*(1.-reach)+.21*vein+.39*hem+.12*rim;
      gl_FragColor=vec4(c,min(alpha,1.)*smoothstep(0.,.065,erosion));`,te,"alpha",Q);N.forceSinglePass=!0;const oe=new H,ae=new We(1,20,12),le=ae.attributes.position;for(let ve=0;ve<le.count;ve++){const Be=le.getX(ve),At=.62+.38*de(2*Be+.7);le.setXYZ(ve,Be*.46,le.getY(ve)*.146*At,le.getZ(ve)*.1*At)}ae.computeVertexNormals(),J(oe,D,ae);for(const ve of[-1,0,1]){const Be=new X(1,1,10,8),At=Be.attributes.position,la=Be.attributes.uv;for(let xt=0;xt<At.count;xt++){const wt=la.getX(xt),fs=2*la.getY(xt)-1;la.setX(xt,wt+2),At.setXYZ(xt,-wt*(.24+.17*fs*fs),(.03+.18*wt)*fs+.03*wt,wt*.021*de(fs*13))}Be.computeVertexNormals();const Ei=J(oe,N,Be,ve?.09:-.38,ve?-.025:0,ve*.074);if(Ei.rotation.x=ve*1.18,ve){Ei.scale.setScalar(.54);const xt=$e(oe,D,.017,.32,.022,ve*.064).geometry.attributes.uv;for(let wt=0;wt<xt.count;wt++)xt.setX(wt,4+xt.getX(wt))}}Dt(oe);const[he,ce]=oe.children,Te=new _e(he.geometry,D,28),Se=new Jt,we=new _e(ce.geometry,N,Te.count);we.instanceMatrix=Te.instanceMatrix,Ga.add(Te,we),Te.frustumCulled=we.frustumCulled=!1,Te.instanceMatrix.setUsage(li);const et=xe(`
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
      gl_PointSize=clamp(mix(31.,63.,step(.79,v.y))/max(.1,depth),2.,21.);`),st=[],ut=[];for(let ve=0;ve<320;ve++){const Be=a()*Nt;st.push(1.16*it(Be),2.08+1.84*de(Be),.106),ut.push(a(),a())}const ra=new qe;ra.setAttribute("position",new Oe(st,3)),ra.setAttribute("uv",new Oe(ut,2));const na=new Fe(ra,et);na.frustumCulled=!1,Ga.add(na),L.transparent=M.transparent=!0,m.push(ve=>{if(Te.visible=we.visible=$.visible=L.visible=M.visible=y.value<1,na.visible=y.value>.01,L.opacity=M.opacity=1-y.value,I.color.copy(_.color).lerp(B,.52*y.value),!!Te.visible){for(let Be=0;Be<Te.count;Be++){const At=2.7+Be%6*.66,la=Be*2.4+ve*.71/At;Se.position.set(de(la)*At,1.24+Be*7%13*.38+.28*it(ve*.63+Be),it(la)*At+1),Se.rotation.set(0,la,.13*de(Be+ve*.63),"YXZ"),Se.scale.setScalar(.48+.107*(Be%6)),Se.updateMatrix(),Te.setMatrixAt(Be,Se.matrix)}Te.instanceMatrix.needsUpdate=!0}})}function Wo(C){const I=new St({color:4219751,roughness:.88}),M=Me(C,-.65,0,0,.24);ge(M,O,1.31,.32,1.16,0,.32,0,.11),ge(M,I,1.23,.26,1.13,0,.59,0,.12);const B=ge(M,I,1.35,1.6,.32,0,1.27,-.47,.15);B.rotation.x=-.14;for(let D=-1;D<=1;D++)for(let N=0;N<3;N++)$e(M,I,.255,D*.39,.86+N*.37,-.35-N*.045).scale.set(.99,1,.54),D<1&&N<2&&$e(M,_,.035,D*.39+.195,1.04+N*.37,-.266-N*.045);for(const D of De){const N=D*.651;for(const oe of De)je(M,O,N*.82,0,oe*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);yt(M,I,.166,[N,.63,.4],[N,.98,.46],[N,1.04,-.04],[N,1.75,-.13],[N*.87,1.94,-.48]),yt(M,_,.019,[N,.53,.555],[N,1.07,.6],[N,1.17,.071],[N,1.82,.019],[N*.85,2.06,-.43]),$e(M,I,.145,N,1,.12).scale.z=3.1,Ie(M,_,.11,.015,N,1,.54)}ge(C,O,1.1,.94,.87,.82,.52,0),ge(C,O,1.24,.091,.97,.82,1,0);for(const D of[.24,.53,.82])ge(C,_,1,.258,.04,.82,D,.445),ge(C,O,.96,.223,.045,.82,D,.46),$e(C,_,.05,.82,D,.53);je(C,_,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]);const $=xe(`
      float heat=smoothstep(.18,.9,H);
      float fold=.5+.5*cos(v.x*351.8584);
      float light=exp(-9.*(v.y-.43)*(v.y-.43));
      float seam=exp(-abs(min(v.y,1.-v.y)-.049)*170.);
      vec2 thread=v*vec2(320.,107.);
      float weave=(n(thread)-.5)*(1.-smoothstep(.45,2.,length(fwidth(thread))));
      vec3 flax=mix(vec3(.21,.32,.49),vec3(.93,.34,.087),heat);
      vec3 bulb=mix(vec3(.65,.66,.57),vec3(2.6,1.46,.56),heat);
      vec3 c=(flax+bulb*light)*(.58+.42*fold+.21*weave-.32*seam);
      gl_FragColor=vec4(mix(c,haze,smoothstep(7.,38.,dist)),1.);`,"","solid");J(C,$,Ui(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[D,N]of[[.527,1.835],[.31,2.505]])Ie(C,_,D,.016,.9,N,-.15).rotation.x=me/2;for(let D=0;D<19;D++)$e(C,_,.011,1.22,1.52+D*.019,0);$e(C,Z,.024,1.22,1.5,0),bi(C,.9,1.8,-.15);for(const D of De)Ie(C,_,.079,.006,.67+D*.092,1.086,.329).rotation.x=-1.16,yt(C,_,.005,[.67+D*.17,1.09,.32],[.67+D*.16,1.06,.22],[.67-D*.09,1.059,.21]);yt(C,_,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]);const L=Me(C,.414,1.227,.034,-.14);J(L,_,new re(.147,.147,.089,36)).rotation.x=me/2,J(L,z,new Yt(.128,36),0,0,.046),Ie(L,_,.132,.011,0,0,.048);for(let D=0;D<12;D++){const N=D*me/6;ge(L,fe,.007,D%3?.014:.026,.004,.106*de(N),.106*it(N),.05).rotation.z=-N}for(const D of De){const N=Me(L,0,0,.056);N.rotation.z=D*1.04;const oe=D<0?.094:.062;ge(N,fe,.011,oe,.005,0,oe/2,0),$e(L,_,.069,D*.091,.137,0).scale.y=.61,$e(L,_,.012,D*.103,.18,0),ge(L,_,.024,.077,.037,D*.088,-.146,0).rotation.z=D*.37}$e(L,_,.014,0,0,.06),yt(L,_,.007,[-.052,.15,0],[-.045,.205,0],[0,.22,0],[.045,.205,0],[.052,.15,0]);const U=new St({color:15321497,roughness:.94});for(let D=0;D<2;D++)ge(C,U,.435,.034,.336,1.16+D*.011,1.061+D*.03,.254,.015).rotation.y=.06-D*.09;for(const D of[.118,.135])ge(C,_,.39,.002,.005,1.175,1.094,D).rotation.y=-.03;je(C,Et,1.18,1.094,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]);const te=xe(`
      float heat=smoothstep(.18,.9,H);
      float edge=pow(1.-clamp(abs(facing),0.,1.),2.);
      float reed=pow(.5+.5*cos(v.x*100.531),4.);
      float milk=1.-smoothstep(.31,.38,v.y);
      float meniscus=exp(-abs(v.y-.43)*143.);
      vec3 tint=mix(vec3(.27,.56,.91),vec3(1.,.72,.38),heat);
      vec3 c=tint*(.45+.66*milk+.36*reed+1.4*meniscus)+vec3(.82,.98,1.)*edge*1.6;
      gl_FragColor=vec4(c,.32+.44*milk+.21*edge+.09*reed);`,"facing=dot(normalMatrix*normal,normalize(-(modelViewMatrix*vec4(p,1.)).xyz));","alpha","varying float facing;");te.side=Pe;const Q=Me(C,1.266,1.046,-.216);je(Q,te,0,0,0,[[0,0],[.099,0],[.123,.023],[.133,.086],[.129,.216],[.116,.27],[.077,.317],[.057,.342],[.052,.413],[.067,.45],[.072,.458],[.064,.46],[.052,.443]],64);for(const[D,N]of[[.113,.018],[.055,.377],[.072,.458]])Ie(Q,_,D,.004,0,N,0).rotation.x=me/2;qs(C,16,`
      float orbit=a+t*.18;
      p=vec3(.81+.55*cos(orbit),1.45+.39*age+.055*sin(a+t*.71),.2+.22*sin(orbit));
      fadeIn*=.63+.27*sin(t*1.28);`,"mix(vec3(.56,1.,1.4),vec3(2.,1.23,.54),heat)",45),J(C,Os,new X(4.5,4.2,68,24),0,2.17,-1)}const Ke=C=>de(C*.085)*3.4*ue.smoothstep(C,2,14),wi=i?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:r?0:1.45,maxZ:46,curveFn:Ke};function ki(C,I){return i&&ha(C)<=2.15&&I>=13.5?Math.min(2,(I-13.5)*2/11):r&&I<=12?Math.min(2,(12-I)/6):.12}function Bo(C){const I=i?11:12;for(let L=0;L<16;L++){const U=I*(L+.5)/16,te=i?0:Ke(U),Q=2-L/8,D=4.75+L*.045;ge(C,V,D,Q+.22,I/16,te,(Q-.22)/2,U),ge(C,_,D-.06,.043,.075,te,Q-.013,U+I/32-.036);for(const N of De)$e(C,Z,.068,te+N*(D/2-.36),Q,U).scale.y=.25,L%2===0&&oa(C,te+N*(D/2+.44),U,Q*1.82+.42,.46)}ge(C,V,5,2.2,2,0,.9,-1);for(const L of De)ge(C,W,.83,7,.96,L*1.85,5.49,0,.13),oa(Me(C,0,2),L*1.86,.49,6.99,.23),ge(C,_,.09,6.55,.14,1.43*L,5.22,.42);ge(C,W,4.88,.75,1.18,0,8.85,0,.1),ge(C,_,4.68,.083,1.19,0,8.59,0);const M=xe(`
      float x=abs(v.x-.5), y=v.y*36.;
      float lozenge=abs(1.37*x+abs(fract(y)-.5)-.38);
      float cut=1.-smoothstep(.012,.046+fwidth(lozenge),lozenge);
      float lip=exp(-abs(x-.39)*43.);
      vec3 metal=mix(vec3(.48,.71,.96),vec3(1.,.54,.17),smoothstep(.28,.9,H));
      gl_FragColor=vec4(metal*(.54+.33*sin(v.x*12.)+lip*1.6-.42*cut),1.);`,"","solid");for(const L of De)J(C,M,new X(.076,6.44),L*1.43,5.23,.491);const B=xe(`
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
      gl_FragColor=vec4(c,1.);`,"ray=(p-cameraPosition)*vec3(normal.z,1.,normal.z);","solid","varying vec3 ray;");J(C,B,new X(2.93,6.6),0,5.28,.03);const $=xe(`vec2 q=v-.5;float rays=n(vec2(bearingAngle(q)*22.,t*.32));
      vec3 glow=mix(vec3(.52,.79,1.),vec3(1.,.79,.44),smoothstep(.28,.9,H));
      gl_FragColor=vec4(glow,pow(max(0.,1.-2.*length(q)),2.)*(.064+.115*rays));`);$.forceSinglePass=!0,J(C,$,new X(13,15),0,5,.82),qs(C,28,`
      p=vec3((position.y-.5)*(2.53+1.6*age)+.17*sin(a+t*.57),
        2.26+5.23*position.z+.62*age+.13*sin(t*.39+a),.16+4.3*age);
      fadeIn*=1.24;`,"mix(vec3(2.2,1.96,1.64),vec3(2.6,1.21,.26),heat*age)",78)}function Va(C,I,M,B,$,L,U){x.push({id:C,label:I,cue:M,position:new Ue(B,ki(B,$),$),lookAt:L,accentHex:U})}if(Va("spawn","Arrival","Follow the inlay.",i?0:Ke(42),i?0:42,new Ue(0,r?4:2.6,i?-24:0),16764809),i||r||s==="pilgrimage_kitchen"){const C=i?24:r?-5.6:0,I=r?16:0;Lo(Me(h,C,r?0:.12,I,i?-me/2:r?.92:0)),Va("kitchen","Kitchen","Two cups.",i?21.35:r?Ke(16)-1.5:Ke(3),i?0:r?16:3,new Ue(C,1.22,I),16758626)}if(i||r||s==="pilgrimage_mirror"){const C=r?5.6:0,I=i?-24:r?16:0;Ga.position.set(C,r?0:.12,I),Ga.rotation.y=r?-.76:0,qo();const M=I+(r?4.2:5.1);Va("mirror","Steamed Mirror","A patch of clear glass.",i?0:Ke(M),M,new Ue(C,1.85,I),9629695)}const vs=i?[0,me/2,me,-me/2]:[0];if(i){Wo(Me(h,-24,.12,0,me/2)),Va("bedside","Bedside","The lamp is still on.",-20.2,0,new Ue(-24,1.38,0),16768407),Ls("dust"),J(h,V,new re(8.5,8.65,.42,96),0,-.09,0);for(const M of[.64,.83,3.8,4,7.88,8.33])Ie(h,M===.64?Z:_,M,.027,0,.12,0).rotation.x=me/2;J(h,Na,new X(3,3),0,.141,0).rotation.x=-me/2;const C=xe(`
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
      gl_FragColor=vec4(alloy*(.73+.94*catchLight),ink*min(.86,.012/aa));`);C.side=Pe,J(h,C,new Ia(3.07,3.77,128),0,.123,0).rotation.x=-me/2;const I=xe(`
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
      gl_FragColor=vec4(enamel,pulse*(arc+.58*shaft+1.4*head)+bead*glint);`);I.side=Pe;for(let M=0;M<16;M++){const B=Me(h,0,.124,0,M*me/8),$=M%4?M%2?2.54:3.74:6.9;J(B,_,new as(.29,$,4),0,0,$/2+.88).scale.set(1,1,.038),B.children[0].rotation.x=me/2,M%4===0&&(J(B,I,new X(3.6,5.2),0,.031,5.2).rotation.x=-me/2)}}(r||i)&&(Bo(Me(h,0,0,i?24.5:0,i?me:0)),Va("threshold","Wake Threshold","The last step.",i?0:Ke(11.5),i?15.2:11.5,new Ue(0,3.85,i?24.5:0),16775390));for(const C of vs){const I=Me(h,0,0,0,C),M=i?8:r?12:-2,B=i?C===0?13.5:26:46.5,$=Math.ceil((B-M)/.94),L=(B-M)/$,U=i?4.65:3.96;for(let te=0;te<$;te++){const Q=M+(te+.5)*L,D=i?0:Ke(Q),N=Me(I,D,0,Q),oe=i?0:(Ke(Q+L/2)-Ke(Q-L/2))/L;N.matrix.makeShear(0,0,0,0,oe,0).setPosition(D,0,Q),N.matrixAutoUpdate=!1,ge(N,n?R:W,U,.38,L-.017,0,i?-.076:-.07,0);for(const ae of De){const le=ae*(U/2-.23);ge(N,_,.036,.023,L,le,.12,0),te%4===0&&($e(N,Z,.075,le,.139,0).scale.y=.29),a()<.38&&(ge(N,V,.46+a(),.43,.88,ae*(U/2+.7+a()),-.24,0).rotation.z=a()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,i?4:3).forEach(([C,I,M],B)=>{const $=35-B*10,L=i?new Ue(4.5,1.8,-9).applyAxisAngle(new Ue(0,1,0),B*me/2):new Ue(Ke($)+(B%2?-2:2),1.64,$);w.push({id:"echo-"+B,tag:C,title:I,whisper:M,position:L,radius:i?4.85:2.55});const U=Me(p);U.position.copy(L),$e(U,Et,.18,0,0,0),$e(U,Z,.05,0,0,0);for(const te of De)Ie(U,_,.28+te*.038,.009).rotation.x=te*.69;Dt(U),m.push(te=>{U.rotation.y=te*.66+B,U.position.y=L.y+.09*de(te+B)})});function $o(){const C=xe(`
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
       p+=normal*span*(.16*fold+.62*sin(wind+drop*2.7)+.21*drop*sin(v.x*15.-wind));`,"alpha");C.forceSinglePass=!0;function I(oe,ae,le,he){const ce=new X(1,1,48,12),{position:Te,uv:Se}=ce.attributes;for(let we=0;we<Te.count;we++){const et=Se.getX(we),st=Se.getY(we);Te.setXYZ(we,ae.x+et*(le.x-ae.x),ae.y+et*(le.y-ae.y)-he*(1-st),ae.z+et*(le.z-ae.z))}ce.computeVertexNormals(),J(oe,C,ce)}const M=[];function B(oe,ae){M.push(new pe().makeScale(ae,ae,ae).setPosition(oe))}for(const oe of vs){const ae=Me(h,0,0,0,oe),le=[];for(let he=0;he<(i?4:8);he++){const ce=i?10+he*6.2:-7+he*8,Te=8.6+1.06*it(he*1.6)+.45*de(oe+he),Se=r&&ha(ce-16)<6?10.4:6.74+.44*it(he*1.2);for(const[we,et]of De.entries()){const st=et*Se+(i?0:Ke(ce)),ut=Te+et*.31*de(he);oa(ae,st,ce,ut,.365),je(ae,_,st,ut,ce,[[.54,-.055],[.54,.079],[.37,.1],[.31,.27],[.11,.36],[.053,.88],[0,1.14]],16);for(const na of[.44,1.1,ut-2.27,ut-.51])J(ae,_,new re(.397,.397,.088,20),st,na,ce);Ie(ae,Z,.34,.012,st,ut+.13,ce).rotation.x=me/2;const ra=new Ue(st,ut-.46,ce);if(he&&I(ae,le[we],ra,1.81),we&&he%3===0&&I(ae,le[0],ra,1.08),le[we]=ra,(he+we)%2===0){const na=new Ue(st-et*1.32,1.62+1.85*a(),ce+.38).applyAxisAngle(new Ue(0,1,0),oe);B(na,.79+a()*.41)}}}}let $=-1;for(const oe of x){if(oe.id==="spawn")continue;oe.id==="mirror"&&($=M.length);const ae=oe.position.clone().sub(oe.lookAt).setY(0).normalize(),le=new Ue(ae.z,0,-ae.x);for(const he of De)for(let ce=0;ce<3;ce++){const Te=oe.lookAt.clone().addScaledVector(le,he*(1.91+ce*.49+.22*a())).addScaledVector(ae,1.21-ce*1.25+.41*a());Te.y=(oe.id==="threshold"?3.76:1.55)+ce*1.16+.79*a()+he*.28,B(Te,.68+a()*.58)}}const L=`
      float id=float(gl_InstanceID);
      float phase=id*2.39996;
      vec3 centre=instanceMatrix[3].xyz;
      centre.y+=.16*sin(t*.47+phase);
      centre.xz+=.075*vec2(cos(t*.31+phase),sin(t*.29+phase));
      float size=instanceMatrix[0].x;
      float glimmer=.92+.08*sin(t*1.15+phase);
      glow=glimmer*exp(-.00086*dot(centre-cameraPosition,centre-cameraPosition));
      ${$<0?"":`if(gl_InstanceID>=${$} && gl_InstanceID<${$+6})glow*=1.-loss;`}`,U="varying float glow;",te=xe(`
      float rib=smoothstep(.86,.99,cos(v.x*50.2655));
      float pane=smoothstep(.246,.26,v.y)*(1.-smoothstep(.583,.598,v.y));
      float heart=exp(-abs(v.y-.417)*8.);
      vec3 c=mix(vec3(.43,.64,1.),vec3(1.,.41,.066),H);
      vec3 gilt=c*(.29+.51*abs(sin(v.x*6.283)));
      c=mix(gilt,c*(1.54+heart*3.4)+vec3(.6,.58,.32)*heart,pane*(1.-rib*.84));
      gl_FragColor=vec4(c,glow);`,L+"p=centre+position*size;","alpha",U);te.side=Pe;const Q=xe(`
      float d=length(v-.5)*2.;
      vec3 c=mix(vec3(.39,.59,1.),vec3(1.,.34,.067),H);
      gl_FragColor=vec4(c,glow*(exp(-d*6.)+.17*pow(max(0.,1.-d),3.)));`,L+"p=centre+transpose(mat3(viewMatrix))*position*size;","add",U);Q.side=Pe;const D=[[0,-.55],[.044,-.39],[.178,-.32],[.16,-.28],[.205,-.17],[.225,0],[.205,.17],[.16,.28],[.195,.31],[.091,.39],[.035,.49],[.027,.54],[0,.58]],N=new dt(D.map(([oe,ae])=>new Ye(oe,ae)),24);for(const[oe,ae]of[[N,te],[new X(3.9,3.9),Q]]){const le=new _e(oe,ae,M.length);M.forEach((he,ce)=>le.setMatrixAt(ce,he)),le.frustumCulled=!1,p.add(le)}}function Ho(){const C=xe(`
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
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);C.forceSinglePass=!0;const I=Me(p,0,20,i?-12:-1);for(let M=0;M<3;M++){const B=J(I,C,new Ia(.952,1.04,256));B.scale.setScalar(14+5.25*M),m.push($=>{const L=.12+.19*M+.05*de(.043*$+2.3*M),U=(M-1)*.52+.19*de(.037*$+M);B.rotation.set(-me/2-L,U,(M===1?-.024:.019)*$+M,"YXZ")})}}function Uo(){const C=new H,I=V.clone();I.color.setHex(5266037),I.emissive.setHex(1383212),I.flatShading=!0;function M(Q,D,N,oe,ae,le,he,ce=0){const Te=new re(ae,oe,N-D,6).rotateY(me/6),Se=Te.attributes.position;for(let we=0;we<Se.count;we++){const et=Se.getX(we),st=Se.getZ(we),ut=Se.getY(we)>0?he:le;Se.setY(we,Se.getY(we)+ut*(et+.31*st))}Te.computeVertexNormals(),J(C,Q,Te,ce,(N+D)/2,0)}M(I,0,1.94,.39,1.02,-.84,.48),M(_,1.94,2.1,1.04,1.04,.48,.48),M(Z,2.1,2.129,1.01,1.01,.48,.48),M(_,2.28,2.37,1.01,1.01,.48,.48,.054),M(I,2.37,7.85,.99,.65,.48,-1.53,.054),M(_,7.85,7.94,.67,.67,-1.53,-1.53,.054),ge(C,_,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054,Ie(C,Z,.164,.012,.054,4.33,.779).rotation.x=-.054;const B=[],$=[],L=new Jt;for(const Q of vs)for(const D of De)for(let N=0;N<(i?4:9);N++){const oe=i?11.8+N*6.6:-10+N*7.75,ae=r&&ha(oe-16)<6?11.2:8.1,le=D*(ae+a()*3.8)+(i?0:Ke(oe)),he=new Ue(le,0,oe).applyAxisAngle(new Ue(0,1,0),Q),ce=.73+.67*a(),Te=.56+a()*.81;for(let Se=0;Se<3;Se++){const we=Se===0?1:Se===1?.44:.21,et=Se===0?0:1.55+Se*.69;L.position.copy(he),L.position.x+=D*it(Q)*et,L.position.z-=D*de(Q)*et,L.position.y=1.19+a()*1.46+Se*1.14,L.rotation.set((a()-.5)*.24,Q+(D<0?1:-1)*(.76+a()),(a()-.5)*.34,"YXZ"),L.scale.set(ce*we,Te*we,ce*we),L.updateMatrix(),B.push(L.matrix.clone())}for(let Se=0;Se<4;Se++){const we=.082+a()*.26;L.position.copy(he),L.position.x-=D*it(Q)*(2.1+a()*2.2),L.position.z+=D*de(Q)*(2.1+a()*2.2),L.position.y=.66+a()*6.4,L.position.z+=(a()-.5)*5.5,L.rotation.set(a()-.5,a()*Nt,a()-.5),L.scale.set(we,we*(1.22+a()*1.68),we*.74),L.updateMatrix(),$.push(L.matrix.clone())}}Po({root:p,ticks:m},C,B.length,(Q,D,N)=>{Q.matrixAutoUpdate=!1,Q.matrix.copy(B[D]).elements[13]+=.23*de(.34*N+D*2.39996)});const U=xe(`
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
       p.y+=.26*sin(t*.4+phase);`,"alpha");U.forceSinglePass=!0;const te=new _e(_o(),U,$.length);$.forEach((Q,D)=>te.setMatrixAt(D,Q)),te.frustumCulled=!1,p.add(te),Ho()}const Si=xe(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),Mi=xe(`float flicker=.71+.29*n(vec2(t*6.,floor(p.z)));
    gl_FragColor=vec4(1.,.51,.13,pow(sin(v.y*1.57),2.)*flicker*.18*exp(-dist*.056));`),Ws=[],Bs={...t0,root:p,world:h,walkBounds:wi,stairs:r,rand:a,ticks:m,shader:xe,stone:W,brass:_,oak:O,tile:z,gold:Z,basalt:V},No=T?Rn(Bs):A?_n(A.garden,Bs,A.prism):S?.build(Bs);if(d)$o();else if(u)Uo();else if(!E)for(const C of vs)for(let I=0;I<(i?3:10);I++)for(const M of De){const B=i?11+I*7:I*6-7,$=M*(n?3.9:o?8:9.6)+(!i&&n?Ke(B):0),L=Me(h,0,0,0,C);if(c){const U=10+3*de(I*1.7+M);oa(L,$,B,U,.85),ge(L,W,2.52,1,4.7,$,U,B,.16).rotation.x=.12*M,ge(L,_,2.58,.1,4.3,$,U-.51,B);const te=new Ue($,0,B+2.6).applyAxisAngle(new Ue(0,1,0),C);Ws.push([te.x,te.z])}if(c||l){const U=Me(L,$*(l?1:1.55),0,B+1.6);U.rotation.z=M*(l?.52:.16)*de(I*7+M);const te=5+a()*12;J(U,V,new re(.96,1.34,3,5),0,.41,0),J(U,W,new re(.38,1,te,5),0,te/2+2.57,0),J(U,ee,new re(1,1,.085,5),0,2.54,0),yt(U,ee,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,te+2.57,.38])}else if(o){oa(L,$,B,8,.97);for(const U of De)oa(L,$+.72*U,B+.58,7.7,.32);for(const[U,te,Q]of[[W,.51,0],[_,.112,.44],[ee,.043,.6]]){const D=B+Q;yt(L,U,te,[$,7.1,D],[$*.86,11.8,D],[$*.51,15.1,D],[0,17.92,D])}J(L,ee,new re(.044,.045,7.3,6),$-M*.98,3.8,B),J(L,Si,new X(6,23),M*4,8,B+1).rotation.z=M*.48}else{const U=Me(L,$,0,B);if(U.rotation.z=M*(.045+a()*.125),J(U,R,new re(.19,.28,2.35,8),0,.58,0),Ie(U,_,.217,.04,0,1.45,0).rotation.x=me/2,(I+(M>0?1:0))%2===0){je(U,V,0,1.5,0,[[.184,0],[.1,.37],[.052,2.46],[.25,2.54],[.25,2.6]],10),J(U,Et,new re(.24,.17,.55,6),0,4.36,0),J(U,Z,new re(.145,.104,.52,6),0,4.36,0),J(U,V,new as(.38,.31,6),0,4.78,0);for(const D of De)ge(U,V,.033,.59,.05,D*.18,4.35,.105);J(U,Mi,new as(2.28,4.3,28,1,!0),0,2.14,0),J(U,Na,new X(5,5),0,4.35,.25),J(L,Na,new X(6,6),$,.04,B).rotation.x=-me/2}const te=Me(p,0,0,0,C),Q=Me(te,M*(9+a()*5),2+a()*5,B,a()-.5);for(const D of[-1,0,1])ge(Q,R,.1,3,.14,D,0,0),ge(Q,R,2.1,.1,.14,0,1.45*D,0);Dt(Q),m.push(D=>{Q.rotation.z=.14*de(I+D*.24),Q.position.y=3+2*de(D*.26+B+M)}),J(L,V,new re(1.63,2.62,13+a()*31,6),M*(17+a()*11),6,B).rotation.z=a()*.28}}if(c){const C=xi(p,6500,1,12,-2.61,"vec3(1.,.58,.16)"),I=C.geometry.attributes.position;for(let M=0;M<I.count;M++){const[B,$]=Ws[M%Ws.length];I.setXYZ(M,B+I.getX(M)*1.62,I.getY(M),$+I.getZ(M))}}if(o||l){const C=Me(p,0,o?5.8:10,i?-40:-18);if(o){for(let I=0;I<16;I++){const M=Me(C);M.rotation.z=I*Nt/16,Ie(M,_,3.87,.11,0,4.49,0).scale.x=.39,Ie(M,ee,3.66,.034,0,4.49,0).scale.x=.39,J(M,Et,new Yt(3.66,32),0,4.49,0).scale.x=.39}for(const I of[1.73,7.7,8.52])Ie(C,ee,I,.061);Dt(C),m.push(I=>{C.rotation.z=I*.021})}else{J(C,fe,new We(8.74,56,36)),fe.fog=!1,Ie(C,ee,8.89,.083);for(let I=0;I<4;I++){const M=Me(C),B=11+I*2.15;for(let $=0;$<8;$++){const L=$*me/4;for(const[U,te,Q]of[[V,.38,0],[_,.103,.42],[ee,.034,.59]])Ie(M,U,B-Q,te,0,0,0,.68).rotation.z=L;for(let U=0;U<8;U++){const te=L+.086*U;J(M,_,new re(.053,.054,U?.64:1.54,5),(B+.54)*it(te),(B+.54)*de(te),0).rotation.z=te-me/2}}Dt(M),m.push($=>M.rotation.set(.34+I*.29,.49*de(I*2.8+$*.05),$*(I%2?.054:-.043)+I))}}}d||u||A?.prism?Ls(d?"dew":"stars"):E||(xi(p,n?11500:3100,i?59:71,n?11:16,n?-8:l?.88:.14,n?"vec3(.43,.64,.89)":l?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",n).position.z=i?0:18),!i&&wa.length&&Ls("dust");const Ci=[];h.traverse(C=>{(C instanceof Fe||C instanceof pr)&&Ci.push(C)});for(const C of Ci)p.attach(C);Dt(h);let $s=!1,Ti=0;function Pi(C){const I=g.value=ue.clamp(C,0,1);No?.(I);const M=d||u?Math.max(0,.9-I):1-I;b?Ua.value.copy(b.haze):Ua.value.setHex(F).lerp(new vt(2374489),.78*M),P.color=Ua.value.getHex(),P.density=q*(1.45-.5*I),p.parent instanceof ts&&p.parent.fog instanceof eo&&(p.parent.fog.color.copy(Ua.value),p.parent.fog.density=P.density),Ha.emissive.setHex(8436970).lerp(new vt(16751926),I),Ha.emissiveIntensity=.33+1.5*I;for(const B of v)B.color.copy(Ha.emissive),B.intensity=4+I*13}function _i(C,I,M){const B=Math.max(0,C-Ti);Ti=C,y.value=M?Number($s):ue.clamp(y.value+($s?1:-1)*B*.76,0,1),yi.position.copy(I),M||(f.value+=B);for(const $ of m)$(f.value)}function Go(){const C=new Set([W,V,_,O,R,z,ee,Z,fe,Et,Ha,Os,Na,Si,Mi]);p.traverse(M=>{(M instanceof K||M instanceof Fe)&&(M.geometry.dispose(),C.add(M.material)),M instanceof _e&&M.dispose()});const I=new Set;for(const M of C)M instanceof St&&(M.map&&I.add(M.map),M.bumpMap&&I.add(M.bumpMap),M.roughnessMap&&I.add(M.roughnessMap)),M.dispose();I.forEach(M=>M.dispose()),v.forEach(M=>M.dispose()),p.clear(),m.length=0,v.length=0,wa.length=0}return Pi(.9),_i(0,new Ue,!1),{root:p,landmarks:x,echoes:w,walkBounds:wi,fogConfig:P,getFloorElevation:ki,setMirrorPruned(C){$s=C},setWarmth:Pi,update:_i,dispose:Go}}function Ao(s=28141){let e=s>>>0;return()=>(e=1664525*e+1013904223>>>0)/4294967296}function Io(s,e){return(t,a,i,r="")=>{const o="uniform float uTime, uWarmth; varying vec2 vUv; "+t;return new ie({uniforms:{uTime:s,uWarmth:e},transparent:!0,depthWrite:!1,side:ht,forceSinglePass:!0,blending:Ms,vertexShader:`${o} ${r} void main(){ vUv = uv; ${a} }`,fragmentShader:`${o} void main(){ ${i} }`})}}function zo(s){return(e,t,a)=>{const i=new _e(e,t,a);return i.frustumCulled=!1,s.add(i),i}}function r0(s){const e=s.glow??Io(s.uTime,s.uWarmth),t=s.instances??zo(s.g),a=11,i=[];for(let x=0;x<=32;x++){const w=x/32*Math.PI,k=Math.cos(w)*1.68,T=Math.max(4e-4,.58*Math.sin(w)*Math.pow(.5*(1+Math.cos(w)),.56));i.push(new Ye(x===0||x===32?0:T,k))}const r=new dt(i,44);r.rotateX(Math.PI/2),r.computeVertexNormals();const o=e("varying vec3 vWorldPos, vWorldNorm; varying float vLocalZ, vId;",`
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
  `);o.transparent=!1,o.depthWrite=!0,o.side=Pe,o.blending=to;const n=new X(1,1,40,1),l=new X(1,1,40,1);l.rotateX(Math.PI/2);const c=jt([n,l]);if(n.dispose(),l.dispose(),!c)throw new Error("Failed to merge wake geometry");const d=e("varying float vId;",`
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
  `),u=t(r,o,a),p=t(c,d,a),h=Ao(41802),m=Array.from({length:a},(x,w)=>{const k=w<5?0:w<8?1:2,T=k===0?w-2:(k===1?w-5:w-8)-1;return{rx:k===0?18.5+Math.abs(T)*3.4:23.5+k*3.2+h()*3,rz:k===0?22+Math.abs(T)*2.6:19+Math.abs(T)*4.5,cx:k===0?0:k===1?-4.5:4.5,cz:-8.5-k*2.5,y0:k===0?7.8+Math.abs(T)*1.35:11.4+k*1.6+T*1.1,ampY:1.1+h()*.85,phase:k===0?-1.45-Math.abs(T)*.16+T*.06:-2.1+k*2.1+T*.42,speed:(k===2?-1:1)*(.14+(k===0?.03:.025*(w%3))),scale:k===0?1.12-Math.abs(T)*.08:.78+h()*.28}}),v=new Jt,f=new se,g=(x,w,k)=>{const T=x.phase+w*x.speed;return k.set(x.cx+Math.cos(T)*x.rx,x.y0+Math.sin(T*2+x.phase)*x.ampY,x.cz+Math.sin(T)*x.rz)},y=x=>{for(let w=0;w<a;w++){const k=m[w];g(k,x,v.position),g(k,x+.06,f),v.lookAt(f),v.rotateZ(Math.sin(k.phase+x*k.speed)*(k.speed>0?-.26:.26)),v.scale.setScalar(k.scale),v.updateMatrix(),u.setMatrixAt(w,v.matrix),p.setMatrixAt(w,v.matrix)}u.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0};return y(s.uTime.value),y}function n0(s){const e=s.glow??Io(s.uTime,s.uWarmth),t=s.instances??zo(s.g),a=Ao(91419),i=14,r=new X(1,1,72,10),o=new Float32Array(i*4),n=new Float32Array(i*4);for(let g=0;g<i;g++){const y=10.5+g%3*6.8+a()*5.2,x=g/i*Math.PI*2+a()*.45;o.set([y,1.05+a()*.95,1.45+a()*1.65,x],g*4),n.set([(a()-.5)*6,2.2+g/i*12.2+a()*1.2,-7+(a()-.5)*8,.16+a()*.14],g*4)}r.setAttribute("aSpec",new Ks(o,4)),r.setAttribute("aAnchor",new Ks(n,4));const l=e("varying float vPhase, vCrest, vDist;",`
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
  `,"attribute vec4 aSpec; attribute vec4 aAnchor;"),c=t(r,l,i),d=new pe;for(let g=0;g<i;g++)c.setMatrixAt(g,d);c.instanceMatrix.needsUpdate=!0;const u=900,p=[],h=[];for(let g=0;g<u;g++)p.push(a()*Math.PI*2,.65+a()*14.8,3.8+Math.sqrt(a())*29),h.push(.14+a()*.24,a()*Math.PI*2,a());const m=new qe;m.setAttribute("position",new Oe(p,3)),m.setAttribute("aSeed",new Oe(h,3));const v=e("varying float vTwinkle, vHue, vFade;",`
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
  `,"attribute vec3 aSeed;"),f=new Fe(m,v);return f.frustumCulled=!1,s.g.add(f),g=>{s.g.rotation.y=Math.sin(g*.065)*.12}}function l0(s,e){let t=null;return s==="droplet_fleet"?t=r0(e):s==="spice_sand_ribbons"&&(t=n0(e)),t&&e.setUpdater?.(t),t}function zt(s=14191){let e=s>>>0;return()=>(e=1664525*e+1013904223>>>0)/4294967296}function c0(){const s=new H;let e="none";const t=new H,a={value:0},i={value:.9};let r=null;function o(){const b=new Set;t.traverse(S=>{(S instanceof K||S instanceof Fe)&&(b.add(S.geometry),Array.isArray(S.material)?S.material.forEach(E=>b.add(E)):b.add(S.material)),S instanceof _e&&S.dispose()}),b.forEach(S=>S.dispose()),s.remove(t),t.clear(),t.rotation.set(0,0,0),t.scale.setScalar(1),t.position.set(0,0,0),r=null}function n(b,S,E,P=""){const F="uniform float uTime, uWarmth; varying vec2 vUv; "+b;return new ie({uniforms:{uTime:a,uWarmth:i},transparent:!0,depthWrite:!1,side:ht,forceSinglePass:!0,blending:Ms,vertexShader:`${F} ${P} void main(){ vUv = uv; ${S} }`,fragmentShader:`${F} void main(){ ${E} }`})}function l(b,S,E){const P=new _e(b,S,E);return P.frustumCulled=!1,t.add(P),P}function c(b,S){const E=new Jt;r=P=>{for(let F=0;F<b.count;F++)S(E,F,P),E.updateMatrix(),b.setMatrixAt(F,E.matrix);b.instanceMatrix.needsUpdate=!0}}function d(b){const S=zt(b?9041:17389),E=b?1800:820,P=[],F=[];for(let z=0;z<E;z++){const R=S()*Math.PI*2,V=2+Math.sqrt(S())*(b?26:22);P.push(Math.cos(R)*V,b?S()*18:.45+S()*7.2,Math.sin(R)*V),b?F.push(.65+S()*1.15,S()):F.push(S()*Math.PI*2,.45+S()*1.35,S())}const q=new qe;q.setAttribute("position",new Oe(P,3)),q.setAttribute("aSeed",new Oe(F,b?2:3));const W=b?n("varying float vAlpha; varying float vHue;",`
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
    `,"attribute vec2 aSeed;"):n("varying float vPulse; varying float vHue;",`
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
    `,"attribute vec3 aSeed;"),_=new Fe(q,W);_.frustumCulled=!1,t.add(_);const O=b?.35:.25;r=(z,R)=>t.position.set(R.x*O,0,R.z*O)}function u(){const b=zt(31419),S=48,E=new G(11823404),P=new pt(.62,0).scale(.62,2.25,.62),F=new St({color:1446946,roughness:.18,metalness:.92,emissive:new G(12876598),emissiveIntensity:1.15}),q=Array.from({length:S},()=>({radius:6.2+b()*19,angle0:b()*Math.PI*2,speed:(.045+b()*.095)*(b()<.5?1:-1),yBase:1.8+b()*9.5,yAmp:.35+b()*.95,spinX:(b()-.5)*.55,spinY:(b()-.5)*.72,scale:.55+b()*1.35,phase:b()*Math.PI*2}));c(l(P,F,S),(W,_,O)=>{_===0&&(F.emissive.setHex(3833016).lerp(E,i.value),F.emissiveIntensity=.42+.35*i.value);const z=q[_],R=z.angle0+O*z.speed;W.position.set(Math.cos(R)*z.radius,z.yBase+Math.sin(O*.55+z.phase)*z.yAmp,Math.sin(R)*z.radius),W.rotation.set(z.phase+O*z.spinX,R+O*z.spinY,Math.sin(O*.3+z.phase)*.25),W.scale.setScalar(z.scale)})}function p(){const b=n("varying float vWave;",`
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
    `),S=[[0,12.8,-26,.08],[-16,14.2,-16,.72],[16,13.6,-14,-.68]];for(const[E,P,F,q]of S){const W=new X(58,11,72,12),_=new K(W,b);_.position.set(E,P,F),_.rotation.y=q,_.frustumCulled=!1,t.add(_)}r=E=>{t.rotation.y=Math.sin(E*.045)*.14}}function h(){const b=n("",`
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
    `),S=[],E=[[19.5,.12,.42,.25,11.5],[24,.14,-.58,.48,12.5],[14.8,.09,.82,-.35,10.2]];for(const[P,F,q,W,_]of E){const O=new K(new Xe(P,F,10,160),b);O.position.set(0,_,-10),O.rotation.set(q,0,W),O.frustumCulled=!1,t.add(O),S.push(O)}r=P=>{S[0].rotation.y=P*.14,S[1].rotation.y=-P*.11,S[1].rotation.x=-.58+Math.sin(P*.22)*.12,S[2].rotation.y=P*.19,S[2].rotation.z=-.35+Math.cos(P*.18)*.16}}function m(){const b=zt(44119),S=88,E=new G(16760424),P=new re(.18,.13,.46,8,1,!1),F=new ni({color:16762486,transparent:!0,opacity:.86,blending:Ms,depthWrite:!1}),q=Array.from({length:S},()=>({x:(b()-.5)*44,y0:b()*16,z:(b()-.5)*44-6,speed:.35+b()*.65,swayAmp:.4+b()*.9,phase:b()*Math.PI*2,scale:.65+b()*1.15}));c(l(P,F,S),(W,_,O)=>{_===0&&F.color.setHex(8967423).lerp(E,i.value);const z=q[_],R=.6+(z.y0+O*z.speed)%16.5;W.position.set(z.x+Math.sin(O*.52+z.phase)*z.swayAmp,R,z.z+Math.cos(O*.41+z.phase)*z.swayAmp),W.rotation.set(Math.sin(O*.7+z.phase)*.08,O*.25+z.phase,Math.cos(O*.6+z.phase)*.08),W.scale.setScalar(z.scale*(.9+.12*Math.sin(O*2.1+z.phase)))})}function v(){const b=zt(14179),S=36,E=new X(1.75,1.18),P=new Float32Array(S);for(let W=0;W<S;W++)P[W]=b();E.setAttribute("aSeed",new Ks(P,1));const F=n("varying float vSeed;",`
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
    `,"attribute float aSeed;"),q=Array.from({length:S},(W,_)=>({a0:_/S*Math.PI*2+b()*.35,radius:9.5+b()*14.5,y0:b()*11.5,speedA:(b()<.5?1:-1)*(.045+b()*.055),speedY:.16+b()*.24,phase:b()*Math.PI*2,scale:.72+b()*.78}));c(l(E,F,S),(W,_,O)=>{const z=q[_],R=z.a0+O*z.speedA,V=1.6+(z.y0+O*z.speedY)%12.2;W.position.set(Math.cos(R)*z.radius,V,Math.sin(R)*z.radius-6),W.rotation.set(Math.sin(O*.38+z.phase)*.12,-R+Math.PI*.5+Math.sin(O*.25+z.phase)*.28,Math.cos(O*.31+z.phase)*.09),W.scale.setScalar(z.scale)})}function f(){const b=`
      float seed = instanceMatrix[3].z;
      float beat = seed + uTime * (1.34 + 0.19 * sin(seed));
      float squeeze = 0.5 + 0.5 * sin(beat);
      vec3 drift = vec3(0.52*sin(seed + uTime*0.21), 0.42*cos(seed + uTime*0.35) + 0.12*squeeze,
                        0.53*cos(seed + uTime*0.17));
    `,S=`
      float warm = smoothstep(0.28, 0.9, uWarmth);
      vec3 pearl = mix(vec3(0.24,1.42,1.82), vec3(1.72,0.87,0.35), warm);
      vec3 silk = mix(vec3(0.12,0.45,1.22), vec3(1.1,0.26,0.83), warm);
    `,E=n("varying float facing, pulse;",b+`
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
    `),P=n("varying float wave;",b+`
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
    `),F=[[.81,0],[.93,.06],[1,.2],[.98,.34],[.9,.51],[.76,.66],[.54,.77],[.28,.84],[0,.86]],q=[[-13.9,10.5,29,1.65],[11.3,6.5,27.7,1.03],[-10,8.4,22,1.68],[12.9,11,21.4,1.59],[-14,7.3,11.7,.95],[9.4,10.8,11.9,1.67],[-14.4,4.2,4.7,.83],[14,4.8,5.9,1.1],[-9.5,9.6,-.8,1.26],[10.2,4.9,-.7,1.08],[-11.3,10.5,-9.1,1.6],[9.3,7.3,-11.6,1.59],[-12.2,6.1,-18.3,1.35],[15.3,10.9,-17.8,1.3],[-9.5,9.4,-24.6,1.88],[14,6,-27.9,1.23],[-9,5.1,-34.8,1.12],[10.3,6.8,-33,1.72]],W=l(new dt(F.map(([z,R])=>new Ye(z,R)),72),E,q.length),_=l(new X(1,1,1,32),P,q.length*12),O=new pe;q.forEach(([z,R,V,Y],Z)=>{O.makeScale(Y,Y,Y).setPosition(z,R,V),W.setMatrixAt(Z,O);for(let ee=0;ee<12;ee++)_.setMatrixAt(Z*12+ee,O)})}function g(){t.position.set(0,14.5,-28),t.rotation.x=.29;const b=n("",`
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
    `,`
      float r = length(vUv-0.5)*2.0;
      gl_FragColor = vec4(0.002,0.001,0.008,1.0-smoothstep(0.36,1.0,r));
    `);b.blending=Zs;const S=new K(new Yt(12.4,128),b);S.renderOrder=-1,t.add(S);const E=n("varying float layer;",`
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
    `);l(new X(1,1,144,24),E,2);const P=n("varying float hue;",`
      float r = max(position.x, 0.001), a = position.y + uTime*2.6/r;
      hue = position.z;
      vec4 view = modelViewMatrix * vec4(r*cos(a),r*sin(a),0.5+1.1*sin(3.0*a+hue*12.0),1.0);
      gl_Position = projectionMatrix * view;
      gl_PointSize = clamp((95.0+144.0*hue)/max(1.0,-view.z),2.0,9.0);
    `,`
      vec2 q = gl_PointCoord-0.5;
      vec3 prism = 1.0+0.66*cos(hue*6.28+vec3(0.0,2.1,4.2));
      gl_FragColor = vec4(prism*1.6,exp(-dot(q,q)*32.0));
    `),F=zt(1537),q=new qe;q.setFromPoints(Array.from({length:420},()=>new se(4.8+6*F()**2,F()*6.283,F()))),t.add(new Fe(q,P)),r=W=>t.scale.setScalar(1+.024*Math.sin(W*.55))}function y(){const b=[];function S(_){const O=_.getAttribute("uv");for(let z=0;z<O.count;z++)O.setY(z,O.getY(z)+2);b.push(_.toNonIndexed())}S(new Xe(.23,.024,6,32)),S(new Xe(.76,.028,6,48).rotateX(Math.PI/2).translate(0,-.83,0)),S(new Xe(.6,.014,6,48).rotateX(Math.PI/2).translate(0,-.7,0));const E=[[0,0],[.132,.14],[.132,.9],[.079,.977],[0,1]];for(let _=0;_<6;_++){const O=_*Math.PI/3,z=.76*Math.sin(O),R=.76*Math.cos(O),V=.24+_*.085,Y=1.16+_*.21;_%2===0&&S(new re(.011,.011,.97,5).rotateX(-.9).rotateY(O).translate(z/2,-.53,R/2)),S(new re(.012,.012,V,5).translate(z,-.83-V/2,R));const Z=new dt(E.map(([ee,fe])=>new Ye(ee,fe*Y)),6).translate(z,-.83-V-Y,R).toNonIndexed();Z.computeVertexNormals(),b.push(Z)}const P=n("varying float incidence, phase;",`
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
    `),F=jt(b),q=zt(1914);b.forEach(_=>_.dispose());const W=Array.from({length:36},(_,O)=>({a:(O+.5*q())*Math.PI/18,radius:10+6*(O%3)+6*q(),y:9.7+4.7*q(),scale:.78+.42*q()}));c(l(F,P,W.length),(_,O,z)=>{const{a:R,radius:V,y:Y,scale:Z}=W[O],ee=z*.58-R*3;_.position.set(V*Math.cos(R),Y+.18*Math.sin(ee),V*Math.sin(R)),_.rotation.set(.09*Math.sin(ee),R+.28*Math.cos(ee*.65),.12*Math.cos(ee)),_.scale.setScalar(Z)})}function x(){const b=[[72,48],[20,64],[16,48],[48,12]].map(([q,W],_)=>new X(1,1,q,W).translate(0,0,_)),S=jt(b);b.forEach(q=>q.dispose());const E=n("varying vec3 vView; varying float part, beat;",`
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
    `),P=[[39,44,20.5,1.12],[34,40,26,.86],[45,39,27.5,1.03],[39,35,21,.92],[40,44,24,1.08]],F=new se;c(l(S,E,P.length),(q,W,_)=>{const[O,z,R,V]=P[W],Y=-1.73+W*2*Math.PI/P.length+_*.034,Z=2*Y+W;q.position.set(O*Math.cos(Y),R+1.4*Math.sin(Z),z*Math.sin(Y)),F.set(-O*Math.sin(Y),2.8*Math.cos(Z),z*Math.cos(Y)).add(q.position),q.lookAt(F),q.scale.setScalar(V)})}function w(){const b=[[.04,.26],[.38,.58],[.73,.74],[1,.76],[.96,.53],[1.01,.39],[.92,.28],[.94,.16],[.79,.09],[.55,.02],[.78,-.09],[.82,-.24],[.73,-.32],[.69,-.46],[.64,-.98],[.43,-.49],[.29,-.52],[.16,-.4],[.04,-.27]],S=[],E=[],P=[];function F(z,R,V,Y,Z){const ee=S.length/3;S.push(z,R,0),E.push(V,Y),Z&&P.push(ee-Z-1,ee-Z,ee,ee,ee-1,ee-Z-1)}for(const z of[-1,1]){const R=[0,.35,.72,1,1.36];b.forEach(([V,Y],Z)=>R.forEach((ee,fe)=>F(z*V*ee,Y*ee,Z,ee,Z&&fe?R.length:0))),[[0,-.45],[.036,-.09],[.058,.12],[.032,.24],[0,.28]].forEach(([V,Y],Z)=>{F(0,Y,-1,0,0),F(z*V,Y,-1,1,Z?2:0)}),[[0,.2],[.06,.39],[.18,.51]].forEach(([V,Y],Z)=>{F(z*V,Y,-1,0,0),F(z*(V+.013),Y,-1,1,Z?2:0)})}const q=new qe;q.setIndex(P),q.setAttribute("position",new Oe(S,3)),q.setAttribute("uv",new Oe(E,2));const W=n("varying vec3 vView; varying float phase, fade;",`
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
    `),_=zt(3172),O=Array.from({length:72},(z,R)=>({a:R*2.39996,radius:5.65+21.2*_(),speed:(_()<.5?-1:1)*(.55+.84*_()),y:2.3+8*_()**1.6,phase:_()*6.283,size:.34+.43*_()}));c(l(q,W,O.length),(z,R,V)=>{const Y=O[R],Z=Y.phase+V*.67,ee=Y.a+(V*Y.speed+.48*Math.sin(Z))/Y.radius,fe=Y.radius+1.15*Math.cos(Z);z.position.set(Math.sin(ee)*fe,Y.y+.53*Math.sin(1.6*Z)+.17*Math.sin(3.8*Z),Math.cos(ee)*fe),z.rotation.set(-.49+.36*Math.cos(Z),ee+.53*Math.sin(Z),-Y.speed*.78,"YXZ"),z.scale.setScalar(Y.size)})}function k(){const b=`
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
    `,E=n("varying float flow; varying vec3 vView;",`
      float h = uv.y, x = uv.x*2.0-1.0;
    `+b+`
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
    `),P=12,F=P+1,q=n("varying vec3 vNormal, vView; varying float flash;",`
      float id = float(gl_InstanceID % ${F});
      bool crown = id == 0.0;
      float h = crown ? 1.0 : fract(id/${P}.0+uTime*0.074+instanceMatrix[3].x);
    `+b+`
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
    `);q.side=Pe;const W=[[9,6.8],[8.2,15],[10.7,22.6],[15.2,9.3],[17.6,18.1],[23.6,6.7]],_=l(new X(1,1,6,96),E,W.length*4),O=l(new We(1,20,12),q,_.count*F),z=new pe,R=zt(6541);for(let V=0;V<_.count;V++){const Y=Math.floor(V/W.length),[Z,ee]=W[V%W.length],fe=ee>22?13.29:6.5+6.7*R();z.makeScale(1,fe,1).setPosition(Y%2?-Z:Z,.05,Y<2?ee:-ee),_.setMatrixAt(V,z);for(let Et=0;Et<F;Et++)O.setMatrixAt(V*F+Et,z)}}function T(){const b=[0,.26,.51,.74,.91,.96,1],S=new X(1,1,32,b.length-1),E=S.getAttribute("uv"),P=S.getAttribute("position");for(let _=0;_<P.count;_++){const O=E.getX(_)*2*Math.PI,z=b[Math.round(E.getY(_)*(b.length-1))],R=Math.cos(O),V=z*Math.sin(O)*(.56+.22*R),Y=z*(.78*R-.13*Math.max(0,R)**24+.035*Math.sin(3*O)),Z=.53*V*V+.21*Y*Y+.18*V*Y+.05*z*z*Math.cos(5*O);P.setXYZ(_,V,Y,Z-.95*Math.max(0,z-.96)),E.setY(_,z)}const F=n("varying vec3 vView; varying vec2 petal; varying float phase, fade;",`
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
    `);F.blending=Zs;const q=zt(15491),W=Array.from({length:96},(_,O)=>({x:(O%2?-1:1)*(10.6+11*q()),z:(O%4<2?-1:1)*(10.6+21*q()),height:17.1*q(),lift:.24+.29*q(),phase:6.283*q(),radius:1.2+1.55*q(),spin:(q()<.5?-1:1)*(.16+.17*q()),size:.56+.92*q()}));c(l(S,F,W.length),(_,O,z)=>{const R=W[O],V=R.phase+R.spin*z,Y=.9+(R.height+z*R.lift)%17.1;_.position.set(R.x+R.radius*Math.cos(V),Y,R.z+R.radius*Math.sin(V)),_.rotation.set(.78*Math.sin(V*1.4)+R.phase,V*1.17,V+.44*Math.sin(Y)),_.scale.setScalar(R.size)})}function A(){const b=[[-15,-22,21],[15,-22,19],[-29,-15,23],[29,-15,20],[-15,17,18],[15,17,22],[15,34,24]],S=`
      float id = float(gl_InstanceID);
      float lengthM = 21.0*instanceMatrix[1].y;
      float phase = uTime*sqrt(9.81/lengthM)+id*3.141593;
      const float amplitude = 0.255;
      float angle = amplitude*sin(phase);
      float yaw = 0.018*uTime;
      mat2 plane = mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
      mat2 tilt = mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
    `,E=[[0,-1.47],[.24,-1.12],[.79,-.36],[.86,0],[.79,.36],[.24,1.12],[0,1.47]],P=new dt(E.map(([Y,Z])=>new Ye(Y,Z)),16).toNonIndexed();P.computeVertexNormals();const F=[P];function q(Y,Z=2){const ee=Y.getAttribute("uv");for(let fe=0;fe<ee.count;fe++)ee.setY(fe,ee.getY(fe)+Z);F.push(Y.toNonIndexed())}q(new re(.94,.94,.3,64,1,!0),4);for(const Y of[-1,1])q(new Xe(.94,.044,8,64).rotateX(Math.PI/2).translate(0,Y*.15,0)),q(new Xe(.62,.029,8,48).rotateX(Math.PI/2).translate(0,Y*.68,0)),q(new re(.25-.15*Y,.25+.15*Y,.54,24).translate(0,Y*1.23,0)),q(new Xe(1.13,.021,6,64).rotateX(Math.PI/2+Y*.36));const W=n("varying vec3 vView, vNormal;",S+`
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
    `);W.transparent=!1,W.depthWrite=!0,W.side=Pe,W.blending=to;const _=l(jt(F),W,b.length);F.forEach(Y=>Y.dispose());const O=n("varying float strength;",S+`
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
    `),z=[new X(1,1,1,48),new X(1,1,80,1).translate(0,0,1)],R=l(jt(z),O,b.length);z.forEach(Y=>Y.dispose());const V=new pe;b.forEach(([Y,Z,ee],fe)=>{V.makeRotationY(Math.atan2(Y,Z)).scale(new se().setScalar(ee/21)),V.setPosition(Y,ee+8+fe%3*.8,Z),_.setMatrixAt(fe,V),R.setMatrixAt(fe,V)})}return{root:s,setMode(b){e!==b&&(o(),e=b,b!=="none"&&(s.add(t),b==="inverted_rain"?d(!0):b==="starlight_spores"?d(!1):b==="eclipse_shards"?u():b==="aurora_ribbons"?p():b==="celestial_rings"?h():b==="ember_lanterns"?m():b==="memory_frames"?v():b==="biolum_jellyfish"?f():b==="portal_vortex"?g():b==="crystal_chimes"?y():b==="nebula_whales"?x():b==="prism_butterflies"?w():b==="gravity_fountains"?k():b==="stained_rose_petals"?T():b==="foucault_pendulums"?A():(b==="droplet_fleet"||b==="spice_sand_ribbons")&&l0(b,{g:t,uTime:a,uWarmth:i,glow:n,instances:l,animate:c,setUpdater:S=>{r=S}})))},getMode:()=>e,setWarmth(b){i.value=ue.clamp(b,0,1)},update(b,S,E){e!=="none"&&(E||(a.value=b),r?.(a.value,S))},dispose(){e="none",o()}}}const d0=`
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
`,h0=`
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
`,m0=`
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
`,p0=`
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
`,u0=`
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Fo=`
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,Do=`
${Fo}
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
`,v0=`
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
${Do}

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
`,Ro=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,f0=`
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

${Do}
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
${d0}
${h0}
${m0}
${p0}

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
`,g0=Ro,y0=`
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
${Fo}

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
`,ca={filmic_clean:0,nocturne_halation:1,oneiric_mikoshi:2,impasto_reverie:3,opaline_mirage:4,lucid_palimpsest:5,velvet_phosphene:6,shimmer_refraction:7,kintsugi_cyanotype:8,abyssal_stargate:9,melting_solarium:10,bioluminescent_sumie:11,stained_glass_caustics:12,aerochrome_kirlian:13,solar_risograph:14,liquid_mercury:15,ukiyoe_woodblock:16,klimt_mosaic:17,copperplate_etching:18,turner_stormlight:19,batik_silk:20,thermal_aurora:21,chagall_gouache:22,prismatic_soapfilm:23,ebru_marbling:24,crystalline_borealis:25,redon_pastel_velour:26,cloisonne_enamel:27,sophon_sky_circuit:28,dune_spice_mirage:29,dimensional_foil_fold:30,solaris_liquid_prism:31},b0={eclipse_ruins:0,drowned_cathedral:1,liminal_nocturne:2,last_meridian:3,twilight_mist:4,astral_glass:5,observatory_garden:6,hourglass_vault:7,prism_labyrinth:8,archive_nebula:9,solaris_mirror_atoll:10,origami_star_cathedral:11,mycelium_star_forest:12,sunken_aqueduct_escher:13,stained_glass_abyss:14,floating_cloud_temple:15,coral_glass_reef:16,sunlit_paper_lantern_sea:17,amber_sakura_observatory:18,kaleido_mirror_sanctum:19,dune_monolith_sea:20,trisol_syzygy_plain:21,sophon_sky_lattice:22,solaris_memory_tesseract:23,brutalist_desert_cathedral:24,two_d_foil_horizon:25},x0={blood_eclipse:{fogHex:2493460,bgHex:1246474,densityScale:1.08,sunHex:16734780,sunIntensity:3.4,hemiSkyHex:16752008,hemiGroundHex:3870744,hemiIntensity:.78,waterTintHex:1705741,waterGlowHex:16739914},ultraviolet_midnight:{fogHex:1183532,bgHex:460055,densityScale:.96,sunHex:9995007,sunIntensity:3.1,hemiSkyHex:10794239,hemiGroundHex:2036802,hemiIntensity:.84,waterTintHex:657698,waterGlowHex:8293631},golden_hour:{fogHex:3022614,bgHex:1642506,densityScale:.92,sunHex:16762478,sunIntensity:3.7,hemiSkyHex:16770232,hemiGroundHex:4992281,hemiIntensity:.92,waterTintHex:1970956,waterGlowHex:16763256},glacial_cryo:{fogHex:1122348,bgHex:463130,densityScale:1.05,sunHex:11067647,sunIntensity:3,hemiSkyHex:13168383,hemiGroundHex:1583930,hemiIntensity:.86,waterTintHex:595488,waterGlowHex:9099519},opalescent_dawn:{fogHex:2628652,bgHex:1314332,densityScale:.9,sunHex:16758996,sunIntensity:3.2,hemiSkyHex:16769776,hemiGroundHex:3680328,hemiIntensity:.96,waterTintHex:1577250,waterGlowHex:15120639}};function Ee(s,e,t){return Math.max(e,Math.min(t,s))}class w0{container;callbacks;renderer;scene=new ts;camera=new ci(58,16/9,.08,360);sun=new Ma(16760694,3.2);hemi=new Qi(16047553,3877930,.72);fog=new eo(1774872,.022);water;waterMat;supportsHalfFloat;sceneTarget;fbTargets;leftTarget=null;leftFilterId="raw";fbReadIdx=0;feedbackPrimed=!1;lastW=0;lastH=0;lastDpr=0;glideAngle=0;glideWeight=0;postScene=new ts;postCam=new ur(-1,1,1,-1,0,1);postMat;postGeo=new X(2,2);blitScene=new ts;blitMat;rig=null;atmosphereFx;currentLayout="open_hub";currentBiome=null;filterId="oneiric_mikoshi";intensity01=.82;splitX=0;blendModeOn=!1;quadMatrixOn=!1;quadFilters=["filmic_clean","oneiric_mikoshi","kintsugi_cyanotype","liquid_mercury"];prismFold=0;loupeOn=!1;loupeRadius=.285;loupeTarget=new Ye(.5,.5);loupeSmooth=new Ye(.5,.5);timeScale=1;worldTime=0;chromaDriftOn=!1;hueShiftDeg=0;lightMood="default";moodCycleOn=!1;moodCycleTimer=0;lightTarget={fogColor:new G(724504),bgColor:new G(461330),sunColor:new G(16768936),hemiSky:new G(10205400),hemiGround:new G(2629156),waterTint:new G(1317676),waterGlow:new G(2372680),fogDensity:.02,sunIntensity:2.2,hemiIntensity:.8};warmth01=.9;mirrorPruned=!1;reducedMotion=!1;autoGlide=!1;touchWalkForward=!1;glideDir=-1;pulseAge=-1;pulseOrigin=new se;pulseCold=0;dreamWarpOn=!1;dreamWarpAmt=0;camRigMode="eye";curCamExtraY=0;curCamPitchBias=0;posX=0;posZ=0;yaw=0;pitch=.04;prevPosX=0;prevPosZ=0;prevYaw=0;prevPitch=0;motionEnergy=0;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;dragMovedPx=0;raycaster=new vr;waterPlane=new Ji(new se(0,1,0),0);echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=e=>this.handleKeyDown(e);onKeyUpBound=e=>this.handleKeyUp(e);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=e=>{const t=this.dragging;this.dragging=!1,t&&this.active&&this.dragMovedPx<6&&this.triggerClickRipple(e)};onWheelBound=e=>{!this.active||!this.loupeOn||(e.preventDefault(),this.loupeRadius=Ee(this.loupeRadius-Math.sign(e.deltaY)*.022,.16,.42),this.blitMat.uniforms.uLoupeRadius.value=this.loupeRadius)};constructor(e,t={}){this.container=e,this.callbacks=t,this.renderer=new Zi({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=Ki,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi);const a=this.renderer.getContext();this.supportsHalfFloat=!!(a.getExtension("EXT_color_buffer_half_float")||a.getExtension("EXT_color_buffer_float"));const i=this.supportsHalfFloat?Xs:Hs;this.water=new zs(new X(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uDreamSheen:{value:.7},uWaterTint:{value:new G(.44,.56,.66)},uWaterGlow:{value:new G(.014,.024,.036)},uFogColor:{value:new G(1774872)},uFogDensity:{value:.022},uPulseOrigin:{value:new se},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0}},vertexShader:u0,fragmentShader:v0}}),this.supportsHalfFloat||(this.water.getRenderTarget().texture.type=Hs),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water),this.atmosphereFx=c0(),this.scene.add(this.atmosphereFx.root);const r=new fr(1280,720);r.type=gr,r.format=yr,r.minFilter=zi,r.magFilter=zi,this.sceneTarget=new bs(1280,720,{type:i,samples:0,minFilter:da,magFilter:da,depthTexture:r});const o=()=>new bs(1280,720,{type:i,samples:0,minFilter:da,magFilter:da,depthBuffer:!1,stencilBuffer:!1});this.fbTargets=[o(),o()],this.postMat=new ie({uniforms:{uFrame:{value:this.sceneTarget.texture},uDepth:{value:this.sceneTarget.depthTexture},uPrevFrame:{value:this.fbTargets[0].texture},uTime:{value:0},uFilterMode:{value:ca[this.filterId]},uIntensity:{value:this.intensity01},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uMotion:{value:0},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProjection:{value:new pe},uCameraWorld:{value:new pe},uCameraPos:{value:new se},uResolution:{value:new Ye(1280,720)},uPulseOrigin:{value:new se},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0},uDreamWarp:{value:0}},vertexShader:Ro,fragmentShader:f0,depthTest:!1,depthWrite:!1}),this.postScene.add(new K(this.postGeo,this.postMat)),this.blitMat=new ie({uniforms:{uFiltered:{value:this.fbTargets[1].texture},uRawScene:{value:this.sceneTarget.texture},uTime:{value:0},uSplitX:{value:this.splitX},uBlendMode:{value:0},uLoupeOn:{value:0},uLoupeCenter:{value:new Ye(.5,.5)},uLoupeRadius:{value:.285},uPrismFold:{value:0},uHueShift:{value:0},uAudioPulse:{value:0},uGrainAmt:{value:.028},uApproach:{value:0},uResolution:{value:new Ye(1280,720)}},vertexShader:g0,fragmentShader:y0,depthTest:!1,depthWrite:!1}),this.blitScene.add(new K(this.postGeo,this.blitMat)),this.bindEvents(),this.resize()}resetFeedbackBuffers(){this.feedbackPrimed=!1}loadScene(e,t,a=!1){if(this.disposed)return;const i=a&&this.rig!==null&&this.currentLayout===e;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=e,this.currentBiome=t;const r=o0(e,t);this.rig=r,this.scene.add(r.root);const o=r.fogConfig;this.fog.color.setHex(o.color),this.fog.density=o.density,this.scene.background=new G(o.background),this.sun.color.setHex(o.sunColor),this.sun.intensity=o.sunIntensity,this.sun.position.set(o.sunPosition[0],o.sunPosition[1],o.sunPosition[2]),this.hemi.color.setHex(o.hemiSky),this.hemi.groundColor.setHex(o.hemiGround),this.hemi.intensity=o.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(o.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(o.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(o.color),this.waterMat.uniforms.uFogDensity.value=o.density,this.waterMat.uniforms.uRain.value=t==="liminal_nocturne"?1:t==="twilight_mist"?.35:t==="observatory_garden"?.24:0,this.postMat.uniforms.uBiomeMood.value=b0[t],r.setWarmth(this.warmth01),this.applyLightMoodToScene(!0),r.setMirrorPruned(this.mirrorPruned),this.echoCooldowns.clear(),i?this.resetFeedbackBuffers():this.resetPosition()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const e=this.rig?.landmarks.find(t=>t.id==="spawn")??this.rig?.landmarks[0];e?this.teleportToPoint(e):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04),this.resetCameraHistory()}teleportTo(e){const t=this.rig?.landmarks.find(a=>a.id===e);t&&(this.teleportToPoint(t),this.resetCameraHistory())}getPose(){return{x:this.posX,z:this.posZ,yaw:this.yaw,pitch:this.pitch}}setPose(e,t,a,i,r=!1){const o=this.clampWalkPosition(e,t);this.stride+=Math.hypot(o.x-this.posX,o.z-this.posZ),this.posX=o.x,this.posZ=o.z,this.yaw=a,this.pitch=Ee(i,-.95,1.05),r&&this.resetCameraHistory()}resetCameraHistory(){this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.motionEnergy=0,this.alignGlide(),this.resetFeedbackBuffers()}teleportToPoint(e){this.posX=e.position.x,this.posZ=e.position.z;const t=e.lookAt.x-e.position.x,a=e.lookAt.z-e.position.z;this.yaw=Math.atan2(-t,-a);const i=Math.max(.5,Math.hypot(t,a)),r=e.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=Ee(Math.atan2(r,i),-.45,.45)}setFilter(e){this.filterId=e;const t=ca[e];this.postMat.uniforms.uFilterMode.value=t;const a=t>=2;this.waterMat.uniforms.uDreamSheen.value=a?this.intensity01:0,this.blitMat.uniforms.uGrainAmt.value=t===3?.022:t===6?.026:.03,this.resetFeedbackBuffers()}setIntensity(e){this.intensity01=Ee(e,0,1),this.postMat.uniforms.uIntensity.value=this.intensity01;const t=ca[this.filterId]>=2;this.waterMat.uniforms.uDreamSheen.value=t?this.intensity01:0}setSplitCompare(e,t=!1){this.splitX=Ee(e,0,1),this.blendModeOn=t,this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=t?1:0}setQuadMatrix(e,t){this.quadMatrixOn=e,t&&(this.quadFilters=[...t]),this.resetFeedbackBuffers()}isQuadMatrix(){return this.quadMatrixOn}getQuadFilters(){return[...this.quadFilters]}setAtmosphereFx(e){this.disposed||this.atmosphereFx.setMode(e)}getAtmosphereFx(){return this.atmosphereFx.getMode()}setPrismFold(e){this.prismFold=e,this.blitMat.uniforms.uPrismFold.value=e}getPrismFold(){return this.prismFold}setChromaDrift(e){this.chromaDriftOn=e,e||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}isChromaDrift(){return this.chromaDriftOn}setHueShift(e){this.hueShiftDeg=(e%360+360)%360,this.chromaDriftOn||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}getHueShift(){return this.hueShiftDeg}setSplitLeftFilter(e){if(!this.disposed&&(this.leftFilterId=e,e!=="raw"&&!this.leftTarget)){const t=this.supportsHalfFloat?Xs:Hs;this.leftTarget=new bs(this.sceneTarget.width,this.sceneTarget.height,{type:t,samples:0,minFilter:da,magFilter:da,depthBuffer:!1,stencilBuffer:!1})}}setLightMood(e,t=!1){this.disposed||(this.lightMood=e,this.applyLightMoodToScene(t))}getLightMood(){return this.lightMood}setMoodCycle(e){this.moodCycleOn=e,e&&(this.moodCycleTimer=0)}isMoodCycle(){return this.moodCycleOn}applyLightMoodToScene(e=!1){if(!this.rig)return;const t=this.rig.fogConfig,a=this.lightTarget;if(this.lightMood==="default")a.fogColor.setHex(t.color),a.fogDensity=t.density,a.bgColor.setHex(t.background),a.sunColor.setHex(t.sunColor),a.sunIntensity=t.sunIntensity,a.hemiSky.setHex(t.hemiSky),a.hemiGround.setHex(t.hemiGround),a.hemiIntensity=t.hemiIntensity,a.waterTint.copy(t.waterTint),a.waterGlow.copy(t.waterGlow);else{const i=x0[this.lightMood];a.fogColor.setHex(i.fogHex),a.fogDensity=t.density*i.densityScale,a.bgColor.setHex(i.bgHex),a.sunColor.setHex(i.sunHex),a.sunIntensity=i.sunIntensity,a.hemiSky.setHex(i.hemiSkyHex),a.hemiGround.setHex(i.hemiGroundHex),a.hemiIntensity=i.hemiIntensity,a.waterTint.setHex(i.waterTintHex),a.waterGlow.setHex(i.waterGlowHex)}e&&(this.fog.color.copy(a.fogColor),this.fog.density=a.fogDensity,this.scene.background instanceof G?this.scene.background.copy(a.bgColor):this.scene.background=a.bgColor.clone(),this.sun.color.copy(a.sunColor),this.sun.intensity=a.sunIntensity,this.hemi.color.copy(a.hemiSky),this.hemi.groundColor.copy(a.hemiGround),this.hemi.intensity=a.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(a.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(a.waterGlow),this.waterMat.uniforms.uFogColor.value.copy(a.fogColor),this.waterMat.uniforms.uFogDensity.value=a.fogDensity)}stepLightMoodCrossfade(e){if(!this.rig)return;if(this.moodCycleOn&&!this.reducedMotion&&this.timeScale>0&&(this.moodCycleTimer+=e*this.timeScale,this.moodCycleTimer>=6.5)){this.moodCycleTimer-=6.5;const i=["default","opalescent_dawn","golden_hour","blood_eclipse","ultraviolet_midnight","glacial_cryo"],r=i.indexOf(this.lightMood);this.lightMood=i[(r+1)%i.length],this.applyLightMoodToScene(!1)}const t=this.lightTarget,a=1-Math.exp(-3.4*e);this.fog.color.lerp(t.fogColor,a),this.fog.density+=(t.fogDensity-this.fog.density)*a,this.scene.background instanceof G&&this.scene.background.lerp(t.bgColor,a),this.sun.color.lerp(t.sunColor,a),this.sun.intensity+=(t.sunIntensity-this.sun.intensity)*a,this.hemi.color.lerp(t.hemiSky,a),this.hemi.groundColor.lerp(t.hemiGround,a),this.hemi.intensity+=(t.hemiIntensity-this.hemi.intensity)*a,this.waterMat.uniforms.uWaterTint.value.lerp(t.waterTint,a),this.waterMat.uniforms.uWaterGlow.value.lerp(t.waterGlow,a),this.waterMat.uniforms.uFogColor.value.copy(this.fog.color),this.waterMat.uniforms.uFogDensity.value=this.fog.density}setWarmth(e){this.warmth01=Ee(e/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.atmosphereFx.setWarmth(this.warmth01),this.rig?.setWarmth(this.warmth01),this.applyLightMoodToScene(!0)}setMirrorPruned(e){this.mirrorPruned=e,this.rig?.setMirrorPruned(e)}setAutoGlide(e){e&&!this.autoGlide&&this.alignGlide(),this.autoGlide=e}alignGlide(){this.glideAngle=Math.hypot(this.posX,this.posZ)<.1?this.yaw+Math.PI:Math.atan2(this.posX,this.posZ)}isAutoGlide(){return this.autoGlide}setTouchWalk(e){this.touchWalkForward=e}setDreamWarp(e){this.dreamWarpOn=e}isDreamWarp(){return this.dreamWarpOn}setCameraRigMode(e){this.camRigMode=e}getCameraRigMode(){return this.camRigMode}setLoupeMode(e){this.loupeOn=e,this.blitMat.uniforms.uLoupeOn.value=e?1:0}isLoupeMode(){return this.loupeOn}setLoupeCenter(e,t){this.loupeTarget.set(Ee(e,.08,.92),Ee(t,.12,.88)),this.loupeSmooth.copy(this.loupeTarget),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)}setTimeScale(e){this.timeScale=Ee(e,0,3)}getTimeScale(){return this.timeScale}triggerMemoryPulse(e,t=!1){this.pulseAge=0,this.pulseCold=t?1:0,e?this.pulseOrigin.set(e.x,e.y,e.z):(this.pulseOrigin.copy(this.camera.position),this.pulseOrigin.y=Math.max(1.2,this.pulseOrigin.y)),this.waterMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.postMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.waterMat.uniforms.uPulseCold.value=this.pulseCold,this.postMat.uniforms.uPulseCold.value=this.pulseCold}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.resetFeedbackBuffers(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onBlurBound(),this.touchWalkForward=!1,this.renderer.domElement.style.cursor="grab"))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),i=Math.min(window.devicePixelRatio||1,1.5);if(t===this.lastW&&a===this.lastH&&i===this.lastDpr)return;this.lastW=t,this.lastH=a,this.lastDpr=i,this.renderer.setDrawingBufferSize(t,a,i),this.camera.aspect=t/a,this.camera.updateProjectionMatrix();const r=t*i,o=a*i,n=Math.min(1,1680/Math.max(1,r),980/Math.max(1,o)),l=Math.max(1,Math.round(r*n)),c=Math.max(1,Math.round(o*n));this.sceneTarget.setSize(l,c),this.fbTargets[0].setSize(l,c),this.fbTargets[1].setSize(l,c),this.leftTarget?.setSize(l,c),this.postMat.uniforms.uResolution.value.set(l,c),this.blitMat.uniforms.uResolution.value.set(l,c),this.resetFeedbackBuffers()}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointerdown",this.onPointerDownBound),e.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.dragMovedPx=0,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active)return;if(this.loupeOn){const i=this.renderer.domElement.getBoundingClientRect();i.width>1&&i.height>1&&this.loupeTarget.set(Ee((e.clientX-i.left)/i.width,.08,.92),Ee(1-(e.clientY-i.top)/i.height,.12,.88))}if(!this.dragging)return;const t=e.clientX-this.dragLastX,a=e.clientY-this.dragLastY;this.dragMovedPx+=Math.hypot(t,a),this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.yaw-=t*.0042,this.pitch=Ee(this.pitch-a*.0032,-.95,1.05)}triggerClickRipple(e){const t=this.renderer.domElement.getBoundingClientRect();if(t.width<1||t.height<1)return;const a=new Ye((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1);this.raycaster.setFromCamera(a,this.camera);const i=new se;let r;if(this.raycaster.ray.intersectPlane(this.waterPlane,i)){const n=i.clone().sub(this.camera.position);n.length()>26&&(n.setLength(26),i.copy(this.camera.position).add(n),i.y=.2),r={x:i.x,y:.4,z:i.z}}const o=this.warmth01<.45;this.triggerMemoryPulse(r,o),this.callbacks.onWaterPulse?.(o)}handleKeyDown(e){if(!this.active||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const t=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(t)&&this.keys.add(t)}handleKeyUp(e){this.keys.delete(e.key.toLowerCase())}stepWalker(e){const t=(...u)=>u.some(p=>this.keys.has(p))?1:0,a=t("arrowleft")-t("arrowright");this.yaw+=a*e*1.48;const i=t("w","arrowup")-t("s","arrowdown")+(this.touchWalkForward?1:0),r=t("d")-t("a");if(i===0&&r===0){this.autoGlide&&!this.reducedMotion&&this.stepAutoGlide(e);return}const o=Math.hypot(i,r),n=(t("shift")?7.6:4.2)*e/o,l=this.posX+(r*Math.cos(this.yaw)-i*Math.sin(this.yaw))*n,c=this.posZ+(-r*Math.sin(this.yaw)-i*Math.cos(this.yaw))*n,d=this.clampWalkPosition(l,c);this.stride+=Math.hypot(d.x-this.posX,d.z-this.posZ),this.posX=d.x,this.posZ=d.z,this.autoGlide&&this.alignGlide()}stepAutoGlide(e){const t=this.rig?.walkBounds;if(!t)return;if(t.kind==="corridor"){const u=Math.max(t.minZ+3.2,4.5),p=Math.min(t.maxZ-2,42);let h=this.posZ+this.glideDir*e*2.15;h<=u?(h=u,this.glideDir=1):h>=p&&(h=p,this.glideDir=-1);const m=t.curveFn(h);if(this.stride+=Math.hypot(m-this.posX,h-this.posZ),this.posX=m,this.posZ=h,!this.dragging){const v=Ee(h+this.glideDir*7.5,0,t.maxZ),f=t.curveFn(v),g=Math.atan2(-(f-m),-(v-h))+Math.sin(this.elapsed*.42)*.18,y=Math.atan2(Math.sin(g-this.yaw),Math.cos(g-this.yaw));this.yaw+=y*(1-Math.exp(-2.2*e))}return}this.glideAngle+=e*.1;const a=Math.sin(this.glideAngle),i=Math.cos(this.glideAngle),r=5.6+5.9*Math.cos(2*this.glideAngle)**10,o=a*r-this.posX,n=i*r-this.posZ,l=Math.hypot(o,n),c=Math.min(1-Math.exp(-2*e),2.4*e/Math.max(l,.001)),d=this.clampWalkPosition(this.posX+o*c,this.posZ+n*c);this.stride+=Math.hypot(d.x-this.posX,d.z-this.posZ),this.posX=d.x,this.posZ=d.z,!this.dragging&&this.aimHubGlide(e,a,i,o,n)}aimHubGlide(e,t,a,i,r){let o=t*.25,n=a*.25,l=0;if(this.currentBiome==="eclipse_ruins"){const m=Math.max(0,(.18*t-a)/Math.hypot(.18,1))**12;o+=.18*m,l+=.345*m,n-=m}for(const m of this.getLandmarks()){if(m.id==="spawn"||m.id==="mirror"&&this.mirrorPruned)continue;const{x:v,y:f,z:g}=m.lookAt,x=Math.max(0,(t*v+a*g)/Math.max(.01,Math.hypot(v,g)))**4/Math.max(.1,Math.hypot(v-this.posX,g-this.posZ));o+=(v-this.posX)*x,n+=(g-this.posZ)*x,l+=(f-1.78)*x}const c=.22/Math.max(Math.hypot(i,r),.25),u=Math.atan2(-o-i*c,-n-r*c)-this.yaw,p=1-Math.exp(-1.35*e);this.yaw+=Ee(Math.atan2(Math.sin(u),Math.cos(u)),-.42,.42)*p;const h=Math.atan2(l,Math.hypot(o,n))+.022*Math.sin(this.elapsed*.36);this.pitch+=(h-this.pitch)*p}clampWalkPosition(e,t){const a=this.rig?.walkBounds;if(!a)return{x:e,z:t};if(a.kind==="corridor"){const g=Math.max(a.minZ,1.35),y=Ee(t,g,a.maxZ),x=a.curveFn(y);return{x:Ee(e,x-a.halfWidth,x+a.halfWidth),z:y}}const i=Math.max(8.5,a.maxRadius-1.35),r=Math.hypot(e,t);if(r<=a.plazaRadius)return{x:e,z:t};const o=Math.abs(e)<=a.armHalfWidth&&Math.abs(t)<=i,n=Math.abs(t)<=a.armHalfWidth&&Math.abs(e)<=i;if(o||n)return{x:e,z:t};const l=e/Math.max(r,.001)*a.plazaRadius,c=t/Math.max(r,.001)*a.plazaRadius,d=Math.hypot(e-l,t-c),u=Ee(e,-a.armHalfWidth,a.armHalfWidth),p=Ee(t,-i,i),h=Math.hypot(e-u,t-p),m=Ee(e,-i,i),v=Ee(t,-a.armHalfWidth,a.armHalfWidth),f=Math.hypot(e-m,t-v);return d<=h&&d<=f?{x:l,z:c}:h<=f?{x:u,z:p}:{x:m,z:v}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const e=this.camera.position;for(const r of this.rig.echoes)if(Math.hypot(e.x-r.position.x,e.z-r.position.z)<=r.radius){const n=this.echoCooldowns.get(r.id)??-99;this.elapsed-n>9&&(this.echoCooldowns.set(r.id,this.elapsed),this.callbacks.onEchoTriggered?.(r))}let t=null,a=1/0;for(const r of this.rig.landmarks){if(r.id==="spawn"||r.id==="mirror"&&this.mirrorPruned)continue;const o=Math.hypot(e.x-r.lookAt.x,e.z-r.lookAt.z);o<a&&(a=o,t=r)}const i=t&&a<6.5?t.id:null;return i!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=i,this.callbacks.onLandmarkProximity?.(i?t:null,a)),t?Ee((6.8-a)/4.2,0,1):0}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t,this.worldTime+=t*this.timeScale,this.loupeOn&&(this.loupeSmooth.lerp(this.loupeTarget,1-Math.exp(-12*t)),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)),this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(t),this.stepLightMoodCrossfade(t);const a=Math.hypot(this.posX-this.prevPosX,this.posZ-this.prevPosZ),i=Math.hypot(this.yaw-this.prevYaw,this.pitch-this.prevPitch),r=Ee((a*1.4+i*3.8)/Math.max(t,.016)*.14,0,1);this.motionEnergy+=(r-this.motionEnergy)*(1-Math.exp(-6*t)),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch;const o=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,n=this.dreamWarpOn&&!this.reducedMotion?1:0;this.dreamWarpAmt+=(n-this.dreamWarpAmt)*(1-Math.exp(-2.8*t)),this.postMat.uniforms.uDreamWarp.value=this.dreamWarpAmt;const l=58+(this.dreamWarpAmt>.002?Math.sin(this.elapsed*.34)*2.2*this.dreamWarpAmt:0);Math.abs(this.camera.fov-l)>.01&&(this.camera.fov=l,this.camera.updateProjectionMatrix());const c=this.autoGlide&&!this.reducedMotion?1:0;this.glideWeight+=(c-this.glideWeight)*(1-Math.exp(-1.6*t));const u=(this.dreamWarpAmt>.002?(Math.sin(this.elapsed*.28)*.026+Math.cos(this.elapsed*.47)*.011)*this.dreamWarpAmt:0)+this.glideWeight*.009*Math.sin(this.elapsed*.29),p=this.camRigMode==="aerial"?8.6:this.camRigMode==="levitate"?2.85:0,h=this.camRigMode==="aerial"?-.34:this.camRigMode==="levitate"?-.14:0,m=1-Math.exp(-2.4*t);this.curCamExtraY+=(p-this.curCamExtraY)*m,this.curCamPitchBias+=(h-this.curCamPitchBias)*m;const v=ue.lerp(Math.sin(this.elapsed*.62)*.24,Math.sin(this.elapsed*.24)*.6,this.glideWeight),f=this.dreamWarpAmt*(.12+.06*Math.sin(this.elapsed*.55))+(this.reducedMotion?0:v*ue.smoothstep(this.curCamExtraY,.2,1.2)),g=this.reducedMotion||this.curCamExtraY>1.2?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,o+1.66+this.curCamExtraY+g+f,this.posZ),this.camera.rotation.set(Ee(this.pitch+this.curCamPitchBias,-1.08,1.05),this.yaw,u,"YXZ"),this.camera.updateMatrixWorld(!0);const y=this.checkEchoesAndLandmarks();if(!this.active||this.disposed)return;const x=this.reducedMotion||this.timeScale===0;if(this.rig?.update(this.worldTime,this.camera.position,x),this.atmosphereFx.update(this.worldTime,this.camera.position,x),this.waterMat.uniforms.uTime.value=this.worldTime,this.pulseAge>=0){this.pulseAge+=t;const S=3.2;if(this.pulseAge>=S)this.pulseAge=-1,this.waterMat.uniforms.uPulseStrength.value=0,this.postMat.uniforms.uPulseStrength.value=0;else{const E=this.pulseAge/S,P=1.2+Math.pow(E,.78)*58,F=Math.sin(Math.min(1,E/.14)*(Math.PI*.5))*Math.pow(1-E,1.35);this.waterMat.uniforms.uPulseRadius.value=P,this.waterMat.uniforms.uPulseStrength.value=F,this.postMat.uniforms.uPulseRadius.value=P,this.postMat.uniforms.uPulseStrength.value=F}}this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera);const w=this.fbTargets[this.fbReadIdx],k=this.fbTargets[1-this.fbReadIdx];this.postMat.uniforms.uTime.value=this.worldTime,this.postMat.uniforms.uApproach.value=y,this.postMat.uniforms.uMotion.value=this.motionEnergy,this.postMat.uniforms.uInvProjection.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uCameraWorld.value.copy(this.camera.matrixWorld),this.postMat.uniforms.uCameraPos.value.copy(this.camera.position);let T=this.sceneTarget.texture;if(this.quadMatrixOn){const S=k.width,E=k.height,P=Math.max(1,Math.floor(S/2)),F=Math.max(1,Math.floor(E/2)),q=Math.max(1,S-P),W=Math.max(1,E-F),_=this.postMat.uniforms.uResolution.value,O=_.x,z=_.y,R=[[0,F,P,W,this.quadFilters[0]],[P,F,q,W,this.quadFilters[1]],[0,0,P,F,this.quadFilters[2]],[P,0,q,F,this.quadFilters[3]]];this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,this.renderer.setRenderTarget(k),this.renderer.setScissorTest(!0);for(const[V,Y,Z,ee,fe]of R)this.postMat.uniforms.uFilterMode.value=ca[fe],_.set(Z,ee),this.renderer.setViewport(V,Y,Z,ee),this.renderer.setScissor(V,Y,Z,ee),this.renderer.render(this.postScene,this.postCam);this.renderer.setScissorTest(!1),this.renderer.setViewport(0,0,S,E),_.set(O,z),this.postMat.uniforms.uFilterMode.value=ca[this.filterId],this.feedbackPrimed=!1}else this.postMat.uniforms.uPrevFrame.value=this.supportsHalfFloat&&this.feedbackPrimed?w.texture:this.sceneTarget.texture,this.renderer.setRenderTarget(k),this.renderer.render(this.postScene,this.postCam),this.feedbackPrimed=!0,this.fbReadIdx=1-this.fbReadIdx,(this.splitX>.005||this.blendModeOn||this.loupeOn)&&this.leftFilterId!=="raw"&&this.leftTarget&&(this.postMat.uniforms.uFilterMode.value=ca[this.leftFilterId],this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,this.renderer.setRenderTarget(this.leftTarget),this.renderer.render(this.postScene,this.postCam),this.postMat.uniforms.uFilterMode.value=ca[this.filterId],T=this.leftTarget.texture);const A=this.callbacks.getAudioEnergy?this.callbacks.getAudioEnergy():0;if(!this.active||this.disposed)return;const b=this.hueShiftDeg*Math.PI/180;this.blitMat.uniforms.uHueShift.value=this.chromaDriftOn&&!this.reducedMotion?b+this.elapsed*.165:b,this.blitMat.uniforms.uAudioPulse.value=A,this.blitMat.uniforms.uFiltered.value=k.texture,this.blitMat.uniforms.uRawScene.value=T,this.blitMat.uniforms.uTime.value=this.elapsed,this.blitMat.uniforms.uApproach.value=y,this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=0,this.blitMat.uniforms.uBlendMode.value=0,this.blitMat.uniforms.uLoupeOn.value=0),this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=this.blendModeOn?1:0,this.blitMat.uniforms.uLoupeOn.value=this.loupeOn?1:0)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),e.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.scene.remove(this.atmosphereFx.root),this.atmosphereFx.dispose(),this.water.geometry.dispose(),this.water.dispose(),this.sceneTarget.dispose(),this.fbTargets[0].dispose(),this.fbTargets[1].dispose(),this.leftTarget?.dispose(),this.leftTarget=null,this.postGeo.dispose(),this.postMat.dispose(),this.blitMat.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}}const j=Math.PI*2,ft="#95e3ff",gt="#ffd397";function Ae(s,e,t=0,a=j){s.beginPath(),s.arc(0,0,e,t,a),s.stroke()}function Ht(s,e,t,a,i){s.globalCompositeOperation="source-over",s.globalAlpha=1,s.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",s.textAlign="center",s.fillStyle="#bceaff",s.shadowColor="#020912",s.shadowBlur=4,s.fillText(e,t,a,i)}class k0{container;canvas;ctx;motes;smacsImg=new Image;projected=new Float32Array(32);kind="none";warmth01=.9;voiceLevel=0;lockProgress=.64;overseerPhaseLabel="01 · COLD START";width=1280;height=720;dpr=1;pointerX=.5;pointerY=.5;smoothPtrX=.5;smoothPtrY=.5;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerMoveBound=e=>{this.pointerX=Math.max(.08,Math.min(.92,e.clientX/Math.max(1,window.innerWidth))),this.pointerY=Math.max(.12,Math.min(.88,e.clientY/Math.max(1,window.innerHeight)))};constructor(e){this.container=e,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",this.canvas.style.pointerEvents="none",this.container.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=t,this.smacsImg.src=Vo;let a=14197;const i=()=>(a=1664525*a+1013904223>>>0,a/4294967296);this.motes=Array.from({length:84},()=>({x:i(),phase:i(),speed:.45+i()*.65,size:.7+Math.pow(i(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),window.addEventListener("pointermove",this.onPointerMoveBound),this.resize()}setKind(e){this.kind=e,this.canvas.style.display=e==="none"?"none":"block",this.setActive(e!=="none")}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setVoiceLevel(e){this.voiceLevel=Math.max(0,Math.min(1,e))}setLockProgress(e){this.lockProgress=Math.max(0,Math.min(1,e))}setOverseerPhaseLabel(e){this.overseerPhaseLabel=e.toUpperCase()}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),t=Math.max(1,this.container.clientHeight||window.innerHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=t,this.dpr=a,this.canvas.width=Math.round(e*a),this.canvas.height=Math.round(t*a)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const a=this.ctx,i=this.width,r=this.height;switch(a.setTransform(this.dpr,0,0,this.dpr,0,0),a.clearRect(0,0,i,r),this.kind){case"dream_motes_warm":this.drawDreamMotes(a,i,r,!1,1);break;case"dream_motes_whisper":this.drawDreamMotes(a,i,r,!1,.45);break;case"dream_motes_halo":this.drawDreamMotes(a,i,r,!0,.62);break;case"dream_motes_psychedelic":this.drawDreamPsychedelicAura(a,i,r);break;case"dream_motes_prism_veil":this.drawPrismVeil(a,i,r);break;case"dream_motes_rain_glass":this.drawDreamRainGlass(a,i,r);break;case"dream_motes_botanical_frame":this.drawDreamBotanicalFrame(a,i,r);break;case"overseer_zeiss_glass":this.drawOverseerZeissGlass(a,i,r);break;case"overseer_harmonic_scope":this.drawOverseerHarmonicScope(a,i,r);break;case"overseer_tesseract_halo":this.drawTesseract(a,i,r);break;case"overseer_orrery_rings":this.drawOverseerOrrery(a,i,r);break;case"overseer_seam_interferometer":this.drawOverseerSeamInterferometer(a,i,r);break;case"sibling_quantum_ribbon":this.drawSiblingQuantumRibbon(a,i,r);break;case"sibling_light_cone":this.drawSiblingLightCone(a,i,r);break;case"sibling_gravitational_echo":this.drawSiblingGravitationalEcho(a,i,r);break;case"sky_zeiss":case"sky_solar_brass":case"sky_zeiss_brass_ticks":case"sky_zeiss_outer_ring":this.drawSkyReticle(a,i,r,this.kind);break;case"sky_microlens_jwst":this.drawSkyMicrolensJwst(a,i,r,t);break;case"sky_einstein_cross":this.drawEinsteinCross(a,i,r,t);break;case"sky_astrolabe_constellations":this.drawSkyAstrolabe(a,i,r,t);break;case"sky_spectral_prism_scanner":this.drawSkySpectralPrismScanner(a,i,r,t);break;case"instrument_zeiss":case"instrument_solar_brass":case"instrument_zeiss_brass_arc":case"instrument_cryo_frost":case"instrument_quantum_interferometer":case"instrument_pulsar_ripples":this.drawInstrumentPlate(a,i,r,this.kind);break}};drawDreamMotes(e,t,a,i,r,o){const n=this.elapsed,l=this.warmth01;if(i){const d=(.065+this.voiceLevel*.095)*(.7+.3*r),u=t*.34,p=a*.48,h=e.createRadialGradient(u,p,a*.08,u,p,a*.56);h.addColorStop(0,l>.45?`rgba(244, 186, 112, ${d.toFixed(3)})`:`rgba(136, 198, 232, ${d.toFixed(3)})`),h.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.globalCompositeOperation="screen",e.fillStyle=h,e.fillRect(0,0,t*.72,a),e.restore()}e.save(),e.globalCompositeOperation="lighter",e.fillStyle=o??(l>.45?"#ffd089":"#a8d6f0");const c=Math.max(24,Math.floor(this.motes.length*(.45+.55*r)));for(let d=0;d<c;d++){const u=this.motes[d],p=(u.phase+n*u.speed*.052)%1,h=u.x*t*.64+Math.sin(p*7+u.phase*18)*14,m=(1-p)*a*.96,v=1-Math.max(0,(h/t-.5)/.16);e.globalAlpha=Math.sin(p*Math.PI)*.32*r*Math.max(0,v),e.fillRect(h,m,u.size,u.size)}e.strokeStyle=o??(l>.45?"#ffe3b8":"#b8d8eb"),e.lineWidth=5.5;for(const[d,u]of[[t*.25,a*.63],[t*.4,a*.66]])for(let p=0;p<14;p++){const h=(n*.19+p/14)%1,m=d-h*28+Math.sin(h*9+n*1.05+d)*h*18,v=u-h*115;e.globalAlpha=.03*r*Math.sin(h*Math.PI)*(.4+.6*l),e.beginPath(),e.ellipse(m,v,4+h*12,16,.35*Math.sin(n+h*8),0,j),e.stroke()}e.restore()}drawPrismVeil(e,t,a){const i=this.elapsed,r=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),o=`rgb(${154+101*r} ${232-19*r} ${255-101*r})`,n=`rgb(${132+123*r} ${191-33*r} ${255-109*r})`;e.save(),e.beginPath(),e.rect(0,0,Math.floor(t*.64),a),e.clip(),this.drawDreamMotes(e,t,a,!1,.58,o),e.globalCompositeOperation="screen";const l=e.createLinearGradient(0,a*.83,t*.39,0);l.addColorStop(0,"transparent"),l.addColorStop(.26,n),l.addColorStop(.43,o),l.addColorStop(.51,"#fff9ee"),l.addColorStop(.62,"#c2ebf5"),l.addColorStop(.79,n),l.addColorStop(1,"transparent");for(let c=0;c<3;c++){const d=Math.sin(i*(.18+c*.03)+c*2.1),u=.025+c*.057+.021*d;for(let p=-1;p<=1;p++)e.beginPath(),e.moveTo(-t*.02,a*(.88-c*.14+p*.04)),e.bezierCurveTo(t*(u+p*.012),a*.33,t*.04,a*(u-p*.012),t*(.52-c*.06),-a*.015),e.strokeStyle=p===0?l:p<0?n:o,e.lineWidth=p===0?1:2.4,e.globalAlpha=p===0?.26+.1*d:.08,e.stroke(),e.lineWidth=a*.022,e.globalAlpha=.023+this.voiceLevel*.012,e.stroke()}e.lineCap="round";for(let c=0;c<22;c++){const d=this.motes[c],u=(d.phase+i*d.speed*.024)%1,p=t*(.02+d.x*.105+u**6*.32),h=a*(1-u)*.87,m=a*.013*d.size**2,v=d.phase*j+i*.12;e.save(),e.translate(p,h),e.fillStyle=o,e.globalAlpha=Math.sin(u*Math.PI)*.055,e.beginPath(),e.arc(0,0,m,0,j),e.fill(),e.strokeStyle=n,e.lineWidth=m*.22,Ae(e,m,v-1.1,v+1.1),e.globalAlpha*=6,e.strokeStyle=o,e.lineWidth=.95,Ae(e,m,v-.85,v+.55),e.restore()}e.restore()}drawDreamPsychedelicAura(e,t,a){const i=this.elapsed,r=this.warmth01,o=1+this.voiceLevel*.45;this.drawDreamMotes(e,t,a,!0,.72),e.save(),e.globalCompositeOperation="screen";const n=[[t*.16+Math.sin(i*.34)*28,a*.28+Math.cos(i*.27)*22,a*.34*o,r>.45?"rgba(188, 92, 232, 0.14)":"rgba(84, 152, 245, 0.15)"],[t*.42+Math.cos(i*.29)*24,a*.72+Math.sin(i*.31)*18,a*.32*o,r>.45?"rgba(246, 158, 86, 0.14)":"rgba(92, 214, 236, 0.14)"],[t*.28+Math.sin(i*.22+1.8)*32,a*.5+Math.cos(i*.25+.9)*26,a*.38,r>.45?"rgba(92, 206, 204, 0.085)":"rgba(148, 126, 240, 0.11)"]];for(const[l,c,d,u]of n){const p=e.createRadialGradient(l,c,d*.08,l,c,d);p.addColorStop(0,u),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.fillRect(0,0,t*.66,a)}for(let l=0;l<3;l++){e.beginPath();const c=a*(.24+l*.26);for(let u=0;u<=t*.62;u+=22){const p=u/(t*.62),h=c+Math.sin(p*5.2+i*(.38+l*.11)+l*1.7)*(24+14*this.voiceLevel);u===0?e.moveTo(u,h):e.lineTo(u,h)}const d=e.createLinearGradient(0,0,t*.62,0);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(.35,r>.45?"rgba(244, 180, 122, 0.18)":"rgba(128, 212, 250, 0.18)"),d.addColorStop(.7,r>.45?"rgba(192, 114, 240, 0.14)":"rgba(148, 140, 245, 0.14)"),d.addColorStop(1,"rgba(0,0,0,0)"),e.strokeStyle=d,e.lineWidth=1.6,e.stroke()}e.restore()}drawDreamRainGlass(e,t,a){const i=this.elapsed,r=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));e.save(),e.beginPath(),e.rect(0,0,Math.floor(t*.64),a),e.clip(),this.drawDreamMotes(e,t,a,!1,.52),e.globalCompositeOperation="screen";const o=.9+.06*Math.sin(i*4.3)+.04*Math.sin(i*7.9+1.3),n=t*.14,l=a*.74,c=a*(.44+.06*this.voiceLevel)*o,d=e.createRadialGradient(n,l,a*.03,n,l,c);d.addColorStop(0,r>.35?`rgba(255, 196, 114, ${(.16*o*r).toFixed(3)})`:`rgba(142, 204, 244, ${(.11*o).toFixed(3)})`),d.addColorStop(.55,r>.35?`rgba(218, 124, 68, ${(.065*r).toFixed(3)})`:"rgba(92, 148, 212, 0.055)"),d.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=d,e.fillRect(0,0,t*.64,a);const u=e.createLinearGradient(0,0,t*.24,0);u.addColorStop(0,r>.35?"rgba(220, 198, 174, 0.085)":"rgba(164, 206, 236, 0.095)"),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect(0,0,t*.26,a);const p=r>.35?"#ffe7c2":"#c6ebff",h=r>.35?"rgba(255, 208, 142, 0.38)":"rgba(154, 220, 255, 0.42)";for(let m=0;m<32;m++){const v=this.motes[m],f=m%3===0?.03+v.x*.48:.02+Math.pow(v.x,1.7)*.24,g=(v.phase+i*(.028+.034*v.speed))%1,y=g*(a+90)-45,x=Math.sin(y*.022+v.phase*17)*4.5+Math.cos(y*.055+m)*1.6,w=f*t+x,k=1.4+v.size*1.45,T=Math.sin(g*Math.PI)*(1-Math.max(0,(f-.42)/.22));if(!(T<=.02)){e.strokeStyle=h,e.lineWidth=Math.max(.7,k*.36),e.globalAlpha=T*.32,e.beginPath(),e.moveTo(w,y-k*.6);for(let A=1;A<=5;A++){const b=y-A*(14+v.speed*10),S=f*t+Math.sin(b*.022+v.phase*17)*4.5+Math.cos(b*.055+m)*1.6;e.lineTo(S,b)}e.stroke(),e.globalAlpha=T*.28,e.fillStyle=p,e.beginPath(),e.ellipse(w,y,k*.82,k*1.18,0,0,j),e.fill(),e.globalAlpha=T*.72,e.fillStyle="#fff9ee",e.beginPath(),e.arc(w-k*.22,y-k*.35,Math.max(.65,k*.28),0,j),e.fill()}}for(let m=0;m<9;m++){const v=this.motes[40+m],f=t*(.04+v.x*.22),g=a*(.08+(v.phase+i*.008)%1*.54),y=a*(.014+.016*(v.size/2.6)),x=e.createRadialGradient(f,g,y*.1,f,g,y);x.addColorStop(0,r>.35?"rgba(255, 224, 174, 0.09)":"rgba(176, 228, 255, 0.09)"),x.addColorStop(.72,r>.35?"rgba(246, 174, 102, 0.06)":"rgba(128, 198, 245, 0.065)"),x.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.75+.25*Math.sin(i*.9+m*2.1),e.fillStyle=x,e.beginPath(),e.arc(f,g,y,0,j),e.fill()}e.restore()}drawSiblingQuantumRibbon(e,t,a){const i=this.elapsed,r=t*.305,o=a*.445,n=t*.438,l=a*.365,c=.5+.5*Math.sin(i*1.15);e.save(),e.globalCompositeOperation="screen";for(let m=0;m<2;m++){const v=Math.min(t,a)*(.085+m*.036+.008*c);e.strokeStyle=m===0?"rgba(116, 226, 192, 0.38)":"rgba(244, 188, 118, 0.22)",e.lineWidth=1.1,e.setLineDash(m===0?[6,8]:[2,6]),e.save(),e.translate(n,l),e.rotate(i*(m===0?.18:-.12)),e.beginPath(),e.arc(0,0,v,0,j),e.stroke(),e.restore()}e.setLineDash([]);for(let m=-1;m<=1;m++){e.beginPath();for(let f=0;f<=64;f++){const g=f/64,y=r+(n-r)*g,x=o+(l-o)*g-Math.sin(g*Math.PI)*a*.09,w=Math.sin(g*Math.PI),k=Math.sin(g*18-i*3.2+m*1.4)*(10+14*this.voiceLevel)*w,T=y-k*.42,A=x+k*.9;f===0?e.moveTo(T,A):e.lineTo(T,A)}const v=e.createLinearGradient(r,o,n,l);v.addColorStop(0,"rgba(255, 190, 112, 0.65)"),v.addColorStop(.5,"rgba(156, 232, 214, 0.48)"),v.addColorStop(1,"rgba(110, 224, 188, 0.72)"),e.strokeStyle=v,e.lineWidth=m===0?1.8:.9,e.stroke()}const d=i*.28%1,u=r+(n-r)*d,p=o+(l-o)*d-Math.sin(d*Math.PI)*a*.09,h=e.createRadialGradient(u,p,0,u,p,22);h.addColorStop(0,"rgba(220, 255, 242, 0.92)"),h.addColorStop(.45,"rgba(118, 226, 192, 0.34)"),h.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=h,e.beginPath(),e.arc(u,p,22,0,j),e.fill(),e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(146, 230, 206, 0.78)",e.textAlign="center",e.fillText("14.0 LIGHT-MIN · PHASE LOCK · 1419 ⇄ 1420",(r+n)*.5,Math.min(o,l)-a*.1),e.restore()}drawSiblingLightCone(e,t,a){const i=this.elapsed,r=t*.276,o=a*.528,n=t*.438,l=a*.378,c=Math.hypot(n-r,l-o),d=Math.atan2(l-o,n-r),u=1+this.voiceLevel*.4;e.save(),e.globalCompositeOperation="screen";for(let k=0;k<5;k++){const T=(i*.17+k/5)%1,A=Math.max(8,T*c*1.38),b=Math.sin(T*Math.PI)*.34*u;e.strokeStyle=`rgba(255, 198, 122, ${b.toFixed(3)})`,e.lineWidth=1.1,e.beginPath(),e.arc(r,o,A,0,j),e.stroke();const S=(i*.17+k/5+.5)%1,E=Math.max(8,S*c*1.38),P=Math.sin(S*Math.PI)*.36*u;e.strokeStyle=`rgba(116, 232, 200, ${P.toFixed(3)})`,e.lineWidth=1.1,e.beginPath(),e.arc(n,l,E,0,j),e.stroke()}const p=(r+n)*.5,h=(o+l)*.5,m=-Math.sin(d),v=Math.cos(d),f=c*.56,g=p+m*f,y=h+v*f,x=p-m*f,w=h-v*f;e.strokeStyle="rgba(154, 218, 240, 0.28)",e.lineWidth=1,e.setLineDash([4,6]),e.beginPath(),e.moveTo(r,o),e.lineTo(g,y),e.lineTo(n,l),e.lineTo(x,w),e.closePath(),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(220, 240, 248, 0.42)",e.lineWidth=1,e.beginPath(),e.moveTo(r,o),e.lineTo(n,l),e.stroke();for(let k=0;k<=14;k++){const T=k/14,A=r+(n-r)*T,b=o+(l-o)*T,S=k===0||k===7||k===14?8:3.5;e.strokeStyle=k<=7?"rgba(255, 206, 134, 0.62)":"rgba(122, 232, 202, 0.62)",e.beginPath(),e.moveTo(A-m*S,b-v*S),e.lineTo(A+m*S,b+v*S),e.stroke()}for(const k of[1,-1]){const T=(i*.21+(k<0?.5:0))%1,A=k>0?T:1-T,b=r+(n-r)*A,S=o+(l-o)*A,E=e.createRadialGradient(b,S,0,b,S,16);E.addColorStop(0,k>0?"rgba(255, 232, 182, 0.92)":"rgba(196, 255, 236, 0.92)"),E.addColorStop(.5,k>0?"rgba(244, 174, 96, 0.32)":"rgba(98, 224, 192, 0.34)"),E.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=E,e.beginPath(),e.arc(b,S,16,0,j),e.fill()}e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#02060d",e.shadowBlur=6,e.fillStyle="rgba(255, 212, 148, 0.86)",e.fillText("PROBE 1419 · t₀",r,o+a*.175),e.fillStyle="rgba(132, 234, 206, 0.88)",e.fillText("PROBE 1420 · t₀ − 14.0m",n,l-a*.088),e.fillStyle="rgba(182, 224, 246, 0.78)",e.fillText("MINKOWSKI CAUSAL CONE · Δs² = 0 · 2.52 × 10⁸ km",p,Math.max(o+a*.225,w+20)),e.restore()}drawDreamBotanicalFrame(e,t,a){const i=this.elapsed,r=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));e.save(),e.beginPath(),e.rect(0,0,Math.floor(t*.64),a),e.clip(),this.drawDreamMotes(e,t,a,!1,.42);const o=28,n=44,l=Math.floor(t*.6),c=r>.35?`rgba(244, 206, 146, ${(.18+.16*r).toFixed(3)})`:"rgba(164, 218, 250, 0.28)";e.strokeStyle=c,e.lineWidth=1;const d=22,u=[[o,n,1,1],[l,n,-1,1],[o,a-n,1,-1],[l,a-n,-1,-1]];for(const[h,m,v,f]of u)e.beginPath(),e.moveTo(h+v*d,m),e.lineTo(h,m),e.lineTo(h,m+f*d),e.stroke();e.globalCompositeOperation="screen";const p=[{ox:t*.015,oy:a*.88,ang:-1.16,len:a*.48,leaves:9},{ox:t*.04,oy:a*.14,ang:.42,len:a*.34,leaves:7},{ox:t*.008,oy:a*.54,ang:-.52,len:a*.3,leaves:6}];for(let h=0;h<p.length;h++){const m=p[h],v=Math.sin(i*.52+h*1.9)*.045;e.save(),e.translate(m.ox,m.oy),e.rotate(m.ang+v);const f=r>.35?`rgba(232, 192, 134, ${(.16+.12*r).toFixed(3)})`:"rgba(164, 218, 248, 0.22)";e.strokeStyle=f,e.lineWidth=1.1,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(m.len*.5,-14,m.len,0),e.stroke();for(let g=1;g<=m.leaves;g++){const y=g/(m.leaves+.6),x=m.len*y,w=-56*y*(1-y)*.5,k=(18+(1-Math.abs(y-.45))*22)*(.78+.22*r);for(const T of[-1,1]){e.save(),e.translate(x,w),e.rotate(T*(.55+.12*Math.sin(i*.8+g+h)));const A=e.createLinearGradient(0,0,k,0);A.addColorStop(0,r>.35?`rgba(250, 210, 146, ${(.13*r).toFixed(3)})`:"rgba(154, 216, 255, 0.14)"),A.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=A,e.strokeStyle=f,e.lineWidth=.7,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(k*.5,T*k*.28,k,0),e.quadraticCurveTo(k*.5,-T*k*.16,0,0),e.fill(),e.stroke(),e.restore()}}e.restore()}for(let h=0;h<26;h++){const m=this.motes[h+12],f=(h%3===0?.04+m.x*.54:.02+Math.pow(m.x,1.5)*.26)*t+Math.sin(i*(.45+m.speed*.35)+m.phase*14)*18,g=(m.phase+i*.018*(.6+m.speed))%1*a,y=.28+.72*Math.pow(.5+.5*Math.sin(i*(1.8+m.speed*1.4)+h*2.3),2),x=(5+m.size*8)*(.75+.35*y),w=e.createRadialGradient(f,g,0,f,g,x);r>.35?(w.addColorStop(0,`rgba(255, 240, 194, ${(.72*y*r).toFixed(3)})`),w.addColorStop(.35,`rgba(248, 188, 102, ${(.28*y*r).toFixed(3)})`)):(w.addColorStop(0,`rgba(220, 246, 255, ${(.68*y).toFixed(3)})`),w.addColorStop(.35,`rgba(132, 206, 250, ${(.24*y).toFixed(3)})`)),w.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=w,e.beginPath(),e.arc(f,g,x,0,j),e.fill()}e.restore()}drawOverseerZeissGlass(e,t,a){const i=t*.315,r=a*.475,o=Math.min(t*.24,a*.335),n=this.elapsed;e.save(),e.translate(i,r),e.strokeStyle="rgba(154, 214, 242, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,o,0,j),e.stroke(),e.save(),e.rotate(n*.035),e.strokeStyle="rgba(154, 214, 242, 0.34)",e.setLineDash([4,10]),e.beginPath(),e.arc(0,0,o*.84,0,j),e.stroke(),e.setLineDash([]),e.restore();for(let c=0;c<4;c++)e.save(),e.rotate(c*j/4),e.strokeStyle="rgba(154, 214, 242, 0.44)",e.lineWidth=1,e.beginPath(),e.moveTo(0,-o*.94),e.lineTo(0,-o*1.07),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.52)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,o*1.03,-.09,.09),e.stroke(),e.restore();e.strokeStyle="rgba(168, 222, 246, 0.22)",e.lineWidth=1;for(let c=0;c<72;c++){const d=c/72*j,u=c%6===0;e.save(),e.rotate(d),e.beginPath(),e.moveTo(0,-o*.99),e.lineTo(0,-o*(u?.94:.965)),e.stroke(),e.restore()}const l=.28+this.voiceLevel*.42;e.strokeStyle="rgba(130, 214, 244, 0.62)",e.lineWidth=1.8,e.beginPath(),e.arc(0,0,o*1.06,Math.PI*.5-l,Math.PI*.5+l),e.stroke(),e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(170, 222, 244, 0.76)",e.textAlign="center",e.fillText(`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`,0,o*.76),e.fillStyle="rgba(244, 183, 112, 0.64)",e.fillText("R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419",0,o*.83),e.restore()}drawOverseerHarmonicScope(e,t,a){const i=t*.315,r=a*.475,o=Math.min(t*.255,a*.36),n=this.elapsed,l=.32+this.voiceLevel*.68;e.save(),e.translate(i,r),e.globalCompositeOperation="screen";for(let d=0;d<6;d++){const u=(d/6+n*.045)%1,p=o*(.58+u*.56),h=Math.sin(u*Math.PI),m=d%3,v=m===0?`rgba(126, 222, 248, ${(.22*h*l).toFixed(3)})`:m===1?`rgba(244, 188, 122, ${(.18*h*l).toFixed(3)})`:`rgba(178, 138, 246, ${(.16*h*l).toFixed(3)})`;e.strokeStyle=v,e.lineWidth=1+h*.9,e.beginPath(),e.arc(0,0,p,0,j),e.stroke()}const c=(d,u,p,h,m,v)=>{e.beginPath();const f=180;for(let g=0;g<=f;g++){const y=g/f*j,x=o*h*(.94+.08*Math.sin(y*3+n*1.4)*l),w=Math.sin(d*y+n*.28+p)*x,k=Math.sin(u*y-n*.22)*x*.86;g===0?e.moveTo(w,k):e.lineTo(w,k)}e.strokeStyle=m,e.lineWidth=v,e.stroke()};e.save(),e.rotate(n*.04),c(3,2,n*.16,.88,`rgba(134, 224, 250, ${(.34+.24*this.voiceLevel).toFixed(3)})`,1.3),c(5,4,-n*.19+1.1,.96,`rgba(246, 192, 126, ${(.22+.18*this.voiceLevel).toFixed(3)})`,.95),e.restore(),e.save(),e.rotate(-n*.025);for(let d=0;d<48;d++){const u=d/48*j,p=.5+.5*Math.sin(u*6+n*1.8),h=o*(.025+p*(.045+.055*this.voiceLevel));e.strokeStyle=d%2===0?`rgba(148, 226, 250, ${(.28+.34*p).toFixed(3)})`:`rgba(196, 152, 248, ${(.22+.28*p).toFixed(3)})`,e.lineWidth=d%6===0?1.5:.9,e.beginPath(),e.moveTo(Math.cos(u)*o*1.02,Math.sin(u)*o*1.02),e.lineTo(Math.cos(u)*(o*1.02+h),Math.sin(u)*(o*1.02+h)),e.stroke()}e.restore(),e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(156, 226, 248, 0.84)",e.textAlign="center",e.fillText(`NEURAL-OPTIC INTERFEROMETER · ${this.overseerPhaseLabel}`,0,o*.94),e.fillStyle="rgba(202, 174, 248, 0.72)",e.fillText(`HARMONIC LOCK 3:2 · CARRIER ${(1419.4+this.voiceLevel*.8).toFixed(1)} THz`,0,o*1.01),e.restore()}drawTesseract(e,t,a){const i=Math.min(t*.24,a*.34),r=this.elapsed,o=.72+.07*Math.sin(r*1.4)+.2*this.voiceLevel,n=.19*Math.sin(r*.31),l=.16*Math.sin(r*.23+.7),c=.14*Math.sin(r*.37-.5),d=Math.sin(n),u=Math.cos(n),p=Math.sin(l),h=Math.cos(l),m=Math.sin(c),v=Math.cos(c),f=.51+.28*Math.sin(r*.16),g=Math.sin(f),y=Math.cos(f),x=this.projected;let w=0;for(let b=0;b<16;b++){const S=b&1?1:-1,E=b&2?1:-1,P=b&4?1:-1,F=b&8?1:-1,q=S*d+F*u,W=E*p+q*h,_=2/(2-(P*m+W*v)),O=(S*u-F*d)*_,z=(E*h-q*p)*_,R=(P*v-W*m)*_,V=R*y-O*g,Y=O*y+R*g,Z=(12*z-5*V)/13,ee=9-(5*z+12*V)/13,fe=1/(Math.hypot(Y,Z,ee)+ee);x[2*b]=Y*fe,x[2*b+1]=Z*fe,w+=((Y*Y+Z*Z)*fe*fe)**8}e.save(),e.translate(t*.315,a*.475),e.globalCompositeOperation="screen";const k=i*.86/w**(1/16),T=e.createRadialGradient(0,0,0,0,0,i*.85);T.addColorStop(0,"#b992ff"),T.addColorStop(.52,"#eeeaff"),T.addColorStop(1,"#a98bff");for(let b=0;b<3;b++){const S=b===2?8:0;e.beginPath();for(let E=S;E<S+8;E++)for(let P=b===0?8:1;P<=(b===0?8:4);P*=2){if(E&P)continue;const F=E|P;e.moveTo(x[E*2]*k,x[E*2+1]*k),e.lineTo(x[F*2]*k,x[F*2+1]*k)}e.strokeStyle=b===0?T:b===1?gt:ft,e.globalAlpha=o*.09,e.lineWidth=4,e.stroke(),e.globalAlpha=o*(b===0?.63:.94),e.lineWidth=b===0?.85:1.15,e.stroke()}const A=e.createRadialGradient(0,0,0,0,0,8);A.addColorStop(0,"#fff"),A.addColorStop(.25,"#d7efff66"),A.addColorStop(1,"#98caff00");for(let b=0;b<16;b++)e.save(),e.translate(x[b*2]*k,x[b*2+1]*k),e.fillStyle=A,e.fillRect(-8,-8,16,16),e.fillStyle=b<8?gt:ft,e.beginPath(),e.arc(0,0,1.9,0,j),e.fill(),e.restore();Ht(e,`4D TESSERACT PROJECTION · ${this.overseerPhaseLabel}`,0,i*.94,t*.54),e.restore()}drawOverseerOrrery(e,t,a){const i=t*.315,r=a*.475,o=Math.min(t*.25,a*.36),n=this.elapsed,l=1+this.voiceLevel*.35;e.save(),e.translate(i,r),e.globalCompositeOperation="screen";const c=[{rad:o*.54,tilt:-.22,speed:.38,color:gt,label:"SOL"},{rad:o*.72,tilt:.18,speed:-.24,color:ft,label:"α CENTAURI",dash:[6,8]},{rad:o*.88,tilt:-.08,speed:.15,color:gt,label:"10.0 LY SHELL"},{rad:o*1.04,tilt:.28,speed:-.11,color:"#9cf0d4",label:"1419 ⇄ 1420",dash:[3,6]}];for(let d=0;d<c.length;d++){const u=c[d];e.save(),e.rotate(u.tilt),e.strokeStyle=u.color,e.globalAlpha=.24+(d===2?.14:0),e.lineWidth=d===2?1.3:.9,u.dash&&e.setLineDash(u.dash),e.beginPath(),e.ellipse(0,0,u.rad,u.rad*(.48+d*.13),0,0,j),e.stroke(),e.setLineDash([]);const p=n*u.speed+d*1.7,h=Math.cos(p)*u.rad,m=Math.sin(p)*u.rad*(.48+d*.13),v=e.createRadialGradient(h,m,0,h,m,9*l);v.addColorStop(0,"#fff9ee"),v.addColorStop(.45,u.color),v.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.82,e.fillStyle=v,e.beginPath(),e.arc(h,m,9*l,0,j),e.fill(),e.globalAlpha=.62,e.font="500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=u.color,e.textAlign="left",e.fillText(u.label,h+9,m+3),e.restore()}e.strokeStyle="rgba(154, 214, 242, 0.34)",e.lineWidth=.9;for(let d=0;d<24;d++){const u=d/24*j;e.save(),e.rotate(u),e.beginPath(),e.moveTo(0,-o*1.07),e.lineTo(0,-o*(d%6===0?1.13:1.095)),e.stroke(),e.restore()}Ht(e,`EPHEMERIS ORRERY · 41,802 YR · ${this.overseerPhaseLabel}`,0,o*.96,t*.56),e.restore()}drawOverseerSeamInterferometer(e,t,a){const i=this.elapsed,r=t*.315,o=a*.5,n=Math.min(t*.28,a*.4),l=1+this.voiceLevel*.52;e.save(),e.translate(r,o),e.globalCompositeOperation="screen",e.strokeStyle="rgba(154, 218, 250, 0.30)",e.lineWidth=1,Ae(e,n*1.02),e.strokeStyle="rgba(248, 206, 146, 0.22)",Ae(e,n*.94);for(let h=0;h<72;h++){const m=h/72*j+i*.015,v=h%3===0,f=n*(v?.955:.985),g=n*1.02;e.strokeStyle=v?"rgba(255, 214, 152, 0.52)":"rgba(148, 216, 250, 0.28)",e.lineWidth=v?1.1:.7,e.beginPath(),e.moveTo(Math.cos(m)*f,Math.sin(m)*f),e.lineTo(Math.cos(m)*g,Math.sin(m)*g),e.stroke()}for(let h=0;h<5;h++){const m=(h-2)*(10+4*Math.sin(i*1.35+h*.8))*l,v=(.34-Math.abs(h-2)*.09)*Math.min(1.25,l);e.strokeStyle=h%2===0?`rgba(146, 224, 255, ${v.toFixed(3)})`:`rgba(255, 208, 138, ${v.toFixed(3)})`,e.lineWidth=h===2?1.2:.85,e.beginPath(),e.moveTo(-n*.88,m-n*.24),e.quadraticCurveTo(0,m*.35,n*.88,m+n*.24),e.stroke()}const c=i*.28-.6;e.strokeStyle="rgba(255, 214, 146, 0.78)",e.lineWidth=2,Ae(e,n*1.02,c-.16,c+.16);const d=Math.cos(c)*n*1.02,u=Math.sin(c)*n*1.02,p=e.createRadialGradient(d,u,0,d,u,14);p.addColorStop(0,"rgba(255, 244, 216, 0.92)"),p.addColorStop(.5,"rgba(136, 218, 255, 0.34)"),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.beginPath(),e.arc(d,u,14,0,j),e.fill(),Ht(e,`SEAM INTERFEROMETER · 41,802 YR · ${this.overseerPhaseLabel}`,0,n*1.12,t*.56),e.restore()}drawSkySpectralPrismScanner(e,t,a,i){this.drawSkyReticle(e,t,a,"sky_zeiss_brass_ticks");const r=1-Math.exp(-8*i);this.smoothPtrX+=(this.pointerX-this.smoothPtrX)*r,this.smoothPtrY+=(this.pointerY-this.smoothPtrY)*r;const o=this.elapsed,n=this.smoothPtrX*t,l=this.smoothPtrY*a,c=Math.min(t,a)*.135;e.save(),e.translate(n,l),e.globalCompositeOperation="screen",e.strokeStyle="rgba(154, 220, 252, 0.62)",e.lineWidth=1.15,Ae(e,c),e.strokeStyle="rgba(255, 214, 148, 0.38)",e.lineWidth=.8,Ae(e,c*1.14,o*.2,o*.2+1.4),Ae(e,c*1.14,o*.2+Math.PI,o*.2+Math.PI+1.4),e.save(),e.rotate(o*.14),e.strokeStyle="rgba(232, 246, 255, 0.56)",e.lineWidth=1,e.beginPath();for(let g=0;g<3;g++){const y=g/3*j-Math.PI/2,x=Math.cos(y)*c*.42,w=Math.sin(y)*c*.42;g===0?e.moveTo(x,w):e.lineTo(x,w)}e.closePath(),e.stroke(),e.restore();const d=c*1.85;for(const g of[-1,1]){const y=e.createLinearGradient(0,0,g*d,0);y.addColorStop(0,"rgba(255, 244, 220, 0.34)"),y.addColorStop(.24,"rgba(130, 186, 255, 0.26)"),y.addColorStop(.46,"rgba(98, 232, 198, 0.22)"),y.addColorStop(.68,"rgba(255, 206, 118, 0.22)"),y.addColorStop(.86,"rgba(242, 102, 128, 0.14)"),y.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=y,e.beginPath(),e.moveTo(g*c*.24,-4),e.lineTo(g*d,-c*.22),e.lineTo(g*d,c*.22),e.lineTo(g*c*.24,4),e.closePath(),e.fill()}const u=Math.min(220,c*2.35),p=9,h=-u*.5,m=c+16,v=e.createLinearGradient(h,0,h+u,0);v.addColorStop(0,"rgba(116, 86, 238, 0.85)"),v.addColorStop(.22,"rgba(72, 168, 255, 0.88)"),v.addColorStop(.45,"rgba(92, 234, 186, 0.88)"),v.addColorStop(.68,"rgba(255, 214, 110, 0.90)"),v.addColorStop(.88,"rgba(248, 108, 92, 0.86)"),v.addColorStop(1,"rgba(170, 56, 88, 0.72)"),e.globalCompositeOperation="source-over",e.fillStyle="rgba(6, 10, 18, 0.76)",e.fillRect(h-3,m-3,u+6,p+6),e.fillStyle=v,e.fillRect(h,m,u,p);const f=[.11,.21,.36,.58,.78,.91];e.fillStyle="rgba(4, 7, 14, 0.88)";for(const g of f){const y=h+u*((g+.015*Math.sin(o*.6+g*9))%1);e.fillRect(y,m,1.5,p)}e.strokeStyle="rgba(186, 228, 248, 0.46)",e.lineWidth=.8,e.strokeRect(h-3,m-3,u+6,p+6),Ht(e,"SPECTRAL GRATING · 400 nm — 1420 nm HI",0,m+p+15,u+40),e.restore()}drawSiblingGravitationalEcho(e,t,a){const i=this.elapsed,r=t*.276,o=a*.528,n=t*.438,l=a*.378,c=(r+n)*.5,d=(o+l)*.5,u=Math.hypot(n-r,l-o),p=Math.atan2(l-o,n-r),h=1+this.voiceLevel*.48;e.save(),e.globalCompositeOperation="screen",e.save(),e.translate(c,d),e.rotate(p);for(let g=0;g<6;g++){const y=(i*.14+g/6)%1,x=u*(.28+y*1.15),w=x*(.48+.16*Math.sin(i*.7+g)),k=Math.sin(y*Math.PI)*.28*h;e.strokeStyle=g%2===0?`rgba(255, 206, 134, ${k.toFixed(3)})`:`rgba(118, 232, 206, ${k.toFixed(3)})`,e.lineWidth=1.05,e.beginPath(),e.ellipse(0,0,x,w,0,0,j),e.stroke()}for(let g=0;g<3;g++){const y=2+g*1,x=(14+g*9)*(.75+.25*h);e.strokeStyle=g===0?"rgba(255, 214, 146, 0.52)":g===1?"rgba(116, 236, 204, 0.54)":"rgba(176, 218, 255, 0.34)",e.lineWidth=g===2?.9:1.3,e.beginPath();for(let w=0;w<=64;w++){const k=w/64,T=Math.sin(k*Math.PI),A=(k-.5)*u,b=Math.sin(k*j*y-i*(1.8+g*.45)+g*1.2)*x*T;w===0?e.moveTo(A,b):e.lineTo(A,b)}e.stroke()}e.restore();const m=Math.min(340,t*.34),v=t*.06,f=a*.8;e.strokeStyle="rgba(164, 214, 234, 0.26)",e.lineWidth=1,e.beginPath(),e.moveTo(v,f),e.lineTo(v+m,f),e.stroke();for(let g=0;g<2;g++){e.strokeStyle=g===0?"rgba(255, 208, 136, 0.72)":"rgba(116, 234, 204, 0.76)",e.lineWidth=1.25,e.beginPath();for(let y=0;y<=80;y++){const x=y/80,w=Math.sin(x*Math.PI),k=x*16-i*(g===0?3.2:-2.8),A=Math.sin(k)*Math.cos(k*.37+g*1.4)*16*w*h,b=v+x*m,S=f+A;y===0?e.moveTo(b,S):e.lineTo(b,S)}e.stroke()}e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(176, 224, 240, 0.78)",e.textAlign="left",e.fillText("1419 ↔ 1420 · GRAVITATIONAL PHASE ECHO · Δt = 14m 00s",v,f+26),e.restore()}drawSkyReticle(e,t,a,i){const r=t*.5,o=a*.5,n=Math.min(t,a)*.38,l=e.createRadialGradient(r,o,n*.65,r,o,Math.hypot(t,a)*.56);if(l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,i==="sky_solar_brass"?"rgba(14,8,3,0.62)":"rgba(2,6,14,0.58)"),e.fillStyle=l,e.fillRect(0,0,t,a),e.save(),e.translate(r,o),i==="sky_zeiss"||i==="sky_zeiss_brass_ticks"||i==="sky_zeiss_outer_ring"){if(e.strokeStyle="rgba(186, 218, 242, 0.28)",e.lineWidth=1,e.beginPath(),e.arc(0,0,n*.55,0,j),e.stroke(),e.setLineDash([2,8]),e.beginPath(),e.arc(0,0,n*.78,0,j),e.stroke(),e.setLineDash([]),e.fillStyle="#ebb062",e.beginPath(),e.arc(0,0,2.2,0,j),e.fill(),i==="sky_zeiss_brass_ticks"){e.strokeStyle="rgba(244, 183, 112, 0.85)",e.lineWidth=2;for(let c=0;c<4;c++)e.save(),e.rotate(c*j/4),e.beginPath(),e.moveTo(0,-n*.74),e.lineTo(0,-n*.85),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.34)",e.lineWidth=1,e.beginPath(),e.arc(0,0,10,0,j),e.stroke()}else if(i==="sky_zeiss_outer_ring"){e.strokeStyle="rgba(244, 183, 112, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,n*1.02,0,j),e.stroke(),e.fillStyle="#f4c486";for(let c=0;c<180;c++){const d=c/180*j,u=c%15===0,p=c%5===0,h=u?11:p?6:3;e.globalAlpha=u?.52:p?.28:.13,e.save(),e.rotate(d),e.fillRect(-.5,-n*1.02-h,u?1.3:.8,h),e.restore()}e.globalAlpha=1}}else if(i==="sky_solar_brass"){e.strokeStyle="rgba(255, 222, 172, 0.42)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,n,0,j),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.25)",e.beginPath(),e.arc(0,0,n*1.07,0,j),e.stroke(),e.fillStyle="#ffdfae";for(let c=0;c<180;c++){const d=c/180*j,u=c%15===0,p=c%5===0,h=u?15:p?9:4.5;e.globalAlpha=u?.85:p?.52:.24,e.save(),e.rotate(d),e.fillRect(-.7,-n*1.01-h,u?1.6:1,h),e.restore()}e.globalAlpha=.88,e.strokeStyle="#f4b770",e.lineWidth=2.4;for(let c=0;c<4;c++)e.save(),e.rotate(c*j/4),e.beginPath(),e.moveTo(0,-n*.94),e.lineTo(0,-n*1.12),e.stroke(),e.restore()}e.restore()}followPointer(e){const t=1-Math.exp(-5.5*e);this.smoothPtrX+=(this.pointerX-this.smoothPtrX)*t,this.smoothPtrY+=(this.pointerY-this.smoothPtrY)*t}drawEinsteinCross(e,t,a,i){this.followPointer(i);const r=t*this.smoothPtrX,o=a*this.smoothPtrY,n=Math.min(t,a)*.19,l=this.elapsed;e.save(),e.translate(r,o),e.globalCompositeOperation="screen",e.strokeStyle=ft,e.lineWidth=.9,e.globalAlpha=.35,Ae(e,n);for(let f=0;f<180;f++){const g=f%15===0,y=f%5===0;e.fillStyle=g?gt:ft,e.globalAlpha=g?.9:y?.55:.28,e.fillRect(-.5,n,g?1.4:.9,n*(g?.087:y?.053:.024)),e.rotate(j/180)}e.save(),e.rotate(.16+.08*Math.sin(l*.25));const c=n*.32,d=e.createLinearGradient(-c,0,c,0);d.addColorStop(0,gt),d.addColorStop(.5,ft),d.addColorStop(1,gt),e.strokeStyle=d,e.beginPath();for(let f=0;f<=128;f++){const g=f*j/128;e.lineTo(c*Math.cos(g)**3,c*Math.sin(g)**3)}e.closePath(),e.lineWidth=3.5,e.globalAlpha=.12,e.stroke(),e.lineWidth=1,e.globalAlpha=.86,e.stroke();const u=e.createLinearGradient(0,-n*.2,0,n*.2);u.addColorStop(0,"#9ccaff00"),u.addColorStop(.36,ft),u.addColorStop(.5,"#fffefa"),u.addColorStop(.64,gt),u.addColorStop(1,"#ffb18300");const p=e.createRadialGradient(0,0,0,0,0,n*.16);p.addColorStop(0,"#fff"),p.addColorStop(.12,"#fffae8"),p.addColorStop(.35,"#a3e6ff5e"),p.addColorStop(1,"#9cafff00");for(let f=0;f<4;f++){const g=n*(f%2?.59:.66),y=.4+.05*Math.sin(l*.75+f*1.5);e.strokeStyle=u,e.globalAlpha=.19,e.lineWidth=n*.075,Ae(e,g,-y,y),e.lineWidth=2,e.globalAlpha=.92,e.stroke(),e.globalAlpha=.38,e.lineWidth=.85,e.strokeStyle=f%2?ft:"#bc9aff",Ae(e,g+3.2,-y,y*.64),e.strokeStyle=gt,Ae(e,g-3.2,-y*.64,y),e.save(),e.translate(g,0),e.globalAlpha=1,e.fillStyle=p,e.fillRect(-n*.16,-n*.16,n*.32,n*.32),e.globalAlpha=.48,e.fillStyle="#fff",e.fillRect(-n*.105,-.5,n*.21,1),e.restore(),e.rotate(j/4)}e.restore();const h=Math.min(163,t*.47),m=Math.max(h,Math.min(t-h,r))-r,v=o+n*1.1+24>a?-n*1.1-10:n*1.1+18;Ht(e,"EINSTEIN CROSS CAUSTIC · θ_E = 1.42″ · QUAD-IMAGE LOCK",m,v,h*2),e.restore()}drawSkyMicrolensJwst(e,t,a,i){this.drawSkyReticle(e,t,a,"sky_zeiss_brass_ticks"),this.followPointer(i);const r=this.smoothPtrX*t,o=this.smoothPtrY*a,n=this.elapsed,l=Math.min(t,a)*.145;e.save(),e.translate(r,o),e.globalCompositeOperation="screen";const c=[[l*.96,"rgba(255, 168, 102, 0.34)",2.4],[l*1,"rgba(156, 226, 255, 0.56)",1.5],[l*1.04,"rgba(196, 134, 255, 0.32)",2.2]];for(const[p,h,m]of c)e.strokeStyle=h,e.lineWidth=m,e.beginPath(),e.arc(0,0,p+Math.sin(n*1.4+p*.04)*1.8,0,j),e.stroke();for(let p=0;p<2;p++){const h=n*.22+p*Math.PI+.5;e.strokeStyle=p===0?"rgba(255, 224, 166, 0.72)":"rgba(146, 226, 255, 0.68)",e.lineWidth=2.6,e.lineCap="round",e.beginPath(),e.arc(0,0,l*1.01,h-.36,h+.36),e.stroke()}e.lineCap="butt";const d=l*1.55;for(let p=0;p<6;p++){e.save(),e.rotate(p*Math.PI/3+n*.04);const h=e.createLinearGradient(-d,0,d,0);h.addColorStop(0,"rgba(120, 200, 255, 0)"),h.addColorStop(.32,"rgba(148, 220, 255, 0.26)"),h.addColorStop(.5,"rgba(255, 236, 198, 0.85)"),h.addColorStop(.68,"rgba(255, 178, 112, 0.26)"),h.addColorStop(1,"rgba(255, 160, 100, 0)"),e.strokeStyle=h,e.lineWidth=p%2===0?1.5:1,e.beginPath(),e.moveTo(-d,0),e.lineTo(d,0),e.stroke(),e.restore()}const u=e.createRadialGradient(0,0,0,0,0,26);u.addColorStop(0,"rgba(255, 248, 230, 0.85)"),u.addColorStop(.4,"rgba(156, 224, 255, 0.24)"),u.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=u,e.beginPath(),e.arc(0,0,26,0,j),e.fill(),e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(182, 228, 250, 0.78)",e.textAlign="center",e.fillText("θ_E = 1.42″ · LENSING FOCUS",0,l+18),e.restore()}drawInterferometer(e,t){const a=this.elapsed,i=1-this.warmth01,r=a*.065+.04*Math.sin(a*.86);e.globalCompositeOperation="screen";const o=e.createRadialGradient(0,0,t*.74,0,0,t*1.12);o.addColorStop(0,"#78caff00"),o.addColorStop(.7,"#73beff26"),o.addColorStop(.79,"#bfdeff40"),o.addColorStop(1,"#8799ff00"),e.fillStyle=o,e.fillRect(-t*1.12,-t*1.12,t*2.24,t*2.24);for(let n=0;n<16;n++){const l=(n/16+r)%1,c=Math.sin(l*Math.PI)**2,d=t*Math.sqrt(.48+.57*l);e.strokeStyle=n%2?gt:ft,e.globalAlpha=c*(n%2?.29:.48),e.lineWidth=n%2?.85:1.15,Ae(e,d),e.lineWidth=t*.016,e.globalAlpha*=.24,e.stroke()}e.globalAlpha=.72,e.strokeStyle=ft,e.lineWidth=1.25,Ae(e,t*1.03),e.globalAlpha=.32,e.lineWidth=.8,Ae(e,t*1.075);for(let n=0;n<2;n++){e.save(),e.rotate(n*j/4);const l=n?gt:ft;e.fillStyle=l,e.globalAlpha=.34,e.fillRect(-t*1.05,-.5,2.1*t,1),e.strokeStyle=l;for(let c=0;c<2;c++){e.rotate(Math.PI),e.lineWidth=2.2,e.globalAlpha=.9,Ae(e,t*1.05,-.055,.055);const d=(a*.24+n*.25)%1;e.globalAlpha=Math.sin(d*Math.PI)*.84,e.fillRect(t*d,-1,t*.05,2)}e.restore()}e.fillStyle="#e0f9ff";for(let n=0;n<60;n++){const l=this.motes[n],c=(.5+.5*Math.sin(a*l.speed*1.8+j*l.phase))**4,d=t*(.005+.014*i)*l.size*(.6+c);e.save(),e.rotate((n+l.x)*j/60),e.translate(0,t*(1.025+.05*l.phase)),e.globalAlpha=(.24+.74*i)*(.28+.72*c),e.beginPath();for(let u=0;u<12;u++){const p=d*(u%2?.13:u%6?.58:1);e.lineTo(Math.cos(u*j/12)*p,Math.sin(u*j/12)*p)}e.fill(),e.restore()}Ht(e,"MICHELSON CRYO-INTERFEROMETER · Δφ LOCK · SMACS 0723",0,t*1.17,this.width*.7)}drawSkyAstrolabe(e,t,a,i){const r=this.elapsed,o=1-Math.exp(-8*i);this.smoothPtrX+=(this.pointerX-this.smoothPtrX)*o,this.smoothPtrY+=(this.pointerY-this.smoothPtrY)*o;const n=t*.5,l=a*.5,c=Math.min(t,a)*.42,d=this.smoothPtrX*t,u=this.smoothPtrY*a,p=e.createRadialGradient(n,l,c*.7,n,l,Math.hypot(t,a)*.56);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(1,"rgba(2, 6, 14, 0.54)"),e.fillStyle=p,e.fillRect(0,0,t,a),e.save(),e.translate(n,l),e.globalCompositeOperation="screen",e.strokeStyle="rgba(244, 196, 128, 0.34)",e.lineWidth=1.1,Ae(e,c),e.strokeStyle="rgba(154, 214, 242, 0.24)",Ae(e,c*.94);for(let m=0;m<72;m++){const v=m/72*j,f=m%3===0;e.save(),e.rotate(v),e.strokeStyle=f?"rgba(244, 196, 128, 0.58)":"rgba(154, 214, 242, 0.24)",e.lineWidth=f?1.2:.7,e.beginPath(),e.moveTo(0,-c*.94),e.lineTo(0,-c*(f?1.03:.99)),e.stroke(),e.restore()}e.save(),e.rotate(r*.032),e.strokeStyle="rgba(246, 194, 118, 0.42)",e.lineWidth=1.4,e.beginPath(),e.arc(c*.14,-c*.08,c*.64,0,j),e.stroke(),e.strokeStyle="rgba(140, 216, 248, 0.28)",e.setLineDash([4,8]),e.beginPath(),e.arc(-c*.12,c*.1,c*.48,0,j),e.stroke(),e.setLineDash([]);for(let m=-2;m<=2;m++)e.strokeStyle="rgba(162, 216, 244, 0.14)",e.lineWidth=.85,e.beginPath(),e.ellipse(0,0,c*.92,Math.max(12,c*(.18+Math.abs(m)*.19)),m*Math.PI/9,0,j),e.stroke();const h=[];for(let m=0;m<14;m++){const v=this.motes[m*3],f=m/14*j+v.phase*.45,g=c*(.24+.62*v.x),y=Math.cos(f)*g,x=Math.sin(f)*g;h.push([y,x]);const w=n+y*Math.cos(r*.032)-x*Math.sin(r*.032),k=l+y*Math.sin(r*.032)+x*Math.cos(r*.032),T=Math.max(0,1-Math.hypot(w-d,k-u)/(c*.72)),A=e.createRadialGradient(y,x,0,y,x,7+T*10);A.addColorStop(0,T>.2?"rgba(255, 232, 178, 0.92)":"rgba(182, 230, 255, 0.68)"),A.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=A,e.beginPath(),e.arc(y,x,7+T*10,0,j),e.fill()}for(let m=0;m<h.length;m++){const[v,f]=h[m],[g,y]=h[(m+1)%h.length];e.strokeStyle=m%2===0?"rgba(244, 198, 128, 0.22)":"rgba(136, 214, 248, 0.20)",e.lineWidth=.85,e.beginPath(),e.moveTo(v,f),e.lineTo(g,y),e.stroke()}e.restore(),Ht(e,"CELESTIAL ASTROLABE RETE · EPOCH J43828 · RA / DEC LOCK",0,-c*.84,t*.62),e.restore()}drawPulsarRipples(e,t){const a=this.elapsed,i=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),r=i>.35?"rgba(244, 176, 108, 0.38)":"rgba(126, 216, 255, 0.42)";e.save(),e.globalCompositeOperation="screen";for(let o=0;o<4;o++){const n=(a*.26+o*.25)%1,l=t*(.98+n*.28),c=.055*Math.sin(a*2.2+o*1.5),d=Math.sin(n*Math.PI)*.55;e.save(),e.rotate(a*.12+o*.4),e.scale(1+c,1-c),e.strokeStyle=r,e.globalAlpha=d,e.lineWidth=1.3,Ae(e,l),e.restore()}e.save(),e.rotate(a*.42);for(let o=0;o<2;o++){e.rotate(Math.PI);for(const[n,l]of[[.24,.28],[.14,.48],[.06,.75]]){const c=e.createRadialGradient(0,0,t*.98,0,0,t*1.36);c.addColorStop(0,i>.35?`rgba(255, 212, 142, ${(.34*l).toFixed(3)})`:`rgba(146, 228, 255, ${(.36*l).toFixed(3)})`),c.addColorStop(.55,`rgba(176, 148, 255, ${(.14*l).toFixed(3)})`),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.beginPath(),e.arc(0,0,t*1.36,-n,n),e.arc(0,0,t*1.01,n,-n,!0),e.closePath(),e.fill()}}e.restore(),e.strokeStyle="rgba(196, 228, 248, 0.46)",e.lineWidth=1.2,Ae(e,t*1.03),e.strokeStyle=i>.35?"#ffc478":"#94e2ff",e.lineWidth=3,e.lineCap="round",Ae(e,t*1.09,-Math.PI/2,-Math.PI/2+j*this.lockProgress),e.lineCap="butt";for(let o=0;o<36;o++){const n=o/36*j,l=Math.pow(.5+.5*Math.cos(n-a*.42*2),8);e.save(),e.rotate(n),e.fillStyle=l>.4?"#fff4d8":"rgba(164, 218, 246, 0.55)",e.globalAlpha=.25+.72*l,e.fillRect(-.8,-t*1.06,1.6,5+l*8),e.restore()}e.restore(),Ht(e,"PULSAR SYNCHROTRON · QUADRUPOLE GW STRAIN h₊ / hₓ · SMACS 0723",0,t*1.18,this.width*.72)}drawInstrumentPlate(e,t,a,i){const r=t*.62,o=a*.5,n=Math.min(t*.32,a*.4),l=this.elapsed;e.fillStyle="#04070d",e.fillRect(0,0,t,a),e.save(),e.translate(r,o),e.save(),e.beginPath(),e.arc(0,0,n,0,j),e.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&e.drawImage(this.smacsImg,-n*1.08,-n*1.08,n*2.16,n*2.16),i!=="instrument_quantum_interferometer"&&(e.strokeStyle=i==="instrument_solar_brass"?"rgba(244, 196, 128, 0.52)":"rgba(186, 222, 246, 0.46)",e.lineWidth=1.4,Ae(e,n*.72),Ae(e,n*.42));const c=e.createRadialGradient(0,0,n*.62,0,0,n*1.02);if(c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(2,6,12,0.78)"),e.fillStyle=c,e.fillRect(-n,-n,n*2,n*2),e.restore(),i==="instrument_quantum_interferometer")this.drawInterferometer(e,n);else if(i==="instrument_pulsar_ripples")this.drawPulsarRipples(e,n);else if(i==="instrument_zeiss")e.strokeStyle="rgba(200, 224, 244, 0.42)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,n*1.03,0,j),e.stroke(),e.strokeStyle="rgba(235, 176, 98, 0.78)",e.lineWidth=2.2,e.setLineDash([42,16,10,18]),e.save(),e.rotate(l*.06),e.beginPath(),e.arc(0,0,n*1.08,0,j),e.stroke(),e.restore(),e.setLineDash([]);else if(i==="instrument_zeiss_brass_arc"){e.strokeStyle="rgba(196, 226, 246, 0.45)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,n*1.025,0,j),e.stroke(),e.strokeStyle="rgba(196, 226, 246, 0.24)",e.setLineDash([28,12,8,14]),e.save(),e.rotate(l*.05),e.beginPath(),e.arc(0,0,n*1.065,0,j),e.stroke(),e.restore(),e.setLineDash([]),e.strokeStyle="rgba(196, 226, 246, 0.5)",e.lineWidth=1;for(let d=0;d<4;d++)e.save(),e.rotate(d*j/4),e.beginPath(),e.moveTo(0,-n*.99),e.lineTo(0,-n*1.13),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.18)",e.lineWidth=2.6,e.beginPath(),e.arc(0,0,n*1.11,0,j),e.stroke(),e.strokeStyle="#ffbe70",e.lineWidth=3.4,e.lineCap="round",e.beginPath(),e.arc(0,0,n*1.11,-Math.PI/2,-Math.PI/2+j*this.lockProgress),e.stroke(),e.lineCap="butt"}else if(i==="instrument_cryo_frost"){const d=1-this.warmth01,u=1+.014*Math.sin(l*.85);e.save(),e.globalCompositeOperation="screen";const p=e.createRadialGradient(0,0,n*.92,0,0,n*1.24*u);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.45,d>.35?"rgba(130, 214, 255, 0.32)":"rgba(244, 186, 118, 0.24)"),p.addColorStop(.68,"rgba(196, 152, 255, 0.16)"),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.beginPath(),e.arc(0,0,n*1.24*u,0,j),e.fill();const h=e.createRadialGradient(0,0,n*(1.02-.24*d),0,0,n*1.04);h.addColorStop(0,"rgba(180, 232, 255, 0)"),h.addColorStop(.62,`rgba(148, 214, 252, ${(.04+.14*d).toFixed(3)})`),h.addColorStop(1,`rgba(214, 244, 255, ${(.14+.34*d).toFixed(3)})`),e.fillStyle=h,e.beginPath(),e.arc(0,0,n*1.03,0,j),e.fill();const m=72,v=n*(.03+.22*d);for(let f=0;f<m;f++){const g=Math.sin(f*12.9898)*43758.5453,y=g-Math.floor(g),x=f/m*j+(y-.5)*.06,w=v*(.28+.72*Math.pow(y,1.4)),k=(y-.5)*w*.38;e.save(),e.rotate(x);const T=(.14+.42*d)*(.45+.55*y);if(e.strokeStyle=d>.3?`rgba(196, 238, 255, ${T.toFixed(3)})`:`rgba(248, 212, 162, ${(T*.75).toFixed(3)})`,e.lineWidth=f%4===0?1.15:.65,e.beginPath(),e.moveTo(0,-n*1.015),e.quadraticCurveTo(k,-n*1.015+w*.52,k*.6,-n*1.015+w),e.stroke(),d>.22&&w>n*.065){e.lineWidth=.55;for(let A=1;A<=3;A++){const b=A*.24,S=-n*1.015+w*b,E=k*b,P=w*(.34-A*.075);e.beginPath(),e.moveTo(E,S),e.lineTo(E+P*.72,S+P*.68),e.moveTo(E,S),e.lineTo(E-P*.72,S+P*.68),e.stroke()}}e.restore()}for(const f of[-1,1]){const g=f*n*1.09*u,y=e.createRadialGradient(g,0,0,g,0,n*.22);y.addColorStop(0,d>.35?"rgba(196, 240, 255, 0.72)":"rgba(255, 214, 152, 0.52)"),y.addColorStop(.5,"rgba(164, 134, 255, 0.16)"),y.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=y,e.beginPath(),e.arc(g,0,n*.22,0,j),e.fill()}e.restore(),e.strokeStyle=d>.35?"rgba(162, 224, 255, 0.72)":"rgba(244, 194, 128, 0.76)",e.lineWidth=2.4,e.beginPath(),e.arc(0,0,n*1.04,0,j),e.stroke()}else{e.strokeStyle="rgba(255, 226, 184, 0.56)",e.lineWidth=1.6,e.beginPath(),e.arc(0,0,n*1.02,0,j),e.stroke(),e.strokeStyle="rgba(255, 218, 172, 0.28)",e.beginPath(),e.arc(0,0,n*1.11,0,j),e.stroke(),e.fillStyle="#ffeacb";for(let d=0;d<180;d++)e.save(),e.rotate(d/180*j),e.globalAlpha=d%15===0?.92:d%5===0?.58:.26,e.fillRect(-.8,n*1.03,d%15===0?1.8:1.1,d%15===0?18:d%5===0?10:5),e.restore();e.globalAlpha=1,e.strokeStyle="#ffbe70",e.lineWidth=4,e.beginPath(),e.arc(0,0,n*1.11,-Math.PI/2,-Math.PI/2+j*this.lockProgress),e.stroke()}e.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),window.removeEventListener("pointermove",this.onPointerMoveBound),this.canvas.remove()}}class S0{constructor(e,t){this.host=e,this.cb=t,this.hudEl=document.createElement("aside"),this.hudEl.className="vs-dream-gameplay-hud",this.hudEl.hidden=!0,this.hudEl.innerHTML=`
      <div class="vs-dg-top">
        <span class="vs-dg-tag" data-dg-mode>DREAM GAMEPLAY PROTOTYPE</span>
        <span class="vs-dg-era" data-dg-era>STABLE ERA</span>
      </div>
      <div class="vs-dg-row">
        <strong data-dg-prog>0 / 4 ATTUNED</strong>
        <button type="button" class="vs-btn vs-dg-act" data-dg-pulse>◎ Pulse [Space]</button>
        <button type="button" class="vs-btn vs-dg-act" data-dg-attune>✦ Hold Attune [E]</button>
      </div>
      <div class="vs-dg-meter"><i data-dg-bar style="width:0%"></i></div>
      <p class="vs-dg-cue" data-dg-cue>Walk near any glowing shrine and hold [E] to attune a memory fragment.</p>
    `,this.host.appendChild(this.hudEl),this.modeLabelEl=this.hudEl.querySelector("[data-dg-mode]"),this.eraBadgeEl=this.hudEl.querySelector("[data-dg-era]"),this.progressEl=this.hudEl.querySelector("[data-dg-prog]"),this.barFillEl=this.hudEl.querySelector("[data-dg-bar]"),this.cueEl=this.hudEl.querySelector("[data-dg-cue]"),this.hudEl.querySelector("[data-dg-pulse]").onclick=()=>this.fireAnchorPulse(),this.hudEl.querySelector("[data-dg-attune]").addEventListener("pointerdown",()=>{this.holdingAttune=!0}),window.addEventListener("pointerup",()=>{this.holdingAttune=!1}),this.onKeyDownBound=i=>{this.mode==="off"||i.target instanceof HTMLInputElement||i.target instanceof HTMLTextAreaElement||(i.code==="KeyE"?this.holdingAttune=!0:i.code==="Space"&&!i.repeat&&(i.preventDefault(),this.fireAnchorPulse()))},this.onKeyUpBound=i=>{i.code==="KeyE"&&(this.holdingAttune=!1)},window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound)}hudEl;modeLabelEl;progressEl;barFillEl;cueEl;eraBadgeEl;mode="off";holdingAttune=!1;attuneHold=0;attunedIds=new Set;nearLandmark=null;nearDist=99;eraElapsed=0;anchorStability=1;rafId=0;lastMs=0;disposed=!1;onKeyDownBound;onKeyUpBound;setMode(e){if(this.mode=e,this.attunedIds.clear(),this.attuneHold=0,this.eraElapsed=0,this.anchorStability=1,this.hudEl.hidden=e==="off",e==="off"){cancelAnimationFrame(this.rafId),this.cb.setTimeScale(1);return}this.modeLabelEl.textContent=e==="attunement"?"PLAYABLE PROTOTYPE · MEMORY ATTUNEMENT":"PLAYABLE PROTOTYPE · THREE-SUN CHAOTIC ERA",this.syncUi(),this.lastMs=performance.now(),cancelAnimationFrame(this.rafId),this.loop(this.lastMs)}getMode(){return this.mode}onLandmarkProximity(e,t){this.nearLandmark=e,this.nearDist=t}onEchoTriggered(e){this.mode!=="off"&&(this.attunedIds.has(e.id)||(this.attunedIds.add(e.id),this.cb.triggerPulse(),this.cueEl.textContent=`Echo captured: "${e.title}" — water pulse rippling outward.`,this.syncUi()))}fireAnchorPulse(){this.cb.triggerPulse(),this.mode==="chaotic_era"&&(this.anchorStability=Math.min(1,this.anchorStability+.36),this.cueEl.textContent="Dimensional Anchor pulsed — horizon stabilized against Chaotic Era drift.")}loop=e=>{if(this.disposed||this.mode==="off")return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));if(this.lastMs=e,this.mode==="attunement"){const a=this.nearLandmark&&this.nearDist<6.4&&!this.attunedIds.has(this.nearLandmark.id);a&&this.holdingAttune?(this.attuneHold=Math.min(1,this.attuneHold+t*.9),this.attuneHold>=1&&(this.attunedIds.add(this.nearLandmark.id),this.attuneHold=0,this.cb.triggerPulse(),this.cueEl.textContent=`Attuned ${this.nearLandmark.label}! Memory resonance locked (${this.attunedIds.size}/4).`)):(this.attuneHold=Math.max(0,this.attuneHold-t*1.6),a?this.cueEl.textContent=`Near ${this.nearLandmark.label} (${this.nearDist.toFixed(1)}m) — hold [E] or Attune button!`:this.attunedIds.size>=4?this.cueEl.textContent="All 4 Sanctuary Memories Attuned — Threshold fully awakened.":this.cueEl.textContent="Explore shrines & floating echoes (WASD / Auto-Glide). Press [Space] to send sonar ripples."),this.syncUi()}else if(this.mode==="chaotic_era"){this.eraElapsed+=t;const i=Math.sin(this.eraElapsed*.32)<-.15,r=this.nearLandmark!==null&&this.nearDist<6;i&&!r?this.anchorStability=Math.max(.15,this.anchorStability-t*.14):this.anchorStability=Math.min(1,this.anchorStability+t*(r?.24:.08));const o=Math.round(24+this.anchorStability*66);Math.abs(o-this.cb.getWarmth())>=2&&this.cb.setWarmth(o),this.cb.setTimeScale(i?1.85:.85),this.eraBadgeEl.textContent=i?"⚡ CHAOTIC SYZYGY":"☀ STABLE ERA",this.eraBadgeEl.dataset.state=i?"chaotic":"stable",this.cueEl.textContent=i?r?`Sheltered inside ${this.nearLandmark.label} — Warmth holding during Chaotic Syzygy.`:"CHAOTIC ERA: Sky accelerating & Warmth dropping! Press [Space] to Anchor or shelter at a shrine!":"STABLE ERA: Three suns in calm alignment — explore the mirror water & attune echoes.",this.syncUi()}};syncUi(){if(this.mode==="attunement"){const e=Math.min(4,this.attunedIds.size);this.eraBadgeEl.textContent=e>=4?"✦ SANCTUARY COMPLETE":"◎ RESONANCE WALK",this.eraBadgeEl.dataset.state=e>=4?"stable":"calm",this.progressEl.textContent=this.attuneHold>.02?`ATTUNING ${Math.round(this.attuneHold*100)}%`:`${e} / 4 MEMORIES ATTUNED`,this.barFillEl.style.width=`${Math.round((this.attuneHold>.02?this.attuneHold:e/4)*100)}%`}else this.mode==="chaotic_era"&&(this.progressEl.textContent=`ANCHOR STABILITY ${Math.round(this.anchorStability*100)}%`,this.barFillEl.style.width=`${Math.round(this.anchorStability*100)}%`)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),this.hudEl.remove()}}const Ni=[{id:"love",label:"★ Love"},{id:"keep",label:"✓ Keep"},{id:"tweak",label:"~ Tweak"},{id:"cut",label:"✕ Cut"}];class M0{constructor(e,t){this.concepts=e,this.cb=t,this.el=document.createElement("section"),this.el.className="df-guided-bar",this.el.hidden=!0,document.body.appendChild(this.el)}el;conceptIdx=0;stepIdx=0;open=!1;detailsOpen=!1;controlsVisible=!1;isOpen(){return this.open}start(e,t=0){if(e){const i=this.concepts.findIndex(r=>r.id===e);i>=0&&(this.conceptIdx=i)}const a=this.concepts[this.conceptIdx];this.stepIdx=Math.max(0,Math.min(a.steps.length-1,t)),this.open=!0,this.el.hidden=!1,this.applyCurrent()}close(){this.open=!1,this.el.hidden=!0,this.cb.onClose?.()}toggle(){this.open?this.close():this.start()}applyCurrent(){const e=this.concepts[this.conceptIdx],t=e.steps[this.stepIdx];this.cb.onApplyStep(e.id,t.id),this.render()}render(){const e=this.concepts[this.conceptIdx],t=e.steps[this.stepIdx],a=Tr(),i=a.conceptSummaries[e.id],r=a.aspectNotes[`${e.id}::${t.id}`],o=new Set(r?.tags??[]);this.el.innerHTML=`
      <div class="df-guided-row">
        <div class="df-guided-concepts">
          ${this.concepts.map((n,l)=>`<button type="button" class="df-btn" data-g-concept="${l}" aria-pressed="${l===this.conceptIdx}">${n.badge} · ${n.name}</button>`).join("")}
        </div>
        <div style="display:flex;gap:5px;align-items:center">
          <button type="button" class="df-btn" data-g-ctrl aria-pressed="${this.controlsVisible}" title="Toggle full Studio controls rail">⚙ Controls</button>
          <button type="button" class="df-btn" data-g-more aria-pressed="${this.detailsOpen}" title="Expand quick tags &amp; overall concept rating">${this.detailsOpen?"▾ Hide Tags":"▸ Tags & Concept"}</button>
          <button type="button" class="df-btn is-primary" data-g-export>📋 Export</button>
          <button type="button" class="df-btn" data-g-close>✕ Exit</button>
        </div>
      </div>
      <div class="df-guided-row">
        <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap">
          <button type="button" class="df-btn" data-g-prev>←</button>
          <strong style="font:600 11px ui-monospace,monospace;color:#f6cb86">C${this.conceptIdx+1}/${this.concepts.length} · ${this.stepIdx+1}/${e.steps.length} ${t.label.toUpperCase()}</strong>
          <button type="button" class="df-btn is-primary" data-g-next>${this.stepIdx<e.steps.length-1?"Next →":this.conceptIdx<this.concepts.length-1?"Next Concept →":"Export ✓"}</button>
          ${t.minigameLink?`<a class="df-btn is-primary" href="${t.minigameLink}">Open Minigames ↗</a>`:""}
        </div>
        <div class="df-verdicts">
          ${Ni.map(n=>`<button type="button" class="df-btn" data-g-av="${n.id}" data-v="${n.id}" aria-pressed="${r?.verdict===n.id}">${n.label}</button>`).join("")}
        </div>
        <input class="df-guided-input" data-g-anote value="${ys(r?.note??"")}" placeholder="${ys(t.lookFor)}" />
      </div>
      <div class="df-guided-extras" ${this.detailsOpen?"":"hidden"}>
        <div class="df-guided-row">
          <div class="df-tags">
            ${Pr.map(n=>`<button type="button" class="df-btn" data-g-tag="${n}" aria-pressed="${o.has(n)}">${n}</button>`).join("")}
          </div>
        </div>
        <div class="df-guided-row" style="border-top:1px solid rgba(182,218,254,0.12);padding-top:6px">
          <div class="df-verdicts">
            <span style="font:600 9.5px ui-monospace,monospace;color:#efbd7c;align-self:center;margin-right:2px">OVERALL ${e.badge}:</span>
            ${Ni.map(n=>`<button type="button" class="df-btn" data-g-cv="${n.id}" data-v="${n.id}" aria-pressed="${i?.verdict===n.id}">${n.label}</button>`).join("")}
          </div>
          <input class="df-guided-input" data-g-cnote value="${ys(i?.note??"")}" placeholder="Overall take on ${ys(e.name)}..." />
        </div>
      </div>
    `,this.el.querySelectorAll("[data-g-concept]").forEach(n=>{n.onclick=()=>{this.conceptIdx=Number(n.dataset.gConcept),this.stepIdx=0,this.applyCurrent()}}),this.el.querySelector("[data-g-ctrl]").onclick=()=>{this.controlsVisible=this.cb.onToggleControls?this.cb.onToggleControls():!this.controlsVisible,this.render()},this.el.querySelector("[data-g-more]").onclick=()=>{this.detailsOpen=!this.detailsOpen,this.render()},this.el.querySelector("[data-g-close]").onclick=()=>this.close(),this.el.querySelector("[data-g-export]").onclick=()=>this.cb.onOpenExportDrawer(),this.el.querySelector("[data-g-prev]").onclick=()=>{this.stepIdx>0?this.stepIdx-=1:this.conceptIdx>0&&(this.conceptIdx-=1,this.stepIdx=this.concepts[this.conceptIdx].steps.length-1),this.applyCurrent()},this.el.querySelector("[data-g-next]").onclick=()=>{this.stepIdx<e.steps.length-1?(this.stepIdx+=1,this.applyCurrent()):this.conceptIdx<this.concepts.length-1?(this.conceptIdx+=1,this.stepIdx=0,this.applyCurrent()):this.cb.onOpenExportDrawer()},this.el.querySelectorAll("[data-g-av]").forEach(n=>{n.onclick=()=>{Us(e.id,t.id,t.label,{verdict:n.dataset.gAv,deepLink:this.cb.getCurrentDeepLink()}),this.cb.onFeedbackUpdated(),this.render()}}),this.el.querySelectorAll("[data-g-tag]").forEach(n=>{n.onclick=()=>{const l=n.dataset.gTag;o.has(l)?o.delete(l):o.add(l),Us(e.id,t.id,t.label,{tags:Array.from(o),deepLink:this.cb.getCurrentDeepLink()}),this.cb.onFeedbackUpdated(),this.render()}}),this.el.querySelector("[data-g-anote]").oninput=n=>{Us(e.id,t.id,t.label,{note:n.target.value,deepLink:this.cb.getCurrentDeepLink()}),this.cb.onFeedbackUpdated()},this.el.querySelectorAll("[data-g-cv]").forEach(n=>{n.onclick=()=>{Fi(e.id,e.name,{verdict:n.dataset.gCv}),this.cb.onFeedbackUpdated(),this.render()}}),this.el.querySelector("[data-g-cnote]").oninput=n=>{Fi(e.id,e.name,{note:n.target.value}),this.cb.onFeedbackUpdated()}}dispose(){this.el.remove()}}function ys(s){return s.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const C0={phantom_spouse:{speaker:"ACROSS THE TABLE",subtitle:"SUNDAY KITCHEN · SHIFT 1 MEMORY",lines:["You’re up early. Did they move the appointment? I thought it was Friday.","I left your shirt on the back of the chair. Still warm from the iron, if you hurry."],askChoices:["“What else is on the list for today?”","“Did it rain last night?”"],forwardChoices:["“It’s today. This morning. I didn’t want to wake you.”","“Still Friday in here, then. I’ll take it.”"],pruneChoice:"Release this room permanently · −18% Max Warmth"},phantom_upload_witness:{speaker:"INTAKE ASSISTANT",subtitle:"UPLOAD CLINIC · CALIBRATION DESK",lines:["Easy. Don’t sit up yet. Let your eyes adjust to the fluorescent strip.","We’ll run one warm-to-cold warmth check across the glass before we seal the session."],askChoices:["“How many copies are already out there?”","“Does the original remember this room?”"],forwardChoices:["“I’m steady. Start the calibration sweep.”"]},phantom_younger_self:{speaker:"IN THE GLASS",subtitle:"STEAMED BATHROOM MIRROR · AGE 22",lines:["The hot tap still knocks twice before it clears. You keep forgetting to tighten the watch strap.","Wipe the center once—not the whole mirror. Never clears the eyes anyway."],askChoices:["“Why are we keeping the old watch?”"],forwardChoices:["“Leave the steam on the glass. I remember enough.”"],pruneChoice:"Let the mirror go · −18% Max Warmth"}};function Gi(s=28){return`<div class="vs-wave-bars" aria-hidden="true">${Array.from({length:s},(e,t)=>`<i style="--bar-h:${18+Math.round(Math.abs(Math.sin(t*.65))*74)}%;--bar-delay:${t*45%900}ms"></i>`).join("")}</div>`}function T0(s){const{stageId:e,variant:t,humanityPct:a,personaId:i,voicePulse:r}=s;if(e==="title")return t==="0"?`
        <div class="vs-title-original">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-orig-cta">OPEN APERTURE</div>
          <div class="vs-orig-sub">NEW RUN &nbsp; · &nbsp; SETTINGS</div>
        </div>
      `:t==="c"||t==="d"||t==="e"||t==="f"||t==="g"||t==="h"?`
        <div class="vs-title-original is-zeiss-left">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-hybrid-sub">${t==="c"?"10.0 LY SURVEY SHELL &nbsp; · &nbsp; ZEISS APERTURE ONLINE":t==="e"?"CHANDRA X-RAY SYNCHROTRON JETS &nbsp; · &nbsp; 18,000-STAR SKY":t==="f"?"ZEISS DYSON-RING ASTROLABE &nbsp; · &nbsp; 32-BEACON SURVEY SHELL":t==="g"?"OBSIDIAN SINGULARITY MONOLITH &nbsp; · &nbsp; 18,000-STAR SKY":t==="h"?"ZEISS OPTICAL NEBULA EYE &nbsp; · &nbsp; 12-BLADE IRIS":"SOL–α CENTAURI BASELINE &nbsp; · &nbsp; ECLIPSE PROBE"}</div>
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
          ${Bi()}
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
        ${Bi()}
        <div class="vs-al-menu">
          <div class="vs-al-item is-active">BEGIN SHIFT</div>
          <div class="vs-al-item">CHAPTERS</div>
          <div class="vs-al-item">OPTIONS</div>
        </div>
      </div>
    `;if(e==="overseer_wakeup")return`
      <aside class="vs-dialogue-ribbon ${t==="a"?"is-brass":t==="b"?"is-zeiss is-zeiss-hybrid":"is-zeiss"} ${r?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">OVERSEER · SHIP CHANNEL</span>
            <span class="vs-sub-tag">COLD START BRIEFING · ORIGINAL LAYOUT A</span>
          </div>
          ${Gi(22)}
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
      <aside class="vs-dialogue-ribbon is-comms ${t==="a"?"is-brass":t==="c"?"is-orig-comms is-brass-mint":"is-orig-comms"} ${r?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">PROBE 1420 · OTHER ME</span>
            <span class="vs-sub-tag">14 LIGHT-MIN · 14m LAG</span>
          </div>
          ${Gi(24)}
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
    `;if(e==="dialogue_dream"){const o=C0[i],n=t==="a"?"is-brass":t==="c"?"is-orig-dream is-brass-hairline":"is-orig-dream",l=a>=65?"WARM MEMORY":a>=45?"COOLING MEMORY":"FADING ASH";return`
      <div class="vs-dream-left-caption">${o.subtitle}</div>
      <aside class="vs-dialogue-ribbon ${n} ${r?"is-pulsing":""}">
        <div class="vs-warmth-bar-row">
          <span>${l}</span>
          <span class="vs-warmth-val">${a}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${a}%"></i></div>

        <div class="vs-dialogue-feed">
          <div class="vs-entry is-history">
            <div class="vs-entry-speaker">${o.speaker}</div>
            <p>“${o.lines[0]}”</p>
          </div>
          <div class="vs-entry is-current">
            <div class="vs-entry-speaker">${o.speaker}</div>
            <p>“${o.lines[1]}”</p>
          </div>
        </div>

        <div class="vs-choices">
          ${o.askChoices.map(c=>`<div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>${c}</span></div>`).join("")}
          ${o.forwardChoices.map((c,d)=>`<div class="vs-choice is-forward"><span class="vs-c-num">0${d+1}.</span><span>${c}</span></div>`).join("")}
          ${o.pruneChoice?`<div class="vs-choice is-prune"><span class="vs-c-tag">✕ HOLD</span><span>${o.pruneChoice}</span></div>`:""}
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
    `:e==="hibernation_instruments"?t==="c"||t==="g"||t==="h"||t==="i"?`
        <div class="vs-hibernation-card is-zeiss-cryo">
          <div class="vs-eyebrow-tag">SHIFT 01 &nbsp; / &nbsp; COMPLETE · ${t==="g"?"CRYO ASTROLABE STANDBY":t==="h"?"CRYO MONOLITH VIGIL":t==="i"?"CRYO NEBULA EYE STANDBY":"CRYO STANDBY"}</div>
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
    `:""}const P0={phantom_spouse:["base","lean","mug","window"],phantom_upload_witness:["base","lean","cup","listen"],phantom_younger_self:["base","wipe","sink","watch"]};class _0{host;root;mountOptics;mountDreamCanvas;mountDreamCloud;mountWakeup2D;mountCosmic;mountWalk;mountOverlayFx;stageOverlay;dockEl;restoreHudBtn;infoCardEl;controlsRailEl;walkHintEl;touchWalkBtn;splitHandleEl;quadOverlayEl;echoToastEl;landmarkBadgeEl;cinemaBarEl;modalBackdropEl;optics=null;dreamCanvas=null;dreamCloud=null;wakeup2D=null;cosmic=null;walkEngine=null;overlayFx;ambience=new Or;storeData;customRecipes;stageId="title";variant="b";filterId="oneiric_mikoshi";splitLeftFilter="raw";filterIntensity=.82;splitCompareOn=!1;splitX=.5;blendModeOn=!1;quadMatrixOn=!1;quadSetIdx=0;loupeOn=!1;timeScale=1;atmosphereFx="none";lightMood="default";moodCycleOn=!1;prismFold=0;camRigMode="eye";chromaDriftOn=!1;hueShiftDeg=0;cosmicSpectral="default";draggingSplit=!1;autoGlideOn=!1;dreamWarpOn=!1;filterTourOn=!1;filterTourTimer=null;cinemaTourOn=!1;cinemaChapterIdx=0;cinemaTimer=null;cinemaCueTimer=null;autoTourPhases=!1;phaseTourTimer=null;overseerPhase="point_bloom";humanityPct=90;voicePulse=!0;mirrorPruned=!1;personaId="phantom_spouse";postureKey="base";hudHidden=!1;modalKind="";echoTimer=null;warmthAnimRaf=null;copyStatusText="";linkCopiedText="";linkCopiedTimer=null;dreamGameplay;feedbackDrawer;guidedTour;guidedControlsOpen=!1;feedbackCount=0;onKeyDownBound=e=>this.handleKeyDown(e);onSplitMoveBound=e=>this.handleSplitMove(e);onSplitUpBound=()=>{this.draggingSplit=!1};constructor(e){this.host=e,this.storeData=Rr(),this.customRecipes=Dr();const t=new URLSearchParams(window.location.search),a=t.get("guided")==="1",i=t.get("pack"),r=Number(t.get("step")??0)||0,o=qr(window.location.search);o.stage&&(this.stageId=o.stage);const n=ye(this.stageId);o.variant?this.variant=o.variant:this.variant=Gs(n,this.storeData),o.filter?this.filterId=o.filter:this.storeData[this.stageId]?.preferredFilter?this.filterId=this.storeData[this.stageId].preferredFilter:n.defaultFilter&&(this.filterId=n.defaultFilter),typeof o.intensity=="number"?this.filterIntensity=o.intensity:typeof this.storeData[this.stageId]?.preferredIntensity=="number"&&(this.filterIntensity=this.storeData[this.stageId].preferredIntensity),typeof o.split=="number"&&(this.splitCompareOn=!0,this.splitX=o.split),o.leftFilter&&(this.splitLeftFilter=o.leftFilter),o.blend&&(this.blendModeOn=!0),o.quad&&(this.quadMatrixOn=!0),typeof o.quadSet=="number"&&(this.quadSetIdx=o.quadSet),o.loupe&&(this.loupeOn=!0),typeof o.timeScale=="number"&&(this.timeScale=o.timeScale),o.fx&&(this.atmosphereFx=o.fx),o.mood&&(this.lightMood=o.mood),o.moodCycle&&(this.moodCycleOn=!0),o.prism&&(this.prismFold=o.prism),o.cam&&(this.camRigMode=o.cam),o.drift&&(this.chromaDriftOn=!0),typeof o.hue=="number"&&(this.hueShiftDeg=o.hue),o.warp&&(this.dreamWarpOn=!0),typeof o.warmth=="number"&&(this.humanityPct=o.warmth),o.phase&&(this.overseerPhase=o.phase),o.hudHidden&&(this.hudHidden=!0),this.root=document.createElement("div"),this.root.className="vs-root",this.root.innerHTML=`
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
    `,this.host.innerHTML="",this.host.appendChild(this.root),this.mountOptics=this.root.querySelector(".vs-mount-optics"),this.mountDreamCanvas=this.root.querySelector(".vs-mount-dream-canvas"),this.mountDreamCloud=this.root.querySelector(".vs-mount-dream-cloud"),this.mountWakeup2D=this.root.querySelector(".vs-mount-wakeup-2d"),this.mountCosmic=this.root.querySelector(".vs-mount-cosmic"),this.mountWalk=this.root.querySelector(".vs-mount-walk"),this.mountOverlayFx=this.root.querySelector(".vs-mount-overlay-fx"),this.stageOverlay=this.root.querySelector(".vs-stage-overlay"),this.dockEl=this.root.querySelector(".vs-dock"),this.restoreHudBtn=this.root.querySelector(".vs-restore-hud"),this.infoCardEl=this.root.querySelector(".vs-info-card"),this.controlsRailEl=this.root.querySelector(".vs-controls-rail"),this.walkHintEl=this.root.querySelector(".vs-walk-hint"),this.touchWalkBtn=this.root.querySelector(".vs-touch-walk"),this.splitHandleEl=this.root.querySelector(".vs-split-handle"),this.quadOverlayEl=this.root.querySelector(".vs-quad-overlay"),this.echoToastEl=this.root.querySelector(".vs-echo-toast"),this.landmarkBadgeEl=this.root.querySelector(".vs-landmark-badge"),this.cinemaBarEl=this.root.querySelector(".vs-cinema-bar"),this.modalBackdropEl=this.root.querySelector(".vs-modal-backdrop"),this.overlayFx=new k0(this.mountOverlayFx),this.dreamGameplay=new S0(this.root,{triggerPulse:()=>this.triggerMemoryPulse(this.humanityPct<45),setWarmth:c=>{this.humanityPct=c,this.walkEngine?.setWarmth(c/100)},getWarmth:()=>this.humanityPct,setTimeScale:c=>{this.timeScale=c,this.walkEngine?.setTimeScale(c)}}),this.feedbackCount=_r().total,this.feedbackDrawer=new Er({getLiveSnapshot:()=>{this.syncBrowserUrl();const c=ye(this.stageId),d=c.variants.find(p=>p.key===this.variant)??c.variants[0],u=[`Stage: ${c.title}`,`Variant: ${d.badge} (${d.name})`];return c.supportsEerieFilter&&u.push(`Filter: ${this.filterId} (${Math.round(this.filterIntensity*100)}%)`),c.supportsWalk&&u.push(`Atmos: ${this.atmosphereFx}`,`Lens: ${this.prismFold}`,`Light: ${this.lightMood}`),c.supportsWarmth&&u.push(`Warmth: ${this.humanityPct}%`),this.dreamGameplay.getMode()!=="off"&&u.push(`Gameplay: ${this.dreamGameplay.getMode()}`),{studio:"visual",title:`${c.title} · ${d.badge} ${d.name}`,stateSummary:u.join(" · "),deepLink:window.location.href}},conceptOrder:Di.map(c=>({id:c.id,name:`${c.badge} · ${c.name}`})),onCountChanged:c=>{this.feedbackCount=c,this.guidedTour&&this.renderChrome()}}),this.guidedTour=new M0(Ar(),{onApplyStep:(c,d)=>this.applyThemePackStep(c,d),getCurrentDeepLink:()=>(this.syncBrowserUrl(),window.location.href),onFeedbackUpdated:()=>this.feedbackDrawer.notifyCount(),onOpenExportDrawer:()=>this.feedbackDrawer.show(),onToggleControls:()=>(this.guidedControlsOpen=!this.guidedControlsOpen,this.renderChrome(),this.guidedControlsOpen),onClose:()=>{this.guidedControlsOpen=!1,this.renderChrome()}}),this.restoreHudBtn.addEventListener("click",()=>this.toggleHud(!1));const l=()=>this.walkEngine?.setTouchWalk(!1);this.touchWalkBtn.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),this.walkEngine?.setTouchWalk(!0)}),this.touchWalkBtn.addEventListener("pointerup",l),this.touchWalkBtn.addEventListener("pointerleave",l),this.touchWalkBtn.addEventListener("pointercancel",l),this.splitHandleEl.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),this.draggingSplit=!0}),window.addEventListener("pointermove",this.onSplitMoveBound),window.addEventListener("pointerup",this.onSplitUpBound),window.addEventListener("pointercancel",this.onSplitUpBound),this.modalBackdropEl.addEventListener("click",c=>{c.target===this.modalBackdropEl&&this.closeModal()}),window.addEventListener("keydown",this.onKeyDownBound),this.activateCurrentStage(!1),this.exposeStudioApi(),a?this.guidedTour.start(i??void 0,r):i&&Di.some(c=>c.id===i)?this.applyThemePackStep(i,"title"):o.tour&&this.setCinemaTour(!0)}exposeStudioApi(){const e=window;e.__i1419VisualStudio={setStage:(t,a)=>{this.stageId=t;const i=ye(t);this.variant=a&&i.variants.some(r=>r.key===a)?a:Gs(i,this.storeData),i.defaultFilter&&(this.filterId=i.defaultFilter),this.activateCurrentStage(!1)},setVariant:t=>this.setVariant(t),setFilter:t=>{Ge.some(a=>a.id===t)&&(this.filterId=t,this.walkEngine?.setFilter(t),this.ambience.setFilter(t),this.renderControlsRail(),this.syncBrowserUrl())},setIntensity:t=>{this.filterIntensity=Math.max(0,Math.min(1,t)),this.walkEngine?.setIntensity(this.filterIntensity),this.renderControlsRail(),this.syncBrowserUrl()},setSplit:(t,a,i)=>{const r=t>.01&&t<.99;this.splitCompareOn=r,r&&(this.splitX=t),(a==="raw"||a&&Ge.some(l=>l.id===a))&&(this.splitLeftFilter=a),typeof i=="boolean"&&(this.blendModeOn=i),this.walkEngine?.setSplitLeftFilter(this.splitLeftFilter),this.walkEngine?.setSplitCompare(r?this.splitX:0,r&&this.blendModeOn&&this.splitLeftFilter!=="raw");const n=ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.updateSplitHandleUi(n),this.renderControlsRail(),this.syncBrowserUrl()},setWarmth:t=>{this.humanityPct=Math.max(18,Math.min(100,Math.round(t))),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.renderStageOverlay(),this.renderControlsRail(),this.syncBrowserUrl()},setOverseerPhase:(t,a=!1)=>{Ut.some(i=>i.id===t)&&(this.overseerPhase=t,this.activateCurrentStage(!1),a&&this.cosmic?.replayColdStartBloom())},setMirrorPruned:t=>{this.mirrorPruned=t,this.walkEngine?.setMirrorPruned(t),this.renderControlsRail()},setPersona:(t,a="base")=>{this.personaId=t,this.postureKey=a,this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderStageOverlay(),this.renderControlsRail()},setHudHidden:t=>this.toggleHud(t),teleportWalk:t=>this.walkEngine?.teleportTo(t),getWalkPose:()=>this.walkEngine?.getPose()??null,setWalkPose:(t,a,i,r,o=!1)=>this.walkEngine?.setPose(t,a,i,r,o),setCosmicOrbit:(t,a)=>this.cosmic?.setOrbit(t,a),triggerMemoryPulse:(t=!1)=>this.triggerMemoryPulse(t),runPruneRitual:()=>this.runPruneRitual(),setDreamWarp:t=>{this.dreamWarpOn=t,this.walkEngine?.setDreamWarp(t),this.renderControlsRail(),this.syncBrowserUrl()},setAtmosphereFx:t=>{Ya.some(a=>a.id===t)&&(this.atmosphereFx=t,this.walkEngine?.setAtmosphereFx(t),this.renderControlsRail(),this.syncBrowserUrl())},setLightMood:t=>{Ft.some(a=>a.id===t)&&(this.lightMood=t,this.moodCycleOn=!1,this.walkEngine?.setMoodCycle(!1),this.walkEngine?.setLightMood(t),this.renderControlsRail(),this.syncBrowserUrl())},setMoodCycle:t=>{this.moodCycleOn=t,this.walkEngine?.setMoodCycle(t),this.renderControlsRail(),this.syncBrowserUrl()},setQuadSet:t=>{const a=(Math.round(t)%It.length+It.length)%It.length;this.quadSetIdx=a,this.quadMatrixOn&&(this.walkEngine?.setQuadMatrix(!0,this.resolveQuadFilters()),this.updateQuadOverlayUi(!0)),this.syncBrowserUrl()},setPrismFold:t=>{t<0||t>11||!Number.isInteger(t)||(this.prismFold=t,this.walkEngine?.setPrismFold(t),this.renderControlsRail(),this.syncBrowserUrl())},setCameraRigMode:t=>{t!=="eye"&&t!=="levitate"&&t!=="aerial"||(this.camRigMode=t,this.walkEngine?.setCameraRigMode(t),this.renderControlsRail(),this.syncBrowserUrl())},setLoupeMode:(t,a,i)=>{this.loupeOn=t,t&&(this.splitCompareOn=!1,this.quadMatrixOn=!1),this.walkEngine?.setQuadMatrix(!1),this.walkEngine?.setLoupeMode(t),typeof a=="number"&&typeof i=="number"&&this.walkEngine?.setLoupeCenter(a,i),this.updateSplitHandleUi(!0),this.updateQuadOverlayUi(!0),this.renderControlsRail(),this.syncBrowserUrl()},setQuadMatrix:(t,a)=>{this.quadMatrixOn=t,t&&(this.splitCompareOn=!1,this.loupeOn=!1,this.walkEngine?.setLoupeMode(!1),this.walkEngine?.setSplitCompare(0,!1));const i=a??this.resolveQuadFilters();this.walkEngine?.setQuadMatrix(t,i);const o=ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.updateSplitHandleUi(o),this.updateQuadOverlayUi(o),this.renderControlsRail(),this.syncBrowserUrl()},setTimeScale:t=>{this.timeScale=Math.max(0,Math.min(3,t)),this.walkEngine?.setTimeScale(this.timeScale),this.cosmic?.setTimeScale(this.timeScale),this.renderControlsRail(),this.syncBrowserUrl()},setChromaDrift:t=>{this.chromaDriftOn=t,this.walkEngine?.setChromaDrift(t),this.renderControlsRail(),this.syncBrowserUrl()},setHueShift:t=>{this.hueShiftDeg=(t%360+360)%360,this.walkEngine?.setHueShift(this.hueShiftDeg),this.syncBrowserUrl()},setCosmicSpectral:t=>{this.cosmicSpectral=t,this.cosmic?.setSpectralMode(t),this.renderControlsRail()},applyTrippyRecipe:t=>{const a=gs.find(i=>i.rank===t);a&&this.applyTrippyRecipe(a)},setCinemaTour:t=>this.setCinemaTour(t),triggerRelativisticFlare:()=>this.triggerRelativisticFlare(),saveCustomRecipe:t=>this.saveCurrentCustomRecipe(t),openGuidedReview:(t,a=0)=>this.guidedTour.start(t,a),openFeedbackDrawer:()=>this.feedbackDrawer.show(),setDreamGameplayMode:t=>{this.dreamGameplay.setMode(t),this.renderControlsRail()},applyThemePack:(t,a="dream_hub")=>this.applyThemePackStep(t,a)}}applyThemePackStep(e,t){const a=Ir(e),i=t==="minigames"?"sky_optics":Je.some(r=>r.id===t)?t:"title";this.stageId=i,this.variant=zr(a,i),this.humanityPct=a.warmth,this.filterId=a.dreamFilter,this.filterIntensity=.86,this.atmosphereFx=a.dreamAtmosphere,this.lightMood=a.lightMood,this.prismFold=a.lens,this.cosmicSpectral=a.spectralMode,this.quadMatrixOn=!1,this.splitCompareOn=!1,this.activateCurrentStage(!1)}ensureOptics(){return this.optics||(this.optics=new Yo(this.mountOptics,()=>{},()=>{})),this.optics}ensureDreamCanvas(){return this.dreamCanvas||(this.dreamCanvas=new jo(this.mountDreamCanvas)),this.dreamCanvas}ensureDreamCloud(){return this.dreamCloud||(this.dreamCloud=new Zo(this.mountDreamCloud,{onEnterPersona:e=>{this.showEchoToast({tag:"DREAM CLOUD ROOM",title:e.replace("phantom_","").replace(/_/g," "),whisper:"Original 2D Cloud entry clicked — compare against the Open 3D Hub variants!"})},onMemoryFlash:e=>{this.showEchoToast({tag:e.sensoryTag,title:e.title,whisper:e.whisper})},onAudioCue:()=>{},onWakeThreshold:()=>{this.showEchoToast({tag:"WAKE THRESHOLD",title:"Return to Sky",whisper:"Original 2D Dream Cloud wake threshold reached."})}}),this.dreamCloud.configure({shift:1,humanity:this.humanityPct,anomalyBleed:12,activePersonaId:"phantom_spouse",cachedPersonaIds:["phantom_spouse","phantom_younger_self","phantom_parent"],prunedPersonas:[],visitedRoomsThisShift:["phantom_spouse"],requiredRoomsBeforeWake:1})),this.dreamCloud}ensureWakeup2D(){return this.wakeup2D||(this.wakeup2D=new Xo(this.mountWakeup2D)),this.wakeup2D}ensureCosmic(){return this.cosmic||(this.cosmic=new bn(this.mountCosmic,()=>this.ambience.getAudioEnergy())),this.cosmic}ensureWalkEngine(){return this.walkEngine||(this.walkEngine=new w0(this.mountWalk,{onEchoTriggered:e=>{this.showEchoToast({tag:e.tag,title:e.title,whisper:e.whisper}),this.dreamGameplay.onEchoTriggered(e)},onLandmarkProximity:(e,t)=>{this.dreamGameplay.onLandmarkProximity(e,t),e?(this.landmarkBadgeEl.textContent=`${e.label}  ·  ${e.cue}`,this.landmarkBadgeEl.classList.add("is-visible")):this.landmarkBadgeEl.classList.remove("is-visible")},onWaterPulse:e=>{this.ambience.playMemoryPulse(e?28:this.humanityPct)},getAudioEnergy:()=>this.ambience.getAudioEnergy()})),this.walkEngine}deactivateAllRenderers(){this.mountOptics.classList.add("is-hidden"),this.mountDreamCanvas.classList.add("is-hidden"),this.mountDreamCloud.classList.add("is-hidden"),this.mountWakeup2D.classList.add("is-hidden"),this.mountCosmic.classList.add("is-hidden"),this.mountWalk.classList.add("is-hidden"),this.optics?.setActive(!1),this.dreamCanvas?.setActive(!1),this.dreamCloud?.setActive(!1),this.wakeup2D?.setActive(!1),this.cosmic?.setActive(!1),this.walkEngine?.setActive(!1),this.overlayFx.setKind("none"),this.landmarkBadgeEl.classList.remove("is-visible")}setStage(e){if(this.stageId===e)return;this.stageId=e;const t=ye(e);this.variant=Gs(t,this.storeData);const a=this.storeData[e]?.preferredFilter;a&&Ge.some(r=>r.id===a)?this.filterId=a:t.defaultFilter&&(this.filterId=t.defaultFilter);const i=this.storeData[e]?.preferredIntensity;typeof i=="number"&&(this.filterIntensity=i),this.activateCurrentStage(!1)}setVariant(e){const t=ye(this.stageId);if(!t.variants.some(i=>i.key===e))return;const a=t.supportsWalk&&this.variant!=="0"&&e!=="0";this.variant=e,this.activateCurrentStage(a)}activateCurrentStage(e){this.deactivateAllRenderers(),this.stageId!=="overseer_wakeup"&&this.autoTourPhases&&this.setPhaseTour(!1);const t=ye(this.stageId);!t.supportsWalk&&this.filterTourOn&&this.setFilterTour(!1);const a=this.variant;let i=!1;if(this.stageId==="title"){if(a==="0"||a==="b"||a==="c"||a==="d"||a==="e"||a==="f"||a==="g"||a==="h"||a==="i"||a==="j"){const o=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),o.setAmbientDrift(!0),o.setActive(!0)}if(a!=="0"){const o=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),o.configure({subject:a==="d"?"bronze_probe":a==="f"?"celestial_astrolabe":a==="g"?"quantum_monolith":a==="h"?"glass_nebula_eye":a==="i"?"trisol_droplet":a==="j"?"dune_citadel":"first_signal",mode:"title",transparentBg:a!=="a",frameAlignment:"right",zeissTint:a==="c"?.78:a==="i"?.56:a==="j"?.08:a==="f"?.48:a==="g"?.32:a==="h"?.36:a==="e"?.42:a==="b"?.12:a==="d"?.22:0}),o.setSpectralMode(a==="e"&&this.cosmicSpectral==="default"?"ultraviolet_x":this.cosmicSpectral),o.setTimeScale(this.timeScale),o.setVoicePulseEnabled(this.voicePulse),o.setActive(!0)}}else if(this.stageId==="overseer_wakeup"){const o=Ut.find(n=>n.id===this.overseerPhase)??Ut[0];if(a==="0"){const n=this.ensureWakeup2D();this.mountWakeup2D.classList.remove("is-hidden"),n.setPhase(o.animCue),n.setActive(!0)}else{const n=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),n.configure({subject:"first_signal",mode:"wake",phase:this.overseerPhase,frameAlignment:"left",transparentBg:!1,zeissTint:a==="c"?.85:a==="d"||a==="e"||a==="f"||a==="g"?.48:a==="b"?.28:0}),n.setSpectralMode(this.cosmicSpectral),n.setTimeScale(this.timeScale),n.setVoicePulseEnabled(this.voicePulse),n.setActive(!0),(a==="b"||a==="d"||a==="e"||a==="f"||a==="g")&&(this.overlayFx.setOverseerPhaseLabel(o.label),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(a==="g"?"overseer_seam_interferometer":a==="f"?"overseer_orrery_rings":a==="e"?"overseer_tesseract_halo":a==="d"?"overseer_harmonic_scope":"overseer_zeiss_glass"))}}else if(this.stageId==="sibling_comms"){if(a==="0"||a==="b"||a==="c"||a==="d"||a==="e"||a==="f"){const o=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),o.setAmbientDrift(!0),o.setActive(!0)}if(a==="a"||a==="b"||a==="d"||a==="e"||a==="f"){const o=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),o.configure({subject:"first_signal",mode:"radio",frameAlignment:"left",transparentBg:a==="b"||a==="d"||a==="e"||a==="f",zeissTint:a==="b"||a==="d"||a==="e"||a==="f"?.22:0,relayMintTint:a==="b"||a==="d"||a==="e"||a==="f"?.88:0}),o.setSpectralMode(this.cosmicSpectral),o.setTimeScale(this.timeScale),o.setVoicePulseEnabled(this.voicePulse),o.setActive(!0)}(a==="d"||a==="e"||a==="f")&&(this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(a==="f"?"sibling_gravitational_echo":a==="e"?"sibling_light_cone":"sibling_quantum_ribbon"))}else if(t.supportsWalk)if(this.stageId==="dream_hub"&&a==="0"){const o=this.ensureDreamCloud();this.mountDreamCloud.classList.remove("is-hidden"),o.setActive(!0)}else{i=!0;const o=this.ensureWalkEngine();this.mountWalk.classList.remove("is-hidden");const{layout:n,biome:l}=this.resolveWalkScene(this.stageId,a);o.loadScene(n,l,e),o.setFilter(this.filterId),o.setIntensity(this.filterIntensity),o.setSplitLeftFilter(this.splitLeftFilter),o.setSplitCompare(this.splitCompareOn?this.splitX:0,this.splitCompareOn&&this.blendModeOn&&this.splitLeftFilter!=="raw"),o.setLoupeMode(this.loupeOn&&!this.quadMatrixOn),o.setQuadMatrix(this.quadMatrixOn,this.resolveQuadFilters()),o.setTimeScale(this.timeScale),o.setAtmosphereFx(this.atmosphereFx),o.setLightMood(this.lightMood,!0),o.setMoodCycle(this.moodCycleOn),o.setPrismFold(this.prismFold),o.setCameraRigMode(this.camRigMode),o.setHueShift(this.hueShiftDeg),o.setChromaDrift(this.chromaDriftOn),o.setDreamWarp(this.dreamWarpOn),o.setWarmth(this.humanityPct),o.setMirrorPruned(this.mirrorPruned),o.setAutoGlide(this.autoGlideOn),o.setActive(!0)}else if(this.stageId==="dialogue_dream"){const o=this.ensureDreamCanvas();this.mountDreamCanvas.classList.remove("is-hidden"),o.setWakeProgress(1),o.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),o.setActive(!0),a!=="0"&&(this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(a==="a"?"dream_motes_warm":a==="b"?"dream_motes_whisper":a==="c"?"dream_motes_halo":a==="e"?"dream_motes_prism_veil":a==="f"?"dream_motes_rain_glass":a==="g"?"dream_motes_botanical_frame":"dream_motes_psychedelic"))}else if(this.stageId==="sky_optics"){const o=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),o.setAmbientDrift(!1),o.setParameters(1420,.72,24,2,2,.15,.25,.45,this.humanityPct),o.setActive(!0);const n={0:"sky_zeiss",a:"sky_solar_brass",b:"sky_zeiss_brass_ticks",c:"sky_zeiss_outer_ring",d:"sky_microlens_jwst",e:"sky_einstein_cross",f:"sky_astrolabe_constellations",g:"sky_spectral_prism_scanner"};this.overlayFx.setKind(n[a]??"sky_zeiss")}else if(this.stageId==="hibernation_instruments")if(a==="c"||a==="g"||a==="h"||a==="i"||a==="j"||a==="k"){const o=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),o.configure({subject:a==="g"?"celestial_astrolabe":a==="h"?"quantum_monolith":a==="i"?"glass_nebula_eye":a==="j"?"trisol_droplet":a==="k"?"dune_citadel":"first_signal",mode:"hibernation",frameAlignment:"right",transparentBg:!1,zeissTint:a==="g"?.72:a==="h"?.68:a==="i"?.74:a==="j"?.76:a==="k"?.32:.62}),o.setSpectralMode(this.cosmicSpectral),o.setTimeScale(this.timeScale),o.setVoicePulseEnabled(!1),o.setActive(!0)}else{const o={0:"instrument_zeiss",a:"instrument_solar_brass",b:"instrument_zeiss_brass_arc",d:"instrument_cryo_frost",e:"instrument_quantum_interferometer",f:"instrument_pulsar_ripples"};this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setKind(o[a]??"instrument_zeiss_brass_arc")}const r=this.stageId==="overseer_wakeup"||this.stageId==="sibling_comms"||this.stageId==="dialogue_dream";this.root.classList.toggle("has-right-ribbon",r),this.ambience.setMood(t.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.walkHintEl.classList.toggle("is-hidden",!i||this.hudHidden),this.touchWalkBtn.classList.toggle("is-hidden",!i||this.hudHidden),this.updateSplitHandleUi(i),this.updateQuadOverlayUi(i),this.syncBrowserUrl(),this.renderStageOverlay(),this.renderChrome()}resolveWalkScene(e,t){const i=t==="e"?"observatory_garden":t==="f"?"hourglass_vault":t==="g"?"prism_labyrinth":t==="h"?"archive_nebula":t==="i"?"solaris_mirror_atoll":t==="j"?"origami_star_cathedral":t==="k"?"mycelium_star_forest":t==="l"?"sunken_aqueduct_escher":t==="m"?"stained_glass_abyss":t==="n"?"floating_cloud_temple":t==="o"?"coral_glass_reef":t==="p"?"sunlit_paper_lantern_sea":t==="q"?"amber_sakura_observatory":t==="r"?"kaleido_mirror_sanctum":t==="s"?"dune_monolith_sea":t==="t"?"trisol_syzygy_plain":t==="u"?"sophon_sky_lattice":t==="v"?"solaris_memory_tesseract":t==="w"?"brutalist_desert_cathedral":t==="x"?"two_d_foil_horizon":null;return e==="dream_hub"?{layout:"open_hub",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"drowned_cathedral":"eclipse_ruins")}:e==="dream_walk_kitchen"?{layout:"pilgrimage_kitchen",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"liminal_nocturne":"eclipse_ruins")}:e==="dream_walk_mirror"?{layout:"pilgrimage_mirror",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"drowned_cathedral":"eclipse_ruins")}:{layout:"pilgrimage_threshold",biome:i??(t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"liminal_nocturne":"eclipse_ruins")}}handleSplitMove(e){if(!this.draggingSplit)return;const t=this.root.getBoundingClientRect();t.width<=0||(this.splitX=Math.max(.08,Math.min(.92,(e.clientX-t.left)/t.width)),this.walkEngine?.setSplitCompare(this.splitX,this.blendModeOn&&this.splitLeftFilter!=="raw"),this.updateSplitHandleUi(!0))}resolveQuadFilters(){return[...It[this.quadSetIdx%It.length].filters]}updateQuadOverlayUi(e){const t=e&&this.quadMatrixOn;if(this.quadOverlayEl.classList.toggle("is-hidden",!t),!t){this.quadOverlayEl.innerHTML="";return}const a=It[this.quadSetIdx%It.length],i=this.walkEngine?.getQuadFilters()??this.resolveQuadFilters(),r=["is-tl","is-tr","is-bl","is-br"],o=i.map((l,c)=>{const d=l==="filmic_clean"?"CLEAN 3D":Ge.find(u=>u.id===l)?.label??l;return`<button class="vs-quad-label ${r[c]}" data-qpick="${l}" type="button" title="Click to exit 4-Up Matrix and view ${d} full-screen">${d}</button>`}).join(""),n=`<button class="vs-quad-cycle" data-act="cycle-quad-set" type="button" title="Cycle through 5 curated 4-Up filter quartets covering 20 looks (Shift+Q)">⊞ ${a.label} &nbsp;·&nbsp; ↻ Next Set</button>`;this.quadOverlayEl.innerHTML=`${o}${n}`,this.quadOverlayEl.querySelector('[data-act="cycle-quad-set"]')?.addEventListener("click",l=>{l.stopPropagation(),this.quadSetIdx=(this.quadSetIdx+1)%It.length,this.walkEngine?.setQuadMatrix(!0,this.resolveQuadFilters()),this.updateQuadOverlayUi(!0),this.syncBrowserUrl()}),this.quadOverlayEl.querySelectorAll("[data-qpick]").forEach(l=>{l.addEventListener("click",c=>{c.stopPropagation();const d=l.dataset.qpick;this.quadMatrixOn=!1,this.filterId=d,this.walkEngine?.setQuadMatrix(!1),this.walkEngine?.setFilter(d),this.ambience.setFilter(d),this.updateQuadOverlayUi(!0),this.renderControlsRail(),this.syncBrowserUrl()})})}updateSplitHandleUi(e){const t=e&&this.splitCompareOn&&!this.quadMatrixOn&&!(this.blendModeOn&&this.splitLeftFilter!=="raw");if(this.splitHandleEl.classList.toggle("is-hidden",!t),t){this.splitHandleEl.style.left=`${(this.splitX*100).toFixed(2)}%`;const a=this.splitHandleEl.querySelector(".vs-split-left"),i=this.splitHandleEl.querySelector(".vs-split-right"),r=this.splitLeftFilter==="raw"?"CLEAN 3D":Ge.find(n=>n.id===this.splitLeftFilter)?.label.toUpperCase()??"LEFT",o=Ge.find(n=>n.id===this.filterId)?.label.toUpperCase()??"PSYCHEDELIC";a&&(a.textContent=r),i&&(i.textContent=o)}}renderStageOverlay(){this.stageOverlay.innerHTML=T0({stageId:this.stageId,variant:this.variant,humanityPct:this.humanityPct,personaId:this.personaId,voicePulse:this.voicePulse})}renderChrome(){const e=ye(this.stageId),t=this.storeData[this.stageId],a=e.variants.find(n=>n.key===this.variant)??e.variants[0],i=t?.pick===this.variant,r=!!t?.notes?.[this.variant]?.trim(),o=this.hudHidden||!!this.guidedTour?.isOpen()&&!this.guidedControlsOpen;this.dockEl.classList.toggle("is-hidden",this.hudHidden),this.restoreHudBtn.classList.toggle("is-visible",this.hudHidden),this.infoCardEl.classList.toggle("is-hidden",o),this.controlsRailEl.classList.toggle("is-hidden",o),this.dockEl.innerHTML=`
      <button class="vs-dock-btn" data-act="board" type="button" title="All stages & export (V)">STAGES (${String(e.index).padStart(2,"0")}/${Je.length})</button>
      <button class="vs-dock-btn is-opus-btn" data-act="opus" type="button" title="Jump to Curated Highlights & 12 Trippy Lab Recipes">★ SHOWCASE</button>
      <button class="vs-dock-btn is-opus-btn ${this.cinemaTourOn?"is-active":""}" data-act="cinema-tour" type="button" title="Launch live real-time WebGL2 Cinema Tour across 8 curated highlights (E)">🎬 TOUR</button>
      <button class="vs-dock-btn is-icon" data-act="prev-stage" type="button" title="Previous stage">‹</button>
      <span class="vs-dock-stage-title">${e.title}</span>
      <button class="vs-dock-btn is-icon" data-act="next-stage" type="button" title="Next stage">›</button>
      <span class="vs-dock-sep"></span>
      <div class="vs-variant-pills">
        ${e.variants.map(n=>{const l=t?.pick===n.key?'<span class="vs-star-dot">★</span>':"";return`<button class="vs-variant-pill ${n.key===this.variant?"is-current":""}" data-variant="${n.key}" type="button" title="${n.name}">${n.badge}${l}</button>`}).join("")}
      </div>
      <span class="vs-dock-sep"></span>
      <button class="vs-dock-btn ${i?"is-picked is-active":""}" data-act="pick" type="button" title="Star / Pick variant (P)">${i?"★ PICKED":"☆ PICK"}</button>
      <button class="vs-dock-btn ${r?"is-active":""}" data-act="note" type="button" title="Write note on this look (N)">${r?"✎ NOTE":"NOTE"}</button>
      <button class="vs-dock-btn is-icon ${this.linkCopiedText?"is-active":""}" data-act="copy-link" type="button" title="Copy shareable deep-link to this exact scene & filter">${this.linkCopiedText||"LINK"}</button>
      <button class="vs-dock-btn is-icon" data-act="snap" type="button" title="Download a full-res PNG snapshot of the live WebGL frame">SNAP</button>
      <button class="vs-dock-btn is-icon ${this.ambience.isEnabled()?"is-active":""}" data-act="sound" type="button" title="Toggle ambient D-Lydian space-dream drone">${this.ambience.isEnabled()?"♪ ON":"♪"}</button>
      <button class="vs-dock-btn is-opus-btn ${this.guidedTour?.isOpen()?"is-active":""}" data-act="guided-review" type="button" title="Step-by-step review of all 6 Curated Game Variants across every aspect">✦ 8:01 GUIDED</button>
      <button class="vs-dock-btn ${this.feedbackCount>0?"is-picked":""}" data-act="feedback-drawer" type="button" title="Log freeform feedback on the exact current state &amp; export full review (Shift+F)">📝 FEEDBACK (${this.feedbackCount})</button>
      <a class="vs-dock-btn" href="?minigamestudio=1" style="text-decoration:none" title="Open Minigame Views &amp; Layouts Studio (21 × 5 proposals)">MINIGAMES ↗</a>
      <button class="vs-dock-btn is-icon" data-act="hide" type="button" title="Hide Studio UI (H)">HIDE</button>
    `,this.dockEl.querySelectorAll("[data-variant]").forEach(n=>{n.addEventListener("click",()=>this.setVariant(n.dataset.variant))}),this.dockEl.querySelector('[data-act="board"]')?.addEventListener("click",()=>this.openModal("board")),this.dockEl.querySelector('[data-act="opus"]')?.addEventListener("click",()=>this.openModal("board")),this.dockEl.querySelector('[data-act="cinema-tour"]')?.addEventListener("click",()=>this.setCinemaTour(!this.cinemaTourOn)),this.dockEl.querySelector('[data-act="prev-stage"]')?.addEventListener("click",()=>this.stepStage(-1)),this.dockEl.querySelector('[data-act="next-stage"]')?.addEventListener("click",()=>this.stepStage(1)),this.dockEl.querySelector('[data-act="pick"]')?.addEventListener("click",()=>this.togglePick()),this.dockEl.querySelector('[data-act="note"]')?.addEventListener("click",()=>this.openModal("note")),this.dockEl.querySelector('[data-act="copy-link"]')?.addEventListener("click",()=>this.copyDeepLink()),this.dockEl.querySelector('[data-act="snap"]')?.addEventListener("click",()=>this.downloadSnapshot()),this.dockEl.querySelector('[data-act="sound"]')?.addEventListener("click",()=>{this.ambience.toggle(),this.ambience.setMood(e.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.renderChrome()}),this.dockEl.querySelector('[data-act="guided-review"]')?.addEventListener("click",()=>{this.guidedTour.toggle(),this.renderChrome()}),this.dockEl.querySelector('[data-act="feedback-drawer"]')?.addEventListener("click",()=>this.feedbackDrawer.toggle()),this.feedbackDrawer?.isOpen()&&this.feedbackDrawer.refreshSnapshot(),this.dockEl.querySelector('[data-act="hide"]')?.addEventListener("click",()=>this.toggleHud(!0)),this.infoCardEl.innerHTML=`
      <div class="vs-info-top">
        <span class="vs-info-badges">
          <span class="vs-origin-badge is-${a.origin}">${a.origin}</span>
          ${a.blendTag?`<span class="vs-blend-badge">${a.blendTag}</span>`:""}
        </span>
        <span class="vs-info-keys" style="font-family:ui-monospace,monospace;font-size:9px;color:rgba(216,214,210,0.56);">[ / ] · P · V</span>
      </div>
      <h3 class="vs-info-name">${a.badge} · ${a.name}</h3>
      <p class="vs-info-summary">${a.summary}</p>
    `,this.renderControlsRail()}renderControlsRail(){const e=ye(this.stageId),t=[];if(e.supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){const h=Ge.filter(w=>w.category==="clean"),m=Ge.filter(w=>w.category==="psychedelic"),v=m.slice(0,5),f=m.slice(5),g=Ge.find(w=>w.id===this.filterId),y=w=>w.swatch?`<span class="vs-filter-swatch" style="background:linear-gradient(135deg,${w.swatch[0]},${w.swatch[1]});"></span>`:"";t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Psychedelic 1–5</span>
          ${v.map(w=>`<button class="vs-chip is-psych ${w.id===this.filterId?"is-active":""}" data-filter="${w.id}" type="button" title="${w.shortDesc}">${y(w)}${w.label}</button>`).join("")}
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Trippy Lab 6–20</span>
          ${f.map(w=>`<button class="vs-chip is-psych ${w.id===this.filterId?"is-active":""}" data-filter="${w.id}" type="button" title="${w.shortDesc}">${y(w)}${w.label}</button>`).join("")}
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Clean Ref</span>
          ${h.map(w=>`<button class="vs-chip ${w.id===this.filterId?"is-active":""}" data-filter="${w.id}" type="button" title="${w.shortDesc}">${w.label}</button>`).join("")}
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
                  ${Ge.map(w=>`<option value="${w.id}" ${this.splitLeftFilter===w.id?"selected":""}>Left: ${w.label}</option>`).join("")}
                </select>${this.splitLeftFilter!=="raw"?`<button class="vs-chip is-compare" data-act="swap-split" type="button" title="Swap left and right split filters">⇄ Swap</button>
                       <button class="vs-chip is-psych ${this.blendModeOn?"is-active":""}" data-act="toggle-blend" type="button" title="Fuse both filters full-frame instead of split-screen wipe">${this.blendModeOn?"⚗ Blend ON":"⚗ Blend"}</button>${this.blendModeOn?`<span class="vs-slider-wrap" title="Scrub full-frame Alchemy blend ratio between Left and Right filters">
                                <input id="vs-blend-slider" type="range" min="5" max="95" step="1" value="${Math.round(this.splitX*100)}" />
                                <span class="vs-slider-val" id="vs-blend-val">${Math.round(this.splitX*100)}%</span>
                              </span>`:""}`:""}`:""}
          <button class="vs-chip is-compare ${this.autoGlideOn?"is-active":""}" data-act="toggle-glide" type="button" title="Hands-free cinematic walk & look (C)">${this.autoGlideOn?"❚❚ Glide ON":"▶ Auto-Glide (C)"}</button>
          <button class="vs-chip is-psych ${this.filterTourOn?"is-active":""}" data-act="toggle-filter-tour" type="button" title="Auto-glide and cycle all 9 organic-psychedelic filters every 6s (T)">${this.filterTourOn?"❚❚ Filter Tour":"✦ Filter Tour (T)"}</button>
        </div>
        ${g?`<div class="vs-filter-caption">${g.shortDesc}</div>`:""}
      `);const x=this.walkEngine?.getLandmarks()??[];x.length>0&&t.push(`
          <div class="vs-control-row">
            <span class="vs-control-label">Jump To</span>
            ${x.map(w=>`<button class="vs-chip" data-landmark="${w.id}" type="button">${w.label}</button>`).join("")}
          </div>
          <div class="vs-control-row">
            <span class="vs-control-label">Dream FX</span>
            <select class="vs-select-chip" id="vs-atmos-fx" aria-label="3D Dream Atmosphere Phenomenon" title="Layer surreal 3D phenomena over any biome and filter">
              ${Ya.map(w=>`<option value="${w.id}" ${this.atmosphereFx===w.id?"selected":""}>${w.label}</option>`).join("")}
            </select>
            <select class="vs-select-chip" id="vs-light-mood" aria-label="3D Atmospheric Lighting Mood" title="Smoothly crossfade any of the 14 3D dream biomes across 6 atmospheric lighting moods (I)">
              ${Ft.map(w=>`<option value="${w.id}" ${this.lightMood===w.id?"selected":""}>${w.label}</option>`).join("")}
            </select>
            <button class="vs-chip is-psych ${this.moodCycleOn?"is-active":""}" data-act="toggle-mood-cycle" type="button" title="Continuously crossfade atmospheric lighting moods every 6.5s across Dawn, Golden Hour, Blood Eclipse, UV Midnight & Cryo">${this.moodCycleOn?"☼ Mood Cycle ON":"☼ Mood Cycle"}</button>
            <select class="vs-select-chip" id="vs-prism-fold" aria-label="Optical Lens Kaleidoscope Fold" title="Bend peripheral dream geometry into a 3-fold prism, 6-fold mandala, or Escher double horizon (G)">
              ${Fr.map(w=>`<option value="${w.id}" ${this.prismFold===w.id?"selected":""}>${w.label}</option>`).join("")}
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
            <button class="vs-chip is-compare ${this.dreamGameplay.getMode()!=="off"?"is-active":""}" data-act="cycle-dream-gameplay" type="button" title="Playable Dream-Walk Gameplay Prototype: cycle Off / Memory Attunement / Three-Sun Chaotic Era">${this.dreamGameplay.getMode()==="off"?"🎮 Play Dream":this.dreamGameplay.getMode()==="attunement"?"🎮 Attunement ON":"🎮 Chaotic Era ON"}</button>
            <button class="vs-chip is-psych ${this.chromaDriftOn?"is-active":""}" data-act="toggle-chroma-drift" type="button" title="Continuous luminance-preserving harmonic hue drift across the dreamworld (U)">${this.chromaDriftOn?"🌈 Drift ON":"🌈 Chroma Drift (U)"}</button>
            <button class="vs-chip is-psych ${this.dreamWarpOn?"is-active":""}" data-act="toggle-warp" type="button" title="Hypnotic Vertigo FOV breathing, liquid roll & organic horizon sway (B)">${this.dreamWarpOn?"🌀 Warp ON":"🌀 Dream Warp (B)"}</button>
            <button class="vs-chip is-psych" data-act="remix-trip" type="button" title="Generate a fresh harmonic combination of biome, blended filters, and 3D phenomenon (R)">🎲 Remix (R)</button>
            <button class="vs-chip is-compare" data-act="save-recipe" type="button" title="Save this exact biome, filter, lighting mood & FX recipe into your Showcase board (Y)">💾 Save (Y)</button>
            ${this.stageId==="dream_hub"||this.stageId==="dream_walk_threshold"?`<button class="vs-chip is-danger ${this.mirrorPruned?"is-active":""}" data-act="toggle-prune" type="button" title="Dissolve the Mirror shrine and step permanent Warmth H% down by -18% (K)">${this.mirrorPruned?"↺ Restore (90%)":"✂ Prune (-18% H)"}</button>`:""}
          </div>
        `)}if(e.supportsOverseerPhase&&t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Briefing Phase</span>
          ${Ut.map(h=>`<button class="vs-chip ${h.id===this.overseerPhase?"is-active":""}" data-phase="${h.id}" type="button">${h.label}</button>`).join("")}
          ${this.variant!=="0"?'<button class="vs-chip" data-act="replay-bloom" type="button">↻ Replay Point → Black Hole</button>':""}
          <button class="vs-chip is-compare ${this.autoTourPhases?"is-active":""}" data-act="toggle-phase-tour" type="button">${this.autoTourPhases?"❚❚ Tour ON":"▶ Auto-Tour Phases"}</button>
        </div>
      `),e.supportsPosture){const h=P0[this.personaId];t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Portrait</span>
          <button class="vs-chip ${this.personaId==="phantom_spouse"?"is-active":""}" data-persona="phantom_spouse" type="button">Spouse · Kitchen</button>
          <button class="vs-chip ${this.personaId==="phantom_upload_witness"?"is-active":""}" data-persona="phantom_upload_witness" type="button">Intake · Clinic</button>
          <button class="vs-chip ${this.personaId==="phantom_younger_self"?"is-active":""}" data-persona="phantom_younger_self" type="button">Younger Self · Mirror</button>
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Posture Glaze</span>
          ${h.map(m=>`<button class="vs-chip ${m===this.postureKey?"is-active":""}" data-posture="${m}" type="button">${m}</button>`).join("")}
        </div>
      `)}const i=[];if(e.supportsWarmth&&i.push(`
        <span class="vs-control-label">Warmth H%</span>
        <span class="vs-slider-wrap">
          <input id="vs-warmth-slider" type="range" min="18" max="100" step="1" value="${this.humanityPct}" />
          <span class="vs-slider-val" id="vs-warmth-val">${this.humanityPct}%</span>
        </span>
      `),this.stageId==="title"&&(this.variant==="a"||this.variant==="b"||this.variant==="c"||this.variant==="e")||this.stageId==="overseer_wakeup"&&this.variant!=="0"||this.stageId==="sibling_comms"&&(this.variant==="a"||this.variant==="b"||this.variant==="d"||this.variant==="e")||this.stageId==="hibernation_instruments"&&this.variant==="c"){const h=this.stageId==="title"&&this.variant==="e"&&this.cosmicSpectral==="default"?"ultraviolet_x":this.cosmicSpectral;i.push(`
        <button class="vs-chip is-psych" data-act="relativistic-flare" type="button" title="Launch an infalling plasma knot spiraling into the event horizon & photon ring (F)">✦ Relativistic Flare (F)</button>
        <select class="vs-select-chip" id="vs-cosmic-spectral" aria-label="Black Hole Spectral Band" title="Shift the Black Hole accretion & corona across scientific and trippy spectral bands">
          <option value="default" ${h==="default"?"selected":""}>Band: Default</option>
          <option value="infrared" ${h==="infrared"?"selected":""}>Band: JWST Infrared</option>
          <option value="cherenkov" ${h==="cherenkov"?"selected":""}>Band: Cherenkov Violet</option>
          <option value="solarized" ${h==="solarized"?"selected":""}>Band: Solarized Corona</option>
          <option value="biolum_abyss" ${h==="biolum_abyss"?"selected":""}>Band: Bioluminescent Abyss</option>
          <option value="ultraviolet_x" ${h==="ultraviolet_x"?"selected":""}>Band: Chandra X-Ray Jets</option>
          <option value="opal_prism" ${h==="opal_prism"?"selected":""}>Band: Opaline Prism</option>
          <option value="crimson_horizon" ${h==="crimson_horizon"?"selected":""}>Band: Blood Event Horizon</option>
        </select>
        <select class="vs-select-chip" id="vs-cosmic-time" aria-label="Cosmic Time Dilation" title="Dilate or freeze the Black Hole accretion & flare while still orbiting freely in 3D (Z toggles Freeze)">
          <option value="1" ${Math.abs(this.timeScale-1)<.05?"selected":""}>Time: 1.0×</option>
          <option value="0.25" ${Math.abs(this.timeScale-.25)<.05?"selected":""}>Time: 0.25× Slow</option>
          <option value="2.2" ${Math.abs(this.timeScale-2.2)<.05?"selected":""}>Time: 2.2× Hyper</option>
          <option value="0" ${this.timeScale===0?"selected":""}>Time: ⏸ Frozen</option>
        </select>
      `)}if(e.supportsVoicePulse&&i.push(`
        <button class="vs-chip ${this.voicePulse?"is-active":""}" data-act="toggle-voice" type="button">${this.voicePulse?"● Voice Pulse ON":"○ Voice Pulse OFF"}</button>
      `),i.length>0&&t.push(`<div class="vs-control-row">${i.join("")}</div>`),t.length===0){this.controlsRailEl.classList.add("is-hidden"),this.controlsRailEl.innerHTML="";return}const o=this.hudHidden||!!this.guidedTour?.isOpen()&&!this.guidedControlsOpen;this.controlsRailEl.classList.toggle("is-hidden",o),this.controlsRailEl.innerHTML=t.join(""),this.controlsRailEl.querySelectorAll("[data-filter]").forEach(h=>{h.addEventListener("click",()=>{const m=h.dataset.filter;this.filterId=m;const v=this.storeData[this.stageId]??={notes:{}};v.preferredFilter=m,v.preferredIntensity=this.filterIntensity,ja(this.storeData),this.walkEngine?.setFilter(m),this.quadMatrixOn&&(this.walkEngine?.setQuadMatrix(!0,this.resolveQuadFilters()),this.updateQuadOverlayUi(!0)),this.ambience.setFilter(m),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()})}),this.controlsRailEl.querySelector("#vs-left-filter")?.addEventListener("change",h=>{const m=h.target.value;this.splitLeftFilter=m,m==="raw"&&(this.blendModeOn=!1),this.walkEngine?.setSplitLeftFilter(m),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0,this.splitCompareOn&&this.blendModeOn&&m!=="raw"),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="swap-split"]')?.addEventListener("click",()=>{if(this.splitLeftFilter==="raw")return;const h=this.filterId;this.filterId=this.splitLeftFilter,this.splitLeftFilter=h,this.walkEngine?.setFilter(this.filterId),this.walkEngine?.setSplitLeftFilter(this.splitLeftFilter),this.ambience.setFilter(this.filterId),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-blend"]')?.addEventListener("click",()=>{this.splitLeftFilter!=="raw"&&(this.blendModeOn=!this.blendModeOn,this.walkEngine?.setSplitCompare(this.splitX,this.blendModeOn),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail())});const n=this.controlsRailEl.querySelector("#vs-blend-slider"),l=this.controlsRailEl.querySelector("#vs-blend-val");n?.addEventListener("input",()=>{const h=Number(n.value);this.splitX=h/100,l&&(l.textContent=`${h}%`),this.walkEngine?.setSplitCompare(this.splitX,!0),this.syncBrowserUrl()}),this.controlsRailEl.querySelector('[data-act="remix-trip"]')?.addEventListener("click",()=>{this.remixTrippyScene()}),this.controlsRailEl.querySelector('[data-act="save-recipe"]')?.addEventListener("click",()=>{this.saveCurrentCustomRecipe()}),this.controlsRailEl.querySelector("#vs-atmos-fx")?.addEventListener("change",h=>{const m=h.target.value;this.atmosphereFx=m,this.walkEngine?.setAtmosphereFx(m),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-light-mood")?.addEventListener("change",h=>{const m=h.target.value;this.lightMood=m,this.moodCycleOn=!1,this.walkEngine?.setMoodCycle(!1),this.walkEngine?.setLightMood(m),this.renderControlsRail(),this.syncBrowserUrl()}),this.controlsRailEl.querySelector('[data-act="toggle-mood-cycle"]')?.addEventListener("click",()=>{this.moodCycleOn=!this.moodCycleOn,this.walkEngine?.setMoodCycle(this.moodCycleOn),this.renderControlsRail(),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-prism-fold")?.addEventListener("change",h=>{const m=Number(h.target.value);this.prismFold=m,this.walkEngine?.setPrismFold(m),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-cam-rig")?.addEventListener("change",h=>{const m=h.target.value;this.camRigMode=m,this.walkEngine?.setCameraRigMode(m),this.syncBrowserUrl()}),this.controlsRailEl.querySelector("#vs-time-scale")?.addEventListener("change",h=>{const m=Number(h.target.value);this.timeScale=Number.isFinite(m)?m:1,this.walkEngine?.setTimeScale(this.timeScale),this.syncBrowserUrl()});const c=this.controlsRailEl.querySelector("#vs-intensity-slider"),d=this.controlsRailEl.querySelector("#vs-intensity-val");c?.addEventListener("input",()=>{const h=Number(c.value);this.filterIntensity=h/100,d&&(d.textContent=`${h}%`),this.walkEngine?.setIntensity(this.filterIntensity);const m=this.storeData[this.stageId]??={notes:{}};m.preferredIntensity=this.filterIntensity,ja(this.storeData)}),this.controlsRailEl.querySelector('[data-act="toggle-split"]')?.addEventListener("click",()=>{this.toggleSplitCompare()}),this.controlsRailEl.querySelector('[data-act="toggle-quad"]')?.addEventListener("click",()=>{this.toggleQuadMatrix()}),this.controlsRailEl.querySelector('[data-act="toggle-loupe"]')?.addEventListener("click",()=>{this.loupeOn=!this.loupeOn,this.loupeOn&&(this.splitCompareOn=!1,this.quadMatrixOn=!1,this.walkEngine?.setQuadMatrix(!1)),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0,!1),this.walkEngine?.setLoupeMode(this.loupeOn),this.updateSplitHandleUi(!0),this.updateQuadOverlayUi(!0),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-glide"]')?.addEventListener("click",()=>{this.toggleAutoGlide()}),this.controlsRailEl.querySelector('[data-act="toggle-filter-tour"]')?.addEventListener("click",()=>{this.setFilterTour(!this.filterTourOn)}),this.controlsRailEl.querySelector('[data-act="memory-pulse"]')?.addEventListener("click",()=>{this.triggerMemoryPulse(!1)}),this.controlsRailEl.querySelector('[data-act="cycle-dream-gameplay"]')?.addEventListener("click",()=>{const h=["off","attunement","chaotic_era"],m=h[(h.indexOf(this.dreamGameplay.getMode())+1)%h.length];this.dreamGameplay.setMode(m),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-warp"]')?.addEventListener("click",()=>{this.dreamWarpOn=!this.dreamWarpOn,this.walkEngine?.setDreamWarp(this.dreamWarpOn),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-chroma-drift"]')?.addEventListener("click",()=>{this.chromaDriftOn=!this.chromaDriftOn,this.walkEngine?.setChromaDrift(this.chromaDriftOn),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-landmark]").forEach(h=>{h.addEventListener("click",()=>{this.walkEngine?.teleportTo(h.dataset.landmark)})}),this.controlsRailEl.querySelector('[data-act="toggle-prune"]')?.addEventListener("click",()=>{this.runPruneRitual()}),this.controlsRailEl.querySelectorAll("[data-phase]").forEach(h=>{h.addEventListener("click",()=>{this.overseerPhase=h.dataset.phase,this.overseerPhase==="aperture_open"&&this.ambience.playOpticalAperture(),this.activateCurrentStage(!1)})}),this.controlsRailEl.querySelector('[data-act="replay-bloom"]')?.addEventListener("click",()=>{this.overseerPhase="point_bloom",this.cosmic?.replayColdStartBloom(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-phase-tour"]')?.addEventListener("click",()=>{this.setPhaseTour(!this.autoTourPhases)}),this.controlsRailEl.querySelectorAll("[data-persona]").forEach(h=>{h.addEventListener("click",()=>{this.personaId=h.dataset.persona,this.postureKey="base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.renderStageOverlay(),this.renderControlsRail()})}),this.controlsRailEl.querySelectorAll("[data-posture]").forEach(h=>{h.addEventListener("click",()=>{this.postureKey=h.dataset.posture??"base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderControlsRail()})});const u=this.controlsRailEl.querySelector("#vs-warmth-slider"),p=this.controlsRailEl.querySelector("#vs-warmth-val");u?.addEventListener("input",()=>{this.cancelWarmthAnim(),this.humanityPct=Number(u.value),p&&(p.textContent=`${this.humanityPct}%`),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.ambience.setMood(e.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.renderStageOverlay()}),this.controlsRailEl.querySelector('[data-act="relativistic-flare"]')?.addEventListener("click",()=>{this.triggerRelativisticFlare()}),this.controlsRailEl.querySelector("#vs-cosmic-spectral")?.addEventListener("change",h=>{const m=h.target.value;this.cosmicSpectral=m,this.cosmic?.setSpectralMode(m)}),this.controlsRailEl.querySelector("#vs-cosmic-time")?.addEventListener("change",h=>{const m=Number(h.target.value);this.timeScale=Number.isFinite(m)?m:1,this.cosmic?.setTimeScale(this.timeScale),this.walkEngine?.setTimeScale(this.timeScale)}),this.controlsRailEl.querySelector('[data-act="toggle-voice"]')?.addEventListener("click",()=>{this.voicePulse=!this.voicePulse,this.cosmic?.setVoicePulseEnabled(this.voicePulse),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.renderStageOverlay(),this.renderControlsRail()})}togglePick(){const e=this.storeData[this.stageId]??={notes:{}};e.pick===this.variant?delete e.pick:(e.pick=this.variant,ye(this.stageId).supportsEerieFilter&&(e.preferredFilter=this.filterId,e.preferredIntensity=this.filterIntensity)),ja(this.storeData),this.renderChrome()}stepStage(e){const t=Je.findIndex(i=>i.id===this.stageId),a=Je[(t+e+Je.length)%Je.length];this.setStage(a.id)}stepVariant(e){const t=ye(this.stageId),a=t.variants.findIndex(r=>r.key===this.variant),i=t.variants[(a+e+t.variants.length)%t.variants.length];this.setVariant(i.key)}toggleHud(e){this.hudHidden=e,this.renderChrome();const a=ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.walkHintEl.classList.toggle("is-hidden",!a||this.hudHidden),this.touchWalkBtn.classList.toggle("is-hidden",!a||this.hudHidden)}syncBrowserUrl(){try{const e=ye(this.stageId),t=Wr({stageId:this.stageId,variant:this.variant,supportsWalk:e.supportsWalk,supportsOverseerPhase:e.supportsOverseerPhase,supportsWarmth:e.supportsWarmth,filterId:this.filterId,leftFilterId:this.splitLeftFilter,intensity:this.filterIntensity,splitCompareOn:this.splitCompareOn,splitX:this.splitX,blendModeOn:this.blendModeOn,quadMatrixOn:this.quadMatrixOn,quadSetIdx:this.quadSetIdx,loupeOn:this.loupeOn,timeScale:this.timeScale,atmosphereFx:this.atmosphereFx,lightMood:this.lightMood,moodCycleOn:this.moodCycleOn,prismFold:this.prismFold,camRigMode:this.camRigMode,chromaDriftOn:this.chromaDriftOn,hueShiftDeg:this.hueShiftDeg,dreamWarpOn:this.dreamWarpOn,humanityPct:this.humanityPct,overseerPhase:this.overseerPhase});window.history.replaceState(null,"",`${window.location.pathname}${t}`)}catch{}}copyDeepLink(){this.syncBrowserUrl();const e=window.location.href;navigator.clipboard?.writeText(e).catch(()=>{}),this.linkCopiedText="✓ URL",this.linkCopiedTimer!==null&&window.clearTimeout(this.linkCopiedTimer),this.linkCopiedTimer=window.setTimeout(()=>{this.linkCopiedText="",this.renderChrome()},1800),this.renderChrome()}showEchoToast(e){const t=a=>a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");this.echoToastEl.innerHTML=`
      <div class="vs-echo-tag">${t(e.tag)}</div>
      <div class="vs-echo-title">${t(e.title)}</div>
      <div class="vs-echo-whisper">“${t(e.whisper)}”</div>
    `,this.echoToastEl.classList.add("is-visible"),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.echoTimer=window.setTimeout(()=>{this.echoToastEl.classList.remove("is-visible")},4600)}openModal(e){this.modalKind=e,this.copyStatusText="",this.modalBackdropEl.classList.remove("is-hidden"),this.renderModal()}closeModal(){this.modalKind="",this.modalBackdropEl.classList.add("is-hidden"),this.modalBackdropEl.innerHTML="",this.renderChrome()}renderModal(){if(this.modalKind==="note"){const n=ye(this.stageId),l=n.variants.find(p=>p.key===this.variant)??n.variants[0],c=this.storeData[this.stageId]??={notes:{}},d=c.notes[this.variant]??"";this.modalBackdropEl.innerHTML=`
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
      `;const u=this.modalBackdropEl.querySelector("#vs-note-input");u&&(u.value=d,u.focus(),u.addEventListener("input",()=>{c.notes[this.variant]=u.value,ja(this.storeData)})),this.modalBackdropEl.querySelectorAll('[data-m="close"]').forEach(p=>p.addEventListener("click",()=>this.closeModal())),this.modalBackdropEl.querySelector('[data-m="board"]')?.addEventListener("click",()=>this.openModal("board"));return}const e=new Map;for(const n of Je){const l=e.get(n.groupLabel)??[];l.push(n),e.set(n.groupLabel,l)}const t=Je.filter(n=>!!this.storeData[n.id]?.pick).length,a=[...e.entries()].map(([n,l])=>`
        <div>
          <div class="vs-board-group-title">${n}</div>
          <div class="vs-board-grid">
            ${l.map(c=>{const d=this.storeData[c.id],u=d?.pick?c.variants.find(h=>h.key===d.pick):null,p=d?.notes&&Object.values(d.notes).some(h=>!!h?.trim());return`
                  <button class="vs-board-item ${c.id===this.stageId?"is-current":""}" data-jump="${c.id}" type="button">
                    <div class="vs-board-item-top">
                      <span>${String(c.index).padStart(2,"0")} · ${c.variants.length} VARIANTS</span>
                      <span>${p?"✎ NOTE":""}</span>
                    </div>
                    <div class="vs-board-item-title">${c.title}</div>
                    <div class="vs-board-item-pick">${u?`★ ${u.badge} · ${u.name}`:"— Not picked yet"}</div>
                  </button>
                `}).join("")}
          </div>
        </div>
      `).join(""),i=`
      <div>
        <div class="vs-board-group-title">★ CLAUDE OPUS CURATED TRAILER PICKS (1-CLICK JUMP)</div>
        <div class="vs-board-grid">
          ${Ri.map(n=>`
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
    `,r=this.customRecipes.length>0?`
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
    `:"",o=`
      <div>
        <div class="vs-board-group-title">✦ TRIPPY LAB · ${gs.length} CURATED ALCHEMY RECIPES (14 FILTERS · 10 BIOMES · 6 LIGHTING MOODS · 6 LENSES)</div>
        <div class="vs-board-grid">
          ${gs.map(n=>`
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
        <div class="vs-modal-body">${r}${o}${i}${a}</div>
        <div class="vs-modal-foot">
          <span>${t} / ${Je.length} stages picked · ${this.customRecipes.length} custom recipes · Live game runtime untouched</span>
          <a class="vs-dock-btn" href="?" style="text-decoration:none;">EXIT TO LIVE GAME ↗</a>
        </div>
      </section>
    `,this.modalBackdropEl.querySelectorAll("[data-custom-recipe]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.customRecipe,c=this.customRecipes.find(d=>d.id===l);c&&(this.closeModal(),this.applyTrippyRecipe(c))})}),this.modalBackdropEl.querySelectorAll("[data-del-recipe]").forEach(n=>{n.addEventListener("click",l=>{l.stopPropagation();const c=n.dataset.delRecipe;this.customRecipes=this.customRecipes.filter(d=>d.id!==c),Oi(this.customRecipes),this.renderModal()})}),this.modalBackdropEl.querySelectorAll("[data-trippy]").forEach(n=>{n.addEventListener("click",()=>{const l=Number(n.dataset.trippy),c=gs.find(d=>d.rank===l);c&&(this.closeModal(),this.applyTrippyRecipe(c))})}),this.modalBackdropEl.querySelectorAll("[data-opus]").forEach(n=>{n.addEventListener("click",()=>{const l=Number(n.dataset.opus),c=Ri.find(d=>d.rank===l);c&&(this.closeModal(),this.applyOpusPreset(c))})}),this.modalBackdropEl.querySelectorAll("[data-jump]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.jump;this.closeModal(),this.setStage(l)})}),this.modalBackdropEl.querySelector('[data-m="close"]')?.addEventListener("click",()=>this.closeModal()),this.modalBackdropEl.querySelector('[data-m="export"]')?.addEventListener("click",()=>this.downloadMarkdown()),this.modalBackdropEl.querySelector('[data-m="copy"]')?.addEventListener("click",()=>{const n=Li(this.storeData,this.customRecipes);navigator.clipboard?.writeText(n).then(()=>{this.copyStatusText="✓ COPIED",this.renderModal()})})}applyTrippyRecipe(e){this.stageId=e.stageId,this.variant=e.variant,this.filterId=e.filter,this.filterIntensity=e.intensity,this.humanityPct=e.warmthPct,this.atmosphereFx=e.atmosphereFx??"none",this.lightMood=e.lightMood??"default",this.prismFold=e.prismFold??0,this.camRigMode=e.camRigMode??"eye",this.chromaDriftOn=!!e.chromaDrift,this.hueShiftDeg=0,this.dreamWarpOn=!!e.dreamWarp,this.cosmicSpectral=e.cosmicSpectral??"default",e.leftFilter?(this.splitCompareOn=!0,this.splitLeftFilter=e.leftFilter,this.splitX=e.blendMix??.5,this.blendModeOn=!0):(this.splitCompareOn=!1,this.blendModeOn=!1),this.activateCurrentStage(!1),e.cosmicSpectral&&this.cosmic?.setSpectralMode(e.cosmicSpectral),this.showEchoToast({tag:`TRIPPY LAB · ${e.tag}`,title:e.title,whisper:e.note})}applyOpusPreset(e){this.stageId=e.stageId,this.variant=e.variant,this.splitCompareOn=!1,this.blendModeOn=!1,this.atmosphereFx="none",this.lightMood="default",this.prismFold=0,this.camRigMode="eye",this.chromaDriftOn=!1,this.hueShiftDeg=0,this.dreamWarpOn=!1,this.cosmicSpectral="default",typeof e.warmthPct=="number"&&(this.humanityPct=e.warmthPct),e.filter&&(this.filterId=e.filter),typeof e.intensity=="number"&&(this.filterIntensity=e.intensity),e.stageId==="dialogue_dream"&&(this.personaId="phantom_spouse",this.postureKey="base"),this.activateCurrentStage(!1),e.landmark&&this.walkEngine?.teleportTo(e.landmark)}downloadMarkdown(){const e=Li(this.storeData,this.customRecipes),t=new Blob([e],{type:"text/markdown;charset=utf-8"}),a=URL.createObjectURL(t),i=document.createElement("a");i.href=a,i.download="instance-1419-visual-direction.md",i.click(),window.setTimeout(()=>URL.revokeObjectURL(a),3e3)}toggleSplitCompare(){ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.splitCompareOn=!this.splitCompareOn,this.splitCompareOn&&(this.quadMatrixOn=!1,this.loupeOn=!1,this.walkEngine?.setQuadMatrix(!1),this.walkEngine?.setLoupeMode(!1)),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0),this.updateSplitHandleUi(!0),this.updateQuadOverlayUi(!0),this.renderControlsRail())}toggleQuadMatrix(){ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.quadMatrixOn=!this.quadMatrixOn,this.quadMatrixOn&&(this.splitCompareOn=!1,this.loupeOn=!1,this.walkEngine?.setSplitCompare(0,!1),this.walkEngine?.setLoupeMode(!1)),this.walkEngine?.setQuadMatrix(this.quadMatrixOn,this.resolveQuadFilters()),this.updateSplitHandleUi(!0),this.updateQuadOverlayUi(!0),this.renderControlsRail(),this.syncBrowserUrl())}setPhaseTour(e){this.autoTourPhases=e,this.phaseTourTimer!==null&&(window.clearInterval(this.phaseTourTimer),this.phaseTourTimer=null),e&&(this.phaseTourTimer=window.setInterval(()=>{if(this.stageId!=="overseer_wakeup"){this.setPhaseTour(!1);return}const t=Ut.findIndex(i=>i.id===this.overseerPhase),a=Ut[(t+1)%Ut.length];this.overseerPhase=a.id,this.activateCurrentStage(!1),a.id==="point_bloom"&&this.cosmic?.replayColdStartBloom()},4500)),this.renderControlsRail()}toggleAutoGlide(){ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.autoGlideOn=!this.autoGlideOn,this.walkEngine?.setAutoGlide(this.autoGlideOn),this.renderControlsRail())}setFilterTour(e){const a=ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");if(!(e&&!a)){if(this.filterTourOn=e,this.filterTourTimer!==null&&(window.clearInterval(this.filterTourTimer),this.filterTourTimer=null),e){this.autoGlideOn||(this.autoGlideOn=!0,this.walkEngine?.setAutoGlide(!0));const i=Ge.filter(r=>r.category==="psychedelic");this.filterTourTimer=window.setInterval(()=>{if(!ye(this.stageId).supportsWalk||this.stageId==="dream_hub"&&this.variant==="0"){this.setFilterTour(!1);return}const o=i.findIndex(l=>l.id===this.filterId),n=i[(o+1)%i.length];this.filterId=n.id,this.walkEngine?.setFilter(n.id),this.syncBrowserUrl(),this.showEchoToast({tag:"5-FILTER TOUR",title:n.label,whisper:n.shortDesc}),this.renderControlsRail()},6e3)}this.renderControlsRail()}}selectFilterByHotkey(e){if(!(ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")))return!1;const r={0:"filmic_clean",1:"oneiric_mikoshi",2:"impasto_reverie",3:"opaline_mirage",4:"lucid_palimpsest",5:"velvet_phosphene",6:"shimmer_refraction",7:"kintsugi_cyanotype",8:"abyssal_stargate",9:"melting_solarium","-":"bioluminescent_sumie","=":"stained_glass_caustics"}[e];if(!r)return!1;this.filterId=r;const o=this.storeData[this.stageId]??={notes:{}};return o.preferredFilter=r,o.preferredIntensity=this.filterIntensity,ja(this.storeData),this.walkEngine?.setFilter(r),this.ambience.setFilter(r),this.renderControlsRail(),this.syncBrowserUrl(),!0}cancelWarmthAnim(){this.warmthAnimRaf!==null&&(cancelAnimationFrame(this.warmthAnimRaf),this.warmthAnimRaf=null)}animateWarmthTo(e,t){this.cancelWarmthAnim();const a=this.humanityPct,i=Math.max(18,Math.min(100,Math.round(e))),r=performance.now(),o=ye(this.stageId),n=l=>{const c=Math.min(1,(l-r)/Math.max(1,t)),d=1-Math.pow(1-c,3),u=Math.round(a+(i-a)*d);this.humanityPct=u,this.walkEngine?.setWarmth(u),this.dreamCanvas?.setState(u,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(u),this.ambience.setMood(o.supportsWalk||this.stageId==="dialogue_dream",u);const p=this.controlsRailEl.querySelector("#vs-warmth-slider"),h=this.controlsRailEl.querySelector("#vs-warmth-val");p&&(p.value=String(u)),h&&(h.textContent=`${u}%`),c<1?this.warmthAnimRaf=requestAnimationFrame(n):(this.warmthAnimRaf=null,this.syncBrowserUrl())};this.warmthAnimRaf=requestAnimationFrame(n)}triggerMemoryPulse(e=!1){!(ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0"))||!this.walkEngine||(this.walkEngine.triggerMemoryPulse(void 0,e),this.ambience.playMemoryPulse(e?28:this.humanityPct))}triggerRelativisticFlare(){!this.cosmic||this.mountCosmic.classList.contains("is-hidden")||(this.cosmic.triggerRelativisticFlare(),this.ambience.playRelativisticFlare())}saveCurrentCustomRecipe(e){const t=ye(this.stageId),a=t.variants.find(d=>d.key===this.variant)??t.variants[0],i=Ge.find(d=>d.id===this.filterId),r=this.splitCompareOn&&this.blendModeOn&&this.splitLeftFilter!=="raw"?Ge.find(d=>d.id===this.splitLeftFilter):void 0,o=this.lightMood!=="default"?` · ${Ft.find(d=>d.id===this.lightMood)?.label.replace("Light: ","")}`:"",n=this.atmosphereFx!=="none"?` · ${Ya.find(d=>d.id===this.atmosphereFx)?.label.replace("Atmos: ","")}`:"",l=e?.trim()||`${a.name.replace(/^0×A · /,"").replace(/ \(3D\)$/,"")} × ${i?.label.replace(/^\d+ · /,"")??this.filterId}`,c={id:`custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,createdAt:new Date().toISOString(),rank:100+this.customRecipes.length+1,tag:`SAVED #${this.customRecipes.length+1} · ${this.stageId.replace(/_/g," ").toUpperCase()}`,title:l,stageId:this.stageId,variant:this.variant,filter:this.filterId,leftFilter:r?r.id:void 0,blendMix:r?this.splitX:void 0,intensity:this.filterIntensity,warmthPct:this.humanityPct,atmosphereFx:this.atmosphereFx,lightMood:this.lightMood,prismFold:this.prismFold,camRigMode:this.camRigMode,chromaDrift:this.chromaDriftOn,dreamWarp:this.dreamWarpOn,cosmicSpectral:this.cosmicSpectral,note:`${t.title} (${a.badge})${o}${n} · ${this.humanityPct}% Warmth`};return this.customRecipes=[c,...this.customRecipes].slice(0,24),Oi(this.customRecipes),this.showEchoToast({tag:"RECIPE SAVED (★ SHOWCASE)",title:c.title,whisper:`${c.note} — press V to open your saved gallery.`}),c}remixTrippyScene(){const e=ye(this.stageId);if(!(e.supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")))return;const a=Ge.filter(y=>y.category==="psychedelic"),i=a[Math.floor(Math.random()*a.length)],r=a.filter(y=>y.id!==i.id),o=r[Math.floor(Math.random()*r.length)],n=Math.random()<.65,l=Ya.map(y=>y.id),c=l[Math.floor(Math.random()*l.length)],d=Ft.map(y=>y.id),u=Math.random()<.5?d[Math.floor(Math.random()*d.length)]:"default",p=Math.random()<.45,h=Math.random()<.4?1+Math.floor(Math.random()*11):0,m=Math.random()<.3,v=e.variants.filter(y=>!(this.stageId==="dream_hub"&&y.key==="0")),f=v[Math.floor(Math.random()*v.length)];this.variant=f.key,this.filterId=i.id,this.filterIntensity=.84+Math.round(Math.random()*12)/100,this.atmosphereFx=c,this.lightMood=u,this.prismFold=h,this.chromaDriftOn=m,this.dreamWarpOn=p,n?(this.splitCompareOn=!0,this.splitLeftFilter=o.id,this.splitX=.38+Math.round(Math.random()*24)/100,this.blendModeOn=!0):(this.splitCompareOn=!1,this.blendModeOn=!1),this.activateCurrentStage(!0),this.walkEngine?.triggerMemoryPulse(void 0,this.humanityPct<45),this.ambience.setFilter(this.filterId),this.ambience.playMemoryPulse(this.humanityPct);const g=Ya.find(y=>y.id===c)?.label.replace("Atmos: ","")??"";this.showEchoToast({tag:"REMIX GENERATED",title:n?`${i.label.slice(4)} × ${o.label.slice(4)}`:i.label.slice(4),whisper:`${f.name} · ${g}${p?" · Dream Warp ON":""}`})}downloadSnapshot(){const e=this.walkEngine?.captureSnapshotDataUrl()??this.cosmic?.captureSnapshotDataUrl()??this.mountDreamCanvas.querySelector("canvas")?.toDataURL("image/png")??this.mountOverlayFx.querySelector("canvas")?.toDataURL("image/png")??null;if(!e)return;const t=`instance-1419-${this.stageId}-${this.variant}-${this.filterId}.png`,a=c=>{const d=document.createElement("a");d.href=c,d.download=t,d.click()},i=ye(this.stageId),r=i.variants.find(c=>c.key===this.variant),o=Ge.find(c=>c.id===this.filterId)?.label??this.filterId,n=Ft.find(c=>c.id===this.lightMood)?.label.replace("Light: ","")??"Default",l=new Image;l.onload=()=>{try{const c=document.createElement("canvas");c.width=l.width,c.height=l.height;const d=c.getContext("2d");if(!d){a(e);return}d.drawImage(l,0,0);const u=Math.round(Math.max(18,l.width*.018)),p=Math.round(Math.max(46,l.height*.068)),h=Math.min(l.width-u*2,Math.round(Math.max(420,l.width*.42))),m=u,v=l.height-u-p;d.fillStyle="rgba(6, 9, 16, 0.78)",d.fillRect(m,v,h,p),d.fillStyle="#f4b770",d.fillRect(m,v,3,p),d.strokeStyle="rgba(244, 183, 112, 0.32)",d.lineWidth=1,d.strokeRect(m+.5,v+.5,h-1,p-1);const f=Math.round(Math.max(11,p*.24)),g=Math.round(Math.max(13,p*.3));d.font=`600 ${f}px ui-monospace, SFMono-Regular, Menlo, monospace`,d.fillStyle="#f4b770",d.fillText(`INSTANCE-1419 · ${i.title.toUpperCase()} · VAR ${this.variant.toUpperCase()}`,m+14,v+Math.round(p*.4)),d.font=`500 ${g}px Georgia, serif`,d.fillStyle="#fff4e0";const y=i.supportsWalk?`${r?.name??this.variant}  ·  ${o}  ·  ${n}  ·  ${this.humanityPct}% Warmth`:`${r?.name??this.variant}  ·  ${this.humanityPct}% Warmth`;d.fillText(y,m+14,v+Math.round(p*.78),h-24),a(c.toDataURL("image/png"))}catch{a(e)}},l.onerror=()=>a(e),l.src=e,this.showEchoToast({tag:"POSTCARD EXPORTED",title:`${i.title} · ${this.variant.toUpperCase()}`,whisper:"Full-resolution editorial PNG stamped with active recipe metadata."})}runPruneRitual(){if(!(!(ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0"))||!this.walkEngine)){if(this.mirrorPruned)this.mirrorPruned=!1,this.walkEngine.setMirrorPruned(!1),this.animateWarmthTo(90,900),this.showEchoToast({tag:"STUDIO RESET",title:"Room Restored",whisper:"Steamed Mirror and 90% Warmth baseline restored for comparison."});else{this.mirrorPruned=!0,this.walkEngine.setMirrorPruned(!0);const a=Math.max(18,this.humanityPct-18),i=this.walkEngine.getLandmarks().find(r=>r.id==="mirror");this.walkEngine.triggerMemoryPulse(i?i.lookAt:void 0,!0),this.ambience.playPruneDissolve(a),this.animateWarmthTo(a,2200),this.showEchoToast({tag:"PERMANENT PRUNE",title:`Max Warmth → ${a}%`,whisper:"The mirror dissolves into frost-ash. Warmth never climbs back."})}this.renderControlsRail()}}setCinemaTour(e){if(this.cinemaTourOn=e,this.cinemaTimer!==null&&(window.clearTimeout(this.cinemaTimer),this.cinemaTimer=null),this.cinemaCueTimer!==null&&(window.clearTimeout(this.cinemaCueTimer),this.cinemaCueTimer=null),!e){this.cinemaBarEl.classList.add("is-hidden"),this.cinemaBarEl.innerHTML="",this.toggleHud(!1);return}this.cinemaChapterIdx=0,this.toggleHud(!0),this.runCinemaChapter(0)}runCinemaChapter(e){if(!this.cinemaTourOn)return;const t=Ns[e%Ns.length];this.cinemaChapterIdx=e%Ns.length,this.stageId=t.stageId,this.variant=t.variant,t.filter&&(this.filterId=t.filter),this.filterIntensity=t.intensity??.88,this.humanityPct=t.warmthPct??90,this.atmosphereFx=t.atmosphereFx??"none",this.lightMood=t.lightMood??"default",this.prismFold=t.prismFold??0,this.chromaDriftOn=!!t.chromaDrift,this.hueShiftDeg=0,this.dreamWarpOn=!!t.dreamWarp,this.cosmicSpectral=t.cosmicSpectral??"default",t.overseerPhase&&(this.overseerPhase=t.overseerPhase),t.leftFilter?(this.splitCompareOn=!0,this.splitLeftFilter=t.leftFilter,this.splitX=t.blendMix??.5,this.blendModeOn=!0):(this.splitCompareOn=!1,this.blendModeOn=!1),this.autoGlideOn=!0,this.activateCurrentStage(!1),this.ambience.setFilter(this.filterId),this.cinemaBarEl.classList.remove("is-hidden"),this.cinemaBarEl.innerHTML=`
      <div class="vs-cinema-meta">
        <span class="vs-cinema-tag">${t.tag}</span>
        <strong class="vs-cinema-title">${t.title}</strong>
        <span class="vs-cinema-sub">${t.subtitle}</span>
      </div>
      <div class="vs-cinema-actions">
        <button class="vs-dock-btn" data-ct="next" type="button">NEXT ›</button>
        <button class="vs-dock-btn is-active" data-ct="exit" type="button">EXIT TOUR (ESC)</button>
      </div>
    `,this.cinemaBarEl.querySelector('[data-ct="next"]')?.addEventListener("click",()=>{this.cinemaTimer!==null&&window.clearTimeout(this.cinemaTimer),this.cinemaCueTimer!==null&&window.clearTimeout(this.cinemaCueTimer),this.runCinemaChapter(this.cinemaChapterIdx+1)}),this.cinemaBarEl.querySelector('[data-ct="exit"]')?.addEventListener("click",()=>{this.setCinemaTour(!1)}),t.triggerFlareAtMs?this.cinemaCueTimer=window.setTimeout(()=>{this.cinemaTourOn&&this.triggerRelativisticFlare()},t.triggerFlareAtMs):t.triggerPulseAtMs&&(this.cinemaCueTimer=window.setTimeout(()=>{this.cinemaTourOn&&this.triggerMemoryPulse(!1)},t.triggerPulseAtMs)),this.cinemaTimer=window.setTimeout(()=>{this.runCinemaChapter(this.cinemaChapterIdx+1)},t.durationMs)}handleKeyDown(e){if(e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLInputElement){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}if(!(e.ctrlKey||e.metaKey||e.altKey)){if(this.modalKind){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}if(this.cinemaTourOn&&e.key==="Escape"){e.preventDefault(),this.setCinemaTour(!1);return}if(e.key==="[")e.preventDefault(),this.stepVariant(-1);else if(e.key==="]")e.preventDefault(),this.stepVariant(1);else if(e.key.toLowerCase()==="p")e.preventDefault(),this.togglePick();else if(e.key.toLowerCase()==="v")e.preventDefault(),this.openModal("board");else if(e.key.toLowerCase()==="n")e.preventDefault(),this.openModal("note");else if(e.key.toLowerCase()==="h")e.preventDefault(),this.toggleHud(!this.hudHidden);else if(e.key.toLowerCase()==="c")e.preventDefault(),this.toggleAutoGlide();else if(e.key.toLowerCase()==="t")e.preventDefault(),this.setFilterTour(!this.filterTourOn);else if(e.key.toLowerCase()==="x")e.preventDefault(),this.toggleSplitCompare();else if(e.key.toLowerCase()==="q")e.preventDefault(),e.shiftKey&&this.quadMatrixOn?(this.quadSetIdx=(this.quadSetIdx+1)%It.length,this.walkEngine?.setQuadMatrix(!0,this.resolveQuadFilters()),this.updateQuadOverlayUi(!0),this.syncBrowserUrl()):this.toggleQuadMatrix();else if(e.key.toLowerCase()==="m")e.preventDefault(),this.triggerMemoryPulse(!1);else if(e.key.toLowerCase()==="k")e.preventDefault(),this.runPruneRitual();else if(e.key.toLowerCase()==="i"){if(ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){e.preventDefault();const a=Ft.findIndex(r=>r.id===this.lightMood),i=Ft[(a+1)%Ft.length];this.lightMood=i.id,this.walkEngine?.setLightMood(this.lightMood),this.renderControlsRail(),this.syncBrowserUrl()}}else if(e.key.toLowerCase()==="g")ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(e.preventDefault(),this.prismFold=(this.prismFold+1)%12,this.walkEngine?.setPrismFold(this.prismFold),this.renderControlsRail(),this.syncBrowserUrl());else if(e.key.toLowerCase()==="l"){if(ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){e.preventDefault();const a=["eye","levitate","aerial"];this.camRigMode=a[(a.indexOf(this.camRigMode)+1)%a.length],this.walkEngine?.setCameraRigMode(this.camRigMode),this.renderControlsRail(),this.syncBrowserUrl()}}else e.key.toLowerCase()==="o"?ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(e.preventDefault(),this.loupeOn=!this.loupeOn,this.loupeOn&&(this.splitCompareOn=!1),this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0,!1),this.walkEngine?.setLoupeMode(this.loupeOn),this.updateSplitHandleUi(!0),this.renderControlsRail(),this.syncBrowserUrl()):e.key.toLowerCase()==="z"?(e.preventDefault(),this.timeScale=this.timeScale===0?1:0,this.walkEngine?.setTimeScale(this.timeScale),this.cosmic?.setTimeScale(this.timeScale),this.renderControlsRail(),this.syncBrowserUrl()):e.key.toLowerCase()==="u"?ye(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(e.preventDefault(),this.chromaDriftOn=!this.chromaDriftOn,this.walkEngine?.setChromaDrift(this.chromaDriftOn),this.renderControlsRail(),this.syncBrowserUrl()):e.key.toLowerCase()==="r"?(e.preventDefault(),this.remixTrippyScene()):e.key.toLowerCase()==="y"?(e.preventDefault(),this.saveCurrentCustomRecipe()):e.key.toLowerCase()==="e"?(e.preventDefault(),this.setCinemaTour(!this.cinemaTourOn)):e.key.toLowerCase()==="f"&&!e.shiftKey?(e.preventDefault(),this.triggerRelativisticFlare()):e.key.toLowerCase()==="b"?(e.preventDefault(),this.dreamWarpOn=!this.dreamWarpOn,this.walkEngine?.setDreamWarp(this.dreamWarpOn),this.renderControlsRail()):/^[0-9\-=]$/.test(e.key)&&this.selectFilterByHotkey(e.key)&&e.preventDefault()}}dispose(){window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("pointermove",this.onSplitMoveBound),window.removeEventListener("pointerup",this.onSplitUpBound),window.removeEventListener("pointercancel",this.onSplitUpBound),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.cancelWarmthAnim(),this.phaseTourTimer!==null&&window.clearInterval(this.phaseTourTimer),this.filterTourTimer!==null&&window.clearInterval(this.filterTourTimer),this.cinemaTimer!==null&&window.clearTimeout(this.cinemaTimer),this.cinemaCueTimer!==null&&window.clearTimeout(this.cinemaCueTimer),this.linkCopiedTimer!==null&&window.clearTimeout(this.linkCopiedTimer),this.optics?.dispose(),this.dreamCanvas?.dispose(),this.dreamCloud?.dispose(),this.wakeup2D?.setActive(!1),this.cosmic?.dispose(),this.walkEngine?.dispose(),this.dreamGameplay.dispose(),this.feedbackDrawer.dispose(),this.guidedTour.dispose(),this.overlayFx.dispose(),this.ambience.dispose();const e=window;delete e.__i1419VisualStudio,this.root.remove()}}function R0(s){return new _0(s)}export{_0 as VisualStudioApp,R0 as mountVisualStudio};
