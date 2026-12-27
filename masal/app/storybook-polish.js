(()=>{
'use strict';
const embedded=parent!==window;
if(embedded){window.MasalHome=()=>parent.MasalHome?.();return;}
function home(){
 window.MasalVoiceStories?.close();
 window.MasalLullaby?.closePainting();
 window.MasalGameLibrary?.close(false);
 window.MasalAudio?.pauseAll();
 window.MasalStudio?.close();window.MasalOrchard?.close();window.MasalKeloglan?.cancel();
 window.speechSynthesis?.cancel();
 const c=document.getElementById('cosmic-menu');if(c)c.hidden=true;
 document.querySelectorAll('.category-menu-return').forEach(b=>b.remove());
 document.body.classList.remove('cosmic-open','category-content','game-library-open','painting-host-open','game-immersive','game-menu-immersive','studio-open','story-open');
 window.MasalGameScreen?.refresh?.();
 if(location.pathname.includes('/boyama'))location.href='../';
 try{const u=new URL(location.href);for(const k of ['oyun','oyunlar','pamuk','galaksi','masal'])u.searchParams.delete(k);history.replaceState(null,'',u.pathname+u.search+u.hash);}catch{}
 document.querySelector('.apple-hit')?.focus({preventScroll:true});
}
window.MasalHome=home;
const bar=document.querySelector('.lullaby-bar');
if(bar){
 const name=bar.querySelector('.lullaby-name');name?.querySelector('svg')?.remove();name?.insertAdjacentHTML('afterbegin',"<svg class=\"ninni-moon\" viewBox=\"0 0 80 80\" aria-hidden=\"true\"><defs><linearGradient id=\"nm\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff7a9\"/><stop offset=\"1\" stop-color=\"#ffc268\"/></linearGradient></defs><path d=\"M48 8C7 5 2 61 35 70c18 5 34-6 38-20C45 59 27 29 48 8Z\" fill=\"url(#nm)\" stroke=\"#fff5cf\" stroke-width=\"2\"/><path d=\"M23 40q4-5 8 0m7 3q4-5 8 0\" fill=\"none\" stroke=\"#79514b\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M28 50q7 10 15 0\" fill=\"#ad545e\"/><circle cx=\"20\" cy=\"48\" r=\"4\" fill=\"#f69f9c\"/><path d=\"m61 9 3 7 8 1-6 5 2 8-7-4-6 4 1-8-6-5 8-1Z\" fill=\"#fff4ad\"/></svg>");
 const b=document.createElement('button');b.type='button';b.className='garden-home';b.setAttribute('aria-label','Bahçeye dön');b.title='Bahçeye dön';
 b.innerHTML='<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m3 11 9-8 9 8M5 10v11h14V10M10 21v-7h4v7"/><path d="m18 2 1 2 2 1-2 1-1 2-1-2-2-1 2-1Z"/></svg><small>Bahçeye dön</small>';b.onclick=home;bar.append(b);
}
const face='<path d="M30 37q4-6 8 0m14 0q4-6 8 0" fill="none" stroke="#664657" stroke-width="3" stroke-linecap="round"/><path d="M36 49q9 12 18 0" fill="#ad5268"/><circle cx="26" cy="46" r="5" fill="#f599a1"/><circle cx="64" cy="46" r="5" fill="#f599a1"/>';
const moon='<svg viewBox="0 0 90 90"><path d="M61 6C4-3-8 72 38 82c21 5 42-8 47-28C48 70 26 29 61 6Z" fill="#ffe8a4" stroke="#fff4c7" stroke-width="2"/>'+face+'</svg>';
const sun='<svg viewBox="0 0 90 90"><g stroke="#ffd57a" stroke-width="5" stroke-linecap="round"><path d="M45 3v8m0 68v8M3 45h8m68 0h8M15 15l6 6m48 48 6 6M15 75l6-6m48-48 6-6"/></g><circle cx="45" cy="45" r="30" fill="#ffda75" stroke="#ffeab0" stroke-width="3"/>'+face+'</svg>';
const bird='<svg viewBox="0 0 120 70"><path d="M12 37q22-34 45-1 25-35 49-11" fill="none" stroke="#c5edff" stroke-width="7" stroke-linecap="round"/><path d="M33 40q15-15 29 6 14-20 32-7" fill="none" stroke="#ffdc9b" stroke-width="4" stroke-linecap="round"/></svg>';
const plane='<svg viewBox="0 0 180 100"><path d="m18 49 68-6 23-34 19-1-10 38 40 6q27 8-1 17l-48 2-26 20-17-2 10-22-58-2-15-22 15 1Z" fill="#a4e5ff" stroke="#f7fcff" stroke-width="3"/><path d="M126 48h16l11 12h-25Z" fill="#73a4e0"/><circle cx="82" cy="58" r="4" fill="#fb9caa"/><path d="M92 57h15" stroke="#547595" stroke-width="4"/></svg>';
const balloon='<svg viewBox="0 0 100 150"><path d="M11 42a39 39 0 0 1 78 0c0 30-26 40-32 66H43C37 82 11 72 11 42Z" fill="#f9a0b6"/><path d="M44 4q-32 47 5 104M57 4q32 47-6 104" fill="#ffd282"/><path d="m35 109 7 20m23-20-7 20" stroke="#e9d1ac" stroke-width="3"/><rect x="38" y="126" width="24" height="19" rx="5" fill="#c19166"/><path d="M30 48q5-7 10 0m20 0q5-7 10 0M40 62q10 10 20 0" fill="none" stroke="#87536f" stroke-width="3" stroke-linecap="round"/></svg>';
function sky(host){
 if(!host||host.querySelector('.storybook-sky'))return;
 const layer=document.createElement('div');layer.className='storybook-sky';layer.setAttribute('aria-hidden','true');
 let stars='';for(let i=0;i<64;i++)stars+='<i class="sky-spark" style="--x:'+((i*37+11)%100)+'%;--y:'+((i*61+7)%100)+'%;--s:'+(3+i%5)+'px;--d:'+(-i*.63)+'s;--t:'+(3+i%5)+'s">✦</i>';
 layer.innerHTML=stars+'<span class="sky-friend sky-moon">'+moon+'</span><span class="sky-friend sky-sun">'+sun+'</span><span class="sky-comet"></span><span class="sky-comet second"></span><span class="sky-fly sky-birds">'+bird+'</span><span class="sky-fly sky-plane">'+plane+'</span><span class="sky-balloon">'+balloon+'</span>';host.prepend(layer);
}
let queued=false;function refresh(){queued=false;for(const id of ['cosmic-menu','all-games-menu'])sky(document.getElementById(id));}
new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(refresh);}}).observe(document.body,{childList:true,subtree:true});
refresh();
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('sky-paused',document.hidden));
})();