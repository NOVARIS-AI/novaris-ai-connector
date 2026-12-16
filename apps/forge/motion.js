(() => {
  "use strict";
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const selectors=[
    ".welcome-row",".search-section",".metrics",".featured-section",
    ".catalogue-section",".trust-strip",".model-department",".keyhub-section",
    ".resource-card",".feature-card",".model-provider-card",".keyhub-panel",
    ".profile-heading",".profile-section",".aside-card",".documentation-link"
  ].join(",");
  if(reduce){document.documentElement.classList.add("motion-reduced");return;}
  const seen=new WeakSet();
  let observer;
  const reveal=root=>{
    const nodes=[];
    if(root.matches?.(selectors))nodes.push(root);
    root.querySelectorAll?.(selectors).forEach(node=>nodes.push(node));
    nodes.forEach((node,index)=>{
      if(seen.has(node)||node.hidden||node.closest("[hidden]"))return;
      seen.add(node);
      node.classList.add("motion-reveal");
      if(node.matches(".welcome-row,.featured-section,.model-department,.keyhub-section"))node.classList.add("motion-from-left");
      if(node.matches(".trust-strip,.aside-card"))node.classList.add("motion-from-right");
      const siblings=node.parentElement?.querySelectorAll?.(":scope > .resource-card,:scope > .model-provider-card,:scope > .feature-card,:scope > .keyhub-panel");
      if(siblings&&siblings.length>1){
        const position=[...siblings].indexOf(node);
        node.style.setProperty("--motion-delay",Math.min(position,5)*65+"ms");
      }
      if(observer)observer.observe(node);else node.classList.add("motion-visible");
    });
  };
  const start=()=>{
    observer="IntersectionObserver" in window?new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("motion-visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.08,rootMargin:"0px 0px -36px 0px"}):null;
    document.documentElement.classList.add("motion-ready");
    reveal(document);
    const mutations=new MutationObserver(records=>{
      for(const record of records){
        if(record.type==="childList")record.addedNodes.forEach(node=>{if(node.nodeType===1)reveal(node)});
        else if(record.target.hidden===false)reveal(record.target);
      }
    });
    mutations.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();