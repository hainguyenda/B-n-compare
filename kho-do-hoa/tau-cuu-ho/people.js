// ===================== Who works where =====================
const STN={ // place: car, x of the thing, kind, side it faces, height above the floor, first level, roof
 pump:['loco',-46,'none',1],drive:['loco',-28,'throttle',1],stoke:['loco',-64,'shovel',1],tow:['cart2',-46,'none',1],
 bed:['hosp',30,'bed',1],cabin:['hosp',-58,'kettle',-1],stove:['kitch',62,'stove',1],dough:['kitch',-62,'bowl',-1],shelf:['store',-62,'box',-1],chest:['store',52,'chest',1],
 winch:['crane',-58,'winch',1],mapw:['map',8,'pointer',1],globe:['map',74,'globe',1],bunkl:['bunk',62,'wheel',1],sigl:['sig',14,'levers',1],brake:['cab',62,'brake',1],
 f1:['hosp',-64,'flip',-1,0,4,1],f2:['store',-88,'flip',-1,0,5,1],f3:['map',-54,'flip',-1,0,7,1],f4:['bunk',-84,'flip',-1,0,9,1],f0:['kitch',-60,'flip',-1,0,4,1],f5:['kitch',46,'flip',1,0,10,1]}
const stUp=k=>k==='drive'?(STAGE()==='big'?40:0):k==='stoke'?(STAGE()==='big'?34:0):0
const stX=k=>{const s=STN[k];if(s[0]==='loco'&&STAGE()==='big')return k==='drive'?-10:-58;if(k==='f2'&&PST.store?.open)return -50;return s[1]}
const stFloor=k=>{const s=STN[k];return s[6]?roofY(s[0]):FL(s[0])-stUp(k)}
const stAt=k=>at(STN[k][0],stX(k),stFloor(k))
const stBall=k=>{const s=STN[k],d=k==='pump'?0:k==='tow'?0:37;return at(s[0],stX(k)-d*s[3],stFloor(k))}
let FIRED={} // seconds since each flipper last threw
const flipAng=k=>{const q=FIRED[k]??9;return q<.1?mix(.42,-.8,q/.1):q<.5?mix(-.8,.42,E(.12,.5,q)):.42+.03*sin(T*3)}
const PLACE={
 none:()=>{const a=pumpA(),g=l=>[(3-l*cos(a))*CS+46,7+(-114-l*sin(a)-7)*CS+47];return[g(34),g(20)]},
 throttle:()=>{const a=.5*sin(T*1.1),w=sat(WHI*1.3);return[[mix(2+16*sin(a),-6,w),mix(-26-16*cos(a),-62,w)],[-4,-14]]},
 shovel:()=>{const a=sin(T*3.2);return[[-6+9*a,-20-4*a],[4+9*a,-26-4*a]]},
 bed:()=>[[2+3*sin(T*2.3),-30],[-8+4*sin(T*1.7),-26]],kettle:()=>[[-2,-34+2*sin(T*2)],[-6,-18]],
 stove:()=>{const j=max(0,sin(T*3.6))**3;return[[-6,-40-9*j],[-12,-24]]},bowl:()=>[[2+6*cos(T*6),-34+2*sin(T*6)],[-9,-20]],
 box:()=>[[-2,-44+5*sin(T*1.8)],[-6,-28+5*sin(T*1.8)]],chest:()=>[[-4,-26+3*sin(T*2.2)],[2,-20]],
 winch:()=>{const a=-(CRN.turn??0)*4-T*(CRN.idle??.7);return[[2+13*cos(a),-34+13*sin(a)],[-6,-16]]},
 pointer:()=>[[-8,-44+6*sin(T*1.3)],[-14,-18]],globe:()=>[[-8,-34],[-9,-18]],
 wheel:()=>{const a=.6*sin(T*1.3);return[[2+14*cos(PI-.8+a),-34+14*sin(PI-.8+a)],[2+14*cos(PI+.9+a),-34+14*sin(PI+.9+a)]]},
 levers:()=>[[-6+3*sin(T*.9),-40],[2,-38+2*sin(T*1.4)]],
 brake:()=>{const a=(BRK??0)*5+.12*sin(T*1.2);return[[2+14*cos(PI-.8+a),-40+14*sin(PI-.8+a)],[2+14*cos(PI+.9+a),-40+14*sin(PI+.9+a)]]},
 flip:k=>{const a=flipAng(k);return[[10-27*cos(a),-28-27*sin(a)],[10-20*cos(a),-28-20*sin(a)]]}}
let BRK=0
// (0,0) = floor under the thing, x forward. Drawn here for this train only.
const THING={none(){},
 throttle(){if(WHI>0){const y=8*E(0,1,WHI);line(-6,-112,-6,-74+y,K,5);line(-6,-112,-6,-74+y,'#e8d8a8',2.4);dot(-6,-70+y,5.4,RD,K,2.6)}const a=.5*sin(T*1.1);line(2,-26,2+18*sin(a),-26-18*cos(a),K,9);line(2,-26,2+18*sin(a),-26-18*cos(a),BS,5);dot(2+18*sin(a),-26-18*cos(a),5.4,RD,K,2.4);dot(2,-26,5,'#8b97a8',K,2.4)},
 shovel(){const a=sin(T*3.2),x=9*a,y=-4*a;line(-14+x,-12+y,14+x,-32+y,K,9);line(-14+x,-12+y,14+x,-32+y,WD,5);poly([12+x,-38+y,30+x,-44+y,32+x,-30+y,18+x,-24+y],'#8b97a8',K,3);if(a>.2)dot(22+x,-41+y,7,'#2a2436',K,2.4,5)},
 bed(){box(-30,-22,78,8,'#c4cede',K,3.4,3);line(-22,-14,-22,0,K,5);line(40,-14,40,0,K,5);box(-28,-30,72,10,'#ffffff',K,3.2,5);box(30,-40,17,14,'#9fdde4',K,3,5);line(52,0,52,-92,K,5);line(52,0,52,-92,'#c4cede',2.4);box(43,-96,18,24,'#bff4ff',K,3,5);curve([52,-72,46,-52,34,-44],'#ff8a8a',2.4)},
 kettle(){box(-14,-20,30,20,CR,K,3.2,4);dot(1,-31,12,'#d8a24a',K,3.4,11);line(12,-32,21,-40,K,7);line(12,-32,21,-40,'#d8a24a',3.4);curve([-7,-40,1,-52,9,-40],K,3.6);puff(23,-50-7*sin(T*3),20,1,.4)},
 stove(){box(-14,-26,46,26,'#5d6478',K,3.8,5);dot(9,-13,8,'#ff9a3a',K,2.6);lite(9,-13,40,'#ff7a3a',.7);const j=max(0,sin(T*3.6))**3;push(0,-9*j,-.25*j);line(-8,-34,6,-32,K,7);line(-8,-34,6,-32,'#2a2436',4);poly([4,-36,34,-36,30,-28,8,-28],'#3b3748',K,3);pop();const y=-40-62*j;push(19,y,j*6);dot(0,0,13,'#f0b04a',K,3,4.4);dot(-2,-1.4,6,'#ffd88a',null,0,1.6);pop();puff(20,-66-9*sin(T*3),24,1,.3)},
 bowl(){box(-20,-22,42,22,WD,K,3.4,3);line(-12,-22,-12,0,K,3);line(14,-22,14,0,K,3);c.beginPath();c.arc(2,-34,16,0,PI);c.closePath();paint('#fff',K,3.4);dot(2,-34,16,'#ffe6a8',K,3,4.4);line(2+6*cos(T*6),-36,8+10*cos(T*6),-54,K,6);line(2+6*cos(T*6),-36,8+10*cos(T*6),-54,WD,3)},
 box(){const y=5*sin(T*1.8);crate(4,-26+y,24,'#d8985a')},
 chest(){box(-14,-24,42,24,'#4b7a4a',K,3.6,4);box(-16,-30,46,9,'#6aa060',K,3.2,4);box(2,-22,9,9,BS,K,2.2,2);for(let i=0;i<3;i++)dot(-6+i*13,-34,7,['#f0a03a','#d8432e','#f0c04a'][i],K,2.4)},
 winch(){box(-4,-34,16,34,RK,K,3.4,3);const a=-(CRN.turn??0)*4-T*(CRN.idle??.7);dot(2,-34,8,BS,K,3);line(2,-34,2+13*cos(a),-34+13*sin(a),K,8);line(2,-34,2+13*cos(a),-34+13*sin(a),'#c4cede',4);dot(2+13*cos(a),-34+13*sin(a),5,RD,K,2.4)},
 pointer(){const y=6*sin(T*1.3);line(-14,-38+y,34+10*sin(T*.8),-72+1.6*y,K,7);line(-14,-38+y,34+10*sin(T*.8),-72+1.6*y,'#ffe0a0',3.4)},
 globe(){box(-10,-12,24,12,WK,K,3.2,3);dot(2,-32,17,'#5ab0e8',K,3.4);c.save();c.beginPath();c.arc(2,-32,15,0,TAU);c.clip();const u=(T*14)%60;for(const o of [-60,0,60]){dot(-24+u+o,-36,9,'#6ac06a',null,0,7);dot(6+u+o,-24,11,'#6ac06a',null,0,6)}c.restore();c.beginPath();c.arc(2,-32,20,-1.2,1.9);paint(null,BS,4)},
 wheel(){line(2,0,2,-34,K,9);line(2,0,2,-34,'#c4cede',5);const a=.6*sin(T*1.3);push(2,-34,a);dot(0,0,14,null,K,8);dot(0,0,14,null,BS,4);for(let i=0;i<4;i++)line(0,0,14*cos(i*PI/2),14*sin(i*PI/2),K,4);dot(0,0,4,RD,K,2);pop()},
 levers(){box(-16,-10,68,10,'#2a2c3c',K,3.4,3);for(let i=0;i<4;i++){const on=i===(SIG==='r'?1:SIG==='g'?2:0),a=(i<2?.12*sin(T*(.9+i*.5)):0)+(on?-.35:.18),x=2+i*14;line(x,-8,x+30*sin(a),-8-32*cos(a),K,8);line(x,-8,x+30*sin(a),-8-32*cos(a),'#c4cede',4);dot(x+30*sin(a),-8-32*cos(a),5.4,['#7ab8ff',RD,'#4fe89a','#ffd24a'][i],K,2.4)}},
 brake(){line(2,0,2,-40,K,10);line(2,0,2,-40,'#4b5468',6);push(2,-40,BRK*5+.12*sin(T*1.2));dot(0,0,16,null,K,9);dot(0,0,16,null,RD,5);for(let i=0;i<3;i++)line(0,0,16*cos(i*TAU/3),16*sin(i*TAU/3),K,4.4);dot(0,0,4.4,BS,K,2);pop()},
 flip(k){const a=flipAng(k);poly([0,0,6,-30,16,-30,24,0],WK,K,3.4);push(10,-28,a);box(-30,-4,74,8,WD,K,3.2,4);c.beginPath();c.ellipse(52,-1,15,8,0,0,TAU);paint(WD,K,3.4);if((FIRED[k]??9)>.55)dot(53,-7,12,'#f0b04a',K,2.8,4.4);dot(0,0,4.6,BS,K,2.4);pop()}}
Object.assign(HOLD,{hug:()=>[[17,-5],[15,8]],sleep:()=>[[16,9],[-14,12]],tablet:()=>[[21,3],[15,11]],hang:()=>[[8,-33],[-6,-33]],reachout:(sd)=>[[33,-10+2*sin(T*8+sd)],[29,4]],hush:()=>[[14,4],[-19,10]],tug:(sd)=>[[32+4*sin(T*7+sd),-2],[24+4*sin(T*7+sd),4]],lamp:()=>[[24,-20],[-21,11]]})
const HAT2={us:'cap',de:'mirror',it:'chef',tr:'hard',gb:'specs',vn:'cone'}
function gear2(k,d,a){push(0,0,a-d*.04,d,1)
 if(k==='cap'){c.beginPath();c.moveTo(-15,-9);c.bezierCurveTo(-21,-26,-6,-30,2,-29);c.bezierCurveTo(16,-29,20,-20,15,-9);c.closePath();paint(vert(-30,22,'#4a5a8c','#28345e'),K,2.2);box(-16,-13,32,6,'#1c2444',K,2,2);poly([8,-9,25,-7,24,-3.6,8,-6],'#1c2444',K,1.8);dot(5,-18,3.6,BS,K,1.4)}
 else if(k==='goggles'){c.beginPath();c.moveTo(-17,-4);c.bezierCurveTo(-22,-24,-6,-25,2,-24);c.bezierCurveTo(12,-24,19,-18,17,-8);c.bezierCurveTo(6,-14,-8,-12,-17,-4);c.closePath();paint(vert(-25,20,'#a8683a','#6a3c20'),K,2.2);curve([-16,-10,0,-18,17,-13],K,5);for(const x of [2,14]){dot(x,-16.5,6,BS,K,2,5.4);dot(x,-16.5,3.8,'#8fd8ff',K,1.2,3.4);dot(x-1.2,-18,1.3,'#fff')}}
 else if(k==='mirror'){box(-18,-14,37,4.4,'#5d6478',K,1.8,2);dot(9,-17,6,'#f4fdff',K,2);dot(9,-17,2,K)}
 else if(k==='specs'){for(const x of [3.4,13.6])dot(x,.4,6.4,'#cff4ff44',BS,1.8);line(9.4,-.6,8.4,-.6,BS,1.8);line(-3,-.6,-15,-3,BS,1.6)}
 else if(k==='bandage'){curve([-18,-7,0,-15,18,-9],K,9);curve([-18,-7,0,-15,18,-9],'#fff',5.6);box(3,-17,9,8,'#fff',K,1.4,1);line(7.5,-15.4,7.5,-10.6,RD,2);line(5,-13,10,-13,RD,2)}
 else if(k==='scarf'){curve([-16,11,0,17,16,11],K,9);curve([-16,11,0,17,16,11],'#e8a82e',5.6);poly([-15,10,-34,6+4*sin(T*11),-33,15+4*sin(T*11+1),-14,16],'#e8a82e',K,2)}
 pop()}
{const g0=gear;gear=(k,d,a=0)=>['cap','goggles','mirror','specs','bandage','scarf'].includes(k)?gear2(k,d,a):g0(k,d,a)}
function held(a,sd){
 if(['hammer','wrench','tea','lantern','tray','bucket','pot','saw'].includes(a)){push(8,0);tool(a,undefined,sd);pop()}
 else if(a==='crate'||a==='plank'||a==='log')tool(a,undefined,sd)
 else if(a==='sleep'){const q=(T*.5+sd*.3)%1;push(14+10*q,-22-16*q,0,.7+.5*q);alpha(1-q);label('z',0,0,16,'#fff',K,4);pop()}
 else if(a==='tablet'){push(23,5,.3);box(-10,-11,20,20,'#fff0c4',K,2,2);pathL([-6,-4,0,-7,4,0,7,4],RD,2);pop()}
 else if(a==='lamp'){push(27,-20);lantern(0,14,.9);pop()}
 else if(a==='flag')tool('flag')}
// where both hands want to be, relative to the middle of the ball, in px
function reach(p,d,k,sd,cx,cy){
 if(p.st){const s=STN[p.st],g=PLACE[s[2]](p.st),z=pod(s[0])[2],[sx,sy]=stAt(p.st),C=cos(z),Z=sin(z);return g.map(([x,y])=>[sx+x*s[3]*C-y*Z-cx,sy+x*s[3]*Z+y*C-cy])}
 if(p.fight&&p.k==='act')return fhands(p.fight,cx,cy).map(([u,v])=>{const l=hypot(u,v)||1,m=39.5*k,n=21.5*k;return l>m?[u*m/l,v*m/l]:l<n?[u*n/l,v*n/l]:[u,v]})
 if(p.hands){return p.hands(T).map(([x,y])=>{const u=x-cx,v=y-cy,l=hypot(u,v),m=39*k;return l>m?[u*m/l,v*m/l]:[u,v]})}
 const carry=['crate','plank','log','tray','tea','lantern','lamp','bucket','pot','reachout','hang'].includes(p.act)
 if(p.k==='climb'&&!carry){const q=sin(T*13+sd);return[[10*k,(-32+7*q)*k],[-10*k,(-32-7*q)*k]]}
 if(p.k==='run'&&!carry){const q=sin(T*15+sd*1.7);return[[(20+3*q)*d*k,(8-7*q)*k],[(-20+3*q)*d*k,(8+7*q)*k]]}
 const h=p.act&&HOLD[p.act]?HOLD[p.act](sd):p.mood===1&&!p.act?HOLD.scared(sd):IDLE(sd);return h.map(([x,y])=>[x*d*k,y*k])}
const turnAll=(q,d)=>q&&{...q,d,prev:turnAll(q.prev,d)}
const BR0=27
function crewBall(n,p,o={}){
 const sd=ALL.indexOf(n),r=o.r??BR0,k=r/19,run=p.k==='run'?1:p.k==='climb'?.3:0,act=p.act,d=o.d??p.d,m=o.mood??p.mood??0
 let air=p.air||0;if(act==='cheer')air+=14*abs(sin(T*6+sd));if(act==='wave')air+=5*abs(sin(T*8+sd))
 const step=T*15+sd*1.7,hop=(abs(sin(step))*7*run+air)*k,sq=run*(.16*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.016*sin(T*3.6+sd*2),cx=p.x,cy=p.y-r*(1-sq)-hop
 const u=p.t0===undefined?1:E(p.t0,p.t0+.3,T),H=handsAt(o.d?turnAll(p,d):p,k,r,sd,cx,cy)
 const tilt=(o.tilt??0)+(p.tilt||0)+(p.a||0)*.7+(act==='tug'?-.32*d+.08*sin(T*7+sd):act==='pull'?-.3*d+.08*sin(T*6+sd):act==='push'?.2*d:act==='sleep'?1.35:act==='brace'?.1*sin(T*20+sd):0)
 const hard=['hammer','wrench','saw'].includes(act),g=o.gear??p.gear??(n==='ca'&&L<3?'goggles':HAT2[n]??(hard?'hard':p.st&&STN[p.st][2]==='stove'?'chef':0))
 const A=[0,1].map(i=>arm(n,i,cx,cy,k,[cx+H[i][0],cy+H[i][1]],[.35*clamp(H[i][0]/12,-1,1),1]))
 ball(n,p.x,p.y,r,d,{run,gear:g,mood:act==='cheer'?3:act==='sleep'?3:m,air,tilt,ns:p.ns||o.ns})
 if(act&&u>.35){push(cx,cy,(act==='sleep'?0:tilt*.6),k*d,k);held(act,sd);pop()}
 if(p.fight||p.wp)drawProp({...p,n},cx,cy,H,k)
 if(act!=='sleep')A.forEach(e=>hand(e[2],e[3],e.a,k))
 return A}
// ---------- places and ways ----------
// 'key' = a job · ['car',dx,up] inside · ['^car',dx,up] on its roof · ['x',x,y] free · t=>[x,y] moving
const podOf=q=>typeof q==='string'?STN[q][0]:typeof q==='function'||q[0]==='x'?null:q[0].replace('^','')
const isRoof=q=>typeof q==='string'?!!STN[q][6]:typeof q==='function'?false:q[0][0]==='^'
const pos0=(q,t=T)=>typeof q==='string'?stBall(q):typeof q==='function'?q(t):q[0]==='x'?[q[1],q[2]]:isRoof(q)?at(podOf(q),q[1]||0,roofY(podOf(q))-(q[2]||0)):at(q[0],q[1]||0,FL(q[0])-(q[2]||0))
const placeAt=(n,q,t=T)=>pos0(q,t)
const idx=k=>k==='loco'?-1:CARS.indexOf(k)
function way(a,b,o){const A=podOf(a),B=podOf(b);if(o?.direct||!A||!B)return[];const ra=isRoof(a),rb=isRoof(b),out=[],i0=idx(A),i1=idx(B),s=i1>i0?1:-1;if(ra!==rb){const side=i0===i1?(((typeof b==='string'?stX(b):b[1]||0)>0)?1:-1):-s,k=rb?B:A,e=i0===i1?side*112:(rb?s*112:-s*112);const F=f=>at(k,e,f);if(rb)out.push(['w',()=>F(FL(k))],['c',()=>F(roofY(k))]);else out.push(['w',()=>F(roofY(k))],['c',()=>F(FL(k))]);return out}
 for(let i=i0+s;i!==i1&&i0!==i1;i+=s){const k=i<0?'loco':CARS[i];out.push(['w',ra?()=>at(k,0,roofY(k)):()=>at(k,0,FL(k))])}return out}
const plen=P=>{let s=0;for(let i=1;i<P.length;i++)s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
const VR=250
const HOMEJ={ca:['pump',['^loco',-70,0]],us:['drive'],in:['tow','stoke'],de:['bed'],jp:['cabin'],it:['stove'],fr:['f1'],pl:['brake','shelf'],ph:[['cab',-40],'chest'],kr:[['crane',50,150]],tr:['winch'],mx:['f2'],gb:['mapw'],eg:['globe'],br:[['kitch',2],'tray'],vn:['f3'],se:[['bunk',-54,0],'sleep'],au:['f4'],ng:['chest'],sa:[['hosp',-14],'tea'],th:['dough'],id:[['sig',62],'tablet'],co:['f5'],ar:['bunkl'],za:['sigl']}
const LATEH={ph:[['bunk',8],'tea'],pl:['shelf']}
const okQ=q=>{const k=podOf(q);if(!k||!has(k))return false;if(typeof q==='string'){if(q==='pump')return L<2;if(q==='tow')return L===2;if(q==='stoke')return L>=3;if(q==='drive')return L>=2;if(STN[q][5]&&L<STN[q][5])return false}return true}
const homeOf=(n,lv)=>{const h=lv.home?.[n]??(L>8&&LATEH[n]||HOMEJ[n]);for(let i=0;i<h.length;i++)if(typeof h[i]!=='string'||STN[h[i]]){if(okQ(h[i]))return[h[i],typeof h[i]==='string'?0:typeof h[i+1]==='string'&&!STN[h[i+1]]?h[i+1]:0]}const q=CARS.filter(has);return[[q[ALL.indexOf(n)%max(1,q.length)]||'loco',(ALL.indexOf(n)%3-1)*46],'tea']}
const SPARE=['wave','tea','tablet','cheer','tray']
function track(n,lv,ds){ // -> [{t0,t1,a,b,via,k,act,mood,st,d,o}]
 const o=[],sc=ds?.length?withDuels(n,lv,ds):lv.crew?.[n],sd=ALL.indexOf(n);let t=-6,at0
 const stay=(t1,act,mood,d,op)=>{if(t1>t)o.push({t0:t,t1,a:at0,b:at0,k:'act',act,mood,st:typeof at0==='string'?at0:0,d,o:op});t=max(t,t1)}
 const go=(to,act,mood,op)=>{const q0=T;applyState(lv,max(0,min(t,lv.dur)));const via=way(at0,to,op);let from=placeAt(n,at0),cur=at0;const leg=(a,b,pa,pb,k)=>{const D=hypot(pb[0]-pa[0],pb[1]-pa[1]),dt=op?.dt??D/(op?.v??(k==='climb'?VR*.75:VR));if(dt>.03)o.push({t0:t,t1:t+dt,a,b,k,act,mood,o:op});t+=max(dt,.001)}
  for(const [w,f] of via){const p=f();leg(cur,f,from,p,w==='c'?'climb':'run');cur=f;from=p}leg(cur,to,from,placeAt(n,to),op?.jump||op?.k?op.k??'act':'run');applyState(lv,q0);T=q0;at0=to}
 if(sc){at0=sc[0][1];t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){const p=sc[i-1];stay(q[0],p[2],p[3],p[4],p[5]);if(q[5]?.cut)at0=q[1];else go(q[1],q[5]?.carry??(['crate','tray','lantern','lamp','plank','log','bucket','pot'].includes(q[2])?q[2]:0),q[3],q[5])}}const l=sc.at(-1);stay(1e4,l[2],l[3],l[4],l[5]);return o}
 const h=homeOf(n,lv);at0=h[0];const st=typeof at0==='string',main=st?0:h[1];t=-4-5*rand(sd*3+lv.L);let i=floor(4*rand(sd+lv.L*7))
 while(t<lv.dur+3){const w=5+5*rand(sd*9+i*5+lv.L);stay(t+w,main,0,sd%2?1:-1);if(!st&&main!=='sleep'&&i%2)stay(t+2.4+rand(sd+i),SPARE[(sd+i)%SPARE.length],3,i%4?1:-1);i++}
 return o}
function segI(q,t){let i=0;while(i<q.length-1&&q[i+1].t0<=t)i++;return i}
const PF=(n,q,t)=>typeof q==='function'?q(t):placeAt(n,q,t)
function legAt(n,s,t){const a=PF(n,s.a,t),b=PF(n,s.b,t),u=sat((t-s.t0)/max(.001,s.t1-s.t0)),z=s.o?.ease?E(0,1,u):u,j=s.o?.jump??0;return[mix(a[0],b[0],z),mix(a[1],b[1],z)-j*4*u*(1-u),b[0]-a[0],b[1]-a[1]]}
function faceOf(n,q,i,t){const s=q[i];if(s.st)return STN[s.st][3];if(s.k!=='act'){if(s.dir===undefined){const p=PF(n,s.b,s.t1),a=PF(n,s.a,s.t0);s.dir=abs(p[0]-a[0])>16?(p[0]<a[0]?-1:1):i>0?faceOf(n,q,i-1,s.t0-.01):1}return s.dir}if(s.d)return s.d;return i>0?faceOf(n,q,i-1,q[i-1].t1-.01):1}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;const i=segI(q,t),s=q[i],sd=ALL.indexOf(n);let x,y;const w=t-s.t0;if(s.k==='act'&&s.a===s.b)[x,y]=PF(n,s.a,t);else[x,y]=legAt(n,s,t);if(s.k==='act'&&s.o?.fight)x+=s.o.fight.d*lunge(s.o.fight,t)
 const k0=podOf(typeof s.b==='function'?(typeof s.a==='function'?['x',0,0]:s.a):s.b),fr=typeof s.a==='function'||typeof s.b==='function'
 const m={x,y,k:s.k,act:s.act,mood:s.mood,st:s.st,d:faceOf(n,q,i,t),t0:s.t0,fight:s.o?.fight,wp:s.o?.wp&&s.k!=='act'?s.o.wp:0,tilt:(s.o?.fight?(s.k==='act'?ftilt(s.o.fight,t):0):s.o?.tilt??0),a:k0&&has(k0)?pod(k0)[2]:0,hands:s.o?.hands,ns:!!s.o?.jump||s.o?.ns,gear:s.o?.gear,top:topOf(q,i)};let v=m
 for(let j=i-1;j>=0&&j>=i-5;j--){const p=q[j];v.prev={k:p.k,act:p.act,mood:p.mood,st:p.st,d:faceOf(n,q,j,p.t1-.01),t0:p.t0,hands:p.o?.hands,fight:p.o?.fight};v=v.prev}return m}
// is somebody running along the floor (inside the cars), looking past the points in between?
const lvIn=(q,i)=>{for(let j=i;j>=0;j--){const a=q[j].a;if(typeof a!=='function')return!isRoof(a)&&!!podOf(a)}return false}
// 0 inside a car (behind its frame) · 1 on a roof or outside, in front of the cars
const topOf=(q,i)=>{const s=q[i];if(s.o?.front)return 1;if(s.o?.in)return 0;if(s.k==='climb')return 1;const e=[s.a,s.b].filter(v=>typeof v!=='function');if(e.some(v=>v[0]==='x'))return 1;if(e.length)return e.some(isRoof)?1:0;if(s.k==='act')return 1;return lvIn(q,i)?0:1}
const sign=v=>v<0?-1:1
const HATS={us:'cap',de:'mirror',it:'chef',tr:'hard',gb:'specs',vn:'cone',ca:'goggles'}
