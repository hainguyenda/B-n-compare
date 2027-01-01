// The five boss levels are lost once. The fort falls, everybody gets out, they come back, rebuild it exactly as it was and ask for a rematch.
// It is an insert: the battle stands still at second `at` while `len` seconds of q play.
import {c,ink,gold,cream,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,arc as A,ring as G,glow,star,spark,flag,txt,seed} from './art.mjs'
import {levels,teams,tankTech,postTech,falls} from './levels.mjs'
import {outlet,path,tankPos,tanks,front,roll} from './field/action.mjs'
import {turret} from './field/crew.mjs'
import {bounds} from './operations.mjs'
import {lotSize} from './compound.mjs'
import {along,ballDown,stretcher,crawlIn,flames,smoke,dizzy,wreckage} from './siege.mjs'
import {burst} from './field/stage.mjs'
import {monster} from './boss.mjs'
import {monster as tusker} from './prism/tusker.mjs'
import {boar} from './prism/action.mjs'
import {shout} from './train.mjs'
import {whereIs} from './talk.mjs'
import {plate,fit} from './ui.mjs'
// Shared beats, in seconds of the insert.
export const LOST=8.6,OUT=11,BACK=13.4,BUILD=16.4,DONE=21.2,ROUND=21.6
const way=p=>p.slice(1).reduce((s,q,i)=>s+hypot(q[0]-p[i][0],q[1]-p[i][1]),0)
export function plan(s){
 const f=falls[s.d.id];if(!f)return null
 const {d,n}=s,X=f.at,Q=f.len,cx=d.lanes[0]>1?548:750,W=2*cx,half=d.lanes[0]>1?750:548,rng=seed(9100+d.id*77)
 const bossAt=d.id===12?boar(X-35).slice(0,2):s.boss.local(X)
 const crew=[],hordes=[],kills=[]
 const spot=k=>whereIs(s,k,X)??[200+40*(k%5),(k%2?1:-1)*(60+12*k)]
 const order=Array.from({length:n},(_,k)=>k).sort((a,b)=>hypot(...spot(a))-hypot(...spot(b)))
 const fallen=order.slice(0,min(8,max(2,floor(n*.34)))),saviors=order.slice(fallen.length,fallen.length*2)
 const homes=levels.filter(b=>b.id<=d.id).map(b=>({id:b.id,p:outlet(d,b.id)})).sort((a,b)=>a.p[0]-b.p[0])
 homes.forEach((b,i)=>{b.ruin=2+5.2*clamp(b.p[0]/W)+.3*(i%3);b.start=BUILD+.25+3*(i/Math.max(1,homes.length-1))*.72;b.done=min(DONE,b.start+2.1)})
 const exitY=i=>((i%5)-2)*36
 for(const [i,k] of order.entries()){
  const a=spot(k),down=fallen.indexOf(k),save=saviors.indexOf(k)
  const hut=[W+205+62*(i%6),(floor(i/6)-min(4,floor((n-1)/6))/2)*66]
  const job=homes[i%homes.length],[w,h]=lotSize(job.id),side=i%4
  const work=[job.p[0]+(side===0?-w-30:side===1?w+30:(i%3-1)*40),job.p[1]+(side===2?-h-30:side===3?h+30:(i%5-2)*18)]
  crew.push({k,a,down,save,hut,job,work,leave:1.2+.14*(i%9)+a[0]/900,i})
 }
 for(const q of crew){
  if(q.down>=0){
   const th=.55+min(2.2,hypot(...q.a)/190)+.12*q.down,far=95+60*rng(),y=clamp((q.a[1]+(q.a[1]<0?-1:1)*40*rng())/half,-.8,.8)*half
   q.th=th;q.lie=[max(60,q.a[0])+far,y]
  }
 }
 for(const q of crew)if(q.save>=0){
  const v=crew.find(o=>o.k===fallen[q.save]);if(!v)continue
  q.v=v;v.by=q
  const go=way([q.a,v.lie]);q.grab=max(v.th+.7,v.th+.25+go/330)
  const ride=[v.lie,[M(v.lie[0],W,.5),v.lie[1]*.35],[W+60,exitY(q.i)],v.hut]
  q.ride=ride;q.gone=min(OUT-.2,q.grab+.3+way(ride)/300)
 }
 // Everyone alive outside comes in, plus the ones that were waiting for this.
 const live=s.enemies.filter(e=>!e.kind&&e.start<=X&&e.hit>X).sort((a,b)=>b.local(X)[0]-a.local(X)[0])
 const first=live.slice(0,110).map(e=>({p:e.local(X),size:e.size,variant:e.variant,phase:e.phase}))
 for(let j=0;j<190;j++)first.push({p:[-380-1000*rng(),(rng()-.5)*430],size:15+8*rng(),variant:floor(rng()*8),phase:rng()*6.28})
 first.forEach((z,j)=>{
  const b=homes[floor(rng()*homes.length)],[w,h]=lotSize(b.id),g=rng()*tau
  const goal=rng()<.72?[b.p[0]+(w+14)*clamp(1.5*cos(g),-1,1),b.p[1]+(h+14)*clamp(1.5*sin(g),-1,1)]:[120+(W-200)*rng(),(rng()-.5)*2*(half-90)]
  const p=[z.p,[-16,clamp(z.p[1],-90,90)],[75,clamp(z.p[1],-120,120)*1.1],goal],v=(z.size>24?235:285)+70*rng()
  const st=.5+max(0,(-z.p[0]-120)/900)+.5*rng(),run=way(p)/v
  const hit=BACK+.35+max(0,W+40-goal[0])/560+.75*rng(),by=crew[floor(rng()*n)].k
  hordes.push({way:p,st,run,goal,b,size:z.size,variant:z.variant,phase:z.phase,hit,by,id:j});kills.push({q:hit,k:by})
 })
 const back=live.slice(0,260).map((e,j)=>({e,to:e.local(X),from:-760-240*rng(),t0:Q-4.6+1.1*rng()}))
 const armor=tanks.map((t,i)=>({i,t,ok:d.id>tankTech[i]||d.id===tankTech[i]&&X>=roll(d,i)+5})).filter(o=>o.ok).map((o,j)=>({...o,a:tankPos(o.i,X,d),flip:j%3===0,hut:[W+330+(j%3)*190,(j%2?1:-1)*(170+70*floor(j/3))],j}))
 return s.fall={...f,cx,W,half,crew,hordes,kills,homes,back,armor,bossAt,dead:bossDamage(s,X)}
}
const bossDamage=(s,t)=>{if(!s.boss)return 0;const i=s.boss.marks.findLastIndex(v=>v<=t)+1;return s.boss.damage[i]}
// The bar after the rematch starts full again.
export const healthAfter=(s,left)=>s.fall&&s.boss?left/(1-s.fall.dead):left
export function crewAt(f,o,q){
 const Q=f.len
 if(q>=BACK){
  // Charge in, pick a building, then back to the old post.
  const t1=BACK+.25+(o.i%7)*.12,t2=t1+way([o.hut,[f.W-40,o.hut[1]*.3],o.work])/620
  if(q<t1)return [...o.hut,'wait']
  if(q<t2)return [...along([o.hut,[f.W-40,o.hut[1]*.3],o.work],(q-t1)/(t2-t1)),'charge']
  if(q<o.job.done+.1)return [...o.work,q>o.job.start-.2?'build':'fight']
  const t3=o.job.done+.1+.05*(o.i%8),u=E(q,t3,min(Q-.3,t3+2.1))
  return [M(o.work[0],o.a[0],u),M(o.work[1],o.a[1],u),u<1?'run':'post']
 }
 if(q>=OUT)return [...o.hut,'wait']
 if(o.down>=0){
  if(q<o.th)return [...o.a,'post']
  const u=E(q,o.th,o.th+.55)
  if(!o.by||q<o.by.grab+.3)return [M(o.a[0],o.lie[0],u),M(o.a[1],o.lie[1],u),q<o.th+.55?'fly':'down']
  const r=(q-o.by.grab-.3)/(o.by.gone-o.by.grab-.3)
  return [...along(o.by.ride,r),r<1?'carried':'wait']
 }
 if(o.v){
  const t0=o.v.th+.25
  if(q<t0)return [...o.a,'post']
  if(q<o.grab)return [...along([o.a,o.v.lie],(q-t0)/(o.grab-t0)),'run']
  if(q<o.gone){const r=(q-o.grab-.3)/(o.gone-o.grab-.3),p=along(o.ride,r),w=along(o.ride,r+.02),n=hypot(w[0]-p[0],w[1]-p[1])||1;return [p[0]+58*(w[0]-p[0])/n,p[1]+58*(w[1]-p[1])/n,'pull']}
  return [...o.hut,'wait']
 }
 const t0=o.leave,p=[o.a,[M(o.a[0],f.W,.4),o.a[1]*.55],[f.W+50,o.hut[1]*.3],o.hut],t1=min(OUT-.2,t0+way(p)/255)
 if(q<t0)return [...o.a,'post']
 return [...along(p,(q-t0)/(t1-t0)),q<t1?'run':'wait']
}
export const fallSpot=(s,k,q)=>{const o=s.fall.crew.find(o=>o.k===k);return o?crewAt(s.fall,o,q).slice(0,2):null}
export function bossSpot(f,id,q){
 const [x,y]=f.bossAt,cx=f.cx,Q=f.len
 const inside={3:[[0,x,y],[.9,x-120,y],[1.5,60,0],[3.1,f.W*.52,0],[4.4,f.W*.86,20],[5.6,f.W*.72,-40],[8,cx,0],[12,cx,0]],
  6:[[0,x,y],[1.5,40,0],[3.4,cx*.72,-170],[5.2,cx*1.1,150],[7.6,cx,0],[12,cx,0]],
  9:[[0,x,y],[1.7,-40,0],[3.6,cx*.55,0],[5.6,cx*.9,70],[7.6,cx,0],[12,cx,0]],
  12:[[0,x,y],[.9,x-90,y],[1.9,40,0],[3.4,cx*.6,0],[5.4,cx*1.1,-50],[7.6,cx,0],[12,cx,0]],
  15:[[0,x,y],[1.5,x-60,y],[2.3,20,0],[4.4,cx*.55,40],[7.4,cx,0],[12,cx,0]]}[id]
 if(q<OUT)return path(q,inside)
 if(q<ROUND-1)return null
 return path(q,[[ROUND-1,-1350,y*.3],[Q-.9,x-40,y],[Q,x,y]])
}
export function ruinState(f){
 const q=f.q
 return {
  lot:id=>{const b=f.homes.find(b=>b.id===id);if(!b)return 1;return q<b.ruin?1:q<b.start?0:clamp((q-b.start)/(b.done-b.start))},
  wall:k=>{const r=1.6+((k*37)%53)/12;if((k*7)%5>2)return 1;return q<r?1:E(q,BUILD+((k*13)%40)/16,BUILD+.5+((k*13)%40)/16)},
  gate:q<1.35?1:E(q,BUILD+1.2,BUILD+2.4),
  dark:f.id===15?E(q,1,3)*(1-E(q,17,20.5)):E(q,5,9)*.45*(1-E(q,13,15))
 }
}
function rubble(b,T,hot){
 const [w,h]=lotSize(b.id)
 at(b.p[0],b.p[1],-b.turn)
 O(0,0,w*1.05,h*1.05,'#1d1519c0',null)
 for(let i=0;i<22;i++){const a=i*2.39,r=(.2+.75*((i*37%19)/19));at(w*r*cos(a),h*r*sin(a),a);R(-15-i%3*5,-8,30+i%3*10,16,['#8c8978','#6a5d52','#a5623c','#4d5359'][i%4],ink,2,3);end()}
 for(let i=0;i<4;i++)L([-w*.7+i*w*.45,-h*.5,-w*.45+i*w*.45,h*.45],'#3b2c22',7)
 smoke(-w*.2,-h*.2,T+b.id,1.1);smoke(w*.35,h*.1,T+b.id*2,.9);if(hot>0){flames(-w*.3,h*.2,46,T,hot);flames(w*.32,-h*.1,36,T+1,hot*.8)}
 end()
}
export function fallGround(art,s,q,T){
 // Called in gate coordinates, over the compound.
 const f=s.fall,d=s.d,turn=bounds[d.lanes[0]][2],hot=1-E(q,BACK,BUILD+1)
 for(const b of f.homes){b.turn=turn;if(q>=b.ruin&&q<b.start+.3)rubble(b,T,hot)
  const u=q-b.ruin;if(u>=0&&u<1.3)burst(b.p[0],b.p[1],u,130+lotSize(b.id)[0]*.5)}
 wreckage(T,q<1.35?0:1-E(q,BUILD+1,BUILD+2))
 // Gun posts go down with the gate.
 for(let k=0;k<6;k++){
  if(!(d.id>postTech[k]||d.id===postTech[k]))continue
  const [x,y]=front[k],r=1.5+.5*k
  if(q<r||q>BUILD+2.2+k*.2)continue
  at(x,y,.5*sin(k*5));G(8,46,'#4c4140',ink,4);R(-54,-7,64,14,'#736558',ink,3);L([-12,-12,12,12],'#ff7951',6);L([12,-12,-12,12],'#ff7951',6);end();smoke(x,y,T+k,.7)
  const u=q-r;if(u<1.2)burst(x,y,u,110)
 }
 if(f.id===9){
  // Level 9 loses to the water as much as to the crab.
  const w=E(q,2,6.5)*(1-E(q,BUILD,BUILD+3.6))
  if(w>.01){at(0,0);c.globalAlpha*=w;R(-5,-f.half,f.W+10,f.half*2,'#1f7fae9e',null)
   for(let i=0;i<70;i++){const x=(i*173+T*46)%f.W,y=-f.half+((i*97)%(2*f.half));L([x,y,x+22,y-5,x+44,y],'#d1ffff70',3)}end()}
 }
}
export function fallHorde(art,s,q,T){
 const f=s.fall
 for(const z of f.hordes){
  const age=q-z.hit
  if(age>5)continue
  const u=(q-z.st)/z.run,p=along(z.way,u),x=p[0]+5*sin(T*7+z.phase),y=p[1]+5*cos(T*6+z.phase)
  if(age>=0){at(z.goal[0],z.goal[1],z.phase);c.globalAlpha*=.9*(1-E(age,2,5));c.drawImage(...art.stain[z.id%6]);end();if(age<.34){at(z.goal[0],z.goal[1]-60*age);c.globalAlpha*=1-age/.34;crawlIn(art,z,0,0,z.phase+age*14,T);star(0,0,18,cream,7);end()}continue}
  const w=along(z.way,u+.03),a=u<1?atan2(w[1]-p[1],w[0]-p[0]):atan2(z.b.p[1]-y,z.b.p[0]-x)+.3*sin(T*8+z.phase)
  crawlIn(art,z,x,y,a,T)
 }
 // The next crowd walks up for the rematch and stops exactly where the last one stood.
 for(const b of f.back){if(q<b.t0)continue
  const u=E(q,b.t0,f.len-.12),x=M(b.to[0]+b.from,b.to[0],u)
  at(0,0);c.globalAlpha*=E(q,b.t0,b.t0+.3);crawlIn(art,b.e,x,b.to[1],0,T);end()}
}
export function fallTanks(art,s,q,T){
 const f=s.fall,turn=bounds[s.d.lanes[0]][2]
 for(const o of f.armor){
  const [v,,k]=o.t,hit=2.2+o.a[0]/260
  let x,y,a=PI,sp=0
  if(o.flip){
   const fixed=E(q,BUILD+1.4+.3*o.j,BUILD+2+.3*o.j);[x,y]=[o.a[0]+70*E(q,hit,hit+.6),o.a[1]+(o.a[1]<0?-44:44)*E(q,hit,hit+.6)]
   sp=(q<hit?0:2.5*E(q,hit,hit+.6))*(1-fixed);const u=E(q,BUILD+2.4+.3*o.j,f.len-.6);x=M(x,o.a[0],u);y=M(y,o.a[1],u)
   if(q>hit&&fixed<1){smoke(x,y,T+o.j,1);if(q<BACK+2)flames(x+20,y,30,T,.8)}
   const w=q-hit;if(w>0&&w<1.2)burst(x,y,w,120)
  }else{
   const p=[o.a,[f.W+40,o.a[1]*.3],o.hut],t0=1+.35*o.j,out=(q-t0)/min(9,way(p)/250),ret=(q-BACK-.4-.2*o.j)/3.4
   if(q<BACK+.4+.2*o.j){const r=along(p,out),z=along(p,out+.02);[x,y]=r;if(out>0&&out<1)a=atan2(z[1]-r[1],z[0]-r[0])}
   else{const r=along([...p].reverse(),ret),z=along([...p].reverse(),ret+.02);[x,y]=r;if(ret<1)a=atan2(z[1]-r[1],z[0]-r[0])}
  }
  at(x,y,sp);O(8,9,90,51,'#20162291',null);at(0,0,a);c.drawImage(...art.treads[v]);end();turret(v,k,a===PI||q>BACK?PI:PI+.2*sin(T+o.j),0,T,turn+sp);end()
 }
}
export function fallBoss(art,s,q,T){
 const f=s.fall,p=bossSpot(f,s.d.id,q);if(!p)return
 const [x,y]=p,stomp=abs(sin(T*5))*3
 if(s.d.id===12){const [a,b]=boar(f.at-35);at(x-a,y-b+stomp);tusker(f.at-35+.0001*q,art,[]);end()}
 else monster({...s,boss:{...s.boss,local:()=>[x,y+stomp]}},f.at,{hits:s.boss.marks.findLastIndex(v=>v<=f.at)+1},T)
 for(const t of [1.5,2.6,3.8,5,6.3,7.5]){const u=q-t;if(u>0&&u<1.1){const [a,b]=bossSpot(f,s.d.id,t);burst(a+60,b+((t*10)%2?50:-50),u,120)}}
 if(q>6.6&&q<OUT)for(let i=0;i<4;i++)A(x,y,170+((T*150+i*70)%280),-.9,.9,'#ffdd8a55',6)
}
export function fallCrew(art,s,q,T){
 const f=s.fall,turn=bounds[s.d.lanes[0]][2],list=f.crew
 for(const o of list){
  const [x,y,m]=crewAt(f,o,q),[x2]=crewAt(f,o,q+.05),k=o.k
  if(m==='carried'){const [a,b]=crewAt(f,o,q+.08);stretcher(art,k,x,y,atan2(b-y,a-x),T,turn);at(x,y,-turn);flag(teams[k],0,42,32);end();continue}
  if(m==='down'||m==='fly'){const u=clamp((q-o.th)/.55);ballDown(art,k,x,y-(m==='fly'?90*sin(PI*u):0),T,turn,m==='fly'?6.28*u*(o.i%2?1:-1):0);at(x,y,-turn);flag(teams[k],0,42,32);end();if(m==='fly'&&u<.4)burst(o.a[0],o.a[1],q-o.th,70);continue}
  const move=abs(x2-x)>.3,hop=move?abs(sin(T*13+k))*7:abs(sin(T*3+k))*2
  // Shots while backing away and while charging.
  if((m==='run'&&q<OUT||m==='charge'||m==='fight'||m==='pull'&&0)&&(T*3.1+k*.37)%1<.3){
   const z=f.hordes[(k*13+floor(T*3.1)*7)%f.hordes.length],p=along(z.way,(q-z.st)/z.run)
   if(q<z.hit&&hypot(p[0]-x,p[1]-y)<620){const u=((T*3.1+k*.37)%1)/.3,w=max(0,u-.4);L([M(x,p[0],w),M(y,p[1],w),M(x,p[0],u),M(y,p[1],u)],'#f28d4188',7);L([M(x,p[0],w),M(y,p[1],w),M(x,p[0],u),M(y,p[1],u)],cream,3);if(u<.35)star(x,y-4,16,gold,7)}
  }
  at(x,y-hop,-turn);O(0,16+hop,28,11,'#22152388',null)
  const dir=(x2-x)*cos(turn)>=0===move?1:-1
  at(0,0,(move?.08:.03)*sin(T*12+k),dir*1.15,1.15);c.drawImage(...art.bodies[k][sin(T*2+k)>.99?1:0]);end()
  if(m==='wait'||q>=BACK&&q<DONE)if(o.down>=0||k%3===0){R(-19,-25,36,10,'#fff1d3',ink,3,2);R(-4,-26,7,11,'#d8402f',null)}
  if(m==='build'){at(dir*26,4,dir*(.84*sin(T*14+k)-.24));R(dir>0?0:-35,-4,35,8,'#ae6934',ink,3);R(dir>0?28:-41,-15,13,30,'#98a8aa',ink,3);end();if(sin(T*14+k)>.5)for(let j=0;j<3;j++)spark(dir*(42+10*j),12*sin(j*3+T*9),7,gold)}
  flag(teams[k],0,-46,33)
  if(m==='pull'&&q<o.grab+1.4)tag('HOLD ON!','#33566a');end()
 }
}
function tag(str,col){const w=str.length*13+22;at(0,-78);R(-w/2,-15,w,30,col,ink,7,3);txt(str,0,1,23,cream,'center');end()}
export function fallCam(s,q,start,stop){
 const f=s.fall,cx=f.cx,W=f.W,tight=f.half>cx?1.12:1.22
 if(q>=OUT&&q<BACK){const n=f.crew.length,z=n<9?2.3:n<17?1.95:1.6;return [W+205+31*(min(6,n)-1),-10,z*M(.94,1.04,E(q,OUT,BACK))]}
 const v=f.crew.filter(o=>o.v).sort((a,b)=>a.grab-b.grab)[0],follow=v?crewAt(f,v,clamp(q,v.grab,v.gone)):[cx,0]
 if(q<OUT){
  const keys=[[0,...start],[1.1,40,0,1.5],[2.6,190,0,1.35],[3.5,min(follow[0],W*.7),follow[1]*.7,1.55],[5.6,min(follow[0],W*.85),follow[1]*.7,1.5],[7.1,cx*.9,0,1.2],[8.7,cx,0,.9],[OUT,cx,0,.84]]
  const r=path(q,keys),j=[1.5,2.6,3.8,5].reduce((a,t)=>a+(q>=t?15*Math.exp(-5*(q-t)):0),0)
  return [r[0]+j*sin(q*113),r[1]+j*cos(q*89),r[2]]
 }
 return path(q,[[BACK,W-30,0,1.25],[BACK+1.6,W-260,0,1.15],[BUILD,cx*1.1,0,1],[BUILD+1.6,cx*.95,0,tight],[DONE-.6,cx*.6,0,tight],[ROUND+.9,-60,0,1.15],[f.len,...stop]])
}
export function fallTitle(s,q){
 const u=q-LOST
 if(u>0&&q<OUT+.1){
  const k=E(u,0,.16),a=1-E(q,OUT-.12,OUT+.05)
  at(0,0);c.globalAlpha=.5*a*k;R(0,0,1920,1080,'#2a0508',null);end()
  at(0,0);c.globalAlpha=a*k;shout('OUTPOST LOST',960+5*sin(q*50)*(1-E(u,.2,.7)),470,210,'#ff5a3d',-.02,1+.8*(1-k));shout(s.d.name.toUpperCase()+'  WINS  ROUND  1',960,630,64,cream);end()
 }
 const v=q-ROUND-.3
 if(v>0&&v<1.9){const k=E(v,0,.16);at(0,0);c.globalAlpha=k*(1-E(v,1.6,1.9));shout('ROUND 2',960,430,230,gold,-.03,1+.8*(1-k));end()}
}
export function fallNotes(q){
 return [[1.45,'THE GATE IS GONE',''],[4.4,'EVERYBODY OUT!','LEAVE NOBODY BEHIND'],[BACK+.1,'TAKE IT BACK',''],[BUILD+.1,'REBUILD EVERYTHING','EXACTLY AS IT WAS']].findLast(n=>n[0]<=q)
}
