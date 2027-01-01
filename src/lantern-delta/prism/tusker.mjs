import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from '../art.mjs'
import {teams} from '../levels.mjs'
import {stamp} from '../actors.mjs'
import {shell} from '../phases.mjs'
import {boar,hit,smash,bounce} from './action.mjs'
const flesh='#824954',skin='#673b4c',rim='#472c3e',rust='#ba6036',acid='#cefa54',bone='#fae6ad',bronze='#ab8560',steel='#5c5a57'
function tusk(j,broken){
 let p=broken?[88,62,117,76,132,80,139,72,155,103,144,99,119,110,94,107,69,79]:[82,52,112,76,135,84,162,77,180,55,198,14,195,59,182,94,159,116,120,125,85,111,61,86]
 P(p,gr(148,80,151,120,'#fff5cf','#cfb280'),ink,4.8)
 if(!broken){
 L([119,90,148,94,166,87,188,60],'#fffbe2',4)
 L([163,80,173,90,168,84,183,85],'#78644f',2)
 L([143,85,151,113,146,106,138,121],'#91714d',2)
 }
 P([71,58,107,75,88,114,56,94],steel,ink,4)
 L([78,62,102,76,87,105],bronze,4);bolt(83,85,5)
}
export function monster(t,art,shots){
 let [x,y,r]=boar(t),phase=t*8.6+E(t,26,29)*13
 let charge=E(t,1.1,2.5)*(1-E(t,hit,hit+.2))+E(t,26,29.4)*(1-E(t,29.45,30))
 let lost=E(t,bounce,bounce+.52),stun=E(t,bounce,bounce+.3)*(1-E(t,32,34))
 let shock=0;for(let q of shots)if(q.dest==='boar'&&t>=q.landing&&t<q.landing+.18)shock+=.55*(1-(t-q.landing)/.18)
 let jolt=0,rock=0
 for(let q of shots)if(q.cost&&q.dest==='boar'&&t>=q.landing&&t-q.landing<.24){
 let d=(t-q.landing)/.24
 jolt+=sin(PI*d)*(1-d)*12
 rock+=Math.sign(q.Y-y)*.037*sin(PI*d)
 }
 at(x-min(13,jolt),y,r+rock)
 O(-3,21,205,137,'#180e1c73',null)
 for(let s of [-1,1]){
 at(0,0,0,1,s)
 // Six furred limbs and metal cuffs move in alternating pairs.
 for(let k=0;k<3;k++){
 let a=phase+k*2+PI*(s>0?1:0),u=-105+k*79+22*cos(a)
 at(u,73+12*sin(a),.46*sin(a)-.4)
 P([-30,-20,-52,16,-46,55,-58,72,-41,70,-29,87,-1,81,21,53,20,26,33,3,8,-15],skin,ink,4)
 for(let i=-2;i<=0;i++)P([i*19,60,i*19+27,57,i*19+22,77,i*19+37,95,i*19+7,84],bone,ink,3)
 R(-42,29,68,25,steel,ink,4,3);for(let j=-33;j<26;j+=17)bolt(j,42,4);end()}
 for(let k=0;k<7;k++){
 at(-139+k*33,72+20*sin(k*.6),sin(phase*.2+k)*.09);P([-17,-14,-36,46,-7,31,13,3],k%2?rim:flesh,ink,3);end()}
 end()}
 // Layered haunch and spiny hide around the exposed, beating engine.
 O(-30,0,147,100,gr(0,-99,0,97,'#a76456',skin,rim),ink,5)
 for(let j of [-1,1]){
 at(0,0,0,1,j)
 for(let i=0;i<5;i++){
 at(-150+27*i,49+12*sin(i*.7),-.23)
 P([27,-26,25,28,-30,47,-16,23,-44,19,-1,-24],i%2?flesh:skin,ink,3.3)
 L([17,24,-17,40],rust,2)
 P([-6,6,-44,33,-16,-1],bone,ink,2);end()}
 for(let i=0;i<9;i++)D(-139+i*11,69+9*sin(i*1.9),2.5+i%4,acid,rim,2)
 end()}
 at(-77,0,.07*sin(phase))
 G(10,79,steel,ink,4);G(10,70,'#44353b',ink,4)
 for(let k=0;k<10;k++){
 at(0,0,k*tau/10)
 R(-10,48,20,22,'#966044',ink,4);bolt(0,60,4);end()}
 let hot=.4+.27*sin(t*5)+charge*.32
 D(0,0,46,'#71633e',ink,4);D(0,0,39,'#809533',ink,4)
 D(0,0,29+hot*5,acid,ink,3)
 for(let j=0;j<3;j++){at(0,0,j*tau/3+t);P([-7,-9,-11,-29,10,-21,7,-7],rim,null);end()}
 D(0,0,9,bone,ink,2)
 glow(0,0,100,'#bbfb44',hot*.43+lost*.3)
 for(let s of [-1,1]){
 at(0,s*lost*123,s*lost*1,1,s)
 c.globalAlpha=1-lost
 P([-30,8,31,9,53,45,12,66,-29,61,-57,47],gr(0,8,0,56,'#967955','#575252'),ink,4)
 L([-35,15,21,15,39,39],bronze,4)
 for(let j=-1;j<2;j++)L([-8+j*13,26,-17+j*13,46],rim,6)
 bolt(-40,42,4);bolt(24,47,4);end()}
 end()
 // Face, ears, jaw and ring. The broken tusk stays broken after the rebound.
 at(5*sin(phase)+13*charge-14*stun,5*cos(phase*.7),.035*sin(phase))
 O(64,0,95,88,gr(0,-80,0,80,'#bd795d',flesh,rim),ink,5)
 for(let j of [-1,1]){
 at(0,0,0,1,j)
 at(21,63,.22*sin(phase))
 P([-39,-13,-54,34,-89,59,-51,58,-37,77,-19,61,22,36,35,0],skin,ink,4)
 P([-26,4,-53,48,-22,42,11,24],rust,rim,2)
 L([-19,12,-31,31,3,19],rim,3);end()
 tusk(j,lost>.15&&j===-1)
 P([12,7,41,67,80,76,91,54,74,41,61,18],rim,ink,4)
 at(61,44,.55-.55*charge)
 O(0,0,23,14,'#281322',ink,3);O(4,0,17,10,stun?'#b6fff8':'#ff7037',ink,2)
 D(11,1,7,cream,null);D(15,-1,3,ink,null);glow(5,0,45,stun?'#56dbf2':'#ff3922',.6+charge*.24)
 end()
 L([4,72,37,64,44,58,65,60],rust,4)
 for(let k=0;k<4;k++)L([91+k*6,38-k*4,97+k*6,44-k*4],rim,2)
 end()}
 P([-43,-38,-2,-80,44,-67,71,-32,107,0,71,32,44,67,-2,80,-43,38,-25,0],gr(-30,-46,50,55,'#a07754','#726454','#544a44'),ink,4)
 L([-36,-35,-2,-74,42,-61,66,-30,99,0],'#d5a676',3)
 for(let s of [-1,1]){
 L([-24,31*s,13,56*s,36,40*s,65,25*s],ink,3)
 bolt(-19,34*s,4);bolt(18,60*s,4);bolt(52,24*s,4)
 P([-16,20*s,13,34*s,36,27*s,57,14*s],rim,ink,2)}
 if(lost>.02)L([-18,-58,9,-42,-3,-24,34,-9,23,15,48,14,43,45],ink,6)
 at(60,0);P([-59,-12,1,-17,47,0,-1,18,-59,10,-32,0],bone,ink,4);L([-41,-7,0,-9,26,0],cream,3);end()
 at(142+7*cos(phase),0)
 O(0,0,31,48,'#ae655e',ink,4)
 for(let s of [-1,1]){O(5,s*19,12,9,rim,ink,2);L([-20,s*13,-18,s*28,-11,s*34],'#f2986b',2)}
 A(25,0,17,-1.8,1.8,ink,12);A(25,0,17,-1.8,1.8,gold,6)
 end()
 if(stun>0)for(let j=0;j<3;j++){let a=2.09*j+t*4;star(60+cos(a)*82,sin(a)*74,stun*16,gold,5,ink)}
 end()
 shell(12,t)
 if(shock>0)glow(52,0,156,'#ff9b3a',.35*shock)
 if(charge>.05)for(let j of [-1,1]){at(-148,56*j,PI);c.globalAlpha=charge*.65;P([0,-8,124+43*sin(t*71),0,0,8],gr(0,0,170,0,'#faffbe','#c4ef4c00'),null);end()}
 end()
}

