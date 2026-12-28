import {sin,cos,atan2,mix,clamp,ease,seed,hypot,max,min,PI,tau,abs} from './art.mjs'
import {levels,teams,river,FPS,seedValue} from './levels.mjs'
export function skiff(t,i){
 const x=i===2?1042+154*sin(t*.74-.92):1850+191*cos(t*.68+.5)
 return [x,river(x)+13*sin(t*2+i)]
}
export function tram(t){
 let u=ease(t,3,12)-ease(t,13,21)
 return [804+1210*u,1080-85*sin(PI*u)]
}
export function crew(i,t,k){
 let d=levels[i],{id,x,y,a,bx,by}=d
 if(i===0&&t<=6){
 if(k===0)return [1100+241*ease(t,0,2.33)-89*ease(t,3.42,5.38),836+23*sin(PI*ease(t,0,2.33))+10*ease(t,3.42,5.38)]
 return [1707-188*ease(t,1.12,3.44)+83*ease(t,4.1,5.7),754+75*ease(t,1.12,3.44)-11*ease(t,4.1,5.7)]
 }
 const n=id*2,rk=n-1-k,p=rk<10?rk:rk%10
 let side=p%2?1:-1, active= min(10,n)
 let angle=a+side*(.215+.348*Math.floor(p/2))+.043*sin(1.12*t+k*5)
 let r=192+sin(t*1.6+k)*18+47*(Math.floor(p/2)%2)
 if(id===13||id===14){angle=rk*tau/n+t*.14;r=216+85*(k%2)+14*sin(2*t+k)}
 else if(rk>=10){angle=a+PI+(rk-10-(n-11)*.5)*2.91/(n-10)+.07*sin(t+k);r=244+127*(rk%2)+10*sin(2*t+k)}
 let u=x+r*cos(angle),v=y+r*sin(angle)
 if(id===8){
 if(k===2||k===3)return skiff(t,k)
 ;[u,v]=[[1318,1196],[1544,1190],[0,0],[0,0],[994,1147],[1888,1155],[1375,1065],[1498,1071],[826,899],[2019,938],[1260,896],[1591,909],[991,999],[1858,952],[1285,717],[1583,705]][k]
 u+=sin(t*1.7+k*3)*22;v+=cos(t*2+k)*12+(k<2?ease(t,1,7)*50:0)
 }
 if(id===11&&rk<4){let [tx,ty]=tram(t);u=tx+side*106;v=ty+(p<2?75:-75)+15*sin(3*t+p)}
 let h=ease(t,id===1?6:3.1,id===1?8.1:7.6)
 if(id===1){let [m,l]=crew(0,6,k);return [mix(m,u,h),mix(l,v,h)]}
 if(rk<2&&id!==11){
 let offset=side*(122+134*(1-ease(t,.15,2.35)))
 return [mix(bx+offset,u,h),mix(by+44+12*cos(t*4+k),v,h)]
 }
 return [u,v]
}
export function target(e,t){
 const {d,a}=e,h=t-e.start
 if(e.boss){
 let dist=720-247*ease(h,0,4)+43*cos(h*1.08)+320*ease(t,e.hit+.9,e.hit+4)
 let dy=65*sin(h*1.3)+13*sin(4*h),s=e.d.id===9?.88:1
 return [d.x+dist*cos(a)*s-dy*sin(a),d.y+dist*sin(a)*s+dy*cos(a)-100*ease(t,e.hit+1,e.hit+4)]
 }
 let u=clamp(h/e.travel),dist=e.r*(1-u),flank=(1-u)*(e.shift+sin(8*u+e.phase)*e.amp)
 return [d.x+dist*cos(a)-flank*sin(a),d.y+dist*sin(a)+flank*cos(a)]
}
export function socket(e,t){
 let [x,y]=target(e,t),r=e.boss?(e.d.id===15?78:57):0
 return [x-r*cos(e.a),y-r*sin(e.a)]
}
export function simulate(i,{enabled=true,seed:base=seedValue}={}){
 const d=levels[i],{len,id,a}=d,n=id*2,rng=seed(base+991*i)
 const events=[],shots=[],enemies=[],active=[],start=id===1?5.6:4.1,stop=len-(d.boss?10:6)
 let boss=null,wave=null
 if(d.boss){
 const hp=[0,18,24,30,36,56][id/3]
 boss={start:7,boss:true,id:-1,d,a,hp,limit:hp,hit:Infinity,marks:[]}
 }
 // Families of approach paths: banks, gusts, spiral, radial cross currents.
 const count=Math.round((stop-start)*min(10,.83+n*.47))
 for(let k=0;k<count;k++){
 let p=k/count,v=rng(),q=rng()
 let bearing=a+(v-.5)*(id===8?.73:id===7||id===10?1.6:id===1?2.7:2.26)
 if(id===13||id===14)bearing=a+PI/2*(k%4)+(q-.5)*.7
 if(id===11)bearing=k%2?-.06:3.21
 if(id===15)bearing=a+(k%2?1:-1)*(.35+q*.86)
 if(id===1&&k%3===0)bearing+=PI
 let shift=id===8?(k%5-2)*261:(q-.5)*265,amp=id===6||id===9?225:65
 enemies.push({d,id:k,i,phase:rng()*6.28,start:start+(stop-start)*(p-.039*sin(6*PI*p)),a:bearing,
 r:(id===7||id===10||id===8?455:620)+v*173,shift,amp,travel:4+q*1.9,hit:Infinity,size:17+v*7})
 }
 const last=Array.from({length:n},(_,k)=>-1+k*.01)
 for(let f=0;f<len*FPS;f++){
 let t=f/FPS,on=enemies.filter(e=>t>=e.start&&e.hit>t)
 for(let e of on){
 let [x,y]=target(e,t)
 if(wave&&hypot(x-wave.x,y-wave.y)<840*(t-wave.t)){e.hit=t;events.push({kind:'release',id:e.id,t,x,y});continue}
 if(hypot(x-d.x,y-d.y)<(id===1||id>=13?100:33)+e.size){e.hit=t;events.push({kind:'drain',id:e.id,t,x,y})}
 }
 if(enabled&&t>=start)for(let j=0;j<n;j++){
 let k=(j+Math.floor(t*2))%n
 if(t-last[k]<.87+.095*(k%3))continue
 let [x,y]=crew(i,t,k),best=Infinity,enemy
 for(let e of on){
 if(e.hit<=t||e.locked)continue
 let [A,B]=target(e,t),r=hypot(x-A,y-B)
 if(r<best&&r<(id===1?335:411)){best=r;enemy=e}
 }
 if(boss&&boss.hp>0&&t>=boss.start&&k>=n-min(10,n)){
 // Each pulse travels to the body. Limit simultaneous resonance to avoid instant releases.
 let due=(boss.limit-boss.hp+active.filter(s=>s.e.boss).length)
 if(due<boss.limit&&t>=8+due*(len-15)/boss.limit)enemy=boss
 }
 if(!enemy)continue
 let [A,B]=socket(enemy,t),ang=atan2(B-y,A-x)
 let s={t,owner:teams[k],k,e:enemy,ang,path:[[x+cos(ang)*39,y-4+sin(ang)*39]],end:Infinity}
 shots.push(s);active.push(s);last[k]=t;enemy.locked=true
 }
 for(let j=active.length-1;j>=0;j--){
 let s=active[j],e=s.e,[x,y]=s.path.at(-1),[A,B]=socket(e,t)
 if(e.hit<=t||t-s.t>2.5){s.end=t;e.locked=false;active.splice(j,1);continue}
 let dist=hypot(A-x,B-y),ang=atan2(B-y,A-x)+.35*sin((t-s.t)*7+s.k)*min(1,dist/140),speed=602/FPS
 if(dist<speed+(e.boss?36:e.size*.87)){
 let hit={kind:e.boss?'shell':'save',id:e.id,t,x,y,owner:s.owner,k:s.k,distance:dist}
 s.end=t;s.contact=hit;events.push(hit)
 if(e.boss){e.marks.push(t);if(--e.hp===0){e.hit=t;wave={x:A,y:B,t}}}
 else e.hit=t
 active.splice(j,1)
 }else s.path.push([x+cos(ang)*speed,y+sin(ang)*speed])
 }
 }
 return {d,events,shots,enemies,crewCount:n,teams:d.teams,boss,byActor:d.teams.map((_,k)=>shots.filter(s=>s.k===k))}
}
export function state(sim,t){
 let saves={...sim.previous},drains=0,hits=0,total=0
 for(let e of sim.events){
 if(e.t>t)break
 if(e.kind==='drain')drains++
 else if(e.owner){if(e.kind==='shell')hits++;saves[e.owner]=(saves[e.owner]||0)+1;total++}
 }
 return {saves,drains,total,hits}
}
export function timeline(story){
 let sums=Object.fromEntries(teams.map(code=>[code,0])),charge=100
 const sims=levels.map((level,i)=>{
 let s=simulate(i,{seed:story.seed});s.previous=sums;s.charge=charge
 let st=state(s,level.len);sums=st.saves;charge=max(12,min(100,charge-st.drains*2+10))
 s.d={...level,...story.levels[i]};return s
 })
 return {sims,sums}
}
