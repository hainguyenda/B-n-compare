export const FPS=60,seedValue=27282,HOOK=11,END=38
export const teams="VN JP FR DE ID SE US GB IN TH KR PH FI BR CA AU MX AR IT TR ZA EG CO NG PL DK NL UA BE SA".split(" ")
export const countryNames="Vietnam,Japan,France,Germany,Indonesia,Sweden,United States,United Kingdom,India,Thailand,South Korea,Philippines,Finland,Brazil,Canada,Australia,Mexico,Argentina,Italy,Turkey,South Africa,Egypt,Colombia,Nigeria,Poland,Denmark,Netherlands,Ukraine,Belgium,Saudi Arabia".split(",")

// Road mouths are in map coordinates. Last column identifies the active sectors.
export const hub=[2000,1450], gates=[[1390,1450,Math.PI],[2610,1450,0],[2000,985,-Math.PI/2],[2000,1920,Math.PI/2]]
export const river=x=>2230+30*Math.sin((x-1850)/190)+15*Math.sin(x/71)
const script=[
 ["CHECKPOINT 17",71,"REOPEN THE WEST ROAD","Guard the first evacuation convoy","The first coach made it through",1450,1250,"gate","0"],
 ["THE SWITCH YARD",72,"START THE SIGNAL TOWER","Keep the rails clear for the rescue train","The railway is back online",1635,1630,"tower","0"],
 ["THE RAM",90,"ANCHOR THE ROADBLOCK","Stop the plated ram before it reaches the gate","The west gate holds",1370,1650,"barrier","0"],
 ["THE EAST BASTION",75,"DEPLOY FIELD RADAR","Reinforce the eastern perimeter","The east rampart is online",1500,1020,"radar","0"],
 ["MEDICAL RUN",77,"OPEN THE FIELD CLINIC","Keep the ambulance route clear","The last stretcher is aboard",2570,1650,"clinic","1"],
 ["THE BROOD TRAM",98,"BRING THE GARAGE ONLINE","Stop the hatchlings at the east gate","The carrier is down",2315,1640,"garage","1"],
 ["THE SKY PATROL",78,"RAISE THE NORTH WATCH","Cover the northern air patrol","The patrol returns",1770,945,"watch","0"],
 ["SOUTH FERRY",80,"LOWER THE BRIDGE","Hold the crossing for the south convoy","The convoy has crossed",2000,2220,"bridge","3"],
 ["RUST JAWS",102,"LAUNCH THE PATROL BOAT","Intercept the river brute at the ferry","The south bank is secure",2250,2010,"dock","3"],
 ["THE AIRLIFT",82,"CLEAR THE LANDING PAD","Protect the final supply drop","Supplies have landed",2220,975,"pad","2"],
 ["LAST FREIGHT",83,"UNLOCK THE FREIGHT DEPOT","Escort the train between both checkpoints","The freight train is through",2840,1180,"depot","1"],
 ["THE TUSKER",104,"RESTORE THE WEST RELAY","Bring Japan home and seal the breach","The west gate holds",2390,1190,"mast","1"],
 ["NORTH RESERVE",88,"FINISH THE PERIMETER","Hold the reserve route","Reserve route secured",1815,1810,"bunker","0123"],
 ["BLACK START",88,"RESTART THE GENERATORS","Guard the convoy in the blackout","Emergency power restored",2175,1795,"power","3201"],
 ["THE LAST SIREN",152,"SEND THE EVACUATION CALL","Keep the siren away from the final train","The last train escaped",1820,1150,"dispatch","0132"]]
let cursor=HOOK
export const levels=script.map(([name,len,task,challenge,done,bx,by,build,roads],i)=>{
 len=[52,55,76,56,58,80,58,60,82,60,62,85,63,64,100][i];const id=i+1,start=cursor;cursor+=len
 const lanes=[[0],[0],[0],[1],[1],[1],[2],[3],[3],[2],[1],[0],[2],[3],[0]][i],[x,y,a]=gates[lanes[0]]
 ;[bx,by]=[[1140,875],[1410,820],[1660,817],[2835,884],[2810,1970],[2570,2034],[1750,643],[2000,2226],[2300,2012],[2210,765],[2950,1749],[1150,1994],[1986,685],[1729,2025],[2483,770]][i]
 return {name,len,bossAt:[0,30,29,30,35,39][id/3],task,challenge,done,x,y,a,bx,by,build,lanes,id,start,teams:teams.slice(0,2*id),boss:id%3===0}
})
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
