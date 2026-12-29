import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from '../art.mjs'
import {teams} from '../levels.mjs'
import {stamp} from '../actors.mjs'
import {hero,tankPos,tanks,air,hit,smash,bounce} from './action.mjs'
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
function turret(v,k,a,r,t){
 at(0,0,a)
 for(let j of v===1?[-1,1]:v===2?[-1,0,1]:[0]){
 at(-r*9,j*(v===2?10:13))
 let len=[94,76,89,66][v],b=[7,6,4,13][v]
 R(14,-b,len-18,b*2,gr(0,-b,0,b,'#d7c89d',steel,'#393934'),ink,2,2.4)
 R(25,-b-3,27,b*2+6,steel,ink,3)
 R(len-18,-b-3,20,b*2+6,v===2?'#62e1e0':'#464748',ink,2)
 for(let i=0;i<3;i++)L([32+i*6,-b,32+i*6,b],ink,1.7)
 if(v===3)stripes(len-13,-b,9,b*2)
 end()}
 if(v===2){G(8,31,'#444845',ink,3);A(0,0,27,0,tau,'#60d6d3',3)}
 else if(v===3){R(-32,-29,64,58,'#79735e',ink,7,3);stripes(-29,-25,9,50)}
 else {G(v===1?8:10,34,v===1?'#a18b66':'#717451',ink,3);D(0,0,26,'#524d42',ink,2)}
 for(let j=0;j<8;j++)bolt(26*cos(j*PI/4),26*sin(j*PI/4),2)
 at(0,0,-a);flag(teams[k],0,0,35);end();end()
}
export function armor(t,art,shots){
 for(let [i,[v,y,k]] of tanks.entries()){
 let [x,Y]=tankPos(i,t)
 let last=shots.findLast(q=>q.t<=t&&q.source==='tank'&&q.k===i)
 let r=last?Math.pow(1-clamp((t-last.t)*4),2):0
 at(x+7*r,Y,.034*sin(t*.86+i))
 O(8,9,90,51,'#20162291',null);at(0,0,PI);c.drawImage(...art.treads[v]);end()
 for(let j of [-1,1]){
 glow(-54,24*j,48,'#ffe786',.45)
 if(i<4){at(-195,24*j,.045*j,.56,.37);c.drawImage(...art.beam);end()}
 if(t>10&&t<15||t>30&&t<35){for(let n=0;n<6;n++){let b=((t*1.7+n/6)%1);O(68+b*64,25*j+sin(n)*7,5+16*b,5+9*b,'#a4987a30',null)}}}
 R(34,-17,22,34,'#30302d',ink,3)
 for(let j=-2;j<=2;j++)L([38,j*6,53,j*6],pale,2)
 turret(v,k,PI+.1*sin(t*1.38+i),r,t);end()}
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
 L([40,-12,36,0,40,12],ink,4);L([103,0,145,0],cream,3);flag('FR',-34,0,41)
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
export function flight(t,art,above){
 for(let i=0;i<=3;i++){
 let [x,y,a]=air(t,i)
 if(x>1310||x<-1390||!i&&(t<8.8||t>21.5))continue
 at(x+(above?0:51),y+(above?0:84),a)
 if(!above){O(0,0,140,57,'#17142268',null);if(!i)D(25,0,123,'#17142225',null);end();continue}
 if(i)for(let s of [-1,1]){
 at(-97,21*s)
 glow(-24,0,63,'#8af8ff',.9)
 P([0,12,-186,0,0,-12],gr(0,0,-169,0,'#f9fffe','#2da8f788','#29e6eb00'),null)
 L([-3,0,-69,0],'#dcfff9',7);end()
 C([-9,s*118,-128,s*125,-330,s*91,-590,s*74],'#ebfaff54',5)}
 else {at(200,0,PI,.54,.5);c.drawImage(...art.beam);end()}
 c.drawImage(...(i?art.falcon:art.tilt))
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
export function people(t,art){
 let [a,b]=hero(0,t),[u,v]=hero(1,t)
 if(t>4.08&&t<6.95){
 let p=E(t,4.08,4.52)*(1-E(t,6.65,6.95)),s=M(a,u,p),z=M(b,v,p)
 L([a,b,s,z],ink,8);L([a,b,s,z],gold,4)
 D(s,z,6,'#e7b365')}
 for(let k=11;k>=0;k--){
 let [x,y]=hero(k,t),unwell=k===1&&t>=hit&&t<6.9,medic=t>=4&&t<7&&k===0
 let job=k<2&&t>20&&t<25.8
 at(x,y,unwell?.83*E(t,hit,3.45):.07*sin(t*5.3+k),k<2?1.17:.88)
 O(1,9,27,20,'#19131c7a',null)
 if(!unwell&&!medic&&!job){at(-18,11,PI+.09*sin(t*7+k),.63);c.drawImage(...art.gun[k%4]);end()}
 c.drawImage(...art.bodies[k][2+Number(unwell||sin(t*3.4+k)> .993)])
 if(unwell){
 for(let j of [-1,1]){at(-10+j*5,3);L([-3,-3,3,3],ink,2);L([-3,3,3,-3],ink,2);end()}}
 if(job){
 at(-21,3,-.82+.64*sin(20*t))
 R(-27,-3,35,6,'#c69950',ink,2);R(-35,-12,13,24,steel,ink,2);end()
 for(let j=0;j<4;j++)spark(-38-j*3,-8+11*sin(21*t+j),6,cream)}
 if(k<2){at(0,-45+sin(5*t)*2,-(unwell?.83:0))
 if(unwell||medic||t<2.6&&k===1){
 R(-27,-12,54,24,unwell?'#a53130':'#e0b154',ink,3);tx(unwell?'+':medic?'PULL!':'!',0,0,unwell?26:17,unwell?cream:ink,'center')}
 else flag(teams[k],0,0,32)
 end()}
 end()}
}
