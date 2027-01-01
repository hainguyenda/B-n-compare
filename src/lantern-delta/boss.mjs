import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt,seed,fabric} from './art.mjs'
import {shell} from './phases.mjs'
import {target} from './sim.mjs'
import {gates} from './levels.mjs'
const hide='#889961',rib='#ded2a6',iron='#56505a',red='#a34b36'
function skull(r,damage,t){
 at(0,0,.06*sin(4*t),r/30)
 poly([-31,-13,-16,-27,8,-29,26,-17,33,-6,31,14,13,26,-6,27,-27,18],hide,ink,3)
 poly([8,-11,31,-13,36,-6,34,11,11,13], '#433239',ink,2)
 for(let j of [-1,1]){
 oval(9,14*j,10,7,'#352a35',ink,2);dot(12,14*j,4,'#fc943b');dot(13,14*j,2,'#ffecad',null)
 for(let i=0;i<3;i++)poly([16+6*i,10*j,21+6*i,10*j,20+6*i,j*(3+sin(t*6)*2)],rib,ink,1.1)}
 line([-26,-2,-15,-6,-9,0,-5,-9,4,-11],ink,2)
 if(damage>.45)line([-23,12,-9,3,-13,-11],red,4)
 end()
}
function plate(x,y,w,h,tint=iron){
 at(x,y);rect(-w/2,-h/2,w,h,tint,ink,5,3);line([-w/2+3,-h/2+5,w/2-4,-h/2+5],'#fff4bd66',2)
 for(let j of [-1,1])for(let k of [-1,1])screw((w/2-5)*j,(h/2-5)*k,2.7)
 end()
}
export function monster(s,t,st,beat=t){
 const e=s.boss
 if(!e||t<e.start-3.5||t>e.hit+4)return
 let {id}=s.d,h=t-e.start,dt=t-e.hit,dead=dt>=0
 let [x,y]=e.local(min(t,e.hit)),loss=e.damage[st.hits]
 let jolt=max(0,1-(t-e.marks[st.hits-1])/.14)||0
 if(id===9&&h<0){
  const rise=ease(h,-2.86,0)
  for(let i=0;i<4;i++)oval(x,y,50+112*rise+19*i,25+72*rise+14*i,null,'#d4f8ff9d',3)
  if(rise<=0)return
 }
 // The Siren is only stunned by the note. The train does the clearing.
 const last=id===15&&dead,kicked=last?max(0,dt-2.8):0
 at(x+(last?430*kicked+6*sin(dt*40)*(1-ease(dt,.2,1.2)):0),y-(last?760*kicked:0),last?.05*sin(h*3)+.1*ease(dt,0,.6)*sin(dt*7)+7*kicked:.05*sin(h*3)+ease(dt,0,1)*.48,id===15?1.56:id===3?1.48:1.37)
 if(h<0&&id===9)c.globalAlpha=ease(h,-2.2,0)
 if(dead)c.globalAlpha=last?1-ease(kicked,.95,1.2):1-ease(dt,1.6,3.6)
 oval(0,10,116,88,'#17132166',null)
 let u=dead?0:beat
 if(id===3){
 plate(-22,0,163,133,'#b67d38')
 for(let j of [-1,1]){plate(3,j*68,164,26,'#4e514d')
 for(let k=0;k<13;k++)line([-73+k*12,58*j,-73+k*12,78*j],'#9f8461',4)
 at(88,j*49,j*.23);plate(0,0,24,107,'#bf9a63');for(let m=-43;m<50;m+=18)poly([-9,m,11,m+10,11,m+17,-9,m+7],ink,null);end()}}
 if(id===6){
 for(let m=8;m>1;m--){
 let drop=ease(h,29+(8-m)*.21,30.1+(8-m)*.21)
 if(m>=4&&drop>=1)continue
 at(-48*m-52*drop,52*sin(u*1.6-m*.5)+drop*132*(m%2?1:-1),.3*cos(u*1.6-.5*m)+4*drop);c.globalAlpha*=1-drop
 for(let j of [-1,1]){line([-12,j*28,8,j*54,24,j*56],ink,10);line([-12,j*28,8,j*54,24,j*56],rib,6)}
 oval(0,0,34,41,m%2?'#8c3b58':'#6a414e',ink,3);poly([-25,-21,-8,-8,21,0,-6,8,-25,21,-15,0],rib,ink);dot(-3,0,6,'#a4bf54');end()}}
 if(id===12){for(let k=0;k<5;k++){
 let a=k*1.256+.42*u
 at(106*cos(a),81*sin(a),a)
 plate(0,0,49,23,k%2?'#9a5e4f':'#837089');dot(11,0,6,'#c6a654');end()}}
 if(id===15){
 for(let k=0;k<12;k++){let a=k*PI/6+.1*sin(u*2+k)
 at(0,0,a);oval(12,92,21,48,'#713653',ink,2.4)
 poly([0,113,16,147,21,112],rib,ink,2)
 for(let m=0;m<3;m++)dot(15+m*3,103-13*m,6-m,'#aad153',ink,1.3);end()}
 oval(-22,0,103,91,'#864160',ink,4)
 for(let j of [-1,1])for(let k=0;k<6;k++){
 at(-89+k*25,j*(54+8*sin(k)),j*.16)
 poly([-11,0,0,-j*24,13,1,10,j*21,-10,j*19],rib,ink,2);line([-8,0,0,j*15,7,j*5], '#ab946f',1.6);end()}}
 
 // Distinct articulations tied to the armor states.
 for(let j of [-1,1]){
 at(0,0,0,1,j)
 if(id===3){
 for(let k=0;k<2;k++){let x=k*84-52+sin(6*u+j*2+k*3)*11
 oval(x,48,26,16,'#454536',ink,3);plate(x,48,37,25,'#877158')
 for(let m=0;m<3;m++)line([x+7,40+m*8,x+23,43+m*8],rib,3)}
 at(44,27,.28+sin(u*4)*.1)
 poly([0,1,52,4,97,23,79,29,37,24,-5,26],rib,ink,4)
 for(let k=0;k<4;k++)line([15+k*14,6+k*3,11+k*14,23], '#816952',2);end()
 }else if(id===6){
 for(let k=0;k<5;k++){at(26-k*31,51+sin(6*u+k)*4)
 plate(0,0,26,22);dot(0,0,7,'#837256');end()}
 }else if(id===9){
 for(let k=0;k<4;k++){at(-48+32*k,26,.6*sin(5*u+k+j))
 line([0,0,-4,33,18,64],ink,15);line([0,0,-4,33,18,64],red,10);dot(-4,33,9,'#94553e')
 poly([10,59,24,65,34,77,12,73],rib,ink,2);end()}
 at(33,34,sin(u*3)*.29)
 poly([0,12,29,-4,59,-19,104,-8,73,6,63,15,102,22,69,40,37,39],red,ink,4)
 line([17,13,43,4,66,-6], '#ea9462',4);dot(26,21,8,'#7c5839');end()
 }else if(id===12){
 at(-21,42,.35*sin(4*u+j))
 line([0,0,-31,40,14,78],ink,27);line([0,0,-31,40,14,78],hide,20)
 dot(-31,40,16,'#725442');plate(15,79,36,33,'#7c5546');end()
 }else{
 for(let k=0;k<3;k++){
 at(-65+k*48,41,.29*sin(3*u+k+j)+k*.44-.44)
 let ext=loss>.61?29:3
 line([0,0,-24,39,4,87+ext,21,94+ext],ink,18)
 line([0,0,-24,39,4,87+ext,21,94+ext],k===1?red:iron,12)
 dot(-24,39,12,'#968361');screw(-24,39,6)
 poly([-2,84+ext,27,83+ext,39,104+ext,17,101+ext],rib,ink,3);end()}}
 end()}
 if(id===6){
 for(let k=h<29?2:0;k>=0;k--){at(-39-k*64,sin(3*u-k)*18,.18*cos(u*3-k))
 plate(0,0,69,91,k%2?red:'#857054')
 for(let j=0;j<3;j++)line([-24,-26+j*24,20,-26+j*24],ink,8)
 for(let y of [-25,0,25]){dot(9,y,3,gold,null);dot(-9,y,3,gold,null)}
 end()}}
 else{oval(-20,0,69,53,id===9?red:hide,ink,4)
 for(let k=0;k<4;k++)if(loss<.35+.19*k){
 at(-63+k*23,0,sin(u*5+k)*.087);plate(0,0,29,85-k*6,k%2?iron:'#796a59')
 for(let j of [-1,1])poly([-8,27*j,2,54*j,9,25*j],rib,ink,2)
 end()}}
 at(42-4*jolt,0)
 skull(id===15?53:41,loss,u)
 if(id===12){for(let j of [-1,1]){
 at(-32,j*36,j*.35+sin(6*u)*.16)
 poly([-36,-24,23,-9,26,10,-36,25], '#b38b46',ink,3);oval(-37,0,8,25,'#46343a');dot(-39,0,7,gold);end()}
 for(let k=0;k<3;k++){let v=(u*.97+k/3)%1;arc(2,0,80+v*160,-1.12,1.12,'#ffdb8350',5*(1-v))}}
 if(id===15){at(-58,0,u*.55)
 ring(10,48,'#70392e',ink,4,0,36);dot(0,0,31,'#251f2b',ink,3)
 for(let m=0;m<5;m++){at(0,0,m*tau/5);rect(12,-4,25,8,red,ink,2);end()}
 dot(0,0,17,'#d0ec59');glow(0,0,65,'#cceb3a',.55+.37*sin(7*u));end()}
 end()
 if(!dead)shell(id,h)
 if(dead){
 for(let k=0;k<(last?14:35);k++){
 let a=k*2.37,v=ease(dt,k*.009,k*.009+1.6)
 at(cos(a)*v*204,sin(a)*v*193,a+v*6);c.globalAlpha*=1-v
 rect(-11,-7,22,14,k%3?iron:gold,ink,3);end()}
 glow(0,0,245,'#ffcf6e',1-ease(dt,.08,.8))
 }
 end()
}

