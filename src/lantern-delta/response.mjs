import {c,ink,cream,gold,cos,sin,PI,tau,abs,atan2,hypot,max,min,clamp,ease as E,mix as M,at,end,rect as R,dot as D,oval as O,poly as P,line as L,arc as A,ring as G,grad as gr,glow,screw,flag,spark,star,txt} from './art.mjs'
import {teams} from './levels.mjs'
import {bounds,vitality,loc,pathAt,gateNames,point} from './operations.mjs'
import {hero,tanks,tankPos,outlet,path} from './field/action.mjs'
import {turret} from './field/crew.mjs'
import {zombie} from './actors.mjs'
import {burst} from './field/stage.mjs'
import {damage} from './encounters.mjs'
const red='#ff6848',amber='#ffce6b',blue='#77eaff',green='#79f5bf',metal='#637076'
const center=d=>d.lanes[0]<2?750:548
function travel(from,to,h,q){
 const a=[from[0],from[1]],b=[to[0],to[1]]
 return path(q,[[0,...a],[.24,a[0],a[1]*.11],[.54,h,0],[.8,b[0],b[1]*.81],[1,...b]])
}
export function position(s,u,t){
 const from=u.tank?tankPos(u.k,t,s.d):hero(u.k,t,s.n)
 const p=t<u.arrive?clamp((t-u.leave)/(u.arrive-u.leave)):1-clamp((t-u.recall)/(s.ops.end-u.recall))
 const [x,y]=travel(from,u.pos,center(s.d),p)
 return [x,y,p]
}
export function medicXY(s,t){
 const {unit:u,at:start}=s.ops.casualty,DT=t-start
 const clinic=outlet(s.d,5),p=DT<2.1?1-E(DT,.05,2.1):E(DT,2.8,5.6)
 return travel(u.pos,clinic,center(s.d),p)
}
function cross(x,y,r,color){
 R(x-r,y-.33*r,2*r,.66*r,color,null)
 R(x-.33*r,y-r,.66*r,2*r,color,null)
}
function casualty(art,s,t){
 const {at:start,unit,back}=s.ops.casualty,h=t-start
 if(h<0||t>=back)return
 const [x,y]=medicXY(s,t),[x1,y1]=medicXY(s,t+.04),a=atan2(y1-y,x1-x)
 if(h<5.8){
  at(x,y,a)
  O(0,6,66,37,'#17181b99',null)
  for(let j of [-1,1])for(let k of [-1,1])R(j*36-13,k*30-5,26,10,ink,ink,4)
  R(-56,-29,112,58,'#e7e1c5',ink,9,4)
  R(20,-25,24,50,'#567582',ink,5);L([25,-17,37,-5],'#b4eff3',4)
  for(let j of [-1,1]){
   R(-52,22*j-4,69,8,'#ba4236',null)
   D(10,j*17,7,j<0?red:blue);glow(10,j*17,51,j<0?red:blue,.55+.44*j*sin(28*t))
  }
  cross(-18,0,15,'#e23939');end()
 }
 let p=E(h,7.1,10.8)
 let [X,Y]=h<2.35?unit.pos:h<5.7?[x,y]:travel(outlet(s.d,5),unit.pos,center(s.d),p)
 at(X,Y,-bounds[s.d.lanes[0]][2])
 if(h<7.1){
  O(1,3,36,33,'#29232cbb',ink,2)
  at(0,0,1.32);c.drawImage(...art.bodies[unit.k][1]);end()
  R(-44,-66,88,20,ink,ink,6);R(-41,-63,82*(.16+.84*E(h,5.65,7.1)),14,h<5.9?red:green,null,4)
  cross(0,-87,14,h<5.9?red:green)
 }else {c.drawImage(...art.bodies[unit.k][0]);cross(0,-42,13,green)}
 flag(teams[unit.k],0,42,42);end()
}
function engineer(g,t){
 const h=t-g.fallen,p=pathAt(g,t)
 if(h<0||h>7.2)return
 if(h<1.45)burst(0,0,h,108)
 if(h<6){
  for(let i=0;i<14;i++){
   let u=E(h,0,.6),a=i*2.4
   at(13+49*cos(a)*u,86*sin(a)*u,a+3*u,max(.01,1-p.repair))
   R(-12,-8,24,16,i%3?metal:'#bd7a3f',ink,2);end()
  }
  for(let i=0;i<9;i++){
   let v=(t*1.4+i*.14)%1
   O(14+22*sin(i*5)+v*22,-36-v*106,9+15*v,10+16*v,'#38273370',null)
  }
 }
 for(let j of [-1,1]){
  let x=55+327*(1-E(h,.18,2)+E(h,6.23,7.2)),y=j*(101-85*p.repair)
  at(x,y)
  for(let i of [-1,1])R(-27,17*i-5,54,10,'#42434a',ink,4)
  R(-26,-15,52,30,'#edb840',ink,4,3)
  for(let i=-1;i<=1;i++)L([9*i-4,-9,9*i+3,9],ink,5)
  const arm=-50+sin(t*12)*7
  L([-18,0,-32,-16,arm,1],ink,11);L([-18,0,-32,-16,arm,1],gold,5)
  if(h>=2&&h<6.25){glow(arm,0,50,blue);spark(arm,0,15,cream)
   for(let i=0;i<7;i++){let r=36*((t*4+.29*i)%1);spark(arm+r*cos(i*2.3),r*sin(i*2.3),5,gold)}
  }end()
 }
 if(h>6.25){D(0,0,112+140*(h-6.25),null,'#7effc672',4)}
}
function front(art,g,t){
 if(t<g.start)return
 at(...g.a)
 for(let e of g.waves){
  if(t<e.start)break
  const age=t-e.hit
  if(age>.74)continue
  const [x,y]=loc(e,min(t,e.hit))
  if(age>=0){at(x,y);c.globalAlpha=1-age/.74;O(0,0,23,15,'#49282a8c',null)
   if(age<.2)spark(0,0,21*(1-age/.2),gold)
   end();continue}
  at(x,y);c.globalAlpha=E(t,e.start,e.start+.26)
  if(e.swim)O(0,0,34,22+3*sin(12*t),null,'#8aedffbd',3)
  if(e.air){for(let j of [-1,1]){at(0,0,0,1,j*(1+.28*sin(14*t)));P([-13,8,-34,37,-9,30,4,38,14,10],'#994b92',ink,3);end()}}
  zombie(art,e,t)
  if(e.plated)A(0,0,e.size+3,-1.32,1.32,'#dc9845',6)
  end()
 }
 const down=pathAt(g,t).down
 for(let j of [-1,1]){
  at(0,128*j)
  G(8,34,metal,ink,4);D(0,0,22,ink)
  if(!down){
   R(-54,-7,51,14,'#959883',ink,2);D(0,0,16,'#727963');D(0,0,7,green)
  }else {L([-11,-11,11,11],red,6);L([-11,11,11,-11],red,6)}
  end()
 }
 for(let q of g.shots){
  const u=(t-q.t)/(q.landing-q.t)
  if(u<0)break
  if(u>=1){if(u<2.3&&q.tank)burst(q.x,q.y,t-q.landing,40,true);continue}
  let [a,b]=q.origin,w=max(0,u-.42),l=[M(a,q.x,w),M(b,q.y,w),M(a,q.x,u),M(b,q.y,u)]
  L(l,q.tank?'#4dcaff87':'#f28d4173',q.tank?13:8);L(l,q.tank?blue:cream,q.tank?5:3)
  if(u<.4)star(a-42,b,18,gold,7)
 }
 for(let h of g.wall)if(t>=h.t&&t-h.t<.39)burst(h.x,h.y,t-h.t,35)
 engineer(g,t)
 end()
}
export function flankBattle(s,t,art){
 const o=s.ops
 if(!o||t<o.start||t>=o.end)return
 for(let g of o.gates)front(art,g,t)
 for(let u of o.units){
  if(o.casualty?.unit===u&&t>=o.casualty.at&&t<o.casualty.back||!u.tank&&s.away?.(u.k,t))continue
  let [x,y,p]=position(s,u,t),[a,b]=position(s,u,t+.05)
  const q=u.shots.findLast(v=>v.t<=t),moving=p<.999
  let angle=moving?atan2(b-y,a-x):u.g.a[2]+PI
  const aim=!moving&&q?u.g.a[2]+atan2(q.y-q.origin[1],q.x-q.origin[0]):angle
  const recoil=q?1-E(t,q.t,q.t+.2):0
  if(moving&&p>.03&&u.slot===0){
   at(x,y,angle)
   for(let j=1;j<=3;j++)L([-39-20*j,-11,-27-20*j,0,-39-20*j,11],blue,5)
   end()
  }
  at(x,y)
  if(u.tank){
   const [v,,k]=tanks[u.k]
   at(0,0,angle);c.drawImage(...art.treads[v]);end()
   turret(v,k,aim,recoil,t,bounds[s.d.lanes[0]][2])
  }else{
   O(0,10,29,22,'#20172997',null)
   at(0,10,aim);c.drawImage(...art.gun[u.k%4]);end()
   const turn=bounds[s.d.lanes[0]][2];c.rotate(-turn)
   at(0,0,.03*sin(15*t),cos(aim+turn)>0?1:-1,1);c.drawImage(...art.bodies[u.k][2]);end()
   flag(teams[u.k],0,-42,35)
  }
  end()
 }
 if(o.casualty)casualty(art,s,t)
}
const mixView=(a,b,p)=>a.map((v,i)=>M(v,b[i],p))
function tour(s){
 const {ops:o,d}=s,list=[{at:o.start-.5,view:[center(d),0,.8]}]
 const look=g=>[...point(g.a,g.gate>1?-140:-26,0),1.3]
 if(d.boss&&d.id!==15&&d.id!==12)list.push({at:o.start+1.5,view:null},{at:o.gates[0].fallen-3.6,view:look(o.gates[0])},{at:Math.min(o.end-1,o.gates[0].fallen+7.4),view:null})
 else{
  let last=null
  for(let at=o.start+1.7;at<o.end-2.4;at+=4.1){
   const m=at+2.4,score=[[null,(d.id===15?58:26)+60*damage(s,m)-(last===null&&at>o.start+2?44:0)],...o.gates.map(g=>[g,102-vitality(g,m)+(Math.abs(m-g.fallen)<3?40:0)-(last===g?38:0)])]
   last=score.sort((a,b)=>b[1]-a[1])[0][0]
   list.push({at,view:last&&look(last)})
  }
  list.push({at:o.end-1.3,view:null})
 }
 return list
}
export function wideView(s,t,orig){
 const {ops:o,d}=s
 if(!o||t<o.start-.8||t>o.end+1.8)return orig
 const g=o.gates[0]
 let v=orig
 function focus(target,a,b,r=.95){
  const weight=E(t,a-r,a)*(1-E(t,b,b+r))
  if(weight>0)v=mixView(v,target,weight)
 }
 // Go where the trouble is: one gate at a time, close enough to read a face.
 const list=o.tour??=tour(s),i=list.findLastIndex(q=>q.at<=t)
 if(i>=0){
  const from=i?list[i-1].view??orig:orig,to=list[i].view??orig,p=E(t,list[i].at,list[i].at+1.25)
  v=mixView(from,to,p)
  const far=hypot(from[0]-to[0],from[1]-to[1])
  if(far>600)v[2]*=1-.27*sin(PI*p)
 }
 if(Number.isFinite(g.fallen)){
  let z=t-g.fallen
  if(z>=-2.7&&z<8.1){
   let target=point(g.a,34,0)
   if(o.casualty&&z>2.1)target=mixView(target,medicXY(s,t),E(z,2.1,2.8))
   focus([...target,1.27-.11*E(z,2.45,3.45)],g.fallen-1.35,g.fallen+(o.casualty?6.95:4.3),1.1)
  }
 }
 return v
}
export function opLabel(s,t){
 const o=s.ops
 if(!o||t<o.start||t>=o.end)return null
 const g=o.gates[0],z=t-g.fallen,name=gateNames[g.gate]
 if(z>=0&&z<2)return [name+' GATE BREACHED','REPAIR TEAM EN ROUTE']
 if(o.casualty&&z>=2&&z<7.1)return [z<5.6?'GET '+teams[o.casualty.unit.k]+' TO SAFETY':'FIELD HOSPITAL',z<5.6?'MEDICAL EVACUATION':'TREATMENT IN PROGRESS']
 if(z>=2&&z<6.25)return [name+' GATE  /  '+vitality(g,t)+'%','REBUILDING']
 if(z>=6.25&&z<8.1)return [name+' GATE RESTORED','SENTRIES ONLINE']
 if(o.casualty&&z>=10.8&&z<12.45)return [teams[o.casualty.unit.k]+' BACK ON DUTY',name+' GATE']
 if(t<o.start+4.1)return ['REINFORCE THE '+name+' GATE',o.gates.length+1+' FRONTS   /   RESERVES MOVING']
 return null
}
// Only the gates that are in trouble get a line, under the level card.
export function gateReadout(s,t){
 const o=s.ops
 if(!o||t<o.start||t>=o.end)return
 let y=172
 for(const g of o.gates){
  const v=vitality(g,t)
  if(v>62)continue
  const col=v<36?red:amber
  R(48,y,300,46,'#1b1e25ee',ink,9,3);txt(gateNames[g.gate],64,y+24,30,cream)
  R(160,y+15,108,16,'#3f4544',null,3);R(160,y+15,1.08*v,16,col,null,3);txt(v+'%',338,y+24,27,col,'right')
  y+=52
 }
}
