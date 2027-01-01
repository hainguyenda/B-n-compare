import {hero as chargeHero,tankPos as chargeTank} from '../prism/action.mjs'
import {phase,impact,damageTrack,weakSpot,broodVent} from '../phases.mjs'
import {operations,mobilized,relative,point} from '../operations.mjs'
import {clearRail,specialUnit,resist,offline,powerOff} from '../encounters.mjs'
import {seed,cos,sin,PI,abs,min,max,floor,hypot,atan2,ease as E,mix as M,clamp} from '../art.mjs'
import {teams,levels,tankTech,postTech} from '../levels.mjs'
export const path=(t,keys)=>{
 let i=max(0,keys.findLastIndex(q=>t>=q[0])),a=keys[i],b=keys[min(keys.length-1,i+1)],p=a===b?0:E(t,a[0],b[0])
 return a.slice(1).map((v,j)=>M(v,b[j+1],p))
}
export const hit=1e6,smash=1e6,bounce=1e6,armed=()=>true,boar=()=>[0,0]
export const tanks=[[0,-147,6],[1,155,4],[2,-53,7],[3,50,2],[0,304,9],[2,-303,10],[3,419,11],[1,-419,12]]
export const front=[[-8,-184],[-8,184],[-49,-310],[-49,310],[39,-435],[39,435]]
export const postCodes=[1,0,7,6,5,2]
export const radius=[113,95,104,89]
export function outlet(d,kind=2){
 const site=levels[kind-1], dx=site.bx-2000,dy=site.by-1450
 return [[750+dx,dy],[750-dx,-dy],[548+dy,-dx],[548-dy,dx]][d.lanes[0]]
}
export const roll=(d,i)=>d.id===tankTech[i]?d.ready+(i===2||i===6?1.45:0):-10
// Move returning units through the intersection, in the new gate's local coordinates.
function regroup(d,t,k,destination,origin){
 const prev=levels[d.id-2]
 if(!prev||t>3.1)return destination
 const src=point(relative(d,prev.lanes[0]),...origin(prev))
 const mid=d.lanes[0]>1?548:750
 const step=.035*(k%5)
 if(prev.lanes[0]===d.lanes[0])return path(t,[[0,...src],[1.17+step,...destination]])
 const lane=(k%2?1:-1)*(35+27*(k%3))
 const ax=(prev.lanes[0]<2)===(d.lanes[0]<2)
 const from=ax?[src[0],lane]:[mid+lane,src[1]]
 return path(t,[[step,...src],[.56+step,...from],[1.56+step,mid+lane,lane],[2.42+step,destination[0],lane],[2.93+step,...destination]])
}
export function tankPos(i,t,d){
 const xy=vehiclePos(i,t,d)
 if(d.id===12&&t>=31.5&&t<=35){
  const dest=chargeTank(i,0)
  return path(t,[[31.5,...xy],[34.95,...dest]])
 }
 if(d.id<=tankTech[i]||t>3.1)return xy
 return regroup(d,t,i,xy,p=>vehiclePos(i,p.len,p))
}
function vehiclePos(i,t,d){
 const born=roll(d,i),[x0,y0]=outlet(d,i===5||i===6?6:2)
 const push=E(t,24,28)*(1-E(t,33,37))+.75*E(t,41,47)*(1-E(t,50,54))
 let x=[326,341,568,353,755,768,554,554][i]+11*sin(.49*t+i)-push*(i<4?87:39)
 let y=[-151,151,-54,48,53,-55,157,-162][i]+5*sin(.78*t+i)
 if(d.lanes[0]>1){x=252+(i%3)*213+9*sin(t+i)-push*32;y=[-99,0,99][i/3|0]+4*cos(t+i)}
 // Clear the lot and its access ramp while the engineers are at work.
 if(d.id>=4){
  const [X,Y]=outlet(d,d.id)
  let giveWay=E(t,d.arrival-2,d.dig-1)*(1-E(t,d.deploy+1,d.deploy+3))
  if(abs((d.lanes[0]>1?252+(i%3)*213:[326,341,568,353,755,768,554,554][i])-X)<245&&abs((d.lanes[0]>1?[-99,0,99][i/3|0]:[-151,151,-54,48,53,-55,157,-162][i])-Y)<222){
   let bay=Y>0?-1:1
   y=M(y,bay*(52+i%2*106),giveWay)
  }
 }
 if(t>=born+4.4)return [x,clearRail(d,t,y)]
 return path(t-born,[[0,x0,y0],[1,x0,y0],[2.54,x0,y],[4.4,x,y]])
}
export function air(t,i,d){
 let [x,y]=outlet(d,i?10:7)
 if(i===0)return path(t,[[9,x,y,PI],[11.6,x,y,PI],[14.5,498,-101,3.01],[17.16,337,-216,2.58],[18.47,221,-128,2.77],[20.47,-492,-326,3.44],[21.5,-1610,-350,3.33]])
 let u=t-(i===3?33:26.4)-(i===2?2.9:0)
 return path(u,[[-2,x,y,PI],[-1.32,x,y,PI],[-.1,699,i===3?267:-263+i*90,PI],[1.1,134,i===3?123:-168+i*67,PI],[2.72,-1590,i===3?-125:220*i,PI]])
}
export function mount(source,k,t,d){return source==='tank'?tankPos(k,t,d):source==='post'?front[k]:air(t,k,d)}
export const pos=(e,t)=>e.local(t)
export function hero(k,t,n){
 const xy=station(k,t,n)
 if(n===24&&t>=31.5&&t<=35){
  const dest=k<12?chargeHero(k,0):[680+86*((k-12)>>1),(k%2?1:-1)*106]
  return path(t,[[31.5,...xy],[34.95,...dest]])
 }
 if(n===2||k>=n-2||t>3.1)return xy
 return regroup(levels[n/2-1],t,k,xy,p=>station(k,p.len,n-2))
}
function station(k,t,n){
 const j=(n-1-k)>>1,side=k%2?1:-1
 let y=[79,242,302,362,430,35,191,263,328,405,457,16,118,219,424][j],x=[84,58,125,174,98,173,215,247,255,314,373,301,508,533,526][j]
 let d=levels[n/2-1]
 if(d.id>1&&k<n-2){
  let [u,v]=outlet(d,d.id)
  if(abs(u-x)<230&&abs(v-y*side)<210){
   y=M(y,44+(j%2)*64,E(t,d.arrival-1,d.dig-1)*(1-E(t,d.deploy+1,d.deploy+4)))
  }
 }
 let dash=E(t,17+j*.19,21+j*.24)*(1-E(t,25,29))+E(t,36,40)*(1-E(t,44,47))
 return [max(47,x+14*sin(2*t+.7*k)+24*cos(.74*t+k)-dash*(j<2?57:36)),clearRail(d,t,side*(y+11*sin(t*2.2+k)+9*cos(k+t*.5)))]
}
export function threat(d,h){
 if(h<0){
  const [x,y]=threat(d,0)
  if(d.id===9)return [x,y]
  return [x-885*E(-h,0,3.5),y]
 }
 let l=(d.id===15?100:d.len)-7-d.bossAt,a=h/l
 switch(d.id){
 case 3:return path(h,[[0,-1000,68],[6,-406,0],[8,-500,0],[10,-126,-4],[14,-295,31],[18,-414,87],[21,-91,82],[24,-165,82],[28,-431,0],[31,-178,0],[l,-371,0]])
 case 6:return [-810+543*E(h,0,19)+77*sin(h*.55),179*sin(h*.34)*E(h,0,6)]
 case 9:return [-575+193*E(h,0,12)+151*sin(.42*h),131*cos(.35*h)]
 case 15:return [-946+526*E(h,0,9)+113*sin(h*.31)+93*E(a,.65,.95),145*sin(.29*h)*sin(a*PI)]
 }
 return [-400,0]
}
export const jam=(d,t,k)=>d.id===15&&[9,22,35].some((x,i)=>t-d.bossAt>=x&&t-d.bossAt<x+4.6&&k%3===i)||d.id===9&&t>=42&&t<48&&k%2===1||d.id===3&&t>=51&&t<56&&k===0
const SOFT=7.5
// The guns are as strong as ever. The horde is bigger and takes more punishment: [crowd, hits to fall, share in armor].
const HORDE=[[1,1,0],[1.4,2,.25],[1.5,2.3,.3],[1.55,2.9,.35],[1.8,4.3,.4],[1.7,3.6,.4],[1.8,4.8,.4],[2.1,8,.4],[1.8,5.6,.4],[1.9,5.2,.4],[1.9,7,.4],[1.8,5.8,.4],[1.7,4.6,.4],[1.9,7,.4],[1.6,4.6,.4]]
export const horde=id=>HORDE[id-1]
export const windowEnd=d=>d.id===12?34.85:d.id===15?93.8:d.len-6.2
export function choreograph(d,base){
 const ops=operations(d,base)
 const {id,len}=d,n=id*2,rng=seed(base+id*451),stop=windowEnd(d)
 const lanes=Array.from({length:n},()=>[]),enemies=[],shots=[],events=[],heavy=[],batteries={},start=d.bossAt
 let boss=d.boss&&id!==12?{start,hit:Infinity,marks:[],weights:[],local:t=>threat(d,t-start),lane:0,limit:0}:null
 let count=0,impacts=[]
 function spawn(st,x,v,r,special=false){
  let e={id:count++,lane:0,start:st,phase:rng()*6.28,hit:Infinity,variant:special?7:floor(rng()*8),size:(special?20:13)+rng()*6,runner:r<8,hp:1}
  if(!special&&id>1&&st>-3&&st<soft-5){const k=rng();e.hp=max(1,Math.round(tough*(k<armored?1.9:.75)));e.armor=e.hp>=2&&k<armored;if(e.armor)e.size*=1.2}
  const amp=12+rng()*18
  e.local=t=>{
   let p=clamp((t-st-(e.snag!=null?min(e.delay,max(0,t-e.snag)):0))/min(r,stop-st-3.4)),a=x*(1-p)-p*(26+e.id%5*9),b=v*(1-.43*p**3)+amp*sin(e.phase+p*9)*E(p,0,.14)
   if(id===8||id===9||id===14)b*=.19+.81*E(abs(a+239),69,238)
   if(id===4)b+=58*sin(p*7+e.phase)
   if(id===7)b*=.68+.32*cos(9*p)
   return [a,b]
  }
  enemies.push(e)
 }
 let waves=3+id%4,maxStart=stop-8
 const [crowd,tough,armored]=horde(id),soft=stop-SOFT
 let quantity=floor((maxStart+8)*(18+.63*id)*crowd)
 for(let j=0;j<quantity;j++){
  let p=j/quantity,st=-6+(maxStart+6)*(p-.43*sin(p*waves*PI*2)/(2*PI*waves)),fast=j%[21,19,16,8,23,17,11,14,15,8,18,17,6,14,9][id-1]===0
  let flank=(j%2?1:-1)*(25+410*rng())
  if(id===2||id===11)flank*=.58
  if(id===5)flank*=.68+.31*sin(st*.3)
  if(id===1)st=7+(st+6)*(maxStart-7)/(maxStart+6)
  spawn(st,-1040-210*rng(),flank,(fast?6:11)+rng()*4,j%17===1)
 }
 // An advance party attacks a distinct objective. Once the build is
 // commissioned, show the same route intercepted before a second breach.
 const raids=[],support=[],nests=[],perimeter=[]
 function raid(kind,j,deadline,second=false){
  let e=specialUnit(kind,j,deadline,second)
  e.id=count++
  raids.push(e);enemies.push(e)
  return e
 }
 const intercept=d.deploy+1.75
 for(let j=0;j<[0,7,5,3,4,3,2,6,5,4,5,3,2,4,4,5][id];j++){
  raid(id,j,d.breach+j*.104)
  raid(id,j,intercept+1+j*.14,true)
 }
 if(id===6){
  for(let j=0;j<3;j++){
   let at=d.breach+.4+j*.25,x=108+j*23,y=-112+j*105
   nests.push({x,y,at})
   for(let k=0;k<6;k++)spawn(at+1.35+k*.1,x,y+10*(k-3),3.2+k*.09)
  }
 }
 // Mixed veteran waves arrive after the new unit has been introduced.
 if(id>=6&&id!==12){
  const veterans=[[],[],[],[],[],[],[2,1],[4,5],[7,1],[8,5],[7,2],[4,6],[],[12,11,10],[8,9,5],[2,4,7,10,13,14,6,12]]
  veterans[id].forEach((kind,i)=>{
   let when=intercept+6+i*5
   if(when<stop-5)for(let j=0;j<3;j++)raid(kind,j,when+j*.22,true)
  })
 }
 const extra={runner:1,armored:2,stalker:4,bat:7,jumper:10,digger:13}[d.extraWave]
 if(extra)for(let j=0;j<4;j++)raid(extra,j,Math.min(intercept+5,stop-2.6)+j*.17,true).bonus=true
 if(id===6)for(let h of [7,15,23,31,37])for(let i=0;i<24;i++){
  let [x,y]=threat(d,h),[a,b]=broodVent(h);spawn(start+h+i*.037,x+a,y+b+sin(i*2.4)*43,3.6+2*rng(),true)}
 if(id===15)for(let h of [10,23,36])for(let i=0;i<33;i++)spawn(start+h+i*.035,-470+60*sin(i),295*cos(i*1.2),5.1,true)
 enemies.sort((a,b)=>a.start-b.start)
 let live=[],cursor=0,active=[],plan=new Map()
 function queue(s,k,t,j,lead){
  let f=Math.round(t*60)
  if(s==='tank'&&mobilized(ops,k,f/60,true))return
  if(s==='post'&&offline(d,t,k))return
  if(s==='post'&&id===postTech[k]&&t<d.ready+.75||s==='tank'&&t<roll(d,k)+4.38)return
  if(s==="post"&&d.id===3&&k===1&&t>=51&&t<56)return
  if(s==="tank"&&t<3.1&&d.id>1)return
  if(t>stop-.92||t<0||jam(d,t,k))return
  if(!plan.has(f))plan.set(f,[])
  plan.get(f).push([s,k,j,lead])}
 for(let k=0;k<8;k++)if(id>=tankTech[k]){
  let j=0
  for(let t=.92+.19*k;t<stop;t+=1.21+.15*(k%4)+.27*rng())queue('tank',k,t,j++,j%3===0)
  for(let t of [16,25,38,stop-4.6,stop-2.85])queue('tank',k,t+k*.132,j++,true)}
 for(let k=0;k<6;k++)if(id>=postTech[k]){
  let j=0
  for(let t=.8+k*.37;t<stop;t+=1.38+.18*(k%3)+rng()*.41)queue('post',k,t,j++,j%3===1)
 }
 const passes=id<7?[]:[id===7?d.ready-9:id===10?d.ready-24.4:-6,...(stop>60?[stop-34]:[])]
 for(let offset of passes){
  for(let j=0;j<15;j++)queue('heli',0,offset+15.5+.255*j,j,true)
  if(id>=10)for(let i=1;i<=3;i++)for(let j=0;j<4;j++)queue('jet',i,offset+[0,27.04,29.94,33.74][i]+.155*j,j,true)}
 function fire(q){
  q.landing=q.t+q.span
  shots.push(q);active.push(q)
  if(q.source==='counter')support.push(q)
  if(q.cost){heavy.push(q);(batteries[q.source+q.k]??=[]).push(q)}
  if(q.source==='guard')lanes[q.k].push(q)
 }
 let tNow=0
 function choose(x,y,far,span){
  let best=Infinity,e=null
  for(let a of live){
   if(a.hit!==Infinity||a.pending||a.start>tNow-.23)continue
   if(a.kind){
    let at=a.second?a.deadline-(a.kind===13?.22:.87):a.deadline+(a.kind===3?.08:a.kind===11?3.1:2.75)
    if(tNow+span>=at-.33)continue
   }
   if(a.kind===13&&tNow<a.deadline-.35||a.kind===4&&!a.second&&tNow<a.deadline)continue
   const reach=far?940:d.buildingModule==="scanner"&&tNow>=d.ready?930:810
   if(id===1&&tNow<15.3&&abs(a.y)>154)continue
   if(d.lanes[0]>=2&&a.x<-(far?610:455))continue
   if(a.x< -reach||hypot(x-a.x,y-a.y)<(far?146:78))continue
   if(a.snag==null&&id>=3&&abs(a.y)>150&&a.x<-(id>=9?176:68)&&a.x>-(id>=9?176:68)-80)continue
   let w=abs(a.y-y)*.74+abs(a.x+(far?382:58))+.2*abs(a.y)
   if(a.rim)w-=340
   if(a.kind)w-=a.second?220:90
   if(w<best){e=a;best=w}
  }
  if(e){e.pending=true;e.lockUntil=tNow+span}
  return e
 }
 let finishing=stop-1.45
 const volley=new Map()
 for(const e of raids){
  let when=e.second?e.deadline-(e.kind===13?.22:.87):e.deadline+(e.kind===3?.08:e.kind===11?3.1:2.75)
  const frame=Math.round((when-.29)*60)
  if(!volley.has(frame))volley.set(frame,[])
  volley.get(frame).push(e)
 }
 for(let f=0;f<=Math.ceil(stop*60);f++){
  let t=f/60,h=t-start;tNow=t
  while(cursor<enemies.length&&enemies[cursor].start<=t)live.push(enemies[cursor++])
  live=live.filter(e=>e.hit>t)
  for(let e of live){
   ;[e.x,e.y]=e.local(t)
   if(!e.kind&&id>=3&&!e.pending&&!e.snag&&abs(e.y)>160&&e.x>=-(id>=9?176:68)&&e.x< -48&&t<stop-5){
    e.snag=t;e.delay=id>=9?.81:.43;perimeter.push(e)
   }
  }
  // Outside the road, wire and the second fence snag flankers.
  // Only an active corner battery can finish a trapped target.
  if(id>=7&&f%47===0&&t>=0&&t<stop-1&&!powerOff(d,t)&&(id>7||t>=d.ready)){
   let victim=live.find(e=>!e.kind&&!e.pending&&e.hit>t&&abs(e.y)>178&&e.x< -90&&e.x> -365)
   if(victim){
    let [X,Y]=victim.local(t+.17),sign=Y<0?-1:1,owner=sign<0?12:13
    victim.pending=true;victim.lockUntil=t+.17
    fire({source:'counter',k:owner,owner,t,x:-21,y:sign*((d.lanes[0]<2?533:746)-59),X,Y,span:.17,band:22,dest:'wave',target:victim,upgraded:true,wall:true})
   }
  }
  for(let e of volley.get(f)??[]){
   if(e.hit!==Infinity)continue
   if(e.lockUntil>t)continue
   e.pending=true;e.lockUntil=t+.29
   let [X,Y]=e.local(t+.29)
   const upgraded=e.second
   let owner=id===5?1:0
   let [x,y]=hero(owner,t,n)
   if(upgraded){
    let slot=e.j%2
    if(e.kind===14)slot=1
    owner=postCodes[slot]
    ;[x,y]=front[slot]
    if(e.kind===2||e.kind===6)owner=tanks[e.kind===2?3:5][2]
    if(e.kind===2){if(id<2||mobilized(ops,3,t,true)){owner=postCodes[slot]}else [x,y]=tankPos(3,t,d)}
    if(e.kind===6)[x,y]=tankPos(5,t,d)
    if(e.kind===7||e.kind===10){
     let o=passes.findLast(v=>v+9<=t)
     if(o!=null){
      const age=t-o,jet=age>24.4&&age<29.12?1:age>27.3&&age<32?2:age>31&&age<35.7?3:0
      if(jet||age>=9&&age<21.45){
       ;[x,y]=air(age,jet,d);owner=jet?jet===1?2:6:1
      }
     }
    }
    if(e.kind===15){[x,y]=front[2+slot];owner=postCodes[2+slot]}
   }

   fire({source:'counter',k:owner,owner,t,x,y,X,Y,span:.29,band:30,dest:'wave',target:e,upgraded})
  }
  for(let q of active)if(!q.done&&q.landing<=t+1e-8){
   q.done=true
   if(q.dest==='boar'&&boss&&t<boss.hit){
    boss.marks.push(t);boss.weights.push(impact(id,h,q,d.bossArmor));events.push({kind:'shell',k:q.owner,t,x:q.X,y:q.Y})
    if(q.finish)boss.hit=t
   }
   for(let e of live){
    if(e.hit<=t||e.pending&&q.target!==e)continue
    let distance=hypot(e.x-q.X,e.y-q.Y)
    if(distance<=e.size+q.band){
     if(e.kind&&!(q.source==="counter"&&q.target===e)){
      if((e.second&&e.kind===id)||resist(e,q,t)){
       if(!e.blocks.length||t-e.blocks.at(-1)>.23)e.blocks.push(t)
       e.pending=false;continue
      }
     }
     if(!e.kind&&!e.saved&&t<stop-5&&(id===12||id===15||id===13)){
      const medic=raids.find(m=>m.kind===12&&m.start<=t&&t<m.hit&&m.heals.length<8&&hypot(e.x-m.x,e.y-m.y)<168)
      if(medic){medic.heals.push({t,x:e.x,y:e.y});e.saved=true;e.pending=false;continue}
      const shield=raids.find(m=>m.kind===15&&m.start<=t&&t<m.hit&&m.x>e.x&&m.x-e.x<138&&abs(m.y-e.y)<54)
      if(shield&&!q.cost&&t<shield.deadline+.5){e.pending=false;continue}
     }
     if(e.hp>1&&t<soft){e.hp-=q.cost?2:1;if(e.hp>=1){e.dent=t;e.pending=false;(e.dents??=[]).push(t);continue}}
     e.hit=t;events.push({id:e.id,t,x:e.x,y:e.y,kind:'save',e,k:q.owner,distance,range:e.size+q.band})}
   }
  }
  active=active.filter(q=>!q.done)
  for(let e of live)if(e.hit>t&&!e.kind&&e.x>-72&&!e.rim){
   e.rim=true;e.contact=t;impacts.push(t)
  }
  for(let e of raids)if(!e.rim&&e.hit>t&&t>=e.deadline){
   e.contact=t;e.rim=true
   if([1,2,3,9,14].includes(e.kind))impacts.push(t)
  }
  if(t>=stop-.42)continue
  if(t>stop-4.2&&f%9===0){
   const threat=live.find(e=>e.hit===Infinity&&!e.pending)
   if(threat){
    const k=f/9%2, [u,v]=front[k], [X,Y]=threat.local(t+.31),heading=atan2(Y-v,X-u),x=u+111*cos(heading),y=v+111*sin(heading)
    threat.pending=true;threat.lockUntil=t+.31
    fire({source:'post',cost:1,n:f,target:threat,heading:PI+atan2(v-Y,u-X),k,t,x,y,X,Y,span:.31,band:87,wing:1,owner:postCodes[k],dest:'wave'})
   }
  }
  for(let k=0;k<n;k++){
   if(mobilized(ops,k,t))continue
   if(id===15&&k<2&&t>=84)continue
   if((id===5&&k===0&&t>=d.breach&&t<d.deploy+3)||(id===14&&powerOff(d,t)&&k%4===2))continue
   if(k>=n-2&&t<(id===1&&k===0?12:d.deploy))continue
   let cycle=[38,42,51,49,55,52][k%6]+(k>=10?24:0),beat=(f+13*k)%cycle
   if(t<(id>1?2.8:.6)+(k%6)*.14||beat%6||beat>(k<8?24:12)||jam(d,t,k))continue
   let [x,y]=hero(k,t,n),span=k<4?.15:.2,attack=boss&&h>.12&&t<finishing-.21&&((k+floor(h))%4===0||k===0)
   let e=attack?null:choose(x,y,false,span)
   if(!attack&&!e)continue
   let [X,Y]=attack?boss.local(t+span):e.local(t+span)
   if(attack&&phase(id,h+span)===2)[X,Y]=weakSpot(id,h+span,t,[X,Y],k)
   else if(attack){X+=-34+30*cos(t+k);Y+=58*sin(t*3+k)}
   let sc=k>=n-2?1.18:1,v=y+11*sc,angle=PI+atan2(v-Y,x-X)
   fire({source:'guard',target:e||boss,t,k,owner:k,angle,x:x+55*sc*cos(angle),y:v+55*sc*sin(angle),X,Y,span,band:id===1&&t<d.ready?5:15,dest:attack?'boar':'pulse'})
  }
  let final=boss&&f===Math.round(finishing*60)
  let list=plan.get(f)||[]
  if(final)list.push(['post',1,0,true,true])
  for(let [source,k,j,lead,finish] of list){
   let post=source==='post',jet=source==='jet',heli=source==='heli',flying=heli||jet,wing=j%2?1:-1
   let clock=flying?t-passes.findLast(x=>x<t):t
   let [u,v,r]=mount(source,k,clock,d),span=jet?.43:heli?.4:post?(k>3?.69:.45):k>3?.62:.39
   let strike=finish||boss&&h>.2&&t+span<finishing&&(flying||(k+j)%3!==0)
   let e=strike?null:choose(u,v,true,span)
   if(!strike&&!e)continue
   let [X,Y]=strike?boss.local(t+span):e.local(t+span)
   if(strike&&phase(id,h+span)===2)[X,Y]=weakSpot(id,h+span,t,[X,Y],k)
   else if(strike){X+=finish?0:-44+32*cos(k+j*2);Y+=finish?0:61*sin(j+t)}
   let heading=PI+atan2(v-Y,u-X),a=flying?r:heading
   let arm=post?(k<2?111:146):source==='tank'?radius[tanks[k][0]]:jet?54:36
   let lateral=jet?wing*72:heli?wing*76:post&&k>=2||source==='tank'&&tanks[k][0]===1?wing*13:0
   let x=u+arm*cos(a)-lateral*sin(a),y=v+arm*sin(a)+lateral*cos(a)
   fire({source,target:e||boss,t,k,n:j,lead,finish,clock,x,y,X,Y,wing,heading,span,band:52,cost:1,dest:strike?'boar':'wave',cold:jet||post&&k>=4||source==='tank'&&[2,5].includes(k),owner:post?postCodes[k]:flying?(heli?1:k===1?2:6):tanks[k][2]})
  }
 }
 // Shells alone leave the Siren standing. The whistle takes the last third.
 if(boss&&id===15)boss.weights[boss.weights.length-1]=.52*boss.weights.slice(0,-1).reduce((a,b)=>a+b,0)
 if(boss){boss.limit=boss.marks.length;boss.damage=damageTrack(boss.weights);if(!isFinite(boss.hit)||boss.limit<2)throw Error('Boss contact missing '+id)}
 const failure=raids.find(e=>!e.second&&e.contact<d.arrival)?.contact
 if(failure==null)throw Error('No breach before reinforcement '+id)
 return {d,ops,raids,nests,support,intercept,perimeter,failure,impacts,lanes,shots,events,heavy,enemies,batteries,boss,passes,n}
}


