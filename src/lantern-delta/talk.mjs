// Speech bubbles, level titles and the small notes along the frame.
import {c,ink,gold,cream,cos,sin,PI,max,min,abs,floor,hypot,ease as E,clamp,at,end,rect as R,dot as D,poly as P,line as L,arc as A,flag,txt} from './art.mjs'
import {teams,baseOrder,garrison} from './levels.mjs'
import {hero,outlet} from './field/action.mjs'
import {hero as rescueHero} from './prism/action.mjs'
import {position,medicXY} from './response.mjs'
import {workerAt} from './compound.mjs'
import {stage15,engineX,ENTER,shout} from './train.mjs'
import {gateNames} from './operations.mjs'
import {patientAt} from './siege.mjs'
import {fallSpot} from './fall.mjs'
// Position of a country in the active gate's coordinates, or null while nobody can see it.
export function whereIs(s,k,t){
 const {d,n,ops:o}=s
 if(k<0||k>=garrison(d,t))return null
 if(d.id===12&&t>=35&&t<75)return k<12?rescueHero(k,t-35):null
 if(d.id===15&&k<2&&t>=84)return stage15(k,t,n)
 if(d.id===5&&k===0&&t>=d.breach&&t<d.deploy+3)return t<d.dig+1?hero(0,d.breach,n):t<d.ready?outlet(d,5):null
 const hurt=patientAt(s,k,t)
 if(hurt)return hurt
 const w=workerAt(s,t,k)
 if(w)return w
 if(o&&t>=o.start&&t<o.end){
  if(o.casualty?.unit.k===k&&!o.casualty.unit.tank&&t>=o.casualty.at&&t<o.casualty.back)return medicXY(s,t)
  const u=o.units.find(u=>!u.tank&&u.k===k)
  if(u)return position(s,u,t).slice(0,2)
 }
 return hero(k,t,n)
}
const SIZE=47,H=74
const hits=(a,b,g=0)=>max(0,min(a[2],b[2])+g-max(a[0],b[0]))*max(0,min(a[3],b[3])+g-max(a[1],b[1]))
function width(str){c.font='bold '+SIZE+'px "Barlow Condensed", sans-serif';return c.measureText(str).width+46}
// Choose one spot per line, from three moments of the shot, so a bubble never hops around while it is read.
const find=(s,k,{t,q})=>q!=null&&k>=0&&k<s.n?fallSpot(s,k,q):whereIs(s,k,t)
const anchor=(s,l,m)=>l.who==='TRAIN'?(m.t>ENTER?[engineX(m.t)-70,-34]:null):find(s,teams.indexOf(l.who),m)
function faces(s,l,m,u,project){
 const t=m.t
 const out=[]
 for(let k=0;k<s.n;k++){
  const p=teams[k]!==l.who&&find(s,k,m);if(!p)continue
  const [x,y,z]=project(p,u)
  if(x>-60&&x<1980&&y>-60&&y<1140)out.push([x-24*z,y-30*z,x+24*z,y+24*z])
 }
 if(m.q==null&&s.boss&&t>s.boss.start-1&&t<s.boss.hit){const [x,y,z]=project(s.boss.local(t),u);out.push([x-20*z,y-95*z,x+165*z,y+95*z,2])}
 return out
}
function place(s,l,clock,project,busy){
 const us=[l.at+.15,(l.at+l.end)/2,l.end-.15]
 const spots=us.map(u=>{const p=anchor(s,l,clock(u));return p&&project(p,u)})
 l.radio=spots.filter(p=>p&&p[0]>-20&&p[0]<1940&&p[1]>30&&p[1]<1080).length<2
 l.w=width(l.text)+(l.radio?84:0)
 const frame=([x,y])=>[x-l.w/2,y-H/2,x+l.w/2,y+H/2]
 const crew=us.map(u=>faces(s,l,clock(u),u,project))
 const taken=[[30,30,395,158],[640,872,1280,975],[0,978,1920,1080],[1580,30,1890,150],...(s.boss||s.d.id===12?[[640,24,1280,112]]:[]),...busy]
 const cands=l.radio?[[60+l.w/2,872],[1860-l.w/2,872],[60+l.w/2,250],[1860-l.w/2,250],[960,872]]
  :[[0,-1],[.34,-1],[-.34,-1],[0,1],[.34,1],[-.34,1],[.62,-.35],[-.62,-.35],[.3,-1.9],[-.3,-1.9]]
 let best=null
 cands.forEach((q,i)=>{
  let cost=i*400
  us.forEach((u,j)=>{
   const p=spots[j];let b
   if(l.radio)b=frame(q)
   else{
    if(!p)return
    const raw=offset(p,q,l.w),fit=hold(raw,l.w)
    cost+=(abs(raw[0]-fit[0])+abs(raw[1]-fit[1]))*70
    b=frame(fit)
    cost+=hits(b,[p[0]-27*p[2],p[1]-(q[1]<0?60:44)*p[2],p[0]+27*p[2],p[1]+27*p[2]])*2.4
   }
   for(const r of taken)cost+=hits(b,r,8)*3
   for(const f of crew[j])cost+=hits(b,f)*(f[4]||.55)
  })
  if(!best||cost<best.cost)best={cost,q}
 })
 l.spot=best.q
}
function offset([x,y,z],[u,v],w){
 const up=62*min(z,2.6)+H/2+20,down=33*min(z,2.6)+H/2+24
 if(abs(v)===.35)return [x+Math.sign(u)*(w/2+34*z+20),y-14*z]
 return [x+u*w,v<0?y-up*abs(v):y+down]
}
const hold=([x,y],w)=>[min(1886-w/2,max(34+w/2,x)),min(928,max(168,y))]
function bubble(l,x,y,tip,u){
 const w=l.w,q=E(u,0,.13)*(1-E(u,l.end-l.at-.12,l.end-l.at)),k=.72+.28*q+.07*sin(PI*clamp(u/.22))
 at(x,y,0,k);c.globalAlpha=q
 R(-w/2+5,-H/2+8,w,H,'#15111988',null,27)
 if(tip){
  const a=max(-w/2+44,min(w/2-44,tip[0]-x)),up=tip[1]<y,e=up?-H/2:H/2
  const dx=tip[0]-x-a,dy=tip[1]-y-e,n=hypot(dx,dy)||1,len=min(n,46),X=a+dx/n*len,Y=e+dy/n*len
  P([a-18,e*.62,X,Y,a+18,e*.62],'#fffbee',ink,5)
  R(-w/2,-H/2,w,H,'#fffbee',ink,27,5)
  P([a-13,e*.8,a+dx/n*(len-8),e+dy/n*(len-8),a+13,e*.8],'#fffbee',null)
 }else R(-w/2,-H/2,w,H,'#fffbee',ink,27,5)
 let tx=0
 if(l.radio){
  tx=40
  if(l.who==='TRAIN'){D(-w/2+46,0,22,'#a33a2e',ink,4);txt('17',-w/2+46,1,27,cream,'center')}
  else flag(teams[teams.indexOf(l.who)]??l.who,-w/2+50,0,52)
  for(let i=0;i<2;i++)A(-w/2+78,0,7+i*8,-.7,.7,'#7a6d60',3.4)
 }
 txt(l.text,tx,2,SIZE,'#241d27','center');end()
}
export function prepare(s){
 return (s.d.lines??[]).map(l=>({...l,end:l.at+(l.hold??min(2.6,1.45+.031*l.text.length))}))
  .map((l,i,a)=>({...l,end:a[i+1]?min(l.end,max(l.at+1.15,a[i+1].at-.04)):l.end}))
}
// u is the second the viewer sees, clock turns it into the level's own time, project maps gate coordinates to the frame.
export function talk(s,list,u,clock,project){
 for(const l of list){
  if(u<l.at||u>=l.end)continue
  if(!l.spot)place(s,l,clock,project,list.filter(o=>o!==l&&o.box&&o.end>l.at&&o.at<l.end).map(o=>o.box))
  let x,y,tip=null
  const p=l.radio?null:anchor(s,l,clock(u))
  if(!l.radio&&!p){l.radio=true;l.w+=84;l.spot=[60+l.w/2,872]}
  if(l.radio)[x,y]=l.spot
  else{
   const [a,b,z]=project(p,u);[x,y]=hold(offset([a,b,z],l.spot,l.w),l.w)
   tip=[a,b+(y<b?-30:26)*min(z,2.6)]
  }
  l.box=[x-l.w/2,y-H/2,x+l.w/2,y+H/2]
  bubble(l,x,y,tip,u-l.at)
 }
}
export function levelTitle(d,u){
 if(u<.06||u>1.86)return
 const q=E(u,.06,.24)*(1-E(u,1.6,1.86)),k=1+.5*(1-E(u,.06,.24))
 at(0,0);c.globalAlpha=q*.42;R(0,372,1920,304,'#120f17',null);end()
 at(960,524,0,k);c.globalAlpha=q
 R(-150,-133,300,68,'#a33a2e',ink,34,5);txt('LEVEL '+d.id,0,-97,50,cream,'center')
 c.font='bold 150px "Barlow Condensed", sans-serif'
 const size=min(150,150*1500/max(1,c.measureText(d.name.toUpperCase()).width))
 shout(d.name.toUpperCase(),0,14,size,gold)
 shout(d.id===1?'EARLIER THAT DAY':gateNames[d.lanes[0]]+' GATE   /   '+d.type.toUpperCase()+' ZOMBIES',0,113,40,cream);end()
}
