// ===================== The sawmill zombies: round heads, torn work clothes, drawn for this film =====================
// kinds: 0 walker · 1 hat · 2 long thin one · 3 lumberjack with a log · 4 crawler · 5 flying squirrel
const ZSK=['#8fce45','#6cb654','#aed04e','#5aa86e'],ZH=[84,90,102,142,50,66],ZS=.8
function zdraw(k,v,ph,pose){ // (0,0) = its feet, facing right. ph 0..1 step, pose: run | grab | stand
 const co=ZSK[v&3],dk=lit(co,-.36),lt=lit(co,.28),a=ph*TAU,run=pose==='run',grab=pose==='grab',nap=pose==='sleep'
 const cloth=['#8a5a34','#4a6a8a','#7a3a3e','#5a6a3a'][(v+k)&3],stroke=(p,w,q)=>{curve(p,K,w+7,.6);curve(p,q,w,.6)}
 const foot=(x,y,r=0)=>{push(x,y,r);blob([-9,-10,10,-9,18,-2,14,4,-10,4],lt,K,3.2,.6);pop()}
 const claw=(x,y,r,q=1)=>{push(x,y,r,q);blob([-9,-8,5,-10,12,0,5,10,-9,8],lt,K,3.2,.6);for(const i of [-1,0,1]){line(6,i*6,17,i*8,K,8);line(6,i*6,16,i*8,lt,4)}pop()}
 const face=(x,y,r,o={})=>{push(x,y,o.a??0,r/30);dot(0,0,31,radial(0,0,31,lt,co,dk),K,4.6,29);dot(-13,-14,8,lit(co,-.18),null,0,5);dot(-19,7,5,lit(co,-.18));pathL([-20,-22,-10,-16],dk,3);pathL([-18,-14,-12,-21],dk,3)
  const wy=grab?2:0;if(nap){for(const [u,w] of [[1,-6],[18,-7]]){c.beginPath();c.arc(u,w,8,.15,PI-.15);paint(null,K,4)}curve([4,13,12,16,20,13],K,4);dot(22,20,3.4,'#bff0ff',K,1.6,5)}else for(const [u,w,rr] of [[1,-6,9.6],[18,-7,8]]){dot(u,w,rr,'#fff6a8',K,3.4);lite(u,w,20,'#ffe860',.32);dot(u+3.4,w+wy,2.5,K)}
  if(!nap){const m=run?.7+.3*sin(a*2):1;blob([-2,8,12,6,25,7,23,12+9*m,10,15+10*m,0,12+7*m],'#3a1420',K,3.4,.6);for(const [u,w] of [[2,8],[10,7],[18,7]])poly([u,w,u+6,w,u+3,w+6],'#fff4d0',K,1.6);poly([6,14+9*m,12,15+9*m,9,8+9*m],'#fff4d0',K,1.6)}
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
 const s=k===3?1.5:k===2?1.16:1,hy=k===2?-92:k===3?-76:-68;push(0,run?-3*abs(sin(a)):0,grab?0:run?.13:.03,s)
 // legs
 const hip=k===2?-44:-30;for(const d of [1,-1]){const q=run?sin(a+(d>0?0:PI)):grab?.3*sin(a+d):.2*d,lf=run?max(0,cos(a+(d>0?0:PI))):0,fx=26*q*(grab?.5:1)+(grab?-6:0),fy=-4-15*lf+(grab?8:0);stroke([d*5,hip,d*5+fx*.5+7,(hip+fy)/2,fx,fy],k===3?13:10,d>0?lit(cloth,-.35):'#4a4a5e');foot(fx+4,fy,run?-.5*lf:0)}
 // far arm
 const rch=nap?[[20,-20],[-16,-18]]:grab?[[24,k===3?-104:-118],[38,k===3?-96:-108]]:k===3?[[24,-104],[-22,-106]]:[[48,-58+5*sin(a)],[42,-40-5*sin(a)]];stroke([6,hy+34,(6+rch[0][0])/2+3,(hy+34+rch[0][1])/2+6,...rch[0]],8,dk)
 // body with a torn hem
 const t=k===2?-84:-60;blob([-19,t+4,16,t+4,22,-34,18,-22,-19,-22,-23,-36],cloth,K,4.4,.4);poly([-22,-30,-22,-16,-14,-24,-7,-13,0,-23,8,-13,14,-23,21,-16,21,-30],cloth,K,3.6);box(-19,-34,38,8,cloth);if(k===3){for(let i=0;i<3;i++)line(-20,t+14+i*12,20,t+14+i*12,'#2a1a1a66',4);line(-6,t+6,-6,-24,'#2a1a1a66',4);line(8,t+6,8,-24,'#2a1a1a66',4)}else if(v&1){box(-14,t+16,13,12,lit(cloth,.3),K,2.4);}
 face(5,hy,k===3?25:k===2?25:30,{a:grab?-.25:.04*sin(a)})
 stroke([-6,hy+36,(rch[1][0]-6)/2,(hy+36+rch[1][1])/2+8,...rch[1]],9,co);claw(...rch[0],grab?-1.3:-.1);claw(...rch[1],grab?-1.4:.1)
 if(k===3&&!grab){push(2,-112,-.06);box(-56,-13,112,26,WD,K,4.4,8);dot(56,0,9,'#e8bf84',K,3.6,13);dot(56,0,4,null,'#a86c3a',2.4,7);line(-44,-4,30,-4,WK,3);pop()}
 pop()}
const ZBW=[230,250]
const zPic=(k,v,f,pose)=>layer('z'+k+v+pose+f,k===3?330:230,k===3?330:240,()=>{push(k===3?165:115,k===3?300:215);zdraw(k,v,f/8,pose);pop()},k===3?.9:1)
function zom(k,i,ph,pose,o={}){const n=pose==='grab'?4:8,f=((floor(ph*n)%n)+n)%n*(8/n),im=zPic(k,i&3,f,pose),w=k===3?330:230,h=k===3?330:240;push(0,0,o.a??0,(o.d??1)*(o.s??1)*ZS,(o.s??1)*ZS);c.drawImage(im,k===3?-165:-115,k===3?-300:-215,w,h);if(o.cake){dot(k===3?14:12,k===2?-106:k===3?-112:k===4?-40:-68,k===3?30:25,'#f0b04a',K,4,k===3?26:22);dot(k===3?10:8,k===2?-108:k===3?-116:k===4?-43:-72,14,'#ffd88a',null,0,11);for(let j=0;j<3;j++)box(-4+j*13,(k===2?-92:k===4?-28:-54),6,12+8*((T*1.3+j*.3)%1),'#c8641e',null,0,3)}pop()}
// ---------- how far the train has come ----------
const DT=1/30
function road(lv){return lv.rd??=(()=>{const n=ceil((lv.dur+9)/DT),D=new Float64Array(n+1),k=lv.v??320;const f=typeof k==='number'?()=>k:t=>keyed(k,t,1);let s=0;for(let i=0;i<=n;i++){D[i]=s;s+=f(i*DT-4)*DT}const z=D[round(4/DT)];for(let i=0;i<=n;i++)D[i]-=z;return{D,f}})()}
const distT=(lv,t)=>{const {D}=road(lv),u=clamp((t+4)/DT,0,D.length-1.001),i=floor(u);return mix(D[i],D[i+1],u-i)}
const spdT=(lv,t)=>road(lv).f(t)
const NOSE=()=>STAGE()==='cart'?76:STAGE()==='pot'?166:352
// ---------- who comes from where ----------
// {from,to,gap,mix,way:'chase'|'ahead'|'drop'|'roof'|'glide', on:[cars], lane, hold, how, orb: share stopped by a pancake on the way, v}
function simulate(lv){const Z=[],shots=[];let id=0;const q0=T;applyState(lv,0);
 for(const w of lv.horde||[]){let t=w.from;while(t<w.to){const s=id*7+lv.L*31,mx=w.mix||[0,1,0,2],k=w.way==='glide'?5:mx[floor(rand(s)*97)%mx.length];applyState(lv,max(0,t));const on=(w.on||[CARS.at(-1)||'loco']).filter(has),car=on[id%max(1,on.length)]||'loco',z={id:id++,k,t0:t,way:w.way||'chase',car,sd:s,lane:w.lane??[48,48,0][floor(rand(s+3)*3)],h:ZH[k],dx:(rand(s+4)-.5)*170,how:w.how}
  if(z.way==='ahead'){z.X=distT(lv,t)+lv.X0+(w.far??1500)+rand(s+5)*200;z.lane=w.lane??0;let u=t;while(u<t+12&&z.X-lv.X0-distT(lv,u)>NOSE()+(z.lane?-500:8))u+=.05;z.ta=z.tk=u;z.how??=z.lane?'gone':'bump'}
  else{const v=w.v??170;z.D=(w.far??1050)*(.85+.3*rand(s+6));z.ta=t+z.D/(v*(.85+.35*rand(s+2)));if(z.way==='drop')z.ta=t+.75;if(z.way==='glide')z.ta=t+2.2;const orb=z.way!=='drop'&&rand(s+7)<(w.orb??.6);z.tk=orb?mix(t,z.ta,.5+.45*rand(s+8)):z.ta+(w.hold??2.6)*(.5+.9*rand(s+9));z.how??=orb?(lv.noflip?'trip':'splat'):'fling'}
  if(w.stop&&z.tk>w.stop){z.tk=max(z.t0+.4,w.stop+rand(s+1)*(w.spr??.5));z.how=w.stopHow??'fling'}
  Z.push(z);t+=w.gap*(.6+.8*rand(s+11))}}
 const posts=lv.noflip?[]:['f1','f0','f2','f3','f4','f5'];for(const z of Z)if(z.how==='splat'&&z.tk>.5){applyState(lv,z.tk-.5);const p=zpos(z,z.tk);let b=null,m=1e9;for(const f of posts){const s=STN[f];if(!has(s[0])||(PST[s[0]]?.k??1)<1||L<s[5]||f==='f2'&&PST.store?.open)continue;const e=stAt(f),d=hypot(e[0]-p[0],e[1]-p[1])+((p[0]-e[0])*s[3]<0?400:0)+80*rand(z.sd+f.charCodeAt(1));if(d<m){m=d;b=f}}if(b)shots.push({t0:z.tk-.45,t:z.tk,z,f:b});else z.how='trip'}
 shots.sort((a,b)=>a.t0-b.t0);T=q0;return{Z,shots,kills:Z.map(z=>z.tk).map(q=>{if(!lv.warp||q<0)return q;let u=q;while(u<lv.dur+1&&lv.warp(u)<q)u+=.05;return u}).filter(t=>t>0&&t<lv.dur).sort((a,b)=>a-b)}}
const sideOf=k=>k==='loco'?[-110,STAGE()==='big'?300:120]:[-112,112]
function zpos(z,t){ // -> [x,y,pose,angle]
 if(z.way==='ahead'){const x=z.X-DISTat(t);return[x,gy(x)+z.lane+6,'stand',0,-1]}
 if(z.way==='drop'||z.way==='glide'){const e=at(z.car,z.dx*.55,roofY(z.car));if(t>=z.ta)return[e[0],e[1],z.way==='glide'?'run':'stand',0,1];if(z.way==='drop'){const u=(z.ta-t)/.75;return[e[0]+90*u,e[1]-760*u*(1-.35*(1-u)),'grab',.5*u,1]}const u=(t-z.t0)/(z.ta-z.t0);return[mix(e[0]+(z.id%2?-900:820),e[0],E(0,1,u)*.4+u*.6),mix(e[1]-420,e[1]-20,u)+90*sin(u*PI*1.6),'run',.2*cos(u*5),z.id%2?1:-1]}
 const s=sideOf(z.car),tail=z.lane===0,tx=tail?at(CARS.at(-1)||'loco',STAGE()==='cart'&&!CARS.length?-74:-118,0)[0]-22-26*(z.id%4):at(z.car,z.dx*.6,0)[0],u=sat((t-z.t0)/(z.ta-z.t0)),x=mix(tx-z.D,tx,u<.8?u*1.08:mix(.864,1,(u-.8)/.2));const ln=inBR(x+DIST)?min(z.lane,8):z.lane;if(t<z.ta-.3)return[x,gy(x)+ln+5,'run',0,1]
 if(z.way==='roof'){const k=E(z.ta-.3,z.ta,t),e=at(z.car,z.dx*.6+40*max(0,t-z.ta),roofY(z.car));return[mix(x,e[0],k),mix(gy(x)+5,e[1],k)-60*sin(k*PI),t<z.ta?'grab':'run',0,1]}
 const k=E(z.ta-.3,z.ta,t),hy=z.k===4?2:z.k===3?52:z.k===2?40:30+12*rand(z.sd+12);return[mix(x,tx,k),mix(gy(x)+z.lane+5,gy(tx)+hy-(tail?40:0),k)-34*sin(k*PI),'grab',(tail?.1:-.1)+.05*sin(t*5+z.id),1]}
let DISTat=t=>DIST
function drawZ(z,row){const t=S.lv.warp?S.lv.warp(T):T;if(t<z.t0||t>z.tk+2.4)return;const at0=min(t,z.tk),p=zpos(z,at0),q=t-z.tk,r=z.lane<0?0:(z.lane===0&&z.way==='chase'&&q<=0)?1:2;if(r!==row)return
 const X=960+(p[0]-cam.x)*cam.z;if(q<0&&(X<-260||X>2200))return
 const ph=(z.sd*.13+(p[2]==='run'?t*2.7*(z.k===3?.7:1):t*1.6))%1
 if(q<=0){if(p[2]!=='grab'&&z.k!==5)dot(p[0],p[1]+1,z.h*.34,'#1a0f1466',null,0,8);push(p[0],p[1]);zom(z.k,z.id,ph,z.k===5?'run':p[2],{a:p[3],d:p[4]});pop();if(z.way==='chase'&&p[2]==='run'&&z.id%2)puff(p[0]-34,p[1]-8,26+18*((t*3)%1),z.id,.4*(1-(t*3)%1));return}
 if(z.how==='gone')return
 const dx=distT(S.lv,z.tk+q)-distT(S.lv,z.tk) // the wood it is left behind in
 if(z.how==='splat'||z.how==='trip'||z.how==='stopred'){ // stands still or falls over, the train leaves it behind
  const x=p[0]-dx,Y=inBR(x+DIST)?p[1]+800*max(0,q-.25)**2:p[2]==='run'?gy(x)+(z.lane||6)+5:min(gy(x)+40,p[1]+900*q*q);if(960+(x-cam.x)*cam.z<-260)return;if(z.how==='trip'){const k=E(0,.3,q);push(x,Y-(z.k===4?0:12*k),1.45*k);zom(z.k,z.id,ph,'run');pop();dust(z.tk+.25,x+40,Y,5,.7,0)}else{push(x,Y);zom(z.k,z.id,q<.12?ph:.1+.05*sin(t*9),z.k===4||z.k===5?'run':'stand',{a:.12*sin(q*14)*exp(-3*q),cake:z.how==='splat'});pop();if(z.how==='splat')bits(z.tk,p[0]+10,p[1]-z.h*.6,6,['#f0b04a','#ffd88a'],{v:220,drag:SPD*.6})}return}
 const bump=z.how==='bump',vx=bump?260-190*q:-(220+SPD*.7+90*rand(z.sd)),vy=bump?-(760+200*rand(z.sd+1)):-(420+160*rand(z.sd+1)),x=p[0]+vx*q-(bump?dx*.5:0),y0=p[1]+vy*q+1250*q*q,fl=gy(x)+(z.lane>0?z.lane:40)+4,land=y0>fl&&q>.2&&!inBR(x+DIST)
 if(land&&z.how!=='fly'){const kq=q-.0;push(x,fl-8,1.5);alpha(1-E(1.6,2.2,q));zom(z.k,z.id,ph,'run');pop();return}
 push(x,y0-z.h*.45,(z.id%2?1:-1)*q*(bump?6:8));c.translate(0,z.h*.45);zom(z.k,z.id,t*3,'grab');pop();if(q<.4){for(let i=0;i<5;i++){const b=i*TAU/5+z.id,rr=20+120*q;push(p[0]+rr*cos(b),p[1]-z.h*.5+rr*sin(b),b,1-q);star(0,0,11,0,0);pop()}}}
const drawHorde=row=>{for(const z of S.Z)drawZ(z,row)}
function drawShots(){for(const s of S.shots){const u=(T-s.t0)/(s.t-s.t0);if(u<0||u>1)continue;const e=stAt(s.f),d=STN[s.f][3],a=[e[0]+d*40,e[1]-62],p=zpos(s.z,s.t),y1=p[1]-s.z.h*.6,X=v=>mix(a[0],p[0]+10,v),Y=v=>mix(a[1],y1,v)-90*sin(v*PI);for(let i=4;i>=1;i--){const v=max(0,u-i*.05);dot(X(v),Y(v),10-i*1.6,'#ffe08a66')}push(X(u),Y(u),T*16);dot(0,0,15,'#f0b04a',K,3.4,8);dot(-2,-2,7,'#ffd88a',null,0,3);pop()}}
