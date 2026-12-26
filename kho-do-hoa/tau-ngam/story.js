// ===================== The story =====================
const LV=[],JOIN={au:1,ph:2,id:2,jp:3,gb:3,de:4,it:4,fr:5,mx:5,us:6,tr:6,kr:7,se:7,ng:8,br:8,vn:9,th:9,ca:10,in:10,pl:11,eg:11,za:12,sa:12,co:13,ar:13}
const JOBS=[['helm'],['pump'],['valve'],['throttle'],['stoke'],['stove'],['prep'],['peri'],['tubeA'],['rackT'],['sonarD'],['hatch'],['nurse'],['garden'],['garden2'],['coilL'],['coilR'],['reel'],['reel2'],['coreL'],['coreR'],['sonar'],['chart'],['cab',40,'tea'],['aft',104,'crate'],['gal',214,'crate'],['torp',118,'tube'],['torp',176,'wrench'],['dock',36,'bucket'],['dock',206,'crate'],['med',34,'tray'],['med',182,'tray'],['gard',156,'bucket'],['coil',104,'wrench'],['bay',150,'wrench'],['bay',40,'crate'],['core',104,'wrench'],['map',160,'phone'],['gal',24,'crate'],['cab',150,0]]
const HOME={au:['helm'],gb:['peri'],de:['throttle','coreR'],it:['stove'],fr:['prep'],us:['tubeA'],tr:['rackT'],kr:['sonarD'],se:['hatch'],ng:['valve','coreL'],th:['reel'],ca:['garden'],in:['nurse'],pl:['coilR'],eg:['coilL'],za:['reel2'],ar:['chart'],co:['sonar'],jp:['pump']}
// guns of every level: [kind, x, y, resting angle, facing]
const G=(k,x,y,a,o={})=>({k,x,y,a,d:abs(a)>PI/2?-1:1,...o})
const guns=l=>[...(l<5?[G('harp',36,-RH-34,-.7)]:l<13?[G('harp',92,-2*RH-34,-.5)]:[G('harp',290,-2*RH-34,-.5,{co:'horse'})]),...(l>=3&&l<=8?[G('flak',-296,-RH-34,-2.6)]:l===9?[G('flak',-160,-RH-34,-2.6)]:l>=10&&l<13?[G('flak',-298,-2*RH-34,-2.6)]:l>=13?[G('flak',-470,-2*RH-34,-2.4,{co:'sponge'})]:[]),
 ...(l>=6?[G('torp',262,44,0),G('torp',262,98,.08,{co:'nauti'})]:[]),...(l>=7?[G('bub',l>=11?-300:-94,-2*RH-34,-2),G('bub',-226,RH+36,2.3)]:[]),...(l>=10?[G('flak',350,-206,-.15,{co:'sponge'})]:[]),...(l>=11?[G('zap',-164,-3*RH-34,-1.57)]:[]),...(l>=12&&l<13?[G('harp',-540,72,PI,{co:'horse'})]:[]),...(l>=13?[G('harp',160,-3*RH-34,-.9)]:[])]
// ---------- Props ----------
const ropeTo=(x,y,u,v,s=0,w=5)=>{wire(x,y,u,v,s,K,w+3);wire(x,y,u,v,s,'#d9b06a',w-1)}
const chips=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??1.6;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=rand(i*3+t0)*TAU,v=(o.v??260)*(.4+.8*rand(i*7+t0)),e=(1-exp(-2.6*q))/2.6;push(x+(o.w??30)*(rand(i)-.5)*2+cos(a)*v*e-60*q,y+sin(a)*v*e+60*q*q,q*(3+4*rand(i))*(i%2?1:-1));alpha(1-E(D*.6,D,q));const s=.7+.8*rand(i*5);poly([-13*s,-8*s,5*s,-13*s,14*s,2*s,-2*s,12*s],co[i%co.length],K,2.4);pop()}}
const eyesIn=(x,y,s=1,col='#ffb01e',seed=0)=>{if((T+seed)%3.1<.12)return;for(const d of [-1,1]){dot(x+d*7*s,y,3.4*s,col,null,0,4.4*s);lite(x+d*7*s,y,17*s,col,.8)}}
const leak=(x,y,a,k=1)=>{if(k<=0)return;push(x,y,a);for(let i=0;i<16;i++){const q=(T*2.4+i/16)%1;dot(-(70*q+10)*k,16*q*q+5*sin(i*5)*q,(2.4+4*q)*k,'#bfefff','#3f9ad0',1.4)}lite(-10,0,30*k,'#dff8ff',.6);pop()}
const ringWave=(t0,x,y,R,o={})=>{const q=T-t0,D=o.d??1.1;if(q<0||q>D)return;const r=60+(R-60)*(1-exp(-3.2*q)),a=1-E(D*.55,D,q);dot(x,y,r,'#dffaff'+(q<.2?'33':'14'),null);for(const [k,w] of [[1,13],[.88,7],[.74,4]])dot(x,y,r*k,null,'#e8fdff'+(a>.6?'ee':a>.3?'99':'44'),w*a);for(let i=0;i<34;i++){const b=i*TAU/34+rand(i);bub(x+cos(b)*r*(.86+.16*rand(i*3)),y+sin(b)*r*(.86+.16*rand(i*3)),8+10*rand(i*5),a)}}
const plate=(t,a,b,s,x=960,y=930,col)=>{const k=E(a,a+.25,t)*(1-E(b-.25,b,t));if(k<=0)return;c.font='54px '+F1;const w=c.measureText(s).width+120;push(x,y+60*(1-k));alpha(k);plaque(-w/2,-50,w,96,col||['#2f7f9e','#17415c']);label(s,0,2,54,'#fff',K,10,'center',F1);pop()}
const HELM=(x,y,r)=>{dot(x,y,r,'#cfefff2e',K,3.4);dot(x,y,r,null,'#ffffffbb',1.6);dot(x-r*.4,y-r*.42,r*.18,'#ffffffcc')}
// ---------- 0 · Opening ----------
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'reef',cam:[[0,0,0,1]],hook:[
 [7,5.35,2.15,{badge:['THEY ARE ON THE GLASS!',960,112,.68]}],
 [13,20.6,1.95,{cam:q=>[-70+20*q,-90,.74-.03*q],badge:['BOTH SIDES?!',960,950,.12]}],
 [1,31,2,{sil:'#ffd76a',horde:1,cam:q=>[0,-60,1.55+.05*q],title:'LEVEL 1 ?',ask:[960,530]}],
 [10,34,2,{sil:'#3fefff',cam:q=>[-10,-178,.93+.02*q],title:'LEVEL 10 ?',ask:[985,630]}],
 [14,5,2.25,{sil:'#ff9a2e',cam:q=>[-110,-196,.88-.02*q],title:'LEVEL 14 ?',ask:[1050,610]}],
 [15,14,1.95,{sil:'#201018',cam:q=>[-110,-150,.9],title:'LEVEL MAX ?',eyes:(q,op)=>{for(const d of [-1,1])hookEye(960+d*(250+12*q),460,112+12*q,op,['#ffffff','#7affe8','#1f7a8a'],d*-.2)}}]],
 sfx:[[.2,'eerie'],[.75,'crash'],[.85,'screech'],[1.4,'thud'],[2.15,'boom'],[2.4,'horn'],[4.1,'thud'],[4.4,'drumfist'],[6.1,'thud'],[6.4,'drumfist'],[8.1,'thud'],[8.4,'drumfist'],[10.35,'eerie'],[10.5,'boom'],[11.3,'drumfist']]})
// ---------- 1 ----------
LV.push({num:'1',title:'THE TIN CAN',L:1,dur:36,pal:'reef',news:['au'],guns:[G('harp',36,-RH-34,-.7,{from:9.4})],
 cam:[[0,20,-66,2.35],[4.6,20,-66,2.3],[7.4,300,-60,1.45],[9.4,40,-90,1.75],[18.4,60,-90,1.6],[20.4,60,-66,2.3],[26,40,-66,2.2],[29.4,0,-70,2.0],[33,0,-90,1.25],[36,0,-90,1.2]],
 crew:{au:[[-3,'helm'],[5,'cab',196,'scope',0,0,0,1],[7.6,'cab',160,0,1,0,0,1],[9.6,'lamp'],[19,'cab',168,'patch',1,0,0,1],[24.6,'cab',44,'patch',1,0,0,-1],[28.8,'cab',150,'phone',1,0,0,1]]},
 sub:t=>[0,0,.05*E(6.8,7,t)*exp(-2*max(0,t-7))*sin(t*20)+.05*E(24,30,t)],calm:1,
 horde:[{side:'R',from:3.4,to:34,gap:.75,mix:[0,1,2,4,2],wide:700,rate:[[10,.8],[18,1.1],[26,.5]],kill:10.6},{side:'U',from:8,to:35,gap:1,mix:[0,1,4],rate:[[10,.3],[19,.7]],kill:12},{side:'L',from:17,to:35,gap:.9,mix:[0,2,4]}],
 flood:t=>({cab:.07*E(21,24,t)+.2*E(25,35,t)}),alarm:t=>E(27,27.6,t),
 warn:[[19.8,'WE HAVE A LEAK!',0,300],[31.4,'S.O.S.!',0,300]],
 lines:[[2.9,'au','Just me and the fish today.',2.1],[5.6,'au','Since when do fish have hands?',2],[10.4,'au','No swimming near the boat!',2.2],[15,'au','That one waved at me.',2],[21.6,'au','Bad window. Bad!',1.8],[25,'au','I only have TWO hands!',2.2],[29.6,'au','MAYDAY! ANYBODY!',2]],
 shake:[[6.9,12],[19.4,14],[24,12],[27,7]],
 inside(t){leak(104,-52,0,E(19.4,19.8,t)*(t>19.7&&t<24.2?.35:1));leak(-104,-44,PI,E(24,24.3,t)*(t>25&&t<28.6?.35:1));if(t>19.4)crackArt(100,-52,.22,1,2);if(t>24)crackArt(-100,-44,.22,1,3);if(t>29.4)for(let i=0;i<3;i++){const e=((t-29.4)*1.2+i/3)%1;dot(30,-190,30+240*e,null,'#fff6c0',5*(1-e))}},
 sfx:[[1,'drip'],[5.2,'eerie'],[6.9,'thud'],[19.4,'crash'],[24,'crash'],[27,'alarmx'],[29.6,'horn'],[31.4,'horn'],[33.2,'horn']]})
// ---------- 2 ----------
LV.push({num:'2',title:'A NOSE OF GLASS',L:2,dur:37,pal:'lagoon',news:['ph','id'],join:{ph:7,id:7.2},guns:guns(2),
 cam:[[0,0,-66,2.0],[3.4,0,-70,1.7],[6,340,-60,1.2],[8.8,140,-66,1.7],[13,140,-66,1.75],[14.8,420,-30,1.15],[18.4,160,-80,1.35],[27,60,-80,1.35],[29,-120,-60,1.75],[34,-100,-66,1.6],[37,-60,-66,1.4]],
 build:{dome:6.4},qr:[16.2,27.2],
 crew:{au:[[-3,'cab',44,'patch',1,0,0,-1],[8.2,'cab',150,0,3,0,0,1],[9.8,'helm'],[28.6,'cab',60,0,1,0,0,-1],[31,'cab',30,'push',1,0,0,-1]],ph:[[-3,'dome',50,0,3,0,0,-1],[8.4,'dome',52,'wrench',0,0,0,1],[13.2,'noseL'],[17,'dome',90,0,1,0,0,1],[20,'noseL'],[31,'cab',120,0,1,0,0,-1]],id:[[-3,'dome',96,'wave',3,0,0,-1],[8.6,'cab',178,'hammer'],[12,'dome',104,0,3,0,0,1],[16.6,'dome',110,'brace',1,0,0,1],[20,'cab',90,'crate'],[26,'cab',40,'wrench',0,0,0,-1],[31.4,'cab',70,'push',1,0,0,-1]]},
 dark:t=>.62*E(2.4,4,t)*(1-.45*E(14,15,t))*(1-E(30,34,t)*.5),head:t=>E(14,14.12,t)*(t>14.3&&t<14.5?.3:1),headA:t=>.02+.2*sin(t*.7)*E(18,20,t),
 lamps:t=>subLamps(),
 horde:[{side:'U',from:-8,to:12,gap:.8,mix:[0,1,2,4],rate:[[4,.5],[14,1]],kill:4},{at:[[330,-120,PI],[334,-70,PI],[330,-20,PI],[300,20,-2.4],[290,-150,2.4]],src:[900,0],from:8,to:34,gap:.32,v:62,mix:[0,1,2,4,1,2],wide:460,rate:[[16,.8],[21,2],[29,1.6]],kill:18.4},{side:'L',from:22,to:36,gap:.6,mix:[3,0,3],v:200}],
 flood:t=>({cab:.27*(1-E(8.4,13,t))+.12*E(32,37,t)}),alarm:t=>E(29,29.6,t),
 show:[[9.6,'GLASS DOME','slightly used',[108,-150,200,170]]],
 warn:[[29,'THEY ARE SAWING THE HULL!',0,300]],
 lines:[[2.9,'au','I can not see a thing out there.',2.1],[6.8,'ph','Knock knock! Glass delivery!',2],[9.4,'id','One window. Slightly used.',2.1],[12,'ph','And... a light.',1.6],[15,'au','Turn it OFF! Turn it OFF!',2],[18.8,'ph','They hate it! Keep it on!',2.1],[27.2,'id','What is that sawing sound?',1.8],[31.6,'au','They are cutting our tail off!',2.3]],
 shake:[[7.65,14],[14,6],[29,8],[30.2,9],[31.4,10],[32.6,12],[34.2,16]],flashes:[],
 inside(t){leak(-104,-44,PI,.35*(1-E(8.6,9,t)));leak(-104,-84,PI,E(32.6,33,t))},
 mid(t){if(t>28)for(let i=0;i<3;i++){const p=toW(-142,-104+i*36);if(sin(t*26+i*2)>.2)sparkle(p[0],p[1],(t*3+i*.3)%1*.4,7,'#ffd24a',1.2)}splashBub(7.65,120,-60,2.2,26)},
 sfx:[[4,'eerie'],[6.4,'engine'],[7.65,'thud'],[10.4,'hammer'],[11.2,'hammer'],[14,'poweron'],[14.4,'screech'],[28.4,'grind'],[30.2,'grind'],[32,'grind'],[34.2,'crash']]})
// ---------- 3 ----------
LV.push({num:'3',title:'ONE THICK DOOR',L:3,dur:38,pal:'blue',news:['jp','gb'],join:{jp:7.4,gb:7.6},guns:[guns(3)[0],{...guns(3)[1],from:14}],
 cam:[[0,40,10,1.55],[3.6,40,40,1.5],[6.4,-260,20,1.05],[9.4,-120,-20,1.35],[13.4,-240,-50,1.75],[18.4,-170,-60,1.8],[21.6,-120,-70,1.2],[29.8,-120,-60,1.15],[32,-360,0,1.05],[38,-420,30,1.0]],
 build:{lock:6.6,aft:6.6},sub:t=>[0,120*E(0,5,t)*(1-E(12,19,t)),.16*E(0,4,t)*(1-E(9,15,t))-.1*E(31,33,t)+.02*sin(t*17)*E(31.4,32,t)],
 depth:t=>40+70*E(0,6,t)-30*E(12,19,t)+20*E(30,38,t),
 crew:{au:[[-3,'cab',90,'push',1,0,0,-1],[9,'helm']],ph:[[-3,'cab',130,'bucket',1],[20,'noseL']],id:[[-3,'cab',56,'push',1,0,0,-1],[9.4,'cab',44,'cheer'],[12,'lock',34,0,0,0,0,-1],[21,'cab',44,'crate'],[24,'aft',110,'crate']],jp:[[-3,'aft',130,'wave',3,0,0,1],[10,'pump'],[19.4,'aft',120,'cheer'],[21.4,'lockV'],[29,'pump']],gb:[[-3,'aft',60,0,3,0,0,1],[10.4,'valve'],[19.4,'lock',30,0,0,0,0,1],[24,'aft',60,'tea'],[32,'aft',30,0,1,0,0,-1]]},
 flood:t=>({cab:.52*(1-E(10.6,18.4,t)),aft:0}),alarm:t=>1-E(9.6,11,t)+E(31,31.6,t),doors:t=>({aftlock:E(21.8,22.1,t)*(1-E(24.6,24.9,t))}),
 thr:t=>mix(.25,1,E(16,20,t))*(1-.9*E(31,32,t)),scroll:t=>t<31?170*t:170*31-60*(t-31),
 horde:[{side:'U',from:-8,to:30,gap:.7,mix:[0,1,2,4],rate:[[4,.6],[22,1.8]],kill:4},{side:'R',from:12,to:30,gap:.7,mix:[0,1,2,6],rate:[[15,1]],kill:16},{side:'L',from:16,to:29,gap:.6,mix:[0,1,2,6],rate:[[20,1.4],[30,2]],kill:20,v:200}],
 show:[[13.4,'PUMP ROOM & AIRLOCK','two rooms, one thick door',[-384,-150,272,160]]],
 warn:[[3.2,'WE ARE SINKING!',0,300],[31.2,'WE ARE BEING PULLED!',0,300]],
 lines:[[2.8,'id','Can anybody here swim?',1.9],[4.9,'ph','We are balls. We float.',1.8],[7,'gb','Mind the gap!',1.7],[10.6,'jp','Pump! Pump! PUMP!',2.2],[18.6,'jp','Dry.',1.3],[21.2,'gb','If one room floods...',1.7],[23,'jp','...we shut the door.',1.8],[32.8,'au','Why are we going backwards?',2],[35.4,'gb','Something has our tail.',2.2]],
 shake:[[7.9,16],[22,8],[31.2,14],[32.4,8],[33.6,9],[34.8,10],[36,12]],
 mid(t){splashBub(7.9,-150,60,2.4,30);},
 back(t){if(t>30.6){const k=E(30.6,32.4,t),x=-1100+330*k;push(0,260*(1-k));poly([x-900,360,x-300,342,x+130,356,x+250,410,x+180,530,x+60,800,x-900,1000],vert(340,400,'#3f74b8','#1a3f7a','#0f2450'),K,6);for(let i=0;i<9;i++)poly([x-700+i*96,390+20*(i%3),x-660+i*96,374+20*(i%3),x-620+i*96,410+20*(i%2),x-668+i*96,430],'#ffffff14');pincher(x,252,{hF:k<1?go([x+260,20],toW(-446,-40),k):toW(-446,-40),hB:[x+170+20*sin(t*2),90+30*sin(t*3)],walk:0,mouth:.4+.3*sin(t*4),gy:356,gF:mix(.9,.1,E(31,31.3,t))});pop()}},
 sfx:[[1,'creak'],[3.4,'creak'],[6.6,'engine'],[7.9,'thud'],[10.8,'winch'],[12.8,'winch'],[14.8,'winch'],[22,'n_door'],[31.2,'crash'],[33.6,'creak'],[36,'creak']]})
// ---------- 4 ----------
const crabX=t=>keyed([[0,-840],[11,-840],[12.2,-1010],[17,-1050],[18.6,-960],[29.6,-990],[30.4,-1120],[34,-1500],[37,-2400]],t,1)
LV.push({num:'4',title:'PINCHER',L:4,dur:43,pal:'rust',news:['de','it'],join:{de:13,it:13.2},guns:guns(4),
 boss:{name:'PINCHER',hp:[[2.8,1],[11,1],[11.4,.86],[25,.8],[29.4,.3],[33,0]]},
 cam:[[0,-300,0,1.0],[3.2,-640,40,.95],[8,-620,30,1.0],[11,-420,20,.95],[13.4,-520,0,1.0],[17.6,-540,30,.98],[20,-620,30,1.15],[25,-660,30,1.05],[29.6,-900,90,1.15],[34,-900,90,1.0],[37.6,-200,-20,1.0],[43,-120,-40,1.1]],
 build:{eng:12.6},
 sub:t=>[(t<11.2?-26*E(0,2,t)+10*sin(t*3):0)+(t>18.8&&t<29.6?-20+12*sin(t*5):0)+60*E(29.4,30.4,t)*(1-E(33,38,t)),0,(t<11.2?-.05+.02*sin(t*4):0)+(t>18.8&&t<29.6?-.04+.02*sin(t*9):0)],
 thr:t=>t<18?.3+.3*sin(t*3)**2:mix(.5,2.4,E(22.4,27,t))*(1-.5*E(31,36,t)),scroll:t=>t<11.2?20*t:t<29.4?224+30*(t-11.2):770+420*(t-29.4)-3*(t-29.4)**2,
 crew:{au:[[-3,'helm']],ph:[[-3,'lamp']],gb:[[-3,'aft',40,0,1,0,0,-1],[13.8,'aft',30,'cheer'],[19,'aft',70,'hold',1,0,0,-1],[30,'aft',50,'cheer']],jp:[[-3,'pump'],[18.8,'aft',120,'hold',1,0,0,-1],[31,'pump']],id:[[-3,'lock',34,0,1,0,0,-1],[31,'lock',30,0,3,0,0,-1]],de:[[-3,'eng',100,0,2,0,0,1],[15,'throttle']],it:[[-3,'eng',50,'cheer',3,0,0,1],[15.4,'stoke'],[30.4,'stoke']]},
 horde:[],bossShots:[[4,10.8,.55,['harp']],[19.6,24,.7,['flak']]],aim:t=>[crabX(t)+110,60,110],
 show:[[16,'TAIL DRIVE','hold on to something',[-660,-150,280,170]]],
 warn:[[8.4,'IT IS CRUSHING THE TAIL!',0,300],[30.2,'POP!',1,300]],
 lines:[[3.8,'gb','It is a crab. In a boiler.',2.2],[6.4,'jp','Let go of our tail!',1.8],[11.6,'de','Is this a bad time?',1.8],[14,'it','Engine delivery! Very fast!',2.1],[19,'gb','It is back!',1.5],[22.4,'de','Full power.',1.5],[25,'it','MORE power! MORE!',1.9],[31.2,'gb','Oh dear. It is naked.',2.2],[34.2,'jp','Do not look. It is shy.',2.2],[39,'au','Now THAT is a tail!',2.2]],
 alarm:t=>E(8.4,8.8,t)*(1-E(11,11.6,t)),
 shake:[[4,8],[5.6,8],[8.4,18],[9.6,14],[11.2,16],[13.9,14],[18.8,18],[23,8],[25,12],[27,15],[28.6,18],[29.6,26]],
 behind(t){},
 back(t){const x=crabX(t),q=t-29.6,nk=t>29.8,hold=t<11.2,re=E(18.2,18.8,t),out=E(29.5,29.9,t);let hF=hold?toW(-444,-50):[x+300,0];if(t>=11.2)hF=swing([x+110,206],swing([x+110,206],toW(-444,-50),[x+260,-60],E(11.2,11.7,t)),toW(-664,-60),re);if(t>29.4)hF=swing([x+110,206],toW(-664,-60),[x+210,230+20*sin(t*20)],out);if(t>31.4)hF=go([x+210,230],[x+190,150],E(31.4,31.9,t))
  if(t<33.6||nk){push(0,0);pincher(x,200+(nk?0:4*sin(t*20)*E(23,28,t)),{d:t>32.6?-1:1,shell:nk?0:1,sx:-140*E(26,29.6,t),sr:-.12*E(26,29.6,t),hF:t>32.6?[x-230,120]:hF,hB:t>32.6?[x-120,20]:[x+190+20*sin(t*2),40-60*E(3,4,t)+30*sin(t*3)],walk:t<3?0:t>32.6?t*3.2:t*.9,mouth:hold||re>0&&!nk?.9:.5,gF:hold||t>18.8&&t<29.5?.1:.8,gB:.5+.4*sin(t*6),gy:300,lookY:nk?6:-4});pop()}
  if(q>0&&q<6){const X=-1130-300*q,Y=170-330*q+190*q*q,g=min(Y,210);push(X,g,-q*2.6);box(-190,-104,330,206,vert(-112,206,...RUST),K,8,70);for(const u of [-120,-30,60])box(u-9,-108,18,214,'#7a3a2a',K,4,4);dot(98,-6,36,'#3a2024',K,6);dot(98,-6,25,'#5a4a4a',K,4);pop();for(let i=0;i<6;i++)bub(X+60*rand(i)+20*i,g-40*i,14-i,.8)}},
 mid(t){splashBub(13.9,-380,-60,2,24);if(t>22.4&&t<30.4)for(let i=0;i<46;i++){const e=(t*2.6+i/46)%1,k=E(22.4,25,t);bub(-690-520*e*k,-60+(rand(i*3)-.5)*(90+320*e)*k+110*e*k,(6+18*rand(i*7))*(.4+e)*k,1-e)}splashBub(29.7,crabX(29.7)-60,120,3,34);if(t>11.1&&t<11.7)sparkle(crabX(t)+150,50,t-11.1,16,'#fff',2)},
 sfx:[[2.8,'roar'],[8.4,'crash'],[11.2,'screech'],[12.6,'engine'],[13.9,'thud'],[18.8,'crash'],[22.4,'engine'],[24.6,'engine'],[26.4,'creak'],[28,'creak'],[29.6,'mega'],[31.4,'whistle'],[33,'zip']]})
// ---------- 5 ----------
LV.push({num:'5',title:'TANGLED',L:5,dur:39,pal:'kelp',news:['fr','mx'],join:{fr:9,mx:11},guns:guns(5).map(g=>g.k==='harp'?{...g,from:12.4}:g),
 cam:[[0,-120,-70,1.15],[3.4,-520,-60,1.6],[6.4,-140,-80,1.1],[8.6,40,-240,1.0],[12.6,0,-200,1.15],[16.4,120,-120,1.2],[18,260,-40,1.35],[21,0,-150,.95],[29.6,10,-250,1.2],[33,120,-190,1.0],[39,240,-140,.85]],
 build:{gal:8.2,tow:10.4},
 crew:{it:[[-3,'eng',60,0,1,0,0,-1],[5.4,'eng',36,'pull',1,0,0,-1],[20,'stoke']],de:[[-3,'throttle'],[4.6,'eng',90,0,2,0,0,-1],[21,'throttle']],fr:[[-3,'gal',170,'wave',3,0,0,-1],[10,'prep'],[14,'gal',118,'tray',3]],mx:[[-3,'tow',58,'cheer',3],[12.6,'gal',60,0,3],[15.4,'cab',170,0,2],[16.8,'dome',100,'push',2,0,0,1],[24,'gal',60,'cheer']],gb:[[-3,'aft',104,0,1],[12.6,'peri']],au:[[-3,'helm']],id:[[-3,'cab',150,0,1],[13,'gal',214,0,3]]},
 thr:t=>.12+.95*E(19.6,21.6,t),scroll:t=>t<19.6?16*t:314+230*(t-19.6)-70*E(19.6,22,t)*0,
 horde:[{side:'U',from:-8,to:30,gap:.55,mix:[0,1,2,4],rate:[[13.4,1.6],[24,2.2]],kill:13.4,src:[0,-900]},{side:'R',from:4,to:30,gap:.7,mix:[0,2,4,6],rate:[[14,1],[22,1.6]],kill:14},{side:'L',from:6,to:26,gap:.8,mix:[0,1,4],rate:[[8,.9]],kill:8}],
 sweeps:[[19.8,330,-60,330,'knock',900]],
 show:[[11.8,'GALLEY & LOOKOUT','soup below, eyes above',[-130,-420,260,280]],[18.4,'KELP CUTTER','all you can chop',[270,-150,180,180]]],
 warn:[[3.2,'WE ARE STUCK!',0,300]],
 lines:[[2.8,'it','Why did we stop?',1.7],[4.8,'de','Salad. In my engine.',2],[8.6,'fr','Bonjour! Kitchen delivery!',2],[11,'mx','And a tower! For the view!',2.1],[14.6,'fr','Soup of the day: kelp.',2],[17.4,'mx','Vamos! Cut it ALL!',2],[23,'it','My soup is moving again!',2],[29.6,'gb','I can see everything!',1.9],[32,'gb','Oh. Urchins.',1.6],[34,'au','How many urchins?',1.6],[36,'gb','Yes.',1.6]],
 shake:[[2.6,8],[9.6,14],[11.8,12],[18,6],[19.8,10],[21,8]],
 far(t){kelpForest(0,10)},behind(t){},
 back(t){if(t<21)for(let i=0;i<5;i++){const k=1-E(20,21,t),y=-90+i*22,P=[-700+30*sin(t+i),300,-660,120+20*sin(t*2+i),-640+20*(i%2),y,-600,y+30,-650,y+60*(i%2?1:-1)];curve(P.map((v,j)=>j%2?v+(1-k)*500:v),K,19);curve(P.map((v,j)=>j%2?v+(1-k)*500:v),i%2?'#5f9a3a':'#7ab84a',12)}},
 fit(t){if(t>16.8){const k=E(16.8,17.6,t);push(330,-60,0,k);curve([-50,0,-24,8,14,0],K,20);curve([-50,0,-24,8,14,0],'#ff9ab8',12);push(26,0,t*(t>18?24:3));for(let i=0;i<10;i++){push(0,0,i*TAU/10);blob([36,-12,62,-16,84,-2,60,8,38,12],i%2?'#8af0e8':'#b8a0ff',K,3.2,.5);line(44,-2,72,-4,'#ffffff99',2.4);pop()}starfish(0,0,50,0,['#fff0b8','#ffa84a','#d0485a'],{n:6});pearl(0,0,13,.4);pop();pop()}},
 front(t){push();const q=E(19.4,22,t);kelpForest(1,7,['#4f8a34','#356a2c']);pop();if(t>18.6&&t<31)for(let i=0;i<9;i++){const e=((t-18.6)*1.1+i/9)%1;push(350+120*(rand(i)-.2)-560*e,-60-200*(rand(i*3)-.5)*e+160*e*e,e*8+i);alpha(1-e*.7);blob([0,0,38,-22,74,-6,36,9],i%2?'#6aa83a':'#4f8a34',K,2.6,.4);pop()}},
 mid(t){if(t>31){for(let i=0;i<6;i++)mine(760+i*230-60*(t-31),-120+170*sin(i*2.1),1,900)}},
 sfx:[[2.4,'creak'],[4.6,'grind'],[8.2,'engine'],[9.6,'thud'],[10.4,'engine'],[11.8,'thud'],[16.8,'hammer'],[18,'saw'],[19.4,'saw'],[21,'engine'],[24,'saw'],[32,'eerie']]})
