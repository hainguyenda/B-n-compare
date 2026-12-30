// The preview, MP4 exporter and offline renderer read the same stereo sample timeline.
import {DURATION} from './levels.mjs'
export const tracks=['24s','89s','87s','88s','4.5s']
if(globalThis.kaiOfflineAudio?.['prism/mix'])tracks.push('prism/mix')
export const rate=48000
export function soundtrack(bank,sims,short=false){
 // Short, deterministic bursts of filtered noise for the flash, hull hit and engine.
 const effects=[.16,.4,.72].map((duration,index)=>{
 let noise=309399+index,lo=0,mid=0
 let a=Float32Array.from({length:Math.ceil(rate*duration)},(_,i)=>{
 noise=(Math.imul(noise,1664525)+1013904223)>>>0
 let n=noise/2147483648-1,t=i/rate
 lo+=.026*(n-lo);mid+=.24*(n-mid)
 let sound=index===0?(.26*n+.8*mid+lo):index===1?lo*2+.22*mid:lo*1.3
 return sound*Math.exp(-t*(index===0?27:index===1?11:6))*Math.min(1,i/42)
 })
 return [a,a]
 })
 bank=bank.concat(effects)
 const cues=[]
 const add=(file,start,len,offset,gain,speed=1,fade=.75,pan=0)=>{
 const src=bank[file];if(!src)return
 cues.push({src,start:Math.round(start*rate),stop:Math.round((start+len)*rate),at:Math.round(offset*rate),gain,speed,edge:fade*rate,pan})
 }
 const fx=(t,low,v,speed=1,p=0)=>add(4,t,.25/speed,low?2.035:.004,v,speed,.009,p)
 const chunks=[]
 function noise(len,low,hi,speed){
  const v=new Float32Array(Math.round(rate*len))
  let seed=890,phase=0,l=0,h=0
  for(let i=0;i<v.length;i++){
   seed=(1664525*seed+1013904223)>>>0
   let n=seed/2147483648-1,t=i/rate
   l+=low*(n-l);h+=hi*(n-h)
   phase+=6.283*(51+speed*Math.exp(-t*31))/rate
   v[i]=(Math.sin(phase)*.49+3.24*l+.43*h)*Math.exp(-t*4.8/len)*Math.min(i/57,1)
  }
  return bank.push([v,v])-1
 }
 const boom=noise(.85,.026,.41,207),pop=noise(.19,.23,.63,807),shimmer=noise(.41,.11,.75,1730),deep=noise(1.41,.019,.34,122)
 function volley(s,t0,span,offset=0){
  let last=-1
  for(let q of s.shots){
   if(q.t<0||q.t>=span)continue
   let t=t0+q.t,pan=Math.min(.78,Math.max(-.8,q.x/920)),hit=Math.min(.62,Math.max(-.81,q.X/880))
   if(q.source==='guard'){
    if(q.t-last<.033)continue
    last=q.t
    add(pop,t,.186,0,.097,.89+q.k%6*.076,.001,pan)
    if(q.k%4===2)add(shimmer,t,.17,0,.035,1.3,.002,pan)
   }else if(q.cost){
    let v=q.lead?.29:.157
    add(q.source==='post'?deep:boom,t,.69,0,v,.9+q.k*.035,.003,pan)
    add(q.cold?shimmer:pop,t,.24,0,v*.77,.87+q.k*.035,.002,pan)
    if(q.landing<span)add(boom,t0+q.landing,.69,0,v*.79,.83+.071*(q.k%4),.004,hit)
   }
  }
  for(let o of s.passes??[0]){
   for(let j=0;j<68;j++)if(o+13+j*.113<span)add(boom,t0+o+13+j*.113,.2,0,.071,1.3,.008,.66-j*.018)
   if(!s.d||s.d.id>=10)for(let a of [27.5,s.d?30.4:27.83,34.1])if(o+a<span)for(let j=0;j<19;j++)add(deep,t0+o+a-.75+j*.077,.54,0,.104*Math.sin(j*.165),1.7-j*.06,.064,.87-.095*j)
  }
 }
 function rescue(t0,span){
  if(tracks.length===6){add(5,t0,span,0,.99,1,.042);return}
  add(1,t0,span,14,.83,1,.22)
  volley(sims[11].rescue,t0,span)
  for(let v of [2.65,8.48,16.55,29.36,36])if(v<span)add(deep,t0+v,1.3,0,.84,.75,.004)
  if(span>14)for(let beat of [11.85,12.37,12.91,13.56,14.32])add(shimmer,t0+beat,.09,0,.126,1.32,.004)
 }
 add(0,0,11.5,0,.78,1,.45)
 for(let j=0;j<21;j++)add(j%4?pop:boom,4+j*.285,.25,0,.13,.8+(j%4)*.13,.006,.23*Math.sin(j))
 if(!short){
 for(let s of sims){
  let {id,start,len,bossAt}=s.d,end=id===12?35:len
  let file=[1,2,3,2,1,3,1,2,3,2,1,3,2,1,3][id-1],v=[1,.84,1.06,.83][file]
  if(id===15){add(0,start-.32,17,0,.81,1,.46);add(file,start+15.7,84.6,1,v,1,.74)}
  else add(file,start-.39,end+.66,Math.max(0,(84-end)*((id*3)%8)/8),v,.995,.56)
  for(let j=0;j<21;j++)add(j%3?pop:boom,start+s.d.dig+j*.284,.25,0,j%3?.127:.235,.8+(j%4)*.13,.006,.47*Math.sin(j))
  for(let t of s.impacts.filter((v,i,a)=>!i||i%9===0).slice(0,8))add(boom,start+t,.63,0,.25,.9,.008,-.41)
  for(let i=0;i<3;i++)add(shimmer,start+s.d.arrival-1.73+i*.47,.37,0,.21,1,.01)
  add(deep,start+s.d.ready,1.18,0,.38,.81,.01)
  if(id===1)for(let i=0;i<34;i++)add(pop,start+i*.19,.14,0,.13,.7+i%4*.13,.01)
  volley(s,start,end)
  if(id===12){rescue(start+35,40);add(0,start+75,10.5,10,.8,1,.21)}
  if(s.d.boss){
   let hit=id===12?75:s.boss.hit
   for(let q of [0,.21,.36])add(deep,start+bossAt+q,1.38,0,.41,.64,.007)
   for(let j=0;j<7;j++)add(j%2?boom:deep,start+hit+.114*j,1.22,0,.58-j*.04,.68+j*.047,.004,sinPan(j))
   for(let a of ({3:[10,21,31],6:[7,15,23,31,37],9:[6,12,18,26,31,37],12:[],15:[9,22,35]})[id]){
    add(deep,start+bossAt+a,1.28,0,.7,.61,.012)
    if(id===15)for(let j=0;j<23;j++)add(shimmer,start+bossAt+a+.18*j,.19,0,.16,.42+.14*Math.sin(j),.007,sinPan(j))
   }
  }
  fx(start+len-4.7,false,.36,1.19)
 }
 function sinPan(j){return Math.sin(j*2)*.46}
 add(1,DURATION-38.41,38.41,49,.88,1,1.24)
 for(let a of [0,11.6,23.2,29.8])fx(DURATION-38+a,true,.48,1)
 }
 const length=rate*(short?11:DURATION)
 const perSec=Array.from({length:length/rate+1},()=>[])
 for(const a of cues)for(let k=Math.max(0,Math.floor(a.start/rate)-1);k<perSec.length&&k*rate<a.stop;k++)perSec[k].push(a)
 function read(off,len,data,volume=1){
 const list=len<=rate?perSec[Math.floor(off/rate)]:cues
 for(let a of list){
 let lo=Math.max(off,a.start),hi=Math.min(a.stop,off+len)
 if(hi<=lo)continue
 let left=a.src[0],right=a.src[1]
 for(let j=lo;j<hi;j++){
 let pos=(j-a.start)*a.speed+a.at,k=Math.floor(pos),f=pos-k
 if(k+1>=left.length)break
 let v=volume*a.gain*Math.min(1,(j-a.start)/a.edge,(a.stop-j)/a.edge)
 data[j-off]+=(left[k]*(1-f)+left[k+1]*f)*v*(1-Math.max(0,a.pan))
 data[j-off+len]+=(right[k]*(1-f)+right[k+1]*f)*v*(1+Math.min(0,a.pan))
 }
 }
 for(let i=0;i<len*2;i++)data[i]=.96*Math.tanh(data[i]*1.27)
 }
 return {length,sampleRate:rate,read}
}
export async function loadBank(ctx){
 return Promise.all(tracks.map(async key=>{
 const res=await fetch(globalThis.kaiOfflineAudio?.[key] ?? new URL(key+'.mp3',import.meta.url))
 if(!res.ok)throw Error('Không tải được nhạc nền '+key)
 const buf=await ctx.decodeAudioData(await res.arrayBuffer())
 return [buf.getChannelData(0),buf.getChannelData(1)]
 }))
}
export class PlayerSound{
 constructor(){this.sources=[];this.epoch=0}
 async unlock(){
 if(!this.ctx){
 this.ctx=new AudioContext({sampleRate:rate})
 this.out=this.ctx.createGain();this.out.connect(this.ctx.destination)
 this.ready=loadBank(this.ctx).then(bank=>this.bank=bank)
 }
 await this.ctx.resume();await this.ready
 }
 stop(){this.epoch++;clearInterval(this.timer);for(let a of this.sources)try{a.stop()}catch{}this.sources=[]}
 begin(pos,track,speed){
 this.stop()
 let ctx=this.ctx,origin=ctx.currentTime+.06,at=Math.floor(pos*rate),cursor=at
 const fill=()=>{
 while(origin+(cursor-at)/(speed*rate)<ctx.currentTime+1.4&&cursor<track.length){
 let n=Math.min(rate/2,track.length-cursor),d=new Float32Array(n*2)
 track.read(cursor,n,d)
 let buf=ctx.createBuffer(2,n,rate)
 buf.copyToChannel(d.subarray(0,n),0);buf.copyToChannel(d.subarray(n),1)
 let src=ctx.createBufferSource()
 src.buffer=buf;src.playbackRate.value=speed;src.connect(this.out)
 src.onended=()=>this.sources=this.sources.filter(x=>x!==src)
 src.start(origin+(cursor-at)/(speed*rate));this.sources.push(src)
 cursor+=n
 }
 }
 this.time=()=>pos+Math.max(0,ctx.currentTime-origin)*speed
 fill();this.timer=setInterval(fill,180)
 }
}
