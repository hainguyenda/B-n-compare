// ===================== Who works where =====================
let CARS=FLS // the shared crew code calls the floors "cars"
const STN={ // place: floor, x of the thing, kind, side it faces, height, first level
 key:['clock',112,'key',-1],log:['bell',-124,'log',1,0,3],drum:['bell',184,'drum',-1,0,4],stove:['kit',214,'stove',1,0,5],cocoa:['kit',-160,'cocoa',-1,0,5],bowl:['kit',34,'bowl',1,0,5],
 crank:['conf',-168,'crank',-1,0,6],lever:['conf',222,'lever',1,0,6],sand:['pend',-306,'sand',-1,0,10],chain:['pend',300,'chain',1,0,10],dj:['gate',-384,'dj',-1,0,13],wheel:['gate',476,'wheel',1,0,13]}
const stX=k=>STN[k][1],stFloor=()=>0
const stAt=k=>at(STN[k][0],stX(k),0)
const stBall=k=>{const s=STN[k];return at(s[0],stX(k)-(s[2]==='key'?44:37)*s[3],0)}
const PLACE={ // both hands, x forward from the thing
 key:()=>[[-29-8*cos(KA),-52+9*sin(KA)],[-26+8*cos(KA),-31-8*sin(KA)]],
 log:()=>{const q=1.5*sin(T*.9);return[[-20+q,-50],[-22+q,-37]]},drum:()=>[[-6,-52-12*abs(sin(T*8))],[-14,-52-12*abs(sin(T*8+1.5))]],
 stove:()=>{const j=max(0,sin(T*3.6))**3;return[[-6,-40-9*j],[-12,-24]]},cocoa:()=>[[-4,-40+3*sin(T*2)],[-12,-22]],bowl:()=>[[2+6*cos(T*6),-38+2*sin(T*6)],[-9,-22]],
 crank:()=>{const a=T*4*SHRED;return[[2+14*cos(a),-44+14*sin(a)],[-10,-22]]},lever:()=>{const a=-.5+1.1*max(...CURT.map(v=>sat(v*4)));return[[4+30*sin(a),-8-32*cos(a)],[-4+20*sin(a),-8-22*cos(a)]]},
 sand:()=>[[-6,-52+4*sin(T*1.7)],[-8,-30]],chain:()=>[[0,-46+13*sin(T*3)],[2,-34-13*sin(T*3)]],dj:()=>[[-2+8*sin(T*5),-68],[-14+6*sin(T*3.7),-66]],
 wheel:()=>{const a=.6*sin(T*1.3)+DOORK*4;return[[2+14*cos(PI-.8+a),-40+14*sin(PI-.8+a)],[2+14*cos(PI+.9+a),-40+14*sin(PI+.9+a)]]}}
const THING={
 key(){line(0,0,0,-52,K,12);line(0,0,0,-52,GK,6);line(0,-52,46,-52,K,13);line(0,-52,46,-52,SV,7);push(0,-52,KA);for(const s of [-1,1]){c.beginPath();c.ellipse(s*31,0,27,20,0,0,TAU);c.save();paint(null,K,17);c.restore();paint(null,GD,9.4);c.beginPath();c.ellipse(s*31,0,27,20,0,PI,TAU);paint(null,GL,3)}dot(0,0,10,GD,K,3.6);pop()},
 log(){const s=BELLQ<.5?0:.5+.5*sin(T*.9),x=12-26*s,q=1.5*sin(T*.9);line(x,-72,-20+q,-52,K,6);line(-20+q,-52,-24+q,-18,K,6);line(x,-72,-20+q,-52,GL,2.8);line(-20+q,-52,-24+q,-18,GL,2.8);dot(-24+q,-16,5,PK,K,2.4)},drum(){poly([-24,-40,24,-40,18,0,-18,0],'#d8323a',K,4);for(let i=-1;i<2;i++)line(i*14-6,-38,i*12+4,-4,GL,2.6);dot(0,-41,25,CREAM,K,3.4,7);const q=x=>-52-12*abs(sin(T*8+x));line(-6,q(0),2,-42,K,7);line(-6,q(0),2,-42,WDN,3.6)},
 stove(){box(-14,-26,50,26,'#5d6478',K,3.8,5);dot(11,-13,8,'#ff9a3a',K,2.6);const j=max(0,sin(T*3.6))**3;push(0,-9*j,-.25*j);line(-8,-34,6,-32,K,7);line(-8,-34,6,-32,'#2a2436',4);poly([4,-36,36,-36,32,-28,8,-28],'#3b3748',K,3);pop();push(20,-40-56*j,j*6);dot(0,0,12,'#e8a05a',K,3,10);dot(0,0,4,'#a85440',K,2);pop();puff(22,-64-9*sin(T*3),24,1,.3)},
 cocoa(){box(-16,-30,44,30,'#c84a5a',K,3.6,5);dot(6,-44,16,'#8492b8',K,3.6,15);line(-8,-44,-16,-34,K,6);line(-8,-44,-16,-34,SV,3);poly([-22,-24,-8,-24,-10,-10,-20,-10],'#fff',K,2.6);puff(6,-68-8*sin(T*2),22,2,.45)},
 bowl(){box(-20,-24,44,24,WDN,K,3.4,3);c.beginPath();c.arc(2,-36,17,0,PI);c.closePath();paint('#fff',K,3.4);dot(2,-36,17,'#ffc4de',K,3,4.6);line(2+6*cos(T*6),-38,8+10*cos(T*6),-56,K,6);line(2+6*cos(T*6),-38,8+10*cos(T*6),-56,WDN,3)},
 crank(){box(-12,-30,30,30,'#6a2a8a',K,3.4,4);const a=T*4*SHRED;dot(2,-44,7,SV,K,3);line(2,-44,2+14*cos(a),-44+14*sin(a),K,8);line(2,-44,2+14*cos(a),-44+14*sin(a),SV,4);dot(2+14*cos(a),-44+14*sin(a),5.4,PK,K,2.4)},
 lever(){box(-14,-12,36,12,'#2a2f5c',K,3.4,3);const a=-.5+1.1*max(...CURT.map(v=>sat(v*4)));line(4,-8,4+34*sin(a),-8-36*cos(a),K,9);line(4,-8,4+34*sin(a),-8-36*cos(a),SV,4.6);dot(4+34*sin(a),-8-36*cos(a),7,PK,K,3)},
 sand(){},chain(){line(0,-150,0,-6,K,6);line(0,-150,0,-6,GL,2.8);dot(0,-6,5,PK,K,2.4)},dj(){},
 wheel(){line(2,0,2,-40,K,10);line(2,0,2,-40,SK,6);push(2,-40,.6*sin(T*1.3)+DOORK*4);dot(0,0,15,null,K,9);dot(0,0,15,null,GD,5);for(let i=0;i<3;i++)line(0,0,15*cos(i*TAU/3),15*sin(i*TAU/3),K,4.4);dot(0,0,4.4,PK,K,2);pop()}}
// ---------- party hats: 25 different ones ----------
const HATN={gb:['bowler','#2a2f5c',PK],us:['top','#c8323a','#fff'],in:['turb',PK,GD],jp:['band',GD,'#e8323c'],kr:['cone',CY,'#fff'],ph:['crown',GD,'#e8323c'],id:['cone','#ff8a3a','#fff'],it:['chef','#fff',PK],fr:['beret','#e8323c',GD],br:['feather','#3ad07a',GD],ar:['top','#5ab0f0',GD],mx:['wide','#f0c04a',PK],co:['cone','#ffe14a','#3a6ae8'],tr:['fest','#8a3ad0',GD],de:['alpine','#3a9a5a','#e8323c'],au:['wide','#c89a5a','#fff'],vn:['conical','#f0d898','#e8323c'],th:['spire',GD,PK],pl:['flower',PK,GD],eg:['band','#3a7ad8',GD],se:['candle',GD,'#fff'],za:['cone','#3ad07a','#ffb02e'],ng:['cap2','#3ad07a','#fff'],sa:['cone','#8affa0','#fff'],ca:['tuque','#e8323c','#fff']}
function partyHat(n,d,a){const [k,co,c2]=HATN[n]||['cone',PK,'#fff'];push(0,0,a-d*.05,d,1)
 const pom=(x,y,q=3.6,cl=c2)=>dot(x,y,q,cl,K,1.6)
 if(k==='cone'){poly([-11,-13,1,-41,14,-14],co,K,2.2);pathL([-7,-20,8,-24],c2,2.6);pathL([-3,-28,6,-31],c2,2.2);pom(1,-42,4.4)}
 else if(k==='bowler'){c.beginPath();c.arc(1,-15,12,PI,TAU);c.closePath();paint(co,K,2.2);box(-16,-17,35,5,co,K,2,2.5);box(-11,-20,24,4,c2);star(9,-19,5,0,0)}
 else if(k==='top'){poly([-10,-15,-12,-37,14,-37,12,-15],co,K,2.2);box(-16,-17,35,5,co,K,2,2.5);box(-11,-23,24,6,c2,K,1.4);star(1,-29,5,0,0)}
 else if(k==='turb'){blob([-18,-10,-16,-24,0,-31,16,-25,18,-11,0,-15],co,K,2.2,.6);curve([-15,-14,0,-22,16,-15],lit(co,.4),2.4);curve([-13,-21,2,-27,13,-23],lit(co,.4),2);dot(4,-22,4,c2,K,1.6);curve([4,-26,7,-36,2,-42],K,5);curve([4,-26,7,-36,2,-42],c2,2.4)}
 else if(k==='band'){curve([-18,-9,0,-17,18,-11],K,8);curve([-18,-9,0,-17,18,-11],co,4.6);for(const x of [-7,10]){const w=3*sin(T*7+x);line(x*.7,-15,x+w,-33,K,2.6);star(x+w,-36,7,T*2,0)}}
 else if(k==='crown'){poly([-14,-12,-17,-31,-7,-22,1,-35,9,-22,18,-31,16,-12],co,K,2.2);for(const x of [-8,1,10])pom(x,-16,2.4)}
 else if(k==='chef'){blob([-13,-14,-17,-26,-8,-33,1,-36,10,-33,17,-25,13,-14],vert(-36,24,'#ffffff','#d9dfee'),K,2.1);box(-13,-17,26,6,c2,K,2,2);star(12,-28,5,0,0)}
 else if(k==='beret'){blob([-17,-13,-14,-24,4,-28,20,-20,14,-12,-2,-16],co,K,2.2,.6);line(2,-27,3,-33,K,3);star(-8,-20,5,.3,0)}
 else if(k==='feather'){curve([-18,-9,0,-17,18,-11],K,8);curve([-18,-9,0,-17,18,-11],c2,4.6);for(let i=-2;i<3;i++){push(i*5,-15,i*.26);blob([0,0,-6,-14,0,-28,6,-14],[PK,co,CY,co,PK][i+2],K,2,.7);pop()}}
 else if(k==='wide'){c.beginPath();c.ellipse(1,-12,26,6,0,0,TAU);paint(co,K,2.2);blob([-10,-13,-9,-27,1,-31,11,-27,12,-13],co,K,2.2,.5);curve([-10,-16,1,-19,12,-16],c2,3.4);for(let i=-2;i<3;i++)pom(1+i*10,-7,2)}
 else if(k==='fest'){poly([-10,-14,-8,-35,10,-35,12,-14],co,K,2.2);pathL([-9,-24,11,-24],c2,3);star(1,-19,4.4,0,0);curve([1,-35,14,-36,16,-24],c2,2.4)}
 else if(k==='alpine'){blob([-13,-14,-9,-30,4,-34,13,-22,15,-14],co,K,2.2,.4);curve([-17,-12,0,-16,20,-11],K,6.6);curve([-17,-12,0,-16,20,-11],lit(co,-.2),3.6);poly([10,-20,20,-40,15,-19],c2,K,1.8)}
 else if(k==='conical'){poly([-23,-9,0,-29,23,-9],grad(-20,-28,40,20,'#fff0c0','#e8c274','#b98a44'),K,2);dot(0,-9.4,23,'#e8c274',K,1.8,4.6);curve([-15,-13,0,-17,15,-13],c2,2.6);star(0,-20,5,0,0)}
 else if(k==='spire'){poly([-12,-13,-8,-25,-3,-27,1,-45,5,-27,10,-25,14,-13],co,K,2.2);pathL([-8,-22,10,-22],c2,2.4);pom(1,-18,2.6)}
 else if(k==='flower'){for(let i=0;i<5;i++){const x=-14+i*7,y=-14-7*sin((i+.5)*PI/5);dot(x,y,5.4,[PK,GD,CY,PK,'#fff'][i],K,1.8);dot(x,y,1.8,K)}}
 else if(k==='candle'){curve([-18,-9,0,-17,18,-11],K,8);curve([-18,-9,0,-17,18,-11],co,4.6);for(let i=-1;i<2;i++){box(i*9-1.6,-29,4.4,14,'#fff',K,1.6);dot(i*9+.6,-33,3,'#ffb03a',K,1.4,4.4)}}
 else if(k==='cap2'){blob([-15,-13,-13,-27,2,-30,15,-26,16,-13],co,K,2.2,.4);pathL([-13,-19,15,-20],c2,3);for(let i=-1;i<2;i++)dot(i*8+1,-24,2,c2)}
 else if(k==='tuque'){c.beginPath();c.arc(0,-13,15,PI,TAU);c.closePath();paint(co,K,2.2);box(-17,-16,35,6,c2,K,2,3);dot(0,-30,6,c2,K,2)}
 pop()}
{const g0=gear;gear=(k,d,a=0)=>k[0]==='@'?partyHat(k.slice(1),d,a):g0(k,d,a)}
Object.assign(HOLD,{maraca:(sd)=>[[24,-16-9*sin(T*14)],[-20,-14+9*sin(T*14)]],lampx:()=>[[22,-24],[16,2]],spoon:(sd)=>[[26,-6-12*abs(sin(T*6+sd))],[-20,8]],hug:()=>[[17,-5],[15,8]],sleep:()=>[[16,9],[-14,12]],hang:()=>[[8,-33],[-6,-33]],reachout:(sd)=>[[33,-10+2*sin(T*8+sd)],[29,4]],hush:()=>[[14,4],[-19,10]],tug:(sd)=>[[32+4*sin(T*7+sd),-2],[24+4*sin(T*7+sd),4]],clap:(sd)=>{const q=8*abs(sin(T*7+sd));return[[22,-8+q*.3],[22-q*.6,4]]},trump:()=>[[31,-6],[24,3]],juice:()=>[[25,-10],[-21,11]],case:()=>[[24,9],[-20,8]],paper:(sd)=>[[24,-20-9*abs(sin(T*6+sd))],[20,-12]],lookup:()=>[[24,-18],[-21,11]]})
let held=function(a,sd){
 if(['hammer','wrench','tea','lantern','tray','bucket','pot','saw'].includes(a)){push(8,0);tool(a,undefined,sd);pop()}
 else if(a==='crate'||a==='plank'||a==='log')tool(a,undefined,sd)
 else if(a==='sleep'){const q=(T*.5+sd*.3)%1;push(14+10*q,-22-16*q,0,.7+.5*q);alpha(1-q);label('z',0,0,16,'#fff',K,4);pop()}
 else if(a==='tablet'){push(23,5,.3);box(-10,-11,20,20,'#fff0c4',K,2,2);pathL([-6,-4,0,-7,4,0,7,4],RD,2);pop()}
 else if(a==='lamp'){push(27,-20);lantern(0,14,.9);pop()}
 else if(a==='flag')tool('flag')
 else if(a==='trump'){poly([18,-2,40,-5,58,-17,58,11,40,1,18,1],GD,K,2.6);pathL([24,-2,46,-4],PK,2.6)}
 else if(a==='maraca'){for(const [x,y] of [[24,-16-9*sin(T*14)],[-20,-14+9*sin(T*14)]]){line(x,y,x+4,y-12,K,4.4);line(x,y,x+4,y-12,WDN,2.2);dot(x+6,y-19,8,x>0?'#ff8a3a':CY,K,2.2,9.4)}}
 else if(a==='lampx'){push(20,-22,-.62);poly([-6,-6,14,-12,14,12,-6,6],GD,K,2.2);dot(14,0,5,'#fffbe0',K,1.8,12);pop()}
 else if(a==='spoon'){push(26,-6-12*abs(sin(T*6+sd)),-.9);line(-4,0,20,0,K,5);line(-4,0,20,0,SV,2.6);dot(27,0,9,SV,K,2.2,6.6);pop()}
 else if(a==='juice'){push(26,-12);poly([-6,-9,6,-9,2,3,-2,3],'#ffe07acc',K,1.8);line(0,3,0,11,K,2.2);line(-4,11,4,11,K,2.2);pop()}
 else if(a==='case'){push(24,17);box(-15,-10,30,21,'#a8542e',K,2.4,3);box(-5,-15,10,6,null,K,2);line(-7,-10,-7,11,GD,2.4);line(7,-10,7,11,GD,2.4);pop()}
 else if(a==='paper'){for(let i=0;i<7;i++){const q=(T*1.6+i/7+sd*.1)%1;push(24+30*q+4*sin(i*9),-24-34*sin(q*PI*.8)+26*q,T*6+i);box(-4,-2.6,8,5.2,CC[i%6],K,1.2);pop()}}}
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
const storey=q=>{const k=podOf(q);if(k==='street')return fi(bottomK());return fi(k)-(isRoof(q)?1:0)}
const ladX=i=>i<=0?-74:LX[FLS[i]]
function way(a,b,o){if(o?.direct||!podOf(a)||!podOf(b))return[];let i=storey(a);const j=storey(b),out=[];while(i!==j){const dn=j>i,m=dn?i+1:i,x=ladX(m);const P=u=>()=>u<0?at('clock',x,-FH.clock):at(FLS[u],x,0),n=dn?i+1:i-1;out.push(['w',P(i)],['c',P(n)]);i=n}return out}
const plen=P=>{let s=0;for(let i=1;i<P.length;i++)s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
const VR=250
const HOMEJ={gb:['key'],us:[['^works',-160],'lookup'],in:[['works',-70],'wrench'],jp:['log'],kr:['drum',['works',60],'tea'],ph:[['bell',0],'clap'],id:[['^bell',228],'trump'],it:['stove'],fr:['bowl'],ar:['crank'],br:[['conf',60],'paper'],mx:[['^kit',-276],'wave'],co:[['conf',-40],'case'],tr:[['kit',110],'tray'],de:[['works',96],'hammer'],au:[['^conf',310],'lookup'],vn:['cocoa'],th:[['bell',-190],'lantern'],pl:['chain'],eg:['sand'],se:[['pend',160],'juice'],za:['lever'],ng:['dj',['pend',-170],'clap'],sa:[['pend',-60],'tray'],ca:[['gate',120],'juice']}
const okQ=q=>{const k=podOf(q);if(!k||!has(k))return false;if(typeof q==='string'&&STN[q][5]&&L<STN[q][5])return false;return true}
const homeOf=(n,lv)=>{const h=lv.home?.[n]??HOMEJ[n];for(let i=0;i<h.length;i++)if(typeof h[i]!=='string'||STN[h[i]]){if(okQ(h[i]))return[h[i],typeof h[i]==='string'?0:typeof h[i+1]==='string'&&!STN[h[i+1]]?h[i+1]:0]}const q=FLS.filter(k=>k!=='clock'&&has(k)),k=q[ALL.indexOf(n)%max(1,q.length)];return[k?[k,(ALL.indexOf(n)%5-2)*FW[k]*.3]:['street',-200-60*(ALL.indexOf(n)%5),0],'juice']}
const SPARE=['wave','juice','clap','cheer','trump']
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
const topOf=(q,i)=>{const s=q[i];if(s.o?.front)return 1;if(s.o?.in)return 0;if(s.k==='climb')return 0;const e=[s.a,s.b].filter(v=>typeof v!=='function');if(e.some(v=>v[0]==='x'||v[0]==='street'))return 1;if(e.length)return e.some(v=>isRoof(v)||podOf(v)==='clock')?1:0;if(s.k==='act')return 1;return lvIn(q,i)?0:1}
const sign=v=>v<0?-1:1
