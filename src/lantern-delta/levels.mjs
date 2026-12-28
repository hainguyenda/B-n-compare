export const FPS=60,seedValue=27282,HOOK=11,END=29
export const teams="VN JP FR DE ID SE US GB IN TH KR PH FI BR CA AU MX AR IT TR ZA EG CO NG PL DK NL UA BE SA".split(" ")
export const countryNames="Vietnam,Japan,France,Germany,Indonesia,Sweden,United States,United Kingdom,India,Thailand,South Korea,Philippines,Finland,Brazil,Canada,Australia,Mexico,Argentina,Italy,Turkey,South Africa,Egypt,Colombia,Nigeria,Poland,Denmark,Netherlands,Ukraine,Belgium,Saudi Arabia".split(",")
const script=[
["FIRST LIGHT",26,"SET THE SUNSTONE","Catch the sparks before they reach the core","The kiln is awake",1430,810,0,1060,555],
["COPPER ORCHARD",28,"LAY THE COPPER LINE","Carry the charge through the western grove","The copper line is live",920,810,3.14,730,570],
["BELL TORTOISE",38,"TUNE THE THREE BELLS","Light every ring on its shell","The bells are in harmony",1160,810,3.14,820,810],
["GLASSWAY",27,"TURN THE EASTERN LENS","Guide the light past the glassworks","The mirrors face east",1810,810,0,1788,558],
["KITE HARBOR",27,"RAISE THE KITES","Keep both tethers lit in the gusts","The kites hold steady",1750,1010,.32,1716,1100],
["THE FOLDED GALE",38,"UNFOLD THE STORM","Find the bright crease in the wings","The wind turns in our favor",1510,870,0,1920,830],
["ROOT CIRCUIT",27,"GROW THE NORTHERN PATH","Feed the roots beneath the old tower","The north is connected",1430,550,-1.57,1125,300],
["TIDE CROSSING",30,"REBUILD THE BRIDGE","Guide the skiffs through the current","The south bank is safe",1430,1190,1.57,1430,1360],
["THE MOONWELL",38,"STOP THE WHIRLPOOL","Send the river light back into the spiral","The river runs free",1500,1190,.31,1940,1350],
["AMBER CANOPY",27,"GATHER THE AMBER","Keep the orchard glowing under the leaves","The canopy blooms",1520,560,-1.23,1720,292],
["THE LOST TRAM",27,"RECONNECT THE TRACKS","Escort the last tram back to its depot","The tram is home",1080,900,2.96,804,1080],
["THE HOLLOW STAG",38,"WAKE THE STAG","Lead the light into the hollow antlers","The forest wakes",1390,760,3.42,1125,300],
["FOUR CURRENTS",27,"LINK ALL FOUR BANKS","Hold the four paths at once","All four currents meet",1430,810,0,1430,810],
["BORROWED DAWN",26,"BRING THE LIGHT BACK","Carry the last embers into the dark","A single flame survives",1430,810,1.57,1430,810],
["ECLIPSE MOTH",46,"FREE THE LOST LIGHT","Lift the shadow from all four wings","The delta sees the sun again",1530,810,0,1430,810]]
let cursor=HOOK
export const levels=script.map(([name,len,task,challenge,done,x,y,a,bx,by],i)=>{
 const id=i+1,start=cursor;cursor+=len
 return {name,len,task,challenge,done,x,y,a,bx,by,id,start,teams:teams.slice(0,2*id),boss:id%3===0}
})
export const END_AT=cursor,DURATION=cursor+END
export const defaultStory={version:1,title:"LANTERN DELTA",seed:seedValue,levels:levels.map(({id,name,task,challenge,done})=>({id,name,task,challenge,done}))}
export function parseStory(data){
 if(!data||data.version!==1||!Number.isInteger(data.seed)||data.seed<0||data.seed>2147483647||!Array.isArray(data.levels)||data.levels.length!==15)throw Error("Cần JSON phiên bản 1, seed nguyên và đủ 15 màn.")
 function str(s,n){if(typeof s!=="string"||!s.trim()||s.length>n||/[\x00-\x1f]/.test(s))throw Error("Kiểm tra chữ và giới hạn "+n+" ký tự.");return s.trim()}
 return {version:1,title:str(data.title,24),seed:data.seed,levels:data.levels.map((v,k)=>{
 if(v.id!==k+1)throw Error("Sai thứ tự tại màn "+(k+1))
 return {id:v.id,name:str(v.name,22),task:str(v.task,36),challenge:str(v.challenge,60),done:str(v.done,50)}
 })}
}
export const builtAt=[1,4,8,5,2,11,7,10]
export const hub=[1430,810]
export const lamps=[[1232,718],[1628,718],[1232,902],[1628,902],[1090,718],[1770,718],[1090,902],[1770,902],[1342,1050],[1518,1050],[1342,1210],[1518,1210],[1342,1510],[1518,1510],[1342,620],[1518,620],[1342,420],[1518,420],[892,718],[892,902],[1950,718],[1950,902]]
export const stations=[
 [1060,555,'VN','kiln'],[1788,558,'JP','lens'],[1160,1126,'ID','port'],[1716,1100,'SE','mill'],
 [730,570,'FR','hall'],[804,1080,'DE','rail'],[1125,300,'FI','observatory'],[1720,292,'BR','garden']
]
export const river=x=>1360+39*Math.sin((x-1430)*.0053)+17*Math.sin((x-1430)*.013)

