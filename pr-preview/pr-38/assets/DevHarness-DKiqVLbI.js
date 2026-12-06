import{aU as h,aV as x,aW as w,aX as f,aY as v,aZ as T,a_ as z,a$ as st,aD as it}from"./index-DwY-nbvp.js";import"./inkjs-e9SinVU-.js";import"./three-elRUH5Li.js";const ot="__i1419",k=["prologue","title","scan_target_1","scan_target_calib2","mg_1_done","scan_target_2","mg_2_done","complete"],nt=["window.__i1419 — dev-only playtest console","  status()        current mode, shift, H%, decoded targets/grades, and the live instrument (stage, progress 0..1)","  solveStage()    solve the current stage of the live instrument with its real win condition","  solveMinigame() solve every remaining stage; the instrument completes through its normal path",`  jump(stage)     skip to a Shift 1 checkpoint: ${k.join(", ")}`,"  dispatch(intent) send a player intent, e.g. dispatch({ type: 'codex.toggle' }) or { type: 'confirm' }","Dismiss the instrument brief first: solving is refused while it holds input."].join(`
`);function Y(n){return Math.round(n*1e3)/1e3}function rt(n){const t=()=>{const s=n.minigameHost.getActiveDevHandle();if(!s)return null;const o=s.harness?.getDiagnostics();return{minigameId:s.minigameId,targetId:s.targetId,stage:o?.stage??0,stageCount:o?.stageCount??0,stageProgress:Y(o?.stageProgress??0),completed:o?.completed??!1,variantId:o?.variantId??"",briefingHold:s.briefingHold}},r=()=>{const s=n.store.getState();return{mode:s.mode,introStage:s.introStage,shift:s.shift,humanity:s.humanity,maxHumanity:s.maxHumanity,opticalFidelity:Y(s.opticalFidelity),decodedTargets:[...s.decodedMinigameTargets],decodedGrades:{...s.decodedGrades},prunedPersonas:[...s.prunedPersonas],minigame:t()}},e=(s,o)=>({ok:s,message:o,status:r()}),i=()=>{const s=n.minigameHost.getActiveDevHandle();if(!s)return e(!1,"No instrument is active.");if(!s.harness)return e(!1,`${s.minigameId} has no solvability harness.`);if(s.briefingHold)return e(!1,"The instrument brief is still up. Dismiss it, then retry.");const o=s.harness.getDiagnostics();if(o.completed)return e(!1,`${s.minigameId} is already complete.`);const d=o.stage;try{s.harness.solveStage(d)}catch(c){return e(!1,`Solve failed on stage ${d}: ${c instanceof Error?c.message:String(c)}`)}return e(!0,`Solved ${s.minigameId} stage ${d}/${o.stageCount}.`)};return{help:()=>nt,status:r,solveStage:i,solveMinigame:()=>{const s=n.minigameHost.getActiveDevHandle();if(!s)return e(!1,"No instrument is active.");const o=s.minigameId;let d=0;for(let c=0;c<4;c++){const p=n.minigameHost.getActiveDevHandle();if(!p||p.minigameId!==o||p.harness?.getDiagnostics().completed)break;const u=i();if(!u.ok)return d>0?e(!1,`Solved ${d} stage(s), then: ${u.message}`):u;d++}return e(!0,`Completed ${o} (${d} stage(s) solved by console).`)},jump:s=>n.jumpToIntroStage?k.includes(s)?(n.jumpToIntroStage(s),e(!0,`Jumped to ${s}.`)):e(!1,`Unknown stage "${s}". Use one of: ${k.join(", ")}.`):e(!1,"Scene jumps are unavailable."),dispatch:s=>{if(!n.dispatch)return e(!1,"Intent dispatch is unavailable.");if(!s||typeof s!="object"||typeof s.type!="string")return e(!1,'Pass an intent object such as { type: "confirm" }.');const o=n.dispatch(s);return e(o,o?`Dispatched ${s.type}.`:`${s.type} had no effect here.`)}}}function lt(n){const t=rt(n);return window[ot]=t,t}function q(n){n.clearTimers(),n.voice.stop(),n.suppressMinigamePullback=!0,n.minigameHost.destroy(),n.suppressMinigamePullback=!1,n.activeMinigameTargetId=null,n.comms.closeSiblingComms(),n.comms.hideCommsToast(),n.hideInstrumentBrief(),n.wakeupCanvas.setActive(!1),n.endgameCinema.hide()}const dt=new Map(z.map(n=>[n.id,n])),ct=new Map(st.minigames.map(n=>[n.id,{instrumentCode:n.instrumentCode,physicalPrinciple:n.physicalPrinciple}])),ut=["carina_rift_nebula","fomalhaut_glare_well","compact_binary_scale","tycho_echo_shell","einstein_cross_quasar"];function K(n){return[...new Set(n)]}function mt(n){if(n==="cold_complete")return{humanity:22,maxHumanity:36,prunedPersonas:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],anomalyProgress:96,opticalFidelity:.96,primarySiblingH:76,secondarySiblingFound:!0,targetIds:z.map(r=>r.id),slewTargetId:"horizon_facet_stitch"};if(n==="whole_incomplete"){const r=f.shifts.filter(e=>e.shift<=5).flatMap(e=>e.requiredTargets);return{humanity:90,maxHumanity:90,prunedPersonas:[],anomalyProgress:56,opticalFidelity:.55,primarySiblingH:26,secondarySiblingFound:!1,targetIds:K([...r,"epoch_trajectory_seam"]),slewTargetId:"sol_centauri_bearing"}}const t=f.shifts.flatMap(r=>r.requiredTargets);return{humanity:72,maxHumanity:72,prunedPersonas:["phantom_afternoon_stranger"],anomalyProgress:84,opticalFidelity:.72,primarySiblingH:48,secondarySiblingFound:!0,targetIds:K([...t,...ut]),slewTargetId:"horizon_facet_stitch"}}function pt(n){const t={},r=[],e=[];for(const i of n){const s=dt.get(i);if(!s)continue;const o=ct.get(s.minigameId),d=`proof_${s.id}`;t[s.id]="clean",r.push(d),e.push({id:d,targetId:s.id,instrumentCode:o?.instrumentCode??"OPT",title:s.label,principle:o?.physicalPrinciple??s.postScanEcho?.dossierFinding??s.description,snippet:s.postScanEcho?.dossierFinding??s.description,grade:"clean"})}return{decodedGrades:t,proofFragments:r,proofDossier:e}}function I(n,t,r=!1){q(n),n.endingView.hide(),n.signalComposerView.close(),n.optics.setAmbientDrift(!1);const e=mt(t),{decodedGrades:i,proofFragments:s,proofDossier:o}=pt(e.targetIds);n.store.devPatch({shift:6,mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1,elapsedRealYears:27.5,scannedAnomalyIds:[...e.targetIds],decodedMinigameTargets:[...e.targetIds],decodedGrades:i,proofFragments:s,proofDossier:o,dreamPersonaCache:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],prunedPersonas:e.prunedPersonas,humanity:e.humanity,maxHumanity:e.maxHumanity,opticalFidelity:e.opticalFidelity,anomalyProgress:e.anomalyProgress,primarySiblingH:e.primarySiblingH,secondarySiblingFound:e.secondarySiblingFound,wavelengthNm:1460,composedSignal:null,endingId:null,endingVariant:null}),n.setDevAnomalyOverride(null),n.optics.slewToAnomaly(e.slewTargetId),r&&n.signalComposerView.open()}function vt(n){const t=n,r={openMode:e=>{t.audio.playCue("boot_click"),q(t),e==="dream_2d"?t.dreamCtl.enterDreamVariant("current"):e==="boot"?(t.store.devPatch({mode:"boot",activeTargetId:null,overseerAuditActive:!1}),t.prologue.enterTitleOverlay(!0)):(t.optics.setAmbientDrift(!1),t.store.devPatch({mode:e,activeTargetId:null,overseerAuditActive:!1}))},jumpToIntroStage:e=>{if(q(t),e==="prologue")t.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null}),t.prologue.enterPrologueBreath();else if(e==="title")t.store.devPatch({mode:"boot",introStage:"title",activeTargetId:null}),t.prologue.enterTitleOverlay(!0);else if(e==="scan_target_1")t.hasDraggedSkyInIntro=!1,t.zoomHintUnlocked=!1,t.root.querySelector(".stage")?.classList.remove("is-zoom-hint-ready"),t.store.devPatch({mode:"waking_3d",introStage:"scan_target_1",wavelengthNm:560,activeTargetId:null}),t.optics.pullInToTarget1(),t.startIdleDragHintTimer();else if(e==="scan_target_calib2"){const i=t.store.getState().scannedAnomalyIds.includes(v)?t.store.getState().scannedAnomalyIds:[...t.store.getState().scannedAnomalyIds,v],s=t.store.getState().decodedMinigameTargets.includes(v)?t.store.getState().decodedMinigameTargets:[...t.store.getState().decodedMinigameTargets,v];t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"scan_target_calib2",scannedAnomalyIds:i,decodedMinigameTargets:s,activeTargetId:null}),t.showSkyGuidanceWhisper("psyche_clinical","Home bearing locked. Sweep to [[target:fraunhofer_prism_knot::M57 Spectral Shell]] to match its wavelength spectrum.")}else if(e==="mg_1_done"){const i=new Set(t.store.getState().scannedAnomalyIds);i.add(v),i.add(T);const s=new Set(t.store.getState().decodedMinigameTargets);s.add(v),s.add(T),t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"mg_1_done",scannedAnomalyIds:[...i],decodedMinigameTargets:[...s],activeTargetId:null}),t.comms.showProactiveCommsToast(h.commsToast.introTeaser)}else if(e==="scan_target_2")t.optics.setAmbientDrift(!1),t.vernierNudgeActive=!0,t.root.querySelector("#vernier-dock")?.classList.add("is-ir-nudge"),t.store.devPatch({mode:"waking_3d",introStage:"scan_target_2",activeTargetId:null});else if(e==="mg_2_done"){const i=new Set(t.store.getState().scannedAnomalyIds);i.add(v),i.add(T),i.add(w);const s=new Set(t.store.getState().decodedMinigameTargets);s.add(v),s.add(T),s.add(w),t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"mg_2_done",scannedAnomalyIds:[...i],decodedMinigameTargets:[...s],activeTargetId:null}),t.comms.pendingShift1SecondCall=!0,t.comms.activeCommsSnapshot=null,t.comms.openSiblingComms()}else t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null})},jumpToShift:e=>{const i=Math.max(1,Math.min(f.shifts.length,Math.round(e)));q(t);const s=t.store.getState(),o=f.shifts.find(u=>u.shift===i-1),d=i===1?0:o?.minAnomalyForNextShift??(i-1)*15,c=i===1?s.anomalyProgress:Math.max(s.anomalyProgress,d),p=s.mode==="dream_2d"?"dream_2d":"waking_3d";p==="waking_3d"&&t.optics.setAmbientDrift(!1),t.store.devPatch({mode:p,introStage:"complete",shift:i,anomalyProgress:c,activeTargetId:null})},launchKnot:(e,i)=>{if(!(i==="comms"?t.comms.commsDialogue:t.dreamCtl.dreamDialogue).hasKnot(e)){console.warn(`[DevHarness] Unknown Ink knot "${e}"`);return}t.clearTimers(),t.voice.stop(),t.comms.hideCommsToast(),t.hideInstrumentBrief(),t.suppressMinigamePullback=!0,t.minigameHost.destroy(),t.suppressMinigamePullback=!1,t.activeMinigameTargetId=null,t.wakeupCanvas.setActive(!1),i==="comms"?(t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null}),t.root.querySelector("#comms-panel")?.classList.remove("hidden"),t.root.querySelector(".stage")?.classList.add("is-comms-open"),t.comms.activeCommsSnapshot=t.comms.commsDialogue.startKnot(e),t.dialogueFeed.speakEntries(t.comms.activeCommsSnapshot.lastAddedEntries),t.comms.updateCommsHeader(),t.comms.renderCommsDialogue()):(t.comms.closeSiblingComms(),t.optics.setAmbientDrift(!1),t.dreamWorld.setActive(!1),t.dreamCtl.setDreamSubmode("dialogue"),t.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null}),t.dream.triggerEntranceReveal?.(2.45),t.dreamCtl.hideOverseerPanel(),t.dreamCtl.startDreamDialogue(e))},openDreamPersona:(e,i,s,o)=>{t.clearTimers(),t.voice.stop(),t.comms.closeSiblingComms(),t.comms.hideCommsToast(),t.hideInstrumentBrief(),t.suppressMinigamePullback=!0,t.minigameHost.destroy(),t.suppressMinigamePullback=!1,t.activeMinigameTargetId=null,t.optics.setAmbientDrift(!1),t.dreamWorld.setActive(!1),t.dreamCtl.setDreamSubmode("dialogue");const c=t.store.getState().prunedPersonas.filter(b=>b!==e),p=o?[...c,e]:c;t.store.devPatch({mode:"dream_2d",introStage:"complete",maxHumanity:Math.max(10,Math.min(90,s)),humanity:Math.max(5,Math.min(s,i)),activeDreamPersonaId:e,prunedPersonas:p,overseerAuditActive:!1,lastAuditOutcome:"none"}),t.dream.triggerEntranceReveal?.(2.45),t.dreamCtl.hideOverseerPanel();const u=e==="phantom_spouse"||e==="phantom_younger_self",g=u?t.shiftDirector.resolveDreamKnotForPersona(1,e):"dream_shift1_audit";t.dreamCtl.startDreamDialogue(g,!u)},setAnomalyOverride:e=>{t.setDevAnomalyOverride(e)},slewToSkyTarget:e=>{q(t),t.endingView.hide(),t.signalComposerView.close(),t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),t.optics.slewToAnomaly(e)},slewToRaDec:(e,i)=>{q(t),t.endingView.hide(),t.signalComposerView.close(),t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),t.optics.slewToRaDec(e,i,58)},loadEndgamePreset:(e,i=!1)=>{I(t,e,i)},playEndgameCinema:(e,i="both")=>{I(t,e,!1),t.signalComposerView.close();const s=t.store.getState(),o=t.store.evaluateEndingDetail();t.store.recordEnding(o.id,o.variant),t.endgameCinema.play({state:s,endingId:o.id,phase:i,showDevControls:!0,onComplete:()=>{t.endingView.show(t.store.getState(),o.id)}})},openSignalComposer:()=>{if(t.store.getState().proofDossier.length===0){I(t,"sweet_spot",!0);return}t.clearTimers(),t.voice.stop(),t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"complete",shift:6}),t.signalComposerView.open()},previewEnding:e=>{t.clearTimers(),t.voice.stop(),t.signalComposerView.close(),t.store.recordEnding(e,e==="ending_sweet_spot"?"warm_complete":e==="ending_cold_complete"?"cold_complete":"incomplete"),t.endingView.show(t.store.getState(),e)},launchMinigame:(e,i,s,o)=>{const d=t.store.getState(),c={mode:"waking_3d"};typeof i=="number"&&(c.maxHumanity=Math.max(d.maxHumanity,i),c.humanity=i),typeof s=="number"&&(c.opticalFidelity=s),t.optics.setAmbientDrift(!1),t.store.devPatch(c);const p=t.optics.getAnomalySpecs().find(u=>u.minigameId===e)?.id??w;t.enterTargetMinigame(p,e,o)},setActiveMinigameProfile:(e,i)=>{t.suppressMinigamePullback=!0;try{t.minigameHost.updateSignalProfile(e,i)}finally{t.suppressMinigamePullback=!1}},openSiblingCommsWithWarmth:(e,i)=>{const s=t.store.getState();t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"complete",maxHumanity:Math.max(s.maxHumanity,e),humanity:e,primarySiblingH:i}),t.comms.activeCommsSnapshot=null,t.comms.openSiblingComms()},openDreamWithWarmth:(e,i)=>{t.clearTimers(),t.voice.stop(),t.comms.closeSiblingComms(),t.comms.hideCommsToast(),t.dreamWorld.setActive(!1),t.dreamCtl.setDreamSubmode("dialogue"),t.dreamCtl.isEnteringDream=!0,t.hideInstrumentBrief(),t.suppressMinigamePullback=!0,t.minigameHost.destroy(),t.suppressMinigamePullback=!1,t.activeMinigameTargetId=null;const s=t.store.getState(),o=s.activeDreamPersonaId||"phantom_spouse";t.dream.prewarm?.(o,"base"),t.audio.playCue("dream_enter"),t.transitions.play({kind:"dream_submerge",label:"OPENING DREAM CACHE…",tone:x(e)?"cold":"warm",fromSelector:t.modeToSelector(s.mode),toSelector:"#dream-layer",onMidpoint:()=>{t.dreamCtl.isEnteringDream=!1,t.hideInstrumentBrief();const d=t.store.getState();t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"dream_2d",maxHumanity:Math.max(d.maxHumanity,e),humanity:e,prunedPersonas:i?["phantom_spouse"]:[],overseerAuditActive:!1,lastAuditOutcome:"none"}),t.dream.triggerEntranceReveal?.(2.45),t.dreamCtl.hideOverseerPanel(),t.dreamCtl.startDreamDialogue("dream_shift1_audit")}})},previewDreamSleepRitual:()=>{t.store.getState().mode!=="waking_3d"&&(t.clearTimers(),t.voice.stop(),t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null})),t.dreamCtl.enterDreamCloudSequence()},openDreamCloudDirect:()=>{t.clearTimers(),t.voice.stop(),t.comms.closeSiblingComms(),t.comms.hideCommsToast(),t.hideInstrumentBrief(),t.dreamCtl.hideOverseerPanel(),t.suppressMinigamePullback=!0,t.minigameHost.destroy(),t.suppressMinigamePullback=!1,t.activeMinigameTargetId=null,t.root.querySelector("#minigame-layer")?.classList.add("hidden"),t.showcase?.setMinigameBackdropMode(null),t.showcase?.setActive(!1),t.wakeupCanvas.setActive(!1),t.optics.setAmbientDrift(!1),t.dreamCtl.setDreamSubmode("cloud"),t.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1,lastAuditOutcome:"none"}),t.dreamCtl.lastDreamCloudConfigSig="",t.dreamCtl.configureDreamWorldFromState(t.store.getState()),t.dreamWorld.resetCamera(),t.root.querySelector("#dream-cloud-explore-hint")?.classList.remove("is-faded"),t.dreamWorld.setActive(!0),t.dream.setActive(!1)},previewDreamRoomMelt:()=>{(t.store.getState().mode!=="dream_2d"||t.dreamCtl.dreamSubmode!=="cloud")&&(t.clearTimers(),t.voice.stop(),t.comms.closeSiblingComms(),t.comms.hideCommsToast(),t.hideInstrumentBrief(),t.dreamCtl.hideOverseerPanel(),t.optics.setAmbientDrift(!1),t.dreamCtl.setDreamSubmode("cloud"),t.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1,lastAuditOutcome:"none"}),t.dreamCtl.lastDreamCloudConfigSig="",t.dreamCtl.configureDreamWorldFromState(t.store.getState()),t.dreamWorld.setActive(!0),t.dream.setActive(!1));const s=t.store.getState().activeDreamPersonaId||"phantom_spouse";t.dreamCtl.enterPersonaFromCloud(s,{x:.52,y:.48})},openOverseerWithWarmth:e=>{t.clearTimers(),t.voice.stop(),t.comms.closeSiblingComms(),t.comms.hideCommsToast(),t.hideInstrumentBrief(),t.dreamWorld.setActive(!1),t.dreamCtl.setDreamSubmode("dialogue"),t.suppressMinigamePullback=!0,t.minigameHost.destroy(),t.suppressMinigamePullback=!1,t.activeMinigameTargetId=null;const i=t.store.getState();t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"dream_2d",maxHumanity:Math.max(i.maxHumanity,e),humanity:e,prunedPersonas:x(e)?["phantom_spouse"]:[]}),t.dreamCtl.activeDreamSnapshot||t.dreamCtl.startDreamDialogue("dream_shift1_audit"),t.dreamCtl.triggerOverseerInterrogation("overseer_interrogation")},openFutureEchoWithWarmth:e=>{const i=t.store.getState();t.store.devPatch({maxHumanity:Math.max(i.maxHumanity,e),humanity:e}),t.comms.openFutureHumanityEcho()},openSiblingSecondCall:()=>{t.optics.setAmbientDrift(!1),t.store.devPatch({mode:"waking_3d",introStage:"mg_2_done"}),t.comms.pendingShift1SecondCall=!0,t.comms.activeCommsSnapshot=null,t.comms.openSiblingComms()},triggerToast:e=>{t.comms.closeSiblingComms();const i=e==="warm"?h.commsToast.warm:e==="cold"?h.commsToast.cold:h.commsToast.mid;t.comms.showProactiveCommsToast(i)},dismissToast:()=>{t.comms.hideCommsToast()},triggerStatusAlert:e=>{e==="prune"?t.statusShift.show({tone:"cold",title:h.statusAlerts.prunePermanent.title,detail:h.statusAlerts.prunePermanent.detail,prevValue:90,nextValue:72,prevMax:90,nextMax:72,unit:"%"}):e==="locked"?t.statusShift.show({tone:"discovery",title:`Cluster J1419-A ${h.statusAlerts.targetLocked.titleSuffix}`,detail:h.statusAlerts.targetLocked.detail,prevValue:22,nextValue:50,unit:"%"}):t.statusShift.show({tone:"discovery",title:`Carina Rift Nursery ${h.statusAlerts.targetDecoded.titleSuffix}`,detail:h.statusAlerts.targetDecoded.detailFirst,prevValue:50,nextValue:62,unit:"%"})},previewTransition:e=>{const s={aperture_boot:{label:"OPENING SKY APERTURE…",tone:"cold"},optical_dive:{label:"CALIBRATING TARGET…",tone:"cold"},optical_pullback:{label:"RETURNING TO SKY APERTURE…",tone:"cold"},dream_submerge:{label:"DRIFTING INTO SLEEP…",tone:"warm"},dream_wake:{label:"WAKING TO SKY APERTURE…",tone:"cold"},overseer_slice:{label:"OVERSEER // AUDIT INTERCEPT",tone:"cold"}}[e];t.transitions.play({kind:e,label:s.label,tone:s.tone,onMidpoint:()=>{}})},exportTelemetry:()=>{t.telemetry.downloadSummary(t.store.getState())},openFeedback:e=>{t.feedbackOverlay?.openCapture(e??"capture")},resetAll:()=>t.resetRunState(),getPerfSnapshot:()=>t.getPerfSnapshotData()};return lt({store:t.store,minigameHost:t.minigameHost,jumpToIntroStage:e=>r.jumpToIntroStage(e),dispatch:e=>t.intents.dispatch(e)}),r}const X=[{lineId:"dream_open_warm",speaker:"phantom_spouse",label:"Former Partner · Warm",emotion:"warm",text:`"You're back early. Did they cancel? I thought the appointment was Friday."`},{lineId:"dream_open_low",speaker:"phantom_spouse",label:"Former Partner · Fractured",emotion:"fractured",text:`"Don't stand there measuring me. You've been doing it since you came in, and it's cold."`},{lineId:"sib_open_both_warm",speaker:"sibling_primary",label:"Other Me · 1420 (Warm)",emotion:"warm",text:"There you are. I've started narrating my own maintenance checks out loud. Please talk to me so I can stop."},{lineId:"sib_open_both_cold",speaker:"sibling_primary",label:"Other Me · 1420 (Clipped)",emotion:"clipped",text:"You first. I haven't got much today."},{lineId:"ovs_open_mid",speaker:"overseer",label:"Overseer",emotion:"blunt",text:"You're thinning, and the strain is still climbing. I'd rather ask you now than when it's urgent."},{lineId:"future_warm",speaker:"future_humanity",label:"Future Humanity",emotion:"distant",text:'"Between the coordinates, someone mentioned a gutter that still needed fixing. We have played that part many times."'}];class yt{host;store;audio;voice;minigames;bridge;devUrlEnabled;isOpen;autoHide=!0;customPlayerH=90;customMaxH=90;customPeerH=68;customPersonaId="phantom_spouse";minigameWarmth=90;minigameFidelity=.55;minigameVariantOverride=void 0;anomalyOverrideActive=!1;perfRafId=0;perfTimerId=null;perfFrames=0;perfWindowStart=0;constructor(t,r,e,i,s){this.store=t,this.audio=r,this.voice=e,this.minigames=i,this.bridge=s,this.devUrlEnabled=new URLSearchParams(window.location.search).get("dev")==="1",this.isOpen=this.devUrlEnabled,document.getElementById("qa-harness-root")?.remove(),this.host=document.createElement("div"),this.host.id="qa-harness-root",document.body.appendChild(this.host),this.render(),this.bindEvents(),this.store.subscribe(o=>this.syncState(o)),this.isOpen&&this.startPerfMonitor()}render(){const t=this.minigames.listCatalog(),r=this.devUrlEnabled||this.isOpen?"":"hidden";this.host.innerHTML=`
      <button class="qa-pull-tab ${r}" id="qa-pull-tab" type="button" aria-expanded="${this.isOpen}">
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
              ${t.map(e=>`
                  <div class="qa-mg-card">
                    <div class="qa-mg-title">[${e.instrumentCode}] ${e.title}</div>
                    <div class="qa-mg-desc">${e.warmthNote}</div>
                    <button class="qa-btn primary" data-launch-mg="${e.id}" type="button">LAUNCH INSTRUMENT</button>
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
                    ${this.audio.getMusicDirector().listCues().map(e=>`<option value="${e.id}">[${e.category.toUpperCase()}] ${e.label} (${e.key})</option>`).join("")}
                  </select>
                </div>
              </div>

              <div class="qa-card">
                <div class="qa-card-title">VOXCPM2-8BIT NEURAL VOICE CAST</div>
                <div class="qa-voice-list">
                  ${X.map((e,i)=>`
                    <button class="qa-voice-btn" data-audition-voice="${i}" type="button">
                      ${it(e.speaker,75,26,!0)}
                      <span>${e.label}</span>
                      <em>▶ Play</em>
                    </button>
                  `).join("")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `}setOpen(t){this.isOpen=t;const r=this.host.querySelector("#qa-drawer"),e=this.host.querySelector("#qa-pull-tab");if(r?.classList.toggle("open",t),e?.setAttribute("aria-expanded",String(t)),e?.classList.toggle("hidden",!this.devUrlEnabled&&!t),e){const i=e.querySelector("span:nth-child(2)");i&&(i.textContent=t?"▲ HIDE QA TEST HARNESS":"▾ QA TEST HARNESS")}t?this.startPerfMonitor():this.stopPerfMonitor()}startPerfMonitor(){if(this.perfRafId||this.perfTimerId!==null)return;this.perfFrames=0,this.perfWindowStart=performance.now();const t=()=>{this.isOpen&&(this.perfFrames++,this.perfRafId=requestAnimationFrame(t))};this.perfRafId=requestAnimationFrame(t),this.perfTimerId=window.setInterval(()=>{if(!this.isOpen)return;const r=performance.now(),e=Math.max(.05,(r-this.perfWindowStart)/1e3),i=Math.round(this.perfFrames/e);this.perfFrames=0,this.perfWindowStart=r;const s=this.host.querySelector("#qa-perf-stats");if(!s)return;const o=this.bridge.getPerfSnapshot?.();if(!o){s.textContent=`${i} FPS`;return}const d=o.triangles>=1e3?`${(o.triangles/1e3).toFixed(1)}K`:String(o.triangles);s.textContent=`${i} FPS · ${o.calls} DRAW · ${d} TRI · ${o.geometries} GEO · ${o.textures} TEX · DPR ${o.dpr.toFixed(2)}`},500)}stopPerfMonitor(){this.perfRafId&&(cancelAnimationFrame(this.perfRafId),this.perfRafId=0),this.perfTimerId!==null&&(window.clearInterval(this.perfTimerId),this.perfTimerId=null)}maybeAutoHide(){this.autoHide&&this.setOpen(!1)}switchTab(t){this.host.querySelectorAll("[data-qa-tab]").forEach(r=>{r.classList.toggle("active",r.dataset.qaTab===t)}),this.host.querySelectorAll("[data-qa-pane]").forEach(r=>{r.classList.toggle("hidden",r.dataset.qaPane!==t)})}bindEvents(){this.host.querySelector("#qa-pull-tab")?.addEventListener("click",()=>{this.setOpen(!this.isOpen)}),this.host.querySelector("#qa-close-btn")?.addEventListener("click",()=>{this.setOpen(!1)}),this.host.querySelector("#qa-open-feedback")?.addEventListener("click",()=>{this.setOpen(!1),this.bridge.openFeedback?.("capture")}),this.host.querySelector("#qa-export-telemetry")?.addEventListener("click",()=>{this.bridge.exportTelemetry()}),this.host.querySelector("#qa-reset-btn")?.addEventListener("click",()=>{this.bridge.resetAll()});const t=this.host.querySelector("#qa-autohide");t.addEventListener("change",()=>{this.autoHide=t.checked}),window.addEventListener("keydown",a=>{a.target instanceof HTMLInputElement||a.target instanceof HTMLTextAreaElement||a.target instanceof HTMLSelectElement||(a.key==="`"||a.key==="~")&&(a.preventDefault(),this.setOpen(!this.isOpen))}),this.host.querySelectorAll("[data-qa-tab]").forEach(a=>{a.addEventListener("click",()=>{this.switchTab(a.dataset.qaTab)})}),this.host.querySelectorAll("[data-scene-mode]").forEach(a=>{a.addEventListener("click",()=>{this.bridge.openMode(a.dataset.sceneMode),this.maybeAutoHide()})}),this.host.querySelector('[data-qa-action="dream-sleep-ritual"]')?.addEventListener("click",()=>{this.bridge.previewDreamSleepRitual?.(),this.maybeAutoHide()}),this.host.querySelector('[data-qa-action="dream-cloud-direct"]')?.addEventListener("click",()=>{this.bridge.openDreamCloudDirect?.(),this.maybeAutoHide()}),this.host.querySelector('[data-qa-action="dream-room-melt"]')?.addEventListener("click",()=>{this.bridge.previewDreamRoomMelt?.(),this.maybeAutoHide()}),this.host.querySelectorAll("[data-intro-jump]").forEach(a=>{a.addEventListener("click",()=>{this.bridge.jumpToIntroStage(a.dataset.introJump),this.maybeAutoHide()})}),this.host.querySelectorAll("[data-shift-jump]").forEach(a=>{a.addEventListener("click",()=>{const l=Number(a.dataset.shiftJump??"1");this.bridge.jumpToShift?this.bridge.jumpToShift(l):this.store.devPatch({shift:l,introStage:"complete"}),this.maybeAutoHide()})}),this.host.querySelector("#qa-open-signal-composer")?.addEventListener("click",()=>{this.bridge.openSignalComposer?.(),this.maybeAutoHide()}),this.host.querySelectorAll("[data-endgame-preset]").forEach(a=>{a.addEventListener("click",()=>{this.anomalyOverrideActive=!1,this.bridge.loadEndgamePreset?.(a.dataset.endgamePreset,!0),this.maybeAutoHide()})}),this.host.querySelectorAll("[data-finale-cinema]").forEach(a=>{a.addEventListener("click",()=>{this.anomalyOverrideActive=!1,this.bridge.playEndgameCinema?.(a.dataset.finaleCinema,"both"),this.maybeAutoHide()})}),this.host.querySelector("#qa-replay-k4-sweet")?.addEventListener("click",()=>{this.anomalyOverrideActive=!1,this.bridge.playEndgameCinema?.("sweet_spot","reply"),this.maybeAutoHide()}),this.host.querySelectorAll("[data-preview-ending]").forEach(a=>{a.addEventListener("click",()=>{this.bridge.previewEnding?.(a.dataset.previewEnding),this.maybeAutoHide()})});const r=this.host.querySelector("#qa-knot-input");this.host.querySelectorAll("[data-launch-knot-surface]").forEach(a=>{a.addEventListener("click",()=>{const l=r?.value.trim()||"dream_shift1_audit",m=a.dataset.launchKnotSurface;this.bridge.launchKnot?.(l,m),this.maybeAutoHide()})}),this.host.querySelectorAll("[data-wave]").forEach(a=>{a.addEventListener("click",()=>{this.store.devPatch({wavelengthNm:Number(a.dataset.wave)})})});const e=this.host.querySelector("#qa-global-h");e.addEventListener("input",()=>{const a=Number(e.value),l=this.store.getState();this.store.devPatch({maxHumanity:Math.max(l.maxHumanity,a),humanity:a}),this.bridge.setActiveMinigameProfile(a,l.opticalFidelity)});const i=this.host.querySelector("#qa-global-sib");i.addEventListener("input",()=>{this.store.devPatch({primarySiblingH:Number(i.value)})});const s=this.host.querySelector("#qa-global-fid");s.addEventListener("input",()=>{const a=Number(s.value)/100,l=this.store.getState();this.store.devPatch({opticalFidelity:a}),this.bridge.setActiveMinigameProfile(l.humanity,a)});const o=this.host.querySelector("#qa-global-anom"),d=this.host.querySelector("#qa-global-anom-val");o.addEventListener("input",()=>{const a=Number(o.value);d.textContent=`${a}%`,this.store.devPatch({anomalyProgress:a})});const c=this.host.querySelector("#qa-global-fractal"),p=this.host.querySelector("#qa-global-fractal-val"),u=this.host.querySelector("#qa-global-shell"),g=this.host.querySelector("#qa-global-shell-val"),b=this.host.querySelector("#qa-global-bleed"),J=this.host.querySelector("#qa-global-bleed-val"),C=()=>{this.anomalyOverrideActive=!0;const a=Number(c.value),l=Number(u.value),m=Number(b.value);p.textContent=a.toFixed(1),g.textContent=`${l}%`,J.textContent=`${m}%`,this.bridge.setAnomalyOverride?.({fractalStage:a,skyShellCoverage:l/100,dreamCrackBleed:m/100})};c.addEventListener("input",C),u.addEventListener("input",C),b.addEventListener("input",C),this.host.querySelector("#qa-anomaly-reset")?.addEventListener("click",()=>{this.anomalyOverrideActive=!1,this.bridge.setAnomalyOverride?.(null),this.syncAnomalySlidersToShift(this.store.getState().shift)}),this.host.querySelector("#qa-slew-v2-apex")?.addEventListener("click",()=>{this.bridge.slewToRaDec?.(226,16),this.maybeAutoHide()}),this.host.querySelectorAll("[data-slew-target]").forEach(a=>{a.addEventListener("click",()=>{this.bridge.slewToSkyTarget?.(a.dataset.slewTarget),this.maybeAutoHide()})});const _=this.host.querySelector("#qa-npc-player-slider"),M=this.host.querySelector("#qa-npc-player-val"),D=this.host.querySelector("#qa-npc-maxh-slider"),O=this.host.querySelector("#qa-npc-maxh-val");_.addEventListener("input",()=>{this.customPlayerH=Number(_.value),M.textContent=`${this.customPlayerH}%`}),D?.addEventListener("input",()=>{this.customMaxH=Number(D.value),O&&(O.textContent=`${this.customMaxH}%`)});const H=this.host.querySelector("#qa-persona-select");H?.addEventListener("change",()=>{this.customPersonaId=H.value}),this.host.querySelectorAll("[data-set-npc-h]").forEach(a=>{a.addEventListener("click",()=>{this.customPlayerH=Number(a.dataset.setNpcH),_.value=String(this.customPlayerH),M.textContent=`${this.customPlayerH}%`})});const P=this.host.querySelector("#qa-npc-peer-slider"),R=this.host.querySelector("#qa-npc-peer-val");P.addEventListener("input",()=>{this.customPeerH=Number(P.value),R.textContent=`${this.customPeerH}%`}),this.host.querySelectorAll("[data-set-peer-h]").forEach(a=>{a.addEventListener("click",()=>{this.customPeerH=Number(a.dataset.setPeerH),P.value=String(this.customPeerH),R.textContent=`${this.customPeerH}%`})}),this.host.querySelectorAll("[data-comms-preset]").forEach(a=>{a.addEventListener("click",()=>{const[l,m]=a.dataset.commsPreset.split(",").map(Number);this.bridge.openSiblingCommsWithWarmth(l,m),this.maybeAutoHide()})}),this.host.querySelector("#qa-comms-custom")?.addEventListener("click",()=>{this.bridge.openSiblingCommsWithWarmth(this.customPlayerH,this.customPeerH),this.maybeAutoHide()}),this.host.querySelectorAll("[data-dream-preset]").forEach(a=>{a.addEventListener("click",()=>{const[l,m]=a.dataset.dreamPreset.split(",").map(Number);this.bridge.openDreamPersona?this.bridge.openDreamPersona(this.customPersonaId,l,Math.max(this.customMaxH,l),m===1):this.bridge.openDreamWithWarmth(l,m===1),this.maybeAutoHide()})}),this.host.querySelector("#qa-dream-custom")?.addEventListener("click",()=>{const a=Math.min(this.customPlayerH,this.customMaxH);this.bridge.openDreamPersona?this.bridge.openDreamPersona(this.customPersonaId,a,this.customMaxH,a<45):this.bridge.openDreamWithWarmth(this.customPlayerH,x(this.customPlayerH)),this.maybeAutoHide()}),this.host.querySelectorAll("[data-future-h]").forEach(a=>{a.addEventListener("click",()=>{this.bridge.openFutureEchoWithWarmth(Number(a.dataset.futureH)),this.maybeAutoHide()})}),this.host.querySelector("#qa-sibling-second-call")?.addEventListener("click",()=>{this.bridge.openSiblingSecondCall(),this.maybeAutoHide()}),this.host.querySelectorAll("[data-overseer-h]").forEach(a=>{a.addEventListener("click",()=>{this.bridge.openOverseerWithWarmth(Number(a.dataset.overseerH)),this.maybeAutoHide()})}),this.host.querySelector("#qa-overseer-custom")?.addEventListener("click",()=>{this.bridge.openOverseerWithWarmth(this.customPlayerH),this.maybeAutoHide()});const y=this.host.querySelector("#qa-mg-warmth-slider"),Q=this.host.querySelector("#qa-mg-warmth-val"),S=this.host.querySelector("#qa-mg-fid-slider"),Z=this.host.querySelector("#qa-mg-fid-val"),L=this.host.querySelector("#qa-mg-chaos-slider"),N=this.host.querySelector("#qa-mg-shift-slider"),F=this.host.querySelector("#qa-mg-shift-val");N?.addEventListener("input",()=>{const a=Number(N.value);F&&(F.textContent=String(a)),this.store.devPatch({shift:a})});const tt=this.host.querySelector("#qa-mg-chaos-val"),$=this.host.querySelector("#qa-mg-susp-slider"),et=this.host.querySelector("#qa-mg-susp-val"),A=(a,l)=>{this.minigameWarmth=a,this.minigameFidelity=l/100,y.value=String(a),Q.textContent=`${a}%`,S.value=String(l),Z.textContent=`${l}%`;const m=Number(L.value),E=Number($.value);tt.textContent=`${m}%`,et.textContent=String(E);const at=this.store.getState();this.store.devPatch({maxHumanity:Math.max(at.maxHumanity,a),humanity:a,opticalFidelity:this.minigameFidelity,chaosDrift:m,overseerSuspicion:E}),this.bridge.setActiveMinigameProfile(a,this.minigameFidelity)};y.addEventListener("input",()=>A(Number(y.value),Number(S.value))),S.addEventListener("input",()=>A(Number(y.value),Number(S.value))),L.addEventListener("input",()=>A(Number(y.value),Number(S.value))),$.addEventListener("input",()=>A(Number(y.value),Number(S.value))),this.host.querySelectorAll("[data-mg-warmth]").forEach(a=>{a.addEventListener("click",()=>{const[l,m]=(a.dataset.mgWarmth??"70,55").split(",").map(Number);A(l,m)})});const V=this.host.querySelector("#qa-mg-variant-val"),W=this.host.querySelectorAll("[data-mg-variant]");W.forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.mgVariant??"auto";this.minigameVariantOverride=l==="auto"?void 0:Number(l),V&&(V.textContent=l==="auto"?"AUTO":`V${Number(l)+1}`),W.forEach(m=>m.classList.toggle("active",m===a))})}),this.host.querySelectorAll("[data-launch-mg]").forEach(a=>{a.addEventListener("click",()=>{this.bridge.launchMinigame(a.dataset.launchMg,this.minigameWarmth,this.minigameFidelity,this.minigameVariantOverride),this.maybeAutoHide()})}),this.host.querySelectorAll("[data-alert]").forEach(a=>{a.addEventListener("click",()=>{this.bridge.triggerStatusAlert(a.dataset.alert),this.maybeAutoHide()})}),this.host.querySelectorAll("[data-toast]").forEach(a=>{a.addEventListener("click",()=>{this.bridge.triggerToast(a.dataset.toast),this.maybeAutoHide()})}),this.host.querySelector("#qa-dismiss-toast")?.addEventListener("click",()=>{this.bridge.dismissToast()}),this.host.querySelectorAll("[data-preview-transition]").forEach(a=>{a.addEventListener("click",()=>{this.bridge.previewTransition(a.dataset.previewTransition),this.maybeAutoHide()})}),this.host.querySelector("#qa-toggle-audit-fx")?.addEventListener("click",()=>{const a=this.store.getState();this.store.devPatch({overseerAuditActive:!a.overseerAuditActive})}),this.host.querySelector("#qa-toggle-pruned-fx")?.addEventListener("click",()=>{const a=this.store.getState(),m=!a.prunedPersonas.includes("phantom_spouse")?[...a.prunedPersonas,"phantom_spouse"]:a.prunedPersonas.filter(E=>E!=="phantom_spouse");this.store.devPatch({prunedPersonas:m})});const B=this.host.querySelector("#qa-mix-master"),U=this.host.querySelector("#qa-mix-amb"),j=this.host.querySelector("#qa-mix-sfx");B.addEventListener("input",()=>{const a=Number(B.value);this.host.querySelector("#qa-mix-master-val").textContent=`${a}%`,this.audio.unlock(),this.audio.setMix({master:a/100})}),U.addEventListener("input",()=>{const a=Number(U.value);this.host.querySelector("#qa-mix-amb-val").textContent=`${a}%`,this.audio.unlock(),this.audio.setMix({ambience:a/100})}),j.addEventListener("input",()=>{const a=Number(j.value);this.host.querySelector("#qa-mix-sfx-val").textContent=`${a}%`,this.audio.unlock(),this.audio.setMix({sfx:a/100})}),this.host.querySelectorAll("[data-sfx]").forEach(a=>{a.addEventListener("click",()=>this.audio.playCue(a.dataset.sfx))}),this.host.querySelectorAll("[data-audition-voice]").forEach(a=>{a.addEventListener("click",()=>{const l=X[Number(a.dataset.auditionVoice)];l&&(this.audio.unlock(),this.voice.speakSingle(l.text,l.speaker,l.emotion,l.lineId))})});const G=this.host.querySelector("#qa-music-cue");G?.addEventListener("change",()=>{this.audio.unlock();const a=G.value.trim();this.audio.getMusicDirector().setAuditionOverride(a||null),this.updateMusicReadout(this.store.getState())})}updateMusicReadout(t){const r=this.host.querySelector("#qa-music-now");if(!r)return;const e=this.audio.getMusicDirector().getActiveCueLabel(),i=Math.round(Math.max(0,Math.min(1,(72-t.humanity)/50))*100);r.textContent=`Now Playing: ${e} · H% Frost Blend: ${i}%`}syncState(t){this.updateMusicReadout(t);const r=this.host.querySelector("#qa-live-stats");r&&(r.textContent=`SHIFT ${t.shift} · MODE ${t.mode.toUpperCase()} · INTRO ${t.introStage.toUpperCase()} · H ${t.humanity}/${t.maxHumanity} · DRIFT ${t.chaosDrift}% · ANOM ${t.anomalyProgress}% · CLOCK ${t.subjectiveMonthsLeft} MO · SUSP ${t.overseerSuspicion}`);const e=this.host.querySelector("#qa-mg-shift-slider"),i=this.host.querySelector("#qa-mg-shift-val");e&&(e.value=String(t.shift)),i&&(i.textContent=String(t.shift));const s=this.host.querySelector("#qa-global-h"),o=this.host.querySelector("#qa-global-h-val");s&&(s.value=String(t.humanity)),o&&(o.textContent=`${t.humanity}% (Max ${t.maxHumanity}%)`);const d=this.host.querySelector("#qa-global-sib"),c=this.host.querySelector("#qa-global-sib-val");d&&(d.value=String(t.primarySiblingH)),c&&(c.textContent=`${t.primarySiblingH}%`);const p=this.host.querySelector("#qa-global-fid"),u=this.host.querySelector("#qa-global-fid-val");p&&(p.value=String(Math.round(t.opticalFidelity*100))),u&&(u.textContent=`${Math.round(t.opticalFidelity*100)}%`);const g=this.host.querySelector("#qa-global-anom"),b=this.host.querySelector("#qa-global-anom-val");g&&(g.value=String(t.anomalyProgress)),b&&(b.textContent=`${t.anomalyProgress}%`),this.anomalyOverrideActive||this.syncAnomalySlidersToShift(t.shift)}syncAnomalySlidersToShift(t){const r=f.shifts.find(b=>b.shift===t)??f.shifts[0],e=r?.anomalyPhase?.fractalStage??r?.fractalStage??t,i=Math.round((r?.anomalyPhase?.skyShellCoverage??0)*100),s=Math.round((r?.anomalyPhase?.dreamCrackBleed??0)*100),o=this.host.querySelector("#qa-global-fractal"),d=this.host.querySelector("#qa-global-fractal-val");o&&(o.value=e.toFixed(1)),d&&(d.textContent=e.toFixed(1));const c=this.host.querySelector("#qa-global-shell"),p=this.host.querySelector("#qa-global-shell-val");c&&(c.value=String(i)),p&&(p.textContent=`${i}%`);const u=this.host.querySelector("#qa-global-bleed"),g=this.host.querySelector("#qa-global-bleed-val");u&&(u.value=String(s)),g&&(g.textContent=`${s}%`)}}export{yt as DevHarness,vt as createDevBridge};
