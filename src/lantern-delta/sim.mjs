import {seed,cos,sin,PI,abs,min,max,floor,hypot,atan2,ease,mix,clamp} from './art.mjs'
import {levels,FPS,seedValue,gates,teams} from './levels.mjs'
export const loc=(l,u,v)=>{let [x,y,a]=gates[l];return [x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a)]}
export function role(d,k){
 let rank=d.id*2-1-k, index=rank%d.lanes.length, row=floor(rank/d.lanes.length)
 return {lane:d.lanes[index],row,vehicle:row===1||row===7||row===14}
}
export function crew(i,t,k){
 let d=levels[i],{lane,row,vehicle}=role(d,k),u=row<2?0:1+floor((row-2)/4)
 let side=(row%2?1:-1),v=row===1?0:row===7?153:row===14?-151:side*(51+((row>>1)%2)*70)
 let movement=sin(t*1.78+k*2.22),run=ease(t,2.9,6.6)
 let [x,y]=loc(lane,(row===1?55:row===0?34:-u*74)+(vehicle?33:13)*movement,(row===1?14:8)*sin(1.53*t+k)+v)
 if(k<2*d.id-2||t>6.6)return [x,y]
 let j=k%2?1:-1,dist=170-62*ease(t,0,2.1)+7*sin(t*4+k)
 return [mix(d.bx+j*dist,x,run),mix(d.by+48+cos(5*t+k)*13,y,run)]
}
export function target(e,t){
 let h=max(0,t-e.start),q=clamp(h/e.travel)
 if(e.boss){
 let v=sin(h*.9)*39+sin(h*1.8)*6
 let u=842-352*ease(h,0,4.7)-192*ease(h,5,e.travel)+sin(3*h)*12
 return loc(e.lane,u,v)
 }
 let u=e.r*(1-q),v=e.shift*(1-.56*q)+sin(8*q+e.phase)*e.amp
 if(e.lane===3)v*=.46
 if(e.lane===0){
   let cut=ease(u,140,355)
   let radius=v>0?106:104
   v=mix(v,radius*Math.tanh(v/radius),cut)
 }
 if(e.lane===1)v=101*Math.tanh(v/101)
 if(e.lane===2)v=110*Math.tanh(v/110)
 return loc(e.lane,u,v)
}
export function socket(e,t){
 let [x,y]=target(e,t),a=gates[e.lane][2],s=e.boss?(e.d.id===15?106:77):0
 return [x-s*cos(a),y-s*sin(a)]
}
export function simulate(i,{enabled=true,seed:base=seedValue}={}){
 let d=levels[i],{id,len}=d,n=id*2,rand=seed(base+197*i)
 let enemies=[],shots=[],events=[],active=[],live=[],boss=null,wave=null
 let start=1.05,stop=len-8.6,count=Math.round((stop-start)*(8.7+id*1.21))
 for(let j=0;j<count;j++){
 let p=j/count,q=rand(),lane=d.lanes[j%d.lanes.length],f=rand()
 let st=start+(stop-start)*(p-.027*sin(p*6*PI))
 let travel=4.6+1.4*rand()+(id===1?.8:0)
 let e={d,id:j,lane,start:st,r:(lane>1?737:856)+q*106,travel,phase:rand()*6.28,amp:6+16*f,
  shift:(rand()-.5)*(lane>1?301:402),size:14+q*7,variant:floor(rand()*8),hit:Infinity}
 if(j%13===4&&id>=3){e.size*=1.34;e.variant=7;e.travel*=.82}
 enemies.push(e)
 }
 if(d.boss){
 let limit=[0,33,46,64,72,101][id/3]
 boss={d,boss:true,id:-1,lane:d.lanes[0],start:6.4,limit,hp:limit,travel:len-13,marks:[],hit:Infinity}
 }
 let free=Array.from({length:n},(_,k)=>4.9+rand()*.42+(k>=n-2?1.32:0)),cursor=0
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
 if(boss&&boss.hp>queued&&lane===boss.lane&&t>=7.3+(boss.limit-boss.hp+queued)*(len-14.6)/boss.limit)enemy=boss
 if(!enemy){
 for(let e of live){
 if(e.lane!==lane||e.hit<=t||e.locked)continue
 let r=hypot(e.x-x,e.y-y)
 if(r>(id===8||id===9?276:307)+floor((row+2)/4)*72+45*sin(t*.8+lane))continue
 let priority=(e.travel+e.start-t)*110+r*.38+abs(e.shift-(k%2?68:-68))*.14
 if(priority<best){best=priority;enemy=e}
 }}
 if(!enemy)continue
 let [X,Y]=socket(enemy,t),a=atan2(Y-y,X-x),offset=vehicle?66:39
 let s={t,owner:teams[k],k,e:enemy,ang:a,path:[[x+offset*cos(a),y+offset*sin(a)]],end:Infinity}
 shots.push(s);active.push(s)
 if(enemy.boss)queued++;else enemy.locked=true
 free[k]=t+(.185+min(.71,.044*(id-1)))*(vehicle?.72:1.02)+rand()*.055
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
 let hp=max(1,sim.charge-drains*4)
 return {saves,drains,total,hits,hp:min(100,hp+Math.round(14*ease(t,sim.d.len-3,sim.d.len-.2)))}
}
export function timeline(story){
 let sums=Object.fromEntries(teams.map(code=>[code,0])),charge=100
 let sims=levels.map((d,i)=>{
 let s=simulate(i,{seed:story.seed});s.previous=sums;s.charge=charge;s.d={...d,...story.levels[i]}
 let st=state(s,d.len);sums=st.saves;charge=st.hp;return s})
 return {sims,sums}
}
