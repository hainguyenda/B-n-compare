// Breaches: the gate gives way, the dead run indoors, and somebody is always being carried to a bed.
// Built once from the finished battle, so it never changes who wins a level.
import {c,ink,gold,cream,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,arc as A,glow,star,spark,flag,txt,seed} from './art.mjs'
import {levels,teams} from './levels.mjs'
import {hero,outlet,path} from './field/action.mjs'
import {mobilized,point} from './operations.mjs'
import {position} from './response.mjs'
import {lotSize} from './compound.mjs'
import {burst} from './field/stage.mjs'
import {bounds} from './operations.mjs'
const red='#e8412f',mint='#7dffb0'
// Main gate breaches after the opening one: [from, to] in level seconds.
const extra={1:[[37,46.5]],2:[[25.5,35.5],[37,47.5]],3:[[23.4,31.5]],5:[[22.4,29.2]],6:[[24,32.5]],8:[[24.6,30.5]],9:[[23.5,31.5]],13:[[24.6,30.6]],14:[[24,30.5]],15:[[27,31]]}
const wayTime=(p,v)=>{let s=0;for(let i=1;i<p.length;i++)s+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s/v}
export function along(p,u){
 if(u<=0)return p[0];if(u>=1)return p.at(-1)
 const len=p.slice(1).map((q,i)=>hypot(q[0]-p[i][0],q[1]-p[i][1])),all=len.reduce((a,b)=>a+b,0)
 let s=u*all,i=0;while(i<len.length-1&&s>len[i])s-=len[i++]
 const f=len[i]?s/len[i]:0;return [M(p[i][0],p[i+1][0],f),M(p[i][1],p[i+1][1],f)]
}
function build(s){
 const {d,n,ops:o}=s,rng=seed(7001+d.id*331),list=[]
 const close=d.id===12?13.2:d.ready+.6
 list.push({at:max(s.failure,d.breach),to:close,first:true,a:null,gate:d.lanes[0]})
 for(const [at,to] of extra[d.id]??[])list.push({at,to,a:null,gate:d.lanes[0]})
 for(const g of o?.gates??[])if(Number.isFinite(g.fallen))list.push({at:g.fallen+.1,to:min(g.restored+3.6,o.end-.4),a:g.a,gate:g.gate,side:g})
 list.sort((a,b)=>a.at-b.at)
 const zombies=[],patients=[],wounds=[],shots=[],busy=[]
 const taken=(k,a,b)=>busy.some(q=>q.k===k&&q.a<b&&q.b>a)
 const bed=outlet(d,d.id>5?5:1),door=[bed[0],bed[1]+(bed[1]>0?-1:1)*92]
 let id=1e6
 for(const w of list){
  const P0=(u,v)=>w.a?point(w.a,u,v):[u,v],mouth=P0(0,0)
  const homes=levels.filter(b=>b.id<d.id||b.id===d.id&&d.id===1).map(b=>({id:b.id,p:outlet(d,b.id)})).sort((a,b)=>hypot(a.p[0]-mouth[0],a.p[1]-mouth[1])-hypot(b.p[0]-mouth[0],b.p[1]-mouth[1])).slice(0,3)
  // Who is around: the line at this gate, minus builders, squads elsewhere and anyone already on a stretcher.
  const clear=k=>!(d.id===5&&k===0&&w.at<d.deploy+4)&&!(d.id===15&&k<2&&w.to>82)&&!taken(k,w.at-1,w.to+5)
  const local=w.side?o.units.filter(u=>!u.tank&&u.g===w.side&&o.casualty?.unit!==u).map(u=>u.k).filter(clear)
   :Array.from({length:n},(_,k)=>k).filter(k=>clear(k)&&!(k>=n-2&&w.at<d.deploy+1.5)&&!(o&&mobilized(o,k,w.at))&&!(o&&mobilized(o,k,w.to+4)))
  const where=(k,t)=>{if(w.side){const u=o.units.find(u=>!u.tank&&u.k===k);if(u&&t>=o.start&&t<o.end)return position(s,u,t).slice(0,2)}return hero(k,t,n)}
  const order=[...local].sort((a,b)=>hypot(where(a,w.at)[0]-mouth[0],where(a,w.at)[1]-mouth[1])-hypot(where(b,w.at)[0]-mouth[0],where(b,w.at)[1]-mouth[1]))
  const hurt=w.first&&d.id===1?0:w.side?min(d.id<5?1:max(1,local.length-1),2):d.id===1?1:min(d.id<4?1:3,floor(order.length/3)||1)
  const wheels=w.side&&d.id>=5
  const down=order.slice(0,hurt),helpers=wheels?[]:order.slice(hurt,hurt*2)
  down.forEach((k,i)=>{
   const th=w.at+1.15+i*1.5,a=where(k,th),back=P0(95+34*i,(i%2?1:-1)*(44+30*i))
   const lie=[M(a[0],back[0],.72),M(a[1],back[1],.72)],h=helpers[i]
   const from=wheels?door:h==null?null:where(h,th+.25)
   if(!from)return
   const mid=[(lie[0]+door[0])/2,lie[1]*.35+door[1]*.2]
   const go=wheels?[door,mid,lie]:[from,lie],tc=th+.75+min(2.2,wayTime(go,wheels?620:360)),ride=[lie,mid,door]
   const td=tc+.35+min(4.2,wayTime(ride,wheels?420:255)),th2=td+1.9,home=where(k,th2+1.8),tr=min(d.len-6.3,th2+max(.8,wayTime([door,mid,home],430)))
   patients.push({k,h,th,a,lie,tc,td,heal:th2,tr,ride,go,mid,door,wheels,w,hb:h==null?0:min(d.len-6.3,td+.3+wayTime([door,where(h,td+2)],400)),home:t=>where(k,t),helper:h==null?null:t=>where(h,t)})
   busy.push({k,a:th,b:tr});if(h!=null)busy.push({k:h,a:th+.25,b:min(d.len-6.3,td+.3+wayTime([door,where(h,td+2)],400))})
  })
  // The crowd that gets in.
  const count=w.first&&d.id===1?7:d.id===1?16:min(64,(w.first?18:26)+d.id*2.4)|0
  const span=w.to-w.at,stay=min(5.4,span*.5)
  for(let j=0;j<count;j++){
   const st=w.at-1.35+j*(span*.5/count)+rng()*.18,b=homes[floor(rng()*homes.length)],big=j%9===4
   const [sw,sh]=lotSize(b.id),ang=rng()*tau,role=rng()
   const goal=role<.68?[b.p[0]+(sw+12)*clamp(1.5*cos(ang),-1,1),b.p[1]+(sh+12)*clamp(1.5*sin(ang),-1,1)]:P0(150+rng()*330,(rng()-.5)*420)
   const way=[P0(-330-80*rng(),(rng()-.5)*190),P0(-20,(rng()-.5)*130),P0(70+50*rng(),(rng()-.5)*170),goal]
   const run=wayTime(way,(big?215:270)+70*rng()),hit=min(w.to-.35,max(st+1.7,w.at+stay*.72+(j/count)**.9*(span-stay*.72-.5)+rng()*.4))
   const e={id:id++,start:st,run,way,goal,home:role<.68?b:null,hit,phase:rng()*6.28,variant:floor(rng()*8),size:(big?25:16)+rng()*5,kind:0,inside:true}
   e.local=t=>{const u=clamp((t-st)/run),[x,y]=along(way,u);return u<1?[x+7*sin(t*7+e.phase),y+7*cos(t*6+e.phase)]:[x+5*sin(t*9+e.phase),y+5*cos(t*8+e.phase)]}
   e.face=t=>{if(t-st>run&&e.home)return atan2(e.home.p[1]-goal[1],e.home.p[0]-goal[0])+.2*sin(t*9+e.phase);const p=along(way,(t-st)/run-.02),q=along(way,(t-st)/run+.03);return atan2(q[1]-p[1],q[0]-p[0])}
   zombies.push(e)
   // Someone free and near takes the shot.
   const t0=hit-.18,X=e.local(hit)
   const pool=(w.side?local:Array.from({length:n},(_,k)=>k)).filter(k=>!taken(k,t0-.1,hit+.1)&&!(k>=n-2&&t0<(d.id===1&&k===0?8.8:d.deploy))&&(w.side||!(o&&mobilized(o,k,t0)))&&!(d.id===5&&k===0&&t0<d.deploy+4)&&!(d.id===15&&k<2&&t0>84))
   if(pool.length){
    const near=pool.map(k=>{const p=where(k,t0);return [hypot(p[0]-X[0],p[1]-X[1])+rng()*130,k,p]}).sort((a,b)=>a[0]-b[0])[0]
    const [,k,p]=near,an=atan2(X[1]-p[1]-11,X[0]-p[0])
    e.by=k;shots.push({source:'guard',target:e,t:t0,k,owner:k,angle:an,x:p[0]+55*cos(an),y:p[1]+11+55*sin(an),X:X[0],Y:X[1],span:.18,landing:hit,band:20,dest:'pulse',side:!!w.side})
   }else e.by=d.id===1?0:n>4?2:0
  }
  for(const b of homes){
   const near=zombies.filter(e=>e.home===b&&e.start>=w.at-2&&e.hit<=w.to)
   if(!near.length)continue
   const from=min(...near.map(e=>e.start+e.run)),until=max(...near.map(e=>e.hit))
   if(until>from+.3)wounds.push({id:b.id,p:b.p,from,until,fixed:min(d.len-4,until+2.6),depth:min(.92,.3+near.length*.07)})
  }
 }
 return {list,zombies,patients,wounds,shots,taken}
}
export function besiege(s){
 const g=build(s),{d}=s
 s.siege=g
 const gone=(k,t)=>g.patients.some(p=>p.k===k&&t>=p.th&&t<p.tr||p.h===k&&t>=p.th+.25&&t<p.hb)
 s.away=gone
 const keep=q=>q.source!=='guard'||!gone(q.k,q.t)
 const main=g.shots.filter(q=>!q.side)
 s.shots=[...s.shots.filter(keep),...main].sort((a,b)=>a.t-b.t)
 s.lanes=s.lanes.map((row,k)=>[...row.filter(keep),...main.filter(q=>q.k===k)].sort((a,b)=>a.t-b.t))
 // Nobody scores from a stretcher.
 const swap=(k,t,top)=>{let j=k;for(let i=0;i<top&&gone(j,t);i++)j=(j+1)%top;return j}
 s.events=[...s.events.map(e=>gone(e.k,e.t)?{...e,k:swap(e.k,e.t,e.t>=d.deploy?s.n:max(1,s.n-2))}:e),...g.zombies.map(e=>{const [x,y]=e.local(e.hit);return {id:e.id,t:e.hit,x,y,kind:'save',e,k:e.by,distance:0,range:1,inside:true}})].sort((a,b)=>a.t-b.t)
 if(s.ops)for(const q of s.ops.gates){q.shots=q.shots.filter(a=>a.tank||a.turret||!gone(a.owner,a.t))}
 if(s.ops)s.ops.shots=s.ops.shots.filter(a=>a.tank||a.turret||!gone(a.owner,a.t))
 if(s.ops)for(const u of s.ops.units)if(!u.tank)u.shots=u.shots.filter(a=>!gone(u.k,a.t))
 return s
}
// 0 = standing, 1 = flat on the road.
export function gateDown(s,t){
 let v=0
 for(const w of s.siege?.list??[])if(!w.a&&t>w.at-.15&&t<w.to+1.2)v=max(v,E(t,w.at-.1,w.at+.14)*(1-E(t,w.to-1.1,w.to+.9)))
 return v
}
export function patientAt(s,k,t){
 const p=s.siege?.patients.find(p=>p.k===k&&t>=p.th&&t<p.tr||p.h===k&&t>=p.th+.25&&t<p.hb)
 return p?spot(p,k===p.k,t):null
}
function spot(p,hurt,t){
 if(hurt){
  if(t<p.tc+.35){const u=E(t,p.th,p.th+.5);return [M(p.a[0],p.lie[0],u),M(p.a[1],p.lie[1],u)]}
  if(t<p.td)return along(p.ride,(t-p.tc-.35)/(p.td-p.tc-.35))
  if(t<p.heal)return p.door
  return along([p.door,p.mid,p.home(t)],(t-p.heal)/(p.tr-p.heal))
 }
 if(t<p.tc)return along(p.go,(t-p.th-.25)/(p.tc-p.th-.25))
 if(t<p.td){const u=(t-p.tc-.35)/(p.td-p.tc-.35),q=along(p.ride,u+.0),r=along(p.ride,u+.02),n=hypot(r[0]-q[0],r[1]-q[1])||1;return [q[0]+58*(r[0]-q[0])/n,q[1]+58*(r[1]-q[1])/n]}
 return along([p.door,p.helper(t)],(t-p.td-.3)/(p.hb-p.td-.3))
}
const cross=(x,y,r,col)=>{R(x-r,y-r*.34,2*r,r*.68,col,null);R(x-r*.34,y-r,r*.68,2*r,col,null)}
function chip(str,x,y,col){
 const w=str.length*13+22;at(x,y);R(-w/2,-15,w,30,col,ink,7,3);txt(str,0,1,23,cream,'center');end()
}
export function dizzy(x,y,t,r=27){for(let i=0;i<3;i++){const a=t*5+i*tau/3;star(x+r*cos(a),y-24+9*sin(a),7,gold)}}
export function ballDown(art,k,x,y,t,turn,spin=0){
 // Flat on the back with crossed eyes.
 at(x,y,-turn)
 O(0,14,30,12,'#22152388',null)
 at(0,0,1.25+spin);c.drawImage(...art.bodies[k][1]);end()
 dizzy(0,0,t);end()
}
export function stretcher(art,k,x,y,a,t,turn){
 at(x,y,a)
 for(let j of [-1,1])L([-46,j*19,62,j*14],ink,8),L([-46,j*19,62,j*14],'#b98a4f',4)
 R(-38,-21,70,42,'#e9e2c8',ink,8,3);R(-38,-21,18,42,'#d8cfae',ink,8,2)
 end()
 at(x,y,-turn);at(0,0,1.25+.06*sin(t*13));c.drawImage(...art.bodies[k][1]);end();cross(0,-40,11,red);end()
}
export function crawlIn(art,e,x,y,a,t){
 at(x,y,a,e.size/18);c.drawImage(...art.walkers[e.variant][floor((((t*9+e.phase)*1.3)%8+8)%8)]);end()
}
export function flames(x,y,w,t,k=1){
 for(let i=0;i<5;i++){const u=(i-2)*w*.34,h=(24+15*sin(t*13+i*3))*k;P([x+u-12*k,y+6,x+u-5*k,y-h*.45,x+u,y-h,x+u+6*k,y-h*.4,x+u+12*k,y+6],i%2?'#ff9834':'#ffdf6d','#a33a1c',2)}
 glow(x,y-8,w*1.4+40,'#ff6a1d',.42*k)
}
export function smoke(x,y,t,k=1,col='58,46,54'){
 for(let i=0;i<7;i++){const f=(t*.5+i/7)%1;O(x+26*sin(i*5)+34*f,y-f*130*k,(13+30*f)*k,(11+24*f)*k,'rgba('+col+','+(.5*(1-f)).toFixed(2)+')',null)}
}
// Under the squad: bitten buildings and the crowd indoors.
export function siegeGround(art,s,t){
 const g=s.siege;if(!g)return
 const turn=bounds[s.d.lanes[0]][2]
 for(const w of g.wounds){
  if(t<w.from||t>w.fixed+.6)continue
  const [x,y]=w.p,[a,b]=lotSize(w.id),hp=t<w.until?1-w.depth*E(t,w.from,w.until):M(1-w.depth,1,E(t,w.until+.3,w.fixed)),bad=1-hp
  at(x,y,-turn)
  for(let i=0;i<9;i++){const q=i*2.4;L([a*.72*cos(q),b*.66*sin(q),a*.72*cos(q)+13,b*.66*sin(q)+9,a*.72*cos(q)+6,b*.66*sin(q)+22],'#1d1620'+(bad>i*.1?'dd':'00'),4)}
  if(bad>.28){smoke(a*.3,-b*.3,t,.8);flames(-a*.3,b*.1,38,t,min(1,bad*1.3))}
  R(-62,-b-33,124,17,ink,ink,5);R(-59,-b-30,118*hp,11,hp<.45?red:hp<.8?gold:mint,null,3)
  if(t>w.until+.2&&t<w.fixed)for(let i=0;i<4;i++)spark(a*.5*sin(i*2+t*3),b*.4*cos(i*3+t*4),7+4*sin(t*20+i),cream)
  end()
 }
 for(const e of g.zombies){
  const age=t-e.hit
  if(t<e.start||age>7)continue
  if(age>=0){const [x,y]=e.local(e.hit);at(x,y,e.phase,1);c.globalAlpha*=.9*(1-E(age,3,7));c.drawImage(...art.stain[e.id%6]);end()
   if(age<.34){at(x,y);c.globalAlpha*=1-age/.34;star(0,0,20,cream,7);end()}continue}
  const [x,y]=e.local(t)
  at(0,0);c.globalAlpha*=E(t,e.start,e.start+.25);crawlIn(art,e,x,y,e.face(t),t);end()
  if(t-e.start>e.run&&e.home&&sin(t*9+e.phase)>.7)spark(e.goal[0]+10*cos(e.face(t)),e.goal[1]+10*sin(e.face(t)),9,gold)
 }
}
// Over the squad: patients, carriers and the shots fired indoors at other gates.
export function siegePeople(art,s,t){
 const g=s.siege;if(!g)return
 const turn=bounds[s.d.lanes[0]][2]
 for(const q of g.shots)if(q.side&&t>=q.t&&t<q.landing+.1){const u=clamp((t-q.t)/q.span),w=max(0,u-.45);L([M(q.x,q.X,w),M(q.y,q.Y,w),M(q.x,q.X,u),M(q.y,q.Y,u)],'#f28d4188',7);L([M(q.x,q.X,w),M(q.y,q.Y,w),M(q.x,q.X,u),M(q.y,q.Y,u)],cream,3)}
 for(const p of g.patients){
  if(p.h!=null&&t>=p.th+.25&&t<p.hb){
   const [x,y]=spot(p,false,t),[x2]=spot(p,false,t+.05)
   at(x,y-abs(5*sin(t*13)),-turn);O(0,16,27,11,'#22152388',null)
   const dir=(x2-x)*cos(turn)>=0?1:-1
   at(0,0,.07*sin(t*13),dir*1.12,1.12);c.drawImage(...art.bodies[p.h][0]);end();flag(teams[p.h],0,-44,33)
   if(t<p.tc+.9&&t>p.tc-.9)chip('HOLD ON!',0,-78,'#33566a')
   end()
  }
  if(t<p.th||t>=p.tr)continue
  const [x,y]=spot(p,true,t),u=t-p.th
  if(t<p.tc+.35){
   if(p.wheels&&t>p.th+.75)van(art,along(p.go,(t-p.th-.75)/(p.tc-p.th-.75)),along(p.go,(t-p.th-.75)/(p.tc-p.th-.75)+.03),t)
   const hop=u<.5?-70*sin(PI*u/.5):0
   ballDown(art,p.k,x,y+hop,t,turn,u<.5?6.28*u/.5:0)
   at(x,y+hop,-turn);flag(teams[p.k],0,40,34);if(u>.5)chip('MEDIC!',0,-62,'#a6322a');end()
   if(u<.3)burst(p.a[0],p.a[1],u,60)
  }else if(t<p.td){
   const f=(t-p.tc-.35)/(p.td-p.tc-.35),q=along(p.ride,f+.03),a=atan2(q[1]-y,q[0]-x)
   if(p.wheels){van(art,[x,y],q,t);at(x,y,-turn);flag(teams[p.k],0,-46,32);end()}
   else{stretcher(art,p.k,x,y,a,t,turn);at(x,y,-turn);flag(teams[p.k],0,42,32);end()}
  }else if(t<p.heal){
   const h=(t-p.td)/(p.heal-p.td)
   at(x,y,-turn);O(0,14,30,12,'#22152388',null);at(0,0,1.25*(1-E(h,.6,1)));c.drawImage(...art.bodies[p.k][h>.7?0:1]);end()
   R(-38,-60,76,15,ink,ink,5);R(-35,-57,70*h,9,mint,null,3);cross(0,-78,11,h<.6?red:mint);flag(teams[p.k],0,42,32);end()
  }else{
   at(x,y-abs(6*sin(t*14)),-turn);O(0,16,27,11,'#22152388',null);at(0,0,.07*sin(t*13),-1.1,1.1);c.drawImage(...art.bodies[p.k][0]);end()
   R(-18,-24,34,9,'#fff1d3',ink,3,2);cross(-2,-20,4,red);flag(teams[p.k],0,-46,33);end()
  }
 }
}
function van(art,[x,y],[X,Y],t){
 at(x,y,atan2(Y-y,X-x))
 O(0,6,66,37,'#17181b99',null)
 for(let j of [-1,1])for(let k of [-1,1])R(j*36-13,k*30-5,26,10,ink,ink,4)
 R(-56,-29,112,58,'#f1ead0',ink,9,4);R(20,-25,24,50,'#567582',ink,5)
 for(let j of [-1,1]){R(-52,22*j-4,69,8,'#ba4236',null);glow(10,j*17,51,j<0?'#ff6848':'#77eaff',.55+.44*j*sin(28*t))}
 cross(-18,0,15,red);end()
}
// Debris where a gate used to be.
export function wreckage(t,k){
 if(k<=.02)return
 at(0,0);c.globalAlpha*=k
 for(let i=0;i<15;i++){const a=i*2.39;at(34+62*cos(a)*.9+i*3,104*sin(i*4.1),a);R(-17,-8,34,16,i%3?'#8c8978':'#b67a3c',ink,2,3);if(i%3===1)L([-10,-6,-2,6],'#e8b53a',4);end()}
 smoke(20,-60,t,.7);smoke(10,70,t+2,.7);end()
}
// Cameras: the door, then the stretcher, then the building that is being eaten.
export function siegeCam(s,t,v){
 const g=s.siege;if(!g)return v
 const put=(target,a,b,r=.85)=>{const w=E(t,a-r,a)*(1-E(t,b,b+r));if(w>0)v=v.map((q,i)=>M(q,target[i],w))}
 const ends=s.d.len-7.4
 for(const w of g.list){
  if(t<w.at-2||t>w.to+2)continue
  const d=s.d,near=(u,v)=>w.a?point(w.a,u,v):[u,v],wide=d.lanes[0]>1?1.3:1.42
  const p=g.patients.find(p=>p.w===w),f=p&&spot(p,true,clamp(t<p.td?t:p.td-.01)*0+min(max(t,p.th),p.td))
  const b=g.wounds.filter(q=>q.from<w.to&&q.until>w.at).sort((a,b)=>b.depth-a.depth)[0]
  if(w.first){
   put([...near(60,0),wide+.1],w.at-.1,max(w.at+.5,min(d.arrival-1.2,w.at+1.9)),.75)
   if(d.id>1){const a=d.dig+1.3,z=min(w.to-1,d.dig+4.1);if(p&&t<p.td+.2&&p.td>a+1)put([...f,1.75],a,min(z,p.td),.8);else if(b&&b.until>a)put([...b.p,1.55],a,z,.8)}
   continue
  }
  put([...near(w.a?50:70,0),w.a?1.3:wide],w.at-.1,w.at+1.7,.9)
  if(p)put([...f,1.66],max(w.at+2.5,p.tc-.5),min(w.to,ends,p.td+.3),.8)
  if(b){const a=max(p?p.td+1.2:w.at+2.6,b.from);if(w.to-1.2>a)put([...b.p,1.45],a,min(w.to-.9,ends,a+2.6),.8)}
 }
 return v
}
