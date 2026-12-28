import {c,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star} from './art.mjs'
import {lamps,river} from './levels.mjs'
import {crew} from './sim.mjs'
import {jewel} from './actors.mjs'
export function burst(x,y,t,color=gold,s=1){
 if(t<0||t>.8)return
 let u=t/.8,v=1-(1-u)**2
 at(x,y,0,s);c.globalAlpha*=1-u
 glow(0,0,55+v*24,color,.53*(1-u))
 dot(0,0,9+v*42,null,color,4*(1-u)+.3)
 for(let i=0;i<10;i++){let a=i*2.4,d=10+v*(38+19*sin(8*i)),x=d*cos(a),y=d*sin(a)+22*u*u
 if(i%2===0)spark(x,y,3+5*(1-u),cream)
 else line([x,y,x+cos(a)*8,y+sin(a)*8],color,3)}
 end()
}
export function wheel(x,y,t){
 at(x,y,t*.76)
 for(let k=0;k<6;k++){
 at(0,0,k*PI/3)
 poly([13,-5,65,-17,82,-7,77,14,23,10],'#ab6940',ink,3)
 poly([22,-3,65,-13,76,-6,72,5,24,5],'#ede0ad',ink,1.5)
 line([25,1,70,-5],'#bb8457',2);screw(67,-3,3);end()
 }
 dot(0,0,20,'#b88252');dot(0,0,14,'#364451');screw(0,0,6);end()
}
export function lantern(i,t,hide=false){
 let rise=i?1:ease(t,2.83,3.48),open=i?1:ease(t,3.31,4.86),power=i?1:ease(t,3.35,4.32)
 at(1430,810)
 oval(9,14,129,123,'#21243865',null)
 ring(12,131,'#433a3b',ink,3)
 ring(12,123,'#a46841',ink,2.5)
 ring(12,115,'#524945',ink,3)
 dot(0,0,106,'#344b51',ink,3)
 dot(0,0,97,'#1c323d',ink,3)
 for(let j=0;j<12;j++){
 at(0,0,j*PI/6)
 rect(100,-7,28,14,'#865343',ink,2);screw(118,0,4)
 for(let k of [-1,1]){line([104,k*10,104,k*16],'#e5b064',2.6)}
 arc(0,0,110,.13,.39,power>.1&&j/12<power?sea:'#674843',5)
 end()
 }
 at(0,0,-open*.79-t*.08)
 ring(36,95,'#9c6a3b',ink,2,0,90);dot(0,0,87,'#283640',ink,2.5)
 for(let k=0;k<18;k++){at(0,0,k*PI/9);line([76,0,86,0],gold,3);end()}
 end()
 for(let k=0;k<8;k++){
 let h=ease(open,.032*k,.69+.04*k)
 at(0,0,k*PI/4-.42*(1-h))
 at(45+32*h,0,(1-h)*.62,.88+.25*h,.89)
 poly([-31,0,-1,-21,14,-15,43,0,14,15,-1,21],grad(-14,-20,12,20,'#ffdd8e','#cc8337','#7b4437'),ink,2.6)
 poly([-24,0,0,-14,31,0,0,14],grad(0,-14,0,14,h>.54?'#d3ffee':'#9fa385',h>.54?'#45b6b2':'#526369','#264f58'),ink,1.9)
 line([-20,0,25,0],h>.54?'#dfedb1':'#bca76c',1.7)
 screw(33,0,3);end();end()
 }
 dot(0,0,49,'#a86e3c',ink,3)
 dot(0,0,41,'#162834',ink,2)
 if(power>0){
 glow(0,0,204+10*sin(t*4),'#ffb535',.35*power)
 dot(0,0,37,null,gold,3.4)
 for(let k=0;k<8;k++){
 let a=t*.75+k*PI/4;dot(36*cos(a),36*sin(a),3.6,cream,ink,1.3)
 }
 }
 end()
 let [ax,ay]=crew(0,t,0)
 let x=i?1430:mix(ax+51,1430,rise),y=i?810:mix(ay-7,810,rise)-sin(rise*PI)*38
 if(!hide)jewel(x,y-3*sin(4*t),1.03+power*.32,'#ffb739')
 if(!i){burst(1454,811,t-3.31,cream,1.5);burst(1430,810,t-4.38,sea,2.35)}
 if(power>0)for(let k=0;k<13;k++){let a=k*2.4+t*.56,r=54+37*sin(k*13+t*.8)
 spark(1430+cos(a)*r,810+sin(a)*r,3+1.9*sin(k+t*3),cream)}
}
export function ambience(i,t,st){
 let night=st.night??.12
 c.save();c.globalAlpha=night;rect(0,0,2900,1900,'#131935',null);c.restore()
 if(i===1){
 // The five rescue lanes meet this lit threshold on the north bank.
 const surge=.5+.5*sin(6*t)
 for(let x of [1060,1288,1572,1800]){
  dot(x+2,1222,13,'#1726386b',null);dot(x,1218,10,'#9b6f42',ink,2.6)
  dot(x,1218,7,sea,ink,1.6);glow(x,1218,35,sea,.6);spark(x,1218,9,cream)
 }
 line([1060,1218,1800,1218],'#173d4d80',6)
 line([1060,1218,1800,1218],'#7ce8dbcd',2.3)
 for(let j=0;j<30;j++){let x=1060+(j*26+65*t)%740
 line([x,1218,min(x+10,1800),1218],'#fff4c0',1.8)}
 for(let j=0;j<148;j++){
 let x=(j*107.3+t*(19+j%18))%2900,y=river(x)+sin(j*31.435)*87
 if(abs(x-1430)<91)continue
 let k=sin(t*2+j)
 line([x,y,x+8+6*k,y-1,x+17+9*k,y+1],'#cdf7e38a',1.65)
 if(j%8===0)spark(x,y,4+3*k,cream)
 }
 }
 if(st.wheel)wheel(1716,1100,t)
 for(let k=0;k<lamps.length;k++){
 let [x,y]=lamps[k],d=hypot(x-1430,y-810),active=i?1:ease(t,4.21+d/346,4.48+d/346)
 active*=st.light??1
 if(active>0){glow(x,y,92,'#ffc053',.39*active);glow(x,y,28,'#ffb028',.87*active)}
 dot(x,y,6.2,active>.36?cream:'#594744',ink,1.6)
 if(active>.36)spark(x,y,9+2.5*sin(k+t*4),'#fffbd9')
 }
 if(!i&&t>4.3&&t<7.15){let r=(t-4.3)*346;c.save();c.globalAlpha=1-ease(r,255,910);dot(1430,810,r,null,'#ffe298a1',2.5);dot(1430,810,r-4,null,'#fffacc6a',1);c.restore()}
 if(i===2)glow(1430,810,382,'#ffbd46',.29)
 // Rotating prism guides light into the lanes, leaving detail visible in shadow.
 let u=i===0?ease(t,3.8,6):i===2?.9:1
 u*=st.light??1;if(u>0)for(let j=0;j<4;j++){
 at(1430,810,j*PI/2+.083*sin(t*1.57+j*2))
 c.globalAlpha*=u
 let g=grad(118,0,560,0,'#ffda7d5c','#ffd78128','#ffff9200')
 poly([120,-10,575,-128,575,128,120,10],g,null)
 poly([120,2,560,-69,560,-47,120,6],grad(120,0,560,0,'#fff3a831','#ffeea100'),null)
 end()}
 if(i===2){for(let j=0;j<8;j++){let x=1430+sin(j*PI/4)*44,y=810+cos(j*PI/4)*44
 glow(x,y,76,'#f8bf66',.12)}}
}
export function effects(sim,t){
 for(let s of sim.shots){
 if(t<s.t||t>=s.end)continue
 let k=min(s.path.length-1,Math.round((t-s.t)*60)),[x,y]=s.path[k]
 let col=s.k%2?sea:gold
 for(let j=0;j<min(12,k);j++){
 let [a,b]=s.path[k-j],[u,v]=s.path[k-j-1]
 line([a,b,u,v],col+'68',max(.6,9-j*.72));line([a,b,u,v],j>5?col:cream,max(.5,4-j*.31))
 }
 glow(x,y,33,col,.76);dot(x,y,6,cream,col,2);spark(x,y,13,cream)
 }
 for(let e of sim.events){
 let {x,y}=e,a=t-e.t
 if(a<0)break
 if(a>1.17)continue
 let col=e.kind==='drain'?'#ff6063':e.kind==='shell'?'#ffcf65':e.k%2?sea:'#ffde70'
 burst(x,y,a,col,e.kind==='shell'?1.34:1)
 if(e.kind==='save'||e.kind==='release'){
 let p=ease(a,0,1.16),u=x+sin(7*a)*15+p*31,v=y-p*89
 c.save();c.globalAlpha=1-ease(p,.55,1)
 glow(u,v,29,col,.77);spark(u,v,10,cream);dot(u,v,3.5,cream,null);c.restore()
 }
 }
}
export function aftermath(sim,t){
 for(let e of sim.events){
 if(e.t>t)break
 if(t-e.t>4||e.kind==="shell")continue
 let {x,y}=e
 if(abs(y-river(x))<108&&abs(x-1430)>72){if(t-e.t<1.5)oval(x,y,18+21*(t-e.t),11+12*(t-e.t),null,'#a1fbeb80',1.3);continue}
 oval(x,y,18,12,'#32303f6b',null)
 for(let k=-1;k<=1;k++)oval(x+k*5,y-4,3.6,8,e.kind==='drain'?'#623141':'#79b872','#26373d',1.1,.61*k)
 dot(x,y-7,3,cream,null)
 }
}

