
// ===================== The player: turns the story into pictures =====================
let S=null,START=[0],DUR=0,KB=[],script=null,OUT=null
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
const roomPos=(k,x)=>{const r=PLAN.find(q=>q[2]===k);return[COL[r[0]][0]+x,-r[1]*RH-7]}
const hasRoom=(k,l)=>{const r=PLAN.find(q=>q[2]===k);return r&&r[3]<=l}
const BACKUP=[['workshop',52,'hammer'],['workshop',180,'gift'],['hearth',120,'log'],['workshop',250,'giftf'],['armory',80,'crank'],['hearth',50,'log'],['pack',60,'giftf'],['load',60,'gift']]
const ladderX=-126
function route(a,b){ // walking on floors, one ladder in the middle, hops for anything off the grid
 const seg=[],fl=y=>abs(y+7)<8||abs((y+7)/RH-round((y+7)/RH))<.04||y===0,V=230
 if(abs(a[1]-b[1])<9||!fl(a[1])||!fl(b[1])){const l=hypot(b[0]-a[0],b[1]-a[1]),h=abs(a[1]-b[1])>=9,g=y=>-(ceil((-y-24)/RH)-1)*RH-7;if(h&&fl(a[1])&&!fl(b[1])&&abs(b[0])<570&&g(b[1])!==a[1]&&(-b[1]-20)%RH<14){const m=[b[0],g(b[1])];return[...route(a,m),[m,b,.42,'hop']].filter(s=>s[2]>.01)}if(h&&fl(b[1])&&!fl(a[1])&&abs(a[0])<570&&g(a[1])!==b[1]&&(-a[1]-20)%RH<14){const m=[a[0],g(a[1])];return[[a,m,.42,'hop'],...route(m,b)].filter(s=>s[2]>.01)}seg.push([a,b,l/(h?360:V),h?'hop':'run'])}
 else{const p=[ladderX,a[1]],q=[ladderX,b[1]];seg.push([a,p,abs(a[0]-ladderX)/V,'run'],[p,q,abs(a[1]-b[1])/170,'climb'],[q,b,abs(b[0]-ladderX)/V,'run'])}
 return seg.filter(s=>s[2]>.01)
}
function track(n,lv){ // -> [[t0,t1,from,to,kind,act,mood]]
 const o=[],sc=lv.crew?.[n],sd=ALL.indexOf(n);let t=-3,pos
 const go=(to,act,mood)=>{for(const [a,b,d,k] of route(pos,to)){o.push([t,t+d,a,b,k,act,mood]);t+=d}pos=to}
 const at=q=>typeof q[1]==='string'?roomPos(q[1],q[2]):[q[1],q[2]]
 if(sc){pos=at(sc[0]);t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){if(q[0]>t){o.push([t,q[0],pos,pos,'act',sc[i-1][3],sc[i-1][4]]);t=q[0]}go(at(q),q[5]??(['gift','log','bucket','star','lantern','candle','tray','giftf'].includes(q[3])?q[3]:0),q[4])}}o.push([t,1e4,pos,pos,'act',sc.at(-1)[3],sc.at(-1)[4]]);return o}
 const h=HOME[n],l=lv.L;let A=[h[0],h[1],h[2]],B=[h[3],h[4],h[5]];if(!hasRoom(A[0],l)||PLAN.find(q=>q[2]===A[0])[3]===l){const b=BACKUP.filter(q=>hasRoom(q[0],l)&&PLAN.find(r=>r[2]===q[0])[3]<l||q[0]==='workshop');A=b[sd%b.length].slice();A[1]+=sd%3*13-13}if(!hasRoom(B[0],l)||PLAN.find(q=>q[2]===B[0])[3]===l)B=['workshop',40+sd*37%220,'gift']
 pos=roomPos(A[0],A[1]);for(let i=0;t<lv.dur+3;i++){const w=2.4+3*rand(sd*9+i*5+l);o.push([t,t+w,pos,pos,'act',i%2?B[2]:A[2],0]);t+=w;const to=i%2?A:B;go(roomPos(to[0],to[1]+10*(rand(i+sd)-.5)),['gift','log','bucket','tray','lantern'].includes(to[2])||i%2===0&&['gift','giftf','log'].includes(B[2])?(['gift','giftf'].includes(to[2])||i%2===0?'gift':to[2]):0,0)}
 return o
}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;let s=q[0];for(const r of q){if(r[0]>t)break;s=r}const u=sat((t-s[0])/max(.001,s[1]-s[0])),k=s[4],e=k==='act'?0:u;return{x:mix(s[2][0],s[3][0],e),y:mix(s[2][1],s[3][1],e),k,act:s[5],mood:s[6],d:s[3][0]<s[2][0]?-1:s[3][0]>s[2][0]?1:0,air:k==='hop'?sin(u*PI)*(60+hypot(s[3][0]-s[2][0],s[3][1]-s[2][1])*.16):0,t0:s[0]}}
const R0=21
function drawBall(n,p,o={}){
 const sd=ALL.indexOf(n),m=o.mood??p.mood??0,run=p.k==='run'?1:p.k==='climb'?.4:0,d=o.d??(p.d||(p.act==='hammer'||p.act==='crank'?-1:sd%2?1:-1)),r=o.r??R0
 let air=p.air||0;if(o.dy&&p.k==='act')p={...p,y:p.y-o.dy};const act=p.act;if(act==='cheer')air+=30*abs(sin(T*6+sd));if(act==='wave')air+=8*abs(sin(T*8+sd))
 ball(n,p.x,p.y,r,d,{run,mood:act==='cheer'?3:m,air,tilt:act==='pull'?-.32*d+.08*sin(T*9+sd):act==='push'?.3*d:act==='lie'?1.3:0})
 if(act&&!['cheer','wave','pull','push','lie'].includes(act)){const k=r/19;push(p.x,p.y-r-air-(run?abs(sin(T*15+sd*1.7))*7*k:0),0,k*d,k);tool(act,act==='rifle'?0:undefined,sd);pop()}
}
// ---------- The horde ----------
const WALK={0:70,1:78,2:66,3:44,4:58,5:84,6:150,7:62,8:210,9:74}
const STYLE={snow:'shot',rifle:'shot',candy:'boom',mortar:'boom',heat:'melt',bell:'sonic',rang:'shot',star:'zap',hose:'ice'},FLY={snow:.17,rifle:.13,candy:.42,mortar:1.05,heat:.2,bell:.3,rang:.45,star:.08,hose:.3}
const gunAt=(g,t=T)=>{const y=typeof g.y==='string'?roofY(+g.y.slice(1)):g.y;return[g.x,y]}
function simulate(lv){
 const Z=[],shots=[]
 ;(lv.horde||[]).forEach((h,hi)=>{
  const mine=[],d=h.d,R=h.wall;let i=0
  for(let t=h.from;t<h.to;t+=h.gap*(.35+1.3*rand(i*7+hi*31+lv.i*13)),i++){
   if(rand(i*3+hi+lv.i)<.3)t-=h.gap*.6
   const k=h.mix[floor(rand(i*11+lv.i*7+hi*3)*h.mix.length)],v=WALK[k]*(.85+.35*rand(i*5+lv.i))*(h.v??1),air=k===6
   mine.push({k,d,v,t0:t,x0:R+d*(h.far??900)+d*70*rand(i+5),R:R+d*(8+(h.spread??46)*rand(i*17+hi)),i:i*2+hi+lv.i*40,h:ZH[k]*(.93+.16*rand(i*13+hi)),lane:floor(rand(i*19+hi)*5),tk:1e9,how:'shot',top:h.h??0,air:air?170+170*rand(i*23):0,hold:h.hold})
  }
  const G=(lv.guns||[]).filter(g=>g.k!=='lamp'&&(g.d===d||g.both));let k=0
  if(G.length&&h.rate)for(let t=h.kill??3;t<(h.killTo??lv.dur-.6);k++){
   const rt=keyed(h.rate,t,1)*(lv.i>7?.72:1);if(rt<.02){t+=.25;continue}t+=(.55+.9*rand(k*23+lv.i*5+hi))/rt
   const g0=G.filter(g=>(g.from??-9)<t-.6&&(g.to??1e9)>t);if(!g0.length)continue
   const al=mine.filter(z=>z.tk>t&&z.t0<t-1).map(z=>[abs(hordeAt(z,t)[0]-R),z]).filter(q=>q[0]<(h.reach??430)).sort((a,b)=>a[0]-b[0]);if(!al.length)continue
   const z=al[rand(k*29+hi)<.6?0:floor(rand(k*31+hi)*min(9,al.length))][1],g=g0[k%g0.length];z.tk=t;z.how=STYLE[g.k];const a=hordeAt(z,t);shots.push({g,t,x:a[0],y:a[1]-z.h*.5,z:1})
   if(z.how==='boom')for(const [,q] of al.slice(0,9))if(q!==z&&abs(hordeAt(q,t)[0]-a[0])<92&&q.tk>t){q.tk=t+.03;q.how='boom'}
   if(z.how==='sonic')for(const [,q] of al.slice(0,7))if(q!==z&&q.tk>t){q.tk=t+.05*(1+rand(q.i));q.how='sonic'}
  }
  Z.push(...mine)
 })
 for(const [t,x0,x1,how,sp] of lv.sweeps||[])for(const z of Z){const q=hordeAt(z,t),dt=abs(q[0]-x0)/(sp||1e9);if(z.tk>t+dt&&z.t0<t&&q[0]>=min(x0,x1)&&q[0]<=max(x0,x1)){z.tk=t+dt;z.how=how}}
 for(const [a,b,ev,ks] of lv.bossShots||[]){const G=(lv.guns||[]).filter(g=>!ks||ks.includes(g.k));if(G.length)for(let t=a,j=0;t<b;t+=ev*(.7+.6*rand(j*3+lv.i)),j++){const g=G[j%G.length];if((g.from??-9)>t-.5||g.k==='lamp')continue;const p=lv.aim(t);shots.push({g,t,x:p[0]+90*(rand(j*7)-.5),y:p[1]+90*(rand(j*5)-.5),boss:1})}}
 for(const s of shots)s.t0=s.t-FLY[s.g.k]
 shots.sort((a,b)=>a.t-b.t);Z.sort((a,b)=>a.lane-b.lane)
 return{Z,shots,kills:Z.filter(z=>z.tk<lv.dur).map(z=>z.tk).sort((a,b)=>a-b)}
}
function hordeAt(z,t){
 const reach=abs(z.x0-z.R)/z.v,w=t-z.t0,x=z.x0-z.d*z.v*min(w,reach),g=z.lane*4+3
 if(z.air)return[w<reach?x:z.R+z.d*60*sin(w*1.7+z.i),-z.air+34*sin(w*2.3+z.i)-(w<reach?90*(1-w/reach):0),0,z.v*w]
 if(w<reach||!z.top||z.hold)return[x,g,w<reach?0:3,z.v*min(w,reach)]
 const c0=w-reach-.25-.5*rand(z.i),q=clamp(c0/2.8,0,1),pull=(min(5,floor(q*6))+(q>=1?1:E(0,.6,(q*6)%1)))/6
 return[z.R-z.d*14*q,g-(z.top*.96+(z.lane%3)*13)*pull,q>0?(q<1?1:2):0,z.v*reach+q*150+(q>=1?22*sin(t*6+z.i):0)]
}
function drawHorde(up){
 for(const z of S.Z){
  const a=T-z.tk;if(T<z.t0||a>1.5)continue
  const t=min(T,z.tk),[x,y,st,dist]=hordeAt(z,t);if((st===1||st===2)!==up)continue
  const sx=960+(x-cam.x)*cam.z;if(sx<-150||sx>2070)continue
  const o={still:0,lean:st===1?-.26:st===3?.07+.07*sin(T*8+z.i):st===2?.06*sin(T*6+z.i):0,shake:st===3?.7:0,still:0},D=e=>zed(z.k,z.i,z.h,dist,e)
  push(x,y,0,z.d,1)
  if(a<0){if(!z.air&&st!==1)dot(4,2,z.h*.33,'#0f0a2e48',null,0,z.h*.06);D(o)}
  else{if(z.how==='shot'&&(st===1||st===2)){const g0=z.lane*4+3,fy=-60*a+520*a*a,land=y+fy>=g0,yy=land?g0-y:fy;push(70*min(a,.6),yy,land?1.5:2.6*a);alpha(1-E(1,1.42,a));D({still:1});pop()}
   else fall(z.how,a,z.h,D,abs(z.i)%50)}
  pop()
  if(a>=0&&a<.7&&z.how==='shot'){for(let i=0;i<8;i++){const b=i*.8+z.i,q=1-exp(-6*a);dot(x+cos(b)*40*q,y-z.h*.55+sin(b)*34*q+80*a*a,4*(1-a/.7),'#ffffff')}}
 }
}
function stream(x,y,u,v,q,kind){ // heat or ice water from a nozzle
 const l=hypot(u-x,v-y),a=atan2(v-y,u-x),n=ceil(l/20)
 if(kind==='heat'){for(let i=0;i<n;i++){const k=((i/n+T*3.4)%1),r=8+30*k,X=x+cos(a)*l*k-sin(a)*7*sin(T*30+i*2)*k,Y=y+sin(a)*l*k+cos(a)*7*sin(T*30+i*2)*k-14*k*k;lite(X,Y,r*2.1,k<.45?'#ffb03a':'#ff6a1e',.55*(1-k*.6));dot(X,Y,r*.55,k<.3?'#fff0b8':k<.6?'#ffb43a':'#ff7a24')}}
 else for(let i=0;i<n*1.6;i++){const k=((i/(n*1.6)+T*2.6)%1),X=mix(x,u,k),Y=mix(y,v,k)-sin(k*PI)*l*.16;dot(X,Y,5+5*k,'#c9f2ff','#4a9fd0',1.4)}
}
function drawShots(){
 for(const s of S.shots){
  const q=T-s.t;if(q<-1.2||q>1.3)continue;const k=s.g.k,f=FLY[k],[mx,my]=s.g.mz||gunAt(s.g),u=1+q/f
  if(u>0&&u<1){
   if(k==='snow'||k==='rifle'){const n=k==='snow'?3:1;for(let i=0;i<n;i++){const e=u-i*.2;if(e<0)continue;const X=mix(mx,s.x,e),Y=mix(my,s.y,e);dot(X-(s.x-mx)*.05,Y-(s.y-my)*.05,4,'#ffffff77');dot(X,Y,6.4,'#fff','#7fb0dc',1.8)}}
   else if(k==='candy'||k==='mortar'){const H=k==='mortar'?380:46,X=mix(mx,s.x,u),Y=mix(my,s.y,u)-H*4*u*(1-u);for(let i=1;i<5;i++){const e=max(0,u-i*.05);puff(mix(mx,s.x,e),mix(my,s.y,e)-H*4*e*(1-e),10+i*4,i,.4)}if(k==='candy'){push(X,Y,T*22);dot(0,0,12,'#fff',K,2.4);for(let i=0;i<4;i++){c.rotate(PI/2);blob([0,0,5,-4,9,-7,3,-11],'#e8263a')}pop()}else{dot(X,Y,13,radial(X,Y,14,'#fff',BULB[floor(s.t*7)%5],'#3a1040'),K,2.6);box(X-4,Y-18,8,6,'#ffcf5a',K,1.6)}}
   else if(k==='rang'){const X=mix(mx,s.x,u),Y=mix(my,s.y,u)-60*sin(u*PI);push(X,Y,T*26);candy(0,16,34,6);pop()}
   else if(k==='bell'){for(let i=0;i<4;i++){const e=u-i*.13;if(e<0)continue;const a=atan2(s.y-my,s.x-mx);push(mix(mx,s.x,e),mix(my,s.y,e),a);c.beginPath();c.arc(-20,0,20+34*e,-.9,.9);alpha(1-e*.6);paint(null,'#ffe58a',6);pop()}}
  }
  if((k==='heat'||k==='hose')&&q>-f&&q<.5)stream(mx,my,s.x,s.y,q,k)
  if(k==='star'&&q>-.1&&q<.35){push();alpha(1-sat(q/.35));beam(mx,my,s.x,s.y,20,'#ffd24a');pop()}
  if((k==='candy'||k==='mortar')&&q>=0)boom(s.x,s.y+14,q,s.boss?52:62,floor(s.t*13))
  else if(q>=0&&q<.5&&s.boss)snowhit(s.x,s.y,q,floor(s.t*9))
 }
}
function beam(x,y,u,v,w,col){const l=hypot(u-x,v-y);push(x,y,atan2(v-y,u-x));adding(()=>{c.drawImage(beamTex(col),0,-w*2.2,l,w*4.4);c.drawImage(beamTex(col),0,-w,l,w*2)});pop();lite(u,v,w*5,col,.9);lite(x,y,w*4,col,.8)}
function snowhit(x,y,q,sd){for(let i=0;i<9;i++){const a=i*.7+sd,e=1-exp(-6*q);dot(x+cos(a)*46*e,y+sin(a)*40*e+90*q*q,6*(1-q/.5),'#fff','#9cc4e8',1.2)}}
function boom(x,y,t,r,sd=0,sweet=1){ // flash, fire, then sweets and confetti
 if(t<0||t>1.6)return;const u=1-exp(-9*t),s=r*2.5
 if(t<.46){const k=(1-t/.46)**2;lite(x,y,r*4,'#ff9a3a',.6*k);lite(x,y,r*1.9,'#fff0c0',.9*k)}
 if(t>.05)for(let j=0;j<6;j++){const a=j*2.4+sd,d=r*(.12+.75*rand(sd+j))*(.35+.85*u+.35*t);puff(x+cos(a)*d,y+sin(a)*d*.75-r*(.45*t+.4*t*t),r*(.7+.7*rand(sd+j*3))*(.55+.75*u+.5*t),a+t*.6,.55*E(.04,.24,t)*(1-E(.35+.3*rand(j),1.5,t)))}
 spr('ex2',x,y-r*.3*t,s*(.45+.6*u),0,sd-t*.4,E(.07,.2,t)*(1-E(.3,.7,t)));spr('ex1',x,y,s*(.28+.78*u),0,sd+t*.9,1-E(.15,.36,t));if(t<.14)spr('ex0',x,y,s*(.75+2.2*t),0,sd,1-t/.14)
 if(t<.34)shock(x,y,t,r*2.2,'#ffe0a0')
 if(sweet&&t<1.3)for(let i=0;i<12;i++){const a=-PI*(.05+.9*rand(sd+i)),v=r*(4+5*rand(sd+i*3+1)),X=x+cos(a)*v*(1-exp(-2*t))/2,Yy=y+sin(a)*v*(1-exp(-2*t))/2+260*t*t;push(X,Yy,t*11*(i%2?1:-1)+i);alpha(1-E(.8,1.3,t));if(i%3)box(-4,-2.5,8,5,BULB[(i+sd)%5]);else dot(0,0,4.4,'#fff','#e8263a',2.6);pop()}
}
// ---------- Signs and lettering ----------
const F1='Lilita'
function plaque(x,y,w,h,col=['#d8283a','#94122c']){box(x,y+5,w,h,'#0a061f88',null,0,18);box(x,y,w,h,vert(y,h,...col),K,5,18);box(x+6,y+6,w-12,h-12,null,'#ffe3a0',2.4,13);const n=max(3,round(w/46));for(let i=0;i<n;i++){const a=x+8+(w-16)*i/n;if(rand(i*7+w)>.25)snowcap(a,a+(w-16)/n*(.7+.5*rand(i)),y+2,9+5*rand(i+w),i)}}
function hud(lv,o){
 if(o<=0)return;push(0,-140*(1-o));plaque(26,26,470,104);box(38,38,96,80,vert(38,80,'#fff6dc','#ffcf5a'),K,3.4,12);label(lv.tag||'LEVEL',86,55,19,'#7a1326',null,0,'center',F1);label(lv.num,86,88,lv.num.length>2?36:50,'#d8283a',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,150,63,lv.title.length>17?29:35,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',151,101,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-140*(1-o));plaque(1514,26,380,104,['#1f6a4a','#0f3f38']);label('ZOMBIES DOWN',1534,57,23,'#c9ffd8',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1874,57,31,'#fff',K,6,'right',F1)
 label('LIGHTS',1534,101,23,'#ffe08a',K,4,'left',F1);const p=lv.lights?lv.lights(T):1;for(let i=0;i<10;i++){const on=p*10>i+.4;dot(1640+i*24.6,101,8.6,on?BULB[i%5]:'#24405a',K,2.4,10.5);if(on)lite(1640+i*24.6,101,22,BULB[i%5],.45)}pop()
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,70,['#2a3f8a','#141c50']);label(b.name,1004,48,27,'#bff2ff',K,6,'center',F1);box(640,66,728,17,'#0a0c2a',K,3,8);if(h>.005)box(642,68,724*h,13,vert(68,13,'#ffb0a0','#ff3a4a','#b0123a'),null,0,6);pop()}}
}
function flake(x,y,r,a=.2,rot=0){push(x,y,rot);alpha(a);for(let i=0;i<6;i++){c.rotate(PI/3);line(0,0,0,-r,'#fff',r*.09);line(0,-r*.62,r*.24,-r*.86,'#fff',r*.08);line(0,-r*.62,-r*.24,-r*.86,'#fff',r*.08);line(0,-r*.32,r*.17,-r*.5,'#fff',r*.07);line(0,-r*.32,-r*.17,-r*.5,'#fff',r*.07)}pop()}
function paperDoors(k){ // the screen is a present: k=1 wrapped, 0 open
 if(k<=.001)return;for(const d of [-1,1]){push(960,540,0,d,1);const x=mix(1010,0,k);poly([x,-560,1000,-560,1000,560,x,560],grad(0,-540,900,1080,'#e8323c','#a5122e'),null);c.save();c.beginPath();c.rect(x,-560,1000,1120);c.clip();for(let i=0;i<5;i++)for(let j=0;j<6;j++)flake(x+90+i*200+(j%2)*100,-470+j*190,46,.2,i+j);c.restore();box(x-2,-560,44,1120,hor(x,44,'#ffe58a','#ffb52e'),K,4);box(x+600,-560,34,1120,'#ffd24a',K,3);pop()}
 if(k>.9){push(960,540,0,.6+.4*sat((k-.9)*10));for(const d of [-1,1])blob([0,0,d*90,-96,d*190,-70,d*170,40,d*70,46],grad(0,-90,0,140,'#ffe58a','#ffa51e'),K,6);for(const d of [-1,1])poly([d*10,10,d*70,150,d*28,140,d*4,170],'#ffb52e',K,5);dot(0,0,40,radial(0,0,42,'#fff6c4','#ffc83a','#d98a1a'),K,6);pop()}
}
function levelCard(lv){
 if(T<.55&&lv.i>0)paperDoors(1-E(.12,.55,T));if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#0b0a2ad0');stripes(0,352,1920,20);stripes(0,710,1920,20);pop()
 push(960,484,0,(1+1.1*(1-q)**2));alpha(q*f);label(lv.tag==='LEVEL'||!lv.tag?'LEVEL '+lv.num:lv.num,0,0,170,'#ffd24a',K,26,'center',F1);pop()
 push(960,606,0,1);alpha(E(.7,.95,T)*f);label(lv.title,0,0,72,'#fff',K,15,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*210,790-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,52,i%2?-1:1,{mood:3});label(NAME[n],0,50,30,'#fff',K,8,'center',F1);pop()})
}
function showNew(lv){
 for(const [t0,name,sub,b] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t)
  c.font='52px '+F1;const w=max(480,c.measureText(name).width+190);push(960,186-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#1f6a4a','#0f3f38']);box(-w/2+16,-30,92,sub?66:54,'#ffd24a',K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#a5122e',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,'#ffe08a',K,5,'left',F1);pop()
  if(b){const X=960+(b[0]+b[2]/2-cam.x)*cam.z,Y=540+(b[1]+b[3]/2-cam.y)*cam.z,g=sat((t-.25)/.15)*f,r=1+.5*(1-sat((t-.25)/.25))**2;if(g>0){push(X,Y,0,r);alpha(g*(.8+.2*sin(T*13)));const p=b[2]/2*cam.z+14,z=b[3]/2*cam.z+14,m=min(46,p*.5);for(const e of [-1,1])for(const u of [-1,1]){pathL([e*p,u*(z-m),e*p,u*z,e*(p-m),u*z],K,15);pathL([e*p,u*(z-m),e*p,u*z,e*(p-m),u*z],'#fff',9);c.save();c.setLineDash([12,12]);c.lineCap='butt';pathL([e*p,u*(z-m),e*p,u*z,e*(p-m),u*z],'#e8263a',9);c.restore()}pop()}}
 }
 for(const [t0,text,good] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.65,1.9,t);const under=(lv.show||[]).some(r=>r[0]<t0+1.9&&r[0]+2.6>t0);push(960,(under?320:250)+(lv.boss?18:0),good?0:.012*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+120;poly([-w/2-34,-40,w/2+34,-46,w/2+14,42,-w/2-14,46],good?vert(-44,88,'#35a86a','#17603f'):vert(-44,88,'#ff4a50','#a5122e'),K,6);label(text,0,2,66,'#fff',K,12,'center',F1);pop()}
}
function talk(lv){
 for(const [t0,n,text,len] of lines(lv)){const t=T-t0,D=len??2.5;if(t<0||t>D)continue;const p=S.spot(n);if(!p)continue
  const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-(p.top??52)-(p.air||0)-cam.y)*cam.z-12,q=sat(t/.13),f=1-E(D-.2,D,t);c.font='37px '+F1;const w=c.measureText(text).width+52,bx=clamp(X,w/2+20,1900-w/2),by=clamp(Y-46,190,1020)
  push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-68,w,66,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint('#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],'#fff',K,5);box(a-14,-12,28,9,'#fff');label(text,0,-34,37,'#2a1430',null,0,'center',F1);pop()}
}
const lines=lv=>lv.lines||[]
// ---------- One picture ----------
function setup(i){
 const lv=LV[i];S={i,lv,tracks:{},...simulate(lv)};L=lv.L
 const crew=ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n)),busy=(lv.guns||[]).filter(g=>!(g.from>0)&&g.to===undefined).map(g=>g.n)
 S.crew=crew.filter(n=>!busy.includes(n)&&!(lv.away||[]).includes(n));for(const n of S.crew)S.tracks[n]=track(n,lv);for(const n of lv.away||[])if(lv.crew?.[n]){S.tracks[n]=track(n,lv)}if(lv.rows)S.crew.sort((a,b)=>rowOf(b)-rowOf(a))
 S.count=()=>ALL.filter(n=>JOIN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);return p&&{x:p[0],y:p[1],top:p[2]}}const g=(lv.guns||[]).find(q=>q.n===n&&T>=(q.from??-9)&&T<=(q.to??1e9));if(g){const p=gunAt(g);return{x:p[0]-g.d*34,y:p[1]}}return S.tracks[n]?where(n):null}
}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const s of S.shots)if(s.t<=T&&T-s.t<.4&&(s.g.k==='candy'||s.g.k==='mortar'))a+=2.4*exp(-8*(T-s.t));return min(a,26)}
function drawGuns(lv){
 for(const g of lv.guns||[]){const a0=g.from??-9;if(T<a0-.01||T>(g.to??1e9))continue
  const [x,y]=gunAt(g);let nx=null,last=99;for(const s of S.shots){if(s.g!==g)continue;if(s.t0<=T)last=T-s.t0;else{nx=s;break}}
  const cur=nx&&nx.t0-T<1.1?nx:null;let a=-.12+.05*sin(T*1.1+x);if(cur){let q=atan2(cur.y-(y-34),abs(cur.x-x));if(g.k==='mortar')q=-1.02;a=mix(a,q,E(0,1,1-(cur.t0-T)/1.1))}else if(last<.7){const s=S.shots.filter(s=>s.g===g&&s.t0<=T).at(-1);let q=atan2(s.y-(y-34),abs(s.x-x));if(g.k==='mortar')q=-1.02;a=mix(q,a,E(.25,.7,last))}
  if(g.k==='rifle'){a=clamp(a,-1,.5);ball(g.n,x,y,R0,g.d,{mood:frozenGun(lv)?4:2,tilt:last<.15?-.08*g.d:0});push(x,y-R0,0,g.d*R0/19,R0/19);tool('rifle',a);pop();g.mz=[x+g.d*42*cos(a),y-R0+6+42*sin(a)];if(last<.09)lite(...g.mz,30,'#ffffff',.9);continue}
  const drop=T<a0+.5&&a0>0?-500*(1-sat((T-a0)/.5))**2:0
  if(g.k==='lamp'){a=g.sweep?g.sweep(T):-.05+.2*sin(T*.7);if(power(x,y)>.2){const len=g.len??900,A=g.d>0?a:PI-a;push(x+g.d*28,y-34);adding(()=>{alpha(.34);c.scale(g.d,1);c.rotate(a);alpha(1.3);poly([0,-12,len,-190,len,190,0,12],grad(0,0,len,0,'#fff3c0','#fff3c066','#fff3c000'))});pop()}}
  g.mz=gun(g.k,x,y+drop,g.d,clamp(a,-1.2,.62),last,g.n,{mood:frozenGun(lv)?4:2,s:g.s??1,on:power(x,y)>.2?1:0})
  if(frozenGun(lv))for(let i=0;i<4;i++)shard(x-30+i*20,y+3,30+12*rand(i),18,(rand(i)-.5)*.6,i%2)
 }
}
const frozenGun=lv=>lv.gunsFrozen?.(T)
function deliveries(lv){for(const k in lv.build||{}){const r=PLAN.find(q=>q[2]===k);if(!r||r[1]<0)continue;const t=T-lv.build[k];if(t<0||t>2.4)continue;const [x0,x1]=COL[r[0]],s=stage(k),o=slide(r,s),y=-(r[1]+1)*RH+o[1];if(t<.9)balloons((x0+x1)/2+o[0],y-2,1);else balloons((x0+x1)/2+30*(t-.9),y-2-520*(t-.9)**2,1)
  if(s>=1&&t<1.7){const q=t-.9;for(let i=0;i<14;i++){const u=(i%2?x1:x0)+(i%2?1:-1)*(10+90*rand(i)*(1-exp(-4*q)));puff(u,-r[1]*RH-10-24*rand(i+3)*q,34+60*q,i,.7*(1-q/.8))}sparkle((x0+x1)/2,-(r[1]+.5)*RH,q*.7,16,'#ffe08a',3)}}}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;L=lv.L;T=t;F=round(t*60);c=ctxMain
 wind=lv.wind??.25;storm=typeof lv.storm==='function'?lv.storm(t):lv.storm??0;o_alarm=lv.alarm?.(t)??0;bellSwing=lv.bells?.(t)??.35;vaultTurn=lv.vaultTurn?.(t)??0
 candleGlow=lv.candleGlow??1;power=lv.power||(()=>1);burnt=lv.burnt?.(t)||{};frozen=lv.frozen?.(t)||{}
 sideways=lv.sideways||{}
 stage=k=>{const b=lv.build?.[k];return b===undefined?1:E(b,b+.9,t)>=.999?1:sat((t-b)/.9)}
 let view=lv.cuts?.(t);cam={x:keyed(lv.cam,t,1),y:keyed(lv.cam,t,2),z:keyed(lv.cam,t,3)};if(view?.cam)cam=view.cam
 if(!view){cam.z*=lv.zoom??1.07;cam.y-=46/cam.z}cam.x+=5*sin(t*.5)/cam.z;cam.y+=4*sin(t*.63+1)/cam.z
 const q=shaking(lv),pal=view?.pal||(typeof lv.pal==='function'?lv.pal(t):lv.pal)
 sky(pal,lv.skyO?.(t)||{})
 lv.far?.(t)
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,.0015*sin(t*.8),cam.z);c.translate(-cam.x,-cam.y)
 if(view){view.draw(t)}
 else{
  lv.behind?.(t);ground(pal);lv.back?.(t)
  structure();structureFront({lift:lv.lift?.(t)??0});ladders();deliveries(lv);lv.mid?.(t)
  drawGuns(lv)
  for(const n of S.crew){const p=where(n);if(lv.hide?.(n,t)||(lv.guns||[]).some(g=>g.n===n&&t>=(g.from??-9)&&t<=(g.to??1e9)))continue;drawBall(n,p,lv.look?.(n,t)||{})}
  lv.walls?.(t);drawHorde(false);drawHorde(true);drawShots();lv.front?.(t)
 }
 pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||[])}
 for(const k of lv.gusts||[]){const q=1-abs(t-k)/.42;if(q>0){push();alpha(E(0,1,q));box(0,0,1920,1080,'#eef6ff');pop();for(let i=0;i<14;i++)puff(((i*331+(t-k)*2600)%2500+2500)%2500-300,90+i*73,420,i,q)}}
 snowfall(lv.flakes??150);lv.over?.(t);hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t)*(1-E(lv.dur-.3,lv.dur,t)*0));showNew(lv);talk(lv);levelCard(lv)
 if(lv.wrap!==0&&t>lv.dur-.34)paperDoors(E(lv.dur-.34,lv.dur-.02,t))
}
let DK=null
function darkness(d,L0){ // night falls on everything except around the flames
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(3,5,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
let ctxMain=null
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1)
{let k=0;LV.forEach((lv,i)=>{KB[i]=k;L=lv.L;k+=lv.nohud?0:simulate(lv).kills.length})}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t){ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();paint1(i,t-START[i]);ctx.restore()},
 getScript:()=>({version:1,film:'christmas',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,s.g.k,s.x,s.boss?1:0]),kills:S.Z.filter(z=>z.tk<lv.dur).map(z=>[z.tk,z.how,z.x0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}
