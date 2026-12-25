import{ba as s,bb as n,bc as l,bd as r}from"./index-DrJi1lpv.js";import"./inkjs-e9SinVU-.js";import"./three-Bv8Ov1_J.js";function b(){document.getElementById("dev-flags-root")?.remove();const t=document.createElement("div");t.id="dev-flags-root",t.style.cssText="position:fixed;left:12px;bottom:12px;z-index:2147483000;font:12px/1.4 ui-sans-serif,system-ui;color:#e8edf5",document.body.appendChild(t);let o=!1;const d=()=>{const a=n(),i=l.map(e=>`<label style="display:block;padding:8px 0;border-top:1px solid #ffffff1a;cursor:pointer">
        <input type="checkbox" data-flag-id="${e.id}" ${a.has(e.id)?"checked":""} />
        <b>${e.label}</b><br /><span style="opacity:.8">${e.summary}</span><br />
        <span style="opacity:.6">Test: ${e.howToTest}</span></label>`).join("");t.innerHTML=`
      <button type="button" id="dev-flags-toggle" style="background:#141a26e6;color:inherit;border:1px solid #ffffff33;border-radius:14px;padding:4px 10px;cursor:pointer">
        FLAGS · ${a.size} on</button>
      <div id="dev-flags-panel" style="display:${o?"block":"none"};margin-top:6px;width:320px;max-height:60vh;overflow:auto;background:#0d121ce6;border:1px solid #ffffff33;border-radius:10px;padding:4px 12px">
        <div style="padding:6px 0;opacity:.7">Experiments, off by default. Link form: ?flags=id1,id2</div>${i}</div>`,t.querySelector("#dev-flags-toggle")?.addEventListener("click",()=>{o=!o,d()}),t.querySelectorAll("input[data-flag-id]").forEach(e=>e.addEventListener("change",()=>{r(e.dataset.flagId,e.checked),d()}))};s(),d()}export{b as mountFlagsPanel};
