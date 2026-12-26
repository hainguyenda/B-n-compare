// ===================== The sawmill zombies: round heads, torn work clothes, drawn for this film =====================
// kinds: 0 walker · 1 hat · 2 long thin one · 3 lumberjack with a log · 4 crawler · 5 flying squirrel
const ZSK=['#8fce45','#6cb654','#aed04e','#5aa86e'],ZH=[84,90,102,142,50,66],ZS=.8
function zdraw(k,v,ph,pose){ // (0,0) = its feet, facing right. ph 0..1 step, pose: run | grab | stand
 const co=ZSK[v&3],dk=lit(co,-.36),lt=lit(co,.28),a=ph*TAU,clb=pose==='climb',daze=pose==='daze',fall=pose==='fall',ears=pose==='ears',sit=pose==='sit',run=pose==='run',grab=pose==='grab'||clb||daze,nap=pose==='sleep'
 const cloth=['#8a5a34','#4a6a8a','#7a3a3e','#5a6a3a'][(v+k)&3],stroke=(p,w,q)=>{curve(p,K,w+7,.6);curve(p,q,w,.6)}
 const foot=(x,y,r=0)=>{push(x,y,r);blob([-9,-10,10,-9,18,-2,14,4,-10,4],lt,K,3.2,.6);pop()}
 const claw=(x,y,r,q=1)=>{push(x,y,r,q);blob([-9,-8,5,-10,12,0,5,10,-9,8],lt,K,3.2,.6);for(const i of [-1,0,1]){line(6,i*6,17,i*8,K,8);line(6,i*6,16,i*8,lt,4)}pop()}
 const face=(x,y,r,o={})=>{push(x,y,o.a??0,r/30);dot(0,0,31,radial(0,0,31,lt,co,dk),K,4.6,29);dot(-13,-14,8,lit(co,-.18),null,0,5);dot(-19,7,5,lit(co,-.18));pathL([-20,-22,-10,-16],dk,3);pathL([-18,-14,-12,-21],dk,3)
  const wy=grab?2:0;if(nap){for(const [u,w] of [[1,-6],[18,-7]]){c.beginPath();c.arc(u,w,8,.15,PI-.15);paint(null,K,4)}curve([4,13,12,16,20,13],K,4);dot(22,20,3.4,'#bff0ff',K,1.6,5)}else if(daze||sit)for(const [u,w,rr] of [[1,-6,10.6],[18,-7,9]]){dot(u,w,rr,'#fff6d8',K,3.4);const P=[];for(let i=0;i<13;i++){const b=i*.95+a*(u<9?1:-1),q=.6+i*.52;P.push(u+q*cos(b),w+q*sin(b))}pathL(P,K,2.4)}else if(ears)for(const [u,w,e] of [[1,-6,1],[18,-7,-1]])pathL([u-7*e,w-6,u+5*e,w,u-7*e,w+6],K,4.4);else for(const [u,w,rr] of [[1,-6,9.6],[18,-7,8]]){dot(u,w,rr,'#fff6a8',K,3.4);lite(u,w,20,'#ffe860',.32);dot(u+3.4,w+wy,2.5,K)}
  if(!nap){const m=run?.7+.3*sin(a*2):daze?.45:ears?.5:fall?1.35:1;blob([-2,8,12,6,25,7,23,12+9*m,10,15+10*m,0,12+7*m],'#3a1420',K,3.4,.6);for(const [u,w] of [[2,8],[10,7],[18,7]])poly([u,w,u+6,w,u+3,w+6],'#fff4d0',K,1.6);poly([6,14+9*m,12,15+9*m,9,8+9*m],'#fff4d0',K,1.6)}
  if(k===1)[()=>{box(-24,-46,44,20,'#b8372f',K,4,9);box(-28,-32,53,10,'#e8dcc4',K,3.4,4);dot(-2,-48,7,'#e8dcc4',K,3)},()=>{box(-22,-44,42,20,'#a49a86',K,4,6);box(-32,-28,64,8,'#a49a86',K,3.6,4);box(-22,-33,42,6,'#5a4a3a')},()=>{c.beginPath();c.arc(-2,-22,26,PI,TAU);c.closePath();paint('#f0b02e',K,4);box(-30,-25,62,8,'#f0b02e',K,3.4,3)},()=>{poly([-22,-24,-17,-52,14,-52,19,-24],'#8b97a8',K,4);line(-20,-32,18,-32,K,2.6)}][v&3]()
  else if(k===2){for(const u of [-14,-6,2])curve([u,-27,u-5,-38,u-12,-40],K,4.4)}
  else if(k===3){box(-26,-46,50,24,'#c8332e',K,4,9);box(-30,-28,60,10,'#8a1f22',K,3.4,4);blob([-16,14,4,24,28,16,24,34,6,42,-14,34],'#6a3c20',K,3.4,.6);blob([0,18,12,16,22,18,12,25],'#3a1420',null)}
  else if(k===0&&v&1){poly([-20,-22,-28,-38,-14,-29,-8,-42,0,-30,8,-40,12,-27],'#4a3a2a',K,3)}
  pop()}
 if(k===5){ // a squirrel that flies on its own skin
  const f=sin(a),W=lit('#8a6a4a',-.1);curve([-26,-6,-52,-22+6*f,-58,-48+8*f,-40,-52+6*f],K,21,.6);curve([-26,-6,-52,-22+6*f,-58,-48+8*f,-40,-52+6*f],'#7a5a3e',14,.6)
  poly([-30,2+8*f,-22,-18,20,-20,40,-2-8*f,16,8,-8,12+6*f],W,K,4);blob([-28,-4,-10,-18,16,-18,26,-6,10,6,-14,6],'#9a7a54',K,4,.6);claw(38,-2-8*f,.2,.62);claw(-28,6+8*f,2.6,.62);poly([18,-30,20,-46,30,-33],'#9a7a54',K,3.2);dot(28,-18,17,radial(28,-18,17,lt,co,dk),K,4);dot(31,-22,6,'#fff6a8',K,2.6);dot(33,-22,2,K);dot(41,-20,4.6,'#fff6a8',K,2.4);dot(43,-20,1.6,K);poly([32,-10,44,-11,40,-3],'#3a1420',K,2.4);poly([36,-11,42,-11,39,-4],'#fff4d0',K,1.6);return}
 if(k===4){ // crawls on its elbows
  const f=sin(a);stroke([-20,-12,-44,-8,-60,-4+3*f],12,cloth);foot(-62,-2,.4);blob([-28,-30,6,-34,16,-14,4,-2,-26,-4],cloth,K,4,.5);stroke([4,-18,28,-28-6*f,44+9*f,-6],9,co);claw(46+9*f,-5,.3,.9);stroke([-4,-12,14,-6,30-9*f,-3],9,co);claw(34-9*f,-3,.2,.9);face(20,-38+2*f,23,{a:-.05});return}
 const s=k===3?1.5:k===2?1.16:1,hy=k===2?-92:k===3?-76:-68;push(0,run?-3*abs(sin(a)):sit?20:0,grab?0:run?.13:sit?-.1:fall?-.08:.03,s)
 // legs
 const hip=k===2?-44:-30;for(const d of [1,-1]){if(sit){stroke([d*5,-30,16+d*5,-28-4*d,34+d*4,-23+2*d],k===3?13:10,d>0?lit(cloth,-.35):'#4a4a5e');foot(38+d*4,-22+2*d,-1.1);continue}const q=run?sin(a+(d>0?0:PI)):clb?1.5*sin(a+(d>0?0:PI)):fall?1.1*d+.35*sin(a*2+d):grab?.3*sin(a+d):.2*d,lf=run?max(0,cos(a+(d>0?0:PI))):clb?.9*max(0,sin(a+(d>0?0:PI))):fall?.55:0,fx=26*q*(grab?.5:1)+(grab?-6:0),fy=-4-15*lf+(grab?8:0);stroke([d*5,hip,d*5+fx*.5+7,(hip+fy)/2,fx,fy],k===3?13:10,d>0?lit(cloth,-.35):'#4a4a5e');foot(fx+4,fy,run?-.5*lf:0)}
 // far arm
 const U0=k===3?-104:-118,rch=clb?[[22,U0+13+13*sin(a)],[37,U0+13-13*sin(a)]]:daze?[[25,U0],[-31,-40+7*sin(a)]]:fall?[[45,-98+13*sin(a*2)],[-39,-97-13*sin(a*2)]]:ears?[[34,hy+3],[-25,hy+6]]:sit?[[27,-20],[-27,-17]]:nap?[[20,-20],[-16,-18]]:grab?[[24,k===3?-104:-118],[38,k===3?-96:-108]]:k===3?[[24,-104],[-22,-106]]:[[48,-58+5*sin(a)],[42,-40-5*sin(a)]];stroke([6,hy+34,(6+rch[0][0])/2+3,(hy+34+rch[0][1])/2+6,...rch[0]],8,dk)
 // body with a torn hem
 const t=k===2?-84:-60;blob([-19,t+4,16,t+4,22,-34,18,-22,-19,-22,-23,-36],cloth,K,4.4,.4);poly([-22,-30,-22,-16,-14,-24,-7,-13,0,-23,8,-13,14,-23,21,-16,21,-30],cloth,K,3.6);box(-19,-34,38,8,cloth);if(k===3){for(let i=0;i<3;i++)line(-20,t+14+i*12,20,t+14+i*12,'#2a1a1a66',4);line(-6,t+6,-6,-24,'#2a1a1a66',4);line(8,t+6,8,-24,'#2a1a1a66',4)}else if(v&1){box(-14,t+16,13,12,lit(cloth,.3),K,2.4);}
 face(5,hy,k===3?25:k===2?25:30,{a:clb?-.22+.06*sin(a):daze?-.5+.12*sin(a):fall?-.4:sit?.12*sin(a):grab?-.25:.04*sin(a)})
 stroke([-6,hy+36,(rch[1][0]-6)/2,(hy+36+rch[1][1])/2+8,...rch[1]],9,co);claw(...rch[0],grab?-1.3:-.1);claw(...rch[1],grab?-1.4:.1)
 if(k===3&&(run||pose==='stand')){push(2,-112,-.06);box(-56,-13,112,26,WD,K,4.4,8);dot(56,0,9,'#e8bf84',K,3.6,13);dot(56,0,4,null,'#a86c3a',2.4,7);line(-44,-4,30,-4,WK,3);pop()}
 pop()}
const ZBW=[230,250]
const zPic=(k,v,f,pose)=>layer('z'+k+v+pose+f,k===3?330:230,k===3?330:240,()=>{push(k===3?165:115,k===3?300:215);zdraw(k,v,f/8,pose);pop()},k===3?.9:1)
function zom(k,i,ph,pose,o={}){const n=pose==='grab'||pose==='ears'?4:8,f=((floor(ph*n)%n)+n)%n*(8/n),im=zPic(k,i&3,f,pose),w=k===3?330:230,h=k===3?330:240;push(0,0,o.a??0,(o.d??1)*(o.s??1)*ZS,(o.s??1)*ZS);c.drawImage(im,k===3?-165:-115,k===3?-300:-215,w,h);if(o.cake){dot(k===3?14:12,k===2?-106:k===3?-112:k===4?-40:-68,k===3?30:25,'#f0b04a',K,4,k===3?26:22);dot(k===3?10:8,k===2?-108:k===3?-116:k===4?-43:-72,14,'#ffd88a',null,0,11);for(let j=0;j<3;j++)box(-4+j*13,(k===2?-92:k===4?-28:-54),6,12+8*((T*1.3+j*.3)%1),'#c8641e',null,0,3)}pop()}
// ---------- how far the train has come ----------
const DT=1/30
function road(lv){return lv.rd??=(()=>{const n=ceil((lv.dur+9)/DT),D=new Float64Array(n+1),k=lv.v??320;const f=typeof k==='number'?()=>k:t=>keyed(k,t,1);let s=0;for(let i=0;i<=n;i++){D[i]=s;s+=f(i*DT-4)*DT}const z=D[round(4/DT)];for(let i=0;i<=n;i++)D[i]-=z;return{D,f}})()}
const distT=(lv,t)=>{const {D}=road(lv),u=clamp((t+4)/DT,0,D.length-1.001),i=floor(u);return mix(D[i],D[i+1],u-i)}
const spdT=(lv,t)=>road(lv).f(t)
const NOSE=()=>STAGE()==='cart'?76:STAGE()==='pot'?166:352
// ---------- who comes from where ----------
// {from,to,gap,mix,way:'chase'|'ahead'|'drop'|'glide', on:[cars], lane, orb: share that a pancake or a throw stops on the way, stop, stopHow, max, v}
// how a zombie leaves (z.how), always with a reason in the picture:
//  duel   somebody hits, shoves or bats it (fight.js) · splat a pancake from a flipper with a ball at it · toss something thrown by a ball
//  blast  the whistle: hands on its ears, then it lets go · slip soap on the rails · red it stops at the red lamp · bump the engine meets it
//  lag    nobody touched it: it keeps running and slowly falls behind
function simulate(lv){const Z=[],shots=[],A={list:[],by:{}};let id=0;const q0=T;applyState(lv,0);S.crew??=[]
 const add=z=>{z.id=z.id??id++;z.sd??=z.id*7+lv.L*31;z.h=ZH[z.k];Z.push(z);return z}
 // a zombie that comes only for this duel, from the edge of the picture to the blow
 const cast=d=>{const t=d.hits[0],z={k:d.k,d,how:'duel',tk:d.t,car:d.car,lane:48,way:d.mv};applyState(lv,t);
  if(d.mv==='bonk'){z.te=t-.42;z.ta=d.ta??t-2.5;z.D=(d.far??560)*(.9+.3*rand(d.t*3));z.t0=d.t0??z.ta-z.D/(d.v??250);if(d.t0!==undefined)z.D=250*(z.ta-z.t0)}else if(d.mv==='shove'){z.ta=t-1.75;z.t0=z.ta-.8}else if(d.mv==='swat'){z.k=5;z.ta=t;z.t0=t-2.1}
  d.z=add(z);return z}
 for(const f of lv.fight||[]){const[t,mv,car,zx,dd,n,o={}]=f,d=makeDuel(lv,{t,mv,car,zx,d:dd,k:0,hero:o.close?1:0,...o,hits:o.hits||(o.two?[t-(o.two===1?.95:o.two),t]:[t])});if(mv==='toss'&&o.fb===undefined)d.spot=[(o.ey!==undefined?'':'^')+car,zx,0];let g=null;for(const m of [].concat(n)){g=canGo(lv,m,d,A.by[m]||[]);if(g||o.force){addDuel(lv,A,d,m,g||{go:t-1.6});break}}
  if(!d.n){(lv.miss??=[]).push([t,mv,car,n]);continue}if(o.prop)continue;if(mv==='toss'){if(o.at)d.z=add({k:d.k,d,how:'toss',tk:d.t,t0:-9,way:'at',at:o.at,lane:48,car});else{const z=add({k:d.k,d,how:'toss',tk:d.t,way:'chase',car,lane:o.lane??56,hx:o.to??zx-d.d*-170});z.t0=t-2.6;z.ta=t+.5;z.D=620;d.z=z}}else cast(d)}
 lv.duels=A.list
 for(const [wi,w] of (lv.horde||[]).entries()){let t=w.from,nstay=0;while(t<w.to){const s=(id+wi*57)*7+lv.L*31,mx=w.mix||[0,1,0,2],k=w.way==='glide'?5:mx[floor(rand(s)*97)%mx.length],way=w.way||'chase';applyState(lv,max(0,t));const on=(w.on||[CARS.at(-1)||'loco']).filter(has),car=on[id%max(1,on.length)]||'loco',z={id:id++,k,t0:t,way,car,sd:s,lane:w.lane??[48,48,0][floor(rand(s+3)*3)],dx:(rand(s+4)-.5)*170};t+=w.gap*(.6+.8*rand(s+11))
  if(way==='ahead'){z.X=distT(lv,z.t0)+lv.X0+(w.far??1500)+rand(s+5)*200;z.lane=w.lane??0;let u=z.t0;while(u<z.t0+12&&z.X-lv.X0-distT(lv,u)>NOSE()+(z.lane?-500:8))u+=.05;z.ta=z.tk=u;z.how=z.lane?'gone':'bump';add(z);continue}
  if(way!=='chase'){const d=pickDuel(lv,A,{a:z.t0+(way==='glide'?2.1:2.3),b:z.t0+(way==='glide'?4.2:4.6),mv:way==='glide'?(id%3?'swat':'shove'):'shove',k:way==='glide'?5:k===3?1:k,cars:w.on});if(d){const m=cast(d);if(way==='glide')m.k=5,m.from='sky'}continue}
  const v=w.v??170;z.D=(w.far??1050)*(.85+.3*rand(s+6));z.ta=z.t0+z.D/(v*(.85+.35*rand(s+2)))
  if(w.how==='slip'||w.stopHow==='slip'&&z.ta>w.stop){z.tk=max(z.t0+.5,mix(z.t0,z.ta,.6+.35*rand(s+8)));z.how='slip';add(z);continue}
  if(w.stop&&rand(s+7)>=(w.orb??.6)&&z.ta<w.stop-.3&&nstay<(w.max??6)){nstay++;z.tk=w.stop+rand(s+1)*(w.spr??.5);z.how=w.stopHow??'blast';z.slot=nstay;add(z);continue}
  if(rand(s+7)<(w.orb??.6)){z.tk=min(mix(z.t0,z.ta,.55+.4*rand(s+8)),z.ta-.36);z.how='splat';add(z);continue}
  const d=lv.noduel?null:pickDuel(lv,A,{a:max(z.ta+1.5,3),b:z.ta+4,mv:'bonk',k:k===4?1:k===3?0:k,cars:w.on});if(d){cast(d);continue}
  z.tk=min(mix(z.t0,z.ta,.75+.15*rand(s+8)),z.ta-.36);z.how='lag';if(w.stop&&(w.stopHow??'blast')==='blast')z.bl=w.stop+rand(s+1)*.4;add(z)}}
 for(const [a,b,gap,mv='bonk',o={}] of lv.brawl||[])for(let t=a;t<b;t+=gap){const d=pickDuel(lv,A,{a:t,b:min(b,t+gap*.9),mv,k:[0,1,2,1][floor(rand(t*7)*97)%4],...o});if(d){if(mv==='toss')d.z=add({k:d.k,d,how:'toss',tk:d.t,way:'chase',car:d.car,lane:56,hx:d.zx+d.d*180,t0:d.t-2.6,ta:d.t+.5,D:620});else cast(d)}}
 for(const z of Z){if(!['chase','bonk','swat','shove'].includes(z.way)||z.how==='toss'&&z.way==='at')continue;const v=z.D/(z.ta-z.t0);for(let i=0;i<16;i++){applyState(lv,max(0,z.t0));const p=zpos0(z,z.t0),q=camFor(lv,max(0,z.t0)),X=960+(p.x-q[0])*q[2],Y=540+(p.y-q[1])*q[2];if(z.t0<-.3||X<-120||X>2040||Y<-90)break;if(z.D){z.D+=110;z.t0-=110/v}else z.t0-=.15}}
 // who works the flippers: no ball at the lever, no pancake
 for(const n of S.crew)if(A.by[n]?.length)S.tracks[n]=track(n,lv,A.by[n])
 const posts=lv.noflip?[]:['f1','f0','f2','f3','f4','f5'];let li=0
 for(const z of Z)if(z.how==='splat'){let b=null,m=1e9;if(z.tk>.5&&posts.length){applyState(lv,z.tk-.5);const p=zpos(z,z.tk);for(const f of posts){const s=STN[f];if(!has(s[0])||(PST[s[0]]?.k??1)<1||L<s[5]||f==='f2'&&PST.store?.open)continue;if(!S.crew.some(n=>{const w=where(n,z.tk-.5);return w&&w.st===f&&w.k==='act'}))continue;if(shots.some(q=>q.f===f&&abs(q.t-z.tk)<.62))continue;const e=stAt(f),d=hypot(e[0]-p[0],e[1]-p[1])+((p[0]-e[0])*s[3]<0?400:0)+80*rand(z.sd+f.charCodeAt(1));if(d<m){m=d;b=f}}}
   if(b)shots.push({t0:z.tk-.45,t:z.tk,z,f:b});else{z.how='lag';const w=(lv.horde||[]).find(w=>w.stop&&!w.stopHow&&z.t0>=w.from&&z.t0<w.to);if(w)z.bl=w.stop+rand(z.sd+1)*.4}}
 shots.sort((a,b)=>a.t0-b.t0);T=q0;Z.sort((a,b)=>a.t0-b.t0);return{Z,shots,duels:A.list,kills:Z.map(z=>leftAt(lv,z)).filter(t=>t>0&&t<lv.dur).sort((a,b)=>a-b)}}
let DISTat=t=>DIST
const stairs=(u,n)=>{const v=clamp(u,0,1)*n,i=min(n-1,floor(v));return(i+E(.25,.95,v-i))/n}
// before the blow -> {x,y,pose,a,d,ph}
function zpos0(z,t){const f=z.d
 if(z.way==='at')return z.at(t)
 if(z.way==='ahead'){const x=z.X-DISTat(t);return{x,y:gy(x)+z.lane+6,pose:'stand',a:0,d:-1}}
 if(z.way==='bonk'){const low=30+(z.k===2?12:0),e=at(z.car,f.zx,f.gy),x1=e[0],u=sat((t-z.t0)/(z.ta-z.t0));
  if(t<z.ta-.3){const x=x1-z.D*(1-u)-10;return{x,y:gy(x)+z.lane+5,pose:'run',a:0,d:1}}
  const y0=gy(x1)+low,g=max(0,y0-e[1]),n=max(1,round(g/34)),cu=(t-z.ta-.15)/(z.te-z.ta-.15),k=E(z.ta-.3,z.ta,t),up=cu>0&&cu<1&&g>20;let y=y0-g*stairs(cu,n),a=(f.d>0?.05:-.05)*sin(t*6+z.id);
  if(k<1){const x=mix(x1-z.D*(1-u)-10,x1,k);return{x,y:mix(gy(x)+z.lane+5,y0,k)-34*sin(k*PI),pose:'grab',a:-.1,d:1}}
  for(const h of f.hits)if(h<f.t&&t>=h){const q=t-h;y+=26*exp(-3.4*q)*(1-exp(-30*q));a+=-f.d*.3*exp(-4*q);if(q<.45)return{x:x1,y,pose:'daze',a,d:-f.d,q:q<.1?q:9,dz:1}}
  return{x:x1,y,pose:up?'climb':'grab',a,d:-f.d,ph:up?stairs(cu,n)*n/2:t*1.6}}
 if(z.way==='shove'){const R=q=>at(z.car,f.fb+f.d*q,f.ey),q=t-f.t,W=64;
  if(t<z.ta){const u=(z.ta-t)/.8;const e=R(W+92);return z.from==='sky'?{x:e[0]+f.d*620*u,y:e[1]-330*u,pose:'run',a:.2*sin(u*9),d:-f.d}:{x:e[0]+f.d*110*u,y:e[1]-700*u*(1-.3*(1-u)),pose:'fall',a:f.d*.5*u,d:-f.d}}
  let r=mix(W+92,W,E(z.ta+.3,f.t-.62,t));const b=t-(f.t-.62);if(b>0)r+=15*sin(min(1,b/.34)*PI);const push=lunge(f,t)+fpose(f,t,...ballAt(f,t))[0]+28;const e=R(max(r,q>-.14?push:0));const l=t-z.ta
  return{x:e[0],y:e[1],pose:l<.28?'grab':l<z.d.t-.62-z.ta&&z.k!==5?'run':z.k===5?'run':'stand',a:l<.2?0:q>-.14?f.d*.12:0,d:-f.d,sq:l<.2?1-.25*sin(l/.2*PI):1,ph:l*2.2}}
 if(z.way==='swat'){const u=1-(z.ta-t)/2.1,e=at(z.car,f.hx+f.d*14,f.hy+22);return{x:e[0]+f.d*980*(1-u),y:e[1]-470*(1-u)*(1-.5*u)+70*sin(u*PI*2),pose:'run',a:.16*cos(u*9),d:-f.d}}
 // chase: runs up from behind and holds on low
 const tail=z.lane===0,big=STAGE()==='cart'&&!CARS.length,u=sat((t-z.t0)/(z.ta-z.t0)),sl=(z.slot||z.id)%4,base=tail?at(CARS.at(-1)||'loco',big?-74:-118,0)[0]-22-30*sl:at(z.car,z.hx??(z.dx??0)*.6,0)[0],x=mix(base-z.D,base,u<.8?u*1.08:mix(.864,1,(u-.8)/.2)),ln=inBR(x+DIST)?min(z.lane,8):z.lane
 if(t<z.ta-.3)return{x,y:gy(x)+ln+5,pose:'run',a:0,d:1}
 const k=E(z.ta-.3,z.ta,t),hy=z.k===4?2:z.k===3?(big?20:52):z.k===2?(big?14:40):(big?6:30)+12*rand(z.sd+12),creep=tail?0:24*sat((t-z.ta)/max(3,z.tk-z.ta))
 return{x:mix(x,base,k),y:mix(gy(x)+z.lane+5,gy(base)+hy-(tail?big?16:40:0)-creep,k)-34*sin(k*PI),pose:'grab',a:(tail?.1:-.1)+.05*sin(t*5+z.id),d:1}}
// "left behind" is counted when it is true: a tired one still at the bumper of a slow cart does not count until it drops back or the whistle chases it off
function leftAt(lv,z){if(z.how!=='lag')return z.tk;let t=z.tk;const end=min(z.bl||1e9,lv.dur-.2);if(z.tk>=end||z.tk<0)return z.tk;const v0=spdT(lv,z.tk);while(t<end&&lagD(lv,z.tk,t-z.tk,v0,.28)<150)t+=.1;return min(t,end)}
const zpos=(z,t)=>{const p=zpos0(z,t);return[p.x,p.y,p.pose,p.a,p.d]}
const ballAt=(f,t)=>{const p=at(f.car,f.fb,f.ey);return[p[0]+f.d*lunge(f,t),p[1]-BR0]}
// a body on its own: it leaves the train with the train's speed, loses it, falls, bounces, sits down dizzy, and (when nothing carries it off) trots away
const lagD=(lv,t0,q,v0,k)=>distT(lv,t0+q)-distT(lv,t0)-v0*(1-exp(-k*q))/k
function loose(p,t0,q,o={}){const lv=S.lv,v0=spdT(lv,t0)*(o.v??1),x=p[0]+(o.vx??0)*(1-exp(-2*q))/2-lagD(lv,t0,q,v0,o.k??1.3),fl=gy(x)+(o.lane??50)+5,vy=o.vy??0,G=1500
 const h=fl-p[1],ql=h<=0&&vy>=0?0:(-vy+Math.sqrt(max(0,vy*vy+2*G*h)))/G;const xl=p[0]+(o.vx??0)*(1-exp(-2*ql))/2-lagD(lv,t0,ql,v0,o.k??1.3);if(q<ql||(o.lane??50)<200&&!o.solid&&inBR(xl+DISTat(t0+ql)))return{x,y:p[1]+vy*q+G*q*q/2,air:1,ql}
 const g=q-ql;let tl=t0+ql+1.7;if(g>1.7){while(tl<t0+q&&spdT(lv,tl)>=140)tl+=.1;const w=t0+q-tl;if(w>0){const X=x-250*w;return{x:X,y:gy(X)+(o.lane??50)+5,air:0,g,flee:1,ql}}};return{x,y:fl-(g<.42?26*abs(sin(g/.21*PI/1))*exp(-5*g):0),air:0,g,ql}}
function after(z,t){ // -> what is left of it, q seconds after the blow
 const q=t-z.tk,f=z.d;z.p0??=null;const p=zpos0(z,z.tk),P=[p.x,p.y],flip=p.d??1;
 const down=(r,o={})=>{if(r.flee)return{x:r.x,y:r.y,pose:'run',a:0,d:-1,cake:0,ph:t*2.4};if(r.air)return{x:r.x,y:r.y,pose:'fall',a:o.spin?o.spin*r.sp:o.a??0,d:o.d??flip,ph:t*2,cake:o.cake};const m=E(0,.16,r.g);return{x:r.x,y:r.y,pose:'sit',a:(1-m)*(o.a??0),d:o.d??flip,sq:r.g<.2?1-.3*sin(r.g/.2*PI):1,dz:r.g>.15,land:r.g,cake:o.cake,ph:t*1.3}}
 const drop=(p,t0,q,o)=>{const r=loose(p,t0,q,o);r.sp=q;return down(r,o)}
 if(z.how==='duel'){const s=f.d
  if(z.k===5){if(q<.07)return{...p,x:P[0]+6*sin(q*300),sq:.75};return drop(P,z.tk+.07,q-.07,{vx:s*980,vy:-560,spin:s*11,lane:z.id%2?60:80,k:1})}
  if(f.mv==='bonk'){const R=.62;if(q<R){const w=E(0,.1,q),e=at(z.car,f.zx,f.gy+8*w+26*E(.25,R,q)),b=s*(.34*w+.16*sin((q-.1)*13)*w);return{x:e[0]+s*20*w,y:e[1],pose:'daze',a:b*(1-.0*q),d:flip,sq:q<.12?1-.32*sin(q/.12*PI):1,dz:q>.1,ph:t*1.6}}
   const e=at(z.car,f.zx,f.gy+34),b=s*(.34+.16*sin((R-.1)*13));const cy=z.h*.42;return drop([e[0]+s*20-sin(b)*(94-cy),e[1]-(94-cy)*(1-cos(b))],z.tk+R,q-R,{vx:s*60,vy:-120,a:b+s*.5*sat((q-R)*2),lane:58,d:flip})}
  if(f.mv==='shove'){const R=.86,X=w=>{const r=max(lunge(f,z.tk+min(w,.12))+47+28,0)+36*(1-exp(-6*max(0,w-.1)));return at(z.car,f.fb+s*r,f.ey)};if(q<R){const e=X(q),te=E(.22,.4,q);return{x:e[0],y:e[1],pose:q<.16?'stand':'fall',a:s*(.3*E(0,.1,q)*(1-te)+te*.24*sin((q-.3)*16)),d:flip,sq:1,dz:0,ph:t*2.6}}
   const e=X(R);return drop(e,z.tk+R,q-R,{vx:s*110,vy:-260,a:s*1.1*sat((q-R)*2.4),lane:62,d:flip})}}
 if(z.how==='splat'||z.how==='toss'){const cake=z.how==='splat';if(z.way==='at')return z.d.fall?z.d.fall(q,p,t):drop(P,z.tk,q,{vy:60,vx:-30,lane:700});const mv=p.pose==='run'&&z.k!==5
  if(q<.62){const l=lagD(S.lv,z.tk,q,spdT(S.lv,z.tk),1.5),x=P[0]-l;return{x,y:gy(x)+(inBR(x+DISTat(t))?min(z.lane,8):z.lane)+5,pose:q<.1?'stand':'fall',a:-(.45*E(0,.1,q)*(1-E(.12,.3,q)))+.22*sin((q-.1)*12)*E(.1,.25,q),d:flip,cake,sq:q<.1?.86:1,dz:!cake&&q>.1,ph:t*2.4}}
  const x0=P[0]-lagD(S.lv,z.tk,.62,spdT(S.lv,z.tk),1.5),v0=S.lv,k0=exp(-1.5*.62);const l=lagD(S.lv,z.tk+.62,q-.62,spdT(S.lv,z.tk)*k0,2.4),x=x0-l,g=q-.62,fl=gy(x)+z.lane+5;if(inBR(x+DISTat(t)))return{x,y:gy(x)+8+750*g*g,pose:'fall',a:-1.2*sat(g*2),d:flip,cake,ph:t*2};if(g>2.2&&spdT(S.lv,z.tk+2.8)<140)return{x:x-250*(g-2.2),y:fl,pose:'run',a:0,d:-1,ph:t*2.4};return{x,y:fl-26*sin(sat(g/.22)*PI),pose:g<.12?'fall':'sit',a:-.7*sin(sat(g/.26)*PI),d:flip,cake,dz:g>.25&&!cake,land:g-.22,ph:t*1.3}}
 if(z.how==='blast'){const R=.55+.35*rand(z.sd+2);if(q<R)return{...p,x:P[0]+3*sin(q*70),y:P[1]-16*sin(sat(q/.16)*PI),pose:'ears',a:.12*sin(q*22),d:flip,ph:t*3};return drop(P,z.tk+R,q-R,{vx:-150-90*rand(z.sd),vy:-190,a:-.6*sat((q-R)*3),lane:max(z.lane,40)+16*rand(z.sd+5)})}
 if(z.how==='slip'){const l=lagD(S.lv,z.tk,q,spdT(S.lv,z.tk),1.1),x=P[0]-l,k=E(0,.28,q),fl=gy(x)+z.lane+5,Y=min(fl,mix(P[1],fl,E(0,.4,q)));return{x,y:Y-46*sin(sat(q/.42)*PI)-8*k,pose:q<.5?'fall':'daze',a:-1.45*k+.05*sin(t*9),d:flip,land:q-.42,ph:t*3}}
 if(z.how==='red'){const k=E(.5+.3*rand(z.sd),.85+.3*rand(z.sd),q),l=lagD(S.lv,z.tk,q,0,1),x=P[0]-l*E(.5,1,q),fl=gy(x)+z.lane+5;return{x,y:mix(P[1],fl,k*k),pose:'stand',a:0,d:flip,ph:.1}}
 if(z.how==='bump'){const r=loose(P,z.tk,q,{vx:540,vy:-(640+200*rand(z.sd+1)),lane:64+22*rand(z.sd+3),k:.9,solid:1});r.sp=q;return down(r,{spin:7,d:-1})}
 if(z.how==='gone')return zpos0(z,t)
 // lag: out of breath
 {if(z.bl&&t>z.bl){const e=after({...z,bl:0},z.bl),g=t-z.bl,x=e.x-lagD(S.lv,z.bl,g,spdT(S.lv,z.bl),3)-300*max(0,g-.5),y=gy(x)+(e.y-gy(e.x));return g<.5?{...e,x,pose:'ears',y:y-14*sin(sat(g/.16)*PI),a:.12*sin(g*22),ph:t*3}:{...e,x,y,pose:'run',d:-1,ph:t*2.8,a:0}}
  const v0=spdT(S.lv,z.tk),l=max(0,lagD(S.lv,z.tk,q,v0,.28)),x=P[0]-l-(v0<60?0:20*q),still=v0<60;return{x,y:gy(x)+(inBR(x+DISTat(t))?min(z.lane,8):z.lane)+5,pose:still?'stand':'run',a:still?0:.06*sin(q*3),d:1,ph:still?t*.8:z.sd*.13+t*mix(2.7,1.5,E(0,1.5,q)),pf:!still&&q>.5}}}
function drawZ(z,row){const t=T;if(t<z.t0)return;const q=t-z.tk;if(q>90)return
 const r=z.lane<0?0:(z.lane===0&&z.way==='chase'&&(q<=0||z.how==='lag'))?1:2;if(r!==row)return
 if(z.how==='slip'&&q>7||z.gone&&t>z.gone)return
 const p=q<=0?zpos0(z,t):after(z,t);if(!p)return;const X=960+(p.x-cam.x)*cam.z;if(X<-260){if(q>1&&SPD>100)z.gone=1e9;return}if(X>2240||p.y>1500)return
 const ph=((p.ph??(z.sd*.13+(p.pose==='run'?t*2.7*(z.k===3?.7:1):t*1.6)))%1+1)%1,air=p.pose==='fall'||p.pose==='grab'||p.pose==='climb'||p.pose==='daze'||z.k===5&&q<=0
 if(!air)dot(p.x,p.y+1,z.h*.34,'#1a0f1466',null,0,8);const sq=p.sq??1
 push(p.x,p.y);const cy=z.h*.42;if(p.a&&(p.pose==='fall'||abs(p.a)>.9)&&z.how!=='slip'){c.translate(0,-cy);c.rotate(p.a);c.translate(0,cy)}else if(p.pose==='daze'||p.pose==='climb'){c.translate(0,-94);c.rotate(p.a||0);c.translate(0,94)}else c.rotate(p.a||0);c.scale(2-sq,sq)
 zom(z.k,z.id,ph,z.k===5||z.k===4?'run':p.pose,{d:p.d,cake:p.cake});pop()
 if(p.dz){const h=z.k===2?86:z.k===3?100:z.k===4?44:z.k===5?30:70;let hx=p.x,hy=p.y-h-18+(p.pose==='sit'?16:0);if(p.pose==='daze'){hx+=sin(p.a||0)*-12;hy=p.y-h-14}birds(hx,hy,.95)}
 if(p.land>=0&&p.land<1)dust(t-p.land,p.x,p.y,5,.62,0)
 if((z.way==='chase'||z.way==='bonk')&&p.pose==='run'&&(z.id%2||p.pf))puff(p.x-34*(p.d??1),p.y-8,26+18*((t*3)%1),z.id,.4*(1-(t*3)%1))
 if(z.how==='splat')bits(z.tk,zpos0(z,z.tk).x+10,zpos0(z,z.tk).y-z.h*.6,6,['#f0b04a','#ffd88a'],{v:220,drag:SPD*.6})
 if(z.how==='bump'&&q>0&&q<.75){const e=zpos0(z,z.tk);bam(q,NOSE()+20,gy(NOSE())-44,.8)}}
const drawHorde=row=>{for(const z of S.Z)drawZ(z,row)}
function drawShots(){for(const s of S.shots){const u=(T-s.t0)/(s.t-s.t0);if(u<0||u>1.5)continue;const p=zpos0(s.z,s.t),y1=p.y-s.z.h*.6;if(u>1){if(T-s.t<.2)bam((T-s.t)*1,p.x+8,y1,.55);continue}const e=stAt(s.f),d=STN[s.f][3],a=[e[0]+d*40,e[1]-62],X=v=>mix(a[0],p.x+10,v),Y=v=>mix(a[1],y1,v)-90*sin(v*PI);for(let i=4;i>=1;i--){const v=max(0,u-i*.05);dot(X(v),Y(v),10-i*1.6,'#ffe08a66')}push(X(u),Y(u),T*16);dot(0,0,15,'#f0b04a',K,3.4,8);dot(-2,-2,7,'#ffd88a',null,0,3);pop()}
 for(const d of S.duels||[]){if(T<d.hits[0]-1||T>d.t+1.2)continue
  if(d.mv==='toss'){const p=zpos0(d.z,d.t),x1=p.x,y1=p.y-d.z.h*.72,u=(T-d.t+HOLDT)/HOLDT,b=at(d.spot[0].replace('^',''),d.spot[1]||0,d.ey),a=[b[0]+13*d.d,b[1]-BR0-49];if(u>=0&&u<1){push(mix(a[0],x1,u),mix(a[1],y1,u)-70*sin(u*PI),d.d*T*9);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop()}
   else if(u>=1&&T<d.t+1.1){const q=T-d.t,x=x1-d.d*130*q-lagD(S.lv,d.t,q,spdT(S.lv,d.t),1),y=y1-420*q+1300*q*q;if(d.w==='snow')bits(d.t,x1,y1,9,['#ffffff','#dcecff'],{v:260});else if(d.z.way==='at'||y<gy(x)+70){push(x,y,-d.d*q*12);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop()}}
   bam(T-d.t,x1,y1,.95);continue}
  if(d.mv==='shove'){const g=(T>d.t?1:0),e=ballAt(d,min(T,d.t+.05));bam(T-(d.t-.62),e[0]+d.d*62,e[1]-14,.5);bam(T-d.t+.02,ballAt(d,d.t+.04)[0]+d.d*66,e[1]-10,1.05);continue}
  for(const h of d.hits){if(T<h||T>h+.8)continue;const e=at(d.car,d.hx,d.hy);bam(T-h,e[0],e[1],h===d.t?1:.7);if(d.w==='pillow')bits(h,e[0],e[1],9,['#ffffff','#f0f4ff'],{v:200,g:160,d:1.3})}}}
// the balls that are fighting stand in front of the zombies they fight
function drawFighters(){for(const n of S.crew){const w=where(n);if(w?.fight&&w.k==='act'&&!S.lv.hide?.(n,T))crewBall(n,w,S.lv.look?.(n,T))}}
