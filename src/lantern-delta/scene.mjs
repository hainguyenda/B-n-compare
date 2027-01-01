import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from './art.mjs'
import {jam,hero,path,threat} from './field/action.mjs'
import {teams,levels} from './levels.mjs'
import {pulse} from './field/crew.mjs'
import {burst} from './field/stage.mjs'
import {broodVent} from './phases.mjs'
import {monster} from './boss.mjs'
import {bounds,mobilized} from './operations.mjs'
export const sectors=bounds
export function local(d,x=d.bx,y=d.by){
 let [h,v,r]=sectors[d.lanes[0]]
 return [(x-h)*cos(r)+(y-v)*sin(r),(y-v)*cos(r)-(x-h)*sin(r)]
}
export function view(d,t){
 let [x,y]=local(d),[mx,my]=local(d,2000,1450),q=d.id,side=q%2?1:-1
 let z=q===8?1.75:2.85
 const tours=[
 [[19,-330,74,1.33],[23,-186,-176,2.09],[29,35,52,2.5],[34,-184,142,1.77],[40,-405,0,1.19]],
 [[19,-140,-128,1.96],[25,-456,-14,1.45],[30,20,10,1.5],[34,-20,118,1.7],[39,-283,12,1.25]],
 [[19,242,75,1.35],[24,-288,12,1.64]],
 [[19,93,118,1.21],[22,-280,224,1.88],[27,-57,-11,1.17],[32,116,-280,1.92],[37,-378,18,1.23],[43,167,146,1.54]],
 [[19,175,-97,1.35],[24,348,114,1.79],[27,-20,115,1.21],[32,-260,18,1.94],[36,74,-68,1.4],[42,-319,-10,1.2],[47,20,149,2.06]],
 [[19,212,-66,1.39],[22,2,-140,1.99],[26,-110,9,1.26]],
 [[19,175,-15,1.42],[24,-381,150,1.43],[27,-102,10,1.23],[32,-89,-150,2],[35,60,3,1.12],[39,223,182,1.81],[46,-266,14,1.55]],
 [[19,-233,119,1.37],[23,-300,-413,1.87],[27,-145,0,1.04],[32,-267,28,2.21],[37,61,97,1.55],[42,-243,346,1.42],[47,-224,12,1.62]],
 [[19,-265,-331,1.79],[22,-280,-140,1.7],[27,-110,11,1.1]],
 [[19,142,-178,1.69],[23,340,-342,1.98],[27,121,-35,1.06],[31,-332,121,1.52],[34,-112,15,1.12],[41,153,242,2.1],[47,-454,-11,1.25]],
 [[19,157,-293,1.65],[23,373,-279,1.37],[28,57,18,1.1],[33,-322,64,1.44],[39,-73,221,2.03],[43,-300,-83,1.73],[50,95,-15,1.13]],
 [[19,224,-52,1.57],[24,410,301,1.94],[27,8,0,1.16],[31,-331,-132,1.56]],
 [[19,272,64,1.42],[24,-343,-133,1.38],[27,28,0,1.08],[32,76,207,1.83],[36,-377,59,1.33],[41,112,-233,2.04],[46,-134,67,1.28],[51,212,0,1.04]],
 [[19,168,12,1.24],[23,-236,71,2.19],[28,-96,3,1.09],[33,146,-75,1.37],[39,586,-131,1.56],[43,-207,-8,1.37],[49,-11,128,2.09],[53,-249,0,1.37]],
 [[19,175,-108,1.41],[24,-404,0,1.27],[27,94,8,1.02],[31,-82,189,1.89],[34,61,-23,1.05]]
 ]
 let keys=[[0,mx,my,.84],[2.7,x,y,1.64],[5,x,y,z],[8.1,x+19,y-15,z*.9],[11,130,side*73,1.59],[13,-58,side*19,2.1],[16.3,q<4?-133:183,0,q<4?1.46:1.03],...tours[q-1]]
 if(d.boss&&q!==12){
  let v={3:[[0,-520,0,1.21],[6,-291,0,1.83],[10,-60,0,2.15],[15,43,-130,1.49],[21,-77,90,2.1],[25,65,56,1.27],[30,-123,15,1.56],[34,-183,0,1.24]],6:[[0,-507,0,1.27],[6,-555,137,1.52],[11,-170,-64,1.35],[15,-347,-149,1.99],[21,47,12,1.14],[24,-152,106,1.56],[30,-190,-105,1.35],[34,121,0,1.05],[38,-278,14,1.68]],9:[[0,-457,8,1.61],[6,-326,-50,2],[12,-80,88,1.27],[17,-295,50,1.98],[21,145,2,1.19],[26,-326,-101,1.48],[31,-200,169,1.54],[37,-28,5,1.11],[41,-313,14,1.57]],15:[[0,-485,0,1.18],[5,-563,0,1.46],[10,-149,39,1.19],[14,-110,-49,1.28],[18,-349,-111,1.36],[22,-191,0,1.09],[26,-105,26,1.24],[31,-379,111,1.53],[35,-98,0,1.09],[40,134,-44,1.39],[44,-103,34,1.03],[48,-302,-30,1.62],[51,-138,0,1.09]]}[q]
  for(let [h,...r] of v)keys.push([d.bossAt+h,...r])
 }
 if(q===15)keys.push([92.8,-195,0,1.31],[106,750,0,.92])
 else if(q===12)keys.push([35,-204,7,1.83])
 else keys.push([d.len-7.3,-217,0,1.39],[d.len-5.3,-127,9,1.35],[d.len-1,mx,my,.84])
 let [a,b,m]=path(t,keys),j=0
 for(let h of [d.id===15?92.8:d.len-7.2,...({3:[40,51,61],6:[36,44,52,60,66],9:[42,56,67],15:[48,61,74]}[q]||[])])if(t>=h&&d.boss)j+=12*Math.exp(-5*(t-h))
 return [a+j*sin(112*t)+4*sin(t*.87),b+j*cos(87*t)+5*cos(t*.74),m]
}
import {pair} from './relay.mjs'
export function squad(t,art,s){
 const a=pair(s.d,t)
 for(let k=0;k<s.n;k++){
  if(a&&(a.left===k||a.right===k)||mobilized(s.ops,k,t))continue
  if(s.d.id===15&&k<2&&t>=84||s.away?.(k,t))continue
  let newPair=k>=s.n-2
  if(newPair&&t<(s.d.id===1&&k===0?8.8:s.d.deploy))continue
  if(s.d.id===5&&k===0&&t>=s.d.breach&&t<s.d.deploy+3)continue
  let [x,y]=hero(k,t,s.n),q=s.lanes[k].findLast(v=>v.t<=t)
  if(a&&x<380)y=M(y,(k%2?1:-1)*(174+abs(y)*.61),a.close)
  let sc=M(newPair?1.18:1,k<2?1.17:1,s.d.id===12&&t<=35?E(t,32,34.9):0),down=jam(s.d,t,k)||s.d.id===14&&t>=s.d.breach&&t<44&&k%4===2
  let r=sectors[s.d.lanes[0]][2]
  let kick=pulse(t,q,art,k,sc,x,y,!down&&t<s.d.len-5)
  if(s.d.id===15&&t>86.8&&t<94.2&&x<190&&abs(y)<135)y+=(y<0?-1:1)*74*E(t,86.8,88.2)*(1-E(t,92.8,94.1))
  if(s.d.id===15&&t>96.2)y-=abs(sin(t*8.5+k*1.7))*11*E(t,96.2,97)
  at(x+kick*3,y,-r+.038*sin(t*9+k),sc*(1-.04*kick),sc*(1+.03*kick))
  O(0,9,27,20,'#22152388',null)
  at(0,0,0,q&&t-q.t<.33&&cos(q.angle+r)>0?1:-1,1);c.drawImage(...art.bodies[k][2+Number(sin(4*t+k)>.993||down)]);end()
  if(down){G(6,31,'#3c285788','#e7a5ff',3,t);tx('!',0,-38,24,gold,'center')}
  else if(newPair)flag(teams[k],0,-41,33)
  end()
 }
}
export function enemy(s,t){
 if(!s.boss)return
 let d=s.d,h=t-d.bossAt,b=s.boss
 if(h<0){if(h>=-3.5)monster(s,t,{hits:0});return}
 let [x,y]=b.local(min(b.hit,t))
 if(t<b.hit){
 if(d.id===3){
  for(let [i,beat] of [10,21,31].entries()){
   let p=h-beat
   if(p< -2.4||p>3.8)continue
   if(p<0){at(x,y);let r=E(p,-2.4,0);c.globalAlpha=.36+.16*sin(t*19)
    P([0,-27,-x,-50,-x,50,0,27],'#ff4b36',null);for(let k=0;k<3;k++){let v=-x*((t*1.9+k/3)%1);L([v-19,-24,v,0,v-19,24],cream,6)}end()}
   else{burst(-12,y,p,134,i===2)
    at(0,i===1?112:0);c.globalAlpha=1-E(p,2,3.7)
    for(let j=0;j<15;j++){let a=j*2.41,r=E(p,0,.55)*102;at(r*cos(a),r*sin(a),p*4);R(-9,-9,18,18,j%2?gold:'#736451',ink,2);end()}end()}
  }
 }
 if(d.id===6)for(let beat of [7,15,23,31,37]){
  let p=h-beat;if(p< -1.8||p>2.5)continue
  let [a,b]=threat(d,beat)
  let [dx,dy]=broodVent(beat);at(a+dx,b+dy,0,1);c.globalAlpha=1-E(p,.45,2.5)
  for(let j=0;j<7;j++){at(80*E(p,-.5,.8),19*(j-3),p*j*.2)
   O(0,0,20,14,'#773a69',ink,3);D(2,1,9,'#c9ed63',null);end()}
  if(p>=0)D(0,0,60+65*p,null,'#d2f865',4)
  end()}
 if(d.id===9){
  for(let beat of [6,12,18,26,31,37]){
   let p=h-beat;if(p<0||p>3)continue
   let [a,b]=threat(d,beat)
   at(a,b);c.globalAlpha=1-E(p,1,3)
   for(let i=0;i<4;i++)D(0,0,44+167*p+11*i,null,i===1?'#d0ffff':'#84d5ed85',i===1?7:11)
   end()}
  let a=E(h,10,12)*(1-E(h,16,19))
  if(a){at(-310,-125);c.globalAlpha=a
   R(0,0,445,250,gr(0,0,436,0,'#287aabc2','#299ed970'),null)
   for(let i=0;i<20;i++){let u=445*((t*.78+.19*i)%1);L([u,12*i,u+12,12*i+6,u+21,12*i+3],'#d1ffff96',3)}
   end()}
 }
 if(d.id===15)for(let [i,h0] of [9,22,35].entries()){
  let a=h-h0;if(a< -2||a>4.6)continue
  glow(x,y,307,'#db61ff',.72)
  if(a<0){D(x,y,100-81*a,null,'#fbb6ff',5);continue}
  for(let k=i;k<s.n;k+=3){
   if(mobilized(s.ops,k,t))continue
   let [u,v]=hero(k,t,s.n),m=(x+u)/2
   let pts=[x,y,m-60,M(y,v,.4)+19*sin(t*28+k),m+34,M(y,v,.53)-26,m+27,M(y,v,.58)+17,u,v]
   L(pts,'#992ce463',7);L(pts,'#ffcdffb0',2)
  }
 }
 }
 let hits=b.marks.findLastIndex(v=>v<=t)+1
 monster(s,t,{hits})
 if(t>=b.hit&&d.id!==15)for(let j=0;j<6;j++)burst(x+90*cos(j*2.4),y+79*sin(j*2.4),t-b.hit-.12*j,125,j===4)
}


