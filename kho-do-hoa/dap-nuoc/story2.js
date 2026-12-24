// people sent to work together: [t, 'names', room, x of the first, step, act, mood, facing]
const team=(base,...g)=>{const o={};for(const n in base)o[n]=base[n].map(q=>q.slice());for(const [t,ns,room,x0,dx,act,mood,fc] of g)ns.split(' ').forEach((n,i)=>(o[n]??=[]).push([t+.13*i,room,x0+dx*i,act??0,mood??0,0,0,fc??0]));for(const n in o)o[n].sort((a,b)=>a[0]-b[0]);return o}
const ballAt=(n,x,y,act,mood,d,o={})=>{ARMK=o.key||'·x';crewBall(n,{x,y,k:o.k||'act',act,mood,d,t0:o.t0,prev:o.prev,air:o.air||0},o);ARMK=''}
// ---------- 4 ----------
const JAWT=[4.2,5.7,7.2,8.7],LJ=t=>[keyed([[0,-1010],[2.6,-960],[4,-828],[12.4,-828],[13,-860],[18.4,-860],[19.4,-900],[23.6,-840],[27.2,-800],[29.6,-640]],t,1),0]
const fling=t=>{const u=sat((t-30)/2.5);return[mix(-560,1046,u),mix(-150,96,u)-760*4*u*(1-u)*.72,u*TAU*1.5,mix(1,.62,u)]}
LV.push({num:'4',title:'LOGJAW',L:4,dur:43,pal:'rust',news:['de','tr'],join:{de:13.4,tr:13.6},guns:guns(4),
 boss:{name:'LOGJAW',hp:[[2.8,1],[12.6,1],[13.2,.86],[24,.8],[29.6,.4],[32.6,0]]},
 cam:[[0,-560,30,1.25],[3.6,-520,10,1.15],[8.6,-420,0,1.2],[12.4,-300,-40,1.05],[14.4,-420,0,1.15],[18.6,-520,10,1.1],[23.4,-460,-20,1.1],[27,-320,-60,1.0],[29.8,-280,-130,.95],[31.2,250,-240,.72],[32.8,560,-120,.8],[35,860,60,1.25],[38.6,820,20,1.1],[43,120,-90,1.0]],
 build:{mach:12.4},wheel:t=>E(13.4,14.4,t)*(1+1.6*E(26,29,t)*(1-E(30.4,32,t))),ups:t=>({gate:0}),
 crew:team({eg:[[-3,'walk',30,'scope',0,0,0,-1]],th:[[-3,'gateW'],[5,'gate',40,'brace',1,0,0,-1],[12,'gateW']],in:[[-3,'hut',60,'crate'],[4.6,'gate',74,'patch',1,0,0,-1],[12.6,'hut',40,'cheer',3],[19,'gate',76,'patch',1,0,0,-1],[34,'hut',60,0,3]],gb:[[-3,'walk',210,'tea'],[8.8,'walk',66,'point',1,0,0,-1]],fr:[[-3,'walk',150,'tray'],[9,'walk',104,'scared',1,0,0,-1]],de:[[13.6,'mach',112,'wave',3,0,1,-1],[15.4,'mach',34,'wrench']],tr:[[13.6,'mach',40,'cheer',3,0,1,-1],[15.8,'turb']]},
  [22.8,'eg gb fr','walk',60,46,'pull',2,-1],[30.4,'eg gb fr','walk',150,46,'cheer',3,1],[36.4,'gb','walk',120,0,'tea',0,1]),
 hide:(n,t)=>(n==='de'||n==='tr')&&t<13.5,rock:t=>({wall:[...JAWT.filter(q=>t>q+.1).map((q,i)=>[-262+10*(i%2),10+i*26,.24,1,i+2]),...(t>21?[[-250,-60,.3,1,7]]:[])]}),
 horde:[{side:'R',from:-9,to:29,gap:.8,mix:[0,1,2,3],rate:[[4,.7],[24,1.3]],kill:4},{side:'R',from:34,to:36,gap:3,mix:[0],rate:[[41,1]],kill:41}],
 bossShots:[[5,11.6,.5,['harp','flak']],[19.6,23,.5,['flak']]],aim:t=>[LJ(t)[0]+120,WL-40,130],
 sweeps:[[32.5,1046,60,620,'boom',900]],
 show:[[15.2,'MACHINE ROOM','the river does the work',[95,-150,220,160]]],warn:[[4.4,'IT IS EATING THE GATE!',0,300],[24.4,'TIE ITS MOUTH SHUT!',1,300]],
 lines:[[2.7,'eg','That log has teeth.',1.7],[6.4,'th','My GATE!',1.5],[9.4,'gb','Bad log. BAD log!',1.7],[12.7,'de','Machine delivery!',1.6],[14.9,'tr','Open wide...',1.6],[19.2,'in','It broke the stick!',1.7],[21.6,'de','It bites hard. It opens weak.',2],[26.4,'tr','Full speed!',1.6],[33.6,'gb','Road closed.',1.8],[37,'fr','Can we keep the wheel?',1.8],[39.6,'de','It makes light, too.',2]],
 alarm:t=>E(4.3,4.6,t)*(1-E(12,13,t))+E(19,19.3,t)*(1-E(24,25,t)),
 shake:[[4.3,18],[5.8,16],[7.3,16],[8.8,20],[13.7,16],[18.8,18],[20,14],[21,14],[22,14],[30,14],[32.5,30]],
 afloat(t){const [x]=LJ(t);if(t<30){const ch=JAWT.reduce((m,q)=>max(m,E(q-.7,q-.15,t)*(1-E(q-.1,q+.06,t))),0),prop=E(12.8,13.2,t)*(1-E(18.6,18.8,t)),tied=E(24.2,24.6,t),rl=t>19.4&&t<23.4?(t-19.4)*TAU*1.0:0,up=E(27.4,29.8,t);
   push(0,0);logjaw(x,WL+22-150*up,{bite:tied>0?.04:prop>0?.95+.03*sin(t*20):ch>0?ch:t<4?.1+.5*E(2.6,3.4,t):.12+.1*sin(t*7),roll:rl,a:-.62*up+.03*sin(t*9)*(t<12?1:0)+(t>13&&t<18.6?.03*sin(t*15):0),sp:t<12||t>19?5:9,eyes:1,bob:3});
   if(prop>0){push(x,WL+22);line(330,-24,392,96,K,24);line(330,-24,392,96,'#c98a4e',15);line(326,-24,388,96,'#ffffff44',4);pop()}
   if(tied>0){const a=-.62*up,px=x+cos(a)*330+sin(a)*20,py=WL+22-150*up+sin(a)*330-12;for(let i=0;i<4;i++){const u=250+i*42,X=x+cos(a)*u-sin(a)*4,Y=WL+22-150*up+sin(a)*u+cos(a)*4;push(X,Y,a);if(t>24.2+i*.16){c.beginPath();c.ellipse(0,0,13,52,0,0,TAU);paint(null,K,12);c.beginPath();c.ellipse(0,0,13,52,0,0,TAU);paint(null,'#ffe0a0',6)}pop()}ropeTo(x+cos(a)*376,WL+22-150*up+sin(a)*376-10,-236,wallTop()-18,30*(1-E(26.4,27,t)),8)}pop()}},
 mid(t){if(t>24.2&&t<30.1){ropeTo(-236,wallTop()-18,-170,-RH-62,0,8)}
  if(t>=30&&t<43){const [X,Y,a,s]=fling(min(t,32.5)),q=t-32.5;if(q<0){push(X,Y,a);logjaw(0,0,{sp:12,bite:.04,bob:0,roll:0});pop();for(let i=1;i<7;i++){const [u,v]=fling(max(30,t-i*.06));dot(u+20*sin(i*4),v+30,13-i*1.6,VAL[pal].w[0],K,2)}}else{c.save();c.beginPath();c.rect(600,-120,CLIFF-14-600,300);c.clip();logjaw(1120,ROADY-62,{d:1,sp:t<36?14:3,bite:0,bob:0,eyes:0,legs:[[-120+20*sin(t*13),92],[-190+20*sin(t*13+2),92],[120,92],[170,92]]});c.restore();if(q>.2){push(910,ROADY-60);const e=(t*1.1)%1;for(let i=0;i<4;i++){const z=i*TAU/4+t*3;star(60*cos(z),-86+14*sin(z),13,t)}pop()}}}
  dust(32.5,1040,ROADY,2.4,16);if(t>32.5)chips(32.5,1060,60,24,['#97929f','#a9a4b0','#c99a5e'],{v:480,w:60});for(const q of [20,21,22])splash(q,-330,WL,2);splash(30,-560,WL,2.4);sparkle(-300,20,t-13,16,'#fff',2)},
 sfx:[[2.8,'roar'],[4.3,'crash'],[5.8,'crash'],[7.3,'crash'],[8.8,'crash'],[12.4,'engine'],[13.7,'thud'],[18.7,'chop2'],[19.6,'splash'],[20.6,'splash'],[21.6,'splash'],[24.2,'zip'],[26.4,'winch'],[28,'creak'],[30,'whoosh'],[32.5,'mega'],[34,'bell'],[40,'poweron']]})
// ---------- 5 ----------
const DARK5=t=>.76*E(3.3,3.5,t)*(1-E(23,23.25,t)),jam=t=>t>2.9&&t<22.6
LV.push({num:'5',title:'LIGHTS OUT',L:5,dur:39,pal:'fog',news:['jp','ph'],join:{jp:8.6,ph:8.8},guns:guns(5).map(g=>({...g,from:22.9})),
 cam:[[0,60,-80,1.25],[3.2,60,-80,1.3],[7.2,10,30,1.25],[9.8,20,70,1.95],[13,20,70,1.85],[14.8,380,20,1.7],[21.6,390,30,1.75],[23.2,150,-60,.95],[31,140,-60,.95],[34,20,-70,1.35],[36.6,860,-160,1.15],[39,960,-190,1.35]],
 build:{kit:7.4},wheel:t=>t<2.9?1:jam(t)?0:1+1.4*(1-E(23,27,t)),power:(k,t)=>k==='kit'?1:t<2.9||t>23?1:t<3.4?(sin(t*40)>0?1:.2):0,
 dark:t=>max(.34,DARK5(t)),lamps:t=>{if(t>23||t<3.4)return subLamps();const o=[];if(t>8.4)o.push([12,RH-50,190,1,'#ff9a3a']);const p=S.spot('eg');if(p)o.push([p.x,p.y-30,150,.95]);if(t>13.4){o.push([400,30,150,.7,'']);const q=S.spot('de');if(q)o.push([q.x,q.y-30,170,.95])}return o},
 crew:team({eg:[[-3,'walk',60,'scope',0,0,0,-1],[4,'walk',110,'lantern',1,0,0,1],[7,'hut',90,'lantern',1,0,0,1],[9.6,'kit',40,'lantern',3,0,0,1],[24,'walk',30,'cheer',3]],th:[[-3,'gateW'],[4.2,'gate',50,'scared',1]],in:[[-3,'hut',120,'crate'],[3.6,'hut',130,'scared',1],[9.2,'kit',140,0,3,0,0,-1],[25,'hut',120,'crate']],gb:[[-3,'walk',210,'tea'],[3.7,'walk',210,'scared',1]],fr:[[-3,'walk',150,'tray'],[3.8,'walk',170,'scared',1],[9.4,'kit',168,0,0,0,0,-1],[24,'walk',150,'tray']],
  de:[[-3,'turb'],[3.6,'mach',100,'wrench',1],[12.4,322,ROADY+7,'lantern',0,0,0,1],[22.8,'mach',100,'cheer',3]],tr:[[-3,'mach',50,'wrench'],[3.9,'mach',150,'wrench',1,0,0,1],[12.6,356,ROADY+7,'pull',2,0,0,1],[23.4,'mach',150,'cheer',3]],
  jp:[[8.2,'kit',90,'wave',3,0,1],[10.4,'stove'],[24,'stove']],ph:[[8.2,'kit',136,'cheer',3,0,1],[11.4,'kit',104,'tray',3,0,0,1],[15,'hut',120,'tray',3,0,0,1],[27,'prep']]}),
 hide:(n,t)=>(n==='jp'||n==='ph')&&t<8.2,
 horde:[{side:'R',from:2,to:33,gap:.3,mix:[0,1,2,3,4,5],v:90,stay:[520,22.8],rate:[[23.2,3.4],[31,2]],kill:23.4},{side:'L',from:2,to:33,gap:.5,mix:[0,1,2,4],v:90,rate:[[23.2,2.4]],kill:23.4},{side:'U',from:14,to:30,gap:.6,mix:[6],rate:[[23.4,1.6]],kill:23.6}],
 sweeps:[[25.2,330,60,900,'wash',430]],ups:t=>({gate:E(24.9,25.2,t)*(1-E(29,29.4,t))}),
 show:[[9.4,'KITCHEN','hot soup, warm light',[-95,-10,214,160]]],warn:[[3.5,'WHO TURNED IT OFF?',0,300],[23.6,'THEY ARE RIGHT HERE!',0,300]],
 lines:[[2.6,'fr','Finally, a quiet n...',1],[5.2,'gb','Why does the dark have eyes?',2],[8.4,'jp','Who ordered noodles?',1.8],[11.2,'eg','A stove! LIGHT!',1.8],[13.6,'tr','There is an arm in our wheel.',2],[16.4,'de','Pull the arm.',1.6],[19.2,'tr','The arm is pulling BACK!',2],[25.4,'gb','Turn it off again!',1.8],[30.6,'jp','Noodles help. Always.',1.9],[35.6,'eg','Who is that up there?',1.9]],
 shake:[[8.7,14],[19,8],[20.4,9],[22.6,18],[23.1,10]],flashes:[23.05],
 inside(t){if(jam(t)){push(402,-6);push(62,-52,.5+.08*sin(t*13));zed(3,1,128,0,{shake:t>16?1.2:.3,still:1});pop();pop()}},
 mid(t){flush(25.2,29,330,196,{to:640,arc:.8});if(t>13.4&&t<22.6){const q=S.spot('tr');if(q)ropeTo(q.x+26,q.y-22,444,-36,16*(1-E(16,16.5,t))+5*sin(t*20),6)}if(t>=22.6&&t<24.8){const q=t-22.6;push(464+520*q,-58-520*q+480*q*q,q*9);zed(3,1,128,0,{still:1});pop()}
  if(t>34){for(const [n,x,d] of [['it',1186,1],['mx',1232,-1]])ballAt(n,x,bedAt(x)+2,'wave',1,-1,{r:26});flame(1290,bedAt(1290)+2,38,50,1);for(let i=0;i<5;i++){const e=(t*.4+i/5)%1;puff(1290+40*e,bedAt(1290)-60-220*e,50+70*e,i,.5*(1-e),1)}}},
 front(t){},over(t){if(t>3.6&&t<23)for(const z of S.Z){if(t<z.t0+.6||z.i%2&&z.k!==3)continue;const [x,y,st,,d]=zpos(z,t);if(st>4)continue;push(960+(x-d*z.h*.1-cam.x)*cam.z,540+(y-z.h*(z.k===4?.6:.84)-cam.y)*cam.z,0,cam.z);eyesIn(0,0,z.k===3?.9:.62,'#ffb01e',z.i);pop()}},
 sfx:[[2.9,'crash'],[3.4,'poweroff'],[4.4,'eerie'],[7.4,'engine'],[8.7,'thud'],[13.4,'creak'],[16.6,'creak'],[19,'screech'],[22.6,'n_snap'],[23,'poweron'],[23.3,'screech'],[25.2,'rain'],[25.5,'splash'],[35,'horn'],[37,'horn']]})
// ---------- 6 ----------
const BA=[326,-208],BB=[1150,-168],brY=x=>{const u=(x-BA[0])/(BB[0]-BA[0]);return mix(BA[1],BB[1],u)+230*u*(1-u)+44},SNAP=17.6
const run6=(n,t)=>{const t0=n==='it'?11.2:12.7,t1=n==='it'?15.9:99,u=(t-t0)/4.7;if(t<t0)return[n==='it'?1178:1212,-120,0];if(n==='it'&&u>=1)return null;return[mix(1150,322,u),0,1]}
const hang6=t=>{const q=t-SNAP,a=PI/2*(1-exp(-1.5*q)*cos(q*4.2))+.0,l=250*(1-E(20.2,23,t));return[BA[0]+4+l*cos(a)*.98,BA[1]+8+l*sin(a),a,l]}
LV.push({num:'6',title:'THE ROPE BRIDGE',L:6,dur:40,pal:'canyon',news:['it','mx'],join:{it:16,mx:23},guns:guns(6).map(g=>g.x>200?{...g,from:26}:g),
 cam:[[0,900,-190,1.0],[3.6,880,-190,.98],[5.6,560,-150,.86],[8.8,700,-140,.9],[11.4,900,-150,1.05],[15.2,620,-130,1.0],[17.2,520,-110,1.12],[20,430,-90,1.3],[23,330,-170,1.35],[25,200,-150,1.05],[34,240,-110,.95],[37,40,-170,1.5],[40,40,-170,1.55]],
 build:{med:24,store:24.5},
 crew:team({eg:[[-3,'spy'],[4,226,-154,'point',0,0,0,1],[18,224,-154,'pull',2,0,0,1],[23.4,224,-154,'cheer',3],[23.7,'walk',180,'cheer',3]],in:[[-3,'hut',120,'crate'],[3.2,'walk',150,'plank'],[6,196,-154,'plank',0,0,0,1],[18,186,-154,'pull',2,0,0,1],[23.4,186,-154,'cheer',3],[23.7,'walk',240,'crate']],th:[[-3,'gateW']],gb:[[-3,'walk',210,'tea']],fr:[[-3,'walk',150,'tray']],de:[[-3,'turb'],[3,'mach',120,'log'],[5.4,300,-154,'hold2',2,0,0,1],[18,300,-154,'pull',2,0,0,1],[23.4,300,-154,'cheer',3],[23.7,'mach',150,0,3]],tr:[[-3,'mach',40,'wrench'],[3.4,'walk',180,'plank'],[6.4,170,-154,'plank',0,0,0,1],[18,262,-154,'pull',2,0,0,1],[23.4,262,-154,'cheer',3],[23.7,'mach',80,0,3]],ph:[[-3,'pumpS']],it:[[15.9,330,-154,'cheer',3,0,1,-1],[17,148,-154,0,1,0,0,1],[18.1,148,-154,'pull',2,0,0,1],[23.4,148,-154,'cheer',3],[23.8,'walk',140,'cheer',3],[27,'med',60,'wave',3]],mx:[[23,316,-154,'cheer',3,0,1,-1],[23.8,'mach',150,'cheer',3],[27.4,'med',130,'tea',3]]},
  [37,'gb fr','walk',70,120,0,3,1]),
 hide:(n,t)=>n==='it'?t<15.9:n==='mx'?t<23:0,
 horde:[{side:'R',from:-9,to:36,gap:.5,mix:[0,1,2,3],rate:[[3,.9],[27,2]],kill:3},{side:'L',from:-6,to:36,gap:.9,mix:[0,1,4],rate:[[3,.7]],kill:3},
  {from:-1,to:15.6,gap:.42,mix:[0,1,2,0,3],pass:(w,z,t)=>{const x=1760-(z.v*1.05)*w;if(x>1150)return[x,bedAt(x)+3,0,w*z.v,1];const u=x;if(t<13.4&&x<1150)return[1150+8*sin(z.i),-118,4,w*60,1];return[max(470,u),brY(max(470,u))+2,t>=SNAP?5:0,w*z.v,1]},free:1}],
 sweeps:[[SNAP+.05,720,-120,480,'shot']],
 show:[[25.6,'BUNKS & BARRELS','nap time, boom time',[95,-300,220,170]]],warn:[[3,'HELP!',0,250],[SNAP,'HOLD ON!',0,300]],
 lines:[[2.8,'mx','HOLA! A LITTLE HELP?',1.8],[4.6,'eg','Two more friends!',1.6],[6.2,'de','Rope... away!',1.6],[9,'in','Planks! Faster!',1.7],[11.6,'it','Do not look down!',1.7],[14,'mx','I looked down!',1.7],[18.6,'de','PULL!',1.5],[20.6,'mx','I am NOT a fish!',1.8],[23.6,'mx','Gracias. Never again.',1.9],[28,'it','Four beds. Fifteen of us?',2],[34.4,'gb','We sleep in shifts.',1.8],[37.2,'fr','What is this drawing?',1.6]],
 spots:{it:t=>{const r=run6('it',t);return t<15.9&&r?[r[0],r[2]?brY(r[0]):-122]:null},mx:t=>{if(t>=23)return null;if(t<SNAP){const r=run6('mx',t);return[r[0],r[2]?brY(r[0]):-122]}const h=hang6(t);return[h[0],h[1]+20]}},
 alarm:t=>0,shake:[[7,8],[SNAP,24],[18.4,10],[25.3,16],[25.8,12]],
 back(t){},
 fit(t){if(t<24){const k=E(4.8,5.4,t);line(BA[0],BA[1]+40,BA[0],BA[1]-14+60*(1-k),K,17);line(BA[0],BA[1]+40,BA[0],BA[1]-14+60*(1-k),'#c98a4e',10)}},
 mid(t){const D=[];
  line(BB[0]+8,BB[1]+56,BB[0]+8,BB[1]-20,K,17);line(BB[0]+8,BB[1]+56,BB[0]+8,BB[1]-20,'#c98a4e',10)
  if(t>6.2&&t<7){const u=sat((t-6.2)/.6),X=mix(BA[0],BB[0],u),Y=mix(BA[1],BB[1],u)-160*u*(1-u);ropeTo(BA[0],BA[1],X,Y,20);push(X,Y,.1);c.drawImage(I.x_bolt,-84,-9,104,16);pop()}
  else if(t>=7&&t<SNAP){const n=24,g=sat((t-7.4)/3.4)*n;for(const dy of [-46,0]){const P=[];for(let i=0;i<=n;i++){const x=mix(BA[0],BB[0],i/n);P.push(x,brY(x)+dy*(t>8?1:0)+3*sin(t*5+i*.7))}curve(P,K,9);curve(P,'#e0b878',5)}for(let i=0;i<n;i++){if(i>g)break;const x=mix(BA[0],BB[0],(i+.5)/n),q=sat(g-i),y=brY(x)+3*sin(t*5+i*.7);box(x-15,y-4-90*(1-q),30,11,i%2?'#c98a4e':'#b0743e',K,3,2);if(i%2){line(x,y,x,y-46,K,5);line(x,y,x,y-46,'#e0b878',2.4)}}}
  else if(t>=SNAP&&t<23.2){const [hx,hy,a,l]=hang6(t),n=9;for(const dx of [0,24]){const P=[];for(let i=0;i<=n;i++){const u=i/n;P.push(BA[0]+4+(hx-BA[0]-4)*u-dx*sin(a)*.6+14*sin(u*PI)*sin(t*4),BA[1]+8+(hy-BA[1]-8)*u+dx*cos(a)*.6)}curve(P,K,9);curve(P,'#e0b878',5)}for(let i=1;i<n;i++){const u=i/n;push(BA[0]+4+(hx-BA[0]-4)*u,BA[1]+8+(hy-BA[1]-8)*u,a+PI/2+.1*sin(t*5+i));box(-15,-5,30,11,i%2?'#c98a4e':'#b0743e',K,3,2);pop()}
   const q=t-SNAP;if(q<2.4){for(let i=0;i<13;i++){const x=640+i*42,Y=brY(x)+40*q+560*q*q;if(Y<WR+10){push(x+30*q*(rand(i)-.5),Y,q*(3+i%4)*(i%2?1:-1));box(-15,-5,30,11,i%2?'#c98a4e':'#b0743e',K,3,2);pop()}}const P=[];for(let i=0;i<=9;i++){const u=i/9;P.push(BB[0]+4-(1-exp(-3*q))*4-200*u*exp(-2*q),BB[1]+8+(300*u)*(1-exp(-3*q))+20*u*exp(-2*q))}curve(P,K,9);curve(P,'#e0b878',5)}}
  if(t<SNAP){for(const n of ['it','mx']){const r=run6(n,t);if(!r||n==='it'&&t>=15.9)continue;ballAt(n,r[0],r[2]?brY(r[0])-3:-120+2,r[2]?0:'wave',r[2]?1:1,-1,{k:r[2]?'run':'act',r:24})}}
  else if(t<23){const h=hang6(t);push(h[0]-4,h[1]+40,.14*sin(t*4));ballAt('mx',0,22,'hold',1,1,{r:24});pop()}
  dust(25.3,200,-RH-20,1.4,12)},
 sfx:[[2.6,'horn'],[6.2,'rocket'],[7,'thud'],[7.6,'hammer'],[8.4,'hammer'],[9.2,'hammer'],[10,'hammer'],[13.4,'creak'],[15.6,'creak'],[17,'creak'],[SNAP,'mega'],[17.7,'n_snap'],[19,'winch'],[21,'winch'],[24,'engine'],[25.3,'thud'],[36.6,'card']]})
