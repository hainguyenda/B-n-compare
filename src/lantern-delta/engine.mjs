import {c,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt} from './art.mjs'
import {setContext,setFlags} from './art.mjs'
import {defaultStory,parseStory,levels,teams,END_AT,DURATION,HOOK} from './levels.mjs'
import {camera} from './camera.mjs'
import {actor,boat,shade,jewel} from './actors.mjs'
import {ambience,lantern,effects,aftermath} from './animation.mjs'
import {timeline,state} from './sim.mjs'
import {spirit} from './boss.mjs'
import {sceneArt,terrain,relay} from './scenery.mjs'
import {ui,hookTitle,ending} from './ui.mjs'
export function prepareArt(make,flags){
 setFlags(flags,teams)
 return sceneArt(make)
}
export function director(context,art,story=defaultStory){
 story=parseStory(story)
 const {sims,sums}=timeline(story)
 let vertical=context.canvas.width<context.canvas.height
 let W=vertical?1080:1920,H=vertical?1920:1080
 function draw(frame){
 setContext(context)
 let T=clamp(frame/(60*DURATION)) *DURATION
 T=Math.min(DURATION-1/60,Math.round(T*60)/60)
 let i=T<HOOK?-1:T>=END_AT?15:levels.findLastIndex(d=>T>=d.start)
 let sim=sims[min(14,max(0,i))],d=sim.d,t=i<0?T:i===15?T-END_AT:T-d.start
 let [x,y,z]=camera(i,t,vertical),endShot=i===15,before=endShot&&t<2.67,hook=i<0
 let st=state(sim,t)
 let light=d.id===14?1-.87*ease(t,3,8):d.id===15?.13+.68*st.hits/56+.19*ease(t,39,42):1
 let night=(d.boss?.29:.11)+.44*(1-light)
 if(d.id===15)night-=.18*ease(t,39,42)
 c.save();c.setTransform(1,0,0,1,0,0);c.scale(c.canvas.width/W,c.canvas.height/H)
 let ht=hook?(t<2.36?.92:t<5.17?5.63:mix(.28,3.22,ease(t,5.17,9.17))):t
 let id=hook&&t>=2.36&&t<5.17?8:before?1:d.id
 c.drawImage(art.base,x-W*.5/z,y-H*.5/z,W/z,H/z,0,0,W,H)
 at(W/2-z*x,H/2-z*y,0,z)
 terrain(art,id,endShot?48:hook?9:t,T)
 if(hook){light=t<2.36?.4:1-ease(t,2.36,3.97);night=.2+.5*(1-light)}
 if(endShot){light=before?0:1;night=before?.47:.08}
 st.light=light;st.night=night;st.wheel=id>5||id===5&&t>4.45
 ambience(id===1?0:id===8?1:id===15?2:3,hook?ht:endShot?T:t,st)
 if(!hook&&!endShot){
 aftermath(sim,t);relay(d,t,st)
 }
 if(!before){
 lantern(id===1?0:1,hook?ht:endShot?T:t,hook&&t<2.36)
 }
 if(hook){
 if(t>=2.36&&t<5.17){
 let q=ease(t,2.36,4.7)
 at(1430,1650-628*q,sin(t)*.1);c.globalAlpha=.76
 for(let j of [-1,1]){
 at(0,0,0,j,1)
 curve([0,0,120,-133,321,-195,450,-72,260,-52,290,105,194,40,160,144,41,63,0,0],null,0,'#15172c');end()}
 end()
 }else{
 if(t>=2.36)for(let k=0;k<2;k++)actor(0,k,ht,sim)
 if(t<2.36){
 at(1430,810,t*.3)
 ring(6,55,'#203458c7',sea,3);ring(6,43,'#296286a0',cream,2);jewel(0,0,1.16,gold);end()
 }else if(t>7.58){
 let f=ease(t,7.58,9.23)
 line([1493,811,1493-86*f,811],sea,9);line([1493,811,1493-86*f,811],cream,3);spark(1493-86*f,811,14,gold)
 }
 }
 }else if(!endShot){
 if(id===8){boat(t,2);boat(t,3)}
 for(let e of sim.enemies)if(t>=e.start&&t<e.hit)shade(e,t)
 if(sim.boss)spirit(sim.boss,t,st.hits)
 for(let k=sim.crewCount-1;k>=0;k--)actor(i,k,t,sim)
 effects(sim,t)
 if(id===14||id===15){
 for(let j=0;j<4;j++){
 let a=PI*j/2+T
 glow(1430+135*cos(a),810+135*sin(a),108,'#febb41',.32*(1-light))
 }}
 }
 for(let j=0;j<55;j++){
 let u=1430+sin(165*j)*1340+sin(T*.6+j)*25,v=950+cos(43*j)*790+sin(T*.8+j)*23
 let k=1+sin(4*T+3*j)
 dot(u,v,k*1.1,'#fff7c4b0',null)
 }
 end()
 if(hook)hookTitle(t,story.title,vertical)
 else if(endShot)ending(t,sums)
 else ui(i,t,d,sim,st)
 let rim=endShot?1-ease(t,0,.4)+.57*(1-ease(abs(t-2.67),0,.27)):hook?ease(t,10.73,11):1-ease(t,0,.33)+ease(t,d.len-.32,d.len)
 if(rim>0){c.globalAlpha=min(rim,1);rect(0,0,W,H,'#ffe7b0',null)}
 c.restore()
 return {i,t,st}
 }
 return {draw,sims,sums,story}
}
