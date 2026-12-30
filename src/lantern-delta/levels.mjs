export const FPS=60,seedValue=27282,HOOK=11,END=38
export const teams="VN JP FR DE ID SE US GB IN TH KR PH FI BR CA AU MX AR IT TR ZA EG CO NG PL DK NL UA BE SA".split(" ")
export const countryNames="Vietnam,Japan,France,Germany,Indonesia,Sweden,United States,United Kingdom,India,Thailand,South Korea,Philippines,Finland,Brazil,Canada,Australia,Mexico,Argentina,Italy,Turkey,South Africa,Egypt,Colombia,Nigeria,Poland,Denmark,Netherlands,Ukraine,Belgium,Saudi Arabia".split(",")

// Road mouths are in map coordinates. Last column identifies the active sectors.
export const hub=[2000,1450], gates=[[1390,1450,Math.PI],[2610,1450,0],[2000,985,-Math.PI/2],[2000,1920,Math.PI/2]]
export const river=x=>2230+30*Math.sin((x-1850)/190)+15*Math.sin(x/71)
// Fixed lots inside a 1220 x 1096 perimeter, anchored to the west gate.
const script=[
 ['FIRST FENCE',52,0,169,-342,'Sentry kit','One rifle cannot hold this road','West gate secured','Twin sentries'],
 ['THE MOTOR POOL',55,0,837,-353,'Motor pool','The sentries are overrun','Our first tank holds the line','Blue Core tank'],
 ['THE RAM',76,0,610,319,'Armor forge','Something is bending the gate','The west gate holds','Red Twins tank'],
 ['EAST BLIND SPOT',56,1,615,-308,'Field radar','Runners slipped past the watch','East road covered','Radar lock'],
 ['MEDICAL RUN',58,1,405,353,'Field hospital','The rescue lane is cut off','The hospital is ready','Armored escort'],
 ['THE BROOD TRAM',80,1,1080,345,'Heavy garage','The light tanks are boxed in','The carrier is down','Heavy armor'],
 ['THE SKY PATROL',58,2,416,-352,'Helipad','They are coming through the trees','The north wall holds','Rotor patrol'],
 ['SOUTH FERRY',60,3,161,344,'Bridge winch','The south bank is cut off','The crossing is open','Drawbridge'],
 ['RUST JAWS',82,3,610,446,'Flood pumps','Water is rising at the ferry','The south bank is secure','Drain for the gate'],
 ['THE AIRLIFT',60,2,837,352,'Flight deck','One patrol cannot cover both wings','The sky is ours','Falcon squadron'],
 ['LAST FREIGHT',62,1,1080,-347,'Freight depot','The train has lost contact','The freight train is through','Freight link'],
 ['THE TUSKER',85,0,614,-440,'Rescue relay','The west watch has gone silent','Japan made it home','Hospital link'],
 ['NORTH RESERVE',63,2,170,-174,'Reserve bunker','The north flank is falling','The reserves held','Reserve guard'],
 ['BLACK START',64,3,169,174,'Backup power','The grid is failing','Emergency power restored','Backup lights'],
 ['THE LAST SIREN',100,0,835,168,'Dispatch center','The last train has no signal','The last train escaped','Evacuation signal']]
let cursor=HOOK
export const levels=script.map(([name,len,lane,ox,oy,build,challenge,done,unlock],i)=>{
 const start=cursor,id=i+1,[x,y,a]=gates[lane]
 cursor+=len
 const arrival=[21,7,6,8,7,6,8,7,7,8,6,6,8,7,9][i]
 const dig=arrival+3,ready=dig+(id===1?7:id===2?7:6),deploy=ready+4
 return {name,len,bossAt:[0,30,29,30,35,39][id/3],task:'Build '+build,challenge,done,x,y,a,bx:1390+ox,by:1450+oy,build,unlock,lanes:[lane],id,start,arrival,dig,ready,deploy,teams:teams.slice(0,2*id),boss:id%3===0}
})
export const garrison=(d,t)=>t>=d.arrival?2*d.id:d.id===1?Number(t>=-10):2*d.id-2
export const available=(d,t,level)=>d.id>level||d.id===level&&t>=d.ready
export const tankTech=[4,3,4,2,5,6,6,7],postTech=[1,1,4,4,3,3]
export const END_AT=cursor,DURATION=cursor+END
export const defaultStory={version:1,title:"OUTPOST 17",seed:seedValue,levels:levels.map(({id,name,task,challenge,done})=>({id,name,task,challenge,done}))}
export function parseStory(data){
 if(!data||data.version!==1||!Number.isInteger(data.seed)||data.seed<0||data.seed>2147483647||!Array.isArray(data.levels)||data.levels.length!==15)throw Error("Cần JSON phiên bản 1, seed nguyên và đủ 15 màn.")
 function str(s,n){if(typeof s!=="string"||!s.trim()||s.length>n||/[\x00-\x1f]/.test(s))throw Error("Kiểm tra chữ và giới hạn "+n+" ký tự.");return s.trim()}
 return {version:1,title:str(data.title,24),seed:data.seed,levels:data.levels.map((v,k)=>{
 if(v.id!==k+1)throw Error("Sai thứ tự tại màn "+(k+1))
 return {id:v.id,name:str(v.name,22),task:str(v.task,36),challenge:str(v.challenge,60),done:str(v.done,50)}
 })}
}
