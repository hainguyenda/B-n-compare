// ===================== What a crowd of zombies wants =====================
// Nobody stands and waves any more. A squad has a wall in front of it (the tower, a truck, a boss, the dome, a row of balls) and works on it:
// heave (hands on the wall, or on the back of the one in front) · charge (back off, run, crash into it, bounce, sit, get up) ·
// leap (jump to the ledge, peep, hop down again) · stack (one climbs on the shoulders of another). Each one starts and ends with the hands on the wall.
// OLD: the hook keeps the pictures it was approved with, so it plays the levels as they were
let OLD=0
const HANDX=41,GAPX=62 // middle of a zombie to the wall · to the back of the one in front
const PH_LEN={hack:3.2,heave:2.9,charge:3.3,leap:3.1,stack:3.7}
function squad(lv,o){ // o: {s, W:t=>edge of the wall (as |x| from o.c), kinds, sd, H:t=>height of the ledge or 0, c: middle}
 const q={s:o.s,f:o.f,plan:[],c:o.c||0},N=Math.ceil((lv.dur+14)*20);q.tab=new Float32Array(N+2);q.tH=new Float32Array(N+2);for(let i=0;i<N+2;i++){const t=i/20-10;applyState(lv,clamp(t,0,lv.dur));q.tab[i]=o.W?(typeof o.W==='function'?o.W(clamp(t,0,lv.dur)):o.W):gateX(o.f);q.tH[i]=o.H||0}
 q.H=t=>q.tH[clamp(floor((t+10)*20),0,N)]
 q.W=t=>{const u=clamp((t+10)*20,0,N),i=floor(u);return mix(q.tab[i],q.tab[i+1],u-i)};q.V=t=>(q.W(t+.05)-q.W(t-.05))/.1
 const mv=new Float32Array(N+2),sm=new Float32Array(N+2);for(let i=1;i<=N;i++)mv[i]=abs(q.tab[i+1]-q.tab[i-1])*10>55?1:0;for(let i=0;i<N+2;i++){let a=0;for(let k=-5;k<=5;k++)a=max(a,mv[clamp(i+k,0,N)]);sm[i]=a}for(let i=0;i<N+2;i++){let a=0;for(let k=-7;k<=7;k++)a+=sm[clamp(i+k,0,N+1)];mv[i]=a/15}q.M=t=>{const u=clamp((t+10)*20,0,N),i=floor(u);return mix(mv[i],mv[i+1],u-i)} // 0 the wall stands · 1 it moves
 const K=o.kinds||(o.f!=='top'?['hack','charge','heave','hack','charge','heave']:0)||['hack','charge','heave','hack','stack','charge','heave'];let t=-10+3*rand(o.sd*5+1),i=floor(rand(o.sd*3+2)*K.length);while(t<lv.dur+3){const k=K[i%K.length],D=PH_LEN[k]*(.92+.2*rand(o.sd+i*7));q.plan.push({t,D,k});t+=D;i++}
 return q}
const phaseAt=(q,t)=>{let i=0;while(i<q.plan.length-1&&q.plan[i+1].t<=t)i++;return q.plan[i]}
const BACKOFF=(j,p)=>104+34*rand(p.t*3+1) // the whole file backs off together, so nobody runs through anybody
const crashT=j=>1.5+.07*min(j,4)
function working(z,t){ // -> state with the hands on the wall
 const Q=z.sq,s=Q.s,j=z.j,p=phaseAt(Q,t),u=(t-p.t)*PH_LEN[p.k]/p.D,W=Q.W(t),m=Q.M(t),X0=W+HANDX+j*GAPX,in_=-s
 let dx=0,y=z.lane,pose='push',a=in_*(.13+.05*sin(t*6.9+j*.8)),d=in_,ph=t*1.15+j*.21,sq=1,dz=0
 const heave=()=>{const w=sin(u*7.2-j*.55);dx=-5*max(0,w)+7*max(0,-w);a=in_*(.16+.1*w)}
 if(p.k==='heave'||p.k==='hack'&&z.k===2)heave()
 else if(p.k==='hack'){pose='hack';a=0;ph=u*1.25+j*.17;dx=-3}
 else if(p.k==='charge'){const B=BACKOFF(j,p),c=crashT(j)
  if(u<.16){dx=0;pose='stand2';a=0}
  else if(u<.86){const w=E(.16,.86,u);dx=B*w;pose='run';d=s;a=s*.06;ph=t*2.1+j*.2}
  else if(u<1.08){dx=B+10*sin(sat((u-.86)/.22)*PI);pose='ready';d=in_;a=s*.12;sq=.9}
  else if(u<c){const w=(u-1.08)/(c-1.08);dx=B*(1-w**1.55);pose='run';a=in_*.24;ph=t*3.1+j*.2}
  else{const q=u-c,R=30+13*min(j,3),f=j%2===0; // the crash: flat against it, thrown back, down on the seat (every other one only staggers)
   if(q<.07){dx=-6;sq=1.24;pose='push';a=0}
   else if(q<.45){const w=(q-.07)/.38;dx=R*(1-(1-w)**2);y=z.lane-(f?26:12)*sin(w*PI);pose=f?'fall':'hurt';a=s*(f?.5:.22)*sin(w*PI*.8);dz=q>.2}
   else if(f&&q<1.12){dx=R;pose='sit';sq=q<.57?1-.26*sin((q-.45)/.12*PI):1;a=.05*sin(q*16);dz=1}
   else if(!f&&q<.8){dx=R;pose='hurt';a=s*.12*sin(q*15);dz=1}
   else{const w=E(f?1.12:.8,3.28-c,q);dx=R*(1-w);pose=w<1?'run':'push';a=in_*.1*w;ph=t*1.9+j*.2;d=in_}}}
 else if(p.k==='leap'){const H=Q.H(p.t+.3),can=H>120&&H<230&&j<2,g=GOAL[z.k][0];
  if(!can||z.k===3)heave()
  else{const t0=.55*j,w=u-t0,yh=-H+g,xh=12-HANDX-j*GAPX; // feet hang below the ledge, both hands on it
   if(w<0||w>2.45)heave();else if(w<.34){pose='ready';sq=1-.16*sin(w/.34*PI*.5);dx=14*sin(w/.34*PI);a=0}
   else if(w<.72){const e=(w-.34)/.38;dx=xh*e;y=mix(z.lane,yh,1-(1-e)**2);pose='climb';a=0;ph=e*.5}
   else if(w<1.75){const e=w-.72,up=26*sin(sat(e/1.03)*PI);dx=xh;y=yh-up;pose=up>14?'climb':'grab';a=.05*sin(e*9);ph=e*1.1}
   else{const e=(w-1.75)/.42;if(e<1){dx=xh*(1-e);y=mix(yh,z.lane,e*e);pose='hop';a=0}else{pose='ready';sq=1-.2*sin(sat((w-2.17)/.28)*PI);a=0;dx=0}}}}
 else if(p.k==='stack'){ // the second one climbs on the shoulders of the first and slaps at the ledge
  if(j===1&&Q.n>1){const w=u-.25,xs=-GAPX+4,ys=-74;if(w<0)heave();else if(w<.3){pose='ready';sq=1-.14*sin(w/.3*PI)}else if(w<.74){const e=(w-.3)/.44;dx=xs*e;y=z.lane+ys*e-46*sin(e*PI);pose='hop'}
   else if(w<2.7){const e=w-.74;dx=xs+5*sin(e*5.5);y=z.lane+ys+2*sin(e*13);pose='climb';a=.09*sin(e*5.5+.6);ph=e*1.5}else{const e=(w-2.7)/.42;if(e<1){dx=xs*(1-e);y=z.lane+ys*(1-e)-30*sin(e*PI);pose='hop'}else heave()}}
  else if(j===0){pose='push';const on=u>.99&&u<2.95;a=in_*.1+(on?.06*sin(u*5.5):0);sq=on?.93+.02*sin(u*13):1;dx=on?3*sin(u*5.5):0}
  else heave()}
 if(m>.02){ // the wall itself runs: after it, or shoved back by it
  const v=Q.V(t);dx*=1-m;y=mix(y,z.lane,m);if(m>.5){sq=1;dz=0;d=in_;if(v>20){pose='push';a=in_*.28;ph=t*2.6+j*.2;return{x:Q.c+s*(X0+dx),y,pose,a,d,ph,sq,dz,skid:v>60}}pose='run';a=in_*.1;ph=t*2.4+j*.17}}
 return{x:Q.c+s*(X0+dx),y,pose,a,d,ph,sq,dz}}
// one of them leaves the wall to go for a ball that is down in the street
function errand(z,t){const e=z.err;if(!e)return null;const t0=e.t-e.go,t1=e.t+1.25,t2=t1+e.home;if(t<t0&&!e.first||t>t2)return null
 if(e.first&&t<e.t-.28)return{x:e.x+e.s*(40+245*(e.t-.28-t)),y:e.y,pose:'run',a:-e.s*.08,d:-e.s,ph:t*2.7}
 if(t<e.t-.28){const b=working(z,t0),w=(t-t0)/(e.go-.28),X=e.x+e.s*40;return{x:mix(b.x,X,w),y:mix(b.y,e.y,E(0,.6,w)),pose:'run',a:0,d:X>b.x?1:-1,ph:t*2.7}}
 if(t<t1)return swipe(e.x+e.s*40,e.x,e.y,-e.s,t-e.t,t)
 const b=working(z,t2),w=(t-t1)/e.home,X=e.x;return{x:mix(X,b.x,w),y:mix(e.y,b.y,w),pose:'run',a:0,d:b.x>X?1:-1,ph:t*2.4}}
// a big slap: q seconds from the touch. xa: where he winds up, xb: where he stands when it lands
function swipe(xa,xb,y,d,q,t){if(q<0){const w=E(-.28,0,q);return{x:mix(xa,xb,w),y,pose:'swing',a:d*(-.16+.36*w),d,ph:.02+.48*sat((q+.28)/.28)**1.4}}
 if(q<.3)return{x:xb+d*8*E(0,.12,q),y,pose:'swing',a:d*.2*(1-q/.3),d,ph:.5+.45*q/.3};return{x:xb+d*8,y:y-7*abs(sin((q-.3)*9)),pose:'laugh',a:-d*.08,d,ph:q*1.8}}
// ---------- a ball gets a real knock: thrown, it bounces and rolls fast, lies dizzy, shakes itself and comes back ----------
// k: {n, t, s: way it flies, D: how far, h: first bounce, dur, wall: distance to something hard on the way, help: who pulls it back}
const TFLY=.74
function knock(k,t){const q=t-k.t;if(q<-1e-6||q>k.dur+1e-6)return null;const back=k.dur-(k.ret??.55),f=q=>{const u=sat(q/TFLY);return 1-(1-u)**2.3}
 const P=d=>k.wall&&d>k.wall?k.wall-(d-k.wall)*.55:d,D1=k.D1=P(k.D),turns=max(1,round(k.D/27/TAU*1.25));let x,y=0,rot=0,ph
 if(q<TFLY){const u=q/TFLY,g=f(q);x=P(k.D*g);y=u<.46?-k.h*sin(u/.46*PI)+(k.up||0)*(1-u/.46):u<.76?-.42*k.h*sin((u-.46)/.3*PI):-.14*k.h*sin((u-.76)/.24*PI);rot=k.s*TAU*turns*g;ph='roll'}
 else if(q<back){x=D1;ph='dizzy'}else{const w=E(back,k.dur,q);x=k.stay?D1:D1*(1-w);y=-16*abs(sin(w*PI*2))*(k.help?.4:1);ph='back'}
 const v=(P(k.D*f(q+.01))-P(k.D*f(q-.01)))/.02,b=min(abs(q-.46*TFLY),abs(q-.76*TFLY),k.wall?abs(q-(k.tw??=(()=>{for(let i=0;i<60;i++)if(k.D*f(i/60*TFLY)>=k.wall)return i/60*TFLY;return 9})())):9)
 return{dx:k.s*(k.stay?x-D1:x),dy:y,rot,ph,q,v:k.s*v,flat:q<TFLY?E(.07,0,b)*.24:0,k}}
const knockOf=(n,t)=>{for(const k of S.knocks||[])if(k.n===n&&t>=k.t&&t<=k.t+k.dur)return k;return null}
function rolling(n,p,r){ // the ball while it tumbles: speed lines, a trail and the hands tucked in
 const K0=p.kn,k=r/19,cx=p.x,cy=p.y-r,sp=sat(abs(K0.v)/520),dir=sign(K0.v||1);if(p.y0!==undefined)dot(cx,p.y0+1,r*(1-min(.4,-K0.dy/260)),'#0f0a2e66',null,0,r*.2)
 if(sp>.12){push();for(let i=3;i>0;i--){alpha(.13*sp*(4-i)/3);dot(cx-dir*i*20*sp,cy+(i%2?2:-2),r*.94,'#ffffff')}alpha(.85*sp);for(const [u,l] of [[-17,60],[-3,92],[12,70]])line(cx-dir*(r+10),cy+u,cx-dir*(r+10+l*sp),cy+u,'#ffffff',5);pop()}
 push(cx,cy+r*K0.flat,0,1+K0.flat,1-K0.flat);c.rotate(K0.rot);ball(n,0,r,r,p.d,{ns:1,mood:1,gear:'@'+n});for(const [u,v] of [[13,13],[-13,13]])hand(u*k,v*k,0,k);pop()}
// what a knock leaves in the picture: the flash of the touch, dust where it bounces, stars over the dizzy one, the toy it dropped
function drawKnocks(){for(const k of S.knocks||[]){const q=T-k.t;if(q<-.02||q>k.dur)continue;const [x,y]=k.at;if(q<.8)bam(q,x-k.s*22,y-34,1.25)
  const yb=y-(k.up||0),D=[[.46*TFLY,.72],[.76*TFLY,.94]];if(k.wall&&k.tw<9)D.push([k.tw,-1]);for(const [tb,g] of D){const w=q-tb;if(w<0||w>.42)continue;if(g<0){bam(w,x+k.s*(k.wall+24),y-40,.8);continue}const X=x+knock(k,k.t+tb).dx+(k.stay?k.s*k.D1:0);for(let i=0;i<3;i++)puff(X+(i-1)*22*(1+w*2),yb-5,26*(1+w*2),i,.55*(1-w/.42))}
  if(k.w&&q<k.dur){push(k.px??x,y-9,k.s*.12);if(q<.3)c.translate(-k.s*20*q/.3,-70*sin(q/.3*PI)),c.rotate(q*14);if(k.w==='lid')c.rotate(1.5),shield(k.n,.9);else c.translate(-26,0),WPN[k.w]?.f();pop()}
  if(q>TFLY*.8&&q<k.dur-.3){const w=where(k.n);if(w)birds(w.x,w.y-74,1.1)}}}
// ---------- the crash of a charge: dust, a small flash ----------
function crashes(Z,lv){const o=[];for(const z of Z){if(z.way!=='raid')continue;for(const p of z.sq.plan){if(p.k!=='charge')continue;const t=p.t+crashT(z.j)*p.D/PH_LEN.charge;if(t<max(0,z.ta+.3)||t>min(z.tk,lv.dur)||z.err&&t>z.err.t-z.err.go&&t<z.err.t+1.25+z.err.home)continue;if(z.sq.M(t)>.1)continue;o.push([t,z.sq.c+z.sq.s*(z.sq.W(t)+z.j*GAPX),z.lane-52,z.j,z.sq.f,z.sq.s])}}return o.sort((a,b)=>a[0]-b[0])}
function drawTouch(){for(const [t,x,y,j] of S.touch||[]){const q=T-t;if(q<0||q>.6)continue;bam(q,x,y,j?.42:.62);for(let i=0;i<2;i++)puff(x+(i?16:-10),y+50,22*(1+q*2),i,.5*(1-q/.6))}}
// ---------- other things to do ----------
const tri=u=>{u=((u%2)+2)%2;return u<1?u:2-u}
// after the raid: another thing to do, from a moment on. z.next=[[t,act,x,{g}]]
function later(z,t){let i=z.next.length-1;while(i>=0&&t<z.next[i][0])i--;if(i<0)return null;const at=k=>{const [,act,x,g]=z.next[k],q={...z,x1:x,g:{n:z.n1,...g},i:z.i1};return u=>ACTS[act](q,u)}
 const [t0]=z.next[i],to=at(i),from=i?at(i-1)(t0):errand(z,t0)||working(z,t0),D=abs(to(t0).x-from.x),dt=max(.5,D/250),w=(t-t0)/dt;if(w>=1)return to(t);const e=to(t0+dt);return{x:mix(from.x,e.x,w),y:mix(from.y,e.y,w),pose:'run',a:0,d:e.x>from.x?1:-1,ph:t*2.4+z.sd*.1}}
const ACTS={
 // walks round something, stops, bends towards it, has a sniff
 prowl(z,t){const P=5.4+1.6*rand(z.sd+3),u=((t/P+rand(z.sd))%1+1)%1,A=(z.g.amp??95),k=u<.36?E(0,.36,u):u<.5?1:u<.86?1-E(.5,.86,u):0,mv=u<.36||u>=.5&&u<.86;const o=k*A*(z.sd%2?1:-1),d=u<.36?(z.sd%2?1:-1):u<.5?(z.x1>(z.g.mid??0)?-1:1):u<.86?(z.sd%2?-1:1):(z.x1>(z.g.mid??0)?-1:1);return{x:z.x1+o,y:z.lane,pose:mv?'run':'look',a:mv?0:d*.1*sin(t*2.2+z.sd),d,ph:mv?t*1.7:t*.7+z.sd}},
 // really dances: travels, turns, jumps on the beat, the arms change with the step
 disco(z,t){const B=t*1.95,b=floor(B),f=B-b,m=(floor(b/4)+z.sd)%3,A=z.g.amp??46,o=A*(tri(B/4+rand(z.sd))-.5)*2,d=tri(B/4+rand(z.sd)+.001)>=tri(B/4+rand(z.sd))?1:-1;return{x:z.x1+o,y:z.lane-(m===1?20:9)*abs(sin(f*PI)),pose:m===0?'march':m===1?'cheer2':'twist',a:.12*sin(B*PI),d:m===2&&b%2?-d:d,ph:B*.5}},
 // follows a line of friends, both hands on the shoulders in front
 march(z,t){const g=z.g,V=70,A=g.amp??190,P=2*A/V,u=t/P+(g.ph??0),x=(g.mid??(g.x[0]+g.x[1])/2)+(tri(u-z.i*GAPX*1.04/V/P*0)-.5)*2*A,d=tri(u+.002)>tri(u)?1:-1,H=t>(g.jump??1e9)?1:0,n=g.n;const f=t*1.6;return{x:x+(z.i-(n-1)/2)*52,y:z.lane-(H?40*abs(sin((t-g.jump)*PI)):6*abs(sin(f*TAU))),pose:H?'cheer2':'march',a:.05*sin(f*TAU),d,ph:f}},
 // sits down on the kerb and looks at a page of the old year
 rest(z,t){return{x:z.x1,y:z.lane,pose:'rest',a:.03*sin(t*1.3+z.sd),d:z.x1>0?-1:1,ph:t*.35+z.sd*.2,page:z.sd%3!==1}},
 munch(z,t){return{x:z.x1,y:z.lane,pose:'rest',a:.02*sin(t*5+z.sd),d:z.x1>(z.g.mid??0)?-1:1,ph:t*1.4+z.sd*.2,cake:1}}}
