import {seed,cos,sin,PI,abs,min,max,floor,hypot,atan2,ease,mix,clamp} from './art.mjs'
import {levels,FPS,seedValue,gates,teams} from './levels.mjs'
export const loc=(l,u,v)=>{let [x,y,a]=gates[l];return [x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a)]}
export function role(d,k){
 let rank=d.id*2-1-k, index=rank%d.lanes.length, row=floor(rank/d.lanes.length)
 return {lane:d.lanes[index],row,vehicle:row===1||row===7||row===14}
}
export function crew(i,t,k){
 let d=levels[i],{lane,row,vehicle}=role(d,k),u=row<2?0:1+floor((row-2)/4)
 const side=(row%2?1:-1),v=row===1?0:side*(80+(floor(row/2)%4)*43)
 const run=ease(t,11.8,16.8)
 const dash=sin(t*.56+k*.9)*sin(t*.27+k)
 let advance=vehicle?42*dash:14*sin(t*1.1+k*2)+22*dash
 if(row===1)advance+=132*ease(t,28,33)*(1-ease(t,38,43))+86*ease(t,d.len-25,d.len-19)*(1-ease(t,d.len-14,d.len-10))
 let [x,y]=loc(lane,(row===1?-80:row===0?-20:-u*62)+advance,v+(vehicle?15:13)*sin(.78*t+k))
 if(k<2*d.id-2||t>16.8)return [x,y]
 let j=k%2?1:-1,dist=155-47*ease(t,1,5.3)+7*sin(t*3+k)
 return [mix(d.bx+j*dist,x,run),mix(d.by+sin(t*1.1+k)*44,y,run)]
}
export function target(e,t){
 let h=max(0,t-e.start),q=clamp(h/e.travel)
 if(e.boss){
 let v=sin(h*.47)*52+sin(h*1.5)*9
 let u=915-360*ease(h,0,6.7)-198*ease(h,8,e.travel)+sin(1.4*h)*23+50*sin(.39*h)
 return loc(e.lane,u,v)
 }
 let u=e.r*(1-q),v=e.shift*(1-.82*q*q*q)+sin(9*q+e.phase)*e.amp
 if(e.lane===3 && abs(v)<75)v*=.65
 if(e.lane===0||e.lane===1)v+=sin(e.phase)*44*ease(u,95,305)
 return loc(e.lane,u,v)
}
export function socket(e,t){
 let [x,y]=target(e,t),a=gates[e.lane][2],s=e.boss?(e.d.id===15?159:e.d.id===3?129:95):0
 return [x-s*cos(a),y-s*sin(a)]
}
export function simulate(i,{enabled=true,seed:base=seedValue}={}){
 let d=levels[i],{id,len}=d,n=id*2,rand=seed(base+197*i)
 let enemies=[],shots=[],events=[],active=[],live=[],boss=null,wave=null
 const start=12.5,stop=len-17.7,count=[278,333,354,388,473,459,495,478,570,530,554,602,890,805,1350][i]
 for(let j=0;j<count;j++){
 let p=j/count,q=rand(),lane=d.lanes[j%d.lanes.length],f=rand()
 let m=id===15?6:id>=7?4:3
 let st=start+(stop-start)*(p-.84*sin(p*2*m*PI)/(2*m*PI))
 let travel=9+3.4*rand()+.7*sin(j*2.3)
 let e={d,id:j,lane,start:st,r:(lane>1?755:861)+q*127,travel,phase:rand()*6.28,amp:10+24*f,
  shift:(rand()-.5)*(lane>1?548:626),size:12+q*6,variant:floor(rand()*8),hit:Infinity}
 if(j%13===4&&id>=3){e.size*=1.35;e.variant=7;e.travel*=.81}
 if(j%[31,27,48,75,31,46,55,48,52,49,41,44,95,50,44][i]===8&&j>48){
 e.runner=true;e.travel*=.56;e.variant=6;e.size*=1.16}
 enemies.push(e)
 }
 if(d.boss){
 let limit=[0,27,43,57,69,120][id/3]
 boss={d,boss:true,id:-1,lane:d.lanes[0],start:d.bossAt,limit,hp:limit,travel:len-d.bossAt-11,marks:[],hit:Infinity}
 }
 let free=Array.from({length:n},(_,k)=>16.5+rand()*.42),cursor=0
 let roles=d.teams.map((_,k)=>role(d,k))
 let cycled=0,queued=0
 for(let f=0;f<len*FPS;f++){
 let t=f/FPS
 while(cursor<count&&enemies[cursor].start<=t)live.push(enemies[cursor++])
 for(let j=live.length-1;j>=0;j--){
 let e=live[j]
 if(e.hit<=t){live.splice(j,1);continue}
 let [x,y]=target(e,t);e.x=x;e.y=y
 if(wave&&hypot(x-wave.x,y-wave.y)<1090*(t-wave.t)){
 e.hit=t;events.push({kind:'release',id:e.id,t,x,y,e});continue}
 let [gx,gy]=gates[e.lane]
 if(hypot(x-gx,y-gy)<49+e.size||t-e.start>=e.travel){
 e.hit=t;events.push({kind:'drain',id:e.id,t,x,y,e})
 }
 }
 if(enabled)for(let j=0;j<n;j++){
 let k=(j+cycled)%n
 if(t<free[k]||((t+k*.13)%5.1<.48))continue
 let {lane,row,vehicle}=roles[k],[x,y]=crew(i,t,k),enemy,best=1e8
 if(boss&&boss.hp>queued&&lane===boss.lane&&t>=boss.start+2+(boss.limit-boss.hp+queued)*(len-boss.start-(id===15?14:10))/boss.limit)enemy=boss
 if(!enemy){
 for(let e of live){
 if(e.lane!==lane||e.hit<=t||e.locked)continue
 let r=hypot(e.x-x,e.y-y)
 if(r>(id===8||id===9?252:290)+floor((row+2)/4)*64+80*sin(t*.47+lane)+52*cos(e.phase*2))continue
 if(e.runner&&r>107)continue
 let priority=(e.travel+e.start-t)*110+r*.38+abs(e.shift-(k%2?68:-68))*.14
 if(priority<best){best=priority;enemy=e}
 }}
 if(!enemy)continue
 let [X,Y]=socket(enemy,t),a=atan2(Y-y,X-x),offset=vehicle?66:39
 let s={t,owner:teams[k],k,e:enemy,ang:a,path:[[x+offset*cos(a),y+offset*sin(a)]],end:Infinity}
 shots.push(s);active.push(s)
 if(enemy.boss)queued++;else enemy.locked=true
 free[k]=t+(.222+min(1.6,.11*(id-1)))*(vehicle?.74:1.02)+rand()*.075
 }
 if(f%6===0)cycled++
 for(let j=active.length-1;j>=0;j--){
 let s=active[j],e=s.e,[x,y]=s.path.at(-1),[A,B]=socket(e,t)
 if(e.hit<=t){s.end=t;active.splice(j,1);continue}
 let r=hypot(A-x,B-y),v=(s.k%2?1690:1500)/FPS
 if(r<=v+(e.boss?30:e.size*.7)){
 let event={kind:e.boss?'shell':'save',id:e.id,t,x:A,y:B,k:s.k,e,owner:s.owner,distance:r}
 events.push(event);s.contact=event;s.end=t;active.splice(j,1)
 if(e.boss){queued--;e.marks.push(t);if(--e.hp===0){e.hit=t;wave={x:A,y:B,t}}}
 else e.hit=t
 }else s.path.push([x+(A-x)*v/r,y+(B-y)*v/r])
 }
 }
 return {d,enemies,shots,events,boss,crewCount:n,roles,byActor:d.teams.map((_,k)=>shots.filter(s=>s.k===k))}
}
export function state(sim,t){
 let saves={...sim.previous},drains=0,hits=0,total=0
 for(let e of sim.events){
 if(e.t>t)break
 if(e.kind==='drain')drains++
 if(e.owner){if(e.kind==='shell')hits++;saves[e.owner]=(saves[e.owner]||0)+1;total++}
 }
 let hp=max(1,sim.charge-Math.round(drains*(sim.d.id===1?5:sim.d.id<13?3:.75)))
 return {saves,drains,total,hits,hp:min(100,hp+Math.round(29*ease(t,sim.d.len-5,sim.d.len-.2)))}
}
export function timeline(story){
 let sums=Object.fromEntries(teams.map(code=>[code,0])),charge=100
 let sims=levels.map((d,i)=>{
 let s=simulate(i,{seed:story.seed});s.previous=sums;s.charge=charge;s.d={...d,...story.levels[i]}
 let st=state(s,d.len);sums=st.saves;charge=st.hp;return s})
 return {sims,sums}
}
