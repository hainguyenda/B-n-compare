import {c,ink,gold,cream,cos,sin,PI,tau,max,min,abs,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,arc as A,ring as G,glow,screw,flag,spark,star,txt} from './art.mjs'
import {zombie} from './actors.mjs'
import {high} from './encounters.mjs'
import {hero,outlet} from './field/action.mjs'
import {burst} from './field/stage.mjs'
const ice='#71edff',acid='#c7fa55',pink='#ff5977',lilac='#d88eff',steel='#8296a2',mint='#78ffb2'
function cross(x,y,r,color){
 L([x-r,y,x+r,y],ink,r*.85);L([x,y-r,x,y+r],ink,r*.85)
 L([x-r,y,x+r,y],color,r*.56);L([x,y-r,x,y+r],color,r*.56)
}
function arcBolt(x,y,u,v,t,col){
 let line=[x,y]
 for(let i=1;i<7;i++)line.push(M(x,u,i/7)+sin(i*11+t*38)*8,M(y,v,i/7)+cos(i*4+t*45)*11)
 line.push(u,v);L(line,col+'70',10);L(line,col,4);L(line,cream,1.7)
}
function crate(x,y){
 R(x-16,y-11,32,22,'#b47c42',ink,3,3)
 for(let i of [-9,9])R(x+i-2,y-11,4,22,'#ffdb83',ink)
}
export function raider(art,e,t){
 const {kind:k,deadline:d,j}=e,u=t-d,b=sin(t*12+j),col=k===14||k===4?ice:k===5||k===6?acid:k===12?mint:k===7||k===13?lilac:gold
 const h=high(k,u),sc=e.size/28
 O(4,h+10,29*sc,17*sc,'#1a142587',null)
 if(k===13&&u<-.35){
  O(0,0,32,17,'#493321',ink,3)
  for(let i=0;i<9;i++)D(32*cos(i*7),15*sin(i*7)-6*sin(t*19+i),5+i%4,'#a37752',ink)
  P([4,-13,34,0,4,12],steel,ink,3);L([14,-8,15,8,22,-5,23,5],cream,2);return
 }
 if(k===8)for(let i=0;i<3;i++)O(0,0,30+i*8+b*2,24+i*7,null,'#aaeeff99',2)
 if(k===4){if(!e.second&&u<.16)c.globalAlpha*=.18+.09*b;else D(0,0,41,null,ice,2)}
 if(k===7||k===9||k===10){
  at(0,0,0,sc)
  for(let s of [-1,1]){
   at(0,0,0,1,s)
   if(k===7){at(-8,10,.38*b)
    P([-14,1,-33,34,-39,54,-18,42,-6,48,9,34,25,31,15,7],'#6f427a',ink,3)
    L([-35,48,-20,25,8,8,-4,41],lilac,2);end()
   }else if(k===9){
    for(let i=0;i<3;i++){let a=12-i*17,m=sin(i*2+t*12)*6
     L([a,12,a+12,34,a+29+m,29],ink,10);L([a,12,a+12,34,a+29+m,29],'#c98253',5);P([a+24+m,24,a+40+m,24,a+28+m,34],cream)}
   }else {L([-5,8,-25,35,-46+8*b,19],ink,14);L([-5,8,-25,35,-46+8*b,19],'#94b94b',9)}
   end()
  }end()
 }
 zombie(art,e,t)
 at(0,0,0,sc)
 switch(k){
 case 1:
  for(let a of [-1,0,1])L([-52+5*b,a*12,-26,a*12],pink,3)
  L([5,-16,16,0,5,16],pink,5);break
 case 2:
  for(let i=-1;i<=1;i++){R(-20,i*17-8,35,16,steel,ink,3);screw(-13,i*17)}
  A(3,0,28,-1.4,1.4,ink,12);A(3,0,28,-1.4,1.4,'#ced9d9',7);L([11,-10,11,10],pink,4);break
 case 3:
  R(-31,-20,23,40,'#bc4036',ink,5,3)
  for(let y of [-13,13])R(-31,y-3,24,6,'#ebc998',ink)
  glow(-19,0,48,pink,.68+.28*b);D(-19,0,7,b>0?cream:pink);break
 case 4:for(let i=0;i<3;i++)A(-6*i,0,30+i*4,.5,5.6,ice,2);break
 case 5:
  D(-18,0,21,'#607435',ink,3);D(-16,0,15+2*b,acid);D(-12,-5,4,cream,null)
  for(let s of [-1,1])D(22,s*6,6,acid);break
 case 6:
  for(let i=0;i<5;i++){D(-16+13*cos(i*2.4),16*sin(i*2.4),11,'#903e78');D(-15+13*cos(i*2.4),16*sin(i*2.4),5,acid)}
  break
 case 7:P([0,-10,22,-25,17,-3],lilac);P([0,10,22,25,17,3],lilac);break
 case 8:
  P([-14,0,-40,-22,-35,2+b*7,-40,25],'#4fa2b7');A(0,0,24,0,PI,ice,6);break
 case 10:L([-21,-12,-9,0,-21,12],acid,4);break
 case 11:
  R(-25,-21,24,42,'#57324a',ink,6);L([9,-10,9,10],ink,9)
  if(u>=0)crate(-24,0);break
 case 12:D(-8,0,20,'#225446',ink,3);cross(-8,0,13,mint);break
 case 13:
  P([6,-15,39,0,6,15],steel,ink,3);L([11,-10,11,11,20,-8,20,8,29,-3,29,4],cream,2);break
 case 14:
  D(-9,0,21,'#41396a');P([-7,-19,-21,2,-10,2,-14,19,4,-4,-6,-4,0,-19],ice)
  for(let s of [-1,1])arcBolt(-19,0,16,s*34,t,ice);break
 case 15:
  P([7,-41,26,-32,34,0,26,32,7,41,-1,0],'#345069',ink,4)
  L([13,-34,24,0,13,34],gold,5);D(13,0,8,steel);break
 }
 if(!j)for(let i=0;i<4;i++)A(0,0,46,i*PI/2-.24,i*PI/2+.24,col,3)
 end()
 const last=e.blocks.findLast(v=>v<=t)
 if(last!=null&&t-last<.15){spark(e.size,2,16,cream);A(0,0,e.size+6,-.95,.95,gold,3)}
}
export function raidEffects(art,s,t){
 const d=s.d,id=d.id,u=t-d.breach
 for(let e of s.raids){
  if(t<e.start)continue
  const age=t-e.deadline,kind=e.kind
  if(kind===3&&e.contact!=null&&age>=0&&age<1.4){
   const [x,y]=e.local(e.contact);burst(x,y,age,76)
  }
  if(kind===12)for(let heal of e.heals){
   let dt=t-heal.t
   if(dt>=0&&dt<.63){
    const [x,y]=e.local(heal.t);L([x,y,heal.x,heal.y],'#77ffad8a',4);cross(heal.x,heal.y-50*dt,12,mint)
   }
  }
  if(t>=e.hit)continue
  let [x,y]=e.local(t)
  if(kind===5&&age>-.99&&age<.52&&!e.second){
   const [a,b]=hero(0,d.breach,s.n),p=clamp(age+1)
   let v=M(y,b,p)-210*p*(1-p),z=M(x,a,p)
   glow(z,v,38,acid);D(z,v,10,acid)
   if(age>=0)D(a,b,18+102*age,null,acid,6)
  }
  if(kind===14&&age>=0&&age<1.65&&!e.second)arcBolt(x,y,-8,e.j%2?184:-184,t,ice)
  if(kind===4&&e.second){A(0,0,Math.hypot(x,y),-.9,.9,'#7bffcc80',3);L([0,0,x,y],'#70ffc597',2)}
  if(kind===11&&!e.second&&age<0&&age>-.95)crate(173,54*cos(9)+55*e.j)
 }
 for(let e of s.perimeter){
  if(t<e.snag||t>e.snag+e.delay||t>=e.hit)continue
  let [x,y]=e.local(t)
  spark(x+11,y,10+4*sin(t*34),gold)
 }
 if(id===5&&u>=0&&t<d.deploy+3){
  let [a,b]=hero(0,d.breach,s.n),[x,y]=outlet(d,5),[X,Y]=hero(0,t,s.n)
  let p=E(t,d.dig+1,d.ready+.25),r=E(t,d.ready+1,d.deploy+3)
  at(M(M(a,x,p),X,r),M(M(b,y,p),Y,r),-PI)
  if(r===0){R(-46,-26,92,52,cream,ink,8,4);cross(30,0,11,pink)}
  at(-7*(1-r),0,r?0:1.38);c.drawImage(...art.bodies[0][r?0:1]);end()
  cross(0,-39,13,r?mint:pink);flag('VN',-36,-39,31);end()
 }
 for(let nest of s.nests){
  let age=t-nest.at
  if(age<0||age>1.85)continue
  let p=E(age,0,.78)
  let [a,b]=s.raids[0].local(nest.at)
  D(M(a,nest.x,p),M(b,nest.y,p)-256*p*(1-p),16,'#8d4377',ink,3)
  D(M(a,nest.x,p),M(b,nest.y,p)-256*p*(1-p),8,acid)
  if(age>1.35)burst(nest.x,nest.y,age-1.35,27)
 }
 for(let q of s.support){
  let f=(t-q.t)/q.span
  if(f<0||f>2.8)continue
  const col=q.wall?mint:q.upgraded?ice:gold
  if(f<=1){
   let line=[q.x,q.y,M(q.x,q.X,f),M(q.y,q.Y,f)]
   L(line,col+'77',9);L(line,cream,2.5);glow(line[2],line[3],34,col)
  }else{at(q.X,q.Y);c.globalAlpha*=clamp(2.8-f);D(0,0,15*f,null,col,4);star(0,0,23,col,6);end()}
 }
}
