import {phaseStrip,impact,damageTrack} from '../phases.mjs'
import {guns,ports,airflash,streaks,detonation,support} from './artillery.mjs'
import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from '../art.mjs'
import {teams,baseOrder} from '../levels.mjs'
import {stamp} from '../actors.mjs'
import {setFlags} from '../art.mjs'
import {sprites} from '../actors.mjs'
import {beforeFight,fxStamps} from '../animation.mjs'
import {terrain,defenses} from './fort.mjs'
import {monster} from './tusker.mjs'
import {vehicles,armor,people,flight,ward} from './crew.mjs'
import {camera,boar,hit,smash,bounce,choreograph} from './action.mjs'
export function init(make,world,flags){
 setFlags(flags,baseOrder);let base=terrain(make,world)
 let v=make(960,540);setContext(v.getContext('2d'))
 let g=c.createRadialGradient(480,270,80,480,270,568)
 g.addColorStop(0,'#10132900');g.addColorStop(.6,'#1e142318');g.addColorStop(1,'#151025b0')
 R(0,0,960,540,g,null)
 return {base,v,...sprites(make),...vehicles(make),...fxStamps(make)}
}
function burst(x,y,d,size,ice=false){
 if(d<0||d>1.5)return
 let col=ice?'#48f4ff':'#ffab39',p=E(d,0,.55)
 at(x,y,0,size/100)
 if(d<.39){c.globalAlpha=1-E(d,.03,.39);glow(0,0,212,col,.82);D(0,0,28+p*111,null,cream,9-8*p);star(0,0,75+p*46,ice?'#e0ffff':'#fff5b3',10);star(0,0,51,'#ffffff',8)}
 for(let i=0;i<14;i++){
 let a=i*2.399,distance=26+31*sin(i*431.1),r=(51+distance)*E(d,0,.74)
 let u=cos(a)*r,v=sin(a)*r-d*29
 c.globalAlpha=(1-E(d,.19,1.22+.2*sin(i)))*.62
 if(d>.1&&!ice){O(u,v,12+23*p,12+19*p,i%2?'#5b4b44':'#382d35','#3d2e31',1.5);O(u-5,v-7,9+14*p,7+12*p,'#c7b3956b',null)}
 c.globalAlpha=1-E(d,.12,.56)
 if(d<.5){D(u,v,24*(1-E(d,.13,.49)),col,null);D(u*.89,v*.89,16*(1-p),cream,null)}
 if(d<.72){c.globalAlpha=1-E(d,.14,.67);L([u*1.2,v*1.2,u*1.7,v*1.7],ice?'#acffff':gold,2.6);spark(u*1.72,v*1.72,5,cream)}}
 end()
}
function dust(t){
 for(let [a,x,y] of [[hit,0,0],[smash,-8,-179],[bounce,28,0],[36.02,-329,0]]){
 let d=t-a;if(d<0||d>2)continue
 burst(x,y,d,144,a===bounce)
 for(let i=0;i<32;i++){
 let m=i*2.39,p=E(d,0,.64+.38*(i%4)),r=(99+42*(i%6))*p
 at(x+r*cos(m),y+r*sin(m)-62*sin(PI*p),i+p*9)
 c.globalAlpha=1-E(d,1,1.95)
 R(-6,-5,7+i%13,6+i%8,i%2?'#aa8057':'#464239',ink,2);end()}
 }
 if(t>smash){
 for(let i=0;i<12;i++){
 let s=(t*.55+i/12)%1,x=-30+46*sin(i*402)+48*s
 at(x,-209-s*122-28*sin(i))
 c.globalAlpha=(1-s)*.58;D(0,0,13+27*s,'#342a32',null);end()
 spark(x-43,-171-65*s,6*(1-s),gold)}
 glow(-13,-179,121,'#ff5121',.55+.18*sin(15*t))
 for(let i=0;i<16;i++){at(-55+i*6,-172+17*sin(6.9*i),sin(i)*.4)
 let b=17+13*sin(t*13+i*4);P([-10,5,0,-b,10,1],i%2?'#ff9834':'#ffdf6d',null);end()}}
}
function effects(t,a,sim){
 for(let q of sim.shots){
 if(q.t>t)break
 if(q.cost)continue
 if(q.landing+.64<t)continue
 let d=t-q.t,k=clamp(d/q.span),s=q.source,cold=s==='arc'||s==='jet'||s==='tank'&&q.k===2,heavy=q.cost
 let {x,y,X,Y}=q,dx=X-x,dy=Y-y

 if(k<1){
 let off=s==='arc'?136:heavy?41:0,u=M(x,X,k),v=M(y,Y,k)-off*4*k*(1-k),w=max(0,k-(heavy?.09:.35))
 let fx=M(x,X,w),fy=M(y,Y,w)-off*4*w*(1-w)
 let tri=[fx,fy,u,v]
 if(s==='guard'){
  let ice=q.k%4===2
  L(tri,ice?'#60ebff70':'#ff9b3482',7)
  L(tri,ice?'#b3fcff':'#ffea99',2.7)
  L([M(fx,u,.68),M(fy,v,.68),u,v],'#fffeeb',3.4)
  D(u,v,3.1,'#fffbe7',null)
  continue
 }
 L(tri,cold?'#4ef9ff84':'#f9ac3065',heavy?13:6)
 L(tri,cold?'#bffffb':'#fff8b7',heavy?4:2)
 if(heavy){glow(u,v,33,cold?'#5eeeff':'#fe9926',.93);D(u,v,6,cream,ink,1)}
 if(d<.08&&s!=='rim'){
 at(x,y,atan2(dy,dx),heavy?1.12:.47);c.globalAlpha=1-d/.12
 c.drawImage(...a.blast);P([-1,0,34,19,21,6,70,0,29,-6,36,-16],cream,null);end()}
 }else if(heavy)burst(X,Y,t-q.landing,s==='jet'?103:s==='arc'?62:43,cold)
 else if(t-q.landing<.125){
 let p=clamp((t-q.landing)*8)
 at(X,Y,q.t*13);c.globalAlpha=1-p;glow(0,0,41,'#ffaf47',.78);star(0,0,14,cream,6)
 for(let i=0;i<4;i++){c.rotate(1.57);L([10+p*21,0,19+p*23,0],gold,2.4)}end()}
 }
 if(t>bounce&&t<bounce+1.45){
 let p=E(t,bounce,bounce+1.45);at(24,0,0,1,.8);c.globalAlpha=1-p
 for(let i=0;i<3;i++)D(0,0,max(.01,27+410*p-i*56),null,i===2?cream:'#70ead9',6+3*i)
 end()
 at(-10-137*p,-236*p,7*p,1-p*.45);P([-5,-10,43,-19,54,-46,52,0,4,29],cream,ink,4);end()}
 if(t>24.5&&t<37.5){
 let p=E(t,24.5,25.4)*(1-E(t,37,37.5))
 at(0,0);c.globalAlpha=p
 for(let j=0;j<3;j++){
 let pts=[];for(let i=-10;i<=10;i++)pts.push(54-31*(1-abs(i)/10)+9*sin(i*372+floor(t*15)*6.61+j*33),i*10)
 L(pts,'#64ffed60',11);L(pts,'#bcffff',1.8)}
 end()}
}
function overlay(t,sim){
 let danger=1-E(t,8,12)
 if(danger>0){let a=.12+.08*sin(t*12)
 R(0,0,1920,244,gr(0,0,0,234,'rgba(255,50,22,'+a*danger+')','#ff432100'),null)}
 const hp=t<hit?100:t<smash?37:t<24.5?21:21+floor(26*E(t,24.5,25.45))
 const n=sim.contacts.findLastIndex(q=>q.landing<=t)+1
 let boss=100-100*sim.damage[n]
 phaseStrip(12,t,108)
 function label(x,y,w,h){
 R(x+5,y+5,w,h,'#18142166',null,3)
 R(x,y,w,h,'#efe0b9',ink,4,3)
 for(let i=12;i<h;i+=10)L([x+3,y+i,x+w-3,y+i],'#8261412c',1)
 for(let j of [9,w-9])bolt(x+j,y+8,3)}
 label(68,47,232,79);tx('WEST GATE',85,76,34,ink);tx('24 COUNTRIES',86,105,21,'#70452a')
 label(1554,47,294,65);tx('GATE',1572,79,24,ink)
 R(1627,68,143,23,'#393337',ink,1);R(1629,70,139*hp/100,19,hp>42?'#7b9645':'#cf4a36',null)
 tx(hp+'%',1831,79,22,ink,'right')
 R(710,46,500,61,'#25252ae9',ink,5,3);tx('THE TUSKER',733,76,29,cream)
 R(876,65,316,23,'#46323b',ink,4);R(879,68,310*boss/100,17,'#e15637',null)
 for(let i=1;i<8;i++)L([879+i*38.75,68,879+i*38.75,84],ink,1.5)
 let lines=[[0,2.42,'BRACE FOR IMPACT!','WEST GATE'],[2.97,6.48,'PULL HIM OUT!','GATE BREACHED'],[8.77,10.15,'BUNKER LOST','FALL BACK'],[10.32,12.28,'GET JAPAN INSIDE','FIELD HOSPITAL'],[14.27,15.67,'BACK ON YOUR FEET','JAPAN'],[15.67,17.65,'AIR COVER','WEST GATE'],[17.83,19.54,'SOUTH BUNKER','HOLD THE LINE'],[19.8,23.6,'REBUILD THE LINE','SHOCK GATE'],[24.8,26.45,'SHIELD ONLINE','GATE 17'],[26.84,28.12,'SKY PATROL','FIRST PASS'],[28.32,29.24,'BRACE!','SECOND CHARGE'],[30.3,32.36,'ARMOR CRACKED','COUNTERPUSH'],[33.85,35.92,'ALL UNITS','COUNTERATTACK'],[36.86,39.81,'IT’S STILL MOVING','HOLD THE LINE']]
 for(let [a,b,l,s] of lines)if(t>=a&&t<b){
 let f=(a===0?1:E(t,a,a+.19))*(1-E(t,b-.22,b))
 at(960,908+(1-f)*47);c.globalAlpha=f
 let w=max(310,l.length*22+63)
 R(-w*.5,-31,w,69,'#22262bef',ink,5,3)
 R(-w*.5,-31,8,69,a>=19&&a<27?'#57e5cf':'#e85234',null)
 tx(l,1,-6,36,cream,'center');tx(s,1,22,18,gold,'center');end()}
 label(405,978,1110,57)
 for(let k=0;k<24;k++){
 let shot=sim.lanes[k]?.findLast(s=>s.t<=t)
 let x=442+45*k
 flag(teams[k],x,1006,37)
 if(shot&&t-shot.t<.25){
  let pulse=1-E(t-shot.t,.035,.25)
  R(x-20,1023,40,5,'#49372b',null,1);R(x-20,1023,40*pulse,5,'#f08424',null,1)
 }}
}
export function movie(ctx,art,armorMode){
 const sim=choreograph();sim.heavy=sim.shots.filter(s=>s.cost)
 sim.contacts=sim.shots.filter(q=>q.dest==='boar'&&q.landing<=40).sort((a,b)=>a.landing-b.landing)
 sim.contacts.push({landing:40,cost:1,finish:true})
 sim.damage=damageTrack(sim.contacts.map(q=>impact(12,q.landing,q,armorMode)))
 function draw(f,clean=false){
 let t=clamp(f/2400)*40,[x,y,z]=camera(t)
 setContext(ctx);c.resetTransform();c.imageSmoothingQuality='low'
 c.drawImage(art.base,x+1360-960/z,y+795-540/z,1920/z,1080/z,0,0,1920,1080)
 at(960-z*x,540-z*y,0,z)
 defenses(t);guns(t,sim)
 at(-1250,-1450);beforeFight(art,sim,t);end()
 armor(t,art,sim.batteries)
 flight(t,art,false)
 monster(t,art,sim.shots)
 effects(t,art,sim)
 ports(t,sim)
 streaks(t,sim,false)
 for(let q of sim.heavy)detonation(q,t)
 dust(t)
 ward(t);people(t,art,sim.lanes)
 flight(t,art,true);streaks(t,sim,true);airflash(t,sim)
 end()
 c.drawImage(art.v,0,0,1920,1080)
 if(!clean)overlay(t,sim)
 }
 return {draw,sim}
}

