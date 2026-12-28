import {c,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt} from './art.mjs'
import {countryNames,teams} from './levels.mjs'
import {QR} from './qr.mjs'
function plate(x,y,w,h){
 at(x,y)
 let p=[0,11,11,0,w-11,0,w,11,w,h-11,w-11,h,11,h,0,h-11]
 at(0,4);poly(p,'#0a191fcc',null);end()
 poly(p,'#172630f5','#101923',4)
 at(3,3,0,1-6/w,1-6/h);poly(p,null,'#c39961',1.8);end()
 end()
}
function fit(s,x,y,n,w,col=cream,align='center'){
 c.font='bold '+n+'px "Barlow Condensed", sans-serif'
 txt(s,x,y,min(n,n*w/max(1,c.measureText(s).width)),col,align)
}
function meter(y,name,value,col){
 plate(729,y,462,53)
 txt(name,751,y+26,24,cream)
 rect(859,y+15,236,22,'#070f18',null,3)
 let w=clamp(value/100)*230
 if(w>0)rect(862,y+18,w,16,col,null,2)
 for(let j=1;j<10;j++)line([862+23*j,y+17,862+23*j,y+35],'#1526379c',2)
 txt(value+'%',1169,y+26,26,cream,'right')
}
export function ui(i,t,d,sim,st){
 plate(100,59,386,82)
 at(151,100);ring(8,31,gold,ink,2);txt(String(d.id).padStart(2,'0'),0,-1,36,ink,'center');end()
 txt('LEVEL '+d.id+' OF 15',198,83,20,gold);fit(d.name,198,114,34,270,cream,'left')
 let power=max(0,min(100,sim.charge-2*st.drains+Math.round(10*ease(t,d.len-4,d.len-1))))
 if(!i)power=min(power,Math.round(100*ease(t,3.36,5.9)))
 if(d.id===14)power=Math.round(power*st.light)
 if(d.id===15)power=Math.round(power*st.light)
 meter(60,'LANTERN',power,sea)
 if(d.boss&&t>=7)meter(120,'SHROUD',Math.round((1-st.hits/sim.boss.limit)*100),'#f37574')
 plate(1531,59,289,81)
 spark(1568,98,22,gold)
 txt(d.boss?'LIGHT HITS':'RESCUED',1600,99,26,cream)
 txt(String(st.total),1796,99,40,gold,'right')
 const list=sim.teams.slice(-min(sim.teams.length,8)),gap=145,w=gap*list.length+154,x=960-w/2
 plate(x,952,w,69)
 txt(sim.teams.length+' FLAGS',x+73,985,25,gold,'center')
 list.forEach((team,k)=>{
  let u=x+142+k*gap
  line([u,963,u,1008],'#c599667e',1.6)
  flag(team,u+35,986,45)
  txt(team,u+68,985,21,k>=list.length-2?sea:cream)
  txt(String(st.saves[team]||0),u+132,985,27,cream,'right')
 })
 let msg=t<4.8?d.task:t<10?d.challenge:d.done
 let a=t<4.8?1-ease(t,3.57,4.48):t<10?ease(t,4.8,5.5)*(1-ease(t,8.8,9.62)):ease(t,d.len-5,d.len-4)*(1-ease(t,d.len-1,d.len-.31))
 if(a>0){
 at(960,877+19*(1-a));c.globalAlpha=a
 let w=t>=4.8&&t<10?440:362
 poly([-w,-32,w,-32,w-20,0,w,32,-w,32,-w+20,0],'#10232ef2','#dba257',2)
 fit(msg,0,-1,35,2*w-64,t<4.8?gold:cream);end()
 }
}
export function hookTitle(t,title,vertical){
 let center=vertical?540:960,bottom=vertical?1510:855
 if(t<5.05){
 let a=ease(t,.3,.75)*(1-ease(t,4.5,5))
 at(center,bottom);c.globalAlpha=a
 txt(t<2.4?'ONE LIGHT LEFT.':'THE RIVER GOES DARK.',0,0,vertical?72:57,cream,'center',undefined,10)
 end()
 }
 if(t>9.02){
 let a=ease(t,9.02,9.48)
 at(center,vertical?980:540);c.globalAlpha=a
 rect(-1000,-1000,2000,2000,'#0c2135e8',null)
 glow(0,0,565,'#975929',.43)
 for(let j of [-1,1]){line([180*j,-104,363*j,-104],gold,3);spark(385*j,-104,14,gold)}
 txt('COUNTRIES BY KAI',0,-106,41,sea,'center')
 fit(title,0,2,vertical?142:178,vertical?935:1470,cream)
 txt('SEASON  2     /     EPISODE  01',0,133,42,gold,'center')
 end()
 }
}
export function ending(t,sums){
 if(t<6.5){plate(715,887,490,79);txt(t<2.67?'BEFORE':'AFTER   /   15 LEVELS',960,925,42,gold,'center');return}
 let hits=Object.values(sums).reduce((a,b)=>a+b,0)
 if(t<21.4){
 at(0,0);c.globalAlpha=ease(t,6.5,7.1)*(1-ease(t,20.85,21.4))
 plate(111,69,1698,937)
 txt('THE DELTA IS LIT',960,149,83,cream,'center')
 txt('30 COUNTRIES     /     '+hits+' LIGHT HITS     /     5 GUARDIANS FREED',960,223,35,gold,'center')
 let rows=Object.entries(sums).sort((a,b)=>b[1]-a[1])
 rows.forEach(([team,n],k)=>{
 let x=164+Math.floor(k/10)*552,y=305+(k%10)*65
 let u=ease(t,7+.046*k,7.65+.046*k)
 at(x,y);c.globalAlpha*=u
 rect(0,-28,493,56,k%2?'#223746':'#263e4c',null,5)
 txt(String(k+1).padStart(2,'0'),19,0,24,gold)
 flag(team,89,0,55)
 txt(countryNames[teams.indexOf(team)],144,0,31,cream)
 line([345,0,421,0],deep,7);line([345,0,345+76*u*n/rows[0][1],0],sea,7)
 txt(String(n),474,0,31,gold,'right');end()
 })
 end();return
 }
 at(0,0);c.globalAlpha=ease(t,21.4,22.06)
 plate(208,231,1504,612)
 txt('COUNTRIES BY KAI',319,357,57,gold)
 txt('Who should light',318,476,95,cream)
 txt('the next harbor?',318,579,95,cream)
 txt('COMMENT YOUR FLAG   •   SUBSCRIBE',319,727,42,sea)
 let s=11,x=1221,y=326
 rect(x,y,37*s,37*s,'#fff',null,7)
 c.fillStyle='#07151c'
 QR.forEach((r,i)=>[...r].forEach((v,j)=>{if(v==='1')c.fillRect(x+(4+j)*s,y+(4+i)*s,s,s)}))
 txt('@CountriesByKai',1425,775,36,cream,'center');end()
}
