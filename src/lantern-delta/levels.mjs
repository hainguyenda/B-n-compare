import {planFor} from './encounters.mjs'
import {defaultLines,fallLines} from './script.mjs'
export const FPS=60,seedValue=27282,HOOK=11,END=30
export const teams="VN JP FR DE ID SE US GB IN TH KR PH FI BR CA AU MX AR IT TR ZA EG CO NG PL DK NL UA BE SA".split(" ")
export const countryNames="Vietnam,Japan,France,Germany,Indonesia,Sweden,United States,United Kingdom,India,Thailand,South Korea,Philippines,Finland,Brazil,Canada,Australia,Mexico,Argentina,Italy,Turkey,South Africa,Egypt,Colombia,Nigeria,Poland,Denmark,Netherlands,Ukraine,Belgium,Saudi Arabia".split(",")

// Road mouths are in map coordinates. Last column identifies the active sectors.
export const hub=[2000,1450], gates=[[1250,1450,Math.PI],[2750,1450,0],[2000,902,-Math.PI/2],[2000,1998,Math.PI/2]]
export const river=x=>2230+30*Math.sin((x-1850)/190)+15*Math.sin(x/71)
// Fixed lots inside a 1500 x 1096 perimeter, anchored to the west gate.
const script=[
 ['FIRST FENCE',52,0,190,-348,'Sentry kit','One rifle cannot hold this road','West gate secured','Twin sentries'],
 ['THE MOTOR POOL',55,0,1024,-362,'Motor pool','The sentries are overrun','Our first tank holds the line','Blue Core tank'],
 ['THE RAM',76,0,601,281,'Armor forge','Something is bending the gate','The west gate holds','Red Twins tank'],
 ['EAST BLIND SPOT',56,1,1010,-174,'Field radar','Runners slipped past the watch','East road covered','Radar lock'],
 ['MEDICAL RUN',58,1,405,353,'Field hospital','The rescue lane is cut off','The hospital is ready','Armored escort'],
 ['THE BROOD TRAM',80,1,1291,345,'Heavy garage','The light tanks are boxed in','The carrier is down','Heavy armor'],
 ['THE SKY PATROL',58,2,474,-355,'Helipad','They are coming through the trees','The north wall holds','Rotor patrol'],
 ['SOUTH FERRY',60,3,161,344,'Bridge winch','The south bank is cut off','The crossing is open','Drawbridge'],
 ['RUST JAWS',82,3,601,423,'Flood pumps','Water is rising at the ferry','The south bank is secure','Drain for the gate'],
 ['THE AIRLIFT',60,2,1012,355,'Flight deck','One patrol cannot cover both wings','The sky is ours','Falcon squadron'],
 ['LAST FREIGHT',62,1,1301,-354,'Freight depot','The train has lost contact','The freight train is through','Freight link'],
 ['THE TUSKER',85,0,1300,-176,'Rescue relay','The west watch has gone silent','Japan made it home','Hospital link'],
 ['NORTH RESERVE',63,2,170,-174,'Reserve bunker','The north flank is falling','The reserves held','Reserve guard'],
 ['BLACK START',64,3,169,174,'Backup power','The grid is failing','Emergency power restored','Backup lights'],
 ['THE LAST SIREN',108,0,1277,165,'Dispatch center','The last train has no signal','The last train escaped','Evacuation signal']]
// Boss levels are lost once: at this second the fight stops for this long.
export const falls={3:{id:3,at:40,len:25},6:{id:6,at:39.2,len:25},9:{id:9,at:39.5,len:26},12:{id:12,at:34.9,len:25},15:{id:15,at:78,len:26}}
let cursor=HOOK
export const levels=script.map(([name,len,lane,ox,oy,build,challenge,done,unlock],i)=>{
 const start=cursor,id=i+1,extra=falls[i+1]?.len??0,[x,y,a]=gates[lane]
 cursor+=len+extra
 const plan=planFor(id),{arrival}=plan
 const dig=arrival+3,ready=dig+(id===1?7:id===2?7:6),deploy=ready+4
 return {name,len,extra,span:len+extra,bossAt:[0,30,29,30,35,39][id/3],task:'Build '+build,challenge,done,x,y,a,bx:1250+ox,by:1450+oy,build,unlock,lanes:[lane],id,start,...plan,dig,ready,deploy,teams:teams.slice(0,2*id),boss:id%3===0}
})
export const garrison=(d,t)=>t>=d.arrival?2*d.id:d.id===1?Number(t>=-10):2*d.id-2
export const available=(d,t,level)=>d.id>level||d.id===level&&t>=d.ready
export const tankTech=[4,3,4,2,5,6,6,7],postTech=[1,1,4,4,3,3]
export const END_AT=cursor,DURATION=cursor+END
export const baseOrder=teams.slice(),baseNames=countryNames.slice()
export const routes=[[],[],[],[],[0],[2],[0],[1],[0],[2],[0,1],[2,3],[1,2],[1,3,0],[2,0,1],[2,1,3]]
export const headings=['west','east','north','river']
export const defaultStory={version:4,title:'OUTPOST 17',seed:seedValue,levels:levels.map(d=>({
 id:d.id,name:d.name,task:d.task,challenge:d.challenge,done:d.done,seconds:d.span,
 countries:baseOrder.slice(d.id*2-2,d.id*2),flanks:routes[d.id].map(i=>headings[i]),
 extraWave:'none',buildingModule:'none',incidentOffset:0,bossArmor:d.boss?'standard':null,
 lines:[...defaultLines[d.id-1].map(([at,who,text])=>({at:d.extra&&at>=falls[d.id].at?+(at+d.extra).toFixed(2):at,who,text})),...(fallLines[d.id]??[]).map(([q,who,text])=>({at:+(falls[d.id].at+q).toFixed(2),who,text}))].sort((a,b)=>a.at-b.at)
}))}
export function parseStory(data){
 if(!data||![1,2,3,4].includes(data.version)||!Number.isInteger(data.seed)||data.seed<0||data.seed>2147483647||!Array.isArray(data.levels)||data.levels.length!==15)throw Error('Cần JSON phiên bản 1 đến 4, seed nguyên và đủ 15 màn.')
 function str(s,n){if(typeof s!=='string'||!s.trim()||s.length>n||/[\x00-\x1f]/.test(s))throw Error('Kiểm tra chữ và giới hạn '+n+' ký tự.');return s.trim()}
 const cast=new Set()
 return {version:4,title:str(data.title,24),seed:data.seed,levels:data.levels.map((v,k)=>{
  const d=levels[k],src=defaultStory.levels[k]
  function bad(field){throw Error('Màn '+d.id+' sai '+field+'.')}
  if(!v||v.id!==k+1)bad('id')
  const a=data.version===1?{...src}:{...src,...v}
  // Files from V2.1 were written for a 100 second final level. The train now needs eight more.
  if(data.version===2&&d.id===15&&Number.isInteger(a.seconds))a.seconds+=8
  // V3 files know nothing of the lost round: shift what comes after it.
  if([2,3].includes(data.version)&&d.extra&&Number.isInteger(a.seconds))a.seconds+=Math.ceil(d.extra)
  if(data.version===3&&d.extra&&Array.isArray(a.lines))a.lines=[...a.lines.map(l=>l?.at>=falls[d.id].at?{...l,at:+(l.at+d.extra).toFixed(2)}:l),...src.lines.filter(l=>l.at>=falls[d.id].at&&l.at<falls[d.id].at+d.extra)]
  const {countries,flanks,seconds,incidentOffset,extraWave,buildingModule,bossArmor}=a
  if(!Array.isArray(countries)||countries.length!==2||!k&&countries.join()!=='VN,JP')bad('countries')
  for(let code of countries){if(!baseOrder.includes(code)||cast.has(code))bad('countries');cast.add(code)}
  if(!Array.isArray(flanks)||flanks.length!==src.flanks.length||new Set(flanks).size!==flanks.length||
    flanks.some(g=>!headings.includes(g)||headings.indexOf(g)===d.lanes[0]))bad('flanks')
  if(!Number.isInteger(seconds)||seconds<d.span-9||seconds>d.span+16)bad('seconds')
  if(!['none','runner','armored','stalker','bat','jumper','digger'].includes(extraWave))bad('extraWave')
  if(!['none','scanner','barrier'].includes(buildingModule))bad('buildingModule')
  if(![-1,0,1].includes(incidentOffset))bad('incidentOffset')
  if(d.boss?!['standard','reinforced','light'].includes(bossArmor):bossArmor!==null)bad('bossArmor')
  if(!Array.isArray(a.lines)||a.lines.length>60)bad('lines')
  const lines=a.lines.map((l,j)=>{
   if(!l||typeof l.at!=='number'||!(l.at>=0&&l.at<d.span)||l.hold!=null&&!(l.hold>=.8&&l.hold<=6)||l.who!=='TRAIN'&&!baseOrder.includes(l.who))bad('lines, câu '+(j+1))
   return {at:l.at,who:l.who,text:str(l.text,44),...(l.hold!=null?{hold:l.hold}:{})}
  }).sort((p,q)=>p.at-q.at)
  return {id:v.id,name:str(v.name,22),task:str(v.task,36),challenge:str(v.challenge,60),done:str(v.done,50),
   countries:[...countries],flanks:[...flanks],seconds,incidentOffset,extraWave,buildingModule,bossArmor,lines}
 })}
}
export function roster(story){
 const codes=story.levels.flatMap(v=>v.countries)
 teams.splice(0,30,...codes)
 countryNames.splice(0,30,...codes.map(c=>baseNames[baseOrder.indexOf(c)]))
}
export function scenario(story){
 return levels.map((d,i)=>{
  const a=story.levels[i],dt=a.incidentOffset
  // A line follows its seat: when another country takes over a slot it also takes over the words.
  const known=teams.slice(0,2*d.id)
  const lines=a.lines.map(l=>({...l,who:l.who==='TRAIN'||known.includes(l.who)?l.who:teams[Math.min(baseOrder.indexOf(l.who),2*d.id-1)],at:l.at<d.deploy+2?Math.max(0,l.at+dt):l.at}))
  return {...d,...a,lines,teams:known,routes:a.flanks.map(g=>headings.indexOf(g)),
   breach:d.breach+dt,arrival:d.arrival+dt,dig:d.dig+dt,ready:d.ready+dt,deploy:d.deploy+dt}
 })
}
export function schedule(list){
 let cursor=HOOK
 const spans=[{at:0,end:HOOK,source:0,ratio:1}]
 for(let s of list){
  const d=s.d,seconds=d.seconds??d.span
  spans.push({at:cursor,end:cursor+seconds,source:d.start,ratio:d.span/seconds})
  cursor+=seconds
 }
 spans.push({at:cursor,end:cursor+END,source:END_AT,ratio:1})
 const source=t=>{let h=spans.findLast(h=>h.at<=t)||spans[0];return h.source+(t-h.at)*h.ratio}
 return {spans,source,seconds:cursor+END,outro:cursor}
}
// Level 1 opens as a fast-forward: [seconds on screen, seconds in the level]. It slows down once, for the whistle.
const OPEN=[[0,-10],[1.5,-7.2],[4.2,-1.3],[6.9,-1.1],[9.6,6.8],[10.8,8.6],[14,14]]
const bend=(t,a,b)=>{
 if(t>=OPEN.at(-1)[a])return t
 let i=0;while(i<OPEN.length-2&&t>=OPEN[i+1][a])i++
 const p=OPEN[i],q=OPEN[i+1];return p[b]+(t-p[a])*(q[b]-p[b])/(q[a]-p[a])
}
export const openClock=u=>bend(u,0,1), openScreen=t=>bend(t,1,0)
// Screen seconds of a level <-> seconds of its battle. Inside the lost round the battle waits and q counts.
export const stage=(d,u)=>{
 const f=falls[d.id]
 if(d.id===1)return {t:openClock(u),q:null}
 if(!f||u<f.at)return {t:u,q:null}
 return u<f.at+f.len?{t:f.at,q:u-f.at}:{t:u-f.len,q:null}
}
export const screen=(d,t)=>d.id===1?openScreen(t):falls[d.id]&&t>falls[d.id].at?t+falls[d.id].len:t
