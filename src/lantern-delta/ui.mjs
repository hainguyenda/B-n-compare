import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt,seed,fabric} from './art.mjs'
import {teams,countryNames} from './levels.mjs'
import {QR} from './qr.mjs'
const paper='#ecdfba',brown='#733d30',green='#434c30'
export function plate(x,y,w,h){
 rect(x+6,y+8,w,h,'#16132192',null,9);rect(x,y,w,h,'#222728f7',ink,8,4)
 rect(x+7,y+7,w-14,h-14,null,'#9a9268',5,1.5)
}
export function tape(x,y,w,h){
 at(x,y,-.005)
 rect(5,6,w,h,'#13132278',null,6)
 poly([0,1,w*.25,-1,w*.75,2,w-2,0,w,h*.47,w-3,h,w*.64,h-2,4,h+1,1,h*.67,4,h*.54],paper,ink,3)
 for(let j=13;j<h;j+=14)line([3,j,w-3,j],'#87603634',.86)
 for(let j=17;j<w;j+=22)line([j,2,j,h-3],'#87603628',.86)
 at(w*.5,1,-.05);poly([-29,-7,32,-7,29,7,-30,8],'#c6ac73df','#83684288',1.1);end();end()
}
export function fit(str,x,y,size,width,f,align='center'){
 c.font='bold '+size+'px "Barlow Condensed", sans-serif'
 let len=c.measureText(str).width
 txt(str,x,y,min(size,size*width/max(1,len)),f,align)
}
function bar(x,y,w,h,v,col){
 rect(x,y,w,h,'#453f36',ink,2,2)
 rect(x+2,y+2,(w-4)*clamp(v),h-4,col,null)
 for(let k=1;k<10;k++)line([x+k*w/10,y+1,x+k*w/10,y+h-1],'#251f2877',1.7)
}
export function ui(i,t,d,s,st){
 const sum=Object.values(st.saves).reduce((p,v)=>p+v,0)
 tape(47,37,241,71)
 txt('LEVEL '+d.id,61,58,36,ink);txt('/ 15',188,61,21,brown)
 fit(d.name,61,89,21,215,brown,'left')
 tape(768,37,384,48)
 txt('OUTPOST',785,61,22,ink);bar(874,50,194,22,st.hp/100,st.hp>45?'#86a858':'#c54835')
 txt(st.hp+'%',1136,61,22,ink,'right')
 tape(1660,37,213,71)
 txt('CONFIRMED HITS',1674,56,19,brown);txt(sum.toLocaleString('en-US'),1674,84,39,ink)
 if(s.boss&&t>=s.boss.start&&t<s.boss.hit+1.3){
 let hp=s.boss.limit-st.hits
 tape(747,103,426,42)
 fit(hp===0?'BOSS DOWN':d.name,817,124,21,114,brown);bar(885,113,271,21,hp/s.boss.limit,'#bd3835')}
 const q=d.id*2,each=min(129,1770/q),w=q*each+24,small=q>18
 tape(960-w/2,small?962:982,w,small?84:58)
 d.teams.forEach((code,k)=>{
 let x=960-w/2+12+each*(k+.5)
 flag(code,x-(small?0:each*.219),small?985:1011,small?43:min(52,each*.46))
 txt(String(st.saves[code]),x+(small?0:each*.22),small?1023:1012,small?24:25,ink,'center')})
 let pair=d.teams.slice(-2)
 if(t<12.9){
  at(960,885+14*ease(t,12,12.9));c.globalAlpha=ease(t,1.1,1.47)*(1-ease(t,12.05,12.9))
  for(let k=0;k<2;k++){
   let x=(k-.5)*367
   tape(x-179,-29,358,86);flag(pair[k],x-119,13,76)
   fit(countryNames[teams.indexOf(pair[k])].toUpperCase(),x+44,-4,31,215,ink)
   fit(k===0?jobs[i][0]:jobs[i][1],x+44,28,24,226,brown)
  }
  end()
 }
 let cues=[[3.2,7.3,d.task],[15.2,18.5,d.challenge],[d.len-6.8,d.len-2.2,d.done]]
 if(d.boss)cues.push([d.bossAt-.9,d.bossAt+2.2,'BOSS   /   '+d.name])
 if(d.id===1)cues.push([29,33,'WHICH COUNTRY IS YOURS?'])
 if(d.id===14)cues.push([37.5,41.5,'POWER FAILURE    /    BACKUP LIGHTS'])
 if(d.id===15)cues.push([82,85,'HOLD THE EAST FLANK'],[119,123,'THE LAST TRAIN IS MOVING'])
 if(i!==13&&i!==14){let cue=d.id===8?42.2:d.id===9?54:d.len*.6;cues.push([cue,cue+3.25,jobs[i][2]])}
 for(let [a,b,msg] of cues)if(t>=a&&t<b){
  let u=ease(t,a,a+.31)*(1-ease(t,b-.38,b)),w=min(980,max(486,msg.length*18.5))
  at(960,t<13?169:892+(1-u)*18);c.globalAlpha=u
  if(msg===jobs[i][2]){plate(-w/2,-43,w,86);fit(msg,0,-11,35,w-26,cream);fit(countryNames[teams.indexOf(pair[d.id===8?1:0])].toUpperCase(),0,19,22,w-28,gold)}
  else{tape(-w/2,-27,w,54);fit(msg.toUpperCase(),0,0,31,w-30,ink)}
  end()
 }
 if(t<1.94){
 let lift=ease(t,.93,1.94)
 for(let j of [-1,1]){
 at(960+960*j*lift,540,0,j,1)
 rect(0,-550,976,1100,'#393932',ink,1,7)
 for(let k=0;k<8;k++){
 rect(22,k*142-555,941,136,k%2?'#55564a':'#59594a',ink,3,4)
 line([30,k*142-545,956,k*142-545],'#89856a',3)
 for(let x of [78,920])screw(x,k*142-484,10)}
 rect(0,-550,43,1100,'#29272c',ink)
 for(let k=-11;k<12;k++)poly([1,k*59,42,k*59-35,42,k*59-8,1,k*59+27],'#e6ba60',null)
 end()}
 if(lift<.75){at(960,540,0,1+lift*.12);c.globalAlpha=1-lift/.75
 tape(-424,-123,848,246);txt('LEVEL   '+d.id,0,-55,65,brown,'center');fit(d.name,0,41,100,772,ink);end()}}
}
const jobs=[
 ['ARMORED LEAD','FIELD ENGINEER','TRACKED ESCORT'],
 ['TOWER CREW','SPOTTER','SIGNAL RANGE UP'],
 ['BARRIER CREW','HEAVY ESCORT','RAM SHIELD CRACKED'],
 ['RADAR UNIT','WALL CREW','REINFORCED BASTION'],
 ['MEDIC','RESCUE DRIVER','AMBULANCE ON CALL'],
 ['ARMOR SHOP','PATROL LEAD','REAR CARS DETACHED'],
 ['AIR PATROL','FLIGHT CREW','AIR SUPPORT'],
 ['BRIDGE CREW','FERRY GUARD','PATROL BOAT'],
 ['RIVER PILOT','DOCK CREW','HARBOR WATCH'],
 ['PILOT','SUPPLY CREW','AIRLIFT'],
 ['RAIL GUARD','ENGINE CREW','FREIGHT EXPRESS'],
 ['RADIO CREW','SIGNAL GUARD','BEACON ONLINE'],
 ['GATE CREW','FIELD ENGINEER','ALL GATES ACTIVE'],
 ['GRID CREW','NIGHT GUARD','BLACKOUT'],
 ['DISPATCH','RESCUE UNIT','FINAL CONVOY']]
export function hookTitle(t,title,v){
 const x=v?540:960,y=v?1460:910
 if(t<6.42){
 let lines=['THE LAST ROAD IS BLOCKED.','30 COUNTRIES. ONE OUTPOST.','CAN THE CONVOY GET THROUGH?']
 let msg=lines[t<3?0:t<5.85?1:2]
 if(v){at(x,y);tape(-405,-47,810,94);fit(msg,0,-1,52,740,ink);end()}
 }else{
 at(x,v?960:540);c.globalAlpha=ease(t,6.42,6.85)
 rect(-990,-985,1980,1970,'#161919ac',null)
 at(0,0,-.023);tape(v?-460:-645,-113,v?920:1290,226)
 fit(title,0,-10,v?151:190,v?850:1180,ink)
 txt('COUNTRIES BY KAI',0,-178,46,cream,'center',undefined,6)
 txt('SEASON  2      /      EPISODE  01',0,183,39,gold,'center',undefined,6)
 if(!v)teams.forEach((code,k)=>flag(code,39*(k-14.5),261,34));end();end()}
}
export function ending(t,sums){t=t*50.5/38
 if(t<14.95){plate(715,887,490,79);txt(t<6?'MISSION COMPLETE':t<10.75?'BEFORE':'AFTER   /   15 LEVELS',960,925,42,gold,'center');return}
 let hits=Object.values(sums).reduce((a,b)=>a+b,0)
 if(t<30.6){
 at(0,0);c.globalAlpha=ease(t,14.95,15.6)*(1-ease(t,30,30.6))
 plate(111,69,1698,937)
 txt('EVACUATION COMPLETE',960,149,83,cream,'center')
 txt('30 COUNTRIES     /     '+hits+' HITS     /     5 BOSSES DEFEATED',960,223,35,gold,'center')
 let rows=Object.entries(sums).sort((a,b)=>b[1]-a[1])
 rows.forEach(([team,n],k)=>{
 let x=164+Math.floor(k/10)*552,y=305+(k%10)*65
 let u=ease(t,15.4+.145*(29-k),16+.145*(29-k))
 at(x,y);c.globalAlpha*=u
 rect(0,-28,493,56,k%2?'#353a34':'#424539',null,5)
 txt(String(k+1).padStart(2,'0'),19,0,24,gold)
 flag(team,89,0,55)
 txt(countryNames[teams.indexOf(team)],144,0,31,cream)
 line([345,0,421,0],deep,7);line([345,0,345+76*u*n/rows[0][1],0],sea,7)
 txt(String(n),474,0,31,gold,'right');end()
 })
 end();return
 }
 at(0,0);c.globalAlpha=ease(t,30.6,31.35)
 if(t<39.4){
 let a=ease(t,30.6,31.6)*(1-ease(t,38.7,39.4))
 c.globalAlpha=a
 tape(410,399,1100,263)
 txt('WHO SHOULD LEAD THE NEXT CONVOY?',960,474,58,ink,'center')
 for(let i=0;i<10;i++)flag(teams[(i+floor(t*2))%30],510+100*i,574,81)
 end();return}
 c.globalAlpha=ease(t,39.4,39.9)
 plate(208,231,1504,612)
 txt('COUNTRIES BY KAI',319,357,57,gold)
 txt('Who should lead',318,476,95,cream)
 txt('the next convoy?',318,579,95,cream)
 txt('COMMENT YOUR FLAG   •   SUBSCRIBE',319,727,42,sea)
 let s=11,x=1221,y=326
 rect(x,y,37*s,37*s,'#fff',null,7)
 c.fillStyle='#07151c'
 QR.forEach((r,i)=>[...r].forEach((v,j)=>{if(v==='1')c.fillRect(x+(4+j)*s,y+(4+i)*s,s,s)}))
 txt('@CountriesByKai',1425,775,36,cream,'center');end()
}
