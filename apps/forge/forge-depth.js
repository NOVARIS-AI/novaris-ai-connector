(() => {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const targets = ".resource-card,.feature-card,.model-provider-card,.keyhub-panel,.model-summary>div,.keyhub-metrics>div,.aside-card,.profile-section,.documentation-link";
  const reset = el => {
    el.style.setProperty("--tilt-x","0deg");
    el.style.setProperty("--tilt-y","0deg");
    el.style.setProperty("--pointer-x","50%");
    el.style.setProperty("--pointer-y","30%");
    el.style.setProperty("--glow","0");
  };
  const bind = root => {
    if (reduced || coarse) return;
    root.querySelectorAll?.(targets).forEach(el => {
      if (el.dataset.depthReady) return;
      el.dataset.depthReady = "1";
      el.addEventListener("pointermove", event => {
        if (event.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const x = Math.max(0,Math.min(1,(event.clientX-r.left)/r.width));
        const y = Math.max(0,Math.min(1,(event.clientY-r.top)/r.height));
        el.style.setProperty("--tilt-x",((.5-y)*5.5).toFixed(2)+"deg");
        el.style.setProperty("--tilt-y",((x-.5)*6.5).toFixed(2)+"deg");
        el.style.setProperty("--pointer-x",(x*100).toFixed(1)+"%");
        el.style.setProperty("--pointer-y",(y*100).toFixed(1)+"%");
        el.style.setProperty("--glow","1");
      },{passive:true});
      el.addEventListener("pointerleave",()=>reset(el),{passive:true});
      el.addEventListener("blur",()=>reset(el),{passive:true});
    });
  };
  const observe = new MutationObserver(records => {
    for(const record of records) for(const node of record.addedNodes) {
      if(node.nodeType===1){if(node.matches?.(targets))bind(node.parentElement||document);bind(node);}
    }
  });
  const start = () => {
    bind(document);
    observe.observe(document.body,{childList:true,subtree:true});
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
  document.addEventListener("visibilitychange",()=>{if(document.hidden)document.querySelectorAll(targets).forEach(reset)});
})();