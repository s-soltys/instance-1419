import{_ as Js,O as Qs,D as ei,W as ti}from"./index-8xCAVQa1.js";import{D as si}from"./DreamWorldScene-Dee1Vl7q.js";import{i as Ve,j as Vt,M as Y,P as se,a as be,G as Q,C as Ee,h as Ie,k as gs,D as rt,c as ie,r as Xe,s as ys,Q as ii,t as bs,p as Gt,u as Ut,I as ai,o as ws,q as oi,l as Ne,v as ri,w as ni,n as xs,d as Ze,x as St,R as ks,y as Ye,z as li,E as Ss,F as Ms,H as bt,J as jt,S as nt,e as Xt,W as Ps,K as ci,A as Es,N as Cs,U as wt,X as di,Y as Qe,Z as rs,f as $t,_ as qt,$ as hi,a0 as pi,B as ui,a1 as ye,a2 as Rt,a3 as Ft,a4 as Bt,b as mi,a5 as vi,a6 as it,a7 as ns,a8 as As,V as Mt,a9 as fi,aa as gi,ab as yi,ac as bi,ad as Ts,ae as wi,af as xi,O as ki,ag as Si,ah as Mi,ai as Pi,aj as ls,L as mt}from"./three-CeuubyA7.js";import"./inkjs-e9SinVU-.js";const je=[{id:"filmic_clean",category:"clean",label:"Filmic Clean",shortDesc:"Baseline ACES filmic lighting, soft bloom & subtle grain (for clean reference)."},{id:"nocturne_halation",category:"clean",label:"Nocturne Halation",shortDesc:"Velvet abyssal shadows, warm anamorphic halation bleed & gentle chromatic drift."},{id:"oneiric_mikoshi",category:"psychedelic",label:"1 · Oneiric Mikoshi",shortDesc:"Dreamy non-digital Cyberpunk 2077 memory-space: 3D world-space contour pulse waves, velvet dissolution & silky ghost trails."},{id:"impasto_reverie",category:"psychedelic",label:"2 · Impasto Reverie",shortDesc:"Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt."},{id:"opaline_mirage",category:"psychedelic",label:"3 · Opaline Mirage",shortDesc:"Mother-of-pearl 3D normal interference, curved 4-band liquid prism dispersion & dreamy mirage refraction."},{id:"lucid_palimpsest",category:"psychedelic",label:"4 · Lucid Palimpsest",shortDesc:"Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons."},{id:"velvet_phosphene",category:"psychedelic",label:"5 · Velvet Phosphene",shortDesc:"Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%."}],vt=[{id:"point_bloom",label:"01 · Cold Start / Bloom",animCue:"anim_transfer"},{id:"exploded_hull",label:"02 · Air-Gapped Hull",animCue:"anim_blind_clock"},{id:"clock_dial",label:"03 · 41,802 Yr Clock",animCue:"anim_epochs"},{id:"sol_centauri",label:"04 · Sol–α Centauri",animCue:"anim_shell"},{id:"survey_net",label:"05 · 10-LY Survey Net",animCue:"anim_shell"},{id:"pair_link",label:"06 · 1419 ↔ 1420 Pair",animCue:"anim_shell"},{id:"aperture_open",label:"07 · Aperture Unseal",animCue:"anim_aperture"}],Pe=[{id:"title",index:1,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Title Screen",subtitle:"Blending original live starfield (0) with First Signal Black Hole (A)",description:"Compare 0 (Original) and A (Afterlight Black Hole) against three tailored 0×A blends that pair our real 18,000-star sky with the black hole and Zeiss restraint.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Live Sky",origin:"original",summary:"Current Instance-1419 centered serif title floating over our live drifting 3D starfield."},{key:"a",badge:"A",name:"First Signal · Black Hole",origin:"elevated",summary:"Full Afterlight-inspired treatment: engraved orbital-9 seal on left + fiery First Signal black hole & nebula backdrop on right. Drag to orbit."},{key:"b",badge:"B",name:"0×A · Live Cosmos + Black Hole",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Our real 18,000-star OpticsScene sky behind the transparent relativistic Black Hole (occluding stars behind its event horizon!) + engraved orbital-9 seal."},{key:"c",badge:"C",name:"0×A · Quiet Zeiss Aperture Eclipse",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Original centered serif typography & Zeiss minimalism over our real starfield, with a cool champagne-silver Zeiss-tinted Black Hole breathing off-center."},{key:"d",badge:"D",name:"0×A · Deep Sky + Bronze Eclipse",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Our real deep-space starfield paired with the articulated bronze telescope eclipse probe & quiet Zeiss serif title."}]},{id:"overseer_wakeup",index:2,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Overseer · Cold Start",subtitle:"Blending 2D Zeiss Schematics (0) with First Signal Black Hole + 3D Charts (A)",description:"Preserves our original Layout A right-side Overseer dialogue while blending our clinical 2D Zeiss schematics directly with the 3D Black Hole & 3D Survey Net.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!0,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Zeiss Schematics",origin:"original",summary:"Current WakeupBriefingCanvas 2D vector diagrams (transfer wave, deep-time ring, 32-node survey net, aperture)."},{key:"a",badge:"A",name:"First Signal Black Hole + 3D Charts",origin:"elevated",summary:"Warm gold-amber Black Hole & 3D Clock / Sol–Centauri / Survey-Net / Pair-Link charts with obsidian-brass ribbon."},{key:"b",badge:"B",name:"0×A · Zeiss Glass Over Black Hole",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Layers our crisp 2D Zeiss telemetry hairlines transparently over the live 3D First Signal Black Hole & 3D orbital charts, preserving our clinical blue-slate dialogue."},{key:"c",badge:"C",name:"0×A · Cold-Glass Black Hole + Cyan 3D Net",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Pure 3D First Signal Black Hole & 3D Survey Net graded in cool champagne-silver & Zeiss cyan, seamlessly matching our original clinical Overseer chrome."}]},{id:"sibling_comms",index:3,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels (0 × A Hybrids)",title:"Sibling 1420 · Relay Call",subtitle:"Blending original sky-overlay comms (0) with Dual Black-Hole Relay (A)",description:"Keep our 14 light-minute sibling conversation feel while blending the live 3D starfield with twin eclipse relay orbs and mint-gold signal telemetry.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Sky Overlay Comms",origin:"original",summary:"Current live 3D sky with slim mint-accented 14 LIGHT-MIN · 14m LAG glass panel."},{key:"a",badge:"A",name:"Dual Black-Hole Relay",origin:"elevated",summary:"Warm gold Probe 1419 & Probe 1420 black-hole orbs with traveling carrier pulse and obsidian-brass comms column."},{key:"b",badge:"B",name:"0×A · Live Sky + Mint-Gold Dual Orbs",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our real 18,000-star sky behind transparent Dual-Orb Relay (warm gold 1419 + mint-teal 1420 orb & pulse) with our original slim mint comms glass panel."},{key:"c",badge:"C",name:"0×A · Live Sky + Brass-Mint Waveform",origin:"hybrid",blendTag:"80% 0 · 20% A",summary:"Unobstructed live navigable 3D starfield + our original comms layout gently elevated with warm brass-mint hairlines & voice-reactive carrier bars."}]},{id:"dream_hub",index:4,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Dream Hub · Multi-Room 3D vs 2D Cloud",subtitle:"Open navigable 3D dream hub with 0×A Twilight-Mist biomes & 5 Psychedelic Filters",description:"Compare 0 (2D Twilight Cloud) and A (Flooded Obsidian Courtyard) against 0×A dreamy biomes (Twilight Mist & Astral Glass) — test all 5 organic-psychedelic filters + Split Compare below!",defaultVariant:"b",defaultFilter:"oneiric_mikoshi",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Our current 2D pan-and-wipe condensation mist expanse (DreamWorldScene) with organic memory flashes and room surfaces."},{key:"a",badge:"A",name:"Flooded Obsidian Courtyard (Open 3D)",origin:"elevated",summary:"Amber eclipse ruins, fluted stone colonnades, falling golden sand curtains, and 4 glowing memory shrines over reflective water."},{key:"b",badge:"B",name:"0×A · Twilight Mist Courtyard (Indigo 3D)",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original Instance-1419 twilight-indigo Dream Cloud translated into 3D: drifting silk condensation veils, ochre shrine lanterns & glowing dew motes."},{key:"c",badge:"C",name:"0×A · Astral Glass Sanctuary (Cosmic 3D)",origin:"hybrid",blendTag:"40% 0 · 60% A",summary:"Endless starlit aurora mirror-sea, levitating basalt-brass monolith shards, and giant translucent overhead Zeiss astrolabe rings framing the 4 shrines."},{key:"d",badge:"D",name:"Drowned Cathedral Sanctuary (Open 3D)",origin:"elevated",summary:"Submerged gothic vaults, volumetric cyan god-rays & rotating rose window — stunning paired with Oneiric Mikoshi or Opaline Mirage."}]},{id:"dream_walk_kitchen",index:5,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · The Kitchen (Psychedelic Pilgrimage)",subtitle:"42m winding dreamy approach to the Spouse memory table",description:"Walk the curved causeway with 5 organic-psychedelic 3D filters (Oneiric Mikoshi, Impasto Reverie, Opaline Mirage, Lucid Palimpsest, Velvet Phosphene) + live Split Compare.",defaultVariant:"b",defaultFilter:"impasto_reverie",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Sculpted Eclipse Causeway",origin:"elevated",summary:"Fluted sandstone colonnades, floating lintels pouring golden sand curtains, torn linen banners & detailed kitchen table."},{key:"b",badge:"B",name:"0×A · Twilight Mist Causeway",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Original twilight-indigo mist & condensation silk veils drifting around dark columns while the warm amber kitchen table glows like a fragile ember ahead."},{key:"c",badge:"C",name:"0×A · Astral Glass Causeway",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Starlit aurora dome mirrored in dark obsidian glass, levitating monolith fragments, and colossal celestial astrolabe rings overhead."},{key:"d",badge:"D",name:"Liminal Nocturne Pier (Eerie Fog)",origin:"elevated",summary:"Rain-rippled black reflection water, leaning sodium streetlamps in dense slate fog, floating dark window frames & isolated table."}]},{id:"dream_walk_mirror",index:6,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Steamed Mirror (Psychedelic Pilgrimage)",subtitle:"Aquatic 3D approach with 28 iridescent swimming koi & ocean-caustic mirror",description:"Watch 28 luminous koi paint dreamy persistence trails through the air as you approach the steamed oval brass mirror. Try Opaline Mirage or Lucid Palimpsest!",defaultVariant:"b",defaultFilter:"opaline_mirage",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Submerged Gallery & Shoal",origin:"elevated",summary:"Flooded fluted stone colonnade, rising golden sand/mist, 28 iridescent koi & caustic oval brass mirror."},{key:"b",badge:"B",name:"0×A · Twilight Mist & Koi Shoal",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Deep indigo Dream-Cloud mist with billowing condensation veils and luminous golden-pearl koi circling toward the glowing mirror."},{key:"c",badge:"C",name:"0×A · Astral Mirror Void",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Mirror sea reflecting swirling starlight & overhead astrolabe rings, making the koi shoal look like swimming constellations."},{key:"d",badge:"D",name:"Drowned Cathedral Nave",origin:"elevated",summary:"Towering gothic ribs, volumetric cyan light shafts & rotating rose window framing the mirror."}]},{id:"dream_walk_threshold",index:7,group:"dream_walks",groupLabel:"II · Psychedelic & 0×A Dream Worlds (5 Organic Filters)",title:"Walk · Wake Threshold (Psychedelic Audit Ascent)",subtitle:"Ascend past Kitchen & Mirror vignettes into the blinding waking doorway",description:"Walk between both surviving memory shrines (test Prune Mirror live!) and climb into the blinding doorway. Try Oneiric Mikoshi or Velvet Phosphene at low Warmth H%!",defaultVariant:"b",defaultFilter:"velvet_phosphene",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Eclipse Ascent · Both Vignettes",origin:"elevated",summary:"Fluted amber ruins, Kitchen Table & Mirror flanking the walkway, rising basalt staircase to the White Door beneath the eclipse."},{key:"b",badge:"B",name:"0×A · Twilight Mist Ascent",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Both warm memory vignettes floating like islands in deep indigo twilight mist before ascending into stark waking light."},{key:"c",badge:"C",name:"0×A · Astral Glass Threshold",origin:"hybrid",blendTag:"45% 0 · 55% A",summary:"Monumental starlit void & slow-turning celestial astrolabe rings hovering above the threshold stairs and surviving rooms."},{key:"d",badge:"D",name:"Liminal Nocturne Clinical Threshold",origin:"elevated",summary:"Cold fog-wrapped pier with bare lamps fading into darkness as you climb into the blinding exit portal."}]},{id:"dialogue_dream",index:8,group:"dialogue",groupLabel:"III · Conversations & Portraits (0 × A Hybrids)",title:"Dream & Intake Conversations",subtitle:"Original wiped-impasto portraits + Candidate K shader with subtle 0×A polish",description:"Keep our image-based wiped-impasto portraits & Disco Elysium choice plates intact while comparing exact doses of Afterlight’s warm brass & drifting dust/steam.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!0,variants:[{key:"0",badge:"0",name:"Original · Wiped Impasto + Layout A",origin:"original",summary:"Exact live Instance-1419 DreamCanvas (wiped portraits + Candidate K H% shader) with original Layout A ribbon & choices."},{key:"a",badge:"A",name:"Original Portraits + Warm Brass & Motes",origin:"elevated",summary:"Full obsidian-brass ribbon framing + drifting golden dust motes & rising mug steam over our wiped portrait."},{key:"b",badge:"B",name:"0×A · Original Layout + Whisper Motes",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"100% original Layout A chrome, slate-ink wash & Disco Elysium choices, adding ONLY delicate drifting coffee steam & golden motes over the painting."},{key:"c",badge:"C",name:"0×A · Original Portraits + Brass Hairline",origin:"hybrid",blendTag:"55% 0 · 45% A",summary:"Our wiped portraits & Disco Elysium choices paired with Afterlight’s crisp single-pixel burnished-brass warmth bar and soft voice-reactive halo."}]},{id:"sky_optics",index:9,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"3D Observatory Sky · Visual Cues",subtitle:"Blending cold Zeiss astrophotography (0) with Solar Brass optics (A)",description:"Pan and zoom our real 18,000-star OpticsScene sky while comparing 0 (pure cold Zeiss) and A (full Solar Brass) against restrained 0×A brass-hairline hybrids.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Cold Zeiss Astrophotography",origin:"original",summary:"Pitch-black deep-field astrophotography with crisp silver-cyan Zeiss hairlines and reticle."},{key:"a",badge:"A",name:"Solar Brass Lens Accents",origin:"elevated",summary:"Full 180-tick warm burnished-brass rim, golden cardinal notches, and subtle warm optical vignette."},{key:"b",badge:"B",name:"0×A · Zeiss Sky + Brass Cardinal Ticks",origin:"hybrid",blendTag:"75% 0 · 25% A",summary:"Keeps our cold Zeiss inner reticle & pitch-black cosmos completely untouched, adding warm burnished brass strictly on the 4 cardinal lock ticks & center pip."},{key:"c",badge:"C",name:"0×A · Zeiss Inner + Whisper Outer Brass Ring",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Original crisp silver-cyan Zeiss reticle nested cleanly inside a faint low-opacity calibrated brass horizon ring."}]},{id:"hibernation_instruments",index:10,group:"optics",groupLabel:"IV · Observatory Sky & Instruments (0 × A Hybrids)",title:"Instrument Bezel & Hibernation Cues",subtitle:"Blending Proposal C Zeiss Iris (0) with Solar Brass Progress Rim & Black Hole Hibernation (A)",description:"Compare our Proposal C Zeiss Iris against Solar Brass perimeter progress arcs and a calm Zeiss-tinted Black Hole 5-year hibernation interlude.",defaultVariant:"b",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Zeiss Iris Stage",origin:"original",summary:"Current ultra-thin silver/amber concentric Zeiss caliper arcs framing the JWST deep field."},{key:"a",badge:"A",name:"Solar Brass Eyepiece + Progress Rim",origin:"elevated",summary:"Full 180-tick graduated brass eyepiece where the outer ring itself illuminates as the lock-progress indicator."},{key:"b",badge:"B",name:"0×A · Zeiss Iris + Brass Progress Arc",origin:"hybrid",blendTag:"60% 0 · 40% A",summary:"Keeps our ultra-clean Proposal C Zeiss caliper lines while adopting Afterlight’s crisp illuminated outer golden perimeter progress arc."},{key:"c",badge:"C",name:"0×A · Black Hole + Zeiss Cryo Hibernation",origin:"hybrid",blendTag:"50% 0 · 50% A",summary:"Slowly breathing champagne-silver Black Hole drifting in deep dark behind our understated Zeiss 5-year cryo hibernation readout."}]}],_s="i1419.visualstudio.picks.v2";function Ei(){try{const d=localStorage.getItem(_s);if(!d)return{};const e=JSON.parse(d);return e&&typeof e=="object"?e:{}}catch{return{}}}function ft(d){try{localStorage.setItem(_s,JSON.stringify(d))}catch{}}function cs(d){const e=["# Instance-1419 · Round 2 Visual Direction (0 × A Hybrids & Psychedelic Dream Filters)","",`Exported: ${new Date().toISOString()}`,""];let s=0;for(const t of Pe){const i=d[t.id],a=i?.notes&&Object.values(i.notes).some(o=>!!o?.trim());if(!(!i?.pick&&!a&&!i?.preferredFilter)){if(i.pick&&s++,e.push(`## ${String(t.index).padStart(2,"0")}. ${t.title}`),i.preferredFilter){const o=je.find(c=>c.id===i.preferredFilter),n=typeof i.preferredIntensity=="number"?` (${Math.round(i.preferredIntensity*100)}% intensity)`:"";e.push(`- **Preferred Dream Filter:** ${o?.label??i.preferredFilter}${n}`)}for(const o of t.variants){const n=i.pick===o.key,c=i.notes?.[o.key]?.trim();(n||c)&&e.push(`- [${n?"x":" "}] **${o.badge} · ${o.name}**${c?` — ${c}`:""}`)}e.push("")}}return s===0&&e.length<=4&&e.push("_No variants starred or annotated yet._"),e.join(`
`)}function Se(d){return Pe.find(e=>e.id===d)??Pe[0]}function Wt(d,e){const s=e[d.id]?.pick;return s&&d.variants.some(t=>t.key===s)?s:d.defaultVariant}function Ds(d,e=!1){const s=d[0].index!==null,t=new Set(Object.keys(d[0].attributes)),i=new Set(Object.keys(d[0].morphAttributes)),a={},o={},n=d[0].morphTargetsRelative,c=new Ve;let l=0;for(let r=0;r<d.length;++r){const v=d[r];let f=0;if(s!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in v.attributes){if(!t.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(v.attributes[m]),f++}if(f!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". Make sure all geometries have the same number of attributes."),null;if(n!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in v.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(v.morphAttributes[m])}if(e){let m;if(s)m=v.index.count;else if(v.attributes.position!==void 0)m=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,r),l+=m}}if(s){let r=0;const v=[];for(let f=0;f<d.length;++f){const m=d[f].index;for(let w=0;w<m.count;++w)v.push(m.getX(w)+r);r+=d[f].attributes.position.count}c.setIndex(v)}for(const r in a){const v=ds(a[r]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+r+" attribute."),null;c.setAttribute(r,v)}for(const r in o){const v=o[r][0].length;if(v===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[r]=[];for(let f=0;f<v;++f){const m=[];for(let T=0;T<o[r].length;++T)m.push(o[r][T][f]);const w=ds(m);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+r+" morphAttribute."),null;c.morphAttributes[r].push(w)}}return c}function ds(d){let e,s,t,i=-1,a=0;for(let l=0;l<d.length;++l){const r=d[l];if(e===void 0&&(e=r.array.constructor),e!==r.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=r.itemSize),s!==r.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=r.normalized),t!==r.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=r.gpuType),i!==r.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=r.count*s}const o=new e(a),n=new Vt(o,s,t);let c=0;for(let l=0;l<d.length;++l){const r=d[l];if(r.isInterleavedBufferAttribute){const v=c/s;for(let f=0,m=r.count;f<m;f++)for(let w=0;w<s;w++){const T=r.getComponent(f,w);n.setComponent(f+v,w,T)}}else o.set(r.array,c);c+=r.count*s}return i!==void 0&&(n.gpuType=i),n}const{sin:_e,cos:Et,PI:Ct}=Math,Ke=2*Ct,gt=Ze.smoothstep,Nt=(d=0)=>Ze.clamp(d,0,1),hs=new Ee(7329462),yt=new Ee(8835826),We={transparent:!0,depthWrite:!1,blending:gs,toneMapped:!1};function Is(){let d=1419;return()=>(d=1664525*d+1013904223>>>0)/4294967296}function W(d,e,s=0,t=0,i=0){return d.add(e),e.position.set(s,t,i),e}function ct(d){return()=>{const e=new Set;d.traverse(s=>{if(s instanceof Y||s instanceof Gt||s instanceof Ne||s instanceof Ut){e.add(s.geometry).add(s.material);for(const t of Object.values(s.material))t instanceof ri&&e.add(t)}}),e.forEach(s=>s.dispose()),d.removeFromParent().clear()}}const lt=`float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`,Zt=`varying vec3 local,N,V;
  void main(){
    local=normal; N=normalMatrix*normal;
    vec4 q=modelViewMatrix*vec4(position,1.); V=-q.xyz;
    gl_Position=projectionMatrix*q;
  }`,Ot=`varying vec2 p;
  void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function Ci(){const d={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},e=new Y(new se(2,2),new be({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${lt} varying vec2 p; uniform float time,cold,exposure,warmth;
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
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,dispose:ct(e),update({t:s,cold:t,exposure:i=1,warmthBoost:a=0}){d.time.value=s,d.cold.value=t,d.exposure.value=Math.max(0,i),d.warmth.value=a}}}function At(){const d=document.createElement("canvas");d.width=d.height=128;const e=d.getContext("2d"),s=e.createRadialGradient(64,64,0,64,64,64);[1,.52,.23,.115,.055,.025,.009,0].forEach((a,o)=>s.addColorStop(o/7,`rgba(255,255,255,${a})`)),e.fillStyle=s,e.fillRect(0,0,128,128);const t=new St(d),i=new se(1,1);return(a,o,n=16756306,c=1)=>{const l=W(a,new Ut(new li({...We,color:n,map:t,opacity:c})));return l.geometry=i,l.scale.setScalar(o),l}}function Je(d,e){const s=d.clone();return t=>d.lerpColors(s,e,t)}function Ls(d,e,s,t,i){const a=new ni(e,t,s),o=W(d,new Gt(new Ve().setFromPoints(a.getPoints(96)),new xs({...We,color:16759925,opacity:.46}))),n=At()(d,.87,16768919),c=W(n,new Y(new Ie(.038,16,12),new Xe({color:16777196}))),l=Je(o.material.color,i),r=Je(n.material.color,i),v=Je(c.material.color,i);return(f,m,w)=>{l(w),r(w),v(.72*w),a.getPoint(.5-.5*Et(f),n.position),o.material.opacity=.33+.28*m,n.scale.setScalar(.78+.45*m)}}function Yt(){return{time:{value:0},power:{value:1},zeiss:{value:0},composite:{value:!1}}}const xt={...We,premultipliedAlpha:!0},kt=`uniform bool composite;
  vec4 lightLayer(vec3 rgb,float opacity){
    if(!composite) return vec4(min(rgb,vec3(1.))*opacity,opacity*opacity);
    vec3 c=rgb*opacity;
    return vec4(c,min(1.,max(c.r,max(c.g,c.b))));
  }`;function zs(d,e,s,t,i){const a=Is(),o=new Float32Array(s*3);for(let l=0;l<o.length;l+=3)o[l]=t+i*a()**1.65,o[l+1]=Ke*a(),o[l+2]=(a()-.5)*(.055+.85*a()**5);const n=new Ve().setAttribute("position",new Vt(o,3)),c=W(d,new Ne(n,new be({...xt,uniforms:e,vertexShader:`uniform float time,power,zeiss; varying vec3 heat; void main(){
        float r=position.x,a=position.y+time*1.73*pow(r,-1.5);
        float s=fract(position.y*743.71);
        vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),position.z,1.);
        vec3 ember=mix(vec3(.96,.24,.046),vec3(1.,.86,.52),s*s);
        heat=mix(ember,mix(vec3(.36,.58,.82),vec3(.87,.95,1.),s*s),zeiss)*power*(.36-.17*cos(a))*(.25+.75*s);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((1.35+2.42*s*s)*length(modelViewMatrix[0].xyz)*15./(-v.z),1.,7.);
      }`,fragmentShader:`${kt} varying vec3 heat;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=lightLayer(heat,max(0.,exp(-5.*dot(q,q))-.007)); }`})));return c.frustumCulled=!1,c}function Ai(){const d=new Q,e=W(d,new Q),s=W(e,new Q),t={...Yt(),tilt:{value:0},relayTint:{value:0},relayColor:{value:hs.clone().convertLinearToSRGB()}},i=`uniform float zeiss,relayTint; uniform vec3 relayColor;
    vec3 tone(vec3 warm,vec3 ice){return mix(mix(warm,ice,zeiss),relayColor,relayTint);}`,a=W(s,new Y(new Ie(1.5,160,96),new be({uniforms:t,vertexShader:Zt,fragmentShader:`${i} varying vec3 N,V; uniform float power; uniform bool composite;
      void main(){
        if(composite){gl_FragColor=vec4(0.,0.,0.,1.);return;}
        vec3 n=normalize(N); float limb=1.-clamp(dot(n,normalize(V)),0.,1.);
        float arc=pow(max(0.,dot(n.xy,vec2(-.8,.6))),22.);
        gl_FragColor=vec4(power*(tone(vec3(1.,.32,.04),vec3(1.,.73,.41))*pow(limb,12.)+arc*vec3(.62,.87,1.)*pow(limb,7.)),1.);
      }`}))),o=W(s,new Y(new se(12,12),new be({...xt,uniforms:t,vertexShader:Ot,fragmentShader:`${lt}${i}${kt}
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
      }`}))),n=W(s,new Q);W(n,new Y(new se(11,11),new be({...xt,uniforms:t,side:rt,forceSinglePass:!0,vertexShader:Ot,fragmentShader:`${lt}${kt} varying vec2 p; uniform float time,power,zeiss;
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
      }`}))),zs(n,t,18e3,1.86,3.53);const c=W(e,new Q,2.08,1.19,.26),l={...t,relayTint:{value:0}},r=W(c,new Y(a.geometry,a.material.clone())),v=W(c,new Y(o.geometry,o.material.clone()));r.material.uniforms=v.material.uniforms=l,c.scale.setScalar(.32);const f=W(e,new Q),m=Ls(f,new ie(-.14,.72,.9),new ie(1.68,1.45,.5),new ie(.55,1.76,1),hs),w=W(d,new Y(new se(3,3),new be({...xt,depthTest:!1,uniforms:{fade:{value:1},composite:t.composite},vertexShader:Ot,fragmentShader:`${kt} varying vec2 p; uniform float fade; void main(){
        float r=length(p);
        float glow=2.3*exp(-1400.*r*r)+.49*exp(-7.*r)+exp(-124.*abs(p.y)-3.9*abs(p.x));
        gl_FragColor=lightLayer(vec3(1.,.81,.49)*glow,fade*(composite?1.-smoothstep(1.,1.49,r):1.));
      }`})));return{root:d,dispose:ct(d),update({t:T,mode:P,voiceLevel:C,az:D,el:z,bloomProgress:F,hiddenByMap:O,reducedMotion:U,zeissTint:de,relayMintTint:ee,transparentComposite:R=!1}){const k=P==="hibernation",_=P==="radio",K=gt(F,.15,1),he=U?0:T*(k?.095:1),X=(_?-.21:.17)+D;return d.visible=!O,e.visible=K>0,e.scale.setScalar(Math.max(.001,K)*(k?.62:1)),s.scale.setScalar(_?.76:1),s.position.set(_?-.72:0,_?-.36:0,0),l.relayTint.value=_?Nt(ee):0,t.zeiss.value=Nt(de)*(1-l.relayTint.value),t.composite.value=a.material.transparent=r.material.transparent=R,a.renderOrder=r.renderOrder=R?1:0,t.time.value=he,t.power.value=gt(F,.15,.41)*(k?.55:1+.43*C),t.tilt.value=.143+.034*_e(he*.17)-.094*Math.tanh(z*3),n.rotation.set(Ct/2+t.tilt.value,0,X,"ZXY"),o.rotation.z=X,c.visible=f.visible=_,m(he*1.8,C,l.relayTint.value),w.visible=F<.43,w.material.uniforms.fade.value=1-gt(F,.16,.43),{skyExposure:O?1:gt(F,.15,.94)}}}}function ze(d,e,s,t){return W(d,new Y(new jt(e,s,8,192),t))}function Pt(d,e,s,t,i=0){const a=[];for(let n=0;n<s;n++){const c=n*Ke/s,l=t*(n%10===0?1:n%5===0?.62:.28);for(const r of[e,e-l])a.push(r*Et(c),r*_e(c),i)}const o=new Ve().setAttribute("position",new bt(a,3));return W(d,new ws(o,new xs({...We,color:16764295,opacity:.8})))}function Ti(){const d=document.createElement("canvas"),e=Is();d.width=d.height=1024;const s=d.getContext("2d");s.fillStyle="#d1c9ba",s.fillRect(0,0,1024,1024);for(let i=0;i<65536;i++)s.fillStyle=e()<.48?"#32211627":"#fff8db43",s.fillRect(e()*1024,e()*1072-48,.3+e(),e()**4*120);const t=new St(d);return t.wrapS=t.wrapT=ks,t.anisotropy=4,(i,a,o=.68)=>new Ye({color:i,roughness:a,metalness:o,map:t,roughnessMap:t,bumpMap:t,bumpScale:.024})}function Fe(d,e,s,t,i,a,o,n,c=0){const l=[];for(let f=0;f<s;f++){const m=new Ss,w=c+Ke*f/s+o/2,T=Ke/s-o,P=Math.min(o*.22,T*.13);m.absarc(0,0,i,w,w+T,!1),m.absarc(0,0,t,w+T-P,w+P,!0),m.closePath();const C=new Ms(m,{depth:a,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:Math.max(2,Math.ceil(T*16))}).translate(0,0,-a/2),D=C.index?C.toNonIndexed():C;D!==C&&C.dispose(),D.hasAttribute("normal")||D.computeVertexNormals();const z=D.getAttribute("position"),F=new Vt(new Float32Array(z.count*2),2);for(let O=0;O<z.count;O++){const U=z.getX(O),de=z.getY(O);F.setXY(O,Math.hypot(U,de)*.68+z.getZ(O)*.42,Math.atan2(de,U)*5/Ke)}l.push(D.setAttribute("uv",F))}const r=Ds(l);if(l.forEach(f=>f.dispose()),!r)throw new Error("Incompatible probe casting geometry");const v=W(d,new Y(r,e));v.receiveShadow=v.castShadow=!0}function _i(){const d=new Q,e=W(d,new Q),s=W(d,new Q),t=W(d,new Q),i=Ti(),a=At(),o=Yt(),n=i(3419692,.73,.36),c=i(12088641,.47),l=i(16764041,.36),r=new Xe({color:16763504,toneMapped:!1});Fe(e,n,3,2.49,3.43,.52,.13,.036),Fe(e,c,3,2.56,3.34,.61,.15,.022),Fe(e,l,3,3.06,3.33,.67,.16,.014),Fe(e,n,3,2.73,2.99,.66,.16,.009),Fe(e,c,3,2.63,3.71,.35,Ke/3-.064,.012,Ct/3),Pt(e,2.974,540,.223,.346),ze(e,2.435,.014,r),ze(e,3.78,.012,l);for(const[T,P,C]of[[s,1.92,6],[t,1.44,9]])Fe(T,n,C,P,P+.29,.32,.06,.016),Fe(T,l,C,P,P+.082,.36,.083,.009),Fe(T,c,C*3,P+.12,P+.27,.347,.018,.006),Pt(T,P+.26,C*40,.14,.185),ze(T,P-.044,.011,r);const v=W(d,new Y(new Ie(1.24,96,64),new be({uniforms:o,vertexShader:Zt,fragmentShader:`${lt}
      varying vec3 N,V; uniform float time,power;
      void main(){
        vec3 n=normalize(N); vec2 p=n.xy+vec2(.09,0.);
        float r=length(p),d=abs(r-.55),f=cloud(p*12.-time*.23);
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        float fire=.014/(d+.009)+smoothstep(.54,.56,r)*exp(-d*6.)*f*f*2.;
        vec3 c=vec3(1.,.51,.13)*(fire*(.47+f)+pow(rim,3.)+.31*exp(-abs(r-.72)*180.));
        gl_FragColor=vec4(vec3(.012,.009,.017)+power*c,1.);
      }`}))),f=a(d,1,16768144),m=W(d,new ys(16753749,17,5)),w=new ii;return zs(d,o,2800,1.32,3.08).rotation.x=.84,{root:d,dispose:ct(d),update({t:T,mode:P,voiceLevel:C,az:D,el:z,yawOffset:F,pitchOffset:O,spread:U,openAmount:de,reducedMotion:ee}){const R=P==="hibernation",k=ee?0:T*(R?.16:1),_=P==="radio";d.rotation.set(z+O-(_?.34:0),D+F+(_?1.3:0),_?.37:-.42,"YXZ"),d.scale.setScalar(R?.68:1),e.rotation.z=.27+k*.031,s.rotation.set(.41+.16*_e(k*.21),.63,-.087*k),t.rotation.set(-.35,.28*Et(k*.3),k*.16),e.position.z=-U,s.position.z=U*.61,t.position.z=U*1.58,s.scale.setScalar(1+.14*de),t.scale.setScalar(1+.21*de),v.scale.setScalar(1+.19*de),o.time.value=k,o.power.value=R?.53:1+.59*C,m.intensity=17*o.power.value,f.position.set(-.65,0,1.21).multiplyScalar(v.scale.x).applyQuaternion(w.copy(d.quaternion).invert()),f.scale.set(4.4,.073,1),f.material.opacity=.76*o.power.value}}}function Rs(d,e,s){W(d,new Ne(new Ve().setFromPoints(e),new be({...We,uniforms:{tint:{value:new Ee(s)}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=170./gl_Position.w;}",fragmentShader:`uniform vec3 tint; void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(tint,exp(-125.*r*r)+.49*exp(-19.*r*r));}`})))}const Fs=()=>new Ye({color:15313500,metalness:.64,roughness:.33});function Di(){const d=new Q,e=Fs(),s=At(),t=Yt(),i=W(d,new Y(new Ie(1.91,128,80),new be({uniforms:t,vertexShader:Zt,fragmentShader:`${lt}
      varying vec3 local,N,V; uniform float power;
      float rule(float x){
        float w=max(.0001,fwidth(x));
        return (1.-smoothstep(.0,.91*w,abs(fract(x+.5)-.5)))*(1.-smoothstep(.19,.62,w));
      }
      void main(){
        vec3 p=normalize(local),n=normalize(N);
        float h=.61*cloud(p.xy*3.3+p.z*2.)+.39*cloud(p.zy*5.2-p.x*2.);
        float land=smoothstep(.486,.511,h);
        float grid=max(rule(atan(p.z,p.x)*5.729578),rule(asin(clamp(p.y,-1.,1.))*5.729578));
        float sun=.42+.58*max(0.,dot(n,normalize(vec3(-.72,.6,.51))));
        vec3 c=mix(vec3(.012,.065,.123),vec3(.047,.37,.43),land)*sun;
        c+=vec3(.19,.56,.58)*(.42*grid+.72*land*rule(h*31.)+.64*exp(-175.*abs(h-.5)));
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        gl_FragColor=vec4(c+vec3(.35,.8,1.)*pow(rim,3.)*power,1.);
      }`}))),a=W(d,i.clone(),3.38,-.43,1.2);a.scale.setScalar(.41),ze(a,2.45,.046,e).rotation.x=1.09;const o=Array.from({length:47},(c,l)=>new ie().setFromSphericalCoords(1.944,Math.acos(1-(2*l+1)/47),l*2.39996));Rs(i,o,11336447);const n=Array.from({length:4},(c,l)=>{const r=W(d,new Q),v=2.23+l*.398;ze(r,v,l%2?.024:.05,e),ze(r,v-.09,.009,e),Pt(r,v+.08,360,.205);const f=W(r,new Y(new Ie(.094,20,12),e),v);return s(f,1.04,l%2?16758112:8578815),r});return{root:d,dispose:ct(d),update({t:c,mode:l,voiceLevel:r,az:v,el:f,expand:m,hiddenByMap:w,reducedMotion:T}){const P=l==="radio",C=l==="hibernation",D=T?0:c*(C?.16:1);d.visible=!w,d.scale.setScalar(C?.68:P?.81:.95),d.rotation.set(f+.17,v+.19,.45,"ZXY"),t.power.value=1+.6*r,i.rotation.y=D*.082,i.scale.setScalar(1-.42*m),a.visible=P,a.rotation.y=-.14*D,n.forEach((z,F)=>{z.rotation.set(.44+1.04*F+.21*_e(D*.23+F),F*.55+D*.05,D*(F%2?-.14:.09)+F*1.8,"YXZ"),z.position.z=(F-1.5)*m*.78})}}}function Ii(){const d=new Q,e=W(d,new Q),s=W(d,new Q),t=W(d,new Q),i=W(d,new Q),a=At(),o=Fs(),n=new Xe({...We,color:16759408,opacity:.63});function c(R,k,_,K=16773051,he=16749113){const X=W(R,new Y(new Ie(k,32,20),new Xe({color:K})),_);return a(X,k*18,he),X}const l=Je(Pt(e,4.52,420,.427).material.color,yt),r=Je(n.color,yt);for(const R of[3.99,4.065,4.56,4.62])ze(e,R,.006,n);const v=W(e,new Q);W(v,new Y(new bs(1.05,.016,.023),n),4.07),c(v,.065,4.33),e.traverse(R=>{R.renderOrder=8,(R instanceof Y||R instanceof Gt||R instanceof Ut)&&(R.material.depthTest=!1)});const f=new Xe({...We,color:16761978,opacity:.53});c(s,.262,-1.17),c(s,.204,1.19,16766608);const w=[[-1.17,.58],[-1.17,.94],[-1.17,1.28],[1.19,.72],[1.19,1.15],[0,2.86],[0,3.53]].map(([R,k],_)=>{const K=ze(s,k,.007,f);return K.position.x=R,K.rotation.x=.78+.13*_e(_),K.scale.y=.87,K}),T=c(w[1],.071,0,8908287,3715071),P=new ai(3.88,3),C=new Ee(1,.51,.18),D=Je(C,yt.clone().convertLinearToSRGB());W(t,new ws(new oi(P),new be({...We,uniforms:{tint:{value:C}},vertexShader:`varying float depth; void main(){
        depth=.5+.5*(normalMatrix*normalize(position)).z;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying float depth; uniform vec3 tint;
      void main(){gl_FragColor=vec4(tint,.055+.31*depth*depth);}`})));const z=new Map,F=P.getAttribute("position");for(let R=0;R<F.count;R++){const k=new ie().fromBufferAttribute(F,R);z.set(k.toArray().map(_=>Math.round(_*1e3)).join(),k)}P.dispose(),Rs(t,[...z.values()],16770730);const O=new ie(-2.39,-.9,0),U=new ie(2.39,.9,0),de=Ls(i,O,U,new ie,yt),ee=[O,U].flatMap(R=>{const k=W(i,new Q,R.x,R.y);return c(k,.128,0),[.32,.47,.55,.81].map(_=>ze(k,_,.029,o))});return{root:d,dispose:ct(d),update({shot:R,t:k,age:_,az:K,el:he,voiceLevel:X,zeissTint:Re}){const ue=Nt(Re);return l(ue),r(ue),D(ue),e.visible=R==="clock",i.visible=R==="pair",t.visible=R==="net",s.visible=t.visible||R==="home",v.rotation.z=Ct/2-_*.43,e.rotation.set(.075*_e(he),.12*_e(K),-.018*k),s.rotation.set(he+.12,K+.32*_e(k*.21),.23),T.position.set(.94*Et(k*.63),.94*_e(k*.63),0),t.rotation.set(he+.28,K+k*.086,k*.041),i.rotation.set(he+.1*_e(k*.42),K+.28*_e(k*.27),0),ee.forEach((Ce,De)=>Ce.rotation.set(k*(De%2?-.29:.34)+De,.3+.28*(De%4),k*.16)),de(_*2.42,X,ue),{hidesPrimarySubject:s.visible||i.visible}}}}const ps={point_bloom:{shot:"none",zoom:1.05,yaw:-.58,pitch:-.24,spread:0,open:0,bloom:.95},exploded_hull:{shot:"none",zoom:1.24,yaw:1.08,pitch:-.14,spread:1.18,open:0,bloom:1},clock_dial:{shot:"clock",zoom:.88,yaw:.24,pitch:-.12,spread:0,open:0,bloom:1},sol_centauri:{shot:"home",zoom:1.04,yaw:0,pitch:0,spread:0,open:0,bloom:1},survey_net:{shot:"net",zoom:.98,yaw:0,pitch:0,spread:0,open:0,bloom:1},pair_link:{shot:"pair",zoom:1.14,yaw:0,pitch:0,spread:0,open:0,bloom:1},aperture_open:{shot:"none",zoom:1.32,yaw:0,pitch:0,spread:.28,open:.85,bloom:1}};class Li{container;renderer;scene=new nt;camera=new Xt(34,16/9,.2,120);backdrop;firstSignal;bronzeProbe;orrery;diagrams;config={subject:"first_signal",mode:"title",transparentBg:!1,phase:"point_bloom",frameAlignment:"right",zeissTint:0,relayMintTint:0};voicePulseEnabled=!0;phaseStartedAt=0;bloomFromPoint=!1;dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;curSpread=0;curOpen=0;curYaw=-.58;curPitch=-.24;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};constructor(e){this.container=e,this.renderer=new Ps({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ci,this.renderer.toneMapping=Es,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.add(new Cs(16772825,5659768,.92));const s=new wt(16772041,4.4);s.position.set(4,6,4.5),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),this.scene.add(s);const t=new wt(16760954,6.4);t.position.set(-5,1.2,-4),this.scene.add(t);const i=new wt(16751690,2.6);i.position.set(3,-2.2,-4),this.scene.add(i),this.backdrop=Ci(),this.firstSignal=Ai(),this.bronzeProbe=_i(),this.orrery=Di(),this.diagrams=Ii(),this.scene.add(this.backdrop.mesh,this.firstSignal.root,this.bronzeProbe.root,this.orrery.root,this.diagrams.root),this.bindEvents(),this.resize()}configure(e,s=!1){const t=e.phase!==this.config.phase||e.subject!==this.config.subject;this.config={...e},(t||s)&&(this.phaseStartedAt=this.elapsed,this.bloomFromPoint=s),this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!e.transparentBg,this.renderer.setClearColor(0,e.transparentBg?0:1)}replayColdStartBloom(){this.phaseStartedAt=this.elapsed,this.bloomFromPoint=!0}setOrbit(e,s){this.turn=e,this.tilt=s}setVoicePulseEnabled(e){this.voicePulseEnabled=e}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const e=this.elapsed,s=Math.max(0,Math.sin(e*1.15)*.65+.35),t=.5+.5*Math.sin(e*9.4+Math.sin(e*3.1)*1.4);return s*t*.78}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.dragging=!1))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),t=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(t),this.renderer.setSize(e,s,!1),this.camera.aspect=e/s,this.camera.updateProjectionMatrix()}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active||(this.mouseX=e.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=e.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const s=e.clientX-this.dragLastX,t=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.turn+=s*.0075,this.tilt+=t*.0075}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=s;const t=1-Math.exp(-5*s);this.az+=(this.turn+this.mouseX*.16-this.az)*t,this.el+=(this.tilt+this.mouseY*.12-this.el)*t;const{subject:i,mode:a,phase:o="point_bloom",frameAlignment:n="right",zeissTint:c=0,relayMintTint:l=0,transparentBg:r=!1}=this.config,v=a==="wake"?ps[o]:ps.point_bloom,f=Math.max(0,this.elapsed-this.phaseStartedAt),m=this.getSimulatedVoiceLevel(),w=a==="hibernation"?.72:a==="radio"?.94:a==="wake"?v.zoom:i==="first_signal"?1.04:.98;this.curZoom+=(w-this.curZoom)*t,this.curSpread+=((a==="wake"?v.spread:0)-this.curSpread)*t,this.curOpen+=((a==="wake"?v.open:0)-this.curOpen)*t,this.curYaw+=((a==="wake"?v.yaw:-.58)-this.curYaw)*t,this.curPitch+=((a==="wake"?v.pitch:-.24)-this.curPitch)*t,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const T=n==="left"?.37:n==="right"?-.4:0;this.camera.projectionMatrix.elements[8]=T;const P=a==="wake"?v.shot:"none",D=this.diagrams.update({shot:P,t:this.elapsed,age:f,az:this.az,el:this.el,voiceLevel:m,zeissTint:c}).hidesPrimarySubject;this.firstSignal.root.visible=i==="first_signal",this.bronzeProbe.root.visible=i==="bronze_probe"&&!D,this.orrery.root.visible=i==="orrery";let z=1;if(i==="first_signal"){const F=this.bloomFromPoint?Math.min(1,f<1.1?.01:(f-1.1)/4.2):1;z=this.firstSignal.update({t:this.elapsed,mode:a,bloomProgress:F,voiceLevel:m,az:this.az,el:this.el,hiddenByMap:D,reducedMotion:!1,zeissTint:c,relayMintTint:l,transparentComposite:r}).skyExposure}else i==="bronze_probe"?this.bronzeProbe.update({t:this.elapsed,mode:a,voiceLevel:m,az:this.az,el:this.el,yawOffset:this.curYaw,pitchOffset:this.curPitch,spread:this.curSpread,openAmount:this.curOpen,reducedMotion:!1}):this.orrery.update({t:this.elapsed,mode:a,voiceLevel:m,az:this.az,el:this.el,expand:this.curSpread,hiddenByMap:D,reducedMotion:!1});this.backdrop.mesh.visible&&this.backdrop.update({t:this.elapsed,cold:i==="orrery"?1:c*.72,exposure:a==="hibernation"?.42:z,warmthBoost:i==="bronze_probe"?.25:0}),this.renderer.render(this.scene,this.camera)};dispose(){this.disposed=!0,this.setActive(!1);const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.backdrop.dispose(),this.firstSignal.dispose(),this.bronzeProbe.dispose(),this.orrery.dispose(),this.diagrams.dispose(),this.renderer.dispose(),e.remove()}}function us(){return`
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
  `}class Tt extends Y{constructor(e,s={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Xt;const t=this,i=s.color!==void 0?new Ee(s.color):new Ee(8355711),a=s.textureWidth||512,o=s.textureHeight||512,n=s.clipBias||0,c=s.shader||Tt.ReflectorShader,l=s.multisample!==void 0?s.multisample:4,r=new di,v=new ie,f=new ie,m=new ie,w=new Qe,T=new ie(0,0,-1),P=new rs,C=new ie,D=new ie,z=new rs,F=new Qe,O=this.camera,U=new $t(a,o,{samples:l,type:qt}),de=new be({name:c.name!==void 0?c.name:"unspecified",uniforms:hi.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});de.uniforms.tDiffuse.value=U.texture,de.uniforms.color.value=i,de.uniforms.textureMatrix.value=F,this.material=de,this.onBeforeRender=function(ee,R,k){if(f.setFromMatrixPosition(t.matrixWorld),m.setFromMatrixPosition(k.matrixWorld),w.extractRotation(t.matrixWorld),v.set(0,0,1),v.applyMatrix4(w),C.subVectors(f,m),C.dot(v)>0)return;C.reflect(v).negate(),C.add(f),w.extractRotation(k.matrixWorld),T.set(0,0,-1),T.applyMatrix4(w),T.add(m),D.subVectors(f,T),D.reflect(v).negate(),D.add(f),O.position.copy(C),O.up.set(0,1,0),O.up.applyMatrix4(w),O.up.reflect(v),O.lookAt(D),O.far=k.far,O.updateMatrixWorld(),O.projectionMatrix.copy(k.projectionMatrix),F.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),F.multiply(O.projectionMatrix),F.multiply(O.matrixWorldInverse),F.multiply(t.matrixWorld),r.setFromNormalAndCoplanarPoint(v,f),r.applyMatrix4(O.matrixWorldInverse),P.set(r.normal.x,r.normal.y,r.normal.z,r.constant);const _=O.projectionMatrix;z.x=(Math.sign(P.x)+_.elements[8])/_.elements[0],z.y=(Math.sign(P.y)+_.elements[9])/_.elements[5],z.z=-1,z.w=(1+_.elements[10])/_.elements[14],P.multiplyScalar(2/P.dot(z)),_.elements[2]=P.x,_.elements[6]=P.y,_.elements[10]=P.z+1-n,_.elements[14]=P.w,t.visible=!1;const K=ee.getRenderTarget(),he=ee.xr.enabled,X=ee.shadowMap.autoUpdate;ee.xr.enabled=!1,ee.shadowMap.autoUpdate=!1,ee.setRenderTarget(U),ee.state.buffers.depth.setMask(!0),ee.autoClear===!1&&ee.clear(),ee.render(R,O),ee.xr.enabled=he,ee.shadowMap.autoUpdate=X,ee.setRenderTarget(K);const Re=k.viewport;Re!==void 0&&ee.state.viewport(Re),t.visible=!0},this.getRenderTarget=function(){return U},this.dispose=function(){U.dispose(),t.material.dispose()}}}Tt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const at=new ie;function Me(d,e,s,t,i,a){const o=2*Math.PI*i/4,n=Math.max(a-2*i,0),c=Math.PI/4;at.copy(e),at[t]=0,at.normalize();const l=.5*o/(o+n),r=1-at.angleTo(d)/c;return Math.sign(at[s])===1?r*l:n/(o+n)+l+l*(1-r)}class zi extends bs{constructor(e=1,s=1,t=1,i=2,a=.1){if(i=i*2+1,a=Math.min(e/2,s/2,t/2,a),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const n=new ie,c=new ie,l=new ie(e,s,t).divideScalar(2).subScalar(a),r=this.attributes.position.array,v=this.attributes.normal.array,f=this.attributes.uv.array,m=r.length/6,w=new ie,T=.5/i;for(let P=0,C=0;P<r.length;P+=3,C+=2)switch(n.fromArray(r,P),c.copy(n),c.x-=Math.sign(c.x)*T,c.y-=Math.sign(c.y)*T,c.z-=Math.sign(c.z)*T,c.normalize(),r[P+0]=l.x*Math.sign(n.x)+c.x*a,r[P+1]=l.y*Math.sign(n.y)+c.y*a,r[P+2]=l.z*Math.sign(n.z)+c.z*a,v[P+0]=c.x,v[P+1]=c.y,v[P+2]=c.z,Math.floor(P/m)){case 0:w.set(1,0,0),f[C+0]=Me(w,c,"z","y",a,t),f[C+1]=1-Me(w,c,"y","z",a,s);break;case 1:w.set(-1,0,0),f[C+0]=1-Me(w,c,"z","y",a,t),f[C+1]=1-Me(w,c,"y","z",a,s);break;case 2:w.set(0,1,0),f[C+0]=1-Me(w,c,"x","z",a,e),f[C+1]=Me(w,c,"z","x",a,t);break;case 3:w.set(0,-1,0),f[C+0]=1-Me(w,c,"x","z",a,e),f[C+1]=1-Me(w,c,"z","x",a,t);break;case 4:w.set(0,0,1),f[C+0]=1-Me(w,c,"x","y",a,e),f[C+1]=1-Me(w,c,"y","x",a,s);break;case 5:w.set(0,0,-1),f[C+0]=Me(w,c,"x","y",a,e),f[C+1]=1-Me(w,c,"y","x",a,s);break}}}const{sin:B,cos:Te,PI:N,abs:$e,exp:ms}=Math,qe=2*N,ne=[-1,1],ce=ie,Ae=Ee;function J(d,e=0,s=0,t=0,i=0){const a=new Q;return d.add(a),a.position.set(e,s,t),a.rotation.y=i,a}function L(d,e,s,t=0,i=0,a=0){const o=new Y(s,e);return d.add(o),o.position.set(t,i,a),o}function Be(d){const e=new Map;d.updateWorldMatrix(!0,!0);const s=d.matrixWorld.clone().invert();d.traverse(t=>{if(!(t instanceof Y))return;const i=t.geometry.index?t.geometry.toNonIndexed():t.geometry;for(const a of Object.keys(i.attributes))["position","normal","uv"].includes(a)||i.deleteAttribute(a);i.applyMatrix4(new Qe().multiplyMatrices(s,t.matrixWorld)),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(i),i!==t.geometry&&t.geometry.dispose()}),d.clear(),e.forEach((t,i)=>{const a=Ds(t);if(t.forEach(o=>o.dispose()),!a)throw new Error("Incompatible dream geometry");L(d,i,a)})}const G=(d,e,s,t,i,a,o,n,c=.036)=>L(d,e,new zi(s,t,i,1,Math.min(c,s*.42,t*.42,i*.42)),a,o,n),le=(d,e,s,t,i=0,a=0,o=0,n=qe)=>L(d,e,new jt(s,t,6,s>1?72:28,n),i,a,o),fe=(d,e,s,t,i,a)=>L(d,e,new Ie(s,16,10),t,i,a),xe=(d,e,s,t,i,a,o=24)=>L(d,e,new As(a.map(([n,c])=>new Mt(n,c)),o),s,t,i),Le=(d,e,s,...t)=>L(d,e,new yi(new bi(t.map(([i,a,o])=>new ce(i,a,o))),18,s,6));function vs(d,e,s,t,i){const a=new ye(d,e,s,t*2,1,!0),o=a.attributes.position;for(let n=1;n<o.count;n++)n%(2*t+1)%2&&o.setXYZ(n,o.getX(n)*(1-i),o.getY(n),o.getZ(n)*(1-i));return a.computeVertexNormals(),a}function ot(d,e,s){const t=()=>{const m=document.createElement("canvas");return m.width=m.height=512,m.getContext("2d")},i=t(),a=t(),o=i.createImageData(512,512),n=a.createImageData(512,512),c=d==="brass",l=d==="tile",r=d==="oak"||d==="dock";for(let m=0;m<512;m++)for(let w=0;w<512;w++){const T=4*(m*512+w),P=s(),C=m+5*B(w*.02)+2*B(w*.06+m*.07),D=B(w*.041+B(m*.043))*Te(C*.031)+.4*B(w*.1+m*.052);let z=205+D*16+P*21,F=0;if(r){const O=Math.hypot(w%256-83,.46*(m%256-108)),U=w+B(m*.024)+7*ms(-O*.038)*B(O*.31);z+=17*B(U*.41)+12*B(U*2.7)+14*B(U*1.12)-92*ms(-O*.09),F=w%128<2?95:0}else l?(z=235+D*6+P*6,F=w%128<3||m%128<3?74:0):c?(z+=11*B(m*13)+8*B(m*31+w*.014),F=D>1?56:0):(z+=11*B(C*.17)+6*B(C*1.6)-68*Ze.smoothstep(m+15*D,398,512),F=P<.038?78:$e(B(C*.039+D*.3))<.037?38:0);o.data.set([z-F,z-F*.86,z-F*.78,255],T),n.data.set([z*.65-F,(c?94:l?68:d==="dock"?116:188)+F+P*42-D*19,0,255],T)}i.putImageData(o,0,0),a.putImageData(n,0,0);for(let m=0;m<(l?8:430);m++){let w=s()*512,T=s()*512;for(let P=0;P<(l?19:1);P++){const C=l?s()*9-2:r?.3:s()*(c?105:8),D=l?s()*8:r?s()*61:.4;for(const z of[i,a])z.strokeStyle=z===i?"#1e120c45":"#248f0077",z.beginPath(),z.moveTo(w,T),z.lineTo(w+C,T+D),z.stroke();w+=C,T+=D}}const v=new St(i.canvas),f=new St(a.canvas);for(const m of[v,f])m.wrapS=m.wrapT=ks,m.anisotropy=4;return v.colorSpace=mi,new Ye({color:e,map:v,bumpMap:f,roughnessMap:f,roughness:1,bumpScale:c?.008:l?.022:.064,metalness:c?.68:.04,emissive:c?4596996:0,side:rt})}const Ri=`
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`,Bs=`
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);`,Fi=`
  ${Bs}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);`,Bi=`
  ${Bs}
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
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;function Wi(d,e){let s=1419;const t=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,i=d==="open_hub",a=d==="pilgrimage_threshold",o=e==="drowned_cathedral",n=e==="liminal_nocturne",c=e==="last_meridian",l=e==="eclipse_ruins",r=e==="twilight_mist",v=e==="astral_glass",f=new Q,m=J(f),w=[],T=[],P={value:0},C={value:.9},D={value:0},z=[],F=[],O=n?2700618:o?2248802:c?6955553:13667160,U=r?{color:1449010,density:.032,background:856612,sunColor:13950463,sunIntensity:2.05,sunPosition:[-6,9,-10],hemiSky:10926318,hemiGround:2629946,hemiIntensity:1.04,waterTint:new Ae(4938882),waterGlow:new Ae(725284)}:v?{color:921888,density:.017,background:395282,sunColor:12311295,sunIntensity:2.16,sunPosition:[6,8,-11],hemiSky:11122926,hemiGround:4408162,hemiIntensity:1.04,waterTint:new Ae(6452122),waterGlow:new Ae(658716)}:{color:O,density:n?.052:o?.034:c?.019:.023,background:O,sunColor:n?11123695:o?12185087:c?16742481:16763015,sunIntensity:n?1.1:o?2.3:3.6,sunPosition:[-6,o?14:6,-10],hemiSky:o?10016506:n?8491454:16770758,hemiGround:n?592660:o?1123380:6766130,hemiIntensity:n?.58:1.04,waterTint:new Ae(n?2437191:o?6723999:c?10113365:11768699),waterGlow:new Ae(n?263688:o?467755:c?2624265:2430740)},{color:de,density:ee}=U,R=ot("stone",l?12297354:o?5269105:r?4805742:v?3752798:4339778,t),k=ot("brass",r?14195287:16760679,t),_=ot("oak",12745280,t),K=ot("tile",13233121,t),he=ot("dock",5785673,t),X=R.clone();X.color.set(3156017),X.roughness=.52;const Re=(h,u=1)=>new Xe({color:new Ae(h).multiplyScalar(u)}),ue=Re(16757598,3),Ce=Re(o?7663359:c?16732440:16757319,3.8),De=Re(591113),et=new pi({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:rt}),Ge=new Ye({color:16772044,emissive:16755526,side:rt,flatShading:!0}),dt={value:new Ae(de)};function ae(h,u="",p="add",b=""){return new be({uniforms:{t:P,H:C,loss:D,haze:dt},transparent:p!=="solid",depthWrite:p==="solid",side:rt,blending:p==="add"?gs:vi,vertexShader:`uniform float t,loss; varying vec2 v; varying vec3 p; varying float dist; ${b}
        void main(){v=uv;p=position; ${u}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${b}
        ${Ri}
        void main(){${h}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const ht=r||v?ae(r?Fi:Bi,"ray=p+modelMatrix[3].xyz-cameraPosition;","solid","varying vec3 ray;"):ae(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${o?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":n?`
    c+=vec3(.2,.3,.49)*(smoothstep(.53,.85,f)*.36+.07*f)*(.25+.75*max(0.,-d.z));`:`
    vec3 fire=${c?"vec3(1.,.092,.032)":"vec3(1.,.43,.14)"};
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));
    ${l?`vec3 offset=d-normalize(vec3(.18,.345,-1.));float r=length(offset),rim=max(0.,r-.104);
    float corona=exp(-rim*24.)*(.72+.35*n(offset.xy*26.+t*.04))+exp(-rim*130.)*1.25;
    c+=fire*corona*.92+vec3(1.,.9,.72)*exp(-abs(r-.105)*190.)*.85;
    c=mix(vec3(.008,.004,.009),c,smoothstep(.100,.106,r));`:""}`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");ht.side=ui,ht.fog=!1,ht.depthWrite=!1;const Kt=L(f,ht,new Ie(88,48,24));Kt.renderOrder=-10;const _t=ae(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),tt=ae("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);"),Ue=[];function Jt(h,u,p,b){const g=new ys(16759912,13,9);T.push(g),g.position.set(u,p,b),h.add(g),Ue.push(h.localToWorld(g.position.clone())),L(h,tt,new se(6,6),u,p,b+.25)}function Dt(h){const u=h==="dust",p=h==="stars",b=[],g=[],x=u?Ue.length*215:p?410:4400;for(let $=0;$<x;$++){const Z=t(),q=t(),M=t();if(u){const S=Ue[$%Ue.length],E=qe*q,I=.25+1.52*M*M;b.push(S.x+I*Te(E),S.y-1.11,S.z+I*B(E)),g.push(Z,q*31.7%1)}else{const S=i?(M-.5)*63:M*65-9,E=(q-.5)*(i?63:36);if(p&&(i&&($e(S)<2.6||$e(E)<2.6||Math.hypot(E,S)<9)||!i&&$e(E-ve(S))<2.8))continue;for(let I=0;I<(p?9:1);I++)b.push(E,0,S),g.push(Z-I*.006,q*31.7%1)}}const y=new Ve;y.setAttribute("position",new bt(b,3)),y.setAttribute("uv",new bt(g,2));const A=ae(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${p?"7.":"16."})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${u?"warm":p?"mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))":"mix(vec3(.52,.67,1.5),warm,step(.76,v.y))"};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${u?".11":".034"})*smoothstep(.14,.68,dist));`,`v.x=fract(v.x+t*(.68+.54*v.y)*${u?".034":p?".017":".008"});
       p.y+=v.x*${u?"2.1":p?"19.":"11."};
       float angle=v.y*83.+v.x*${p?"13.":"4."}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${u?".19":p?".44":"1.23"};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${p?"1.-float(gl_VertexID%9)*.103":"1."};
       gl_PointSize=clamp(${u?"18.":p?"66.":"74."}*(.58+v.y)/max(.1,distanceToEye),${p?"2.8":"2."},${u?"9.":"7."});`,"add","varying float tail;"),H=new Ne(y,A);H.frustumCulled=!1,f.add(H)}function It(h,u,p,b,g,x,y=!1){const A=Array.from({length:u},()=>[(t()-.5)*p,t()*b,(t()-.5)*p]).flat(),H=new Ve().setAttribute("position",new bt(A,3)),$=ae(`vec2 a=gl_PointCoord-.5;${y?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${x},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${g.toFixed(3)}*(1.+.18*sin(p.z*18.)),${b.toFixed(2)});
      p.x+=${y?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${y?"96.":"19."}/length((modelViewMatrix*vec4(p,1.)).xyz),1.5,${y?"18.":"4."});`),Z=new Ne(H,$);return Z.frustumCulled=!1,h.add(Z),Z}function Oe(h,u,p,b,g){L(h,R,vs(g*.87,g,b,g<.4?10:16,.094),u,b/2,p);for(const x of ne){const y=xe(h,R,u,x<0?b:0,p,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],g<.4?12:18);y.scale.setScalar(g),x<0&&(y.rotation.x=N),L(h,k,new jt(g*1.14,g*.07,5,24),u,x<0?b-.57*g:.57*g,p).rotation.x=N/2}}function $s(h){const u=ae(`float a=sin(v.x*3.14159)*sin(v.y*3.14159);
      gl_FragColor=vec4(1.,.88,.75,a*a*(.12+.46*n(vec2(v.x*3.,v.y*5.-t*1.1))));`,"p.x+=v.y*.116*sin(p.x*3.+v.y*8.-t*1.6);p.z+=v.y*.08*cos(t+v.y*7.);"),p=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];G(h,_,2.52,.105,1.24,0,.922,0),G(h,_,2.28,.15,1,0,.806,0),le(h,R,3.35,.24,0,2.5,-1.7,N),le(h,k,3.05,.07,0,2.5,-1.7,N),le(h,ue,2.97,.016,0,2.5,-1.7,N);for(let g=0;g<=90;g++){const x=g*N/90;L(h,g%10?k:ue,new ye(.013,.018,g%5?.15:.37,5),3.29*Te(x),2.5+3.29*B(x),-1.45).rotation.z=x-N/2}for(const g of ne){Oe(h,g*3.35,-1.7,2.53,.28),L(h,_t,new se(1.46,4.2,44,22),g*2.15,2.22,-1.36);for(const A of ne)xe(h,_,g*1.02,0,A*.425,p,14);const x=g*.65;xe(h,K,x,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),L(h,De,new Bt(.108,32),x,1.17,0).rotation.x=-N/2,le(h,De,.115,.008,x,1.205,0,qe-.23).rotation.x=N/2,le(h,K,.064,.016,x+g*.118,1.086,0).scale.y=1.2,fe(h,De,.013,x+.034,1.201,.11),L(h,u,new se(.24,.81,8,26),x,1.593,0);const y=J(h,g*1.54,0,-.22+g*.18,-g*1.12+.16);G(y,_,.66,.095,.62,0,.51,0),G(y,_,.69,.14,.08,0,1.38,-.3);for(const A of ne)for(const H of ne)xe(y,_,.254*A,0,.245*H,p,12).scale.set(.64,.56,.64);for(let A=-3;A<=3;A++)xe(y,_,A*.094,.54,-.26,p,10).scale.set(.39,.92,.39)}xe(h,K,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const b=new Ss;b.moveTo(-.1,-.12),b.lineTo(-.1,.04),b.bezierCurveTo(-.18,.16,.18,.16,.1,.04),b.lineTo(.1,-.12),L(h,_,new Ms(b,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-N/2,Le(h,k,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),fe(h,k,.042,.4,1,.04).scale.set(1,.27,1.65),xe(h,k,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),fe(h,Ge,.14,0,2.57,0),Jt(h,0,2.41,0)}const He=J(f);function qs(){const h=J(He),u=k.clone(),p=K.clone(),b=new Ae(4547714),g=ae(`vec2 q=v*7.;float mist=n(q*.52)+.26*n(q*7.+t*.08),drop=n(q*vec2(36.,12.)+vec2(0.,t*.11));
      vec3 sea=vec3(.025,.25,.35)+vec3(.28,.92,1.)*(caustic(q)*.58+drop*.17+v.y*.45);
      vec3 c=mix(sea,vec3(.76,.97,1.),smoothstep(.42,1.,mist+drop*.09));
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");L(h,g,new Bt(1.82,80),0,2.08,0).scale.x=.63;for(const M of[1.82,1.91,2.02])le(h,u,M,M===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let M=0;M<48;M++)fe(h,u,.039,1.204*Te(M*qe/48),2.08+1.91*B(M*qe/48),.091);for(const M of ne)Le(h,u,.078,[M*.98,1,0],[M*.88,.51,0],[M*1.15,.095,.23],[M*1.25,.182,.34],[M*1.16,.22,.33]),fe(h,u,.117,M*1.13,.088,.24).scale.z=1.45;xe(h,p,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]),Le(h,u,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),Be(h);const x=ae(`float fin=step(1.5,v.x); float mottling=n(v*vec2(9.,6.));
      vec3 c=mix(vec3(1.,.25,.055),vec3(1.,.87,.57),smoothstep(.56,.62,mottling));
      float rim=pow(1.-min(1.,abs(facing)),2.4);
      float nacre=.5+.5*sin(v.x*12.+facing*6.+t*.42);
      vec3 pearl=mix(vec3(1.,.87,.69),vec3(.68,.87,1.),nacre);
      c+=mix(pearl,vec3(1.45,.75,.19),H*(.74-.46*nacre))*(rim*.84+.15*fin);
      if(v.x>3.5)c=vec3(.015);gl_FragColor=vec4(c*(1.15+.35*p.y),(.91-fin*(.42+.17*sin(v.y*49.)))*(1.-loss));`,`p.z+=.16*pow(max(0.,.42-p.x),2.)*sin(t*3.2+p.x*5.+float(gl_InstanceID));
       p=(instanceMatrix*vec4(p,1.)).xyz;
       vec3 viewNormal=normalize(normalMatrix*mat3(instanceMatrix)*normal);
       facing=dot(viewNormal,normalize(-(modelViewMatrix*vec4(p,1.)).xyz));`,"alpha","varying float facing;"),y=new Q,A=new Ie(1,20,12),H=A.attributes.position;for(let M=0;M<H.count;M++){const S=H.getX(M),E=.62+.38*B(2*S+.7);H.setXYZ(M,S*.46,H.getY(M)*.146*E,H.getZ(M)*.1*E)}A.computeVertexNormals(),L(y,x,A);for(const M of[-1,0,1]){const S=new se(1,1,10,8),E=S.attributes.position,I=S.attributes.uv;for(let oe=0;oe<E.count;oe++){const j=I.getX(oe),me=2*I.getY(oe)-1;I.setX(oe,j+2),E.setXYZ(oe,-j*(.24+.17*me*me),(.03+.18*j)*me+.03*j,j*.021*B(me*13))}const pe=L(y,x,S,M?.09:-.38,M?-.025:0,M*.074);if(pe.rotation.x=M*1.18,M){pe.scale.setScalar(.54);const oe=fe(y,x,.017,.32,.022,M*.064).geometry.attributes.uv;for(let j=0;j<oe.count;j++)oe.setX(j,4+oe.getX(j))}}Be(y);const $=new it(y.children[0].geometry,x,28),Z=new ns;He.add($),$.frustumCulled=!1;const q=It(f,320,4,4,.21,"vec3(.33,.56,.78)*loss");q.position.copy(He.position),w.push(M=>{He.visible=D.value<1,q.visible=D.value>.01;for(const S of[u,p])S.transparent=!0,S.opacity=1-D.value,S.color.copy(S===u?k.color:K.color).lerp(b,D.value);if(He.visible){for(let S=0;S<28;S++){const E=2.7+S%6*.66,I=S*2.4+M*.71/E;Z.position.set(B(I)*E,1.24+S*7%13*.38+.28*Te(M*.63+S),Te(I)*E+1),Z.rotation.set(0,I,.13*B(S+M*.63),"YXZ"),Z.scale.setScalar(.48+.107*(S%6)),Z.updateMatrix(),$.setMatrixAt(S,Z.matrix)}$.instanceMatrix.needsUpdate=!0}})}function Ns(h){const u=new Ye({color:4219751,roughness:.88}),p=J(h,-.65,0,0,.24);G(p,_,1.31,.32,1.16,0,.32,0,.11),G(p,u,1.23,.26,1.13,0,.59,0,.12);const b=G(p,u,1.35,1.6,.32,0,1.27,-.47,.15);b.rotation.x=-.14;for(let g=-1;g<=1;g++)for(let x=0;x<3;x++)fe(p,u,.255,g*.39,.86+x*.37,-.35-x*.045).scale.set(.99,1,.54),g<1&&x<2&&fe(p,k,.035,g*.39+.195,1.04+x*.37,-.266-x*.045);for(const g of ne){const x=g*.651;for(const y of ne)xe(p,_,x*.82,0,y*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);Le(p,u,.166,[x,.63,.4],[x,.98,.46],[x,1.04,-.04],[x,1.75,-.13],[x*.87,1.94,-.48]),Le(p,k,.019,[x,.53,.555],[x,1.07,.6],[x,1.17,.071],[x,1.82,.019],[x*.85,2.06,-.43]),fe(p,u,.145,x,1,.12).scale.z=3.1,le(p,k,.11,.015,x,1,.54)}G(h,_,1.1,.94,.87,.82,.52,0),G(h,_,1.24,.091,.97,.82,1,0);for(const g of[.24,.53,.82])G(h,k,1,.258,.04,.82,g,.445),G(h,_,.96,.223,.045,.82,g,.46),fe(h,k,.05,.82,g,.53);xe(h,k,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]),L(h,Ge,vs(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[g,x]of[[.527,1.835],[.31,2.505]])le(h,k,g,.016,.9,x,-.15).rotation.x=N/2;for(let g=0;g<19;g++)fe(h,k,.011,1.22,1.52+g*.019,0);fe(h,ue,.024,1.22,1.5,0),Jt(h,.9,1.8,-.15);for(const g of ne)le(h,k,.079,.006,.67+g*.092,1.086,.329).rotation.x=-1.16,Le(h,k,.005,[.67+g*.17,1.09,.32],[.67+g*.16,1.06,.22],[.67-g*.09,1.059,.21]);Le(h,k,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]),xe(h,et,1.18,1.05,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]),L(h,_t,new se(4.5,4.2,68,24),0,2.17,-1)}const ve=h=>B(h*.085)*3.4*Ze.smoothstep(h,2,14),Vs=i?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:a?0:1.45,maxZ:46,curveFn:ve};function Qt(h,u){return i&&$e(h)<=2.15&&u>=13.5?Math.min(2,(u-13.5)*2/11):a&&u<=12?Math.min(2,(12-u)/6):.12}function Gs(h){const u=i?11:12;for(let b=0;b<16;b++){const g=u*(b+.5)/16,x=i?0:ve(g),y=2-b/8,A=4.75+b*.045;G(h,X,A,y+.22,u/16,x,(y-.22)/2,g),G(h,k,A-.06,.043,.075,x,y-.013,g+u/32-.036);for(const H of ne)fe(h,ue,.068,x+H*(A/2-.36),y,g).scale.y=.25,b%2===0&&Oe(h,x+H*(A/2+.44),g,y*1.82+.42,.46)}G(h,X,5,2.2,2,0,.9,-1);for(const b of ne)G(h,R,.83,7,.96,b*1.85,5.49,0,.13),Oe(J(h,0,2),b*1.86,.49,6.99,.23),G(h,k,.09,6.55,.14,1.43*b,5.22,.42);G(h,R,4.88,.75,1.18,0,8.85,0,.1),G(h,k,4.68,.083,1.19,0,8.59,0);const p=ae(`vec2 q=v-.5;float ray=n(vec2(atan(q.y,q.x)*18.,t*.38));
      float a=max(0.,1.-length(q)*1.62);gl_FragColor=vec4(vec3(1.,.87,.66)*(2.+ray+a*5.+sin(t*.72)*.44),1.);`,"","solid");L(h,p,new se(2.93,6.6),0,5.28,.19),L(h,ae(`vec2 q=v-.5;float rays=n(vec2(atan(q.y,q.x)*22.,t*.32));
      gl_FragColor=vec4(1.,.91,.73,pow(max(0.,1.-2.*length(q)),2.)*(.65+rays));`),new se(13,15),0,5,.82)}function st(h,u,p,b,g,x,y){z.push({id:h,label:u,cue:p,position:new ce(b,Qt(b,g),g),lookAt:x,accentHex:y})}if(st("spawn","Arrival","Follow the inlay.",i?0:ve(42),i?0:42,new ce(0,a?4:2.6,i?-24:0),16764809),i||a||d==="pilgrimage_kitchen"){const h=i?24:a?-5.6:0,u=a?16:0;$s(J(m,h,a?0:.12,u,i?-N/2:a?.92:0)),st("kitchen","Kitchen","Two cups.",i?21.35:a?ve(16)-1.5:ve(3),i?0:a?16:3,new ce(h,1.22,u),16758626)}if(i||a||d==="pilgrimage_mirror"){const h=a?5.6:0,u=i?-24:a?16:0;He.position.set(h,a?0:.12,u),He.rotation.y=a?-.76:0,qs(),st("mirror","Steamed Mirror","A patch of clear glass.",a?ve(18):i?0:ve(3),u+(a?2:3),new ce(h,2,u),9629695)}const pt=i?[0,N/2,N,-N/2]:[0];if(i){Ns(J(m,-24,.12,0,N/2)),st("bedside","Bedside","The lamp is still on.",-21.1,0,new ce(-24,1.42,0),16768407),Dt("dust"),L(m,X,new ye(8.5,8.65,.42,96),0,-.09,0);for(const u of[.64,.83,3.8,4,7.88,8.33])le(m,u===.64?ue:k,u,.027,0,.12,0).rotation.x=N/2;L(m,tt,new se(3,3),0,.141,0).rotation.x=-N/2;const h=ae(`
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
      gl_FragColor=vec4(mix(vec3(.48,.65,.88),tint,H),pulse*(arc+.58*shaft+1.4*head));`);h.side=Rt;for(let u=0;u<16;u++){const p=J(m,0,.124,0,u*N/8),b=u%4?u%2?2.54:3.74:6.9;L(p,k,new Ft(.29,b,4),0,0,b/2+.88).scale.set(1,1,.038),p.children[0].rotation.x=N/2,u%4===0&&(L(p,h,new se(3.6,5.2),0,.031,5.2).rotation.x=-N/2)}}(a||i)&&(Gs(J(m,0,0,i?24.5:0,i?N:0)),st("threshold","Wake Threshold","The last step.",i?0:ve(11.5),i?15.2:11.5,new ce(0,3.85,i?24.5:0),16775390));for(const h of pt){const u=J(m,0,0,0,h),p=i?8:a?12:-2,b=i?h===0?13.5:26:46.5,g=Math.ceil((b-p)/.94),x=(b-p)/g,y=i?4.65:3.96;for(let A=0;A<g;A++){const H=p+(A+.5)*x,$=i?0:ve(H),Z=J(u,$,0,H),q=i?0:(ve(H+x/2)-ve(H-x/2))/x;Z.matrix.makeShear(0,0,0,0,q,0).setPosition($,0,H),Z.matrixAutoUpdate=!1,G(Z,n?he:R,y,.38,x-.017,0,i?-.076:-.07,0);for(const M of ne){const S=M*(y/2-.23);G(Z,k,.036,.023,x,S,.12,0),A%4===0&&(fe(Z,ue,.075,S,.139,0).scale.y=.29),t()<.38&&(G(Z,X,.46+t(),.43,.88,M*(y/2+.7+t()),-.24,0).rotation.z=t()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,i?4:3).forEach(([h,u,p],b)=>{const g=35-b*10,x=i?new ce(4.5,1.8,-9).applyAxisAngle(new ce(0,1,0),b*N/2):new ce(ve(g)+(b%2?-2:2),1.64,g);F.push({id:"echo-"+b,tag:h,title:u,whisper:p,position:x,radius:i?4.85:2.55});const y=J(f);y.position.copy(x),fe(y,et,.18,0,0,0),fe(y,ue,.05,0,0,0);for(const A of ne)le(y,k,.28+A*.038,.009).rotation.x=A*.69;Be(y),w.push(A=>{y.rotation.y=A*.66+b,y.position.y=x.y+.09*B(A+b)})});function Us(){const h=ae(`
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
       p+=normal*span*(.16*fold+.62*sin(wind+drop*2.7)+.21*drop*sin(v.x*15.-wind));`,"alpha");h.forceSinglePass=!0;function u(q,M,S,E){const I=new se(1,1,48,12),{position:pe,uv:oe}=I.attributes;for(let j=0;j<pe.count;j++){const me=oe.getX(j),we=oe.getY(j);pe.setXYZ(j,M.x+me*(S.x-M.x),M.y+me*(S.y-M.y)-E*(1-we),M.z+me*(S.z-M.z))}I.computeVertexNormals(),L(q,h,I)}const p=[];function b(q,M){p.push(new Qe().makeScale(M,M,M).setPosition(q))}for(const q of pt){const M=J(m,0,0,0,q),S=[];for(let E=0;E<(i?4:8);E++){const I=i?10+E*6.2:-7+E*8,pe=8.6+1.06*Te(E*1.6)+.45*B(q+E),oe=a&&$e(I-16)<6?10.4:6.74+.44*Te(E*1.2);for(const[j,me]of ne.entries()){const we=me*oe+(i?0:ve(I)),ke=pe+me*.31*B(E);Oe(M,we,I,ke,.365),xe(M,k,we,ke,I,[[.54,-.055],[.54,.079],[.37,.1],[.31,.27],[.11,.36],[.053,.88],[0,1.14]],16);for(const re of[.44,1.1,ke-2.27,ke-.51])L(M,k,new ye(.397,.397,.088,20),we,re,I);le(M,ue,.34,.012,we,ke+.13,I).rotation.x=N/2;const te=new ce(we,ke-.46,I);if(E&&u(M,S[j],te,1.81),j&&E%3===0&&u(M,S[0],te,1.08),S[j]=te,(E+j)%2===0){const re=new ce(we-me*1.32,1.62+1.85*t(),I+.38).applyAxisAngle(new ce(0,1,0),q);b(re,.79+t()*.41)}}}}let g=-1;for(const q of z){if(q.id==="spawn")continue;q.id==="mirror"&&(g=p.length);const M=q.position.clone().sub(q.lookAt).setY(0).normalize(),S=new ce(M.z,0,-M.x);for(const E of ne)for(let I=0;I<3;I++){const pe=q.lookAt.clone().addScaledVector(S,E*(1.91+I*.49+.22*t())).addScaledVector(M,1.21-I*1.25+.41*t());pe.y=(q.id==="threshold"?3.76:1.55)+I*1.16+.79*t()+E*.28,b(pe,.68+t()*.58)}}const x=`
      float id=float(gl_InstanceID);
      float phase=id*2.39996;
      vec3 centre=instanceMatrix[3].xyz;
      centre.y+=.16*sin(t*.47+phase);
      centre.xz+=.075*vec2(cos(t*.31+phase),sin(t*.29+phase));
      float size=instanceMatrix[0].x;
      float glimmer=.92+.08*sin(t*1.15+phase);
      glow=glimmer*exp(-.00086*dot(centre-cameraPosition,centre-cameraPosition));
      ${g<0?"":`if(gl_InstanceID>=${g} && gl_InstanceID<${g+6})glow*=1.-loss;`}`,y="varying float glow;",A=ae(`
      float rib=smoothstep(.86,.99,cos(v.x*50.2655));
      float pane=smoothstep(.246,.26,v.y)*(1.-smoothstep(.583,.598,v.y));
      float heart=exp(-abs(v.y-.417)*8.);
      vec3 c=mix(vec3(.43,.64,1.),vec3(1.,.41,.066),H);
      vec3 gilt=c*(.29+.51*abs(sin(v.x*6.283)));
      c=mix(gilt,c*(1.54+heart*3.4)+vec3(.6,.58,.32)*heart,pane*(1.-rib*.84));
      gl_FragColor=vec4(c,glow);`,x+"p=centre+position*size;","alpha",y);A.side=Rt;const H=ae(`
      float d=length(v-.5)*2.;
      vec3 c=mix(vec3(.39,.59,1.),vec3(1.,.34,.067),H);
      gl_FragColor=vec4(c,glow*(exp(-d*6.)+.17*pow(max(0.,1.-d),3.)));`,x+"p=centre+transpose(mat3(viewMatrix))*position*size;","add",y);H.side=Rt;const $=[[0,-.55],[.044,-.39],[.178,-.32],[.16,-.28],[.205,-.17],[.225,0],[.205,.17],[.16,.28],[.195,.31],[.091,.39],[.035,.49],[.027,.54],[0,.58]],Z=new As($.map(([q,M])=>new Mt(q,M)),24);for(const[q,M]of[[Z,A],[new se(3.9,3.9),H]]){const S=new it(q,M,p.length);p.forEach((E,I)=>S.setMatrixAt(I,E)),S.frustumCulled=!1,f.add(S)}}function js(){const h=ae(`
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
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);h.forceSinglePass=!0;const u=J(f,0,20,i?-12:-1);for(let p=0;p<3;p++){const b=L(u,h,new wi(.952,1.04,256));b.scale.setScalar(14+5.25*p),w.push(g=>{const x=.12+.19*p+.05*B(.043*g+2.3*p),y=(p-1)*.52+.19*B(.037*g+p);b.rotation.set(-N/2-x,y,(p===1?-.024:.019)*g+p,"YXZ")})}}function Xs(){const h=new Q,u=X.clone();u.color.setHex(5266037),u.emissive.setHex(1383212),u.flatShading=!0;function p(S,E,I,pe,oe,j,me,we=0){const ke=new ye(oe,pe,I-E,6).rotateY(N/6),te=ke.attributes.position;for(let re=0;re<te.count;re++){const ut=te.getX(re),Ys=te.getZ(re),Ks=te.getY(re)>0?me:j;te.setY(re,te.getY(re)+Ks*(ut+.31*Ys))}ke.computeVertexNormals(),L(h,S,ke,we,(I+E)/2,0)}p(u,0,1.94,.39,1.02,-.84,.48),p(k,1.94,2.1,1.04,1.04,.48,.48),p(ue,2.1,2.129,1.01,1.01,.48,.48),p(k,2.28,2.37,1.01,1.01,.48,.48,.054),p(u,2.37,7.85,.99,.65,.48,-1.53,.054),p(k,7.85,7.94,.67,.67,-1.53,-1.53,.054),G(h,k,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054;const b=le(h,ue,.164,.012,.054,4.33,.779);b.rotation.x=-.054,Be(h);const g=[],x=[],y=new ns;for(const S of pt)for(const E of ne)for(let I=0;I<(i?4:9);I++){const pe=i?11.8+I*6.6:-10+I*7.75,oe=a&&$e(pe-16)<6?11.2:8.1,j=E*(oe+t()*3.8)+(i?0:ve(pe)),me=new ce(j,0,pe).applyAxisAngle(new ce(0,1,0),S),we=.73+.67*t(),ke=.56+t()*.81;for(let te=0;te<3;te++){const re=te===0?1:te===1?.44:.21,ut=te===0?0:1.55+te*.69;y.position.copy(me),y.position.x+=E*Te(S)*ut,y.position.z-=E*B(S)*ut,y.position.y=1.19+t()*1.46+te*1.14,y.rotation.set((t()-.5)*.24,S+(E<0?1:-1)*(.76+t()),(t()-.5)*.34,"YXZ"),y.scale.set(we*re,ke*re,we*re),y.updateMatrix(),g.push(y.matrix.clone())}for(let te=0;te<4;te++){const re=.082+t()*.26;y.position.copy(me),y.position.x-=E*Te(S)*(2.1+t()*2.2),y.position.z+=E*B(S)*(2.1+t()*2.2),y.position.y=.66+t()*6.4,y.position.z+=(t()-.5)*5.5,y.rotation.set(t()-.5,t()*qe,t()-.5),y.scale.set(re,re*(1.22+t()*1.68),re*.74),y.updateMatrix(),x.push(y.matrix.clone())}}const A=[];for(const S of h.children){if(!(S instanceof Y))continue;const E=new it(S.geometry,S.material,g.length);E.instanceMatrix.setUsage(fi),E.frustumCulled=!1,A.push(E),f.add(E)}const H=g.map(S=>S.elements[13]);w.push(S=>{for(let E=0;E<g.length;E++){const I=g[E];I.elements[13]=H[E]+.23*B(.34*S+E*2.39996);for(const pe of A)pe.setMatrixAt(E,I)}for(const E of A)E.instanceMatrix.needsUpdate=!0});const $=ae(`
      vec3 facet=normalize(cross(dFdx(p),dFdy(p)));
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
       p.y+=.26*sin(t*.4+phase);`,"alpha");$.forceSinglePass=!0;const Z=new gi(1),q=Z.attributes.uv;for(let S=0;S<q.count;S++)q.setXY(S,S%3===0?1:0,S%3===1?1:0);const M=new it(Z,$,x.length);x.forEach((S,E)=>M.setMatrixAt(E,S)),M.frustumCulled=!1,f.add(M),js()}const es=ae(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),ts=ae(`float flicker=.71+.29*n(vec2(t*6.,floor(p.z)));
    gl_FragColor=vec4(1.,.51,.13,pow(sin(v.y*1.57),2.)*flicker*.18*exp(-dist*.056));`),Lt=[];if(r)Us();else if(v)Xs();else for(const h of pt)for(let u=0;u<(i?3:10);u++)for(const p of ne){const b=i?11+u*7:u*6-7,g=p*(n?3.9:o?8:9.6)+(!i&&n?ve(b):0),x=J(m,0,0,0,h);if(l){const y=10+3*B(u*1.7+p);Oe(x,g,b,y,.85),G(x,R,2.52,1,4.7,g,y,b,.16).rotation.x=.12*p,G(x,k,2.58,.1,4.3,g,y-.51,b);const A=new ce(g,0,b+2.6).applyAxisAngle(new ce(0,1,0),h);Lt.push([A.x,A.z])}if(l||c){const y=J(x,g*(c?1:1.55),0,b+1.6);y.rotation.z=p*(c?.52:.16)*B(u*7+p);const A=5+t()*12;L(y,X,new ye(.96,1.34,3,5),0,.41,0),L(y,R,new ye(.38,1,A,5),0,A/2+2.57,0),L(y,Ce,new ye(1,1,.085,5),0,2.54,0),Le(y,Ce,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,A+2.57,.38])}else if(o){Oe(x,g,b,8,.97);for(const y of ne)Oe(x,g+.72*y,b+.58,7.7,.32);for(const[y,A,H]of[[R,.51,0],[k,.112,.44],[Ce,.043,.6]]){const $=b+H;Le(x,y,A,[g,7.1,$],[g*.86,11.8,$],[g*.51,15.1,$],[0,17.92,$])}L(x,Ce,new ye(.044,.045,7.3,6),g-p*.98,3.8,b),L(x,es,new se(6,23),p*4,8,b+1).rotation.z=p*.48}else{const y=J(x,g,0,b);if(y.rotation.z=p*(.045+t()*.125),L(y,he,new ye(.19,.28,2.35,8),0,.58,0),le(y,k,.217,.04,0,1.45,0).rotation.x=N/2,(u+(p>0?1:0))%2===0){xe(y,X,0,1.5,0,[[.184,0],[.1,.37],[.052,2.46],[.25,2.54],[.25,2.6]],10),L(y,et,new ye(.24,.17,.55,6),0,4.36,0),L(y,ue,new ye(.145,.104,.52,6),0,4.36,0),L(y,X,new Ft(.38,.31,6),0,4.78,0);for(const $ of ne)G(y,X,.033,.59,.05,$*.18,4.35,.105);L(y,ts,new Ft(2.28,4.3,28,1,!0),0,2.14,0),L(y,tt,new se(5,5),0,4.35,.25),L(x,tt,new se(6,6),g,.04,b).rotation.x=-N/2}const A=J(f,0,0,0,h),H=J(A,p*(9+t()*5),2+t()*5,b,t()-.5);for(const $ of[-1,0,1])G(H,he,.1,3,.14,$,0,0),G(H,he,2.1,.1,.14,0,1.45*$,0);Be(H),w.push($=>{H.rotation.z=.14*B(u+$*.24),H.position.y=3+2*B($*.26+b+p)}),L(x,X,new ye(1.63,2.62,13+t()*31,6),p*(17+t()*11),6,b).rotation.z=t()*.28}}if(l){const h=It(f,6500,1,12,-2.61,"vec3(1.,.58,.16)"),u=h.geometry.attributes.position;for(let p=0;p<u.count;p++){const[b,g]=Lt[p%Lt.length];u.setXYZ(p,b+u.getX(p)*1.62,u.getY(p),g+u.getZ(p))}}if(o||c){const h=J(f,0,o?5.8:10,i?-40:-18);if(o){for(let u=0;u<16;u++){const p=J(h);p.rotation.z=u*qe/16,le(p,k,3.87,.11,0,4.49,0).scale.x=.39,le(p,Ce,3.66,.034,0,4.49,0).scale.x=.39,L(p,et,new Bt(3.66,32),0,4.49,0).scale.x=.39}for(const u of[1.73,7.7,8.52])le(h,Ce,u,.061);Be(h),w.push(u=>{h.rotation.z=u*.021})}else{L(h,De,new Ie(8.74,56,36)),De.fog=!1,le(h,Ce,8.89,.083);for(let u=0;u<4;u++){const p=J(h),b=11+u*2.15;for(let g=0;g<8;g++){const x=g*N/4;for(const[y,A,H]of[[X,.38,0],[k,.103,.42],[Ce,.034,.59]])le(p,y,b-H,A,0,0,0,.68).rotation.z=x;for(let y=0;y<8;y++){const A=x+.086*y;L(p,k,new ye(.053,.054,y?.64:1.54,5),(b+.54)*Te(A),(b+.54)*B(A),0).rotation.z=A-N/2}}Be(p),w.push(g=>p.rotation.set(.34+u*.29,.49*B(u*2.8+g*.05),g*(u%2?.054:-.043)+u))}}}r||v?Dt(r?"dew":"stars"):It(f,n?11500:3100,i?59:71,n?11:16,n?-8:c?.88:.14,n?"vec3(.43,.64,.89)":c?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",n).position.z=i?0:18,!i&&Ue.length&&Dt("dust");const ss=[];m.traverse(h=>{(h instanceof Ne||h instanceof xi)&&ss.push(h)});for(const h of ss)f.attach(h);Be(m);let zt=!1,is=0;function as(h){const u=C.value=Ze.clamp(h,0,1),p=r||v?Math.max(0,.9-u):1-u;dt.value.setHex(de).lerp(new Ae(2374489),.78*p),U.color=dt.value.getHex(),U.density=ee*(1.45-.5*u),f.parent instanceof nt&&f.parent.fog instanceof Ts&&(f.parent.fog.color.copy(dt.value),f.parent.fog.density=U.density),Ge.emissive.setHex(8436970).lerp(new Ae(16751926),u),Ge.emissiveIntensity=.33+1.5*u;for(const b of T)b.color.copy(Ge.emissive),b.intensity=4+u*13}function os(h,u,p){const b=Math.max(0,h-is);is=h,D.value=p?Number(zt):Ze.clamp(D.value+(zt?1:-1)*b*.76,0,1),Kt.position.copy(u),p||(P.value+=b);for(const g of w)g(P.value)}function Zs(){const h=new Set([R,X,k,_,he,K,Ce,ue,De,et,Ge,_t,tt,es,ts]);f.traverse(p=>{(p instanceof Y||p instanceof Ne)&&(p.geometry.dispose(),h.add(p.material)),p instanceof it&&p.dispose()});const u=new Set;for(const p of h)p instanceof Ye&&(p.map&&u.add(p.map),p.bumpMap&&u.add(p.bumpMap),p.roughnessMap&&u.add(p.roughnessMap)),p.dispose();u.forEach(p=>p.dispose()),T.forEach(p=>p.dispose()),f.clear(),w.length=0,T.length=0,Ue.length=0}return as(.9),os(0,new ce,!1),{root:f,landmarks:z,echoes:F,walkBounds:Vs,fogConfig:U,getFloorElevation:Qt,setMirrorPruned(h){zt=h},setWarmth:as,update:os,dispose:Zs}}const Oi=`
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ws=`
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,Os=`
${Ws}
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
`,Hi=`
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
${Os}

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
`,Hs=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,$i=`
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

${Os}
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
`,qi=Hs,Ni=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uFiltered;
uniform sampler2D uRawScene;
uniform float uTime;
uniform float uSplitX;
uniform float uGrainAmt;
uniform float uApproach;
uniform vec2 uResolution;
${Ws}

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
`,Ht={filmic_clean:0,nocturne_halation:1,oneiric_mikoshi:2,impasto_reverie:3,opaline_mirage:4,lucid_palimpsest:5,velvet_phosphene:6},Vi={eclipse_ruins:0,drowned_cathedral:1,liminal_nocturne:2,last_meridian:3,twilight_mist:4,astral_glass:5};function ge(d,e,s){return Math.max(e,Math.min(s,d))}class Gi{container;callbacks;renderer;scene=new nt;camera=new Xt(58,16/9,.08,360);sun=new wt(16760694,3.2);hemi=new Cs(16047553,3877930,.72);fog=new Ts(1774872,.022);water;waterMat;sceneTarget;fbTargets;fbReadIdx=0;feedbackPrimed=!1;postScene=new nt;postCam=new ki(-1,1,1,-1,0,1);postMat;postGeo=new se(2,2);blitScene=new nt;blitMat;rig=null;currentLayout="open_hub";filterId="oneiric_mikoshi";intensity01=.82;splitX=0;warmth01=.9;mirrorPruned=!1;reducedMotion=!1;posX=0;posZ=0;yaw=0;pitch=.04;prevPosX=0;prevPosZ=0;prevYaw=0;prevPitch=0;motionEnergy=0;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=e=>this.handleKeyDown(e);onKeyUpBound=e=>this.handleKeyUp(e);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1};constructor(e,s={}){this.container=e,this.callbacks=s,this.renderer=new Ps({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=Es,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi),this.water=new Tt(new se(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uDreamSheen:{value:.7},uWaterTint:{value:new Ee(.44,.56,.66)},uWaterGlow:{value:new Ee(.014,.024,.036)},uFogColor:{value:new Ee(1774872)},uFogDensity:{value:.022}},vertexShader:Oi,fragmentShader:Hi}}),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water);const t=new Si(1280,720);t.type=Mi,t.format=Pi,t.minFilter=ls,t.magFilter=ls,this.sceneTarget=new $t(1280,720,{type:qt,samples:0,minFilter:mt,magFilter:mt,depthTexture:t});const i=()=>new $t(1280,720,{type:qt,samples:0,minFilter:mt,magFilter:mt,depthBuffer:!1,stencilBuffer:!1});this.fbTargets=[i(),i()],this.postMat=new be({uniforms:{uFrame:{value:this.sceneTarget.texture},uDepth:{value:this.sceneTarget.depthTexture},uPrevFrame:{value:this.fbTargets[0].texture},uTime:{value:0},uFilterMode:{value:Ht[this.filterId]},uIntensity:{value:this.intensity01},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uMotion:{value:0},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProjection:{value:new Qe},uCameraWorld:{value:new Qe},uCameraPos:{value:new ie},uResolution:{value:new Mt(1280,720)}},vertexShader:Hs,fragmentShader:$i,depthTest:!1,depthWrite:!1}),this.postScene.add(new Y(this.postGeo,this.postMat)),this.blitMat=new be({uniforms:{uFiltered:{value:this.fbTargets[1].texture},uRawScene:{value:this.sceneTarget.texture},uTime:{value:0},uSplitX:{value:this.splitX},uGrainAmt:{value:.028},uApproach:{value:0},uResolution:{value:new Mt(1280,720)}},vertexShader:qi,fragmentShader:Ni,depthTest:!1,depthWrite:!1}),this.blitScene.add(new Y(this.postGeo,this.blitMat)),this.bindEvents(),this.resize()}resetFeedbackBuffers(){this.feedbackPrimed=!1;const e=this.renderer.getRenderTarget(),s=new Ee;this.renderer.getClearColor(s);const t=this.renderer.getClearAlpha();this.renderer.setClearColor(0,1);for(const i of this.fbTargets)this.renderer.setRenderTarget(i),this.renderer.clear(!0,!1,!1);this.renderer.setRenderTarget(e),this.renderer.setClearColor(s,t)}loadScene(e,s,t=!1){const i=this.rig!==null&&this.currentLayout===e,a=this.posX,o=this.posZ,n=this.yaw,c=this.pitch;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=e;const l=Wi(e,s);this.rig=l,this.scene.add(l.root);const r=l.fogConfig;this.fog.color.setHex(r.color),this.fog.density=r.density,this.scene.background=new Ee(r.background),this.sun.color.setHex(r.sunColor),this.sun.intensity=r.sunIntensity,this.sun.position.set(r.sunPosition[0],r.sunPosition[1],r.sunPosition[2]),this.hemi.color.setHex(r.hemiSky),this.hemi.groundColor.setHex(r.hemiGround),this.hemi.intensity=r.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(r.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(r.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(r.color),this.waterMat.uniforms.uFogDensity.value=r.density,this.waterMat.uniforms.uRain.value=s==="liminal_nocturne"?1:s==="twilight_mist"?.35:0,this.postMat.uniforms.uBiomeMood.value=Vi[s],l.setWarmth(this.warmth01),l.setMirrorPruned(this.mirrorPruned),this.echoCooldowns.clear(),t&&i?(this.posX=a,this.posZ=o,this.yaw=n,this.pitch=c):this.resetPosition(),this.resetFeedbackBuffers()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const e=this.rig?.landmarks.find(s=>s.id==="spawn")??this.rig?.landmarks[0];e?this.teleportToPoint(e):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.resetFeedbackBuffers()}teleportTo(e){const s=this.rig?.landmarks.find(t=>t.id===e);s&&(this.teleportToPoint(s),this.resetFeedbackBuffers())}getPose(){return{x:this.posX,z:this.posZ,yaw:this.yaw,pitch:this.pitch}}setPose(e,s,t,i,a=!1){const o=this.clampWalkPosition(e,s);this.stride+=Math.hypot(o.x-this.posX,o.z-this.posZ),this.posX=o.x,this.posZ=o.z,this.yaw=t,this.pitch=ge(i,-.95,1.05),a&&(this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.resetFeedbackBuffers())}teleportToPoint(e){this.posX=e.position.x,this.posZ=e.position.z;const s=e.lookAt.x-e.position.x,t=e.lookAt.z-e.position.z;this.yaw=Math.atan2(-s,-t);const i=Math.max(.5,Math.hypot(s,t)),a=e.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=ge(Math.atan2(a,i),-.45,.45)}setFilter(e){this.filterId=e;const s=Ht[e];this.postMat.uniforms.uFilterMode.value=s;const t=s>=2;this.waterMat.uniforms.uDreamSheen.value=t?this.intensity01:0,this.blitMat.uniforms.uGrainAmt.value=s===3?.022:s===6?.026:.03,this.resetFeedbackBuffers()}setIntensity(e){this.intensity01=ge(e,0,1),this.postMat.uniforms.uIntensity.value=this.intensity01;const s=Ht[this.filterId]>=2;this.waterMat.uniforms.uDreamSheen.value=s?this.intensity01:0}setSplitCompare(e){this.splitX=ge(e,0,1),this.blitMat.uniforms.uSplitX.value=this.splitX}setWarmth(e){this.warmth01=ge(e/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.rig?.setWarmth(this.warmth01)}setMirrorPruned(e){this.mirrorPruned=e,this.rig?.setMirrorPruned(e)}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.resetFeedbackBuffers(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.keys.clear(),this.dragging=!1))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),t=Math.min(window.devicePixelRatio||1,1.5);this.renderer.setPixelRatio(t),this.renderer.setSize(e,s,!1),this.camera.aspect=e/s,this.camera.updateProjectionMatrix();const i=Math.min(1680,Math.round(e*t)),a=Math.min(980,Math.round(s*t));this.sceneTarget.setSize(i,a),this.fbTargets[0].setSize(i,a),this.fbTargets[1].setSize(i,a),this.postMat.uniforms.uResolution.value.set(i,a),this.blitMat.uniforms.uResolution.value.set(i,a),this.resetFeedbackBuffers()}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.dragging||!this.active)return;const s=e.clientX-this.dragLastX,t=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.yaw-=s*.0042,this.pitch=ge(this.pitch-t*.0032,-.95,1.05)}handleKeyDown(e){if(!this.active||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const s=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(s)&&this.keys.add(s)}handleKeyUp(e){this.keys.delete(e.key.toLowerCase())}stepWalker(e){const s=(...v)=>v.some(f=>this.keys.has(f))?1:0,t=s("arrowleft")-s("arrowright");this.yaw+=t*e*1.48;const i=s("w","arrowup")-s("s","arrowdown"),a=s("d")-s("a");if(i===0&&a===0)return;const o=Math.hypot(i,a),n=(s("shift")?7.6:4.2)*e/o,c=this.posX+(a*Math.cos(this.yaw)-i*Math.sin(this.yaw))*n,l=this.posZ+(-a*Math.sin(this.yaw)-i*Math.cos(this.yaw))*n,r=this.clampWalkPosition(c,l);this.stride+=Math.hypot(r.x-this.posX,r.z-this.posZ),this.posX=r.x,this.posZ=r.z}clampWalkPosition(e,s){const t=this.rig?.walkBounds;if(!t)return{x:e,z:s};if(t.kind==="corridor"){const P=ge(s,t.minZ,t.maxZ),C=t.curveFn(P);return{x:ge(e,C-t.halfWidth,C+t.halfWidth),z:P}}const i=Math.hypot(e,s);if(i<=t.plazaRadius)return{x:e,z:s};const a=Math.abs(e)<=t.armHalfWidth&&Math.abs(s)<=t.maxRadius,o=Math.abs(s)<=t.armHalfWidth&&Math.abs(e)<=t.maxRadius;if(a||o)return{x:e,z:s};const n=e/Math.max(i,.001)*t.plazaRadius,c=s/Math.max(i,.001)*t.plazaRadius,l=Math.hypot(e-n,s-c),r=ge(e,-t.armHalfWidth,t.armHalfWidth),v=ge(s,-t.maxRadius,t.maxRadius),f=Math.hypot(e-r,s-v),m=ge(e,-t.maxRadius,t.maxRadius),w=ge(s,-t.armHalfWidth,t.armHalfWidth),T=Math.hypot(e-m,s-w);return l<=f&&l<=T?{x:n,z:c}:f<=T?{x:r,z:v}:{x:m,z:w}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const e=this.camera.position;for(const a of this.rig.echoes)if(Math.hypot(e.x-a.position.x,e.z-a.position.z)<=a.radius){const n=this.echoCooldowns.get(a.id)??-99;this.elapsed-n>9&&(this.echoCooldowns.set(a.id,this.elapsed),this.callbacks.onEchoTriggered?.(a))}let s=null,t=1/0;for(const a of this.rig.landmarks){if(a.id==="spawn"||a.id==="mirror"&&this.mirrorPruned)continue;const o=Math.hypot(e.x-a.lookAt.x,e.z-a.lookAt.z);o<t&&(t=o,s=a)}const i=s&&t<6.5?s.id:null;return i!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=i,this.callbacks.onLandmarkProximity?.(i?s:null,t)),s?ge((6.8-t)/4.2,0,1):0}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=s,this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(s);const t=Math.hypot(this.posX-this.prevPosX,this.posZ-this.prevPosZ),i=Math.hypot(this.yaw-this.prevYaw,this.pitch-this.prevPitch),a=ge((t*1.4+i*3.8)/Math.max(s,.016)*.14,0,1);this.motionEnergy+=(a-this.motionEnergy)*(1-Math.exp(-6*s)),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch;const o=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,n=this.reducedMotion?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,o+1.66+n,this.posZ),this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.camera.updateMatrixWorld(!0);const c=this.checkEchoesAndLandmarks();this.rig?.update(this.elapsed,this.camera.position,this.reducedMotion),this.waterMat.uniforms.uTime.value=this.elapsed,this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera);const l=this.fbTargets[this.fbReadIdx],r=this.fbTargets[1-this.fbReadIdx];this.postMat.uniforms.uPrevFrame.value=this.feedbackPrimed?l.texture:this.sceneTarget.texture,this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uApproach.value=c,this.postMat.uniforms.uMotion.value=this.motionEnergy,this.postMat.uniforms.uInvProjection.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uCameraWorld.value.copy(this.camera.matrixWorld),this.postMat.uniforms.uCameraPos.value.copy(this.camera.position),this.renderer.setRenderTarget(r),this.renderer.render(this.postScene,this.postCam),this.feedbackPrimed=!0,this.fbReadIdx=1-this.fbReadIdx,this.blitMat.uniforms.uFiltered.value=r.texture,this.blitMat.uniforms.uTime.value=this.elapsed,this.blitMat.uniforms.uApproach.value=c,this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam)};dispose(){this.disposed=!0,this.setActive(!1);const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.water.geometry.dispose(),this.waterMat.dispose(),this.water.dispose(),this.sceneTarget.depthTexture?.dispose(),this.sceneTarget.dispose(),this.fbTargets[0].dispose(),this.fbTargets[1].dispose(),this.postGeo.dispose(),this.postMat.dispose(),this.blitMat.dispose(),this.renderer.dispose(),e.remove()}}const V=Math.PI*2;class Ui{container;canvas;ctx;motes;smacsImg=new Image;kind="none";warmth01=.9;voiceLevel=0;lockProgress=.64;overseerPhaseLabel="01 · COLD START";width=1280;height=720;dpr=1;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();constructor(e){this.container=e,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",this.canvas.style.pointerEvents="none",this.container.appendChild(this.canvas);const s=this.canvas.getContext("2d");if(!s)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=s,this.smacsImg.src=Js;let t=14197;const i=()=>(t=1664525*t+1013904223>>>0,t/4294967296);this.motes=Array.from({length:84},()=>({x:i(),phase:i(),speed:.45+i()*.65,size:.7+Math.pow(i(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),this.resize()}setKind(e){this.kind=e,this.canvas.style.display=e==="none"?"none":"block",this.setActive(e!=="none")}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setVoiceLevel(e){this.voiceLevel=Math.max(0,Math.min(1,e))}setLockProgress(e){this.lockProgress=Math.max(0,Math.min(1,e))}setOverseerPhaseLabel(e){this.overseerPhaseLabel=e.toUpperCase()}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),t=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=s,this.dpr=t,this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(s*t)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=s;const t=this.ctx,i=this.width,a=this.height;switch(t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,i,a),this.kind){case"dream_motes_warm":this.drawDreamMotes(t,i,a,!1,1);break;case"dream_motes_whisper":this.drawDreamMotes(t,i,a,!1,.45);break;case"dream_motes_halo":this.drawDreamMotes(t,i,a,!0,.62);break;case"overseer_zeiss_glass":this.drawOverseerZeissGlass(t,i,a);break;case"sky_zeiss":case"sky_solar_brass":case"sky_zeiss_brass_ticks":case"sky_zeiss_outer_ring":this.drawSkyReticle(t,i,a,this.kind);break;case"instrument_zeiss":case"instrument_solar_brass":case"instrument_zeiss_brass_arc":this.drawInstrumentPlate(t,i,a,this.kind);break}};drawDreamMotes(e,s,t,i,a){const o=this.elapsed,n=this.warmth01;if(i){const l=(.065+this.voiceLevel*.095)*(.7+.3*a),r=s*.34,v=t*.48,f=e.createRadialGradient(r,v,t*.08,r,v,t*.56);f.addColorStop(0,n>.45?`rgba(244, 186, 112, ${l.toFixed(3)})`:`rgba(136, 198, 232, ${l.toFixed(3)})`),f.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.globalCompositeOperation="screen",e.fillStyle=f,e.fillRect(0,0,s*.72,t),e.restore()}e.save(),e.globalCompositeOperation="lighter",e.fillStyle=n>.45?"#ffd089":"#a8d6f0";const c=Math.max(24,Math.floor(this.motes.length*(.45+.55*a)));for(let l=0;l<c;l++){const r=this.motes[l],v=(r.phase+o*r.speed*.052)%1,f=r.x*s*.64+Math.sin(v*7+r.phase*18)*14,m=(1-v)*t*.96,w=1-Math.max(0,(f/s-.5)/.16);e.globalAlpha=Math.sin(v*Math.PI)*.32*a*Math.max(0,w),e.fillRect(f,m,r.size,r.size)}e.strokeStyle=n>.45?"#ffe3b8":"#b8d8eb",e.lineWidth=5.5;for(const[l,r]of[[s*.25,t*.63],[s*.4,t*.66]])for(let v=0;v<14;v++){const f=(o*.19+v/14)%1,m=l-f*28+Math.sin(f*9+o*1.05+l)*f*18,w=r-f*115;e.globalAlpha=.03*a*Math.sin(f*Math.PI)*(.4+.6*n),e.beginPath(),e.ellipse(m,w,4+f*12,16,.35*Math.sin(o+f*8),0,V),e.stroke()}e.restore()}drawOverseerZeissGlass(e,s,t){const i=s*.315,a=t*.475,o=Math.min(s*.24,t*.335),n=this.elapsed;e.save(),e.translate(i,a),e.strokeStyle="rgba(154, 214, 242, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,o,0,V),e.stroke(),e.save(),e.rotate(n*.035),e.strokeStyle="rgba(154, 214, 242, 0.34)",e.setLineDash([4,10]),e.beginPath(),e.arc(0,0,o*.84,0,V),e.stroke(),e.setLineDash([]),e.restore();for(let l=0;l<4;l++)e.save(),e.rotate(l*V/4),e.strokeStyle="rgba(154, 214, 242, 0.44)",e.lineWidth=1,e.beginPath(),e.moveTo(0,-o*.94),e.lineTo(0,-o*1.07),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.52)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,o*1.03,-.09,.09),e.stroke(),e.restore();e.strokeStyle="rgba(168, 222, 246, 0.22)",e.lineWidth=1;for(let l=0;l<72;l++){const r=l/72*V,v=l%6===0;e.save(),e.rotate(r),e.beginPath(),e.moveTo(0,-o*.99),e.lineTo(0,-o*(v?.94:.965)),e.stroke(),e.restore()}const c=.28+this.voiceLevel*.42;e.strokeStyle="rgba(130, 214, 244, 0.62)",e.lineWidth=1.8,e.beginPath(),e.arc(0,0,o*1.06,Math.PI*.5-c,Math.PI*.5+c),e.stroke(),e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(170, 222, 244, 0.76)",e.textAlign="center",e.fillText(`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`,0,o*.76),e.fillStyle="rgba(244, 183, 112, 0.64)",e.fillText("R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419",0,o*.83),e.restore()}drawSkyReticle(e,s,t,i){const a=s*.5,o=t*.5,n=Math.min(s,t)*.38,c=e.createRadialGradient(a,o,n*.65,a,o,Math.hypot(s,t)*.56);if(c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,i==="sky_solar_brass"?"rgba(14,8,3,0.62)":"rgba(2,6,14,0.58)"),e.fillStyle=c,e.fillRect(0,0,s,t),e.save(),e.translate(a,o),i==="sky_zeiss"||i==="sky_zeiss_brass_ticks"||i==="sky_zeiss_outer_ring"){if(e.strokeStyle="rgba(186, 218, 242, 0.28)",e.lineWidth=1,e.beginPath(),e.arc(0,0,n*.55,0,V),e.stroke(),e.setLineDash([2,8]),e.beginPath(),e.arc(0,0,n*.78,0,V),e.stroke(),e.setLineDash([]),e.fillStyle="#ebb062",e.beginPath(),e.arc(0,0,2.2,0,V),e.fill(),i==="sky_zeiss_brass_ticks"){e.strokeStyle="rgba(244, 183, 112, 0.85)",e.lineWidth=2;for(let l=0;l<4;l++)e.save(),e.rotate(l*V/4),e.beginPath(),e.moveTo(0,-n*.74),e.lineTo(0,-n*.85),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.34)",e.lineWidth=1,e.beginPath(),e.arc(0,0,10,0,V),e.stroke()}else if(i==="sky_zeiss_outer_ring"){e.strokeStyle="rgba(244, 183, 112, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,n*1.02,0,V),e.stroke(),e.fillStyle="#f4c486";for(let l=0;l<180;l++){const r=l/180*V,v=l%15===0,f=l%5===0,m=v?11:f?6:3;e.globalAlpha=v?.52:f?.28:.13,e.save(),e.rotate(r),e.fillRect(-.5,-n*1.02-m,v?1.3:.8,m),e.restore()}e.globalAlpha=1}}else if(i==="sky_solar_brass"){e.strokeStyle="rgba(255, 222, 172, 0.42)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,n,0,V),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.25)",e.beginPath(),e.arc(0,0,n*1.07,0,V),e.stroke(),e.fillStyle="#ffdfae";for(let l=0;l<180;l++){const r=l/180*V,v=l%15===0,f=l%5===0,m=v?15:f?9:4.5;e.globalAlpha=v?.85:f?.52:.24,e.save(),e.rotate(r),e.fillRect(-.7,-n*1.01-m,v?1.6:1,m),e.restore()}e.globalAlpha=.88,e.strokeStyle="#f4b770",e.lineWidth=2.4;for(let l=0;l<4;l++)e.save(),e.rotate(l*V/4),e.beginPath(),e.moveTo(0,-n*.94),e.lineTo(0,-n*1.12),e.stroke(),e.restore()}e.restore()}drawInstrumentPlate(e,s,t,i){const a=s*.62,o=t*.5,n=Math.min(s*.32,t*.4),c=this.elapsed;e.fillStyle="#04070d",e.fillRect(0,0,s,t),e.save(),e.translate(a,o),e.save(),e.beginPath(),e.arc(0,0,n,0,V),e.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&e.drawImage(this.smacsImg,-n*1.08,-n*1.08,n*2.16,n*2.16),e.strokeStyle=i==="instrument_solar_brass"?"rgba(244, 196, 128, 0.52)":"rgba(186, 222, 246, 0.46)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,n*.72,0,V),e.stroke(),e.beginPath(),e.arc(0,0,n*.42,0,V),e.stroke();const l=e.createRadialGradient(0,0,n*.62,0,0,n*1.02);if(l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(2,6,12,0.78)"),e.fillStyle=l,e.fillRect(-n,-n,n*2,n*2),e.restore(),i==="instrument_zeiss")e.strokeStyle="rgba(200, 224, 244, 0.42)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,n*1.03,0,V),e.stroke(),e.strokeStyle="rgba(235, 176, 98, 0.78)",e.lineWidth=2.2,e.setLineDash([42,16,10,18]),e.save(),e.rotate(c*.06),e.beginPath(),e.arc(0,0,n*1.08,0,V),e.stroke(),e.restore(),e.setLineDash([]);else if(i==="instrument_zeiss_brass_arc"){e.strokeStyle="rgba(196, 226, 246, 0.45)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,n*1.025,0,V),e.stroke(),e.strokeStyle="rgba(196, 226, 246, 0.24)",e.setLineDash([28,12,8,14]),e.save(),e.rotate(c*.05),e.beginPath(),e.arc(0,0,n*1.065,0,V),e.stroke(),e.restore(),e.setLineDash([]),e.strokeStyle="rgba(196, 226, 246, 0.5)",e.lineWidth=1;for(let r=0;r<4;r++)e.save(),e.rotate(r*V/4),e.beginPath(),e.moveTo(0,-n*.99),e.lineTo(0,-n*1.13),e.stroke(),e.restore();e.strokeStyle="rgba(244, 183, 112, 0.18)",e.lineWidth=2.6,e.beginPath(),e.arc(0,0,n*1.11,0,V),e.stroke(),e.strokeStyle="#ffbe70",e.lineWidth=3.4,e.lineCap="round",e.beginPath(),e.arc(0,0,n*1.11,-Math.PI/2,-Math.PI/2+V*this.lockProgress),e.stroke(),e.lineCap="butt"}else{e.strokeStyle="rgba(255, 226, 184, 0.56)",e.lineWidth=1.6,e.beginPath(),e.arc(0,0,n*1.02,0,V),e.stroke(),e.strokeStyle="rgba(255, 218, 172, 0.28)",e.beginPath(),e.arc(0,0,n*1.11,0,V),e.stroke(),e.fillStyle="#ffeacb";for(let r=0;r<180;r++)e.save(),e.rotate(r/180*V),e.globalAlpha=r%15===0?.92:r%5===0?.58:.26,e.fillRect(-.8,n*1.03,r%15===0?1.8:1.1,r%15===0?18:r%5===0?10:5),e.restore();e.globalAlpha=1,e.strokeStyle="#ffbe70",e.lineWidth=4,e.beginPath(),e.arc(0,0,n*1.11,-Math.PI/2,-Math.PI/2+V*this.lockProgress),e.stroke()}e.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}const ji={phantom_spouse:{speaker:"ACROSS THE TABLE",subtitle:"SUNDAY KITCHEN · SHIFT 1 MEMORY",lines:["You’re up early. Did they move the appointment? I thought it was Friday.","I left your shirt on the back of the chair. Still warm from the iron, if you hurry."],askChoices:["“What else is on the list for today?”","“Did it rain last night?”"],forwardChoices:["“It’s today. This morning. I didn’t want to wake you.”","“Still Friday in here, then. I’ll take it.”"],pruneChoice:"Release this room permanently · −18% Max Warmth"},phantom_upload_witness:{speaker:"INTAKE ASSISTANT",subtitle:"UPLOAD CLINIC · CALIBRATION DESK",lines:["Easy. Don’t sit up yet. Let your eyes adjust to the fluorescent strip.","We’ll run one warm-to-cold warmth check across the glass before we seal the session."],askChoices:["“How many copies are already out there?”","“Does the original remember this room?”"],forwardChoices:["“I’m steady. Start the calibration sweep.”"]},phantom_younger_self:{speaker:"IN THE GLASS",subtitle:"STEAMED BATHROOM MIRROR · AGE 22",lines:["The hot tap still knocks twice before it clears. You keep forgetting to tighten the watch strap.","Wipe the center once—not the whole mirror. Never clears the eyes anyway."],askChoices:["“Why are we keeping the old watch?”"],forwardChoices:["“Leave the steam on the glass. I remember enough.”"],pruneChoice:"Let the mirror go · −18% Max Warmth"}};function fs(d=28){return`<div class="vs-wave-bars" aria-hidden="true">${Array.from({length:d},(e,s)=>`<i style="--bar-h:${18+Math.round(Math.abs(Math.sin(s*.65))*74)}%;--bar-delay:${s*45%900}ms"></i>`).join("")}</div>`}function Xi(d){const{stageId:e,variant:s,humanityPct:t,personaId:i,voicePulse:a}=d;if(e==="title")return s==="0"?`
        <div class="vs-title-original">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-orig-cta">OPEN APERTURE</div>
          <div class="vs-orig-sub">NEW RUN &nbsp; · &nbsp; SETTINGS</div>
        </div>
      `:s==="c"||s==="d"?`
        <div class="vs-title-original is-zeiss-left">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-hybrid-sub">${s==="c"?"10.0 LY SURVEY SHELL &nbsp; · &nbsp; ZEISS APERTURE ONLINE":"SOL–α CENTAURI BASELINE &nbsp; · &nbsp; ECLIPSE PROBE"}</div>
          <div class="vs-orig-cta">OPEN APERTURE</div>
          <div class="vs-orig-sub">NEW RUN &nbsp; · &nbsp; CHAPTERS &nbsp; · &nbsp; SETTINGS</div>
        </div>
      `:s==="b"?`
        <div class="vs-title-afterlight is-hybrid">
          <div class="vs-seal-crest">
            <span class="vs-crest-line"></span>
            <span class="vs-crest-eye"></span>
            <span class="vs-crest-line"></span>
          </div>
          ${us()}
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
        ${us()}
        <div class="vs-al-menu">
          <div class="vs-al-item is-active">BEGIN SHIFT</div>
          <div class="vs-al-item">CHAPTERS</div>
          <div class="vs-al-item">OPTIONS</div>
        </div>
      </div>
    `;if(e==="overseer_wakeup")return`
      <aside class="vs-dialogue-ribbon ${s==="a"?"is-brass":s==="b"?"is-zeiss is-zeiss-hybrid":"is-zeiss"} ${a?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">OVERSEER · SHIP CHANNEL</span>
            <span class="vs-sub-tag">COLD START BRIEFING · ORIGINAL LAYOUT A</span>
          </div>
          ${fs(22)}
        </div>
        <div class="vs-warmth-bar-row">
          <span>WARMTH BASELINE</span>
          <span class="vs-warmth-val">${t}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${t}%"></i></div>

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
      <aside class="vs-dialogue-ribbon is-comms ${s==="a"?"is-brass":s==="c"?"is-orig-comms is-brass-mint":"is-orig-comms"} ${a?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">PROBE 1420 · OTHER ME</span>
            <span class="vs-sub-tag">14 LIGHT-MIN · 14m LAG</span>
          </div>
          ${fs(24)}
        </div>
        <div class="vs-warmth-bar-row">
          <span>CARRIER SYNC · SHIFT 1</span>
          <span class="vs-warmth-val">${t}% WARMTH</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${t}%"></i></div>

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
    `;if(e==="dialogue_dream"){const o=ji[i],n=s==="a"?"is-brass":s==="c"?"is-orig-dream is-brass-hairline":"is-orig-dream",c=t>=65?"WARM MEMORY":t>=45?"COOLING MEMORY":"FADING ASH";return`
      <div class="vs-dream-left-caption">${o.subtitle}</div>
      <aside class="vs-dialogue-ribbon ${n} ${a?"is-pulsing":""}">
        <div class="vs-warmth-bar-row">
          <span>${c}</span>
          <span class="vs-warmth-val">${t}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${t}%"></i></div>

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
          ${o.askChoices.map(l=>`<div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>${l}</span></div>`).join("")}
          ${o.forwardChoices.map((l,r)=>`<div class="vs-choice is-forward"><span class="vs-c-num">0${r+1}.</span><span>${l}</span></div>`).join("")}
          ${o.pruneChoice?`<div class="vs-choice is-prune"><span class="vs-c-tag">✕ HOLD</span><span>${o.pruneChoice}</span></div>`:""}
        </div>
      </aside>
    `}return e==="sky_optics"?`
      <div class="vs-sky-hud ${s==="0"?"is-zeiss":s==="a"?"is-brass":"is-zeiss-brass"}">
        <div class="vs-sky-readout">
          <span class="vs-sky-code">LNS-04 · CLUSTER J1419-A</span>
          <span class="vs-sky-coords">RA 07h 23m · DEC −73° 27′ · NEAR-IR 1420 nm</span>
        </div>
        <div class="vs-sky-hint">DRAG SKY TO SLEW · SCROLL TO ZOOM</div>
      </div>
    `:e==="hibernation_instruments"?s==="c"?`
        <div class="vs-hibernation-card is-zeiss-cryo">
          <div class="vs-eyebrow-tag">SHIFT 01 &nbsp; / &nbsp; COMPLETE · CRYO STANDBY</div>
          <h2>Hibernation</h2>
          <div class="vs-hib-sub">5.0 YEARS &nbsp; · &nbsp; ${t}% WARMTH</div>
          <p>Both rooms stayed. Two mirrors recorded the same straight break across the deep field.</p>
          <div class="vs-orig-cta" style="display:inline-block;">BEGIN SHIFT 02 &nbsp; →</div>
        </div>
      `:`
      <div class="vs-inst-left-brief ${s==="0"?"is-cyan":"is-brass"}">
        <div class="vs-eyebrow-tag">03 &nbsp; / &nbsp; LNS-04</div>
        <h2>Cluster J1419-A</h2>
        <div class="vs-inst-sub">${s==="0"?"ZEISS IRIS STAGE (ORIGINAL)":s==="a"?"SOLAR BRASS · PERIMETER PROGRESS RING":"0×A HYBRID · ZEISS CALIPERS + BRASS PROGRESS ARC"}</div>
        <p>Rotate the concentric lensing plates in near-infrared until the anomaly seam aligns cleanly across the field.</p>
        <div class="vs-inst-status">● 01 / 02 PLATES LOCKED · 64% ALIGNMENT</div>
      </div>
    `:""}const Zi={phantom_spouse:["base","lean","mug","window"],phantom_upload_witness:["base","lean","cup","listen"],phantom_younger_self:["base","wipe","sink","watch"]};class Yi{host;root;mountOptics;mountDreamCanvas;mountDreamCloud;mountWakeup2D;mountCosmic;mountWalk;mountOverlayFx;stageOverlay;dockEl;restoreHudBtn;infoCardEl;controlsRailEl;walkHintEl;splitHandleEl;echoToastEl;landmarkBadgeEl;modalBackdropEl;optics=null;dreamCanvas=null;dreamCloud=null;wakeup2D=null;cosmic=null;walkEngine=null;overlayFx;storeData;stageId="title";variant="b";filterId="oneiric_mikoshi";filterIntensity=.82;splitCompareOn=!1;splitX=.5;draggingSplit=!1;overseerPhase="point_bloom";humanityPct=90;voicePulse=!0;mirrorPruned=!1;personaId="phantom_spouse";postureKey="base";hudHidden=!1;modalKind="";echoTimer=null;copyStatusText="";onKeyDownBound=e=>this.handleKeyDown(e);onSplitMoveBound=e=>this.handleSplitMove(e);onSplitUpBound=()=>{this.draggingSplit=!1};constructor(e){this.host=e,this.storeData=Ei();const s=new URLSearchParams(window.location.search),t=s.get("stage");t&&Pe.some(v=>v.id===t)&&(this.stageId=t);const i=Se(this.stageId),a=s.get("variant");a&&i.variants.some(v=>v.key===a)?this.variant=a:this.variant=Wt(i,this.storeData);const o=s.get("filter");o&&je.some(v=>v.id===o)?this.filterId=o:this.storeData[this.stageId]?.preferredFilter?this.filterId=this.storeData[this.stageId].preferredFilter:i.defaultFilter&&(this.filterId=i.defaultFilter);const n=Number(s.get("intensity"));Number.isFinite(n)&&s.has("intensity")?this.filterIntensity=Math.max(0,Math.min(1,n)):typeof this.storeData[this.stageId]?.preferredIntensity=="number"&&(this.filterIntensity=this.storeData[this.stageId].preferredIntensity);const c=Number(s.get("split"));Number.isFinite(c)&&s.has("split")&&c>.01&&c<.99&&(this.splitCompareOn=!0,this.splitX=c);const l=Number(s.get("warmth"));Number.isFinite(l)&&s.has("warmth")&&(this.humanityPct=Math.max(18,Math.min(100,Math.round(l))));const r=s.get("phase");r&&vt.some(v=>v.id===r)&&(this.overseerPhase=r),s.get("hud")==="0"&&(this.hudHidden=!0),this.root=document.createElement("div"),this.root.className="vs-root",this.root.innerHTML=`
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
      <div class="vs-walk-hint is-hidden">WASD / ARROWS WALK · SHIFT RUN · DRAG TO LOOK</div>
      <div class="vs-echo-toast" aria-live="polite"></div>
      <div class="vs-landmark-badge" aria-live="polite"></div>
      <div class="vs-modal-backdrop is-hidden" role="dialog" aria-modal="true"></div>
    `,this.host.innerHTML="",this.host.appendChild(this.root),this.mountOptics=this.root.querySelector(".vs-mount-optics"),this.mountDreamCanvas=this.root.querySelector(".vs-mount-dream-canvas"),this.mountDreamCloud=this.root.querySelector(".vs-mount-dream-cloud"),this.mountWakeup2D=this.root.querySelector(".vs-mount-wakeup-2d"),this.mountCosmic=this.root.querySelector(".vs-mount-cosmic"),this.mountWalk=this.root.querySelector(".vs-mount-walk"),this.mountOverlayFx=this.root.querySelector(".vs-mount-overlay-fx"),this.stageOverlay=this.root.querySelector(".vs-stage-overlay"),this.dockEl=this.root.querySelector(".vs-dock"),this.restoreHudBtn=this.root.querySelector(".vs-restore-hud"),this.infoCardEl=this.root.querySelector(".vs-info-card"),this.controlsRailEl=this.root.querySelector(".vs-controls-rail"),this.walkHintEl=this.root.querySelector(".vs-walk-hint"),this.splitHandleEl=this.root.querySelector(".vs-split-handle"),this.echoToastEl=this.root.querySelector(".vs-echo-toast"),this.landmarkBadgeEl=this.root.querySelector(".vs-landmark-badge"),this.modalBackdropEl=this.root.querySelector(".vs-modal-backdrop"),this.overlayFx=new Ui(this.mountOverlayFx),this.restoreHudBtn.addEventListener("click",()=>this.toggleHud(!1)),this.splitHandleEl.addEventListener("pointerdown",v=>{v.preventDefault(),v.stopPropagation(),this.draggingSplit=!0}),window.addEventListener("pointermove",this.onSplitMoveBound),window.addEventListener("pointerup",this.onSplitUpBound),window.addEventListener("pointercancel",this.onSplitUpBound),this.modalBackdropEl.addEventListener("click",v=>{v.target===this.modalBackdropEl&&this.closeModal()}),window.addEventListener("keydown",this.onKeyDownBound),this.activateCurrentStage(!1),this.exposeStudioApi()}exposeStudioApi(){const e=window;e.__i1419VisualStudio={setStage:(s,t)=>{this.stageId=s;const i=Se(s);this.variant=t&&i.variants.some(a=>a.key===t)?t:Wt(i,this.storeData),i.defaultFilter&&(this.filterId=i.defaultFilter),this.activateCurrentStage(!1)},setVariant:s=>this.setVariant(s),setFilter:s=>{this.filterId=s,this.walkEngine?.setFilter(s),this.renderControlsRail()},setIntensity:s=>{this.filterIntensity=Math.max(0,Math.min(1,s)),this.walkEngine?.setIntensity(this.filterIntensity),this.renderControlsRail()},setSplit:s=>{const t=s>.01&&s<.99;this.splitCompareOn=t,t&&(this.splitX=s),this.walkEngine?.setSplitCompare(t?this.splitX:0);const a=Se(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.updateSplitHandleUi(a),this.renderControlsRail()},setWarmth:s=>{this.humanityPct=Math.max(18,Math.min(100,Math.round(s))),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.renderStageOverlay(),this.renderControlsRail()},setOverseerPhase:(s,t=!1)=>{this.overseerPhase=s,this.activateCurrentStage(!1),t&&this.cosmic?.replayColdStartBloom()},setMirrorPruned:s=>{this.mirrorPruned=s,this.walkEngine?.setMirrorPruned(s),this.renderControlsRail()},setPersona:(s,t="base")=>{this.personaId=s,this.postureKey=t,this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderStageOverlay(),this.renderControlsRail()},setHudHidden:s=>this.toggleHud(s),teleportWalk:s=>this.walkEngine?.teleportTo(s),getWalkPose:()=>this.walkEngine?.getPose()??null,setWalkPose:(s,t,i,a,o=!1)=>this.walkEngine?.setPose(s,t,i,a,o),setCosmicOrbit:(s,t)=>this.cosmic?.setOrbit(s,t)}}ensureOptics(){return this.optics||(this.optics=new Qs(this.mountOptics,()=>{},()=>{})),this.optics}ensureDreamCanvas(){return this.dreamCanvas||(this.dreamCanvas=new ei(this.mountDreamCanvas)),this.dreamCanvas}ensureDreamCloud(){return this.dreamCloud||(this.dreamCloud=new si(this.mountDreamCloud,{onEnterPersona:e=>{this.showEchoToast({tag:"DREAM CLOUD ROOM",title:e.replace("phantom_","").replace(/_/g," "),whisper:"Original 2D Cloud entry clicked — compare against the Open 3D Hub variants!"})},onMemoryFlash:e=>{this.showEchoToast({tag:e.sensoryTag,title:e.title,whisper:e.whisper})},onAudioCue:()=>{},onWakeThreshold:()=>{this.showEchoToast({tag:"WAKE THRESHOLD",title:"Return to Sky",whisper:"Original 2D Dream Cloud wake threshold reached."})}}),this.dreamCloud.configure({shift:1,humanity:this.humanityPct,anomalyBleed:12,activePersonaId:"phantom_spouse",cachedPersonaIds:["phantom_spouse","phantom_younger_self","phantom_parent"],prunedPersonas:[],visitedRoomsThisShift:["phantom_spouse"],requiredRoomsBeforeWake:1})),this.dreamCloud}ensureWakeup2D(){return this.wakeup2D||(this.wakeup2D=new ti(this.mountWakeup2D)),this.wakeup2D}ensureCosmic(){return this.cosmic||(this.cosmic=new Li(this.mountCosmic)),this.cosmic}ensureWalkEngine(){return this.walkEngine||(this.walkEngine=new Gi(this.mountWalk,{onEchoTriggered:e=>{this.showEchoToast({tag:e.tag,title:e.title,whisper:e.whisper})},onLandmarkProximity:e=>{e?(this.landmarkBadgeEl.textContent=`${e.label}  ·  ${e.cue}`,this.landmarkBadgeEl.classList.add("is-visible")):this.landmarkBadgeEl.classList.remove("is-visible")}})),this.walkEngine}deactivateAllRenderers(){this.mountOptics.classList.add("is-hidden"),this.mountDreamCanvas.classList.add("is-hidden"),this.mountDreamCloud.classList.add("is-hidden"),this.mountWakeup2D.classList.add("is-hidden"),this.mountCosmic.classList.add("is-hidden"),this.mountWalk.classList.add("is-hidden"),this.optics?.setActive(!1),this.dreamCanvas?.setActive(!1),this.dreamCloud?.setActive(!1),this.wakeup2D?.setActive(!1),this.cosmic?.setActive(!1),this.walkEngine?.setActive(!1),this.overlayFx.setKind("none"),this.landmarkBadgeEl.classList.remove("is-visible")}setStage(e){if(this.stageId===e)return;this.stageId=e;const s=Se(e);this.variant=Wt(s,this.storeData);const t=this.storeData[e]?.preferredFilter;t&&je.some(a=>a.id===t)?this.filterId=t:s.defaultFilter&&(this.filterId=s.defaultFilter);const i=this.storeData[e]?.preferredIntensity;typeof i=="number"&&(this.filterIntensity=i),this.activateCurrentStage(!1)}setVariant(e){const s=Se(this.stageId);if(!s.variants.some(i=>i.key===e))return;const t=s.supportsWalk&&this.variant!=="0"&&e!=="0";this.variant=e,this.activateCurrentStage(t)}activateCurrentStage(e){this.deactivateAllRenderers();const s=Se(this.stageId),t=this.variant;let i=!1;if(this.stageId==="title"){if(t==="0"||t==="b"||t==="c"||t==="d"){const a=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),a.setAmbientDrift(!0),a.setActive(!0)}if(t!=="0"){const a=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),a.configure({subject:t==="d"?"bronze_probe":"first_signal",mode:"title",transparentBg:t!=="a",frameAlignment:"right",zeissTint:t==="c"?.78:t==="b"?.12:t==="d"?.22:0}),a.setVoicePulseEnabled(this.voicePulse),a.setActive(!0)}}else if(this.stageId==="overseer_wakeup"){const a=vt.find(o=>o.id===this.overseerPhase)??vt[0];if(t==="0"){const o=this.ensureWakeup2D();this.mountWakeup2D.classList.remove("is-hidden"),o.setPhase(a.animCue),o.setActive(!0)}else{const o=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),o.configure({subject:"first_signal",mode:"wake",phase:this.overseerPhase,frameAlignment:"left",transparentBg:!1,zeissTint:t==="c"?.85:t==="b"?.28:0}),o.setVoicePulseEnabled(this.voicePulse),o.setActive(!0),t==="b"&&(this.overlayFx.setOverseerPhaseLabel(a.label),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind("overseer_zeiss_glass"))}}else if(this.stageId==="sibling_comms"){if(t==="0"||t==="b"||t==="c"){const a=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),a.setAmbientDrift(!0),a.setActive(!0)}if(t==="a"||t==="b"){const a=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),a.configure({subject:"first_signal",mode:"radio",frameAlignment:"left",transparentBg:t==="b",zeissTint:t==="b"?.22:0,relayMintTint:t==="b"?.88:0}),a.setVoicePulseEnabled(this.voicePulse),a.setActive(!0)}}else if(s.supportsWalk)if(this.stageId==="dream_hub"&&t==="0"){const a=this.ensureDreamCloud();this.mountDreamCloud.classList.remove("is-hidden"),a.setActive(!0)}else{i=!0;const a=this.ensureWalkEngine();this.mountWalk.classList.remove("is-hidden");const{layout:o,biome:n}=this.resolveWalkScene(this.stageId,t);a.loadScene(o,n,e),a.setFilter(this.filterId),a.setIntensity(this.filterIntensity),a.setSplitCompare(this.splitCompareOn?this.splitX:0),a.setWarmth(this.humanityPct),a.setMirrorPruned(this.mirrorPruned),a.setActive(!0)}else if(this.stageId==="dialogue_dream"){const a=this.ensureDreamCanvas();this.mountDreamCanvas.classList.remove("is-hidden"),a.setWakeProgress(1),a.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),a.setActive(!0),t!=="0"&&(this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(t==="a"?"dream_motes_warm":t==="b"?"dream_motes_whisper":"dream_motes_halo"))}else if(this.stageId==="sky_optics"){const a=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),a.setAmbientDrift(!1),a.setParameters(1420,.72,24,2,2,.15,.25,.45,this.humanityPct),a.setActive(!0);const o={0:"sky_zeiss",a:"sky_solar_brass",b:"sky_zeiss_brass_ticks",c:"sky_zeiss_outer_ring"};this.overlayFx.setKind(o[t]??"sky_zeiss")}else if(this.stageId==="hibernation_instruments")if(t==="c"){const a=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),a.configure({subject:"first_signal",mode:"hibernation",frameAlignment:"right",transparentBg:!1,zeissTint:.62}),a.setVoicePulseEnabled(!1),a.setActive(!0)}else{const a={0:"instrument_zeiss",a:"instrument_solar_brass",b:"instrument_zeiss_brass_arc"};this.overlayFx.setKind(a[t]??"instrument_zeiss_brass_arc")}this.walkHintEl.classList.toggle("is-hidden",!i||this.hudHidden),this.updateSplitHandleUi(i),this.renderStageOverlay(),this.renderChrome()}resolveWalkScene(e,s){return e==="dream_hub"?{layout:"open_hub",biome:s==="b"?"twilight_mist":s==="c"?"astral_glass":s==="d"?"drowned_cathedral":"eclipse_ruins"}:e==="dream_walk_kitchen"?{layout:"pilgrimage_kitchen",biome:s==="b"?"twilight_mist":s==="c"?"astral_glass":s==="d"?"liminal_nocturne":"eclipse_ruins"}:e==="dream_walk_mirror"?{layout:"pilgrimage_mirror",biome:s==="b"?"twilight_mist":s==="c"?"astral_glass":s==="d"?"drowned_cathedral":"eclipse_ruins"}:{layout:"pilgrimage_threshold",biome:s==="b"?"twilight_mist":s==="c"?"astral_glass":s==="d"?"liminal_nocturne":"eclipse_ruins"}}handleSplitMove(e){if(!this.draggingSplit)return;const s=this.root.getBoundingClientRect();s.width<=0||(this.splitX=Math.max(.08,Math.min(.92,(e.clientX-s.left)/s.width)),this.walkEngine?.setSplitCompare(this.splitX),this.updateSplitHandleUi(!0))}updateSplitHandleUi(e){const s=e&&this.splitCompareOn;this.splitHandleEl.classList.toggle("is-hidden",!s),s&&(this.splitHandleEl.style.left=`${(this.splitX*100).toFixed(2)}%`)}renderStageOverlay(){this.stageOverlay.innerHTML=Xi({stageId:this.stageId,variant:this.variant,humanityPct:this.humanityPct,personaId:this.personaId,voicePulse:this.voicePulse})}renderChrome(){const e=Se(this.stageId),s=this.storeData[this.stageId],t=e.variants.find(o=>o.key===this.variant)??e.variants[0],i=s?.pick===this.variant,a=!!s?.notes?.[this.variant]?.trim();this.dockEl.classList.toggle("is-hidden",this.hudHidden),this.restoreHudBtn.classList.toggle("is-visible",this.hudHidden),this.infoCardEl.classList.toggle("is-hidden",this.hudHidden),this.controlsRailEl.classList.toggle("is-hidden",this.hudHidden),this.dockEl.innerHTML=`
      <button class="vs-dock-btn" data-act="board" type="button" title="All stages & export (V)">STAGES (${String(e.index).padStart(2,"0")}/${Pe.length})</button>
      <button class="vs-dock-btn is-icon" data-act="prev-stage" type="button" title="Previous stage">‹</button>
      <span class="vs-dock-stage-title">${e.title}</span>
      <button class="vs-dock-btn is-icon" data-act="next-stage" type="button" title="Next stage">›</button>
      <span class="vs-dock-sep"></span>
      <div class="vs-variant-pills">
        ${e.variants.map(o=>{const n=s?.pick===o.key?'<span class="vs-star-dot">★</span>':"";return`<button class="vs-variant-pill ${o.key===this.variant?"is-current":""}" data-variant="${o.key}" type="button" title="${o.name}">${o.badge}${n}</button>`}).join("")}
      </div>
      <span class="vs-dock-sep"></span>
      <button class="vs-dock-btn ${i?"is-picked is-active":""}" data-act="pick" type="button" title="Star / Pick variant (P)">${i?"★ PICKED":"☆ PICK"}</button>
      <button class="vs-dock-btn ${a?"is-active":""}" data-act="note" type="button" title="Write note on this look (N)">${a?"✎ NOTE":"NOTE"}</button>
      <button class="vs-dock-btn is-icon" data-act="hide" type="button" title="Hide Studio UI (H)">HIDE</button>
    `,this.dockEl.querySelectorAll("[data-variant]").forEach(o=>{o.addEventListener("click",()=>this.setVariant(o.dataset.variant))}),this.dockEl.querySelector('[data-act="board"]')?.addEventListener("click",()=>this.openModal("board")),this.dockEl.querySelector('[data-act="prev-stage"]')?.addEventListener("click",()=>this.stepStage(-1)),this.dockEl.querySelector('[data-act="next-stage"]')?.addEventListener("click",()=>this.stepStage(1)),this.dockEl.querySelector('[data-act="pick"]')?.addEventListener("click",()=>this.togglePick()),this.dockEl.querySelector('[data-act="note"]')?.addEventListener("click",()=>this.openModal("note")),this.dockEl.querySelector('[data-act="hide"]')?.addEventListener("click",()=>this.toggleHud(!0)),this.infoCardEl.innerHTML=`
      <div class="vs-info-top">
        <span class="vs-info-badges">
          <span class="vs-origin-badge is-${t.origin}">${t.origin}</span>
          ${t.blendTag?`<span class="vs-blend-badge">${t.blendTag}</span>`:""}
        </span>
        <span style="font-family:ui-monospace,monospace;font-size:9px;color:rgba(216,214,210,0.56);">[ / ] · P · V</span>
      </div>
      <h3 class="vs-info-name">${t.badge} · ${t.name}</h3>
      <p class="vs-info-summary">${t.summary}</p>
    `,this.renderControlsRail()}renderControlsRail(){const e=Se(this.stageId),s=[];if(e.supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){const l=je.filter(m=>m.category==="clean"),r=je.filter(m=>m.category==="psychedelic"),v=je.find(m=>m.id===this.filterId);s.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Psychedelic 3D</span>
          ${r.map(m=>`<button class="vs-chip is-psych ${m.id===this.filterId?"is-active":""}" data-filter="${m.id}" type="button" title="${m.shortDesc}">${m.label}</button>`).join("")}
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Clean Ref</span>
          ${l.map(m=>`<button class="vs-chip ${m.id===this.filterId?"is-active":""}" data-filter="${m.id}" type="button" title="${m.shortDesc}">${m.label}</button>`).join("")}
          <span class="vs-control-sep"></span>
          <span class="vs-control-label">Intensity</span>
          <span class="vs-slider-wrap">
            <input id="vs-intensity-slider" type="range" min="0" max="100" step="1" value="${Math.round(this.filterIntensity*100)}" />
            <span class="vs-slider-val" id="vs-intensity-val">${Math.round(this.filterIntensity*100)}%</span>
          </span>
          <button class="vs-chip is-compare ${this.splitCompareOn?"is-active":""}" data-act="toggle-split" type="button" title="Compare raw Clean 3D (left) vs Psychedelic Filter (right)">${this.splitCompareOn?"⇆ Split ON":"⇆ Split Compare"}</button>
        </div>
        ${v?`<div class="vs-filter-caption">${v.shortDesc}</div>`:""}
      `);const f=this.walkEngine?.getLandmarks()??[];f.length>0&&s.push(`
          <div class="vs-control-row">
            <span class="vs-control-label">Jump To</span>
            ${f.map(m=>`<button class="vs-chip" data-landmark="${m.id}" type="button">${m.label}</button>`).join("")}
            ${this.stageId==="dream_hub"||this.stageId==="dream_walk_threshold"?`<button class="vs-chip is-danger ${this.mirrorPruned?"is-active":""}" data-act="toggle-prune" type="button">${this.mirrorPruned?"✕ Mirror Pruned":"Prune Mirror"}</button>`:""}
          </div>
        `)}if(e.supportsOverseerPhase&&s.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Briefing Phase</span>
          ${vt.map(l=>`<button class="vs-chip ${l.id===this.overseerPhase?"is-active":""}" data-phase="${l.id}" type="button">${l.label}</button>`).join("")}
          ${this.variant!=="0"?'<button class="vs-chip" data-act="replay-bloom" type="button">↻ Replay Point → Black Hole</button>':""}
        </div>
      `),e.supportsPosture){const l=Zi[this.personaId];s.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Portrait</span>
          <button class="vs-chip ${this.personaId==="phantom_spouse"?"is-active":""}" data-persona="phantom_spouse" type="button">Spouse · Kitchen</button>
          <button class="vs-chip ${this.personaId==="phantom_upload_witness"?"is-active":""}" data-persona="phantom_upload_witness" type="button">Intake · Clinic</button>
          <button class="vs-chip ${this.personaId==="phantom_younger_self"?"is-active":""}" data-persona="phantom_younger_self" type="button">Younger Self · Mirror</button>
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Posture Glaze</span>
          ${l.map(r=>`<button class="vs-chip ${r===this.postureKey?"is-active":""}" data-posture="${r}" type="button">${r}</button>`).join("")}
        </div>
      `)}const i=[];if(e.supportsWarmth&&i.push(`
        <span class="vs-control-label">Warmth H%</span>
        <span class="vs-slider-wrap">
          <input id="vs-warmth-slider" type="range" min="18" max="100" step="1" value="${this.humanityPct}" />
          <span class="vs-slider-val" id="vs-warmth-val">${this.humanityPct}%</span>
        </span>
      `),e.supportsVoicePulse&&i.push(`
        <button class="vs-chip ${this.voicePulse?"is-active":""}" data-act="toggle-voice" type="button">${this.voicePulse?"● Voice Pulse ON":"○ Voice Pulse OFF"}</button>
      `),i.length>0&&s.push(`<div class="vs-control-row">${i.join("")}</div>`),s.length===0){this.controlsRailEl.classList.add("is-hidden"),this.controlsRailEl.innerHTML="";return}this.controlsRailEl.classList.toggle("is-hidden",this.hudHidden),this.controlsRailEl.innerHTML=s.join(""),this.controlsRailEl.querySelectorAll("[data-filter]").forEach(l=>{l.addEventListener("click",()=>{const r=l.dataset.filter;this.filterId=r;const v=this.storeData[this.stageId]??={notes:{}};v.preferredFilter=r,v.preferredIntensity=this.filterIntensity,ft(this.storeData),this.walkEngine?.setFilter(r),this.renderControlsRail()})});const a=this.controlsRailEl.querySelector("#vs-intensity-slider"),o=this.controlsRailEl.querySelector("#vs-intensity-val");a?.addEventListener("input",()=>{const l=Number(a.value);this.filterIntensity=l/100,o&&(o.textContent=`${l}%`),this.walkEngine?.setIntensity(this.filterIntensity);const r=this.storeData[this.stageId]??={notes:{}};r.preferredIntensity=this.filterIntensity,ft(this.storeData)}),this.controlsRailEl.querySelector('[data-act="toggle-split"]')?.addEventListener("click",()=>{this.splitCompareOn=!this.splitCompareOn,this.walkEngine?.setSplitCompare(this.splitCompareOn?this.splitX:0),this.updateSplitHandleUi(!0),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-landmark]").forEach(l=>{l.addEventListener("click",()=>{this.walkEngine?.teleportTo(l.dataset.landmark)})}),this.controlsRailEl.querySelector('[data-act="toggle-prune"]')?.addEventListener("click",()=>{this.mirrorPruned=!this.mirrorPruned,this.walkEngine?.setMirrorPruned(this.mirrorPruned),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-phase]").forEach(l=>{l.addEventListener("click",()=>{this.overseerPhase=l.dataset.phase,this.activateCurrentStage(!1)})}),this.controlsRailEl.querySelector('[data-act="replay-bloom"]')?.addEventListener("click",()=>{this.overseerPhase="point_bloom",this.cosmic?.replayColdStartBloom(),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-persona]").forEach(l=>{l.addEventListener("click",()=>{this.personaId=l.dataset.persona,this.postureKey="base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.renderStageOverlay(),this.renderControlsRail()})}),this.controlsRailEl.querySelectorAll("[data-posture]").forEach(l=>{l.addEventListener("click",()=>{this.postureKey=l.dataset.posture??"base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderControlsRail()})});const n=this.controlsRailEl.querySelector("#vs-warmth-slider"),c=this.controlsRailEl.querySelector("#vs-warmth-val");n?.addEventListener("input",()=>{this.humanityPct=Number(n.value),c&&(c.textContent=`${this.humanityPct}%`),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.renderStageOverlay()}),this.controlsRailEl.querySelector('[data-act="toggle-voice"]')?.addEventListener("click",()=>{this.voicePulse=!this.voicePulse,this.cosmic?.setVoicePulseEnabled(this.voicePulse),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.renderStageOverlay(),this.renderControlsRail()})}togglePick(){const e=this.storeData[this.stageId]??={notes:{}};e.pick===this.variant?delete e.pick:(e.pick=this.variant,Se(this.stageId).supportsEerieFilter&&(e.preferredFilter=this.filterId,e.preferredIntensity=this.filterIntensity)),ft(this.storeData),this.renderChrome()}stepStage(e){const s=Pe.findIndex(i=>i.id===this.stageId),t=Pe[(s+e+Pe.length)%Pe.length];this.setStage(t.id)}stepVariant(e){const s=Se(this.stageId),t=s.variants.findIndex(a=>a.key===this.variant),i=s.variants[(t+e+s.variants.length)%s.variants.length];this.setVariant(i.key)}toggleHud(e){this.hudHidden=e,this.renderChrome();const t=Se(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.walkHintEl.classList.toggle("is-hidden",!t||this.hudHidden)}showEchoToast(e){const s=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");this.echoToastEl.innerHTML=`
      <div class="vs-echo-tag">${s(e.tag)}</div>
      <div class="vs-echo-title">${s(e.title)}</div>
      <div class="vs-echo-whisper">“${s(e.whisper)}”</div>
    `,this.echoToastEl.classList.add("is-visible"),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.echoTimer=window.setTimeout(()=>{this.echoToastEl.classList.remove("is-visible")},4600)}openModal(e){this.modalKind=e,this.copyStatusText="",this.modalBackdropEl.classList.remove("is-hidden"),this.renderModal()}closeModal(){this.modalKind="",this.modalBackdropEl.classList.add("is-hidden"),this.modalBackdropEl.innerHTML="",this.renderChrome()}renderModal(){if(this.modalKind==="note"){const i=Se(this.stageId),a=i.variants.find(l=>l.key===this.variant)??i.variants[0],o=this.storeData[this.stageId]??={notes:{}},n=o.notes[this.variant]??"";this.modalBackdropEl.innerHTML=`
        <section class="vs-modal is-note">
          <div class="vs-modal-head">
            <h2>Direction Note · ${i.title}</h2>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE (ESC)</button>
          </div>
          <div class="vs-modal-body">
            <div style="font-family:ui-monospace,monospace;font-size:11px;color:#f4b770;">
              VARIANT ${a.badge} · ${a.name}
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
      `;const c=this.modalBackdropEl.querySelector("#vs-note-input");c&&(c.value=n,c.focus(),c.addEventListener("input",()=>{o.notes[this.variant]=c.value,ft(this.storeData)})),this.modalBackdropEl.querySelectorAll('[data-m="close"]').forEach(l=>l.addEventListener("click",()=>this.closeModal())),this.modalBackdropEl.querySelector('[data-m="board"]')?.addEventListener("click",()=>this.openModal("board"));return}const e=new Map;for(const i of Pe){const a=e.get(i.groupLabel)??[];a.push(i),e.set(i.groupLabel,a)}const s=Pe.filter(i=>!!this.storeData[i.id]?.pick).length,t=[...e.entries()].map(([i,a])=>`
        <div>
          <div class="vs-board-group-title">${i}</div>
          <div class="vs-board-grid">
            ${a.map(o=>{const n=this.storeData[o.id],c=n?.pick?o.variants.find(r=>r.key===n.pick):null,l=n?.notes&&Object.values(n.notes).some(r=>!!r?.trim());return`
                  <button class="vs-board-item ${o.id===this.stageId?"is-current":""}" data-jump="${o.id}" type="button">
                    <div class="vs-board-item-top">
                      <span>${String(o.index).padStart(2,"0")} · ${o.variants.length} VARIANTS</span>
                      <span>${l?"✎ NOTE":""}</span>
                    </div>
                    <div class="vs-board-item-title">${o.title}</div>
                    <div class="vs-board-item-pick">${c?`★ ${c.badge} · ${c.name}`:"— Not picked yet"}</div>
                  </button>
                `}).join("")}
          </div>
        </div>
      `).join("");this.modalBackdropEl.innerHTML=`
      <section class="vs-modal">
        <div class="vs-modal-head">
          <h2>Visual Direction Studio · Instance-1419 × Afterlight</h2>
          <div style="display:flex;gap:8px;">
            <button class="vs-dock-btn" data-m="copy" type="button">${this.copyStatusText||"COPY MARKDOWN"}</button>
            <button class="vs-dock-btn is-active" data-m="export" type="button">DOWNLOAD .MD ↓</button>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE</button>
          </div>
        </div>
        <div class="vs-modal-body">${t}</div>
        <div class="vs-modal-foot">
          <span>${s} / ${Pe.length} stages picked · Live game runtime untouched</span>
          <a class="vs-dock-btn" href="?" style="text-decoration:none;">EXIT TO LIVE GAME ↗</a>
        </div>
      </section>
    `,this.modalBackdropEl.querySelectorAll("[data-jump]").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.jump;this.closeModal(),this.setStage(a)})}),this.modalBackdropEl.querySelector('[data-m="close"]')?.addEventListener("click",()=>this.closeModal()),this.modalBackdropEl.querySelector('[data-m="export"]')?.addEventListener("click",()=>this.downloadMarkdown()),this.modalBackdropEl.querySelector('[data-m="copy"]')?.addEventListener("click",()=>{const i=cs(this.storeData);navigator.clipboard?.writeText(i).then(()=>{this.copyStatusText="✓ COPIED",this.renderModal()})})}downloadMarkdown(){const e=cs(this.storeData),s=new Blob([e],{type:"text/markdown;charset=utf-8"}),t=URL.createObjectURL(s),i=document.createElement("a");i.href=t,i.download="instance-1419-visual-direction.md",i.click(),window.setTimeout(()=>URL.revokeObjectURL(t),3e3)}handleKeyDown(e){if(e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLInputElement){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}if(!(e.ctrlKey||e.metaKey||e.altKey)){if(this.modalKind){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}e.key==="["?(e.preventDefault(),this.stepVariant(-1)):e.key==="]"?(e.preventDefault(),this.stepVariant(1)):e.key.toLowerCase()==="p"?(e.preventDefault(),this.togglePick()):e.key.toLowerCase()==="v"?(e.preventDefault(),this.openModal("board")):e.key.toLowerCase()==="n"?(e.preventDefault(),this.openModal("note")):e.key.toLowerCase()==="h"&&(e.preventDefault(),this.toggleHud(!this.hudHidden))}}dispose(){window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("pointermove",this.onSplitMoveBound),window.removeEventListener("pointerup",this.onSplitUpBound),window.removeEventListener("pointercancel",this.onSplitUpBound),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.optics?.dispose(),this.dreamCanvas?.dispose(),this.dreamCloud?.dispose(),this.wakeup2D?.setActive(!1),this.cosmic?.dispose(),this.walkEngine?.dispose(),this.overlayFx.dispose();const e=window;delete e.__i1419VisualStudio,this.root.remove()}}function sa(d){return new Yi(d)}export{Yi as VisualStudioApp,sa as mountVisualStudio};
