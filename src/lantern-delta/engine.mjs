import {monster as tusker} from './prism/tusker.mjs'
import {boar} from './prism/action.mjs'
import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from './art.mjs'
import {roster,schedule,scenario,levels,teams,countryNames,garrison,defaultStory,parseStory,DURATION,HOOK,END_AT} from './levels.mjs'
import {init,movie} from './prism/stage.mjs'
import {props,convoy} from './scenery.mjs'
import {sectors,local,view,squad,enemy} from './scene.mjs'
import {path,choreograph,postCodes,tanks} from './field/action.mjs'
import {raidEffects} from './raiders.mjs'
import {beforeFight} from './animation.mjs'
import {guns,ports,airflash,streaks,detonation} from './field/artillery.mjs'
import {flight,armor} from './field/crew.mjs'
import {effects,burst} from './field/stage.mjs'
import {ending,plate,tape,fit} from './ui.mjs'
import {vacant,baseArt,compound,guardLine,workCrew,pressure,survey} from './compound.mjs'
export function prepareArt(make,flags,base){
 const raw=vacant(make,base),a=init(make,raw,flags)
 const art={...a,raw,...props(make),...baseArt(make),make}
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
import {phaseStrip} from './phases.mjs'
import {flankBattle,wideView,opLabel,gateReadout} from './response.mjs'
import {escaped} from './encounters.mjs'
function alert(d,t,failure){
 if(d.id===15&&t>d.len-7)return escaped(d,t)?[d.done,'EVACUATION CONFIRMED']:['CLEAR THE TRACKS','TRAIN IN TRANSIT']
 let a=t-d.bossAt
 if(t>d.len-5)return [d.done,'SECTOR CLEAR']
 if(d.id===1&&t<failure){
  if(t< -10)return null
  if(t< -7)return ['VIETNAM','CLAIM THE CROSSROADS']
  if(t< -1)return ['COMMAND POST',floor(clamp((t+7)/5.9)*100)+'%']
  if(t<6.9)return ['CLOSE THE PERIMETER',floor(E(t,-1,6.6)*100)+'%']
  if(t<12)return ['MOVEMENT ON THE WEST ROAD','WAVE 01']
  if(t<15)return ['HOLD THE LINE','VIETNAM']
  if(t>=16)return ['RUNNER ZOMBIES','WEST GATE']
  return null
 }
 if(t<failure)return t>=d.breach-4?[d.type.toUpperCase()+' ZOMBIES',d.name]:null
 if(t<d.arrival)return [d.challenge,'SOS   /   SEND HELP']
 if(t<d.dig)return [d.id===1?'JAPAN':countryNames.slice(d.id*2-2,d.id*2).join('   +   '),d.build.toUpperCase()+'   /   INBOUND']
 if(t<d.ready)return [d.task,'BUILDING   '+floor(100*(t-d.dig)/(d.ready-d.dig))+'%']
 if(t<d.deploy+.3)return [d.unlock,d.buildingModule==='none'?'ONLINE':d.buildingModule.toUpperCase()+' ONLINE']
 if(d.extraWave!=='none'&&t>=d.deploy+3&&t<d.deploy+5)return [d.extraWave.toUpperCase()+' REINFORCEMENTS','SECOND WAVE']
 if(t>=d.deploy+.3&&t<d.deploy+2.55)return [d.type.toUpperCase()+' INTERCEPT',d.unlock]
 if(d.boss&&a>=-1.6&&a<2.3)return [d.name,'BOSS INBOUND']
 const list=({
 1:[],2:[[26,'FIRST SALVO']],3:[[37,'BRACE FOR IMPACT'],[51,'THE LOWER POST IS DOWN'],[55,'RECONNECT THE POST'],[59,'SHIELD UP!']],
 4:[[32,'SWEEP THE EAST ROAD']],5:[[35,'COVER THE CROSSING']],
 6:[[35,'THE EGGS ARE OPENING'],[43,'MORE HATCHLINGS!'],[59,'SEAL THE NESTS']],
 7:[[31,'MOVEMENT IN THE PINES']],8:[[31,'HOLD THE SPAN']],
 9:[[40,'THE BRIDGE IS FLOODING'],[48,'POWER RESTORED'],[65,'LAST SURGE']],
 10:[[26,'SECOND FLIGHT']],11:[[40,'KEEP THEM OFF THE RAILS']],
 12:[[30,'SOMETHING IS COMING']],13:[[37,'CALL IN THE RESERVES']],
 14:[[38,'RESTART BOTH GENERATORS'],[46,'LIGHTS ON']],
 15:[[26,'THE LAST TRAIN IS READY'],[47,'FIRST SQUAD OFFLINE'],[60,'THE SIREN STRIKES AGAIN'],[73,'BREAK THE SIGNAL'],[82,'ALL SQUADS ONLINE'],[89,'ONE LAST PUSH']]
 })[d.id]
 let m=list.find(([v])=>t>=v&&t<v+2.7)
 return m?[m[1],d.name]:null
}
function hud(t,s,title){
 const {d,boss}=s,n=garrison(d,t)
 if(n===0)return
 tape(80,63,310,98);tx('LEVEL '+String(d.id).padStart(2,'0')+'    /    15',107,90,32,ink);tx(['WEST GATE','EAST GATE','NORTH WALL','RIVER GATE'][d.lanes[0]],107,130,26,'#614531')
 if(d.id!==1||t>=7){
 let hit=boss?boss.marks.findLastIndex(v=>v<=t)+1:0,vs=boss&&t>=boss.start
 plate(580,61,760,82);fit(vs&&hit===boss.limit?'BOSS DOWN':(vs?d.name:"GATE   "+Math.round(100-100*pressure(s,t))+"%"),746,101,30,278,cream)
 R(900,90,400,24,ink,null,4);R(901,91,398*(vs?1-boss.damage[hit]:1-pressure(s,t)),22,vs||pressure(s,t)>.65?'#e15137':'#d5a84f',null,4)
 if(vs&&hit<boss.limit){
  phaseStrip(d.id,t-boss.start)
  if(d.bossArmor!=='standard'){plate(1360,69,185,66);fit(d.bossArmor.toUpperCase(),1452,102,25,155,gold)}
 }
 for(let i=1;i<8;i++)L([900+i*50,90,900+i*50,114],'#261c2555',3)
 }
 tape(1567,63,273,81);tx(n+(n===1?' COUNTRY':' COUNTRIES'),1702,101,33,ink,'center')
 gateReadout(s,t)
 let note=opLabel(s,t)||alert(d,t,s.failure)
 if(d.id===12&&t>=29.45&&t<35)note=t<31.15?['TREMORS ON THE WEST ROAD','HEAVY CONTACT']:['THE TUSKER','CHARGING THE WEST GATE']
 if(d.id===1&&t>=-7.55&&t< -5.9)note=null
 if(d.id===1&&t>=-5.9&&t< -4.8)note=['HEADQUARTERS','NORTHWEST LOT   /   01']
 if(d.id===8&&t>=1.6&&t<4.6)note=['SOUTH FERRY','NO BRIDGE   /   SWIMMERS IN THE WATER']
 if(d.id===1&&t>=-1&&t<6.9&&note){plate(658,467,604,116);fit(note[0],960,503,37,562,cream);tx(note[1],960,551,28,gold,"center");return}
 if(pair(d,t)&&t>d.len-4.71)note=null
 if(note){plate(548,842,824,103);fit(note[0].toUpperCase(),960,878,40,770,cream);tx(note[1].toUpperCase(),960,920,23,gold,'center')}
 let w=44*n+34
 R(960-w/2,958,w,62,'#211b22f0',gold,6,2)
 for(let k=0;k<n;k++)flag(teams[k],960+(k-(n-1)/2)*44,989,k>=n-2?40:34)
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
 const s=choreograph(d,seed)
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
 let vertical=ctx.canvas.width<ctx.canvas.height,inner=vertical?art.make(1920,1080):ctx.canvas
 const clock=schedule(sims)
 let screen=inner.getContext('2d'),p=movie(screen,art,sims[11].d.bossArmor)
 sims[11].rescue=p.sim
 const sums=Object.fromEntries(teams.map(k=>[k,0]))
 for(let s of sims){for(let e of s.events)sums[teams[e.k]]++;for(let e of s.ops?.events??[])sums[teams[e.k]]++}
 for(let q of p.sim.shots)if(q.dest==='boar'&&q.landing<=40)sums[teams[q.source==='guard'?q.k:q.source==='tank'?tanks[q.k][2]:q.source==='post'?postCodes[q.k]:q.source==='heli'?1:2]]++
 function draw(f){
  const now=max(0,min(DURATION-1/60,clock.source(Math.round(f)/60)))
  const flash=now<3.25
  let T=flash?1007.2+now:now,i=T<HOOK?-1:T>=END_AT?15:levels.findLastIndex(d=>T>=d.start)
  let s=sims[i<0?0:min(i,14)],d=s.d,t=T-(i===15?END_AT:d.start)
  if(i===11&&t>=35&&t<75){
   let v=i===11?t-35:T,u=min(39.983,v)
   p.draw(Math.round(u*60),vertical)
   setContext(screen)
   if(i===11&&v>39.42&&v<40){
    let f=E(v,39.42,40),u=1110-530*f,w=824-275*f
    glow(u,w,72,'#71faff',.91)
    L([1110,824,u,w],'#53eaf982',14);L([1110,824,u,w],'#caffff',5)
    star(u,w,25,cream,7)
    if(v>39.94){c.globalAlpha=E(v,39.94,40);R(0,0,1920,1080,'#fff5d8',null);c.globalAlpha=1}
   }
   if(v<40)return {i,t}
  }
  setContext(screen);c.resetTransform();c.imageSmoothingQuality='low'
  let finished=i===15,after=i===11&&t>=75,h=after?t-75:t
  let [gx,gy,r]=sectors[d.lanes[0]]
  let [x,y,z]=finished?[750,0,.645+.025*sin(t*.5)]:after?path(h,[[0,-146,9,1.49],[1.1,-278,10,1.71],[4,69,0,1.14],[9,750,0,.84]]):wideView(s,t,survey(d,t,view(d,t)))
  if(!finished)[x,y,z]=framing(s,t,[x,y,z])
  if(flash){[x,y,z]=path(now,[[0,-287,6,1.63],[1.8,-186,0,1.2],[3.25,-37,0,1.02]])}
  else if(T<6.95&&!vertical)[x,y,z]=path(T,[[3.25,750,215,.60],[4.55,750,181,.62],[6.95,x,y,z]])
  else if(T<4.6)[x,y,z]=path(T,[[3.25,468,-230,1.57],[4.6,x,y,z]])
  if(vertical&&now>7.8){
   const zoom=E(now,7.8,10.15)
   x=M(x,226,zoom);y=M(y,-330,zoom);z=M(z,2.55,zoom)
  }
  let old=finished&&t>=6*38/50.5&&t<10.75*38/50.5
  R(0,0,1920,1080,'#242c2c',null)
  // The camera translates and zooms. Only combat coordinates turn with the gate.
  const wx=gx+cos(r)*x-sin(r)*y,wy=gy+sin(r)*x+cos(r)*y
  const cx=max(960/z,min(4000-960/z,wx)),cy=max(540/z,min(2900-540/z,wy))
  c.drawImage(art.raw,cx-960/z,cy-540/z,1920/z,1080/z,0,0,1920,1080)
  at(960-z*cx,540-z*cy,0,z)
  if(!old){
   compound(art,d,finished?200:t,T,r,true,finished?null:s.ops)
   if(!finished&&([8,9].includes(d.id)&&t>=0||[11,15].includes(d.id)&&t>d.ready))convoy(art,d,t,T)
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
     enemy(s,t);effects(t,art,s);ports(t,s);streaks(t,s,false)
     for(let q of s.visibleHeavy[floor(t)]??[])detonation(q,t,t<d.arrival||Math.abs(t-s.intercept)<2?.46:1)
     squad(t,art,s);raidEffects(art,s,t);workCrew(art,s,t);flankBattle(s,t,art)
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
  else if(!vertical){
   if(flash){
    plate(565,817,790,121);fit('THE LAST TRAIN IS TRAPPED',960,860,43,750,cream)
    fit('30 COUNTRIES    /    ONE WAY OUT',960,906,26,700,gold)
   }else{
    hud(t,s,story.title)
    if(i>=0)handover(s,sims[i+1]?.d,t)
    if(now>3.47&&now<5.9){
     at(0,0);c.globalAlpha=E(now,3.47,3.77)*(1-E(now,5.47,5.9))
     const px=960+(2260-cx)*z,py=540+(2226-cy)*z
     L([px-178,py,px-118,py-48,px,py-48],cream,3)
     plate(px-9,py-80,298,64);fit('SOUTH FERRY',px+140,py-49,29,265,cream)
     end()
    }
    if(now>=3.25&&now<6.24){plate(738,193,444,67);fit('EARLIER THAT DAY',960,225,36,409,gold)}
   }
  }
  if(after&&h<.4){at(0,0);c.globalAlpha=1-E(h,0,.4);R(0,0,1920,1080,'#fff5d8',null);end()}
  if(after&&h<4){plate(721,843,478,88);tx('THE TUSKER   /   DOWN',960,884,41,gold,'center')}
  let fade=finished?E(t,37.1,38):0
  if(now>3.05&&now<3.52){at(0,0);c.globalAlpha=E(now,3.05,3.25)*(1-E(now,3.25,3.52));R(0,0,1920,1080,'#fff2c6',null);end()}
  if(fade){at(0,0);c.globalAlpha=fade;R(0,0,1920,1080,ink,null);end()}
  if(vertical){
   setContext(ctx);c.resetTransform()
   let [cx]=flash?[817]:path(T,[[0,960],[1,1190],[3.8,1070],[5,980],[8,990],[11,960]])
   c.drawImage(inner,cx-303.75,0,607.5,1080,0,0,1080,1920)
   plate(112,115,856,101);fit(story.title,540,163,56,710,cream)
   plate(102,1500,876,128);tx(flash?'CAN THE TRAIN ESCAPE?':t< -7?'ONE COUNTRY':t< -1?'BUILD THE FIRST BASE':'CAN IT HOLD?',540,1562,60,gold,'center')
  }
  return flash?{i:-1,t:now-HOOK}:{i,t}
 }
 return {draw,sims,sums,story,clock,rescue:p.sim}
}


