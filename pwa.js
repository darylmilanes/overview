(()=>{"use strict";
let promptEvent=null,registration=null,busy=false;
const refresh=document.getElementById("collectionRefresh"),install=document.getElementById("collectionInstall"),help=document.getElementById("installHelp"),status=document.getElementById("pwaStatus");
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
let noticeTimer;const notify=t=>{clearTimeout(noticeTimer);status.textContent=t;noticeTimer=setTimeout(()=>{status.textContent=""},5000)};
if(standalone())install.hidden=true;

window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();promptEvent=e});
window.addEventListener("appinstalled",()=>{install.hidden=true;promptEvent=null});
install.addEventListener("click",async()=>{window.closeCollectionDrawer?.();if(promptEvent){const p=promptEvent;promptEvent=null;try{await p.prompt();await p.userChoice}catch{help.showModal()}}else help.showModal()});
if("serviceWorker" in navigator){navigator.serviceWorker.register("./service-worker.js").then(r=>{registration=r}).catch(()=>notify("Offline setup unavailable."))}
refresh.addEventListener("click",async()=>{if(busy)return;busy=true;refresh.disabled=true;refresh.setAttribute("aria-busy","true");notify("Checking for updates…");try{if("serviceWorker" in navigator){const r=registration||await navigator.serviceWorker.getRegistration();if(r){await Promise.race([r.update().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,4000))]);const worker=r.installing||r.waiting;if(worker&&worker.state!=="activated"){await new Promise(resolve=>{const done=()=>{clearTimeout(timer);worker.removeEventListener("statechange",check);resolve()};const check=()=>{if(["activated","redundant"].includes(worker.state))done()};const timer=setTimeout(done,6000);worker.addEventListener("statechange",check);check()})}}}}catch{notify("Update check unavailable. Reloading…")}finally{location.reload()}});
})();