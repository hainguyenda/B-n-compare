import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt,seed,fabric} from './art.mjs'
import {levels,gates,teams} from './levels.mjs'
import {loc,target,crew} from './sim.mjs'
import {soldier,zombie,stamp} from './actors.mjs'
export function fxStamps(make){
 return {
 lamp:stamp(make,310,310,()=>{glow(0,0,154,'#ffe3a6',.36);glow(0,0,48,'#ffdd95',.68);glow(0,0,16,'#fff4b3')},1),
 blast:stamp(make,172,172,()=>{glow(0,0,84,'#ffb840',.5);glow(0,0,38,'#ffdc72',.88);glow(0,0,12,'#fff3ce')},1),
 stain:Array.from({length:6},(_,k)=>stamp(make,66,61,()=>{
 const rng=seed(k+83);oval(0,3,18,12,'#23182591',null,0,k)
 for(let i=0;i<18;i++){let a=rng()*tau,r=rng()*25;dot(r*cos(a),r*sin(a),1+rng()*4,k%2?'#461f2c96':'#392e2ab5',null)}
 line([-8,1,1,2,11,-5],'#33242c9e',7)},1)),
 beam:stamp(make,512,242,()=>{poly([-255,-118,252,-4,252,4,-255,118],grad(-255,0,246,0,'#fff5ae00','#fff6ce32','#fff6ce8a'),null)},1)
 }
}
import {raider} from './raiders.mjs'
export function beforeFight(art,s,t,view){
 const [cx,cy,z,vertical]=view||[0,0,.05],rx=(vertical?540:960)/z+94,ry=(vertical?960:540)/z+94
 const off=(x,y)=>abs(x-cx)>rx||abs(y-cy)>ry
 if(!s.frameLists){
  const len=s.d?.len??41,index=()=>Array.from({length:len+2},()=>[])
  let events=index(),enemies=index()
  for(let [data,table] of [[s.events,events],[s.enemies,enemies]])for(let e of data){
   const a=table===events?e.t:e.start,b=table===events?a+14:e.hit
   for(let j=max(0,floor(a));j<=min(len,floor(b));j++)table[j].push(e)
  }
  s.frameLists={events,enemies}
 }
 const i=max(0,floor(t))
 for(let h of s.frameLists.events[i]??[]){
 let age=t-h.t
 if(age<0)break
 if(h.kind==='shell'||h.inside||age>14||off(h.x,h.y))continue
 if(age>6&&h.id%2)continue
 at(h.x,h.y,h.id,(1+.15*sin(h.id))*(1-ease(age,6,14)*.45));c.globalAlpha*=.98*(1-ease(age,2,h.id%2?6:14))
 c.drawImage(...art.stain[h.id%6])
 if(age<.49){at(-age*20,0,age*3,1-age*1.8);c.globalAlpha*=1-age*1.8;zombie(art,h.e,h.t);end()}
 end()}
 for(let e of s.frameLists.enemies[i]??[]){if(t<e.start)break
 if(t>=e.hit)continue
 let [x,y]=e.local?e.local(t):target(e,t)
 if(!e.kind&&off(x,y))continue
 at(x,y);c.globalAlpha*=ease(t,e.start,e.start+.3)
 if(e.lane===3&&y>2120&&y<2348&&abs(x-2000)>74){oval(0,2,18+6*sin(e.phase+t*5),21+sin(4*t)*8,null,'#e4f3e679',1.8);c.globalAlpha*=.8}
 if(e.kind){raider(art,e,t);end();continue}
 zombie(art,e,t)
 if(e.plated&&t<(e.contact??Infinity)){
  arc(0,0,e.size+4,-1.6,1.6,ink,9);arc(0,0,e.size+4,-1.6,1.6,'#c88551',5)
 }else if(e.plated&&t-e.contact<.31){glow(6,0,51,'#ff8543',.82);star(7,0,15,cream,7)}
 if(e.armor){
  // Scrap armor: rings when it is hit, falls off with the last but one shot.
  const d=e.dents,last=d?.findLast(v=>v<=t),worn=d&&t>=d.at(-1)&&e.hp<=2
  if(!worn){rect(-e.size*.62,-e.size*.62,e.size*1.05,e.size*1.24,'#6d7780',ink,5,3);line([-e.size*.45,-e.size*.3,e.size*.2,-e.size*.3],'#c9d4d6',2.4);arc(0,0,e.size+3,-1.25,1.25,ink,8);arc(0,0,e.size+3,-1.25,1.25,'#a9b4b8',4.4)}
  if(last!=null&&t-last<.16){star(e.size*.7,0,13,cream,6)}
 }else if(e.dents){const last=e.dents.findLast(v=>v<=t);if(last!=null&&t-last<.12)star(e.size*.5,0,9,cream,6)}
 if(e.runner)line([-4,-7,5,7],'#c46134',2)
 end()}
}
export function afterFight(art,s,t){
 for(let k=0;k<s.crewCount;k++){
 let role=s.roles[k]
 if(role.vehicle&&role.row===1&&t>=13){
 let [x,y]=crew(s.d.id-1,t,k)
 at(x,y,gates[role.lane][2]+PI)
 for(let j of [-1,1]){at(-306,j*21,.10*j);c.drawImage(...art.beam);end()}
 end()}
 soldier(art,s,k,t)
 }
 for(let q of s.shots){
 if(q.t>t)break
 let age=t-q.t
 if(age<.0667){
 let [x,y]=q.path[0]
 at(x,y,q.ang,(1-age*8)*(s.roles[q.k].vehicle?1.2:.76))
 c.drawImage(...art.blast)
 poly([-8,-2,9,-7,4,-14,24,-5,53,0,24,4,6,11,9,5,-9,2],'#fffbc4',null);end()
 }
 if(q.end<t)continue
 let m=min(q.path.length-1,Math.round(age*60)),[x,y]=q.path[m],[u,v]=q.path[max(0,m-2)]
 line([u,v,x,y],'#fdd57240',6);line([mix(u,x,.21),mix(v,y,.21),x,y],'#ffe7a2',2.5)
 line([mix(u,x,.54),mix(v,y,.54),x,y],'#fffcec',1.4)
 }
 for(let e of s.events){
 let dt=t-e.t;if(dt<0)break
 if(dt>.47)continue
 let k=dt/.47
 at(e.x,e.y,e.id*9.7);c.globalAlpha=1-k
 if(k<.31){let sc=(1-k)*.67;at(0,0,0,sc);c.drawImage(...art.blast);star(0,0,21*(1-k),cream,7);end()}
 if(e.kind==='drain')dot(0,0,k*62,null,'#ff7344',4)
 for(let j=0;j<6;j++){
 let a=2.4*j,r=(13+8*j)*k
 line([r*cos(a),r*sin(a),1.25*r*cos(a),1.25*r*sin(a)],j%2?gold:'#8f563a',2.4)}
 end()}
}
export function nightfall(art,id,t,T){
 let level=id===14?.18+.55*ease(t,37,39)*(1-ease(t,72,75)):id===15?.24*(1-ease(t,94,135)):.06+.112*ease(t,15,26)*(1-ease(t,60,68))
 c.fillStyle='rgba(20,20,48,'+level+')';c.fillRect(0,0,4000,2900)
 for(let i=0;i<4;i++){
 if(id<[1,4,7,8][i])continue
 for(let j of [-1,1])for(let k=0;k<3;k++){
 let [x,y]=loc(i,k*286-188,j*(k%2?146:208))
 at(x,y)
 rect(-4,-21,8,51,'#635955',ink,2);rect(-9,-22,18,18,'#8c888c',ink,2);screw(0,-13,5)
 if(id!==14||k===1||level<.39){
 c.drawImage(...art.lamp);rect(-6,4,12,27,'#fffce6','#b6a57c',4)}
 end()}
 }
 for(let j=0;j<3;j++){
 let x=1820+j*180,y=1450
 if(id===14&&level>.4){at(x,y,T*1.2+j*tau/3);c.translate(-251,0);c.drawImage(...art.beam);end()}
 }
}

