/* Public gateway URL configuration. The URL is not a secret; customer/provider keys are never stored here. */
(()=>{"use strict";
const KEY="forge-api-base";
const DEFAULT_GATEWAY="https://novaris-forge-api.schoolershubit5.workers.dev";
let saved="";
try{saved=localStorage.getItem(KEY)||""}catch{}
const initial=String(window.FORGE_API_BASE||saved||DEFAULT_GATEWAY).trim().replace(/\/$/,"");
window.FORGE_API_BASE=initial;
window.FORGE_API_CONFIG={
 save(value){const url=String(value||"").trim().replace(/\/$/,"");if(!/^https:\/\//i.test(url))throw Error("Use a secure https:// Worker URL.");window.FORGE_API_BASE=url;try{localStorage.setItem(KEY,url)}catch{}return url},
 clear(){window.FORGE_API_BASE="";try{localStorage.removeItem(KEY)}catch{}}
};
})();