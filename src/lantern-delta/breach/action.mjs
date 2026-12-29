import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from '../art.mjs'
import {teams} from '../levels.mjs'
import {stamp} from '../actors.mjs'
import {target} from '../sim.mjs'
export const FPS=60,LENGTH=40,hit=2.65,smash=8.48,bounce=29.36
export const progress=(t,a,b)=>clamp((t-a)/(b-a))
export function path(t,keys){
 let i=max(0,keys.findLastIndex(q=>t>=q[0])),a=keys[i],b=keys[min(keys.length-1,i+1)],f=a===b?0:E(t,a[0],b[0])
 return a.slice(1).map((v,j)=>M(v,b[j+1],f))
}
export function boar(t){
 let [x,y,r]=path(t,[[0,-510,12,0],[1.1,-463,0,0],[2.94,-130,2,0],[3.6,-185,0,0],[5.8,-71,-8,-.06],[7.15,-157,-44,-.67],[8.6,-44,-182,-.53],[9.5,-103,-120,-.35],[11.8,-53,-91,.12],[14,44,-22,.12],[15.7,60,4,0],[17.7,-86,17,0],[19.4,-218,17,.08],[21.6,-380,5,-.14],[24,-366,-4,0],[26.65,-496,8,0],[27,-518,0,0],[29.54,-114,0,0],[30.12,-140,-5,0],[31.65,-380,15,.19],[33.6,-310,16,-.12],[35.85,-250,-6,0],[37.8,-482,8,.11],[40,-407,13,-.09]])
 let pounding=1+E(t,1,2)*(1-E(t,2.8,3.4))+E(t,27,28)*(1-E(t,29.5,29.8))
 return [x+3*sin(t*7),y+5*sin(t*5.6),r+.026*sin(t*10)*pounding]
}
export function camera(t){
 let [x,y,z]=path(t,[[0,-226,8,2.02],[1,-247,4,2.36],[2.6,-52,3,2.13],[3.55,30,10,1.95],[4.7,120,22,2.65],[6.6,208,69,2.73],[7.62,91,-70,2.26],[8.5,-8,-177,2.28],[9.3,9,-123,2.03],[11,102,0,1.33],[12.8,140,9,.897],[14.4,286,32,1.19],[15.6,182,18,1.4],[17,-164,15,1.33],[18.7,-247,25,1.52],[20.9,54,54,1.46],[22.3,199,58,2],[24.2,106,3,2.27],[25.6,-1,6,1.75],[27,-181,-18,1.48],[28.35,-14,0,1.21],[29.3,-30,0,2.16],[29.75,-34,0,2.34],[31.2,-118,3,1.65],[32.4,52,-20,1.2],[34.4,42,-38,1.04],[35.5,-11,8,1.16],[37.5,-290,9,1.47],[39,-292,14,1.63],[40,-260,9,1.83]])
 let kick=0
 for(let k of [hit,smash,16.55,bounce,36,37.4])if(t>=k)kick+=14*Math.exp(-4.6*(t-k))
 return [x+kick*sin(111*t),y+kick*cos(147*t),z]
}
export function hero(k,t){
 if(k===1)return path(t,[[0,36,-22],[1,22,-9],[2.4,48,-8],[hit,48,-8],[3.06,155,18],[3.58,145,22],[4.97,146,22],[6.65,349,101],[8,300,54],[11,275,66],[14,289,70],[15.8,291,69],[17,206,68],[19,166,73],[21.6,151,55],[24.6,108,44],[27,210,130],[30,259,127],[33,176,120],[40,174,106]])
 if(k===0)return path(t,[[0,148,67],[2,105,63],[2.9,210,101],[3.8,250,85],[4.6,220,73],[4.97,221,73],[6.65,418,135],[8,350,-13],[11.3,307,-8],[14,333,-6],[15.8,338,-8],[17,269,-9],[19.6,249,-5],[21.6,153,-55],[24.6,108,-44],[27,210,-126],[30,259,-125],[33,176,-120],[40,174,-100]])
 let side=k%2?1:-1,j=floor((k-2)/2)
 let duck=side<0?E(t,6.62,8.23)*(1-E(t,10,12)):0
 return [69+(j%3)*55+12*sin(t*1.6+k)+52*E(t,2.1,3.4)-39*E(t,16,18)+duck*(j===0?140:j===1?106:68),side*(227+j*55+9*sin(2*t+k)+duck*(j===0?3:42))]
}
export const tanks=[[0,-147,6],[1,155,4],[2,-53,7],[3,50,2],[0,304,9],[2,-303,10],[3,419,11],[1,-419,12]]
export function tankPos(i,t){
 let [kind,y,k]=tanks[i],p=E(t,9+.54*i,14.5+.37*i),q=E(t,20,24),r=E(t,30.4,34.7)
 let x=[495,488,656,653,461,467,714,704][i]-[198,191,205,198,184,182,315,310][i]*p+[42,46,107,107,42,42,45,45][i]*q-[14,27,265,245,122,111,123,132][i]*r
 return [x,y+sin(i*3.4+t*.93)*(3+7*p)]
}
export function air(t,i){
 if(i===0)return [995-103*(t-10)-245*E(t,17,19),-395+268*E(t,10,14)-112*E(t,14.4,18)+292*E(t,19,22),PI-.42+.68*E(t,14.3,18.3)]
 let u=(t-(i===3?33:26.4))-(i===2?.27:0)
 return [1260-u*945, (i===3?-1:1)*(-335+u*278)+(i===2?218:0),PI+(i===3?.285:-.285)]
}
export const pos=(e,t)=>{let [x,y]=target(e,t);return [x-1390,y-1450]}
export function choreograph(){
 const rng=seed(954),enemies=[],shots=[],events=[]
 // Keep the project's zombie motion and collapse frames. Each glow ring claims only overlapping actors.
 for(let i=0;i<1340;i++){
 let start=-19+i*.045+sin(i*.035)*.26
 let q=rng(),side=i%2?1:-1
 enemies.push({id:i,lane:0,start,phase:tau*rng(),r:1080+rng()*215,travel:15+6*rng(),shift:side*(68+rng()*460),amp:45*rng(),size:13+rng()*7,variant:floor(8*q),hit:Infinity})
 }
 enemies.sort((a,b)=>a.start-b.start)
 let live=[],cursor=0,active=[]
 const shoot=(source,k,t,x,y,dest,band,cost,span)=>{
 let e={source,k,t,x,y,dest,band,cost,span,landing:t+span}
 let [X,Y]=dest==='boar'?boar(e.landing):pos(dest,e.landing)
 if(dest==='boar'){X+=123*cos(e.t*8.6);Y+=83*sin(e.t*8.6)}
 e.X=X;e.Y=Y;shots.push(e);active.push(e)
 }
 let last=0
 for(let f=-1140;f<2400;f++){
 let t=f/60
 while(cursor<enemies.length&&enemies[cursor].start<=t)live.push(enemies[cursor++])
 live=live.filter(e=>e.hit>t)
 for(let e of live)[e.x,e.y]=pos(e,t)
 for(let s of active)if(s.landing<=t&&!s.done){
 s.done=true
 for(let e of live){
 let dist=hypot(e.x-s.X,e.y-s.Y)
 if(e.hit<=t||dist>s.band+e.size)continue
 e.hit=t;events.push({t,kind:'save',id:e.id,x:e.x+1390,y:e.y+1450,e,source:s.source,distance:dist,range:s.band+e.size})}
 }
 active=active.filter(q=>!q.done)
 for(let e of live)if(e.x>=-24&&e.hit>t&&!e.contact){
 e.contact=true;shoot('rim',0,t,-8,e.y,e,48,0,.065)}
 if(f%7===0){
 let options=live.filter(e=>e.x>-290-210*rng()&&e.hit>t&&!e.pending)
 if(options.length){
 let a=options[floor(options.length*rng())]
 a.pending=true
 let k=2+floor(5*rng())*2+(a.y>0?1:0),[x,y]=hero(k,t)
 shoot('guard',k,t,x-33,y,a,22,0,.15)}
 }
 if(f>=0&&f%13===0){
 let k=(f/13)%8,[x,y]=tankPos(k,t)
 let a=live.find(e=>e.hit>t&&e.x>-620&&!e.pending&&Math.sign(e.y)===Math.sign(y))
 if(a)a.pending=true
 shoot('tank',k,t,x-72,y,(k===0||k===1||t>31&&k<4||!a)?'boar':a,67,1,.42)
 }
 if(f>860&&f<1090&&f%14===0){let [x,y]=air(t,0);shoot('heli',0,t,x,y,'boar',93,1,.35)}
 if(f>=0&&f%63===0){let k=f%2,[x,y]=[-28,k?340:-340],a=live.find(e=>e.hit>t&&e.x>-960&&Math.sign(e.y)===Math.sign(y))
 if(a)shoot('arc',k,t,x,y,a,104,1,.64)}
 for(let i=1;i<=3;i++)if(f===Math.round((i===3?34.14:27.64+i*.17)*60)){
 let [x,y]=air(t,i);shoot('jet',i,t,x,y,'boar',145,1,.52)}
 }
 let result={enemies,events,shots}
 if(events.some(h=>h.distance>h.range)||new Set(events.map(h=>h.id)).size!==events.length)throw Error('impact mismatch')
 return result
}
