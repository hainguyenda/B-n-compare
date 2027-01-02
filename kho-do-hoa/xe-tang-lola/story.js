// ===================== M1: Level 1, the Level 8 crisis, Level MAX =====================
// Everything is a function of the second t of its level, so any frame can be drawn on its own.
const arc=(a,b,u,h)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-h*4*u*(1-u)]
const meet=(f,g,t0,t1)=>{for(let t=t0;t<t1;t+=1/120)if(f(t)>=g(t))return t;return null}
// ---------- LEVEL 1 ----------
const A={x:t=>t<5.05?0:t<5.5?-30*E(5.05,5.5,t):-30+190*(t-5.5)+215*(t-5.5)**2,
 cl:t=>kv([[0,[650,-470,.95]],[.35,[650,-330,.95],1],[.55,[650,-318,0]],[.8,[650,-318,0]],[1.55,[690,-1150,0],1],[1.9,[300,-1000,.9]],[2.55,[120,-420,1]],[3.15,[110,-385,1]],[3.3,[96,-372,.7],2],[3.75,[150,-340,.5]],[4.0,[150,-345,.6]],[4.7,[420,-1180,.3],1]],t),
 ph:t=>t<4.25?[232,0]:t<4.72?arc([232,0],[-34,-176],(t-4.25)/.47,120):null}
const fenceAt=980,tSm=meet(t=>A.x(t)+160,()=>fenceAt,5.5,9)
const AZ=[];[[0,0,0],[2,1,70],[1,0,150],[0,3,235],[3,2,330],[4,1,430],[0,2,520],[2,3,620],[1,1,700],[0,1,800]].forEach(([k,v,g],i)=>{const sp=238+8*(i%3),x0=-1060-g,stop=-205-62*(i>2?i-1:i),run=t=>x0+sp*(t-.6)
 const t1=meet(run,()=>stop,.6,9)||9,hang=i<2
 const z={k,v,d:1,x:t=>t<t1?run(t):hang&&t>=t1?A.x(t)-172-i*40:max(stop,min(run(t-.3),A.x(t)-230-62*i)),pose:t=>t<t1?['run',(run(t))/ZV*1.0]:hang?[t<5.5?'push':'hang',t*1.4,[A.x(t)-146,i?-92:-112]]:t>5.9?['run',t*2.4]:['look',t],y:t=>hang&&t>5.5?-34*E(5.5,5.8,t):0}
 if(hang)z.out={t:tSm+.12*i,vx:120-80*i,vy:520,spin:-7,fl:0,why:'the jolt at the fence'};AZ.push(z)})
;[[0,1,1120],[1,2,1230],[3,1,1330],[2,0,1450],[0,0,1560],[4,2,1640]].forEach(([k,v,x0],i)=>{const x=t=>x0-64*max(0,t-4.4),t1=meet(t=>A.x(t)+172,x,5.5,9);AZ.push({k,v,d:-1,x,in:0,pose:t=>t>tSm-.5&&i<3?['look',t]:['walk',x(t)/ZV],out:t1?{t:t1,vx:420+70*i,vy:640+60*(i%3),spin:7+i,why:'her nose'}:null})})
// ---------- LEVEL 8 ----------
const B={x:t=>kv([[0,-250],[1.5,0,3],[2.0,10],[3.5,-64],[5.6,-70],[6.15,-60],[6.5,-20,1],[8.6,760,1]],t),tilt:t=>kv([[0,.01],[1.55,.01],[1.9,-.05,2],[3.5,-.1],[5.9,-.1],[6.35,-.105],[6.65,.035,2],[7.1,0]],t),sy:t=>kv([[0,0],[1.9,0],[3.5,34],[6.3,34],[7,0]],t),
 roll:t=>t<1.9?B.x(t):B.x(1.9)+(t<6.3?330*(t-1.9):330*4.4+(B.x(t)-B.x(6.3))*1.1),
 pt:(t,u,v)=>{const a=B.tilt(t);return[B.x(t)+u*cos(a)-v*sin(a),B.sy(t)+u*sin(a)+v*cos(a)]},
 sx:-700,s:t=>kv([[0,620],[.55,620],[1.5,96,2]],t),brk:6.36}
B.tw=t=>B.pt(min(t,B.brk),-262,-238)
B.hand=t=>{const g=B.pt(min(t,B.brk),-262-34,-238-92),r=[-250,-700+B.s(t)*.5];return t<1.45?r:t<1.85?[mix(r[0],g[0]-40,EASE[1]((t-1.45)/.4)),mix(r[1],g[1],EASE[1]((t-1.45)/.4))]:[g[0]-40,g[1]]}
B.set=t=>[E(5.75,6.25,t),E(5.5,6.1,t),E(5.05,5.7,t),E(5.3,6.1,t)]
B.mouth=t=>[B.sx+22,B.s(t)-330]
B.jaw=t=>kv([[0,.1],[.9,.2],[1.5,.9],[2.1,.35],[3.2,.4],[3.7,1],[4.95,1],[5.1,.06,2],[5.35,.16],[5.5,.1]],t)
const SACKS=[[3.75,'vn',-150],[4.1,'br',52],[4.45,'vn',-150]]
const BZ=[];[[0,0,470],[1,1,560],[3,0,660],[2,2,780],[0,3,900],[4,0,1010],[1,2,1130],[0,1,1260]].forEach(([k,v,x0],i)=>{const stop=t=>B.x(t)+448+64*i,w=t=>x0-58*t,x=t=>max(w(t),min(stop(t),w(1.9)+400)),y=66+14*(i%2),t1=i<6?meet(t=>B.x(t)+436,t=>w(t)<B.x(6.3)+448+64*i?B.x(6.3)+448+64*i:w(t),6.4,8.6):null
 const X=t=>{const q=w(t),s=B.x(min(t,6.3))+448+62*i;return max(q,s)};const hit=meet(t=>B.x(t)+434,X,6.35,8.6);BZ.push({k,v,d:-1,ns:1,front:1,x:X,y:()=>y,pose:t=>X(t)>w(t)+2?['wade',t*.9,0]:['wade',X(t)/60],out:hit?{t:hit,vx:380+60*i,vy:620+50*(i%3),spin:6+i,why:'the plough'}:null})})
;[[0,2,-1010],[2,1,-1120],[1,3,-1240],[0,0,-1330],[3,3,-1450],[4,3,-1540]].forEach(([k,v,x0],i)=>BZ.push({k,v,d:1,ns:1,front:1,x:t=>x0+46*min(t,5.6)+(t>7?30*(t-7):0),y:()=>68+14*(i%2),pose:t=>t>5.6&&t<7.6?['look',t]:['wade',(x0+46*t)/60]}))
// ---------- LEVEL MAX ----------
const C={tx:t=>kv([[0,-60],[.55,-50],[.85,-30],[1.8,70],[4.35,150],[4.75,120],[6.2,120],[8.4,210]],t),tilt:t=>kv([[0,0],[.5,0],[.7,.022,2],[4.3,.03],[4.55,-.012,2],[4.9,0]],t),bob:t=>t<4.35?kv([[0,0],[.55,0],[.66,26,2],[4.35,20]],t):kv([[4.35,20],[4.52,-16],[4.7,12],[4.9,0]],t),bx:1560,
 hold:t=>[C.tx(t)+322,-792+C.bob(t)],head:t=>kv([[0,[0,0,0]],[1.4,[-10,0,-.03]],[4.05,[0,0,0]],[4.14,[26,6,.1],2],[4.5,[0,0,0]],[5.25,[0,0,0]],[5.55,[10,-120,.08]],[6.15,[236,330,.2],1]],t),tagT:4.08,
 jaw:t=>kv([[0,0],[.8,.0],[1.3,.32],[1.5,.1,2],[2.1,.34],[2.3,.1,2],[2.9,.3],[3.1,0,2],[6.1,0],[6.3,.72,1],[6.42,.5],[6.6,.9,1],[6.7,.75],[6.85,1,1]],t),sq:t=>t<6.3?1:kv([[6.3,1],[6.38,.86,1],[6.58,.84],[6.66,.6,1],[6.84,.58],[6.95,.3,1]],t),
 cubeY:t=>kv([[6.95,-150],[7.05,-210],[7.22,0,1],[7.3,-26],[7.4,0]],t)}
C.hd=t=>{const h=C.head(t);return[C.bx-260+h[0],-770+h[1],h[2]]}
C.brow=t=>{const h=C.hd(t);return[h[0]-44,h[1]-186]}
C.claw=t=>{const g=C.hold(t),o=(x,y,p,s=1.5,a=0)=>[x,y,p,s,a];if(t<.32)return o(g[0]+kv([[0,120],[.32,0]],t),-1220+100*t,1.1,1.75);if(t<.55)return o(g[0],mix(-1188,g[1]-120,EASE[1]((t-.32)/.23)),1.1,1.75);if(t<4.3)return o(g[0],g[1]-120,mix(1.1,.5,E(.55,.68,t)),1.75);const h=C.hd(t),top=[h[0]-20,h[1]-420];if(t<4.6)return o(g[0],g[1]-120-160*E(4.3,4.6,t),mix(.5,1.1,E(4.3,4.45,t)),1.75);if(t<5.2){const q=arc([C.hold(4.6)[0],C.hold(4.6)[1]-280],top,E(4.6,5.2,t),150);return o(q[0],q[1],1,mix(1.75,1.5,E(4.6,5.2,t)))}return o(top[0],top[1]+30*E(5.2,5.3,t),mix(1,.2,E(5.22,5.36,t)),1.5,h[2])}
C.seat=t=>[C.tx(t)+190-34*1.42,C.bob(t)-770-176*1.42]
C.phA=t=>t<3.0?null:t<3.3?[C.seat(3)[0]+150*E(3,3.3,t),C.seat(3)[1]+24+90*0]:t<C.tagT?arc([C.seat(3)[0]+150,C.seat(3)[1]+24],[C.brow(4.08)[0]-112,C.brow(4.08)[1]+52],(t-3.3)/(C.tagT-3.3),170):t<4.55?[C.brow(t)[0]-112,C.brow(t)[1]+52]:t<5.25?arc([C.brow(4.55)[0]-112,C.brow(4.55)[1]+52],[C.tx(5.25)+430,-760],(t-4.55)/.7,130):[C.tx(t)+430,C.bob(t)-760]
C.tagP=t=>{const s=C.seat(t);return[s[0]+34+66*sin((t-1.7)*4.2),s[1]-96-18*cos((t-1.7)*8.4)]}
const CZ=[];for(let i=0;i<14;i++){const u=-860+i*128+20*(i%3),hang=i%3===0;CZ.push({k:[0,1,0,2,3,0,4][i%7],v:i,d:1,s:1.25,front:1,x:t=>t<7?C.tx(t)+u:C.tx(7)+u-(260+20*(i%4))*(t-7),y:t=>hang&&t<7?-46+C.bob(t)*.5:8+10*(i%2),pose:t=>t<7?hang?['hang',t+i*.3,[C.tx(t)+u+6,-124+C.bob(t)*.5]]:['push',t*1.1+i*.37,[C.tx(t)+u+46,-74]]:['run',t*2.3+i*.3]})}
CZ.forEach((z,i)=>{const d0=z.d;Object.defineProperty(z,'d',{get(){return T<7.02?d0:-1}})})
for(let i=0;i<9;i++)CZ.push({k:[0,3,1,0,2,4,0,1,3][i],v:i+1,d:-1,s:1.25,front:i%2,x:t=>t<7?2160+i*84-60*t+0:2160+i*84-420+330*(t-7),y:()=>10+12*(i%2),pose:t=>t<4.1?['walk',(2160+i*84-60*t)/90]:t<7?['look',t]:['run',t*2.4+i*.2]})
CZ.slice(14).forEach(z=>Object.defineProperty(z,'d',{get(){return T<7?-1:1}}))
const crewMax={radio:[['gb',.72,-1,{act:'radio'}],['se',.9,-1,{act:'phone'}]],helm:[['de',.45,1,{act:'wheel'}],['tr',.16,1,{act:'cheer'}]],load:[['br',.3,1,{act:'push'}],['za',.66,1,{act:'push'}]],bunk:[['id',.5,1,{act:'wave'}]],med:[['fr',.2,1,{act:'tea'}],['co',.72,-1,{act:'wave'}]],galley:[['it',.8,-1,{act:'pot'}]],engine:[['us',.2,1,{act:'wrench'}],['ng',.82,-1,{act:'shovel'}]],bunk2:[['th',.55,1,{act:'hammer'}]],galley2:[['mx',.3,1,{act:'tray'}],['ar',.8,-1,{act:'cheer'}]]}
const LV=[
 {num:'1',title:'NOT SCRAP!',dur:8,land:'yard',zone:0,count:1,news:['ph'],Z:AZ,
  cam:t=>kv([[0,[400,-345,1.0]],[1.5,[410,-345,1.02]],[2.1,[130,-262,1.44]],[3.9,[126,-248,1.56]],[4.3,[40,-260,1.4]],[5.3,[-20,-270,1.3]],[6.1,[A.x(6.1)+120,-290,1.14]],[8.1,[A.x(8.1)+40,-310,1.06]]],t).map((v,i)=>i===0&&t>5.3?mix(v,A.x(t)+150,E(5.3,6.1,t)):v),
  back(t){fenceY(-2200,fenceAt+2400,t>tSm?[fenceAt-150,fenceAt+150]:null);if(t<tSm){box(fenceAt-76,-196,10,196,SD[1],K,4);push(fenceAt-20,-120,-.05);box(-110,-34,220,68,HZ[1],K,5,5);label('YARD 13',0,0,46,'#5f3222',null,0,'center',F1);pop()}
   wreck(2,-420,0,1.1,1,1,.03);wreck(1,-700,0,1.1,-1,3);const c1=A.cl(t),up=t>.55?c1[1]+318:0;if(t<1.7){push(650,up,t>.55?.06*sin(t*9):0);wreck(0,0,0,1.0,-1,2);tag(-120,-70,.1*sin(t*5),.8);pop()}
   if(t>1.66&&t<2.7)bits(700,-760,t-1.68,8,i=>i%3?box(-12,-8,24,16,RU[1],K,3,2):dot(0,0,13,'#2b2e36',K,3),240,3,1.3,-PI*.9,-PI*.1)},
  main(t){const X=A.x(t),p=A.ph(t),wk=E(4.86,4.95,t)*(t<5.02||t>5.1?1:.2);ROLL=X+(t>5.05&&t<5.5?-60*(t-5.05):0);
   if(t>4.95)for(let i=0;i<4;i++){const u=((t-4.95)*1.3+i/4)%1;puff(X-132-90*u,-190-90*u,40+80*u,i,.55*(1-u),1)}if(t>5.1)kick(t,X-120,0,0,8,170,70,1.1,3)
   lola(X,0,{wake:wk,run:t>4.9?1:0,lola:0,brow:t>4.9?.6:0,open:t<4.9?1:.9,tilt:t>5.05?kv([[5.05,0],[5.5,.02],[5.75,-.06,2],[6.3,-.01],[tSm,-.01],[tSm+.08,.05],[tSm+.35,0]],t):0,driver:()=>{if(!p)crew('ph',-34,-170,1,{r:30,ns:1,mood:t<6.4?2:3,act:t>6.7?'tagup':0,k:E(6.7,6.9,t),was:0});},
    over:()=>{if(t<2.98)tag(176,-52,t>2.45?-.34+.05*sin(t*50):.06*sin(t*2.4),1,{glow:t>2.1?.3:0})}})
   if(p){const rip=t>2.35&&t<2.98,got=t>=2.98;crew('ph',p[0],p[1],t<1.5?1:-1,{r:30,act:rip?'rip':t>=4.25?0:0,hands:got&&t<4.25?[[p[0]+46,p[1]-22],[p[0]-18,p[1]-22]]:0,mood:t<1.5?1:got?0:2,tilt:got&&t<3.9?-.1:0,air:t<1.9&&t>1.66?18*sin((t-1.66)*13):0});if(got)tag(p[0]+52,p[1]+2,.3,.62)}
   if(t>2.95&&t<3.35)burst(184,-60,t-2.97,-PI/2,'#ffe27a',10,360,4,3)},
  front(t){const q=A.cl(t),hit=t>3.12,a=t>3.3&&t<4.1?.16*sin((t-3.3)*9):.05*sin(t*2.2);if(t<4.8){cable(q[0]+30,q[1]-1400,q[0],q[1],8);grab(q[0],q[1],{open:q[2],a,s:1.12,lamp:t>1.9?(hit?.5*(.6+.4*sin(t*30)):1):.7,col:hit?'#9fd8ff':'#ffd24a'});if(t>3.35&&t<4.3){const k=E(3.35,3.5,t)*(1-E(4.1,4.3,t));push(q[0]+96,q[1]-34,.1,k);label('?',0,0,110,'#9fd8ff',K,20,'center',F1);pop()}}
   if(t>.5&&t<.9)kick(t,650,0,0,6,160,40,1,2);if(t>tSm){bits(fenceAt-20,-90,t-tSm,11,i=>i%3?box(-34,-7,68,14,i%2?SK:WL,K,4,2):box(-30,-18,60,36,HZ[1],K,4,3),760,5,1.5,-PI*.62,-PI*.06);sparks(fenceAt,-70,t-tSm,14,700)}},
  spot:(n,t)=>{const p=A.ph(t);return p?[p[0],p[1]-76]:[A.x(t)-34,t>6.7?-345:-262]},
  lines:[[.3,'ph','It eats everything with a tag!',1.45],[1.9,'ph','No. Not this one.',1.2],[3.25,'ph','What tag?',.95],[5.35,'ph','Come on, old lady!',1.3],[6.85,'ph','Keeping this.',1.15]],
  warn:[[4.3,'ZOMBIES!',0],[tSm+.06,'SHE STILL RUNS!',1]],shake:[[.36,8],[.62,5],[1.68,13],[5.5,4],[tSm,14]],flashes:[2.98],
  sfx:[[.1,'winch'],[.36,'clank'],[.7,'creak'],[1.66,'crunch'],[1.95,'winch'],[2.55,'servo'],[2.5,'rip'],[2.98,'pop'],[3.3,'servo'],[3.9,'winch'],[4.28,'jump'],[4.86,'lampon'],[4.92,'engine'],[5.5,'tracks'],[tSm,'crash'],[tSm+.1,'hit'],[6.9,'tracks']]},
 {num:'8',title:'THE SINKER',dur:8.9,warp:u=>u<2.6?u:u<3.8?2.6+(u-2.6)*.5:u-.6,land:'mud',zone:2,count:15,news:['id','pl'],Z:BZ,boss:{name:'THE SINKER',hp:[[1.2,1],[3.75,1],[4.2,.72],[4.55,.46],[4.9,.2],[5.7,0]]},
  cam:t=>{const a=kv([[0,[60,-330,1.02]],[1.3,[-220,-345,.92]],[2.9,[-270,-345,.95]],[3.5,[-400,-360,1.1]],[5.0,[-430,-360,1.16]],[5.9,[-380,-370,1.0]],[6.9,[-120,-360,.86]],[8.5,[-10,-370,.8]]],t);return a},
  back(t){const S=B.set(t),y=B.s(t);if(y<600){sinker(B.sx,y,{d:-1,only:'body',set:S,jaw:B.jaw(t),look:t<3.6?[-.7,-.2]:[-.4,-.3],lid:t<1.3?.5:t>4.95&&t<5.3?.85:.18,nod:t>5.0&&t<5.3?.06*sin((t-5)*30):0,near:[-(B.hand(t)[0]-B.sx),B.hand(t)[1]-y],far:[360,-40],
     mouth(){if(t>4.25&&t<6)for(let i=0;i<6;i++){const u=((t-4.25)*.9+i/6)%1;puff(-40+30*i-80*u,60-120*u,60+110*u,i,.5*(1-u)*(1-E(5.4,6,t)))}}});if(t<2.2)clods(t,B.sx,20,0,16,MUD[1],760*(1-E(1.5,2.2,t)),3,4)}
   if(t>=B.brk){const p=B.tw(t),a=B.tilt(B.brk);push(p[0],p[1],a);tower({spin:B.brk,who:()=>{crew('pl',-26,-186,1,{r:23,ns:1,mood:1,act:t>7.1?'wave':0});crew('id',28,-186,1,{r:23,ns:1,mood:1})}});pop();sinkHand(t)}},
  main(t){ROLL=B.roll(t);const up=t>1.9&&t<6.3?1:0;tankMid(B.x(t),B.sy(t),{tilt:B.tilt(t)+(up?.006*sin(t*37):0),notower:t>=B.brk,fresh:t<B.brk+1.1,mud:1,aim:-.16,nosh:1,top(){crew('pl',-26,-186,t>1.3?-1:1,{r:23,ns:1,mood:t>1.3?1:0,act:t<1.2?'scope':0});crew('id',28,-186,-1,{r:23,ns:1,mood:t>1.5?1:0})},
     r:{radio:[['gb',.8,-1,{act:'phone',mood:up}]],med:[['fr',.24,1,{act:up?'brace':'tea',mood:up}]],engine:[['de',.16,1,{act:'wrench',mood:2*up}],['ng',.86,-1,{act:'shovel',mood:2*up}]],galley:[['it',.84,-1,{act:'pot',mood:up}]]},
     lola:{wake:1,brow:up,open:1,driver:()=>crew('ph',-34,-168,up?-1:1,{r:30,ns:1,mood:up?2:t>6.6?3:0})},
     roof(){const th=s=>{const q=t-s;return q>-.5&&q<0?'sack':0};const v=th(3.75)||th(4.45),b=th(4.1);crew('vn',-144,-410,t>1.5&&t<6.6?-1:1,{r:30,act:v||(t>5.6&&t<6.5?'cheer':t>6.9?'point':0),mood:t>1.5&&t<3?1:0,air:v?0:0});crew('br',34,-410,t>1.5&&t<6.6?-1:1,{r:30,act:b||(t>5.7&&t<6.5?'cheer':0),mood:t>1.5&&t<3?1:0});if(t<4.4)for(let i=0;i<2;i++)sack(-96+i*6,-424-i*26*(t<3.9?1:0),.55);}})
   if(t>1.85&&t<B.brk)sinkHand(t);if(t>=1.45&&t<=1.85)sinkHand(t)
   if(up){const q=B.pt(t,-330,0),r=B.pt(t,300,0);clods(t,q[0],30,-1,12,MUD[1],640,9,4);clods(t,r[0]-120,40,-1,9,MUD[1],520,21,4)}else if(t>6.3)clods(t,B.x(t)-330,30,-1,11,MUD[1],560,5,4)
   for(const [s,n,u] of SACKS){const q=(t-s)/.52;if(q>0&&q<1){const a=B.pt(s,u,-470),b=B.mouth(t),p=arc(a,b,q,110);sack(p[0],p[1],.62,-q*7)}const h=t-s-.52;if(h>0&&h<.7){const b=B.mouth(t);for(let i=0;i<7;i++)puff(b[0]+60*cos(i*.9+s*9)*(1+h*2),b[1]+40*sin(i*.9+s*9)*(1+h*2)-50*h,90+150*h,i,.75*(1-h/.7))}}
   if(t>=B.brk&&t<B.brk+.5){const p=B.tw(t);sparks(p[0]-40,p[1]-10,t-B.brk,14,640,3);sparks(p[0]+50,p[1]-10,t-B.brk,14,640,8)}},
  front(){},
  spot:(n,t)=>{if(n==='pl'||n==='id'){if(t>=B.brk){const p=B.tw(t);return[p[0]+(n==='pl'?-26:28),p[1]-300]}return B.pt(t,-262+(n==='pl'?-26:28),-540)}return n==='vn'?B.pt(t,-112,-486):n==='br'?B.pt(t,34,-490):n==='ph'?B.pt(t,166,-420):n==='de'?B.pt(t,-270,-210):B.pt(t,0,-420)},
  lines:[[.15,'pl','The mud has eyes.',1.25],[2.0,'ph','It is pulling us under!',1.05],[3.0,'br','It is only mud...',.95],[3.92,'vn','Feed it CEMENT!',1.15],[6.5,'vn','Nice statue.',.95],[7.5,'pl','We are still UP HERE!',1.35]],
  warn:[[5.72,'TURNED TO STONE!',1],[7.02,'THE TOWER IS GONE!',0]],shake:[[1.0,9],[1.85,16],[2.6,6],[3.1,6],[4.95,8],[B.brk,13]],
  sfx:[[.1,'tracks'],[.9,'rumble'],[1.3,'roar'],[1.85,'splat'],[2.1,'grind'],[3.1,'creak'],[3.75,'whoosh'],[4.1,'whoosh'],[4.27,'poof'],[4.45,'whoosh'],[4.62,'poof'],[4.97,'poof'],[5.02,'gulp'],[5.3,'crackle'],[5.7,'crackle'],[B.brk,'snap'],[6.45,'tracks'],[7.0,'hit'],[7.3,'hit']]},
 {num:'MAX',title:'THE SCRAPPER',dur:8.3,land:'salt',zone:4,count:25,news:[],Z:CZ,boss:{name:'THE SCRAPPER',hp:[[0,1],[6.3,1],[6.42,.66],[6.7,.33],[6.95,0]]},
  cam:t=>kv([[0,[520,-690,.53]],[1.45,[560,-690,.555]],[1.85,[640,-940,.86]],[3.0,[650,-950,.9]],[3.6,[790,-960,.92]],[4.15,[1060,-930,.98]],[4.55,[1060,-900,.86]],[5.3,[1160,-830,.66]],[6.3,[1180,-650,.7]],[7.0,[1150,-560,.72]],[8.4,[880,-640,.6]]],t),
  back(t){for(let i=0;i<14;i++){const u=(t*.35+rand(i))%1;puff(-1500+4200*rand(i*3)+700*u,-40-60*rand(i),260+200*u,i,.22*sin(u*PI))}},
  main(t){const wk=t<1.5?t*3:t<4?4.5:4.5;if(t<6.95){const tg=t>=C.tagT?min(1,(t-C.tagT)/.1):0,eye=t<1.6?[-.8,.3]:t<3.1?(()=>{const p=C.tagP(t),h=C.hd(t);return[-.5+.9*sin((t-1.7)*4.2),.05-.2*cos((t-1.7)*8.4)]})():t<C.tagT?[-.8,-.1]:t<5?[-.1,-.95]:[.3,-.6],cl=C.claw(t),el=t<4.6?[-60,-1400]:t<5.3?[mix(-60,40,E(4.6,5.2,t)),-1440]:[60,mix(-1440,-1000,E(5.55,6.15,t))];
    scrapper(C.bx,0,{walk:wk,claw:cl,elbow:el,tip:t<4.6?[cl[0]-C.bx+30,-1290]:[cl[0]-C.bx+(t<5.3?20:0),min(-980,cl[1]-170)],look:eye,brow:t<C.tagT?(t>1.6&&t<3.1?.3:1):-1,jaw:C.jaw(t),head:t<5.95?C.head(t):[9999,0,0],lid:t>5.3?.05:.1,tagged:tg,sq:C.sq(t),tilt:t>4.1&&t<4.5?.03*sin((t-4.1)*16):0,lampc:t>=C.tagT?'#ffd24a':'#ffb45a',lamp:.6,
     inside(){if(t>=5.95){const h=C.head(t);push(mix(-20,5,E(5.95,6.2,t)),mix(-560,-470,E(5.95,6.2,t)),h[2],1.0);cel([-150,-70,-120,-130,110,-130,140,-40,120,90,-150,90],SB,{ink:7,sh:22,hi:10,r:20});look2(-70,-10,34,34,{col:['#fff6c0','#ff9a2e','#c8321a'],look:[0,-.3],lid:0,pu:.24});look2(50,-12,42,42,{col:['#fff6c0','#ff9a2e','#c8321a'],look:[0,-.3],lid:0,pu:.24});tag(-10,-92,-.08,1.3,{str:0});pop()}}});
    if(t>6.28)for(const s of [6.34,6.62,6.9]){sparks(C.bx,-420*C.sq(t),t-s,22,1100,s*7);bits(C.bx,-460*C.sq(s),t-s,7,i=>i%2?dot(0,0,26,'#2b2e36',K,5):box(-26,-16,52,32,i%4?RU[1]:SB[1],K,5,3),900,s*3,1.3,-PI*.95,-PI*.05)}}
   else{const y=C.cubeY(t);cube(C.bx,y,t<7.2?.05:0)}
   if(t>6.5&&t<8)for(let i=0;i<12;i++){const u=sat((t-6.55-i*.02)/1.3);puff(C.bx+(i-5.5)*130*(1+u*.8),-40-110*u*rand(i),200+240*u,i,.7*(1-u))}
   ROLL=C.tx(t)*1+(t>.7&&t<4.3?-260*(t-.7):-260*3.6)+(t>7?(t-7)*60:0);const held=t>.6&&t<4.3?1:0,A2=C.phA(t)
   tankMax(C.tx(t),0,{tilt:C.tilt(t),bob:C.bob(t),aim:t<4.6?-.14:-.14,kick:0,r:{...crewMax,gate(){crew('au',-330,-216,1,{r:34,act:'wrench',ns:1,mood:held});crew('ca',-200,-216,-1,{r:34,act:'crate',ns:1,mood:held})}},
     lola:{wake:1,brow:1,open:1,driver(){if(t<3)crew('ph',-34,-168,1,{r:30,ns:1,mood:2,hands:t>1.5?(()=>{const p=C.tagP(t),s=C.seat(t),k=1/1.42;return[[-34+(p[0]-s[0])*k-4,-176+(p[1]-s[1])*k+22],[-54,-186]]})():0})}},
     roof(){crew('vn',-20,-804,1,{r:36,act:t>6.95?'cheer':t>3.0&&t<3.5?'point':0,mood:held});crew('kr',-90,-804,1,{r:36,act:t>6.95?'cheer':'brace',mood:held});crew('jp',-640,-614,1,{r:34,act:t>7?'cheer':'scope',ns:1})}})
   if(held){kick(t,C.tx(t)-880,0,0,9,300,100,2.2,3);sparks(C.hold(t)[0]-40,C.hold(t)[1]+70,(t*2)%.8,9,520,floor(t*2)*7)}
   crew('in',C.tx(t)+560,C.bob(t)-404,1,{r:34,act:t>7?'cheer':'push',mood:held});crew('eg',C.tx(t)+640,C.bob(t)-404,1,{r:34,act:t>7?'cheer':'brace',mood:held});crew('sa',C.tx(t)-820,C.bob(t)-398,1,{r:34,act:t>7?'cheer':'tug',mood:held});crew('pl',C.tx(t)-560,C.bob(t)-804,1,{r:34,act:t>7?'cheer':'lookup',mood:held});
   if(t>1.5&&t<3){const p=C.tagP(t);tag(p[0],p[1],.2*sin((t-1.7)*4.2),1.05,{str:0,glow:.55})}},
  front(t){if(t>=.3&&t<4.6||1){const cl=C.claw(t);if(t<4.62){cable(cl[0]+30,-1290,cl[0],cl[1],9);grab(cl[0],cl[1],{open:cl[2],s:cl[3],lamp:.35,col:'#ffb45a'})}}
   if(t>.55&&t<1.2)sparks(C.hold(t)[0],C.hold(t)[1]-10,t-.56,24,900,4)
   const p=C.phA(t);if(p){const fly=t>3.3&&t<C.tagT,on=t>=C.tagT&&t<4.55;crew('ph',p[0],p[1],t<4.6?1:t<6?1:1,{r:42,mood:t<5?2:3,act:t>6.95?'cheer':0,hands:fly?[[p[0]+70,p[1]-60],[p[0]+10,p[1]-110]]:on?[[p[0]+60,p[1]-40],[p[0]+56,p[1]-70]]:0,tilt:fly?.5*sin((t-3.3)*4):t>4.55&&t<5.25?-(t-4.55)*9:0,ns:1});if(t<C.tagT)tag(p[0]+(fly?74:40),p[1]-(fly?96:120),.3+(fly?(t-3.3)*1.4:0),1.1,{str:0,glow:.5})}
   if(t>=C.tagT&&t<C.tagT+.5){const q=C.brow(t);sparks(q[0],q[1],t-C.tagT,20,800,2,'#fff0a0');shock(q[0],q[1],t-C.tagT,420,'#ffe27a')}},
  spot:(n,t)=>n==='ph'?(()=>{const p=C.phA(t);return p?[p[0],p[1]-100]:[C.seat(t)[0],C.seat(t)[1]-150]})():n==='vn'?[C.tx(t)-20,-890]:n==='us'?[C.tx(t)-30,-500]:n==='za'?[C.tx(t)+60,-690]:n==='sa'?[C.tx(t)-700,-500]:n==='big'?[C.hd(t)[0]-60,C.hd(t)[1]-300]:[C.tx(t),-820],
  lines:[[.75,'sa','It followed us from the yard!',1.0,46],[1.85,'vn','It wants your TAG!',1.1,46],[2.7,'ph','Then it can WEAR it.',1.25,46],[4.35,'big','...SCRAP?',.95],[7.15,'ph','Told you. NOT scrap.',1.25,46]],
  warn:[[4.12,'TAGGED!',1],[6.98,'SCRAP ACCEPTED!',1]],shake:[[.55,22],[1.3,8],[2.15,8],[4.1,8],[4.52,14],[6.34,18],[6.62,20],[6.92,26],[7.22,18]],flashes:[C.tagT],
  sfx:[[.05,'servo'],[.55,'clank'],[.6,'crash'],[1.0,'grind'],[1.4,'roar2'],[2.2,'servo'],[3.3,'boing'],[3.4,'whoosh'],[C.tagT,'slap'],[4.3,'clank'],[4.5,'thud'],[4.7,'servo'],[5.25,'clank'],[5.6,'winch'],[6.3,'crunch'],[6.6,'crunch'],[6.9,'boom'],[7.22,'thud'],[7.3,'win']]}
]
// times written in story seconds, turned into seconds of the level
{const lv=LV[1],real=u=>u<2.6?u:u<3.2?2.6+(u-2.6)*2:u+.6;for(const k of['warn','sfx'])lv[k].forEach(q=>q[0]=real(q[0]));lv.boss.hp.forEach(q=>q[0]=real(q[0]))}
function sinkHand(t){const y=B.s(t),h=B.hand(t),g=t>=1.85?1:mix(.5,1,E(1.7,1.85,t));sinker(B.sx,y,{d:-1,only:'hand',set:B.set(t),near:[-(h[0]-B.sx),h[1]-y],close:g,grip:t<1.85?-.3:0})}
