'use strict';
const $=id=>document.getElementById(id), synth=window.speechSynthesis;
const storyParagraphs=[
'Bir varmış, bir yokmuş. Uzak olmayan bir köyde, güler yüzlü Nasrettin Hoca ile küçük eşeği yaşarmış. O akşam güneş, tepelerin arkasına yavaşça çekilirken, bahçenin üzerine bal rengi bir ışık yayılmış. Hoca, yumuşak minderini ağacın altına sermiş. Küçük eşeği de hemen yanına oturmuş.',
'Bahçede lavantalar usulca sallanıyormuş. Esen hafif rüzgâr, yapraklara iyi akşamlar diyormuş. Hoca gülümsemiş. Bugün ne güzel bir gündü, demiş. Yürüdük, güldük, dostlarımızla selamlaştık. Şimdi dinlenme zamanı. Eşek, uzun kulaklarından birini hafifçe oynatmış. Sanki ben de hazırım diyormuş.',
'Gökyüzünde ilk yıldız belirmiş. Küçücük, pırıl pırıl bir yıldızmış bu. Hoca yukarı bakmış. Hoş geldin küçük yıldız, demiş. Bütün gün nerelerdeydin? Yıldız cevap vermemiş ama tatlı tatlı parlamış. Hoca eşeğine dönmüş. Belki de o da bütün gün güzel bir uyku uyumuştur, demiş. Eşeği sessizce burnunu Hoca’nın eline sürmüş.',
'Az ilerideki taş köprünün altında su, sakin sakin akıyormuş. Ne acele ediyormuş, ne de duruyormuş. Yalnızca kendi yolunda, usul usul ilerliyormuş. Suyun üzerinde bir yaprak yüzüyormuş. Hoca onu küçük bir kayığa benzetmiş. İçinde hayalden bir tavşan varmış. Tavşan, yumuşak yastığına başını koymuş, kıyıdaki çiçeklere el sallıyormuş.',
'Biraz sonra ay görünmüş. İncecik bir gülümseme gibi, gökyüzünün mavi örtüsüne yerleşmiş. Ayın ışığı çiçeklere dokunmuş. Beyaz papatyalar daha da beyaz olmuş. Mor çiçekler, başlarını birbirine yaklaştırmış. Hoca, her çiçeğin kendine ait minicik bir yatağı olduğunu düşünmüş. Toprak onların yorganı, gece de huzurlu örtüsüymüş.',
'Bahçenin köşesinde küçük bir kirpi yürüyormuş. Minik adımlarla, yaprakların arasındaki yuvasına gidiyormuş. Hoca ona el sallamış. İyi geceler küçük dostum. Kirpi durmuş, burnunu havaya kaldırmış. Sonra sıcak yuvasına girip kıvrılmış. Dışarıda kalan son yaprak da rüzgârla yavaşça kapının önüne yerleşmiş.',
'Ağaçtaki iki kuş, kanatlarını toplamış. Biri başını yana eğmiş, diğeri tüylerini kabartmış. Gün boyunca söyledikleri şarkıları artık rüyalarına saklamışlar. Hoca onları rahatsız etmemek için sesini biraz daha yumuşatmış. Bahçemizde herkes dinleniyor, demiş. Küçük eşeği de göz kapaklarını ağır ağır indirip kaldırmış.',
'Hoca cebinden küçük, pürüzsüz bir taş çıkarmış. Bu taşı bugün dere kenarında buldum, demiş. Üzerinde yıldız resmi yok, ama ben ona bakınca yıldızları düşünüyorum. Sonra taşı ağacın dibine bırakmış. Burada dursun. Yarın istersek yine bakarız. Her güzel şeyi bu akşam bitirmek zorunda değiliz. Yarın da bizi bekleyen güzel bir gün var.',
'Fenerin ışığı dalların arasında küçük altın halkalar çiziyormuş. Etrafta birkaç ateş böceği uçuyormuş. Bir parlıyor, sonra usulca uzaklaşıyorlarmış. Hoca onların acele etmeyen bir dans yaptığını hayal etmiş. Bir ateş böceği yukarı, bir diğeri çiçeklere doğru süzülmüş. Sonra hepsi, sanki birbirlerine iyi geceler diyormuş gibi, bahçenin uzak köşesine gitmiş.',
'Küçük eşek başını yumuşak otların üzerine koymuş. Hoca onun sırtını nazikçe okşamış. Bugün çok güzel yürüdün, demiş. Şimdi ayakların dinlensin. Kulakların dinlensin. Gözlerin de dinlensin. Eşek, derin ve sakin bir nefes almış. Yakındaki yapraklar da aynı anda hafifçe sallanmış. Bahçede her şey kendi sakin ritmini bulmuş.',
'Hoca arkasına yaslanıp yıldızlara bakmış. Artık gökyüzünde birçok küçük ışık varmış. Hiçbiri ötekinden önce parlamaya çalışmıyormuş. Her biri kendi yerinde, kendi ışığıyla duruyormuş. Hoca, ne güzel, diye düşünmüş. Bu kocaman gökyüzünde hepsine yer var. Bize de bu güzel bahçede, dinlenecek sıcacık bir köşe var.',
'Köyün pencerelerinde ışıklar birer birer azalmış. Bir evde oyuncaklar sepetlerine yerleşmiş. Başka bir evde bir çocuk, en sevdiği yastığını kucaklamış. Küçük bir kedi pencere önünde kıvrılmış. Dünya, yavaş yavaş dinlenmeye hazırlanıyormuş. Gece, bütün evlerin üzerine yumuşacık bir örtü sermiş.',
'Hoca minderini düzeltmiş ve gülümsemiş. İyi geceler çiçekler. İyi geceler küçük köprü. İyi geceler ay ve yıldızlar. İyi geceler sevgili dostum. Eşeği çoktan huzurla uyuyormuş. Hoca da gözlerini yavaşça kapatmış. Bahçede yalnızca hafif rüzgârın sesi ve uzaktan gelen suyun fısıltısı kalmış. Güzel rüyalar, küçük dostum. Yarın yeni masallar bizi bekliyor.'
];
const story=storyParagraphs.flatMap(p=>p.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[p]);
$('storyText').textContent=storyParagraphs.join('\n\n');$('storyText').style.whiteSpace='pre-line';
let prefs={voice:80,lullaby:25,effects:25,rate:.8,melody:'0',voiceName:''};try{Object.assign(prefs,JSON.parse(localStorage.getItem('masalPrefs')||'{}'));}catch{}
let ctx, bus, musicOn=false,musicInterval,step=0,nodes=new Set(),deadline=0,fading=false,playing=false,paused=false,index=0,run=0,utterance;
function save(){try{localStorage.setItem('masalPrefs',JSON.stringify(prefs));}catch{}}
function audio(){if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();bus=ctx.createGain();bus.gain.value=prefs.lullaby/100;bus.connect(ctx.destination);}if(ctx.state==='suspended')ctx.resume().catch(()=>setStatus('Ses başlatılamadı. Ninni oynatıcısını dene.'));return ctx;}
function tone(freq,duration=1,volume=.15,destination){audio();const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(destination||ctx.destination);o.start(t);o.stop(t+duration+.1);nodes.add(o);o.onended=()=>{nodes.delete(o);g.disconnect();};}
function fx(freq=660){try{if(!document.body.classList.contains('night')&&prefs.effects>0)tone(freq,.24,prefs.effects/100*.18);}catch(e){console.warn('Dokunma sesi kullanılamıyor');}}
const melodies=[[261.63,329.63,392,329.63,293.66,349.23,440,349.23,261.63,329.63,392,523.25,440,392,329.63,293.66],[329.63,392,440,392,329.63,293.66,261.63,293.66,329.63,349.23,392,329.63,293.66,261.63,293.66,329.63],[392,329.63,261.63,329.63,349.23,293.66,261.63,293.66,329.63,392,523.25,392,349.23,329.63,293.66,261.63]];
function musicTick(){let seq=melodies[Number(prefs.melody)];tone(seq[step%seq.length],2.6,.24,bus);if(step%4===0)tone(seq[step%seq.length]/2,4,.1,bus);step++;}
const lullabyPlayer=$('lullabyPlayer');
lullabyPlayer.volume=Math.max(.15,prefs.lullaby/100);
function musicError(){musicOn=false;$('music').classList.remove('on');$('music').textContent='🎵 Ninni';setStatus('Ninni açılamadı. Aşağıdaki oynatıcıdan tekrar başlat.');}
async function setMusic(on){
  if(!on){lullabyPlayer.pause();musicOn=false;$('music').classList.remove('on');$('music').textContent='🎵 Ninni';return;}
  const file='ninni-'+prefs.melody+'.mp3';
  if(!lullabyPlayer.getAttribute('src').endsWith(file)){lullabyPlayer.src=file;lullabyPlayer.load();}
  lullabyPlayer.volume=prefs.lullaby/100;
  try{await lullabyPlayer.play();}catch(e){musicError();}
}
lullabyPlayer.addEventListener('play',()=>{musicOn=true;$('music').classList.add('on');$('music').textContent='♫ Ninni açık';setStatus('Ninni çalıyor. Ses seviyesi için medya sesini kullan.');});
lullabyPlayer.addEventListener('pause',()=>{musicOn=false;$('music').classList.remove('on');$('music').textContent='🎵 Ninni';});
lullabyPlayer.addEventListener('error',musicError);
$('music').onclick=()=>{setMusic(!musicOn);};$('night').onclick=()=>{document.body.classList.toggle('night');$('night').classList.toggle('on');};
function spark(x,y){for(let i=0;i<6;i++){const s=document.createElement('span');s.className='spark';s.textContent='✦';s.style.cssText=`left:${x}px;top:${y}px;--dx:${(i-2.5)*24}px;animation-delay:${i*.025}s`;document.body.append(s);setTimeout(()=>s.remove(),1500);}}
$('scene').onclick=e=>{spark(e.clientX,e.clientY);fx(e.target.id==='donkey'?392:660);};for(let i=0;i<18;i++){let s=document.createElement('i');s.className='fly';s.style.cssText=`left:${5+Math.random()*90}%;top:${30+Math.random()*60}%;animation-delay:${Math.random()*6}s`; $('flies').append(s);}
function setStatus(t){$('status').textContent=t;}
let speechWatchdog;
function resetSpeech(){clearTimeout(speechWatchdog);run++;if(synth)synth.cancel();playing=false;paused=false;$('play').textContent='▶  Masalı Dinle';}
function speakNext(token){if(token!==run||!playing)return;if(index>=story.length){resetSpeech();setStatus('Masal bitti. Güzel rüyalar…');return;}utterance=new SpeechSynthesisUtterance(story[index]);utterance.lang='tr-TR';utterance.rate=Number(prefs.rate);utterance.volume=prefs.voice/100;const voice=synth.getVoices().find(v=>v.name===prefs.voiceName)||synth.getVoices().find(v=>v.lang.startsWith('tr'));if(voice)utterance.voice=voice;utterance.onstart=()=>{clearTimeout(speechWatchdog);};utterance.onend=()=>{if(token!==run)return;index++;setTimeout(()=>speakNext(token),650);};utterance.onerror=e=>{if(token!==run)return;resetSpeech();setStatus('Ses açılamadı. Anlatıcı ayarlarını kontrol et veya masalı okuyarak dene.');};clearTimeout(speechWatchdog);speechWatchdog=setTimeout(()=>{if(token===run&&playing){resetSpeech();setStatus('Bu tarayıcı masal sesini başlatamadı. Bağlantıyı Chrome’da aç. Ninniyi aşağıdaki oynatıcıdan dinleyebilirsin.');}},8000);synth.speak(utterance);setStatus(`Masal anlatılıyor · ${index+1}/${story.length}`);}
$('play').onclick=()=>{if(!synth){setStatus('Bu tarayıcı seslendirmeyi desteklemiyor. Masalı oku bölümünü kullanabilirsin.');return;}if(playing){resetSpeech();setStatus('Masal durduruldu. Son bölümden devam edebilirsin.');return;}if(index>=story.length)index=0;playing=true;const token=++run;$('play').textContent='■  Masalı Durdur';speakNext(token);};
function voices(){if(!synth)return;const vs=synth.getVoices().filter(v=>v.lang.startsWith('tr'));$('voices').replaceChildren();const opt=document.createElement('option');opt.value='';opt.textContent=vs.length?'Otomatik Türkçe anlatıcı':'Cihazın varsayılan sesi (Türkçe yoksa değişebilir)';$('voices').append(opt);vs.forEach(v=>{let o=document.createElement('option');o.value=v.name;o.textContent=v.name;$('voices').append(o);});$('voices').value=prefs.voiceName;}
voices();if(synth)synth.onvoiceschanged=voices;
for(const key of ['voice','lullaby','effects','rate']){$(key).value=prefs[key];const update=()=>{$(key+'Out').textContent=key==='rate'?Number($(key).value).toFixed(2)+'×':$(key).value+'%';};update();$(key).oninput=()=>{prefs[key]=Number($(key).value);save();update();if(key==='lullaby')lullabyPlayer.volume=prefs.lullaby/100;if(key==='effects')fx();};}
$('voices').onchange=()=>{prefs.voiceName=$('voices').value;save();};$('melody').value=prefs.melody;$('melody').onchange=()=>{prefs.melody=$('melody').value;step=0;save();setMusic(true);};
$('settings').onclick=()=>{$('settingsDialog').showModal();};document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());
$('testVoice').onclick=()=>{if(!synth)return;resetSpeech();const u=new SpeechSynthesisUtterance('Merhaba küçük dostum. Nasrettin Hoca ile yıldızların altında bir masala hazır mısın?');u.lang='tr-TR';u.rate=prefs.rate;u.volume=prefs.voice/100;u.voice=synth.getVoices().find(v=>v.name===prefs.voiceName)||synth.getVoices().find(v=>v.lang.startsWith('tr'))||null;synth.speak(u);};
function stopAll(){resetSpeech();setMusic(false);if(ctx){for(const n of nodes){try{n.stop();}catch{}}}setStatus('Tüm sesler durduruldu.');}
$('stopAll').onclick=stopAll;
$('times').onclick=e=>{const b=e.target.closest('[data-min]');if(!b)return;const minutes=Number(b.dataset.min);deadline=minutes?Date.now()+minutes*60000:0;fading=false;document.querySelectorAll('[data-min]').forEach(x=>x.classList.toggle('selected',x===b));$('countdown').textContent=minutes?minutes+' dakika sonra sesler kapanacak':'';};
setInterval(()=>{if(!deadline)return;const remaining=deadline-Date.now();if(remaining>0&&remaining<10000&&musicOn)lullabyPlayer.volume=prefs.lullaby/100*remaining/10000;if(remaining<=0){stopAll();deadline=0;fading=false;$('countdown').textContent='Uyku zamanı. Sesler kapandı.';document.querySelectorAll('[data-min]').forEach(x=>x.classList.toggle('selected',x.dataset.min==='0'));return;}$('countdown').textContent=`${Math.floor(remaining/60000)}:${String(Math.floor(remaining/1000)%60).padStart(2,'0')} kaldı`;if(remaining<10000&&!fading){fading=true;}},500);
const colors=['#e87193','#f4b34d','#69b8a4','#6bace5','#a16ed7','#513b62'];
function activity(tab){if(tab==='tales')return;$('activityBody').replaceChildren();const body=$('activityBody');if(tab==='piano'){$('activityTitle').textContent='Renklerin Müziği';body.innerHTML='<p>Bir renge dokun, kendi melodini çal.</p><div class="keys"></div>';[261.63,293.66,329.63,349.23,392,440,493.88].forEach((f,i)=>{const b=document.createElement('button');b.textContent=['Do','Re','Mi','Fa','Sol','La','Si'][i];b.style.cssText=`--c:${colors[i%6]};--h:${180-i*13}px`;b.onpointerdown=e=>{tone(f,1.2,.2);spark(e.clientX,e.clientY);};body.querySelector('.keys').append(b);});}
if(tab==='game'){$('activityTitle').textContent='Yıldızları Topla';body.innerHTML='<p id="score">Bahçeye 6 yıldız düşmüş. Onlara dokun!</p><div class="stones"></div>';let count=0;for(let i=0;i<6;i++){let b=document.createElement('button');b.textContent='⭐';b.setAttribute('aria-label','Yıldızı topla');b.onclick=e=>{b.disabled=true;b.style.opacity='.2';count++;fx(523+count*70);spark(e.clientX,e.clientY);$('score').textContent=count===6?'Harika! Bütün yıldızları buldun! 🌟':`${count} / 6 yıldız topladın`;};body.querySelector('.stones').append(b);}}
if(tab==='draw'){$('activityTitle').textContent='Sihirli Çizim Atölyesi';body.innerHTML='<p>Rengini seç ve parmağınla çiz.</p><div class="colors"></div><canvas width="700" height="660"></canvas><div class="tools"><button id="clear">Temizle</button><button id="star">⭐ Ekle</button><button id="download">Resmi kaydet</button></div>';let canvas=body.querySelector('canvas'),c=canvas.getContext('2d'),color=colors[0],drawing=false;function clear(){c.fillStyle='white';c.fillRect(0,0,700,660);}clear();colors.forEach(col=>{let b=document.createElement('button');b.style.setProperty('--c',col);b.setAttribute('aria-label',col+' renk');b.onclick=()=>color=col;body.querySelector('.colors').append(b);});function pos(e){const r=canvas.getBoundingClientRect();return[(e.clientX-r.left)*700/r.width,(e.clientY-r.top)*660/r.height];}canvas.onpointerdown=e=>{drawing=true;canvas.setPointerCapture(e.pointerId);let[x,y]=pos(e);c.beginPath();c.moveTo(x,y);c.fillStyle=color;c.beginPath();c.arc(x,y,7,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(x,y);};canvas.onpointermove=e=>{if(!drawing)return;let[x,y]=pos(e);c.strokeStyle=color;c.lineWidth=14;c.lineCap='round';c.lineJoin='round';c.lineTo(x,y);c.stroke();};canvas.onpointerup=canvas.onpointercancel=()=>drawing=false;$('clear').onclick=clear;$('star').onclick=()=>{c.font='65px serif';c.fillText('⭐',30+Math.random()*580,80+Math.random()*500);fx();};$('download').onclick=()=>{const a=document.createElement('a');a.download='masal-bahcesi-resmim.png';a.href=canvas.toDataURL('image/png');a.click();};}
$('activity').showModal();}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{fx();activity(b.dataset.tab);});window.addEventListener('pagehide',stopAll);

/* Recorded Turkish story: independent of the device speech engine. */
const recordedStory=$('recordedStory');
recordedStory.volume=prefs.voice/100;
recordedStory.playbackRate=1;
$('rate').value=1;prefs.rate=1;$('rateOut').textContent='1.00×';
$('storyText').textContent="Bir varmış, bir yokmuş… Ay ışığının çiçeklere usulca dokunduğu küçük bir bahçede, Nasrettin Hoca ile sevimli eşeği dinleniyormuş. Hafif bir rüzgâr, yaprakların arasından geçmiş… Uzakta bir dere, şırıl şırıl akıyormuş… Hoca, küçük dostunun sırtını nazikçe okşamış. İyi geceler küçük dostum… Bugün çok güzel bir gündü. Şimdi dinlenme zamanı… Eşek, başını yumuşacık otların üzerine koymuş. Yıldızlar gökyüzünde sessizce parlamış… Bahçe huzurla uykuya dalarken, ay onlara gülümsemiş.";
function updateRecordedState(){
  $('play').textContent=recordedStory.paused?'▶  Masalı Dinle':'Ⅱ  Masalı Duraklat';
  if(!recordedStory.paused)setStatus('Fili masalı anlatıyor · kısa deneme kaydı');
}
recordedStory.addEventListener('play',updateRecordedState);
recordedStory.addEventListener('pause',updateRecordedState);
recordedStory.addEventListener('ended',()=>{updateRecordedState();setStatus('Kısa masal bitti. Ninniyi dinlemeye devam edebilirsin.');});
recordedStory.addEventListener('error',()=>{setStatus('Masal kaydı yüklenemedi. Sayfayı yenileyip tekrar dene.');updateRecordedState();});
$('play').onclick=()=>{
  if(!recordedStory.paused){recordedStory.pause();setStatus('Masal duraklatıldı. Tekrar basarak devam et.');return;}
  if(recordedStory.ended)recordedStory.currentTime=0;
  recordedStory.volume=prefs.voice/100;recordedStory.playbackRate=prefs.rate;
  const pending=recordedStory.play();
  if(!musicOn)setMusic(true);
  if(pending)pending.catch(()=>setStatus('Masalı başlatmak için aşağıdaki masal oynatıcısına dokun.'));
};
for(const key of ['voice','rate']){
  const prior=$(key).oninput;
  $(key).oninput=()=>{prior();recordedStory.volume=prefs.voice/100;recordedStory.playbackRate=prefs.rate;};
}
$('testVoice').onclick=()=>{recordedStory.currentTime=0;recordedStory.play().catch(()=>setStatus('Masal oynatıcısındaki başlat düğmesini dene.'));};
const originalStopAll=stopAll;
stopAll=function(){recordedStory.pause();recordedStory.currentTime=0;originalStopAll();updateRecordedState();};
$('stopAll').onclick=stopAll;
window.addEventListener('pagehide',()=>recordedStory.pause());
setInterval(()=>{if(deadline&&deadline>Date.now()&&deadline-Date.now()<10000)recordedStory.volume=prefs.voice/100*(deadline-Date.now())/10000;},500);
setStatus('Fili’nin sesiyle kısa masal kaydı hazır.');
