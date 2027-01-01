import {c,setContext,ink,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed} from './art.mjs'
import {buildCrew,operate,fieldService} from './works.mjs'
import {tier,fortArt,flank,canopy} from './defenses.mjs'
import {damage} from './encounters.mjs'
import {levels,teams,available,garrison,tankTech,postTech} from './levels.mjs'
import {post,stripes,shed,silo} from './field/fort.mjs'
import {stamp} from './actors.mjs'
import {bag,crate} from './map.mjs'
import {structure} from './scenery.mjs'
import {hero,path,front} from './field/action.mjs'
import {local,sectors} from './scene.mjs'
import {whistle} from './train.mjs'
import {gateDown,wreckage,patientAt} from './siege.mjs'
// Silhouettes in the opening leave out the ground.
let bare=false
export const setBare=v=>{bare=v}

// Terrain has old checkpoints painted into the intersection. Lay an empty
// clearing here, feathered into the original forest and approach roads.
export function vacant(make,raw){
 let saved=c,cv=make(4000,2900),rng=seed(717),dirt=make(1880,1370)
 setContext(dirt.getContext('2d'))
 R(0,0,1880,1370,gr(0,0,460,1300,'#807044','#b89665','#99754e'),null)
 for(let i=0;i<19500;i++){
  let x=1880*rng(),y=1370*rng(),r=i<700?31+116*rng():i<5100?6+16*rng():rng()*3
  O(x,y,r,.62*r,i%2?'#49392116':'#ffe79d12',null,1,rng()*3)
 }
 for(let i=0;i<900;i++){
  let x=1880*rng(),y=1370*rng()
  at(x,y,rng()*3)
  if(i%3){O(2,2,5,3,'#35261844',null);O(0,0,4,2,'#c1a070','#785938',1)}
  else for(let j=-1;j<=1;j++)L([0,0,6*j,9+7*rng()],'#56532588',2)
  end()
 }
 c.globalCompositeOperation='destination-in'
 for(let [w,h] of [[1880,0],[0,1370]]){
  let g=c.createLinearGradient(0,0,w,h)
  ;[0,.09,.91,1].forEach((v,i)=>g.addColorStop(v,i===0||i===3?'#0000':'#000'))
  R(0,0,1880,1370,g,null)
 }
 setContext(cv.getContext('2d'));c.drawImage(raw,0,0);c.drawImage(dirt,1060,730)
 for(let bank of [-1,1]){
  at(2000,2223+bank*191,0,1,bank)
  for(let j=0;j<7;j++)R(-107,-72+j*13,214,14,'#816447',ink,2,2)
  for(let j of [-1,1]){
   for(let k=0;k<2;k++){D(j*102,-64+62*k,10,'#433a2b',ink,2);D(j*102,-65+62*k,5,'#cdb792')}
   R(j*136-13,-31,26,66,'#585750',ink,3);stripes(j*136-10,-27,20,56)
  }
  end()
 }
 at(1770,2023);R(-97,-23,194,46,'#314c49',ink,4,4)
 R(-90,-17,180,34,null,'#c1cdba',2,2);tx('SOUTH FERRY  →',0,0,23,cream,'center');end()
 if(saved)setContext(saved);return cv
}
function pad(kind){
 D(9,9,126,'#20172366',null);D(0,0,123,'#595b4f',ink,4)
 D(0,0,106,null,'#c0b58e',5)
 for(let j=0;j<16;j++)A(0,0,115,j*PI/8,j*PI/8+.23,'#d7ac66',6)
 for(let j=-3;j<4;j++)L([-78,j*23,78,j*23],'#282e3155',2)
 if(kind===7)tx('H',0,-3,136,'#e2cfa2','center')
 else {P([-76,0,-20,-11,27,-68,43,-68,14,-12,53,-8,72,-27,78,-28,71,0,78,28,72,27,53,8,14,12,43,68,27,68,-20,11],cream,ink,3)}
}
function unit(i){
 if(i===1){at(0,0,0,.66);structure(0);end();return}
 if(i===2||i===5||i===6){at(0,0,0,i===6?.75:.94);shed(0,0,i===5?0:1);end()
  if(i===6){R(-76,20,152,28,'#473a2d',ink,2);tx('HEAVY GARAGE',0,34,19,cream,'center')}
  return}
 if(i===7||i===10){pad(i);return}
 if(i===3||i===9){silo(0,0);return}
 if(i===8){
  R(-80,-72,160,144,'#67604b',ink,5,4)
  for(let j of [-1,1]){R(-68,j*46-10,136,20,'#393733',ink,3);stripes(-64,j*46-8,128,16)}
  for(let j=-3;j<=3;j++)R(14*j-7,-31,14,62,'#9d8d6d',ink,4)
  for(let j of [-1,1])R(56*j-6,-37,12,74,'#56616c',ink,3)
  return
 }
 at(0,0,0,i===12?.8:1);structure(i);end()
}
export function baseArt(make){
 return {
  ...fortArt(make),
  lots:levels.map(d=>stamp(make,308,286,()=>unit(d.id),2)),
  hardpoint:stamp(make,268,268,()=>post(1),1.5),
  panel:stamp(make,60,50,()=>{
   R(-27,-18,55,42,'#493e35',ink,2);R(-28,-23,56,37,'#8a866e',ink,4,3)
   L([-23,8,-23,-17,24,-17],'#cdbd96',3);R(-16,-8,33,14,'#474c43',ink,2)
   for(let k of [-21,21])bolt(k,0,2)
  }),
  paving:stamp(make,1500,1096,()=>{
   let rng=seed(123)
   for(let i=0;i<24;i++)for(let j=0;j<18;j++){
    let x=i*62.5-750,y=j*61-548
    let road=abs(y+30)<118||abs(x+30)<92
    R(x,y,62.5,61,road?'#6c6559':rng()<.5?'#857c65':'#807963','#564e43',3,1)
    L([x+2,y+52,x+2,y+2,x+57,y+2],'#b9ac8b88',1.6)
    if(rng()<.28)L([x+22,y,x+21,y+14,x+34,y+23,x+27,y+28],'#3a312c80',1.4)
   }
   for(let i=0;i<8200;i++)D(1500*rng()-750,1096*rng()-548,rng()*2.5,i%2?'#20151c33':'#ead5aa29',null)
   for(let s of [-1,1]){
    for(let j=-713;j<713;j+=34)if(abs(j)>113)L([j,116*s,j+19,116*s],cream,3)
    for(let j=-450;j<478;j+=34)if(abs(j)>133)L([90*s,j,90*s,j+19],cream,3)
    for(let k of [37,72,152,201])for(let j=-712;j<712;j+=11)L([j,k*s,j+5,k*s+3],'#28202144',5)
   }
  },1)
 }
}
const LOTW=[107,135,57,72,135,104,124,89,57,124,97,64,77,77,89],LOTH=[89,99,57,76,99,84,124,78,57,124,78,56,74,72,79]
export const lotSize=id=>[LOTW[id-1],LOTH[id-1]]
const wall=[]
for(let j=0;j<27;j++)wall.push([27+55.5*j,-533,0])
for(let j=0;j<19;j++)wall.push([1490,-496+55*j,PI/2])
for(let j=0;j<27;j++)wall.push([1473-55.5*j,533,PI])
for(let j=0;j<19;j++)wall.push([10,496-55*j,-PI/2])
function dust(x,y,t,r=1){
 at(x,y,0,r)
 for(let j=0;j<10;j++){
  let f=(t*2+j*.1)%1,a=2.4*j
  O(38*f*cos(a),f*(23*sin(a)-18),6+f*9,5+7*f,'#f8da9859',null)
  spark(50*f*cos(a),34*f*sin(a),8*(1-f),j%2?cream:gold)
 }end()
}
export function work(art,id,T,p,w,h){
 if(p<=0)return
 if(p<1){
  R(-w,-h,2*w,2*h,'#26302fba',gold,5,3)
  for(let j=-4;j<=4;j++){L([w*j/5,-h,w*j/5,h],'#d3efdd63',1.7);L([-w,h*j/5,w,h*j/5],'#d3efdd63',1.7)}
  for(let a of [-1,1])for(let b of [-1,1]){
   L([w*a,h*b*.67,w*a,h*b,w*a*.73,h*b],cream,6)
   crate((w-14)*a,(h-15)*b,.09,.68)
  }
 }
 let y=M(h+9,-h-12,clamp((p-.16)/.81))
 at(0,0)
 if(p<1){c.beginPath();c.rect(-164,y,328,175-y);c.clip()}
 c.drawImage(...art.lots[id-1]);end()
 if(p<1){
  R(-w-6,y-5,2*w+12,10,'#514433',ink,3);stripes(-w,y-4,2*w,8)
  buildCrew(id,T,p,w,h)
  dust(w*.76*cos(12*T),y,T)
  R(-68,-h-34,136,17,ink,ink,4)
  R(-65,-h-31,130*p,11,'#95e2aa',null,2)
 }
}
import {vitality,pathAt} from './operations.mjs'
export function compound(art,d,t,T,r,active=true,ops,ruin){
 const i=d.id,age=i===1?t:60
 at(1250,1450)
 const pave=bare?0:E(age,-.2,6.8)
 if(pave){
  at(750,0);if(pave<1){c.beginPath();c.rect(-750,-548,1500,1096*pave);c.clip()}
  c.drawImage(...art.paving);end()
 }
 if(available(d,t,11)&&!bare){
  at(750,0)
  let r=i===11?E(t,d.ready,d.deploy):1
  if(r<1){c.beginPath();c.rect(-970,-46,1940*r,92);c.clip()}
  for(let j=-958;j<968;j+=32)R(j,-37,11,74,'#70523b',ink,2)
  for(let side of [-1,1]){L([-970,side*23,970,side*23],ink,9);L([-970,side*23,970,side*23],'#b0b1a1',4)}
  end()
 }
 const rank=tier(d,t)
 for(const [j,[x,y,a]] of sectors.entries()){
  at(x-1250,y-1450,a)
  flank(art,rank,d,t,T,j<2?533:746,j===3)
  end()
 }
 canopy(T,d,t)
 // Empty, individually numbered foundations share the same survey marks as the buildings.
 for(const b of levels){
  if(bare||age<6.8||b.id<i||b.id===i&&t>=d.dig)continue
  at(b.bx-1250,b.by-1450)
  c.globalAlpha*=E(age,6.8,8.5)
  const w=[106,135,60,85,135,105,132,94,60,132,103,74,82,82,97][b.id-1],h=[90,102,59,70,99,87,132,82,59,132,89,67,69,68,79][b.id-1]
  R(-w,-h,2*w,2*h,'#33342f39',null)
  for(let a of [-1,1])for(let k of [-1,1])L([a*(w-24),k*h,a*w,k*h,a*w,k*(h-24)],'#e3d7aeae',4)
  tx(String(b.id).padStart(2,'0'),0,0,31,'#e6d4a29c','center')
  end()
 }
 const n=wall.length*E(age,-1,6.6)
 for(let k=0;k<n;k++){
  let [x,y,a]=wall[k],q=clamp(n-k)*(ruin?ruin.wall(k):1)
  if(q<.02)continue
  if(abs(y)<119&&x===10||abs(y)<119&&x===1490||abs(x-750)<115&&abs(y)>520)continue
  const grow=i%2&&i>1?E(t,d.ready+k*.023,d.ready+k*.023+.4):1
  at(x,y,a,1,q);c.drawImage(...art.walls[max(0,rank-1-Number(grow<.5&&t>=d.ready))]);end()
  if(grow>0&&grow<1)dust(x,y,T,.7)
  if(q<1)dust(x,y,T)
 }
 if(age>=1){
  for(let [j,[x,y,a]] of sectors.entries()){
   if(active&&j===d.lanes[0])continue
   // Towers stay installed at the gate they protect, even after the camera leaves.
   at(x-1250,y-1450,a)
   for(let k=0;k<6;k++){
    let level=postTech[k]
    if(!available(d,t,level))continue
    const [u,v]=front[k],scale=d.id===level?E(t,d.ready,d.deploy):1
    if(!scale)continue
    at(u,v,0,scale)
    if(k>1){at(0,0,0,.76);c.drawImage(...art.hardpoint);end()}
    G(8,k<2?62:44,'#6d6959',ink,4);G(8,36,'#404743',ink,3)
    R(-86,-7,78,14,'#7f8986',ink,3);R(-89,-10,18,20,'#4a5252',ink,3)
    D(0,0,21,'#71817e',ink,3);D(0,0,9,'#8dd5c8',ink,2)
    end()
   }
   end()
   let back=(j^1)===d.lanes[0]
   let open=back?E(t,d.arrival-1,d.arrival)*(1-E(t,d.arrival+1.2,d.arrival+2.1)):0
   let q=E(age,4,7)*(1-open)
   if(i===15&&t>96&&j===1)q*=1-E(t,96.4,97.6)*(1-E(t,105.6,106.6))
   const g=ops?.gates.find(g=>g.gate===j)
   let dmg=0
   if(g){
    const state=pathAt(g,t)
    if(state.down)q*=state.repair
    dmg=(1-vitality(g,t)/100)*.96
   }
   if(q>0){at(x-1250,y-1450,a,1,q);gate(art,T,dmg,0,age>=30,true);end()}
  }
 }
 for(let b of levels){
  if(b.id>i)break
  let p=b.id<i?1:b.id===1?clamp((t+7)/5.9):clamp((t-d.dig)/(d.ready-d.dig))
  if(ruin)p*=ruin.lot(b.id)
  if(!p)continue
  let id=b.id,w=[107,135,57,72,135,104,124,89,57,124,97,64,77,77,89][id-1],h=[89,99,57,76,99,84,124,78,57,124,78,56,74,72,79][id-1]
  at(b.bx-1250,b.by-1450)
  work(art,id,T,p,w,h)
  if(p===1){
   operate(id,T,d,t,w,h)
   if(id===1){flag(teams[0],0,-74,38);if(!bare&&(i>1&&!(i===15&&t>86.4)||i===1&&t>-1.08)){dangling(T)}}
   if(id===4||id===12||id===15){
    at(0,0,T*2);P([0,0,79,-33,88,0],'#8dffc753',null);L([0,0,88,0],'#96ffd6',3);end()
    glow(0,0,36,'#a1ffd2',.58)
   }
   if(id===7||id===10)for(let k=0;k<12;k++){
    let x=115*cos(k*PI/6),y=115*sin(k*PI/6)
    D(x,y,5,'#33292a');glow(x,y,25,'#ffcf53',.6+.39*sin(T*6-k));D(x,y,3,cream,null)
   }
   if([2,3,5,6,8,9,11,13,14].includes(id)){
    for(let j=-1;j<=1;j++){let x=j*14,y=h*.69;D(x,y,5,'#36443a');if(sin(T*6-j)>.1){glow(x,y,24,'#72fac1',.67);D(x,y,3,'#aaffca',null)}}
   }
   if(b.id===i&&id!==1&&t<d.ready+1.3){
    let u=E(t,d.ready,d.ready+1.3)
    at(0,0);c.globalAlpha=1-u;D(0,0,w*(1+u*.58),null,'#98ffc9',7);end()
   }
  }
  end()
 }
 if(available(d,t,8)){
  let q=i===8?E(t,d.ready,d.deploy):1
  at(750,775)
  for(let j of [-1,1]){
   at(0,0,0,1,j);c.beginPath();c.rect(-116,-222,232,222*q);c.clip();c.drawImage(...art.builds[8]);end()
   if(q>0&&q<1)dust(0,j*(222-222*q),T)
  }
  end()
 }
 end()
}
// The broken whistle from the first morning hangs on the command post all day.
function dangling(T){D(66,-52,5,'#4a4337',ink,2);at(66,-46,.16*sin(T*1.7));whistle(0,42,.78,.12,max(0,sin(T*.9))**8);end()}
export function gate(art,T,damage,upgrade,steel,frontline=true){
 for(let j=-4;j<=4;j++){
  let fractured=damage>0&&abs(j)<4
  at(8+(fractured?damage*(35-abs(j)*6):0),j*26,fractured?.18*sin(j*9)*damage:0)
  if(steel){
   R(-26,-14,54,29,'#8c8978',ink,3,3);stripes(-24,-10,31,20)
   R(8,-9,14,18,'#404348',ink,2);bolt(15,0,4)
  }else{R(-16,-13,34,26,'#995e36',ink,3);L([-10,-7,11,-7],'#e8b778',3);bolt(-5,4)}
  if(fractured){L([-13,-13,3,-3,-8,2,10,13],ink,3);glow(-14,0,37,'#ff4917',damage*(.48+.28*cos(T*13+j)))}
  end()
 }
 if(!frontline)return
 for(let j of [-1,1]){
  for(let y=134;y<523;y+=26)bag(-18,j*y,.02,.91)
  if(upgrade>0){
   at(-8,184*j,0,upgrade);D(6,8,67,'#292325',ink,3);G(8,66,'#8f8069',ink,4);G(8,55,'#575a54');end()
  }
 }
}

export function guardLine(art,s,t,T,ruin){
 let d=s.d,a=d.id===1?t:80
 if(a<4)return
 const flat=ruin?1-ruin.gate:gateDown(s,t)
 let p=E(a,4,7)*(1-flat),damage=pressure(s,t)
 if(!ruin)wreckage(T,flat)
 at(0,0,0,1,p||.001)
 if(d.id===15&&t>93)c.scale(1,max(.001,1-E(t,93.1,94.4)*(1-E(t,102.6,103.6))))
 gate(art,T,damage,E(a,25,31),a>=30)
 end()
 fieldService(s,t,T)
 if(d.id===1&&t>=d.dig&&t<d.ready){
  for(let j of [-1,1])dust(33,j*184,T)
 }
 for(let k=2;k<6;k++){
  if(!available(d,t,postTech[k]))continue
  let [x,y]=front[k]
  at(x,y,0,.76*(d.id===postTech[k]?E(t,d.ready,d.ready+.7):1));c.drawImage(...art.hardpoint);end()
 }
 if(d.id>1&&t>=d.ready&&t<d.deploy+.85){
  let [x,y]=local(d)
  let f=E(t,d.ready,d.deploy+.85)
  for(let j of [-1,1]){
   const g=clamp(f*1.7)
   let u=M(x,24,g),v=M(y,j*97,g)
   at(0,0);c.globalAlpha=1-E(f,.78,1)
   c.setLineDash([9,12]);c.lineDashOffset=-90*t
   L([x,y,u,v],'#8ffbd4',3.7);c.setLineDash([])
   glow(u,v,55,'#7bfff1',.79);star(u,v,10,cream,6)
   end()
  }
  if(f>.6)dust(26,76*sin(t*7),T)
 }
 if(damage>.12){
  for(let j=0;j<7;j++){
   let f=(T*1.23+j*.143)%1
   O(14+f*46*sin(5*j),-f*116,7+17*f,7+17*f,'#38363966',null)
  }
 }
 if(d.id===3&&t>=51&&t<56)return
 if(available(d,t,3)&&!(d.id===15&&t>92.8&&t<103.6)&&flat<.5){
  let p=d.id===3?E(t,56,59):d.id===12&&t<=35?1-E(t,33.7,35):1
  if(p){at(30,0);c.globalAlpha=.66*p
   for(let j of [-1,1]){D(0,j*104,16,'#54cbce',ink,4);glow(0,j*104,48,'#67ffff')}
   P([0,-100,0,100,-37,0],'#57f6fc3e','#8efaff',3)
   end()}
 }
}
export function pressure(s,t){
 return max(damage(s,t),gateDown(s,t))
}
function worker(art,k,x,y,t,dir,mode,r=0){
 at(x,y+abs(4*sin(10*t)),-r+.063*sin(t*11),1.31)
 O(0,10,30,22,'#21152380',null)
 at(0,0,0,dir,1);c.drawImage(...art.bodies[k][Number(sin(t*5+k)>.99)])
 if(mode===1){
  at(25,8,.84*sin(t*14)-.24)
  R(0,-4,35,8,'#ae6934',ink,3)
  R(29,-15,13,30,'#98a8aa',ink,3);L([32,-10,32,10],cream,2)
  if(sin(t*14)>.48)for(let j=0;j<4;j++)spark(43+14*cos(j*8+t),23*sin(t*19+j),7,gold)
  end()
 }else if(mode===0){
  crate(28,18,.04,1.23)
  R(10,14,37,9,'#25404e',ink,2);L([13,18,44,18],'#75e4ff',3)
 }
 end()
 flag(teams[k],0,-42,35);end()
}
const foundAt=-1.3,hungAt=-1.1
// Where a builder or a newcomer is, or null once the country has joined the line.
export function workerAt(s,t,k){
 const {d,n}=s
 if(d.id===1&&k===0&&t>=-10&&t<8.8){
  let [u,v]=hero(0,t,n),[a,b]=path(t,[[-10,901,-75],[-7,302,-324],[-1.1,292,-340],[.6,270,-456],[3.4,792,-128],[5,560,321],[7,105,155],[8.8,u,v]])
  if(t>=-1.1){
   const u=(wall.length-1)*E(t,-1,6.6),j=floor(u)
   let [wx,wy]=wall[j], [xx,yy]=wall[min(wall.length-1,j+1)]
   let f=E(t,-1.1,-.46),g=E(t,6.6,8.8)
   a=M(M(292,M(wx,xx,u-j)*.897+77,f),hero(0,t,n)[0],g)
   b=M(M(-340,M(wy,yy,u-j)*.88,f),v,g)
   return [a,b,wx>750?1:-1]
  }
  return [a,b,-1]
 }
 const early=d.id===1?1.3:0
 if(k<(d.id===1?1:n-2)||k>=n||t<d.arrival-early||t>=d.deploy)return null
 const [x,y]=d.id===1?[0,0]:local(d),[mx]=local(d,2000,1450)
 let side=k%2?1:-1,offset=d.id===1?78:[0,165,96,114,166,140,154,129,101,154,132,105,124,124,132][d.id-1]
 let [hx,hy]=hero(k,t,n),a=d.id===1?91:clamp((x+side*offset-52)/(2*mx-104))*(2*mx-104)+52
 let b=d.id===1?M(-184,184,E(t,d.dig+2.2,d.dig+4.8)):y+side*8
 if(d.id===6||d.id===11||d.id===13||d.id===14){a=x+offset;b=y+side*49}
 let [u,v]=path(t,[[d.arrival-early,2*mx+222,d.id===1?0:side*39],[d.dig-1.35,max(a,2*mx-244),side*47],[d.dig,a,b],[d.ready,a,b],[d.deploy,hx,hy]])
 // Japan is already sprinting before the camera finds him.
 if(d.id===1&&t<d.dig)[u,v]=path(t,[[d.arrival-early,1190,-6],[d.arrival+.3,420,-20],[d.arrival+1.7,236,-60],[d.dig,a,b]])
 if(t>=d.ready&&d.id!==1)[u,v]=path(t-d.ready,[[0,a,b],[1.15,a,y+(y>0?-1:1)*min(167,abs(y))],[2.25,max(95,x-197),side*49],[4,hx,hy]])
 return [u,v,t<d.dig||u>x?-1:1]
}
export function workCrew(art,s,t,beat=t){
 const {d,n}=s
 if(d.id===1&&t>=-10&&t<8.8){
  const [a,b,dir]=workerAt(s,t,0),found=t>=foundAt&&t<=hungAt
  worker(art,0,a,b,beat,dir,found?2:t< -7?0:t<6.6?1:2)
  if(found)whistle(a+58,b+14+3*sin(beat*5),1.25,-.12+.07*sin(beat*6),.6+.4*sin(beat*8))
  return
 }
 for(let k=d.id===1?1:n-2;k<n;k++){
  const p=workerAt(s,t,k)
  if(p)worker(art,k,p[0],p[1],t,p[2],t<d.dig?0:t<d.ready?1:2,sectors[d.lanes[0]][2])
 }
}
export function survey(d,t,normal){
 const id=d.id,[mx]=local(d,2000,1450)
 if(id===1)return path(t,[[-11,750,125,.64],[-10,820,10,.92],[-7,252,-308,2.14],[-4,226,-334,2.5],[-1.35,284,-350,3],[-1.08,284,-350,3],[1.3,750,-40,.9],[4.45,750,60,.9],[5.9,700,40,.94],[8.8,60,30,1.42],[11.9,-323,0,1.68],[14.4,-239,0,1.65],[17.8,-47,48,2.15],[20,-36,0,1.68],[21.5,165,-10,1.5],[22.8,170,-60,1.62],[24,91,-150,1.92],[27,45,-90,2.16],[29.5,47,127,1.97],[31.4,31,0,1.62],[35,-201,0,1.45],[39,-110,-123,1.93],[44,-290,47,1.27],[48,146,0,1.17],[51.4,750,0,.81]])
 const {arrival:a,dig:b,ready:r,deploy:e}=d,[x,y]=local(d)
 const focus=[0,0,-80,-55,87,-70,0,93,-176,-51,77,80,-152,127,-64,-91][id]
 const fy=id===3?135:id===5?-220:id===4?98:0
 // Meet the reinforcements on the run instead of waiting over an empty yard.
 const duo=t=>{const s={d,n:2*id},[p,q]=[2*id-2,2*id-1].map(k=>workerAt(s,t,k));return [(p[0]+q[0])/2-70,(p[1]+q[1])/2]}
 const follow=[[a+.5,...duo(a+.5),1.62],[a+1.5,...duo(a+1.5),1.95]]
 let keys=[[0,155,0,1.07],[d.breach-2.3,-305,21,1.39],[d.breach-.24,focus,fy,1.83],[a-1,focus,fy,1.69],...follow,[b+.12,x,y,1.94],[b+2.7,x,y,2.41],[r-.35,x,y,2.09]]
 if(id===2)keys.push([r+1,1024,-327,2.32],[r+2.6,741,-41,1.84],[e+.55,417,14,1.51],[e+2,-30,0,1.23])
 else if(id===7||id===10)keys.push([r+1.5,x,y,1.84],[e,x*.75,y*.59,1.34],[e+2,45,0,1.02])
 else if(id===8)keys.push([r+2,-124,0,1.27],[e+1,-221,0,1.67])
 else if(tankTech.includes(id)){
  let [u,v]=local(d,2274,1088)
  if(id===6)[u,v]=local(d,2541,1795)
  keys.push([r+1.1,u,v,1.48],[e,272,0,1.15],[e+1,23,0,1.27])
 }else keys.push([r+1,x,y,1.47],[e,43,0,1.14])
 keys.push([e+2.6,id===8?-190:-58,fy,1.51])
 const edge=e+4.45
 if(t>=edge)return normal
 keys.push([edge,...normal])
 return path(t,keys)
}


