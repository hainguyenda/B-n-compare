import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt,seed,fabric} from './art.mjs'
import {teams,gates} from './levels.mjs'
import {crew} from './sim.mjs'
const metal='#555868',dark='#39333c',rim='#c6b886'
export function crawler(kind,frame){
 const walk=sin(tau*frame/8),fat=kind===7
 const hide=['#8b9968','#9c975c','#7b8a73','#998671','#a5a589','#858c69','#ac9363','#7e8465'][kind]
 const coat=['#485569','#803d39','#564360','#685242','#4b664d','#38495e','#975b36','#483f52'][kind]
 oval(0,3,20,16,'#211b255e',null)
 for(let j of [-1,1]){
 let u=walk*j*4,b=j*(12+1.2*walk)
 at(-11-u,j*6);rect(-9,-4,14,8,'#423636',ink,4);line([-6,-1,-3,2,-1,-2],'#877964',1);end()
 at(0,b,j*.18+walk*.18)
 rect(-8,-4,21+u,9,coat,ink,4)
 rect(7+u,-3,12,7,hide,ink,3,1.6)
 dot(20+u,1,4,hide,ink,1.3);line([21+u,2,25+u,3],ink,1.4)
 line([5,-3,2,3],'#2d3039',1.2);end()}
 oval(-4,0,12,14,coat,ink,2)
 line([-10,-10,-6,-2,-12,6],'#16182499',2)
 if(kind%3===0){rect(-16,-7,8,14,'#6b583f',ink,2);line([-12,-5,-12,5],rim,1)}
 at(4,walk*1.7,walk*.14)
 oval(1,0,11,10,hide,ink,2.2)
 oval(-2,-3,7,5,'#fff2b437',null)
 oval(10,0,4,4,'#3a2429',ink,1.3)
 for(let j of [-1,1]){oval(6,5*j,3.8,3,'#2b2029',null)
 dot(7,5*j,1.35,kind===7?'#ff5239':'#ffe2a3',null)
 line([11,1.7*j,12,1.8*j],'#eee5b1',1.6)}
 if(kind===2||kind===5){arc(0,0,9,1.4,4.92,coat,5);line([1,-9,-3,-3,0,9],'#352939',2)}
 else if(kind===6){line([-5,-8,-1,-2,-3,3,1,9],'#97392b',3)}
 else{line([-6,4,-2,1,-4,-1,0,-3],'#5b4435',1.2);dot(-4,-6,1.4,'#793932',null)}
 if(fat){rect(-12,-11,16,23,metal,ink,4);line([-9,-8,-4,-4,-6,7],rim,2);screw(-8,4,2)}
 end()
}
function ball(k,blink,side){
 dot(0,3,22,'#30262d',ink,2.5)
 c.save();dot(0,0,21,null,null);c.clip()
 c.scale(side,1);fabric(teams[k],45,42)
 c.fillStyle=grad(-10,-16,7,21,'#fff9be44','#fff4cf00','#1710267a');c.fillRect(-22,-22,44,44);c.restore()
 dot(0,0,21,null,ink,2.7)
 for(let j of [-1,1]){
 at(10+j*6,3,.16*-j)
 if(blink)line([-4,0,4,0],ink,3)
 else oval(0,0,4.1,6.6,'#ffffee',ink,1.9)
 end()}
 // Fabric-covered steel pot and headset.
 poly([-24,-6,-21,-16,-16,-22,-7,-25,4,-25,13,-22,19,-16,22,-8,24,-5,14,-7,5,-8,-5,-5,-11,0,-21,1],k%4===1?'#86704b':'#5c6847',ink,2.5)
 curve([-20,-13,-14,-26,5,-26,15,-18],'#a7ac76',2.5)
 poly([-12,-20,0,-22,4,-17,1,-11,-7,-13,-5,-17],'#383f30',null)
 line([-22,-6,-7,-10,9,-13,20,-10],'#31332c',4)
 line([-20,-5,-6,-9,8,-12,19,-10],'#91815c',1.4)
 rect(-19,-8,8,15,'#393a3a',ink,3);line([-14,5,-10,11,-3,11],ink,2)
 dot(-3,11,2,'#656054')
 rect(5,-19,8,6,'#b9ab76',ink,1,1)
}
export function chassis(){
 oval(1,5,71,39,'#23192677',null)
 for(let s of [-1,1]){
 rect(-57,27*s-9,112,18,'#352f37',ink,6,3)
 for(let x=-52;x<=50;x+=8){rect(x,s*30-5,6,10,'#5e5351',ink,1,1.2);line([x,s*30-4,x+4,s*30-4],'#ac9e85',1.3)}
 }
 rect(-61,-30,120,60,'#675947',ink,9,3)
 poly([-60,-23,-53,-30,40,-30,58,-20,58,20,40,30,-53,30,-60,23],'#988960',ink,2.2)
 for(let j of [-1,1]){
 rect(-44,j*23-4,76,8,'#74674e',ink,2,1.6)
 line([-45,j*23-3,31,j*23-3],'#ccbc89',2)
 for(let i=-42;i<28;i+=14)screw(i,j*23,2)
 rect(48,j*20-4,11,8,'#fff6a6',ink,2)
 rect(-61,j*18-5,7,10,'#b84a37',ink,2)}
 rect(-51,-17,26,34,'#37343a',ink,4)
 for(let k=-12;k<=13;k+=5)line([-47,k,-29,k],rim,2)
 rect(28,-15,24,30,'#535145',ink,3);for(let k of [33,42])rect(k,-11,4,22,rim,ink,1,1.25)
 dot(3,0,29,'#43403a',ink,2.5);dot(3,0,25,'#928363',ink,2)
 for(let j of [-1,1])line([-8,25*j,12,25*j],rim,2)
}
function emitter(vehicle,k){
 if(vehicle){
 rect(12,-11,22,22,'#635645',ink,4)
 rect(26,-6,40,12,'#41404a',ink,1,2.5)
 rect(46,-8,20,16,'#64625d',ink,2)
 for(let m=47;m<66;m+=5)line([m,-6,m,6],ink,1.7)
 line([27,-4,63,-4],rim,2)
 }else{
 rect(9,-5,31,10,metal,ink,2,2)
 rect(33,-3,14,6,dark,ink,1,1.7);rect(23,3,6,8,'#67483b',ink,1)
 rect(13,-8,9,5,'#414455',ink,1,1.6);line([24,-3,32,-3],rim,1.7)
 for(let j of [-1,1])dot(j<0?14:24,j*6,4.5,'#8b774f',ink,1.7)}
}
export function stamp(make,w,h,draw,scale=1.5){
 let old=c,cv=make(Math.ceil(w*scale),Math.ceil(h*scale))
 setContext(cv.getContext('2d'));at(cv.width/2,cv.height/2,0,scale);draw();end();setContext(old)
 return [cv,-w/2,-h/2,w,h]
}
export function sprites(make){
 let stampOf=(w,h,fn,k)=>stamp(make,w,h,fn,k)
 return {bodies:teams.map((_,k)=>[0,1,2,3].map(b=>stampOf(62,64,()=>ball(k,b%2,b>=2?-1:1),2.5))),
 cart:stampOf(155,98,chassis,2),gun:[0,1].map(v=>stampOf(146,32,()=>emitter(v),2)),
 walkers:Array.from({length:8},(_,i)=>Array.from({length:8},(_,f)=>stampOf(64,52,()=>crawler(i,f),1.8)))}
}
export function zombie(art,e,t){
 let dt=t-e.start,phase=e.phase+dt*(e.variant===7?9:12),angle=gates[e.lane][2]+PI+.084*sin(phase)
 at(0,0,angle,e.size/18);c.drawImage(...art.walkers[e.variant][floor((phase*1.3)%8)]);end()
}
function aim(s,t,k,lane){
 let shots=s.byActor[k],offset=gates[lane][2],a=offset,last=null,next=null
 for(let q of shots){if(q.t<=t)last=q;else{next=q;break}}
 function rel(q){return atan2(sin(q.ang-offset),cos(q.ang-offset))}
 if(last)a+=rel(last)*(1-ease(t-last.t,.45,.88))
 if(next)a+=ease(t,max(last?.t??-2,next.t-.19),next.t)*(offset+rel(next)-a)
 return [a,t-(last?.t??-8)]
}
export function soldier(art,s,k,t){
 let {lane,vehicle}=s.roles[k],[x,y]=crew(s.d.id-1,t,k),[a,dt]=aim(s,t,k,lane)
 let walk=sin(11*t+k),recoil=max(0,1-dt*10),flip=cos(a)<0?-1:1
 at(x,y)
 if(vehicle){
 at(0,0,gates[lane][2]+.035*sin(1.8*t+k));c.drawImage(...art.cart);end()
 }else{
 oval(1,6,24,20,'#221a2666',null)
 for(let j of [-1,1])oval(11*j+walk*4,17,6,7,'#453833',ink,2)}
 at(0,0,a);c.translate(-4*recoil,0);c.drawImage(...art.gun[vehicle?1:0]);end()
 let bb=vehicle?.87:1
 at(-2*cos(a),-5-abs(walk)*(vehicle?.4:2.4),sin(t*2+k)*.07,flip*bb,bb)
 c.drawImage(...art.bodies[k][(flip<0?2:0)+((t+.3*k)%3.63<.09?1:0)]);end()
 if(t<4&&k>=s.crewCount-2){
 let bx=s.d.bx-x,by=s.d.by-y,side=bx<0?-1:1
 let tipX=bx-side*59,tipY=by+sin(t*16)*19
 line([side*18,8,tipX,tipY],'#29252a',5);line([side*18,8,tipX,tipY],'#ffcc72',2)
 spark(tipX,tipY,6+sin(t*47)*4,cream)

 at(0,-59+sin(6*t)*2);flag(teams[k],0,0,36);end()}
 end()
}
