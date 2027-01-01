// ===================== Who works where =====================
let CARS=FLS // the shared crew code calls the floors "cars"
const STN={ // place: floor, x of the thing, kind, side it faces
 crank:['mud',150,'crank',1],loop:['rail',-170,'lever',-1],pot:['ice',-210,'pot',1],prism:['gem',-250,'prism',-1],robo:['gem',210,'remote',1],bedm:['glow',-190,'bed',-1],bellow:['ember',230,'bellow',1],sun:['ember',-430,'sunw',-1]}
const stX=k=>STN[k][1],stFloor=()=>0
const stAt=k=>at(STN[k][0],stX(k),0)
const stBall=k=>{const s=STN[k];return at(s[0],stX(k)-38*s[3],0)}
let CRANKA=0,SUNP=0 // crank angle, and how bright the sun lamp is charged
const PLACE={crank:()=>[[2+16*cos(CRANKA),-46+16*sin(CRANKA)],[2-16*cos(CRANKA),-46-16*sin(CRANKA)]],lever:()=>{const a=.5*sin(T*1.7);return[[2+24*sin(a),-8-34*cos(a)],[-4+16*sin(a),-8-22*cos(a)]]},
 pot:()=>[[6+12*cos(T*4),-62+3*sin(T*4)],[-8,-34]],prism:()=>[[-2,-52+5*sin(T*1.6)],[-4,-30-5*sin(T*1.6)]],remote:()=>[[-14,-34+2*sin(T*9)],[-22,-26-2*sin(T*9)]],bed:()=>[[2+3*sin(T*2.3),-30],[-8+4*sin(T*1.7),-26]],
 bellow:()=>{const q=12*sin(T*3);return[[-2,-52+q],[-6,-34+q*.4]]},sunw:()=>{const a=T*.8;return[[2+15*cos(PI-.8+a%1),-44+15*sin(PI-.8+a%1)],[2+15*cos(PI+.9+a%1),-44+15*sin(PI+.9+a%1)]]}}
const THING={
 crank(){for(const u of [-12,12])line(u,0,2,-46,K,10),line(u,0,2,-46,WD,5);dot(2,-46,13,GK,K,4);line(2-16*cos(CRANKA),-46-16*sin(CRANKA),2+16*cos(CRANKA),-46+16*sin(CRANKA),K,10);line(2-16*cos(CRANKA),-46-16*sin(CRANKA),2+16*cos(CRANKA),-46+16*sin(CRANKA),SV,5);for(const e of [-1,1])dot(2+e*16*cos(CRANKA),-46+e*16*sin(CRANKA),5.4,'#e8404a',K,2.4)},
 lever(){box(-20,-14,44,14,SK,K,3.6,3);const a=.5*sin(T*1.7);line(2,-10,2+28*sin(a),-10-40*cos(a),K,10);line(2,-10,2+28*sin(a),-10-40*cos(a),SV,5);dot(2+28*sin(a),-10-40*cos(a),8,'#e8404a',K,3)},
 pot(){for(const u of [-18,20])line(u,0,u,-16,K,7);blob([-34,-40,-28,-12,30,-12,36,-40],'#47566b',K,4.6,.5);dot(0,-41,36,'#ffb25a',K,4,9);for(let i=0;i<4;i++)dot(-18+i*12,-43+2*sin(T*5+i),4.4,['#e8503a','#7ab05a','#fff0c0','#c8702e'][i]);line(6+12*cos(T*4),-44,10+20*cos(T*4),-76,K,8);line(6+12*cos(T*4),-44,10+20*cos(T*4),-76,WL,4);puff(4,-72-8*sin(T*2),34,1,.45);lite(0,-4,60,'#ff9a3a',.6)},
 prism(){line(-4,0,-4,-26,K,11);line(-4,0,-4,-26,SK,6);gems(-2,-22,64,3,['#8affee','#ffffff','#5ae0e8'],-PI/2+.06*sin(T*1.6),.7,3,4)},
 remote(){box(-28,-36,24,18,'#3f4f66',K,3.4,3);line(-16,-36,-12,-58,K,3);dot(-12,-60,4,'#ff5a5a',K,2)},
 bed(){box(-34,-22,84,9,WL,K,3.6,3);line(-26,-14,-26,0,K,6);line(42,-14,42,0,K,6);box(-32,-31,78,11,'#ffffff',K,3.4,5);box(30,-42,18,15,'#ffb0c8',K,3,5)},
 bellow(){const q=12*sin(T*3);poly([-22,-8,34,-14,34,-34,-22,-50+q],'#a8503a',K,4.6);for(let i=0;i<3;i++)pathL([-14+i*14,-9-i,-14+i*14,-45+q+i*4-q*i*.3],'#6a2c24',3);line(-22,-50+q,38,-34,K,9);line(-22,-50+q,38,-34,WL,5);line(-26,-6,38,-13,K,9);line(-26,-6,38,-13,WL,5);poly([34,-28,56,-26,56,-20,34,-18],GD,K,3.4)},
 sunw(){line(2,0,2,-44,K,11);line(2,0,2,-44,SK,6);push(2,-44,(T*.8)%1);dot(0,0,16,null,K,10);dot(0,0,16,null,GD,5);for(let i=0;i<4;i++)line(0,0,16*cos(i*PI/2),16*sin(i*PI/2),K,4.4);pop()}}
// ---------- hats of the day shift: every country brought its own, and every hat has a lamp ----------
const HATN={za:['hard','#f58a2e'],vn:['cone','#f0d898'],us:['hard','#3f6fc8','*'],gb:['bowl','#2f3546'],pl:['hard','#f4f4f0','#e8404a'],de:['gog','#4a4f5c'],in:['turb','#f5a03a'],eg:['nem','#2f6fb8'],it:['chef','#ffffff'],ca:['tuque','#d83a3a'],se:['tuque','#2f6fb8','#ffd24a'],jp:['band','#ffffff'],kr:['hard','#7ad0a8','+'],br:['feath','#2fa05a'],ng:['cap','#2f9a5a'],th:['hard','#6a5ac8','^'],id:['band','#e8404a'],ph:['wide','#e8c274'],mx:['wide','#c8803a','#e8404a'],co:['wide','#f4e6c0','#3a3440'],tr:['fez','#c8303a'],sa:['scarf','#ffffff'],au:['wide','#a8743f','cork'],ar:['cap','#7ac0f0'],fr:['beret','#3a4a8a']}
function mineHat(n,d,a){const [k,co,c2]=HATN[n]||['hard',GD];push(0,0,a-d*.04,d,1);let lx=11,ly=-17
 const dk=lit(co,-.24),lt=lit(co,.35)
 if(k==='hard'){c.beginPath();c.moveTo(-17,-9);c.bezierCurveTo(-18,-31,18,-33,18,-11);c.closePath();paint(vert(-30,22,lt,co,dk),K,2.3);curve([-19,-8,2,-12,24,-12],K,7);curve([-19,-8,2,-12,24,-12],dk,3.6);curve([-4,-27,-6,-20,-6,-12],dk,2.6);if(c2==='*')star(-3,-21,5,0,0);else if(c2==='+'){box(-8,-22,9,3,'#fff');box(-5,-25,3,9,'#fff')}else if(c2==='^')pathL([-10,-17,-5,-24,0,-17],GD,2.4);else if(c2)box(-14,-17,22,4,c2)}
 else if(k==='cone'){poly([-24,-8,0,-30,24,-10],grad(-20,-28,40,20,'#fff0c0',co,'#b98a44'),K,2.2);curve([-24,-8,0,-5,24,-10],K,3);for(let i=-2;i<3;i++)line(i*8,-9,0,-28,'#8a5f2c88',1.2);lx=10;ly=-15}
 else if(k==='bowl'){c.beginPath();c.arc(1,-14,13,PI,TAU);c.closePath();paint(co,K,2.3);box(-17,-16,37,5,co,K,2,2.5);box(-12,-20,26,4,'#c8404a')}
 else if(k==='gog'){c.beginPath();c.arc(0,-9,17,PI,TAU);c.closePath();paint(vert(-26,18,lt,co),K,2.3);curve([-17,-10,0,-15,19,-12],K,7);curve([-17,-10,0,-15,19,-12],'#8a5228',3.6);for(const x of [0,12]){dot(x,-16,5.6,GD,K,2);dot(x,-16,3.4,'#8fe0ff')}lx=-9;ly=-20}
 else if(k==='turb'){blob([-18,-9,-17,-24,0,-31,17,-25,19,-11,0,-14],co,K,2.3,.6);curve([-15,-13,0,-22,17,-15],lt,2.6);curve([-13,-21,2,-27,14,-23],lt,2.2);lx=5;ly=-23}
 else if(k==='nem'){blob([-17,-8,-15,-26,2,-29,17,-22,19,-9,4,-13],GL,K,2.3,.4);for(let i=0;i<4;i++)curve([-14+i*9,-9,-12+i*9,-20,-7+i*7,-27],co,3.2);poly([-17,-8,-24,8,-14,10,-10,-7],GL,K,2);pathL([-20,0,-12,2],co,2.6)}
 else if(k==='chef'){blob([-14,-13,-18,-27,-8,-35,2,-38,12,-35,19,-26,14,-13],vert(-37,26,'#ffffff','#d9dfee'),K,2.2);box(-14,-17,29,7,'#fff',K,2.1,2);ly=-14}
 else if(k==='tuque'){c.beginPath();c.arc(0,-12,16,PI,TAU);c.closePath();paint(co,K,2.3);box(-18,-15,37,7,c2||'#fff',K,2,3);dot(0,-30,6,c2||'#fff',K,2)}
 else if(k==='band'){curve([-18,-8,0,-16,19,-10],K,9);curve([-18,-8,0,-16,19,-10],co,5.2);poly([-17,-9,-31,-15,-29,-5],co,K,1.9);poly([-17,-8,-28,1,-22,5],co,K,1.9);ly=-15}
 else if(k==='feath'){curve([-18,-8,0,-16,19,-10],K,9);curve([-18,-8,0,-16,19,-10],GD,5);for(let i=-2;i<3;i++){push(i*5-3,-15,i*.26);blob([0,0,-6,-14,0,-27,6,-14],[co,'#ffd24a','#3f8ae0','#ffd24a',co][i+2],K,2,.7);pop()}ly=-14}
 else if(k==='cap'){c.beginPath();c.arc(0,-11,16,PI,TAU);c.closePath();paint(co,K,2.3);poly([8,-13,27,-10,26,-6,6,-8],dk,K,2);dot(0,-27,2.6,lt,K,1.4);lx=6;ly=-19}
 else if(k==='wide'){c.beginPath();c.ellipse(1,-11,27,6.4,-.04,0,TAU);paint(co,K,2.3);blob([-11,-12,-10,-27,1,-31,12,-27,13,-12],co,K,2.3,.5);curve([-11,-15,1,-18,13,-15],c2&&c2!=='cork'?c2:'#7a4726',4);if(c2==='cork')for(let i=-2;i<3;i++){const q=2*sin(T*6+i);line(1+i*11,-7,1+i*11+q,1,K,1.6);box(-2+i*11+q,0,6,6,'#e0b070',K,1.5,1)}lx=7;ly=-21}
 else if(k==='fez'){poly([-11,-12,-9,-32,11,-32,14,-12],co,K,2.3);curve([1,-32,-12,-32,-15,-20],GD,2.6);dot(-15,-19,2.6,GD,K,1.4);lx=5;ly=-20}
 else if(k==='scarf'){blob([-18,-7,-17,-25,0,-30,17,-24,19,-9,2,-12],co,K,2.3,.5);poly([-17,-8,-26,12,-15,15,-10,-6],co,K,2);curve([-17,-14,0,-19,18,-14],K,5.4);curve([-17,-14,0,-19,18,-14],'#3a3440',3);ly=-19}
 else if(k==='beret'){blob([-18,-12,-15,-24,4,-28,21,-20,15,-11,-2,-15],co,K,2.3,.6);line(2,-27,3,-33,K,3);lx=9;ly=-16}
 dot(lx,ly,5.6,SK,K,2);dot(lx+1,ly,3.5,'#fffbd8');lite(lx+3,ly,24,'#fff0a0',.7);pop()}
Object.assign(HOLD,{brush:(sd)=>[[26+4*sin(T*8+sd),0],[20,12]],spoon:(sd)=>[[26,-6-12*abs(sin(T*6+sd))],[-20,8]],hug:()=>[[17,-5],[15,8]],sleep:()=>[[16,9],[-14,12]],hang:()=>[[8,-33],[-6,-33]],reachout:(sd)=>[[33,-10+2*sin(T*8+sd)],[29,4]],hush:()=>[[14,4],[-19,10]],tug:(sd)=>[[32+4*sin(T*7+sd),-2],[24+4*sin(T*7+sd),4]],clap:(sd)=>{const q=8*abs(sin(T*7+sd));return[[22,-8+q*.3],[22-q*.6,4]]},lamp:()=>[[24,-20],[-21,11]],lookup:()=>[[24,-18],[-21,11]]})
let held=function(a,sd){
 if(['hammer','wrench','tea','lantern','tray','bucket','pot','saw','shovel'].includes(a)){push(8,0);tool(a,undefined,sd);pop()}
 else if(a==='crate'||a==='plank'||a==='log'||a==='ice')tool(a,undefined,sd)
 else if(a==='scope')tool(a,undefined,sd)
 else if(a==='brush'){push(26+4*sin(T*8+sd),0);line(-4,0,12,0,K,5);line(-4,0,12,0,WL,2.6);blob([12,-5,22,-4,26,0,22,4,12,5],'#f4e6c8',K,2,.4);pop()}
 else if(a==='sleep'){const q=(T*.5+sd*.3)%1;push(14+10*q,-22-16*q,0,.7+.5*q);alpha(1-q);label('z',0,0,16,'#fff',K,4);pop()}
 else if(a==='lamp'){push(27,-20);lantern(0,14,.9);pop()}
 else if(a==='spoon'){push(26,-6-12*abs(sin(T*6+sd)),-.9);line(-4,0,20,0,K,5);line(-4,0,20,0,SV,2.6);dot(27,0,9,SV,K,2.2,6.6);pop()}}
{const g0=gear;gear=(k,d,a=0)=>k[0]==='@'?mineHat(k.slice(1),d,a):g0(k,d,a)}
// where both hands want to be, relative to the middle of the ball, in px
function reach(p,d,k,sd,cx,cy){
 if(p.st){const s=STN[p.st],g=PLACE[s[2]](p.st),z=pod(s[0])[2],[sx,sy]=stAt(p.st),C=cos(z),Z=sin(z);return g.map(([x,y])=>[sx+x*s[3]*C-y*Z-cx,sy+x*s[3]*Z+y*C-cy])}
 if(p.fight&&p.k==='act')return fhands(p.fight,cx,cy).map(([u,v])=>{const l=hypot(u,v)||1,m=39.5*k,n=21.5*k;return l>m?[u*m/l,v*m/l]:l<n?[u*n/l,v*n/l]:[u,v]})
 if(p.hands){return p.hands(T).map(([x,y])=>{const u=x-cx,v=y-cy,l=hypot(u,v),m=39*k;return l>m?[u*m/l,v*m/l]:[u,v]})}
 const carry=['crate','plank','log','tray','tea','lantern','lamp','bucket','pot','reachout','hang','juice','case','trump','paper','lookup'].includes(p.act)
 if(p.k==='climb'&&!carry){const q=sin(T*13+sd);return[[10*k,(-32+7*q)*k],[-10*k,(-32-7*q)*k]]}
 if(p.k==='run'&&!carry){const q=sin(T*15+sd*1.7);return[[(20+3*q)*d*k,(8-7*q)*k],[(-20+3*q)*d*k,(8+7*q)*k]]}
 const h=p.act&&HOLD[p.act]?HOLD[p.act](sd):p.mood===1&&!p.act?HOLD.scared(sd):IDLE(sd);return h.map(([x,y])=>[x*d*k,y*k])}
const turnAll=(q,d)=>q&&{...q,d,prev:turnAll(q.prev,d)}
const BR0=27
function crewBall(n,p,o={}){
 if(p.kn&&p.kn.ph==='roll'){rolling(n,p,o.r??BR0);return[]}
 const sd=ALL.indexOf(n),r=o.r??BR0,k=r/19,run=p.k==='run'?1:p.k==='climb'?.3:0,act=p.act,d=o.d??p.d,m=o.mood??p.mood??0
 let air=p.air||0;if(act==='cheer')air+=14*abs(sin(T*6+sd));if(act==='wave')air+=5*abs(sin(T*8+sd))
 const step=T*15+sd*1.7,hop=(abs(sin(step))*7*run+air)*k,sq=run*(.16*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.016*sin(T*3.6+sd*2),cx=p.x,cy=p.y-r*(1-sq)-hop
 const u=p.t0===undefined?1:E(p.t0,p.t0+.3,T),H=handsAt(o.d?turnAll(p,d):p,k,r,sd,cx,cy)
 const tilt=(o.tilt??0)+(p.tilt||0)+(p.a||0)*.7+(act==='tug'?-.32*d+.08*sin(T*7+sd):act==='pull'?-.3*d+.08*sin(T*6+sd):act==='push'?.2*d:act==='sleep'?1.35:act==='brace'?.1*sin(T*20+sd):0)
 const g=o.gear??p.gear??(L<(HATFROM[n]??0)?0:'@'+n)
 const A=[0,1].map(i=>arm(n,i,cx,cy,k,[cx+H[i][0],cy+H[i][1]],[.35*clamp(H[i][0]/12,-1,1),1]))
 ball(n,p.x,p.y,r,d,{run,gear:g,mood:act==='cheer'?3:act==='sleep'?3:m,air,tilt,ns:p.ns||o.ns})
 if(act&&u>.35){push(cx,cy,(act==='sleep'?0:tilt*.6),k*d,k);held(act,sd);pop()}
 if(p.fight||p.wp)drawProp({...p,n},cx,cy,H,k)
 if(act!=='sleep')A.forEach(e=>hand(e[2],e[3],e.a,k))
 return A}
// ---------- places and ways ----------
// 'key' = a job · ['kit',dx,up] on that floor · ['^kit',dx,up] on the ledge above it · ['street',x,0] · ['x',x,y] free · t=>[x,y] moving
const HATFROM={}
const podOf=q=>typeof q==='string'?STN[q][0]:typeof q==='function'||q[0]==='x'?null:q[0].replace('^','')
const isRoof=q=>typeof q!=='string'&&typeof q!=='function'&&q[0][0]==='^'
const pos0=(q,t=T)=>typeof q==='string'?stBall(q):typeof q==='function'?q(t):q[0]==='x'?[q[1],q[2]]:isRoof(q)?at(podOf(q),q[1]||0,roofY(podOf(q))-(q[2]||0)):at(q[0],q[1]||0,-(q[2]||0))
const placeAt=(n,q,t=T)=>pos0(q,t)
// storeys: a ledge above floor k is as high as the floor above it
const storey=q=>fi(podOf(q)==='street'?'top':podOf(q))
function way(a,b,o){if(o?.direct||!podOf(a)||!podOf(b))return[];const i=storey(a),j=storey(b);if(i===j)return[];const P=k=>()=>at(FLS[k],LDX,0);return[['w',P(i)],['c',P(j)]]}
const plen=P=>{let s=0;for(let i=1;i<P.length;i++)s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
const VR=250
const HOMEJ={za:['crank'],vn:[['mud',-200],'lamp'],us:['loop'],gb:[['rail',330],'tea'],pl:[['rail',-300],'hammer'],de:[['rail',420],'wrench'],in:[['bone',-180],'scope'],eg:[['bone',-380],'brush'],it:['pot'],ca:[['ice',300],'ice'],se:[['ice',-360],'hammer'],jp:['prism',['ice',-420],'wrench'],kr:['robo',['ice',130],'hammer'],br:[['gem',-420],'cheer',['bone',-330],'plank'],ng:[['gem',430],'crate'],th:[['glow',-300],'bucket',['ice',-120],'bucket'],id:[['glow',280],'tray',['rail',400],'bucket'],ph:['bedm',['rail',-120],'tray'],mx:[['glow',-540],'crate',['bone',-470],'hammer'],co:[['glow',560],'bucket',['gem',-470],'crate'],tr:['bellow',['gem',330],'hammer'],sa:[['ember',-250],'wrench',['gem',120],'tea'],au:['sun'],ar:[['ember',560],'hammer',['glow',420],'hammer'],fr:[['ember',330],'plank',['glow',110],'tea']}
const okQ=q=>{const k=podOf(q);if(!k||!has(k))return false;if(typeof q==='string'&&STN[q][5]&&L<STN[q][5])return false;return true}
const homeOf=(n,lv)=>{const h=lv.home?.[n]??HOMEJ[n];for(let i=0;i<h.length;i++)if(typeof h[i]!=='string'||STN[h[i]]){if(okQ(h[i]))return[h[i],typeof h[i]==='string'?0:typeof h[i+1]==='string'&&!STN[h[i+1]]?h[i+1]:0]}const q=FLS.filter(k=>k!=='top'&&has(k)),k=q[ALL.indexOf(n)%max(1,q.length)];return[k?[k,(ALL.indexOf(n)%5-2)*FW[k]*.3]:['street',-200-60*(ALL.indexOf(n)%5),0],'juice']}
const SPARE=['wave','tea','clap','cheer','lamp']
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
 const m={x,y,k:s.k,act:s.act,mood:s.mood,st:s.st,d:faceOf(n,q,i,t),t0:s.t0,fight:s.o?.fight,wp:s.o?.wp&&s.k!=='act'?s.o.wp:s.o?.wpa||0,tilt:(s.o?.fight?(s.k==='act'?ftilt(s.o.fight,t):0):s.o?.tilt??0),a:k0&&has(k0)?pod(k0)[2]:0,hands:s.o?.hands,ns:!!s.o?.jump||s.o?.ns,gear:s.o?.gear,top:topOf(q,i)};let v=m
 const K=OLD?null:knockOf(n,t);if(K){const kn=knock(K,t);Object.assign(m,{y0:m.y,x:m.x+kn.dx,y:m.y+kn.dy,kn,fight:null,act:0,wp:0,hands:null,st:0,top:1,a:0,ns:0});if(kn.ph==='back'){m.k='run';m.d=-K.s;m.mood=2;m.t0=K.t+K.dur-.55;m.tilt=0;m.y0=undefined;m.prev={k:'act',act:0,mood:1,st:0,d:-K.s,t0:K.t}}else{m.k='act';m.mood=1;m.d=-K.s;m.t0=K.t;m.tilt=kn.ph==='dizzy'?.26*sin((kn.q-TFLY)*11)*exp(-1.1*(kn.q-TFLY)):0;m.prev=undefined}return m}
 if(!OLD&&m.k==='act'&&!m.fight&&m.act!=='sleep')for(const k of S.knocks||[]){const q=t-k.t;if(q<.05||q>1.35||k.n===n||k.by===n)continue;const u=(k.x9??=k.at[0]+k.s*(k.D1??0)*.5),h=abs(k.at[1]-(k.up||0)-m.y);if(abs(u-m.x)<430&&h<215){m.mood=1;if(!m.st&&(!m.act||'stand clap wave cheer dance lookup'.includes(m.act)))m.d=u>m.x?1:-1;m.air=(m.air||0)+17*abs(sin((q-.05)*7.25))*(1-E(.75,1.35,q))}break} // friends see it and jump
 if(!OLD){let L0=null;for(const k of S.knocks||[])if(k.n===n&&t>k.t+k.dur&&t<k.t+k.dur+.7)L0=k;if(L0&&s.k==='act'&&s.t0<L0.t){m.t0=L0.t+L0.dur;m.prev={k:'run',act:0,mood:2,st:0,d:m.d,t0:L0.t+L0.dur-.55};return m}}
 for(let j=i-1;j>=0&&j>=i-5;j--){const p=q[j];v.prev={k:p.k,act:p.act,mood:p.mood,st:p.st,d:faceOf(n,q,j,p.t1-.01),t0:p.t0,hands:p.o?.hands,fight:p.o?.fight};v=v.prev}return m}
// is somebody running along the floor (inside the cars), looking past the points in between?
const lvIn=(q,i)=>{for(let j=i;j>=0;j--){const a=q[j].a;if(typeof a!=='function')return!isRoof(a)&&!!podOf(a)}return false}
// 0 inside a car (behind its frame) · 1 on a roof or outside, in front of the cars
const topOf=(q,i)=>{const s=q[i];if(s.o?.front)return 1;if(s.o?.in)return 0;if(s.k==='climb')return 0;const e=[s.a,s.b].filter(v=>typeof v!=='function');if(e.some(v=>v[0]==='x'||v[0]==='street'))return 1;if(e.length)return e.some(v=>isRoof(v)||podOf(v)==='top')?1:0;if(s.k==='act')return 1;return lvIn(q,i)?0:1}


// ---------- nobody stands inside somebody else: a ball that would share a spot takes the nearest free one ----------
const KEEP=['push','pull','tug','patch','hug','hang','carry','reachout']
function spread(lv){const q0=T,G=[] // {n, f, x, t0, t1, refs, fix, home}
 for(const n of S.crew){const q=S.tracks[n];let g=null;for(const s of q){if(s.k!=='act'||s.a!==s.b||s.t1<0||s.t0>lv.dur){if(s.k!=='act'||s.a!==s.b)g=null;continue}const t0=max(0,s.t0),t1=min(lv.dur,s.t1),tm=(t0+t1)/2;applyState(lv,tm);const w=where(n,tm);if(!w||lv.hide?.(n,tm)||inRide(lv,n,tm)){g=null;continue}
   const fn=typeof s.a==='function'||typeof s.a==='string'||s.a[0]==='x'||s.o?.fight,fix=fn||KEEP.includes(s.act)||(lv.fix||[]).includes(n);
   if(g&&abs(g.x-w.x)<3&&abs(g.y-w.y)<6&&abs(g.t1-t0)<.06){g.t1=t1;g.refs.push(s.a);g.fix||=fix;continue}
   G.push(g={n,x:w.x,y:w.y,t0,t1,refs:[s.a],fix,home:lv.crew?.[n]?0:1,f:s.a[0]})}}
 G.sort((a,b)=>(b.fix?4:0)-(a.fix?4:0)||a.home-b.home||(b.t1-b.t0)-(a.t1-a.t0));const ok=(g,x)=>!done.some(o=>o.n!==g.n&&abs(o.y-g.y)<40&&min(o.t1,g.t1)-max(o.t0,g.t0)>.35&&abs(o.x-x)<gap);let gap=47;const done=[],map=new Map()
 for(const g of G){gap=47;if(!g.fix&&!ok(g,g.x))find:for(gap of [47,38,30])for(let d=6;d<200;d+=6){const a=g.x<0?[d,-d]:[-d,d],h=a.map(u=>g.x+u).find(x=>ok(g,x)&&(g.f==='street'||abs(x)<(FW[g.f]??900)-46));if(h!==undefined){for(const r of g.refs)map.set(r,h-g.x);g.x=h;break find}}done.push(g)}
 if(map.size){const mv=new Map(),f=p=>{const d=map.get(p);if(d===undefined)return p;if(!mv.has(p)){const r=[...p];r[1]+=d;mv.set(p,r)}return mv.get(p)};for(const n of S.crew)for(const s of S.tracks[n]){s.a=f(s.a);s.b=f(s.b)}for(const n of S.crew){const q=S.tracks[n];for(let i=0;i<q.length-1;i++){const s=q[i],e=q[i+1];if(s.k==='act'&&e.k==='act'&&Array.isArray(s.b)&&Array.isArray(e.a)&&s.b[0]===e.a[0]&&abs(s.b[1]-e.a[1])>6&&abs(s.b[1]-e.a[1])<200&&[...mv.values()].some(v=>v===s.b||v===e.a)){const D=abs(s.b[1]-e.a[1])/VR;if(e.t1-e.t0>D+.1){q.splice(i+1,0,{t0:e.t0,t1:e.t0+D,a:s.b,b:e.a,k:'run',act:0,mood:e.mood,o:{dt:D}});e.t0+=D;i++}continue}if(s.k!=='run'||s.o?.dt||s.o?.jump||typeof s.a==='function'||typeof s.b==='function'||!(map.has(s.a)||map.has(s.b)||[...mv.values()].some(v=>v===s.a||v===s.b)))continue;const D=abs(s.b[1]-s.a[1]);if(s.a[0]!==s.b[0])continue;const t1=s.t0+D/(s.o?.v??VR);if(t1>s.t1&&t1<q[i+1].t1-.1){s.t1=t1;q[i+1].t0=t1}}}}T=q0}
