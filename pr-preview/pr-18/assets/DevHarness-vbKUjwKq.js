import{aP as h,aQ as P,aR as C,aS as f,aT as g,aU as T,aV as Y,aW as et,ay as at}from"./index-D96Y-hqb.js";import"./inkjs-e9SinVU-.js";import"./three-elRUH5Li.js";function S(n){n.clearTimers(),n.voice.stop(),n.suppressMinigamePullback=!0,n.minigameHost.destroy(),n.suppressMinigamePullback=!1,n.activeMinigameTargetId=null,n.closeSiblingComms(),n.hideCommsToast(),n.hideInstrumentBrief(),n.wakeupCanvas.setActive(!1),n.endgameCinema.hide()}const st=new Map(Y.anomalies.map(n=>[n.id,n])),it=new Map(et.minigames.map(n=>[n.id,{instrumentCode:n.instrumentCode,physicalPrinciple:n.physicalPrinciple}])),ot=["carina_rift_nebula","fomalhaut_glare_well","compact_binary_scale","tycho_echo_shell","einstein_cross_quasar"];function j(n){return[...new Set(n)]}function nt(n){if(n==="cold_complete")return{humanity:22,maxHumanity:36,prunedPersonas:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],anomalyProgress:96,opticalFidelity:.96,primarySiblingH:76,secondarySiblingFound:!0,targetIds:Y.anomalies.map(a=>a.id),slewTargetId:"horizon_facet_stitch"};if(n==="whole_incomplete"){const a=f.shifts.filter(s=>s.shift<=5).flatMap(s=>s.requiredTargets);return{humanity:90,maxHumanity:90,prunedPersonas:[],anomalyProgress:56,opticalFidelity:.55,primarySiblingH:26,secondarySiblingFound:!1,targetIds:j([...a,"epoch_trajectory_seam"]),slewTargetId:"sol_centauri_bearing"}}const t=f.shifts.flatMap(a=>a.requiredTargets);return{humanity:72,maxHumanity:72,prunedPersonas:["phantom_afternoon_stranger"],anomalyProgress:84,opticalFidelity:.72,primarySiblingH:48,secondarySiblingFound:!0,targetIds:j([...t,...ot]),slewTargetId:"horizon_facet_stitch"}}function rt(n){const t={},a=[],s=[];for(const i of n){const o=st.get(i);if(!o)continue;const l=it.get(o.minigameId),d=`proof_${o.id}`;t[o.id]="clean",a.push(d),s.push({id:d,targetId:o.id,instrumentCode:l?.instrumentCode??"OPT",title:o.label,principle:l?.physicalPrinciple??o.postScanEcho?.dossierFinding??o.description,snippet:o.postScanEcho?.dossierFinding??o.description,grade:"clean"})}return{decodedGrades:t,proofFragments:a,proofDossier:s}}function I(n,t,a=!1){S(n),n.endingView.hide(),n.signalComposerView.close(),n.optics.setAmbientDrift(!1);const s=nt(t),{decodedGrades:i,proofFragments:o,proofDossier:l}=rt(s.targetIds);n.store.patch({shift:6,mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1,elapsedRealYears:27.5,scannedAnomalyIds:[...s.targetIds],decodedMinigameTargets:[...s.targetIds],decodedGrades:i,proofFragments:o,proofDossier:l,dreamPersonaCache:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],prunedPersonas:s.prunedPersonas,humanity:s.humanity,maxHumanity:s.maxHumanity,opticalFidelity:s.opticalFidelity,anomalyProgress:s.anomalyProgress,primarySiblingH:s.primarySiblingH,secondarySiblingFound:s.secondarySiblingFound,wavelengthNm:1460,composedSignal:null,endingId:null,endingVariant:null}),n.setDevAnomalyOverride(null),n.optics.slewToAnomaly(s.slewTargetId),a&&n.signalComposerView.open()}function ut(n){const t=n;return{openMode:a=>{t.audio.playCue("boot_click"),S(t),a==="dream_2d"?t.enterDreamVariant("current"):a==="boot"?(t.store.patch({mode:"boot",activeTargetId:null,overseerAuditActive:!1}),t.enterTitleOverlay(!0)):(t.optics.setAmbientDrift(!1),t.store.patch({mode:a,activeTargetId:null,overseerAuditActive:!1}))},jumpToIntroStage:a=>{if(S(t),a==="prologue")t.store.patch({mode:"boot",introStage:"prologue",activeTargetId:null}),t.enterPrologueBreath();else if(a==="title")t.store.patch({mode:"boot",introStage:"title",activeTargetId:null}),t.enterTitleOverlay(!0);else if(a==="scan_target_1")t.hasDraggedSkyInIntro=!1,t.zoomHintUnlocked=!1,t.root.querySelector(".stage")?.classList.remove("is-zoom-hint-ready"),t.store.patch({mode:"waking_3d",introStage:"scan_target_1",wavelengthNm:560,activeTargetId:null}),t.optics.pullInToTarget1(),t.startIdleDragHintTimer();else if(a==="scan_target_calib2"){const s=t.store.getState().scannedAnomalyIds.includes(g)?t.store.getState().scannedAnomalyIds:[...t.store.getState().scannedAnomalyIds,g],i=t.store.getState().decodedMinigameTargets.includes(g)?t.store.getState().decodedMinigameTargets:[...t.store.getState().decodedMinigameTargets,g];t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"scan_target_calib2",scannedAnomalyIds:s,decodedMinigameTargets:i,activeTargetId:null}),t.showSkyGuidanceWhisper("psyche_clinical","Home bearing locked. Sweep to [[target:fraunhofer_prism_knot::M57 Spectral Shell]] to match its wavelength spectrum.")}else if(a==="mg_1_done"){const s=new Set(t.store.getState().scannedAnomalyIds);s.add(g),s.add(T);const i=new Set(t.store.getState().decodedMinigameTargets);i.add(g),i.add(T),t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"mg_1_done",scannedAnomalyIds:[...s],decodedMinigameTargets:[...i],activeTargetId:null}),t.showProactiveCommsToast(h.commsToast.introTeaser)}else if(a==="scan_target_2")t.optics.setAmbientDrift(!1),t.vernierNudgeActive=!0,t.root.querySelector("#vernier-dock")?.classList.add("is-ir-nudge"),t.store.patch({mode:"waking_3d",introStage:"scan_target_2",activeTargetId:null});else if(a==="mg_2_done"){const s=new Set(t.store.getState().scannedAnomalyIds);s.add(g),s.add(T),s.add(C);const i=new Set(t.store.getState().decodedMinigameTargets);i.add(g),i.add(T),i.add(C),t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"mg_2_done",scannedAnomalyIds:[...s],decodedMinigameTargets:[...i],activeTargetId:null}),t.pendingShift1SecondCall=!0,t.activeCommsSnapshot=null,t.openSiblingComms()}else t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"complete",activeTargetId:null})},jumpToShift:a=>{const s=Math.max(1,Math.min(f.shifts.length,Math.round(a)));S(t);const i=t.store.getState(),o=f.shifts.find(m=>m.shift===s-1),l=s===1?0:o?.minAnomalyForNextShift??(s-1)*15,d=s===1?i.anomalyProgress:Math.max(i.anomalyProgress,l),u=i.mode==="dream_2d"?"dream_2d":"waking_3d";u==="waking_3d"&&t.optics.setAmbientDrift(!1),t.store.patch({mode:u,introStage:"complete",shift:s,anomalyProgress:d,activeTargetId:null})},launchKnot:(a,s)=>{if(!(s==="comms"?t.commsDialogue:t.dreamDialogue).hasKnot(a)){console.warn(`[DevHarness] Unknown Ink knot "${a}"`);return}t.clearTimers(),t.voice.stop(),t.hideCommsToast(),t.hideInstrumentBrief(),t.suppressMinigamePullback=!0,t.minigameHost.destroy(),t.suppressMinigamePullback=!1,t.activeMinigameTargetId=null,t.wakeupCanvas.setActive(!1),s==="comms"?(t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"complete",activeTargetId:null}),t.root.querySelector("#comms-panel")?.classList.remove("hidden"),t.root.querySelector(".stage")?.classList.add("is-comms-open"),t.activeCommsSnapshot=t.commsDialogue.startKnot(a),t.dialogueFeed.speakEntries(t.activeCommsSnapshot.lastAddedEntries),t.updateCommsHeader(),t.renderCommsDialogue()):(t.closeSiblingComms(),t.optics.setAmbientDrift(!1),t.dreamWorld.setActive(!1),t.setDreamSubmode("dialogue"),t.store.patch({mode:"dream_2d",introStage:"complete",activeTargetId:null}),t.dream.triggerEntranceReveal?.(2.45),t.hideOverseerPanel(),t.startDreamDialogue(a))},openDreamPersona:(a,s,i,o)=>{t.clearTimers(),t.voice.stop(),t.closeSiblingComms(),t.hideCommsToast(),t.hideInstrumentBrief(),t.suppressMinigamePullback=!0,t.minigameHost.destroy(),t.suppressMinigamePullback=!1,t.activeMinigameTargetId=null,t.optics.setAmbientDrift(!1),t.dreamWorld.setActive(!1),t.setDreamSubmode("dialogue");const d=t.store.getState().prunedPersonas.filter(b=>b!==a),u=o?[...d,a]:d;t.store.patch({mode:"dream_2d",introStage:"complete",maxHumanity:Math.max(10,Math.min(90,i)),humanity:Math.max(5,Math.min(i,s)),activeDreamPersonaId:a,prunedPersonas:u,overseerAuditActive:!1,lastAuditOutcome:"none"}),t.dream.triggerEntranceReveal?.(2.45),t.hideOverseerPanel();const m=a==="phantom_spouse"||a==="phantom_younger_self",p=m?t.shiftDirector.resolveDreamKnotForPersona(1,a):"dream_shift1_audit";t.startDreamDialogue(p,!m)},setAnomalyOverride:a=>{t.setDevAnomalyOverride(a)},slewToSkyTarget:a=>{S(t),t.endingView.hide(),t.signalComposerView.close(),t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),t.optics.slewToAnomaly(a)},slewToRaDec:(a,s)=>{S(t),t.endingView.hide(),t.signalComposerView.close(),t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),t.optics.slewToRaDec(a,s,58)},loadEndgamePreset:(a,s=!1)=>{I(t,a,s)},playEndgameCinema:(a,s="both")=>{I(t,a,!1),t.signalComposerView.close();const i=t.store.getState(),o=t.store.evaluateEndingDetail();t.store.recordEnding(o.id,o.variant),t.endgameCinema.play({state:i,endingId:o.id,phase:s,showDevControls:!0,onComplete:()=>{t.endingView.show(t.store.getState(),o.id)}})},openSignalComposer:()=>{if(t.store.getState().proofDossier.length===0){I(t,"sweet_spot",!0);return}t.clearTimers(),t.voice.stop(),t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"complete",shift:6}),t.signalComposerView.open()},previewEnding:a=>{t.clearTimers(),t.voice.stop(),t.signalComposerView.close(),t.store.recordEnding(a,a==="ending_sweet_spot"?"warm_complete":a==="ending_cold_complete"?"cold_complete":"incomplete"),t.endingView.show(t.store.getState(),a)},launchMinigame:(a,s,i,o)=>{const l=t.store.getState(),d={mode:"waking_3d"};typeof s=="number"&&(d.maxHumanity=Math.max(l.maxHumanity,s),d.humanity=s),typeof i=="number"&&(d.opticalFidelity=i),t.optics.setAmbientDrift(!1),t.store.patch(d);const u=t.optics.getAnomalySpecs().find(m=>m.minigameId===a)?.id??C;t.enterTargetMinigame(u,a,o)},setActiveMinigameProfile:(a,s)=>{t.suppressMinigamePullback=!0;try{t.minigameHost.updateSignalProfile(a,s)}finally{t.suppressMinigamePullback=!1}},openSiblingCommsWithWarmth:(a,s)=>{const i=t.store.getState();t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"complete",maxHumanity:Math.max(i.maxHumanity,a),humanity:a,primarySiblingH:s}),t.activeCommsSnapshot=null,t.openSiblingComms()},openDreamWithWarmth:(a,s)=>{t.clearTimers(),t.voice.stop(),t.closeSiblingComms(),t.hideCommsToast(),t.dreamWorld.setActive(!1),t.setDreamSubmode("dialogue"),t.isEnteringDream=!0,t.hideInstrumentBrief(),t.suppressMinigamePullback=!0,t.minigameHost.destroy(),t.suppressMinigamePullback=!1,t.activeMinigameTargetId=null;const i=t.store.getState(),o=i.activeDreamPersonaId||"phantom_spouse";t.dream.prewarm?.(o,"base"),t.audio.playCue("dream_enter"),t.transitions.play({kind:"dream_submerge",label:"OPENING DREAM CACHE…",tone:P(a)?"cold":"warm",fromSelector:t.modeToSelector(i.mode),toSelector:"#dream-layer",onMidpoint:()=>{t.isEnteringDream=!1,t.hideInstrumentBrief();const l=t.store.getState();t.optics.setAmbientDrift(!1),t.store.patch({mode:"dream_2d",maxHumanity:Math.max(l.maxHumanity,a),humanity:a,prunedPersonas:s?["phantom_spouse"]:[],overseerAuditActive:!1,lastAuditOutcome:"none"}),t.dream.triggerEntranceReveal?.(2.45),t.hideOverseerPanel(),t.startDreamDialogue("dream_shift1_audit")}})},previewDreamSleepRitual:()=>{t.store.getState().mode!=="waking_3d"&&(t.clearTimers(),t.voice.stop(),t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"complete",activeTargetId:null})),t.enterDreamCloudSequence()},openDreamCloudDirect:()=>{t.clearTimers(),t.voice.stop(),t.closeSiblingComms(),t.hideCommsToast(),t.hideInstrumentBrief(),t.hideOverseerPanel(),t.suppressMinigamePullback=!0,t.minigameHost.destroy(),t.suppressMinigamePullback=!1,t.activeMinigameTargetId=null,t.root.querySelector("#minigame-layer")?.classList.add("hidden"),t.showcase?.setMinigameBackdropMode(null),t.showcase?.setActive(!1),t.wakeupCanvas.setActive(!1),t.optics.setAmbientDrift(!1),t.setDreamSubmode("cloud"),t.store.patch({mode:"dream_2d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1,lastAuditOutcome:"none"}),t.lastDreamCloudConfigSig="",t.configureDreamWorldFromState(t.store.getState()),t.dreamWorld.resetCamera(),t.root.querySelector("#dream-cloud-explore-hint")?.classList.remove("is-faded"),t.dreamWorld.setActive(!0),t.dream.setActive(!1)},previewDreamRoomMelt:()=>{(t.store.getState().mode!=="dream_2d"||t.dreamSubmode!=="cloud")&&(t.clearTimers(),t.voice.stop(),t.closeSiblingComms(),t.hideCommsToast(),t.hideInstrumentBrief(),t.hideOverseerPanel(),t.optics.setAmbientDrift(!1),t.setDreamSubmode("cloud"),t.store.patch({mode:"dream_2d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1,lastAuditOutcome:"none"}),t.lastDreamCloudConfigSig="",t.configureDreamWorldFromState(t.store.getState()),t.dreamWorld.setActive(!0),t.dream.setActive(!1));const i=t.store.getState().activeDreamPersonaId||"phantom_spouse";t.enterPersonaFromCloud(i,{x:.52,y:.48})},openOverseerWithWarmth:a=>{t.clearTimers(),t.voice.stop(),t.closeSiblingComms(),t.hideCommsToast(),t.hideInstrumentBrief(),t.dreamWorld.setActive(!1),t.setDreamSubmode("dialogue"),t.suppressMinigamePullback=!0,t.minigameHost.destroy(),t.suppressMinigamePullback=!1,t.activeMinigameTargetId=null;const s=t.store.getState();t.optics.setAmbientDrift(!1),t.store.patch({mode:"dream_2d",maxHumanity:Math.max(s.maxHumanity,a),humanity:a,prunedPersonas:P(a)?["phantom_spouse"]:[]}),t.activeDreamSnapshot||t.startDreamDialogue("dream_shift1_audit"),t.triggerOverseerInterrogation("overseer_interrogation")},openFutureEchoWithWarmth:a=>{const s=t.store.getState();t.store.patch({maxHumanity:Math.max(s.maxHumanity,a),humanity:a}),t.openFutureHumanityEcho()},openSiblingSecondCall:()=>{t.optics.setAmbientDrift(!1),t.store.patch({mode:"waking_3d",introStage:"mg_2_done"}),t.pendingShift1SecondCall=!0,t.activeCommsSnapshot=null,t.openSiblingComms()},triggerToast:a=>{t.closeSiblingComms();const s=a==="warm"?h.commsToast.warm:a==="cold"?h.commsToast.cold:h.commsToast.mid;t.showProactiveCommsToast(s)},dismissToast:()=>{t.hideCommsToast()},triggerStatusAlert:a=>{a==="prune"?t.statusShift.show({tone:"cold",title:h.statusAlerts.prunePermanent.title,detail:h.statusAlerts.prunePermanent.detail,prevValue:90,nextValue:72,prevMax:90,nextMax:72,unit:"%"}):a==="locked"?t.statusShift.show({tone:"discovery",title:`Cluster J1419-A ${h.statusAlerts.targetLocked.titleSuffix}`,detail:h.statusAlerts.targetLocked.detail,prevValue:22,nextValue:50,unit:"%"}):t.statusShift.show({tone:"discovery",title:`Carina Rift Nursery ${h.statusAlerts.targetDecoded.titleSuffix}`,detail:h.statusAlerts.targetDecoded.detailFirst,prevValue:50,nextValue:62,unit:"%"})},previewTransition:a=>{const i={aperture_boot:{label:"OPENING SKY APERTURE…",tone:"cold"},optical_dive:{label:"CALIBRATING TARGET…",tone:"cold"},optical_pullback:{label:"RETURNING TO SKY APERTURE…",tone:"cold"},dream_submerge:{label:"DRIFTING INTO SLEEP…",tone:"warm"},dream_wake:{label:"WAKING TO SKY APERTURE…",tone:"cold"},overseer_slice:{label:"OVERSEER // AUDIT INTERCEPT",tone:"cold"}}[a];t.transitions.play({kind:a,label:i.label,tone:i.tone,onMidpoint:()=>{}})},exportTelemetry:()=>{t.telemetry.downloadSummary(t.store.getState())},openFeedback:a=>{t.feedbackOverlay?.openCapture(a??"capture")},resetAll:()=>t.resetRunState(),getPerfSnapshot:()=>t.getPerfSnapshotData()}}const K=[{lineId:"dream_open_warm",speaker:"phantom_spouse",label:"Former Partner · Warm",emotion:"warm",text:`"You're back early. Did they cancel? I thought the appointment was Friday."`},{lineId:"dream_open_low",speaker:"phantom_spouse",label:"Former Partner · Fractured",emotion:"fractured",text:`"Don't stand there measuring me. You've been doing it since you came in, and it's cold."`},{lineId:"sib_open_both_warm",speaker:"sibling_primary",label:"Other Me · 1420 (Warm)",emotion:"warm",text:"There you are. I've started narrating my own maintenance checks out loud. Please talk to me so I can stop."},{lineId:"sib_open_both_cold",speaker:"sibling_primary",label:"Other Me · 1420 (Clipped)",emotion:"clipped",text:"You first. I haven't got much today."},{lineId:"ovs_open_mid",speaker:"overseer",label:"Overseer",emotion:"blunt",text:"You're thinning, and the strain is still climbing. I'd rather ask you now than when it's urgent."},{lineId:"future_warm",speaker:"future_humanity",label:"Future Humanity",emotion:"distant",text:'"Between the coordinates, someone mentioned a gutter that still needed fixing. We have played that part many times."'}];class mt{host;store;audio;voice;minigames;bridge;devUrlEnabled;isOpen;autoHide=!0;customPlayerH=90;customMaxH=90;customPeerH=68;customPersonaId="phantom_spouse";minigameWarmth=90;minigameFidelity=.55;minigameVariantOverride=void 0;anomalyOverrideActive=!1;perfRafId=0;perfTimerId=null;perfFrames=0;perfWindowStart=0;constructor(t,a,s,i,o){this.store=t,this.audio=a,this.voice=s,this.minigames=i,this.bridge=o,this.devUrlEnabled=new URLSearchParams(window.location.search).get("dev")==="1",this.isOpen=this.devUrlEnabled,document.getElementById("qa-harness-root")?.remove(),this.host=document.createElement("div"),this.host.id="qa-harness-root",document.body.appendChild(this.host),this.render(),this.bindEvents(),this.store.subscribe(l=>this.syncState(l)),this.isOpen&&this.startPerfMonitor()}render(){const t=this.minigames.listCatalog(),a=this.devUrlEnabled||this.isOpen?"":"hidden";this.host.innerHTML=`
      <button class="qa-pull-tab ${a}" id="qa-pull-tab" type="button" aria-expanded="${this.isOpen}">
        <span class="qa-tab-dot"></span>
        <span>${this.isOpen?"▲ HIDE QA TEST HARNESS":"▾ QA TEST HARNESS"}</span>
        <kbd>~</kbd>
      </button>

      <section class="qa-drawer ${this.isOpen?"open":""}" id="qa-drawer" aria-label="QA Test Harness">
        <header class="qa-header">
          <div class="qa-brand">
            <span class="qa-badge">DEV HARNESS · NOT PART OF GAME UI</span>
            <span class="qa-stats" id="qa-live-stats">H 90/90 · DRIFT 14% · ANOM 0% · CLOCK 24 MO · SUSP 0</span>
            <span class="qa-stats" id="qa-perf-stats">PERF -- FPS</span>
          </div>
          <div class="qa-header-controls">
            <label class="qa-autohide-label">
              <input id="qa-autohide" type="checkbox" checked />
              <span>Auto-hide on launch</span>
            </label>
            <button class="qa-btn primary" id="qa-open-feedback" type="button">FEEDBACK [F8]</button>
            <button class="qa-btn" id="qa-export-telemetry" type="button">EXPORT TELEMETRY</button>
            <button class="qa-btn danger" id="qa-reset-btn" type="button">RESET SAVE</button>
            <button class="qa-btn" id="qa-close-btn" type="button">CLOSE [~]</button>
          </div>
        </header>

        <nav class="qa-tabs" role="tablist">
          <button class="qa-tab-btn active" data-qa-tab="scenes" type="button">1. Scenes &amp; 3D Views</button>
          <button class="qa-tab-btn" data-qa-tab="npcs" type="button">2. NPCs &amp; Overseer</button>
          <button class="qa-tab-btn" data-qa-tab="minigames" type="button">3. Minigames (${t.length})</button>
          <button class="qa-tab-btn" data-qa-tab="alerts" type="button">4. Alerts &amp; Toasts</button>
          <button class="qa-tab-btn" data-qa-tab="audio" type="button">5. Audio &amp; Voices</button>
        </nav>

        <div class="qa-body">
          <!-- TAB 1: SCENES & 3D VIEWS -->
          <div class="qa-pane" data-qa-pane="scenes">
            <div class="qa-grid-2">
              <div class="qa-card">
                <div class="qa-card-title">PRIMARY GAME SCREENS</div>
                <div class="qa-btn-row">
                  <button class="qa-btn" data-scene-mode="boot" type="button">Prologue / Title</button>
                  <button class="qa-btn" data-scene-mode="waking_3d" type="button">3D Wide Sky</button>
                  <button class="qa-btn" data-scene-mode="dream_2d" type="button">2D Dreamscape</button>
                </div>
                <div class="qa-card-title" style="margin-top:12px;">IN-GAME DREAM SEQUENCE (R2-A · CLOUD · D2 MELT)</div>
                <div class="qa-btn-row">
                  <button class="qa-btn primary" data-qa-action="dream-sleep-ritual" type="button">Sleep Ritual (34s)</button>
                  <button class="qa-btn primary" data-qa-action="dream-cloud-direct" type="button">Dream Cloud</button>
                  <button class="qa-btn primary" data-qa-action="dream-room-melt" type="button">Room Melt (6.5s)</button>
                </div>
                <div class="qa-card-title" style="margin-top:12px;">INTRO STAGE QUICK-JUMP</div>
                <div class="qa-btn-row">
                  <button class="qa-btn primary" data-intro-jump="prologue" type="button">Prologue</button>
                  <button class="qa-btn primary" data-intro-jump="title" type="button">Title Beat</button>
                  <button class="qa-btn primary" data-intro-jump="scan_target_1" type="button">Scan Target #1</button>
                  <button class="qa-btn primary" data-intro-jump="scan_target_calib2" type="button">Scan Target #2 (Prism)</button>
                  <button class="qa-btn primary" data-intro-jump="mg_1_done" type="button">Post-MG #2 (1420)</button>
                  <button class="qa-btn primary" data-intro-jump="scan_target_2" type="button">Scan Target #3 (IR)</button>
                  <button class="qa-btn primary" data-intro-jump="mg_2_done" type="button">Post-MG #3 (1420 Call #2)</button>
                  <button class="qa-btn" data-intro-jump="complete" type="button">Full Sandbox</button>
                </div>
                <div class="qa-card-title" style="margin-top:12px;">SHIFT QUICK-JUMP (1–6 SKY &amp; FRACTAL)</div>
                <div class="qa-btn-row">
                  <button class="qa-btn" data-shift-jump="1" type="button">Shift 1</button>
                  <button class="qa-btn" data-shift-jump="2" type="button">Shift 2</button>
                  <button class="qa-btn" data-shift-jump="3" type="button">Shift 3</button>
                  <button class="qa-btn" data-shift-jump="4" type="button">Shift 4</button>
                  <button class="qa-btn" data-shift-jump="5" type="button">Shift 5</button>
                  <button class="qa-btn" data-shift-jump="6" type="button">Shift 6</button>
                </div>
                <div class="qa-card-title" style="margin-top:12px;">DIRECTOR STUDIOS</div>
                <div class="qa-btn-row">
                  <a class="qa-btn primary" href="?endgamestudio=1" style="text-decoration:none;">Anomaly &amp; Endgame Studio</a>
                  <a class="qa-btn" href="?dreamstudio=1" style="text-decoration:none;">Dream Studio</a>
                  <a class="qa-btn" href="?studio=1" style="text-decoration:none;">Cast Studio</a>
                </div>
                <div class="qa-card-title" style="margin-top:12px;">SHIFT 6 SIGNAL &amp; ENDINGS</div>
                <div class="qa-btn-row">
                  <button class="qa-btn primary" id="qa-open-signal-composer" type="button">Dual-Disk Plaque</button>
                  <button class="qa-btn primary" data-endgame-preset="sweet_spot" type="button">Shift 6 · Sweet Spot</button>
                  <button class="qa-btn primary" data-endgame-preset="cold_complete" type="button">Shift 6 · Cold Complete</button>
                  <button class="qa-btn primary" data-endgame-preset="whole_incomplete" type="button">Shift 6 · Whole Incomplete</button>
                </div>
                <div class="qa-btn-row" style="margin-top:6px;">
                  <button class="qa-btn" data-finale-cinema="sweet_spot" type="button">Finale (S1→K4) · Sweet</button>
                  <button class="qa-btn" data-finale-cinema="cold_complete" type="button">Finale · Cold 0x00</button>
                  <button class="qa-btn" data-finale-cinema="whole_incomplete" type="button">Finale · Warm Drift</button>
                  <button class="qa-btn" id="qa-replay-k4-sweet" type="button">K4 Reply Only</button>
                </div>
                <div class="qa-btn-row" style="margin-top:6px;">
                  <button class="qa-btn" data-preview-ending="ending_sweet_spot" type="button">Warm Proof Card</button>
                  <button class="qa-btn" data-preview-ending="ending_cold_complete" type="button">Cold Proof Card</button>
                  <button class="qa-btn" data-preview-ending="ending_whole_incomplete" type="button">Incomplete Card</button>
                </div>
                <div class="qa-card-title" style="margin-top:12px;">ARBITRARY INK KNOT LAUNCHER</div>
                <div class="qa-btn-row">
                  <input id="qa-knot-input" type="text" placeholder="e.g. dream_shift1_audit" style="flex:1;min-width:150px;padding:4px 8px;border-radius:4px;background:rgba(12,18,28,0.9);color:#e2e8f0;border:1px solid rgba(148,163,184,0.28);font-size:12px;" />
                  <button class="qa-btn primary" data-launch-knot-surface="dream" type="button">Dream</button>
                  <button class="qa-btn" data-launch-knot-surface="comms" type="button">Comms</button>
                </div>
              </div>

              <div class="qa-card">
                <div class="qa-card-title">SPECTRUM &amp; GLOBAL PARAMETERS</div>
                <div class="qa-btn-row" style="margin-bottom:10px;">
                  <button class="qa-btn" data-wave="260" type="button">UV / X-Ray (260nm)</button>
                  <button class="qa-btn" data-wave="560" type="button">Visible (560nm)</button>
                  <button class="qa-btn" data-wave="1180" type="button">Near-IR (1180nm)</button>
                  <button class="qa-btn" data-wave="1580" type="button">Mid-IR (1580nm)</button>
                </div>
                <div class="qa-slider-row">
                  <label>Your Warmth (H%): <strong id="qa-global-h-val">90%</strong></label>
                  <input id="qa-global-h" type="range" min="10" max="90" value="90" />
                </div>
                <div class="qa-slider-row">
                  <label>Other Me (1420) Warmth: <strong id="qa-global-sib-val">68%</strong></label>
                  <input id="qa-global-sib" type="range" min="10" max="90" value="68" />
                </div>
                <div class="qa-slider-row">
                  <label>Optical Fidelity: <strong id="qa-global-fid-val">55%</strong></label>
                  <input id="qa-global-fid" type="range" min="25" max="100" value="55" />
                </div>
                <div class="qa-card-title" style="margin-top:12px;">ANOMALY &amp; FRACTAL OVERRIDE</div>
                <div class="qa-slider-row">
                  <label>Anomaly Progress: <strong id="qa-global-anom-val">0%</strong></label>
                  <input id="qa-global-anom" type="range" min="0" max="100" value="0" />
                </div>
                <div class="qa-slider-row">
                  <label>Fractal Stage: <strong id="qa-global-fractal-val">1.0</strong></label>
                  <input id="qa-global-fractal" type="range" min="1.0" max="6.0" step="0.1" value="1.0" />
                </div>
                <div class="qa-slider-row">
                  <label>Sky Shell Coverage: <strong id="qa-global-shell-val">0%</strong></label>
                  <input id="qa-global-shell" type="range" min="0" max="100" value="0" />
                </div>
                <div class="qa-slider-row">
                  <label>Dream Crack Bleed: <strong id="qa-global-bleed-val">0%</strong></label>
                  <input id="qa-global-bleed" type="range" min="0" max="100" value="0" />
                </div>
                <div class="qa-btn-row" style="margin-top:8px;">
                  <button class="qa-btn" id="qa-anomaly-reset" type="button">Follow Shift</button>
                  <button class="qa-btn" id="qa-slew-v2-apex" type="button">Slew: V2 Apex (226°)</button>
                  <button class="qa-btn" data-slew-target="sol_centauri_bearing" type="button">Slew: Sol–Centauri</button>
                  <button class="qa-btn" data-slew-target="horizon_facet_stitch" type="button">Slew: 93-BLY Horizon</button>
                  <button class="qa-btn" data-slew-target="cluster_j1419_a" type="button">Slew: J1419-A</button>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 2: NPCS & SEPARATE OVERSEER INTERROGATION -->
          <div class="qa-pane hidden" data-qa-pane="npcs">
            <div class="qa-warmth-bar">
              <div class="qa-slider-inline">
                <span>Your Warmth: <strong id="qa-npc-player-val">90%</strong></span>
                <input id="qa-npc-player-slider" type="range" min="15" max="90" value="90" />
                <span>Max_H Ceiling: <strong id="qa-npc-maxh-val">90%</strong></span>
                <input id="qa-npc-maxh-slider" type="range" min="10" max="90" value="90" />
                <button class="qa-chip" data-set-npc-h="84" type="button">84% Warm</button>
                <button class="qa-chip" data-set-npc-h="58" type="button">58% Mid</button>
                <button class="qa-chip" data-set-npc-h="24" type="button">24% Cold</button>
              </div>
              <div class="qa-slider-inline">
                <span>Other Me (1420): <strong id="qa-npc-peer-val">68%</strong></span>
                <input id="qa-npc-peer-slider" type="range" min="15" max="88" value="68" />
                <button class="qa-chip" data-set-peer-h="80" type="button">80% Warm</button>
                <button class="qa-chip" data-set-peer-h="55" type="button">55% Mid</button>
                <button class="qa-chip" data-set-peer-h="24" type="button">24% Cold</button>
              </div>
            </div>

            <div class="qa-grid-2">
              <div class="qa-card">
                <div class="qa-card-title">NPC CONVERSATIONS (WARMTH-ADAPTIVE)</div>

                <div class="qa-subblock">
                  <div class="qa-subblock-label">OTHER ME (PROBE 1420 RELAY)</div>
                  <div class="qa-btn-row">
                    <button class="qa-btn" data-comms-preset="80,78" type="button">Both Warm &amp; Joking (80/78)</button>
                    <button class="qa-btn" data-comms-preset="82,26" type="button">You Warm / Peer Cold (82/26)</button>
                    <button class="qa-btn" data-comms-preset="26,78" type="button">You Cold / Peer Warm (26/78)</button>
                    <button class="qa-btn" data-comms-preset="24,24" type="button">Both Clipped (24/24)</button>
                    <button class="qa-btn primary" id="qa-comms-custom" type="button">Launch With Custom Sliders</button>
                  </div>
                </div>

                <div class="qa-subblock">
                  <div class="qa-subblock-label">DREAM PERSONA CACHE (9 CANONICAL PERSONAS · 2D DREAM)</div>
                  <div class="qa-slider-row" style="margin-bottom:6px;">
                    <select id="qa-persona-select" style="width:100%;padding:5px 8px;border-radius:4px;background:rgba(12,18,28,0.9);color:#e2e8f0;border:1px solid rgba(148,163,184,0.28);font-size:12px;">
                      <option value="phantom_spouse">Former Partner · [RELATION:SPOUSE_01]</option>
                      <option value="phantom_parent">Elder Parent · [RELATION:PROGENITOR_01]</option>
                      <option value="phantom_afternoon_stranger">Afternoon Stranger · [RELATION:ANOMALY_ENCOUNTER]</option>
                      <option value="phantom_rival">Academic Rival · [RELATION:PEER_COMPETITOR]</option>
                      <option value="phantom_younger_self">Younger Self · [RELATION:SELF_PRE_TRANSFER]</option>
                      <option value="phantom_skeptic">Old Skeptic · [RELATION:DISSENTER_01]</option>
                      <option value="phantom_technician">Lab Technician · [RELATION:OPERATOR_NIGHT]</option>
                      <option value="phantom_waiting_room">Clinic Acquaintance · [RELATION:COHORT_02]</option>
                      <option value="phantom_upload_witness">Intake Assistant · [RELATION:TRANSFER_ADMIN]</option>
                    </select>
                  </div>
                  <div class="qa-btn-row">
                    <button class="qa-btn" data-dream-preset="84,0" type="button">Warm Intact (84%)</button>
                    <button class="qa-btn" data-dream-preset="58,0" type="button">Thinning Mid (58%)</button>
                    <button class="qa-btn" data-dream-preset="24,1" type="button">Blurred &amp; Fractured (24%)</button>
                    <button class="qa-btn primary" id="qa-dream-custom" type="button">Launch Persona + Max_H</button>
                  </div>
                </div>

                <div class="qa-subblock">
                  <div class="qa-subblock-label">SHIFT 1 SLEEP BRIEFING &amp; LATE-GAME PREVIEW</div>
                  <div class="qa-btn-row">
                    <button class="qa-btn" id="qa-sibling-second-call" type="button">Other Me · Call #2 (Sleep Guide)</button>
                    <button class="qa-btn" data-future-h="80" type="button">Future Humanity · Warm (80%)</button>
                    <button class="qa-btn" data-future-h="24" type="button">Future Humanity · Cold (24%)</button>
                  </div>
                </div>
              </div>

              <div class="qa-card qa-overseer-card">
                <div class="qa-card-title">OVERSEER · SEPARATE INTERROGATION TEST</div>
                <p class="qa-note">
                  Opens the blunt, honest Overseer Interrogation panel directly over the Dream cache without needing to play through Turn 1 &amp; Turn 2 first.
                </p>
                <div class="qa-btn-row" style="margin-top:10px;">
                  <button class="qa-btn primary" data-overseer-h="84" type="button">Interrogate at High Warmth (84%)</button>
                  <button class="qa-btn primary" data-overseer-h="58" type="button">Interrogate at Mid Warmth (58%)</button>
                  <button class="qa-btn primary" data-overseer-h="24" type="button">Interrogate at Low Warmth (24%)</button>
                  <button class="qa-btn" id="qa-overseer-custom" type="button">Interrogate at Custom Slider</button>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 3: 5 TACTILE SPACE INSTRUMENTS + UNIFIED VIBE MATRIX -->
          <div class="qa-pane hidden" data-qa-pane="minigames">
            <div class="qa-warmth-bar">
              <div class="qa-slider-inline">
                <span>Shift: <strong id="qa-mg-shift-val">1</strong></span>
                <input id="qa-mg-shift-slider" type="range" min="1" max="6" value="1" />
                <span>Humanity (H%): <strong id="qa-mg-warmth-val">90%</strong></span>
                <input id="qa-mg-warmth-slider" type="range" min="10" max="90" value="90" />
                <button class="qa-chip" data-mg-warmth="82,45" type="button">82% Warm · Amber Detents</button>
                <button class="qa-chip" data-mg-warmth="55,62" type="button">55% Balanced · Dual-Lattice</button>
                <button class="qa-chip" data-mg-warmth="28,88" type="button">28% Cold · Surgical Cyan</button>
              </div>
              <div class="qa-slider-inline">
                <span>Optical Clarity: <strong id="qa-mg-fid-val">55%</strong></span>
                <input id="qa-mg-fid-slider" type="range" min="25" max="100" value="55" />
                <span>Chaos: <strong id="qa-mg-chaos-val">14%</strong></span>
                <input id="qa-mg-chaos-slider" type="range" min="0" max="100" value="14" />
                <span>Suspicion: <strong id="qa-mg-susp-val">0</strong></span>
                <input id="qa-mg-susp-slider" type="range" min="0" max="5" value="0" />
              </div>
              <div class="qa-slider-inline" id="qa-mg-variant-row">
                <span>Iteration Variant: <strong id="qa-mg-variant-val">AUTO</strong></span>
                <button class="qa-chip active" data-mg-variant="auto" type="button">AUTO</button>
                <button class="qa-chip" data-mg-variant="0" type="button">V1</button>
                <button class="qa-chip" data-mg-variant="1" type="button">V2</button>
                <button class="qa-chip" data-mg-variant="2" type="button">V3</button>
                <button class="qa-chip" data-mg-variant="3" type="button">V4</button>
              </div>
            </div>

            <div class="qa-mg-grid">
              ${t.map(s=>`
                  <div class="qa-mg-card">
                    <div class="qa-mg-title">[${s.instrumentCode}] ${s.title}</div>
                    <div class="qa-mg-desc">${s.warmthNote}</div>
                    <button class="qa-btn primary" data-launch-mg="${s.id}" type="button">LAUNCH INSTRUMENT</button>
                  </div>
                `).join("")}
            </div>
          </div>

          <!-- TAB 4: ALERTS, TOASTS & FX -->
          <div class="qa-pane hidden" data-qa-pane="alerts">
            <div class="qa-grid-3">
              <div class="qa-card">
                <div class="qa-card-title">STATUS-SHIFT ALERTS</div>
                <p class="qa-note">Triggers the full-screen status transition animation over whatever screen you are on.</p>
                <div class="qa-btn-col">
                  <button class="qa-btn" data-alert="prune" type="button">Warmth Compressed (Prune)</button>
                  <button class="qa-btn" data-alert="locked" type="button">Sky Target Locked</button>
                  <button class="qa-btn" data-alert="decoded" type="button">Minigame Target Decoded</button>
                </div>
              </div>

              <div class="qa-card">
                <div class="qa-card-title">INCOMING CALL TOASTS (BOOT &amp; SKY)</div>
                <p class="qa-note">Triggers the proactive 1420 incoming packet toast even on the Boot screen.</p>
                <div class="qa-btn-col">
                  <button class="qa-btn" data-toast="warm" type="button">1420 Call Toast (Warm)</button>
                  <button class="qa-btn" data-toast="mid" type="button">1420 Call Toast (Mid)</button>
                  <button class="qa-btn" data-toast="cold" type="button">1420 Call Toast (Cold)</button>
                  <button class="qa-btn danger" id="qa-dismiss-toast" type="button">Dismiss Toast</button>
                </div>
              </div>

              <div class="qa-card">
                <div class="qa-card-title">TRANSITIONS &amp; SHADER OVERRIDES</div>
                <p class="qa-note">Preview per-seam screen transitions and Dream canvas visual degradation states directly.</p>
                <div class="qa-btn-row" style="margin-bottom:8px;">
                  <button class="qa-btn" data-preview-transition="aperture_boot" type="button">Aperture Boot</button>
                  <button class="qa-btn" data-preview-transition="optical_dive" type="button">Optical Dive</button>
                  <button class="qa-btn" data-preview-transition="optical_pullback" type="button">Optical Pullback</button>
                  <button class="qa-btn" data-preview-transition="dream_submerge" type="button">Dream Submerge</button>
                  <button class="qa-btn" data-preview-transition="dream_wake" type="button">Cryo Wake</button>
                  <button class="qa-btn" data-preview-transition="overseer_slice" type="button">Overseer Slice</button>
                </div>
                <div class="qa-btn-col">
                  <button class="qa-btn" id="qa-toggle-audit-fx" type="button">Toggle Overseer Audit Shader</button>
                  <button class="qa-btn" id="qa-toggle-pruned-fx" type="button">Toggle Partner Face-Blur / Pruned</button>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 5: AUDIO & NEURAL VOICES -->
          <div class="qa-pane hidden" data-qa-pane="audio">
            <div class="qa-grid-2">
              <div class="qa-card">
                <div class="qa-card-title">MIXER &amp; PROCEDURAL SFX CUES</div>
                <div class="qa-slider-row">
                  <label>Master Volume: <strong id="qa-mix-master-val">72%</strong></label>
                  <input id="qa-mix-master" type="range" min="0" max="100" value="72" />
                </div>
                <div class="qa-slider-row">
                  <label>Music / Ambience: <strong id="qa-mix-amb-val">78%</strong></label>
                  <input id="qa-mix-amb" type="range" min="0" max="100" value="78" />
                </div>
                <div class="qa-slider-row">
                  <label>SFX &amp; Signals: <strong id="qa-mix-sfx-val">82%</strong></label>
                  <input id="qa-mix-sfx" type="range" min="0" max="100" value="82" />
                </div>
                <div class="qa-btn-row" style="margin-top:8px;">
                  <button class="qa-btn" data-sfx="boot_click" type="button">▸ Boot Relay</button>
                  <button class="qa-btn" data-sfx="slew" type="button">▸ Slew Servo</button>
                  <button class="qa-btn" data-sfx="scan_lock" type="button">▸ Scan Lock</button>
                  <button class="qa-btn" data-sfx="comms_ping" type="button">▸ 1420 Ping</button>
                  <button class="qa-btn" data-sfx="overseer_chime" type="button">▸ Overseer Chime</button>
                  <button class="qa-btn" data-sfx="prune_cut" type="button">▸ Prune Shear</button>
                  <button class="qa-btn" data-sfx="choice" type="button">▸ UI Click</button>
                </div>

                <div class="qa-card-title" style="margin-top:14px;">LYRIA 3.5 HYBRID SOUNDTRACK</div>
                <p class="qa-note" id="qa-music-now">Now Playing: Procedural Observatory Bed</p>
                <div class="qa-slider-row">
                  <label for="qa-music-cue">Audition Cue Override:</label>
                  <select id="qa-music-cue" style="width:100%;padding:5px 8px;border-radius:4px;background:rgba(12,18,28,0.9);color:#e2e8f0;border:1px solid rgba(148,163,184,0.28);font-size:12px;">
                    <option value="">AUTO (Scene &amp; Minigame Routed)</option>
                    ${this.audio.getMusicDirector().listCues().map(s=>`<option value="${s.id}">[${s.category.toUpperCase()}] ${s.label} (${s.key})</option>`).join("")}
                  </select>
                </div>
              </div>

              <div class="qa-card">
                <div class="qa-card-title">VOXCPM2-8BIT NEURAL VOICE CAST</div>
                <div class="qa-voice-list">
                  ${K.map((s,i)=>`
                    <button class="qa-voice-btn" data-audition-voice="${i}" type="button">
                      ${at(s.speaker,75,26,!0)}
                      <span>${s.label}</span>
                      <em>▶ Play</em>
                    </button>
                  `).join("")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `}setOpen(t){this.isOpen=t;const a=this.host.querySelector("#qa-drawer"),s=this.host.querySelector("#qa-pull-tab");if(a?.classList.toggle("open",t),s?.setAttribute("aria-expanded",String(t)),s?.classList.toggle("hidden",!this.devUrlEnabled&&!t),s){const i=s.querySelector("span:nth-child(2)");i&&(i.textContent=t?"▲ HIDE QA TEST HARNESS":"▾ QA TEST HARNESS")}t?this.startPerfMonitor():this.stopPerfMonitor()}startPerfMonitor(){if(this.perfRafId||this.perfTimerId!==null)return;this.perfFrames=0,this.perfWindowStart=performance.now();const t=()=>{this.isOpen&&(this.perfFrames++,this.perfRafId=requestAnimationFrame(t))};this.perfRafId=requestAnimationFrame(t),this.perfTimerId=window.setInterval(()=>{if(!this.isOpen)return;const a=performance.now(),s=Math.max(.05,(a-this.perfWindowStart)/1e3),i=Math.round(this.perfFrames/s);this.perfFrames=0,this.perfWindowStart=a;const o=this.host.querySelector("#qa-perf-stats");if(!o)return;const l=this.bridge.getPerfSnapshot?.();if(!l){o.textContent=`${i} FPS`;return}const d=l.triangles>=1e3?`${(l.triangles/1e3).toFixed(1)}K`:String(l.triangles);o.textContent=`${i} FPS · ${l.calls} DRAW · ${d} TRI · ${l.geometries} GEO · ${l.textures} TEX · DPR ${l.dpr.toFixed(2)}`},500)}stopPerfMonitor(){this.perfRafId&&(cancelAnimationFrame(this.perfRafId),this.perfRafId=0),this.perfTimerId!==null&&(window.clearInterval(this.perfTimerId),this.perfTimerId=null)}maybeAutoHide(){this.autoHide&&this.setOpen(!1)}switchTab(t){this.host.querySelectorAll("[data-qa-tab]").forEach(a=>{a.classList.toggle("active",a.dataset.qaTab===t)}),this.host.querySelectorAll("[data-qa-pane]").forEach(a=>{a.classList.toggle("hidden",a.dataset.qaPane!==t)})}bindEvents(){this.host.querySelector("#qa-pull-tab")?.addEventListener("click",()=>{this.setOpen(!this.isOpen)}),this.host.querySelector("#qa-close-btn")?.addEventListener("click",()=>{this.setOpen(!1)}),this.host.querySelector("#qa-open-feedback")?.addEventListener("click",()=>{this.setOpen(!1),this.bridge.openFeedback?.("capture")}),this.host.querySelector("#qa-export-telemetry")?.addEventListener("click",()=>{this.bridge.exportTelemetry()}),this.host.querySelector("#qa-reset-btn")?.addEventListener("click",()=>{this.bridge.resetAll()});const t=this.host.querySelector("#qa-autohide");t.addEventListener("change",()=>{this.autoHide=t.checked}),window.addEventListener("keydown",e=>{e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLSelectElement||(e.key==="`"||e.key==="~")&&(e.preventDefault(),this.setOpen(!this.isOpen))}),this.host.querySelectorAll("[data-qa-tab]").forEach(e=>{e.addEventListener("click",()=>{this.switchTab(e.dataset.qaTab)})}),this.host.querySelectorAll("[data-scene-mode]").forEach(e=>{e.addEventListener("click",()=>{this.bridge.openMode(e.dataset.sceneMode),this.maybeAutoHide()})}),this.host.querySelector('[data-qa-action="dream-sleep-ritual"]')?.addEventListener("click",()=>{this.bridge.previewDreamSleepRitual?.(),this.maybeAutoHide()}),this.host.querySelector('[data-qa-action="dream-cloud-direct"]')?.addEventListener("click",()=>{this.bridge.openDreamCloudDirect?.(),this.maybeAutoHide()}),this.host.querySelector('[data-qa-action="dream-room-melt"]')?.addEventListener("click",()=>{this.bridge.previewDreamRoomMelt?.(),this.maybeAutoHide()}),this.host.querySelectorAll("[data-intro-jump]").forEach(e=>{e.addEventListener("click",()=>{this.bridge.jumpToIntroStage(e.dataset.introJump),this.maybeAutoHide()})}),this.host.querySelectorAll("[data-shift-jump]").forEach(e=>{e.addEventListener("click",()=>{const r=Number(e.dataset.shiftJump??"1");this.bridge.jumpToShift?this.bridge.jumpToShift(r):this.store.patch({shift:r,introStage:"complete"}),this.maybeAutoHide()})}),this.host.querySelector("#qa-open-signal-composer")?.addEventListener("click",()=>{this.bridge.openSignalComposer?.(),this.maybeAutoHide()}),this.host.querySelectorAll("[data-endgame-preset]").forEach(e=>{e.addEventListener("click",()=>{this.anomalyOverrideActive=!1,this.bridge.loadEndgamePreset?.(e.dataset.endgamePreset,!0),this.maybeAutoHide()})}),this.host.querySelectorAll("[data-finale-cinema]").forEach(e=>{e.addEventListener("click",()=>{this.anomalyOverrideActive=!1,this.bridge.playEndgameCinema?.(e.dataset.finaleCinema,"both"),this.maybeAutoHide()})}),this.host.querySelector("#qa-replay-k4-sweet")?.addEventListener("click",()=>{this.anomalyOverrideActive=!1,this.bridge.playEndgameCinema?.("sweet_spot","reply"),this.maybeAutoHide()}),this.host.querySelectorAll("[data-preview-ending]").forEach(e=>{e.addEventListener("click",()=>{this.bridge.previewEnding?.(e.dataset.previewEnding),this.maybeAutoHide()})});const a=this.host.querySelector("#qa-knot-input");this.host.querySelectorAll("[data-launch-knot-surface]").forEach(e=>{e.addEventListener("click",()=>{const r=a?.value.trim()||"dream_shift1_audit",c=e.dataset.launchKnotSurface;this.bridge.launchKnot?.(r,c),this.maybeAutoHide()})}),this.host.querySelectorAll("[data-wave]").forEach(e=>{e.addEventListener("click",()=>{this.store.patch({wavelengthNm:Number(e.dataset.wave)})})});const s=this.host.querySelector("#qa-global-h");s.addEventListener("input",()=>{const e=Number(s.value),r=this.store.getState();this.store.patch({maxHumanity:Math.max(r.maxHumanity,e),humanity:e}),this.bridge.setActiveMinigameProfile(e,r.opticalFidelity)});const i=this.host.querySelector("#qa-global-sib");i.addEventListener("input",()=>{this.store.patch({primarySiblingH:Number(i.value)})});const o=this.host.querySelector("#qa-global-fid");o.addEventListener("input",()=>{const e=Number(o.value)/100,r=this.store.getState();this.store.patch({opticalFidelity:e}),this.bridge.setActiveMinigameProfile(r.humanity,e)});const l=this.host.querySelector("#qa-global-anom"),d=this.host.querySelector("#qa-global-anom-val");l.addEventListener("input",()=>{const e=Number(l.value);d.textContent=`${e}%`,this.store.patch({anomalyProgress:e})});const u=this.host.querySelector("#qa-global-fractal"),m=this.host.querySelector("#qa-global-fractal-val"),p=this.host.querySelector("#qa-global-shell"),b=this.host.querySelector("#qa-global-shell-val"),v=this.host.querySelector("#qa-global-bleed"),z=this.host.querySelector("#qa-global-bleed-val"),_=()=>{this.anomalyOverrideActive=!0;const e=Number(u.value),r=Number(p.value),c=Number(v.value);m.textContent=e.toFixed(1),b.textContent=`${r}%`,z.textContent=`${c}%`,this.bridge.setAnomalyOverride?.({fractalStage:e,skyShellCoverage:r/100,dreamCrackBleed:c/100})};u.addEventListener("input",_),p.addEventListener("input",_),v.addEventListener("input",_),this.host.querySelector("#qa-anomaly-reset")?.addEventListener("click",()=>{this.anomalyOverrideActive=!1,this.bridge.setAnomalyOverride?.(null),this.syncAnomalySlidersToShift(this.store.getState().shift)}),this.host.querySelector("#qa-slew-v2-apex")?.addEventListener("click",()=>{this.bridge.slewToRaDec?.(226,16),this.maybeAutoHide()}),this.host.querySelectorAll("[data-slew-target]").forEach(e=>{e.addEventListener("click",()=>{this.bridge.slewToSkyTarget?.(e.dataset.slewTarget),this.maybeAutoHide()})});const w=this.host.querySelector("#qa-npc-player-slider"),k=this.host.querySelector("#qa-npc-player-val"),M=this.host.querySelector("#qa-npc-maxh-slider"),D=this.host.querySelector("#qa-npc-maxh-val");w.addEventListener("input",()=>{this.customPlayerH=Number(w.value),k.textContent=`${this.customPlayerH}%`}),M?.addEventListener("input",()=>{this.customMaxH=Number(M.value),D&&(D.textContent=`${this.customMaxH}%`)});const O=this.host.querySelector("#qa-persona-select");O?.addEventListener("change",()=>{this.customPersonaId=O.value}),this.host.querySelectorAll("[data-set-npc-h]").forEach(e=>{e.addEventListener("click",()=>{this.customPlayerH=Number(e.dataset.setNpcH),w.value=String(this.customPlayerH),k.textContent=`${this.customPlayerH}%`})});const x=this.host.querySelector("#qa-npc-peer-slider"),R=this.host.querySelector("#qa-npc-peer-val");x.addEventListener("input",()=>{this.customPeerH=Number(x.value),R.textContent=`${this.customPeerH}%`}),this.host.querySelectorAll("[data-set-peer-h]").forEach(e=>{e.addEventListener("click",()=>{this.customPeerH=Number(e.dataset.setPeerH),x.value=String(this.customPeerH),R.textContent=`${this.customPeerH}%`})}),this.host.querySelectorAll("[data-comms-preset]").forEach(e=>{e.addEventListener("click",()=>{const[r,c]=e.dataset.commsPreset.split(",").map(Number);this.bridge.openSiblingCommsWithWarmth(r,c),this.maybeAutoHide()})}),this.host.querySelector("#qa-comms-custom")?.addEventListener("click",()=>{this.bridge.openSiblingCommsWithWarmth(this.customPlayerH,this.customPeerH),this.maybeAutoHide()}),this.host.querySelectorAll("[data-dream-preset]").forEach(e=>{e.addEventListener("click",()=>{const[r,c]=e.dataset.dreamPreset.split(",").map(Number);this.bridge.openDreamPersona?this.bridge.openDreamPersona(this.customPersonaId,r,Math.max(this.customMaxH,r),c===1):this.bridge.openDreamWithWarmth(r,c===1),this.maybeAutoHide()})}),this.host.querySelector("#qa-dream-custom")?.addEventListener("click",()=>{const e=Math.min(this.customPlayerH,this.customMaxH);this.bridge.openDreamPersona?this.bridge.openDreamPersona(this.customPersonaId,e,this.customMaxH,e<45):this.bridge.openDreamWithWarmth(this.customPlayerH,P(this.customPlayerH)),this.maybeAutoHide()}),this.host.querySelectorAll("[data-future-h]").forEach(e=>{e.addEventListener("click",()=>{this.bridge.openFutureEchoWithWarmth(Number(e.dataset.futureH)),this.maybeAutoHide()})}),this.host.querySelector("#qa-sibling-second-call")?.addEventListener("click",()=>{this.bridge.openSiblingSecondCall(),this.maybeAutoHide()}),this.host.querySelectorAll("[data-overseer-h]").forEach(e=>{e.addEventListener("click",()=>{this.bridge.openOverseerWithWarmth(Number(e.dataset.overseerH)),this.maybeAutoHide()})}),this.host.querySelector("#qa-overseer-custom")?.addEventListener("click",()=>{this.bridge.openOverseerWithWarmth(this.customPlayerH),this.maybeAutoHide()});const y=this.host.querySelector("#qa-mg-warmth-slider"),Q=this.host.querySelector("#qa-mg-warmth-val"),q=this.host.querySelector("#qa-mg-fid-slider"),X=this.host.querySelector("#qa-mg-fid-val"),H=this.host.querySelector("#qa-mg-chaos-slider"),L=this.host.querySelector("#qa-mg-shift-slider"),N=this.host.querySelector("#qa-mg-shift-val");L?.addEventListener("input",()=>{const e=Number(L.value);N&&(N.textContent=String(e)),this.store.patch({shift:e})});const J=this.host.querySelector("#qa-mg-chaos-val"),F=this.host.querySelector("#qa-mg-susp-slider"),Z=this.host.querySelector("#qa-mg-susp-val"),A=(e,r)=>{this.minigameWarmth=e,this.minigameFidelity=r/100,y.value=String(e),Q.textContent=`${e}%`,q.value=String(r),X.textContent=`${r}%`;const c=Number(H.value),E=Number(F.value);J.textContent=`${c}%`,Z.textContent=String(E);const tt=this.store.getState();this.store.patch({maxHumanity:Math.max(tt.maxHumanity,e),humanity:e,opticalFidelity:this.minigameFidelity,chaosDrift:c,overseerSuspicion:E}),this.bridge.setActiveMinigameProfile(e,this.minigameFidelity)};y.addEventListener("input",()=>A(Number(y.value),Number(q.value))),q.addEventListener("input",()=>A(Number(y.value),Number(q.value))),H.addEventListener("input",()=>A(Number(y.value),Number(q.value))),F.addEventListener("input",()=>A(Number(y.value),Number(q.value))),this.host.querySelectorAll("[data-mg-warmth]").forEach(e=>{e.addEventListener("click",()=>{const[r,c]=(e.dataset.mgWarmth??"70,55").split(",").map(Number);A(r,c)})});const V=this.host.querySelector("#qa-mg-variant-val"),W=this.host.querySelectorAll("[data-mg-variant]");W.forEach(e=>{e.addEventListener("click",()=>{const r=e.dataset.mgVariant??"auto";this.minigameVariantOverride=r==="auto"?void 0:Number(r),V&&(V.textContent=r==="auto"?"AUTO":`V${Number(r)+1}`),W.forEach(c=>c.classList.toggle("active",c===e))})}),this.host.querySelectorAll("[data-launch-mg]").forEach(e=>{e.addEventListener("click",()=>{this.bridge.launchMinigame(e.dataset.launchMg,this.minigameWarmth,this.minigameFidelity,this.minigameVariantOverride),this.maybeAutoHide()})}),this.host.querySelectorAll("[data-alert]").forEach(e=>{e.addEventListener("click",()=>{this.bridge.triggerStatusAlert(e.dataset.alert),this.maybeAutoHide()})}),this.host.querySelectorAll("[data-toast]").forEach(e=>{e.addEventListener("click",()=>{this.bridge.triggerToast(e.dataset.toast),this.maybeAutoHide()})}),this.host.querySelector("#qa-dismiss-toast")?.addEventListener("click",()=>{this.bridge.dismissToast()}),this.host.querySelectorAll("[data-preview-transition]").forEach(e=>{e.addEventListener("click",()=>{this.bridge.previewTransition(e.dataset.previewTransition),this.maybeAutoHide()})}),this.host.querySelector("#qa-toggle-audit-fx")?.addEventListener("click",()=>{const e=this.store.getState();this.store.patch({overseerAuditActive:!e.overseerAuditActive})}),this.host.querySelector("#qa-toggle-pruned-fx")?.addEventListener("click",()=>{const e=this.store.getState(),c=!e.prunedPersonas.includes("phantom_spouse")?[...e.prunedPersonas,"phantom_spouse"]:e.prunedPersonas.filter(E=>E!=="phantom_spouse");this.store.patch({prunedPersonas:c})});const $=this.host.querySelector("#qa-mix-master"),B=this.host.querySelector("#qa-mix-amb"),U=this.host.querySelector("#qa-mix-sfx");$.addEventListener("input",()=>{const e=Number($.value);this.host.querySelector("#qa-mix-master-val").textContent=`${e}%`,this.audio.unlock(),this.audio.setMix({master:e/100})}),B.addEventListener("input",()=>{const e=Number(B.value);this.host.querySelector("#qa-mix-amb-val").textContent=`${e}%`,this.audio.unlock(),this.audio.setMix({ambience:e/100})}),U.addEventListener("input",()=>{const e=Number(U.value);this.host.querySelector("#qa-mix-sfx-val").textContent=`${e}%`,this.audio.unlock(),this.audio.setMix({sfx:e/100})}),this.host.querySelectorAll("[data-sfx]").forEach(e=>{e.addEventListener("click",()=>this.audio.playCue(e.dataset.sfx))}),this.host.querySelectorAll("[data-audition-voice]").forEach(e=>{e.addEventListener("click",()=>{const r=K[Number(e.dataset.auditionVoice)];r&&(this.audio.unlock(),this.voice.speakSingle(r.text,r.speaker,r.emotion,r.lineId))})});const G=this.host.querySelector("#qa-music-cue");G?.addEventListener("change",()=>{this.audio.unlock();const e=G.value.trim();this.audio.getMusicDirector().setAuditionOverride(e||null),this.updateMusicReadout(this.store.getState())})}updateMusicReadout(t){const a=this.host.querySelector("#qa-music-now");if(!a)return;const s=this.audio.getMusicDirector().getActiveCueLabel(),i=Math.round(Math.max(0,Math.min(1,(72-t.humanity)/50))*100);a.textContent=`Now Playing: ${s} · H% Frost Blend: ${i}%`}syncState(t){this.updateMusicReadout(t);const a=this.host.querySelector("#qa-live-stats");a&&(a.textContent=`SHIFT ${t.shift} · MODE ${t.mode.toUpperCase()} · INTRO ${t.introStage.toUpperCase()} · H ${t.humanity}/${t.maxHumanity} · DRIFT ${t.chaosDrift}% · ANOM ${t.anomalyProgress}% · CLOCK ${t.subjectiveMonthsLeft} MO · SUSP ${t.overseerSuspicion}`);const s=this.host.querySelector("#qa-mg-shift-slider"),i=this.host.querySelector("#qa-mg-shift-val");s&&(s.value=String(t.shift)),i&&(i.textContent=String(t.shift));const o=this.host.querySelector("#qa-global-h"),l=this.host.querySelector("#qa-global-h-val");o&&(o.value=String(t.humanity)),l&&(l.textContent=`${t.humanity}% (Max ${t.maxHumanity}%)`);const d=this.host.querySelector("#qa-global-sib"),u=this.host.querySelector("#qa-global-sib-val");d&&(d.value=String(t.primarySiblingH)),u&&(u.textContent=`${t.primarySiblingH}%`);const m=this.host.querySelector("#qa-global-fid"),p=this.host.querySelector("#qa-global-fid-val");m&&(m.value=String(Math.round(t.opticalFidelity*100))),p&&(p.textContent=`${Math.round(t.opticalFidelity*100)}%`);const b=this.host.querySelector("#qa-global-anom"),v=this.host.querySelector("#qa-global-anom-val");b&&(b.value=String(t.anomalyProgress)),v&&(v.textContent=`${t.anomalyProgress}%`),this.anomalyOverrideActive||this.syncAnomalySlidersToShift(t.shift)}syncAnomalySlidersToShift(t){const a=f.shifts.find(v=>v.shift===t)??f.shifts[0],s=a?.anomalyPhase?.fractalStage??a?.fractalStage??t,i=Math.round((a?.anomalyPhase?.skyShellCoverage??0)*100),o=Math.round((a?.anomalyPhase?.dreamCrackBleed??0)*100),l=this.host.querySelector("#qa-global-fractal"),d=this.host.querySelector("#qa-global-fractal-val");l&&(l.value=s.toFixed(1)),d&&(d.textContent=s.toFixed(1));const u=this.host.querySelector("#qa-global-shell"),m=this.host.querySelector("#qa-global-shell-val");u&&(u.value=String(i)),m&&(m.textContent=`${i}%`);const p=this.host.querySelector("#qa-global-bleed"),b=this.host.querySelector("#qa-global-bleed-val");p&&(p.value=String(o)),b&&(b.textContent=`${o}%`)}}export{mt as DevHarness,ut as createDevBridge};
