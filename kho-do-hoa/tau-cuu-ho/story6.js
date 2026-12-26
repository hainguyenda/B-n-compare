// ---------- MAX · THE MIDNIGHT LIMITED ----------
const VMAX=[[-4,520],[26,520],[28,430],[32,500],[58,560],[62,640],[74,600],[78,400],[86,360]]
const M0={dur:86,v:VMAX},DM=t=>distT(M0,t)
const XSW=DM(63.4)+470,XBR=DM(67)+560,XBE=DM(74.6)-500 // the switch, the hole in the hills, its other side
const BK=[[3,-3700],[9.6,-1750],[14,-1150],[20,-760],[27,-1080],[31.8,-1080]]
const bossX=t=>t<32?keyed(BK,t,1)+16*sin(t*1.3):t<39?-1080-(DM(t)-DM(32)):t<52?mix(-1080-(DM(39)-DM(32)),-1900,E(39,45,t)):t<62?mix(-1900,150,E(52.4,59.5,t)):150+50*sin((t-62)*2)*(1-E(65,66,t))
const branch=X=>-150*E(XSW+40,XSW+1000,X)
const cartX=t=>t<52.4?-838:t<63.2?mix(-838,560,E(52.4,55.8,t)):t<70?mix(560,820,E(63.2,66,t)):mix(820,430,E(70,73,t))
const cartY=t=>{const x=cartX(t),X=x+DM(t),k=E(XSW+20,XSW+760,X);return gy(x)-86*(1-k)-(t<51.4?0:0)}
const lift=t=>{const p=at('store',66,-60),q=E(47.6,49.4,t),r=E(49.4,51.6,t),x=mix(p[0],-838,r);return[x,p[1]-112*sin(clamp(q*.5+r*.5,0,1)*PI)+(gy(-838)-86-p[1])*r]}
const drawCart=(x,y,a=0,ball0,mood=2)=>{push(x,y,a);small(cart);if(ball0){const p={x:-46,y:-47,k:'act',act:0,mood,st:0,d:1,hands:()=>{const a=pumpA(),g=l=>[(3-l*cos(a))*CS,7+(-114-l*sin(a)-7)*CS];return[g(34),g(20)]}};crewBall('ca',p,{gear:'goggles'})}small(cartPump);pop()}
const bfall=t=>max(0,t-68.7)
function limited(t,deep){if(t<2.6||t>75)return;const f=bfall(t);if(!!deep!==t>67.4)return;const x=bossX(t)+(f>0?(DM(68.7)-DM(t))*.55:0),X=x+DM(t),red=t>32&&t<38.6;
 const gap=X>XBR,air=t>67.4&&f<=0;const y0=gy(x)-86+branch(X),y=f>0?y0+(f<.9?0:760*(f-.9)**2):y0;
 const crn=t>27&&t<31.6,k=E(27,27.8,t)*(1-E(31,31.6,t)),ct=crn?craneTip():null,s=1;const o={s,ph:red?.2:t*(f>0?4.4:2.0),still:red,red,jaw:t<9?.3:red?.15+.1*sin(t*3):t>57&&t<66?.35+.6*abs(sin(t*4.4)):f>0?.9:.35+.25*sin(t*3),n:3,look:t>56?[.8,.3]:[.4,.6],hurt:f>.2?1:0,rot:f>.9?.42*E(.9,1.8,f):.02*sin(t*2)};
 if(ct)o.a=[undefined,[mix(330,(ct[0]-x)/s,k),mix(-380,(ct[1]-y)/s,k)]].map((v,i)=>v||[60,-560]);if(t>37&&t<39)o.a=[[mix(-140,240,E(37.6,38,t)),-560+60*E(37.6,38,t)],[330,-360]];if(f>0)o.a=[[160+40*sin(t*17),-560],[300+40*sin(t*17+2),-420]]
 if(red)for(let i=0;i<3;i++)jet(x+60+i*30,y-460,-PI/2,.6,130);lite(x+150,y-240,520,red?'#ff4a3a':'#5affa0',.4);midnight(x,y,o)
 if(f>.1&&f<1.2)tooth(68.8,x+160,y-560,'...?','#7affb0')}
LV.push({num:'MAX',title:'THE MIDNIGHT LIMITED',L:15,dur:86,pal:t=>t<71.9?'blood':'ember',scene:'high',tr2:1,r2end:XSW+60,xfire:[16.7,17.4,18,18.7,19.5].map(t=>[t,'f1']),boss:{name:'THE MIDNIGHT LIMITED',hp:[[3.4,1],[31,1],[33,.8],[38,.8],[64,.72],[68.8,.5],[71.8,.1],[72.4,0]]},v:VMAX,br:[[XBR,XBE]],
 cam:[[0,-1500,-200,1.0],[4,-2100,-220,.95],[9.4,-1500,-230,.95],[14.4,-900,-250,1.0],[19,-420,-250,1.05],[23.4,100,-200,1.15],[26.4,-860,-260,1.15],[31,-1100,-260,1.05],[33.6,-1600,-220,1.0],[37.4,-2100,-230,1.0],[39.4,-1600,-230,1.15],[42.6,-1180,-150,1.7],[46.6,-740,-130,1.9],[49.4,-800,-220,1.25],[52.2,-820,-200,1.4],[54.6,160,-190,1.05],[60,260,-210,1.15],[64,460,-190,1.25],[66.4,420,-220,1.0],[69,420,-200,.95],[71.4,380,40,.9],[74.4,300,-160,1.2],[78,-300,-190,1.0],[82,-840,-200,.88],[86,-840,-200,.88]],
 pst:t=>{const k=E(27,27.8,t)*(1-E(31,31.6,t));return{crane:{rot:-.09*k+.04*k*sin(t*15),dy:-16*k},store:{open:1,empty:1,nocart:t>47.6?1:0},loco:{}}},
 crn:t=>{if(t>47.2&&t<52){const l=lift(t),r=E(49.2,51.6,t)*(1-E(51.7,52,t)*0),e=E(47.2,47.9,t);return{a:mix(-.62,mix(-.42,-.7,r),e),l:mix(150,mix(312,172,r),e),hook:[l[0],l[1]-110],turn:t*2,load:H=>{for(const u of [-60,60])line(H[0],H[1]+14,H[0]+u,H[1]+66,K,8),line(H[0],H[1]+14,H[0]+u,H[1]+66,'#ffce5a',4);if(t<50.4)drawCart(H[0],H[1]+110,.05*sin(t*3),1,1)}}}const k=E(27,27.8,t)*(1-E(31,31.6,t));return{a:-.62-.16*k*(1+.3*sin(t*13)),l:150+18*k}},
 sig:t=>t<32?'g':t<38.4?'r':0,fire:1,whi:t=>E(23.4,23.6,t)*(1-E(24.6,25,t)),
 crew:(()=>{const o={},ch=(n,p,q=p)=>{o[n]=[[-3,p],[72.6,q,'cheer',3,1]]};o.us=[[-3,'drive',0,1],[23,'drive',0,2],[33,'drive',0,3],[39,'drive',0,1],[72.6,'drive',0,3]];
  o.ca=[[-3,['^loco',-60],'scared',1,-1],[33.4,['^loco',-60],'cheer',3,-1],[38.8,['^loco',-60],'scared',1,-1],[41.4,['^hosp',0],0,2,-1],[45,['store',-20],'point',2,1],[74.2,t=>[cartX(t)-40,gy(cartX(t))-47],'cheer',3,-1,{cut:1,ns:1}]];
  o.id=[[-3,['sig',62],'point',1,-1],[30.8,'sigl',0,2],[36,'sigl',0,3],[38.6,['sig',40],'scared',1,-1],[72.6,['sig',50],'cheer',3,1]];o.za=[[-3,'sigl',0,1],[30.4,['sig',-40],'point',2,1],[33.4,['sig',-40],'cheer',3,-1],[38.6,['sig',-40],'scared',1,1],[72.6,['sig',-30],'cheer',3,1]];
  o.tr=[[-3,'winch',0,1],[27.2,'winch',0,2],[33.6,['crane',-92],'cheer',3,-1],[39,'winch',0,1],[47,'winch',0,2],[72.6,'winch',0,3]];o.kr=[[-3,['crane',50,150],'scared',1,-1],[27,['crane',10,150],'brace',1,1],[33.6,['crane',50,150],'cheer',3,-1],[39,['crane',50,150],'point',1,-1],[47,['crane',50,150],'point',2,1],[72.6,['crane',50,150],'cheer',3,1]];
  o.gb=[[-3,'mapw',0,1],[33.6,['map',0],'cheer',3,-1],[39,'mapw',0,2],[66,['map',40],'point',2,1],[72.6,['map',20],'cheer',3,1]];o.eg=[[-3,'globe'],[12,['^map',30],'scared',1,-1],[33.6,['^map',30],'cheer',3,-1],[39.4,'globe',0,2],[72.6,['map',70],'cheer',3,1]];
  o.br=[[-3,['kitch',6],'scared',1,-1],[27.4,['store',-70],'tug',2,-1],[33.6,['store',-60],'cheer',3,-1],[40,['store',-70],0,1,1],[52.6,['^kitch',20],'cheer',2,1],[72.6,['kitch',10],'cheer',3,1]];o.mx=[[-3,'f2'],[40,['store',90],0,1,-1],[72.6,['store',60],'cheer',3,1]];o.fr=[[-3,'f1',0,2],[72.6,['^hosp',-20],'cheer',3,1]];o.vn=[[-3,'f3',0,2],[72.6,['^map',-20],'cheer',3,1]];o.au=[[-3,'f4',0,2],[72.6,['^bunk',-30],'cheer',3,1]];o.co=[[-3,'f5',0,2],[72.6,['^kitch',60],'cheer',3,1]];
  ch('pl',['store',-20]);ch('ng',['store',30]);ch('de',['hosp',30]);ch('jp',['hosp',-40]);ch('sa',['hosp',-86]);ch('it','stove',['kitch',60]);ch('th','dough',['kitch',-50]);ch('se',['bunk',-54]);ch('ph',['bunk',8]);ch('ar','bunkl',['bunk',70]);ch('in','stoke');return o})(),
 hide:(n,t)=>n==='ca'&&t>47.5&&t<74.2,spots:{ca:t=>t>47.5&&t<52?[lift(t)[0]-33,lift(t)[1]-64,40]:t>=52&&t<74.2?[cartX(t)-33,cartY(t)-64,40]:null},
 horde:[{from:11.6,to:30,gap:.9,way:'drop',mix:[0,1,2,0],on:['bunk','map','kitch','hosp','store'],hold:2.4,stop:31.6,spr:.6},{from:8,to:31,gap:.8,mix:[0,1,2,3],on:['sig','bunk','map'],orb:.7,hold:3,v:260,far:900,stop:31.8,spr:.4,stopHow:'trip'},{from:40,to:62,gap:.8,mix:[0,1,2,4],on:['sig','bunk','map','crane'],orb:.8,hold:2,v:260,far:900}],
 warn:[[9.6,'IT IS CATCHING UP!',0,890],[27.3,'IT HAS THE CRANE!',0,890],[38.6,'THE RED LAMP!',0,890],[58.4,'FASTER! FASTER!',0,890]],
 lines:[[5.4,'us','Another train? At midnight?',1.9],[8,'eg','That one has LEGS.',1.5],[12.4,'au','They are jumping over!',1.7],[17.2,'fr','It EATS the pancakes!',1.7],[21,'us','Louder. We need LOUDER.',1.8],[24.9,'us','...Its whistle is bigger.',1.9],[28.2,'tr','That is MY crane!',1.7],[30.3,'za','Wait. It is still a TRAIN!',1.7],[33,'id','RED! It has to STOP!',1.8],[35.3,'gb','Rules are rules. Splendid.',1.8],[40.6,'gb','Old line. Bridge is out.',2],[43,'gb','Somebody must throw the switch.',2.1],[45.4,'ca','I know a small, fast cart.',2.1],[50,'ca','Put me down! In FRONT of it!',1.8],[56,'ca','Hey! Midnight! TOO SLOW!',1.9],[60.8,'ca','Noodle arms... GO... GO!',1.9],[63.9,'ca','Goodbye!',1.2],[74.8,'us','Gotcha, buddy.',1.7],[77.4,'gb','Count! Everybody, count!',1.8],[80,'ca','...twenty-four, twenty-five.',2.1],[82.8,'us','Next stop: HOME.',2]],
 shake:[[10,8],[16,18],[19.6,18],[24.2,18],[27.2,20],[29.4,12],[31.4,12],[38.4,18],[53,6],[59,8],[60.4,8],[62,8],[64,16],[71.8,24]],flashes:[71.85],
 deep(t){limited(t,1);const q=t-71.8;if(q>0&&q<3){const x=300-300*q;for(let i=0;i<14;i++){const a=-PI/2+(i-6.5)*.2;puff(x+cos(a)*420*(1-exp(-2*q)),700+sin(a)*620*(1-exp(-2*q)),130+160*q,i,.95*(1-q/3))}lite(x,640,900,'#7affb0',1-q/1.2)}},
 behind(t){// the switch, the old line that bends away, and where it ends
  const sx=wx(XSW),k=E(64,64.25,t);if(sx<2300&&t<80){const S=P();const run=(f,x0,x1)=>{const A=[];for(let i=0;i<=26;i++){const x=mix(x0,x1,i/26);A.push(x,gy(x)-86+f(x+DIST-S0X()))}for(let i=0;i<A.length;i+=2)poly([A[i]-10,A[i+1]+14,A[i]+8,A[i+1]+14,A[i]+16,A[i+1]-13,A[i]-2,A[i+1]-13],'#5a3a2a',K,3);for(const [dy,w] of [[-9,4],[7,5.4]]){const p=A.map((v,i)=>i%2?v+dy:v);pathL(p,K,w+4.4);pathL(p,'#8a94a4',w)}};
   const e=wx(XBR);if(e>sx)run(branch,max(sx-20,cam.x-1300),min(e,cam.x+1500));const j=wx(XSW+780);run(X=>86*E(XSW+20,XSW+760,X),max(sx-20,cam.x-1300),j);
   if(e<cam.x+1500&&e>cam.x-1700){const y=gy(e)-86-150;for(const u of [-70,-20])line(e+u,y+20,e+u*1.6,y+180,K,20),line(e+u,y+20,e+u*1.6,y+180,'#5a3a2a',12);push(e-120,y-6);box(-9,-116,18,118,WK,K,5);box(-120,-206,240,92,'#fff0c4',K,6,6);label('BRIDGE OUT',0,-160,44,'#c8322a',null,0,'center',F1);pop();for(let i=0;i<4;i++){push(e+10+i*26,y+10+i*i*9,.5+i*.2);box(-14,-6,34,12,'#5a3a2a',K,3.6,2);pop()}}
   const y=gy(sx)-118;push(sx,y);box(-18,-10,36,16,'#4b5468',K,4,3);line(0,-6,mix(-46,46,k),-74,K,14);line(0,-6,mix(-46,46,k),-74,'#c4cede',8);dot(mix(-46,46,k),-76,13,RD,K,4);pop();sparks(64,sx,y-60,16,'#ffe07a',{v:360,drag:300});tooth(64,sx+60,y-170,'CLANG!')}
  limited(t,0);if(t>=50.4&&t<52){const l=lift(t);drawCart(l[0],l[1],.05*sin(t*3)*(1-E(51,51.6,t)),1,1)}if(t>=52&&t<63.9)drawCart(cartX(t),cartY(t),0,1,2)},
 back(t){if(t>=63.9&&t<71.4)drawCart(cartX(t),cartY(t),0,1,t>68?0:2)},
 mid(t){if(t>=71.4){const x=cartX(t);drawCart(x+(t>73?0:0),gy(x)-(t>73?14*exp(-(t-73)*3)*abs(sin((t-73)*12)):0),0,t<74.2,3)}
  toot(23.5,156,-250);tooth(23.5,120,-400,'TOOOT!');if(t>24&&t<26.6){const x=bossX(t);wave(24.1,x+150,-330,'#7affb0',2200,1.6);tooth(24.1,-180,-520,'WHOOOOO!','#7affb0')}
  // the old bell it throws at our lamp
  if(t>37.9&&t<38.5){const u=(t-37.9)/.55,m=at('sig',0,-280);push(mix(bossX(37.9)+240,m[0],u),mix(-560,m[1],u)-120*sin(u*PI),t*14);bell(0,0,40);pop()}sparks(38.42,...at('sig',0,-290),18,'#ff8a7a',{v:420});bits(38.42,...at('sig',0,-290),10,['#ff5a4a','#ffb0a0','#2a2c3c'],{v:300,drag:300});
  sparks(16,bossX(16)+240,-220,14);sparks(19.6,bossX(19.6)+240,-220,14);if(t>51.4&&t<52.2)sparks(51.6,-838,-80,12);tooth(71.9,420,-60,'BOOOOM!','#ffb04a')
  if(t>17&&t<21)for(const kk of [17.2,17.9,18.5,19.2,20]){const u=(t-kk+.5)/.5;if(u<0||u>1)continue;const a=stAt('f1'),x=bossX(kk)+150;push(mix(a[0]-40,x,u),mix(a[1]-60,-300,u)-110*sin(u*PI),t*13);dot(0,0,18,'#f0b04a',K,4,9);pop()}},
 dark:t=>t<71.9?.2:0,lamps(t){const m=bossX(t);return[[360,-150,520,.9,'#ffd87a'],[m+150,-330,620,1,''],...(SIG?[[...at('sig',0,-280),420,1,SIG==='r'?'#ff4a3a':'#3aff9a']]:[]),...['loco',...CARS].map(k=>[...at(k,0,-110),260,.9,'']),[cartX(t)+30,cartY(t)-70,300,t>47?.9:0,'']]},
 sfx:[[.6,'rocket'],[2.4,'eerie'],[4,'roar'],[7,'thud'],[8,'thud'],[9,'thud'],[10,'screech'],[13,'roar'],[16,'mega'],[17.3,'n_hit'],[18,'n_hit'],[19.6,'mega'],[23.5,'horn'],[24.1,'rocket'],[24.2,'roar2'],[27.2,'crash'],[28,'creak'],[29.4,'grind'],[31.4,'n_snap'],[32,'n_switch'],[32.1,'grind'],[33,'win'],[37.9,'whoosh'],[38.42,'n_glass'],[38.5,'poweroff'],[39.4,'roar2'],[41,'thud'],[47.6,'winch'],[49,'winch'],[50.4,'winch'],[51.6,'thud'],[53,'winch'],[55,'roar'],[57,'winch'],[58.6,'n_hit'],[59.8,'n_hit'],[61,'n_hit'],[62.2,'n_hit'],[64,'crash'],[64.2,'n_switch'],[66,'roar'],[68.8,'n_cough'],[69.6,'rocket'],[71.8,'mega'],[71.9,'boom'],[73,'n_hit'],[74,'win'],[79,'bell'],[83,'whistle']]})
const S0X=()=>S.lv.X0
// ---------- HOME ----------
const DH=1650
LV.push({num:'25',title:'MAPLE HAVEN',tag:'ALL',L:15,dur:25,pal:'home',scene:'town',nocard:1,nohud:1,nolow:1,v:[[-4,330],[1,330],[8,0],[60,0]],fix:[['mapleA',200,1.2,0,300],['tower',2300,1.1]],sig:'g',
 cam:[[0,-300,-190,.95],[5,-560,-170,1.0],[9,-1500,-150,1.45],[15.6,-150,-130,1.45],[18,-880,-120,1.22],[25,-880,-125,1.18]],
 pst:t=>({store:{open:1,empty:1,nocart:1}}),
 crew:(()=>{const o={};ALL.forEach((n,i)=>{const row=i%2,X=-1600+i*58,p=()=>[X,gy(X)+(row?112:152)];o[n]=[[-3,n==='us'?'drive':[['sig','bunk','map','crane','store','kitch','hosp'][min(6,floor(i/3.6))],n==='tr'?-90:((i%4)-1.5)*46],'wave',3,1],[8.2+i*.24,p,['cheer','wave','cheer','hug'][i%4],3,i%3?1:-1,{dt:.62,jump:70,ns:0}]]});return o})(),
 look:(n,t)=>({gear:n==='ca'?'goggles':undefined}),
 lines:[[4,'gb','Maple Haven. Exactly on the map.',2.1],[13,'ca','Twenty-five. All of us.',2],[16.4,'us','Where do we go next?',2]],
 cta:[17.6,'New survival every week!','SUBSCRIBE',7.2],
 behind(t){const x=wx(DH-400),y=gy(x)-40;push(x,y);box(-330,-230,660,232,vert(-230,232,'#ffe9b8','#e8b468'),K,8);for(const u of [-250,-110,110,250]){box(u-38,-180,76,100,'#8fd4ff',K,6,10);line(u,-180,u,-80,K,5)}box(-44,-190,88,190,'#8a3436',K,7,10);dot(28,-90,6,BS,K,2);poly([-390,-222,-260,-360,260,-360,390,-222],vert(-360,138,TL,TD),K,8);box(-60,-460,120,110,'#ffe9b8',K,7);poly([-84,-452,0,-540,84,-452],TL,K,7);dot(0,-404,36,'#fff',K,6);line(0,-404,0,-430,K,6);line(0,-404,20,-396,K,6);pop();
  
  for(let i=0;i<30;i++){const X=-1900+i*90;const yy=gy(X)-330-24*sin(i*.9);if(i<29)line(X,yy,X+90,gy(X+90)-330-24*sin((i+1)*.9),K,4);poly([X+20,yy,X+70,yy,X+45,yy+44],[RD,BS,TL,'#4a86c8'][i%4],K,3.6)}
  push(x-620,y);for(const u of [-150,150])box(u-9,-420,18,422,WK,K,5);box(-210,-520,420,110,vert(-520,110,'#1f8f88','#0c5054'),K,7,10);box(-199,-509,398,88,null,'#ffe08a',4,8);label('MAPLE HAVEN',0,-464,56,'#fff',K,10,'center',F1);pop();},
 mid(t){// platform
  const [a,b]=edgeX(40);poly([a,gy(a)+58,b,gy(b)+58,b,gy(b)+200,a,gy(a)+200],vert(gy(-700)+58,142,'#e0c090','#b08a58'),K,6);poly([a,gy(a)+58,b,gy(b)+58,b,gy(b)+72,a,gy(a)+72],'#fff0c4',K,4);span(a+DIST,b+DIST,120,(i,X)=>{const x=X-DIST;line(x,gy(x)+74,x-34,gy(x)+200,'#8a6a4466',5)})
  for(const n of S.crew){const w=where(n);if(t>8.2+ALL.indexOf(n)*.24-.05)crewBall(n,w,S.lv.look(n,t))}
  if(t>14.4){const k=E(14.4,14.9,t);push(-880,gy(-880)-330,0,k*(1+.02*sin(t*4)));plaque(-300,-62,600,124);label('25 / 25 SAFE',0,2,78,'#ffe08a',K,14,'center',F1);pop()}
  for(let i=0;i<60;i++){if(t<9)break;const x=-1900+((i*137)%2500),q=((t*.22+rand(i*3))%1);push(x+30*sin(t*2+i),gy(x)-640+860*q,t*3+i);box(-7,-4,14,8,[RD,BS,TL,'#4a86c8','#fff'][i%5],K,1.6);pop()}},
 hide:(n,t)=>t>8.2+ALL.indexOf(n)*.24-.05,
 sfx:[[1,'whistle'],[4,'grind'],[7.6,'steam'],[8.4,'n_door'],[9,'win'],[14.4,'card'],[17.6,'bell'],[20,'whistle']]})
