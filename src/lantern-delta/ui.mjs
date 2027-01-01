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
// The frame keeps two corners. A boss adds one slim bar.
export function corners(d,n,gate,total){
 const names=['WEST GATE','EAST GATE','NORTH WALL','RIVER GATE'],col=gate>.6?'#7f9a4e':gate>.35?'#d8952f':'#d8402f'
 tape(48,40,306,112)
 txt('LEVEL '+d.id,68,69,43,ink);txt('/ 15',334,71,28,'#8a6a4d','right')
 fit(names[d.lanes[0]],68,107,26,130,'#614531','left');txt(Math.round(gate*100)+'%',334,107,27,ink,'right')
 rect(66,125,270,13,'#453f36',ink,3,2);rect(68,127,266*clamp(gate),9,col,null,2)
 tape(1606,40,266,100);txt('ZOMBIES DOWN',1739,65,29,'#614531','center');txt(total.toLocaleString('en-US'),1739,106,55,ink,'center')
}
// Every country keeps its own score. A number jumps when it grows.
export function tally(codes,counts,fresh){
 const n=codes.length;if(!n)return
 const w=min(104,1868/n),big=w>80,total=n*w,x0=960-total/2
 rect(x0-10,984,total+20,88,'#171a20ec',ink,13,4)
 codes.forEach((code,k)=>{
  const x=x0+w*(k+.5),u=fresh[k],pop=u<.22?1+(big?.22:.06)*(1-u/.22):1
  flag(code,x,1008,big?60:min(52,w-9))
  at(x,1051,0,pop);fit(String(counts[k]),0,0,big?38:30,w-12,u<.22?'#ffdf7a':cream);end()
 })
}
export function bossBar(name,left,phase){
 rect(650,36,620,66,'#1b1e25ee',ink,11,4)
 fit(name,664,69,36,220,cream,'left')
 rect(894,53,356,24,'#3b2b30',ink,4,3);rect(896,55,352*clamp(left),20,'#e8553a',null,3)
 for(let i=0;i<3;i++)rect(896+i*22,83,17,8,i<=phase?gold:'#4c4745',null,2)
}
export function note(str,sub,u,len=2.4){
 if(u<0||u>len)return
 const q=ease(u,0,.18)*(1-ease(u,len-.22,len))
 c.font='bold 44px "Barlow Condensed", sans-serif'
 const w=Math.min(1100,Math.max(420,c.measureText(str).width+80))
 at(960,922+(1-q)*26);c.globalAlpha=q
 rect(-w/2,-43,w,86,'#1b1e25f2',ink,12,4);rect(-w/2,-43,10,86,'#e8553a',null,4)
 fit(str,0,sub?-12:1,44,w-50,cream);if(sub)fit(sub,0,24,26,w-50,gold);end()
}
// The recap runs a little faster than it did, so the train gets the time.
export const recap=t=>{const k=[[0,0],[11.25,11.25],[19.2,23],[22.6,29.65],[30,38]];let i=k.findLastIndex(q=>q[0]<=t);i=Math.max(0,min(i,3));return k[i][1]+(t-k[i][0])*(k[i+1][1]-k[i][1])/(k[i+1][0]-k[i][0])}
export function ending(t,sums){t=t*50.5/38
 if(t<14.95){plate(715,887,490,79);txt(t<6?'30 / 30 COUNTRIES SAFE':t<10.75?'BEFORE':'AFTER   /   15 LEVELS',960,925,42,gold,'center');return}
 let hits=Object.values(sums).reduce((a,b)=>a+b,0)
 if(t<30.6){
 at(0,0);c.globalAlpha=ease(t,14.95,15.6)*(1-ease(t,30,30.6))
 plate(111,69,1698,937)
 txt('EVACUATION COMPLETE',960,149,83,cream,'center')
 txt('30 COUNTRIES     /     '+hits.toLocaleString('en-US')+' ZOMBIES DOWN     /     5 BOSSES DEFEATED',960,223,35,gold,'center')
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
 txt('WHO SAVED THE CONVOY?',960,474,58,ink,'center')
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

