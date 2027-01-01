// The preview, MP4 exporter and offline renderer read the same stereo sample timeline.
import {DURATION,END,END_AT,schedule,openScreen,falls} from './levels.mjs'
import {LOST,OUT,BACK,BUILD,ROUND} from './fall.mjs'
import {CUTS} from './hook.mjs'
import {GRAB,BLOW,CRACK,ENTER,IMPACT} from './train.mjs'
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
 // While a level is being laid out, everything after its lost round moves back by the length of that round.
 let hold=null
 const add=(file,start,len,offset,gain,speed=1,fade=.75,pan=0)=>{
 if(hold&&start>=hold.at-.001)start+=hold.len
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
 // A steam whistle: three close notes, breath and a little wobble.
 const pipe=(len,base,air,crack=0)=>{
  const v=new Float32Array(Math.round(rate*len));let seed=5171,ph=[0,0,0],lo=0
  for(let i=0;i<v.length;i++){
   seed=(1664525*seed+1013904223)>>>0
   const t=i/rate,n=seed/2147483648-1,env=Math.min(1,t/.05,(len-t)/.16)*(crack?(Math.sin(t*61)>.1?1:.12):1)
   const f=base*(1-.09*Math.exp(-t*16))*(1+.006*Math.sin(t*38));let x=0
   ;[1,1.26,1.5].forEach((m,j)=>{ph[j]+=6.28318*f*m/rate;x+=Math.sin(ph[j])+.28*Math.sin(ph[j]*2)+.1*Math.sin(ph[j]*3)})
   lo+=.3*(n-lo);v[i]=env*(x*.24+lo*air)
  }
  return bank.push([v,v])-1
 }
 const fwee=pipe(1.75,622,.42),weak=pipe(.42,930,.9,1),chuff=noise(.2,.12,.5,90)
 function volley(s,t0,span,offset=0){
  // Level 1 is shown as a fast-forward, so its sounds are too.
  const at=s.d?.id===1?openScreen:v=>v
  let last=-1
  for(let q of s.shots){
   if(q.t<0||q.t>=span)continue
   let t=t0+at(q.t),pan=Math.min(.78,Math.max(-.8,q.x/920)),hit=Math.min(.62,Math.max(-.81,q.X/880))
   if(q.source==='guard'){
    if(q.t-last<.033)continue
    last=q.t
    add(pop,t,.186,0,.097,.89+q.k%6*.076,.001,pan)
    if(q.k%4===2)add(shimmer,t,.17,0,.035,1.3,.002,pan)
   }else if(q.source==='counter'){
    add(q.upgraded?shimmer:pop,t,.18,0,.14,1.12,.003,pan)
    add(boom,t0+at(q.landing),.42,0,.13,1.12,.01,hit)
   }else if(q.cost){
    let v=q.lead?.29:.157
    add(q.source==='post'?deep:boom,t,.69,0,v,.9+q.k*.035,.003,pan)
    add(q.cold?shimmer:pop,t,.24,0,v*.77,.87+q.k*.035,.002,pan)
    if(q.landing<span)add(boom,t0+at(q.landing),.69,0,v*.79,.83+.071*(q.k%4),.004,hit)
   }
  }
  for(let o of s.passes??[0]){
   for(let j=0;j<68;j++)if(o+13+j*.113<span)add(boom,t0+o+13+j*.113,.2,0,.071,1.3,.008,.66-j*.018)
   if(!s.d||s.d.id>=10)for(let a of [27.5,s.d?30.4:27.83,34.1])if(o+a<span)for(let j=0;j<19;j++)add(deep,t0+o+a-.75+j*.077,.54,0,.104*Math.sin(j*.165),1.7-j*.06,.064,.87-.095*j)
  }
 }
 function rescue(t0,span){
  
  add(1,t0,span,14,.83,1,.22)
  volley(sims[11].rescue,t0,span)
  for(let v of [2.65,8.48,16.55,29.36,36])if(v<span)add(deep,t0+v,1.3,0,.84,.75,.004)
  if(span>14)for(let beat of [11.85,12.37,12.91,13.56,14.32])add(shimmer,t0+beat,.09,0,.126,1.32,.004)
 }
 add(0,0,11.5,0,.78,1,.15)
 // The opening: scrabbling hands, a groan of metal, then one deep hit per card.
 for(let j=0;j<26;j++)add(j%3?pop:boom,.05+j*.146,.24,0,j%3?.12:.17,.62+(j%5)*.09,.006,.5*Math.sin(j*2.3))
 for(const [t,v] of [[0,.62],[1.55,.5],[2.95,.5]])add(deep,t,1.3,0,v,.7,.01)
 for(let j=0;j<6;j++)add(shimmer,3.42+j*.07,.2,0,.13,.6-j*.04,.004)
 for(const t of CUTS.slice(0,4)){add(deep,t,1.4,0,.92,.62,.004);add(boom,t,.8,0,.5,.7,.004)}
 for(const t of [9.62,10.36])add(deep,t,.5,0,.5,.5,.02)
 if(!short){
 for(let s of sims){
  let {id,start,len,bossAt}=s.d,end=id===12?35:len
  const f=falls[id]
  hold=f?{at:start+f.at,len:f.len}:null
  // Music stops when the gate goes and picks up where it was for the rematch.
  const music=(file,a,len,offset,gain,speed,fade)=>{
   const cut=hold?hold.at-a:-1
   if(cut<=.5||cut>=len-.5)return add(file,a,len,offset,gain,speed,fade)
   add(file,a,cut+.5,offset,gain,speed,fade);add(file,hold.at+.01,len-cut,offset+cut*speed,gain,speed,.4)
  }
  let file=[1,2,3,2,1,3,1,2,3,2,1,3,2,1,3][id-1],v=[1,.84,1.06,.83][file]
  if(id===15){add(0,start-.32,17,0,.81,1,.46);music(file,start+15.7,74.2,1,v,1,1.1);add(1,start+IMPACT-.1,len-IMPACT+1.2,8,1.35,1,.3)}
  else music(file,start-.39,end+.66,Math.max(0,(84-end)*((id*3)%8)/8),v,.995,.56)
  add(boom,start+.06,.8,0,.5,.72,.004);add(deep,start+.06,1.1,0,.42,.8,.006)
  for(let j=0;j<21;j++)add(j%3?pop:boom,start+s.d.dig+j*.284,.25,0,j%3?.127:.235,.8+(j%4)*.13,.006,.47*Math.sin(j))
  for(let t of s.impacts.filter((v,i,a)=>!i||i%9===0).slice(0,8))add(boom,start+t,.63,0,.25,.9,.008,-.41)
  for(let i=0;i<3;i++)add(shimmer,start+s.failure+i*.47,.37,0,.21,1,.01)
  add(deep,start+s.d.ready,1.18,0,.38,.81,.01)
  if(id===1)add(weak,start+5.05,.42,0,.3,1,.004)
  if(id===1)for(let i=0;i<34;i++)add(pop,start+i*.19,.14,0,.13,.7+i%4*.13,.01)
  volley(s,start,end)
  for(const q of s.ops?.shots??[]){
   let pan=Math.max(-.8,Math.min(.8,(s.ops.gates.find(g=>g.shots.includes(q)).a[0]-410)/900))
   if(q.tank||q.turret)add(q.tank?boom:pop,start+q.t,.31,0,q.tank?.12:.067,1.26,.005,pan)
  }
  for(const g of s.ops?.gates??[])if(Number.isFinite(g.fallen)){
   add(deep,start+g.fallen,1,0,.49,.77,.01)
   for(let a=2;a<6;a+=.38)add(pop,start+g.fallen+a,.11,0,.104,1.4,.003)
   add(shimmer,start+g.restored,.22,0,.24,1.5,.004)
  }
  if(id===12){for(let j=0;j<9;j++)add(deep,start+29.73+.56*j,.79,0,.13+.038*j,.73,.014,-.73+.05*j);rescue(start+35,40);add(0,start+75,10.5,10,.8,1,.21)}
  if(s.d.boss){
   let hit=id===12?75:s.boss.hit
   for(let q of [0,.21,.36])add(deep,start+bossAt+q,1.38,0,.41,.64,.007)
   for(let j=0;j<7;j++)add(j%2?boom:deep,start+hit+.114*j,1.22,0,.58-j*.04,.68+j*.047,.004,sinPan(j))
   for(let a of ({3:[10,21,31],6:[7,15,23,31,37],9:[6,12,18,26,31,37],12:[],15:[9,22,35]})[id]){
    add(deep,start+bossAt+a,1.28,0,.7,.61,.012)
    if(id===15)for(let j=0;j<23;j++)add(shimmer,start+bossAt+a+.18*j,.19,0,.16,.42+.14*Math.sin(j),.007,sinPan(j))
   }
  }
  for(const w of s.siege?.list??[]){
   if(w.at<1)continue
   add(boom,start+w.at,.85,0,.42,.72,.006);add(deep,start+w.at+.05,1.2,0,.4,.66,.008)
   for(let j=0;j<5;j++)add(pop,start+w.at+1.2+j*.55,.16,0,.15,.55+.07*(j%3),.004,.3*Math.sin(j))
  }
  for(const p of s.siege?.patients??[])for(let j=0;j<4;j++)add(shimmer,start+p.th+.3+j*.34,.26,0,.1,j%2?1.05:.8,.006)
  hold=null
  if(f){
   const q=v=>start+f.at+v
   for(const [v,g] of [[1.35,.95],[1.7,.6],[2.6,.7],[3.8,.7],[5,.7],[6.3,.6],[7.5,.6],[LOST,1]])add(deep,q(v),1.4,0,g,.6,.005,.3*Math.sin(v*3))
   for(const b of s.fall?.homes??[])add(boom,q(b.ruin),.85,0,.4,.7+.1*(b.id%4),.006,.5*Math.sin(b.id))
   for(let j=0;j<16;j++)add(shimmer,q(1.5+j*.46),.38,0,.17,j%2?.95:.7,.01)
   for(const v of [LOST+.5,LOST+1.3,OUT+.3,OUT+1.3,OUT+2.1])add(deep,q(v),.9,0,.34,.5,.02)
   add(0,q(BACK),9.4,0,.95,1,.25)
   for(let j=0;j<46;j++)add(j%4?pop:boom,q(BACK+.2+j*.06),.2,0,.15,.85+(j%5)*.1,.004,.6*Math.sin(j*1.7))
   for(let j=0;j<26;j++)add(j%3?pop:boom,q(BUILD+.3+j*.19),.25,0,j%3?.15:.25,.8+(j%4)*.13,.006,.5*Math.sin(j))
   for(let j=0;j<3;j++)add(shimmer,q(BUILD+3.6+j*.25),.4,0,.26,1+.15*j,.005)
   // Footsteps: it walks in, and it walks back.
   for(const v of [.1,.55,1,ROUND+1.3,ROUND+1.75,ROUND+2.2,ROUND+2.65,ROUND+3.1])add(deep,q(v),.8,0,.45,.55,.01)
   for(const v of [ROUND+.3,ROUND+.55])add(deep,q(v),1.2,0,.8,.7,.004)
  }
  hold=f?{at:start+f.at,len:f.len}:null
  if(id!==15){
   const at=start+len
   fx(at-4.11,false,.25,1.16)
   add([2,6,8,9,14].includes(id)?pop:shimmer,at-3.13,.35,0,.29,1.15,.006,.36)
   for(let t of [-1.39,-1.15])fx(at+t,true,.34,1.57)
   add(deep,at-.16,.56,0,.24,.87,.08)
  }else{
   for(let j=0;j<9;j++)add(j%3?pop:boom,start+31.3+j*.27,.24,0,.17,.7+(j%4)*.1,.006)
   add(deep,start+34.05,.9,0,.6,1.1,.004)
   add(shimmer,start+GRAB,.4,0,.3,1.4,.004)
   // The breath: two heartbeats and a long pull of air, then the note.
   for(const [v,g] of [[90.25,.5],[90.95,.6],[91.5,.7]])add(deep,start+v,.6,0,g,.55,.01)
   for(let j=0;j<12;j++)add(chuff,start+90.35+j*.12,.2,0,.05+.022*j,1.2+j*.09,.05)
   add(fwee,start+BLOW,1.75,0,.62,1,.004)
   for(let j=0;j<9;j++)add(shimmer,start+CRACK+j*.09,.4,0,.24,1.5-j*.1,.004,sinPan(j))
   add(fwee,start+ENTER+.35,.8,0,.34,.75,.05,-.5)
   for(const [v,g] of [[0,.95],[.12,.7],[.3,.5]])add(deep,start+IMPACT+v,1.4,0,g,.6,.004)
   for(let j=0;j<52;j++)add(chuff,start+ENTER+j*.236,.2,0,.24*Math.min(1,j/8)*Math.min(1,(52-j)/16),j%2?.92:1.08,.006,-.6+j*.024)
   for(const t of [98.6,100.9])add(fwee,start+t,.55,0,.16,.75,.05,.3)
  }
 }
 hold=null
 function sinPan(j){return Math.sin(j*2)*.46}
 add(1,END_AT-.41,END+.41,57,.88,1,1.24)
 for(let a of [0,11.4,19.3,22.7])fx(END_AT+a,true,.48,1)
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
 const normal={length,sampleRate:rate,read}
 const clock=schedule(sims)
 if(short||clock.spans.every(p=>p.ratio===1))return normal
 return {length:clock.seconds*rate,sampleRate:rate,read(off,n,out,gain=1){
  let j=0
  while(j<n){
   const pos=off+j,seg=clock.spans.findLast(p=>p.at*rate<=pos)
   const block=Math.min(n-j,seg.end*rate-pos,rate/2)
   if(block<=0)break
   const start=seg.source*rate+(pos-seg.at*rate)*seg.ratio,base=Math.floor(start)
   const count=Math.ceil(block*seg.ratio)+2,buf=new Float32Array(2*count)
   read(base,count,buf,gain)
   for(let i=0;i<block;i++){
    const u=start-base+i*seg.ratio,k=Math.floor(u),a=u-k
    for(let ch=0;ch<2;ch++){
     const index=k+ch*count
     out[j+i+ch*n]=buf[index]*(1-a)+buf[index+1]*a
    }
   }
   j+=block
  }
 }}

}
export async function loadBank(ctx){
 return Promise.all(tracks.map(async key=>{
 const res=await fetch(new URL(key+'.mp3',import.meta.url))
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

