// ===================== Who knocks whom off the train =====================
// Nothing lets go of the train by itself. A zombie falls because somebody hit it, shoved it or threw something at it, and the picture shows
// the blow, the shock, the slipping hand and the fall. If nobody comes, it keeps climbing or runs out of breath behind the train.
// A duel: {t: the blow, hits:[...], n: who, mv: bonk|shove|swat|toss, car, zx: the zombie on the car, fb: the ball on the car, d: way it faces, w: prop, hx,hy: point of contact}
const WPN={ // toy props, drawn from the grip along +x. L: grip to the middle of what hits
 pan:{L:52,s:'pan',f(){line(0,0,36,0,K,12);line(0,0,36,0,WK,7);dot(53,0,21,'#6b7388',K,4.4);dot(53,0,14.5,'#4a5064');dot(47,-6,4.6,'#a9b3c6')}},
 mallet:{L:50,s:'bonk',f(){line(-4,0,50,0,K,12);line(-4,0,50,0,WD,7);box(34,-23,32,46,vert(-23,46,'#ff7a6a','#c8322a'),K,4.6,8);box(34,-23,32,9,BS,K,3,4);box(34,14,32,9,BS,K,3,4)}},
 broom:{L:56,s:'broom',f(){line(-12,0,44,0,K,10);line(-12,0,44,0,WD,5.6);poly([40,-10,46,-10,72,-22,74,20,46,10,40,10],'#f0c24a',K,4);for(const u of [-12,-3,6])line(50,u*.5,70,u*1.2,'#a86a1c',2.6);line(46,-10,46,10,RD,5)}},
 bat:{L:50,s:'bonk',f(){poly([-6,-5,22,-5,30,-11,70,-11,74,-6,74,8,70,12,30,12,22,5,-6,5],'#e8bf84',K,4.4);line(-4,0,18,0,'#3f7fd0',8);line(34,-2,66,-2,'#b98a50',2.6)}},
 stick:{L:58,s:'bonk',f(){line(-8,0,56,0,K,12);line(-8,0,56,0,'#e8bf84',7);curve([54,0,64,3,70,14,72,28],K,17);curve([54,0,64,3,70,14,72,28],'#2f3346',10);line(-8,0,6,0,'#2f3346',7)}},
 bread:{L:48,s:'broom',f(){blob([-8,-8,20,-11,58,-10,74,0,58,10,20,11,-8,8,-14,0],'#e0a04a',K,4.4,.5);for(const u of [8,24,40,56])line(u-4,-6,u+4,5,'#fff0c4',3.6)}},
 brolly:{L:52,s:'broom',f(){curve([-18,8,-22,0,-12,-4,0,0],K,9);curve([-18,8,-22,0,-12,-4,0,0],WD,4.6);blob([2,-6,30,-13,62,-7,76,0,62,7,30,13,2,6],'#3a5a9a',K,4.4,.5);line(8,0,70,0,'#8fb0e8',2.6);line(74,0,84,0,K,6)}},
 sword:{L:52,s:'bonk',f(){line(-12,0,8,0,K,11);line(-12,0,8,0,'#a83a2a',6);poly([12,-9,66,-8,80,0,66,8,12,9],'#d9a866',K,4.4);line(16,0,66,0,'#fff0c4',2.6);box(6,-19,9,38,BS,K,3.6,4)}},
 pin:{L:46,s:'bonk',f(){line(-8,0,76,0,K,12);line(-8,0,76,0,RD,7);box(14,-13,50,26,vert(-13,26,'#f4d8a4','#c89a5a'),K,4.4,9)}},
 pillow:{L:50,s:'soft',f(){blob([14,-24,44,-20,78,-26,72,0,78,26,44,20,14,24,20,0],'#fff6ea',K,4.6,.55);curve([26,-10,44,-7,62,-11],'#d8c8b8',3);for(const u of [-12,0,12])line(20,u,30,u*.6,'#7ab8ff',3.4)}},
 lid:{L:0,s:'lid',f(){}}}
const ARMED={ca:'stick',de:'pillow',jp:'sword',it:'pan',fr:'bread',pl:'mallet',ph:'broom',tr:'mallet',mx:'bat',kr:'mallet',gb:'brolly',eg:'sword',br:'pan',vn:'broom',se:'pillow',au:'bat',ng:'bat',sa:'brolly',th:'pan',id:'broom',co:'pan',ar:'bat',za:'mallet',in:'pin',us:'pin'}
const SHCOL={de:'#e8b428',se:'#3f7fd0',ar:'#7ac4f0',za:'#3a9a5a',ng:'#3a9a5a',mx:'#3a8a4a',gb:'#c8322a',eg:'#c8322a',sa:'#2f8a4a',kr:'#4a76c8',vn:'#d8322a',au:'#2f56a8'}
const shield=(n,k=1)=>{push(0,0,0,k);dot(0,0,13,SHCOL[n]||'#c8322a',K,5,38);c.beginPath();c.ellipse(-1,0,7,29,0,0,TAU);paint(null,'#fff0c4',3.6);dot(7,0,8,BS,K,3.6,10);pop()}
const THROWN={pumpkin(){dot(0,0,21,'#f08a2e',K,4.4,18);dot(0,0,8,null,'#b85a14',3,17);line(0,-17,4,-27,K,8);line(0,-17,4,-26,'#5a8a3a',4)},melon(){dot(0,0,22,'#4a9a4a',K,4.4,19);curve([-14,-10,-8,0,-14,10],'#2a6a34',4);curve([4,-16,10,0,4,16],'#2a6a34',4)},boot(){poly([-14,-22,6,-22,8,2,24,6,24,18,-14,18],'#8a5230',K,4.4);line(-14,-14,6,-14,BS,4)},can(){box(-14,-18,28,36,'#c4cede',K,4,5);box(-14,-7,28,15,RD,K,3)},snow(){dot(0,0,19,'#ffffff',K,4);dot(-5,-6,6,'#dcecff')},football(){dot(0,0,18,'#fff',K,4.4);poly([-6,-5,6,-5,4,7,-4,7],K)},cone(){for(let i=0;i<4;i++)poly([-13+i*2,-14+i*9,13-i*2,-14+i*9,8-i*2,-2+i*9,-8+i*2,-2+i*9],i%2?'#8a5230':'#a86a3a',K,3.4)},pot(){dot(0,0,20,'#6b7388',K,4.4,17);line(-26,-6,26,-6,K,8);line(-26,-6,26,-6,'#4a5064',4)}}
const HOLDT=.5 // seconds a thrown thing is in the air
const keyK=(Ks,t)=>{if(t<=Ks[0][0])return Ks[0][1];for(let i=1;i<Ks.length;i++)if(t<Ks[i][0]){const[a,A]=Ks[i-1],[b,B,ea]=Ks[i];let u=(t-a)/(b-a);u=ea==='in'?u**1.5:ea==='lin'?u:u*u*(3-2*u);return A.map((v,j)=>mix(v,B[j],u))}return Ks.at(-1)[1]}
const lunge=(d,t)=>d.mv==='shove'?42*E(-.1,.1,t-d.t)*(1-E(.35,.95,t-d.t))-9*E(-.36,-.18,t-d.t)*(1-E(-.1,.06,t-d.t)):d.mv==='toss'?10*E(-HOLDT-.12,-HOLDT+.04,t-d.t)*(1-E(-HOLDT+.2,0,t-d.t)):0
// where the prop is now, measured from the middle of the ball, x towards the zombie: [x,y,angle]
function fpose(d,t,cx,cy){
 if(d.mv==='shove'){const g=[36,-3,0];return keyK([[d.t-.4,g],[d.t-.16,[31,-1,-.1]],[d.t+.04,[47,-5,.06],'in'],[d.t+.34,[47,-5,.06]],[d.t+.8,g]],t)}
 if(d.mv==='toss'){const h=[2,-50,0];return keyK([[d.t-HOLDT-.5,h],[d.t-HOLDT-.12,[-13,-49,-.3]],[d.t-HOLDT,[13,-49,.2],'in'],[d.t-HOLDT+.2,[34,-24,.6]],[d.t-HOLDT+.7,[24,-8,0]]],t)}
 const H=at(d.car,d.hx,d.hy),u=(H[0]-cx)*d.d,v=H[1]-cy,L0=WPN[d.w].L,ac=atan2(v,u),hit=[u-L0*cos(ac),v-L0*sin(ac),ac],rest=[32,-6,-1.25],Ks=[[d.hits[0]-.62,rest]]
 for(const h of d.hits)Ks.push([h-.21,[-6,-37,-2.5]],[h,hit,'in'],[h+.08,hit],[h+.26,[hit[0]-3,hit[1]+7,ac+.42]]);Ks.push([d.t+.85,rest]);return keyK(Ks,t)}
const ftilt=(d,t)=>{let a=0;const hs=d.mv==='toss'?[d.t-HOLDT]:d.hits;for(const h of hs){const q=t-h;a+=-.32*E(-.5,-.2,q)*(1-E(-.16,0,q))+.36*E(-.1,.02,q)*(1-E(.2,.6,q))}return a*d.d}
function fhands(d,cx,cy){const[x,y,a]=fpose(d,T,cx,cy),m=(u,v)=>[d.d*u,v];if(d.mv==='shove')return[m(x-6,y-9),m(x-7,y+12)];if(d.mv==='toss'){const o=T<d.t-HOLDT;return o?[m(x+17,y+12),m(x-17,y+12)]:[m(x,y),m(x-14,y+8)]}return[m(x+15*cos(a),y+15*sin(a)),m(x+2*cos(a),y+2*sin(a))]}
function drawProp(p,cx,cy,H,k){ // called while the ball is drawn, between its body and its hands
 const d=p.fight,w=d?d.w:p.wp;if(!w)return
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
// ---------- the plan: who can be there in time, where the camera is looking ----------
const EY=k=>roofY(k),HARD=['sleep','tug','push','brace','hang','reachout','hush','pull']
const GOAL={0:[94,-68],1:[94,-70],2:[109,-99],3:[125,-105],4:[94,-60]} // feet below the edge when the hands are on it, and the top of the head above the feet
const keysOf=(n,lv)=>{if(lv.crew?.[n])return lv.crew[n];const h=homeOf(n,lv);return[[-6,h[0],typeof h[0]==='string'?0:h[1],0,ALL.indexOf(n)%2?1:-1]]}
const VF=330
function camFor(lv,t){const a=camAt(lv.cam,t);let r=a;for(const d of lv.duels||[]){if(!d.close)continue;const k=E(d.hits[0]-(d.lead??2.1),d.hits[0]-(d.lead??2.1)+.8,t)*(1-E(d.t+(d.tail??1.5),d.t+(d.tail??1.5)+.9,t));if(k<=0)continue;const q=d.cam||at(d.car,d.zx-d.d*(d.mv==='shove'?20:26),d.ey+(d.cy??22));r=[mix(r[0],q[0],k),mix(r[1],q[1],k),exp(mix(Math.log(r[2]),Math.log(d.close),k))]}return r}
const busyAt=(lv,n,a,b)=>(lv.lines||[]).some(l=>l[1]===n&&l[0]<b&&l[0]+(l[3]??2.5)>a)
// tries to put ball n on the car for a blow at time t. returns the time it has to leave, or null
function canGo(lv,n,d,own){
 if(S.crew&&!S.crew.includes(n)||(lv.nofight||[]).includes(n))return null
 const j=(lv.news||[]).includes(n)?(lv.join?.[n]??0):-9,t=d.hits[0];if(t<j+2.4)return null
 const ks=keysOf(n,lv);let i=0;while(i<ks.length-1&&ks[i+1][0]<=t-.9)i++;const k=ks[i],nx=ks[i+1]
 if(typeof k[1]==='function'||HARD.includes(k[2])||nx&&nx[0]<d.t+.75)return null
 const pv=own.filter(q=>q.t<t).at(-1),nq=own.find(q=>q.t>t);if(nq&&nq.go<d.t+.7)return null
 const from=pv&&pv.t>k[0]&&pv.back>t-1.4?pv.spot:k[1];applyState(lv,max(0,t-.8));const P=[placeAt(n,from),...way(from,d.spot,{}).map(w=>w[1]()),placeAt(n,d.spot)];let len=0;for(let u=1;u<P.length;u++){const up=abs(P[u][1]-P[u-1][1])>abs(P[u][0]-P[u-1][0]);len+=hypot(P[u][0]-P[u-1][0],P[u][1]-P[u-1][1])/(VF*(up?.9:1))}
 let tr=0;const pk=ks[i-1];if(pk&&typeof pk[1]!=='function'&&!k[5]?.cut){applyState(lv,max(0,k[0]));const Q=[placeAt(n,pk[1]),...way(pk[1],k[1],{}).map(w=>w[1]()),placeAt(n,k[1])];for(let u=1;u<Q.length;u++){const up=abs(Q[u][1]-Q[u-1][1])>abs(Q[u][0]-Q[u-1][0]);tr+=hypot(Q[u][0]-Q[u-1][0],Q[u][1]-Q[u-1][1])/((k[5]?.v??VR)*(up?.75:1))}}
 const go=t-(d.mv==='toss'?HOLDT+.55:.75)-len-.05,lo=max(k[0]+tr+.15,pv?pv.t+.62:-9);if(go<lo||go<.2&&len>.1)return null;return{go,len,from}}
const SPOTS={hosp:[-92,92],kitch:[-92,92],store:[-92,92],crane:[-108,108],map:[-92,92],bunk:[-92,92],sig:[-80,80],cab:[-80,80],cart2:[-50,50]}
const roofUsers=(lv,t,car,x,own)=>{for(const f in STN){const s=STN[f];if(s[6]&&s[0]===car&&L>=s[5]&&abs(stX(f)-(s[3]*20)-x)<50&&!lv.noflip)return true}for(const n of S.crew){if(n===own)continue;const w=where(n,t);if(!w)continue;const p=at(car,x,EY(car));if(abs(w.x-p[0])<48&&abs(w.y-p[1])<40)return true}return car==='hosp'&&abs(x)<34}
function makeDuel(lv,o){ // o: t, mv, car, zx, d, n?, k, hero...  fills in the geometry
 applyState(lv,max(0,o.t));const ey=o.ey??EY(o.car),k=o.k??0,d={...o,k,ey,hits:o.hits||[o.t]}
 if(o.mv==='bonk'){const g=GOAL[k];d.fb=o.fb??o.zx-o.d*68;d.hx=o.zx+o.d*-4;d.gy=ey+g[0];d.hy=o.hy??d.gy+g[1]}
 else if(o.mv==='shove'){d.fb=o.zx-o.d*64;d.w='lid';d.hx=o.zx;d.hy=ey-40}
 else if(o.mv==='swat'){d.fb=o.zx-o.d*73;d.hx=o.zx;d.hy=ey-(o.up??46)}
 else{d.fb=o.fb??o.zx}
 d.spot=o.spot??['^'+o.car,d.fb,0];if(o.ey!==undefined)d.spot=[o.car,d.fb,0];return d}
function onScreen(lv,t,x,y,mx=230){const q=camFor(lv,t),X=960+(x-q[0])*q[2],Y=540+(y-q[1])*q[2];return X>mx&&X<1920-mx&&Y>190&&Y<1010}
function pickDuel(lv,A,o){ // the first moment between o.a and o.b when somebody can do it well
 for(let t=o.a;t<=o.b;t+=.25){if(t>lv.dur-1.6||(lv.quiet||[]).some(q=>t>q[0]&&t<q[1])||A.list.some(q=>abs(q.t-t)<(q.hero?2.3:o.gap??1.25)&&(!q.hero||t>q.hits[0]-2.3)))continue;let best=null
  applyState(lv,t);const cars=(o.cars||CARS).filter(k=>has(k)&&k!=='cart2'&&!PST[k]?.loose&&(PST[k]?.k??1)>=1)
  for(const car of cars){if(A.list.some(q=>q.car===car&&abs(q.t-t)<2.2))continue
   for(const zx of [-62,-20,22,64])for(const dd of [1,-1]){const fb=zx-dd*(o.mv==='bonk'?68:o.mv==='swat'?73:64),lim=SPOTS[car];if(o.mv!=='toss'&&(fb<lim[0]||fb>lim[1]))continue;if(o.way&&dd!==o.way)continue
    applyState(lv,t);const p=at(car,zx,EY(car));if(!onScreen(lv,t,p[0],p[1]))continue;applyState(lv,t-1.1);const p2=at(car,zx,EY(car));if(!onScreen(lv,t-1.1,p2[0],p2[1],120))continue;applyState(lv,t+.8);if(!onScreen(lv,t+.8,...at(car,zx,EY(car)),60))continue
    const d=makeDuel(lv,{...o,t,car,zx,d:dd,hits:null});if(o.mv==='toss')d.fb=zx,d.spot=['^'+car,zx,0]
    for(const n of o.who||S.crew){if(['us','in'].includes(n)||busyAt(lv,n,t-1.3,t+.7))continue;const own=A.by[n]||[];const g=canGo(lv,n,d,own);if(!g)continue;if(g.len>2.6)continue;applyState(lv,t-.5);if(roofUsers(lv,t-.5,car,d.fb,n)||o.mv==='shove'&&[30,80].some(q=>S.crew.some(m=>{if(m===n)return false;const w=where(m,t-.4),p=at(car,zx+dd*q,EY(car));return w&&abs(w.x-p[0])<44&&abs(w.y-p[1])<46})))continue
     const cost=g.len+1.1*own.length+.5*rand(ALL.indexOf(n)*7+lv.L*3+t*2)+(abs(zx)>50?.1:0);if(!best||cost<best.cost)best={cost,d,n,g}}}}
  if(best){return addDuel(lv,A,best.d,best.n,best.g)}}
 return null}
function addDuel(lv,A,d,n,g){d.n=n;d.go=g.go;d.back=d.t+(d.rest??.95);d.w=d.mv==='shove'?'lid':d.w??(d.mv==='toss'?(lv.throws||['pumpkin','boot','melon','can','pot'])[floor(rand(d.t*13)*97)%(lv.throws||[1,2,3,4,5]).length]:ARMED[n]);if(d.mv==='toss'&&n==='ar'&&!lv.throws)d.w='football'
 A.list.push(d);(A.by[n]??=[]).push(d);A.by[n].sort((a,b)=>a.t-b.t);return d}
// the script of one ball with its fights worked in
function withDuels(n,lv,ds){const ks=keysOf(n,lv),ev=ks.map(k=>[k[0],0,k]);ds.forEach((d,i)=>{ev.push([d.go,1,[d.go,d.spot,0,2,d.d,{fight:d,v:VF}]]);const k=ks.filter(k=>k[0]<=d.t+.7).at(-1),nx=ks.find(k=>k[0]>d.t+.7),nd=ds[i+1];if(!(nx&&nx[0]<d.back+.7)&&!(nd&&nd.go<d.back+1.0)){const{jump,cut,dt,...op}=k[5]||{};ev.push([d.back,2,[d.back,k[1],k[2],k[3],k[4],{...op,wp:d.mv==='toss'?0:d.w,v:VF*.8}]])}});return ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(e=>e[2])}
