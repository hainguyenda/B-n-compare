// ===================== Where the zombies come from and how they leave =====================
// z.way: path (street, ledge by ledge, up to where a ball waits) · fly (under balloons) · walk (a crowd in the square) · at (written by hand)
// z.how: duel · slide (paper, rainbow, dome: the ground under it goes) · fling (pendulum, crystal ball, spring) · ears (the bell) · go (walks off) · dance (stays)
const G0=1500,ZL=54 // lane of the street, in front of the tower
// a point D seconds before the end of the climb to the ledge of floor k on side s
function route(k,s,D,end){ // end: feet below the ledge
 let i=fi(k),x=FW[k]+12,y=baseY(k)-FH[k]+end;const VC=140,VR=215;let len=FH[k]-end;let first=1
 for(let g=0;g<14;g++){const down=len/VC;if(D<=down)return{x:s*x,y:y+D*VC,k:D>0&&len>0?'climb':'grab',s};D-=down;y+=len;const nxt=FLS[i+1];if(!nxt||pk(nxt)<.5){return{x:s*(x+D*VR+14*sat(D*2)),y:ZL*sat(D*1.6),k:'run',s}}
  const run=(FW[nxt]-FW[FLS[i]])/VR;if(D<=run)return{x:s*(x+D*VR),y,k:'run',s};D-=run;x=FW[nxt]+12;i++;len=FH[nxt]}
 return{x:s*x,y:0,k:'run',s}}
const ballAt=(f,t)=>{const p=at(f.car,f.fb,f.mv==='horn'?0:f.ey);return[p[0]+f.d*lunge(f,t),p[1]-BR0]}
function zpos0(z,t){const f=z.d
 if(z.way==='at'){return z.at(t)}
 if(z.way==='path'){const s=f.s,mv=f.mv
  if(mv==='bonk'){const D=z.ta-t,e=at(f.car,f.zx,f.gy);if(D>0){const r=route(f.car,s,D,GOAL[z.k][0]);return{x:r.x,y:r.y,pose:r.k,a:r.k==='climb'?.05*sin(t*6+z.id):0,d:-s,ph:r.k==='climb'?-D*1.5:t*(z.k===3?1.7:2.4)}}
   let y=e[1]-10*abs(sin((t-z.ta)*3)),a=s*.05*sin(t*6+z.id);for(const h of f.hits)if(h<f.t&&t>=h){const q=t-h;y+=26*exp(-3.4*q)*(1-exp(-30*q));a+=-s*-.3*exp(-4*q);if(q<.45)return{x:e[0],y,pose:'daze',a,d:-s,dz:1}}return{x:e[0],y,pose:'grab',a,d:-s,ph:t*1.6}}
  if(mv==='horn'){const D=z.ta-t,i=fi(f.car),n=FLS[i+1];if(D>0){let r;if(n&&pk(n)>=.5){r=D<.25?null:route(n,s,D-.25,6);if(!r){const e=at(f.car,f.zx,0);return{x:mix(e[0],s*(FW[n]+12),D/.25),y:e[1]-10*sin(D/.25*PI),pose:'run',a:0,d:-s,ph:t*2.4}}}else r={x:f.zx+s*D*215,y:ZL*sat(D*1.4),k:'run'};return{x:r.x,y:r.y,pose:r.k,a:0,d:-s,ph:r.k==='climb'?-D*1.5:t*2.4}}
   const e=at(f.car,f.zx,0),w=t-z.ta;return{x:e[0]-s*9*E(.2,.8,w),y:e[1],pose:'stand',a:-s*-.02-s*.10*E(.3,.9,w)*(1+.3*sin(w*4)),d:-s,ph:.2+.1*sin(w*3)}}
  if(mv==='shove'){const hang=z.ta-.55,D=hang-t;if(D>0){const r=route(f.car,s,D,GOAL[z.k][0]);return{x:r.x,y:r.y,pose:r.k,a:0,d:-s,ph:r.k==='climb'?-D*1.5:t*2.4}}const u=E(hang,z.ta,t),a0=at(f.car,s*(FW[f.car]+12),f.ey+GOAL[z.k][0]),R=q=>at(f.car,f.fb+s*q,f.ey),q=t-f.t,W=64;if(u<1){const e=R(W+4);return{x:mix(a0[0],e[0],u*u),y:mix(a0[1],e[1],1-(1-u)**2)-14*sin(u*PI),pose:'climb',a:0,d:-s,ph:t*2}}
   let r=W+4;const b=t-(f.t-.62);if(b>0)r+=12*sin(min(1,b/.34)*PI)*0;const push=lunge(f,t)+fpose(f,t,...ballAt(f,t))[0]+28,e=R(max(r,q>-.14?push:0));return{x:e[0],y:e[1],pose:'stand',a:q>-.14?s*.12:0,d:-s,ph:(t-z.ta)*1.2}}}
 if(z.way==='fly'){const u=sat(1-(z.ta-t)/(z.ta-z.t0)),e=at(f.car,f.zx,f.ey+30),w=1-(1-u)**1.6;return{x:e[0]+f.s*(z.D||900)*(1-w),y:e[1]-(z.up??420)*(1-w)+12*sin(t*2.2+z.id)*(1-E(f.t-.8,f.t-.1,t)),pose:'fall',a:.1*sin(t*2+z.id),d:-f.s,bl:4,ph:t*.8}}
 // a crowd: comes in, takes its place, does something there
 const g=z.g,dir=z.x1>z.x0?1:-1,t1=z.t0+(g.stairs?1.1:0),u=sat((t-t1)/(z.ta-t1)),x=mix(z.x0+(g.stairs?dir*20:0),z.x1,u);const st=g.stairs?sat((t-z.t0)/1.1):1;if(st<1)return{x:z.x0+dir*20*st,y:mix(-84,z.lane,st),pose:'run',a:0,d:dir,ph:t*2.2+z.sd*.13,al:st*2};if(u<1)return{x,y:z.lane,pose:'run',a:0,d:dir,ph:t*2.2+z.sd*.13}
 const face=g.face??(z.x1>0?-1:1),b=t*(g.bpm??1)+(g.act==='dance'?(z.sd%5)*.03:z.sd*.37);return{x,y:z.lane,pose:typeof g.act==='function'?g.act(t,z):g.act||'stand',a:0,d:g.act==='dance'?(floor(t/2)%2?-face:face):face,ph:b}}
// flies through the air and comes down in the street: bounce, sits dizzy, gets up, walks off (or dances)
function loose(P,t0,q,o={}){const vx=o.vx??0,vy=o.vy??0,fl=o.lane??ZL,h=fl-P[1],ql=(-vy+Math.sqrt(max(0,vy*vy+2*G0*h)))/G0,X=P[0]+vx*ql;if(q<ql)return{x:P[0]+vx*q,y:P[1]+vy*q+G0*q*q/2,air:1,ql};const g=q-ql,x=X+vx*.18*(1-exp(-5*g)),sit=o.sit??1.9;if(g>sit&&!o.stay){const s=o.out??(vx?sign(vx):x<0?-1:1);return{x:x+s*150*(g-sit),y:fl,g,flee:s,ql}}return{x,y:fl-(g<.42?28*abs(sin(g/.21*PI))*exp(-5*g):0),g,ql}}
const landed=(r,q,flip,o)=>{const t=T;if(r.flee)return{x:r.x,y:r.y,pose:o.dance?'dance':'run',a:0,d:r.flee,ph:t*2.2};if(r.air)return{x:r.x,y:r.y,pose:'fall',a:o.spin?o.spin*q:(o.a??0),d:flip,ph:t*2};const m=E(0,.16,r.g);return{x:r.x,y:r.y,pose:'sit',a:(1-m)*(o.spin?0:o.a??0),d:flip,sq:r.g<.2?1-.3*sin(r.g/.2*PI):1,dz:r.g>.15,land:r.g,ph:t*1.3}}
const drop=(P,t0,q,flip,o)=>landed(loose(P,t0,q,o),q,flip,o)
const outV=(P,vy)=>{const h=ZL-P[1],tf=(-vy+Math.sqrt(vy*vy+2*G0*h))/G0,s=sign(P[0]);return s*max(150,(wide()+120-abs(P[0]))/max(.3,tf))} // far enough out to miss the ledges below
function after(z,t){const q=t-z.tk,f=z.d,p=zpos0(z,z.tk),P=[p.x,p.y],flip=p.d??1
 if(z.how==='duel'){const s=f.s
  if(f.mv==='bonk'){const R=.66,b0=w=>s*(.34*w+.16*sin((q-.1)*13)*w);if(q<R){const w=E(0,.1,q),e=at(f.car,f.zx,f.gy+8*w+26*E(.25,R,q));return{x:e[0]+s*20*w,y:e[1],pose:'daze',a:b0(w),d:flip,sq:q<.12?1-.32*sin(q/.12*PI):1,dz:q>.1,ph:t*1.6}}const e=at(f.car,f.zx+s*20,f.gy+34),b=s*(.34+.16*sin((R-.1)*13));return drop(e,z.tk+R,q-R,flip,{vx:outV(e,-140),vy:-140,a:b+s*.5*sat((q-R)*2)})}
  if(f.mv==='shove'){const R=.8,X=w=>at(f.car,f.fb+s*(68+34*(1-exp(-6*w))),f.ey);if(q<R){const e=X(q),te=E(.22,.4,q);return{x:e[0],y:e[1],pose:q<.16?'stand':'fall',a:s*(.3*E(0,.1,q)*(1-te)+te*.24*sin((q-.3)*16)),d:flip,ph:t*2.6}}const e=X(R);return drop(e,z.tk+R,q-R,flip,{vx:outV(e,-260),vy:-260,a:s*1.1*sat((q-R)*2.4)})}
  if(f.mv==='horn'){const R=.16;if(q<R)return{x:P[0]+s*70*q/R,y:P[1],pose:'stand',a:s*.3*q/R,d:flip,sq:.84};const e=[P[0]+s*70,P[1]];return drop(e,z.tk+R,q-R,flip,{vx:max(260,abs(outV(e,-330)))*s,vy:-330,a:s*.9*sat((q-R)*3)})}
  if(f.mv==='swat'){if(q<.08)return{...p,x:P[0]+6*sin(q*300),sq:.8};const w=q-.08,tl=4.2,fl=ZL-p.y,k=sat(w/tl),x=P[0]+s*330*(1-exp(-1.6*w)),y=P[1]-70*sin(sat(w/.7)*PI)*(1-k)+fl*k**1.25;if(k<1)return{x,y,pose:'fall',a:s*2.2*sin(w*5)*exp(-1.1*w)+.12*sin(w*3),d:flip,bl:w<.1?4:1,dz:w<1.6,ph:t*1.2};return landed({x,y:ZL,g:w-tl,...(w-tl>1.9?{flee:s,x:x+s*150*(w-tl-1.9)}:{})},q,flip,{})}
  if(q<.7)return{x:P[0]+f.d*26*E(0,.12,q),y:P[1],pose:'daze',a:f.d*(.3*E(0,.1,q)+.1*sin(q*14)),d:flip,sq:q<.12?.84:1,dz:q>.1,ph:t*2};return drop([P[0]+f.d*26,P[1]],z.tk+.7,q-.7,flip,{vx:f.d*60,vy:-200,lane:P[1]})}
 if(z.how==='slide'){const R=z.R??1.05,s=z.s||sign(P[0]),x1=(z.sx??wide()+150)*s+230*rand(z.sd)*s,k=sat(q/R);if(k<1)return{x:mix(P[0],x1,k**1.4),y:mix(P[1],ZL,k**2),pose:q<.1?'stand':'fall',a:s*.9*E(0,.3,q)+.1*sin(q*20),d:flip,ph:t*2.4};return drop([x1,ZL],z.tk+R,q-R,flip,{vx:s*60,vy:-150,a:s*.6})}
 if(z.how==='fling')return drop(P,z.tk,q,flip,{vx:z.vx??420,vy:z.vy??-620,out:z.out,spin:z.spin??(sign(z.vx??1)*8),lane:z.lane||ZL,sit:z.sit,stay:z.stay})
 if(z.how==='ears'){const R=.7+.3*rand(z.sd+2);if(q<R)return{...p,x:P[0]+3*sin(q*70),y:P[1]-16*sin(sat(q/.16)*PI),pose:'ears',a:.1*sin(q*22),d:flip,ph:t*3};return drop(P,z.tk+R,q-R,flip,{vx:sign(P[0])*(150+90*rand(z.sd)),vy:-210,a:sign(P[0])*.6*sat((q-R)*3),lane:max(z.lane||0,40)})}
 if(z.how==='go'){const s=z.out??(sign(P[0]));return{x:P[0]+s*170*q,y:P[1],pose:'run',a:0,d:s,ph:t*2.2}}
 return zpos0(z,t)}
const zst=(z,t)=>{const p=t<=z.tk?zpos0(z,t):after(z,t);return p}
function drawZ(z,row){const t=T;if(t<z.t0||z.t1&&t>z.t1)return;const p=zst(z,t);if(!p)return;const r=z.row===5?(t<=z.tk?5:1):z.row??(z.way==='walk'&&z.lane<20&&t<=z.tk?0:1);if(r!==row)return
 const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-cam.y)*cam.z;if(X<-160||X>2080||Y<-160||Y>1350)return
 const ph=(((p.ph??t)+0)%1+1)%1,air=['fall','grab','climb','daze'].includes(p.pose)&&!(p.land>=0);if(!air)dot(p.x,p.y+1,34,'#0a0c2a66',null,0,8)
 if(p.bl)balloons(p.x+4,p.y-104,p.bl,1,z.id)
 const sq=p.sq??1;push(p.x,p.y);if(p.al<1)alpha(p.al);if(p.pose==='fall'&&p.a){c.translate(0,-46);c.rotate(p.a);c.translate(0,46)}else if(p.pose==='daze'||p.pose==='climb'||p.pose==='grab'){c.translate(0,-96);c.rotate(p.a||0);c.translate(0,96)}else c.rotate(p.a||0);c.scale(2-sq,sq);zom(z.k,z.id,ph,z.k===4?'run':p.pose,{d:p.d});pop()
 if(p.dz)birds(p.x,p.y-ZH[z.k]*.8-20+(p.pose==='sit'?18:0),.95)
 if(p.land>=0&&p.land<.6)for(let i=0;i<4;i++)puff(p.x+(i-1.5)*28*(1+p.land),p.y-6,34*(1+p.land),i,.5*(1-p.land/.6))}
const drawHorde=row=>{for(const z of S.Z)drawZ(z,row)}
// what flies between a ball and a zombie, and the flash of every touch
function drawShots(){for(const d of S.duels||[]){if(T<d.hits[0]-1||T>d.t+1.2)continue
  if(d.mv==='toss'){const p=zpos0(d.z,d.t),x1=p.x,y1=p.y-72,u=(T-d.t+HOLDT)/HOLDT,b=at(d.car,d.fb,d.ey),a=[b[0]+13*d.d,b[1]-BR0-49];if(u>=0&&u<1){push(mix(a[0],x1,u),mix(a[1],y1,u)-90*sin(u*PI),d.d*T*9);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop()}else if(u>=1&&T<d.t+1){const q=T-d.t;push(x1-d.d*130*q,y1-420*q+1300*q*q,-d.d*q*12);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop()}bam(T-d.t,x1,y1,.95);continue}
  if(d.mv==='horn'){const q=T-d.t,l=172*E(-.13,.02,q)*(1-E(.28,.75,q)),y=at(d.car,0,HOLEY)[1],x=d.s*(FW[d.car]-10);if(l>2){const w=5*sin(T*50)*E(.02,.1,q);poly([x,y-11,x+d.s*l,y-13+w,x+d.s*l,y+13+w,x,y+11],PK,K,4);for(let i=1;i*26<l;i++)poly([x+d.s*(i*26-13),y-12+w*.5,x+d.s*(i*26),y-12+w*.5,x+d.s*(i*26),y+12+w*.5,x+d.s*(i*26-13),y+12+w*.5],GL);dot(x+d.s*l,y+w,15*(1-.55*E(0,.05,q)),'#ff8ac0',K,4)}else dot(x+d.s*8,y,13,'#ff8ac0',K,4);bam(q,x+d.s*(l+16),y,.95);continue}
  if(d.mv==='shove'){const e=ballAt(d,min(T,d.t+.05));bam(T-d.t+.02,ballAt(d,d.t+.04)[0]+d.d*66,e[1]-10,1.05);continue}
  for(const h of d.hits){if(T<h||T>h+.8)continue;const e=at(d.car,d.hx,d.hy);bam(T-h,e[0],e[1],h===d.t?1:.7)}
  if(d.mv==='swat'){const q=T-d.t;if(q>0&&q<1.1){const e=at(d.car,d.hx,d.ey-150);for(let i=0;i<3;i++){push(e[0]+(i-1)*34+d.s*60*q,e[1]-240*q-i*20,.2*sin(T*6+i));dot(0,0,19,CC[(i+d.z.id+1)%6],K,3.6,23);pop()}}}}}
function drawFighters(){for(const n of S.crew){const w=where(n);if(w?.fight&&w.fight.mv!=='horn'&&w.k==='act'&&!S.lv.hide?.(n,T))crewBall(n,w,S.lv.look?.(n,T))}}
// ---------- one level's zombies ----------
// lv.fight: [[t,mv,floor,side,who|[who..]|0,{k,hits,close,x..}]] · lv.fill: [[from,to,gap,mv,floor,side|0]] (somebody free takes it)
// lv.crowd: [{n,from,gap,x:[a,b],side,far,act,until,spr,how,mix,lane,v,...}]
function simulate(lv){const Z=[],A={list:[],by:{}};let id=0;const q0=T;applyState(lv,0);S.crew??=[]
 const add=z=>{z.id=z.id??id++;z.sd??=z.id*7+lv.L*31;Z.push(z);return z},miss=[]
 const cast=d=>{const z={k:d.k,d,how:'duel',tk:d.t,way:d.mv==='swat'?'fly':'path',lane:ZL},h=d.hits[0];if(d.mv==='toss'||d.mv==='bop'){z.way='walk';z.g={act:'run',face:-sign(d.zx)};z.x1=d.zx;z.x0=d.zx+sign(d.zx)*(d.far??900);z.ta=h;z.t0=h-(d.far??900)/190-(d.mv==='bop'?.4:0);if(d.mv==='bop'){z.ta=h-.4;z.g.act='stand';z.g.face=-d.s}else d.d=sign(d.zx)}
   else if(d.mv==='swat'){z.k=d.k||0;z.ta=h-.5;z.t0=z.ta-(d.fly??5);z.D=d.D;z.up=d.up}else{z.ta=h-(d.hang??(d.mv==='horn'?1.5:d.mv==='shove'?1.3:1.5));z.t0=z.ta-(d.lead0??11)}d.z=add(z);return z}
 for(const [t,mv,car,s,who,o={}] of lv.fight||[]){const d=tryDuel(lv,A,{t,mv,car,s,who:who?[].concat(who):null,k:0,...o});if(d){d.hero=!!d.close;cast(d)}else miss.push([lv.num,t,mv,car,who])}
 for(const [a,b,gap,mv,car,side=0,o={}] of lv.fill||[]){let i=0;for(let t=a;t<b;t+=gap,i++){const s=side||(i%2?1:-1);if(A.list.some(q=>q.car===car&&q.s===s&&abs(q.t-t)<2.4))continue;const d=tryDuel(lv,A,{t,mv,car,s,k:[0,1,2,1,0,3][floor(rand(t*7+i)*97)%6],...o});if(d)cast(d)}}
 for(const g of lv.crowd||[])for(let i=0;i<g.n;i++){const sd=(i+1)*13+lv.L*31+(g.sd??0),x1=mix(g.x[0],g.x[1],g.n>1?i/(g.n-1):.5)+(g.jit??18)*(rand(sd)-.5),side=g.side??sign(x1),x0=g.x0??x1+side*(g.far??1100),t0=g.from+i*(g.gap??.25),v=g.v??(190+40*rand(sd+1)),z={k:(g.mix||[0,1,2,0,1,3])[i%(g.mix||[1,2,3,4,5,6]).length],g,way:'walk',x0,x1,t0,ta:t0+abs(x1-x0)/v+(g.stairs?1.1:0),lane:g.lane??[20,58,96][i%3],sd,how:g.how||'go',tk:(g.until??1e4)+(g.spr??.3)*rand(sd+5),row:g.row,vx:g.vx&&(g.vx+90*(rand(sd+7)-.5)),vy:g.vy&&(g.vy-160*rand(sd+8)),out:g.out,s:g.s,sx:g.sx,R:g.R,sit:g.sit,stay:g.stay,t1:g.t1};if(g.hit)z.tk=g.hit(x1,z);if(g.pop){z.t0=g.pop;z.ta=g.pop}add(z)}
 for(const z of lv.zeds?.()||[])add({how:'dance',tk:1e4,t0:-1,...z})
 for(const n of S.crew)if(A.by[n]?.length)S.tracks[n]=track(n,lv,A.by[n])
 T=q0;return{Z,duels:A.list,shots:[],miss,kills:Z.map(z=>z.tk).filter(t=>t>0&&t<lv.dur).sort((a,b)=>a-b)}}
