// The preview, MP4 exporter and offline renderer read the same stereo sample timeline.
import {DURATION} from './levels.mjs'
export const tracks=['24s','89s','87s','88s','4.5s']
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
 add(0,0,short?11:10.2,0,1,1,.35)
 for(let [t,low] of [[.56,0],[2.39,1],[3.13,1],[5.18,0],[7.58,0],[8.22,0],[9.1,1]])fx(t,low,.38,low?.68:1.19)
 if(!short){
 // The project themes overlap at scene changes. No sound from the reference.
 let next=9.1
 const cuesByLevel=[1,2,3,2,1,3,1,2,3,2,1,3,1,2,3,1]
 for(let i=0;i<16;i++){
 const last=i===15?DURATION:sims[i].d.start+sims[i].d.len+.54
 let f=cuesByLevel[i],span=last-next
 if(span>85){
 const lead=span>115?75:19.8,extra=span>115?2:0
 add(extra,next,lead,0,extra?.82:.89,.98,.89);next+=lead-1.12}
 const at=Math.max(0,(85-(last-next))*(i%4)/4)
 add(f,next,last-next,at,[.86,1.33,.79,1.08][f],.991,.98)
 next=last-1.18
 }
 for(let s of sims){
 let start=s.d.start,last=-1,lastCast=-1
 fx(start+.09,true,.33,.77)
 for(let n of [1,2.28,4.94,6.24,7.5,8.67,9.6,10.8,12.14])fx(start+n,n<3,.29, .95+n*.09)
 if(s.boss){fx(start+s.boss.start,true,.43,.53);fx(start+s.boss.start+.16,true,.28,.42)}
 for(let a of s.shots){
 if(a.t-lastCast<.33)continue
 add(5,start+a.t,.147,0,.22,.92+.026*(a.k%7),.003,.34*Math.sin(a.k))
 lastCast=a.t
 }
 for(let e of s.events){
 if(e.kind==='release'||(e.kind==='save'&&e.t-last<.215))continue
 let boss=e.kind==='shell',loss=e.kind==='drain'
 let pan=Math.max(-.65,Math.min(.65,(e.x-s.d.x)/850))
 fx(start+e.t,boss||loss,boss?.3:loss?.35:.17,loss?.54:boss?.8+e.k%4*.07:.83+.09*(e.k%6),pan)
 last=e.t
 }
 if(s.boss&&Number.isFinite(s.boss.hit))add(6,start+s.boss.hit,.58,0,.77,.68,.005)
 add(7,start+s.d.len-4.6,1,0,.42,.59,.06)
 if(s.boss)for(let n=0;n<5;n++)fx(start+s.boss.hit+.124*n,n===0,.34,.63+.23*n)
 fx(start+s.d.len-4.56,false,.28,1.42)
 }
 for(let t of [1360.25,1364.5,1380.5,1391])fx(t,false,.28,1.17)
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
