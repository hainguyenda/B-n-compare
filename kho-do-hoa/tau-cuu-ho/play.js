// ===================== The player: turns the story into pictures =====================
let S=null,START=[0],DUR=0,KB=[],bare=0,clean=0 // clean: vertical Shorts crop the sides, so only the boss bar stays
// a camera key is [t,x,y,zoom] or [t,'pod',dx,dy,zoom]: it then stays with that pod while the wheel turns
const camKey=k=>typeof k[1]==='string'?(()=>{const p=pod(k[1]);return[p[0]+k[2],p[1]+k[3],k[4]]})():[k[1],k[2],k[3]]
const camAt=(ks,t)=>{let i=0;while(i<ks.length-1&&t>=ks[i+1][0])i++;const a=camKey(ks[i]);if(t<ks[0][0]||i===ks.length-1)return a;const b=camKey(ks[i+1]),u=E(ks[i][0],ks[i+1][0],t);return a.map((v,j)=>j===2?exp(mix(Math.log(v),Math.log(b[2]),u)):mix(v,b[j],u))}
// ---------- Subscribe card for people on a TV: a real QR code of https://www.youtube.com/@CountriesByKai (version 3, level M) ----------
// 29 modules + 4 blank modules on every side, plain black on white, whole pixels (m = pixels of one module), nothing drawn over it
const QR='11111110010111100111001111111|10000010111110011111101000001|10111010001100001001001011101|10111010000010101000001011101|10111010100100110111001011101|10000010001101010011101000001|11111110101010101010101111111|00000000011111100110000000000|10101010011011001000100010010|00010100001110011100101001001|01011010101010100010100000111|01100001010001100100100010010|10010010011100100001111001011|11101000000111001100011101001|10010011010000100110010101011|00000001110111011111101001010|01000111000000101100111101011|00011001110010001000101001101|10011011110111000100111100011|01100101011000010110000001010|10110010111010011100111110000|00000000110101001111100010111|11111110000010101001101011011|10000010001001100110100011001|10111010111100100100111110011|10111010001101101000000010111|10111010110100001101110111001|10000010010000011100100010010|11111110100111100101101111011'.split('|')
function qrCard(x,y,k,m=13,from=1){if(k<=0)return;const q=13,S=(QR.length+8)*q,W=S+26,H=S+215,cx=W/2,z=m/q;push(round(x+(1-k)*(from>0?1960-x:-x-W*z-40)),round(y),0,z)
 box(6,12,W,H,'#0006',null,0,14);plaque(0,0,W,H);label('Watching on TV?',cx,45,58,'#ffd24a',K,11,'center',F1);label('Scan to join our next survival!',cx,97,35.5,'#fff',K,8,'center',F1)
 box(8,125,S+10,S+10,K,null,0,8);c.fillStyle='#fff';c.fillRect(q,10*q,S,S);c.fillStyle='#000';c.beginPath();QR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1'){let n=1;while(r[i+n]==='1')n++;c.rect((5+i)*q,(14+j)*q,n*q,q);i+=n}});c.fill()
 label('Every subscriber helps',cx,640,30,'#fff',K,7,'center',F1);label('our little channel grow.',cx,671,30,'#fff',K,7,'center',F1);pop()}
const F1='Lilita'
function plaque(x,y,w,h,col=['#1f8f88','#0c5054']){ // enamelled train sign: gold edge, cream line, two bolts
 box(x,y+6,w,h,'#12080a88',null,0,16);box(x,y,w,h,vert(y,h,'#ffe08a','#f0a82a','#b8741c'),K,5,16);box(x+7,y+7,w-14,h-14,vert(y,h,...col),K,3,11);c.save();c.beginPath();c.roundRect(x+9,y+9,w-18,h-18,9);c.clip();box(x,y,w,h*.44,'#ffffff1e');c.restore();for(const u of [x+17,x+w-17])dot(u,y+h/2,4,'#ffe08a',K,1.8)}
function cog(x,y,r,a=0){push(x,y,a);const q=[];for(let i=0;i<8;i++){const b=i*PI/4;for(const [u,z] of [[-.2,1],[-.14,1.28],[.14,1.28],[.2,1]])q.push(r*z*cos(b+u),r*z*sin(b+u))}poly(q,'#f0a82a',K,3.4);dot(0,0,r*.45,'#0c5054',K,3);pop()}
function hud(lv,o){
 if(o<=0)return;if(!clean){push(18,-150*(1-o));cog(38,80,25,DIST*.004);plaque(44,26,470,104);box(60,40,92,76,vert(40,76,'#fff2c4','#ffc23a'),K,3.4,10);label(lv.tag||'LEVEL',106,56,19,'#7a2a12',null,0,'center',F1);label(lv.num,106,88,lv.num.length>2?35:48,'#d8321e',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,166,63,lv.title.length>17?28:34,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',167,100,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-150*(1-o));plaque(1490,26,404,104);label('LEFT BEHIND',1516,58,24,'#ffe9b8',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1868,58,31,'#fff',K,6,'right',F1)
 {const u=sat((START[lv.i]+T-START[1])/(START[LV.length-1]-START[1]+10)),x0=1522,x1=1826,x=mix(x0,x1,u);line(x0,102,x1,102,K,9);line(x0,102,x1,102,'#6a4424',4);line(x0,102,x,102,'#ffd24a',4);for(let i=0;i<=15;i++)line(mix(x0,x1,i/15),96,mix(x0,x1,i/15),108,K,2.4);push(1851,100);poly([-15,-2,0,-17,15,-2],RD,K,3);box(-11,-2,22,15,CR,K,3);pop();push(x,97);box(-13,-8,18,13,'#a8dc26',K,2.6,3);box(2,-15,8,20,TL,K,2.6,2);dot(-8,6,3.6,'#fff',K,2);dot(5,6,3.6,'#fff',K,2);pop()}pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,74,['#8a2432','#430f1c']);label(b.name,1004,51,27,'#ffd9b0',K,6,'center',F1);box(646,70,716,16,'#1a0a12',K,3,7);if(h>.005)box(648,72,712*h,12,vert(72,12,'#ffb0a0','#ff3a4a','#b0123a'),null,0,5);pop()}}
}
// between two levels a carriage of the train rushes past the camera. k: 1 = it covers the picture; side -1 it is coming, 1 it is leaving
function carriage(k,side){if(k<=.001)return;const w=2500,x=side<0?-w*(1-k)-290:-290+w*(1-k);push(x,0);box(0,-20,w,1120,vert(-20,1120,TL,TL,TD),K,12);box(0,700,w,64,CR,K,8);box(0,722,w,18,BS,K,4);for(let i=0;i<6;i++){const u=60+i*405;box(u,130,330,440,K,null,0,54);box(u+10,140,310,420,vert(140,420,'#ffe9a0','#ffb04a','#d8702a'),BS,9,46);poly([u+20,150,u+110,150,u+60,300,u+20,420],RD,K,6);poly([u+310,150,u+220,150,u+270,300,u+310,420],RD,K,6);push(u+165,470);const n=ALL[(i*7+(S?.i??0)*3)%25];ball(n,0,60,82,1,{mood:3,ns:1});pop();box(u,552,330,26,WD,K,6,6)}for(let i=0;i<60;i++)dot(20+i*42,806,7,BS,K,3);box(0,980,w,120,TK,K,8);for(let i=0;i<9;i++){const u=130+i*290;dot(u,1050,108,'#3c3a4c',K,10);dot(u,1050,78,'#1f1c2c',K,5);for(let j=0;j<4;j++){const q=j*PI/4+T*9;line(u-74*cos(q),1050-74*sin(q),u+74*cos(q),1050+74*sin(q),'#ffce5a',12)}}pop()}
function levelCard(lv){
 if(T<.6&&lv.i>1)carriage(1-sat((T-.1)/.48)**1.6,1);if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#2a100cde');for(const y of [362,706]){box(0,y,1920,14,BS,K,4);for(let i=0;i<49;i++)box(i*40-((T*60)%40),y+16*(y<500?1:-1)-2,18,8,'#ffe08a55')}cog(150,540,92,T*.8);cog(1770,540,92,-T*.8);pop()
 push(960,484,0,(1+1.1*(1-q)**2));alpha(q*f);label('LEVEL '+lv.num,0,0,170,'#ffc93a',K,26,'center',F1);pop()
 push(960,606,0,1);alpha(E(.7,.95,T)*f);label(lv.title,0,0,72,'#fff',K,15,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*230,800-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,52,i%2?-1:1,{mood:3,ns:1,gear:HATS[n]||0});label(NAME[n],0,50,30,'#fff',K,8,'center',F1);pop()})
}
function showNew(lv){
 for(const [t0,name,sub,b] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t)
  c.font='52px '+F1;const w=max(480,c.measureText(name).width+190);push(960,(lv.boss?212:186)-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#c23a2e','#7a1c1c']);box(-w/2+16,-30,92,sub?66:54,'#ffd24a',K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#a5321e',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,'#ffe08a',K,5,'left',F1);pop()
  if(b){const X=960+(b[0]+b[2]/2-cam.x)*cam.z,Y=540+(b[1]+b[3]/2-cam.y)*cam.z,g=sat((t-.25)/.15)*f,r=1+.5*(1-sat((t-.25)/.25))**2;if(g>0){push(X,Y,0,r);alpha(g*(.8+.2*sin(T*13)));const p=b[2]/2*cam.z+14,z=b[3]/2*cam.z+14,m=min(46,p*.5,z*.5);for(const e of [-1,1])for(const u of [-1,1]){const P=[e*p,u*(z-m),e*p,u*z,e*(p-m),u*z];pathL(P,K,15);pathL(P,BS,9);pathL(P,'#fff6ea',3)}pop()}}
 }
 for(const [t0,text,good,wy] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.65,1.9,t);const under=(lv.show||[]).some(r=>r[0]<t0+1.9&&r[0]+2.6>t0);push(960,wy??(under?320:250)+(lv.boss?18:0),good?0:.012*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+120;poly([-w/2-34,-40,w/2+34,-46,w/2+14,42,-w/2-14,46],good?vert(-44,88,'#35a86a','#17603f'):vert(-44,88,'#ff5a40','#a5201e'),K,6);label(text,0,2,66,'#fff',K,12,'center',F1);pop()}
 if(lv.qr){const [t0,t1,sd]=lv.qr;if(T>t0&&T<t1){const k=E(t0,t0+.4,T)*(1-E(t1-.35,t1,T));sd<0?qrCard(26,150,k,13,-1):qrCard(1386,150,k)}}
 if(lv.cta){const [t0,a,b]=lv.cta,t=T-t0,D=lv.cta[3]??4.6;if(t>0&&t<D){const q=E(0,.35,t)*(1-E(D-.35,D,t));push(1894,1052+190*(1-q),-.012);const w=560;line(-w+60,-150,-w+60,40,K,20);line(-w+60,-150,-w+60,40,'#8b97b0',13);line(-70,-150,-70,40,K,20);line(-70,-150,-70,40,'#8b97b0',13);plaque(-w,-142,w,112);label(a,-w/2,-107,32,'#fff',K,7,'center',F1);label(b,-w/2,-64,40,'#ffd24a',K,8,'center',F1);push(-w+34,-146,.3*sin(T*9)*exp(-((t-.6)%1.6)*2));bell(0,14,34);pop();pop()}}
}
function talk(lv){
 for(const [t0,n,text,len] of lv.lines||[]){const t=T-t0,D=len??2.5;if(t<0||t>D)continue;const p=S.spot(n);if(!p)continue
  const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-(p.top??54)-(p.air||0)-cam.y)*cam.z-12,q=sat(t/.13),f=1-E(D-.2,D,t);c.font='37px '+F1;const w=c.measureText(text).width+52,bx=clean?clamp(X,w/2+232,1688-w/2):clamp(X,w/2+20,1900-w/2),by=clamp(Y-46,190,1020)
  push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-68,w,66,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint('#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],'#fff',K,5);box(a-14,-12,28,9,'#fff');label(text,0,-34,37,'#2a1430',null,0,'center',F1);pop()}
}
// ---------- One picture ----------
const TV=(v,t,d)=>typeof v==='function'?v(t):v??d
function applyState(lv,t){ // everything about the train at one moment, worked out from the level
 T=t;L=lv.L;CARS=TV(lv.cars,t)||carsOf(L,lv.addCars,lv.cutCars);PST={...lv.pst?.(t)};if(L>=9)PST.map={torn:L>9?2:1,...PST.map};if(L>=14)PST.store={open:1,empty:1,...PST.store};for(const k in lv.build||{}){const b=lv.build[k];PST[k]={...PST[k],k:sat((t-b)/.6)}}
 DISTat=q=>lv.X0+distT(lv,q);DIST=DISTat(t);SPD=spdT(lv,t);BR=(lv.br||[]).map(b=>[b[0]+lv.X0,b[1]+lv.X0]);FIX=(lv.fix||[]).map(f=>[f[0],f[1]+lv.X0,f[2],f[3],f[4]]);SCN=TV(lv.scene,t,'wood');HILLK=TV(lv.hillk,t,1);SHEER=TV(lv.sheer,t,0);TR2=TV(lv.tr2,t,0);R2E=(lv.r2end??1e9)+lv.X0;TUN=(lv.tun||[]).map(b=>[b[0]+lv.X0,b[1]+lv.X0]);S0L=lv.nolamp?1:0;STG=TV(lv.stage,t,null)
 SIG=TV(lv.sig,t,'g');CRN=lv.crn?.(t)||{};PUMP=TV(lv.pump,t,1);FIRE=TV(lv.fire,t,1);WHI=TV(lv.whi,t,0);BRK=TV(lv.brk,t,0);CRN.turn??=0}
function setup(i){const lv=LV[i],q=T;S={i,lv,tracks:{},Z:[],shots:[],kills:[],duels:[]};lv.duels=[];FIRED={};
 const crew=ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n));S.crew=crew.filter(n=>!(lv.missing||[]).includes(n));for(const n of S.crew)S.tracks[n]=track(n,lv)
 Object.assign(S,simulate(lv));applyState(lv,0)
 S.count=()=>ALL.filter(n=>JOIN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);if(p)return{x:p[0],y:p[1],top:p[2]}}const w=S.tracks[n]&&where(n);return w?{x:w.x,y:w.y,air:0}:null};T=q}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const d of S.duels){const q=T-d.t;if(q>=0&&q<.6)a+=(d.hero?7:3)*exp(-9*q)}return min(a,24)}
function props(roof){for(const k in STN){const s=STN[k];if(!!s[6]!==roof||!has(s[0])||(PST[s[0]]?.k??1)<1||L<(s[5]||0)||S.lv.noflip&&roof)continue;const [x,y]=stAt(k);push(x,y,pod(s[0])[2],s[3],1);THING[s[2]](k);pop()}}
function train(lv,t,sil){ // the whole train with everybody in it
 for(const f in STN)if(STN[f][6]){let b=9;for(const s of S.shots)if(s.f===f&&t>=s.t0)b=t-s.t0;for(const q of lv.xfire||[])if(q[1]===f&&t>=q[0])b=min(b,t-q[0]);FIRED[f]=b}
 links();const pods=podOrder();for(const k of pods)podBack(k);const top=[];if(!sil){props(false);lv.under?.(t)
  for(const n of S.crew){if(lv.hide?.(n,t))continue;const w=where(n);const o=lv.look?.(n,t);if(w.fight&&w.k==='act')continue;if(w.top)top.push([n,w,o]);else crewBall(n,w,o)}}
 lv.inside?.(t);for(const k of pods)podFront(k);toplamps();lv.fit?.(t);if(sil){if(!lv.nocrane)craneArm();return}props(true);for(const [n,w,o] of top)crewBall(n,w,o);if(!lv.nocrane)craneArm()}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;c=ctxMain;applyState(lv,t);F=round(t*60)
 const cm=HCAM||camFor(lv,t);cam={x:cm[0],y:cm[1],z:cm[2]};if(!HCAM){cam.x+=5*sin(t*.5)/cam.z;cam.y+=(4*sin(t*.63+1)+(SPD>30?1.1*sin(t*21):0))/cam.z;const p=lv.punch?.(t)||0;cam.z*=1+p;if(lv.camslope)cam.y+=SHEER*cam.x}
 const q=shaking(lv),p=typeof lv.pal==='function'?lv.pal(t):lv.pal,G=TV(lv.gap,t,null),g0=G?G[0]+lv.X0:1e9,g1=G?G[1]+lv.X0:1e9
 push(960,540,(lv.roll?.(t)??0));const rl=lv.roll?1.12:1;c.scale(rl,rl);c.translate(-960,-540);sky(p,lv.skyO?.(t)||{})
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,0,cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){ground();rails(1e9,1e9);silh(lv,t,p);pop();pop();weather({leaves:.5});return}
 scenery(1);lv.far?.(t);ground();lv.deep?.(t);trestle(g0,g1);scenery(0);tunnel(0);rails2(TR2);lv.behind?.(t);drawHorde(0);rails(g0,g1);drawHorde(1);lv.back?.(t);train(lv,t);drawHorde(2);drawFighters();lv.mid?.(t);drawShots();lowRows(lv.nolow);tunnel(1);lv.front?.(t);pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||[])}
 near(TV(lv.near,t,0));weather(lv.wx?.(t)||{});pop();lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((1-q*2)*.75);box(0,0,1920,1080,'#fff4e0');pop()}})
 lv.over?.(t);if(bare)return;finish(lv,t)}
function finish(lv,t){hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv);if(lv.wrap!==0&&t>lv.dur-.45)carriage(sat((t-lv.dur+.45)/.43)**.7,-1)}
let ctxMain=null
let DK=null
function darkness(d,L0){
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(4,6,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1);for(const n in JOIN){const i=LV.findIndex(l=>(l.news||[]).includes(n));JOIN[n]=i<0?LV.length-2:i}
LV.forEach((lv,i)=>{lv.X0=lv.X0??i*30000})
{let k=0;LV.forEach((lv,i)=>{KB[i]=k;if(!lv.nohud&&!lv.hook){setup(i);k+=S.kills.length}});S=null}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
const clipAt=(lv,t)=>{let a=0;for(const h of lv.hook){if(t<a+h[2])return[h[0],h[1]+t-a,a,h];a+=h[2]}const h=lv.hook.at(-1);return[h[0],h[1]+h[2],a-h[2],h]}
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){tidy();clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();const q=t-START[i];if(LV[i].hook){const [j,u,a0,h]=clipAt(LV[i],q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(LV[i],q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'rescue-train',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,'flip',0,0]),kills:S.Z.filter(z=>z.tk>0&&z.tk<lv.dur).map(z=>[z.tk,z.how,0]).sort((a,b)=>a[0]-b[0]),duels:S.duels.map(d=>[d.t,d.mv,d.mv==='toss'?'toss':WPN[d.w].s,d.hits.length>1?d.hits[0]:0,d.hero?1:0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}
