import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from './art.mjs'
import {levels,teams,countryNames,garrison,defaultStory,parseStory,DURATION,HOOK,END_AT} from './levels.mjs'
import {init,movie} from './prism/stage.mjs'
import {props,convoy} from './scenery.mjs'
import {sectors,local,view,squad,enemy} from './scene.mjs'
import {path,choreograph,postCodes,tanks} from './field/action.mjs'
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
 setContext(art.base.getContext('2d'));c.drawImage(raw,-30,-655)
 at(-30,-655);compound(art,levels[11],34,744,0,true);end()
 at(1360,795)
 for(let j of [-1,1]){at(3,j*340,0,.76);c.drawImage(...art.hardpoint);end();at(984,j*169,0,.76);c.drawImage(...art.hardpoint);end()}
 end();setContext(saved)
 return art
}
function alert(d,t){
 let a=t-d.bossAt
 if(t>d.len-5)return [d.done,'SECTOR CLEAR']
 if(d.id===1&&t<18.7){
  if(t< -10)return null
  if(t< -7)return ['VIETNAM','CLAIM THE CROSSROADS']
  if(t< -1)return ['COMMAND POST',floor(clamp((t+7)/5.9)*100)+'%']
  if(t<6.9)return ['CLOSE THE PERIMETER',floor(E(t,-1,6.6)*100)+'%']
  if(t<12)return ['MOVEMENT ON THE WEST ROAD','WAVE 01']
  if(t<15)return ['HOLD THE LINE','VIETNAM']
  return null
 }
 if(t<d.arrival-1.45)return t<2.4?[d.name,'NEXT WAVE']:null
 if(t<d.arrival)return [d.challenge,'SOS   /   SEND HELP']
 if(t<d.dig)return [d.id===1?'JAPAN':countryNames.slice(d.id*2-2,d.id*2).join('   +   '),d.build.toUpperCase()+'   /   INBOUND']
 if(t<d.ready)return [d.task,'BUILDING   '+floor(100*(t-d.dig)/(d.ready-d.dig))+'%']
 if(t<d.deploy+1)return [d.unlock,'ONLINE']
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
 plate(580,61,760,82);fit(vs&&hit===boss.limit?'BOSS DOWN':(vs?d.name:"GATE   "+Math.round(100-86*pressure(s,t))+"%"),746,101,30,278,cream)
 R(900,90,400,24,ink,null,4);R(901,91,398*(vs?1-hit/boss.limit:1-.86*pressure(s,t)),22,vs||pressure(s,t)>.65?'#e15137':'#d5a84f',null,4)
 for(let i=1;i<8;i++)L([900+i*50,90,900+i*50,114],'#261c2555',3)
 }
 tape(1567,63,273,81);tx(n+(n===1?' COUNTRY':' COUNTRIES'),1702,101,33,ink,'center')
 let note=alert(d,t)
 if(d.id===1&&t>=-1&&t<6.9&&note){plate(658,467,604,116);fit(note[0],960,503,37,562,cream);tx(note[1],960,551,28,gold,"center");return}
 if(note){plate(548,842,824,103);fit(note[0].toUpperCase(),960,878,40,770,cream);tx(note[1].toUpperCase(),960,920,23,gold,'center')}
 let w=44*n+34
 R(960-w/2,958,w,62,'#211b22f0',gold,6,2)
 for(let k=0;k<n;k++)flag(teams[k],960+(k-(n-1)/2)*44,989,k>=n-2?40:34)
}
function lighting(t,s,x,y,z){
 let id=s.d.id
 let night=([5,7,11,13,15].includes(id)?.14:0)+(id===14?.44*E(t,13,17)*(1-E(t,40,46)):0)
 if(night){at(0,0);c.globalAlpha=night;R(0,0,1920,1080,'#0b1636',null);end()
  for(let j of [-1,1]){at(960-x*z,540+(j*310-y)*z,PI+j*.53*sin(.9*t),z)
   P([0,-7,750,-122,750,122,0,7],gr(0,0,750,0,'#fff3b561','#fff7b900'),null)
   glow(0,0,99,'#ffe692',.77);end()}}
 if([5,9,14].includes(id))for(let i=0;i<154;i++){
  let u=(i*101.93+2200-t*318%2100)%2080,v=(i*81.31+t*885)%1130
  L([u,v,u-7,v+21],'#d4fbff59',1.65)}
}
let cached
export function director(ctx,art,story=defaultStory){
 story=parseStory(story)
 if(!cached||cached.seed!==story.seed)cached={seed:story.seed,sims:levels.map(d=>choreograph(d,story.seed))}
 const sims=cached.sims.map((s,i)=>({...s,d:{...s.d,...story.levels[i]}}))
 let vertical=ctx.canvas.width<ctx.canvas.height,inner=vertical?art.make(1920,1080):ctx.canvas
 let screen=inner.getContext('2d'),p=movie(screen,art)
 sims[11].rescue=p.sim
 const sums=Object.fromEntries(teams.map(k=>[k,0]))
 for(let s of sims)for(let e of s.events)sums[teams[e.k]]++
 for(let q of p.sim.shots)if(q.dest==='boar'&&q.landing<=40)sums[teams[q.source==='guard'?q.k:q.source==='tank'?tanks[q.k][2]:q.source==='post'?postCodes[q.k]:q.source==='heli'?1:2]]++
 function draw(f){
  let T=max(0,min(DURATION-1/60,Math.round(f)/60)),i=T<HOOK?-1:T>=END_AT?15:levels.findLastIndex(d=>T>=d.start)
  let s=sims[i<0?0:min(i,14)],d=s.d,t=T-(i===15?END_AT:d.start)
  if(i===11&&t>=35){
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
  let [x,y,z]=finished?[610,0,.81+.06*sin(t*.5)]:after?path(h,[[0,-146,9,1.49],[1.1,-278,10,1.71],[4,69,0,1.14],[9,610,0,.84]]):survey(d,t,view(d,t))
  let old=finished&&t>=6*38/50.5&&t<10.75*38/50.5
  R(0,0,1920,1080,'#242c2c',null)
  if(!art.tiles||art.lastKey!==d.lanes[0])art.tiles={};art.lastKey=d.lanes[0]
  let key=d.lanes[0]+(old?4:0)
  if(!art.tiles[key]){
   const saved=c,layer=art.make(3750,2140)
   setContext(layer.getContext('2d'))
   at(1640,1070,-r);at(-gx,-gy)
   if(r===PI/2||r===-PI/2){at(0,r>0?0:5800,0,1,-1);c.drawImage(art.raw,0,0);end()}
   c.drawImage(art.raw,0,0);end();end()
   setContext(saved)
   art.tiles[key]=layer
  }
  c.drawImage(art.tiles[key],1640+x-960/z,1070+y-540/z,1920/z,1080/z,0,0,1920,1080)
  at(960-z*x,540-z*y,0,z)
  at(0,0,-r);at(-gx,-gy)
  if(!old){
   compound(art,d,finished?200:t,T,r,true)
   if(!finished&&([8,9].includes(d.id)&&t>d.deploy||[11,15].includes(d.id)&&t>d.ready))convoy(art,d,t,T)
  }
  end();end()
  if(!old){
   let clock=finished?d.len-1:t
   guardLine(art,s,clock,T)
   if(d.id===3&&t>=51&&t<56){at(-8,184);D(0,0,65,'#423638',ink,4);for(let j=0;j<14;j++){at(46*cos(j*6),42*sin(j*3),j);R(-14,-9,27,15,'#766857',ink,2);end()}glow(0,0,85,'#ff5a1d',.9);tx(Math.round(E(t,51,56)*100)+'%',0,0,26,cream,'center');end()}
   if(!finished){
    
    if(!after){
     guns(t,s);beforeFight(art,s,t);armor(t,art,s.batteries,d)
     for(let o of s.passes)if(t>=o+9&&t<o+36)flight(t-o,art,false,d)
     enemy(s,t);effects(t,art,s);ports(t,s);streaks(t,s,false)
     for(let q of s.heavy)detonation(q,t)
     squad(t,art,s);workCrew(art,s,t)
     for(let o of s.passes)if(t>=o+9&&t<o+36)flight(t-o,art,true,d)
     streaks(t,s,true);airflash(t,s)
    }else{
     at(-416,10);O(0,0,156,107,'#311c27a9',ink,3)
     for(let j=0;j<23;j++){let b=j*2.41;at(115*sin(b),83*cos(b),b);R(-31,-12,65,27,j%3?'#7f3844':'#565752',ink,3);end()}
     for(let j=0;j<9;j++)burst(112*sin(j*4),91*cos(j*4),h-.07*j,168,j%3===1)
     end();guns(t,s);armor(t,art,s.batteries,d);squad(t,art,s)
    }
   }
  }
  end()
  if(!finished)lighting(t,s,x,y,z)
  c.drawImage(art.v,0,0,1920,1080)
  if(finished){if(!old){at(960-z*x,540-z*y,0,z);guns(d.len,s);armor(d.len,art,s.batteries,d);squad(d.len,art,s);end()}ending(t,sums)}
  else if(!vertical)hud(t,s,story.title)
  if(after&&h<.4){at(0,0);c.globalAlpha=1-E(h,0,.4);R(0,0,1920,1080,'#fff5d8',null);end()}
  if(after&&h<4){plate(721,843,478,88);tx('THE TUSKER   /   DOWN',960,884,41,gold,'center')}
  let fade=finished?E(t,37.1,38):max(d.id===1?0:1-E(t,0,.39),E(t,d.len-.39,d.len))
  if(fade){at(0,0);c.globalAlpha=fade;R(0,0,1920,1080,ink,null);end()}
  if(vertical){
   setContext(ctx);c.resetTransform()
   let [cx]=path(T,[[0,960],[1,1190],[3.8,1070],[5,980],[11,1020]])
   c.drawImage(inner,cx-303.75,0,607.5,1080,0,0,1080,1920)
   plate(112,115,856,101);fit(story.title,540,163,56,710,cream)
   plate(102,1500,876,128);tx(t< -7?'ONE COUNTRY':t< -1?'BUILD THE FIRST BASE':'CAN IT HOLD?',540,1562,60,gold,'center')
  }
  return {i,t}
 }
 return {draw,sims,sums,story,rescue:p.sim}
}

