import {scheduleFeltNote,scheduleWarmBell,scheduleHarpPluck,makeHallIR} from './lib/paper-music.js';
import {PaperSound} from './lib/paper-sound.js';
// Traditional melodies, with new accompaniment and transitions. No samples or recordings.
// A token is MIDI pitch (or -), optionally / quarter-note duration.
export const songs=[
 {name:'징글벨',tempo:110,chords:'C C C C F C G G C C C C F C G C',bars:'64 64 64/2|64 64 64/2|64 67 60 62|64/4|65 65 65 65/.5 65/.5|65 64 64 64/.5 64/.5|64 62 62 64|62/2 67/2|64 64 64/2|64 64 64/2|64 67 60 62|64/4|65 65 65 65/.5 65/.5|65 64 64 64/.5 64/.5|67 67 65 62|60/4'},
 {name:'We Wish You a Merry Christmas',tempo:116,chords:'C F D G E Am F G C C F G C D G G C',pickup:'67',bars:'72 72 74|72 71 69|69 69 74|74 76 74|72 71 67|71 72 71|69 67 69|74 71 72|72/2 67|72 72 72|71/2 71|72 71 69|67/2 74|76 74 72|79 67 67|69 74 71|72/3',group:3},
 {name:'장식하세 · Deck the Halls',tempo:112,chords:'C G C C C G C C G C G G C G C C',bars:'67/1.5 65/.5 64 62|60 62 64 60|62/.5 64/.5 65/.5 62/.5 64/1.5 62/.5|60 59 60/2|67/1.5 65/.5 64 62|60 62 64 60|62/.5 64/.5 65/.5 62/.5 64/1.5 62/.5|60 59 60/2|62/1.5 64/.5 65 62|64/1.5 65/.5 67 62|64/.5 66/.5 67 69/.5 71/.5 72 71/.5 69/.5|67 66 67/2|67/1.5 65/.5 64 62|60 62 64 60|69/.5 69/.5 69/.5 69/.5 67/1.5 65/.5|64 62 60/2'},
 {name:'고요한 밤',tempo:99,chords:'C C C C G G C C F F C C F F C C G G C C C G C C',bars:'67/1.5 69/.5 67|64/3|67/1.5 69/.5 67|64/3|74/2 74|71/3|72/2 72|67/3|69/2 69|72/1.5 71/.5 69|67/1.5 69/.5 67|64/3|69/2 69|72/1.5 71/.5 69|67/1.5 69/.5 67|64/3|74/2 74|77/1.5 74/.5 71|72/3|76/3|72 67 64|67/1.5 65/.5 62|60/3|-/3',group:3},
 {name:'기쁘다 구주 오셨네',tempo:111,chords:'C C F G C F C G C F G C F C C G C',bars:'72 71/.5 69/.5 67/1.5 65/.5|64 62 60/2|67/1.5 69/.5 69/1.5 71/.5|71/1.5 72/.5 72/2|72 72 71 69|67 67/1.5 65/.5 64/.5 72/.5|72 71 69 67|67/1.5 65/.5 64/.5 64/.5 64|64/.5 65/.5 67/2 65/.5 64/.5|62/.5 62/.5 62/.5 62/.5 64/.5 65/.5 67/2|65/.5 64/.5 62/.5 60/.5 72/2|69 67/1.5 65/.5 64|65/1.5 64/.5 62/2|60/4|67 64 60/2|62 65 67/2|60/4'},
 {name:'오 소나무 · O Tannenbaum',tempo:108,chords:'C C G C C C G C C F G C D G C G C',pickup:'55',bars:'60/1.5 60/.5 60|62/1.5 64/.5 64|64 62 64|65/2 59|62 60 55|60/1.5 60/.5 60|62/1.5 64/.5 64|64 62 64|65/2 59|62 60 67|67 64 69|67/2 65|65 62 67|65/2 64|64 60 65|64/2 55|60/3',group:3}
];
const harmony={C:[48,55,60,64],F:[41,53,57,60],G:[43,55,59,62],D:[50,57,60,66],E:[52,56,59,62],Am:[45,52,57,60]};
function moments(line){return line.trim().split(/\s+/).map(token=>{const [p,len]=token.split('/');return [p==='-'?null:Number(p),Number(len||1)];});}
export function compileMedley(){
 const events=[],tracks=[];let at=0;
 const push=(t,pitch,velocity,instrument,pan,duration)=>events.push({t,pitch,velocity,instrument,pan,duration});
 songs.forEach((song,si)=>{
   const beat=60/song.tempo,chords=song.chords.split(' '),bars=song.bars.split('|'),group=song.group||4;
   if(chords.length!==bars.length)throw Error(song.name+' chord count');
   const lead=si%3===1?'box':'felt';tracks.push({time:at,name:song.name});
   for(let pass=0;pass<2;pass++){
     if(song.pickup){for(const [p,d] of moments(song.pickup)){push(at,p,.26,lead,.04,beat*d+.23);at+=beat*d;}}
     bars.forEach((bar,i)=>{
       let beatAt=0;const [b,fifth,third,high]=harmony[chords[i]];
       push(at,b,pass ? .10 : .12,'felt',-.19,1.65);
       push(at+beat,fifth,.088,'felt',-.12,1.08);
       push(at+beat*(group-1),third,.066,pass?'harp':'felt',-.05,1.18);
       if(group===4)push(at+beat*2,high,.072,'felt',.04,1.12);
       for(const [p,d] of moments(bar)){
         if(p!==null){const when=at+beatAt*beat;push(when,p,beatAt===0 ? .32 : .27,pass?'felt':lead,.04,Math.min(2.6,beat*d+.29));
           if(pass&&i%3===1&&beatAt===0)push(when+.008,p+12,.045,'bell',.18,1.4);
           else if(i%4===0&&beatAt===0)push(when+.012,p+12,.034,'box',.13,.95);
         }
         beatAt+=d;
       }
       at+=Math.max(group,beatAt)*beat;
     });
   }
   [55,60,64,67,72].forEach((p,j)=>push(at+j*.235,p,.09-j*.009,j>2?'box':'harp',.06+j*.025,1.7));at+=1.12;
 });
 events.sort((a,b)=>a.t-b.t);
 return {events,tracks,duration:at};
}
function musicBox(ctx,dest,p,vel,t,dur,pan){
 const f=440*2**((p-69)/12);
 const local=ctx.createStereoPanner();local.pan.value=pan;local.connect(dest);
 [1,2.004,3.01].forEach((r,i)=>{
   const osc=ctx.createOscillator(),env=ctx.createGain();osc.frequency.value=f*r;osc.type='sine';
   const a=vel*[.48,.15,.048][i],end=t+Math.min(dur,1.6)/(1+i*.43);env.gain.setValueAtTime(.00001,t);env.gain.exponentialRampToValueAtTime(a,t+.009);env.gain.exponentialRampToValueAtTime(.00001,end);osc.connect(env);env.connect(local);osc.start(t);osc.stop(end+.018);if(i===0)osc.onended=()=>local.disconnect();
 });
}
export class CarolPlayer{
 constructor(onSong){this.onSong=onSong;this.foley=new PaperSound({volume:.09,spacing:.52});this.score=compileMedley();this.cache=new Map();this.enabled=false;this.cursor=0;this.lap=0;this.track=null;this.generation=0;}
 ensure(){
  if(this.ctx)return this.ctx;
  const ctx=this.foley.unlock();this.ctx=ctx;
  this.input=ctx.createGain();this.input.gain.value=0;
  const dry=ctx.createGain(),wet=ctx.createGain(),hall=ctx.createConvolver(),limit=ctx.createDynamicsCompressor();
  dry.gain.value=.76;wet.gain.value=.24;hall.buffer=makeHallIR(ctx,{duration:2.12,lpHz:2700});
  limit.threshold.value=-19;limit.knee.value=19;limit.ratio.value=3.5;
  this.input.connect(dry);this.input.connect(hall);hall.connect(wet);dry.connect(limit);wet.connect(limit);limit.connect(ctx.destination);
  ctx.addEventListener('statechange',()=>{if(ctx.state==='running')this.tick();});return ctx;
 }
 async enable(){
  if(this.enabled)return;
  const ticket=++this.generation,ctx=this.ensure();await ctx.resume();
  if(ticket!==this.generation||ctx.state!=='running')return;
  this.enabled=true;if(this.origin===undefined)this.origin=ctx.currentTime+.10;
  const g=this.input.gain;g.cancelAndHoldAtTime?.(ctx.currentTime);g.setTargetAtTime(.65,ctx.currentTime,.12);this.foley.setMuted(false);
  if(!this.timer)this.timer=setInterval(()=>this.tick(),90);this.tick();
 }
 mute(){
  this.generation++;this.enabled=false;
  if(this.ctx){const now=this.ctx.currentTime,g=this.input.gain;g.cancelAndHoldAtTime?.(now);g.setTargetAtTime(0,now,.08);this.foley.setMuted(true);}
  if(this.timer){clearInterval(this.timer);this.timer=null;}
 }
 flap(up){if(this.enabled)this.foley.flap({size:.82,up,key:'book'});}
 tick(){
  const ctx=this.ctx;if(!this.enabled||ctx?.state!=='running')return;
  const {events,tracks,duration}=this.score,now=ctx.currentTime;
  let elapsed=Math.max(0,now-this.origin),mainLap=Math.floor(elapsed/duration);
  // Rebase only whole laps, without moving any event or disturbing the scheduled tail.
  if(mainLap>=512){const offset=mainLap-1;this.origin+=offset*duration;this.lap=Math.max(0,this.lap-offset);if(this.lap===0)this.cursor=0;elapsed=Math.max(0,now-this.origin);mainLap=Math.floor(elapsed/duration);}
  const pos=elapsed-mainLap*duration;
  if(this.lap<mainLap){this.lap=mainLap;this.cursor=0;}
  if(this.lap===mainLap&&events[this.cursor]?.t<pos-.04){let l=this.cursor,r=events.length;while(l<r){const m=(l+r)>>1;if(events[m].t<pos-.04)l=m+1;else r=m;}this.cursor=l;if(this.cursor===events.length){this.lap++;this.cursor=0;}}
  for(let guard=0;guard<110;guard++){
    const e=events[this.cursor],t=this.origin+this.lap*duration+e.t;if(t>now+.34)break;
    const at=Math.max(now+.009,t);
    if(e.instrument==='felt')scheduleFeltNote(ctx,this.input,this.cache,e.pitch,e.velocity,at,{pan:e.pan,duration:e.duration,warmth:1.17,seed:7});
    else if(e.instrument==='bell')scheduleWarmBell(ctx,this.input,e.pitch,at,{vel:e.velocity,pan:e.pan,dur:e.duration});
    else if(e.instrument==='harp')scheduleHarpPluck(ctx,this.input,e.pitch,at,{vel:e.velocity,pan:e.pan,dur:e.duration});
    else musicBox(ctx,this.input,e.pitch,e.velocity,at,e.duration,e.pan);
    if(++this.cursor===events.length){this.cursor=0;this.lap++;}
  }
  let current=tracks[0].name;for(const tr of tracks){if(tr.time>pos)break;current=tr.name;}
  if(current!==this.track){this.track=current;this.onSong?.(current);}
 }
}
