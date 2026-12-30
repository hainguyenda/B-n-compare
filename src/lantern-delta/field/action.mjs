import {seed,cos,sin,PI,abs,min,max,floor,hypot,atan2,ease as E,mix as M,clamp} from '../art.mjs'
import {teams} from '../levels.mjs'
export const path=(t,keys)=>{
 let i=max(0,keys.findLastIndex(q=>t>=q[0])),a=keys[i],b=keys[min(keys.length-1,i+1)],p=a===b?0:E(t,a[0],b[0])
 return a.slice(1).map((v,j)=>M(v,b[j+1],p))
}
export const hit=1e6,smash=1e6,bounce=1e6,armed=()=>true,boar=()=>[0,0]
export const tanks=[[0,-147,6],[1,155,4],[2,-53,7],[3,50,2],[0,304,9],[2,-303,10],[3,419,11],[1,-419,12]]
export const front=[[-8,-184],[-8,184],[3,-340],[3,340],[984,-169],[984,169]]
export const postCodes=[1,0,7,6,5,2]
export const radius=[113,95,104,89]
export function tankPos(i,t){
 let [kind,y,k]=tanks[i],x=[365,376,553,560,741,707,924,257][i]
 let m=E(t,7+i*.58,14+i*.43),push=E(t,24,28)*(1-E(t,33,37))+.75*E(t,41,47)*(1-E(t,50,54))
 return [x+1070*(1-m)+32*sin(.49*t+i)-push*(i<4?133:51),y+10*sin(.78*t+i)]
}
export function air(t,i){
 if(i===0)return path(t,[[0,1600,-418,2.9],[13.9,1065,-407,2.86],[15.86,523,-240,2.77],[17.16,337,-216,2.58],[18.47,221,-128,2.77],[20.47,-492,-326,3.44],[21.5,-1610,-350,3.33]])
 let u=t-(i===3?33:26.4)-(i===2?.27:0)
 return [1260-u*945,(i===3?-1:1)*(-335+u*278)+(i===2?218:0),PI+(i===3?.285:-.285)]
}
export function mount(source,k,t){return source==='tank'?tankPos(k,t):source==='post'?front[k]:air(t,k)}
export const pos=(e,t)=>e.local(t)
export function hero(k,t,n){
 const j=(n-1-k)>>1,side=k%2?1:-1
 let y=[79,242,302,362,430,35,191,263,328,405,457,16,118,219,424][j],x=[84,58,125,174,98,173,215,247,255,314,373,301,508,533,526][j]
 let dash=E(t,17+j*.19,21+j*.24)*(1-E(t,25,29))+E(t,36,40)*(1-E(t,44,47))
 return [x+14*sin(2*t+.7*k)+24*cos(.74*t+k)-dash*(j<2?94:36)+168*(1-E(t,6,11)),side*(y+11*sin(t*2.2+k)+9*cos(k+t*.5))]
}
export function threat(d,h){
 let l=d.len-7-d.bossAt,a=h/l
 switch(d.id){
 case 3:return path(h,[[0,-1000,68],[6,-406,0],[8,-500,0],[10,-126,-4],[14,-295,31],[18,-414,87],[21,-91,82],[24,-165,82],[28,-431,0],[31,-178,0],[l,-371,0]])
 case 6:return [-810+543*E(h,0,19)+77*sin(h*.55),179*sin(h*.34)*E(h,0,6)]
 case 9:return [-575+193*E(h,0,12)+151*sin(.42*h),131*cos(.35*h)]
 case 15:return [-946+526*E(h,0,9)+113*sin(h*.31)+93*E(a,.65,.95),145*sin(.29*h)*sin(a*PI)]
 }
 return [-400,0]
}
export const jam=(d,t,k)=>d.id===15&&[9,22,35].some((x,i)=>t-d.bossAt>=x&&t-d.bossAt<x+4.6&&k%3===i)||d.id===9&&t>=42&&t<48&&k%2===1||d.id===3&&t>=51&&t<56&&k===0
export const windowEnd=d=>d.id===12?34.85:d.len-6.2
export function choreograph(d,base){
 const {id,len}=d,n=id*2,rng=seed(base+id*451),stop=windowEnd(d)
 const lanes=Array.from({length:n},()=>[]),enemies=[],shots=[],events=[],heavy=[],batteries={},start=d.bossAt
 let boss=d.boss&&id!==12?{start,hit:Infinity,marks:[],local:t=>threat(d,t-start),lane:0,limit:0}:null
 let count=0
 function spawn(st,x,v,r,special=false){
  let e={id:count++,lane:0,start:st,phase:rng()*6.28,hit:Infinity,variant:special?7:floor(rng()*8),size:(special?20:13)+rng()*6,runner:r<8}
  const amp=12+rng()*18
  e.local=t=>{
   let p=clamp((t-st)/r),a=x*(1-p),b=v*(1-.43*p**3)+amp*sin(e.phase+p*9)*E(p,0,.14)
   if(id===8||id===9||id===14)b*=.19+.81*E(abs(a+239),69,238)
   if(id===4)b+=58*sin(p*7+e.phase)
   if(id===7)b*=.68+.32*cos(9*p)
   return [a,b]
  }
  enemies.push(e)
 }
 let waves=3+id%4,maxStart=stop-8
 let quantity=floor((maxStart+8)*(18+.63*id))
 for(let j=0;j<quantity;j++){
  let p=j/quantity,st=-6+(maxStart+6)*(p-.43*sin(p*waves*PI*2)/(2*PI*waves)),fast=j%[21,19,16,8,23,17,11,14,15,8,18,17,6,14,9][id-1]===0
  let flank=(j%2?1:-1)*(25+410*rng())
  if(id===2||id===11)flank*=.58
  if(id===5)flank*=.68+.31*sin(st*.3)
  spawn(st,-1040-210*rng(),flank,(fast?6:11)+rng()*4,j%17===1)
 }
 if(id===6)for(let h of [7,15,23,31,37])for(let i=0;i<24;i++){
  let [x,y]=threat(d,h);spawn(start+h+i*.037,x+42,y+sin(i*2.4)*109,3.6+2*rng(),true)}
 if(id===15)for(let h of [10,23,36])for(let i=0;i<33;i++)spawn(start+h+i*.035,-470+60*sin(i),295*cos(i*1.2),5.1,true)
 enemies.sort((a,b)=>a.start-b.start)
 let live=[],cursor=0,active=[],plan=new Map()
 function queue(s,k,t,j,lead){
  let f=Math.round(t*60)
  if(s==="post"&&d.id===3&&k===1&&t>=51&&t<56)return
  if(t>stop-.92||t<0||jam(d,t,k))return
  if(!plan.has(f))plan.set(f,[])
  plan.get(f).push([s,k,j,lead])}
 for(let k=0;k<8;k++)if(tanks[k][2]<n){
  let j=0
  for(let t=9+.19*k;t<stop;t+=1.21+.15*(k%4)+.27*rng())queue('tank',k,t,j++,j%3===0)
  for(let t of [16,25,38,stop-4.6,stop-2.85])queue('tank',k,t+k*.132,j++,true)}
 for(let k=0;k<6;k++)if(postCodes[k]<n&&(k<4||id>=4)){
  let j=0
  for(let t=8+k*.37;t<stop;t+=1.38+.18*(k%3)+rng()*.41)queue('post',k,t,j++,j%3===1)
 }
 const fly=id>=4,passes=fly?[0, ...(stop>60?[stop-22]:[])]:[]
 for(let offset of passes){
  for(let j=0;j<15;j++)queue('heli',0,offset+15.5+.255*j,j,true)
  if(id>=5)for(let i=1;i<=3;i++)for(let j=0;j<4;j++)queue('jet',i,offset+[0,27.04,27.37,33.74][i]+.155*j,j,true)}
 function fire(q){
  q.landing=q.t+q.span
  shots.push(q);active.push(q)
  if(q.cost){heavy.push(q);(batteries[q.source+q.k]??=[]).push(q)}
  if(q.source==='guard')lanes[q.k].push(q)
 }
 function choose(y,far){
  let best=Infinity,e=null
  for(let a of live){
   if(a.hit!==Infinity||a.pending||a.x<-(far?556:212))continue
   let w=abs(a.y-y)*.74+abs(a.x+(far?382:58))+.2*abs(a.y)
   if(w<best){e=a;best=w}
  }
  if(e)e.pending=true
  return e
 }
 let finishing=stop-1.45
 for(let f=0;f<=Math.ceil(stop*60);f++){
  let t=f/60,h=t-start
  while(cursor<enemies.length&&enemies[cursor].start<=t)live.push(enemies[cursor++])
  live=live.filter(e=>e.hit>t)
  for(let e of live)[e.x,e.y]=e.local(t)
  for(let q of active)if(!q.done&&q.landing<=t+1e-8){
   q.done=true
   if(q.dest==='boar'&&boss&&t<boss.hit){
    boss.marks.push(t);events.push({kind:'shell',k:q.owner,t,x:q.X,y:q.Y})
    if(q.finish)boss.hit=t
   }
   for(let e of live){
    if(e.hit<=t)continue
    let distance=hypot(e.x-q.X,e.y-q.Y)
    if(distance<=e.size+q.band){
     e.hit=t;events.push({id:e.id,t,x:e.x,y:e.y,kind:'save',e,k:q.owner,distance,range:e.size+q.band})}
   }
  }
  active=active.filter(q=>!q.done)
  for(let e of live)if(e.hit>t&&e.x>-28&&!e.rim){
   e.rim=true;let [X,Y]=e.local(t+.067)
   fire({source:'rim',k:0,t,x:0,y:e.y,X,Y,span:.067,band:45,owner:e.y>0?0:1})}
  if(t>=stop-.42)continue
  for(let k=0;k<n;k++){
   if(k>=n-2&&t<10.4)continue
   let cycle=[38,42,51,49,55,52][k%6]+(k>=10?24:0),beat=(f+13*k)%cycle
   if(t<8.8+(k%6)*.14||beat%6||beat>(k<8?24:12)||jam(d,t,k))continue
   let [x,y]=hero(k,t,n),span=k<4?.15:.2,attack=boss&&h>.12&&t<finishing-.21&&((k+floor(h))%4===0||k===0)
   let e=attack?null:choose(y,false)
   let [X,Y]=attack?boss.local(t+span):e?e.local(t+span):[-221+102*sin(3*t+k),y*.78+86*sin(4*t+k)]
   if(attack){X+=60+45*cos(t+k);Y+=58*sin(t*3+k)}
   let sc=k>=n-2?1.18:1,v=y+11*sc,angle=PI+atan2(v-Y,max(45,x-X))
   fire({source:'guard',t,k,owner:k,angle,x:x+55*sc*cos(angle),y:v+55*sc*sin(angle),X,Y,span,band:7,dest:attack?'boar':'pulse'})
  }
  let final=boss&&f===Math.round(finishing*60)
  let list=plan.get(f)||[]
  if(final)list.push(['post',1,0,true,true])
  for(let [source,k,j,lead,finish] of list){
   let post=source==='post',jet=source==='jet',heli=source==='heli',flying=heli||jet,wing=j%2?1:-1
   let clock=flying?t-passes.findLast(x=>x<t):t
   let [u,v,r]=mount(source,k,clock),span=jet?.43:heli?.4:post?(k>3?.69:.45):k>3?.62:.39
   let strike=finish||boss&&h>.2&&t+span<finishing&&(flying||(k+j)%3!==0)
   let e=strike?null:choose(v,true),[X,Y]=strike?boss.local(t+span):e?e.local(t+span):[-317+sin(t*13)*134,259*sin(t)]
   if(strike){X+=finish?0:35*cos(k+j*2);Y+=finish?0:61*sin(j+t)}
   let heading=PI+atan2(v-Y,max(1,u-X)),a=flying?r:heading
   let arm=post?(k<2?111:146):source==='tank'?radius[tanks[k][0]]:jet?54:36
   let lateral=jet?wing*72:heli?wing*76:post&&k>=2||source==='tank'&&tanks[k][0]===1?wing*13:0
   let x=u+arm*cos(a)-lateral*sin(a),y=v+arm*sin(a)+lateral*cos(a)
   fire({source,t,k,n:j,lead,finish,clock,x,y,X,Y,wing,heading,span,band:38,cost:1,dest:strike?'boar':'wave',cold:jet||post&&k>=4||source==='tank'&&[2,5].includes(k),owner:post?postCodes[k]:flying?(heli?1:k===1?2:6):tanks[k][2]})
  }
 }
 if(boss){boss.limit=boss.marks.length;if(!isFinite(boss.hit)||boss.limit<2)throw Error('Boss contact missing '+id)}
 return {d,lanes,shots,events,heavy,enemies,batteries,boss,passes,n}
}

