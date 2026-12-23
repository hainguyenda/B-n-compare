// ---------- Water ----------
const TONE={day:['#0f7f94','#bff6ff'],dusk:['#0e4a5e','#ffd9b8'],night:['#0a2c4a','#a8d4ff'],storm:['#12403c','#cfe6dc'],red:['#22183e','#ffb3b0'],fog:['#3f7482','#ecf7f8']};
const wave=(x,u,sky)=>{const a=sky=='storm'?3.4:sky=='fog'?1:1.8;return WL+a*sin(x*.021+u*1.5)+a*.6*sin(x*.052-u*2.1)};
const back=(sky,u,cx,cy,z,SC)=>{const zb=1.06+(z-1)*.5,s=1920/1344*zb,wy=540+(WL-cy)*SC,ox=(cx-CX)*.35+16*sin(u*.035);const x0=960-(CX+ox)*s;c.setTransform(1,0,0,1,0,0);const b=BG[sky];let y=wy-WL*s;if(y>0)y=0;if(y+756*s<1080)y=1080-756*s;ST(1,0,0,1,0,0);c.drawImage(b,cl(x0,1920-1344*s,0),y,1344*s,756*s);return[s,x0,y]};
const bubbles=(x,y,u,n,sd,h=60,w=16,a=.8)=>{c.save();c.strokeStyle='#e6fbff';c.fillStyle='#ffffff30';for(let i=0;i<n;i++){const v=(u*(.5+.4*rnd(sd+i))+rnd(sd+i*3))%1,r=1+2.4*rnd(sd+i*7);const yy=y-h*v;if(yy<WL+2)continue;c.globalAlpha=a*(1-v);c.lineWidth=.8;c.beginPath();c.arc(x+(rnd(sd+i*5)-.5)*w+3*sin(u*4+i),yy,r,0,TAU);c.fill();c.stroke()}c.restore()};
const splash=(x,d,s,sd=0)=>{if(d<0||d>1.5)return;const g=1-exp(-d*7),f=1-E(.45,1.5,d);c.save();for(let i=0;i<9;i++){const q=(i-4)/4,h=(74-34*abs(q))*s*g*(1-.5*E(.5,1.5,d));for(let k=0;k<3;k++)spr('foam',x+q*(12+24*d)*s,WL-h*(k+.6)/3+30*d*d*s,(.045+.045*rnd(i+k+sd))*s*(1+.7*d),.8*f*(1-.2*k),i+k)}c.globalAlpha=f;c.fillStyle='#f2fdff';for(let i=0;i<16;i++){const a=-PI*(.18+.64*rnd(i+sd)),v=(90+90*rnd(i+3+sd))*s,X=x+v*cos(a)*d,Y=WL+v*sin(a)*d+150*d*d*s;if(Y<WL+2){c.beginPath();c.arc(X,Y,1.7*s+.5,0,TAU);c.fill()}}c.restore();c.save();c.globalAlpha=.7*f;c.strokeStyle='#f2fdff';c.lineWidth=1.6;c.beginPath();c.ellipse(x,WL+2,(18+70*d)*s,(3+6*d)*s,0,0,TAU);c.stroke();c.restore()};
const uboom=(x,y,s,d,sd=0)=>{if(d<0||d>1.9)return;const g=1-exp(-d*8);glow(x,y,150*s,'#d8fbffff',1*(1-cl(d/.35)));glow(x,y,70*s,'#ffd27aff',1.1*(1-cl(d/.18)));c.save();c.globalAlpha=.75*(1-cl(d/.6));c.strokeStyle='#eafdff';c.lineWidth=5*s*(1-cl(d/.6))+.6;c.beginPath();c.arc(x,y,115*s*g,0,TAU);c.stroke();c.restore();for(let i=0;i<14;i++){const a=rnd(i+sd)*TAU,v=(34+38*rnd(i+5))*s*g;spr('sea',x+v*cos(a),y+v*sin(a)*.8-34*d*s,(.07+.09*rnd(i+2))*s*(1+.5*d),.85*(1-E(.3,1.5,d)),i+d)}bubbles(x,y,sd+d*1.1,16,sd,90*s+30,70*s,1-d/1.9);if(y<WL+95)splash(x,d-.08,s*(1.25-(y-WL)/130),sd)};
// ---------- Camera ----------
const camOf=L=>L.cam??=(()=>{const k0=L.ship,zw=[0,1.72,1.6,1.24,1.1][k0],cyw=[0,352,346,338,334][k0],W=[CX,cyw,zw],S=L.S,k=[[0,CX,cyw,zw*1.08],[2.4,...W]],dr=(p,t)=>[p[0]+8*sin(t),p[1],p[2]*1.035];
 L.add.forEach((a,i)=>{const t=3+2*i,sl=S.slot[a[0]],rm=S.rooms[S.R[a[0]]],x=sl?S.X(sl[0]):S.X((rm[0]+rm[1])/2),y=sl?S.Y(sl[1])-14:S.Y(S.fl[rm[2]])-22;k.push([t,x,y,zw+.75],[t+1.4,x,y,zw+.82])});k.push([L.b+1,...W]);
 const Rr=[S.RR-40*S.s*2,WL-10,zw+.55],Lf=[S.L+40*S.s*2,WL-10,zw+.55],Un=[CX,WL+66,zw+.4],Rm=[S.X(700),S.Y(S.fl[0])-26,zw+.95],Up=[CX+30,WL-90,zw+.35];const shots=k0<2?[Rr,W,Rm,Lf,W]:[W,Rr,Rm,Un,W,Up,Lf,Rm];let t=L.b+1,i=0;
 while(t<L.warnAt-2){const q=shots[i++%shots.length];k.push([t+1.1,...q],[t+4.6,...dr(q,t)]);t+=5}
 k.push([L.warnAt+.7,...W],[L.warnAt+4.4,...dr(W,0)],[L.warnAt+5.6,...(/UNDER|DEEP|FINS|MINES/.test(L.warn)?Un:/LOOK|SKY|PARA/.test(L.warn)?Up:Rr)],[L.warnAt+9.5,...W],[L.sec,...dr(W,1)]);return k.sort((a,b)=>a[0]-b[0])})();
// ---------- The crew ----------
const JOB={it:['ammo','fix','fix'],jp:['work','visit'],de:['work','fix'],eg:['food'],co:['medic'],pl:['ammo','ammo'],mx:['veg','work'],in:['visit','work'],se:['ammo','fix']},ACT={it:'fix',jp:'radar',de:'pedal',eg:'cook',co:'heal',pl:'sort',mx:'water',in:'radar',se:'sort'};
const BRD=[0,9.5,10.5,11,11.5];
const route=(L,a,b)=>{const S=L.S,P=[],yy=(q)=>q.row<0?S.Y(S.dy(q.x)):S.Y(S.fl[q.row]),pt=(x,r)=>[S.X(x),yy({x,row:r})];const deckTo=(x0,x1)=>{const v=S.deck.map(p=>p[0]).filter(x=>x>min(x0,x1)&&x<max(x0,x1));if(x1<x0)v.reverse();return v.map(x=>pt(x,-1))};
 P.push(pt(a.x,a.row));if(a.row==b.row){if(a.row<0)P.push(...deckTo(a.x,b.x));P.push(pt(b.x,b.row));return P}const l=S.lad+(a.o??0);if(a.row<0)P.push(...deckTo(a.x,l));P.push(pt(l,a.row),pt(l,b.row));if(b.row<0)P.push(...deckTo(l,b.x));P.push(pt(b.x,b.row));return P};
const segV=(a,b)=>abs(a[0]-b[0])<1.5?62:92;
const pathLen=P=>{let t=0;for(let i=1;i<P.length;i++)t+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])/segV(P[i-1],P[i]);return t};
const pathPos=(P,d)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=hypot(b[0]-a[0],b[1]-a[1])/segV(a,b);if(d<=l){const k=l?d/l:1,v=abs(a[0]-b[0])<1.5&&a[1]!=b[1];return[mix(a[0],b[0],k),mix(a[1],b[1],k),v,v?0:b[0]>a[0]?1:-1]}d-=l}const e=P.at(-1);return[e[0],e[1],false,0]};
// Trouble on board: leaks where the hull is hit, fires on deck level, and one big emergency per level.
const evOf=L=>L.ev2??=(()=>{const s=sim(L),S=L.S,E0=[],R=Object.entries(S.rooms),low=S.fl.length-1;let last=-9;for(const h of s.HIT){if(h[0]-last<4.5||h[0]<L.b)continue;last=h[0];const c0=R.filter(q=>q[1][2]==low).sort((a,b)=>abs(S.X((a[1][0]+a[1][1])/2)-h[2])-abs(S.X((b[1][0]+b[1][1])/2)-h[2]))[0][1];E0.push({k:'leak',a:h[0]+.12,x:h[1]>0?c0[1]-16:c0[0]+16,wall:h[1],r:c0,dur:3})}
 if(L.n>1){const a=L.n>2?L.b+9.5+(L.n%3)*2:L.warnAt+2,q=R[floor(rnd(L.n*7+2)*R.length)][1],fire=L.n%2;E0.push({k:fire?'fire':'leak',big:1,a,x:(q[0]+q[1])/2,wall:rnd(L.n)>.5?1:-1,r:q,dur:3.4})}
 return E0.filter(e=>!E0.some(o=>o!=e&&o.big&&!e.big&&abs(o.a-e.a)<7)).sort((a,b)=>a.a-b.a)})();
const plan=(L,have)=>{const S=L.S,home=have.filter(q=>S.R[q]&&S.rooms[S.R[q]]).map((q,i)=>{const r=S.rooms[S.R[q]],same=have.filter(o=>S.R[o]==S.R[q]);return{q,x:mix(r[0],r[1],(same.indexOf(q)+1)/(same.length+1)),row:r[2],o:(CC.indexOf(q)%2?10:-10)}});for(const q of['se','kr','id','br','tr'])if(have.includes(q)&&S.slot[q])home.push({q,x:S.slot[q][0],row:-1,o:0,gun:1});return home};
const crew=(L,u,s,have,away)=>{const n=L.n,S=L.S,BR=BRD[L.ship],home=plan(L,have),guns=s.guns.filter(g=>have.includes(g.c)&&!['fr','au'].includes(g.c)),EV=evOf(L),RESP=new Map(),busy=new Set();
 const hits=s.HIT.map(h=>h[0]),panic=hits.some(a=>u>a&&u<a+1.1);
 // Gunners run down too when it gets really bad.
 for(const e of EV){if(u<e.a-.01||u>e.a+14)continue;const need=e.big?min(5,max(2,floor((e.r[1]-e.r[0])*S.s/(BR*2.15)))):1,row=e.r[2],picks=[];for(let m=0;m<need;m++){const tx=e.big?mix(e.r[0]+20,e.r[1]-20,need<3?[.2,.8][m]:need<4?[.5,0,1][m]:need<5?[.33,.67,0,1][m]:[.5,0,1,.25,.75][m]):e.x-e.wall*26;let best=null;for(const h of home){if(busy.has(h.q))continue;const P=route(L,h,{x:tx,row}),T=pathLen(P);if(T>6)continue;if(!best||T<best.T)best={h,P,T,tx}}if(!best)break;busy.add(best.h.q);picks.push(best)}
  if(!picks.length)continue;picks.forEach((p,m)=>{p.T0=p.T;p.T+=m*.22});const T1=max(...picks.map(p=>p.T));e.arr=e.a+min(...picks.map(p=>p.T));e.done=e.a+T1+e.dur+(e.big?.8:0);picks.forEach((p,m)=>{RESP.set(p.h.q,{e,P:p.P,T:p.T0,end:e.done,m,tx:p.tx});if(p.h.gun&&u>e.a+m*.22&&u<e.done+p.T0)away.add(p.h.q)})}
 // Water and fire in the rooms, behind the crew.
 for(const e of EV){if(u<e.a||u>(e.done??e.a+9)+2.5)continue;const arr=e.arr??e.a+8,done=e.done??e.a+9,x0=S.X(e.r[0]-8),x1=S.X(e.r[1]+8),fy=S.Y(S.fl[e.r[2]]),H=(L.ship==4?88:L.ship==3?104:150)*S.s,f=u<arr?cl((u-e.a)/(e.big?2.2:1.2)):1-cl((u-arr)/(done-arr));c.save();c.beginPath();c.rect(x0,fy-H,x1-x0,H+3);c.clip();
  if(e.k=='leak'){const hx=S.X(e.big?(e.wall>0?e.r[1]+2:e.r[0]-2):e.x+e.wall*8),hy=fy-H*.55,lv=(e.big?.5:.2)*H*min(1,f*1.3+(u>arr?.12*(1-cl((u-done)/2)):0)*(u>arr?1:0));if(f>0){const D=-e.wall*(e.big?64:34);for(let k=0;k<3;k++){c.beginPath();c.moveTo(hx,hy+k*2-2);c.quadraticCurveTo(hx+D*(.5+.1*k)*f,hy-2,hx+D*(1+.12*k)*f,fy-lv);c.strokeStyle=['#dffaff','#8fdcf0','#ffffff'][k];c.globalAlpha=.85;c.lineWidth=(e.big?6:3.4)*(1-.25*k)*(.6+.4*f);c.stroke()}c.globalAlpha=1;for(let i=0;i<8;i++){const v=(u*2.3+i/8)%1;spr('foam',hx+D*f+(rnd(i)-.5)*26*v,fy-lv-10*v,.02+.03*v,.8*(1-v),i)}}
   if(lv>.6){const g=c.createLinearGradient(0,fy-lv,0,fy);g.addColorStop(0,'#7fe4f5cc');g.addColorStop(1,'#1d7f9ad0');c.fillStyle=g;c.beginPath();c.moveTo(x0,fy+3);for(let x=x0;x<=x1+4;x+=4)c.lineTo(x,fy-lv+1.3*sin(x*.3+u*7));c.lineTo(x1+4,fy+3);c.fill();e.lv=lv}else e.lv=0}
  else if(f>0){const w=x1-x0,cx=(x0+x1)/2;c.fillStyle=`rgba(40,14,6,${.45*f})`;c.fillRect(x0,fy-H,w,H);glow(cx,fy-14,w*.7*f,'#ff6a20ff',.7*f);for(let m=0;m<11;m++){const v=(u*2.2+m/11+rnd(m)*.3)%1;spr('ex1',cx+(m/10-.5)*w*.86,fy-4-20*v*f,(.075+.06*(1-v))*f*(1+.3*sin(u*9+m)),(1-v)*.95,u*2+m)}for(let m=0;m<6;m++){const v=(u*.6+m/6)%1;spr('sm1',cx+(m-2.5)*w*.15,fy-H+12-8*v,.07+.08*v,.7*f,m)}}
  else for(let m=0;m<5;m++){const v=cl(u-done);spr('sm0',(x0+x1)/2+(m-2)*(x1-x0)*.18,fy-16-20*v,.06+.05*v,.6*(1-v),m)}
  c.restore()}
 const out=[];
 home.forEach((h,i)=>{const q=h.q;if(h.gun&&!away.has(q))return;const ci=CC.indexOf(q),bi=L.add.findIndex(a=>a[0]==q),jn=bi>=0?cl((u-3-bi*2)/.35):1;if(jn<=0)return;const fy=h.row<0?S.Y(S.dy(h.x)):S.Y(S.fl[h.row]);let x=S.X(h.x),y=fy,dir=cos(u*.9+i)>0?1:-1,vert=0,mode='idle',carry=null;
  const start=(bi>=0?3+bi*2+1:0)+rnd(ci*3+n)*2,jobs=JOB[q]??['visit'];let t0=start,job='work',P=null,T=0,work=0,load=null,t=0;
  for(let k=0;k<80&&t0<=u;k++){const R=sd=>rnd(ci*31+k*17+n*5+sd);job=jobs[k%jobs.length];let D=null;load=null;work=1;
   if(job=='ammo'&&guns.length){const g=guns[floor(R(1)*guns.length)],sx=S.slot[g.c][0];D={x:cl(sx+(R(2)>.5?34:-34)/S.s*.5,S.deck[0][0]+10,S.deck.at(-1)[0]-10),row:-1};load='ammo'}
   else if(job=='fix'){const deckFix=R(3)>.45,o=home.filter(a=>a.q!=q&&!a.gun);if(deckFix)D={x:mix(S.deck[0][0]+40,S.deck.at(-1)[0]-60,R(4)),row:-1};else if(o.length){const a=o[floor(R(4)*o.length)];D={x:a.x+(R(5)-.5)*60,row:a.row}}work=2.2}
   else if(job!='work'){const o=home.filter(a=>a.q!=q&&!a.gun);if(R(8)>.5&&guns.length&&job!='visit'){const g=guns[floor(R(6)*guns.length)];D={x:cl(S.slot[g.c][0]-26,S.deck[0][0]+10,1200),row:-1}}else if(o.length){const a=o[floor(R(6)*o.length)];D={x:a.x+(R(7)>.5?26:-26),row:a.row}}load=job=='visit'?null:job;work=.9}
   P=D?route(L,h,D):null;T=P?pathLen(P):0;const dur=P?2*T+work+.4+R(8):1.8+2*R(9);if(u<t0+dur){t=u-t0;break}t0+=dur;P=null}
  if(P){if(t<T){const p=pathPos(P,t);[x,y,vert]=p;dir=p[3]||dir;mode='go';carry=load}else if(t<T+work){[x,y]=P.at(-1);mode='job'}else if(t<2*T+work){const p=pathPos([...P].reverse(),t-T-work);[x,y,vert]=p;dir=p[3]||dir;mode='go'}}
  const rs=RESP.get(q);if(rs){const tt=u-rs.e.a-rs.m*.22;if(tt<0);else if(tt<rs.T){const p=pathPos(rs.P,tt);[x,y,vert]=p;dir=p[3]||dir;mode='go';carry=null}else if(u<rs.end){[x,y]=rs.P.at(-1);vert=0;mode='resp';dir=rs.e.k=='fire'?(S.X((rs.e.r[0]+rs.e.r[1])/2)>x+1?1:-1):rs.e.wall}else if(u<rs.end+rs.T){const p=pathPos([...rs.P].reverse(),u-rs.end);[x,y,vert]=p;dir=p[3]||dir;mode='go';carry=null}}
  if(mode=='idle')x+=ACT[q]=='pedal'?0:9*sin(u*.8+i*2);
  if(panic&&mode=='idle')x+=3*sin(u*38+i);
  const run=mode=='go'&&!vert,bob=run?abs(sin(u*15+i))*3.2:vert?0:abs(sin(u*3+i))*1,r=BR*(jn<1?.4+.6*jn+.25*sin(jn*PI):1),by=y-BR-bob,fl=mode=='resp'&&rs.e.lv?min(rs.e.lv*.55,7):0;
  if(vert){c.save();c.strokeStyle='#17100e';c.lineWidth=.8;c.restore()}
  ball(q,x,by-fl*.4,r,{look:vert?0:dir,rot:run?dir*.12:vert?.08*sin(u*12+i):0,sq:run?.05*sin(u*28+i):0});
  if(rs&&rs.e.k=='fire'&&mode!='idle'&&mode!='job'){c.save();c.translate(x,by);c.scale(BR/14,BR/14);c.translate(-x,-by);extinguisher(x,by,dir,u,i,mode=='resp',x+dir*46);c.restore()}
  else if(mode=='resp'){const sw=sin(u*11+i),hx=x+dir*(BR+3);if(rs.m%2==0||!rs.e.big){stroke([x+dir*5,by-3,x+dir*(9+5*sw),by-10+9*max(0,sw)],'#cfc6b8',2);if(sw>.8)sparks(hx+dir*4,by+1,u,ci,'#ffd27a')}else{prop('ammo',hx,by+2,u,i);for(let m=0;m<4;m++){const v=(u*1.7+m/4)%1;c.fillStyle='#bff2ff';c.globalAlpha=1-v;c.beginPath();c.arc(hx+dir*26*v,by-6-26*v+44*v*v,1.8,0,TAU);c.fill();c.globalAlpha=1}}}
  if(carry)prop(carry,x,by-r-3,u,i);
  if(mode=='job'&&job=='fix')sparks(x+dir*BR,by+3,u,ci);
  if(mode=='idle'){const a=ACT[q],ex=x+dir*BR;if(a=='pedal')glow(x,by,22,'#ffe06aff',.2+.2*abs(sin(u*16)));else if(a=='radar'&&sin(u*1.6+i)>.3){c.save();c.strokeStyle='#7dffb0';c.globalAlpha=.7;c.lineWidth=1.1;c.beginPath();c.arc(ex+3,by-7,3+6*((u*2)%1),0,TAU);c.stroke();c.restore()}else if(a=='cook')for(let m=0;m<3;m++){const v=(u*1.2+m/3)%1;spr('sm0',ex+3*sin(u+m),by-6-16*v,.02+.025*v,.5*(1-v),m)}else if(a=='fix'&&sin(u*1.3+i)>.2)sparks(ex,by+3,u,ci)}
  const top=by-r-5,sz=L.ship<3?.72:.95;const sy=(txt,col,a,dy=0)=>{c.save();c.translate(x,top-dy);c.scale(sz,sz);say(0,0,txt,col,a);c.restore()};
  if(rs){const d=u-rs.e.a-rs.m*.22;if(d>0&&d<1.9)out.push(()=>sy(rs.e.big?(rs.e.k=='fire'?['BIG FIRE!','HELP!','COMING!','WATER!','HURRY!']:['WE ARE LEAKING!','PUMPS!','COMING!','PATCH IT!','HURRY!'])[rs.m]:rs.e.k=='fire'?'FIRE!':'LEAK!',rs.e.k=='fire'?'#d9372b':'#0b6f8f',1-E(1.5,1.9,d),rs.m%2*23))}
  else if(mode=='go'&&carry&&t<.9)out.push(()=>sy({ammo:'AMMO!',food:'FOOD!',medic:'MEDIC!',veg:'CHILI!'}[carry],'#3a5a1a',1-E(.7,.9,t),12));
  else if(mode=='job'&&job=='fix'&&t<T+.8)out.push(()=>sy('FIX IT!','#1a4a7a',1))});
 return out};
// ---------- Enemies ----------
const DUR1=1.7;
const foe=(z,s,u,S)=>{if(u<z.born)return;const d=u-z.die;if(d>DUR1)return;const td=min(u,z.die),p=s.pos(z,td);let[x,y,st]=p,rot=0,a=1,f=z.side,P='',nm,sc=z.s*({1:.92,2:.96}[S==SH[1]?1:S==SH[2]?2:0]??1.12);const wk=u*(z.v/14)+z.ph;
 const tan=()=>{const q=s.pos(z,td+.05);return[(q[0]-x),(q[1]-y)]};
 if(z.k=='w')nm=st&&z.climb&&p[3]>.6?'cl'+(floor(u*4+z.ph)%2):'sw'+(floor(wk*1.3)%4);else if(z.k=='d')nm='dv'+(floor(wk*1.5)%4);else if(z.k=='s')nm='sh'+(floor(u*5+z.ph)%2);else if(z.k=='p')nm='pe'+(floor(u*5+z.ph)%2);else nm={r:'raft',j:'jet',B:'fat',u:'para',m:'mine',U:'sub',t:'tox'}[z.k];
 if(!st&&(z.k=='d'||z.k=='s')){const[q,w]=tan();rot=f*-atan2(w,abs(q)+.01)*-1*(1);rot=atan2(w,abs(q)+.001)*(q<0?-1:1);f=q<0?1:-1}
 if(st&&z.k=='d'){rot=(f>0?.9:-.9)+.12*sin(u*9+z.ph)}if(st&&z.k=='s')x-=z.side*7*max(0,sin(u*7+z.ph));if(st==2&&z.k=='p')rot=.2*sin(u*8+z.ph);
 if(z.k=='w'&&nm[0]=='s'&&!st)y+=1.5*sin(u*3+z.ph);if('rBjt'.includes(z.k)){y+=1.6*sin(u*2.4+z.ph);rot=.05*sin(u*2+z.ph)}if(z.k=='m')rot=.1*sin(u+z.ph);if(z.k=='u')rot=.12*sin(u*1.7+z.ph);
 if(d>0){const h=z.how,W=y>WL+14,b=h=='boom'?1.6:1;if('jmU'.includes(z.k)&&z.k!='U')return;if(h=='burn'||h=='zap')P='B';if(h=='ice')P=d<.5?'I':'';if(h=='ice'&&d>.5){const e=d-.5;if(e>.4)return;c.save();c.fillStyle='#d6f8ff';c.globalAlpha=1-e/.4;for(let i=0;i<8;i++){const q=rnd(z.i+i)*TAU;c.fillRect(x+60*e*cos(q),y-6+60*e*sin(q)+80*e*e,3.4,2.6)}c.restore();return}
  if(h!='ice'){if(W){y+=26*d+(h=='boom'?0:0);x+=z.side*(h=='boom'?46*(1-exp(-d*3)):8*d);rot+=(rnd(z.i)-.5)*(h=='boom'?9:3)*(1-exp(-d*2));a=1-E(.8,DUR1,d)}
   else{const up=(st||z.k=='p'||z.k=='u'?40:88)*(.5+z.sp)*b,vx=z.side*(40+60*z.sp)*b,Y=y-up*d+190*d*d;x+=vx*min(d,.9);if(Y<WL+6){y=Y;rot+=z.side*d*(4+4*z.sp)}else{const tw=(up+sqrt(up*up+760*(WL+6-y)))/380,e=d-tw;y=WL+6+22*max(0,e);rot+=z.side*tw*(4+4*z.sp)+e*.6;a=1-E(.35,1,e);if(e<.7&&e>0){c.save();c.globalAlpha=.8*(1-e/.7);for(let i=0;i<4;i++)spr('foam',x+(i-1.5)*9*(1+e),WL-10*sin(e/.7*PI),.03+.03*e,1,i);c.restore()}}}}}
 if(a<=0)return;const i=I[P+nm]??I[nm];
 const ay=z.k=='u'?.5:nm.startsWith('cl')?.55:z.k=='r'?.9:z.k=='B'?1:z.k=='j'?.72:z.k=='t'?.6:.5;
 if(z.k=='B'){if(d<0)spr('rbase',x,y+1,.24,a,rot,.5,.55,f);spr((P||'')+'fat',x,y-7,sc*1.12,a,rot,.5,1,f);return}
 spr(I[P+nm]?P+nm:nm,x,y,z.k=='s'?sc*1.05:sc,a,rot,.5,ay,f);
 if(z.k=='d'&&d<0&&floor(z.ph*9)%3==0)bubbles(x-f*8,y-8,u,4,z.i,34,7,.7);if(z.k=='U'&&d<0){glow(x-z.side*28,y-2,16,'#8dff5aff',.35+.2*sin(u*5));bubbles(x+z.side*42,y,u,7,z.i,20,10,.7)}
 if(z.k=='j'&&d<0){for(let k=0;k<6;k++){const v=(u*3+k/6)%1;spr('foam',x+z.side*(20+34*v),y+2-9*sin(v*PI),.03+.045*v,.8*(1-v),k)}}
 if(d>0&&d<.13&&z.how=='shot')spr('ex0',x,y,.1,1-d/.13)};
const GSC=[0,.15,.155,.2,.2];
