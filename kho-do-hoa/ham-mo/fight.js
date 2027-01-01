// ===================== Who knocks whom off the tower =====================
// Nothing lets go by itself. A zombie falls only because a ball touched it with something, and the picture shows the blow, the shock,
// the slipping hand and the fall. Everything here is a party toy: soft, silly, made up.
// d (a duel): {t: the touch, hits, n: who, mv: bonk|shove|swat|toss|horn, car: floor, s: side -1|1, w: toy}
const WPN={ // soft mine toys, drawn from the grip along +x. L: grip to the middle of what touches
 shovel:{L:54,s:'pan',f(){line(-10,0,42,0,K,12);line(-10,0,42,0,WL,6.4);blob([38,-16,58,-18,76,0,58,18,38,16],SV,K,4.4,.4);curve([46,-8,60,-8],'#fff',3)}},
 gpan:{L:52,s:'pan',f(){line(-4,0,32,0,K,12);line(-4,0,32,0,WDN,6.4);dot(56,0,25,GD,K,4.6,22);dot(56,0,16,GK,K,2.6,13);dot(50,-4,4,GL);dot(62,5,3,GL)}},
 plunger:{L:50,s:'soft',f(){line(-10,0,42,0,K,11);line(-10,0,42,0,WL,6);blob([38,-10,52,-20,66,-22,66,22,52,20,38,10],'#e8503a',K,4.4,.4)}},
 mallet:{L:50,s:'bonk',f(){line(-4,0,48,0,K,12);line(-4,0,48,0,WL,7);box(32,-27,38,54,vert(-27,54,'#8ad8d0','#3f8f8c'),K,4.6,10);box(32,-27,38,9,'#fff',K,2.6);box(32,18,38,9,'#fff',K,2.6)}},
 map:{L:46,s:'soft',f(){box(-10,-11,88,22,vert(-11,22,'#fff0c8','#d8b878'),K,4.4,9);dot(78,0,5,'#d8b878',K,3.6,11);line(20,-10,20,10,'#e8404a',5);line(46,-10,46,10,'#e8404a',5)}},
 duster:{L:52,s:'broom',f(){line(-10,0,36,0,K,11);line(-10,0,36,0,WDN,6);for(let i=-3;i<4;i++)blob([34,0,54,i*9-6,76,i*8,54,i*9+6],i%2?'#ff9ac0':'#ffd0e0',K,2.8,.6)}},
 pipe:{L:50,s:'bonk',f(){line(-8,0,58,0,K,17);line(-8,0,58,0,SK,10);box(50,-20,20,40,SV,K,4.2,4);line(-4,-3,46,-3,'#ffffff99',3)}},
 lid:{L:0,s:'lid',f(){}},horn:{L:0,s:'horn',f(){}}}
const ARMED={za:'shovel',vn:'duster',us:'mallet',gb:'map',pl:'mallet',de:'pipe',in:'map',eg:'duster',it:'gpan',ca:'shovel',se:'mallet',jp:'duster',kr:'plunger',br:'gpan',ng:'shovel',th:'gpan',id:'gpan',ph:'plunger',mx:'plunger',co:'gpan',tr:'mallet',sa:'pipe',au:'plunger',ar:'pipe',fr:'plunger'}
const shield=(n,k=1)=>{push(0,0,0,k);dot(0,0,13,SK,K,5,38);c.beginPath();c.ellipse(-1,0,7,29,0,0,TAU);paint(null,SV,3.6);dot(7,0,8,GD,K,3.6,10);pop()} // the lid of an old boiler
const THROWN={potato(){blob([-18,-8,-4,-17,16,-12,19,6,4,16,-15,12],'#d0a060',K,4.2,.6);dot(-4,-3,2.4,'#8a5a30');dot(8,4,2.4,'#8a5a30')},boot2(){poly([-14,-22,6,-22,8,2,24,6,24,18,-14,18],'#8a5230',K,4.4);line(-14,-14,6,-14,GD,4)},can(){box(-14,-18,28,36,SV,K,4,5);box(-14,-7,28,15,'#e8404a',K,3)},snow(){dot(0,0,19,'#ffffff',K,4);dot(-5,-6,6,'#dcecff')},sock(){blob([-8,-22,8,-22,8,0,22,10,16,20,-8,12],'#f4f0e0',K,4,.3);line(-8,-15,8,-15,'#e8404a',5)}}
const HOLDT=.5 // seconds a thrown thing is in the air
const keyK=(Ks,t)=>{if(t<=Ks[0][0])return Ks[0][1];for(let i=1;i<Ks.length;i++)if(t<Ks[i][0]){const[a,A]=Ks[i-1],[b,B,ea]=Ks[i];let u=(t-a)/(b-a);u=ea==='in'?u**1.5:ea==='lin'?u:u*u*(3-2*u);return A.map((v,j)=>mix(v,B[j],u))}return Ks.at(-1)[1]}
const hornAt=(cx,cy,d,f,act)=>{const q=act&&f?T-f.t:-9,a=act&&f?fpose(f,T,cx,cy)[2]:-.5;push(cx+18*d,cy-4,0);c.scale(d,1);c.rotate(a);poly([0,-4,16,-5,32,-12,32,12,16,5,0,4],GD,K,3.6);if(q<-.05||q>1)dot(40,0,12,'#ff5a9a',K,3.6);pop()}
const lunge=(d,t)=>d.mv==='help'?0:d.mv==='shove'?42*E(-.1,.1,t-d.t)*(1-E(.35,.95,t-d.t))-9*E(-.36,-.18,t-d.t)*(1-E(-.1,.06,t-d.t)):d.mv==='toss'?10*E(-HOLDT-.12,-HOLDT+.04,t-d.t)*(1-E(-HOLDT+.2,0,t-d.t)):0
// where the prop is now, measured from the middle of the ball, x towards the zombie: [x,y,angle]
function fpose(d,t,cx,cy){
 if(d.mv==='shove'){const g=[36,-3,0];return keyK([[d.t-.4,g],[d.t-.16,[31,-1,-.1]],[d.t+.04,[47,-5,.06],'in'],[d.t+.34,[47,-5,.06]],[d.t+.8,g]],t)}
 if(d.mv==='toss'){const h=[2,-50,0];return keyK([[d.t-HOLDT-.5,h],[d.t-HOLDT-.12,[-13,-49,-.3]],[d.t-HOLDT,[13,-49,.2],'in'],[d.t-HOLDT+.2,[34,-24,.6]],[d.t-HOLDT+.7,[24,-8,0]]],t)}
 if(d.mv==='horn'){const q=t-d.t;return[27,-8,-.12-.16*E(-.5,-.15,q)*(1-E(-.1,.05,q))]}
 const H=at(d.car,d.hx,d.hy),u=(H[0]-cx)*d.d,v=H[1]-cy,L0=WPN[d.w].L,ac=atan2(v,u),hit=[u-L0*cos(ac),v-L0*sin(ac),ac],rest=[32,-6,-1.25],Ks=[[d.hits[0]-.62,rest]]
 for(const h of d.hits)Ks.push([h-.21,[-6,-37,-2.5]],[h,hit,'in'],[h+.08,hit],[h+.26,[hit[0]-3,hit[1]+7,ac+.42]]);Ks.push([d.t+.85,rest]);return keyK(Ks,t)}
const ftilt=(d,t)=>{if(d.mv==='help')return 0;let a=0;const hs=d.mv==='toss'?[d.t-HOLDT]:d.hits;for(const h of hs){const q=t-h;a+=-.32*E(-.5,-.2,q)*(1-E(-.16,0,q))+.36*E(-.1,.02,q)*(1-E(.2,.6,q))}return a*d.d}
function fhands(d,cx,cy){if(d.mv==='help'){const w=where(d.knock.n),u=w.x-cx,v=w.y-27-cy;if(abs(u)<92&&w.kn&&w.kn.ph!=='back')return[[u-26*sign(u),v-9],[u-26*sign(u),v+9]];return[[d.d*22,-12+4*sin(T*9)],[-d.d*21,10]]}const[x,y,a]=fpose(d,T,cx,cy),m=(u,v)=>[d.d*u,v];if(d.mv==='shove')return[m(x-6,y-9),m(x-7,y+12)];if(d.mv==='horn')return[m(31,-6),m(23,4)];if(d.mv==='toss'){const o=T<d.t-HOLDT;return o?[m(x+17,y+12),m(x-17,y+12)]:[m(x,y),m(x-14,y+8)]}return[m(x+15*cos(a),y+15*sin(a)),m(x+2*cos(a),y+2*sin(a))]}
function drawProp(p,cx,cy,H,k){ // called while the ball is drawn, between its body and its hands
 const d=p.fight,w=d?d.w:p.wp;if(!w||p.kn||d?.mv==='help')return;if(w==='horn'){hornAt(cx,cy,p.d,d,p.k==='act');return}
 if(!d||p.k!=='act'){if(d?.mv==='toss'){push(cx,cy-50);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop();return}const h=[cx+H[0][0],cy+H[0][1]];push(h[0],h[1],0);c.scale(p.d,1);if(w==='lid')shield(p.n,.95);else{c.rotate(-1.75);WPN[w].f()}pop();return}
 if(d.mv==='toss'){if(T<d.t-HOLDT){const[x,y,a]=fpose(d,T,cx,cy);push(cx+x*d.d,cy+y,a*d.d);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop()}return}
 let[x,y,a]=fpose(d,T,cx,cy);{ // the prop sits in the near hand, also while the arm still swings over from the run
  const u=p.t0===undefined?1:E(p.t0,p.t0+.36,T),hx=H[0][0]*d.d,hy=H[0][1];if(d.w==='lid'){x=hx+6;y=hy+9}else{const c0=p.prev&&p.prev.d!==d.d?-1.39:-1.75;a=mix(c0,a,u);const l=mix(0,15,u);x=hx-l*cos(a);y=hy-l*sin(a)}}
 if(d.w!=='lid')for(const h of d.hits){const q=T-h;if(q>-.17&&q<.1){ // the trail of the swing
  const a1=a,a0=max(-2.4,a-1.5*(1-sat(q/.1))),R=WPN[d.w].L+16;push(cx+x*d.d,cy+y);c.scale(d.d,1);c.beginPath();c.arc(0,0,R,a0,a1);c.arc(0,0,R*.52,a1,a0,true);c.closePath();const g=c.createLinearGradient(R*cos(a0),R*sin(a0),R*cos(a1),R*sin(a1));g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.8)');c.fillStyle=g;c.fill();pop()}}
 else if(abs(T-d.t)<.12){push(cx+(x-30)*d.d,cy+y);for(const v of [-22,-4,14])line(-d.d*56,v,-d.d*6,v,'#ffffffcc',5);pop()}
 push(cx+x*d.d,cy+y);c.scale(d.d,1);c.rotate(a);if(d.w==='lid')shield(d.n);else WPN[d.w].f();pop()}
// the flash of a blow: a paper star, a ring and little stars
function bam(q,x,y,s=1){if(q<0||q>.75)return;if(q<.2){const r=(24+36*E(0,.07,q))*s,P=[];for(let i=0;i<20;i++){const a=i*PI/10+.15,z=i%2?r*.52:r*(.86+.28*rand(i*7));P.push(x+z*cos(a),y+z*sin(a))}push();alpha(1-E(.12,.2,q));poly(P,'#fff6c8',K,(1.6+3.4*E(.01,.07,q))*s);const Q=P.map((v,i)=>i%2?y+(v-y)*.6:x+(v-x)*.6);poly(Q,'#ffb52e');pop()}
 const e=1-exp(-6*q);if(q>.045)for(let i=0;i<7;i++){const a=i*TAU/7+.4,l=26*(1-q/.75)*s;line(x+cos(a)*(40+70*e)*s,y+sin(a)*(40+70*e)*s,x+cos(a)*(40+70*e+l)*s,y+sin(a)*(40+70*e+l)*s,K,9*(1-q));line(x+cos(a)*(40+70*e)*s,y+sin(a)*(40+70*e)*s,x+cos(a)*(40+70*e+l)*s,y+sin(a)*(40+70*e+l)*s,'#ffe27a',5*(1-q))}
 for(let i=0;i<4;i++){const a=-PI/2+(i-1.5)*.62;star(x+cos(a)*150*e*s,y+sin(a)*120*e*s+150*q*q,(11-8*q)*s,q*7+i,0)}}
const birds=(x,y,s=1)=>{for(let i=0;i<3;i++){const a=T*6.5+i*TAU/3;star(x+30*s*cos(a),y+9*s*sin(a),(8.5+1.6*sin(a))*s,T*4+i,0)}}
// ---------- the plan ----------
const EY=k=>roofY(k),HARD=['sleep','tug','push','brace','hang','reachout','hush','pull'],HOLEY=-58
const keysOf=(n,lv)=>{if(lv.crew?.[n])return lv.crew[n];const h=homeOf(n,lv);return[[-6,h[0],typeof h[0]==='string'?0:h[1],0,ALL.indexOf(n)%2?1:-1]]}
const VF=330
function camFor(lv,t){const a=camAt(lv.cam,t);let r=a;for(const d of lv.duels||[]){if(!d.close)continue;const k=E(d.hits[0]-(d.lead??2),d.hits[0]-(d.lead??2)+.8,t)*(1-E(d.t+(d.tail??1.4),d.t+(d.tail??1.4)+.9,t));if(k<=0)continue;const q=d.mv==='bop'?[d.zx-d.s*30,-120]:d.mv==='horn'?at(d.car,d.s*(FW[d.car]+20),-70):at(d.car,d.s*(FW[d.car]-20),d.ey+(d.cy??10));r=[mix(r[0],q[0],k),mix(r[1],q[1],k),exp(mix(Math.log(r[2]),Math.log(d.close),k))]}return r}
const busyAt=(lv,n,a,b)=>(lv.lines||[]).some(l=>l[1]===n&&l[0]<b&&l[0]+(l[3]??2.5)>a)
function canGo(lv,n,d,own){
 if(S.crew&&!S.crew.includes(n)||(lv.nofight||[]).includes(n))return null
 const j=(lv.news||[]).includes(n)?(lv.join?.[n]??0):-9,t=d.ram?d.ram+.25:d.hits[0];if(t<j+(d.ram?.6:2.4))return null
 const ks=keysOf(n,lv);let i=0;while(i<ks.length-1&&ks[i+1][0]<=t-.9)i++;const k=ks[i],nx=ks[i+1]
 if(typeof k[1]==='function'||HARD.includes(k[2])||nx&&nx[0]<d.t+.75)return null
 const pv=own.filter(q=>q.t<t).at(-1),nq=own.find(q=>q.t>t);if(nq&&nq.go<d.t+.7)return null
 const from=pv&&pv.t>k[0]&&pv.back>t-1.4?pv.spot:k[1];applyState(lv,max(0,t-.8));const P=[placeAt(n,from),...way(from,d.spot,{}).map(w=>w[1]()),placeAt(n,d.spot)];let len=0;for(let u=1;u<P.length;u++){const up=abs(P[u][1]-P[u-1][1])>abs(P[u][0]-P[u-1][0]);len+=hypot(P[u][0]-P[u-1][0],P[u][1]-P[u-1][1])/(VF*(up?.9:1))}
 let tr=0;const pk=ks[i-1];if(pk&&typeof pk[1]!=='function'&&!k[5]?.cut){applyState(lv,max(0,k[0]));const Q=[placeAt(n,pk[1]),...way(pk[1],k[1],{}).map(w=>w[1]()),placeAt(n,k[1])];for(let u=1;u<Q.length;u++){const up=abs(Q[u][1]-Q[u-1][1])>abs(Q[u][0]-Q[u-1][0]);tr+=hypot(Q[u][0]-Q[u-1][0],Q[u][1]-Q[u-1][1])/((k[5]?.v??VR)*(up?.75:1))}}
 const go=t-(d.mv==='toss'?HOLDT+.55:.75)-len-.05,lo=max(k[0]+tr+.15,pv?pv.t+.62:-9);if(go<lo||go<.2&&len>.1)return null;return{go,len,from}}
function makeDuel(lv,o){applyState(lv,max(0,o.t));const s=o.s,ey=o.car==='street'?0:EY(o.car),k=o.k??0,d={...o,d:s,k,ey,hits:o.hits||[o.t]},W=FW[o.car],g=GOAL[k];d.zx=s*(W+12)
 if(o.mv==='bonk'){d.fb=d.zx-s*68;d.hx=d.zx-s*4;d.gy=ey+g[0];d.hy=d.gy+g[1]}
 else if(o.mv==='shove'){d.zx=s*(W-2);d.fb=d.zx-s*64;d.w='lid';d.hx=d.zx;d.hy=ey-40}
 else if(o.mv==='swat'){d.zx=s*(W+48);d.fb=d.zx-s*73;d.hx=d.zx;d.hy=ey-66}
 else if(o.mv==='horn'){d.w='horn';d.fb=s*(W-68);d.zx=s*(W+34);d.hx=d.zx;d.hy=HOLEY}
 else if(o.mv==='bop'){d.ey=0;d.zx=o.x;d.fb=o.x-s*72;d.hx=o.x-s*8;d.hy=-72}
 else{d.fb=o.fb??s*(W-30);d.zx=o.x??s*(W+300)}
 d.spot=o.spot??(o.mv==='bop'?['street',d.fb,0]:o.mv==='horn'?[o.car,d.fb,0]:['^'+o.car,d.fb,0]);return d}
function tryDuel(lv,A,o){let best=null;for(const n of o.who||S.crew){if(!o.who&&(['za'].includes(n)||busyAt(lv,n,o.t-1.3,o.t+.7)))continue;const d=makeDuel(lv,o),g=canGo(lv,n,d,A.by[n]||[]);if(!g||!o.who&&g.len>3)continue;const cost=g.len+1.1*(A.by[n]||[]).length+.5*rand(ALL.indexOf(n)*7+lv.L*3+o.t*2);if(!best||cost<best.cost)best={cost,d,n,g}}return best?addDuel(lv,A,best.d,best.n,best.g):null}
function addDuel(lv,A,d,n,g){d.n=n;d.go=g.go;d.back=d.t+(d.rest??.95);d.w=d.mv==='shove'?'lid':d.mv==='horn'?'horn':d.w??(d.mv==='toss'?(lv.throws||['potato','boot2','can','sock','snow'])[floor(rand(d.t*13)*97)%(lv.throws||[1,2,3,4,5]).length]:ARMED[n]); A.list.push(d);(A.by[n]??=[]).push(d);A.by[n].sort((a,b)=>a.t-b.t);return d}
// the script of one ball with its fights worked in
function withDuels(n,lv,ds){const ks=keysOf(n,lv),ev=ks.map(k=>[k[0],0,k]);ds.forEach((d,i)=>{ev.push([d.go,1,[d.go,d.spot,0,2,d.d,{fight:d,v:VF}]]);const k=ks.filter(k=>k[0]<=d.t+.7).at(-1),nx=ks.find(k=>k[0]>d.t+.7),nd=ds[i+1];if(!(nx&&nx[0]<d.back+.7)&&!(nd&&nd.go<d.back+1.0)){const{jump,cut,dt,...op}=k[5]||{};ev.push([d.back,2,[d.back,k[1],k[2],k[3],k[4],{...op,wp:d.mv==='toss'?0:d.w,v:VF*.8}]])}});return ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(e=>e[2])}
