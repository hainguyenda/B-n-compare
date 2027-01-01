import {monster as tusker} from './prism/tusker.mjs'
import {boar} from './prism/action.mjs'
import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from './art.mjs'
import {roster,schedule,scenario,levels,teams,countryNames,garrison,defaultStory,parseStory,stage,screen as onScreen,openClock,DURATION,HOOK,END_AT} from './levels.mjs'
import {init,movie,readings} from './prism/stage.mjs'
import {camera as rescueCam} from './prism/action.mjs'
import {props,convoy} from './scenery.mjs'
import {sectors,local,view,squad,enemy} from './scene.mjs'
import {path,choreograph,postCodes,tanks} from './field/action.mjs'
import {raidEffects} from './raiders.mjs'
import {beforeFight} from './animation.mjs'
import {guns,ports,airflash,streaks,detonation} from './field/artillery.mjs'
import {flight,armor} from './field/crew.mjs'
import {effects,burst} from './field/stage.mjs'
import {ending,plate,corners,bossBar,note,recap,tally} from './ui.mjs'
import {vacant,baseArt,compound,guardLine,workCrew,pressure,survey,setBare} from './compound.mjs'
import {setLights} from './art.mjs'
import {trainArt,stranded,strandedCam,say,finaleBack,finaleFront,finaleBoss,finaleOver,finaleCam} from './train.mjs'
import {hook} from './hook.mjs'
import {plan as fallPlan,healthAfter,ruinState,fallGround,fallHorde,fallTanks,fallBoss,fallCrew,fallCam,fallTitle,fallNotes,ROUND} from './fall.mjs'
import {besiege,siegeGround,siegePeople,siegeCam} from './siege.mjs'
import {talk,prepare,levelTitle} from './talk.mjs'
export function prepareArt(make,flags,base){
 const raw=vacant(make,base),a=init(make,raw,flags)
 const art={...a,raw,...props(make),...baseArt(make),...trainArt(make),make}
 // Use this same built-up map for the rescue close-up.
 const saved=c
 setContext(art.base.getContext('2d'));c.drawImage(raw,110,-655)
 at(110,-655);compound(art,levels[11],34,744,0,true);end()
 at(1360,795)
 for(let j of [-1,1]){at(-49,j*310,0,.76);c.drawImage(...art.hardpoint);end();at(39,j*435,0,.76);c.drawImage(...art.hardpoint);end()}
 end();setContext(saved)
 return art
}
import {framing,handover,pair,interaction} from './relay.mjs'
import {phase} from './phases.mjs'
import {flankBattle,wideView,gateReadout} from './response.mjs'
import {gateNames} from './operations.mjs'
// One short note at a time: [level second, words, small print]. The picture and the voices carry the rest.
function notes(s){
 const {d,ops:o,failure}=s,out=[]
 const add=(t,a,b)=>out.push([t,a,b])
 if(d.id===1)add(14.6,'HOLD THE LINE','WAVE 01')
 if(d.id===8)add(4.4,'SOUTH FERRY','NO BRIDGE   /   SWIMMERS IN THE WATER')
 add(failure,d.challenge,'SOS   /   SEND HELP')
 add(d.arrival+.35,d.id===1?countryNames[1]:countryNames.slice(d.id*2-2,d.id*2).join('   +   '),d.build+'   /   INBOUND')
 add(d.dig+1.1,d.task,'')
 add(d.ready+.2,d.unlock,d.buildingModule==='none'?'ONLINE':d.buildingModule+' ONLINE')
 if(d.extraWave!=='none')add(d.deploy+3,d.extraWave+' REINFORCEMENTS','SECOND WAVE')
 if(d.boss&&d.id!==12)add(d.bossAt-1.2,d.name,'BOSS INBOUND')
 for(const [t,a] of ({3:[[51,'THE LOWER POST IS DOWN'],[59,'SHIELD UP!']],6:[[59,'SEAL THE NESTS']],9:[[40,'THE BRIDGE IS FLOODING'],[65,'LAST SURGE']],
  11:[[40,'KEEP THEM OFF THE RAILS']],12:[[30.4,'THE TUSKER'],[45.4,'GET JAPAN INSIDE'],[59.8,'SHIELD ONLINE'],[75.3,'THE TUSKER IS DOWN']],
  13:[[37,'CALL IN THE RESERVES']],14:[[44,'LIGHTS ON']],15:[[48,'FIRST SQUADS OFFLINE'],[74,'SHE IS JAMMING EVERYTHING'],[80.6,'THE LAST TRAIN HAS NO SIGNAL']]})[d.id]??[])add(t,a,'')
 if(o){
  const g=o.gates[0],name=gateNames[g.gate]
  add(o.start,'REINFORCE THE '+name+' GATE',o.gates.length+1+' FRONTS')
  if(Number.isFinite(g.fallen)){add(g.fallen,name+' GATE BREACHED','REPAIR TEAM EN ROUTE');add(g.restored,name+' GATE RESTORED','')}
 }
 add(d.id===15?105.6:d.id===12?79:d.len-7.6,d.done,'')
 return out.sort((a,b)=>a[0]-b[0])
}
function hud(t,s,u,q,score){
 const {d,boss}=s,n=garrison(d,t)
 const inset=d.id===12&&t>=35&&t<75,r=inset?readings(t-35,s.rescue):null
 if(n){corners(d,n,q!=null?ruinState({...s.fall,q}).gate:r?r.hp/100:1-pressure(s,t),score.total);tally(teams.slice(0,n),score.each,score.fresh)}
 if(q!=null){
  const left=s.boss?1-s.fall.dead:1
  if(q<11||q>ROUND)bossBar(d.name,q<11?left:left+(1-left)*E(q,ROUND+.2,ROUND+1.5),0)
  const m=fallNotes(q);if(m)note(m[1],m[2],q-m[0],2.2)
  return
 }
 if(r)bossBar(d.name,r.boss,phase(12,t-35))
 else if(boss&&t>=boss.start){
  const hit=boss.marks.findLastIndex(v=>v<=t)+1
  if(hit<boss.limit)bossBar(d.name,t>s.fall.at?healthAfter(s,1-boss.damage[hit]):1-boss.damage[hit],phase(d.id,t-boss.start))
 }
 gateReadout(s,t)
 if(pair(d,t)&&t>d.len-4.9||u<1.86)return
 const list=s.notes??=notes(s),m=list.findLast(q=>q[0]<=t)
 if(m)note(m[1].toUpperCase(),m[2].toUpperCase(),t-m[0])
}
function lighting(t,s,x,y,z){
 let id=s.d.id
 let night=([5,7,11,13,15].includes(id)?.14:0)+(id===14?.44*E(t,13,17)*(1-E(t,40,46)):0)
 if(id!==1)night*=E(t,0,2)*(1-E(t,s.d.len-2,s.d.len))
 if(night){at(0,0);c.globalAlpha=night;R(0,0,1920,1080,'#0b1636',null);end()
  for(let j of [-1,1]){at(960-x*z,540+(j*310-y)*z,PI+j*.53*sin(.9*t),z)
   P([0,-7,750,-122,750,122,0,7],gr(0,0,750,0,'#fff3b561','#fff7b900'),null)
   glow(0,0,99,'#ffe692',.77);end()}}
 if([5,9,14].includes(id))for(let i=0;i<154;i++){
  let u=(i*101.93+2200-t*318%2100)%2080,v=(i*81.31+t*885)%1130
  L([u,v,u-7,v+21],'#d4fbff59',1.65)}
}
let cached
function compile(d,seed){
 const s=besiege(choreograph(d,seed))
 // The last Siren falls to the whistle, so her scripted finishing shell is never drawn.
 // The guns fall quiet around Vietnam's breath.
 if(d.id===15){
  const quiet=q=>q.finish||q.t>85.2&&['jet','heli'].includes(q.source)||q.t>88.6&&q.dest==='boar'
  s.heavy=s.heavy.filter(q=>!quiet(q));s.shots=s.shots.filter(q=>!quiet(q))
  s.passes=s.passes.filter(o=>o<50)
 }
 s.visibleHeavy=Array.from({length:d.len+1},(_,i)=>s.heavy.filter(q=>q.t<i+1&&q.landing>=i-2))
 return s
}
export async function warmup(story,report){
 story=parseStory(story)
 const key=JSON.stringify(story)
 if(cached?.key===key)return
 roster(story)
 const sims=[]
 for(const d of scenario(story)){
  report(d.id)
  await new Promise(done=>setTimeout(done,0))
  sims.push(compile(d,story.seed))
 }
 cached={key,sims}
}
export async function readyArt(make,flags,terrain){
 const art=prepareArt(make,flags,terrain)
 if(typeof createImageBitmap!=='function')return art
 async function freeze(a){
  for(const k of Object.keys(a)){
   const v=a[k]
   if(Array.isArray(v))await freeze(v)
   else if(v?.getContext&&v.width>48){
    try{a[k]=await createImageBitmap(v)}catch{}
   }
  }
 }
 await freeze(art)
 return art
}
export function director(ctx,art,story=defaultStory){
 story=parseStory(story)
 roster(story)
 const key=JSON.stringify(story)
 if(!cached||cached.key!==key)cached={key,sims:scenario(story).map(d=>compile(d,story.seed))}
 const sims=cached.sims.map(s=>({...s}))
 const vertical=ctx.canvas.width<ctx.canvas.height,screen=ctx
 const clock=schedule(sims)
 const p=movie(screen,art,sims[11].d.bossArmor)
 sims[11].rescue=p.sim
 for(const s of sims)fallPlan(s)
 const speech=sims.map(prepare),quiet=art.make(8,8)
 // One ledger for the counter on screen and the table at the end: [second of the film, country].
 const ledger=[]
 const rescueOwner=q=>q.source==='guard'||q.source==='rim'?q.k:q.source==='tank'?tanks[q.k][2]:q.source==='post'?postCodes[q.k]:q.source==='heli'?1:2
 for(const s of sims){
  const put=(t,k)=>ledger.push([s.d.start+onScreen(s.d,t),k])
  for(const e of s.events)if(e.kind==='save'&&!(s.d.id===12&&e.t>=35))put(e.t,e.k)
  for(const e of s.ops?.events??[])put(e.t,e.k)
  for(const q of s.fall?.kills??[])ledger.push([s.d.start+s.fall.at+q.q,q.k])
 }
 {const by=p.sim.shots.map(rescueOwner),near=p.sim.shots.filter(q=>q.source!=='rim').sort((a,b)=>a.landing-b.landing)
  for(const e of p.sim.events)if(e.t>=0&&e.t<40){const q=near.find(q=>Math.abs(q.landing-e.t)<1e-6)??near.find(q=>q.landing>=e.t);ledger.push([sims[11].d.start+onScreen(sims[11].d,35+e.t),q?rescueOwner(q):0])}}
 ledger.sort((a,b)=>a[0]-b[0])
 const books=teams.map((_,k)=>ledger.filter(q=>q[1]===k).map(q=>q[0])),all=ledger.map(q=>q[0])
 const upto=(a,t)=>{let lo=0,hi=a.length;while(lo<hi){const m=(lo+hi)>>1;if(a[m]<=t)lo=m+1;else hi=m}return lo}
 const score=t=>{const each=books.map(b=>upto(b,t));return {each,total:upto(all,t),fresh:each.map((n,k)=>n?t-books[k][n-1]:9)}}
 const sums=Object.fromEntries(teams.map((c,k)=>[c,books[k].length]))
// Where the camera is at any second of a level. Bubbles use it to find their speaker.
 function lens(i,u){
  const s=sims[i],d=s.d,{t,q}=stage(d,u),[gx,gy,r]=sectors[d.lanes[0]]
  let v
  if(q!=null){const a=framed(i,t);return {...aim(gx,gy,r,fallCam(s,q,a,a),t),q}}
  if(i===11&&t>=35&&t<75)return {t,gx,gy,r,x:0,y:0,...(([x,y,z])=>({cx:1250+x,cy:1450+y,z}))(rescueCam(min(39.983,t-35)))}
  if(i===11&&t>=75)v=framing(s,t,path(t-75,[[0,-146,9,1.49],[1.1,-278,10,1.71],[4,69,0,1.14],[9,750,0,.92]]))
  else v=framed(i,t,true)
  return aim(gx,gy,r,v,t)
 }
 function framed(i,t){
  const s=sims[i],d=s.d
  const v=framing(s,t,siegeCam(s,t,wideView(s,t,survey(d,t,view(d,t)))))
  return i===14?finaleCam(t,v):v
 }
 function aim(gx,gy,r,[x,y,z],t){
  // The camera translates and zooms. Only combat coordinates turn with the gate.
  const wx=gx+cos(r)*x-sin(r)*y,wy=gy+sin(r)*x+cos(r)*y
  return {t,gx,gy,r,x,y,z,cx:max(960/z,min(4000-960/z,wx)),cy:max(540/z,min(2900-540/z,wy))}
 }
 const project=i=>([x,y],u)=>{
  const l=lens(i,u),wx=l.gx+cos(l.r)*x-sin(l.r)*y,wy=l.gy+sin(l.r)*x+cos(l.r)*y
  return [960+(wx-l.cx)*l.z,540+(wy-l.cy)*l.z,l.z]
 }
 // The opening borrows the finished forts and paints them black.
 const fort={
  ground(i,x,y,z,W,H){
   const {cx,cy}=place(i,x,y),k=max(W/z/4000,H/z/2900,1)
   c.drawImage(art.raw,cx-W/2/z/k,cy-H/2/z/k,W/z/k,H/z/k,0,0,W,H)
  },
  shape(i,t,q,x,y,z,W,H){
   const s=sims[i],d=s.d,{cx,cy,gx,gy,r}=place(i,x,y),dark={...art,beam:[quiet,0,0,1,1]}
   if(!i)t=min(t,-1.35)
   setLights(false);setBare(true)
   try{
    at(W/2-z*cx,H/2-z*cy,0,z);compound(dark,d,t,q,r,true,null)
    at(gx,gy,r)
    if(i){guardLine(dark,s,t,q);guns(t,s);armor(t,dark,s.batteries,d,s.ops);squad(t,dark,s)
     for(const o of s.passes)if(t>=o+9&&t<o+36)flight(t-o,dark,true,d)}
    else{at(92,16);workCrew(dark,s,t,q+1);end()}
    end();end()
   }finally{setLights(true);setBare(false)}
  }}
 function place(i,x,y){
  const [gx,gy,r]=sectors[sims[i].d.lanes[0]]
  return {gx,gy,r,cx:gx+cos(r)*x-sin(r)*y,cy:gy+sin(r)*x+cos(r)*y}
 }
 function voices(i,u){talk(sims[i],speech[i],u,v=>stage(sims[i].d,v),project(i))}
 function draw(f){
  const now=max(0,min(DURATION-1/60,clock.source(Math.round(f)/60)))
  if(now<HOOK){hook(ctx,art,art.make,fort,now);return {i:-1,t:now-HOOK}}
  const i=now>=END_AT?15:levels.findLastIndex(d=>now>=d.start),T=now
  let s=sims[min(i,14)],d=s.d,u=T-(i===15?END_AT:d.start),{t,q:lost}=i===15?{t:recap(u),q:null}:stage(d,u),tab=score(now)
  setContext(screen);c.resetTransform();c.globalAlpha=1
  if(lost!=null){defeat(i,u,t,lost,T,tab);return {i,t}}
  if(i===11&&t>=35&&t<75){
   const v=t-35
   p.draw(Math.round(min(39.983,v)*60),true);setContext(screen)
   if(v>39.42&&v<40){
    let f=E(v,39.42,40),u=1110-530*f,w=824-275*f
    glow(u,w,72,'#71faff',.91)
    L([1110,824,u,w],'#53eaf982',14);L([1110,824,u,w],'#caffff',5)
    star(u,w,25,cream,7)
   }
   hud(t,s,u,null,tab);voices(i,u)
   if(v>39.94){c.globalAlpha=E(v,39.94,40);R(0,0,1920,1080,'#fff5d8',null);c.globalAlpha=1}
   return {i,t}
  }
  if(i===14&&t>=31.2&&t<36.05){cutaway(t-31.2,s,t);return {i,t}}
  c.imageSmoothingQuality='low'
  let finished=i===15,after=i===11&&t>=75,h=after?t-75:t
  const {gx,gy,r,x,y,z,cx,cy}=finished?aim(...sectors[0],[750,0,M(.92,.645,E(u,0,2))+.025*sin(t*.5)*E(u,0,2)],t):lens(i,u)
  let old=finished&&t>=6*38/50.5&&t<10.75*38/50.5
  R(0,0,1920,1080,'#242c2c',null)
  c.drawImage(art.raw,cx-960/z,cy-540/z,1920/z,1080/z,0,0,1920,1080)
  at(960-z*cx,540-z*cy,0,z)
  if(!old){
   compound(art,d,finished?200:t,T,r,true,finished?null:s.ops)
   if(!finished&&([8,9].includes(d.id)&&t>=0||d.id===11&&t>d.ready))convoy(art,d,t,T)
  }
  if(!finished&&i>=0&&i<14&&t>d.len-2.3){
   const next=sims[i+1]
   at(...sectors[next.d.lanes[0]])
   c.globalAlpha=E(t,d.len-2.3,d.len-.28)
   beforeFight(art,next,t-d.len);end()
  }
  at(gx,gy,r)
  if(!old){
   let clock=finished?d.len-1:t
   guardLine(art,s,clock,T)
   if(d.id===3&&t>=51&&t<56){at(-8,184);D(0,0,65,'#423638',ink,4);for(let j=0;j<14;j++){at(46*cos(j*6),42*sin(j*3),j);R(-14,-9,27,15,'#766857',ink,2);end()}glow(0,0,85,'#ff5a1d',.9);tx(Math.round(E(t,51,56)*100)+'%',0,0,26,cream,'center');end()}
   if(!finished){
    
    if(!after){
     guns(t,s);beforeFight(art,s,t,[(cx-gx)*cos(r)+(cy-gy)*sin(r),(cy-gy)*cos(r)-(cx-gx)*sin(r),z,abs(sin(r))>.5]);armor(t,art,s.batteries,d,s.ops)
     for(let o of s.passes)if(t>=o+9&&t<o+36)flight(t-o,art,false,d)
     if(d.id===12&&t>=29.4){
      const v=t-35,[u,w]=boar(v)
      if(v>-3.65){
       at(-1250,-1450);c.globalAlpha=E(v,-3.65,-1.08)
       beforeFight(art,p.sim,v);end()
      }
      for(let k=0;k<18;k++){
       let a=(t*1.96+k*.053)%1
       O(u-105-a*220,w+sin(k*7)*(43+108*a),25+42*a,11+22*a,'#ead5a648',null)
      }
      tusker(v,art,[])
     }
     siegeGround(art,s,t)
     if(d.id===15)finaleBack(art,s,t)
     enemy(s,t);if(d.id===15)finaleBoss(s,t)
     effects(t,art,s);ports(t,s);streaks(t,s,false)
     for(let q of s.visibleHeavy[floor(t)]??[])detonation(q,t,q.dest==='boar'?.48:t<d.arrival||Math.abs(t-s.intercept)<2?.46:1)
     squad(t,art,s);raidEffects(art,s,t);workCrew(art,s,t,i?t:u);flankBattle(s,t,art)
     siegePeople(art,s,t)
     if(d.id===15)finaleFront(art,s,t)
     for(let o of s.passes)if(t>=o+9&&t<o+36)flight(t-o,art,true,d)
     streaks(t,s,true);airflash(t,s)
    }else{
     at(-416,10);O(0,0,156,107,'#311c27a9',ink,3)
     for(let j=0;j<23;j++){let b=j*2.41;at(115*sin(b),83*cos(b),b);R(-31,-12,65,27,j%3?'#7f3844':'#565752',ink,3);end()}
     for(let j=0;j<9;j++)burst(112*sin(j*4),91*cos(j*4),h-.07*j,168,j%3===1)
     end();guns(t,s);armor(t,art,s.batteries,d,s.ops);squad(t,art,s)
    }
   }
  }
  if(!finished){
   if(t>=d.ready&&d.buildingModule&&d.buildingModule!=='none'){
    const scan=d.buildingModule==='scanner'
    at(-7,-106)
    G(8,24,'#495c55',ink,4);D(0,0,14,scan?'#76e0b0':'#6dddfa')
    if(scan){
     at(0,0,PI+.62*sin(t*3))
     P([0,0,365,-81,365,81],'#6bffb440',null);L([0,0,365,0],'#8cffc5',2);end()
    }else{
     A(0,106,135,2.1,4.18,'#6adaff77',15)
     A(0,106,135,2.1,4.18,'#bbffff',3)
    }
    end()
   }
   interaction(art,s,t)
  }
  end();end()
  if(!finished)lighting(t,s,x,y,z)
  c.drawImage(art.v,0,0,1920,1080)
  if(finished){if(!old){at(960-z*x,540-z*y,0,z);guns(d.len,s);armor(d.len,art,s.batteries,d);squad(d.len,art,s);end()}ending(t,sums)}
  else{
   hud(t,s,u,null,tab);handover(s,t);voices(i,u);levelTitle(d,u)
   if(d.id===15)finaleOver(t)
  }
  if(after&&h<.4){at(0,0);c.globalAlpha=1-E(h,0,.4);R(0,0,1920,1080,'#fff5d8',null);end()}
  if(!i&&u<.3){at(0,0);c.globalAlpha=1-E(u,0,.3);R(0,0,1920,1080,'#0b0a12',null);end()}
  if(i===14&&t>36.05&&t<36.25){at(0,0);c.globalAlpha=1-E(t,36.05,36.25);R(0,0,1920,1080,'#dff8ff',null);end()}
  let fade=finished?E(t,37.1,37.95):0
  if(fade){at(0,0);c.globalAlpha=fade;R(0,0,1920,1080,ink,null);end()}
  return {i,t}
 }
 // The lost round: same fort, same people, no battle clock.
 function defeat(i,u,t,q,T,tab){
  const s=sims[i],d=s.d,f=s.fall,{gx,gy,r,x,y,z,cx,cy}=lens(i,u),ruin=ruinState({...f,q})
  c.imageSmoothingQuality='low';R(0,0,1920,1080,'#242c2c',null)
  c.drawImage(art.raw,cx-960/z,cy-540/z,1920/z,1080/z,0,0,1920,1080)
  at(960-z*cx,540-z*cy,0,z)
  compound(art,d,t,T,r,true,null,ruin)
  at(gx,gy,r)
  guardLine(art,s,t,T,ruin)
  if(q<1.5||q>18.9){at(0,0);if(q>2)c.globalAlpha=E(q,18.9,20);guns(t,s);end()}
  fallGround(art,s,q,T);fallHorde(art,s,q,T);fallTanks(art,s,q,T);fallBoss(art,s,q,T);fallCrew(art,s,q,T)
  end();end()
  lighting(t,s,x,y,z)
  if(ruin.dark>.01){at(0,0);c.globalAlpha=ruin.dark*.46;R(0,0,1920,1080,'#0a0c24',null);end()
   if(d.id===15&&q>11)for(const o of f.crew.slice(0,12)){const [a,b]=project(i)([...o.work],u);if(q>16)glow(a,b,150*z,'#ffd98a',.5*ruin.dark)}}
  c.drawImage(art.v,0,0,1920,1080)
  hud(t,s,u,q,tab);fallTitle(s,q);voices(i,u)
  for(const k of [11,13.4]){const w=1-abs(q-k)/.13;if(w>0){at(0,0);c.globalAlpha=w;R(0,0,1920,1080,'#fff2d8',null);end()}}
 }
 // Belgium gets one picture through before the Siren arrives.
 function cutaway(q,s,t){
  c.imageSmoothingQuality='low';R(0,0,1920,1080,'#0b0a12',null)
  const [x,y,z]=strandedCam(q,true,false)
  at(960-x*z,540-y*z,0,z);stranded(art,q,true);end()
  c.drawImage(art.v,0,0,1920,1080)
  say('PULL!',960+(-28-x)*z,540+(20-y)*z,64,q-.95,1.15)
  say("WE CAN'T MOVE! NO SIGNAL!",960+(395-x)*z,540+(-62-y)*z,58,q-3.55,1.2)
  for(let i=0;i<1080;i+=6)R(0,i,1920,2,'#0a18221c',null)
  R(18,18,1884,1044,null,'#9ff0ff',16,6)
  D(74,80,12,sin(q*8)>-.3?'#ff4f3d':'#5a2a2a',ink,3);tx('LIVE   /   THE LAST TRAIN',102,81,44,cream,'left',undefined,8)
  const w=max(1-q/.16,E(q,4.72,4.85));if(w>0){at(0,0);c.globalAlpha=w;R(0,0,1920,1080,'#dff8ff',null);end()}
 }
 return {draw,sims,sums,story,clock,rescue:p.sim,voicesInfo:()=>speech}
}


