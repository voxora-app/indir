(()=>{'use strict';
if(parent!==window)return;
const gate=document.createElement('section');gate.id='landscape-guide';gate.setAttribute('role','dialog');gate.setAttribute('aria-modal','true');gate.setAttribute('aria-labelledby','landscape-title');
gate.innerHTML='<div><svg viewBox="0 0 220 170" aria-hidden="true"><rect x="40" y="42" width="142" height="88" rx="18" fill="#83d8ef" stroke="#fff8d4" stroke-width="8"/><rect x="55" y="54" width="110" height="64" rx="9" fill="#6d79be"/><circle cx="174" cy="86" r="4" fill="#fff"/><path d="M31 48Q45 8 108 14m0 0-14-11m14 11-17 9M187 124q-18 36-73 34m0 0 15 10m-15-10 15-11" fill="none" stroke="#ffda7d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="m85 75 8 14 16-4-10 14 6 15-15-7-13 9 2-17-13-10 16-3Z" fill="#ffdc78"/></svg><h1 id="landscape-title">Bahçemiz yan yana daha güzel!</h1><p>Telefonunu veya tabletini <strong>yatay çevir.</strong></p><small>Dönmüyorsa cihazının ekran döndürme kilidini kapat.</small></div>';
document.body.append(gate);
const portrait=()=>matchMedia('(orientation:portrait) and (max-width:1024px) and (pointer:coarse)').matches;
let held=null;
function sync(){const blocked=portrait();gate.hidden=!blocked;document.documentElement.classList.toggle('landscape-needed',blocked);if(blocked){const frame=document.querySelector('iframe.game-frame');const paused=document.querySelector('[data-screen-pause]')?.getAttribute('aria-pressed')==='true';if(frame&&!paused&&!held){held=frame;frame.contentWindow?.postMessage({type:'masal-game-display',action:'pause'},'*');}}else if(held){if(held.isConnected)held.contentWindow?.postMessage({type:'masal-game-display',action:'resume'},'*');held=null;}}
async function orient(){try{await screen.orientation?.lock?.('landscape');}catch{}sync();}
window.addEventListener('resize',sync);screen.orientation?.addEventListener?.('change',sync);document.addEventListener('fullscreenchange',orient);
window.addEventListener('message',e=>{const f=document.querySelector('iframe.game-frame');if(f?.contentWindow===e.source&&['masal-game-screen-ready','masal-game-running'].includes(e.data?.type)&&portrait())sync();});
// Block obsolete fullscreen controls, including controls inside packaged games.
const fullSelector='[data-lull-full],[data-screen-full],.cosmic-full,#expandBtn,[data-fullscreen],[data-full]';
document.addEventListener('click',e=>{if(e.target.closest(fullSelector)){e.preventDefault();e.stopImmediatePropagation();}},true);
orient();
})();
