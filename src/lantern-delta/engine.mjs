import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt,seed,fabric} from './art.mjs'
import {setFlags} from './art.mjs'
import {defaultStory,parseStory,levels,teams,HOOK,END_AT,DURATION} from './levels.mjs'
import {timeline,state} from './sim.mjs'
import {camera} from './camera.mjs'
import {sprites} from './actors.mjs'
import {props,construction,convoy} from './scenery.mjs'
import {fxStamps,nightfall,beforeFight,afterFight} from './animation.mjs'
import {monster} from './boss.mjs'
import {ui,hookTitle,ending} from './ui.mjs'
export function prepareArt(make,flags,base){
 setFlags(flags,teams);setContext(make(1,1).getContext('2d'))
 let a=make(960,540);setContext(a.getContext('2d'))
 let g=c.createRadialGradient(480,270,110,480,270,574)
 g.addColorStop(0,'#20192a00');g.addColorStop(.74,'#18152a26');g.addColorStop(1,'#100e22a3')
 c.fillStyle=g;c.fillRect(0,0,960,540)
 return {base,vignette:a,...sprites(make),...props(make),...fxStamps(make)}
}
export function director(context,art,story=defaultStory){
 story=parseStory(story)
 const {sims,sums}=timeline(story),vertical=context.canvas.width<context.canvas.height
 const W=vertical?1080:1920,H=vertical?1920:1080
 function draw(frame){
 setContext(context);c.imageSmoothingQuality='low'
 let T=min(DURATION-1/60,max(0,Math.round(frame)/60))
 let i=vertical||T<HOOK?-1:T>=END_AT?15:levels.findLastIndex(d=>T>=d.start)
 let hook=i<0,done=i===15,s=sims[hook?0:min(i,14)],d=s.d
 let t=hook?T:done?T-END_AT:T-d.start,h=hook?T+26.8:t
 let [x,y,z]=camera(i,t,vertical)
 let st=state(s,h),id=done?(t<10.75?0:15):d.id
 c.save();c.setTransform(1,0,0,1,0,0);c.scale(context.canvas.width/W,context.canvas.height/H)
 c.drawImage(art.base,x-W*.5/z,y-H*.5/z,W/z,H/z,0,0,W,H)
 at(W*.5-z*x,H*.5-z*y,0,z)
 construction(art,id,done?160:h,T)
 if(!done){const boat=id===8||id===9;if(!boat)convoy(art,d,h,T);beforeFight(art,s,h);if(boat)convoy(art,d,h,T);monster(s,h,st)}
 nightfall(art,id,done?46:h,T)
 if(!done)afterFight(art,s,h)
 end()
 c.drawImage(art.vignette,0,0,W,H)
 if(hook)hookTitle(t,story.title,vertical)
 else if(done)ending(t,sums)
 else ui(i,t,d,s,st)
 let rim=hook?ease(t,vertical?10.62:9.18,vertical?11:9.5):done?.66*(1-ease(abs(t-10.75),0,.24)):i===0?1-ease(t,0,.29):0
 if(rim>0){c.globalAlpha=rim;rect(0,0,W,H,ink,null)}
 c.restore()
 return {i,t,st}
 }
 return {draw,sims,sums,story}
}
