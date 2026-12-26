import{s as tt,a as Nt,u as Rt,M as qt,p as ct,A as Ft,H as Ht,b as Dt,r as Bt,O as gt,g as Ot,d as Gt,c as Ut}from"./index-ouKuihlh.js";import"./inkjs-e9SinVU-.js";import"./three-Bv8Ov1_J.js";const Vt={constellation_recall:"trace",blink_spotter:"trace",parallax_depth:"trace",supernova_echoes:"trace",einstein_cross:"trace",lens_focus:"align",coronagraph_mask:"align",polarization_filter:"align",radio_triangulation:"align",horizon_seam_stitcher:"align",gravity_slingshot:"align",wave_shaper:"tune",pulsar_echo:"tune",exoplanet_transit:"tune",binary_mass_scale:"tune",cepheid_ladder:"tune",michelson_fringe:"tune",spectral_prism:"mix",light_dispersion:"mix",exposure_stacker:"mix",multiband_loupe:"mix"},mt={trace:"TRACE · Recall & Motion",align:"ALIGN · Rotate & Focus",tune:"TUNE · Phase & Timing",mix:"MIX · Spectrum & Stack"};function jt(){const l=new Map;for(const o of tt.shifts){for(const r of o.requiredTargets)l.set(r,{shift:o.shift,required:!0});for(const r of o.optionalTargets)l.set(r,{shift:o.shift,required:!1})}const h=new Map;for(const o of Nt){const r=l.get(o.id)??{shift:1,required:!0},E=o.anomalyRole??"baseline",u=o.scaleClass??"star_system";h.set(o.minigameId,{id:o.minigameId,shift:r.shift,required:r.required,targetId:o.id,targetTitle:o.label??o.id,anomalyRole:E,scaleClass:u,verb:Vt[o.minigameId]??"align"})}return h}function Wt(l){const{catalogCount:h,groupMode:o,railHidden:r,mobilePreview:E,muted:u,humanity:i,shift:c,clarity:m,variantIdx:S}=l;return`
    <div class="mgs-root ${r?"rail-hidden":""}" id="mgs-root">
      <aside class="mgs-rail" aria-label="Cosmic Instruments">
        <div class="mgs-rail-head">
          <div class="mgs-brand">
            <span class="mgs-brand-title">INSTRUMENT STUDIO · ${h}</span>
            <a class="mgs-brand-link" href="?dev=1">GAME</a>
          </div>
          <div class="mgs-group-toggle">
            <button class="mgs-chip ${o==="shift"?"active":""}" data-group="shift" type="button">By Shift</button>
            <button class="mgs-chip ${o==="verb"?"active":""}" data-group="verb" type="button">By Verb</button>
          </div>
        </div>
        <div class="mgs-list" id="mgs-list"></div>
      </aside>

      <main class="mgs-main">
        <div class="mgs-toolbar">
          <button class="mgs-chip" id="mgs-btn-rail" type="button" title="Toggle sidebar [Tab]">${r?"▸ LIST":"◂ LIST"}</button>
          <div class="mgs-tool-group">
            <span class="mgs-tool-label">H%</span>
            <button class="mgs-chip" data-h="85" type="button">W</button>
            <button class="mgs-chip" data-h="55" type="button">M</button>
            <button class="mgs-chip" data-h="22" type="button">C</button>
            <input class="mgs-tool-range" id="mgs-h-slider" type="range" min="10" max="95" value="${i}" />
            <span class="mgs-tool-val" id="mgs-h-val">${Math.round(i)}%</span>
          </div>
          <div class="mgs-tool-group">
            <span class="mgs-tool-label">SH</span>
            <select class="mgs-chip" id="mgs-shift-sel">
              ${[1,2,3,4,5,6].map(d=>`<option value="${d}" ${d===c?"selected":""}>S${d}</option>`).join("")}
            </select>
          </div>
          <div class="mgs-tool-group">
            <span class="mgs-tool-label">CLR</span>
            <input class="mgs-tool-range" id="mgs-clr-slider" type="range" min="25" max="100" value="${Math.round(m*100)}" />
            <span class="mgs-tool-val" id="mgs-clr-val">${Math.round(m*100)}%</span>
          </div>
          <div class="mgs-tool-group">
            <span class="mgs-tool-label">VAR</span>
            ${[0,1,2,3].map(d=>`<button class="mgs-chip ${d===S?"active":""}" data-var="${d}" type="button">V${d+1}</button>`).join("")}
          </div>
          <div class="mgs-tool-group">
            <span class="mgs-tool-label">STG</span>
            ${[1,2,3,4].map(d=>`<button class="mgs-chip" data-stage="${d}" type="button">${d}</button>`).join("")}
          </div>
          <span class="mgs-spacer"></span>
          <div class="mgs-tool-group">
            <button class="mgs-chip" id="mgs-btn-solve" type="button">Solve Stg</button>
            <button class="mgs-chip" id="mgs-btn-entry-iris" type="button">Entry Iris</button>
            <button class="mgs-chip" id="mgs-btn-exit-iris" type="button">Exit Iris</button>
            <button class="mgs-chip" id="mgs-btn-mobile" type="button">${E?"Desktop":"844×390"}</button>
            <button class="mgs-chip" id="mgs-btn-mute" type="button">${u?"SFX Off":"SFX On"}</button>
            <button class="mgs-chip" id="mgs-btn-restart" type="button">↻</button>
          </div>
        </div>

        <div class="mgs-viewport-wrap ${E?"is-mobile":""}" id="mgs-viewport-wrap">
          <div class="mgs-stage-frame" id="mgs-stage-frame">
            <div class="minigame-overlay" id="minigame-overlay" data-vibe="warm">
              <div class="mg-top-hud">
                <div class="mg-top-left">
                  <span class="mg-code-pill" id="mg-instrument-code"></span>
                  <span class="mg-title-inline" id="mg-instrument-title"></span>
                  <span class="mg-instrument-sub" id="mg-instrument-sub"></span>
                  <div class="mg-stage-group" aria-label="Stage progress">
                    <div class="mg-stage-pips" id="mg-stage-pips">
                      <span class="mg-pip active" data-stage="1"></span>
                      <span class="mg-pip" data-stage="2"></span>
                      <span class="mg-pip" data-stage="3"></span>
                      <span class="mg-pip hidden" data-stage="4"></span>
                    </div>
                    <span class="mg-stage-label" id="mg-stage-label">PASS I · COARSE</span>
                  </div>
                </div>
                <div class="mg-top-right">
                  <button class="mg-console-btn mg-guide-btn" id="mg-btn-guide" type="button" aria-label="Instrument Field Guide">?</button>
                  <button class="mg-console-btn" id="mg-btn-close" type="button">RESET</button>
                </div>
              </div>
              <aside class="mg-field-guide-card hidden" id="mg-field-guide-card" aria-label="Instrument Field Guide">
                <div class="mg-guide-head">
                  <strong id="mg-guide-title">INSTRUMENT GUIDE</strong>
                  <button class="mg-console-btn" id="mg-btn-guide-close" type="button">CLOSE</button>
                </div>
                <p><strong>PHYSICAL PRINCIPLE:</strong> <span id="mg-guide-principle"></span></p>
                <p><strong>VISUAL GOAL:</strong> <span id="mg-guide-goal"></span></p>
                <p><strong>COGNITIVE EFFECT:</strong> <span id="mg-guide-warmth"></span></p>
                <p><strong>CONTROLS:</strong> <span id="mg-guide-controls"></span></p>
              </aside>
              <div id="minigame-mount"></div>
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
                    <button class="iris-shutter-cta" id="btn-enter-inspect" type="button">${Rt.sky.calibrateCtaFallback}</button>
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
                <div class="mg-cue-line" id="mg-cue-whisper"></div>
                <div class="mg-hint-line hidden" id="mg-hint-line"></div>
                <button class="mg-console-btn mg-helper-btn hidden" id="mg-helper-btn" type="button"></button>
              </div>
            </div>
          </div>
        </div>

        <footer class="mgs-statusbar">
          <span class="mgs-status-pill" id="mgs-fps">-- FPS</span>
          <span id="mgs-meta-line">—</span>
          <span class="mgs-status-warn" id="mgs-result-line"></span>
          <span class="mgs-spacer"></span>
          <button class="mgs-rate-btn" data-rate="good" type="button" title="Feels great">GOOD</button>
          <button class="mgs-rate-btn" data-rate="meh" type="button" title="Needs polish">MEH</button>
          <button class="mgs-rate-btn" data-rate="bad" type="button" title="Needs rebuild">WEAK</button>
          <input class="mgs-note-input" id="mgs-note-input" type="text" placeholder="Quick note for this instrument…" />
        </footer>
      </main>
    </div>
  `}const ut="instance1419.minigame_studio.reviews.v1",Z=l=>l.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),pt=()=>typeof window<"u"&&(window.matchMedia?.("(pointer: coarse)").matches??!1);function Yt(l){const h=new qt,o=new Ft,r=jt(),E=h.listCatalog(),u=new URLSearchParams(window.location.search);let i=u.get("mg")||"constellation_recall";h.getEntry(i)||(i=E[0]?.id??"wave_shaper");let c=Math.max(10,Math.min(95,Number(u.get("h")??85)||85)),m=Math.max(1,Math.min(6,Math.round(Number(u.get("shift")??r.get(i)?.shift??1)||1))),S=Math.max(.25,Math.min(1,Number(u.get("clarity")??.72)||.72)),d=Math.max(0,Math.floor(Number(u.get("v")??0)||0));const vt=Math.max(1,Math.min(4,Math.floor(Number(u.get("stage")??1)||1)));let I=u.get("mobile")==="1",T=u.get("rail")==="0";const ht=u.get("clean")==="1";let H=u.get("group")==="verb"?"verb":"shift",C=!0,P=u.get("iris"),b=null,M=null,$=null,k=null,A=null,N=null,D=0,B=0,O=0,et=performance.now(),G=0;const L=ct.loadState(ut)??{},st=()=>ct.saveState(ut,L);o.setMuted(C),l.innerHTML=Wt({catalogCount:E.length,groupMode:H,railHidden:T,mobilePreview:I,muted:C,humanity:c,shift:m,clarity:S,variantIdx:d});const s=t=>l.querySelector(t),at=s("#mgs-root");ht&&at.classList.add("clean-mode");const it=s("#mgs-list"),bt=s("#minigame-overlay"),ft=s("#minigame-mount"),yt=s("#mg-instrument-code"),Et=s("#mg-instrument-title"),St=s("#mg-instrument-sub"),wt=s("#mg-stage-label"),Lt=Array.from(l.querySelectorAll("#mg-stage-pips .mg-pip")),xt=s("#mg-cue-whisper"),nt=s("#mg-hint-line"),_=s("#mg-helper-btn"),U=s("#mg-field-guide-card"),R=s("#reticle-brief"),q=s("#mg-capture-finale"),Ct=s("#mgs-meta-line"),lt=s("#mgs-result-line"),V=s("#mgs-note-input"),j=s("#mgs-h-slider"),It=s("#mgs-h-val"),W=s("#mgs-clr-slider"),Tt=s("#mgs-clr-val"),X=s("#mgs-shift-sel"),Mt=s("#mgs-fps"),$t=s("#mgs-viewport-wrap"),ot=new Ht(()=>Gt(b?.getFieldGuide?.(),pt()));function rt(t){const e=tt.shifts.find(p=>p.shift===m)??tt.shifts[0],a=e?.anomalyPhase?.minigameBleedIntensity??0,n=t?.anomalyRole??"baseline",g=n==="direct_anomaly"?1:n==="boundary_bleed"?.65:.25;return{humanity:c,opticalFidelity:S,chaosDrift:14+(m-1)*10,shift:m,targetScale:t?.scaleClass??"star_system",anomalyRole:n,fractalStage:e?.anomalyPhase?.fractalStage??m,anomalyBleed:Math.max(0,Math.min(1,a*g)),maxHumanity:90,wavelengthNm:560,primarySiblingH:68,overseerSuspicion:0,prunedPersonas:0,proofFragments:[]}}function K(){const t=[...E],e=new Map;if(H==="shift"){t.sort((a,n)=>{const g=r.get(a.id),p=r.get(n.id);return(g?.shift??9)-(p?.shift??9)||Number(p?.required??!1)-Number(g?.required??!1)});for(const a of t){const n=`Shift ${r.get(a.id)?.shift??"?"}`;(e.get(n)??e.set(n,[]).get(n)).push(a)}}else{["trace","align","tune","mix"].forEach(a=>e.set(mt[a],[]));for(const a of t)e.get(mt[r.get(a.id)?.verb??"align"]).push(a)}it.innerHTML=Array.from(e.entries()).filter(([,a])=>a.length>0).map(([a,n])=>{const g=n.map(p=>{const f=r.get(p.id),v=L[p.id],w=v?.rating==="good"?"✓":v?.rating==="meh"?"◐":v?.rating==="bad"?"!":"",Pt=v?.rating==="good"?"#8be9c0":v?.rating==="meh"?"#ffb86c":"#e27880";return`<button class="mgs-item ${p.id===i?"active":""}" data-mg-id="${p.id}" type="button">
              <span class="mgs-item-left">
                <span class="mgs-item-code-row"><span>${Z(p.instrumentCode)}</span><span class="mgs-item-role">${f?f.required?"REQ":"OPT":""} · S${f?.shift??"?"}</span></span>
                <span class="mgs-item-title">${Z(p.title)}</span>
              </span>
              ${w?`<span class="mgs-item-badge" style="color:${Pt}">${w}</span>`:""}
            </button>`}).join("");return`<div class="mgs-group-label">${Z(a)}</div>${g}`}).join("")}function Q(){j.value=String(Math.round(c)),It.textContent=`${Math.round(c)}%`,W.value=String(Math.round(S*100)),Tt.textContent=`${Math.round(S*100)}%`,X.value=String(m),bt.setAttribute("data-vibe",Ot(c).mode),l.querySelectorAll("[data-h]").forEach(e=>e.classList.toggle("active",Math.abs(Number(e.dataset.h)-c)<8)),l.querySelectorAll("[data-var]").forEach(e=>e.classList.toggle("active",Number(e.dataset.var)===d));const t=L[i]??{};l.querySelectorAll(".mgs-rate-btn").forEach(e=>e.classList.toggle("active",e.dataset.rate===t.rating)),V.value=t.note??""}function kt(t){A=t;const e=t.stageCount??3;wt.textContent=t.stageLabel,Lt.forEach((n,g)=>{n.classList.toggle("hidden",g+1>e),n.classList.toggle("done",g+1<t.stageIndex),n.classList.toggle("active",g+1===t.stageIndex)}),xt.textContent=t.promptText,t.actionButton?(N=t.actionButton.id,_.textContent=t.actionButton.label,_.classList.remove("hidden"),_.classList.toggle("active",!!t.actionButton.active)):(N=null,_.classList.add("hidden")),l.querySelectorAll("[data-stage]").forEach(n=>n.classList.toggle("active",Number(n.dataset.stage)===t.stageIndex));const a=ot.observe(t.stageIndex,t.stageProgress,performance.now()/1e3);nt.textContent=a.hint?.text??"",nt.classList.toggle("hidden",!a.hint)}const Y=()=>{R.classList.add("hidden"),q.classList.add("hidden"),M?.hide(),$?.hide()};function z(){const t=h.getEntry(i),e=r.get(i);t&&(q.classList.add("hidden"),$?.hide(),R.classList.remove("hidden"),s("#reticle-brief-meta").textContent=`${t.instrumentCode} · SHIFT ${e?.shift??m} · ${e?.required?"REQUIRED":"OPTIONAL"}`,s("#reticle-brief-title").textContent=e?.targetTitle??t.title,s("#reticle-brief-why").textContent=t.physicalPrinciple,s("#reticle-brief-how").textContent=t.subtitle,M??=new gt(R,s("#reticle-brief-canvas-mount")),M.show({mode:"entry",minigameId:i,phase:"locked",accentTone:c<45?"cold":"warm"}))}function F(t){const e=h.getEntry(i),a=r.get(i);if(!e)return;R.classList.add("hidden"),M?.hide(),q.classList.remove("hidden");const n=t?.grade==="partial"?"partial":"clean";s("#mg-finale-grade").textContent=`SHIFT ${a?.shift??m}`,s("#mg-finale-outcome").textContent=n==="clean"?"CLEAN LOCK":"ASSISTED LOCK",s("#mg-finale-outcome").dataset.grade=n,s("#mg-finale-gain").textContent=(a?.targetTitle??e.title).toUpperCase(),s("#mg-finale-snippet").textContent=t?.dossierSnippet??e.physicalPrinciple,$??=new gt(q,s("#mg-finale-canvas-mount")),$.show({mode:"exit",minigameId:i,phase:"exit",grade:n,accentTone:c<45?"cold":"warm",shiftPips:[{required:!0,done:!0,justEarned:!0,grade:n},{required:!0,done:!1,justEarned:!1},{required:!1,done:!1,justEarned:!1}]})}function At(){const t=new URL(window.location.href);t.searchParams.set("minigamestudio","1"),t.searchParams.set("mg",i),t.searchParams.set("h",String(Math.round(c))),t.searchParams.set("shift",String(m)),t.searchParams.set("v",String(d)),window.history.replaceState({},"",t.toString())}async function y(t,e){const a=++D;b?.destroy(),b=null,Y(),U.classList.add("hidden"),ot.reset(),k=null,A=null,lt.textContent="",i=t;const n=h.getEntry(t),g=r.get(t);if(!n)return;const p=n.variants[d%n.variants.length]?.plateId??n.platePool[0];if(await Dt(p,320),a!==D)return;const f=await h.createAsync(t);if(a!==D)return;b=f,Ut(!1),yt.textContent=f.instrumentCode,Et.textContent=(g?.targetTitle??f.title).toUpperCase(),St.textContent=f.title,Ct.textContent=`${f.instrumentCode} · ${Bt(t).mode} · S${g?.shift??"?"} ${g?.required?"REQ":"OPT"} · V${d+1}`,K(),Q(),At(),f.mount({container:ft,targetId:g?.targetId??t,targetName:g?.targetTitle??f.title,minigameId:t,state:rt(g),iterationIndex:d,showcase:null,audio:o,onTelemetry:kt,onComplete:w=>{k=w,lt.textContent=`${w.grade.toUpperCase()} · ${Math.round(w.accuracy*100)}% · ${w.elapsedSec.toFixed(1)}s`,F(w)}});const v=f.getFieldGuide?.();v&&(s("#mg-guide-title").textContent=v.title,s("#mg-guide-principle").textContent=v.physicalPrinciple,s("#mg-guide-goal").textContent=v.goalSummary,s("#mg-guide-warmth").textContent=v.warmthEffect,s("#mg-guide-controls").textContent=pt()?v.controlsTouch:v.controlsDesktop),e&&e>1&&J(e),P==="entry"?(P=null,z()):P==="exit"&&(P=null,F(null))}function J(t){const e=b?.getSolvabilityHarness?.();if(!e||t>(e.getDiagnostics().stageCount??3))return;if(t===1){y(i,1);return}let a=0;for(;e.getDiagnostics().stage<t&&!e.getDiagnostics().completed&&a++<5;)e.solveStage(e.getDiagnostics().stage)}const x=()=>{b?.updateState?.(rt(r.get(i))),Q()},dt=()=>{O++,G=requestAnimationFrame(dt)};G=requestAnimationFrame(dt);const _t=window.setInterval(()=>{const t=performance.now(),e=(t-et)/1e3;e>.25&&(B=Math.round(O/e),Mt.textContent=`${B} FPS`,O=0,et=t)},500);it.addEventListener("click",t=>{const e=t.target.closest("[data-mg-id]");e?.dataset.mgId&&(m=r.get(e.dataset.mgId)?.shift??m,y(e.dataset.mgId,1))}),l.querySelectorAll("[data-group]").forEach(t=>t.addEventListener("click",()=>{H=t.dataset.group==="verb"?"verb":"shift",l.querySelectorAll("[data-group]").forEach(e=>e.classList.toggle("active",e===t)),K()})),s("#mgs-btn-rail").addEventListener("click",()=>{T=!T,at.classList.toggle("rail-hidden",T),s("#mgs-btn-rail").textContent=T?"▸ LIST":"◂ LIST"}),l.querySelectorAll("[data-h]").forEach(t=>t.addEventListener("click",()=>{c=Number(t.dataset.h),x()})),j.addEventListener("input",()=>{c=Number(j.value),x()}),W.addEventListener("input",()=>{S=Number(W.value)/100,x()}),X.addEventListener("change",()=>{m=Number(X.value),x()}),l.querySelectorAll("[data-var]").forEach(t=>t.addEventListener("click",()=>{d=Number(t.dataset.var),y(i,1)})),l.querySelectorAll("[data-stage]").forEach(t=>t.addEventListener("click",()=>J(Number(t.dataset.stage)))),s("#mgs-btn-solve").addEventListener("click",()=>{const t=b?.getSolvabilityHarness?.();t&&t.solveStage(t.getDiagnostics().stage)}),s("#mgs-btn-entry-iris").addEventListener("click",z),s("#mgs-btn-exit-iris").addEventListener("click",()=>F(k)),s("#btn-enter-inspect").addEventListener("click",Y),s("#mg-btn-log-dossier").addEventListener("click",()=>void y(i,1)),s("#mgs-btn-mobile").addEventListener("click",()=>{I=!I,$t.classList.toggle("is-mobile",I),s("#mgs-btn-mobile").textContent=I?"Desktop":"844×390"}),s("#mgs-btn-mute").addEventListener("click",()=>{C=!C,o.setMuted(C),s("#mgs-btn-mute").textContent=C?"SFX Off":"SFX On"}),s("#mgs-btn-restart").addEventListener("click",()=>void y(i,1)),s("#mg-btn-close").addEventListener("click",()=>void y(i,1)),s("#mg-btn-guide").addEventListener("click",()=>U.classList.toggle("hidden")),s("#mg-btn-guide-close").addEventListener("click",()=>U.classList.add("hidden")),_.addEventListener("click",()=>{N&&b?.onHelperAction?.(N)}),l.querySelectorAll(".mgs-rate-btn").forEach(t=>t.addEventListener("click",()=>{const e=t.dataset.rate,a=L[i]??{};L[i]={...a,rating:a.rating===e?void 0:e},st(),Q(),K()})),V.addEventListener("input",()=>{L[i]={...L[i]??{},note:V.value},st()}),window.addEventListener("keydown",t=>{t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement||(t.key==="Tab"?(t.preventDefault(),s("#mgs-btn-rail").click()):t.key==="r"||t.key==="R"?y(i,1):t.key==="w"||t.key==="W"?(c=85,x()):(t.key==="c"||t.key==="C")&&(c=22,x()))}),window.__mgStudio={async launch(t,e){e?.h!==void 0&&(c=e.h),e?.shift!==void 0&&(m=e.shift),e?.clarity!==void 0&&(S=e.clarity),e?.variant!==void 0&&(d=e.variant),await y(t,e?.stage)},setStage:J,solveStage(t){const e=b?.getSolvabilityHarness?.();e&&e.solveStage(t??e.getDiagnostics().stage)},setWarmth(t){c=t,x()},showIris(t){t==="entry"?z():t==="exit"?F(k):Y()},getInfo(){const t=b?.getSolvabilityHarness?.().getDiagnostics();return{id:b?.id??null,stage:t?.stage??1,stageCount:t?.stageCount??3,stageProgress:t?.stageProgress??0,completed:t?.completed??!1,lastResult:k,promptText:A?.promptText??"",helperLabel:A?.actionButton?.label??"",variantTag:A?.variantTag??"",fps:B}},listIds:()=>h.listIds()},window.addEventListener("beforeunload",()=>{cancelAnimationFrame(G),window.clearInterval(_t),b?.destroy(),M?.dispose(),$?.dispose()}),y(i,vt)}export{Yt as mountMinigameStudio};
