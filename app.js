import {createVillage} from './scene.js';
import {CarolPlayer} from './carols.js';
const $=id=>document.getElementById(id),frame=$('frame'),canvas=$('village'),fold=$('fold'),music=$('music'),full=$('fullscreen'),track=$('track');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const meter=new URLSearchParams(location.search),qa=meter.has('qa');
let village,opened=false,started=false,wantsAudio=false,openedByUser=false,toastTimer,activePointer=null,trackName='',wake=null,wantWake=false,lastClock='',lastCountdown='',mood='';
let gestureEpoch=0;
const audio=new CarolPlayer(name=>{trackName=name;renderAudio()});
const two=n=>String(n).padStart(2,'0');
export function calendarState(now){
 const yr=now.getFullYear(),christmas=new Date(yr,11,25),today=Date.UTC(yr,now.getMonth(),now.getDate());
 const days=(Date.UTC(yr,11,25)-today)/86400000;
 return {clock:two(now.getHours())+':'+two(now.getMinutes()),dateTime:now.toISOString(),countdown:now>=christmas?'메리 크리스마스!':'크리스마스 D−'+days};
}
function updateClock(now=new Date()){
 const c=calendarState(now);
 if(c.clock!==lastClock){$('clock').textContent=c.clock;$('clock').dateTime=c.dateTime;lastClock=c.clock;}
 if(c.countdown!==lastCountdown){$('countdown').textContent=c.countdown;lastCountdown=c.countdown;}
}
updateClock();setInterval(updateClock,1000);
const moods=['dusk','candle','night','dawn'],moodLabels=['노을이 내려앉은 마을','촛불이 켜진 마을','별이 뜬 마을','새벽빛이 번지는 마을'];
function updateMood(s){
 const slice=Math.floor(s/180)%4;
 if(mood!==moods[slice]){mood=moods[slice];frame.dataset.mood=mood;$('mood-label').textContent=moodLabels[slice];}
}
function toast(message){const el=$('toast');el.textContent=message;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,4800);}
function setBook(next,byUser=false){
 if(!village)return;
 opened=next;if(byUser)openedByUser=true;
 village.setOpen(opened);frame.dataset.book=opened?'open':'closed';fold.setAttribute('aria-pressed',String(opened));
 fold.setAttribute('aria-label',opened?'팝업북 접기':'팝업북 펼치기');$('fold-label').textContent=opened?'접기':'펼치기';
 document.querySelector('.tip span').textContent=opened?'톡 누르면 접혀요':'톡 누르면 펼쳐져요';
 if(byUser)audio.flap(opened);
}
function renderAudio(){
 const label=wantsAudio?'음악 끄기':'음악 켜기';music.setAttribute('aria-pressed',String(wantsAudio));music.setAttribute('aria-label',label);$('music-label').textContent=label;
 track.hidden=!wantsAudio||!trackName;track.textContent=trackName;
}
function setAudio(to){
 wantsAudio=to;started=true;const epoch=++gestureEpoch;renderAudio();
 if(!to){audio.mute();return Promise.resolve(false);}
 return audio.enable().then(()=>{
  if(epoch===gestureEpoch&&!audio.enabled){wantsAudio=false;renderAudio();toast('음악 버튼을 한 번 더 눌러 주세요.');}
  return epoch===gestureEpoch&&audio.enabled;
 }).catch(()=>{if(epoch===gestureEpoch){wantsAudio=false;renderAudio();toast('이 브라우저에서 소리를 켤 수 없어요.');}return false;});
}
let wakePending=false;
async function keepAwake(){
 if(!wantWake||wake||wakePending||document.hidden||!navigator.wakeLock?.request)return;
 wakePending=true;
 try{wake=await navigator.wakeLock.request('screen');wake.addEventListener('release',()=>{wake=null;},{once:true});}catch{}finally{wakePending=false;}
}
function onGesture(){wantWake=true;keepAwake();if(!started)return setAudio(true);if(wantsAudio&&audio.ctx?.state!=='running')audio.ctx?.resume().catch(()=>{});return Promise.resolve(false);}
canvas.addEventListener('pointerdown',e=>{
 if(!village||activePointer||!e.isPrimary||e.button!==0)return;
 activePointer={id:e.pointerId,x:e.clientX,y:e.clientY,prevX:e.clientX,prevY:e.clientY,moved:false};
 canvas.setPointerCapture(e.pointerId);
 // A trusted pointerup unlocks Web Audio on touch devices. Pointerdown only begins gesture tracking.
});
canvas.addEventListener('pointermove',e=>{
 const p=activePointer;if(!p||p.id!==e.pointerId)return;
 if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>9)p.moved=true;
 if(p.moved)village.orbit(e.clientX-p.prevX,e.clientY-p.prevY);
 p.prevX=e.clientX;p.prevY=e.clientY;
});
canvas.addEventListener('pointerup',e=>{
 const p=activePointer;if(!p||p.id!==e.pointerId)return;activePointer=null;
 if(!p.moved){const next=!opened,needsAudio=!started;setBook(next,true);onGesture().then(on=>{if(on&&needsAudio&&opened===next)audio.flap(next);});}
 else onGesture();
});
for(const ev of ['pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>{if(activePointer?.id===e.pointerId)activePointer=null;});
fold.addEventListener('click',()=>{const next=!opened,needsAudio=!started;setBook(next,true);onGesture().then(on=>{if(on&&needsAudio&&opened===next)audio.flap(next);});});
music.addEventListener('click',()=>{wantWake=true;keepAwake();setAudio(!wantsAudio);});
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
const exitMethod=()=>document.exitFullscreen||document.webkitExitFullscreen;
function updateFullscreen(){const on=Boolean(fsEl()||frame.classList.contains('immersive'));full.setAttribute('aria-pressed',String(on));const label=on?'전체화면 닫기':'전체화면';full.setAttribute('aria-label',label);$('fullscreen-label').textContent=label;village?.resize();}
full.addEventListener('click',async()=>{
 let action,enter=!fsEl()&&!frame.classList.contains('immersive');
 // Initiate both privileged APIs directly from this button click.
 if(enter){const request=frame.requestFullscreen||frame.webkitRequestFullscreen;try{action=request?Promise.resolve(request.call(frame)):Promise.reject();}catch{action=Promise.reject();}}
 else if(fsEl()){try{action=Promise.resolve(exitMethod()?.call(document));}catch{action=Promise.resolve();}}
 else{frame.classList.remove('immersive');action=Promise.resolve();}
 onGesture();
 try{await action;}catch{if(enter){frame.classList.add('immersive');toast('브라우저 메뉴에서 홈 화면에 추가하면 주소창 없이 볼 수 있어요.');}}
 updateFullscreen();
});
for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,updateFullscreen);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&frame.classList.contains('immersive')){frame.classList.remove('immersive');updateFullscreen();}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){keepAwake();updateClock();if(wantsAudio&&audio.ctx&&audio.ctx.state!=='running')audio.ctx.resume().catch(()=>{});}});
let still=null;
try{
 village=createVillage(canvas,{reducedMotion:reduced});
 $('loading').hidden=true;fold.disabled=false;
 const boot=performance.now();let prev=boot,autoOpened=false;
 function run(now){
  const s=(now-boot)/1000,dt=Math.min(.045,Math.max(0,(now-prev)/1000));prev=now;
  if(!autoOpened&&s>=.23){autoOpened=true;if(!openedByUser)setBook(true);}
  const sceneTime=still??s;updateMood(sceneTime);village.draw(sceneTime,dt);requestAnimationFrame(run);
 }
 setBook(false);requestAnimationFrame(run);
 if(typeof ResizeObserver==='function')new ResizeObserver(()=>village.resize()).observe(canvas);
 window.addEventListener('resize',()=>village.resize(),{passive:true});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();toast('그래픽 연결을 잠시 복구하고 있어요.');});
 canvas.addEventListener('webglcontextrestored',()=>village.resize());
 if(qa)window.popupQA={village,audio,calendarState,updateClock,setBook,freezeAt(s){still=s;},get opened(){return opened}};
}catch(e){
 console.error(e);$('loading').textContent='3D 마을을 열 수 없어요. WebGL을 지원하는 최신 Safari 또는 Chrome에서 다시 열어 주세요.';frame.dataset.book='error';
}
