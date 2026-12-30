import{s as Ft,a as Is,p as ds,i as wa,b as hs,u as Sa,c as Ma,M as _a,A as ka,T as Pa,I as Ca,d as Ta,f as Aa,e as qa,g as Ea,r as La}from"./index-CpuubKZH.js";import{M as Ia}from"./MinigameLayoutShell-OTSnNOll.js";import{e as yt,r as Bs,b as Qe,f as ye,M as st,g as be,l as Ba,u as ps,h as Rs,d as Ra,i as $a,O as ms,s as qt}from"./minigameViewCatalog-C1cdgi-5.js";import{r as Y,G as Q,s as Je,P as B,o as et,E as $s,n as tt,t as Te,u as jt,v as me,a as W,D as ae,i as qe,F as mt,l as pe,C as us,M as $,p as xt,d as He,h as le,w as ut,c as U,x as ke,y as wt,z as Oe,V as F,H as Yt,J as Ds,K as Da,N as Fa,U as gs,k as J,X as za,Y as Oa,j as Fe,Z as Ga,_ as fs,q as Wa,m as Fs,W as zs,A as Os,S as gt,$ as Ua,e as zt,f as Gs,a0 as Ws,a1 as Na,L as ft,O as Us,a2 as Ns,a3 as Vs,a4 as Ot,a5 as Hs}from"./three-P3g5llie.js";import{d as Gt,V as St,G as js,D as Va,f as Et,M as Ha}from"./MinigameGameplayLab-CrUcAE2N.js";import"./inkjs-e9SinVU-.js";const ja={constellation_recall:"trace",blink_spotter:"trace",parallax_depth:"trace",supernova_echoes:"trace",einstein_cross:"trace",lens_focus:"align",coronagraph_mask:"align",polarization_filter:"align",radio_triangulation:"align",horizon_seam_stitcher:"align",gravity_slingshot:"align",wave_shaper:"tune",pulsar_echo:"tune",exoplanet_transit:"tune",binary_mass_scale:"tune",cepheid_ladder:"tune",michelson_fringe:"tune",spectral_prism:"mix",light_dispersion:"mix",exposure_stacker:"mix",multiband_loupe:"mix"},Ya={trace:"TRACE · Recall & Motion",align:"ALIGN · Rotate & Focus",tune:"TUNE · Phase & Timing",mix:"MIX · Spectrum & Stack"};function Xa(){const s=new Map;for(const e of Ft.shifts){for(const a of e.requiredTargets)s.set(a,{shift:e.shift,required:!0});for(const a of e.optionalTargets)s.set(a,{shift:e.shift,required:!1})}const t=new Map;for(const e of Is){const a=s.get(e.id)??{shift:1,required:!0},i=e.anomalyRole??"baseline",o=e.scaleClass??"star_system";t.set(e.minigameId,{id:e.minigameId,shift:a.shift,required:a.required,targetId:e.id,targetTitle:e.label??e.id,anomalyRole:i,scaleClass:o,verb:ja[e.minigameId]??"align"})}return t}const vs="instance1419.minigame_studio.reviews.v1";function bs({id:s,variant:t,look:e}){return t===0&&e==="observatory"?s:[s,t,e].join("/")}function Ka(s,t,e,a,i,o,r){const n=s.querySelector("#mgs-list"),c=s.querySelector("#mgs-search"),l=s.querySelector("#mgs-count"),d=s.querySelector("#mgs-ratings"),h=s.querySelector("#mgs-note-input"),m=s.querySelectorAll("[data-rate]"),x=s.querySelectorAll("[data-group]"),v=ds.loadState(vs)??{},b=()=>bs(a()),p=M=>bs({...a(),id:M});let g=o,u=[];function f(M=!1){const w=c.value.trim().toLowerCase(),P=new Map,k=t.filter(_=>{const T=e.get(_.id);return[_.title,_.instrumentCode,_.id,T?.targetTitle,T?.verb].some(A=>A?.toLowerCase().includes(w))}).sort((_,T)=>{const A=e.get(_.id),L=e.get(T.id);return(A?.shift??9)-(L?.shift??9)||Number(L?.required)-Number(A?.required)});for(const _ of k){const T=e.get(_.id),A=g==="shift"?"Shift 0"+T?.shift:Ya[T?.verb??"align"];P.has(A)||P.set(A,[]),P.get(A).push(_)}u=[],l.textContent=String(k.length),n.replaceChildren();for(const[_,T]of P){const A=document.createElement("h2");A.textContent=_,n.append(A);for(const L of T){const I=e.get(L.id),z=v[p(L.id)]?.rating,D=document.createElement("button");D.type="button",D.className="mgs-item",D.dataset.mgId=L.id,D.setAttribute("aria-current",String(L.id===a().id)),D.innerHTML=wa(L.id)+"<span><small></small><span></span></span>",D.querySelector("small").textContent=L.instrumentCode+"  ·  "+(g==="verb"?"S"+I?.shift+"  ·  ":"")+(I?.required?"Required":"Optional"),D.querySelector("span span").textContent=L.title,D.title=I?.targetTitle??L.title,z&&(D.dataset.rating=z),n.append(D),u.push(L.id)}}k.length||(n.textContent="No matching instruments"),d.textContent=t.filter(_=>v[p(_.id)]?.rating).length+" / "+t.length+" rated",x.forEach(_=>_.setAttribute("aria-pressed",String(g===_.dataset.group)));const C=v[b()];m.forEach(_=>_.setAttribute("aria-pressed",String(_.dataset.rate===C?.rating))),h.value=C?.note??"",M&&n.querySelector("[aria-current=true]")?.scrollIntoView({block:"nearest"})}function y(M){M.note||M.rating?v[b()]=M:delete v[b()],ds.saveState(vs,v)}return n.addEventListener("click",M=>{const w=M.target.closest("[data-mg-id]");w?.dataset.mgId&&i(w.dataset.mgId)}),x.forEach(M=>M.onclick=()=>{g=M.dataset.group==="verb"?"verb":"shift",f(!0),r()}),c.oninput=()=>f(),c.onkeydown=M=>{M.key==="Enter"&&u.length&&(i(u[0]),c.blur())},m.forEach(M=>M.onclick=()=>{const w=v[b()]??{},P=M.dataset.rate;y({...w,rating:w.rating===P?void 0:P}),f()}),h.oninput=()=>y({...v[b()],note:h.value}),s.querySelector("#mgs-export").onclick=()=>{const M=Object.entries(v).map(([k,C])=>{const[_,T="0",A="observatory"]=k.split("/"),L=t.find(I=>I.id===_);return{id:_,title:L?.title,variant:Number(T)+1,look:A,...C}}),w=new Blob([JSON.stringify(M,null,2)],{type:"application/json"}),P=document.createElement("a");P.href=URL.createObjectURL(w),P.download="instrument-reviews.json",P.click(),window.setTimeout(()=>URL.revokeObjectURL(P.href),5e3)},{render:f,group:()=>g,cycle(M){if(!u.length)return;const w=u.indexOf(a().id);i(u[w<0?0:(w+M+u.length)%u.length])}}}function Za(s,t){const e=s.querySelector("#mgs-wipe"),a=s.querySelector("#mgs-divider"),i=s.querySelector("#mgs-reference"),o=s.querySelector("#mgs-compare"),r=e.querySelector("canvas");let n=50;function c(h){n=Math.min(99,Math.max(1,h)),e.style.setProperty("--split",n+"%"),a.setAttribute("aria-valuenow",String(Math.round(n)))}function l(h){const m=e.getBoundingClientRect();c((h.clientX-m.x)*100/Math.max(1,m.width))}a.addEventListener("pointerdown",h=>{a.setPointerCapture(h.pointerId),l(h)}),a.addEventListener("pointermove",h=>{a.hasPointerCapture(h.pointerId)&&l(h)}),a.addEventListener("keydown",h=>{h.key!=="ArrowLeft"&&h.key!=="ArrowRight"||(h.preventDefault(),h.stopPropagation(),c(n+(h.key==="ArrowLeft"?-2:2)))});function d(h){e.hidden=!h,o.setAttribute("aria-pressed",String(h)),o.textContent=h?"End split":"Compare",h||(r.width=r.height=1)}return{active:()=>!e.hidden,close:()=>d(!1),capture(h){const m=s.querySelector("#minigame-mount canvas");if(!m)return!1;const x=r.getContext("2d");if(!x)return!1;r.width=m.width,r.height=m.height;const v=t.renderForCapture();return v&&x.drawImage(v,0,0,r.width,r.height),x.drawImage(m,0,0),i.textContent=h,d(!0),c(50),!0}}}const Qa=[{id:"zeiss",label:"0 · Zeiss Shutter"},{id:"cyanotype",label:"A · Cyanotype Flash"},{id:"prism",label:"B · Prismatic Halo"},{id:"oneiric",label:"C · Oneiric Dream Veil"}];function Ja(s,t){const e=s.querySelector("#reticle-brief"),a=s.querySelector("#mg-capture-finale"),i=s.querySelector("#reticle-brief-canvas-mount"),o=s.querySelector("#mg-finale-canvas-mount"),r=(u,f)=>{s.querySelector(u).textContent=f};let n="zeiss";const c=[],l=()=>{e.dataset.irisStyle=n,a.dataset.irisStyle=n;for(const u of c)u.querySelectorAll("[data-iris-opt]").forEach(f=>{f.setAttribute("aria-pressed",String(f.dataset.irisOpt===n))})};for(const u of[e,a]){const f=document.createElement("div");f.className="mgs-iris-style-bar",f.innerHTML=`<span class="mgs-view-group-label">IRIS STYLE</span>${Qa.map(y=>`<button type="button" class="mgs-choice-btn" data-iris-opt="${y.id}" aria-pressed="${y.id===n}">${y.label}</button>`).join("")}`,f.querySelectorAll("[data-iris-opt]").forEach(y=>{y.onclick=M=>{M.stopPropagation(),n=y.dataset.irisOpt,l()}}),u.appendChild(f),c.push(f)}l();let d=null,h=null;const m=()=>!e.classList.contains("hidden")||!a.classList.contains("hidden"),x=()=>!a.classList.contains("hidden");function v(){e.classList.add("hidden"),a.classList.add("hidden"),d?.hide(),h?.hide(),t()}function b(u,f,y,M){a.classList.add("hidden"),h?.hide(),e.classList.remove("hidden"),r("#reticle-brief-meta",`${u.instrumentCode} · SHIFT ${f?.shift??y} · ${f?.required?"REQUIRED":"OPTIONAL"}`),r("#reticle-brief-title",f?.targetTitle??u.title),r("#reticle-brief-why",u.physicalPrinciple),r("#reticle-brief-how",u.subtitle),d??=new hs(e,i),d.show({mode:"entry",minigameId:u.id,phase:"locked",accentTone:M<45?"cold":"warm"}),t()}function p(u,f,y,M,w){e.classList.add("hidden"),d?.hide(),a.classList.remove("hidden");const P=w?.grade==="partial"?"partial":"clean",k=s.querySelector("#mg-finale-outcome");r("#mg-finale-grade",`SHIFT ${f?.shift??y}`),k.textContent=P==="clean"?"CLEAN LOCK":"ASSISTED LOCK",k.dataset.grade=P,r("#mg-finale-gain",(f?.targetTitle??u.title).toUpperCase()),r("#mg-finale-snippet",w?.dossierSnippet??u.physicalPrinciple),h??=new hs(a,o),h.show({mode:"exit",minigameId:u.id,phase:"exit",grade:P,accentTone:M<45?"cold":"warm",shiftPips:[{required:!0,done:!0,justEarned:!0,grade:P},{required:!0,done:!1,justEarned:!1},{required:!1,done:!1,justEarned:!1}]}),t()}function g(){d?.dispose(),h?.dispose()}return{isOpen:m,isExitOpen:x,hide:v,showEntry:b,showExit:p,dispose:g}}const eo=""+new URL("binary_mass_scale-Ff1sweFU.webp",import.meta.url).href,to=""+new URL("blink_spotter-DwBJFuw9.webp",import.meta.url).href,so=""+new URL("cepheid_ladder-DvSO9phn.webp",import.meta.url).href,ao=""+new URL("constellation_recall-CgYBgxgr.webp",import.meta.url).href,oo=""+new URL("coronagraph_mask-BWu2lJOq.webp",import.meta.url).href,io=""+new URL("einstein_cross-DYWzZiVj.webp",import.meta.url).href,no=""+new URL("exoplanet_transit-MFdVn2Kn.webp",import.meta.url).href,ro=""+new URL("exposure_stacker-5UmmDyOh.webp",import.meta.url).href,lo=""+new URL("gravity_slingshot-BAyafXOv.webp",import.meta.url).href,co=""+new URL("horizon_seam_stitcher-Dlwq0ucd.webp",import.meta.url).href,ho=""+new URL("lens_focus-6wvW_PgM.webp",import.meta.url).href,po=""+new URL("light_dispersion-D8pQAk04.webp",import.meta.url).href,mo=""+new URL("michelson_fringe-D96WJkWr.webp",import.meta.url).href,uo=""+new URL("multiband_loupe-BrZWKcQM.webp",import.meta.url).href,go=""+new URL("parallax_depth-5wD6ak9q.webp",import.meta.url).href,fo=""+new URL("polarization_filter-C_0zWaya.webp",import.meta.url).href,vo=""+new URL("pulsar_echo-D8-M2Xsw.webp",import.meta.url).href,bo=""+new URL("radio_triangulation-Dka1hK-7.webp",import.meta.url).href,yo=""+new URL("spectral_prism-CGxZO-_6.webp",import.meta.url).href,xo=""+new URL("supernova_echoes-DUZ23usY.webp",import.meta.url).href,wo=""+new URL("wave_shaper-C-blfEOt.webp",import.meta.url).href,So=""+new URL("binary_mass_scale-CnMgwQZQ.webp",import.meta.url).href,Mo=""+new URL("blink_spotter-B4YhdjE1.webp",import.meta.url).href,_o=""+new URL("cepheid_ladder-6p-rFicD.webp",import.meta.url).href,ko=""+new URL("constellation_recall-CR9iD_jG.webp",import.meta.url).href,Po=""+new URL("coronagraph_mask-CpQ4lOlv.webp",import.meta.url).href,Co=""+new URL("einstein_cross-Qx3JL58d.webp",import.meta.url).href,To=""+new URL("exoplanet_transit-C3DTfpux.webp",import.meta.url).href,Ao=""+new URL("exposure_stacker-Dzh0vv4b.webp",import.meta.url).href,qo=""+new URL("gravity_slingshot-DYD3Rnlk.webp",import.meta.url).href,Eo=""+new URL("horizon_seam_stitcher-48gLB4hN.webp",import.meta.url).href,Lo=""+new URL("lens_focus-ClNKwDQI.webp",import.meta.url).href,Io=""+new URL("light_dispersion-NmXIJ9Pz.webp",import.meta.url).href,Bo=""+new URL("michelson_fringe-DbyPkCmk.webp",import.meta.url).href,Ro=""+new URL("multiband_loupe-D_dlz9vk.webp",import.meta.url).href,$o=""+new URL("parallax_depth-emds_SR_.webp",import.meta.url).href,Do=""+new URL("polarization_filter-CvVtUsA9.webp",import.meta.url).href,Fo=""+new URL("pulsar_echo-itGU_zGE.webp",import.meta.url).href,zo=""+new URL("radio_triangulation-rIBP82EE.webp",import.meta.url).href,Oo=""+new URL("spectral_prism-BJgqPctx.webp",import.meta.url).href,Go=""+new URL("supernova_echoes-DdYahn7e.webp",import.meta.url).href,Wo=""+new URL("wave_shaper-Hoq15f8n.webp",import.meta.url).href,Uo={constellation_recall:["In bright dust, the comet trail and the stars it visited were hard to separate.","Numbered flashes and dark rims carry the sequence through the bright regions. Arrow keys move between stars by position.","Replay a sequence with R. On the last pass, follow the tip of the comet past a decoy."],spectral_prism:["The small samples made similar spectra hard to compare. A nearby line could get credit for the wrong match.","Larger spectra share a wavelength scale. Hover previews the contribution of an element, and each line gets its own match.","Hover an element before selecting it. In the last pass, find the right mix and slide the entire pattern."],lens_focus:["Rotation and focus competed for attention. A nearly aligned ring could slip as the mouse left it.","Shape pairs supplement color, the rings preserve image proportions, and releasing near alignment seats the ring.","Turn the outer ring and release just short of the mark. On the next pass, try the wheel for focus."],wave_shaper:["The solid fill crowded the reference line. It took trial and error to connect each knob to its effect.","A luminous trace leaves the dashed reference exposed. Numbered controls show which axis is engaged. Waiting to study the wave carries no penalty.","Set spacing before timing. Then try the final pass and isolate the small bend with the fourth control."],polarization_filter:["The original stripes gave little sense of what was hidden behind the glare.","The moving veil opens onto sky detail. The rim scale and two handles keep the angle visible while the field changes.","Sweep through the darkest angle and back. Check how long a newly revealed knot stays readable."],exposure_stacker:["The shutter read as a flat diagram. A single streak could cost several mistakes while it crossed the aperture.","Overlapping blades show the opening. Hazard markers follow the exposure, and each spoiled track counts once.","Open with Space. Narrow the iris for an edge streak, close the shutter for a central hit, then inspect the final frames."],exoplanet_transit:["The planet was easy to lose against its star. The plot showed a mismatch without indicating where it lay.","A textured star anchors the orbit. Shaded differences separate the timing error from the depth error, with a small snap near alignment.","Match the spacing of the dips first. On the final pass, compare the shaded area as you change planet size."],coronagraph_mask:["The smooth disc blended into the surrounding darkness. It was hard to tell whether to move the mask or resize it.","An engraved edge separates the mask from the debris belt. Directional marks distinguish centering and resizing.","Center the disc, then make it slightly too large. Watch the inner orbit as you pull the rim back."],pulsar_echo:["A thin sweep line made it easy to miss the crossing. An early input could obscure the next opportunity.","Paired jets, a marked catch window and a visible pulse make the crossing easier to anticipate. The next cue survives an early tap.","Press Space just before a crossing, then wait for the next one. Try the irregular rhythm on the final pass."],radio_triangulation:["Wide cones hid the exact direction of aim, and the promised echo was missing from the second pass.","Dish faces and finer beam guides show the actual lock direction. The second pass now includes the competing source.","Select a dish with Tab. Nudge its beam onto the brighter source and compare it with the faint echo."],binary_mass_scale:["Following a moving star while adjusting its mass made the dial feel unstable.","Stationary scales separate radius and mass. During direct manipulation the orbit holds still so the pointer stays on the control.","Drag the companion, then adjust the side scale. On the final pass, watch how mass changes the balance."],multiband_loupe:["The lens boundary was hard to see over the pillars. Releasing a drag could also tag a source.","The magnified field stays registered under the lens. Band counters and a brighter rim identify the active view. Dragging and tagging are distinct.","Hold the lens over a dust lane and use 1–3 to change bands. Drag away and check that no star was marked."],gravity_slingshot:["The faint launch cue and approximate path made a missed gate difficult to diagnose.","The preview follows collisions and the moving gate. The launch ring shows the pull direction, and a click alone keeps the probe docked.","Pull back and watch the predicted arrival. Shorten the pull to cancel, then try skimming the star."],cepheid_ladder:["Tiny chart targets and offset comparison traces made a correct choice feel uncertain.","Each reference plate accepts a click. The comparison curves share a baseline, and the final pass distinguishes distance from dust.","Click near a card’s edge to check it still selects. In the last pass, alternate between the two rails and compare the two curves."],supernova_echoes:["Thin arcs floated against a similarly colored background. The first ping gave little direction for the next move.","Lit dust sheets give the arcs depth. A test pulse shows where to move, and the arrows allow smaller corrections.","Ping from off center, move the crosshair and ping again. In the final pass, bring the shells back to the flash."],light_dispersion:["The small prism and flat color fan made steering and spreading the light look like the same action.","A faceted prism, separated rays and rim controls distinguish the two movements. The beams follow the drag more closely.","Turn the prism, then change the spread on the second pass. Check both receivers as the rays move."],michelson_fringe:["The always-visible circles looked like a printed target, even when the light paths disagreed.","Interference rings emerge from the image as the paths converge. Each arm has its own feedback on the last pass.","Sweep past the strongest contrast and return. On the last pass, use W/S and I/K to compare the two arms."],einstein_cross:["Stars could overlap, and following the small moving traces back to their sources was difficult.","The lens separates the images and connects each one to a selectable trace. Keyboard focus follows the stars clockwise.","Match a pulse by clicking its trace. Then cycle around the lens and compare the spacing between peaks."],blink_spotter:["Some predicted positions fell outside the field. The first three frames gave little indication of a change in speed.","Trajectories stay inside the aperture. Direction marks and a comparison of successive steps help explain a miss.","Show the three frames together with E. Predict a point just beyond the path and inspect the feedback."],horizon_seam_stitcher:["Overlapping sky patches made it hard to distinguish position, rotation and a reversed image.","Paired registration marks identify corresponding points. Separate controls and a visible flip keep the image readable during alignment.","Start the last pass on variant 4. Check whether the image is mirrored, turn the rim, then adjust the outer scale."],parallax_depth:["Overlapping paths obscured differences in depth. The last pass could demand stars outside the stated goal.","Separated trajectories expose the return sweep. Keyboard selection is available and the last pass accepts the drifting stars alone.","Pause with Space and scrub the baseline. Check which star keeps moving when the others reverse."]},No=Object.assign({"../../../docs/reviews/instruments/after/binary_mass_scale.webp":eo,"../../../docs/reviews/instruments/after/blink_spotter.webp":to,"../../../docs/reviews/instruments/after/cepheid_ladder.webp":so,"../../../docs/reviews/instruments/after/constellation_recall.webp":ao,"../../../docs/reviews/instruments/after/coronagraph_mask.webp":oo,"../../../docs/reviews/instruments/after/einstein_cross.webp":io,"../../../docs/reviews/instruments/after/exoplanet_transit.webp":no,"../../../docs/reviews/instruments/after/exposure_stacker.webp":ro,"../../../docs/reviews/instruments/after/gravity_slingshot.webp":lo,"../../../docs/reviews/instruments/after/horizon_seam_stitcher.webp":co,"../../../docs/reviews/instruments/after/lens_focus.webp":ho,"../../../docs/reviews/instruments/after/light_dispersion.webp":po,"../../../docs/reviews/instruments/after/michelson_fringe.webp":mo,"../../../docs/reviews/instruments/after/multiband_loupe.webp":uo,"../../../docs/reviews/instruments/after/parallax_depth.webp":go,"../../../docs/reviews/instruments/after/polarization_filter.webp":fo,"../../../docs/reviews/instruments/after/pulsar_echo.webp":vo,"../../../docs/reviews/instruments/after/radio_triangulation.webp":bo,"../../../docs/reviews/instruments/after/spectral_prism.webp":yo,"../../../docs/reviews/instruments/after/supernova_echoes.webp":xo,"../../../docs/reviews/instruments/after/wave_shaper.webp":wo,"../../../docs/reviews/instruments/before/binary_mass_scale.webp":So,"../../../docs/reviews/instruments/before/blink_spotter.webp":Mo,"../../../docs/reviews/instruments/before/cepheid_ladder.webp":_o,"../../../docs/reviews/instruments/before/constellation_recall.webp":ko,"../../../docs/reviews/instruments/before/coronagraph_mask.webp":Po,"../../../docs/reviews/instruments/before/einstein_cross.webp":Co,"../../../docs/reviews/instruments/before/exoplanet_transit.webp":To,"../../../docs/reviews/instruments/before/exposure_stacker.webp":Ao,"../../../docs/reviews/instruments/before/gravity_slingshot.webp":qo,"../../../docs/reviews/instruments/before/horizon_seam_stitcher.webp":Eo,"../../../docs/reviews/instruments/before/lens_focus.webp":Lo,"../../../docs/reviews/instruments/before/light_dispersion.webp":Io,"../../../docs/reviews/instruments/before/michelson_fringe.webp":Bo,"../../../docs/reviews/instruments/before/multiband_loupe.webp":Ro,"../../../docs/reviews/instruments/before/parallax_depth.webp":$o,"../../../docs/reviews/instruments/before/polarization_filter.webp":Do,"../../../docs/reviews/instruments/before/pulsar_echo.webp":Fo,"../../../docs/reviews/instruments/before/radio_triangulation.webp":zo,"../../../docs/reviews/instruments/before/spectral_prism.webp":Oo,"../../../docs/reviews/instruments/before/supernova_echoes.webp":Go,"../../../docs/reviews/instruments/before/wave_shaper.webp":Wo});function Vo(s,t,e,a,i){const o=[...t].sort((g,u)=>{const f=e.get(g.id),y=e.get(u.id);return f.shift-y.shift||Number(y.required)-Number(f.required)}),r=document.createElement("dialog");r.className="mgs-review",r.tabIndex=-1,r.setAttribute("aria-label","Instrument review"),r.innerHTML=`
    <header>
      <span class="mgr-name">Instrument review</span>
      <span class="mgr-count"></span>
      <button data-prev aria-label="Previous instrument">←</button>
      <select aria-label="Instrument to review"></select>
      <button data-next aria-label="Next instrument">→</button>
      <button data-close>Close <kbd>Esc</kbd></button>
    </header>
    <div class="mgr-body">
      <div class="mgr-photo">
        <img alt="Revised opening frame" />
        <img alt="Original opening frame" class="mgr-before" />
        <span class="mgr-tag mgr-tag-before">Before</span>
        <span class="mgr-tag mgr-tag-after">After</span>
        <div class="mgr-handle" aria-hidden="true"></div>
        <input aria-label="Reveal original frame" type="range" min="0" max="100" value="35"/>
      </div>
      <div class="mgr-toggle">
        <button data-at="100">Before</button><button data-at="50">Split</button><button data-at="0">After</button>
      </div>
      <section>
        <small></small>
        <h2></h2>
        <p></p><p></p>
        <h3>Try it</h3><p></p>
        <div><button data-play>Play from start</button><button data-last>V4 · Last pass</button></div>
      </section>
    </div>
    <footer></footer>`,s.appendChild(r);const n=g=>r.querySelector(g),c=n("select"),l=n("input"),d=r.querySelectorAll("p"),h=r.querySelectorAll("img"),m=(g,u)=>No["../../../docs/reviews/instruments/"+u+"/"+g+".webp"],x=o.map((g,u)=>{c.add(new Option(g.title,g.id));const f=document.createElement("button");f.title=g.title,f.setAttribute("aria-label",g.title);const y=new Image;return y.alt="",y.src=m(g.id,"after"),f.append(y),f.onclick=()=>b(u),n("footer").append(f),f});let v=0;function b(g){v=(g+o.length)%o.length;const u=o[v];c.selectedIndex=v,n(".mgr-count").textContent=String(v+1).padStart(2,"0")+" / "+o.length,n("small").textContent="Shift "+e.get(u.id)?.shift+"   /   "+u.instrumentCode,n("h2").textContent=u.title;const f=Uo[u.id];d.forEach((y,M)=>{y.textContent=f[M]}),h[0].src=m(u.id,"after"),h[1].src=m(u.id,"before"),n(".mgr-body").scrollTop=0,n("section").scrollTop=0,x.forEach((y,M)=>y.setAttribute("aria-current",String(v===M))),x[v].scrollIntoView({block:"nearest",inline:"nearest"})}function p(g){l.value=String(g),r.style.setProperty("--review-split",g+"%"),n(".mgr-handle").hidden=g===0||g===100,n(".mgr-tag-before").hidden=g===0,n(".mgr-tag-after").hidden=g===100,r.querySelectorAll("[data-at]").forEach(u=>u.setAttribute("aria-pressed",String(g===Number(u.dataset.at))))}return l.oninput=()=>p(l.valueAsNumber),r.querySelectorAll("[data-at]").forEach(g=>g.onclick=()=>p(Number(g.dataset.at))),c.onchange=()=>b(c.selectedIndex),n("[data-next]").onclick=()=>b(v+1),n("[data-prev]").onclick=()=>b(v-1),n("[data-close]").onclick=()=>r.close(),n("[data-play]").onclick=()=>{r.close(),i(o[v].id,!1)},n("[data-last]").onclick=()=>{r.close(),i(o[v].id,!0)},r.onkeydown=g=>{g.stopPropagation(),!(g.target===l||g.target===c)&&(g.key==="ArrowLeft"&&b(v-1),g.key==="ArrowRight"&&b(v+1))},r.onclick=g=>{if(g.target===r){r.close();return}g.detail&&g.target.closest("[data-prev], [data-next], [data-at], footer button")&&r.focus({preventScroll:!0})},r.onclose=()=>{a(),window.setTimeout(()=>{!r.open&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.id==="mgs-review-btn"&&document.activeElement.blur()},0)},{active:()=>r.open,close:()=>{r.open&&r.close()},open(g){r.showModal(),r.focus({preventScroll:!0}),a(),b(Math.max(0,o.findIndex(u=>u.id===g))),p(35)}}}function Ho(s){const{catalogCount:t,railHidden:e,mobilePreview:a}=s;return`
    <div class="mgs-root ${e?"rail-hidden":""}" id="mgs-root">
      <aside class="mgs-rail" aria-label="Instrument catalog">
        <header class="mgs-rail-head">
          <div class="mgs-brand">
            <svg viewBox="0 0 42 42" width="38" height="38" fill="none" stroke="currentColor" aria-hidden="true">
              <circle cx="21" cy="21" r="18" stroke-dasharray="1 3.04"/>
              <circle cx="21" cy="21" r="14"/>
              <path d="M21 5v8m0 16v8M5 21h8m16 0h8M9 33 33 9"/>
              <ellipse cx="21" cy="21" rx="6" ry="15" transform="rotate(45 21 21)"/>
            </svg>
            <div><small>INSTANCE 1419</small><h1>Instrument Studio</h1></div>
          </div>
          <div class="mgs-search">
            <input id="mgs-search" type="search" autocomplete="off" placeholder="Find instrument or target" aria-label="Search instruments" />
            <span id="mgs-count">${t}</span>
          </div>
          <div class="mgs-group-toggle">
            <button data-group="shift" type="button">By shift</button>
            <button data-group="verb" type="button">By action</button>
          </div>
        </header>
        <div class="mgs-list" id="mgs-list"></div>
        <div class="mgs-rail-foot"><span id="mgs-ratings"></span><a href="?dev=1">Open game ↗</a></div>
      </aside>

      <main class="mgs-main">
        <header class="mgs-toolbar">
          <button id="mgs-btn-rail" aria-label="Toggle catalog" title="Toggle catalog (Alt + L)" aria-controls="mgs-list">
            <svg width="17" height="16" viewBox="0 0 17 16" stroke="currentColor" fill="none" aria-hidden="true">
              <path d="M1 2h15v12H1zM6 2v12M3 5h1m-1 3h1m-1 3h1"/>
            </svg>
          </button>
          <select id="mgs-variant" aria-label="Scenario variant"></select>
          <div class="mgs-pass">
            <small>Pass</small>
            ${[1,2,3,4].map(i=>`<button data-stage="${i}" type="button" title="Start pass ${i}">${i}</button>`).join("")}
            <button id="mgs-btn-solve" title="Solve this pass" aria-label="Solve this pass">▸|</button>
          </div>
          <span class="mgs-spacer"></span>
          <div class="mgs-looks" role="group" aria-label="Visual treatment">
            <button data-look="observatory" title="Photographic sky with peripheral lens markings">Observatory</button>
            <button data-look="darkroom" title="Subdued sky without extra stars and dust">Darkroom</button>
          </div>
          <button id="mgs-compare" title="Freeze this exposure on the left and try another look on the right">Compare</button>
          <button id="mgs-review-btn" type="button" title="Before &amp; after visual review for all 21 instruments">Review (21)</button>
          <button id="mgs-setup" aria-expanded="false" aria-controls="mgs-settings">Setup</button>
          <button id="mgs-expand" aria-label="Play without studio controls" title="Play without studio controls (Esc to return)">
            <svg width="15" height="15" viewBox="0 0 16 16" stroke="currentColor" fill="none" stroke-width="1.5" aria-hidden="true">
              <path d="M1 6V1h5M10 1h5v5M1 10v5h5m4 0h5v-5"/>
            </svg>
          </button>
        </header>
        <aside id="mgs-settings" hidden>
          <div><small>Warmth</small><output id="mgs-h-val" for="mgs-h-slider"></output></div>
          <div>
            <input id="mgs-h-slider" aria-label="Warmth" type="range" min="10" max="95" />
            <button data-h="85">Warm</button><button data-h="55">Mid</button><button data-h="22">Cold</button>
          </div>
          <div><small>Clarity</small><output id="mgs-clr-val" for="mgs-clr-slider"></output></div>
          <div>
            <input id="mgs-clr-slider" aria-label="Clarity" type="range" min="25" max="100" />
            <select id="mgs-shift-sel" aria-label="Simulated shift">
              ${[1,2,3,4,5,6].map(i=>`<option value="${i}">Shift ${i}</option>`).join("")}
            </select>
          </div>
          <hr>
          <div>
            <button id="mgs-btn-entry-iris">Entry iris</button>
            <button id="mgs-btn-exit-iris">Exit iris</button>
            <button id="mgs-btn-mobile">${a?"Desktop":"844×390"}</button>
          </div>
          <div><button id="mgs-btn-restart">Restart</button><button id="mgs-btn-mute">SFX off</button></div>
          <p>Alt + ← / → cycles instruments. Alt + L toggles the catalog. Esc closes panels.</p>
        </aside>

        <div class="mgs-viewport-wrap ${a?"is-mobile":""}" id="mgs-viewport-wrap">
          <div class="mgs-stage-frame" id="mgs-stage-frame">
            <div id="mgs-sky"></div>
            <div class="minigame-overlay" id="minigame-overlay" data-vibe="warm">
              ${Ma("RESET")}
              <div id="minigame-mount"></div>
              <div id="mgs-wipe" hidden>
                <canvas aria-hidden="true"></canvas>
                <span id="mgs-reference"></span>
                <div id="mgs-divider" role="slider" tabindex="0" aria-label="Reference frame width" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></div>
              </div>
              <aside class="reticle-brief iris-stage hidden" id="reticle-brief" data-brief-phase="locked">
                <div class="iris-stage-canvas-mount" id="reticle-brief-canvas-mount" aria-hidden="true"></div>
                <div class="iris-stage-content">
                  <div class="iris-meridian-top">
                    <div class="reticle-brief-meta" id="reticle-brief-meta"></div>
                    <div class="reticle-brief-title" id="reticle-brief-title"></div>
                    <div class="reticle-brief-why" id="reticle-brief-why"></div>
                  </div>
                  <div class="iris-lens-window" aria-hidden="true"></div>
                  <div class="iris-meridian-bottom">
                    <div class="reticle-brief-how" id="reticle-brief-how"></div>
                    <button class="iris-shutter-cta" id="btn-enter-inspect" type="button">${Sa.sky.calibrateCtaFallback}</button>
                  </div>
                </div>
              </aside>
              <div class="mg-capture-finale iris-stage hidden" id="mg-capture-finale">
                <div class="iris-stage-canvas-mount" id="mg-finale-canvas-mount" aria-hidden="true"></div>
                <div class="iris-stage-content">
                  <div class="iris-meridian-top iris-meridian-top-exit">
                    <div class="mg-finale-status-row">
                      <span class="mg-finale-grade" id="mg-finale-grade">SHIFT 1</span>
                      <span class="mg-finale-sep" aria-hidden="true">·</span>
                      <span class="mg-finale-outcome" id="mg-finale-outcome"></span>
                    </div>
                    <div class="mg-finale-gain" id="mg-finale-gain">TARGET CALIBRATED</div>
                  </div>
                  <div class="iris-lens-window" aria-hidden="true"></div>
                  <div class="iris-meridian-bottom iris-meridian-bottom-exit">
                    <div class="mg-finale-snippet" id="mg-finale-snippet"></div>
                    <button class="iris-shutter-cta is-mint" id="mg-btn-log-dossier" type="button">PLAY AGAIN · [SPACE] ▸</button>
                  </div>
                </div>
              </div>
              <div class="mg-bottom-console">
                <div class="mg-cue-line" id="mg-cue-whisper" role="status"></div>
                <div class="mg-hint-line hidden" id="mg-hint-line" role="status"></div>
                <button class="mg-console-btn mg-helper-btn hidden" id="mg-helper-btn" type="button"></button>
              </div>
            </div>
          </div>
        </div>

        <footer class="mgs-statusbar">
          <span class="mgs-status-pill" id="mgs-fps">—</span>
          <span id="mgs-meta-line"></span>
          <span class="mgs-status-warn" id="mgs-result-line"></span>
          <span class="mgs-spacer"></span>
          <div class="mgs-rates" aria-label="Rate current variant and visual treatment">
            <button class="mgs-rate-btn" data-rate="good">Keep</button>
            <button class="mgs-rate-btn" data-rate="meh">Polish</button>
            <button class="mgs-rate-btn" data-rate="bad">Rework</button>
          </div>
          <input id="mgs-note-input" type="text" aria-label="Private review note" placeholder="Note on this look & variant…" />
          <button id="mgs-export" title="Download ratings and notes as JSON">Export ↓</button>
        </footer>
      </main>
    </div>
  `}const{attach:Ve,additive:Wt,casting:jo,ring:Ze,vernier:Yo}=yt,{PI:we,sin:Pe,cos:Ge,exp:Ys}=Math,N=we/2,X=(s,t=0,e=0,a=0)=>Ve(s,new Q,t,e,a),ys=`
  uniform float A,B,T,L,C;
  varying vec2 st;
  varying vec3 P,N,V;
  const float pi=3.14159265;
  vec3 hue(){return mix(vec3(1.,.51,.135),vec3(.13,.64,1.),C);}
  vec3 spectrum(float x){return .54+.46*cos(6.283*(vec3(.0,.68,.34)+x));}
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
`;function Xe(){const s=new Q,t=Bs(),e=[],a={A:{value:0},B:{value:0},T:{value:0},L:{value:0},C:{value:0}};function i(p,g="",u=!1){return new W({...u?{toneMapped:!1}:Wt,side:ae,forceSinglePass:!0,uniforms:a,vertexShader:`${ys} void main(){
        st=uv; P=position; N=normalMatrix*normal;
        float x=uv.x,y=uv.y,d=2.*y-1.;
        ${g}
        vec4 mv=modelViewMatrix*vec4(P,1.); V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${ys}
        float rule(float w){
          float dx=max(.0001,fwidth(w));
          return (1.-smoothstep(.07,1.,abs(fract(w+.5)-.5)/dx))*(1.-smoothstep(.38,.85,dx));
        }
        void main(){
        vec3 h=hue(),n=unit(N),v=unit(V);
        float x=st.x,y=st.y,d=2.*y-1.,rim=1.-min(1.,abs(dot(n,v)));
        ${p}
      }`})}function o(p,g,u){return Ve(p,new $(g,u))}function r(p,g,u,f,y,M=!1){const w=o(p,new B(1,1,g,u),i(y,f,M));return w.frustumCulled=!1,w}function n(p){return i(`vec3 r=reflect(-v,n);
      float bands=pow(abs(dot(unit(vec3(P.xy,0.)),vec3(.85,.526,0.))),9.);
      float key=line(r.y-.54+.31*r.x,8.)+.77*line(r.x+.79,17.);
      float grain=.92+.08*sin(521.*length(P.xy)+17.*P.z);
      vec3 alloy=mix(vec3(.94,.59,.26),vec3(.62,.78,.97),C);
      vec3 base=${p?"vec3(.09,.13,.18)":"alloy"};
      gl_FragColor=vec4(grain*(base*(.19+.23*(1.-rim)+.89*bands+key)+.44*key*key+.21*rim*rim*alloy),1.);`,"",!0)}const c=n(!1),l=n(!0),d=i(`vec3 r=reflect(-v,n),q=refract(-v,faceforward(n,-v,n),.656);
    float shine=line(r.y+.35*r.x-.47,19.)+.64*line(r.x+.66,26.);
    float path=q.x+.3*q.y+.22*P.x+.12*P.y;
    vec3 film=mix(mix(h,vec3(.29,.64,1.),.54),spectrum(.54+path*.26),.28);
    gl_FragColor=vec4(film*(.053+.61*rim*rim+.27*line(path+.24,18.))+.57*shine,1.);`);function h(p,g,u=120){const f=X(p);jo(f,l,12,g,g+.18,.105,.027,.012,0,!1),Ze(f,g,.026,c),Ze(f,g+.18,.018,c),e.push(Yo(f,g+.155,u,.125,.071).material.color);for(const M of[-.066,.066])Ze(f,g+.02,.012,c).position.z=M;const y=new le(.024,10,8);for(let M=0;M<12;M++){const w=(M+.5)*we/6;o(f,y,c).position.set((g+.095)*Ge(w),(g+.095)*Pe(w),-.06)}return f}function m(p,g,u,f,y="1.",M="h"){const w=new qe().setAttribute("position",new mt(Array.from({length:g},(k,C)=>u(C)).flat(),3)),P=i(`vec2 q=gl_PointCoord-.5; float r=length(q);
      float spike=(line(q.x,95.)+line(abs(q.y)-.577*abs(q.x),110.))*exp(-r*9.);
      gl_FragColor=vec4(${M},(${y})*(1.-smoothstep(.38,.5,r))*(exp(-r*r*760.)+spike+.27*exp(-r*10.)));`,`gl_PointSize=max(1.,${f.toFixed(2)}/max(.01,-(modelViewMatrix*vec4(P,1.)).z));`);return Ve(p,new pe(w,P))}const x=(p,g,u="1.")=>m(p,1,()=>[0,0,0],g,u,"mix(h,vec3(1.),.32)");function v(p,g,u,f){const y=[];for(let w=0;w<=u;w++){const P=g*(w/u-.5);y.push(P,0,0,P,f*(w%10===0?1:w%5===0?.62:.32),0)}const M=new tt({...Wt,opacity:.8});return e.push(M.color),Ve(p,new et(new qe().setAttribute("position",new mt(y,3)),M))}function b(p,g,u=11,f=[.68,.42],y=(M,w)=>Ys(-17*(M*M+w*w))){const M=new us(16764040),w=new us(9168127);return{root:s,cameraPos:[0,0,u],cameraLookAt:[0,0,0],fov:34,tuneLabel:p[0],tuneBLabel:p[1],update({tune01:P,tuneB01:k,warmth01:C,t:_,reducedMotion:T,pointerX:A,pointerY:L}){const I=a.A.value=P-f[0],z=a.B.value=k-f[1],D=a.L.value=y(I,z);return a.C.value=He.smoothstep(.9-C,0,.68),e.forEach(We=>We.lerpColors(M,w,a.C.value)),s.rotation.set(L*.07,A*.1,0),g(I,z,a.T.value=T?0:_,D),D},dispose(){const P=new Set([c,l,d]);s.traverse(k=>{(k instanceof $||k instanceof xt||k instanceof pe)&&(P.add(k.geometry),P.add(k.material))}),P.forEach(k=>k.dispose()),e.length=0,s.clear()}}}return m(s,1600,()=>[t()*24-12,t()*16-8,-4-t()*6],72,".52"),{root:s,rand:t,shader:i,mesh:o,sheet:r,brass:c,black:l,glass:d,dial:h,dust:m,star:x,ruled:v,finish:b}}const vt=`float f=1.7*line(d,39.)+.42*line(d,3.)+.31*line(abs(d)-.73,87.);
  gl_FragColor=vec4(h+.38*L,f*(1.+.38*sq(cos(16.*x-2.*T))));`;function Xo({root:s,rand:t,sheet:e,dial:a,mesh:i,glass:o,dust:r,star:n,finish:c}){const l=X(s);l.rotation.set(.16,-.24,-.075);for(const d of[-1,1]){const h=a(l,1.49);h.position.x=d*4.12,h.rotation.y=-N,i(h,new Te(1.48,96),o),n(h,1250),r(l,3600,()=>{const m=t()*10-5,x=t();return[m,d*(1.97+.24*Pe(3*m+d)+.21*Ge(5*m)+x*x*1.6),t()*1.6-1.8]},148,".31","mix(h,vec3(.39,.55,1.),smoothstep(2.,3.,abs(P.y)))"),e(l,140,16,`float q=10.*x-5.;
      P=vec3(q,${d}.0*(1.85+1.6*y+.25*sin(q*3.+y)+.15*sin(8.*q+3.*y)),y-1.6);`,"gl_FragColor=vec4(h,(.23+.07*sin(P.x*42.+y*4.))*exp(-4.*y));")}for(const d of[-1,0,1]){const h=d===-1;e(l,320,32,`
    vec2 err=${h?"vec2(0.)":"vec2(A,B)"};
    float a=(x-.5)*(20.+14.*err.x)+4.*err.y, bend=.24*sin(2.*a+err.y*5.+T*.83);
    float env=sin(pi*x), twist=.84*cos(a)+.21*T;
    float w=.12+.48*env, f=pi*d;
    vec2 section=${d===1?"vec2(.73*cos(f),.46*sin(f))":"vec2(d,0.)"};
    P=vec3(8.24*(x-.5),env*(sin(a)+bend),.6*env*cos(a));
    P.yz+=w*mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*section;`,h?"gl_FragColor=vec4(vec3(.64,.87,1.),(1.-L)*(.08+.94*step(.4,fract(x*54.))*line(d,17.)));":d===0?vt:`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
     float thread=rule(16.*y+1.4*sin(17.*x+T));
     vec3 silk=mix(h,spectrum(.6+.32*edge+.09*sin(11.*x-T)),.29+.17*edge);
     gl_FragColor=vec4(silk,.055+.35*sq(edge)+(.11+.23*edge)*thread+.045*sq(sin(29.*x-T)));`)}return c(["Frequency","Phase"],()=>{})}function Ko({root:s,sheet:t,dial:e,finish:a}){const i=X(s,0,-.62);i.rotation.x=.44,e(i,3.78,300).rotation.x=-N,t(i,320,1,`float q=2.*pi*x;
    float gain=exp(-(3.4+B*7.)*sq(sin((12.+6.*A)*sin(q))));
    P=vec3(3.65*sin(q),y*(.17+.59*gain),3.65*cos(q));`,`float rule=line(fract(x*160.)-.5,8.);
    gl_FragColor=vec4(h,(.11+.45*rule)*(1.-y)+.26*line(y-1.,24.));`);for(const o of[!1,!0])t(i,240,90,`vec2 err=${o?"vec2(0.)":"vec2(A,B)"};
      float q=(x-.5)*6.8,z=d*2.42*sqrt(max(.08,1.-.082*q*q)),phase=q*(5.+err.x*3.)+.66*sin(z*2.+T*.38);
      float comb=exp(-(3.4+err.y*7.)*sq(sin(phase*.5)));
      float amp=exp(-.23*q*q-.23*z*z);
      P=vec3(q,.08+amp*(.31+2.18*comb)+.035*sin(16.*q+4.*z),z+.057*q*q-.25);`,`float ridge=rule(y*30.), wire=rule(x*96.);
      float fade=smoothstep(0.,.09,min(x,1.-x));
      ${o?"gl_FragColor=vec4(vec3(.61,.85,1.),fade*(1.-L)*step(.3,fract(48.*x))*ridge*.65);":`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
       vec3 tone=mix(h,vec3(.87,.98,1.),smoothstep(.6,2.6,P.y)*(.6+.26*L));
       gl_FragColor=vec4(tone*fade*(.052+.21*sq(edge)+(.97+.41*L)*ridge+.12*wire+.36*line(fract(y*30.+.5)-.5,9.)),1.);`}`,!o);return a(["Peak spacing","Sharpness"],(o,r,n)=>{i.rotation.y=-.25+.09*Pe(n*.23)})}function Xs(s,t,e,a=0){for(const i of[-e,-e+.28]){const o=s.dial(t,.34,60);o.position.x=i,o.rotation.y=N}s.sheet(t,1,1,`P=vec3(mix(-${e.toFixed(2)},${a.toFixed(3)},x),.35*d,0.);`,vt),s.star(t,1560).position.x=a,s.star(t,840).position.x=-e}function Zo(s){const{root:t,mesh:e,glass:a,dial:i,sheet:o,star:r,dust:n,rand:c,finish:l}=s,d=X(t,-1.32);d.rotation.set(.21,-.18,.04),Xs(s,d,3.08,-.733);const h=X(d),m=new Y(1.27,1.27,1.63,3).rotateX(-N);e(h,m,a);for(const v of[-.79,.79]){const b=e(h,new me(1.19,1.26,3,1,N),s.brass);b.position.z=v}Ve(h,new et(new $s(m),new tt({...Wt,color:12577279})));const x=[-1,1].map(v=>{const b=i(d,.49,80);b.position.set(4.87,v*1.41,-.32),b.rotation.y=-1.11,e(b,new Te(.49,60),a),r(b,1820,".18+L");const p=n(d,1550,g=>{const u=c()**2,f=u*6+g%3*2.094+c()*.74;return[u*Ge(f),u*Pe(f),c()*.64]},169,".23");return p.position.set(2.78,v*1.85,-.48),p});for(const v of[!0,!1])for(const b of[-1,0,1])o(d,1,144,`
    float slope=.15*d+.27*A, exitX=(1.27-.733*slope)/(1.73205+slope);
    vec3 hit=vec3(exitX,1.27-1.73205*exitX,.23*${b}.0+.13*d);
    vec3 target=vec3(4.87,1.84*A+d*(1.41+B*1.72),-.32*d*d+.29*${b}.0);
    P=${v?"mix(vec3(-.733,0.,0.),hit,x)":"mix(hit,target,x)"};`,`vec3 band=spectrum(.764*y-.026);
    float ray=rule(y*29.)+.53*rule(y*87.);
    float hot=line(abs(d)-.985,58.)+line(d,52.);
    float flux=${v?".24+.81*line(1.-x,16.)":".094+.23*line(x,7.)+.22*line(1.-x,22.)"};
    gl_FragColor=vec4(mix(band*band,h,.085),(${b?".43":"1."}*flux+.21*ray+.49*hot)*(1.+.41*L));`);return l(["Prism aim","Spread"],(v,b,p)=>{d.rotation.y=-.18+.085*Pe(.63*p)+.3*v,x.forEach((g,u)=>{g.rotation.z=p*(u?.21:-.25)})})}function Qo(s){const{root:t,sheet:e,dial:a,mesh:i,glass:o,brass:r,ruled:n,finish:c}=s,l=X(t,-1.75);l.rotation.set(-.17,.24,.04),Xs(s,l,2.73);const d=a(l,1.46,180);i(d,new Y(1.43,1.43,.14,96).rotateX(N),o),e(d,1,1,"P=vec3(2.8*x-1.4,d*1.4,.08);",`float r=length(P.xy), grooves=rule(96.*y)+.35*rule(48.*y);
     vec3 opal=mix(h,spectrum(.8*y+.21*A+rim),.6);
     gl_FragColor=vec4(opal,step(r,1.4)*(.47*grooves+.16*rule(9.*r)+.32*line(r-1.32,38.)));`);const h=X(l);for(const m of[4.93,5.12])i(h,new jt(m,.024,8,144,1.37),r).rotation.z=-.685;for(let m=-8;m<=8;m++){const x=X(h);x.rotation.z=m*.078;const v=n(x,.3,10,.14);v.rotation.z=-N,v.position.x=5;const b=i(x,new Y(.038,.017,.38,8),r);b.rotation.z=N,b.position.x=5.13,e(l,48,1,`float order=${m}.0, angle=.27*A+order*(.078+.028*B)+d*.035;
      float r=x*5.;
      P=vec3(r*cos(angle),r*sin(angle),.47*sin(x*pi+order*.24)*sin(pi*x));`,`vec3 band=spectrum(.36+${m}.0*.045+.021*d);
      float comb=.28*rule(4.*d)+.23*rule(x*29.-T*.34)*sq(d);
      gl_FragColor=vec4(mix(band*band,h,.24),(.36+.64*x)*(.16+comb+1.37*line(d,13.)+(.67+L)*line(1.-x,36.)));`)}return c(["Incidence","Groove pitch"],(m,x)=>{d.rotation.set(.18*x,-.97+m*.55,0)},13.5)}function Jo({root:s,mesh:t,shader:e,dial:a,dust:i,rand:o,star:r,finish:n}){const c=X(s),l=a(s,3.03,360);l.rotation.set(1.13,.13,-.3),r(c,2170);for(const[d,h]of[.414,-.016,.105].entries()){const m=1.03+d*.51;t(c,new jt(m,.46,56,240),e(`
      float q=x*2.*pi,f=y*2.*pi;
      float w=sin(21.*q+sin(7.*f+q*11.))+.55*cos(43.*q-7.*f);
      float gas=.5+.5*sin(9.*f+4.*w+sin(39.*q+3.*w));
      float veins=.5+.5*cos(q*187.+w*8.+sin(13.*f));
      float gain=1.+A*${d-1}.0;
      vec3 ion=spectrum(${h}-B*.146);
      gl_FragColor=vec4(mix(ion,h,.43),gain*(.028+.22*rim*rim+.16*sq(gas))*(.36+.54*veins+.23*L));`,`float q=2.*pi*x,f=2.*pi*y;
      P+=normal*(.083*sin(q*13.+f*4.)+.042*sin(q*38.-f*7.)+.023*cos(q*103.+f*3.));
      P.z+=.23*sin(5.*q)+.14*cos(3.*q+f); P.xy*=1.+.12*A*${d-1}.0;`)),i(c,2800,x=>{const v=Math.floor(x/26)*2.4+o()*.028,b=m+.22+o()**3*.61;return[Ge(v)*b,Pe(v)*b,o()*.64-.32]},99,".26+.14*L",`spectrum(${h}-B*.146)`)}return n(["Element mix","Redshift z"],(d,h,m)=>{c.rotation.set(.52+.24*d,.31+.27*h,m*.052),l.rotation.z=.19*m+2*h},10)}function ei({root:s,sheet:t,ruled:e,dial:a,finish:i}){const o=X(s);o.rotation.set(-.21,-.19,.09);for(const r of[-1,1]){const n=a(o,1.22);n.rotation.y=-N,n.position.x=r*4.12,t(o,300,6,`float f=15.*x+T*.38+pi*B,r=${r}.0*(1.+d*.21+.21*A);
      P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,`float bars=step(.16,fract(83.*x))*step(.15,fract(31.*x));
      gl_FragColor=vec4(mix(spectrum(.74-.74*x+.1*B),h,.34),.41*bars+.9*line(abs(d)-.91,28.)+.21+.31*rule(6.*d));`)}t(o,280,18,`float f=15.*x+T*.38+pi*B,r=d*(1.+.21*A);
    P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,"gl_FragColor=vec4(mix(h,spectrum(.74-.74*x+.1*B),.41),.046+.24*rule(94.*x)+.18*rule(11.*y)+.42*line(d,18.));"),e(o,8.24,200,.23).position.y=-1.78;for(const r of[!1,!0])for(const n of[.096,.148,.233,.249,.393,.485,.502,.654,.715,.84,.858,.912])t(o,1,1,`float u=${n}${r?"":"+.119*B+.072*A*sin(23.*"+n+")"};
        float f=u*15.+T*.38${r?"":"+pi*B"},r=(2.*x-1.)*${r?"1.":"(1.+.21*A)"};
        P=vec3(8.24*u-4.12+.071*d,r*cos(f),r*sin(f));`,r?"gl_FragColor=vec4(h,(1.-L)*step(.45,fract(x*17.))*line(d,4.));":`gl_FragColor=vec4(mix(spectrum(.74-.74*${n}),vec3(1.),.24+.54*L),(1.6+A*cos(23.*${n}))*line(d,5.));`);return i(["Line strength","Doppler shift"],()=>{})}function ti({root:s,mesh:t,glass:e,brass:a,black:i,shader:o,dial:r,ruled:n,sheet:c,star:l,finish:d}){const h=X(s,0,.13);h.rotation.set(-.81,.02,-.68),t(h,new Y(3.92,3.84,.22,128).rotateX(N),o(`
    vec2 grid=fract(P.xy*3.6+.5)-.5;
    float r=length(grid);
    gl_FragColor=vec4(vec3(.05,.074,.098)*smoothstep(.056,.114,r)+h*(.06*line(r-.11,42.)+.095*line(length(P.xy)-3.79,18.)),1.);`,"",!0)).position.z=-.63,r(h,3.9,300).position.z=-.55;const m=[0,N].map(p=>{const g=X(h);g.rotation.z=p;for(const M of[-1,1]){const w=t(g,new Y(.053,.053,3.46,20),a);w.rotation.z=N,w.position.set(1.86,M*.26,-.4)}n(g,3,80,.16).position.set(1.91,.39,-.48);const u=X(g),f=r(u,.42,60);f.rotation.y=-N,t(f,new Y(.416,.416,.19,64).rotateX(N),a).position.z=-.1,t(u,new Y(.51,.51,.19,36).rotateX(N),i).position.z=-.365,l(u,820).position.x=-.06;const y=X(g);return t(y,new Y(.018,.018,1,12).rotateZ(N).translate(.5,0,0),o("gl_FragColor=vec4(h+vec3(.4),1.);")),c(y,1,1,"P=vec3(x,d*.18,0.);",vt),{cart:u,laser:y}}),x=new Je(.83,.83,.83);t(h,x,e),t(h,new B(1.16,.83).rotateX(N).rotateZ(we/4),o(`
    gl_FragColor=vec4(mix(h,spectrum(.41+.23*x),.63),.19+.41*rule(x*21.)+.51*line(d,6.));`)),l(h,1470),Ve(h,new et(new $s(x),new tt({color:12839935})));const v=r(h,.19,40);v.position.x=-2.31,v.rotation.y=N;const b=r(h,.94);b.position.y=-2.31,b.rotation.x=.55,t(b,new Te(.94,90),o(`
    float r=length(P.xy), phase=r*r*69.+(A-B)*31.;
    float airy=1./(1.+(9.+23.*L)*sq(sin(.5*phase)));
    gl_FragColor=vec4(vec3(.016,.03,.051)+h*(.09+.31*sq(cos(.5*phase))+airy*(.84+.81*L))+.31*airy,1.);`,"",!0));for(const p of[we,-N]){const g=X(h);g.rotation.z=p,c(g,1,1,"P=vec3(2.31*x,d*.13,0.);",vt),l(g,990).position.x=2.31}return d(["Mirror X","Mirror Y"],(p,g)=>{m.forEach(({cart:u,laser:f},y)=>{u.position.x=f.scale.x=2.38+1.65*(y?g:p)})},12,[.5,.5],(p,g)=>Ys(-27*(p-g)**2))}function si({root:s,sheet:t,dial:e,mesh:a,brass:i,star:o,finish:r}){const n=X(s,0,.28);n.rotation.x=-.99,e(n,3.78,360),Ze(n,3.68,.067,i);const c=[-1,1].map(l=>{const d=X(n,2.98*l);return a(d,new Y(.13,.045,.55,24).rotateX(N),i).position.z=.29,Ze(d,.245,.031,i),o(d,1290),d});return t(n,256,150,`
    vec2 p=3.78*y*vec2(cos(2.*pi*x),sin(2.*pi*x));
    float l=length(p+vec2(2.98,0.)),r=length(p-vec2(2.98,0.));
    float z=sin(l*(14.+A*6.)-T*3.+A*5.)+sin(r*(14.+B*6.)-T*3.+B*5.);
    P=vec3(p,mix(.07*z,.11*cos(y*57.),L));`,`vec3 slope=unit(cross(dFdx(V),dFdy(V))), ray=reflect(-v,slope);
    float caustic=line(ray.x+.31*ray.y,8.)+.7*line(ray.y-.27,14.);
    float ridge=line(P.z-.108,110.)+.32*line(P.z+.109,106.);
    float fringe=rule(9.*y+.37*(A-B)+.46*P.z);
    vec3 sky=mix(vec3(.026,.046,.071),vec3(.18,.28,.37),sq(ray.z));
    gl_FragColor=vec4(sky+h*(caustic*.46+.23*fringe+ridge*(.2+.67*L))+.31*sq(caustic),1.);`,!0),r(["Left drive","Right drive"],(l,d,h,m)=>{c.forEach((x,v)=>{x.position.z=.07+.066*(1-m)*Pe(h*3-(v?d:l)*5)})},11,[.5,.5])}function Ks({dust:s,rand:t},e){for(const[a,i]of[[1080,98],[69,320],[12,1510]])s(e,a,()=>{const o=t()**.67,r=t()*2*we;return[o*3.8*Ge(r),o*2.15*Pe(r),t()-.5]},i,".015+1.55*L*L","mix(vec3(1.,.72,.31),vec3(.77,.91,1.),.3+.3*sin(P.x*42.))")}function ai(s){const{root:t,sheet:e,mesh:a,glass:i,dial:o,brass:r,finish:n}=s,c=X(t);c.rotation.set(.16,-.43,-.13),Ks(s,X(t,0,0,-1.88));const l=[-1,1].map(d=>{const h=o(c,1.77,180);return h.position.x=d*3.04,a(h,new Y(1.74,1.74,.41,12).rotateX(N),i),a(h,new Y(.028,.028,3.54,12),r).position.z=.21,e(h,1,1,"P=vec3(3.5*x-1.75,1.75*d,.23);",`float r=length(P.xy);
       float split=rule(x*26.)+.6*rule(26.*x+.48+.83*y);
       gl_FragColor=vec4(mix(h,spectrum(.4*x+.37),.39),step(r,1.69)*(.31*split+.42*line(r-1.57,41.)));`),h});for(const d of[0,1,2])e(c,280,12,`
    float inputAngle=pi*(A+.25), outputAngle=pi*(B+.75), turn=outputAngle-inputAngle;
    float theta=${d===2?"outputAngle":"inputAngle"}+${d===1?"pi*.5":"0."};
    float u=${d===2?"1.+x*.25":"x"}, gain=${d===2?"cos(turn)":d?".49":"1."};
    float w=1.24*gain*sin(23.*u-2.*T+${d===1?"1.46":"0."})+.36*d;
    P=vec3(u*6.08-3.04,w*cos(theta),-w*sin(theta));
    P.y+=${d===1?".42":"-.11"}*sin(pi*x);`,`float flux=${d===2?"sq(cos(pi*(A-B-.5)))":"1."};
   gl_FragColor=vec4(${d===1?"vec3(.38,.63,1.)":"h+.14"},flux*(1.6*line(d,18.)+.31*line(d,2.)+.24*rule(y*6.)));`);return n(["Polarizer","Analyzer"],(d,h)=>{l.forEach((m,x)=>m.rotation.set(0,-N,we*(x?h+.75:d+.25),"YXZ"))},11,[.25,.75],(d,h)=>Ge(we*(d-h))**2)}function oi(s){const{root:t,rand:e,sheet:a,dial:i,dust:o,finish:r}=s,n=X(t);n.rotation.z=.24,Ks(s,X(t,0,0,-1.1));const c=i(t,3.46,240);c.rotation.x=-.83,a(c,1,1,"P=vec3(6.88*x-3.44,3.44*d,0.);",`float r=length(P.xy);
     gl_FragColor=vec4(h,step(r,3.42)*(.1*rule(56.*x)+.54*line(r-3.31,55.)+.26*line(P.x,58.)));`);for(const l of[-1,1])s.star(c,1250).position.x=l*3.4;a(n,1,1,"P=vec3(10.*x-5.,3.2*d,-1.7);",`vec2 p=P.xy;
      float plume=exp(-sq(p.x+.6-.32*sin(3.*p.y))*2.)*(1.-smoothstep(.2,1.3,p.y));
      float halo=exp(-.27*sq(p.x)-.62*sq(p.y-.52));
      vec3 sky=mix(vec3(.99,.31,.095),vec3(.11,.46,.91),C);
      gl_FragColor=vec4(sky,(1.-L)*halo*(.86-.75*plume));`);for(let l=0;l<26;l++){const d=(l-12.5)*.153,h=e().toFixed(3);a(n,152,8,`float f=${h},q=9.*x-4.5;
      float curl=sin(1.45*q+f+.23*T)+.31*sin(3.6*q+3.*f+.37*T);
      float bend=exp(-sq(q+.75))*1.17-.61*exp(-sq(q-.47)*3.);
      P=vec3(q+.27*curl,${d.toFixed(3)}+.32*curl+.74*bend+.29*d,(f-.5)*1.4+.37*cos(q+f+d));`,`float hair=sq(sin(37.*y+3.*sin(18.*x)+.5*sin(79.*x)));
      float alpha=sq(cos(pi*(A-B+.5)));
      vec3 tint=mix(h,vec3(.33,.51,.89),${h});
      gl_FragColor=vec4(tint,alpha*sin(pi*x)*(.16*hair+.96*line(d,42.)+.19*line(d,3.))); `)}return o(n,3800,()=>{const l=e()*9-4.5;return[l,.48*Pe(l*1.4)+(e()-.5)*3.87,e()]},93,".81*(1.-L)"),r(["Filter angle","Field axis"],(l,d)=>{n.rotation.z=.24+we*d,c.rotation.z=we*l},11,[.5,.5],(l,d)=>Ge(we*(l-d))**2)}function ii(s,t){const e=t==="b";switch(s){case"wave_shaper":return(e?Xo:Ko)(Xe());case"light_dispersion":return(e?Zo:Qo)(Xe());case"spectral_prism":return(e?Jo:ei)(Xe());case"michelson_fringe":return(e?ti:si)(Xe());case"polarization_filter":return(e?ai:oi)(Xe());default:return null}}const{additive:xs,attach:Ut,casting:Zs,ring:_e}=yt,{PI:oe,sin:ue,cos:Xt,exp:ni}=Math,Mt=oe*2,V=(s,t=0,e=0,a=0)=>Ut(s,new Q,t,e,a),lt=`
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
  }`,ri=`
  float ruling(float x){
    float w=max(.0001,fwidth(x));
    return (1.-smoothstep(.15,.94,abs(fract(x+.5)-.5)/w))*(1.-smoothstep(.32,.84,w));
  }
  float spiral(vec2 q){
    float r=length(q),u=atan(q.y,q.x+.00001)+3.6*log(.19+r);
    float dust=cloud(vec3(q*9.,2.));
    float lanes=exp(-sq(3.2*sin(u+.74*dust)))*smoothstep(.24,.74,dust);
    return (1.-smoothstep(.55,1.,r))*(1.9*exp(-r*11.)+.16*dust+lanes+.9*exp(-sq(r*29.)));
  }`;function li(){const s=new Q,t=Bs(),e={time:{value:0},cold:{value:0},a:{value:0},b:{value:0},lock:{value:0}};function a(b,p=!1,g="",u=!1){return new W({...p?{}:xs,side:ae,forceSinglePass:!0,uniforms:e,vertexShader:`${lt} void main(){
        st=uv; vec3 p=position; ${g}
        local=p; N=normalMatrix*normal;
        vec4 mv=${u?"modelViewMatrix[3]+vec4(p.xy*length(modelViewMatrix[0].xyz),0.,0.)":"modelViewMatrix*vec4(p,1.)"};
        V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${lt} ${ri} void main(){
        vec3 n=unit(N),v=unit(V),h=accent(),m=mint();
        float face=clamp(abs(dot(n,v)),0.,1.),rim=1.-face;
        ${b}
      }`})}function i(b){return a(`vec3 r=reflect(-v,n);
      float strip=line(r.y+.4*r.x-.46,9.)+.8*line(r.x+.68,18.);
      float lobe=pow(abs(dot(unit(vec3(local.xy,0.)),vec3(.84,.54,0.))),9.);
      float brush=.93+.07*sin(length(local.xy)*730.+95.*local.z);
      vec3 alloy=${b?"vec3(.069,.096,.137)":"mix(h,vec3(1.),.21)"};
      gl_FragColor=vec4(alloy*brush*(.22+.27*face+.83*lobe+strip)+.43*strip*strip+.17*h*rim*rim,1.);`,!0)}const o=i(!1),r=i(!0),n=a(`vec3 r=reflect(-v,n),q=refract(-v,n,.662);
    float glare=line(r.y+.32*r.x-.62,17.)+.52*line(r.x+.61,28.);
    float caustic=line(q.x-.24*q.y+.25,17.);
    gl_FragColor=vec4(mix(h,vec3(.39,.75,1.),.65),.027+.48*pow(rim,3.)+.32*glare+.065*caustic);`);function c(b,p,g){return Ut(b,new $(p,g))}function l(b,p,g=0,u=180){const f=V(b,0,0,g),y=Math.min(.18,p*.19);return Zs(f,r,12,p-y,p,.074,.022,.009,0,!1),_e(f,p+.005,.021,o),_e(f,p-y,.015,o),c(f,new me(p-y,p,192),a(`
      float x=(atan(local.y,local.x)/6.2831853+.5)*${u.toFixed(1)};
      float y=(${p.toFixed(5)}-length(local.xy))/${y.toFixed(5)};
      float scale=ruling(x)*step(y,.4)+ruling(x/5.)*step(y,.71)+ruling(x/10.)*step(y,.91);
      gl_FragColor=vec4(mix(h,vec3(1.),.35),.86*scale+.32*line(y-.88,24.));`)).position.z=.05,f}const d=new B;function h(b,p,g="h",u="1."){const f=c(b,d,a(`vec2 q=st-.5; float d=length(q);
      float spike=(line(q.y,290.)+.64*line(q.x,280.)+.44*line(abs(q.x)-abs(q.y),260.)*exp(-d*6.))*exp(-d*6.);
      vec3 glow=mix(${g},vec3(1.),.86*exp(-d*21.));
      gl_FragColor=vec4(glow*(${u}),(1.-smoothstep(.32,.5,d))*(2.5*exp(-sq(49.*d))+.63*exp(-14.*d)+spike));`,!1,"",!0));return f.scale.setScalar(p),f}function m(b,p,g,u,f="mix(accent(),vec3(.65,.83,1.),f)",y=""){const M=new qe().setAttribute("position",new mt(Array.from({length:p},(P,k)=>u(k)).flat(),3)),w=Ut(b,new pe(M,new W({...xs,uniforms:e,vertexShader:`${lt} varying float f; void main(){
        f=hash3(position*1.7+.3); vec3 p=position; ${y} local=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,${g.toFixed(1)}*(.25+.75*f*f)/max(.25,gl_Position.w)); }`,fragmentShader:`${lt} varying float f; void main(){
        vec2 q=gl_PointCoord-.5; float d=length(q);
        gl_FragColor=vec4(${f},.85*exp(-64.*d*d)+.14*exp(-16.*d*d)); }`})));return y&&(w.frustumCulled=!1),w}function x(b,p,g,u,f=""){const y=V(b,0,0,u);c(y,new B(p,g),a(`
      vec2 q=2.*st-1.,e=1.-abs(q);
      float edge=min(e.x,e.y), grid=ruling(st.x*10.)+ruling(st.y*8.);
      float ticks=ruling(st.x*100.)*step(e.y,.046)+ruling(st.y*80.)*step(e.x,.036);
      vec3 col=mix(vec3(.33,.68,1.),h,.31)*(.034+.09*rim+.046*grid+.72*ticks+
        .76*line(edge,165.)+.24*line(edge-.027,185.)+.06*line(q.x+.34*q.y-.67,6.));
      ${f}
      gl_FragColor=vec4(col,1.);`));const M=new Je(p*.084,.065,.093);for(const w of[-1,1])for(const P of[-1,1])c(y,M,o).position.set(w*p*.46,P*g*.5,0);return y}m(s,2200,55,()=>[(t()-.5)*24,(t()-.5)*15,-4-t()*7]);function v(b,p,g,u,f){e.time.value=b,e.a.value=p,e.b.value=g,e.lock.value=u,e.cold.value=f}return{root:s,rand:t,brass:o,obsidian:r,glass:n,shader:a,mesh:c,dial:l,halo:h,dust:m,plate:x,frame:v}}function Qs(s,t){const e=V(s.root),a=V(e),{rand:i}=s;if(t){s.mesh(e,new le(1.94,80,56),s.glass);for(let c=0;c<6;c++)_e(e,1.94,.006,s.brass).rotation.y=c*oe/6;s.dial(e,2.77,0,240).rotation.y=.32,s.dial(e,2.22).rotation.set(1.24,.45,-.22)}else{e.scale.setScalar(.9);const c=1.83,l=new Je(2*c,2*c,2*c);s.mesh(e,l,s.shader(`vec2 q=min(st,1.-st);
      float e=min(q.x,q.y),frost=hash3(floor(local*186.));
      gl_FragColor=vec4(mix(h,vec3(.39,.8,1.),.67),(.02+.19*rim*rim+.39*line(e,55.))*(.55+.58*frost)
        +.73*line(e,440.)+.37*line(e-.024,320.)+.58*step(e,.018)*(ruling(st.x*80.)+ruling(st.y*80.)));`));const d=new Je(.49,.105,.11),h=new Ds(.143,1);for(const m of[-1,1])for(const x of[-1,1])for(const v of[-1,1]){const b=V(e,m*c,x*c,v*c);s.mesh(b,h,s.brass),s.mesh(b,d,s.brass).position.x=-.24*m;const p=s.mesh(b,d,s.brass);p.rotation.z=oe/2,p.position.y=-.24*x;const g=s.mesh(b,d,s.brass);g.rotation.y=oe/2,g.position.z=-.24*v}}const o=t?s.dial(e,2.49,0,220):null;s.mesh(a,new B(4.5,4.5),s.shader(`
    vec2 q=st*2.-1.; float w=cloud(vec3(q*4.,1.+.04*time));
    float neb=exp(-sq((q.y-.53*q.x+w-.48)*3.))*(1.-smoothstep(.42,.98,length(q)));
    gl_FragColor=vec4(mix(vec3(.23,.39,1.),h,w*w),neb*(.22+.65*smoothstep(.35,.8,w)));`)).position.z=-.44,s.dust(a,620,69,()=>{const c=i()*2-1;return[1.52*c,.7*c+(i()-.5)*1.6,i()*1.64-.82]});const r=[[-1.42,.51,-.26],[-.87,1.15,.42],[-.17,.43,-.68],[.96,.89,.53],[1.35,-.18,-.34],[.24,-.82,.68],[-.66,-.41,.2]].map(c=>new U(...c)),n=s.shader("gl_FragColor=vec4(mix(h,m,lock),.43+.32*lock);");return r.forEach((c,l)=>{s.halo(a,l%3?1.28:2.15,"mix(h,m,lock)","1.65").position.copy(c),s.mesh(a,new ke(new Yt(c,r[(l+1)%r.length]),1,.011,6),n)}),(c,l,d)=>{e.rotation.set((t?-.16:.29)+d*1.14,(t?.21:-.48)+l*1.63+.057*ue(c*.4),-.09),o&&o.rotation.set(.33+d,1.16+.22*ue(c*.24)+l,c*.12)}}const ci=s=>Qs(s,!1),di=s=>Qs(s,!0),hi=`float d=st.y-.5;
  gl_FragColor=vec4(mix(h,m,lock)+.26,(.36*line(d,6.)+1.6*line(d,37.))*(1.+.62*line(st.x-fract(time*.21),21.)));`;function pi(s){const t=V(s.root);t.scale.setScalar(.9);for(let a=0;a<4;a++){const i=a/3,o=s.plate(t,3.92,3.1,i*5.4-2.7,`
      col+=.56*vec3(.5,.71,1.)*spiral((q+vec2(.45,-.49))*vec2(2.7,3.8))
          +.49*h*spiral((q-vec2(.48,-.44))*vec2(3.2,5.));`);s.dust(o,220,49,()=>[(s.rand()-.5)*3.8,(s.rand()-.5)*3,0]);const r=V(o,i*2.35-1.17,-.74+1.28*i+.71*ue(oe*i));s.halo(r,1.42,"mix(h,m,lock)","1.6"),a===3&&s.dial(r,.38,0,50)}const e=s.mesh(t,new B(1,1,128,1),s.shader(hi,!1,`
    float s=st.x; p=vec3(s*(2.35+1.6*b)-1.17,-.74+1.28*s+(.71+1.7*a)*sin(3.141593*s)+p.y*.32,s*5.4-2.7);`));return e.frustumCulled=!1,a=>{t.rotation.set(.31,.88+.043*ue(a*.35),-.13)}}function mi(s){const t=V(s.root);s.dial(t,2.74,-.86,220).rotation.y=-.75;const e=s.shader(`float pulse=line(fract(st.x*2.7-time*.23)-.5,12.);
    gl_FragColor=vec4(mix(vec3(.21,.56,1.),h,st.x),(.12+.61*rim*rim+.55*pulse)*sin(3.14159*st.x));`);for(let c=-5;c<=5;c++){if(!c)continue;const l=new ut(Array.from({length:18},(d,h)=>{const m=h/17;return new U(m*9-4.5,c*.42+.61*ue(5*m+c*.37)+.19*Xt(11*m+c),-.6+.75*ue(4*m+c))}));s.mesh(t,new ke(l,100,.033+.04*s.rand(),10),e)}const a=new ut([[-4,-1,-.1],[-1.7,.36,.19],[.62,.94,.33],[3.3,.16,.55]].map(c=>new U(...c)));s.mesh(t,new ke(a,96,.023,8),s.shader("gl_FragColor=vec4(h+.4,.93);"));const i=s.halo(t,2.6,"h","1.7"),o=V(t),r=s.mesh(o,new wt(.92,2.4,64,1,!0),s.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.046+.53*rim*rim+.24*line(fract(st.y*7.+time*.42)-.5,13.));`));r.position.x=-1.2,r.rotation.z=-oe/2;const n=s.dial(o,.98,0,100);return n.position.x=-2.4,n.rotation.y=oe/2,s.halo(o,1.8,"m"),(c,l,d)=>{a.getPoint(c*.16%1,i.position),o.position.set(3.3+l*2,.16+d*2,.55),o.rotation.set(0,-.16,-.37)}}function ui(s){const t=V(s.root,0,-.11);t.rotation.x=.55,t.scale.setScalar(.94),s.dial(t,2.98,0,240);const e=new Oe(Array.from({length:17},(l,d)=>new F(d/29,(d/29)**2*.81)),64),a=new wt(.48,1,56,1,!0).translate(0,.5,0),i=s.shader(`float wave=line(fract(st.y*5.-time*.84)-.5,9.);
    gl_FragColor=vec4(mix(h,m,lock*.58),.054+.2*rim*rim+.24*wave+.34*pow(st.y,7.));`),o=Array.from({length:6},(l,d)=>{const h=d*oe/3,m=V(t,2.67*Xt(h),2.67*ue(h));s.mesh(m,e,s.brass);const x=_e(m,.55,.027,s.obsidian);x.rotation.x=oe/2,x.position.y=.247;for(let v=0;v<3;v++){const b=V(m);b.rotation.y=v*Mt/3;const p=new Yt(new U(.5,.21,0),new U(0,.64,0));s.mesh(b,new ke(p,1,.016,7),s.brass)}return s.mesh(m,new Y(.061,.08,.17,16),s.obsidian).position.y=.63,s.halo(m,.7,"h").position.y=.72,{mount:m,beam:s.mesh(m,a,i)}}),r=s.halo(t,3,"mix(h,m,lock)","1.65"),n=new U(0,1,0),c=n.clone();return(l,d,h)=>{t.rotation.z=l*.068,r.position.set(d*2.2,h*2,1.53),o.forEach(({mount:m,beam:x})=>{c.subVectors(r.position,m.position),x.scale.y=c.length(),m.quaternion.setFromUnitVectors(n,c.normalize())})}}function gi(s){const t=V(s.root);return t.position.y=-.61,s.dial(t,3.16,0,240).rotation.x=-oe/2,s.mesh(t,new le(2.95,96,56,0,Mt,0,oe/2),s.shader(`
    vec3 dir=unit(local),target=unit(vec3(.26,.65,.56)),q=dir-target;
    float x=17.*q.x+a*19.,y=17.*dot(q,vec3(-.5,0,.866))+b*19.;
    float wave=(cos(x)+cos(y)+cos(x+y))/3.,gain=sq(.5+.5*wave);
    float spot=exp(-24.*dot(q,q)),grid=ruling(st.x*36.)+ruling(st.y*12.);
    float fringe=line(wave-.46,18.)*(.6+.4*sin(time*2.+q.y*24.));
    vec3 col=mix(vec3(.17,.48,1.),h,gain);
    gl_FragColor=vec4(col*(.045+.39*gain*gain+.27*fringe+.19*grid+.4*rim*rim)+m*spot*(.4+gain),1.);`)),s.halo(t,2.4,"m").position.set(.26,.65,.56).setLength(2.97),e=>{t.rotation.set(.39,.12*ue(e*.28),0)}}function fi(s){const t=V(s.root);s.dial(t,2.92,-.2,240),s.mesh(t,new Te(3.21,128),s.shader(`
    float r=length(local.xy),d=max(0.,r-.79);
    vec2 dir=local.xy/max(.001,r);
    vec3 stream=vec3(dir*9.,r*.47-time*.064);
    float wind=cloud(stream),wisps=noise3(vec3(dir*134.,wind*4.+r));
    float rays=pow(wind+.27*wisps,4.)*6.+.34*wisps;
    float veil=(.32+rays)*exp(-1.68*d)+1.55*exp(-9.*d)+1.42*line(r-.82,64.);
    vec3 light=mix(h,vec3(1.,.96,.89),exp(-5.*d));
    gl_FragColor=vec4(light*veil*(1.-smoothstep(2.4,3.2,r))*(1.4-.54*lock),1.);`));const e=V(t,0,0,.26);s.mesh(e,new Y(.81,.85,.11,128),s.obsidian).rotation.x=oe/2,_e(e,.813,.016,s.brass).position.z=.056,_e(e,.746,.008,s.obsidian).position.z=.06,s.halo(e,3.5,"mix(h,vec3(1.),.43)","1.9-.83*lock").position.set(.626,.53,.092);for(let i=0;i<3;i++){const o=V(e);o.rotation.z=i*Mt/3-.17,s.mesh(o,new Je(2.14,.033,.036),s.obsidian).position.x=1.84}const a=[1.32,1.96,2.52].map((i,o)=>{const r=V(t,0,0,.06);return _e(r,i,.007,s.shader("gl_FragColor=vec4(m,.23*lock);")),s.halo(r,1.27,"m","1.75*lock*lock").position.x=i,{orbit:r,i:o}});return(i,o,r)=>{e.position.set(o*2.35,r*2.35,.26),a.forEach(({orbit:n,i:c})=>{n.rotation.z=.4+c*2.24+i*(.24-.061*c)})}}function vi(s){const t=V(s.root),{rand:e}=s;t.scale.setScalar(.91),s.dial(t,3.72,0,300),s.halo(t,6.3,"mix(h,vec3(1.,.81,.49),.31)","2.1-.65*lock").position.x=-.35,s.dust(t,16800,57,i=>{const o=e()*Mt,r=i%7,n=e()+e()-1,c=r<4?2.66+n*.32:r<6?3.17+n*.14:1.79+n*.45;return[c*Xt(o),c*ue(o)*.94,(e()-.5)*.24]},"mix(accent(),vec3(.62,.85,1.),f*f)*.68"),s.mesh(t,new me(1,3.54,160),s.shader(`
    float r=length(local.xy*vec2(1.,1.064)),w=cloud(local*3.);
    float belts=.47*line(r-2.66,4.)+.24*line(r-3.17,11.)+.13*line(r-1.79,4.);
    gl_FragColor=vec4(h,belts*(.58+w)*(.78+.22*sin(r*82.+w*6.)));`));const a=V(t);return s.halo(a,1.85,"m","1.+lock").position.set(2.2,0,.16),_e(a,.14,.012,s.brass).position.set(2.2,0,.16),(i,o,r)=>{t.rotation.set(.95+r*.83,.21,-.33+o*1.52,"ZXY"),a.rotation.z=.34+i*.21}}function bi(s){const t=V(s.root);t.rotation.set(.19,-.24,.15),s.dial(t,2.79,.08,240),Zs(t,s.brass,12,2.34,2.59,.094,.035,.017,0,!1),_e(t,2.3,.047,s.obsidian),s.mesh(t,new Te(2.4,128),s.shader(`
    vec2 q=local.xy*vec2(.52,.63); float r=length(q);
    gl_FragColor=vec4(mix(h+.24,vec3(.34,.58,1.),smoothstep(.06,.68,r))*spiral(q)*1.8,1.);`)).position.z=-.29,s.halo(t,2.55,"h","1.5").position.z=-.21;const e=new B(1,1,16,40),a=s.shader(`float bevel=min(st.x,1.-st.x),edge=min(bevel,st.y);
    float grain=.93+.07*sin(845.*length(local.xy)+17.*st.x);
    float polish=line(st.x-.72+.38*st.y,6.)+.4*line(st.y-.1,7.);
    vec3 slate=vec3(.063,.093,.14)*(.53+st.x+polish);
    vec3 trim=mix(h,vec3(1.),.23)*(.46+.49*polish)*smoothstep(.84,.99,st.x);
    gl_FragColor=vec4(grain*(slate+trim)+h*(.56*line(st.y,82.)+.31*line(edge,76.)),1.);`,!0,`
      float aperture=clamp(1.38+1.53*a+.29*lock,.26,2.03);
      float ang=st.x*.52359878+.8*st.y-.19*st.y*st.y-.42*a;
      float r=mix(aperture,2.36,st.y);
      p=vec3(r*cos(ang),r*sin(ang),.015+.043*st.x);`),i=new Y(.046,.046,.09,18);for(let o=0;o<12;o++){const r=V(t);r.rotation.z=(o+.5)*oe/6,s.mesh(r,e,a).frustumCulled=!1;const n=s.mesh(r,i,s.obsidian);n.rotation.x=oe/2,n.position.x=2.46}return s.dust(t,590,86,()=>[(s.rand()-.5)*4.4,s.rand()*5,s.rand()*1.34+.1],"mix(accent(),mint(),f)*smoothstep(0.,.6,2.45-length(local.xy))","p.y=mod(p.y-time*(.57+f)+b,5.)-2.5;"),(o,r)=>{t.rotation.z=.15+r*.42+.024*ue(o*.4)}}function yi(s){const t=V(s.root);t.scale.setScalar(.81),t.position.y=-.29;const e=Array.from({length:5},(a,i)=>{const o=s.plate(t,3.65,3.16,0,`
      col+=mix(h,vec3(.45,.7,1.),length(q)*.72)*spiral(q*vec2(1.,1.19))*1.28;
      ${i===2?`float ray=q.y-.6*q.x+.17;
        col+=vec3(1.,.067,.14)*(.096+1.9*line(ray,124.)+.5*line(ray,15.)+.67*line(edge,52.));`:""}`);return s.halo(o,1.42,i===2?"vec3(1.,.12,.21)":"h"),s.dust(o,180,51,()=>[(s.rand()-.5)*3.58,(s.rand()-.5)*3.1,0]),o});return(a,i,o,r)=>{t.rotation.set(.34,.81+.04*ue(a*.32),-.09),e.forEach((n,c)=>{const l=c===2?Math.max(0,.64-o)+.34*r:0;n.position.set((c-2)*i*.79,l*1.91,(c-2)*(1.12-.43*r)),n.rotation.z=l*.38})}}const xi=new Map([["constellation_recall",[["Viewing Azimuth","Depth Focus",.58,.46,ci],["Meridian Yaw","Ecliptic Tilt",.44,.64,di]]],["blink_spotter",[["Curvature Fit","Target Aim",.64,.5,pi],["Intercept X","Intercept Y",.42,.58,mi]]],["radio_triangulation",[["Array Azimuth","Beam Elevation",.62,.48,ui],["Phase Delay A","Phase Delay B",.52,.6,gi]]],["coronagraph_mask",[["Occulter X","Occulter Y",.5,.5,fi],["Null Phase","Disk Tilt",.6,.44,vi]]],["exposure_stacker",[["Shutter Aperture","Sigma Clip",.66,.52,bi],["Stack Align","Eject Bad Frame",.54,.22,yi]]]]);function wi(s,t){return Kt(xi.get(s)?.[t==="b"?0:1],.35)}function Kt(s,t){if(!s)return null;const[e,a,i,o,r]=s,n=li(),c=r(n);return{root:n.root,cameraPos:[0,t,8.8],cameraLookAt:[0,0,0],fov:40,tuneLabel:e,tuneBLabel:a,update(l){const d=l.tune01-i,h=l.tuneB01-o,m=l.reducedMotion?0:l.t,x=ni(-14*(d*d+h*h));return n.frame(m,d,h,x,1-He.smoothstep(l.warmth01,.22,.9)),n.root.rotation.set(-l.pointerY*.05,l.pointerX*.08,0),c(m,d,h,x),x},dispose(){const l=new Set([n.brass,n.obsidian,n.glass]);n.root.traverse(d=>{(d instanceof $||d instanceof pe||d instanceof xt)&&(l.add(d.geometry),Array.isArray(d.material)?d.material.forEach(h=>l.add(h)):l.add(d.material))}),l.forEach(d=>d.dispose()),n.root.clear()}}}const{attach:Js,casting:bt,ring:ne}=yt,{PI:ee,sin:K,cos:re}=Math,Ee=ee*2,Ce=(s,t)=>Array.from({length:s},(e,a)=>t(a)),R=(s,t=0,e=0,a=0)=>Js(s,new Q,t,e,a);function Si(s){const{mesh:t,shader:e,halo:a}=s;let i;function o(c,l,d){const h=t(c,i??=new le(1,64,40),d);return h.scale.setScalar(l),h}function r(c,l,d=!1){const h=R(c),m=d?"vec3(.39,.73,1.)":"h";return o(h,l,e(`vec3 q=local*5.+time*.13; float s=noise3(q+noise3(q*1.7));
      float cell=cloud(6.*q+2.*s), heat=.61*s+.83*cell+.21*noise3(q*22.);
      vec3 fire=mix(${m}*vec3(.54,.24,.14),${m},smoothstep(.41,.89,heat));
      fire+=vec3(1.,.94,.83)*smoothstep(.82,1.17,heat);
      gl_FragColor=vec4(fire*(.42+.73*sqrt(face))+.52*pow(rim,3.)*${m},1.);`,!0)),t(h,new B(2,2),e(`vec2 q=local.xy;
      float d=length(q),u=atan(q.y,q.x+.00001),e=abs(d-.4);
      float plume=cloud(vec3(q/max(.01,d)*9.,d*5.-time*.31));
      float rays=sq(sin(53.*u+plume*5.))+.5*sq(sin(127.*u));
      gl_FragColor=vec4(${m},(.29+sq(plume)*rays*1.93)*line(e,14.)+.68*line(e,76.));`,!1,"",!0)).scale.setScalar(l*2.5),a(h,1.15+l*7.6,m,"1.46"),h}function n(c,l,d=160){const h=t(c,new B(1,1,d,1),e(`float d=abs(st.y-.5);
      float wake=line(st.x-fract(.23*time),27.);
      gl_FragColor=vec4(h+.32,(.46*exp(-6.*d)+1.7*exp(-28.*d))*(.81+.42*lock+.54*wake));`));h.frustumCulled=!1;const m=h.geometry.attributes.position;return x=>{for(let v=0;v<=d;v++){const{x:b,y:p,z:g}=x(v/d);m.setXYZ(v,b,p+l,g),m.setXYZ(v+d+1,b,p-l,g)}m.needsUpdate=!0}}return{...s,ball:o,star:r,ribbon:n}}function ea(s,t){const e=R(s.root,0,t?.53:.42);e.rotation.set(-.98,0,t?.14:0,"ZXY");const a=(r,n)=>t?-1.02/Math.hypot(r+.89,n,.43)-.81/Math.hypot(r-1.17,n,.38):-1.32/Math.hypot(r,n,.48),i=new B(1,1,192,112),o=i.attributes.position;for(let r=0;r<o.count;r++){const n=o.getX(r),c=o.getY(r),l=.1+4.1*(c+.5),d=t?n*9:l*re(n*Ee),h=t?c*6.7:l*K(n*Ee);o.setXYZ(r,d,h,a(d,h))}return i.computeVertexNormals(),s.mesh(e,i,s.shader(`vec2 q=st*vec2(${t?"42.,32.":"72.,24."});
    float grid=max(ruling(q.x),ruling(q.y));
    float fall=1.-smoothstep(3.55,4.52,length(local.xy));
    float wave=line(fract(-local.z*3.-time*.21)-.5,9.);
    float contour=ruling(local.z*8.);
    gl_FragColor=vec4(mix(h,vec3(.32,.54,1.),.43*rim),fall*(.03+.16*rim*rim+.35*grid+.17*contour+.21*wave));`)),{bed:e,potential:a}}function Mi(s){const{bed:t}=ea(s,!1);s.dial(t,4.12,-.35,320),s.mesh(t,new le(1,96,48),s.glass).scale.set(1.73,1.73,.42),s.star(t,.31).position.z=-2.35,s.dust(t,2700,76,()=>{const a=s.rand()**2,i=s.rand()*Ee;return[a*re(i),a*K(i),-2.35+s.rand()*a]});const e=Ce(3,()=>s.mesh(t,new B(1,1,256,1),s.shader(`
      float d=abs(st.y-.5), caustic=.5+.5*sin(st.x*25.13274+time*.31);
      float focus=exp(-abs(b)*10.), ray=ruling(st.x*140.);
      float l=exp(-d*(7.+focus*58.))*(.48+focus*1.6)+.26*exp(-d*6.);
      gl_FragColor=vec4(h+.31,(l+.17*ray)*mix(.21+.79*smoothstep(.22,.6,caustic),1.,lock));`,!1,`float t=st.x*6.2831853,r=1.38+p.y*.46+a*.39*cos(3.*t)+b*.47*sin(t*2.);
      p=vec3(r*cos(t),r*sin(t),b*.6*cos(t*3.));`)));return(a,i,o,r)=>e.forEach((n,c)=>{n.rotation.z=a*.053+(c-1)*i*4,n.scale.setScalar(1.36+(c-1)*(.57*(1-r)+.32*o)),n.position.z=(c-1)*(.47*(1-r)+o)})}function _i(s){const t=R(s.root);t.rotation.set(.24,.99,-.17,"ZXY"),s.star(t,.13).position.z=-3.1;const e=Ce(3,i=>{const o=1.16+i*.29,r=R(t);bt(r,s.obsidian,16,o,o+.22,.32,.014,.022,0,!1),bt(r,s.brass,8,o+.02,o+.15,.36,.088,.013,0,!1);for(const c of[-.21,.21])ne(r,o,.034,s.brass).position.z=c;s.dial(r,o+.21,.21),s.star(r,.046).position.set(0,o+.2,.22);const n=Ce(50,c=>{const l=Math.min(c,49-c)/24,d=i===1?l*l:1-l*l;return new F(l*o,(c<25?1:-1)*(.034+.29*d))});if(s.mesh(r,new Oe(n,96).rotateX(ee/2),s.glass),i===2){const c=n.map(({x:l,y:d},h)=>new F(l,h<25?.45-.07*(l/o)**2:-d+.012));s.mesh(r,new Oe(c,96).rotateX(ee/2),s.glass),ne(r,o,.024,s.brass).position.z=.38}return r}),a=s.dial(t,.84,3.25,100);return s.mesh(a,new Te(.77,90),s.shader(`
    float r=length(local.xy),d=r-abs(b*1.8);
    gl_FragColor=vec4(h+.19,.13*ruling(8.*r)+line(d,54.)+.43*line(d,9.));`)),s.halo(a,2.71,"h",".1+1.6*lock"),s.mesh(t,new B(1,1,96,4),s.shader(`
    float ray=ruling(st.x*18.), shoulder=line(fract(st.x*18.+.5)-.5,13.);
    gl_FragColor=vec4(h+.21,.035+.086*ruling(st.x*72.)+.93*ray+.39*shoulder);`,!1,`float i=st.y*4., phi=st.x*6.2831853+st.y*a*3., rack=1.84+b*1.25;
    float r=i<.5?0.:i<1.5?.86:i<2.5?1.17:i<3.5?.73:b*1.8;
    p=vec3(r*cos(phi),r*sin(phi),i<.5?-3.1:i>3.5?3.25:(i-2.)*rack);`)),(i,o,r)=>{const n=1.84+r*1.25;e.forEach((c,l)=>{c.position.z=(l-1)*n,c.rotation.z=o*(l-1)*5+i*.05})}}function ta(s,t,e){s.dust(t,16500,63,a=>{const i=s.rand(),o=e*i,r=s.rand()+s.rand()-1,n=ee*(a%2)+6.7*Math.log(1+i*2.4)+r*(a%5?.68:4);return[o*re(n),o*K(n),(s.rand()-.5)*(.09+.24*(1-i)**4)]}),s.mesh(t,new B(2,2),s.shader(`float r=length(local.xy);
    vec2 q=local.xy/max(.0001,r); float angle=6.7*log(1.+r*2.4);
    float lane=dot(q,vec2(-sin(angle),cos(angle)));
    float gas=noise3(vec3(local.xy*15.,time*.04));
    gl_FragColor=vec4(mix(h,vec3(.44,.55,1.),r),
      (1.-smoothstep(.72,1.,r))*(.36*exp(-19.*lane*lane)*gas+.27*exp(-5.*r)));`)).scale.setScalar(e),s.star(t,e*.087)}function ws(s,t){const{bed:e,potential:a}=t?{bed:R(s.root),potential:()=>0}:ea(s,!0);if(t){e.rotation.set(-1.06,0,.19,"ZXY"),ta(s,e,4.05);for(const d of[-2.32,1.94]){const h=R(e,d,-.46,.22);s.dust(h,880,97,()=>Ce(3,()=>.48*(s.rand()+s.rand()-1))),s.ball(h,.51,s.glass)}}else s.star(e,.32).position.set(-.89,0,-2.42),s.star(e,.23,!0).position.set(1.17,0,-2.3);const i=s.star(e,.091),o=s.ribbon(e,.25),r=R(e),n=R(e),c=new U(1,0,0);s.dust(n,485,92,()=>[s.rand(),s.rand()-.5,s.rand()-.5],"mix(accent(),vec3(1.),.53)*(1.-abs(local.x))",`
      float age=fract(position.x+time*1.51);
      p=vec3(-age,position.y*age*.54,position.z*age*.54);`),s.mesh(i,new wt(.134,.44,8).rotateZ(-ee/2),s.brass),s.halo(i,2.87,"h","1.8"),r.rotation.set(.36,-.72,0),s.dial(r,.5,0,50),ne(r,.31,.024,s.shader("gl_FragColor=vec4(mix(h,m,lock),1.);")),s.mesh(r,new Te(.39,64),s.glass);const l=new U;return(d,h,m,x)=>{const v=u=>{const f=7.6*(u-.5),y=-1.54+2.95*u+3.5*h*u+(t?0:1.34*K(Ee*u));return l.set(f,y,a(f,y)+.16+(t?1.97:.17)*K(ee*u)+m*u*2.48)},b=(.42+d*(.16+.14*m))%1,p=b-.043*K(Ee*b);o(v),i.position.copy(v(p)),n.position.copy(i.position);const g=v(p+.001).sub(i.position).normalize();n.quaternion.setFromUnitVectors(c,g),i.quaternion.copy(n.quaternion),n.scale.setScalar(.32+1.37*Math.exp(-64*(p-.5)**2)),r.position.set(3.8,1.41,a(3.8,1.41)+.16),r.rotation.z=d*.54,r.scale.setScalar(1+x*.14)}}function Ss(s,t){const e=R(s.root,0,t?0:.46),a=s.star(e,t?.79:1.77),i=Ce(2,n=>{const c=2.43+.82*n,l=R(e),d=R(l);if(s.ball(d,1,s.shader(`float band=noise3(local*vec3(4.,4.,19.)+time*.09);
      gl_FragColor=vec4(vec3(.008,.015,.035)+h*(.057*band+.63*pow(rim,4.)),1.);`,!0)),n||(s.mesh(d,new me(1.21,2.13,144),s.shader(`
      float r=length(local.xy);
      float dust=.41+.28*sin(r*43.)+.14*sin(r*91.);
      if (abs(r-1.74)<.047) discard;
      gl_FragColor=vec4(mix(h,vec3(1.),.29)*dust,1.);`)).rotation.x=.55),t){ne(l,c,.033,s.brass),ne(l,c-.11,.069,s.glass),s.dial(l,c+.14);for(const h of[-1,1])s.star(l,.051).position.x=h*c}else ne(l,c,.009,s.glass);return{radius:c,world:d,track:l,tilt:.17-.32*n,size:n?.68:1,offset:(n?-1:1)*(t?Math.asin(.54/c):.32),period:(c/2.43)**1.5}});if(t){e.scale.setScalar(.85);const n=R(e);n.rotation.set(-.83,.31,-.52),bt(n,s.brass,12,3.55,3.64,.082,.049,.016,0,!1),s.dial(n,3.52);for(const c of[-.54,.54])s.star(e,.043,!0).position.set(c,0,.85)}if(!t){const n=s.plate(s.root,7.76,1.37,.21,`
      col+=h*(.3*line(q.x,95.)+.24*line(q.y-.51,42.));`);n.position.y=-2.18}const o=t?null:s.ribbon(s.root,.124,384),r=new U;return(n,c,l)=>{a.rotation.y=n*.084;const d=.45/(1+.85*c),h=n*d+c*3.5,m=.225+l*.235;i.forEach(({radius:x,world:v,track:b,tilt:p,period:g,offset:u,size:f},y)=>{b.rotation.set(ee/2+(t?1.93*l:p),0,y?-.16:.08,"ZXY");const M=h/g+u;v.position.set(x*K(M),x*re(M),0),v.scale.setScalar(m*f)}),o?.(x=>{let v=0;for(const{radius:b,tilt:p,period:g,offset:u,size:f}of i){const y=(h+(x-.5)*40*d)/g+u;if(re(y)<=0)continue;const M=b*Math.hypot(K(y),re(y)*K(p)),w=m*f,P=1-He.smoothstep(M,1.77-w,1.77+w),k=f===1?.35*(1-He.smoothstep(M,1.77-2*w,1.77+2*w)):0;v+=(P+k)*w*w*(.48+.52*Math.sqrt(Math.max(0,1-(M/1.77)**2)))}return r.set(7.5*(x-.5),-1.83-.89*(1-Math.exp(-8*v)),.25)})}}function ki(s){const t=R(s.root,0,.32);t.rotation.x=-.72,s.dial(t,3.29);const e=R(t),a=s.star(e,.78),i=s.star(e,.36,!0),o=R(s.root,0,.32,.45);ne(e,.11,.018,s.brass),ne(o,.18,.023,s.brass);for(const l of[0,ee/2])s.mesh(o,new Y(.013,.013,.68),s.brass).rotation.z=l;const r=s.mesh(e,new B(1,1,160,80),s.shader(`
    vec3 normalView=unit(cross(dFdx(V),dFdy(V)));
    float edge=1.-min(1.,abs(dot(normalView,unit(V))));
    float filament=pow(.5+.5*cos(st.y*94.24778+st.x*16.-time*2.),6.);
    gl_FragColor=vec4(mix(h,vec3(.32,.68,1.),st.x),.048+.74*edge*edge+.23*filament);`,!1,`float x=p.x*2.,r=sqrt(max(0.,1.-x*x))*(.12+1.62*abs(x))*(1.-x*.32);
    p=vec3(x*2.,r*cos(st.y*6.2831853),r*sin(st.y*6.2831853));`)),n=s.mesh(e,new B(1,1,144,40),s.shader(`
    float x=st.x,u=st.y*6.2831853, wind=5.*u-29.*x+time*4.;
    float knot=pow(.5+.5*cos(wind+sin(11.*x-time)),6.);
    float core=line(x-.51,5.);
    gl_FragColor=vec4(mix(h,vec3(.34,.67,1.),smoothstep(.34,.91,x))+.21,.13+.47*knot+.19*core);`,!1,`float x=st.x,u=st.y*6.2831853, r=.069+.13*sq(2.*x-1.);
    p=vec3(x,r*cos(u)+.25*sin(6.2831853*x)*x,r*sin(u)+.09);`));s.dust(n,1300,53,()=>[s.rand(),s.rand()-.5,s.rand()-.5],"mix(accent(),vec3(.46,.79,1.),local.x)",`
    float x=fract(position.x+time*.38), angle=x*17.+time;
    p=vec3(x,.26*sin(6.2831853*x)*x+.12*cos(angle),.12*sin(angle)+.09);
    p.yz+=.18*position.yz;`);const c=R(e);return c.rotation.x=.27,s.dust(c,2600,57,()=>{const l=s.rand()*Ee,d=.41+s.rand()*.39;return[d*re(l),d*K(l),s.rand()*.08]}),(l,d,h)=>{const m=2.77+d*1.36,x=.61+h*.81,v=-m*x/(1+x),b=m+v;e.position.set(d*.84,h*1.13,0),e.rotation.z=l*.38+.24,n.position.x=v,n.scale.x=m,a.position.x=v,i.position.x=c.position.x=b,c.rotation.z=l*1.34,i.scale.setScalar(Math.cbrt(x/.61)),r.scale.x=m/2.52,r.position.x=v+.58*m}}function Pi(s){const t=R(s.root,0,-1.41);t.rotation.x=-1.39,s.dial(t,3.13,.1,360),bt(t,s.obsidian,12,2.81,3.23,.14,.02,.014,0,!1);for(const o of[2.78,3.23])ne(t,o,.038,s.brass);const e=R(s.root,0,1.27),a=R(s.root,0,1.27,.18);s.dial(a,.54,0,60),s.ball(a,.18,s.brass),s.mesh(s.root,new Y(.044,.24,2.81),s.brass).position.y=-.1;for(const o of[-.081,.081]){const r=s.mesh(e,new Y(.032,.032,6.32),s.brass);r.rotation.z=ee/2,r.position.y=o}const i=[-1,1].map(o=>{const r=R(e),n=R(r,0,-1.58);return s.ball(r,.127,s.brass),s.mesh(r,new Y(.014,.014,1.58),s.brass).position.y=-.79,s.dial(n,.86,0,90),s.star(n,.49,o>0),ne(n,.73,.028,s.brass),s.ball(n,.72,s.glass),ne(n,.74,.017,s.brass).rotation.y=.97,{joint:r,pan:n,side:o}});return(o,r,n,c)=>{const d=-.16*((2.22-1.17*r)*(1+.53*n)-(2.22+1.17*r)*(1-.53*n))+.036*(1-c)*K(o*2);e.rotation.z=d;for(const{joint:h,pan:m,side:x}of i)h.position.x=x*2.22-1.17*r,h.rotation.z=-d,m.scale.setScalar(Math.cbrt(1+.53*x*n)),m.rotation.y=.37*K(o*.41)}}function sa(s,t,e,a){s.mesh(t,new B(2,2),s.shader(`
    float r=length(local.xy),beat=fract(${a}),d=fract(3.*r-beat+.5)-.5;
    float fade=1.-smoothstep(.21,1.,r);
    gl_FragColor=vec4(mix(h,vec3(.45,.72,1.),${e%2}.0),fade*(.91*line(d,14.)+.17*line(d,3.)));`))}function Ci(s){const t=R(s.root);t.rotation.set(-1.04,-.11,-.36,"ZXY"),ta(s,t,1.74);const e=new U(-3.41,-.36,-3.2);s.star(s.root,.16,!0).position.copy(e);const a=Ce(4,i=>{const o=i*ee/2+.46,r=re(o),n=K(o),c=new U(1.33+1.84*r,1.8*n,2.04),l=new Fa(e,new U(-2,n*(2+i*.46),-2),new U(r*2.68,n*2.84,.71),c),d=l.getLength()/10,h=d*K(2*i),m=s.star(s.root,.103);m.position.copy(c),s.dial(m,.24,0,30);const x=`.38*time+.53+${(i*.54).toFixed(3)}*a+(${h.toFixed(5)})*b`;return sa(s,R(s.root,c.x,c.y,c.z),i,x),s.mesh(s.root,new ke(l,128,.074,12),s.shader(`
      float d=abs(st.x-fract(${x}));
      gl_FragColor=vec4(h+.19,.072+.52*pow(face,12.)+.83*exp(-31.*d));`)),s.mesh(s.root,new ke(l,128,.014,6),s.shader("gl_FragColor=vec4(h+.25,.82);")),{arc:l,image:m,bead:s.star(s.root,.057),skew:h}});return(i,o,r,n)=>{t.rotation.z=-.36+.051*i,a.forEach(({arc:c,bead:l,image:d,skew:h},m)=>{const x=(.38*i+.53+o*m*.54+r*h+2)%1;c.getPointAt(x,l.position),d.scale.setScalar(.81+(.64+n)*x**10)})}}function Ti(s){const t=R(s.root);t.rotation.x=-.44,s.ball(t,.73,s.obsidian);const e=s.mesh(t,new B(1,1,320,64),s.shader(`
    float fold=pow(.5+.5*cos(st.y*119.38+time),8.);
    float edge=exp(-abs(st.y-.5)*67.);
    gl_FragColor=vec4(mix(h,vec3(.38,.57,1.),st.y),.046+.19*fold+edge+.19*pow(abs(cos(st.x*12.566)),28.));`,!1,`float t=st.x*6.2831853,d=p.y*3.141593,r=2.69*cos(d);
    vec2 q=vec2(cos(t),sin(t)); p=vec3(q*q*q*r,sin(d)*1.44);`)),a=Ce(4,i=>{const o=R(t);return sa(s,o,i,`(time*3.1+${i}.0*b*3.6)/6.2831853`),{image:o,light:s.star(o,.133)}});return s.dial(t,3.04,0,300),s.mesh(t,new le(.92,80,48),s.glass),s.halo(t,4.51,"h",".86+lock"),(i,o,r)=>{e.rotation.z=i*.16+.34,a.forEach(({image:n,light:c},l)=>{const d=e.rotation.z+l*ee/2+o*1.58,h=i*3.1+l*r*3.6;n.position.set(2.69*re(d),2.69*K(d),.49*K(r*4+l*ee)),c.scale.setScalar(.69+1.16*(.5+.5*re(h))**4)})}}function Ai(s){const t=R(s.root),e=R(t),a=R(s.root);t.rotation.z=-.38,e.rotation.z=.47,a.rotation.set(-1.15,0,.34,"ZXY"),s.star(t,.48,!0),s.dial(a,2.96,0,240),ne(a,2.69,.031,s.brass);for(const n of[-1,1]){const c=R(e,0,n*.47);s.halo(c,2.13,"mix(h,vec3(1.),.61)","1.29"),ne(c,.147,.018,s.glass).rotation.x=ee/2}const i=s.star(a,.096),o=s.star(a,.052,!0);s.mesh(a,new me(.62,2.67,144),s.shader(`
    float r=length(local.xy),q=atan(local.y,local.x);
    float wave=fract(r*2.-time*(.8+.51*b)-a-.74*b);
    gl_FragColor=vec4(h,(.23+.46*sq(cos(q-time*2.12)))*line(wave-.5,14.)+.09*ruling(q*18.));`));const r=s.shader("gl_FragColor=vec4(mix(h,vec3(.24,.56,1.),.42),.11+.42*face*face);");for(const n of[1.32,2.11]){const c=new ut(Ce(65,d=>{const h=.32+(ee-.64)*d/64;return new U(n*K(h)**3,n*K(h)**2*re(h),0)})),l=new ke(c,80,.009,5);Ce(12,d=>s.mesh(e,l,r).rotation.y=Ee*d/12)}for(const n of[-1,1]){const c=R(e);c.rotation.z=n>0?0:ee;for(const l of[.085,.34,.82]){const d=s.mesh(c,new Y(l,.042,3.12,72,1,!0),s.shader(`
        float wave=.5+.5*sin(st.y*49.-time*(7.+b*6.));
        float strands=ruling(43.*st.x+st.y*1.6-time*.29);
        float shock=pow(wave,9.);
        gl_FragColor=vec4(mix(vec3(.23,.58,1.),h,st.y),(.14+.44*rim*rim+.28*strands+.46*shock)*(1.-st.y*st.y));`));d.position.y=1.56}}return(n,c,l,d)=>{t.rotation.y=n*2.12+.36,e.rotation.z=.47+c*.64;const h=t.rotation.y+c*Ee+l*(1.35*n+1.2);i.position.set(2.72*re(h),2.72*K(h),0),o.position.set(2.91*re(t.rotation.y),2.91*K(t.rotation.y),0),i.scale.setScalar(1+.68*d)}}function qi(s){const t=R(s.root,0,-.36);t.scale.setScalar(.88),t.rotation.set(.47,-.16,-.045);const e=s.plate(t,7.53,5.23,0);e.rotation.x=-ee/2,e.position.y=-1.31;for(const o of[-1,1]){const r=s.dial(t,.32,0,40);r.position.set(o*3.58,-.37,2.44),s.halo(r,1.42)}const a=s.shader(`float d=1.-st.y;
    vec3 glow=mix(h,vec3(.47,.74,1.),smoothstep(-2.,2.,local.z));
    float crest=exp(-d*91.)+.43*exp(-d*17.);
    float echo=line(d-.14,114.)+.51*line(d-.24,93.);
    glow*=.86+.44*sq(cos(local.z*2.-time*1.7));
    gl_FragColor=vec4(vec3(.012,.029,.048)+glow*(.018+.38*echo+crest*(.83+.41*lock))+.19*crest,1.);`,!0,`float j=float(gl_InstanceID), z=j/47.-.5, x=p.x*7.1;
    float dx=x-3.5*a-6.*b*z-.36*(1.-lock)*sin(time*2.+j*.87);
    float pulse=exp(-sq(dx*2.7))+.37*exp(-sq((dx+.43)*2.1));
    float ripple=noise3(vec3(x*9.,j,time*.74))-.5;
    float height=pulse*(1.39+.34*cos(j*.46-time*2.)+.56*ripple)+.12*ripple+.38*exp(-sq((dx-1.14-.35*b)*3.2));
    p=vec3(x,height+(st.y-1.)*1.94-z*1.29,z*4.86);`),i=Js(t,new Da(new B(1,1,320,1),a,48));return i.frustumCulled=!1,i.geometry.addEventListener("dispose",()=>i.dispose()),(o,r,n)=>{t.rotation.y=-.16+.23*n,t.rotation.z=.061*r+.031*K(o*.31)}}const Ei=new Map([["lens_focus",[["Caustic angle","Focal plane",.68,.39,Mi],["Ring phase","Focus distance",.37,.72,_i]]],["gravity_slingshot",[["Launch angle","Thrust",.61,.44,s=>ws(s,!1)],["Azimuth","Speed",.42,.69,s=>ws(s,!0)]]],["exoplanet_transit",[["Period","Radius ratio",.69,.55,s=>Ss(s,!1)],["Phase","Inclination",.32,.74,s=>Ss(s,!0)]]],["binary_mass_scale",[["Orbit radius","Mass ratio",.56,.36,ki],["Lever arm","Counterweight",.64,.48,Pi]]],["einstein_cross",[["Time delay","Cadence",.43,.73,Ci],["Caustic phase","Flash delay",.71,.44,Ti]]],["pulsar_echo",[["Detector phase","Beat rate",.39,.62,Ai],["Phase","Period",.66,.34,qi]]]]);function Li(s,t){const e=Ei.get(s)?.[t==="b"?0:1];if(!e)return null;const[a,i,o,r,n]=e,c=Kt([a,i,o,r,l=>n(Si(l))],0);return c&&{...c,cameraPos:[0,0,10],fov:37}}const{attach:Ii,ring:aa}=yt,{PI:xe,sin:ie,cos:ze}=Math,je=xe*2,H=(s,t=0,e=0,a=0)=>Ii(s,new Q,t,e,a),he="vec3(.21,.72,1.)",Nt="vec3(1.,.073,.17)";function oa(s,t,e){const a=H(t);return s.mesh(a,new le(e,72,48),s.shader(`
    vec3 q=unit(local)*5.7+time*.12;
    float cell=noise3(q+noise3(q*1.6)),boil=cloud(q*4.6+cell*3.);
    float flux=.56*cell+.79*boil+.2*noise3(q*18.);
    vec3 fire=mix(h*vec3(.66,.27,.15),h,smoothstep(.35,.91,flux));
    fire+=vec3(1.,.92,.8)*smoothstep(.72,1.19,flux);
    gl_FragColor=vec4(fire*(.43+.75*sqrt(face))+.47*pow(rim,2.4)*h,1.);`,!0)),s.halo(a,e*6.8,"h","1.65"),a}function Bi(s){const t=H(s.root,0,-.17);t.rotation.set(-.12,1.14,.12,"ZXY");const e=oa(s,t,1.17);e.position.z=-3.1,s.dial(t,1.69,-3.1,130);const a=s.shader(`float d=length(local.xy)-1.;
    gl_FragColor=vec4(mix(h,m,lock*.58),.41*line(d,13.)+1.6*line(d,106.));`),i=Array.from({length:6},(o,r)=>{const n=r*1.01-2.12,c=s.dial(t,1.48+r*.082,n,120),l=s.mesh(c,new me(.65,1.31,128),a);return l.position.z=.08,l});return s.dust(t,2100,57,()=>{const o=s.rand()*6.2-3.1,r=s.rand()*je,n=.61+s.rand()*.67;return[n*ze(r),n*ie(r),o]},"accent()*(.19+.78*sq(cos(.5*(time*(2.6+a*3.)-(local.z+3.1)*(1.26+b)))))"),(o,r,n)=>{const c=o*(2.6+r*3);e.scale.setScalar(1+.124*ze(c)),i.forEach((l,d)=>{const h=.5+.5*ze(c-(d+1)*(1.26+n));l.scale.setScalar(.68+d*.061+.51*h)})}}function Ri(s){const t=H(s.root,0,.078),e=c=>Math.log2(1+c*.36)*3.54-2.41,a=c=>1.24*c,i=c=>.58*c,o=c=>-.49*c;for(const c of[-1,1]){const l=h=>new U(a(h),i(h)+c*.56,o(h)-.12),d=new Yt(l(e(0)),l(e(5)));s.mesh(t,new ke(d,1,.028,10),s.brass)}const r=Array.from({length:6},(c,l)=>{const d=e(l),h=1.04-l*.081,m=s.plate(t,1.68*h,1.94*h,o(d),`
      float r=length(q*vec2(.88,1.)),pulse=fract(time*.46);
      col+=h*(.68*line(r-pulse,26.)*(1.-pulse)+.16*line(r-.57,74.));`);m.position.set(a(d),i(d),o(d)),m.rotation.y=-.37;const x=oa(s,m,h*.19);return s.halo(m,h*2.7,"h","1.2"),s.dial(m,h*.57,0,70),x}),n=s.dial(t,.89,.1,100);return n.rotation.y=-.37,(c,l,d)=>{const h=e(3+l*4.2);n.position.set(a(h),i(h),o(h)+.13),n.scale.setScalar(1+d*.62),r.forEach((m,x)=>m.scale.setScalar(1+.15*ie(c*2.6+x*.94)))}}function $i(s){const t=H(s.root);t.rotation.set(.16,.91,.17,"ZXY");const e=H(t,0,0,-1.34),a=s.halo(e,4.7,"mix(h,vec3(1.),.36)","1.91"),i="clamp(1.02+a*1.3+.38*sin(time*1.16),.15,1.9)",o=s.mesh(e,new B(1,1,152,52),s.shader(`
    gl_FragColor=vec4(h,(.042+.14*ruling(st.x*40.)+.11*ruling(st.y*14.))*(1.-st.y));`,!1,`
      float D=${i},theta=st.x*6.2831853,r=st.y*sqrt(D*D+6.6*D);
      p=vec3(r*cos(theta),r*sin(theta),(r*r-D*D)/(2.*D));`));return o.frustumCulled=!1,[-.35,.49,1.54,2.55].forEach((r,n)=>{const c=r.toFixed(2),l=s.mesh(e,new B(5.5,5.5,40,40),s.shader(`
      float D=${i},r=length(local.xy),d=length(local)-local.z-D;
      float w=cloud(local*2.6+2.3),grain=noise3(local*32.);
      float env=1.-smoothstep(2.27,2.75,r);
      vec3 tint=mix(h,${he},smoothstep(0.,2.8,local.z)*.81);
      float echo=.68*line(d,8.)+1.64*line(d,67.);
      gl_FragColor=vec4(tint,env*(.094*w+.21*smoothstep(.42,.8,w)+echo*(.26+w*grain*2.)));`,!1,`p.z=${c}+p.y*b*${(n*.27-.38).toFixed(2)};`));l.frustumCulled=!1}),s.dial(e,2.41,-.56,200),(r,n,c,l)=>{a.scale.setScalar(3.2+l*1.5+.18*ie(r*2.32))}}function Di(s){const t=H(s.root);t.rotation.z=.29;const e=H(t),a=new le(1,144,104),i=s.shader(`
    vec3 p=local*2.17;
    float w=cloud(p),f=cloud(p*2.43+w*2.4),lane=abs(w+.21*f-.594);
    float filament=exp(-lane*94.)+.31*line(lane-.044,126.);
    float knots=smoothstep(.37,.73,f),heat=.12+filament*(.49+1.39*knots);
    vec3 col=mix(vec3(1.,.18,.066),h,.37+f*.59);
    gl_FragColor=vec4(col,heat*(.19+rim*.88)*(.36+.77*knots));`,!1,`
      float warp=cloud(p*3.+1.42); p*=1.53+warp*1.1;
      p.x*=1.24; p.y*=.87;`);for(let n=0;n<3;n++){const c=s.mesh(e,a,i);c.rotation.y=n*2.13,c.scale.setScalar(1-n*.125)}s.dust(e,5500,66,()=>{const n=je*s.rand(),c=2*s.rand()-1,l=Math.sqrt(1-c*c),d=1.48+s.rand()*.76;return[l*d*ze(n)*1.24,c*d*.87,l*d*ie(n)]},"mix(accent(),vec3(1.,.28,.19),.54)*.6"),s.mesh(t,a,s.shader(`float w=cloud(local*3.+time*.07);
    gl_FragColor=vec4(${he},face*face*(.09+.81*w*w));`)).scale.set(2.03,1.49,1.65);const o=H(t);o.rotation.set(.46,0,.39);for(let n=1;n<=5;n++){const c=aa(o,.17+n*.092,.016,s.shader(`gl_FragColor=vec4(${he},.21+.42*rim);`));c.rotation.x=xe/2}s.mesh(o,new B(.72,3.8),s.shader(`
    float w=abs(st.x-.5)/(.19+abs(st.y-.5));
    gl_FragColor=vec4(${he},(.83*line(w,19.)+.34*line(w,5.))*sin(st.y*3.141593));`));const r=s.halo(o,2.8,he,"2.1");return(n,c,l,d)=>{e.rotation.y=l*2.3+n*.074,e.scale.setScalar(1+c*.46),r.scale.setScalar(2.1+d+.22*ie(n*5.6))}}const ia=`float field=spiral(q*vec2(1.71,2.1))+.81*spiral((q+vec2(.54,-.48))*vec2(3.2,4.1))
  +.75*spiral((q-vec2(.48,-.51))*vec2(3.,4.7))+.67*spiral((q+vec2(.56,.54))*4.)
  +.81*spiral((q-vec2(.56,.48))*4.);
  float speck=hash3(vec3(floor(q*134.),1.));
  field+=.055*cloud(vec3(q*6.,1.))+.57*smoothstep(.991,1.,speck);`;function Fi(s){const t=H(s.root),e=s.dial(t,2.53,0,220);e.rotation.x=-xe/2,e.position.y=-1.32,s.mesh(t,new le(2.46,112,72),s.shader(`
    float mer=ruling(st.x*36.),par=ruling(st.y*18.);
    vec3 col=mix(vec3(.29,.64,1.),h,.32);
    gl_FragColor=vec4(col,.021+.19*(mer+par)+.47*pow(rim,2.7));`));const a=new le(2.49,48,36,xe/2-.53,1.06,xe/2-.42,.84),i=[-1,1].map(o=>{const r=s.mesh(t,a,s.shader(`
      vec2 q=2.*st-1.; ${ia}
      float edge=1.-max(abs(q.x),abs(q.y));
      vec3 tint=mix(${o===1?he:"vec3(1.,.51,.13)"},vec3(1.),lock);
      gl_FragColor=vec4(tint*(.94*field+.68*line(edge,76.)+.24*line(edge-.036,130.)+.052),1.);`));return{side:o,tile:r}});return(o,r,n)=>{t.rotation.set(.16+.058*ie(o*.4),.087*ie(o*.3),-.19),i.forEach(({tile:c,side:l})=>{c.rotation.set(l*n*.73,l*xe*r,l*n*.94,"YXZ")})}}function Zt(s,t,e="mix(h,m,lock)",a=.01){const i=H(t),o=new U(0,1,0),r=o.clone();for(const n of[!0,!1]){const c=n?a:a*6;s.mesh(i,new Y(c,c,1,8,1,!0).translate(0,.5,0),s.shader(`
      float pulse=line(fract(st.y-time*.43)-.5,23.);
      gl_FragColor=vec4(${e},${n?".49+.5*pulse":"(.047+.074*pulse)*face"});`))}return(n,c)=>{r.subVectors(c,n),i.position.copy(n),i.scale.y=r.length(),i.quaternion.setFromUnitVectors(o,r.normalize())}}function zi(s){const t=H(s.root,0,.14);t.scale.setScalar(.91);const e=[[0,0],[-.54,.48],[.48,-.51],[-.56,-.54],[.56,.48]],a=[-1,1].map(o=>{const r=o===1?he:"vec3(1.,.54,.2)",n=s.plate(t,4.1,3.54,o*2.39,`${ia} col+=${r}*field;`);return e.forEach(([c,l])=>s.halo(n,1.09,r,"1.47").position.set(c*2.05,l*1.77,0)),n}),i=e.map(([o,r])=>{const n=new U(o*2.05,r*1.77,0),c=n.clone(),l=c.clone(),d=Zt(s,t);return()=>d(c.copy(n).applyMatrix4(a[0].matrix),l.copy(n).applyMatrix4(a[1].matrix))});return(o,r,n)=>{t.rotation.set(.19,.89+.07*ie(o*.34),-.16),a[1].position.x=r*1.45,a[1].rotation.z=n*1.3,a.forEach(c=>c.updateMatrix()),i.forEach(c=>c())}}function Oi(s){const t=H(s.root,-.35,.09);t.scale.setScalar(.95);const a=[`float w=cloud(vec3(q*3.6,.24));
      float ridge=exp(-sq((q.y+.51*q.x+w-.52)*3.));
      col+=vec3(.39,.55,1.)*ridge*(.15+.94*w*w)+h*.32*line(w-.61,25.);`,`float w=cloud(vec3(q*4.2,3.5));
      col+=vec3(1.,.42,.079)*(.08+.78*w*w)*exp(-sq((q.y-.72*q.x+.8*w-.44)*3.));`,`float w=cloud(vec3(q*5.,1.));
      float jet=abs(q.x+.52*q.y+.061*sin(q.y*8.))/(.086+abs(q.y));
      col+=vec3(.06,1.,.58)*(.9*line(jet,18.)+.83*w*line(jet,2.)+.56*exp(-dot(q,q)*8.));`].map((r,n)=>{const c=s.plate(t,3.74,3.63,(n-1)*1.99,r);if(s.dust(c,350,55,()=>[(s.rand()-.5)*3.66,(s.rand()-.5)*3.58,0]),n===1)for(let l=0;l<9;l++){const d=s.rand()*2.57-1.28;s.halo(c,1+s.rand()*1.08,"vec3(1.,.47,.1)","1.8").position.set(d,d*.65+s.rand()-.5,0)}return n===2&&s.halo(c,2.75,"m","1.65"),c}),i=H(t,0,0,3.54);s.dial(i,1.14,0,120),s.dial(i,1.06,-.22,100),s.mesh(i,new le(.97,64,32),s.glass).scale.z=.24;const o=s.mesh(i,new wt(.93,1,64,1,!0).translate(0,.5,0),s.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.059+.16*rim*rim+.25*line(st.y-.96,22.)+.16*ruling(st.x*28.));`));return o.rotation.x=-xe/2,(r,n,c)=>{t.rotation.set(.19,.99+.04*ie(r*.3),-.097),i.position.x=c*2.3,o.scale.y=3.54-n*3.6,a.forEach((l,d)=>{l.position.x=(d-1)*n*.77})}}function Gi(s){const t=H(s.root);t.rotation.set(.19,0,-.17),t.scale.setScalar(.91);const e=H(t),a=s.shader(`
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
      p.y+=.36*w-.18;`),i=new Y(.53,1.1,4.17,128,100,!1);for(let r=0;r<3;r++){const n=s.mesh(e,i,a);n.rotation.y=r*1.93,n.scale.set(1-r*.15,1,1-r*.15)}s.dust(e,4e3,61,()=>{const r=s.rand()*4.25-2.125,n=(1-r*.23)*(.55+.55*s.rand()),c=s.rand()*je;return[.22*ie(r*2.3)+n*ze(c),r,n*ie(c)]},"mix(accent(),mint(),f)*(.38+.6*line(local.y-a*3.2,7.))");for(const r of[-1,1]){const n=s.dial(t,1.62-r*.33,0,150);n.position.y=r*2.21,n.rotation.x=-xe/2}const o=H(t);return o.rotation.x=-xe/2,s.dial(o,1.91,0,180),s.mesh(o,new Te(1.74,128),s.shader(`
    float r=length(local.xy); gl_FragColor=vec4(mix(h,m,lock),.07+.31*ruling(r*6.)+.73*line(r-1.67,39.));`)),s.halo(t,2.45,"m","1.13+lock").position.set(-.32,0,.72),(r,n)=>{e.rotation.y=r*.12,o.position.y=n*3.2}}function Wi(s){const t=H(s.root);t.rotation.set(.21,-.37,.043);const e=H(t,0,-1.23,0);e.rotation.x=-xe/2,s.dial(e,2.77,0,240),aa(e,2.51,.017,s.shader("gl_FragColor=vec4(m,.83);"));const a=H(t);s.halo(a,2.1,"m","1.75"),s.dial(a,.23,0,40);const o=[[-1.42,.85,1.3],[1.36,.74,.38],[-.48,.08,-.63],[1.76,-.22,-1.7],[-1.88,.27,-2.16]].map(([c,l,d],h)=>{const m=s.halo(t,1.61-h*.12,h%2?he:"h","1.54");m.position.set(c,l,d);const x=Zt(s,t,h%2?he:"h");return()=>x(a.position,m.position)}),r=s.shader(`float r=length(local.xy);
    gl_FragColor=vec4(mix(h,${he},.59),.74*line(r-1.,171.)+.14*line(r-1.,30.));`);[-2.16,-.63,1.3].forEach((c,l)=>{const d=H(t,0,.24,c);s.mesh(d,new me(.9,1.1,144),r).scale.set(2.84-l*.28,1.92-l*.21,1),s.dust(d,370,54,()=>[(s.rand()-.5)*4.34,(s.rand()-.5)*2.59,0])});const n=s.halo(t,2.52,Nt,"1.7");return(c,l,d)=>{const h=l*je+c*.58,m=He.euclideanModulo(c*.12+d+.38,1);a.position.set(2.51*ze(h),-1.23,2.51*ie(h)),o.forEach(x=>x()),n.position.set(-2.31+m*4.62,-.54+m*1.83,.48),t.rotation.y=-.37+.22*ie(h)}}function Ui(s){const t=H(s.root);for(let n=0;n<6;n++)s.dial(t,1.43+n*.139,-3.18+n*1.02,120+n*20);const a=[[-.88,.64,1.14,.63],[.89,.52,.32,.49],[-.74,-.62,-.79,.38],[.73,-.69,-1.78,.31]].map(([n,c,l,d],h)=>{const m=H(t,n,c,l),x=h%2?he:"h",v=(g,u)=>u.set(ze(g)*d,ie(g*2)*d*.59,0),b=new ut(Array.from({length:96},(g,u)=>v(u*je/96,new U)),!0);for(const g of[!0,!1])s.mesh(m,new ke(b,128,g?.012:.049,6,!0),s.shader(`
        gl_FragColor=vec4(${x},${g?".65":".09*face"});`));const p=s.halo(m,1.85-h*.18,x,"1.86");return g=>v(g,p.position)}),i=new U(-1.59,-1.13,.91),o=new U(1.69,1.21,-1.43);Zt(s,t,Nt,.014)(i,o);const r=s.halo(t,1.95,Nt,"1.8");return(n,c,l)=>{t.rotation.set(.081,.24+l*.64,.052),a.forEach(d=>d(n*1.16+c*je)),r.position.lerpVectors(i,o,He.euclideanModulo(n*.16+l+.17,1))}}const Ni=new Map([["cepheid_ladder",[["Pulse Period","Dust Extinction",.56,.48,Bi],["Distance Rung","Leavitt Scale",.62,.44,Ri]]],["supernova_echoes",[["Time Rewind","Dust Tilt",.72,.5,$i],["Collapse Time","Filament Yaw",.68,.46,Di]]],["horizon_seam_stitcher",[["Seam Shift","Parity Angle",.5,.5,Fi],["Tile Align","Parity Rotation",.58,.44,zi]]],["multiband_loupe",[["Focal Depth","Lateral Scan",.52,.5,Oi],["Tomogram Height","Spectral Band",.54,.62,Gi]]],["parallax_depth",[["Orbital Phase","Rogue Track",.6,.48,Wi],["Baseline Sweep","Depth Lock",.46,.56,Ui]]]]);function Vi(s,t){return Kt(Ni.get(s)?.[t==="b"?0:1],.3)}const Hi=[ii,Li,wi,Vi];function Vt(s,t){for(const e of Hi){const a=e(s,t);if(a)return a}return ji(s,t)}function ji(s,t){const e=new Q,a=s.split("").reduce((h,m)=>h+m.charCodeAt(0),0),i=t==="b"?3:5,o=[],r=[],n=[],c=new Ds(.62,t==="b"?2:0),l=new gs({color:t==="b"?16039288:8838399,emissive:t==="b"?7028498:1461368,emissiveIntensity:.75,metalness:.72,roughness:.22,wireframe:t==="c"});o.push(c),r.push(l);const d=new $(c,l);e.add(d);for(let h=0;h<i;h++){const m=new jt(1.15+h*.36,.025,14,96),x=new gs({color:h%2===0?15318652:9033471,emissive:h%2===0?3876107:1061455,emissiveIntensity:.45,metalness:.85,roughness:.2});o.push(m),r.push(x);const v=new $(m,x);v.rotation.set((a+h*29)%100*.03,h*.6,0),e.add(v),n.push(v)}return{root:e,cameraPos:[0,1.8,5.4],cameraLookAt:[0,0,0],fov:46,tuneLabel:"Primary Axis",tuneBLabel:"Phase Coupling",update(h){const m=Math.max(0,1-Math.hypot(h.tune01-.65,h.tuneB01-.5)*1.85),x=h.reducedMotion?0:h.t;return d.rotation.y=x*.55+h.tune01*Math.PI*2,d.rotation.x=h.tuneB01*Math.PI,l.emissiveIntensity=.5+m*1.2,n.forEach((v,b)=>{const p=b%2===0?1:-1;v.rotation.y=x*.22*p+h.tune01*Math.PI*(b+1)*.35,v.rotation.x=(1-m)*(.4+b*.25)+h.tuneB01*.5}),m},dispose(){o.forEach(h=>h.dispose()),r.forEach(h=>h.dispose())}}}const Yi=`
vec2 lensSobel(vec2 uv, vec2 px) {
  float tl = luma(tap(uv + px * vec2(-1, 1))), tr = luma(tap(uv + px));
  float bl = luma(tap(uv - px)), br = luma(tap(uv + px * vec2(1, -1)));
  float dx = luma(tap(uv + vec2(px.x, 0))) - luma(tap(uv - vec2(px.x, 0)));
  float dy = luma(tap(uv + vec2(0, px.y))) - luma(tap(uv - vec2(0, px.y)));
  return vec2(tr + br - tl - bl, tl + tr - bl - br) + 2.0 * vec2(dx, dy);
}

// Defocused discs and bright pinpoints share a drift, but flicker independently.
// The widest halo dies away inside its cell even at maximum lateral sway.
float lensMotes(vec2 p, float speed) {
  p.y -= speed * uTime;
  vec2 id = floor(p);
  float seed = hash21(id + 1.71);
  float phase = 37.0 * seed + uTime * (0.54 + 0.53 * seed);
  vec2 offset = (vec2(hash21(id), hash21(id + 8.6)) - 0.5) * 0.48;
  offset.x += 0.065 * sin(phase);
  float d = length(fract(p) - 0.5 - offset);
  float focus = seed * seed;
  float r = mix(0.095, 0.014, focus);
  float disc = 1.0 - smoothstep(r * 0.48, r * 1.45, d);
  float halo = 1.0 - smoothstep(0.0, 0.19, d);
  float light = 0.5 + 0.5 * sin(2.2 * phase + id.x);
  return (disc * (0.10 + 0.83 * focus) + halo * halo * 0.22) * (0.15 + light * light);
}

mat2 lensTurn(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}

// Poincaré {6,4} tiling. Fold to a 30-degree wedge, then invert in a
// unit-radius circle orthogonal to the disk. Each mirror fixes its own boundary.
vec2 diskTile(vec2 p) {
  const vec2 normal = vec2(-0.5, 0.8660254);
  const vec2 pole = vec2(1.41421356, 0.0);
  for (int i = 0; i < 6; i++) {
    p = abs(p);
    p = abs(p - 2.0 * max(0.0, dot(p, normal)) * normal);
    vec2 d = p - pole;
    p = pole + d / min(1.0, max(0.16, dot(d, d)));
  }
  return p;
}

vec3 evalExtraLens(int mode, vec2 uv, vec2 px, float aspect, vec2 centered, float rad, vec3 src, vec3 bloom) {
  float heat = smoothstep(0.24, 0.88, uWarmth);
  float y = luma(src), glow = luma(bloom);
  float scale = uResolution.y;

  if (mode == 20) {
    // Candlelight Chiaroscuro Veil. A flickering key grazes the upper left rim.
    vec3 wick = mix(vec3(0.68, 0.86, 1.0), vec3(1.0, 0.56, 0.16), heat);
    float flicker = 0.94 + 0.04 * sin(3.1 * uTime) + 0.02 * sin(7.7 * uTime);
    vec2 grad = lensSobel(uv, px);
    float facing = smoothstep(-0.4, 1.5, dot(grad, vec2(0.82, -0.57)));
    float rim = smoothstep(0.12, 1.85, length(grad)) * (0.21 + 0.79 * facing);
    float shade = smoothstep(0.18, 0.84, length(centered + vec2(0.08, -0.06)));
    vec3 velvet = vec3(0.019, 0.015, 0.045) * (1.0 - 0.65 * shade);
    vec3 pigment = mix(src, y * wick * 1.32, 0.54);
    vec3 key = pigment * (0.46 + 0.78 * smoothstep(0.02, 0.58, y));
    key += wick * (0.55 * rim + 0.21 * glow) * flicker;
    float embers = lensMotes(centered * 7.5, 0.16) + 0.58 * lensMotes(centered * 17.0 + 1.4, 0.57);
    return shoulder(velvet + key * (1.0 - 0.86 * shade) + wick * embers * smoothstep(0.27, 0.6, rad));
  }

  if (mode == 21) {
    // Hyperbolic Escher Mirror. Compact the entire viewport into the open disk.
    vec2 p = lensTurn(uTime * 0.034) * centered * inversesqrt(0.19 + rad * rad);
    vec2 tile = diskTile(p);
    float side = min(tile.y, dot(tile, vec2(0.5, -0.8660254)));
    float arc = length(tile - vec2(1.41421356, 0.0)) - 1.0;
    float seam = min(side, arc);
    // Disk inversions preserve ds/(1-r²). Use the local area scale so that
    // derivatives across a mirror never cancel and break the engraved line.
    float crease = seam * scale * sqrt(0.19) / max(0.001, 1.0 - dot(tile, tile));

    // Recenter each reflection on the sculpture. Bound the sample disk even
    // for narrow views, with room for dispersion on both sides of the ray.
    vec2 local = lensTurn(-0.48 + 0.14 * sin(uTime * 0.29)) * (tile - vec2(0.26, 0.09));
    vec2 ray = local * (0.46 * min(1.0, aspect) * inversesqrt(0.065 + dot(local, local)));
    ray /= vec2(max(0.001, aspect), 1.0);
    vec3 echo = vec3(tap(0.5 + ray * 1.012).r, tap(0.5 + ray).g, tap(0.5 + ray * 0.988).b);
    vec3 prism = 0.59 + 0.41 * cos(13.0 * tile.x + rad * 6.0 - 0.45 * uTime + vec3(0.0, 2.09, 4.19));
    vec3 foil = mix(vec3(0.34, 0.74, 1.0), vec3(1.0, 0.68, 0.31), heat);
    vec3 sheen = mix(prism, foil, 0.46);
    vec3 glass = echo * (0.44 + 0.52 * sheen) + src * 0.18;
    glass += sheen * (0.32 * hairline(crease) + 0.12 * exp(-abs(crease) * 0.23) + luma(echo) * 0.36);
    glass = mix(glass, src, 0.78 * smoothstep(0.09, 0.57, y + glow));
    vec3 clear = src - 0.016 * smoothstep(vec3(0.91), vec3(1.0), src);
    return mix(clear, shoulder(glass), smoothstep(0.30, 0.41, rad));
  }

  if (mode == 22) {
    // Bioluminescent Mycelium Bloom. Warp two families of ridges through
    // a curl field, drawing their pulses into phase as the instrument locks.
    float t = uTime * 0.28;
    vec2 p = centered * 10.5;
    vec2 curl = vec2(sin(p.y + t), cos(p.x - t));
    p += curl * 1.15 + 0.37 * sin(2.3 * p.yx + 1.5 * curl - t);
    vec2 branch = sin(p * vec2(1.7, 2.1) + 1.8 * cos(p.yx + t) + 0.4 * sin(3.6 * p.yx - t));
    float vein = min(abs(branch.x), abs(branch.y));
    vec2 dist = abs(branch) / max(vec2(0.018), fwidth(branch));
    float ridge = hairline(min(dist.x, dist.y)) + 0.32 * exp(-vein * 8.0);
    float pulse = 0.5 + 0.5 * cos(3.8 * t - rad * 12.0 + (1.0 - uLock) * dot(p, vec2(1.6, 0.85)));
    float field = smoothstep(0.19, 0.52, rad);
    float edge = smoothstep(0.14, 1.9, length(lensSobel(uv, px)));
    float light = (0.35 + 0.65 * pulse) * (0.62 + 0.58 * uLock);
    vec3 pigment = mix(vec3(0.49, 0.21, 1.0), vec3(0.09, 1.0, 0.54), heat);
    vec3 phosphor = mix(vec3(0.04, 0.85, 1.0), pigment, 0.5 + 0.5 * sin(p.x + 0.56 * p.y + t));
    vec3 sea = src * vec3(0.56, 0.77, 0.94) + vec3(0.006, 0.023, 0.055);
    sea += phosphor * (glow * 0.34 + edge * (0.21 + 0.36 * light));
    sea += phosphor * ridge * light * (0.36 * field + 0.41 * edge + 0.36 * glow);
    sea += pigment * lensMotes(centered * 8.4, 0.09) * field * 0.61;
    return shoulder(sea);
  }

  // Astral Gold Astrolabe. Counter-rotating meridians and an engraved
  // ecliptic with one-degree subdivisions and longer five- and fifteen-degree marks.
  vec3 brass = mix(vec3(0.52, 0.88, 1.0), vec3(1.0, 0.69, 0.28), heat);
  vec2 a = lensTurn(0.24 + 0.048 * uTime) * centered;
  vec2 b = lensTurn(-0.67 - 0.035 * uTime) * centered;
  vec2 axes = vec2(length(a * vec2(1.0, 1.83)), length(b * vec2(1.54, 1.0)));
  vec2 arc = (axes - vec2(0.64, 0.53)) / max(vec2(0.0001), fwidth(axes));
  float arcs = hairline(arc.x) + 0.74 * hairline(arc.y) + 0.32 * hairline(arc.x + 3.8);
  vec2 pin = (abs(a) - vec2(0.64, 0.0)) * scale;
  float pivot = hairline(length(pin) - 6.0) + exp(-0.06 * dot(pin, pin));
  float ring = (rad - 0.435) * scale;
  float dial = hairline(ring) + 0.38 * hairline(ring + 3.2) + 0.42 * hairline(ring - 21.0);
  float deg = atan(a.y, a.x + 1e-7) * 57.29578;
  float mark = floor(deg + 0.5);
  float delta = (deg - mark) * rad * scale * 0.017453293;
  float major = 1.0 - step(0.5, mod(mark, 15.0));
  float mid = 1.0 - step(0.5, mod(mark, 5.0));
  float end = 6.0 + 5.0 * mid + 7.0 * major;
  float tick = hairline(delta) * smoothstep(0.5, 1.5, ring) * (1.0 - smoothstep(end, end + 1.0, ring));
  vec2 jewel = vec2((mod(deg + 7.5, 15.0) - 7.5) * rad * scale * 0.017453293, ring + 13.0);
  float stud = hairline(length(jewel) - 2.8) + exp(-0.09 * dot(jewel, jewel));
  float crosshair = hairline(min(abs(centered.x), abs(centered.y)) * scale);
  float frame = smoothstep(0.21, 0.32, rad) * (1.0 - smoothstep(0.71, 0.94, rad));
  float glint = 0.5 + 0.5 * cos(4.0 * deg * 0.017453293 + uTime * 0.43);
  float metal = 0.48 * arcs + 0.24 * crosshair + 0.67 * dial + 0.75 * tick + 0.92 * stud + pivot;
  vec3 gilded = mix(src, brass * y * 1.27, 0.32) + brass * (0.28 * glow + 0.21 * smoothstep(0.35, 0.95, y));
  return shoulder(gilded + brass * frame * metal * (0.65 + 0.48 * glint));
}
`,na=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ra=`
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

float hairline(float pixelDistance) {
  return 1.0 - smoothstep(0.0, 1.05, abs(pixelDistance));
}

// Keep midtones linear and leave headroom for the final film grain.
vec3 shoulder(vec3 color) {
  vec3 excess = max(color - 0.68, 0.0);
  return min(color, 0.68) + excess / (1.0 + excess * 3.3);
}

${Yi}

vec3 evalLens(int mode, vec2 uv, vec2 px, float aspect, vec2 centered, float rad, vec3 src, vec3 bloom) {
  if (mode >= 20 && mode <= 23) return evalExtraLens(mode, uv, px, aspect, centered, rad, src, bloom);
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
  } else if (mode == 5) {
    float sector = 6.2831853 / 6.0;
    float ang = atan(centered.y, centered.x) + uTime * 0.08;
    float folded = abs(mod(ang, sector) - sector * 0.5);
    vec2 kUv = 0.5 + vec2(cos(folded), sin(folded)) * (rad * (0.94 + 0.03 * sin(uTime * 0.6 + rad * 5.0))) / vec2(aspect, 1.0);
    vec2 chroma = vec2(-sin(folded), cos(folded)) * (0.0048 * smoothstep(0.12, 0.6, rad));
    vec3 kal = vec3(tap(kUv + chroma).r, tap(kUv).g, tap(kUv - chroma).b);
    float ringMask = smoothstep(0.16, 0.40, rad);
    vec3 goldRing = mix(vec3(0.58, 0.88, 1.0), vec3(1.0, 0.76, 0.38), uWarmth) * exp(-abs(rad - 0.38) * 42.0) * 0.28;
    col = mix(src + bloom * 0.15, max(src * 0.62, kal * 1.18), ringMask * 0.92) + goldRing;
  } else if (mode == 6) {
    vec2 rip = vec2(sin(centered.y * 22.0 + uTime * 1.4), cos(centered.x * 22.0 - uTime * 1.1)) * (0.0036 * smoothstep(0.05, 0.55, rad));
    vec3 mSrc = tap(uv + rip);
    float y = luma(mSrc);
    float chrome = 0.5 - 0.5 * cos(y * 7.8 + uTime * 0.35);
    vec3 silver = mix(vec3(0.05, 0.08, 0.14), vec3(0.86, 0.95, 1.0), smoothstep(0.08, 0.92, chrome));
    vec3 irid = 0.5 + 0.5 * cos(6.2831 * (y * 1.4 + vec3(0.0, 0.33, 0.67)));
    col = mix(silver, silver * (0.75 + 0.55 * irid), 0.38) * (0.28 + 1.35 * y) + bloom * 0.24;
  } else if (mode == 7) {
    vec2 cell = gl_FragCoord.xy / 3.4;
    float dotDist = length(fract(cell) - 0.5);
    float y = clamp(luma(src) * 1.25, 0.0, 1.0);
    float screen = smoothstep(0.54 - y * 0.48, 0.42 - y * 0.48, dotDist);
    vec3 indigo = vec3(0.04, 0.06, 0.16);
    vec3 coral = vec3(0.98, 0.38, 0.42);
    vec3 gold = vec3(0.98, 0.78, 0.36);
    vec3 cream = vec3(0.98, 0.95, 0.86);
    float warmthDiff = src.r - src.b;
    vec3 ink = mix(coral, gold, smoothstep(-0.18, 0.22, warmthDiff));
    col = mix(indigo, ink, screen * smoothstep(0.05, 0.55, y));
    col = mix(col, cream, smoothstep(0.62, 0.98, y) * (0.65 + 0.35 * screen));
  } else if (mode == 8) {
    vec2 g = centered * 9.5;
    vec2 cell = floor(g), f = fract(g);
    float d1 = 8.0, d2 = 8.0;
    vec2 bestPt = vec2(0.0), bestId = cell;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 n = vec2(float(i), float(j));
        vec2 id = cell + n;
        vec2 rnd = vec2(hash21(id + 1.3), hash21(id + 7.9));
        vec2 pt = n + 0.5 + 0.38 * sin(uTime * 0.45 + 6.2831 * rnd) - f;
        float d = length(pt);
        if (d < d1) { d2 = d1; d1 = d; bestPt = pt; bestId = id; }
        else if (d < d2) { d2 = d; }
      }
    }
    float lead = smoothstep(0.03, 0.085, d2 - d1);
    vec2 refractUv = uv + bestPt * (0.012 / vec2(aspect, 1.0));
    vec3 pane = tap(refractUv) * 1.12 + bloom * 0.38;
    float hSeed = hash21(bestId * 3.7);
    vec3 jewel = 0.55 + 0.45 * cos(6.2831 * (hSeed + vec3(0.0, 0.33, 0.67)));
    float y = luma(pane);
    vec3 stained = mix(pane, pane * (0.55 + 0.95 * jewel) + jewel * y * 0.42, 0.72);
    vec3 came = vec3(0.02, 0.025, 0.04) + vec3(0.85, 0.68, 0.36) * (1.0 - lead) * smoothstep(0.25, 0.9, y) * 0.45;
    col = mix(came, stained, lead);
  } else if (mode == 9) {
    float logR = log(max(0.04, rad));
    float ang = atan(centered.y, centered.x);
    float twist = logR * 1.55 + ang * 0.31831 - uTime * 0.24;
    float recR = exp(mod(twist, 1.0) * 1.05 - 0.52);
    float recA = ang + logR * 0.62 + uTime * 0.12;
    vec2 dUv = 0.5 + vec2(cos(recA), sin(recA)) * (recR * 0.52) / vec2(aspect, 1.0);
    vec2 disp = vec2(cos(recA), sin(recA)) * 0.004;
    vec3 droste = vec3(tap(dUv + disp).r, tap(dUv).g, tap(dUv - disp).b) * 1.15;
    float portalMask = smoothstep(0.18, 0.38, rad);
    vec3 irisRing = mix(vec3(0.45, 0.88, 1.0), vec3(1.0, 0.76, 0.38), uWarmth) * exp(-abs(rad - 0.35) * 44.0) * 0.42;
    col = mix(src + bloom * 0.16, max(src * 0.55, droste), portalMask * 0.94) + irisRing;
  } else if (mode == 10) {
    vec2 g = centered * 6.5;
    vec2 cell = floor(g), f = fract(g);
    float d1 = 8.0, d2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 n = vec2(float(i), float(j));
        vec2 id = cell + n;
        vec2 pt = n + 0.5 + 0.42 * (vec2(hash21(id + 2.1), hash21(id + 9.4)) - 0.5) - f;
        float d = length(pt);
        if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
      }
    }
    float crack = 1.0 - smoothstep(0.015, 0.068, d2 - d1);
    float shimmer = 0.75 + 0.25 * sin(uTime * 2.2 + rad * 18.0);
    vec3 glaze = mix(vec3(0.02, 0.04, 0.09), src * 1.18 + bloom * 0.22, 0.86);
    vec3 gold24k = mix(vec3(1.0, 0.72, 0.22), vec3(1.0, 0.95, 0.72), smoothstep(0.2, 0.9, luma(src + bloom))) * shimmer;
    col = mix(glaze, gold24k * (0.65 + 0.95 * luma(src + bloom) + 0.35 * uLock), crack * (0.55 + 0.45 * smoothstep(0.06, 0.48, rad)));
  } else if (mode == 11) {
    vec2 cuv = uv * 2.0 - 1.0;
    cuv *= 1.0 + 0.08 * dot(cuv, cuv);
    vec2 puv = cuv * 0.5 + 0.5;
    vec3 ps = tap(puv) + softBloom(puv, px * 1.5) * 0.72;
    float y = clamp(luma(ps) * 1.32, 0.0, 1.4);
    float scan = 0.84 + 0.16 * sin(gl_FragCoord.y * 2.6);
    vec3 phos = mix(vec3(0.06, 0.95, 0.58), vec3(1.0, 0.78, 0.36), uWarmth * 0.45);
    col = phos * pow(y, 0.86) * scan + vec3(0.75, 1.0, 0.9) * smoothstep(0.85, 1.35, y) * 0.55;
  } else if (mode == 12) {
    vec2 rip = vec2(sin(centered.y * 16.0 + uTime * 1.25), cos(centered.x * 16.0 - uTime * 0.95)) * 0.0045;
    vec3 wSrc = vec3(tap(uv + rip * 1.2).r, tap(uv + rip * 0.5).g, tap(uv - rip).b);
    vec2 q = centered * 8.0;
    float c1 = sin(q.x + uTime * 0.8 + cos(q.y * 1.3 - uTime * 0.6));
    float c2 = cos(q.y - uTime * 0.7 + sin(q.x * 1.4 + uTime * 0.5));
    float caus = pow(max(0.0, 0.5 + 0.5 * c1 * c2), 4.0);
    vec3 pearl = 0.55 + 0.45 * cos(6.2831 * (rad * 0.9 + caus * 0.5 + uTime * 0.08 + vec3(0.0, 0.33, 0.67)));
    col = wSrc * 1.08 + pearl * caus * (0.26 + 0.55 * luma(wSrc + bloom)) + bloom * 0.25;
  } else if (mode == 13) {
    float y = luma(src);
    float inv = 1.0 - exp(-y * 2.2);
    float flareAng = atan(centered.y, centered.x);
    float diamond = exp(-abs(rad - 0.34) * 38.0) * (0.35 + 0.65 * pow(max(0.0, cos(flareAng - 0.72 + uTime * 0.12)), 8.0));
    vec3 corona = mix(vec3(0.42, 0.82, 1.0), vec3(1.0, 0.68, 0.28), uWarmth);
    vec3 rimCol = mix(vec3(0.04, 0.05, 0.10), corona * 1.45, smoothstep(0.08, 0.72, inv));
    col = mix(src * 0.35, rimCol, 0.72) + vec3(1.0, 0.96, 0.88) * diamond * (0.85 + 0.65 * uLock) + bloom * corona * 0.42;
  } else if (mode == 14) {
    // 14 · Thin-Film Soap-Bubble Iridescence: optical path-difference rainbow fringes
    float tl = luma(tap(uv + vec2(-1.6, 1.6) * px));
    float br = luma(tap(uv + vec2(1.6, -1.6) * px));
    float tr = luma(tap(uv + vec2(1.6, 1.6) * px));
    float bl = luma(tap(uv + vec2(-1.6, -1.6) * px));
    float edge = clamp(length(vec2(tr - bl, tl - br)) * 4.5, 0.0, 1.0);
    float y = luma(src + bloom * 0.35);
    float opd = y * 3.4 + rad * 2.2 + sin(centered.x * 7.0 + uTime * 0.6) * 0.45 + cos(centered.y * 6.0 - uTime * 0.45) * 0.45;
    vec3 film = 0.54 + 0.46 * cos(6.283185 * (opd + vec3(0.0, 0.33, 0.67)));
    float sheen = smoothstep(0.06, 0.85, y) * 0.68 + edge * 0.72;
    vec3 raw = mix(src * 0.78, src * 0.58 + film * (0.26 + 0.78 * min(y, 1.0)) + film * edge * 0.55, clamp(sheen, 0.0, 1.0)) + bloom * film * 0.24;
    col = raw / (vec3(1.0) + raw * 0.42);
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
  } else if (mode == 16) {
    // Log-polar tracks. Distances are in screen pixels, continuous across the angle seam.
    float r = max(rad, 0.1);
    float scale = r * uResolution.y;
    float angle = atan(centered.y, centered.x + 1e-7);
    float orbit = log(r / 0.36) * 6.0;
    float ring = floor(orbit + 0.5);
    float dr = (orbit - ring) * scale / 6.0;
    float sector = (angle + 0.013 * uTime) * (24.0 / 6.2831853) + ring * 0.37;
    float spacing = scale * (6.2831853 / 24.0);
    float arc = (fract(sector) - 0.5) * spacing;
    float seed = hash21(vec2(mod(floor(sector), 24.0), ring));
    float extent = spacing * (0.25 + 0.2 * seed);
    float jog = clamp(abs(arc) - extent + 7.0, 0.0, 7.0);
    float track = hairline(dr - jog) * (1.0 - smoothstep(extent, extent + 1.0, abs(arc)));
    float bus = hairline(dr + 4.0) + 0.45 * hairline(dr + 7.0);
    float ticks = abs(fract(sector * 12.0 + 0.5) - 0.5) * spacing / 12.0;
    float depth = mix(4.0, 11.0, step(0.5, cos(sector * 12.56637)));
    float vernier = hairline(ticks) * smoothstep(7.0, 8.0, -dr) * (1.0 - smoothstep(depth + 7.0, depth + 8.0, -dr));
    vec2 via = abs(vec2(abs(arc) - extent, dr - 7.0));
    float pulse = 0.5 + 0.5 * sin(uTime * 2.7 + seed * 31.0);
    float node = hairline(via.x + via.y - 3.6) + exp(-dot(via, via) * 0.36);
    float field = smoothstep(0.28, 0.47, rad);
    float light = track * 0.58 + bus * 0.27 + vernier * 0.46;
    light += step(0.35, seed) * (node * 0.72 + exp(-length(via) * 0.16) * 0.52) * (0.42 + pulse);
    vec3 cyan = vec3(0.19, 0.87, 1.0), gold = vec3(1.0, 0.67, 0.26);
    vec3 wire = mix(cyan, gold, smoothstep(0.24, 0.76, fract(seed * 3.7) + 0.34 * (uWarmth - 0.5)));

    // Sobel gradient at the instrument's bright edges.
    float tl = luma(tap(uv + px * vec2(-1, 1))), tr = luma(tap(uv + px));
    float bl = luma(tap(uv - px)), br = luma(tap(uv + px * vec2(1, -1)));
    float dx = luma(tap(uv + vec2(px.x, 0))) - luma(tap(uv - vec2(px.x, 0)));
    float dy = luma(tap(uv + vec2(0, px.y))) - luma(tap(uv - vec2(0, px.y)));
    vec2 grad = vec2(tr + br - tl - bl, tl + tr - bl - br) + 2.0 * vec2(dx, dy);
    float rim = smoothstep(0.24, 2.1, length(grad)) * smoothstep(0.05, 0.46, luma(src + bloom));
    col = shoulder(src + wire * light * field + mix(cyan, gold, uWarmth) * rim * (0.11 + 0.16 * uLock));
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
  } else if (mode == 18) {
    // A folded aperture with twelve facets, each catching a different wavelength.
    float angle = atan(centered.y, centered.x + 1e-7) + 0.032 * uTime;
    const float pitch = 6.2831853 / 12.0;
    float facet = floor(angle / pitch + 0.5);
    float dist = rad * cos(angle - facet * pitch) - 0.30;
    float crease = dist * uResolution.y;
    float plane = smoothstep(-0.012, 0.062, dist);
    float level = sqrt(luma(src)) * 6.0;
    float aa = clamp(fwidth(level) * 0.5, 0.006, 0.32);
    float stepped = (floor(level) + smoothstep(0.5 - aa, 0.5 + aa, fract(level))) / 6.0;
    float strata = fract(dist * 12.0 + 0.24 * sin(angle * 6.0));
    float rule = hairline((strata - 0.5) * uResolution.y / 12.0);
    float slope = mix(-0.56, 0.56, mod(facet, 2.0));
    float engrave = dot(gl_FragCoord.xy, vec2(1.0, slope)) * 0.205;
    float hatch = hairline((fract(engrave) - 0.5) / 0.205);
    vec3 copper = mix(vec3(0.72, 0.43, 0.35), vec3(1.0, 0.52, 0.21), uWarmth);
    vec3 ink = vec3(0.025, 0.037, 0.073);
    float band = floor(strata * 4.0) * 0.025;
    vec3 printColor = mix(ink, copper, stepped + band + 0.14 * rule);
    printColor = mix(printColor, vec3(0.99, 0.88, 0.65), smoothstep(0.59, 1.0, stepped));
    printColor += copper * hatch * (0.075 + band - 0.39 * stepped);
    float path = angle * 5.0 + 0.46 * crease - uTime * 1.6;
    vec3 prism = 0.58 + 0.42 * cos(path + vec3(0.0, 2.09, 4.19));
    float flash = 0.55 + 0.45 * cos(facet * 2.618 - uTime);
    float edge = hairline(crease) + 0.45 * hairline(crease - 4.0);
    vec3 fold = prism * (edge + (0.29 + flash * 0.46) * exp(-abs(crease) * 0.15));
    // Reserve the grain amplitude only at the very top of the aperture highlights.
    vec3 clear = src - 0.016 * smoothstep(vec3(0.91), vec3(1.0), src);
    col = mix(clear, shoulder(mix(src, printColor, plane) + fold), smoothstep(-0.042, -0.014, dist));
  } else if (mode == 19) {
    // Nested flowing sine fields bend both the scene and the reflected nacre.
    float field = smoothstep(0.06, 0.60, rad);
    vec2 p = centered * 6.5;
    float t = uTime * 0.38;
    vec2 tide = sin(p.yx + vec2(t, -t) + 1.2 * cos(p + vec2(-0.7, 0.65) * t));
    vec2 flow = cos(1.62 * p + 1.85 * tide - t);
    vec2 normal = 0.56 * tide + 0.44 * flow;
    vec2 bend = normal * (0.001 + 0.011 * field) / vec2(aspect, 1.0);
    vec3 ray = tap(uv + bend);
    float y = luma(ray);
    float rim = smoothstep(0.018, 0.31, abs(y - luma(bloom)) + fwidth(y) * 0.42);
    float fresnel = dot(normal, normal) * 0.5;
    float path = p.x * 0.65 + p.y + dot(flow, vec2(1.3, -1.6)) + 2.0 * tide.x + t;
    vec3 opal = 0.55 + 0.45 * cos(path + y * 8.0 + fresnel * 4.0 + vec3(0.0, 2.09, 4.19));
    vec3 teal = vec3(0.06, 0.94, 0.86), amber = vec3(1.0, 0.59, 0.19);
    float glint = 0.5 + 0.5 * sin(path * 0.68 - t);
    vec3 metal = mix(teal, amber, smoothstep(0.19, 0.84, 0.78 * glint + 0.53 * uWarmth - 0.14));
    float ribbon = abs(sin(path + y * 2.2));
    float shine = exp(-ribbon * 8.0) + 0.72 * exp(-ribbon * 38.0);
    vec3 silk = metal * (0.08 + shine * (0.34 + 0.22 * uLock)) * (0.26 + fresnel);
    vec3 glaze = opal * (rim * 0.52 + fresnel * (0.18 * field + y * 0.28));
    col = shoulder(ray + glaze + silk * field + bloom * metal * 0.28);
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
`,dt=Math.PI*2,Lt="varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",It=s=>`varying vec3 vN,vV,vW; varying float vH; void main(){ vH=clamp(position.y/${s.toFixed(2)},0.0,1.0); vec4 wp=modelMatrix*vec4(position,1.0); vW=wp.xyz; vec4 mv=viewMatrix*wp; vV=normalize(-mv.xyz); vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*mv; }`;function Ms(s,t,e,a=0){const i=new Ga;return i.moveTo(-s,a),i.lineTo(s,a),i.lineTo(s,e),i.quadraticCurveTo(s,e+(t-e)*.62,0,t),i.quadraticCurveTo(-s,e+(t-e)*.62,-s,e),i.closePath()}function _s(s,t,e,a,i){const o=new Float32Array(s*3),r=new Float32Array(s),n=new qe;for(let c=0;c<s;c++){const l=c*2.39996%dt,d=t+c*37%100/100*e;o[c*3]=Math.cos(l)*d,o[c*3+1]=c*53%100/100*i+a,o[c*3+2]=Math.sin(l)*d,r[c]=c*.61803%1}return n.setAttribute("position",new Fe(o,3)),n.setAttribute("aSeed",new Fe(r,1)),n}function Xi(){const s=[[.52,0],[.44,1],[.35,2.4],[.31,3.6],[.35,4.3],[.24,4.75],[.27,5.15],[.18,5.55],[.06,5.82],[0,5.95]].map(([a,i])=>new F(a,i)),t=new Oe(s,30),e=t.attributes.position;for(let a=0;a<e.count;a++){const i=e.getX(a),o=e.getY(a),r=e.getZ(a),n=1+.055*Math.sin(Math.atan2(r,i)*10)*Math.sin(Math.min(1,o/5.95)*Math.PI);e.setXYZ(a,i*n,o,r*n)}return t.computeVertexNormals(),t}function Ki(s){const t={uTime:{value:0},uWarmth:{value:.85}},e=new Q,a=new Q,i=[],o=[],r=[],n=new Oe([[0,0],[.58,.25],[.48,5.2],[.32,7.6],[0,8.8]].map(([w,P])=>new F(w,P)),6).toNonIndexed();n.computeVertexNormals();const c=new W({transparent:!0,depthWrite:!1,side:ae,uniforms:t,vertexShader:It(8.8),fragmentShader:`precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uTime,uWarmth; void main(){
      vec3 n=normalize(vN),v=normalize(vV); float fres=pow(1.0-abs(dot(n,v)),2.2), fac=max(0.0,dot(n,normalize(vec3(0.42,0.68,0.56))));
      float vein=exp(-abs(sin(vH*14.0+vW.x*0.45-uTime*0.35))*18.0)*0.42;
      vec3 body=mix(vec3(0.05,0.18,0.27),vec3(0.04,0.30,0.20),uWarmth), rim=mix(vec3(0.36,0.86,0.96),vec3(0.20,0.92,0.62),uWarmth), acc=mix(vec3(0.82,0.92,1.0),vec3(1.0,0.80,0.34),uWarmth);
      gl_FragColor=vec4(body+rim*(fres*0.85+fac*0.32)+acc*(vein+smoothstep(0.76,1.0,vH)*0.36),smoothstep(0.0,0.18,vH)*(0.46+fres*0.44)); }`});for(let w=0;w<12;w++){const P=w/12*dt+.14,k=10.5+w%3*.95,C=Math.cos(P)*k,_=Math.sin(P)*k,T=.92+w%4*.08,A=-4.5+w%3*.35,L=new $(n,c);L.position.set(C,A,_),L.scale.set(T,T*1.06,T),L.rotation.order="YXZ",L.rotation.set(.11+w%2*.05,Math.atan2(-C,-_),(w%2===0?1:-1)*.12),e.add(L),i.push({mesh:L,baseY:A,phase:w*.57})}const l=new me(.93,1,96),d=new W({transparent:!0,depthWrite:!1,blending:J,side:ae,uniforms:t,vertexShader:Lt,fragmentShader:`precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float r=length(vP),a=atan(vP.y,vP.x),u=clamp((r-0.93)/0.07,0.0,1.0), bez=exp(-abs(u-0.08)*32.0)+exp(-abs(u-0.92)*32.0)+exp(-abs(u-0.5)*44.0)*0.45;
      float maj=pow(max(0.0,cos(a*12.0)),28.0)*smoothstep(0.12,0.25,u)*smoothstep(0.88,0.75,u), sub=pow(max(0.0,cos(a*60.0)),18.0)*smoothstep(0.45,0.58,u)*smoothstep(0.86,0.78,u)*0.55;
      vec3 col=mix(mix(vec3(0.76,0.88,0.98),vec3(1.0,0.79,0.36),uWarmth),mix(vec3(0.32,0.82,0.95),vec3(0.24,0.90,0.64),uWarmth),(1.0-u)*0.32);
      gl_FragColor=vec4(col*(0.72+0.28*sin(a*8.0+uTime*0.5)),clamp((bez*0.52+maj*0.85+sub)*0.85,0.0,0.92)); }`});for(const[w,P,k,C,_]of[[10.4,-1.75,0,0,.042],[11.6,.45,.18,-.12,-.03]]){const T=new $(l,d);T.scale.set(w,w,1),T.position.y=P,T.rotation.set(-Math.PI*.5+k,C,0),e.add(T),o.push({mesh:T,speed:_})}e.add(new pe(_s(160,7.8,4.8,-4.8,10),new W({transparent:!0,depthWrite:!1,blending:J,uniforms:t,vertexShader:`attribute float aSeed; uniform float uTime; varying float vSeed,vFade; void main(){
      vSeed=aSeed; vec3 p=position; p.y=mod(p.y+uTime*(0.9+aSeed*0.22)+4.8,10.0)-4.8;
      p.x+=sin(uTime*0.6+aSeed*18.0)*0.28; p.z+=cos(uTime*0.5+aSeed*15.0)*0.28; vFade=smoothstep(-4.8,-3.5,p.y)*smoothstep(5.2,3.8,p.y);
      vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp((24.0+30.0*aSeed)/max(1.0,-mv.z),2.0,14.0); }`,fragmentShader:`precision highp float; varying float vSeed,vFade; uniform float uWarmth; void main(){
      float d=length(gl_PointCoord-0.5), g=exp(-d*d*18.0);
      vec3 w=mix(vec3(1.0,0.82,0.36),vec3(0.48,0.96,0.72),step(0.82,vSeed)*0.65), c=mix(vec3(0.80,0.92,1.0),vec3(0.40,0.88,0.96),step(0.82,vSeed)*0.65);
      gl_FragColor=vec4(mix(c,w,uWarmth),g*vFade*0.88); }`}))),e.visible=!1,s.add(e);const h=Ms(1.62,8.4,5,0),m=Ms(1.24,7.92,4.92,.24);h.holes.push(m);const x=new za(h,{depth:.36,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:14}).translate(0,0,-.18),v=new Oa(m,14),b=new W({transparent:!0,depthWrite:!0,uniforms:t,vertexShader:It(8.4),fragmentShader:`precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uWarmth; void main(){
      vec3 n=normalize(vN),v=normalize(vV); float fres=pow(1.0-max(0.0,dot(n,v)),2.4), sp=pow(max(0.0,dot(n,normalize(vec3(0.35,0.72,0.6)))),14.0);
      vec3 obs=mix(vec3(0.02,0.03,0.055),vec3(0.032,0.024,0.038),uWarmth), gilt=mix(vec3(0.56,0.84,1.0),vec3(1.0,0.76,0.34),uWarmth);
      gl_FragColor=vec4(obs+gilt*(fres*0.78+sp*0.45),smoothstep(0.0,0.08,vH)*0.94); }`}),p=new W({transparent:!0,depthWrite:!1,side:ae,uniforms:t,vertexShader:Lt,fragmentShader:`precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float nx=abs(vP.x)/1.24, ny=clamp((vP.y-0.24)/7.68,0.0,1.0), top=1.0-pow(max(0.0,(ny-0.609)/0.391),2.4), d=max(0.0,min(top-nx,ny));
      float rim=exp(-d*18.0), echo=exp(-abs(fract(d*7.5-uTime*0.07)-0.5)*26.0)*exp(-d*2.4)*smoothstep(0.02,0.09,d);
      vec3 dep=mix(vec3(0.03,0.06,0.12),vec3(0.06,0.04,0.09),uWarmth)*(0.45+0.55*(0.5+0.5*sin(ny*10.0-uTime*0.6+nx*4.0))), gilt=mix(vec3(0.46,0.86,1.0),vec3(1.0,0.76,0.36),uWarmth);
      gl_FragColor=vec4(dep+gilt*(rim*0.95+echo*0.62),clamp(0.48+rim*0.46+echo*0.36,0.0,0.92)); }`});for(let w=0;w<10;w++){const P=-Math.PI*.5+w/10*dt,k=Math.cos(P)*11,C=Math.sin(P)*11,_=new Q,T=new $(v,p);_.position.set(k,-3.6,C),_.rotation.y=Math.atan2(-k,-C),T.position.z=-.06,_.add(new $(x,b),T),a.add(_)}const g=Xi(),u=new W({transparent:!0,depthWrite:!1,side:ae,uniforms:t,vertexShader:It(5.95),fragmentShader:`precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uTime,uWarmth; void main(){
      float fres=pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.5), hem=smoothstep(0.06,0.38,vH+sin(vW.x*1.4+vW.z*1.1+uTime*0.45)*0.05);
      vec3 core=mix(vec3(0.016,0.024,0.044),vec3(0.032,0.022,0.034),uWarmth), rim=mix(vec3(0.46,0.84,1.0),vec3(1.0,0.74,0.36),uWarmth);
      gl_FragColor=vec4(core+rim*fres*(0.82+smoothstep(0.58,0.96,vH)*0.48),hem*(0.78+fres*0.18)); }`});for(const[w,P]of[0,1,3,5,7,8].entries()){const k=-Math.PI*.5+(P+.5)/10*dt,C=Math.cos(k)*12.6,_=Math.sin(k)*12.6,T=new $(g,u);T.position.set(C,-3.65,_),T.scale.set(.88,1.04,.88),T.rotation.y=Math.atan2(-C,-_),a.add(T),r.push({mesh:T,baseY:-3.65,phase:w*.95})}const f=new $(new me(7.2,15,64),new W({transparent:!0,depthWrite:!1,side:ae,uniforms:t,vertexShader:Lt,fragmentShader:`precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float r=length(vP), fade=smoothstep(7.2,9.8,r)*(1.0-smoothstep(12.2,15.0,r));
      gl_FragColor=vec4(mix(vec3(0.24,0.40,0.62),vec3(0.46,0.34,0.28),uWarmth),fade*(0.12+(0.5+0.5*sin(vP.x*0.65+uTime*0.22+cos(vP.y*0.55-uTime*0.18)))*0.18)); }`}));return f.rotation.x=-Math.PI*.5,f.position.y=-3.52,a.add(f),a.add(new pe(_s(120,8.4,3.8,-2.7,6.4),new W({transparent:!0,depthWrite:!1,blending:J,uniforms:t,vertexShader:`attribute float aSeed; uniform float uTime; varying float vF; void main(){
      vec3 p=position; p.y+=sin(uTime*(0.45+aSeed*0.3)+aSeed*20.0)*0.34; p.x+=cos(uTime*0.35+aSeed*15.0)*0.18; p.z+=sin(uTime*0.32+aSeed*13.0)*0.18;
      vF=0.68+0.22*sin(uTime*(3.2+aSeed*3.6)+aSeed*37.0)+0.10*sin(uTime*7.3+aSeed*19.0);
      vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp((30.0+26.0*aSeed)*(0.85+0.25*vF)/max(1.0,-mv.z),2.5,16.0); }`,fragmentShader:`precision highp float; varying float vF; uniform float uWarmth; void main(){
      float d=length(gl_PointCoord-0.5), c=exp(-d*d*42.0), h=exp(-d*d*10.0);
      vec3 w=mix(vec3(1.0,0.56,0.16),vec3(1.0,0.92,0.66),c), k=mix(vec3(0.76,0.72,0.58),vec3(0.95,0.94,0.86),c);
      gl_FragColor=vec4(mix(k,w,0.35+0.65*uWarmth),(h*0.62+c*0.55)*vF); }`}))),a.visible=!1,s.add(a),{jadeGroup:e,mirrorGroup:a,update:(w,P)=>{if(t.uTime.value=w,t.uWarmth.value=Math.max(0,Math.min(1,(P-.18)/.72)),e.visible){for(const k of i)k.mesh.position.y=k.baseY+Math.sin(w*.45+k.phase)*.16;for(const k of o)k.mesh.rotation.z=w*k.speed}if(a.visible)for(const k of r)k.mesh.position.y=k.baseY+Math.sin(w*.48+k.phase)*.08},dispose:()=>{const w=new Set,P=new Set;for(const k of[e,a])k.traverse(C=>{(C instanceof $||C instanceof xt||C instanceof pe)&&(w.add(C.geometry),(Array.isArray(C.material)?C.material:[C.material]).forEach(_=>P.add(_)))}),k.clear(),s.remove(k);w.forEach(k=>k.dispose()),P.forEach(k=>k.dispose()),i.length=o.length=r.length=0}}}const Qt=[{id:"space",label:"🌌 Deep Space"},{id:"dome",label:"🏛️ Zeiss Brass Dome"},{id:"dream_sea",label:"🌊 Mirror Dream Sea"},{id:"holo_grid",label:"📐 Celestial RA/Dec Grid"},{id:"spacetime_well",label:"🕸️ Curved Spacetime Web"},{id:"sakura_sanctuary",label:"🌸 Dream Sakura Mist"},{id:"dune_sand_basin",label:"🏜️ Dune Amber Basin"},{id:"dimensional_foil_grid",label:"💠 Dimensional Foil Plane"},{id:"robed_vigil_sanctum",label:"🕯️ Robed Vigil Sanctum"},{id:"arrival_mist_monoliths",label:"🪨 Arrival Alpine Monoliths"},{id:"chrono_jade_sanctum",label:"⏳ Chronos Jade Sanctum"},{id:"mirror_hall_infinity",label:"🪞 Infinite Mirror-Hall"}],Be="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";class Zi{root=new Q;domeGroup=new Q;seaMesh;gridGroup=new Q;wellMesh;sakuraGroup=new Q;duneGroup=new Q;foilGroup=new Q;vigilGroup=new Q;monolithGroup=new Q;extra;vigilRobes=[];monolithSlabs=[];inkRings=[];seaUniforms={uTime:{value:0},uWarmth:{value:.85}};domeMat;gridMat;sakuraMat;mode="space";frozenTime=0;constructor(){this.domeMat=new tt({color:14264428,transparent:!0,opacity:.24,blending:J,depthWrite:!1});const t=[],e=11.5;for(let u=0;u<12;u++){const f=u/12*Math.PI*2;for(let y=0;y<24;y++){const M=-.25+y/24*(Math.PI*.5+.25),w=-.25+(y+1)/24*(Math.PI*.5+.25);t.push(Math.cos(M)*Math.cos(f)*e,Math.sin(M)*e-1.5,Math.cos(M)*Math.sin(f)*e,Math.cos(w)*Math.cos(f)*e,Math.sin(w)*e-1.5,Math.cos(w)*Math.sin(f)*e)}}this.domeGroup.add(new et(new qe().setAttribute("position",new mt(t,3)),this.domeMat));const a=new $(new me(e*.98,e*1,96),new fs({color:16039288,transparent:!0,opacity:.22,side:ae,blending:J,depthWrite:!1}));a.rotation.x=Math.PI*.5,a.position.y=-3.4,this.domeGroup.add(a),this.domeGroup.visible=!1,this.root.add(this.domeGroup),this.seaMesh=new $(new B(34,34,1,1),new W({transparent:!0,depthWrite:!1,blending:J,uniforms:this.seaUniforms,vertexShader:Be,fragmentShader:`
          precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
          void main() {
            vec2 p = (vUv - 0.5) * 18.0; float r = length(p);
            float w1 = sin(p.x * 1.8 + uTime * 0.7 + sin(p.y * 1.4 - uTime * 0.5));
            float w2 = cos(p.y * 2.2 - uTime * 0.6 + cos(p.x * 1.6 + uTime * 0.4));
            float caustic = pow(max(0.0, 0.5 + 0.5 * (w1 * w2)), 5.0);
            float rings = exp(-abs(fract(r * 0.35 - uTime * 0.08) - 0.5) * 26.0) * 0.35;
            float fade = (1.0 - smoothstep(2.2, 8.8, r));
            vec3 warmCol = mix(vec3(0.45, 0.24, 0.72), vec3(1.0, 0.66, 0.28), smoothstep(0.15, 0.85, caustic));
            vec3 coldCol = mix(vec3(0.14, 0.34, 0.72), vec3(0.48, 0.90, 1.0), smoothstep(0.15, 0.85, caustic));
            gl_FragColor = vec4(mix(coldCol, warmCol, uWarmth), fade * (0.08 + caustic * 0.48 + rings));
          }
        `})),this.seaMesh.rotation.x=-Math.PI*.5,this.seaMesh.position.y=-3.15,this.seaMesh.visible=!1,this.root.add(this.seaMesh),this.gridMat=new tt({color:7261183,transparent:!0,opacity:.2,blending:J,depthWrite:!1}),this.gridGroup.add(new et(new Wa(new le(10.2,24,14)),this.gridMat)),this.gridGroup.visible=!1,this.root.add(this.gridGroup);const i=new B(26,26,44,44),o=i.attributes.position;for(let u=0;u<o.count;u++){const f=o.getX(u),y=o.getY(u),M=Math.hypot(f,y);o.setZ(u,-4.4/(1+M*M*.14))}i.computeVertexNormals(),this.wellMesh=new $(i,new W({transparent:!0,depthWrite:!1,blending:J,side:ae,uniforms:this.seaUniforms,vertexShader:"varying vec2 vPos; varying float vDepth; void main(){ vPos = position.xy; vDepth = -position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; varying vec2 vPos; varying float vDepth; uniform float uTime; uniform float uWarmth;
        void main() {
          float r = length(vPos);
          float gx = exp(-abs(fract(vPos.x * 0.85) - 0.5) * 34.0);
          float gy = exp(-abs(fract(vPos.y * 0.85) - 0.5) * 34.0);
          float pulse = exp(-abs(fract(r * 0.24 - uTime * 0.18) - 0.5) * 26.0);
          float fade = 1.0 - smoothstep(4.5, 12.5, r);
          vec3 lineCol = mix(vec3(0.32, 0.78, 1.0), vec3(1.0, 0.72, 0.36), smoothstep(0.4, 3.4, vDepth) * uWarmth);
          gl_FragColor = vec4(lineCol, clamp(fade * ((gx + gy) * 0.28 + pulse * 0.42), 0.0, 0.85));
        }
      `})),this.wellMesh.rotation.x=-Math.PI*.5,this.wellMesh.position.y=-2.35,this.wellMesh.visible=!1,this.root.add(this.wellMesh);const r=360,n=new Float32Array(r*3),c=new Float32Array(r);for(let u=0;u<r;u++){const f=u*2.39996%(Math.PI*2),y=2.6+u*37%100/100*8.4;n[u*3]=Math.cos(f)*y,n[u*3+1]=(u*53%100/100-.5)*9,n[u*3+2]=Math.sin(f)*y-1.2,c[u]=u*.61803%1}const l=new qe;l.setAttribute("position",new Fe(n,3)),l.setAttribute("aSeed",new Fe(c,1)),this.sakuraMat=new W({transparent:!0,depthWrite:!1,blending:J,uniforms:this.seaUniforms,vertexShader:`
        attribute float aSeed; uniform float uTime; varying float vSeed;
        void main() {
          vSeed = aSeed; vec3 p = position;
          p.y = mod(p.y - uTime * (0.28 + aSeed * 0.25) + 4.5, 9.0) - 4.5;
          p.x += sin(uTime * 0.6 + aSeed * 18.0) * 0.45; p.z += cos(uTime * 0.5 + aSeed * 14.0) * 0.35;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp((28.0 + 36.0 * aSeed) / max(1.0, -mv.z), 2.5, 18.0);
        }
      `,fragmentShader:`
        precision highp float; varying float vSeed; uniform float uWarmth;
        void main() {
          vec2 q = gl_PointCoord - 0.5; float petal = smoothstep(0.48, 0.14, length(vec2(q.x * 1.45, q.y)));
          vec3 warmCol = mix(vec3(1.0, 0.68, 0.78), vec3(1.0, 0.84, 0.52), vSeed);
          vec3 coldCol = mix(vec3(0.68, 0.88, 1.0), vec3(0.84, 0.96, 1.0), vSeed);
          gl_FragColor = vec4(mix(coldCol, warmCol, uWarmth), petal * 0.72);
        }
      `}),this.sakuraGroup.add(new pe(l,this.sakuraMat));const d=new $(new B(30,30),new W({transparent:!0,depthWrite:!1,blending:J,uniforms:this.seaUniforms,vertexShader:Be,fragmentShader:`precision highp float; varying vec2 vUv; uniform float uWarmth;
          void main(){ float r = length(vUv - 0.5); vec3 col = mix(vec3(0.14, 0.32, 0.64), vec3(0.48, 0.24, 0.56), uWarmth);
          gl_FragColor = vec4(col, (1.0 - smoothstep(0.12, 0.5, r)) * 0.22); }`}));d.position.z=-9.5,this.sakuraGroup.add(d),this.sakuraGroup.visible=!1,this.root.add(this.sakuraGroup);const h=new B(34,34,36,36),m=h.attributes.position;for(let u=0;u<m.count;u++){const f=m.getX(u),y=m.getY(u);m.setZ(u,.55*Math.sin(f*.42+y*.28)+.24*Math.cos(y*.72))}h.computeVertexNormals();const x=new $(h,new W({transparent:!0,depthWrite:!1,blending:J,uniforms:this.seaUniforms,vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; varying vec2 vP; uniform float uTime; uniform float uWarmth;
        void main() {
          float r = length(vP);
          float rip = 0.5 + 0.5 * sin(vP.x * 2.8 + vP.y * 1.4 - uTime * 0.45 + sin(vP.y * 0.7) * 1.6);
          float crest = pow(rip, 4.5); float fade = 1.0 - smoothstep(3.0, 15.5, r);
          gl_FragColor = vec4(mix(vec3(0.32, 0.62, 0.96), vec3(1.0, 0.60, 0.22), uWarmth), fade * (0.06 + crest * 0.42));
        }
      `}));x.rotation.x=-Math.PI*.5,x.position.y=-3.1,this.duneGroup.add(x);const v=new qe,b=new Float32Array(280*3);for(let u=0;u<280;u++){const f=u*2.39996%(Math.PI*2),y=2.5+u*41%100/100*9.5;b[u*3]=Math.cos(f)*y,b[u*3+1]=(u*29%100/100-.45)*6.5,b[u*3+2]=Math.sin(f)*y-1}v.setAttribute("position",new Fe(b,3)),this.duneGroup.add(new pe(v,new Fs({color:16038254,size:.14,transparent:!0,opacity:.72,blending:J,depthWrite:!1}))),this.duneGroup.visible=!1,this.root.add(this.duneGroup);const p=new $(new B(30,30),new W({transparent:!0,depthWrite:!1,blending:J,side:ae,uniforms:this.seaUniforms,vertexShader:Be,fragmentShader:`
        precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0; float r = length(p);
          float rings = exp(-abs(fract(r * 7.0 - uTime * 0.08) - 0.5) * 34.0);
          float diag = exp(-abs(fract((p.x + p.y) * 9.0) - 0.5) * 38.0) * 0.4;
          vec3 irid = 0.55 + 0.45 * cos(6.283 * (r * 1.4 - uTime * 0.06 + vec3(0.0, 0.33, 0.67)));
          vec3 col = mix(vec3(0.32, 0.82, 1.0), irid, 0.55 + 0.35 * uWarmth);
          float fade = (1.0 - smoothstep(0.28, 0.96, r)) * smoothstep(0.08, 0.22, r);
          gl_FragColor = vec4(col, fade * (rings * 0.46 + diag));
        }
      `}));p.position.z=-7.8,this.foilGroup.add(p);const g=new $(new me(4.6,4.66,96),new fs({color:7659775,transparent:!0,opacity:.34,side:ae,blending:J,depthWrite:!1}));g.position.z=-6.5,this.foilGroup.add(g),this.foilGroup.visible=!1,this.root.add(this.foilGroup),this.buildRobedVigilSanctum(),this.buildArrivalMistMonoliths(),this.extra=Ki(this.root)}buildRobedVigilSanctum(){const t=[new F(.64,0),new F(.54,.55),new F(.41,1.35),new F(.34,2.35),new F(.43,3.15),new F(.39,3.52),new F(.23,3.74),new F(.32,4.08),new F(.26,4.38),new F(.11,4.6),new F(0,4.7)],e=new Oe(t,22),a=new W({transparent:!0,depthWrite:!1,side:ae,uniforms:this.seaUniforms,vertexShader:`
        varying vec3 vNorm; varying vec3 vView; varying float vH; varying vec3 vW;
        void main() {
          vH = clamp(position.y / 4.70, 0.0, 1.0);
          vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz;
          vec4 mv = viewMatrix * wp; vView = normalize(-mv.xyz);
          vNorm = normalize(normalMatrix * normal); gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        precision highp float; varying vec3 vNorm; varying vec3 vView; varying float vH; varying vec3 vW;
        uniform float uTime; uniform float uWarmth;
        void main() {
          float ndv = abs(dot(normalize(vNorm), normalize(vView)));
          float fres = pow(1.0 - ndv, 2.55);
          float cowl = smoothstep(0.55, 0.96, vH);
          float mist = sin(vW.x * 1.9 + vW.z * 1.3 + uTime * 0.55) * 0.06;
          float hemFade = smoothstep(0.02, 0.36, vH + mist);
          float pulse = 0.86 + 0.14 * sin(uTime * 0.85 + vW.x * 0.5);
          vec3 core = mix(vec3(0.02, 0.03, 0.055), vec3(0.04, 0.025, 0.035), uWarmth);
          vec3 rim = mix(vec3(0.44, 0.84, 1.0), vec3(1.0, 0.75, 0.38), uWarmth);
          vec3 col = core + rim * (fres * (0.95 + cowl * 0.55) * pulse);
          gl_FragColor = vec4(col, hemFade * (0.86 + fres * 0.14));
        }
      `}),i=9.4;for(let n=0;n<10;n++){const c=n/9,l=-Math.PI*(.92-c*.84),d=Math.cos(l)*i,h=Math.sin(l)*i,m=.93+.15*Math.sin(c*Math.PI),x=new $(e,a),v=-3.25;x.position.set(d,v,h),x.scale.set(m*.92,m,m*.92),x.rotation.y=Math.atan2(-d,-h),this.vigilGroup.add(x),this.vigilRobes.push({mesh:x,baseY:v,phase:n*.63})}const o=new $(new Te(13.8,64),new W({transparent:!0,depthWrite:!1,uniforms:this.seaUniforms,vertexShader:Be,fragmentShader:`
          precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
          void main() {
            vec2 p = (vUv - 0.5) * 2.0; float r = length(p);
            float ripple = exp(-abs(fract(r * 5.2 - uTime * 0.06) - 0.5) * 22.0);
            float spec = smoothstep(0.68, 0.18, abs(p.x)) * smoothstep(0.95, 0.05, r) * (0.45 + 0.55 * sin(p.y * 16.0 - uTime * 0.8));
            vec3 base = vec3(0.015, 0.02, 0.036);
            vec3 glow = mix(vec3(0.36, 0.78, 1.0), vec3(1.0, 0.72, 0.36), uWarmth);
            float edge = 1.0 - smoothstep(0.66, 0.99, r);
            gl_FragColor = vec4(base + glow * (ripple * 0.24 + max(0.0, spec) * 0.18), edge * 0.9);
          }
        `}));o.rotation.x=-Math.PI*.5,o.position.y=-3.32,this.vigilGroup.add(o);const r=new $(new B(19,19),new W({transparent:!0,depthWrite:!1,blending:J,uniforms:this.seaUniforms,vertexShader:Be,fragmentShader:`
          precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
          void main() {
            vec2 p = (vUv - 0.5) * 2.0;
            float r1 = length(p), r2 = length(p - vec2(0.065, 0.055));
            float outerRing = exp(-abs(r1 - 0.54) * 28.0);
            float crescent = smoothstep(0.57, 0.48, r1) * smoothstep(0.45, 0.54, r2);
            float corona = exp(-abs(r1 - 0.54) * 7.5) * (0.28 + 0.08 * sin(atan(p.y, p.x) * 4.0 + uTime * 0.45));
            vec3 col = mix(vec3(0.44, 0.84, 1.0), vec3(1.0, 0.74, 0.38), uWarmth);
            gl_FragColor = vec4(col, clamp(outerRing * 0.52 + crescent * 0.72 + corona, 0.0, 0.85));
          }
        `}));r.position.set(0,.65,-10.8),this.vigilGroup.add(r),this.vigilGroup.visible=!1,this.root.add(this.vigilGroup)}buildArrivalMistMonoliths(){const t=[new F(0,0),new F(.54,.14),new F(.76,.65),new F(.84,2.2),new F(.8,4.6),new F(.7,6.4),new F(.46,7.25),new F(.18,7.55),new F(0,7.64)],e=new Oe(t,20),a=new W({transparent:!0,depthWrite:!0,uniforms:this.seaUniforms,vertexShader:`
        varying vec3 vN; varying vec3 vV; varying float vH;
        void main() {
          vH = clamp(position.y / 7.64, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vV = normalize(-mv.xyz); vN = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        precision highp float; varying vec3 vN; varying vec3 vV; varying float vH; uniform float uWarmth;
        void main() {
          vec3 n = normalize(vN), v = normalize(vV);
          float rim = pow(1.0 - max(0.0, dot(n, v)), 3.1);
          float diff = max(0.0, dot(n, normalize(vec3(0.45, 0.72, 0.52)))) * 0.16;
          vec3 obsidian = vec3(0.035, 0.042, 0.056) + diff * vec3(0.16, 0.19, 0.24);
          vec3 mistTint = mix(vec3(0.56, 0.74, 0.90), vec3(0.84, 0.76, 0.66), uWarmth);
          float baseFog = smoothstep(0.0, 0.28, vH);
          vec3 col = mix(mistTint * 0.34, obsidian + mistTint * rim * 0.38, baseFog);
          gl_FragColor = vec4(col, 0.95);
        }
      `});[[-8.6,-2.5,-5.2,1.02,.42],[-5.8,-2.2,-8.4,1.18,.24],[-2.5,-1.9,-10.2,1.28,.08],[.3,-2.1,-11,1.34,-.04],[3.4,-1.8,-9.8,1.2,-.18],[6.4,-2.3,-7.8,1.1,-.32],[8.9,-2.6,-4.8,.96,-.46]].forEach(([c,l,d,h,m],x)=>{const v=new $(e,a);v.position.set(c,l,d),v.scale.set(1.38*h,h,.36*h),v.rotation.y=m,this.monolithGroup.add(v),this.monolithSlabs.push({mesh:v,baseY:l,phase:x*.92})});const o=new W({transparent:!0,depthWrite:!1,side:ae,uniforms:this.seaUniforms,vertexShader:Be,fragmentShader:`
        precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
        void main() {
          vec2 p = (vUv - 0.5) * 6.0; float r = length(vUv - 0.5);
          float c1 = 0.5 + 0.5 * sin(p.x * 1.4 + uTime * 0.16 + sin(p.y * 1.1 - uTime * 0.11));
          float c2 = 0.5 + 0.5 * cos(p.y * 1.8 - uTime * 0.13 + cos(p.x * 1.2 + uTime * 0.09));
          float wisp = smoothstep(0.24, 0.84, c1 * c2);
          float edge = 1.0 - smoothstep(0.16, 0.5, r);
          vec3 col = mix(vec3(0.46, 0.62, 0.80), vec3(0.76, 0.72, 0.66), uWarmth);
          gl_FragColor = vec4(col, wisp * edge * 0.32);
        }
      `});[-3.35,-2.55,-1.75].forEach((c,l)=>{const d=new $(new B(36,36),o);d.rotation.x=-Math.PI*.5,d.position.set((l-1)*1.2,c,-3.5-l*1.4),this.monolithGroup.add(d)});const r=new W({transparent:!0,depthWrite:!1,blending:J,side:ae,uniforms:this.seaUniforms,vertexShader:Be,fragmentShader:`
        precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0; float r = length(p), a = atan(p.y, p.x);
          float stroke = 0.032 + 0.024 * sin(a * 3.0 + 0.5) + 0.015 * cos(a * 7.0 - 1.1) + 0.01 * sin(a * 11.0 + uTime * 0.2);
          float wisp = 0.026 * sin(a * 5.0 - uTime * 0.14) * cos(a * 9.0 + 0.7);
          float d = abs(r - (0.64 + wisp));
          float ink = exp(-d / max(0.012, stroke)) * smoothstep(0.95, 0.72, r);
          float tendril = exp(-abs(r - (0.71 + 0.04 * sin(a * 6.0))) * 26.0) * (0.45 + 0.55 * sin(a * 4.0));
          vec3 col = mix(vec3(0.58, 0.76, 0.92), vec3(0.88, 0.80, 0.68), uWarmth);
          gl_FragColor = vec4(col, clamp(ink * 0.44 + max(0.0, tendril) * 0.22, 0.0, 0.65));
        }
      `});[[11.4,-5.6,.055,.14,-.1],[13.4,-6.9,-.042,-.11,.16],[15.4,-8.2,.032,.08,.12]].forEach(([c,l,d,h,m])=>{const x=new $(new B(c,c),r);x.position.set(0,.35,l),x.rotation.set(h,m,0),this.monolithGroup.add(x),this.inkRings.push({mesh:x,speed:d,baseTiltX:h,baseTiltY:m})}),this.monolithGroup.visible=!1,this.root.add(this.monolithGroup)}setMode(t){this.mode=t,this.domeGroup.visible=t==="dome",this.seaMesh.visible=t==="dream_sea",this.gridGroup.visible=t==="holo_grid",this.wellMesh.visible=t==="spacetime_well",this.sakuraGroup.visible=t==="sakura_sanctuary",this.duneGroup.visible=t==="dune_sand_basin",this.foilGroup.visible=t==="dimensional_foil_grid",this.vigilGroup.visible=t==="robed_vigil_sanctum",this.monolithGroup.visible=t==="arrival_mist_monoliths",this.extra.jadeGroup.visible=t==="chrono_jade_sanctum",this.extra.mirrorGroup.visible=t==="mirror_hall_infinity"}getMode(){return this.mode}update(t,e,a=!1){const i=a?this.frozenTime:this.frozenTime=t,o=Math.max(0,Math.min(1,(e-.18)/.72));if(this.seaUniforms.uTime.value=i,this.seaUniforms.uWarmth.value=o,this.domeMat.color.setHex(o>.38?14264428:7522549),this.gridMat.color.setHex(o>.38?7261183:9758975),this.domeGroup.visible&&(this.domeGroup.rotation.y=i*.025),this.wellMesh.visible&&(this.wellMesh.rotation.z=i*.04),this.sakuraGroup.visible&&(this.sakuraGroup.rotation.y=i*.03),this.duneGroup.visible&&(this.duneGroup.rotation.y=i*.018),this.foilGroup.visible&&(this.foilGroup.rotation.z=i*.032),this.gridGroup.visible&&(this.gridGroup.rotation.y=i*.03,this.gridGroup.rotation.x=Math.sin(i*.1)*.08),this.vigilGroup.visible)for(const r of this.vigilRobes)r.mesh.position.y=r.baseY+Math.sin(i*.55+r.phase)*.08,r.mesh.rotation.z=Math.sin(i*.35+r.phase)*.014;if(this.monolithGroup.visible){for(const r of this.monolithSlabs)r.mesh.position.y=r.baseY+Math.sin(i*.42+r.phase)*.24;for(const r of this.inkRings)r.mesh.rotation.z=i*r.speed,r.mesh.rotation.x=r.baseTiltX+Math.sin(i*.22+r.speed*10)*.04,r.mesh.rotation.y=r.baseTiltY+Math.cos(i*.18+r.speed*10)*.04}this.extra.update(i,e)}dispose(){this.extra.dispose(),this.root.traverse(t=>{(t instanceof $||t instanceof xt||t instanceof pe)&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())}),this.vigilRobes.length=0,this.monolithSlabs.length=0,this.inkRings.length=0,this.root.clear()}}const Ke=Math.PI*2,la={wave_shaper:"CHLADNI NODAL LAW · cos(nπx)cos(mπy) − cos(mπx)cos(nπy) = 0",light_dispersion:"CAUCHY DISPERSION · n(λ) = A + B / λ²",spectral_prism:"DOPPLER REDSHIFT · 1 + z = λ_obs / λ_emit",michelson_fringe:"INTERFEROMETRIC PATH · ΔL = m · λ / 2",polarization_filter:"MALUS EXTINCTION · I(θ) = I₀ · cos²(θ)",lens_focus:"EINSTEIN RADIUS · θ_E = √(4GM / c² · D_LS / (D_L D_S))",gravity_slingshot:"VIS-VIVA EQUATION · v² = μ (2/r − 1/a)",exoplanet_transit:"TRANSIT DEPTH · ΔF / F ≈ (R_p / R_★)²",binary_mass_scale:"BARYCENTER BALANCE · M₁ r₁ = M₂ r₂",einstein_cross:"REFSDAL TIME DELAY · Δt = (1 + z_L) / c · D_Δt · Δφ",pulsar_echo:"DIPOLE SPIN-DOWN · P · Ṗ = 8π² B² R⁶ / (3 I c³)",constellation_recall:"CELESTIAL ASTROMETRY · cos θ = sin δ₁ sin δ₂ + cos δ₁ cos δ₂ cos Δα",blink_spotter:"PROPER MOTION · μ² = (μα cos δ)² + μδ²",radio_triangulation:"VLBI FRINGE PHASE · Φ = (2π / λ) · B⃗ · ŝ",coronagraph_mask:"LYOT AIRY NULL · I(θ) = I₀ [2 J₁(x) / x]²",exposure_stacker:"PHOTON STACK SNR · SNR_N = √N · SNR₁ (σ-clipped)",cepheid_ladder:"LEAVITT PERIOD-LUMINOSITY · M_V = −2.81 log₁₀(P) − 1.43",supernova_echoes:"PARABOLIC LIGHT ECHO · ρ² = 2 c t · z + (c t)²",horizon_seam_stitcher:"93-BLY ENCLOSURE PARITY · Ψ(r⃗, t) ≡ Ψ(−r⃗, t + Δτ)",multiband_loupe:"WIEN THERMAL BANDS · λ_max · T = 2.898 × 10⁻³ m·K",parallax_depth:"TRIGONOMETRIC PARALLAX · d (pc) = 1 / p (arcsec)"};function Qi(s,t,e,a,i){s.save();for(let o=0;o<64;o++){const r=(o*197.3+41)%1e3/1e3*t,n=(o*353.7+89)%1e3/1e3*e,c=.25+.55*(.5+.5*Math.sin(a*(.9+o%5*.35)+o*2.1));s.fillStyle=o%3===0?i>.38?`rgba(255, 224, 178, ${c.toFixed(2)})`:`rgba(182, 232, 255, ${c.toFixed(2)})`:`rgba(210, 228, 255, ${(c*.72).toFixed(2)})`;const l=o%7===0?1.7:1.05;s.beginPath(),s.arc(r,n,l,0,Ke),s.fill()}s.restore()}function Ji(s,t,e,a,i,o,r,n,c,l,d,h,m){const x=la[o]??"ZEISS OPTICAL PLATE";if(s.save(),s.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",s.fillStyle="rgba(186, 214, 240, 0.72)",s.fillText(x,24,i-84),s.fillStyle=m>.78?"#8be9c0":d,s.fillText(`CALIBRATION LOCK ${Math.round(m*100)}%`,24,i-68),s.restore(),!c||a<640)return;const v=(r*.5+.5)*a,b=(n*.5+.5)*i,p=74,g=2.05;s.save(),s.beginPath(),s.arc(v,b,p,0,Ke),s.clip();const u=p*2/g*e,f=p*2/g*e,y=Math.max(0,Math.min(t.width-u,v*e-u*.5)),M=Math.max(0,Math.min(t.height-f,b*e-f*.5));s.drawImage(t,y,M,u,f,v-p,b-p,p*2,p*2);const w=s.createRadialGradient(v-p*.28,b-p*.28,6,v,b,p);w.addColorStop(0,"rgba(255, 255, 255, 0.08)"),w.addColorStop(.78,"rgba(130, 210, 255, 0.04)"),w.addColorStop(1,"rgba(142, 226, 255, 0.24)"),s.fillStyle=w,s.fillRect(v-p,b-p,p*2,p*2),s.strokeStyle="rgba(244, 189, 120, 0.45)",s.lineWidth=.85,s.beginPath(),s.moveTo(v-14,b),s.lineTo(v-4,b),s.moveTo(v+4,b),s.lineTo(v+14,b),s.moveTo(v,b-14),s.lineTo(v,b-4),s.moveTo(v,b+4),s.lineTo(v,b+14),s.stroke(),s.restore(),s.save(),s.strokeStyle=d,s.lineWidth=1.8,s.beginPath(),s.arc(v,b,p,0,Ke),s.stroke(),s.strokeStyle=h,s.lineWidth=.8,s.beginPath(),s.arc(v,b,p+6,0,Ke),s.stroke();for(let P=0;P<36;P++){const k=P/36*Ke+l*.14,C=P%9===0?7:3.5;s.strokeStyle=P%9===0?d:"rgba(154, 218, 250, 0.55)",s.beginPath(),s.moveTo(v+Math.cos(k)*(p+1),b+Math.sin(k)*(p+1)),s.lineTo(v+Math.cos(k)*(p+1+C),b+Math.sin(k)*(p+1+C)),s.stroke()}s.restore()}const ht=Math.PI*2;class en{constructor(t){this.host=t,this.canvas=document.createElement("canvas"),this.canvas.className="mgs-3d-vector-hud",this.canvas.hidden=!0,this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize()}canvas;ctx;enabled=!1;history=[];setEnabled(t){this.enabled=t,this.canvas.hidden=!t,t&&this.resize()}isEnabled(){return this.enabled}resize(){const t=Math.max(2,this.host.clientWidth||1280),e=Math.max(2,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(t*a),this.canvas.height=Math.round(e*a)}render(t){const e=!!(t.gameplaySnap&&(t.gameplaySnap.active||t.gameplaySnap.burst01>.01)),a=!!(t.tactile&&(t.tactile.shiftTuning||t.tactile.rippleAge01<1));if(!this.enabled&&!e&&!a){this.canvas.hidden||(this.canvas.hidden=!0);return}this.canvas.hidden&&(this.canvas.hidden=!1,this.resize());const i=Math.min(window.devicePixelRatio||1,2),o=this.canvas.width/i,r=this.canvas.height/i,n=this.ctx;if(n.setTransform(i,0,0,i,0,0),n.clearRect(0,0,o,r),!this.enabled){t.gameplaySnap&&Gt(n,o,r,t.gameplaySnap,t.warmth01),t.tactile&&ks(n,o,r,t.tactile,t.tuneA,t.tuneB,t.warmth01);return}this.history.push(t.lock01),this.history.length>72&&this.history.shift();const c=Math.max(0,Math.min(1,(t.warmth01-.18)/.72)),l=c>.38?"#f4bd78":"#8ee2ff",d=c>.38?"rgba(244, 189, 120, 0.30)":"rgba(142, 226, 255, 0.30)",h="#8be9c0",m=o*.5,x=r*.49,v=Math.min(o,r)*.35;n.save(),n.strokeStyle=d,n.lineWidth=1,n.beginPath(),n.arc(m,x,v,-.55,.55),n.stroke(),n.beginPath(),n.arc(m,x,v,Math.PI-.55,Math.PI+.55),n.stroke();const b=(t.orbitYaw*180/Math.PI%360+360)%360,p=t.orbitPitch*180/Math.PI;for(let C=-8;C<=8;C++){const _=C*.068,T=C%4===0,A=T?10:5;n.strokeStyle=T?l:d,n.beginPath(),n.moveTo(m+Math.cos(_)*(v+2),x+Math.sin(_)*(v+2)),n.lineTo(m+Math.cos(_)*(v+2+A),x+Math.sin(_)*(v+2+A)),n.moveTo(m-Math.cos(_)*(v+2),x+Math.sin(_)*(v+2)),n.lineTo(m-Math.cos(_)*(v+2+A),x+Math.sin(_)*(v+2+A)),n.stroke()}const g=-Math.PI*.5+(t.tuneA-.5)*1.8,u=Math.PI*.5+(t.tuneB-.5)*1.8,f=(C,_,T)=>{const A=m+Math.cos(C)*(v-6),L=x+Math.sin(C)*(v-6),I=m+Math.cos(C)*(v+22),z=x+Math.sin(C)*(v+22);n.strokeStyle=T,n.lineWidth=1.6,n.beginPath(),n.moveTo(A,L),n.lineTo(I,z),n.stroke(),n.fillStyle=T,n.beginPath(),n.arc(I,z,3,0,ht),n.fill(),n.font="600 9.5px ui-monospace, monospace",n.fillText(_,I+(Math.cos(C)>=0?7:-58),z+3)};f(g,`A ${(t.tuneA*100).toFixed(0)}%`,l),f(u,`B ${(t.tuneB*100).toFixed(0)}%`,h);const y=o-210,M=92,w=186,P=54;n.fillStyle="rgba(4, 9, 17, 0.72)",n.fillRect(y,M,w,P),n.strokeStyle=d,n.lineWidth=1,n.strokeRect(y,M,w,P),n.font="600 9px ui-monospace, monospace",n.fillStyle=l,n.fillText(`AZ ${b.toFixed(1)}° · EL ${p.toFixed(1)}°`,y+8,M+13),n.strokeStyle=t.lock01>.8?h:l,n.lineWidth=1.5,n.beginPath(),this.history.forEach((C,_)=>{const T=y+8+_/71*(w-16),A=M+P-8-C*28;_===0?n.moveTo(T,A):n.lineTo(T,A)}),n.stroke();const k=la[t.minigameId]??"ZEISS 3D INSTRUMENT TELEMETRY";n.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="rgba(196, 224, 248, 0.84)",n.fillText(k,24,r-86),n.fillStyle=t.lock01>.82?h:l,n.fillText(`LIVE RESONANCE ${(t.lock01*100).toFixed(1)}% · VECTOR OVERLAY ACTIVE`,24,r-70),n.restore(),t.gameplaySnap&&Gt(n,o,r,t.gameplaySnap,t.warmth01),t.tactile&&ks(n,o,r,t.tactile,t.tuneA,t.tuneB,t.warmth01)}dispose(){this.canvas.remove()}}function ks(s,t,e,a,i,o,r){const n=Math.max(0,Math.min(1,(r-.18)/.72)),c=n>.38?"244, 189, 120":"142, 226, 255";if(s.save(),a.rippleAge01<1){const l=1-a.rippleAge01,d=a.rippleX01*t,h=a.rippleY01*e,m=10+a.rippleAge01*48;s.strokeStyle=`rgba(${c}, ${(l*.78).toFixed(2)})`,s.lineWidth=1.6,s.beginPath(),s.arc(d,h,m,0,ht),s.stroke(),s.strokeStyle=`rgba(139, 233, 192, ${(l*.45).toFixed(2)})`,s.lineWidth=1,s.beginPath(),s.arc(d,h,m*.56,0,ht),s.stroke()}if(a.shiftTuning){const l=a.pointerX01*t,d=a.pointerY01*e;s.strokeStyle=`rgba(${c}, 0.72)`,s.lineWidth=1.2,s.beginPath(),s.arc(l,d,24,0,ht),s.moveTo(l-36,d),s.lineTo(l-10,d),s.moveTo(l+10,d),s.lineTo(l+36,d),s.moveTo(l,d-36),s.lineTo(l,d-10),s.moveTo(l,d+10),s.lineTo(l,d+36),s.stroke(),s.font="600 9.5px ui-monospace, monospace",s.fillStyle=n>.38?"#f4bd78":"#8ee2ff",s.fillText(`TUNE A ${Math.round(i*100)}% · B ${Math.round(o*100)}%`,l+30,d-14)}s.restore()}const Bt={zeiss:0,cyanotype:1,infrared:2,prism_chromatic:3,oneiric_dream:4,kaleido_mandala:5,liquid_mercury:6,risograph_gold:7,stained_glass:8,droste_spiral:9,kintsugi_gold:10,phosphor_crt:11,opaline_caustics:12,eclipse_corona:13,soap_iridescence:14,chagall_gouache:15,sophon_circuit:16,spice_mirage:17,dimensional_foil:18,solaris_opal:19,robed_candle_chiaroscuro:20,hyperbolic_escher_tile:21,biolum_mycelium_glow:22,astral_gold_astrolabe:23};class tn{constructor(t,e={}){this.host=t,this.cb=e,this.reducedMotionQuery=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,this.renderer=new zs({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(263951,1),this.renderer.toneMapping=Os,this.renderer.toneMappingExposure=1.12,this.host.appendChild(this.renderer.domElement),this.scene=new gt,this.scene.fog=new Ua(263951,.036),this.camera=new zt(46,16/9,.1,160),this.renderTarget=new Gs(1280,720,{minFilter:ft,magFilter:ft,format:Na,type:Ws,depthBuffer:!0}),this.postScene=new gt,this.postCam=new Us(-1,1,1,-1,0,1),this.postMat=new W({vertexShader:na,fragmentShader:ra,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.renderTarget.texture},uResolution:{value:new F(1280,720)},uTime:{value:0},uWarmth:{value:.85},uLock:{value:0},uMode:{value:0},uModeB:{value:0},uBlend:{value:0}}}),this.postQuad=new $(new B(2,2),this.postMat),this.postScene.add(this.postQuad);const a=1400,i=new Float32Array(a*3),o=new Float32Array(a*3);for(let l=0;l<a;l++){const d=24+l*73%58,h=l*2.39996%(Math.PI*2),m=Math.acos(1-2*((l+.5)/a));i[l*3]=d*Math.sin(m)*Math.cos(h),i[l*3+1]=d*Math.cos(m),i[l*3+2]=d*Math.sin(m)*Math.sin(h);const x=l%3===0;o[l*3]=x?1:.72,o[l*3+1]=x?.88:.86,o[l*3+2]=x?.72:1}const r=new qe;r.setAttribute("position",new Fe(i,3)),r.setAttribute("color",new Fe(o,3));const n=new Fs({size:.16,vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1,blending:J});this.starPoints=new pe(r,n),this.scene.add(this.starPoints),this.backdrop=new Zi,this.scene.add(this.backdrop.root),this.vectorHud=new en(this.host),this.ambientLight=new Ns(7177384,.75),this.keyLight=new Vs(16768944,1.85),this.keyLight.position.set(5,7,6),this.rimLight=new Ot(7657727,2.2,28,1.4),this.rimLight.position.set(-5,3,-5),this.fillLight=new Ot(15906155,1.4,24,1.5),this.fillLight.position.set(4,-3,3),this.scene.add(this.ambientLight,this.keyLight,this.rimLight,this.fillLight);const c=this.renderer.domElement;c.style.cursor="grab",this.onResizeBound=()=>this.resize(),this.onPointerDownBound=l=>{this.dragging=!0,this.shiftDrag=l.shiftKey||l.button===2,this.lastPtrX=l.clientX,this.lastPtrY=l.clientY;const d=c.getBoundingClientRect();d.width>0&&d.height>0&&(this.rippleX01=(l.clientX-d.left)/d.width,this.rippleY01=(l.clientY-d.top)/d.height,this.rippleAge01=0),c.style.cursor=this.shiftDrag?"crosshair":"grabbing",c.setPointerCapture?.(l.pointerId)},this.onPointerMoveBound=l=>{const d=c.getBoundingClientRect();if(d.width>0&&d.height>0&&(this.pointerX=(l.clientX-d.left)/d.width*2-1,this.pointerY=(l.clientY-d.top)/d.height*2-1),!this.dragging)return;const h=l.clientX-this.lastPtrX,m=l.clientY-this.lastPtrY;this.lastPtrX=l.clientX,this.lastPtrY=l.clientY,this.shiftDrag||l.shiftKey?this.cb.onDialDrag?.(h*.0028,-m*.0028):(this.orbitYaw-=h*.0065,this.orbitPitch=Math.max(-.95,Math.min(.95,this.orbitPitch+m*.0055)))},this.onPointerUpBound=()=>{this.dragging=!1,this.shiftDrag=!1,c.style.cursor="grab"},this.onWheelBound=l=>{l.preventDefault(),this.zoomScale=Math.max(.55,Math.min(1.85,this.zoomScale*(1+l.deltaY*.001)))},c.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),c.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("resize",this.onResizeBound),this.resize()}renderer;scene;camera;renderTarget;postScene;postCam;postMat;postQuad;starPoints;backdrop;vectorHud;ambientLight;keyLight;rimLight;fillLight;activeRig=null;minigameId="wave_shaper";slot="b";tune01=.38;tuneB01=.54;warmth01=.85;opticalGrade="zeiss";gameplaySnap=null;lastLock=0;pointerX=0;pointerY=0;rippleX01=.5;rippleY01=.5;rippleAge01=1;baseCamPos=new U(0,1.8,5.4);lookAtPos=new U(0,0,0);orbitYaw=0;orbitPitch=0;zoomScale=1;autoOrbit=!1;dragging=!1;shiftDrag=!1;lastPtrX=0;lastPtrY=0;active=!1;disposed=!1;rafId=0;elapsed=0;lastMs=0;reducedMotionQuery;onResizeBound;onPointerDownBound;onPointerMoveBound;onPointerUpBound;onWheelBound;loadConcept(t,e){this.disposeActiveRig(),this.minigameId=t,this.slot=e;const a=Vt(t,e);return this.activeRig=a,this.scene.add(a.root),this.baseCamPos.set(a.cameraPos[0],a.cameraPos[1],a.cameraPos[2]),this.lookAtPos.set(a.cameraLookAt[0],a.cameraLookAt[1],a.cameraLookAt[2]),this.camera.fov=a.fov,this.camera.updateProjectionMatrix(),this.orbitYaw=0,this.orbitPitch=0,this.zoomScale=1,this.elapsed=0,{tuneLabel:a.tuneLabel,tuneBLabel:a.tuneBLabel}}getActiveKey(){return`${this.minigameId}:${this.slot}`}setParams(t,e,a){this.tune01=t,this.tuneB01=e,this.warmth01=a}setOpticalGrade(t){this.opticalGrade=t,this.postMat.uniforms.uMode.value=Bt[t]??0}setOpticalAlchemy(t,e){this.postMat.uniforms.uModeB.value=Bt[t]??0,this.postMat.uniforms.uBlend.value=Math.max(0,Math.min(1,e))}setBackdrop(t){this.backdrop.setMode(t)}setVectorsVisible(t){this.vectorHud.setEnabled(t)}setGameplaySnapshot(t){this.gameplaySnap=t}setAutoOrbit(t){this.autoOrbit=t}setCameraPreset(t){t==="hero"?this.setOrbit(0,0,1):t==="top"?this.setOrbit(.15,-.78,1.08):t==="macro"?this.setOrbit(.32,-.1,.64):t==="side"&&this.setOrbit(1.18,-.12,1.02)}setOrbit(t,e,a=1){this.orbitYaw=t,this.orbitPitch=Math.max(-.95,Math.min(.95,e)),this.zoomScale=Math.max(.55,Math.min(1.85,a))}findLockTarget(){if(!this.activeRig)return[.66,.52];let t=.5,e=.5,a=-1;const i=(o,r)=>this.activeRig.update({t:this.elapsed,tune01:o,tuneB01:r,warmth01:this.warmth01,pointerX:0,pointerY:0,reducedMotion:!0});for(let o=0;o<=10;o++)for(let r=0;r<=10;r++){const n=o/10,c=r/10,l=i(n,c);l>a&&(a=l,t=n,e=c)}for(let o=.05;o>=.008;o*=.45)for(let r=-2;r<=2;r++)for(let n=-2;n<=2;n++){const c=Math.max(0,Math.min(1,t+r*o)),l=Math.max(0,Math.min(1,e+n*o)),d=i(c,l);d>a&&(a=d,t=c,e=l)}return[t,e]}setActive(t){this.disposed||this.active===t||(this.active=t,t?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const t=Math.max(2,this.host.clientWidth||1280),e=Math.max(2,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1);const i=Math.max(2,Math.round(t*a)),o=Math.max(2,Math.round(e*a));this.renderTarget.setSize(i,o),this.postMat.uniforms.uResolution.value.set(i,o),this.vectorHud.resize()}loop=t=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.06,Math.max(.001,(t-this.lastMs)/1e3));this.lastMs=t;const a=!!this.reducedMotionQuery?.matches;a||(this.elapsed+=e,this.autoOrbit&&!this.dragging&&(this.orbitYaw+=e*.34)),this.rippleAge01<1&&(this.rippleAge01=Math.min(1,this.rippleAge01+e*2.4));const i=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));this.keyLight.color.setRGB(.68+i*.32,.84+i*.04,1-i*.28),this.fillLight.color.setRGB(.42+i*.54,.68+i*.06,.96-i*.52),this.rimLight.color.setRGB(.45+i*.12,.84,1);const o=this.baseCamPos.clone().sub(this.lookAtPos).multiplyScalar(this.zoomScale),r=new Hs().setFromVector3(o);if(r.theta+=this.orbitYaw+(a?0:Math.sin(this.elapsed*.22)*.05),r.phi=Math.max(.18,Math.min(Math.PI-.18,r.phi+this.orbitPitch)),o.setFromSpherical(r),this.camera.position.copy(this.lookAtPos).add(o),this.camera.lookAt(this.lookAtPos),this.starPoints.rotation.y=this.elapsed*.012,this.backdrop.update(this.elapsed,this.warmth01),this.activeRig){const n=this.activeRig.update({t:this.elapsed,tune01:this.tune01,tuneB01:this.tuneB01,warmth01:this.warmth01,pointerX:this.pointerX,pointerY:this.pointerY,reducedMotion:a});this.lastLock=Math.max(0,Math.min(1,n)),this.cb.onLockChange?.(this.lastLock)}this.renderer.setRenderTarget(this.renderTarget),this.renderer.render(this.scene,this.camera),this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uWarmth.value=i,this.postMat.uniforms.uLock.value=this.lastLock,this.postMat.uniforms.uMode.value=Bt[this.opticalGrade]??0,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam),this.vectorHud.render({minigameId:this.minigameId,tuneA:this.tune01,tuneB:this.tuneB01,lock01:this.lastLock,warmth01:this.warmth01,orbitYaw:this.orbitYaw,orbitPitch:this.orbitPitch,elapsed:this.elapsed,gameplaySnap:this.gameplaySnap,tactile:{pointerX01:(this.pointerX+1)*.5,pointerY01:(this.pointerY+1)*.5,shiftTuning:this.dragging&&this.shiftDrag,rippleX01:this.rippleX01,rippleY01:this.rippleY01,rippleAge01:this.rippleAge01}})};disposeActiveRig(){this.activeRig&&(this.scene.remove(this.activeRig.root),this.activeRig.dispose(),this.activeRig=null)}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0,this.disposeActiveRig(),this.vectorHud.dispose(),this.backdrop.dispose(),this.renderTarget.dispose(),this.postQuad.geometry.dispose(),this.postMat.dispose(),this.starPoints.geometry.dispose(),this.starPoints.material.dispose();const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),t.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("resize",this.onResizeBound),this.renderer.dispose(),t.remove()}}const G=Math.PI*2;function sn(s,t){const{c:e,cx:a,cy:i,R:o,t:r,u:n,v:c,lock:l,warm:d,accent:h,accentSoft:m,second:x,pointerX:v,pointerY:b}=t;switch(s){case"constellation_recall":{const p=(n-.5)*Math.PI*1.1,g=(c-.5)*o*.34;e.strokeStyle=m;for(let f=1;f<=4;f++)e.beginPath(),e.arc(a,i,f/4*o*1.06,0,G),e.stroke();e.save(),e.translate(a,i),e.rotate(p),e.strokeStyle=h,e.lineWidth=1.6,e.beginPath(),e.arc(0,-o*.18+g*.35,o*.72,0,G),e.stroke();for(let f=0;f<48;f++){const y=f/48*G,M=f%4===0?o*.96:o*1.01;e.strokeStyle=f%4===0?h:m,e.lineWidth=f%4===0?1.3:.7,e.beginPath(),e.moveTo(Math.cos(y)*M,Math.sin(y)*M),e.lineTo(Math.cos(y)*o*1.06,Math.sin(y)*o*1.06),e.stroke()}const u=[[-.58,-.34,"α"],[-.18,-.46,"β"],[.22,-.22,"γ"],[.54,-.4,"δ"],[.42,.24,"ε"],[-.08,.38,"ζ"],[-.48,.16,"η"]];return e.strokeStyle=l>.7?"#8be9c0":x,e.lineWidth=1.3+l*1.2,e.beginPath(),u.forEach(([f,y],M)=>{const w=f*o,P=y*o+g*.25;M===0?e.moveTo(w,P):e.lineTo(w,P)}),e.closePath(),e.stroke(),e.setLineDash([4,4]),e.strokeStyle=m,e.beginPath(),e.moveTo(u[0][0]*o,u[0][1]*o+g*.25),e.lineTo(u[4][0]*o,u[4][1]*o+g*.25),e.moveTo(u[1][0]*o,u[1][1]*o+g*.25),e.lineTo(u[5][0]*o,u[5][1]*o+g*.25),e.stroke(),e.setLineDash([]),u.forEach(([f,y,M],w)=>{const P=f*o,k=y*o+g*.25;e.fillStyle=w%2===0?"#fff6e0":h,e.beginPath(),e.arc(P,k,3.6+l*1.8,0,G),e.fill(),e.font="500 10px ui-monospace, monospace",e.fillStyle=x,e.fillText(M,P+8,k-6)}),e.restore(),!0}case"blink_spotter":{const p=o*2.5,g=o*1.48;e.strokeStyle=m,e.strokeRect(a-p*.5,i-g*.5,p,g);const u=(c-.5)*.95,f=.72+n*.55,y=w=>[a-o*.95+w*o*1.9,i+o*.36-w*o*.48-Math.pow(w-.42,2)*o*(.55+u*.55)];e.setLineDash([5,4]),e.strokeStyle=x,e.lineWidth=1.4,e.beginPath();for(let w=0;w<=60;w++){const[P,k]=y(w/60);w===0?e.moveTo(P,k):e.lineTo(P,k)}return e.stroke(),e.setLineDash([]),["t−3","t−2","t−1","t0","t+1"].forEach((w,P)=>{const k=.1+P*.2*f,[C,_]=y(Math.min(1,k)),T=P===4,A=T?.55+.45*Math.sin(r*4.5):.35+P*.18;e.strokeStyle=T?"#8be9c0":h,e.lineWidth=T?2.2:1.3,e.globalAlpha=A,e.beginPath(),e.arc(C,_,T?15:8+P*1.2,0,G),e.stroke(),T||(e.fillStyle="#fff5e0",e.beginPath(),e.arc(C,_,3.2,0,G),e.fill()),e.globalAlpha=.9,e.font="500 10px ui-monospace, monospace",e.fillStyle=T?"#8be9c0":h,e.fillText(w,C-9,_-16)}),e.globalAlpha=1,!0}case"radio_triangulation":{e.strokeStyle=m;for(let f=1;f<=4;f++)e.beginPath(),e.arc(a,i,f/4*o*1.05,0,G),e.stroke();for(let f=0;f<72;f++){const y=f/72*G,M=f%6===0?11:4.5;e.strokeStyle=f%6===0?h:m,e.beginPath(),e.moveTo(a+Math.cos(y)*o*1.05,i+Math.sin(y)*o*1.05),e.lineTo(a+Math.cos(y)*(o*1.05+M),i+Math.sin(y)*(o*1.05+M)),e.stroke()}const p=a+Math.cos(.7)*o*.28,g=i+Math.sin(.7)*o*.24;return[.2,1.8,3.5,5].forEach((f,y)=>{const M=a+Math.cos(f)*o*1.05,w=i+Math.sin(f)*o*1.05,P=(1-l)*.42*(y%2===0?1:-1)+(n-.66)*.5,k=Math.atan2(g-w,p-M)+P;e.strokeStyle=l>.72?"#8be9c0":h,e.lineWidth=1.9,e.beginPath(),e.moveTo(M,w),e.lineTo(M+Math.cos(k)*o*1.7,w+Math.sin(k)*o*1.7),e.stroke(),e.setLineDash([5,5]),e.strokeStyle=`rgba(255, 118, 128, ${(.12+(1-c)*.48).toFixed(2)})`,e.lineWidth=1.1,e.beginPath(),e.moveTo(M,w),e.lineTo(M+Math.cos(k+.34)*o*1.5,w+Math.sin(k+.34)*o*1.5),e.stroke(),e.setLineDash([]),e.fillStyle="#fff5e0",e.beginPath(),e.arc(M,w,4.5,0,G),e.fill()}),e.strokeStyle="#8be9c0",e.lineWidth=2,e.beginPath(),e.arc(p,g,8+Math.sin(r*4)*2.5,0,G),e.stroke(),!0}case"coronagraph_mask":{const p=Math.max(.28,1.05-l*.62),g=e.createRadialGradient(a,i,o*.14,a,i,o*1.15);g.addColorStop(0,d>.38?`rgba(255, 224, 156, ${(p*.68).toFixed(3)})`:`rgba(154, 228, 255, ${(p*.68).toFixed(3)})`),g.addColorStop(.42,d>.38?`rgba(230, 138, 62, ${(p*.28).toFixed(3)})`:`rgba(68, 148, 226, ${(p*.28).toFixed(3)})`),g.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=g,e.beginPath(),e.arc(a,i,o*1.15,0,G),e.fill();for(let M=1;M<=7;M++)e.strokeStyle=d>.38?`rgba(255, 212, 146, ${(p*(.62-M*.06)).toFixed(3)})`:`rgba(156, 224, 255, ${(p*(.62-M*.06)).toFixed(3)})`,e.lineWidth=M===1?3:1.3,e.beginPath(),e.arc(a,i,M*o*.16,0,G),e.stroke();e.strokeStyle=`rgba(255, 240, 210, ${(p*.55).toFixed(3)})`,e.lineWidth=1.2;for(let M=0;M<4;M++){const w=M*(Math.PI/2)+Math.PI/4;e.beginPath(),e.moveTo(a-Math.cos(w)*o*1.15,i-Math.sin(w)*o*1.15),e.lineTo(a+Math.cos(w)*o*1.15,i+Math.sin(w)*o*1.15),e.stroke()}const u=a+(n-.66)*o*.75+v*18,f=i+(c-.52)*o*.55+b*14;return e.fillStyle="#03050a",e.strokeStyle=h,e.lineWidth=2,e.beginPath(),e.arc(u,f,o*.24,0,G),e.fill(),e.stroke(),[{a:r*.25+.6,d:o*.54,name:"FOM-b"},{a:r*.16+2.8,d:o*.76,name:"FOM-c"},{a:r*.11+4.7,d:o*.94,name:"BELT-1"}].forEach(M=>{const w=a+Math.cos(M.a)*M.d,P=i+Math.sin(M.a)*M.d;e.globalAlpha=.1+l*.9,e.fillStyle="#8be9c0",e.beginPath(),e.arc(w,P,3.6+l*1.5,0,G),e.fill(),e.strokeStyle="#8be9c0",e.lineWidth=1,e.beginPath(),e.arc(w,P,10,0,G),e.stroke(),e.font="500 9.5px ui-monospace, monospace",e.fillText(M.name,w+13,P+3)}),e.globalAlpha=1,!0}case"exposure_stacker":{const p=o*1.68,g=o*1.28,u=a+o*.26-p*.5,f=i-g*.5,y=e.createRadialGradient(u+p*.5,f+g*.5,16,u+p*.5,f+g*.5,p*.65);y.addColorStop(0,d>.38?"rgba(180, 96, 36, 0.26)":"rgba(64, 148, 212, 0.22)"),y.addColorStop(1,"rgba(10, 6, 4, 0.85)"),e.fillStyle=y,e.strokeStyle=h,e.lineWidth=1.6,e.fillRect(u,f,p,g),e.strokeRect(u,f,p,g);const M=u+p*.5,w=f+g*.5;for(let k=0;k<2;k++){e.strokeStyle=k===0?h:x,e.globalAlpha=.2+n*.72,e.lineWidth=2.2,e.beginPath();for(let C=0;C<=50;C++){const _=C/50,T=k*Math.PI+_*3.8+r*.08,A=_*o*.48,L=M+Math.cos(T)*A,I=w+Math.sin(T)*A*.68;C===0?e.moveTo(L,I):e.lineTo(L,I)}e.stroke()}e.globalAlpha=.26,e.strokeStyle="#ffd29a",e.lineWidth=1;for(let k=0;k<4;k++){const C=f+24+k*(g/4)+Math.sin(r*1.4+k)*5;e.beginPath(),e.moveTo(u+8,C),e.quadraticCurveTo(M,C+Math.cos(r+k)*8,u+p-8,C),e.stroke()}e.globalAlpha=1;const P=u-o*.72;for(let k=0;k<4;k++){const C=f+k*(g*.255),_=g*.21,T=k===2,A=T&&c>.46;e.strokeStyle=A?"#ff707c":T?"#ffae64":m,e.lineWidth=A?1.8:1,e.strokeRect(P,C,o*.56,_),T&&(e.strokeStyle=A?"rgba(255, 96, 108, 0.35)":"#ff606c",e.lineWidth=2,e.beginPath(),e.moveTo(P+8,C+_-5),e.lineTo(P+o*.56-8,C+5),e.stroke()),e.font="500 9.5px ui-monospace, monospace",e.fillStyle=A?"#ff8b94":h,e.fillText(A?`SUB-0${k+1} REJECT`:`SUB-0${k+1} STACK`,P+6,C+14)}return!0}case"cepheid_ladder":{const p=.2+n*.36,g=(1-c)*.35,u=r*.06%p/p,f=u<.22?u/.22:Math.exp(-(u-.22)*3.2),y=a-o*1.02,M=o*(.24+f*.14),w=e.createRadialGradient(y,i,4,y,i,M*1.9);w.addColorStop(0,"#fff9e6"),w.addColorStop(.45,h),w.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=w,e.beginPath(),e.arc(y,i,M*1.9,0,G),e.fill(),e.strokeStyle=m,e.beginPath(),e.arc(y,i,o*.44,0,G),e.stroke();const P=o*1.78,k=o*1.18,C=a-o*.38,_=i-k*.5;e.strokeStyle=m,e.strokeRect(C,_,P,k),e.strokeStyle=h,e.lineWidth=2.2,e.beginPath();for(let T=0;T<=150;T++){const A=T/150,L=(A+r*.06)%p/p,I=L<.22?L/.22:Math.exp(-(L-.22)*3.2),z=C+A*P,D=_+k*.68-I*k*.44;T===0?e.moveTo(z,D):e.lineTo(z,D)}e.stroke(),e.setLineDash([4,4]),e.strokeStyle=x,e.lineWidth=1.4,e.beginPath();for(let T=0;T<=150;T++){const A=T/150,L=(A+r*.06)%p/p,I=L<.22?L/.22:Math.exp(-(L-.22)*3.2),z=C+A*P,D=_+k*(.76+g*.14)-I*k*(.36-g*.15);T===0?e.moveTo(z,D):e.lineTo(z,D)}return e.stroke(),e.setLineDash([]),e.font="500 10px ui-monospace, monospace",e.fillStyle=h,e.fillText(`LEAVITT LAW · P = ${(3.4+n*28).toFixed(1)}d · D = ${(7.2+l*.4).toFixed(2)} Mpc`,C+12,_+18),!0}case"supernova_echoes":{const p=Math.max(.06,1.05-n*.96),g=(c-.5)*o*.45;for(let y=0;y<3;y++){const M=o*(.28+y*.26)*p,w=a+(y-1)*g*.35,P=i+(y-1)*14;e.strokeStyle=y===1?h:x,e.lineWidth=y===1?2.4:1.4,e.globalAlpha=.45+l*.5,e.beginPath(),e.ellipse(w,P,M,M*.86,.2*y,0,G),e.stroke(),e.setLineDash([3,5]),e.beginPath(),e.moveTo(a-o*1.1,P+M*.6),e.quadraticCurveTo(w,P-M*1.1,a+o*1.1,P+M*.6),e.stroke(),e.setLineDash([])}const u=Math.max(0,1-p);e.globalAlpha=1;const f=e.createRadialGradient(a,i,2,a,i,24+u*58);return f.addColorStop(0,"#ffffff"),f.addColorStop(.35,h),f.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=f,e.beginPath(),e.arc(a,i,24+u*58,0,G),e.fill(),!0}case"horizon_seam_stitcher":{const p=(n-.66)*o*.9,g=(c-.52)*o*.52,u=(c-.52)*.35,f=[[-.55,-.32,9],[-.14,.22,13],[.28,-.26,11],[.58,.28,8],[.05,-.04,15]];e.setLineDash([6,4]),e.strokeStyle=l>.78?"#ffffff":m,e.lineWidth=l>.78?2:1.1,e.beginPath(),e.moveTo(a,i-o*.95),e.lineTo(a,i+o*.95),e.stroke(),e.setLineDash([]);const y=(M,w,P,k)=>{e.save(),e.translate(a+M,i+w),e.rotate(P),e.strokeStyle=k,e.lineWidth=1.4,e.strokeRect(-o*.92,-o*.62,o*1.84,o*1.24),f.forEach(([C,_,T])=>{e.beginPath(),e.ellipse(C*o,_*o,T*1.35,T*.72,.4,0,G),e.stroke(),e.fillStyle=k,e.beginPath(),e.arc(C*o,_*o,2.5,0,G),e.fill()}),e.restore()};return e.globalCompositeOperation="lighter",y(-p*.5,-g*.5,-u*.5,"#5ad6ff"),y(p*.5,g*.5,u*.5,"#ffb45a"),e.globalCompositeOperation="source-over",!0}case"parallax_depth":{const p=n*G+r*.7,g=c;e.strokeStyle=m,e.beginPath(),e.moveTo(a-o*1.15,i),e.lineTo(a+o*1.15,i),e.moveTo(a,i-o*.85),e.lineTo(a,i+o*.85),e.stroke(),[{x:-.62,y:-.34,amp:.24,label:"12 pc"},{x:.48,y:-.28,amp:.16,label:"28 pc"},{x:-.36,y:.36,amp:.1,label:"64 pc"},{x:.54,y:.34,amp:.05,label:"180 pc"}].forEach((w,P)=>{const k=a+w.x*o,C=i+w.y*o,_=w.amp*o*(.7+g*.6),T=_*.46;e.strokeStyle=P===0?h:x,e.lineWidth=P===0?1.8:1.1,e.beginPath();for(let I=0;I<=48;I++){const z=I/48*G,D=k+Math.cos(z)*_,We=C+Math.sin(z*2)*T*.65;I===0?e.moveTo(D,We):e.lineTo(D,We)}e.stroke();const A=k+Math.cos(p)*_,L=C+Math.sin(p*2)*T*.65;e.fillStyle="#fff5e0",e.beginPath(),e.arc(A,L,3.8,0,G),e.fill(),e.font="500 9.5px ui-monospace, monospace",e.fillStyle=h,e.fillText(w.label,k+_+6,C+3)}),e.setLineDash([5,4]),e.strokeStyle="#ff7280",e.lineWidth=1.6,e.beginPath(),e.moveTo(a-o*.85,i+o*.58),e.lineTo(a+o*.88,i-o*.46),e.stroke(),e.setLineDash([]);const f=(n+r*.08)%1,y=a-o*.85+f*o*1.73,M=i+o*.58-f*o*1.04;return e.fillStyle="#ff7280",e.beginPath(),e.arc(y,M,4.5,0,G),e.fill(),!0}default:return!1}}const E=Math.PI*2;function an(s,t){const{c:e,cx:a,cy:i,R:o,t:r,u:n,v:c,lock:l,warm:d,accent:h,accentSoft:m,second:x}=t;switch(s){case"wave_shaper":{const v=2+n*5,b=1+c*5;e.strokeStyle=h,e.lineWidth=1.6,e.beginPath(),e.arc(a,i,o,0,E),e.stroke(),e.strokeStyle=m,e.lineWidth=1,e.beginPath(),e.arc(a,i,o*1.09,0,E),e.stroke();for(let p=0;p<72;p++){const g=p/72*E,u=p%6===0?9:4;e.strokeStyle=p%6===0?h:m,e.beginPath(),e.moveTo(a+Math.cos(g)*o*1.02,i+Math.sin(g)*o*1.02),e.lineTo(a+Math.cos(g)*(o*1.02+u),i+Math.sin(g)*(o*1.02+u)),e.stroke()}for(let p=0;p<2800;p++){const g=p*2.39996%E,u=Math.sqrt(p/2800)*o*.96,f=Math.cos(g)*u/o,y=Math.sin(g)*u/o,M=Math.cos(v*Math.PI*f)*Math.cos(b*Math.PI*y)-Math.cos(b*Math.PI*f)*Math.cos(v*Math.PI*y),w=Math.exp(-Math.abs(M)*(4.2+l*9.5));w<.22||(e.fillStyle=w>.65?"#fff3d6":w>.44?h:x,e.globalAlpha=Math.min(1,w*1.15),e.fillRect(a+f*o-1.4,i+y*o-1.4,2.9,2.9))}return e.globalAlpha=1,!0}case"light_dispersion":{const v=a-o*1.25;e.strokeStyle=h,e.lineWidth=3,e.beginPath(),e.moveTo(v,i-o*.55),e.lineTo(v,i-10),e.stroke(),e.beginPath(),e.moveTo(v,i+10),e.lineTo(v,i+o*.55),e.stroke();const b=e.createLinearGradient(v-40,i,a-o*.14,i);b.addColorStop(0,"rgba(255,244,218,0.15)"),b.addColorStop(1,"rgba(255,248,230,0.95)"),e.strokeStyle=b,e.lineWidth=5,e.beginPath(),e.moveTo(v-30,i),e.lineTo(a-o*.12,i),e.stroke();const p=(n-.5)*.68;e.save(),e.translate(a-o*.08,i),e.rotate(p),e.fillStyle="rgba(130, 198, 255, 0.16)",e.strokeStyle="#e8f5ff",e.lineWidth=1.8,e.beginPath(),e.moveTo(0,-o*.38),e.lineTo(o*.36,o*.28),e.lineTo(-o*.36,o*.28),e.closePath(),e.fill(),e.stroke(),e.restore();const g=[{col:"#8d5cff",nm:"380nm"},{col:"#3b8aff",nm:"450nm"},{col:"#34e0d8",nm:"500nm"},{col:"#6ce87a",nm:"540nm"},{col:"#ffd25a",nm:"590nm"},{col:"#ff7e3a",nm:"640nm"},{col:"#ff4252",nm:"710nm"}],u=o*1.32;return e.strokeStyle=m,e.lineWidth=1.2,e.beginPath(),e.arc(a,i,u,-.75,.75),e.stroke(),g.forEach((f,y)=>{const M=(y-3)*(.065+c*.085)+p*.85,w=a+Math.cos(M)*u,P=i+Math.sin(M)*u,k=e.createLinearGradient(a+o*.08,i,w,P);k.addColorStop(0,f.col),k.addColorStop(1,"rgba(0,0,0,0.08)"),e.strokeStyle=k,e.lineWidth=11,e.globalAlpha=.68,e.beginPath(),e.moveTo(a+o*.08,i),e.lineTo(w,P),e.stroke(),e.globalAlpha=.92,e.fillStyle=f.col,e.beginPath(),e.arc(w,P,3.2,0,E),e.fill(),e.font="500 9px ui-monospace, monospace",e.fillText(f.nm,w+8,P+3)}),e.globalAlpha=1,!0}case"spectral_prism":{const v=[{r:o*.36,col:"#78b8ff",label:"He-II 468.6nm"},{r:o*.58,col:"#52e8b4",label:"O-III 500.7nm"},{r:o*.8,col:"#ff6472",label:"H-α 656.3nm"},{r:o*1.02,col:"#ffc966",label:"S-II 671.6nm"}];e.strokeStyle=m;for(let p=0;p<24;p++){const g=p/24*E;e.beginPath(),e.moveTo(a+Math.cos(g)*o*.24,i+Math.sin(g)*o*.24),e.lineTo(a+Math.cos(g)*o*1.12,i+Math.sin(g)*o*1.12),e.stroke()}v.forEach((p,g)=>{const u=Math.abs(n-(g+.5)/4)<.38?.95:.36;e.strokeStyle=p.col,e.globalAlpha=u,e.lineWidth=4+l*3.5;const f=c*E+g*.35;e.beginPath(),e.arc(a,i,p.r,f,f+E*(.64+.3*l)),e.stroke(),e.globalAlpha=.9,e.font="500 10px ui-monospace, monospace",e.fillStyle=p.col,e.fillText(p.label,a+p.r+10,i+(g-1.5)*16)});const b=e.createRadialGradient(a,i,2,a,i,o*.26);return b.addColorStop(0,"#ffffff"),b.addColorStop(.45,x),b.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=1,e.fillStyle=b,e.beginPath(),e.arc(a,i,o*.26,0,E),e.fill(),!0}case"michelson_fringe":{const v=(n-.66)*o*.55,b=(c-.52)*o*.45;for(let p=1;p<=28;p++){const g=p/28*o*1.12;e.strokeStyle=h,e.globalAlpha=.32+.48*l,e.lineWidth=1.25,e.beginPath(),e.arc(a-v,i-b,g,0,E),e.stroke(),e.strokeStyle=x,e.beginPath(),e.arc(a+v,i+b,g,0,E),e.stroke()}if(e.globalAlpha=1,l>.45){const p=e.createRadialGradient(a,i,2,a,i,o*.32*l);p.addColorStop(0,"rgba(255,252,238,0.82)"),p.addColorStop(.45,"rgba(244,189,120,0.34)"),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.beginPath(),e.arc(a,i,o*.32*l,0,E),e.fill()}return!0}case"polarization_filter":{const v=Math.pow(Math.cos((n-.66)*Math.PI),2);e.strokeStyle=m,e.lineWidth=1.4,e.beginPath(),e.arc(a,i,o*1.08,0,E),e.stroke();const b=n*Math.PI;e.strokeStyle=h,e.setLineDash([6,4]),e.beginPath(),e.moveTo(a-Math.cos(b)*o*1.12,i-Math.sin(b)*o*1.12),e.lineTo(a+Math.cos(b)*o*1.12,i+Math.sin(b)*o*1.12),e.stroke(),e.setLineDash([]);for(let p=0;p<20;p++){const g=o*(.14+p*.048),u=Math.max(.18,(1-v)*.65);e.strokeStyle=`hsla(${(p*26+c*220+r*20)%360}, 86%, 66%, ${u.toFixed(3)})`,e.lineWidth=5.5,e.beginPath(),e.ellipse(a,i,g,g*(.62+.28*Math.sin(p*.5+r)),b,0,E),e.stroke()}for(let p=0;p<7;p++){const g=p*.92+.35,u=a+Math.cos(g)*o*(.28+p%3*.24),f=i+Math.sin(g)*o*(.32+(p+1)%2*.26),y=e.createRadialGradient(u,f,1,u,f,16);y.addColorStop(0,`rgba(255,248,225,${(.15+v*.85).toFixed(2)})`),y.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=y,e.beginPath(),e.arc(u,f,16,0,E),e.fill()}return!0}case"lens_focus":{const v=e.createRadialGradient(a,i,o*.15,a,i,o*.95);v.addColorStop(0,d>.38?"rgba(244,189,120,0.22)":"rgba(116,216,255,0.22)"),v.addColorStop(.55,"rgba(139,233,192,0.08)"),v.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=v,e.beginPath(),e.arc(a,i,o*.95,0,E),e.fill();for(let b=1;b<=8;b++){const p=b/8*o*1.12;e.strokeStyle=b===4?"#fff3d6":b%2===0?h:x,e.globalAlpha=.28+l*.62,e.lineWidth=b===4?2.6:1.1,e.beginPath();for(let g=0;g<=E+.05;g+=.07){const u=(1-l)*32*Math.cos(2*g+n*E),f=p+u,y=a+Math.cos(g)*f,M=i+Math.sin(g)*f;g===0?e.moveTo(y,M):e.lineTo(y,M)}e.stroke()}e.globalAlpha=.78,e.strokeStyle=h,e.lineWidth=1.2;for(let b=0;b<28;b++){const p=b/28*E,g=o*.78,u=a+Math.cos(p)*g,f=i+Math.sin(p)*g,y=p+Math.PI*.5+(1-l)*.55*Math.sin(p*2+n*E);e.beginPath(),e.moveTo(u-Math.cos(y)*10,f-Math.sin(y)*10),e.lineTo(u+Math.cos(y)*10,f+Math.sin(y)*10),e.stroke()}return e.globalAlpha=1,!0}case"gravity_slingshot":{const v=e.createRadialGradient(a,i,8,a,i,o*1.05);v.addColorStop(0,d>.38?"rgba(244,175,92,0.34)":"rgba(116,216,255,0.32)"),v.addColorStop(.5,"rgba(72,118,196,0.10)"),v.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=v,e.beginPath(),e.arc(a,i,o*1.05,0,E),e.fill(),e.strokeStyle=m;for(let f=1;f<=5;f++)e.beginPath(),e.arc(a,i,f/5*o,0,E),e.stroke();e.fillStyle="#fff3d6",e.beginPath(),e.arc(a,i,13,0,E),e.fill();const b=f=>[a-o*1.25+f*o*2.5,i+(n-.5)*o*.85-Math.exp(-Math.pow((f-.5)*3.1,2))*(o*(.88-c*.62))];e.strokeStyle=l>.7?"#8be9c0":h,e.lineWidth=2.4,e.beginPath();for(let f=0;f<=84;f++){const[y,M]=b(f/84);f===0?e.moveTo(y,M):e.lineTo(y,M)}e.stroke();const p=r*.24%1,[g,u]=b(p);return e.fillStyle="#ffffff",e.beginPath(),e.arc(g,u,5,0,E),e.fill(),e.strokeStyle="#8be9c0",e.lineWidth=2.6,e.beginPath(),e.arc(a+o*1.08,i-o*.14,18,0,E),e.stroke(),!0}case"exoplanet_transit":{const v=i-o*.66,b=o*.34,p=e.createRadialGradient(a-8,v-8,4,a,v,b);p.addColorStop(0,"#fff7de"),p.addColorStop(.65,d>.38?"#f2a44c":"#7ec8ff"),p.addColorStop(1,d>.38?"#8c3416":"#1b4a78"),e.fillStyle=p,e.beginPath(),e.arc(a,v,b,0,E),e.fill();const g=.22+n*.34,u=.18+c*.52,f=r*.22%1,y=a+(f-.5)*o*2.1,M=6+c*12;e.fillStyle="#04060d",e.strokeStyle=x,e.lineWidth=1.4,e.beginPath(),e.arc(y,v+4,M,0,E),e.fill(),e.stroke();const w=o*2.6,P=o*.88,k=a-w*.5,C=i+o*.02;e.strokeStyle=m,e.strokeRect(k,C,w,P),e.strokeStyle=h,e.lineWidth=2.2,e.beginPath();for(let _=0;_<=180;_++){const T=_/180,A=(T+r*.04)%g/g,L=Math.abs(A-.5)<.12?u*Math.cos((A-.5)/.12*Math.PI*.5):0,I=k+T*w,z=C+P*.22+L*P*.62;_===0?e.moveTo(I,z):e.lineTo(I,z)}return e.stroke(),!0}case"binary_mass_scale":{const v=.35+c*.55,b=a-o*.44*(1-v*.45),p=a+o*.44*(.55+v*.45);for(let f=0;f<5;f++){e.strokeStyle=f===2?x:m,e.lineWidth=f===2?1.5:.9;const y=o*(.28+f*.12),M=o*(.22+f*.11);e.beginPath(),e.ellipse(b,i,y,y*.78,0,0,E),e.stroke(),e.beginPath(),e.ellipse(p,i,M,M*.78,0,0,E),e.stroke()}const g=[[(b+p)*.5,i,"L1"],[a,i-o*.72,"L4"],[a,i+o*.72,"L5"]];e.font="500 9.5px ui-monospace, monospace",g.forEach(([f,y,M])=>{e.strokeStyle="#8be9c0",e.beginPath(),e.arc(f,y,4.5,0,E),e.stroke(),e.fillStyle="#8be9c0",e.fillText(M,f+8,y+3)});const u=(n-c)*.42;return e.save(),e.translate(a,i),e.rotate(u),e.strokeStyle=h,e.lineWidth=3,e.beginPath(),e.moveTo(-o*.95,0),e.lineTo(o*.95,0),e.stroke(),e.fillStyle=h,e.beginPath(),e.arc(-o*(.35+n*.45),0,14+c*10,0,E),e.fill(),e.fillStyle=x,e.beginPath(),e.arc(o*(.35+(1-n)*.45),0,20-c*9,0,E),e.fill(),e.restore(),e.strokeStyle="#fff3d6",e.lineWidth=1.6,e.beginPath(),e.moveTo(a,i+8),e.lineTo(a-16,i+42),e.lineTo(a+16,i+42),e.closePath(),e.stroke(),!0}case"einstein_cross":{const v=a-o*.98;e.strokeStyle=m,e.beginPath(),e.arc(v,i,o*.48,0,E),e.stroke(),e.fillStyle="rgba(244,189,120,0.22)",e.beginPath(),e.arc(v,i,o*.14,0,E),e.fill();const b=[0,.18,.34,.54],p=[0,Math.PI*.5,Math.PI,Math.PI*1.5];return["IMG A · 0.0d","IMG B · +11.4d","IMG C · +18.7d","IMG D · +31.2d"].forEach((u,f)=>{const y=f===0?0:(n-.66)*.4+b[f]*(1-l),M=Math.exp(-Math.pow(((-y-r*.08)*3%1+1)%1-.5,2)*38),w=v+Math.cos(p[f])*o*.38,P=i+Math.sin(p[f])*o*.38;e.fillStyle=f===0?h:x,e.beginPath(),e.arc(w,P,4.5+M*7.5,0,E),e.fill();const k=i-o*.78+f*(o*.52),C=a-o*.28,_=o*1.65;e.strokeStyle=m,e.strokeRect(C,k-20,_,40),e.fillStyle=h,e.font="500 9.5px ui-monospace, monospace",e.fillText(u,C+8,k-6),e.strokeStyle=f===0?h:x,e.lineWidth=1.8,e.beginPath();for(let T=0;T<=90;T++){const A=T/90,L=A-y-r*.05,I=Math.exp(-Math.pow((L*3%1+1)%1-.5,2)*48),z=C+A*_,D=k+11-I*22;T===0?e.moveTo(z,D):e.lineTo(z,D)}e.stroke()}),!0}case"pulsar_echo":{e.strokeStyle=m;for(let b=1;b<=4;b++)e.beginPath(),e.arc(a,i,b/4*o,0,E),e.stroke();const v=(r*(1.2+c*1.6)+n*E)%E;for(let b=0;b<28;b++){const p=v-b*.045;e.strokeStyle=d>.38?`rgba(244,189,120,${(1-b/28)*.52})`:`rgba(116,238,210,${(1-b/28)*.56})`,e.lineWidth=2.2,e.beginPath(),e.moveTo(a,i),e.lineTo(a+Math.cos(p)*o,i+Math.sin(p)*o),e.stroke()}return e.fillStyle="#8be9c0",e.beginPath(),e.arc(a+Math.cos(1.1)*o*.78,i+Math.sin(1.1)*o*.78,8.5,0,E),e.fill(),!0}case"multiband_loupe":{const v=o*(.84+c*.24),b=n*E;return[{bg:"rgba(84, 126, 212, 0.26)",title:"OPTICAL 550nm · DUST"},{bg:"rgba(235, 134, 62, 0.26)",title:"NEAR-IR 2.1µm · PROTOSTARS"},{bg:"rgba(82, 224, 198, 0.24)",title:"X-RAY 4 keV · JET CORE"}].forEach((g,u)=>{const f=b+u*E/3,y=f+E/3;if(e.save(),e.beginPath(),e.moveTo(a,i),e.arc(a,i,v,f,y),e.closePath(),e.fillStyle=g.bg,e.fill(),e.clip(),u===0)for(let w=0;w<6;w++)e.fillStyle="rgba(145, 186, 255, 0.24)",e.beginPath(),e.arc(a+Math.cos(w*1.1)*v*.45,i+Math.sin(w*1.1)*v*.45,v*.28,0,E),e.fill();else if(u===1)for(let w=0;w<14;w++){const P=a+Math.cos(w*2.1)*v*(.2+w%4*.17),k=i+Math.sin(w*2.1)*v*(.2+w%3*.2);e.fillStyle="#ffd27a",e.beginPath(),e.arc(P,k,3.5+w%3,0,E),e.fill()}else e.strokeStyle="#98ffe6",e.lineWidth=5,e.beginPath(),e.moveTo(a-v*.7,i-v*.45),e.lineTo(a+v*.7,i+v*.45),e.stroke(),e.fillStyle="#ffffff",e.beginPath(),e.arc(a,i,12,0,E),e.fill();e.restore(),e.strokeStyle=h,e.lineWidth=1.6,e.beginPath(),e.moveTo(a,i),e.arc(a,i,v,f,y),e.closePath(),e.stroke();const M=(f+y)*.5;e.fillStyle="#fff6e4",e.font="600 9.5px ui-monospace, monospace",e.textAlign="center",e.fillText(g.title,a+Math.cos(M)*v*.62,i+Math.sin(M)*v*.62)}),e.textAlign="left",!0}default:return!1}}const ct=[{id:"obsidian",label:"Obsidian Darkroom",bg0:"#101522",bg1:"#03050a",grid:"rgba(160, 200, 235, 0.08)",accent:"#f4bd78",second:"#78e6c8"},{id:"palomar",label:"Palomar Prussian",bg0:"#0a2042",bg1:"#030a18",grid:"rgba(130, 212, 255, 0.12)",accent:"#9ae2ff",second:"#e8f6ff"},{id:"parchment",label:"Bronze Folio",bg0:"#1d140c",bg1:"#090604",grid:"rgba(244, 189, 120, 0.11)",accent:"#ffcb80",second:"#e08e52"},{id:"solaris",label:"Solaris Opal",bg0:"#0b1c24",bg1:"#04090f",grid:"rgba(114, 238, 212, 0.11)",accent:"#62f0d4",second:"#e298ff"},{id:"chiaroscuro",label:"Candle Chiaroscuro",bg0:"#1b1116",bg1:"#050307",grid:"rgba(242, 178, 108, 0.09)",accent:"#f6b96d",second:"#d7849c"},{id:"sophon_cyan",label:"Unfolded Circuit",bg0:"#06182c",bg1:"#020710",grid:"rgba(72, 224, 255, 0.14)",accent:"#4ce8ff",second:"#f4c474"}],on={wave_shaper:{tuneLabel:"Mode Frequency",tuneBLabel:"Phase Symmetry"},light_dispersion:{tuneLabel:"Slit Angle",tuneBLabel:"Dispersion Spread"},spectral_prism:{tuneLabel:"Element Mix",tuneBLabel:"Redshift z"},michelson_fringe:{tuneLabel:"Mirror Arm A",tuneBLabel:"Mirror Arm B"},polarization_filter:{tuneLabel:"Analyzer Angle",tuneBLabel:"Retardation"},lens_focus:{tuneLabel:"Caustic Rotation",tuneBLabel:"Focal Depth"},gravity_slingshot:{tuneLabel:"Launch Azimuth",tuneBLabel:"Periapsis Thrust"},exoplanet_transit:{tuneLabel:"Orbital Period",tuneBLabel:"Planet Radius"},binary_mass_scale:{tuneLabel:"Fulcrum Radius",tuneBLabel:"Companion Mass"},einstein_cross:{tuneLabel:"Delay Offset",tuneBLabel:"Cadence Lock"},pulsar_echo:{tuneLabel:"Sweep Phase",tuneBLabel:"Glitch Rate"},constellation_recall:{tuneLabel:"Rete Rotation",tuneBLabel:"Declination"},blink_spotter:{tuneLabel:"Epoch Cadence",tuneBLabel:"Curvature Fit"},radio_triangulation:{tuneLabel:"Array Bearing",tuneBLabel:"Baseline Null"},coronagraph_mask:{tuneLabel:"Occulter Mask",tuneBLabel:"Apodizer Contrast"},exposure_stacker:{tuneLabel:"Integration",tuneBLabel:"Sigma Clip"},cepheid_ladder:{tuneLabel:"Pulse Period",tuneBLabel:"Dust Extinction"},supernova_echoes:{tuneLabel:"Blast Rewind",tuneBLabel:"Dust Depth"},horizon_seam_stitcher:{tuneLabel:"Tile Shift",tuneBLabel:"Parity Rotation"},multiband_loupe:{tuneLabel:"Sector Angle",tuneBLabel:"Loupe Zoom"},parallax_depth:{tuneLabel:"Orbital Baseline",tuneBLabel:"Depth Stratum"}};function nn(s){return on[s]??{tuneLabel:"Primary Tune",tuneBLabel:"Secondary Tune"}}class ca{constructor(t,e,a){this.host=t,this.onLockChange=e,this.onDialDrag=a,this.canvas=document.createElement("canvas"),this.canvas.style.cursor="crosshair",this.ctx=this.canvas.getContext("2d"),this.host.appendChild(this.canvas),this.themeBtn=document.createElement("button"),this.themeBtn.type="button",this.themeBtn.className="mgs-choice-btn",this.themeBtn.style.cssText="position:absolute;right:22px;top:94px;z-index:5;font-size:10px;padding:4px 8px",this.themeBtn.textContent=`🎨 Plate: ${ct[0].label}`,this.themeBtn.title="Cycle 6 archival 2D illustration paper/ink themes",this.themeBtn.onclick=()=>{this.themeIdx=(this.themeIdx+1)%ct.length,this.themeBtn.textContent=`🎨 Plate: ${ct[this.themeIdx].label}`},this.host.appendChild(this.themeBtn),this.onResizeBound=()=>this.resize(),this.onDownBound=i=>{const o=this.canvas.getBoundingClientRect();o.width<=0||o.height<=0||(this.dragging=!0,this.lastDragX=i.clientX,this.lastDragY=i.clientY,this.rippleX=(i.clientX-o.left)/o.width,this.rippleY=(i.clientY-o.top)/o.height,this.rippleAge=0,this.canvas.setPointerCapture?.(i.pointerId))},this.onPointerBound=i=>{const o=this.canvas.getBoundingClientRect();if(!(o.width<=0||o.height<=0)&&(this.pointerInside=!0,this.pointerX=(i.clientX-o.left)/o.width*2-1,this.pointerY=(i.clientY-o.top)/o.height*2-1,this.dragging&&this.onDialDrag)){const r=i.clientX-this.lastDragX,n=i.clientY-this.lastDragY;this.lastDragX=i.clientX,this.lastDragY=i.clientY,this.onDialDrag(r*.0026,-n*.0026)}},this.onUpBound=()=>{this.dragging=!1},this.onLeaveBound=()=>{this.pointerInside=!1,this.dragging=!1},this.canvas.addEventListener("pointerdown",this.onDownBound),this.canvas.addEventListener("pointermove",this.onPointerBound),window.addEventListener("pointerup",this.onUpBound),this.canvas.addEventListener("pointerleave",this.onLeaveBound),window.addEventListener("resize",this.onResizeBound),this.resize()}canvas;ctx;minigameId="wave_shaper";tune01=.35;tuneB01=.55;warmth01=.85;gameplaySnap=null;pointerX=0;pointerY=0;pointerInside=!1;dragging=!1;lastDragX=0;lastDragY=0;rippleX=.5;rippleY=.5;rippleAge=1;themeIdx=0;themeBtn;elapsed=0;lastMs=0;rafId=0;active=!1;disposed=!1;onLockChange;onDialDrag;onResizeBound;onDownBound;onPointerBound;onUpBound;onLeaveBound;setInstrument(t){this.minigameId=t}setParams(t,e,a){this.tune01=t,this.tuneB01=e,this.warmth01=a}setGameplaySnapshot(t){this.gameplaySnap=t}setActive(t){this.disposed||this.active===t||(this.active=t,t?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const t=Math.max(1,this.host.clientWidth||1280),e=Math.max(1,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(t*a),this.canvas.height=Math.round(e*a)}loop=t=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.06,Math.max(.001,(t-this.lastMs)/1e3));this.lastMs=t,this.elapsed+=e;const a=Math.min(window.devicePixelRatio||1,2),i=this.canvas.width/a,o=this.canvas.height/a,r=this.ctx;r.setTransform(a,0,0,a,0,0);const n=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),c=ct[this.themeIdx],l=this.themeIdx===0?n>.38?"#f4bd78":"#8ee2ff":c.accent,d=n>.38?"rgba(244, 189, 120, 0.28)":"rgba(142, 226, 255, 0.28)",h=this.themeIdx===0?n>.38?"#78e6c8":"#b2a8ff":c.second,m=r.createRadialGradient(i*.5,o*.5,20,i*.5,o*.5,Math.max(i,o)*.65);m.addColorStop(0,this.themeIdx===0?n>.38?"#101522":"#091322":c.bg0),m.addColorStop(1,c.bg1),r.fillStyle=m,r.fillRect(0,0,i,o),Qi(r,i,o,this.elapsed,n),r.strokeStyle=c.grid,r.lineWidth=1;for(let u=80;u<i;u+=80)r.beginPath(),r.moveTo(u,0),r.lineTo(u,o),r.stroke();for(let u=80;u<o;u+=80)r.beginPath(),r.moveTo(0,u),r.lineTo(i,u),r.stroke();this.rippleAge<1&&(this.rippleAge=Math.min(1,this.rippleAge+e*2.4));const x=i*.5,v=o*.5,b=Math.min(i,o)*.33,p=Math.max(0,1-Math.hypot(this.tune01-.66,this.tuneB01-.52)*1.9),g={c:r,cx:x,cy:v,R:b,t:this.elapsed,u:this.tune01,v:this.tuneB01,lock:p,warm:n,accent:l,accentSoft:d,second:h,pointerX:this.pointerX,pointerY:this.pointerY};r.save(),an(this.minigameId,g)||sn(this.minigameId,g),r.restore(),Ji(r,this.canvas,a,i,o,this.minigameId,this.pointerX,this.pointerY,this.pointerInside&&!this.dragging,this.elapsed,l,h,p),this.rippleAge<1&&(r.save(),r.strokeStyle=l,r.globalAlpha=(1-this.rippleAge)*.72,r.lineWidth=1.6,r.beginPath(),r.arc(this.rippleX*i,this.rippleY*o,10+this.rippleAge*44,0,Math.PI*2),r.stroke(),r.restore()),this.gameplaySnap&&Gt(r,i,o,this.gameplaySnap,this.warmth01),this.onLockChange?.(p)};dispose(){this.disposed=!0,this.setActive(!1),this.canvas.removeEventListener("pointerdown",this.onDownBound),this.canvas.removeEventListener("pointermove",this.onPointerBound),window.removeEventListener("pointerup",this.onUpBound),this.canvas.removeEventListener("pointerleave",this.onLeaveBound),window.removeEventListener("resize",this.onResizeBound),this.themeBtn.remove(),this.canvas.remove()}}const Re=[{label:"1/6 · Scientific & Optics",modes:[0,1,2,3]},{label:"2/6 · Psychedelic & Sacred",modes:[4,5,8,9]},{label:"3/6 · Artisanal & Phosphor",modes:[6,7,10,11]},{label:"4/6 · Iridescent & Gouache",modes:[12,13,14,15]},{label:"5/6 · Sci-Fi & Dimensional",modes:[16,17,18,19]},{label:"6/6 · Chiaroscuro & Escher",modes:[20,21,22,23]}];class rn{constructor(t,e){this.parent=t,this.cb=e,this.backdrop=document.createElement("aside"),this.backdrop.className="mgs-quad-modal",this.backdrop.hidden=!0,this.backdrop.innerHTML=`
      <div class="mgs-quad-sheet">
        <header class="mgs-quad-head">
          <div>
            <small data-q-sub>LIVE 4-UP VIEW MATRIX</small>
            <h2 data-q-title>Compare 3D &amp; 2D Directions Side-by-Side</h2>
          </div>
          <div class="mgs-quad-sliders">
            <button type="button" class="mgs-choice-btn" data-q-mode aria-pressed="false">✦ 4 GPU Lenses</button>
            <button type="button" class="mgs-choice-btn" data-q-slot hidden>Model: B (3D I)</button>
            <button type="button" class="mgs-choice-btn" data-q-quartet hidden>⟳ Next Quartet</button>
            <label class="mgs-concept-slider"><span>Tune A</span><input type="range" min="0" max="100" value="56" data-q-sl-a /><output data-q-out-a>56%</output></label>
            <label class="mgs-concept-slider"><span>Tune B</span><input type="range" min="0" max="100" value="48" data-q-sl-b /><output data-q-out-b>48%</output></label>
            <button type="button" class="mgs-pick-btn" data-q-snap>📸 Save PNG</button>
            <button type="button" class="mgs-choice-btn" data-q-close>Close (Esc)</button>
          </div>
        </header>
        <div class="mgs-quad-grid" data-q-grid>
          <div class="mgs-quad-top-gl" data-q-gl-host>
            <div class="mgs-quad-cell-overlay is-left" data-q-dir-ov data-q-open="b">
              <div class="mgs-quad-pill"><span class="mgs-choice-badge">B</span> <strong data-q-lbl-b>3D Concept I</strong></div>
              <button type="button" class="mgs-pick-btn" data-q-pick="b">★ Pick B</button>
            </div>
            <div class="mgs-quad-cell-overlay is-right" data-q-dir-ov data-q-open="c">
              <div class="mgs-quad-pill"><span class="mgs-choice-badge">C</span> <strong data-q-lbl-c>3D Concept II</strong></div>
              <button type="button" class="mgs-pick-btn" data-q-pick="c">★ Pick C</button>
            </div>
            <div class="mgs-quad-lens-overlay" data-q-lens-ov hidden>
              ${[0,1,2,3].map(a=>`<button type="button" class="mgs-quad-lens-cell" data-q-lens-slot="${a}"><span class="mgs-quad-pill" data-q-lens-lbl="${a}"></span></button>`).join("")}
            </div>
          </div>
          <div class="mgs-quad-bot-row" data-q-bot-row>
            <div class="mgs-quad-bot-cell" data-q-open="d">
              <div class="mgs-quad-2d-host" data-q-2d-host></div>
              <div class="mgs-quad-pill"><span class="mgs-choice-badge">D</span> <strong data-q-lbl-d>2D Scientific Lab</strong></div>
              <button type="button" class="mgs-pick-btn mgs-quad-pick-abs" data-q-pick="d">★ Pick D</button>
            </div>
            <div class="mgs-quad-bot-cell mgs-quad-layout-cell">
              <div class="mgs-quad-pill"><span class="mgs-choice-badge">A</span> <strong data-q-lbl-a>Live Playable Layout</strong></div>
              <div class="mgs-quad-layout-body" data-q-layout-body></div>
              <div class="mgs-quad-layout-actions">
                <button type="button" class="mgs-choice-btn" data-q-open="0">Open 0 · Original</button>
                <button type="button" class="mgs-choice-btn" data-q-open="a">Open A · Layout Shell</button>
                <button type="button" class="mgs-pick-btn" data-q-pick="a">★ Pick A</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.parent.appendChild(this.backdrop),this.glHost=this.backdrop.querySelector("[data-q-gl-host]"),this.botRowEl=this.backdrop.querySelector("[data-q-bot-row]"),this.lensGridEl=this.backdrop.querySelector("[data-q-lens-ov]"),this.canvas2DHost=this.backdrop.querySelector("[data-q-2d-host]"),this.layoutCardBody=this.backdrop.querySelector("[data-q-layout-body]"),this.titleEl=this.backdrop.querySelector("[data-q-title]"),this.subEl=this.backdrop.querySelector("[data-q-sub]"),this.modeBtn=this.backdrop.querySelector("[data-q-mode]"),this.slotBtn=this.backdrop.querySelector("[data-q-slot]"),this.quartetBtn=this.backdrop.querySelector("[data-q-quartet]"),this.slA=this.backdrop.querySelector("[data-q-sl-a]"),this.slB=this.backdrop.querySelector("[data-q-sl-b]"),this.outA=this.backdrop.querySelector("[data-q-out-a]"),this.outB=this.backdrop.querySelector("[data-q-out-b]"),this.labelB=this.backdrop.querySelector("[data-q-lbl-b]"),this.labelC=this.backdrop.querySelector("[data-q-lbl-c]"),this.labelD=this.backdrop.querySelector("[data-q-lbl-d]"),this.labelA=this.backdrop.querySelector("[data-q-lbl-a]"),this.backdrop.querySelector("[data-q-close]").onclick=()=>this.close(),this.backdrop.querySelector("[data-q-snap]").onclick=()=>this.exportQuadPng(),this.modeBtn.onclick=()=>this.setMode(this.viewMode==="directions"?"lenses":"directions"),this.slotBtn.onclick=()=>{this.lensSlot=this.lensSlot==="b"?"c":"b",this.syncModeUi()},this.quartetBtn.onclick=()=>{this.quartetIdx=(this.quartetIdx+1)%Re.length,this.syncModeUi()},this.slA.oninput=()=>{this.tune01=Number(this.slA.value)/100,this.outA.textContent=`${Math.round(this.tune01*100)}%`,this.canvas2D?.setParams(this.tune01,this.tuneB01,this.warmth01)},this.slB.oninput=()=>{this.tuneB01=Number(this.slB.value)/100,this.outB.textContent=`${Math.round(this.tuneB01*100)}%`,this.canvas2D?.setParams(this.tune01,this.tuneB01,this.warmth01)},this.backdrop.querySelectorAll("[data-q-pick]").forEach(a=>{a.onclick=i=>{i.stopPropagation();const o=a.dataset.qPick;this.close(),this.cb.onPickChoice(o)}}),this.backdrop.querySelectorAll("[data-q-open]").forEach(a=>{a.onclick=()=>{const i=a.dataset.qOpen;this.close(),this.cb.onSelectChoice(i)}}),this.backdrop.querySelectorAll("[data-q-lens-slot]").forEach(a=>{a.onclick=()=>{const i=Re[this.quartetIdx].modes[Number(a.dataset.qLensSlot)],o=Qe[i]?.id,r=this.lensSlot;this.close(),o&&this.cb.onSelectGrade?.(o),this.cb.onSelectChoice(r)}}),this.onResizeBound=()=>this.resize(),window.addEventListener("resize",this.onResizeBound)}backdrop;glHost;botRowEl;lensGridEl;canvas2DHost;layoutCardBody;titleEl;subEl;modeBtn;slotBtn;quartetBtn;slA;slB;outA;outB;labelB;labelC;labelD;labelA;renderer=null;rt=null;postScene=null;postCam=new Us(-1,1,1,-1,0,1);postMat=null;sceneB=null;sceneC=null;camB=new zt(42,16/9,.1,140);camC=new zt(42,16/9,.1,140);rigB=null;rigC=null;canvas2D=null;minigameId="wave_shaper";viewMode="directions";lensSlot="b";quartetIdx=0;warmth01=.85;tune01=.56;tuneB01=.48;open=!1;disposed=!1;rafId=0;elapsed=0;lastMs=0;onResizeBound;isOpen(){return this.open}setMode(t,e){this.viewMode=t,typeof e=="number"&&(this.quartetIdx=(e%Re.length+Re.length)%Re.length),this.syncModeUi(),this.resize()}show(t,e,a="directions"){if(this.disposed)return;this.minigameId=t,this.warmth01=e,this.viewMode=a;const i=ye(t),o=st.find(r=>r.id===i.choices[1].recommendedShell);this.subEl.textContent=`${i.code} · LIVE 4-UP MATRIX (SHARED 60 FPS WEBGL2 + 24 GPU LENSES)`,this.titleEl.textContent=`${i.title} — All Directions & GPU Lenses`,this.labelB.textContent=i.choices[2].name,this.labelC.textContent=i.choices[3].name,this.labelD.textContent=i.choices[4].name,this.labelA.textContent=i.choices[1].name,this.layoutCardBody.innerHTML=`
      <p><strong>Recommended Live Playable Shell (${o?.badge??"L1"} · ${o?.label??""}):</strong> ${i.choices[1].summary}</p>
      <p style="margin-top:8px;opacity:.85"><strong>Choice 0 (Original):</strong> ${i.choices[0].summary}</p>
      <p style="margin-top:8px;color:#8be9c0;font-family:var(--font-mono);font-size:10.5px">SWITCH TO "✦ 4 GPU LENSES" ABOVE TO COMPARE 4 REAL-TIME SHADERS AT ONCE</p>
    `,this.backdrop.hidden=!1,this.open=!0,this.ensureRenderers(),this.loadRigs(),this.syncModeUi(),this.resize(),this.canvas2D?.setInstrument(t),this.canvas2D?.setParams(this.tune01,this.tuneB01,this.warmth01),this.canvas2D?.setActive(this.viewMode==="directions"),this.lastMs=performance.now(),this.loop(this.lastMs)}close(){this.open&&(this.open=!1,cancelAnimationFrame(this.rafId),this.canvas2D?.setActive(!1),this.disposeRigs(),this.backdrop.hidden=!0,this.cb.onClose())}syncModeUi(){const t=this.viewMode==="lenses";this.backdrop.querySelector("[data-q-grid]").classList.toggle("is-lenses",t),this.botRowEl.hidden=t,this.lensGridEl.hidden=!t,this.backdrop.querySelectorAll("[data-q-dir-ov]").forEach(i=>{i.hidden=t}),this.modeBtn.setAttribute("aria-pressed",String(t)),this.modeBtn.textContent=t?"⊞ 4 Directions":"✦ 4 GPU Lenses",this.slotBtn.hidden=!t,this.slotBtn.textContent=this.lensSlot==="b"?"Model: B (3D I)":"Model: C (3D II)",this.quartetBtn.hidden=!t;const a=Re[this.quartetIdx];this.quartetBtn.textContent=`⟳ ${a.label}`,a.modes.forEach((i,o)=>{const r=this.backdrop.querySelector(`[data-q-lens-lbl="${o}"]`);r&&(r.textContent=Qe[i]?.label??`Mode ${i}`)}),this.canvas2D?.setActive(this.open&&!t)}ensureRenderers(){this.renderer||(this.renderer=new zs({antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=Os,this.renderer.toneMappingExposure=1.12,this.renderer.setScissorTest(!0),this.glHost.prepend(this.renderer.domElement),this.sceneB=this.makeLitScene(),this.sceneC=this.makeLitScene(),this.rt=new Gs(640,360,{minFilter:ft,magFilter:ft,type:Ws}),this.postScene=new gt,this.postMat=new W({vertexShader:na,fragmentShader:ra,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.rt.texture},uResolution:{value:new F(640,360)},uTime:{value:0},uWarmth:{value:.85},uLock:{value:0},uMode:{value:0},uModeB:{value:0},uBlend:{value:0}}}),this.postScene.add(new $(new B(2,2),this.postMat))),this.canvas2D||(this.canvas2D=new ca(this.canvas2DHost))}makeLitScene(){const t=new gt;t.add(new Ns(7375020,.8));const e=new Vs(16769202,1.8);e.position.set(5,7,6);const a=new Ot(7657727,2.1,26);return a.position.set(-5,3,-5),t.add(e,a),t}loadRigs(){this.disposeRigs(),this.rigB=Vt(this.minigameId,"b"),this.rigC=Vt(this.minigameId,"c"),this.sceneB?.add(this.rigB.root),this.sceneC?.add(this.rigC.root),this.camB.fov=this.rigB.fov,this.camC.fov=this.rigC.fov}disposeRigs(){this.rigB&&(this.sceneB?.remove(this.rigB.root),this.rigB.dispose(),this.rigB=null),this.rigC&&(this.sceneC?.remove(this.rigC.root),this.rigC.dispose(),this.rigC=null)}resize(){if(!this.open||!this.renderer)return;const t=Math.max(2,this.glHost.clientWidth||1040),e=Math.max(2,this.glHost.clientHeight||380);this.renderer.setSize(t,e,!1);const a=t*.5,i=this.viewMode==="lenses"?e*.5:e,o=Math.max(.5,a/Math.max(1,i));this.camB.aspect=o,this.camB.updateProjectionMatrix(),this.camC.aspect=o,this.camC.updateProjectionMatrix();const r=Math.min(window.devicePixelRatio||1,2),n=Math.max(2,Math.round(a*r)),c=Math.max(2,Math.round(i*r));this.rt?.setSize(n,c),this.postMat?.uniforms.uResolution.value.set(n,c),this.canvas2D?.resize()}loop=t=>{if(!this.open||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.06,Math.max(.001,(t-this.lastMs)/1e3));if(this.lastMs=t,this.elapsed+=e,!this.renderer||!this.sceneB||!this.sceneC||!this.rigB||!this.rigC)return;const a=Math.max(2,this.glHost.clientWidth||1040),i=Math.max(2,this.glHost.clientHeight||380),o=Math.floor(a*.5),r=Math.sin(this.elapsed*.42)*.24,n=(l,d,h)=>{const m=new U(...d.cameraLookAt),x=new U(...d.cameraPos).sub(m),v=new Hs().setFromVector3(x);v.theta+=r+h,x.setFromSpherical(v),l.position.copy(m).add(x),l.lookAt(m)},c={t:this.elapsed,tune01:this.tune01,tuneB01:this.tuneB01,warmth01:this.warmth01,pointerX:0,pointerY:0,reducedMotion:!1};if(this.viewMode==="lenses"&&this.rt&&this.postScene&&this.postMat){const l=this.lensSlot==="b"?this.camB:this.camC,d=this.lensSlot==="b"?this.rigB:this.rigC,h=this.lensSlot==="b"?this.sceneB:this.sceneC;n(l,d,this.lensSlot==="b"?0:.14);const m=d.update(c);this.renderer.setScissorTest(!1),this.renderer.setRenderTarget(this.rt),this.renderer.setClearColor(263951,1),this.renderer.render(h,l),this.renderer.setRenderTarget(null),this.renderer.setScissorTest(!0);const x=Math.floor(i*.5),v=Re[this.quartetIdx].modes,b=[[0,x,o,i-x],[o,x,a-o,i-x],[0,0,o,x],[o,0,a-o,x]];this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uWarmth.value=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),this.postMat.uniforms.uLock.value=m,b.forEach(([p,g,u,f],y)=>{this.postMat.uniforms.uMode.value=v[y],this.renderer.setViewport(p,g,u,f),this.renderer.setScissor(p,g,u,f),this.renderer.render(this.postScene,this.postCam)});return}n(this.camB,this.rigB,0),n(this.camC,this.rigC,.14),this.rigB.update(c),this.rigC.update(c),this.renderer.setClearColor(330002,1),this.renderer.setViewport(0,0,o,i),this.renderer.setScissor(0,0,o,i),this.renderer.render(this.sceneB,this.camB),this.renderer.setViewport(o,0,a-o,i),this.renderer.setScissor(o,0,a-o,i),this.renderer.render(this.sceneC,this.camC)};exportQuadPng(){if(!this.renderer)return;const t=ye(this.minigameId),e=document.createElement("canvas");e.width=1600,e.height=960;const a=e.getContext("2d");if(a.fillStyle="#050912",a.fillRect(0,0,1600,960),a.fillStyle="#0a121f",a.fillRect(0,0,1600,62),a.font="600 13px ui-monospace, monospace",a.fillStyle="#efbd7c",a.fillText(`INSTANCE-1419 · ${t.code} · ${t.title.toUpperCase()} · ${this.viewMode==="lenses"?"4-UP GPU LENS MATRIX":"4-UP DIRECTION SHEET"}`,28,37),this.viewMode==="lenses")a.drawImage(this.renderer.domElement,0,62,1600,898);else{a.drawImage(this.renderer.domElement,0,62,1600,480);const o=this.canvas2DHost.querySelector("canvas");o&&a.drawImage(o,0,542,800,418),a.fillStyle="#09101c",a.fillRect(800,542,800,418),a.fillStyle="#efbd7c",a.font="600 14px ui-monospace, monospace",a.fillText(`A · ${t.choices[1].name}`,824,582),a.fillStyle="#c8d8e8",a.font="400 15px system-ui, sans-serif",a.fillText(t.choices[1].summary.slice(0,74),824,624),a.fillText(t.choices[1].summary.slice(74),824,648)}const i=document.createElement("a");i.href=e.toDataURL("image/png"),i.download=`instance-1419-${t.id}-4up-${this.viewMode}.png`,i.click()}dispose(){this.disposed=!0,this.close(),window.removeEventListener("resize",this.onResizeBound),this.canvas2D?.dispose(),this.rt?.dispose(),this.postMat?.dispose(),this.renderer?.dispose(),this.backdrop.remove()}}const da=[{id:"canonical",badge:"F0",label:"Feel: Canonical Live",shortDesc:"Production balance & physics exactly as shipped in the live game."},{id:"zeiss_precision",badge:"F1",label:"Feel: Zeiss Precision",shortDesc:"Surgical Palomar calm: 98% optical clarity, ultra-low drift, crisp instrument poise."},{id:"dream_bleed_s5",badge:"F2",label:"Feel: Shift-5 Dream Bleed",shortDesc:"Late-game reality bleed: 92% anomaly surge, high chaos drift & breathing dream-ink aura."},{id:"syzygy_hyper",badge:"F3",label:"Feel: Three-Sun Syzygy",shortDesc:"Chaotic-era harmonic instability oscillating warmth wavelength & turbulence every 4s."}],ha=new Set(da.map(s=>s.id));function ln(s){return!!(s&&ha.has(s))}function cn(s,t,e=0){if(t==="canonical")return s;if(t==="zeiss_precision")return{...s,opticalFidelity:Math.max(s.opticalFidelity,.98),chaosDrift:Math.min(s.chaosDrift,4),anomalyBleed:Math.min(s.anomalyBleed??0,.12)};if(t==="dream_bleed_s5")return{...s,shift:Math.max(s.shift,5),fractalStage:6,chaosDrift:Math.max(s.chaosDrift,56),anomalyBleed:.92,wavelengthNm:510+Math.round(70*Math.sin(e*.9))};const a=.5+.5*Math.sin(e*1.55);return{...s,shift:Math.max(s.shift,4),chaosDrift:Math.round(28+a*48),anomalyBleed:.45+a*.45,wavelengthNm:Math.round(445+a*210),opticalFidelity:Math.max(.45,s.opticalFidelity-a*.22)}}class dn{constructor(t,e){this.stageFrame=t,this.onPulseState=e}mode="canonical";timer=null;startMs=0;getMode(){return this.mode}setMode(t){ha.has(t)&&(this.mode=t,this.stageFrame.dataset.feelMutator=t,this.stopTimer(),(t==="dream_bleed_s5"||t==="syzygy_hyper")&&(this.startMs=performance.now(),this.timer=window.setInterval(()=>this.onPulseState(),420)),this.onPulseState())}transformState(t){const e=this.startMs?(performance.now()-this.startMs)/1e3:0;return cn(t,this.mode,e)}stopTimer(){this.timer!==null&&(window.clearInterval(this.timer),this.timer=null)}dispose(){this.stopTimer(),delete this.stageFrame.dataset.feelMutator}}const Rt="i1419-mg-quick-finder-css",$t=40,hn=[["all","All"],["variants","Variants"],["instruments","Instruments"],["lenses","Optical Lenses"],["shells","Layout Shells"],["backdrops","3D Backdrops"],["gameplay","Gameplay"]],pn={wave_spectrum:"Wave & Spectrum",gravity_orbits:"Gravity & Orbits",deep_sky_optics:"Deep-Sky Optics",horizon_survey:"Horizon Survey"},mn=['.mg-qf-bg[hidden]{display:none!important}.mg-qf-bg{position:fixed;inset:0;z-index:9425;display:flex;align-items:flex-start;justify-content:center;padding:min(9vh,76px) 16px 24px;background:rgba(3,6,13,.76);backdrop-filter:blur(10px);font-family:-apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif;color:#f3eadc}',".mg-qf-box{width:min(740px,100%);max-height:min(78vh,660px);display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(11,17,30,.97),rgba(6,10,19,.98));border:1px solid rgba(239,189,124,.46);border-radius:10px;box-shadow:0 28px 80px rgba(0,0,0,.82),inset 0 1px 0 rgba(255,232,190,.12);overflow:hidden}",".mg-qf-top{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(239,189,124,.2);background:rgba(14,22,38,.78)}.mg-qf-icon{color:#efbd7c;font:600 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;padding:4px 6px;border-radius:4px;border:1px solid rgba(239,189,124,.34);background:rgba(239,189,124,.1);flex-shrink:0}.mg-qf-input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:#fbf5ea;font:400 15px/1.3 -apple-system,BlinkMacSystemFont,Inter,sans-serif;caret-color:#efbd7c}.mg-qf-input::placeholder{color:rgba(218,210,196,.46)}",".mg-qf-count{font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;color:rgba(239,189,124,.88);white-space:nowrap;flex-shrink:0}.mg-qf-x{appearance:none;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4;border-radius:5px;padding:4px 8px;font:600 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer}.mg-qf-x:hover{border-color:rgba(239,189,124,.55);color:#fff7e8}",".mg-qf-cats{display:flex;align-items:center;gap:6px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.07);overflow-x:auto;scrollbar-width:none;flex-shrink:0}.mg-qf-chip{appearance:none;border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.035);color:rgba(232,223,210,.76);border-radius:999px;padding:5px 10px;font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;cursor:pointer;white-space:nowrap;transition:border-color .14s,background .14s,color .14s}.mg-qf-chip:hover{border-color:rgba(239,189,124,.45);color:#fbf5ea}.mg-qf-chip.is-on{background:rgba(239,189,124,.2);border-color:rgba(239,189,124,.78);color:#fcecd2}",".mg-qf-list{flex:1;min-height:120px;overflow-y:auto;padding:8px;display:flex;flex-direction:column;gap:4px}.mg-qf-row{display:flex;align-items:center;gap:10px;width:100%;text-align:left;appearance:none;padding:8px 10px;border-radius:7px;border:1px solid transparent;background:rgba(255,255,255,.02);color:inherit;cursor:pointer;transition:background .1s,border-color .1s}.mg-qf-row:hover,.mg-qf-row.is-sel{background:rgba(239,189,124,.12);border-color:rgba(239,189,124,.56)}",".mg-qf-badge{flex-shrink:0;min-width:58px;text-align:center;padding:3px 6px;border-radius:4px;background:rgba(239,189,124,.13);border:1px solid rgba(239,189,124,.32);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.05em}.mg-qf-sw{display:inline-flex;align-items:center;gap:2px;flex-shrink:0}.mg-qf-sw i{width:8px;height:8px;border-radius:50%;border:1px solid rgba(255,255,255,.32);display:block}.mg-qf-main{min-width:0;flex:1}.mg-qf-t{font:600 12.5px/1.25 -apple-system,BlinkMacSystemFont,Inter,sans-serif;color:#faf3e7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mg-qf-s{margin-top:2px;font:400 11.5px/1.3 -apple-system,BlinkMacSystemFont,Inter,sans-serif;color:rgba(222,216,204,.66);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",".mg-qf-kind{flex-shrink:0;padding:2px 6px;border-radius:4px;background:rgba(136,196,240,.11);border:1px solid rgba(136,196,240,.24);color:#9fd2f6;font:600 9px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em}.mg-qf-ret{flex-shrink:0;color:#efbd7c;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;opacity:0}.mg-qf-row.is-sel .mg-qf-ret{opacity:.95}.mg-qf-empty{padding:34px 16px;text-align:center;color:rgba(222,216,204,.62);font-size:12.5px}.mg-qf-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 12px;border-top:1px solid rgba(239,189,124,.16);background:rgba(5,9,17,.9);color:rgba(218,210,196,.58);font:500 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.05em}"].join(""),pt=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/×/g,"x").replace(/[^a-z0-9]+/g," ").trim(),$e=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Ps=(s,t)=>s.startsWith(t)||s.includes(` ${t}`);function un(s){const t=[],e=(a,i,o,r,n,c,l,d,h)=>{t.push({cat:a,kind:i,badge:o,title:r,sub:n,swatch:h,priority:l,run:d,normBadge:pt(o),normTitle:pt(r),normMeta:pt(`${o} ${r} ${n} ${c}`)})};for(const a of St)e("variants","VARIANT",a.badge,a.name,a.minigamePack.summary,`${a.id} ${a.shortName} ${a.tagline} ${a.inspiration} ${a.dreamBiome} ${a.dreamFilter} ${a.minigamePack.sampleId} ${a.minigamePack.shell} ${a.minigamePack.grade} ${a.minigamePack.alchemyB??""} ${a.minigamePack.backdrop} ${a.minigamePack.gameplayMode} pack variant`,9,()=>s.onApplyPack(a.id),a.swatch);for(const a of be)e("instruments","INSTR",a.code,a.title,`${pn[a.group]} · ${a.choices[2].name} / ${a.choices[3].name}`,`${a.id} ${a.group} instrument minigame ${a.choices.map(i=>`${i.name} ${i.summary}`).join(" ")}`,8,()=>s.onSelectMinigame(a.id));Qe.forEach((a,i)=>e("lenses","LENS",`G${String(i+1).padStart(2,"0")}`,a.label.replace(/^✦\s*/,""),a.shortDesc,`${a.id} ${a.label} grade lens shader optical post glsl`,7,()=>s.onSelectGrade(a.id)));for(const a of st)e("shells","SHELL",a.badge,a.label,a.shortDesc,`${a.id} shell layout bezel frame hud`,7,()=>s.onSelectShell(a.id));Qt.forEach((a,i)=>e("backdrops","STAGE",`B${String(i+1).padStart(2,"0")}`,a.label,`3D Ambient Stage Enclosure · ${a.id.replace(/_/g," ")}`,`${a.id} ${a.label} backdrop stage enclosure 3d ambient`,6,()=>s.onSelectBackdrop(a.id)));for(const a of js)e("gameplay","MODE",a.badge,a.label,a.shortDesc,`${a.id} ${a.badge} gameplay mode loop lab playable`,8,()=>s.onSelectGameplay(a.id));return t}function gn(s,t,e){if(!t.length)return s.priority;let a=s.priority;for(const i of t){if(!s.normMeta.includes(i))return-1;a+=Ps(s.normTitle,i)?32:s.normTitle.includes(i)?20:Ps(s.normMeta,i)?10:4}return s.normBadge===e||s.normTitle===e?a+=120:s.normTitle.startsWith(e)?a+=80:s.normTitle.includes(e)&&(a+=48),a}class fn{items;el;input;countEl;catsEl;listEl;visible=[];cat="all";sel=0;open=!1;disposed=!1;onKeyDown=t=>{if(!this.disposed){if((t.metaKey||t.ctrlKey)&&t.key.toLowerCase()==="k"){t.preventDefault(),t.stopPropagation(),this.toggle();return}!this.open||t.isComposing||(t.key==="Escape"?(t.preventDefault(),t.stopPropagation(),this.hide()):t.key==="ArrowDown"?(t.preventDefault(),t.stopPropagation(),this.move(1)):t.key==="ArrowUp"?(t.preventDefault(),t.stopPropagation(),this.move(-1)):t.key==="Enter"&&(t.preventDefault(),t.stopPropagation(),this.runAt(this.sel)))}};constructor(t){if(this.items=un(t),!document.getElementById(Rt)){const e=document.createElement("style");e.id=Rt,e.textContent=mn,document.head.appendChild(e)}this.el=document.createElement("div"),this.el.className="mg-qf-bg",this.el.hidden=!0,this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-label","Minigame Studio Quick Explorer"),this.el.innerHTML=`<div class="mg-qf-box"><div class="mg-qf-top"><span class="mg-qf-icon">⌘K</span><input class="mg-qf-input" type="search" spellcheck="false" autocomplete="off" placeholder="Jump anywhere… pulsar, prism, robed, dune, escher, jade, astrolabe, surge, V9, L16"><span class="mg-qf-count" data-count></span><button type="button" class="mg-qf-x" data-close>ESC</button></div><div class="mg-qf-cats" data-cats></div><div class="mg-qf-list" data-list></div><div class="mg-qf-foot"><span>↑↓ navigate · ↵ jump · esc close · ⌘K toggle</span><span>${this.items.length} indexed minigame items</span></div></div>`,this.input=this.el.querySelector(".mg-qf-input"),this.countEl=this.el.querySelector("[data-count]"),this.catsEl=this.el.querySelector("[data-cats]"),this.listEl=this.el.querySelector("[data-list]"),this.el.addEventListener("click",e=>{e.target===this.el&&this.hide()}),this.el.querySelector("[data-close]").onclick=()=>this.hide(),this.input.addEventListener("input",()=>{this.sel=0,this.render()});for(const[e,a]of hn){const i=document.createElement("button");i.type="button",i.className=`mg-qf-chip${e==="all"?" is-on":""}`,i.dataset.cat=e,i.textContent=a,i.onclick=()=>{this.cat=e,this.sel=0,this.render(),this.input.focus()},this.catsEl.appendChild(i)}this.listEl.addEventListener("click",e=>{const a=e.target.closest("[data-idx]");a&&this.runAt(Number(a.dataset.idx))}),this.listEl.addEventListener("mousemove",e=>{const a=e.target.closest("[data-idx]"),i=a?Number(a.dataset.idx):-1;i>=0&&i!==this.sel&&(this.sel=i,this.syncSelection(!1))}),document.body.appendChild(this.el),window.addEventListener("keydown",this.onKeyDown,!0)}isOpen(){return!this.disposed&&this.open}show(){this.disposed||(this.open=!0,this.el.hidden=!1,this.render(),this.input.focus(),this.input.select())}hide(){this.disposed||(this.open=!1,this.el.hidden=!0)}toggle(){this.isOpen()?this.hide():this.show()}dispose(){this.disposed||(this.disposed=!0,this.open=!1,window.removeEventListener("keydown",this.onKeyDown,!0),this.el.remove(),document.querySelector(".mg-qf-bg")||document.getElementById(Rt)?.remove())}move(t){this.visible.length&&(this.sel=(this.sel+t+this.visible.length)%this.visible.length,this.syncSelection(!0))}runAt(t){const e=this.visible[t];e&&(this.hide(),e.run())}syncSelection(t){this.listEl.querySelectorAll("[data-idx]").forEach((e,a)=>{const i=a===this.sel;e.classList.toggle("is-sel",i),i&&t&&e.scrollIntoView({block:"nearest"})})}render(){const t=pt(this.input.value),e=t?t.split(" "):[],a=[];for(const o of this.items){if(this.cat!=="all"&&o.cat!==this.cat)continue;const r=gn(o,e,t);r>=0&&a.push({item:o,score:r})}a.sort((o,r)=>r.score-o.score),this.visible=a.slice(0,$t).map(o=>o.item),this.sel>=this.visible.length&&(this.sel=0),this.catsEl.querySelectorAll("[data-cat]").forEach(o=>o.classList.toggle("is-on",o.dataset.cat===this.cat));const i=a.length;if(this.countEl.textContent=i>$t?`${$t} of ${i}`:`${i} match${i===1?"":"es"}`,!this.visible.length){this.listEl.innerHTML=`<div class="mg-qf-empty">No minigame items match "${$e(this.input.value.trim())}" — try <b>pulsar</b>, <b>prism</b>, <b>robed</b>, <b>escher</b>, <b>jade</b>, <b>astrolabe</b>, <b>surge</b>, <b>V9</b>.</div>`;return}this.listEl.innerHTML=this.visible.map((o,r)=>{const n=o.swatch?`<span class="mg-qf-sw"><i style="background:${$e(o.swatch[0])}"></i><i style="background:${$e(o.swatch[1])}"></i></span>`:"";return`<button type="button" class="mg-qf-row${r===this.sel?" is-sel":""}" data-idx="${r}"><span class="mg-qf-badge">${$e(o.badge)}</span>${n}<span class="mg-qf-main"><div class="mg-qf-t">${$e(o.title)}</div><div class="mg-qf-s">${$e(o.sub)}</div></span><span class="mg-qf-kind">${$e(o.kind)}</span><span class="mg-qf-ret">↵</span></button>`}).join("")}}function vn(s){const t=ye(s.activeId),e=t.choices.find(a=>a.key===s.choice)??t.choices[0];return{studio:"minigame",title:`${t.code} · ${t.title} — Choice ${e.badge} (${e.name})`,stateSummary:`choice=${s.choice} · shell=${s.shell} · lens=${s.grade} · backdrop=${s.backdropMode} · gameplay=${s.gameplayMode} · H=${Math.round(s.warmth01*100)}%`,deepLink:window.location.href}}function bn(s,t){if(s==="clear")return{};const e={...t};for(const a of Object.keys(Ht)){const i=s==="best"?Ht[a]:s;e[a]={choice:i,shell:i==="a"?ye(a).choices[1].recommendedShell??"split_console":"fullbleed"}}return e}function yn(s){const t=URL.createObjectURL(new Blob([Rs(s)],{type:"text/markdown;charset=utf-8"})),e=document.createElement("a");e.href=t,e.download="instance-1419-minigame-views-picks.md",e.click(),URL.revokeObjectURL(t)}const xn=[{id:"love",label:"★ Love"},{id:"keep",label:"✓ Keep"},{id:"tweak",label:"~ Tweak"},{id:"cut",label:"✕ Cut"}],wn=[{key:"0",label:"Original 2D"},{key:"a",label:"Live Layout"},{key:"b",label:"3D View I"},{key:"c",label:"3D View II"},{key:"d",label:"2D Lab"}],Sn=new Set(St.map(s=>s.id));function Cs(s){return!!(s&&Sn.has(s))}function Mn(){return['<option value="">✦ Variant Pack (Freeform)</option>',...St.map(s=>`<option value="${s.id}">${s.badge} · ${s.name}</option>`)].join("")}class _n{constructor(t,e){this.host=t,this.drawer=new Va({getLiveSnapshot:()=>this.host.getLiveSnapshot(),conceptOrder:St.map(i=>({id:i.id,name:`${i.badge} · ${i.name}`})),onCountChanged:i=>{this.host.feedbackBtn.textContent=i>0?`📝 Feedback (${i})`:"📝 Feedback"}}),this.quickFinder=new fn({onSelectMinigame:i=>this.host.onSelectMinigame?.(i),onApplyPack:i=>this.selectPack(i,this.guidedMode,!0),onSelectGrade:i=>this.host.onSelectGrade?.(i),onSelectShell:i=>this.host.onSelectShell?.(i),onSelectBackdrop:i=>this.host.onSelectBackdrop?.(i),onSelectGameplay:i=>this.host.onSelectGameplay?.(i)}),this.findBtn=document.createElement("button"),this.findBtn.type="button",this.findBtn.className="mgs-choice-btn",this.findBtn.textContent="🔍 Find",this.findBtn.title="Spotlight Quick Finder across all 21 instruments, 12 packs, 24 lenses, 20 shells & 12 backdrops (⌘K / Ctrl+K)",this.findBtn.onclick=()=>this.quickFinder.toggle(),this.host.feedbackBtn.insertAdjacentElement("beforebegin",this.findBtn),this.ribbonEl=document.createElement("section"),this.ribbonEl.className="mgs-pack-ribbon",this.ribbonEl.hidden=!0,document.body.appendChild(this.ribbonEl),this.host.feedbackBtn.onclick=()=>this.drawer.toggle(),this.host.packSelect.onchange=()=>{const i=this.host.packSelect.value;this.host.packSelect.blur(),Cs(i)?this.selectPack(i,this.guidedMode,!0):this.clearPack(!0)};const a=e.get("pack");this.guidedMode=e.get("guided")==="1",Cs(a)&&(this.activePackId=a,this.host.packSelect.value=a,this.renderRibbon())}drawer;quickFinder;findBtn;ribbonEl;activePackId=null;guidedMode=!1;configureOpen=!1;getActivePackId(){return this.activePackId}isGuidedMode(){return this.guidedMode}openFeedbackDrawer(){this.drawer.show()}refreshFeedbackSnapshot(){this.drawer.isOpen()&&this.drawer.refreshSnapshot(),this.guidedMode&&this.activePackId&&this.renderRibbon()}applyInitialPackIfPresent(){return this.activePackId?(this.host.onApplyPack(Et(this.activePackId),!0),!0):!1}selectPack(t,e=this.guidedMode,a=!0){this.activePackId=t,this.guidedMode=e,this.host.packSelect.value=t,this.renderRibbon(),a&&this.host.onApplyPack(Et(t),!1),this.host.onSyncUrl()}clearPack(t=!0){this.activePackId=null,this.guidedMode=!1,this.configureOpen=!1,this.host.packSelect.value="",this.syncCleanClass(),this.ribbonEl.hidden=!0,t&&this.host.onSyncUrl()}appendUrlParams(t){this.activePackId?t.searchParams.set("pack",this.activePackId):t.searchParams.delete("pack"),this.guidedMode&&this.activePackId?t.searchParams.set("guided","1"):t.searchParams.delete("guided")}syncCleanClass(){const t=!!(this.guidedMode&&this.activePackId),e=this.host.rootEl?.querySelector("#mgs-root")??this.host.rootEl;e?.classList.toggle("is-guided-clean",t),e?.classList.toggle("is-guided-config-open",t&&this.configureOpen)}renderRibbon(){if(this.syncCleanClass(),!this.activePackId||!this.guidedMode){this.ribbonEl.hidden=!0;return}const t=Et(this.activePackId),e=Ba().aspectNotes[`${t.id}::minigames`],a=this.host.getActiveChoice?.()??t.minigamePack.choice,i=`?visualstudio=1&guided=1&pack=${t.id}&step=6`,o=`?visualstudio=1&guided=1&pack=${t.id}&step=8`;this.ribbonEl.className="df-guided-bar mgs-guided-dock",this.ribbonEl.hidden=!1,this.ribbonEl.innerHTML=`
      <div class="df-guided-row df-guided-top">
        <div class="df-guided-nav">
          <a class="df-btn" href="${i}" title="Back to Mirror Pilgrimage (Step 7)">← Back (Step 7)</a>
          <div class="df-guided-picker" role="group" aria-label="Switch minigame view style">
            ${wn.map(n=>`<button type="button" class="df-btn" data-mp-choice="${n.key}" aria-pressed="${a===n.key}">${n.label}</button>`).join("")}
          </div>
          <a class="df-btn is-gold" href="${o}" title="Continue to Cryo Hibernation Coda (Step 9)">Next: Cryo Coda (Step 9) →</a>
        </div>
        <div class="df-guided-utils">
          <button type="button" class="df-btn ${this.configureOpen?"is-gold":""}" data-mp-cfg aria-pressed="${this.configureOpen}" title="Show lenses, layout shells, backdrops &amp; sliders">${this.configureOpen?"▾ Hide Config":"⚙ Configure"}</button>
          <button type="button" class="df-btn is-primary" data-mp-export>📋 Export</button>
          <button type="button" class="df-btn" data-mp-close title="Exit Guided Walkthrough to Full Minigame Studio">Exit</button>
        </div>
      </div>
      <div class="df-guided-target-bar">
        <span class="df-guided-target-label">GIVING FEEDBACK ON</span>
        <strong class="df-guided-target-name">${t.badge} ${t.name} · Step 8/9: Minigame Style &amp; Layout</strong>
        <span class="df-guided-prompt">${Pn(t.minigamePack.summary)}</span>
      </div>
      <div class="df-guided-row df-guided-bottom">
        <div class="df-guided-feedback">
          <div class="df-verdicts" role="group" aria-label="Rate minigame style">
            ${xn.map(n=>`<button type="button" class="df-btn" data-mp-v="${n.id}" data-v="${n.id}" aria-pressed="${e?.verdict===n.id}">${n.label}</button>`).join("")}
          </div>
          <input type="text" class="df-guided-input" data-mp-note value="${kn(e?.note??"")}" placeholder="Your feedback on ${t.badge} Minigame Style &amp; Layout (auto-saved)…" />
        </div>
      </div>
    `,this.ribbonEl.querySelectorAll("[data-mp-choice]").forEach(n=>{n.onclick=()=>{this.host.onSelectChoice?.(n.dataset.mpChoice),this.renderRibbon()}}),this.ribbonEl.querySelector("[data-mp-cfg]").onclick=()=>{this.configureOpen=!this.configureOpen,this.renderRibbon()},this.ribbonEl.querySelector("[data-mp-export]").onclick=()=>this.drawer.show(),this.ribbonEl.querySelectorAll("[data-mp-v]").forEach(n=>{n.onclick=()=>{const c=n.dataset.mpV;ps(t.id,"minigames","Minigame Style & Layout",{verdict:c,deepLink:window.location.href}),this.drawer.notifyCount(),this.renderRibbon()}});const r=this.ribbonEl.querySelector("[data-mp-note]");r.oninput=()=>{ps(t.id,"minigames","Minigame Style & Layout",{note:r.value,deepLink:window.location.href}),this.drawer.notifyCount()},this.ribbonEl.querySelector("[data-mp-close]").onclick=()=>this.clearPack(!0)}dispose(){(this.host.rootEl?.querySelector("#mgs-root")??this.host.rootEl)?.classList.remove("is-guided-clean","is-guided-config-open"),this.drawer.dispose(),this.quickFinder.dispose(),this.findBtn.remove(),this.ribbonEl.remove()}}function kn(s){return s.replace(/[&"<>]/g,t=>({"&":"&amp;",'"':"&quot;","<":"&lt;",">":"&gt;"})[t])}function Pn(s){return s.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t])}const De=["0","a","b","c","d"],Ts=[{id:"wave_shaper",choice:"b",grade:"zeiss"},{id:"light_dispersion",choice:"b",grade:"prism_chromatic"},{id:"spectral_prism",choice:"b",grade:"oneiric_dream"},{id:"michelson_fringe",choice:"c",grade:"zeiss"},{id:"lens_focus",choice:"a"},{id:"gravity_slingshot",choice:"b",grade:"infrared"},{id:"binary_mass_scale",choice:"b",grade:"zeiss"},{id:"pulsar_echo",choice:"b",grade:"cyanotype"},{id:"constellation_recall",choice:"c",grade:"zeiss"},{id:"radio_triangulation",choice:"b",grade:"zeiss"},{id:"coronagraph_mask",choice:"b",grade:"infrared"},{id:"exposure_stacker",choice:"c",grade:"zeiss"},{id:"cepheid_ladder",choice:"b",grade:"oneiric_dream"},{id:"supernova_echoes",choice:"b",grade:"infrared"},{id:"horizon_seam_stitcher",choice:"b",grade:"cyanotype"},{id:"multiband_loupe",choice:"c",grade:"prism_chromatic"},{id:"parallax_depth",choice:"c",grade:"zeiss"}];function Cn(){return`
    <span class="mgs-view-group-label">VIEW (5)</span>
    <div class="mgs-choice-pills" role="group" aria-label="View choice 0 to D">
      ${De.map(s=>`
        <button type="button" class="mgs-choice-btn" data-choice="${s}" aria-pressed="false">
          <span class="mgs-choice-badge">${s.toUpperCase()}</span>
          <span class="mgs-choice-name"></span>
          <span class="mgs-choice-dim"></span>
        </button>`).join("")}
    </div>
    <select class="mgs-shell-select" id="mgs-shell-select" aria-label="Live playable layout shell">
      ${st.map(s=>`<option value="${s.id}">${s.badge} · ${s.label}</option>`).join("")}
    </select>
    <select class="mgs-shell-select" id="mgs-feel-select" aria-label="Live gameplay feel mutator">
      ${da.map(s=>`<option value="${s.id}">${s.badge} · ${s.label}</option>`).join("")}
    </select>
    <select class="mgs-shell-select" id="mgs-pack-select" aria-label="Curated Game Variant Pack">
      ${Mn()}
    </select>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-quad" title="Live 60 FPS 4-Up Matrix comparing B (3D), C (3D), D (2D) and A (Layout)">⊞ 4-Up Live</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-all5" title="Full 21-Minigame (105-Proposal) Direction Board &amp; Style Packs">⊞ 21 Board</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-tour" aria-pressed="false" title="Auto-showcase flagship 3D &amp; 2D views across instruments">🎬 Tour</button>
    <button type="button" class="mgs-pick-btn" id="mgs-btn-pick" aria-pressed="false">☆ Pick</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-feedback" title="Log Freeform Feedback &amp; Export Full Director Review (Shift+F)">📝 Feedback</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-export-md" title="Download 21x5 direction sheet as Markdown">↓ Picks .md</button>
    <a class="mgs-studio-crosslink" href="?visualstudio=1">Visual Studio ↗</a>
  `}function Tn(){return`
    <div class="mgs-concept-canvas-host" data-host-3d></div>
    <div class="mgs-concept-canvas-host" data-host-2d hidden></div>
    <div class="mgs-concept-wipe-bar" data-c-wipe-bar hidden>
      <span class="mgs-wipe-tag is-left">LIVE 2D INSTRUMENT</span>
      <span class="mgs-wipe-handle" aria-hidden="true">‹ ›</span>
      <span class="mgs-wipe-tag is-right">CONCEPT VIEW</span>
    </div>
    <div class="mgs-concept-hud-top">
      <div class="mgs-concept-title-card">
        <div class="mgs-concept-eyebrow" data-c-eyebrow></div>
        <div class="mgs-concept-title" data-c-title></div>
        <div class="mgs-concept-desc" data-c-desc></div>
      </div>
      <div class="mgs-concept-lock-pill" data-c-lock-pill>
        <span data-c-lock-lbl>RESONANCE</span>
        <strong data-c-lock-val>0%</strong>
      </div>
    </div>
    <div class="mgs-concept-controls">
      <label class="mgs-concept-slider">
        <span data-c-lbl-a>Primary Tune</span>
        <input type="range" min="0" max="100" value="42" data-c-sl-a />
        <output data-c-out-a>42%</output>
      </label>
      <label class="mgs-concept-slider">
        <span data-c-lbl-b>Secondary Tune</span>
        <input type="range" min="0" max="100" value="54" data-c-sl-b />
        <output data-c-out-b>54%</output>
      </label>
      <select class="mgs-shell-select" data-c-grade aria-label="Optical visual treatment">
        ${Qe.map(s=>`<option value="${s.id}">${s.label}</option>`).join("")}
      </select>
      <button type="button" class="mgs-choice-btn" data-c-alchemy aria-pressed="false" title="Cycle 6 live Dual-Shader GPU Optical Alchemy blends">⚗ Alchemy: Off</button>
      <select class="mgs-shell-select" data-c-backdrop aria-label="3D Observatory backdrop">
        ${Qt.map(s=>`<option value="${s.id}">${s.label}</option>`).join("")}
      </select>
      <button type="button" class="mgs-choice-btn" data-c-cam title="Cycle 3D camera angle (Hero / Top / Macro / Side)">◎ Hero</button>
      <button type="button" class="mgs-choice-btn" data-c-orbit aria-pressed="false" title="Toggle smooth 360° turntable auto-orbit">⟳ Orbit</button>
      <button type="button" class="mgs-choice-btn" data-c-vectors aria-pressed="false" title="Toggle live astrophysics formula, RA/Dec calipers &amp; resonance trace HUD">📐 Vectors</button>
      <button type="button" class="mgs-choice-btn" data-c-warmth-sweep aria-pressed="false" title="Animate Warmth H% smoothly from 90% (Harvest Gold) to 18% (Cryo Cyan)">🌡️ H% Sweep</button>
      <button type="button" class="mgs-choice-btn" data-c-wipe aria-pressed="false" title="Drag golden split divider comparing Live 2D Game vs Concept View">◧ Wipe</button>
      <select class="mgs-shell-select" data-c-play-mode aria-label="Playable gameplay loop">
        ${js.map(s=>`<option value="${s.id}">${s.label}</option>`).join("")}
      </select>
      <button type="button" class="mgs-pick-btn" data-c-capture hidden title="Capture inward pulse inside golden ring (Space)">🎯 Pulse [Space]</button>
      <button type="button" class="mgs-choice-btn" data-c-audio aria-pressed="false" title="Toggle harmonic Web Audio resonance feedback">♪ Tone</button>
      <button type="button" class="mgs-pick-btn" data-c-snap>◎ Snap Lock</button>
      <span class="mgs-concept-hint" data-c-hint>DRAG ORBIT · SHIFT+DRAG TUNE · SCROLL ZOOM</span>
    </div>
  `}function An(s,t){return{canvasHost3D:t.querySelector("[data-host-3d]"),canvasHost2D:t.querySelector("[data-host-2d]"),shellSelect:s.querySelector("#mgs-shell-select"),feelSelect:s.querySelector("#mgs-feel-select"),packSelect:s.querySelector("#mgs-pack-select"),feedbackBtn:s.querySelector("#mgs-btn-feedback"),gradeSelect:t.querySelector("[data-c-grade]"),alchemyBtn:t.querySelector("[data-c-alchemy]"),backdropSelect:t.querySelector("[data-c-backdrop]"),pickBtn:s.querySelector("#mgs-btn-pick"),tourBtn:s.querySelector("#mgs-btn-tour"),camBtn:t.querySelector("[data-c-cam]"),orbitBtn:t.querySelector("[data-c-orbit]"),vectorsBtn:t.querySelector("[data-c-vectors]"),warmthSweepBtn:t.querySelector("[data-c-warmth-sweep]"),wipeBtn:t.querySelector("[data-c-wipe]"),wipeBar:t.querySelector("[data-c-wipe-bar]"),playModeSelect:t.querySelector("[data-c-play-mode]"),captureBtn:t.querySelector("[data-c-capture]"),audioBtn:t.querySelector("[data-c-audio]"),sliderA:t.querySelector("[data-c-sl-a]"),sliderB:t.querySelector("[data-c-sl-b]"),labelA:t.querySelector("[data-c-lbl-a]"),labelB:t.querySelector("[data-c-lbl-b]"),outA:t.querySelector("[data-c-out-a]"),outB:t.querySelector("[data-c-out-b]"),lockPill:t.querySelector("[data-c-lock-pill]"),lockLbl:t.querySelector("[data-c-lock-lbl]"),lockVal:t.querySelector("[data-c-lock-val]"),eyebrowEl:t.querySelector("[data-c-eyebrow]"),titleEl:t.querySelector("[data-c-title]"),descEl:t.querySelector("[data-c-desc]"),hintEl:t.querySelector("[data-c-hint]")}}function qn(s,t,e,a){return`
    <div class="mgs-all5-sheet">
      <header class="mgs-all5-head">
        <div>
          <small>${s.code} · ${s.title.toUpperCase()} · ${be.length*5} TOTAL PROPOSALS</small>
          <h2>Compare All 5 View &amp; Layout Proposals (${a} / 21 Picked)</h2>
        </div>
        <button type="button" class="mgs-choice-btn" data-all5-close>Close (Esc)</button>
      </header>
      <div class="mgs-all5-grid">
        ${s.choices.map(i=>`
          <article class="mgs-all5-card ${i.key===t?"is-active":""} ${e===i.key?"is-picked":""}">
            <div class="mgs-all5-card-top">
              <span class="mgs-choice-badge">${i.badge}</span>
              <span class="mgs-choice-dim">${i.dimension}</span>
            </div>
            <h3>${i.name}</h3>
            <p>${i.summary}</p>
            <div class="mgs-all5-actions">
              <button type="button" class="mgs-choice-btn" data-all5-open="${i.key}">Preview</button>
              <button type="button" class="mgs-pick-btn" data-all5-pick="${i.key}" aria-pressed="${e===i.key}">${e===i.key?"★ Picked":"☆ Pick"}</button>
            </div>
          </article>`).join("")}
      </div>
    </div>
  `}const As=["wave_spectrum","gravity_orbits","deep_sky_optics","horizon_survey"],Dt={wave_spectrum:{title:"GROUP I · WAVE, SPECTRUM & INTERFEROMETRY (5)",short:"Group I"},gravity_orbits:{title:"GROUP II · GRAVITY, ORBITS & RELATIVITY (6)",short:"Group II"},deep_sky_optics:{title:"GROUP III · DEEP-SKY OPTICS & IMAGING (5)",short:"Group III"},horizon_survey:{title:"GROUP IV · HORIZON, DISTANCE & COSMIC SURVEY (5)",short:"Group IV"}},En=[{badge:"0",label:"Original Live"},{badge:"A",label:"Live Playable Layout Shell (18 shells)"},{badge:"B",label:"3D WebGL Concept I"},{badge:"C",label:"3D WebGL Concept II"},{badge:"D",label:"2D Scientific Lab (4 archival plate themes)"}],qs="📝 Push Picks → Director Feedback",Ht={wave_shaper:"b",light_dispersion:"b",spectral_prism:"b",michelson_fringe:"c",polarization_filter:"b",lens_focus:"a",gravity_slingshot:"b",exoplanet_transit:"b",binary_mass_scale:"b",einstein_cross:"b",pulsar_echo:"b",constellation_recall:"c",blink_spotter:"b",radio_triangulation:"b",coronagraph_mask:"b",exposure_stacker:"c",cepheid_ladder:"b",supernova_echoes:"b",horizon_seam_stitcher:"b",multiband_loupe:"c",parallax_depth:"c"};class Ln{constructor(t,e){this.cb=e,this.modalEl=document.createElement("aside"),this.modalEl.className="mgs-all5-modal",this.modalEl.hidden=!0,t.appendChild(this.modalEl)}modalEl;tab="single";syncTimer=null;isOpen(){return!this.modalEl.hidden}close(){this.modalEl.hidden=!0}toggle(t="single"){if(!this.modalEl.hidden&&this.tab===t){this.close();return}this.tab=t,this.render(),this.modalEl.hidden=!1}render(){const t=this.cb.getActiveId(),e=this.cb.getActiveChoice(),a=this.cb.getPicks(),i=As.map(l=>{const d=be.filter(m=>m.group===l),h=d.filter(m=>!!a[m.id]?.choice).length;return{grp:l,...Dt[l],items:d,picked:h,total:d.length}}),o=be.length,r=i.reduce((l,d)=>l+d.picked,0),n=o>0?Math.round(r/o*100):0;if(this.tab==="single"){const l=ye(t);this.modalEl.innerHTML=qn(l,e,a[t]?.choice,r);const d=this.modalEl.querySelector(".mgs-all5-head");if(d){const h=document.createElement("button");h.type="button",h.className="mgs-pick-btn",h.textContent=`⊞ All 21 Board (${r}/${o})`,h.onclick=()=>{this.tab="all21",this.render()},d.lastElementChild?.before(h)}this.modalEl.querySelector("[data-all5-close]").onclick=()=>this.close(),this.modalEl.querySelectorAll("[data-all5-open]").forEach(h=>{h.onclick=()=>{this.close(),this.cb.onPreviewInstrument(t,h.dataset.all5Open)}}),this.modalEl.querySelectorAll("[data-all5-pick]").forEach(h=>{h.onclick=()=>{this.close(),this.cb.onPickInstrument(t,h.dataset.all5Pick)}});return}this.modalEl.innerHTML=`
      <div class="mgs-all5-sheet mgs-board-sheet">
        <header class="mgs-all5-head">
          <div>
            <small>INSTANCE-1419 · 21 MINIGAMES × 5 VIEWS = 105 INTERACTIVE PROPOSALS</small>
            <h2>Full Minigame Direction Board (${r} / ${o} Picked)</h2>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="mgs-choice-btn" data-b-tab-single>← Current 5</button>
            <button type="button" class="mgs-pick-btn" data-b-push-feedback>${qs}</button>
            <button type="button" class="mgs-choice-btn" data-b-export>↓ Export .md</button>
            <button type="button" class="mgs-choice-btn" data-b-close>Close (Esc)</button>
          </div>
        </header>
        <div class="mgs-board-legend" style="display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;margin-bottom:10px;padding:7px 12px;background:rgba(3,7,14,0.62);border:1px solid rgba(182,218,254,0.14);font:500 10.5px/1.4 var(--font-mono);color:#c2d4e6">
          <span class="mgs-view-group-label" style="margin-right:2px">5-VIEW LEGEND</span>
          ${En.map((l,d)=>`${d>0?'<span style="opacity:.35" aria-hidden="true">|</span>':""}<span><b style="color:var(--gold)">${l.badge}</b> · ${l.label}</span>`).join("")}
        </div>
        <div class="mgs-board-progress" style="margin-bottom:12px;padding:9px 12px;background:rgba(3,7,14,0.72);border:1px solid rgba(182,218,254,0.16)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;font:500 10.5px/1.3 var(--font-mono)">
            <span style="color:#f6efe2">
              <span class="mgs-view-group-label" style="margin-right:8px">CHERRY-PICK PROGRESS</span>
              <strong style="color:${r===o?"#8be9c0":"var(--gold)"}">${r} / ${o} instruments picked</strong>
              <span style="color:var(--muted);margin-left:6px">(${n}%)</span>
            </span>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${i.map(l=>`<span style="padding:2px 6px;border:1px solid rgba(182,218,254,0.16);background:#060b14;color:${l.picked===l.total?"#8be9c0":l.picked>0?"var(--gold)":"var(--muted)"}">${l.short}: ${l.picked}/${l.total}</span>`).join("")}
            </div>
          </div>
          <div role="progressbar" aria-label="Cherry-pick progress" aria-valuenow="${r}" aria-valuemin="0" aria-valuemax="${o}"
            style="height:6px;background:rgba(182,218,254,0.12);overflow:hidden">
            <div style="height:100%;width:${n}%;background:linear-gradient(90deg,var(--gold),#8be9c0);transition:width .2s ease"></div>
          </div>
        </div>
        <div class="mgs-board-presets">
          <span class="mgs-view-group-label">STYLE PACKS</span>
          <button type="button" class="mgs-pick-btn" data-b-preset="best">✦ Curated Best-Of</button>
          <button type="button" class="mgs-choice-btn" data-b-preset="b">All 3D Concept I (B)</button>
          <button type="button" class="mgs-choice-btn" data-b-preset="c">All 3D Concept II (C)</button>
          <button type="button" class="mgs-choice-btn" data-b-preset="a">All Playable Layouts (A)</button>
          <button type="button" class="mgs-choice-btn" data-b-preset="d">All 2D Sci Labs (D)</button>
          <button type="button" class="mgs-choice-btn" data-b-preset="clear">↺ Clear</button>
        </div>
        <div class="mgs-board-groups">
          ${i.map(({title:l,items:d})=>`
              <section class="mgs-board-group">
                <h3>${l}</h3>
                ${d.map(h=>{const m=a[h.id]?.choice;return`
                    <div class="mgs-board-row ${h.id===t?"is-current":""}">
                      <div class="mgs-board-meta">
                        <code>${h.code}</code>
                        <strong>${h.title}</strong>
                      </div>
                      <div class="mgs-board-pills">
                        ${h.choices.map(x=>`
                          <button type="button" class="mgs-board-pill ${m===x.key?"is-picked":""}"
                            data-b-jump="${h.id}:${x.key}" title="${x.name} (${x.dimension}) — ${x.summary}">
                            <b>${x.badge}</b><span>${x.key==="0"?"Orig":x.key==="a"?"Layout":x.key==="b"?"3D I":x.key==="c"?"3D II":"2D Lab"}</span>
                          </button>`).join("")}
                      </div>
                    </div>`}).join("")}
              </section>`).join("")}
        </div>
      </div>
    `,this.modalEl.querySelector("[data-b-close]").onclick=()=>this.close(),this.modalEl.querySelector("[data-b-tab-single]").onclick=()=>{this.tab="single",this.render()};const c=this.modalEl.querySelector("[data-b-push-feedback]");c.onclick=()=>{this.pushPicksToFeedback(),c.textContent="✓ Synced to Feedback!",this.syncTimer!==null&&window.clearTimeout(this.syncTimer),this.syncTimer=window.setTimeout(()=>{this.syncTimer=null,c.isConnected&&(c.textContent=qs)},1800)},this.modalEl.querySelector("[data-b-export]").onclick=()=>{const l=new Blob([Rs(this.cb.getPicks())],{type:"text/markdown;charset=utf-8"}),d=URL.createObjectURL(l),h=document.createElement("a");h.href=d,h.download="instance-1419-minigame-views-picks.md",h.click(),URL.revokeObjectURL(d)},this.modalEl.querySelectorAll("[data-b-preset]").forEach(l=>{l.onclick=()=>{this.cb.onApplyPreset(l.dataset.bPreset),this.render()}}),this.modalEl.querySelectorAll("[data-b-jump]").forEach(l=>{l.onclick=()=>{const[d,h]=(l.dataset.bJump??"").split(":");!d||!h||(this.close(),this.cb.onPreviewInstrument(d,h))}})}pushPicksToFeedback(){const t=this.cb.getPicks(),e=be.filter(d=>!!t[d.id]?.choice).length,a=e===0,i={0:0,a:0,b:0,c:0,d:0},o=[],r=[];for(const d of As){const h=be.filter(x=>x.group===d),m=[];for(const x of h){const v=t[x.id],b=a?Ht[x.id]:v?.choice;if(!b)continue;i[b]+=1;const p=x.choices.find(f=>f.key===b),g=!a&&v?.shell?` [shell:${v.shell}]`:"",u=!a&&v?.note?.trim()?` "${v.note.trim()}"`:"";m.push(`${x.code} ${x.title}→${p?.badge??b.toUpperCase()} (${p?.name??b})${g}${u}`)}r.push(`${Dt[d].short}:${m.length}/${h.length}`),m.length>0&&o.push(`${Dt[d].short}: ${m.join("; ")}`)}const n=a?be.length:e,c=["0","a","b","c","d"].filter(d=>i[d]>0).map(d=>`${d.toUpperCase()}×${i[d]}`).join(" "),l=a?"Recommended Mix (fallback)":`Director Picks (${n}/${be.length})`;Ra({studio:"minigame",title:a?`Minigame Cherry-Picks · Recommended Mix (${n}/${be.length})`:`Minigame Cherry-Picks (${n}/${be.length} picked)`,stateSummary:`${l} · Mix: ${c} · ${r.join(", ")}`,verdict:"keep",tags:["UI/Layout","Gameplay Feel"],note:o.join(" | "),deepLink:"?minigamestudio=1"})}dispose(){this.syncTimer!==null&&(window.clearTimeout(this.syncTimer),this.syncTimer=null),this.modalEl.remove()}}const Es=new Set(st.map(s=>s.id)),Ls=new Set(Qe.map(s=>s.id));class In{constructor(t,e){this.host=t;const a=(e.get("view")??"0").toLowerCase();De.includes(a)&&(this.choice=a);const i=e.get("shell")??"";Es.has(i)&&(this.shell=i);const o=e.get("grade")??"";Ls.has(o)&&(this.grade=o),this.shellCtrl=new Ia(t.stageFrame);const r=t.root.querySelector(".mgs-main"),n=t.root.querySelector(".mgs-toolbar");this.quadCompare=new rn(r,{onSelectChoice:l=>this.setChoice(l),onPickChoice:l=>this.pickInstrumentChoice(this.activeId,l),onSelectGrade:l=>this.setOpticalGrade(l),onClose:()=>this.host.onConceptActiveChange(this.isConceptActive())}),this.gameplay=new Ha(l=>this.renderGameplayUi(l)),this.feelMutator=new dn(t.stageFrame,()=>this.host.onRefreshLiveState?.());const c=e.get("feel");ln(c)&&this.feelMutator.setMode(c),this.board=new Ln(r,{getActiveId:()=>this.activeId,getActiveChoice:()=>this.choice,getPicks:()=>this.picks,onPreviewInstrument:(l,d)=>{this.stopTour(),l!==this.activeId?(this.choice=d,this.host.onLaunchInstrument(l)):this.setChoice(d)},onPickInstrument:(l,d)=>this.pickInstrumentChoice(l,d),onApplyPreset:l=>this.applyBoardPreset(l)}),this.barEl=document.createElement("section"),this.barEl.className="mgs-view-bar",this.barEl.setAttribute("aria-label","Minigame view and layout proposals"),this.barEl.innerHTML=Cn(),this.summaryEl=document.createElement("div"),this.summaryEl.className="mgs-view-summary-strip",n.insertAdjacentElement("afterend",this.barEl),this.barEl.insertAdjacentElement("afterend",this.summaryEl),this.conceptStageEl=document.createElement("section"),this.conceptStageEl.className="mgs-concept-stage",this.conceptStageEl.dataset.opticalGrade=this.grade,this.conceptStageEl.hidden=!0,this.conceptStageEl.innerHTML=Tn(),t.stageFrame.appendChild(this.conceptStageEl),this.dom=An(this.barEl,this.conceptStageEl),this.packCoord=new _n({rootEl:t.root,insertAfterEl:this.summaryEl,feedbackBtn:this.dom.feedbackBtn,packSelect:this.dom.packSelect,getLiveSnapshot:()=>vn({activeId:this.activeId,choice:this.choice,shell:this.shell,grade:this.grade,backdropMode:this.backdropMode,gameplayMode:this.gameplay.getMode(),warmth01:this.warmth01}),getActiveChoice:()=>this.choice,onSelectChoice:l=>{this.stopTour(),this.setChoice(l)},onApplyPack:(l,d)=>this.applyPackPreset(l,d),onSyncUrl:()=>this.host.onSyncUrl(),onSelectMinigame:l=>{this.stopTour(),this.host.onLaunchInstrument(l)},onSelectGrade:l=>{this.choice!=="b"&&this.choice!=="c"&&this.setChoice("b"),this.setOpticalGrade(l)},onSelectShell:l=>{this.choice!=="a"&&this.setChoice("a"),this.setShell(l)},onSelectBackdrop:l=>{this.choice!=="b"&&this.choice!=="c"&&this.setChoice("b"),this.backdropMode=l,this.stage3D?.setBackdrop(l),this.dom.backdropSelect.value=l,this.host.onSyncUrl()},onSelectGameplay:l=>{this.gameplay.startMode(l),this.applyActiveMode(!0)}},e),this.bindEvents()}shellCtrl;quadCompare;gameplay;feelMutator;board;packCoord;barEl;summaryEl;conceptStageEl;dom;stage3D=null;canvas2D=null;activeId="constellation_recall";choice="0";shell="fullbleed";grade="zeiss";backdropMode="space";pendingGameplayMode=null;tune01=.42;tuneB01=.54;warmth01=.85;lock01=0;lastTickMs=0;camPresetIdx=0;alchemyIdx=0;autoOrbitOn=!1;vectorsOn=!1;warmthSweepOn=!1;warmthSweepPhase=0;wipeOn=!1;wipeRatio=.48;draggingWipe=!1;tourTimer=null;tourIdx=0;picks=$a();disposed=!1;bindEvents(){const t=this.dom;this.barEl.querySelectorAll("[data-choice]").forEach(i=>{i.onclick=()=>{this.stopTour(),this.setChoice(i.dataset.choice)}}),t.shellSelect.onchange=()=>{this.stopTour(),this.setShell(t.shellSelect.value),t.shellSelect.blur()},t.feelSelect.value=this.feelMutator.getMode(),t.feelSelect.onchange=()=>{this.setFeelMutator(t.feelSelect.value),t.feelSelect.blur()},t.gradeSelect.onchange=()=>{this.setOpticalAlchemy("zeiss",0),this.setOpticalGrade(t.gradeSelect.value),t.gradeSelect.blur()},t.alchemyBtn.onclick=()=>{this.alchemyIdx=(this.alchemyIdx+1)%ms.length;const i=ms[this.alchemyIdx];i.blend>0&&this.setOpticalGrade(i.gradeA),this.setOpticalAlchemy(i.gradeB,i.blend,i.label)},t.backdropSelect.onchange=()=>{this.setBackdropMode(t.backdropSelect.value),t.backdropSelect.blur()},t.pickBtn.onclick=()=>this.togglePick(),this.barEl.querySelector("#mgs-btn-quad").onclick=()=>this.openQuadCompare(),this.barEl.querySelector("#mgs-btn-all5").onclick=()=>this.board.toggle("all21"),t.tourBtn.onclick=()=>this.toggleTour(),this.barEl.querySelector("#mgs-btn-export-md").onclick=()=>yn(this.picks),t.sliderA.oninput=()=>{this.tune01=Number(t.sliderA.value)/100,t.outA.textContent=`${Math.round(this.tune01*100)}%`,this.pushConceptParams()},t.sliderB.oninput=()=>{this.tuneB01=Number(t.sliderB.value)/100,t.outB.textContent=`${Math.round(this.tuneB01*100)}%`,this.pushConceptParams()},t.playModeSelect.onchange=()=>{this.setGameplayMode(t.playModeSelect.value),t.playModeSelect.blur()},t.captureBtn.onclick=()=>this.gameplay.triggerPulseCapture();const e=["hero","top","macro","side"],a=["◎ Hero","◎ Top","◎ Macro","◎ Side"];t.camBtn.onclick=()=>{this.camPresetIdx=(this.camPresetIdx+1)%e.length,t.camBtn.textContent=a[this.camPresetIdx],this.stage3D?.setCameraPreset(e[this.camPresetIdx])},t.orbitBtn.onclick=()=>{this.autoOrbitOn=!this.autoOrbitOn,t.orbitBtn.setAttribute("aria-pressed",String(this.autoOrbitOn)),this.stage3D?.setAutoOrbit(this.autoOrbitOn)},t.vectorsBtn.onclick=()=>this.setVectorsVisible(!this.vectorsOn),t.warmthSweepBtn.onclick=()=>{this.warmthSweepOn=!this.warmthSweepOn,this.warmthSweepPhase=0,t.warmthSweepBtn.setAttribute("aria-pressed",String(this.warmthSweepOn)),t.warmthSweepBtn.textContent=this.warmthSweepOn?"🌡️ Sweeping":"🌡️ H% Sweep"},t.wipeBtn.onclick=()=>this.setWipeCompare(!this.wipeOn),t.wipeBar.addEventListener("pointerdown",i=>{this.draggingWipe=!0,t.wipeBar.setPointerCapture?.(i.pointerId)}),window.addEventListener("pointermove",i=>{if(!this.draggingWipe||this.disposed)return;const o=this.conceptStageEl.getBoundingClientRect();o.width>0&&this.setWipeRatio((i.clientX-o.left)/o.width)}),window.addEventListener("pointerup",()=>{this.draggingWipe=!1}),t.audioBtn.onclick=()=>this.gameplay.toggleAudio(),this.conceptStageEl.querySelector("[data-c-snap]").onclick=()=>{const[i,o]=this.choice==="d"?[.66,.52]:this.stage3D?.findLockTarget()??[.66,.52],[r,n]=this.gameplay.isActive()?this.gameplay.mapDialInputs(0,0):[0,0];this.setConceptParams(((i-r)%1+1)%1,((o-n)%1+1)%1)},window.addEventListener("keydown",i=>{if(!(this.disposed||i.target instanceof HTMLInputElement||i.target instanceof HTMLTextAreaElement||i.target instanceof HTMLSelectElement)){if(i.code==="Space"&&this.isConceptActive()&&(this.gameplay.getMode()==="pulse_rhythm"||this.gameplay.getMode()==="anomaly_bleed_rush")&&!i.repeat){i.preventDefault(),this.gameplay.triggerPulseCapture();return}if(i.key==="Escape"){if(this.quadCompare.isOpen()){this.quadCompare.close();return}if(this.board.isOpen()){this.board.close();return}this.tourTimer!==null&&this.stopTour()}else i.altKey&&i.key>="0"&&i.key<="4"?(i.preventDefault(),this.stopTour(),this.setChoice(De[Number(i.key)]??"0")):i.altKey&&i.code==="KeyV"?(i.preventDefault(),this.stopTour(),this.setChoice(De[(De.indexOf(this.choice)+1)%De.length])):i.altKey&&i.code==="KeyQ"&&(i.preventDefault(),this.quadCompare.isOpen()?this.quadCompare.close():this.openQuadCompare())}})}onInstrumentChanged(t,e,a){this.activeId=t,this.warmth01=Math.max(.1,Math.min(1,e/100));const i=this.pendingGameplayMode??"free";this.pendingGameplayMode=null,this.gameplay.startMode(i);const o=ye(t);this.choice==="a"&&o.choices[1].recommendedShell?this.shell=o.choices[1].recommendedShell:this.choice==="0"&&(this.shell="fullbleed"),this.shellCtrl.updateTelemetry({code:o.code,title:o.title,group:o.group,warmth:e,...a}),this.applyActiveMode(!1)}applyInitialPackIfPresent(){return this.packCoord.applyInitialPackIfPresent()}applyThemePack(t){this.packCoord.selectPack(t,this.packCoord.isGuidedMode(),!0)}openFeedbackDrawer(){this.packCoord.openFeedbackDrawer()}setGameplayMode(t){this.gameplay.startMode(t),this.pushConceptParams()}setFeelMutator(t){this.feelMutator.setMode(t),this.dom.feelSelect.value=this.feelMutator.getMode(),this.host.onSyncUrl()}transformLiveState(t){return this.feelMutator.transformState(t)}triggerPulseCapture(){return this.gameplay.triggerPulseCapture()}updateTelemetry(t){t.warmth!==void 0&&(this.warmth01=Math.max(.1,Math.min(1,t.warmth/100)),this.pushConceptParams()),this.shellCtrl.updateTelemetry(t)}setChoice(t){if(!De.includes(t))return;this.choice=t;const e=ye(this.activeId);t==="0"?this.shell="fullbleed":t==="a"&&this.shell==="fullbleed"&&(this.shell=e.choices[1].recommendedShell??"split_console"),this.board.close(),this.quadCompare.close(),this.applyActiveMode(!0)}setShell(t){Es.has(t)&&(this.shell=t,(this.choice==="b"||this.choice==="c"||this.choice==="d")&&(this.choice=t==="fullbleed"?"0":"a"),this.applyActiveMode(!0))}setOpticalGrade(t){Ls.has(t)&&(this.grade=t,this.dom.gradeSelect.value=t,this.conceptStageEl.dataset.opticalGrade=t,this.stage3D?.setOpticalGrade(t),this.host.onSyncUrl())}setOpticalAlchemy(t,e,a){this.stage3D?.setOpticalAlchemy(t,e);const i=e>.001;i||(this.alchemyIdx=0),this.dom.alchemyBtn.setAttribute("aria-pressed",String(i)),this.dom.alchemyBtn.textContent=a??(i?`⚗ × ${t}`:"⚗ Alchemy: Off")}setBackdropMode(t){Qt.some(e=>e.id===t)&&(this.backdropMode=t,this.dom.backdropSelect.value=t,this.stage3D?.setBackdrop(t))}setVectorsVisible(t){this.vectorsOn=t,this.dom.vectorsBtn.setAttribute("aria-pressed",String(t)),this.stage3D?.setVectorsVisible(t)}openQuadCompare(t="directions",e){this.stopTour(),this.board.close(),this.stage3D?.setActive(!1),this.canvas2D?.setActive(!1),this.quadCompare.show(this.activeId,this.warmth01,t),typeof e=="number"&&this.quadCompare.setMode(t,e),this.host.onConceptActiveChange(!0)}openProposalsBoard(t="all21"){this.stopTour(),this.quadCompare.close(),this.board.toggle(t)}setWipeCompare(t,e=this.wipeRatio){this.wipeOn=t,this.dom.wipeBtn.setAttribute("aria-pressed",String(t)),this.dom.wipeBar.hidden=!t,this.conceptStageEl.classList.toggle("is-wipe",t),this.setWipeRatio(e),this.host.onConceptActiveChange(this.isConceptActive())}setConceptParams(t,e,a,i){this.tune01=Math.max(0,Math.min(1,t)),e!==void 0&&(this.tuneB01=Math.max(0,Math.min(1,e))),this.dom.sliderA.value=String(Math.round(this.tune01*100)),this.dom.sliderB.value=String(Math.round(this.tuneB01*100)),this.dom.outA.textContent=`${Math.round(this.tune01*100)}%`,this.dom.outB.textContent=`${Math.round(this.tuneB01*100)}%`,(a!==void 0||i!==void 0)&&this.stage3D?.setOrbit(a??0,i??0,1),this.pushConceptParams()}isConceptActive(){return this.quadCompare.isOpen()||(this.choice==="b"||this.choice==="c"||this.choice==="d")&&!this.wipeOn}appendUrlParams(t){this.choice!=="0"?t.searchParams.set("view",this.choice):t.searchParams.delete("view"),this.shell!=="fullbleed"?t.searchParams.set("shell",this.shell):t.searchParams.delete("shell"),this.grade!=="zeiss"?t.searchParams.set("grade",this.grade):t.searchParams.delete("grade"),this.feelMutator.getMode()!=="canonical"?t.searchParams.set("feel",this.feelMutator.getMode()):t.searchParams.delete("feel"),this.packCoord.appendUrlParams(t)}getViewInfo(){const t=ye(this.activeId),e=t.choices.find(a=>a.key===this.choice)??t.choices[0];return{choice:this.choice,shell:this.shell,grade:this.grade,choiceName:e.name,dimension:e.dimension,lock01:this.lock01,quadOpen:this.quadCompare.isOpen(),wipeOpen:this.wipeOn,challengeActive:this.gameplay.isActive(),gameplayMode:this.gameplay.getMode(),pickedChoice:this.picks[this.activeId]?.choice??null,totalPicked:Object.values(this.picks).filter(a=>!!a.choice).length}}applyActiveMode(t){const e=this.dom,a=ye(this.activeId),i=a.choices.find(h=>h.key===this.choice)??a.choices[0],o=this.choice==="b"||this.choice==="c",r=this.choice==="d",n=o||r;a.choices.forEach(h=>{const m=this.barEl.querySelector(`[data-choice="${h.key}"]`);m&&(m.setAttribute("aria-pressed",String(h.key===this.choice)),m.title=`${h.name} — ${h.summary}`,m.querySelector(".mgs-choice-name").textContent=h.key==="0"?"Original":h.key==="a"?"Layout":h.key==="b"?"3D Concept I":h.key==="c"?"3D Concept II":"2D Lab",m.querySelector(".mgs-choice-dim").textContent=h.dimension)}),e.shellSelect.value=this.shell,e.shellSelect.disabled=n,e.feelSelect.hidden=n,e.gradeSelect.value=this.grade;const c=this.picks[this.activeId]?.choice===this.choice,l=Object.values(this.picks).filter(h=>!!h.choice).length;e.pickBtn.setAttribute("aria-pressed",String(c)),e.pickBtn.textContent=c?`★ Picked (${l}/21)`:`☆ Pick (${l}/21)`;const d=st.find(h=>h.id===this.shell);if(this.summaryEl.innerHTML=`
      <span><strong>${a.code} · Choice ${i.badge} (${i.dimension}): ${i.name}</strong> — ${i.summary}</span>
      <span style="font-family:var(--font-mono);font-size:10.5px;color:#8cb8dc;white-space:nowrap">${n?"Alt+0..4 · Alt+Q 4-Up":`Shell: ${d?.label??this.shell}`}</span>
    `,this.shellCtrl.setShell(n?"fullbleed":this.shell),this.shellCtrl.setActive(!n),this.conceptStageEl.hidden=!n,this.conceptStageEl.dataset.opticalGrade=this.grade,e.canvasHost3D.hidden=!o,e.canvasHost2D.hidden=!r,o){this.canvas2D?.setActive(!1),this.stage3D||(this.stage3D=new tn(e.canvasHost3D,{onLockChange:m=>this.onLockFrame(m),onDialDrag:(m,x)=>this.setConceptParams(this.tune01+m,this.tuneB01+x)}));const h=this.stage3D.loadConcept(this.activeId,this.choice);e.labelA.textContent=h.tuneLabel,e.labelB.textContent=h.tuneBLabel,e.camBtn.hidden=!1,e.orbitBtn.hidden=!1,e.backdropSelect.hidden=!1,e.alchemyBtn.hidden=!1,e.vectorsBtn.hidden=!1,e.hintEl.textContent="DRAG ORBIT · SHIFT+DRAG TUNE · SCROLL ZOOM",this.stage3D.setOpticalGrade(this.grade),this.stage3D.setBackdrop(this.backdropMode),this.stage3D.setAutoOrbit(this.autoOrbitOn),this.stage3D.setVectorsVisible(this.vectorsOn),this.pushConceptParams(),this.stage3D.setActive(!0)}else if(r){this.stage3D?.setActive(!1),this.canvas2D||(this.canvas2D=new ca(e.canvasHost2D,m=>this.onLockFrame(m),(m,x)=>this.setConceptParams(this.tune01+m,this.tuneB01+x)));const h=nn(this.activeId);e.labelA.textContent=h.tuneLabel,e.labelB.textContent=h.tuneBLabel,e.camBtn.hidden=!0,e.orbitBtn.hidden=!0,e.backdropSelect.hidden=!0,e.alchemyBtn.hidden=!0,e.vectorsBtn.hidden=!0,e.hintEl.textContent="DRAG PLATE TO TUNE · HOVER FOR 2.1× LOUPE",this.canvas2D.setInstrument(this.activeId),this.pushConceptParams(),this.canvas2D.setActive(!0)}else this.stage3D?.setActive(!1),this.canvas2D?.setActive(!1),this.gameplay.stop(),this.wipeOn&&this.setWipeCompare(!1);n&&(e.eyebrowEl.textContent=`${a.code} · CHOICE ${i.badge} · ${i.dimension}`,e.titleEl.textContent=i.name,e.descEl.textContent=i.summary),this.host.onConceptActiveChange(this.isConceptActive()),t&&this.host.onSyncUrl(),this.packCoord.refreshFeedbackSnapshot()}setWipeRatio(t){this.wipeRatio=Math.max(.12,Math.min(.88,t)),this.conceptStageEl.style.setProperty("--mgs-wipe-x",`${(this.wipeRatio*100).toFixed(2)}%`)}pushConceptParams(){const[t,e]=this.gameplay.mapDialInputs(this.tune01,this.tuneB01);this.stage3D?.setParams(t,e,this.warmth01),this.canvas2D?.setParams(t,e,this.warmth01)}onLockFrame(t){this.lock01=t;const e=performance.now(),a=this.lastTickMs?Math.min(.08,(e-this.lastTickMs)/1e3):.016;this.lastTickMs=e,this.warmthSweepOn&&(this.warmthSweepPhase+=a*.7,this.warmth01=.18+.72*(.5+.5*Math.cos(this.warmthSweepPhase)),this.pushConceptParams()),this.gameplay.tick(t,a),(this.gameplay.getMode()==="drift_pursuit"||this.gameplay.getMode()==="anomaly_bleed_rush"||this.gameplay.getMode()==="harmonic_cascade")&&this.pushConceptParams();const i=this.gameplay.getSnapshot();this.stage3D?.setGameplaySnapshot(i),this.canvas2D?.setGameplaySnapshot(i),this.dom.lockVal.textContent=i.completed?`GRADE ${i.grade}`:`${Math.round(t*100)}%`,this.dom.lockPill.classList.toggle("is-locked",t>=.82||i.completed)}renderGameplayUi(t){this.dom.playModeSelect.value=t.mode,this.dom.captureBtn.hidden=t.mode!=="pulse_rhythm"&&t.mode!=="anomaly_bleed_rush"||t.completed,this.dom.captureBtn.setAttribute("aria-pressed",String(t.pulseWindowOpen)),this.dom.audioBtn.setAttribute("aria-pressed",String(t.audioOn)),this.dom.audioBtn.textContent=t.audioOn?"♪ Tone ON":"♪ Tone",this.dom.lockLbl.textContent=t.active?t.statusLine:"RESONANCE"}applyPackPreset(t,e){const a=t.minigamePack;this.stopTour(),this.board.close(),this.quadCompare.close(),this.choice=a.choice,this.shell=a.shell,this.grade=a.grade,this.backdropMode=a.backdrop,this.pendingGameplayMode=a.gameplayMode,this.dom.gradeSelect.value=a.grade,this.dom.backdropSelect.value=a.backdrop,e||a.sampleId!==this.activeId?this.host.onLaunchInstrument(a.sampleId):(this.gameplay.startMode(a.gameplayMode),this.applyActiveMode(!0)),this.setOpticalAlchemy(a.alchemyB??"zeiss",a.alchemyBlend??0)}toggleTour(){if(this.tourTimer!==null){this.stopTour();return}this.dom.tourBtn.setAttribute("aria-pressed","true"),this.dom.tourBtn.textContent="■ Stop Tour";const t=()=>{const e=Ts[this.tourIdx++%Ts.length];e.grade&&this.setOpticalGrade(e.grade),this.choice=e.choice,this.host.onLaunchInstrument(e.id)};t(),this.tourTimer=window.setInterval(t,5200)}stopTour(){this.tourTimer!==null&&(window.clearInterval(this.tourTimer),this.tourTimer=null),this.dom.tourBtn.setAttribute("aria-pressed","false"),this.dom.tourBtn.textContent="🎬 Tour"}togglePick(){this.picks[this.activeId]?.choice===this.choice?delete this.picks[this.activeId]:this.picks[this.activeId]={choice:this.choice,shell:this.shell},qt(this.picks),this.applyActiveMode(!1)}pickInstrumentChoice(t,e){const a=ye(t);this.picks[t]={choice:e,shell:e==="a"?a.choices[1].recommendedShell??"split_console":"fullbleed"},qt(this.picks),t===this.activeId?this.setChoice(e):this.applyActiveMode(!1)}applyBoardPreset(t){this.picks=bn(t,this.picks),qt(this.picks),this.applyActiveMode(!1)}dispose(){this.disposed=!0,this.stopTour(),this.gameplay.dispose(),this.feelMutator.dispose(),this.packCoord.dispose(),this.quadCompare.dispose(),this.board.dispose(),this.stage3D?.dispose(),this.canvas2D?.dispose(),this.shellCtrl.dispose(),this.barEl.remove(),this.summaryEl.remove(),this.conceptStageEl.remove()}}const Bn=()=>typeof window<"u"&&(window.matchMedia?.("(pointer: coarse)").matches??!1);function Gn(s){const t=new _a,e=new ka,a=Xa(),i=t.listCatalog(),o=new URLSearchParams(window.location.search);let r=o.get("mg")||"constellation_recall";t.listIds().includes(r)||(r=i[0]?.id??"wave_shaper");let n=Math.max(10,Math.min(95,Number(o.get("h")??85)||85)),c=Math.max(1,Math.min(6,Math.round(Number(o.get("shift")??a.get(r)?.shift??1)||1))),l=Math.max(.25,Math.min(1,Number(o.get("clarity")??.72)||.72)),d=Math.max(0,Math.min(3,Math.floor(Number(o.get("v"))||0)));const h=Math.max(1,Math.min(4,Math.floor(Number(o.get("stage"))||1)));let m=o.get("mobile")==="1",x=o.get("rail")==="0",v=o.get("clean")==="1",b=o.get("look")==="darkroom"?"darkroom":"observatory",p=!1,g=!0,u=o.get("iris"),f=o.get("review")==="1",y=null,M=null,w=null,P=null,k=0,C=0;e.setMuted(g),s.innerHTML=Ho({catalogCount:i.length,railHidden:x,mobilePreview:m});const _=S=>s.querySelector(S),T=_("#mgs-root");v&&T.classList.add("clean-mode");const A=_("#mgs-variant"),L=_("#minigame-overlay"),I=_("#minigame-mount"),z=_("#mg-instrument-code"),D=_("#mg-instrument-title"),We=_("#mg-instrument-sub"),pa=_("#mg-stage-label"),ma=Array.from(s.querySelectorAll("#mg-stage-pips .mg-pip")),Jt=_("#mg-cue-whisper"),ua=_("#mg-hint-line"),Ue=_("#mg-helper-btn"),_t=_("#mgs-settings"),ga=_("#mgs-meta-line"),es=_("#mgs-result-line"),kt=_("#mgs-h-slider"),fa=_("#mgs-h-val"),Pt=_("#mgs-clr-slider"),va=_("#mgs-clr-val"),at=_("#mgs-shift-sel"),ts=_("#mgs-fps"),ba=_("#mgs-viewport-wrap"),Le=new Pa(_("#mgs-sky")),ss=new ResizeObserver(()=>Le.resize());ss.observe(_("#mgs-stage-frame"));const te=Za(s,Le),Ye=Ka(s,i,a,()=>({id:r,variant:d,look:b}),S=>{c=a.get(S)?.shift??c,te.close(),ce(S)},o.get("group")==="verb"?"verb":"shift",fe),Se=Vo(s,i,a,()=>{Ie(),fe()},(S,q)=>{c=a.get(S)?.shift??c,te.close(),d=q?Math.max(0,(t.getEntry(S)?.variants.length??4)-1):0,ce(S,q?"last":1)}),j=Ja(s,Ie),O=new In({root:s,stageFrame:_("#mgs-stage-frame"),onSyncUrl:fe,onConceptActiveChange:Ie,onRefreshLiveState:()=>{y&&y.updateState?.(Ct(a.get(r)))},onLaunchInstrument:S=>{c=a.get(S)?.shift??c,te.close(),ce(S)}},o),ot=new Ca(ua,{activeMinigame:()=>y,isHeld:()=>p||!!M||j.isOpen()||Se.active()||O.isConceptActive()||document.hidden,isTouch:Bn});function Ie(){const S=p||j.isOpen()||Se.active()||O.isConceptActive()||document.hidden;y?.setPaused?.(S),Le.setActive(!S&&b==="observatory"),S&&e.stopInstrumentAudio(),_("#mgs-compare").disabled=j.isOpen()||Se.active()||O.isConceptActive()||!y}function ge(S){p=S&&!j.isOpen(),qa(s,p),Ie()}function Ae(S){_t.hidden=!S,_("#mgs-setup").setAttribute("aria-expanded",String(S))}function Ct(S){const q=Ft.shifts.find(At=>At.shift===c)??Ft.shifts[0],Z=q?.anomalyPhase?.minigameBleedIntensity??0,se=S?.anomalyRole??"baseline",ve=se==="direct_anomaly"?1:se==="boundary_bleed"?.65:.25;return O.transformLiveState({humanity:n,fieldLook:b,opticalFidelity:l,chaosDrift:14+(c-1)*10,shift:c,targetScale:S?.scaleClass??"star_system",anomalyRole:se,fractalStage:q?.anomalyPhase?.fractalStage??c,anomalyBleed:Math.max(0,Math.min(1,Z*ve)),maxHumanity:90,wavelengthNm:560,primarySiblingH:68,overseerSuspicion:0,prunedPersonas:0,proofFragments:[]})}function it(){kt.value=String(Math.round(n)),fa.textContent=`${Math.round(n)}%`,Pt.value=String(Math.round(l*100)),va.textContent=`${Math.round(l*100)}%`,at.value=String(c),L.setAttribute("data-vibe",Ea(n).mode);for(const S of s.querySelectorAll("[data-h]"))S.setAttribute("aria-pressed",String(Number(S.dataset.h)===n));for(const S of s.querySelectorAll("[data-look]"))S.setAttribute("aria-pressed",String(S.dataset.look===b));_(".mgs-rail").inert=x||v,_("#mgs-btn-rail").setAttribute("aria-expanded",String(!x)),ga.textContent="S"+c+" · H "+Math.round(n)+"% · Clarity "+Math.round(l*100)+"%",Ue.disabled=p}function ya(S){const q=S.stageIndex!==w?.stageIndex;w=S,La(ma,pa,S),ot.onHeartbeat(S),O.updateTelemetry({stageIndex:S.stageIndex,stageCount:S.stageCount??3,stageProgress:S.stageProgress??0}),q&&(s.querySelectorAll(".mgs-pass [data-stage]").forEach(Z=>{Z.hidden=Number(Z.dataset.stage)>(S.stageCount??3),Z.setAttribute("aria-pressed",String(Number(Z.dataset.stage)===S.stageIndex))}),fe()),Jt.textContent!==S.promptText&&(Jt.textContent=S.promptText),S.actionButton?(P=S.actionButton.id,Ue.textContent=S.actionButton.label,Ue.classList.remove("hidden"),Ue.classList.toggle("active",!!S.actionButton.active)):(P=null,Ue.classList.add("hidden"))}const as=(S=r)=>{Ae(!1),te.close(),ge(!1),j.hide(),Se.open(S),fe()};function Tt(){const S=t.getEntry(r);S&&(te.close(),ge(!1),j.showEntry(S,a.get(r),c,n))}function nt(S){const q=t.getEntry(r);q&&(te.close(),ge(!1),j.showExit(q,a.get(r),c,n,S))}function fe(){const S=new URL(window.location.href);S.searchParams.set("minigamestudio","1"),S.searchParams.set("mg",r),S.searchParams.set("h",String(Math.round(n))),S.searchParams.set("shift",String(c)),S.searchParams.set("v",String(d)),S.searchParams.set("stage",String(w?.stageIndex??1)),S.searchParams.set("clarity",String(l)),S.searchParams.set("look",b),S.searchParams.set("group",Ye.group());for(const[q,Z]of[["clean",v?"1":""],["rail",x?"0":""],["mobile",m?"1":""],["review",Se.active()?"1":""]])Z?S.searchParams.set(q,Z):S.searchParams.delete(q);S.searchParams.delete("iris"),O.appendUrlParams(S),window.history.replaceState({},"",S.toString())}async function ce(S,q){if(!t.listIds().includes(S))return;S!==r&&te.close();const Z=++k;ot.stop(),y?.destroy(),y=null,j.hide(),ge(!1),M=null,w=null,es.textContent="",r=S;const se=t.getEntry(S),ve=a.get(S);if(!se)return;const At=se.variants[d%se.variants.length]?.plateId??se.platePool[0];if(await Ta(At,320),Z!==k)return;const de=await t.createAsync(S);if(Z!==k)return;y=de;const rt=Is.find(Me=>Me.id===ve?.targetId);rt&&Le.enterTarget(rt,l),A.replaceChildren(...se.variants.map((Me,cs)=>new Option("V"+(cs+1)+"  ·  "+Me.label,String(cs)))),A.value=String(d);const ls=se.variants[d];z.textContent=de.instrumentCode,D.textContent=(ve?.targetTitle??de.title).toUpperCase(),We.textContent=de.title,Ye.render(!0),it(),ot.start(de),Aa(s,de,ls?.label,rt?.preScanBrief?.instrumentAction),O.onInstrumentChanged(S,n,{code:de.instrumentCode,title:de.title,subtitle:ls?.label??de.title,principle:rt?.preScanBrief?.instrumentAction??"",clarity:l,stageIndex:1,stageCount:3,stageProgress:.25}),de.mount({container:I,targetId:ve?.targetId??S,targetName:ve?.targetTitle??de.title,minigameId:S,state:Ct(ve),iterationIndex:d,showcase:Le.getInstrumentBridge(),audio:e.getInstrumentHandle(),onTelemetry:ya,onComplete:Me=>{M=Me,es.textContent=`${Me.grade.toUpperCase()} · ${Math.round(Me.accuracy*100)}% · ${Me.elapsedSec.toFixed(1)}s`,nt(Me)}}),Ie(),(q==="last"||q&&q>1)&&os(q),u==="entry"?(u=null,Tt()):u==="exit"&&(u=null,nt(null)),f&&(f=!1,Se.open(r),fe())}function os(S){const q=y?.getSolvabilityHarness?.();if(!q)return;const Z=q.getDiagnostics().stageCount??3,se=S==="last"?Z:Math.min(S,Z);for(let ve=0;ve<Z&&q.getDiagnostics().stage<se;ve++)q.solveStage(q.getDiagnostics().stage)}function is(S){y&&(M||S<=(w?.stageIndex??1)?ce(r,S):(j.hide(),ge(!1),os(S)))}function Ne(){y?.updateState?.(Ct(a.get(r))),Le.setOpticalFidelity(l),O.updateTelemetry({warmth:n,clarity:l}),it(),fe()}function ns(S){b=S,Ne(),Ie(),Ye.render()}const xa=window.setInterval(()=>{const S=y?.getRenderStats?.();C=S?.frameMs?Math.round(1e3/S.frameMs):0,ts.textContent=p||j.isOpen()||Se.active()?"HOLD":C?C+" FPS":"—",ts.title=S?"Render scale "+Math.round(S.resolutionScale*100)+"% · DPR "+S.dpr.toFixed(2):""},500);function rs(S){v=S,Ae(!1),te.close(),T.classList.toggle("clean-mode",v),it(),fe()}_("#mgs-btn-rail").onclick=()=>{x=!x,T.classList.toggle("rail-hidden",x),te.close(),it(),fe(),x||Ye.render(!0)},s.querySelectorAll("[data-h]").forEach(S=>S.onclick=()=>{n=Number(S.dataset.h),Ne()}),kt.oninput=()=>{n=Number(kt.value),Ne()},Pt.oninput=()=>{l=Number(Pt.value)/100,Ne()},at.onchange=()=>{c=Number(at.value),Ne(),at.blur()},A.onchange=()=>{d=Number(A.value),A.blur(),ce(r,w?.stageIndex)},s.querySelectorAll("[data-look]").forEach(S=>S.onclick=()=>ns(S.dataset.look)),s.querySelectorAll(".mgs-pass [data-stage]").forEach(S=>S.onclick=()=>is(Number(S.dataset.stage))),_("#mgs-btn-solve").onclick=()=>{if(j.isOpen()||p)return;const S=y?.getSolvabilityHarness?.();S&&S.solveStage(S.getDiagnostics().stage)},_("#mgs-btn-entry-iris").onclick=()=>{Ae(!1),Tt()},_("#mgs-btn-exit-iris").onclick=()=>{Ae(!1),nt(M)},_("#btn-enter-inspect").onclick=()=>j.hide(),_("#mg-btn-log-dossier").onclick=()=>void ce(r,1),_("#mgs-expand").onclick=()=>rs(!0),_("#mgs-setup").onclick=()=>Ae(_t.hidden),_("#mgs-compare").onclick=()=>{if(te.active()){te.close();return}p&&ge(!1);const S=[b,"V"+(d+1),"Pass "+w?.stageIndex,"H "+n+"%"].join(" · ");te.capture(S)&&ns(b==="observatory"?"darkroom":"observatory")},_("#mgs-review-btn").onclick=()=>as(),_("#mgs-btn-mobile").onclick=()=>{te.close(),m=!m,ba.classList.toggle("is-mobile",m),_("#mgs-btn-mobile").textContent=m?"Desktop":"844×390",fe()},_("#mgs-btn-mute").onclick=()=>{g=!g,g||e.unlock(),e.setMuted(g),_("#mgs-btn-mute").textContent=g?"SFX off":"SFX on"},_("#mgs-btn-restart").onclick=_("#mg-btn-close").onclick=()=>{Ae(!1),ce(r)},_("#mg-btn-guide").onclick=()=>ge(!p),_("#mg-btn-guide-close").onclick=()=>ge(!1),Ue.onclick=()=>{!p&&!j.isOpen()&&P&&y?.onHelperAction?.(P)},document.addEventListener("visibilitychange",Ie),s.addEventListener("pointerdown",S=>{S.target.closest("#mgs-settings, #mgs-setup")||Ae(!1)}),s.addEventListener("click",S=>{S.detail&&document.activeElement instanceof HTMLButtonElement&&!document.activeElement.closest(".mgs-review")&&document.activeElement.blur()}),window.addEventListener("keydown",S=>{Se.active()||S.target instanceof HTMLInputElement||S.target instanceof HTMLSelectElement||S.isComposing||S.defaultPrevented||(S.key==="Escape"?_t.hidden?p?ge(!1):j.isOpen()&&M?ce(r):j.isOpen()?j.hide():te.active()?te.close():v&&rs(!1):Ae(!1):j.isOpen()&&(S.code==="Space"||S.key==="Enter")?(S.preventDefault(),S.repeat||(j.isExitOpen()?ce(r):j.hide())):(S.key==="?"||S.key==="/")&&!S.repeat?ge(!p):S.altKey&&S.code==="KeyL"?(S.preventDefault(),_("#mgs-btn-rail").click()):S.altKey&&(S.key==="ArrowLeft"||S.key==="ArrowRight")&&(S.preventDefault(),Ye.cycle(S.key==="ArrowLeft"?-1:1)))}),window.__mgStudio={async launch(S,q){if(!t.listIds().includes(S))throw new Error("Unknown instrument");S!==r&&(c=a.get(S)?.shift??c),q?.look&&(b=q.look),q?.h!==void 0&&(n=q.h),q?.shift!==void 0&&(c=q.shift),q?.clarity!==void 0&&(l=q.clarity),q?.variant!==void 0&&(d=Math.min(3,Math.max(0,Math.floor(q.variant)||0))),await ce(S,q?.stage)},setStage:is,solveStage(S){const q=y?.getSolvabilityHarness?.();q&&q.solveStage(S??q.getDiagnostics().stage)},setWarmth(S){n=S,Ne()},showIris(S){S==="entry"?Tt():S==="exit"?nt(M):j.hide()},openReview:as,closeReview(){Se.close()},setViewChoice:S=>O.setChoice(S),setLayoutShell:S=>O.setShell(S),setOpticalGrade:S=>O.setOpticalGrade(S),setOpticalAlchemy:(S,q)=>O.setOpticalAlchemy(S,q),setBackdropMode:S=>O.setBackdropMode(S),setVectorsVisible:S=>O.setVectorsVisible(S),setGameplayMode:S=>O.setGameplayMode(S),triggerPulseCapture:()=>O.triggerPulseCapture(),setFeelMutator:S=>O.setFeelMutator(S),applyThemePack:S=>O.applyThemePack(S),openFeedbackDrawer:()=>O.openFeedbackDrawer(),openQuadCompare:(S,q)=>O.openQuadCompare(S,q),openProposalsBoard:S=>O.openProposalsBoard(S),setWipeCompare:(S,q)=>O.setWipeCompare(S,q),setConceptParams:(S,q,Z,se)=>O.setConceptParams(S,q,Z,se),getViewInfo:()=>O.getViewInfo(),getInfo(){const S=y?.getSolvabilityHarness?.().getDiagnostics();return{id:y?.id??null,stage:S?.stage??1,stageCount:S?.stageCount??3,stageProgress:S?.stageProgress??0,completed:S?.completed??!1,lastResult:M,promptText:w?.promptText??"",helperLabel:w?.actionButton?.label??"",variantTag:w?.variantTag??"",fps:C,look:b}},listIds:()=>t.listIds()},window.addEventListener("beforeunload",()=>{ot.stop(),ss.disconnect(),window.clearInterval(xa),y?.destroy(),O.dispose(),Le.dispose(),j.dispose()}),O.applyInitialPackIfPresent()||ce(r,h)}export{Gn as mountMinigameStudio};
