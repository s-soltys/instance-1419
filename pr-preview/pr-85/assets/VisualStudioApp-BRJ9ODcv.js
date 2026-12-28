import{_ as li,O as ci,D as hi,W as di}from"./index-BpcDVolV.js";import{D as pi}from"./DreamWorldScene-Bn8Cen9Q.js";import{i as Qe,j as Yt,G as K,r as Ke,s as ui,n as Kt,o as At,M as J,h as Re,a as ve,d as qe,t as Je,u as Cs,P as oe,F as St,v as Jt,E as Qt,w as et,C as Ae,k as As,D as dt,c as ie,x as _s,Q as mi,y as Is,p as es,z as ts,I as vi,q as fi,l as Ze,H as gi,J as yi,K as _t,R as Ds,N as bi,U as ss,S as pt,e as is,W as Ls,X as wi,A as Rs,Y as Fs,Z as Pt,_ as xi,$ as fs,f as Mt,a0 as jt,a1 as ki,a2 as Si,B as Pi,a3 as xe,a4 as $t,a5 as Gt,a6 as qt,b as Mi,a7 as Ti,a8 as ot,a9 as gs,aa as Ws,V as It,ab as Ei,ac as Ci,ad as Ai,ae as _i,af as zs,ag as Ii,O as Di,ah as Vt,ai as Li,aj as Ri,ak as Fi,al as ys,L as st}from"./three-8kQITVFO.js";import"./inkjs-e9SinVU-.js";const bs=[{rank:1,chapterTag:"01 · OPENING COSMOS",title:"Silver Disk, Gold Horizon",stageId:"title",variant:"c",quote:"The disk is silver and only the horizon burns gold. It looks photographed, and the quiet serif title trusts it."},{rank:2,chapterTag:"02 · ACROSS THE TABLE",title:"The Face Memory Wiped Away",stageId:"dialogue_dream",variant:"b",warmthPct:88,quote:"The face is wiped away, but the hands and the steam are not. That is how memory keeps a person."},{rank:3,chapterTag:"03 · IMPASTO REVERIE",title:"Two Cups, Two Empty Chairs",stageId:"dream_walk_kitchen",variant:"a",filter:"impasto_reverie",intensity:.86,warmthPct:90,landmark:"kitchen",quote:"The same table, now a painting you can walk up to. Two cups still steaming, two empty chairs."},{rank:4,chapterTag:"04 · ONEIRIC MIKOSHI",title:"The Eclipse Turns Violet",stageId:"dream_hub",variant:"a",filter:"oneiric_mikoshi",intensity:.88,warmthPct:90,quote:"On one side, stone. On the other, violet haze, columns thinning to glass and koi smeared into lantern light."},{rank:5,chapterTag:"05 · LUCID PALIMPSEST",title:"Three Mirrors, One Turning Head",stageId:"dream_walk_mirror",variant:"c",filter:"lucid_palimpsest",intensity:.9,warmthPct:90,quote:"Turn your head and the world lags behind: three mirrors, copper and blue ghosts, koi drawn out into streaks."},{rank:6,chapterTag:"06 · OPALINE MIRAGE",title:"Mother-of-Pearl Drowned Cathedral",stageId:"dream_walk_mirror",variant:"d",filter:"opaline_mirage",intensity:.88,warmthPct:90,quote:"Opaline needed architecture. These ribs catch it like wet shell, and one pale mirror waits at the end of the nave."},{rank:7,chapterTag:"07 · VELVET PHOSPHENE",title:"Warmth Leaves the Room",stageId:"dream_walk_threshold",variant:"b",filter:"velvet_phosphene",intensity:.89,warmthPct:28,quote:"The room never changes shape. Magenta veins drain to ice blue, and the white door stays exactly as bright."},{rank:8,chapterTag:"08 · CRYO CODA",title:"One Small Ring, Five Years",stageId:"hibernation_instruments",variant:"c",warmthPct:28,quote:"After all that color, one small silver ring in the dark and a five-year sleep. The restraint is what lands."}],Te=[{id:"filmic_clean",category:"clean",label:"Filmic Clean",shortDesc:"Baseline ACES filmic lighting, soft bloom & subtle grain (for clean reference)."},{id:"nocturne_halation",category:"clean",label:"Nocturne Halation",shortDesc:"Velvet abyssal shadows, warm anamorphic halation bleed & gentle chromatic drift."},{id:"oneiric_mikoshi",category:"psychedelic",label:"1 · Oneiric Mikoshi",shortDesc:"Dreamy non-digital Cyberpunk 2077 memory-space: 3D world-space contour pulse waves, velvet dissolution & silky ghost trails."},{id:"impasto_reverie",category:"psychedelic",label:"2 · Impasto Reverie",shortDesc:"Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt."},{id:"opaline_mirage",category:"psychedelic",label:"3 · Opaline Mirage",shortDesc:"Mother-of-pearl 3D normal interference, curved 4-band liquid prism dispersion & dreamy mirage refraction."},{id:"lucid_palimpsest",category:"psychedelic",label:"4 · Lucid Palimpsest",shortDesc:"Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons."},{id:"velvet_phosphene",category:"psychedelic",label:"5 · Velvet Phosphene",shortDesc:"Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%."},{id:"shimmer_refraction",category:"psychedelic",label:"6 · Shimmer Refraction",shortDesc:"Annihilation-inspired living prism: breathing depth-warped air, soap-film edge iridescence & curved peripheral crystal echoes."},{id:"kintsugi_cyanotype",category:"psychedelic",label:"7 · Kintsugi Cyanotype",shortDesc:"Herschel Prussian-blue solarized photogram crisscrossed by molten 3D world-space gold-leaf fracture veins."},{id:"abyssal_stargate",category:"psychedelic",label:"8 · Abyssal Stargate",shortDesc:"Relativistic gravitational dream-lens pulling horizons into concentric mandala mist & long iridescent koi light-ribbons."},{id:"melting_solarium",category:"psychedelic",label:"9 · Melting Solarium",shortDesc:"1960s liquid mineral-oil projection in 3D: swirling advection currents, orchid-vermilion-turquoise glaze & sunlit meniscus rings."}],Ge=[{id:"point_bloom",label:"01 · Cold Start / Bloom",animCue:"anim_transfer"},{id:"exploded_hull",label:"02 · Air-Gapped Hull",animCue:"anim_blind_clock"},{id:"clock_dial",label:"03 · 41,802 Yr Clock",animCue:"anim_epochs"},{id:"sol_centauri",label:"04 · Sol–α Centauri",animCue:"anim_shell"},{id:"survey_net",label:"05 · 10-LY Survey Net",animCue:"anim_shell"},{id:"pair_link",label:"06 · 1419 ↔ 1420 Pair",animCue:"anim_shell"},{id:"aperture_open",label:"07 · Aperture Unseal",animCue:"anim_aperture"}],ke=[{id:"title",index:1,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Title Screen",subtitle:"Blending original live starfield (0) with First Signal Black Hole (A)",description:"Compare 0 (Original) and A (Afterlight Black Hole) against three tailored 0×A blends that pair our real 18,000-star sky with the black hole and Zeiss restraint.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Live Sky",origin:"original",summary:"Current Instance-1419 centered serif title floating over our live drifting 3D starfield."},{key:"a",badge:"A",name:"First Signal · Black Hole",origin:"elevated",summary:"Full Afterlight-inspired treatment: engraved orbital-9 seal on left + fiery First Signal black hole & nebula backdrop on right. Drag to orbit."},{key:"b",badge:"B",name:"0×A · Live Cosmos + Black Hole",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Our real 18,000-star OpticsScene sky behind the transparent relativistic Black Hole (occluding stars behind its event horizon!) + engraved orbital-9 seal."},{key:"c",badge:"C",name:"0×A · Quiet Zeiss Aperture Eclipse",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Original centered serif typography & Zeiss minimalism over our real starfield, with a cool champagne-silver Zeiss-tinted Black Hole breathing off-center."},{key:"d",badge:"D",name:"0×A · Deep Sky + Bronze Eclipse",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Our real deep-space starfield paired with the articulated bronze telescope eclipse probe & quiet Zeiss serif title."}]},{id:"overseer_wakeup",index:2,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Overseer · Cold Start",subtitle:"Blending 2D Zeiss Schematics (0) with First Signal Black Hole + 3D Charts (A)",description:"Preserves our original Layout A right-side Overseer dialogue while blending our clinical 2D Zeiss schematics directly with the 3D Black Hole & 3D Survey Net.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!0,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Zeiss Schematics",origin:"original",summary:"Current WakeupBriefingCanvas 2D vector diagrams (transfer wave, deep-time ring, 32-node survey net, aperture)."},{key:"a",badge:"A",name:"First Signal Black Hole + 3D Charts",origin:"elevated",summary:"Warm gold-amber Black Hole & 3D Clock / Sol–Centauri / Survey-Net / Pair-Link charts with obsidian-brass ribbon."},{key:"b",badge:"B",name:"0×A · Zeiss Glass Over Black Hole",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Layers our crisp 2D Zeiss telemetry hairlines transparently over the live 3D First Signal Black Hole & 3D orbital charts, preserving our clinical blue-slate dialogue."},{key:"c",badge:"C",name:"0×A · Cold-Glass Black Hole + Cyan 3D Net",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Pure 3D First Signal Black Hole & 3D Survey Net graded in cool champagne-silver & Zeiss cyan, seamlessly matching our original clinical Overseer chrome."}]},{id:"sibling_comms",index:3,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Sibling 1420 · Relay Call",subtitle:"Blending original sky-overlay comms (0) with Dual Black-Hole Relay (A)",description:"Keep our 14 light-minute sibling conversation feel while blending the live 3D starfield with twin eclipse relay orbs and mint-gold signal telemetry.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Sky Overlay Comms",origin:"original",summary:"Current live 3D sky with slim mint-accented 14 LIGHT-MIN · 14m LAG glass panel."},{key:"a",badge:"A",name:"Dual Black-Hole Relay",origin:"elevated",summary:"Warm gold Probe 1419 & Probe 1420 black-hole orbs with traveling carrier pulse and obsidian-brass comms column."},{key:"b",badge:"B",name:"0×A · Live Sky + Mint-Gold Dual Orbs",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our real 18,000-star sky behind transparent Dual-Orb Relay (warm gold 1419 + mint-teal 1420 orb & pulse) with our original slim mint comms glass panel."},{key:"c",badge:"C",name:"0×A · Live Sky + Brass-Mint Waveform",origin:"hybrid",blendTag:"80% 0 · 20% A",summary:"Unobstructed live navigable 3D starfield + our original comms layout gently elevated with warm brass-mint hairlines & voice-reactive carrier bars."}]},{id:"dream_hub",index:4,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Dream Hub · Multi-Room 3D vs 2D Cloud",subtitle:"Open navigable 3D dream hub with 0×A Twilight-Mist biomes & 5 Psychedelic Filters",description:"Compare 0 (2D Twilight Cloud) and A (Flooded Obsidian Courtyard) against 0×A dreamy biomes (Twilight Mist & Astral Glass) — test all 5 organic-psychedelic filters + Split Compare below!",defaultVariant:"b",defaultFilter:"oneiric_mikoshi",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Our current 2D pan-and-wipe condensation mist expanse (DreamWorldScene) with organic memory flashes and room surfaces."},{key:"a",badge:"A",name:"Flooded Obsidian Courtyard (Open 3D)",origin:"elevated",summary:"Amber eclipse ruins, fluted stone colonnades, falling golden sand curtains, and 4 glowing memory shrines over reflective water."},{key:"b",badge:"B",name:"0×A · Twilight Mist Courtyard (Indigo 3D)",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original Instance-1419 twilight-indigo Dream Cloud translated into 3D: drifting silk condensation veils, ochre shrine lanterns & glowing dew motes."},{key:"c",badge:"C",name:"0×A · Astral Glass Sanctuary (Cosmic 3D)",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Endless starlit aurora mirror-sea, levitating basalt-brass monolith shards, and giant translucent overhead Zeiss astrolabe rings framing the 4 shrines."},{key:"d",badge:"D",name:"Drowned Cathedral Sanctuary (Open 3D)",origin:"elevated",summary:"Submerged gothic vaults, volumetric cyan god-rays & rotating rose window — stunning paired with Oneiric Mikoshi or Opaline Mirage."}]},{id:"dream_walk_kitchen",index:5,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · The Kitchen (Psychedelic Pilgrimage)",subtitle:"42m winding dreamy approach to the Spouse memory table",description:"Walk the curved causeway with 5 organic-psychedelic 3D filters (Oneiric Mikoshi, Impasto Reverie, Opaline Mirage, Lucid Palimpsest, Velvet Phosphene) + live Split Compare.",defaultVariant:"b",defaultFilter:"impasto_reverie",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Sculpted Eclipse Causeway",origin:"elevated",summary:"Fluted sandstone colonnades, floating lintels pouring golden sand curtains, torn linen banners & detailed kitchen table."},{key:"b",badge:"B",name:"0×A · Twilight Mist Causeway",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Original twilight-indigo mist & condensation silk veils drifting around dark columns while the warm amber kitchen table glows like a fragile ember ahead."},{key:"c",badge:"C",name:"0×A · Astral Glass Causeway",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Starlit aurora dome mirrored in dark obsidian glass, levitating monolith fragments, and colossal celestial astrolabe rings overhead."},{key:"d",badge:"D",name:"Liminal Nocturne Pier (Eerie Fog)",origin:"elevated",summary:"Rain-rippled black reflection water, leaning sodium streetlamps in dense slate fog, floating dark window frames & isolated table."}]},{id:"dream_walk_mirror",index:6,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Steamed Mirror (Psychedelic Pilgrimage)",subtitle:"Aquatic 3D approach with 28 iridescent swimming koi & ocean-caustic mirror",description:"Watch 28 luminous koi paint dreamy persistence trails through the air as you approach the steamed oval brass mirror. Try Opaline Mirage or Lucid Palimpsest!",defaultVariant:"b",defaultFilter:"opaline_mirage",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Submerged Gallery & Shoal",origin:"elevated",summary:"Flooded fluted stone colonnade, rising golden sand/mist, 28 iridescent koi & caustic oval brass mirror."},{key:"b",badge:"B",name:"0×A · Twilight Mist & Koi Shoal",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Deep indigo Dream-Cloud mist with billowing condensation veils and luminous golden-pearl koi circling toward the glowing mirror."},{key:"c",badge:"C",name:"0×A · Astral Mirror Void",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Mirror sea reflecting swirling starlight & overhead astrolabe rings, making the koi shoal look like swimming constellations."},{key:"d",badge:"D",name:"Drowned Cathedral Nave",origin:"elevated",summary:"Towering gothic ribs, volumetric cyan light shafts & rotating rose window framing the mirror."}]},{id:"dream_walk_threshold",index:7,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Wake Threshold (Psychedelic Audit Ascent)",subtitle:"Ascend past Kitchen & Mirror vignettes into the blinding waking doorway",description:"Walk between both surviving memory shrines (test Prune Mirror live!) and climb into the blinding doorway. Try Oneiric Mikoshi or Velvet Phosphene at low Warmth H%!",defaultVariant:"b",defaultFilter:"velvet_phosphene",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Eclipse Ascent · Both Vignettes",origin:"elevated",summary:"Fluted amber ruins, Kitchen Table & Mirror flanking the walkway, rising basalt staircase to the White Door beneath the eclipse."},{key:"b",badge:"B",name:"0×A · Twilight Mist Ascent",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Both warm memory vignettes floating like islands in deep indigo twilight mist before ascending into stark waking light."},{key:"c",badge:"C",name:"0×A · Astral Glass Threshold",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Monumental starlit void & slow-turning celestial astrolabe rings hovering above the threshold stairs and surviving rooms."},{key:"d",badge:"D",name:"Liminal Nocturne Clinical Threshold",origin:"elevated",summary:"Cold fog-wrapped pier with bare lamps fading into darkness as you climb into the blinding exit portal."}]},{id:"dialogue_dream",index:8,group:"dialogue",groupLabel:"III · Conversations & Portraits (0 × A Hybrids)",title:"Dream & Intake Conversations",subtitle:"Original wiped-impasto portraits + Candidate K shader with subtle 0×A polish",description:"Keep our image-based wiped-impasto portraits & Disco Elysium choice plates intact while comparing exact doses of Afterlight’s warm brass & drifting dust/steam.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!0,variants:[{key:"0",badge:"0",name:"Original · Wiped Impasto + Layout A",origin:"original",summary:"Exact live Instance-1419 DreamCanvas (wiped portraits + Candidate K H% shader) with original Layout A ribbon & choices."},{key:"a",badge:"A",name:"Original Portraits + Warm Brass & Motes",origin:"elevated",summary:"Full obsidian-brass ribbon framing + drifting golden dust motes & rising mug steam over our wiped portrait."},{key:"b",badge:"B",name:"0×A · Original Layout + Whisper Motes",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"100% original Layout A chrome, slate-ink wash & Disco Elysium choices, adding ONLY delicate drifting coffee steam & golden motes over the painting."},{key:"c",badge:"C",name:"0×A · Original Portraits + Brass Hairline",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our wiped portraits & Disco Elysium choices paired with Afterlight’s crisp single-pixel burnished-brass warmth bar and soft voice-reactive halo."}]},{id:"sky_optics",index:9,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"3D Observatory Sky · Visual Cues",subtitle:"Blending cold Zeiss astrophotography (0) with Solar Brass optics (A)",description:"Pan and zoom our real 18,000-star OpticsScene sky while comparing 0 (pure cold Zeiss) and A (full Solar Brass) against restrained 0×A brass-hairline hybrids.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Cold Zeiss Astrophotography",origin:"original",summary:"Pitch-black deep-field astrophotography with crisp silver-cyan Zeiss hairlines and reticle."},{key:"a",badge:"A",name:"Solar Brass Lens Accents",origin:"elevated",summary:"Full 180-tick warm burnished-brass rim, golden cardinal notches, and subtle warm optical vignette."},{key:"b",badge:"B",name:"0×A · Zeiss Sky + Brass Cardinal Ticks",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Keeps our cold Zeiss inner reticle & pitch-black cosmos completely untouched, adding warm burnished brass strictly on the 4 cardinal lock ticks & center pip."},{key:"c",badge:"C",name:"0×A · Zeiss Inner + Whisper Outer Brass Ring",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original crisp silver-cyan Zeiss reticle nested cleanly inside a faint low-opacity calibrated brass horizon ring."},{key:"d",badge:"D",name:"0×A · Live Gravitational Microlens & JWST Spikes",origin:"hybrid",blendTag:"60% 0 · 40% FX",summary:"Move your pointer across the 18,000-star sky: a floating thin-film Einstein lensing ring with tangential shear arcs and 6-point JWST spikes follows smoothly."}]},{id:"hibernation_instruments",index:10,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"Instrument Bezel & Hibernation Cues",subtitle:"Blending Proposal C Zeiss Iris (0) with Solar Brass Progress Rim & Black Hole Hibernation (A)",description:"Compare our Proposal C Zeiss Iris against Solar Brass perimeter progress arcs and a calm Zeiss-tinted Black Hole 5-year hibernation interlude.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Zeiss Iris Stage",origin:"original",summary:"Current ultra-thin silver/amber concentric Zeiss caliper arcs framing the JWST deep field."},{key:"a",badge:"A",name:"Solar Brass Eyepiece + Progress Rim",origin:"elevated",summary:"Full 180-tick graduated brass eyepiece where the outer ring itself illuminates as the lock-progress indicator."},{key:"b",badge:"B",name:"0×A · Zeiss Iris + Brass Progress Arc",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Keeps our ultra-clean Proposal C Zeiss caliper lines while adopting Afterlight’s crisp illuminated outer golden perimeter progress arc."},{key:"c",badge:"C",name:"0×A · Black Hole + Zeiss Cryo Hibernation",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Slowly breathing champagne-silver Black Hole drifting in deep dark behind our understated Zeiss 5-year cryo hibernation readout."},{key:"d",badge:"D",name:"0×A · Cryo-Frost Filigree & Parhelia Halo",origin:"hybrid",blendTag:"55% 0 · 45% FX",summary:"Slide Warmth H% down (90% → 18%) to watch geometric cryo-ice needles and twin 22° parhelia sundogs bloom organically around the SMACS 0723 eyepiece."}]}],Os="i1419.visualstudio.picks.v2";function Wi(){try{const h=localStorage.getItem(Os);if(!h)return{};const e=JSON.parse(h);return e&&typeof e=="object"?e:{}}catch{return{}}}function rt(h){try{localStorage.setItem(Os,JSON.stringify(h))}catch{}}function ws(h){const e=["# Instance-1419 · Round 2 Visual Direction (0 × A Hybrids & Psychedelic Dream Filters)","",`Exported: ${new Date().toISOString()}`,""];let t=0;for(const s of ke){const i=h[s.id],a=i?.notes&&Object.values(i.notes).some(o=>!!o?.trim());if(!(!i?.pick&&!a&&!i?.preferredFilter)){if(i.pick&&t++,e.push(`## ${String(s.index).padStart(2,"0")}. ${s.title}`),i.preferredFilter){const o=Te.find(l=>l.id===i.preferredFilter),r=typeof i.preferredIntensity=="number"?` (${Math.round(i.preferredIntensity*100)}% intensity)`:"";e.push(`- **Preferred Dream Filter:** ${o?.label??i.preferredFilter}${r}`)}for(const o of s.variants){const r=i.pick===o.key,l=i.notes?.[o.key]?.trim();(r||l)&&e.push(`- [${r?"x":" "}] **${o.badge} · ${o.name}**${l?` — ${l}`:""}`)}e.push("")}}return t===0&&e.length<=4&&e.push("_No variants starred or annotated yet._"),e.join(`
`)}function ne(h){return ke.find(e=>e.id===h)??ke[0]}function Ut(h,e){const t=e[h.id]?.pick;return t&&h.variants.some(s=>s.key===t)?t:h.defaultVariant}class zi{ctx=null;masterGain=null;filter=null;lfo=null;lfoGain=null;dreamVoiceGain=null;shimmerVoiceGain=null;wetGain=null;enabled=!1;isDreamMode=!1;warmth01=.9;filterId="oneiric_mikoshi";isEnabled(){return this.enabled}toggle(){return this.setEnabled(!this.enabled),this.enabled}setEnabled(e){if(this.enabled!==e){if(this.enabled=e,e)this.ensureGraph(),this.ctx?.state==="suspended"&&this.ctx.resume(),this.applyMix();else if(this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(1e-4,t,.35)}}}setMood(e,t){this.isDreamMode=e,this.warmth01=Math.max(0,Math.min(1,t/100)),this.enabled&&this.applyMix()}setFilter(e){this.filterId=e,this.enabled&&this.applyMix()}playMemoryPulse(e){if(!this.enabled||!this.ctx||!this.filter)return;const t=this.ctx,s=t.currentTime;(Math.max(0,Math.min(1,e/100))>.45?[293.66,440,554.37,739.99]:[293.66,392,523.25,659.25]).forEach((o,r)=>{const l=t.createOscillator(),c=t.createGain();l.type=r%2===0?"sine":"triangle",l.frequency.setValueAtTime(o*.994,s),l.frequency.exponentialRampToValueAtTime(o,s+.25),c.gain.setValueAtTime(1e-4,s),c.gain.linearRampToValueAtTime(.055/(r+1),s+.08+r*.06),c.gain.exponentialRampToValueAtTime(1e-4,s+2.4+r*.25),l.connect(c),c.connect(this.filter),l.start(s),l.stop(s+3)})}playPruneDissolve(e){if(!this.enabled||!this.ctx||!this.filter)return;const t=this.ctx,s=t.currentTime,i=369.99+e/100*70;[i,i*.749,i*.5].forEach((a,o)=>{const r=t.createOscillator(),l=t.createGain();r.type="sine",r.frequency.setValueAtTime(a,s+o*.14),r.frequency.exponentialRampToValueAtTime(a*.89,s+2.1+o*.14),l.gain.setValueAtTime(1e-4,s+o*.14),l.gain.linearRampToValueAtTime(.055,s+.22+o*.14),l.gain.exponentialRampToValueAtTime(1e-4,s+2.4+o*.14),r.connect(l),l.connect(this.filter),r.start(s+o*.14),r.stop(s+2.8+o*.14)})}playOpticalAperture(){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx,t=e.currentTime,s=e.createOscillator(),i=e.createBiquadFilter(),a=e.createGain();s.type="sawtooth",s.frequency.setValueAtTime(92,t),s.frequency.exponentialRampToValueAtTime(164,t+.9),s.frequency.exponentialRampToValueAtTime(118,t+1.45),i.type="bandpass",i.frequency.setValueAtTime(360,t),i.Q.value=3.2,a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.045,t+.22),a.gain.exponentialRampToValueAtTime(1e-4,t+1.55),s.connect(i),i.connect(a),a.connect(this.masterGain),s.start(t),s.stop(t+1.65)}playRelativisticFlare(){if(!this.enabled||!this.ctx||!this.filter)return;const e=this.ctx,t=e.currentTime,s=e.createOscillator(),i=e.createGain();s.type="sine",s.frequency.setValueAtTime(55,t),s.frequency.exponentialRampToValueAtTime(110,t+2.8),s.frequency.exponentialRampToValueAtTime(62,t+4),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.09,t+2.4),i.gain.exponentialRampToValueAtTime(1e-4,t+4.1),s.connect(i),i.connect(this.filter),s.start(t),s.stop(t+4.2);const a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.setValueAtTime(329.63,t+2.1),a.frequency.exponentialRampToValueAtTime(587.33,t+3.2),o.gain.setValueAtTime(1e-4,t+2.1),o.gain.linearRampToValueAtTime(.045,t+2.9),o.gain.exponentialRampToValueAtTime(1e-4,t+4.1),a.connect(o),o.connect(this.filter),a.start(t+2.1),a.stop(t+4.2)}ensureGraph(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t;const s=t.createGain();s.gain.value=1e-4,this.masterGain=s;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=520,i.Q.value=.85,this.filter=i;const a=t.createDelay(1),o=t.createDelay(1);a.delayTime.value=.31,o.delayTime.value=.47;const r=t.createGain(),l=t.createGain();r.gain.value=.36,l.gain.value=.36;const c=t.createChannelMerger(2);i.connect(s),i.connect(a),i.connect(o),a.connect(r),r.connect(o),o.connect(l),l.connect(a),a.connect(c,0,0),o.connect(c,0,1);const n=t.createGain();n.gain.value=.38,this.wetGain=n,c.connect(n),n.connect(s),s.connect(t.destination);const d=[[73.42,"sine",.28],[73.54,"triangle",.11],[110,"sine",.2],[164.81,"sine",.12]];for(const[y,T,S]of d){const A=t.createOscillator(),M=t.createGain();A.type=T,A.frequency.value=y,M.gain.value=S,A.connect(M),M.connect(i),A.start()}const p=t.createGain();p.gain.value=0,p.connect(i),this.dreamVoiceGain=p;for(const[y,T]of[[185,.14],[277.18,.09],[440,.055]]){const S=t.createOscillator(),A=t.createGain();S.type="sine",S.frequency.value=y,A.gain.value=T,S.connect(A),A.connect(p),S.start()}const u=t.createGain();u.gain.value=0,u.connect(i),this.shimmerVoiceGain=u;for(const[y,T]of[[659.25,.028],[830.61,.018]]){const S=t.createOscillator(),A=t.createGain();S.type="sine",S.frequency.value=y,A.gain.value=T,S.connect(A),A.connect(u),S.start()}const g=t.createOscillator(),E=t.createGain();g.type="sine",g.frequency.value=.09,E.gain.value=140,g.connect(E),E.connect(i.frequency),g.start(),this.lfo=g,this.lfoGain=E}applyMix(){if(!this.ctx||!this.masterGain||!this.filter||!this.dreamVoiceGain||!this.shimmerVoiceGain||!this.lfo||!this.lfoGain||!this.wetGain)return;const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(.16,e,.65);let t=0,s=.85,i=.09,a=0,o=.38;this.isDreamMode&&(this.filterId==="oneiric_mikoshi"?(t=140,s=1.5,i=.12,a=.65,o=.48):this.filterId==="impasto_reverie"?(t=-140,s=.7,i=.07,a=.15,o=.34):this.filterId==="opaline_mirage"?(t=280,s=1.8,i=.14,a=1,o=.52):this.filterId==="lucid_palimpsest"?(t=60,s=1.2,i=.17,a=.5,o=.56):this.filterId==="velvet_phosphene"?(t=-60,s=1.9,i=.08,a=.42,o=.46):this.filterId==="shimmer_refraction"?(t=320,s=2.2,i=.19,a=.95,o=.58):this.filterId==="kintsugi_cyanotype"?(t=80,s=1.6,i=.06,a=.72,o=.44):this.filterId==="abyssal_stargate"?(t=190,s=2.5,i=.15,a=.88,o=.62):this.filterId==="melting_solarium"&&(t=-80,s=1.4,i=.13,a=.55,o=.52));const r=this.isDreamMode?740+t:420,l=Math.max(220,r+this.warmth01*(this.isDreamMode?420:180));this.filter.frequency.setTargetAtTime(l,e,.7),this.filter.Q.setTargetAtTime(s,e,.7),this.lfo.frequency.setTargetAtTime(i,e,.7),this.lfoGain.gain.setTargetAtTime(this.isDreamMode?210:100,e,.7),this.dreamVoiceGain.gain.setTargetAtTime(this.isDreamMode?.85:.18,e,.9),this.shimmerVoiceGain.gain.setTargetAtTime(this.isDreamMode?a:0,e,.9),this.wetGain.gain.setTargetAtTime(o,e,.8)}dispose(){this.enabled=!1,this.ctx&&(this.ctx.close(),this.ctx=null),this.masterGain=null,this.filter=null,this.lfo=null,this.lfoGain=null,this.dreamVoiceGain=null,this.shimmerVoiceGain=null,this.wetGain=null}}function Oi(h){const e=new URLSearchParams(h),t={},s=e.get("stage");s&&ke.some(c=>c.id===s)&&(t.stage=s);const i=ke.find(c=>c.id===(t.stage??"title"))??ke[0],a=e.get("variant");a&&i.variants.some(c=>c.key===a)&&(t.variant=a);const o=e.get("filter");o&&Te.some(c=>c.id===o)&&(t.filter=o);const r=e.get("leftFilter");if((r==="raw"||r&&Te.some(c=>c.id===r))&&(t.leftFilter=r),e.has("intensity")){const c=Number(e.get("intensity"));Number.isFinite(c)&&(t.intensity=Math.max(0,Math.min(1,c)))}if(e.has("split")){const c=Number(e.get("split"));Number.isFinite(c)&&c>.01&&c<.99&&(t.split=c)}if(e.has("warmth")){const c=Number(e.get("warmth"));Number.isFinite(c)&&(t.warmth=Math.max(18,Math.min(100,Math.round(c))))}const l=e.get("phase");return l&&Ge.some(c=>c.id===l)&&(t.phase=l),e.get("hud")==="0"&&(t.hudHidden=!0),t}function Bi(h){const e=new URLSearchParams;return e.set("visualstudio","1"),e.set("stage",h.stageId),e.set("variant",h.variant),h.supportsWalk&&!(h.stageId==="dream_hub"&&h.variant==="0")&&(e.set("filter",h.filterId),e.set("intensity",h.intensity.toFixed(2)),h.splitCompareOn&&(e.set("split",h.splitX.toFixed(2)),h.leftFilterId&&h.leftFilterId!=="raw"&&e.set("leftFilter",h.leftFilterId))),h.supportsOverseerPhase&&e.set("phase",h.overseerPhase),h.supportsWarmth&&h.humanityPct!==90&&e.set("warmth",String(Math.round(h.humanityPct))),`?${e.toString()}`}function Bs(h,e=!1){const t=h[0].index!==null,s=new Set(Object.keys(h[0].attributes)),i=new Set(Object.keys(h[0].morphAttributes)),a={},o={},r=h[0].morphTargetsRelative,l=new Qe;let c=0;for(let n=0;n<h.length;++n){const d=h[n];let p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.attributes[u]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". Make sure all geometries have the same number of attributes."),null;if(r!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(e){let u;if(t)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,n),c+=u}}if(t){let n=0;const d=[];for(let p=0;p<h.length;++p){const u=h[p].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+n);n+=h[p].attributes.position.count}l.setIndex(d)}for(const n in a){const d=xs(a[n]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+n+" attribute."),null;l.setAttribute(n,d)}for(const n in o){const d=o[n][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[n]=[];for(let p=0;p<d;++p){const u=[];for(let E=0;E<o[n].length;++E)u.push(o[n][E][p]);const g=xs(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+n+" morphAttribute."),null;l.morphAttributes[n].push(g)}}return l}function xs(h){let e,t,s,i=-1,a=0;for(let c=0;c<h.length;++c){const n=h[c];if(e===void 0&&(e=n.array.constructor),e!==n.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=n.itemSize),t!==n.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=n.normalized),s!==n.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=n.gpuType),i!==n.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=n.count*t}const o=new e(a),r=new Yt(o,t,s);let l=0;for(let c=0;c<h.length;++c){const n=h[c];if(n.isInterleavedBufferAttribute){const d=l/t;for(let p=0,u=n.count;p<u;p++)for(let g=0;g<t;g++){const E=n.getComponent(p,g);r.setComponent(p+d,g,E)}}else o.set(n.array,l);l+=n.count*t}return i!==void 0&&(r.gpuType=i),r}const{cos:Dt,sin:Ye,PI:Hi}=Math,ut=Hi*2;function Zt(h){return new Qe().setAttribute("position",new St(h,3))}function $i(h,e,t,s){const i=[];for(let a=0;a<e;a++){const o=a*ut/e,r=t*(a%10===0?1:a%5===0?.62:.28);for(const l of[h,h-r])i.push(l*Dt(o),l*Ye(o),s)}return Zt(i)}function _e(h,e){const t=h.clone();return s=>h.lerpColors(t,e,s)}function Hs(h){return new ve({uniforms:{tint:h},vertexShader:`varying vec3 n; varying vec2 p;
      void main(){
        n=normalMatrix*normal; p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec3 n; varying vec2 p; uniform float tint;
      void main(){
        vec3 N=normalize(n);
        float r=length(p), a=dot(p/r,vec2(.8,.6));
        float grain=fract(sin(floor(r*266.)*73.37)*503.4);
        float light=.48+.31*dot(N,vec3(.39,.8,.45))+.17*grain;
        float gloss=pow(max(0.,1.-abs(a)),5.)+.63*pow(abs(a),13.);
        float shine=pow(max(0.,dot(N,vec3(-.72,.24,.65))),12.);
        vec3 metal=mix(vec3(.94,.59,.26),vec3(.82,.85,.89),tint);
        vec3 c=metal*light*(.43+.94*gloss)+vec3(.69*shine+.22*gloss*gloss);
        gl_FragColor=vec4(c,1.);
      }`})}function $s(h,{attach:e,additive:t}){const s={power:{value:0},tint:{value:0}};return{beam:e(h,new J(new oe(8,8),new ve({...t,uniforms:s,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p; uniform float power,tint;
      void main(){
        float r=length(p);
        vec3 rays=abs(vec3(p.y,dot(p,vec2(.866,.5)),dot(p,vec2(.866,-.5))));
        float spike=dot(exp(-rays*62.),vec3(1.,.51,.51))*exp(-r*1.6);
        float light=exp(-r*3.3)+spike+.27*exp(-abs(p.y)*158.-r*.89);
        vec3 hue=mix(vec3(1.,.48,.13),vec3(.31,.77,1.),tint);
        gl_FragColor=vec4((light*hue+vec3(1.7*exp(-r*14.)))*power,1.-smoothstep(3.,4.,r));
      }`}))),u:s}}function Gi(h,e){const{attach:t,additive:s,casting:i,ring:a,vernier:o,cyan:r}=e,l=t(h,new K),c=t(l,new K),{beam:n,u:d}=$s(l,e),p=Hs(d.tint),u=new Ke({...s,color:16761711,opacity:.63}),g=new ui({...s,color:16760426,opacity:.42,dashSize:.071,gapSize:.067}),E=new Kt({...s,color:16757858,opacity:.34}),y=[_e(E.color,r),_e(u.color,r),_e(g.color,r)],T=[];for(let M=0;M<8;M++){const F=M*ut/8;for(const R of[-3.6,3.6])T.push(.86*Dt(F),.86*Ye(F),R)}t(c,new At(Zt(T),g)).computeLineDistances();const S=[1.18,1.77,2.4].map((M,F)=>{const R=t(c,new K),q=.39+F*.12,B=8+4*F;i(R,p,B,M-.035,M+.035,2*q,ut/B-.051,.009,0,!1);for(const P of[-1,1])i(R,p,B/2,M-.095,M+.079,.091,.065,.012,0,!1).position.z=P*q,a(R,M-.047,.012,u).position.z=P*(q+.069);const N=o(R,M+.23,B*15,.137,q);y.push(_e(N.material.color,r)),a(R,M+.27,.019,p).position.z=q;const I=[];for(let P=0;P<B*3;P++)for(const O of[-1,1])for(let V=0;V<8;V++)for(const X of[V/8,(V+1)/8]){const le=(P+X*O*2)*ut/(B*3);I.push(M*Dt(le),M*Ye(le),q*(2*X-1))}return t(R,new At(Zt(I),E)),{cage:R,speed:[.21,-.14,.09][F]}});t(l,new J(new Re(.43,64,40),new ve({uniforms:d,vertexShader:`varying vec3 n;
      void main(){n=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n; uniform float tint,power;
      void main(){
        float r=length(n.xy), rim=pow(r,12.);
        vec3 hue=mix(vec3(1.,.51,.12),vec3(.31,.82,1.),tint);
        vec3 c=hue*(.045+rim+1.6*exp(-r*4.))+vec3(1.7*exp(-r*r*27.));
        gl_FragColor=vec4(c*power,1.);
      }`})));const A=a(c,.69,.012,u.clone());return n.position.z=.44,y.push(_e(A.material.color,r)),{root:l,update({t:M,age:F,voiceLevel:R,az:q,el:B},N){y.forEach(O=>O(N)),c.rotation.set(B,q-1.05+.06*Ye(.31*M),.4,"ZXY");const I=qe.smoothstep(F,0,2.5);S.forEach(({cage:O,speed:V},X)=>{O.position.z=(1-X)*2.56*I,O.rotation.z=M*V});const P=.5+.5*Ye(2.4*M);A.scale.setScalar(1+.07*P+.16*R),A.material.opacity=.24+.18*P+.5*R,d.tint.value=N,d.power.value=.96+.16*P+.44*R}}}function qi(){const h=new Jt;return h.absarc(-4.2,0,4.2,-.21,1.18,!1),h.absarc(-4.2,0,6.5,1.18,-.21,!0),h.closePath(),new Qt(h,{depth:.018,bevelSize:.019,bevelThickness:.012,bevelSegments:3,curveSegments:32}).applyMatrix4(new et().makeShear(0,-.024,0,.026,0,0))}function Vi(h,e){const{attach:t,casting:s,ring:i,vernier:a,cyan:o}=e,r=t(h,new K),l=t(r,new K,0,0,.31);r.position.z=5.8,r.scale.setScalar(.51);const{beam:c,u:n}=$s(r,e);c.position.z=-.25;const d={tint:n.tint,flash:{value:0}},p=Hs(d.tint),u=new Je({color:3750206,metalness:.63,roughness:.42});t(l,new J(new Cs(3.21,32,192),new ve({uniforms:d,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p; uniform float tint,flash;
      void main(){
        float r=length(p), d=max(0.,r-3.98);
        float glint=pow(abs(dot(p/r,vec2(.92,.39))),6.);
        float ridges=pow(.5+.5*cos(d*58.),4.);
        vec3 hue=mix(vec3(.91,.59,.3),vec3(.47,.81,1.),tint);
        vec3 light=hue*(.04+glint*.13+flash*.05)*(.51+.49*ridges)*exp(-1.6*d);
        gl_FragColor=vec4(vec3(.014,.017,.03)+light,1.);
      }`}))),s(l,u,12,3.23,3.97,.059,.019,.011,0,!1),s(l,p,12,3.25,3.36,.083,.032,.012,0,!1),i(l,3.19,.021,p),i(l,3.83,.029,p).position.z=.055;const g=_e(a(l,3.76,480,.31,.06).material.color,o),E=qi(),y=new ve({uniforms:d,vertexShader:`varying vec2 p,q; varying float bevel;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        p=position.xy; q=v.xy; bevel=1.-normal.z;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`varying vec2 p,q; varying float bevel; uniform float tint,flash;
      void main(){
        float d=length(p+vec2(4.2,0.))-4.2;
        vec2 dir=normalize(q+vec2(.0001));
        float shine=pow(abs(dot(dir,vec2(-.8,.6))),8.);
        float brush=fract(sin(floor(d*630.)*12.713)*1254.3);
        vec3 metal=mix(vec3(.94,.58,.23),vec3(.68,.86,.98),tint);
        vec3 edge=mix(vec3(1.,.48,.08),vec3(.27,.78,1.),tint);
        vec3 c=vec3(.049,.052,.065)+metal*(.042+.03*brush+.15*shine)*exp(-d*2.7);
        c+=metal*(.3+.67*shine+.16*brush)*(1.-smoothstep(.013,.029,d));
        c+=metal*(.13+.3*shine)*exp(-abs(d-.091)*155.);
        c+=edge*(.23+flash)*exp(-abs(d)*17.)+metal*bevel*.45;
        gl_FragColor=vec4(c,1.);
      }`}),T=Array.from({length:12},()=>t(r,new J(E,y)));return{root:r,update({age:S,t:A,voiceLevel:M},F){const R=qe.smootherstep(S,0,3),q=(R-.41)/.23,B=Math.exp(-q*q);g(F),d.tint.value=F,d.flash.value=.68*B,n.power.value=(.21+2.1*B+.06*Ye(1.9*A)+.11*M)*R,l.rotation.z=-.18*R,T.forEach((N,I)=>{const P=ut*I/T.length+.69*R,O=.045+2.39*R;N.rotation.z=P,N.position.set(O*Dt(P),O*Ye(P),0)})}}}const{sin:We,cos:as,PI:Lt}=Math,mt=2*Lt,kt=qe.smoothstep,Tt=(h=0)=>qe.clamp(h,0,1),ks=new Ae(7329462),ht=new Ae(8835826),He={transparent:!0,depthWrite:!1,blending:As,toneMapped:!1};function Gs(){let h=1419;return()=>(h=1664525*h+1013904223>>>0)/4294967296}function H(h,e,t=0,s=0,i=0){return h.add(e),e.position.set(t,s,i),e}function gt(h){return()=>{const e=new Set;h.traverse(t=>{if(t instanceof J||t instanceof es||t instanceof Ze||t instanceof ts){e.add(t.geometry).add(t.material);for(const s of Object.values(t.material))s instanceof gi&&e.add(s)}}),e.forEach(t=>t.dispose()),h.removeFromParent().clear()}}const vt=`float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`,os=`varying vec3 local,N,V;
  void main(){
    local=normal; N=normalMatrix*normal;
    vec4 q=modelViewMatrix*vec4(position,1.); V=-q.xyz;
    gl_Position=projectionMatrix*q;
  }`,Nt=`varying vec2 p;
  void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function Ui(){const h={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},e=new J(new oe(2,2),new ve({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${vt} varying vec2 p; uniform float time,cold,exposure,warmth;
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
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,dispose:gt(e),update({t,cold:s,exposure:i=1,warmthBoost:a=0}){h.time.value=t,h.cold.value=s,h.exposure.value=Math.max(0,i),h.warmth.value=a}}}function Rt(){const h=document.createElement("canvas");h.width=h.height=128;const e=h.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);[1,.52,.23,.115,.055,.025,.009,0].forEach((a,o)=>t.addColorStop(o/7,`rgba(255,255,255,${a})`)),e.fillStyle=t,e.fillRect(0,0,128,128);const s=new _t(h),i=new oe(1,1);return(a,o,r=16756306,l=1)=>{const c=H(a,new ts(new bi({...He,color:r,map:s,opacity:l})));return c.geometry=i,c.scale.setScalar(o),c}}function qs(h,e,t,s,i){const a=new yi(e,s,t),o=H(h,new es(new Qe().setFromPoints(a.getPoints(96)),new Kt({...He,color:16759925,opacity:.46}))),r=Rt()(h,.87,16768919),l=H(r,new J(new Re(.038,16,12),new Ke({color:16777196}))),c=_e(o.material.color,i),n=_e(r.material.color,i),d=_e(l.material.color,i);return(p,u,g)=>{c(g),n(g),d(.72*g),a.getPoint(.5-.5*as(p),r.position),o.material.opacity=.33+.28*u,r.scale.setScalar(.78+.45*u)}}function rs(){return{time:{value:0},power:{value:1},zeiss:{value:0},composite:{value:!1}}}const Et={...He,premultipliedAlpha:!0},Ct=`uniform bool composite;
  vec4 lightLayer(vec3 rgb,float opacity){
    if(!composite) return vec4(min(rgb,vec3(1.))*opacity,opacity*opacity);
    vec3 c=rgb*opacity;
    return vec4(c,min(1.,max(c.r,max(c.g,c.b))));
  }`;function Vs(h,e,t,s,i){const a=Gs(),o=new Float32Array(t*3);for(let c=0;c<o.length;c+=3)o[c]=s+i*a()**1.65,o[c+1]=mt*a(),o[c+2]=(a()-.5)*(.055+.85*a()**5);const r=new Qe().setAttribute("position",new Yt(o,3)),l=H(h,new Ze(r,new ve({...Et,uniforms:e,vertexShader:`uniform float time,power,zeiss; varying vec3 heat; void main(){
        float r=position.x,a=position.y+time*1.73*pow(r,-1.5);
        float s=fract(position.y*743.71);
        vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),position.z,1.);
        vec3 ember=mix(vec3(.96,.24,.046),vec3(1.,.86,.52),s*s);
        heat=mix(ember,mix(vec3(.36,.58,.82),vec3(.87,.95,1.),s*s),zeiss)*power*(.36-.17*cos(a))*(.25+.75*s);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((1.35+2.42*s*s)*length(modelViewMatrix[0].xyz)*15./(-v.z),1.,7.);
      }`,fragmentShader:`${Ct} varying vec3 heat;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=lightLayer(heat,max(0.,exp(-5.*dot(q,q))-.007)); }`})));return l.frustumCulled=!1,l}function Ni(){const h=new K,e=H(h,new K),t=H(e,new K),s={...rs(),tilt:{value:0},relayTint:{value:0},relayColor:{value:ks.clone().convertLinearToSRGB()},flare:{value:0},flareFlash:{value:0}},i=`uniform float zeiss,relayTint; uniform vec3 relayColor;
    vec3 tone(vec3 warm,vec3 ice){return mix(mix(warm,ice,zeiss),relayColor,relayTint);}`,a=H(t,new J(new Re(1.5,160,96),new ve({uniforms:s,vertexShader:os,fragmentShader:`${i} varying vec3 N,V; uniform float power; uniform bool composite;
      void main(){
        if(composite){gl_FragColor=vec4(0.,0.,0.,1.);return;}
        vec3 n=normalize(N); float limb=1.-clamp(dot(n,normalize(V)),0.,1.);
        float arc=pow(max(0.,dot(n.xy,vec2(-.8,.6))),22.);
        gl_FragColor=vec4(power*(tone(vec3(1.,.32,.04),vec3(1.,.73,.41))*pow(limb,12.)+arc*vec3(.62,.87,1.)*pow(limb,7.)),1.);
      }`}))),o=H(t,new J(new oe(12,12),new ve({...Et,uniforms:s,vertexShader:Nt,fragmentShader:`${vt}${i}${Ct}
      varying vec2 p; uniform float time,power,tilt,flareFlash;
      void main(){
        vec2 q=p/1.5; float r=length(q),x=max(0.,r-1.005); vec2 dir=q/max(r,.001);
        float f=cloud(dir*24.+r*1.7-time*.11)*.72+.28*grain(dir*142.+r*6.-time*.23);
        float gain=.82-.45*dir.x;
        vec3 pearl=mix(vec3(.94,.71,.46),vec3(.42,.64,.86),smoothstep(.0,.48,x));
        vec3 c=tone(vec3(.94,.27,.055),pearl)*gain*(f*f*exp(-x*3.1/(.4+f))+.42*exp(-x*14.));
        c+=tone(vec3(1.,.67,.27),vec3(1.,.84,.57))*exp(-x*81.)*(.72+f+1.55*flareFlash);
        c+=vec3(.87,1.14,1.37)*pow(max(0.,dot(dir,vec2(-.8,.6))),32.)*exp(-x*35.)*(1.+1.2*flareFlash);
        float upper=smoothstep(-.2,.2,dir.y);
        float stretch=mix(1.19,1.43,upper)+tilt*dir.y*.34;
        float b=length(q/vec2(1.69,stretch))-1.;
        float streak=grain(vec2(b*116.,dir.x*3.+time*.17))+.42*grain(vec2(b*263.,dir.x*5.-time*.23));
        float arch=exp(-abs(b)*9.)*(.13+streak*streak)+.73*exp(-abs(b+.064)*140.)*(1.+1.35*flareFlash);
        c+=tone(vec3(1.,.48,.15),vec3(.60,.81,1.))*arch*gain*(.39+.61*upper)*smoothstep(.05,.46,abs(dir.y));
        gl_FragColor=lightLayer(c*power*(1.-smoothstep(2.6,3.98,r)),1.);
      }`}))),r=H(t,new K);H(r,new J(new oe(11,11),new ve({...Et,uniforms:s,side:dt,forceSinglePass:!0,vertexShader:Nt,fragmentShader:`${vt}${Ct} varying vec2 p; uniform float time,power,zeiss,flare,flareFlash;
      void main(){
        float r=length(p),a=time*1.73*pow(max(1.,r),-1.5); vec2 d=p/max(.01,r);
        vec2 flow=mat2(cos(a),-sin(a),sin(a),cos(a))*d;
        float k=r+.043*grain(flow*6.+r*2.);
        float fil=grain(vec2(k*24.,flow.y*4.))+.55*grain(vec2(k*81.,flow.x*5.));
        float band=smoothstep(1.83,2.01,r)*(1.-smoothstep(2.1,5.46,r));
        float doppler=1.-.59*d.x;
        float intensity=band*(.077+.53*fil*fil*fil)+.59*exp(-36.*abs(k-2.06))*(1.+1.25*flareFlash);
        vec3 c=mix(vec3(.68,.21,.066),vec3(1.,.68,.29),clamp(intensity*.7+.23*doppler,0.,1.));
        vec3 ice=mix(vec3(1.,.79,.52),vec3(.49,.69,.88),smoothstep(2.,4.5,r));
        vec3 col=mix(c,ice,zeiss)*intensity*doppler;
        if(flare>.001&&flare<.999){
          float rKnot=mix(4.65,1.92,pow(flare,.78));
          float angKnot=-flare*14.2;
          float angP=atan(p.y,p.x+1e-5);
          float dAng=mod(angP-angKnot+3.14159,6.28318)-3.14159;
          float dr=r-rKnot;
          float knot=exp(-dr*dr*12.-dAng*dAng*16.);
          float tail=exp(-dr*dr*9.5)*smoothstep(0.,.18,dAng)*exp(-max(0.,dAng)*2.3);
          float env=sin(min(1.,flare/.12)*1.5708)*(1.-smoothstep(.76,.98,flare));
          vec3 plasma=mix(vec3(1.4,.92,.46),vec3(.78,1.15,1.45),zeiss);
          col+=plasma*(knot*2.2+tail*.92)*env*(.85+.35*doppler);
        }
        gl_FragColor=lightLayer(col*power,1.);
      }`}))),Vs(r,s,18e3,1.86,3.53);const l=H(e,new K,2.08,1.19,.26),c={...s,relayTint:{value:0}},n=H(l,new J(a.geometry,a.material.clone())),d=H(l,new J(o.geometry,o.material.clone()));n.material.uniforms=d.material.uniforms=c,l.scale.setScalar(.32);const p=H(e,new K),u=qs(p,new ie(-.14,.72,.9),new ie(1.68,1.45,.5),new ie(.55,1.76,1),ks),g=H(h,new J(new oe(3,3),new ve({...Et,depthTest:!1,uniforms:{fade:{value:1},composite:s.composite},vertexShader:Nt,fragmentShader:`${Ct} varying vec2 p; uniform float fade; void main(){
        float r=length(p);
        float glow=2.3*exp(-1400.*r*r)+.49*exp(-7.*r)+exp(-124.*abs(p.y)-3.9*abs(p.x));
        gl_FragColor=lightLayer(vec3(1.,.81,.49)*glow,fade*(composite?1.-smoothstep(1.,1.49,r):1.));
      }`})));return{root:h,dispose:gt(h),update({t:E,mode:y,voiceLevel:T,az:S,el:A,bloomProgress:M,hiddenByMap:F,reducedMotion:R,zeissTint:q,relayMintTint:B,transparentComposite:N=!1,flareProgress:I=0}){const P=y==="hibernation",O=y==="radio",V=kt(M,.15,1),X=R?0:E*(P?.095:1),le=(O?-.21:.17)+S,te=Tt(I);return s.flare.value=te,s.flareFlash.value=te>0?Math.exp(-Math.pow((te-.78)/.14,2)):0,h.visible=!F,e.visible=V>0,e.scale.setScalar(Math.max(.001,V)*(P?.62:1)),t.scale.setScalar(O?.76:1),t.position.set(O?-.72:0,O?-.36:0,0),c.relayTint.value=O?Tt(B):0,s.zeiss.value=Tt(q)*(1-c.relayTint.value),s.composite.value=a.material.transparent=n.material.transparent=N,a.renderOrder=n.renderOrder=N?1:0,s.time.value=X,s.power.value=kt(M,.15,.41)*(P?.55:1+.43*T),s.tilt.value=.143+.034*We(X*.17)-.094*Math.tanh(A*3),r.rotation.set(Lt/2+s.tilt.value,0,le,"ZXY"),o.rotation.z=le,l.visible=p.visible=O,u(X*1.8,T,c.relayTint.value),g.visible=M<.43,g.material.uniforms.fade.value=1-kt(M,.16,.43),{skyExposure:F?1:kt(M,.15,.94)}}}}function ze(h,e,t,s){return H(h,new J(new ss(e,t,8,192),s))}function ft(h,e,t,s,i=0){const a=$i(e,t,s,i);return H(h,new At(a,new Kt({...He,color:16764295,opacity:.8})))}function Xi(){const h=document.createElement("canvas"),e=Gs();h.width=h.height=1024;const t=h.getContext("2d");t.fillStyle="#d1c9ba",t.fillRect(0,0,1024,1024);for(let i=0;i<65536;i++)t.fillStyle=e()<.48?"#32211627":"#fff8db43",t.fillRect(e()*1024,e()*1072-48,.3+e(),e()**4*120);const s=new _t(h);return s.wrapS=s.wrapT=Ds,s.anisotropy=4,(i,a,o=.68)=>new Je({color:i,roughness:a,metalness:o,map:s,roughnessMap:s,bumpMap:s,bumpScale:.024})}function Be(h,e,t,s,i,a,o,r,l=0,c=!0){const n=[];for(let u=0;u<t;u++){const g=new Jt,E=l+mt*u/t+o/2,y=mt/t-o,T=Math.min(o*.22,y*.13);g.absarc(0,0,i,E,E+y,!1),g.absarc(0,0,s,E+y-T,E+T,!0),g.closePath();const S=new Qt(g,{depth:a,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:Math.max(2,Math.ceil(y*16))}).translate(0,0,-a/2),A=S.index?S.toNonIndexed():S;A!==S&&S.dispose(),A.hasAttribute("normal")||A.computeVertexNormals();const M=A.getAttribute("position"),F=new Yt(new Float32Array(M.count*2),2);for(let R=0;R<M.count;R++){const q=M.getX(R),B=M.getY(R);F.setXY(R,Math.hypot(q,B)*.68+M.getZ(R)*.42,Math.atan2(B,q)*5/mt)}n.push(A.setAttribute("uv",F))}const d=Bs(n);if(n.forEach(u=>u.dispose()),!d)throw new Error("Incompatible probe casting geometry");const p=H(h,new J(d,e));return p.receiveShadow=p.castShadow=c,p}function ji(){const h=new K,e=H(h,new K),t=H(h,new K),s=H(h,new K),i=Xi(),a=Rt(),o=rs(),r=i(3419692,.73,.36),l=i(12088641,.47),c=i(16764041,.36),n=new Ke({color:16763504,toneMapped:!1});Be(e,r,3,2.49,3.43,.52,.13,.036),Be(e,l,3,2.56,3.34,.61,.15,.022),Be(e,c,3,3.06,3.33,.67,.16,.014),Be(e,r,3,2.73,2.99,.66,.16,.009),Be(e,l,3,2.63,3.71,.35,mt/3-.064,.012,Lt/3),ft(e,2.974,540,.223,.346),ze(e,2.435,.014,n),ze(e,3.78,.012,c);for(const[E,y,T]of[[t,1.92,6],[s,1.44,9]])Be(E,r,T,y,y+.29,.32,.06,.016),Be(E,c,T,y,y+.082,.36,.083,.009),Be(E,l,T*3,y+.12,y+.27,.347,.018,.006),ft(E,y+.26,T*40,.14,.185),ze(E,y-.044,.011,n);const d=H(h,new J(new Re(1.24,96,64),new ve({uniforms:o,vertexShader:os,fragmentShader:`${vt}
      varying vec3 N,V; uniform float time,power;
      void main(){
        vec3 n=normalize(N); vec2 p=n.xy+vec2(.09,0.);
        float r=length(p),d=abs(r-.55),f=cloud(p*12.-time*.23);
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        float fire=.014/(d+.009)+smoothstep(.54,.56,r)*exp(-d*6.)*f*f*2.;
        vec3 c=vec3(1.,.51,.13)*(fire*(.47+f)+pow(rim,3.)+.31*exp(-abs(r-.72)*180.));
        gl_FragColor=vec4(vec3(.012,.009,.017)+power*c,1.);
      }`}))),p=a(h,1,16768144),u=H(h,new _s(16753749,17,5)),g=new mi;return Vs(h,o,2800,1.32,3.08).rotation.x=.84,{root:h,dispose:gt(h),update({t:E,mode:y,voiceLevel:T,az:S,el:A,yawOffset:M,pitchOffset:F,spread:R,openAmount:q,reducedMotion:B}){const N=y==="hibernation",I=B?0:E*(N?.16:1),P=y==="radio";h.rotation.set(A+F-(P?.34:0),S+M+(P?1.3:0),P?.37:-.42,"YXZ"),h.scale.setScalar(N?.68:1),e.rotation.z=.27+I*.031,t.rotation.set(.41+.16*We(I*.21),.63,-.087*I),s.rotation.set(-.35,.28*as(I*.3),I*.16),e.position.z=-R,t.position.z=R*.61,s.position.z=R*1.58,t.scale.setScalar(1+.14*q),s.scale.setScalar(1+.21*q),d.scale.setScalar(1+.19*q),o.time.value=I,o.power.value=N?.53:1+.59*T,u.intensity=17*o.power.value,p.position.set(-.65,0,1.21).multiplyScalar(d.scale.x).applyQuaternion(g.copy(h.quaternion).invert()),p.scale.set(4.4,.073,1),p.material.opacity=.76*o.power.value}}}function Us(h,e,t){H(h,new Ze(new Qe().setFromPoints(e),new ve({...He,uniforms:{tint:{value:new Ae(t)}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=170./gl_Position.w;}",fragmentShader:`uniform vec3 tint; void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(tint,exp(-125.*r*r)+.49*exp(-19.*r*r));}`})))}const Ns=()=>new Je({color:15313500,metalness:.64,roughness:.33});function Zi(){const h=new K,e=Ns(),t=Rt(),s=rs(),i=H(h,new J(new Re(1.91,128,80),new ve({uniforms:s,vertexShader:os,fragmentShader:`${vt}
      varying vec3 local,N,V; uniform float power;
      float rule(float x){
        float w=max(.0001,fwidth(x));
        return (1.-smoothstep(.0,.91*w,abs(fract(x+.5)-.5)))*(1.-smoothstep(.19,.62,w));
      }
      void main(){
        vec3 p=normalize(local),n=normalize(N);
        float h=.61*cloud(p.xy*3.3+p.z*2.)+.39*cloud(p.zy*5.2-p.x*2.);
        float land=smoothstep(.486,.511,h);
        float grid=max(rule(atan(p.z,p.x+1e-5)*5.729578),rule(asin(clamp(p.y,-1.,1.))*5.729578));
        float sun=.42+.58*max(0.,dot(n,normalize(vec3(-.72,.6,.51))));
        vec3 c=mix(vec3(.012,.065,.123),vec3(.047,.37,.43),land)*sun;
        c+=vec3(.19,.56,.58)*(.42*grid+.72*land*rule(h*31.)+.64*exp(-175.*abs(h-.5)));
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        gl_FragColor=vec4(c+vec3(.35,.8,1.)*pow(rim,3.)*power,1.);
      }`}))),a=H(h,i.clone(),3.38,-.43,1.2);a.scale.setScalar(.41),ze(a,2.45,.046,e).rotation.x=1.09;const o=Array.from({length:47},(l,c)=>new ie().setFromSphericalCoords(1.944,Math.acos(1-(2*c+1)/47),c*2.39996));Us(i,o,11336447);const r=Array.from({length:4},(l,c)=>{const n=H(h,new K),d=2.23+c*.398;ze(n,d,c%2?.024:.05,e),ze(n,d-.09,.009,e),ft(n,d+.08,360,.205);const p=H(n,new J(new Re(.094,20,12),e),d);return t(p,1.04,c%2?16758112:8578815),n});return{root:h,dispose:gt(h),update({t:l,mode:c,voiceLevel:n,az:d,el:p,expand:u,hiddenByMap:g,reducedMotion:E}){const y=c==="radio",T=c==="hibernation",S=E?0:l*(T?.16:1);h.visible=!g,h.scale.setScalar(T?.68:y?.81:.95),h.rotation.set(p+.17,d+.19,.45,"ZXY"),s.power.value=1+.6*n,i.rotation.y=S*.082,i.scale.setScalar(1-.42*u),a.visible=y,a.rotation.y=-.14*S,r.forEach((A,M)=>{A.rotation.set(.44+1.04*M+.21*We(S*.23+M),M*.55+S*.05,S*(M%2?-.14:.09)+M*1.8,"YXZ"),A.position.z=(M-1.5)*u*.78})}}}const Ss={attach:H,additive:He,casting:Be,ring:ze,vernier:ft,cyan:ht};function Yi(){const h=new K,e=H(h,new K),t=H(h,new K),s=H(h,new K),i=H(h,new K),a=Rt(),o=Ns(),r=Gi(h,Ss),l=Vi(h,Ss),c=new Ke({...He,color:16759408,opacity:.63});function n(P,O,V,X=16773051,le=16749113){const te=H(P,new J(new Re(O,32,20),new Ke({color:X})),V);return a(te,O*18,le),te}const d=_e(ft(e,4.52,420,.427).material.color,ht),p=_e(c.color,ht);for(const P of[3.99,4.065,4.56,4.62])ze(e,P,.006,c);const u=H(e,new K);H(u,new J(new Is(1.05,.016,.023),c),4.07),n(u,.065,4.33),e.traverse(P=>{P.renderOrder=8,(P instanceof J||P instanceof es||P instanceof ts)&&(P.material.depthTest=!1)});const g=new Ke({...He,color:16761978,opacity:.53});n(t,.262,-1.17),n(t,.204,1.19,16766608);const y=[[-1.17,.58],[-1.17,.94],[-1.17,1.28],[1.19,.72],[1.19,1.15],[0,2.86],[0,3.53]].map(([P,O],V)=>{const X=ze(t,O,.007,g);return X.position.x=P,X.rotation.x=.78+.13*We(V),X.scale.y=.87,X}),T=n(y[1],.071,0,8908287,3715071),S=new vi(3.88,3),A=new Ae(1,.51,.18),M=_e(A,ht.clone().convertLinearToSRGB());H(s,new At(new fi(S),new ve({...He,uniforms:{tint:{value:A}},vertexShader:`varying float depth; void main(){
        depth=.5+.5*(normalMatrix*normalize(position)).z;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying float depth; uniform vec3 tint;
      void main(){gl_FragColor=vec4(tint,.055+.31*depth*depth);}`})));const F=new Map,R=S.getAttribute("position");for(let P=0;P<R.count;P++){const O=new ie().fromBufferAttribute(R,P);F.set(O.toArray().map(V=>Math.round(V*1e3)).join(),O)}S.dispose(),Us(s,[...F.values()],16770730);const q=new ie(-2.39,-.9,0),B=new ie(2.39,.9,0),N=qs(i,q,B,new ie,ht),I=[q,B].flatMap(P=>{const O=H(i,new K,P.x,P.y);return n(O,.128,0),[.32,.47,.55,.81].map(V=>ze(O,V,.029,o))});return{root:h,dispose:gt(h),update(P){const{shot:O,t:V,age:X,az:le,el:te,voiceLevel:Ie}=P,Se=Tt(P.zeissTint);return r.root.visible=O==="hull",l.root.visible=O==="aperture",r.root.visible&&r.update(P,Se),l.root.visible&&l.update(P,Se),d(Se),p(Se),M(Se),e.visible=O==="clock",i.visible=O==="pair",s.visible=O==="net",t.visible=s.visible||O==="home",u.rotation.z=Lt/2-X*.43,e.rotation.set(.075*We(te),.12*We(le),-.018*V),t.rotation.set(te+.12,le+.32*We(V*.21),.23),T.position.set(.94*as(V*.63),.94*We(V*.63),0),s.rotation.set(te+.28,le+V*.086,V*.041),i.rotation.set(te+.1*We(V*.42),le+.28*We(V*.27),0),I.forEach((Ve,Fe)=>Ve.rotation.set(V*(Fe%2?-.29:.34)+Fe,.3+.28*(Fe%4),V*.16)),N(X*2.42,Ie,Se),{hidesPrimarySubject:t.visible||i.visible||r.root.visible}}}}const Xt={point_bloom:{shot:"none",zoom:1.05,yaw:-.58,pitch:-.24,spread:0,open:0,bloom:.95},exploded_hull:{shot:"hull",zoom:1.24,yaw:1.08,pitch:-.14,spread:1.18,open:0,bloom:1},clock_dial:{shot:"clock",zoom:.88,yaw:.24,pitch:-.12,spread:0,open:0,bloom:1},sol_centauri:{shot:"home",zoom:1.04,yaw:0,pitch:0,spread:0,open:0,bloom:1},survey_net:{shot:"net",zoom:.98,yaw:0,pitch:0,spread:0,open:0,bloom:1},pair_link:{shot:"pair",zoom:1.14,yaw:0,pitch:0,spread:0,open:0,bloom:1},aperture_open:{shot:"aperture",zoom:1.32,yaw:0,pitch:0,spread:.28,open:.85,bloom:1}};class Ki{container;renderer;scene=new pt;camera=new is(34,16/9,.2,120);keyLight;lastW=0;lastH=0;lastDpr=0;backdrop;firstSignal;bronzeProbe;orrery;diagrams;config={subject:"first_signal",mode:"title",transparentBg:!1,phase:"point_bloom",frameAlignment:"right",zeissTint:0,relayMintTint:0};voicePulseEnabled=!0;phaseStartedAt=0;bloomFromPoint=!1;flareAge=-1;dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;curSpread=0;curOpen=0;curYaw=-.58;curPitch=-.24;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};constructor(e){this.container=e,this.renderer=new Ls({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=wi,this.renderer.toneMapping=Rs,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.add(new Fs(16772825,5659768,.92)),this.keyLight=new Pt(16772041,4.4),this.keyLight.position.set(4,6,4.5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.scene.add(this.keyLight);const t=new Pt(16760954,6.4);t.position.set(-5,1.2,-4),this.scene.add(t);const s=new Pt(16751690,2.6);s.position.set(3,-2.2,-4),this.scene.add(s),this.backdrop=Ui(),this.firstSignal=Ni(),this.bronzeProbe=ji(),this.orrery=Zi(),this.diagrams=Yi(),this.scene.add(this.backdrop.mesh,this.firstSignal.root,this.bronzeProbe.root,this.orrery.root,this.diagrams.root),this.bindEvents(),this.resize()}configure(e,t=!1){const s=e.phase!==this.config.phase||e.subject!==this.config.subject;this.config={...e},(s||t)&&(this.phaseStartedAt=this.elapsed,this.bloomFromPoint=t),this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!e.transparentBg,this.renderer.setClearColor(0,e.transparentBg?0:1)}replayColdStartBloom(){this.phaseStartedAt=this.elapsed,this.bloomFromPoint=!0}triggerRelativisticFlare(){this.flareAge=0}setOrbit(e,t){this.turn=e,this.tilt=t}setVoicePulseEnabled(e){this.voicePulseEnabled=e}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const e=this.elapsed,t=Math.max(0,Math.sin(e*1.15)*.65+.35),s=.5+.5*Math.sin(e*9.4+Math.sin(e*3.1)*1.4);return t*s*.78}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.dragging=!1))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),i=Math.min(window.devicePixelRatio||1,2);t===this.lastW&&s===this.lastH&&i===this.lastDpr||(this.lastW=t,this.lastH=s,this.lastDpr=i,this.renderer.setSize(t,s,!1),this.renderer.setPixelRatio(i),this.camera.aspect=t/s,this.camera.updateProjectionMatrix())}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active||(this.mouseX=e.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=e.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const t=e.clientX-this.dragLastX,s=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.turn+=t*.0075,this.tilt+=s*.0075}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const s=1-Math.exp(-5*t);this.az+=(this.turn+this.mouseX*.16-this.az)*s,this.el+=(this.tilt+this.mouseY*.12-this.el)*s;const{subject:i,mode:a,phase:o="point_bloom",frameAlignment:r="right",zeissTint:l=0,relayMintTint:c=0,transparentBg:n=!1}=this.config,d=a==="wake"?Xt[o]??Xt.point_bloom:Xt.point_bloom,p=Math.max(0,this.elapsed-this.phaseStartedAt),u=this.getSimulatedVoiceLevel(),g=a==="hibernation"?.72:a==="radio"?.94:a==="wake"?d.zoom:i==="first_signal"?1.04:.98;this.curZoom+=(g-this.curZoom)*s,this.curSpread+=((a==="wake"?d.spread:0)-this.curSpread)*s,this.curOpen+=((a==="wake"?d.open:0)-this.curOpen)*s,this.curYaw+=((a==="wake"?d.yaw:-.58)-this.curYaw)*s,this.curPitch+=((a==="wake"?d.pitch:-.24)-this.curPitch)*s,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const E=r==="left"?.37:r==="right"?-.4:0;this.camera.projectionMatrix.elements[8]=E;const y=a==="wake"?d.shot:"none",S=this.diagrams.update({shot:y,t:this.elapsed,age:p,az:this.az,el:this.el,voiceLevel:u,zeissTint:l}).hidesPrimarySubject;this.firstSignal.root.visible=i==="first_signal",this.bronzeProbe.root.visible=i==="bronze_probe"&&!S,this.orrery.root.visible=i==="orrery";let A=1,M=0;if(this.flareAge>=0){this.flareAge+=t;const F=4.2;this.flareAge>=F?this.flareAge=-1:M=this.flareAge/F}if(i==="first_signal"){const F=this.bloomFromPoint?Math.min(1,p<1.1?.01:(p-1.1)/4.2):1;A=this.firstSignal.update({t:this.elapsed,mode:a,bloomProgress:F,voiceLevel:u,az:this.az,el:this.el,hiddenByMap:S,reducedMotion:!1,zeissTint:l,relayMintTint:c,transparentComposite:n,flareProgress:M}).skyExposure}else i==="bronze_probe"?this.bronzeProbe.update({t:this.elapsed,mode:a,voiceLevel:u,az:this.az,el:this.el,yawOffset:this.curYaw,pitchOffset:this.curPitch,spread:this.curSpread,openAmount:this.curOpen,reducedMotion:!1}):this.orrery.update({t:this.elapsed,mode:a,voiceLevel:u,az:this.az,el:this.el,expand:this.curSpread,hiddenByMap:S,reducedMotion:!1});this.backdrop.mesh.visible&&this.backdrop.update({t:this.elapsed,cold:i==="orrery"?1:l*.72,exposure:a==="hibernation"?.42:A,warmthBoost:i==="bronze_probe"?.25:0}),this.renderer.render(this.scene,this.camera)};dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.keyLight.dispose(),this.backdrop.dispose(),this.firstSignal.dispose(),this.bronzeProbe.dispose(),this.orrery.dispose(),this.diagrams.dispose(),this.renderer.dispose(),e.remove()}}function Ps(){return`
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
  `}class Ft extends J{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new is;const s=this,i=t.color!==void 0?new Ae(t.color):new Ae(8355711),a=t.textureWidth||512,o=t.textureHeight||512,r=t.clipBias||0,l=t.shader||Ft.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,n=new xi,d=new ie,p=new ie,u=new ie,g=new et,E=new ie(0,0,-1),y=new fs,T=new ie,S=new ie,A=new fs,M=new et,F=this.camera,R=new Mt(a,o,{samples:c,type:jt}),q=new ve({name:l.name!==void 0?l.name:"unspecified",uniforms:ki.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});q.uniforms.tDiffuse.value=R.texture,q.uniforms.color.value=i,q.uniforms.textureMatrix.value=M,this.material=q,this.onBeforeRender=function(B,N,I){if(p.setFromMatrixPosition(s.matrixWorld),u.setFromMatrixPosition(I.matrixWorld),g.extractRotation(s.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),T.subVectors(p,u),T.dot(d)>0)return;T.reflect(d).negate(),T.add(p),g.extractRotation(I.matrixWorld),E.set(0,0,-1),E.applyMatrix4(g),E.add(u),S.subVectors(p,E),S.reflect(d).negate(),S.add(p),F.position.copy(T),F.up.set(0,1,0),F.up.applyMatrix4(g),F.up.reflect(d),F.lookAt(S),F.far=I.far,F.updateMatrixWorld(),F.projectionMatrix.copy(I.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(F.projectionMatrix),M.multiply(F.matrixWorldInverse),M.multiply(s.matrixWorld),n.setFromNormalAndCoplanarPoint(d,p),n.applyMatrix4(F.matrixWorldInverse),y.set(n.normal.x,n.normal.y,n.normal.z,n.constant);const P=F.projectionMatrix;A.x=(Math.sign(y.x)+P.elements[8])/P.elements[0],A.y=(Math.sign(y.y)+P.elements[9])/P.elements[5],A.z=-1,A.w=(1+P.elements[10])/P.elements[14],y.multiplyScalar(2/y.dot(A)),P.elements[2]=y.x,P.elements[6]=y.y,P.elements[10]=y.z+1-r,P.elements[14]=y.w,s.visible=!1;const O=B.getRenderTarget(),V=B.xr.enabled,X=B.shadowMap.autoUpdate;B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(R),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(N,F),B.xr.enabled=V,B.shadowMap.autoUpdate=X,B.setRenderTarget(O);const le=I.viewport;le!==void 0&&B.state.viewport(le),s.visible=!0},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),s.material.dispose()}}}Ft.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const nt=new ie;function Ce(h,e,t,s,i,a){const o=2*Math.PI*i/4,r=Math.max(a-2*i,0),l=Math.PI/4;nt.copy(e),nt[s]=0,nt.normalize();const c=.5*o/(o+r),n=1-nt.angleTo(h)/l;return Math.sign(nt[t])===1?n*c:r/(o+r)+c+c*(1-n)}class Ji extends Is{constructor(e=1,t=1,s=1,i=2,a=.1){if(i=i*2+1,a=Math.min(e/2,t/2,s/2,a),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const r=new ie,l=new ie,c=new ie(e,t,s).divideScalar(2).subScalar(a),n=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,u=n.length/6,g=new ie,E=.5/i;for(let y=0,T=0;y<n.length;y+=3,T+=2)switch(r.fromArray(n,y),l.copy(r),l.x-=Math.sign(l.x)*E,l.y-=Math.sign(l.y)*E,l.z-=Math.sign(l.z)*E,l.normalize(),n[y+0]=c.x*Math.sign(r.x)+l.x*a,n[y+1]=c.y*Math.sign(r.y)+l.y*a,n[y+2]=c.z*Math.sign(r.z)+l.z*a,d[y+0]=l.x,d[y+1]=l.y,d[y+2]=l.z,Math.floor(y/u)){case 0:g.set(1,0,0),p[T+0]=Ce(g,l,"z","y",a,s),p[T+1]=1-Ce(g,l,"y","z",a,t);break;case 1:g.set(-1,0,0),p[T+0]=1-Ce(g,l,"z","y",a,s),p[T+1]=1-Ce(g,l,"y","z",a,t);break;case 2:g.set(0,1,0),p[T+0]=1-Ce(g,l,"x","z",a,e),p[T+1]=Ce(g,l,"z","x",a,s);break;case 3:g.set(0,-1,0),p[T+0]=1-Ce(g,l,"x","z",a,e),p[T+1]=1-Ce(g,l,"z","x",a,s);break;case 4:g.set(0,0,1),p[T+0]=1-Ce(g,l,"x","y",a,e),p[T+1]=1-Ce(g,l,"y","x",a,t);break;case 5:g.set(0,0,-1),p[T+0]=Ce(g,l,"x","y",a,e),p[T+1]=1-Ce(g,l,"y","x",a,t);break}}}const{sin:G,cos:Le,PI:Y,abs:Xe,exp:Ms}=Math,je=2*Y,pe=[-1,1],me=ie,De=Ae;function ae(h,e=0,t=0,s=0,i=0){const a=new K;return h.add(a),a.position.set(e,t,s),a.rotation.y=i,a}function z(h,e,t,s=0,i=0,a=0){const o=new J(t,e);return h.add(o),o.position.set(s,i,a),o}function $e(h){const e=new Map;h.updateWorldMatrix(!0,!0);const t=h.matrixWorld.clone().invert();h.traverse(s=>{if(!(s instanceof J))return;const i=s.geometry.index?s.geometry.toNonIndexed():s.geometry;for(const a of Object.keys(i.attributes))["position","normal","uv"].includes(a)||i.deleteAttribute(a);i.applyMatrix4(new et().multiplyMatrices(t,s.matrixWorld)),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(i),i!==s.geometry&&s.geometry.dispose()}),h.clear(),e.forEach((s,i)=>{const a=Bs(s);if(s.forEach(o=>o.dispose()),!a)throw new Error("Incompatible dream geometry");z(h,i,a)})}const Q=(h,e,t,s,i,a,o,r,l=.036)=>z(h,e,new Ji(t,s,i,1,Math.min(l,t*.42,s*.42,i*.42)),a,o,r),ue=(h,e,t,s,i=0,a=0,o=0,r=je)=>z(h,e,new ss(t,s,6,t>1?72:28,r),i,a,o),ye=(h,e,t,s,i,a)=>z(h,e,new Re(t,16,10),s,i,a),Me=(h,e,t,s,i,a,o=24)=>z(h,e,new Ws(a.map(([r,l])=>new It(r,l)),o),t,s,i),Oe=(h,e,t,...s)=>z(h,e,new Ai(new _i(s.map(([i,a,o])=>new me(i,a,o))),18,t,6));function Ts(h,e,t,s,i){const a=new xe(h,e,t,s*2,1,!0),o=a.attributes.position;for(let r=1;r<o.count;r++)r%(2*s+1)%2&&o.setXYZ(r,o.getX(r)*(1-i),o.getY(r),o.getZ(r)*(1-i));return a.computeVertexNormals(),a}function lt(h,e,t){const s=()=>{const u=document.createElement("canvas");return u.width=u.height=512,u.getContext("2d")},i=s(),a=s(),o=i.createImageData(512,512),r=a.createImageData(512,512),l=h==="brass",c=h==="tile",n=h==="oak"||h==="dock";for(let u=0;u<512;u++)for(let g=0;g<512;g++){const E=4*(u*512+g),y=t(),T=u+5*G(g*.02)+2*G(g*.06+u*.07),S=G(g*.041+G(u*.043))*Le(T*.031)+.4*G(g*.1+u*.052);let A=205+S*16+y*21,M=0;if(n){const F=Math.hypot(g%256-83,.46*(u%256-108)),R=g+G(u*.024)+7*Ms(-F*.038)*G(F*.31);A+=17*G(R*.41)+12*G(R*2.7)+14*G(R*1.12)-92*Ms(-F*.09),M=g%128<2?95:0}else c?(A=235+S*6+y*6,M=g%128<3||u%128<3?74:0):l?(A+=11*G(u*13)+8*G(u*31+g*.014),M=S>1?56:0):(A+=11*G(T*.17)+6*G(T*1.6)-68*qe.smoothstep(u+15*S,398,512),M=y<.038?78:Xe(G(T*.039+S*.3))<.037?38:0);o.data.set([A-M,A-M*.86,A-M*.78,255],E),r.data.set([A*.65-M,(l?94:c?68:h==="dock"?116:188)+M+y*42-S*19,0,255],E)}i.putImageData(o,0,0),a.putImageData(r,0,0);for(let u=0;u<(c?8:430);u++){let g=t()*512,E=t()*512;for(let y=0;y<(c?19:1);y++){const T=c?t()*9-2:n?.3:t()*(l?105:8),S=c?t()*8:n?t()*61:.4;for(const A of[i,a])A.strokeStyle=A===i?"#1e120c45":"#248f0077",A.beginPath(),A.moveTo(g,E),A.lineTo(g+T,E+S),A.stroke();g+=T,E+=S}}const d=new _t(i.canvas),p=new _t(a.canvas);for(const u of[d,p])u.wrapS=u.wrapT=Ds,u.anisotropy=4;return d.colorSpace=Mi,new Je({color:e,map:d,bumpMap:p,roughnessMap:p,roughness:1,bumpScale:l?.008:c?.022:.064,metalness:l?.68:.04,emissive:l?4596996:0,side:dt})}const Qi=`
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`,Xs=`
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);`,ea=`
  ${Xs}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);`,ta=`
  ${Xs}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;function sa(h,e){let t=1419;const s=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=h==="open_hub",a=h==="pilgrimage_threshold",o=e==="drowned_cathedral",r=e==="liminal_nocturne",l=e==="last_meridian",c=e==="eclipse_ruins",n=e==="twilight_mist",d=e==="astral_glass",p=new K,u=ae(p),g=[],E=[],y={value:0},T={value:.9},S={value:0},A=[],M=[],F=r?2700618:o?2248802:l?6955553:13667160,R=n?{color:1449010,density:.032,background:856612,sunColor:13950463,sunIntensity:2.05,sunPosition:[-6,9,-10],hemiSky:10926318,hemiGround:2629946,hemiIntensity:1.04,waterTint:new De(4938882),waterGlow:new De(725284)}:d?{color:921888,density:.017,background:395282,sunColor:12311295,sunIntensity:2.16,sunPosition:[6,8,-11],hemiSky:11122926,hemiGround:4408162,hemiIntensity:1.04,waterTint:new De(6452122),waterGlow:new De(658716)}:{color:F,density:r?.052:o?.034:l?.019:.023,background:F,sunColor:r?11123695:o?12185087:l?16742481:16763015,sunIntensity:r?1.1:o?2.3:3.6,sunPosition:[-6,o?14:6,-10],hemiSky:o?10016506:r?8491454:16770758,hemiGround:r?592660:o?1123380:6766130,hemiIntensity:r?.58:1.04,waterTint:new De(r?2437191:o?6723999:l?10113365:11768699),waterGlow:new De(r?263688:o?467755:l?2624265:2430740)},{color:q,density:B}=R,N=lt("stone",c?12297354:o?5269105:n?4805742:d?3752798:4339778,s),I=lt("brass",n?14195287:16760679,s),P=lt("oak",12745280,s),O=lt("tile",13233121,s),V=lt("dock",5785673,s),X=N.clone();X.color.set(3156017),X.roughness=.52;const le=(m,f=1)=>new Ke({color:new De(m).multiplyScalar(f)}),te=le(16757598,3),Ie=le(o?7663359:l?16732440:16757319,3.8),Se=le(591113),Ve=new Si({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:dt}),Fe=new Je({color:16772044,emissive:16755526,side:dt,flatShading:!0}),yt={value:new De(q)};function ce(m,f="",v="add",x=""){return new ve({uniforms:{t:y,H:T,loss:S,haze:yt},transparent:v!=="solid",depthWrite:v==="solid",side:dt,blending:v==="add"?As:Ti,vertexShader:`uniform float t,loss; varying vec2 v; varying vec3 p; varying float dist; ${x}
        void main(){v=uv;p=position; ${f}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${x}
        ${Qi}
        void main(){${m}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const bt=n||d?ce(n?ea:ta,"ray=p+modelMatrix[3].xyz-cameraPosition;","solid","varying vec3 ray;"):ce(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${o?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":r?`
    c+=vec3(.2,.3,.49)*(smoothstep(.53,.85,f)*.36+.07*f)*(.25+.75*max(0.,-d.z));`:`
    vec3 fire=${l?"vec3(1.,.092,.032)":"vec3(1.,.43,.14)"};
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));
    ${c?`vec3 offset=d-normalize(vec3(.18,.345,-1.));float r=length(offset),rim=max(0.,r-.104);
    float corona=exp(-rim*24.)*(.72+.35*n(offset.xy*26.+t*.04))+exp(-rim*130.)*1.25;
    c+=fire*corona*.92+vec3(1.,.9,.72)*exp(-abs(r-.105)*190.)*.85;
    c=mix(vec3(.008,.004,.009),c,smoothstep(.100,.106,r));`:""}`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");bt.side=Pi,bt.fog=!1,bt.depthWrite=!1;const ns=z(p,bt,new Re(88,48,24));ns.renderOrder=-10;const Wt=ce(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),it=ce("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);"),tt=[];function ls(m,f,v,x){const b=new _s(16759912,13,9);E.push(b),b.position.set(f,v,x),m.add(b),tt.push(m.localToWorld(b.position.clone())),z(m,it,new oe(6,6),f,v,x+.25)}function zt(m){const f=m==="dust",v=m==="stars",x=[],b=[],k=f?tt.length*215:v?410:4400;for(let j=0;j<k;j++){const se=s(),Z=s(),_=s();if(f){const C=tt[j%tt.length],D=je*Z,W=.25+1.52*_*_;x.push(C.x+W*Le(D),C.y-1.11,C.z+W*G(D)),b.push(se,Z*31.7%1)}else{const C=i?(_-.5)*63:_*65-9,D=(Z-.5)*(i?63:36);if(v&&(i&&(Xe(C)<2.6||Xe(D)<2.6||Math.hypot(D,C)<9)||!i&&Xe(D-be(C))<2.8))continue;for(let W=0;W<(v?9:1);W++)x.push(D,0,C),b.push(se-W*.006,Z*31.7%1)}}const w=new Qe;w.setAttribute("position",new St(x,3)),w.setAttribute("uv",new St(b,2));const L=ce(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${v?"7.":"16."})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${f?"warm":v?"mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))":"mix(vec3(.52,.67,1.5),warm,step(.76,v.y))"};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${f?".11":".034"})*smoothstep(.14,.68,dist));`,`v.x=fract(v.x+t*(.68+.54*v.y)*${f?".034":v?".017":".008"});
       p.y+=v.x*${f?"2.1":v?"19.":"11."};
       float angle=v.y*83.+v.x*${v?"13.":"4."}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${f?".19":v?".44":"1.23"};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${v?"1.-float(gl_VertexID%9)*.103":"1."};
       gl_PointSize=clamp(${f?"18.":v?"66.":"74."}*(.58+v.y)/max(.1,distanceToEye),${v?"2.8":"2."},${f?"9.":"7."});`,"add","varying float tail;"),U=new Ze(w,L);U.frustumCulled=!1,p.add(U)}function Ot(m,f,v,x,b,k,w=!1){const L=Array.from({length:f},()=>[(s()-.5)*v,s()*x,(s()-.5)*v]).flat(),U=new Qe().setAttribute("position",new St(L,3)),j=ce(`vec2 a=gl_PointCoord-.5;${w?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${k},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${b.toFixed(3)}*(1.+.18*sin(p.z*18.)),${x.toFixed(2)});
      p.x+=${w?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${w?"96.":"19."}/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.5,${w?"18.":"4."});`),se=new Ze(U,j);return se.frustumCulled=!1,m.add(se),se}function Ue(m,f,v,x,b){z(m,N,Ts(b*.87,b,x,b<.4?10:16,.094),f,x/2,v);for(const k of pe){const w=Me(m,N,f,k<0?x:0,v,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],b<.4?12:18);w.scale.setScalar(b),k<0&&(w.rotation.x=Y),z(m,I,new ss(b*1.14,b*.07,5,24),f,k<0?x-.57*b:.57*b,v).rotation.x=Y/2}}function Ks(m){const f=ce(`float a=sin(v.x*3.14159)*sin(v.y*3.14159);
      gl_FragColor=vec4(1.,.88,.75,a*a*(.12+.46*n(vec2(v.x*3.,v.y*5.-t*1.1))));`,"p.x+=v.y*.116*sin(p.x*3.+v.y*8.-t*1.6);p.z+=v.y*.08*cos(t+v.y*7.);"),v=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];Q(m,P,2.52,.105,1.24,0,.922,0),Q(m,P,2.28,.15,1,0,.806,0),ue(m,N,3.35,.24,0,2.5,-1.7,Y),ue(m,I,3.05,.07,0,2.5,-1.7,Y),ue(m,te,2.97,.016,0,2.5,-1.7,Y);for(let b=0;b<=90;b++){const k=b*Y/90;z(m,b%10?I:te,new xe(.013,.018,b%5?.15:.37,5),3.29*Le(k),2.5+3.29*G(k),-1.45).rotation.z=k-Y/2}for(const b of pe){Ue(m,b*3.35,-1.7,2.53,.28),z(m,Wt,new oe(1.46,4.2,44,22),b*2.15,2.22,-1.36);for(const L of pe)Me(m,P,b*1.02,0,L*.425,v,14);const k=b*.65;Me(m,O,k,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),z(m,Se,new qt(.108,32),k,1.17,0).rotation.x=-Y/2,ue(m,Se,.115,.008,k,1.205,0,je-.23).rotation.x=Y/2,ue(m,O,.064,.016,k+b*.118,1.086,0).scale.y=1.2,ye(m,Se,.013,k+.034,1.201,.11),z(m,f,new oe(.24,.81,8,26),k,1.593,0);const w=ae(m,b*1.54,0,-.22+b*.18,-b*1.12+.16);Q(w,P,.66,.095,.62,0,.51,0),Q(w,P,.69,.14,.08,0,1.38,-.3);for(const L of pe)for(const U of pe)Me(w,P,.254*L,0,.245*U,v,12).scale.set(.64,.56,.64);for(let L=-3;L<=3;L++)Me(w,P,L*.094,.54,-.26,v,10).scale.set(.39,.92,.39)}Me(m,O,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const x=new Jt;x.moveTo(-.1,-.12),x.lineTo(-.1,.04),x.bezierCurveTo(-.18,.16,.18,.16,.1,.04),x.lineTo(.1,-.12),z(m,P,new Qt(x,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-Y/2,Oe(m,I,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),ye(m,I,.042,.4,1,.04).scale.set(1,.27,1.65),Me(m,I,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),ye(m,Fe,.14,0,2.57,0),ls(m,0,2.41,0)}const Ne=ae(p);function Js(){const m=ae(Ne),f=I.clone(),v=O.clone(),x=new De(4547714),b=ce(`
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
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");z(m,b,new qt(1.82,80),0,2.08,0).scale.x=.63;for(const _ of[1.82,1.91,2.02])ue(m,f,_,_===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let _=0;_<48;_++)ye(m,f,.039,1.204*Le(_*je/48),2.08+1.91*G(_*je/48),.091);for(const _ of pe)Oe(m,f,.078,[_*.98,1,0],[_*.88,.51,0],[_*1.15,.095,.23],[_*1.25,.182,.34],[_*1.16,.22,.33]),ye(m,f,.117,_*1.13,.088,.24).scale.z=1.45;Me(m,v,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]),Oe(m,f,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),$e(m);const k=ce(`float fin=step(1.5,v.x); float mottling=n(v*vec2(9.,6.));
      vec3 c=mix(vec3(1.,.25,.055),vec3(1.,.87,.57),smoothstep(.56,.62,mottling));
      float rim=pow(1.-min(1.,abs(facing)),2.4);
      float nacre=.5+.5*sin(v.x*12.+facing*6.+t*.42);
      vec3 pearl=mix(vec3(1.,.87,.69),vec3(.68,.87,1.),nacre);
      c+=mix(pearl,vec3(1.45,.75,.19),H*(.74-.46*nacre))*(rim*.84+.15*fin);
      if(v.x>3.5)c=vec3(.015);gl_FragColor=vec4(c*(1.15+.35*p.y),(.91-fin*(.42+.17*sin(v.y*49.)))*(1.-loss));`,`p.z+=.16*pow(max(0.,.42-p.x),2.)*sin(t*3.2+p.x*5.+float(gl_InstanceID));
       p=(instanceMatrix*vec4(p,1.)).xyz;
       vec3 viewNormal=normalize(normalMatrix*mat3(instanceMatrix)*normal);
       facing=dot(viewNormal,normalize(-(modelViewMatrix*vec4(p,1.)).xyz));`,"alpha","varying float facing;"),w=new K,L=new Re(1,20,12),U=L.attributes.position;for(let _=0;_<U.count;_++){const C=U.getX(_),D=.62+.38*G(2*C+.7);U.setXYZ(_,C*.46,U.getY(_)*.146*D,U.getZ(_)*.1*D)}L.computeVertexNormals(),z(w,k,L);for(const _ of[-1,0,1]){const C=new oe(1,1,10,8),D=C.attributes.position,W=C.attributes.uv;for(let he=0;he<D.count;he++){const ee=W.getX(he),ge=2*W.getY(he)-1;W.setX(he,ee+2),D.setXYZ(he,-ee*(.24+.17*ge*ge),(.03+.18*ee)*ge+.03*ee,ee*.021*G(ge*13))}const fe=z(w,k,C,_?.09:-.38,_?-.025:0,_*.074);if(fe.rotation.x=_*1.18,_){fe.scale.setScalar(.54);const he=ye(w,k,.017,.32,.022,_*.064).geometry.attributes.uv;for(let ee=0;ee<he.count;ee++)he.setX(ee,4+he.getX(ee))}}$e(w);const j=new ot(w.children[0].geometry,k,28),se=new gs;Ne.add(j),j.frustumCulled=!1;const Z=Ot(p,320,4,4,.21,"vec3(.33,.56,.78)*loss");Z.position.copy(Ne.position),g.push(_=>{Ne.visible=S.value<1,Z.visible=S.value>.01;for(const C of[f,v])C.transparent=!0,C.opacity=1-S.value,C.color.copy(C===f?I.color:O.color).lerp(x,S.value);if(Ne.visible){for(let C=0;C<28;C++){const D=2.7+C%6*.66,W=C*2.4+_*.71/D;se.position.set(G(W)*D,1.24+C*7%13*.38+.28*Le(_*.63+C),Le(W)*D+1),se.rotation.set(0,W,.13*G(C+_*.63),"YXZ"),se.scale.setScalar(.48+.107*(C%6)),se.updateMatrix(),j.setMatrixAt(C,se.matrix)}j.instanceMatrix.needsUpdate=!0}})}function Qs(m){const f=new Je({color:4219751,roughness:.88}),v=ae(m,-.65,0,0,.24);Q(v,P,1.31,.32,1.16,0,.32,0,.11),Q(v,f,1.23,.26,1.13,0,.59,0,.12);const x=Q(v,f,1.35,1.6,.32,0,1.27,-.47,.15);x.rotation.x=-.14;for(let b=-1;b<=1;b++)for(let k=0;k<3;k++)ye(v,f,.255,b*.39,.86+k*.37,-.35-k*.045).scale.set(.99,1,.54),b<1&&k<2&&ye(v,I,.035,b*.39+.195,1.04+k*.37,-.266-k*.045);for(const b of pe){const k=b*.651;for(const w of pe)Me(v,P,k*.82,0,w*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);Oe(v,f,.166,[k,.63,.4],[k,.98,.46],[k,1.04,-.04],[k,1.75,-.13],[k*.87,1.94,-.48]),Oe(v,I,.019,[k,.53,.555],[k,1.07,.6],[k,1.17,.071],[k,1.82,.019],[k*.85,2.06,-.43]),ye(v,f,.145,k,1,.12).scale.z=3.1,ue(v,I,.11,.015,k,1,.54)}Q(m,P,1.1,.94,.87,.82,.52,0),Q(m,P,1.24,.091,.97,.82,1,0);for(const b of[.24,.53,.82])Q(m,I,1,.258,.04,.82,b,.445),Q(m,P,.96,.223,.045,.82,b,.46),ye(m,I,.05,.82,b,.53);Me(m,I,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]),z(m,Fe,Ts(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[b,k]of[[.527,1.835],[.31,2.505]])ue(m,I,b,.016,.9,k,-.15).rotation.x=Y/2;for(let b=0;b<19;b++)ye(m,I,.011,1.22,1.52+b*.019,0);ye(m,te,.024,1.22,1.5,0),ls(m,.9,1.8,-.15);for(const b of pe)ue(m,I,.079,.006,.67+b*.092,1.086,.329).rotation.x=-1.16,Oe(m,I,.005,[.67+b*.17,1.09,.32],[.67+b*.16,1.06,.22],[.67-b*.09,1.059,.21]);Oe(m,I,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]),Me(m,Ve,1.18,1.05,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]),z(m,Wt,new oe(4.5,4.2,68,24),0,2.17,-1)}const be=m=>G(m*.085)*3.4*qe.smoothstep(m,2,14),ei=i?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:a?0:1.45,maxZ:46,curveFn:be};function cs(m,f){return i&&Xe(m)<=2.15&&f>=13.5?Math.min(2,(f-13.5)*2/11):a&&f<=12?Math.min(2,(12-f)/6):.12}function ti(m){const f=i?11:12;for(let x=0;x<16;x++){const b=f*(x+.5)/16,k=i?0:be(b),w=2-x/8,L=4.75+x*.045;Q(m,X,L,w+.22,f/16,k,(w-.22)/2,b),Q(m,I,L-.06,.043,.075,k,w-.013,b+f/32-.036);for(const U of pe)ye(m,te,.068,k+U*(L/2-.36),w,b).scale.y=.25,x%2===0&&Ue(m,k+U*(L/2+.44),b,w*1.82+.42,.46)}Q(m,X,5,2.2,2,0,.9,-1);for(const x of pe)Q(m,N,.83,7,.96,x*1.85,5.49,0,.13),Ue(ae(m,0,2),x*1.86,.49,6.99,.23),Q(m,I,.09,6.55,.14,1.43*x,5.22,.42);Q(m,N,4.88,.75,1.18,0,8.85,0,.1),Q(m,I,4.68,.083,1.19,0,8.59,0);const v=ce(`vec2 q=v-.5;float ray=n(vec2(atan(q.y,q.x+1e-5)*18.,t*.38));
      float a=max(0.,1.-length(q)*1.62);gl_FragColor=vec4(vec3(1.,.87,.66)*(2.+ray+a*5.+sin(t*.72)*.44),1.);`,"","solid");z(m,v,new oe(2.93,6.6),0,5.28,.19),z(m,ce(`vec2 q=v-.5;float rays=n(vec2(atan(q.y,q.x+1e-5)*22.,t*.32));
      gl_FragColor=vec4(1.,.91,.73,pow(max(0.,1.-2.*length(q)),2.)*(.65+rays));`),new oe(13,15),0,5,.82)}function at(m,f,v,x,b,k,w){A.push({id:m,label:f,cue:v,position:new me(x,cs(x,b),b),lookAt:k,accentHex:w})}if(at("spawn","Arrival","Follow the inlay.",i?0:be(42),i?0:42,new me(0,a?4:2.6,i?-24:0),16764809),i||a||h==="pilgrimage_kitchen"){const m=i?24:a?-5.6:0,f=a?16:0;Ks(ae(u,m,a?0:.12,f,i?-Y/2:a?.92:0)),at("kitchen","Kitchen","Two cups.",i?21.35:a?be(16)-1.5:be(3),i?0:a?16:3,new me(m,1.22,f),16758626)}if(i||a||h==="pilgrimage_mirror"){const m=a?5.6:0,f=i?-24:a?16:0;Ne.position.set(m,a?0:.12,f),Ne.rotation.y=a?-.76:0,Js();const v=f+(a?4.2:5.1);at("mirror","Steamed Mirror","A patch of clear glass.",i?0:be(v),v,new me(m,1.85,f),9629695)}const wt=i?[0,Y/2,Y,-Y/2]:[0];if(i){Qs(ae(u,-24,.12,0,Y/2)),at("bedside","Bedside","The lamp is still on.",-20.2,0,new me(-24,1.38,0),16768407),zt("dust"),z(u,X,new xe(8.5,8.65,.42,96),0,-.09,0);for(const f of[.64,.83,3.8,4,7.88,8.33])ue(u,f===.64?te:I,f,.027,0,.12,0).rotation.x=Y/2;z(u,it,new oe(3,3),0,.141,0).rotation.x=-Y/2;const m=ce(`
      vec2 q=vec2(abs(v.x-.5)*3.6,7.8-5.2*v.y);
      float r=length(q);
      float line=abs(r-4.19);
      float arc=(exp(-line*43.)+.36*exp(-abs(r-4.31)*61.))*(1.-smoothstep(1.1,1.8,q.x));
      float etch=abs(fract(atan(q.x,q.y)*31.+.5)-.5);
      arc+=.38*exp(-etch*13.)*smoothstep(4.32,4.36,r)*(1.-smoothstep(4.4,4.51,r))*(1.-q.x*.56);
      float shaft=exp(-q.x*28.)*smoothstep(2.6,3.2,q.y)*(1.-smoothstep(5.5,6.6,q.y));
      float arrow=abs(q.y+1.76*q.x-7.18);
      float head=exp(-arrow*10.)*smoothstep(5.85,6.48,q.y);
      head+=.64*exp(-abs(q.y+1.76*q.x-6.64)*13.)*smoothstep(5.91,6.2,q.y);
      vec3 tint=abs(p.x)>abs(p.z)
        ? (p.x>0.?vec3(1.,.51,.13):vec3(1.,.76,.36))
        : (p.z>0.?vec3(1.,.93,.74):vec3(.32,.85,1.));
      float pulse=.68+.13*sin(r*2.-t*.72);
      gl_FragColor=vec4(mix(vec3(.48,.65,.88),tint,H),pulse*(arc+.58*shaft+1.4*head));`);m.side=$t;for(let f=0;f<16;f++){const v=ae(u,0,.124,0,f*Y/8),x=f%4?f%2?2.54:3.74:6.9;z(v,I,new Gt(.29,x,4),0,0,x/2+.88).scale.set(1,1,.038),v.children[0].rotation.x=Y/2,f%4===0&&(z(v,m,new oe(3.6,5.2),0,.031,5.2).rotation.x=-Y/2)}}(a||i)&&(ti(ae(u,0,0,i?24.5:0,i?Y:0)),at("threshold","Wake Threshold","The last step.",i?0:be(11.5),i?15.2:11.5,new me(0,3.85,i?24.5:0),16775390));for(const m of wt){const f=ae(u,0,0,0,m),v=i?8:a?12:-2,x=i?m===0?13.5:26:46.5,b=Math.ceil((x-v)/.94),k=(x-v)/b,w=i?4.65:3.96;for(let L=0;L<b;L++){const U=v+(L+.5)*k,j=i?0:be(U),se=ae(f,j,0,U),Z=i?0:(be(U+k/2)-be(U-k/2))/k;se.matrix.makeShear(0,0,0,0,Z,0).setPosition(j,0,U),se.matrixAutoUpdate=!1,Q(se,r?V:N,w,.38,k-.017,0,i?-.076:-.07,0);for(const _ of pe){const C=_*(w/2-.23);Q(se,I,.036,.023,k,C,.12,0),L%4===0&&(ye(se,te,.075,C,.139,0).scale.y=.29),s()<.38&&(Q(se,X,.46+s(),.43,.88,_*(w/2+.7+s()),-.24,0).rotation.z=s()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,i?4:3).forEach(([m,f,v],x)=>{const b=35-x*10,k=i?new me(4.5,1.8,-9).applyAxisAngle(new me(0,1,0),x*Y/2):new me(be(b)+(x%2?-2:2),1.64,b);M.push({id:"echo-"+x,tag:m,title:f,whisper:v,position:k,radius:i?4.85:2.55});const w=ae(p);w.position.copy(k),ye(w,Ve,.18,0,0,0),ye(w,te,.05,0,0,0);for(const L of pe)ue(w,I,.28+L*.038,.009).rotation.x=L*.69;$e(w),g.push(L=>{w.rotation.y=L*.66+x,w.position.y=k.y+.09*G(L+x)})});function si(){const m=ce(`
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
       p+=normal*span*(.16*fold+.62*sin(wind+drop*2.7)+.21*drop*sin(v.x*15.-wind));`,"alpha");m.forceSinglePass=!0;function f(Z,_,C,D){const W=new oe(1,1,48,12),{position:fe,uv:he}=W.attributes;for(let ee=0;ee<fe.count;ee++){const ge=he.getX(ee),Pe=he.getY(ee);fe.setXYZ(ee,_.x+ge*(C.x-_.x),_.y+ge*(C.y-_.y)-D*(1-Pe),_.z+ge*(C.z-_.z))}W.computeVertexNormals(),z(Z,m,W)}const v=[];function x(Z,_){v.push(new et().makeScale(_,_,_).setPosition(Z))}for(const Z of wt){const _=ae(u,0,0,0,Z),C=[];for(let D=0;D<(i?4:8);D++){const W=i?10+D*6.2:-7+D*8,fe=8.6+1.06*Le(D*1.6)+.45*G(Z+D),he=a&&Xe(W-16)<6?10.4:6.74+.44*Le(D*1.2);for(const[ee,ge]of pe.entries()){const Pe=ge*he+(i?0:be(W)),Ee=fe+ge*.31*G(D);Ue(_,Pe,W,Ee,.365),Me(_,I,Pe,Ee,W,[[.54,-.055],[.54,.079],[.37,.1],[.31,.27],[.11,.36],[.053,.88],[0,1.14]],16);for(const de of[.44,1.1,Ee-2.27,Ee-.51])z(_,I,new xe(.397,.397,.088,20),Pe,de,W);ue(_,te,.34,.012,Pe,Ee+.13,W).rotation.x=Y/2;const re=new me(Pe,Ee-.46,W);if(D&&f(_,C[ee],re,1.81),ee&&D%3===0&&f(_,C[0],re,1.08),C[ee]=re,(D+ee)%2===0){const de=new me(Pe-ge*1.32,1.62+1.85*s(),W+.38).applyAxisAngle(new me(0,1,0),Z);x(de,.79+s()*.41)}}}}let b=-1;for(const Z of A){if(Z.id==="spawn")continue;Z.id==="mirror"&&(b=v.length);const _=Z.position.clone().sub(Z.lookAt).setY(0).normalize(),C=new me(_.z,0,-_.x);for(const D of pe)for(let W=0;W<3;W++){const fe=Z.lookAt.clone().addScaledVector(C,D*(1.91+W*.49+.22*s())).addScaledVector(_,1.21-W*1.25+.41*s());fe.y=(Z.id==="threshold"?3.76:1.55)+W*1.16+.79*s()+D*.28,x(fe,.68+s()*.58)}}const k=`
      float id=float(gl_InstanceID);
      float phase=id*2.39996;
      vec3 centre=instanceMatrix[3].xyz;
      centre.y+=.16*sin(t*.47+phase);
      centre.xz+=.075*vec2(cos(t*.31+phase),sin(t*.29+phase));
      float size=instanceMatrix[0].x;
      float glimmer=.92+.08*sin(t*1.15+phase);
      glow=glimmer*exp(-.00086*dot(centre-cameraPosition,centre-cameraPosition));
      ${b<0?"":`if(gl_InstanceID>=${b} && gl_InstanceID<${b+6})glow*=1.-loss;`}`,w="varying float glow;",L=ce(`
      float rib=smoothstep(.86,.99,cos(v.x*50.2655));
      float pane=smoothstep(.246,.26,v.y)*(1.-smoothstep(.583,.598,v.y));
      float heart=exp(-abs(v.y-.417)*8.);
      vec3 c=mix(vec3(.43,.64,1.),vec3(1.,.41,.066),H);
      vec3 gilt=c*(.29+.51*abs(sin(v.x*6.283)));
      c=mix(gilt,c*(1.54+heart*3.4)+vec3(.6,.58,.32)*heart,pane*(1.-rib*.84));
      gl_FragColor=vec4(c,glow);`,k+"p=centre+position*size;","alpha",w);L.side=$t;const U=ce(`
      float d=length(v-.5)*2.;
      vec3 c=mix(vec3(.39,.59,1.),vec3(1.,.34,.067),H);
      gl_FragColor=vec4(c,glow*(exp(-d*6.)+.17*pow(max(0.,1.-d),3.)));`,k+"p=centre+transpose(mat3(viewMatrix))*position*size;","add",w);U.side=$t;const j=[[0,-.55],[.044,-.39],[.178,-.32],[.16,-.28],[.205,-.17],[.225,0],[.205,.17],[.16,.28],[.195,.31],[.091,.39],[.035,.49],[.027,.54],[0,.58]],se=new Ws(j.map(([Z,_])=>new It(Z,_)),24);for(const[Z,_]of[[se,L],[new oe(3.9,3.9),U]]){const C=new ot(Z,_,v.length);v.forEach((D,W)=>C.setMatrixAt(W,D)),C.frustumCulled=!1,p.add(C)}}function ii(){const m=ce(`
      float r=length(p.xy)-1.;
      float a=atan(p.y,p.x)/6.2831853;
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
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);m.forceSinglePass=!0;const f=ae(p,0,20,i?-12:-1);for(let v=0;v<3;v++){const x=z(f,m,new Cs(.952,1.04,256));x.scale.setScalar(14+5.25*v),g.push(b=>{const k=.12+.19*v+.05*G(.043*b+2.3*v),w=(v-1)*.52+.19*G(.037*b+v);x.rotation.set(-Y/2-k,w,(v===1?-.024:.019)*b+v,"YXZ")})}}function ai(){const m=new K,f=X.clone();f.color.setHex(5266037),f.emissive.setHex(1383212),f.flatShading=!0;function v(C,D,W,fe,he,ee,ge,Pe=0){const Ee=new xe(he,fe,W-D,6).rotateY(Y/6),re=Ee.attributes.position;for(let de=0;de<re.count;de++){const xt=re.getX(de),ri=re.getZ(de),ni=re.getY(de)>0?ge:ee;re.setY(de,re.getY(de)+ni*(xt+.31*ri))}Ee.computeVertexNormals(),z(m,C,Ee,Pe,(W+D)/2,0)}v(f,0,1.94,.39,1.02,-.84,.48),v(I,1.94,2.1,1.04,1.04,.48,.48),v(te,2.1,2.129,1.01,1.01,.48,.48),v(I,2.28,2.37,1.01,1.01,.48,.48,.054),v(f,2.37,7.85,.99,.65,.48,-1.53,.054),v(I,7.85,7.94,.67,.67,-1.53,-1.53,.054),Q(m,I,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054;const x=ue(m,te,.164,.012,.054,4.33,.779);x.rotation.x=-.054,$e(m);const b=[],k=[],w=new gs;for(const C of wt)for(const D of pe)for(let W=0;W<(i?4:9);W++){const fe=i?11.8+W*6.6:-10+W*7.75,he=a&&Xe(fe-16)<6?11.2:8.1,ee=D*(he+s()*3.8)+(i?0:be(fe)),ge=new me(ee,0,fe).applyAxisAngle(new me(0,1,0),C),Pe=.73+.67*s(),Ee=.56+s()*.81;for(let re=0;re<3;re++){const de=re===0?1:re===1?.44:.21,xt=re===0?0:1.55+re*.69;w.position.copy(ge),w.position.x+=D*Le(C)*xt,w.position.z-=D*G(C)*xt,w.position.y=1.19+s()*1.46+re*1.14,w.rotation.set((s()-.5)*.24,C+(D<0?1:-1)*(.76+s()),(s()-.5)*.34,"YXZ"),w.scale.set(Pe*de,Ee*de,Pe*de),w.updateMatrix(),b.push(w.matrix.clone())}for(let re=0;re<4;re++){const de=.082+s()*.26;w.position.copy(ge),w.position.x-=D*Le(C)*(2.1+s()*2.2),w.position.z+=D*G(C)*(2.1+s()*2.2),w.position.y=.66+s()*6.4,w.position.z+=(s()-.5)*5.5,w.rotation.set(s()-.5,s()*je,s()-.5),w.scale.set(de,de*(1.22+s()*1.68),de*.74),w.updateMatrix(),k.push(w.matrix.clone())}}const L=[];for(const C of m.children){if(!(C instanceof J))continue;const D=new ot(C.geometry,C.material,b.length);D.instanceMatrix.setUsage(Ei),D.frustumCulled=!1,L.push(D),p.add(D)}const U=b.map(C=>C.elements[13]);g.push(C=>{for(let D=0;D<b.length;D++){const W=b[D];W.elements[13]=U[D]+.23*G(.34*C+D*2.39996);for(const fe of L)fe.setMatrixAt(D,W)}for(const D of L)D.instanceMatrix.needsUpdate=!0});const j=ce(`
      vec3 fc=cross(dFdx(p),dFdy(p));
      vec3 facet=dot(fc,fc)>1e-12?normalize(fc):vec3(0.,1.,0.);
      vec3 eye=normalize(cameraPosition-p);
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
       p.y+=.26*sin(t*.4+phase);`,"alpha");j.forceSinglePass=!0;const se=new Ci(1),Z=se.attributes.uv;for(let C=0;C<Z.count;C++)Z.setXY(C,C%3===0?1:0,C%3===1?1:0);const _=new ot(se,j,k.length);k.forEach((C,D)=>_.setMatrixAt(D,C)),_.frustumCulled=!1,p.add(_),ii()}const hs=ce(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),ds=ce(`float flicker=.71+.29*n(vec2(t*6.,floor(p.z)));
    gl_FragColor=vec4(1.,.51,.13,pow(sin(v.y*1.57),2.)*flicker*.18*exp(-dist*.056));`),Bt=[];if(n)si();else if(d)ai();else for(const m of wt)for(let f=0;f<(i?3:10);f++)for(const v of pe){const x=i?11+f*7:f*6-7,b=v*(r?3.9:o?8:9.6)+(!i&&r?be(x):0),k=ae(u,0,0,0,m);if(c){const w=10+3*G(f*1.7+v);Ue(k,b,x,w,.85),Q(k,N,2.52,1,4.7,b,w,x,.16).rotation.x=.12*v,Q(k,I,2.58,.1,4.3,b,w-.51,x);const L=new me(b,0,x+2.6).applyAxisAngle(new me(0,1,0),m);Bt.push([L.x,L.z])}if(c||l){const w=ae(k,b*(l?1:1.55),0,x+1.6);w.rotation.z=v*(l?.52:.16)*G(f*7+v);const L=5+s()*12;z(w,X,new xe(.96,1.34,3,5),0,.41,0),z(w,N,new xe(.38,1,L,5),0,L/2+2.57,0),z(w,Ie,new xe(1,1,.085,5),0,2.54,0),Oe(w,Ie,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,L+2.57,.38])}else if(o){Ue(k,b,x,8,.97);for(const w of pe)Ue(k,b+.72*w,x+.58,7.7,.32);for(const[w,L,U]of[[N,.51,0],[I,.112,.44],[Ie,.043,.6]]){const j=x+U;Oe(k,w,L,[b,7.1,j],[b*.86,11.8,j],[b*.51,15.1,j],[0,17.92,j])}z(k,Ie,new xe(.044,.045,7.3,6),b-v*.98,3.8,x),z(k,hs,new oe(6,23),v*4,8,x+1).rotation.z=v*.48}else{const w=ae(k,b,0,x);if(w.rotation.z=v*(.045+s()*.125),z(w,V,new xe(.19,.28,2.35,8),0,.58,0),ue(w,I,.217,.04,0,1.45,0).rotation.x=Y/2,(f+(v>0?1:0))%2===0){Me(w,X,0,1.5,0,[[.184,0],[.1,.37],[.052,2.46],[.25,2.54],[.25,2.6]],10),z(w,Ve,new xe(.24,.17,.55,6),0,4.36,0),z(w,te,new xe(.145,.104,.52,6),0,4.36,0),z(w,X,new Gt(.38,.31,6),0,4.78,0);for(const j of pe)Q(w,X,.033,.59,.05,j*.18,4.35,.105);z(w,ds,new Gt(2.28,4.3,28,1,!0),0,2.14,0),z(w,it,new oe(5,5),0,4.35,.25),z(k,it,new oe(6,6),b,.04,x).rotation.x=-Y/2}const L=ae(p,0,0,0,m),U=ae(L,v*(9+s()*5),2+s()*5,x,s()-.5);for(const j of[-1,0,1])Q(U,V,.1,3,.14,j,0,0),Q(U,V,2.1,.1,.14,0,1.45*j,0);$e(U),g.push(j=>{U.rotation.z=.14*G(f+j*.24),U.position.y=3+2*G(j*.26+x+v)}),z(k,X,new xe(1.63,2.62,13+s()*31,6),v*(17+s()*11),6,x).rotation.z=s()*.28}}if(c){const m=Ot(p,6500,1,12,-2.61,"vec3(1.,.58,.16)"),f=m.geometry.attributes.position;for(let v=0;v<f.count;v++){const[x,b]=Bt[v%Bt.length];f.setXYZ(v,x+f.getX(v)*1.62,f.getY(v),b+f.getZ(v))}}if(o||l){const m=ae(p,0,o?5.8:10,i?-40:-18);if(o){for(let f=0;f<16;f++){const v=ae(m);v.rotation.z=f*je/16,ue(v,I,3.87,.11,0,4.49,0).scale.x=.39,ue(v,Ie,3.66,.034,0,4.49,0).scale.x=.39,z(v,Ve,new qt(3.66,32),0,4.49,0).scale.x=.39}for(const f of[1.73,7.7,8.52])ue(m,Ie,f,.061);$e(m),g.push(f=>{m.rotation.z=f*.021})}else{z(m,Se,new Re(8.74,56,36)),Se.fog=!1,ue(m,Ie,8.89,.083);for(let f=0;f<4;f++){const v=ae(m),x=11+f*2.15;for(let b=0;b<8;b++){const k=b*Y/4;for(const[w,L,U]of[[X,.38,0],[I,.103,.42],[Ie,.034,.59]])ue(v,w,x-U,L,0,0,0,.68).rotation.z=k;for(let w=0;w<8;w++){const L=k+.086*w;z(v,I,new xe(.053,.054,w?.64:1.54,5),(x+.54)*Le(L),(x+.54)*G(L),0).rotation.z=L-Y/2}}$e(v),g.push(b=>v.rotation.set(.34+f*.29,.49*G(f*2.8+b*.05),b*(f%2?.054:-.043)+f))}}}n||d?zt(n?"dew":"stars"):Ot(p,r?11500:3100,i?59:71,r?11:16,r?-8:l?.88:.14,r?"vec3(.43,.64,.89)":l?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",r).position.z=i?0:18,!i&&tt.length&&zt("dust");const ps=[];u.traverse(m=>{(m instanceof Ze||m instanceof Ii)&&ps.push(m)});for(const m of ps)p.attach(m);$e(u);let Ht=!1,us=0;function ms(m){const f=T.value=qe.clamp(m,0,1),v=n||d?Math.max(0,.9-f):1-f;yt.value.setHex(q).lerp(new De(2374489),.78*v),R.color=yt.value.getHex(),R.density=B*(1.45-.5*f),p.parent instanceof pt&&p.parent.fog instanceof zs&&(p.parent.fog.color.copy(yt.value),p.parent.fog.density=R.density),Fe.emissive.setHex(8436970).lerp(new De(16751926),f),Fe.emissiveIntensity=.33+1.5*f;for(const x of E)x.color.copy(Fe.emissive),x.intensity=4+f*13}function vs(m,f,v){const x=Math.max(0,m-us);us=m,S.value=v?Number(Ht):qe.clamp(S.value+(Ht?1:-1)*x*.76,0,1),ns.position.copy(f),v||(y.value+=x);for(const b of g)b(y.value)}function oi(){const m=new Set([N,X,I,P,V,O,Ie,te,Se,Ve,Fe,Wt,it,hs,ds]);p.traverse(v=>{(v instanceof J||v instanceof Ze)&&(v.geometry.dispose(),m.add(v.material)),v instanceof ot&&v.dispose()});const f=new Set;for(const v of m)v instanceof Je&&(v.map&&f.add(v.map),v.bumpMap&&f.add(v.bumpMap),v.roughnessMap&&f.add(v.roughnessMap)),v.dispose();f.forEach(v=>v.dispose()),E.forEach(v=>v.dispose()),p.clear(),g.length=0,E.length=0,tt.length=0}return ms(.9),vs(0,new me,!1),{root:p,landmarks:A,echoes:M,walkBounds:ei,fogConfig:R,getFloorElevation:cs,setMirrorPruned(m){Ht=m},setWarmth:ms,update:vs,dispose:oi}}const ia=`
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
  float ang = atan(centered.y, centered.x + 1e-5);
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
`,aa=`
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,js=`
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,Zs=`
${js}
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
`,oa=`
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
${Zs}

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
  if (uPulseStrength > 0.001) {
    float pd = length(vWorldPos - uPulseOrigin) - uPulseRadius;
    pulseRing = exp(-pd * pd * 0.45) * uPulseStrength;
    pulseRing += 0.42 * exp(-(pd + 1.8) * (pd + 1.8) * 0.85) * uPulseStrength;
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
  vec3 col = mix(abyss, refl * uWaterTint * (0.82 + 0.34 * nB), fresnel);
  col += gleam * refl * 0.42 + uWaterGlow * rain * 0.36;

  float crest = smoothstep(0.52, 0.94, nB * 0.72 + nC * 0.28 + rain * 0.12);
  vec3 pearl = nacre(ndotv * 1.7 + nA + 0.33 * nB + 0.06 * t);
  col += pearl * (0.055 + 0.24 * refl) * crest * fresnel * uDreamSheen * distAtten;
  if (pulseRing > 0.001) {
    vec3 waveTint = mix(mix(vec3(1.0, 0.76, 0.42), vec3(0.66, 0.42, 1.0), 0.38), vec3(0.54, 0.88, 1.0), uPulseCold);
    col += waveTint * pulseRing * (0.45 + 0.55 * fresnel) * distAtten;
  }

  // Exponential distance fog matching the 3D scene FogExp2
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
}
`,Ys=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ra=`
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

${Zs}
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
${ia}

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
    else { col = solarium(src, s, halo); hold = 0.80; }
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
`,na=Ys,la=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uFiltered;
uniform sampler2D uRawScene;
uniform float uTime;
uniform float uSplitX;
uniform float uGrainAmt;
uniform float uApproach;
uniform vec2 uResolution;
${js}

void main() {
  vec3 raw = texture2D(uRawScene, vUv).rgb * (1.0 - 0.21 * smoothstep(0.16, 0.7, length(vUv - 0.5)));
  vec3 col = mix(raw, texture2D(uFiltered, vUv).rgb, step(uSplitX, vUv.x));
  float y = dot(col, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor = vec4(col * (1.0 + 0.065 * uApproach * smoothstep(0.18, 1.1, y)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>

  vec2 p = floor(gl_FragCoord.xy) + mod(floor(uTime * 18.0), 4096.0) * vec2(3.17, 7.31);
  float grain = (hash21(p) + hash21(p + 18.37) - 1.0) * 0.7;
  gl_FragColor.rgb += grain * uGrainAmt * smoothstep(0.0, 0.09, y);
  float distancePx = abs(vUv.x - uSplitX) * uResolution.x;
  if (uSplitX > 0.005 && distancePx < 1.2) {
    float coverage = max(0.0, 1.0 - distancePx) + 0.085 * (1.0 - smoothstep(0.0, 1.2, distancePx));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, 0.896, 0.69), min(coverage, 1.0));
  }
}
`,ct={filmic_clean:0,nocturne_halation:1,oneiric_mikoshi:2,impasto_reverie:3,opaline_mirage:4,lucid_palimpsest:5,velvet_phosphene:6,shimmer_refraction:7,kintsugi_cyanotype:8,abyssal_stargate:9,melting_solarium:10},ca={eclipse_ruins:0,drowned_cathedral:1,liminal_nocturne:2,last_meridian:3,twilight_mist:4,astral_glass:5};function we(h,e,t){return Math.max(e,Math.min(t,h))}class ha{container;callbacks;renderer;scene=new pt;camera=new is(58,16/9,.08,360);sun=new Pt(16760694,3.2);hemi=new Fs(16047553,3877930,.72);fog=new zs(1774872,.022);water;waterMat;supportsHalfFloat;sceneTarget;fbTargets;leftTarget=null;leftFilterId="raw";fbReadIdx=0;feedbackPrimed=!1;lastW=0;lastH=0;lastDpr=0;glideAngle=0;postScene=new pt;postCam=new Di(-1,1,1,-1,0,1);postMat;postGeo=new oe(2,2);blitScene=new pt;blitMat;rig=null;currentLayout="open_hub";filterId="oneiric_mikoshi";intensity01=.82;splitX=0;warmth01=.9;mirrorPruned=!1;reducedMotion=!1;autoGlide=!1;touchWalkForward=!1;glideDir=-1;pulseAge=-1;pulseOrigin=new ie;pulseCold=0;dreamWarpOn=!1;dreamWarpAmt=0;posX=0;posZ=0;yaw=0;pitch=.04;prevPosX=0;prevPosZ=0;prevYaw=0;prevPitch=0;motionEnergy=0;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=e=>this.handleKeyDown(e);onKeyUpBound=e=>this.handleKeyUp(e);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1};constructor(e,t={}){this.container=e,this.callbacks=t,this.renderer=new Ls({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=Rs,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi);const s=this.renderer.getContext();this.supportsHalfFloat=!!(s.getExtension("EXT_color_buffer_half_float")||s.getExtension("EXT_color_buffer_float"));const i=this.supportsHalfFloat?jt:Vt;this.water=new Ft(new oe(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uDreamSheen:{value:.7},uWaterTint:{value:new Ae(.44,.56,.66)},uWaterGlow:{value:new Ae(.014,.024,.036)},uFogColor:{value:new Ae(1774872)},uFogDensity:{value:.022},uPulseOrigin:{value:new ie},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0}},vertexShader:aa,fragmentShader:oa}}),this.supportsHalfFloat||(this.water.getRenderTarget().texture.type=Vt),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water);const a=new Li(1280,720);a.type=Ri,a.format=Fi,a.minFilter=ys,a.magFilter=ys,this.sceneTarget=new Mt(1280,720,{type:i,samples:0,minFilter:st,magFilter:st,depthTexture:a});const o=()=>new Mt(1280,720,{type:i,samples:0,minFilter:st,magFilter:st,depthBuffer:!1,stencilBuffer:!1});this.fbTargets=[o(),o()],this.postMat=new ve({uniforms:{uFrame:{value:this.sceneTarget.texture},uDepth:{value:this.sceneTarget.depthTexture},uPrevFrame:{value:this.fbTargets[0].texture},uTime:{value:0},uFilterMode:{value:ct[this.filterId]},uIntensity:{value:this.intensity01},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uMotion:{value:0},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProjection:{value:new et},uCameraWorld:{value:new et},uCameraPos:{value:new ie},uResolution:{value:new It(1280,720)},uPulseOrigin:{value:new ie},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0},uDreamWarp:{value:0}},vertexShader:Ys,fragmentShader:ra,depthTest:!1,depthWrite:!1}),this.postScene.add(new J(this.postGeo,this.postMat)),this.blitMat=new ve({uniforms:{uFiltered:{value:this.fbTargets[1].texture},uRawScene:{value:this.sceneTarget.texture},uTime:{value:0},uSplitX:{value:this.splitX},uGrainAmt:{value:.028},uApproach:{value:0},uResolution:{value:new It(1280,720)}},vertexShader:na,fragmentShader:la,depthTest:!1,depthWrite:!1}),this.blitScene.add(new J(this.postGeo,this.blitMat)),this.bindEvents(),this.resize()}resetFeedbackBuffers(){this.feedbackPrimed=!1;const e=this.renderer.getRenderTarget(),t=new Ae;this.renderer.getClearColor(t);const s=this.renderer.getClearAlpha();this.renderer.setClearColor(0,1);for(const i of this.fbTargets)this.renderer.setRenderTarget(i),this.renderer.clear(!0,!1,!1);this.renderer.setRenderTarget(e),this.renderer.setClearColor(t,s)}loadScene(e,t,s=!1){const i=this.rig!==null&&this.currentLayout===e,a=this.posX,o=this.posZ,r=this.yaw,l=this.pitch;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=e;const c=sa(e,t);this.rig=c,this.scene.add(c.root);const n=c.fogConfig;this.fog.color.setHex(n.color),this.fog.density=n.density,this.scene.background=new Ae(n.background),this.sun.color.setHex(n.sunColor),this.sun.intensity=n.sunIntensity,this.sun.position.set(n.sunPosition[0],n.sunPosition[1],n.sunPosition[2]),this.hemi.color.setHex(n.hemiSky),this.hemi.groundColor.setHex(n.hemiGround),this.hemi.intensity=n.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(n.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(n.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(n.color),this.waterMat.uniforms.uFogDensity.value=n.density,this.waterMat.uniforms.uRain.value=t==="liminal_nocturne"?1:t==="twilight_mist"?.35:0,this.postMat.uniforms.uBiomeMood.value=ca[t],c.setWarmth(this.warmth01),this.syncWaterFogFromRig(),c.setMirrorPruned(this.mirrorPruned),this.echoCooldowns.clear(),s&&i?(this.posX=a,this.posZ=o,this.yaw=r,this.pitch=l):this.resetPosition(),this.resetFeedbackBuffers()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const e=this.rig?.landmarks.find(t=>t.id==="spawn")??this.rig?.landmarks[0];e?this.teleportToPoint(e):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.resetFeedbackBuffers()}teleportTo(e){const t=this.rig?.landmarks.find(s=>s.id===e);t&&(this.teleportToPoint(t),this.resetFeedbackBuffers())}getPose(){return{x:this.posX,z:this.posZ,yaw:this.yaw,pitch:this.pitch}}setPose(e,t,s,i,a=!1){const o=this.clampWalkPosition(e,t);this.stride+=Math.hypot(o.x-this.posX,o.z-this.posZ),this.posX=o.x,this.posZ=o.z,this.yaw=s,this.pitch=we(i,-.95,1.05),a&&(this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.resetFeedbackBuffers())}teleportToPoint(e){this.posX=e.position.x,this.posZ=e.position.z;const t=e.lookAt.x-e.position.x,s=e.lookAt.z-e.position.z;this.yaw=Math.atan2(-t,-s);const i=Math.max(.5,Math.hypot(t,s)),a=e.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=we(Math.atan2(a,i),-.45,.45)}setFilter(e){this.filterId=e;const t=ct[e];this.postMat.uniforms.uFilterMode.value=t;const s=t>=2;this.waterMat.uniforms.uDreamSheen.value=s?this.intensity01:0,this.blitMat.uniforms.uGrainAmt.value=t===3?.022:t===6?.026:.03,this.resetFeedbackBuffers()}setIntensity(e){this.intensity01=we(e,0,1),this.postMat.uniforms.uIntensity.value=this.intensity01;const t=ct[this.filterId]>=2;this.waterMat.uniforms.uDreamSheen.value=t?this.intensity01:0}setSplitCompare(e){this.splitX=we(e,0,1),this.blitMat.uniforms.uSplitX.value=this.splitX}setSplitLeftFilter(e){if(this.leftFilterId=e,e!=="raw"&&!this.leftTarget){const t=this.supportsHalfFloat?jt:Vt;this.leftTarget=new Mt(this.sceneTarget.width,this.sceneTarget.height,{type:t,samples:0,minFilter:st,magFilter:st,depthBuffer:!1,stencilBuffer:!1})}}syncWaterFogFromRig(){if(!this.rig)return;const e=this.rig.fogConfig;this.waterMat.uniforms.uFogColor.value.setHex(e.color),this.waterMat.uniforms.uFogDensity.value=e.density}setWarmth(e){this.warmth01=we(e/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.rig?.setWarmth(this.warmth01),this.syncWaterFogFromRig()}setMirrorPruned(e){this.mirrorPruned=e,this.rig?.setMirrorPruned(e)}setAutoGlide(e){this.autoGlide=e,e&&(this.glideAngle=Math.atan2(this.posX,this.posZ))}isAutoGlide(){return this.autoGlide}setTouchWalk(e){this.touchWalkForward=e}setDreamWarp(e){this.dreamWarpOn=e}isDreamWarp(){return this.dreamWarpOn}triggerMemoryPulse(e,t=!1){this.pulseAge=0,this.pulseCold=t?1:0,e?this.pulseOrigin.set(e.x,e.y,e.z):(this.pulseOrigin.copy(this.camera.position),this.pulseOrigin.y=Math.max(1.2,this.pulseOrigin.y)),this.waterMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.postMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.waterMat.uniforms.uPulseCold.value=this.pulseCold,this.postMat.uniforms.uPulseCold.value=this.pulseCold}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.resetFeedbackBuffers(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.keys.clear(),this.dragging=!1))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),i=Math.min(window.devicePixelRatio||1,1.5);if(t===this.lastW&&s===this.lastH&&i===this.lastDpr)return;this.lastW=t,this.lastH=s,this.lastDpr=i,this.renderer.setSize(t,s,!1),this.renderer.setPixelRatio(i),this.camera.aspect=t/s,this.camera.updateProjectionMatrix();const a=t*i,o=s*i,r=Math.min(1,1680/Math.max(1,a),980/Math.max(1,o)),l=Math.max(1,Math.round(a*r)),c=Math.max(1,Math.round(o*r));this.sceneTarget.setSize(l,c),this.fbTargets[0].setSize(l,c),this.fbTargets[1].setSize(l,c),this.leftTarget?.setSize(l,c),this.postMat.uniforms.uResolution.value.set(l,c),this.blitMat.uniforms.uResolution.value.set(l,c),this.resetFeedbackBuffers()}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.dragging||!this.active)return;const t=e.clientX-this.dragLastX,s=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.yaw-=t*.0042,this.pitch=we(this.pitch-s*.0032,-.95,1.05)}handleKeyDown(e){if(!this.active||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const t=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(t)&&this.keys.add(t)}handleKeyUp(e){this.keys.delete(e.key.toLowerCase())}stepWalker(e){const t=(...d)=>d.some(p=>this.keys.has(p))?1:0,s=t("arrowleft")-t("arrowright");this.yaw+=s*e*1.48;const i=t("w","arrowup")-t("s","arrowdown")+(this.touchWalkForward?1:0),a=t("d")-t("a");if(i===0&&a===0){this.autoGlide&&!this.reducedMotion&&this.stepAutoGlide(e);return}const o=Math.hypot(i,a),r=(t("shift")?7.6:4.2)*e/o,l=this.posX+(a*Math.cos(this.yaw)-i*Math.sin(this.yaw))*r,c=this.posZ+(-a*Math.sin(this.yaw)-i*Math.cos(this.yaw))*r,n=this.clampWalkPosition(l,c);this.stride+=Math.hypot(n.x-this.posX,n.z-this.posZ),this.posX=n.x,this.posZ=n.z}stepAutoGlide(e){const t=this.rig?.walkBounds;if(!t)return;if(t.kind==="corridor"){const c=Math.max(t.minZ+3.2,4.5),n=Math.min(t.maxZ-2,42);let d=this.posZ+this.glideDir*e*2.15;d<=c?(d=c,this.glideDir=1):d>=n&&(d=n,this.glideDir=-1);const p=t.curveFn(d);if(this.stride+=Math.hypot(p-this.posX,d-this.posZ),this.posX=p,this.posZ=d,!this.dragging){const u=we(d+this.glideDir*7.5,0,t.maxZ),g=t.curveFn(u),E=Math.atan2(-(g-p),-(u-d))+Math.sin(this.elapsed*.42)*.18,y=Math.atan2(Math.sin(E-this.yaw),Math.cos(E-this.yaw));this.yaw+=y*(1-Math.exp(-2.2*e))}return}this.glideAngle+=e*.14;const s=Math.sin(this.glideAngle)*5.4,i=Math.cos(this.glideAngle)*5.4,a=1-Math.exp(-.85*e),o=this.posX+(s-this.posX)*a,r=this.posZ+(i-this.posZ)*a,l=this.clampWalkPosition(o,r);this.stride+=Math.hypot(l.x-this.posX,l.z-this.posZ),this.posX=l.x,this.posZ=l.z,this.dragging||(this.yaw+=e*.22)}clampWalkPosition(e,t){const s=this.rig?.walkBounds;if(!s)return{x:e,z:t};if(s.kind==="corridor"){const T=Math.max(s.minZ,1.35),S=we(t,T,s.maxZ),A=s.curveFn(S);return{x:we(e,A-s.halfWidth,A+s.halfWidth),z:S}}const i=Math.max(8.5,s.maxRadius-1.35),a=Math.hypot(e,t);if(a<=s.plazaRadius)return{x:e,z:t};const o=Math.abs(e)<=s.armHalfWidth&&Math.abs(t)<=i,r=Math.abs(t)<=s.armHalfWidth&&Math.abs(e)<=i;if(o||r)return{x:e,z:t};const l=e/Math.max(a,.001)*s.plazaRadius,c=t/Math.max(a,.001)*s.plazaRadius,n=Math.hypot(e-l,t-c),d=we(e,-s.armHalfWidth,s.armHalfWidth),p=we(t,-i,i),u=Math.hypot(e-d,t-p),g=we(e,-i,i),E=we(t,-s.armHalfWidth,s.armHalfWidth),y=Math.hypot(e-g,t-E);return n<=u&&n<=y?{x:l,z:c}:u<=y?{x:d,z:p}:{x:g,z:E}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const e=this.camera.position;for(const a of this.rig.echoes)if(Math.hypot(e.x-a.position.x,e.z-a.position.z)<=a.radius){const r=this.echoCooldowns.get(a.id)??-99;this.elapsed-r>9&&(this.echoCooldowns.set(a.id,this.elapsed),this.callbacks.onEchoTriggered?.(a))}let t=null,s=1/0;for(const a of this.rig.landmarks){if(a.id==="spawn"||a.id==="mirror"&&this.mirrorPruned)continue;const o=Math.hypot(e.x-a.lookAt.x,e.z-a.lookAt.z);o<s&&(s=o,t=a)}const i=t&&s<6.5?t.id:null;return i!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=i,this.callbacks.onLandmarkProximity?.(i?t:null,s)),t?we((6.8-s)/4.2,0,1):0}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t,this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(t);const s=Math.hypot(this.posX-this.prevPosX,this.posZ-this.prevPosZ),i=Math.hypot(this.yaw-this.prevYaw,this.pitch-this.prevPitch),a=we((s*1.4+i*3.8)/Math.max(t,.016)*.14,0,1);this.motionEnergy+=(a-this.motionEnergy)*(1-Math.exp(-6*t)),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch;const o=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,r=this.dreamWarpOn&&!this.reducedMotion?1:0;this.dreamWarpAmt+=(r-this.dreamWarpAmt)*(1-Math.exp(-2.8*t)),this.postMat.uniforms.uDreamWarp.value=this.dreamWarpAmt;const l=58+(this.dreamWarpAmt>.002?Math.sin(this.elapsed*.44)*5.4*this.dreamWarpAmt:0);Math.abs(this.camera.fov-l)>.01&&(this.camera.fov=l,this.camera.updateProjectionMatrix());const c=this.dreamWarpAmt>.002?(Math.sin(this.elapsed*.31)*.044+Math.cos(this.elapsed*.53)*.018)*this.dreamWarpAmt:0,n=this.dreamWarpAmt*(.14+.08*Math.sin(this.elapsed*.62)),d=this.reducedMotion?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,o+1.66+d+n,this.posZ),this.camera.rotation.set(this.pitch,this.yaw,c,"YXZ"),this.camera.updateMatrixWorld(!0);const p=this.checkEchoesAndLandmarks();if(this.rig?.update(this.elapsed,this.camera.position,this.reducedMotion),this.waterMat.uniforms.uTime.value=this.elapsed,this.pulseAge>=0){this.pulseAge+=t;const y=3.2;if(this.pulseAge>=y)this.pulseAge=-1,this.waterMat.uniforms.uPulseStrength.value=0,this.postMat.uniforms.uPulseStrength.value=0;else{const T=this.pulseAge/y,S=1.2+Math.pow(T,.78)*58,A=Math.sin(Math.min(1,T/.14)*(Math.PI*.5))*Math.pow(1-T,1.35);this.waterMat.uniforms.uPulseRadius.value=S,this.waterMat.uniforms.uPulseStrength.value=A,this.postMat.uniforms.uPulseRadius.value=S,this.postMat.uniforms.uPulseStrength.value=A}}this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera);const u=this.fbTargets[this.fbReadIdx],g=this.fbTargets[1-this.fbReadIdx];this.postMat.uniforms.uPrevFrame.value=this.supportsHalfFloat&&this.feedbackPrimed?u.texture:this.sceneTarget.texture,this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uApproach.value=p,this.postMat.uniforms.uMotion.value=this.motionEnergy,this.postMat.uniforms.uInvProjection.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uCameraWorld.value.copy(this.camera.matrixWorld),this.postMat.uniforms.uCameraPos.value.copy(this.camera.position),this.renderer.setRenderTarget(g),this.renderer.render(this.postScene,this.postCam),this.feedbackPrimed=!0,this.fbReadIdx=1-this.fbReadIdx;let E=this.sceneTarget.texture;this.splitX>.005&&this.leftFilterId!=="raw"&&this.leftTarget&&(this.postMat.uniforms.uFilterMode.value=ct[this.leftFilterId],this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,this.renderer.setRenderTarget(this.leftTarget),this.renderer.render(this.postScene,this.postCam),this.postMat.uniforms.uFilterMode.value=ct[this.filterId],E=this.leftTarget.texture),this.blitMat.uniforms.uFiltered.value=g.texture,this.blitMat.uniforms.uRawScene.value=E,this.blitMat.uniforms.uTime.value=this.elapsed,this.blitMat.uniforms.uApproach.value=p,this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam)};dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.water.geometry.dispose(),this.waterMat.dispose(),this.water.dispose(),this.sceneTarget.depthTexture?.dispose(),this.sceneTarget.dispose(),this.fbTargets[0].dispose(),this.fbTargets[1].dispose(),this.leftTarget?.dispose(),this.leftTarget=null,this.postGeo.dispose(),this.postMat.dispose(),this.blitMat.dispose(),this.renderer.dispose(),e.remove()}}const $=Math.PI*2;class da{container;canvas;ctx;motes;smacsImg=new Image;kind="none";warmth01=.9;voiceLevel=0;lockProgress=.64;overseerPhaseLabel="01 · COLD START";width=1280;height=720;dpr=1;pointerX=.5;pointerY=.5;smoothPtrX=.5;smoothPtrY=.5;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerMoveBound=e=>{this.pointerX=Math.max(.08,Math.min(.92,e.clientX/Math.max(1,window.innerWidth))),this.pointerY=Math.max(.12,Math.min(.88,e.clientY/Math.max(1,window.innerHeight)))};constructor(e){this.container=e,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",this.canvas.style.pointerEvents="none",this.container.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=t,this.smacsImg.src=li;let s=14197;const i=()=>(s=1664525*s+1013904223>>>0,s/4294967296);this.motes=Array.from({length:84},()=>({x:i(),phase:i(),speed:.45+i()*.65,size:.7+Math.pow(i(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),window.addEventListener("pointermove",this.onPointerMoveBound),this.resize()}setKind(e){this.kind=e,this.canvas.style.display=e==="none"?"none":"block",this.setActive(e!=="none")}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setVoiceLevel(e){this.voiceLevel=Math.max(0,Math.min(1,e))}setLockProgress(e){this.lockProgress=Math.max(0,Math.min(1,e))}setOverseerPhaseLabel(e){this.overseerPhaseLabel=e.toUpperCase()}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),t=Math.max(1,this.container.clientHeight||window.innerHeight||720),s=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=t,this.dpr=s,this.canvas.width=Math.round(e*s),this.canvas.height=Math.round(t*s)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const s=this.ctx,i=this.width,a=this.height;switch(s.setTransform(this.dpr,0,0,this.dpr,0,0),s.clearRect(0,0,i,a),this.kind){case"dream_motes_warm":this.drawDreamMotes(s,i,a,!1,1);break;case"dream_motes_whisper":this.drawDreamMotes(s,i,a,!1,.45);break;case"dream_motes_halo":this.drawDreamMotes(s,i,a,!0,.62);break;case"overseer_zeiss_glass":this.drawOverseerZeissGlass(s,i,a);break;case"sky_zeiss":case"sky_solar_brass":case"sky_zeiss_brass_ticks":case"sky_zeiss_outer_ring":this.drawSkyReticle(s,i,a,this.kind);break;case"sky_microlens_jwst":this.drawSkyMicrolensJwst(s,i,a,t);break;case"instrument_zeiss":case"instrument_solar_brass":case"instrument_zeiss_brass_arc":case"instrument_cryo_frost":this.drawInstrumentPlate(s,i,a,this.kind);break}};drawDreamMotes(e,t,s,i,a){const o=this.elapsed,r=this.warmth01;if(i){const c=(.065+this.voiceLevel*.095)*(.7+.3*a),n=t*.34,d=s*.48,p=e.createRadialGradient(n,d,s*.08,n,d,s*.56);p.addColorStop(0,r>.45?`rgba(244, 186, 112, ${c.toFixed(3)})`:`rgba(136, 198, 232, ${c.toFixed(3)})`),p.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.globalCompositeOperation="screen",e.fillStyle=p,e.fillRect(0,0,t*.72,s),e.restore()}e.save(),e.globalCompositeOperation="lighter",e.fillStyle=r>.45?"#ffd089":"#a8d6f0";const l=Math.max(24,Math.floor(this.motes.length*(.45+.55*a)));for(let c=0;c<l;c++){const n=this.motes[c],d=(n.phase+o*n.speed*.052)%1,p=n.x*t*.64+Math.sin(d*7+n.phase*18)*14,u=(1-d)*s*.96,g=1-Math.max(0,(p/t-.5)/.16);e.globalAlpha=Math.sin(d*Math.PI)*.32*a*Math.max(0,g),e.fillRect(p,u,n.size,n.size)}e.strokeStyle=r>.45?"#ffe3b8":"#b8d8eb",e.lineWidth=5.5;for(const[c,n]of[[t*.25,s*.63],[t*.4,s*.66]])for(let d=0;d<14;d++){const p=(o*.19+d/14)%1,u=c-p*28+Math.sin(p*9+o*1.05+c)*p*18,g=n-p*115;e.globalAlpha=.03*a*Math.sin(p*Math.PI)*(.4+.6*r),e.beginPath(),e.ellipse(u,g,4+p*12,16,.35*Math.sin(o+p*8),0,$),e.stroke()}e.restore()}drawOverseerZeissGlass(e,t,s){const i=t*.315,a=s*.475,o=Math.min(t*.24,s*.335),r=this.elapsed;e.save(),e.translate(i,a),e.strokeStyle="rgba(154, 214, 242, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,o,0,$),e.stroke(),e.save(),e.rotate(r*.035),e.strokeStyle="rgba(154, 214, 242, 0.34)",e.setLineDash([4,10]),e.beginPath(),e.arc(0,0,o*.84,0,$),e.stroke(),e.setLineDash([]),e.restore();for(let c=0;c<4;c++)e.save(),e.rotate(c*$/4),e.strokeStyle="rgba(154, 214, 242, 0.44)",e.lineWidth=1,e.beginPath(),e.moveTo(0,-o*.94),e.lineTo(0,-o*1.07),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.52)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,o*1.03,-.09,.09),e.stroke(),e.restore();e.strokeStyle="rgba(168, 222, 246, 0.22)",e.lineWidth=1;for(let c=0;c<72;c++){const n=c/72*$,d=c%6===0;e.save(),e.rotate(n),e.beginPath(),e.moveTo(0,-o*.99),e.lineTo(0,-o*(d?.94:.965)),e.stroke(),e.restore()}const l=.28+this.voiceLevel*.42;e.strokeStyle="rgba(130, 214, 244, 0.62)",e.lineWidth=1.8,e.beginPath(),e.arc(0,0,o*1.06,Math.PI*.5-l,Math.PI*.5+l),e.stroke(),e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(170, 222, 244, 0.76)",e.textAlign="center",e.fillText(`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`,0,o*.76),e.fillStyle="rgba(244, 183, 112, 0.64)",e.fillText("R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419",0,o*.83),e.restore()}drawSkyReticle(e,t,s,i){const a=t*.5,o=s*.5,r=Math.min(t,s)*.38,l=e.createRadialGradient(a,o,r*.65,a,o,Math.hypot(t,s)*.56);if(l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,i==="sky_solar_brass"?"rgba(14,8,3,0.62)":"rgba(2,6,14,0.58)"),e.fillStyle=l,e.fillRect(0,0,t,s),e.save(),e.translate(a,o),i==="sky_zeiss"||i==="sky_zeiss_brass_ticks"||i==="sky_zeiss_outer_ring"){if(e.strokeStyle="rgba(186, 218, 242, 0.28)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r*.55,0,$),e.stroke(),e.setLineDash([2,8]),e.beginPath(),e.arc(0,0,r*.78,0,$),e.stroke(),e.setLineDash([]),e.fillStyle="#ebb062",e.beginPath(),e.arc(0,0,2.2,0,$),e.fill(),i==="sky_zeiss_brass_ticks"){e.strokeStyle="rgba(244, 183, 112, 0.85)",e.lineWidth=2;for(let c=0;c<4;c++)e.save(),e.rotate(c*$/4),e.beginPath(),e.moveTo(0,-r*.74),e.lineTo(0,-r*.85),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.34)",e.lineWidth=1,e.beginPath(),e.arc(0,0,10,0,$),e.stroke()}else if(i==="sky_zeiss_outer_ring"){e.strokeStyle="rgba(244, 183, 112, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r*1.02,0,$),e.stroke(),e.fillStyle="#f4c486";for(let c=0;c<180;c++){const n=c/180*$,d=c%15===0,p=c%5===0,u=d?11:p?6:3;e.globalAlpha=d?.52:p?.28:.13,e.save(),e.rotate(n),e.fillRect(-.5,-r*1.02-u,d?1.3:.8,u),e.restore()}e.globalAlpha=1}}else if(i==="sky_solar_brass"){e.strokeStyle="rgba(255, 222, 172, 0.42)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r,0,$),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.25)",e.beginPath(),e.arc(0,0,r*1.07,0,$),e.stroke(),e.fillStyle="#ffdfae";for(let c=0;c<180;c++){const n=c/180*$,d=c%15===0,p=c%5===0,u=d?15:p?9:4.5;e.globalAlpha=d?.85:p?.52:.24,e.save(),e.rotate(n),e.fillRect(-.7,-r*1.01-u,d?1.6:1,u),e.restore()}e.globalAlpha=.88,e.strokeStyle="#f4b770",e.lineWidth=2.4;for(let c=0;c<4;c++)e.save(),e.rotate(c*$/4),e.beginPath(),e.moveTo(0,-r*.94),e.lineTo(0,-r*1.12),e.stroke(),e.restore()}e.restore()}drawSkyMicrolensJwst(e,t,s,i){this.drawSkyReticle(e,t,s,"sky_zeiss_brass_ticks");const a=1-Math.exp(-5.5*i);this.smoothPtrX+=(this.pointerX-this.smoothPtrX)*a,this.smoothPtrY+=(this.pointerY-this.smoothPtrY)*a;const o=this.smoothPtrX*t,r=this.smoothPtrY*s,l=this.elapsed,c=Math.min(t,s)*.145;e.save(),e.translate(o,r),e.globalCompositeOperation="screen";const n=[[c*.96,"rgba(255, 168, 102, 0.34)",2.4],[c*1,"rgba(156, 226, 255, 0.56)",1.5],[c*1.04,"rgba(196, 134, 255, 0.32)",2.2]];for(const[u,g,E]of n)e.strokeStyle=g,e.lineWidth=E,e.beginPath(),e.arc(0,0,u+Math.sin(l*1.4+u*.04)*1.8,0,$),e.stroke();for(let u=0;u<2;u++){const g=l*.22+u*Math.PI+.5;e.strokeStyle=u===0?"rgba(255, 224, 166, 0.72)":"rgba(146, 226, 255, 0.68)",e.lineWidth=2.6,e.lineCap="round",e.beginPath(),e.arc(0,0,c*1.01,g-.36,g+.36),e.stroke()}e.lineCap="butt";const d=c*1.55;for(let u=0;u<6;u++){e.save(),e.rotate(u*Math.PI/3+l*.04);const g=e.createLinearGradient(-d,0,d,0);g.addColorStop(0,"rgba(120, 200, 255, 0)"),g.addColorStop(.32,"rgba(148, 220, 255, 0.26)"),g.addColorStop(.5,"rgba(255, 236, 198, 0.85)"),g.addColorStop(.68,"rgba(255, 178, 112, 0.26)"),g.addColorStop(1,"rgba(255, 160, 100, 0)"),e.strokeStyle=g,e.lineWidth=u%2===0?1.5:1,e.beginPath(),e.moveTo(-d,0),e.lineTo(d,0),e.stroke(),e.restore()}const p=e.createRadialGradient(0,0,0,0,0,26);p.addColorStop(0,"rgba(255, 248, 230, 0.85)"),p.addColorStop(.4,"rgba(156, 224, 255, 0.24)"),p.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=p,e.beginPath(),e.arc(0,0,26,0,$),e.fill(),e.globalCompositeOperation="source-over",e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(182, 228, 250, 0.78)",e.textAlign="center",e.fillText("θ_E = 1.42″ · LENSING FOCUS",0,c+18),e.restore()}drawInstrumentPlate(e,t,s,i){const a=t*.62,o=s*.5,r=Math.min(t*.32,s*.4),l=this.elapsed;e.fillStyle="#04070d",e.fillRect(0,0,t,s),e.save(),e.translate(a,o),e.save(),e.beginPath(),e.arc(0,0,r,0,$),e.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&e.drawImage(this.smacsImg,-r*1.08,-r*1.08,r*2.16,r*2.16),e.strokeStyle=i==="instrument_solar_brass"?"rgba(244, 196, 128, 0.52)":"rgba(186, 222, 246, 0.46)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r*.72,0,$),e.stroke(),e.beginPath(),e.arc(0,0,r*.42,0,$),e.stroke();const c=e.createRadialGradient(0,0,r*.62,0,0,r*1.02);if(c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(2,6,12,0.78)"),e.fillStyle=c,e.fillRect(-r,-r,r*2,r*2),e.restore(),i==="instrument_zeiss")e.strokeStyle="rgba(200, 224, 244, 0.42)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,r*1.03,0,$),e.stroke(),e.strokeStyle="rgba(235, 176, 98, 0.78)",e.lineWidth=2.2,e.setLineDash([42,16,10,18]),e.save(),e.rotate(l*.06),e.beginPath(),e.arc(0,0,r*1.08,0,$),e.stroke(),e.restore(),e.setLineDash([]);else if(i==="instrument_zeiss_brass_arc"){e.strokeStyle="rgba(196, 226, 246, 0.45)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,r*1.025,0,$),e.stroke(),e.strokeStyle="rgba(196, 226, 246, 0.24)",e.setLineDash([28,12,8,14]),e.save(),e.rotate(l*.05),e.beginPath(),e.arc(0,0,r*1.065,0,$),e.stroke(),e.restore(),e.setLineDash([]),e.strokeStyle="rgba(196, 226, 246, 0.5)",e.lineWidth=1;for(let n=0;n<4;n++)e.save(),e.rotate(n*$/4),e.beginPath(),e.moveTo(0,-r*.99),e.lineTo(0,-r*1.13),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.18)",e.lineWidth=2.6,e.beginPath(),e.arc(0,0,r*1.11,0,$),e.stroke(),e.strokeStyle="#ffbe70",e.lineWidth=3.4,e.lineCap="round",e.beginPath(),e.arc(0,0,r*1.11,-Math.PI/2,-Math.PI/2+$*this.lockProgress),e.stroke(),e.lineCap="butt"}else if(i==="instrument_cryo_frost"){const n=1-this.warmth01,d=1+.014*Math.sin(l*.85);e.save(),e.globalCompositeOperation="screen";const p=e.createRadialGradient(0,0,r*.92,0,0,r*1.24*d);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.45,n>.35?"rgba(130, 214, 255, 0.32)":"rgba(244, 186, 118, 0.24)"),p.addColorStop(.68,"rgba(196, 152, 255, 0.16)"),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.beginPath(),e.arc(0,0,r*1.24*d,0,$),e.fill();const u=e.createRadialGradient(0,0,r*(1.02-.24*n),0,0,r*1.04);u.addColorStop(0,"rgba(180, 232, 255, 0)"),u.addColorStop(.62,`rgba(148, 214, 252, ${(.04+.14*n).toFixed(3)})`),u.addColorStop(1,`rgba(214, 244, 255, ${(.14+.34*n).toFixed(3)})`),e.fillStyle=u,e.beginPath(),e.arc(0,0,r*1.03,0,$),e.fill();const g=72,E=r*(.03+.22*n);for(let y=0;y<g;y++){const T=Math.sin(y*12.9898)*43758.5453,S=T-Math.floor(T),A=y/g*$+(S-.5)*.06,M=E*(.28+.72*Math.pow(S,1.4)),F=(S-.5)*M*.38;e.save(),e.rotate(A);const R=(.14+.42*n)*(.45+.55*S);if(e.strokeStyle=n>.3?`rgba(196, 238, 255, ${R.toFixed(3)})`:`rgba(248, 212, 162, ${(R*.75).toFixed(3)})`,e.lineWidth=y%4===0?1.15:.65,e.beginPath(),e.moveTo(0,-r*1.015),e.quadraticCurveTo(F,-r*1.015+M*.52,F*.6,-r*1.015+M),e.stroke(),n>.22&&M>r*.065){e.lineWidth=.55;for(let q=1;q<=3;q++){const B=q*.24,N=-r*1.015+M*B,I=F*B,P=M*(.34-q*.075);e.beginPath(),e.moveTo(I,N),e.lineTo(I+P*.72,N+P*.68),e.moveTo(I,N),e.lineTo(I-P*.72,N+P*.68),e.stroke()}}e.restore()}for(const y of[-1,1]){const T=y*r*1.09*d,S=e.createRadialGradient(T,0,0,T,0,r*.22);S.addColorStop(0,n>.35?"rgba(196, 240, 255, 0.72)":"rgba(255, 214, 152, 0.52)"),S.addColorStop(.5,"rgba(164, 134, 255, 0.16)"),S.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=S,e.beginPath(),e.arc(T,0,r*.22,0,$),e.fill()}e.restore(),e.strokeStyle=n>.35?"rgba(162, 224, 255, 0.72)":"rgba(244, 194, 128, 0.76)",e.lineWidth=2.4,e.beginPath(),e.arc(0,0,r*1.04,0,$),e.stroke()}else{e.strokeStyle="rgba(255, 226, 184, 0.56)",e.lineWidth=1.6,e.beginPath(),e.arc(0,0,r*1.02,0,$),e.stroke(),e.strokeStyle="rgba(255, 218, 172, 0.28)",e.beginPath(),e.arc(0,0,r*1.11,0,$),e.stroke(),e.fillStyle="#ffeacb";for(let n=0;n<180;n++)e.save(),e.rotate(n/180*$),e.globalAlpha=n%15===0?.92:n%5===0?.58:.26,e.fillRect(-.8,r*1.03,n%15===0?1.8:1.1,n%15===0?18:n%5===0?10:5),e.restore();e.globalAlpha=1,e.strokeStyle="#ffbe70",e.lineWidth=4,e.beginPath(),e.arc(0,0,r*1.11,-Math.PI/2,-Math.PI/2+$*this.lockProgress),e.stroke()}e.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),window.removeEventListener("pointermove",this.onPointerMoveBound),this.canvas.remove()}}const pa={phantom_spouse:{speaker:"ACROSS THE TABLE",subtitle:"SUNDAY KITCHEN · SHIFT 1 MEMORY",lines:["You’re up early. Did they move the appointment? I thought it was Friday.","I left your shirt on the back of the chair. Still warm from the iron, if you hurry."],askChoices:["“What else is on the list for today?”","“Did it rain last night?”"],forwardChoices:["“It’s today. This morning. I didn’t want to wake you.”","“Still Friday in here, then. I’ll take it.”"],pruneChoice:"Release this room permanently · −18% Max Warmth"},phantom_upload_witness:{speaker:"INTAKE ASSISTANT",subtitle:"UPLOAD CLINIC · CALIBRATION DESK",lines:["Easy. Don’t sit up yet. Let your eyes adjust to the fluorescent strip.","We’ll run one warm-to-cold warmth check across the glass before we seal the session."],askChoices:["“How many copies are already out there?”","“Does the original remember this room?”"],forwardChoices:["“I’m steady. Start the calibration sweep.”"]},phantom_younger_self:{speaker:"IN THE GLASS",subtitle:"STEAMED BATHROOM MIRROR · AGE 22",lines:["The hot tap still knocks twice before it clears. You keep forgetting to tighten the watch strap.","Wipe the center once—not the whole mirror. Never clears the eyes anyway."],askChoices:["“Why are we keeping the old watch?”"],forwardChoices:["“Leave the steam on the glass. I remember enough.”"],pruneChoice:"Let the mirror go · −18% Max Warmth"}};function Es(h=28){return`<div class="vs-wave-bars" aria-hidden="true">${Array.from({length:h},(e,t)=>`<i style="--bar-h:${18+Math.round(Math.abs(Math.sin(t*.65))*74)}%;--bar-delay:${t*45%900}ms"></i>`).join("")}</div>`}function ua(h){const{stageId:e,variant:t,humanityPct:s,personaId:i,voicePulse:a}=h;if(e==="title")return t==="0"?`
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
          ${Ps()}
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
        ${Ps()}
        <div class="vs-al-menu">
          <div class="vs-al-item is-active">BEGIN SHIFT</div>
          <div class="vs-al-item">CHAPTERS</div>
          <div class="vs-al-item">OPTIONS</div>
        </div>
      </div>
    `;if(e==="overseer_wakeup")return`
      <aside class="vs-dialogue-ribbon ${t==="a"?"is-brass":t==="b"?"is-zeiss is-zeiss-hybrid":"is-zeiss"} ${a?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">OVERSEER · SHIP CHANNEL</span>
            <span class="vs-sub-tag">COLD START BRIEFING · ORIGINAL LAYOUT A</span>
          </div>
          ${Es(22)}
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
      <aside class="vs-dialogue-ribbon is-comms ${t==="a"?"is-brass":t==="c"?"is-orig-comms is-brass-mint":"is-orig-comms"} ${a?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">PROBE 1420 · OTHER ME</span>
            <span class="vs-sub-tag">14 LIGHT-MIN · 14m LAG</span>
          </div>
          ${Es(24)}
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
    `;if(e==="dialogue_dream"){const o=pa[i],r=t==="a"?"is-brass":t==="c"?"is-orig-dream is-brass-hairline":"is-orig-dream",l=s>=65?"WARM MEMORY":s>=45?"COOLING MEMORY":"FADING ASH";return`
      <div class="vs-dream-left-caption">${o.subtitle}</div>
      <aside class="vs-dialogue-ribbon ${r} ${a?"is-pulsing":""}">
        <div class="vs-warmth-bar-row">
          <span>${l}</span>
          <span class="vs-warmth-val">${s}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${s}%"></i></div>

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
          ${o.forwardChoices.map((c,n)=>`<div class="vs-choice is-forward"><span class="vs-c-num">0${n+1}.</span><span>${c}</span></div>`).join("")}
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
    `:""}const ma={phantom_spouse:["base","lean","mug","window"],phantom_upload_witness:["base","lean","cup","listen"],phantom_younger_self:["base","wipe","sink","watch"]};class va{host;root;mountOptics;mountDreamCanvas;mountDreamCloud;mountWakeup2D;mountCosmic;mountWalk;mountOverlayFx;stageOverlay;dockEl;restoreHudBtn;infoCardEl;controlsRailEl;walkHintEl;touchWalkBtn;splitHandleEl;echoToastEl;landmarkBadgeEl;modalBackdropEl;optics=null;dreamCanvas=null;dreamCloud=null;wakeup2D=null;cosmic=null;walkEngine=null;overlayFx;ambience=new zi;storeData;stageId="title";variant="b";filterId="oneiric_mikoshi";splitLeftFilter="raw";filterIntensity=.82;splitCompareOn=!1;splitX=.5;draggingSplit=!1;autoGlideOn=!1;dreamWarpOn=!1;filterTourOn=!1;filterTourTimer=null;autoTourPhases=!1;phaseTourTimer=null;overseerPhase="point_bloom";humanityPct=90;voicePulse=!0;mirrorPruned=!1;personaId="phantom_spouse";postureKey="base";hudHidden=!1;modalKind="";echoTimer=null;warmthAnimRaf=null;copyStatusText="";linkCopiedText="";linkCopiedTimer=null;onKeyDownBound=e=>this.handleKeyDown(e);onSplitMoveBound=e=>this.handleSplitMove(e);onSplitUpBound=()=>{this.draggingSplit=!1};constructor(e){this.host=e,this.storeData=Wi();const t=Oi(window.location.search);t.stage&&(this.stageId=t.stage);const s=ne(this.stageId);t.variant?this.variant=t.variant:this.variant=Ut(s,this.storeData),t.filter?this.filterId=t.filter:this.storeData[this.stageId]?.preferredFilter?this.filterId=this.storeData[this.stageId].preferredFilter:s.defaultFilter&&(this.filterId=s.defaultFilter),typeof t.intensity=="number"?this.filterIntensity=t.intensity:typeof this.storeData[this.stageId]?.preferredIntensity=="number"&&(this.filterIntensity=this.storeData[this.stageId].preferredIntensity),typeof t.split=="number"&&(this.splitCompareOn=!0,this.splitX=t.split),t.leftFilter&&(this.splitLeftFilter=t.leftFilter),typeof t.warmth=="number"&&(this.humanityPct=t.warmth),t.phase&&(this.overseerPhase=t.phase),t.hudHidden&&(this.hudHidden=!0),this.root=document.createElement("div"),this.root.className="vs-root",this.root.innerHTML=`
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
      <div class="vs-modal-backdrop is-hidden" role="dialog" aria-modal="true"></div>
    `,this.host.innerHTML="",this.host.appendChild(this.root),this.mountOptics=this.root.querySelector(".vs-mount-optics"),this.mountDreamCanvas=this.root.querySelector(".vs-mount-dream-canvas"),this.mountDreamCloud=this.root.querySelector(".vs-mount-dream-cloud"),this.mountWakeup2D=this.root.querySelector(".vs-mount-wakeup-2d"),this.mountCosmic=this.root.querySelector(".vs-mount-cosmic"),this.mountWalk=this.root.querySelector(".vs-mount-walk"),this.mountOverlayFx=this.root.querySelector(".vs-mount-overlay-fx"),this.stageOverlay=this.root.querySelector(".vs-stage-overlay"),this.dockEl=this.root.querySelector(".vs-dock"),this.restoreHudBtn=this.root.querySelector(".vs-restore-hud"),this.infoCardEl=this.root.querySelector(".vs-info-card"),this.controlsRailEl=this.root.querySelector(".vs-controls-rail"),this.walkHintEl=this.root.querySelector(".vs-walk-hint"),this.touchWalkBtn=this.root.querySelector(".vs-touch-walk"),this.splitHandleEl=this.root.querySelector(".vs-split-handle"),this.echoToastEl=this.root.querySelector(".vs-echo-toast"),this.landmarkBadgeEl=this.root.querySelector(".vs-landmark-badge"),this.modalBackdropEl=this.root.querySelector(".vs-modal-backdrop"),this.overlayFx=new da(this.mountOverlayFx),this.restoreHudBtn.addEventListener("click",()=>this.toggleHud(!1));const i=()=>this.walkEngine?.setTouchWalk(!1);this.touchWalkBtn.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.walkEngine?.setTouchWalk(!0)}),this.touchWalkBtn.addEventListener("pointerup",i),this.touchWalkBtn.addEventListener("pointerleave",i),this.touchWalkBtn.addEventListener("pointercancel",i),this.splitHandleEl.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.draggingSplit=!0}),window.addEventListener("pointermove",this.onSplitMoveBound),window.addEventListener("pointerup",this.onSplitUpBound),window.addEventListener("pointercancel",this.onSplitUpBound),this.modalBackdropEl.addEventListener("click",a=>{a.target===this.modalBackdropEl&&this.closeModal()}),window.addEventListener("keydown",this.onKeyDownBound),this.activateCurrentStage(!1),this.exposeStudioApi()}exposeStudioApi(){const e=window;e.__i1419VisualStudio={setStage:(t,s)=>{this.stageId=t;const i=ne(t);this.variant=s&&i.variants.some(a=>a.key===s)?s:Ut(i,this.storeData),i.defaultFilter&&(this.filterId=i.defaultFilter),this.activateCurrentStage(!1)},setVariant:t=>this.setVariant(t),setFilter:t=>{Te.some(s=>s.id===t)&&(this.filterId=t,this.walkEngine?.setFilter(t),this.ambience.setFilter(t),this.renderControlsRail(),this.syncBrowserUrl())},setIntensity:t=>{this.filterIntensity=Math.max(0,Math.min(1,t)),this.walkEngine?.setIntensity(this.filterIntensity),this.renderControlsRail(),this.syncBrowserUrl()},setSplit:(t,s)=>{const i=t>.01&&t<.99;this.splitCompareOn=i,i&&(this.splitX=t),(s==="raw"||s&&Te.some(r=>r.id===s))&&(this.splitLeftFilter=s),this.walkEngine?.setSplitLeftFilter(this.splitLeftFilter),this.walkEngine?.setSplitCompare(i?this.splitX:0);const o=ne(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.updateSplitHandleUi(o),this.renderControlsRail(),this.syncBrowserUrl()},setWarmth:t=>{this.humanityPct=Math.max(18,Math.min(100,Math.round(t))),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.renderStageOverlay(),this.renderControlsRail(),this.syncBrowserUrl()},setOverseerPhase:(t,s=!1)=>{Ge.some(i=>i.id===t)&&(this.overseerPhase=t,this.activateCurrentStage(!1),s&&this.cosmic?.replayColdStartBloom())},setMirrorPruned:t=>{this.mirrorPruned=t,this.walkEngine?.setMirrorPruned(t),this.renderControlsRail()},setPersona:(t,s="base")=>{this.personaId=t,this.postureKey=s,this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderStageOverlay(),this.renderControlsRail()},setHudHidden:t=>this.toggleHud(t),teleportWalk:t=>this.walkEngine?.teleportTo(t),getWalkPose:()=>this.walkEngine?.getPose()??null,setWalkPose:(t,s,i,a,o=!1)=>this.walkEngine?.setPose(t,s,i,a,o),setCosmicOrbit:(t,s)=>this.cosmic?.setOrbit(t,s),triggerMemoryPulse:(t=!1)=>this.triggerMemoryPulse(t),runPruneRitual:()=>this.runPruneRitual(),setDreamWarp:t=>{this.dreamWarpOn=t,this.walkEngine?.setDreamWarp(t),this.renderControlsRail()},triggerRelativisticFlare:()=>this.triggerRelativisticFlare()}}ensureOptics(){return this.optics||(this.optics=new ci(this.mountOptics,()=>{},()=>{})),this.optics}ensureDreamCanvas(){return this.dreamCanvas||(this.dreamCanvas=new hi(this.mountDreamCanvas)),this.dreamCanvas}ensureDreamCloud(){return this.dreamCloud||(this.dreamCloud=new pi(this.mountDreamCloud,{onEnterPersona:e=>{this.showEchoToast({tag:"DREAM CLOUD ROOM",title:e.replace("phantom_","").replace(/_/g," "),whisper:"Original 2D Cloud entry clicked — compare against the Open 3D Hub variants!"})},onMemoryFlash:e=>{this.showEchoToast({tag:e.sensoryTag,title:e.title,whisper:e.whisper})},onAudioCue:()=>{},onWakeThreshold:()=>{this.showEchoToast({tag:"WAKE THRESHOLD",title:"Return to Sky",whisper:"Original 2D Dream Cloud wake threshold reached."})}}),this.dreamCloud.configure({shift:1,humanity:this.humanityPct,anomalyBleed:12,activePersonaId:"phantom_spouse",cachedPersonaIds:["phantom_spouse","phantom_younger_self","phantom_parent"],prunedPersonas:[],visitedRoomsThisShift:["phantom_spouse"],requiredRoomsBeforeWake:1})),this.dreamCloud}ensureWakeup2D(){return this.wakeup2D||(this.wakeup2D=new di(this.mountWakeup2D)),this.wakeup2D}ensureCosmic(){return this.cosmic||(this.cosmic=new Ki(this.mountCosmic)),this.cosmic}ensureWalkEngine(){return this.walkEngine||(this.walkEngine=new ha(this.mountWalk,{onEchoTriggered:e=>{this.showEchoToast({tag:e.tag,title:e.title,whisper:e.whisper})},onLandmarkProximity:e=>{e?(this.landmarkBadgeEl.textContent=`${e.label}  ·  ${e.cue}`,this.landmarkBadgeEl.classList.add("is-visible")):this.landmarkBadgeEl.classList.remove("is-visible")}})),this.walkEngine}deactivateAllRenderers(){this.mountOptics.classList.add("is-hidden"),this.mountDreamCanvas.classList.add("is-hidden"),this.mountDreamCloud.classList.add("is-hidden"),this.mountWakeup2D.classList.add("is-hidden"),this.mountCosmic.classList.add("is-hidden"),this.mountWalk.classList.add("is-hidden"),this.optics?.setActive(!1),this.dreamCanvas?.setActive(!1),this.dreamCloud?.setActive(!1),this.wakeup2D?.setActive(!1),this.cosmic?.setActive(!1),this.walkEngine?.setActive(!1),this.overlayFx.setKind("none"),this.landmarkBadgeEl.classList.remove("is-visible")}setStage(e){if(this.stageId===e)return;this.stageId=e;const t=ne(e);this.variant=Ut(t,this.storeData);const s=this.storeData[e]?.preferredFilter;s&&Te.some(a=>a.id===s)?this.filterId=s:t.defaultFilter&&(this.filterId=t.defaultFilter);const i=this.storeData[e]?.preferredIntensity;typeof i=="number"&&(this.filterIntensity=i),this.activateCurrentStage(!1)}setVariant(e){const t=ne(this.stageId);if(!t.variants.some(i=>i.key===e))return;const s=t.supportsWalk&&this.variant!=="0"&&e!=="0";this.variant=e,this.activateCurrentStage(s)}activateCurrentStage(e){this.deactivateAllRenderers(),this.stageId!=="overseer_wakeup"&&this.autoTourPhases&&this.setPhaseTour(!1);const t=ne(this.stageId);!t.supportsWalk&&this.filterTourOn&&this.setFilterTour(!1);const s=this.variant;let i=!1;if(this.stageId==="title"){if(s==="0"||s==="b"||s==="c"||s==="d"){const o=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),o.setAmbientDrift(!0),o.setActive(!0)}if(s!=="0"){const o=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),o.configure({subject:s==="d"?"bronze_probe":"first_signal",mode:"title",transparentBg:s!=="a",frameAlignment:"right",zeissTint:s==="c"?.78:s==="b"?.12:s==="d"?.22:0}),o.setVoicePulseEnabled(this.voicePulse),o.setActive(!0)}}else if(this.stageId==="overseer_wakeup"){const o=Ge.find(r=>r.id===this.overseerPhase)??Ge[0];if(s==="0"){const r=this.ensureWakeup2D();this.mountWakeup2D.classList.remove("is-hidden"),r.setPhase(o.animCue),r.setActive(!0)}else{const r=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),r.configure({subject:"first_signal",mode:"wake",phase:this.overseerPhase,frameAlignment:"left",transparentBg:!1,zeissTint:s==="c"?.85:s==="b"?.28:0}),r.setVoicePulseEnabled(this.voicePulse),r.setActive(!0),s==="b"&&(this.overlayFx.setOverseerPhaseLabel(o.label),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind("overseer_zeiss_glass"))}}else if(this.stageId==="sibling_comms"){if(s==="0"||s==="b"||s==="c"){const o=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),o.setAmbientDrift(!0),o.setActive(!0)}if(s==="a"||s==="b"){const o=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),o.configure({subject:"first_signal",mode:"radio",frameAlignment:"left",transparentBg:s==="b",zeissTint:s==="b"?.22:0,relayMintTint:s==="b"?.88:0}),o.setVoicePulseEnabled(this.voicePulse),o.setActive(!0)}}else if(t.supportsWalk)if(this.stageId==="dream_hub"&&s==="0"){const o=this.ensureDreamCloud();this.mountDreamCloud.classList.remove("is-hidden"),o.setActive(!0)}else{i=!0;const o=this.ensureWalkEngine();this.mountWalk.classList.remove("is-hidden");const{layout:r,biome:l}=this.resolveWalkScene(this.stageId,s);o.loadScene(r,l,e),o.setFilter(this.filterId),o.setIntensity(this.filterIntensity),o.setSplitLeftFilter(this.splitLeftFilter),o.setSplitCompare(this.splitCompareOn?this.splitX:0),o.setWarmth(this.humanityPct),o.setMirrorPruned(this.mirrorPruned),o.setAutoGlide(this.autoGlideOn),o.setActive(!0)}else if(this.stageId==="dialogue_dream"){const o=this.ensureDreamCanvas();this.mountDreamCanvas.classList.remove("is-hidden"),o.setWakeProgress(1),o.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),o.setActive(!0),s!=="0"&&(this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(s==="a"?"dream_motes_warm":s==="b"?"dream_motes_whisper":"dream_motes_halo"))}else if(this.stageId==="sky_optics"){const o=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),o.setAmbientDrift(!1),o.setParameters(1420,.72,24,2,2,.15,.25,.45,this.humanityPct),o.setActive(!0);const r={0:"sky_zeiss",a:"sky_solar_brass",b:"sky_zeiss_brass_ticks",c:"sky_zeiss_outer_ring",d:"sky_microlens_jwst"};this.overlayFx.setKind(r[s]??"sky_zeiss")}else if(this.stageId==="hibernation_instruments")if(s==="c"){const o=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),o.configure({subject:"first_signal",mode:"hibernation",frameAlignment:"right",transparentBg:!1,zeissTint:.62}),o.setVoicePulseEnabled(!1),o.setActive(!0)}else{const o={0:"instrument_zeiss",a:"instrument_solar_brass",b:"instrument_zeiss_brass_arc",d:"instrument_cryo_frost"};this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setKind(o[s]??"instrument_zeiss_brass_arc")}const a=this.stageId==="overseer_wakeup"||this.stageId==="sibling_comms"||this.stageId==="dialogue_dream";this.root.classList.toggle("has-right-ribbon",a),this.ambience.setMood(t.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.walkHintEl.classList.toggle("is-hidden",!i||this.hudHidden),this.touchWalkBtn.classList.toggle("is-hidden",!i||this.hudHidden),this.updateSplitHandleUi(i),this.syncBrowserUrl(),this.renderStageOverlay(),this.renderChrome()}resolveWalkScene(e,t){return e==="dream_hub"?{layout:"open_hub",biome:t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"drowned_cathedral":"eclipse_ruins"}:e==="dream_walk_kitchen"?{layout:"pilgrimage_kitchen",biome:t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"liminal_nocturne":"eclipse_ruins"}:e==="dream_walk_mirror"?{layout:"pilgrimage_mirror",biome:t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"drowned_cathedral":"eclipse_ruins"}:{layout:"pilgrimage_threshold",biome:t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"liminal_nocturne":"eclipse_ruins"}}handleSplitMove(e){if(!this.draggingSplit)return;const t=this.root.getBoundingClientRect();t.width<=0||(this.splitX=Math.max(.08,Math.min(.92,(e.clientX-t.left)/t.width)),this.walkEngine?.setSplitCompare(this.splitX),this.updateSplitHandleUi(!0))}updateSplitHandleUi(e){const t=e&&this.splitCompareOn;if(this.splitHandleEl.classList.toggle("is-hidden",!t),t){this.splitHandleEl.style.left=`${(this.splitX*100).toFixed(2)}%`;const s=this.splitHandleEl.querySelector(".vs-split-left"),i=this.splitHandleEl.querySelector(".vs-split-right"),a=this.splitLeftFilter==="raw"?"CLEAN 3D":Te.find(r=>r.id===this.splitLeftFilter)?.label.toUpperCase()??"LEFT",o=Te.find(r=>r.id===this.filterId)?.label.toUpperCase()??"PSYCHEDELIC";s&&(s.textContent=a),i&&(i.textContent=o)}}renderStageOverlay(){this.stageOverlay.innerHTML=ua({stageId:this.stageId,variant:this.variant,humanityPct:this.humanityPct,personaId:this.personaId,voicePulse:this.voicePulse})}renderChrome(){const e=ne(this.stageId),t=this.storeData[this.stageId],s=e.variants.find(o=>o.key===this.variant)??e.variants[0],i=t?.pick===this.variant,a=!!t?.notes?.[this.variant]?.trim();this.dockEl.classList.toggle("is-hidden",this.hudHidden),this.restoreHudBtn.classList.toggle("is-visible",this.hudHidden),this.infoCardEl.classList.toggle("is-hidden",this.hudHidden),this.controlsRailEl.classList.toggle("is-hidden",this.hudHidden),this.dockEl.innerHTML=`
      <button class="vs-dock-btn" data-act="board" type="button" title="All stages & export (V)">STAGES (${String(e.index).padStart(2,"0")}/${ke.length})</button>
      <button class="vs-dock-btn is-opus-btn" data-act="opus" type="button" title="Jump to Claude Opus's 8 Curated Trailer Highlights">★ OPUS 8</button>
      <button class="vs-dock-btn is-icon" data-act="prev-stage" type="button" title="Previous stage">‹</button>
      <span class="vs-dock-stage-title">${e.title}</span>
      <button class="vs-dock-btn is-icon" data-act="next-stage" type="button" title="Next stage">›</button>
      <span class="vs-dock-sep"></span>
      <div class="vs-variant-pills">
        ${e.variants.map(o=>{const r=t?.pick===o.key?'<span class="vs-star-dot">★</span>':"";return`<button class="vs-variant-pill ${o.key===this.variant?"is-current":""}" data-variant="${o.key}" type="button" title="${o.name}">${o.badge}${r}</button>`}).join("")}
      </div>
      <span class="vs-dock-sep"></span>
      <button class="vs-dock-btn ${i?"is-picked is-active":""}" data-act="pick" type="button" title="Star / Pick variant (P)">${i?"★ PICKED":"☆ PICK"}</button>
      <button class="vs-dock-btn ${a?"is-active":""}" data-act="note" type="button" title="Write note on this look (N)">${a?"✎ NOTE":"NOTE"}</button>
      <button class="vs-dock-btn is-icon ${this.linkCopiedText?"is-active":""}" data-act="copy-link" type="button" title="Copy shareable deep-link to this exact scene & filter">${this.linkCopiedText||"LINK"}</button>
      <button class="vs-dock-btn is-icon ${this.ambience.isEnabled()?"is-active":""}" data-act="sound" type="button" title="Toggle ambient D-Lydian space-dream drone">${this.ambience.isEnabled()?"♪ ON":"♪"}</button>
      <button class="vs-dock-btn is-icon" data-act="hide" type="button" title="Hide Studio UI (H)">HIDE</button>
    `,this.dockEl.querySelectorAll("[data-variant]").forEach(o=>{o.addEventListener("click",()=>this.setVariant(o.dataset.variant))}),this.dockEl.querySelector('[data-act="board"]')?.addEventListener("click",()=>this.openModal("board")),this.dockEl.querySelector('[data-act="opus"]')?.addEventListener("click",()=>this.openModal("board")),this.dockEl.querySelector('[data-act="prev-stage"]')?.addEventListener("click",()=>this.stepStage(-1)),this.dockEl.querySelector('[data-act="next-stage"]')?.addEventListener("click",()=>this.stepStage(1)),this.dockEl.querySelector('[data-act="pick"]')?.addEventListener("click",()=>this.togglePick()),this.dockEl.querySelector('[data-act="note"]')?.addEventListener("click",()=>this.openModal("note")),this.dockEl.querySelector('[data-act="copy-link"]')?.addEventListener("click",()=>this.copyDeepLink()),this.dockEl.querySelector('[data-act="sound"]')?.addEventListener("click",()=>{this.ambience.toggle(),this.ambience.setMood(e.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.renderChrome()}),this.dockEl.querySelector('[data-act="hide"]')?.addEventListener("click",()=>this.toggleHud(!0)),this.infoCardEl.innerHTML=`
      <div class="vs-info-top">
        <span class="vs-info-badges">
          <span class="vs-origin-badge is-${s.origin}">${s.origin}</span>
          ${s.blendTag?`<span class="vs-blend-badge">${s.blendTag}</span>`:""}
        </span>
        <span style="font-family:ui-monospace,monospace;font-size:9px;color:rgba(216,214,210,0.56);">[ / ] · P · V</span>
      </div>
      <h3 class="vs-info-name">${s.badge} · ${s.name}</h3>
      <p class="vs-info-summary">${s.summary}</p>
    `,this.renderControlsRail()}renderControlsRail(){const e=ne(this.stageId),t=[];if(e.supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){const n=Te.filter(y=>y.category==="clean"),d=Te.filter(y=>y.category==="psychedelic"),p=d.slice(0,5),u=d.slice(5),g=Te.find(y=>y.id===this.filterId);t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Psychedelic 1–5</span>
          ${p.map(y=>`<button class="vs-chip is-psych ${y.id===this.filterId?"is-active":""}" data-filter="${y.id}" type="button" title="${y.shortDesc}">${y.label}</button>`).join("")}
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Trippy Lab 6–9</span>
          ${u.map(y=>`<button class="vs-chip is-psych ${y.id===this.filterId?"is-active":""}" data-filter="${y.id}" type="button" title="${y.shortDesc}">${y.label}</button>`).join("")}
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Clean Ref</span>
          ${n.map(y=>`<button class="vs-chip ${y.id===this.filterId?"is-active":""}" data-filter="${y.id}" type="button" title="${y.shortDesc}">${y.label}</button>`).join("")}
          <span class="vs-control-sep"></span>
          <span class="vs-control-label">Intensity</span>
          <span class="vs-slider-wrap">
            <input id="vs-intensity-slider" type="range" min="0" max="100" step="1" value="${Math.round(this.filterIntensity*100)}" />
            <span class="vs-slider-val" id="vs-intensity-val">${Math.round(this.filterIntensity*100)}%</span>
          </span>
          <button class="vs-chip is-compare ${this.splitCompareOn?"is-active":""}" data-act="toggle-split" type="button" title="Compare Clean 3D or another filter (left) vs active filter (right) (X)">${this.splitCompareOn?"⇆ Split ON":"⇆ Split (X)"}</button>
          ${this.splitCompareOn?`<select class="vs-select-chip" id="vs-left-filter" aria-label="Left split-compare filter" title="Pick what appears on the left side of the split compare">
                  <option value="raw" ${this.splitLeftFilter==="raw"?"selected":""}>Left: Clean 3D</option>
                  ${Te.map(y=>`<option value="${y.id}" ${this.splitLeftFilter===y.id?"selected":""}>Left: ${y.label}</option>`).join("")}
                </select>${this.splitLeftFilter!=="raw"?'<button class="vs-chip is-compare" data-act="swap-split" type="button" title="Swap left and right split filters">⇄ Swap</button>':""}`:""}
          <button class="vs-chip is-compare ${this.autoGlideOn?"is-active":""}" data-act="toggle-glide" type="button" title="Hands-free cinematic walk & look (C)">${this.autoGlideOn?"❚❚ Glide ON":"▶ Auto-Glide (C)"}</button>
          <button class="vs-chip is-psych ${this.filterTourOn?"is-active":""}" data-act="toggle-filter-tour" type="button" title="Auto-glide and cycle all 9 organic-psychedelic filters every 6s (T)">${this.filterTourOn?"❚❚ Filter Tour":"✦ Filter Tour (T)"}</button>
        </div>
        ${g?`<div class="vs-filter-caption">${g.shortDesc}</div>`:""}
      `);const E=this.walkEngine?.getLandmarks()??[];E.length>0&&t.push(`
          <div class="vs-control-row">
            <span class="vs-control-label">Jump &amp; FX</span>
            ${E.map(y=>`<button class="vs-chip" data-landmark="${y.id}" type="button">${y.label}</button>`).join("")}
            <span class="vs-control-sep"></span>
            <button class="vs-chip is-psych" data-act="memory-pulse" type="button" title="Send a 3D spherical memory resonance wave across the room (M)">✦ Pulse (M)</button>
            <button class="vs-chip is-psych ${this.dreamWarpOn?"is-active":""}" data-act="toggle-warp" type="button" title="Hypnotic Vertigo FOV breathing, liquid roll & organic horizon sway (B)">${this.dreamWarpOn?"🌀 Warp ON":"🌀 Dream Warp (B)"}</button>
            ${this.stageId==="dream_hub"||this.stageId==="dream_walk_threshold"?`<button class="vs-chip is-danger ${this.mirrorPruned?"is-active":""}" data-act="toggle-prune" type="button" title="Dissolve the Mirror shrine and step permanent Warmth H% down by -18% (K)">${this.mirrorPruned?"↺ Restore (90%)":"✂ Prune (-18% H)"}</button>`:""}
          </div>
        `)}if(e.supportsOverseerPhase&&t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Briefing Phase</span>
          ${Ge.map(n=>`<button class="vs-chip ${n.id===this.overseerPhase?"is-active":""}" data-phase="${n.id}" type="button">${n.label}</button>`).join("")}
          ${this.variant!=="0"?'<button class="vs-chip" data-act="replay-bloom" type="button">↻ Replay Point → Black Hole</button>':""}
          <button class="vs-chip is-compare ${this.autoTourPhases?"is-active":""}" data-act="toggle-phase-tour" type="button">${this.autoTourPhases?"❚❚ Tour ON":"▶ Auto-Tour Phases"}</button>
        </div>
      `),e.supportsPosture){const n=ma[this.personaId];t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Portrait</span>
          <button class="vs-chip ${this.personaId==="phantom_spouse"?"is-active":""}" data-persona="phantom_spouse" type="button">Spouse · Kitchen</button>
          <button class="vs-chip ${this.personaId==="phantom_upload_witness"?"is-active":""}" data-persona="phantom_upload_witness" type="button">Intake · Clinic</button>
          <button class="vs-chip ${this.personaId==="phantom_younger_self"?"is-active":""}" data-persona="phantom_younger_self" type="button">Younger Self · Mirror</button>
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Posture Glaze</span>
          ${n.map(d=>`<button class="vs-chip ${d===this.postureKey?"is-active":""}" data-posture="${d}" type="button">${d}</button>`).join("")}
        </div>
      `)}const i=[];if(e.supportsWarmth&&i.push(`
        <span class="vs-control-label">Warmth H%</span>
        <span class="vs-slider-wrap">
          <input id="vs-warmth-slider" type="range" min="18" max="100" step="1" value="${this.humanityPct}" />
          <span class="vs-slider-val" id="vs-warmth-val">${this.humanityPct}%</span>
        </span>
      `),(this.stageId==="title"&&(this.variant==="a"||this.variant==="b"||this.variant==="c")||this.stageId==="overseer_wakeup"&&this.variant!=="0"||this.stageId==="sibling_comms"&&(this.variant==="a"||this.variant==="b")||this.stageId==="hibernation_instruments"&&this.variant==="c")&&i.push(`
        <button class="vs-chip is-psych" data-act="relativistic-flare" type="button" title="Launch an infalling plasma knot spiraling into the event horizon & photon ring (F)">✦ Relativistic Flare (F)</button>
      `),e.supportsVoicePulse&&i.push(`
        <button class="vs-chip ${this.voicePulse?"is-active":""}" data-act="toggle-voice" type="button">${this.voicePulse?"● Voice Pulse ON":"○ Voice Pulse OFF"}</button>
      `),i.length>0&&t.push(`<div class="vs-control-row">${i.join("")}</div>`),t.length===0){this.controlsRailEl.classList.add("is-hidden"),this.controlsRailEl.innerHTML="";return}this.controlsRailEl.classList.toggle("is-hidden",this.hudHidden),this.controlsRailEl.innerHTML=t.join(""),this.controlsRailEl.querySelectorAll("[data-filter]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.filter;this.filterId=d;const p=this.storeData[this.stageId]??={notes:{}};p.preferredFilter=d,p.preferredIntensity=this.filterIntensity,rt(this.storeData),this.walkEngine?.setFilter(d),this.ambience.setFilter(d),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()})}),this.controlsRailEl.querySelector("#vs-left-filter")?.addEventListener("change",n=>{const d=n.target.value;this.splitLeftFilter=d,this.walkEngine?.setSplitLeftFilter(d),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="swap-split"]')?.addEventListener("click",()=>{if(this.splitLeftFilter==="raw")return;const n=this.filterId;this.filterId=this.splitLeftFilter,this.splitLeftFilter=n,this.walkEngine?.setFilter(this.filterId),this.walkEngine?.setSplitLeftFilter(this.splitLeftFilter),this.ambience.setFilter(this.filterId),this.updateSplitHandleUi(!0),this.syncBrowserUrl(),this.renderControlsRail()});const o=this.controlsRailEl.querySelector("#vs-intensity-slider"),r=this.controlsRailEl.querySelector("#vs-intensity-val");o?.addEventListener("input",()=>{const n=Number(o.value);this.filterIntensity=n/100,r&&(r.textContent=`${n}%`),this.walkEngine?.setIntensity(this.filterIntensity);const d=this.storeData[this.stageId]??={notes:{}};d.preferredIntensity=this.filterIntensity,rt(this.storeData)}),this.controlsRailEl.querySelector('[data-act="toggle-split"]')?.addEventListener("click",()=>{this.toggleSplitCompare()}),this.controlsRailEl.querySelector('[data-act="toggle-glide"]')?.addEventListener("click",()=>{this.toggleAutoGlide()}),this.controlsRailEl.querySelector('[data-act="toggle-filter-tour"]')?.addEventListener("click",()=>{this.setFilterTour(!this.filterTourOn)}),this.controlsRailEl.querySelector('[data-act="memory-pulse"]')?.addEventListener("click",()=>{this.triggerMemoryPulse(!1)}),this.controlsRailEl.querySelector('[data-act="toggle-warp"]')?.addEventListener("click",()=>{this.dreamWarpOn=!this.dreamWarpOn,this.walkEngine?.setDreamWarp(this.dreamWarpOn),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-landmark]").forEach(n=>{n.addEventListener("click",()=>{this.walkEngine?.teleportTo(n.dataset.landmark)})}),this.controlsRailEl.querySelector('[data-act="toggle-prune"]')?.addEventListener("click",()=>{this.runPruneRitual()}),this.controlsRailEl.querySelectorAll("[data-phase]").forEach(n=>{n.addEventListener("click",()=>{this.overseerPhase=n.dataset.phase,this.overseerPhase==="aperture_open"&&this.ambience.playOpticalAperture(),this.activateCurrentStage(!1)})}),this.controlsRailEl.querySelector('[data-act="replay-bloom"]')?.addEventListener("click",()=>{this.overseerPhase="point_bloom",this.cosmic?.replayColdStartBloom(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-phase-tour"]')?.addEventListener("click",()=>{this.setPhaseTour(!this.autoTourPhases)}),this.controlsRailEl.querySelectorAll("[data-persona]").forEach(n=>{n.addEventListener("click",()=>{this.personaId=n.dataset.persona,this.postureKey="base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.renderStageOverlay(),this.renderControlsRail()})}),this.controlsRailEl.querySelectorAll("[data-posture]").forEach(n=>{n.addEventListener("click",()=>{this.postureKey=n.dataset.posture??"base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderControlsRail()})});const l=this.controlsRailEl.querySelector("#vs-warmth-slider"),c=this.controlsRailEl.querySelector("#vs-warmth-val");l?.addEventListener("input",()=>{this.cancelWarmthAnim(),this.humanityPct=Number(l.value),c&&(c.textContent=`${this.humanityPct}%`),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.ambience.setMood(e.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.renderStageOverlay()}),this.controlsRailEl.querySelector('[data-act="relativistic-flare"]')?.addEventListener("click",()=>{this.triggerRelativisticFlare()}),this.controlsRailEl.querySelector('[data-act="toggle-voice"]')?.addEventListener("click",()=>{this.voicePulse=!this.voicePulse,this.cosmic?.setVoicePulseEnabled(this.voicePulse),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.renderStageOverlay(),this.renderControlsRail()})}togglePick(){const e=this.storeData[this.stageId]??={notes:{}};e.pick===this.variant?delete e.pick:(e.pick=this.variant,ne(this.stageId).supportsEerieFilter&&(e.preferredFilter=this.filterId,e.preferredIntensity=this.filterIntensity)),rt(this.storeData),this.renderChrome()}stepStage(e){const t=ke.findIndex(i=>i.id===this.stageId),s=ke[(t+e+ke.length)%ke.length];this.setStage(s.id)}stepVariant(e){const t=ne(this.stageId),s=t.variants.findIndex(a=>a.key===this.variant),i=t.variants[(s+e+t.variants.length)%t.variants.length];this.setVariant(i.key)}toggleHud(e){this.hudHidden=e,this.renderChrome();const s=ne(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.walkHintEl.classList.toggle("is-hidden",!s||this.hudHidden),this.touchWalkBtn.classList.toggle("is-hidden",!s||this.hudHidden)}syncBrowserUrl(){try{const e=ne(this.stageId),t=Bi({stageId:this.stageId,variant:this.variant,supportsWalk:e.supportsWalk,supportsOverseerPhase:e.supportsOverseerPhase,supportsWarmth:e.supportsWarmth,filterId:this.filterId,leftFilterId:this.splitLeftFilter,intensity:this.filterIntensity,splitCompareOn:this.splitCompareOn,splitX:this.splitX,humanityPct:this.humanityPct,overseerPhase:this.overseerPhase});window.history.replaceState(null,"",`${window.location.pathname}${t}`)}catch{}}copyDeepLink(){this.syncBrowserUrl();const e=window.location.href;navigator.clipboard?.writeText(e).catch(()=>{}),this.linkCopiedText="✓ URL",this.linkCopiedTimer!==null&&window.clearTimeout(this.linkCopiedTimer),this.linkCopiedTimer=window.setTimeout(()=>{this.linkCopiedText="",this.renderChrome()},1800),this.renderChrome()}showEchoToast(e){const t=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");this.echoToastEl.innerHTML=`
      <div class="vs-echo-tag">${t(e.tag)}</div>
      <div class="vs-echo-title">${t(e.title)}</div>
      <div class="vs-echo-whisper">“${t(e.whisper)}”</div>
    `,this.echoToastEl.classList.add("is-visible"),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.echoTimer=window.setTimeout(()=>{this.echoToastEl.classList.remove("is-visible")},4600)}openModal(e){this.modalKind=e,this.copyStatusText="",this.modalBackdropEl.classList.remove("is-hidden"),this.renderModal()}closeModal(){this.modalKind="",this.modalBackdropEl.classList.add("is-hidden"),this.modalBackdropEl.innerHTML="",this.renderChrome()}renderModal(){if(this.modalKind==="note"){const a=ne(this.stageId),o=a.variants.find(n=>n.key===this.variant)??a.variants[0],r=this.storeData[this.stageId]??={notes:{}},l=r.notes[this.variant]??"";this.modalBackdropEl.innerHTML=`
        <section class="vs-modal is-note">
          <div class="vs-modal-head">
            <h2>Direction Note · ${a.title}</h2>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE (ESC)</button>
          </div>
          <div class="vs-modal-body">
            <div style="font-family:ui-monospace,monospace;font-size:11px;color:#f4b770;">
              VARIANT ${o.badge} · ${o.name}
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
      `;const c=this.modalBackdropEl.querySelector("#vs-note-input");c&&(c.value=l,c.focus(),c.addEventListener("input",()=>{r.notes[this.variant]=c.value,rt(this.storeData)})),this.modalBackdropEl.querySelectorAll('[data-m="close"]').forEach(n=>n.addEventListener("click",()=>this.closeModal())),this.modalBackdropEl.querySelector('[data-m="board"]')?.addEventListener("click",()=>this.openModal("board"));return}const e=new Map;for(const a of ke){const o=e.get(a.groupLabel)??[];o.push(a),e.set(a.groupLabel,o)}const t=ke.filter(a=>!!this.storeData[a.id]?.pick).length,s=[...e.entries()].map(([a,o])=>`
        <div>
          <div class="vs-board-group-title">${a}</div>
          <div class="vs-board-grid">
            ${o.map(r=>{const l=this.storeData[r.id],c=l?.pick?r.variants.find(d=>d.key===l.pick):null,n=l?.notes&&Object.values(l.notes).some(d=>!!d?.trim());return`
                  <button class="vs-board-item ${r.id===this.stageId?"is-current":""}" data-jump="${r.id}" type="button">
                    <div class="vs-board-item-top">
                      <span>${String(r.index).padStart(2,"0")} · ${r.variants.length} VARIANTS</span>
                      <span>${n?"✎ NOTE":""}</span>
                    </div>
                    <div class="vs-board-item-title">${r.title}</div>
                    <div class="vs-board-item-pick">${c?`★ ${c.badge} · ${c.name}`:"— Not picked yet"}</div>
                  </button>
                `}).join("")}
          </div>
        </div>
      `).join(""),i=`
      <div>
        <div class="vs-board-group-title">★ CLAUDE OPUS CURATED TRAILER PICKS (1-CLICK JUMP)</div>
        <div class="vs-board-grid">
          ${bs.map(a=>`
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
        <div class="vs-modal-body">${i}${s}</div>
        <div class="vs-modal-foot">
          <span>${t} / ${ke.length} stages picked · Live game runtime untouched</span>
          <a class="vs-dock-btn" href="?" style="text-decoration:none;">EXIT TO LIVE GAME ↗</a>
        </div>
      </section>
    `,this.modalBackdropEl.querySelectorAll("[data-opus]").forEach(a=>{a.addEventListener("click",()=>{const o=Number(a.dataset.opus),r=bs.find(l=>l.rank===o);r&&(this.closeModal(),this.applyOpusPreset(r))})}),this.modalBackdropEl.querySelectorAll("[data-jump]").forEach(a=>{a.addEventListener("click",()=>{const o=a.dataset.jump;this.closeModal(),this.setStage(o)})}),this.modalBackdropEl.querySelector('[data-m="close"]')?.addEventListener("click",()=>this.closeModal()),this.modalBackdropEl.querySelector('[data-m="export"]')?.addEventListener("click",()=>this.downloadMarkdown()),this.modalBackdropEl.querySelector('[data-m="copy"]')?.addEventListener("click",()=>{const a=ws(this.storeData);navigator.clipboard?.writeText(a).then(()=>{this.copyStatusText="✓ COPIED",this.renderModal()})})}applyOpusPreset(e){this.stageId=e.stageId,this.variant=e.variant,this.splitCompareOn=!1,typeof e.warmthPct=="number"&&(this.humanityPct=e.warmthPct),e.filter&&(this.filterId=e.filter),typeof e.intensity=="number"&&(this.filterIntensity=e.intensity),e.stageId==="dialogue_dream"&&(this.personaId="phantom_spouse",this.postureKey="base"),this.activateCurrentStage(!1),e.landmark&&this.walkEngine?.teleportTo(e.landmark)}downloadMarkdown(){const e=ws(this.storeData),t=new Blob([e],{type:"text/markdown;charset=utf-8"}),s=URL.createObjectURL(t),i=document.createElement("a");i.href=s,i.download="instance-1419-visual-direction.md",i.click(),window.setTimeout(()=>URL.revokeObjectURL(s),3e3)}toggleSplitCompare(){ne(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.splitCompareOn=!this.splitCompareOn,this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0),this.updateSplitHandleUi(!0),this.renderControlsRail())}setPhaseTour(e){this.autoTourPhases=e,this.phaseTourTimer!==null&&(window.clearInterval(this.phaseTourTimer),this.phaseTourTimer=null),e&&(this.phaseTourTimer=window.setInterval(()=>{if(this.stageId!=="overseer_wakeup"){this.setPhaseTour(!1);return}const t=Ge.findIndex(i=>i.id===this.overseerPhase),s=Ge[(t+1)%Ge.length];this.overseerPhase=s.id,this.activateCurrentStage(!1),s.id==="point_bloom"&&this.cosmic?.replayColdStartBloom()},4500)),this.renderControlsRail()}toggleAutoGlide(){ne(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.autoGlideOn=!this.autoGlideOn,this.walkEngine?.setAutoGlide(this.autoGlideOn),this.renderControlsRail())}setFilterTour(e){const s=ne(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");if(!(e&&!s)){if(this.filterTourOn=e,this.filterTourTimer!==null&&(window.clearInterval(this.filterTourTimer),this.filterTourTimer=null),e){this.autoGlideOn||(this.autoGlideOn=!0,this.walkEngine?.setAutoGlide(!0));const i=Te.filter(a=>a.category==="psychedelic");this.filterTourTimer=window.setInterval(()=>{if(!ne(this.stageId).supportsWalk||this.stageId==="dream_hub"&&this.variant==="0"){this.setFilterTour(!1);return}const o=i.findIndex(l=>l.id===this.filterId),r=i[(o+1)%i.length];this.filterId=r.id,this.walkEngine?.setFilter(r.id),this.syncBrowserUrl(),this.showEchoToast({tag:"5-FILTER TOUR",title:r.label,whisper:r.shortDesc}),this.renderControlsRail()},6e3)}this.renderControlsRail()}}selectFilterByHotkey(e){if(!(ne(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")))return!1;const a={0:"filmic_clean",1:"oneiric_mikoshi",2:"impasto_reverie",3:"opaline_mirage",4:"lucid_palimpsest",5:"velvet_phosphene",6:"shimmer_refraction",7:"kintsugi_cyanotype",8:"abyssal_stargate",9:"melting_solarium"}[e];if(!a)return!1;this.filterId=a;const o=this.storeData[this.stageId]??={notes:{}};return o.preferredFilter=a,o.preferredIntensity=this.filterIntensity,rt(this.storeData),this.walkEngine?.setFilter(a),this.ambience.setFilter(a),this.renderControlsRail(),this.syncBrowserUrl(),!0}cancelWarmthAnim(){this.warmthAnimRaf!==null&&(cancelAnimationFrame(this.warmthAnimRaf),this.warmthAnimRaf=null)}animateWarmthTo(e,t){this.cancelWarmthAnim();const s=this.humanityPct,i=Math.max(18,Math.min(100,Math.round(e))),a=performance.now(),o=ne(this.stageId),r=l=>{const c=Math.min(1,(l-a)/Math.max(1,t)),n=1-Math.pow(1-c,3),d=Math.round(s+(i-s)*n);this.humanityPct=d,this.walkEngine?.setWarmth(d),this.dreamCanvas?.setState(d,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(d),this.ambience.setMood(o.supportsWalk||this.stageId==="dialogue_dream",d);const p=this.controlsRailEl.querySelector("#vs-warmth-slider"),u=this.controlsRailEl.querySelector("#vs-warmth-val");p&&(p.value=String(d)),u&&(u.textContent=`${d}%`),c<1?this.warmthAnimRaf=requestAnimationFrame(r):(this.warmthAnimRaf=null,this.syncBrowserUrl())};this.warmthAnimRaf=requestAnimationFrame(r)}triggerMemoryPulse(e=!1){!(ne(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0"))||!this.walkEngine||(this.walkEngine.triggerMemoryPulse(void 0,e),this.ambience.playMemoryPulse(e?28:this.humanityPct))}triggerRelativisticFlare(){!this.cosmic||this.mountCosmic.classList.contains("is-hidden")||(this.cosmic.triggerRelativisticFlare(),this.ambience.playRelativisticFlare())}runPruneRitual(){if(!(!(ne(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0"))||!this.walkEngine)){if(this.mirrorPruned)this.mirrorPruned=!1,this.walkEngine.setMirrorPruned(!1),this.animateWarmthTo(90,900),this.showEchoToast({tag:"STUDIO RESET",title:"Room Restored",whisper:"Steamed Mirror and 90% Warmth baseline restored for comparison."});else{this.mirrorPruned=!0,this.walkEngine.setMirrorPruned(!0);const s=Math.max(18,this.humanityPct-18),i=this.walkEngine.getLandmarks().find(a=>a.id==="mirror");this.walkEngine.triggerMemoryPulse(i?i.lookAt:void 0,!0),this.ambience.playPruneDissolve(s),this.animateWarmthTo(s,2200),this.showEchoToast({tag:"PERMANENT PRUNE",title:`Max Warmth → ${s}%`,whisper:"The mirror dissolves into frost-ash. Warmth never climbs back."})}this.renderControlsRail()}}handleKeyDown(e){if(e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLInputElement){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}if(!(e.ctrlKey||e.metaKey||e.altKey)){if(this.modalKind){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}e.key==="["?(e.preventDefault(),this.stepVariant(-1)):e.key==="]"?(e.preventDefault(),this.stepVariant(1)):e.key.toLowerCase()==="p"?(e.preventDefault(),this.togglePick()):e.key.toLowerCase()==="v"?(e.preventDefault(),this.openModal("board")):e.key.toLowerCase()==="n"?(e.preventDefault(),this.openModal("note")):e.key.toLowerCase()==="h"?(e.preventDefault(),this.toggleHud(!this.hudHidden)):e.key.toLowerCase()==="c"?(e.preventDefault(),this.toggleAutoGlide()):e.key.toLowerCase()==="t"?(e.preventDefault(),this.setFilterTour(!this.filterTourOn)):e.key.toLowerCase()==="x"?(e.preventDefault(),this.toggleSplitCompare()):e.key.toLowerCase()==="m"?(e.preventDefault(),this.triggerMemoryPulse(!1)):e.key.toLowerCase()==="k"?(e.preventDefault(),this.runPruneRitual()):e.key.toLowerCase()==="f"?(e.preventDefault(),this.triggerRelativisticFlare()):e.key.toLowerCase()==="b"?(e.preventDefault(),this.dreamWarpOn=!this.dreamWarpOn,this.walkEngine?.setDreamWarp(this.dreamWarpOn),this.renderControlsRail()):/^[0-9]$/.test(e.key)&&this.selectFilterByHotkey(e.key)&&e.preventDefault()}}dispose(){window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("pointermove",this.onSplitMoveBound),window.removeEventListener("pointerup",this.onSplitUpBound),window.removeEventListener("pointercancel",this.onSplitUpBound),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.cancelWarmthAnim(),this.phaseTourTimer!==null&&window.clearInterval(this.phaseTourTimer),this.filterTourTimer!==null&&window.clearInterval(this.filterTourTimer),this.linkCopiedTimer!==null&&window.clearTimeout(this.linkCopiedTimer),this.optics?.dispose(),this.dreamCanvas?.dispose(),this.dreamCloud?.dispose(),this.wakeup2D?.setActive(!1),this.cosmic?.dispose(),this.walkEngine?.dispose(),this.overlayFx.dispose(),this.ambience.dispose();const e=window;delete e.__i1419VisualStudio,this.root.remove()}}function xa(h){return new va(h)}export{va as VisualStudioApp,xa as mountVisualStudio};
