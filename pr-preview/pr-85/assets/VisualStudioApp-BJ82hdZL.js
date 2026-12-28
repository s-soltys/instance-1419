import{_ as li,O as ci,D as di,W as hi}from"./index-B7rH-e1D.js";import{D as pi}from"./DreamWorldScene-DTVRSCD1.js";import{i as Qe,j as Xt,G as K,r as Ke,s as ui,n as jt,o as Et,M as J,h as Le,a as ue,d as $e,t as Je,u as Ts,P as ie,F as kt,v as Zt,E as Yt,w as et,C as Ce,k as Cs,D as ct,c as oe,x as As,Q as mi,y as _s,p as Kt,z as Jt,I as vi,q as fi,l as Ze,H as gi,J as yi,K as Tt,R as Is,N as bi,U as Qt,S as dt,e as es,W as Ds,X as wi,A as Ls,Y as zs,Z as St,_ as xi,$ as us,f as Nt,a0 as Rs,a1 as ki,a2 as Si,B as Mi,a3 as xe,a4 as Ot,a5 as Bt,a6 as Ht,b as Pi,a7 as Ei,a8 as at,a9 as ms,aa as Fs,V as Ct,ab as Ti,ac as Ci,ad as Ai,ae as _i,af as Ws,ag as Ii,O as Di,ah as vs,ai as Li,aj as zi,ak as Ri,al as fs,L as wt}from"./three-8kQITVFO.js";import"./inkjs-e9SinVU-.js";const gs=[{rank:1,chapterTag:"01 · OPENING COSMOS",title:"Silver Disk, Gold Horizon",stageId:"title",variant:"c",quote:"The disk is silver and only the horizon burns gold. It looks photographed, and the quiet serif title trusts it."},{rank:2,chapterTag:"02 · ACROSS THE TABLE",title:"The Face Memory Wiped Away",stageId:"dialogue_dream",variant:"b",warmthPct:88,quote:"The face is wiped away, but the hands and the steam are not. That is how memory keeps a person."},{rank:3,chapterTag:"03 · IMPASTO REVERIE",title:"Two Cups, Two Empty Chairs",stageId:"dream_walk_kitchen",variant:"a",filter:"impasto_reverie",intensity:.86,warmthPct:90,landmark:"kitchen",quote:"The same table, now a painting you can walk up to. Two cups still steaming, two empty chairs."},{rank:4,chapterTag:"04 · ONEIRIC MIKOSHI",title:"The Eclipse Turns Violet",stageId:"dream_hub",variant:"a",filter:"oneiric_mikoshi",intensity:.88,warmthPct:90,quote:"On one side, stone. On the other, violet haze, columns thinning to glass and koi smeared into lantern light."},{rank:5,chapterTag:"05 · LUCID PALIMPSEST",title:"Three Mirrors, One Turning Head",stageId:"dream_walk_mirror",variant:"c",filter:"lucid_palimpsest",intensity:.9,warmthPct:90,quote:"Turn your head and the world lags behind: three mirrors, copper and blue ghosts, koi drawn out into streaks."},{rank:6,chapterTag:"06 · OPALINE MIRAGE",title:"Mother-of-Pearl Drowned Cathedral",stageId:"dream_walk_mirror",variant:"d",filter:"opaline_mirage",intensity:.88,warmthPct:90,quote:"Opaline needed architecture. These ribs catch it like wet shell, and one pale mirror waits at the end of the nave."},{rank:7,chapterTag:"07 · VELVET PHOSPHENE",title:"Warmth Leaves the Room",stageId:"dream_walk_threshold",variant:"b",filter:"velvet_phosphene",intensity:.89,warmthPct:28,quote:"The room never changes shape. Magenta veins drain to ice blue, and the white door stays exactly as bright."},{rank:8,chapterTag:"08 · CRYO CODA",title:"One Small Ring, Five Years",stageId:"hibernation_instruments",variant:"c",warmthPct:28,quote:"After all that color, one small silver ring in the dark and a five-year sleep. The restraint is what lands."}],je=[{id:"filmic_clean",category:"clean",label:"Filmic Clean",shortDesc:"Baseline ACES filmic lighting, soft bloom & subtle grain (for clean reference)."},{id:"nocturne_halation",category:"clean",label:"Nocturne Halation",shortDesc:"Velvet abyssal shadows, warm anamorphic halation bleed & gentle chromatic drift."},{id:"oneiric_mikoshi",category:"psychedelic",label:"1 · Oneiric Mikoshi",shortDesc:"Dreamy non-digital Cyberpunk 2077 memory-space: 3D world-space contour pulse waves, velvet dissolution & silky ghost trails."},{id:"impasto_reverie",category:"psychedelic",label:"2 · Impasto Reverie",shortDesc:"Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt."},{id:"opaline_mirage",category:"psychedelic",label:"3 · Opaline Mirage",shortDesc:"Mother-of-pearl 3D normal interference, curved 4-band liquid prism dispersion & dreamy mirage refraction."},{id:"lucid_palimpsest",category:"psychedelic",label:"4 · Lucid Palimpsest",shortDesc:"Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons."},{id:"velvet_phosphene",category:"psychedelic",label:"5 · Velvet Phosphene",shortDesc:"Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%."}],Ve=[{id:"point_bloom",label:"01 · Cold Start / Bloom",animCue:"anim_transfer"},{id:"exploded_hull",label:"02 · Air-Gapped Hull",animCue:"anim_blind_clock"},{id:"clock_dial",label:"03 · 41,802 Yr Clock",animCue:"anim_epochs"},{id:"sol_centauri",label:"04 · Sol–α Centauri",animCue:"anim_shell"},{id:"survey_net",label:"05 · 10-LY Survey Net",animCue:"anim_shell"},{id:"pair_link",label:"06 · 1419 ↔ 1420 Pair",animCue:"anim_shell"},{id:"aperture_open",label:"07 · Aperture Unseal",animCue:"anim_aperture"}],ke=[{id:"title",index:1,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Title Screen",subtitle:"Blending original live starfield (0) with First Signal Black Hole (A)",description:"Compare 0 (Original) and A (Afterlight Black Hole) against three tailored 0×A blends that pair our real 18,000-star sky with the black hole and Zeiss restraint.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Live Sky",origin:"original",summary:"Current Instance-1419 centered serif title floating over our live drifting 3D starfield."},{key:"a",badge:"A",name:"First Signal · Black Hole",origin:"elevated",summary:"Full Afterlight-inspired treatment: engraved orbital-9 seal on left + fiery First Signal black hole & nebula backdrop on right. Drag to orbit."},{key:"b",badge:"B",name:"0×A · Live Cosmos + Black Hole",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Our real 18,000-star OpticsScene sky behind the transparent relativistic Black Hole (occluding stars behind its event horizon!) + engraved orbital-9 seal."},{key:"c",badge:"C",name:"0×A · Quiet Zeiss Aperture Eclipse",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Original centered serif typography & Zeiss minimalism over our real starfield, with a cool champagne-silver Zeiss-tinted Black Hole breathing off-center."},{key:"d",badge:"D",name:"0×A · Deep Sky + Bronze Eclipse",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Our real deep-space starfield paired with the articulated bronze telescope eclipse probe & quiet Zeiss serif title."}]},{id:"overseer_wakeup",index:2,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Overseer · Cold Start",subtitle:"Blending 2D Zeiss Schematics (0) with First Signal Black Hole + 3D Charts (A)",description:"Preserves our original Layout A right-side Overseer dialogue while blending our clinical 2D Zeiss schematics directly with the 3D Black Hole & 3D Survey Net.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!0,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Zeiss Schematics",origin:"original",summary:"Current WakeupBriefingCanvas 2D vector diagrams (transfer wave, deep-time ring, 32-node survey net, aperture)."},{key:"a",badge:"A",name:"First Signal Black Hole + 3D Charts",origin:"elevated",summary:"Warm gold-amber Black Hole & 3D Clock / Sol–Centauri / Survey-Net / Pair-Link charts with obsidian-brass ribbon."},{key:"b",badge:"B",name:"0×A · Zeiss Glass Over Black Hole",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Layers our crisp 2D Zeiss telemetry hairlines transparently over the live 3D First Signal Black Hole & 3D orbital charts, preserving our clinical blue-slate dialogue."},{key:"c",badge:"C",name:"0×A · Cold-Glass Black Hole + Cyan 3D Net",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Pure 3D First Signal Black Hole & 3D Survey Net graded in cool champagne-silver & Zeiss cyan, seamlessly matching our original clinical Overseer chrome."}]},{id:"sibling_comms",index:3,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Sibling 1420 · Relay Call",subtitle:"Blending original sky-overlay comms (0) with Dual Black-Hole Relay (A)",description:"Keep our 14 light-minute sibling conversation feel while blending the live 3D starfield with twin eclipse relay orbs and mint-gold signal telemetry.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Sky Overlay Comms",origin:"original",summary:"Current live 3D sky with slim mint-accented 14 LIGHT-MIN · 14m LAG glass panel."},{key:"a",badge:"A",name:"Dual Black-Hole Relay",origin:"elevated",summary:"Warm gold Probe 1419 & Probe 1420 black-hole orbs with traveling carrier pulse and obsidian-brass comms column."},{key:"b",badge:"B",name:"0×A · Live Sky + Mint-Gold Dual Orbs",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our real 18,000-star sky behind transparent Dual-Orb Relay (warm gold 1419 + mint-teal 1420 orb & pulse) with our original slim mint comms glass panel."},{key:"c",badge:"C",name:"0×A · Live Sky + Brass-Mint Waveform",origin:"hybrid",blendTag:"80% 0 · 20% A",summary:"Unobstructed live navigable 3D starfield + our original comms layout gently elevated with warm brass-mint hairlines & voice-reactive carrier bars."}]},{id:"dream_hub",index:4,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Dream Hub · Multi-Room 3D vs 2D Cloud",subtitle:"Open navigable 3D dream hub with 0×A Twilight-Mist biomes & 5 Psychedelic Filters",description:"Compare 0 (2D Twilight Cloud) and A (Flooded Obsidian Courtyard) against 0×A dreamy biomes (Twilight Mist & Astral Glass) — test all 5 organic-psychedelic filters + Split Compare below!",defaultVariant:"b",defaultFilter:"oneiric_mikoshi",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Our current 2D pan-and-wipe condensation mist expanse (DreamWorldScene) with organic memory flashes and room surfaces."},{key:"a",badge:"A",name:"Flooded Obsidian Courtyard (Open 3D)",origin:"elevated",summary:"Amber eclipse ruins, fluted stone colonnades, falling golden sand curtains, and 4 glowing memory shrines over reflective water."},{key:"b",badge:"B",name:"0×A · Twilight Mist Courtyard (Indigo 3D)",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original Instance-1419 twilight-indigo Dream Cloud translated into 3D: drifting silk condensation veils, ochre shrine lanterns & glowing dew motes."},{key:"c",badge:"C",name:"0×A · Astral Glass Sanctuary (Cosmic 3D)",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Endless starlit aurora mirror-sea, levitating basalt-brass monolith shards, and giant translucent overhead Zeiss astrolabe rings framing the 4 shrines."},{key:"d",badge:"D",name:"Drowned Cathedral Sanctuary (Open 3D)",origin:"elevated",summary:"Submerged gothic vaults, volumetric cyan god-rays & rotating rose window — stunning paired with Oneiric Mikoshi or Opaline Mirage."}]},{id:"dream_walk_kitchen",index:5,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · The Kitchen (Psychedelic Pilgrimage)",subtitle:"42m winding dreamy approach to the Spouse memory table",description:"Walk the curved causeway with 5 organic-psychedelic 3D filters (Oneiric Mikoshi, Impasto Reverie, Opaline Mirage, Lucid Palimpsest, Velvet Phosphene) + live Split Compare.",defaultVariant:"b",defaultFilter:"impasto_reverie",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Sculpted Eclipse Causeway",origin:"elevated",summary:"Fluted sandstone colonnades, floating lintels pouring golden sand curtains, torn linen banners & detailed kitchen table."},{key:"b",badge:"B",name:"0×A · Twilight Mist Causeway",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Original twilight-indigo mist & condensation silk veils drifting around dark columns while the warm amber kitchen table glows like a fragile ember ahead."},{key:"c",badge:"C",name:"0×A · Astral Glass Causeway",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Starlit aurora dome mirrored in dark obsidian glass, levitating monolith fragments, and colossal celestial astrolabe rings overhead."},{key:"d",badge:"D",name:"Liminal Nocturne Pier (Eerie Fog)",origin:"elevated",summary:"Rain-rippled black reflection water, leaning sodium streetlamps in dense slate fog, floating dark window frames & isolated table."}]},{id:"dream_walk_mirror",index:6,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Steamed Mirror (Psychedelic Pilgrimage)",subtitle:"Aquatic 3D approach with 28 iridescent swimming koi & ocean-caustic mirror",description:"Watch 28 luminous koi paint dreamy persistence trails through the air as you approach the steamed oval brass mirror. Try Opaline Mirage or Lucid Palimpsest!",defaultVariant:"b",defaultFilter:"opaline_mirage",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Submerged Gallery & Shoal",origin:"elevated",summary:"Flooded fluted stone colonnade, rising golden sand/mist, 28 iridescent koi & caustic oval brass mirror."},{key:"b",badge:"B",name:"0×A · Twilight Mist & Koi Shoal",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Deep indigo Dream-Cloud mist with billowing condensation veils and luminous golden-pearl koi circling toward the glowing mirror."},{key:"c",badge:"C",name:"0×A · Astral Mirror Void",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Mirror sea reflecting swirling starlight & overhead astrolabe rings, making the koi shoal look like swimming constellations."},{key:"d",badge:"D",name:"Drowned Cathedral Nave",origin:"elevated",summary:"Towering gothic ribs, volumetric cyan light shafts & rotating rose window framing the mirror."}]},{id:"dream_walk_threshold",index:7,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Wake Threshold (Psychedelic Audit Ascent)",subtitle:"Ascend past Kitchen & Mirror vignettes into the blinding waking doorway",description:"Walk between both surviving memory shrines (test Prune Mirror live!) and climb into the blinding doorway. Try Oneiric Mikoshi or Velvet Phosphene at low Warmth H%!",defaultVariant:"b",defaultFilter:"velvet_phosphene",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Eclipse Ascent · Both Vignettes",origin:"elevated",summary:"Fluted amber ruins, Kitchen Table & Mirror flanking the walkway, rising basalt staircase to the White Door beneath the eclipse."},{key:"b",badge:"B",name:"0×A · Twilight Mist Ascent",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Both warm memory vignettes floating like islands in deep indigo twilight mist before ascending into stark waking light."},{key:"c",badge:"C",name:"0×A · Astral Glass Threshold",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Monumental starlit void & slow-turning celestial astrolabe rings hovering above the threshold stairs and surviving rooms."},{key:"d",badge:"D",name:"Liminal Nocturne Clinical Threshold",origin:"elevated",summary:"Cold fog-wrapped pier with bare lamps fading into darkness as you climb into the blinding exit portal."}]},{id:"dialogue_dream",index:8,group:"dialogue",groupLabel:"III · Conversations & Portraits (0 × A Hybrids)",title:"Dream & Intake Conversations",subtitle:"Original wiped-impasto portraits + Candidate K shader with subtle 0×A polish",description:"Keep our image-based wiped-impasto portraits & Disco Elysium choice plates intact while comparing exact doses of Afterlight’s warm brass & drifting dust/steam.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!0,variants:[{key:"0",badge:"0",name:"Original · Wiped Impasto + Layout A",origin:"original",summary:"Exact live Instance-1419 DreamCanvas (wiped portraits + Candidate K H% shader) with original Layout A ribbon & choices."},{key:"a",badge:"A",name:"Original Portraits + Warm Brass & Motes",origin:"elevated",summary:"Full obsidian-brass ribbon framing + drifting golden dust motes & rising mug steam over our wiped portrait."},{key:"b",badge:"B",name:"0×A · Original Layout + Whisper Motes",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"100% original Layout A chrome, slate-ink wash & Disco Elysium choices, adding ONLY delicate drifting coffee steam & golden motes over the painting."},{key:"c",badge:"C",name:"0×A · Original Portraits + Brass Hairline",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our wiped portraits & Disco Elysium choices paired with Afterlight’s crisp single-pixel burnished-brass warmth bar and soft voice-reactive halo."}]},{id:"sky_optics",index:9,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"3D Observatory Sky · Visual Cues",subtitle:"Blending cold Zeiss astrophotography (0) with Solar Brass optics (A)",description:"Pan and zoom our real 18,000-star OpticsScene sky while comparing 0 (pure cold Zeiss) and A (full Solar Brass) against restrained 0×A brass-hairline hybrids.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Cold Zeiss Astrophotography",origin:"original",summary:"Pitch-black deep-field astrophotography with crisp silver-cyan Zeiss hairlines and reticle."},{key:"a",badge:"A",name:"Solar Brass Lens Accents",origin:"elevated",summary:"Full 180-tick warm burnished-brass rim, golden cardinal notches, and subtle warm optical vignette."},{key:"b",badge:"B",name:"0×A · Zeiss Sky + Brass Cardinal Ticks",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Keeps our cold Zeiss inner reticle & pitch-black cosmos completely untouched, adding warm burnished brass strictly on the 4 cardinal lock ticks & center pip."},{key:"c",badge:"C",name:"0×A · Zeiss Inner + Whisper Outer Brass Ring",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original crisp silver-cyan Zeiss reticle nested cleanly inside a faint low-opacity calibrated brass horizon ring."}]},{id:"hibernation_instruments",index:10,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"Instrument Bezel & Hibernation Cues",subtitle:"Blending Proposal C Zeiss Iris (0) with Solar Brass Progress Rim & Black Hole Hibernation (A)",description:"Compare our Proposal C Zeiss Iris against Solar Brass perimeter progress arcs and a calm Zeiss-tinted Black Hole 5-year hibernation interlude.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Zeiss Iris Stage",origin:"original",summary:"Current ultra-thin silver/amber concentric Zeiss caliper arcs framing the JWST deep field."},{key:"a",badge:"A",name:"Solar Brass Eyepiece + Progress Rim",origin:"elevated",summary:"Full 180-tick graduated brass eyepiece where the outer ring itself illuminates as the lock-progress indicator."},{key:"b",badge:"B",name:"0×A · Zeiss Iris + Brass Progress Arc",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Keeps our ultra-clean Proposal C Zeiss caliper lines while adopting Afterlight’s crisp illuminated outer golden perimeter progress arc."},{key:"c",badge:"C",name:"0×A · Black Hole + Zeiss Cryo Hibernation",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Slowly breathing champagne-silver Black Hole drifting in deep dark behind our understated Zeiss 5-year cryo hibernation readout."}]}],Os="i1419.visualstudio.picks.v2";function Fi(){try{const l=localStorage.getItem(Os);if(!l)return{};const e=JSON.parse(l);return e&&typeof e=="object"?e:{}}catch{return{}}}function ot(l){try{localStorage.setItem(Os,JSON.stringify(l))}catch{}}function ys(l){const e=["# Instance-1419 · Round 2 Visual Direction (0 × A Hybrids & Psychedelic Dream Filters)","",`Exported: ${new Date().toISOString()}`,""];let t=0;for(const s of ke){const i=l[s.id],a=i?.notes&&Object.values(i.notes).some(o=>!!o?.trim());if(!(!i?.pick&&!a&&!i?.preferredFilter)){if(i.pick&&t++,e.push(`## ${String(s.index).padStart(2,"0")}. ${s.title}`),i.preferredFilter){const o=je.find(n=>n.id===i.preferredFilter),r=typeof i.preferredIntensity=="number"?` (${Math.round(i.preferredIntensity*100)}% intensity)`:"";e.push(`- **Preferred Dream Filter:** ${o?.label??i.preferredFilter}${r}`)}for(const o of s.variants){const r=i.pick===o.key,n=i.notes?.[o.key]?.trim();(r||n)&&e.push(`- [${r?"x":" "}] **${o.badge} · ${o.name}**${n?` — ${n}`:""}`)}e.push("")}}return t===0&&e.length<=4&&e.push("_No variants starred or annotated yet._"),e.join(`
`)}function ve(l){return ke.find(e=>e.id===l)??ke[0]}function $t(l,e){const t=e[l.id]?.pick;return t&&l.variants.some(s=>s.key===t)?t:l.defaultVariant}class Wi{ctx=null;masterGain=null;filter=null;lfoGain=null;dreamVoiceGain=null;enabled=!1;isDreamMode=!1;warmth01=.9;isEnabled(){return this.enabled}toggle(){return this.setEnabled(!this.enabled),this.enabled}setEnabled(e){if(this.enabled!==e){if(this.enabled=e,e)this.ensureGraph(),this.ctx?.state==="suspended"&&this.ctx.resume(),this.applyMix();else if(this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(1e-4,t,.35)}}}setMood(e,t){this.isDreamMode=e,this.warmth01=Math.max(0,Math.min(1,t/100)),this.enabled&&this.applyMix()}ensureGraph(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t;const s=t.createGain();s.gain.value=1e-4,this.masterGain=s;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=520,i.Q.value=.85,this.filter=i;const a=t.createDelay(1),o=t.createDelay(1);a.delayTime.value=.31,o.delayTime.value=.47;const r=t.createGain(),n=t.createGain();r.gain.value=.34,n.gain.value=.34;const d=t.createChannelMerger(2);i.connect(s),i.connect(a),i.connect(o),a.connect(r),r.connect(o),o.connect(n),n.connect(a),a.connect(d,0,0),o.connect(d,0,1);const c=t.createGain();c.gain.value=.38,d.connect(c),c.connect(s),s.connect(t.destination);const v=[[73.42,"sine",.28],[73.54,"triangle",.11],[110,"sine",.2],[164.81,"sine",.12]];for(const[S,I,D]of v){const A=t.createOscillator(),E=t.createGain();A.type=I,A.frequency.value=S,E.gain.value=D,A.connect(E),E.connect(i),A.start()}const m=t.createGain();m.gain.value=0,m.connect(i),this.dreamVoiceGain=m;const u=[[185,.14],[277.18,.09],[440,.055]];for(const[S,I]of u){const D=t.createOscillator(),A=t.createGain();D.type="sine",D.frequency.value=S,A.gain.value=I,D.connect(A),A.connect(m),D.start()}const y=t.createOscillator(),C=t.createGain();y.type="sine",y.frequency.value=.09,C.gain.value=140,y.connect(C),C.connect(i.frequency),y.start(),this.lfoGain=C}applyMix(){if(!this.ctx||!this.masterGain||!this.filter||!this.dreamVoiceGain||!this.lfoGain)return;const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(.16,e,.65);const s=(this.isDreamMode?760:420)+this.warmth01*(this.isDreamMode?420:180);this.filter.frequency.setTargetAtTime(s,e,.7),this.lfoGain.gain.setTargetAtTime(this.isDreamMode?210:100,e,.7),this.dreamVoiceGain.gain.setTargetAtTime(this.isDreamMode?.85:.18,e,.9)}dispose(){this.enabled=!1,this.ctx&&(this.ctx.close(),this.ctx=null),this.masterGain=null,this.filter=null,this.lfoGain=null,this.dreamVoiceGain=null}}function Oi(l){const e=new URLSearchParams(l),t={},s=e.get("stage");s&&ke.some(n=>n.id===s)&&(t.stage=s);const i=ke.find(n=>n.id===(t.stage??"title"))??ke[0],a=e.get("variant");a&&i.variants.some(n=>n.key===a)&&(t.variant=a);const o=e.get("filter");if(o&&je.some(n=>n.id===o)&&(t.filter=o),e.has("intensity")){const n=Number(e.get("intensity"));Number.isFinite(n)&&(t.intensity=Math.max(0,Math.min(1,n)))}if(e.has("split")){const n=Number(e.get("split"));Number.isFinite(n)&&n>.01&&n<.99&&(t.split=n)}if(e.has("warmth")){const n=Number(e.get("warmth"));Number.isFinite(n)&&(t.warmth=Math.max(18,Math.min(100,Math.round(n))))}const r=e.get("phase");return r&&Ve.some(n=>n.id===r)&&(t.phase=r),e.get("hud")==="0"&&(t.hudHidden=!0),t}function Bi(l){const e=new URLSearchParams;return e.set("visualstudio","1"),e.set("stage",l.stageId),e.set("variant",l.variant),l.supportsWalk&&!(l.stageId==="dream_hub"&&l.variant==="0")&&(e.set("filter",l.filterId),e.set("intensity",l.intensity.toFixed(2)),l.splitCompareOn&&e.set("split",l.splitX.toFixed(2))),l.supportsOverseerPhase&&e.set("phase",l.overseerPhase),l.supportsWarmth&&l.humanityPct!==90&&e.set("warmth",String(Math.round(l.humanityPct))),`?${e.toString()}`}function Bs(l,e=!1){const t=l[0].index!==null,s=new Set(Object.keys(l[0].attributes)),i=new Set(Object.keys(l[0].morphAttributes)),a={},o={},r=l[0].morphTargetsRelative,n=new Qe;let d=0;for(let c=0;c<l.length;++c){const v=l[c];let m=0;if(t!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in v.attributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(v.attributes[u]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(r!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in v.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(v.morphAttributes[u])}if(e){let u;if(t)u=v.index.count;else if(v.attributes.position!==void 0)u=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;n.addGroup(d,u,c),d+=u}}if(t){let c=0;const v=[];for(let m=0;m<l.length;++m){const u=l[m].index;for(let y=0;y<u.count;++y)v.push(u.getX(y)+c);c+=l[m].attributes.position.count}n.setIndex(v)}for(const c in a){const v=bs(a[c]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;n.setAttribute(c,v)}for(const c in o){const v=o[c][0].length;if(v===0)break;n.morphAttributes=n.morphAttributes||{},n.morphAttributes[c]=[];for(let m=0;m<v;++m){const u=[];for(let C=0;C<o[c].length;++C)u.push(o[c][C][m]);const y=bs(u);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;n.morphAttributes[c].push(y)}}return n}function bs(l){let e,t,s,i=-1,a=0;for(let d=0;d<l.length;++d){const c=l[d];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=c.normalized),s!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*t}const o=new e(a),r=new Xt(o,t,s);let n=0;for(let d=0;d<l.length;++d){const c=l[d];if(c.isInterleavedBufferAttribute){const v=n/t;for(let m=0,u=c.count;m<u;m++)for(let y=0;y<t;y++){const C=c.getComponent(m,y);r.setComponent(m+v,y,C)}}else o.set(c.array,n);n+=c.count*t}return i!==void 0&&(r.gpuType=i),r}const{cos:At,sin:Ye,PI:Hi}=Math,ht=Hi*2;function Vt(l){return new Qe().setAttribute("position",new kt(l,3))}function $i(l,e,t,s){const i=[];for(let a=0;a<e;a++){const o=a*ht/e,r=t*(a%10===0?1:a%5===0?.62:.28);for(const n of[l,l-r])i.push(n*At(o),n*Ye(o),s)}return Vt(i)}function Ae(l,e){const t=l.clone();return s=>l.lerpColors(t,e,s)}function Hs(l){return new ue({uniforms:{tint:l},vertexShader:`varying vec3 n; varying vec2 p;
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
      }`})}function $s(l,{attach:e,additive:t}){const s={power:{value:0},tint:{value:0}};return{beam:e(l,new J(new ie(8,8),new ue({...t,uniforms:s,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p; uniform float power,tint;
      void main(){
        float r=length(p);
        vec3 rays=abs(vec3(p.y,dot(p,vec2(.866,.5)),dot(p,vec2(.866,-.5))));
        float spike=dot(exp(-rays*62.),vec3(1.,.51,.51))*exp(-r*1.6);
        float light=exp(-r*3.3)+spike+.27*exp(-abs(p.y)*158.-r*.89);
        vec3 hue=mix(vec3(1.,.48,.13),vec3(.31,.77,1.),tint);
        gl_FragColor=vec4((light*hue+vec3(1.7*exp(-r*14.)))*power,1.-smoothstep(3.,4.,r));
      }`}))),u:s}}function Gi(l,e){const{attach:t,additive:s,casting:i,ring:a,vernier:o,cyan:r}=e,n=t(l,new K),d=t(n,new K),{beam:c,u:v}=$s(n,e),m=Hs(v.tint),u=new Ke({...s,color:16761711,opacity:.63}),y=new ui({...s,color:16760426,opacity:.42,dashSize:.071,gapSize:.067}),C=new jt({...s,color:16757858,opacity:.34}),S=[Ae(C.color,r),Ae(u.color,r),Ae(y.color,r)],I=[];for(let E=0;E<8;E++){const W=E*ht/8;for(const z of[-3.6,3.6])I.push(.86*At(W),.86*Ye(W),z)}t(d,new Et(Vt(I),y)).computeLineDistances();const D=[1.18,1.77,2.4].map((E,W)=>{const z=t(d,new K),V=.39+W*.12,B=8+4*W;i(z,m,B,E-.035,E+.035,2*V,ht/B-.051,.009,0,!1);for(const k of[-1,1])i(z,m,B/2,E-.095,E+.079,.091,.065,.012,0,!1).position.z=k*V,a(z,E-.047,.012,u).position.z=k*(V+.069);const Z=o(z,E+.23,B*15,.137,V);S.push(Ae(Z.material.color,r)),a(z,E+.27,.019,m).position.z=V;const T=[];for(let k=0;k<B*3;k++)for(const O of[-1,1])for(let $=0;$<8;$++)for(const N of[$/8,($+1)/8]){const ge=(k+N*O*2)*ht/(B*3);T.push(E*At(ge),E*Ye(ge),V*(2*N-1))}return t(z,new Et(Vt(T),C)),{cage:z,speed:[.21,-.14,.09][W]}});t(n,new J(new Le(.43,64,40),new ue({uniforms:v,vertexShader:`varying vec3 n;
      void main(){n=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n; uniform float tint,power;
      void main(){
        float r=length(n.xy), rim=pow(r,12.);
        vec3 hue=mix(vec3(1.,.51,.12),vec3(.31,.82,1.),tint);
        vec3 c=hue*(.045+rim+1.6*exp(-r*4.))+vec3(1.7*exp(-r*r*27.));
        gl_FragColor=vec4(c*power,1.);
      }`})));const A=a(d,.69,.012,u.clone());return c.position.z=.44,S.push(Ae(A.material.color,r)),{root:n,update({t:E,age:W,voiceLevel:z,az:V,el:B},Z){S.forEach(O=>O(Z)),d.rotation.set(B,V-1.05+.06*Ye(.31*E),.4,"ZXY");const T=$e.smoothstep(W,0,2.5);D.forEach(({cage:O,speed:$},N)=>{O.position.z=(1-N)*2.56*T,O.rotation.z=E*$});const k=.5+.5*Ye(2.4*E);A.scale.setScalar(1+.07*k+.16*z),A.material.opacity=.24+.18*k+.5*z,v.tint.value=Z,v.power.value=.96+.16*k+.44*z}}}function qi(){const l=new Zt;return l.absarc(-4.2,0,4.2,-.21,1.18,!1),l.absarc(-4.2,0,6.5,1.18,-.21,!0),l.closePath(),new Yt(l,{depth:.018,bevelSize:.019,bevelThickness:.012,bevelSegments:3,curveSegments:32}).applyMatrix4(new et().makeShear(0,-.024,0,.026,0,0))}function Ni(l,e){const{attach:t,casting:s,ring:i,vernier:a,cyan:o}=e,r=t(l,new K),n=t(r,new K,0,0,.31);r.position.z=5.8,r.scale.setScalar(.51);const{beam:d,u:c}=$s(r,e);d.position.z=-.25;const v={tint:c.tint,flash:{value:0}},m=Hs(v.tint),u=new Je({color:3750206,metalness:.63,roughness:.42});t(n,new J(new Ts(3.21,32,192),new ue({uniforms:v,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p; uniform float tint,flash;
      void main(){
        float r=length(p), d=max(0.,r-3.98);
        float glint=pow(abs(dot(p/r,vec2(.92,.39))),6.);
        float ridges=pow(.5+.5*cos(d*58.),4.);
        vec3 hue=mix(vec3(.91,.59,.3),vec3(.47,.81,1.),tint);
        vec3 light=hue*(.04+glint*.13+flash*.05)*(.51+.49*ridges)*exp(-1.6*d);
        gl_FragColor=vec4(vec3(.014,.017,.03)+light,1.);
      }`}))),s(n,u,12,3.23,3.97,.059,.019,.011,0,!1),s(n,m,12,3.25,3.36,.083,.032,.012,0,!1),i(n,3.19,.021,m),i(n,3.83,.029,m).position.z=.055;const y=Ae(a(n,3.76,480,.31,.06).material.color,o),C=qi(),S=new ue({uniforms:v,vertexShader:`varying vec2 p,q; varying float bevel;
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
      }`}),I=Array.from({length:12},()=>t(r,new J(C,S)));return{root:r,update({age:D,t:A,voiceLevel:E},W){const z=$e.smootherstep(D,0,3),V=(z-.41)/.23,B=Math.exp(-V*V);y(W),v.tint.value=W,v.flash.value=.68*B,c.power.value=(.21+2.1*B+.06*Ye(1.9*A)+.11*E)*z,n.rotation.z=-.18*z,I.forEach((Z,T)=>{const k=ht*T/I.length+.69*z,O=.045+2.39*z;Z.rotation.z=k,Z.position.set(O*At(k),O*Ye(k),0)})}}}const{sin:Re,cos:ts,PI:_t}=Math,pt=2*_t,xt=$e.smoothstep,Ut=(l=0)=>$e.clamp(l,0,1),ws=new Ce(7329462),lt=new Ce(8835826),Be={transparent:!0,depthWrite:!1,blending:Cs,toneMapped:!1};function Gs(){let l=1419;return()=>(l=1664525*l+1013904223>>>0)/4294967296}function H(l,e,t=0,s=0,i=0){return l.add(e),e.position.set(t,s,i),e}function vt(l){return()=>{const e=new Set;l.traverse(t=>{if(t instanceof J||t instanceof Kt||t instanceof Ze||t instanceof Jt){e.add(t.geometry).add(t.material);for(const s of Object.values(t.material))s instanceof gi&&e.add(s)}}),e.forEach(t=>t.dispose()),l.removeFromParent().clear()}}const ut=`float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`,ss=`varying vec3 local,N,V;
  void main(){
    local=normal; N=normalMatrix*normal;
    vec4 q=modelViewMatrix*vec4(position,1.); V=-q.xyz;
    gl_Position=projectionMatrix*q;
  }`,Gt=`varying vec2 p;
  void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function Vi(){const l={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},e=new J(new ie(2,2),new ue({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${ut} varying vec2 p; uniform float time,cold,exposure,warmth;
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
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,dispose:vt(e),update({t,cold:s,exposure:i=1,warmthBoost:a=0}){l.time.value=t,l.cold.value=s,l.exposure.value=Math.max(0,i),l.warmth.value=a}}}function It(){const l=document.createElement("canvas");l.width=l.height=128;const e=l.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);[1,.52,.23,.115,.055,.025,.009,0].forEach((a,o)=>t.addColorStop(o/7,`rgba(255,255,255,${a})`)),e.fillStyle=t,e.fillRect(0,0,128,128);const s=new Tt(l),i=new ie(1,1);return(a,o,r=16756306,n=1)=>{const d=H(a,new Jt(new bi({...Be,color:r,map:s,opacity:n})));return d.geometry=i,d.scale.setScalar(o),d}}function qs(l,e,t,s,i){const a=new yi(e,s,t),o=H(l,new Kt(new Qe().setFromPoints(a.getPoints(96)),new jt({...Be,color:16759925,opacity:.46}))),r=It()(l,.87,16768919),n=H(r,new J(new Le(.038,16,12),new Ke({color:16777196}))),d=Ae(o.material.color,i),c=Ae(r.material.color,i),v=Ae(n.material.color,i);return(m,u,y)=>{d(y),c(y),v(.72*y),a.getPoint(.5-.5*ts(m),r.position),o.material.opacity=.33+.28*u,r.scale.setScalar(.78+.45*u)}}function is(){return{time:{value:0},power:{value:1},zeiss:{value:0},composite:{value:!1}}}const Mt={...Be,premultipliedAlpha:!0},Pt=`uniform bool composite;
  vec4 lightLayer(vec3 rgb,float opacity){
    if(!composite) return vec4(min(rgb,vec3(1.))*opacity,opacity*opacity);
    vec3 c=rgb*opacity;
    return vec4(c,min(1.,max(c.r,max(c.g,c.b))));
  }`;function Ns(l,e,t,s,i){const a=Gs(),o=new Float32Array(t*3);for(let d=0;d<o.length;d+=3)o[d]=s+i*a()**1.65,o[d+1]=pt*a(),o[d+2]=(a()-.5)*(.055+.85*a()**5);const r=new Qe().setAttribute("position",new Xt(o,3)),n=H(l,new Ze(r,new ue({...Mt,uniforms:e,vertexShader:`uniform float time,power,zeiss; varying vec3 heat; void main(){
        float r=position.x,a=position.y+time*1.73*pow(r,-1.5);
        float s=fract(position.y*743.71);
        vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),position.z,1.);
        vec3 ember=mix(vec3(.96,.24,.046),vec3(1.,.86,.52),s*s);
        heat=mix(ember,mix(vec3(.36,.58,.82),vec3(.87,.95,1.),s*s),zeiss)*power*(.36-.17*cos(a))*(.25+.75*s);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((1.35+2.42*s*s)*length(modelViewMatrix[0].xyz)*15./(-v.z),1.,7.);
      }`,fragmentShader:`${Pt} varying vec3 heat;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=lightLayer(heat,max(0.,exp(-5.*dot(q,q))-.007)); }`})));return n.frustumCulled=!1,n}function Ui(){const l=new K,e=H(l,new K),t=H(e,new K),s={...is(),tilt:{value:0},relayTint:{value:0},relayColor:{value:ws.clone().convertLinearToSRGB()}},i=`uniform float zeiss,relayTint; uniform vec3 relayColor;
    vec3 tone(vec3 warm,vec3 ice){return mix(mix(warm,ice,zeiss),relayColor,relayTint);}`,a=H(t,new J(new Le(1.5,160,96),new ue({uniforms:s,vertexShader:ss,fragmentShader:`${i} varying vec3 N,V; uniform float power; uniform bool composite;
      void main(){
        if(composite){gl_FragColor=vec4(0.,0.,0.,1.);return;}
        vec3 n=normalize(N); float limb=1.-clamp(dot(n,normalize(V)),0.,1.);
        float arc=pow(max(0.,dot(n.xy,vec2(-.8,.6))),22.);
        gl_FragColor=vec4(power*(tone(vec3(1.,.32,.04),vec3(1.,.73,.41))*pow(limb,12.)+arc*vec3(.62,.87,1.)*pow(limb,7.)),1.);
      }`}))),o=H(t,new J(new ie(12,12),new ue({...Mt,uniforms:s,vertexShader:Gt,fragmentShader:`${ut}${i}${Pt}
      varying vec2 p; uniform float time,power,tilt;
      void main(){
        vec2 q=p/1.5; float r=length(q),x=max(0.,r-1.005); vec2 dir=q/max(r,.001);
        float f=cloud(dir*24.+r*1.7-time*.11)*.72+.28*grain(dir*142.+r*6.-time*.23);
        float gain=.82-.45*dir.x;
        vec3 pearl=mix(vec3(.94,.71,.46),vec3(.42,.64,.86),smoothstep(.0,.48,x));
        vec3 c=tone(vec3(.94,.27,.055),pearl)*gain*(f*f*exp(-x*3.1/(.4+f))+.42*exp(-x*14.));
        c+=tone(vec3(1.,.67,.27),vec3(1.,.84,.57))*exp(-x*81.)*(.72+f);
        c+=vec3(.87,1.14,1.37)*pow(max(0.,dot(dir,vec2(-.8,.6))),32.)*exp(-x*35.);
        float upper=smoothstep(-.2,.2,dir.y);
        float stretch=mix(1.19,1.43,upper)+tilt*dir.y*.34;
        float b=length(q/vec2(1.69,stretch))-1.;
        float streak=grain(vec2(b*116.,dir.x*3.+time*.17))+.42*grain(vec2(b*263.,dir.x*5.-time*.23));
        float arch=exp(-abs(b)*9.)*(.13+streak*streak)+.73*exp(-abs(b+.064)*140.);
        c+=tone(vec3(1.,.48,.15),vec3(.60,.81,1.))*arch*gain*(.39+.61*upper)*smoothstep(.05,.46,abs(dir.y));
        gl_FragColor=lightLayer(c*power*(1.-smoothstep(2.6,3.98,r)),1.);
      }`}))),r=H(t,new K);H(r,new J(new ie(11,11),new ue({...Mt,uniforms:s,side:ct,forceSinglePass:!0,vertexShader:Gt,fragmentShader:`${ut}${Pt} varying vec2 p; uniform float time,power,zeiss;
      void main(){
        float r=length(p),a=time*1.73*pow(max(1.,r),-1.5); vec2 d=p/max(.01,r);
        vec2 flow=mat2(cos(a),-sin(a),sin(a),cos(a))*d;
        float k=r+.043*grain(flow*6.+r*2.);
        float fil=grain(vec2(k*24.,flow.y*4.))+.55*grain(vec2(k*81.,flow.x*5.));
        float band=smoothstep(1.83,2.01,r)*(1.-smoothstep(2.1,5.46,r));
        float doppler=1.-.59*d.x;
        float intensity=band*(.077+.53*fil*fil*fil)+.59*exp(-36.*abs(k-2.06));
        vec3 c=mix(vec3(.68,.21,.066),vec3(1.,.68,.29),clamp(intensity*.7+.23*doppler,0.,1.));
        vec3 ice=mix(vec3(1.,.79,.52),vec3(.49,.69,.88),smoothstep(2.,4.5,r));
        gl_FragColor=lightLayer(mix(c,ice,zeiss)*intensity*doppler*power,1.);
      }`}))),Ns(r,s,18e3,1.86,3.53);const n=H(e,new K,2.08,1.19,.26),d={...s,relayTint:{value:0}},c=H(n,new J(a.geometry,a.material.clone())),v=H(n,new J(o.geometry,o.material.clone()));c.material.uniforms=v.material.uniforms=d,n.scale.setScalar(.32);const m=H(e,new K),u=qs(m,new oe(-.14,.72,.9),new oe(1.68,1.45,.5),new oe(.55,1.76,1),ws),y=H(l,new J(new ie(3,3),new ue({...Mt,depthTest:!1,uniforms:{fade:{value:1},composite:s.composite},vertexShader:Gt,fragmentShader:`${Pt} varying vec2 p; uniform float fade; void main(){
        float r=length(p);
        float glow=2.3*exp(-1400.*r*r)+.49*exp(-7.*r)+exp(-124.*abs(p.y)-3.9*abs(p.x));
        gl_FragColor=lightLayer(vec3(1.,.81,.49)*glow,fade*(composite?1.-smoothstep(1.,1.49,r):1.));
      }`})));return{root:l,dispose:vt(l),update({t:C,mode:S,voiceLevel:I,az:D,el:A,bloomProgress:E,hiddenByMap:W,reducedMotion:z,zeissTint:V,relayMintTint:B,transparentComposite:Z=!1}){const T=S==="hibernation",k=S==="radio",O=xt(E,.15,1),$=z?0:C*(T?.095:1),N=(k?-.21:.17)+D;return l.visible=!W,e.visible=O>0,e.scale.setScalar(Math.max(.001,O)*(T?.62:1)),t.scale.setScalar(k?.76:1),t.position.set(k?-.72:0,k?-.36:0,0),d.relayTint.value=k?Ut(B):0,s.zeiss.value=Ut(V)*(1-d.relayTint.value),s.composite.value=a.material.transparent=c.material.transparent=Z,a.renderOrder=c.renderOrder=Z?1:0,s.time.value=$,s.power.value=xt(E,.15,.41)*(T?.55:1+.43*I),s.tilt.value=.143+.034*Re($*.17)-.094*Math.tanh(A*3),r.rotation.set(_t/2+s.tilt.value,0,N,"ZXY"),o.rotation.z=N,n.visible=m.visible=k,u($*1.8,I,d.relayTint.value),y.visible=E<.43,y.material.uniforms.fade.value=1-xt(E,.16,.43),{skyExposure:W?1:xt(E,.15,.94)}}}}function Fe(l,e,t,s){return H(l,new J(new Qt(e,t,8,192),s))}function mt(l,e,t,s,i=0){const a=$i(e,t,s,i);return H(l,new Et(a,new jt({...Be,color:16764295,opacity:.8})))}function Xi(){const l=document.createElement("canvas"),e=Gs();l.width=l.height=1024;const t=l.getContext("2d");t.fillStyle="#d1c9ba",t.fillRect(0,0,1024,1024);for(let i=0;i<65536;i++)t.fillStyle=e()<.48?"#32211627":"#fff8db43",t.fillRect(e()*1024,e()*1072-48,.3+e(),e()**4*120);const s=new Tt(l);return s.wrapS=s.wrapT=Is,s.anisotropy=4,(i,a,o=.68)=>new Je({color:i,roughness:a,metalness:o,map:s,roughnessMap:s,bumpMap:s,bumpScale:.024})}function Oe(l,e,t,s,i,a,o,r,n=0,d=!0){const c=[];for(let u=0;u<t;u++){const y=new Zt,C=n+pt*u/t+o/2,S=pt/t-o,I=Math.min(o*.22,S*.13);y.absarc(0,0,i,C,C+S,!1),y.absarc(0,0,s,C+S-I,C+I,!0),y.closePath();const D=new Yt(y,{depth:a,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:Math.max(2,Math.ceil(S*16))}).translate(0,0,-a/2),A=D.index?D.toNonIndexed():D;A!==D&&D.dispose(),A.hasAttribute("normal")||A.computeVertexNormals();const E=A.getAttribute("position"),W=new Xt(new Float32Array(E.count*2),2);for(let z=0;z<E.count;z++){const V=E.getX(z),B=E.getY(z);W.setXY(z,Math.hypot(V,B)*.68+E.getZ(z)*.42,Math.atan2(B,V)*5/pt)}c.push(A.setAttribute("uv",W))}const v=Bs(c);if(c.forEach(u=>u.dispose()),!v)throw new Error("Incompatible probe casting geometry");const m=H(l,new J(v,e));return m.receiveShadow=m.castShadow=d,m}function ji(){const l=new K,e=H(l,new K),t=H(l,new K),s=H(l,new K),i=Xi(),a=It(),o=is(),r=i(3419692,.73,.36),n=i(12088641,.47),d=i(16764041,.36),c=new Ke({color:16763504,toneMapped:!1});Oe(e,r,3,2.49,3.43,.52,.13,.036),Oe(e,n,3,2.56,3.34,.61,.15,.022),Oe(e,d,3,3.06,3.33,.67,.16,.014),Oe(e,r,3,2.73,2.99,.66,.16,.009),Oe(e,n,3,2.63,3.71,.35,pt/3-.064,.012,_t/3),mt(e,2.974,540,.223,.346),Fe(e,2.435,.014,c),Fe(e,3.78,.012,d);for(const[C,S,I]of[[t,1.92,6],[s,1.44,9]])Oe(C,r,I,S,S+.29,.32,.06,.016),Oe(C,d,I,S,S+.082,.36,.083,.009),Oe(C,n,I*3,S+.12,S+.27,.347,.018,.006),mt(C,S+.26,I*40,.14,.185),Fe(C,S-.044,.011,c);const v=H(l,new J(new Le(1.24,96,64),new ue({uniforms:o,vertexShader:ss,fragmentShader:`${ut}
      varying vec3 N,V; uniform float time,power;
      void main(){
        vec3 n=normalize(N); vec2 p=n.xy+vec2(.09,0.);
        float r=length(p),d=abs(r-.55),f=cloud(p*12.-time*.23);
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        float fire=.014/(d+.009)+smoothstep(.54,.56,r)*exp(-d*6.)*f*f*2.;
        vec3 c=vec3(1.,.51,.13)*(fire*(.47+f)+pow(rim,3.)+.31*exp(-abs(r-.72)*180.));
        gl_FragColor=vec4(vec3(.012,.009,.017)+power*c,1.);
      }`}))),m=a(l,1,16768144),u=H(l,new As(16753749,17,5)),y=new mi;return Ns(l,o,2800,1.32,3.08).rotation.x=.84,{root:l,dispose:vt(l),update({t:C,mode:S,voiceLevel:I,az:D,el:A,yawOffset:E,pitchOffset:W,spread:z,openAmount:V,reducedMotion:B}){const Z=S==="hibernation",T=B?0:C*(Z?.16:1),k=S==="radio";l.rotation.set(A+W-(k?.34:0),D+E+(k?1.3:0),k?.37:-.42,"YXZ"),l.scale.setScalar(Z?.68:1),e.rotation.z=.27+T*.031,t.rotation.set(.41+.16*Re(T*.21),.63,-.087*T),s.rotation.set(-.35,.28*ts(T*.3),T*.16),e.position.z=-z,t.position.z=z*.61,s.position.z=z*1.58,t.scale.setScalar(1+.14*V),s.scale.setScalar(1+.21*V),v.scale.setScalar(1+.19*V),o.time.value=T,o.power.value=Z?.53:1+.59*I,u.intensity=17*o.power.value,m.position.set(-.65,0,1.21).multiplyScalar(v.scale.x).applyQuaternion(y.copy(l.quaternion).invert()),m.scale.set(4.4,.073,1),m.material.opacity=.76*o.power.value}}}function Vs(l,e,t){H(l,new Ze(new Qe().setFromPoints(e),new ue({...Be,uniforms:{tint:{value:new Ce(t)}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=170./gl_Position.w;}",fragmentShader:`uniform vec3 tint; void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(tint,exp(-125.*r*r)+.49*exp(-19.*r*r));}`})))}const Us=()=>new Je({color:15313500,metalness:.64,roughness:.33});function Zi(){const l=new K,e=Us(),t=It(),s=is(),i=H(l,new J(new Le(1.91,128,80),new ue({uniforms:s,vertexShader:ss,fragmentShader:`${ut}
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
      }`}))),a=H(l,i.clone(),3.38,-.43,1.2);a.scale.setScalar(.41),Fe(a,2.45,.046,e).rotation.x=1.09;const o=Array.from({length:47},(n,d)=>new oe().setFromSphericalCoords(1.944,Math.acos(1-(2*d+1)/47),d*2.39996));Vs(i,o,11336447);const r=Array.from({length:4},(n,d)=>{const c=H(l,new K),v=2.23+d*.398;Fe(c,v,d%2?.024:.05,e),Fe(c,v-.09,.009,e),mt(c,v+.08,360,.205);const m=H(c,new J(new Le(.094,20,12),e),v);return t(m,1.04,d%2?16758112:8578815),c});return{root:l,dispose:vt(l),update({t:n,mode:d,voiceLevel:c,az:v,el:m,expand:u,hiddenByMap:y,reducedMotion:C}){const S=d==="radio",I=d==="hibernation",D=C?0:n*(I?.16:1);l.visible=!y,l.scale.setScalar(I?.68:S?.81:.95),l.rotation.set(m+.17,v+.19,.45,"ZXY"),s.power.value=1+.6*c,i.rotation.y=D*.082,i.scale.setScalar(1-.42*u),a.visible=S,a.rotation.y=-.14*D,r.forEach((A,E)=>{A.rotation.set(.44+1.04*E+.21*Re(D*.23+E),E*.55+D*.05,D*(E%2?-.14:.09)+E*1.8,"YXZ"),A.position.z=(E-1.5)*u*.78})}}}const xs={attach:H,additive:Be,casting:Oe,ring:Fe,vernier:mt,cyan:lt};function Yi(){const l=new K,e=H(l,new K),t=H(l,new K),s=H(l,new K),i=H(l,new K),a=It(),o=Us(),r=Gi(l,xs),n=Ni(l,xs),d=new Ke({...Be,color:16759408,opacity:.63});function c(k,O,$,N=16773051,ge=16749113){const re=H(k,new J(new Le(O,32,20),new Ke({color:N})),$);return a(re,O*18,ge),re}const v=Ae(mt(e,4.52,420,.427).material.color,lt),m=Ae(d.color,lt);for(const k of[3.99,4.065,4.56,4.62])Fe(e,k,.006,d);const u=H(e,new K);H(u,new J(new _s(1.05,.016,.023),d),4.07),c(u,.065,4.33),e.traverse(k=>{k.renderOrder=8,(k instanceof J||k instanceof Kt||k instanceof Jt)&&(k.material.depthTest=!1)});const y=new Ke({...Be,color:16761978,opacity:.53});c(t,.262,-1.17),c(t,.204,1.19,16766608);const S=[[-1.17,.58],[-1.17,.94],[-1.17,1.28],[1.19,.72],[1.19,1.15],[0,2.86],[0,3.53]].map(([k,O],$)=>{const N=Fe(t,O,.007,y);return N.position.x=k,N.rotation.x=.78+.13*Re($),N.scale.y=.87,N}),I=c(S[1],.071,0,8908287,3715071),D=new vi(3.88,3),A=new Ce(1,.51,.18),E=Ae(A,lt.clone().convertLinearToSRGB());H(s,new Et(new fi(D),new ue({...Be,uniforms:{tint:{value:A}},vertexShader:`varying float depth; void main(){
        depth=.5+.5*(normalMatrix*normalize(position)).z;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying float depth; uniform vec3 tint;
      void main(){gl_FragColor=vec4(tint,.055+.31*depth*depth);}`})));const W=new Map,z=D.getAttribute("position");for(let k=0;k<z.count;k++){const O=new oe().fromBufferAttribute(z,k);W.set(O.toArray().map($=>Math.round($*1e3)).join(),O)}D.dispose(),Vs(s,[...W.values()],16770730);const V=new oe(-2.39,-.9,0),B=new oe(2.39,.9,0),Z=qs(i,V,B,new oe,lt),T=[V,B].flatMap(k=>{const O=H(i,new K,k.x,k.y);return c(O,.128,0),[.32,.47,.55,.81].map($=>Fe(O,$,.029,o))});return{root:l,dispose:vt(l),update(k){const{shot:O,t:$,age:N,az:ge,el:re,voiceLevel:_e}=k,Se=Ut(k.zeissTint);return r.root.visible=O==="hull",n.root.visible=O==="aperture",r.root.visible&&r.update(k,Se),n.root.visible&&n.update(k,Se),v(Se),m(Se),E(Se),e.visible=O==="clock",i.visible=O==="pair",s.visible=O==="net",t.visible=s.visible||O==="home",u.rotation.z=_t/2-N*.43,e.rotation.set(.075*Re(re),.12*Re(ge),-.018*$),t.rotation.set(re+.12,ge+.32*Re($*.21),.23),I.position.set(.94*ts($*.63),.94*Re($*.63),0),s.rotation.set(re+.28,ge+$*.086,$*.041),i.rotation.set(re+.1*Re($*.42),ge+.28*Re($*.27),0),T.forEach((Ge,ze)=>Ge.rotation.set($*(ze%2?-.29:.34)+ze,.3+.28*(ze%4),$*.16)),Z(N*2.42,_e,Se),{hidesPrimarySubject:t.visible||i.visible||r.root.visible}}}}const ks={point_bloom:{shot:"none",zoom:1.05,yaw:-.58,pitch:-.24,spread:0,open:0,bloom:.95},exploded_hull:{shot:"hull",zoom:1.24,yaw:1.08,pitch:-.14,spread:1.18,open:0,bloom:1},clock_dial:{shot:"clock",zoom:.88,yaw:.24,pitch:-.12,spread:0,open:0,bloom:1},sol_centauri:{shot:"home",zoom:1.04,yaw:0,pitch:0,spread:0,open:0,bloom:1},survey_net:{shot:"net",zoom:.98,yaw:0,pitch:0,spread:0,open:0,bloom:1},pair_link:{shot:"pair",zoom:1.14,yaw:0,pitch:0,spread:0,open:0,bloom:1},aperture_open:{shot:"aperture",zoom:1.32,yaw:0,pitch:0,spread:.28,open:.85,bloom:1}};class Ki{container;renderer;scene=new dt;camera=new es(34,16/9,.2,120);keyLight;lastW=0;lastH=0;lastDpr=0;backdrop;firstSignal;bronzeProbe;orrery;diagrams;config={subject:"first_signal",mode:"title",transparentBg:!1,phase:"point_bloom",frameAlignment:"right",zeissTint:0,relayMintTint:0};voicePulseEnabled=!0;phaseStartedAt=0;bloomFromPoint=!1;dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;curSpread=0;curOpen=0;curYaw=-.58;curPitch=-.24;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};constructor(e){this.container=e,this.renderer=new Ds({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=wi,this.renderer.toneMapping=Ls,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.add(new zs(16772825,5659768,.92)),this.keyLight=new St(16772041,4.4),this.keyLight.position.set(4,6,4.5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.scene.add(this.keyLight);const t=new St(16760954,6.4);t.position.set(-5,1.2,-4),this.scene.add(t);const s=new St(16751690,2.6);s.position.set(3,-2.2,-4),this.scene.add(s),this.backdrop=Vi(),this.firstSignal=Ui(),this.bronzeProbe=ji(),this.orrery=Zi(),this.diagrams=Yi(),this.scene.add(this.backdrop.mesh,this.firstSignal.root,this.bronzeProbe.root,this.orrery.root,this.diagrams.root),this.bindEvents(),this.resize()}configure(e,t=!1){const s=e.phase!==this.config.phase||e.subject!==this.config.subject;this.config={...e},(s||t)&&(this.phaseStartedAt=this.elapsed,this.bloomFromPoint=t),this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!e.transparentBg,this.renderer.setClearColor(0,e.transparentBg?0:1)}replayColdStartBloom(){this.phaseStartedAt=this.elapsed,this.bloomFromPoint=!0}setOrbit(e,t){this.turn=e,this.tilt=t}setVoicePulseEnabled(e){this.voicePulseEnabled=e}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const e=this.elapsed,t=Math.max(0,Math.sin(e*1.15)*.65+.35),s=.5+.5*Math.sin(e*9.4+Math.sin(e*3.1)*1.4);return t*s*.78}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.dragging=!1))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),i=Math.min(window.devicePixelRatio||1,2);t===this.lastW&&s===this.lastH&&i===this.lastDpr||(this.lastW=t,this.lastH=s,this.lastDpr=i,this.renderer.setSize(t,s,!1),this.renderer.setPixelRatio(i),this.camera.aspect=t/s,this.camera.updateProjectionMatrix())}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active||(this.mouseX=e.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=e.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const t=e.clientX-this.dragLastX,s=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.turn+=t*.0075,this.tilt+=s*.0075}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const s=1-Math.exp(-5*t);this.az+=(this.turn+this.mouseX*.16-this.az)*s,this.el+=(this.tilt+this.mouseY*.12-this.el)*s;const{subject:i,mode:a,phase:o="point_bloom",frameAlignment:r="right",zeissTint:n=0,relayMintTint:d=0,transparentBg:c=!1}=this.config,v=a==="wake"?ks[o]:ks.point_bloom,m=Math.max(0,this.elapsed-this.phaseStartedAt),u=this.getSimulatedVoiceLevel(),y=a==="hibernation"?.72:a==="radio"?.94:a==="wake"?v.zoom:i==="first_signal"?1.04:.98;this.curZoom+=(y-this.curZoom)*s,this.curSpread+=((a==="wake"?v.spread:0)-this.curSpread)*s,this.curOpen+=((a==="wake"?v.open:0)-this.curOpen)*s,this.curYaw+=((a==="wake"?v.yaw:-.58)-this.curYaw)*s,this.curPitch+=((a==="wake"?v.pitch:-.24)-this.curPitch)*s,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const C=r==="left"?.37:r==="right"?-.4:0;this.camera.projectionMatrix.elements[8]=C;const S=a==="wake"?v.shot:"none",D=this.diagrams.update({shot:S,t:this.elapsed,age:m,az:this.az,el:this.el,voiceLevel:u,zeissTint:n}).hidesPrimarySubject;this.firstSignal.root.visible=i==="first_signal",this.bronzeProbe.root.visible=i==="bronze_probe"&&!D,this.orrery.root.visible=i==="orrery";let A=1;if(i==="first_signal"){const E=this.bloomFromPoint?Math.min(1,m<1.1?.01:(m-1.1)/4.2):1;A=this.firstSignal.update({t:this.elapsed,mode:a,bloomProgress:E,voiceLevel:u,az:this.az,el:this.el,hiddenByMap:D,reducedMotion:!1,zeissTint:n,relayMintTint:d,transparentComposite:c}).skyExposure}else i==="bronze_probe"?this.bronzeProbe.update({t:this.elapsed,mode:a,voiceLevel:u,az:this.az,el:this.el,yawOffset:this.curYaw,pitchOffset:this.curPitch,spread:this.curSpread,openAmount:this.curOpen,reducedMotion:!1}):this.orrery.update({t:this.elapsed,mode:a,voiceLevel:u,az:this.az,el:this.el,expand:this.curSpread,hiddenByMap:D,reducedMotion:!1});this.backdrop.mesh.visible&&this.backdrop.update({t:this.elapsed,cold:i==="orrery"?1:n*.72,exposure:a==="hibernation"?.42:A,warmthBoost:i==="bronze_probe"?.25:0}),this.renderer.render(this.scene,this.camera)};dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.keyLight.dispose(),this.backdrop.dispose(),this.firstSignal.dispose(),this.bronzeProbe.dispose(),this.orrery.dispose(),this.diagrams.dispose(),this.renderer.dispose(),e.remove()}}function Ss(){return`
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
  `}class Dt extends J{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new es;const s=this,i=t.color!==void 0?new Ce(t.color):new Ce(8355711),a=t.textureWidth||512,o=t.textureHeight||512,r=t.clipBias||0,n=t.shader||Dt.ReflectorShader,d=t.multisample!==void 0?t.multisample:4,c=new xi,v=new oe,m=new oe,u=new oe,y=new et,C=new oe(0,0,-1),S=new us,I=new oe,D=new oe,A=new us,E=new et,W=this.camera,z=new Nt(a,o,{samples:d,type:Rs}),V=new ue({name:n.name!==void 0?n.name:"unspecified",uniforms:ki.clone(n.uniforms),fragmentShader:n.fragmentShader,vertexShader:n.vertexShader});V.uniforms.tDiffuse.value=z.texture,V.uniforms.color.value=i,V.uniforms.textureMatrix.value=E,this.material=V,this.onBeforeRender=function(B,Z,T){if(m.setFromMatrixPosition(s.matrixWorld),u.setFromMatrixPosition(T.matrixWorld),y.extractRotation(s.matrixWorld),v.set(0,0,1),v.applyMatrix4(y),I.subVectors(m,u),I.dot(v)>0)return;I.reflect(v).negate(),I.add(m),y.extractRotation(T.matrixWorld),C.set(0,0,-1),C.applyMatrix4(y),C.add(u),D.subVectors(m,C),D.reflect(v).negate(),D.add(m),W.position.copy(I),W.up.set(0,1,0),W.up.applyMatrix4(y),W.up.reflect(v),W.lookAt(D),W.far=T.far,W.updateMatrixWorld(),W.projectionMatrix.copy(T.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(W.projectionMatrix),E.multiply(W.matrixWorldInverse),E.multiply(s.matrixWorld),c.setFromNormalAndCoplanarPoint(v,m),c.applyMatrix4(W.matrixWorldInverse),S.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const k=W.projectionMatrix;A.x=(Math.sign(S.x)+k.elements[8])/k.elements[0],A.y=(Math.sign(S.y)+k.elements[9])/k.elements[5],A.z=-1,A.w=(1+k.elements[10])/k.elements[14],S.multiplyScalar(2/S.dot(A)),k.elements[2]=S.x,k.elements[6]=S.y,k.elements[10]=S.z+1-r,k.elements[14]=S.w,s.visible=!1;const O=B.getRenderTarget(),$=B.xr.enabled,N=B.shadowMap.autoUpdate;B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(z),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(Z,W),B.xr.enabled=$,B.shadowMap.autoUpdate=N,B.setRenderTarget(O);const ge=T.viewport;ge!==void 0&&B.state.viewport(ge),s.visible=!0},this.getRenderTarget=function(){return z},this.dispose=function(){z.dispose(),s.material.dispose()}}}Dt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const rt=new oe;function Te(l,e,t,s,i,a){const o=2*Math.PI*i/4,r=Math.max(a-2*i,0),n=Math.PI/4;rt.copy(e),rt[s]=0,rt.normalize();const d=.5*o/(o+r),c=1-rt.angleTo(l)/n;return Math.sign(rt[t])===1?c*d:r/(o+r)+d+d*(1-c)}class Ji extends _s{constructor(e=1,t=1,s=1,i=2,a=.1){if(i=i*2+1,a=Math.min(e/2,t/2,s/2,a),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const r=new oe,n=new oe,d=new oe(e,t,s).divideScalar(2).subScalar(a),c=this.attributes.position.array,v=this.attributes.normal.array,m=this.attributes.uv.array,u=c.length/6,y=new oe,C=.5/i;for(let S=0,I=0;S<c.length;S+=3,I+=2)switch(r.fromArray(c,S),n.copy(r),n.x-=Math.sign(n.x)*C,n.y-=Math.sign(n.y)*C,n.z-=Math.sign(n.z)*C,n.normalize(),c[S+0]=d.x*Math.sign(r.x)+n.x*a,c[S+1]=d.y*Math.sign(r.y)+n.y*a,c[S+2]=d.z*Math.sign(r.z)+n.z*a,v[S+0]=n.x,v[S+1]=n.y,v[S+2]=n.z,Math.floor(S/u)){case 0:y.set(1,0,0),m[I+0]=Te(y,n,"z","y",a,s),m[I+1]=1-Te(y,n,"y","z",a,t);break;case 1:y.set(-1,0,0),m[I+0]=1-Te(y,n,"z","y",a,s),m[I+1]=1-Te(y,n,"y","z",a,t);break;case 2:y.set(0,1,0),m[I+0]=1-Te(y,n,"x","z",a,e),m[I+1]=Te(y,n,"z","x",a,s);break;case 3:y.set(0,-1,0),m[I+0]=1-Te(y,n,"x","z",a,e),m[I+1]=1-Te(y,n,"z","x",a,s);break;case 4:y.set(0,0,1),m[I+0]=1-Te(y,n,"x","y",a,e),m[I+1]=1-Te(y,n,"y","x",a,t);break;case 5:y.set(0,0,-1),m[I+0]=Te(y,n,"x","y",a,e),m[I+1]=1-Te(y,n,"y","x",a,t);break}}}const{sin:G,cos:De,PI:j,abs:Ue,exp:Ms}=Math,Xe=2*j,de=[-1,1],pe=oe,Ie=Ce;function se(l,e=0,t=0,s=0,i=0){const a=new K;return l.add(a),a.position.set(e,t,s),a.rotation.y=i,a}function F(l,e,t,s=0,i=0,a=0){const o=new J(t,e);return l.add(o),o.position.set(s,i,a),o}function He(l){const e=new Map;l.updateWorldMatrix(!0,!0);const t=l.matrixWorld.clone().invert();l.traverse(s=>{if(!(s instanceof J))return;const i=s.geometry.index?s.geometry.toNonIndexed():s.geometry;for(const a of Object.keys(i.attributes))["position","normal","uv"].includes(a)||i.deleteAttribute(a);i.applyMatrix4(new et().multiplyMatrices(t,s.matrixWorld)),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(i),i!==s.geometry&&s.geometry.dispose()}),l.clear(),e.forEach((s,i)=>{const a=Bs(s);if(s.forEach(o=>o.dispose()),!a)throw new Error("Incompatible dream geometry");F(l,i,a)})}const Q=(l,e,t,s,i,a,o,r,n=.036)=>F(l,e,new Ji(t,s,i,1,Math.min(n,t*.42,s*.42,i*.42)),a,o,r),he=(l,e,t,s,i=0,a=0,o=0,r=Xe)=>F(l,e,new Qt(t,s,6,t>1?72:28,r),i,a,o),ye=(l,e,t,s,i,a)=>F(l,e,new Le(t,16,10),s,i,a),Pe=(l,e,t,s,i,a,o=24)=>F(l,e,new Fs(a.map(([r,n])=>new Ct(r,n)),o),t,s,i),We=(l,e,t,...s)=>F(l,e,new Ai(new _i(s.map(([i,a,o])=>new pe(i,a,o))),18,t,6));function Ps(l,e,t,s,i){const a=new xe(l,e,t,s*2,1,!0),o=a.attributes.position;for(let r=1;r<o.count;r++)r%(2*s+1)%2&&o.setXYZ(r,o.getX(r)*(1-i),o.getY(r),o.getZ(r)*(1-i));return a.computeVertexNormals(),a}function nt(l,e,t){const s=()=>{const u=document.createElement("canvas");return u.width=u.height=512,u.getContext("2d")},i=s(),a=s(),o=i.createImageData(512,512),r=a.createImageData(512,512),n=l==="brass",d=l==="tile",c=l==="oak"||l==="dock";for(let u=0;u<512;u++)for(let y=0;y<512;y++){const C=4*(u*512+y),S=t(),I=u+5*G(y*.02)+2*G(y*.06+u*.07),D=G(y*.041+G(u*.043))*De(I*.031)+.4*G(y*.1+u*.052);let A=205+D*16+S*21,E=0;if(c){const W=Math.hypot(y%256-83,.46*(u%256-108)),z=y+G(u*.024)+7*Ms(-W*.038)*G(W*.31);A+=17*G(z*.41)+12*G(z*2.7)+14*G(z*1.12)-92*Ms(-W*.09),E=y%128<2?95:0}else d?(A=235+D*6+S*6,E=y%128<3||u%128<3?74:0):n?(A+=11*G(u*13)+8*G(u*31+y*.014),E=D>1?56:0):(A+=11*G(I*.17)+6*G(I*1.6)-68*$e.smoothstep(u+15*D,398,512),E=S<.038?78:Ue(G(I*.039+D*.3))<.037?38:0);o.data.set([A-E,A-E*.86,A-E*.78,255],C),r.data.set([A*.65-E,(n?94:d?68:l==="dock"?116:188)+E+S*42-D*19,0,255],C)}i.putImageData(o,0,0),a.putImageData(r,0,0);for(let u=0;u<(d?8:430);u++){let y=t()*512,C=t()*512;for(let S=0;S<(d?19:1);S++){const I=d?t()*9-2:c?.3:t()*(n?105:8),D=d?t()*8:c?t()*61:.4;for(const A of[i,a])A.strokeStyle=A===i?"#1e120c45":"#248f0077",A.beginPath(),A.moveTo(y,C),A.lineTo(y+I,C+D),A.stroke();y+=I,C+=D}}const v=new Tt(i.canvas),m=new Tt(a.canvas);for(const u of[v,m])u.wrapS=u.wrapT=Is,u.anisotropy=4;return v.colorSpace=Pi,new Je({color:e,map:v,bumpMap:m,roughnessMap:m,roughness:1,bumpScale:n?.008:d?.022:.064,metalness:n?.68:.04,emissive:n?4596996:0,side:ct})}const Qi=`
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;function sa(l,e){let t=1419;const s=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=l==="open_hub",a=l==="pilgrimage_threshold",o=e==="drowned_cathedral",r=e==="liminal_nocturne",n=e==="last_meridian",d=e==="eclipse_ruins",c=e==="twilight_mist",v=e==="astral_glass",m=new K,u=se(m),y=[],C=[],S={value:0},I={value:.9},D={value:0},A=[],E=[],W=r?2700618:o?2248802:n?6955553:13667160,z=c?{color:1449010,density:.032,background:856612,sunColor:13950463,sunIntensity:2.05,sunPosition:[-6,9,-10],hemiSky:10926318,hemiGround:2629946,hemiIntensity:1.04,waterTint:new Ie(4938882),waterGlow:new Ie(725284)}:v?{color:921888,density:.017,background:395282,sunColor:12311295,sunIntensity:2.16,sunPosition:[6,8,-11],hemiSky:11122926,hemiGround:4408162,hemiIntensity:1.04,waterTint:new Ie(6452122),waterGlow:new Ie(658716)}:{color:W,density:r?.052:o?.034:n?.019:.023,background:W,sunColor:r?11123695:o?12185087:n?16742481:16763015,sunIntensity:r?1.1:o?2.3:3.6,sunPosition:[-6,o?14:6,-10],hemiSky:o?10016506:r?8491454:16770758,hemiGround:r?592660:o?1123380:6766130,hemiIntensity:r?.58:1.04,waterTint:new Ie(r?2437191:o?6723999:n?10113365:11768699),waterGlow:new Ie(r?263688:o?467755:n?2624265:2430740)},{color:V,density:B}=z,Z=nt("stone",d?12297354:o?5269105:c?4805742:v?3752798:4339778,s),T=nt("brass",c?14195287:16760679,s),k=nt("oak",12745280,s),O=nt("tile",13233121,s),$=nt("dock",5785673,s),N=Z.clone();N.color.set(3156017),N.roughness=.52;const ge=(h,f=1)=>new Ke({color:new Ie(h).multiplyScalar(f)}),re=ge(16757598,3),_e=ge(o?7663359:n?16732440:16757319,3.8),Se=ge(591113),Ge=new Si({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:ct}),ze=new Je({color:16772044,emissive:16755526,side:ct,flatShading:!0}),ft={value:new Ie(V)};function ne(h,f="",p="add",w=""){return new ue({uniforms:{t:S,H:I,loss:D,haze:ft},transparent:p!=="solid",depthWrite:p==="solid",side:ct,blending:p==="add"?Cs:Ei,vertexShader:`uniform float t,loss; varying vec2 v; varying vec3 p; varying float dist; ${w}
        void main(){v=uv;p=position; ${f}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${w}
        ${Qi}
        void main(){${h}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const gt=c||v?ne(c?ea:ta,"ray=p+modelMatrix[3].xyz-cameraPosition;","solid","varying vec3 ray;"):ne(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${o?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":r?`
    c+=vec3(.2,.3,.49)*(smoothstep(.53,.85,f)*.36+.07*f)*(.25+.75*max(0.,-d.z));`:`
    vec3 fire=${n?"vec3(1.,.092,.032)":"vec3(1.,.43,.14)"};
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));
    ${d?`vec3 offset=d-normalize(vec3(.18,.345,-1.));float r=length(offset),rim=max(0.,r-.104);
    float corona=exp(-rim*24.)*(.72+.35*n(offset.xy*26.+t*.04))+exp(-rim*130.)*1.25;
    c+=fire*corona*.92+vec3(1.,.9,.72)*exp(-abs(r-.105)*190.)*.85;
    c=mix(vec3(.008,.004,.009),c,smoothstep(.100,.106,r));`:""}`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");gt.side=Mi,gt.fog=!1,gt.depthWrite=!1;const as=F(m,gt,new Le(88,48,24));as.renderOrder=-10;const Lt=ne(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),st=ne("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);"),tt=[];function os(h,f,p,w){const g=new As(16759912,13,9);C.push(g),g.position.set(f,p,w),h.add(g),tt.push(h.localToWorld(g.position.clone())),F(h,st,new ie(6,6),f,p,w+.25)}function zt(h){const f=h==="dust",p=h==="stars",w=[],g=[],x=f?tt.length*215:p?410:4400;for(let U=0;U<x;U++){const te=s(),X=s(),P=s();if(f){const M=tt[U%tt.length],_=Xe*X,R=.25+1.52*P*P;w.push(M.x+R*De(_),M.y-1.11,M.z+R*G(_)),g.push(te,X*31.7%1)}else{const M=i?(P-.5)*63:P*65-9,_=(X-.5)*(i?63:36);if(p&&(i&&(Ue(M)<2.6||Ue(_)<2.6||Math.hypot(_,M)<9)||!i&&Ue(_-be(M))<2.8))continue;for(let R=0;R<(p?9:1);R++)w.push(_,0,M),g.push(te-R*.006,X*31.7%1)}}const b=new Qe;b.setAttribute("position",new kt(w,3)),b.setAttribute("uv",new kt(g,2));const L=ne(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${p?"7.":"16."})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${f?"warm":p?"mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))":"mix(vec3(.52,.67,1.5),warm,step(.76,v.y))"};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${f?".11":".034"})*smoothstep(.14,.68,dist));`,`v.x=fract(v.x+t*(.68+.54*v.y)*${f?".034":p?".017":".008"});
       p.y+=v.x*${f?"2.1":p?"19.":"11."};
       float angle=v.y*83.+v.x*${p?"13.":"4."}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${f?".19":p?".44":"1.23"};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${p?"1.-float(gl_VertexID%9)*.103":"1."};
       gl_PointSize=clamp(${f?"18.":p?"66.":"74."}*(.58+v.y)/max(.1,distanceToEye),${p?"2.8":"2."},${f?"9.":"7."});`,"add","varying float tail;"),q=new Ze(b,L);q.frustumCulled=!1,m.add(q)}function Rt(h,f,p,w,g,x,b=!1){const L=Array.from({length:f},()=>[(s()-.5)*p,s()*w,(s()-.5)*p]).flat(),q=new Qe().setAttribute("position",new kt(L,3)),U=ne(`vec2 a=gl_PointCoord-.5;${b?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${x},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${g.toFixed(3)}*(1.+.18*sin(p.z*18.)),${w.toFixed(2)});
      p.x+=${b?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${b?"96.":"19."}/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.5,${b?"18.":"4."});`),te=new Ze(q,U);return te.frustumCulled=!1,h.add(te),te}function qe(h,f,p,w,g){F(h,Z,Ps(g*.87,g,w,g<.4?10:16,.094),f,w/2,p);for(const x of de){const b=Pe(h,Z,f,x<0?w:0,p,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],g<.4?12:18);b.scale.setScalar(g),x<0&&(b.rotation.x=j),F(h,T,new Qt(g*1.14,g*.07,5,24),f,x<0?w-.57*g:.57*g,p).rotation.x=j/2}}function Ks(h){const f=ne(`float a=sin(v.x*3.14159)*sin(v.y*3.14159);
      gl_FragColor=vec4(1.,.88,.75,a*a*(.12+.46*n(vec2(v.x*3.,v.y*5.-t*1.1))));`,"p.x+=v.y*.116*sin(p.x*3.+v.y*8.-t*1.6);p.z+=v.y*.08*cos(t+v.y*7.);"),p=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];Q(h,k,2.52,.105,1.24,0,.922,0),Q(h,k,2.28,.15,1,0,.806,0),he(h,Z,3.35,.24,0,2.5,-1.7,j),he(h,T,3.05,.07,0,2.5,-1.7,j),he(h,re,2.97,.016,0,2.5,-1.7,j);for(let g=0;g<=90;g++){const x=g*j/90;F(h,g%10?T:re,new xe(.013,.018,g%5?.15:.37,5),3.29*De(x),2.5+3.29*G(x),-1.45).rotation.z=x-j/2}for(const g of de){qe(h,g*3.35,-1.7,2.53,.28),F(h,Lt,new ie(1.46,4.2,44,22),g*2.15,2.22,-1.36);for(const L of de)Pe(h,k,g*1.02,0,L*.425,p,14);const x=g*.65;Pe(h,O,x,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),F(h,Se,new Ht(.108,32),x,1.17,0).rotation.x=-j/2,he(h,Se,.115,.008,x,1.205,0,Xe-.23).rotation.x=j/2,he(h,O,.064,.016,x+g*.118,1.086,0).scale.y=1.2,ye(h,Se,.013,x+.034,1.201,.11),F(h,f,new ie(.24,.81,8,26),x,1.593,0);const b=se(h,g*1.54,0,-.22+g*.18,-g*1.12+.16);Q(b,k,.66,.095,.62,0,.51,0),Q(b,k,.69,.14,.08,0,1.38,-.3);for(const L of de)for(const q of de)Pe(b,k,.254*L,0,.245*q,p,12).scale.set(.64,.56,.64);for(let L=-3;L<=3;L++)Pe(b,k,L*.094,.54,-.26,p,10).scale.set(.39,.92,.39)}Pe(h,O,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const w=new Zt;w.moveTo(-.1,-.12),w.lineTo(-.1,.04),w.bezierCurveTo(-.18,.16,.18,.16,.1,.04),w.lineTo(.1,-.12),F(h,k,new Yt(w,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-j/2,We(h,T,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),ye(h,T,.042,.4,1,.04).scale.set(1,.27,1.65),Pe(h,T,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),ye(h,ze,.14,0,2.57,0),os(h,0,2.41,0)}const Ne=se(m);function Js(){const h=se(Ne),f=T.clone(),p=O.clone(),w=new Ie(4547714),g=ne(`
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
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");F(h,g,new Ht(1.82,80),0,2.08,0).scale.x=.63;for(const P of[1.82,1.91,2.02])he(h,f,P,P===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let P=0;P<48;P++)ye(h,f,.039,1.204*De(P*Xe/48),2.08+1.91*G(P*Xe/48),.091);for(const P of de)We(h,f,.078,[P*.98,1,0],[P*.88,.51,0],[P*1.15,.095,.23],[P*1.25,.182,.34],[P*1.16,.22,.33]),ye(h,f,.117,P*1.13,.088,.24).scale.z=1.45;Pe(h,p,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]),We(h,f,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),He(h);const x=ne(`float fin=step(1.5,v.x); float mottling=n(v*vec2(9.,6.));
      vec3 c=mix(vec3(1.,.25,.055),vec3(1.,.87,.57),smoothstep(.56,.62,mottling));
      float rim=pow(1.-min(1.,abs(facing)),2.4);
      float nacre=.5+.5*sin(v.x*12.+facing*6.+t*.42);
      vec3 pearl=mix(vec3(1.,.87,.69),vec3(.68,.87,1.),nacre);
      c+=mix(pearl,vec3(1.45,.75,.19),H*(.74-.46*nacre))*(rim*.84+.15*fin);
      if(v.x>3.5)c=vec3(.015);gl_FragColor=vec4(c*(1.15+.35*p.y),(.91-fin*(.42+.17*sin(v.y*49.)))*(1.-loss));`,`p.z+=.16*pow(max(0.,.42-p.x),2.)*sin(t*3.2+p.x*5.+float(gl_InstanceID));
       p=(instanceMatrix*vec4(p,1.)).xyz;
       vec3 viewNormal=normalize(normalMatrix*mat3(instanceMatrix)*normal);
       facing=dot(viewNormal,normalize(-(modelViewMatrix*vec4(p,1.)).xyz));`,"alpha","varying float facing;"),b=new K,L=new Le(1,20,12),q=L.attributes.position;for(let P=0;P<q.count;P++){const M=q.getX(P),_=.62+.38*G(2*M+.7);q.setXYZ(P,M*.46,q.getY(P)*.146*_,q.getZ(P)*.1*_)}L.computeVertexNormals(),F(b,x,L);for(const P of[-1,0,1]){const M=new ie(1,1,10,8),_=M.attributes.position,R=M.attributes.uv;for(let le=0;le<_.count;le++){const ee=R.getX(le),fe=2*R.getY(le)-1;R.setX(le,ee+2),_.setXYZ(le,-ee*(.24+.17*fe*fe),(.03+.18*ee)*fe+.03*ee,ee*.021*G(fe*13))}const me=F(b,x,M,P?.09:-.38,P?-.025:0,P*.074);if(me.rotation.x=P*1.18,P){me.scale.setScalar(.54);const le=ye(b,x,.017,.32,.022,P*.064).geometry.attributes.uv;for(let ee=0;ee<le.count;ee++)le.setX(ee,4+le.getX(ee))}}He(b);const U=new at(b.children[0].geometry,x,28),te=new ms;Ne.add(U),U.frustumCulled=!1;const X=Rt(m,320,4,4,.21,"vec3(.33,.56,.78)*loss");X.position.copy(Ne.position),y.push(P=>{Ne.visible=D.value<1,X.visible=D.value>.01;for(const M of[f,p])M.transparent=!0,M.opacity=1-D.value,M.color.copy(M===f?T.color:O.color).lerp(w,D.value);if(Ne.visible){for(let M=0;M<28;M++){const _=2.7+M%6*.66,R=M*2.4+P*.71/_;te.position.set(G(R)*_,1.24+M*7%13*.38+.28*De(P*.63+M),De(R)*_+1),te.rotation.set(0,R,.13*G(M+P*.63),"YXZ"),te.scale.setScalar(.48+.107*(M%6)),te.updateMatrix(),U.setMatrixAt(M,te.matrix)}U.instanceMatrix.needsUpdate=!0}})}function Qs(h){const f=new Je({color:4219751,roughness:.88}),p=se(h,-.65,0,0,.24);Q(p,k,1.31,.32,1.16,0,.32,0,.11),Q(p,f,1.23,.26,1.13,0,.59,0,.12);const w=Q(p,f,1.35,1.6,.32,0,1.27,-.47,.15);w.rotation.x=-.14;for(let g=-1;g<=1;g++)for(let x=0;x<3;x++)ye(p,f,.255,g*.39,.86+x*.37,-.35-x*.045).scale.set(.99,1,.54),g<1&&x<2&&ye(p,T,.035,g*.39+.195,1.04+x*.37,-.266-x*.045);for(const g of de){const x=g*.651;for(const b of de)Pe(p,k,x*.82,0,b*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);We(p,f,.166,[x,.63,.4],[x,.98,.46],[x,1.04,-.04],[x,1.75,-.13],[x*.87,1.94,-.48]),We(p,T,.019,[x,.53,.555],[x,1.07,.6],[x,1.17,.071],[x,1.82,.019],[x*.85,2.06,-.43]),ye(p,f,.145,x,1,.12).scale.z=3.1,he(p,T,.11,.015,x,1,.54)}Q(h,k,1.1,.94,.87,.82,.52,0),Q(h,k,1.24,.091,.97,.82,1,0);for(const g of[.24,.53,.82])Q(h,T,1,.258,.04,.82,g,.445),Q(h,k,.96,.223,.045,.82,g,.46),ye(h,T,.05,.82,g,.53);Pe(h,T,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]),F(h,ze,Ps(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[g,x]of[[.527,1.835],[.31,2.505]])he(h,T,g,.016,.9,x,-.15).rotation.x=j/2;for(let g=0;g<19;g++)ye(h,T,.011,1.22,1.52+g*.019,0);ye(h,re,.024,1.22,1.5,0),os(h,.9,1.8,-.15);for(const g of de)he(h,T,.079,.006,.67+g*.092,1.086,.329).rotation.x=-1.16,We(h,T,.005,[.67+g*.17,1.09,.32],[.67+g*.16,1.06,.22],[.67-g*.09,1.059,.21]);We(h,T,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]),Pe(h,Ge,1.18,1.05,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]),F(h,Lt,new ie(4.5,4.2,68,24),0,2.17,-1)}const be=h=>G(h*.085)*3.4*$e.smoothstep(h,2,14),ei=i?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:a?0:1.45,maxZ:46,curveFn:be};function rs(h,f){return i&&Ue(h)<=2.15&&f>=13.5?Math.min(2,(f-13.5)*2/11):a&&f<=12?Math.min(2,(12-f)/6):.12}function ti(h){const f=i?11:12;for(let w=0;w<16;w++){const g=f*(w+.5)/16,x=i?0:be(g),b=2-w/8,L=4.75+w*.045;Q(h,N,L,b+.22,f/16,x,(b-.22)/2,g),Q(h,T,L-.06,.043,.075,x,b-.013,g+f/32-.036);for(const q of de)ye(h,re,.068,x+q*(L/2-.36),b,g).scale.y=.25,w%2===0&&qe(h,x+q*(L/2+.44),g,b*1.82+.42,.46)}Q(h,N,5,2.2,2,0,.9,-1);for(const w of de)Q(h,Z,.83,7,.96,w*1.85,5.49,0,.13),qe(se(h,0,2),w*1.86,.49,6.99,.23),Q(h,T,.09,6.55,.14,1.43*w,5.22,.42);Q(h,Z,4.88,.75,1.18,0,8.85,0,.1),Q(h,T,4.68,.083,1.19,0,8.59,0);const p=ne(`vec2 q=v-.5;float ray=n(vec2(atan(q.y,q.x+1e-5)*18.,t*.38));
      float a=max(0.,1.-length(q)*1.62);gl_FragColor=vec4(vec3(1.,.87,.66)*(2.+ray+a*5.+sin(t*.72)*.44),1.);`,"","solid");F(h,p,new ie(2.93,6.6),0,5.28,.19),F(h,ne(`vec2 q=v-.5;float rays=n(vec2(atan(q.y,q.x+1e-5)*22.,t*.32));
      gl_FragColor=vec4(1.,.91,.73,pow(max(0.,1.-2.*length(q)),2.)*(.65+rays));`),new ie(13,15),0,5,.82)}function it(h,f,p,w,g,x,b){A.push({id:h,label:f,cue:p,position:new pe(w,rs(w,g),g),lookAt:x,accentHex:b})}if(it("spawn","Arrival","Follow the inlay.",i?0:be(42),i?0:42,new pe(0,a?4:2.6,i?-24:0),16764809),i||a||l==="pilgrimage_kitchen"){const h=i?24:a?-5.6:0,f=a?16:0;Ks(se(u,h,a?0:.12,f,i?-j/2:a?.92:0)),it("kitchen","Kitchen","Two cups.",i?21.35:a?be(16)-1.5:be(3),i?0:a?16:3,new pe(h,1.22,f),16758626)}if(i||a||l==="pilgrimage_mirror"){const h=a?5.6:0,f=i?-24:a?16:0;Ne.position.set(h,a?0:.12,f),Ne.rotation.y=a?-.76:0,Js();const p=f+(a?4.2:5.1);it("mirror","Steamed Mirror","A patch of clear glass.",i?0:be(p),p,new pe(h,1.85,f),9629695)}const yt=i?[0,j/2,j,-j/2]:[0];if(i){Qs(se(u,-24,.12,0,j/2)),it("bedside","Bedside","The lamp is still on.",-20.2,0,new pe(-24,1.38,0),16768407),zt("dust"),F(u,N,new xe(8.5,8.65,.42,96),0,-.09,0);for(const f of[.64,.83,3.8,4,7.88,8.33])he(u,f===.64?re:T,f,.027,0,.12,0).rotation.x=j/2;F(u,st,new ie(3,3),0,.141,0).rotation.x=-j/2;const h=ne(`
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
      gl_FragColor=vec4(mix(vec3(.48,.65,.88),tint,H),pulse*(arc+.58*shaft+1.4*head));`);h.side=Ot;for(let f=0;f<16;f++){const p=se(u,0,.124,0,f*j/8),w=f%4?f%2?2.54:3.74:6.9;F(p,T,new Bt(.29,w,4),0,0,w/2+.88).scale.set(1,1,.038),p.children[0].rotation.x=j/2,f%4===0&&(F(p,h,new ie(3.6,5.2),0,.031,5.2).rotation.x=-j/2)}}(a||i)&&(ti(se(u,0,0,i?24.5:0,i?j:0)),it("threshold","Wake Threshold","The last step.",i?0:be(11.5),i?15.2:11.5,new pe(0,3.85,i?24.5:0),16775390));for(const h of yt){const f=se(u,0,0,0,h),p=i?8:a?12:-2,w=i?h===0?13.5:26:46.5,g=Math.ceil((w-p)/.94),x=(w-p)/g,b=i?4.65:3.96;for(let L=0;L<g;L++){const q=p+(L+.5)*x,U=i?0:be(q),te=se(f,U,0,q),X=i?0:(be(q+x/2)-be(q-x/2))/x;te.matrix.makeShear(0,0,0,0,X,0).setPosition(U,0,q),te.matrixAutoUpdate=!1,Q(te,r?$:Z,b,.38,x-.017,0,i?-.076:-.07,0);for(const P of de){const M=P*(b/2-.23);Q(te,T,.036,.023,x,M,.12,0),L%4===0&&(ye(te,re,.075,M,.139,0).scale.y=.29),s()<.38&&(Q(te,N,.46+s(),.43,.88,P*(b/2+.7+s()),-.24,0).rotation.z=s()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,i?4:3).forEach(([h,f,p],w)=>{const g=35-w*10,x=i?new pe(4.5,1.8,-9).applyAxisAngle(new pe(0,1,0),w*j/2):new pe(be(g)+(w%2?-2:2),1.64,g);E.push({id:"echo-"+w,tag:h,title:f,whisper:p,position:x,radius:i?4.85:2.55});const b=se(m);b.position.copy(x),ye(b,Ge,.18,0,0,0),ye(b,re,.05,0,0,0);for(const L of de)he(b,T,.28+L*.038,.009).rotation.x=L*.69;He(b),y.push(L=>{b.rotation.y=L*.66+w,b.position.y=x.y+.09*G(L+w)})});function si(){const h=ne(`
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
       p+=normal*span*(.16*fold+.62*sin(wind+drop*2.7)+.21*drop*sin(v.x*15.-wind));`,"alpha");h.forceSinglePass=!0;function f(X,P,M,_){const R=new ie(1,1,48,12),{position:me,uv:le}=R.attributes;for(let ee=0;ee<me.count;ee++){const fe=le.getX(ee),Me=le.getY(ee);me.setXYZ(ee,P.x+fe*(M.x-P.x),P.y+fe*(M.y-P.y)-_*(1-Me),P.z+fe*(M.z-P.z))}R.computeVertexNormals(),F(X,h,R)}const p=[];function w(X,P){p.push(new et().makeScale(P,P,P).setPosition(X))}for(const X of yt){const P=se(u,0,0,0,X),M=[];for(let _=0;_<(i?4:8);_++){const R=i?10+_*6.2:-7+_*8,me=8.6+1.06*De(_*1.6)+.45*G(X+_),le=a&&Ue(R-16)<6?10.4:6.74+.44*De(_*1.2);for(const[ee,fe]of de.entries()){const Me=fe*le+(i?0:be(R)),Ee=me+fe*.31*G(_);qe(P,Me,R,Ee,.365),Pe(P,T,Me,Ee,R,[[.54,-.055],[.54,.079],[.37,.1],[.31,.27],[.11,.36],[.053,.88],[0,1.14]],16);for(const ce of[.44,1.1,Ee-2.27,Ee-.51])F(P,T,new xe(.397,.397,.088,20),Me,ce,R);he(P,re,.34,.012,Me,Ee+.13,R).rotation.x=j/2;const ae=new pe(Me,Ee-.46,R);if(_&&f(P,M[ee],ae,1.81),ee&&_%3===0&&f(P,M[0],ae,1.08),M[ee]=ae,(_+ee)%2===0){const ce=new pe(Me-fe*1.32,1.62+1.85*s(),R+.38).applyAxisAngle(new pe(0,1,0),X);w(ce,.79+s()*.41)}}}}let g=-1;for(const X of A){if(X.id==="spawn")continue;X.id==="mirror"&&(g=p.length);const P=X.position.clone().sub(X.lookAt).setY(0).normalize(),M=new pe(P.z,0,-P.x);for(const _ of de)for(let R=0;R<3;R++){const me=X.lookAt.clone().addScaledVector(M,_*(1.91+R*.49+.22*s())).addScaledVector(P,1.21-R*1.25+.41*s());me.y=(X.id==="threshold"?3.76:1.55)+R*1.16+.79*s()+_*.28,w(me,.68+s()*.58)}}const x=`
      float id=float(gl_InstanceID);
      float phase=id*2.39996;
      vec3 centre=instanceMatrix[3].xyz;
      centre.y+=.16*sin(t*.47+phase);
      centre.xz+=.075*vec2(cos(t*.31+phase),sin(t*.29+phase));
      float size=instanceMatrix[0].x;
      float glimmer=.92+.08*sin(t*1.15+phase);
      glow=glimmer*exp(-.00086*dot(centre-cameraPosition,centre-cameraPosition));
      ${g<0?"":`if(gl_InstanceID>=${g} && gl_InstanceID<${g+6})glow*=1.-loss;`}`,b="varying float glow;",L=ne(`
      float rib=smoothstep(.86,.99,cos(v.x*50.2655));
      float pane=smoothstep(.246,.26,v.y)*(1.-smoothstep(.583,.598,v.y));
      float heart=exp(-abs(v.y-.417)*8.);
      vec3 c=mix(vec3(.43,.64,1.),vec3(1.,.41,.066),H);
      vec3 gilt=c*(.29+.51*abs(sin(v.x*6.283)));
      c=mix(gilt,c*(1.54+heart*3.4)+vec3(.6,.58,.32)*heart,pane*(1.-rib*.84));
      gl_FragColor=vec4(c,glow);`,x+"p=centre+position*size;","alpha",b);L.side=Ot;const q=ne(`
      float d=length(v-.5)*2.;
      vec3 c=mix(vec3(.39,.59,1.),vec3(1.,.34,.067),H);
      gl_FragColor=vec4(c,glow*(exp(-d*6.)+.17*pow(max(0.,1.-d),3.)));`,x+"p=centre+transpose(mat3(viewMatrix))*position*size;","add",b);q.side=Ot;const U=[[0,-.55],[.044,-.39],[.178,-.32],[.16,-.28],[.205,-.17],[.225,0],[.205,.17],[.16,.28],[.195,.31],[.091,.39],[.035,.49],[.027,.54],[0,.58]],te=new Fs(U.map(([X,P])=>new Ct(X,P)),24);for(const[X,P]of[[te,L],[new ie(3.9,3.9),q]]){const M=new at(X,P,p.length);p.forEach((_,R)=>M.setMatrixAt(R,_)),M.frustumCulled=!1,m.add(M)}}function ii(){const h=ne(`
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
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);h.forceSinglePass=!0;const f=se(m,0,20,i?-12:-1);for(let p=0;p<3;p++){const w=F(f,h,new Ts(.952,1.04,256));w.scale.setScalar(14+5.25*p),y.push(g=>{const x=.12+.19*p+.05*G(.043*g+2.3*p),b=(p-1)*.52+.19*G(.037*g+p);w.rotation.set(-j/2-x,b,(p===1?-.024:.019)*g+p,"YXZ")})}}function ai(){const h=new K,f=N.clone();f.color.setHex(5266037),f.emissive.setHex(1383212),f.flatShading=!0;function p(M,_,R,me,le,ee,fe,Me=0){const Ee=new xe(le,me,R-_,6).rotateY(j/6),ae=Ee.attributes.position;for(let ce=0;ce<ae.count;ce++){const bt=ae.getX(ce),ri=ae.getZ(ce),ni=ae.getY(ce)>0?fe:ee;ae.setY(ce,ae.getY(ce)+ni*(bt+.31*ri))}Ee.computeVertexNormals(),F(h,M,Ee,Me,(R+_)/2,0)}p(f,0,1.94,.39,1.02,-.84,.48),p(T,1.94,2.1,1.04,1.04,.48,.48),p(re,2.1,2.129,1.01,1.01,.48,.48),p(T,2.28,2.37,1.01,1.01,.48,.48,.054),p(f,2.37,7.85,.99,.65,.48,-1.53,.054),p(T,7.85,7.94,.67,.67,-1.53,-1.53,.054),Q(h,T,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054;const w=he(h,re,.164,.012,.054,4.33,.779);w.rotation.x=-.054,He(h);const g=[],x=[],b=new ms;for(const M of yt)for(const _ of de)for(let R=0;R<(i?4:9);R++){const me=i?11.8+R*6.6:-10+R*7.75,le=a&&Ue(me-16)<6?11.2:8.1,ee=_*(le+s()*3.8)+(i?0:be(me)),fe=new pe(ee,0,me).applyAxisAngle(new pe(0,1,0),M),Me=.73+.67*s(),Ee=.56+s()*.81;for(let ae=0;ae<3;ae++){const ce=ae===0?1:ae===1?.44:.21,bt=ae===0?0:1.55+ae*.69;b.position.copy(fe),b.position.x+=_*De(M)*bt,b.position.z-=_*G(M)*bt,b.position.y=1.19+s()*1.46+ae*1.14,b.rotation.set((s()-.5)*.24,M+(_<0?1:-1)*(.76+s()),(s()-.5)*.34,"YXZ"),b.scale.set(Me*ce,Ee*ce,Me*ce),b.updateMatrix(),g.push(b.matrix.clone())}for(let ae=0;ae<4;ae++){const ce=.082+s()*.26;b.position.copy(fe),b.position.x-=_*De(M)*(2.1+s()*2.2),b.position.z+=_*G(M)*(2.1+s()*2.2),b.position.y=.66+s()*6.4,b.position.z+=(s()-.5)*5.5,b.rotation.set(s()-.5,s()*Xe,s()-.5),b.scale.set(ce,ce*(1.22+s()*1.68),ce*.74),b.updateMatrix(),x.push(b.matrix.clone())}}const L=[];for(const M of h.children){if(!(M instanceof J))continue;const _=new at(M.geometry,M.material,g.length);_.instanceMatrix.setUsage(Ti),_.frustumCulled=!1,L.push(_),m.add(_)}const q=g.map(M=>M.elements[13]);y.push(M=>{for(let _=0;_<g.length;_++){const R=g[_];R.elements[13]=q[_]+.23*G(.34*M+_*2.39996);for(const me of L)me.setMatrixAt(_,R)}for(const _ of L)_.instanceMatrix.needsUpdate=!0});const U=ne(`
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
       p.y+=.26*sin(t*.4+phase);`,"alpha");U.forceSinglePass=!0;const te=new Ci(1),X=te.attributes.uv;for(let M=0;M<X.count;M++)X.setXY(M,M%3===0?1:0,M%3===1?1:0);const P=new at(te,U,x.length);x.forEach((M,_)=>P.setMatrixAt(_,M)),P.frustumCulled=!1,m.add(P),ii()}const ns=ne(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),ls=ne(`float flicker=.71+.29*n(vec2(t*6.,floor(p.z)));
    gl_FragColor=vec4(1.,.51,.13,pow(sin(v.y*1.57),2.)*flicker*.18*exp(-dist*.056));`),Ft=[];if(c)si();else if(v)ai();else for(const h of yt)for(let f=0;f<(i?3:10);f++)for(const p of de){const w=i?11+f*7:f*6-7,g=p*(r?3.9:o?8:9.6)+(!i&&r?be(w):0),x=se(u,0,0,0,h);if(d){const b=10+3*G(f*1.7+p);qe(x,g,w,b,.85),Q(x,Z,2.52,1,4.7,g,b,w,.16).rotation.x=.12*p,Q(x,T,2.58,.1,4.3,g,b-.51,w);const L=new pe(g,0,w+2.6).applyAxisAngle(new pe(0,1,0),h);Ft.push([L.x,L.z])}if(d||n){const b=se(x,g*(n?1:1.55),0,w+1.6);b.rotation.z=p*(n?.52:.16)*G(f*7+p);const L=5+s()*12;F(b,N,new xe(.96,1.34,3,5),0,.41,0),F(b,Z,new xe(.38,1,L,5),0,L/2+2.57,0),F(b,_e,new xe(1,1,.085,5),0,2.54,0),We(b,_e,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,L+2.57,.38])}else if(o){qe(x,g,w,8,.97);for(const b of de)qe(x,g+.72*b,w+.58,7.7,.32);for(const[b,L,q]of[[Z,.51,0],[T,.112,.44],[_e,.043,.6]]){const U=w+q;We(x,b,L,[g,7.1,U],[g*.86,11.8,U],[g*.51,15.1,U],[0,17.92,U])}F(x,_e,new xe(.044,.045,7.3,6),g-p*.98,3.8,w),F(x,ns,new ie(6,23),p*4,8,w+1).rotation.z=p*.48}else{const b=se(x,g,0,w);if(b.rotation.z=p*(.045+s()*.125),F(b,$,new xe(.19,.28,2.35,8),0,.58,0),he(b,T,.217,.04,0,1.45,0).rotation.x=j/2,(f+(p>0?1:0))%2===0){Pe(b,N,0,1.5,0,[[.184,0],[.1,.37],[.052,2.46],[.25,2.54],[.25,2.6]],10),F(b,Ge,new xe(.24,.17,.55,6),0,4.36,0),F(b,re,new xe(.145,.104,.52,6),0,4.36,0),F(b,N,new Bt(.38,.31,6),0,4.78,0);for(const U of de)Q(b,N,.033,.59,.05,U*.18,4.35,.105);F(b,ls,new Bt(2.28,4.3,28,1,!0),0,2.14,0),F(b,st,new ie(5,5),0,4.35,.25),F(x,st,new ie(6,6),g,.04,w).rotation.x=-j/2}const L=se(m,0,0,0,h),q=se(L,p*(9+s()*5),2+s()*5,w,s()-.5);for(const U of[-1,0,1])Q(q,$,.1,3,.14,U,0,0),Q(q,$,2.1,.1,.14,0,1.45*U,0);He(q),y.push(U=>{q.rotation.z=.14*G(f+U*.24),q.position.y=3+2*G(U*.26+w+p)}),F(x,N,new xe(1.63,2.62,13+s()*31,6),p*(17+s()*11),6,w).rotation.z=s()*.28}}if(d){const h=Rt(m,6500,1,12,-2.61,"vec3(1.,.58,.16)"),f=h.geometry.attributes.position;for(let p=0;p<f.count;p++){const[w,g]=Ft[p%Ft.length];f.setXYZ(p,w+f.getX(p)*1.62,f.getY(p),g+f.getZ(p))}}if(o||n){const h=se(m,0,o?5.8:10,i?-40:-18);if(o){for(let f=0;f<16;f++){const p=se(h);p.rotation.z=f*Xe/16,he(p,T,3.87,.11,0,4.49,0).scale.x=.39,he(p,_e,3.66,.034,0,4.49,0).scale.x=.39,F(p,Ge,new Ht(3.66,32),0,4.49,0).scale.x=.39}for(const f of[1.73,7.7,8.52])he(h,_e,f,.061);He(h),y.push(f=>{h.rotation.z=f*.021})}else{F(h,Se,new Le(8.74,56,36)),Se.fog=!1,he(h,_e,8.89,.083);for(let f=0;f<4;f++){const p=se(h),w=11+f*2.15;for(let g=0;g<8;g++){const x=g*j/4;for(const[b,L,q]of[[N,.38,0],[T,.103,.42],[_e,.034,.59]])he(p,b,w-q,L,0,0,0,.68).rotation.z=x;for(let b=0;b<8;b++){const L=x+.086*b;F(p,T,new xe(.053,.054,b?.64:1.54,5),(w+.54)*De(L),(w+.54)*G(L),0).rotation.z=L-j/2}}He(p),y.push(g=>p.rotation.set(.34+f*.29,.49*G(f*2.8+g*.05),g*(f%2?.054:-.043)+f))}}}c||v?zt(c?"dew":"stars"):Rt(m,r?11500:3100,i?59:71,r?11:16,r?-8:n?.88:.14,r?"vec3(.43,.64,.89)":n?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",r).position.z=i?0:18,!i&&tt.length&&zt("dust");const cs=[];u.traverse(h=>{(h instanceof Ze||h instanceof Ii)&&cs.push(h)});for(const h of cs)m.attach(h);He(u);let Wt=!1,ds=0;function hs(h){const f=I.value=$e.clamp(h,0,1),p=c||v?Math.max(0,.9-f):1-f;ft.value.setHex(V).lerp(new Ie(2374489),.78*p),z.color=ft.value.getHex(),z.density=B*(1.45-.5*f),m.parent instanceof dt&&m.parent.fog instanceof Ws&&(m.parent.fog.color.copy(ft.value),m.parent.fog.density=z.density),ze.emissive.setHex(8436970).lerp(new Ie(16751926),f),ze.emissiveIntensity=.33+1.5*f;for(const w of C)w.color.copy(ze.emissive),w.intensity=4+f*13}function ps(h,f,p){const w=Math.max(0,h-ds);ds=h,D.value=p?Number(Wt):$e.clamp(D.value+(Wt?1:-1)*w*.76,0,1),as.position.copy(f),p||(S.value+=w);for(const g of y)g(S.value)}function oi(){const h=new Set([Z,N,T,k,$,O,_e,re,Se,Ge,ze,Lt,st,ns,ls]);m.traverse(p=>{(p instanceof J||p instanceof Ze)&&(p.geometry.dispose(),h.add(p.material)),p instanceof at&&p.dispose()});const f=new Set;for(const p of h)p instanceof Je&&(p.map&&f.add(p.map),p.bumpMap&&f.add(p.bumpMap),p.roughnessMap&&f.add(p.roughnessMap)),p.dispose();f.forEach(p=>p.dispose()),C.forEach(p=>p.dispose()),m.clear(),y.length=0,C.length=0,tt.length=0}return hs(.9),ps(0,new pe,!1),{root:m,landmarks:A,echoes:E,walkBounds:ei,fogConfig:z,getFloorElevation:rs,setMirrorPruned(h){Wt=h},setWarmth:hs,update:ps,dispose:oi}}const ia=`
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
`,aa=`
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

  vec2 swell = vec2(nB - 0.5, nA + 0.52 * nB + 0.24 * nC - 0.88) * vec2(0.013, 0.052);
  swell += vec2(rain * 0.016, rain * 0.022);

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
`,oa=`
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
  vec3 tint = mix(vec3(0.92, 0.94, 1.29), mode == 4 ? vec3(0.68, 1.12, 1.06) : vec3(1.37, 0.92, 0.69), uWarmth);
  gate /= 1.0 + 0.62 * max(0.0, drop - 0.82);
  return mix(col, mix(old, tint * y, 0.18), gate * mix(hold, 0.66, uMotion) * strength);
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
  if (mode < 2) {
    col = filmic(src, mode == 1);
  } else {
    Surface s = surface(mode);
    worldPos = s.worldPos;
    strength *= 1.0 - 0.28 * uApproach * (1.0 - periphery) * (1.0 - smoothstep(2.0, 6.0, s.viewDist));
    if (mode == 2) { col = mikoshi(src, s, soft); hold = 0.83; }
    else if (mode == 3) { col = impasto(src, s); hold = 0.72; }
    else if (mode == 4) { col = opaline(s, halo); hold = 0.77; }
    else if (mode == 5) { col = palimpsest(src, s, halo); hold = 0.84; }
    else { col = phosphene(src, s); hold = 0.76; }
  }
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool);
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  col = mix(src, col, strength);
  col += halo * tint * (0.085 + strength * (mode == 1 ? 0.22 : 0.095) + 0.04 * uApproach);
  col *= 1.0 - periphery * (mode == 1 ? 0.60 : 0.43);
  if (mode >= 2) col = persist(col, worldPos, hold, mode);
  float alpha = 1.0;
  int x = int(gl_FragCoord.x);
  if (gl_FragCoord.y < 1.0 && x < 7)
    alpha = x < 3 ? uCameraWorld[2][x] : (x < 6 ? uCameraPos[x - 3] : -1.0);
  gl_FragColor = vec4(clamp(col, 0.0, 64.0), alpha);
}
`,ra=Ys,na=`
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
`,qt={filmic_clean:0,nocturne_halation:1,oneiric_mikoshi:2,impasto_reverie:3,opaline_mirage:4,lucid_palimpsest:5,velvet_phosphene:6},la={eclipse_ruins:0,drowned_cathedral:1,liminal_nocturne:2,last_meridian:3,twilight_mist:4,astral_glass:5};function we(l,e,t){return Math.max(e,Math.min(t,l))}class ca{container;callbacks;renderer;scene=new dt;camera=new es(58,16/9,.08,360);sun=new St(16760694,3.2);hemi=new zs(16047553,3877930,.72);fog=new Ws(1774872,.022);water;waterMat;supportsHalfFloat;sceneTarget;fbTargets;fbReadIdx=0;feedbackPrimed=!1;lastW=0;lastH=0;lastDpr=0;glideAngle=0;postScene=new dt;postCam=new Di(-1,1,1,-1,0,1);postMat;postGeo=new ie(2,2);blitScene=new dt;blitMat;rig=null;currentLayout="open_hub";filterId="oneiric_mikoshi";intensity01=.82;splitX=0;warmth01=.9;mirrorPruned=!1;reducedMotion=!1;autoGlide=!1;touchWalkForward=!1;glideDir=-1;posX=0;posZ=0;yaw=0;pitch=.04;prevPosX=0;prevPosZ=0;prevYaw=0;prevPitch=0;motionEnergy=0;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=e=>this.handleKeyDown(e);onKeyUpBound=e=>this.handleKeyUp(e);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1};constructor(e,t={}){this.container=e,this.callbacks=t,this.renderer=new Ds({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=Ls,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi);const s=this.renderer.getContext();this.supportsHalfFloat=!!(s.getExtension("EXT_color_buffer_half_float")||s.getExtension("EXT_color_buffer_float"));const i=this.supportsHalfFloat?Rs:vs;this.water=new Dt(new ie(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uDreamSheen:{value:.7},uWaterTint:{value:new Ce(.44,.56,.66)},uWaterGlow:{value:new Ce(.014,.024,.036)},uFogColor:{value:new Ce(1774872)},uFogDensity:{value:.022}},vertexShader:ia,fragmentShader:aa}}),this.supportsHalfFloat||(this.water.getRenderTarget().texture.type=vs),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water);const a=new Li(1280,720);a.type=zi,a.format=Ri,a.minFilter=fs,a.magFilter=fs,this.sceneTarget=new Nt(1280,720,{type:i,samples:0,minFilter:wt,magFilter:wt,depthTexture:a});const o=()=>new Nt(1280,720,{type:i,samples:0,minFilter:wt,magFilter:wt,depthBuffer:!1,stencilBuffer:!1});this.fbTargets=[o(),o()],this.postMat=new ue({uniforms:{uFrame:{value:this.sceneTarget.texture},uDepth:{value:this.sceneTarget.depthTexture},uPrevFrame:{value:this.fbTargets[0].texture},uTime:{value:0},uFilterMode:{value:qt[this.filterId]},uIntensity:{value:this.intensity01},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uMotion:{value:0},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProjection:{value:new et},uCameraWorld:{value:new et},uCameraPos:{value:new oe},uResolution:{value:new Ct(1280,720)}},vertexShader:Ys,fragmentShader:oa,depthTest:!1,depthWrite:!1}),this.postScene.add(new J(this.postGeo,this.postMat)),this.blitMat=new ue({uniforms:{uFiltered:{value:this.fbTargets[1].texture},uRawScene:{value:this.sceneTarget.texture},uTime:{value:0},uSplitX:{value:this.splitX},uGrainAmt:{value:.028},uApproach:{value:0},uResolution:{value:new Ct(1280,720)}},vertexShader:ra,fragmentShader:na,depthTest:!1,depthWrite:!1}),this.blitScene.add(new J(this.postGeo,this.blitMat)),this.bindEvents(),this.resize()}resetFeedbackBuffers(){this.feedbackPrimed=!1;const e=this.renderer.getRenderTarget(),t=new Ce;this.renderer.getClearColor(t);const s=this.renderer.getClearAlpha();this.renderer.setClearColor(0,1);for(const i of this.fbTargets)this.renderer.setRenderTarget(i),this.renderer.clear(!0,!1,!1);this.renderer.setRenderTarget(e),this.renderer.setClearColor(t,s)}loadScene(e,t,s=!1){const i=this.rig!==null&&this.currentLayout===e,a=this.posX,o=this.posZ,r=this.yaw,n=this.pitch;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=e;const d=sa(e,t);this.rig=d,this.scene.add(d.root);const c=d.fogConfig;this.fog.color.setHex(c.color),this.fog.density=c.density,this.scene.background=new Ce(c.background),this.sun.color.setHex(c.sunColor),this.sun.intensity=c.sunIntensity,this.sun.position.set(c.sunPosition[0],c.sunPosition[1],c.sunPosition[2]),this.hemi.color.setHex(c.hemiSky),this.hemi.groundColor.setHex(c.hemiGround),this.hemi.intensity=c.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(c.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(c.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(c.color),this.waterMat.uniforms.uFogDensity.value=c.density,this.waterMat.uniforms.uRain.value=t==="liminal_nocturne"?1:t==="twilight_mist"?.35:0,this.postMat.uniforms.uBiomeMood.value=la[t],d.setWarmth(this.warmth01),this.syncWaterFogFromRig(),d.setMirrorPruned(this.mirrorPruned),this.echoCooldowns.clear(),s&&i?(this.posX=a,this.posZ=o,this.yaw=r,this.pitch=n):this.resetPosition(),this.resetFeedbackBuffers()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const e=this.rig?.landmarks.find(t=>t.id==="spawn")??this.rig?.landmarks[0];e?this.teleportToPoint(e):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.resetFeedbackBuffers()}teleportTo(e){const t=this.rig?.landmarks.find(s=>s.id===e);t&&(this.teleportToPoint(t),this.resetFeedbackBuffers())}getPose(){return{x:this.posX,z:this.posZ,yaw:this.yaw,pitch:this.pitch}}setPose(e,t,s,i,a=!1){const o=this.clampWalkPosition(e,t);this.stride+=Math.hypot(o.x-this.posX,o.z-this.posZ),this.posX=o.x,this.posZ=o.z,this.yaw=s,this.pitch=we(i,-.95,1.05),a&&(this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.resetFeedbackBuffers())}teleportToPoint(e){this.posX=e.position.x,this.posZ=e.position.z;const t=e.lookAt.x-e.position.x,s=e.lookAt.z-e.position.z;this.yaw=Math.atan2(-t,-s);const i=Math.max(.5,Math.hypot(t,s)),a=e.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=we(Math.atan2(a,i),-.45,.45)}setFilter(e){this.filterId=e;const t=qt[e];this.postMat.uniforms.uFilterMode.value=t;const s=t>=2;this.waterMat.uniforms.uDreamSheen.value=s?this.intensity01:0,this.blitMat.uniforms.uGrainAmt.value=t===3?.022:t===6?.026:.03,this.resetFeedbackBuffers()}setIntensity(e){this.intensity01=we(e,0,1),this.postMat.uniforms.uIntensity.value=this.intensity01;const t=qt[this.filterId]>=2;this.waterMat.uniforms.uDreamSheen.value=t?this.intensity01:0}setSplitCompare(e){this.splitX=we(e,0,1),this.blitMat.uniforms.uSplitX.value=this.splitX}syncWaterFogFromRig(){if(!this.rig)return;const e=this.rig.fogConfig;this.waterMat.uniforms.uFogColor.value.setHex(e.color),this.waterMat.uniforms.uFogDensity.value=e.density}setWarmth(e){this.warmth01=we(e/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.rig?.setWarmth(this.warmth01),this.syncWaterFogFromRig()}setMirrorPruned(e){this.mirrorPruned=e,this.rig?.setMirrorPruned(e)}setAutoGlide(e){this.autoGlide=e,e&&(this.glideAngle=Math.atan2(this.posX,this.posZ))}isAutoGlide(){return this.autoGlide}setTouchWalk(e){this.touchWalkForward=e}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.resetFeedbackBuffers(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.keys.clear(),this.dragging=!1))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),i=Math.min(window.devicePixelRatio||1,1.5);if(t===this.lastW&&s===this.lastH&&i===this.lastDpr)return;this.lastW=t,this.lastH=s,this.lastDpr=i,this.renderer.setSize(t,s,!1),this.renderer.setPixelRatio(i),this.camera.aspect=t/s,this.camera.updateProjectionMatrix();const a=t*i,o=s*i,r=Math.min(1,1680/Math.max(1,a),980/Math.max(1,o)),n=Math.max(1,Math.round(a*r)),d=Math.max(1,Math.round(o*r));this.sceneTarget.setSize(n,d),this.fbTargets[0].setSize(n,d),this.fbTargets[1].setSize(n,d),this.postMat.uniforms.uResolution.value.set(n,d),this.blitMat.uniforms.uResolution.value.set(n,d),this.resetFeedbackBuffers()}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.dragging||!this.active)return;const t=e.clientX-this.dragLastX,s=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.yaw-=t*.0042,this.pitch=we(this.pitch-s*.0032,-.95,1.05)}handleKeyDown(e){if(!this.active||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const t=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(t)&&this.keys.add(t)}handleKeyUp(e){this.keys.delete(e.key.toLowerCase())}stepWalker(e){const t=(...v)=>v.some(m=>this.keys.has(m))?1:0,s=t("arrowleft")-t("arrowright");this.yaw+=s*e*1.48;const i=t("w","arrowup")-t("s","arrowdown")+(this.touchWalkForward?1:0),a=t("d")-t("a");if(i===0&&a===0){this.autoGlide&&!this.reducedMotion&&this.stepAutoGlide(e);return}const o=Math.hypot(i,a),r=(t("shift")?7.6:4.2)*e/o,n=this.posX+(a*Math.cos(this.yaw)-i*Math.sin(this.yaw))*r,d=this.posZ+(-a*Math.sin(this.yaw)-i*Math.cos(this.yaw))*r,c=this.clampWalkPosition(n,d);this.stride+=Math.hypot(c.x-this.posX,c.z-this.posZ),this.posX=c.x,this.posZ=c.z}stepAutoGlide(e){const t=this.rig?.walkBounds;if(!t)return;if(t.kind==="corridor"){const d=Math.max(t.minZ+3.2,4.5),c=Math.min(t.maxZ-2,42);let v=this.posZ+this.glideDir*e*2.15;v<=d?(v=d,this.glideDir=1):v>=c&&(v=c,this.glideDir=-1);const m=t.curveFn(v);if(this.stride+=Math.hypot(m-this.posX,v-this.posZ),this.posX=m,this.posZ=v,!this.dragging){const u=we(v+this.glideDir*7.5,0,t.maxZ),y=t.curveFn(u),C=Math.atan2(-(y-m),-(u-v))+Math.sin(this.elapsed*.42)*.18,S=Math.atan2(Math.sin(C-this.yaw),Math.cos(C-this.yaw));this.yaw+=S*(1-Math.exp(-2.2*e))}return}this.glideAngle+=e*.14;const s=Math.sin(this.glideAngle)*5.4,i=Math.cos(this.glideAngle)*5.4,a=1-Math.exp(-.85*e),o=this.posX+(s-this.posX)*a,r=this.posZ+(i-this.posZ)*a,n=this.clampWalkPosition(o,r);this.stride+=Math.hypot(n.x-this.posX,n.z-this.posZ),this.posX=n.x,this.posZ=n.z,this.dragging||(this.yaw+=e*.22)}clampWalkPosition(e,t){const s=this.rig?.walkBounds;if(!s)return{x:e,z:t};if(s.kind==="corridor"){const I=Math.max(s.minZ,1.35),D=we(t,I,s.maxZ),A=s.curveFn(D);return{x:we(e,A-s.halfWidth,A+s.halfWidth),z:D}}const i=Math.max(8.5,s.maxRadius-1.35),a=Math.hypot(e,t);if(a<=s.plazaRadius)return{x:e,z:t};const o=Math.abs(e)<=s.armHalfWidth&&Math.abs(t)<=i,r=Math.abs(t)<=s.armHalfWidth&&Math.abs(e)<=i;if(o||r)return{x:e,z:t};const n=e/Math.max(a,.001)*s.plazaRadius,d=t/Math.max(a,.001)*s.plazaRadius,c=Math.hypot(e-n,t-d),v=we(e,-s.armHalfWidth,s.armHalfWidth),m=we(t,-i,i),u=Math.hypot(e-v,t-m),y=we(e,-i,i),C=we(t,-s.armHalfWidth,s.armHalfWidth),S=Math.hypot(e-y,t-C);return c<=u&&c<=S?{x:n,z:d}:u<=S?{x:v,z:m}:{x:y,z:C}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const e=this.camera.position;for(const a of this.rig.echoes)if(Math.hypot(e.x-a.position.x,e.z-a.position.z)<=a.radius){const r=this.echoCooldowns.get(a.id)??-99;this.elapsed-r>9&&(this.echoCooldowns.set(a.id,this.elapsed),this.callbacks.onEchoTriggered?.(a))}let t=null,s=1/0;for(const a of this.rig.landmarks){if(a.id==="spawn"||a.id==="mirror"&&this.mirrorPruned)continue;const o=Math.hypot(e.x-a.lookAt.x,e.z-a.lookAt.z);o<s&&(s=o,t=a)}const i=t&&s<6.5?t.id:null;return i!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=i,this.callbacks.onLandmarkProximity?.(i?t:null,s)),t?we((6.8-s)/4.2,0,1):0}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t,this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(t);const s=Math.hypot(this.posX-this.prevPosX,this.posZ-this.prevPosZ),i=Math.hypot(this.yaw-this.prevYaw,this.pitch-this.prevPitch),a=we((s*1.4+i*3.8)/Math.max(t,.016)*.14,0,1);this.motionEnergy+=(a-this.motionEnergy)*(1-Math.exp(-6*t)),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch;const o=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,r=this.reducedMotion?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,o+1.66+r,this.posZ),this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.camera.updateMatrixWorld(!0);const n=this.checkEchoesAndLandmarks();this.rig?.update(this.elapsed,this.camera.position,this.reducedMotion),this.waterMat.uniforms.uTime.value=this.elapsed,this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera);const d=this.fbTargets[this.fbReadIdx],c=this.fbTargets[1-this.fbReadIdx];this.postMat.uniforms.uPrevFrame.value=this.supportsHalfFloat&&this.feedbackPrimed?d.texture:this.sceneTarget.texture,this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uApproach.value=n,this.postMat.uniforms.uMotion.value=this.motionEnergy,this.postMat.uniforms.uInvProjection.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uCameraWorld.value.copy(this.camera.matrixWorld),this.postMat.uniforms.uCameraPos.value.copy(this.camera.position),this.renderer.setRenderTarget(c),this.renderer.render(this.postScene,this.postCam),this.feedbackPrimed=!0,this.fbReadIdx=1-this.fbReadIdx,this.blitMat.uniforms.uFiltered.value=c.texture,this.blitMat.uniforms.uTime.value=this.elapsed,this.blitMat.uniforms.uApproach.value=n,this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam)};dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.water.geometry.dispose(),this.waterMat.dispose(),this.water.dispose(),this.sceneTarget.depthTexture?.dispose(),this.sceneTarget.dispose(),this.fbTargets[0].dispose(),this.fbTargets[1].dispose(),this.postGeo.dispose(),this.postMat.dispose(),this.blitMat.dispose(),this.renderer.dispose(),e.remove()}}const Y=Math.PI*2;class da{container;canvas;ctx;motes;smacsImg=new Image;kind="none";warmth01=.9;voiceLevel=0;lockProgress=.64;overseerPhaseLabel="01 · COLD START";width=1280;height=720;dpr=1;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();constructor(e){this.container=e,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",this.canvas.style.pointerEvents="none",this.container.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=t,this.smacsImg.src=li;let s=14197;const i=()=>(s=1664525*s+1013904223>>>0,s/4294967296);this.motes=Array.from({length:84},()=>({x:i(),phase:i(),speed:.45+i()*.65,size:.7+Math.pow(i(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),this.resize()}setKind(e){this.kind=e,this.canvas.style.display=e==="none"?"none":"block",this.setActive(e!=="none")}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setVoiceLevel(e){this.voiceLevel=Math.max(0,Math.min(1,e))}setLockProgress(e){this.lockProgress=Math.max(0,Math.min(1,e))}setOverseerPhaseLabel(e){this.overseerPhaseLabel=e.toUpperCase()}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),t=Math.max(1,this.container.clientHeight||window.innerHeight||720),s=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=t,this.dpr=s,this.canvas.width=Math.round(e*s),this.canvas.height=Math.round(t*s)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=t;const s=this.ctx,i=this.width,a=this.height;switch(s.setTransform(this.dpr,0,0,this.dpr,0,0),s.clearRect(0,0,i,a),this.kind){case"dream_motes_warm":this.drawDreamMotes(s,i,a,!1,1);break;case"dream_motes_whisper":this.drawDreamMotes(s,i,a,!1,.45);break;case"dream_motes_halo":this.drawDreamMotes(s,i,a,!0,.62);break;case"overseer_zeiss_glass":this.drawOverseerZeissGlass(s,i,a);break;case"sky_zeiss":case"sky_solar_brass":case"sky_zeiss_brass_ticks":case"sky_zeiss_outer_ring":this.drawSkyReticle(s,i,a,this.kind);break;case"instrument_zeiss":case"instrument_solar_brass":case"instrument_zeiss_brass_arc":this.drawInstrumentPlate(s,i,a,this.kind);break}};drawDreamMotes(e,t,s,i,a){const o=this.elapsed,r=this.warmth01;if(i){const d=(.065+this.voiceLevel*.095)*(.7+.3*a),c=t*.34,v=s*.48,m=e.createRadialGradient(c,v,s*.08,c,v,s*.56);m.addColorStop(0,r>.45?`rgba(244, 186, 112, ${d.toFixed(3)})`:`rgba(136, 198, 232, ${d.toFixed(3)})`),m.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.globalCompositeOperation="screen",e.fillStyle=m,e.fillRect(0,0,t*.72,s),e.restore()}e.save(),e.globalCompositeOperation="lighter",e.fillStyle=r>.45?"#ffd089":"#a8d6f0";const n=Math.max(24,Math.floor(this.motes.length*(.45+.55*a)));for(let d=0;d<n;d++){const c=this.motes[d],v=(c.phase+o*c.speed*.052)%1,m=c.x*t*.64+Math.sin(v*7+c.phase*18)*14,u=(1-v)*s*.96,y=1-Math.max(0,(m/t-.5)/.16);e.globalAlpha=Math.sin(v*Math.PI)*.32*a*Math.max(0,y),e.fillRect(m,u,c.size,c.size)}e.strokeStyle=r>.45?"#ffe3b8":"#b8d8eb",e.lineWidth=5.5;for(const[d,c]of[[t*.25,s*.63],[t*.4,s*.66]])for(let v=0;v<14;v++){const m=(o*.19+v/14)%1,u=d-m*28+Math.sin(m*9+o*1.05+d)*m*18,y=c-m*115;e.globalAlpha=.03*a*Math.sin(m*Math.PI)*(.4+.6*r),e.beginPath(),e.ellipse(u,y,4+m*12,16,.35*Math.sin(o+m*8),0,Y),e.stroke()}e.restore()}drawOverseerZeissGlass(e,t,s){const i=t*.315,a=s*.475,o=Math.min(t*.24,s*.335),r=this.elapsed;e.save(),e.translate(i,a),e.strokeStyle="rgba(154, 214, 242, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,o,0,Y),e.stroke(),e.save(),e.rotate(r*.035),e.strokeStyle="rgba(154, 214, 242, 0.34)",e.setLineDash([4,10]),e.beginPath(),e.arc(0,0,o*.84,0,Y),e.stroke(),e.setLineDash([]),e.restore();for(let d=0;d<4;d++)e.save(),e.rotate(d*Y/4),e.strokeStyle="rgba(154, 214, 242, 0.44)",e.lineWidth=1,e.beginPath(),e.moveTo(0,-o*.94),e.lineTo(0,-o*1.07),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.52)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,o*1.03,-.09,.09),e.stroke(),e.restore();e.strokeStyle="rgba(168, 222, 246, 0.22)",e.lineWidth=1;for(let d=0;d<72;d++){const c=d/72*Y,v=d%6===0;e.save(),e.rotate(c),e.beginPath(),e.moveTo(0,-o*.99),e.lineTo(0,-o*(v?.94:.965)),e.stroke(),e.restore()}const n=.28+this.voiceLevel*.42;e.strokeStyle="rgba(130, 214, 244, 0.62)",e.lineWidth=1.8,e.beginPath(),e.arc(0,0,o*1.06,Math.PI*.5-n,Math.PI*.5+n),e.stroke(),e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(170, 222, 244, 0.76)",e.textAlign="center",e.fillText(`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`,0,o*.76),e.fillStyle="rgba(244, 183, 112, 0.64)",e.fillText("R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419",0,o*.83),e.restore()}drawSkyReticle(e,t,s,i){const a=t*.5,o=s*.5,r=Math.min(t,s)*.38,n=e.createRadialGradient(a,o,r*.65,a,o,Math.hypot(t,s)*.56);if(n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,i==="sky_solar_brass"?"rgba(14,8,3,0.62)":"rgba(2,6,14,0.58)"),e.fillStyle=n,e.fillRect(0,0,t,s),e.save(),e.translate(a,o),i==="sky_zeiss"||i==="sky_zeiss_brass_ticks"||i==="sky_zeiss_outer_ring"){if(e.strokeStyle="rgba(186, 218, 242, 0.28)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r*.55,0,Y),e.stroke(),e.setLineDash([2,8]),e.beginPath(),e.arc(0,0,r*.78,0,Y),e.stroke(),e.setLineDash([]),e.fillStyle="#ebb062",e.beginPath(),e.arc(0,0,2.2,0,Y),e.fill(),i==="sky_zeiss_brass_ticks"){e.strokeStyle="rgba(244, 183, 112, 0.85)",e.lineWidth=2;for(let d=0;d<4;d++)e.save(),e.rotate(d*Y/4),e.beginPath(),e.moveTo(0,-r*.74),e.lineTo(0,-r*.85),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.34)",e.lineWidth=1,e.beginPath(),e.arc(0,0,10,0,Y),e.stroke()}else if(i==="sky_zeiss_outer_ring"){e.strokeStyle="rgba(244, 183, 112, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r*1.02,0,Y),e.stroke(),e.fillStyle="#f4c486";for(let d=0;d<180;d++){const c=d/180*Y,v=d%15===0,m=d%5===0,u=v?11:m?6:3;e.globalAlpha=v?.52:m?.28:.13,e.save(),e.rotate(c),e.fillRect(-.5,-r*1.02-u,v?1.3:.8,u),e.restore()}e.globalAlpha=1}}else if(i==="sky_solar_brass"){e.strokeStyle="rgba(255, 222, 172, 0.42)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r,0,Y),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.25)",e.beginPath(),e.arc(0,0,r*1.07,0,Y),e.stroke(),e.fillStyle="#ffdfae";for(let d=0;d<180;d++){const c=d/180*Y,v=d%15===0,m=d%5===0,u=v?15:m?9:4.5;e.globalAlpha=v?.85:m?.52:.24,e.save(),e.rotate(c),e.fillRect(-.7,-r*1.01-u,v?1.6:1,u),e.restore()}e.globalAlpha=.88,e.strokeStyle="#f4b770",e.lineWidth=2.4;for(let d=0;d<4;d++)e.save(),e.rotate(d*Y/4),e.beginPath(),e.moveTo(0,-r*.94),e.lineTo(0,-r*1.12),e.stroke(),e.restore()}e.restore()}drawInstrumentPlate(e,t,s,i){const a=t*.62,o=s*.5,r=Math.min(t*.32,s*.4),n=this.elapsed;e.fillStyle="#04070d",e.fillRect(0,0,t,s),e.save(),e.translate(a,o),e.save(),e.beginPath(),e.arc(0,0,r,0,Y),e.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&e.drawImage(this.smacsImg,-r*1.08,-r*1.08,r*2.16,r*2.16),e.strokeStyle=i==="instrument_solar_brass"?"rgba(244, 196, 128, 0.52)":"rgba(186, 222, 246, 0.46)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r*.72,0,Y),e.stroke(),e.beginPath(),e.arc(0,0,r*.42,0,Y),e.stroke();const d=e.createRadialGradient(0,0,r*.62,0,0,r*1.02);if(d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(2,6,12,0.78)"),e.fillStyle=d,e.fillRect(-r,-r,r*2,r*2),e.restore(),i==="instrument_zeiss")e.strokeStyle="rgba(200, 224, 244, 0.42)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,r*1.03,0,Y),e.stroke(),e.strokeStyle="rgba(235, 176, 98, 0.78)",e.lineWidth=2.2,e.setLineDash([42,16,10,18]),e.save(),e.rotate(n*.06),e.beginPath(),e.arc(0,0,r*1.08,0,Y),e.stroke(),e.restore(),e.setLineDash([]);else if(i==="instrument_zeiss_brass_arc"){e.strokeStyle="rgba(196, 226, 246, 0.45)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,r*1.025,0,Y),e.stroke(),e.strokeStyle="rgba(196, 226, 246, 0.24)",e.setLineDash([28,12,8,14]),e.save(),e.rotate(n*.05),e.beginPath(),e.arc(0,0,r*1.065,0,Y),e.stroke(),e.restore(),e.setLineDash([]),e.strokeStyle="rgba(196, 226, 246, 0.5)",e.lineWidth=1;for(let c=0;c<4;c++)e.save(),e.rotate(c*Y/4),e.beginPath(),e.moveTo(0,-r*.99),e.lineTo(0,-r*1.13),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.18)",e.lineWidth=2.6,e.beginPath(),e.arc(0,0,r*1.11,0,Y),e.stroke(),e.strokeStyle="#ffbe70",e.lineWidth=3.4,e.lineCap="round",e.beginPath(),e.arc(0,0,r*1.11,-Math.PI/2,-Math.PI/2+Y*this.lockProgress),e.stroke(),e.lineCap="butt"}else{e.strokeStyle="rgba(255, 226, 184, 0.56)",e.lineWidth=1.6,e.beginPath(),e.arc(0,0,r*1.02,0,Y),e.stroke(),e.strokeStyle="rgba(255, 218, 172, 0.28)",e.beginPath(),e.arc(0,0,r*1.11,0,Y),e.stroke(),e.fillStyle="#ffeacb";for(let c=0;c<180;c++)e.save(),e.rotate(c/180*Y),e.globalAlpha=c%15===0?.92:c%5===0?.58:.26,e.fillRect(-.8,r*1.03,c%15===0?1.8:1.1,c%15===0?18:c%5===0?10:5),e.restore();e.globalAlpha=1,e.strokeStyle="#ffbe70",e.lineWidth=4,e.beginPath(),e.arc(0,0,r*1.11,-Math.PI/2,-Math.PI/2+Y*this.lockProgress),e.stroke()}e.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}const ha={phantom_spouse:{speaker:"ACROSS THE TABLE",subtitle:"SUNDAY KITCHEN · SHIFT 1 MEMORY",lines:["You’re up early. Did they move the appointment? I thought it was Friday.","I left your shirt on the back of the chair. Still warm from the iron, if you hurry."],askChoices:["“What else is on the list for today?”","“Did it rain last night?”"],forwardChoices:["“It’s today. This morning. I didn’t want to wake you.”","“Still Friday in here, then. I’ll take it.”"],pruneChoice:"Release this room permanently · −18% Max Warmth"},phantom_upload_witness:{speaker:"INTAKE ASSISTANT",subtitle:"UPLOAD CLINIC · CALIBRATION DESK",lines:["Easy. Don’t sit up yet. Let your eyes adjust to the fluorescent strip.","We’ll run one warm-to-cold warmth check across the glass before we seal the session."],askChoices:["“How many copies are already out there?”","“Does the original remember this room?”"],forwardChoices:["“I’m steady. Start the calibration sweep.”"]},phantom_younger_self:{speaker:"IN THE GLASS",subtitle:"STEAMED BATHROOM MIRROR · AGE 22",lines:["The hot tap still knocks twice before it clears. You keep forgetting to tighten the watch strap.","Wipe the center once—not the whole mirror. Never clears the eyes anyway."],askChoices:["“Why are we keeping the old watch?”"],forwardChoices:["“Leave the steam on the glass. I remember enough.”"],pruneChoice:"Let the mirror go · −18% Max Warmth"}};function Es(l=28){return`<div class="vs-wave-bars" aria-hidden="true">${Array.from({length:l},(e,t)=>`<i style="--bar-h:${18+Math.round(Math.abs(Math.sin(t*.65))*74)}%;--bar-delay:${t*45%900}ms"></i>`).join("")}</div>`}function pa(l){const{stageId:e,variant:t,humanityPct:s,personaId:i,voicePulse:a}=l;if(e==="title")return t==="0"?`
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
          ${Ss()}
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
        ${Ss()}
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
    `;if(e==="dialogue_dream"){const o=ha[i],r=t==="a"?"is-brass":t==="c"?"is-orig-dream is-brass-hairline":"is-orig-dream",n=s>=65?"WARM MEMORY":s>=45?"COOLING MEMORY":"FADING ASH";return`
      <div class="vs-dream-left-caption">${o.subtitle}</div>
      <aside class="vs-dialogue-ribbon ${r} ${a?"is-pulsing":""}">
        <div class="vs-warmth-bar-row">
          <span>${n}</span>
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
          ${o.askChoices.map(d=>`<div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>${d}</span></div>`).join("")}
          ${o.forwardChoices.map((d,c)=>`<div class="vs-choice is-forward"><span class="vs-c-num">0${c+1}.</span><span>${d}</span></div>`).join("")}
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
    `:""}const ua={phantom_spouse:["base","lean","mug","window"],phantom_upload_witness:["base","lean","cup","listen"],phantom_younger_self:["base","wipe","sink","watch"]};class ma{host;root;mountOptics;mountDreamCanvas;mountDreamCloud;mountWakeup2D;mountCosmic;mountWalk;mountOverlayFx;stageOverlay;dockEl;restoreHudBtn;infoCardEl;controlsRailEl;walkHintEl;touchWalkBtn;splitHandleEl;echoToastEl;landmarkBadgeEl;modalBackdropEl;optics=null;dreamCanvas=null;dreamCloud=null;wakeup2D=null;cosmic=null;walkEngine=null;overlayFx;ambience=new Wi;storeData;stageId="title";variant="b";filterId="oneiric_mikoshi";filterIntensity=.82;splitCompareOn=!1;splitX=.5;draggingSplit=!1;autoGlideOn=!1;filterTourOn=!1;filterTourTimer=null;autoTourPhases=!1;phaseTourTimer=null;overseerPhase="point_bloom";humanityPct=90;voicePulse=!0;mirrorPruned=!1;personaId="phantom_spouse";postureKey="base";hudHidden=!1;modalKind="";echoTimer=null;copyStatusText="";linkCopiedText="";linkCopiedTimer=null;onKeyDownBound=e=>this.handleKeyDown(e);onSplitMoveBound=e=>this.handleSplitMove(e);onSplitUpBound=()=>{this.draggingSplit=!1};constructor(e){this.host=e,this.storeData=Fi();const t=Oi(window.location.search);t.stage&&(this.stageId=t.stage);const s=ve(this.stageId);t.variant?this.variant=t.variant:this.variant=$t(s,this.storeData),t.filter?this.filterId=t.filter:this.storeData[this.stageId]?.preferredFilter?this.filterId=this.storeData[this.stageId].preferredFilter:s.defaultFilter&&(this.filterId=s.defaultFilter),typeof t.intensity=="number"?this.filterIntensity=t.intensity:typeof this.storeData[this.stageId]?.preferredIntensity=="number"&&(this.filterIntensity=this.storeData[this.stageId].preferredIntensity),typeof t.split=="number"&&(this.splitCompareOn=!0,this.splitX=t.split),typeof t.warmth=="number"&&(this.humanityPct=t.warmth),t.phase&&(this.overseerPhase=t.phase),t.hudHidden&&(this.hudHidden=!0),this.root=document.createElement("div"),this.root.className="vs-root",this.root.innerHTML=`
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
      <div class="vs-walk-hint is-hidden">WASD WALK · DRAG LOOK · 1–5 FILTERS · 0 CLEAN · X SPLIT · C GLIDE</div>
      <button class="vs-touch-walk is-hidden" type="button" aria-label="Hold to walk forward">▲ WALK</button>
      <div class="vs-echo-toast" aria-live="polite"></div>
      <div class="vs-landmark-badge" aria-live="polite"></div>
      <div class="vs-modal-backdrop is-hidden" role="dialog" aria-modal="true"></div>
    `,this.host.innerHTML="",this.host.appendChild(this.root),this.mountOptics=this.root.querySelector(".vs-mount-optics"),this.mountDreamCanvas=this.root.querySelector(".vs-mount-dream-canvas"),this.mountDreamCloud=this.root.querySelector(".vs-mount-dream-cloud"),this.mountWakeup2D=this.root.querySelector(".vs-mount-wakeup-2d"),this.mountCosmic=this.root.querySelector(".vs-mount-cosmic"),this.mountWalk=this.root.querySelector(".vs-mount-walk"),this.mountOverlayFx=this.root.querySelector(".vs-mount-overlay-fx"),this.stageOverlay=this.root.querySelector(".vs-stage-overlay"),this.dockEl=this.root.querySelector(".vs-dock"),this.restoreHudBtn=this.root.querySelector(".vs-restore-hud"),this.infoCardEl=this.root.querySelector(".vs-info-card"),this.controlsRailEl=this.root.querySelector(".vs-controls-rail"),this.walkHintEl=this.root.querySelector(".vs-walk-hint"),this.touchWalkBtn=this.root.querySelector(".vs-touch-walk"),this.splitHandleEl=this.root.querySelector(".vs-split-handle"),this.echoToastEl=this.root.querySelector(".vs-echo-toast"),this.landmarkBadgeEl=this.root.querySelector(".vs-landmark-badge"),this.modalBackdropEl=this.root.querySelector(".vs-modal-backdrop"),this.overlayFx=new da(this.mountOverlayFx),this.restoreHudBtn.addEventListener("click",()=>this.toggleHud(!1));const i=()=>this.walkEngine?.setTouchWalk(!1);this.touchWalkBtn.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.walkEngine?.setTouchWalk(!0)}),this.touchWalkBtn.addEventListener("pointerup",i),this.touchWalkBtn.addEventListener("pointerleave",i),this.touchWalkBtn.addEventListener("pointercancel",i),this.splitHandleEl.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.draggingSplit=!0}),window.addEventListener("pointermove",this.onSplitMoveBound),window.addEventListener("pointerup",this.onSplitUpBound),window.addEventListener("pointercancel",this.onSplitUpBound),this.modalBackdropEl.addEventListener("click",a=>{a.target===this.modalBackdropEl&&this.closeModal()}),window.addEventListener("keydown",this.onKeyDownBound),this.activateCurrentStage(!1),this.exposeStudioApi()}exposeStudioApi(){const e=window;e.__i1419VisualStudio={setStage:(t,s)=>{this.stageId=t;const i=ve(t);this.variant=s&&i.variants.some(a=>a.key===s)?s:$t(i,this.storeData),i.defaultFilter&&(this.filterId=i.defaultFilter),this.activateCurrentStage(!1)},setVariant:t=>this.setVariant(t),setFilter:t=>{this.filterId=t,this.walkEngine?.setFilter(t),this.renderControlsRail()},setIntensity:t=>{this.filterIntensity=Math.max(0,Math.min(1,t)),this.walkEngine?.setIntensity(this.filterIntensity),this.renderControlsRail()},setSplit:t=>{const s=t>.01&&t<.99;this.splitCompareOn=s,s&&(this.splitX=t),this.walkEngine?.setSplitCompare(s?this.splitX:0);const a=ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.updateSplitHandleUi(a),this.renderControlsRail()},setWarmth:t=>{this.humanityPct=Math.max(18,Math.min(100,Math.round(t))),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.renderStageOverlay(),this.renderControlsRail()},setOverseerPhase:(t,s=!1)=>{this.overseerPhase=t,this.activateCurrentStage(!1),s&&this.cosmic?.replayColdStartBloom()},setMirrorPruned:t=>{this.mirrorPruned=t,this.walkEngine?.setMirrorPruned(t),this.renderControlsRail()},setPersona:(t,s="base")=>{this.personaId=t,this.postureKey=s,this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderStageOverlay(),this.renderControlsRail()},setHudHidden:t=>this.toggleHud(t),teleportWalk:t=>this.walkEngine?.teleportTo(t),getWalkPose:()=>this.walkEngine?.getPose()??null,setWalkPose:(t,s,i,a,o=!1)=>this.walkEngine?.setPose(t,s,i,a,o),setCosmicOrbit:(t,s)=>this.cosmic?.setOrbit(t,s)}}ensureOptics(){return this.optics||(this.optics=new ci(this.mountOptics,()=>{},()=>{})),this.optics}ensureDreamCanvas(){return this.dreamCanvas||(this.dreamCanvas=new di(this.mountDreamCanvas)),this.dreamCanvas}ensureDreamCloud(){return this.dreamCloud||(this.dreamCloud=new pi(this.mountDreamCloud,{onEnterPersona:e=>{this.showEchoToast({tag:"DREAM CLOUD ROOM",title:e.replace("phantom_","").replace(/_/g," "),whisper:"Original 2D Cloud entry clicked — compare against the Open 3D Hub variants!"})},onMemoryFlash:e=>{this.showEchoToast({tag:e.sensoryTag,title:e.title,whisper:e.whisper})},onAudioCue:()=>{},onWakeThreshold:()=>{this.showEchoToast({tag:"WAKE THRESHOLD",title:"Return to Sky",whisper:"Original 2D Dream Cloud wake threshold reached."})}}),this.dreamCloud.configure({shift:1,humanity:this.humanityPct,anomalyBleed:12,activePersonaId:"phantom_spouse",cachedPersonaIds:["phantom_spouse","phantom_younger_self","phantom_parent"],prunedPersonas:[],visitedRoomsThisShift:["phantom_spouse"],requiredRoomsBeforeWake:1})),this.dreamCloud}ensureWakeup2D(){return this.wakeup2D||(this.wakeup2D=new hi(this.mountWakeup2D)),this.wakeup2D}ensureCosmic(){return this.cosmic||(this.cosmic=new Ki(this.mountCosmic)),this.cosmic}ensureWalkEngine(){return this.walkEngine||(this.walkEngine=new ca(this.mountWalk,{onEchoTriggered:e=>{this.showEchoToast({tag:e.tag,title:e.title,whisper:e.whisper})},onLandmarkProximity:e=>{e?(this.landmarkBadgeEl.textContent=`${e.label}  ·  ${e.cue}`,this.landmarkBadgeEl.classList.add("is-visible")):this.landmarkBadgeEl.classList.remove("is-visible")}})),this.walkEngine}deactivateAllRenderers(){this.mountOptics.classList.add("is-hidden"),this.mountDreamCanvas.classList.add("is-hidden"),this.mountDreamCloud.classList.add("is-hidden"),this.mountWakeup2D.classList.add("is-hidden"),this.mountCosmic.classList.add("is-hidden"),this.mountWalk.classList.add("is-hidden"),this.optics?.setActive(!1),this.dreamCanvas?.setActive(!1),this.dreamCloud?.setActive(!1),this.wakeup2D?.setActive(!1),this.cosmic?.setActive(!1),this.walkEngine?.setActive(!1),this.overlayFx.setKind("none"),this.landmarkBadgeEl.classList.remove("is-visible")}setStage(e){if(this.stageId===e)return;this.stageId=e;const t=ve(e);this.variant=$t(t,this.storeData);const s=this.storeData[e]?.preferredFilter;s&&je.some(a=>a.id===s)?this.filterId=s:t.defaultFilter&&(this.filterId=t.defaultFilter);const i=this.storeData[e]?.preferredIntensity;typeof i=="number"&&(this.filterIntensity=i),this.activateCurrentStage(!1)}setVariant(e){const t=ve(this.stageId);if(!t.variants.some(i=>i.key===e))return;const s=t.supportsWalk&&this.variant!=="0"&&e!=="0";this.variant=e,this.activateCurrentStage(s)}activateCurrentStage(e){this.deactivateAllRenderers(),this.stageId!=="overseer_wakeup"&&this.autoTourPhases&&this.setPhaseTour(!1);const t=ve(this.stageId);!t.supportsWalk&&this.filterTourOn&&this.setFilterTour(!1);const s=this.variant;let i=!1;if(this.stageId==="title"){if(s==="0"||s==="b"||s==="c"||s==="d"){const o=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),o.setAmbientDrift(!0),o.setActive(!0)}if(s!=="0"){const o=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),o.configure({subject:s==="d"?"bronze_probe":"first_signal",mode:"title",transparentBg:s!=="a",frameAlignment:"right",zeissTint:s==="c"?.78:s==="b"?.12:s==="d"?.22:0}),o.setVoicePulseEnabled(this.voicePulse),o.setActive(!0)}}else if(this.stageId==="overseer_wakeup"){const o=Ve.find(r=>r.id===this.overseerPhase)??Ve[0];if(s==="0"){const r=this.ensureWakeup2D();this.mountWakeup2D.classList.remove("is-hidden"),r.setPhase(o.animCue),r.setActive(!0)}else{const r=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),r.configure({subject:"first_signal",mode:"wake",phase:this.overseerPhase,frameAlignment:"left",transparentBg:!1,zeissTint:s==="c"?.85:s==="b"?.28:0}),r.setVoicePulseEnabled(this.voicePulse),r.setActive(!0),s==="b"&&(this.overlayFx.setOverseerPhaseLabel(o.label),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind("overseer_zeiss_glass"))}}else if(this.stageId==="sibling_comms"){if(s==="0"||s==="b"||s==="c"){const o=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),o.setAmbientDrift(!0),o.setActive(!0)}if(s==="a"||s==="b"){const o=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),o.configure({subject:"first_signal",mode:"radio",frameAlignment:"left",transparentBg:s==="b",zeissTint:s==="b"?.22:0,relayMintTint:s==="b"?.88:0}),o.setVoicePulseEnabled(this.voicePulse),o.setActive(!0)}}else if(t.supportsWalk)if(this.stageId==="dream_hub"&&s==="0"){const o=this.ensureDreamCloud();this.mountDreamCloud.classList.remove("is-hidden"),o.setActive(!0)}else{i=!0;const o=this.ensureWalkEngine();this.mountWalk.classList.remove("is-hidden");const{layout:r,biome:n}=this.resolveWalkScene(this.stageId,s);o.loadScene(r,n,e),o.setFilter(this.filterId),o.setIntensity(this.filterIntensity),o.setSplitCompare(this.splitCompareOn?this.splitX:0),o.setWarmth(this.humanityPct),o.setMirrorPruned(this.mirrorPruned),o.setAutoGlide(this.autoGlideOn),o.setActive(!0)}else if(this.stageId==="dialogue_dream"){const o=this.ensureDreamCanvas();this.mountDreamCanvas.classList.remove("is-hidden"),o.setWakeProgress(1),o.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),o.setActive(!0),s!=="0"&&(this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(s==="a"?"dream_motes_warm":s==="b"?"dream_motes_whisper":"dream_motes_halo"))}else if(this.stageId==="sky_optics"){const o=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),o.setAmbientDrift(!1),o.setParameters(1420,.72,24,2,2,.15,.25,.45,this.humanityPct),o.setActive(!0);const r={0:"sky_zeiss",a:"sky_solar_brass",b:"sky_zeiss_brass_ticks",c:"sky_zeiss_outer_ring"};this.overlayFx.setKind(r[s]??"sky_zeiss")}else if(this.stageId==="hibernation_instruments")if(s==="c"){const o=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),o.configure({subject:"first_signal",mode:"hibernation",frameAlignment:"right",transparentBg:!1,zeissTint:.62}),o.setVoicePulseEnabled(!1),o.setActive(!0)}else{const o={0:"instrument_zeiss",a:"instrument_solar_brass",b:"instrument_zeiss_brass_arc"};this.overlayFx.setKind(o[s]??"instrument_zeiss_brass_arc")}const a=this.stageId==="overseer_wakeup"||this.stageId==="sibling_comms"||this.stageId==="dialogue_dream";this.root.classList.toggle("has-right-ribbon",a),this.ambience.setMood(t.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.walkHintEl.classList.toggle("is-hidden",!i||this.hudHidden),this.touchWalkBtn.classList.toggle("is-hidden",!i||this.hudHidden),this.updateSplitHandleUi(i),this.syncBrowserUrl(),this.renderStageOverlay(),this.renderChrome()}resolveWalkScene(e,t){return e==="dream_hub"?{layout:"open_hub",biome:t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"drowned_cathedral":"eclipse_ruins"}:e==="dream_walk_kitchen"?{layout:"pilgrimage_kitchen",biome:t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"liminal_nocturne":"eclipse_ruins"}:e==="dream_walk_mirror"?{layout:"pilgrimage_mirror",biome:t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"drowned_cathedral":"eclipse_ruins"}:{layout:"pilgrimage_threshold",biome:t==="b"?"twilight_mist":t==="c"?"astral_glass":t==="d"?"liminal_nocturne":"eclipse_ruins"}}handleSplitMove(e){if(!this.draggingSplit)return;const t=this.root.getBoundingClientRect();t.width<=0||(this.splitX=Math.max(.08,Math.min(.92,(e.clientX-t.left)/t.width)),this.walkEngine?.setSplitCompare(this.splitX),this.updateSplitHandleUi(!0))}updateSplitHandleUi(e){const t=e&&this.splitCompareOn;this.splitHandleEl.classList.toggle("is-hidden",!t),t&&(this.splitHandleEl.style.left=`${(this.splitX*100).toFixed(2)}%`)}renderStageOverlay(){this.stageOverlay.innerHTML=pa({stageId:this.stageId,variant:this.variant,humanityPct:this.humanityPct,personaId:this.personaId,voicePulse:this.voicePulse})}renderChrome(){const e=ve(this.stageId),t=this.storeData[this.stageId],s=e.variants.find(o=>o.key===this.variant)??e.variants[0],i=t?.pick===this.variant,a=!!t?.notes?.[this.variant]?.trim();this.dockEl.classList.toggle("is-hidden",this.hudHidden),this.restoreHudBtn.classList.toggle("is-visible",this.hudHidden),this.infoCardEl.classList.toggle("is-hidden",this.hudHidden),this.controlsRailEl.classList.toggle("is-hidden",this.hudHidden),this.dockEl.innerHTML=`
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
    `,this.renderControlsRail()}renderControlsRail(){const e=ve(this.stageId),t=[];if(e.supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){const d=je.filter(u=>u.category==="clean"),c=je.filter(u=>u.category==="psychedelic"),v=je.find(u=>u.id===this.filterId);t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Psychedelic 3D</span>
          ${c.map(u=>`<button class="vs-chip is-psych ${u.id===this.filterId?"is-active":""}" data-filter="${u.id}" type="button" title="${u.shortDesc}">${u.label}</button>`).join("")}
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Clean Ref</span>
          ${d.map(u=>`<button class="vs-chip ${u.id===this.filterId?"is-active":""}" data-filter="${u.id}" type="button" title="${u.shortDesc}">${u.label}</button>`).join("")}
          <span class="vs-control-sep"></span>
          <span class="vs-control-label">Intensity</span>
          <span class="vs-slider-wrap">
            <input id="vs-intensity-slider" type="range" min="0" max="100" step="1" value="${Math.round(this.filterIntensity*100)}" />
            <span class="vs-slider-val" id="vs-intensity-val">${Math.round(this.filterIntensity*100)}%</span>
          </span>
          <button class="vs-chip is-compare ${this.splitCompareOn?"is-active":""}" data-act="toggle-split" type="button" title="Compare raw Clean 3D (left) vs Psychedelic Filter (right) (X)">${this.splitCompareOn?"⇆ Split ON":"⇆ Split (X)"}</button>
          <button class="vs-chip is-compare ${this.autoGlideOn?"is-active":""}" data-act="toggle-glide" type="button" title="Hands-free cinematic walk & look (C)">${this.autoGlideOn?"❚❚ Glide ON":"▶ Auto-Glide (C)"}</button>
          <button class="vs-chip is-psych ${this.filterTourOn?"is-active":""}" data-act="toggle-filter-tour" type="button" title="Auto-glide and cycle all 5 organic-psychedelic filters every 6s (T)">${this.filterTourOn?"❚❚ 5-Filter Tour":"✦ 5-Filter Tour (T)"}</button>
        </div>
        ${v?`<div class="vs-filter-caption">${v.shortDesc}</div>`:""}
      `);const m=this.walkEngine?.getLandmarks()??[];m.length>0&&t.push(`
          <div class="vs-control-row">
            <span class="vs-control-label">Jump To</span>
            ${m.map(u=>`<button class="vs-chip" data-landmark="${u.id}" type="button">${u.label}</button>`).join("")}
            ${this.stageId==="dream_hub"||this.stageId==="dream_walk_threshold"?`<button class="vs-chip is-danger ${this.mirrorPruned?"is-active":""}" data-act="toggle-prune" type="button">${this.mirrorPruned?"✕ Mirror Pruned":"Prune Mirror"}</button>`:""}
          </div>
        `)}if(e.supportsOverseerPhase&&t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Briefing Phase</span>
          ${Ve.map(d=>`<button class="vs-chip ${d.id===this.overseerPhase?"is-active":""}" data-phase="${d.id}" type="button">${d.label}</button>`).join("")}
          ${this.variant!=="0"?'<button class="vs-chip" data-act="replay-bloom" type="button">↻ Replay Point → Black Hole</button>':""}
          <button class="vs-chip is-compare ${this.autoTourPhases?"is-active":""}" data-act="toggle-phase-tour" type="button">${this.autoTourPhases?"❚❚ Tour ON":"▶ Auto-Tour Phases"}</button>
        </div>
      `),e.supportsPosture){const d=ua[this.personaId];t.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Portrait</span>
          <button class="vs-chip ${this.personaId==="phantom_spouse"?"is-active":""}" data-persona="phantom_spouse" type="button">Spouse · Kitchen</button>
          <button class="vs-chip ${this.personaId==="phantom_upload_witness"?"is-active":""}" data-persona="phantom_upload_witness" type="button">Intake · Clinic</button>
          <button class="vs-chip ${this.personaId==="phantom_younger_self"?"is-active":""}" data-persona="phantom_younger_self" type="button">Younger Self · Mirror</button>
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Posture Glaze</span>
          ${d.map(c=>`<button class="vs-chip ${c===this.postureKey?"is-active":""}" data-posture="${c}" type="button">${c}</button>`).join("")}
        </div>
      `)}const i=[];if(e.supportsWarmth&&i.push(`
        <span class="vs-control-label">Warmth H%</span>
        <span class="vs-slider-wrap">
          <input id="vs-warmth-slider" type="range" min="18" max="100" step="1" value="${this.humanityPct}" />
          <span class="vs-slider-val" id="vs-warmth-val">${this.humanityPct}%</span>
        </span>
      `),e.supportsVoicePulse&&i.push(`
        <button class="vs-chip ${this.voicePulse?"is-active":""}" data-act="toggle-voice" type="button">${this.voicePulse?"● Voice Pulse ON":"○ Voice Pulse OFF"}</button>
      `),i.length>0&&t.push(`<div class="vs-control-row">${i.join("")}</div>`),t.length===0){this.controlsRailEl.classList.add("is-hidden"),this.controlsRailEl.innerHTML="";return}this.controlsRailEl.classList.toggle("is-hidden",this.hudHidden),this.controlsRailEl.innerHTML=t.join(""),this.controlsRailEl.querySelectorAll("[data-filter]").forEach(d=>{d.addEventListener("click",()=>{const c=d.dataset.filter;this.filterId=c;const v=this.storeData[this.stageId]??={notes:{}};v.preferredFilter=c,v.preferredIntensity=this.filterIntensity,ot(this.storeData),this.walkEngine?.setFilter(c),this.renderControlsRail()})});const a=this.controlsRailEl.querySelector("#vs-intensity-slider"),o=this.controlsRailEl.querySelector("#vs-intensity-val");a?.addEventListener("input",()=>{const d=Number(a.value);this.filterIntensity=d/100,o&&(o.textContent=`${d}%`),this.walkEngine?.setIntensity(this.filterIntensity);const c=this.storeData[this.stageId]??={notes:{}};c.preferredIntensity=this.filterIntensity,ot(this.storeData)}),this.controlsRailEl.querySelector('[data-act="toggle-split"]')?.addEventListener("click",()=>{this.toggleSplitCompare()}),this.controlsRailEl.querySelector('[data-act="toggle-glide"]')?.addEventListener("click",()=>{this.toggleAutoGlide()}),this.controlsRailEl.querySelector('[data-act="toggle-filter-tour"]')?.addEventListener("click",()=>{this.setFilterTour(!this.filterTourOn)}),this.controlsRailEl.querySelectorAll("[data-landmark]").forEach(d=>{d.addEventListener("click",()=>{this.walkEngine?.teleportTo(d.dataset.landmark)})}),this.controlsRailEl.querySelector('[data-act="toggle-prune"]')?.addEventListener("click",()=>{this.mirrorPruned=!this.mirrorPruned,this.walkEngine?.setMirrorPruned(this.mirrorPruned),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-phase]").forEach(d=>{d.addEventListener("click",()=>{this.overseerPhase=d.dataset.phase,this.activateCurrentStage(!1)})}),this.controlsRailEl.querySelector('[data-act="replay-bloom"]')?.addEventListener("click",()=>{this.overseerPhase="point_bloom",this.cosmic?.replayColdStartBloom(),this.renderControlsRail()}),this.controlsRailEl.querySelector('[data-act="toggle-phase-tour"]')?.addEventListener("click",()=>{this.setPhaseTour(!this.autoTourPhases)}),this.controlsRailEl.querySelectorAll("[data-persona]").forEach(d=>{d.addEventListener("click",()=>{this.personaId=d.dataset.persona,this.postureKey="base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.renderStageOverlay(),this.renderControlsRail()})}),this.controlsRailEl.querySelectorAll("[data-posture]").forEach(d=>{d.addEventListener("click",()=>{this.postureKey=d.dataset.posture??"base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderControlsRail()})});const r=this.controlsRailEl.querySelector("#vs-warmth-slider"),n=this.controlsRailEl.querySelector("#vs-warmth-val");r?.addEventListener("input",()=>{this.humanityPct=Number(r.value),n&&(n.textContent=`${this.humanityPct}%`),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.ambience.setMood(e.supportsWalk||this.stageId==="dialogue_dream",this.humanityPct),this.renderStageOverlay()}),this.controlsRailEl.querySelector('[data-act="toggle-voice"]')?.addEventListener("click",()=>{this.voicePulse=!this.voicePulse,this.cosmic?.setVoicePulseEnabled(this.voicePulse),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.renderStageOverlay(),this.renderControlsRail()})}togglePick(){const e=this.storeData[this.stageId]??={notes:{}};e.pick===this.variant?delete e.pick:(e.pick=this.variant,ve(this.stageId).supportsEerieFilter&&(e.preferredFilter=this.filterId,e.preferredIntensity=this.filterIntensity)),ot(this.storeData),this.renderChrome()}stepStage(e){const t=ke.findIndex(i=>i.id===this.stageId),s=ke[(t+e+ke.length)%ke.length];this.setStage(s.id)}stepVariant(e){const t=ve(this.stageId),s=t.variants.findIndex(a=>a.key===this.variant),i=t.variants[(s+e+t.variants.length)%t.variants.length];this.setVariant(i.key)}toggleHud(e){this.hudHidden=e,this.renderChrome();const s=ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.walkHintEl.classList.toggle("is-hidden",!s||this.hudHidden),this.touchWalkBtn.classList.toggle("is-hidden",!s||this.hudHidden)}syncBrowserUrl(){try{const e=ve(this.stageId),t=Bi({stageId:this.stageId,variant:this.variant,supportsWalk:e.supportsWalk,supportsOverseerPhase:e.supportsOverseerPhase,supportsWarmth:e.supportsWarmth,filterId:this.filterId,intensity:this.filterIntensity,splitCompareOn:this.splitCompareOn,splitX:this.splitX,humanityPct:this.humanityPct,overseerPhase:this.overseerPhase});window.history.replaceState(null,"",`${window.location.pathname}${t}`)}catch{}}copyDeepLink(){this.syncBrowserUrl();const e=window.location.href;navigator.clipboard?.writeText(e).catch(()=>{}),this.linkCopiedText="✓ URL",this.linkCopiedTimer!==null&&window.clearTimeout(this.linkCopiedTimer),this.linkCopiedTimer=window.setTimeout(()=>{this.linkCopiedText="",this.renderChrome()},1800),this.renderChrome()}showEchoToast(e){const t=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");this.echoToastEl.innerHTML=`
      <div class="vs-echo-tag">${t(e.tag)}</div>
      <div class="vs-echo-title">${t(e.title)}</div>
      <div class="vs-echo-whisper">“${t(e.whisper)}”</div>
    `,this.echoToastEl.classList.add("is-visible"),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.echoTimer=window.setTimeout(()=>{this.echoToastEl.classList.remove("is-visible")},4600)}openModal(e){this.modalKind=e,this.copyStatusText="",this.modalBackdropEl.classList.remove("is-hidden"),this.renderModal()}closeModal(){this.modalKind="",this.modalBackdropEl.classList.add("is-hidden"),this.modalBackdropEl.innerHTML="",this.renderChrome()}renderModal(){if(this.modalKind==="note"){const a=ve(this.stageId),o=a.variants.find(c=>c.key===this.variant)??a.variants[0],r=this.storeData[this.stageId]??={notes:{}},n=r.notes[this.variant]??"";this.modalBackdropEl.innerHTML=`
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
      `;const d=this.modalBackdropEl.querySelector("#vs-note-input");d&&(d.value=n,d.focus(),d.addEventListener("input",()=>{r.notes[this.variant]=d.value,ot(this.storeData)})),this.modalBackdropEl.querySelectorAll('[data-m="close"]').forEach(c=>c.addEventListener("click",()=>this.closeModal())),this.modalBackdropEl.querySelector('[data-m="board"]')?.addEventListener("click",()=>this.openModal("board"));return}const e=new Map;for(const a of ke){const o=e.get(a.groupLabel)??[];o.push(a),e.set(a.groupLabel,o)}const t=ke.filter(a=>!!this.storeData[a.id]?.pick).length,s=[...e.entries()].map(([a,o])=>`
        <div>
          <div class="vs-board-group-title">${a}</div>
          <div class="vs-board-grid">
            ${o.map(r=>{const n=this.storeData[r.id],d=n?.pick?r.variants.find(v=>v.key===n.pick):null,c=n?.notes&&Object.values(n.notes).some(v=>!!v?.trim());return`
                  <button class="vs-board-item ${r.id===this.stageId?"is-current":""}" data-jump="${r.id}" type="button">
                    <div class="vs-board-item-top">
                      <span>${String(r.index).padStart(2,"0")} · ${r.variants.length} VARIANTS</span>
                      <span>${c?"✎ NOTE":""}</span>
                    </div>
                    <div class="vs-board-item-title">${r.title}</div>
                    <div class="vs-board-item-pick">${d?`★ ${d.badge} · ${d.name}`:"— Not picked yet"}</div>
                  </button>
                `}).join("")}
          </div>
        </div>
      `).join(""),i=`
      <div>
        <div class="vs-board-group-title">★ CLAUDE OPUS CURATED TRAILER PICKS (1-CLICK JUMP)</div>
        <div class="vs-board-grid">
          ${gs.map(a=>`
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
    `,this.modalBackdropEl.querySelectorAll("[data-opus]").forEach(a=>{a.addEventListener("click",()=>{const o=Number(a.dataset.opus),r=gs.find(n=>n.rank===o);r&&(this.closeModal(),this.applyOpusPreset(r))})}),this.modalBackdropEl.querySelectorAll("[data-jump]").forEach(a=>{a.addEventListener("click",()=>{const o=a.dataset.jump;this.closeModal(),this.setStage(o)})}),this.modalBackdropEl.querySelector('[data-m="close"]')?.addEventListener("click",()=>this.closeModal()),this.modalBackdropEl.querySelector('[data-m="export"]')?.addEventListener("click",()=>this.downloadMarkdown()),this.modalBackdropEl.querySelector('[data-m="copy"]')?.addEventListener("click",()=>{const a=ys(this.storeData);navigator.clipboard?.writeText(a).then(()=>{this.copyStatusText="✓ COPIED",this.renderModal()})})}applyOpusPreset(e){this.stageId=e.stageId,this.variant=e.variant,this.splitCompareOn=!1,typeof e.warmthPct=="number"&&(this.humanityPct=e.warmthPct),e.filter&&(this.filterId=e.filter),typeof e.intensity=="number"&&(this.filterIntensity=e.intensity),e.stageId==="dialogue_dream"&&(this.personaId="phantom_spouse",this.postureKey="base"),this.activateCurrentStage(!1),e.landmark&&this.walkEngine?.teleportTo(e.landmark)}downloadMarkdown(){const e=ys(this.storeData),t=new Blob([e],{type:"text/markdown;charset=utf-8"}),s=URL.createObjectURL(t),i=document.createElement("a");i.href=s,i.download="instance-1419-visual-direction.md",i.click(),window.setTimeout(()=>URL.revokeObjectURL(s),3e3)}toggleSplitCompare(){ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.splitCompareOn=!this.splitCompareOn,this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0),this.updateSplitHandleUi(!0),this.renderControlsRail())}setPhaseTour(e){this.autoTourPhases=e,this.phaseTourTimer!==null&&(window.clearInterval(this.phaseTourTimer),this.phaseTourTimer=null),e&&(this.phaseTourTimer=window.setInterval(()=>{if(this.stageId!=="overseer_wakeup"){this.setPhaseTour(!1);return}const t=Ve.findIndex(i=>i.id===this.overseerPhase),s=Ve[(t+1)%Ve.length];this.overseerPhase=s.id,this.activateCurrentStage(!1),s.id==="point_bloom"&&this.cosmic?.replayColdStartBloom()},4500)),this.renderControlsRail()}toggleAutoGlide(){ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")&&(this.autoGlideOn=!this.autoGlideOn,this.walkEngine?.setAutoGlide(this.autoGlideOn),this.renderControlsRail())}setFilterTour(e){const s=ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");if(!(e&&!s)){if(this.filterTourOn=e,this.filterTourTimer!==null&&(window.clearInterval(this.filterTourTimer),this.filterTourTimer=null),e){this.autoGlideOn||(this.autoGlideOn=!0,this.walkEngine?.setAutoGlide(!0));const i=je.filter(a=>a.category==="psychedelic");this.filterTourTimer=window.setInterval(()=>{if(!ve(this.stageId).supportsWalk||this.stageId==="dream_hub"&&this.variant==="0"){this.setFilterTour(!1);return}const o=i.findIndex(n=>n.id===this.filterId),r=i[(o+1)%i.length];this.filterId=r.id,this.walkEngine?.setFilter(r.id),this.syncBrowserUrl(),this.showEchoToast({tag:"5-FILTER TOUR",title:r.label,whisper:r.shortDesc}),this.renderControlsRail()},6e3)}this.renderControlsRail()}}selectFilterByHotkey(e){if(!(ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")))return!1;const a={0:"filmic_clean",1:"oneiric_mikoshi",2:"impasto_reverie",3:"opaline_mirage",4:"lucid_palimpsest",5:"velvet_phosphene"}[e];if(!a)return!1;this.filterId=a;const o=this.storeData[this.stageId]??={notes:{}};return o.preferredFilter=a,o.preferredIntensity=this.filterIntensity,ot(this.storeData),this.walkEngine?.setFilter(a),this.renderControlsRail(),!0}handleKeyDown(e){if(e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLInputElement){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}if(!(e.ctrlKey||e.metaKey||e.altKey)){if(this.modalKind){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}e.key==="["?(e.preventDefault(),this.stepVariant(-1)):e.key==="]"?(e.preventDefault(),this.stepVariant(1)):e.key.toLowerCase()==="p"?(e.preventDefault(),this.togglePick()):e.key.toLowerCase()==="v"?(e.preventDefault(),this.openModal("board")):e.key.toLowerCase()==="n"?(e.preventDefault(),this.openModal("note")):e.key.toLowerCase()==="h"?(e.preventDefault(),this.toggleHud(!this.hudHidden)):e.key.toLowerCase()==="c"?(e.preventDefault(),this.toggleAutoGlide()):e.key.toLowerCase()==="t"?(e.preventDefault(),this.setFilterTour(!this.filterTourOn)):e.key.toLowerCase()==="x"?(e.preventDefault(),this.toggleSplitCompare()):/^[0-5]$/.test(e.key)&&this.selectFilterByHotkey(e.key)&&e.preventDefault()}}dispose(){window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("pointermove",this.onSplitMoveBound),window.removeEventListener("pointerup",this.onSplitUpBound),window.removeEventListener("pointercancel",this.onSplitUpBound),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.phaseTourTimer!==null&&window.clearInterval(this.phaseTourTimer),this.filterTourTimer!==null&&window.clearInterval(this.filterTourTimer),this.linkCopiedTimer!==null&&window.clearTimeout(this.linkCopiedTimer),this.optics?.dispose(),this.dreamCanvas?.dispose(),this.dreamCloud?.dispose(),this.wakeup2D?.setActive(!1),this.cosmic?.dispose(),this.walkEngine?.dispose(),this.overlayFx.dispose(),this.ambience.dispose();const e=window;delete e.__i1419VisualStudio,this.root.remove()}}function wa(l){return new ma(l)}export{ma as VisualStudioApp,wa as mountVisualStudio};
