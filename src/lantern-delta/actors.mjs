import {c,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,fabric,spark,star} from './art.mjs'
import {target,crew,skiff} from './sim.mjs'
import {river} from './levels.mjs'
export function jewel(x,y,s,f=sea,lit=true){
 at(x,y,0,s)
 if(lit)glow(0,0,51,f,.47)
 poly([0,-27,17,-8,13,13,0,25,-13,13,-17,-8],f,ink,2.5)
 poly([-16,-8,0,-26,0,-6],cream,null)
 poly([0,-6,13,12,0,24],'#18466890',null)
 poly([0,-6,16,-8,13,12],'#195d7f75',null)
 poly([-16,-8,0,-6,0,24,-13,12],'#ffffff37',null)
 line([-14,-7,0,-5,15,-7],'#fff7dc',1.5);line([0,-25,0,22],'#fff4dd99',1.6)
 spark(-6,-6,7,'#fff');end()
}
export function boat(t,k){
 let [x,y]=skiff(t,k),[u,v]=skiff(t+.03,k)
 // Trailing foam follows the actual track, including the turn.
 for(let i=1;i<26;i++){
 let [a,b]=skiff(t-i*.039,k)
 if(i%4===0)oval(a,b,17+i*.68,7+i*.53,null,'#a3f3d58a',1.7)
 dot(a+sin(i*8)*20,b+cos(i*6.76)*18,1+(i%3),'#e2ffed96',null)
 }
 let ang=atan2(v-y,u-x)
 // Round the U turn rather than switching the entire sprite.
 let phase=k===2?t*.74-.92:t*.68+.5,dir=k===2?cos(phase):-sin(phase)
 ang=atan2(.19,dir)+.28*cos(.0053*(x-1430))
 at(x,y,ang)
 oval(7,5,79,37,'#0c344576',null)
 curve([-67,-16,-39,-39,48,-45,85,0,48,45,-39,39,-67,16,-70,0,-70,0,-67,-16],ink,4,'#a7552e')
 curve([-58,-14,-31,-32,48,-33,74,0,48,33,-31,32,-58,14,-62,6,-62,-9,-58,-14],ink,2,gold)
 oval(0,0,52,21,'#344555')
 for(let j of [-1,1]){at(-7,33*j,.1*j);rect(-34,-5,70,11,'#ce7442',ink,4);rect(-20,-5,15,11,cream,ink,1);end()}
 jewel(51,0,.55,gold)
 end()
}
function expression(code,t,k,aim,effort,focus){
 // Keep the flag upright. The eyes lead the prop by a few frames.
 let dx=cos(aim)*9,dy=sin(aim)*8
 let blink=1-ease(abs(((t*.78+k*.37)%3.12)-1.1),0,.086)
 let center=code==='VN'||code==='JP'||code==='BR'?10:6
 for(let j of [-1,1]){
 let x=j*9+dx*.78,y=dy*.4+center
 at(x,y,(focus?.23:-.09)*j)
 let h=max(1,(10-3.5*effort)*(1-.94*blink))
 if(blink>.8)arc(0,-2,6,.32,PI-.32,ink,3)
 else{oval(0,0,7.15,h,'#fffdf2',ink,2.8)
 if(focus)line([-6,-h*.9+j*1.4,6,-h*.9-j*1.4],ink,3)}
 end()
 }
}
export function actor(i,k,t,sim){
 let [x,y]=crew(i,t,k),code=sim.teams[k%sim.teams.length],sc=i===0?1.17:(i===7?.88:1)
 let phase=k*2.93,walk=sin(phase+t*(i===0?12:9)),hop=abs(walk)
 let act=sim.byActor[k].find(s=>s.t>t-.44&&s.t<t+.33)
 let aim=sim.d.a,effort=0,working=false
 if(act){
  let a=t-act.t
  let p=ease(a,-.33,-.07)*(1-ease(a,.11,.44))
  aim+=atan2(sin(act.ang-aim),cos(act.ang-aim))*p
  effort=ease(a,-.29,-.04)*(1-ease(a,.04,.32))
 }
 if(i===0&&t<5.6){
  aim=k%2?PI:0
  if(k===0){effort=ease(t,1.4,2.05)*(1-ease(t,2.93,3.7));working=t<3.8}
  if(k===1){let swing=ease(t,2.54,3.07)*(1-ease(t,3.07,3.31));aim+=swing*1.13-.18*ease(t,3.1,3.32)*(1-ease(t,3.32,3.68));effort=swing;working=true}
 }
 if(i&&k>=sim.teams.length-2&&t<4.5){
 let facing=atan2(sim.d.by-y,sim.d.bx-x)
 aim+=atan2(sin(facing-aim),cos(facing-aim))*(1-ease(t,3,4.5))
 effort=.6*(1+sin(t*8))*(1-ease(t,3,4.2))
 }
 let recoil=i===0&&k<2?ease(t,3.29,3.41)*(1-ease(t,3.41,3.8)):0
 at(x,y,0,sc)
 oval(5,8,34,29,'#171d325c',null);oval(1,5,28,25,'#181b3370',null)
 let bounce=i===0&&k<2?1-ease(t,1.87,2.38)+ease(t,3.4,4.3)*(1-ease(t,4.7,5.39)):.48
 at(-cos(aim)*effort*4,-3-hop*5*bounce-8*recoil,.064*walk*bounce+sin(t*2.3+k)*.027,.99+.045*effort,1+.036*hop*bounce-.08*effort)
 // A little fabric scarf and a carried lantern case.
 at(0,0,aim)
 poly([-16,-14,-38,-18,-47,-10,-42,-9,-51,0,-27,-5,-16,-1],k%2?'#e78436':'#1f8e94',ink,2.4)
 rect(-37,-17,17,37,'#9a592e',ink,5,2.7);rect(-38,-10,11,20,gold,ink,2);line([-34,-6,-34,6],cream,2)
 for(let j of [-1,1]){
 let ax=26+effort*7,ay=j*(18-3*effort)+walk*1.15
 curve([12,j*16,24,j*24,28,j*21,ax,ay],ink,9)
 dot(ax,ay,7.2,cream,ink,2.5)
 }
 end()
 dot(0,0,30,ink,ink,3)
 c.save();c.beginPath();c.arc(0,0,29.7,0,tau);c.clip()
 if(code==='VN'||code==='JP'||code==='BR'){
  rect(-31,-32,62,64,code==='VN'?'#ed262c':code==='BR'?'#138442':'#fffdf6',null)
  if(code==='VN')star(-2,-10,15,'#ffe345')
  if(code==='JP')dot(-1,-10,13,'#dc2042',null)
  if(code==='BR'){at(0,-5);fabric(code,65,52);end()}
 }else fabric(code,61,61)
 let shading=c.createRadialGradient(-9,-15,5,0,0,31);shading.addColorStop(0,'#ffffe713');shading.addColorStop(.62,'#19112e00');shading.addColorStop(.95,'#140e335d');shading.addColorStop(1,'#1111319a')
 dot(0,0,31,shading,null)
 arc(0,0,24,3.63,4.25,'#ffffff8a',3.4);dot(-11,-23,1.7,'#fff',null)
 c.restore()
 dot(0,0,30,null,ink,3.2)
 expression(code,t,k,aim,effort,i>0||working)
 at(0,0,aim)
 if(i===0&&k===1&&t<5.6){
 rect(24,-3,36,6,'#c68a4a',ink,2)
 rect(53,-16,13,32,'#5d7581',ink,3);rect(55,-11,10,21,gold,ink,2);screw(59,0)
 }else if(i!==0||t>=5.6){
 line([30,9,44,0],ink,7);line([30,9,44,0],gold,3);dot(43,0,9,'#865233');dot(43,0,6,k%2?sea:gold,ink,1.7);dot(42,-2,2.7,cream,null)
 if(effort>.2)glow(43,0,28,k%2?sea:gold,effort)
 }
 end();end();end()
}
export function shade(e,t){
 let [x,y]=target(e,t),p=t*7+e.phase,b=sin(p),a=cos(p)
 let wet=e.i>=7&&abs(y-river(x))<109&&abs(x-1430)>70
 at(x,y,0,e.size/20)
 if(wet)for(let q=0;q<2;q++)oval(0,2,24+5*q+b*3,18+5*q+b*3,null,'#ceffea99',1.6)
 else oval(4,7,22,18,'#24243861',null)
 at(0,-3-3*b,.13*a,1+.07*b,1-.07*b)
 let plum=e.id%3===0,form=e.id%5
 if(form===1||form===3){
 for(let j of [-1,1]){at(12*j,0,j*(.12+.34*sin(t*14+e.phase)),j,1)
 poly([0,-6,9,-14,21,-15,31,-8,25,-5,23,3,16,1,13,7,6,6,2,11],form===1?'#913b5e':'#5a4684',ink,2.2)
 line([0,2,12,-10,25,-9],'#c17091',1.6);line([12,-9,14,2],ink,1.3);end()}
 }
 for(let j of [-1,1]){
 at(14*j,7,j*(.37+a*.45))
 oval(3*j,3,6.3,12,plum?'#6b3456':'#342b51',ink,2)
 line([0,6,j*4,10],'#bf8fb2',1.4);end()
 }
 poly([-16,-5,-20,-22,-6,-15,0,-18,13,-15,20,-24,16,1],plum?'#863b66':'#503969',ink,2.5)
 oval(0,0,17,16,plum?'#673150':'#3c305a',ink,2.5)
 arc(0,-1,14,3.8,5.15,'#ad799e',2.1)
 if(form===0){poly([-18,-7,-19,-19,-7,-15,0,-28,7,-15,19,-19,18,-7,0,-2],'#b26855',ink,2.4)
 poly([-5,-13,0,-22,5,-13,0,-7],gold,ink,1.5)}
 if(form===2){arc(0,0,16,PI,2*PI,'#6a9f99',3.3);line([-13,-10,-8,-15,0,-13,8,-15,13,-10],ink,2.3)}
 oval(-1,2,14,9,'#1b1830',null)
 for(let j of [-1,1])oval(6*j,1,3,5,plum?'#ffbf56':'#ff668b',null,0,.35*j)
 poly([-6,9,0,12,6,9,0,17],plum?'#eba367':'#9d80c1',ink,1)
 end();end()
}

