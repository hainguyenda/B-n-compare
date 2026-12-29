import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt,seed,fabric} from './art.mjs'
import {levels,gates,teams} from './levels.mjs'
import {loc,target,crew} from './sim.mjs'
import {soldier,zombie,stamp} from './actors.mjs'
export function fxStamps(make){
 return {
 lamp:stamp(make,310,310,()=>{glow(0,0,154,'#ffcd70',.27);glow(0,0,48,'#ffd690',.66);glow(0,0,16,'#fff4b3')},1),
 blast:stamp(make,172,172,()=>{glow(0,0,84,'#ffb840',.5);glow(0,0,38,'#ffdc72',.88);glow(0,0,12,'#fff3ce')},1),
 stain:Array.from({length:6},(_,k)=>stamp(make,66,61,()=>{
 const rng=seed(k+83);oval(0,3,18,12,'#23182591',null,0,k)
 for(let i=0;i<18;i++){let a=rng()*tau,r=rng()*25;dot(r*cos(a),r*sin(a),1+rng()*4,k%2?'#461f2c96':'#392e2ab5',null)}
 line([-8,1,1,2,11,-5],'#33242c9e',7)},1)),
 beam:stamp(make,512,242,()=>{poly([-255,-118,252,-4,252,4,-255,118],grad(-255,0,246,0,'#fff5ae00','#fff6ce32','#fff6ce8a'),null)},1)
 }
}
export function beforeFight(art,s,t){
 for(let h of s.events){
 let age=t-h.t
 if(age<0)break
 if(h.kind==='shell'||age>10)continue
 if(age>3&&h.id%3)continue
 at(h.x,h.y,h.id,1-ease(age,6,11)*.45);c.globalAlpha*=.98-.7*ease(age,1,8)
 c.drawImage(...art.stain[h.id%6])
 if(age<.49){at(-age*20,0,age*3,1-age*1.8);c.globalAlpha*=1-age*1.8;zombie(art,h.e,h.t);end()}
 end()}
 for(let e of s.enemies){if(t<e.start)break
 if(t>=e.hit)continue
 let [x,y]=target(e,t)
 at(x,y);c.globalAlpha*=ease(t,e.start,e.start+.3);zombie(art,e,t);end()}
}
export function afterFight(art,s,t){
 for(let k=0;k<s.crewCount;k++){
 let role=s.roles[k]
 if(role.vehicle&&role.row===1){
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
 let level=id===14?.2+.49*ease(t,4,7)*(1-ease(t,19,21.5)):id===15?.35*(1-ease(t,28,39)):.10+.08*sin(.054*T)
 c.fillStyle='rgba(20,20,48,'+level+')';c.fillRect(0,0,4000,2900)
 for(let i=0;i<4;i++){
 if(id<[1,4,7,8][i])continue
 for(let j of [-1,1])for(let k=0;k<3;k++){
 let [x,y]=loc(i,k*264-185,j*(k%2?120:185))
 at(x,y)
 rect(-5,-17,10,34,ink,null,3);dot(0,5,9,'#807c70',ink,2)
 if(id!==14||k===1||level<.39){
 c.drawImage(...art.lamp);rect(-5,-12,10,17,'#fffcdb','#d5b278',4)}
 end()}
 }
 for(let j=0;j<3;j++){
 let x=1820+j*180,y=1450
 if(id===14&&level>.4){at(x,y,T*1.2+j*tau/3);c.translate(-251,0);c.drawImage(...art.beam);end()}
 }
}
