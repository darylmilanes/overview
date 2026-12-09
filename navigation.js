(()=>{"use strict";
const drawer=document.getElementById("collectionDrawer"), menu=document.querySelector(".collection-menu"), panel=drawer.querySelector(".collection-panel");
function close(){if(drawer.open)drawer.close()}
menu.addEventListener("click",()=>{if(drawer.open){close();return}drawer.showModal();document.body.classList.add("collection-open");menu.setAttribute("aria-expanded","true");panel.focus({preventScroll:true});const active=panel.querySelector("#toc [aria-current=true],#sidebar [aria-current=true]");if(active&&active.getClientRects().length)active.scrollIntoView({block:"nearest"})});
drawer.addEventListener("close",()=>{document.body.classList.remove("collection-open");menu.setAttribute("aria-expanded","false");menu.focus({preventScroll:true})});
drawer.addEventListener("click",e=>{if(e.target===drawer||e.target===panel)close()});
drawer.addEventListener("click",e=>{if(e.target.closest(".collection-links a"))close()});
window.closeCollectionDrawer=close;
})();