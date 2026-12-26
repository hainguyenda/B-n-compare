// ===================== People on board: where they work, how they float and fly =====================
const STN={ // place: pod, x of the thing, kind, side it faces
 valve:['core',80,'valve',1],panel:['core',-80,'desk',-1],plant:['garden',58,'plants',1],plant2:['garden',-58,'plants',-1],scope:['lens',-54,'peri',-1],dial:['lens',56,'wheel',1],lever:['sun',58,'lever',1],desk:['sun',-58,'desk',-1],
 bench:['bots',58,'bench',1],crank:['bots',-56,'crank',-1],reel:['rope',56,'crank',1],brake:['rope',-58,'lever',-1],stove:['mess',56,'stove',1],prep:['mess',-58,'bench',-1],pump:['tank',56,'valve',1],flood:['tank',-56,'wheel',-1],door:['lock',44,'lever',1]}
const stAt=k=>{const s=STN[k],p=pod(s[0]);return[p[0]+s[1],p[1]+(FL[s[0]]??48)-1]}
const stBall=k=>{const a=stAt(k);return[a[0]-31*STN[k][3],a[1]]}
const THING={
 valve(){box(-4,-24,8,24,'#fff6ea',K,2.6,3);const a=.7*sin(T*2);push(-2,-30,a);dot(0,0,13,null,K,8);dot(0,0,13,null,'#38ccc0',4.4);for(let i=0;i<3;i++){const q=i*TAU/3;line(0,0,12*cos(q),12*sin(q),K,5);line(0,0,12*cos(q),12*sin(q),'#38ccc0',2.4)}dot(0,0,4,'#ffc93a',K,1.8);pop()},
 desk(){poly([-16,-20,18,-24,18,0,-12,0],'#fff6ea',K,2.8);poly([-13,-20,15,-23.4,15,-14,-12,-11],'#2a2460',K,1.8);for(let i=0;i<4;i++)dot(-7+i*6,-17-i*.7,1.9,['#5affa0','#ffd24a','#ff6a5a','#5ac8f0'][(i+floor(T*2))%4]);line(12,-24,12,-40,K,4);dot(12,-43,6,'#5affa0',K,2.4)},
 plants(){box(-10,-12,22,12,'#fff6ea',K,2.6,4);for(let i=0;i<3;i++){const a=-PI/2+(i-1)*.55+.05*sin(T*2+i);curve([1,-12,1+12*cos(a),-12+14*sin(a),1+20*cos(a),-12+24*sin(a)],K,6);curve([1,-12,1+12*cos(a),-12+14*sin(a),1+20*cos(a),-12+24*sin(a)],'#5ad85a',3.4)}dot(-6,-33,4,'#ff5a6a',K,1.6);dot(10,-36,4,'#ffd24a',K,1.6)},
 peri(){box(-5,-62,12,62,'#fff6ea',K,2.8,4);box(-8,-40,18,18,'#b684ff',K,2.6,5);line(-9,-31,-14,-27,K,5);line(7,-29,14,-25,K,5);dot(1,-31,4.6,'#2a1a5a',K,2)},
 wheel(){box(-3,-22,7,22,'#fff6ea',K,2.6,3);const a=.45*sin(T*1.3);push(0,-27,a);dot(0,0,13,'#7ae0ff55',K,7);dot(0,0,13,null,'#ffc93a',3.6);for(let i=0;i<4;i++){const q=i*PI/2;line(0,0,13*cos(q),13*sin(q),K,4)}dot(0,0,4,'#ff72a4',K,1.8);pop()},
 lever(){box(-12,-7,28,8,'#3a2f6a',K,2.6,3);const a=.02+.28*sin(T*1.7)+(PST.lever??0);line(2,-6,2+30*sin(a),-6-30*cos(a),K,7);line(2,-6,2+30*sin(a),-6-30*cos(a),'#fff6ea',3.6);dot(2+30*sin(a),-6-30*cos(a),6,'#ff5a4a',K,2.4)},
 crank(){box(-6,-32,24,32,'#fff6ea',K,2.6,6);dot(4,-25,9,'#ff9a3a',K,2.4);line(4,-25,4+8*cos(T*6),-25+8*sin(T*6),K,5);dot(4+8*cos(T*6),-25+8*sin(T*6),3.6,'#ffc93a',K,1.8)},
 stove(){box(-14,-22,28,22,'#fff6ea',K,2.6,6);dot(0,-11,6,'#ff7a3a',K,2);lite(0,-11,18,'#ff7a3a',.7);blob([-13,-22,-15,-36,-11,-39,9,-39,13,-36,11,-22],'#ff72a4',K,2.6,.4);puff(0,-48-6*sin(T*3),17,1,.4)},
 bench(){box(-15,-20,32,5,'#fff6ea',K,2.6,2);line(-10,-15,-10,0,K,4);line(12,-15,12,0,K,4);dot(8,-25,6,'#38ccc0',K,2.2);dot(8,-25,2.4,'#1a1440');box(-8,-24,8,4,'#ffc93a',K,1.6,1)}}
Object.assign(HOLD,{pack:(sd)=>[[14,-29+1.5*sin(T*7+sd)],[-14,-29+1.5*sin(T*7+sd)]],bub:()=>[[16,-27],[-16,-27]],weld:()=>[[26,2],[22,12]],fly:(sd)=>[[24+3*sin(T*7+sd),-9],[-21,6+5*sin(T*7+sd)]],tow:(sd)=>[[-25,3+1.5*sin(T*6+sd)],[-29,-6]],hang:()=>[[6,-31],[-3,-32]],reachout:(sd)=>[[31,-12+2*sin(T*8+sd)],[27,4]],hug:()=>[[17,-5],[15,8]],sleep:()=>[[16,9],[-14,12]],swim:(sd)=>[[25*cos(T*2+sd),-6+14*sin(T*2+sd)],[-23,7+8*sin(T*2+sd)]],drink:()=>[[21,-2],[19,8]],tablet:()=>[[21,3],[15,11]]})
function held(a,sd){
 if(['hammer','wrench','phone','tea','lantern','tray'].includes(a)){push(8,0);tool(a,undefined,sd);pop()}
 else if(a==='drum'){push(28,8);box(-10,-9,20,17,'#ff72a4',K,2.4,6);dot(0,-9,10,'#fff6ea',K,2,3.2);pop();for(const [i,x] of [[0,24],[1,34]])line(x-2,-18-8*abs(sin(T*9+sd+i*1.5)),x+2,2,K,3)}
 else if(a==='pack'){box(-15,-51,30,21,vert(-51,21,'#fff6ea','#cdb8cc'),K,2.8,6);box(-15,-43,30,5,'#ff7a5a',K,1.6);dot(0,-40.5,4.4,'#7af8ff',K,1.8)}
 else if(a==='bub')bubbleBall(0,-45,17,{sd})
 else if(a==='weld'){line(22,8,34,-4,K,7);line(22,8,34,-4,'#ffc93a',3.6);if(sin(T*31+sd)>-.3){for(let i=0;i<4;i++){const q=rand(F+i*7+sd),b=-2.2+2.2*rand(F*3+i);line(36,-6,36+22*q*cos(b),-6+22*q*sin(b),'#aaffff',2)}lite(36,-6,34,'#7af8ff',.9)}}
 else if(a==='sleep'){const q=(T*.5+sd*.3)%1;push(14+10*q,-22-16*q,0,.6+.5*q);alpha(1-q);label('z',0,0,16,'#fff',K,4);pop()}
 else if(a==='tablet'){push(23,5,.3);box(-8,-10,16,19,'#1a1440',K,2,3);box(-5,-7,10,12,'#5affa0',null,0,1);pop()}
 else if(a==='drink'){push(25,1,-.4);box(-5,-10,10,15,'#fff6ea',K,2,4);line(0,-10,-5,-18,'#ff72a4',2.4);pop()}
 else if(a==='flag')tool('flag')
}
// where both hands want to be, relative to the middle of the ball, in px
function reach(p,d,k,sd,cx,cy){
 if(p.st){const s=STN[p.st],g=PLACE[s[2]](),[sx,sy]=stAt(p.st);return g.map(([x,y])=>[sx+x*s[3]-cx,sy+y-cy])}
 if(p.hands){return p.hands(T).map(([x,y])=>{const u=x-cx,v=y-cy,l=hypot(u,v),m=39*k;return l>m?[u*m/l,v*m/l]:[u,v]})}
 const go=p.k==='run'||p.k==='fly',carry=['pack','bub','tray','tea','lantern','tow','reachout','hang'].includes(p.act)
 if(p.k==='run'&&!carry){const q=sin(T*15+sd*1.7);return[[(20+3*q)*d*k,(8-7*q)*k],[(-20+3*q)*d*k,(8+7*q)*k]]}
 const h=p.k==='fly'&&!carry?HOLD.fly(sd):p.act&&HOLD[p.act]?HOLD[p.act](sd):p.mood===1&&!p.act?HOLD.scared(sd):IDLE(sd);return h.map(([x,y])=>[x*d*k,y*k])
}
const turnAll=(q,d)=>q&&{...q,d,prev:turnAll(q.prev,d)}
function crewBall(n,p,o={}){
 const sd=ALL.indexOf(n),r=o.r??21,k=r/19,run=p.k==='run'?1:0,act=p.act,d=o.d??p.d,m=o.mood??p.mood??0
 let air=p.air||0;if(act==='cheer')air+=(ZERO?6:16)*abs(sin(T*6+sd));if(act==='wave')air+=5*abs(sin(T*8+sd))
 const step=T*15+sd*1.7,hop=(abs(sin(step))*7*run+air)*k,sq=run*(.16*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.016*sin(T*3.6+sd*2),cx=p.x,cy=p.y-r*(1-sq)-hop
 const u=p.t0===undefined?1:E(p.t0,p.t0+.3,T),H=handsAt(o.d?turnAll(p,d):p,k,r,sd,cx,cy)
 const tilt=(o.tilt??0)+(p.tilt||0)+(act==='pull'?-.3*d+.08*sin(T*6+sd):act==='push'?.2*d:act==='tow'?.3*d:act==='sleep'?.16*sin(T+sd):act==='brace'?.1*sin(T*20+sd):0)
 const hard=['hammer','weld','wrench'].includes(act)||p.st&&['crank','valve','bench'].includes(STN[p.st][2]),suit=o.suit??p.suit,g=suit?0:o.gear??(HATS[n]??(hard?'hard':act==='tray'||p.st&&STN[p.st][2]==='stove'?'chef':0))
 if(suit){push(cx,cy,tilt,k);box(-d*24-9,-13,18,27,'#fff6ea',K,3,6);box(-d*24-9,-3,18,5,'#ff7a5a',K,1.6);pop();if(p.k==='fly'||suit===2)for(let i=0;i<3;i++){const q=(T*3+i/3+sd*.1)%1;puff(cx-d*(26+30*q)*k,cy+(16+26*q)*k,(9+17*q)*k,i,.45*(1-q))}}
 const A=[0,1].map(i=>arm(n,i,cx,cy,k,[cx+H[i][0],cy+H[i][1]],[.35*clamp(H[i][0]/12,-1,1),1]))
 ball(n,p.x,p.y,r,d,{run,gear:g,mood:act==='cheer'?3:act==='sleep'?3:m,air,tilt,ns:ZERO||suit||p.ns||p.k==='fly'})
 if(suit){push(cx,cy,0,k);dot(0,0,26.5,'#bfeaff2e',K,2.6);dot(0,0,24.6,null,'#ffffff88',1.6);curve([-15,-14,-7,-20,3,-21],'#ffffffdd',3.6);dot(13,13,2.6,'#ffffff99');pop()}
 if(act&&u>.35){push(cx,cy,tilt*.6,k*d,k);held(act,sd);pop()}
 A.forEach((e,i)=>hand(e[2],e[3],e.a,k))
 return A}
// ---------- Places and ways ----------
let ZERO=1 // 1: nothing holds you down
const podOf=q=>typeof q==='string'?STN[q][0]:typeof q==='function'||q[0]==='x'?null:q[0]
const pos0=(q,t=T)=>typeof q==='string'?stBall(q):typeof q==='function'?q(t):q[0]==='x'?[q[1],q[2]]:(()=>{const p=pod(q[0]);return[p[0]+(q[1]||0),p[1]+(FL[q[0]]??48)-1-(q[2]||0)]})()
const placeAt=(n,q,t=T)=>{const p=pos0(q,t);if(ZERO&&typeof q!=='string'&&typeof q!=='function'){const s=ALL.indexOf(n);return[p[0]+4*sin(t*.8+s),p[1]-13+7*sin(t*1.1+s*2)]}return p}
const mid=k=>()=>{const p=pod(k);return[p[0],p[1]+20]},hubP=()=>[0,22],doorOut=()=>[LX-120,20],lockIn=()=>[LX,22],neckIn=()=>[-96,22]
const inward=k=>k==='core'?[hubP]:k==='lock'?[lockIn,neckIn]:[mid(k),hubP]
function way(a,b,o){const A=podOf(a),B=podOf(b);if(o?.direct||A===B)return[];const out=A?inward(A):[doorOut,lockIn,neckIn],inn=B?inward(B).slice().reverse():[neckIn,lockIn,doorOut];const w=[...out,...inn];return w.filter((f,i)=>f!==w[i-1])}
const plen=(P)=>{let s=0;for(let i=1;i<P.length;i++)s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
const VR=190,VF=330
// the job everybody comes home to
const HOMEJ={ca:['valve','valve'],in:['plant'],eg:[['garden',-2,58],'bub'],gb:['scope'],fr:['dial'],de:['lever'],jp:['desk'],us:['bench'],pl:['crank'],it:['stove'],mx:['reel'],kr:['prep'],se:['brake'],br:[['core',0],'drum'],vn:['plant2'],ph:[['bunk',-46,34],'sleep'],au:[['bunk',30,0],'hammer'],ng:['pump'],sa:[['sun',0,60],'tablet'],co:[['bots',0,8],'weld'],ar:[['lens',0,-2],'wrench'],th:[['mess',0,62],'tray'],id:['flood'],za:[['bunk',-24,0],'tea'],tr:['panel']}
const EARLY={it:[['core',30],'tray'],us:['bench'],mx:['reel'],kr:['prep'],se:['brake'],tr:['panel']},LATE={mx:[['bots',0,60],'tablet'],se:[['mess',4,0],'tea'],ng:[['garden',2,2],'pack'],id:[['core',26,58],'tablet']}
const homeOf=(n,lv)=>{const h=lv.L>13&&LATE[n]?LATE[n]:lv.L<7&&EARLY[n]?EARLY[n]:HOMEJ[n],k=podOf(h[0]);return PODS[k]&&lv.L>=PODS[k][0]&&lv.L<=(PODS[k][1]??99)&&!(lv.away||[]).includes(k)?h:[['core',(ALL.indexOf(n)%5-2)*22,50],'tablet']}
const SPARE=['wave','wrench','tea','tablet','hammer','drink','cheer','phone']
function track(n,lv){ // -> [{t0,t1,a,b,via,k,act,mood,st,d,o}]
 const o=[],sc=lv.crew?.[n],sd=ALL.indexOf(n);let t=-6,at
 const stay=(t1,act,mood,d,op)=>{if(t1>t)o.push({t0:t,t1,a:at,b:at,k:'act',act,mood,st:typeof at==='string'?at:0,d,o:op});t=max(t,t1)}
 const go=(to,act,mood,op)=>{const q0=T;T=max(0,t);const via=way(at,to,op),P=[placeAt(n,at),...via.map(f=>f()),placeAt(n,to)],same=podOf(at)&&podOf(at)===podOf(to),k=same&&!lv.zero?'run':'fly',D=plen(P);T=q0;const dt=op?.dt??D/(op?.v??(k==='run'?VR:VF));if(dt>.04)o.push({t0:t,t1:t+dt,a:at,b:to,via,k,act,mood,o:op,fast:op?.v>500});t+=max(dt,.001);at=to}
 if(sc){at=sc[0][1];t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){const p=sc[i-1];stay(q[0],p[2],p[3],p[4],p[5]);if(q[5]?.jump){at=q[1]}else go(q[1],q[5]?.carry??(['pack','bub','tray','tow'].includes(q[2])?q[2]:0),q[3],q[5])}}const l=sc.at(-1);stay(1e4,l[2],l[3],l[4],l[5]);return o}
 const h=homeOf(n,lv);at=h[0];const st=typeof at==='string',main=h[1]&&!st?h[1]:0;t=-4-5*rand(sd*3+lv.L);let i=floor(4*rand(sd+lv.L*7))
 while(t<lv.dur+3){const w=5+5*rand(sd*9+i*5+lv.L);stay(t+w,st?0:main,0,sd%2?1:-1);if(i%4===3&&!lv.calm&&podOf(at)!=='core'){const back=at;go(['core',(sd%3-1)*26,14+(sd%2)*30],0,0);stay(t+.7,'pack',3,1);go(back,'pack',0)}else if(!st&&i%2){stay(t+2.6+rand(sd+i),SPARE[(sd+i)%SPARE.length],3,i%4?1:-1)}i++}
 return o}
function segI(q,t){let i=0;while(i<q.length-1&&q[i+1].t0<=t)i++;return i}
function legAt(n,s,t){const P=[placeAt(n,s.a,t),...(s.via||[]).map(f=>f()),placeAt(n,s.b,t)];const D=plen(P),u=sat((t-s.t0)/max(.001,s.t1-s.t0));let z=D*(s.fast?u:E(0,1,u)*.35+u*.65);for(let i=1;i<P.length;i++){const l=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(z<=l||i===P.length-1){const q=l?min(1,z/l):1;return[mix(P[i-1][0],P[i][0],q),mix(P[i-1][1],P[i][1],q),P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]]}z-=l}return[...P[0],0,0]}
function faceOf(n,q,i,t){const s=q[i];if(s.st)return STN[s.st][3];if(s.k!=='act'){if(s.dir===undefined){const q0=T,m=s.t0+.5*(s.t1-s.t0),p=placeAt(n,s.b,s.t1),a=placeAt(n,s.a,s.t0);T=q0;s.dir=abs(p[0]-a[0])>24?(p[0]<a[0]?-1:1):typeof s.b==='string'?STN[s.b][3]:i>0?faceOf(n,q,i-1,s.t0-.01):1}return s.dir}if(s.d)return s.d;return i>0?faceOf(n,q,i-1,q[i-1].t1-.01):1}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;const i=segI(q,t),s=q[i],sd=ALL.indexOf(n);let x,y,dy=0;if(s.k==='act')[x,y]=placeAt(n,s.a,t);else{const g=legAt(n,s,t);x=g[0];y=g[1];dy=abs(g[3])>abs(g[2])?sign(g[3]):0}
 const out=s.k!=='act'?(x<LX-60&&(!podOf(s.a)||!podOf(s.b))):!podOf(s.a),so=s.o?.suit,z=ZERO||s.k==='fly'
 const m={x,y,k:s.k,act:s.act,mood:s.mood,st:s.st,d:faceOf(n,q,i,t),t0:s.t0,suit:so??(out?1:0),tilt:(s.o?.tilt??0)+(z&&s.k==='act'&&!s.st?.1*sin(t*.7+sd):0),hands:s.o?.hands,ns:s.a&&(s.a[2]>4)};let v=m
 for(let j=i-1;j>=0&&j>=i-5;j--){const p=q[j];v.prev={k:p.k,act:p.act,mood:p.mood,st:p.st,d:faceOf(n,q,j,p.t1-.01),t0:p.t0,hands:p.o?.hands};v=v.prev}return m}
const sign=v=>v<0?-1:1
