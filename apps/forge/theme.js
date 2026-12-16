(() => {
  "use strict";
  const root=document.documentElement;
  const button=document.getElementById("theme-toggle");
  const meta=document.querySelector('meta[name="theme-color"]');
  const apply=theme=>{
    const dark=theme==="dark";
    if(dark) root.dataset.theme="dark";
    else delete root.dataset.theme;
    if(button){
      button.setAttribute("aria-pressed",String(dark));
      button.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
      button.innerHTML='<span class="theme-toggle-icon" aria-hidden="true">'+(dark?"☀":"☾")+'</span><span class="theme-toggle-label">'+(dark?"Light mode":"Dark mode")+'</span>';
    }
    if(meta)meta.setAttribute("content",dark?"#0c1422":"#f6f5f0");
  };
  let saved="light";
  try{saved=localStorage.getItem("forge-theme")==="dark"?"dark":"light"}catch(error){}
  apply(saved);
  button?.addEventListener("click",()=>{
    const next=root.dataset.theme==="dark"?"light":"dark";
    apply(next);
    try{localStorage.setItem("forge-theme",next)}catch(error){}
  });
})();