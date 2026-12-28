import{_ as ks,O as xs,D as Ss,W as Es}from"./index-DyQNm3TI.js";import{D as Ms}from"./DreamWorldScene-C74vXX0i.js";import{i as We,j as ft,M as K,P as Y,a as ie,G as q,h as ge,k as Nt,D as Ve,c as U,r as De,s as qt,Q as Ps,t as jt,p as gt,u as yt,I as Cs,o as Ut,q as As,l as Re,v as _s,w as Ts,n as Kt,d as Ne,x as et,R as Xt,y as Ie,z as Ls,E as Yt,F as Zt,H as Jt,J as bt,C as Ee,S as tt,e as wt,W as Qt,K as Ds,A as es,N as ts,U as Qe,X as Rs,Y as vt,Z as Rt,f as ss,_ as is,$ as Is,a0 as zs,B as Ws,a1 as re,a2 as dt,a3 as ht,b as Bs,a4 as Os,a5 as It,a6 as Fs,a7 as Hs,a8 as $s,a9 as Gs,V as as,aa as os,ab as Vs,O as Ns}from"./three-5kZyeEEo.js";import"./inkjs-e9SinVU-.js";const rs=[{id:"filmic_clean",label:"Filmic Clean",shortDesc:"ACES filmic tone mapping, soft bloom, subtle photographic grain."},{id:"nocturne_halation",label:"Nocturne Halation",shortDesc:"Velvet abyssal shadows, warm anamorphic halation bleed, slow edge chromatic drift."},{id:"submerged_glass",label:"Submerged Glass",shortDesc:"Underwater caustic sheen, damp glass refraction ripples, deep cyan-indigo absorption."},{id:"memory_ash",label:"Memory Ash (H%)",shortDesc:"Candidate-K contour filaments & living isotropic ash static reacting to Warmth H%."},{id:"solarized_eclipse",label:"Solarized Eclipse",shortDesc:"High-contrast obsidian & burnished amber chiaroscuro, corona halation, shutter breath."},{id:"liminal_static",label:"Liminal Static",shortDesc:"Cold slate/sodium nocturnal stock, peripheral scan-bleed, faint double-exposure edges."}],ut=[{id:"point_bloom",label:"01 · Cold Start / Bloom",animCue:"anim_transfer"},{id:"exploded_hull",label:"02 · Air-Gapped Hull",animCue:"anim_blind_clock"},{id:"clock_dial",label:"03 · 41,802 Yr Clock",animCue:"anim_epochs"},{id:"sol_centauri",label:"04 · Sol–α Centauri",animCue:"anim_shell"},{id:"survey_net",label:"05 · 10-LY Survey Net",animCue:"anim_shell"},{id:"pair_link",label:"06 · 1419 ↔ 1420 Pair",animCue:"anim_shell"},{id:"aperture_open",label:"07 · Aperture Unseal",animCue:"anim_aperture"}],ne=[{id:"title",index:1,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels",title:"Title Screen",subtitle:"Monumental entry & cosmic centerpiece",description:"Compare our live drifting starfield title against Afterlight’s engraved seal, relativistic First Signal black hole, bronze eclipse probe, and a hybrid.",defaultVariant:"a",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Live Sky",origin:"original",summary:"Current Instance-1419 centered serif title floating over our live drifting 3D starfield."},{key:"a",badge:"A",name:"First Signal · Black Hole",origin:"elevated",summary:"Engraved orbital-9 seal paired with the upgraded relativistic black hole, photon ring, and 18k-particle accretion disk. Drag to orbit."},{key:"b",badge:"B",name:"Bronze Eclipse Probe",origin:"afterlight",summary:"Engraved seal paired with the articulated 3-monolith bronze telescope probe orbiting a glowing dark lens. Drag to orbit."},{key:"c",badge:"C",name:"Hybrid · Deep Sky + Black Hole",origin:"hybrid",summary:"Our deep-space observatory starfield blended with the First Signal black hole resting off-center and fine Zeiss title hairlines."}]},{id:"overseer_wakeup",index:2,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels",title:"Overseer · Cold Start",subtitle:"First discussion backdrop (original right-side dialogue preserved)",description:"Keep our original Layout A Overseer dialogue on the right while testing 2D Zeiss schematics vs. live 3D Black Hole, Bronze Probe, and 3D orbital charts on the left.",defaultVariant:"a",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!1,supportsOverseerPhase:!0,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Zeiss Schematics",origin:"original",summary:"Current WakeupBriefingCanvas 2D vector diagrams (transfer wave, deep-time ring, 32-node survey net, aperture)."},{key:"a",badge:"A",name:"First Signal Black Hole + 3D Charts",origin:"elevated",summary:"Pinpoint light blooms into the 3D Black Hole, cutting smoothly to 3D astronomical clock, Sol–Centauri, geodesic survey net, and 1419↔1420 pair."},{key:"b",badge:"B",name:"Bronze Probe Exploded + 3D Charts",origin:"afterlight",summary:"3D bronze telescope shell separates along its axis as the Overseer explains the air-gapped hull, cutting to 3D orbital charts."},{key:"c",badge:"C",name:"Orrery · Clinical Cyan Hybrid",origin:"hybrid",summary:"Articulated brass-and-cyan 3D cartographer’s globe & meridian rings keeping our original clinical cold-glass Overseer tone."}]},{id:"sibling_comms",index:3,group:"cosmic",groupLabel:"I · Black Hole, Title & Channels",title:"Sibling 1420 · Relay Call",subtitle:"14 light-minute radio exchange backdrop",description:"Compare our current sky-overlay comms panel against Afterlight’s dual-orb black-hole relay, dual bronze probes, and a restrained sky-with-brass treatment.",defaultVariant:"a",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Sky Overlay Comms",origin:"original",summary:"Current live 3D sky with slim mint-accented 14 LIGHT-MIN · 14m LAG glass panel."},{key:"a",badge:"A",name:"Dual Black-Hole Relay",origin:"elevated",summary:"Foreground Probe 1419 black hole paired with distant Probe 1420 orb and a traveling luminous carrier pulse reacting to voice."},{key:"b",badge:"B",name:"Bronze Probe Relay + Waveform",origin:"afterlight",summary:"Canting mechanical bronze probe silhouette in deep warm nebula with audio-reactive spectrum bars in the header."},{key:"c",badge:"C",name:"Live Sky + Warm Brass Relay",origin:"hybrid",summary:"Keeps our live navigable 3D starfield untouched while adopting warm obsidian-brass typography and voice-reactive waveform bars."}]},{id:"dream_hub",index:4,group:"dream_walks",groupLabel:"II · Expanded & Eerie 3D Dream Walks",title:"Dream Hub · Multi-Room 3D vs 2D Cloud",subtitle:"Open navigable dreamspace connecting Kitchen, Mirror, Bedside & Wake Door",description:"Walk freely between all four surreal memory landmarks over reflective water, or compare directly against our original 2D Twilight Dream Cloud. Switch Eerie Filters live below!",defaultVariant:"a",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Our current 2D pan-and-wipe condensation mist expanse (DreamWorldScene) with organic memory flashes and room surfaces."},{key:"a",badge:"A",name:"Flooded Obsidian Courtyard (Open 3D)",origin:"elevated",summary:"Expansive surreal cross-plaza over reflective water radiating to all 4 sculpted memory shrines (Kitchen, Mirror, Bedside, Threshold) with floating echoes."},{key:"b",badge:"B",name:"Drowned Cathedral Sanctuary (Open 3D)",origin:"elevated",summary:"Colossal submerged gothic vaults, volumetric cyan god-rays, and rotating rose window spanning all 4 memory shrines."},{key:"c",badge:"C",name:"Last Meridian Eclipse Hub (Open 3D)",origin:"elevated",summary:"Nightmare low-warmth radial dream hub beneath colossal broken rotating armillary rings, black eclipse sun, and rising crimson ash."}]},{id:"dream_walk_kitchen",index:5,group:"dream_walks",groupLabel:"II · Expanded & Eerie 3D Dream Walks",title:"Walk · The Kitchen (Expanded Pilgrimage)",subtitle:"Longer winding eerie approach toward the Spouse memory table",description:"An expanded ~48m winding pilgrimage with sculpted architecture, floating memory echoes, reflective water, and live Eerie Filters leading to the kitchen table.",defaultVariant:"a",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Sculpted Eclipse Causeway",origin:"elevated",summary:"Fluted weathered sandstone/basalt colonnades, floating broken lintels pouring golden sand curtains, torn linen banners, and detailed kitchen table."},{key:"b",badge:"B",name:"Liminal Nocturne Pier (Eerie Fog)",origin:"elevated",summary:"Dark mirror-still abyss, weathered timber-and-stone pilings, swaying bare sodium streetlamps in dense slate fog, rain streaks, and warm isolated table."},{key:"c",badge:"C",name:"Drowned Cathedral Cloister",origin:"elevated",summary:"Ribbed stone vaults, slanted teal god-rays, and submerged arches framing the warm amber kitchen sanctuary glowing ahead."}]},{id:"dream_walk_mirror",index:6,group:"dream_walks",groupLabel:"II · Expanded & Eerie 3D Dream Walks",title:"Walk · Steamed Mirror (Expanded Pilgrimage)",subtitle:"Surreal aquatic approach toward the Younger Self bathroom mirror",description:"Walk through flooded architecture while a shimmering school of 28 sculpted koi circles overhead toward the caustic-lit oval brass mirror.",defaultVariant:"a",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Submerged Gallery & Shoal",origin:"elevated",summary:"Flooded fluted stone gallery, rising water droplets, 28 animated swimming koi overhead, and glowing ocean-caustic brass mirror."},{key:"b",badge:"B",name:"Drowned Cathedral Nave",origin:"elevated",summary:"Submerged vaulted nave, rotating cyan rose window, volumetric underwater light shafts, and luminous fish circling the mirror."},{key:"c",badge:"C",name:"Rain-Flooded Liminal Pier",origin:"elevated",summary:"Pitch-black rain-rippled reflection water, lonely mist-wrapped streetlamps, drifting floating window frames, and glowing mirror."}]},{id:"dream_walk_threshold",index:7,group:"dream_walks",groupLabel:"II · Expanded & Eerie 3D Dream Walks",title:"Walk · Wake Threshold (Audit Ascent)",subtitle:"Monumental staircase ascending past surviving memory vignettes",description:"Walk past the Kitchen Table and Steamed Mirror resting in the sea (test pruning the mirror live!) and ascend the flooded basalt steps into blinding waking light.",defaultVariant:"a",supportsWalk:!0,supportsEerieFilter:!0,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"a",badge:"A",name:"Eclipse Ascent (Both Vignettes)",origin:"elevated",summary:"Sculpted ruins, sandfall curtains, surviving Kitchen Table & Mirror flanking the approach, and broad glowing basalt staircase to the White Door."},{key:"b",badge:"B",name:"Last Meridian Fracture",origin:"elevated",summary:"Colossal shattered counter-rotating armillary rings around a giant black eclipse, rising crimson-gold ash, and unstable monolithic stairs."},{key:"c",badge:"C",name:"Nocturne Void · Clinical Threshold",origin:"elevated",summary:"Dense slate fog, bare lamps fading behind you into obsidian silence, rising toward a stark blinding doorway under a cold meridian halo."}]},{id:"dialogue_dream",index:8,group:"dialogue",groupLabel:"III · Conversations & Portraits",title:"Dream & Intake Conversations",subtitle:"Original wiped-impasto portraits + Candidate K warmth shader (preserved!)",description:"Our wiped oil-impasto portraits and Candidate K shader stay front and center. Test subtle Afterlight-inspired typography, obsidian-brass chrome, and animated steam/motes.",defaultVariant:"0",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!0,supportsPosture:!0,variants:[{key:"0",badge:"0",name:"Original · Wiped Impasto + Layout A",origin:"original",summary:"Exact live Instance-1419 DreamCanvas (wiped portraits + Candidate K H% shader) with our Disco Elysium color-coded choice plates."},{key:"a",badge:"A",name:"Original Portraits + Warm Brass & Motes",origin:"hybrid",summary:"Keeps our exact wiped portraits & Candidate K shader, adding subtle rising coffee-steam/dust motes and Afterlight’s refined obsidian-brass ribbon framing."},{key:"b",badge:"B",name:"Original Portraits + Editorial Halo",origin:"hybrid",summary:"Our wiped portraits & Disco Elysium color-coded choices (? ASK / Terracotta / Crimson) with softer edge vignette and subtle voice-reactive ambient glow."},{key:"c",badge:"C",name:"Living Signal (Abstract Reference)",origin:"afterlight",summary:"Afterlight’s generative standing-wave line-art (included as reference—could be reserved for corrupted/archived non-human echoes only)."}]},{id:"sky_optics",index:9,group:"optics",groupLabel:"IV · Observatory Sky & Instruments",title:"3D Observatory Sky · Visual Cues",subtitle:"Real 18,000-star navigable sky with Afterlight optical framing cues",description:"Drag and pan our real Three.js OpticsScene starfield while toggling subtle reticle, color-grade, and lens-rim visual cues inspired by Afterlight.",defaultVariant:"0",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Cold Zeiss Astrophotography",origin:"original",summary:"Current pitch-black deep-field astrophotography with crisp silver-cyan Zeiss hairlines and reticle."},{key:"a",badge:"A",name:"Solar Brass Lens Accents",origin:"hybrid",summary:"Our real 3D sky framed by warm burnished-brass calibrated rim ticks, golden cardinal notches, and subtle warm optical vignette."},{key:"b",badge:"B",name:"Survey Grid Precision",origin:"hybrid",summary:"Crisp degree-numbered cyan survey bezel with subtle peripheral coordinate ticks keeping the central sky crystal-clear."},{key:"c",badge:"C",name:"Spectral Drift Chromatic Halo",origin:"hybrid",summary:"Delicate cyan/rose optical dispersion ring outside the working aperture for high-anomaly / late-shift atmosphere."}]},{id:"hibernation_instruments",index:10,group:"optics",groupLabel:"IV · Observatory Sky & Instruments",title:"Instrument Bezel & Hibernation Cues",subtitle:"Circular eyepiece treatments & 5-year cryo hibernation visuals",description:"Preview Afterlight’s three eyepiece bezel treatments on our real JWST SMACS 0723 plate plus a Black Hole Hibernation shift-transition screen.",defaultVariant:"a",supportsWalk:!1,supportsEerieFilter:!1,supportsWarmth:!0,supportsOverseerPhase:!1,supportsVoicePulse:!1,supportsPosture:!1,variants:[{key:"0",badge:"0",name:"Original · Zeiss Iris Stage",origin:"original",summary:"Current ultra-thin silver/amber concentric Zeiss caliper arcs framing the JWST deep field."},{key:"a",badge:"A",name:"Solar Brass Eyepiece + Progress Rim",origin:"afterlight",summary:"180-tick graduated brass eyepiece where the outer ring itself illuminates as the lock-progress indicator."},{key:"b",badge:"B",name:"Survey Grid Chamfered Housing",origin:"afterlight",summary:"Precision chamfered cyan octagonal instrument aperture with 30° azimuth numerals and subtle measurement crosshairs."},{key:"c",badge:"C",name:"Black Hole · 5-Year Hibernation Interlude",origin:"elevated",summary:"Dimmed, slow-breathing First Signal Black Hole drifting in deep dark between shifts with warm serif hibernation typography."}]}],ns="i1419.visualstudio.picks.v1";function qs(){try{const c=localStorage.getItem(ns);if(!c)return{};const e=JSON.parse(c);return e&&typeof e=="object"?e:{}}catch{return{}}}function pt(c){try{localStorage.setItem(ns,JSON.stringify(c))}catch{}}function zt(c){const e=["# Instance-1419 · Visual Direction & Afterlight Integration Picks","",`Exported: ${new Date().toISOString()}`,""];let s=0;for(const t of ne){const a=c[t.id],i=a?.notes&&Object.values(a.notes).some(n=>!!n?.trim());if(!(!a?.pick&&!i&&!a?.preferredFilter)){if(a.pick&&s++,e.push(`## ${String(t.index).padStart(2,"0")}. ${t.title}`),a.preferredFilter){const n=rs.find(o=>o.id===a.preferredFilter);e.push(`- **Preferred Eerie Filter:** ${n?.label??a.preferredFilter}`)}for(const n of t.variants){const o=a.pick===n.key,l=a.notes?.[n.key]?.trim();(o||l)&&e.push(`- [${o?"x":" "}] **${n.badge} · ${n.name}**${l?` — ${l}`:""}`)}e.push("")}}return s===0&&e.length<=4&&e.push("_No variants starred or annotated yet._"),e.join(`
`)}function ve(c){return ne.find(e=>e.id===c)??ne[0]}function Wt(c,e){const s=e[c.id]?.pick;return s&&c.variants.some(t=>t.key===s)?s:c.defaultVariant}function ls(c,e=!1){const s=c[0].index!==null,t=new Set(Object.keys(c[0].attributes)),a=new Set(Object.keys(c[0].morphAttributes)),i={},n={},o=c[0].morphTargetsRelative,l=new We;let h=0;for(let r=0;r<c.length;++r){const u=c[r];let p=0;if(s!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in u.attributes){if(!t.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;i[v]===void 0&&(i[v]=[]),i[v].push(u.attributes[v]),p++}if(p!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in u.morphAttributes){if(!a.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+".  .morphAttributes must be consistent throughout all geometries."),null;n[v]===void 0&&(n[v]=[]),n[v].push(u.morphAttributes[v])}if(e){let v;if(s)v=u.index.count;else if(u.attributes.position!==void 0)v=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,v,r),h+=v}}if(s){let r=0;const u=[];for(let p=0;p<c.length;++p){const v=c[p].index;for(let y=0;y<v.count;++y)u.push(v.getX(y)+r);r+=c[p].attributes.position.count}l.setIndex(u)}for(const r in i){const u=Bt(i[r]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+r+" attribute."),null;l.setAttribute(r,u)}for(const r in n){const u=n[r][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[r]=[];for(let p=0;p<u;++p){const v=[];for(let M=0;M<n[r].length;++M)v.push(n[r][M][p]);const y=Bt(v);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+r+" morphAttribute."),null;l.morphAttributes[r].push(y)}}return l}function Bt(c){let e,s,t,a=-1,i=0;for(let h=0;h<c.length;++h){const r=c[h];if(e===void 0&&(e=r.array.constructor),e!==r.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=r.itemSize),s!==r.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=r.normalized),t!==r.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=r.gpuType),a!==r.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=r.count*s}const n=new e(i),o=new ft(n,s,t);let l=0;for(let h=0;h<c.length;++h){const r=c[h];if(r.isInterleavedBufferAttribute){const u=l/s;for(let p=0,v=r.count;p<v;p++)for(let y=0;y<s;y++){const M=r.getComponent(p,y);o.setComponent(p+u,y,M)}}else n.set(r.array,l);l+=r.count*s}return a!==void 0&&(o.gpuType=a),o}const{sin:he,cos:it,PI:at}=Math,ze=2*at,Je=Ne.smoothstep,ue={transparent:!0,depthWrite:!1,blending:Nt,toneMapped:!1};function cs(){let c=1419;return()=>(c=1664525*c+1013904223>>>0)/4294967296}function z(c,e,s=0,t=0,a=0){return c.add(e),e.position.set(s,t,a),e}function je(c){return()=>{const e=new Set;c.traverse(s=>{if(s instanceof K||s instanceof gt||s instanceof Re||s instanceof yt){e.add(s.geometry),e.add(s.material);for(const t of Object.values(s.material))t instanceof _s&&e.add(t)}}),e.forEach(s=>s.dispose()),c.removeFromParent(),c.clear()}}const qe=`
  float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){
    return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);
  }`,kt=`
  varying vec3 local,N,V;
  void main(){
    local=normal; N=normalMatrix*normal;
    vec4 q=modelViewMatrix*vec4(position,1.); V=-q.xyz;
    gl_Position=projectionMatrix*q;
  }`,mt=`varying vec2 p;
  void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function js(){const c={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},e=new K(new Y(2,2),new ie({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p;
      void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${qe}
      varying vec2 p; uniform float time,cold,exposure,warmth;
      float stars(vec2 q,float threshold){
        vec2 cell=floor(q);
        vec2 d=(fract(q)-.18-.64*vec2(hash(cell+17.),hash(cell-8.)))/max(fwidth(q),vec2(.02));
        float r=dot(d,d),s=hash(cell);
        return smoothstep(threshold,1.,s)*(exp(-1.7*r)+.073*exp(-.12*r))*(.89+.11*sin(time*.45+s*1723.));
      }
      void main(){
        vec2 q=vec2(p.x,p.y-.29*p.x)*vec2(1.7,4.2);
        float fold=cloud(q*.61+time*.003);
        q.y+=1.8*fold-.92;
        float dust=cloud(q+fold*2.);
        float veil=exp(-abs(q.y)*.87)*pow(dust,2.)*(.25+cloud(q*4.3));
        vec3 hue=mix(vec3(.4,.126,.041),vec3(.027,.18,.27),cold)+warmth*vec3(.17,.064,.01);
        vec3 sky=vec3(.008,.009,.017)+hue*(veil+.059*exp(-dot(p,p)));
        sky+=mix(vec3(1.,.82,.61),vec3(.63,.87,1.),cold)*(stars(p*43.,.955)+.52*stars(p*98.,.974));
        gl_FragColor=vec4(exposure*(sky+.009*(hash(gl_FragCoord.xy)-.5)),1.);
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,dispose:je(e),update({t:s,cold:t,exposure:a,warmthBoost:i=0}){c.time.value=s,c.cold.value=t,c.exposure.value=a,c.warmth.value=i}}}function ot(){const c=document.createElement("canvas");c.width=c.height=128;const e=c.getContext("2d"),s=e.createRadialGradient(64,64,0,64,64,64);[1,.52,.23,.115,.055,.025,.009,0].forEach((i,n)=>s.addColorStop(n/7,`rgba(255,255,255,${i})`)),e.fillStyle=s,e.fillRect(0,0,128,128);const t=new et(c),a=new Y(1,1);return(i,n,o=16756306,l=1)=>{const h=z(i,new yt(new Ls({...ue,color:o,map:t,opacity:l})));return h.geometry=a,h.scale.setScalar(n),h}}function ds(c,e,s,t){const a=new Ts(e,t,s),i=z(c,new gt(new We().setFromPoints(a.getPoints(96)),new Kt({...ue,color:16759925,opacity:.46}))),n=ot()(c,.87,16768919);return n.add(new K(new ge(.038,16,12),new De({color:16777196}))),(o,l)=>{a.getPoint(.5-.5*it(o),n.position),i.material.opacity=.33+.28*l,n.scale.setScalar(.78+.45*l)}}function xt(){return{time:{value:0},power:{value:1}}}function hs(c,e,s,t,a){const i=cs(),n=new Float32Array(s*3);for(let h=0;h<n.length;h+=3)n[h]=t+a*i()**1.65,n[h+1]=ze*i(),n[h+2]=(i()-.5)*(.055+.85*i()**5);const o=new We().setAttribute("position",new ft(n,3)),l=z(c,new Re(o,new ie({...ue,uniforms:e,vertexShader:`uniform float time,power; varying vec3 heat;
      void main(){
        float r=position.x,a=position.y+time*1.73*pow(r,-1.5);
        float s=fract(position.y*743.71);
        vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),position.z,1.);
        heat=mix(vec3(.96,.24,.046),vec3(1.,.86,.52),s*s)*power*(.36-.17*cos(a))*(.25+.75*s);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((1.35+2.42*s*s)*length(modelViewMatrix[0].xyz)*15./(-v.z),1.,7.);
      }`,fragmentShader:`varying vec3 heat;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=vec4(heat,max(0.,exp(-5.*dot(q,q))-.007)); }`})));return l.frustumCulled=!1,l}function Us(){const c=new q,e=z(c,new q),s=z(e,new q),t={...xt(),tilt:{value:0}},a=z(s,new K(new ge(1.5,160,96),new ie({uniforms:t,vertexShader:kt,fragmentShader:`varying vec3 N,V; uniform float power;
      void main(){
        vec3 n=normalize(N);
        float limb=1.-clamp(dot(n,normalize(V)),0.,1.);
        float arc=pow(max(0.,dot(n.xy,vec2(-.8,.6))),22.);
        gl_FragColor=vec4(power*(vec3(1.,.32,.04)*pow(limb,12.)+arc*vec3(.62,.87,1.)*pow(limb,7.)),1.);
      }`}))),i=z(s,new K(new Y(12,12),new ie({...ue,uniforms:t,vertexShader:mt,fragmentShader:`${qe}
      varying vec2 p; uniform float time,power,tilt;
      void main(){
        vec2 q=p/1.5; float r=length(q),x=max(0.,r-1.005);
        vec2 dir=q/max(r,.001);
        float f=cloud(dir*24.+r*1.7-time*.11)*.72+.28*grain(dir*142.+r*6.-time*.23);
        float gain=.82-.45*dir.x;
        vec3 c=vec3(.94,.27,.055)*gain*(f*f*exp(-x*3.1/(.4+f))+.42*exp(-x*14.));
        c+=vec3(1.,.67,.27)*exp(-x*81.)*(.72+f);
        c+=vec3(.87,1.14,1.37)*pow(max(0.,dot(dir,vec2(-.8,.6))),32.)*exp(-x*35.);
        float upper=smoothstep(-.2,.2,dir.y);
        float stretch=mix(1.19,1.43,upper)+tilt*dir.y*.34;
        float b=length(q/vec2(1.69,stretch))-1.;
        float streak=grain(vec2(b*116.,dir.x*3.+time*.17))+.42*grain(vec2(b*263.,dir.x*5.-time*.23));
        float arch=exp(-abs(b)*9.)*(.13+streak*streak)+.73*exp(-abs(b+.064)*140.);
        c+=vec3(1.,.48,.15)*arch*gain*(.39+.61*upper)*smoothstep(.05,.46,abs(dir.y));
        gl_FragColor=vec4(c*power*(1.-smoothstep(2.6,3.98,r)),1.);
      }`}))),n=z(s,new q);z(n,new K(new Y(11,11),new ie({...ue,uniforms:t,side:Ve,forceSinglePass:!0,vertexShader:mt,fragmentShader:`${qe}
      varying vec2 p; uniform float time,power;
      void main(){
        float r=length(p); vec2 d=p/max(.01,r);
        float a=time*1.73*pow(max(1.,r),-1.5);
        vec2 flow=mat2(cos(a),-sin(a),sin(a),cos(a))*d;
        float k=r+.043*grain(flow*6.+r*2.);
        float fil=grain(vec2(k*24.,flow.y*4.))+.55*grain(vec2(k*81.,flow.x*5.));
        float band=smoothstep(1.83,2.01,r)*(1.-smoothstep(2.1,5.46,r));
        float doppler=1.-.59*d.x;
        float intensity=band*(.077+.53*fil*fil*fil)+.59*exp(-36.*abs(k-2.06));
        vec3 c=mix(vec3(.68,.21,.066),vec3(1.,.68,.29),clamp(intensity*.7+.23*doppler,0.,1.));
        gl_FragColor=vec4(c*intensity*doppler*power,1.);
      }`}))),hs(n,t,18e3,1.86,3.53);const o=z(e,new q,2.08,1.19,.26);o.add(a.clone(),i.clone()).scale.setScalar(.32);const l=z(e,new q),h=ds(l,new U(-.14,.72,.9),new U(1.68,1.45,.5),new U(.55,1.76,1)),r=z(c,new K(new Y(3,3),new ie({...ue,depthTest:!1,uniforms:{fade:{value:1}},vertexShader:mt,fragmentShader:`varying vec2 p; uniform float fade;
      void main(){
        float r=length(p);
        float glow=2.3*exp(-1400.*r*r)+.49*exp(-7.*r)+exp(-124.*abs(p.y)-3.9*abs(p.x));
        gl_FragColor=vec4(vec3(1.,.81,.49)*glow,fade);
      }`})));return{root:c,dispose:je(c),update({t:u,mode:p,voiceLevel:v,az:y,el:M,bloomProgress:w,hiddenByMap:S,reducedMotion:T}){const A=p==="hibernation",R=p==="radio",P=Je(w,.15,1),C=T?0:u*(A?.095:1),E=(R?-.21:.17)+y;return c.visible=!S,e.visible=P>0,e.scale.setScalar(Math.max(.001,P)*(A?.62:1)),s.scale.setScalar(R?.76:1),s.position.set(R?-.72:0,R?-.36:0,0),t.time.value=C,t.power.value=Je(w,.15,.41)*(A?.55:1+.43*v),t.tilt.value=.143+.034*he(C*.17)-.094*Math.tanh(M*3),n.rotation.set(at/2+t.tilt.value,0,E,"ZXY"),i.rotation.z=E,o.visible=l.visible=R,h(C*1.8,v),r.visible=w<.43,r.material.uniforms.fade.value=1-Je(w,.16,.43),{skyExposure:S?1:Je(w,.15,.94)}}}}function xe(c,e,s,t){return z(c,new K(new bt(e,s,8,192),t))}function st(c,e,s,t,a=0){const i=[];for(let o=0;o<s;o++){const l=o*ze/s,h=t*(o%10===0?1:o%5===0?.62:.28);for(const r of[e,e-h])i.push(r*it(l),r*he(l),a)}const n=new We().setAttribute("position",new Jt(i,3));return z(c,new Ut(n,new Kt({...ue,color:16764295,opacity:.8})))}function Ks(){const c=document.createElement("canvas"),e=cs();c.width=c.height=1024;const s=c.getContext("2d");s.fillStyle="#d1c9ba",s.fillRect(0,0,1024,1024);for(let a=0;a<65536;a++)s.fillStyle=e()<.48?"#32211627":"#fff8db43",s.fillRect(e()*1024,e()*1072-48,.3+e(),e()**4*120);const t=new et(c);return t.wrapS=t.wrapT=Xt,t.anisotropy=4,(a,i,n=.68)=>new Ie({color:a,roughness:i,metalness:n,map:t,roughnessMap:t,bumpMap:t,bumpScale:.024})}function Se(c,e,s,t,a,i,n,o,l=0){const h=[];for(let p=0;p<s;p++){const v=new Yt,y=l+ze*p/s+n/2,M=ze/s-n,w=Math.min(n*.22,M*.13);v.absarc(0,0,a,y,y+M,!1),v.absarc(0,0,t,y+M-w,y+w,!0),v.closePath();const S=new Zt(v,{depth:i,bevelSize:o,bevelThickness:o,bevelSegments:2,curveSegments:Math.max(2,Math.ceil(M*16))}).translate(0,0,-i/2),T=S.index?S.toNonIndexed():S;T!==S&&S.dispose(),T.hasAttribute("normal")||T.computeVertexNormals();const A=T.getAttribute("position"),R=new ft(new Float32Array(A.count*2),2);for(let P=0;P<A.count;P++){const C=A.getX(P),E=A.getY(P);R.setXY(P,Math.hypot(C,E)*.68+A.getZ(P)*.42,Math.atan2(E,C)*5/ze)}h.push(T.setAttribute("uv",R))}const r=ls(h);if(h.forEach(p=>p.dispose()),!r)throw new Error("Incompatible probe casting geometry");const u=z(c,new K(r,e));u.receiveShadow=u.castShadow=!0}function Xs(){const c=new q,e=z(c,new q),s=z(c,new q),t=z(c,new q),a=Ks(),i=ot(),n=xt(),o=a(3419692,.73,.36),l=a(12088641,.47),h=a(16764041,.36),r=new De({color:16763504,toneMapped:!1});Se(e,o,3,2.49,3.43,.52,.13,.036),Se(e,l,3,2.56,3.34,.61,.15,.022),Se(e,h,3,3.06,3.33,.67,.16,.014),Se(e,o,3,2.73,2.99,.66,.16,.009),Se(e,l,3,2.63,3.71,.35,ze/3-.064,.012,at/3),st(e,2.974,540,.223,.346),xe(e,2.435,.014,r),xe(e,3.78,.012,h);for(const[M,w,S]of[[s,1.92,6],[t,1.44,9]])Se(M,o,S,w,w+.29,.32,.06,.016),Se(M,h,S,w,w+.082,.36,.083,.009),Se(M,l,S*3,w+.12,w+.27,.347,.018,.006),st(M,w+.26,S*40,.14,.185),xe(M,w-.044,.011,r);const u=z(c,new K(new ge(1.24,96,64),new ie({uniforms:n,vertexShader:kt,fragmentShader:`${qe}
      varying vec3 N,V; uniform float time,power;
      void main(){
        vec3 n=normalize(N); vec2 p=n.xy+vec2(.09,0.);
        float r=length(p),d=abs(r-.55),f=cloud(p*12.-time*.23);
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        float fire=.014/(d+.009)+smoothstep(.54,.56,r)*exp(-d*6.)*f*f*2.;
        vec3 c=vec3(1.,.51,.13)*(fire*(.47+f)+pow(rim,3.)+.31*exp(-abs(r-.72)*180.));
        gl_FragColor=vec4(vec3(.012,.009,.017)+power*c,1.);
      }`}))),p=i(c,1,16768144),v=z(c,new qt(16753749,17,5)),y=new Ps;return hs(c,n,2800,1.32,3.08).rotation.x=.84,{root:c,dispose:je(c),update({t:M,mode:w,voiceLevel:S,az:T,el:A,yawOffset:R,pitchOffset:P,spread:C,openAmount:E,reducedMotion:L}){const X=w==="hibernation",G=L?0:M*(X?.16:1),W=w==="radio";c.rotation.set(A+P-(W?.34:0),T+R+(W?1.3:0),W?.37:-.42,"YXZ"),c.scale.setScalar(X?.68:1),e.rotation.z=.27+G*.031,s.rotation.set(.41+.16*he(G*.21),.63,-.087*G),t.rotation.set(-.35,.28*it(G*.3),G*.16),e.position.z=-C,s.position.z=C*.61,t.position.z=C*1.58,s.scale.setScalar(1+.14*E),t.scale.setScalar(1+.21*E),u.scale.setScalar(1+.19*E),n.time.value=G,n.power.value=X?.53:1+.59*S,v.intensity=17*n.power.value,p.position.set(-.65,0,1.21).multiplyScalar(u.scale.x).applyQuaternion(y.copy(c.quaternion).invert()),p.scale.set(4.4,.073,1),p.material.opacity=.76*n.power.value}}}function us(c,e,s){z(c,new Re(new We().setFromPoints(e),new ie({...ue,uniforms:{tint:{value:new Ee(s)}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=170./gl_Position.w;}",fragmentShader:`uniform vec3 tint; void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(tint,exp(-125.*r*r)+.49*exp(-19.*r*r));}`})))}function ps(){return new Ie({color:15313500,metalness:.64,roughness:.33})}function Ys(){const c=new q,e=ps(),s=ot(),t=xt(),a=z(c,new K(new ge(1.91,128,80),new ie({uniforms:t,vertexShader:kt,fragmentShader:`${qe}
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
      }`}))),i=z(c,a.clone(),3.38,-.43,1.2);i.scale.setScalar(.41),xe(i,2.45,.046,e).rotation.x=1.09;const n=Array.from({length:47},(l,h)=>new U().setFromSphericalCoords(1.944,Math.acos(1-(2*h+1)/47),h*2.39996));us(a,n,11336447);const o=Array.from({length:4},(l,h)=>{const r=z(c,new q),u=2.23+h*.398;xe(r,u,h%2?.024:.05,e),xe(r,u-.09,.009,e),st(r,u+.08,360,.205);const p=z(r,new K(new ge(.094,20,12),e),u);return s(p,1.04,h%2?16758112:8578815),r});return{root:c,dispose:je(c),update({t:l,mode:h,voiceLevel:r,az:u,el:p,expand:v,hiddenByMap:y,reducedMotion:M}){const w=h==="radio",S=h==="hibernation",T=M?0:l*(S?.16:1);c.visible=!y,c.scale.setScalar(S?.68:w?.81:.95),c.rotation.set(p+.17,u+.19,.45,"ZXY"),t.power.value=1+.6*r,a.rotation.y=T*.082,a.scale.setScalar(1-.42*v),i.visible=w,i.rotation.y=-.14*T,o.forEach((A,R)=>{A.rotation.set(.44+1.04*R+.21*he(T*.23+R),R*.55+T*.05,T*(R%2?-.14:.09)+R*1.8,"YXZ"),A.position.z=(R-1.5)*v*.78})}}}function Zs(){const c=new q,e=z(c,new q),s=z(c,new q),t=z(c,new q),a=z(c,new q),i=ot(),n=ps(),o=new De({...ue,color:16759408,opacity:.63});function l(P,C,E,L=16773051,X=16749113){const G=z(P,new K(new ge(C,32,20),new De({color:L})),E);return i(G,C*18,X),G}st(e,4.52,420,.427);for(const P of[3.99,4.065,4.56,4.62])xe(e,P,.006,o);const h=z(e,new q);z(h,new K(new jt(1.05,.016,.023),o),4.07),l(h,.065,4.33),e.traverse(P=>{P.renderOrder=8,(P instanceof K||P instanceof gt||P instanceof yt)&&(P.material.depthTest=!1)});const r=new De({...ue,color:16761978,opacity:.53});l(s,.262,-1.17),l(s,.204,1.19,16766608);const p=[[-1.17,.58],[-1.17,.94],[-1.17,1.28],[1.19,.72],[1.19,1.15],[0,2.86],[0,3.53]].map(([P,C],E)=>{const L=xe(s,C,.007,r);return L.position.x=P,L.rotation.x=.78+.13*he(E),L.scale.y=.87,L}),v=l(p[1],.071,0,8908287,3715071),y=new Cs(3.88,3);z(t,new Ut(new As(y),new ie({...ue,vertexShader:`varying float depth;
      void main(){
        depth=.5+.5*(normalMatrix*normalize(position)).z;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying float depth;
      void main(){gl_FragColor=vec4(1.,.51,.18,.055+.31*depth*depth);}`})));const M=new Map,w=y.getAttribute("position");for(let P=0;P<w.count;P++){const C=new U().fromBufferAttribute(w,P);M.set(C.toArray().map(E=>Math.round(E*1e3)).join(),C)}y.dispose(),us(t,[...M.values()],16770730);const S=new U(-2.39,-.9,0),T=new U(2.39,.9,0),A=ds(a,S,T,new U),R=[S,T].flatMap(P=>{const C=z(a,new q,P.x,P.y);return l(C,.128,0),[.32,.47,.55,.81].map(E=>xe(C,E,.029,n))});return{root:c,dispose:je(c),update({shot:P,t:C,age:E,az:L,el:X,voiceLevel:G}){return e.visible=P==="clock",a.visible=P==="pair",t.visible=P==="net",s.visible=t.visible||P==="home",h.rotation.z=at/2-E*.43,e.rotation.set(.075*he(X),.12*he(L),-.018*C),s.rotation.set(X+.12,L+.32*he(C*.21),.23),v.position.set(.94*it(C*.63),.94*he(C*.63),0),t.rotation.set(X+.28,L+C*.086,C*.041),a.rotation.set(X+.1*he(C*.42),L+.28*he(C*.27),0),R.forEach((W,ye)=>W.rotation.set(C*(ye%2?-.29:.34)+ye,.3+.28*(ye%4),C*.16)),A(E*2.42,G),{hidesPrimarySubject:s.visible||a.visible}}}}const Ot={point_bloom:{shot:"none",zoom:1.05,yaw:-.58,pitch:-.24,spread:0,open:0,bloom:.95},exploded_hull:{shot:"none",zoom:1.24,yaw:1.08,pitch:-.14,spread:1.18,open:0,bloom:1},clock_dial:{shot:"clock",zoom:.88,yaw:.24,pitch:-.12,spread:0,open:0,bloom:1},sol_centauri:{shot:"home",zoom:1.04,yaw:0,pitch:0,spread:0,open:0,bloom:1},survey_net:{shot:"net",zoom:.98,yaw:0,pitch:0,spread:0,open:0,bloom:1},pair_link:{shot:"pair",zoom:1.14,yaw:0,pitch:0,spread:0,open:0,bloom:1},aperture_open:{shot:"none",zoom:1.32,yaw:0,pitch:0,spread:.28,open:.85,bloom:1}};class Js{container;renderer;scene=new tt;camera=new wt(34,16/9,.2,120);backdrop;firstSignal;bronzeProbe;orrery;diagrams;config={subject:"first_signal",mode:"title",transparentBg:!1,phase:"point_bloom",frameAlignment:"right"};voicePulseEnabled=!0;phaseStartedAt=0;bloomFromPoint=!1;dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;curSpread=0;curOpen=0;curYaw=-.58;curPitch=-.24;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};constructor(e){this.container=e,this.renderer=new Qt({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ds,this.renderer.toneMapping=es,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.add(new ts(16772825,5659768,.92));const s=new Qe(16772041,4.4);s.position.set(4,6,4.5),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),this.scene.add(s);const t=new Qe(16760954,6.4);t.position.set(-5,1.2,-4),this.scene.add(t);const a=new Qe(16751690,2.6);a.position.set(3,-2.2,-4),this.scene.add(a),this.backdrop=js(),this.firstSignal=Us(),this.bronzeProbe=Xs(),this.orrery=Ys(),this.diagrams=Zs(),this.scene.add(this.backdrop.mesh,this.firstSignal.root,this.bronzeProbe.root,this.orrery.root,this.diagrams.root),this.bindEvents(),this.resize()}configure(e,s=!1){const t=e.phase!==this.config.phase||e.subject!==this.config.subject;this.config={...e},(t||s)&&(this.phaseStartedAt=this.elapsed,this.bloomFromPoint=s||e.mode==="wake"&&e.phase==="point_bloom"),this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!e.transparentBg,this.renderer.setClearAlpha(e.transparentBg?0:1)}replayColdStartBloom(){this.phaseStartedAt=this.elapsed,this.bloomFromPoint=!0}setVoicePulseEnabled(e){this.voicePulseEnabled=e}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const e=this.elapsed,s=Math.max(0,Math.sin(e*1.15)*.65+.35),t=.5+.5*Math.sin(e*9.4+Math.sin(e*3.1)*1.4);return s*t*.78}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.dragging=!1))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),t=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(t),this.renderer.setSize(e,s,!1),this.camera.aspect=e/s,this.camera.updateProjectionMatrix()}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active||(this.mouseX=e.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=e.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const s=e.clientX-this.dragLastX,t=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.turn+=s*.0075,this.tilt+=t*.0075}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=s;const t=1-Math.exp(-5*s);this.az+=(this.turn+this.mouseX*.16-this.az)*t,this.el+=(this.tilt+this.mouseY*.12-this.el)*t;const{subject:a,mode:i,phase:n="point_bloom",frameAlignment:o="right"}=this.config,l=i==="wake"?Ot[n]:Ot.point_bloom,h=Math.max(0,this.elapsed-this.phaseStartedAt),r=this.getSimulatedVoiceLevel(),u=i==="hibernation"?.72:i==="radio"?.96:i==="wake"?l.zoom:a==="first_signal"?1.04:.98;this.curZoom+=(u-this.curZoom)*t,this.curSpread+=((i==="wake"?l.spread:0)-this.curSpread)*t,this.curOpen+=((i==="wake"?l.open:0)-this.curOpen)*t,this.curYaw+=((i==="wake"?l.yaw:-.58)-this.curYaw)*t,this.curPitch+=((i==="wake"?l.pitch:-.24)-this.curPitch)*t,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const p=o==="left"?.37:o==="right"?-.4:0;this.camera.projectionMatrix.elements[8]=p;const v=i==="wake"?l.shot:"none",M=this.diagrams.update({shot:v,t:this.elapsed,age:h,az:this.az,el:this.el,voiceLevel:r}).hidesPrimarySubject;this.firstSignal.root.visible=a==="first_signal",this.bronzeProbe.root.visible=a==="bronze_probe"&&!M,this.orrery.root.visible=a==="orrery";let w=1;if(a==="first_signal"){const S=this.bloomFromPoint?Math.min(1,h<1.1?.01:(h-1.1)/4.2):1;w=this.firstSignal.update({t:this.elapsed,mode:i,bloomProgress:S,voiceLevel:r,az:this.az,el:this.el,hiddenByMap:M,reducedMotion:!1}).skyExposure}else a==="bronze_probe"?this.bronzeProbe.update({t:this.elapsed,mode:i,voiceLevel:r,az:this.az,el:this.el,yawOffset:this.curYaw,pitchOffset:this.curPitch,spread:this.curSpread,openAmount:this.curOpen,reducedMotion:!1}):this.orrery.update({t:this.elapsed,mode:i,voiceLevel:r,az:this.az,el:this.el,expand:this.curSpread,hiddenByMap:M,reducedMotion:!1});this.backdrop.mesh.visible&&this.backdrop.update({t:this.elapsed,cold:a==="orrery"?1:0,exposure:i==="hibernation"?.45:w,warmthBoost:a==="bronze_probe"?.25:0}),this.renderer.render(this.scene,this.camera)};dispose(){this.disposed=!0,this.setActive(!1);const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.backdrop.dispose(),this.firstSignal.dispose(),this.bronzeProbe.dispose(),this.orrery.dispose(),this.diagrams.dispose(),this.renderer.dispose(),e.remove()}}function Ft(){return`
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
  `}class rt extends K{constructor(e,s={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new wt;const t=this,a=s.color!==void 0?new Ee(s.color):new Ee(8355711),i=s.textureWidth||512,n=s.textureHeight||512,o=s.clipBias||0,l=s.shader||rt.ReflectorShader,h=s.multisample!==void 0?s.multisample:4,r=new Rs,u=new U,p=new U,v=new U,y=new vt,M=new U(0,0,-1),w=new Rt,S=new U,T=new U,A=new Rt,R=new vt,P=this.camera,C=new ss(i,n,{samples:h,type:is}),E=new ie({name:l.name!==void 0?l.name:"unspecified",uniforms:Is.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=C.texture,E.uniforms.color.value=a,E.uniforms.textureMatrix.value=R,this.material=E,this.onBeforeRender=function(L,X,G){if(p.setFromMatrixPosition(t.matrixWorld),v.setFromMatrixPosition(G.matrixWorld),y.extractRotation(t.matrixWorld),u.set(0,0,1),u.applyMatrix4(y),S.subVectors(p,v),S.dot(u)>0)return;S.reflect(u).negate(),S.add(p),y.extractRotation(G.matrixWorld),M.set(0,0,-1),M.applyMatrix4(y),M.add(v),T.subVectors(p,M),T.reflect(u).negate(),T.add(p),P.position.copy(S),P.up.set(0,1,0),P.up.applyMatrix4(y),P.up.reflect(u),P.lookAt(T),P.far=G.far,P.updateMatrixWorld(),P.projectionMatrix.copy(G.projectionMatrix),R.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),R.multiply(P.projectionMatrix),R.multiply(P.matrixWorldInverse),R.multiply(t.matrixWorld),r.setFromNormalAndCoplanarPoint(u,p),r.applyMatrix4(P.matrixWorldInverse),w.set(r.normal.x,r.normal.y,r.normal.z,r.constant);const W=P.projectionMatrix;A.x=(Math.sign(w.x)+W.elements[8])/W.elements[0],A.y=(Math.sign(w.y)+W.elements[9])/W.elements[5],A.z=-1,A.w=(1+W.elements[10])/W.elements[14],w.multiplyScalar(2/w.dot(A)),W.elements[2]=w.x,W.elements[6]=w.y,W.elements[10]=w.z+1-o,W.elements[14]=w.w,t.visible=!1;const ye=L.getRenderTarget(),le=L.xr.enabled,ce=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(C),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(X,P),L.xr.enabled=le,L.shadowMap.autoUpdate=ce,L.setRenderTarget(ye);const be=G.viewport;be!==void 0&&L.state.viewport(be),t.visible=!0},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),t.material.dispose()}}}rt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const He=new U;function ae(c,e,s,t,a,i){const n=2*Math.PI*a/4,o=Math.max(i-2*a,0),l=Math.PI/4;He.copy(e),He[t]=0,He.normalize();const h=.5*n/(n+o),r=1-He.angleTo(c)/l;return Math.sign(He[s])===1?r*h:o/(n+o)+h+h*(1-r)}class Qs extends jt{constructor(e=1,s=1,t=1,a=2,i=.1){if(a=a*2+1,i=Math.min(e/2,s/2,t/2,i),super(1,1,1,a,a,a),a===1)return;const n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;const o=new U,l=new U,h=new U(e,s,t).divideScalar(2).subScalar(i),r=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,v=r.length/6,y=new U,M=.5/a;for(let w=0,S=0;w<r.length;w+=3,S+=2)switch(o.fromArray(r,w),l.copy(o),l.x-=Math.sign(l.x)*M,l.y-=Math.sign(l.y)*M,l.z-=Math.sign(l.z)*M,l.normalize(),r[w+0]=h.x*Math.sign(o.x)+l.x*i,r[w+1]=h.y*Math.sign(o.y)+l.y*i,r[w+2]=h.z*Math.sign(o.z)+l.z*i,u[w+0]=l.x,u[w+1]=l.y,u[w+2]=l.z,Math.floor(w/v)){case 0:y.set(1,0,0),p[S+0]=ae(y,l,"z","y",i,t),p[S+1]=1-ae(y,l,"y","z",i,s);break;case 1:y.set(-1,0,0),p[S+0]=1-ae(y,l,"z","y",i,t),p[S+1]=1-ae(y,l,"y","z",i,s);break;case 2:y.set(0,1,0),p[S+0]=1-ae(y,l,"x","z",i,e),p[S+1]=ae(y,l,"z","x",i,t);break;case 3:y.set(0,-1,0),p[S+0]=1-ae(y,l,"x","z",i,e),p[S+1]=1-ae(y,l,"z","x",i,t);break;case 4:y.set(0,0,1),p[S+0]=1-ae(y,l,"x","y",i,e),p[S+1]=1-ae(y,l,"y","x",i,s);break;case 5:y.set(0,0,-1),p[S+0]=ae(y,l,"x","y",i,e),p[S+1]=1-ae(y,l,"y","x",i,s);break}}}const{sin:O,cos:Le,PI:B,abs:ms,exp:Ht}=Math,Ge=2*B,Q=[-1,1],se=U,Ce=Ee;function j(c,e=0,s=0,t=0,a=0){const i=new q;return c.add(i),i.position.set(e,s,t),i.rotation.y=a,i}function D(c,e,s,t=0,a=0,i=0){const n=new K(s,e);return c.add(n),n.position.set(t,a,i),n}function Ae(c){const e=new Map;c.updateWorldMatrix(!0,!0);const s=c.matrixWorld.clone().invert();c.traverse(t=>{if(!(t instanceof K))return;const a=t.geometry.index?t.geometry.toNonIndexed():t.geometry;for(const i of Object.keys(a.attributes))["position","normal","uv"].includes(i)||a.deleteAttribute(i);a.applyMatrix4(new vt().multiplyMatrices(s,t.matrixWorld)),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(a),a!==t.geometry&&t.geometry.dispose()}),c.clear(),e.forEach((t,a)=>{const i=ls(t);if(t.forEach(n=>n.dispose()),!i)throw new Error("Incompatible dream geometry");D(c,a,i)})}const H=(c,e,s,t,a,i,n,o,l=.036)=>D(c,e,new Qs(s,t,a,1,Math.min(l,s*.42,t*.42,a*.42)),i,n,o),Z=(c,e,s,t,a=0,i=0,n=0,o=Ge)=>D(c,e,new bt(s,t,6,s>1?72:28,o),a,i,n),ee=(c,e,s,t,a,i)=>D(c,e,new ge(s,16,10),t,a,i),oe=(c,e,s,t,a,i,n=24)=>D(c,e,new Gs(i.map(([o,l])=>new as(o,l)),n),s,t,a),ke=(c,e,s,...t)=>D(c,e,new Hs(new $s(t.map(([a,i,n])=>new se(a,i,n))),18,s,6));function $t(c,e,s,t,a){const i=new re(c,e,s,t*2,1,!0),n=i.attributes.position;for(let o=1;o<n.count;o++)o%(2*t+1)%2&&n.setXYZ(o,n.getX(o)*(1-a),n.getY(o),n.getZ(o)*(1-a));return i.computeVertexNormals(),i}function $e(c,e,s){const t=()=>{const v=document.createElement("canvas");return v.width=v.height=512,v.getContext("2d")},a=t(),i=t(),n=a.createImageData(512,512),o=i.createImageData(512,512),l=c==="brass",h=c==="tile",r=c==="oak"||c==="dock";for(let v=0;v<512;v++)for(let y=0;y<512;y++){const M=4*(v*512+y),w=s(),S=v+5*O(y*.02)+2*O(y*.06+v*.07),T=O(y*.041+O(v*.043))*Le(S*.031)+.4*O(y*.1+v*.052);let A=205+T*16+w*21,R=0;if(r){const P=Math.hypot(y%256-83,.46*(v%256-108)),C=y+O(v*.024)+7*Ht(-P*.038)*O(P*.31);A+=17*O(C*.41)+12*O(C*2.7)+14*O(C*1.12)-92*Ht(-P*.09),R=y%128<2?95:0}else h?(A=235+T*6+w*6,R=y%128<3||v%128<3?74:0):l?(A+=11*O(v*13)+8*O(v*31+y*.014),R=T>1?56:0):(A+=11*O(S*.17)+6*O(S*1.6)-68*Ne.smoothstep(v+15*T,398,512),R=w<.038?78:ms(O(S*.039+T*.3))<.037?38:0);n.data.set([A-R,A-R*.86,A-R*.78,255],M),o.data.set([A*.65-R,(l?94:h?68:c==="dock"?116:188)+R+w*42-T*19,0,255],M)}a.putImageData(n,0,0),i.putImageData(o,0,0);for(let v=0;v<(h?8:430);v++){let y=s()*512,M=s()*512;for(let w=0;w<(h?19:1);w++){const S=h?s()*9-2:r?.3:s()*(l?105:8),T=h?s()*8:r?s()*61:.4;for(const A of[a,i])A.strokeStyle=A===a?"#1e120c45":"#248f0077",A.beginPath(),A.moveTo(y,M),A.lineTo(y+S,M+T),A.stroke();y+=S,M+=T}}const u=new et(a.canvas),p=new et(i.canvas);for(const v of[u,p])v.wrapS=v.wrapT=Xt,v.anisotropy=4;return u.colorSpace=Bs,new Ie({color:e,map:u,bumpMap:p,roughnessMap:p,roughness:1,bumpScale:l?.008:h?.022:.064,metalness:l?.68:.04,emissive:l?4596996:0,side:Ve})}const ei=`
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`;function ti(c,e){let s=1419;const t=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=c==="open_hub",i=c==="pilgrimage_threshold",n=e==="drowned_cathedral",o=e==="liminal_nocturne",l=e==="last_meridian",h=e==="eclipse_ruins",r=new q,u=j(r),p=[],v=[],y={value:0},M={value:.9},w={value:0},S=[],T=[],A=o?2700618:n?2248802:l?6955553:13667160,R=o?.052:n?.034:l?.019:.023,P={color:A,density:R,background:A,sunColor:o?11123695:n?12185087:l?16742481:16763015,sunIntensity:o?1.1:n?2.3:3.6,sunPosition:[-6,n?14:6,-10],hemiSky:n?10016506:o?8491454:16770758,hemiGround:o?592660:n?1123380:6766130,hemiIntensity:o?.58:1.04,waterTint:new Ce(o?2437191:n?6723999:l?10113365:11768699),waterGlow:new Ce(o?263688:n?467755:l?2624265:2430740)},C=$e("stone",h?12297354:n?5269105:4339778,t),E=$e("brass",16760679,t),L=$e("oak",12745280,t),X=$e("tile",13233121,t),G=$e("dock",5785673,t),W=C.clone();W.color.set(3156017),W.roughness=.52;const ye=(d,f=1)=>new De({color:new Ce(d).multiplyScalar(f)}),le=ye(16757598,3),ce=ye(n?7663359:l?16732440:16757319,3.8),be=ye(591113),Be=new zs({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:Ve}),_e=new Ie({color:16772044,emissive:16755526,side:Ve,flatShading:!0}),Ue={value:new Ce(A)};function de(d,f="",m="add"){return new ie({uniforms:{t:y,H:M,loss:w,haze:Ue},transparent:m!=="solid",depthWrite:m==="solid",side:Ve,blending:m==="add"?Nt:Os,vertexShader:`uniform float t; varying vec2 v; varying vec3 p; varying float dist;
        void main(){v=uv;p=position; ${f}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist;
        ${ei}
        void main(){${d}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const Ke=de(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${n?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":o?`
    c+=vec3(.2,.3,.49)*(smoothstep(.53,.85,f)*.36+.07*f)*(.25+.75*max(0.,-d.z));`:`
    vec3 fire=${l?"vec3(1.,.092,.032)":"vec3(1.,.43,.14)"};
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));
    ${h?`vec3 offset=d-normalize(vec3(.18,.345,-1.));float r=length(offset),rim=max(0.,r-.104);
    float corona=exp(-rim*24.)*(.72+.35*n(offset.xy*26.+t*.04))+exp(-rim*130.)*1.25;
    c+=fire*corona*.92+vec3(1.,.9,.72)*exp(-abs(r-.105)*190.)*.85;
    c=mix(vec3(.008,.004,.009),c,smoothstep(.100,.106,r));`:""}`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");Ke.side=Ws,Ke.fog=!1,Ke.depthWrite=!1;const St=D(r,Ke,new ge(88,48,24));St.renderOrder=-10;const nt=de(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),Oe=de("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);");function Et(d,f,m,x){const g=new qt(16759912,13,9);v.push(g),g.position.set(f,m,x),d.add(g),D(d,Oe,new Y(6,6),f,m,x+.25)}function Xe(d,f,m,x,g,b,k=!1){const _=Array.from({length:f},()=>[(t()-.5)*m,t()*x,(t()-.5)*m]).flat(),F=new We().setAttribute("position",new Jt(_,3)),N=de(`vec2 a=gl_PointCoord-.5;${k?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${b},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${g.toFixed(3)}*(1.+.18*sin(p.z*18.)),${x.toFixed(2)});
      p.x+=${k?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${k?"96.":"19."}/length((modelViewMatrix*vec4(p,1.)).xyz),1.5,${k?"18.":"4."});`),J=new Re(F,N);return J.frustumCulled=!1,d.add(J),J}function Te(d,f,m,x,g){D(d,C,$t(g*.87,g,x,g<.4?10:16,.094),f,x/2,m);for(const b of Q){const k=oe(d,C,f,b<0?x:0,m,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],g<.4?12:18);k.scale.setScalar(g),b<0&&(k.rotation.x=B),D(d,E,new bt(g*1.14,g*.07,5,24),f,b<0?x-.57*g:.57*g,m).rotation.x=B/2}}function vs(d){const f=de(`float a=sin(v.x*3.14159)*sin(v.y*3.14159);
      gl_FragColor=vec4(1.,.88,.75,a*a*(.12+.46*n(vec2(v.x*3.,v.y*5.-t*1.1))));`,"p.x+=v.y*.116*sin(p.x*3.+v.y*8.-t*1.6);p.z+=v.y*.08*cos(t+v.y*7.);"),m=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];H(d,L,2.52,.105,1.24,0,.922,0),H(d,L,2.28,.15,1,0,.806,0),Z(d,C,3.35,.24,0,2.5,-1.7,B),Z(d,E,3.05,.07,0,2.5,-1.7,B),Z(d,le,2.97,.016,0,2.5,-1.7,B);for(let g=0;g<=90;g++){const b=g*B/90;D(d,g%10?E:le,new re(.013,.018,g%5?.15:.37,5),3.29*Le(b),2.5+3.29*O(b),-1.45).rotation.z=b-B/2}for(const g of Q){Te(d,g*3.35,-1.7,2.53,.28),D(d,nt,new Y(1.46,4.2,44,22),g*2.15,2.22,-1.36);for(const _ of Q)oe(d,L,g*1.02,0,_*.425,m,14);const b=g*.65;oe(d,X,b,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),D(d,be,new ht(.108,32),b,1.17,0).rotation.x=-B/2,Z(d,be,.115,.008,b,1.205,0,Ge-.23).rotation.x=B/2,Z(d,X,.064,.016,b+g*.118,1.086,0).scale.y=1.2,ee(d,be,.013,b+.034,1.201,.11),D(d,f,new Y(.24,.81,8,26),b,1.593,0);const k=j(d,g*1.54,0,-.22+g*.18,-g*1.12+.16);H(k,L,.66,.095,.62,0,.51,0),H(k,L,.69,.14,.08,0,1.38,-.3);for(const _ of Q)for(const F of Q)oe(k,L,.254*_,0,.245*F,m,12).scale.set(.64,.56,.64);for(let _=-3;_<=3;_++)oe(k,L,_*.094,.54,-.26,m,10).scale.set(.39,.92,.39)}oe(d,X,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const x=new Yt;x.moveTo(-.1,-.12),x.lineTo(-.1,.04),x.bezierCurveTo(-.18,.16,.18,.16,.1,.04),x.lineTo(.1,-.12),D(d,L,new Zt(x,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-B/2,ke(d,E,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),ee(d,E,.042,.4,1,.04).scale.set(1,.27,1.65),oe(d,E,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),ee(d,_e,.14,0,2.57,0),Et(d,0,2.41,0)}const Me=j(r);function fs(){const d=j(Me),f=E.clone(),m=X.clone(),x=new Ce(4547714),g=de(`vec2 q=v*7.;float mist=n(q*.52)+.26*n(q*7.+t*.08),drop=n(q*vec2(36.,12.)+vec2(0.,t*.11));
      vec3 sea=vec3(.025,.25,.35)+vec3(.28,.92,1.)*(caustic(q)*.58+drop*.17+v.y*.45);
      vec3 c=mix(sea,vec3(.76,.97,1.),smoothstep(.42,1.,mist+drop*.09));
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");D(d,g,new ht(1.82,80),0,2.08,0).scale.x=.63;for(const I of[1.82,1.91,2.02])Z(d,f,I,I===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let I=0;I<48;I++)ee(d,f,.039,1.204*Le(I*Ge/48),2.08+1.91*O(I*Ge/48),.091);for(const I of Q)ke(d,f,.078,[I*.98,1,0],[I*.88,.51,0],[I*1.15,.095,.23],[I*1.25,.182,.34],[I*1.16,.22,.33]),ee(d,f,.117,I*1.13,.088,.24).scale.z=1.45;oe(d,m,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]),ke(d,f,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),Ae(d);const b=de(`float fin=step(1.5,v.x); float mottling=n(v*vec2(9.,6.));
      vec3 c=mix(vec3(1.,.25,.055),vec3(1.,.87,.57),smoothstep(.56,.62,mottling));
      if(v.x>3.5)c=vec3(.015);gl_FragColor=vec4(c*(1.15+.35*p.y),(.91-fin*(.42+.17*sin(v.y*49.)))*(1.-loss));`,"p.z+=.16*pow(max(0.,.42-p.x),2.)*sin(t*3.2+p.x*5.+float(gl_InstanceID));p=(instanceMatrix*vec4(p,1.)).xyz;","alpha"),k=new q,_=new ge(1,20,12),F=_.attributes.position;for(let I=0;I<F.count;I++){const $=F.getX(I),we=.62+.38*O(2*$+.7);F.setXYZ(I,$*.46,F.getY(I)*.146*we,F.getZ(I)*.1*we)}_.computeVertexNormals(),D(k,b,_);for(const I of[-1,0,1]){const $=new Y(1,1,10,8),we=$.attributes.position,Pe=$.attributes.uv;for(let pe=0;pe<we.count;pe++){const me=Pe.getX(pe),Ze=2*Pe.getY(pe)-1;Pe.setX(pe,me+2),we.setXYZ(pe,-me*(.24+.17*Ze*Ze),(.03+.18*me)*Ze+.03*me,me*.021*O(Ze*13))}const Dt=D(k,b,$,I?.09:-.38,I?-.025:0,I*.074);if(Dt.rotation.x=I*1.18,I){Dt.scale.setScalar(.54);const pe=ee(k,b,.017,.32,.022,I*.064).geometry.attributes.uv;for(let me=0;me<pe.count;me++)pe.setX(me,4+pe.getX(me))}}Ae(k);const N=new It(k.children[0].geometry,b,28),J=new Fs;Me.add(N),N.frustumCulled=!1;const Ye=Xe(r,320,4,4,.21,"vec3(.33,.56,.78)*loss");Ye.position.copy(Me.position),p.push(I=>{Me.visible=w.value<1,Ye.visible=w.value>.01;for(const $ of[f,m])$.transparent=!0,$.opacity=1-w.value,$.color.copy($===f?E.color:X.color).lerp(x,w.value);if(Me.visible){for(let $=0;$<28;$++){const we=2.7+$%6*.66,Pe=$*2.4+I*.71/we;J.position.set(O(Pe)*we,1.24+$*7%13*.38+.28*Le(I*.63+$),Le(Pe)*we+1),J.rotation.set(0,Pe,.13*O($+I*.63),"YXZ"),J.scale.setScalar(.48+.107*($%6)),J.updateMatrix(),N.setMatrixAt($,J.matrix)}N.instanceMatrix.needsUpdate=!0}})}function gs(d){const f=new Ie({color:4219751,roughness:.88}),m=j(d,-.65,0,0,.24);H(m,L,1.31,.32,1.16,0,.32,0,.11),H(m,f,1.23,.26,1.13,0,.59,0,.12);const x=H(m,f,1.35,1.6,.32,0,1.27,-.47,.15);x.rotation.x=-.14;for(let g=-1;g<=1;g++)for(let b=0;b<3;b++)ee(m,f,.255,g*.39,.86+b*.37,-.35-b*.045).scale.set(.99,1,.54),g<1&&b<2&&ee(m,E,.035,g*.39+.195,1.04+b*.37,-.266-b*.045);for(const g of Q){const b=g*.651;for(const k of Q)oe(m,L,b*.82,0,k*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);ke(m,f,.166,[b,.63,.4],[b,.98,.46],[b,1.04,-.04],[b,1.75,-.13],[b*.87,1.94,-.48]),ke(m,E,.019,[b,.53,.555],[b,1.07,.6],[b,1.17,.071],[b,1.82,.019],[b*.85,2.06,-.43]),ee(m,f,.145,b,1,.12).scale.z=3.1,Z(m,E,.11,.015,b,1,.54)}H(d,L,1.1,.94,.87,.82,.52,0),H(d,L,1.24,.091,.97,.82,1,0);for(const g of[.24,.53,.82])H(d,E,1,.258,.04,.82,g,.445),H(d,L,.96,.223,.045,.82,g,.46),ee(d,E,.05,.82,g,.53);oe(d,E,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]),D(d,_e,$t(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[g,b]of[[.527,1.835],[.31,2.505]])Z(d,E,g,.016,.9,b,-.15).rotation.x=B/2;for(let g=0;g<19;g++)ee(d,E,.011,1.22,1.52+g*.019,0);ee(d,le,.024,1.22,1.5,0),Et(d,.9,1.8,-.15);for(const g of Q)Z(d,E,.079,.006,.67+g*.092,1.086,.329).rotation.x=-1.16,ke(d,E,.005,[.67+g*.17,1.09,.32],[.67+g*.16,1.06,.22],[.67-g*.09,1.059,.21]);ke(d,E,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]),oe(d,Be,1.18,1.05,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]),D(d,nt,new Y(4.5,4.2,68,24),0,2.17,-1),Xe(d,430,4,3.8,.11,"vec3(1.,.7,.28)")}const te=d=>O(d*.085)*3.4*Ne.smoothstep(d,2,14),ys=a?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:i?0:1.45,maxZ:46,curveFn:te};function Mt(d,f){return a&&ms(d)<=2.15&&f>=13.5?Math.min(2,(f-13.5)*2/11):i&&f<=12?Math.min(2,(12-f)/6):.12}function bs(d){const f=a?11:12;for(let x=0;x<16;x++){const g=f*(x+.5)/16,b=a?0:te(g),k=2-x/8,_=4.75+x*.045;H(d,W,_,k+.22,f/16,b,(k-.22)/2,g),H(d,E,_-.06,.043,.075,b,k-.013,g+f/32-.036);for(const F of Q)ee(d,le,.068,b+F*(_/2-.36),k,g).scale.y=.25,x%2===0&&Te(d,b+F*(_/2+.44),g,k*1.82+.42,.46)}H(d,W,5,2.2,2,0,.9,-1);for(const x of Q)H(d,C,.83,7,.96,x*1.85,5.49,0,.13),Te(j(d,0,2),x*1.86,.49,6.99,.23),H(d,E,.09,6.55,.14,1.43*x,5.22,.42);H(d,C,4.88,.75,1.18,0,8.85,0,.1),H(d,E,4.68,.083,1.19,0,8.59,0);const m=de(`vec2 q=v-.5;float ray=n(vec2(atan(q.y,q.x)*18.,t*.38));
      float a=max(0.,1.-length(q)*1.62);gl_FragColor=vec4(vec3(1.,.87,.66)*(2.+ray+a*5.+sin(t*.72)*.44),1.);`,"","solid");D(d,m,new Y(2.93,6.6),0,5.28,.19),D(d,de(`vec2 q=v-.5;float rays=n(vec2(atan(q.y,q.x)*22.,t*.32));
      gl_FragColor=vec4(1.,.91,.73,pow(max(0.,1.-2.*length(q)),2.)*(.65+rays));`),new Y(13,15),0,5,.82)}function Fe(d,f,m,x,g,b,k){S.push({id:d,label:f,cue:m,position:new se(x,Mt(x,g),g),lookAt:b,accentHex:k})}if(Fe("spawn","Arrival","Follow the inlay.",a?0:te(42),a?0:42,new se(0,i?4:2.6,a?-24:0),16764809),a||i||c==="pilgrimage_kitchen"){const d=a?24:i?-5.6:0,f=i?16:0;vs(j(u,d,i?0:.12,f,a?-B/2:i?.92:0)),Fe("kitchen","Kitchen","Two cups.",a?21.35:i?te(16)-1.5:te(3),a?0:i?16:3,new se(d,1.22,f),16758626)}if(a||i||c==="pilgrimage_mirror"){const d=i?5.6:0,f=a?-24:i?16:0;Me.position.set(d,i?0:.12,f),Me.rotation.y=i?-.76:0,fs(),Fe("mirror","Steamed Mirror","A patch of clear glass.",i?te(18):a?0:te(3),f+(i?2:3),new se(d,2,f),9629695)}if(a){gs(j(u,-24,.12,0,B/2)),Fe("bedside","Bedside","The lamp is still on.",-21.1,0,new se(-24,1.42,0),16768407),D(u,W,new re(8.5,8.65,.42,96),0,-.09,0);for(const d of[.64,.83,3.8,4,7.88,8.33])Z(u,d===.64?le:E,d,.027,0,.12,0).rotation.x=B/2;D(u,Oe,new Y(3,3),0,.141,0).rotation.x=-B/2;for(let d=0;d<16;d++){const f=j(u,0,.124,0,d*B/8),m=d%4?d%2?2.54:3.74:6.9;D(f,E,new dt(.29,m,4),0,0,m/2+.88).scale.set(1,1,.038),f.children[0].rotation.x=B/2}}(i||a)&&(bs(j(u,0,0,a?24.5:0,a?B:0)),Fe("threshold","Wake Threshold","The last step.",a?0:te(4),a?20.5:4,new se(0,4.52,a?24.5:0),16775390));for(const d of a?[0,B/2,B,-B/2]:[0]){const f=j(u,0,0,0,d),m=a?8:i?12:-2,x=a?d===0?13.5:26:46.5,g=Math.ceil((x-m)/.94),b=(x-m)/g,k=a?4.65:3.96;for(let _=0;_<g;_++){const F=m+(_+.5)*b,N=a?0:te(F),J=j(f,N,0,F),Ye=a?0:(te(F+b/2)-te(F-b/2))/b;J.matrix.makeShear(0,0,0,0,Ye,0).setPosition(N,0,F),J.matrixAutoUpdate=!1,H(J,o?G:C,k,.38,b-.017,0,a?-.076:-.07,0);for(const I of Q){const $=I*(k/2-.23);H(J,E,.036,.023,b,$,.12,0),_%4===0&&(ee(J,le,.075,$,.139,0).scale.y=.29),t()<.38&&(H(J,W,.46+t(),.43,.88,I*(k/2+.7+t()),-.24,0).rotation.z=t()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,a?4:3).forEach(([d,f,m],x)=>{const g=35-x*10,b=a?new se(4.5,1.8,-9).applyAxisAngle(new se(0,1,0),x*B/2):new se(te(g)+(x%2?-2:2),1.64,g);T.push({id:"echo-"+x,tag:d,title:f,whisper:m,position:b,radius:a?4.85:2.55});const k=j(r);k.position.copy(b),ee(k,Be,.18,0,0,0),ee(k,le,.05,0,0,0);for(const _ of Q)Z(k,E,.28+_*.038,.009).rotation.x=_*.69;Ae(k),p.push(_=>{k.rotation.y=_*.66+x,k.position.y=b.y+.09*O(_+x)})});const Pt=de(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),Ct=de(`float flicker=.71+.29*n(vec2(t*6.,floor(p.z)));
    gl_FragColor=vec4(1.,.51,.13,pow(sin(v.y*1.57),2.)*flicker*.18*exp(-dist*.056));`),lt=[];for(const d of a?[0,B/2,B,-B/2]:[0])for(let f=0;f<(a?3:10);f++)for(const m of Q){const x=a?11+f*7:f*6-7,g=m*(o?3.9:n?8:9.6)+(!a&&o?te(x):0),b=j(u,0,0,0,d);if(h){const k=10+3*O(f*1.7+m);Te(b,g,x,k,.85),H(b,C,2.52,1,4.7,g,k,x,.16).rotation.x=.12*m,H(b,E,2.58,.1,4.3,g,k-.51,x);const _=new se(g,0,x+2.6).applyAxisAngle(new se(0,1,0),d);lt.push([_.x,_.z])}if(h||l){const k=j(b,g*(l?1:1.55),0,x+1.6);k.rotation.z=m*(l?.52:.16)*O(f*7+m);const _=5+t()*12;D(k,W,new re(.96,1.34,3,5),0,.41,0),D(k,C,new re(.38,1,_,5),0,_/2+2.57,0),D(k,ce,new re(1,1,.085,5),0,2.54,0),ke(k,ce,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,_+2.57,.38])}else if(n){Te(b,g,x,8,.97);for(const k of Q)Te(b,g+.72*k,x+.58,7.7,.32);for(const[k,_,F]of[[C,.51,0],[E,.112,.44],[ce,.043,.6]]){const N=x+F;ke(b,k,_,[g,7.1,N],[g*.86,11.8,N],[g*.51,15.1,N],[0,17.92,N])}D(b,ce,new re(.044,.045,7.3,6),g-m*.98,3.8,x),D(b,Pt,new Y(6,23),m*4,8,x+1).rotation.z=m*.48}else{const k=j(b,g,0,x);if(k.rotation.z=m*(.045+t()*.125),D(k,G,new re(.19,.28,2.35,8),0,.58,0),Z(k,E,.217,.04,0,1.45,0).rotation.x=B/2,(f+(m>0?1:0))%2===0){oe(k,W,0,1.5,0,[[.184,0],[.1,.37],[.052,2.46],[.25,2.54],[.25,2.6]],10),D(k,Be,new re(.24,.17,.55,6),0,4.36,0),D(k,le,new re(.145,.104,.52,6),0,4.36,0),D(k,W,new dt(.38,.31,6),0,4.78,0);for(const N of Q)H(k,W,.033,.59,.05,N*.18,4.35,.105);D(k,Ct,new dt(2.28,4.3,28,1,!0),0,2.14,0),D(k,Oe,new Y(5,5),0,4.35,.25),D(b,Oe,new Y(6,6),g,.04,x).rotation.x=-B/2}const _=j(r,0,0,0,d),F=j(_,m*(9+t()*5),2+t()*5,x,t()-.5);for(const N of[-1,0,1])H(F,G,.1,3,.14,N,0,0),H(F,G,2.1,.1,.14,0,1.45*N,0);Ae(F),p.push(N=>{F.rotation.z=.14*O(f+N*.24),F.position.y=3+2*O(N*.26+x+m)}),D(b,W,new re(1.63,2.62,13+t()*31,6),m*(17+t()*11),6,x).rotation.z=t()*.28}}if(h){const d=Xe(r,6500,1,12,-2.61,"vec3(1.,.58,.16)"),f=d.geometry.attributes.position;for(let m=0;m<f.count;m++){const[x,g]=lt[m%lt.length];f.setXYZ(m,x+f.getX(m)*1.62,f.getY(m),g+f.getZ(m))}}if(n||l){const d=j(r,0,n?5.8:10,a?-40:-18);if(n){for(let f=0;f<16;f++){const m=j(d);m.rotation.z=f*Ge/16,Z(m,E,3.87,.11,0,4.49,0).scale.x=.39,Z(m,ce,3.66,.034,0,4.49,0).scale.x=.39,D(m,Be,new ht(3.66,32),0,4.49,0).scale.x=.39}for(const f of[1.73,7.7,8.52])Z(d,ce,f,.061);Ae(d),p.push(f=>{d.rotation.z=f*.021})}else{D(d,be,new ge(8.74,56,36)),be.fog=!1,Z(d,ce,8.89,.083);for(let f=0;f<4;f++){const m=j(d),x=11+f*2.15;for(let g=0;g<8;g++){const b=g*B/4;for(const[k,_,F]of[[W,.38,0],[E,.103,.42],[ce,.034,.59]])Z(m,k,x-F,_,0,0,0,.68).rotation.z=b;for(let k=0;k<8;k++){const _=b+.086*k;D(m,E,new re(.053,.054,k?.64:1.54,5),(x+.54)*Le(_),(x+.54)*O(_),0).rotation.z=_-B/2}}Ae(m),p.push(g=>m.rotation.set(.34+f*.29,.49*O(f*2.8+g*.05),g*(f%2?.054:-.043)+f))}}}Xe(r,o?11500:3100,a?59:71,o?11:16,o?-8:l?.88:.14,o?"vec3(.43,.64,.89)":l?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",o).position.z=a?0:18;const At=[];u.traverse(d=>{(d instanceof Re||d instanceof Vs)&&At.push(d)});for(const d of At)r.attach(d);Ae(u);let ct=!1,_t=0;function Tt(d){const f=M.value=Ne.clamp(d,0,1);Ue.value.setHex(A).lerp(new Ce(2374489),.78*(1-f)),P.color=Ue.value.getHex(),P.density=R*(1.45-.5*f),r.parent instanceof tt&&r.parent.fog instanceof os&&(r.parent.fog.color.copy(Ue.value),r.parent.fog.density=P.density),_e.emissive.setHex(8436970).lerp(new Ce(16751926),f),_e.emissiveIntensity=.33+1.5*f;for(const m of v)m.color.copy(_e.emissive),m.intensity=4+f*13}function Lt(d,f,m){const x=Math.max(0,d-_t);_t=d,w.value=m?Number(ct):Ne.clamp(w.value+(ct?1:-1)*x*.76,0,1),St.position.copy(f),m||(y.value+=x);for(const g of p)g(y.value)}function ws(){const d=new Set([C,W,E,L,G,X,ce,le,be,Be,_e,nt,Oe,Pt,Ct]);r.traverse(m=>{(m instanceof K||m instanceof Re)&&(m.geometry.dispose(),d.add(m.material)),m instanceof It&&m.dispose()});const f=new Set;for(const m of d)m instanceof Ie&&(m.map&&f.add(m.map),m.bumpMap&&f.add(m.bumpMap)),m.dispose();f.forEach(m=>m.dispose()),r.clear(),p.length=0}return Tt(.9),Lt(0,new se,!1),{root:r,landmarks:S,echoes:T,walkBounds:ys,fogConfig:P,getFloorElevation:Mt,setMirrorPruned(d){ct=d},setWarmth:Tt,update:Lt,dispose:ws}}const si=`
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ii=`
precision highp float;

uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uRain;       // 0..1 raindrop ring ripples (active in Liminal Nocturne)
uniform float uWarmth;     // 0..1
uniform vec3 uWaterTint;
uniform vec3 uWaterGlow;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying vec4 vProjected;
varying vec3 vWorldPos;

float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// Procedural expanding raindrop rings in world XZ coordinates
float rainRipples(vec2 xz, float t) {
  vec2 cell = floor(xz * 0.72);
  vec2 local = fract(xz * 0.72) - 0.5;
  float h = hash21(cell);
  float phase = fract(t * (0.45 + 0.35 * h) + h * 7.13);
  vec2 center = (vec2(hash21(cell + 3.1), hash21(cell + 9.7)) - 0.5) * 0.55;
  float dist = length(local - center);
  float radius = phase * 0.44;
  float ring = exp(-abs(dist - radius) * 42.0) * (1.0 - phase) * smoothstep(0.0, 0.08, phase);
  return ring * step(0.35, h);
}

void main() {
  vec2 p = vWorldPos.xz;
  vec3 toCam = cameraPosition - vWorldPos;
  float dist = length(toCam);
  vec3 viewDir = toCam / max(dist, 0.001);

  float t = uTime * 0.34;
  float nA = vnoise(p * vec2(1.35, 4.6) + vec2(t * 0.7, t * 0.9));
  float nB = vnoise(p * vec2(3.6, 13.5) - vec2(t * 0.9, t * 0.45) + nA * 0.8);
  float nC = vnoise(p * vec2(12.0, 38.0) + vec2(-t * 0.8, t * 1.1) + nB * 0.6);

  float rain = 0.0;
  if (uRain > 0.02) {
    rain = (rainRipples(p, uTime) + rainRipples(p * 1.45 + 17.3, uTime * 1.18)) * uRain;
  }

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

  // Exponential distance fog matching the 3D scene FogExp2
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
}
`,ai=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,oi=`
precision highp float;

varying vec2 vUv;

uniform sampler2D uFrame;
uniform float uTime;
uniform float uFilterMode;   // 0..5
uniform float uWarmth;       // 0..1 (from H% slider)
uniform float uApproach;     // 0..1 proximity bloom near a shrine
uniform float uBiomeMood;    // 0 = eclipse, 1 = cathedral, 2 = nocturne, 3 = meridian
uniform vec2 uResolution;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm3(vec2 p) {
  float v = 0.0;
  float a = 0.54;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.04 + vec2(9.1, 4.7);
    a *= 0.48;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  vec2 p = uv - 0.5;
  float r2 = dot(p, p);
  float distEdge = sqrt(r2);
  int mode = int(floor(uFilterMode + 0.5));

  // Subtle spatial UV warps for eerie glass / liminal breathing
  if (mode == 2) {
    // Submerged Glass: gentle slow aquatic refraction ripple
    float waveX = sin(uv.y * 13.0 + uTime * 0.72) * 0.0024 + sin(uv.y * 29.0 - uTime * 0.48) * 0.0010;
    float waveY = cos(uv.x * 11.0 + uTime * 0.58) * 0.0018;
    uv = clamp(uv + vec2(waveX, waveY) * (0.55 + distEdge * 1.4), 0.002, 0.998);
  } else if (mode == 5) {
    // Liminal Static: subtle peripheral breathing lens distortion
    float breath = sin(uTime * 0.45) * 0.004;
    uv = clamp(0.5 + p * (1.0 + r2 * (0.04 + breath)), 0.002, 0.998);
  }

  // Chromatic aberration dispersion scaled by filter mode & approach
  float caStrength = 0.0065 + 0.0045 * uApproach;
  if (mode == 1) caStrength = 0.0125 + 0.006 * uApproach;
  else if (mode == 2) caStrength = 0.0105;
  else if (mode == 4) caStrength = 0.011;
  else if (mode == 5) caStrength = 0.014 + 0.003 * sin(uTime * 1.7);

  vec2 shift = p * r2 * caStrength;
  vec3 col = vec3(
    texture2D(uFrame, clamp(uv + shift, 0.002, 0.998)).r,
    texture2D(uFrame, uv).g,
    texture2D(uFrame, clamp(uv - shift, 0.002, 0.998)).b
  );

  // Soft golden-angle 8-tap bloom halo
  vec3 halo = vec3(0.0);
  float dither = 6.28318 * fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float bloomThreshold = mode == 4 ? 0.52 : mode == 1 ? 0.58 : 0.68;
  float bloomRadius = mode == 1 ? 1.38 : mode == 4 ? 1.25 : 1.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 2.39996 + dither;
    vec2 off = vec2(cos(a) * 0.59, sin(a)) * (0.003 + 0.0032 * float(i)) * bloomRadius;
    halo += max(vec3(0.0), texture2D(uFrame, clamp(uv + off, 0.002, 0.998)).rgb - bloomThreshold);
  }
  float bloomGain = mode == 1 ? 0.030 : mode == 4 ? 0.032 : 0.019;
  col += halo * bloomGain;

  // Mode 1: Nocturne Halation — horizontal anamorphic warm streak + velvet abyssal shadow grade
  if (mode == 1) {
    vec3 streak = vec3(0.0);
    for (int s = -3; s <= 3; s++) {
      vec2 hOff = vec2(float(s) * 0.0095, 0.0);
      vec3 tap = texture2D(uFrame, clamp(uv + hOff, 0.002, 0.998)).rgb;
      streak += max(vec3(0.0), tap - 0.62) * (1.0 - abs(float(s)) * 0.19);
    }
    col += streak * vec3(0.032, 0.018, 0.010);
    float y = luma(col);
    col = mix(col, col * vec3(0.84, 0.91, 1.04) + vec3(0.004, 0.011, 0.022), 0.36 * (1.0 - smoothstep(0.15, 0.72, y)));
  }

  // Mode 2: Submerged Glass — caustic filaments, cyan depth absorption, dreamy peripheral ghost
  if (mode == 2) {
    float caustA = sin(uv.x * 24.0 + uTime * 0.55 + sin(uv.y * 16.0 - uTime * 0.4) * 1.4);
    float caustB = cos(uv.y * 21.0 - uTime * 0.45 + cos(uv.x * 18.0 + uTime * 0.32) * 1.3);
    float caust = pow(clamp(0.5 + 0.5 * caustA * caustB, 0.0, 1.0), 4.5);
    float y = luma(col);
    vec3 ghost = texture2D(uFrame, clamp(uv + p * 0.032, 0.002, 0.998)).rgb;
    col = mix(col, ghost, smoothstep(0.18, 0.62, distEdge) * 0.28);
    float warmMask = smoothstep(0.06, 0.44, col.r - col.b);
    vec3 tealGrade = col * vec3(0.62, 1.04, 1.18) + vec3(0.008, 0.048, 0.065) * y;
    col = mix(col, tealGrade, 0.68 * (1.0 - warmMask * 0.72));
    col += vec3(0.10, 0.32, 0.40) * caust * (0.14 + 0.22 * smoothstep(0.05, 0.6, y)) * (0.4 + distEdge);
  }

  // Mode 3: Memory Ash (H% Reactive) — Candidate-K contour filaments & living simplex ash over 3D!
  if (mode == 3) {
    float decay = pow(clamp((1.0 - uWarmth) / 0.88, 0.0, 1.0), 0.68);
    float eff = mix(0.24, 0.94, decay);
    vec2 px = vec2(1.8) / max(uResolution, vec2(640.0, 360.0));
    float cL = luma(texture2D(uFrame, clamp(uv + vec2(-px.x, 0.0), 0.002, 0.998)).rgb);
    float cR = luma(texture2D(uFrame, clamp(uv + vec2( px.x, 0.0), 0.002, 0.998)).rgb);
    float cT = luma(texture2D(uFrame, clamp(uv + vec2(0.0, -px.y), 0.002, 0.998)).rgb);
    float cB = luma(texture2D(uFrame, clamp(uv + vec2(0.0,  px.y), 0.002, 0.998)).rgb);
    float edgeMag = length(vec2(cR - cL, cB - cT));
    float y = luma(col);

    float warp = fbm3(uv * 6.5 + vec2(uTime * 0.12, -uTime * 0.09));
    float phase = y * (9.0 + 8.0 * eff) + warp * 2.1 + uTime * 0.20;
    float filament = pow(1.0 - abs(sin(phase * 3.14159265)), 5.5) * smoothstep(0.03, 0.24, edgeMag);

    float ashCloud = fbm3(uv * 14.0 + vec2(uTime * 0.16, -uTime * 0.22));
    float ashFine = hash21(floor(gl_FragCoord.xy) + vec2(fract(uTime * 14.0) * 113.0, fract(uTime * 9.7) * 79.0));
    vec3 abyssal = mix(vec3(0.025, 0.034, 0.056), vec3(0.24, 0.28, 0.36), smoothstep(0.06, 0.78, y));
    col = mix(col, abyssal, eff * 0.72);

    // Preserve glowing light sources while veiling peripheral midtones in velvety living ash
    float veilZone = smoothstep(0.14, 0.68, distEdge) * 0.60 + 0.40;
    vec3 ashVeil = vec3(0.032, 0.042, 0.064) + vec3(0.13, 0.16, 0.22) * (ashCloud * 0.78 + ashFine * 0.22);
    col = mix(col, ashVeil, clamp(eff * veilZone * 0.44 * (1.0 - smoothstep(0.48, 1.05, y)), 0.0, 0.68));

    vec3 filCol = mix(vec3(0.92, 0.76, 0.52), vec3(0.68, 0.85, 0.98), eff);
    col += filCol * filament * (0.42 + 0.74 * eff);
    col += vec3(0.28, 0.38, 0.50) * smoothstep(0.06, 0.32, edgeMag) * eff * 0.55;
    col += vec3(ashFine - 0.5) * (0.018 + 0.032 * eff);
  }

  // Mode 4: Solarized Eclipse — burnished obsidian & amber high-contrast chiaroscuro
  if (mode == 4) {
    float y = luma(col);
    float sCurve = smoothstep(0.02, 0.95, y);
    col = mix(col * vec3(0.82, 0.64, 0.52), col * vec3(1.22, 0.92, 0.62), sCurve);
    col += vec3(0.045, 0.014, 0.005) * (1.0 - smoothstep(0.0, 0.32, y));
    float flutter = 1.0 + 0.018 * sin(uTime * 11.3) * sin(uTime * 3.7);
    col *= flutter;
  }

  // Mode 5: Liminal Static — cold slate/sodium stock, peripheral scan-bleed & ghost trails
  if (mode == 5) {
    float y = luma(col);
    vec3 coldStock = mix(vec3(0.02, 0.032, 0.048), vec3(0.76, 0.84, 0.90), clamp(y * 1.15, 0.0, 1.0));
    float warmLamp = smoothstep(0.08, 0.42, col.r - col.b);
    col = mix(coldStock, col * vec3(1.12, 0.92, 0.72), warmLamp * 0.85 + 0.25);

    // Subtle double-exposure horizontal ghost echo toward screen edges
    vec3 ghostL = texture2D(uFrame, clamp(uv + vec2(0.012, 0.002), 0.002, 0.998)).rgb;
    col = mix(col, max(col, ghostL * 0.82), smoothstep(0.22, 0.65, distEdge) * 0.34);

    // Fine whisper-thin analog scanline drift near edges
    float scan = sin(gl_FragCoord.y * 1.55 + uTime * 2.2) * 0.5 + 0.5;
    col *= 1.0 - scan * (0.04 + 0.08 * smoothstep(0.18, 0.62, distEdge));
  }

  // Subtle global warmth chill when H% is lowered outside Memory Ash mode
  if (mode != 3 && uWarmth < 0.85) {
    float chill = smoothstep(0.85, 0.15, uWarmth);
    float y = luma(col);
    col = mix(col, vec3(y * 0.78, y * 0.88, y * 1.02), chill * 0.38);
  }

  // Subtle biome color accent harmony
  if (uBiomeMood > 2.5 && mode == 0) {
    float y = luma(col);
    col = col * vec3(1.08, 0.82, 0.72) + vec3(0.035, 0.008, 0.016) * y;
  }

  // Vignette & gentle shrine-approach radiance (never washes out close-up shadows)
  float vigStrength = mode == 1 || mode == 5 ? 0.88 : mode == 4 ? 0.84 : 0.70;
  col *= 1.0 - smoothstep(0.10, 0.64, r2) * vigStrength;
  col *= 1.0 + 0.11 * uApproach * uApproach;

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>

  // Animated 18fps photographic film grain
  float grain = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)) + floor(uTime * 18.0) * 0.073));
  float grainAmt = mode == 5 ? 0.056 : mode == 1 ? 0.042 : mode == 3 ? 0.026 : 0.032;
  gl_FragColor.rgb += (grain - 0.5) * grainAmt;
}
`,Gt={filmic_clean:0,nocturne_halation:1,submerged_glass:2,memory_ash:3,solarized_eclipse:4,liminal_static:5},ri={eclipse_ruins:0,drowned_cathedral:1,liminal_nocturne:2,last_meridian:3};function fe(c,e,s){return Math.max(e,Math.min(s,c))}class ni{container;callbacks;renderer;scene=new tt;camera=new wt(58,16/9,.06,360);sun=new Qe(16760694,3.2);hemi=new ts(16047553,3877930,.72);fog=new os(1774872,.022);water;waterMat;postTarget;postScene=new tt;postCam=new Ns(-1,1,1,-1,0,1);postMat;rig=null;currentLayout="open_hub";filterId="nocturne_halation";warmth01=.9;mirrorPruned=!1;reducedMotion=!1;posX=0;posZ=0;yaw=0;pitch=.04;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=e=>this.handleKeyDown(e);onKeyUpBound=e=>this.handleKeyUp(e);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1};constructor(e,s={}){this.container=e,this.callbacks=s,this.renderer=new Qt({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=es,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",this.renderer.domElement.style.cursor="grab",this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi),this.water=new rt(new Y(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uWaterTint:{value:new Ee(.44,.56,.66)},uWaterGlow:{value:new Ee(.014,.024,.036)},uFogColor:{value:new Ee(1774872)},uFogDensity:{value:.022}},vertexShader:si,fragmentShader:ii}}),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water),this.postTarget=new ss(1280,720,{type:is,samples:2}),this.postMat=new ie({uniforms:{uFrame:{value:this.postTarget.texture},uTime:{value:0},uFilterMode:{value:Gt[this.filterId]},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uResolution:{value:new as(1280,720)}},vertexShader:ai,fragmentShader:oi,depthTest:!1,depthWrite:!1});const t=new Y(2,2);this.postScene.add(new K(t,this.postMat)),this.bindEvents(),this.resize()}loadScene(e,s,t=!1){const a=this.rig!==null&&this.currentLayout===e,i=this.posX,n=this.posZ,o=this.yaw,l=this.pitch;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=e;const h=ti(e,s);this.rig=h,this.scene.add(h.root);const r=h.fogConfig;this.fog.color.setHex(r.color),this.fog.density=r.density,this.scene.background=new Ee(r.background),this.sun.color.setHex(r.sunColor),this.sun.intensity=r.sunIntensity,this.sun.position.set(r.sunPosition[0],r.sunPosition[1],r.sunPosition[2]),this.hemi.color.setHex(r.hemiSky),this.hemi.groundColor.setHex(r.hemiGround),this.hemi.intensity=r.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(r.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(r.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(r.color),this.waterMat.uniforms.uFogDensity.value=r.density,this.waterMat.uniforms.uRain.value=s==="liminal_nocturne"?1:0,this.postMat.uniforms.uBiomeMood.value=ri[s],h.setWarmth(this.warmth01),h.setMirrorPruned(this.mirrorPruned),this.echoCooldowns.clear(),t&&a?(this.posX=i,this.posZ=n,this.yaw=o,this.pitch=l):this.resetPosition()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const e=this.rig?.landmarks.find(s=>s.id==="spawn")??this.rig?.landmarks[0];e?this.teleportToPoint(e):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04)}teleportTo(e){const s=this.rig?.landmarks.find(t=>t.id===e);s&&this.teleportToPoint(s)}teleportToPoint(e){this.posX=e.position.x,this.posZ=e.position.z;const s=e.lookAt.x-e.position.x,t=e.lookAt.z-e.position.z;this.yaw=Math.atan2(-s,-t);const a=Math.max(.5,Math.hypot(s,t)),i=e.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=fe(Math.atan2(i,a),-.45,.45)}setFilter(e){this.filterId=e,this.postMat.uniforms.uFilterMode.value=Gt[e]}setWarmth(e){this.warmth01=fe(e/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.rig?.setWarmth(this.warmth01)}setMirrorPruned(e){this.mirrorPruned=e,this.rig?.setMirrorPruned(e)}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.keys.clear(),this.dragging=!1))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),t=Math.min(window.devicePixelRatio||1,1.75);this.renderer.setPixelRatio(t),this.renderer.setSize(e,s,!1),this.camera.aspect=e/s,this.camera.updateProjectionMatrix();const a=Math.min(1800,Math.round(e*t)),i=Math.min(1080,Math.round(s*t));this.postTarget.setSize(a,i),this.postMat.uniforms.uResolution.value.set(a,i)}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.dragging||!this.active)return;const s=e.clientX-this.dragLastX,t=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.yaw-=s*.0042,this.pitch=fe(this.pitch-t*.0032,-.95,1.05)}handleKeyDown(e){if(!this.active||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const s=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(s)&&this.keys.add(s)}handleKeyUp(e){this.keys.delete(e.key.toLowerCase())}stepWalker(e){const s=(...u)=>u.some(p=>this.keys.has(p))?1:0,t=s("arrowleft")-s("arrowright");this.yaw+=t*e*1.48;const a=s("w","arrowup")-s("s","arrowdown"),i=s("d")-s("a");if(a===0&&i===0)return;const n=Math.hypot(a,i),o=(s("shift")?7.6:4.2)*e/n,l=this.posX+(i*Math.cos(this.yaw)-a*Math.sin(this.yaw))*o,h=this.posZ+(-i*Math.sin(this.yaw)-a*Math.cos(this.yaw))*o,r=this.clampWalkPosition(l,h);this.stride+=Math.hypot(r.x-this.posX,r.z-this.posZ),this.posX=r.x,this.posZ=r.z}clampWalkPosition(e,s){const t=this.rig?.walkBounds;if(!t)return{x:e,z:s};if(t.kind==="corridor"){const w=fe(s,t.minZ,t.maxZ),S=t.curveFn(w);return{x:fe(e,S-t.halfWidth,S+t.halfWidth),z:w}}const a=Math.hypot(e,s);if(a<=t.plazaRadius)return{x:e,z:s};const i=Math.abs(e)<=t.armHalfWidth&&Math.abs(s)<=t.maxRadius,n=Math.abs(s)<=t.armHalfWidth&&Math.abs(e)<=t.maxRadius;if(i||n)return{x:e,z:s};const o=e/Math.max(a,.001)*t.plazaRadius,l=s/Math.max(a,.001)*t.plazaRadius,h=Math.hypot(e-o,s-l),r=fe(e,-t.armHalfWidth,t.armHalfWidth),u=fe(s,-t.maxRadius,t.maxRadius),p=Math.hypot(e-r,s-u),v=fe(e,-t.maxRadius,t.maxRadius),y=fe(s,-t.armHalfWidth,t.armHalfWidth),M=Math.hypot(e-v,s-y);return h<=p&&h<=M?{x:o,z:l}:p<=M?{x:r,z:u}:{x:v,z:y}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const e=this.camera.position;for(const i of this.rig.echoes)if(Math.hypot(e.x-i.position.x,e.z-i.position.z)<=i.radius){const o=this.echoCooldowns.get(i.id)??-99;this.elapsed-o>9&&(this.echoCooldowns.set(i.id,this.elapsed),this.callbacks.onEchoTriggered?.(i))}let s=null,t=1/0;for(const i of this.rig.landmarks){if(i.id==="spawn"||i.id==="mirror"&&this.mirrorPruned)continue;const n=Math.hypot(e.x-i.lookAt.x,e.z-i.lookAt.z);n<t&&(t=n,s=i)}const a=s&&t<6.5?s.id:null;return a!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=a,this.callbacks.onLandmarkProximity?.(a?s:null,t)),s?fe((6.8-t)/4.2,0,1):0}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=s,this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(s);const t=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,a=this.reducedMotion?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,t+1.66+a,this.posZ),this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ");const i=this.checkEchoesAndLandmarks();this.rig?.update(this.elapsed,this.camera.position,this.reducedMotion),this.waterMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uApproach.value=i,this.renderer.setRenderTarget(this.postTarget),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam)};dispose(){this.disposed=!0,this.setActive(!1);const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.water.geometry.dispose(),this.waterMat.dispose(),this.water.dispose(),this.postTarget.dispose(),this.postMat.dispose(),this.renderer.dispose(),e.remove()}}const V=Math.PI*2;class li{container;canvas;ctx;motes;smacsImg=new Image;kind="none";warmth01=.9;voiceLevel=0;lockProgress=.64;width=1280;height=720;dpr=1;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();constructor(e){this.container=e,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",this.canvas.style.pointerEvents="none",this.container.appendChild(this.canvas);const s=this.canvas.getContext("2d");if(!s)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=s,this.smacsImg.src=ks;let t=14197;const a=()=>(t=1664525*t+1013904223>>>0,t/4294967296);this.motes=Array.from({length:84},()=>({x:a(),phase:a(),speed:.45+a()*.65,size:.7+Math.pow(a(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),this.resize()}setKind(e){this.kind=e,this.canvas.style.display=e==="none"?"none":"block",this.setActive(e!=="none")}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setVoiceLevel(e){this.voiceLevel=Math.max(0,Math.min(1,e))}setLockProgress(e){this.lockProgress=Math.max(0,Math.min(1,e))}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),t=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=s,this.dpr=t,this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(s*t)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const s=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=s;const t=this.ctx,a=this.width,i=this.height;switch(t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,a,i),this.kind){case"dream_motes_warm":this.drawDreamMotes(t,a,i,!1);break;case"dream_motes_halo":this.drawDreamMotes(t,a,i,!0);break;case"living_signal":this.drawLivingSignal(t,a,i);break;case"sky_zeiss":case"sky_solar_brass":case"sky_survey_grid":case"sky_spectral_drift":this.drawSkyReticle(t,a,i,this.kind);break;case"instrument_zeiss":case"instrument_solar_brass":case"instrument_survey_grid":this.drawInstrumentPlate(t,a,i,this.kind);break}};drawDreamMotes(e,s,t,a){const i=this.elapsed,n=this.warmth01;if(a){const o=.08+this.voiceLevel*.11,l=s*.34,h=t*.48,r=e.createRadialGradient(l,h,t*.08,l,h,t*.56);r.addColorStop(0,n>.45?`rgba(244, 186, 112, ${o.toFixed(3)})`:`rgba(136, 198, 232, ${o.toFixed(3)})`),r.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.globalCompositeOperation="screen",e.fillStyle=r,e.fillRect(0,0,s*.72,t),e.restore()}e.save(),e.globalCompositeOperation="lighter",e.fillStyle=n>.45?"#ffd089":"#a8d6f0";for(const o of this.motes){const l=(o.phase+i*o.speed*.055)%1,h=o.x*s*.64+Math.sin(l*7+o.phase*18)*14,r=(1-l)*t*.96,u=1-Math.max(0,(h/s-.5)/.16);e.globalAlpha=Math.sin(l*Math.PI)*.34*Math.max(0,u),e.fillRect(h,r,o.size,o.size)}e.strokeStyle=n>.45?"#ffe3b8":"#b8d8eb",e.lineWidth=6;for(const[o,l]of[[s*.25,t*.63],[s*.4,t*.66]])for(let h=0;h<14;h++){const r=(i*.19+h/14)%1,u=o-r*28+Math.sin(r*9+i*1.05+o)*r*18,p=l-r*115;e.globalAlpha=.032*Math.sin(r*Math.PI)*(.4+.6*n),e.beginPath(),e.ellipse(u,p,4+r*12,16,.35*Math.sin(i+r*8),0,V),e.stroke()}e.restore()}drawLivingSignal(e,s,t){const a=this.elapsed*.42,i=s*.34,n=t*.5,o=Math.min(s*.62,t*.88)/1e3;e.fillStyle="#090a0f",e.fillRect(0,0,s,t),e.save(),e.translate(i,n),e.scale(o,o),e.globalCompositeOperation="lighter";const l="#ff9d56",h="#76d8e8",r=e.createRadialGradient(0,0,0,0,0,460);r.addColorStop(0,this.warmth01>.45?"rgba(255,155,82,0.16)":"rgba(118,216,232,0.16)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=r,e.fillRect(-480,-480,960,960);for(let u=0;u<72;u++){const p=u/71,v=u%2?1:-1;e.beginPath();for(let y=0;y<=160;y++){const M=y*V/160,w=M+a+p*4,S=Math.sin(w*2)*Math.cos(3*M-a),T=v*(98+p*105)+Math.sin(M)*145+S*(52+this.voiceLevel*28),A=Math.cos(M)*224+108*Math.sin(w)-62*p;y===0?e.moveTo(T,A):e.lineTo(T,A)}e.strokeStyle=v>0?h:l,e.globalAlpha=u%8===0?.56:.24,e.lineWidth=u%8===0?1.4:.9,e.stroke()}for(const[u,p]of[[-156,l],[156,h]]){const v=e.createRadialGradient(u,0,0,u,0,82);v.addColorStop(0,"#fffce8"),v.addColorStop(.24,p+"99"),v.addColorStop(1,p+"00"),e.globalAlpha=.85,e.fillStyle=v,e.fillRect(u-82,-82,164,164)}e.restore()}drawSkyReticle(e,s,t,a){const i=s*.5,n=t*.5,o=Math.min(s,t)*.38,l=this.elapsed,h=e.createRadialGradient(i,n,o*.65,i,n,Math.hypot(s,t)*.56);if(h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,a==="sky_solar_brass"?"rgba(14,8,3,0.62)":"rgba(2,6,14,0.58)"),e.fillStyle=h,e.fillRect(0,0,s,t),e.save(),e.translate(i,n),a==="sky_zeiss")e.strokeStyle="rgba(186, 218, 242, 0.28)",e.lineWidth=1,e.beginPath(),e.arc(0,0,o*.55,0,V),e.stroke(),e.setLineDash([2,8]),e.beginPath(),e.arc(0,0,o*.78,0,V),e.stroke(),e.setLineDash([]),e.fillStyle="#ebb062",e.beginPath(),e.arc(0,0,2.2,0,V),e.fill();else if(a==="sky_solar_brass"){e.strokeStyle="rgba(255, 222, 172, 0.42)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,o,0,V),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.25)",e.beginPath(),e.arc(0,0,o*1.07,0,V),e.stroke(),e.fillStyle="#ffdfae";for(let r=0;r<180;r++){const u=r/180*V,p=r%15===0,v=r%5===0,y=p?15:v?9:4.5;e.globalAlpha=p?.85:v?.52:.24,e.save(),e.rotate(u),e.fillRect(-.7,-o*1.01-y,p?1.6:1,y),e.restore()}e.globalAlpha=.88,e.strokeStyle="#f4b770",e.lineWidth=2.4;for(let r=0;r<4;r++)e.save(),e.rotate(r*V/4),e.beginPath(),e.moveTo(0,-o*.94),e.lineTo(0,-o*1.12),e.stroke(),e.restore()}else if(a==="sky_survey_grid"){e.strokeStyle="rgba(130, 240, 255, 0.34)",e.lineWidth=1.2,e.beginPath(),e.arc(0,0,o,0,V),e.stroke(),e.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(164, 244, 255, 0.72)",e.textAlign="center",e.textBaseline="middle";for(let r=0;r<12;r++){const u=r*V/12;e.fillText(String(r*30).padStart(3,"0"),Math.sin(u)*(o*1.11),-Math.cos(u)*(o*1.11))}e.strokeStyle="rgba(130, 240, 255, 0.55)",e.lineWidth=3;for(let r=0;r<4;r++)e.save(),e.rotate(r*V/4),e.beginPath(),e.arc(0,0,o*.97,.1,.36),e.stroke(),e.restore()}else if(a==="sky_spectral_drift"){e.globalCompositeOperation="lighter";for(const[r,u]of[[-1,"#4ce9ff"],[1,"#ff6485"]]){e.strokeStyle=u,e.lineWidth=1.4;for(let p=0;p<3;p++){e.globalAlpha=.44-p*.11,e.beginPath();for(let v=0;v<=180;v++){const y=v/180*V,M=5*Math.sin(5*y+l*.45+r)+3*Math.sin(11*y-l*.35+p),w=o*1.02+p*6+M,S=Math.cos(y)*w+r*6,T=Math.sin(y)*w;v===0?e.moveTo(S,T):e.lineTo(S,T)}e.closePath(),e.stroke()}}}e.restore()}drawInstrumentPlate(e,s,t,a){const i=s*.62,n=t*.5,o=Math.min(s*.32,t*.4),l=this.elapsed;if(e.fillStyle="#04070d",e.fillRect(0,0,s,t),e.save(),e.translate(i,n),e.save(),a==="instrument_survey_grid"){const r=o*.91;e.beginPath(),e.moveTo(-r,-o),e.lineTo(r,-o),e.lineTo(o,-r),e.lineTo(o,r),e.lineTo(r,o),e.lineTo(-r,o),e.lineTo(-o,r),e.lineTo(-o,-r),e.closePath()}else e.beginPath(),e.arc(0,0,o,0,V);if(e.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&e.drawImage(this.smacsImg,-o*1.08,-o*1.08,o*2.16,o*2.16),e.strokeStyle=a==="instrument_survey_grid"?"rgba(130, 240, 255, 0.55)":"rgba(244, 196, 128, 0.52)",e.lineWidth=1.6,e.beginPath(),e.arc(0,0,o*.72,0,V),e.stroke(),e.beginPath(),e.arc(0,0,o*.42,0,V),e.stroke(),a==="instrument_survey_grid"){e.strokeStyle="rgba(130, 244, 255, 0.16)",e.lineWidth=1;const r=o*.25;for(let u=-o;u<=o;u+=r)e.beginPath(),e.moveTo(u,-o),e.lineTo(u,o),e.moveTo(-o,u),e.lineTo(o,u),e.stroke();e.fillStyle="rgba(146, 255, 255, 0.08)",e.fillRect(-o,l*.16%1*o*2-o,o*2,5)}const h=e.createRadialGradient(0,0,o*.62,0,0,o*1.02);if(h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(2,6,12,0.78)"),e.fillStyle=h,e.fillRect(-o,-o,o*2,o*2),e.restore(),a==="instrument_zeiss")e.strokeStyle="rgba(200, 224, 244, 0.42)",e.lineWidth=1.1,e.beginPath(),e.arc(0,0,o*1.03,0,V),e.stroke(),e.strokeStyle="rgba(235, 176, 98, 0.78)",e.lineWidth=2.2,e.setLineDash([42,16,10,18]),e.save(),e.rotate(l*.06),e.beginPath(),e.arc(0,0,o*1.08,0,V),e.stroke(),e.restore(),e.setLineDash([]);else if(a==="instrument_solar_brass"){e.strokeStyle="rgba(255, 226, 184, 0.56)",e.lineWidth=1.6,e.beginPath(),e.arc(0,0,o*1.02,0,V),e.stroke(),e.strokeStyle="rgba(255, 218, 172, 0.28)",e.beginPath(),e.arc(0,0,o*1.11,0,V),e.stroke(),e.fillStyle="#ffeacb";for(let r=0;r<180;r++)e.save(),e.rotate(r/180*V),e.globalAlpha=r%15===0?.92:r%5===0?.58:.26,e.fillRect(-.8,o*1.03,r%15===0?1.8:1.1,r%15===0?18:r%5===0?10:5),e.restore();e.globalAlpha=1,e.strokeStyle="#ffbe70",e.lineWidth=4,e.beginPath(),e.arc(0,0,o*1.11,-Math.PI/2,-Math.PI/2+V*this.lockProgress),e.stroke()}else{const r=o*.91;e.strokeStyle="#7be6ff",e.lineWidth=2,e.beginPath(),e.moveTo(-r,-o),e.lineTo(r,-o),e.lineTo(o,-r),e.lineTo(o,r),e.lineTo(r,o),e.lineTo(-r,o),e.lineTo(-o,r),e.lineTo(-o,-r),e.closePath(),e.stroke(),e.strokeStyle="rgba(130, 232, 255, 0.5)",e.lineWidth=1;for(let u=0;u<4;u++){e.save(),e.rotate(u*V/4);for(let p=-8;p<=8;p++){const v=p%4===0?16:p%2===0?9:5;e.beginPath(),e.moveTo(p*(o*.1),-o-4),e.lineTo(p*(o*.1),-o-4-v),e.stroke()}e.restore()}e.strokeStyle="rgba(130, 232, 255, 0.6)",e.strokeRect(-o*.8,o+26,o*1.6,5),e.fillStyle="#99fbea",e.fillRect(-o*.8,o+26,o*1.6*this.lockProgress,5)}e.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}const ci={phantom_spouse:{speaker:"ACROSS THE TABLE",subtitle:"SUNDAY KITCHEN · SHIFT 1 MEMORY",lines:["You’re up early. Did they move the appointment? I thought it was Friday.","I left your shirt on the back of the chair. Still warm from the iron, if you hurry."],askChoices:["“What else is on the list for today?”","“Did it rain last night?”"],forwardChoices:["“It’s today. This morning. I didn’t want to wake you.”","“Still Friday in here, then. I’ll take it.”"],pruneChoice:"Release this room permanently · −18% Max Warmth"},phantom_upload_witness:{speaker:"INTAKE ASSISTANT",subtitle:"UPLOAD CLINIC · CALIBRATION DESK",lines:["Easy. Don’t sit up yet. Let your eyes adjust to the fluorescent strip.","We’ll run one warm-to-cold warmth check across the glass before we seal the session."],askChoices:["“How many copies are already out there?”","“Does the original remember this room?”"],forwardChoices:["“I’m steady. Start the calibration sweep.”"]},phantom_younger_self:{speaker:"IN THE GLASS",subtitle:"STEAMED BATHROOM MIRROR · AGE 22",lines:["The hot tap still knocks twice before it clears. You keep forgetting to tighten the watch strap.","Wipe the center once—not the whole mirror. Never clears the eyes anyway."],askChoices:["“Why are we keeping the old watch?”"],forwardChoices:["“Leave the steam on the glass. I remember enough.”"],pruneChoice:"Let the mirror go · −18% Max Warmth"}};function Vt(c=28){return`<div class="vs-wave-bars" aria-hidden="true">${Array.from({length:c},(e,s)=>`<i style="--bar-h:${18+Math.round(Math.abs(Math.sin(s*.65))*74)}%;--bar-delay:${s*45%900}ms"></i>`).join("")}</div>`}function di(c){const{stageId:e,variant:s,humanityPct:t,personaId:a,voicePulse:i}=c;if(e==="title")return s==="0"?`
        <div class="vs-title-original">
          <div class="vs-orig-eyebrow">DEEP SPACE SURVEY · WATCH #1419</div>
          <h1 class="vs-orig-heading">INSTANCE-1419</h1>
          <div class="vs-orig-cta">OPEN APERTURE</div>
          <div class="vs-orig-sub">NEW RUN &nbsp; · &nbsp; SETTINGS</div>
        </div>
      `:s==="c"?`
        <div class="vs-title-afterlight is-hybrid">
          <div class="vs-seal-crest">
            <span class="vs-crest-line"></span>
            <span class="vs-crest-eye"></span>
            <span class="vs-crest-line"></span>
          </div>
          ${Ft()}
          <div class="vs-hybrid-sub">10.0 LY SURVEY NET &nbsp; · &nbsp; ZEISS APERTURE ONLINE</div>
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
        ${Ft()}
        <div class="vs-al-menu">
          <div class="vs-al-item is-active">BEGIN SHIFT</div>
          <div class="vs-al-item">CHAPTERS</div>
          <div class="vs-al-item">OPTIONS</div>
        </div>
      </div>
    `;if(e==="overseer_wakeup")return`
      <aside class="vs-dialogue-ribbon ${s==="a"||s==="b"?"is-brass":"is-zeiss"} ${i?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">OVERSEER · SHIP CHANNEL</span>
            <span class="vs-sub-tag">COLD START BRIEFING · ORIGINAL LAYOUT A</span>
          </div>
          ${Vt(22)}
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
      <aside class="vs-dialogue-ribbon is-comms ${s!=="0"?"is-brass":"is-orig-comms"} ${i?"is-pulsing":""}">
        <div class="vs-ribbon-head">
          <div class="vs-speaker-meta">
            <span class="vs-eyebrow-tag">PROBE 1420 · OTHER ME</span>
            <span class="vs-sub-tag">14 LIGHT-MIN · 14m LAG</span>
          </div>
          ${Vt(24)}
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
    `;if(e==="dialogue_dream"){const n=ci[a],o=s==="a"?"is-brass":s==="b"?"is-editorial-halo":s==="c"?"is-brass":"is-orig-dream",l=t>=65?"WARM MEMORY":t>=45?"COOLING MEMORY":"FADING ASH";return`
      <div class="vs-dream-left-caption">${n.subtitle}</div>
      <aside class="vs-dialogue-ribbon ${o} ${i?"is-pulsing":""}">
        <div class="vs-warmth-bar-row">
          <span>${l}</span>
          <span class="vs-warmth-val">${t}%</span>
        </div>
        <div class="vs-warmth-track"><i style="width:${t}%"></i></div>

        <div class="vs-dialogue-feed">
          <div class="vs-entry is-history">
            <div class="vs-entry-speaker">${n.speaker}</div>
            <p>“${n.lines[0]}”</p>
          </div>
          <div class="vs-entry is-current">
            <div class="vs-entry-speaker">${n.speaker}</div>
            <p>“${n.lines[1]}”</p>
          </div>
        </div>

        <div class="vs-choices">
          ${n.askChoices.map(h=>`<div class="vs-choice is-ask"><span class="vs-c-tag">? ASK</span><span>${h}</span></div>`).join("")}
          ${n.forwardChoices.map((h,r)=>`<div class="vs-choice is-forward"><span class="vs-c-num">0${r+1}.</span><span>${h}</span></div>`).join("")}
          ${n.pruneChoice?`<div class="vs-choice is-prune"><span class="vs-c-tag">✕ HOLD</span><span>${n.pruneChoice}</span></div>`:""}
        </div>
      </aside>
    `}return e==="sky_optics"?`
      <div class="vs-sky-hud ${s==="a"?"is-brass":s==="b"?"is-cyan":s==="c"?"is-spectral":"is-zeiss"}">
        <div class="vs-sky-readout">
          <span class="vs-sky-code">LNS-04 · CLUSTER J1419-A</span>
          <span class="vs-sky-coords">RA 07h 23m · DEC −73° 27′ · NEAR-IR 1420 nm</span>
        </div>
        <div class="vs-sky-hint">DRAG SKY TO SLEW · SCROLL TO ZOOM</div>
      </div>
    `:e==="hibernation_instruments"?s==="c"?`
        <div class="vs-hibernation-card">
          <div class="vs-eyebrow-tag">SHIFT 01 &nbsp; / &nbsp; COMPLETE</div>
          <h2>Hibernation</h2>
          <div class="vs-hib-sub">5.0 YEARS &nbsp; · &nbsp; ${t}% WARMTH</div>
          <p>Both rooms stayed. Two mirrors recorded the same straight break across the deep field.</p>
          <div class="vs-al-item is-active">BEGIN SHIFT 02 &nbsp; →</div>
        </div>
      `:`
      <div class="vs-inst-left-brief ${s==="b"?"is-cyan":"is-brass"}">
        <div class="vs-eyebrow-tag">03 &nbsp; / &nbsp; LNS-04</div>
        <h2>Cluster J1419-A</h2>
        <div class="vs-inst-sub">${s==="0"?"ZEISS IRIS STAGE (ORIGINAL)":s==="a"?"SOLAR BRASS · PERIMETER PROGRESS RING":"SURVEY GRID · CHAMFERED OCTAGON"}</div>
        <p>Rotate the concentric lensing plates in near-infrared until the anomaly seam aligns cleanly across the field.</p>
        <div class="vs-inst-status">● 01 / 02 PLATES LOCKED · 64% ALIGNMENT</div>
      </div>
    `:""}const hi={phantom_spouse:["base","lean","mug","window"],phantom_upload_witness:["base","lean","cup","listen"],phantom_younger_self:["base","wipe","sink","watch"]};class ui{host;root;mountOptics;mountDreamCanvas;mountDreamCloud;mountWakeup2D;mountCosmic;mountWalk;mountOverlayFx;stageOverlay;dockEl;restoreHudBtn;infoCardEl;controlsRailEl;walkHintEl;echoToastEl;landmarkBadgeEl;modalBackdropEl;optics=null;dreamCanvas=null;dreamCloud=null;wakeup2D=null;cosmic=null;walkEngine=null;overlayFx;storeData;stageId="title";variant="a";filterId="nocturne_halation";overseerPhase="point_bloom";humanityPct=90;voicePulse=!0;mirrorPruned=!1;personaId="phantom_spouse";postureKey="base";hudHidden=!1;modalKind="";echoTimer=null;copyStatusText="";onKeyDownBound=e=>this.handleKeyDown(e);constructor(e){this.host=e,this.storeData=qs();const s=new URLSearchParams(window.location.search),t=s.get("stage");t&&ne.some(n=>n.id===t)&&(this.stageId=t);const a=ve(this.stageId),i=s.get("variant");i&&a.variants.some(n=>n.key===i)?this.variant=i:this.variant=Wt(a,this.storeData),this.root=document.createElement("div"),this.root.className="vs-root",this.root.innerHTML=`
      <div class="vs-viewport">
        <div class="vs-mount vs-mount-optics is-hidden"></div>
        <div class="vs-mount vs-mount-dream-canvas is-hidden"></div>
        <div class="vs-mount vs-mount-dream-cloud is-hidden"></div>
        <div class="vs-mount vs-mount-wakeup-2d is-hidden"></div>
        <div class="vs-mount vs-mount-cosmic is-hidden"></div>
        <div class="vs-mount vs-mount-walk is-hidden"></div>
        <div class="vs-mount vs-mount-overlay-fx"></div>
        <div class="vs-stage-overlay"></div>
      </div>
      <nav class="vs-dock" aria-label="Visual Direction Studio"></nav>
      <button class="vs-dock-btn vs-restore-hud" type="button">SHOW STUDIO (H)</button>
      <div class="vs-info-card"></div>
      <div class="vs-controls-rail"></div>
      <div class="vs-walk-hint is-hidden">WASD / ARROWS WALK · SHIFT RUN · DRAG TO LOOK</div>
      <div class="vs-echo-toast" aria-live="polite"></div>
      <div class="vs-landmark-badge" aria-live="polite"></div>
      <div class="vs-modal-backdrop is-hidden" role="dialog" aria-modal="true"></div>
    `,this.host.innerHTML="",this.host.appendChild(this.root),this.mountOptics=this.root.querySelector(".vs-mount-optics"),this.mountDreamCanvas=this.root.querySelector(".vs-mount-dream-canvas"),this.mountDreamCloud=this.root.querySelector(".vs-mount-dream-cloud"),this.mountWakeup2D=this.root.querySelector(".vs-mount-wakeup-2d"),this.mountCosmic=this.root.querySelector(".vs-mount-cosmic"),this.mountWalk=this.root.querySelector(".vs-mount-walk"),this.mountOverlayFx=this.root.querySelector(".vs-mount-overlay-fx"),this.stageOverlay=this.root.querySelector(".vs-stage-overlay"),this.dockEl=this.root.querySelector(".vs-dock"),this.restoreHudBtn=this.root.querySelector(".vs-restore-hud"),this.infoCardEl=this.root.querySelector(".vs-info-card"),this.controlsRailEl=this.root.querySelector(".vs-controls-rail"),this.walkHintEl=this.root.querySelector(".vs-walk-hint"),this.echoToastEl=this.root.querySelector(".vs-echo-toast"),this.landmarkBadgeEl=this.root.querySelector(".vs-landmark-badge"),this.modalBackdropEl=this.root.querySelector(".vs-modal-backdrop"),this.overlayFx=new li(this.mountOverlayFx),this.restoreHudBtn.addEventListener("click",()=>this.toggleHud(!1)),this.modalBackdropEl.addEventListener("click",n=>{n.target===this.modalBackdropEl&&this.closeModal()}),window.addEventListener("keydown",this.onKeyDownBound),this.activateCurrentStage(!1)}ensureOptics(){return this.optics||(this.optics=new xs(this.mountOptics,()=>{},()=>{})),this.optics}ensureDreamCanvas(){return this.dreamCanvas||(this.dreamCanvas=new Ss(this.mountDreamCanvas)),this.dreamCanvas}ensureDreamCloud(){return this.dreamCloud||(this.dreamCloud=new Ms(this.mountDreamCloud,{onEnterPersona:e=>{this.showEchoToast({tag:"DREAM CLOUD ROOM",title:e.replace("phantom_","").replace(/_/g," "),whisper:"Original 2D Cloud entry clicked — compare against the Open 3D Hub variants!"})},onMemoryFlash:e=>{this.showEchoToast({tag:e.sensoryTag,title:e.title,whisper:e.whisper})},onAudioCue:()=>{},onWakeThreshold:()=>{this.showEchoToast({tag:"WAKE THRESHOLD",title:"Return to Sky",whisper:"Original 2D Dream Cloud wake threshold reached."})}}),this.dreamCloud.configure({shift:1,humanity:this.humanityPct,anomalyBleed:12,activePersonaId:"phantom_spouse",cachedPersonaIds:["phantom_spouse","phantom_younger_self","phantom_parent"],prunedPersonas:[],visitedRoomsThisShift:["phantom_spouse"],requiredRoomsBeforeWake:1})),this.dreamCloud}ensureWakeup2D(){return this.wakeup2D||(this.wakeup2D=new Es(this.mountWakeup2D)),this.wakeup2D}ensureCosmic(){return this.cosmic||(this.cosmic=new Js(this.mountCosmic)),this.cosmic}ensureWalkEngine(){return this.walkEngine||(this.walkEngine=new ni(this.mountWalk,{onEchoTriggered:e=>{this.showEchoToast({tag:e.tag,title:e.title,whisper:e.whisper})},onLandmarkProximity:e=>{e?(this.landmarkBadgeEl.textContent=`${e.label}  ·  ${e.cue}`,this.landmarkBadgeEl.classList.add("is-visible")):this.landmarkBadgeEl.classList.remove("is-visible")}})),this.walkEngine}deactivateAllRenderers(){this.mountOptics.classList.add("is-hidden"),this.mountDreamCanvas.classList.add("is-hidden"),this.mountDreamCloud.classList.add("is-hidden"),this.mountWakeup2D.classList.add("is-hidden"),this.mountCosmic.classList.add("is-hidden"),this.mountWalk.classList.add("is-hidden"),this.optics?.setActive(!1),this.dreamCanvas?.setActive(!1),this.dreamCloud?.setActive(!1),this.wakeup2D?.setActive(!1),this.cosmic?.setActive(!1),this.walkEngine?.setActive(!1),this.overlayFx.setKind("none"),this.landmarkBadgeEl.classList.remove("is-visible")}setStage(e){if(this.stageId===e)return;this.stageId=e;const s=ve(e);this.variant=Wt(s,this.storeData);const t=this.storeData[e]?.preferredFilter;t&&(this.filterId=t),this.activateCurrentStage(!1)}setVariant(e){const s=ve(this.stageId);if(!s.variants.some(a=>a.key===e))return;const t=s.supportsWalk&&this.variant!=="0"&&e!=="0";this.variant=e,this.activateCurrentStage(t)}activateCurrentStage(e){this.deactivateAllRenderers();const s=ve(this.stageId),t=this.variant;let a=!1;if(this.stageId==="title"){if(t==="0"||t==="c"){const i=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),i.setAmbientDrift(!0),i.setActive(!0)}if(t==="a"||t==="b"||t==="c"){const i=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),i.configure({subject:t==="b"?"bronze_probe":"first_signal",mode:"title",transparentBg:t==="c",frameAlignment:"right"}),i.setVoicePulseEnabled(this.voicePulse),i.setActive(!0)}}else if(this.stageId==="overseer_wakeup")if(t==="0"){const i=this.ensureWakeup2D();this.mountWakeup2D.classList.remove("is-hidden");const n=ut.find(o=>o.id===this.overseerPhase)??ut[0];i.setPhase(n.animCue),i.setActive(!0)}else{const i=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),i.configure({subject:t==="a"?"first_signal":t==="b"?"bronze_probe":"orrery",mode:"wake",phase:this.overseerPhase,frameAlignment:"left",transparentBg:!1}),i.setVoicePulseEnabled(this.voicePulse),i.setActive(!0)}else if(this.stageId==="sibling_comms")if(t==="0"||t==="c"){const i=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),i.setAmbientDrift(!0),i.setActive(!0)}else{const i=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),i.configure({subject:t==="a"?"first_signal":"bronze_probe",mode:"radio",frameAlignment:"left",transparentBg:!1}),i.setVoicePulseEnabled(this.voicePulse),i.setActive(!0)}else if(s.supportsWalk)if(this.stageId==="dream_hub"&&t==="0"){const i=this.ensureDreamCloud();this.mountDreamCloud.classList.remove("is-hidden"),i.setActive(!0)}else{a=!0;const i=this.ensureWalkEngine();this.mountWalk.classList.remove("is-hidden");const{layout:n,biome:o}=this.resolveWalkScene(this.stageId,t);i.loadScene(n,o,e),i.setFilter(this.filterId),i.setWarmth(this.humanityPct),i.setMirrorPruned(this.mirrorPruned),i.setActive(!0)}else if(this.stageId==="dialogue_dream")if(t==="c")this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind("living_signal");else{const i=this.ensureDreamCanvas();this.mountDreamCanvas.classList.remove("is-hidden"),i.setWakeProgress(1),i.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),i.setActive(!0),(t==="a"||t==="b")&&(this.overlayFx.setWarmth(this.humanityPct),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.overlayFx.setKind(t==="a"?"dream_motes_warm":"dream_motes_halo"))}else if(this.stageId==="sky_optics"){const i=this.ensureOptics();this.mountOptics.classList.remove("is-hidden"),i.setAmbientDrift(!1),i.setParameters(1420,.72,24,2,2,.15,.25,.45,this.humanityPct),i.setActive(!0);const n={0:"sky_zeiss",a:"sky_solar_brass",b:"sky_survey_grid",c:"sky_spectral_drift"};this.overlayFx.setKind(n[t])}else if(this.stageId==="hibernation_instruments")if(t==="c"){const i=this.ensureCosmic();this.mountCosmic.classList.remove("is-hidden"),i.configure({subject:"first_signal",mode:"hibernation",frameAlignment:"right",transparentBg:!1}),i.setVoicePulseEnabled(!1),i.setActive(!0)}else{const i={0:"instrument_zeiss",a:"instrument_solar_brass",b:"instrument_survey_grid"};this.overlayFx.setKind(i[t]??"instrument_solar_brass")}this.walkHintEl.classList.toggle("is-hidden",!a||this.hudHidden),this.renderStageOverlay(),this.renderChrome()}resolveWalkScene(e,s){return e==="dream_hub"?{layout:"open_hub",biome:s==="b"?"drowned_cathedral":s==="c"?"last_meridian":"eclipse_ruins"}:e==="dream_walk_kitchen"?{layout:"pilgrimage_kitchen",biome:s==="b"?"liminal_nocturne":s==="c"?"drowned_cathedral":"eclipse_ruins"}:e==="dream_walk_mirror"?{layout:"pilgrimage_mirror",biome:s==="b"?"drowned_cathedral":s==="c"?"liminal_nocturne":"eclipse_ruins"}:{layout:"pilgrimage_threshold",biome:s==="b"?"last_meridian":s==="c"?"liminal_nocturne":"eclipse_ruins"}}renderStageOverlay(){this.stageOverlay.innerHTML=di({stageId:this.stageId,variant:this.variant,humanityPct:this.humanityPct,personaId:this.personaId,voicePulse:this.voicePulse})}renderChrome(){const e=ve(this.stageId),s=this.storeData[this.stageId],t=e.variants.find(n=>n.key===this.variant)??e.variants[0],a=s?.pick===this.variant,i=!!s?.notes?.[this.variant]?.trim();this.dockEl.classList.toggle("is-hidden",this.hudHidden),this.restoreHudBtn.classList.toggle("is-visible",this.hudHidden),this.infoCardEl.classList.toggle("is-hidden",this.hudHidden),this.controlsRailEl.classList.toggle("is-hidden",this.hudHidden),this.dockEl.innerHTML=`
      <button class="vs-dock-btn" data-act="board" type="button" title="All stages & export (V)">STAGES (${String(e.index).padStart(2,"0")}/${ne.length})</button>
      <button class="vs-dock-btn is-icon" data-act="prev-stage" type="button" title="Previous stage">‹</button>
      <span class="vs-dock-stage-title">${e.title}</span>
      <button class="vs-dock-btn is-icon" data-act="next-stage" type="button" title="Next stage">›</button>
      <span class="vs-dock-sep"></span>
      <div class="vs-variant-pills">
        ${e.variants.map(n=>{const o=s?.pick===n.key?'<span class="vs-star-dot">★</span>':"";return`<button class="vs-variant-pill ${n.key===this.variant?"is-current":""}" data-variant="${n.key}" type="button" title="${n.name}">${n.badge}${o}</button>`}).join("")}
      </div>
      <span class="vs-dock-sep"></span>
      <button class="vs-dock-btn ${a?"is-picked is-active":""}" data-act="pick" type="button" title="Star / Pick variant (P)">${a?"★ PICKED":"☆ PICK"}</button>
      <button class="vs-dock-btn ${i?"is-active":""}" data-act="note" type="button" title="Write note on this look (N)">${i?"✎ NOTE":"NOTE"}</button>
      <button class="vs-dock-btn is-icon" data-act="hide" type="button" title="Hide Studio UI (H)">HIDE</button>
    `,this.dockEl.querySelectorAll("[data-variant]").forEach(n=>{n.addEventListener("click",()=>this.setVariant(n.dataset.variant))}),this.dockEl.querySelector('[data-act="board"]')?.addEventListener("click",()=>this.openModal("board")),this.dockEl.querySelector('[data-act="prev-stage"]')?.addEventListener("click",()=>this.stepStage(-1)),this.dockEl.querySelector('[data-act="next-stage"]')?.addEventListener("click",()=>this.stepStage(1)),this.dockEl.querySelector('[data-act="pick"]')?.addEventListener("click",()=>this.togglePick()),this.dockEl.querySelector('[data-act="note"]')?.addEventListener("click",()=>this.openModal("note")),this.dockEl.querySelector('[data-act="hide"]')?.addEventListener("click",()=>this.toggleHud(!0)),this.infoCardEl.innerHTML=`
      <div class="vs-info-top">
        <span class="vs-origin-badge is-${t.origin}">${t.origin}</span>
        <span style="font-family:ui-monospace,monospace;font-size:9.5px;color:rgba(216,214,210,0.58);">[ / ] SWITCH · P PICK · V BOARD</span>
      </div>
      <h3 class="vs-info-name">${t.badge} · ${t.name}</h3>
      <p class="vs-info-summary">${t.summary}</p>
    `,this.renderControlsRail()}renderControlsRail(){const e=ve(this.stageId),s=[];if(e.supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0")){s.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Eerie Filter</span>
          ${rs.map(l=>`<button class="vs-chip ${l.id===this.filterId?"is-active":""}" data-filter="${l.id}" type="button" title="${l.shortDesc}">${l.label}</button>`).join("")}
        </div>
      `);const o=this.walkEngine?.getLandmarks()??[];o.length>0&&s.push(`
          <div class="vs-control-row">
            <span class="vs-control-label">Jump To</span>
            ${o.map(l=>`<button class="vs-chip" data-landmark="${l.id}" type="button">${l.label}</button>`).join("")}
            ${this.stageId==="dream_hub"||this.stageId==="dream_walk_threshold"?`<button class="vs-chip is-danger ${this.mirrorPruned?"is-active":""}" data-act="toggle-prune" type="button">${this.mirrorPruned?"✕ Mirror Pruned":"Prune Mirror"}</button>`:""}
          </div>
        `)}if(e.supportsOverseerPhase&&s.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Briefing Phase</span>
          ${ut.map(o=>`<button class="vs-chip ${o.id===this.overseerPhase?"is-active":""}" data-phase="${o.id}" type="button">${o.label}</button>`).join("")}
          ${this.variant==="a"?'<button class="vs-chip" data-act="replay-bloom" type="button">↻ Replay Point → Black Hole</button>':""}
        </div>
      `),e.supportsPosture&&this.variant!=="c"){const o=hi[this.personaId];s.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Portrait</span>
          <button class="vs-chip ${this.personaId==="phantom_spouse"?"is-active":""}" data-persona="phantom_spouse" type="button">Spouse · Kitchen</button>
          <button class="vs-chip ${this.personaId==="phantom_upload_witness"?"is-active":""}" data-persona="phantom_upload_witness" type="button">Intake · Clinic</button>
          <button class="vs-chip ${this.personaId==="phantom_younger_self"?"is-active":""}" data-persona="phantom_younger_self" type="button">Younger Self · Mirror</button>
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Posture Glaze</span>
          ${o.map(l=>`<button class="vs-chip ${l===this.postureKey?"is-active":""}" data-posture="${l}" type="button">${l}</button>`).join("")}
        </div>
      `)}const a=[];if(e.supportsWarmth&&a.push(`
        <span class="vs-control-label">Warmth H%</span>
        <span class="vs-slider-wrap">
          <input id="vs-warmth-slider" type="range" min="18" max="100" step="1" value="${this.humanityPct}" />
          <span class="vs-slider-val" id="vs-warmth-val">${this.humanityPct}%</span>
        </span>
      `),e.supportsVoicePulse&&a.push(`
        <button class="vs-chip ${this.voicePulse?"is-active":""}" data-act="toggle-voice" type="button">${this.voicePulse?"● Voice Pulse ON":"○ Voice Pulse OFF"}</button>
      `),a.length>0&&s.push(`<div class="vs-control-row">${a.join("")}</div>`),s.length===0){this.controlsRailEl.classList.add("is-hidden"),this.controlsRailEl.innerHTML="";return}this.controlsRailEl.classList.toggle("is-hidden",this.hudHidden),this.controlsRailEl.innerHTML=s.join(""),this.controlsRailEl.querySelectorAll("[data-filter]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.filter;this.filterId=l;const h=this.storeData[this.stageId]??={notes:{}};h.preferredFilter=l,pt(this.storeData),this.walkEngine?.setFilter(l),this.renderControlsRail()})}),this.controlsRailEl.querySelectorAll("[data-landmark]").forEach(o=>{o.addEventListener("click",()=>{this.walkEngine?.teleportTo(o.dataset.landmark)})}),this.controlsRailEl.querySelector('[data-act="toggle-prune"]')?.addEventListener("click",()=>{this.mirrorPruned=!this.mirrorPruned,this.walkEngine?.setMirrorPruned(this.mirrorPruned),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-phase]").forEach(o=>{o.addEventListener("click",()=>{this.overseerPhase=o.dataset.phase,this.activateCurrentStage(!1)})}),this.controlsRailEl.querySelector('[data-act="replay-bloom"]')?.addEventListener("click",()=>{this.overseerPhase="point_bloom",this.cosmic?.replayColdStartBloom(),this.renderControlsRail()}),this.controlsRailEl.querySelectorAll("[data-persona]").forEach(o=>{o.addEventListener("click",()=>{this.personaId=o.dataset.persona,this.postureKey="base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.renderStageOverlay(),this.renderControlsRail()})}),this.controlsRailEl.querySelectorAll("[data-posture]").forEach(o=>{o.addEventListener("click",()=>{this.postureKey=o.dataset.posture??"base",this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!0),this.renderControlsRail()})});const i=this.controlsRailEl.querySelector("#vs-warmth-slider"),n=this.controlsRailEl.querySelector("#vs-warmth-val");i?.addEventListener("input",()=>{this.humanityPct=Number(i.value),n&&(n.textContent=`${this.humanityPct}%`),this.walkEngine?.setWarmth(this.humanityPct),this.dreamCanvas?.setState(this.humanityPct,!1,!1,this.personaId,this.postureKey,!1),this.overlayFx.setWarmth(this.humanityPct),this.renderStageOverlay()}),this.controlsRailEl.querySelector('[data-act="toggle-voice"]')?.addEventListener("click",()=>{this.voicePulse=!this.voicePulse,this.cosmic?.setVoicePulseEnabled(this.voicePulse),this.overlayFx.setVoiceLevel(this.voicePulse?.65:0),this.renderStageOverlay(),this.renderControlsRail()})}togglePick(){const e=this.storeData[this.stageId]??={notes:{}};e.pick===this.variant?delete e.pick:(e.pick=this.variant,ve(this.stageId).supportsEerieFilter&&(e.preferredFilter=this.filterId)),pt(this.storeData),this.renderChrome()}stepStage(e){const s=ne.findIndex(a=>a.id===this.stageId),t=ne[(s+e+ne.length)%ne.length];this.setStage(t.id)}stepVariant(e){const s=ve(this.stageId),t=s.variants.findIndex(i=>i.key===this.variant),a=s.variants[(t+e+s.variants.length)%s.variants.length];this.setVariant(a.key)}toggleHud(e){this.hudHidden=e,this.renderChrome();const t=ve(this.stageId).supportsWalk&&!(this.stageId==="dream_hub"&&this.variant==="0");this.walkHintEl.classList.toggle("is-hidden",!t||this.hudHidden)}showEchoToast(e){const s=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");this.echoToastEl.innerHTML=`
      <div class="vs-echo-tag">${s(e.tag)}</div>
      <div class="vs-echo-title">${s(e.title)}</div>
      <div class="vs-echo-whisper">“${s(e.whisper)}”</div>
    `,this.echoToastEl.classList.add("is-visible"),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.echoTimer=window.setTimeout(()=>{this.echoToastEl.classList.remove("is-visible")},4600)}openModal(e){this.modalKind=e,this.copyStatusText="",this.modalBackdropEl.classList.remove("is-hidden"),this.renderModal()}closeModal(){this.modalKind="",this.modalBackdropEl.classList.add("is-hidden"),this.modalBackdropEl.innerHTML="",this.renderChrome()}renderModal(){if(this.modalKind==="note"){const a=ve(this.stageId),i=a.variants.find(h=>h.key===this.variant)??a.variants[0],n=this.storeData[this.stageId]??={notes:{}},o=n.notes[this.variant]??"";this.modalBackdropEl.innerHTML=`
        <section class="vs-modal is-note">
          <div class="vs-modal-head">
            <h2>Direction Note · ${a.title}</h2>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE (ESC)</button>
          </div>
          <div class="vs-modal-body">
            <div style="font-family:ui-monospace,monospace;font-size:11px;color:#f4b770;">
              VARIANT ${i.badge} · ${i.name}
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
      `;const l=this.modalBackdropEl.querySelector("#vs-note-input");l&&(l.value=o,l.focus(),l.addEventListener("input",()=>{n.notes[this.variant]=l.value,pt(this.storeData)})),this.modalBackdropEl.querySelectorAll('[data-m="close"]').forEach(h=>h.addEventListener("click",()=>this.closeModal())),this.modalBackdropEl.querySelector('[data-m="board"]')?.addEventListener("click",()=>this.openModal("board"));return}const e=new Map;for(const a of ne){const i=e.get(a.groupLabel)??[];i.push(a),e.set(a.groupLabel,i)}const s=ne.filter(a=>!!this.storeData[a.id]?.pick).length,t=[...e.entries()].map(([a,i])=>`
        <div>
          <div class="vs-board-group-title">${a}</div>
          <div class="vs-board-grid">
            ${i.map(n=>{const o=this.storeData[n.id],l=o?.pick?n.variants.find(r=>r.key===o.pick):null,h=o?.notes&&Object.values(o.notes).some(r=>!!r?.trim());return`
                  <button class="vs-board-item ${n.id===this.stageId?"is-current":""}" data-jump="${n.id}" type="button">
                    <div class="vs-board-item-top">
                      <span>${String(n.index).padStart(2,"0")} · ${n.variants.length} VARIANTS</span>
                      <span>${h?"✎ NOTE":""}</span>
                    </div>
                    <div class="vs-board-item-title">${n.title}</div>
                    <div class="vs-board-item-pick">${l?`★ ${l.badge} · ${l.name}`:"— Not picked yet"}</div>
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
          <span>${s} / ${ne.length} stages picked · Live game runtime untouched</span>
          <a class="vs-dock-btn" href="?" style="text-decoration:none;">EXIT TO LIVE GAME ↗</a>
        </div>
      </section>
    `,this.modalBackdropEl.querySelectorAll("[data-jump]").forEach(a=>{a.addEventListener("click",()=>{const i=a.dataset.jump;this.closeModal(),this.setStage(i)})}),this.modalBackdropEl.querySelector('[data-m="close"]')?.addEventListener("click",()=>this.closeModal()),this.modalBackdropEl.querySelector('[data-m="export"]')?.addEventListener("click",()=>this.downloadMarkdown()),this.modalBackdropEl.querySelector('[data-m="copy"]')?.addEventListener("click",()=>{const a=zt(this.storeData);navigator.clipboard?.writeText(a).then(()=>{this.copyStatusText="✓ COPIED",this.renderModal()})})}downloadMarkdown(){const e=zt(this.storeData),s=new Blob([e],{type:"text/markdown;charset=utf-8"}),t=URL.createObjectURL(s),a=document.createElement("a");a.href=t,a.download="instance-1419-visual-direction.md",a.click(),window.setTimeout(()=>URL.revokeObjectURL(t),3e3)}handleKeyDown(e){if(e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLInputElement){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}if(!(e.ctrlKey||e.metaKey||e.altKey)){if(this.modalKind){e.key==="Escape"&&(e.preventDefault(),this.closeModal());return}e.key==="["?(e.preventDefault(),this.stepVariant(-1)):e.key==="]"?(e.preventDefault(),this.stepVariant(1)):e.key.toLowerCase()==="p"?(e.preventDefault(),this.togglePick()):e.key.toLowerCase()==="v"?(e.preventDefault(),this.openModal("board")):e.key.toLowerCase()==="n"?(e.preventDefault(),this.openModal("note")):e.key.toLowerCase()==="h"&&(e.preventDefault(),this.toggleHud(!this.hudHidden))}}dispose(){window.removeEventListener("keydown",this.onKeyDownBound),this.echoTimer!==null&&window.clearTimeout(this.echoTimer),this.optics?.dispose(),this.dreamCanvas?.dispose(),this.dreamCloud?.dispose(),this.wakeup2D?.setActive(!1),this.cosmic?.dispose(),this.walkEngine?.dispose(),this.overlayFx.dispose(),this.root.remove()}}function yi(c){return new ui(c)}export{ui as VisualStudioApp,yi as mountVisualStudio};
