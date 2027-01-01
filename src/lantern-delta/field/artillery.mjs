import {offline} from '../encounters.mjs'
import {marks,key,trace,contact} from './marks.mjs'
import {c,ink,gold,cream,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx} from '../art.mjs'
import {postTech} from '../levels.mjs'
import {mount,front,smash,tanks} from './action.mjs'

export function pose(list,t){
 let i=list.findLastIndex(q=>q.t<=t),last=list[i],next=list[i+1]
 let d=last?t-last.t:8,a=last?.heading??PI
 let q=next?E(t,max(next.t-.35,(last?.t??-2)+.12),next.t-.01):0
 let kick=E(d,0,.045)*(1-E(d,.045,.34))
 return [M(a,next?.heading??a,q),kick,last,next]
}
function vent(x,y,scale,lit){
 at(x,y,0,scale)
 R(-15,-13,29,26,'#4e5754',ink,4,3)
 R(-11,-10,20,20,'#172126',ink,2)
 for(let i=-1;i<=1;i++)R(-7,i*6-1.6,13,3,lit?gold:'#7d8583',null,1)
 end()
}
export function guns(t,sim){
 for(let k=0;k<6;k++){
 if(sim.d.id===postTech[k]&&t<sim.d.ready+.55)continue
 if(sim.d.id===3&&k===1&&t>=51&&t<56)continue
 if(!sim.batteries["post"+k]?.length)continue
 let [x,y]=front[k],[a,kick,last,next]=pose(sim.batteries['post'+k],t)
 if(sim.d.id===12&&t<=35)a=M(a,PI,E(t,33,34.9))
 if(offline(sim.d,t,k)){
  at(x,y);G(8,45,'#4c4140',ink,4);R(-54,-7,56,14,'#736558',ink,3)
  D(0,0,21,'#271e2a',ink,3);L([-10,-10,10,10],'#ff7951',6);L([10,-10,-10,10],'#ff7951',6);end();continue
 }
 let twin=k>=2,cold=k>=4
 at(x,y,a)
 O(-2,6,46,39,'#22182763',null)
 for(let side of (twin?[-1,1]:[0])){
 let hot=!twin||side===last?.wing,b=hot?kick:0
 at(-b*15,side*13)
 let w=twin?146:111,h=twin?8:10
 R(16,-h,w-16,2*h,gr(0,-h,0,h,'#f0dbac','#717b75','#343b39'),ink,2,3)
 R(27,-h-4,29,2*h+8,'#5b6353',ink,3,2)
 for(let j=0;j<4;j++)L([32+j*6,-h-2,32+j*6,h+2],'#353536',3)
 R(w-23,-h-4,23,2*h+8,'#373b3a',ink,4,3)
 for(let j=0;j<3;j++)R(w-20+j*6,-h,3,h*2,marks[k+8][2],null)
 L([w-17,-h-2,w-6,-h-2],cream,2)
 end()}
 G(8,twin?45:40,'#676e57',ink,4)
 A(0,0,twin?39:34,0,tau,'#b9ad84',3)
 for(let j=0;j<8;j++)bolt(30*cos(j*PI/4),30*sin(j*PI/4),2.5)
 vent(-35,0,.59,kick>.2)
 at(0,0,-a-[0,PI,PI/2,-PI/2][sim.d.lanes[0]])
 flag(['JP','VN','GB','US','SE','FR'][k],0,0,twin?40:36)
 end();end()
 }
}
// Short pre-glow, drawn recoil, incandescent rim and shrapnel are separate animation layers.
function flash(x,y,theta,d,sc,cold,id=-1){
 if(d<-.13||d>.36)return
 let color=cold?'#40e6ff':'#ff8b1e',sun=cold?'#bbffff':'#fff09a'
 if(id>=0){color=marks[id][2];sun=marks[id][4]}
 at(x,y,theta,sc)
 if(d<0){let f=E(d,-.13,0);glow(2,0,46,color,.83*f);D(0,0,1+f*7,sun,null);end();return}
 let f=1-E(d,.035,.22),r=E(d,0,.32)
 if(f>.005){
  c.globalAlpha=f
  glow(28,0,123,color,.94);glow(32,0,71,sun,.86)
  at(1,0,0,.73+.45*f,.73+.3*f)
  P([-3,-7,10,-13,3,-34,32,-19,27,-47,51,-21,87,-36,72,-15,127,0,76,12,94,37,43,23,31,43,18,18,4,30,-3,7],color,'#70371b60',2)
  P([-1,0,14,-14,36,-8,33,-25,54,-11,97,0,54,8,46,19,30,11,19,17],sun,null)
  P([0,0,37,-7,80,0,41,7],'#ffffff',null)
  end()}
 c.globalAlpha=1-E(d,.06,.31)
 O(15+38*r,0,7+15*r,15+41*r,null,sun,3)
 for(let i=0;i<7;i++){
 let a=sin(9*i+sc)*1.41,rho=(38+11*(i%4))*r
 let u=cos(a)*rho,v=sin(a)*rho
 L([u,v,u*1.29,v*1.29],sun,2.4)}
 if(d>.07)for(let i=0;i<5;i++){
 c.globalAlpha=.44*(1-E(d,.1,.36))
 O(8+r*(16+6*i),r*(i-2)*21,9+r*11,7+r*11,'#998876',null)}
 end()
}
export function airflash(t,sim){
 for(let q of sim.heavy){
 if(q.t>t+.09)break
 if((q.source!=='jet'&&q.source!=='heli')||q.t<t-.32)continue
 let [x,y,a]=mount(q.source,q.k,t-q.t+q.clock,sim.d),jet=q.source==='jet'
 let u=jet?54:36,v=q.wing*(jet?72:76)
 flash(x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),a,t-q.t,jet?.86:.67,q.cold)
 }
}
export function ports(t,sim){
 for(let q of sim.heavy){
 if(q.t>t+.13)break
 if(q.t<t-.37||q.source==='jet'||q.source==='heli')continue
 
 let [x,y]=mount(q.source,q.k,t,sim.d),[u,v]=mount(q.source,q.k,q.t,sim.d),d=t-q.t
 let s=q.source==='post'?1.03:q.k<4?.87:.76
 let kick=E(d,0,.045)*(1-E(d,.045,.34))*(q.source==="post"?15:22)
 flash(q.x+x-u-kick*cos(q.heading),q.y+y-v-kick*sin(q.heading),q.heading,d,s,q.cold,key(q))
 if(d>=0&&d<.32){
  at(x,y,q.heading);c.globalAlpha=.38*(1-E(d,.045,.32))
  for(let j of [-1,1]){
   let b=E(d,0,.32);O(-12-38*b,j*(42+33*b),38*b+10,9+10*b,'#ecd5a2',null)
  }end()}
 }
}
export function flightPath(q,k){
 let {x,y,X,Y,source:s}=q
 let jump=s==='post'?(q.k>=4?115:q.k>=2?62:18):s==='jet'?q.wing*55:s==='heli'?q.wing*47:q.k===4||q.k===6?194:q.k>3?90:27
 return [M(x,X,k),M(y,Y,k)-jump*4*k*(1-k)]
}
export function streaks(t,sim,inAir){
 for(let q of sim.heavy){
 let d=t-q.t
 if(d<0)break
 if(d>q.span+.15)continue
 let jet=q.source==='jet',heli=q.source==='heli',air=jet||heli
 if(air!==inAir)continue
 if(!air){trace(q,t,flightPath);continue}
 let k=min(1,d/q.span),c1=q.cold?'#69f7ff':'#ffb833',c2=q.cold?'#1d9ee6':'#fc5923'
 let [u,v]=flightPath(q,k),[x,y]=flightPath(q,max(0,k-.02))
 let theta=atan2(v-y,u-x)
 let power=jet?1.14:heli?.89:q.source==='post'?1:.87
 let w=(jet?.77:heli?.61:.42)
 let pts=[]
 at(0,0);c.globalAlpha=1-E(d,q.span,q.span+.15)
 let start=max(0,k-w+max(0,d-q.span)*2)
 for(let j=0;j<=9;j++){
 let r=M(start,k,j/9),[a,b]=flightPath(q,r)
 pts.push(a,b)
 if(j<8&&air)O(a+sin(j*5)*3,b+sin(9*j)*6,10-j*.49,10-j*.62,'#f3eddd7a',null)}
 if(pts.length>3){
 L(pts,c2+'65',16*power)
 L(pts.slice(4),c1+'c9',9*power)
 L(pts.slice(8),cream,3.2*power)}
 if(k<1){
  at(u,v,theta,power)
  glow(0,0,48,c1,.87)
  P([-69,-1,-16,-11,10,-7,18,0,9,8,-16,11],c2,null)
  if(air){
   P([-30,-11,-12,-6,6,-7,19,0,6,7,-12,6,-30,11,-24,0],cream,ink,2.4)
   P([0,-7,10,-6,19,0,10,6,0,7],c1,ink,1.8)
   P([-20,-4,-20,4,-61,0],'#fafff3',null)
  }else{O(0,0,17,10,c1,'#743611',2);O(2,-1,11,6,'#fffbe3',null)}
  end()}
 end()}
}
export function detonation(q,t,scale=1){
 let d=t-q.landing
 if(d<0||d>.88)return
 let {source:s,cold}=q
 let a=s==='jet'?1.31:s==='heli'?.79:s==='post'?1.16:q.k===3?.99:.92
 if(!q.lead)a*=.81
 if(q.dest==='boar')a*=.85
 let p=E(d,0,.27),f=1-E(d,.052,.32),z=E(d,0,.75)
 let col=cold?'#32e9ff':'#ff9829',edge=cold?'#215299':'#bb3924',light=cold?'#beffff':'#ffe693'
 let id=key(q)
 if(id>=0){[, ,col,edge,light]=marks[id];cold=[2,3,5,7,10,12,13].includes(id)}
 at(q.X,q.Y,q.t*33,a*scale)
 if(d<.5){
 c.globalAlpha=1-E(d,.065,.48)
 glow(0,0,154,col,.84)
 if(id<0)D(0,0,17+109*E(d,0,.5),null,light,6*(1-z))
 if(id<0)for(let i=0;i<7;i++){
 c.rotate(.8976)
 let r=43+101*p
 P([16,-7,r*(i%2?.59:.86),-6,33,6],col,null)}
 }
 for(let i=0;i<10;i++){
  let ang=2.4*i,r=(31+27*(.5+.5*sin(i*4)))*E(d,0,.54)+9
  let u=cos(ang)*r,v=sin(ang)*r
  let radius=(14+9*(1+cos(i*3.9)))*(.66+.6*p)
  if(d>.09){
   c.globalAlpha=.69*E(d,.09,.24)*(1-E(d,.28,.84))
   O(u,v,radius,radius*.9,cold?'#426681':'#493339',ink,1.8)
   O(u-3,v-4,radius*.8,radius*.63,cold?'#78c2d1':'#84645b',null)}
  if(d<.34){
   c.globalAlpha=f
   D(u*.9,v*.9,radius*.94,edge,null);D(u*.75,v*.75,radius*.82,col,null)
   D(u*.62,v*.62,radius*.63,light,null)}
  c.globalAlpha=1-E(d,.12,.65)
  let h=(58+80*(i%3)*.47)*E(d,0,.68)
  at(cos(ang)*h,sin(ang)*h,ang+d*5)
  R(-6,-3,12,6,i%3?light:ink,i%3?edge:ink,1,1.3)
  end()
 }
 c.globalAlpha=f
 if(id>=0)contact(id,d,p,f)
 else{star(0,0,49+33*p,light,9);star(0,0,34+27*p,'#fffefa',7)}
 end()
}
export function support(t){
 // Scan sweeps and charging routes give the rear service yard a support role.
 for(let [x,y] of [[631,-418],[636,-306],[605,414],[606,304]]){
  at(x,y);D(0,0,31,'#1d3636',ink,3)
  for(let n=1;n<3;n++)D(0,0,n*12,null,'#659672',1.4)
  for(let k=0;k<4;k++){L([0,0,29,0],'#556f62',1.4);c.rotate(PI/2)}
  at(0,0,t*3+y)
  for(let j=0;j<9;j++){A(0,0,15,-.12*j,-.12*j+.11,'#55ffc323',28-j)}
  L([0,0,28,0],'#a5ffe2',2.7);end()
  D(-16,6*sin(t*3),2.5,'#f4d85e',null);glow(0,0,43,'#2dffb9',.24)
  end()}
 for(let sign of [-1,1]){
 let x=sign>0?837:416,y=352*sign
 at(x,y,0,1,sign)
 for(let j=0;j<8;j++){
 let a=j*PI/4
 let f=.56+.43*sin(5*t-j)
 D(cos(a)*113,sin(a)*113,6,'#393632',ink,2)
 glow(cos(a)*113,sin(a)*113,31,'#ffe470',f)
 D(cos(a)*113,sin(a)*113,3.5,'#fffba8',null)
 }
 end()
 for(let j=0;j<9;j++){
 let x=-183,y=(151+j*43)*sign
 if(sin(t*5-j*.9)>.65){
  L([x,y,x-8,y+sign*12,x+4,y+sign*25,x,y+sign*40],'#93ffff',1.9)
  glow(x,y,31,'#39efff',.5)}
 }}
 at(837,-353)
 for(let i=-1;i<=1;i++){
 let f=(t*1.2+i*.15)%1
 for(let j=0;j<3;j++){
  let x=-i*27-10+j*2
  R(x,-22+14*j,15,8,f>j*.3?'#a2ffb1':'#36534d',ink,2,1)}
 }
 for(let j of [-1,1]){glow(j*100,-66,32,'#ff8726',.58+.36*sin(t*10));D(j*100,-66,5,'#ffef97',ink)}
 end()
}

