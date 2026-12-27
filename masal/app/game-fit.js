(()=>{'use strict';
function scaleFor(w,h,nw,nh){return Math.max(.05,Math.min(1,Math.max(1,w-20)/Math.max(1,nw),Math.max(1,h-20)/Math.max(1,nh)));}
let queued=false;function fit(){queued=false;for(const card of document.querySelectorAll('.veil>.card,#veil>.card')){if(!card.getClientRects().length)continue;card.style.zoom='1';card.style.transform='';card.style.marginTop='0px';const w=innerWidth,h=innerHeight,nw=Math.max(card.offsetWidth,card.scrollWidth),nh=Math.max(card.offsetHeight,card.scrollHeight),s=scaleFor(w,h,nw,nh);if('zoom'in card.style)card.style.zoom=String(s);else card.style.transform='scale('+s+')';card.style.marginTop=Math.max(0,(h-nh*s-16)/2)+'px';}}
function schedule(){if(!queued){queued=true;requestAnimationFrame(fit);}}
new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden']});window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);document.addEventListener('load',schedule,true);schedule();window.MasalGameFit={scaleFor,fit};
})();
