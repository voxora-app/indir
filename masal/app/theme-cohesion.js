(()=>{
'use strict';
const paths={
volume:'<path d="m3 9 5 0 5-5v16l-5-5H3zM17 8a6 6 0 0 1 0 8M20 4a11 11 0 0 1 0 16"/>',
volumeOff:'<path d="m3 9 5 0 5-5v16l-5-5H3zM17 9l5 6M22 9l-5 6"/>',
undo:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 9"/>',
redo:'<path d="M21 4v6h-6M21 10a9 9 0 1 0-2 9"/>',
close:'<path d="m6 6 12 12M18 6 6 18"/>',
back:'<path d="m14 6-6 6 6 6M8 12h12"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 16 5-5 4 4 3-3 6 6"/>',
pen:'<path d="m15 4 5 5M4 20l5-1L20 8a3.5 3.5 0 0 0-5-5L4 14zM4 14l5 5"/>',
save:'<path d="M4 3h13l4 4v14H3V3zM7 3v6h10V3M7 21v-8h10v8"/>',
full:'<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>',
settings:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',
play:'<path d="m8 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
pause:'<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
restart:'<path d="M3 10a9 9 0 1 1 1 8M3 3v7h7"/>',
eraser:'<path d="m4 14 9-10a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3l-8 9H9l-5-5a2 2 0 0 1 0-2zM9 9l9 8M13 21h8"/>',
bucket:'<path d="m4 11 8-8 8 8-8 8zM8 2l8 8M21 15s-3 3-3 5a3 3 0 0 0 6 0c0-2-3-5-3-5" transform="translate(-1 0) scale(.95)"/>',
stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>'
};
const svg=name=>'<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(paths[name]||paths.grid)+'</svg>';
window.MasalIcons={svg};
const base=location.pathname.includes('/boyama')?'../':'';
const labels={masallar:'Masallar',hoca:'Nasrettin Hoca',keloglan:'Keloğlan',prenses:'Pamuk Prenses',baris:'7’den 70’e',ninni:'Ninniler',games:'Oyunlar',paint:'Boyama Atölyesi'};
const pictures={masallar:base+'covers/silver-apple.svg',hoca:base+'scenes/hoca-uyku-1.jpg',keloglan:base+'scenes/keloglan-04.jpg',prenses:base+'covers/daisy-crown.svg',baris:base+'covers/daisy-crown.svg',ninni:base+'scenes/hoca-uyku-1.jpg',games:base+'boyama/friends-atlas.png',paint:base+'boyama/friends-atlas.png'};
function cropPicture(src,regions){const image=new Image();image.onload=()=>{for(const [key,box]of Object.entries(regions)){const c=document.createElement('canvas');c.width=c.height=480;const ctx=c.getContext('2d'),[x,y,w,h]=box,sw=w*image.naturalWidth,sh=h*image.naturalHeight,scale=Math.max(480/sw,480/sh);ctx.fillStyle='#dce7f3';ctx.fillRect(0,0,480,480);ctx.drawImage(image,x*image.naturalWidth,y*image.naturalHeight,sw,sh,(480-sw*scale)/2,(480-sh*scale)/2,sw*scale,sh*scale);pictures[key]=c.toDataURL('image/jpeg',.9);}decorate();};image.src=base+src;}
if(!base){cropPicture('tree-reference.png',{prenses:[.77,.54,.23,.4],baris:[.46,.56,.22,.23]});
cropPicture('scenes/hoca-uyku-1.jpg',{ninni:[.50,.02,.48,.4]});
cropPicture('boyama/friends-atlas.png',{games:[.25,.5,.25,.5],paint:[.5,.5,.25,.5]});}
function sectionButton(b,key){const src=pictures[key];if(!src||b.dataset.sectionPicture===src)return;b.dataset.sectionPicture=src;b.dataset.sectionKey=key;b.classList.add('section-button');const art=document.createElement('span');art.className='section-picture';art.style.backgroundImage='url("'+src+'")';art.setAttribute('aria-hidden','true');const title=document.createElement('strong');title.className='section-label';title.textContent=labels[key];b.replaceChildren(art,title);if(!b.hasAttribute('aria-label'))b.setAttribute('aria-label',labels[key]+' bölümünü aç');}
const media=new WeakMap();
function time(value){return Number.isFinite(value)?Math.floor(value/60)+':'+String(Math.floor(value%60)).padStart(2,'0'):'0:00';}
function easyAudio(audio){if(media.has(audio))return;const panel=document.createElement('div');panel.className='easy-audio';const button=document.createElement('button');button.type='button';button.className='easy-audio-play';const details=document.createElement('div'),name=document.createElement('strong'),clock=document.createElement('span'),message=document.createElement('small');name.textContent=audio.getAttribute('aria-label')||'Sesli anlatım';clock.className='easy-audio-clock';message.setAttribute('role','status');details.append(name,clock,message);panel.append(button,details);audio.before(panel);media.set(audio,panel);
function state(){const playing=!audio.paused&&!audio.ended;const label=playing?'Duraklat':'Oynat';button.innerHTML=svg(playing?'pause':'play')+'<span>'+label+'</span>';button.setAttribute('aria-label',label+': '+name.textContent);button.setAttribute('aria-pressed',String(playing));}
function clockState(){clock.textContent=time(audio.currentTime)+' / '+(Number.isFinite(audio.duration)?time(audio.duration):'—');}
button.onclick=async()=>{if(!audio.paused&&!audio.ended){audio.pause();return;}button.disabled=true;message.textContent='';try{window.speechSynthesis?.cancel();await audio.play();}catch{message.textContent='Ses açılamadı. Yeniden oynatmayı dene.';}finally{button.disabled=false;state();}};
for(const event of ['play','pause','ended','emptied'])audio.addEventListener(event,state);for(const event of ['timeupdate','durationchange','loadedmetadata'])audio.addEventListener(event,clockState);audio.addEventListener('error',()=>{message.textContent='Ses dosyası açılamadı.';state();});state();clockState();}
let queued=false;
function queue(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;decorate();});}}
function decorate(){
const keys=['hoca','keloglan','prenses','baris','ninni','games','paint'];document.querySelectorAll('.quick-menu>button').forEach((b,i)=>sectionButton(b,b.dataset.sectionKey||keys[i]));
document.querySelectorAll('#cosmic-menu footer [data-category]').forEach(b=>sectionButton(b,b.dataset.category));
const menu=document.querySelector('#cosmic-menu'),kind=menu?.dataset.category;
if(kind==='games'||kind==='ninni')menu.querySelectorAll('.category-picture').forEach((box,i)=>{const key=kind==='ninni'?'ninni':i===1?'paint':'games';let im=box.querySelector('img');if(!im){im=document.createElement('img');im.alt='';box.prepend(im);box.querySelector('.category-icon')?.setAttribute('hidden','');}const src=kind==='ninni'?(window.MasalLullaby?.tracks[i]?.cover||pictures[key]):pictures[key];if(im.getAttribute('src')!==src)im.src=src;});
document.querySelectorAll('audio[controls]').forEach(easyAudio);
for(const [selector,icon,label]of [['.display-settings-trigger','settings','Ayarlar'],['.cosmic-settings','settings','Ayarlar'],['.cosmic-full','full','Tam ekran'],['.cosmic-back','back','Bahçeye dön']])document.querySelectorAll(selector).forEach(b=>{if(b.dataset.uiIcon===icon)return;b.dataset.uiIcon=icon;b.innerHTML=svg(icon)+'<span>'+label+'</span>';});
for(const [id,icon]of [['downloadBtn','save'],['clearBtn','restart'],['homeBtn','image'],['expandBtn','full'],['undoBtn','undo'],['redoBtn','redo'],['soundBtn',document.getElementById('soundBtn')?.getAttribute('aria-pressed')==='true'?'volume':'volumeOff']]){const b=document.getElementById(id);if(b&&b.dataset.uiIcon!==icon){b.dataset.uiIcon=icon;b.innerHTML=svg(icon);}}

for(const [id,icon]of [['brushBtn','pen'],['fillBtn','bucket'],['eraserBtn','eraser']]){const b=document.getElementById(id),figure=b?.querySelector('.tool-figure');if(figure&&!figure.dataset.uiIcon){figure.dataset.uiIcon=icon;figure.innerHTML=svg(icon);}}
document.querySelectorAll('[data-speak]').forEach(b=>{if(!b.querySelector('svg')){b.classList.add('easy-speech-button');b.innerHTML=svg('play')+'<span>Bölümü dinle</span>';}});
document.querySelectorAll('[data-stop]').forEach(b=>{if(!b.querySelector('svg'))b.innerHTML=svg('stop')+'<span>Durdur</span>';});
}
document.addEventListener('click',e=>{if(e.target.closest('#soundBtn'))requestAnimationFrame(()=>{const b=document.getElementById('soundBtn');if(b){b.dataset.uiIcon='';decorate();}});});
function themePayload(){const c=getComputedStyle(document.documentElement);return{type:'masal-display-theme',theme:document.documentElement.dataset.displayTheme||'galaxy',still:document.documentElement.classList.contains('display-still'),tokens:Object.fromEntries(['bg','panel','text','muted','edge','button'].map(k=>[k,c.getPropertyValue('--ui-'+k).trim()])),contrast:document.documentElement.classList.contains('display-contrast')};}
function themeToFrames(target){const payload=themePayload();if(target)target.postMessage(payload,'*');else document.querySelectorAll('iframe.game-frame').forEach(f=>f.contentWindow?.postMessage(payload,'*'));}
new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1)))queue();}).observe(document.body,{childList:true,subtree:true});
new MutationObserver(()=>themeToFrames()).observe(document.documentElement,{attributes:true,attributeFilter:['data-display-theme','class']});
window.addEventListener('message',e=>{if(e.data?.type==='masal-game-screen-ready'&&[...document.querySelectorAll('iframe.game-frame')].some(f=>f.contentWindow===e.source))themeToFrames(e.source);});
window.addEventListener('masal-theme-change',()=>themeToFrames());
window.MasalThemedUI={refresh:decorate,themePayload,picture:key=>pictures[key]};
decorate();
})();
