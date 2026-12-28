import {c,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt} from './art.mjs'
import {target} from './sim.mjs'
import {moth} from './moth.mjs'
import {burst} from './animation.mjs'
function eye(x,y,s,happy){
 at(x,y,.24,s)
 oval(0,0,20,15,'#1d1b38',ink,4)
 if(happy)arc(0,3,10,PI,2*PI,sea,4)
 else {oval(0,0,12,10,gold,null);oval(-4,0,5,9,ink,null);dot(-7,-4,3,cream,null)}
 end()
}
function bell(t,p){
 for(let j of [-1,1])for(let k of [-1,1]){
 at(76*k,76*j,j*k*(.36+.54*sin(t*4+j+k)),k,j)
 oval(24,10,47,35,'#3e6262',ink,5)
 for(let h=0;h<3;h++)oval(11+19*h,37,11,17,'#fdc580',ink,3)
 line([-4,11,12,22,45,21],'#91c597',5);end()
 }
 oval(-96,0,75,66,p===1?'#69bd99':'#407871',ink,5)
 for(let j of [-1,1])eye(-135,28*j,1,p===1)
 at(8,0)
 ring(12,135,'#714047',ink,6);ring(12,128,'#de8d41',ink,3)
 for(let n=0;n<3;n++){
 let r=112-33*n,ok=p>=(n+1)/3
 at(0,0,(n+1)*.39*t*(n%2?1:-1)*(1-ease(p,n/3,(n+1)/3)))
 dot(0,0,r,ok?'#25b0a2':'#593a54',ink,5)
 for(let j=0;j<8;j++){at(0,0,PI*j/4);arc(0,0,r-10,-.28,.28,ok?cream:'#da875c',7)
 if(!j){poly([r-21,0,r-7,-12,r+6,0,r-7,12],gold,ink,3)}end()}end()
 }
 at(0,0,.16*sin(6*t));dot(0,0,32,'#223946',ink,3);poly([-18,12,-12,-14,0,-24,12,-14,18,12],gold,ink,3);dot(0,15,6,cream,ink,2);end();end()
}
function gale(t,p){
 for(let j of [-1,1]){
 let a=.41*sin(t*4)+.25*(1-p)
 at(0,0,j*a,1,j*(.84+.17*sin(t*4)))
 for(let k=0;k<5;k++){
 let u=ease(p,k*.2,k*.2+.15),x=173-k*55
 at(k*4,2,.46*(1-u),1,1)
 poly([14,3,x+44,-218+k*15,x-56,-142,3,-1],u>.6?'#6ee8c2':k%2?'#854775':'#ba4662',ink,5)
 poly([14,3,x+44,-218+k*15,x+5,-135],u>.65?'#e1fff1':'#ff996d',ink,2)
 line([x-21,-79,x+1,-107,x+12,-118],gold,2);end()
 }
 end()
 }
 poly([-178,0,-105,-41,61,-46,206,-92,139,0,205,85,58,44,-75,43],p>.7?sea:'#d65769',ink,5)
 poly([-170,0,-74,-10,72,0,-74,14],cream,ink,3)
 for(let j of [-1,1])eye(-85,25*j,.86,p===1)
 at(0,0,t);ring(4,40,gold,ink,3);ring(4,31,'#304562');star(0,0,25,cream);end()
}
function moon(t,p){
 for(let i=0;i<5;i++){
 at(0,0,t*(1.3-p*2)+i*tau/5)
 curve([0,0,9,-145,191,-244,211,-63,168,-115,128,-44,111,-6,98,79,63,103,0,0],ink,5,p>i/5?'#6ee4da':'#514684')
 curve([25,0,38,-119,152,-183,199,-85],p>i/5?cream:'#ba95cc',7)
 for(let k=0;k<6;k++)dot(54+k*19,-91+18*cos(k*.86),7-k*.65,gold,ink,2)
 end()
 }
 dot(0,0,111,'#263661',ink,5);dot(0,0,96,p===1?sea:'#537bbe',ink,4)
 at(0,0,-t*.6);arc(0,0,88,.5,5.8,cream,6);star(88,0,18,gold);end()
 oval(-33,0,70,81,'#182a4b',ink,4)
 for(let j of [-1,1])eye(-66,32*j,1,p===1)
 dot(0,0,42,'#edd484');dot(13,-8,38,'#283461',null);spark(-5,4,25,cream)
}
function stag(t,p){
 for(let j of [-1,1]){
 at(0,0,j*.08*sin(3*t),1,j)
 for(let k of [-1,1]){
 line([64,24,116,69,191,79+18*sin(t*4+k),218,92+19*k],ink,26)
 line([64,24,116,69,191,79+18*sin(t*4+k),218,92+19*k],'#aa7159',15)
 }
 at(0,-8,0,.95,1)
 let paths=[[-48,33,29,93,112,130,193,125,243,91],[33,96,23,150,53,186,110,205],[112,130,149,166,203,159],[54,186,52,217,89,244],[24,151,-28,158,-72,139]]
 for(let [k,v] of paths.entries()){
 let ok=p>=(k+1)*.2
 line(v,ink,22-2*k);line(v,ok?'#39b8a4':'#945060',15-2*k);line(v,ok?cream:'#ec9863',3)
 let x=v.at(-2),y=v.at(-1)
 at(x,y,.24*sin(t*3+k));poly([0,0,12,-25,38,-33,29,-9],ok?'#84ea93':'#f8b05a',ink,3);end()
 if(ok)glow(x,y,55,gold,.62)
 }
 end();end()
 }
 oval(60,0,94,64,'#8a3c4b',ink,5)
 for(let j of [-1,1]){
 poly([-61,0,-104,104*j,-54,89*j,-22,39*j],p>.8?sea:'#c36858',ink,4)
 }
 poly([-166,0,-137,-49,-55,-84,14,-48,35,0,14,48,-55,84,-137,49],p===1?'#2a9686':'#b05845',ink,6)
 poly([-158,0,-52,-30,15,0,-52,30],cream,ink,4)
 for(let j of [-1,1])eye(-98,38*j,1,p===1)
 oval(-156,0,24,31,ink);at(-25,0,t*.4);ring(6,26,gold);ring(6,20,'#154957');spark(0,0,18,sea);end()
}
export function spirit(b,t,hits){
 if(t<b.start)return
 let [x,y]=target(b,t),dt=t-b.hit,flinch=1-ease(t-(b.marks[hits-1]??-1),0,.22)
 if(b.d.id===15)moth(b,t,hits)
 else{
 at(x,y,b.a+.04*sin(t*4),ease(t,b.start,b.start+.6)*(1-.04*flinch))
 oval(18,15,179,146,'#16173766',null);glow(0,0,274,dt>0?sea:'#a14770',.43)
 ;[null,bell,gale,moon,stag][b.d.id/3](t,hits/b.limit)
 if(flinch>0)glow(-55,0,118,cream,flinch*.87);end()
 }
 if(dt>=0&&dt<2.35){
 let [u,v]=target(b,b.hit)
 burst(u,v,dt,gold,4);dot(u,v,dt*840,null,'#ffe3a9bd',5);dot(u,v,dt*817,null,'#fff4ca86',2)
 }
}
