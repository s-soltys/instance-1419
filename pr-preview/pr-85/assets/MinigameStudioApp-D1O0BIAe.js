import{s as Dt,a as Is,p as cs,i as ya,b as hs,u as xa,c as wa,M as Sa,A as Ma,T as Pa,I as _a,d as ka,f as Ca,e as Ta,g as Aa,r as La}from"./index-Boox0Dbp.js";import{d as xt,r as Es,t as Ft,n as mt,v as xe,M as wt,D as Ia,V as Ht,p as It,i as Ea,u as ds,w as qs,G as qa,x as _e,o as Ba,y as Ra,z as $a,O as ps,A as Et}from"./MinigameGameplayLab-_4j3kVj9.js";import{ac as X,G as J,x as tt,P as B,o as st,ax as Bs,n as at,Z as Le,a0 as jt,y as ue,a as U,D as oe,i as Ee,F as ut,l as me,C as ms,M as $,p as St,d as Xe,h as ce,$ as ft,c as V,_ as Ce,ag as Mt,s as Ge,V as z,ay as Yt,r as Rs,z as Da,az as Fa,ab as us,k as ee,af as za,aj as Wa,j as We,ad as Oa,t as fs,q as Ga,m as $s,W as Ds,A as Fs,S as gt,ao as Ua,e as zt,f as zs,as as Ws,aA as Va,L as vt,O as Os,aB as Gs,a4 as Us,u as Wt,aC as Vs}from"./three-v6PPHrpi.js";import"./inkjs-e9SinVU-.js";const Na={constellation_recall:"trace",blink_spotter:"trace",parallax_depth:"trace",supernova_echoes:"trace",einstein_cross:"trace",lens_focus:"align",coronagraph_mask:"align",polarization_filter:"align",radio_triangulation:"align",horizon_seam_stitcher:"align",gravity_slingshot:"align",wave_shaper:"tune",pulsar_echo:"tune",exoplanet_transit:"tune",binary_mass_scale:"tune",cepheid_ladder:"tune",michelson_fringe:"tune",spectral_prism:"mix",light_dispersion:"mix",exposure_stacker:"mix",multiband_loupe:"mix"},Ha={trace:"TRACE · Recall & Motion",align:"ALIGN · Rotate & Focus",tune:"TUNE · Phase & Timing",mix:"MIX · Spectrum & Stack"};function ja(){const e=new Map;for(const t of Dt.shifts){for(const a of t.requiredTargets)e.set(a,{shift:t.shift,required:!0});for(const a of t.optionalTargets)e.set(a,{shift:t.shift,required:!1})}const s=new Map;for(const t of Is){const a=e.get(t.id)??{shift:1,required:!0},i=t.anomalyRole??"baseline",o=t.scaleClass??"star_system";s.set(t.minigameId,{id:t.minigameId,shift:a.shift,required:a.required,targetId:t.id,targetTitle:t.label??t.id,anomalyRole:i,scaleClass:o,verb:Na[t.minigameId]??"align"})}return s}const gs="instance1419.minigame_studio.reviews.v1";function vs({id:e,variant:s,look:t}){return s===0&&t==="observatory"?e:[e,s,t].join("/")}function Ya(e,s,t,a,i,o,r){const n=e.querySelector("#mgs-list"),h=e.querySelector("#mgs-search"),l=e.querySelector("#mgs-count"),d=e.querySelector("#mgs-ratings"),c=e.querySelector("#mgs-note-input"),p=e.querySelectorAll("[data-rate]"),f=e.querySelectorAll("[data-group]"),m=cs.loadState(gs)??{},g=()=>vs(a()),u=S=>vs({...a(),id:S});let b=o,v=[];function y(S=!1){const w=h.value.trim().toLowerCase(),k=new Map,P=s.filter(_=>{const T=t.get(_.id);return[_.title,_.instrumentCode,_.id,T?.targetTitle,T?.verb].some(A=>A?.toLowerCase().includes(w))}).sort((_,T)=>{const A=t.get(_.id),L=t.get(T.id);return(A?.shift??9)-(L?.shift??9)||Number(L?.required)-Number(A?.required)});for(const _ of P){const T=t.get(_.id),A=b==="shift"?"Shift 0"+T?.shift:Ha[T?.verb??"align"];k.has(A)||k.set(A,[]),k.get(A).push(_)}v=[],l.textContent=String(P.length),n.replaceChildren();for(const[_,T]of k){const A=document.createElement("h2");A.textContent=_,n.append(A);for(const L of T){const q=t.get(L.id),W=m[u(L.id)]?.rating,D=document.createElement("button");D.type="button",D.className="mgs-item",D.dataset.mgId=L.id,D.setAttribute("aria-current",String(L.id===a().id)),D.innerHTML=ya(L.id)+"<span><small></small><span></span></span>",D.querySelector("small").textContent=L.instrumentCode+"  ·  "+(b==="verb"?"S"+q?.shift+"  ·  ":"")+(q?.required?"Required":"Optional"),D.querySelector("span span").textContent=L.title,D.title=q?.targetTitle??L.title,W&&(D.dataset.rating=W),n.append(D),v.push(L.id)}}P.length||(n.textContent="No matching instruments"),d.textContent=s.filter(_=>m[u(_.id)]?.rating).length+" / "+s.length+" rated",f.forEach(_=>_.setAttribute("aria-pressed",String(b===_.dataset.group)));const C=m[g()];p.forEach(_=>_.setAttribute("aria-pressed",String(_.dataset.rate===C?.rating))),c.value=C?.note??"",S&&n.querySelector("[aria-current=true]")?.scrollIntoView({block:"nearest"})}function x(S){S.note||S.rating?m[g()]=S:delete m[g()],cs.saveState(gs,m)}return n.addEventListener("click",S=>{const w=S.target.closest("[data-mg-id]");w?.dataset.mgId&&i(w.dataset.mgId)}),f.forEach(S=>S.onclick=()=>{b=S.dataset.group==="verb"?"verb":"shift",y(!0),r()}),h.oninput=()=>y(),h.onkeydown=S=>{S.key==="Enter"&&v.length&&(i(v[0]),h.blur())},p.forEach(S=>S.onclick=()=>{const w=m[g()]??{},k=S.dataset.rate;x({...w,rating:w.rating===k?void 0:k}),y()}),c.oninput=()=>x({...m[g()],note:c.value}),e.querySelector("#mgs-export").onclick=()=>{const S=Object.entries(m).map(([P,C])=>{const[_,T="0",A="observatory"]=P.split("/"),L=s.find(q=>q.id===_);return{id:_,title:L?.title,variant:Number(T)+1,look:A,...C}}),w=new Blob([JSON.stringify(S,null,2)],{type:"application/json"}),k=document.createElement("a");k.href=URL.createObjectURL(w),k.download="instrument-reviews.json",k.click(),window.setTimeout(()=>URL.revokeObjectURL(k.href),5e3)},{render:y,group:()=>b,cycle(S){if(!v.length)return;const w=v.indexOf(a().id);i(v[w<0?0:(w+S+v.length)%v.length])}}}function Xa(e,s){const t=e.querySelector("#mgs-wipe"),a=e.querySelector("#mgs-divider"),i=e.querySelector("#mgs-reference"),o=e.querySelector("#mgs-compare"),r=t.querySelector("canvas");let n=50;function h(c){n=Math.min(99,Math.max(1,c)),t.style.setProperty("--split",n+"%"),a.setAttribute("aria-valuenow",String(Math.round(n)))}function l(c){const p=t.getBoundingClientRect();h((c.clientX-p.x)*100/Math.max(1,p.width))}a.addEventListener("pointerdown",c=>{a.setPointerCapture(c.pointerId),l(c)}),a.addEventListener("pointermove",c=>{a.hasPointerCapture(c.pointerId)&&l(c)}),a.addEventListener("keydown",c=>{c.key!=="ArrowLeft"&&c.key!=="ArrowRight"||(c.preventDefault(),c.stopPropagation(),h(n+(c.key==="ArrowLeft"?-2:2)))});function d(c){t.hidden=!c,o.setAttribute("aria-pressed",String(c)),o.textContent=c?"End split":"Compare",c||(r.width=r.height=1)}return{active:()=>!t.hidden,close:()=>d(!1),capture(c){const p=e.querySelector("#minigame-mount canvas");if(!p)return!1;const f=r.getContext("2d");if(!f)return!1;r.width=p.width,r.height=p.height;const m=s.renderForCapture();return m&&f.drawImage(m,0,0,r.width,r.height),f.drawImage(p,0,0),i.textContent=c,d(!0),h(50),!0}}}const Ka=[{id:"zeiss",label:"0 · Zeiss Shutter"},{id:"cyanotype",label:"A · Cyanotype Flash"},{id:"prism",label:"B · Prismatic Halo"},{id:"oneiric",label:"C · Oneiric Dream Veil"}];function Za(e,s){const t=e.querySelector("#reticle-brief"),a=e.querySelector("#mg-capture-finale"),i=e.querySelector("#reticle-brief-canvas-mount"),o=e.querySelector("#mg-finale-canvas-mount"),r=(v,y)=>{e.querySelector(v).textContent=y};let n="zeiss";const h=[],l=()=>{t.dataset.irisStyle=n,a.dataset.irisStyle=n;for(const v of h)v.querySelectorAll("[data-iris-opt]").forEach(y=>{y.setAttribute("aria-pressed",String(y.dataset.irisOpt===n))})};for(const v of[t,a]){const y=document.createElement("div");y.className="mgs-iris-style-bar",y.innerHTML=`<span class="mgs-view-group-label">IRIS STYLE</span>${Ka.map(x=>`<button type="button" class="mgs-choice-btn" data-iris-opt="${x.id}" aria-pressed="${x.id===n}">${x.label}</button>`).join("")}`,y.querySelectorAll("[data-iris-opt]").forEach(x=>{x.onclick=S=>{S.stopPropagation(),n=x.dataset.irisOpt,l()}}),v.appendChild(y),h.push(y)}l();let d=null,c=null;const p=()=>!t.classList.contains("hidden")||!a.classList.contains("hidden"),f=()=>!a.classList.contains("hidden");function m(){t.classList.add("hidden"),a.classList.add("hidden"),d?.hide(),c?.hide(),s()}function g(v,y,x,S){a.classList.add("hidden"),c?.hide(),t.classList.remove("hidden"),r("#reticle-brief-meta",`${v.instrumentCode} · SHIFT ${y?.shift??x} · ${y?.required?"REQUIRED":"OPTIONAL"}`),r("#reticle-brief-title",y?.targetTitle??v.title),r("#reticle-brief-why",v.physicalPrinciple),r("#reticle-brief-how",v.subtitle),d??=new hs(t,i),d.show({mode:"entry",minigameId:v.id,phase:"locked",accentTone:S<45?"cold":"warm"}),s()}function u(v,y,x,S,w){t.classList.add("hidden"),d?.hide(),a.classList.remove("hidden");const k=w?.grade==="partial"?"partial":"clean",P=e.querySelector("#mg-finale-outcome");r("#mg-finale-grade",`SHIFT ${y?.shift??x}`),P.textContent=k==="clean"?"CLEAN LOCK":"ASSISTED LOCK",P.dataset.grade=k,r("#mg-finale-gain",(y?.targetTitle??v.title).toUpperCase()),r("#mg-finale-snippet",w?.dossierSnippet??v.physicalPrinciple),c??=new hs(a,o),c.show({mode:"exit",minigameId:v.id,phase:"exit",grade:k,accentTone:S<45?"cold":"warm",shiftPips:[{required:!0,done:!0,justEarned:!0,grade:k},{required:!0,done:!1,justEarned:!1},{required:!1,done:!1,justEarned:!1}]}),s()}function b(){d?.dispose(),c?.dispose()}return{isOpen:p,isExitOpen:f,hide:m,showEntry:g,showExit:u,dispose:b}}const Qa=""+new URL("binary_mass_scale-Ff1sweFU.webp",import.meta.url).href,Ja=""+new URL("blink_spotter-DwBJFuw9.webp",import.meta.url).href,eo=""+new URL("cepheid_ladder-DvSO9phn.webp",import.meta.url).href,to=""+new URL("constellation_recall-CgYBgxgr.webp",import.meta.url).href,so=""+new URL("coronagraph_mask-BWu2lJOq.webp",import.meta.url).href,ao=""+new URL("einstein_cross-DYWzZiVj.webp",import.meta.url).href,oo=""+new URL("exoplanet_transit-MFdVn2Kn.webp",import.meta.url).href,io=""+new URL("exposure_stacker-5UmmDyOh.webp",import.meta.url).href,no=""+new URL("gravity_slingshot-BAyafXOv.webp",import.meta.url).href,ro=""+new URL("horizon_seam_stitcher-Dlwq0ucd.webp",import.meta.url).href,lo=""+new URL("lens_focus-6wvW_PgM.webp",import.meta.url).href,co=""+new URL("light_dispersion-D8pQAk04.webp",import.meta.url).href,ho=""+new URL("michelson_fringe-D96WJkWr.webp",import.meta.url).href,po=""+new URL("multiband_loupe-BrZWKcQM.webp",import.meta.url).href,mo=""+new URL("parallax_depth-5wD6ak9q.webp",import.meta.url).href,uo=""+new URL("polarization_filter-C_0zWaya.webp",import.meta.url).href,fo=""+new URL("pulsar_echo-D8-M2Xsw.webp",import.meta.url).href,go=""+new URL("radio_triangulation-Dka1hK-7.webp",import.meta.url).href,vo=""+new URL("spectral_prism-CGxZO-_6.webp",import.meta.url).href,bo=""+new URL("supernova_echoes-DUZ23usY.webp",import.meta.url).href,yo=""+new URL("wave_shaper-C-blfEOt.webp",import.meta.url).href,xo=""+new URL("binary_mass_scale-CnMgwQZQ.webp",import.meta.url).href,wo=""+new URL("blink_spotter-B4YhdjE1.webp",import.meta.url).href,So=""+new URL("cepheid_ladder-6p-rFicD.webp",import.meta.url).href,Mo=""+new URL("constellation_recall-CR9iD_jG.webp",import.meta.url).href,Po=""+new URL("coronagraph_mask-CpQ4lOlv.webp",import.meta.url).href,_o=""+new URL("einstein_cross-Qx3JL58d.webp",import.meta.url).href,ko=""+new URL("exoplanet_transit-C3DTfpux.webp",import.meta.url).href,Co=""+new URL("exposure_stacker-Dzh0vv4b.webp",import.meta.url).href,To=""+new URL("gravity_slingshot-DYD3Rnlk.webp",import.meta.url).href,Ao=""+new URL("horizon_seam_stitcher-48gLB4hN.webp",import.meta.url).href,Lo=""+new URL("lens_focus-ClNKwDQI.webp",import.meta.url).href,Io=""+new URL("light_dispersion-NmXIJ9Pz.webp",import.meta.url).href,Eo=""+new URL("michelson_fringe-DbyPkCmk.webp",import.meta.url).href,qo=""+new URL("multiband_loupe-D_dlz9vk.webp",import.meta.url).href,Bo=""+new URL("parallax_depth-emds_SR_.webp",import.meta.url).href,Ro=""+new URL("polarization_filter-CvVtUsA9.webp",import.meta.url).href,$o=""+new URL("pulsar_echo-itGU_zGE.webp",import.meta.url).href,Do=""+new URL("radio_triangulation-rIBP82EE.webp",import.meta.url).href,Fo=""+new URL("spectral_prism-BJgqPctx.webp",import.meta.url).href,zo=""+new URL("supernova_echoes-DdYahn7e.webp",import.meta.url).href,Wo=""+new URL("wave_shaper-Hoq15f8n.webp",import.meta.url).href,Oo={constellation_recall:["In bright dust, the comet trail and the stars it visited were hard to separate.","Numbered flashes and dark rims carry the sequence through the bright regions. Arrow keys move between stars by position.","Replay a sequence with R. On the last pass, follow the tip of the comet past a decoy."],spectral_prism:["The small samples made similar spectra hard to compare. A nearby line could get credit for the wrong match.","Larger spectra share a wavelength scale. Hover previews the contribution of an element, and each line gets its own match.","Hover an element before selecting it. In the last pass, find the right mix and slide the entire pattern."],lens_focus:["Rotation and focus competed for attention. A nearly aligned ring could slip as the mouse left it.","Shape pairs supplement color, the rings preserve image proportions, and releasing near alignment seats the ring.","Turn the outer ring and release just short of the mark. On the next pass, try the wheel for focus."],wave_shaper:["The solid fill crowded the reference line. It took trial and error to connect each knob to its effect.","A luminous trace leaves the dashed reference exposed. Numbered controls show which axis is engaged. Waiting to study the wave carries no penalty.","Set spacing before timing. Then try the final pass and isolate the small bend with the fourth control."],polarization_filter:["The original stripes gave little sense of what was hidden behind the glare.","The moving veil opens onto sky detail. The rim scale and two handles keep the angle visible while the field changes.","Sweep through the darkest angle and back. Check how long a newly revealed knot stays readable."],exposure_stacker:["The shutter read as a flat diagram. A single streak could cost several mistakes while it crossed the aperture.","Overlapping blades show the opening. Hazard markers follow the exposure, and each spoiled track counts once.","Open with Space. Narrow the iris for an edge streak, close the shutter for a central hit, then inspect the final frames."],exoplanet_transit:["The planet was easy to lose against its star. The plot showed a mismatch without indicating where it lay.","A textured star anchors the orbit. Shaded differences separate the timing error from the depth error, with a small snap near alignment.","Match the spacing of the dips first. On the final pass, compare the shaded area as you change planet size."],coronagraph_mask:["The smooth disc blended into the surrounding darkness. It was hard to tell whether to move the mask or resize it.","An engraved edge separates the mask from the debris belt. Directional marks distinguish centering and resizing.","Center the disc, then make it slightly too large. Watch the inner orbit as you pull the rim back."],pulsar_echo:["A thin sweep line made it easy to miss the crossing. An early input could obscure the next opportunity.","Paired jets, a marked catch window and a visible pulse make the crossing easier to anticipate. The next cue survives an early tap.","Press Space just before a crossing, then wait for the next one. Try the irregular rhythm on the final pass."],radio_triangulation:["Wide cones hid the exact direction of aim, and the promised echo was missing from the second pass.","Dish faces and finer beam guides show the actual lock direction. The second pass now includes the competing source.","Select a dish with Tab. Nudge its beam onto the brighter source and compare it with the faint echo."],binary_mass_scale:["Following a moving star while adjusting its mass made the dial feel unstable.","Stationary scales separate radius and mass. During direct manipulation the orbit holds still so the pointer stays on the control.","Drag the companion, then adjust the side scale. On the final pass, watch how mass changes the balance."],multiband_loupe:["The lens boundary was hard to see over the pillars. Releasing a drag could also tag a source.","The magnified field stays registered under the lens. Band counters and a brighter rim identify the active view. Dragging and tagging are distinct.","Hold the lens over a dust lane and use 1–3 to change bands. Drag away and check that no star was marked."],gravity_slingshot:["The faint launch cue and approximate path made a missed gate difficult to diagnose.","The preview follows collisions and the moving gate. The launch ring shows the pull direction, and a click alone keeps the probe docked.","Pull back and watch the predicted arrival. Shorten the pull to cancel, then try skimming the star."],cepheid_ladder:["Tiny chart targets and offset comparison traces made a correct choice feel uncertain.","Each reference plate accepts a click. The comparison curves share a baseline, and the final pass distinguishes distance from dust.","Click near a card’s edge to check it still selects. In the last pass, alternate between the two rails and compare the two curves."],supernova_echoes:["Thin arcs floated against a similarly colored background. The first ping gave little direction for the next move.","Lit dust sheets give the arcs depth. A test pulse shows where to move, and the arrows allow smaller corrections.","Ping from off center, move the crosshair and ping again. In the final pass, bring the shells back to the flash."],light_dispersion:["The small prism and flat color fan made steering and spreading the light look like the same action.","A faceted prism, separated rays and rim controls distinguish the two movements. The beams follow the drag more closely.","Turn the prism, then change the spread on the second pass. Check both receivers as the rays move."],michelson_fringe:["The always-visible circles looked like a printed target, even when the light paths disagreed.","Interference rings emerge from the image as the paths converge. Each arm has its own feedback on the last pass.","Sweep past the strongest contrast and return. On the last pass, use W/S and I/K to compare the two arms."],einstein_cross:["Stars could overlap, and following the small moving traces back to their sources was difficult.","The lens separates the images and connects each one to a selectable trace. Keyboard focus follows the stars clockwise.","Match a pulse by clicking its trace. Then cycle around the lens and compare the spacing between peaks."],blink_spotter:["Some predicted positions fell outside the field. The first three frames gave little indication of a change in speed.","Trajectories stay inside the aperture. Direction marks and a comparison of successive steps help explain a miss.","Show the three frames together with E. Predict a point just beyond the path and inspect the feedback."],horizon_seam_stitcher:["Overlapping sky patches made it hard to distinguish position, rotation and a reversed image.","Paired registration marks identify corresponding points. Separate controls and a visible flip keep the image readable during alignment.","Start the last pass on variant 4. Check whether the image is mirrored, turn the rim, then adjust the outer scale."],parallax_depth:["Overlapping paths obscured differences in depth. The last pass could demand stars outside the stated goal.","Separated trajectories expose the return sweep. Keyboard selection is available and the last pass accepts the drifting stars alone.","Pause with Space and scrub the baseline. Check which star keeps moving when the others reverse."]},Go=Object.assign({"../../../docs/reviews/instruments/after/binary_mass_scale.webp":Qa,"../../../docs/reviews/instruments/after/blink_spotter.webp":Ja,"../../../docs/reviews/instruments/after/cepheid_ladder.webp":eo,"../../../docs/reviews/instruments/after/constellation_recall.webp":to,"../../../docs/reviews/instruments/after/coronagraph_mask.webp":so,"../../../docs/reviews/instruments/after/einstein_cross.webp":ao,"../../../docs/reviews/instruments/after/exoplanet_transit.webp":oo,"../../../docs/reviews/instruments/after/exposure_stacker.webp":io,"../../../docs/reviews/instruments/after/gravity_slingshot.webp":no,"../../../docs/reviews/instruments/after/horizon_seam_stitcher.webp":ro,"../../../docs/reviews/instruments/after/lens_focus.webp":lo,"../../../docs/reviews/instruments/after/light_dispersion.webp":co,"../../../docs/reviews/instruments/after/michelson_fringe.webp":ho,"../../../docs/reviews/instruments/after/multiband_loupe.webp":po,"../../../docs/reviews/instruments/after/parallax_depth.webp":mo,"../../../docs/reviews/instruments/after/polarization_filter.webp":uo,"../../../docs/reviews/instruments/after/pulsar_echo.webp":fo,"../../../docs/reviews/instruments/after/radio_triangulation.webp":go,"../../../docs/reviews/instruments/after/spectral_prism.webp":vo,"../../../docs/reviews/instruments/after/supernova_echoes.webp":bo,"../../../docs/reviews/instruments/after/wave_shaper.webp":yo,"../../../docs/reviews/instruments/before/binary_mass_scale.webp":xo,"../../../docs/reviews/instruments/before/blink_spotter.webp":wo,"../../../docs/reviews/instruments/before/cepheid_ladder.webp":So,"../../../docs/reviews/instruments/before/constellation_recall.webp":Mo,"../../../docs/reviews/instruments/before/coronagraph_mask.webp":Po,"../../../docs/reviews/instruments/before/einstein_cross.webp":_o,"../../../docs/reviews/instruments/before/exoplanet_transit.webp":ko,"../../../docs/reviews/instruments/before/exposure_stacker.webp":Co,"../../../docs/reviews/instruments/before/gravity_slingshot.webp":To,"../../../docs/reviews/instruments/before/horizon_seam_stitcher.webp":Ao,"../../../docs/reviews/instruments/before/lens_focus.webp":Lo,"../../../docs/reviews/instruments/before/light_dispersion.webp":Io,"../../../docs/reviews/instruments/before/michelson_fringe.webp":Eo,"../../../docs/reviews/instruments/before/multiband_loupe.webp":qo,"../../../docs/reviews/instruments/before/parallax_depth.webp":Bo,"../../../docs/reviews/instruments/before/polarization_filter.webp":Ro,"../../../docs/reviews/instruments/before/pulsar_echo.webp":$o,"../../../docs/reviews/instruments/before/radio_triangulation.webp":Do,"../../../docs/reviews/instruments/before/spectral_prism.webp":Fo,"../../../docs/reviews/instruments/before/supernova_echoes.webp":zo,"../../../docs/reviews/instruments/before/wave_shaper.webp":Wo});function Uo(e,s,t,a,i){const o=[...s].sort((b,v)=>{const y=t.get(b.id),x=t.get(v.id);return y.shift-x.shift||Number(x.required)-Number(y.required)}),r=document.createElement("dialog");r.className="mgs-review",r.tabIndex=-1,r.setAttribute("aria-label","Instrument review"),r.innerHTML=`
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
    <footer></footer>`,e.appendChild(r);const n=b=>r.querySelector(b),h=n("select"),l=n("input"),d=r.querySelectorAll("p"),c=r.querySelectorAll("img"),p=(b,v)=>Go["../../../docs/reviews/instruments/"+v+"/"+b+".webp"],f=o.map((b,v)=>{h.add(new Option(b.title,b.id));const y=document.createElement("button");y.title=b.title,y.setAttribute("aria-label",b.title);const x=new Image;return x.alt="",x.src=p(b.id,"after"),y.append(x),y.onclick=()=>g(v),n("footer").append(y),y});let m=0;function g(b){m=(b+o.length)%o.length;const v=o[m];h.selectedIndex=m,n(".mgr-count").textContent=String(m+1).padStart(2,"0")+" / "+o.length,n("small").textContent="Shift "+t.get(v.id)?.shift+"   /   "+v.instrumentCode,n("h2").textContent=v.title;const y=Oo[v.id];d.forEach((x,S)=>{x.textContent=y[S]}),c[0].src=p(v.id,"after"),c[1].src=p(v.id,"before"),n(".mgr-body").scrollTop=0,n("section").scrollTop=0,f.forEach((x,S)=>x.setAttribute("aria-current",String(m===S))),f[m].scrollIntoView({block:"nearest",inline:"nearest"})}function u(b){l.value=String(b),r.style.setProperty("--review-split",b+"%"),n(".mgr-handle").hidden=b===0||b===100,n(".mgr-tag-before").hidden=b===0,n(".mgr-tag-after").hidden=b===100,r.querySelectorAll("[data-at]").forEach(v=>v.setAttribute("aria-pressed",String(b===Number(v.dataset.at))))}return l.oninput=()=>u(l.valueAsNumber),r.querySelectorAll("[data-at]").forEach(b=>b.onclick=()=>u(Number(b.dataset.at))),h.onchange=()=>g(h.selectedIndex),n("[data-next]").onclick=()=>g(m+1),n("[data-prev]").onclick=()=>g(m-1),n("[data-close]").onclick=()=>r.close(),n("[data-play]").onclick=()=>{r.close(),i(o[m].id,!1)},n("[data-last]").onclick=()=>{r.close(),i(o[m].id,!0)},r.onkeydown=b=>{b.stopPropagation(),!(b.target===l||b.target===h)&&(b.key==="ArrowLeft"&&g(m-1),b.key==="ArrowRight"&&g(m+1))},r.onclick=b=>{if(b.target===r){r.close();return}b.detail&&b.target.closest("[data-prev], [data-next], [data-at], footer button")&&r.focus({preventScroll:!0})},r.onclose=()=>{a(),window.setTimeout(()=>{!r.open&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.id==="mgs-review-btn"&&document.activeElement.blur()},0)},{active:()=>r.open,close:()=>{r.open&&r.close()},open(b){r.showModal(),r.focus({preventScroll:!0}),a(),g(Math.max(0,o.findIndex(v=>v.id===b))),u(35)}}}function Vo(e){const{catalogCount:s,railHidden:t,mobilePreview:a}=e;return`
    <div class="mgs-root ${t?"rail-hidden":""}" id="mgs-root">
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
            <span id="mgs-count">${s}</span>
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
              ${wa("RESET")}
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
                    <button class="iris-shutter-cta" id="btn-enter-inspect" type="button">${xa.sky.calibrateCtaFallback}</button>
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
  `}const je=Math.PI*2,No=["VI","VIII","X","XII","II","IV"],Ho=["+60°","+30°","0°","-30°","-60°"],jo=["60°W","30°W","0°","30°E","60°E"];function ze(e,s,t,a){return`rgba(${Math.round(e[0]+(s[0]-e[0])*t)}, ${Math.round(e[1]+(s[1]-e[1])*t)}, ${Math.round(e[2]+(s[2]-e[2])*t)}, ${a.toFixed(3)})`}function Yo(e,s){const{w:t,h:a,elapsed:i,warm:o,prog:r}=s,n=ze([86,204,228],[40,200,140],o,.9),h=ze([86,204,228],[40,200,140],o,.32),l=ze([202,222,238],[242,184,82],o,.92),d=ze([202,222,238],[242,184,82],o,.34),c=ze([196,232,248],[250,208,114],o,.78),p=Math.max(36,Math.min(76,t*.058)),f=a*.5,m=Math.max(a*.86,200),g=Math.min(.47,Math.asin(Math.min(.92,a*.39/m))),u=p+m,b=t-p-m;e.save(),e.translate(t*.5,f),e.rotate(-.024),e.translate(-t*.5,-f);const v=(S,w,k,P)=>{const C=w-g,_=w+g;e.strokeStyle="rgba(5, 18, 16, 0.36)",e.lineWidth=18,e.beginPath(),e.arc(S,f,m,C,_),e.stroke(),e.strokeStyle=d,e.lineWidth=1.05,e.beginPath(),e.arc(S,f,m+10,C,_),e.stroke(),e.strokeStyle=h,e.lineWidth=2,e.beginPath(),e.arc(S,f,m,C,_),e.stroke(),e.strokeStyle=d,e.lineWidth=.85,e.beginPath(),e.arc(S,f,m-8,C,_),e.stroke(),e.strokeStyle=P?n:l,e.lineWidth=3.2,e.lineCap="round",e.beginPath(),P?e.arc(S,f,m,g-2*g*k,g):e.arc(S,f,m,C,C+2*g*k),e.stroke(),e.lineCap="butt";const T=P?16:20;e.font='600 8.5px Georgia, "Times New Roman", serif',e.textAlign="center",e.textBaseline="middle";for(let A=0;A<=T;A++){const L=P?-g+A/T*g*2:Math.PI+g-A/T*g*2,q=A%4===0;e.strokeStyle=q?l:h,e.lineWidth=q?1.4:.85,e.beginPath(),e.moveTo(S+Math.cos(L)*(m-(q?7:3)),f+Math.sin(L)*(m-(q?7:3))),e.lineTo(S+Math.cos(L)*(m+(q?12:6)),f+Math.sin(L)*(m+(q?12:6))),e.stroke(),q&&(e.fillStyle=l,e.fillText(P?Ho[A/4]:No[A/4],S+Math.cos(L)*(m+23),f+Math.sin(L)*(m+23)))}};v(u,Math.PI,o,!1),v(b,0,r,!0);const y=g-2*g*r+Math.sin(i*1.3)*.004*(1-r);e.save(),e.translate(b+Math.cos(y)*m,f+Math.sin(y)*m),e.rotate(y),e.strokeStyle=n,e.lineWidth=1.25,e.beginPath(),e.moveTo(-14,0),e.lineTo(20,0),e.stroke(),e.fillStyle=l,e.beginPath(),e.moveTo(-13,0),e.lineTo(4,-5.5),e.lineTo(10,0),e.lineTo(4,5.5),e.closePath(),e.fill(),e.strokeStyle="rgba(8, 16, 14, 0.85)",e.lineWidth=1,e.stroke(),e.fillStyle="#f8fff8",e.beginPath(),e.arc(2,0,2.1,0,je),e.fill(),e.restore(),e.restore(),e.save();const x=Math.min(p+22,t*.1);for(let S=0;S<34;S++){const w=a+10-(S*79.3+i*(15+S%5*6))%(a+20),k=Math.sin(i*.95+S*1.7)*4.5,P=S*41%100/100,C=S%2===0?8+P*x+k:t-8-P*x-k;e.strokeStyle=d,e.lineWidth=.8,e.beginPath(),e.moveTo(C,w),e.lineTo(C,w+5+S%3*2.5),e.stroke(),e.fillStyle=S%4===0?n:c,e.beginPath(),e.arc(C,w,1+S%3*.5,0,je),e.fill()}e.font="600 9px ui-monospace, monospace",e.fillStyle=l,e.textAlign="center",e.fillText(`${s.code} · CHRONOS SUNDIAL · H ${Math.round(s.warmth)}% · LOCK ${Math.round(r*100)}%`,t*.5,a-13),e.restore()}function Xo(e,s){const{w:t,h:a,elapsed:i,warm:o,prog:r}=s,n=18,h=n+6,l=ze([196,220,240],[238,198,108],.3+o*.7,.92),d=ze([166,202,230],[238,198,108],.3+o*.7,.36);e.save(),e.fillStyle=o>.35?"rgba(8, 11, 22, 0.93)":"rgba(6, 11, 22, 0.95)",e.beginPath(),e.rect(0,0,t,a),e.rect(n,n,t-n*2,a-n*2),e.fill("evenodd"),e.strokeStyle=l,e.lineWidth=1.25,e.strokeRect(n,n,t-n*2,a-n*2),e.strokeStyle=d,e.lineWidth=.8,e.strokeRect(h,h,t-h*2,a-h*2);const c=Math.max(0,t-h*2-48);e.strokeStyle=r>.82?"#8be9c0":l,e.lineWidth=1.8,e.beginPath(),e.moveTo(h+24,h),e.lineTo(h+24+c*r,h),e.stroke();const p=n+36,f=t-n-36,m=n+36,g=a-n-36;if(f>p){e.font="500 7.5px ui-monospace, monospace",e.textAlign="center";for(let k=0;k<=32;k++){const P=p+(f-p)*k/32,C=k%4===0,_=C?7.5:3.8;e.strokeStyle=C?l:d,e.lineWidth=C?1:.7,e.beginPath(),e.moveTo(P,n),e.lineTo(P,n-_),e.moveTo(P,a-n),e.lineTo(P,a-n+_),e.stroke(),k%8===0&&(e.fillStyle=l,e.fillText(jo[k/8],P,9.5))}}if(g>m)for(let k=0;k<=16;k++){const P=m+(g-m)*k/16,C=k%4===0,_=C?7:3.5;e.strokeStyle=C?l:d,e.lineWidth=C?1:.7,e.beginPath(),e.moveTo(n,P),e.lineTo(n-_,P),e.moveTo(t-n,P),e.lineTo(t-n+_,P),e.stroke()}const u=15.5;for(const[k,P,C]of[[h,h,1],[t-h,h,-1],[h,a-h,-1],[t-h,a-h,1]]){e.save(),e.translate(k,P),e.fillStyle="rgba(7, 10, 20, 0.96)",e.beginPath(),e.arc(0,0,u,0,je),e.fill(),e.strokeStyle=l,e.lineWidth=1.15,e.beginPath(),e.arc(0,0,u,0,je),e.stroke(),e.strokeStyle=d,e.lineWidth=.7,e.beginPath(),e.arc(0,0,u-3,0,je),e.stroke(),e.rotate(i*.18*C);for(let _=0;_<4;_++)e.rotate(Math.PI*.5),e.fillStyle=l,e.beginPath(),e.moveTo(0,-12),e.lineTo(2.4,-2.4),e.lineTo(0,0),e.lineTo(-2.4,-2.4),e.closePath(),e.fill(),e.strokeStyle=d,e.lineWidth=.9,e.beginPath(),e.moveTo(0,0),e.lineTo(u*.44,-u*.44),e.stroke();e.fillStyle="#fff5da",e.beginPath(),e.arc(0,0,1.9,0,je),e.fill(),e.restore()}const b=`${s.code} · ${s.title}`;e.font='600 9.5px Georgia, "Times New Roman", serif';const v=Math.min(t*.48,Math.max(142,e.measureText(b).width+34)),y=22,x=h+22,S=a-h-y-3,w=5;e.fillStyle="rgba(7, 11, 23, 0.93)",e.beginPath(),e.moveTo(x+w,S),e.lineTo(x+v-w,S),e.lineTo(x+v,S+w),e.lineTo(x+v,S+y-w),e.lineTo(x+v-w,S+y),e.lineTo(x+w,S+y),e.lineTo(x,S+y-w),e.lineTo(x,S+w),e.closePath(),e.fill(),e.strokeStyle=l,e.lineWidth=1.1,e.stroke(),e.strokeStyle=d,e.lineWidth=.7,e.strokeRect(x+4,S+3,v-8,y-6),e.fillStyle=l,e.textAlign="center",e.textBaseline="middle",e.fillText(b,x+v*.5,S+y*.5+.5),e.restore()}function Ko(e,s){return s.shell==="chrono_jade_sundial"?(Yo(e,s),!0):s.shell==="celestial_gold_folio"?(Xo(e,s),!0):!1}const F=Math.PI*2;function Zo(e,s){const{shell:t,w:a,h:i,elapsed:o,warm:r,accent:n,subtle:h,prog:l}=s;if(t==="telemetry_arc"){const d=a*.5,c=i*.5,p=Math.min(a*.45,i*.56);e.save(),e.translate(d,c),e.strokeStyle=h,e.lineWidth=2,e.beginPath(),e.arc(0,0,p,Math.PI*.68,Math.PI*1.32),e.stroke(),e.strokeStyle=n,e.lineWidth=4,e.beginPath(),e.arc(0,0,p,Math.PI*1.32-Math.PI*.64*r,Math.PI*1.32),e.stroke(),e.strokeStyle=h,e.lineWidth=2,e.beginPath(),e.arc(0,0,p,-Math.PI*.32,Math.PI*.32),e.stroke(),e.strokeStyle="#8be9c0",e.lineWidth=4,e.beginPath(),e.arc(0,0,p,-Math.PI*.32,-Math.PI*.32+Math.PI*.64*l),e.stroke();for(let f=0;f<=16;f++){const m=Math.PI*.68+f/16*Math.PI*.64,g=-Math.PI*.32+f/16*Math.PI*.64,u=f%4===0?10:5;e.strokeStyle=f%4===0?n:h,e.lineWidth=1,e.beginPath(),e.moveTo(Math.cos(m)*(p+5),Math.sin(m)*(p+5)),e.lineTo(Math.cos(m)*(p+5+u),Math.sin(m)*(p+5+u)),e.moveTo(Math.cos(g)*(p+5),Math.sin(g)*(p+5)),e.lineTo(Math.cos(g)*(p+5+u),Math.sin(g)*(p+5+u)),e.stroke()}e.font="500 9.5px ui-monospace, monospace",e.fillStyle=n,e.fillText(`H ${Math.round(s.warmth)}%`,-p-36,-6),e.fillStyle="#8be9c0",e.fillText(`LOCK ${Math.round(l*100)}%`,p+14,-6),e.restore();return}if(t==="museum_plinth"){e.save(),e.fillStyle="rgba(3, 5, 10, 0.78)",e.beginPath(),e.rect(0,0,a,i),e.rect(30,66,a-60,i-60-58),e.fill("evenodd"),e.strokeStyle=n,e.lineWidth=1.2,e.strokeRect(30,66,a-60,i-60-58),e.strokeStyle=h,e.lineWidth=.8,e.strokeRect(35,71,a-60-10,i-60-68),e.font="600 10px ui-monospace, monospace",e.fillStyle=n,e.fillText(`${s.code} · ${s.title.toUpperCase()} · PASS ${s.stageIndex}/${s.stageCount}`,34,i-30-14),e.restore();return}if(t==="dream_bleed"){const d=a*.5,c=i*.5,p=Math.min(a,i)*.44;e.save();const f=e.createRadialGradient(d,c,p*.65,d,c,Math.max(a,i)*.62);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(.68,r>.38?"rgba(138, 64, 196, 0.14)":"rgba(54, 146, 224, 0.16)"),f.addColorStop(1,r>.38?"rgba(244, 148, 84, 0.28)":"rgba(128, 226, 255, 0.26)"),e.fillStyle=f,e.fillRect(0,0,a,i);for(let m=0;m<3;m++){e.strokeStyle=m===0?r>.38?"rgba(244, 189, 120, 0.42)":"rgba(142, 226, 255, 0.45)":m===1?"rgba(176, 114, 255, 0.34)":"rgba(139, 233, 192, 0.28)",e.lineWidth=1.6-m*.35,e.beginPath();for(let g=0;g<=96;g++){const u=g/96*F,b=Math.sin(u*(5+m*2)+o*(.7+m*.35))*(14+m*8)+Math.cos(u*3-o*.5)*9,v=d+Math.cos(u)*(a*.45+b),y=c+Math.sin(u)*(i*.43+b*.72);g===0?e.moveTo(v,y):e.lineTo(v,y)}e.closePath(),e.stroke()}e.restore();return}if(t==="astrolabe_ring"){const d=a*.5,c=i*.5,p=Math.min(a,i)*.45;e.save(),e.translate(d,c),e.save(),e.rotate(o*.045),e.strokeStyle=h,e.lineWidth=1.3,e.beginPath(),e.arc(0,0,p,0,F),e.stroke(),e.beginPath(),e.arc(0,0,p*.94,0,F),e.stroke();for(let f=0;f<72;f++){const m=f/72*F,g=f%6===0;e.strokeStyle=g?n:h,e.lineWidth=g?1.5:.75,e.beginPath(),e.moveTo(Math.cos(m)*(p*.94),Math.sin(m)*(p*.94)),e.lineTo(Math.cos(m)*(p+(g?10:4)),Math.sin(m)*(p+(g?10:4))),e.stroke()}e.restore(),e.save(),e.rotate(-o*.075),e.strokeStyle=r>.38?"rgba(139, 233, 192, 0.42)":"rgba(148, 228, 255, 0.48)",e.lineWidth=1.2,e.beginPath(),e.ellipse(p*.06,-p*.04,p*.85,p*.81,.25,0,F),e.stroke();for(let f=0;f<4;f++){const m=f/4*F+.4,g=Math.cos(m)*p*.88,u=Math.sin(m)*p*.84;e.fillStyle=n,e.beginPath(),e.arc(g,u,3.2,0,F),e.fill()}e.restore(),e.strokeStyle="#8be9c0",e.lineWidth=2.8,e.beginPath(),e.arc(0,0,p*1.035,-Math.PI*.5,-Math.PI*.5+F*l),e.stroke(),e.restore();return}if(t==="dual_band_monitor"){const d=Math.min(236,a*.24),c=Math.round(d*.62),p=a-d-18,f=58;e.save(),e.fillStyle="rgba(4, 9, 17, 0.9)",e.fillRect(p-6,f-22,d+12,c+42),e.strokeStyle=n,e.lineWidth=1.1,e.strokeRect(p-6,f-22,d+12,c+42),e.font="600 9px ui-monospace, monospace",e.fillStyle=n,e.fillText(`${s.code} · FALSE-COLOR IR TWIN`,p,f-8),e.fillStyle="#8be9c0",e.fillText(`LOCK ${Math.round(l*100)}%`,p+d-56,f-8),e.save(),e.beginPath(),e.rect(p,f,d,c),e.clip(),e.fillStyle="#070414",e.fillRect(p,f,d,c),s.sourceCanvas&&s.sourceCanvas.width>0&&s.sourceCanvas.height>0&&(e.filter="hue-rotate(155deg) saturate(2.1) contrast(1.38) brightness(1.15)",e.drawImage(s.sourceCanvas,p,f,d,c),e.filter="none");const m=f+o*32%c;e.strokeStyle="rgba(139, 233, 192, 0.35)",e.lineWidth=1,e.beginPath(),e.moveTo(p,m),e.lineTo(p+d,m),e.stroke(),e.strokeStyle="rgba(244, 189, 120, 0.28)",e.beginPath(),e.moveTo(p+d*.5,f),e.lineTo(p+d*.5,f+c),e.moveTo(p,f+c*.5),e.lineTo(p+d,f+c*.5),e.stroke(),e.restore(),e.fillStyle="rgba(154, 214, 248, 0.14)",e.fillRect(p,f+c+7,d,5),e.fillStyle=r>.38?"#f4bd78":"#8be9c0",e.fillRect(p,f+c+7,d*l,5),e.restore();return}if(t==="stereo_anaglyph"){e.save(),e.strokeStyle="rgba(255, 86, 118, 0.52)",e.lineWidth=1.6,e.strokeRect(19,58,a-44,i-44-56),e.strokeStyle="rgba(72, 232, 255, 0.58)",e.lineWidth=1.6,e.strokeRect(25,58,a-44,i-44-56);const c=114,p=72,f=a-c*2-36,m=i-p-48,g=(u,b,v,y)=>{e.fillStyle="rgba(4, 8, 16, 0.88)",e.fillRect(u-3,m-16,c+6,p+20),e.strokeStyle=b,e.lineWidth=1,e.strokeRect(u-3,m-16,c+6,p+20),e.font="600 8.5px ui-monospace, monospace",e.fillStyle=b,e.fillText(v,u+2,m-5),s.sourceCanvas&&s.sourceCanvas.width>0&&(e.save(),e.beginPath(),e.rect(u,m,c,p),e.clip(),e.filter=y<0?"sepia(1) hue-rotate(-45deg) saturate(2.4)":"sepia(1) hue-rotate(145deg) saturate(2.2)",e.drawImage(s.sourceCanvas,u+y,m,c,p),e.filter="none",e.restore())};g(f,"#ff6d88","L · EPOCH A",-4),g(f+c+10,"#6deaff","R · EPOCH B",4),e.font="600 9.5px ui-monospace, monospace",e.fillStyle=n,e.fillText(`STEREO-COMPARATOR · ${s.code} · ΔPARALLAX ${((1-l)*14.2).toFixed(2)}″`,32,i-22-28),e.restore();return}if(t==="rotary_console"){const c=i-74;e.save();const p=e.createLinearGradient(0,c,0,i);p.addColorStop(0,"rgba(11, 17, 27, 0.94)"),p.addColorStop(1,"rgba(4, 8, 14, 0.98)"),e.fillStyle=p,e.fillRect(0,c,a,74),e.strokeStyle=n,e.lineWidth=1.2,e.beginPath(),e.moveTo(0,c),e.lineTo(a,c),e.stroke();const f=(y,x,S,w)=>{const k=c+35,P=20;e.strokeStyle=h,e.lineWidth=1.4,e.beginPath(),e.arc(y,k,P+5,Math.PI*.75,Math.PI*2.25),e.stroke(),e.strokeStyle=w,e.lineWidth=2.4,e.beginPath(),e.arc(y,k,P+5,Math.PI*.75,Math.PI*.75+Math.PI*1.5*S),e.stroke();const C=e.createRadialGradient(y-5,k-5,2,y,k,P);C.addColorStop(0,"#3a4658"),C.addColorStop(1,"#0c121b"),e.fillStyle=C,e.beginPath(),e.arc(y,k,P,0,F),e.fill(),e.strokeStyle=w,e.lineWidth=1,e.beginPath(),e.arc(y,k,P,0,F),e.stroke();const _=Math.PI*.75+Math.PI*1.5*S;e.strokeStyle="#fff5e0",e.lineWidth=2,e.beginPath(),e.moveTo(y+Math.cos(_)*5,k+Math.sin(_)*5),e.lineTo(y+Math.cos(_)*(P-2),k+Math.sin(_)*(P-2)),e.stroke(),e.font="600 8.5px ui-monospace, monospace",e.fillStyle="#c4d8ec",e.textAlign="center",e.fillText(x,y,c+67)},m=Math.max(90,a*.16);f(m,`WARMTH ${Math.round(s.warmth)}%`,r,n),f(m+86,`LOCK ${Math.round(l*100)}%`,l,"#8be9c0"),f(m+172,`PHASE ${Math.round((.5+.5*Math.sin(o))*100)}%`,.5+.5*Math.sin(o*.9),"#7ad4ff"),e.textAlign="left";const g=Math.min(a-190,a*.76),u=c+56,b=44;e.strokeStyle=h,e.lineWidth=1.2,e.beginPath(),e.arc(g,u,b,Math.PI*1.15,Math.PI*1.85),e.stroke();const v=Math.PI*1.15+l*Math.PI*.7;e.strokeStyle=l>.8?"#8be9c0":n,e.lineWidth=2,e.beginPath(),e.moveTo(g,u),e.lineTo(g+Math.cos(v)*(b-4),u+Math.sin(v)*(b-4)),e.stroke(),e.font="600 9px ui-monospace, monospace",e.fillStyle=n,e.fillText(`${s.code} · ANALOG DECK · PASS ${s.stageIndex}/${s.stageCount}`,g+54,c+40),e.restore();return}if(t==="polar_radar"){const d=a*.5,c=i*.5,p=Math.min(a,i)*.45,f=o*.55%F;e.save(),e.translate(d,c);for(let m=1;m<=3;m++)e.strokeStyle=h,e.lineWidth=.8,e.beginPath(),e.arc(0,0,p*(.72+m*.1),0,F),e.stroke();for(let m=0;m<18;m++){const g=f-m*.032,u=g-.035;e.strokeStyle=r>.38?`rgba(244, 189, 120, ${((1-m/18)*.28).toFixed(3)})`:`rgba(116, 224, 255, ${((1-m/18)*.3).toFixed(3)})`,e.lineWidth=24,e.beginPath(),e.arc(0,0,p*.96,u,g),e.stroke()}e.font="600 9px ui-monospace, monospace";for(let m=0;m<12;m++){const g=m/12*F-Math.PI*.5,u=m*30;e.fillStyle=m%3===0?n:h,e.fillText(`${String(u).padStart(3,"0")}°`,Math.cos(g)*(p+14)-10,Math.sin(g)*(p+14)+3);const b=Math.abs(((f-g)%F+F)%F);if(b<.7){const v=1-b/.7;e.fillStyle=`rgba(139, 233, 192, ${(v*.9).toFixed(2)})`,e.beginPath(),e.arc(Math.cos(g)*p*.96,Math.sin(g)*p*.96,3.6+v*2.5,0,F),e.fill()}}e.restore();return}if(t==="synesthesia_ring"){const d=a*.5,c=i*.5,p=Math.min(a,i)*.43;e.save(),e.translate(d,c);const f=72;for(let m=0;m<f;m++){const g=m/f*F,b=8+(.5+.5*Math.sin(g*6+o*2.4)*Math.cos(g*3-o*1.4))*(22+l*18),v=r>.38?32+Math.sin(g*2+o)*28+260*(1-l)*.25:188+Math.sin(g*3+o)*36;e.strokeStyle=`hsla(${v.toFixed(0)}, 88%, 72%, ${(.35+l*.52).toFixed(2)})`,e.lineWidth=2.2,e.beginPath(),e.moveTo(Math.cos(g)*p,Math.sin(g)*p),e.lineTo(Math.cos(g)*(p+b),Math.sin(g)*(p+b)),e.stroke()}e.strokeStyle=l>.78?"#8be9c0":n,e.lineWidth=1.6,e.beginPath(),e.arc(0,0,p-3,0,F),e.stroke(),e.restore();return}if(t==="monolith_slit"){const d=Math.min(72,a*.068);e.save();for(const c of[-1,1]){const p=c<0?0:a-d,f=e.createLinearGradient(p,0,p+d,0);f.addColorStop(0,c<0?"rgba(9, 7, 10, 0.96)":"rgba(24, 16, 12, 0.78)"),f.addColorStop(1,c<0?"rgba(24, 16, 12, 0.78)":"rgba(9, 7, 10, 0.96)"),e.fillStyle=f,e.fillRect(p,0,d,i);const m=c<0?d-14:a-d+14;e.strokeStyle=r>.38?"rgba(244, 174, 88, 0.85)":"rgba(136, 218, 255, 0.85)",e.lineWidth=2.2,e.beginPath(),e.moveTo(m,54),e.lineTo(m,i-54),e.stroke();const g=(i-108)*(c<0?r:l);e.strokeStyle=c<0?n:"#8be9c0",e.lineWidth=4.2,e.beginPath(),e.moveTo(m,i-54),e.lineTo(m,i-54-g),e.stroke()}for(let c=0;c<28;c++){const p=(c*197+o*(22+c%5*7))%a,f=((c*89+Math.sin(o+c)*26)%i+i)%i;p>d*1.4&&p<a-d*1.4&&f>64&&f<i-64||(e.fillStyle=r>.38?"rgba(255, 206, 128, 0.55)":"rgba(168, 232, 255, 0.55)",e.beginPath(),e.arc(p,f,1.4+c%3*.6,0,F),e.fill())}e.font="600 9.5px ui-monospace, monospace",e.fillStyle=n,e.fillText(`${s.code} · MONOLITH APERTURE · LOCK ${Math.round(l*100)}%`,d+14,i-18),e.restore();return}if(t==="foil_blueprint"){e.save();const c=`hsla(${((o*28+195)%360).toFixed(0)}, 86%, 72%, 0.64)`;e.strokeStyle=c,e.lineWidth=1.4,e.strokeRect(24,58,a-48,i-48-52);const p=44,f=[[24,58,1,1],[a-24,58,-1,1],[24,i-24-18,1,-1],[a-24,i-24-18,-1,-1]];for(const[b,v,y,x]of f)e.strokeStyle=n,e.lineWidth=1.6,e.beginPath(),e.moveTo(b+y*p,v),e.lineTo(b,v),e.lineTo(b,v+x*p),e.stroke(),e.strokeStyle=c,e.lineWidth=.9,e.beginPath(),e.moveTo(b+y*p,v),e.lineTo(b,v+x*p),e.stroke();const m=a*.5,g=i*.5,u=Math.min(a,i)*.46;e.strokeStyle=h,e.lineWidth=.85,e.setLineDash([4,6]),e.beginPath(),e.arc(m,g,u,0,F),e.stroke(),e.setLineDash([]),e.strokeStyle=c,e.lineWidth=2.4,e.beginPath(),e.arc(m,g,u+4,-Math.PI*.5,-Math.PI*.5+F*l),e.stroke(),e.font="600 9.5px ui-monospace, monospace",e.fillStyle="#a8e6ff",e.fillText(`2D-FOIL VECTOR METRIC · ${s.code} · PASS ${s.stageIndex}/${s.stageCount}`,36,i-24-26),e.restore();return}if(t==="robed_vigil_shrine"){const d=r>.38?"rgba(248, 194, 120,":"rgba(146, 214, 248,",c=Math.min(i*.56,300);e.save();for(const p of[-1,1]){const f=Math.sin(o*.65+p)*4,m=(p<0?Math.max(58,a*.068):a-Math.max(58,a*.068))+f,g=i-14,u=g-c,b=e.createRadialGradient(m,u+c*.14,4,m,u+c*.16,c*.32);b.addColorStop(0,`${d} ${(.28+l*.2).toFixed(2)})`),b.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=b,e.beginPath(),e.arc(m,u+c*.16,c*.32,0,F),e.fill();const v=e.createLinearGradient(m,u,m,g);v.addColorStop(0,"rgba(8, 10, 18, 0.88)"),v.addColorStop(.75,"rgba(8, 10, 18, 0.56)"),v.addColorStop(1,"rgba(8, 10, 18, 0)"),e.fillStyle=v,e.beginPath(),e.moveTo(m,u),e.bezierCurveTo(m+c*.06,u+c*.02,m+c*.072,u+c*.12,m+c*.055,u+c*.18),e.bezierCurveTo(m+c*.14,u+c*.23,m+c*.16,u+c*.52,m+c*.18,g),e.lineTo(m-c*.18,g),e.bezierCurveTo(m-c*.16,u+c*.52,m-c*.14,u+c*.23,m-c*.055,u+c*.18),e.bezierCurveTo(m-c*.072,u+c*.12,m-c*.06,u+c*.02,m,u),e.closePath(),e.fill(),e.strokeStyle=`${d} ${(.45+l*.38).toFixed(2)})`,e.lineWidth=1.3,e.stroke(),e.beginPath(),e.arc(m,u+c*.1,c*.1,-Math.PI*.86,-Math.PI*.14),e.stroke()}e.font="600 9.5px ui-monospace, monospace",e.fillStyle=n,e.fillText(`${s.code} · VIGIL SHRINE · LOCK ${Math.round(l*100)}%`,16,48),e.restore();return}if(t==="dune_brass_astrolabe"){const d=a*.5,c=i*.5,p=Math.min(a,i)*.455;e.save(),e.translate(d,c);const f=r>.38?"rgba(236, 162, 74, 0.72)":"rgba(148, 214, 248, 0.72)";e.strokeStyle=f,e.lineWidth=1.4,e.beginPath(),e.arc(0,0,p,0,F),e.stroke(),e.strokeStyle=h,e.lineWidth=.8,e.beginPath(),e.arc(0,0,p*.91,0,F),e.stroke(),e.save(),e.rotate(o*.045);for(let m=0;m<48;m++){const g=m/48*F,u=m%6===0;e.strokeStyle=u?f:h,e.lineWidth=u?1.5:.75,e.beginPath(),e.moveTo(Math.cos(g)*(p*(u?.87:.92)),Math.sin(g)*(p*(u?.87:.92))),e.lineTo(Math.cos(g)*p,Math.sin(g)*p),e.stroke()}e.restore(),e.strokeStyle=l>.8?"#8be9c0":"#ffcf86",e.lineWidth=2.6,e.beginPath(),e.arc(0,0,p+5,-Math.PI*.5,-Math.PI*.5+F*l),e.stroke(),e.restore();return}Ko(e,s)}const ye=Math.PI*2;class Qo{constructor(s){this.stageFrame=s,this.drawerEl=document.createElement("aside"),this.drawerEl.className="mgs-shell-drawer",this.drawerEl.innerHTML=`
      <div class="mgs-drawer-tag" data-d-code>WAV-01 · OPTICAL BENCH</div>
      <div class="mgs-drawer-title" data-d-title>Carina Wave Tuner</div>
      <div class="mgs-drawer-card">
        <h3>Live Convergence</h3>
        <div style="display:flex;justify-content:space-between;font:11px var(--font-mono);color:#efbd7c">
          <span data-d-pass>PASS 1 / 3</span><span data-d-pct>25%</span>
        </div>
        <div class="mgs-drawer-meter"><i data-d-bar style="width:25%"></i></div>
        <canvas class="mgs-drawer-spark" width="264" height="54"></canvas>
      </div>
      <div class="mgs-drawer-card">
        <h3>Physical Principle</h3>
        <p data-d-principle></p>
      </div>
      <div class="mgs-drawer-card">
        <h3>Sensor Calibration</h3>
        <p data-d-sensor>Warmth 85% · Clarity 72%</p>
      </div>
    `,this.sparkCanvas=this.drawerEl.querySelector(".mgs-drawer-spark"),this.sparkCtx=this.sparkCanvas.getContext("2d"),this.overlayEl=document.createElement("div"),this.overlayEl.className="mgs-shell-overlay",this.overlayCanvas=document.createElement("canvas"),this.overlayEl.appendChild(this.overlayCanvas),this.overlayCtx=this.overlayCanvas.getContext("2d"),this.stageFrame.appendChild(this.drawerEl),this.stageFrame.appendChild(this.overlayEl),this.onPointerMoveBound=t=>{if(this.shell!=="gimbal_3d")return;const a=this.stageFrame.getBoundingClientRect();if(a.width<=0||a.height<=0)return;const i=((t.clientX-a.left)/a.width-.5)*2,o=((t.clientY-a.top)/a.height-.5)*2;this.stageFrame.style.setProperty("--mgs-tilt-y",`${(i*5.2).toFixed(2)}deg`),this.stageFrame.style.setProperty("--mgs-tilt-x",`${(-o*4.2).toFixed(2)}deg`)},this.onResizeBound=()=>this.resize(),this.stageFrame.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("resize",this.onResizeBound),this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)}shell="fullbleed";drawerEl;overlayEl;overlayCanvas;overlayCtx;sparkCanvas;sparkCtx;onPointerMoveBound;onResizeBound;telemetry={code:"WAV-01",title:"Carina Wave Tuner",subtitle:"Harmonic Waveform Shaping",principle:"",warmth:85,clarity:.72,stageIndex:1,stageCount:3,stageProgress:.25};rafId=0;elapsed=0;lastMs=0;active=!0;disposed=!1;setShell(s){this.shell=s,this.stageFrame.dataset.layoutShell=s,s!=="gimbal_3d"&&(this.stageFrame.style.removeProperty("--mgs-tilt-x"),this.stageFrame.style.removeProperty("--mgs-tilt-y")),this.resize(),window.dispatchEvent(new Event("resize"))}getShell(){return this.shell}setActive(s){this.active=s}updateTelemetry(s){this.telemetry={...this.telemetry,...s};const t=this.telemetry,a=this.drawerEl.querySelector("[data-d-code]"),i=this.drawerEl.querySelector("[data-d-title]"),o=this.drawerEl.querySelector("[data-d-pass]"),r=this.drawerEl.querySelector("[data-d-pct]"),n=this.drawerEl.querySelector("[data-d-bar]"),h=this.drawerEl.querySelector("[data-d-principle]"),l=this.drawerEl.querySelector("[data-d-sensor]"),d=Math.round(Math.max(0,Math.min(1,t.stageProgress))*100);a&&(a.textContent=`${t.code} · OPTICAL BENCH`),i&&(i.textContent=t.title),o&&(o.textContent=`PASS ${t.stageIndex} / ${t.stageCount}`),r&&(r.textContent=`${d}%`),n&&(n.style.width=`${d}%`),h&&(h.textContent=t.principle||t.subtitle),l&&(l.textContent=`Warmth H ${Math.round(t.warmth)}% · Clarity ${Math.round(t.clarity*100)}%`)}resize(){const s=Math.max(1,this.stageFrame.clientWidth||1280),t=Math.max(1,this.stageFrame.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.overlayCanvas.width=Math.round(s*a),this.overlayCanvas.height=Math.round(t*a)}loop=s=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.06,Math.max(.001,(s-this.lastMs)/1e3));this.lastMs=s,this.active&&(this.elapsed+=t,this.shell==="split_console"?this.drawSparkline():this.shell!=="fullbleed"&&this.drawFrameOverlay())};drawSparkline(){const s=this.sparkCtx,t=this.sparkCanvas.width,a=this.sparkCanvas.height,i=(this.telemetry.warmth-18)/72,o=Math.max(0,Math.min(1,this.telemetry.stageProgress)),r=i>.38?"#f4bd78":"#8ee2ff";s.clearRect(0,0,t,a);const n=this.telemetry.group??"wave_spectrum";if(n==="gravity_orbits"){s.strokeStyle="rgba(154, 214, 248, 0.25)",s.beginPath();for(let p=0;p<=t;p+=3){const f=p/t*2-1,m=a*.18+Math.exp(-f*f*7.5)*a*.66;p===0?s.moveTo(p,m):s.lineTo(p,m)}s.stroke();const l=t*(.5+.38*Math.sin(this.elapsed*1.8)),d=l/t*2-1,c=a*.18+Math.exp(-d*d*7.5)*a*.66;s.fillStyle=r,s.beginPath(),s.arc(l,c,4.2,0,ye),s.fill();return}if(n==="deep_sky_optics"){const d=t/24;for(let c=0;c<24;c++){const p=c/24,f=Math.exp(-Math.pow((p-.5)*4.2,2))*(.4+.55*o),m=(1-o)*.25*(.5+.5*Math.sin(c*7.3+this.elapsed*4.2)),g=Math.min(a-4,(f+m)*a*.92);s.fillStyle=Math.abs(p-.5)<.14?r:"rgba(142, 212, 250, 0.42)",s.fillRect(c*d+1.5,a-g,d-3,g)}return}if(n==="horizon_survey"){s.strokeStyle="rgba(154, 214, 248, 0.22)",s.strokeRect(2,6,t-4,a-12);const l=t*.5,d=(1-o)*t*.22;s.fillStyle="rgba(90, 214, 255, 0.55)",s.fillRect(l-d-42,14,42,a-28),s.fillStyle=i>.38?"rgba(244, 189, 120, 0.65)":"rgba(139, 233, 192, 0.65)",s.fillRect(l+d,14,42,a-28),s.strokeStyle="#ffffff",s.beginPath(),s.moveTo(l,6),s.lineTo(l,a-6),s.stroke();return}s.strokeStyle="rgba(154, 214, 248, 0.14)",s.lineWidth=1,s.beginPath(),s.moveTo(0,a*.5),s.lineTo(t,a*.5),s.stroke(),s.setLineDash([4,4]),s.strokeStyle="rgba(154, 220, 255, 0.42)",s.beginPath();for(let l=0;l<=t;l+=3){const d=l/t,c=a*.5+Math.sin(d*ye*2.5-this.elapsed*1.4)*(a*.3);l===0?s.moveTo(l,c):s.lineTo(l,c)}s.stroke(),s.setLineDash([]);const h=(1-o)*.52;s.strokeStyle=r,s.lineWidth=1.6,s.beginPath();for(let l=0;l<=t;l+=2){const d=l/t,c=Math.sin(d*ye*2.5-this.elapsed*1.4),p=Math.sin(d*ye*5.8+this.elapsed*3.1)*h,f=a*.5+(c+p)*(a*.28);l===0?s.moveTo(l,f):s.lineTo(l,f)}s.stroke()}drawFrameOverlay(){const s=this.overlayCtx,t=Math.min(window.devicePixelRatio||1,2),a=this.overlayCanvas.width/t,i=this.overlayCanvas.height/t;s.setTransform(t,0,0,t,0,0),s.clearRect(0,0,a,i);const o=Math.max(0,Math.min(1,(this.telemetry.warmth-18)/72)),r=o>.38?"#f4bd78":"#94e4ff",n=o>.38?"rgba(244, 189, 120, 0.34)":"rgba(148, 228, 255, 0.34)",h=Math.max(.05,Math.min(1,this.telemetry.stageProgress));if(this.shell==="brass_ocular"){const l=a*.5,d=i*.5,c=Math.min(a,i)*.42;s.save(),s.fillStyle="rgba(2, 4, 9, 0.72)",s.beginPath(),s.rect(0,0,a,i),s.arc(l,d,c*1.03,0,ye,!0),s.fill("evenodd"),s.translate(l,d),s.strokeStyle=n,s.lineWidth=1.4,s.beginPath(),s.arc(0,0,c,0,ye),s.stroke(),s.beginPath(),s.arc(0,0,c*1.075,0,ye),s.stroke();for(let p=0;p<180;p++){const f=p/180*ye,m=p%15===0,g=p%5===0,u=m?13:g?7.5:3.5;s.strokeStyle=m?r:n,s.lineWidth=m?1.4:.8,s.beginPath(),s.moveTo(Math.cos(f)*(c*1.005),Math.sin(f)*(c*1.005)),s.lineTo(Math.cos(f)*(c*1.005+u),Math.sin(f)*(c*1.005+u)),s.stroke()}s.strokeStyle=r,s.lineWidth=3.2,s.lineCap="round",s.beginPath(),s.arc(0,0,c*1.075,-Math.PI/2,-Math.PI/2+ye*h),s.stroke(),s.restore()}else if(this.shell==="blueprint_plate"){s.save(),s.strokeStyle=n,s.lineWidth=1,s.strokeRect(26,64,a-52,i-52-58);const d=64,c=i-26-20,p=26,f=a-26;for(let m=0;m<=32;m++){const g=p+(f-p)*m/32,u=m%4===0?9:4;s.strokeStyle=m%4===0?r:n,s.beginPath(),s.moveTo(g,d),s.lineTo(g,d+u),s.moveTo(g,c),s.lineTo(g,c-u),s.stroke()}for(let m=0;m<=16;m++){const g=d+(c-d)*m/16,u=m%4===0?9:4;s.strokeStyle=m%4===0?r:n,s.beginPath(),s.moveTo(p,g),s.lineTo(p+u,g),s.moveTo(f,g),s.lineTo(f-u,g),s.stroke()}s.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",s.fillStyle=r,s.fillText(`PLATE ${this.telemetry.code} · PALOMAR ASTROMETRIC GRID · EPOCH +41,802 YR`,p+10,c-8),s.restore()}else if(this.shell==="gimbal_3d"){const l=a*.5,d=i*.5,c=a*.46,p=i*.44;s.save(),s.translate(l,d),s.strokeStyle=n,s.lineWidth=1.1,s.beginPath(),s.ellipse(0,0,c,p,Math.sin(this.elapsed*.25)*.03,0,ye),s.stroke(),s.strokeStyle=r,s.lineWidth=1.8,s.beginPath(),s.ellipse(0,0,c*1.02,p*1.02,0,-.35,.35),s.stroke(),s.beginPath(),s.ellipse(0,0,c*1.02,p*1.02,0,Math.PI-.35,Math.PI+.35),s.stroke(),s.restore()}else if(this.shell!=="fullbleed"&&this.shell!=="split_console"){const l=this.shell==="dual_band_monitor"||this.shell==="stereo_anaglyph"?this.stageFrame.querySelector("#minigame-mount canvas"):null;Zo(s,{shell:this.shell,w:a,h:i,elapsed:this.elapsed,warm:o,accent:r,subtle:n,prog:h,code:this.telemetry.code,title:this.telemetry.title,warmth:this.telemetry.warmth,stageIndex:this.telemetry.stageIndex,stageCount:this.telemetry.stageCount,sourceCanvas:l})}}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.stageFrame.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("resize",this.onResizeBound),this.drawerEl.remove(),this.overlayEl.remove()}}const{attach:Ye,additive:Ot,casting:Jo,ring:et,vernier:ei}=xt,{PI:Se,sin:Te,cos:Ue,exp:Ns}=Math,N=Se/2,K=(e,s=0,t=0,a=0)=>Ye(e,new J,s,t,a),bs=`
  uniform float A,B,T,L,C;
  varying vec2 st;
  varying vec3 P,N,V;
  const float pi=3.14159265;
  vec3 hue(){return mix(vec3(1.,.51,.135),vec3(.13,.64,1.),C);}
  vec3 spectrum(float x){return .54+.46*cos(6.283*(vec3(.0,.68,.34)+x));}
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
`;function Qe(){const e=new J,s=Es(),t=[],a={A:{value:0},B:{value:0},T:{value:0},L:{value:0},C:{value:0}};function i(u,b="",v=!1){return new U({...v?{toneMapped:!1}:Ot,side:oe,forceSinglePass:!0,uniforms:a,vertexShader:`${bs} void main(){
        st=uv; P=position; N=normalMatrix*normal;
        float x=uv.x,y=uv.y,d=2.*y-1.;
        ${b}
        vec4 mv=modelViewMatrix*vec4(P,1.); V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${bs}
        float rule(float w){
          float dx=max(.0001,fwidth(w));
          return (1.-smoothstep(.07,1.,abs(fract(w+.5)-.5)/dx))*(1.-smoothstep(.38,.85,dx));
        }
        void main(){
        vec3 h=hue(),n=unit(N),v=unit(V);
        float x=st.x,y=st.y,d=2.*y-1.,rim=1.-min(1.,abs(dot(n,v)));
        ${u}
      }`})}function o(u,b,v){return Ye(u,new $(b,v))}function r(u,b,v,y,x,S=!1){const w=o(u,new B(1,1,b,v),i(x,y,S));return w.frustumCulled=!1,w}function n(u){return i(`vec3 r=reflect(-v,n);
      float bands=pow(abs(dot(unit(vec3(P.xy,0.)),vec3(.85,.526,0.))),9.);
      float key=line(r.y-.54+.31*r.x,8.)+.77*line(r.x+.79,17.);
      float grain=.92+.08*sin(521.*length(P.xy)+17.*P.z);
      vec3 alloy=mix(vec3(.94,.59,.26),vec3(.62,.78,.97),C);
      vec3 base=${u?"vec3(.09,.13,.18)":"alloy"};
      gl_FragColor=vec4(grain*(base*(.19+.23*(1.-rim)+.89*bands+key)+.44*key*key+.21*rim*rim*alloy),1.);`,"",!0)}const h=n(!1),l=n(!0),d=i(`vec3 r=reflect(-v,n),q=refract(-v,faceforward(n,-v,n),.656);
    float shine=line(r.y+.35*r.x-.47,19.)+.64*line(r.x+.66,26.);
    float path=q.x+.3*q.y+.22*P.x+.12*P.y;
    vec3 film=mix(mix(h,vec3(.29,.64,1.),.54),spectrum(.54+path*.26),.28);
    gl_FragColor=vec4(film*(.053+.61*rim*rim+.27*line(path+.24,18.))+.57*shine,1.);`);function c(u,b,v=120){const y=K(u);Jo(y,l,12,b,b+.18,.105,.027,.012,0,!1),et(y,b,.026,h),et(y,b+.18,.018,h),t.push(ei(y,b+.155,v,.125,.071).material.color);for(const S of[-.066,.066])et(y,b+.02,.012,h).position.z=S;const x=new ce(.024,10,8);for(let S=0;S<12;S++){const w=(S+.5)*Se/6;o(y,x,h).position.set((b+.095)*Ue(w),(b+.095)*Te(w),-.06)}return y}function p(u,b,v,y,x="1.",S="h"){const w=new Ee().setAttribute("position",new ut(Array.from({length:b},(P,C)=>v(C)).flat(),3)),k=i(`vec2 q=gl_PointCoord-.5; float r=length(q);
      float spike=(line(q.x,95.)+line(abs(q.y)-.577*abs(q.x),110.))*exp(-r*9.);
      gl_FragColor=vec4(${S},(${x})*(1.-smoothstep(.38,.5,r))*(exp(-r*r*760.)+spike+.27*exp(-r*10.)));`,`gl_PointSize=max(1.,${y.toFixed(2)}/max(.01,-(modelViewMatrix*vec4(P,1.)).z));`);return Ye(u,new me(w,k))}const f=(u,b,v="1.")=>p(u,1,()=>[0,0,0],b,v,"mix(h,vec3(1.),.32)");function m(u,b,v,y){const x=[];for(let w=0;w<=v;w++){const k=b*(w/v-.5);x.push(k,0,0,k,y*(w%10===0?1:w%5===0?.62:.32),0)}const S=new at({...Ot,opacity:.8});return t.push(S.color),Ye(u,new st(new Ee().setAttribute("position",new ut(x,3)),S))}function g(u,b,v=11,y=[.68,.42],x=(S,w)=>Ns(-17*(S*S+w*w))){const S=new ms(16764040),w=new ms(9168127);return{root:e,cameraPos:[0,0,v],cameraLookAt:[0,0,0],fov:34,tuneLabel:u[0],tuneBLabel:u[1],update({tune01:k,tuneB01:P,warmth01:C,t:_,reducedMotion:T,pointerX:A,pointerY:L}){const q=a.A.value=k-y[0],W=a.B.value=P-y[1],D=a.L.value=x(q,W);return a.C.value=Xe.smoothstep(.9-C,0,.68),t.forEach(Ve=>Ve.lerpColors(S,w,a.C.value)),e.rotation.set(L*.07,A*.1,0),b(q,W,a.T.value=T?0:_,D),D},dispose(){const k=new Set([h,l,d]);e.traverse(P=>{(P instanceof $||P instanceof St||P instanceof me)&&(k.add(P.geometry),k.add(P.material))}),k.forEach(P=>P.dispose()),t.length=0,e.clear()}}}return p(e,1600,()=>[s()*24-12,s()*16-8,-4-s()*6],72,".52"),{root:e,rand:s,shader:i,mesh:o,sheet:r,brass:h,black:l,glass:d,dial:c,dust:p,star:f,ruled:m,finish:g}}const bt=`float f=1.7*line(d,39.)+.42*line(d,3.)+.31*line(abs(d)-.73,87.);
  gl_FragColor=vec4(h+.38*L,f*(1.+.38*sq(cos(16.*x-2.*T))));`;function ti({root:e,rand:s,sheet:t,dial:a,mesh:i,glass:o,dust:r,star:n,finish:h}){const l=K(e);l.rotation.set(.16,-.24,-.075);for(const d of[-1,1]){const c=a(l,1.49);c.position.x=d*4.12,c.rotation.y=-N,i(c,new Le(1.48,96),o),n(c,1250),r(l,3600,()=>{const p=s()*10-5,f=s();return[p,d*(1.97+.24*Te(3*p+d)+.21*Ue(5*p)+f*f*1.6),s()*1.6-1.8]},148,".31","mix(h,vec3(.39,.55,1.),smoothstep(2.,3.,abs(P.y)))"),t(l,140,16,`float q=10.*x-5.;
      P=vec3(q,${d}.0*(1.85+1.6*y+.25*sin(q*3.+y)+.15*sin(8.*q+3.*y)),y-1.6);`,"gl_FragColor=vec4(h,(.23+.07*sin(P.x*42.+y*4.))*exp(-4.*y));")}for(const d of[-1,0,1]){const c=d===-1;t(l,320,32,`
    vec2 err=${c?"vec2(0.)":"vec2(A,B)"};
    float a=(x-.5)*(20.+14.*err.x)+4.*err.y, bend=.24*sin(2.*a+err.y*5.+T*.83);
    float env=sin(pi*x), twist=.84*cos(a)+.21*T;
    float w=.12+.48*env, f=pi*d;
    vec2 section=${d===1?"vec2(.73*cos(f),.46*sin(f))":"vec2(d,0.)"};
    P=vec3(8.24*(x-.5),env*(sin(a)+bend),.6*env*cos(a));
    P.yz+=w*mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*section;`,c?"gl_FragColor=vec4(vec3(.64,.87,1.),(1.-L)*(.08+.94*step(.4,fract(x*54.))*line(d,17.)));":d===0?bt:`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
     float thread=rule(16.*y+1.4*sin(17.*x+T));
     vec3 silk=mix(h,spectrum(.6+.32*edge+.09*sin(11.*x-T)),.29+.17*edge);
     gl_FragColor=vec4(silk,.055+.35*sq(edge)+(.11+.23*edge)*thread+.045*sq(sin(29.*x-T)));`)}return h(["Frequency","Phase"],()=>{})}function si({root:e,sheet:s,dial:t,finish:a}){const i=K(e,0,-.62);i.rotation.x=.44,t(i,3.78,300).rotation.x=-N,s(i,320,1,`float q=2.*pi*x;
    float gain=exp(-(3.4+B*7.)*sq(sin((12.+6.*A)*sin(q))));
    P=vec3(3.65*sin(q),y*(.17+.59*gain),3.65*cos(q));`,`float rule=line(fract(x*160.)-.5,8.);
    gl_FragColor=vec4(h,(.11+.45*rule)*(1.-y)+.26*line(y-1.,24.));`);for(const o of[!1,!0])s(i,240,90,`vec2 err=${o?"vec2(0.)":"vec2(A,B)"};
      float q=(x-.5)*6.8,z=d*2.42*sqrt(max(.08,1.-.082*q*q)),phase=q*(5.+err.x*3.)+.66*sin(z*2.+T*.38);
      float comb=exp(-(3.4+err.y*7.)*sq(sin(phase*.5)));
      float amp=exp(-.23*q*q-.23*z*z);
      P=vec3(q,.08+amp*(.31+2.18*comb)+.035*sin(16.*q+4.*z),z+.057*q*q-.25);`,`float ridge=rule(y*30.), wire=rule(x*96.);
      float fade=smoothstep(0.,.09,min(x,1.-x));
      ${o?"gl_FragColor=vec4(vec3(.61,.85,1.),fade*(1.-L)*step(.3,fract(48.*x))*ridge*.65);":`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
       vec3 tone=mix(h,vec3(.87,.98,1.),smoothstep(.6,2.6,P.y)*(.6+.26*L));
       gl_FragColor=vec4(tone*fade*(.052+.21*sq(edge)+(.97+.41*L)*ridge+.12*wire+.36*line(fract(y*30.+.5)-.5,9.)),1.);`}`,!o);return a(["Peak spacing","Sharpness"],(o,r,n)=>{i.rotation.y=-.25+.09*Te(n*.23)})}function Hs(e,s,t,a=0){for(const i of[-t,-t+.28]){const o=e.dial(s,.34,60);o.position.x=i,o.rotation.y=N}e.sheet(s,1,1,`P=vec3(mix(-${t.toFixed(2)},${a.toFixed(3)},x),.35*d,0.);`,bt),e.star(s,1560).position.x=a,e.star(s,840).position.x=-t}function ai(e){const{root:s,mesh:t,glass:a,dial:i,sheet:o,star:r,dust:n,rand:h,finish:l}=e,d=K(s,-1.32);d.rotation.set(.21,-.18,.04),Hs(e,d,3.08,-.733);const c=K(d),p=new X(1.27,1.27,1.63,3).rotateX(-N);t(c,p,a);for(const m of[-.79,.79]){const g=t(c,new ue(1.19,1.26,3,1,N),e.brass);g.position.z=m}Ye(c,new st(new Bs(p),new at({...Ot,color:12577279})));const f=[-1,1].map(m=>{const g=i(d,.49,80);g.position.set(4.87,m*1.41,-.32),g.rotation.y=-1.11,t(g,new Le(.49,60),a),r(g,1820,".18+L");const u=n(d,1550,b=>{const v=h()**2,y=v*6+b%3*2.094+h()*.74;return[v*Ue(y),v*Te(y),h()*.64]},169,".23");return u.position.set(2.78,m*1.85,-.48),u});for(const m of[!0,!1])for(const g of[-1,0,1])o(d,1,144,`
    float slope=.15*d+.27*A, exitX=(1.27-.733*slope)/(1.73205+slope);
    vec3 hit=vec3(exitX,1.27-1.73205*exitX,.23*${g}.0+.13*d);
    vec3 target=vec3(4.87,1.84*A+d*(1.41+B*1.72),-.32*d*d+.29*${g}.0);
    P=${m?"mix(vec3(-.733,0.,0.),hit,x)":"mix(hit,target,x)"};`,`vec3 band=spectrum(.764*y-.026);
    float ray=rule(y*29.)+.53*rule(y*87.);
    float hot=line(abs(d)-.985,58.)+line(d,52.);
    float flux=${m?".24+.81*line(1.-x,16.)":".094+.23*line(x,7.)+.22*line(1.-x,22.)"};
    gl_FragColor=vec4(mix(band*band,h,.085),(${g?".43":"1."}*flux+.21*ray+.49*hot)*(1.+.41*L));`);return l(["Prism aim","Spread"],(m,g,u)=>{d.rotation.y=-.18+.085*Te(.63*u)+.3*m,f.forEach((b,v)=>{b.rotation.z=u*(v?.21:-.25)})})}function oi(e){const{root:s,sheet:t,dial:a,mesh:i,glass:o,brass:r,ruled:n,finish:h}=e,l=K(s,-1.75);l.rotation.set(-.17,.24,.04),Hs(e,l,2.73);const d=a(l,1.46,180);i(d,new X(1.43,1.43,.14,96).rotateX(N),o),t(d,1,1,"P=vec3(2.8*x-1.4,d*1.4,.08);",`float r=length(P.xy), grooves=rule(96.*y)+.35*rule(48.*y);
     vec3 opal=mix(h,spectrum(.8*y+.21*A+rim),.6);
     gl_FragColor=vec4(opal,step(r,1.4)*(.47*grooves+.16*rule(9.*r)+.32*line(r-1.32,38.)));`);const c=K(l);for(const p of[4.93,5.12])i(c,new jt(p,.024,8,144,1.37),r).rotation.z=-.685;for(let p=-8;p<=8;p++){const f=K(c);f.rotation.z=p*.078;const m=n(f,.3,10,.14);m.rotation.z=-N,m.position.x=5;const g=i(f,new X(.038,.017,.38,8),r);g.rotation.z=N,g.position.x=5.13,t(l,48,1,`float order=${p}.0, angle=.27*A+order*(.078+.028*B)+d*.035;
      float r=x*5.;
      P=vec3(r*cos(angle),r*sin(angle),.47*sin(x*pi+order*.24)*sin(pi*x));`,`vec3 band=spectrum(.36+${p}.0*.045+.021*d);
      float comb=.28*rule(4.*d)+.23*rule(x*29.-T*.34)*sq(d);
      gl_FragColor=vec4(mix(band*band,h,.24),(.36+.64*x)*(.16+comb+1.37*line(d,13.)+(.67+L)*line(1.-x,36.)));`)}return h(["Incidence","Groove pitch"],(p,f)=>{d.rotation.set(.18*f,-.97+p*.55,0)},13.5)}function ii({root:e,mesh:s,shader:t,dial:a,dust:i,rand:o,star:r,finish:n}){const h=K(e),l=a(e,3.03,360);l.rotation.set(1.13,.13,-.3),r(h,2170);for(const[d,c]of[.414,-.016,.105].entries()){const p=1.03+d*.51;s(h,new jt(p,.46,56,240),t(`
      float q=x*2.*pi,f=y*2.*pi;
      float w=sin(21.*q+sin(7.*f+q*11.))+.55*cos(43.*q-7.*f);
      float gas=.5+.5*sin(9.*f+4.*w+sin(39.*q+3.*w));
      float veins=.5+.5*cos(q*187.+w*8.+sin(13.*f));
      float gain=1.+A*${d-1}.0;
      vec3 ion=spectrum(${c}-B*.146);
      gl_FragColor=vec4(mix(ion,h,.43),gain*(.028+.22*rim*rim+.16*sq(gas))*(.36+.54*veins+.23*L));`,`float q=2.*pi*x,f=2.*pi*y;
      P+=normal*(.083*sin(q*13.+f*4.)+.042*sin(q*38.-f*7.)+.023*cos(q*103.+f*3.));
      P.z+=.23*sin(5.*q)+.14*cos(3.*q+f); P.xy*=1.+.12*A*${d-1}.0;`)),i(h,2800,f=>{const m=Math.floor(f/26)*2.4+o()*.028,g=p+.22+o()**3*.61;return[Ue(m)*g,Te(m)*g,o()*.64-.32]},99,".26+.14*L",`spectrum(${c}-B*.146)`)}return n(["Element mix","Redshift z"],(d,c,p)=>{h.rotation.set(.52+.24*d,.31+.27*c,p*.052),l.rotation.z=.19*p+2*c},10)}function ni({root:e,sheet:s,ruled:t,dial:a,finish:i}){const o=K(e);o.rotation.set(-.21,-.19,.09);for(const r of[-1,1]){const n=a(o,1.22);n.rotation.y=-N,n.position.x=r*4.12,s(o,300,6,`float f=15.*x+T*.38+pi*B,r=${r}.0*(1.+d*.21+.21*A);
      P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,`float bars=step(.16,fract(83.*x))*step(.15,fract(31.*x));
      gl_FragColor=vec4(mix(spectrum(.74-.74*x+.1*B),h,.34),.41*bars+.9*line(abs(d)-.91,28.)+.21+.31*rule(6.*d));`)}s(o,280,18,`float f=15.*x+T*.38+pi*B,r=d*(1.+.21*A);
    P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,"gl_FragColor=vec4(mix(h,spectrum(.74-.74*x+.1*B),.41),.046+.24*rule(94.*x)+.18*rule(11.*y)+.42*line(d,18.));"),t(o,8.24,200,.23).position.y=-1.78;for(const r of[!1,!0])for(const n of[.096,.148,.233,.249,.393,.485,.502,.654,.715,.84,.858,.912])s(o,1,1,`float u=${n}${r?"":"+.119*B+.072*A*sin(23.*"+n+")"};
        float f=u*15.+T*.38${r?"":"+pi*B"},r=(2.*x-1.)*${r?"1.":"(1.+.21*A)"};
        P=vec3(8.24*u-4.12+.071*d,r*cos(f),r*sin(f));`,r?"gl_FragColor=vec4(h,(1.-L)*step(.45,fract(x*17.))*line(d,4.));":`gl_FragColor=vec4(mix(spectrum(.74-.74*${n}),vec3(1.),.24+.54*L),(1.6+A*cos(23.*${n}))*line(d,5.));`);return i(["Line strength","Doppler shift"],()=>{})}function ri({root:e,mesh:s,glass:t,brass:a,black:i,shader:o,dial:r,ruled:n,sheet:h,star:l,finish:d}){const c=K(e,0,.13);c.rotation.set(-.81,.02,-.68),s(c,new X(3.92,3.84,.22,128).rotateX(N),o(`
    vec2 grid=fract(P.xy*3.6+.5)-.5;
    float r=length(grid);
    gl_FragColor=vec4(vec3(.05,.074,.098)*smoothstep(.056,.114,r)+h*(.06*line(r-.11,42.)+.095*line(length(P.xy)-3.79,18.)),1.);`,"",!0)).position.z=-.63,r(c,3.9,300).position.z=-.55;const p=[0,N].map(u=>{const b=K(c);b.rotation.z=u;for(const S of[-1,1]){const w=s(b,new X(.053,.053,3.46,20),a);w.rotation.z=N,w.position.set(1.86,S*.26,-.4)}n(b,3,80,.16).position.set(1.91,.39,-.48);const v=K(b),y=r(v,.42,60);y.rotation.y=-N,s(y,new X(.416,.416,.19,64).rotateX(N),a).position.z=-.1,s(v,new X(.51,.51,.19,36).rotateX(N),i).position.z=-.365,l(v,820).position.x=-.06;const x=K(b);return s(x,new X(.018,.018,1,12).rotateZ(N).translate(.5,0,0),o("gl_FragColor=vec4(h+vec3(.4),1.);")),h(x,1,1,"P=vec3(x,d*.18,0.);",bt),{cart:v,laser:x}}),f=new tt(.83,.83,.83);s(c,f,t),s(c,new B(1.16,.83).rotateX(N).rotateZ(Se/4),o(`
    gl_FragColor=vec4(mix(h,spectrum(.41+.23*x),.63),.19+.41*rule(x*21.)+.51*line(d,6.));`)),l(c,1470),Ye(c,new st(new Bs(f),new at({color:12839935})));const m=r(c,.19,40);m.position.x=-2.31,m.rotation.y=N;const g=r(c,.94);g.position.y=-2.31,g.rotation.x=.55,s(g,new Le(.94,90),o(`
    float r=length(P.xy), phase=r*r*69.+(A-B)*31.;
    float airy=1./(1.+(9.+23.*L)*sq(sin(.5*phase)));
    gl_FragColor=vec4(vec3(.016,.03,.051)+h*(.09+.31*sq(cos(.5*phase))+airy*(.84+.81*L))+.31*airy,1.);`,"",!0));for(const u of[Se,-N]){const b=K(c);b.rotation.z=u,h(b,1,1,"P=vec3(2.31*x,d*.13,0.);",bt),l(b,990).position.x=2.31}return d(["Mirror X","Mirror Y"],(u,b)=>{p.forEach(({cart:v,laser:y},x)=>{v.position.x=y.scale.x=2.38+1.65*(x?b:u)})},12,[.5,.5],(u,b)=>Ns(-27*(u-b)**2))}function li({root:e,sheet:s,dial:t,mesh:a,brass:i,star:o,finish:r}){const n=K(e,0,.28);n.rotation.x=-.99,t(n,3.78,360),et(n,3.68,.067,i);const h=[-1,1].map(l=>{const d=K(n,2.98*l);return a(d,new X(.13,.045,.55,24).rotateX(N),i).position.z=.29,et(d,.245,.031,i),o(d,1290),d});return s(n,256,150,`
    vec2 p=3.78*y*vec2(cos(2.*pi*x),sin(2.*pi*x));
    float l=length(p+vec2(2.98,0.)),r=length(p-vec2(2.98,0.));
    float z=sin(l*(14.+A*6.)-T*3.+A*5.)+sin(r*(14.+B*6.)-T*3.+B*5.);
    P=vec3(p,mix(.07*z,.11*cos(y*57.),L));`,`vec3 slope=unit(cross(dFdx(V),dFdy(V))), ray=reflect(-v,slope);
    float caustic=line(ray.x+.31*ray.y,8.)+.7*line(ray.y-.27,14.);
    float ridge=line(P.z-.108,110.)+.32*line(P.z+.109,106.);
    float fringe=rule(9.*y+.37*(A-B)+.46*P.z);
    vec3 sky=mix(vec3(.026,.046,.071),vec3(.18,.28,.37),sq(ray.z));
    gl_FragColor=vec4(sky+h*(caustic*.46+.23*fringe+ridge*(.2+.67*L))+.31*sq(caustic),1.);`,!0),r(["Left drive","Right drive"],(l,d,c,p)=>{h.forEach((f,m)=>{f.position.z=.07+.066*(1-p)*Te(c*3-(m?d:l)*5)})},11,[.5,.5])}function js({dust:e,rand:s},t){for(const[a,i]of[[1080,98],[69,320],[12,1510]])e(t,a,()=>{const o=s()**.67,r=s()*2*Se;return[o*3.8*Ue(r),o*2.15*Te(r),s()-.5]},i,".015+1.55*L*L","mix(vec3(1.,.72,.31),vec3(.77,.91,1.),.3+.3*sin(P.x*42.))")}function ci(e){const{root:s,sheet:t,mesh:a,glass:i,dial:o,brass:r,finish:n}=e,h=K(s);h.rotation.set(.16,-.43,-.13),js(e,K(s,0,0,-1.88));const l=[-1,1].map(d=>{const c=o(h,1.77,180);return c.position.x=d*3.04,a(c,new X(1.74,1.74,.41,12).rotateX(N),i),a(c,new X(.028,.028,3.54,12),r).position.z=.21,t(c,1,1,"P=vec3(3.5*x-1.75,1.75*d,.23);",`float r=length(P.xy);
       float split=rule(x*26.)+.6*rule(26.*x+.48+.83*y);
       gl_FragColor=vec4(mix(h,spectrum(.4*x+.37),.39),step(r,1.69)*(.31*split+.42*line(r-1.57,41.)));`),c});for(const d of[0,1,2])t(h,280,12,`
    float inputAngle=pi*(A+.25), outputAngle=pi*(B+.75), turn=outputAngle-inputAngle;
    float theta=${d===2?"outputAngle":"inputAngle"}+${d===1?"pi*.5":"0."};
    float u=${d===2?"1.+x*.25":"x"}, gain=${d===2?"cos(turn)":d?".49":"1."};
    float w=1.24*gain*sin(23.*u-2.*T+${d===1?"1.46":"0."})+.36*d;
    P=vec3(u*6.08-3.04,w*cos(theta),-w*sin(theta));
    P.y+=${d===1?".42":"-.11"}*sin(pi*x);`,`float flux=${d===2?"sq(cos(pi*(A-B-.5)))":"1."};
   gl_FragColor=vec4(${d===1?"vec3(.38,.63,1.)":"h+.14"},flux*(1.6*line(d,18.)+.31*line(d,2.)+.24*rule(y*6.)));`);return n(["Polarizer","Analyzer"],(d,c)=>{l.forEach((p,f)=>p.rotation.set(0,-N,Se*(f?c+.75:d+.25),"YXZ"))},11,[.25,.75],(d,c)=>Ue(Se*(d-c))**2)}function hi(e){const{root:s,rand:t,sheet:a,dial:i,dust:o,finish:r}=e,n=K(s);n.rotation.z=.24,js(e,K(s,0,0,-1.1));const h=i(s,3.46,240);h.rotation.x=-.83,a(h,1,1,"P=vec3(6.88*x-3.44,3.44*d,0.);",`float r=length(P.xy);
     gl_FragColor=vec4(h,step(r,3.42)*(.1*rule(56.*x)+.54*line(r-3.31,55.)+.26*line(P.x,58.)));`);for(const l of[-1,1])e.star(h,1250).position.x=l*3.4;a(n,1,1,"P=vec3(10.*x-5.,3.2*d,-1.7);",`vec2 p=P.xy;
      float plume=exp(-sq(p.x+.6-.32*sin(3.*p.y))*2.)*(1.-smoothstep(.2,1.3,p.y));
      float halo=exp(-.27*sq(p.x)-.62*sq(p.y-.52));
      vec3 sky=mix(vec3(.99,.31,.095),vec3(.11,.46,.91),C);
      gl_FragColor=vec4(sky,(1.-L)*halo*(.86-.75*plume));`);for(let l=0;l<26;l++){const d=(l-12.5)*.153,c=t().toFixed(3);a(n,152,8,`float f=${c},q=9.*x-4.5;
      float curl=sin(1.45*q+f+.23*T)+.31*sin(3.6*q+3.*f+.37*T);
      float bend=exp(-sq(q+.75))*1.17-.61*exp(-sq(q-.47)*3.);
      P=vec3(q+.27*curl,${d.toFixed(3)}+.32*curl+.74*bend+.29*d,(f-.5)*1.4+.37*cos(q+f+d));`,`float hair=sq(sin(37.*y+3.*sin(18.*x)+.5*sin(79.*x)));
      float alpha=sq(cos(pi*(A-B+.5)));
      vec3 tint=mix(h,vec3(.33,.51,.89),${c});
      gl_FragColor=vec4(tint,alpha*sin(pi*x)*(.16*hair+.96*line(d,42.)+.19*line(d,3.))); `)}return o(n,3800,()=>{const l=t()*9-4.5;return[l,.48*Te(l*1.4)+(t()-.5)*3.87,t()]},93,".81*(1.-L)"),r(["Filter angle","Field axis"],(l,d)=>{n.rotation.z=.24+Se*d,h.rotation.z=Se*l},11,[.5,.5],(l,d)=>Ue(Se*(l-d))**2)}function di(e,s){const t=s==="b";switch(e){case"wave_shaper":return(t?ti:si)(Qe());case"light_dispersion":return(t?ai:oi)(Qe());case"spectral_prism":return(t?ii:ni)(Qe());case"michelson_fringe":return(t?ri:li)(Qe());case"polarization_filter":return(t?ci:hi)(Qe());default:return null}}const{additive:ys,attach:Gt,casting:Ys,ring:ke}=xt,{PI:ie,sin:fe,cos:Xt,exp:pi}=Math,Pt=ie*2,H=(e,s=0,t=0,a=0)=>Gt(e,new J,s,t,a),ct=`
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
  }`,mi=`
  float ruling(float x){
    float w=max(.0001,fwidth(x));
    return (1.-smoothstep(.15,.94,abs(fract(x+.5)-.5)/w))*(1.-smoothstep(.32,.84,w));
  }
  float spiral(vec2 q){
    float r=length(q),u=atan(q.y,q.x+.00001)+3.6*log(.19+r);
    float dust=cloud(vec3(q*9.,2.));
    float lanes=exp(-sq(3.2*sin(u+.74*dust)))*smoothstep(.24,.74,dust);
    return (1.-smoothstep(.55,1.,r))*(1.9*exp(-r*11.)+.16*dust+lanes+.9*exp(-sq(r*29.)));
  }`;function ui(){const e=new J,s=Es(),t={time:{value:0},cold:{value:0},a:{value:0},b:{value:0},lock:{value:0}};function a(g,u=!1,b="",v=!1){return new U({...u?{}:ys,side:oe,forceSinglePass:!0,uniforms:t,vertexShader:`${ct} void main(){
        st=uv; vec3 p=position; ${b}
        local=p; N=normalMatrix*normal;
        vec4 mv=${v?"modelViewMatrix[3]+vec4(p.xy*length(modelViewMatrix[0].xyz),0.,0.)":"modelViewMatrix*vec4(p,1.)"};
        V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${ct} ${mi} void main(){
        vec3 n=unit(N),v=unit(V),h=accent(),m=mint();
        float face=clamp(abs(dot(n,v)),0.,1.),rim=1.-face;
        ${g}
      }`})}function i(g){return a(`vec3 r=reflect(-v,n);
      float strip=line(r.y+.4*r.x-.46,9.)+.8*line(r.x+.68,18.);
      float lobe=pow(abs(dot(unit(vec3(local.xy,0.)),vec3(.84,.54,0.))),9.);
      float brush=.93+.07*sin(length(local.xy)*730.+95.*local.z);
      vec3 alloy=${g?"vec3(.069,.096,.137)":"mix(h,vec3(1.),.21)"};
      gl_FragColor=vec4(alloy*brush*(.22+.27*face+.83*lobe+strip)+.43*strip*strip+.17*h*rim*rim,1.);`,!0)}const o=i(!1),r=i(!0),n=a(`vec3 r=reflect(-v,n),q=refract(-v,n,.662);
    float glare=line(r.y+.32*r.x-.62,17.)+.52*line(r.x+.61,28.);
    float caustic=line(q.x-.24*q.y+.25,17.);
    gl_FragColor=vec4(mix(h,vec3(.39,.75,1.),.65),.027+.48*pow(rim,3.)+.32*glare+.065*caustic);`);function h(g,u,b){return Gt(g,new $(u,b))}function l(g,u,b=0,v=180){const y=H(g,0,0,b),x=Math.min(.18,u*.19);return Ys(y,r,12,u-x,u,.074,.022,.009,0,!1),ke(y,u+.005,.021,o),ke(y,u-x,.015,o),h(y,new ue(u-x,u,192),a(`
      float x=(atan(local.y,local.x)/6.2831853+.5)*${v.toFixed(1)};
      float y=(${u.toFixed(5)}-length(local.xy))/${x.toFixed(5)};
      float scale=ruling(x)*step(y,.4)+ruling(x/5.)*step(y,.71)+ruling(x/10.)*step(y,.91);
      gl_FragColor=vec4(mix(h,vec3(1.),.35),.86*scale+.32*line(y-.88,24.));`)).position.z=.05,y}const d=new B;function c(g,u,b="h",v="1."){const y=h(g,d,a(`vec2 q=st-.5; float d=length(q);
      float spike=(line(q.y,290.)+.64*line(q.x,280.)+.44*line(abs(q.x)-abs(q.y),260.)*exp(-d*6.))*exp(-d*6.);
      vec3 glow=mix(${b},vec3(1.),.86*exp(-d*21.));
      gl_FragColor=vec4(glow*(${v}),(1.-smoothstep(.32,.5,d))*(2.5*exp(-sq(49.*d))+.63*exp(-14.*d)+spike));`,!1,"",!0));return y.scale.setScalar(u),y}function p(g,u,b,v,y="mix(accent(),vec3(.65,.83,1.),f)",x=""){const S=new Ee().setAttribute("position",new ut(Array.from({length:u},(k,P)=>v(P)).flat(),3)),w=Gt(g,new me(S,new U({...ys,uniforms:t,vertexShader:`${ct} varying float f; void main(){
        f=hash3(position*1.7+.3); vec3 p=position; ${x} local=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,${b.toFixed(1)}*(.25+.75*f*f)/max(.25,gl_Position.w)); }`,fragmentShader:`${ct} varying float f; void main(){
        vec2 q=gl_PointCoord-.5; float d=length(q);
        gl_FragColor=vec4(${y},.85*exp(-64.*d*d)+.14*exp(-16.*d*d)); }`})));return x&&(w.frustumCulled=!1),w}function f(g,u,b,v,y=""){const x=H(g,0,0,v);h(x,new B(u,b),a(`
      vec2 q=2.*st-1.,e=1.-abs(q);
      float edge=min(e.x,e.y), grid=ruling(st.x*10.)+ruling(st.y*8.);
      float ticks=ruling(st.x*100.)*step(e.y,.046)+ruling(st.y*80.)*step(e.x,.036);
      vec3 col=mix(vec3(.33,.68,1.),h,.31)*(.034+.09*rim+.046*grid+.72*ticks+
        .76*line(edge,165.)+.24*line(edge-.027,185.)+.06*line(q.x+.34*q.y-.67,6.));
      ${y}
      gl_FragColor=vec4(col,1.);`));const S=new tt(u*.084,.065,.093);for(const w of[-1,1])for(const k of[-1,1])h(x,S,o).position.set(w*u*.46,k*b*.5,0);return x}p(e,2200,55,()=>[(s()-.5)*24,(s()-.5)*15,-4-s()*7]);function m(g,u,b,v,y){t.time.value=g,t.a.value=u,t.b.value=b,t.lock.value=v,t.cold.value=y}return{root:e,rand:s,brass:o,obsidian:r,glass:n,shader:a,mesh:h,dial:l,halo:c,dust:p,plate:f,frame:m}}function Xs(e,s){const t=H(e.root),a=H(t),{rand:i}=e;if(s){e.mesh(t,new ce(1.94,80,56),e.glass);for(let h=0;h<6;h++)ke(t,1.94,.006,e.brass).rotation.y=h*ie/6;e.dial(t,2.77,0,240).rotation.y=.32,e.dial(t,2.22).rotation.set(1.24,.45,-.22)}else{t.scale.setScalar(.9);const h=1.83,l=new tt(2*h,2*h,2*h);e.mesh(t,l,e.shader(`vec2 q=min(st,1.-st);
      float e=min(q.x,q.y),frost=hash3(floor(local*186.));
      gl_FragColor=vec4(mix(h,vec3(.39,.8,1.),.67),(.02+.19*rim*rim+.39*line(e,55.))*(.55+.58*frost)
        +.73*line(e,440.)+.37*line(e-.024,320.)+.58*step(e,.018)*(ruling(st.x*80.)+ruling(st.y*80.)));`));const d=new tt(.49,.105,.11),c=new Rs(.143,1);for(const p of[-1,1])for(const f of[-1,1])for(const m of[-1,1]){const g=H(t,p*h,f*h,m*h);e.mesh(g,c,e.brass),e.mesh(g,d,e.brass).position.x=-.24*p;const u=e.mesh(g,d,e.brass);u.rotation.z=ie/2,u.position.y=-.24*f;const b=e.mesh(g,d,e.brass);b.rotation.y=ie/2,b.position.z=-.24*m}}const o=s?e.dial(t,2.49,0,220):null;e.mesh(a,new B(4.5,4.5),e.shader(`
    vec2 q=st*2.-1.; float w=cloud(vec3(q*4.,1.+.04*time));
    float neb=exp(-sq((q.y-.53*q.x+w-.48)*3.))*(1.-smoothstep(.42,.98,length(q)));
    gl_FragColor=vec4(mix(vec3(.23,.39,1.),h,w*w),neb*(.22+.65*smoothstep(.35,.8,w)));`)).position.z=-.44,e.dust(a,620,69,()=>{const h=i()*2-1;return[1.52*h,.7*h+(i()-.5)*1.6,i()*1.64-.82]});const r=[[-1.42,.51,-.26],[-.87,1.15,.42],[-.17,.43,-.68],[.96,.89,.53],[1.35,-.18,-.34],[.24,-.82,.68],[-.66,-.41,.2]].map(h=>new V(...h)),n=e.shader("gl_FragColor=vec4(mix(h,m,lock),.43+.32*lock);");return r.forEach((h,l)=>{e.halo(a,l%3?1.28:2.15,"mix(h,m,lock)","1.65").position.copy(h),e.mesh(a,new Ce(new Yt(h,r[(l+1)%r.length]),1,.011,6),n)}),(h,l,d)=>{t.rotation.set((s?-.16:.29)+d*1.14,(s?.21:-.48)+l*1.63+.057*fe(h*.4),-.09),o&&o.rotation.set(.33+d,1.16+.22*fe(h*.24)+l,h*.12)}}const fi=e=>Xs(e,!1),gi=e=>Xs(e,!0),vi=`float d=st.y-.5;
  gl_FragColor=vec4(mix(h,m,lock)+.26,(.36*line(d,6.)+1.6*line(d,37.))*(1.+.62*line(st.x-fract(time*.21),21.)));`;function bi(e){const s=H(e.root);s.scale.setScalar(.9);for(let a=0;a<4;a++){const i=a/3,o=e.plate(s,3.92,3.1,i*5.4-2.7,`
      col+=.56*vec3(.5,.71,1.)*spiral((q+vec2(.45,-.49))*vec2(2.7,3.8))
          +.49*h*spiral((q-vec2(.48,-.44))*vec2(3.2,5.));`);e.dust(o,220,49,()=>[(e.rand()-.5)*3.8,(e.rand()-.5)*3,0]);const r=H(o,i*2.35-1.17,-.74+1.28*i+.71*fe(ie*i));e.halo(r,1.42,"mix(h,m,lock)","1.6"),a===3&&e.dial(r,.38,0,50)}const t=e.mesh(s,new B(1,1,128,1),e.shader(vi,!1,`
    float s=st.x; p=vec3(s*(2.35+1.6*b)-1.17,-.74+1.28*s+(.71+1.7*a)*sin(3.141593*s)+p.y*.32,s*5.4-2.7);`));return t.frustumCulled=!1,a=>{s.rotation.set(.31,.88+.043*fe(a*.35),-.13)}}function yi(e){const s=H(e.root);e.dial(s,2.74,-.86,220).rotation.y=-.75;const t=e.shader(`float pulse=line(fract(st.x*2.7-time*.23)-.5,12.);
    gl_FragColor=vec4(mix(vec3(.21,.56,1.),h,st.x),(.12+.61*rim*rim+.55*pulse)*sin(3.14159*st.x));`);for(let h=-5;h<=5;h++){if(!h)continue;const l=new ft(Array.from({length:18},(d,c)=>{const p=c/17;return new V(p*9-4.5,h*.42+.61*fe(5*p+h*.37)+.19*Xt(11*p+h),-.6+.75*fe(4*p+h))}));e.mesh(s,new Ce(l,100,.033+.04*e.rand(),10),t)}const a=new ft([[-4,-1,-.1],[-1.7,.36,.19],[.62,.94,.33],[3.3,.16,.55]].map(h=>new V(...h)));e.mesh(s,new Ce(a,96,.023,8),e.shader("gl_FragColor=vec4(h+.4,.93);"));const i=e.halo(s,2.6,"h","1.7"),o=H(s),r=e.mesh(o,new Mt(.92,2.4,64,1,!0),e.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.046+.53*rim*rim+.24*line(fract(st.y*7.+time*.42)-.5,13.));`));r.position.x=-1.2,r.rotation.z=-ie/2;const n=e.dial(o,.98,0,100);return n.position.x=-2.4,n.rotation.y=ie/2,e.halo(o,1.8,"m"),(h,l,d)=>{a.getPoint(h*.16%1,i.position),o.position.set(3.3+l*2,.16+d*2,.55),o.rotation.set(0,-.16,-.37)}}function xi(e){const s=H(e.root,0,-.11);s.rotation.x=.55,s.scale.setScalar(.94),e.dial(s,2.98,0,240);const t=new Ge(Array.from({length:17},(l,d)=>new z(d/29,(d/29)**2*.81)),64),a=new Mt(.48,1,56,1,!0).translate(0,.5,0),i=e.shader(`float wave=line(fract(st.y*5.-time*.84)-.5,9.);
    gl_FragColor=vec4(mix(h,m,lock*.58),.054+.2*rim*rim+.24*wave+.34*pow(st.y,7.));`),o=Array.from({length:6},(l,d)=>{const c=d*ie/3,p=H(s,2.67*Xt(c),2.67*fe(c));e.mesh(p,t,e.brass);const f=ke(p,.55,.027,e.obsidian);f.rotation.x=ie/2,f.position.y=.247;for(let m=0;m<3;m++){const g=H(p);g.rotation.y=m*Pt/3;const u=new Yt(new V(.5,.21,0),new V(0,.64,0));e.mesh(g,new Ce(u,1,.016,7),e.brass)}return e.mesh(p,new X(.061,.08,.17,16),e.obsidian).position.y=.63,e.halo(p,.7,"h").position.y=.72,{mount:p,beam:e.mesh(p,a,i)}}),r=e.halo(s,3,"mix(h,m,lock)","1.65"),n=new V(0,1,0),h=n.clone();return(l,d,c)=>{s.rotation.z=l*.068,r.position.set(d*2.2,c*2,1.53),o.forEach(({mount:p,beam:f})=>{h.subVectors(r.position,p.position),f.scale.y=h.length(),p.quaternion.setFromUnitVectors(n,h.normalize())})}}function wi(e){const s=H(e.root);return s.position.y=-.61,e.dial(s,3.16,0,240).rotation.x=-ie/2,e.mesh(s,new ce(2.95,96,56,0,Pt,0,ie/2),e.shader(`
    vec3 dir=unit(local),target=unit(vec3(.26,.65,.56)),q=dir-target;
    float x=17.*q.x+a*19.,y=17.*dot(q,vec3(-.5,0,.866))+b*19.;
    float wave=(cos(x)+cos(y)+cos(x+y))/3.,gain=sq(.5+.5*wave);
    float spot=exp(-24.*dot(q,q)),grid=ruling(st.x*36.)+ruling(st.y*12.);
    float fringe=line(wave-.46,18.)*(.6+.4*sin(time*2.+q.y*24.));
    vec3 col=mix(vec3(.17,.48,1.),h,gain);
    gl_FragColor=vec4(col*(.045+.39*gain*gain+.27*fringe+.19*grid+.4*rim*rim)+m*spot*(.4+gain),1.);`)),e.halo(s,2.4,"m").position.set(.26,.65,.56).setLength(2.97),t=>{s.rotation.set(.39,.12*fe(t*.28),0)}}function Si(e){const s=H(e.root);e.dial(s,2.92,-.2,240),e.mesh(s,new Le(3.21,128),e.shader(`
    float r=length(local.xy),d=max(0.,r-.79);
    vec2 dir=local.xy/max(.001,r);
    vec3 stream=vec3(dir*9.,r*.47-time*.064);
    float wind=cloud(stream),wisps=noise3(vec3(dir*134.,wind*4.+r));
    float rays=pow(wind+.27*wisps,4.)*6.+.34*wisps;
    float veil=(.32+rays)*exp(-1.68*d)+1.55*exp(-9.*d)+1.42*line(r-.82,64.);
    vec3 light=mix(h,vec3(1.,.96,.89),exp(-5.*d));
    gl_FragColor=vec4(light*veil*(1.-smoothstep(2.4,3.2,r))*(1.4-.54*lock),1.);`));const t=H(s,0,0,.26);e.mesh(t,new X(.81,.85,.11,128),e.obsidian).rotation.x=ie/2,ke(t,.813,.016,e.brass).position.z=.056,ke(t,.746,.008,e.obsidian).position.z=.06,e.halo(t,3.5,"mix(h,vec3(1.),.43)","1.9-.83*lock").position.set(.626,.53,.092);for(let i=0;i<3;i++){const o=H(t);o.rotation.z=i*Pt/3-.17,e.mesh(o,new tt(2.14,.033,.036),e.obsidian).position.x=1.84}const a=[1.32,1.96,2.52].map((i,o)=>{const r=H(s,0,0,.06);return ke(r,i,.007,e.shader("gl_FragColor=vec4(m,.23*lock);")),e.halo(r,1.27,"m","1.75*lock*lock").position.x=i,{orbit:r,i:o}});return(i,o,r)=>{t.position.set(o*2.35,r*2.35,.26),a.forEach(({orbit:n,i:h})=>{n.rotation.z=.4+h*2.24+i*(.24-.061*h)})}}function Mi(e){const s=H(e.root),{rand:t}=e;s.scale.setScalar(.91),e.dial(s,3.72,0,300),e.halo(s,6.3,"mix(h,vec3(1.,.81,.49),.31)","2.1-.65*lock").position.x=-.35,e.dust(s,16800,57,i=>{const o=t()*Pt,r=i%7,n=t()+t()-1,h=r<4?2.66+n*.32:r<6?3.17+n*.14:1.79+n*.45;return[h*Xt(o),h*fe(o)*.94,(t()-.5)*.24]},"mix(accent(),vec3(.62,.85,1.),f*f)*.68"),e.mesh(s,new ue(1,3.54,160),e.shader(`
    float r=length(local.xy*vec2(1.,1.064)),w=cloud(local*3.);
    float belts=.47*line(r-2.66,4.)+.24*line(r-3.17,11.)+.13*line(r-1.79,4.);
    gl_FragColor=vec4(h,belts*(.58+w)*(.78+.22*sin(r*82.+w*6.)));`));const a=H(s);return e.halo(a,1.85,"m","1.+lock").position.set(2.2,0,.16),ke(a,.14,.012,e.brass).position.set(2.2,0,.16),(i,o,r)=>{s.rotation.set(.95+r*.83,.21,-.33+o*1.52,"ZXY"),a.rotation.z=.34+i*.21}}function Pi(e){const s=H(e.root);s.rotation.set(.19,-.24,.15),e.dial(s,2.79,.08,240),Ys(s,e.brass,12,2.34,2.59,.094,.035,.017,0,!1),ke(s,2.3,.047,e.obsidian),e.mesh(s,new Le(2.4,128),e.shader(`
    vec2 q=local.xy*vec2(.52,.63); float r=length(q);
    gl_FragColor=vec4(mix(h+.24,vec3(.34,.58,1.),smoothstep(.06,.68,r))*spiral(q)*1.8,1.);`)).position.z=-.29,e.halo(s,2.55,"h","1.5").position.z=-.21;const t=new B(1,1,16,40),a=e.shader(`float bevel=min(st.x,1.-st.x),edge=min(bevel,st.y);
    float grain=.93+.07*sin(845.*length(local.xy)+17.*st.x);
    float polish=line(st.x-.72+.38*st.y,6.)+.4*line(st.y-.1,7.);
    vec3 slate=vec3(.063,.093,.14)*(.53+st.x+polish);
    vec3 trim=mix(h,vec3(1.),.23)*(.46+.49*polish)*smoothstep(.84,.99,st.x);
    gl_FragColor=vec4(grain*(slate+trim)+h*(.56*line(st.y,82.)+.31*line(edge,76.)),1.);`,!0,`
      float aperture=clamp(1.38+1.53*a+.29*lock,.26,2.03);
      float ang=st.x*.52359878+.8*st.y-.19*st.y*st.y-.42*a;
      float r=mix(aperture,2.36,st.y);
      p=vec3(r*cos(ang),r*sin(ang),.015+.043*st.x);`),i=new X(.046,.046,.09,18);for(let o=0;o<12;o++){const r=H(s);r.rotation.z=(o+.5)*ie/6,e.mesh(r,t,a).frustumCulled=!1;const n=e.mesh(r,i,e.obsidian);n.rotation.x=ie/2,n.position.x=2.46}return e.dust(s,590,86,()=>[(e.rand()-.5)*4.4,e.rand()*5,e.rand()*1.34+.1],"mix(accent(),mint(),f)*smoothstep(0.,.6,2.45-length(local.xy))","p.y=mod(p.y-time*(.57+f)+b,5.)-2.5;"),(o,r)=>{s.rotation.z=.15+r*.42+.024*fe(o*.4)}}function _i(e){const s=H(e.root);s.scale.setScalar(.81),s.position.y=-.29;const t=Array.from({length:5},(a,i)=>{const o=e.plate(s,3.65,3.16,0,`
      col+=mix(h,vec3(.45,.7,1.),length(q)*.72)*spiral(q*vec2(1.,1.19))*1.28;
      ${i===2?`float ray=q.y-.6*q.x+.17;
        col+=vec3(1.,.067,.14)*(.096+1.9*line(ray,124.)+.5*line(ray,15.)+.67*line(edge,52.));`:""}`);return e.halo(o,1.42,i===2?"vec3(1.,.12,.21)":"h"),e.dust(o,180,51,()=>[(e.rand()-.5)*3.58,(e.rand()-.5)*3.1,0]),o});return(a,i,o,r)=>{s.rotation.set(.34,.81+.04*fe(a*.32),-.09),t.forEach((n,h)=>{const l=h===2?Math.max(0,.64-o)+.34*r:0;n.position.set((h-2)*i*.79,l*1.91,(h-2)*(1.12-.43*r)),n.rotation.z=l*.38})}}const ki=new Map([["constellation_recall",[["Viewing Azimuth","Depth Focus",.58,.46,fi],["Meridian Yaw","Ecliptic Tilt",.44,.64,gi]]],["blink_spotter",[["Curvature Fit","Target Aim",.64,.5,bi],["Intercept X","Intercept Y",.42,.58,yi]]],["radio_triangulation",[["Array Azimuth","Beam Elevation",.62,.48,xi],["Phase Delay A","Phase Delay B",.52,.6,wi]]],["coronagraph_mask",[["Occulter X","Occulter Y",.5,.5,Si],["Null Phase","Disk Tilt",.6,.44,Mi]]],["exposure_stacker",[["Shutter Aperture","Sigma Clip",.66,.52,Pi],["Stack Align","Eject Bad Frame",.54,.22,_i]]]]);function Ci(e,s){return Kt(ki.get(e)?.[s==="b"?0:1],.35)}function Kt(e,s){if(!e)return null;const[t,a,i,o,r]=e,n=ui(),h=r(n);return{root:n.root,cameraPos:[0,s,8.8],cameraLookAt:[0,0,0],fov:40,tuneLabel:t,tuneBLabel:a,update(l){const d=l.tune01-i,c=l.tuneB01-o,p=l.reducedMotion?0:l.t,f=pi(-14*(d*d+c*c));return n.frame(p,d,c,f,1-Xe.smoothstep(l.warmth01,.22,.9)),n.root.rotation.set(-l.pointerY*.05,l.pointerX*.08,0),h(p,d,c,f),f},dispose(){const l=new Set([n.brass,n.obsidian,n.glass]);n.root.traverse(d=>{(d instanceof $||d instanceof me||d instanceof St)&&(l.add(d.geometry),Array.isArray(d.material)?d.material.forEach(c=>l.add(c)):l.add(d.material))}),l.forEach(d=>d.dispose()),n.root.clear()}}}const{attach:Ks,casting:yt,ring:re}=xt,{PI:te,sin:Z,cos:le}=Math,qe=te*2,Ae=(e,s)=>Array.from({length:e},(t,a)=>s(a)),R=(e,s=0,t=0,a=0)=>Ks(e,new J,s,t,a);function Ti(e){const{mesh:s,shader:t,halo:a}=e;let i;function o(h,l,d){const c=s(h,i??=new ce(1,64,40),d);return c.scale.setScalar(l),c}function r(h,l,d=!1){const c=R(h),p=d?"vec3(.39,.73,1.)":"h";return o(c,l,t(`vec3 q=local*5.+time*.13; float s=noise3(q+noise3(q*1.7));
      float cell=cloud(6.*q+2.*s), heat=.61*s+.83*cell+.21*noise3(q*22.);
      vec3 fire=mix(${p}*vec3(.54,.24,.14),${p},smoothstep(.41,.89,heat));
      fire+=vec3(1.,.94,.83)*smoothstep(.82,1.17,heat);
      gl_FragColor=vec4(fire*(.42+.73*sqrt(face))+.52*pow(rim,3.)*${p},1.);`,!0)),s(c,new B(2,2),t(`vec2 q=local.xy;
      float d=length(q),u=atan(q.y,q.x+.00001),e=abs(d-.4);
      float plume=cloud(vec3(q/max(.01,d)*9.,d*5.-time*.31));
      float rays=sq(sin(53.*u+plume*5.))+.5*sq(sin(127.*u));
      gl_FragColor=vec4(${p},(.29+sq(plume)*rays*1.93)*line(e,14.)+.68*line(e,76.));`,!1,"",!0)).scale.setScalar(l*2.5),a(c,1.15+l*7.6,p,"1.46"),c}function n(h,l,d=160){const c=s(h,new B(1,1,d,1),t(`float d=abs(st.y-.5);
      float wake=line(st.x-fract(.23*time),27.);
      gl_FragColor=vec4(h+.32,(.46*exp(-6.*d)+1.7*exp(-28.*d))*(.81+.42*lock+.54*wake));`));c.frustumCulled=!1;const p=c.geometry.attributes.position;return f=>{for(let m=0;m<=d;m++){const{x:g,y:u,z:b}=f(m/d);p.setXYZ(m,g,u+l,b),p.setXYZ(m+d+1,g,u-l,b)}p.needsUpdate=!0}}return{...e,ball:o,star:r,ribbon:n}}function Zs(e,s){const t=R(e.root,0,s?.53:.42);t.rotation.set(-.98,0,s?.14:0,"ZXY");const a=(r,n)=>s?-1.02/Math.hypot(r+.89,n,.43)-.81/Math.hypot(r-1.17,n,.38):-1.32/Math.hypot(r,n,.48),i=new B(1,1,192,112),o=i.attributes.position;for(let r=0;r<o.count;r++){const n=o.getX(r),h=o.getY(r),l=.1+4.1*(h+.5),d=s?n*9:l*le(n*qe),c=s?h*6.7:l*Z(n*qe);o.setXYZ(r,d,c,a(d,c))}return i.computeVertexNormals(),e.mesh(t,i,e.shader(`vec2 q=st*vec2(${s?"42.,32.":"72.,24."});
    float grid=max(ruling(q.x),ruling(q.y));
    float fall=1.-smoothstep(3.55,4.52,length(local.xy));
    float wave=line(fract(-local.z*3.-time*.21)-.5,9.);
    float contour=ruling(local.z*8.);
    gl_FragColor=vec4(mix(h,vec3(.32,.54,1.),.43*rim),fall*(.03+.16*rim*rim+.35*grid+.17*contour+.21*wave));`)),{bed:t,potential:a}}function Ai(e){const{bed:s}=Zs(e,!1);e.dial(s,4.12,-.35,320),e.mesh(s,new ce(1,96,48),e.glass).scale.set(1.73,1.73,.42),e.star(s,.31).position.z=-2.35,e.dust(s,2700,76,()=>{const a=e.rand()**2,i=e.rand()*qe;return[a*le(i),a*Z(i),-2.35+e.rand()*a]});const t=Ae(3,()=>e.mesh(s,new B(1,1,256,1),e.shader(`
      float d=abs(st.y-.5), caustic=.5+.5*sin(st.x*25.13274+time*.31);
      float focus=exp(-abs(b)*10.), ray=ruling(st.x*140.);
      float l=exp(-d*(7.+focus*58.))*(.48+focus*1.6)+.26*exp(-d*6.);
      gl_FragColor=vec4(h+.31,(l+.17*ray)*mix(.21+.79*smoothstep(.22,.6,caustic),1.,lock));`,!1,`float t=st.x*6.2831853,r=1.38+p.y*.46+a*.39*cos(3.*t)+b*.47*sin(t*2.);
      p=vec3(r*cos(t),r*sin(t),b*.6*cos(t*3.));`)));return(a,i,o,r)=>t.forEach((n,h)=>{n.rotation.z=a*.053+(h-1)*i*4,n.scale.setScalar(1.36+(h-1)*(.57*(1-r)+.32*o)),n.position.z=(h-1)*(.47*(1-r)+o)})}function Li(e){const s=R(e.root);s.rotation.set(.24,.99,-.17,"ZXY"),e.star(s,.13).position.z=-3.1;const t=Ae(3,i=>{const o=1.16+i*.29,r=R(s);yt(r,e.obsidian,16,o,o+.22,.32,.014,.022,0,!1),yt(r,e.brass,8,o+.02,o+.15,.36,.088,.013,0,!1);for(const h of[-.21,.21])re(r,o,.034,e.brass).position.z=h;e.dial(r,o+.21,.21),e.star(r,.046).position.set(0,o+.2,.22);const n=Ae(50,h=>{const l=Math.min(h,49-h)/24,d=i===1?l*l:1-l*l;return new z(l*o,(h<25?1:-1)*(.034+.29*d))});if(e.mesh(r,new Ge(n,96).rotateX(te/2),e.glass),i===2){const h=n.map(({x:l,y:d},c)=>new z(l,c<25?.45-.07*(l/o)**2:-d+.012));e.mesh(r,new Ge(h,96).rotateX(te/2),e.glass),re(r,o,.024,e.brass).position.z=.38}return r}),a=e.dial(s,.84,3.25,100);return e.mesh(a,new Le(.77,90),e.shader(`
    float r=length(local.xy),d=r-abs(b*1.8);
    gl_FragColor=vec4(h+.19,.13*ruling(8.*r)+line(d,54.)+.43*line(d,9.));`)),e.halo(a,2.71,"h",".1+1.6*lock"),e.mesh(s,new B(1,1,96,4),e.shader(`
    float ray=ruling(st.x*18.), shoulder=line(fract(st.x*18.+.5)-.5,13.);
    gl_FragColor=vec4(h+.21,.035+.086*ruling(st.x*72.)+.93*ray+.39*shoulder);`,!1,`float i=st.y*4., phi=st.x*6.2831853+st.y*a*3., rack=1.84+b*1.25;
    float r=i<.5?0.:i<1.5?.86:i<2.5?1.17:i<3.5?.73:b*1.8;
    p=vec3(r*cos(phi),r*sin(phi),i<.5?-3.1:i>3.5?3.25:(i-2.)*rack);`)),(i,o,r)=>{const n=1.84+r*1.25;t.forEach((h,l)=>{h.position.z=(l-1)*n,h.rotation.z=o*(l-1)*5+i*.05})}}function Qs(e,s,t){e.dust(s,16500,63,a=>{const i=e.rand(),o=t*i,r=e.rand()+e.rand()-1,n=te*(a%2)+6.7*Math.log(1+i*2.4)+r*(a%5?.68:4);return[o*le(n),o*Z(n),(e.rand()-.5)*(.09+.24*(1-i)**4)]}),e.mesh(s,new B(2,2),e.shader(`float r=length(local.xy);
    vec2 q=local.xy/max(.0001,r); float angle=6.7*log(1.+r*2.4);
    float lane=dot(q,vec2(-sin(angle),cos(angle)));
    float gas=noise3(vec3(local.xy*15.,time*.04));
    gl_FragColor=vec4(mix(h,vec3(.44,.55,1.),r),
      (1.-smoothstep(.72,1.,r))*(.36*exp(-19.*lane*lane)*gas+.27*exp(-5.*r)));`)).scale.setScalar(t),e.star(s,t*.087)}function xs(e,s){const{bed:t,potential:a}=s?{bed:R(e.root),potential:()=>0}:Zs(e,!0);if(s){t.rotation.set(-1.06,0,.19,"ZXY"),Qs(e,t,4.05);for(const d of[-2.32,1.94]){const c=R(t,d,-.46,.22);e.dust(c,880,97,()=>Ae(3,()=>.48*(e.rand()+e.rand()-1))),e.ball(c,.51,e.glass)}}else e.star(t,.32).position.set(-.89,0,-2.42),e.star(t,.23,!0).position.set(1.17,0,-2.3);const i=e.star(t,.091),o=e.ribbon(t,.25),r=R(t),n=R(t),h=new V(1,0,0);e.dust(n,485,92,()=>[e.rand(),e.rand()-.5,e.rand()-.5],"mix(accent(),vec3(1.),.53)*(1.-abs(local.x))",`
      float age=fract(position.x+time*1.51);
      p=vec3(-age,position.y*age*.54,position.z*age*.54);`),e.mesh(i,new Mt(.134,.44,8).rotateZ(-te/2),e.brass),e.halo(i,2.87,"h","1.8"),r.rotation.set(.36,-.72,0),e.dial(r,.5,0,50),re(r,.31,.024,e.shader("gl_FragColor=vec4(mix(h,m,lock),1.);")),e.mesh(r,new Le(.39,64),e.glass);const l=new V;return(d,c,p,f)=>{const m=v=>{const y=7.6*(v-.5),x=-1.54+2.95*v+3.5*c*v+(s?0:1.34*Z(qe*v));return l.set(y,x,a(y,x)+.16+(s?1.97:.17)*Z(te*v)+p*v*2.48)},g=(.42+d*(.16+.14*p))%1,u=g-.043*Z(qe*g);o(m),i.position.copy(m(u)),n.position.copy(i.position);const b=m(u+.001).sub(i.position).normalize();n.quaternion.setFromUnitVectors(h,b),i.quaternion.copy(n.quaternion),n.scale.setScalar(.32+1.37*Math.exp(-64*(u-.5)**2)),r.position.set(3.8,1.41,a(3.8,1.41)+.16),r.rotation.z=d*.54,r.scale.setScalar(1+f*.14)}}function ws(e,s){const t=R(e.root,0,s?0:.46),a=e.star(t,s?.79:1.77),i=Ae(2,n=>{const h=2.43+.82*n,l=R(t),d=R(l);if(e.ball(d,1,e.shader(`float band=noise3(local*vec3(4.,4.,19.)+time*.09);
      gl_FragColor=vec4(vec3(.008,.015,.035)+h*(.057*band+.63*pow(rim,4.)),1.);`,!0)),n||(e.mesh(d,new ue(1.21,2.13,144),e.shader(`
      float r=length(local.xy);
      float dust=.41+.28*sin(r*43.)+.14*sin(r*91.);
      if (abs(r-1.74)<.047) discard;
      gl_FragColor=vec4(mix(h,vec3(1.),.29)*dust,1.);`)).rotation.x=.55),s){re(l,h,.033,e.brass),re(l,h-.11,.069,e.glass),e.dial(l,h+.14);for(const c of[-1,1])e.star(l,.051).position.x=c*h}else re(l,h,.009,e.glass);return{radius:h,world:d,track:l,tilt:.17-.32*n,size:n?.68:1,offset:(n?-1:1)*(s?Math.asin(.54/h):.32),period:(h/2.43)**1.5}});if(s){t.scale.setScalar(.85);const n=R(t);n.rotation.set(-.83,.31,-.52),yt(n,e.brass,12,3.55,3.64,.082,.049,.016,0,!1),e.dial(n,3.52);for(const h of[-.54,.54])e.star(t,.043,!0).position.set(h,0,.85)}if(!s){const n=e.plate(e.root,7.76,1.37,.21,`
      col+=h*(.3*line(q.x,95.)+.24*line(q.y-.51,42.));`);n.position.y=-2.18}const o=s?null:e.ribbon(e.root,.124,384),r=new V;return(n,h,l)=>{a.rotation.y=n*.084;const d=.45/(1+.85*h),c=n*d+h*3.5,p=.225+l*.235;i.forEach(({radius:f,world:m,track:g,tilt:u,period:b,offset:v,size:y},x)=>{g.rotation.set(te/2+(s?1.93*l:u),0,x?-.16:.08,"ZXY");const S=c/b+v;m.position.set(f*Z(S),f*le(S),0),m.scale.setScalar(p*y)}),o?.(f=>{let m=0;for(const{radius:g,tilt:u,period:b,offset:v,size:y}of i){const x=(c+(f-.5)*40*d)/b+v;if(le(x)<=0)continue;const S=g*Math.hypot(Z(x),le(x)*Z(u)),w=p*y,k=1-Xe.smoothstep(S,1.77-w,1.77+w),P=y===1?.35*(1-Xe.smoothstep(S,1.77-2*w,1.77+2*w)):0;m+=(k+P)*w*w*(.48+.52*Math.sqrt(Math.max(0,1-(S/1.77)**2)))}return r.set(7.5*(f-.5),-1.83-.89*(1-Math.exp(-8*m)),.25)})}}function Ii(e){const s=R(e.root,0,.32);s.rotation.x=-.72,e.dial(s,3.29);const t=R(s),a=e.star(t,.78),i=e.star(t,.36,!0),o=R(e.root,0,.32,.45);re(t,.11,.018,e.brass),re(o,.18,.023,e.brass);for(const l of[0,te/2])e.mesh(o,new X(.013,.013,.68),e.brass).rotation.z=l;const r=e.mesh(t,new B(1,1,160,80),e.shader(`
    vec3 normalView=unit(cross(dFdx(V),dFdy(V)));
    float edge=1.-min(1.,abs(dot(normalView,unit(V))));
    float filament=pow(.5+.5*cos(st.y*94.24778+st.x*16.-time*2.),6.);
    gl_FragColor=vec4(mix(h,vec3(.32,.68,1.),st.x),.048+.74*edge*edge+.23*filament);`,!1,`float x=p.x*2.,r=sqrt(max(0.,1.-x*x))*(.12+1.62*abs(x))*(1.-x*.32);
    p=vec3(x*2.,r*cos(st.y*6.2831853),r*sin(st.y*6.2831853));`)),n=e.mesh(t,new B(1,1,144,40),e.shader(`
    float x=st.x,u=st.y*6.2831853, wind=5.*u-29.*x+time*4.;
    float knot=pow(.5+.5*cos(wind+sin(11.*x-time)),6.);
    float core=line(x-.51,5.);
    gl_FragColor=vec4(mix(h,vec3(.34,.67,1.),smoothstep(.34,.91,x))+.21,.13+.47*knot+.19*core);`,!1,`float x=st.x,u=st.y*6.2831853, r=.069+.13*sq(2.*x-1.);
    p=vec3(x,r*cos(u)+.25*sin(6.2831853*x)*x,r*sin(u)+.09);`));e.dust(n,1300,53,()=>[e.rand(),e.rand()-.5,e.rand()-.5],"mix(accent(),vec3(.46,.79,1.),local.x)",`
    float x=fract(position.x+time*.38), angle=x*17.+time;
    p=vec3(x,.26*sin(6.2831853*x)*x+.12*cos(angle),.12*sin(angle)+.09);
    p.yz+=.18*position.yz;`);const h=R(t);return h.rotation.x=.27,e.dust(h,2600,57,()=>{const l=e.rand()*qe,d=.41+e.rand()*.39;return[d*le(l),d*Z(l),e.rand()*.08]}),(l,d,c)=>{const p=2.77+d*1.36,f=.61+c*.81,m=-p*f/(1+f),g=p+m;t.position.set(d*.84,c*1.13,0),t.rotation.z=l*.38+.24,n.position.x=m,n.scale.x=p,a.position.x=m,i.position.x=h.position.x=g,h.rotation.z=l*1.34,i.scale.setScalar(Math.cbrt(f/.61)),r.scale.x=p/2.52,r.position.x=m+.58*p}}function Ei(e){const s=R(e.root,0,-1.41);s.rotation.x=-1.39,e.dial(s,3.13,.1,360),yt(s,e.obsidian,12,2.81,3.23,.14,.02,.014,0,!1);for(const o of[2.78,3.23])re(s,o,.038,e.brass);const t=R(e.root,0,1.27),a=R(e.root,0,1.27,.18);e.dial(a,.54,0,60),e.ball(a,.18,e.brass),e.mesh(e.root,new X(.044,.24,2.81),e.brass).position.y=-.1;for(const o of[-.081,.081]){const r=e.mesh(t,new X(.032,.032,6.32),e.brass);r.rotation.z=te/2,r.position.y=o}const i=[-1,1].map(o=>{const r=R(t),n=R(r,0,-1.58);return e.ball(r,.127,e.brass),e.mesh(r,new X(.014,.014,1.58),e.brass).position.y=-.79,e.dial(n,.86,0,90),e.star(n,.49,o>0),re(n,.73,.028,e.brass),e.ball(n,.72,e.glass),re(n,.74,.017,e.brass).rotation.y=.97,{joint:r,pan:n,side:o}});return(o,r,n,h)=>{const d=-.16*((2.22-1.17*r)*(1+.53*n)-(2.22+1.17*r)*(1-.53*n))+.036*(1-h)*Z(o*2);t.rotation.z=d;for(const{joint:c,pan:p,side:f}of i)c.position.x=f*2.22-1.17*r,c.rotation.z=-d,p.scale.setScalar(Math.cbrt(1+.53*f*n)),p.rotation.y=.37*Z(o*.41)}}function Js(e,s,t,a){e.mesh(s,new B(2,2),e.shader(`
    float r=length(local.xy),beat=fract(${a}),d=fract(3.*r-beat+.5)-.5;
    float fade=1.-smoothstep(.21,1.,r);
    gl_FragColor=vec4(mix(h,vec3(.45,.72,1.),${t%2}.0),fade*(.91*line(d,14.)+.17*line(d,3.)));`))}function qi(e){const s=R(e.root);s.rotation.set(-1.04,-.11,-.36,"ZXY"),Qs(e,s,1.74);const t=new V(-3.41,-.36,-3.2);e.star(e.root,.16,!0).position.copy(t);const a=Ae(4,i=>{const o=i*te/2+.46,r=le(o),n=Z(o),h=new V(1.33+1.84*r,1.8*n,2.04),l=new Fa(t,new V(-2,n*(2+i*.46),-2),new V(r*2.68,n*2.84,.71),h),d=l.getLength()/10,c=d*Z(2*i),p=e.star(e.root,.103);p.position.copy(h),e.dial(p,.24,0,30);const f=`.38*time+.53+${(i*.54).toFixed(3)}*a+(${c.toFixed(5)})*b`;return Js(e,R(e.root,h.x,h.y,h.z),i,f),e.mesh(e.root,new Ce(l,128,.074,12),e.shader(`
      float d=abs(st.x-fract(${f}));
      gl_FragColor=vec4(h+.19,.072+.52*pow(face,12.)+.83*exp(-31.*d));`)),e.mesh(e.root,new Ce(l,128,.014,6),e.shader("gl_FragColor=vec4(h+.25,.82);")),{arc:l,image:p,bead:e.star(e.root,.057),skew:c}});return(i,o,r,n)=>{s.rotation.z=-.36+.051*i,a.forEach(({arc:h,bead:l,image:d,skew:c},p)=>{const f=(.38*i+.53+o*p*.54+r*c+2)%1;h.getPointAt(f,l.position),d.scale.setScalar(.81+(.64+n)*f**10)})}}function Bi(e){const s=R(e.root);s.rotation.x=-.44,e.ball(s,.73,e.obsidian);const t=e.mesh(s,new B(1,1,320,64),e.shader(`
    float fold=pow(.5+.5*cos(st.y*119.38+time),8.);
    float edge=exp(-abs(st.y-.5)*67.);
    gl_FragColor=vec4(mix(h,vec3(.38,.57,1.),st.y),.046+.19*fold+edge+.19*pow(abs(cos(st.x*12.566)),28.));`,!1,`float t=st.x*6.2831853,d=p.y*3.141593,r=2.69*cos(d);
    vec2 q=vec2(cos(t),sin(t)); p=vec3(q*q*q*r,sin(d)*1.44);`)),a=Ae(4,i=>{const o=R(s);return Js(e,o,i,`(time*3.1+${i}.0*b*3.6)/6.2831853`),{image:o,light:e.star(o,.133)}});return e.dial(s,3.04,0,300),e.mesh(s,new ce(.92,80,48),e.glass),e.halo(s,4.51,"h",".86+lock"),(i,o,r)=>{t.rotation.z=i*.16+.34,a.forEach(({image:n,light:h},l)=>{const d=t.rotation.z+l*te/2+o*1.58,c=i*3.1+l*r*3.6;n.position.set(2.69*le(d),2.69*Z(d),.49*Z(r*4+l*te)),h.scale.setScalar(.69+1.16*(.5+.5*le(c))**4)})}}function Ri(e){const s=R(e.root),t=R(s),a=R(e.root);s.rotation.z=-.38,t.rotation.z=.47,a.rotation.set(-1.15,0,.34,"ZXY"),e.star(s,.48,!0),e.dial(a,2.96,0,240),re(a,2.69,.031,e.brass);for(const n of[-1,1]){const h=R(t,0,n*.47);e.halo(h,2.13,"mix(h,vec3(1.),.61)","1.29"),re(h,.147,.018,e.glass).rotation.x=te/2}const i=e.star(a,.096),o=e.star(a,.052,!0);e.mesh(a,new ue(.62,2.67,144),e.shader(`
    float r=length(local.xy),q=atan(local.y,local.x);
    float wave=fract(r*2.-time*(.8+.51*b)-a-.74*b);
    gl_FragColor=vec4(h,(.23+.46*sq(cos(q-time*2.12)))*line(wave-.5,14.)+.09*ruling(q*18.));`));const r=e.shader("gl_FragColor=vec4(mix(h,vec3(.24,.56,1.),.42),.11+.42*face*face);");for(const n of[1.32,2.11]){const h=new ft(Ae(65,d=>{const c=.32+(te-.64)*d/64;return new V(n*Z(c)**3,n*Z(c)**2*le(c),0)})),l=new Ce(h,80,.009,5);Ae(12,d=>e.mesh(t,l,r).rotation.y=qe*d/12)}for(const n of[-1,1]){const h=R(t);h.rotation.z=n>0?0:te;for(const l of[.085,.34,.82]){const d=e.mesh(h,new X(l,.042,3.12,72,1,!0),e.shader(`
        float wave=.5+.5*sin(st.y*49.-time*(7.+b*6.));
        float strands=ruling(43.*st.x+st.y*1.6-time*.29);
        float shock=pow(wave,9.);
        gl_FragColor=vec4(mix(vec3(.23,.58,1.),h,st.y),(.14+.44*rim*rim+.28*strands+.46*shock)*(1.-st.y*st.y));`));d.position.y=1.56}}return(n,h,l,d)=>{s.rotation.y=n*2.12+.36,t.rotation.z=.47+h*.64;const c=s.rotation.y+h*qe+l*(1.35*n+1.2);i.position.set(2.72*le(c),2.72*Z(c),0),o.position.set(2.91*le(s.rotation.y),2.91*Z(s.rotation.y),0),i.scale.setScalar(1+.68*d)}}function $i(e){const s=R(e.root,0,-.36);s.scale.setScalar(.88),s.rotation.set(.47,-.16,-.045);const t=e.plate(s,7.53,5.23,0);t.rotation.x=-te/2,t.position.y=-1.31;for(const o of[-1,1]){const r=e.dial(s,.32,0,40);r.position.set(o*3.58,-.37,2.44),e.halo(r,1.42)}const a=e.shader(`float d=1.-st.y;
    vec3 glow=mix(h,vec3(.47,.74,1.),smoothstep(-2.,2.,local.z));
    float crest=exp(-d*91.)+.43*exp(-d*17.);
    float echo=line(d-.14,114.)+.51*line(d-.24,93.);
    glow*=.86+.44*sq(cos(local.z*2.-time*1.7));
    gl_FragColor=vec4(vec3(.012,.029,.048)+glow*(.018+.38*echo+crest*(.83+.41*lock))+.19*crest,1.);`,!0,`float j=float(gl_InstanceID), z=j/47.-.5, x=p.x*7.1;
    float dx=x-3.5*a-6.*b*z-.36*(1.-lock)*sin(time*2.+j*.87);
    float pulse=exp(-sq(dx*2.7))+.37*exp(-sq((dx+.43)*2.1));
    float ripple=noise3(vec3(x*9.,j,time*.74))-.5;
    float height=pulse*(1.39+.34*cos(j*.46-time*2.)+.56*ripple)+.12*ripple+.38*exp(-sq((dx-1.14-.35*b)*3.2));
    p=vec3(x,height+(st.y-1.)*1.94-z*1.29,z*4.86);`),i=Ks(s,new Da(new B(1,1,320,1),a,48));return i.frustumCulled=!1,i.geometry.addEventListener("dispose",()=>i.dispose()),(o,r,n)=>{s.rotation.y=-.16+.23*n,s.rotation.z=.061*r+.031*Z(o*.31)}}const Di=new Map([["lens_focus",[["Caustic angle","Focal plane",.68,.39,Ai],["Ring phase","Focus distance",.37,.72,Li]]],["gravity_slingshot",[["Launch angle","Thrust",.61,.44,e=>xs(e,!1)],["Azimuth","Speed",.42,.69,e=>xs(e,!0)]]],["exoplanet_transit",[["Period","Radius ratio",.69,.55,e=>ws(e,!1)],["Phase","Inclination",.32,.74,e=>ws(e,!0)]]],["binary_mass_scale",[["Orbit radius","Mass ratio",.56,.36,Ii],["Lever arm","Counterweight",.64,.48,Ei]]],["einstein_cross",[["Time delay","Cadence",.43,.73,qi],["Caustic phase","Flash delay",.71,.44,Bi]]],["pulsar_echo",[["Detector phase","Beat rate",.39,.62,Ri],["Phase","Period",.66,.34,$i]]]]);function Fi(e,s){const t=Di.get(e)?.[s==="b"?0:1];if(!t)return null;const[a,i,o,r,n]=t,h=Kt([a,i,o,r,l=>n(Ti(l))],0);return h&&{...h,cameraPos:[0,0,10],fov:37}}const{attach:zi,ring:ea}=xt,{PI:we,sin:ne,cos:Oe}=Math,Ke=we*2,j=(e,s=0,t=0,a=0)=>zi(e,new J,s,t,a),pe="vec3(.21,.72,1.)",Ut="vec3(1.,.073,.17)";function ta(e,s,t){const a=j(s);return e.mesh(a,new ce(t,72,48),e.shader(`
    vec3 q=unit(local)*5.7+time*.12;
    float cell=noise3(q+noise3(q*1.6)),boil=cloud(q*4.6+cell*3.);
    float flux=.56*cell+.79*boil+.2*noise3(q*18.);
    vec3 fire=mix(h*vec3(.66,.27,.15),h,smoothstep(.35,.91,flux));
    fire+=vec3(1.,.92,.8)*smoothstep(.72,1.19,flux);
    gl_FragColor=vec4(fire*(.43+.75*sqrt(face))+.47*pow(rim,2.4)*h,1.);`,!0)),e.halo(a,t*6.8,"h","1.65"),a}function Wi(e){const s=j(e.root,0,-.17);s.rotation.set(-.12,1.14,.12,"ZXY");const t=ta(e,s,1.17);t.position.z=-3.1,e.dial(s,1.69,-3.1,130);const a=e.shader(`float d=length(local.xy)-1.;
    gl_FragColor=vec4(mix(h,m,lock*.58),.41*line(d,13.)+1.6*line(d,106.));`),i=Array.from({length:6},(o,r)=>{const n=r*1.01-2.12,h=e.dial(s,1.48+r*.082,n,120),l=e.mesh(h,new ue(.65,1.31,128),a);return l.position.z=.08,l});return e.dust(s,2100,57,()=>{const o=e.rand()*6.2-3.1,r=e.rand()*Ke,n=.61+e.rand()*.67;return[n*Oe(r),n*ne(r),o]},"accent()*(.19+.78*sq(cos(.5*(time*(2.6+a*3.)-(local.z+3.1)*(1.26+b)))))"),(o,r,n)=>{const h=o*(2.6+r*3);t.scale.setScalar(1+.124*Oe(h)),i.forEach((l,d)=>{const c=.5+.5*Oe(h-(d+1)*(1.26+n));l.scale.setScalar(.68+d*.061+.51*c)})}}function Oi(e){const s=j(e.root,0,.078),t=h=>Math.log2(1+h*.36)*3.54-2.41,a=h=>1.24*h,i=h=>.58*h,o=h=>-.49*h;for(const h of[-1,1]){const l=c=>new V(a(c),i(c)+h*.56,o(c)-.12),d=new Yt(l(t(0)),l(t(5)));e.mesh(s,new Ce(d,1,.028,10),e.brass)}const r=Array.from({length:6},(h,l)=>{const d=t(l),c=1.04-l*.081,p=e.plate(s,1.68*c,1.94*c,o(d),`
      float r=length(q*vec2(.88,1.)),pulse=fract(time*.46);
      col+=h*(.68*line(r-pulse,26.)*(1.-pulse)+.16*line(r-.57,74.));`);p.position.set(a(d),i(d),o(d)),p.rotation.y=-.37;const f=ta(e,p,c*.19);return e.halo(p,c*2.7,"h","1.2"),e.dial(p,c*.57,0,70),f}),n=e.dial(s,.89,.1,100);return n.rotation.y=-.37,(h,l,d)=>{const c=t(3+l*4.2);n.position.set(a(c),i(c),o(c)+.13),n.scale.setScalar(1+d*.62),r.forEach((p,f)=>p.scale.setScalar(1+.15*ne(h*2.6+f*.94)))}}function Gi(e){const s=j(e.root);s.rotation.set(.16,.91,.17,"ZXY");const t=j(s,0,0,-1.34),a=e.halo(t,4.7,"mix(h,vec3(1.),.36)","1.91"),i="clamp(1.02+a*1.3+.38*sin(time*1.16),.15,1.9)",o=e.mesh(t,new B(1,1,152,52),e.shader(`
    gl_FragColor=vec4(h,(.042+.14*ruling(st.x*40.)+.11*ruling(st.y*14.))*(1.-st.y));`,!1,`
      float D=${i},theta=st.x*6.2831853,r=st.y*sqrt(D*D+6.6*D);
      p=vec3(r*cos(theta),r*sin(theta),(r*r-D*D)/(2.*D));`));return o.frustumCulled=!1,[-.35,.49,1.54,2.55].forEach((r,n)=>{const h=r.toFixed(2),l=e.mesh(t,new B(5.5,5.5,40,40),e.shader(`
      float D=${i},r=length(local.xy),d=length(local)-local.z-D;
      float w=cloud(local*2.6+2.3),grain=noise3(local*32.);
      float env=1.-smoothstep(2.27,2.75,r);
      vec3 tint=mix(h,${pe},smoothstep(0.,2.8,local.z)*.81);
      float echo=.68*line(d,8.)+1.64*line(d,67.);
      gl_FragColor=vec4(tint,env*(.094*w+.21*smoothstep(.42,.8,w)+echo*(.26+w*grain*2.)));`,!1,`p.z=${h}+p.y*b*${(n*.27-.38).toFixed(2)};`));l.frustumCulled=!1}),e.dial(t,2.41,-.56,200),(r,n,h,l)=>{a.scale.setScalar(3.2+l*1.5+.18*ne(r*2.32))}}function Ui(e){const s=j(e.root);s.rotation.z=.29;const t=j(s),a=new ce(1,144,104),i=e.shader(`
    vec3 p=local*2.17;
    float w=cloud(p),f=cloud(p*2.43+w*2.4),lane=abs(w+.21*f-.594);
    float filament=exp(-lane*94.)+.31*line(lane-.044,126.);
    float knots=smoothstep(.37,.73,f),heat=.12+filament*(.49+1.39*knots);
    vec3 col=mix(vec3(1.,.18,.066),h,.37+f*.59);
    gl_FragColor=vec4(col,heat*(.19+rim*.88)*(.36+.77*knots));`,!1,`
      float warp=cloud(p*3.+1.42); p*=1.53+warp*1.1;
      p.x*=1.24; p.y*=.87;`);for(let n=0;n<3;n++){const h=e.mesh(t,a,i);h.rotation.y=n*2.13,h.scale.setScalar(1-n*.125)}e.dust(t,5500,66,()=>{const n=Ke*e.rand(),h=2*e.rand()-1,l=Math.sqrt(1-h*h),d=1.48+e.rand()*.76;return[l*d*Oe(n)*1.24,h*d*.87,l*d*ne(n)]},"mix(accent(),vec3(1.,.28,.19),.54)*.6"),e.mesh(s,a,e.shader(`float w=cloud(local*3.+time*.07);
    gl_FragColor=vec4(${pe},face*face*(.09+.81*w*w));`)).scale.set(2.03,1.49,1.65);const o=j(s);o.rotation.set(.46,0,.39);for(let n=1;n<=5;n++){const h=ea(o,.17+n*.092,.016,e.shader(`gl_FragColor=vec4(${pe},.21+.42*rim);`));h.rotation.x=we/2}e.mesh(o,new B(.72,3.8),e.shader(`
    float w=abs(st.x-.5)/(.19+abs(st.y-.5));
    gl_FragColor=vec4(${pe},(.83*line(w,19.)+.34*line(w,5.))*sin(st.y*3.141593));`));const r=e.halo(o,2.8,pe,"2.1");return(n,h,l,d)=>{t.rotation.y=l*2.3+n*.074,t.scale.setScalar(1+h*.46),r.scale.setScalar(2.1+d+.22*ne(n*5.6))}}const sa=`float field=spiral(q*vec2(1.71,2.1))+.81*spiral((q+vec2(.54,-.48))*vec2(3.2,4.1))
  +.75*spiral((q-vec2(.48,-.51))*vec2(3.,4.7))+.67*spiral((q+vec2(.56,.54))*4.)
  +.81*spiral((q-vec2(.56,.48))*4.);
  float speck=hash3(vec3(floor(q*134.),1.));
  field+=.055*cloud(vec3(q*6.,1.))+.57*smoothstep(.991,1.,speck);`;function Vi(e){const s=j(e.root),t=e.dial(s,2.53,0,220);t.rotation.x=-we/2,t.position.y=-1.32,e.mesh(s,new ce(2.46,112,72),e.shader(`
    float mer=ruling(st.x*36.),par=ruling(st.y*18.);
    vec3 col=mix(vec3(.29,.64,1.),h,.32);
    gl_FragColor=vec4(col,.021+.19*(mer+par)+.47*pow(rim,2.7));`));const a=new ce(2.49,48,36,we/2-.53,1.06,we/2-.42,.84),i=[-1,1].map(o=>{const r=e.mesh(s,a,e.shader(`
      vec2 q=2.*st-1.; ${sa}
      float edge=1.-max(abs(q.x),abs(q.y));
      vec3 tint=mix(${o===1?pe:"vec3(1.,.51,.13)"},vec3(1.),lock);
      gl_FragColor=vec4(tint*(.94*field+.68*line(edge,76.)+.24*line(edge-.036,130.)+.052),1.);`));return{side:o,tile:r}});return(o,r,n)=>{s.rotation.set(.16+.058*ne(o*.4),.087*ne(o*.3),-.19),i.forEach(({tile:h,side:l})=>{h.rotation.set(l*n*.73,l*we*r,l*n*.94,"YXZ")})}}function Zt(e,s,t="mix(h,m,lock)",a=.01){const i=j(s),o=new V(0,1,0),r=o.clone();for(const n of[!0,!1]){const h=n?a:a*6;e.mesh(i,new X(h,h,1,8,1,!0).translate(0,.5,0),e.shader(`
      float pulse=line(fract(st.y-time*.43)-.5,23.);
      gl_FragColor=vec4(${t},${n?".49+.5*pulse":"(.047+.074*pulse)*face"});`))}return(n,h)=>{r.subVectors(h,n),i.position.copy(n),i.scale.y=r.length(),i.quaternion.setFromUnitVectors(o,r.normalize())}}function Ni(e){const s=j(e.root,0,.14);s.scale.setScalar(.91);const t=[[0,0],[-.54,.48],[.48,-.51],[-.56,-.54],[.56,.48]],a=[-1,1].map(o=>{const r=o===1?pe:"vec3(1.,.54,.2)",n=e.plate(s,4.1,3.54,o*2.39,`${sa} col+=${r}*field;`);return t.forEach(([h,l])=>e.halo(n,1.09,r,"1.47").position.set(h*2.05,l*1.77,0)),n}),i=t.map(([o,r])=>{const n=new V(o*2.05,r*1.77,0),h=n.clone(),l=h.clone(),d=Zt(e,s);return()=>d(h.copy(n).applyMatrix4(a[0].matrix),l.copy(n).applyMatrix4(a[1].matrix))});return(o,r,n)=>{s.rotation.set(.19,.89+.07*ne(o*.34),-.16),a[1].position.x=r*1.45,a[1].rotation.z=n*1.3,a.forEach(h=>h.updateMatrix()),i.forEach(h=>h())}}function Hi(e){const s=j(e.root,-.35,.09);s.scale.setScalar(.95);const a=[`float w=cloud(vec3(q*3.6,.24));
      float ridge=exp(-sq((q.y+.51*q.x+w-.52)*3.));
      col+=vec3(.39,.55,1.)*ridge*(.15+.94*w*w)+h*.32*line(w-.61,25.);`,`float w=cloud(vec3(q*4.2,3.5));
      col+=vec3(1.,.42,.079)*(.08+.78*w*w)*exp(-sq((q.y-.72*q.x+.8*w-.44)*3.));`,`float w=cloud(vec3(q*5.,1.));
      float jet=abs(q.x+.52*q.y+.061*sin(q.y*8.))/(.086+abs(q.y));
      col+=vec3(.06,1.,.58)*(.9*line(jet,18.)+.83*w*line(jet,2.)+.56*exp(-dot(q,q)*8.));`].map((r,n)=>{const h=e.plate(s,3.74,3.63,(n-1)*1.99,r);if(e.dust(h,350,55,()=>[(e.rand()-.5)*3.66,(e.rand()-.5)*3.58,0]),n===1)for(let l=0;l<9;l++){const d=e.rand()*2.57-1.28;e.halo(h,1+e.rand()*1.08,"vec3(1.,.47,.1)","1.8").position.set(d,d*.65+e.rand()-.5,0)}return n===2&&e.halo(h,2.75,"m","1.65"),h}),i=j(s,0,0,3.54);e.dial(i,1.14,0,120),e.dial(i,1.06,-.22,100),e.mesh(i,new ce(.97,64,32),e.glass).scale.z=.24;const o=e.mesh(i,new Mt(.93,1,64,1,!0).translate(0,.5,0),e.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.059+.16*rim*rim+.25*line(st.y-.96,22.)+.16*ruling(st.x*28.));`));return o.rotation.x=-we/2,(r,n,h)=>{s.rotation.set(.19,.99+.04*ne(r*.3),-.097),i.position.x=h*2.3,o.scale.y=3.54-n*3.6,a.forEach((l,d)=>{l.position.x=(d-1)*n*.77})}}function ji(e){const s=j(e.root);s.rotation.set(.19,0,-.17),s.scale.setScalar(.91);const t=j(s),a=e.shader(`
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
      p.y+=.36*w-.18;`),i=new X(.53,1.1,4.17,128,100,!1);for(let r=0;r<3;r++){const n=e.mesh(t,i,a);n.rotation.y=r*1.93,n.scale.set(1-r*.15,1,1-r*.15)}e.dust(t,4e3,61,()=>{const r=e.rand()*4.25-2.125,n=(1-r*.23)*(.55+.55*e.rand()),h=e.rand()*Ke;return[.22*ne(r*2.3)+n*Oe(h),r,n*ne(h)]},"mix(accent(),mint(),f)*(.38+.6*line(local.y-a*3.2,7.))");for(const r of[-1,1]){const n=e.dial(s,1.62-r*.33,0,150);n.position.y=r*2.21,n.rotation.x=-we/2}const o=j(s);return o.rotation.x=-we/2,e.dial(o,1.91,0,180),e.mesh(o,new Le(1.74,128),e.shader(`
    float r=length(local.xy); gl_FragColor=vec4(mix(h,m,lock),.07+.31*ruling(r*6.)+.73*line(r-1.67,39.));`)),e.halo(s,2.45,"m","1.13+lock").position.set(-.32,0,.72),(r,n)=>{t.rotation.y=r*.12,o.position.y=n*3.2}}function Yi(e){const s=j(e.root);s.rotation.set(.21,-.37,.043);const t=j(s,0,-1.23,0);t.rotation.x=-we/2,e.dial(t,2.77,0,240),ea(t,2.51,.017,e.shader("gl_FragColor=vec4(m,.83);"));const a=j(s);e.halo(a,2.1,"m","1.75"),e.dial(a,.23,0,40);const o=[[-1.42,.85,1.3],[1.36,.74,.38],[-.48,.08,-.63],[1.76,-.22,-1.7],[-1.88,.27,-2.16]].map(([h,l,d],c)=>{const p=e.halo(s,1.61-c*.12,c%2?pe:"h","1.54");p.position.set(h,l,d);const f=Zt(e,s,c%2?pe:"h");return()=>f(a.position,p.position)}),r=e.shader(`float r=length(local.xy);
    gl_FragColor=vec4(mix(h,${pe},.59),.74*line(r-1.,171.)+.14*line(r-1.,30.));`);[-2.16,-.63,1.3].forEach((h,l)=>{const d=j(s,0,.24,h);e.mesh(d,new ue(.9,1.1,144),r).scale.set(2.84-l*.28,1.92-l*.21,1),e.dust(d,370,54,()=>[(e.rand()-.5)*4.34,(e.rand()-.5)*2.59,0])});const n=e.halo(s,2.52,Ut,"1.7");return(h,l,d)=>{const c=l*Ke+h*.58,p=Xe.euclideanModulo(h*.12+d+.38,1);a.position.set(2.51*Oe(c),-1.23,2.51*ne(c)),o.forEach(f=>f()),n.position.set(-2.31+p*4.62,-.54+p*1.83,.48),s.rotation.y=-.37+.22*ne(c)}}function Xi(e){const s=j(e.root);for(let n=0;n<6;n++)e.dial(s,1.43+n*.139,-3.18+n*1.02,120+n*20);const a=[[-.88,.64,1.14,.63],[.89,.52,.32,.49],[-.74,-.62,-.79,.38],[.73,-.69,-1.78,.31]].map(([n,h,l,d],c)=>{const p=j(s,n,h,l),f=c%2?pe:"h",m=(b,v)=>v.set(Oe(b)*d,ne(b*2)*d*.59,0),g=new ft(Array.from({length:96},(b,v)=>m(v*Ke/96,new V)),!0);for(const b of[!0,!1])e.mesh(p,new Ce(g,128,b?.012:.049,6,!0),e.shader(`
        gl_FragColor=vec4(${f},${b?".65":".09*face"});`));const u=e.halo(p,1.85-c*.18,f,"1.86");return b=>m(b,u.position)}),i=new V(-1.59,-1.13,.91),o=new V(1.69,1.21,-1.43);Zt(e,s,Ut,.014)(i,o);const r=e.halo(s,1.95,Ut,"1.8");return(n,h,l)=>{s.rotation.set(.081,.24+l*.64,.052),a.forEach(d=>d(n*1.16+h*Ke)),r.position.lerpVectors(i,o,Xe.euclideanModulo(n*.16+l+.17,1))}}const Ki=new Map([["cepheid_ladder",[["Pulse Period","Dust Extinction",.56,.48,Wi],["Distance Rung","Leavitt Scale",.62,.44,Oi]]],["supernova_echoes",[["Time Rewind","Dust Tilt",.72,.5,Gi],["Collapse Time","Filament Yaw",.68,.46,Ui]]],["horizon_seam_stitcher",[["Seam Shift","Parity Angle",.5,.5,Vi],["Tile Align","Parity Rotation",.58,.44,Ni]]],["multiband_loupe",[["Focal Depth","Lateral Scan",.52,.5,Hi],["Tomogram Height","Spectral Band",.54,.62,ji]]],["parallax_depth",[["Orbital Phase","Rogue Track",.6,.48,Yi],["Baseline Sweep","Depth Lock",.46,.56,Xi]]]]);function Zi(e,s){return Kt(Ki.get(e)?.[s==="b"?0:1],.3)}const Qi=[di,Fi,Ci,Zi];function Vt(e,s){for(const t of Qi){const a=t(e,s);if(a)return a}return Ji(e,s)}function Ji(e,s){const t=new J,a=e.split("").reduce((c,p)=>c+p.charCodeAt(0),0),i=s==="b"?3:5,o=[],r=[],n=[],h=new Rs(.62,s==="b"?2:0),l=new us({color:s==="b"?16039288:8838399,emissive:s==="b"?7028498:1461368,emissiveIntensity:.75,metalness:.72,roughness:.22,wireframe:s==="c"});o.push(h),r.push(l);const d=new $(h,l);t.add(d);for(let c=0;c<i;c++){const p=new jt(1.15+c*.36,.025,14,96),f=new us({color:c%2===0?15318652:9033471,emissive:c%2===0?3876107:1061455,emissiveIntensity:.45,metalness:.85,roughness:.2});o.push(p),r.push(f);const m=new $(p,f);m.rotation.set((a+c*29)%100*.03,c*.6,0),t.add(m),n.push(m)}return{root:t,cameraPos:[0,1.8,5.4],cameraLookAt:[0,0,0],fov:46,tuneLabel:"Primary Axis",tuneBLabel:"Phase Coupling",update(c){const p=Math.max(0,1-Math.hypot(c.tune01-.65,c.tuneB01-.5)*1.85),f=c.reducedMotion?0:c.t;return d.rotation.y=f*.55+c.tune01*Math.PI*2,d.rotation.x=c.tuneB01*Math.PI,l.emissiveIntensity=.5+p*1.2,n.forEach((m,g)=>{const u=g%2===0?1:-1;m.rotation.y=f*.22*u+c.tune01*Math.PI*(g+1)*.35,m.rotation.x=(1-p)*(.4+g*.25)+c.tuneB01*.5}),p},dispose(){o.forEach(c=>c.dispose()),r.forEach(c=>c.dispose())}}}const en=`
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
`,aa=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,oa=`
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

${en}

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
`,dt=Math.PI*2,qt="varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",Bt=e=>`varying vec3 vN,vV,vW; varying float vH; void main(){ vH=clamp(position.y/${e.toFixed(2)},0.0,1.0); vec4 wp=modelMatrix*vec4(position,1.0); vW=wp.xyz; vec4 mv=viewMatrix*wp; vV=normalize(-mv.xyz); vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*mv; }`;function Ss(e,s,t,a=0){const i=new Oa;return i.moveTo(-e,a),i.lineTo(e,a),i.lineTo(e,t),i.quadraticCurveTo(e,t+(s-t)*.62,0,s),i.quadraticCurveTo(-e,t+(s-t)*.62,-e,t),i.closePath()}function Ms(e,s,t,a,i){const o=new Float32Array(e*3),r=new Float32Array(e),n=new Ee;for(let h=0;h<e;h++){const l=h*2.39996%dt,d=s+h*37%100/100*t;o[h*3]=Math.cos(l)*d,o[h*3+1]=h*53%100/100*i+a,o[h*3+2]=Math.sin(l)*d,r[h]=h*.61803%1}return n.setAttribute("position",new We(o,3)),n.setAttribute("aSeed",new We(r,1)),n}function tn(){const e=[[.52,0],[.44,1],[.35,2.4],[.31,3.6],[.35,4.3],[.24,4.75],[.27,5.15],[.18,5.55],[.06,5.82],[0,5.95]].map(([a,i])=>new z(a,i)),s=new Ge(e,30),t=s.attributes.position;for(let a=0;a<t.count;a++){const i=t.getX(a),o=t.getY(a),r=t.getZ(a),n=1+.055*Math.sin(Math.atan2(r,i)*10)*Math.sin(Math.min(1,o/5.95)*Math.PI);t.setXYZ(a,i*n,o,r*n)}return s.computeVertexNormals(),s}function sn(e){const s={uTime:{value:0},uWarmth:{value:.85}},t=new J,a=new J,i=[],o=[],r=[],n=new Ge([[0,0],[.58,.25],[.48,5.2],[.32,7.6],[0,8.8]].map(([w,k])=>new z(w,k)),6).toNonIndexed();n.computeVertexNormals();const h=new U({transparent:!0,depthWrite:!1,side:oe,uniforms:s,vertexShader:Bt(8.8),fragmentShader:`precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uTime,uWarmth; void main(){
      vec3 n=normalize(vN),v=normalize(vV); float fres=pow(1.0-abs(dot(n,v)),2.2), fac=max(0.0,dot(n,normalize(vec3(0.42,0.68,0.56))));
      float vein=exp(-abs(sin(vH*14.0+vW.x*0.45-uTime*0.35))*18.0)*0.42;
      vec3 body=mix(vec3(0.05,0.18,0.27),vec3(0.04,0.30,0.20),uWarmth), rim=mix(vec3(0.36,0.86,0.96),vec3(0.20,0.92,0.62),uWarmth), acc=mix(vec3(0.82,0.92,1.0),vec3(1.0,0.80,0.34),uWarmth);
      gl_FragColor=vec4(body+rim*(fres*0.85+fac*0.32)+acc*(vein+smoothstep(0.76,1.0,vH)*0.36),smoothstep(0.0,0.18,vH)*(0.46+fres*0.44)); }`});for(let w=0;w<12;w++){const k=w/12*dt+.14,P=10.5+w%3*.95,C=Math.cos(k)*P,_=Math.sin(k)*P,T=.92+w%4*.08,A=-4.5+w%3*.35,L=new $(n,h);L.position.set(C,A,_),L.scale.set(T,T*1.06,T),L.rotation.order="YXZ",L.rotation.set(.11+w%2*.05,Math.atan2(-C,-_),(w%2===0?1:-1)*.12),t.add(L),i.push({mesh:L,baseY:A,phase:w*.57})}const l=new ue(.93,1,96),d=new U({transparent:!0,depthWrite:!1,blending:ee,side:oe,uniforms:s,vertexShader:qt,fragmentShader:`precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float r=length(vP),a=atan(vP.y,vP.x),u=clamp((r-0.93)/0.07,0.0,1.0), bez=exp(-abs(u-0.08)*32.0)+exp(-abs(u-0.92)*32.0)+exp(-abs(u-0.5)*44.0)*0.45;
      float maj=pow(max(0.0,cos(a*12.0)),28.0)*smoothstep(0.12,0.25,u)*smoothstep(0.88,0.75,u), sub=pow(max(0.0,cos(a*60.0)),18.0)*smoothstep(0.45,0.58,u)*smoothstep(0.86,0.78,u)*0.55;
      vec3 col=mix(mix(vec3(0.76,0.88,0.98),vec3(1.0,0.79,0.36),uWarmth),mix(vec3(0.32,0.82,0.95),vec3(0.24,0.90,0.64),uWarmth),(1.0-u)*0.32);
      gl_FragColor=vec4(col*(0.72+0.28*sin(a*8.0+uTime*0.5)),clamp((bez*0.52+maj*0.85+sub)*0.85,0.0,0.92)); }`});for(const[w,k,P,C,_]of[[10.4,-1.75,0,0,.042],[11.6,.45,.18,-.12,-.03]]){const T=new $(l,d);T.scale.set(w,w,1),T.position.y=k,T.rotation.set(-Math.PI*.5+P,C,0),t.add(T),o.push({mesh:T,speed:_})}t.add(new me(Ms(160,7.8,4.8,-4.8,10),new U({transparent:!0,depthWrite:!1,blending:ee,uniforms:s,vertexShader:`attribute float aSeed; uniform float uTime; varying float vSeed,vFade; void main(){
      vSeed=aSeed; vec3 p=position; p.y=mod(p.y+uTime*(0.9+aSeed*0.22)+4.8,10.0)-4.8;
      p.x+=sin(uTime*0.6+aSeed*18.0)*0.28; p.z+=cos(uTime*0.5+aSeed*15.0)*0.28; vFade=smoothstep(-4.8,-3.5,p.y)*smoothstep(5.2,3.8,p.y);
      vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp((24.0+30.0*aSeed)/max(1.0,-mv.z),2.0,14.0); }`,fragmentShader:`precision highp float; varying float vSeed,vFade; uniform float uWarmth; void main(){
      float d=length(gl_PointCoord-0.5), g=exp(-d*d*18.0);
      vec3 w=mix(vec3(1.0,0.82,0.36),vec3(0.48,0.96,0.72),step(0.82,vSeed)*0.65), c=mix(vec3(0.80,0.92,1.0),vec3(0.40,0.88,0.96),step(0.82,vSeed)*0.65);
      gl_FragColor=vec4(mix(c,w,uWarmth),g*vFade*0.88); }`}))),t.visible=!1,e.add(t);const c=Ss(1.62,8.4,5,0),p=Ss(1.24,7.92,4.92,.24);c.holes.push(p);const f=new za(c,{depth:.36,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:14}).translate(0,0,-.18),m=new Wa(p,14),g=new U({transparent:!0,depthWrite:!0,uniforms:s,vertexShader:Bt(8.4),fragmentShader:`precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uWarmth; void main(){
      vec3 n=normalize(vN),v=normalize(vV); float fres=pow(1.0-max(0.0,dot(n,v)),2.4), sp=pow(max(0.0,dot(n,normalize(vec3(0.35,0.72,0.6)))),14.0);
      vec3 obs=mix(vec3(0.02,0.03,0.055),vec3(0.032,0.024,0.038),uWarmth), gilt=mix(vec3(0.56,0.84,1.0),vec3(1.0,0.76,0.34),uWarmth);
      gl_FragColor=vec4(obs+gilt*(fres*0.78+sp*0.45),smoothstep(0.0,0.08,vH)*0.94); }`}),u=new U({transparent:!0,depthWrite:!1,side:oe,uniforms:s,vertexShader:qt,fragmentShader:`precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float nx=abs(vP.x)/1.24, ny=clamp((vP.y-0.24)/7.68,0.0,1.0), top=1.0-pow(max(0.0,(ny-0.609)/0.391),2.4), d=max(0.0,min(top-nx,ny));
      float rim=exp(-d*18.0), echo=exp(-abs(fract(d*7.5-uTime*0.07)-0.5)*26.0)*exp(-d*2.4)*smoothstep(0.02,0.09,d);
      vec3 dep=mix(vec3(0.03,0.06,0.12),vec3(0.06,0.04,0.09),uWarmth)*(0.45+0.55*(0.5+0.5*sin(ny*10.0-uTime*0.6+nx*4.0))), gilt=mix(vec3(0.46,0.86,1.0),vec3(1.0,0.76,0.36),uWarmth);
      gl_FragColor=vec4(dep+gilt*(rim*0.95+echo*0.62),clamp(0.48+rim*0.46+echo*0.36,0.0,0.92)); }`});for(let w=0;w<10;w++){const k=-Math.PI*.5+w/10*dt,P=Math.cos(k)*11,C=Math.sin(k)*11,_=new J,T=new $(m,u);_.position.set(P,-3.6,C),_.rotation.y=Math.atan2(-P,-C),T.position.z=-.06,_.add(new $(f,g),T),a.add(_)}const b=tn(),v=new U({transparent:!0,depthWrite:!1,side:oe,uniforms:s,vertexShader:Bt(5.95),fragmentShader:`precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uTime,uWarmth; void main(){
      float fres=pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.5), hem=smoothstep(0.06,0.38,vH+sin(vW.x*1.4+vW.z*1.1+uTime*0.45)*0.05);
      vec3 core=mix(vec3(0.016,0.024,0.044),vec3(0.032,0.022,0.034),uWarmth), rim=mix(vec3(0.46,0.84,1.0),vec3(1.0,0.74,0.36),uWarmth);
      gl_FragColor=vec4(core+rim*fres*(0.82+smoothstep(0.58,0.96,vH)*0.48),hem*(0.78+fres*0.18)); }`});for(const[w,k]of[0,1,3,5,7,8].entries()){const P=-Math.PI*.5+(k+.5)/10*dt,C=Math.cos(P)*12.6,_=Math.sin(P)*12.6,T=new $(b,v);T.position.set(C,-3.65,_),T.scale.set(.88,1.04,.88),T.rotation.y=Math.atan2(-C,-_),a.add(T),r.push({mesh:T,baseY:-3.65,phase:w*.95})}const y=new $(new ue(7.2,15,64),new U({transparent:!0,depthWrite:!1,side:oe,uniforms:s,vertexShader:qt,fragmentShader:`precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float r=length(vP), fade=smoothstep(7.2,9.8,r)*(1.0-smoothstep(12.2,15.0,r));
      gl_FragColor=vec4(mix(vec3(0.24,0.40,0.62),vec3(0.46,0.34,0.28),uWarmth),fade*(0.12+(0.5+0.5*sin(vP.x*0.65+uTime*0.22+cos(vP.y*0.55-uTime*0.18)))*0.18)); }`}));return y.rotation.x=-Math.PI*.5,y.position.y=-3.52,a.add(y),a.add(new me(Ms(120,8.4,3.8,-2.7,6.4),new U({transparent:!0,depthWrite:!1,blending:ee,uniforms:s,vertexShader:`attribute float aSeed; uniform float uTime; varying float vF; void main(){
      vec3 p=position; p.y+=sin(uTime*(0.45+aSeed*0.3)+aSeed*20.0)*0.34; p.x+=cos(uTime*0.35+aSeed*15.0)*0.18; p.z+=sin(uTime*0.32+aSeed*13.0)*0.18;
      vF=0.68+0.22*sin(uTime*(3.2+aSeed*3.6)+aSeed*37.0)+0.10*sin(uTime*7.3+aSeed*19.0);
      vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp((30.0+26.0*aSeed)*(0.85+0.25*vF)/max(1.0,-mv.z),2.5,16.0); }`,fragmentShader:`precision highp float; varying float vF; uniform float uWarmth; void main(){
      float d=length(gl_PointCoord-0.5), c=exp(-d*d*42.0), h=exp(-d*d*10.0);
      vec3 w=mix(vec3(1.0,0.56,0.16),vec3(1.0,0.92,0.66),c), k=mix(vec3(0.76,0.72,0.58),vec3(0.95,0.94,0.86),c);
      gl_FragColor=vec4(mix(k,w,0.35+0.65*uWarmth),(h*0.62+c*0.55)*vF); }`}))),a.visible=!1,e.add(a),{jadeGroup:t,mirrorGroup:a,update:(w,k)=>{if(s.uTime.value=w,s.uWarmth.value=Math.max(0,Math.min(1,(k-.18)/.72)),t.visible){for(const P of i)P.mesh.position.y=P.baseY+Math.sin(w*.45+P.phase)*.16;for(const P of o)P.mesh.rotation.z=w*P.speed}if(a.visible)for(const P of r)P.mesh.position.y=P.baseY+Math.sin(w*.48+P.phase)*.08},dispose:()=>{const w=new Set,k=new Set;for(const P of[t,a])P.traverse(C=>{(C instanceof $||C instanceof St||C instanceof me)&&(w.add(C.geometry),(Array.isArray(C.material)?C.material:[C.material]).forEach(_=>k.add(_)))}),P.clear(),e.remove(P);w.forEach(P=>P.dispose()),k.forEach(P=>P.dispose()),i.length=o.length=r.length=0}}}const ia=[{id:"space",label:"🌌 Deep Space"},{id:"dome",label:"🏛️ Zeiss Brass Dome"},{id:"dream_sea",label:"🌊 Mirror Dream Sea"},{id:"holo_grid",label:"📐 Celestial RA/Dec Grid"},{id:"spacetime_well",label:"🕸️ Curved Spacetime Web"},{id:"sakura_sanctuary",label:"🌸 Dream Sakura Mist"},{id:"dune_sand_basin",label:"🏜️ Dune Amber Basin"},{id:"dimensional_foil_grid",label:"💠 Dimensional Foil Plane"},{id:"robed_vigil_sanctum",label:"🕯️ Robed Vigil Sanctum"},{id:"arrival_mist_monoliths",label:"🪨 Arrival Alpine Monoliths"},{id:"chrono_jade_sanctum",label:"⏳ Chronos Jade Sanctum"},{id:"mirror_hall_infinity",label:"🪞 Infinite Mirror-Hall"}],$e="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";class an{root=new J;domeGroup=new J;seaMesh;gridGroup=new J;wellMesh;sakuraGroup=new J;duneGroup=new J;foilGroup=new J;vigilGroup=new J;monolithGroup=new J;extra;vigilRobes=[];monolithSlabs=[];inkRings=[];seaUniforms={uTime:{value:0},uWarmth:{value:.85}};domeMat;gridMat;sakuraMat;mode="space";frozenTime=0;constructor(){this.domeMat=new at({color:14264428,transparent:!0,opacity:.24,blending:ee,depthWrite:!1});const s=[],t=11.5;for(let v=0;v<12;v++){const y=v/12*Math.PI*2;for(let x=0;x<24;x++){const S=-.25+x/24*(Math.PI*.5+.25),w=-.25+(x+1)/24*(Math.PI*.5+.25);s.push(Math.cos(S)*Math.cos(y)*t,Math.sin(S)*t-1.5,Math.cos(S)*Math.sin(y)*t,Math.cos(w)*Math.cos(y)*t,Math.sin(w)*t-1.5,Math.cos(w)*Math.sin(y)*t)}}this.domeGroup.add(new st(new Ee().setAttribute("position",new ut(s,3)),this.domeMat));const a=new $(new ue(t*.98,t*1,96),new fs({color:16039288,transparent:!0,opacity:.22,side:oe,blending:ee,depthWrite:!1}));a.rotation.x=Math.PI*.5,a.position.y=-3.4,this.domeGroup.add(a),this.domeGroup.visible=!1,this.root.add(this.domeGroup),this.seaMesh=new $(new B(34,34,1,1),new U({transparent:!0,depthWrite:!1,blending:ee,uniforms:this.seaUniforms,vertexShader:$e,fragmentShader:`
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
        `})),this.seaMesh.rotation.x=-Math.PI*.5,this.seaMesh.position.y=-3.15,this.seaMesh.visible=!1,this.root.add(this.seaMesh),this.gridMat=new at({color:7261183,transparent:!0,opacity:.2,blending:ee,depthWrite:!1}),this.gridGroup.add(new st(new Ga(new ce(10.2,24,14)),this.gridMat)),this.gridGroup.visible=!1,this.root.add(this.gridGroup);const i=new B(26,26,44,44),o=i.attributes.position;for(let v=0;v<o.count;v++){const y=o.getX(v),x=o.getY(v),S=Math.hypot(y,x);o.setZ(v,-4.4/(1+S*S*.14))}i.computeVertexNormals(),this.wellMesh=new $(i,new U({transparent:!0,depthWrite:!1,blending:ee,side:oe,uniforms:this.seaUniforms,vertexShader:"varying vec2 vPos; varying float vDepth; void main(){ vPos = position.xy; vDepth = -position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      `})),this.wellMesh.rotation.x=-Math.PI*.5,this.wellMesh.position.y=-2.35,this.wellMesh.visible=!1,this.root.add(this.wellMesh);const r=360,n=new Float32Array(r*3),h=new Float32Array(r);for(let v=0;v<r;v++){const y=v*2.39996%(Math.PI*2),x=2.6+v*37%100/100*8.4;n[v*3]=Math.cos(y)*x,n[v*3+1]=(v*53%100/100-.5)*9,n[v*3+2]=Math.sin(y)*x-1.2,h[v]=v*.61803%1}const l=new Ee;l.setAttribute("position",new We(n,3)),l.setAttribute("aSeed",new We(h,1)),this.sakuraMat=new U({transparent:!0,depthWrite:!1,blending:ee,uniforms:this.seaUniforms,vertexShader:`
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
      `}),this.sakuraGroup.add(new me(l,this.sakuraMat));const d=new $(new B(30,30),new U({transparent:!0,depthWrite:!1,blending:ee,uniforms:this.seaUniforms,vertexShader:$e,fragmentShader:`precision highp float; varying vec2 vUv; uniform float uWarmth;
          void main(){ float r = length(vUv - 0.5); vec3 col = mix(vec3(0.14, 0.32, 0.64), vec3(0.48, 0.24, 0.56), uWarmth);
          gl_FragColor = vec4(col, (1.0 - smoothstep(0.12, 0.5, r)) * 0.22); }`}));d.position.z=-9.5,this.sakuraGroup.add(d),this.sakuraGroup.visible=!1,this.root.add(this.sakuraGroup);const c=new B(34,34,36,36),p=c.attributes.position;for(let v=0;v<p.count;v++){const y=p.getX(v),x=p.getY(v);p.setZ(v,.55*Math.sin(y*.42+x*.28)+.24*Math.cos(x*.72))}c.computeVertexNormals();const f=new $(c,new U({transparent:!0,depthWrite:!1,blending:ee,uniforms:this.seaUniforms,vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; varying vec2 vP; uniform float uTime; uniform float uWarmth;
        void main() {
          float r = length(vP);
          float rip = 0.5 + 0.5 * sin(vP.x * 2.8 + vP.y * 1.4 - uTime * 0.45 + sin(vP.y * 0.7) * 1.6);
          float crest = pow(rip, 4.5); float fade = 1.0 - smoothstep(3.0, 15.5, r);
          gl_FragColor = vec4(mix(vec3(0.32, 0.62, 0.96), vec3(1.0, 0.60, 0.22), uWarmth), fade * (0.06 + crest * 0.42));
        }
      `}));f.rotation.x=-Math.PI*.5,f.position.y=-3.1,this.duneGroup.add(f);const m=new Ee,g=new Float32Array(280*3);for(let v=0;v<280;v++){const y=v*2.39996%(Math.PI*2),x=2.5+v*41%100/100*9.5;g[v*3]=Math.cos(y)*x,g[v*3+1]=(v*29%100/100-.45)*6.5,g[v*3+2]=Math.sin(y)*x-1}m.setAttribute("position",new We(g,3)),this.duneGroup.add(new me(m,new $s({color:16038254,size:.14,transparent:!0,opacity:.72,blending:ee,depthWrite:!1}))),this.duneGroup.visible=!1,this.root.add(this.duneGroup);const u=new $(new B(30,30),new U({transparent:!0,depthWrite:!1,blending:ee,side:oe,uniforms:this.seaUniforms,vertexShader:$e,fragmentShader:`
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
      `}));u.position.z=-7.8,this.foilGroup.add(u);const b=new $(new ue(4.6,4.66,96),new fs({color:7659775,transparent:!0,opacity:.34,side:oe,blending:ee,depthWrite:!1}));b.position.z=-6.5,this.foilGroup.add(b),this.foilGroup.visible=!1,this.root.add(this.foilGroup),this.buildRobedVigilSanctum(),this.buildArrivalMistMonoliths(),this.extra=sn(this.root)}buildRobedVigilSanctum(){const s=[new z(.64,0),new z(.54,.55),new z(.41,1.35),new z(.34,2.35),new z(.43,3.15),new z(.39,3.52),new z(.23,3.74),new z(.32,4.08),new z(.26,4.38),new z(.11,4.6),new z(0,4.7)],t=new Ge(s,22),a=new U({transparent:!0,depthWrite:!1,side:oe,uniforms:this.seaUniforms,vertexShader:`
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
      `}),i=9.4;for(let n=0;n<10;n++){const h=n/9,l=-Math.PI*(.92-h*.84),d=Math.cos(l)*i,c=Math.sin(l)*i,p=.93+.15*Math.sin(h*Math.PI),f=new $(t,a),m=-3.25;f.position.set(d,m,c),f.scale.set(p*.92,p,p*.92),f.rotation.y=Math.atan2(-d,-c),this.vigilGroup.add(f),this.vigilRobes.push({mesh:f,baseY:m,phase:n*.63})}const o=new $(new Le(13.8,64),new U({transparent:!0,depthWrite:!1,uniforms:this.seaUniforms,vertexShader:$e,fragmentShader:`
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
        `}));o.rotation.x=-Math.PI*.5,o.position.y=-3.32,this.vigilGroup.add(o);const r=new $(new B(19,19),new U({transparent:!0,depthWrite:!1,blending:ee,uniforms:this.seaUniforms,vertexShader:$e,fragmentShader:`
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
        `}));r.position.set(0,.65,-10.8),this.vigilGroup.add(r),this.vigilGroup.visible=!1,this.root.add(this.vigilGroup)}buildArrivalMistMonoliths(){const s=[new z(0,0),new z(.54,.14),new z(.76,.65),new z(.84,2.2),new z(.8,4.6),new z(.7,6.4),new z(.46,7.25),new z(.18,7.55),new z(0,7.64)],t=new Ge(s,20),a=new U({transparent:!0,depthWrite:!0,uniforms:this.seaUniforms,vertexShader:`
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
      `});[[-8.6,-2.5,-5.2,1.02,.42],[-5.8,-2.2,-8.4,1.18,.24],[-2.5,-1.9,-10.2,1.28,.08],[.3,-2.1,-11,1.34,-.04],[3.4,-1.8,-9.8,1.2,-.18],[6.4,-2.3,-7.8,1.1,-.32],[8.9,-2.6,-4.8,.96,-.46]].forEach(([h,l,d,c,p],f)=>{const m=new $(t,a);m.position.set(h,l,d),m.scale.set(1.38*c,c,.36*c),m.rotation.y=p,this.monolithGroup.add(m),this.monolithSlabs.push({mesh:m,baseY:l,phase:f*.92})});const o=new U({transparent:!0,depthWrite:!1,side:oe,uniforms:this.seaUniforms,vertexShader:$e,fragmentShader:`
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
      `});[-3.35,-2.55,-1.75].forEach((h,l)=>{const d=new $(new B(36,36),o);d.rotation.x=-Math.PI*.5,d.position.set((l-1)*1.2,h,-3.5-l*1.4),this.monolithGroup.add(d)});const r=new U({transparent:!0,depthWrite:!1,blending:ee,side:oe,uniforms:this.seaUniforms,vertexShader:$e,fragmentShader:`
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
      `});[[11.4,-5.6,.055,.14,-.1],[13.4,-6.9,-.042,-.11,.16],[15.4,-8.2,.032,.08,.12]].forEach(([h,l,d,c,p])=>{const f=new $(new B(h,h),r);f.position.set(0,.35,l),f.rotation.set(c,p,0),this.monolithGroup.add(f),this.inkRings.push({mesh:f,speed:d,baseTiltX:c,baseTiltY:p})}),this.monolithGroup.visible=!1,this.root.add(this.monolithGroup)}setMode(s){this.mode=s,this.domeGroup.visible=s==="dome",this.seaMesh.visible=s==="dream_sea",this.gridGroup.visible=s==="holo_grid",this.wellMesh.visible=s==="spacetime_well",this.sakuraGroup.visible=s==="sakura_sanctuary",this.duneGroup.visible=s==="dune_sand_basin",this.foilGroup.visible=s==="dimensional_foil_grid",this.vigilGroup.visible=s==="robed_vigil_sanctum",this.monolithGroup.visible=s==="arrival_mist_monoliths",this.extra.jadeGroup.visible=s==="chrono_jade_sanctum",this.extra.mirrorGroup.visible=s==="mirror_hall_infinity"}getMode(){return this.mode}update(s,t,a=!1){const i=a?this.frozenTime:this.frozenTime=s,o=Math.max(0,Math.min(1,(t-.18)/.72));if(this.seaUniforms.uTime.value=i,this.seaUniforms.uWarmth.value=o,this.domeMat.color.setHex(o>.38?14264428:7522549),this.gridMat.color.setHex(o>.38?7261183:9758975),this.domeGroup.visible&&(this.domeGroup.rotation.y=i*.025),this.wellMesh.visible&&(this.wellMesh.rotation.z=i*.04),this.sakuraGroup.visible&&(this.sakuraGroup.rotation.y=i*.03),this.duneGroup.visible&&(this.duneGroup.rotation.y=i*.018),this.foilGroup.visible&&(this.foilGroup.rotation.z=i*.032),this.gridGroup.visible&&(this.gridGroup.rotation.y=i*.03,this.gridGroup.rotation.x=Math.sin(i*.1)*.08),this.vigilGroup.visible)for(const r of this.vigilRobes)r.mesh.position.y=r.baseY+Math.sin(i*.55+r.phase)*.08,r.mesh.rotation.z=Math.sin(i*.35+r.phase)*.014;if(this.monolithGroup.visible){for(const r of this.monolithSlabs)r.mesh.position.y=r.baseY+Math.sin(i*.42+r.phase)*.24;for(const r of this.inkRings)r.mesh.rotation.z=i*r.speed,r.mesh.rotation.x=r.baseTiltX+Math.sin(i*.22+r.speed*10)*.04,r.mesh.rotation.y=r.baseTiltY+Math.cos(i*.18+r.speed*10)*.04}this.extra.update(i,t)}dispose(){this.extra.dispose(),this.root.traverse(s=>{(s instanceof $||s instanceof St||s instanceof me)&&(s.geometry.dispose(),Array.isArray(s.material)?s.material.forEach(t=>t.dispose()):s.material.dispose())}),this.vigilRobes.length=0,this.monolithSlabs.length=0,this.inkRings.length=0,this.root.clear()}}const Je=Math.PI*2,na={wave_shaper:"CHLADNI NODAL LAW · cos(nπx)cos(mπy) − cos(mπx)cos(nπy) = 0",light_dispersion:"CAUCHY DISPERSION · n(λ) = A + B / λ²",spectral_prism:"DOPPLER REDSHIFT · 1 + z = λ_obs / λ_emit",michelson_fringe:"INTERFEROMETRIC PATH · ΔL = m · λ / 2",polarization_filter:"MALUS EXTINCTION · I(θ) = I₀ · cos²(θ)",lens_focus:"EINSTEIN RADIUS · θ_E = √(4GM / c² · D_LS / (D_L D_S))",gravity_slingshot:"VIS-VIVA EQUATION · v² = μ (2/r − 1/a)",exoplanet_transit:"TRANSIT DEPTH · ΔF / F ≈ (R_p / R_★)²",binary_mass_scale:"BARYCENTER BALANCE · M₁ r₁ = M₂ r₂",einstein_cross:"REFSDAL TIME DELAY · Δt = (1 + z_L) / c · D_Δt · Δφ",pulsar_echo:"DIPOLE SPIN-DOWN · P · Ṗ = 8π² B² R⁶ / (3 I c³)",constellation_recall:"CELESTIAL ASTROMETRY · cos θ = sin δ₁ sin δ₂ + cos δ₁ cos δ₂ cos Δα",blink_spotter:"PROPER MOTION · μ² = (μα cos δ)² + μδ²",radio_triangulation:"VLBI FRINGE PHASE · Φ = (2π / λ) · B⃗ · ŝ",coronagraph_mask:"LYOT AIRY NULL · I(θ) = I₀ [2 J₁(x) / x]²",exposure_stacker:"PHOTON STACK SNR · SNR_N = √N · SNR₁ (σ-clipped)",cepheid_ladder:"LEAVITT PERIOD-LUMINOSITY · M_V = −2.81 log₁₀(P) − 1.43",supernova_echoes:"PARABOLIC LIGHT ECHO · ρ² = 2 c t · z + (c t)²",horizon_seam_stitcher:"93-BLY ENCLOSURE PARITY · Ψ(r⃗, t) ≡ Ψ(−r⃗, t + Δτ)",multiband_loupe:"WIEN THERMAL BANDS · λ_max · T = 2.898 × 10⁻³ m·K",parallax_depth:"TRIGONOMETRIC PARALLAX · d (pc) = 1 / p (arcsec)"};function on(e,s,t,a,i){e.save();for(let o=0;o<64;o++){const r=(o*197.3+41)%1e3/1e3*s,n=(o*353.7+89)%1e3/1e3*t,h=.25+.55*(.5+.5*Math.sin(a*(.9+o%5*.35)+o*2.1));e.fillStyle=o%3===0?i>.38?`rgba(255, 224, 178, ${h.toFixed(2)})`:`rgba(182, 232, 255, ${h.toFixed(2)})`:`rgba(210, 228, 255, ${(h*.72).toFixed(2)})`;const l=o%7===0?1.7:1.05;e.beginPath(),e.arc(r,n,l,0,Je),e.fill()}e.restore()}function nn(e,s,t,a,i,o,r,n,h,l,d,c,p){const f=na[o]??"ZEISS OPTICAL PLATE";if(e.save(),e.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(186, 214, 240, 0.72)",e.fillText(f,24,i-84),e.fillStyle=p>.78?"#8be9c0":d,e.fillText(`CALIBRATION LOCK ${Math.round(p*100)}%`,24,i-68),e.restore(),!h||a<640)return;const m=(r*.5+.5)*a,g=(n*.5+.5)*i,u=74,b=2.05;e.save(),e.beginPath(),e.arc(m,g,u,0,Je),e.clip();const v=u*2/b*t,y=u*2/b*t,x=Math.max(0,Math.min(s.width-v,m*t-v*.5)),S=Math.max(0,Math.min(s.height-y,g*t-y*.5));e.drawImage(s,x,S,v,y,m-u,g-u,u*2,u*2);const w=e.createRadialGradient(m-u*.28,g-u*.28,6,m,g,u);w.addColorStop(0,"rgba(255, 255, 255, 0.08)"),w.addColorStop(.78,"rgba(130, 210, 255, 0.04)"),w.addColorStop(1,"rgba(142, 226, 255, 0.24)"),e.fillStyle=w,e.fillRect(m-u,g-u,u*2,u*2),e.strokeStyle="rgba(244, 189, 120, 0.45)",e.lineWidth=.85,e.beginPath(),e.moveTo(m-14,g),e.lineTo(m-4,g),e.moveTo(m+4,g),e.lineTo(m+14,g),e.moveTo(m,g-14),e.lineTo(m,g-4),e.moveTo(m,g+4),e.lineTo(m,g+14),e.stroke(),e.restore(),e.save(),e.strokeStyle=d,e.lineWidth=1.8,e.beginPath(),e.arc(m,g,u,0,Je),e.stroke(),e.strokeStyle=c,e.lineWidth=.8,e.beginPath(),e.arc(m,g,u+6,0,Je),e.stroke();for(let k=0;k<36;k++){const P=k/36*Je+l*.14,C=k%9===0?7:3.5;e.strokeStyle=k%9===0?d:"rgba(154, 218, 250, 0.55)",e.beginPath(),e.moveTo(m+Math.cos(P)*(u+1),g+Math.sin(P)*(u+1)),e.lineTo(m+Math.cos(P)*(u+1+C),g+Math.sin(P)*(u+1+C)),e.stroke()}e.restore()}const pt=Math.PI*2;class rn{constructor(s){this.host=s,this.canvas=document.createElement("canvas"),this.canvas.className="mgs-3d-vector-hud",this.canvas.hidden=!0,this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize()}canvas;ctx;enabled=!1;history=[];setEnabled(s){this.enabled=s,this.canvas.hidden=!s,s&&this.resize()}isEnabled(){return this.enabled}resize(){const s=Math.max(2,this.host.clientWidth||1280),t=Math.max(2,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(s*a),this.canvas.height=Math.round(t*a)}render(s){const t=!!(s.gameplaySnap&&(s.gameplaySnap.active||s.gameplaySnap.burst01>.01)),a=!!(s.tactile&&(s.tactile.shiftTuning||s.tactile.rippleAge01<1));if(!this.enabled&&!t&&!a){this.canvas.hidden||(this.canvas.hidden=!0);return}this.canvas.hidden&&(this.canvas.hidden=!1,this.resize());const i=Math.min(window.devicePixelRatio||1,2),o=this.canvas.width/i,r=this.canvas.height/i,n=this.ctx;if(n.setTransform(i,0,0,i,0,0),n.clearRect(0,0,o,r),!this.enabled){s.gameplaySnap&&Ft(n,o,r,s.gameplaySnap,s.warmth01),s.tactile&&Ps(n,o,r,s.tactile,s.tuneA,s.tuneB,s.warmth01);return}this.history.push(s.lock01),this.history.length>72&&this.history.shift();const h=Math.max(0,Math.min(1,(s.warmth01-.18)/.72)),l=h>.38?"#f4bd78":"#8ee2ff",d=h>.38?"rgba(244, 189, 120, 0.30)":"rgba(142, 226, 255, 0.30)",c="#8be9c0",p=o*.5,f=r*.49,m=Math.min(o,r)*.35;n.save(),n.strokeStyle=d,n.lineWidth=1,n.beginPath(),n.arc(p,f,m,-.55,.55),n.stroke(),n.beginPath(),n.arc(p,f,m,Math.PI-.55,Math.PI+.55),n.stroke();const g=(s.orbitYaw*180/Math.PI%360+360)%360,u=s.orbitPitch*180/Math.PI;for(let C=-8;C<=8;C++){const _=C*.068,T=C%4===0,A=T?10:5;n.strokeStyle=T?l:d,n.beginPath(),n.moveTo(p+Math.cos(_)*(m+2),f+Math.sin(_)*(m+2)),n.lineTo(p+Math.cos(_)*(m+2+A),f+Math.sin(_)*(m+2+A)),n.moveTo(p-Math.cos(_)*(m+2),f+Math.sin(_)*(m+2)),n.lineTo(p-Math.cos(_)*(m+2+A),f+Math.sin(_)*(m+2+A)),n.stroke()}const b=-Math.PI*.5+(s.tuneA-.5)*1.8,v=Math.PI*.5+(s.tuneB-.5)*1.8,y=(C,_,T)=>{const A=p+Math.cos(C)*(m-6),L=f+Math.sin(C)*(m-6),q=p+Math.cos(C)*(m+22),W=f+Math.sin(C)*(m+22);n.strokeStyle=T,n.lineWidth=1.6,n.beginPath(),n.moveTo(A,L),n.lineTo(q,W),n.stroke(),n.fillStyle=T,n.beginPath(),n.arc(q,W,3,0,pt),n.fill(),n.font="600 9.5px ui-monospace, monospace",n.fillText(_,q+(Math.cos(C)>=0?7:-58),W+3)};y(b,`A ${(s.tuneA*100).toFixed(0)}%`,l),y(v,`B ${(s.tuneB*100).toFixed(0)}%`,c);const x=o-210,S=92,w=186,k=54;n.fillStyle="rgba(4, 9, 17, 0.72)",n.fillRect(x,S,w,k),n.strokeStyle=d,n.lineWidth=1,n.strokeRect(x,S,w,k),n.font="600 9px ui-monospace, monospace",n.fillStyle=l,n.fillText(`AZ ${g.toFixed(1)}° · EL ${u.toFixed(1)}°`,x+8,S+13),n.strokeStyle=s.lock01>.8?c:l,n.lineWidth=1.5,n.beginPath(),this.history.forEach((C,_)=>{const T=x+8+_/71*(w-16),A=S+k-8-C*28;_===0?n.moveTo(T,A):n.lineTo(T,A)}),n.stroke();const P=na[s.minigameId]??"ZEISS 3D INSTRUMENT TELEMETRY";n.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="rgba(196, 224, 248, 0.84)",n.fillText(P,24,r-86),n.fillStyle=s.lock01>.82?c:l,n.fillText(`LIVE RESONANCE ${(s.lock01*100).toFixed(1)}% · VECTOR OVERLAY ACTIVE`,24,r-70),n.restore(),s.gameplaySnap&&Ft(n,o,r,s.gameplaySnap,s.warmth01),s.tactile&&Ps(n,o,r,s.tactile,s.tuneA,s.tuneB,s.warmth01)}dispose(){this.canvas.remove()}}function Ps(e,s,t,a,i,o,r){const n=Math.max(0,Math.min(1,(r-.18)/.72)),h=n>.38?"244, 189, 120":"142, 226, 255";if(e.save(),a.rippleAge01<1){const l=1-a.rippleAge01,d=a.rippleX01*s,c=a.rippleY01*t,p=10+a.rippleAge01*48;e.strokeStyle=`rgba(${h}, ${(l*.78).toFixed(2)})`,e.lineWidth=1.6,e.beginPath(),e.arc(d,c,p,0,pt),e.stroke(),e.strokeStyle=`rgba(139, 233, 192, ${(l*.45).toFixed(2)})`,e.lineWidth=1,e.beginPath(),e.arc(d,c,p*.56,0,pt),e.stroke()}if(a.shiftTuning){const l=a.pointerX01*s,d=a.pointerY01*t;e.strokeStyle=`rgba(${h}, 0.72)`,e.lineWidth=1.2,e.beginPath(),e.arc(l,d,24,0,pt),e.moveTo(l-36,d),e.lineTo(l-10,d),e.moveTo(l+10,d),e.lineTo(l+36,d),e.moveTo(l,d-36),e.lineTo(l,d-10),e.moveTo(l,d+10),e.lineTo(l,d+36),e.stroke(),e.font="600 9.5px ui-monospace, monospace",e.fillStyle=n>.38?"#f4bd78":"#8ee2ff",e.fillText(`TUNE A ${Math.round(i*100)}% · B ${Math.round(o*100)}%`,l+30,d-14)}e.restore()}const Rt={zeiss:0,cyanotype:1,infrared:2,prism_chromatic:3,oneiric_dream:4,kaleido_mandala:5,liquid_mercury:6,risograph_gold:7,stained_glass:8,droste_spiral:9,kintsugi_gold:10,phosphor_crt:11,opaline_caustics:12,eclipse_corona:13,soap_iridescence:14,chagall_gouache:15,sophon_circuit:16,spice_mirage:17,dimensional_foil:18,solaris_opal:19,robed_candle_chiaroscuro:20,hyperbolic_escher_tile:21,biolum_mycelium_glow:22,astral_gold_astrolabe:23};class ln{constructor(s,t={}){this.host=s,this.cb=t,this.reducedMotionQuery=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,this.renderer=new Ds({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(263951,1),this.renderer.toneMapping=Fs,this.renderer.toneMappingExposure=1.12,this.host.appendChild(this.renderer.domElement),this.scene=new gt,this.scene.fog=new Ua(263951,.036),this.camera=new zt(46,16/9,.1,160),this.renderTarget=new zs(1280,720,{minFilter:vt,magFilter:vt,format:Va,type:Ws,depthBuffer:!0}),this.postScene=new gt,this.postCam=new Os(-1,1,1,-1,0,1),this.postMat=new U({vertexShader:aa,fragmentShader:oa,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.renderTarget.texture},uResolution:{value:new z(1280,720)},uTime:{value:0},uWarmth:{value:.85},uLock:{value:0},uMode:{value:0},uModeB:{value:0},uBlend:{value:0}}}),this.postQuad=new $(new B(2,2),this.postMat),this.postScene.add(this.postQuad);const a=1400,i=new Float32Array(a*3),o=new Float32Array(a*3);for(let l=0;l<a;l++){const d=24+l*73%58,c=l*2.39996%(Math.PI*2),p=Math.acos(1-2*((l+.5)/a));i[l*3]=d*Math.sin(p)*Math.cos(c),i[l*3+1]=d*Math.cos(p),i[l*3+2]=d*Math.sin(p)*Math.sin(c);const f=l%3===0;o[l*3]=f?1:.72,o[l*3+1]=f?.88:.86,o[l*3+2]=f?.72:1}const r=new Ee;r.setAttribute("position",new We(i,3)),r.setAttribute("color",new We(o,3));const n=new $s({size:.16,vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1,blending:ee});this.starPoints=new me(r,n),this.scene.add(this.starPoints),this.backdrop=new an,this.scene.add(this.backdrop.root),this.vectorHud=new rn(this.host),this.ambientLight=new Gs(7177384,.75),this.keyLight=new Us(16768944,1.85),this.keyLight.position.set(5,7,6),this.rimLight=new Wt(7657727,2.2,28,1.4),this.rimLight.position.set(-5,3,-5),this.fillLight=new Wt(15906155,1.4,24,1.5),this.fillLight.position.set(4,-3,3),this.scene.add(this.ambientLight,this.keyLight,this.rimLight,this.fillLight);const h=this.renderer.domElement;h.style.cursor="grab",this.onResizeBound=()=>this.resize(),this.onPointerDownBound=l=>{this.dragging=!0,this.shiftDrag=l.shiftKey||l.button===2,this.lastPtrX=l.clientX,this.lastPtrY=l.clientY;const d=h.getBoundingClientRect();d.width>0&&d.height>0&&(this.rippleX01=(l.clientX-d.left)/d.width,this.rippleY01=(l.clientY-d.top)/d.height,this.rippleAge01=0),h.style.cursor=this.shiftDrag?"crosshair":"grabbing",h.setPointerCapture?.(l.pointerId)},this.onPointerMoveBound=l=>{const d=h.getBoundingClientRect();if(d.width>0&&d.height>0&&(this.pointerX=(l.clientX-d.left)/d.width*2-1,this.pointerY=(l.clientY-d.top)/d.height*2-1),!this.dragging)return;const c=l.clientX-this.lastPtrX,p=l.clientY-this.lastPtrY;this.lastPtrX=l.clientX,this.lastPtrY=l.clientY,this.shiftDrag||l.shiftKey?this.cb.onDialDrag?.(c*.0028,-p*.0028):(this.orbitYaw-=c*.0065,this.orbitPitch=Math.max(-.95,Math.min(.95,this.orbitPitch+p*.0055)))},this.onPointerUpBound=()=>{this.dragging=!1,this.shiftDrag=!1,h.style.cursor="grab"},this.onWheelBound=l=>{l.preventDefault(),this.zoomScale=Math.max(.55,Math.min(1.85,this.zoomScale*(1+l.deltaY*.001)))},h.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),h.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("resize",this.onResizeBound),this.resize()}renderer;scene;camera;renderTarget;postScene;postCam;postMat;postQuad;starPoints;backdrop;vectorHud;ambientLight;keyLight;rimLight;fillLight;activeRig=null;minigameId="wave_shaper";slot="b";tune01=.38;tuneB01=.54;warmth01=.85;opticalGrade="zeiss";gameplaySnap=null;lastLock=0;pointerX=0;pointerY=0;rippleX01=.5;rippleY01=.5;rippleAge01=1;baseCamPos=new V(0,1.8,5.4);lookAtPos=new V(0,0,0);orbitYaw=0;orbitPitch=0;zoomScale=1;autoOrbit=!1;dragging=!1;shiftDrag=!1;lastPtrX=0;lastPtrY=0;active=!1;disposed=!1;rafId=0;elapsed=0;lastMs=0;reducedMotionQuery;onResizeBound;onPointerDownBound;onPointerMoveBound;onPointerUpBound;onWheelBound;loadConcept(s,t){this.disposeActiveRig(),this.minigameId=s,this.slot=t;const a=Vt(s,t);return this.activeRig=a,this.scene.add(a.root),this.baseCamPos.set(a.cameraPos[0],a.cameraPos[1],a.cameraPos[2]),this.lookAtPos.set(a.cameraLookAt[0],a.cameraLookAt[1],a.cameraLookAt[2]),this.camera.fov=a.fov,this.camera.updateProjectionMatrix(),this.orbitYaw=0,this.orbitPitch=0,this.zoomScale=1,this.elapsed=0,{tuneLabel:a.tuneLabel,tuneBLabel:a.tuneBLabel}}getActiveKey(){return`${this.minigameId}:${this.slot}`}setParams(s,t,a){this.tune01=s,this.tuneB01=t,this.warmth01=a}setOpticalGrade(s){this.opticalGrade=s,this.postMat.uniforms.uMode.value=Rt[s]??0}setOpticalAlchemy(s,t){this.postMat.uniforms.uModeB.value=Rt[s]??0,this.postMat.uniforms.uBlend.value=Math.max(0,Math.min(1,t))}setBackdrop(s){this.backdrop.setMode(s)}setVectorsVisible(s){this.vectorHud.setEnabled(s)}setGameplaySnapshot(s){this.gameplaySnap=s}setAutoOrbit(s){this.autoOrbit=s}setCameraPreset(s){s==="hero"?this.setOrbit(0,0,1):s==="top"?this.setOrbit(.15,-.78,1.08):s==="macro"?this.setOrbit(.32,-.1,.64):s==="side"&&this.setOrbit(1.18,-.12,1.02)}setOrbit(s,t,a=1){this.orbitYaw=s,this.orbitPitch=Math.max(-.95,Math.min(.95,t)),this.zoomScale=Math.max(.55,Math.min(1.85,a))}findLockTarget(){if(!this.activeRig)return[.66,.52];let s=.5,t=.5,a=-1;const i=(o,r)=>this.activeRig.update({t:this.elapsed,tune01:o,tuneB01:r,warmth01:this.warmth01,pointerX:0,pointerY:0,reducedMotion:!0});for(let o=0;o<=10;o++)for(let r=0;r<=10;r++){const n=o/10,h=r/10,l=i(n,h);l>a&&(a=l,s=n,t=h)}for(let o=.05;o>=.008;o*=.45)for(let r=-2;r<=2;r++)for(let n=-2;n<=2;n++){const h=Math.max(0,Math.min(1,s+r*o)),l=Math.max(0,Math.min(1,t+n*o)),d=i(h,l);d>a&&(a=d,s=h,t=l)}return[s,t]}setActive(s){this.disposed||this.active===s||(this.active=s,s?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const s=Math.max(2,this.host.clientWidth||1280),t=Math.max(2,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=s/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(s,t,!1);const i=Math.max(2,Math.round(s*a)),o=Math.max(2,Math.round(t*a));this.renderTarget.setSize(i,o),this.postMat.uniforms.uResolution.value.set(i,o),this.vectorHud.resize()}loop=s=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.06,Math.max(.001,(s-this.lastMs)/1e3));this.lastMs=s;const a=!!this.reducedMotionQuery?.matches;a||(this.elapsed+=t,this.autoOrbit&&!this.dragging&&(this.orbitYaw+=t*.34)),this.rippleAge01<1&&(this.rippleAge01=Math.min(1,this.rippleAge01+t*2.4));const i=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));this.keyLight.color.setRGB(.68+i*.32,.84+i*.04,1-i*.28),this.fillLight.color.setRGB(.42+i*.54,.68+i*.06,.96-i*.52),this.rimLight.color.setRGB(.45+i*.12,.84,1);const o=this.baseCamPos.clone().sub(this.lookAtPos).multiplyScalar(this.zoomScale),r=new Vs().setFromVector3(o);if(r.theta+=this.orbitYaw+(a?0:Math.sin(this.elapsed*.22)*.05),r.phi=Math.max(.18,Math.min(Math.PI-.18,r.phi+this.orbitPitch)),o.setFromSpherical(r),this.camera.position.copy(this.lookAtPos).add(o),this.camera.lookAt(this.lookAtPos),this.starPoints.rotation.y=this.elapsed*.012,this.backdrop.update(this.elapsed,this.warmth01),this.activeRig){const n=this.activeRig.update({t:this.elapsed,tune01:this.tune01,tuneB01:this.tuneB01,warmth01:this.warmth01,pointerX:this.pointerX,pointerY:this.pointerY,reducedMotion:a});this.lastLock=Math.max(0,Math.min(1,n)),this.cb.onLockChange?.(this.lastLock)}this.renderer.setRenderTarget(this.renderTarget),this.renderer.render(this.scene,this.camera),this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uWarmth.value=i,this.postMat.uniforms.uLock.value=this.lastLock,this.postMat.uniforms.uMode.value=Rt[this.opticalGrade]??0,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam),this.vectorHud.render({minigameId:this.minigameId,tuneA:this.tune01,tuneB:this.tuneB01,lock01:this.lastLock,warmth01:this.warmth01,orbitYaw:this.orbitYaw,orbitPitch:this.orbitPitch,elapsed:this.elapsed,gameplaySnap:this.gameplaySnap,tactile:{pointerX01:(this.pointerX+1)*.5,pointerY01:(this.pointerY+1)*.5,shiftTuning:this.dragging&&this.shiftDrag,rippleX01:this.rippleX01,rippleY01:this.rippleY01,rippleAge01:this.rippleAge01}})};disposeActiveRig(){this.activeRig&&(this.scene.remove(this.activeRig.root),this.activeRig.dispose(),this.activeRig=null)}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0,this.disposeActiveRig(),this.vectorHud.dispose(),this.backdrop.dispose(),this.renderTarget.dispose(),this.postQuad.geometry.dispose(),this.postMat.dispose(),this.starPoints.geometry.dispose(),this.starPoints.material.dispose();const s=this.renderer.domElement;s.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),s.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("resize",this.onResizeBound),this.renderer.dispose(),s.remove()}}const G=Math.PI*2;function cn(e,s){const{c:t,cx:a,cy:i,R:o,t:r,u:n,v:h,lock:l,warm:d,accent:c,accentSoft:p,second:f,pointerX:m,pointerY:g}=s;switch(e){case"constellation_recall":{const u=(n-.5)*Math.PI*1.1,b=(h-.5)*o*.34;t.strokeStyle=p;for(let y=1;y<=4;y++)t.beginPath(),t.arc(a,i,y/4*o*1.06,0,G),t.stroke();t.save(),t.translate(a,i),t.rotate(u),t.strokeStyle=c,t.lineWidth=1.6,t.beginPath(),t.arc(0,-o*.18+b*.35,o*.72,0,G),t.stroke();for(let y=0;y<48;y++){const x=y/48*G,S=y%4===0?o*.96:o*1.01;t.strokeStyle=y%4===0?c:p,t.lineWidth=y%4===0?1.3:.7,t.beginPath(),t.moveTo(Math.cos(x)*S,Math.sin(x)*S),t.lineTo(Math.cos(x)*o*1.06,Math.sin(x)*o*1.06),t.stroke()}const v=[[-.58,-.34,"α"],[-.18,-.46,"β"],[.22,-.22,"γ"],[.54,-.4,"δ"],[.42,.24,"ε"],[-.08,.38,"ζ"],[-.48,.16,"η"]];return t.strokeStyle=l>.7?"#8be9c0":f,t.lineWidth=1.3+l*1.2,t.beginPath(),v.forEach(([y,x],S)=>{const w=y*o,k=x*o+b*.25;S===0?t.moveTo(w,k):t.lineTo(w,k)}),t.closePath(),t.stroke(),t.setLineDash([4,4]),t.strokeStyle=p,t.beginPath(),t.moveTo(v[0][0]*o,v[0][1]*o+b*.25),t.lineTo(v[4][0]*o,v[4][1]*o+b*.25),t.moveTo(v[1][0]*o,v[1][1]*o+b*.25),t.lineTo(v[5][0]*o,v[5][1]*o+b*.25),t.stroke(),t.setLineDash([]),v.forEach(([y,x,S],w)=>{const k=y*o,P=x*o+b*.25;t.fillStyle=w%2===0?"#fff6e0":c,t.beginPath(),t.arc(k,P,3.6+l*1.8,0,G),t.fill(),t.font="500 10px ui-monospace, monospace",t.fillStyle=f,t.fillText(S,k+8,P-6)}),t.restore(),!0}case"blink_spotter":{const u=o*2.5,b=o*1.48;t.strokeStyle=p,t.strokeRect(a-u*.5,i-b*.5,u,b);const v=(h-.5)*.95,y=.72+n*.55,x=w=>[a-o*.95+w*o*1.9,i+o*.36-w*o*.48-Math.pow(w-.42,2)*o*(.55+v*.55)];t.setLineDash([5,4]),t.strokeStyle=f,t.lineWidth=1.4,t.beginPath();for(let w=0;w<=60;w++){const[k,P]=x(w/60);w===0?t.moveTo(k,P):t.lineTo(k,P)}return t.stroke(),t.setLineDash([]),["t−3","t−2","t−1","t0","t+1"].forEach((w,k)=>{const P=.1+k*.2*y,[C,_]=x(Math.min(1,P)),T=k===4,A=T?.55+.45*Math.sin(r*4.5):.35+k*.18;t.strokeStyle=T?"#8be9c0":c,t.lineWidth=T?2.2:1.3,t.globalAlpha=A,t.beginPath(),t.arc(C,_,T?15:8+k*1.2,0,G),t.stroke(),T||(t.fillStyle="#fff5e0",t.beginPath(),t.arc(C,_,3.2,0,G),t.fill()),t.globalAlpha=.9,t.font="500 10px ui-monospace, monospace",t.fillStyle=T?"#8be9c0":c,t.fillText(w,C-9,_-16)}),t.globalAlpha=1,!0}case"radio_triangulation":{t.strokeStyle=p;for(let y=1;y<=4;y++)t.beginPath(),t.arc(a,i,y/4*o*1.05,0,G),t.stroke();for(let y=0;y<72;y++){const x=y/72*G,S=y%6===0?11:4.5;t.strokeStyle=y%6===0?c:p,t.beginPath(),t.moveTo(a+Math.cos(x)*o*1.05,i+Math.sin(x)*o*1.05),t.lineTo(a+Math.cos(x)*(o*1.05+S),i+Math.sin(x)*(o*1.05+S)),t.stroke()}const u=a+Math.cos(.7)*o*.28,b=i+Math.sin(.7)*o*.24;return[.2,1.8,3.5,5].forEach((y,x)=>{const S=a+Math.cos(y)*o*1.05,w=i+Math.sin(y)*o*1.05,k=(1-l)*.42*(x%2===0?1:-1)+(n-.66)*.5,P=Math.atan2(b-w,u-S)+k;t.strokeStyle=l>.72?"#8be9c0":c,t.lineWidth=1.9,t.beginPath(),t.moveTo(S,w),t.lineTo(S+Math.cos(P)*o*1.7,w+Math.sin(P)*o*1.7),t.stroke(),t.setLineDash([5,5]),t.strokeStyle=`rgba(255, 118, 128, ${(.12+(1-h)*.48).toFixed(2)})`,t.lineWidth=1.1,t.beginPath(),t.moveTo(S,w),t.lineTo(S+Math.cos(P+.34)*o*1.5,w+Math.sin(P+.34)*o*1.5),t.stroke(),t.setLineDash([]),t.fillStyle="#fff5e0",t.beginPath(),t.arc(S,w,4.5,0,G),t.fill()}),t.strokeStyle="#8be9c0",t.lineWidth=2,t.beginPath(),t.arc(u,b,8+Math.sin(r*4)*2.5,0,G),t.stroke(),!0}case"coronagraph_mask":{const u=Math.max(.28,1.05-l*.62),b=t.createRadialGradient(a,i,o*.14,a,i,o*1.15);b.addColorStop(0,d>.38?`rgba(255, 224, 156, ${(u*.68).toFixed(3)})`:`rgba(154, 228, 255, ${(u*.68).toFixed(3)})`),b.addColorStop(.42,d>.38?`rgba(230, 138, 62, ${(u*.28).toFixed(3)})`:`rgba(68, 148, 226, ${(u*.28).toFixed(3)})`),b.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=b,t.beginPath(),t.arc(a,i,o*1.15,0,G),t.fill();for(let S=1;S<=7;S++)t.strokeStyle=d>.38?`rgba(255, 212, 146, ${(u*(.62-S*.06)).toFixed(3)})`:`rgba(156, 224, 255, ${(u*(.62-S*.06)).toFixed(3)})`,t.lineWidth=S===1?3:1.3,t.beginPath(),t.arc(a,i,S*o*.16,0,G),t.stroke();t.strokeStyle=`rgba(255, 240, 210, ${(u*.55).toFixed(3)})`,t.lineWidth=1.2;for(let S=0;S<4;S++){const w=S*(Math.PI/2)+Math.PI/4;t.beginPath(),t.moveTo(a-Math.cos(w)*o*1.15,i-Math.sin(w)*o*1.15),t.lineTo(a+Math.cos(w)*o*1.15,i+Math.sin(w)*o*1.15),t.stroke()}const v=a+(n-.66)*o*.75+m*18,y=i+(h-.52)*o*.55+g*14;return t.fillStyle="#03050a",t.strokeStyle=c,t.lineWidth=2,t.beginPath(),t.arc(v,y,o*.24,0,G),t.fill(),t.stroke(),[{a:r*.25+.6,d:o*.54,name:"FOM-b"},{a:r*.16+2.8,d:o*.76,name:"FOM-c"},{a:r*.11+4.7,d:o*.94,name:"BELT-1"}].forEach(S=>{const w=a+Math.cos(S.a)*S.d,k=i+Math.sin(S.a)*S.d;t.globalAlpha=.1+l*.9,t.fillStyle="#8be9c0",t.beginPath(),t.arc(w,k,3.6+l*1.5,0,G),t.fill(),t.strokeStyle="#8be9c0",t.lineWidth=1,t.beginPath(),t.arc(w,k,10,0,G),t.stroke(),t.font="500 9.5px ui-monospace, monospace",t.fillText(S.name,w+13,k+3)}),t.globalAlpha=1,!0}case"exposure_stacker":{const u=o*1.68,b=o*1.28,v=a+o*.26-u*.5,y=i-b*.5,x=t.createRadialGradient(v+u*.5,y+b*.5,16,v+u*.5,y+b*.5,u*.65);x.addColorStop(0,d>.38?"rgba(180, 96, 36, 0.26)":"rgba(64, 148, 212, 0.22)"),x.addColorStop(1,"rgba(10, 6, 4, 0.85)"),t.fillStyle=x,t.strokeStyle=c,t.lineWidth=1.6,t.fillRect(v,y,u,b),t.strokeRect(v,y,u,b);const S=v+u*.5,w=y+b*.5;for(let P=0;P<2;P++){t.strokeStyle=P===0?c:f,t.globalAlpha=.2+n*.72,t.lineWidth=2.2,t.beginPath();for(let C=0;C<=50;C++){const _=C/50,T=P*Math.PI+_*3.8+r*.08,A=_*o*.48,L=S+Math.cos(T)*A,q=w+Math.sin(T)*A*.68;C===0?t.moveTo(L,q):t.lineTo(L,q)}t.stroke()}t.globalAlpha=.26,t.strokeStyle="#ffd29a",t.lineWidth=1;for(let P=0;P<4;P++){const C=y+24+P*(b/4)+Math.sin(r*1.4+P)*5;t.beginPath(),t.moveTo(v+8,C),t.quadraticCurveTo(S,C+Math.cos(r+P)*8,v+u-8,C),t.stroke()}t.globalAlpha=1;const k=v-o*.72;for(let P=0;P<4;P++){const C=y+P*(b*.255),_=b*.21,T=P===2,A=T&&h>.46;t.strokeStyle=A?"#ff707c":T?"#ffae64":p,t.lineWidth=A?1.8:1,t.strokeRect(k,C,o*.56,_),T&&(t.strokeStyle=A?"rgba(255, 96, 108, 0.35)":"#ff606c",t.lineWidth=2,t.beginPath(),t.moveTo(k+8,C+_-5),t.lineTo(k+o*.56-8,C+5),t.stroke()),t.font="500 9.5px ui-monospace, monospace",t.fillStyle=A?"#ff8b94":c,t.fillText(A?`SUB-0${P+1} REJECT`:`SUB-0${P+1} STACK`,k+6,C+14)}return!0}case"cepheid_ladder":{const u=.2+n*.36,b=(1-h)*.35,v=r*.06%u/u,y=v<.22?v/.22:Math.exp(-(v-.22)*3.2),x=a-o*1.02,S=o*(.24+y*.14),w=t.createRadialGradient(x,i,4,x,i,S*1.9);w.addColorStop(0,"#fff9e6"),w.addColorStop(.45,c),w.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=w,t.beginPath(),t.arc(x,i,S*1.9,0,G),t.fill(),t.strokeStyle=p,t.beginPath(),t.arc(x,i,o*.44,0,G),t.stroke();const k=o*1.78,P=o*1.18,C=a-o*.38,_=i-P*.5;t.strokeStyle=p,t.strokeRect(C,_,k,P),t.strokeStyle=c,t.lineWidth=2.2,t.beginPath();for(let T=0;T<=150;T++){const A=T/150,L=(A+r*.06)%u/u,q=L<.22?L/.22:Math.exp(-(L-.22)*3.2),W=C+A*k,D=_+P*.68-q*P*.44;T===0?t.moveTo(W,D):t.lineTo(W,D)}t.stroke(),t.setLineDash([4,4]),t.strokeStyle=f,t.lineWidth=1.4,t.beginPath();for(let T=0;T<=150;T++){const A=T/150,L=(A+r*.06)%u/u,q=L<.22?L/.22:Math.exp(-(L-.22)*3.2),W=C+A*k,D=_+P*(.76+b*.14)-q*P*(.36-b*.15);T===0?t.moveTo(W,D):t.lineTo(W,D)}return t.stroke(),t.setLineDash([]),t.font="500 10px ui-monospace, monospace",t.fillStyle=c,t.fillText(`LEAVITT LAW · P = ${(3.4+n*28).toFixed(1)}d · D = ${(7.2+l*.4).toFixed(2)} Mpc`,C+12,_+18),!0}case"supernova_echoes":{const u=Math.max(.06,1.05-n*.96),b=(h-.5)*o*.45;for(let x=0;x<3;x++){const S=o*(.28+x*.26)*u,w=a+(x-1)*b*.35,k=i+(x-1)*14;t.strokeStyle=x===1?c:f,t.lineWidth=x===1?2.4:1.4,t.globalAlpha=.45+l*.5,t.beginPath(),t.ellipse(w,k,S,S*.86,.2*x,0,G),t.stroke(),t.setLineDash([3,5]),t.beginPath(),t.moveTo(a-o*1.1,k+S*.6),t.quadraticCurveTo(w,k-S*1.1,a+o*1.1,k+S*.6),t.stroke(),t.setLineDash([])}const v=Math.max(0,1-u);t.globalAlpha=1;const y=t.createRadialGradient(a,i,2,a,i,24+v*58);return y.addColorStop(0,"#ffffff"),y.addColorStop(.35,c),y.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=y,t.beginPath(),t.arc(a,i,24+v*58,0,G),t.fill(),!0}case"horizon_seam_stitcher":{const u=(n-.66)*o*.9,b=(h-.52)*o*.52,v=(h-.52)*.35,y=[[-.55,-.32,9],[-.14,.22,13],[.28,-.26,11],[.58,.28,8],[.05,-.04,15]];t.setLineDash([6,4]),t.strokeStyle=l>.78?"#ffffff":p,t.lineWidth=l>.78?2:1.1,t.beginPath(),t.moveTo(a,i-o*.95),t.lineTo(a,i+o*.95),t.stroke(),t.setLineDash([]);const x=(S,w,k,P)=>{t.save(),t.translate(a+S,i+w),t.rotate(k),t.strokeStyle=P,t.lineWidth=1.4,t.strokeRect(-o*.92,-o*.62,o*1.84,o*1.24),y.forEach(([C,_,T])=>{t.beginPath(),t.ellipse(C*o,_*o,T*1.35,T*.72,.4,0,G),t.stroke(),t.fillStyle=P,t.beginPath(),t.arc(C*o,_*o,2.5,0,G),t.fill()}),t.restore()};return t.globalCompositeOperation="lighter",x(-u*.5,-b*.5,-v*.5,"#5ad6ff"),x(u*.5,b*.5,v*.5,"#ffb45a"),t.globalCompositeOperation="source-over",!0}case"parallax_depth":{const u=n*G+r*.7,b=h;t.strokeStyle=p,t.beginPath(),t.moveTo(a-o*1.15,i),t.lineTo(a+o*1.15,i),t.moveTo(a,i-o*.85),t.lineTo(a,i+o*.85),t.stroke(),[{x:-.62,y:-.34,amp:.24,label:"12 pc"},{x:.48,y:-.28,amp:.16,label:"28 pc"},{x:-.36,y:.36,amp:.1,label:"64 pc"},{x:.54,y:.34,amp:.05,label:"180 pc"}].forEach((w,k)=>{const P=a+w.x*o,C=i+w.y*o,_=w.amp*o*(.7+b*.6),T=_*.46;t.strokeStyle=k===0?c:f,t.lineWidth=k===0?1.8:1.1,t.beginPath();for(let q=0;q<=48;q++){const W=q/48*G,D=P+Math.cos(W)*_,Ve=C+Math.sin(W*2)*T*.65;q===0?t.moveTo(D,Ve):t.lineTo(D,Ve)}t.stroke();const A=P+Math.cos(u)*_,L=C+Math.sin(u*2)*T*.65;t.fillStyle="#fff5e0",t.beginPath(),t.arc(A,L,3.8,0,G),t.fill(),t.font="500 9.5px ui-monospace, monospace",t.fillStyle=c,t.fillText(w.label,P+_+6,C+3)}),t.setLineDash([5,4]),t.strokeStyle="#ff7280",t.lineWidth=1.6,t.beginPath(),t.moveTo(a-o*.85,i+o*.58),t.lineTo(a+o*.88,i-o*.46),t.stroke(),t.setLineDash([]);const y=(n+r*.08)%1,x=a-o*.85+y*o*1.73,S=i+o*.58-y*o*1.04;return t.fillStyle="#ff7280",t.beginPath(),t.arc(x,S,4.5,0,G),t.fill(),!0}default:return!1}}const E=Math.PI*2;function hn(e,s){const{c:t,cx:a,cy:i,R:o,t:r,u:n,v:h,lock:l,warm:d,accent:c,accentSoft:p,second:f}=s;switch(e){case"wave_shaper":{const m=2+n*5,g=1+h*5;t.strokeStyle=c,t.lineWidth=1.6,t.beginPath(),t.arc(a,i,o,0,E),t.stroke(),t.strokeStyle=p,t.lineWidth=1,t.beginPath(),t.arc(a,i,o*1.09,0,E),t.stroke();for(let u=0;u<72;u++){const b=u/72*E,v=u%6===0?9:4;t.strokeStyle=u%6===0?c:p,t.beginPath(),t.moveTo(a+Math.cos(b)*o*1.02,i+Math.sin(b)*o*1.02),t.lineTo(a+Math.cos(b)*(o*1.02+v),i+Math.sin(b)*(o*1.02+v)),t.stroke()}for(let u=0;u<2800;u++){const b=u*2.39996%E,v=Math.sqrt(u/2800)*o*.96,y=Math.cos(b)*v/o,x=Math.sin(b)*v/o,S=Math.cos(m*Math.PI*y)*Math.cos(g*Math.PI*x)-Math.cos(g*Math.PI*y)*Math.cos(m*Math.PI*x),w=Math.exp(-Math.abs(S)*(4.2+l*9.5));w<.22||(t.fillStyle=w>.65?"#fff3d6":w>.44?c:f,t.globalAlpha=Math.min(1,w*1.15),t.fillRect(a+y*o-1.4,i+x*o-1.4,2.9,2.9))}return t.globalAlpha=1,!0}case"light_dispersion":{const m=a-o*1.25;t.strokeStyle=c,t.lineWidth=3,t.beginPath(),t.moveTo(m,i-o*.55),t.lineTo(m,i-10),t.stroke(),t.beginPath(),t.moveTo(m,i+10),t.lineTo(m,i+o*.55),t.stroke();const g=t.createLinearGradient(m-40,i,a-o*.14,i);g.addColorStop(0,"rgba(255,244,218,0.15)"),g.addColorStop(1,"rgba(255,248,230,0.95)"),t.strokeStyle=g,t.lineWidth=5,t.beginPath(),t.moveTo(m-30,i),t.lineTo(a-o*.12,i),t.stroke();const u=(n-.5)*.68;t.save(),t.translate(a-o*.08,i),t.rotate(u),t.fillStyle="rgba(130, 198, 255, 0.16)",t.strokeStyle="#e8f5ff",t.lineWidth=1.8,t.beginPath(),t.moveTo(0,-o*.38),t.lineTo(o*.36,o*.28),t.lineTo(-o*.36,o*.28),t.closePath(),t.fill(),t.stroke(),t.restore();const b=[{col:"#8d5cff",nm:"380nm"},{col:"#3b8aff",nm:"450nm"},{col:"#34e0d8",nm:"500nm"},{col:"#6ce87a",nm:"540nm"},{col:"#ffd25a",nm:"590nm"},{col:"#ff7e3a",nm:"640nm"},{col:"#ff4252",nm:"710nm"}],v=o*1.32;return t.strokeStyle=p,t.lineWidth=1.2,t.beginPath(),t.arc(a,i,v,-.75,.75),t.stroke(),b.forEach((y,x)=>{const S=(x-3)*(.065+h*.085)+u*.85,w=a+Math.cos(S)*v,k=i+Math.sin(S)*v,P=t.createLinearGradient(a+o*.08,i,w,k);P.addColorStop(0,y.col),P.addColorStop(1,"rgba(0,0,0,0.08)"),t.strokeStyle=P,t.lineWidth=11,t.globalAlpha=.68,t.beginPath(),t.moveTo(a+o*.08,i),t.lineTo(w,k),t.stroke(),t.globalAlpha=.92,t.fillStyle=y.col,t.beginPath(),t.arc(w,k,3.2,0,E),t.fill(),t.font="500 9px ui-monospace, monospace",t.fillText(y.nm,w+8,k+3)}),t.globalAlpha=1,!0}case"spectral_prism":{const m=[{r:o*.36,col:"#78b8ff",label:"He-II 468.6nm"},{r:o*.58,col:"#52e8b4",label:"O-III 500.7nm"},{r:o*.8,col:"#ff6472",label:"H-α 656.3nm"},{r:o*1.02,col:"#ffc966",label:"S-II 671.6nm"}];t.strokeStyle=p;for(let u=0;u<24;u++){const b=u/24*E;t.beginPath(),t.moveTo(a+Math.cos(b)*o*.24,i+Math.sin(b)*o*.24),t.lineTo(a+Math.cos(b)*o*1.12,i+Math.sin(b)*o*1.12),t.stroke()}m.forEach((u,b)=>{const v=Math.abs(n-(b+.5)/4)<.38?.95:.36;t.strokeStyle=u.col,t.globalAlpha=v,t.lineWidth=4+l*3.5;const y=h*E+b*.35;t.beginPath(),t.arc(a,i,u.r,y,y+E*(.64+.3*l)),t.stroke(),t.globalAlpha=.9,t.font="500 10px ui-monospace, monospace",t.fillStyle=u.col,t.fillText(u.label,a+u.r+10,i+(b-1.5)*16)});const g=t.createRadialGradient(a,i,2,a,i,o*.26);return g.addColorStop(0,"#ffffff"),g.addColorStop(.45,f),g.addColorStop(1,"rgba(0,0,0,0)"),t.globalAlpha=1,t.fillStyle=g,t.beginPath(),t.arc(a,i,o*.26,0,E),t.fill(),!0}case"michelson_fringe":{const m=(n-.66)*o*.55,g=(h-.52)*o*.45;for(let u=1;u<=28;u++){const b=u/28*o*1.12;t.strokeStyle=c,t.globalAlpha=.32+.48*l,t.lineWidth=1.25,t.beginPath(),t.arc(a-m,i-g,b,0,E),t.stroke(),t.strokeStyle=f,t.beginPath(),t.arc(a+m,i+g,b,0,E),t.stroke()}if(t.globalAlpha=1,l>.45){const u=t.createRadialGradient(a,i,2,a,i,o*.32*l);u.addColorStop(0,"rgba(255,252,238,0.82)"),u.addColorStop(.45,"rgba(244,189,120,0.34)"),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.beginPath(),t.arc(a,i,o*.32*l,0,E),t.fill()}return!0}case"polarization_filter":{const m=Math.pow(Math.cos((n-.66)*Math.PI),2);t.strokeStyle=p,t.lineWidth=1.4,t.beginPath(),t.arc(a,i,o*1.08,0,E),t.stroke();const g=n*Math.PI;t.strokeStyle=c,t.setLineDash([6,4]),t.beginPath(),t.moveTo(a-Math.cos(g)*o*1.12,i-Math.sin(g)*o*1.12),t.lineTo(a+Math.cos(g)*o*1.12,i+Math.sin(g)*o*1.12),t.stroke(),t.setLineDash([]);for(let u=0;u<20;u++){const b=o*(.14+u*.048),v=Math.max(.18,(1-m)*.65);t.strokeStyle=`hsla(${(u*26+h*220+r*20)%360}, 86%, 66%, ${v.toFixed(3)})`,t.lineWidth=5.5,t.beginPath(),t.ellipse(a,i,b,b*(.62+.28*Math.sin(u*.5+r)),g,0,E),t.stroke()}for(let u=0;u<7;u++){const b=u*.92+.35,v=a+Math.cos(b)*o*(.28+u%3*.24),y=i+Math.sin(b)*o*(.32+(u+1)%2*.26),x=t.createRadialGradient(v,y,1,v,y,16);x.addColorStop(0,`rgba(255,248,225,${(.15+m*.85).toFixed(2)})`),x.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=x,t.beginPath(),t.arc(v,y,16,0,E),t.fill()}return!0}case"lens_focus":{const m=t.createRadialGradient(a,i,o*.15,a,i,o*.95);m.addColorStop(0,d>.38?"rgba(244,189,120,0.22)":"rgba(116,216,255,0.22)"),m.addColorStop(.55,"rgba(139,233,192,0.08)"),m.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=m,t.beginPath(),t.arc(a,i,o*.95,0,E),t.fill();for(let g=1;g<=8;g++){const u=g/8*o*1.12;t.strokeStyle=g===4?"#fff3d6":g%2===0?c:f,t.globalAlpha=.28+l*.62,t.lineWidth=g===4?2.6:1.1,t.beginPath();for(let b=0;b<=E+.05;b+=.07){const v=(1-l)*32*Math.cos(2*b+n*E),y=u+v,x=a+Math.cos(b)*y,S=i+Math.sin(b)*y;b===0?t.moveTo(x,S):t.lineTo(x,S)}t.stroke()}t.globalAlpha=.78,t.strokeStyle=c,t.lineWidth=1.2;for(let g=0;g<28;g++){const u=g/28*E,b=o*.78,v=a+Math.cos(u)*b,y=i+Math.sin(u)*b,x=u+Math.PI*.5+(1-l)*.55*Math.sin(u*2+n*E);t.beginPath(),t.moveTo(v-Math.cos(x)*10,y-Math.sin(x)*10),t.lineTo(v+Math.cos(x)*10,y+Math.sin(x)*10),t.stroke()}return t.globalAlpha=1,!0}case"gravity_slingshot":{const m=t.createRadialGradient(a,i,8,a,i,o*1.05);m.addColorStop(0,d>.38?"rgba(244,175,92,0.34)":"rgba(116,216,255,0.32)"),m.addColorStop(.5,"rgba(72,118,196,0.10)"),m.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=m,t.beginPath(),t.arc(a,i,o*1.05,0,E),t.fill(),t.strokeStyle=p;for(let y=1;y<=5;y++)t.beginPath(),t.arc(a,i,y/5*o,0,E),t.stroke();t.fillStyle="#fff3d6",t.beginPath(),t.arc(a,i,13,0,E),t.fill();const g=y=>[a-o*1.25+y*o*2.5,i+(n-.5)*o*.85-Math.exp(-Math.pow((y-.5)*3.1,2))*(o*(.88-h*.62))];t.strokeStyle=l>.7?"#8be9c0":c,t.lineWidth=2.4,t.beginPath();for(let y=0;y<=84;y++){const[x,S]=g(y/84);y===0?t.moveTo(x,S):t.lineTo(x,S)}t.stroke();const u=r*.24%1,[b,v]=g(u);return t.fillStyle="#ffffff",t.beginPath(),t.arc(b,v,5,0,E),t.fill(),t.strokeStyle="#8be9c0",t.lineWidth=2.6,t.beginPath(),t.arc(a+o*1.08,i-o*.14,18,0,E),t.stroke(),!0}case"exoplanet_transit":{const m=i-o*.66,g=o*.34,u=t.createRadialGradient(a-8,m-8,4,a,m,g);u.addColorStop(0,"#fff7de"),u.addColorStop(.65,d>.38?"#f2a44c":"#7ec8ff"),u.addColorStop(1,d>.38?"#8c3416":"#1b4a78"),t.fillStyle=u,t.beginPath(),t.arc(a,m,g,0,E),t.fill();const b=.22+n*.34,v=.18+h*.52,y=r*.22%1,x=a+(y-.5)*o*2.1,S=6+h*12;t.fillStyle="#04060d",t.strokeStyle=f,t.lineWidth=1.4,t.beginPath(),t.arc(x,m+4,S,0,E),t.fill(),t.stroke();const w=o*2.6,k=o*.88,P=a-w*.5,C=i+o*.02;t.strokeStyle=p,t.strokeRect(P,C,w,k),t.strokeStyle=c,t.lineWidth=2.2,t.beginPath();for(let _=0;_<=180;_++){const T=_/180,A=(T+r*.04)%b/b,L=Math.abs(A-.5)<.12?v*Math.cos((A-.5)/.12*Math.PI*.5):0,q=P+T*w,W=C+k*.22+L*k*.62;_===0?t.moveTo(q,W):t.lineTo(q,W)}return t.stroke(),!0}case"binary_mass_scale":{const m=.35+h*.55,g=a-o*.44*(1-m*.45),u=a+o*.44*(.55+m*.45);for(let y=0;y<5;y++){t.strokeStyle=y===2?f:p,t.lineWidth=y===2?1.5:.9;const x=o*(.28+y*.12),S=o*(.22+y*.11);t.beginPath(),t.ellipse(g,i,x,x*.78,0,0,E),t.stroke(),t.beginPath(),t.ellipse(u,i,S,S*.78,0,0,E),t.stroke()}const b=[[(g+u)*.5,i,"L1"],[a,i-o*.72,"L4"],[a,i+o*.72,"L5"]];t.font="500 9.5px ui-monospace, monospace",b.forEach(([y,x,S])=>{t.strokeStyle="#8be9c0",t.beginPath(),t.arc(y,x,4.5,0,E),t.stroke(),t.fillStyle="#8be9c0",t.fillText(S,y+8,x+3)});const v=(n-h)*.42;return t.save(),t.translate(a,i),t.rotate(v),t.strokeStyle=c,t.lineWidth=3,t.beginPath(),t.moveTo(-o*.95,0),t.lineTo(o*.95,0),t.stroke(),t.fillStyle=c,t.beginPath(),t.arc(-o*(.35+n*.45),0,14+h*10,0,E),t.fill(),t.fillStyle=f,t.beginPath(),t.arc(o*(.35+(1-n)*.45),0,20-h*9,0,E),t.fill(),t.restore(),t.strokeStyle="#fff3d6",t.lineWidth=1.6,t.beginPath(),t.moveTo(a,i+8),t.lineTo(a-16,i+42),t.lineTo(a+16,i+42),t.closePath(),t.stroke(),!0}case"einstein_cross":{const m=a-o*.98;t.strokeStyle=p,t.beginPath(),t.arc(m,i,o*.48,0,E),t.stroke(),t.fillStyle="rgba(244,189,120,0.22)",t.beginPath(),t.arc(m,i,o*.14,0,E),t.fill();const g=[0,.18,.34,.54],u=[0,Math.PI*.5,Math.PI,Math.PI*1.5];return["IMG A · 0.0d","IMG B · +11.4d","IMG C · +18.7d","IMG D · +31.2d"].forEach((v,y)=>{const x=y===0?0:(n-.66)*.4+g[y]*(1-l),S=Math.exp(-Math.pow(((-x-r*.08)*3%1+1)%1-.5,2)*38),w=m+Math.cos(u[y])*o*.38,k=i+Math.sin(u[y])*o*.38;t.fillStyle=y===0?c:f,t.beginPath(),t.arc(w,k,4.5+S*7.5,0,E),t.fill();const P=i-o*.78+y*(o*.52),C=a-o*.28,_=o*1.65;t.strokeStyle=p,t.strokeRect(C,P-20,_,40),t.fillStyle=c,t.font="500 9.5px ui-monospace, monospace",t.fillText(v,C+8,P-6),t.strokeStyle=y===0?c:f,t.lineWidth=1.8,t.beginPath();for(let T=0;T<=90;T++){const A=T/90,L=A-x-r*.05,q=Math.exp(-Math.pow((L*3%1+1)%1-.5,2)*48),W=C+A*_,D=P+11-q*22;T===0?t.moveTo(W,D):t.lineTo(W,D)}t.stroke()}),!0}case"pulsar_echo":{t.strokeStyle=p;for(let g=1;g<=4;g++)t.beginPath(),t.arc(a,i,g/4*o,0,E),t.stroke();const m=(r*(1.2+h*1.6)+n*E)%E;for(let g=0;g<28;g++){const u=m-g*.045;t.strokeStyle=d>.38?`rgba(244,189,120,${(1-g/28)*.52})`:`rgba(116,238,210,${(1-g/28)*.56})`,t.lineWidth=2.2,t.beginPath(),t.moveTo(a,i),t.lineTo(a+Math.cos(u)*o,i+Math.sin(u)*o),t.stroke()}return t.fillStyle="#8be9c0",t.beginPath(),t.arc(a+Math.cos(1.1)*o*.78,i+Math.sin(1.1)*o*.78,8.5,0,E),t.fill(),!0}case"multiband_loupe":{const m=o*(.84+h*.24),g=n*E;return[{bg:"rgba(84, 126, 212, 0.26)",title:"OPTICAL 550nm · DUST"},{bg:"rgba(235, 134, 62, 0.26)",title:"NEAR-IR 2.1µm · PROTOSTARS"},{bg:"rgba(82, 224, 198, 0.24)",title:"X-RAY 4 keV · JET CORE"}].forEach((b,v)=>{const y=g+v*E/3,x=y+E/3;if(t.save(),t.beginPath(),t.moveTo(a,i),t.arc(a,i,m,y,x),t.closePath(),t.fillStyle=b.bg,t.fill(),t.clip(),v===0)for(let w=0;w<6;w++)t.fillStyle="rgba(145, 186, 255, 0.24)",t.beginPath(),t.arc(a+Math.cos(w*1.1)*m*.45,i+Math.sin(w*1.1)*m*.45,m*.28,0,E),t.fill();else if(v===1)for(let w=0;w<14;w++){const k=a+Math.cos(w*2.1)*m*(.2+w%4*.17),P=i+Math.sin(w*2.1)*m*(.2+w%3*.2);t.fillStyle="#ffd27a",t.beginPath(),t.arc(k,P,3.5+w%3,0,E),t.fill()}else t.strokeStyle="#98ffe6",t.lineWidth=5,t.beginPath(),t.moveTo(a-m*.7,i-m*.45),t.lineTo(a+m*.7,i+m*.45),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.arc(a,i,12,0,E),t.fill();t.restore(),t.strokeStyle=c,t.lineWidth=1.6,t.beginPath(),t.moveTo(a,i),t.arc(a,i,m,y,x),t.closePath(),t.stroke();const S=(y+x)*.5;t.fillStyle="#fff6e4",t.font="600 9.5px ui-monospace, monospace",t.textAlign="center",t.fillText(b.title,a+Math.cos(S)*m*.62,i+Math.sin(S)*m*.62)}),t.textAlign="left",!0}default:return!1}}const ht=[{id:"obsidian",label:"Obsidian Darkroom",bg0:"#101522",bg1:"#03050a",grid:"rgba(160, 200, 235, 0.08)",accent:"#f4bd78",second:"#78e6c8"},{id:"palomar",label:"Palomar Prussian",bg0:"#0a2042",bg1:"#030a18",grid:"rgba(130, 212, 255, 0.12)",accent:"#9ae2ff",second:"#e8f6ff"},{id:"parchment",label:"Bronze Folio",bg0:"#1d140c",bg1:"#090604",grid:"rgba(244, 189, 120, 0.11)",accent:"#ffcb80",second:"#e08e52"},{id:"solaris",label:"Solaris Opal",bg0:"#0b1c24",bg1:"#04090f",grid:"rgba(114, 238, 212, 0.11)",accent:"#62f0d4",second:"#e298ff"},{id:"chiaroscuro",label:"Candle Chiaroscuro",bg0:"#1b1116",bg1:"#050307",grid:"rgba(242, 178, 108, 0.09)",accent:"#f6b96d",second:"#d7849c"},{id:"sophon_cyan",label:"Unfolded Circuit",bg0:"#06182c",bg1:"#020710",grid:"rgba(72, 224, 255, 0.14)",accent:"#4ce8ff",second:"#f4c474"}],dn={wave_shaper:{tuneLabel:"Mode Frequency",tuneBLabel:"Phase Symmetry"},light_dispersion:{tuneLabel:"Slit Angle",tuneBLabel:"Dispersion Spread"},spectral_prism:{tuneLabel:"Element Mix",tuneBLabel:"Redshift z"},michelson_fringe:{tuneLabel:"Mirror Arm A",tuneBLabel:"Mirror Arm B"},polarization_filter:{tuneLabel:"Analyzer Angle",tuneBLabel:"Retardation"},lens_focus:{tuneLabel:"Caustic Rotation",tuneBLabel:"Focal Depth"},gravity_slingshot:{tuneLabel:"Launch Azimuth",tuneBLabel:"Periapsis Thrust"},exoplanet_transit:{tuneLabel:"Orbital Period",tuneBLabel:"Planet Radius"},binary_mass_scale:{tuneLabel:"Fulcrum Radius",tuneBLabel:"Companion Mass"},einstein_cross:{tuneLabel:"Delay Offset",tuneBLabel:"Cadence Lock"},pulsar_echo:{tuneLabel:"Sweep Phase",tuneBLabel:"Glitch Rate"},constellation_recall:{tuneLabel:"Rete Rotation",tuneBLabel:"Declination"},blink_spotter:{tuneLabel:"Epoch Cadence",tuneBLabel:"Curvature Fit"},radio_triangulation:{tuneLabel:"Array Bearing",tuneBLabel:"Baseline Null"},coronagraph_mask:{tuneLabel:"Occulter Mask",tuneBLabel:"Apodizer Contrast"},exposure_stacker:{tuneLabel:"Integration",tuneBLabel:"Sigma Clip"},cepheid_ladder:{tuneLabel:"Pulse Period",tuneBLabel:"Dust Extinction"},supernova_echoes:{tuneLabel:"Blast Rewind",tuneBLabel:"Dust Depth"},horizon_seam_stitcher:{tuneLabel:"Tile Shift",tuneBLabel:"Parity Rotation"},multiband_loupe:{tuneLabel:"Sector Angle",tuneBLabel:"Loupe Zoom"},parallax_depth:{tuneLabel:"Orbital Baseline",tuneBLabel:"Depth Stratum"}};function pn(e){return dn[e]??{tuneLabel:"Primary Tune",tuneBLabel:"Secondary Tune"}}class ra{constructor(s,t,a){this.host=s,this.onLockChange=t,this.onDialDrag=a,this.canvas=document.createElement("canvas"),this.canvas.style.cursor="crosshair",this.ctx=this.canvas.getContext("2d"),this.host.appendChild(this.canvas),this.themeBtn=document.createElement("button"),this.themeBtn.type="button",this.themeBtn.className="mgs-choice-btn",this.themeBtn.style.cssText="position:absolute;right:22px;top:94px;z-index:5;font-size:10px;padding:4px 8px",this.themeBtn.textContent=`🎨 Plate: ${ht[0].label}`,this.themeBtn.title="Cycle 6 archival 2D illustration paper/ink themes",this.themeBtn.onclick=()=>{this.themeIdx=(this.themeIdx+1)%ht.length,this.themeBtn.textContent=`🎨 Plate: ${ht[this.themeIdx].label}`},this.host.appendChild(this.themeBtn),this.onResizeBound=()=>this.resize(),this.onDownBound=i=>{const o=this.canvas.getBoundingClientRect();o.width<=0||o.height<=0||(this.dragging=!0,this.lastDragX=i.clientX,this.lastDragY=i.clientY,this.rippleX=(i.clientX-o.left)/o.width,this.rippleY=(i.clientY-o.top)/o.height,this.rippleAge=0,this.canvas.setPointerCapture?.(i.pointerId))},this.onPointerBound=i=>{const o=this.canvas.getBoundingClientRect();if(!(o.width<=0||o.height<=0)&&(this.pointerInside=!0,this.pointerX=(i.clientX-o.left)/o.width*2-1,this.pointerY=(i.clientY-o.top)/o.height*2-1,this.dragging&&this.onDialDrag)){const r=i.clientX-this.lastDragX,n=i.clientY-this.lastDragY;this.lastDragX=i.clientX,this.lastDragY=i.clientY,this.onDialDrag(r*.0026,-n*.0026)}},this.onUpBound=()=>{this.dragging=!1},this.onLeaveBound=()=>{this.pointerInside=!1,this.dragging=!1},this.canvas.addEventListener("pointerdown",this.onDownBound),this.canvas.addEventListener("pointermove",this.onPointerBound),window.addEventListener("pointerup",this.onUpBound),this.canvas.addEventListener("pointerleave",this.onLeaveBound),window.addEventListener("resize",this.onResizeBound),this.resize()}canvas;ctx;minigameId="wave_shaper";tune01=.35;tuneB01=.55;warmth01=.85;gameplaySnap=null;pointerX=0;pointerY=0;pointerInside=!1;dragging=!1;lastDragX=0;lastDragY=0;rippleX=.5;rippleY=.5;rippleAge=1;themeIdx=0;themeBtn;elapsed=0;lastMs=0;rafId=0;active=!1;disposed=!1;onLockChange;onDialDrag;onResizeBound;onDownBound;onPointerBound;onUpBound;onLeaveBound;setInstrument(s){this.minigameId=s}setParams(s,t,a){this.tune01=s,this.tuneB01=t,this.warmth01=a}setGameplaySnapshot(s){this.gameplaySnap=s}setActive(s){this.disposed||this.active===s||(this.active=s,s?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const s=Math.max(1,this.host.clientWidth||1280),t=Math.max(1,this.host.clientHeight||720),a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(s*a),this.canvas.height=Math.round(t*a)}loop=s=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.06,Math.max(.001,(s-this.lastMs)/1e3));this.lastMs=s,this.elapsed+=t;const a=Math.min(window.devicePixelRatio||1,2),i=this.canvas.width/a,o=this.canvas.height/a,r=this.ctx;r.setTransform(a,0,0,a,0,0);const n=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),h=ht[this.themeIdx],l=this.themeIdx===0?n>.38?"#f4bd78":"#8ee2ff":h.accent,d=n>.38?"rgba(244, 189, 120, 0.28)":"rgba(142, 226, 255, 0.28)",c=this.themeIdx===0?n>.38?"#78e6c8":"#b2a8ff":h.second,p=r.createRadialGradient(i*.5,o*.5,20,i*.5,o*.5,Math.max(i,o)*.65);p.addColorStop(0,this.themeIdx===0?n>.38?"#101522":"#091322":h.bg0),p.addColorStop(1,h.bg1),r.fillStyle=p,r.fillRect(0,0,i,o),on(r,i,o,this.elapsed,n),r.strokeStyle=h.grid,r.lineWidth=1;for(let v=80;v<i;v+=80)r.beginPath(),r.moveTo(v,0),r.lineTo(v,o),r.stroke();for(let v=80;v<o;v+=80)r.beginPath(),r.moveTo(0,v),r.lineTo(i,v),r.stroke();this.rippleAge<1&&(this.rippleAge=Math.min(1,this.rippleAge+t*2.4));const f=i*.5,m=o*.5,g=Math.min(i,o)*.33,u=Math.max(0,1-Math.hypot(this.tune01-.66,this.tuneB01-.52)*1.9),b={c:r,cx:f,cy:m,R:g,t:this.elapsed,u:this.tune01,v:this.tuneB01,lock:u,warm:n,accent:l,accentSoft:d,second:c,pointerX:this.pointerX,pointerY:this.pointerY};r.save(),hn(this.minigameId,b)||cn(this.minigameId,b),r.restore(),nn(r,this.canvas,a,i,o,this.minigameId,this.pointerX,this.pointerY,this.pointerInside&&!this.dragging,this.elapsed,l,c,u),this.rippleAge<1&&(r.save(),r.strokeStyle=l,r.globalAlpha=(1-this.rippleAge)*.72,r.lineWidth=1.6,r.beginPath(),r.arc(this.rippleX*i,this.rippleY*o,10+this.rippleAge*44,0,Math.PI*2),r.stroke(),r.restore()),this.gameplaySnap&&Ft(r,i,o,this.gameplaySnap,this.warmth01),this.onLockChange?.(u)};dispose(){this.disposed=!0,this.setActive(!1),this.canvas.removeEventListener("pointerdown",this.onDownBound),this.canvas.removeEventListener("pointermove",this.onPointerBound),window.removeEventListener("pointerup",this.onUpBound),this.canvas.removeEventListener("pointerleave",this.onLeaveBound),window.removeEventListener("resize",this.onResizeBound),this.themeBtn.remove(),this.canvas.remove()}}const De=[{label:"1/6 · Scientific & Optics",modes:[0,1,2,3]},{label:"2/6 · Psychedelic & Sacred",modes:[4,5,8,9]},{label:"3/6 · Artisanal & Phosphor",modes:[6,7,10,11]},{label:"4/6 · Iridescent & Gouache",modes:[12,13,14,15]},{label:"5/6 · Sci-Fi & Dimensional",modes:[16,17,18,19]},{label:"6/6 · Chiaroscuro & Escher",modes:[20,21,22,23]}];class mn{constructor(s,t){this.parent=s,this.cb=t,this.backdrop=document.createElement("aside"),this.backdrop.className="mgs-quad-modal",this.backdrop.hidden=!0,this.backdrop.innerHTML=`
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
    `,this.parent.appendChild(this.backdrop),this.glHost=this.backdrop.querySelector("[data-q-gl-host]"),this.botRowEl=this.backdrop.querySelector("[data-q-bot-row]"),this.lensGridEl=this.backdrop.querySelector("[data-q-lens-ov]"),this.canvas2DHost=this.backdrop.querySelector("[data-q-2d-host]"),this.layoutCardBody=this.backdrop.querySelector("[data-q-layout-body]"),this.titleEl=this.backdrop.querySelector("[data-q-title]"),this.subEl=this.backdrop.querySelector("[data-q-sub]"),this.modeBtn=this.backdrop.querySelector("[data-q-mode]"),this.slotBtn=this.backdrop.querySelector("[data-q-slot]"),this.quartetBtn=this.backdrop.querySelector("[data-q-quartet]"),this.slA=this.backdrop.querySelector("[data-q-sl-a]"),this.slB=this.backdrop.querySelector("[data-q-sl-b]"),this.outA=this.backdrop.querySelector("[data-q-out-a]"),this.outB=this.backdrop.querySelector("[data-q-out-b]"),this.labelB=this.backdrop.querySelector("[data-q-lbl-b]"),this.labelC=this.backdrop.querySelector("[data-q-lbl-c]"),this.labelD=this.backdrop.querySelector("[data-q-lbl-d]"),this.labelA=this.backdrop.querySelector("[data-q-lbl-a]"),this.backdrop.querySelector("[data-q-close]").onclick=()=>this.close(),this.backdrop.querySelector("[data-q-snap]").onclick=()=>this.exportQuadPng(),this.modeBtn.onclick=()=>this.setMode(this.viewMode==="directions"?"lenses":"directions"),this.slotBtn.onclick=()=>{this.lensSlot=this.lensSlot==="b"?"c":"b",this.syncModeUi()},this.quartetBtn.onclick=()=>{this.quartetIdx=(this.quartetIdx+1)%De.length,this.syncModeUi()},this.slA.oninput=()=>{this.tune01=Number(this.slA.value)/100,this.outA.textContent=`${Math.round(this.tune01*100)}%`,this.canvas2D?.setParams(this.tune01,this.tuneB01,this.warmth01)},this.slB.oninput=()=>{this.tuneB01=Number(this.slB.value)/100,this.outB.textContent=`${Math.round(this.tuneB01*100)}%`,this.canvas2D?.setParams(this.tune01,this.tuneB01,this.warmth01)},this.backdrop.querySelectorAll("[data-q-pick]").forEach(a=>{a.onclick=i=>{i.stopPropagation();const o=a.dataset.qPick;this.close(),this.cb.onPickChoice(o)}}),this.backdrop.querySelectorAll("[data-q-open]").forEach(a=>{a.onclick=()=>{const i=a.dataset.qOpen;this.close(),this.cb.onSelectChoice(i)}}),this.backdrop.querySelectorAll("[data-q-lens-slot]").forEach(a=>{a.onclick=()=>{const i=De[this.quartetIdx].modes[Number(a.dataset.qLensSlot)],o=mt[i]?.id,r=this.lensSlot;this.close(),o&&this.cb.onSelectGrade?.(o),this.cb.onSelectChoice(r)}}),this.onResizeBound=()=>this.resize(),window.addEventListener("resize",this.onResizeBound)}backdrop;glHost;botRowEl;lensGridEl;canvas2DHost;layoutCardBody;titleEl;subEl;modeBtn;slotBtn;quartetBtn;slA;slB;outA;outB;labelB;labelC;labelD;labelA;renderer=null;rt=null;postScene=null;postCam=new Os(-1,1,1,-1,0,1);postMat=null;sceneB=null;sceneC=null;camB=new zt(42,16/9,.1,140);camC=new zt(42,16/9,.1,140);rigB=null;rigC=null;canvas2D=null;minigameId="wave_shaper";viewMode="directions";lensSlot="b";quartetIdx=0;warmth01=.85;tune01=.56;tuneB01=.48;open=!1;disposed=!1;rafId=0;elapsed=0;lastMs=0;onResizeBound;isOpen(){return this.open}setMode(s,t){this.viewMode=s,typeof t=="number"&&(this.quartetIdx=(t%De.length+De.length)%De.length),this.syncModeUi(),this.resize()}show(s,t,a="directions"){if(this.disposed)return;this.minigameId=s,this.warmth01=t,this.viewMode=a;const i=xe(s),o=wt.find(r=>r.id===i.choices[1].recommendedShell);this.subEl.textContent=`${i.code} · LIVE 4-UP MATRIX (SHARED 60 FPS WEBGL2 + 20 GPU LENSES)`,this.titleEl.textContent=`${i.title} — All Directions & GPU Lenses`,this.labelB.textContent=i.choices[2].name,this.labelC.textContent=i.choices[3].name,this.labelD.textContent=i.choices[4].name,this.labelA.textContent=i.choices[1].name,this.layoutCardBody.innerHTML=`
      <p><strong>Recommended Live Playable Shell (${o?.badge??"L1"} · ${o?.label??""}):</strong> ${i.choices[1].summary}</p>
      <p style="margin-top:8px;opacity:.85"><strong>Choice 0 (Original):</strong> ${i.choices[0].summary}</p>
      <p style="margin-top:8px;color:#8be9c0;font-family:var(--font-mono);font-size:10.5px">SWITCH TO "✦ 4 GPU LENSES" ABOVE TO COMPARE 4 REAL-TIME SHADERS AT ONCE</p>
    `,this.backdrop.hidden=!1,this.open=!0,this.ensureRenderers(),this.loadRigs(),this.syncModeUi(),this.resize(),this.canvas2D?.setInstrument(s),this.canvas2D?.setParams(this.tune01,this.tuneB01,this.warmth01),this.canvas2D?.setActive(this.viewMode==="directions"),this.lastMs=performance.now(),this.loop(this.lastMs)}close(){this.open&&(this.open=!1,cancelAnimationFrame(this.rafId),this.canvas2D?.setActive(!1),this.disposeRigs(),this.backdrop.hidden=!0,this.cb.onClose())}syncModeUi(){const s=this.viewMode==="lenses";this.backdrop.querySelector("[data-q-grid]").classList.toggle("is-lenses",s),this.botRowEl.hidden=s,this.lensGridEl.hidden=!s,this.backdrop.querySelectorAll("[data-q-dir-ov]").forEach(i=>{i.hidden=s}),this.modeBtn.setAttribute("aria-pressed",String(s)),this.modeBtn.textContent=s?"⊞ 4 Directions":"✦ 4 GPU Lenses",this.slotBtn.hidden=!s,this.slotBtn.textContent=this.lensSlot==="b"?"Model: B (3D I)":"Model: C (3D II)",this.quartetBtn.hidden=!s;const a=De[this.quartetIdx];this.quartetBtn.textContent=`⟳ ${a.label}`,a.modes.forEach((i,o)=>{const r=this.backdrop.querySelector(`[data-q-lens-lbl="${o}"]`);r&&(r.textContent=mt[i]?.label??`Mode ${i}`)}),this.canvas2D?.setActive(this.open&&!s)}ensureRenderers(){this.renderer||(this.renderer=new Ds({antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=Fs,this.renderer.toneMappingExposure=1.12,this.renderer.setScissorTest(!0),this.glHost.prepend(this.renderer.domElement),this.sceneB=this.makeLitScene(),this.sceneC=this.makeLitScene(),this.rt=new zs(640,360,{minFilter:vt,magFilter:vt,type:Ws}),this.postScene=new gt,this.postMat=new U({vertexShader:aa,fragmentShader:oa,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.rt.texture},uResolution:{value:new z(640,360)},uTime:{value:0},uWarmth:{value:.85},uLock:{value:0},uMode:{value:0},uModeB:{value:0},uBlend:{value:0}}}),this.postScene.add(new $(new B(2,2),this.postMat))),this.canvas2D||(this.canvas2D=new ra(this.canvas2DHost))}makeLitScene(){const s=new gt;s.add(new Gs(7375020,.8));const t=new Us(16769202,1.8);t.position.set(5,7,6);const a=new Wt(7657727,2.1,26);return a.position.set(-5,3,-5),s.add(t,a),s}loadRigs(){this.disposeRigs(),this.rigB=Vt(this.minigameId,"b"),this.rigC=Vt(this.minigameId,"c"),this.sceneB?.add(this.rigB.root),this.sceneC?.add(this.rigC.root),this.camB.fov=this.rigB.fov,this.camC.fov=this.rigC.fov}disposeRigs(){this.rigB&&(this.sceneB?.remove(this.rigB.root),this.rigB.dispose(),this.rigB=null),this.rigC&&(this.sceneC?.remove(this.rigC.root),this.rigC.dispose(),this.rigC=null)}resize(){if(!this.open||!this.renderer)return;const s=Math.max(2,this.glHost.clientWidth||1040),t=Math.max(2,this.glHost.clientHeight||380);this.renderer.setSize(s,t,!1);const a=s*.5,i=this.viewMode==="lenses"?t*.5:t,o=Math.max(.5,a/Math.max(1,i));this.camB.aspect=o,this.camB.updateProjectionMatrix(),this.camC.aspect=o,this.camC.updateProjectionMatrix();const r=Math.min(window.devicePixelRatio||1,2),n=Math.max(2,Math.round(a*r)),h=Math.max(2,Math.round(i*r));this.rt?.setSize(n,h),this.postMat?.uniforms.uResolution.value.set(n,h),this.canvas2D?.resize()}loop=s=>{if(!this.open||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.06,Math.max(.001,(s-this.lastMs)/1e3));if(this.lastMs=s,this.elapsed+=t,!this.renderer||!this.sceneB||!this.sceneC||!this.rigB||!this.rigC)return;const a=Math.max(2,this.glHost.clientWidth||1040),i=Math.max(2,this.glHost.clientHeight||380),o=Math.floor(a*.5),r=Math.sin(this.elapsed*.42)*.24,n=(l,d,c)=>{const p=new V(...d.cameraLookAt),f=new V(...d.cameraPos).sub(p),m=new Vs().setFromVector3(f);m.theta+=r+c,f.setFromSpherical(m),l.position.copy(p).add(f),l.lookAt(p)},h={t:this.elapsed,tune01:this.tune01,tuneB01:this.tuneB01,warmth01:this.warmth01,pointerX:0,pointerY:0,reducedMotion:!1};if(this.viewMode==="lenses"&&this.rt&&this.postScene&&this.postMat){const l=this.lensSlot==="b"?this.camB:this.camC,d=this.lensSlot==="b"?this.rigB:this.rigC,c=this.lensSlot==="b"?this.sceneB:this.sceneC;n(l,d,this.lensSlot==="b"?0:.14);const p=d.update(h);this.renderer.setScissorTest(!1),this.renderer.setRenderTarget(this.rt),this.renderer.setClearColor(263951,1),this.renderer.render(c,l),this.renderer.setRenderTarget(null),this.renderer.setScissorTest(!0);const f=Math.floor(i*.5),m=De[this.quartetIdx].modes,g=[[0,f,o,i-f],[o,f,a-o,i-f],[0,0,o,f],[o,0,a-o,f]];this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uWarmth.value=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),this.postMat.uniforms.uLock.value=p,g.forEach(([u,b,v,y],x)=>{this.postMat.uniforms.uMode.value=m[x],this.renderer.setViewport(u,b,v,y),this.renderer.setScissor(u,b,v,y),this.renderer.render(this.postScene,this.postCam)});return}n(this.camB,this.rigB,0),n(this.camC,this.rigC,.14),this.rigB.update(h),this.rigC.update(h),this.renderer.setClearColor(330002,1),this.renderer.setViewport(0,0,o,i),this.renderer.setScissor(0,0,o,i),this.renderer.render(this.sceneB,this.camB),this.renderer.setViewport(o,0,a-o,i),this.renderer.setScissor(o,0,a-o,i),this.renderer.render(this.sceneC,this.camC)};exportQuadPng(){if(!this.renderer)return;const s=xe(this.minigameId),t=document.createElement("canvas");t.width=1600,t.height=960;const a=t.getContext("2d");if(a.fillStyle="#050912",a.fillRect(0,0,1600,960),a.fillStyle="#0a121f",a.fillRect(0,0,1600,62),a.font="600 13px ui-monospace, monospace",a.fillStyle="#efbd7c",a.fillText(`INSTANCE-1419 · ${s.code} · ${s.title.toUpperCase()} · ${this.viewMode==="lenses"?"4-UP GPU LENS MATRIX":"4-UP DIRECTION SHEET"}`,28,37),this.viewMode==="lenses")a.drawImage(this.renderer.domElement,0,62,1600,898);else{a.drawImage(this.renderer.domElement,0,62,1600,480);const o=this.canvas2DHost.querySelector("canvas");o&&a.drawImage(o,0,542,800,418),a.fillStyle="#09101c",a.fillRect(800,542,800,418),a.fillStyle="#efbd7c",a.font="600 14px ui-monospace, monospace",a.fillText(`A · ${s.choices[1].name}`,824,582),a.fillStyle="#c8d8e8",a.font="400 15px system-ui, sans-serif",a.fillText(s.choices[1].summary.slice(0,74),824,624),a.fillText(s.choices[1].summary.slice(74),824,648)}const i=document.createElement("a");i.href=t.toDataURL("image/png"),i.download=`instance-1419-${s.id}-4up-${this.viewMode}.png`,i.click()}dispose(){this.disposed=!0,this.close(),window.removeEventListener("resize",this.onResizeBound),this.canvas2D?.dispose(),this.rt?.dispose(),this.postMat?.dispose(),this.renderer?.dispose(),this.backdrop.remove()}}const la=[{id:"canonical",badge:"F0",label:"Feel: Canonical Live",shortDesc:"Production balance & physics exactly as shipped in the live game."},{id:"zeiss_precision",badge:"F1",label:"Feel: Zeiss Precision",shortDesc:"Surgical Palomar calm: 98% optical clarity, ultra-low drift, crisp instrument poise."},{id:"dream_bleed_s5",badge:"F2",label:"Feel: Shift-5 Dream Bleed",shortDesc:"Late-game reality bleed: 92% anomaly surge, high chaos drift & breathing dream-ink aura."},{id:"syzygy_hyper",badge:"F3",label:"Feel: Three-Sun Syzygy",shortDesc:"Chaotic-era harmonic instability oscillating warmth wavelength & turbulence every 4s."}],ca=new Set(la.map(e=>e.id));function un(e){return!!(e&&ca.has(e))}function fn(e,s,t=0){if(s==="canonical")return e;if(s==="zeiss_precision")return{...e,opticalFidelity:Math.max(e.opticalFidelity,.98),chaosDrift:Math.min(e.chaosDrift,4),anomalyBleed:Math.min(e.anomalyBleed??0,.12)};if(s==="dream_bleed_s5")return{...e,shift:Math.max(e.shift,5),fractalStage:6,chaosDrift:Math.max(e.chaosDrift,56),anomalyBleed:.92,wavelengthNm:510+Math.round(70*Math.sin(t*.9))};const a=.5+.5*Math.sin(t*1.55);return{...e,shift:Math.max(e.shift,4),chaosDrift:Math.round(28+a*48),anomalyBleed:.45+a*.45,wavelengthNm:Math.round(445+a*210),opticalFidelity:Math.max(.45,e.opticalFidelity-a*.22)}}class gn{constructor(s,t){this.stageFrame=s,this.onPulseState=t}mode="canonical";timer=null;startMs=0;getMode(){return this.mode}setMode(s){ca.has(s)&&(this.mode=s,this.stageFrame.dataset.feelMutator=s,this.stopTimer(),(s==="dream_bleed_s5"||s==="syzygy_hyper")&&(this.startMs=performance.now(),this.timer=window.setInterval(()=>this.onPulseState(),420)),this.onPulseState())}transformState(s){const t=this.startMs?(performance.now()-this.startMs)/1e3:0;return fn(s,this.mode,t)}stopTimer(){this.timer!==null&&(window.clearInterval(this.timer),this.timer=null)}dispose(){this.stopTimer(),delete this.stageFrame.dataset.feelMutator}}function vn(e){const s=xe(e.activeId),t=s.choices.find(a=>a.key===e.choice)??s.choices[0];return{studio:"minigame",title:`${s.code} · ${s.title} — Choice ${t.badge} (${t.name})`,stateSummary:`choice=${e.choice} · shell=${e.shell} · lens=${e.grade} · backdrop=${e.backdropMode} · gameplay=${e.gameplayMode} · H=${Math.round(e.warmth01*100)}%`,deepLink:window.location.href}}function bn(e,s){if(e==="clear")return{};const t={...s};for(const a of Object.keys(Nt)){const i=e==="best"?Nt[a]:e;t[a]={choice:i,shell:i==="a"?xe(a).choices[1].recommendedShell??"split_console":"fullbleed"}}return t}function yn(e){const s=URL.createObjectURL(new Blob([qs(e)],{type:"text/markdown;charset=utf-8"})),t=document.createElement("a");t.href=s,t.download="instance-1419-minigame-views-picks.md",t.click(),URL.revokeObjectURL(s)}const xn=[{id:"love",label:"★ Love"},{id:"keep",label:"✓ Keep"},{id:"tweak",label:"~ Tweak"},{id:"cut",label:"✕ Cut"}],wn=new Set(Ht.map(e=>e.id));function _s(e){return!!(e&&wn.has(e))}function Sn(){return['<option value="">✦ Variant Pack (Freeform)</option>',...Ht.map(e=>`<option value="${e.id}">${e.badge} · ${e.name}</option>`)].join("")}class Mn{constructor(s,t){this.host=s,this.drawer=new Ia({getLiveSnapshot:()=>this.host.getLiveSnapshot(),conceptOrder:Ht.map(i=>({id:i.id,name:`${i.badge} · ${i.name}`})),onCountChanged:i=>{this.host.feedbackBtn.textContent=i>0?`📝 Feedback (${i})`:"📝 Feedback"}}),this.ribbonEl=document.createElement("section"),this.ribbonEl.className="mgs-pack-ribbon",this.ribbonEl.hidden=!0,this.host.insertAfterEl.insertAdjacentElement("afterend",this.ribbonEl),this.host.feedbackBtn.onclick=()=>this.drawer.toggle(),this.host.packSelect.onchange=()=>{const i=this.host.packSelect.value;this.host.packSelect.blur(),_s(i)?this.selectPack(i,this.guidedMode,!0):this.clearPack(!0)};const a=t.get("pack");this.guidedMode=t.get("guided")==="1",_s(a)&&(this.activePackId=a,this.host.packSelect.value=a,this.renderRibbon())}drawer;ribbonEl;activePackId=null;guidedMode=!1;getActivePackId(){return this.activePackId}isGuidedMode(){return this.guidedMode}openFeedbackDrawer(){this.drawer.show()}refreshFeedbackSnapshot(){this.drawer.isOpen()&&this.drawer.refreshSnapshot()}applyInitialPackIfPresent(){return this.activePackId?(this.host.onApplyPack(It(this.activePackId),!0),!0):!1}selectPack(s,t=this.guidedMode,a=!0){this.activePackId=s,this.guidedMode=t,this.host.packSelect.value=s,this.renderRibbon(),a&&this.host.onApplyPack(It(s),!1),this.host.onSyncUrl()}clearPack(s=!0){this.activePackId=null,this.guidedMode=!1,this.host.packSelect.value="",this.ribbonEl.hidden=!0,s&&this.host.onSyncUrl()}appendUrlParams(s){this.activePackId?s.searchParams.set("pack",this.activePackId):s.searchParams.delete("pack"),this.guidedMode&&this.activePackId?s.searchParams.set("guided","1"):s.searchParams.delete("guided")}renderRibbon(){if(!this.activePackId){this.ribbonEl.hidden=!0;return}const s=It(this.activePackId),t=Ea().aspectNotes[`${s.id}::minigames`],a=`?visualstudio=1&guided=1&pack=${s.id}&step=8`;this.ribbonEl.hidden=!1,this.ribbonEl.innerHTML=`
      <div class="mgs-pack-ribbon-left">
        <span class="mgs-pack-badge" style="border-color:${s.swatch[0]};color:${s.swatch[0]}">${s.badge}</span>
        <div>
          <strong>${s.name} · Step 8/9: Minigame Views, Layout &amp; Gameplay</strong>
          <span>${s.minigamePack.summary}</span>
        </div>
      </div>
      <div class="mgs-pack-ribbon-right">
        <div class="mgs-pack-verdicts" role="group" aria-label="Minigame aspect verdict">
          ${xn.map(o=>`<button type="button" class="df-btn" data-mp-v="${o.id}" aria-pressed="${t?.verdict===o.id}">${o.label}</button>`).join("")}
        </div>
        <input type="text" class="df-guided-input mgs-pack-note" data-mp-note value="${Pn(t?.note??"")}" placeholder="Aspect note for ${s.badge} Minigames (auto-saved)..." />
        <a class="df-btn is-primary" href="${a}" title="Return to Visual Studio Guided Tour Step 9 (Cryo Coda)">← Next: Cryo Coda (Step 9)</a>
        <button type="button" class="df-btn" data-mp-close title="Dismiss Variant Pack ribbon">✕</button>
      </div>
    `,this.ribbonEl.querySelectorAll("[data-mp-v]").forEach(o=>{o.onclick=()=>{const r=o.dataset.mpV;ds(s.id,"minigames","Minigame Views, Layout & Gameplay",{verdict:r,deepLink:window.location.href}),this.drawer.notifyCount(),this.renderRibbon()}});const i=this.ribbonEl.querySelector("[data-mp-note]");i.oninput=()=>{ds(s.id,"minigames","Minigame Views, Layout & Gameplay",{note:i.value,deepLink:window.location.href}),this.drawer.notifyCount()},this.ribbonEl.querySelector("[data-mp-close]").onclick=()=>this.clearPack(!0)}dispose(){this.drawer.dispose(),this.ribbonEl.remove()}}function Pn(e){return e.replace(/[&"<>]/g,s=>({"&":"&amp;",'"':"&quot;","<":"&lt;",">":"&gt;"})[s])}const Fe=["0","a","b","c","d"],ks=[{id:"wave_shaper",choice:"b",grade:"zeiss"},{id:"light_dispersion",choice:"b",grade:"prism_chromatic"},{id:"spectral_prism",choice:"b",grade:"oneiric_dream"},{id:"michelson_fringe",choice:"c",grade:"zeiss"},{id:"lens_focus",choice:"a"},{id:"gravity_slingshot",choice:"b",grade:"infrared"},{id:"binary_mass_scale",choice:"b",grade:"zeiss"},{id:"pulsar_echo",choice:"b",grade:"cyanotype"},{id:"constellation_recall",choice:"c",grade:"zeiss"},{id:"radio_triangulation",choice:"b",grade:"zeiss"},{id:"coronagraph_mask",choice:"b",grade:"infrared"},{id:"exposure_stacker",choice:"c",grade:"zeiss"},{id:"cepheid_ladder",choice:"b",grade:"oneiric_dream"},{id:"supernova_echoes",choice:"b",grade:"infrared"},{id:"horizon_seam_stitcher",choice:"b",grade:"cyanotype"},{id:"multiband_loupe",choice:"c",grade:"prism_chromatic"},{id:"parallax_depth",choice:"c",grade:"zeiss"}];function _n(){return`
    <span class="mgs-view-group-label">VIEW (5)</span>
    <div class="mgs-choice-pills" role="group" aria-label="View choice 0 to D">
      ${Fe.map(e=>`
        <button type="button" class="mgs-choice-btn" data-choice="${e}" aria-pressed="false">
          <span class="mgs-choice-badge">${e.toUpperCase()}</span>
          <span class="mgs-choice-name"></span>
          <span class="mgs-choice-dim"></span>
        </button>`).join("")}
    </div>
    <select class="mgs-shell-select" id="mgs-shell-select" aria-label="Live playable layout shell">
      ${wt.map(e=>`<option value="${e.id}">${e.badge} · ${e.label}</option>`).join("")}
    </select>
    <select class="mgs-shell-select" id="mgs-feel-select" aria-label="Live gameplay feel mutator">
      ${la.map(e=>`<option value="${e.id}">${e.badge} · ${e.label}</option>`).join("")}
    </select>
    <select class="mgs-shell-select" id="mgs-pack-select" aria-label="Curated Game Variant Pack">
      ${Sn()}
    </select>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-quad" title="Live 60 FPS 4-Up Matrix comparing B (3D), C (3D), D (2D) and A (Layout)">⊞ 4-Up Live</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-all5" title="Full 21-Minigame (105-Proposal) Direction Board &amp; Style Packs">⊞ 21 Board</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-tour" aria-pressed="false" title="Auto-showcase flagship 3D &amp; 2D views across instruments">🎬 Tour</button>
    <button type="button" class="mgs-pick-btn" id="mgs-btn-pick" aria-pressed="false">☆ Pick</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-feedback" title="Log Freeform Feedback &amp; Export Full Director Review (Shift+F)">📝 Feedback</button>
    <button type="button" class="mgs-choice-btn" id="mgs-btn-export-md" title="Download 21x5 direction sheet as Markdown">↓ Picks .md</button>
    <a class="mgs-studio-crosslink" href="?visualstudio=1">Visual Studio ↗</a>
  `}function kn(){return`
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
        ${mt.map(e=>`<option value="${e.id}">${e.label}</option>`).join("")}
      </select>
      <button type="button" class="mgs-choice-btn" data-c-alchemy aria-pressed="false" title="Cycle 6 live Dual-Shader GPU Optical Alchemy blends">⚗ Alchemy: Off</button>
      <select class="mgs-shell-select" data-c-backdrop aria-label="3D Observatory backdrop">
        ${ia.map(e=>`<option value="${e.id}">${e.label}</option>`).join("")}
      </select>
      <button type="button" class="mgs-choice-btn" data-c-cam title="Cycle 3D camera angle (Hero / Top / Macro / Side)">◎ Hero</button>
      <button type="button" class="mgs-choice-btn" data-c-orbit aria-pressed="false" title="Toggle smooth 360° turntable auto-orbit">⟳ Orbit</button>
      <button type="button" class="mgs-choice-btn" data-c-vectors aria-pressed="false" title="Toggle live astrophysics formula, RA/Dec calipers &amp; resonance trace HUD">📐 Vectors</button>
      <button type="button" class="mgs-choice-btn" data-c-warmth-sweep aria-pressed="false" title="Animate Warmth H% smoothly from 90% (Harvest Gold) to 18% (Cryo Cyan)">🌡️ H% Sweep</button>
      <button type="button" class="mgs-choice-btn" data-c-wipe aria-pressed="false" title="Drag golden split divider comparing Live 2D Game vs Concept View">◧ Wipe</button>
      <select class="mgs-shell-select" data-c-play-mode aria-label="Playable gameplay loop">
        ${qa.map(e=>`<option value="${e.id}">${e.label}</option>`).join("")}
      </select>
      <button type="button" class="mgs-pick-btn" data-c-capture hidden title="Capture inward pulse inside golden ring (Space)">🎯 Pulse [Space]</button>
      <button type="button" class="mgs-choice-btn" data-c-audio aria-pressed="false" title="Toggle harmonic Web Audio resonance feedback">♪ Tone</button>
      <button type="button" class="mgs-pick-btn" data-c-snap>◎ Snap Lock</button>
      <span class="mgs-concept-hint" data-c-hint>DRAG ORBIT · SHIFT+DRAG TUNE · SCROLL ZOOM</span>
    </div>
  `}function Cn(e,s){return{canvasHost3D:s.querySelector("[data-host-3d]"),canvasHost2D:s.querySelector("[data-host-2d]"),shellSelect:e.querySelector("#mgs-shell-select"),feelSelect:e.querySelector("#mgs-feel-select"),packSelect:e.querySelector("#mgs-pack-select"),feedbackBtn:e.querySelector("#mgs-btn-feedback"),gradeSelect:s.querySelector("[data-c-grade]"),alchemyBtn:s.querySelector("[data-c-alchemy]"),backdropSelect:s.querySelector("[data-c-backdrop]"),pickBtn:e.querySelector("#mgs-btn-pick"),tourBtn:e.querySelector("#mgs-btn-tour"),camBtn:s.querySelector("[data-c-cam]"),orbitBtn:s.querySelector("[data-c-orbit]"),vectorsBtn:s.querySelector("[data-c-vectors]"),warmthSweepBtn:s.querySelector("[data-c-warmth-sweep]"),wipeBtn:s.querySelector("[data-c-wipe]"),wipeBar:s.querySelector("[data-c-wipe-bar]"),playModeSelect:s.querySelector("[data-c-play-mode]"),captureBtn:s.querySelector("[data-c-capture]"),audioBtn:s.querySelector("[data-c-audio]"),sliderA:s.querySelector("[data-c-sl-a]"),sliderB:s.querySelector("[data-c-sl-b]"),labelA:s.querySelector("[data-c-lbl-a]"),labelB:s.querySelector("[data-c-lbl-b]"),outA:s.querySelector("[data-c-out-a]"),outB:s.querySelector("[data-c-out-b]"),lockPill:s.querySelector("[data-c-lock-pill]"),lockLbl:s.querySelector("[data-c-lock-lbl]"),lockVal:s.querySelector("[data-c-lock-val]"),eyebrowEl:s.querySelector("[data-c-eyebrow]"),titleEl:s.querySelector("[data-c-title]"),descEl:s.querySelector("[data-c-desc]"),hintEl:s.querySelector("[data-c-hint]")}}function Tn(e,s,t,a){return`
    <div class="mgs-all5-sheet">
      <header class="mgs-all5-head">
        <div>
          <small>${e.code} · ${e.title.toUpperCase()} · ${_e.length*5} TOTAL PROPOSALS</small>
          <h2>Compare All 5 View &amp; Layout Proposals (${a} / 21 Picked)</h2>
        </div>
        <button type="button" class="mgs-choice-btn" data-all5-close>Close (Esc)</button>
      </header>
      <div class="mgs-all5-grid">
        ${e.choices.map(i=>`
          <article class="mgs-all5-card ${i.key===s?"is-active":""} ${t===i.key?"is-picked":""}">
            <div class="mgs-all5-card-top">
              <span class="mgs-choice-badge">${i.badge}</span>
              <span class="mgs-choice-dim">${i.dimension}</span>
            </div>
            <h3>${i.name}</h3>
            <p>${i.summary}</p>
            <div class="mgs-all5-actions">
              <button type="button" class="mgs-choice-btn" data-all5-open="${i.key}">Preview</button>
              <button type="button" class="mgs-pick-btn" data-all5-pick="${i.key}" aria-pressed="${t===i.key}">${t===i.key?"★ Picked":"☆ Pick"}</button>
            </div>
          </article>`).join("")}
      </div>
    </div>
  `}const Cs=["wave_spectrum","gravity_orbits","deep_sky_optics","horizon_survey"],$t={wave_spectrum:{title:"GROUP I · WAVE, SPECTRUM & INTERFEROMETRY (5)",short:"Group I"},gravity_orbits:{title:"GROUP II · GRAVITY, ORBITS & RELATIVITY (6)",short:"Group II"},deep_sky_optics:{title:"GROUP III · DEEP-SKY OPTICS & IMAGING (5)",short:"Group III"},horizon_survey:{title:"GROUP IV · HORIZON, DISTANCE & COSMIC SURVEY (5)",short:"Group IV"}},An=[{badge:"0",label:"Original Live"},{badge:"A",label:"Live Playable Layout Shell (18 shells)"},{badge:"B",label:"3D WebGL Concept I"},{badge:"C",label:"3D WebGL Concept II"},{badge:"D",label:"2D Scientific Lab (4 archival plate themes)"}],Ts="📝 Push Picks → Director Feedback",Nt={wave_shaper:"b",light_dispersion:"b",spectral_prism:"b",michelson_fringe:"c",polarization_filter:"b",lens_focus:"a",gravity_slingshot:"b",exoplanet_transit:"b",binary_mass_scale:"b",einstein_cross:"b",pulsar_echo:"b",constellation_recall:"c",blink_spotter:"b",radio_triangulation:"b",coronagraph_mask:"b",exposure_stacker:"c",cepheid_ladder:"b",supernova_echoes:"b",horizon_seam_stitcher:"b",multiband_loupe:"c",parallax_depth:"c"};class Ln{constructor(s,t){this.cb=t,this.modalEl=document.createElement("aside"),this.modalEl.className="mgs-all5-modal",this.modalEl.hidden=!0,s.appendChild(this.modalEl)}modalEl;tab="single";syncTimer=null;isOpen(){return!this.modalEl.hidden}close(){this.modalEl.hidden=!0}toggle(s="single"){if(!this.modalEl.hidden&&this.tab===s){this.close();return}this.tab=s,this.render(),this.modalEl.hidden=!1}render(){const s=this.cb.getActiveId(),t=this.cb.getActiveChoice(),a=this.cb.getPicks(),i=Cs.map(l=>{const d=_e.filter(p=>p.group===l),c=d.filter(p=>!!a[p.id]?.choice).length;return{grp:l,...$t[l],items:d,picked:c,total:d.length}}),o=_e.length,r=i.reduce((l,d)=>l+d.picked,0),n=o>0?Math.round(r/o*100):0;if(this.tab==="single"){const l=xe(s);this.modalEl.innerHTML=Tn(l,t,a[s]?.choice,r);const d=this.modalEl.querySelector(".mgs-all5-head");if(d){const c=document.createElement("button");c.type="button",c.className="mgs-pick-btn",c.textContent=`⊞ All 21 Board (${r}/${o})`,c.onclick=()=>{this.tab="all21",this.render()},d.lastElementChild?.before(c)}this.modalEl.querySelector("[data-all5-close]").onclick=()=>this.close(),this.modalEl.querySelectorAll("[data-all5-open]").forEach(c=>{c.onclick=()=>{this.close(),this.cb.onPreviewInstrument(s,c.dataset.all5Open)}}),this.modalEl.querySelectorAll("[data-all5-pick]").forEach(c=>{c.onclick=()=>{this.close(),this.cb.onPickInstrument(s,c.dataset.all5Pick)}});return}this.modalEl.innerHTML=`
      <div class="mgs-all5-sheet mgs-board-sheet">
        <header class="mgs-all5-head">
          <div>
            <small>INSTANCE-1419 · 21 MINIGAMES × 5 VIEWS = 105 INTERACTIVE PROPOSALS</small>
            <h2>Full Minigame Direction Board (${r} / ${o} Picked)</h2>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="mgs-choice-btn" data-b-tab-single>← Current 5</button>
            <button type="button" class="mgs-pick-btn" data-b-push-feedback>${Ts}</button>
            <button type="button" class="mgs-choice-btn" data-b-export>↓ Export .md</button>
            <button type="button" class="mgs-choice-btn" data-b-close>Close (Esc)</button>
          </div>
        </header>
        <div class="mgs-board-legend" style="display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;margin-bottom:10px;padding:7px 12px;background:rgba(3,7,14,0.62);border:1px solid rgba(182,218,254,0.14);font:500 10.5px/1.4 var(--font-mono);color:#c2d4e6">
          <span class="mgs-view-group-label" style="margin-right:2px">5-VIEW LEGEND</span>
          ${An.map((l,d)=>`${d>0?'<span style="opacity:.35" aria-hidden="true">|</span>':""}<span><b style="color:var(--gold)">${l.badge}</b> · ${l.label}</span>`).join("")}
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
                ${d.map(c=>{const p=a[c.id]?.choice;return`
                    <div class="mgs-board-row ${c.id===s?"is-current":""}">
                      <div class="mgs-board-meta">
                        <code>${c.code}</code>
                        <strong>${c.title}</strong>
                      </div>
                      <div class="mgs-board-pills">
                        ${c.choices.map(f=>`
                          <button type="button" class="mgs-board-pill ${p===f.key?"is-picked":""}"
                            data-b-jump="${c.id}:${f.key}" title="${f.name} (${f.dimension}) — ${f.summary}">
                            <b>${f.badge}</b><span>${f.key==="0"?"Orig":f.key==="a"?"Layout":f.key==="b"?"3D I":f.key==="c"?"3D II":"2D Lab"}</span>
                          </button>`).join("")}
                      </div>
                    </div>`}).join("")}
              </section>`).join("")}
        </div>
      </div>
    `,this.modalEl.querySelector("[data-b-close]").onclick=()=>this.close(),this.modalEl.querySelector("[data-b-tab-single]").onclick=()=>{this.tab="single",this.render()};const h=this.modalEl.querySelector("[data-b-push-feedback]");h.onclick=()=>{this.pushPicksToFeedback(),h.textContent="✓ Synced to Feedback!",this.syncTimer!==null&&window.clearTimeout(this.syncTimer),this.syncTimer=window.setTimeout(()=>{this.syncTimer=null,h.isConnected&&(h.textContent=Ts)},1800)},this.modalEl.querySelector("[data-b-export]").onclick=()=>{const l=new Blob([qs(this.cb.getPicks())],{type:"text/markdown;charset=utf-8"}),d=URL.createObjectURL(l),c=document.createElement("a");c.href=d,c.download="instance-1419-minigame-views-picks.md",c.click(),URL.revokeObjectURL(d)},this.modalEl.querySelectorAll("[data-b-preset]").forEach(l=>{l.onclick=()=>{this.cb.onApplyPreset(l.dataset.bPreset),this.render()}}),this.modalEl.querySelectorAll("[data-b-jump]").forEach(l=>{l.onclick=()=>{const[d,c]=(l.dataset.bJump??"").split(":");!d||!c||(this.close(),this.cb.onPreviewInstrument(d,c))}})}pushPicksToFeedback(){const s=this.cb.getPicks(),t=_e.filter(d=>!!s[d.id]?.choice).length,a=t===0,i={0:0,a:0,b:0,c:0,d:0},o=[],r=[];for(const d of Cs){const c=_e.filter(f=>f.group===d),p=[];for(const f of c){const m=s[f.id],g=a?Nt[f.id]:m?.choice;if(!g)continue;i[g]+=1;const u=f.choices.find(y=>y.key===g),b=!a&&m?.shell?` [shell:${m.shell}]`:"",v=!a&&m?.note?.trim()?` "${m.note.trim()}"`:"";p.push(`${f.code} ${f.title}→${u?.badge??g.toUpperCase()} (${u?.name??g})${b}${v}`)}r.push(`${$t[d].short}:${p.length}/${c.length}`),p.length>0&&o.push(`${$t[d].short}: ${p.join("; ")}`)}const n=a?_e.length:t,h=["0","a","b","c","d"].filter(d=>i[d]>0).map(d=>`${d.toUpperCase()}×${i[d]}`).join(" "),l=a?"Recommended Mix (fallback)":`Director Picks (${n}/${_e.length})`;Ba({studio:"minigame",title:a?`Minigame Cherry-Picks · Recommended Mix (${n}/${_e.length})`:`Minigame Cherry-Picks (${n}/${_e.length} picked)`,stateSummary:`${l} · Mix: ${h} · ${r.join(", ")}`,verdict:"keep",tags:["UI/Layout","Gameplay Feel"],note:o.join(" | "),deepLink:"?minigamestudio=1"})}dispose(){this.syncTimer!==null&&(window.clearTimeout(this.syncTimer),this.syncTimer=null),this.modalEl.remove()}}const As=new Set(wt.map(e=>e.id)),Ls=new Set(mt.map(e=>e.id));class In{constructor(s,t){this.host=s;const a=(t.get("view")??"0").toLowerCase();Fe.includes(a)&&(this.choice=a);const i=t.get("shell")??"";As.has(i)&&(this.shell=i);const o=t.get("grade")??"";Ls.has(o)&&(this.grade=o),this.shellCtrl=new Qo(s.stageFrame);const r=s.root.querySelector(".mgs-main"),n=s.root.querySelector(".mgs-toolbar");this.quadCompare=new mn(r,{onSelectChoice:l=>this.setChoice(l),onPickChoice:l=>this.pickInstrumentChoice(this.activeId,l),onSelectGrade:l=>this.setOpticalGrade(l),onClose:()=>this.host.onConceptActiveChange(this.isConceptActive())}),this.gameplay=new Ra(l=>this.renderGameplayUi(l)),this.feelMutator=new gn(s.stageFrame,()=>this.host.onRefreshLiveState?.());const h=t.get("feel");un(h)&&this.feelMutator.setMode(h),this.board=new Ln(r,{getActiveId:()=>this.activeId,getActiveChoice:()=>this.choice,getPicks:()=>this.picks,onPreviewInstrument:(l,d)=>{this.stopTour(),l!==this.activeId?(this.choice=d,this.host.onLaunchInstrument(l)):this.setChoice(d)},onPickInstrument:(l,d)=>this.pickInstrumentChoice(l,d),onApplyPreset:l=>this.applyBoardPreset(l)}),this.barEl=document.createElement("section"),this.barEl.className="mgs-view-bar",this.barEl.setAttribute("aria-label","Minigame view and layout proposals"),this.barEl.innerHTML=_n(),this.summaryEl=document.createElement("div"),this.summaryEl.className="mgs-view-summary-strip",n.insertAdjacentElement("afterend",this.barEl),this.barEl.insertAdjacentElement("afterend",this.summaryEl),this.conceptStageEl=document.createElement("section"),this.conceptStageEl.className="mgs-concept-stage",this.conceptStageEl.dataset.opticalGrade=this.grade,this.conceptStageEl.hidden=!0,this.conceptStageEl.innerHTML=kn(),s.stageFrame.appendChild(this.conceptStageEl),this.dom=Cn(this.barEl,this.conceptStageEl),this.packCoord=new Mn({insertAfterEl:this.summaryEl,feedbackBtn:this.dom.feedbackBtn,packSelect:this.dom.packSelect,getLiveSnapshot:()=>vn({activeId:this.activeId,choice:this.choice,shell:this.shell,grade:this.grade,backdropMode:this.backdropMode,gameplayMode:this.gameplay.getMode(),warmth01:this.warmth01}),onApplyPack:(l,d)=>this.applyPackPreset(l,d),onSyncUrl:()=>this.host.onSyncUrl()},t),this.bindEvents()}shellCtrl;quadCompare;gameplay;feelMutator;board;packCoord;barEl;summaryEl;conceptStageEl;dom;stage3D=null;canvas2D=null;activeId="constellation_recall";choice="0";shell="fullbleed";grade="zeiss";backdropMode="space";pendingGameplayMode=null;tune01=.42;tuneB01=.54;warmth01=.85;lock01=0;lastTickMs=0;camPresetIdx=0;alchemyIdx=0;autoOrbitOn=!1;vectorsOn=!1;warmthSweepOn=!1;warmthSweepPhase=0;wipeOn=!1;wipeRatio=.48;draggingWipe=!1;tourTimer=null;tourIdx=0;picks=$a();disposed=!1;bindEvents(){const s=this.dom;this.barEl.querySelectorAll("[data-choice]").forEach(i=>{i.onclick=()=>{this.stopTour(),this.setChoice(i.dataset.choice)}}),s.shellSelect.onchange=()=>{this.stopTour(),this.setShell(s.shellSelect.value),s.shellSelect.blur()},s.feelSelect.value=this.feelMutator.getMode(),s.feelSelect.onchange=()=>{this.setFeelMutator(s.feelSelect.value),s.feelSelect.blur()},s.gradeSelect.onchange=()=>{this.setOpticalAlchemy("zeiss",0),this.setOpticalGrade(s.gradeSelect.value),s.gradeSelect.blur()},s.alchemyBtn.onclick=()=>{this.alchemyIdx=(this.alchemyIdx+1)%ps.length;const i=ps[this.alchemyIdx];i.blend>0&&this.setOpticalGrade(i.gradeA),this.setOpticalAlchemy(i.gradeB,i.blend,i.label)},s.backdropSelect.onchange=()=>{this.setBackdropMode(s.backdropSelect.value),s.backdropSelect.blur()},s.pickBtn.onclick=()=>this.togglePick(),this.barEl.querySelector("#mgs-btn-quad").onclick=()=>this.openQuadCompare(),this.barEl.querySelector("#mgs-btn-all5").onclick=()=>this.board.toggle("all21"),s.tourBtn.onclick=()=>this.toggleTour(),this.barEl.querySelector("#mgs-btn-export-md").onclick=()=>yn(this.picks),s.sliderA.oninput=()=>{this.tune01=Number(s.sliderA.value)/100,s.outA.textContent=`${Math.round(this.tune01*100)}%`,this.pushConceptParams()},s.sliderB.oninput=()=>{this.tuneB01=Number(s.sliderB.value)/100,s.outB.textContent=`${Math.round(this.tuneB01*100)}%`,this.pushConceptParams()},s.playModeSelect.onchange=()=>{this.setGameplayMode(s.playModeSelect.value),s.playModeSelect.blur()},s.captureBtn.onclick=()=>this.gameplay.triggerPulseCapture();const t=["hero","top","macro","side"],a=["◎ Hero","◎ Top","◎ Macro","◎ Side"];s.camBtn.onclick=()=>{this.camPresetIdx=(this.camPresetIdx+1)%t.length,s.camBtn.textContent=a[this.camPresetIdx],this.stage3D?.setCameraPreset(t[this.camPresetIdx])},s.orbitBtn.onclick=()=>{this.autoOrbitOn=!this.autoOrbitOn,s.orbitBtn.setAttribute("aria-pressed",String(this.autoOrbitOn)),this.stage3D?.setAutoOrbit(this.autoOrbitOn)},s.vectorsBtn.onclick=()=>this.setVectorsVisible(!this.vectorsOn),s.warmthSweepBtn.onclick=()=>{this.warmthSweepOn=!this.warmthSweepOn,this.warmthSweepPhase=0,s.warmthSweepBtn.setAttribute("aria-pressed",String(this.warmthSweepOn)),s.warmthSweepBtn.textContent=this.warmthSweepOn?"🌡️ Sweeping":"🌡️ H% Sweep"},s.wipeBtn.onclick=()=>this.setWipeCompare(!this.wipeOn),s.wipeBar.addEventListener("pointerdown",i=>{this.draggingWipe=!0,s.wipeBar.setPointerCapture?.(i.pointerId)}),window.addEventListener("pointermove",i=>{if(!this.draggingWipe||this.disposed)return;const o=this.conceptStageEl.getBoundingClientRect();o.width>0&&this.setWipeRatio((i.clientX-o.left)/o.width)}),window.addEventListener("pointerup",()=>{this.draggingWipe=!1}),s.audioBtn.onclick=()=>this.gameplay.toggleAudio(),this.conceptStageEl.querySelector("[data-c-snap]").onclick=()=>{const[i,o]=this.choice==="d"?[.66,.52]:this.stage3D?.findLockTarget()??[.66,.52],[r,n]=this.gameplay.isActive()?this.gameplay.mapDialInputs(0,0):[0,0];this.setConceptParams(((i-r)%1+1)%1,((o-n)%1+1)%1)},window.addEventListener("keydown",i=>{if(!(this.disposed||i.target instanceof HTMLInputElement||i.target instanceof HTMLTextAreaElement||i.target instanceof HTMLSelectElement)){if(i.code==="Space"&&this.isConceptActive()&&(this.gameplay.getMode()==="pulse_rhythm"||this.gameplay.getMode()==="anomaly_bleed_rush")&&!i.repeat){i.preventDefault(),this.gameplay.triggerPulseCapture();return}if(i.key==="Escape"){if(this.quadCompare.isOpen()){this.quadCompare.close();return}if(this.board.isOpen()){this.board.close();return}this.tourTimer!==null&&this.stopTour()}else i.altKey&&i.key>="0"&&i.key<="4"?(i.preventDefault(),this.stopTour(),this.setChoice(Fe[Number(i.key)]??"0")):i.altKey&&i.code==="KeyV"?(i.preventDefault(),this.stopTour(),this.setChoice(Fe[(Fe.indexOf(this.choice)+1)%Fe.length])):i.altKey&&i.code==="KeyQ"&&(i.preventDefault(),this.quadCompare.isOpen()?this.quadCompare.close():this.openQuadCompare())}})}onInstrumentChanged(s,t,a){this.activeId=s,this.warmth01=Math.max(.1,Math.min(1,t/100));const i=this.pendingGameplayMode??"free";this.pendingGameplayMode=null,this.gameplay.startMode(i);const o=xe(s);this.choice==="a"&&o.choices[1].recommendedShell?this.shell=o.choices[1].recommendedShell:this.choice==="0"&&(this.shell="fullbleed"),this.shellCtrl.updateTelemetry({code:o.code,title:o.title,group:o.group,warmth:t,...a}),this.applyActiveMode(!1)}applyInitialPackIfPresent(){return this.packCoord.applyInitialPackIfPresent()}applyThemePack(s){this.packCoord.selectPack(s,this.packCoord.isGuidedMode(),!0)}openFeedbackDrawer(){this.packCoord.openFeedbackDrawer()}setGameplayMode(s){this.gameplay.startMode(s),this.pushConceptParams()}setFeelMutator(s){this.feelMutator.setMode(s),this.dom.feelSelect.value=this.feelMutator.getMode(),this.host.onSyncUrl()}transformLiveState(s){return this.feelMutator.transformState(s)}triggerPulseCapture(){return this.gameplay.triggerPulseCapture()}updateTelemetry(s){s.warmth!==void 0&&(this.warmth01=Math.max(.1,Math.min(1,s.warmth/100)),this.pushConceptParams()),this.shellCtrl.updateTelemetry(s)}setChoice(s){if(!Fe.includes(s))return;this.choice=s;const t=xe(this.activeId);s==="0"?this.shell="fullbleed":s==="a"&&(this.shell=t.choices[1].recommendedShell??"split_console"),this.board.close(),this.quadCompare.close(),this.applyActiveMode(!0)}setShell(s){As.has(s)&&(this.shell=s,(this.choice==="b"||this.choice==="c"||this.choice==="d")&&(this.choice=s==="fullbleed"?"0":"a"),this.applyActiveMode(!0))}setOpticalGrade(s){Ls.has(s)&&(this.grade=s,this.dom.gradeSelect.value=s,this.conceptStageEl.dataset.opticalGrade=s,this.stage3D?.setOpticalGrade(s),this.host.onSyncUrl())}setOpticalAlchemy(s,t,a){this.stage3D?.setOpticalAlchemy(s,t);const i=t>.001;i||(this.alchemyIdx=0),this.dom.alchemyBtn.setAttribute("aria-pressed",String(i)),this.dom.alchemyBtn.textContent=a??(i?`⚗ × ${s}`:"⚗ Alchemy: Off")}setBackdropMode(s){ia.some(t=>t.id===s)&&(this.backdropMode=s,this.dom.backdropSelect.value=s,this.stage3D?.setBackdrop(s))}setVectorsVisible(s){this.vectorsOn=s,this.dom.vectorsBtn.setAttribute("aria-pressed",String(s)),this.stage3D?.setVectorsVisible(s)}openQuadCompare(s="directions",t){this.stopTour(),this.board.close(),this.stage3D?.setActive(!1),this.canvas2D?.setActive(!1),this.quadCompare.show(this.activeId,this.warmth01,s),typeof t=="number"&&this.quadCompare.setMode(s,t),this.host.onConceptActiveChange(!0)}openProposalsBoard(s="all21"){this.stopTour(),this.quadCompare.close(),this.board.toggle(s)}setWipeCompare(s,t=this.wipeRatio){this.wipeOn=s,this.dom.wipeBtn.setAttribute("aria-pressed",String(s)),this.dom.wipeBar.hidden=!s,this.conceptStageEl.classList.toggle("is-wipe",s),this.setWipeRatio(t),this.host.onConceptActiveChange(this.isConceptActive())}setConceptParams(s,t,a,i){this.tune01=Math.max(0,Math.min(1,s)),t!==void 0&&(this.tuneB01=Math.max(0,Math.min(1,t))),this.dom.sliderA.value=String(Math.round(this.tune01*100)),this.dom.sliderB.value=String(Math.round(this.tuneB01*100)),this.dom.outA.textContent=`${Math.round(this.tune01*100)}%`,this.dom.outB.textContent=`${Math.round(this.tuneB01*100)}%`,(a!==void 0||i!==void 0)&&this.stage3D?.setOrbit(a??0,i??0,1),this.pushConceptParams()}isConceptActive(){return this.quadCompare.isOpen()||(this.choice==="b"||this.choice==="c"||this.choice==="d")&&!this.wipeOn}appendUrlParams(s){this.choice!=="0"?s.searchParams.set("view",this.choice):s.searchParams.delete("view"),this.shell!=="fullbleed"?s.searchParams.set("shell",this.shell):s.searchParams.delete("shell"),this.grade!=="zeiss"?s.searchParams.set("grade",this.grade):s.searchParams.delete("grade"),this.feelMutator.getMode()!=="canonical"?s.searchParams.set("feel",this.feelMutator.getMode()):s.searchParams.delete("feel"),this.packCoord.appendUrlParams(s)}getViewInfo(){const s=xe(this.activeId),t=s.choices.find(a=>a.key===this.choice)??s.choices[0];return{choice:this.choice,shell:this.shell,grade:this.grade,choiceName:t.name,dimension:t.dimension,lock01:this.lock01,quadOpen:this.quadCompare.isOpen(),wipeOpen:this.wipeOn,challengeActive:this.gameplay.isActive(),gameplayMode:this.gameplay.getMode(),pickedChoice:this.picks[this.activeId]?.choice??null,totalPicked:Object.values(this.picks).filter(a=>!!a.choice).length}}applyActiveMode(s){const t=this.dom,a=xe(this.activeId),i=a.choices.find(c=>c.key===this.choice)??a.choices[0],o=this.choice==="b"||this.choice==="c",r=this.choice==="d",n=o||r;a.choices.forEach(c=>{const p=this.barEl.querySelector(`[data-choice="${c.key}"]`);p&&(p.setAttribute("aria-pressed",String(c.key===this.choice)),p.title=`${c.name} — ${c.summary}`,p.querySelector(".mgs-choice-name").textContent=c.key==="0"?"Original":c.key==="a"?"Layout":c.key==="b"?"3D Concept I":c.key==="c"?"3D Concept II":"2D Lab",p.querySelector(".mgs-choice-dim").textContent=c.dimension)}),t.shellSelect.value=this.shell,t.shellSelect.disabled=n,t.feelSelect.hidden=n,t.gradeSelect.value=this.grade;const h=this.picks[this.activeId]?.choice===this.choice,l=Object.values(this.picks).filter(c=>!!c.choice).length;t.pickBtn.setAttribute("aria-pressed",String(h)),t.pickBtn.textContent=h?`★ Picked (${l}/21)`:`☆ Pick (${l}/21)`;const d=wt.find(c=>c.id===this.shell);if(this.summaryEl.innerHTML=`
      <span><strong>${a.code} · Choice ${i.badge} (${i.dimension}): ${i.name}</strong> — ${i.summary}</span>
      <span style="font-family:var(--font-mono);font-size:10.5px;color:#8cb8dc;white-space:nowrap">${n?"Alt+0..4 · Alt+Q 4-Up":`Shell: ${d?.label??this.shell}`}</span>
    `,this.shellCtrl.setShell(n?"fullbleed":this.shell),this.shellCtrl.setActive(!n),this.conceptStageEl.hidden=!n,this.conceptStageEl.dataset.opticalGrade=this.grade,t.canvasHost3D.hidden=!o,t.canvasHost2D.hidden=!r,o){this.canvas2D?.setActive(!1),this.stage3D||(this.stage3D=new ln(t.canvasHost3D,{onLockChange:p=>this.onLockFrame(p),onDialDrag:(p,f)=>this.setConceptParams(this.tune01+p,this.tuneB01+f)}));const c=this.stage3D.loadConcept(this.activeId,this.choice);t.labelA.textContent=c.tuneLabel,t.labelB.textContent=c.tuneBLabel,t.camBtn.hidden=!1,t.orbitBtn.hidden=!1,t.backdropSelect.hidden=!1,t.alchemyBtn.hidden=!1,t.vectorsBtn.hidden=!1,t.hintEl.textContent="DRAG ORBIT · SHIFT+DRAG TUNE · SCROLL ZOOM",this.stage3D.setOpticalGrade(this.grade),this.stage3D.setBackdrop(this.backdropMode),this.stage3D.setAutoOrbit(this.autoOrbitOn),this.stage3D.setVectorsVisible(this.vectorsOn),this.pushConceptParams(),this.stage3D.setActive(!0)}else if(r){this.stage3D?.setActive(!1),this.canvas2D||(this.canvas2D=new ra(t.canvasHost2D,p=>this.onLockFrame(p),(p,f)=>this.setConceptParams(this.tune01+p,this.tuneB01+f)));const c=pn(this.activeId);t.labelA.textContent=c.tuneLabel,t.labelB.textContent=c.tuneBLabel,t.camBtn.hidden=!0,t.orbitBtn.hidden=!0,t.backdropSelect.hidden=!0,t.alchemyBtn.hidden=!0,t.vectorsBtn.hidden=!0,t.hintEl.textContent="DRAG PLATE TO TUNE · HOVER FOR 2.1× LOUPE",this.canvas2D.setInstrument(this.activeId),this.pushConceptParams(),this.canvas2D.setActive(!0)}else this.stage3D?.setActive(!1),this.canvas2D?.setActive(!1),this.gameplay.stop(),this.wipeOn&&this.setWipeCompare(!1);n&&(t.eyebrowEl.textContent=`${a.code} · CHOICE ${i.badge} · ${i.dimension}`,t.titleEl.textContent=i.name,t.descEl.textContent=i.summary),this.host.onConceptActiveChange(this.isConceptActive()),s&&this.host.onSyncUrl(),this.packCoord.refreshFeedbackSnapshot()}setWipeRatio(s){this.wipeRatio=Math.max(.12,Math.min(.88,s)),this.conceptStageEl.style.setProperty("--mgs-wipe-x",`${(this.wipeRatio*100).toFixed(2)}%`)}pushConceptParams(){const[s,t]=this.gameplay.mapDialInputs(this.tune01,this.tuneB01);this.stage3D?.setParams(s,t,this.warmth01),this.canvas2D?.setParams(s,t,this.warmth01)}onLockFrame(s){this.lock01=s;const t=performance.now(),a=this.lastTickMs?Math.min(.08,(t-this.lastTickMs)/1e3):.016;this.lastTickMs=t,this.warmthSweepOn&&(this.warmthSweepPhase+=a*.7,this.warmth01=.18+.72*(.5+.5*Math.cos(this.warmthSweepPhase)),this.pushConceptParams()),this.gameplay.tick(s,a),(this.gameplay.getMode()==="drift_pursuit"||this.gameplay.getMode()==="anomaly_bleed_rush"||this.gameplay.getMode()==="harmonic_cascade")&&this.pushConceptParams();const i=this.gameplay.getSnapshot();this.stage3D?.setGameplaySnapshot(i),this.canvas2D?.setGameplaySnapshot(i),this.dom.lockVal.textContent=i.completed?`GRADE ${i.grade}`:`${Math.round(s*100)}%`,this.dom.lockPill.classList.toggle("is-locked",s>=.82||i.completed)}renderGameplayUi(s){this.dom.playModeSelect.value=s.mode,this.dom.captureBtn.hidden=s.mode!=="pulse_rhythm"&&s.mode!=="anomaly_bleed_rush"||s.completed,this.dom.captureBtn.setAttribute("aria-pressed",String(s.pulseWindowOpen)),this.dom.audioBtn.setAttribute("aria-pressed",String(s.audioOn)),this.dom.audioBtn.textContent=s.audioOn?"♪ Tone ON":"♪ Tone",this.dom.lockLbl.textContent=s.active?s.statusLine:"RESONANCE"}applyPackPreset(s,t){const a=s.minigamePack;this.stopTour(),this.board.close(),this.quadCompare.close(),this.choice=a.choice,this.shell=a.shell,this.grade=a.grade,this.backdropMode=a.backdrop,this.pendingGameplayMode=a.gameplayMode,this.dom.gradeSelect.value=a.grade,this.dom.backdropSelect.value=a.backdrop,t||a.sampleId!==this.activeId?this.host.onLaunchInstrument(a.sampleId):(this.gameplay.startMode(a.gameplayMode),this.applyActiveMode(!0)),this.setOpticalAlchemy(a.alchemyB??"zeiss",a.alchemyBlend??0)}toggleTour(){if(this.tourTimer!==null){this.stopTour();return}this.dom.tourBtn.setAttribute("aria-pressed","true"),this.dom.tourBtn.textContent="■ Stop Tour";const s=()=>{const t=ks[this.tourIdx++%ks.length];t.grade&&this.setOpticalGrade(t.grade),this.choice=t.choice,this.host.onLaunchInstrument(t.id)};s(),this.tourTimer=window.setInterval(s,5200)}stopTour(){this.tourTimer!==null&&(window.clearInterval(this.tourTimer),this.tourTimer=null),this.dom.tourBtn.setAttribute("aria-pressed","false"),this.dom.tourBtn.textContent="🎬 Tour"}togglePick(){this.picks[this.activeId]?.choice===this.choice?delete this.picks[this.activeId]:this.picks[this.activeId]={choice:this.choice,shell:this.shell},Et(this.picks),this.applyActiveMode(!1)}pickInstrumentChoice(s,t){const a=xe(s);this.picks[s]={choice:t,shell:t==="a"?a.choices[1].recommendedShell??"split_console":"fullbleed"},Et(this.picks),s===this.activeId?this.setChoice(t):this.applyActiveMode(!1)}applyBoardPreset(s){this.picks=bn(s,this.picks),Et(this.picks),this.applyActiveMode(!1)}dispose(){this.disposed=!0,this.stopTour(),this.gameplay.dispose(),this.feelMutator.dispose(),this.packCoord.dispose(),this.quadCompare.dispose(),this.board.dispose(),this.stage3D?.dispose(),this.canvas2D?.dispose(),this.shellCtrl.dispose(),this.barEl.remove(),this.summaryEl.remove(),this.conceptStageEl.remove()}}const En=()=>typeof window<"u"&&(window.matchMedia?.("(pointer: coarse)").matches??!1);function Dn(e){const s=new Sa,t=new Ma,a=ja(),i=s.listCatalog(),o=new URLSearchParams(window.location.search);let r=o.get("mg")||"constellation_recall";s.listIds().includes(r)||(r=i[0]?.id??"wave_shaper");let n=Math.max(10,Math.min(95,Number(o.get("h")??85)||85)),h=Math.max(1,Math.min(6,Math.round(Number(o.get("shift")??a.get(r)?.shift??1)||1))),l=Math.max(.25,Math.min(1,Number(o.get("clarity")??.72)||.72)),d=Math.max(0,Math.min(3,Math.floor(Number(o.get("v"))||0)));const c=Math.max(1,Math.min(4,Math.floor(Number(o.get("stage"))||1)));let p=o.get("mobile")==="1",f=o.get("rail")==="0",m=o.get("clean")==="1",g=o.get("look")==="darkroom"?"darkroom":"observatory",u=!1,b=!0,v=o.get("iris"),y=o.get("review")==="1",x=null,S=null,w=null,k=null,P=0,C=0;t.setMuted(b),e.innerHTML=Vo({catalogCount:i.length,railHidden:f,mobilePreview:p});const _=M=>e.querySelector(M),T=_("#mgs-root");m&&T.classList.add("clean-mode");const A=_("#mgs-variant"),L=_("#minigame-overlay"),q=_("#minigame-mount"),W=_("#mg-instrument-code"),D=_("#mg-instrument-title"),Ve=_("#mg-instrument-sub"),ha=_("#mg-stage-label"),da=Array.from(e.querySelectorAll("#mg-stage-pips .mg-pip")),Qt=_("#mg-cue-whisper"),pa=_("#mg-hint-line"),Ne=_("#mg-helper-btn"),_t=_("#mgs-settings"),ma=_("#mgs-meta-line"),Jt=_("#mgs-result-line"),kt=_("#mgs-h-slider"),ua=_("#mgs-h-val"),Ct=_("#mgs-clr-slider"),fa=_("#mgs-clr-val"),ot=_("#mgs-shift-sel"),es=_("#mgs-fps"),ga=_("#mgs-viewport-wrap"),Be=new Pa(_("#mgs-sky")),ts=new ResizeObserver(()=>Be.resize());ts.observe(_("#mgs-stage-frame"));const se=Xa(e,Be),Ze=Ya(e,i,a,()=>({id:r,variant:d,look:g}),M=>{h=a.get(M)?.shift??h,se.close(),he(M)},o.get("group")==="verb"?"verb":"shift",ve),Me=Uo(e,i,a,()=>{Re(),ve()},(M,I)=>{h=a.get(M)?.shift??h,se.close(),d=I?Math.max(0,(s.getEntry(M)?.variants.length??4)-1):0,he(M,I?"last":1)}),Y=Za(e,Re),O=new In({root:e,stageFrame:_("#mgs-stage-frame"),onSyncUrl:ve,onConceptActiveChange:Re,onRefreshLiveState:()=>{x&&x.updateState?.(Tt(a.get(r)))},onLaunchInstrument:M=>{h=a.get(M)?.shift??h,se.close(),he(M)}},o),it=new _a(pa,{activeMinigame:()=>x,isHeld:()=>u||!!S||Y.isOpen()||Me.active()||O.isConceptActive()||document.hidden,isTouch:En});function Re(){const M=u||Y.isOpen()||Me.active()||O.isConceptActive()||document.hidden;x?.setPaused?.(M),Be.setActive(!M&&g==="observatory"),M&&t.stopInstrumentAudio(),_("#mgs-compare").disabled=Y.isOpen()||Me.active()||O.isConceptActive()||!x}function ge(M){u=M&&!Y.isOpen(),Ta(e,u),Re()}function Ie(M){_t.hidden=!M,_("#mgs-setup").setAttribute("aria-expanded",String(M))}function Tt(M){const I=Dt.shifts.find(Lt=>Lt.shift===h)??Dt.shifts[0],Q=I?.anomalyPhase?.minigameBleedIntensity??0,ae=M?.anomalyRole??"baseline",be=ae==="direct_anomaly"?1:ae==="boundary_bleed"?.65:.25;return O.transformLiveState({humanity:n,fieldLook:g,opticalFidelity:l,chaosDrift:14+(h-1)*10,shift:h,targetScale:M?.scaleClass??"star_system",anomalyRole:ae,fractalStage:I?.anomalyPhase?.fractalStage??h,anomalyBleed:Math.max(0,Math.min(1,Q*be)),maxHumanity:90,wavelengthNm:560,primarySiblingH:68,overseerSuspicion:0,prunedPersonas:0,proofFragments:[]})}function nt(){kt.value=String(Math.round(n)),ua.textContent=`${Math.round(n)}%`,Ct.value=String(Math.round(l*100)),fa.textContent=`${Math.round(l*100)}%`,ot.value=String(h),L.setAttribute("data-vibe",Aa(n).mode);for(const M of e.querySelectorAll("[data-h]"))M.setAttribute("aria-pressed",String(Number(M.dataset.h)===n));for(const M of e.querySelectorAll("[data-look]"))M.setAttribute("aria-pressed",String(M.dataset.look===g));_(".mgs-rail").inert=f||m,_("#mgs-btn-rail").setAttribute("aria-expanded",String(!f)),ma.textContent="S"+h+" · H "+Math.round(n)+"% · Clarity "+Math.round(l*100)+"%",Ne.disabled=u}function va(M){const I=M.stageIndex!==w?.stageIndex;w=M,La(da,ha,M),it.onHeartbeat(M),O.updateTelemetry({stageIndex:M.stageIndex,stageCount:M.stageCount??3,stageProgress:M.stageProgress??0}),I&&(e.querySelectorAll(".mgs-pass [data-stage]").forEach(Q=>{Q.hidden=Number(Q.dataset.stage)>(M.stageCount??3),Q.setAttribute("aria-pressed",String(Number(Q.dataset.stage)===M.stageIndex))}),ve()),Qt.textContent!==M.promptText&&(Qt.textContent=M.promptText),M.actionButton?(k=M.actionButton.id,Ne.textContent=M.actionButton.label,Ne.classList.remove("hidden"),Ne.classList.toggle("active",!!M.actionButton.active)):(k=null,Ne.classList.add("hidden"))}const ss=(M=r)=>{Ie(!1),se.close(),ge(!1),Y.hide(),Me.open(M),ve()};function At(){const M=s.getEntry(r);M&&(se.close(),ge(!1),Y.showEntry(M,a.get(r),h,n))}function rt(M){const I=s.getEntry(r);I&&(se.close(),ge(!1),Y.showExit(I,a.get(r),h,n,M))}function ve(){const M=new URL(window.location.href);M.searchParams.set("minigamestudio","1"),M.searchParams.set("mg",r),M.searchParams.set("h",String(Math.round(n))),M.searchParams.set("shift",String(h)),M.searchParams.set("v",String(d)),M.searchParams.set("stage",String(w?.stageIndex??1)),M.searchParams.set("clarity",String(l)),M.searchParams.set("look",g),M.searchParams.set("group",Ze.group());for(const[I,Q]of[["clean",m?"1":""],["rail",f?"0":""],["mobile",p?"1":""],["review",Me.active()?"1":""]])Q?M.searchParams.set(I,Q):M.searchParams.delete(I);M.searchParams.delete("iris"),O.appendUrlParams(M),window.history.replaceState({},"",M.toString())}async function he(M,I){if(!s.listIds().includes(M))return;M!==r&&se.close();const Q=++P;it.stop(),x?.destroy(),x=null,Y.hide(),ge(!1),S=null,w=null,Jt.textContent="",r=M;const ae=s.getEntry(M),be=a.get(M);if(!ae)return;const Lt=ae.variants[d%ae.variants.length]?.plateId??ae.platePool[0];if(await ka(Lt,320),Q!==P)return;const de=await s.createAsync(M);if(Q!==P)return;x=de;const lt=Is.find(Pe=>Pe.id===be?.targetId);lt&&Be.enterTarget(lt,l),A.replaceChildren(...ae.variants.map((Pe,ls)=>new Option("V"+(ls+1)+"  ·  "+Pe.label,String(ls)))),A.value=String(d);const rs=ae.variants[d];W.textContent=de.instrumentCode,D.textContent=(be?.targetTitle??de.title).toUpperCase(),Ve.textContent=de.title,Ze.render(!0),nt(),it.start(de),Ca(e,de,rs?.label,lt?.preScanBrief?.instrumentAction),O.onInstrumentChanged(M,n,{code:de.instrumentCode,title:de.title,subtitle:rs?.label??de.title,principle:lt?.preScanBrief?.instrumentAction??"",clarity:l,stageIndex:1,stageCount:3,stageProgress:.25}),de.mount({container:q,targetId:be?.targetId??M,targetName:be?.targetTitle??de.title,minigameId:M,state:Tt(be),iterationIndex:d,showcase:Be.getInstrumentBridge(),audio:t.getInstrumentHandle(),onTelemetry:va,onComplete:Pe=>{S=Pe,Jt.textContent=`${Pe.grade.toUpperCase()} · ${Math.round(Pe.accuracy*100)}% · ${Pe.elapsedSec.toFixed(1)}s`,rt(Pe)}}),Re(),(I==="last"||I&&I>1)&&as(I),v==="entry"?(v=null,At()):v==="exit"&&(v=null,rt(null)),y&&(y=!1,Me.open(r),ve())}function as(M){const I=x?.getSolvabilityHarness?.();if(!I)return;const Q=I.getDiagnostics().stageCount??3,ae=M==="last"?Q:Math.min(M,Q);for(let be=0;be<Q&&I.getDiagnostics().stage<ae;be++)I.solveStage(I.getDiagnostics().stage)}function os(M){x&&(S||M<=(w?.stageIndex??1)?he(r,M):(Y.hide(),ge(!1),as(M)))}function He(){x?.updateState?.(Tt(a.get(r))),Be.setOpticalFidelity(l),O.updateTelemetry({warmth:n,clarity:l}),nt(),ve()}function is(M){g=M,He(),Re(),Ze.render()}const ba=window.setInterval(()=>{const M=x?.getRenderStats?.();C=M?.frameMs?Math.round(1e3/M.frameMs):0,es.textContent=u||Y.isOpen()||Me.active()?"HOLD":C?C+" FPS":"—",es.title=M?"Render scale "+Math.round(M.resolutionScale*100)+"% · DPR "+M.dpr.toFixed(2):""},500);function ns(M){m=M,Ie(!1),se.close(),T.classList.toggle("clean-mode",m),nt(),ve()}_("#mgs-btn-rail").onclick=()=>{f=!f,T.classList.toggle("rail-hidden",f),se.close(),nt(),ve(),f||Ze.render(!0)},e.querySelectorAll("[data-h]").forEach(M=>M.onclick=()=>{n=Number(M.dataset.h),He()}),kt.oninput=()=>{n=Number(kt.value),He()},Ct.oninput=()=>{l=Number(Ct.value)/100,He()},ot.onchange=()=>{h=Number(ot.value),He(),ot.blur()},A.onchange=()=>{d=Number(A.value),A.blur(),he(r,w?.stageIndex)},e.querySelectorAll("[data-look]").forEach(M=>M.onclick=()=>is(M.dataset.look)),e.querySelectorAll(".mgs-pass [data-stage]").forEach(M=>M.onclick=()=>os(Number(M.dataset.stage))),_("#mgs-btn-solve").onclick=()=>{if(Y.isOpen()||u)return;const M=x?.getSolvabilityHarness?.();M&&M.solveStage(M.getDiagnostics().stage)},_("#mgs-btn-entry-iris").onclick=()=>{Ie(!1),At()},_("#mgs-btn-exit-iris").onclick=()=>{Ie(!1),rt(S)},_("#btn-enter-inspect").onclick=()=>Y.hide(),_("#mg-btn-log-dossier").onclick=()=>void he(r,1),_("#mgs-expand").onclick=()=>ns(!0),_("#mgs-setup").onclick=()=>Ie(_t.hidden),_("#mgs-compare").onclick=()=>{if(se.active()){se.close();return}u&&ge(!1);const M=[g,"V"+(d+1),"Pass "+w?.stageIndex,"H "+n+"%"].join(" · ");se.capture(M)&&is(g==="observatory"?"darkroom":"observatory")},_("#mgs-review-btn").onclick=()=>ss(),_("#mgs-btn-mobile").onclick=()=>{se.close(),p=!p,ga.classList.toggle("is-mobile",p),_("#mgs-btn-mobile").textContent=p?"Desktop":"844×390",ve()},_("#mgs-btn-mute").onclick=()=>{b=!b,b||t.unlock(),t.setMuted(b),_("#mgs-btn-mute").textContent=b?"SFX off":"SFX on"},_("#mgs-btn-restart").onclick=_("#mg-btn-close").onclick=()=>{Ie(!1),he(r)},_("#mg-btn-guide").onclick=()=>ge(!u),_("#mg-btn-guide-close").onclick=()=>ge(!1),Ne.onclick=()=>{!u&&!Y.isOpen()&&k&&x?.onHelperAction?.(k)},document.addEventListener("visibilitychange",Re),e.addEventListener("pointerdown",M=>{M.target.closest("#mgs-settings, #mgs-setup")||Ie(!1)}),e.addEventListener("click",M=>{M.detail&&document.activeElement instanceof HTMLButtonElement&&!document.activeElement.closest(".mgs-review")&&document.activeElement.blur()}),window.addEventListener("keydown",M=>{Me.active()||M.target instanceof HTMLInputElement||M.target instanceof HTMLSelectElement||M.isComposing||M.defaultPrevented||(M.key==="Escape"?_t.hidden?u?ge(!1):Y.isOpen()&&S?he(r):Y.isOpen()?Y.hide():se.active()?se.close():m&&ns(!1):Ie(!1):Y.isOpen()&&(M.code==="Space"||M.key==="Enter")?(M.preventDefault(),M.repeat||(Y.isExitOpen()?he(r):Y.hide())):(M.key==="?"||M.key==="/")&&!M.repeat?ge(!u):M.altKey&&M.code==="KeyL"?(M.preventDefault(),_("#mgs-btn-rail").click()):M.altKey&&(M.key==="ArrowLeft"||M.key==="ArrowRight")&&(M.preventDefault(),Ze.cycle(M.key==="ArrowLeft"?-1:1)))}),window.__mgStudio={async launch(M,I){if(!s.listIds().includes(M))throw new Error("Unknown instrument");M!==r&&(h=a.get(M)?.shift??h),I?.look&&(g=I.look),I?.h!==void 0&&(n=I.h),I?.shift!==void 0&&(h=I.shift),I?.clarity!==void 0&&(l=I.clarity),I?.variant!==void 0&&(d=Math.min(3,Math.max(0,Math.floor(I.variant)||0))),await he(M,I?.stage)},setStage:os,solveStage(M){const I=x?.getSolvabilityHarness?.();I&&I.solveStage(M??I.getDiagnostics().stage)},setWarmth(M){n=M,He()},showIris(M){M==="entry"?At():M==="exit"?rt(S):Y.hide()},openReview:ss,closeReview(){Me.close()},setViewChoice:M=>O.setChoice(M),setLayoutShell:M=>O.setShell(M),setOpticalGrade:M=>O.setOpticalGrade(M),setOpticalAlchemy:(M,I)=>O.setOpticalAlchemy(M,I),setBackdropMode:M=>O.setBackdropMode(M),setVectorsVisible:M=>O.setVectorsVisible(M),setGameplayMode:M=>O.setGameplayMode(M),triggerPulseCapture:()=>O.triggerPulseCapture(),setFeelMutator:M=>O.setFeelMutator(M),applyThemePack:M=>O.applyThemePack(M),openFeedbackDrawer:()=>O.openFeedbackDrawer(),openQuadCompare:(M,I)=>O.openQuadCompare(M,I),openProposalsBoard:M=>O.openProposalsBoard(M),setWipeCompare:(M,I)=>O.setWipeCompare(M,I),setConceptParams:(M,I,Q,ae)=>O.setConceptParams(M,I,Q,ae),getViewInfo:()=>O.getViewInfo(),getInfo(){const M=x?.getSolvabilityHarness?.().getDiagnostics();return{id:x?.id??null,stage:M?.stage??1,stageCount:M?.stageCount??3,stageProgress:M?.stageProgress??0,completed:M?.completed??!1,lastResult:S,promptText:w?.promptText??"",helperLabel:w?.actionButton?.label??"",variantTag:w?.variantTag??"",fps:C,look:g}},listIds:()=>s.listIds()},window.addEventListener("beforeunload",()=>{it.stop(),ts.disconnect(),window.clearInterval(ba),x?.destroy(),O.dispose(),Be.dispose(),Y.dispose()}),O.applyInitialPackIfPresent()||he(r,c)}export{Dn as mountMinigameStudio};
