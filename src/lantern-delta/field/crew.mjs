import {marks} from './marks.mjs'
import {pose} from './artillery.mjs'
import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from '../art.mjs'
import {teams} from '../levels.mjs'
import {stamp} from '../actors.mjs'
import {hero,armed,roll,tankPos,tanks,air,hit,smash,bounce} from './action.mjs'
import {stripes} from './fort.mjs'
const pale='#d2c191',steel='#676960',cool='#52676c'
function tankBody(v){
 let f=['#798252','#9f794c','#536974','#6b694c'][v]
 let m=gr(-64,-33,43,28,pale,f,'#464c41')
 let a=[70,62,77,64][v],w=[38,42,31,35][v]
 for(let j of [-1,1]){
 at(0,0,0,1,j)
 R(-a,w-17,2*a,23,'#343435',ink,6,3)
 for(let x=-a+4;x<a-7;x+=8){
 R(x,w-15,7,18,'#4d4942',ink,1,1)
 L([x,w-12,x+5,w-12],pale,1.3)}
 end()}
 P([-a,-w+14,-a+12,-w,a-23,-w,a-3,-w+13,a-3,w-13,a-23,w,-a+12,w,-a,w-14],m,ink,3)
 for(let j of [-1,1]){
 at(0,0,0,1,j)
 for(let x=-a+12;x<a-32;x+=23){
 R(x,w-11,20,12,f,ink,2,1.6);L([x+3,w-9,x+15,w-9],pale,1.8);bolt(x+15,w-3,1.8)}
 R(-a+2,6,15,16,'#484e40',ink,2)
 for(let i=0;i<4;i++)L([-a+5,9+i*3,-a+14,9+i*3],pale,1)
 R(a-13,w-19,12,13,cream,ink,3)
 if(v===1||v===2)R(-a+2,w-4,34,12,v===2?'#5a8c88':'#a4603f',ink,3)
 end()}
 R(-a+21,-21,23,42,'#42453d',ink,2)
 for(let i=-17;i<=17;i+=5)L([-a+24,i,-a+5+33,i],'#95917a',2)
 if(v===0){P([37,-13,61,0,37,13],pale,ink)}
 if(v===3){P([54,-28,73,-41,86,-21,83,23,72,41,54,27],steel,ink,3);stripes(63,-21,13,42)}
 if(v===2){R(-78,-18,23,36,'#303138',ink,2);for(let j=-1;j<=1;j++)R(-74,10*j-2,13,4,'#80ded6',null)}
}
export function vehicles(make){
 return {treads:[0,1,2,3].map(k=>stamp(make,200,114,()=>tankBody(k),2)),tilt:stamp(make,382,239,()=>airframe(0),2),falcon:stamp(make,359,290,()=>airframe(1),2)}
}
export function turret(v,k,a,r,t,turn=0){
 at(0,0,a)
 for(let j of v===1?[-1,1]:v===2?[-1,0,1]:[0]){
 at(-r*9,j*(v===2?10:13))
 let len=[111,93,102,87][v],b=[7,6,4,13][v]
 R(14,-b,len-18,b*2,gr(0,-b,0,b,'#d7c89d',steel,'#393934'),ink,2,2.4)
 R(25,-b-3,27,b*2+6,steel,ink,3)
 R(len-18,-b-3,20,b*2+6,v===2?'#62e1e0':'#464748',ink,2)
 for(let i=0;i<3;i++)L([32+i*6,-b,32+i*6,b],ink,1.7)
 if(v===3)stripes(len-13,-b,9,b*2)
 R(len-6,-b-1,5,2*b+2,marks[tanks.findIndex(z=>z[2]===k)][2],ink,1,1)
 end()}
 if(v===2){G(8,31,'#444845',ink,3);A(0,0,27,0,tau,'#60d6d3',3)}
 else if(v===3){R(-32,-29,64,58,'#79735e',ink,7,3);stripes(-29,-25,9,50)}
 else {G(v===1?8:10,34,v===1?'#a18b66':'#717451',ink,3);D(0,0,26,'#524d42',ink,2)}
 for(let j=0;j<8;j++)bolt(26*cos(j*PI/4),26*sin(j*PI/4),2)
 at(0,0,-a-turn);flag(teams[k],0,0,35);end();end()
}
import {mobilized} from '../operations.mjs'
export function armor(t,art,shots,d,ops){
 for(let [i,[v,y,k]] of tanks.entries()){
 if(mobilized(ops,i,t,true)||!shots["tank"+i]?.length)continue
 let born=roll(d,i);if(t<born)continue
 let [x,Y]=tankPos(i,t,d)
 if(d.id<15&&x<435){
  const h=t-d.len+5.55
  x+=235*E(h,0,1.16)*(1-E(h,3.53,5.35))
 }
 let [heading,kick,last,next]=pose(shots['tank'+i],t)
 let r=kick*1.72
 at(x+5*r,Y,.019*sin(t*.86+i))
 if(t-born<1){
  let p=E(t-born,0,1)
  R(-104,-59,208,118,'#222523',ink,8,4)
  for(let j of [-1,1]){
   at(0,j*(30+p*59));R(-103,-29,206,58,'#686959',ink,2,3)
   for(let z=-20;z<=20;z+=10)L([-100,z,100,z],'#464a42',3)
   stripes(-101,-j*21-4,202,8);end()
  }
  for(let s of [-1,1])stripes(-104,s*60-4,208,8)
  c.beginPath();c.rect(-110,-61*p,220,122*p);c.clip()
 }
 O(8,9,90,51,'#20162291',null);const turn=t<3.1?atan2(tankPos(i,t+.04,d)[1]-Y,tankPos(i,t+.04,d)[0]-x):PI
 at(0,0,turn);c.drawImage(...art.treads[v]);end()
 for(let j of [-1,1]){
 glow(-54,24*j,48,'#ffe786',.45)
 if(i<4){at(-195,24*j,.045*j,.56,.37);c.drawImage(...art.beam);end()}
 if(t>10&&t<15||t>30&&t<35){for(let n=0;n<6;n++){let b=((t*1.7+n/6)%1);O(68+b*64,25*j+sin(n)*7,5+16*b,5+9*b,'#a4987a30',null)}}}
 R(34,-17,22,34,'#30302d',ink,3)
 for(let j=-2;j<=2;j++)L([38,j*6,53,j*6],pale,2)
 turret(v,k,heading-.019*sin(t*.86+i),r,t,[0,PI,PI/2,-PI/2][d.lanes[0]])
 if(last&&t-last.t<.39){
 let p=E(t,last.t,last.t+.39)
 for(let j of [-1,1]){
 at(42+54*p,j*(32+21*p))
 c.globalAlpha=.66*(1-p)
 O(0,0,16+31*p,9+20*p,'#bf9d73',null);end()}
 }
 end()}
}
function airframe(type){
 if(type){
 for(let j of [-1,1]){
 at(0,0,0,1,j)
 P([-102,4,-122,36,-146,106,-88,96,-52,52,-16,52,-38,131,5,108,77,33,115,18,154,0],gr(-107,10,84,100,'#707b80','#acb2ac','#424d52'),ink,4)
 L([109,14,28,30,-31,111],ink,3);P([-22,111,4,96,68,32,6,53],'#92493b',ink)
 L([-118,72,-86,65,-60,46],cream,4)
 R(-103,12,140,21,'#48535a',ink,6,3)
 R(-115,13,28,19,steel,ink,2);L([-109,17,-109,28],ink,3)
 star(-14,88,16,cream,5,ink);end()}
 P([-110,-8,51,-25,158,0,51,25,-110,8,-84,0],'#8c9ca0',ink,3)
 O(52,0,43,15,gr(40,-14,49,18,'#203539','#76c4c8','#3d555f'),ink,3)
 L([40,-12,36,0,40,12],ink,4);L([103,0,145,0],cream,3);flag(teams[2],-34,0,41)
 }else{
 P([-162,-8,-44,-27,-28,-38,16,-44,75,-36,103,-23,119,-5,119,8,92,33,19,43,-26,37,-49,24,-162,8],gr(-64,-38,18,49,'#898c63','#636845','#414537'),ink,4)
 R(-158,-48,26,92,steel,ink,7,3);stripes(-130,-9,21,17)
 for(let j of [-1,1]){
 at(0,0,0,1,j);P([18,27,-32,90,-8,92,61,35],'#7b785a',ink,4)
 R(-47,64,65,17,steel,ink,4);R(-56,17,75,29,'#565744',ink,8)
 for(let n=-45;n<3;n+=8)L([n,25,n,39],pale,2)
 P([67,5,116,3,99,22,80,30,58,27],gr(60,0,109,22,'#182929','#76c5bf'),ink,3)
 L([78,7,70,26],ink,3);end()}
 R(-43,-15,58,30,'#39403b',ink,3);flag('JP',-16,0,34)
 }
}
export function flight(t,art,above,d){
 for(let i=0;i<=3;i++){
 let age=i?t-(i===3?31:24.4)-(i===2?2.9:0):t-9
 if(age<0||i&&d.id<10||!i&&age>12.5||i&&age>4.72)continue
 let [x,y,a]=air(t,i,d)
 if(x>1310||x<-1390||!i&&x>1300)continue
 let lift=E(age,.32,1.9);at(x+(above?0:51*lift),y+(above?0:84*lift),a,.55+.45*lift);c.globalAlpha=E(age,0,.39)
 if(!above){O(0,0,140,57,'#17142268',null);if(!i)D(25,0,123,'#17142225',null);end();continue}
 if(i)for(let s of [-1,1]){
 at(-97,21*s)
 glow(-24,0,63,'#8af8ff',.9)
 P([0,12,-186,0,0,-12],gr(0,0,-169,0,'#f9fffe','#2da8f788','#29e6eb00'),null)
 L([-3,0,-69,0],'#dcfff9',7);end()
 C([-9,s*118,-128,s*125,-330,s*91,-590,s*74],'#ebfaff54',5)}
 else {at(200,0,PI,.54,.5);c.drawImage(...art.beam);end()}
 c.drawImage(...(i?art.falcon:art.tilt))
 for(let j of [-1,1]){
 at(i?22:8,j*(i?72:76))
 R(-20,-9,53,18,'#484947',ink,3,3)
 R(17,-7,15,14,i?'#70e7f0':gold,ink,3,2)
 for(let b=-13;b<14;b+=7)L([b,-5,b,5],'#bcb793',2)
 end()}
 if(!i){
 for(let [u,r] of [[34,151],[-147,44]]){
 at(u,0,t*(r>55?19:26))
 D(0,0,r,'#21263717',null)
 for(let k=0;k<5;k++){
 c.rotate(tau/5)
 A(0,0,.82*r,-.5,.09,'#e5e7c42c',r*.26)
 P([0,-3,r*.8,-7,r,-3,r,5,r*.4,8,0,3],'#20232bbd',ink,1)
 R(.85*r,-4,r*.1,8,gold,null)}
 D(0,0,min(16,r*.24),steel);bolt(0,0,6);end()}
 glow(-140,-30,38,'#ff3218',.5+.5*sin(19*t))
 }
 end()}
}
function cross(x,y,size,color='#c94839'){
 at(x,y);R(-size,-size*.35,2*size,.7*size,color,null);R(-size*.35,-size,.7*size,size*2,color,null);end()
}
export function ward(t){
 // Cut away only the hospital roof. The bed and doorway remain fixed in map space.
 let open=E(t,10.6,11.35)*(1-E(t,16.3,16.92))
 at(405,353)
 if(open<1){
 R(-128,-112,256,39,'#38463e',ink,5,3)
 R(-121,-107,27,27,cream,ink,4);cross(-107,-94,9)
 tx('FIELD HOSPITAL',14,-93,22,cream,'center')
 }
 if(!open){end();return}
 c.globalAlpha=open
 R(-134,-113,270,205,'#353938',ink,5,4)
 R(-122,-80,244,154,'#7f9283',ink,5,3)
 for(let i=0;i<10;i++)for(let j=0;j<6;j++)R(-119+i*24,-78+j*25,23,24,(i+j)%2?'#afb7a1':'#a8b19c',null,1)
 R(-45,-109,164,32,'#43564f',ink,3)
 R(-42,-106,24,24,cream,ink,5);cross(-30,-94,8)
 tx('FIELD HOSPITAL',48,-94,18,cream,'center')
 for(let i of [1]){
 at(i*96,-51)
 R(-22,-24,45,53,'#55615c',ink,4,2);R(-19,-23,38,46,'#d9dcca',ink,2)
 for(let x of [-10,10]){R(x-9,-20,18,40,'#acbbaf',ink,2);D(x,6,2,ink,null)}
 end()}
 // Intake lane and sliding doors.
 R(-119,-112,69,86,'#94a99d',null)
 for(let i of [-1,1]){R(-87+i*36,-112,5,33,'#343938',null);D(-84+i*36,-99,4,'#cbf74a',ink)}
 R(119,-29,24,60,'#7a887d',ink,3)
 for(let j of [-1,1])R(121,-14+15*j+28*j*E(t,14.1,14.47)*(1-E(t,15.25,15.6)),13,28,cream,ink,3)
 for(let i of [-1,1])L([-94,-64+18*i,-84,-56+18*i,-74,-64+18*i],cream,3)
 for(let j of [-1,1]){
 let offset=30*(1-E(t,11.68,12.07))+30*E(t,14.65,15.2)*(1-E(t,16.1,16.35))
 R(-84-15+(16+offset)*j,-85,30,11,'#c4d7bc',ink,1)
 }
 at(24,0);R(-72,-75,118,43,'#182b29',ink,4)
 let h=E(t,12.12,14.48),col=h<.32?'#ff685c':h<.7?'#ffcc51':'#80ff96'
 cross(-56,-53,9,col)
 let pts=[]
 for(let i=0;i<=70;i++){
 let w=(i+960-t*33)%32,y=-59
 y+=w<4?sin(w*.785)*-3:w>9&&w<15?sin((w-9)*1.048)*10:0
 pts.push(-39+i,y)}
 L(pts,col,1.4);R(-39,-47,75,7,'#43514e',null,2);R(-39,-47,75*(.08+.92*h),7,col,null,1)
 end();D(82,-50,11,'#2b3b3a',ink,2);glow(82,-50,36,col,.48);D(82,-50,6,col,null)
 // Mattress, pillow, wheels and supply tray.
 R(-72,-20,134,73,'#18262460',null,9)
 R(-76,-27,135,67,'#758c84',ink,8,3)
 R(-70,-23,125,56,'#eff3d8',ink,7)
 R(-58,-20,33,50,'#f8faed','#a6ad9d',5,1)
 for(let y of [-28,40])R(-52,y-2,88,5,'#cedccf',ink,2)
 for(let j of [-1,1]){R(89*j-21,39,42,29,'#43514e',ink,4);R(89*j-20,35,40,26,cream,ink,3);cross(89*j,48,9)}
 // Animated overhead first-aid arm and scanner.
 let scan=E(t,11.96,12.43)*(1-E(t,14.34,14.73))
 let xx=67-76*scan+scan*24*sin((t-12.1)*5.6),yy=5
 L([103,2,96,20,xx,yy],ink,12);L([103,2,96,20,xx,yy],'#dbe1cb',8)
 D(103,2,9,'#8da694',ink);bolt(103,2,4)
 if(scan>0){glow(xx,yy,69,'#64ffc3',.52*scan)}
 R(-51,49,104,22,'#22332e',ink,4)
 tx(t<12.1?'ADMIT':h<.995?'TREATING':'STABLE',0,60,14,col,'center')
 end()
}
export function pulse(t,q,art,k,scale,x,y,active){
 let d=q?t-q.t:9,angle=q?q.angle:PI
 let kick=d<.14?sin(PI*clamp(d/.135))**2:0
 let a=PI+(angle-PI)*(1-E(d,.18,.49))+.031*sin(t*5+k)*E(d,.14,.24)
 if(active){
  at(x,y+11*scale,a,scale)

  if(d>=0&&d<.086){
   let p=1-d/.086
   at(55-8*kick,0,0,.53+.61*p)
   c.globalAlpha=p
   let ice=k%4===2
   at(16,0,0,.76);c.globalAlpha*=.6;c.drawImage(...art.blast);end()
   glow(14,0,35,ice?'#2ef4ff':'#ff8812',.73)
   P([0,0,16,8,11,18,28,8,44,13,36,4,62,0,36,-4,44,-13,22,-9,15,-19,14,-6],ice?'#65dffe':'#ffb923',null)
   P([0,0,17,6,14,10,24,4,49,0,23,-4,16,-9,18,-4],cream,null)
   end()
  }
  at(12-8*kick,0,0,.96)
  c.drawImage(...art.gun[k%4])
  R(38,-4,9,8,k%4===2?'#7ff7ff':'#a67144',ink,1)
  L([31,-3,42,-3],cream,1.2)
  end()
  if(d>=0&&d<.25){
   at(20-34*d*5,8+58*d+11*sin(PI*d*4),18*d)
   c.globalAlpha=1-E(d,.1,.25);R(-4,-2,8,4,gold,ink,1,1)
   end()
  }
  end()
 }
 return kick
}
export function people(t,art,lanes){
 let [a,b]=hero(0,t),[u,v]=hero(1,t)
 if(t>4.08&&t<12.2){
 let p=E(t,4.08,4.52)*(1-E(t,12,12.2)),s=M(a,u,p),z=M(b,v,p)
 L([a,b,s,z],ink,8);L([a,b,s,z],gold,4)
 D(s,z,6,'#e7b365')}
 for(let k=11;k>=0;k--){
 let [x,y]=hero(k,t),unwell=k===1&&t>=hit&&t<14.45,medic=t>=3.57&&t<16.18&&k===0
 let job=k<2&&t>19.94&&t<25.8
 let sc=k<2?1.17:1,q=lanes[k].findLast(q=>q.t<=t)
 let kick=pulse(t,q,art,k,sc,x,y,armed(k,t))
 let tilt=unwell?.83*E(t,hit,3.45)*(1-E(t,13.98,14.45)):.055*sin(t*5.3+k)+kick*.09
 if(unwell&&t>4.1&&t<12.2){
  at(x,y,tilt,1);c.globalAlpha=E(t,4.1,4.46)*(1-E(t,11.78,12.2))
  R(-42,-27,84,54,'#776243',ink,9,3);R(-35,-24,70,48,'#ccbb8e',ink,7)
  for(let j of [-1,1]){R(-46,24*j-2,92,5,'#bec1a5',ink,2);R(-35+70*(j+1)/2-3,-31,6,62,'#b74c2a',ink,1)}
  end()}
 at(x+kick*3,y,tilt,sc*(1-.035*kick),sc*(1+.03*kick))
 O(1,9,27,20,'#19131c7a',null)
 at(0,0,0,medic&&t<12?1:-1,1);c.drawImage(...art.bodies[k][(medic&&t<12?0:2)+Number(unwell||sin(t*3.4+k)>.993)]);end()
 if(unwell){
 for(let j of [-1,1]){at(-10+j*6,3);L([-3,-3,3,3],ink,2);L([-3,3,3,-3],ink,2);end()}}
 if(k===1&&t>12.45){
  R(-16,-22,29,10,'#fff1d3',ink,2,1.4);cross(-3,-17,4)}
 if(job){
 at(-21,3,-.82+.64*sin(20*t))
 R(-27,-3,35,6,'#c69950',ink,2);R(-35,-12,13,24,steel,ink,2);end()
 for(let j=0;j<4;j++)spark(-38-j*3,-8+11*sin(21*t+j),6,cream)}
 end()
 if(k===1&&t>12.09&&t<14.54){
  let sx=25*sin((t-12.1)*5.6)
  at(x+sx,y);c.globalAlpha=E(t,12.1,12.4)*(1-E(t,14.27,14.53))
  R(-10,-26,20,52,gr(-10,0,10,0,'#00ffc500','#55ffb669','#00ffc500'),null)
  L([0,-24,0,25],'#baffec',2);end()
  for(let i=0;i<3;i++){
   let w=(t*1.48+i*.32)%1;at(x+32+i*10,y+26-53*w);c.globalAlpha=sin(w*PI);cross(0,0,5,'#4ca764');end()}
 }
 if(k<2&&!(t>11.66&&t<15.23)){
 at(x,y-49+sin(t*5)*2)
 if(unwell||medic&&t<12||t<2.6&&k===1){
 R(-29,-13,58,26,unwell?'#a53130':'#e0b154',ink,3)
 if(unwell){cross(-16,0,8,'#fffad9');flag('JP',10,0,25)}
 else tx(medic?'PULL!':'!',0,0,medic?17:20,ink,'center')}
 else flag(teams[k],0,0,36)
 end()}
 }
}

