// Local construction equipment, drawn above the work surface and below the crew.
import {c,ink,gold,cream,cos,sin,PI,tau,max,min,abs,floor,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,arc as A,ring as G,grad as gr,glow,screw,flag,spark,star,txt} from './art.mjs'
import {stripes} from './field/fort.mjs'
import {crate} from './map.mjs'
import {powerOff} from './encounters.mjs'
import {outlet} from './field/action.mjs'
const yellow='#eca630',light='#ffe585',blue='#68f5ff',mint='#84ffc5',iron='#556572',pale='#abbaae',red='#de5047'
function track(x,y,T){
 R(x-33,y-7,66,14,'#353439',ink,4,3)
 for(let i=0;i<8;i++){let u=x-31+((i*8+T*48)%64);L([u,y-5,u,y+5],'#7b7a71',3)}
}
function crawler(T,roller){
 O(4,7,47,32,'#261a2d6b',null)
 for(let i of [-1,1])track(0,21*i,T)
 R(-32,-18,62,36,yellow,ink,5,3)
 R(-23,-15,25,30,'#f8ca62',ink,3)
 R(-15,-11,14,22,'#365260',ink,2);L([-12,-7,-5,3],'#9dd8db',3)
 for(let i of [-1,1])D(25,12*i,3,cream)
 if(roller){
  for(let i of [-1,1])L([17,i*14,39,i*30],ink,6)
  R(29,-31,22,62,gr(29,0,51,0,iron,cream,iron),ink,4,3)
  for(let i=-2;i<=2;i++)screw(38,i*11)
 }else{D(12,0,15,iron);D(12,0,9,yellow)}
}
function boom(len){
 R(-6,-8,len+12,16,yellow,ink,3,3);L([2,-4,len-4,-4],light,3)
 for(let i=6;i<len-12;i+=14)L([i,5,i+7,-5,i+14,5],'#825625',2)
 screw(0,0,5);screw(len,0,5)
}
function weld(x,y,T){
 glow(x,y,35,blue,.86)
 for(let i=0;i<8;i++){
  let p=(T*3+i*.13)%1,a=i*2.39
  L([x+cos(a)*p*16,y+sin(a)*p*16,x+cos(a)*p*29,y+sin(a)*p*29],i%2?gold:cream,2)
 }
 spark(x,y,12,cream)
}
function modulePart(id,T){
 if([4,12,15].includes(id)){
  at(0,0,T*1.9)
  P([-28,-27,-12,0,-28,27,12,19,23,0,12,-19],iron,ink,3)
  A(0,0,32,-1.18,1.18,pale,7)
  for(let j of [-1,1])L([14,28*j,-13,0],ink,3)
  D(-12,0,6,red);end()
 }else if(id===5){
  R(-32,-24,64,48,cream,ink,4,3);R(-6,-18,12,36,red,null);R(-18,-6,36,12,red,null)
 }else if(id===14){
  R(-28,-20,56,40,iron,ink,3,3)
  for(let j of [-1,1])for(let i=-3;i<=3;i++)R(i*6-3,j*10-6,6,12,'#d78043',ink,2)
  P([5,-18,-9,3,0,3,-6,18,11,-3,3,-3],gold)
 }else if([3,8,9].includes(id)){
  G(12,28,iron,ink,3);D(0,0,20,pale)
  for(let i=0;i<8;i++){at(0,0,T*3+i*PI/4);R(7,-3,12,6,iron,ink,1);end()}D(0,0,7,gold)
 }else if([11,13].includes(id)){for(let i of [-1,1])crate(19*i,0,0,1)}
 else {
  R(-52,-13,104,26,iron,ink,3,3)
  for(let i=-4;i<=4;i++)L([11*i,-10,11*i,10],pale,3)
  for(let x of [-39,39])R(x-4,-14,8,28,gold)
 }
}
export function buildCrew(id,T,p,w,h){
 if(p<=0||p>=1)return
 const f=E(p,0,.1)*(1-E(p,.83,1))
 if(!f)return
 at(0,0);c.globalAlpha*=f
 const road=id===7||id===10
 if(road){
  let row=min(2,floor(p*3)),j=row%2?-1:1,x=j*M(-89,89,p*3-row),y=(row-1)*59
  at(x,y,j===1?0:PI);R(-abs(x+89*j),-27,abs(x+89*j),54,'#6c7165a1',null)
  for(let i=10;i<abs(x+89*j);i+=25)L([-i,0,-i-10,0],cream,4)
  crawler(T,true);end()
 }else{
  const side=[6,11,13,14].includes(id)?-1:1
  const x=side*(w*.72+22),y=h*.68,a=PI+.4+sin(PI*p*2)*.39
  at(x,y,0,side,1)
  crawler(T,false)
  at(12,0,a)
  const len=w*.62+15
  boom(len)
  at(len,0,-a+PI+1.15-.53*cos(PI*p*2));boom(h*.57)
  at(h*.57,0,-PI-1.15+.53*cos(PI*p*2))
  if(p<.28){
   R(-16,-16,32,31,'#a67535',ink,4,3)
   for(let i=-2;i<=2;i++)R(i*7-3,-23,6,12,pale)
   for(let i=0;i<6;i++)D(i*5-13,9+18*sin(i+T*7),4,'#a58258')
  }else{
   let drop=24*(1-E(p,.38,.77))
   L([-19,-drop,0,-drop-15,19,-drop],ink,3)
   at(0,-drop);modulePart(id,T);end()
   if(p>.63)weld(-15,10,T)
  }
  end();end();end();end()
 }
 end()
}
export function operate(id,T,d,t,w,h){
 const fresh=d.id===id,age=fresh?t-d.ready:100
 if([2,6].includes(id)&&age<4.6){
  let p=E(age,0,.6)*(1-E(age,2.45,4.6))
  R(-69,-49,138,98*p,'#211e21',ink,5)
  for(let j of [-1,1])R(-58,j*40-4,116,8,iron,ink,2)
  stripes(-53,-45+83*p,106,7)
 }
 if([4,12,15].includes(id)){
  at(0,0,0,.82);modulePart(id,T);end()
  for(let i=0;i<3;i++){let f=(T*.8+i/3)%1;A(0,0,42+50*f,T*1.9-.52,T*1.9+.52,'#71ffcd98',2)}
 }
 if(id===9||id===3||id===8){at(0,0,0,.76);modulePart(id,T);end()}
 if(id===5&&d.id===5&&age<5){glow(0,0,90,mint,.68+.24*cos(T*11));modulePart(5,T)}
 if(id===13){
  let f=T%2/2;D(0,0,20+100*f,null,'#82fddd92',3)
  L([-46,0,-22,0,-12,-13,0,17,9,-20,18,0,46,0],mint,4)
 }
 if(id===14){
  modulePart(14,T)
  for(let j of [-1,1]){let on=!powerOff(d,t)||j===1;D(39*j,0,8,on?mint:red);glow(j*39,0,28,on?mint:red)}
 }
 if(id===11||id===15){
  for(let j of [-1,1]){R(j*61-7,-29,14,58,ink);for(let k=0;k<3;k++)D(j*61,17*(k-1),5,k===(d.id===15&&t<d.len-7.2?0:2)?(k?mint:red):'#474d54')}
 }
}
export function fieldService(s,t,T){
 let {d}=s,age=t-d.ready
 if(d.id===1&&t>=d.dig&&age<0){
  for(let j of [-1,1]){
   let p=E(t,d.dig+(j+1)*1.55,d.dig+3+(j+1)*1.55)
   if(p>0){at(-8,184*j,0,p);G(8,56,iron,ink,4);D(0,0,37,'#31383e')
    at(0,0,PI*p);R(0,-8,82,16,pale,ink,2);D(0,0,24,iron);end()
    if(p<1)weld(30,0,T);end()}
  }
 }
 if(age<0)return
 if(d.id>=11||d.id===5||d.id===6){
  let kind=d.id===5?5:d.id===6?6:11
  let [x,y]=outlet(d,kind),q=(age%14)/14
  let f=E(q,.02,.44)*(1-E(q,.54,.96)),a=M(x,80,f),b=M(y,Math.sign(y)*140,f)
  at(a,b,Math.atan2(140*Math.sign(y)-y,80-x)+(q>.5?PI:0),.78)
  for(let i of [-1,1])track(0,21*i,T)
  R(-35,-18,72,36,kind===5?cream:'#69714e',ink,4)
  R(13,-15,15,30,'#4e6870',ink,3)
  if(kind===5){R(-15,-13,9,26,red,null);R(-24,-4,27,8,red,null)}
  else if(q<.45)crate(-12,0,0,1)
  else if(q<.53)weld(42,0,T)
  end()
 }
 if(d.id===14||d.id===15){
  let [x,y]=outlet(d,14)
  for(let j of [-1,1]){
   let on=!powerOff(d,t)||j===1
   let line=[x,y,x,184*j,0,j*184]
   L(line,'#131e268c',6)
   if(on){at(0,0);c.setLineDash([12,21]);c.lineDashOffset=-T*79;L(line,'#9affd7ae',3);end()}
  }
 }
}
