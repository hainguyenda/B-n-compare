import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt,seed,fabric} from './art.mjs'
import {teams,countryNames} from './levels.mjs'
import {QR} from './qr.mjs'
const paper='#ecdfba',brown='#733d30',green='#434c30'
function plate(x,y,w,h){
 rect(x+6,y+8,w,h,'#16132192',null,9);rect(x,y,w,h,'#222728f7',ink,8,4)
 rect(x+7,y+7,w-14,h-14,null,'#9a9268',5,1.5)
}
function tape(x,y,w,h){
 at(x,y,-.005)
 rect(5,6,w,h,'#13132278',null,6)
 poly([0,1,w*.25,-1,w*.75,2,w-2,0,w,h*.47,w-3,h,w*.64,h-2,4,h+1,1,h*.67,4,h*.54],paper,ink,3)
 for(let j=13;j<h;j+=14)line([3,j,w-3,j],'#87603634',.86)
 for(let j=17;j<w;j+=22)line([j,2,j,h-3],'#87603628',.86)
 at(w*.5,1,-.05);poly([-29,-7,32,-7,29,7,-30,8],'#c6ac73df','#83684288',1.1);end();end()
}
function fit(str,x,y,size,width,f,align='center'){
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
 tape(87,56,336,93)
 txt('LEVEL  '+d.id,109,84,42,ink)
 txt('/ 15',268,88,27,brown)
 fit(d.name,109,124,27,296,brown,'left')
 tape(735,56,450,62)
 txt('BASE',758,86,27,ink);bar(836,74,238,25,st.hp/100,st.hp>45?'#7e9853':'#c37c3b')
 txt(st.hp+'%',1166,85,26,ink,'right')
 tape(1603,56,226,93)
 txt('TOTAL HITS',1625,82,24,brown);txt(String(Object.values(st.saves).reduce((p,v)=>p+v,0)),1625,118,45,ink)
 if(s.boss&&t>=s.boss.start&&t<s.boss.hit+1.3){
 let hp=s.boss.limit-st.hits
 plate(731,130,458,76)
 txt(hp===0?'BOSS DOWN':d.name,960,153,26,cream,'center');bar(750,173,420,17,hp/s.boss.limit,'#ce6147')}
 let q=2*d.id,page=t<6?floor((q-1)/10):floor((t-6)/3)%Math.ceil(q/10)
 let list=d.teams.slice(10*page,10*page+10),w=list.length*121+32
 tape(960-w/2,954,w,66)
 list.forEach((code,k)=>{
 let x=960-w/2+50+k*121
 flag(code,x,987,51);txt(String(st.saves[code]),x+36,986,27,ink)})
 let final=t>d.len-4.5
 let msg=t<4.6?d.task:final?d.done:d.challenge
 let a=t<4.6?ease(t,.08,.4)*(1-ease(t,4,4.55)):final?ease(t,d.len-4.5,d.len-4)*(1-ease(t,d.len-.9,d.len-.16)):ease(t,4.6,5)*(1-ease(t,8.5,9.15))
 if(a>0){
 at(960,884+12*(1-a));c.globalAlpha=a
 let w=t>=4.6&&!final?896:700
 tape(-w/2,-32,w,64)
 fit(msg,0,-1,35,w-45,ink)
 if(t<4.6){let pair=d.teams.slice(-2)
 for(let k=0;k<2;k++){
 let x=(k-.5)*327
 plate(x-159,-107,318,63);flag(pair[k],x-111,-75,51)
 fit(countryNames[teams.indexOf(pair[k])],x+26,-74,28,197,cream)
 }}
 end()}
}
export function hookTitle(t,title,v){
 const x=v?540:960,y=v?1460:910
 if(t<8.22){
 let lines=['THE LAST ROAD IS BLOCKED.','30 COUNTRIES. ONE OUTPOST.','CAN THE CONVOY GET THROUGH?']
 let msg=lines[t<3?0:t<5.85?1:2]
 at(x,y);tape(-405,-47,810,94);fit(msg,0,-1,52,740,ink);end()
 }else{
 at(x,v?960:540);c.globalAlpha=ease(t,8.22,8.54)
 rect(-990,-985,1980,1970,'#161919ac',null)
 at(0,0,-.023);tape(v?-460:-645,-113,v?920:1290,226)
 fit(title,0,-10,v?151:190,v?850:1180,ink)
 txt('COUNTRIES BY KAI',0,-178,46,cream,'center',undefined,6)
 txt('SEASON  2      /      EPISODE  01',0,183,39,gold,'center',undefined,6)
 end();end()}
}
export function ending(t,sums){
 if(t<6.5){plate(715,887,490,79);txt(t<2.67?'BEFORE':'AFTER   /   15 LEVELS',960,925,42,gold,'center');return}
 let hits=Object.values(sums).reduce((a,b)=>a+b,0)
 if(t<21.4){
 at(0,0);c.globalAlpha=ease(t,6.5,7.1)*(1-ease(t,20.85,21.4))
 plate(111,69,1698,937)
 txt('EVACUATION COMPLETE',960,149,83,cream,'center')
 txt('30 COUNTRIES     /     '+hits+' HITS     /     5 BOSSES DEFEATED',960,223,35,gold,'center')
 let rows=Object.entries(sums).sort((a,b)=>b[1]-a[1])
 rows.forEach(([team,n],k)=>{
 let x=164+Math.floor(k/10)*552,y=305+(k%10)*65
 let u=ease(t,7+.046*k,7.65+.046*k)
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
 at(0,0);c.globalAlpha=ease(t,21.4,22.06)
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
