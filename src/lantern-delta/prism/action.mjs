import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from '../art.mjs'
import {teams} from '../levels.mjs'
import {stamp} from '../actors.mjs'
import {weakSpot} from '../phases.mjs'
import {target} from '../sim.mjs'
export const FPS=60,LENGTH=40,hit=2.65,smash=8.48,bounce=29.36
export const progress=(t,a,b)=>clamp((t-a)/(b-a))
export function path(t,keys){
 let i=max(0,keys.findLastIndex(q=>t>=q[0])),a=keys[i],b=keys[min(keys.length-1,i+1)],f=a===b?0:E(t,a[0],b[0])
 return a.slice(1).map((v,j)=>M(v,b[j+1],f))
}
export function boar(t){
 let [x,y,r]=path(t,[[-5.6,-1610,0,0],[-4.2,-1250,5,0],[-1.8,-708,9,0],[0,-510,12,0],[1.1,-463,0,0],[2.94,-130,2,0],[3.6,-185,0,0],[5.8,-71,-8,-.06],[7.15,-157,-44,-.67],[8.6,-44,-182,-.53],[9.5,-103,-120,-.35],[11.8,-53,-91,.12],[14,44,-22,.12],[15.7,60,4,0],[17.7,-86,17,0],[19.4,-218,17,.08],[21.6,-380,5,-.14],[24,-366,-4,0],[26.65,-496,8,0],[27,-518,0,0],[29.54,-114,0,0],[30.12,-140,-5,0],[31.65,-380,15,.19],[33.6,-310,16,-.12],[35.85,-250,-6,0],[37.8,-482,8,.11],[40,-407,13,-.09]])
 let pounding=1+E(t,1,2)*(1-E(t,2.8,3.4))+E(t,27,28)*(1-E(t,29.5,29.8))
 return [x+3*sin(t*7),y+5*sin(t*5.6),r+.026*sin(t*10)*pounding]
}
export function camera(t){
 let [x,y,z]=path(t,[[0,-204,7,1.83],[1.13,-206,4,1.86],[2.6,-52,3,2.13],[3.55,30,10,1.95],[4.7,120,22,2.65],[5.97,216,52,1.71],[6.84,230,17,1.58],[7.6,86,-47,1.85],[8.54,-10,-153,2.18],[9.02,13,-93,1.95],[10.26,213,154,1.52],[11.68,371,305,2.76],[12.68,398,340,3.38],[14.32,400,334,3.22],[15.28,321,200,1.66],[16.03,220,4,.955],[16.5,131,-31,.99],[17.28,6,-90,1.45],[18.34,-136,269,1.69],[19.34,-155,281,1.63],[20.9,54,54,1.46],[22.15,134,32,1.57],[24.2,106,3,2.27],[25.6,-1,6,1.75],[26.99,7,-15,1.2],[27.72,-104,-13,1.12],[28.42,-167,-10,1.27],[29.3,-30,0,2.16],[29.75,-34,0,2.34],[31.08,-86,4,1.63],[32.01,-127,-259,1.77],[32.89,-149,-272,1.74],[33.99,161,-15,.94],[34.84,192,0,.932],[35.55,76,6,.986],[36.49,-144,1,1.5],[37.55,-291,9,1.41],[38.48,-124,14,1.26],[39.45,-88,9,1.37],[40,-146,9,1.49]])
 let kick=0
 for(let k of [hit,smash,16.55,bounce,36,37.4])if(t>=k)kick+=14*Math.exp(-4.6*(t-k))
 return [x+kick*sin(111*t),y+kick*cos(147*t),z]
}
export function hero(k,t){
 if(k===1)return path(t,[[0,36,-22],[1,22,-9],[2.4,48,-8],[hit,48,-8],[3.06,155,18],[3.58,145,22],[4.97,146,22],[6.55,249,78],[9.1,274,139],[10.62,303,211],[11.44,319,291],[12.1,396,362],[15.12,396,362],[15.56,319,297],[16.02,305,215],[17.1,238,152],[19.75,190,91],[21.6,151,55],[24.6,108,44],[27,210,130],[30,259,127],[33,176,120],[40,174,106]])
 if(k===0)return path(t,[[0,148,67],[2,105,63],[2.9,210,101],[3.8,250,85],[4.6,220,73],[4.97,221,73],[6.55,314,143],[9.1,298,211],[10.62,319,277],[11.44,387,356],[12.1,481,365],[14.49,481,365],[14.97,555,350],[15.66,532,161],[16.9,352,3],[19.75,213,-62],[21.6,153,-55],[24.6,108,-44],[27,210,-126],[30,259,-125],[33,176,-120],[40,174,-100]])
 let side=k%2?1:-1,j=floor((k-2)/2)
 let duck=side<0?E(t,6.62,8.23)*(1-E(t,10,12)):0
 return [54+(j%3)*54+12*sin(t*1.6+k)+52*E(t,2.1,3.4)-39*E(t,16,18)+duck*(j===0?140:j===1?106:68),side*(222+j*58+8*sin(2*t+k)+duck*(j===0?3:42))]
}
export const tanks=[[0,-147,6],[1,155,4],[2,-53,7],[3,50,2],[0,304,9],[2,-303,10],[3,419,11],[1,-419,12]]
export function tankPos(i,t){
 let [kind,y,k]=tanks[i],p=E(t,9+.54*i,14.5+.37*i),q=E(t,20,24),r=E(t,30.4,34.7)
 let x=[495,488,656,653,461,467,714,704][i]-[198,191,205,198,184,182,315,310][i]*p+[42,46,107,107,42,42,45,45][i]*q-[14,27,265,245,122,111,123,132][i]*r
 if(i===4)x=806-103*p-40*r
 if(i===6)x=951-129*p-71*r
 if(i===1)x+=67*p*(1-E(t,20,23))
 return [x,y+sin(i*3.4+t*.93)*(3+7*p)]
}
export function air(t,i){
 if(i===0)return path(t,[[0,1600,-418,2.9],[13.9,1065,-407,2.86],[15.86,523,-240,2.77],[17.16,337,-216,2.58],[18.47,221,-128,2.77],[20.47,-492,-326,3.44],[21.5,-1610,-350,3.33]])
 let u=(t-(i===3?33:26.4))-(i===2?.27:0)
 return [1260-u*945, (i===3?-1:1)*(-335+u*278)+(i===2?218:0),PI+(i===3?.285:-.285)]
}
export const pos=(e,t)=>{let [x,y]=target(e,t);return [x-1250,y-1450]}
export function armed(k,t){
 if(k>1)return true
 if(t>19.94&&t<25.8)return false
 return k===1?(t<hit-.08||t>=15.96):(t<3.57||t>=16.18)
}
// Animation marks are in seconds. The light bursts and impact rings live in map space.
export const front=[[-8,-184],[-8,184],[-49,-310],[-49,310],[39,-435],[39,435]]
export const radius=[113,95,104,89]
export function mount(source,k,t){
 if(source==='tank')return tankPos(k,t)
 if(source==='post')return front[k]
 return air(t,k)
}
export function cues(){
 const each=new Map()
 const add=(source,k,t,n,lead=0)=>{
 let f=Math.round(t*60)
 if(f>2373)return
 if(!each.has(f))each.set(f,[])
 each.get(f).push({source,k,n,lead})}
 // The two gate posts open the scene. The crushed one cannot fire again.
 for(let k=0;k<2;k++){
 let i=0
 for(let a of k?[.67,1.64,2.19,3.58,5.48,6.96,8.03,9.27,10.57,14.95,16.67,17.84,18.8,19.95,21.1,22.23,23.45,24.89,25.66,26.57,28.41,29.07,30.42,31.71,33.01,34.78,35.76,36.92,37.91,38.78,39.39]:[.14,1.11,1.97,3.36,4.94,6.97,7.82])
 add('post',k,a,i++,a<2||a>7.68&&a<8||a===18.8?1:0)}
 for(let k=2;k<4;k++){
 let i=0
 for(let t=.3+.43*(k-2);t<39.5;t+=1.49){
  if(t>17.3&&t<20.25||t>31.15&&t<33.47)continue
  add('post',k,t,i++)}
 for(let t of k===3?[17.63,18.22,18.57,19.19,19.64,31.87,32.84]:[17.56,18.64,19.62,31.53,31.92,32.36,32.83,33.18])add('post',k,t,i++,1)}
 for(let k=4;k<6;k++){
 let i=0
 for(let t of [15.78,16.31,27.51,33.74,34.42,35.06])add('post',k,t+(k-4)*.22,i++,1)}
 for(let k=0;k<8;k++){
 let i=0
 for(let t=.39+k*.18;t<39.49;t+=k<=3?1.57:2.14){
  if((k===4||k===6)&&t>=9.7&&t<15.45||t>5.41&&t<7.58||t>15.29&&t<17.67||t>33.49&&t<36.68||t>37.67)continue
  add('tank',k,t,i++)}
 for(let t of [5.67+[.17,-.14,.03,.4,.84,.98,1.19,1.26][k],15.49+[.5,.84,.69,.31,.05,.13,.66,.91][k],33.55+[.81,.58,.24,.99,.35,.48,.16,.69][k],34.83+[.91,.71,.5,.31,.2,.04,.56,.79][k],37.97+.16*(7-k)])add('tank',k,t,i++,1)
 if(k<4)for(let t of [6.76,16.98,36.01])add('tank',k,t+.12*k,i++,1)
 }
 let n=0
 for(let t of [15.46,15.65,15.88,16.35,16.54,16.73,17.02,17.21,17.41,17.78,18.01,18.27,18.68,19.06,19.36])add('heli',0,t,n++,1)
 for(let i=1;i<=3;i++)for(let j=0;j<4;j++)add('jet',i,[0,27.04,27.37,33.74][i]+.155*j,j,1)
 return each
}
export function choreograph(){
 const rng=seed(954),enemies=[],shots=[],events=[]
 // Keep the project's zombie motion and collapse frames. Each glow ring claims only overlapping actors.
 for(let i=0;i<1340;i++){
 let start=-19+i*.045+sin(i*.035)*.26
 let q=rng(),side=i%2?1:-1
 enemies.push({id:i,lane:0,start,phase:tau*rng(),r:1080+rng()*215,travel:15+6*rng(),shift:side*(68+rng()*460),amp:45*rng(),size:13+rng()*7,variant:floor(8*q),hit:Infinity})
 }
 enemies.sort((a,b)=>a.start-b.start)
 let live=[],cursor=0,active=[],beats=cues()
 const shoot=(source,k,t,x,y,dest,band,cost,span)=>{
 let e={source,k,t,x,y,dest,band,cost,span,landing:t+span}
 let [X,Y]=dest==='boar'?boar(e.landing):pos(dest,e.landing)
 if(dest==='boar'&&e.landing>=bounce)[X,Y]=weakSpot(12,e.landing,t,boar(e.landing),k)
 else if(dest==='boar'){X+=123*cos(e.t*8.6);Y+=83*sin(e.t*8.6)}
 e.X=X;e.Y=Y;shots.push(e);active.push(e)
 }
 let lanes=Array.from({length:12},()=>[]),marks=[]
 for(let f=-1140;f<2400;f++){
 let t=f/60
 while(cursor<enemies.length&&enemies[cursor].start<=t)live.push(enemies[cursor++])
 live=live.filter(e=>e.hit>t)
 for(let e of live)[e.x,e.y]=pos(e,t)
 for(let s of active)if(s.landing<=t&&!s.done){
 s.done=true
 for(let e of live){
 let dist=hypot(e.x-s.X,e.y-s.Y)
 if(e.pending&&s.target!==e&&s.dest!==e||e.hit<=t||dist>s.band+e.size)continue
 e.hit=t;events.push({t,kind:'save',id:e.id,x:e.x+1250,y:e.y+1450,e,source:s.source,distance:dist,range:s.band+e.size})}
 }
 active=active.filter(q=>!q.done)
 for(let e of live)if(e.x>=-24&&e.hit>t&&!e.contact&&!e.pending){
 e.contact=true;e.pending=true;shoot('rim',0,t,-8,e.y,e,48,0,.065)}
 if(f<0&&f%7===0){
 let options=live.filter(e=>e.x>-290-210*rng()&&e.hit>t&&!e.pending)
 if(options.length){
 let a=options[floor(options.length*rng())]
 a.pending=true
 let k=2+floor(5*rng())*2+(a.y>0?1:0),[x,y]=hero(k,t)
 shoot('guard',k,t,x-33,y,a,22,0,.15)}
 }
 // Staggered cartoon pulse loops. A volley keeps its on-screen aim point.
 if(f>=0)for(let k=0;k<12;k++){
  let cycle=[39,41,48,50,55,46,63,59,58,65,62,56][k]
  let beat=(f+[0,12,22,9,31,17,23,40,4,52,44,3][k])%cycle
  if(!armed(k,t)||beat%6||beat>(k<6?24:18))continue
  let [x,y]=hero(k,t),side=k%2?1:-1,aim=marks[k]
  let ttl=(k<2?9:12)/60
  const options=live.filter(e=>e.hit>t&&!e.pending&&e.x>-650&&Math.sign(e.y)===side&&abs(e.y-y)<210)
  let enemy=options[floor(rng()*options.length)]
  const attack=k<2||!enemy||k<4&&rng()<.6
  if(attack)enemy=null
  else enemy.pending=true
  aim={boss:attack}
  let [X,Y]=attack?boar(t+ttl):pos(enemy,t+ttl)
  if(aim.boss&&t+ttl>=bounce)[X,Y]=weakSpot(12,t+ttl,t,boar(t+ttl),k)
  else if(aim.boss){X+=76+31*cos(t*7+k);Y+=44*side+24*sin(t*10+k)}

  let sc=k<2?1.17:1
  let v=y+11*sc,angle=PI+atan2(v-Y,x-X)
  let tip=55*sc,ex=x+tip*cos(angle),ey=v+tip*sin(angle)
  let q={source:'guard',target:enemy,k,t,x:ex,y:ey,X,Y,angle,dest:aim.boss?'boar':'pulse',band:beat?2:9,cost:0,span:ttl,landing:t+ttl}
  lanes[k].push(q);shots.push(q);active.push(q)
 }
 for(let {source,k,n,lead} of beats.get(f)||[]){
  let [u,v,rot]=mount(source,k,t),jet=source==='jet',heli=source==='heli',post=source==='post',flying=jet||heli
  let wing=n%2?1:-1,cold=jet||post&&k>=4||source==='tank'&&(k===2||k===5)
  let flank=v<0?-1:1
  let span=jet?.43:heli?.4:post?(k>3?.72:k>=2?.51:.36):k>3?.61:.39
  let boss=jet||heli||post&&k<2&&(t<8||n%3===1)||source==='tank'&&(k<4||t>34.72&&t<36.4)||post&&k>3
  let [X,Y]=boar(t+span)
  if(boss&&t+span>=bounce)[X,Y]=weakSpot(12,t+span,t,boar(t+span),k)
  else X+=62*cos(7*t+k)+26;Y+=flank*(45+24*sin(5.4*t+k))
  let dest='boar'
  if(!boss){
   let px=(post&&k<=3?-447:-602)+sin(n*17+k)*87,py=flank*(256+91*sin(n*13.87+k))
   let choice=null,best=Infinity
   for(let e of live)if(e.hit>t&&e.x< -168&&e.x> -862&&Math.sign(e.y)===flank&&!e.pending){
    let delta=abs(e.x-px)+abs(e.y-py)
    if(delta<best){best=delta;choice=e}
   }
   if(choice&&best<225){dest=choice;choice.pending=true;[X,Y]=pos(choice,t+span)}else [X,Y]=boar(t+span)
  }
  let heading=PI+atan2(v-Y,u-X)
  let arm=post?(k<2?111:146):source==='tank'?radius[tanks[k][0]]:jet?54:36
  let lateral=jet?wing*72:heli?wing*76:post&&k>=2?wing*13:source==='tank'&&tanks[k][0]===1?wing*13:0
  let a=flying?rot:heading
  let x=u+arm*cos(a)-lateral*sin(a),y=v+arm*sin(a)+lateral*cos(a)
  let q={source,target:boss||dest==="boar"?null:dest,k,n,t,x,y,X,Y,heading,wing,lead,cold,span,landing:t+span,dest,band:boss?34:57,cost:1}
  shots.push(q);active.push(q)
 }
 }
 let batteries={}
 for(let q of shots)if(q.cost)(batteries[q.source+q.k]??=[]).push(q)
 let result={enemies,events,shots,lanes,batteries}
 if(events.some(h=>h.distance>h.range)||new Set(events.map(h=>h.id)).size!==events.length)throw Error('impact mismatch')
 return result
}

